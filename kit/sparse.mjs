// A small copy of the repository: one film, the starter and the example. Every finished film brings about 6 MB of pictures with it.
import {spawnSync} from 'node:child_process';
import {ROOT} from './lib.mjs';

const KEEP = ['_starter', 'torch-chain'];
const git = (dir, ...a) => {
  const r = spawnSync('git', a, {cwd: dir, encoding: 'utf8'});
  return {ok: r.status === 0, out: (r.stdout || '').trim(), err: (r.stderr || '').trim()};
};
export const patterns = (films) => ['/*', '!/films/*', ...[...new Set([...films, ...KEEP])].map((f) => `/films/${f}/`)];

/** keeps only these films in the folder; the others stay in git and come back with everything() */
export function only(films, dir = ROOT) {
  const dirty = git(dir, 'status', '--porcelain', '--', 'films').out;
  const lost = dirty.split('\n').filter((l) => l && ![...films, ...KEEP].some((f) => l.includes(`films/${f}/`)));
  if (lost.length) throw new Error(`Other films have changes that are not committed:\n${lost.slice(0, 5).join('\n')}\nCommit or remove them first.`);
  const r = git(dir, 'sparse-checkout', 'set', '--no-cone', ...patterns(films));
  if (!r.ok) throw new Error(r.err);
}
export function everything(dir = ROOT) {
  const r = git(dir, 'sparse-checkout', 'disable');
  if (!r.ok) throw new Error(r.err);
}
/** a new film in a small copy: without this, git would refuse to add it */
export function alsoKeep(film, dir = ROOT) {
  if (git(dir, 'config', '--get', 'core.sparseCheckout').out !== 'true') return;
  if (git(dir, 'sparse-checkout', 'list').out.split('\n').includes('!/films/*')) git(dir, 'sparse-checkout', 'add', `/films/${film}/`);
}
