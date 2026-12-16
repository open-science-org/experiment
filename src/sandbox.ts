// Where work written by a model runs (code sets, and plug-in subjects whose checker runs lab work): a box with no
// network, no writes outside one scratch folder, and none of the user's files. Collaborators run OSO on Macs, on Linux
// machines and in cloud sessions, so the box is whichever of these the machine has:
//   docker        a throwaway container (Docker Desktop, Colima, OrbStack, or Docker on Linux)
//   sandbox-exec  macOS's own sandbox (every Mac has it)
//   bwrap         bubblewrap, a light Linux sandbox (apt install bubblewrap); works in many cloud containers that
//                 cannot run Docker
//   none          no box: refused unless the user says the work is trusted (OSO_UNSANDBOXED=1), and a run checked
//                 that way says so in its manifest and summary.
// OSO_SANDBOX=docker|sandbox-exec|bwrap|none picks one by hand.
import { spawnSync, type ChildProcess } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { existsSync, realpathSync } from 'node:fs';

export type Box = 'docker' | 'sandbox-exec' | 'bwrap' | 'none';
export const BOXES: Box[] = ['docker', 'sandbox-exec', 'bwrap', 'none'];

const found = new Map<Box, boolean>();
const works = (cmd: string, args: string[]) => spawnSync(cmd, args, { stdio: 'ignore', timeout: 20_000 }).status === 0;
/** Is this box usable here? Checked once per process. */
export function hasBox(box: Box): boolean {
  if (!found.has(box)) found.set(box,
    box === 'docker' ? works('docker', ['info'])
      : box === 'sandbox-exec' ? existsSync('/usr/bin/sandbox-exec')
        // Installed is not enough: some containers forbid the namespaces bwrap needs. Try it.
        : box === 'bwrap' ? works('bwrap', ['--ro-bind', '/', '/', '--dev', '/dev', '--unshare-all', '--die-with-parent', 'true'])
          : true);
  return found.get(box)!;
}

/** The first box in `order` this machine has (OSO_SANDBOX, or `override`, picks one by hand); 'none' if it has none. */
export function pickBox(order: Box[], override = process.env.OSO_SANDBOX): Box {
  if (override && (BOXES as string[]).includes(override)) return override as Box;
  return order.find((b) => b !== 'none' && hasBox(b)) ?? 'none';
}

/** What to say when a machine has no box: what to install, for this machine. */
export function noBoxHelp(): string {
  const how = process.platform === 'darwin' ? 'start Docker (Docker Desktop, or `brew install colima docker && colima start`)'
    : process.platform === 'linux' ? 'install bubblewrap (`apt install bubblewrap`) or Docker'
      : 'install Docker';
  return `no sandbox on this machine: ${how}; or set OSO_UNSANDBOXED=1 to run work you trust without one`;
}

/** A command run inside a local box (sandbox-exec or bwrap): no network; it may read the system and `read`, and write
 *  only to `write` (also its HOME and TMPDIR); the user's own files are hidden. Returns [command, arguments]. */
export function localBoxed(box: 'sandbox-exec' | 'bwrap', command: string[], o: { read: string; write: string }): [string, string[]] {
  // Real paths: the sandboxes match on them, and macOS's /var and /tmp are links into /private.
  const read = realpathSync(o.read), write = realpathSync(o.write);
  if (box === 'sandbox-exec') {
    // In this profile language the last rule that matches wins: deny, then allow back what the check needs.
    const q = (p: string) => JSON.stringify(p);
    const profile = '(version 1)(allow default)(deny network*)(deny file-write*)'
      + `(allow file-write* (subpath ${q(write)}) (literal "/dev/null") (literal "/dev/stdout") (literal "/dev/stderr"))`
      + '(deny file-read* (subpath "/Users") (subpath "/Volumes"))'
      + `(allow file-read* (subpath ${q(read)}) (subpath ${q(write)}))`;
    return ['/usr/bin/sandbox-exec', ['-p', profile, ...command]];
  }
  // bwrap: the system read-only, a fresh /tmp, homes hidden, then the subject (read-only) and the scratch folder.
  const hide = ['/home', '/root', '/Users'].filter((d) => existsSync(d)).flatMap((d) => ['--tmpfs', d]);
  return ['bwrap', ['--ro-bind', '/', '/', '--dev', '/dev', '--proc', '/proc', '--tmpfs', '/tmp', ...hide,
    '--ro-bind', read, read, '--bind', write, write, '--unshare-all', '--die-with-parent', '--new-session',
    '--setenv', 'HOME', write, '--setenv', 'TMPDIR', write, '--chdir', read, ...command]];
}

/** A name for a Docker container, so a timed-out check can stop it: killing the `docker run` client leaves the
 *  container running. */
export const containerName = () => `oso-check-${process.pid}-${randomUUID().slice(0, 8)}`;

/** Work still running, so it can be stopped if the harness itself ends: it runs in its own process group, which
 *  Ctrl-C on the harness no longer reaches. */
const live = new Map<ChildProcess, string | undefined>();
let hooked = false;
const stopAll = () => { for (const [p, c] of live) stopWork(p, c); };
/** Keeps track of a check's process (and container) until it closes; started with `detached: true`. */
export function track<P extends ChildProcess>(p: P, container?: string): P {
  live.set(p, container);
  p.on('close', () => live.delete(p));
  if (!hooked) {
    hooked = true;
    process.on('exit', stopAll);
    // On Ctrl-C or a kill, stop the work, then end as the signal would have (exit code 128 + its number).
    for (const [sig, n] of [['SIGINT', 2], ['SIGTERM', 15], ['SIGHUP', 1]] as const) {
      process.on(sig, () => { stopAll(); if (process.listenerCount(sig) === 1) process.exit(128 + n); });
    }
  }
  return p;
}

/** Stops a timed-out check's work: its container, if it has one, and the whole process group of the command (spawned
 *  with `detached: true`), so a checker's own children stop too. Never throws. */
export function stopWork(p: ChildProcess, container?: string): void {
  live.delete(p);
  if (container) { try { spawnSync('docker', ['rm', '-f', container], { stdio: 'ignore', timeout: 10_000 }); } catch { /* no docker */ } }
  try { if (p.pid) process.kill(-p.pid, 'SIGKILL'); else p.kill('SIGKILL'); } catch { try { p.kill('SIGKILL'); } catch { /* gone */ } }
}
