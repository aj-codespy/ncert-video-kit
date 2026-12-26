// npm test: everything that can be checked without keys or money.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, read, write, open, allChapters} from './lib.mjs';
import {browse, videos} from './syllabus.mjs';
import {checkScript} from './check-script.mjs';
import {checkScenes} from './check-scenes.mjs';
import {plan} from './pictures.mjs';

const run = (...a) => spawnSync('node', ['kit/film.mjs', ...a], {cwd: ROOT, encoding: 'utf8'});
// films that have reached the scene step
const made = fs.readdirSync(path.join(ROOT, 'films')).filter((f) => !/^(_|zz-)/.test(f) && fs.existsSync(path.join(ROOT, 'films', f, 'scenes.tsx')));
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
