// Makes the picture sheets listed in pictures.json. Never more than three sheets per film.
import fs from 'node:fs';
import path from 'node:path';
import {made, ROOT, read, stop, wallet, models, openrouter} from './lib.mjs';

const STYLE =
  'Bold flat geometric motion-graphics illustration for a smart science explainer: big simple rounded shapes, crisp hard-edged light and shadow shapes with smooth gradients inside them, NO outlines and NO black contour lines anywhere, very little detail. Not clip art, not realistic, no texture. ';
// "look": "rich" in pictures.json: painted places with depth and detail, for scenes the camera travels through
const RICH =
  'Premium 2D animated-feature background painting for a science film: clean stylised shapes with NO outlines, but richly detailed and deep: a clear foreground, middle ground and far background, atmospheric haze between them, dramatic cinematic light with glowing highlights and coloured bounce light, soft volumetric rays, many small thoughtful details everywhere to discover. Never plain, never empty, never clip art, not photographic. ';
// "look": "bright" in pictures.json: the same care, in daylight. Use it for most films
const BRIGHT =
  'Premium 2D animated-feature background painting for a cheerful science film: clean stylised shapes with NO outlines, richly detailed and deep, with a clear foreground, middle ground and far background. HIGH-KEY, BRIGHT AND SUNLIT: generous morning or midday daylight, light walls and pale floors, big blue skies, fresh saturated cheerful colours, soft light-coloured shadows, airy and open. Elegant, contemporary, well-kept, upper-middle-class taste wherever people live, study or shop: designer furniture, large windows, healthy plants, beautiful materials. Many small thoughtful details to discover. NEVER dark, gloomy, brown, dusty, shabby, foggy or night-time; no vignette; never plain, never clip art, not photographic. ';
// the cast of a bright film, unless "about" says otherwise
const CAST =
  ' Unless described otherwise, everybody is Indian, well groomed, good-looking and at ease, in clean, stylish, contemporary clothes that fit well. Somebody who appears more than once is identical every time: the same face, hair, height, clothes and shoes. ';
const KEYS = {green: ['pure green #00FF00', 'green'], magenta: ['pure magenta #FF00FF', 'magenta, pink or purple']};
const flat = (k) =>
  ` Background: one perfectly flat, uniform, ${KEYS[k][0]} everywhere, including the gaps between arms and body and between legs. No shadows, glow, floor or reflections on the background. Nothing in the picture itself is ${KEYS[k][1]}. Every item is complete, sharp-edged, and separated from its neighbours and from the picture edge by a wide empty gap. No text, no letters, no dividing lines.`;
const BLANK = ' IMPORTANT: every face is completely blank smooth skin: no eyes, no eyebrows, no nose, no mouth.';
const SPOT = {'2x2': ['TOP LEFT', 'TOP RIGHT', 'BOTTOM LEFT', 'BOTTOM RIGHT'], '2x1': ['LEFT', 'RIGHT']};

export function prompt(p, s) {
  const look = s.look || (s.kind === 'places' && p.look),
    style = ({rich: RICH, bright: BRIGHT}[look] || STYLE) + (p.palette ? `Palette: ${p.palette}. ` : '');
  const n = s.items.length,
    list = s.items.map((x, i) => `${i + 1}: ${x.draw}`).join('; ') + '.';
  if (s.kind === 'people')
    return (
      `${style}A character sheet of exactly ${n} separate full-body figures side by side in ${s.rows > 1 ? s.rows + ' rows' : 'one row'}, all drawn at the same scale. ${s.about || ''}${p.look === 'bright' ? CAST : ''} ${list}${BLANK}${flat(s.key || 'green')}` +
      (s.refs?.length ? " Match the reference picture's drawing style exactly. Do not copy its people." : '')
    );
  if (s.kind === 'props')
    return `${style}A sheet of exactly ${n} separate objects arranged in ${s.rows || 1} row${s.rows > 1 ? 's' : ''}, about the same size, with no faces. ${s.about || ''} From left to right${s.rows > 1 ? ', top row first' : ''}: ${list}${flat(s.key || 'green')}`;
  const g = s.grid || '2x2',
    spots = SPOT[g] || stop(`Grid "${g}" is not known: use 2x2 or 2x1.`);
  return (
    `${style}One picture divided into an exact grid of ${n} separate widescreen scenes of equal size, separated by thin straight pure black lines. Each scene fills its own part completely. No people, no animals, no text, no letters, no labels anywhere. ${s.about || ''} ` +
    s.items.map((x, i) => `${spots[i]}: ${x.draw}.`).join(' ')
  );
}

export function plan(film) {
  const f = film.at('pictures.json');
  if (!fs.existsSync(f)) stop('pictures.json is missing.');
  const p = read(f);
  if (p.sheets.length > 3)
    stop(
      `This film asks for ${p.sheets.length} picture sheets. The rule is three at most: put more items on one sheet, or draw simple things in code.`,
    );
  const names = p.sheets.flatMap((s) => s.items.map((x) => x.name));
  const twice = names.filter((n, i) => names.indexOf(n) !== i);
  if (twice.length) stop('Two pictures share a name: ' + twice.join(', '));
  for (const s of p.sheets) {
    if (!['people', 'props', 'places'].includes(s.kind)) stop(`Sheet "${s.name}": kind must be people, props or places.`);
    if (s.kind === 'places' && s.items.length !== {'2x2': 4, '2x1': 2}[s.grid || '2x2'])
      stop(`Sheet "${s.name}": a ${s.grid || '2x2'} grid needs exactly ${{'2x2': 4, '2x1': 2}[s.grid || '2x2']} places.`);
  }
  return p;
}

export async function pictures(film, {dry, redo} = {}) {
  const p = plan(film),
    money = wallet(film),
    raw = film.at('work/sheets');
  if (dry) {
    for (const s of p.sheets) console.log(`--- ${s.name} (${s.kind}, ${s.items.length} items)\n${prompt(p, s)}\n`);
    return console.log(`${p.sheets.length} sheet(s). Nothing was sent or spent.`);
  }
  fs.mkdirSync(raw, {recursive: true});
  // on a slow connection ONE_AT_A_TIME=1 asks for one sheet after the other: a big answer that is cut off is lost
  const buy = async (list, f) => {
    if (!process.env.ONE_AT_A_TIME) return Promise.all(list.map(f));
    for (const s of list) await f(s);
  };
  await buy(p.sheets, async (s) => {
      const out = path.join(raw, s.name + '.png');
      if (made(out) && redo !== s.name) return console.log(`✓ ${s.name}: already made (add --redo ${s.name} to make it again)`);
      const size = s.size || (s.kind === 'places' ? '4K' : '2K'),
        hold = size === '4K' ? 0.2 : 0.15; // a sheet costs 0.13 to 0.17
      if (!money.hold(hold, s.name)) return;
      let cost = 0;
      try {
        const refs = (s.refs || []).map((r) => {
          const f = [film.at(r), path.join(ROOT, r)].find(fs.existsSync) || stop('Reference picture not found: ' + r);
          return {
            type: 'image_url',
            image_url: {url: `data:image/${path.extname(f).slice(1).replace('jpg', 'jpeg')};base64,` + fs.readFileSync(f).toString('base64')},
          };
        });
        const r = await openrouter({
          model: models.picture,
          modalities: ['image', 'text'],
          image_config: {aspect_ratio: '16:9', image_size: size},
          messages: [{role: 'user', content: [{type: 'text', text: prompt(p, s)}, ...refs]}],
        }, process.env.ONE_AT_A_TIME ? 1500000 : undefined);
        const d = await r.json();
        // some answers leave the price out or say 0: then it is worked out from the size of the answer
        const u = d.usage || {};
        cost = u.cost || (u.completion_tokens || (size === '4K' ? 4500 : 2200)) * 3e-5 + (u.prompt_tokens || 1000) * 1.5e-6;
        const url = d.choices?.[0]?.message?.images?.[0]?.image_url?.url;
        if (!url)
          return console.log(
            `✗ ${s.name}: no picture came back.`,
            JSON.stringify(d.error || d.choices?.[0]?.message?.content || r.status).slice(0, 300),
          );
        fs.writeFileSync(out, Buffer.from(url.slice(url.indexOf(',') + 1), 'base64'));
        console.log(`✓ ${s.name}: work/sheets/${s.name}.png  $${cost.toFixed(3)}`);
      } catch (e) {
        console.log(`✗ ${s.name}: ${e.message}`);
      } finally {
        money.pay(hold, 'pictures: ' + s.name, cost);
      }
  });
  console.log(`Spent on this film so far: $${money.total().toFixed(2)}`);
}
