#!/usr/bin/env node
// The one command:  npm run film -- <step> <film>
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, open, read, write, stop, py, wallet, allChapters, freeMB} from './lib.mjs';
import {filmsOn, taken} from './syllabus.mjs';
import {alsoKeep} from './sparse.mjs';

const HELP = `
npm run film -- <step> ...

  Choose a lesson
    find class 7 light            search the syllabus (Classes 1-12)
    show 7-gecu1-11               one chapter and its topics
    new 7-gecu1-11 my-film        start a film for that chapter (free)
    new 7-gecu1-11-v2 my-film     the same for a planned video: title, concepts and mistake are filled in
    taken [class 7]               chapters that already have a film, here or on another branch
    track [class 9 science]       how many videos are made, going on and still to make  (one subject: every video and concept)
    next  [class 9 science]       what to make next, the most wanted first
    track --refresh [--library f] (GitHub does this by itself) look at every branch again and bring films.json and both lists up to date
    track --page tracker.html     the whole map as one page to search, for the browser

  Make it (each step says what it spent)
    script   my-film              check the script
    voices   my-film              hear your first line in every voice
    pictures my-film [--dry]      make the 1-3 picture sheets  (--dry shows the prompts, free)
    cut      my-film              cut the sheets into clean pictures
    pack     my-film tara garden  take ready-made Class 1 pictures instead: free  (--list shows them all, docs/CLASS1-KIT.md)
    grid     my-film              pictures with a pixel grid, for placing faces and props
    voice    my-film [--redo 4]   record the narration
    time     my-film [--draft]    find when every word is spoken, stop if a sentence is missing  (--draft guesses, free, no voice needed)
    music    my-film              make the music
    mix      my-film              voice + music + sound effects

  Look at it
    check    my-film              run every scene without rendering
    preview  my-film              open it in the browser
    look     my-film [--at 3,9.5] contact sheets of real frames  [--cloud] [--full]
    fit      my-film              finds words and heads that are cut off, covered, too small, or wider than their card
    render   my-film [--part 0-10] the finished mp4  [--cloud]
    render   my-film --only 24-32 after a repair: only the ten-second pieces with these seconds again
    deliver  my-film              the finished mp4 goes to the branch out/my-film, for whoever collects it
    patch    my-film 24-32        re-render only those seconds (cloud)
    fetch    my-film <render>     download a cloud render again if the connection dropped
    listen   my-film              is every word clear over the music?

    status   my-film              what is done and what comes next
    card     my-film [--json]     the library card: class, subject, chapter, concept, mistake, tags, bucket (free)
    share    my-film              save the film so far to GitHub: the team's tracker shows that you are on it
    done     my-film              it is finished: saves it to GitHub, and the team's tracker marks it as made  (--local: no push)
    tidy     [my-film]            free disk space; never touches sheets, voice or music
    only     my-film              keep only this film, the starter and torch-chain in the folder  (only --all brings the others back)
`;

const argv = process.argv.slice(2),
  flags = {},
  args = [];
for (let i = 0; i < argv.length; i++) {
  if (!argv[i].startsWith('--')) {
    args.push(argv[i]);
    continue;
  }
  const k = argv[i].slice(2);
  flags[k] = ['redo', 'at', 'part', 'only', 'text', 'ok', 'heard', 'library', 'page'].includes(k) && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
}
const [step, name, ...rest] = args;
const has = (f, p) => fs.existsSync(f.at(p));

function status(film) {
  const T = has(film, 'data/timing.json') ? read(film.at('data/timing.json')) : null;
  const sheets = has(film, 'pictures.json') ? read(film.at('pictures.json')).sheets : [];
  const same = T && JSON.stringify(T.lines.map((l) => l.text)) === JSON.stringify(film.lines);
  const all = [
    ['script', 'script written', film.lines.length > 0],
    [
      'pictures',
      `${sheets.length} picture sheet(s) made`,
      sheets.every((s) => has(film, `work/sheets/${s.name}.png`)) ||
        (has(film, 'data/art.json') && !sheets.some((s) => s.items.some((x) => !read(film.at('data/art.json'))[x.name]))),
    ],
    [
      'cut',
      'pictures cut out',
      !sheets.length || (has(film, 'data/art.json') && sheets.every((s) => s.items.every((x) => read(film.at('data/art.json'))[x.name]))),
    ],
    [
      'voice',
      'narration recorded',
      film.lines.every((_, i) => ['pcm', 'wav'].some((e) => has(film, `work/voice/${String(i).padStart(2, '0')}.${e}`))) || !!(T && !T.draft && same),
    ],
    ['time', T?.missing ? `words timed: NOT SPOKEN in line ${[...new Set(T.missing.map((m) => m[0]))].join(', ')}, record it again with voice --redo` : 'words timed', !!(T && !T.draft && same && !T.missing)],
    ['music', 'music made', has(film, 'work/music.bin') || (!!T?.audio && !has(film, 'work/voice'))],
    ['mix', 'sound mixed', !!T?.audio],
    ['render', 'film rendered', has(film, `out/${film.name}.mp4`)],
  ];
  console.log(`${film.conf.title}\n`);
  all.forEach(([, d, ok]) => console.log(`  ${ok ? '✓' : '·'} ${d}`));
  const next = all.find((x) => !x[2]);
  console.log(`\nSpent: $${wallet(film).total().toFixed(2)} of $${film.conf.budget ?? 1}`);
  console.log(next ? `Next: npm run film -- ${next[0]} ${film.name}` : 'Everything is made. Watch it, then: npm run film -- done ' + film.name);
}

async function start(id, slug) {
  // a planned video's id works too, and brings its title, concepts and mistake along
  const v = /-v\d+$/.test(id || '') ? (await import('./track.mjs')).all().find((x) => x.id === id) || stop(`No planned video "${id}". See: npm run film -- next`) : null;
  if (v) id = v.ch.id;
  const c = allChapters().find((x) => x.id === id) || stop(`No chapter "${id}". Search with: npm run film -- find <words>`);
  if (!/^[a-z0-9][a-z0-9-]{1,40}$/.test(slug || '')) stop('Give the film a short name in small letters and dashes, e.g. why-iron-rusts');
  const dir = path.join(ROOT, 'films', slug);
  if (fs.existsSync(dir)) stop(`films/${slug} already exists.`);
  const others = filmsOn(id);
  fs.cpSync(path.join(ROOT, 'films/_starter'), dir, {recursive: true});
  const conf = read(path.join(dir, 'film.json'));
  write(path.join(dir, 'film.json'), {
    ...conf,
    chapter: id,
    ...(v && {title: v.title, video: v.id, topic: v.ch.topics[(v.concepts.flatMap((x) => x.topics)[0] || 0) - 1] || v.concepts[0].name, concepts: v.concepts.map((x) => x.name), mustSay: v.concepts.map((x) => x.keywords[0]).filter(Boolean)}),
  });
  const fill = {
    CLASS: c.class,
    SUBJECT: c.book.subject,
    BOOK: c.book.title,
    EDITION: c.book.edition ? ` (${c.book.edition})` : '',
    CHAPTER: c.title,
    PAGE: c.book.page,
    ID: id,
    TOPICS: c.topics.length
      ? c.topics.map((t) => `- [ ] ${t}`).join('\n')
      : '- NCERT prints no topic list for this chapter. Read it and list the ideas here.',
  };
  if (!/^zz-/.test(slug)) alsoKeep(slug);
  const b = path.join(dir, 'brief.md');
  fs.writeFileSync(
    b,
    fs
      .readFileSync(b, 'utf8')
      .replace(/\{\{(\w+)\}\}/g, (_, k) => fill[k])
      .replace(/(## 1\. The one idea\n)/, (x) => (v ? `${x}\nFrom the plan (${v.id}). Keep what the film really teaches:\n\n${v.concepts.map((c) => `- **${c.name}**${c.learn ? `: ${c.learn}` : ''}`).join('\n')}\n` : x))
      .replace(/(What most students believe before watching:)/, (x) => x + (v?.concepts.some((c) => c.mistake) ? ' ' + v.concepts.filter((c) => c.mistake).map((c) => c.mistake).join('. ') + '.' : '')),
  );
  console.log(
    `✓ films/${slug}\n\nNext: read the chapter (${c.book.page}), fill in films/${slug}/brief.md, then write films/${slug}/script.txt.\nTell the team it is yours: npm run film -- share ${slug}\nHow to do both well: docs/CONCEPT.md`,
  );
  if (c.class < 7) console.log('\n! The project is making films for Classes 7 to 12 at the moment (docs/HANDOFF.md). Check that this one is wanted.');
  if (v?.films.length) console.log(`\n! This video already has a film: ${v.films.map((f) => f.film).join(', ')}.`);
  if (others.length)
    console.log(`\n! This chapter already has ${others.map((x) => `"${x.title}" (${x.film}${x.where ? `, on ${x.where}` : ''}${x.topic ? `, topic: ${x.topic}` : ''})`).join('; ')}.\n  Go on only if your film teaches a different idea from it.`);
}

const steps = {
  find: async () => (await import('./syllabus.mjs')).find([name, ...rest].filter(Boolean)),
  show: async () => (await import('./syllabus.mjs')).show(name),
  browse: async () => (await import('./syllabus.mjs')).browse(),
  new: () => start(name, rest[0]),
  status: () => status(open(name)),
  script: async () => {
    const {bad, tip, facts} = (await import('./check-script.mjs')).checkScript(open(name));
    Object.entries(facts).forEach(([k, v]) => console.log(`${k}: ${v}`));
    bad.forEach((b) => console.log('✗ ' + b));
    tip.forEach((t) => console.log('? ' + t));
    console.log(
      bad.length
        ? '\nFix every ✗ before spending money.'
        : '\n✓ Nothing blocks this script. Now read it aloud once, as a student who did not ask for it.',
    );
    if (bad.length) process.exitCode = 1;
  },
  voices: async () => (await import('./voice.mjs')).audition(open(name), typeof flags.text === 'string' ? flags.text : undefined),
  pictures: async () => (await import('./pictures.mjs')).pictures(open(name), {dry: flags.dry, redo: flags.redo}),
  cut: async () => {
    const f = open(name);
    if (!(await import('./pictures.mjs')).plan(f).sheets.length) return console.log('This film has no sheets of its own, so there is nothing to cut.');
    py(f, 'cut.py');
  },
  pack: async () => {
    const p = await import('./pack.mjs');
    if (flags.list) return console.log(p.list());
    const got = p.pack(open(name), rest);
    console.log(`✓ ${got.length} picture(s) are in films/${open(name).name}: ${got.join(', ')}`);
  },
  grid: () => py(open(name), 'grid.py'),
  voice: async () => (await import('./voice.mjs')).voice(open(name), {redo: flags.redo}),
  time: () => py(open(name), 'timing.py', ...(flags.draft ? ['--draft'] : []), ...['ok', 'heard'].flatMap((k) => (typeof flags[k] === 'string' ? ['--' + k, flags[k]] : []))),
  music: async () => (await import('./music.mjs')).music(open(name), {redo: flags.redo}),
  mix: () => py(open(name), 'mix.py'),
  listen: () => py(open(name), 'listen.py'),
  check: async () => {
    const {problems, frames, pictures = [], signs = []} = await (await import('./check-scenes.mjs')).checkScenes(open(name));
    problems.forEach((p) => console.log('✗ ' + p));
    if (problems.length) process.exitCode = 1;
    else console.log(`✓ ${frames} moments checked, no crashes and no broken numbers. Now look at real frames: npm run film -- look ${name}`);
    if (pictures.length) console.log('Pictures on screen: ' + pictures.filter((p) => p.seconds || !p.pack).map((p) => `${p.id} ${p.seconds}s/${p.scenes}`).join(', ') + '  (seconds/scenes)');
    const weak = pictures.filter((p) => p.seconds < 3 && !p.pack);
    if (weak.length) console.log('? Hardly used: ' + weak.map((p) => p.id).join(', ') + '. They are paid for: give each one a real moment.');
    if (signs.length) console.log('? The kit\'s font does not have these signs: ' + signs.join(' ') + '  Each computer draws them in some other font, or as empty boxes. See "Lettering" in docs/SCENES.md.');
  },
  preview: () => {
    open(name);
    spawnSync('npx', ['remotion', 'studio'], {cwd: ROOT, stdio: 'inherit', env: {...process.env, FILM: name}});
  },
  look: async () =>
    (await import('./render.mjs')).look(open(name), {
      times: typeof flags.at === 'string' ? flags.at.split(',') : undefined,
      inCloud: flags.cloud,
      full: flags.full,
    }),
  fit: async () => (await import('./fit.mjs')).fit(open(name)),
  render: async () => {
    if (flags.only === true) stop('Which seconds? e.g. --only 24-32,40-44');
    const [from, to] = typeof flags.part === 'string' ? flags.part.split('-').map(Number) : [];
    await (await import('./render.mjs')).render(open(name), {inCloud: flags.cloud, from, to, only: typeof flags.only === 'string' ? flags.only.split(',') : undefined});
  },
  deliver: async () => (await import('./render.mjs')).deliver(open(name)),
  fetch: async () => (await import('./render.mjs')).fetchLater(open(name), rest[0] || stop('Which render?')),
  patch: async () => (await import('./render.mjs')).patch(open(name), rest.length ? rest : stop('Which seconds? e.g. 24-32 40-54')),
  taken: () => taken([name, ...rest].filter(Boolean)),
  track: async () => {
    const t = await import('./track.mjs');
    if (flags.refresh || flags.library) {
      let from = typeof flags.library === 'string' ? flags.library : undefined;
      if (from === 'online') {
        const l = await import('./library.mjs');
        from = undefined;
        if (!l.connected()) console.log('? The video library is not connected: films that are only there are not counted.');
        else
          try {
            from = l.rows(await l.shelf());
            console.log(`✓ ${from.length} films found in the video library`);
          } catch (e) {
            // the branches still count when the library is away
            console.log(`${process.env.CI ? '::warning::' : '? '}${e.message}`);
          }
      }
      const n = Object.values(t.refresh(from)).map((f) => f.stage);
      t.save();
      (await import('./syllabus.mjs')).browse();
      console.log(`✓ ${n.length} films: ${Object.entries(t.STAGES).filter(([k]) => n.includes(k)).map(([k, v]) => `${n.filter((x) => x === k).length} ${v.toLowerCase()}`).join(', ')}. Run git fetch first to see the newest branches.`);
    } else if (flags.page) {
      const f = typeof flags.page === 'string' ? flags.page : 'tracker.html';
      console.log(`✓ ${t.page(path.resolve(f))} chapters in ${f}`);
    } else t.track([name, ...rest].filter(Boolean));
  },
  next: async () => (await import('./track.mjs')).next([name, ...rest].filter(Boolean)),
  card: async () => {
    const {card, asText} = await import('./card.mjs');
    const {card: d, missing} = card(open(name));
    if (!flags.json) console.log(asText(d) + '\n');
    console.log(JSON.stringify(d, null, 1));
    missing.forEach((m) => console.error('? missing ' + m));
  },
  tidy: () => {
    const before = freeMB(),
      f = name ? open(name) : null;
    const gone = [path.join(ROOT, 'node_modules/.cache/webpack'), ...(f ? ['work/stills', 'work/parts'].map((p) => f.at(p)) : [])];
    if (f && fs.existsSync(f.at('out'))) gone.push(...fs.readdirSync(f.at('out')).filter((x) => x.endsWith('.part')).map((x) => f.at('out', x)));
    gone.forEach((p) => fs.rmSync(p, {recursive: true, force: true}));
    console.log(`✓ ${Math.max(0, Math.round(freeMB() - before))} MB freed, ${(freeMB() / 1000).toFixed(1)} GB left. Sheets, voice, music and finished films were not touched.`);
  },
  only: async () => {
    const {only, everything} = await import('./sparse.mjs');
    if (flags.all) return everything(), console.log('✓ Every film is back in films/.');
    const f = [name, ...rest].filter(Boolean);
    if (!f.length) stop('Which film? e.g. only my-film');
    only(f);
    console.log(`✓ films/ now holds only ${f.join(', ')}, _starter and torch-chain. The others are safe in git: npm run film -- only --all brings them back.`);
  },
  share: async () => {
    const no = (await import('./track.mjs')).share(open(name).name, `film: ${name}, work so far`);
    console.log(no ? `✗ Not on GitHub:\n${no}` : '✓ On GitHub. The tracker shows within minutes how far this film is.');
    if (no) process.exitCode = 1;
  },
  done: async () => {
    const f = open(name);
    if (!f.conf.chapter) stop('film.json has no "chapter".');
    const t = await import('./track.mjs');
    t.finished(f);
    if (flags.local) return console.log(`✓ films/${f.name}/film.json says it is finished. Commit and push it: the tracker reads it from GitHub.`);
    const no = t.share(f.name, `film: ${f.name} is finished`);
    console.log(no ? `✗ Finished, but it is not on GitHub yet, so the team does not see it:\n${no}\nPush the branch yourself, or ask for write access.` : '✓ Finished and on GitHub. The tracker marks it as made within minutes.');
    if (no) process.exitCode = 1;
  },
};

if (!step || step === 'help' || !steps[step]) {
  console.log(step && step !== 'help' ? `There is no step called "${step}".${HELP}` : HELP);
  process.exit(step && step !== 'help' ? 1 : 0);
}
try {
  await steps[step]();
  // The cloud library can keep its connections open for minutes after the last file is here.
  if (flags.cloud) process.exit(process.exitCode ?? 0);
} catch (e) {
  stop(e.message);
}
