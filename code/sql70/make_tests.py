"""Writes tests.json for the sql70 set (the full size): the sql40 set's tests, unchanged, plus hidden tests for the
targets of layers 6 (joins), 7 (subqueries, transactions) and 8 (indexes, plans, CSV). `python3 make_tests.py`
(from this folder), after `python3 ../sql_sizes.py`. Fixed seed. Needs the private reference.

Checks before writing, each of which stops the script if it fails:
  1. SQLite gives the same rows (as a set with counts) for every random join query without LIMIT;
  2. SQLite gives the same rows for random queries with subqueries (where the two agree on what a subquery means);
  3. SQLite ends with the same table for every random session with transactions;
  4. a one-table query gives the same result as a join query, by its plan, and as a plain or grouped query;
  5. writing a result as CSV and reading it back gives the same values."""
import importlib.util, json, pathlib, random, sqlite3, sys
here = pathlib.Path(__file__).parent
sys.path.insert(0, str(here.parent))
from runner import plain


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    return mod


mid = load('mid_tests', here.parent / 'sql40' / 'make_tests.py')   # the generators below (rewrites their tests.json, the same)
small = mid.small
ref = load('reference70', here / 'reference.py')
rnd = random.Random(70)
small.rnd = mid.rnd = rnd
chance, gen, sqlite_text, respace, mutate, table, bag = small.chance, small.gen, small.sqlite_text, small.respace, small.mutate, small.table, mid.bag
COLS, OCOLS = ['id', 'a', 'b', 's', 'u'], ['id', 'tid', 'a', 'w']
TEXTS = small.TEXTS


def other(n=None):
    rows = [[rnd.randint(1, 6) if chance(0.9) else None, rnd.randint(-2, 8) if chance(0.85) else None, rnd.randint(-5, 12) if chance(0.85) else None, rnd.choice(TEXTS) if chance(0.85) else None]
            for _ in range(rnd.choice([0, 1, 2, 4, 6]) if n is None else n)]
    return [OCOLS, rows]


def join_db():
    t = table()
    for k, r in enumerate(t[1]):
        if chance(0.8):
            r[0] = rnd.randint(-2, 8)
    return {'t': t, 'o': other()}


def jleaf(kind, cols):
    """cols: [[alias, name, kind, bare_ok], ...]"""
    fits = [c for c in cols if c[2] == kind]
    if fits and chance(0.7):
        c = rnd.choice(fits)
        return ['col', '' if c[3] and chance(0.5) else c[0], c[1]]
    return ['null'] if chance(0.05) else ['num', rnd.randint(0, 6)] if kind == 'INT' else ['str', rnd.choice(TEXTS)]


def jexpr(kind, depth, cols):
    if depth <= 0 or chance(0.3):
        return jleaf(kind, cols)
    d = depth - 1
    if kind == 'TEXT':
        return ['bin', '||', jexpr('TEXT', d, cols), jexpr(rnd.choice(['INT', 'TEXT']), d, cols)] if chance(0.6) else ['call', rnd.choice(['UPPER', 'LOWER']), [jexpr('TEXT', d, cols)]]
    r = rnd.random()
    if r < 0.3:
        return ['bin', rnd.choice(['+', '-', '*']), jexpr('INT', d, cols), jexpr('INT', d, cols)]
    if r < 0.65:
        k = rnd.choice(['INT', 'INT', 'TEXT'])
        return ['bin', rnd.choice(['=', '<>', '<', '<=', '>', '>=']), jexpr(k, d, cols), jexpr(k, d, cols)]
    if r < 0.85:
        return ['bin', rnd.choice(['AND', 'OR']), jexpr('INT', d, cols), jexpr('INT', d, cols)]
    return ['isnull', jexpr(rnd.choice(['INT', 'TEXT']), d, cols), chance(0.5)]


KINDS = {'id': 'INT', 'a': 'INT', 'b': 'INT', 'tid': 'INT', 's': 'TEXT', 'u': 'TEXT', 'w': 'TEXT'}


def gen_join():
    """A random join query: t joined to o, sometimes to t again; text and whether SQLite fixes nothing we do not."""
    ta = rnd.choice(['t', 't', 'x'])
    sources = [['t', ta]]
    for _ in range(rnd.choice([0, 1, 1, 1, 2])):
        tbl = rnd.choice(['o', 'o', 't'])
        alias = rnd.choice([a for a in ([tbl] if tbl == 'o' else []) + ['y', 'z', 'q'] if a not in [s[1] for s in sources]])
        sources.append([tbl, alias])
    cols = []
    text = ''
    for k, (tbl, alias) in enumerate(sources):
        names = COLS if tbl == 't' else OCOLS
        cols += [[alias, n, KINDS[n], False] for n in names]
        for c in cols:
            c[3] = sum(1 for x in cols if x[1] == c[1]) == 1
        ref_name = tbl + ('' if alias == tbl else rnd.choice([' AS ', ' ']) + alias)
        if k == 0:
            text = ' FROM ' + ref_name
        else:
            new, old = rnd.choice([c for c in cols if c[0] == alias and c[2] == 'INT']), rnd.choice([c for c in cols if c[0] != alias and c[2] == 'INT'])
            on = ['bin', rnd.choice(['=', '=', '=', '<', '>=']), ['col', old[0], old[1]], ['col', new[0], new[1]]] if chance(0.8) else jexpr('INT', 2, [c[:3] + [False] for c in cols])
            text += rnd.choice([' JOIN ', ' JOIN ', ' LEFT JOIN ']) + ref_name + ' ON ' + ref.render_expr(on)
    where = ' WHERE ' + ref.render_expr(jexpr('INT', 2, cols)) if chance(0.4) else ''
    if chance(0.3):
        keys = [jleaf(rnd.choice(['INT', 'TEXT']), cols) for _ in range(rnd.choice([1, 1, 2]))]
        keys = [k for k in keys if k[0] == 'col']
        aggs = [['call', rnd.choice(['COUNT', 'SUM', 'MIN', 'MAX']), [jexpr('INT', 1, cols)]] for _ in range(rnd.choice([1, 2]))] + ([['call', 'COUNT', [['num', 1]]]] if chance(0.5) else [])
        items = ', '.join(ref.render_expr(x) for x in keys + aggs)
        tail = (' GROUP BY ' + ', '.join(ref.render_expr(k) for k in keys) if keys else '') + (' HAVING ' + ref.render_expr(['bin', '>', aggs[0], ['num', 1]]) if keys and chance(0.3) else '')
        tail += ' ORDER BY ' + ref.render_expr(rnd.choice(keys + aggs)) + rnd.choice(['', ' DESC']) if chance(0.4) else ''
        return 'SELECT ' + ('DISTINCT ' if chance(0.1) else '') + items + text + where + tail
    items = []
    for _ in range(rnd.choice([1, 2, 3])):
        r = rnd.random()
        items.append('*' if r < 0.15 else ref.render_expr(jexpr(rnd.choice(['INT', 'TEXT']), rnd.choice([0, 0, 1]), cols)) + (' AS ' + rnd.choice(['x1', 'total', 'v9']) if chance(0.3) else ''))
    tail = ''
    if chance(0.5):
        keys = [jexpr(rnd.choice(['INT', 'TEXT']), rnd.choice([0, 1]), cols) for _ in range(rnd.choice([1, 2]))]
        keys = [k for k in keys if ref.tree_columns(k)]
        tail = ' ORDER BY ' + ', '.join(ref.render_expr(k) + rnd.choice(['', ' DESC']) for k in keys) if keys else ''
    if chance(0.15):
        tail += ' LIMIT ' + str(rnd.randint(0, 4)) + (' OFFSET 1' if chance(0.3) else '')
    return 'SELECT ' + ('DISTINCT ' if chance(0.15) else '') + ', '.join(items) + text + where + tail


def sqlite_db(db):
    con = sqlite3.connect(':memory:', isolation_level=None)
    for name, (columns, rows) in db.items():
        con.execute(f'CREATE TABLE {name} ({", ".join(columns)})')
        con.executemany(f'INSERT INTO {name} VALUES ({", ".join("?" for _ in columns)})', rows)
    return con


def sqlite_query(q):
    """A parsed join query as SQLite text, every expression bracketed."""
    item = lambda it: '*' if it[0] == 'all' else sqlite_text(it[1])
    src = lambda s: s[1] + ('' if s[2] == s[1] else ' AS ' + s[2])
    sql = 'SELECT ' + ('DISTINCT ' if q[1] else '') + ', '.join(item(it) for it in q[2]) + ' FROM ' + src(q[3][0])
    for s in q[3][1:]:
        sql += (' LEFT JOIN ' if s[0] == 'left' else ' JOIN ') + src(s) + ' ON ' + sqlite_text(s[3])
    sql += '' if q[4] is None else ' WHERE ' + sqlite_text(q[4])
    sql += ('' if not q[5] else ' GROUP BY ' + ', '.join(sqlite_text(k) for k in q[5])) + ('' if q[6] is None else ' HAVING ' + sqlite_text(q[6]))
    return sql


def check_join(text, db):
    q = ref.parse_join_select(ref.tokenize(text))
    if q[8] is not None:
        return 0
    mine = ref.run_join_select(db, q)[1]
    got = sqlite_db(db).execute(sqlite_query(q)).fetchall()
    if any(isinstance(v, float) for r in got for v in r):
        return 0
    assert bag(got) == bag(mine), f'SQLite gives {got}, the reference {mine}: {text} on {db}'
    return 1


# --- Subqueries and sessions ---------------------------------------------------------------------------------------

def gen_sub(scalar):
    col = rnd.choice(['tid', 'a', 'id'])
    cond = rnd.choice(['', ' WHERE a > ' + str(rnd.randint(-3, 10)), ' WHERE w IS NOT NULL', ' WHERE id = ' + str(rnd.randint(1, 6)), ' WHERE a < (SELECT MAX(a) FROM t)'])
    if scalar:
        return '(SELECT ' + rnd.choice(['MAX', 'MIN', 'COUNT', 'SUM']) + '(' + col + ') FROM o' + cond + ')'
    return '(SELECT ' + col + ' FROM o' + cond + ')'


def gen_subquery():
    col = rnd.choice(['id', 'a', 'b'])
    r = rnd.random()
    if r < 0.4:
        where = col + rnd.choice([' IN ', ' IN ', ' NOT IN ']) + gen_sub(False)
    elif r < 0.8:
        where = col + rnd.choice([' = ', ' < ', ' >= ', ' <> ']) + gen_sub(True)
    else:
        where = col + ' IN ' + gen_sub(False) + ' AND b > ' + gen_sub(True)
    items = rnd.choice(['*', 'id, s', 'a', 'COUNT(*)', 'id, ' + gen_sub(True) + ' AS m'])
    return 'SELECT ' + items + ' FROM t WHERE ' + where


def check_subquery(text, db):
    """SQLite and the reference agree, except where they mean different things: an empty subquery after NOT IN."""
    try:
        mine = ref.run_tokens(db, ref.tokenize(text))[1][1]
    except ValueError:
        return 0
    if ' NOT IN ' in text and '(NULL)' in ref.join_tokens(ref.expand_subqueries(db, ref.tokenize(text))):
        return 0
    got = sqlite_db(db).execute(text).fetchall()
    assert bag(got) == bag(mine), f'SQLite gives {got}, the reference {mine}: {text} on {db}'
    return 1


def gen_session():
    parts = ['CREATE TABLE t (id, a, b, s, u)']
    open_ = False
    for _ in range(rnd.randint(3, 9)):
        r = rnd.random()
        if r < 0.3:
            if open_:
                parts.append(rnd.choice(['commit', 'ROLLBACK', 'Rollback', 'COMMIT']))
            else:
                parts.append(rnd.choice(['begin', 'BEGIN']))
            open_ = not open_
        elif r < 0.45:
            parts.append(rnd.choice(['DELETE FROM t WHERE a = (SELECT MAX(a) FROM t)', 'UPDATE t SET b = (SELECT COUNT(*) FROM t) WHERE id IN (SELECT id FROM t WHERE a > 1)',
                                     'INSERT INTO t (id, a) VALUES ((SELECT COUNT(*) FROM t), 7)', 'DELETE FROM t WHERE id NOT IN (SELECT MIN(id) FROM t)']))
        else:
            s = mid.gen_statement()
            parts.append(s)
    return '; '.join(parts)


def check_session(text):
    state, con = [{}, None], sqlite3.connect(':memory:', isolation_level=None)
    for tokens in ref.statement_tokens(text):
        db = state[0]
        state, result = ref.session_step(state, tokens)
        if isinstance(result, str):
            con.execute(result)
            continue
        stmt = ref.parse_statement(ref.expand_subqueries(db, tokens)) if tokens[0] != ['kw', 'SELECT'] else ['select']
        if stmt[0] == 'create':
            con.execute('CREATE TABLE t (id, a, b, s, u)')
        elif stmt[0] != 'select':
            con.execute(mid.sqlite_statement(stmt))
    got = [list(r) for r in con.execute('SELECT * FROM t ORDER BY rowid').fetchall()]
    if any(isinstance(v, float) for r in got for v in r):
        return 0
    assert got == state[0]['t'][1], f'SQLite ends with {got}, the reference with {state[0]["t"][1]}: {text}'
    return 1


# --- Plans and CSV -------------------------------------------------------------------------------------------------

def gen_planned():
    parts = []
    for _ in range(rnd.choice([1, 2, 2, 3])):
        r = rnd.random()
        col = rnd.choice(['a', 'b', 'id', 's', 't.a'])
        c = "'" + rnd.choice(['ann', 'Bob', 'cy']) + "'" if col == 's' else str(rnd.randint(0, 8)) if chance(0.8) else '-' + str(rnd.randint(1, 4))
        op = rnd.choice(['=', '<>', '<', '<=', '>', '>=', '!='])
        if r < 0.55:
            parts.append(col + ' ' + op + ' ' + c if chance(0.7) else c + ' ' + op + ' ' + col)
        elif r < 0.75:
            parts.append('(' + ref.render_expr(small.requalify(gen('INT', 1), 't')) + ')')
        else:
            parts.append(rnd.choice(['a = b', 's IS NOT NULL', '(a > 1 OR b < 3)', 'a + 1 > 2', "u LIKE 'a%'", 'NOT a = 2', 'a BETWEEN 1 AND 5']))
    tail = rnd.choice(['', '', ' ORDER BY b DESC, id', ' LIMIT 2', ' ORDER BY s LIMIT 3 OFFSET 1'])
    return 'SELECT ' + rnd.choice(['*', 'id, a', 'DISTINCT a', 'a + b AS c, s']) + ' FROM t' + (' WHERE ' + ' AND '.join(parts) if chance(0.9) else '') + tail


def check_same(queries, tables):
    n = 0
    for q, t in zip(queries, tables):
        try:
            want = ref.run_select({'t': t}, q)
        except ValueError:
            continue
        assert ref.run_join_query({'t': t}, q) == want, q
        for indexed in [[], ['a'], ['a', 'b', 'id', 's']]:
            assert ref.run_with_index({'t': t}, indexed, q) == want, (q, indexed)
        n += 1
    return n


def csv_text_value():
    return rnd.choice(TEXTS + ['a,b', 'say "hi"', '12', '-3', ' x ', '', '"', ',', '007', '1a', '--', 'NULL'])


def csv_result():
    width = rnd.randint(1, 4)
    names = rnd.sample(['id', 'name', 'n', 'total', 'a b', 'x,y', 'q"t', 'col'], width)
    return [names, [[None if chance(0.15) else rnd.randint(-20, 99) if chance(0.4) else csv_text_value() for _ in range(width)] for _ in range(rnd.randint(0, 5))]]


joins = [gen_join() for _ in range(300)]
dbs = [join_db() for _ in joins]
good = []
for q, db in zip(joins, dbs):
    try:
        ref.run_join_query(db, q)
        good.append([q, db])
    except ValueError:
        pass
print('SQLite agrees on', sum(check_join(q, db) for q, db in good), 'of', len(good), 'join queries (the rest have a LIMIT or left ints)')
subs = [gen_subquery() for _ in range(220)]
sub_dbs = [join_db() for _ in subs]
print('SQLite agrees on', sum(check_subquery(q, db) for q, db in zip(subs, sub_dbs)), 'of', len(subs), 'queries with subqueries (the rest: an error here, or an empty subquery after NOT IN)')
sessions = []
while len(sessions) < 200:
    s = gen_session()
    try:
        ref.run_session_state(s)
    except ValueError:
        continue
    sessions.append(s)
print('SQLite agrees on the final table of', sum(check_session(s) for s in sessions), 'of', len(sessions), 'sessions')
planned = [gen_planned() for _ in range(220)]
plan_tables = [table() for _ in planned]
ones = small.queries[:120] + mid.grouped[:0] + planned
print('join query, plan and plain query agree on', check_same(ones, [table() for _ in ones]), 'one-table queries')
for g, t in zip(mid.grouped[:150], mid.tables[:150]):
    assert ref.run_join_query({'t': t}, g) == ref.run_group_query({'t': t}, g), g
csvs = [csv_result() for _ in range(150)]
for r in csvs:
    if r[1] and r[1][-1] == [None]:
        continue  # a last row that is one NULL is an empty last line, which reading drops (definitions)
    back = ref.csv_rows(ref.result_csv(r))
    assert back == [r[0]] + r[1], (r, back)
print('CSV round trips hold for', len(csvs), 'results; grouped and join queries agree on 150 grouped queries')

bad_joins = ['', 'select', 'select * from t join', 'select * from t join o', 'select * from t join o on', 'select * from t left o on 1', 'select * from t join o on 1 join', 'select * from t join t on 1',
             'select * from t x join o x on 1', 'select a from t join o on 1', 'select id from t join o on t.id = o.tid', 'select t.id from t join o on id = tid', 'select * from t, o', 'select * from t inner join o on 1',
             'select * from t left outer join o on 1', 'select * from t join o on 1 where', 'select *, count(*) from t join o on 1', 'select t.zz from t join o on 1', 'select * from zz join o on 1', 'select * from t join zz on 1',
             'select b, w from t join o on t.id = o.tid order by w, b', 'select distinct tid from t x left join o on x.id = o.tid', 'select count(*), max(w) from t left join o on t.id = o.tid',
             'select x.id, y.id, z.id from t x join t y on x.id < y.id join t z on y.id < z.id', 'select * from t left join o on 0', 'select * from t join o on null', "select * from t join o on 'a'",
             'select t.a, count(o.id) from t left join o on t.id = o.tid group by t.a having count(o.id) > 0 order by count(o.id) desc, t.a limit 3', 'select distinct count(*) from t join o on 1 group by t.a']
ons = ['t.id = o.tid', 't.a = o.a', 't.id < o.id', 'b > tid', '1', '0', 'null', 's = w', 't.a = o.a and b > 2', 't.id = o.tid or w is null', 'id = tid', 't.zz = 1', "'x'", '', 't.id =', 'upper(s) = upper(w)']
bad_subs = ['select a from t where a in (select * from o)', 'select a from t where a = (select tid from o)', 'select a from t where a in (select tid from o', 'select (select 1 from o) from t',
            'select a from t where a in (select tid from zz)', 'select a from t where a = (select max(a) from (select a from o))', 'select a from t where b in (select a from o where a in (select id from t))',
            'select a from t where a = (select t.a from o)', 'select a from t where a not in (select id from o where id > 99)', 'select a from t where a > (select id from o where id > 99)',
            'select a from t where a in ((select max(id) from o), (select min(id) from o))', 'select a from t where a in (select id, a from o)', "select '(select' from t", 'select a from t where a in (1, 2)',
            'delete from t where a in (select a from o)', 'select a from t where a in (select a from o))', 'select count(*) from t where exists (select 1 from o)']
bad_sessions = ['', 'begin', 'commit', 'rollback', 'begin; begin', 'begin; commit; commit', 'begin; rollback; rollback', 'BEGIN; Commit; begin; ROLLBACK', 'begin commit', 'begin; select * from t',
                'create table t (a); begin; insert into t values (1); rollback; select * from t', 'create table t (a); begin; insert into t values (1); commit; select * from t',
                'create table t (a); begin; create table u (b); rollback; select * from u', 'create table t (a); begin; create table u (b); rollback; create table u (c); select * from u',
                'create table t (a); insert into t values (1), (2); begin; delete from t; select count(*) from t; rollback; select count(*) from t', 'create table begin (a); insert into begin values (1); select a from begin',
                'create table t (a); insert into t values (1); begin; update t set a = (select a + 1 from t); update t set a = (select a + 1 from t)', 'begin;; commit;', 'create table t (a); begin; insert into t values (2)']
bad_csv = ['', 'a', 'a\n', 'a,b\n1,2', 'a,b\r\n1,2\r\n', 'a,b\n1', 'a,b\n1,2,3', 'a,a\n1,2', '1,b\nx,y', ',b\nx,y', '"a",b\n"1",-2\n,""', 'a\n"x', 'a\n"x"y', 'a\n"x""y"', 'a\nx"y', 'a\n\n1', 'a\n-\n--1\n1-\n01\n- 1\n-0',
           'a b,c\n"p,q","r\ts"', 'a\n"line', '\n', 'a\n \n', 'name,n\n"o""neil",3\nann,\n,', 'a\n"",\n']
db1 = lambda: {'t': table()}
indexed_sets = [[], ['a'], ['a', 'b'], ['s'], ['id', 'a', 'b', 's', 'u'], ['zz']]
ops = ['=', '<>', '<', '<=', '>', '>=']
and_texts = [' AND '.join(ref.render_expr(small.requalify(gen('INT', rnd.choice([0, 1, 2])), '')) for _ in range(rnd.choice([1, 2, 3]))) for _ in range(120)]

cases = {
    'parse_join_query': [[q] for q in joins[:150]] + [[respace(q)] for q in joins[150:200]] + [[mutate(q)] for q in joins[:50]] + [[q] for q in bad_joins] + [[q] for q in small.queries[:15] + mid.grouped[:15]],
    'run_join_query': [[db, q] for q, db in zip(joins, dbs)] + [[join_db(), q] for q in bad_joins] + [[join_db(), mutate(q)] for q in joins[:20]] + [[{'t': t}, q] for q, t in list(zip(small.queries, small.tables))[:20]],
    'join_tables': [[join_db(), 't', 'o', on] for on in ons * 5] + [[join_db(), 'o', 't', on] for on in ons] + [[join_db(), a, b, '1'] for a, b in [['t', 't'], ['t', 'zz'], ['zz', 'o']]],
    'left_join_tables': [[join_db(), 't', 'o', on] for on in ons * 5] + [[join_db(), 'o', 't', on] for on in ons] + [[join_db(), a, b, '1'] for a, b in [['t', 't'], ['t', 'zz'], ['zz', 'o']]] + [[{'t': table(2), 'o': other(0)}, 't', 'o', '1']],
    'match_counts': [[join_db(), 't', 'o', on] for on in ons * 5] + [[join_db(), 'o', 't', on] for on in ons] + [[join_db(), a, b, '1'] for a, b in [['t', 't'], ['t', 'zz'], ['zz', 'o']]],
    'join_columns': [[db, q] for q, db in zip(joins[:120], dbs[:120])] + [[join_db(), q] for q in bad_joins],
    'join_value': [],
    'show_join_query': [[db, q] for q, db in zip(joins[100:210], dbs[100:210])] + [[join_db(), q] for q in bad_joins[:12]],
    'format_join_query': [[q] for q in joins[:110]] + [[respace(q)] for q in joins[110:180]] + [[mutate(q)] for q in joins[:30]] + [[q] for q in bad_joins] + [[q] for q in small.queries[15:30] + mid.grouped[15:30]],
    'unmatched_rows': [[join_db(), 't', 'o', on] for on in ons * 5] + [[join_db(), 'o', 't', on] for on in ons] + [[join_db(), a, b, '1'] for a, b in [['t', 't'], ['t', 'zz'], ['zz', 'o']]],
    'expand_query': [[db, q] for q, db in zip(subs[:130], sub_dbs[:130])] + [[join_db(), q] for q in bad_subs] + [[join_db(), x] for x in ['', 'x > (select max(id) from o) + (select id from o where id > 99)', '(select 1 from t limit 1)', '((select count(*) from o))', "a in (select w from o)", '(select', "'open"]],
    'run_full_query': [[db, q] for q, db in zip(subs, sub_dbs)] + [[join_db(), q] for q in bad_subs] + [[db, q] for q, db in zip(joins[:40], dbs[:40])] + [[join_db(), q] for q in ['', 'delete from t', 'begin', 'create table z (a)']],
    'execute_full': [[join_db(), s] for s in ['delete from t where a in (select a from o)', 'update t set b = (select count(*) from o) where id in (select tid from o)', 'insert into o (id, a) values ((select count(*) from t), (select max(a) from t))',
                                              'delete from o where tid not in (select id from t)', 'update t set a = (select tid from o)', 'create table z (a)', 'begin', ''] * 8] + [[db, q] for q, db in zip(subs[:50], sub_dbs[:50])] + [[db1(), s] for s in mid.statements[:60]],
    'run_session': [[s] for s in sessions[:140]] + [[mutate(s)] for s in sessions[:30]] + [[s] for s in bad_sessions],
    'session_tables': [[s] for s in sessions[100:200]] + [[mutate(s)] for s in sessions[30:50]] + [[s] for s in bad_sessions],
    'subquery_count': [[q] for q in subs[:90] + joins[:20] + bad_subs] + [[x] for x in ['', '(select', '( select 1 ) ( Select 2 )', '-- (select\n1', "'(select' (select", '(( select 1))', 'select (1)', "'open"]],
    'in_transaction': [[s] for s in sessions] + [[s] for s in bad_sessions] + [[s + '; begin'] for s in sessions[:30]],
    'full_value': [],
    'show_full_query': [[db, q] for q, db in zip(subs[:100], sub_dbs[:100])] + [[join_db(), q] for q in bad_subs[:10]],
    'session_query': [],
    'make_index': [[db1(), 't', rnd.choice(COLS)] for _ in range(110)] + [[db1(), 't', 'zz'], [db1(), 'zz', 'a'], [{'t': [['x'], [[1], ['1'], [None], [1], ['a'], [None], [-1]]]}, 't', 'x'], [{'t': [['x'], []]}, 't', 'x']],
    'index_find': [[db1(), 't', c, rnd.choice(ops), small.value('TEXT' if c in 'su' else 'INT')] for c in COLS * 28] + [[db1(), 't', 'a', op, 3] for op in ['!=', '==', 'like', '', 'IN']] + [[db1(), 't', 'a', '<', 'ann'], [db1(), 't', 's', '>', 3], [db1(), 't', 'zz', '=', 1], [db1(), 'zz', 'a', '=', 1]],
    'where_parts': [[x] for x in and_texts] + [[x] for x in ['a', 'a and b', '(a and b) and c', 'a and (b and c)', 'a and b or c', 'a or b and c', 'not (a and b)', 'a and not b and c is null', 'a between 1 and 2 and b', '(a and b)', '', 'a and', 'A AND B and C aNd d']],
    'plan_select': [[rnd.choice(indexed_sets), q] for q in planned] + [[['a'], q] for q in small.queries[:30]] + [[['a', 'b'], q] for q in ['select * from t', 'select * from t x where x.a = 1', 'select * from t x where t.a = 1', 'select * from t where a = 1 or b = 2',
                    'select * from t where (a = 1 and b = 2)', 'select * from t where 1 = a and b > - 2', 'select * from t where a = -(1)', 'select * from t where a = null and b = 1', 'select * from t where a + 0 = 1 and 2 >= b and a < 5', 'select count(*) from t where a = 1', '', 'select * from t where']],
    'run_with_index': [[{'t': t}, rnd.choice(indexed_sets), q] for q, t in zip(planned, plan_tables)] + [[db1(), ['a'], q] for q in small.queries[:40]] + [[{'t': [['a', 's'], [[0, 'x'], [2, 5]]]}, ix, "select a from t where a = 0 and s like 'x'"] for ix in [['a'], [], ['s']]]
                      + [[{'u': table()}, ['a'], 'select * from t where a = 1'], [db1(), ['a'], '']],
    'csv_rows': [[ref.result_csv(r)] for r in csvs[:100]] + [[x] for x in bad_csv] + [[ref.result_csv(r) + '\n'] for r in csvs[100:120]],
    'load_csv': [[ref.result_csv(r)] for r in csvs] + [[x] for x in bad_csv],
    'to_csv': [[{'t': [r[0], r[1]] if all(n.isidentifier() for n in r[0]) else table()}, 'select * from t'] for r in csvs[:60]] + [[db, q] for q, db in zip(joins[:60], dbs[:60])] + [[db, q] for q, db in zip(subs[:30], sub_dbs[:30])] + [[join_db(), q] for q in bad_subs[:8]],
    'pretty_query': [[db, q] for q, db in zip(joins[60:150], dbs[60:150])] + [[db, q] for q, db in zip(subs[30:70], sub_dbs[30:70])] + [[join_db(), q] for q in bad_subs[:8]] + [[{'t': [['a'], []]}, 'select a from t'], [{'t': [['a', 'b'], [[None, ''], [100000, 'x y']]]}, 'select * from t']],
    'query_csv': [[ref.result_csv([COLS, table()[1]]), 't', q] for q in small.queries[40:100] + mid.grouped[:40]] + [[x, 't', 'select * from t'] for x in bad_csv] + [[ref.result_csv([COLS, table()[1]]), n, 'select count(*) from t where a in (select b from t)'] for n in ['t', 'u', 'T']],
}
for q, db in zip(joins[:200], dbs):
    if chance(0.7):
        q = 'select ' + rnd.choice(['count(*)', 'max(t.a)', 'sum(o.a)', 'count(o.w)', 'min(tid)']) + ' from t ' + rnd.choice(['join', 'left join']) + ' o on ' + rnd.choice(ons[:6])
    cases['join_value'].append([db, q])
for q, db in zip(subs[:200], sub_dbs):
    if chance(0.7):
        q = 'select ' + rnd.choice(['count(*)', 'max(a)', 'sum(b)']) + ' from t where ' + q.split(' WHERE ', 1)[1]
    cases['full_value'].append([db, q])
cases['join_value'] += [[join_db(), q] for q in bad_joins[:10]]
cases['full_value'] += [[join_db(), q] for q in bad_subs[:10]]
for s in sessions[:150]:
    q = rnd.choice([gen_planned(), mid.gen_grouped(), 'select id, a from t where a = (select max(a) from t)', 'select count(*) from t where id in (select id from t where b > 2)'])
    cases['session_query'].append([s, q])
cases['session_query'] += [[s, 'select * from t'] for s in bad_sessions] + [[sessions[0], q] for q in ['', 'delete from t', 'begin', 'select * from zz']]

out = dict(json.loads((here.parent / 'sql40' / 'tests.json').read_text()))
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
