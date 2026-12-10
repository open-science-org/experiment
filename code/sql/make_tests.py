"""Writes tests.json: the hidden test inputs for each target of the sql set, with the reference's answers.
`python3 make_tests.py` (from this folder). Fixed seed, so the file is the same every time.

reference.py and tests.json are private (git-ignored): labs must not be able to find the answers. This file is
public; it reads the private reference. Before writing, it checks the reference three ways beyond its own tests,
and stops if any check fails:
  1. SQLite gives the same value for every well-typed random expression, on random rows;
  2. SQLite gives the same rows for every random one-table query (in the same order when ORDER BY fixes it);
  3. parsing the standard text of a tree, or a messy text of it (extra brackets, any case, odd spacing, comments),
     gives the tree back, and folding constants never changes a value."""
import importlib.util, json, pathlib, random, sqlite3, sys
here = pathlib.Path(__file__).parent
sys.path.insert(0, str(here.parent))
from runner import plain
spec = importlib.util.spec_from_file_location('reference', here / 'reference.py')
ref = importlib.util.module_from_spec(spec); spec.loader.exec_module(ref)
rnd = random.Random(20261206)


def chance(p):
    return rnd.random() < p


TEXTS = ['ann', 'Bob', 'cy', '', "o'neil", 'ZED', 'x y', 'a%b', 'a_c', 'bob', '10', 'Abc']
PATTERNS = ['a%', '%b', '_', '%', 'b_b', '%o%', 'ANN', "o''%", 'a\\%', '', 'x y', '%_%']
INT_COLS, TEXT_COLS = ['a', 'b', 'id'], ['s', 'u']
FUNCS_TEXT = ['UPPER', 'LOWER']


# --- Random expression trees, typed so that SQLite and the reference must agree --------------------------------

def gen(kind, depth, cols=True):
    """A random tree whose value is an int (INT, also conditions) or text (TEXT), or NULL; no rule is broken."""
    if depth <= 0 or chance(0.25):
        return leaf(kind, cols)
    d = depth - 1
    if kind == 'TEXT':
        r = rnd.random()
        if r < 0.45:
            return ['bin', '||', gen(rnd.choice(['INT', 'TEXT', 'TEXT']), d, cols), gen(rnd.choice(['INT', 'TEXT', 'TEXT']), d, cols)]
        if r < 0.8:
            return ['call', rnd.choice(FUNCS_TEXT), [gen('TEXT', d, cols)]]
        return ['call', 'COALESCE', [gen('TEXT', d, cols) for _ in range(rnd.choice([2, 2, 3]))]]
    r = rnd.random()
    if r < 0.25:
        return ['bin', rnd.choice(['+', '-', '*', '/', '%']), gen('INT', d, cols), gen('INT', d, cols)]
    if r < 0.4:
        k = rnd.choice(['INT', 'INT', 'TEXT', 'MIX'])
        a, b = (gen('INT', d, cols), gen('TEXT', d, cols)) if k == 'MIX' else (gen(k, d, cols), gen(k, d, cols))
        return ['bin', rnd.choice(['=', '<>', '<', '<=', '>', '>=']), a, b]
    if r < 0.55:
        return ['bin', rnd.choice(['AND', 'OR']), gen('INT', d, cols), gen('INT', d, cols)]
    if r < 0.6:
        return ['not', gen('INT', d, cols)]
    if r < 0.65:
        return ['neg', gen('INT', d, cols)]
    if r < 0.7:
        return ['isnull', gen(rnd.choice(['INT', 'TEXT']), d, cols), chance(0.5)]
    if r < 0.77:
        k = rnd.choice(['INT', 'TEXT'])
        return ['in', gen(k, d, cols), [gen(rnd.choice([k, k, 'INT', 'TEXT']), d - 1, cols) for _ in range(rnd.randint(1, 4))], chance(0.3)]
    if r < 0.84:
        pattern = ['str', rnd.choice(PATTERNS).replace("''", "'")] if chance(0.7) else gen('TEXT', d - 1, cols)
        return ['like', gen('TEXT', d, cols), pattern, chance(0.3)]
    if r < 0.9:
        k = rnd.choice(['INT', 'INT', 'TEXT'])
        return ['between', gen(k, d, cols), gen(k, d - 1, cols), gen(k, d - 1, cols), chance(0.3)]
    if r < 0.95:
        return ['call', 'LENGTH', [gen('TEXT', d, cols)]] if chance(0.5) else ['call', 'ABS', [gen('INT', d, cols)]]
    return ['call', 'COALESCE', [gen('INT', d, cols) for _ in range(rnd.choice([2, 3]))]]


def leaf(kind, cols):
    if chance(0.08):
        return ['null']
    if cols and chance(0.45):
        name = rnd.choice(INT_COLS if kind == 'INT' else TEXT_COLS)
        return ['col', 't' if chance(0.2) else '', name]
    if kind == 'INT':
        return ['num', rnd.choice([0, 1, 1, 2, 3, 5, 7, 10, 12, 30])]
    return ['str', rnd.choice(TEXTS)]


def wild(depth):
    """A random tree with no care for kinds: many break a rule (text in arithmetic, unknown functions, ...)."""
    if depth <= 0 or chance(0.3):
        return rnd.choice([['num', rnd.randint(0, 9)], ['str', rnd.choice(TEXTS)], ['null'], ['col', '', rnd.choice(INT_COLS + TEXT_COLS + ['zz'])]])
    d = depth - 1
    r = rnd.random()
    if r < 0.5:
        return ['bin', rnd.choice(['+', '-', '*', '/', '%', '||', '=', '<', 'AND', 'OR']), wild(d), wild(d)]
    if r < 0.6:
        return [rnd.choice(['neg', 'not']), wild(d)]
    if r < 0.7:
        return ['like', wild(d), wild(d), chance(0.5)]
    if r < 0.8:
        return ['between', wild(d), wild(d), wild(d), chance(0.5)]
    if r < 0.9:
        return ['in', wild(d), [wild(d) for _ in range(rnd.randint(1, 3))], chance(0.5)]
    return ['call', rnd.choice(['LENGTH', 'UPPER', 'ABS', 'COALESCE', 'NOPE', 'LOWER']), [wild(d) for _ in range(rnd.choice([1, 1, 2]))]]


def sqlite_text(tree):
    """A tree as SQLite text with every part bracketed, so that no precedence question arises."""
    k = tree[0]
    if k in ['num', 'str', 'null', 'col']:
        return ref.render_leaf(tree) if k != 'num' or tree[1] >= 0 else '(' + str(tree[1]) + ')'
    no = ' NOT' if tree[-1] is True else ''
    if k == 'bin':
        return '(' + sqlite_text(tree[2]) + ' ' + tree[1] + ' ' + sqlite_text(tree[3]) + ')'
    if k == 'neg':
        return '(- ' + sqlite_text(tree[1]) + ')'
    if k == 'not':
        return '(NOT ' + sqlite_text(tree[1]) + ')'
    if k == 'call':
        return tree[1] + '(' + ', '.join(sqlite_text(t) for t in tree[2]) + ')'
    if k == 'isnull':
        return '(' + sqlite_text(tree[1]) + ' IS' + no + ' NULL)'
    if k == 'in':
        return '(' + sqlite_text(tree[1]) + no + ' IN (' + ', '.join(sqlite_text(t) for t in tree[2]) + '))'
    if k == 'like':
        return '(' + sqlite_text(tree[1]) + no + ' LIKE ' + sqlite_text(tree[2]) + ')'
    return '(' + sqlite_text(tree[1]) + no + ' BETWEEN ' + sqlite_text(tree[2]) + ' AND ' + sqlite_text(tree[3]) + ')'


# --- Messy texts: the same tree written in other ways ------------------------------------------------------------

def messy_render(tree):
    """The standard text of a tree, but with redundant brackets here and there (they leave no mark)."""
    sub = lambda t, least: ref.bracket(messy_render(t), ref.node_level(t), 11 if chance(0.15) else least)
    k = tree[0]
    if k in ['num', 'str', 'null', 'col']:
        return ref.render_leaf(tree)
    if k == 'bin':
        op = '!=' if tree[1] == '<>' and chance(0.5) else tree[1]
        return sub(tree[2], ref.node_level(tree)) + ' ' + op + ' ' + sub(tree[3], ref.node_level(tree) + 1)
    if k in ['neg', 'not']:
        return ref.render_prefix(k, sub(tree[1], 9 if k == 'neg' else 3))
    if k == 'call':
        name = rnd.choice([tree[1], tree[1].lower(), tree[1].capitalize()])
        return name + '(' + ', '.join(sub(t, 0) for t in tree[2]) + ')'
    return ref.render_test(tree, sub)


TWO = ['<>', '!=', '<=', '>=', '||', '--']


def respace(text):
    """The same tokens with other spacing, keyword case and the odd comment."""
    toks = ref.tokenize(text)
    out = ''
    for k, tok in enumerate(toks):
        word = ref.token_text(tok)
        if tok[0] == 'kw':
            word = rnd.choice([word, word.lower(), word.capitalize()])
        if k:
            prev = toks[k - 1]
            tight_ok = (prev[0] == 'sym' or tok[0] == 'sym') and not (prev[0] == 'sym' and tok[0] == 'sym' and (prev[1] + word)[-2:] in TWO) \
                and not (prev[0] == 'sym' and (prev[1][-1:] + word[:1]) in TWO)
            out += rnd.choice(['', '', ' ']) if tight_ok else rnd.choice([' ', ' ', '  ', '\n', '\t', ' -- note\n'])
        out += word
    return rnd.choice(['', ' ', '\n']) + out + rnd.choice(['', ' ', ' -- end'])


# --- Layer 1 texts -----------------------------------------------------------------------------------------------

WORDS = ['select', 'FROM', 'Where', 'join', 'into', 'update', 'table', 'and', 'or', 'not', 'null', 'in', 'like', 'order', 'by',
         'limit', 'values', 'insert', 'as', 'distinct', 'selects', 'fromage', 'x', 'y1', '_z', 'People', 't', 'a_b', 'length', 'Upper']
SYMS = ['=', '<>', '!=', '<', '<=', '>', '>=', '+', '-', '*', '/', '%', '||', '(', ')', ',', '.', ';']


def soup(n):
    """Random SQL-like text: words, numbers, literals, symbols, blanks, comments."""
    parts = []
    for _ in range(n):
        r = rnd.random()
        if r < 0.45:
            parts.append(rnd.choice(WORDS))
        elif r < 0.55:
            parts.append(str(rnd.choice([0, 7, 12, 100, 2026])))
        elif r < 0.65:
            parts.append(ref.quote_text(rnd.choice(TEXTS + ['select', '; x', '(', ')', '-- no', 'from t'])))
        elif r < 0.95:
            parts.append(rnd.choice(SYMS))
        else:
            parts.append('-- ' + rnd.choice(['from t', 'a; b', '(', 'select']) + '\n')
    out = ''
    for p in parts:
        out += p + rnd.choice([' ', ' ', '  ', '\n', '\t'])
    return out.strip() if chance(0.7) else out


BAD_TEXTS = ["'open", 'a # b', '12abc', 'x ? y', 'a!b', '"quoted"', 'select @a', "it's", 'a ~ b', '3_', '{1}', 'é', 'a [1]', '1.5e3x']


def broken(text):
    """A text with one bad character or literal put in."""
    k = rnd.randint(0, len(text))
    return text[:k] + ' ' + rnd.choice(BAD_TEXTS) + ' ' + text[k:]


def statements_text(n):
    """Several statements separated by ; with literals and comments that hold ; and words like FROM."""
    pieces = []
    for _ in range(n):
        kind = rnd.random()
        if kind < 0.15:
            pieces.append('')
        elif kind < 0.6:
            pieces.append(soup(rnd.randint(1, 8)).replace(';', ','))
        else:
            pieces.append(rnd.choice(['select', 'SELECT', 'Select']) + ' ' + rnd.choice(['*', 'a', "'a;b'", 'x, y']) + ' ' + rnd.choice(['from', 'FROM']) + ' ' + rnd.choice(['t', 'People', 'b']) + rnd.choice(['', ' -- c;d\n', " where s = ';'"]))
    return rnd.choice([';', '; ', ';\n', ' ; ']).join(pieces) + rnd.choice(['', ';', ';;'])


def brackets_text():
    """Text with round brackets, some inside literals and comments."""
    out = ''
    for _ in range(rnd.randint(0, 12)):
        out += rnd.choice(['(', '(', ')', ')', 'a', ' 1 ', "')'", "'('", '-- )\n', ',', 'f(', ' x ', '((', '))'])
    return out


# --- Tables and queries ------------------------------------------------------------------------------------------

def value(kind):
    if chance(0.15):
        return None
    return rnd.randint(-5, 12) if kind == 'INT' else rnd.choice(TEXTS)


def table(n=None):
    cols = ['id', 'a', 'b', 's', 'u']
    kinds = ['INT', 'INT', 'INT', 'TEXT', 'TEXT']
    rows = [[value(k) for k in kinds] for _ in range(rnd.choice([0, 1, 3, 5, 6, 8, 10]) if n is None else n)]
    if rows and chance(0.4):
        rows += [list(r) for r in rnd.sample(rows, min(len(rows), 2))]
    return [cols, rows]


def row_of(t, r, alias):
    return ref.row_dict(t[0], r, alias)


def gen_query():
    """A random one-table query as text and its parts (for the SQLite check)."""
    alias = rnd.choice(['t', 't', 'x'])
    distinct = chance(0.2)
    items = []
    for _ in range(rnd.choice([1, 1, 2, 3])):
        r = rnd.random()
        if r < 0.15:
            items.append('*')
        elif r < 0.5:
            items.append((alias + '.' if chance(0.2) else '') + rnd.choice(['id', 'a', 'b', 's', 'u']))
        else:
            tree = gen(rnd.choice(['INT', 'TEXT']), rnd.choice([1, 2]))
            tree = requalify(tree, alias)
            items.append(ref.render_expr(tree) + (' AS ' + rnd.choice(['x1', 'total', 'v', 'out']) if chance(0.5) else ''))
    text = 'SELECT ' + ('DISTINCT ' if distinct else '') + ', '.join(items) + ' FROM t' + ('' if alias == 't' else rnd.choice([' AS ', ' ']) + alias)
    where = None
    if chance(0.6):
        where = requalify(gen('INT', rnd.choice([1, 2, 3])), alias)
        text += ' WHERE ' + ref.render_expr(where)
    order = []
    if chance(0.6):
        for _ in range(rnd.choice([1, 1, 2])):
            key = requalify(gen(rnd.choice(['INT', 'TEXT']), rnd.choice([0, 1])), alias)
            if ref.tree_columns(key):
                order.append([key, chance(0.4)])
        if order:
            text += ' ORDER BY ' + ', '.join(ref.render_expr(k) + (' DESC' if d else rnd.choice(['', ' ASC'])) for k, d in order)
    limit = None
    if chance(0.3):
        limit = rnd.randint(0, 4)
        text += ' LIMIT ' + str(limit)
        if chance(0.5):
            text += ' OFFSET ' + str(rnd.randint(0, 3))
    return text


def requalify(tree, alias):
    """Columns written t.x become alias.x (the query's own alias)."""
    if tree[0] == 'col':
        return ['col', alias if tree[1] else '', tree[2]]
    return [requalify(p, alias) if isinstance(p, list) and p and isinstance(p[0], str) else [requalify(q, alias) for q in p] if isinstance(p, list) else p for p in tree]


def mutate(text):
    """A small break in a text: a token dropped, doubled or swapped."""
    toks = ref.tokenize(text)
    if not toks:
        return text
    k = rnd.randrange(len(toks))
    r = rnd.random()
    if r < 0.4:
        toks = toks[:k] + toks[k + 1:]
    elif r < 0.7:
        toks = toks[:k] + [toks[k]] + toks[k:]
    else:
        j = rnd.randrange(len(toks))
        toks[k], toks[j] = toks[j], toks[k]
    return ref.join_tokens(toks)


# --- The three checks against the reference ----------------------------------------------------------------------

def check_sqlite_expressions(trees):
    con = sqlite3.connect(':memory:')
    checked = 0
    for tree in trees:
        for _ in range(3):
            t = table(1)
            row = row_of(t, t[1][0], 't')
            mine = ref.eval_expr(tree, row)
            got = con.execute('SELECT ' + sqlite_text(tree) + ' FROM (SELECT ? AS id, ? AS a, ? AS b, ? AS s, ? AS u) AS t', t[1][0]).fetchone()[0]
            if isinstance(got, float):
                continue  # SQLite left ints for floats (overflow): not a case for this check
            assert got == mine and type(got) == type(mine), f'SQLite gives {got!r}, the reference {mine!r}: {ref.render_expr(tree)} on {row}'
            checked += 1
    return checked


def check_sqlite_query(text, t):
    """Run a query on a table in SQLite and the reference; the rows must agree (as a multiset when the order is
    not fixed by ORDER BY + table order)."""
    q = ref.parse_select(ref.tokenize(text))
    mine = ref.run_query(q, t)[1]
    con = sqlite3.connect(':memory:')
    con.execute('CREATE TABLE t (id, a, b, s, u)')
    con.executemany('INSERT INTO t VALUES (?, ?, ?, ?, ?)', t[1])
    items = ', '.join('*' if it[0] == 'all' else sqlite_text(it[1]) for it in q[2])
    sql = 'SELECT ' + ('DISTINCT ' if q[1] else '') + items + ' FROM t' + ('' if q[4] == 't' else ' AS ' + q[4])
    sql += '' if q[5] is None else ' WHERE ' + sqlite_text(q[5])
    keys = [sqlite_text(k) + (' DESC' if d else '') for k, d in q[6]]
    ordered = not q[1]
    if ordered:
        keys.append(q[4] + '.rowid')
    sql += (' ORDER BY ' + ', '.join(keys)) if keys else ''
    if q[7] is not None and ordered:
        sql += ' LIMIT ' + str(q[7]) + ' OFFSET ' + str(q[8])
    got = [list(r) for r in con.execute(sql).fetchall()]
    if any(isinstance(v, float) for r in got for v in r):
        return 0
    if not ordered:
        if q[7] is not None:
            return 0  # which distinct rows a LIMIT keeps depends on an order SQLite does not fix
        key = lambda r: json.dumps(r)
        got, mine = sorted(got, key=key), sorted(mine, key=key)
    assert got == mine, f'SQLite gives {got}, the reference {mine}: {text} on {t}'
    return 1


def check_round_trips(trees):
    for tree in trees:
        assert ref.parse_whole(ref.render_expr(tree)) == tree, ref.render_expr(tree)
        messy = respace(messy_render(tree))
        assert ref.parse_whole(messy) == tree, messy
        folded = ref.fold_tree(tree)
        assert ref.render_expr(folded) == ref.fold_constants(ref.render_expr(tree))
        for _ in range(2):
            t = table(1)
            row = row_of(t, t[1][0], 't')
            try:
                want = ['ok', ref.eval_expr(tree, row)]
            except ValueError:
                want = ['error']
            try:
                got = ['ok', ref.eval_expr(ref.parse_whole(ref.render_expr(folded)), row)]
            except ValueError:
                got = ['error']
            assert got == want, (ref.render_expr(tree), ref.render_expr(folded), row)


# --- The cases ---------------------------------------------------------------------------------------------------

typed = [gen(rnd.choice(['INT', 'INT', 'TEXT']), rnd.choice([1, 2, 3, 4])) for _ in range(500)]
constant = [gen(rnd.choice(['INT', 'INT', 'TEXT']), rnd.choice([1, 2, 3, 4]), cols=False) for _ in range(200)]
wilds = [wild(rnd.choice([1, 2, 3])) for _ in range(150)]
print('SQLite agrees on', check_sqlite_expressions(typed + constant), 'expression values')
check_round_trips(typed + constant + wilds)
print('round trips hold for', len(typed + constant + wilds), 'trees')

texts = lambda trees: [rnd.choice([ref.render_expr, lambda t: respace(messy_render(t))])(t) for t in trees]
expr_texts = texts(typed[:200])
const_texts = texts(constant)
wild_texts = texts(wilds)
bad_exprs = ['', '1 +', 'not', 'a b', '()', '(1', '1)', 'f()', 'a is', 'a is not 1', 'a not b', 'a between 1', 'a between 1 or 2', 'a in ()', 'a in 1',
             'a like', 't.', 't.1', '.a', 'select', 'a ;', '1 = not 0', 'a = b = c', 'a < b < c', 'not not a', '- - 1', '-(-1)', 'x || - y', "'it''s' || 1",
             'a not in (1, 2) is null', 'a between b and c between d and e', 'not a = b', 'a and not b or c', 'f(a, b) + g(1)', 'TRUE or false',
             'a != b', '1 - 2 - 3', '1 - (2 - 3)', '2 * 3 % 4 / 5', 'a || b || c', '(a || b) || c', 'a || (b || c)', '-a || b', '-(a || b)',
             'a like b like c', 'a like (b like c)', 'x between 1 + 1 and 2 * 3', 'x between (1 and 2) and 3', 'a in (1, a in (2))', '12abc', "'open"]

queries = [gen_query() for _ in range(260)]
tables = [table() for _ in queries]
agree = sum(check_sqlite_query(q, t) for q, t in zip(queries, tables))
print('SQLite agrees on', agree, 'of', len(queries), 'queries (the rest have no fixed order or left ints)')

bad_queries = ['', 'select', 'select *', 'select * from', 'select * from t;', 'select from t', 'select * from t where', 'select * from t as', 'select a b from t',
               'select a as from t', 'select a from t limit', 'select a from t limit a', 'select a from t limit 3 offset', 'select a from t offset 1',
               'select a from t order a', 'select a from t order by', 'select a from t order by a where a > 1', 'select * from t where a > 1 where b > 1',
               'select * from t limit 1 limit 2', 'select a, from t', 'select * from select', 'delete from t', 'select * from t join u on true',
               'select distinct distinct a from t', 'select all a from t', 'select * from t x y', "select * from 't'", 'select (a from t',
               'SELECT * FROM t AS t', 'select t.* from t', 'select a as b, b as a from t order by a', 'select * from t order by 1', 'select count(*) from t']

small_db = lambda: {'t': table()}
L1 = [soup(rnd.randint(0, 14)) for _ in range(150)]
cases = {
    'normalize_sql': [[t] for t in L1[:110] + [broken(x) for x in L1[110:130]] + bad_exprs[:20] + queries[:30]] + [[t] for t in ['', ' ', '-- only', "'it''s'", "''", 'a--b\nc', 'f( (x) ).y ;', 'SeLeCt Select', '1--2', "'--'", '\t\r\n', 'a,b,c;d']],
    'split_statements': [[statements_text(rnd.randint(1, 5))] for _ in range(120)] + [[broken(statements_text(2))] for _ in range(15)] + [[t] for t in ['', ';', ';;;', "';'", "'a;b'; c", '-- ;\n', 'a -- ;\nb; c', 'select 1;select 2', ' ; x ; ']],
    'keyword_counts': [[t] for t in L1[:120] + [broken(x) for x in L1[120:135]] + queries[30:60]] + [[t] for t in ['', "'select'", '-- from', 'Select select SELECT selects', 'null NULL Null nullable', 'in In iN into INTO']],
    'table_names': [[statements_text(rnd.randint(1, 4)) + ' ' + soup(rnd.randint(0, 8))] for _ in range(100)] + [[t] for t in L1[:40] + [broken(x) for x in L1[40:50]]] + [[t] for t in [
        '', 'from t', 'FROM T from t', "from 'x'", 'from -- c\n x', 'join a join b JOIN A', 'insert into t values (1)', 'update u set a = 1', 'create table v (a)', 'from select', 'into', 'table.x', 'from t.x', 'From People, Orders']],
    'balanced': [[brackets_text()] for _ in range(140)] + [[broken(brackets_text())] for _ in range(10)] + [[t] for t in ['', '(', ')', '()', ')(', "'('", "(')')", '-- (\n)', '(( ))', '(a, (b), c)', 'f(g(h(1)))']],
    'parse_expression': [[t] for t in expr_texts + const_texts[:40] + wild_texts[:60]] + [[mutate(t)] for t in expr_texts[:60]] + [[t] for t in bad_exprs],
    'eval_constant': [[t] for t in const_texts + wild_texts[:60]] + [[mutate(t)] for t in const_texts[:30]] + [[t] for t in [
        '1 + 2 * 3', '7 / 2', '-7 / 2', '7 % -2', '-7 % 2', '1 / 0', '1 % 0', "'a' || 1", "1 || 2", "null || 'a'", "'a' + 1", "- 'a'", '5 < \'1\'', "'B' < 'a'", 'not 5', 'not null',
        'null and 0', 'null or 1', 'null and 1', "'a' and 1", '1 in (null, 1)', '2 in (null, 1)', 'null in (1)', '2 not in (1, null)', "'ABC' like 'a%'", "'abc' like 'a_'", "1 like '1'",
        "null like 'a'", '2 between 1 and 3', '2 not between 3 and 1', 'null between 1 and 2', '1 between null and 0', "length('abc')", "length(12)", 'abs(-4)', "abs('a')", "upper('abé')",
        'coalesce(null, null)', 'coalesce(1)', 'nope(1)', 'length()', 'x', 'true + true', 'false or null', '1 is null', 'null is not null', "'' is null"]],
    'eval_on_row': [],
    'columns_used': [[t] for t in expr_texts[:150] + wild_texts[:40]] + [[t] for t in bad_exprs[:25]] + [[t] for t in ['1', 'a', 't.a + a', 'b + a * b', 'f(z, y, x)', 'x in (y, z)', "'a' || x", 'a.b.c']],
    'format_expression': [[t] for t in expr_texts + const_texts[:40] + wild_texts[:60]] + [[mutate(t)] for t in expr_texts[:40]] + [[t] for t in bad_exprs],
    'fold_constants': [[t] for t in expr_texts[:150] + const_texts[:60] + wild_texts[:60]] + [[t] for t in bad_exprs[:20]] + [[t] for t in [
        'a + 2 * 3', '(a + 2) * 3', '0 * a', '1 - 4 + a', 'a + (1 - 4)', '-(1 + 2)', '-(-1)', 'a - -1', '1 / 0 + a', "(1 + 'a') * (2 + 2)", "'a' || 'b' = s", 'not (1 = 1) or a',
        'a in (1 + 1, 2 * 2)', 'coalesce(a, 1 + 1)', "upper('x') like s", 'a between 1 + 1 and 9 - 1', '7 / 2 * a', '-7 % 2 = a', 'abs(-3) - a', "length('abc') * -a", '-(2) || a']],
    'filter_rows': [],
    'compute_column': [],
    'sort_by': [],
    'parse_query': [[q] for q in queries[:150]] + [[respace(q)] for q in queries[150:200]] + [[mutate(q)] for q in queries[:50]] + [[q] for q in bad_queries],
    'run_select': [[{'t': t}, q] for q, t in zip(queries, tables)] + [[{'t': table()}, mutate(q)] for q in queries[:30]] + [[small_db(), q] for q in bad_queries] + [[{'u': table()}, q] for q in queries[:5]],
    'select_value': [],
    'show_select': [[{'t': t}, q] for q, t in zip(queries[:120], tables[:120])] + [[small_db(), q] for q in bad_queries[:10]],
    'query_columns': [[{'t': t}, q] for q, t in zip(queries[100:220], tables[100:220])] + [[small_db(), q] for q in bad_queries] + [[{'u': table()}, q] for q in queries[:5]],
    'format_query': [[q] for q in queries[:100]] + [[respace(q)] for q in queries[100:180]] + [[mutate(q)] for q in queries[:30]] + [[q] for q in bad_queries],
}

# Row cases: an expression and a row (or rows) of table t.
for tree in typed[200:420]:
    t = table(1)
    text = rnd.choice([ref.render_expr, lambda x: respace(messy_render(x))])(tree)
    cases['eval_on_row'].append([text, row_of(t, t[1][0], 't' if chance(0.6) else '')])
for tree in wilds[:60]:
    t = table(1)
    cases['eval_on_row'].append([ref.render_expr(tree), row_of(t, t[1][0], '')])
cases['eval_on_row'] += [[t, {'a': 1}] for t in ['zz', 't.a', 'A', 'a + b']] + [[t, {'a': None, 't.a': None}] for t in ['a is null', 't.a is not null', 'a = null', 'coalesce(t.a, 3)']]

for tree in typed[:300]:
    t = table()
    rows = t[1]
    kind = rnd.random()
    tree = requalify(tree, '')
    text = rnd.choice([ref.render_expr, lambda x: respace(messy_render(x))])(tree)
    if tree in typed[:150] and tree[0] in ['bin', 'not', 'isnull', 'in', 'like', 'between'] or kind < 0.08:
        cases['filter_rows'].append([text, t[0], rows])
    cases['compute_column'].append([text, t[0], rows]) if kind < 0.65 else cases['sort_by'].append([text, t[0], rows])
for tree in wilds[60:110]:
    t = table()
    cases[rnd.choice(['filter_rows', 'compute_column', 'sort_by'])].append([ref.render_expr(tree), t[0], t[1]])
for name in ['filter_rows', 'compute_column', 'sort_by']:
    cases[name] += [[t, ['id', 'a', 'b', 's', 'u'], table()[1]] for t in ['t.a > 1', 'zz', '', 'a +', 's', 'a', 'b desc']]

for q, t in zip(queries, tables):
    # Mostly queries made to give one value (ids made distinct); some that give several rows or columns, or none.
    if chance(0.75):
        t = [t[0], [[k + 1] + r[1:] for k, r in enumerate(table(rnd.randint(1, 8))[1])]]
        tree = requalify(gen(rnd.choice(['INT', 'TEXT']), 2), 't')
        where = ' where id = ' + str(rnd.randint(1, len(t[1]) + 1)) if chance(0.6) else ' limit 1' if chance(0.85) else ''
        q = 'select ' + ref.render_expr(tree) + ' from t' + where
    cases['select_value'].append([{'t': t}, q])
cases['select_value'] += [[small_db(), q] for q in bad_queries[:10]]

out = {}
for name, inputs in cases.items():
    f, rows = getattr(ref, name), []
    for args in inputs:
        try: rows.append([args, {'ok': plain(f(*json.loads(json.dumps(args))))}])
        except RecursionError: rows.append([args, {'error': 'RecursionError'}])
        except Exception as e:
            assert isinstance(e, ValueError), f'{name}{tuple(args)} raised {type(e).__name__}: {e}'
            rows.append([args, {'error': type(e).__name__}])
    out[name] = rows
    errs = sum(1 for _, r in rows if 'error' in r)
    print(f'{name}: {len(rows)} cases, {errs} raise')
(here / 'tests.json').write_text(json.dumps(out, separators=(',', ':')) + '\n')
