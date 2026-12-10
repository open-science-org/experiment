"""Builds the bigger sizes of the sql set from the small one. `python3 sql_sizes.py` (from this folder).

Sizes nest: sql (layers 1-3, 20 targets) is part of sql40 (layers 1-5, 40 targets), which is part of sql70 (layers
1-8, 70 targets). Each bigger size's private reference is the size below plus its own layers.py (private, like
every reference.py and tests.json of these sets), and its set.json is the size below plus its extra.json (public:
the new targets, hubs and definitions). Target ids never change: T1-T20 mean the same in every size.

After this, run each size's make_tests.py (sql, then sql40, then sql70): a bigger size's tests.json is the size
below's tests plus tests for its own targets."""
import json, pathlib
here = pathlib.Path(__file__).parent
for below, size in [('sql', 'sql40'), ('sql40', 'sql70')]:
    if not (here / size / 'layers.py').exists():
        print(size, 'skipped: no private layers.py here')
        continue
    (here / size / 'reference.py').write_text((here / below / 'reference.py').read_text().rstrip('\n') + '\n' + (here / size / 'layers.py').read_text())
    meta, extra = json.loads((here / below / 'set.json').read_text()), json.loads((here / size / 'extra.json').read_text())
    n = len(meta['targets'])
    new = [t for names in extra['layers'].values() for t in names]
    meta.update(id=size, about=extra['about'], size=extra['size'])
    meta['layers'] = {**meta['layers'], **extra['layers']}
    meta['hubs'] = meta['hubs'] + extra['hubs']
    meta['targets'] = {**meta['targets'], **{name: f'T{n + k + 1}' for k, name in enumerate(new)}}
    meta['definitions'] = meta['definitions'] + extra['definitions']
    (here / size / 'set.json').write_text(json.dumps(meta, indent=2, ensure_ascii=False) + '\n')
    print(size, len(meta['targets']), 'targets')
