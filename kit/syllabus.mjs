// Looking through the syllabus, and the pages people can browse on GitHub.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, read, allChapters, stop} from './lib.mjs';

const VIDEOS = path.join(ROOT, 'syllabus/videos.json');
/** chapters with a finished film: those in videos.json, and every made film the tracker knows */
export const videos = () => {
  const v = {};
  for (const [film, f] of Object.entries(read(path.join(ROOT, 'syllabus/films.json')))) if (f.stage === 'made') v[f.chapter] ||= {title: f.title, status: 'made', film};
  return {...read(VIDEOS), ...v};
};
const mark = (v) => ({made: '🎬 ', making: '🛠 '})[v?.status] || '';

/** every film in films/, and those that only exist on another branch this copy knows about: [{film, title, chapter, topic, where}] */
export function allFilms() {
  const git = (...a) => spawnSync('git', a, {cwd: ROOT, encoding: 'utf8', maxBuffer: 1e8}).stdout || '';
  const out = new Map(),
    add = (film, text, where) => {
      try {
        const {title, chapter, topic} = JSON.parse(text);
        if (chapter) out.set(film, {film, title, chapter, topic, where});
      } catch {}
    };
  for (const d of fs.readdirSync(path.join(ROOT, 'films')).filter((x) => !/^(_|zz-)/.test(x))) {
    const f = path.join(ROOT, 'films', d, 'film.json');
    if (fs.existsSync(f)) add(d, fs.readFileSync(f, 'utf8'), '');
  }
  for (const ref of git('for-each-ref', '--format=%(refname:short)', 'refs/remotes', 'refs/heads').split('\n').filter(Boolean))
    for (const p of git('ls-tree', '-r', '--name-only', ref, '--', 'films').split('\n')) {
      const m = p.match(/^films\/([^_/][^/]*)\/film\.json$/);
      if (m && !out.has(m[1])) add(m[1], git('show', `${ref}:${p}`), ref);
    }
  return [...out.values()];
}
export const filmsOn = (id) => allFilms().filter((f) => f.chapter === id);

/** chapters somebody has already filmed or started. "taken class 7", "taken light" */
export function taken(words = []) {
  const w = words.join(' ').toLowerCase(),
    cls = +(w.match(/class (\d+)/) || [])[1] || null,
    q = w.replace(/class \d+/, '').trim(),
    by = new Map(allChapters().map((c) => [c.id, c])),
    v = videos();
  const rows = [
    ...allFilms(),
    ...Object.entries(v)
      .filter(([, x]) => !x.film)
      .map(([chapter, x]) => ({chapter, title: x.title, where: 'listed in syllabus/videos.json'})),
  ]
    .map((f) => ({...f, c: by.get(f.chapter)}))
    .filter((f) => f.c && (!cls || f.c.class === cls) && (!q || `${f.title} ${f.topic || ''} ${f.c.title} ${f.c.book.subject}`.toLowerCase().includes(q)))
    .sort((a, b) => a.chapter.localeCompare(b.chapter, 'en', {numeric: true}));
  for (const f of rows)
    console.log(`${f.chapter.padEnd(14)} Class ${String(f.c.class).padEnd(2)} ${f.c.book.subject}: ${f.c.title}\n${' '.repeat(15)}"${f.title}"${f.topic ? `, topic: ${f.topic}` : ''}${f.film ? `  [${f.film}${f.where ? ` on ${f.where}` : ''}]` : `  [${f.where}]`}`);
  console.log(`${rows.length} film(s). Run git fetch first to see the newest branches. An open pull request from somebody else's copy is not listed here: look at those too.`);
}

export function find(words) {
  const w = words.join(' ').toLowerCase().split(/\s+/).filter(Boolean),
    v = videos();
  if (!w.length) stop('Search for what? e.g. npm run film -- find class 7 light');
  let cls = null;
  const i = w.findIndex((x) => x === 'class');
  if (i >= 0) {
    cls = +w[i + 1];
    w.splice(i, 2);
  }
  const hits = allChapters()
    .filter((c) => !cls || c.class === cls)
    .map((c) => {
      const title = c.title.toLowerCase(),
        all = [title, c.book.subject, c.book.title, ...c.topics].join(' ').toLowerCase();
      return {c, s: w.every((x) => all.includes(x)) ? 1 + w.filter((x) => title.includes(x)).length : 0};
    })
    .filter((x) => x.s)
    .sort((a, b) => b.s - a.s || a.c.class - b.c.class);
  for (const {c} of hits.slice(0, 40))
    console.log(
      `${c.id.padEnd(16)} Class ${String(c.class).padEnd(2)} ${c.book.subject}: ${mark(v[c.id])}${c.title}${c.topics.length ? `  (${c.topics.length} topics)` : ''}`,
    );
  console.log(hits.length > 40 ? `... and ${hits.length - 40} more. Add another word.` : `${hits.length} found`);
}

export function show(id) {
  const c = allChapters().find((x) => x.id === id) || stop(`No chapter "${id}". Use find first.`);
  console.log(`${c.id}\nClass ${c.class} ${c.book.subject}, "${c.book.title}" (${c.book.edition || 'NCERT'})\n${c.title}\nThe book: ${c.book.page}`);
  c.topics.forEach((t, i) => console.log(`  ${i + 1}. ${t}`));
  if (!c.topics.length) console.log('  (NCERT prints no topic list for this chapter: read it and choose the idea)');
  const v = videos()[id];
  if (v) console.log(`Film: ${v.title} (${v.status})`);
  filmsOn(id).forEach((f) => console.log(`Film: ${f.title} [${f.film}${f.where ? ' on ' + f.where : ''}]${f.topic ? ', topic: ' + f.topic : ''}`));
}

/** writes syllabus/browse/class-XX.md and the table in syllabus/README.md */
export function browse(check) {
  const v = videos(),
    esc = (s) => s.replace(/([*_<>|`\[\]])/g, '\\$1'),
    out = {},
    rows = [];
  for (let c = 1; c <= 12; c++) {
    const k = String(c).padStart(2, '0'),
      {books} = read(path.join(ROOT, `syllabus/class-${k}.json`));
    let md = `# Class ${c}\n\n[All classes](../README.md)\n`,
      chs = 0,
      tps = 0;
    for (const b of books) {
      chs += b.chapters.length;
      tps += b.chapters.reduce((a, x) => a + x.topics.length, 0);
      md += `\n<details><summary><b>${b.subject}</b>: ${b.title} (${b.chapters.length} chapters)</summary>\n\n[Official book](${b.page})${b.edition ? ' · ' + b.edition : ''}\n\n`;
      for (const x of b.chapters)
        md += `- \`${x.id}\` ${mark(v[x.id])}**${esc(x.title)}**${v[x.id] ? ` · *${esc(v[x.id].title)}*` : ''}\n${x.topics.map((t) => `  - ${esc(t)}\n`).join('')}`;
      md += '\n</details>\n';
    }
    out[`syllabus/browse/class-${k}.md`] = md;
    rows.push([c, books.length, chs, tps]);
  }
  const sum = (i) => rows.reduce((a, r) => a + r[i], 0),
    f = path.join(ROOT, 'syllabus/README.md');
  const table = `| Class | Books | Chapters | Topics |\n|---|--:|--:|--:|\n${rows.map((r) => `| [Class ${r[0]}](browse/class-${String(r[0]).padStart(2, '0')}.md) | ${r[1]} | ${r[2]} | ${r[3]} |`).join('\n')}\n| **All** | **${sum(1)}** | **${sum(2)}** | **${sum(3).toLocaleString('en-US')}** |`;
  out['syllabus/README.md'] = fs
    .readFileSync(f, 'utf8')
    .replace(/<!-- table -->[\s\S]*<!-- \/table -->/, `<!-- table -->\n${table}\n<!-- /table -->`);
  const old = Object.entries(out).filter(([p, s]) => !fs.existsSync(path.join(ROOT, p)) || fs.readFileSync(path.join(ROOT, p), 'utf8') !== s);
  if (check) return old.map(([p]) => p);
  fs.mkdirSync(path.join(ROOT, 'syllabus/browse'), {recursive: true});
  for (const [p, s] of old) fs.writeFileSync(path.join(ROOT, p), s);
  console.log(`✓ ${old.length} page(s) updated`);
}
