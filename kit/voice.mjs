// Records the narration, one file per script line: work/voice/00.pcm, 01.pcm ...
// Put your own recording in work/voice/00.wav (01.wav ...) and it is used instead.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, made, read, stop, key, wallet, models, openrouter, audioStream, pool} from './lib.mjs';

const VOICES = read(path.join(ROOT, 'voices.json'));
const plain = (s) =>
  s
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}\p{M} ]/gu, '')
    .replace(/ +/g, ' ')
    .trim();
const LANGUAGES = {hi: 'Hindi', sa: 'Sanskrit'};
/** what the narrator is told. Only English has been recorded with this kit so far */
export const direction = (say, language = 'en') =>
  `You are a voice-over artist recording an animated documentary for curious students. ` +
  (language === 'en'
    ? `Voice: ${say}. Keep exactly this accent from the first word to the last. `
    : `The line is in ${LANGUAGES[language] || language}. Read it as a native speaker, clearly and warmly, and do not translate it. `) +
  `Steady pace around 160 words per minute, deadpan on the jokes, short natural pauses only. Speak ONLY the exact words given by the user, once, nothing before or after.`;
const two = (i) => String(i).padStart(2, '0');

/** film.json "voice": a name from voices.json, or {"elevenlabs": "<voice id>"} for a voice on your own ElevenLabs account */
async function take(voice, text, language) {
  if (voice?.elevenlabs) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice.elevenlabs}?output_format=pcm_24000`, {
      method: 'POST',
      headers: {'xi-api-key': key('ELEVENLABS_API_KEY'), 'Content-Type': 'application/json'},
      body: JSON.stringify({text, model_id: voice.model || 'eleven_multilingual_v2'}),
    });
    if (!r.ok) throw new Error(r.status + ' ' + (await r.text()).slice(0, 200));
    return {data: Buffer.from(await r.arrayBuffer()), transcript: text, cost: 0};
  }
  const v = VOICES[voice] || stop(`Voice "${voice}" is not in voices.json. Choose one of: ${Object.keys(VOICES).join(', ')}`);
  return audioStream(
    await openrouter(
      {
        model: models.voice,
        modalities: ['text', 'audio'],
        audio: {voice: v.voice, format: 'pcm16'},
        stream: true,
        messages: [
          {
            role: 'system',
            content: direction(v.say, language),
          },
          {role: 'user', content: `Read this line: "${text}"`},
        ],
      },
      110000,
    ),
  );
}

export async function voice(film, {redo} = {}) {
  if (!film.lines.length) stop('script.txt is empty.');
  const money = wallet(film),
    dir = film.at('work/voice');
  fs.mkdirSync(dir, {recursive: true});
  const bad = [];
  await pool(
    film.lines.map((_, i) => i),
    5,
    async (i) => {
      const text = film.lines[i],
        out = path.join(dir, two(i) + '.pcm'),
        said = path.join(dir, two(i) + '.txt');
      if (fs.existsSync(path.join(dir, two(i) + '.wav'))) return console.log(i, 'your own recording');
      const tag = JSON.stringify(film.conf.voice) + '\n' + text;
      if (made(out) && made(said) && fs.readFileSync(said, 'utf8') === tag && redo !== String(i)) return;
      for (let n = 1; n <= 3; n++) {
        if (!money.hold(0.03, 'line ' + i)) return bad.push(i);
        let cost = 0;
        try {
          const r = await take(film.conf.voice, text, film.conf.language);
          cost = r.cost;
          const right = plain(r.transcript) === plain(text);
          if (right || n === 3) {
            fs.writeFileSync(out, r.data);
            fs.writeFileSync(said, tag);
            if (!right) bad.push(i);
            return console.log(i, (r.data.length / 48000).toFixed(1) + ' s', right ? '' : 'CHECK: it said: ' + r.transcript);
          }
        } catch (e) {
          if (n === 3) {
            console.log(i, e.message);
            bad.push(i);
          }
        } finally {
          money.pay(0.03, 'voice: line ' + i, cost);
        }
      }
    },
  );
  console.log(`Spent on this film so far: $${money.total().toFixed(2)}`);
  if (bad.length) stop('Listen to these lines and record them again with --redo <line>: ' + bad.join(', '));
}

/** the same line in every voice, so you can choose: work/voices/<name>.mp3 */
export async function audition(film, text) {
  const money = wallet(film),
    dir = film.at('work/voices');
  fs.mkdirSync(dir, {recursive: true});
  text ||= film.lines[0] || stop('Write the first line of script.txt first.');
  await pool(Object.keys(VOICES), 6, async (name) => {
    if (!money.hold(0.03, name)) return;
    let cost = 0;
    try {
      const r = await take(name, text, film.conf.language);
      cost = r.cost;
      spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', '-', '-b:a', '96k', path.join(dir, name + '.mp3')], {
        input: r.data,
      });
      console.log(`✓ work/voices/${name}.mp3`, plain(r.transcript) === plain(text) ? '' : '(it changed the words: ' + r.transcript + ')');
    } catch (e) {
      console.log('✗', name, e.message);
    } finally {
      money.pay(0.03, 'voice test: ' + name, cost);
    }
  });
  console.log('Pick one and put its name in film.json as "voice".');
}
