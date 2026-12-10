"""Writes tests.json for the sql40 set (the medium size): the sql set's tests, unchanged, plus hidden tests for
the targets of layers 4 (grouping) and 5 (changing data). `python3 make_tests.py` (from this folder), after
`python3 ../sql_sizes.py`. Fixed seed. Needs the private reference.

Checks before writing, each of which stops the script if it fails:
  1. SQLite gives the same rows (as a set with counts) for every random grouped query without LIMIT;
  2. SQLite ends with the same tables, and gives the same query results, for every random script."""
import importlib.util, json, pathlib, random, sqlite3, sys
here = pathlib.Path(__file__).parent
sys.path.insert(0, str(here.parent))
from runner import plain


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    return mod


small = load('small_tests', here.parent / 'sql' / 'make_tests.py')   # the generators of the small size (rewrites its tests.json, the same)
ref = load('reference40', here / 'reference.py')
rnd = random.Random(40)
small.rnd = rnd
chance, gen, sqlite_text, respace, mutate, table = small.chance, small.gen, small.sqlite_text, small.respace, small.mutate, small.table
COLS = ['id', 'a', 'b', 's', 'u']


def aggregate(depth=1):
    r = rnd.random()
    if r < 0.2:
        return ['call', 'COUNT', [['num', 1]]]
    if r < 0.4:
        return ['call', 'COUNT', [gen(rnd.choice(['INT', 'TEXT']), depth)]]
    if r < 0.65:
        return ['call', 'SUM', [gen('INT', depth)]]
    return ['call', rnd.choice(['MIN', 'MAX']), [gen(rnd.choice(['INT', 'INT', 'TEXT']), depth)]]


def agg_expr():
    """An int-valued expression of aggregates."""
    r = rnd.random()
    a = aggregate()
    if r < 0.6:
        return a
    if r < 0.8 and a[1] in ['COUNT', 'SUM']:
        return ['bin', rnd.choice(['+', '-', '*']), a, ['num', rnd.randint(1, 3)]]
    return ['bin', rnd.choice(['+', '-']), ['call', 'COUNT', [['num', 1]]], ['call', 'COUNT', [gen('INT', 1)]]]


def gen_grouped():
    """A random grouped query as text that SQLite reads the same way: bare columns only as group keys."""
    keys = [rnd.choice([['col', '', rnd.choice(COLS)], gen(rnd.choice(['INT', 'TEXT']), 1)]) for _ in range(rnd.choice([0, 1, 1, 1, 2]))]
    keys = [k for k in keys if ref.tree_columns(k)]
    items = [k for k in keys if chance(0.8)] + [agg_expr() for _ in range(rnd.choice([1, 1, 2]))]
    rnd.shuffle(items)
    names = iter(['n', 'total', 'v', 'x1', 'x2', 'x3'])
    text = 'SELECT ' + ', '.join(ref.render_expr(t) + (' AS ' + next(names) if chance(0.3) else '') for t in items) + ' FROM t'
    if chance(0.5):
        text += ' WHERE ' + ref.render_expr(gen('INT', rnd.choice([1, 2])))
    if keys:
        text += ' GROUP BY ' + ', '.join(ref.render_expr(k) for k in keys)
        if chance(0.35):
            text += ' HAVING ' + ref.render_expr(['bin', rnd.choice(['>', '>=', '<', '=']), agg_expr(), ['num', rnd.randint(0, 4)]])
    if chance(0.4):
        order = [rnd.choice(keys + [agg_expr()]) for _ in range(rnd.choice([1, 2]))]
        text += ' ORDER BY ' + ', '.join(ref.render_expr(k) + rnd.choice(['', ' DESC', ' ASC']) for k in order)
    if chance(0.2):
        text += ' LIMIT ' + str(rnd.randint(0, 3)) + (' OFFSET 1' if chance(0.4) else '')
    return text.replace('COUNT(1)', rnd.choice(['COUNT(1)', 'COUNT(*)', 'count( * )']))


def sqlite_with(t):
    con = sqlite3.connect(':memory:')
    con.execute('CREATE TABLE t (id, a, b, s, u)')
    con.executemany('INSERT INTO t VALUES (?, ?, ?, ?, ?)', t[1])
    return con


def bag(rows):
    return sorted(json.dumps(list(r)) for r in rows)


def check_grouped(text, t):
    q = ref.parse_grouped(ref.tokenize(text))
    if q[8] is not None:
        return 0
    mine = ref.run_grouped(q, t)[1]
    sql = 'SELECT ' + ', '.join(sqlite_text(it[1]) for it in q[1]) + ' FROM t' + ('' if q[4] is None else ' WHERE ' + sqlite_text(q[4]))
    sql += ('' if not q[5] else ' GROUP BY ' + ', '.join(sqlite_text(k) for k in q[5])) + ('' if q[6] is None else ' HAVING ' + sqlite_text(q[6]))
    got = sqlite_with(t).execute(sql).fetchall()
    if any(isinstance(v, float) for r in got for v in r):
        return 0
    assert bag(got) == bag(mine), f'SQLite gives {got}, the reference {mine}: {text} on {t}'
    return 1


# --- Scripts -----------------------------------------------------------------------------------------------------

def const(kind):
    return ref.render_expr(gen(kind, rnd.choice([0, 0, 1]), cols=False))


def gen_statement():
    r = rnd.random()
    if r < 0.35:
        cols = None if chance(0.6) else rnd.sample(COLS, rnd.randint(1, 4))
        kinds = {'id': 'INT', 'a': 'INT', 'b': 'INT', 's': 'TEXT', 'u': 'TEXT'}
        rows = ['(' + ', '.join(const(kinds[c]) for c in (cols or COLS)) + ')' for _ in range(rnd.randint(1, 3))]
        return 'INSERT INTO t' + ('' if cols is None else ' (' + ', '.join(cols) + ')') + ' VALUES ' + ', '.join(rows)
    where = ' WHERE ' + ref.render_expr(small.requalify(gen('INT', rnd.choice([1, 2])), 't')) if chance(0.75) else ''
    if r < 0.55:
        sets = rnd.sample(['a', 'b', 's', 'u'], rnd.choice([1, 1, 2]))
        return 'UPDATE t SET ' + ', '.join(c + ' = ' + ref.render_expr(gen('INT' if c in 'ab' else 'TEXT', 1)) for c in sets) + where
    if r < 0.65:
        return 'DELETE FROM t' + where
    if r < 0.85:
        return small.gen_query().replace(' FROM t AS x', ' FROM t x')
    return gen_grouped()


def gen_script():
    return 'CREATE TABLE t (id, a, b, s, u); ' + '; '.join(gen_statement() for _ in range(rnd.randint(2, 7)))


def sqlite_statement(stmt):
    kind = stmt[0]
    if kind == 'insert':
        return 'INSERT INTO t' + ('' if stmt[2] is None else ' (' + ', '.join(stmt[2]) + ')') + ' VALUES ' + ', '.join('(' + ', '.join(sqlite_text(x) for x in row) + ')' for row in stmt[3])
    where = '' if stmt[-1] is None else ' WHERE ' + sqlite_text(stmt[-1])
    if kind == 'update':
        return 'UPDATE t SET ' + ', '.join(c + ' = ' + sqlite_text(x) for c, x in stmt[2]) + where
    return 'DELETE FROM t' + where


def check_script(text):
    """The reference's final table equals SQLite's; plain and grouped queries are checked on the way by the checks
    of their own layers, here only that they run."""
    db, con = {}, sqlite3.connect(':memory:')
    for tokens in ref.statement_tokens(text):
        stmt = ref.parse_statement(tokens)
        db, result = ref.apply_statement(db, stmt)
        if stmt[0] == 'create':
            con.execute('CREATE TABLE t (id, a, b, s, u)')
        elif stmt[0] in ['insert', 'update', 'delete']:
            cur = con.execute(sqlite_statement(stmt))
            assert cur.rowcount == result, f'SQLite changed {cur.rowcount} rows, the reference {result}: {text}'
    got = [list(r) for r in con.execute('SELECT * FROM t ORDER BY rowid').fetchall()]
    if any(isinstance(v, float) for r in got for v in r):
        return 0
    assert got == db['t'][1], f'SQLite ends with {got}, the reference with {db["t"][1]}: {text}'
    return 1


grouped = [gen_grouped() for _ in range(260)]
tables = [table() for _ in grouped]
print('SQLite agrees on', sum(check_grouped(q, t) for q, t in zip(grouped, tables)), 'of', len(grouped), 'grouped queries (the rest have a LIMIT or left ints)')
scripts = []
while len(scripts) < 220:
    s = gen_script()
    try:
        ref.run_statements(s)
    except ValueError:
        continue
    scripts.append(s)
print('SQLite agrees on the final table of', sum(check_script(s) for s in scripts), 'of', len(scripts), 'scripts')

bad_grouped = ['', 'select', 'select * from t', 'select count(*) from', 'select a from t group by', 'select a from t group a', 'select a from t having', 'select sum(a, b) from t',
               'select sum(sum(a)) from t', 'select max() from t', 'select a from t group by a having', 'select a from t order by a group by a', 'select a from t having a > 1 group by a',
               'select distinct a from t group by a', 'select count(*) from t where count(*) > 1', "select sum(s) from t", 'select a from t', 'select a, count(*) from t',
               'select count(*) from t limit 1 offset 1', 'select count ( * ), COUNT(*) as n, count(a) from t', 'select a from t group by a, b', 'select min(s), max(s), min(a) from t group by b > 1',
               'select zz from t group by a', 'select count(*) from zz', 'select a + count(*) from t group by a order by a + count(*) desc', 'select count(*) from t group by a having sum(b) is null']
agg_texts = [ref.render_expr(agg_expr()) for _ in range(120)] + ['count(*)', 'COUNT( * ) + 1', 'sum(a) + a', 'a', 'max(a) - min(a)', 'sum(s)', 'count(a, b)', 'max(max(a))', 'sum()', 'count(*) > 2 and max(s) like \'a%\'',
                                                                     'abs(min(a))', 'coalesce(sum(a), 0)', 'min(s) || max(s)', '1', 'zz', 'sum(a', 'count(zz)']
plain_exprs = [ref.render_expr(small.requalify(gen(rnd.choice(['INT', 'TEXT']), rnd.choice([0, 1, 2])), '')) for _ in range(150)]
db_of = lambda t: {'t': t}
bad_statements = ['', 'create', 'create table', 'create table t', 'create table t ()', 'create table t (a,)', 'create table t (a, a)', 'create table t (a) x', 'create t (a)', 'insert into t', 'insert into t values',
                  'insert into t values ()', 'insert into t values (1),', 'insert into t () values (1)', 'insert into t (a, a) values (1, 2)', 'insert t values (1)', 'insert into t values (1) (2)',
                  'update t', 'update t set', 'update t set a', 'update t set a = ', 'update t set a = 1,', 'update t set a = 1 where', 'update set a = 1', 'delete t', 'delete from', 'delete from t where',
                  'delete from t x', 'drop table t', 'select * from t; select * from t', 'begin', 'insert into t values (1, 2, 3, 4, 5) where a = 1', 'update t set a = 1 b = 2', 'UPDATE t SET a = 1, a = 2',
                  "insert into t (zz) values (1)", 'insert into t values (1)', 'insert into t values (a, 1, 2, 3, 4)', 'update t set zz = 1', 'delete from zz', 'create table t (x)', 'update t set a = s + 1',
                  "insert into t (u, id) values ('x', 1), ('y', 2)", 'delete from t', 'update t set a = b, b = a', 'update t set a = t.a + 1 where t.b is not null']
statements = [gen_statement() for _ in range(170)]
bad_scripts = ['', ';', ';;', 'select * from t', 'create table t (a); create table t (a)', 'create table t (a); insert into t values (1, 2)', 'create table t (a); insert into u values (1)',
               'create table t (a) create table u (b)', 'create table t (a);; insert into t values (1); select a from t;', "create table t (a); insert into t values ('a;b'); select a from t -- ; x",
               'create table b (x); create table a (y); insert into a values (1); insert into b values (2); select x from b', 'create table t (a); insert into t values (1); update t set a = a + 1; update t set a = a * 10; select a from t',
               'create table t (a, b); insert into t (b) values (1); insert into t (b, a) values (2, 3); select * from t', 'create table t (a); delete from t; select count(*) from t', 'create table T (a); insert into t values (1)']

cases = {
    'parse_group_query': [[q] for q in grouped[:140]] + [[respace(q)] for q in grouped[140:190]] + [[mutate(q)] for q in grouped[:50]] + [[q] for q in bad_grouped],
    'run_group_query': [[db_of(t), q] for q, t in zip(grouped, tables)] + [[db_of(table()), mutate(q)] for q in grouped[:25]] + [[db_of(table()), q] for q in bad_grouped] + [[{'u': table()}, q] for q in grouped[:4]],
    'aggregate_column': [[x, COLS, table()[1]] for x in agg_texts + agg_texts[:60]] + [[x, COLS, []] for x in agg_texts[:30]],
    'count_by': [[x, COLS, table()[1]] for x in plain_exprs] + [[x, COLS, table()[1]] for x in ['a', 's', 'a is null', 'zz', '', 'a +', 'count(*)', 'a > 1 and s']] + [['a', COLS, []]],
    'column_stats': [[x, COLS, table()[1]] for x in plain_exprs[:110]] + [[x, COLS, table()[1]] for x in ['zz', 'a', 's', '', 'a +', 'count(*)', 'a + s']] + [['a', COLS, []], ['x', ['x'], [[None], [None]]], ['x', ['x'], [[3], ['3'], [None], ['a'], [-1]]]],
    'group_keys': [[rnd.sample(plain_exprs, rnd.choice([1, 1, 2, 3])), COLS, table()[1]] for _ in range(120)] + [[[], COLS, table()[1]], [[], COLS, []], [['a'], COLS, []], [['zz'], COLS, table(3)[1]], [['a', ''], COLS, table()[1]], [['a', 'a'], COLS, table()[1]]],
    'uses_aggregate': [[x] for x in agg_texts + plain_exprs[:90]] + [[mutate(x)] for x in agg_texts[:25]] + [[x] for x in ['', 'count', 'count + 1', 'sum(1', 'f(max(a))', 'counts(a)', 'Max(a)', "'max(a)'", 'a in (min(b), 2)', 'total(a)']],
    'group_value': [],
    'show_group_query': [[db_of(t), q] for q, t in zip(grouped[:110], tables[:110])] + [[db_of(table()), q] for q in bad_grouped[:12]],
    'format_group_query': [[q] for q in grouped[:110]] + [[respace(q)] for q in grouped[110:180]] + [[mutate(q)] for q in grouped[:30]] + [[q] for q in bad_grouped],
    'parse_sql_statement': [[s] for s in statements] + [[respace(s)] for s in statements[:50]] + [[mutate(s)] for s in statements[:50]] + [[s] for s in bad_statements],
    'execute': [[db_of(table()), s] for s in statements] + [[db_of(table()), mutate(s)] for s in statements[:25]] + [[db_of(table()), s] for s in bad_statements] + [[{}, s] for s in statements[:8] + ['create table t (a, b)', 'create table u (x)']]
               + [[{'t': table(), 'u': [['x'], [[1]]]}, s] for s in statements[:10] + ['create table a (y)', 'create table u (x)', 'create table z (y)', 'insert into u values (2)']],
    'run_script': [[s] for s in scripts[:150]] + [[mutate(s)] for s in scripts[:40]] + [[s] for s in bad_scripts],
    'script_tables': [[s] for s in scripts[100:220]] + [[mutate(s)] for s in scripts[40:60]] + [[s] for s in bad_scripts],
    'rows_changed': [[db_of(table()), s] for s in statements] + [[db_of(table()), s] for s in bad_statements] + [[{}, 'create table t (a)'], [{}, 'delete from t']],
    'dump_table': [[db_of(table()), 't'] for _ in range(100)] + [[{'t': table(), 'u': [['x', 'y'], [[-1, "it's"], [None, ''], [0, 'a b']]]}, n] for n in ['u', 't', 'zz', 'T']] + [[{}, 't'], [{'e': [['only'], []]}, 'e']],
    'statement_kind': [[s] for s in statements] + [[mutate(s)] for s in statements[:40]] + [[s] for s in bad_statements],
    'format_statement': [[s] for s in statements] + [[respace(s)] for s in statements[:60]] + [[mutate(s)] for s in statements[:30]] + [[s] for s in bad_statements],
    'query_after': [],
    'table_after': [[s, 't'] for s in scripts[:110]] + [[mutate(s), 't'] for s in scripts[110:130]] + [[s, n] for s in bad_scripts for n in ['t', 'a']],
}
for q, t in zip(grouped, tables):
    if chance(0.7):
        q = 'select ' + ref.render_expr(agg_expr()) + ' from t' + (' where ' + ref.render_expr(gen('INT', 1)) if chance(0.4) else '')
    cases['group_value'].append([db_of(t), q])
cases['group_value'] += [[db_of(table()), q] for q in bad_grouped[:12]]
for s in scripts[:170]:
    q = rnd.choice([small.gen_query().replace(' FROM t AS x', ' FROM t x'), gen_grouped()])
    cases['query_after'].append([s, q])
cases['query_after'] += [[scripts[k], q] for k, q in enumerate(['', 'delete from t', 'select * from zz', 'select', 'insert into t values (1, 2, 3, 4, 5)', 'select * from t; select * from t'])] + [[s, 'select * from t'] for s in bad_scripts]

out = dict(json.loads((here.parent / 'sql' / 'tests.json').read_text()))
for name, inputs in cases.items():
    f, rows = getattr(ref, name), []
    for args in inputs:
        try: rows.append([args, {'ok': plain(f(*json.loads(json.dumps(args))))}])
        except RecursionError: rows.append([args, {'error': 'RecursionError'}])
        except Exception as e:
            assert isinstance(e, ValueError), f'{name}{tuple(args)} raised {type(e).__name__}: {e}'
            rows.append([args, {'error': type(e).__name__}])
    out[name] = rows
    print(f'{name}: {len(rows)} cases, {sum(1 for _, r in rows if "error" in r)} raise')
(here / 'tests.json').write_text(json.dumps(out, separators=(',', ':')) + '\n')
