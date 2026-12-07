// The list of experiments on the Live page: `node scripts/live-index.ts <live branch folder>` (src/lean/live.ts).
import { writeIndex } from '../src/lean/live.ts';

const dir = process.argv[2];
if (!dir) { console.error('usage: node scripts/live-index.ts <live branch folder>'); process.exit(1); }
console.log(writeIndex(dir).map((e) => `${e.id} ${e.paused ? 'paused' : e.running ? 'running' : 'finished'} ${e.runs.done}/${e.runs.total}`).join('\n'));
