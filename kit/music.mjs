// Makes the music from film.json "music.prompt": work/music.bin. Or put your own music there.
import fs from 'node:fs';
import {stop, wallet, models, openrouter, audioStream, read} from './lib.mjs';

export async function music(film, {redo} = {}) {
  const out = film.at('work/music.bin');
  if (fs.existsSync(out) && redo === undefined) return console.log('✓ music: already made (add --redo to make it again)');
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
      }),
    );
    cost = r.cost || 0.1;
    fs.mkdirSync(film.at('work'), {recursive: true});
    fs.writeFileSync(out, r.data);
    console.log(`✓ music  $${cost.toFixed(2)}`);
  } finally {
    money.pay(0.15, 'music', cost);
  }
}
