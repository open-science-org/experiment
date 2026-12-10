#!/bin/sh
# Streams a run to the Live page on oso.network by hand: `sh scripts/live-push.sh <run id> [seconds]`.
# Since 2026-12-06 the `community` command streams its own runs (--live no turns that off): use this for older runs,
# or to stream again after a stream stopped. Every minute (default 60) it writes the experiment's snapshot and the
# list of experiments to the `live` branch and pushes that branch only; master is never touched. A run carried on
# with --continue streams under the first run's id, as one experiment. Stops when every run of <run id> has
# finished, after a last push. Several streams can run at once: they share one checkout of the branch and its lock,
# so a second stream of the same experiment only pushes it twice. The work is in src/lean/live.ts (streamLive).
[ -n "$1" ] || { echo "usage: sh scripts/live-push.sh <run id> [seconds]"; exit 1; }
cd "$(dirname "$0")/.." && exec node scripts/live-stream.ts "$1" "${2:-60}"
