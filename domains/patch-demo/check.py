"""The checker of the patch-demo subject (docs/new-domain.md has the protocol).

Reads one JSON request on standard input and prints one JSON answer, {"ok": ..., "errors": [...]}.
The work is a unified diff against repo/. The library results it builds on are applied first, in the order given.
  target: the task's hidden tests (its `tests` field) and the repository's own tests must pass.
  helper: the patch must change something, and the repository's own tests must still pass.

Standard library only, so it runs in a bare python image. It applies patches itself (no git or patch program needed).
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
HUNK = re.compile(r'^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@')


class PatchError(Exception):
    pass


def parse(patch):
    """A unified diff as [(old path, new path, [hunk lines...]), ...]; a hunk is (old start, [lines with their sign])."""
    files, lines, k = [], patch.splitlines(), 0
    while k < len(lines):
        if lines[k].startswith('--- ') and k + 1 < len(lines) and lines[k + 1].startswith('+++ '):
            old, new = lines[k][4:].split('\t')[0].strip(), lines[k + 1][4:].split('\t')[0].strip()
            k += 2
            hunks = []
            while k < len(lines) and lines[k].startswith('@@'):
                m = HUNK.match(lines[k])
                if not m:
                    raise PatchError(f'bad hunk header: {lines[k]}')
                start, n_old, n_new = int(m.group(1)), int(m.group(2) or 1), int(m.group(4) or 1)
                k += 1
                body, seen_old, seen_new = [], 0, 0
                while k < len(lines) and (seen_old < n_old or seen_new < n_new):
                    line = lines[k]
                    if line.startswith('\\'):
                        k += 1
                        continue
                    sign, text = (line[:1], line[1:]) if line else (' ', '')
                    if sign not in ' +-':
                        raise PatchError(f'a hunk ends too soon (it says {n_old} old and {n_new} new lines): {line!r}')
                    body.append((sign, text))
                    seen_old += sign in ' -'
                    seen_new += sign in ' +'
                    k += 1
                while k < len(lines) and lines[k].startswith('\\'):
                    k += 1
                hunks.append((start, body))
            files.append((old, new, hunks))
        else:
            k += 1
    if not files:
        raise PatchError('no file changes found: give a unified diff (--- a/file, +++ b/file, @@ hunks)')
    return files


def safe(root, path):
    p = re.sub(r'^[ab]/', '', path)
    if p.startswith('/') or '..' in Path(p).parts:
        raise PatchError(f'{path}: a patch may only change files inside the repository')
    return root / p


def apply(root, patch):
    """Applies a unified diff to the folder; a hunk may sit a few lines from where it says, but its text must match."""
    for old, new, hunks in parse(patch):
        target = safe(root, new if new != '/dev/null' else old)
        if new == '/dev/null':
            target.unlink(missing_ok=False)
            continue
        text = '' if old == '/dev/null' else safe(root, old).read_text()
        lines = text.splitlines()
        offset = 0
        for start, body in hunks:
            want = [t for s, t in body if s in ' -']
            put = [t for s, t in body if s in ' +']
            # A hunk with no old lines (@@ -3,0 ...) inserts after line `start`; any other starts at line `start`.
            guess = max(0, (start if not want else start - 1) + offset)
            spots = [i for i in range(0, len(lines) - len(want) + 1) if lines[i:i + len(want)] == want]
            if not spots:
                raise PatchError(f'{new}: a hunk at line {start} does not match the file there' + (f' (it expects: {want[0]!r})' if want else ''))
            at = min(spots, key=lambda i: abs(i - guess))
            lines[at:at + len(want)] = put
            offset += len(put) - len(want)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text('\n'.join(lines) + ('\n' if lines else ''))


def snapshot(root):
    return {str(p.relative_to(root)): p.read_bytes() for p in sorted(root.rglob('*')) if p.is_file() and '__pycache__' not in p.parts}


def run_tests(root, modules, seconds=60):
    """Runs unittest modules in a fresh interpreter: (passed, failed test names, the last lines of the output)."""
    try:
        r = subprocess.run([sys.executable, '-m', 'unittest', '-v', *modules], cwd=root, capture_output=True, text=True, timeout=seconds,
                           env={'PATH': os.environ.get('PATH', '/usr/bin:/bin'), 'PYTHONPATH': str(root), 'PYTHONDONTWRITEBYTECODE': '1', 'HOME': str(root)})
    except subprocess.TimeoutExpired:
        return False, ['(timed out)'], f'the tests did not finish within {seconds} seconds'
    failed = re.findall(r'^(\w+) \([\w.]+\) \.\.\. (?:FAIL|ERROR)', r.stderr, re.M)
    tail = '\n'.join(line for line in r.stderr.strip().splitlines()[-4:])
    return r.returncode == 0, failed, tail


def check(req):
    work = tempfile.mkdtemp(prefix='oso-patch-')
    try:
        root = Path(work) / 'repo'
        shutil.copytree(HERE / 'repo', root)
        for lib in req['library']:
            try:
                apply(root, lib['work'])
            except (PatchError, OSError) as e:
                return {'ok': False, 'errors': [f'The library result {lib["name"]} does not apply on top of the results before it: {e}']}
        before = snapshot(root)
        try:
            apply(root, req['work'])
        except (PatchError, OSError) as e:
            return {'ok': False, 'errors': [f'The patch does not apply: {e}']}
        modules = ['tests.test_base']
        if req['kind'] == 'target':
            (root / 'tests' / 'test_task.py').write_text(req['task']['tests'])
            modules.append('tests.test_task')
        elif snapshot(root) == before:
            return {'ok': False, 'errors': ['The patch changes nothing.']}
        ok, failed, tail = run_tests(root, modules)
        if ok:
            return {'ok': True}
        hidden = [f for f in failed if f.startswith('test_') and req['kind'] == 'target']
        # Plain concatenation, not nested quotes in an f-string: those need Python 3.12, and a local box runs the
        # machine's own python3 (3.10 or 3.11 on many Linux machines).
        count = str(len(failed)) if failed else 'Some'
        plural = '' if len(failed) == 1 else 's'
        names = ', '.join(failed) or 'see below'
        note = "These include the task's hidden tests. " if hidden else ''
        return {'ok': False, 'errors': [count + ' test' + plural + ' failed (' + names + '). ' + note + 'Last lines of the output:\n' + tail]}
    finally:
        shutil.rmtree(work, ignore_errors=True)


if __name__ == '__main__':
    print(json.dumps(check(json.load(sys.stdin))))
