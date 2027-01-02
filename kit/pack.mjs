// Ready-made pictures that many films share (packs/class1). A film copies only what it uses, so it stays small and needs no sheets of its own.
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, read, write, stop, freeMB} from './lib.mjs';

const DIR = path.join(ROOT, 'packs/class1');

/** everything in the pack: {name, kind: people|animals|things|places, draw, group} */
export function catalogue() {
  const kinds = {pets: 'animals', farm: 'animals', things: 'things'};
  return fs
    .readdirSync(path.join(DIR, 'pictures'))
    .filter((f) => f.endsWith('.json'))
    .sort()
    .flatMap((f) =>
      read(path.join(DIR, 'pictures', f)).sheets.flatMap((s) =>
        s.items.map((x) => {
          const kind = s.kind === 'props' ? kinds[s.name] : s.kind;
          return {name: x.name, kind, draw: x.draw, group: kind === 'people' || kind === 'animals' ? x.name.split('_')[0] : x.name};
        }),
      ),
    );
}

/** how many letters have to change to turn a into b */
const apart = (a, b) => {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
};
export const nearest = (word, names, n = 4) =>
  [...new Set(names)]
    .map((x) => [x.includes(word) || word.includes(x) ? 0 : apart(word, x), x])
    .sort((a, b) => a[0] - b[0] || a[1].length - b[1].length)
    .slice(0, n)
    .map((x) => x[1]);

/** the pictures behind the words on the command line: a person or an animal stands for all its poses */
export function choose(words) {
  const all = catalogue(),
    bad = [],
    got = new Set();
  for (const w of words) {
    const hit = all.filter((x) => x.group === w || x.name === w);
    if (hit.length) hit.forEach((x) => got.add(x.name));
    else bad.push(`"${w}" is not in the pack. Nearest: ${nearest(w, all.flatMap((x) => [x.group, x.name])).join(', ')}`);
  }
  if (bad.length) throw new Error(bad.join('\n  ') + '\n  See everything: npm run film -- pack --list');
  return [...got];
}

export function pack(film, words) {
  if (!words.length) stop('Which pictures? e.g. pack my-film tara kabir garden mango   (pack --list shows them all)');
  const names = choose(words), // stops before anything is copied
    sizes = read(path.join(DIR, 'art.json')),
    f = film.at('data/art.json'),
    art = fs.existsSync(f) ? read(f) : {},
    own = names.filter((n) => art[n] && art[n][3] !== 'class1');
  if (own.length) stop(`This film already has pictures of its own called ${own.join(', ')}.`);
  if (freeMB(film.dir) < 300) stop('Less than 300 MB of disk space is left. Make room first.');
  fs.mkdirSync(film.at('public/art'), {recursive: true});
  for (const n of names) {
    const [w, h, ext] = sizes[n];
    fs.copyFileSync(path.join(DIR, 'art', `${n}.${ext}`), film.at('public/art', `${n}.${ext}`));
    art[n] = [w, h, ext, 'class1']; // the mark tells cut and check that this one was not bought for this film
  }
  write(f, art);
  return names;
}

export function list() {
  const all = catalogue();
  const out = [];
  for (const [kind, title] of [['people', 'PEOPLE (the name alone takes every pose)'], ['animals', 'ANIMALS'], ['things', 'THINGS'], ['places', 'PLACES']]) {
    out.push('\n' + title);
    for (const g of new Set(all.filter((x) => x.kind === kind).map((x) => x.group))) {
      const m = all.filter((x) => x.kind === kind && x.group === g);
      if (m.length === 1) out.push(`  ${m[0].name.padEnd(15)} ${m[0].draw}`);
      else out.push(`  ${g}`, ...m.map((x) => `    ${x.name.padEnd(15)} ${x.draw}`));
    }
  }
  return out.join('\n');
}
