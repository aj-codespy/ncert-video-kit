// Reads brief.md. Both ways of writing it work:  "## 1. The one idea" with text below, and "**The one idea.** text".
import fs from 'node:fs';

/** {"the one idea": "After this film ...", ...} */
export function sections(md) {
  const out = {};
  let k = null;
  for (const l of md.split('\n')) {
    const h = l.match(/^#+\s*(?:\d+\.\s*)?(.+?)\s*$/),
      b = l.match(/^\*\*([^*]+?)[.:]\*\*\s*(.*)$/);
    if (h) out[(k = h[1].toLowerCase())] = '';
    else if (b) out[(k = b[1].toLowerCase())] = b[2];
    else if (k) out[k] += '\n' + l;
  }
  for (const x in out) out[x] = out[x].trim();
  return out;
}
export const brief = (film) => (fs.existsSync(film.at('brief.md')) ? sections(fs.readFileSync(film.at('brief.md'), 'utf8')) : {});

/** first section whose name contains one of these words */
export const part = (b, ...names) => {
  for (const n of names) {
    const k = Object.keys(b).find((x) => x.includes(n));
    if (k && b[k]) return b[k];
  }
  return '';
};

/** the rows of the facts table that say something: [[claim, source], ...] */
export const facts = (b) =>
  part(b, 'facts')
    .split('\n')
    .filter((l) => /^\s*\|/.test(l) && !/^\s*\|[\s:|-]+$/.test(l))
    .slice(1)
    .map((l) =>
      l
        .trim()
        .replace(/^\||\|$/g, '')
        .split(/(?<!\\)\|/)
        .map((x) => x.trim()),
    )
    .filter((r) => r[0]);
