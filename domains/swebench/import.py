"""Makes a SWE-bench problem set for the community harness: tasks/<set>.jsonl, one target per SWE-bench instance.

    python3 import.py --from swe-bench-lite.jsonl --set lite --limit 20
    python3 import.py --dataset princeton-nlp/SWE-bench_Lite --set lite --repos astropy/astropy,psf/requests

--from reads instances you already have (.json, .jsonl or .parquet, as SWE-bench publishes them); --dataset loads
them from Hugging Face (needs `pip install datasets` and access to huggingface.co). Each row of the output holds:
  what labs see      statement: the repository, the issue, and (with --context oracle, the default) the files the
                     reference patch changes, as they are at the base commit, fetched from raw.githubusercontent.com
  for stand-in labs  reference: the gold patch
  for check.py only  instance: the SWE-bench row (tests, commits, version), never shown to labs

Standard library only, except --dataset and .parquet input.
"""
import argparse
import json
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
# What labs must never see is in `instance` (the whole SWE-bench row: its tests, the gold patch, and in SWE-bench 5
# the image and test script the evaluation needs), kept whole so the evaluation gets every field its version reads.
REQUIRED = ['instance_id', 'repo', 'base_commit', 'patch', 'problem_statement', 'FAIL_TO_PASS', 'PASS_TO_PASS']


def load(args):
    if args.source:
        p = Path(args.source)
        if p.suffix == '.parquet':
            import pandas  # only for parquet input
            return pandas.read_parquet(p).to_dict('records')
        text = p.read_text()
        return json.loads(text) if text.lstrip().startswith('[') else [json.loads(line) for line in text.splitlines() if line.strip()]
    try:
        from datasets import load_dataset
    except ImportError:
        sys.exit('--dataset needs the datasets package (pip install datasets); or download the instances and use --from')
    return list(load_dataset(args.dataset, split=args.split))


def changed_files(patch):
    return [m.group(1) for m in re.finditer(r'^\+\+\+ b/(\S+)', patch, re.M)]


def fetch(repo, commit, path):
    url = f'https://raw.githubusercontent.com/{repo}/{commit}/{path}'
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            return r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        return None if e.code == 404 else f'(could not fetch {path}: HTTP {e.code})'


def numbered(text):
    return '\n'.join(f'{k + 1:5} {line}' for k, line in enumerate(text.splitlines()))


def statement(row, context, max_chars):
    parts = [f'Repository: {row["repo"]} at commit {row["base_commit"]}.', '', 'Issue:', row['problem_statement'].strip()]
    if context == 'oracle':
        files = []
        for path in changed_files(row['patch']):
            text = fetch(row['repo'], row['base_commit'], path)
            files.append(f'--- {path} (new file: does not exist yet)' if text is None else f'--- {path} (line numbers added; they are not part of the file)\n{numbered(text)}')
        code = '\n\n'.join(files)
        if len(code) > max_chars:
            code = code[:max_chars] + f'\n... (cut at {max_chars} characters)'
        parts += ['', 'Code (the files a fix needs to change, as they are at the base commit):', code]
    return '\n'.join(parts)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    src = ap.add_mutually_exclusive_group(required=True)
    src.add_argument('--from', dest='source', help='a .json, .jsonl or .parquet file of SWE-bench instances')
    src.add_argument('--dataset', help='a Hugging Face dataset, e.g. princeton-nlp/SWE-bench_Lite')
    ap.add_argument('--split', default='test')
    ap.add_argument('--set', default='lite', help='the set name: writes tasks/<set>.jsonl (domain.json lists lite, verified, full; add others there)')
    ap.add_argument('--ids', help='only these instance ids, comma-separated')
    ap.add_argument('--repos', help='only instances of these repositories, comma-separated (owner/name)')
    ap.add_argument('--limit', type=int, help='at most this many instances (after the filters, in the order given)')
    ap.add_argument('--context', choices=['oracle', 'none'], default='oracle', help='oracle: show the files the gold patch changes; none: the issue only')
    ap.add_argument('--max-context-chars', type=int, default=60_000)
    args = ap.parse_args()

    rows = load(args)
    if args.ids:
        want = set(args.ids.split(','))
        rows = [r for r in rows if r['instance_id'] in want]
    if args.repos:
        want = set(args.repos.split(','))
        rows = [r for r in rows if r['repo'] in want]
    if args.limit:
        rows = rows[:args.limit]
    if not rows:
        sys.exit('no instances left after the filters')
    out = HERE / 'tasks' / f'{args.set}.jsonl'
    out.parent.mkdir(exist_ok=True)
    with out.open('w') as f:
        for k, row in enumerate(rows):
            row = json.loads(json.dumps(dict(row), default=str))
            missing = [key for key in REQUIRED if key not in row]
            if missing:
                sys.exit(f'{row.get("instance_id", f"row {k + 1}")}: not a SWE-bench instance (no {", ".join(missing)})')
            # FAIL_TO_PASS and PASS_TO_PASS come as JSON text in the published files; check.py takes either form.
            first = next((line.strip() for line in row['problem_statement'].splitlines() if line.strip()), row['instance_id'])
            f.write(json.dumps({
                'id': f'T{k + 1}', 'name': re.sub(r'[^\w-]', '_', row['instance_id']), 'area': row['repo'],
                'title': f'{row["repo"]}: {first[:120]}',
                'statement': statement(row, args.context, args.max_context_chars),
                'reference': row['patch'],
                'instance': row,
            }) + '\n')
            print(f'T{k + 1} {row["instance_id"]}', file=sys.stderr)
    print(f'wrote {len(rows)} targets to {out.relative_to(HERE)}')


if __name__ == '__main__':
    main()
