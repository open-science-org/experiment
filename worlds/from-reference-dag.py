"""Turns a Lean problem set's reference DAG into a world file for the simulator.

    python3 worlds/from-reference-dag.py lean/reference-dag.md worlds/lean-reference.json
    python3 worlds/from-reference-dag.py lean/reference-dag-nt3.md worlds/nt3-reference.json

Theorem names are replaced by anonymous ids (area letter and number), so the file shows the shape of
the reference tree without the lemma statements. Posted targets keep their public ids (A3, B5, N8, ...)
and get bounty 4 · 2^(depth − 1). A target posted on two theorems (B3) keeps it on the deeper one.
Only the theorem table is read (rows whose first cell is a depth); hub and chapter tables are skipped.
With a second-to-last argument --names, it also writes <out>.names.json, mapping each id to its theorem
name: that file names hidden lemmas, so keep it out of git (private, like the map itself).
Success chances are left to the scenario's success model, by level.
"""
import json
import re
import sys

args = [a for a in sys.argv[1:] if a != '--names']
src, out = args[0], args[1]
rows = []
for line in open(src):
    if not re.match(r'^\| \d', line):
        continue
    depth, name, area, posted, uses = [c.strip() for c in line.strip().strip('|').split('|')]
    rows.append({
        'depth': int(depth), 'name': name.strip('`'), 'area': area, 'posted': posted,
        'uses': [u.strip().strip('`') for u in uses.split(',') if u.strip() not in ('', '—')],
    })

# A target posted on two theorems: keep it on the deeper one only.
for p in {r['posted'] for r in rows if r['posted']}:
    group = [r for r in rows if r['posted'] == p]
    for r in sorted(group, key=lambda r: r['depth'])[:-1]:
        r['posted'] = ''

# The first Lean set's areas keep their old order and letters; other sets use their own letters.
old = {'A': 0, 'B': 1, 'C': 2, 'cross': 3}
present = sorted({r['area'] for r in rows})
area_index = old if set(present) <= set(old) else {a: k for k, a in enumerate(present)}
letter = {a: ('X' if a == 'cross' else a) for a in area_index}
rows.sort(key=lambda r: (r['depth'], r['area'], r['name']))
ids, counts = {}, {}
for r in rows:
    if r['posted']:
        ids[r['name']] = r['posted']
    else:
        counts[r['area']] = counts.get(r['area'], 0) + 1
        ids[r['name']] = f"{letter[r['area']]}-{counts[r['area']]:02d}"
nodes = []
for r in rows:
    node = {'id': ids[r['name']], 'area': area_index[r['area']]}
    if r['uses']:
        node['prereqs'] = [ids[u] for u in r['uses']]
    if r['posted']:
        node['bounty'] = 4 * 2 ** (r['depth'] - 1)
    nodes.append(node)
json.dump({'source': 'Lean problem set reference DAG (anonymized)', 'nodes': nodes}, open(out, 'w'), indent=1)
if '--names' in sys.argv:
    json.dump({ids[r['name']]: r['name'] for r in rows}, open(out[:-5] + '.names.json', 'w'), indent=1)
print(f"{len(nodes)} results, {sum('bounty' in n for n in nodes)} targets -> {out}")
