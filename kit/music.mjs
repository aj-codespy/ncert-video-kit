// Makes the music from film.json "music.prompt": work/music.bin. Or put your own music there.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, made, stop, wallet, models, openrouter, audioStream, read} from './lib.mjs';

export async function music(film, {redo} = {}) {
  const out = film.at('work/music.bin');
  if (made(out) && redo === undefined) return console.log('✓ music: already made (add --redo to make it again)');
  // "music": {"shared": "cosy"}: a piece that many short films use, made once and kept in packs/
  const shared = film.conf.music?.shared;
  if (shared) {
    const from = path.join(ROOT, 'packs/class1/music', `${shared}.mp3`);
    if (!fs.existsSync(from)) stop(`There is no shared music "${shared}". There is: ${fs.readdirSync(path.dirname(from)).map((x) => x.replace('.mp3', '')).join(', ')}`);
    fs.mkdirSync(film.at('work'), {recursive: true});
    fs.copyFileSync(from, out);
    return console.log(`✓ music: ${shared}, shared and free`);
  }
  const p = film.conf.music?.prompt || stop('Write "music": {"prompt": "..."} in film.json first.');
  const len = fs.existsSync(film.at('data/timing.json')) ? Math.round(read(film.at('data/timing.json')).length) : null;
  const money = wallet(film);
  if (!money.hold(0.15, 'music')) return;
  let cost = 0;
  try {
    const r = await audioStream(
      await openrouter({
        model: models.music,
        modalities: ['text', 'audio'],
        stream: true,
        messages: [
          {
            role: 'user',
            content: `${p}${len ? ` The piece is about ${len} seconds long and ends on a clean final chord.` : ''} Instrumental only, no vocals.`,
          },
        ],
      }, 1200000),
    );
    cost = r.cost || 0.1;
    fs.mkdirSync(film.at('work'), {recursive: true});
    fs.writeFileSync(out, r.data);
    const got = +spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], {encoding: 'utf8'}).stdout || 0;
    if (!got) {
      fs.rmSync(out, {force: true});
      throw new Error('The music came back empty. Run the same command again.');
    }
    console.log(`✓ music  $${cost.toFixed(2)}, ${Math.round(got)} s${len ? ` for a film of ${len} s` : ''}`);
    if (len && got && got < len * 0.92) console.log('? The piece is short. mix repeats a part of it to fill the film: listen to the join it names.');
  } finally {
    money.pay(0.15, 'music', cost);
  }
}
