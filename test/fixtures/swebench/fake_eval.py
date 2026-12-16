"""A stand-in for `python -m swebench.harness.run_evaluation` in the tests: writes the report SWE-bench would write,
decided by markers in the patch, so the swebench subject's checker can be tested without Docker images or the dataset.
  a line containing BROKEN   the patch does not apply (no report, a log line as SWE-bench writes it)
  FIXES_ISSUE                the issue's FAIL_TO_PASS tests pass
  BREAKS_OTHER               one PASS_TO_PASS test fails
  NO_STATUS                  the report has no tests_status (the tests did not run)
  SKIPS_TEST                 one PASS_TO_PASS test is missing from the report (neither passed nor failed)
It also checks the prediction and dataset files have the shape SWE-bench reads."""
import argparse
import json
from pathlib import Path

ap = argparse.ArgumentParser()
for a in ['--dataset_name', '--predictions_path', '--run_id', '--max_workers', '--timeout', '--report_dir']:
    ap.add_argument(a)
ap.add_argument('--instance_ids', nargs='+')
args = ap.parse_args()
pred = json.loads(Path(args.predictions_path).read_text().splitlines()[0])
row = json.loads(Path(args.dataset_name).read_text())[0]
assert pred['instance_id'] == row['instance_id'] == args.instance_ids[0]
f2p, p2p = json.loads(row['FAIL_TO_PASS']), json.loads(row['PASS_TO_PASS'])
logs = Path('logs/run_evaluation') / args.run_id / pred['model_name_or_path'] / pred['instance_id']
logs.mkdir(parents=True)
patch = pred['model_patch']
(logs / 'patch.diff').write_text(patch)
if 'BROKEN' in patch:
    (logs / 'run_instance.log').write_text('>>>>> Patch Apply Failed:\npatching file src/m.py\nHunk #1 FAILED at 3.\n')
    raise SystemExit(0)
fixed, broke = 'FIXES_ISSUE' in patch, 'BREAKS_OTHER' in patch
report = {pred['instance_id']: {
    'patch_is_None': False, 'patch_exists': True, 'patch_successfully_applied': True, 'resolved': fixed and not broke, 'infra_failure': False,
    'tests_status': {
        'FAIL_TO_PASS': {'success': f2p if fixed else [], 'failure': [] if fixed else f2p},
        'PASS_TO_PASS': {'success': p2p[1:] if broke else p2p, 'failure': p2p[:1] if broke else []},
    },
}}
if 'NO_STATUS' in patch:
    del report[pred['instance_id']]['tests_status']
if 'SKIPS_TEST' in patch:
    report[pred['instance_id']]['tests_status']['PASS_TO_PASS']['success'] = p2p[1:]
(logs / 'report.json').write_text(json.dumps(report))
(logs / 'run_instance.log').write_text('done\n')
