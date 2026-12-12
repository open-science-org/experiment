"""Runs a lab's Python functions against test cases. Reads one JSON job on standard input, prints one JSON result.

The harness (src/code/domain.ts) starts this inside the macOS sandbox (no network, no writes outside a temporary
folder, no reading of the user's files), with limits on time and memory. This file adds a screen on the code itself.

Job: {"source": the module's text, "function": the function under test,
      "cases": [[arg, ...], ...] hidden test inputs (may be empty),
      "examples": true to also run the `call == value` lines of the function's docstring}
Result: {"refused": [reason, ...]} when the code is not allowed or does not load, otherwise
        {"results": [{"ok": value} | {"error": "Type: message"}, ...], "examples": [[line, passed], ...],
         "called": [names of the module's functions that ran while the cases and examples ran],
         "edges": [[caller, callee], ...] the calls between the module's functions that happened}
"""
import ast, copy, json, resource, sys

BANNED_NAMES = {'eval', 'exec', 'open', 'compile', '__import__', 'globals', 'locals', 'vars', 'getattr', 'setattr',
                'delattr', 'input', 'breakpoint', 'exit', 'quit', 'help', 'memoryview', 'type', 'object', 'super'}


def screen(tree):
    """What the code may not contain: imports, dunder names, and the builtins that reach outside the function."""
    bad = []
    for node in ast.walk(tree):
        if isinstance(node, (ast.Import, ast.ImportFrom)):
            bad.append('imports are not allowed')
        elif isinstance(node, ast.Name) and (node.id in BANNED_NAMES or node.id.startswith('__')):
            bad.append(f'`{node.id}` is not allowed')
        elif isinstance(node, ast.Attribute) and node.attr.startswith('_'):
            bad.append(f'attribute `{node.attr}` is not allowed')
        elif isinstance(node, (ast.Global, ast.Nonlocal, ast.ClassDef, ast.AsyncFunctionDef, ast.With, ast.AsyncWith)):
            bad.append(f'{type(node).__name__} is not allowed')
    return sorted(set(bad))


def undefined_calls(tree, function):
    """Names the function under test calls that are defined nowhere: not a function or name of the module (the
    library it may use, and itself), not a Python built-in, and not bound anywhere in the function (a parameter, a
    variable, a nested def, a lambda's parameter, a loop or `except ... as` name). Such a call can only fail with a
    NameError, and a helper's docstring examples may never reach it, so the function is refused before it runs
    (since 2026-12-11; code-sql40-haiku-1 lost most of OSO's money to one public helper calling a missing name)."""
    import builtins
    module = set()
    for node in tree.body:
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            module.add(node.name)
        elif isinstance(node, (ast.Assign, ast.AnnAssign, ast.AugAssign)):
            for t in (node.targets if isinstance(node, ast.Assign) else [node.target]):
                module.update(n.id for n in ast.walk(t) if isinstance(n, ast.Name))
    fn = next((n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == function), None)
    if fn is None:
        return []
    bound = set()
    for node in ast.walk(fn):
        if isinstance(node, ast.Name) and isinstance(node.ctx, (ast.Store, ast.Del)):
            bound.add(node.id)
        elif isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            bound.add(node.name)
        elif isinstance(node, ast.arguments):
            bound.update(a.arg for a in node.posonlyargs + node.args + node.kwonlyargs)
            bound.update(a.arg for a in (node.vararg, node.kwarg) if a is not None)
        elif isinstance(node, ast.ExceptHandler) and node.name:
            bound.add(node.name)
    missing = []
    for node in ast.walk(fn):
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name):
            name = node.func.id
            if name not in module and name not in bound and not hasattr(builtins, name) and name not in missing:
                missing.append(name)
    return missing


def outer_name(code):
    """The module-level function a code object belongs to: a nested def, a lambda or a comprehension inside f counts
    as f (its qualified name is f.<locals>.inner); a name starting with < is module-level code."""
    return getattr(code, 'co_qualname', code.co_name).split('.')[0]


def error_text(e):
    """An exception as a lab sees it: its type, and its message when it has one, about 200 characters at most."""
    message = str(e).replace('\n', ' ').strip()
    if len(message) > 200:
        message = message[:200] + '…'
    return f'{type(e).__name__}: {message}' if message else type(e).__name__


def plain(v, depth=0):
    """A result as JSON can carry it: tuples become lists; anything else that is not plain data is named by its type."""
    if depth > 60:
        return '<too deep>'
    if isinstance(v, bool) or v is None or isinstance(v, (int, str)):
        return v
    if isinstance(v, float):
        return v if v == v and abs(v) != float('inf') else repr(v)
    if isinstance(v, (list, tuple)):
        return [plain(x, depth + 1) for x in v]
    if isinstance(v, dict):
        return {str(k): plain(x, depth + 1) for k, x in v.items()}
    return f'<{type(v).__name__}>'


def main():
    job = json.loads(sys.stdin.read())
    resource.setrlimit(resource.RLIMIT_CPU, (job.get('seconds', 10), job.get('seconds', 10) + 1))
    sys.setrecursionlimit(2000)
    try:
        tree = ast.parse(job['source'])
    except SyntaxError as e:
        return {'refused': [f'syntax error, line {e.lineno}: {e.msg}']}
    bad = screen(tree)
    if bad:
        return {'refused': bad}
    missing = undefined_calls(tree, job['function'])
    if missing:
        return {'refused': [f"{job['function']} calls {name}, but name '{name}' is not defined: it is not in the library, not a Python built-in, and not defined in the function" for name in missing]}
    space = {}
    try:
        exec(compile(tree, 'lab', 'exec'), space)
    except Exception as e:
        return {'refused': [f'the code does not load: {type(e).__name__}: {str(e)[:200]}']}
    f = space.get(job['function'])
    if not callable(f):
        return {'refused': [f"no function named {job['function']}"]}
    # Which of the module's functions actually run: a use counts only if it is called, not merely named.
    # And from where: a pair (caller, callee) for each call made in a function's own body. A nested def, a lambda or
    # a comprehension inside a function counts as that function (since 2026-12-11: before, a call from a nested def
    # was the nested def's, so the function that holds it got no credit for it). A call between parts of one
    # function is not a pair.
    called, edges = set(), set()
    def watch(frame, event, arg):
        if event != 'call' or frame.f_code.co_filename != 'lab':
            return
        callee = outer_name(frame.f_code)
        if callee.startswith('<'):
            return
        called.add(callee)
        c = frame.f_back
        while c is not None and c.f_code.co_filename == 'lab' and outer_name(c.f_code).startswith('<'):
            c = c.f_back
        if c is not None and c.f_code.co_filename == 'lab' and outer_name(c.f_code) != callee:
            edges.add((outer_name(c.f_code), callee))
    sys.setprofile(watch)
    results = []
    for args in job.get('cases', []):
        try:
            results.append({'ok': plain(f(*copy.deepcopy(args)))})
        except RecursionError:
            results.append({'error': 'RecursionError'})
        except Exception as e:
            # The type, then the message (since 2026-12-11), e.g. "NameError: name 'x' is not defined", so a lab
            # sees what failed. Tests that expect an error match on the type only (src/code/domain.ts).
            results.append({'error': error_text(e)})
    examples = []
    if job.get('examples'):
        for line in (ast.get_docstring(next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == job['function'])) or '').splitlines():
            line = line.strip()
            if '==' not in line or not line.startswith(job['function'] + '('):
                continue
            try:
                check = ast.parse(line, mode='eval')
                if screen(check):
                    examples.append([line, False]); continue
                examples.append([line, eval(compile(check, 'example', 'eval'), space) is True])
            except Exception:
                examples.append([line, False])
    sys.setprofile(None)
    return {'results': results, 'examples': examples, 'called': sorted(called), 'edges': sorted(list(e) for e in edges)}


if __name__ == '__main__':
    try:
        out = main()
    except MemoryError:
        out = {'refused': ['out of memory']}
    print(json.dumps(out))
