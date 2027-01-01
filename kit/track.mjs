// The map from NCERT to films: class, subject, chapter, video, concept. What is made, what is being made, what is next.
//   syllabus/map/class-XX.json   the plan: every chapter's videos, and the concepts each one teaches
//   syllabus/films.json          every film there is and how far it has come. Written by `track --refresh`, not by hand
//   syllabus/concepts.csv, syllabus/videos.csv   the same as two lists for a spreadsheet. Written by `track --refresh` too
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, read, write, allChapters, stop} from './lib.mjs';
import {slug, bucket} from './card.mjs';

const at = (...p) => path.join(ROOT, 'syllabus', ...p),
  two = (c) => String(c).padStart(2, '0');
/** from nothing to finished. Everything between "to make" and "made" counts as in progress */
export const STAGES = {made: 'Made', built: 'Built, not finished', pictures: 'Being built', script: 'Script ready', started: 'Started', none: 'To make'};
const RANK = Object.keys(STAGES).reverse();
const best = (a) => a.reduce((x, y) => (RANK.indexOf(y) > RANK.indexOf(x) ? y : x), 'none');
export const group = (s) => (s === 'made' ? 'made' : s === 'none' ? 'to make' : 'in progress');
const school = (c) => (c <= 2 ? 'foundational' : c <= 5 ? 'preparatory' : c <= 8 ? 'middle' : c <= 10 ? 'secondary' : 'senior-secondary');

export const plan = (c) => read(at('map', `class-${two(c)}.json`));
export const films = () => read(at('films.json'));

/** at most 20 tags, a library often takes no more. What everybody filters by always stays; of the words, the first ones */
export function tags(ch, words, extra = []) {
  const ok = (a) => a.map(slug).filter((x) => x && x.length <= 60),
    first = ok(['ncert', `class-${ch.class}`, ch.book.subject, `chapter-${ch.n}`, ch.title]),
    last = [...ok([school(ch.class), ch.book.title]), ...extra],
    mid = [...new Set(ok(words))].filter((x) => !first.includes(x) && !last.includes(x));
  return [...new Set([...first, ...mid.slice(0, 20 - new Set([...first, ...last]).size), ...last])];
}

/** every planned video, with its chapter, its films and its stage. Everything below is counted from this one list */
export function all() {
  const F = films(),
    chapters = new Map(allChapters().map((c) => [c.id, c])),
    out = [];
  for (let c = 1; c <= 12; c++)
    for (const [id, p] of Object.entries(plan(c).chapters)) {
      const ch = chapters.get(id) || stop(`syllabus/map/class-${two(c)}.json: no chapter ${id}`);
      for (const v of p.videos) {
        const mine = (v.films || []).map((f) => ({film: f, ...(F[f] || stop(`${v.id}: no film "${f}" in syllabus/films.json`))}));
        out.push({...v, ch, basis: p.basis, films: mine, stage: best(mine.map((f) => f.stage)), tags: tags(ch, [...v.concepts.map((x) => x.name), ...v.concepts.flatMap((x) => x.keywords)])});
      }
    }
  return out;
}

/** how far a film has come, from the files on a branch. files: path inside the film's folder -> git's fingerprint */
export function stageOf(files, blank) {
  const own = (f) => files[f] && !blank.has(files[f]),
    art = Object.keys(files).some((f) => /^public\/art\/.+\.(webp|png|jpe?g)$/.test(f));
  if (own('scenes.tsx') && art) return 'built';
  return art ? 'pictures' : own('script.txt') ? 'script' : 'started';
}

/** looks at every branch this copy knows and writes syllabus/films.json. A film that was marked as made stays made.
 *  library: finished films [{film, title, chapterId, topic, length, video}], or the name of a JSON file with them */
export function refresh(library) {
  const git = (...a) => spawnSync('git', a, {cwd: ROOT, encoding: 'utf8', maxBuffer: 2e8}).stdout || '';
  const old = fs.existsSync(at('films.json')) ? films() : {},
    out = {},
    blank = new Set(),
    seen = {};
  const refs = ['HEAD', ...git('for-each-ref', '--format=%(refname)', 'refs/remotes', 'refs/heads').split('\n').filter((r) => r && !r.endsWith('/HEAD'))];
  for (const ref of refs)
    for (const line of git('ls-tree', '-r', ref, '--', 'films').split('\n')) {
      const m = line.match(/^\S+ blob (\S+)\tfilms\/([^/]+)\/(.+)$/);
      if (!m) continue;
      if (m[2] === '_starter') blank.add(m[1]);
      else ((seen[m[2]] ||= {})[ref] ||= {})[m[3]] = m[1];
    }
  const text = {},
    chapters = new Set(allChapters().map((c) => c.id));
  // one broken file on somebody's branch must not stop the count for everybody
  const conf = (id) => {
    try {
      return (text[id] ||= JSON.parse(git('cat-file', 'blob', id))) || {};
    } catch {
      return (text[id] = {});
    }
  };
  for (const [film, on] of Object.entries(seen)) {
    const rows = Object.entries(on)
      .filter(([, f]) => f['film.json'])
      .map(([ref, f]) => ({ref, f, stage: stageOf(f, blank), own: ref.endsWith('/film/' + film)}))
      .sort((a, b) => RANK.indexOf(b.stage) - RANK.indexOf(a.stage) || b.own - a.own);
    if (!rows.length) continue;
    // `done` writes it into the film's own folder, so that it counts from any branch. The name is in it: a copied folder is not done
    const done = rows.find((r) => conf(r.f['film.json']).done?.film === film),
      top = done || rows[0],
      c = conf(top.f['film.json']);
    if (!chapters.has(c.chapter) || /-demo$/.test(film)) continue;
    out[film] = {...about(c, film), stage: done ? 'made' : top.stage, ...(done && c.done.length ? {length: String(c.done.length)} : {}), branch: top.ref === 'HEAD' ? 'main' : top.ref.replace(/^refs\/(remotes\/[^/]+|heads)\//, '')};
  }
  // only HEAD's own branch name is unknown above; a film in a folder that is not committed yet still counts
  for (const d of fs.readdirSync(path.join(ROOT, 'films')).filter((x) => !/^(_|zz-)|-demo$/.test(x) && !out[x])) {
    const f = path.join(ROOT, 'films', d, 'film.json');
    if (!fs.existsSync(f)) continue;
    const c = read(f);
    if (chapters.has(c.chapter)) out[d] = {...about(c, d), stage: 'started', branch: 'not committed'};
  }
  for (const [film, o] of Object.entries(old)) if (o.stage === 'made') out[film] = {...out[film], ...o};
  for (const x of typeof library === 'string' ? read(library) : library || [])
    out[x.film] = {...(x.video ? {video: x.video} : {}), ...(out[x.film] || {}), title: x.title, chapter: x.chapterId, topic: out[x.film]?.topic || x.topic || '', stage: 'made', ...(x.length ? {length: x.length} : {})};
  const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(at('films.json'), JSON.stringify(sorted, null, 1) + '\n');
  attach(sorted);
  return sorted;
}

const about = (c, film) => ({title: String(c.title || film), chapter: c.chapter, topic: String(c.topic || ''), ...(c.video ? {video: String(c.video)} : {})});

/** `done my-film`: says so in the film's own folder. The tracker on GitHub reads it there and does the rest */
export function finished(film) {
  const T = fs.existsSync(film.at('data/timing.json')) ? read(film.at('data/timing.json')) : null,
    l = T && !T.draft ? `${Math.floor(T.length / 60)}:${String(Math.round(T.length % 60)).padStart(2, '0')}` : '';
  write(film.at('film.json'), {...read(film.at('film.json')), done: {film: film.name, on: new Date().toISOString().slice(0, 10), ...(l ? {length: l} : {})}});
}
/** sends a film's folder to GitHub, so that everybody sees how far it is. From main it goes to a branch of its own. Gives back what went wrong, or '' */
export function share(film, message) {
  const git = (...a) => spawnSync('git', a, {cwd: ROOT, encoding: 'utf8', maxBuffer: 1e8}),
    dir = `films/${film}`;
  let here = git('rev-parse', '--abbrev-ref', 'HEAD').stdout?.trim();
  if (!here || git('remote', 'get-url', 'origin').status) return 'This copy has no GitHub address.';
  if (here === 'main' || here === 'HEAD') {
    const b = git('checkout', '-q', '-b', (here = `film/${film}`));
    if (b.status) return b.stderr.trim();
  }
  const a = git('add', '--', dir);
  if (a.status) return a.stderr.trim();
  if (git('diff', '--cached', '--quiet', '--', dir).status) {
    const c = git('commit', '-q', '-m', message, '--', dir);
    if (c.status) return c.stderr.trim() || c.stdout.trim();
  }
  const p = git('-c', 'http.postBuffer=157286400', 'push', '-u', 'origin', `HEAD:refs/heads/${here}`);
  return p.status ? p.stderr.trim().split('\n').slice(-3).join('\n') : '';
}
/** the planned video a film makes: {v, ch} or nothing */
export function planned(film, chapter) {
  const f = at('map', `class-${two(chapter.split('-')[0])}.json`);
  return fs.existsSync(f) ? read(f).chapters[chapter]?.videos.find((v) => v.films?.includes(film)) : undefined;
}

/** a film that no planned video has yet gets a place: a new video in its chapter, with its topic as the concept to be filled in */
function attach(F) {
  const known = new Set();
  const maps = Array.from({length: 12}, (_, i) => plan(i + 1));
  maps.forEach((m) => Object.values(m.chapters).forEach((c) => c.videos.forEach((v) => (v.films || []).forEach((f) => known.add(f)))));
  const touched = new Set();
  // a film whose branch was deleted before it was finished: its video is free again
  maps.forEach((m, i) => Object.values(m.chapters).forEach((c) => c.videos.forEach((v) => {
    if (!v.films?.some((f) => !F[f])) return;
    v.films = v.films.filter((f) => F[f]);
    if (!v.films.length) delete v.films;
    touched.add(i + 1);
  })));
  for (const [film, x] of Object.entries(F).filter(([f]) => !known.has(f))) {
    const c = +x.chapter.split('-')[0],
      ch = maps[c - 1]?.chapters[x.chapter];
    if (!ch) {
      console.log(`? ${film}: there is no chapter ${x.chapter}`);
      continue;
    }
    // the film says which video it is, or the plan had this title waiting
    let v = ch.videos.find((v) => v.id === x.video) || ch.videos.find((v) => slug(v.title) === slug(x.title || ''));
    if (!v) {
      const n = 1 + Math.max(0, ...ch.videos.map((v) => +v.id.split('-v').pop())),
        k = 1 + Math.max(0, ...ch.videos.flatMap((v) => v.concepts.map((y) => +y.id.split('-c').pop())));
      v = {id: `${x.chapter}-v${n}`, title: x.title || film, priority: 2, concepts: [{id: `${x.chapter}-c${two(k)}`, name: x.topic || x.title || film, learn: '', keywords: [], topics: []}]};
      ch.videos.push(v);
      console.log(`? ${film}: new in ${x.chapter}. Write what its concept teaches in syllabus/map/class-${two(c)}.json (${v.id}), or move the film to the video it really makes.`);
    }
    v.films = [...(v.films || []), film];
    touched.add(c);
  }
  touched.forEach((c) => savePlan(c, maps[c - 1]));
}
/** one line for each video, so that a change shows as one line in git */
export function savePlan(c, m) {
  const s = (x) => JSON.stringify(x);
  const body = Object.entries(m.chapters).map(
    ([id, {videos, ...rest}]) => ` ${s(id)}: {${Object.entries(rest).map(([k, v]) => `${s(k)}: ${s(v)}, `).join('')}"videos": [\n${videos.map((v) => '  ' + s(v)).join(',\n')}\n ]}`,
  );
  fs.writeFileSync(at('map', `class-${two(c)}.json`), `{"class": ${c}, "chapters": {\n${body.join(',\n')}\n}}\n`);
}

export function count(vs) {
  const n = {videos: 0, 'made': 0, 'in progress': 0, 'to make': 0, concepts: 0, 'concepts made': 0, 'concepts in progress': 0};
  for (const v of vs) {
    const g = group(v.stage);
    n.videos++;
    n[g]++;
    n.concepts += v.concepts.length;
    if (g !== 'to make') n['concepts ' + g] += v.concepts.length;
  }
  return n;
}

/** "class 9 science", "9 chemistry", "to make class 10" */
function pick(words) {
  let q = ' ' + words.join(' ').toLowerCase() + ' ',
    cls = null;
  q = q.replace(/ (?:class )?(\d{1,2}) /, (_, c) => ((cls = +c), ' '));
  const w = q.replace(/\bclass\b/, '').split(/\s+/).filter(Boolean);
  return all().filter((v) => (!cls || v.ch.class === cls) && w.every((x) => `${v.ch.book.subject} ${v.ch.book.title} ${v.ch.title} ${v.ch.id} ${v.title} ${v.concepts.map((c) => c.name).join(' ')}`.toLowerCase().includes(x)));
}

export function track(words) {
  const vs = pick(words);
  if (!vs.length) stop('Nothing found. Try: track, track class 9, track class 9 science');
  const by = new Map(),
    one = new Set(vs.map((v) => v.ch.class)).size === 1,
    oneBook = one && new Set(vs.map((v) => v.ch.book.subject)).size === 1;
  if (oneBook) {
    let last;
    for (const v of vs) {
      if (v.ch.id !== last) console.log(`\n${(last = v.ch.id)}  ${v.ch.title}`);
      console.log(`  ${{made: '●', 'in progress': '◐', 'to make': '○'}[group(v.stage)]} ${v.title}  [${v.id}${v.stage === 'none' ? `, ${PRIORITY[v.priority]}${v.rank ? ` no. ${v.rank}` : ''}` : `, ${STAGES[v.stage].toLowerCase()}: ${v.films.map((f) => f.film).join(', ')}`}]`);
      for (const c of v.concepts) console.log(`      ${c.name}`);
    }
  }
  for (const v of vs) {
    const k = one ? `${v.ch.book.subject}` : `Class ${v.ch.class}`;
    (by.get(k) || by.set(k, []).get(k)).push(v);
  }
  const row = (k, n) => console.log(`${k.padEnd(42)}${[n.videos, n.made, n['in progress'], n['to make'], n.concepts, n['concepts made']].map((x) => String(x).padStart(10)).join('')}`);
  console.log(`\n${''.padEnd(42)}${['videos', 'made', 'going on', 'to make', 'concepts', 'made'].map((x) => x.padStart(10)).join('')}`);
  for (const [k, x] of by) row(k, count(x));
  if (by.size > 1) row('All', count(vs));
  const of = (b) => new Set(vs.filter((v) => v.basis === b).map((v) => v.ch.id)).size;
  if (of('title') + of('known')) console.log(`\nPlanned without opening the book: ${of('title')} chapter(s) from the title only, ${of('known')} from general knowledge. Read those before you write.`);
}

/** what to make next: High in its own order, then Medium and Low from as many subjects as possible. Classes 7 to 12 unless you name a class */
export function next(words, many = 15) {
  const named = /\d/.test(words.join(' ')),
    left = pick(words).filter((v) => v.stage === 'none' && (named || v.ch.class >= 7));
  const seen = {};
  const rows = left.map((v) => ({v, turn: (seen[`${v.ch.class} ${v.ch.book.subject} ${v.priority}`] = (seen[`${v.ch.class} ${v.ch.book.subject} ${v.priority}`] || 0) + 1)})).sort((a, b) => a.v.priority - b.v.priority || (a.v.rank || 1e4) - (b.v.rank || 1e4) || a.turn - b.turn);
  for (const {v} of rows.slice(0, many)) console.log(`\n${v.title}\n  Class ${v.ch.class} ${v.ch.book.subject}, ${v.ch.title}  [${v.id}, ${PRIORITY[v.priority]}${v.rank ? ` no. ${v.rank}` : ''}]\n  ${v.concepts.map((c) => c.name).join(' · ')}\n  npm run film -- new ${v.id} my-film`);
  console.log(`\n${left.length} video(s) still to make here: ${[1, 2, 3].map((p) => `${left.filter((v) => v.priority === p).length} ${PRIORITY[p]}`).join(', ')}.`);
}

const cell = (x) => (/[",\n]/.test((x = String(x ?? ''))) ? `"${x.replace(/"/g, '""')}"` : x);
const table = (head, rows) => '\ufeff' + [head, ...rows].map((r) => r.map(cell).join(',')).join('\n') + '\n';
/** 1, 2, 3 in the plan */
export const PRIORITY = ['', 'High', 'Medium', 'Low'];
const BASIS = {topics: "NCERT's section list", read: 'the chapter was opened', known: 'general knowledge of the chapter', title: 'the title only: read the chapter first'};

/** the two lists. links: {film: {link, by}} from your own library, for a private copy */
export function lists(links = {}) {
  const vs = all(),
    L = Object.keys(links).length > 0,
    made = (v, k) => v.films.map((f) => links[f.film]?.[k]).filter(Boolean).join(' ');
  const same = (v) => [v.ch.class, v.ch.book.subject, v.ch.book.title, v.ch.n, v.ch.title, v.ch.id];
  const end = (v) => [group(v.stage), STAGES[v.stage], v.films.map((f) => f.film).join(' '), v.films.map((f) => f.length).filter(Boolean).join(' '), ...(L ? [made(v, 'link'), made(v, 'by')] : [])];
  const headEnd = ['Status', 'Stage', 'Film', 'Length', ...(L ? ['Link', 'Made by'] : [])];
  return {
    concepts: table(
      ['Concept ID', 'Class', 'Subject', 'Book', 'Chapter no.', 'Chapter', 'Chapter ID', 'Concept', 'What the student can do', 'Common mistake', 'Video ID', 'Video', 'Priority', 'Make order', ...headEnd, 'NCERT topics', 'Search words', 'Tags', 'Based on', 'Book page'],
      vs.flatMap((v) => v.concepts.map((c) => [c.id, ...same(v), c.name, c.learn, c.mistake, v.id, v.title, PRIORITY[v.priority], v.rank, ...end(v), (c.topics || []).map((i) => v.ch.topics[i - 1]).join(' | '), c.keywords.join(', '), tags(v.ch, [c.name, ...c.keywords]).join(', '), BASIS[v.basis], v.ch.book.page])),
    ),
    videos: table(
      ['Video ID', 'Class', 'Subject', 'Book', 'Chapter no.', 'Chapter', 'Chapter ID', 'Video', 'Concepts', 'Number of concepts', 'Priority', 'Make order', ...headEnd, 'Library bucket', 'Tags', 'Based on', 'Book page'],
      vs.map((v) => [v.id, ...same(v), v.title, v.concepts.map((c) => c.name).join(' | '), v.concepts.length, PRIORITY[v.priority], v.rank, ...end(v), bucket(v.ch.class, v.ch.book.subject), v.tags.join(', '), BASIS[v.basis], v.ch.book.page]),
    ),
  };
}
/** writes the two public lists, or with check says which one is old */
export function save(check) {
  const old = Object.entries(lists()).filter(([k, s]) => !fs.existsSync(at(k + '.csv')) || fs.readFileSync(at(k + '.csv'), 'utf8') !== s);
  if (!check) old.forEach(([k, s]) => fs.writeFileSync(at(k + '.csv'), s));
  return old.map(([k]) => `syllabus/${k}.csv`);
}

/** the page to look through: one file with everything in it. Open it from the disk, send it, or publish it */
export function page(file, links = {}) {
  const chapters = new Map();
  for (const v of all()) {
    const c = v.ch;
    if (!chapters.has(c.id)) chapters.set(c.id, {id: c.id, c: c.class, s: c.book.subject, b: c.book.title, n: c.n, t: c.title, p: c.book.page, k: school(c.class), r: v.basis, v: []});
    chapters.get(c.id).v.push({
      id: v.id,
      t: v.title,
      p: v.priority,
      ...(v.rank ? {r: v.rank} : {}),
      g: group(v.stage),
      ...(v.stage === 'none' ? {} : {s: STAGES[v.stage], f: v.films.map((f) => ({f: f.film, t: f.title, s: STAGES[f.stage], l: f.length, u: links[f.film]?.link, by: links[f.film]?.by}))}),
      c: v.concepts.map((x) => ({i: x.id, n: x.name, l: x.learn, m: x.mistake, o: (x.topics || []).map((i) => c.topics[i - 1]), w: x.keywords})),
    });
  }
  const day = new Date().toLocaleString('en-GB', {day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata'}) + ' (India)';
  const data = `window.DAY = ${JSON.stringify(day)};\nwindow.slug = ${slug};\nwindow.CHAPTERS = [\n${[...chapters.values()].map((c) => JSON.stringify(c)).join(',\n').replace(/</g, '\\u003c')}\n];`;
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, fs.readFileSync(path.join(ROOT, 'kit/style/tracker.html'), 'utf8').replace('/* DATA */', () => data));
  return chapters.size;
}
