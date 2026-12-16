"""The checker of the swebench subject: runs SWE-bench's own evaluation harness (Docker) on a lab's patch.

Reads one JSON request on standard input, prints one JSON answer (docs/new-domain.md has the protocol).
  target: the patches it builds on (USES), then its own, form one prediction for the target's instance; accepted
          when SWE-bench reports the instance resolved.
  helper: its CLAIM starts with the target it is for ("T3: ..."); accepted when its patch (after those it builds on)
          applies at that target's commit and every PASS_TO_PASS test still passes.

Needs Docker running and the swebench package (pip install swebench), in the interpreter OSO_SWEBENCH_PYTHON names
(default: this one). Environment:
  OSO_SWEBENCH_FEEDBACK  summary (default): labs are told whether the patch applied and how many tests failed;
                         tests: also which tests failed (their names; never their code)
  OSO_SWEBENCH_ARGS      more arguments for the evaluation, e.g. "--task_repo <path>" to build images rather than pull them
  OSO_SWEBENCH_TIMEOUT   seconds the tests of one check may run (default 1800)
  OSO_SWEBENCH_EVAL      the evaluation command, in place of `<python> -m swebench.harness.run_evaluation` (tests)
"""
import json
import os
import re
import shlex
import shutil
import subprocess
import sys
import tempfile
import uuid
from pathlib import Path

HERE = Path(__file__).resolve().parent
MODEL = 'oso'


def tests(x):
    return json.loads(x) if isinstance(x, str) else list(x or [])


def task_for(req, tid):
    """The task (from the set's tasks file) a helper is for, by its id."""
    sets = json.loads((HERE / 'domain.json').read_text())['sets']
    for line in (HERE / sets[req['set']]).read_text().splitlines():
        if line.strip():
            t = json.loads(line)
            if t['id'].upper() == tid.upper():
                return t
    return None


def target_of(work_claim):
    m = re.match(r'\s*(T\d+)\b', work_claim or '')
    return m.group(1).upper() if m else None


def joined(patches):
    """Several patches as one: each ends with a newline, so the next one's header starts on its own line."""
    return ''.join(p if p.endswith('\n') else p + '\n' for p in patches if p.strip())


def evaluate(instance, patch, seconds):
    """Runs SWE-bench on one prediction: (report for the instance or None, the end of the log)."""
    work = Path(tempfile.mkdtemp(prefix='oso-swebench-'))
    try:
        row = dict(instance)
        for key in ('FAIL_TO_PASS', 'PASS_TO_PASS'):
            row[key] = json.dumps(tests(row.get(key)))
        (work / 'dataset.json').write_text(json.dumps([row]))
        (work / 'preds.jsonl').write_text(json.dumps({'instance_id': row['instance_id'], 'model_name_or_path': MODEL, 'model_patch': patch}) + '\n')
        run_id = f'oso-{uuid.uuid4().hex[:12]}'
        python = os.environ.get('OSO_SWEBENCH_PYTHON', sys.executable)
        cmd = shlex.split(os.environ['OSO_SWEBENCH_EVAL']) if os.environ.get('OSO_SWEBENCH_EVAL') else [python, '-m', 'swebench.harness.run_evaluation']
        cmd += ['--dataset_name', str(work / 'dataset.json'), '--predictions_path', str(work / 'preds.jsonl'), '--instance_ids', row['instance_id'],
                '--run_id', run_id, '--max_workers', '1', '--timeout', str(seconds), '--report_dir', str(work),
                *shlex.split(os.environ.get('OSO_SWEBENCH_ARGS', ''))]
        try:
            r = subprocess.run(cmd, cwd=work, capture_output=True, text=True, timeout=seconds + 900)
        except subprocess.TimeoutExpired:
            return None, f'SWE-bench did not finish within {seconds + 900} seconds'
        except FileNotFoundError as e:
            return None, f'could not start SWE-bench: {e}'
        logs = work / 'logs' / 'run_evaluation' / run_id / MODEL / row['instance_id']
        report = logs / 'report.json'
        log = (logs / 'run_instance.log').read_text(errors='replace') if (logs / 'run_instance.log').exists() else (r.stdout + r.stderr)
        if report.exists():
            return json.loads(report.read_text()).get(row['instance_id']), log
        if 'No module named swebench' in r.stderr:
            return None, 'the swebench package is not installed (pip install swebench, or set OSO_SWEBENCH_PYTHON)'
        return None, log
    finally:
        shutil.rmtree(work, ignore_errors=True)


def tail(text, n=6):
    return '\n'.join(text.strip().splitlines()[-n:])


def check(req):
    seconds = int(os.environ.get('OSO_SWEBENCH_TIMEOUT', '1800'))
    if req['kind'] == 'target':
        task = req['task']
    else:
        tid = target_of(req.get('claim'))
        if not tid:
            return {'ok': False, 'errors': ['Start the CLAIM with the target this patch is for, e.g. CLAIM: T3: parse the header first.']}
        task = task_for(req, tid)
        if not task:
            return {'ok': False, 'errors': [f'There is no target {tid}.']}
    # Patches for another target cannot be applied here: a different project, or a different commit.
    for lib in req['library']:
        other = target_of(lib['claim'])
        if other and other != task['id'].upper():
            return {'ok': False, 'errors': [f'{lib["name"]} is a patch for {other}, not {task["id"]}: patches apply only to the target they were written for.']}
    patch = joined([lib['work'] for lib in req['library']] + [req['work']])
    report, log = evaluate(task['instance'], patch, seconds)
    if report is None:
        applied_failed = re.search(r'(Patch Apply Failed|patch does not apply|EvaluationError)[^\n]*', log)
        if applied_failed:
            return {'ok': False, 'errors': [f'The patch does not apply at {task["id"]}\'s commit (after the patches it builds on). {tail(log, 8)}']}
        return {'ok': False, 'errors': [f'Not run: {tail(log, 4) or "SWE-bench gave no report"}']}
    if report.get('infra_failure'):
        return {'ok': False, 'errors': [f'Not run: the test environment failed ({report.get("infra_failure_reason", "unknown")}), not the patch. Try again.']}
    if not report.get('patch_successfully_applied'):
        return {'ok': False, 'errors': [f'The patch does not apply at {task["id"]}\'s commit, or the tests could not run after it. {tail(log, 8)}']}
    status = report.get('tests_status')
    if not isinstance(status, dict) or 'PASS_TO_PASS' not in status or 'FAIL_TO_PASS' not in status:
        return {'ok': False, 'errors': ['Not run: SWE-bench\'s report has no test results, so nothing shows the tests ran. Try again.']}
    f2p, p2p = status.get('FAIL_TO_PASS', {}), status.get('PASS_TO_PASS', {})
    show = os.environ.get('OSO_SWEBENCH_FEEDBACK', 'summary') == 'tests'
    names = lambda xs: (': ' + ', '.join(xs[:8]) + (' ...' if len(xs) > 8 else '')) if show and xs else ''
    broke = p2p.get('failure', [])
    # Every test that passed before must be reported as passing now: a test missing from the report did not run.
    unseen = [t for t in tests(task['instance'].get('PASS_TO_PASS')) if t not in p2p.get('success', []) and t not in broke]
    if req['kind'] == 'helper':
        if unseen:
            return {'ok': False, 'errors': [f'Not run: SWE-bench did not report {len(unseen)} test{"s" if len(unseen) != 1 else ""} that should still pass{names(unseen)}. Try again.']}
        if broke:
            return {'ok': False, 'errors': [f'The patch breaks {len(broke)} test{"s" if len(broke) != 1 else ""} that passed before{names(broke)}.']}
        return {'ok': True}
    if report.get('resolved'):
        return {'ok': True}
    still = f2p.get('failure', [])
    parts = []
    if still:
        parts.append(f'{len(still)} of the issue\'s {len(still) + len(f2p.get("success", []))} hidden tests still fail{names(still)}.')
    if broke:
        parts.append(f'{len(broke)} test{"s" if len(broke) != 1 else ""} that passed before now fail{"s" if len(broke) == 1 else ""}{names(broke)}.')
    return {'ok': False, 'errors': [' '.join(parts) or 'Not resolved.']}


if __name__ == '__main__':
    print(json.dumps(check(json.load(sys.stdin))))
