// A live snapshot of an experiment, for the Live page on oso.network: `node scripts/live-snapshot.ts <id> [out.json]`.
// A piece carried on with --continue is read as part of its experiment (src/lean/live.ts).
import { writeFileSync } from 'node:fs';
import { experimentOf, liveSnapshot } from '../src/lean/live.ts';

const [given, out = 'live.json'] = process.argv.slice(2);
if (!given) { console.error('usage: node scripts/live-snapshot.ts <experiment id> [out.json]'); process.exit(1); }
const id = experimentOf(given);
const snap = liveSnapshot(id);
writeFileSync(out, JSON.stringify(snap) + '\n');
console.log(`${out}: ${id}${snap.paused ? ' (paused)' : ''}, ${snap.setups.map((s) => `${s.key}${s.earlier ? ` (${s.from})` : ''} ${s.reps.filter((r) => r.status !== 'waiting').length}/${s.repeats} started`).join(', ')}`);
