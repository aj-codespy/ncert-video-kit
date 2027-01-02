// npm test: everything that can be checked without keys or money.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, read, write, open, allChapters, estimate} from './lib.mjs';
import {browse, videos, allFilms} from './syllabus.mjs';
import {checkScript} from './check-script.mjs';
import {checkScenes} from './check-scenes.mjs';
import {plan, prompt} from './pictures.mjs';
import {sections, facts} from './brief.mjs';
import {card, bucket} from './card.mjs';
import * as track from './track.mjs';
import {framesPerPart, slot} from './render.mjs';
import {direction} from './voice.mjs';
import os from 'node:os';
import {only as keepOnly, everything, alsoKeep} from './sparse.mjs';

const run = (...a) => spawnSync('node', ['kit/film.mjs', ...a], {cwd: ROOT, encoding: 'utf8'});
// films that have reached the scene step. FILMS=warm-cola,spoon-flip npm test  looks at those only
const only = process.env.FILMS?.split(',');
const made = fs.readdirSync(path.join(ROOT, 'films')).filter((f) => !/^(_|zz-)/.test(f) && fs.existsSync(path.join(ROOT, 'films', f, 'scenes.tsx')) && (!only || only.includes(f)));
const scratch = (name, fn) => async () => {
  const dir = path.join(ROOT, 'films', name);
  fs.rmSync(dir, {recursive: true, force: true});
  try {
    await fn(dir);
  } finally {
    fs.rmSync(dir, {recursive: true, force: true});
  }
};

test('syllabus: twelve classes, unique ids, no empty names, official links', () => {
  const all = allChapters(),
    ids = new Set(all.map((c) => c.id));
  assert.equal(ids.size, all.length, 'two chapters share an id');
  for (let k = 1; k <= 12; k++)
    assert.ok(
      all.some((c) => c.class === k),
      `class ${k} is empty`,
    );
  for (const c of all) {
    assert.ok(c.title.trim() && c.topics.every((t) => t.trim()), `${c.id} has an empty name`);
    assert.ok(c.id.startsWith(`${c.class}-`), `${c.id} is in the wrong class`);
    assert.match(c.book.page, /^https:\/\/ncert\.nic\.in\//, `${c.id} has no official link`);
  }
  for (const id of Object.keys(videos())) assert.ok(ids.has(id), `videos.json: no chapter ${id}`);
});

test('syllabus: the pages match the data', () => assert.deepEqual(browse(true), [], 'run: npm run film -- browse'));

for (const name of made) {
  test(`${name}: script, pictures and chapter`, () => {
    const film = open(name);
    assert.deepEqual(checkScript(film).bad, []);
    plan(film);
    assert.ok(
      allChapters().some((c) => c.id === film.conf.chapter),
      'unknown chapter in film.json',
    );
    assert.deepEqual(
      read(film.at('data/timing.json')).lines.map((l) => l.text),
      film.lines,
      'the timing is older than the script',
    );
    const T = read(film.at('data/timing.json')),
      e = estimate(film).seconds;
    // a narrator may speak up to a third faster than the guess; on a long film that is more than a few seconds
    if (!T.draft) assert.ok(Math.abs(e - T.length) < Math.max(12, 0.3 * T.length), `the length was guessed as ${e.toFixed(0)} s and is ${T.length} s`);
    const {card: c} = card(film);
    assert.ok(c.title && c.subject && c.book && c.chapter && c.tags.length > 3, 'the library card is incomplete');
    assert.match(c.bucket, /^ncert-class-\d+-[^\s]+$/);
  });
  test(`${name}: every scene runs`, async () => assert.deepEqual((await checkScenes(open(name))).problems, []));
}

test(
  'a new film can be started, timed as a draft and checked',
  scratch('zz-new', async (dir) => {
    assert.equal(run('new', '7-gecu1-10', 'zz-new').status, 0);
    assert.match(fs.readFileSync(path.join(dir, 'brief.md'), 'utf8'), /Life Processes in Plants[\s\S]*Transport in Plants/);
    fs.writeFileSync(path.join(dir, 'script.txt'), 'A tree drinks from the bottom.\nSo how does the water climb?\n');
    const t = run('time', 'zz-new', '--draft');
    assert.equal(t.status, 0, t.stderr);
    assert.deepEqual((await checkScenes(open('zz-new'))).problems, []);
  }),
);

test(
  'more than three picture sheets are refused',
  scratch('zz-four', (dir) => {
    run('new', '7-gecu1-10', 'zz-four');
    const sheet = (n) => ({name: n, kind: 'props', key: 'green', items: [{name: n + 'x', draw: 'a cup'}]});
    write(path.join(dir, 'pictures.json'), {palette: 'teal', sheets: ['a', 'b', 'c', 'd'].map(sheet)});
    const r = run('pictures', 'zz-four', '--dry');
    assert.equal(r.status, 1);
    assert.match(r.stderr, /sheets/i);
  }),
);

for (const [key, hex, blob] of [
  ['green', '0x00FF00', '0xC03050'],
  ['magenta', '0xFF00FF', '0x2F9A4A'],
])
  test(
    `a ${key} sheet is cut into clean pictures`,
    scratch(`zz-${key}`, (dir) => {
      run('new', '7-gecu1-10', `zz-${key}`);
      write(path.join(dir, 'pictures.json'), {
        palette: 'teal',
        sheets: [{name: 's', kind: 'props', key, rows: 1, items: ['one', 'two', 'three'].map((n) => ({name: n, draw: 'a box'}))}],
      });
      fs.mkdirSync(path.join(dir, 'work/sheets'), {recursive: true});
      // drawn large and shrunk, so the edges are blended with the background as in a real picture
      const boxes = [300, 1500, 2700].map((x) => `drawbox=x=${x}:y=401:w=901:h=1101:color=${blob}:t=fill`).join(',');
      const f = spawnSync(
        'ffmpeg',
        [
          '-v',
          'error',
          '-y',
          '-f',
          'lavfi',
          '-i',
          `color=${hex}:s=3900x1900,format=rgb24,${boxes},scale=1950:950:flags=area`,
          '-frames:v',
          '1',
          path.join(dir, 'work/sheets/s.png'),
        ],
        {encoding: 'utf8'},
      );
      assert.equal(f.status, 0, f.stderr);
      const c = run('cut', `zz-${key}`);
      assert.equal(c.status, 0, c.stdout + c.stderr);
      const art = read(path.join(dir, 'data/art.json'));
      for (const n of ['one', 'two', 'three']) assert.ok(Math.abs(art[n][0] / art[n][1] - 901 / 1101) < 0.05, `${n} has the wrong shape: ${art[n]}`);
      for (const m of c.stdout.matchAll(/leftover edge colour ([\d.]+)/g)) assert.ok(+m[1] < 8, c.stdout);
    }),
  );

// ---- films of up to four minutes ----
// 24 lines, 600 words, with a question or a "but" in every second line
const LONG = Array.from({length: 24}, (_, i) =>
  i % 2
    ? 'But the river has moved again, and the map in your hand is wrong. She folds it, laughs, and starts to draw a new one.'
    : 'Every year the slow brown water eats one bank and builds the other. So where does all that soil go when you are not looking?',
);
test(
  'a four-minute film of 600 words is accepted, timed and checked',
  scratch('zz-long4', async (dir) => {
    run('new', '7-gecu1-10', 'zz-long4');
    fs.writeFileSync(path.join(dir, 'script.txt'), LONG.join('\n') + '\n');
    const conf = read(path.join(dir, 'film.json'));
    write(path.join(dir, 'film.json'), {...conf, concepts: ['a', 'b'], mustSay: ['river'], budget: 1.5});
    const film = open('zz-long4'),
      {bad, facts: f} = checkScript(film);
    assert.deepEqual(bad, []);
    assert.equal(f.words, 600);
    const t = run('time', 'zz-long4', '--draft');
    assert.equal(t.status, 0, t.stderr);
    const T = read(path.join(dir, 'data/timing.json'));
    assert.ok(T.length > 230 && T.length < 270, `${T.length} s`);
    assert.ok(Math.abs(T.length - estimate(film).seconds) < 2, 'the two guesses of the length differ');
    assert.deepEqual((await checkScenes(film)).problems, []);
  }),
);

test('a film far over four minutes, or with five concepts, is stopped', () => {
  const film = {conf: {chapter: '7-gecu1-10', mustSay: ['river'], concepts: ['1', '2', '3', '4', '5']}, lines: [...LONG, ...LONG.slice(0, 6)], at: () => '/nowhere'};
  const {bad} = checkScript(film);
  assert.ok(bad.some((b) => /Four minutes is the limit/.test(b)));
  assert.ok(bad.some((b) => /5 concepts/.test(b)));
});

test('cloud parts: never more than 200 functions, and nothing changes for films of three minutes', () => {
  for (const four of [true, false]) for (let s = 1; s <= 300; s++) assert.ok(Math.ceil((s * 60) / framesPerPart(s * 60, four)) <= 200, `${s} s`);
  assert.equal(framesPerPart(120 * 60, true), 60);
  assert.equal(framesPerPart(180 * 60, true), 60);
  assert.equal(framesPerPart(240 * 60, true), 80);
});

test(
  'cloud jobs: a third one waits for a free place',
  scratch('zz-slot', async (dir) => {
    const a = await slot(2, 20, dir),
      b = await slot(2, 20, dir);
    let third = false;
    const c = slot(2, 20, dir).then((free) => ((third = true), free));
    await new Promise((r) => setTimeout(r, 80));
    assert.equal(third, false);
    a();
    (await c)();
    b();
    fs.writeFileSync(path.join(dir, '0'), '99999999'); // a job that was stopped leaves its place behind
    (await slot(1, 20, dir))();
  }),
);

test(
  'music that is too short is played on to the end of the film',
  scratch('zz-short-music', (dir) => {
    run('new', '7-gecu1-10', 'zz-short-music');
    fs.writeFileSync(path.join(dir, 'script.txt'), LONG.slice(0, 9).join('\n') + '\n');
    run('time', 'zz-short-music', '--draft');
    const f = path.join(dir, 'data/timing.json'),
      T = read(f);
    write(f, {...T, draft: false});
    // a hum instead of a voice, saved the way the time step saves it
    const n = T.length * 48000,
      v = new Float32Array(n).map((_, i) => 0.15 * Math.sin(i / 40));
    const head = `{'descr': '<f4', 'fortran_order': False, 'shape': (${n},), }`,
      pad = head.padEnd(Math.ceil((head.length + 11) / 64) * 64 - 11) + '\n',
      len = Buffer.from([pad.length & 255, pad.length >> 8]);
    fs.mkdirSync(path.join(dir, 'work'), {recursive: true});
    fs.writeFileSync(path.join(dir, 'work/voice.npy'), Buffer.concat([Buffer.from('934e554d50590100', 'hex'), len, Buffer.from(pad, 'latin1'), Buffer.from(v.buffer)]));
    spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=f=330:d=55,tremolo=f=2:d=0.8', '-f', 'mp3', path.join(dir, 'work/music.bin')]);
    const m = run('mix', 'zz-short-music');
    assert.equal(m.status, 0, m.stdout + m.stderr);
    assert.match(m.stdout, /plays again/);
    const end = +m.stdout.match(/music plays until (\d+) s/)[1];
    assert.ok(Math.abs(end - T.length) <= 6, `music ends at ${end} s of ${T.length} s`);
    // a scene that opens in a quiet moment has no whoosh and pop; the others keep theirs
    assert.doesNotMatch(m.stdout, /opens quietly/);
    const film = path.join(dir, 'film.json'),
      conf = read(film);
    write(film, {...conf, music: {...conf.music, dips: [{from: '3:start', to: '4:end', level: 0.3}]}});
    const q = run('mix', 'zz-short-music');
    assert.equal(q.status, 0, q.stdout + q.stderr);
    assert.deepEqual(q.stdout.match(/line \d+ opens quietly/g), ['line 3 opens quietly', 'line 4 opens quietly']);
  }),
);

// ---- scripts, cards and languages ----
const fake = (lines, conf = {}) => ({conf: {chapter: '7-gecu1-10', mustSay: ['x'], ...conf}, lines, at: () => '/nowhere'});
const tips = (...a) => checkScript(fake(...a)).tip.join('\n');
test('script check: a slow opening, a flat middle, hard words and a long quotation are noticed', () => {
  const long = 'On a perfectly ordinary Tuesday morning in the middle of a rather long and rainy July you wake up.',
    flat = Array(8).fill('The tree is tall and green and it stands beside the road for you.');
  assert.match(tips([long, 'Why?']), /first sentence has/);
  assert.match(tips(['You wake up.', ...flat]), /Nothing turns for about/);
  assert.doesNotMatch(tips(['You wake up.', ...flat.map((l, i) => (i % 2 ? 'But why? ' : '') + l)]), /Nothing turns/);
  assert.match(tips(['Extraordinary refrigerator communication, unfortunately. Immediately elephants investigate photography.']), /Long words/);
  const en = allChapters().find((c) => c.book.subject === 'English').id;
  assert.match(tips(['She said "one two three four five six seven eight nine ten" and left.'], {chapter: en}), /quotation of 10 words/);
});

test('Hindi: sentences end at the danda, and every word gets a time', scratch('zz-hindi', async (dir) => {
  const id = allChapters().find((c) => c.book.subject === 'Hindi').id;
  run('new', id, 'zz-hindi');
  fs.writeFileSync(path.join(dir, 'script.txt'), 'यह पतंग उड़ती नहीं। क्यों?\nलेकिन हवा तो है।\n');
  write(path.join(dir, 'film.json'), {...read(path.join(dir, 'film.json')), language: 'hi', mustSay: ['पतंग']});
  const r = checkScript(open('zz-hindi'));
  assert.deepEqual(r.bad, []);
  assert.equal(r.facts['short sentences'], '100%');
  assert.match(r.tip.join(), /No finished film/);
  assert.equal(run('time', 'zz-hindi', '--draft').status, 0);
  assert.deepEqual(read(path.join(dir, 'data/timing.json')).words.map((w) => w[1]), ['यह', 'पतंग', 'उड़ती', 'नहीं।', 'क्यों?', 'लेकिन', 'हवा', 'तो', 'है।']);
  // scenes find Hindi words too
  fs.writeFileSync(path.join(dir, 'scenes.tsx'), "import React from 'react';import {wd} from '@kit';const C = (l, w) => ({C: () => <rect x={wd(l, w)} />});export const SCENES = [C(0, 'उड़ती'), C(1, 'हवा')];");
  assert.deepEqual((await checkScenes(open('zz-hindi'))).problems, []);
  assert.match(direction('British man', 'hi'), /Hindi/);
  assert.doesNotMatch(direction('British man', 'hi'), /British/);
}));

test('signs that the font does not have are named', scratch('zz-signs', async (dir) => {
  run('new', '7-gecu1-10', 'zz-signs');
  fs.writeFileSync(path.join(dir, 'script.txt'), 'It costs ₹5 & “more” – हाँ → √ā.\n');
  run('time', 'zz-signs', '--draft');
  assert.deepEqual((await checkScenes(open('zz-signs'))).signs.sort(), ['→', '√'].sort());
}));

test('the brief is read in both ways of writing it', () => {
  const md = '# Brief\n\n**The one idea.** After this film a student can explain why.\n\n## 2. The wrong idea it fixes\n\nThat it cannot.\n\n## The facts, checked\n\n| Says | Where |\n|---|---|\n| a | b |\n|  |  |\n| c |  |\n';
  const b = sections(md);
  assert.equal(b['the wrong idea it fixes'], 'That it cannot.');
  assert.deepEqual(facts(b), [['a', 'b'], ['c', '']]);
});

test('library card: bucket names and a finished film', () => {
  assert.equal(bucket(8, 'Science'), 'ncert-class-8-science');
  assert.equal(bucket(3, 'The World Around Us'), 'ncert-class-3-the-world-around-us');
  const {card: c, missing} = card(open('torch-chain'));
  assert.deepEqual(missing, []);
  assert.match(c.concept, /^Why a circuit must be a complete loop/);
  const r = run('card', 'torch-chain', '--json');
  assert.deepEqual(JSON.parse(r.stdout), c);
});

test('new films are bright, with an Indian cast, and a chapter that is taken is announced', () => {
  const p = read(path.join(ROOT, 'films/_starter/pictures.json'));
  assert.equal(read(path.join(ROOT, 'films/_starter/film.json')).look, 'bright');
  assert.match(prompt(p, {kind: 'people', name: 'p', items: [{name: 'a', draw: 'a girl'}]}), /everybody is Indian/);
  assert.match(prompt(p, {kind: 'places', name: 'p', items: Array(4).fill({name: 'a', draw: 'a room'})}), /SUNLIT/);
  assert.ok(allFilms().some((f) => f.film === 'torch-chain' && f.chapter === '7-gecu1-03'));
});

// draws one real frame, so it needs a Chrome: the one the kit has already fetched, CHROME=/path, or the check on GitHub
const chrome = process.env.CHROME || process.env.CI || fs.existsSync(path.join(ROOT, 'node_modules/.remotion'));
test(
  'Devanagari, conjuncts and the rupee sign come from the kit\'s own fonts in a real frame',
  {skip: !chrome && 'no Chrome here: set CHROME=/path/to/chrome'},
  scratch('zz-letters', (dir) => {
    run('new', '7-gecu1-10', 'zz-letters');
    fs.writeFileSync(path.join(dir, 'script.txt'), 'Letters.\n');
    fs.copyFileSync(path.join(ROOT, 'kit/test/letters.tsx'), path.join(dir, 'scenes.tsx'));
    assert.equal(run('time', 'zz-letters', '--draft').status, 0);
    const l = run('look', 'zz-letters', '--at', '1', '--full');
    assert.equal(l.status, 0, l.stdout + l.stderr);
    const still = path.join(dir, 'work/stills/1.00.jpg');
    if (process.env.KEEP) fs.copyFileSync(still, process.env.KEEP); // KEEP=/some/where.jpg npm test  saves the picture to look at
    const px = spawnSync('ffmpeg', ['-v', 'error', '-i', still, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], {maxBuffer: 1e8}).stdout;
    const names = ['fonts loaded', 'Devanagari from our font', 'four letters are four shapes', 'conjunct is joined', 'rupee from our font', 'Sanskrit in Latin letters', 'English unchanged'];
    names.forEach((n, i) => {
      const o = (820 * 1920 + 120 + i * 260) * 3;
      assert.ok(px[o] < 80 && px[o + 1] > 170, `${n}: no (colour ${[...px.subarray(o, o + 3)]})`);
    });
  }),
);

test('a small copy holds one film, the starter and the example, and nothing is lost', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kit-sparse-')),
    git = (...a) => spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...a], {cwd: dir, encoding: 'utf8'}),
    here = () => fs.readdirSync(path.join(dir, 'films')).sort();
  const put = (f) => {
    fs.mkdirSync(path.join(dir, 'films', f, 'public/art'), {recursive: true});
    fs.writeFileSync(path.join(dir, 'films', f, 'public/art/a.jpg'), 'x');
  };
  try {
    git('init', '-q');
    ['_starter', 'torch-chain', 'one', 'two'].forEach(put);
    fs.writeFileSync(path.join(dir, 'README.md'), 'x');
    fs.writeFileSync(path.join(dir, '.gitignore'), 'films/*/work\n');
    git('add', '-A');
    assert.equal(git('commit', '-qm', 'x').status, 0);
    keepOnly(['one'], dir);
    assert.deepEqual(here(), ['_starter', 'one', 'torch-chain']);
    assert.ok(fs.existsSync(path.join(dir, 'README.md')) && fs.existsSync(path.join(dir, 'films/one/public/art/a.jpg')));
    // what was paid for is not in git, so it must stay even when its film is put away
    everything(dir);
    fs.mkdirSync(path.join(dir, 'films/two/work'));
    fs.writeFileSync(path.join(dir, 'films/two/work/voice.pcm'), 'paid');
    keepOnly(['one'], dir);
    assert.ok(fs.existsSync(path.join(dir, 'films/two/work/voice.pcm')) && !fs.existsSync(path.join(dir, 'films/two/public')));
    // a film started in the small copy can be committed
    alsoKeep('three', dir);
    put('three');
    assert.equal(git('add', 'films/three').status, 0);
    assert.match(git('status', '--short').stdout, /A  films\/three/);
    assert.throws(() => keepOnly(['one'], dir), /not committed/);
    git('commit', '-qm', 'y');
    everything(dir);
    assert.deepEqual(here(), ['_starter', 'one', 'three', 'torch-chain', 'two']);
  } finally {
    fs.rmSync(dir, {recursive: true, force: true});
  }
});

test(
  'cut says so when a picture cannot be written',
  scratch('zz-full', (dir) => {
    run('new', '7-gecu1-10', 'zz-full');
    write(path.join(dir, 'pictures.json'), {sheets: [{name: 's', kind: 'places', grid: '2x1', items: [{name: 'a', draw: 'x'}, {name: 'b', draw: 'y'}]}]});
    fs.mkdirSync(path.join(dir, 'work/sheets'), {recursive: true});
    spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=0x88bbee:s=1600x450', '-frames:v', '1', path.join(dir, 'work/sheets/s.png')]);
    fs.mkdirSync(path.join(dir, 'public/art/a.jpg'), {recursive: true}); // something is in the way
    const c = run('cut', 'zz-full');
    assert.equal(c.status, 1);
    assert.match(c.stderr, /public\/art\/a\.jpg could not be written: .*\d+ MB free/);
    assert.doesNotMatch(c.stderr, /Traceback/);
  }),
);

test('the list of next films: real chapters of Classes 7 to 12, one or more linked concepts', () => {
  const ids = new Map(allChapters().map((c) => [c.id, c]));
  const list = read(path.join(ROOT, 'syllabus/next-films.json'));
  assert.ok(list.length > 0);
  for (const f of list) {
    const c = ids.get(f.chapter);
    assert.ok(c, `${f.title}: no chapter ${f.chapter}`);
    assert.ok(c.class === f.class && f.class >= 7 && f.concepts.length && f.mistake, `${f.title} is incomplete`);
  }
});

test('the map: every chapter has its videos, every film its place, and the two lists are up to date', () => {
  const chapters = new Map(allChapters().map((c) => [c.id, c])),
    F = track.films(),
    ids = new Set(),
    placed = [],
    titles = new Set(),
    ranks = new Set();
  for (let c = 1; c <= 12; c++) for (const [id, x] of Object.entries(track.plan(c).chapters)) {
    assert.equal(chapters.get(id)?.class, c, `${id} is not a chapter of Class ${c}`);
    assert.ok(x.videos.length, `${id} has no video`);
    ids.add(id);
  }
  assert.deepEqual([...chapters.keys()].filter((id) => !ids.has(id)), [], 'chapters without a plan');
  const all = track.all();
  for (const v of all) {
    for (const x of [v, ...v.concepts]) {
      assert.ok(!ids.has(x.id) && x.id.startsWith(v.ch.id + '-'), `${x.id} is used twice or sits in the wrong chapter`);
      ids.add(x.id);
    }
    assert.ok(v.title && [1, 2, 3].includes(v.priority) && v.concepts.length, `${v.id} is incomplete`);
    assert.ok(!v.rank || (v.priority === 1 && !ranks.has(`${v.ch.class > 6} ${v.rank}`)), `${v.id}: only a High video has a rank, and no two share one`);
    ranks.add(`${v.ch.class > 6} ${v.rank}`);
    assert.ok(!titles.has(v.title.toLowerCase()), `two videos are called "${v.title}"`);
    titles.add(v.title.toLowerCase());
    for (const x of v.concepts) assert.ok(x.name && (x.learn || v.films.length) && x.topics.every((n) => v.ch.topics[n - 1]), `${x.id} is incomplete`);
    for (const f of v.films) assert.equal(f.chapter, v.ch.id, `${f.film} is on ${v.id} but belongs to ${f.chapter}`);
    placed.push(...v.films.map((f) => f.film));
    assert.ok(v.tags.length <= 20 && v.tags.includes(`class-${v.ch.class}`) && new Set(v.tags).size === v.tags.length, `${v.id}: tags`);
  }
  assert.deepEqual(placed.sort(), Object.keys(F).sort(), 'every film sits on exactly one video');
  const n = track.count(all);
  assert.equal(n.made + n['in progress'] + n['to make'], n.videos);
  assert.deepEqual(track.save(true), [], 'run: npm run film -- track --refresh');
});

test('the map: how far a film is comes from its files, and the starter\'s own files do not count', () => {
  const blank = new Set(['s0', 't0']),
    st = (f) => track.stageOf(f, blank);
  assert.equal(st({'film.json': 'a', 'script.txt': 't0', 'scenes.tsx': 's0'}), 'started');
  assert.equal(st({'script.txt': 't1', 'scenes.tsx': 's0'}), 'script');
  assert.equal(st({'script.txt': 't1', 'scenes.tsx': 's0', 'public/art/a.webp': 'x'}), 'pictures');
  assert.equal(st({'script.txt': 't1', 'scenes.tsx': 's1', 'public/art/a.webp': 'x'}), 'built');
});

test('the map: a card points to its planned video and keeps the tags people filter by', () => {
  const ch = allChapters().find((c) => c.class === 7 && c.topics.length),
    t = track.tags(ch, Array.from({length: 40}, (_, i) => `word ${i}`), ['language-en']);
  assert.equal(t.length, 20);
  for (const x of ['ncert', 'class-7', `chapter-${ch.n}`, 'middle', 'language-en']) assert.ok(t.includes(x), x);
});

// made-up heard words: no model, no recording of a voice, no money
const listenTo = (text, heard, again = heard) => {
  const code = `import json,sys;sys.path.insert(0,'kit/py');from heard import line,split
a=json.load(sys.stdin);h=lambda t:[(i,n) for i,w in enumerate(t.split()) for n in split(w)]
print(json.dumps([line(t,h(x),lambda:h(y))[2:] for t,x,y in a]))`;
  const r = spawnSync('python3', ['-c', code], {cwd: ROOT, encoding: 'utf8', input: JSON.stringify([[text, heard, again]]), env: {...process.env, PYTHONDONTWRITEBYTECODE: '1'}});
  assert.equal(r.status, 0, r.stderr);
  const [[notes, missing]] = JSON.parse(r.stdout);
  return {notes, missing};
};

test('narration: a sentence that was not spoken is found, a misheard word is only a note', () => {
  const missing = (...a) => listenTo(...a).missing;
  assert.deepEqual(missing('So who wins? The horse is quicker.', 'so who wins'), ['The horse is quicker.']);
  assert.deepEqual(missing('She lets go. The horse relaxes.', 'she lets go her'), ['The horse relaxes.'], 'one stray word does not hide it');
  assert.deepEqual(missing('It costs twenty rupees. The horse is quicker.', 'it costs ₹20'), ['The horse is quicker.'], 'nor does a number');
  assert.deepEqual(missing('Is it fast? Yes. It is.', 'is it fast it is'), ['Yes.'], 'a sentence of one word');
  assert.deepEqual(missing('Right numbers, wrong book. Nonsense.', 'right numbers wrong book the'), ['Nonsense.'], 'nor does a stray word stand in for it');
  assert.deepEqual(missing('She says one word. Mime.', 'she says one word mine'), [], 'but nearly the same word does');
  assert.deepEqual(missing('He walked out of the big room.', 'he walked the big room'), ['out of'], 'two words in a row');
  // the model skips words in a long recording: what it hears the second time is there
  assert.deepEqual(missing('So who wins? The horse is quicker.', 'so who wins', 'so who wins the horse is quicker'), []);
  // a number written in digits was spoken, also when it is a sentence of its own; another word was not
  for (const [say, heard] of [['Ten to five. She needs somebody.', '10 to 5 she needs somebody'], ['How many marks? Eighty.', 'how many marks 80'], ['One. That is all.', '1 that is all']]) {
    assert.deepEqual(listenTo(say, heard).missing, [], say);
  }
  assert.deepEqual(listenTo('How many marks? Eighty.', 'how many marks okay').missing, ['Eighty.']);
  // one word misheard: a note
  assert.deepEqual(listenTo('Papa tosses, she waits.', 'papa doses she waits'), {notes: ['"tosses," was heard as "doses"'], missing: []});
  assert.deepEqual(missing('Look at it. He sits.', 'look at it he blorb'), [], 'also in a sentence of two words');
  // the same thing written in another way
  for (const [say, heard] of [
    ['Forty per cent of them left.', '40% of them left'],
    ['It runs at sixty kilometres per hour today.', 'it runs at 60 km/h today'],
    ['Three times minus two is minus six.', '3 x -2 is -6'],
    ['In eighteen fifty seven it began.', 'in 1857 it began'],
    ['Well-known H2O is here.', 'well known h 2 o is here'],
  ])
    assert.deepEqual(missing(say, heard), [], say);
});

test(
  'time stops with an error, and nothing can be built or rendered, when the narrator left a sentence out',
  scratch('zz-gap', async (dir) => {
    run('new', '7-gecu1-10', 'zz-gap');
    const [a, b] = ['Two carts roll down the hill together.', 'So who wins the race? The horse is quicker.'];
    fs.writeFileSync(path.join(dir, 'script.txt'), `${a}\n${b}\n`);
    fs.mkdirSync(path.join(dir, 'work/voice'), {recursive: true});
    for (const i of ['00', '01']) spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=300:r=24000:d=3', '-ac', '1', '-f', 's16le', path.join(dir, `work/voice/${i}.pcm`)]);
    const hears = (first, second) => {
      const at = (text, t) => text.split(' ').map((w, k) => [t + k * 0.2, w]);
      write(path.join(dir, 'work/heard.json'), [...at(first, 0.6), ...at(second, 5)]);
      return run('time', 'zz-gap', '--heard', 'work/heard.json');
    };
    fs.writeFileSync(path.join(dir, 'work/heard.json'), '[]');
    run('time', 'zz-gap', '--heard', 'work/heard.json');
    const start = read(path.join(dir, 'data/timing.json')).lines[1].a;
    assert.ok(start > 2 && start < 5, `line 1 starts at ${start}`);
    let t = hears(a, 'so who wins the race');
    assert.equal(t.status, 1);
    assert.match(t.stdout, /✗ line 1: not heard: "The horse is quicker\."/);
    assert.match(t.stdout, /npm run film -- voice zz-gap --redo 1\n/);
    assert.doesNotMatch(t.stdout, /line 0/);
    // its files are written, and everything after it knows
    const T = read(path.join(dir, 'data/timing.json'));
    assert.deepEqual(T.missing, [[1, 'The horse is quicker.']]);
    assert.equal(T.words.length, 16); // also the missing ones have a time
    assert.match(run('status', 'zz-gap').stdout, /· words timed: NOT SPOKEN in line 1/);
    assert.match((await checkScenes(open('zz-gap'))).problems.join(), /Line 1: the narrator does not say "The horse is quicker\."/);
    const r = run('render', 'zz-gap');
    assert.equal(r.status, 1);
    assert.match(r.stderr, /does not say: "The horse is quicker\." \(line 1\)/);
    // a person listened, and it is there after all
    t = run('time', 'zz-gap', '--heard', 'work/heard.json', '--ok', '1');
    assert.equal(t.status, 0, t.stdout + t.stderr);
    assert.equal(read(path.join(dir, 'data/timing.json')).missing, undefined);
    // recorded again, only one word misheard: a note, no error
    t = hears(a, 'so who wins the race the house is quicker');
    assert.equal(t.status, 0, t.stdout + t.stderr);
    assert.doesNotMatch(t.stdout, /✗/);
  }),
);

test('the map: a library film finds its chapter and the planned video it makes', async () => {
  const {rows, shelf} = await import('./library.mjs');
  const v = track.all().find((x) => x.stage === 'none' && x.ch.videos === undefined && x.concepts.length > 1 && x.concepts[0].keywords.length > 2);
  const c = v.ch,
    doc = (o) => ({type: 'video', title: 'A Title Nobody Has', durationSec: 125, tags: ['ncert', ...v.concepts[0].keywords], synopsis: `NCERT Class ${c.class} ${c.book.subject} · ${c.book.title} · Chapter ${c.n}: ${c.title}. Topic: ${v.concepts[0].name}. Concept: ${v.concepts.map((x) => x.name + ' ' + x.learn).join(' ')}. Common mistake it fixes: none. Story: one.`, ...o});
  const [r] = rows([doc({})]);
  assert.deepEqual([r.chapterId, r.video, r.length, r.film], [c.id, v.id, '2:05', 'a-title-nobody-has']);
  assert.equal(rows([doc({synopsis: '', tags: ['ncert', v.id]})])[0].video, v.id, 'the id as a tag is enough');
  assert.deepEqual(rows([doc({tags: []}), doc({type: 'style'}), doc({synopsis: 'NCERT Class 99 Magic · X · Chapter 1: Y. ', tags: ['ncert']})]), []);
  // reads only, and signs out also when the list fails
  const keep = {...process.env},
    asked = [];
  Object.assign(process.env, {LIBRARY_API: 'https://library.test/', LIBRARY_USER: 'tracker', LIBRARY_PASSWORD: 'x'});
  const answer = (url, o) => {
    asked.push(`${o.method || 'GET'} ${url}`);
    const body = url.endsWith('/sign-in') ? {accessToken: 'a', refreshToken: 'r'} : url.endsWith('/index') ? {searchUrl: 'https://files.test/i'} : url.endsWith('/i') ? {docs: [1]} : {};
    return Promise.resolve({ok: true, status: 200, json: async () => body});
  };
  assert.deepEqual(await shelf(answer), [1]);
  assert.deepEqual(asked, ['POST https://library.test/auth/sign-in', 'GET https://library.test/index', 'GET https://files.test/i', 'POST https://library.test/auth/sign-out']);
  process.env = keep;
});

test('the map: done on any branch counts for everybody, a copied folder and a broken file do not', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tracker-')),
    far = fs.mkdtempSync(path.join(os.tmpdir(), 'tracker-far-')),
    git = (...a) => {
      const r = spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], {cwd: dir, encoding: 'utf8'});
      assert.equal(r.status, 0, r.stderr);
      return r.stdout;
    },
    film = (...a) => spawnSync(process.execPath, ['kit/film.mjs', ...a], {cwd: dir, encoding: 'utf8', env: {...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t', LIBRARY_API: ''}}),
    state = () => read(path.join(dir, 'syllabus/films.json'));
  try {
    for (const p of ['kit', 'syllabus', 'films/_starter', 'package.json']) fs.cpSync(path.join(ROOT, p), path.join(dir, p), {recursive: true});
    spawnSync('git', ['init', '-q', '--bare', far]);
    git('init', '-q', '-b', 'main');
    git('remote', 'add', 'origin', far);
    git('add', '-A');
    git('commit', '-qm', 'start');
    git('push', '-q', 'origin', 'main');
    const v = track.all().find((x) => x.stage === 'none' && x.ch.class === 9);
    assert.match(film('new', v.id, 'my-try').stdout, /share my-try/);
    const s = film('share', 'my-try');
    assert.equal(s.status, 0, s.stdout + s.stderr);
    assert.match(git('ls-remote', 'origin'), /refs\/heads\/film\/my-try/);
    // somebody copies the folder after it is done, somebody else breaks a file
    assert.equal(film('done', 'my-try').status, 0);
    git('checkout', '-q', '-b', 'copy');
    fs.cpSync(path.join(dir, 'films/my-try'), path.join(dir, 'films/my-copy'), {recursive: true});
    fs.cpSync(path.join(dir, 'films/my-try'), path.join(dir, 'films/my-wreck'), {recursive: true});
    fs.writeFileSync(path.join(dir, 'films/my-wreck/film.json'), '{oh');
    git('add', '-A');
    git('commit', '-qm', 'copy');
    git('push', '-q', 'origin', 'copy');
    git('checkout', '-q', 'main');
    git('fetch', '-q');
    const r = film('track', '--refresh', '--library', 'online');
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /not connected/);
    assert.equal(state()['my-try'].stage, 'made');
    assert.equal(state()['my-copy'].stage, 'started');
    assert.equal(state()['my-wreck'], undefined);
    assert.deepEqual(read(path.join(dir, 'syllabus/map/class-09.json')).chapters[v.ch.id].videos.find((x) => x.id === v.id).films.sort(), ['my-copy', 'my-try']);
    // the copy's branch goes away: nothing breaks, and made stays made
    git('push', '-q', 'origin', '--delete', 'copy', 'film/my-try');
    git('branch', '-D', 'copy', 'film/my-try');
    assert.equal(film('track', '--refresh').status, 0);
    assert.equal(state()['my-copy'], undefined);
    assert.equal(state()['my-try'].stage, 'made');
    assert.equal(film('track', 'class', '9').status, 0);
  } finally {
    for (const d of [dir, far]) fs.rmSync(d, {recursive: true, force: true});
  }
});

test(
  'pack: shared pictures come into a film, a wrong name is explained',
  scratch('zz-pack', async (dir) => {
    assert.equal(run('new', '1-aejm1-07', 'zz-pack').status, 0);
    assert.equal(run('pack', 'zz-pack', 'tara', 'cat_sit', 'garden').status, 0);
    const art = read(path.join(dir, 'data/art.json'));
    for (const id of ['tara_stand', 'tara_walk', 'cat_sit', 'garden']) assert.ok(art[id] && fs.existsSync(path.join(dir, 'public/art', `${id}.${art[id][2]}`)), `${id} is missing`);
    assert.ok(!art.cat_walk, 'more came than was asked for');
    const bad = run('pack', 'zz-pack', 'tarra');
    assert.equal(bad.status, 1);
    assert.match(bad.stdout + bad.stderr, /tarra.*\n?.*tara/s);
  }),
);

test(
  'class1: everybody in every pose, every animal, thing, place and Hindi word can be drawn',
  scratch('zz-class', async (dir) => {
    assert.equal(run('new', '1-aejm1-07', 'zz-class').status, 0);
    const all = Object.keys(read(path.join(ROOT, 'packs/class1/art.json'))).filter((id) => !id.endsWith('_sh'));
    assert.equal(run('pack', 'zz-class', ...all).status, 0);
    fs.writeFileSync(path.join(dir, 'script.txt'), 'Look.\n');
    write(path.join(dir, 'data/timing.json'), {length: 12, draft: true, audio: false, lines: [{a: 0, b: 11, text: 'Look.'}], words: [[0, 'Look.', 0]]});
    fs.writeFileSync(
      path.join(dir, 'scenes.tsx'),
      `import React from 'react';
import type {Scene} from '@kit';
import {ANIMALS, Animal, CAST, DRAWN, PLACES, Stage, THINGS, Thing, Who, Word} from '@class1';
const places = Object.keys(PLACES), pick = (a: string[], t: number, k = 2) => a[Math.floor(t * k) % a.length];
const C: React.FC<{t: number}> = ({t}) => (
  <Stage t={t} place={pick(places, t)}>
    {Object.entries(CAST).map(([n, p]) => <Who key={n} t={t} name={n as any} pose={pick(Object.keys(p.poses), t)} hop={3} talk={[5, 6]} walk={[[8, 300], [10, 1500]]} />)}
    <Animal t={t} id={pick(Object.keys(ANIMALS), t, 3)} walk={[[6, 300], [9, 900]]} />
    <Thing t={t} id={pick([...Object.keys(DRAWN), ...Object.keys(THINGS)], t, 4)} face="happy" />
    <Word t={t} text={pick(['कि', 'दादी', 'साँप', 'ड़', 'बच्चा', 'भुट्टे'], t)} arrive={[[3, 'ि'], [4, 'ी']]} jump={[[2, 'ँ']]} tile="blocks" gap />
  </Stage>
);
export const SCENES: Scene[] = [{C}];
`,
    );
    assert.deepEqual((await checkScenes(open('zz-class'))).problems, []);
  }),
);
