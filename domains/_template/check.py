"""A checker for a subject, in the protocol of docs/new-domain.md. Copy it and change `check` below.

The harness writes one JSON request on standard input:
  {"kind": "target" | "helper", "task": {...the task record, hidden fields too...} | null,
   "name": helper name, "claim": helper claim, "work": "the lab's code block",
   "uses": ["library results it builds on"], "library": [{"name", "claim", "work", "uses"}, ...]}
and reads one JSON answer from standard output: {"ok": true} or {"ok": false, "errors": ["what to tell the lab"]}.
Optional: "uses": [names] to say which library results really counted (rewards flow back along them).

This example: a work is a Python function; a target passes when its hidden tests (the task's `tests`, pairs of an
expression and its value) hold; a helper when the examples in its claim ("f(2) == 4") hold. It runs model-written code,
so domain.json runs it inside Docker with no network (check.sandbox)."""
import json
import re
import sys


def run(req, checks):
    """Runs the library results the work builds on, then the work; returns what to tell the lab (nothing: all held).
    `checks`: pairs of an expression and the value it must have."""
    env = {}
    try:
        for lib in req['library']:
            exec(lib['work'], env)
        exec(req['work'], env)
    except Exception as e:
        return [f'The code does not run: {type(e).__name__}: {e}']
    wrong = []
    for expr, want in checks:
        try:
            got = eval(expr, env)
        except Exception as e:
            got = f'raised {type(e).__name__}'
        if got != want:
            wrong.append(f'{expr} gave {got!r}')
    return [f'{len(wrong)} of {len(checks)} checks failed, e.g. {wrong[0]}'] if wrong else []


def check(req):
    if req['kind'] == 'target':
        errors = run(req, req['task']['tests'])
    else:
        # A helper's examples are in its claim: "f(2) == 4", several separated by ;
        found = [re.search(r'[A-Za-z_]\w*\([^()]*\)\s*==.*', p) for p in req.get('claim', '').split(';')]
        examples = [m.group(0).strip() for m in found if m]
        if not examples:
            return {'ok': False, 'errors': ['Give an example in the CLAIM, like f(2) == 4.']}
        errors = run(req, [(e, True) for e in examples])
    return {'ok': not errors, 'errors': errors}


if __name__ == '__main__':
    print(json.dumps(check(json.load(sys.stdin))))
