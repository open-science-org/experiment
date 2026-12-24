"""Writes tests.json: the hidden test inputs for each target of the trio set, with the reference's answers.
`python3 make_tests.py` (from this folder). Fixed seed, so the file is the same every time.

reference.py and tests.json are private (git-ignored): labs must not be able to find the answers. This file is
public; it reads the private reference. Before writing, it checks the reference against code of its own, and stops
if any check fails:
  1. formulas: the value of every random formula agrees with Python working out a translation of it (with its own
     rounding, short cuts and let), folding never changes a value, and parsing the standard text or a messy text
     (any case, odd spacing, comments, extra brackets) of a tree gives the tree back;
  2. patterns: for every random pattern and text, which parts of the text it matches agrees with Python's re module
     on a translation of the pattern, lengths and first characters agree with the matches found, and parsing the
     pattern's own text gives the tree back;
  3. templates: parsing the standard text or a messy text (odd spacing, comments) of a template gives the tree
     back, and both render the same."""
import importlib.util, json, pathlib, random, re, sys
here = pathlib.Path(__file__).parent
sys.path.insert(0, str(here.parent))
from runner import plain
spec = importlib.util.spec_from_file_location('reference', here / 'reference.py')
ref = importlib.util.module_from_spec(spec); spec.loader.exec_module(ref)
rnd = random.Random(20261224)


def chance(p):
    return rnd.random() < p


def mutate(text):
    """A text with one small change: a character dropped, doubled or swapped for another; often no longer valid."""
    if not text:
        return rnd.choice(['(', ')', '|', '{', '}'])
    k = rnd.randrange(len(text))
    r = rnd.random()
    if r < 0.35:
        return text[:k] + text[k + 1:]
    if r < 0.6:
        return text[:k] + text[k] + text[k:]
    return text[:k] + rnd.choice('()[]{}|*+?,.-=<>!^%#"\\ab1 ') + text[k + 1:]


def outcome(f, args):
    try:
        return ['ok', f(*json.loads(json.dumps(args)))]
    except ValueError:
        return ['error', None]


# ===== FORMULAS ================================================================================================

VARS = ['x', 'y', 'n', 'a1', 'Big', '_t']
FUNCS = ['abs', 'min', 'max', 'gcd']


def gen_calc(depth, names=VARS):
    if depth <= 0 or chance(0.2):
        r = rnd.random()
        if r < 0.5 or not names:
            return ['num', rnd.choice([0, 1, 1, 2, 3, 4, 5, 7, 10, 12, 100])]
        return ['var', rnd.choice(names)]
    d = depth - 1
    r = rnd.random()
    if r < 0.42:
        op = rnd.choice(['+', '-', '*', '+', '-', '*', '/', '%', '==', '!=', '<', '<=', '>', '>=', 'and', 'or'])
        return ['bin', op, gen_calc(d, names), gen_calc(d, names)]
    if r < 0.48:
        return ['bin', '^', gen_calc(d, names), ['num', rnd.choice([0, 1, 2, 3])] if chance(0.7) else gen_calc(d - 1, names)]
    if r < 0.58:
        return ['neg', gen_calc(d, names)]
    if r < 0.63:
        return ['not', gen_calc(d, names)]
    if r < 0.73:
        return ['if', gen_calc(d, names), gen_calc(d, names), gen_calc(d, names)]
    if r < 0.82:
        v = rnd.choice(VARS + ['z', 'k'])
        return ['let', v, gen_calc(d, names), gen_calc(d, list(set(names + [v])))]
    f = rnd.choice(FUNCS + ['nope', 'f'] if chance(0.1) else FUNCS)
    n = 1 if f == 'abs' else 2 if f == 'gcd' else rnd.randint(1, 3)
    if chance(0.05):
        n = rnd.randint(0, 3)
    return ['call', f, [gen_calc(d - 1, names) for _ in range(n)]]


def py_div(a, b, op):
    if b == 0:
        raise ZeroDivisionError
    q = abs(a) // abs(b) * (1 if (a < 0) == (b < 0) else -1)
    return q if op == '/' else a - b * q


def py_pow(a, b):
    if b < 0 or b > 64:
        raise ZeroDivisionError
    return a ** b


def py_call(name, *args):
    if name == 'abs' and len(args) == 1:
        return abs(args[0])
    if name in ['min', 'max'] and args:
        return min(args) if name == 'min' else max(args)
    if name == 'gcd' and len(args) == 2:
        import math
        return math.gcd(args[0], args[1])
    raise ZeroDivisionError


def py_text(t):
    """A tree as a Python expression with the same value (errors become exceptions), written independently of the
    reference: short cuts from Python's own and, or and if; let from a lambda."""
    k = t[0]
    if k == 'num':
        return str(t[1])
    if k == 'var':
        return 'V_' + t[1]
    if k == 'neg':
        return '(-' + py_text(t[1]) + ')'
    if k == 'not':
        return '(1 if ' + py_text(t[1]) + ' == 0 else 0)'
    if k == 'if':
        return '(' + py_text(t[2]) + ' if ' + py_text(t[1]) + ' != 0 else ' + py_text(t[3]) + ')'
    if k == 'let':
        return '(lambda V_' + t[1] + ': ' + py_text(t[3]) + ')(' + py_text(t[2]) + ')'
    if k == 'call':
        return 'py_call(' + repr(t[1]) + ''.join(', ' + py_text(a) for a in t[2]) + ')'
    op, a, b = t[1], py_text(t[2]), py_text(t[3])
    if op in ['and', 'or']:
        return '(1 if (' + a + ' != 0 ' + op + ' ' + b + ' != 0) else 0)'
    if op in ['/', '%']:
        return 'py_div(' + a + ', ' + b + ', ' + repr(op) + ')'
    if op == '^':
        return 'py_pow(' + a + ', ' + b + ')'
    if op in ['==', '!=', '<', '<=', '>', '>=']:
        return '(1 if ' + a + ' ' + op + ' ' + b + ' else 0)'
    return '(' + a + ' ' + op + ' ' + b + ')'


def py_value(t, env):
    space = {'py_div': py_div, 'py_pow': py_pow, 'py_call': py_call}
    space.update({'V_' + k: v for k, v in env.items()})
    try:
        return ['ok', eval(py_text(t), space)]
    except (ZeroDivisionError, NameError):
        return ['error', None]


def messy_calc(t):
    """The standard text of a tree, but with extra brackets, keywords in any case, odd blanks and comments."""
    text = ref.calc_render(t)
    if chance(0.5):
        text = ref.calc_bracket(text, 0, 1) if chance(0.3) else text
    out = []
    for tok in ref.calc_tokens(text):
        s = str(tok[1])
        if tok[0] == 'kw':
            s = rnd.choice([s, s.upper(), s.capitalize()])
        out.append(s)
    seps = []
    for k in range(len(out) - 1):
        a, b = out[k], out[k + 1]
        need = (a[-1:].isalnum() or a[-1:] == '_') and (b[:1].isalnum() or b[:1] == '_')
        pick = rnd.choice(['', '', ' ', '  ', '\t', '\n', ' # note\n'])
        if need and pick == '':
            pick = ' '
        if a + b in ['==', '!=', '<=', '>=', '<<', '>>'] or (a in '<>=!' and b == '=') and pick == '':
            pick = ' '
        seps.append(pick)
    return ''.join(x + y for x, y in zip(out, seps + [''])) + (' # end' if chance(0.1) else '')


def env_for(names=VARS):
    return {v: rnd.choice([0, 1, 2, 3, -1, -4, 5, 9, 12]) for v in names if chance(0.97)}


BAD_CALC = ['', ' ', '# only', '1 +', '+ 1', '(1', '1)', '()', 'f(', 'f(1,', 'f(,)', '1 < 2 < 3', '1 == 2 != 3', 'a b',
            '1 2', 'if a then b', 'if a else b', 'if then 1 else 2', 'let = 1 in 2', 'let x 1 in x', 'let x = 1 x',
            'let 1 = 2 in 3', '1 + if a then 1 else 2', '2 * let x = 1 in x', 'not', '- ', '1 !2', '1 ! 2', '12a', 'a$b',
            'x = 1', '1 ^', '^ 2', 'and', 'x and', 'or y', 'f(1)(2)', '(a))', 'not not', '1 <> 2', '1 =< 2', 'a.b',
            'x , y', '[1]', '"a"', "'b'", '1 + + 2', '1 * / 2', 'max(1;2)', 'if 1 then 2 else 3 else 4', 'let x = 1 in',
            'IF x THEN y', 'f(x) = 1', '1 %', '3 ** 2', '--', 'let in = 1 in 2', 'then', 'a not b']
GOOD_CALC = ['0', '007', '-x', '--x', '- - 1', 'not not x', 'NOT x', 'If A Then B Else C', 'f()', 'g(1, 2, 3, 4)',
             '2 ^ 3 ^ 2', '-2 ^ 2', '2 ^ -1', '(2 ^ 3) ^ 2', '1 - 2 - 3', '1 - (2 - 3)', 'a < b == 1', '(a < b) == 1',
             'not a == b', 'not (a and b)', 'a or b and c', '(a or b) and c', 'if a then if b then 1 else 2 else 3',
             'let x = let y = 1 in y in x', 'let x = 1 in let x = x + 1 in x', 'x # comment', 'x#c\n+1', '-(-3)',
             '7 / -2', '-7 % 2', '0 ^ 0', '2 ^ 64', '2 ^ 65', 'gcd(0, 0)', 'gcd(-4, 6)', 'abs()', 'min()', 'max(3)',
             'abs(1, 2)', 'nope(1)', '1 / 0', '0 and 1 / 0', '1 or 1 / 0', 'if 0 then 1 / 0 else 2', 'let z = 1 / 0 in 3',
             'x - -y', 'x * -y', '-x * y', '-(x * y)', '(-x) ^ 2', 'not -x', '-not x', '- (not x)', 'a % b % c', 'a / (b / c)']


def calc_programs():
    """Programs: some written out, some random (functions calling earlier ones, sometimes themselves)."""
    fixed = [
        ['fact(n) = if n <= 1 then 1 else n * fact(n - 1)'],
        ['fib(n) = if n < 2 then n else fib(n - 1) + fib(n - 2)'],
        ['even(n) = if n == 0 then 1 else odd(n - 1)', 'odd(n) = if n == 0 then 0 else even(n - 1)'],
        ['sq(x) = x * x', '# squares', '', 'sumsq(a, b) = sq(a) + sq(b)'],
        ['g(a, b) = if b == 0 then abs(a) else g(b, a % b)'],
        ['down(n) = if n == 0 then 0 else 1 + down(n - 1)'],
        ['loop(n) = loop(n)'],
        ['h(x) = x + y'],
        ['two() = 2', 'four() = two() * two()'],
        ['p(x) = let y = x * 2 in y + x'],
        ['collatz(n) = if n == 1 then 0 else 1 + collatz(if n % 2 == 0 then n / 2 else 3 * n + 1)'],
        ['f(x) = x', 'f(y) = y'],
        ['abs(x) = x'],
        ['f(x, x) = x'],
        ['f(x) = '],
        ['f x = 1'],
        ['f() = 1 2'],
        ['if(x) = 1'],
        ['inv(x) = 100 / x', 'safe(x) = if x == 0 then 0 else inv(x)'],
        ['pow2(n) = 2 ^ n'],
        ['tri(n) = if n <= 0 then 0 else n + tri(n - 1)'],
    ]
    out = list(fixed)
    for _ in range(60):
        lines, names = [], []
        for k in range(rnd.randint(1, 4)):
            name = 'f' + str(k)
            params = rnd.sample(['x', 'y', 'n'], rnd.randint(1, 2))
            body = gen_calc(rnd.randint(1, 3), params)
            body = calc_add_calls(body, names, params)
            lines.append(name + '(' + ', '.join(params) + ') = ' + ref.calc_render(body))
            names.append([name, len(params)])
            if chance(0.15):
                lines.append(rnd.choice(['', '# a note', '   ']))
        if chance(0.12):
            lines.append(mutate(rnd.choice(lines) or 'f(x) = x'))
        out.append(lines)
    return out


def calc_add_calls(tree, names, params):
    """Replace some leaves with calls to earlier functions of the program."""
    if tree[0] in ['num', 'var'] and names and chance(0.35):
        name, n = rnd.choice(names)
        return ['call', name, [gen_calc(1, params) for _ in range(n)]]
    if tree[0] in ['num', 'var']:
        return tree
    return ref.calc_rebuild(tree, lambda t: calc_add_calls(t, names, params))


trees = [gen_calc(rnd.randint(1, 5)) for _ in range(700)]
# Check 1: Python agrees on the value; folding keeps it; standard and messy texts parse back to the tree.
for t in trees:
    std = ref.calc_render(t)
    assert ref.calc_parse(std) == t, (t, std)
    m = messy_calc(t)
    assert ref.calc_parse(m) == t, (t, m)
    env = env_for()
    want = outcome(lambda: ref.calc_eval(t, env, {}, 0), [])
    assert want == py_value(t, env), (std, env, want, py_value(t, env))
    if want[0] == 'ok':
        folded = ref.calc_parse(ref.fold_formula(std))
        assert outcome(lambda: ref.calc_eval(folded, env, {}, 0), []) == want, std
    assert ref.format_formula(ref.format_formula(std)) == ref.format_formula(std)
print('formulas: Python agrees on', len(trees), 'formulas; folding keeps values; texts parse back')

calc_texts = [rnd.choice([ref.calc_render, messy_calc])(t) for t in trees]
calc_bad = BAD_CALC + [mutate(x) for x in calc_texts[:120]]
progs = calc_programs()


def calc_cases():
    c = {}
    c['normalize_formula'] = [[x] for x in calc_texts[:120] + calc_bad[:60] + GOOD_CALC[:30]] + [[x] for x in ['', '  # c', 'a!b', 'x!=1', '1.5', '12ab', 'IF iF if', 'é']]
    c['parse_formula'] = [[x] for x in calc_texts[:200] + GOOD_CALC + calc_bad]
    c['formula_names'] = [[x] for x in calc_texts[200:330] + GOOD_CALC[:30] + calc_bad[:40]] + [[x] for x in ['let x = x in x', 'let x = 1 in y + (let y = x in y)', 'f(f)', 'let a = b in let b = a in c', 'X + x']]
    c['formula_calls'] = [[x] for x in calc_texts[330:460] + GOOD_CALC[30:] + calc_bad[40:80]] + [[x] for x in ['f(f(f()))', 'b(a(1)) + a(b())', 'max', 'Max(1) + max(1)']]
    c['formula_depth'] = [[x] for x in calc_texts[460:590] + GOOD_CALC[:40] + calc_bad[80:120]] + [[x] for x in ['f()', '((((1))))', 'let x = 1 in x', 'if a then b else c']]
    c['is_formula'] = [[x] for x in calc_texts[590:700] + GOOD_CALC + calc_bad]
    c['formula_value'] = [[x, env_for()] for x in calc_texts[:260]] + [[x, env_for()] for x in GOOD_CALC] + [[x, {}] for x in calc_bad[:40]]
    c['calc_table'] = [[x, rnd.choice(VARS), [rnd.randint(-5, 9) for _ in range(rnd.randint(0, 6))], env_for()] for x in calc_texts[260:420]] + [[x, 'x', [1, 0], {}] for x in calc_bad[40:60]]
    conds = [ref.calc_render(['bin', rnd.choice(['==', '!=', '<', '<=', '>', '>=', 'and', 'or']), gen_calc(2, ['x', 'y']), gen_calc(2, ['x', 'n'])]) for _ in range(110)]
    c['true_for'] = [[x, 'x', rnd.randint(-6, 2), rnd.randint(-2, 8), env_for()] for x in conds] + [[x, rnd.choice(VARS), rnd.randint(-6, 2), rnd.randint(-2, 8), env_for()] for x in calc_texts[420:480]] + [[x, 'x', 0, 3, {}] for x in calc_bad[60:80]] + [['x > 1', 'x', 5, 2, {}]]
    c['format_formula'] = [[x] for x in calc_texts[:260] + GOOD_CALC + calc_bad[:60]]
    c['fold_formula'] = [[x] for x in calc_texts[100:340] + GOOD_CALC + calc_bad[60:100]] + [[x] for x in ['1 + 2 + x', 'x + 1 + 2', 'x * (2 - 5)', '-(1 + 2)', 'not (1 < 2) or x', '(1 / 0) * (2 + 2)', 'f(1 + 1)', 'let x = 1 + 1 in x', 'if 1 then x else 2 * 3', '2 ^ 70 + x', '0 - 3']]
    rp, pt = [], []
    for lines in progs:
        names = [l.split('(')[0] for l in lines if '(' in l]
        for _ in range(3):
            if names and chance(0.85):
                f = rnd.choice(names)
                text = f + '(' + ', '.join(str(rnd.randint(-3, 12)) for _ in range(rnd.randint(0, 2) if chance(0.1) else ref_arity(lines, f))) + ')'
                if chance(0.3):
                    g = rnd.choice(names)
                    text = text + ' + ' + g + '(' + ', '.join(str(rnd.randint(0, 6)) for _ in range(ref_arity(lines, g))) + ')'
            else:
                text = ref.calc_render(gen_calc(2, [] if chance(0.8) else ['q']))
            rp.append([lines, text])
        if names:
            pt.append([lines, rnd.choice(names), [rnd.randint(-2, 25) for _ in range(rnd.randint(1, 6))]])
    rp += [[['fact(n) = if n <= 1 then 1 else n * fact(n - 1)'], 'fact(' + str(k) + ')'] for k in [0, 10, 99, 100, 101, 150]]
    rp += [[['f(x) = x'], 'f(1) + x'], [[], 'gcd(12, 18)'], [['f(x) = x'], 'f()'], [[], '1 +'], [['a(x) = b(x)', 'b(x) = a(x)'], 'a(1)']]
    pt += [[['f(x, y) = x'], 'f', [1]], [['f(x) = x'], 'g', [1]], [['f(x) = x'], 'abs', [1]], [['down(n) = if n == 0 then 0 else 1 + down(n - 1)'], 'down', [5, 99, 100, 101, -1]]]
    c['run_program'] = rp
    c['program_table'] = pt
    return c


def ref_arity(lines, f):
    for l in lines:
        if l.startswith(f + '('):
            inside = l[len(f) + 1:l.index(')')] if ')' in l else ''
            return len([p for p in inside.split(',') if p.strip()])
    return 1


# ===== PATTERNS ================================================================================================

ALPHA = 'abc01 .-_xZ'


def gen_set():
    ranges = []
    for _ in range(rnd.randint(1, 3)):
        r = rnd.random()
        if r < 0.15:
            ranges += ref.pat_named_set(rnd.choice('dws'))
        elif r < 0.5:
            lo = rnd.choice('abcx0-.]^\\ Z_')
            ranges.append([lo, lo])
        else:
            lo, hi = sorted(rnd.sample('abcdxyz0129AZ', 2))
            ranges.append([lo, hi])
    return ['set', chance(0.25), ref.pat_merge(ranges)]


def gen_pat(depth):
    if depth <= 0 or chance(0.25):
        r = rnd.random()
        if r < 0.6:
            return ['char', rnd.choice('abcab01 x-.*(|\\{')]
        if r < 0.72:
            return ['any']
        return gen_set()
    d = depth - 1
    r = rnd.random()
    if r < 0.4:
        return ['seq', [gen_pat(d) for _ in range(rnd.choice([0, 2, 2, 3, 4]))]]
    if r < 0.65:
        return ['alt', [gen_pat(d) if chance(0.9) else ['seq', []] for _ in range(rnd.choice([2, 2, 3]))]]
    q = rnd.choice([[0, None], [1, None], [0, 1], [2, 2], [0, 3], [1, 2], [2, None], [0, 0], [3, 5]])
    return ['rep', gen_pat(d), q[0], q[1]]


def esc_char(c, in_class=False):
    if c == '\n':
        return '\\n'
    if c == '\t':
        return '\\t'
    special = '\\]^-' if in_class else '\\.|*+?()[]{}'
    return '\\' + c if c in special else c


def pat_text(t, top=True):
    """The text of a pattern tree, written here without the reference (groups where the tree needs them)."""
    k = t[0]
    if k == 'char':
        return esc_char(t[1])
    if k == 'any':
        return '.'
    if k == 'set':
        named = {json.dumps(ref.pat_named_set(c)): '\\' + c for c in 'dws'}
        if not t[1] and json.dumps(t[2]) in named and chance(0.7):
            return named[json.dumps(t[2])]
        body = ''.join(esc_char(lo, True) if lo == hi else esc_char(lo, True) + '-' + esc_char(hi, True) for lo, hi in t[2])
        return '[' + ('^' if t[1] else '') + body + ']'
    if k == 'seq':
        if not t[1]:
            return '' if top else '()'
        return ''.join(group(x) if x[0] in ['seq', 'alt'] else pat_text(x, False) for x in t[1])
    if k == 'alt':
        return '|'.join(group(x) if x[0] == 'alt' else pat_text(x, True) for x in t[1])
    sub = group(t[1]) if t[1][0] in ['seq', 'alt', 'rep'] else pat_text(t[1], False)
    m, n = t[2], t[3]
    q = {(0, None): '*', (1, None): '+', (0, 1): '?'}.get((m, n), '{' + str(m) + ('}' if n == m else ',}' if n is None else ',' + str(n) + '}'))
    return sub + q


def group(t):
    return '(' + pat_text(t, True) + ')'


def py_regex(t):
    """The same pattern for Python's re module."""
    k = t[0]
    if k == 'char':
        return re.escape(t[1])
    if k == 'any':
        return '[\\s\\S]'
    if k == 'set':
        body = ''.join(re.escape(lo) if lo == hi else re.escape(lo) + '-' + re.escape(hi) for lo, hi in t[2])
        return '[' + ('^' if t[1] else '') + body + ']'
    if k == 'seq':
        return '(?:' + ''.join(py_regex(x) for x in t[1]) + ')'
    if k == 'alt':
        return '(?:' + '|'.join(py_regex(x) for x in t[1]) + ')'
    return '(?:' + py_regex(t[1]) + '){' + str(t[2]) + ',' + ('' if t[3] is None else str(t[3])) + '}'


def gen_text(n):
    return ''.join(rnd.choice(ALPHA + 'aab') for _ in range(n))


ptrees = [gen_pat(rnd.randint(1, 4)) for _ in range(600)]
for t in ptrees:
    text = pat_text(t)
    assert ref.pat_parse(text) == t, (t, text)
    rx = re.compile(py_regex(t))
    lo, hi = ref.pat_lengths(t)
    firsts = set(ref.pat_first(t))
    assert ref.pat_nullable(t) == bool(rx.fullmatch('')), text
    for _ in range(4):
        s = gen_text(rnd.randint(0, 9))
        for i in range(len(s) + 1):
            ends = ref.pat_ends(t, s, [i])
            assert ends == [j for j in range(i, len(s) + 1) if rx.fullmatch(s, i, j)], (text, s, i)
            for j in ends:
                assert j - i >= lo and (hi is None or j - i <= hi), text
                if j > i and ' ' <= s[i] <= '~':
                    assert s[i] in firsts, (text, s, i)
print('patterns: Python re agrees on', len(ptrees), 'patterns; lengths and first characters agree with the matches')

BAD_PAT = ['(', ')', 'a)', '(a', '((a)', '[', '[a', '[]', '[^]', 'a**', 'a+?', 'a??', '*a', '+', '?', '{2}', 'a{', 'a{2',
           'a{,2}', 'a{2,1}', 'a{101}', 'a{1,x}', 'a{ 2}', '}', 'a}', ']', 'a]b', '\\', 'a\\', '\\q', '\\1', '[z-a]',
           '[a-\\d]', '(*)', '(|*)', 'a|*', '[\\q]', 'a{2}{3}', 'a*{2}', '\\x', '[a\\]', 'ab\\']
GOOD_PAT = ['', '|', 'a|', '|a', '()', '(|)', '()*', '(a*)*', '(a|)+', '[]]', '[^]]', '[-a]', '[a-]', '[\\d-a]', '[a\\-z]',
            '[]-a]', '[\\]]', '[[]', '[.*+]', '^a$', 'a-b', ' ', '\\s+', '\\w\\d', '\\.\\*', '\\\\', '\\n', '\\t', '\\^\\$\\-',
            'a{0}', 'a{0,0}', 'a{100}', 'a{007}', 'a{2,}', 'x{1,100}', '.', '.*', '[^a-c]', '[a-cx-z]', '[cba]', '[a-ba-c]',
            '[--/]', 'a|b|c', '(a|b)|c', 'a|(b|c)', '(ab)c', 'a(bc)', '((a))', 'é', '[^\\s]', '[\\w.-]+@[\\w.-]+']
ptexts = [pat_text(t) for t in ptrees]
pbad = BAD_PAT + [mutate(x) for x in ptexts[:120]]


def pat_subjects(t, k):
    """Texts to match: random ones, and ones made to match (pieces of what the pattern accepts)."""
    out = []
    for _ in range(k):
        s = gen_text(rnd.randint(0, 10))
        if chance(0.6):
            sample = sample_match(t, 0)
            if sample is not None:
                s = (gen_text(rnd.randint(0, 3)) + sample + gen_text(rnd.randint(0, 3))) if chance(0.5) else sample
        out.append(s)
    return out


def sample_match(t, depth):
    """A random text the tree matches (or None)."""
    if depth > 20:
        return None
    k = t[0]
    if k == 'char':
        return t[1]
    if k in ['any', 'set']:
        options = [c for c in ALPHA + 'yz9AB' if ref.pat_has(t, c)]
        return rnd.choice(options) if options else None
    if k == 'seq':
        parts = [sample_match(x, depth + 1) for x in t[1]]
        return None if None in parts else ''.join(parts)
    if k == 'alt':
        return sample_match(rnd.choice(t[1]), depth + 1)
    n = rnd.randint(t[2], t[2] + 2 if t[3] is None else t[3])
    parts = [sample_match(t[1], depth + 1) for _ in range(n)]
    return None if None in parts else ''.join(parts)


def pat_cases():
    c = {}
    cls = []
    for _ in range(140):
        s = gen_set()
        cls.append(pat_text(s) if chance(0.8) else '[' + ('^' if s[1] else '') + ''.join(rnd.choice(['a-c', 'x', '\\d', '-', ']', '\\]', '.', '^', 'z-a', '\\q', '[', ' ']) for _ in range(rnd.randint(1, 4))) + ']')
    c['class_chars'] = [[x] for x in cls + ['[a-e]', '[^ -z]', '[]]', '[^]]', '[]a]', '[-]', '[a-]', '[-a]', '[\\d-a]', '[\\s]', '[^\\w]', '[', '[a', 'a', '[a]b', '', '[]', '[z-a]', '[a-\\d]', '[\\n]', '\\d', '[a-c][x]', '[ -~]', '[\\^]', '[a\\]', '[ab-]']]
    c['parse_pattern'] = [[x] for x in ptexts[:220] + GOOD_PAT + pbad]
    c['pattern_lengths'] = [[x] for x in ptexts[220:360] + GOOD_PAT[:40] + pbad[:40]]
    c['matches_empty'] = [[x] for x in ptexts[360:500] + GOOD_PAT[10:] + pbad[40:80]]
    c['first_chars'] = [[x] for x in ptexts[100:250] + GOOD_PAT + pbad[80:120]]
    c['is_pattern'] = [[x] for x in ptexts[250:360] + GOOD_PAT + pbad]
    fm, ss, ml, fa, cm, ra, st = [], [], [], [], [], [], []
    for t, x in zip(ptrees, ptexts):
        subjects = pat_subjects(t, 3)
        r = rnd.random()
        if r < 0.3:
            fm += [[x, s] for s in subjects[:2]]
        elif r < 0.5:
            ss += [[x, s] for s in subjects[:2]]
        elif r < 0.6:
            ml.append([x, subjects + pat_subjects(t, 2)])
        elif r < 0.72:
            fa += [[x, s] for s in subjects[:2]]
        elif r < 0.8:
            cm += [[x, s] for s in subjects[:2]]
        elif r < 0.9:
            ra += [[x, s, rnd.choice(['', '-', '<&>', '&&', 'X'])] for s in subjects[:2]]
        else:
            st += [[x, s] for s in subjects[:2]]
    some = lambda n: [[b, gen_text(5)] for b in pbad[:n]]
    c['full_match'] = fm + some(20) + [[p, s] for p, s in [['a(b|c)*d', 'abcbd'], ['', ''], ['', 'a'], ['.', '\n'], ['\\s', '\r'], ['a{2,3}', 'aaaa'], ['(a|ab)(c|bcd)', 'abcd'], ['[^a]', ''], ['x*', 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'], ['(a*)*b', 'aaaaaaaaaaaaaaaaaaaaaaaac']]]
    c['search_span'] = ss + some(20) + [[p, s] for p, s in [['b+', 'abbbc'], ['x|xy', 'axyz'], ['q', 'abc'], ['a*', 'bc'], ['', ''], ['c', 'abc'], ['a|ab|abc', 'xabcab']]]
    c['match_lines'] = ml + [[b, ['a', '']] for b in pbad[:15]] + [['', []], ['a', ['a', 'A', 'aa', '']]]
    c['find_all'] = fa + some(20) + [[p, s] for p, s in [['a*', 'baa'], ['ab|a', 'aab'], ['', 'abc'], ['x', ''], ['a?', 'aaa'], ['.', 'ab\n']]]
    c['count_matches'] = cm + some(15) + [[p, s] for p, s in [['o', 'foo boo'], ['x?', 'ab'], ['', ''], ['aa', 'aaaaa']]]
    c['replace_all'] = ra + [[b, 'abc', '-'] for b in pbad[:20]] + [[p, s, r] for p, s, r in [['\\d+', 'a12b3', '<&>'], ['x*', 'ab', '-'], ['a', 'banana', '&&'], ['', '', 'X'], ['b', 'abc', '']]]
    c['split_text'] = st + some(20) + [[p, s] for p, s in [[', *', 'a, b,c'], ['-', '-a--'], ['x*', 'ab'], ['', ''], ['z', 'abc'], ['a|b', 'xaybz']]]
    return c


# ===== TEMPLATES ===============================================================================================

TNAMES = ['a', 'b', 'user', 'items', 'n', 'flag', 'title', 'm']
FILTERS = ['upper', 'lower', 'trim', 'length', 'first', 'last', 'join', 'default', 'add']


def gen_atom(bound):
    r = rnd.random()
    if r < 0.15:
        return ['lit', rnd.choice([0, 1, 2, 5, 10])]
    if r < 0.25:
        return ['lit', rnd.choice(['', 'x', 'Hi', ', ', '-', 'a b', 'say "hi"', 'back\\slash', '{{', '%'])]
    first = rnd.choice(bound) if bound and chance(0.5) else rnd.choice(TNAMES)
    parts = [first]
    for _ in range(rnd.choice([0, 0, 0, 1, 1, 2])):
        parts.append(rnd.choice(['name', 'age', 'tags', 'x', 0, 1, 'b']))
    return ['path', parts]


def gen_value(bound):
    t = gen_atom(bound)
    for _ in range(rnd.choice([0, 0, 0, 1, 1, 2])):
        f = rnd.choice(FILTERS + ['nope'] if chance(0.05) else FILTERS)
        n = {'join': 1, 'default': 1, 'add': 1}.get(f, 0)
        if chance(0.05):
            n = rnd.randint(0, 2)
        args = [['lit', rnd.choice([', ', '-', ''])] if f == 'join' else ['lit', rnd.randint(0, 9)] if f == 'add' and chance(0.8) else gen_atom(bound) for _ in range(n)]
        t = ['filter', f, t, args]
    return t


def gen_cond(bound, depth=2):
    r = rnd.random()
    if depth <= 0 or r < 0.4:
        v = gen_value(bound)
        if chance(0.4):
            return [rnd.choice(['eq', 'ne']), v, gen_value(bound) if chance(0.4) else gen_atom(bound)]
        return v
    if r < 0.55:
        inner = gen_cond(bound, depth - 1) if chance(0.5) else gen_value(bound)
        return ['not', gen_value(bound) if inner[0] in ['and', 'or'] else inner]
    kind = rnd.choice(['and', 'or'])
    left = gen_cond(bound, depth - 1)
    right = gen_cond(bound, depth - 1)
    # Keep the trees the grammar can make: no or inside and, no and/or under not, no or on the right of or.
    if kind == 'and' and left[0] == 'or' or right[0] in ['and', 'or']:
        return [kind, gen_value(bound), gen_value(bound)]
    return [kind, left, right]


def gen_nodes(depth, bound):
    nodes = []
    for _ in range(rnd.randint(0 if depth < 3 else 1, 4)):
        r = rnd.random()
        if r < 0.35 or depth <= 0:
            if nodes and nodes[-1][0] == 'text':
                continue
            nodes.append(['text', rnd.choice(['Hi ', ', ', '\n', 'x', ' - ', '{ ', '}', 'a } b', '<li>', ' ', 'end.'])])
        elif r < 0.65:
            nodes.append(['out', gen_value(bound)])
        elif r < 0.82:
            branches = [[gen_cond(bound), gen_nodes(depth - 1, bound)] for _ in range(rnd.choice([1, 1, 2, 3]))]
            nodes.append(['if', branches, gen_nodes(depth - 1, bound) if chance(0.4) else []])
        elif r < 0.97:
            name = rnd.choice(['x', 'item', 'k', 'a'])
            nodes.append(['for', name, gen_value(bound) if chance(0.3) else ['path', [rnd.choice(['items', 'user', 'm', 'b'])]], gen_nodes(depth - 1, bound + [name]), gen_nodes(depth - 1, bound) if chance(0.25) else []])
        else:
            nodes.append(['include', rnd.choice(['head', 'row', 'x'])])
    # Drop empty texts and join neighbours, as parsing does.
    out = []
    for n in nodes:
        if n[0] == 'text' and out and out[-1][0] == 'text':
            out[-1] = ['text', out[-1][1] + n[1]]
        elif n[0] != 'text' or n[1]:
            out.append(n)
    return out


def gen_data():
    def val(d):
        r = rnd.random()
        if d <= 0 or r < 0.4:
            return rnd.choice([0, 1, 2, 7, -3, '', 'ann', 'Bob', ' pad ', 'a,b', True, False, None, 'X', 'x', 'Hi'])
        if r < 0.65:
            return [val(d - 1) for _ in range(rnd.randint(0, 3))]
        return {k: val(d - 1) for k in rnd.sample(['name', 'age', 'tags', 'x', 'b'], rnd.randint(1, 5))}
    data = {k: val(2) for k in TNAMES if chance(0.85)}
    if chance(0.6):
        data['items'] = [val(1) for _ in range(rnd.randint(0, 3))]
    return data


def data_for(text, tries=120):
    """Data the template renders with, if one of some random tries does; else random data."""
    for _ in range(tries):
        d = gen_data()
        if outcome(lambda: ref.render_template(text, d), [])[0] == 'ok':
            return d
    return gen_data()


def messy_tpl(text):
    """The same template with odd spacing inside tags and comments put in between pieces."""
    def respace(m):
        inner = m.group(2)
        toks = ref.tpl_tokens(inner)
        s = ''.join(json.dumps(t[1]) if t[0] == 'str' else str(t[1]) for t in [toks[0]]) if toks else ''
        for a, b in zip(toks, toks[1:]):
            sb = json.dumps(b[1]).replace('\\\\', '\\\\') if b[0] == 'str' else str(b[1])
            sep = rnd.choice(['', ' ', '  ', '\n']) if not (a[0] in ['name', 'num'] and b[0] in ['name', 'num']) else rnd.choice([' ', '\t', '  '])
            if a == ['sym', '='] or b == ['sym', '=']:
                sep = ' '
            s += sep + sb
        return m.group(1) + rnd.choice(['', ' ', '  ']) + s + rnd.choice(['', ' ', '\n']) + m.group(3)
    out = re.sub(r'(\{\{|\{%)(.*?)(\}\}|%\})', respace, text, flags=re.S)
    if chance(0.4):
        k = out.find('}}') + 2 if '}}' in out else 0
        out = out[:k] + '{# note #}' + out[k:]
    return out


tnodes = [gen_nodes(rnd.randint(1, 3), []) for _ in range(500)]
tdata = [gen_data() for _ in range(500)]
for nodes, data in zip(tnodes, tdata):
    std = ref.tpl_format(nodes)
    assert ref.tpl_parse(std) == nodes, (nodes, std)
    m = messy_tpl(std)
    assert ref.tpl_parse(m) == nodes, (std, m)
    a = outcome(lambda: ref.render_template(std, data), [])
    assert a == outcome(lambda: ref.render_template(m, data), []), std
print('templates:', len(tnodes), 'templates parse back from standard and messy texts and render the same')

ttexts = [rnd.choice([ref.tpl_format, lambda n: messy_tpl(ref.tpl_format(n))])(n) for n in tnodes]
BAD_TPL = ['{{', '{{ a', '{%', '{% if a %}', '{% endif %}', '{% else %}', '{% for x in a %}', '{% endfor %}', '{{ }}', '{% %}',
           '{{ a b }}', '{{ a. }}', '{{ .a }}', '{{ a | }}', '{{ a | 1 }}', '{{ a | f( }}', '{{ a | f(1, ) }}', '{{ a | f(,1) }}',
           '{{ "x }}', '{{ "a\\q" }}', '{{ 12a }}', '{{ a == b }}', '{{ not a }}', '{{ and }}', '{% if %}', '{% if a b %}',
           '{% for in a %}', '{% for x a %}', '{% for x in %}', '{% for and in a %}{% endfor %}', '{% include x %}',
           '{% include "a" "b" %}', '{% if a %}{% else %}{% else %}{% endif %}', '{% if a %}{% else %}{% elif b %}{% endif %}',
           '{% for x in a %}{% endif %}', '{% if a %}{% endfor %}', '{% while a %}', '{# x', '{{ a ! b }}', '{{ a = b }}',
           '{% if a == %}{% endif %}', '{% elif a %}', '{{ a | f(g(1)) }}', '{{ a.b.}}', '{{ a | f(1 2) }}', '{{ in }}',
           '{% if a or %}{% endif %}', '{% if not %}{% endif %}', '{{ a\'b }}']
GOOD_TPL = ['', 'plain', '{', '}', '}}', '%}', '#}', '{ {', '{{a}}', '{{ a.0.b }}', '{{ "}" }}', '{# {{ #}x', '{#}#}', 'a{##}b',
            '{{ "a\\"b" }}', '{{ "\\\\" }}', '{{ 0 }}', '{{ 007 }}', '{{ a|upper|lower }}', '{{ a | f() }}', '{{ a | f }}',
            '{% if a %}{% endif %}', '{% if a %}x{% elif b %}y{% elif c %}z{% else %}w{% endif %}', '{% for x in a %}{% else %}{% endfor %}',
            '{% if not not a %}{% endif %}', '{% if a and b or c and not d %}{% endif %}', '{% if a == "x" or b != 1 %}{% endif %}',
            '{% for x in a | first %}{{ x }}{% endfor %}', '{% include "h" %}', '{{ if }}', '{{ for.endfor }}', '{{ a.in }}', '{{ _x1 }}',
            '{% if a %}{% for x in a %}{% if x %}{% endif %}{% endfor %}{% endif %}', '{{a}}{{b}}', 'x{#c#}{#d#}y', '{{\na\n}}']
tbad = BAD_TPL + [mutate(x) for x in ttexts[:100]]


def tpl_book():
    """A book of templates; mostly each includes only templates after it (so no cycles), sometimes any name."""
    names = rnd.sample(['page', 'head', 'row', 'x', 'foot'], rnd.choice([1, 2, 3, 4, 4, 5, 5, 5]))
    book = {}
    for k, n in enumerate(names):
        nodes = gen_nodes(rnd.randint(1, 2), [])
        nodes = [x for x in nodes if x[0] != 'include']
        later = names[k + 1:]
        for _ in range(rnd.choice([0, 1, 1, 2]) if later or chance(0.15) else 0):
            pick = rnd.choice(later) if later and chance(0.85) else rnd.choice(['page', 'head', 'row', 'x', 'foot'])
            nodes.insert(rnd.randint(0, len(nodes)), ['include', pick])
        book[n] = ref.tpl_format(nodes) if chance(0.95) else '{% if %}'
    return book


def book_data(book, name, tries=150):
    for _ in range(tries):
        d = gen_data()
        if outcome(lambda: ref.render_book(book, name, d), [])[0] == 'ok':
            return d
    return gen_data()


def tpl_cases():
    c = {}
    c['template_text'] = [[x] for x in ttexts[:120] + tbad[:60] + GOOD_TPL] + [[x] for x in ['{{ a', 'a {# b', '{%%}', '{{}}x', '{##}', 'a{{b}}c{%d%}e{#f#}g']]
    c['parse_template'] = [[x] for x in ttexts[:200] + GOOD_TPL + tbad]
    c['template_paths'] = [[x] for x in ttexts[200:330] + GOOD_TPL + tbad[:40]] + [[x] for x in ['{% for x in x %}{{ x.y }}{% else %}{{ x.z }}{% endfor %}', '{% for a in b %}{% for b in a %}{{ b.c }}{% endfor %}{{ b }}{% endfor %}', '{{ a | default(b.0) | join(c) }}']]
    c['template_filters'] = [[x] for x in ttexts[330:460] + GOOD_TPL + tbad[40:80]]
    c['block_depth'] = [[x] for x in ttexts[100:230] + GOOD_TPL + tbad[60:100]]
    c['is_template'] = [[x] for x in ttexts[230:360] + GOOD_TPL + tbad]
    c['render_template'] = [[x, data_for(x) if chance(0.65) else d] for x, d in zip(ttexts[:260], tdata[:260])] + [[x, gen_data()] for x in GOOD_TPL] + [[x, {}] for x in tbad[:30]] + [[x, d] for x, d in [
        ['{{ a }}', {'a': [1]}], ['{{ a }}', {'a': True}], ['{{ a.0 }}', {'a': []}], ['{{ a.x }}', {'a': [1]}], ['{{ a.0 }}', {'a': {'0': 1}}],
        ['{{ a | default("z") }}', {'a': None}], ['{{ a.b | default(1) }}', {'a': 3}], ['{{ a | upper | default("q") }}', {'a': 1}],
        ['{{ a | add(1) }}', {'a': True}], ['{{ a | add(b) }}', {'a': 1, 'b': 2}], ['{{ a | join(", ") }}', {'a': [1, [2]]}], ['{{ a | length }}', {'a': 5}],
        ['{% if a == 1 %}y{% else %}n{% endif %}', {'a': True}], ['{% if a == b %}y{% endif %}', {'a': [1, {'k': True}], 'b': [1, {'k': True}]}],
        ['{% if a == b %}y{% endif %}', {'a': [True], 'b': [1]}], ['{% for k in a %}{{ k }}={{ a.b }};{% endfor %}', {'a': {'b': 2, 'a': 1}}],
        ['{% for x in a %}{{ x }}{% endfor %}', {'a': 'abc'}], ['{% for x in a %}{% for x in x %}{{ x }}{% endfor %}{% endfor %}', {'a': [[1, 2], [3]]}],
        ['{% if a or b.c %}y{% endif %}', {'a': 1}], ['{% if a and b.c %}y{% endif %}', {'a': 0}], ['{% if x %}{% elif y.z %}{% endif %}', {'x': 1}],
        ['{% include "h" %}', {}], ['{{ a | first }}', {'a': ''}], ['{{ a | trim }}', {'a': '\t x \n'}], ['{% for x in a %}{% endfor %}{{ x }}', {'a': [1], 'x': 9}]]]
    c['render_rows'] = [[x, [data_for(x, 10) if chance(0.5) else rnd.choice(tdata) for _ in range(rnd.randint(0, 4))]] for x in ttexts[260:400]] + [[x, [{}]] for x in tbad[30:50]]
    c['render_ok'] = [[x, data_for(x) if chance(0.4) else d] for x, d in zip(ttexts[300:460], tdata[300:460])] + [[x, {}] for x in tbad[50:80]]
    c['format_template'] = [[x] for x in ttexts[:240] + GOOD_TPL + tbad[:60]]
    books = [tpl_book() for _ in range(240)]
    c['render_book'] = [[b, n, book_data(b, n) if chance(0.85) else rnd.choice(tdata)] for b in books[:150] for n in [rnd.choice(list(b)) if chance(0.95) else 'none']] + [
        [{'p': '{% include "p" %}'}, 'p', {}], [{'p': '[{% include "q" %}]', 'q': '{{ n }}'}, 'p', {'n': 3}], [{'p': 'x'}, 'q', {}],
        [{'a': '{% include "b" %}', 'b': '{% include "c" %}', 'c': '{% include "d" %}', 'd': '{% include "e" %}', 'e': '{% include "f" %}', 'f': '{% include "g" %}', 'g': '{% include "h" %}', 'h': '{% include "i" %}', 'i': '{% include "j" %}', 'j': '{% include "k" %}', 'k': 'K'}, 'a', {}],
        [{'a': '{% include "b" %}', 'b': '{% include "c" %}', 'c': '{% include "d" %}', 'd': '{% include "e" %}', 'e': '{% include "f" %}', 'f': '{% include "g" %}', 'g': '{% include "h" %}', 'h': '{% include "i" %}', 'i': '{% include "j" %}', 'j': '{% include "k" %}', 'k': '{% include "l" %}', 'l': 'L'}, 'a', {}],
        [{'p': '{% for x in xs %}{% include "i" %}{% endfor %}', 'i': '<{{ x }}>'}, 'p', {'xs': [1, 2]}], [{'p': '{% if 0 %}{% include "zz" %}{% endif %}ok'}, 'p', {}]]
    c['included_names'] = [[b, rnd.choice(list(b)) if chance(0.95) else 'none'] for b in books[100:220]] + [[{'a': '{% include "a" %}'}, 'a'], [{'a': 'x'}, 'a'], [{'a': '{% include "b" %}', 'b': '{%'}, 'a'], [{}, 'a']]
    c['unused_templates'] = [[b, rnd.choice(list(b)) if chance(0.95) else 'none'] for b in books[:100]] + [[{'a': '', 'b': '{%'}, 'a'], [{'a': '{% include "b" %}'}, 'a'], [{'a': ''}, 'a']]
    return c


# ===== Starter =================================================================================================

def wrap_cases():
    out = []
    words = ['a', 'to', 'the', 'quick', 'brown', 'jumps', 'x', 'verylongword', 'é', 'end.', 'it\'s']
    for _ in range(150):
        n = rnd.randint(0, 12)
        text = ''.join(rnd.choice(words) + rnd.choice([' ', ' ', '  ', '\n', '\t', ' \r\n']) for _ in range(n))
        if chance(0.3):
            text = rnd.choice(['', ' ', '\n']) + text
        out.append([text, rnd.choice([1, 2, 3, 5, 8, 10, 12, 20, 40])])
    return out + [['', 5], ['a b', 0], ['a b', -1], ['abc', 3], ['ab cd', 5], ['ab cd', 4], ['  ', 1], ['a b c', 3]]


cases = {'wrap_text': wrap_cases()}
cases.update(calc_cases())
cases.update(pat_cases())
cases.update(tpl_cases())

meta = json.loads((here / 'set.json').read_text())
assert sorted(cases) == sorted(meta['targets']), set(cases) ^ set(meta['targets'])
out = {}
for name in meta['targets']:
    f, rows = getattr(ref, name), []
    for args in cases[name]:
        try:
            rows.append([args, {'ok': plain(f(*json.loads(json.dumps(args))))}])
        except RecursionError:
            raise AssertionError(f'{name}{tuple(args)} went too deep')
        except Exception as e:
            assert isinstance(e, ValueError), f'{name}{tuple(args)} raised {type(e).__name__}: {e}'
            rows.append([args, {'error': type(e).__name__}])
    out[name] = rows
    errs = sum(1 for _, r in rows if 'error' in r)
    print(f'{name}: {len(rows)} cases, {errs} raise')
(here / 'tests.json').write_text(json.dumps(out, separators=(',', ':')) + '\n')
print('tests.json:', sum(len(r) for r in out.values()), 'cases')
