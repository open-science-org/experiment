"""Writes tests.json for the sheet set (a spreadsheet engine in ten layers): hidden test inputs for each target, with
the reference's answers. `python3 make_tests.py` (from this folder). Fixed seed, so the file is the same every time.

reference.py and tests.json are private (git-ignored): labs must not be able to find the answers. This file is
public; it reads the private reference. Before writing, it checks the reference against code written here
independently, and stops if any check fails:
  1. arithmetic: random number formulas (+ - * / ^, signs, brackets) agree with Python on the generated tree;
  2. text round trips: the standard text of a random tree, and a messy text of it (any case, extra brackets and
     blanks, + signs, TRUE for 1), parse back to the tree; folding constants never changes a value;
  3. sheets: on random sheets, values agree with a plain fixed-point loop (work out every formula again until
     nothing changes), and the cycle cells with a separate closure of the reference graph;
  4. copying a whole sheet's block somewhere else moves its values with it; inserting rows and deleting them again
     gives the same values; a sheet written as CSV and read back has the same values;
  5. a workbook of one sheet gives the same values as that sheet alone."""
import importlib.util, json, pathlib, random, sys
here = pathlib.Path(__file__).parent
sys.path.insert(0, str(here.parent))
from runner import plain
spec = importlib.util.spec_from_file_location('reference', here / 'reference.py')
ref = importlib.util.module_from_spec(spec); spec.loader.exec_module(ref)
rnd = random.Random(20261222)
sys.setrecursionlimit(5000)


def chance(p):
    return rnd.random() < p


TEXTS = ['ab', 'Bob', '', 'a b', 'q"t', 'x,y', '  sp  ', 'Zed', '10', 'a*b', 'bob', 'Ann']
ERRS = ref.error_codes()
NUM_F = ['ABS', 'SIGN', 'MOD', 'QUOTIENT', 'POWER', 'ROUND', 'LEN', 'SUM', 'PRODUCT', 'MIN', 'MAX', 'AVERAGE', 'MEDIAN', 'COUNT', 'COUNTA', 'COUNTBLANK', 'FIND', 'VALUE', 'ROW', 'COLUMN', 'ROWS', 'COLUMNS']
TEXT_F = ['UPPER', 'LOWER', 'TRIM', 'LEFT', 'RIGHT', 'MID', 'REPT', 'SUBSTITUTE', 'CONCAT']
COND_F = ['AND', 'OR', 'NOT', 'ISBLANK', 'ISERROR', 'ISNUMBER', 'ISTEXT', 'EXACT']


# --- Random trees -----------------------------------------------------------------------------------------------

def rref(sheet='', area=(6, 8), far=0.03):
    if chance(far):
        c, r = rnd.choice([(1, 1), (702, 9999), (27, 100), (52, 9998), (26, 1)])
    else:
        c, r = rnd.randint(1, area[0]), rnd.randint(1, area[1])
    return ['ref', sheet, c, r, chance(0.2), chance(0.2)]


def rrange(sheet='', area=(6, 8)):
    a = rref(sheet, area, 0)
    b = ['ref', sheet, max(1, min(area[0], a[2] + rnd.randint(-2, 3))), max(1, min(area[1], a[3] + rnd.randint(-2, 4))), chance(0.2), chance(0.2)]
    return ['range', a, b]


def num_leaf(refs):
    if refs and chance(0.4):
        return rref()
    return ['num', rnd.choice([0, 1, 1, 2, 3, 4, 5, 7, 10, 12, 25, 100]) if chance(0.95) else rnd.choice([10 ** 8, 999999, 2 ** 20])]


def text_leaf(refs):
    if refs and chance(0.35):
        return rref()
    return ['str', rnd.choice(TEXTS)]


def gen(kind, depth, refs=True, funcs=True):
    """A random tree that is meant to give a value of kind (num, text, cond, any); errors happen, which is fine."""
    if depth <= 0 or chance(0.2):
        if chance(0.03):
            return ['err', rnd.choice(ERRS)]
        return num_leaf(refs) if kind in ['num', 'cond'] else text_leaf(refs) if kind == 'text' else rnd.choice([num_leaf, text_leaf])(refs)
    d = depth - 1
    if kind == 'any':
        kind = rnd.choice(['num', 'num', 'text', 'cond'])
    if funcs and chance(0.35):
        return gen_call(kind, d, refs)
    if kind == 'num':
        r = rnd.random()
        if r < 0.7:
            op = rnd.choice(['+', '-', '*', '*', '/', '^'])
            right = ['num', rnd.randint(0, 3)] if op == '^' and chance(0.8) else gen('num', d, refs, funcs)
            return ['bin', op, gen('num', d, refs, funcs), right]
        return ['neg', gen('num', d, refs, funcs)]
    if kind == 'text':
        return ['bin', '&', gen(rnd.choice(['text', 'text', 'num']), d, refs, funcs), gen(rnd.choice(['text', 'num']), d, refs, funcs)]
    k = rnd.choice(['num', 'num', 'text'])
    return ['bin', rnd.choice(['=', '<>', '<', '<=', '>', '>=']), gen(k, d, refs, funcs), gen(rnd.choice([k, k, 'num', 'text']), d, refs, funcs)]


def gen_call(kind, d, refs):
    def a(k):
        return gen(k, d, refs, True)
    if chance(0.12):
        name = rnd.choice(['IF', 'IFERROR', 'CHOOSE'])
        if name == 'IF':
            return ['call', 'IF', [a('cond'), a(kind)] + ([a(kind)] if chance(0.7) else [])]
        if name == 'IFERROR':
            return ['call', 'IFERROR', [a(kind), a(kind)]]
        return ['call', 'CHOOSE', [['num', rnd.randint(0, 3)] if chance(0.6) else a('num')] + [a(kind) for _ in range(rnd.randint(1, 3))]]
    if chance(0.03):
        return ['call', rnd.choice(['NOPE', 'SUMX', 'VLOOKUP']), [a('num')]]
    if kind == 'num':
        name = rnd.choice(NUM_F)
        if name in ['SUM', 'PRODUCT', 'MIN', 'MAX', 'AVERAGE', 'MEDIAN', 'COUNT', 'COUNTA', 'COUNTBLANK']:
            return ['call', name, [rrange() if refs and chance(0.6) else a(rnd.choice(['num', 'num', 'any'])) for _ in range(rnd.randint(1, 3))]]
        if name in ['ROW', 'COLUMN', 'ROWS', 'COLUMNS']:
            return ['call', name, [rnd.choice([rref(), rrange()])] if name in ['ROWS', 'COLUMNS'] or chance(0.7) else []]
        n = {'ABS': 1, 'SIGN': 1, 'LEN': 1, 'VALUE': 1, 'MOD': 2, 'QUOTIENT': 2, 'POWER': 2, 'ROUND': 2, 'FIND': rnd.choice([2, 3])}[name]
        ks = {'LEN': ['text'], 'VALUE': [rnd.choice(['text', 'num'])], 'FIND': ['text', 'text', 'num'], 'ROUND': ['num', 'small']}.get(name, ['num', 'small' if name == 'POWER' else 'num'])
        return ['call', name, [['num', rnd.randint(0, 3)] if k == 'small' and chance(0.6) else ['neg', ['num', rnd.randint(1, 3)]] if k == 'small' else a(k) for k in ks[:n]]]
    if kind == 'text':
        name = rnd.choice(TEXT_F)
        if name == 'CONCAT':
            return ['call', name, [rrange() if refs and chance(0.4) else a('any') for _ in range(rnd.randint(1, 3))]]
        ks = {'LEFT': ['text', 'small'], 'RIGHT': ['text', 'small'], 'MID': ['text', 'small', 'small'], 'REPT': ['text', 'small'], 'SUBSTITUTE': ['text', 'text', 'text']}.get(name, ['text'])
        if name in ['LEFT', 'RIGHT'] and chance(0.3):
            ks = ['text']
        return ['call', name, [['num', rnd.randint(0, 4)] if k == 'small' else a(k) for k in ks]]
    name = rnd.choice(COND_F)
    if name in ['AND', 'OR']:
        return ['call', name, [rrange() if refs and chance(0.3) else a('cond') for _ in range(rnd.randint(1, 3))]]
    if name == 'EXACT':
        return ['call', name, [a('text'), a('text')]]
    return ['call', name, [a('any')]]


def gen_formula(kind='any', depth=3, refs=True, funcs=True):
    return '=' + ref.render_tree(gen(kind, depth, refs, funcs))


# --- Messy texts that mean the same tree --------------------------------------------------------------------------

def sp():
    return rnd.choice(['', '', ' ', '  ', '\t', '\n'])


def case(s):
    return ''.join(c.upper() if chance(0.5) else c.lower() for c in s)


def messy_ref(t):
    text = ref.ref_text(t)
    if '!' in text:
        sheet, cell = text.split('!')
        return sheet + '!' + case(cell)
    return case(text)


def messy(tree, need=False):
    """A text for tree (no leading =) with random case, blanks, extra brackets and + signs."""
    k = tree[0]
    if k == 'num':
        out = case('TRUE' if tree[1] == 1 else 'FALSE') if tree[1] in [0, 1] and chance(0.2) else str(tree[1])
    elif k == 'str':
        out = ref.quote_text(tree[1])
    elif k == 'err':
        out = case(tree[1])
    elif k == 'ref':
        out = messy_ref(tree)
    elif k == 'range':
        out = messy_ref(tree[1]) + ':' + case(ref.ref_text(['ref', ''] + tree[2][2:]))
    elif k == 'name':
        out = case(tree[1])
    elif k == 'call':
        out = case(tree[1]) + '(' + sp() + (',' + sp()).join(messy(x) for x in tree[2]) + sp() + ')'
    elif k == 'neg':
        out = '-' + sp() + messy(tree[1], tree[1][0] == 'bin')
    else:
        lv = ref.bin_level(tree[1])
        left = messy(tree[2], tree[2][0] == 'bin' and ref.bin_level(tree[2][1]) < lv)
        right = messy(tree[3], tree[3][0] == 'bin' and ref.bin_level(tree[3][1]) <= lv)
        out = left + sp() + tree[1] + sp() + right
    if k not in ['bin'] and chance(0.08):
        out = '+' + sp() + out
    if need or chance(0.12):
        out = '(' + sp() + out + sp() + ')'
    return out


def messy_formula(tree):
    return '=' + sp() + messy(tree) + sp()


BAD = ['=1+', '=(1', '=1)', '=SUM(1,', '=A1:', '=#BAD', '=1.5', '=12A', '="abc', '=$X', '=A0', '=S!', '=a b', '=1 2',
       '=,', '=', '1+1', '', '=A1:S!B2', '=2!A1', '=%', '=A1!', '=f(1)(2)', "='a'", '=B10000', '=ZZZ1', '=$$A1', '=A$$1',
       '=S!X', '=)', '=1 + * 2', '=-', '=SUM(,1)', '=#N/A!', '=a.b.$']


# --- Values, sheets and workbooks ---------------------------------------------------------------------------------

def rvalue():
    r = rnd.random()
    if r < 0.5:
        return rnd.randint(-20, 60)
    if r < 0.75:
        return rnd.choice(TEXTS)
    if r < 0.93:
        return None
    return rnd.choice(ERRS)


def rvalues(area=(6, 8), n=None):
    out = {}
    for _ in range(n or rnd.randint(3, 16)):
        v = rvalue()
        if v is not None:
            out[ref.cell_name(rnd.randint(1, area[0]), rnd.randint(1, area[1]))] = v
    return out


def rentry_value():
    v = rvalue()
    return ref.value_entry(v) if v is not None else rnd.choice(['5', 'x', "'7", '-3', '0'])


def rsheet(n=None, area=(5, 7), cyc=0.15, depth=2, lookups=False, sheet=''):
    """A random sheet: values and formulas that refer to cells of the same small area."""
    cells = [ref.cell_name(c, r) for c in range(1, area[0] + 1) for r in range(1, area[1] + 1)]
    rnd.shuffle(cells)
    out = {}
    for cell in cells[:n or rnd.randint(4, 18)]:
        if chance(0.45):
            tree = gen(rnd.choice(['num', 'num', 'any']), depth)
            if lookups and chance(0.4):
                tree = lookup_tree()
            out[cell] = '=' + ref.render_tree(tree)
        else:
            out[cell] = rentry_value()
    if not chance(cyc):
        # Most sheets have no cycle: drop formulas until none is left on one.
        while True:
            cyc_cells = ref.cycle_cells(out)
            if not cyc_cells:
                break
            out[rnd.choice(cyc_cells)] = str(rnd.randint(0, 9))
    return out


def lookup_tree():
    r = rnd.random()
    rg = rrange()
    if r < 0.3:
        return ['call', rnd.choice(['VLOOKUP', 'HLOOKUP']), [gen('any', 1), rg, ['num', rnd.randint(0, 3)]] + ([['num', rnd.choice([0, 0, 1])]] if chance(0.7) else [])]
    if r < 0.45:
        return ['call', 'MATCH', [gen('any', 1), rnd.choice([['range', rref(far=0), rref(far=0)], rg])] + ([['num', rnd.choice([0, 1, -1, 2])]] if chance(0.7) else [])]
    if r < 0.6:
        return ['call', 'INDEX', [rg, ['num', rnd.randint(0, 4)]] + ([['num', rnd.randint(0, 3)]] if chance(0.6) else [])]
    if r < 0.85:
        crit = rcrit_tree()
        name = rnd.choice(['SUMIF', 'COUNTIF', 'AVERAGEIF'])
        args = [rg, crit] + ([rrange()] if name != 'COUNTIF' and chance(0.5) else [])
        if len(args) == 3 and chance(0.7):
            # The same size as the first range.
            a, b = rg[1], rg[2]
            dc, dr = rnd.randint(0, 2), rnd.randint(0, 2)
            args[2] = ['range', ['ref', '', a[2] + dc, a[3] + dr, False, False], ['ref', '', b[2] + dc, b[3] + dr, False, False]]
        return ['call', name, args]
    return ['call', rnd.choice(['LARGE', 'SMALL']), [rg, ['num', rnd.randint(0, 4)]]]


def rcrit():
    r = rnd.random()
    if r < 0.25:
        return rnd.randint(-5, 30)
    if r < 0.55:
        return rnd.choice(['>', '<', '>=', '<=', '<>', '=', '']) + str(rnd.randint(-5, 30))
    if r < 0.85:
        return rnd.choice(['', '', '=', '<>']) + rnd.choice(['a*', '*b', 'b?b', 'Bob', 'ab', '*', '?', '', 'x,y', '1?'])
    return rnd.choice(['>m', '<B', '>=bob', '#N/A', '<>#N/A', None, '#VALUE!', '=', '<>'])


def rcrit_tree():
    c = rcrit()
    return ['num', c] if isinstance(c, int) and c >= 0 else ['neg', ['num', -c]] if isinstance(c, int) else ['str', c or ''] if chance(0.8) else rref()


def rtable(rows=None, cols=None, at=(1, 1)):
    """A table: a header row of distinct names, then rows of values; some cells are formulas."""
    cols = cols or rnd.randint(2, 4)
    rows = rows or rnd.randint(1, 8)
    heads = rnd.sample(['Name', 'Qty', 'Price', 'Kind', 'id', 'Total', 'n'], cols)
    out = {}
    for k, h in enumerate(heads):
        out[ref.cell_name(at[0] + k, at[1])] = h
    for r in range(1, rows + 1):
        for k in range(cols):
            cell = ref.cell_name(at[0] + k, at[1] + r)
            x = rnd.random()
            if x < 0.4:
                out[cell] = str(rnd.randint(0, 9))
            elif x < 0.7:
                out[cell] = rnd.choice(['a', 'b', 'B', 'c', 'Bob', 'ab'])
            elif x < 0.8 and r > 1:
                out[cell] = '=' + ref.cell_name(at[0] + k, at[1] + r - 1) + rnd.choice(['+1', '*2', '&"x"'])
            elif x < 0.85:
                out[cell] = rnd.choice(ERRS[:5])
    return out, heads


def item_of(c1, r1, c2, r2):
    return ref.cell_name(c1, r1) + (':' + ref.cell_name(c2, r2) if (c1, r1) != (c2, r2) else '')


def ritem(area=(6, 8)):
    c1, r1 = rnd.randint(1, area[0]), rnd.randint(1, area[1])
    c2, r2 = rnd.randint(1, area[0]), rnd.randint(1, area[1])
    if chance(0.3):
        c2, r2 = c1, r1
    return item_of(c1, r1, c2, r2) if chance(0.8) else item_of(c2, r2, c1, r1)


def rbook(n_sheets=None):
    names_ = rnd.sample(['Data', 'S', 'Sum2', 'calc', 'B'], n_sheets or rnd.randint(1, 3))
    book = {}
    for s in names_:
        sh = rsheet(rnd.randint(2, 8), (4, 5), cyc=1.0, lookups=chance(0.3))
        for cell in list(sh):
            if sh[cell][:1] == '=' and chance(0.5):
                t = ref.parse_formula(sh[cell])
                other = rnd.choice(names_)
                t = ['bin', rnd.choice(['+', '&', '*']), t, rref(other, (4, 5)) if chance(0.7) else ['name', rnd.choice(['RATE', 'R', 'NONE'])]]
                sh[cell] = '=' + ref.render_tree(t)
        book[s] = sh
    names = {}
    if chance(0.7):
        names['RATE'] = rnd.choice(['=3', '=' + names_[0] + '!A1', '=-2', '=RATE+1'])
    if chance(0.7):
        names['R'] = '=' + names_[-1] + '!$A$1:$B$3'
    if chance(0.3):
        names['LOCAL'] = '=A1*2'
    # Most books have no cycle.
    if chance(0.7):
        for _ in range(30):
            c = ref.book_cycles(book, names)
            if not c:
                break
            k = ref.key_cell(c[0])
            book[k[0]][ref.cell_name(k[1], k[2])] = '1'
    return book, names


# --- Independent checks -------------------------------------------------------------------------------------------

def py_value(tree):
    """A number tree (num leaves, + - * / ^, signs) worked out by Python directly, or the error code."""
    k = tree[0]
    if k in ['num', 'err']:
        return tree[1]
    if k == 'neg':
        v = py_value(tree[1])
        return v if isinstance(v, str) else -v
    a, b = py_value(tree[2]), py_value(tree[3])
    if isinstance(a, str):
        return a
    if isinstance(b, str):
        return b
    op = tree[1]
    if op == '/':
        if b == 0:
            return '#DIV/0!'
        q = abs(a) // abs(b)
        v = q if (a < 0) == (b < 0) else -q
    elif op == '^':
        if b < 0 or (a == 0 and b == 0) or (abs(a) > 1 and b > 60):
            return '#NUM!'
        v = a ** b
    else:
        v = a + b if op == '+' else a - b if op == '-' else a * b
    return '#NUM!' if abs(v) > 10 ** 15 else v


def check_arithmetic():
    for _ in range(3000):
        tree = gen('num', rnd.randint(1, 5), refs=False, funcs=False)
        text = messy_formula(tree) if chance(0.5) else '=' + ref.render_tree(tree)
        got, want = ref.operator_value(text, {}), py_value(tree)
        assert got == want, (text, got, want)
    print('check 1: 3000 number formulas agree with Python')


def check_round_trips():
    n = 0
    for _ in range(3000):
        tree = gen('any', rnd.randint(0, 4), refs=True, funcs=chance(0.7))
        std = '=' + ref.render_tree(tree)
        assert ref.parse_formula(std) == tree, (std, tree)
        m = messy_formula(tree)
        assert ref.parse_formula(m) == tree, (m, tree)
        vals = rvalues()
        folded = ref.fold_constants(m)
        assert ref.formula_value(folded, vals) == ref.formula_value(std, vals), (std, folded)
        n += 1
    print(f'check 2: {n} trees parse back from their standard and messy texts; folding keeps every value')


def fixed_point(sheet, call):
    values = ref.book_values_in({'': sheet})
    trees = {k: ref.parse_formula(v) for k, v in sheet.items() if v[:1] == '='}
    for k in trees:
        values[k] = None
    for _ in range(len(trees) + 2):
        new = dict(values)
        for k, t in trees.items():
            c = ref.split_cell(k)
            new[k] = ref.final_value(ref.eval_tree(t, {'values': values, 'call': call, 'cell': c[:2], 'sheet': ''}))
        if new == values:
            break
        values = new
    return values


def closure_cycles(sheet):
    deps = ref.sheet_deps(sheet)
    reach = {k: set(v) for k, v in deps.items()}
    changed = True
    while changed:
        changed = False
        for k in reach:
            more = set()
            for d in reach[k]:
                more |= reach.get(d, set())
            if not more <= reach[k]:
                reach[k] |= more
                changed = True
    return sorted((k for k in reach if k in reach[k]), key=lambda k: [ref.split_cell(k)[1], ref.split_cell(k)[0]])


def check_sheets():
    n = 0
    for _ in range(400):
        sheet = rsheet(cyc=0.4)
        assert ref.cycle_cells(sheet) == closure_cycles(sheet), sheet
        if not ref.cycle_cells(sheet):
            assert ref.sheet_values(sheet) == fixed_point(sheet, ref.basic_call), sheet
            n += 1
    print(f'check 3: 400 sheets have the same cycle cells as a closure of the reference graph; {n} without cycles agree with a fixed-point loop')


def check_moves():
    for _ in range(150):
        sheet = rsheet(cyc=0.2, area=(4, 5))
        dc, dr = rnd.randint(0, 4), rnd.randint(0, 6)
        copied = {}
        for a, b in ref.block_moves('A1:D5', ref.cell_name(1 + dc, 1 + dr)):
            if a in sheet:
                d = ref.cell_offset(a, b)
                copied[b] = ref.copy_entry(sheet[a], d[0], d[1])
        # Only formulas with relative references move their values with them.
        if any('$' in e for e in sheet.values()):
            continue
        before, after = ref.sheet_values(sheet), ref.sheet_values(copied)
        for a, b in ref.block_moves('A1:D5', ref.cell_name(1 + dc, 1 + dr)):
            if a in before and 'ROW' not in sheet[a] and 'COLUMN' not in sheet[a]:
                assert before[a] == after[b] or '#REF!' in copied[b], (sheet, a, b, before[a], after[b])
    for _ in range(150):
        sheet = rsheet(cyc=0.2, area=(4, 6))
        at, n = rnd.randint(1, 7), rnd.randint(1, 3)
        if any('999' in e for e in sheet.values()):
            continue  # a reference pushed off the sheet becomes #REF! and does not come back
        back = ref.delete_rows(ref.insert_rows(sheet, at, n), at, n)
        assert ref.sheet_values(back) == ref.sheet_values(sheet), (sheet, at, n)
    for _ in range(150):
        sheet = {k: v for k, v in rsheet(cyc=0, area=(4, 4)).items()}
        csv = ref.to_csv(sheet, 'A1:D4')
        again = ref.from_csv(csv, 'A1')
        v1, v2 = ref.sheet_values_full(sheet), ref.sheet_values_full(again)
        for k in set(v1) | set(v2):
            assert ref.text_arg(v1.get(k)) == ref.text_arg(v2.get(k)) or ref.is_numeral(ref.text_arg(v1.get(k))), (sheet, csv, k)
    print('check 4: copies move values, insert then delete changes nothing, CSV reads back the same shown values')


def check_books():
    for _ in range(150):
        sheet = rsheet(cyc=0.3, lookups=True)
        one = ref.workbook_values({'S': sheet}, {})
        alone = ref.sheet_values_full(sheet)
        assert {'S!' + k: v for k, v in alone.items()} == one, sheet
    print('check 5: 150 one-sheet workbooks give the same values as the sheet alone')


check_arithmetic()
check_round_trips()
check_sheets()
check_moves()
check_books()


# --- Test inputs per target -----------------------------------------------------------------------------------------

def token_soup():
    parts = []
    for _ in range(rnd.randint(0, 9)):
        parts.append(rnd.choice(['1', '23', '"a""b"', '"x"', '#n/a', '#DIV/0!', 'a1', '$B$2', 'c$3', 'Data!A1', 'sum', 'true', 'False', 'x.y', '_k',
                                 '(', ')', ',', ':', '+', '-', '*', '/', '^', '&', '=', '<>', '<=', '>=', '<', '>', 'AB12', 'ZZ9999', 'rate', 'S!$a$1', 'if']))
    return '=' + ''.join(p + sp() for p in parts)


formulas = [gen_formula('any', rnd.randint(0, 4), funcs=chance(0.7)) for _ in range(600)]
messy_f = [messy_formula(ref.parse_formula(f)) for f in formulas]
soups = [token_soup() for _ in range(150)]
op_formulas = [gen_formula(rnd.choice(['num', 'text', 'cond', 'any']), rnd.randint(1, 4), funcs=chance(0.15)) for _ in range(500)]
fn_formulas = [gen_formula(rnd.choice(['num', 'text', 'cond', 'any']), rnd.randint(1, 4), funcs=True) for _ in range(600)]
lk_formulas = ['=' + ref.render_tree(lookup_tree() if chance(0.7) else ['bin', '+', lookup_tree(), gen('num', 1)]) for _ in range(300)]
cells = [ref.cell_name(rnd.randint(1, 8), rnd.randint(1, 10)) for _ in range(800)]
EDGE_CELLS = ['A1', 'ZZ9999', 'B9999', 'ZZ1', 'AA10']
entries = ['', '12', '-007', '-', '1 2', ' 12', '1.5', "'=1", "'", "'12", '#N/A', '#n/a', '#DIV/0!', 'text', '=1+', '=A1', '=', '123456789012345', '1234567890123456', '-0', '=SUM(', 'abc']

cases = {}
add = lambda name, args: cases.setdefault(name, []).append(args)

# Layer 1
for f in formulas[:200] + messy_f[:200] + soups + BAD:
    add('normalize_formula', [f])
for f in messy_f[200:350] + soups[:80] + BAD[:15]:
    add('formula_refs', [f]); add('functions_used', [f]); add('cells_counted', [f]); add('ref_styles', [f]); add('sheets_used', [f])
for f in messy_f[350:500] + soups[50:150] + BAD:
    add('nesting_depth', [f])
for e in entries + [rentry_value() for _ in range(60)] + formulas[:40] + soups[:20] + BAD[:10]:
    add('entry_kind', [e])
for f in messy_f[:120] + soups[:40] + BAD[:8]:
    add('rename_function', [f, rnd.choice(['SUM', 'sum', 'IF', 'LEN', 'MAX']), rnd.choice(['total', 'T2', 'my.f', '2x', 'a b', 'x$', 'IF'])])
for f in ['=' + ref.render_tree(gen_call('any', 2, True)) for _ in range(150)] + ['=' + case(rnd.choice(['f', 'sum'])) + '(' + ','.join(ref.render_tree(gen('any', 1)) for _ in range(rnd.randint(0, 3))) + ')' for _ in range(40)] + ['=f(1)(2)', '=f(1)+g(2)', '=1', '=(f(1))', '=f(', '=f(1,2', '=f((1,2)', '=sum(a1:b2,)'] + soups[:20]:
    add('top_arguments', [f])

# Layer 2
def _parses(f):
    try:
        ref.parse_formula(f)
        return True
    except ValueError:
        return False


for f in messy_f[:250] + formulas[250:350] + BAD:
    add('formula_tree', [f]); add('format_formula', [f])
for f in messy_f[250:450] + BAD[:10]:
    add('formula_depth', [f]); add('operator_counts', [f]); add('formula_cells', [f]); add('call_arity', [f]); add('formula_names', [f]); add('bracket_all', [f])
for f in formulas[:120]:
    m = messy_formula(ref.parse_formula(f))
    other = gen_formula('any', 3) if chance(0.4) else m
    add('same_formula', [f, other])
for f in formulas[120:150]:
    t = ref.parse_formula(f)
    if t[0] == 'bin':
        add('same_formula', [f, '=' + ref.render_tree(['bin', t[1], t[3], t[2]])])
add('same_formula', ['=1', '=1+'])
for f in messy_f[450:600] + BAD[:5]:
    add('to_r1c1', [f, rnd.choice(cells + EDGE_CELLS)])
add('to_r1c1', ['=A1', 'A0'])
for f in formulas[:30]:
    add('formula_names', ['=' + ref.render_tree(['bin', '+', ref.parse_formula(f), ['name', rnd.choice(['RATE', 'X.Y', '_K'])]])])

# Layer 3
for f in op_formulas + BAD[:10]:
    vals = rvalues()
    add('operator_value', [f, vals])
for f in op_formulas[:200]:
    add('value_text', [f, rvalues()]); add('condition_value', [f, rvalues()])
for f in op_formulas[200:400] + BAD[:5]:
    add('evaluate_steps', [f, rvalues()]); add('formula_with_values', [f, rvalues()])
for f in op_formulas[:150] + fn_formulas[:100] + BAD[:5]:
    add('fold_constants', [f if chance(0.6) else messy_formula(ref.parse_formula(f)) if _parses(f) else f])
for _ in range(150):
    vals = rvalues()
    add('compare_formulas', [rnd.choice(op_formulas), rnd.choice(op_formulas), vals])
for e in entries + [rentry_value() for _ in range(40)] + op_formulas[:80]:
    add('cell_value', [e, rvalues()])

# Layer 4
for f in fn_formulas + BAD[:10]:
    add('formula_value', [f, rvalues()])
for f in fn_formulas[:250]:
    add('evaluated_refs', [f, rvalues()]); add('evaluate_calls', [f, rvalues()])
for f in fn_formulas[250:500] + ['=IF(1)', '=SUM()', '=FOO(1, BAR())', '=ROW(1, 2)'] + BAD[:5]:
    add('check_arity', [f])
for _ in range(200):
    name = rnd.choice(NUM_F + TEXT_F + COND_F + ['IF', 'IFERROR', 'CHOOSE', 'NOPE'])
    n = rnd.randint(0, 3)
    args = []
    for _ in range(n):
        if chance(0.25):
            args.append(['grid', [[rvalue() for _ in range(rnd.randint(1, 3))] for _ in range(rnd.randint(1, 2))]])
        else:
            args.append(rvalue() if chance(0.6) else rnd.randint(0, 4))
    add('function_result', [name, args])
for _ in range(150):
    add('range_summary', [ritem(), rvalues()])
for f in BAD[:5] + ['=1', '=A1']:
    add('range_summary', [f[1:], {}])
for _ in range(150):
    t = gen_call(rnd.choice(['num', 'text', 'cond']), 2, True)
    add('argument_values', ['=' + ref.render_tree(t), rvalues()])
add('argument_values', ['=1+1', {}])
for f in fn_formulas[:120] + ['=ROW() * 100 + COLUMN()', '=ROWS(A1:C5) + COLUMNS(B2)', '=ROW(C3:A1)', '=COLUMN()'] * 5:
    add('evaluate_at', [f, rvalues(), rnd.choice(cells + EDGE_CELLS)])

# Layers 5 and 6
sheets = [rsheet(cyc=0.25) for _ in range(260)]
bad_sheets = [{'A1': '1', 'B1': b} for b in BAD[:6] if b[:1] == '=']
for s in sheets[:180] + bad_sheets:
    add('sheet_values', [s]); add('cycle_cells', [s]); add('calc_order', [s]); add('error_cells', [s]); add('chain_length', [s]); add('blank_refs', [s])
for s in sheets[:150]:
    cell = rnd.choice(list(s) + ['F9'])
    add('cell_result', [s, cell]); add('precedents', [s, cell]); add('dependents', [s, rnd.choice(cells[:40])])
    add('range_values', [s, ritem((5, 7))])
    add('all_precedents', [s, cell]); add('all_dependents', [s, rnd.choice(list(s))]); add('recalc_cells', [s, rnd.choice(list(s) + cells[:3])])
    add('trace_error', [s, cell])
for s in sheets[150:260]:
    edits = {rnd.choice(list(s) + cells[:20]): rnd.choice([rentry_value(), '', gen_formula('num', 2)]) for _ in range(rnd.randint(1, 3))}
    add('set_cells', [s, edits]); add('changed_cells', [s, edits])
    cell = rnd.choice(list(s))
    add('creates_cycle', [s, cell, '=' + ref.render_tree(gen('num', 2))])
    out = rnd.choice(list(s))
    add('what_if', [s, rnd.choice(list(s)), out, [rentry_value() for _ in range(rnd.randint(0, 4))]])
    add('edit_history', [s, [[rnd.choice(list(s)), rnd.choice([rentry_value(), '', gen_formula('num', 2)])] for _ in range(rnd.randint(0, 4))], out])
for s in bad_sheets:
    add('set_cells', [s, {}]); add('trace_error', [s, 'A1'])
for _ in range(60):
    # Goal seeking on a growing chain: input A1, each step adds or multiplies by a positive amount.
    s = {'A1': '0'}
    prev = 'A1'
    for k in range(2, rnd.randint(2, 6)):
        s['A' + str(k)] = '=' + prev + rnd.choice(['*2', '+5', '*3+1', '+B1', '^1', '*1'])
        prev = 'A' + str(k)
    s['B1'] = str(rnd.randint(1, 9))
    goal = rnd.randint(-10, 10 ** rnd.randint(1, 12))
    low, high = rnd.choice([[0, 10 ** 12], [-50, 50], [0, 1000], [5, 5]])
    add('goal_seek', [s, 'A1', prev, goal, low, high])
add('goal_seek', [{'B1': '=A1&"x"'}, 'A1', 'B1', 1, 0, 10])

# Layer 7
for s in sheets[:120]:
    a = rnd.choice(list(s))
    add('copy_formula', [s[a], a, rnd.choice(cells + EDGE_CELLS)])
for f in fn_formulas[:120]:
    add('copy_formula', [f, rnd.choice(cells + EDGE_CELLS), rnd.choice(cells + EDGE_CELLS)])
for f in entries[:8] + BAD[:4]:
    add('copy_formula', [f, 'A1', 'B2'])
for s in sheets[:100]:
    a = rnd.choice(list(s) + ['G9'])
    c = ref.split_cell(a)
    add('fill_down', [s, a, c[1] + rnd.randint(-1, 4)])
    add('fill_right', [s, a, ref.col_letters(max(1, c[0] + rnd.randint(-1, 3)))])
    add('make_absolute', [rnd.choice(fn_formulas)])
for s in sheets[100:220]:
    item, to = ritem((5, 7)), rnd.choice(cells + EDGE_CELLS[:1])
    add('copy_range', [s, item, to]); add('paste_values', [s, item, to]); add('move_range', [s, item, to])
    add('copy_ref_errors', [s, item, rnd.choice(['A1', 'B1', 'A2', 'C3'])]); add('transpose_range', [s, item, to])
    a = rnd.choice(list(s))
    add('value_after_copy', [s, a, rnd.choice(cells)])
for s in sheets[220:240]:
    add('copy_range', [s, 'A1:B2', 'ZZ9999']); add('move_range', [s, 'A1:C3', 'B2']); add('transpose_range', [s, 'A1:C2', 'B1'])
for f in BAD[:5]:
    add('make_absolute', [f])

# Layer 8
for s in sheets[:150]:
    at, n = rnd.randint(1, 8), rnd.randint(1, 3)
    add('insert_rows', [s, at, n]); add('delete_rows', [s, at, n])
    add('insert_columns', [s, ref.col_letters(at), n]); add('delete_columns', [s, ref.col_letters(at), n])
    add('values_after_delete', [s, at, n]); add('ref_errors_after_delete', [s, at, n])
for s in sheets[150:260]:
    add('sort_rows', [s, ritem((5, 7)), ref.col_letters(rnd.randint(1, 5)), chance(0.5)])
    t = dict(s)
    for _ in range(rnd.randint(0, 4)):
        r = rnd.randint(8, 12)
        t[ref.cell_name(rnd.randint(1, 3), r)] = '=A' + str(rnd.randint(1, 12))
    add('delete_empty_rows', [t])
    dup = dict(s)
    for r in range(1, 8):
        if chance(0.4):
            for c in range(1, 4):
                src = ref.cell_name(c, rnd.randint(1, 7))
                if src in s and s[src][:1] != '=':
                    dup[ref.cell_name(c, r)] = s[src]
    add('remove_duplicates', [dup, item_of(1, 1, rnd.randint(1, 3), 7)])
for f in fn_formulas[:150] + BAD[:5]:
    add('shift_formula', [f, rnd.choice(['row', 'column']), rnd.randint(1, 8), rnd.choice([1, 2, -1, -2, -3])])
add('shift_formula', ['=A1', 'cell', 1, 1])
add('insert_rows', [{'A9999': '1', 'B1': '=A9999+SUM(A9998:A9999)'}, 2, 1])
add('insert_columns', [{'ZZ1': '1', 'A1': '=ZZ1'}, 'B', 1])

# Layer 9
for f in lk_formulas + fn_formulas[:50] + BAD[:5]:
    add('lookup_value', [f, rvalues()])
for _ in range(400):
    add('criterion_match', [rcrit(), rvalue()])
for _ in range(200):
    name = rnd.choice(list(ref.lookup_arity()) + ['SUM', 'LEN', 'NOPE'])
    grid = ['grid', [[rvalue() if chance(0.7) else rnd.randint(0, 9) for _ in range(rnd.randint(1, 3))] for _ in range(rnd.randint(1, 4))]]
    args = {'VLOOKUP': [rvalue(), grid, rnd.randint(0, 4)] + ([rnd.choice([0, 1])] if chance(0.6) else []), 'HLOOKUP': [rvalue(), grid, rnd.randint(0, 4)],
            'MATCH': [rvalue(), grid] + ([rnd.choice([0, 1, -1, 2])] if chance(0.7) else []), 'INDEX': [grid, rnd.randint(0, 3)] + ([rnd.randint(0, 3)] if chance(0.6) else []),
            'SUMIF': [grid, rcrit()], 'COUNTIF': [grid, rcrit()], 'AVERAGEIF': [grid, rcrit(), grid], 'LARGE': [grid, rnd.randint(0, 4)], 'SMALL': [grid, rnd.randint(0, 4)],
            'SUM': [grid, 1], 'LEN': ['abc'], 'NOPE': []}[name]
    if chance(0.05):
        args = args[:1]
    add('lookup_result', [name, args])
for _ in range(120):
    s = rsheet(cyc=0.2, lookups=True)
    add('sheet_values_full', [s])
for _ in range(160):
    table, heads = rtable()
    rows = max(ref.split_cell(k)[1] for k in table)
    item = item_of(1, 1, len(heads), rows)
    h = rnd.choice(heads + ['nope'] if chance(0.1) else heads)
    add('table_column', [table, item, case(h)])
    add('table_lookup', [table, item, rnd.choice(['a', 'B', 'bob', 1, 3, None, 'zz']), case(rnd.choice(heads))])
    add('group_totals', [table, item, rnd.choice(heads), rnd.choice(heads)])
    add('filter_rows', [table, item, rnd.choice(heads), rcrit()])
    add('top_rows', [table, item, rnd.choice(heads), rnd.randint(0, 5)])
    if len(heads) >= 3:
        add('cross_tab', [table, item, heads[0], heads[1], heads[2]])
    else:
        add('cross_tab', [table, item, heads[0], heads[1], heads[0]])

# Layer 10
books = [rbook() for _ in range(170)]
for book, names in books[:150]:
    add('workbook_values', [book, names]); add('book_cycles', [book, names]); add('names_used', [book, names]); add('name_values', [book, names])
    add('sheet_links', [book])
    keys = [s + '!' + c for s in book for c in book[s]] or ['S!A1']
    add('book_precedents', [book, names, rnd.choice(keys)])
    s0 = rnd.choice(list(book))
    add('rename_sheet', [book, s0, rnd.choice(['New', 'S2', '2x', s0, 'Data', 'a_b'])])
    add('book_changes', [book, names, {rnd.choice(keys + ['Q!A1']): rnd.choice([rentry_value(), '', '=' + ref.render_tree(gen('num', 1))]) for _ in range(rnd.randint(1, 2))}])
for _ in range(120):
    s = rsheet(cyc=0.1, lookups=True, area=(4, 5))
    item = ritem((4, 5))
    add('show_grid', [s, item]); add('to_csv', [s, item])
for _ in range(150):
    rows = []
    for _ in range(rnd.randint(0, 5)):
        fields = []
        for _ in range(rnd.randint(1, 4)):
            f = rnd.choice(['1', '-2', 'a', '', 'x y', '=1+1', "'q", '#N/A', 'a,b', 'say "hi"', 'two\nlines', ' 7'])
            fields.append(ref.csv_field(f) if chance(0.8) else '"' + f.replace('"', '""') + '"')
        rows.append(','.join(fields))
    text = rnd.choice(['\n', '\r\n']).join(rows) + rnd.choice(['', '\n'])
    add('from_csv', [text, rnd.choice(['A1', 'B2', 'ZZ9999', 'C3'])])
for bad in ['"ab', '"a"b', 'a,"b"c\n', '"x']:
    add('from_csv', [bad, 'A1'])

out = {}
for name, inputs in cases.items():
    f, rows = getattr(ref, name), []
    for args in inputs:
        args = json.loads(json.dumps(args))
        try:
            rows.append([args, {'ok': plain(f(*json.loads(json.dumps(args))))}])
        except RecursionError:
            rows.append([args, {'error': 'RecursionError'}])
        except Exception as e:
            assert isinstance(e, ValueError), f'{name}{tuple(args)} raised {type(e).__name__}: {e}'
            rows.append([args, {'error': type(e).__name__}])
    out[name] = rows
    errs = sum(1 for _, r in rows if 'error' in r)
    print(f'{name}: {len(rows)} cases, {errs} raise')
meta = json.loads((here / 'set.json').read_text())
missing = [t for t in meta['targets'] if t not in out]
assert not missing, f'no tests for {missing}'
(here / 'tests.json').write_text(json.dumps(out, separators=(',', ':')) + '\n')
print(len(out), 'targets,', sum(len(v) for v in out.values()), 'tests')
