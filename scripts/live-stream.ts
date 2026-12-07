// Streams a run to the Live page on oso.network: `node scripts/live-stream.ts <run id> [seconds] [--parent PID]`.
// The `community` command starts it with --parent (it ends with that run); scripts/live-push.sh runs it by hand.
// What it does: src/lean/live.ts (streamLive).
import { streamLive } from '../src/lean/live.ts';

const args = process.argv.slice(2);
const p = args.indexOf('--parent');
const parent = p >= 0 ? Number(args[p + 1]) : undefined;
const [id, every = '60'] = args.filter((_, i) => p < 0 || (i !== p && i !== p + 1));
if (!id || !(Number(every) > 0)) { console.error('usage: node scripts/live-stream.ts <run id> [seconds] [--parent PID]'); process.exit(1); }
process.exit(await streamLive(id, { every: Number(every), parent }));
