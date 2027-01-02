// Judges script.txt the way a tired student would, before any money is spent.
// ✗ blocks. ? is a question to think about: the checker counts words and seconds, it cannot tell a good story or a good joke.
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, allChapters, estimate, read} from './lib.mjs';
import {brief, facts as factRows, sections} from './brief.mjs';

const STALE = [
  /in this (video|lesson|film)/i,
  /let'?s (dive|jump|get started|explore)/i,
  /have you ever wondered/i,
  /did you know/i,
  /welcome (back|to)/i,
  /today we('ll| will| are)/i,
  /buckle up/i,
  /mind-?blowing/i,
  /in conclusion/i,
  /don'?t forget to (like|subscribe)/i,
  /fascinating/i,
  /delve/i,
  /क्या (आप|तुम) जानते/,
  /(नमस्ते|नमस्कार),? (बच्चो|दोस्तो)/,
  /आज हम .{0,40}(सीखेंगे|जानेंगे|पढ़ेंगे)/,
];
const COMMON = new Set(
  'about after again also around because before being between comes could does doing down every first from gets goes have into itself just keep keeps like makes many more most much never next only other over same should some than that their them then there these they this those through time under until very want water what when where which while will with without work would your'.split(
    ' ',
  ),
);
// a sentence that turns the story: a question, or one that starts by going against what was just said
const TURN = /\?|^["“‘']?(but|so|then|until|yet|except|however|instead|suddenly|wait|unless|still|only|now|not|no|wrong|nope|almost|worse|one problem)\b/i;
const HINDI_TURN = /^["“‘']?(लेकिन|मगर|पर|तो|फिर|तभी|अचानक|अब|नहीं)(?=[\s,।])/;
const NUMBER = /\d|\b(hundred|thousand|million|billion|lakh|crore|per ?cent|percent)s?\b|(सौ|हज़ार|हजार|लाख|करोड़|प्रतिशत)/i;
const LANGUAGE = /^(english|hindi|sanskrit|urdu|creative writing)/i;
// what a class can follow by ear: the middle sentence, and the syllables that make a word hard
const AGE = [
  {upTo: 8, sentence: 16, syllables: 5},
  {upTo: 12, sentence: 20, syllables: 9},
];
export const MAX_SECONDS = 270;
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/** roughly right for English, which is all it is used for */
export const syllables = (w) => {
  const x = w.toLowerCase().replace(/[^a-z]/g, '').replace(/(?:[^laeiouy]es|[^aeiouytd]ed|[^laeiouy]e)$/, (m) => m[0]);
  return (x.match(/[aeiouy]+/g) || []).length || 1;
};

export function checkScript(film) {
  const L = film.lines,
    bad = [],
    tip = [];
  if (!L.length) return {bad: ['script.txt is empty.'], tip, facts: {}};
  const text = L.join(' '),
    count = (s) => s.split(/\s+/).filter(Boolean).length,
    split = (l) => l.split(/(?<=[.!?।॥])\s+/);
  const S = L.flatMap(split),
    n = S.map(count),
    sorted = [...n].sort((a, b) => a - b),
    share = (f) => Math.round((100 * n.filter(f).length) / n.length);
  const wordsOf = (s) => (s.toLowerCase().match(/[\p{L}\p{M}]{4,}/gu) || []).filter((w) => !COMMON.has(w));
  const lang = film.conf.language || 'en',
    english = lang === 'en';
  const ch = film.conf.chapter && allChapters().find((c) => c.id === film.conf.chapter),
    age = AGE.find((a) => (ch?.class ?? 8) <= a.upTo);
  const sheets = fs.existsSync(film.at('pictures.json')) ? read(film.at('pictures.json')).sheets.length : 0;
  // a film made of the shared Class 1 pictures and music buys neither
  const e = estimate(film, sheets || (film.conf.music?.shared ? 0 : undefined));

  // --- things that are simply wrong
  L.forEach((l, i) => {
    if (count(l) > 48) bad.push(`Line ${i} has ${count(l)} words. One line is one scene: split it (48 at most).`);
  });
  STALE.forEach((r) => {
    const m = text.match(r);
    if (m) bad.push(`Remove the stock phrase "${m[0]}".`);
  });
  if (e.seconds > MAX_SECONDS) bad.push(`The film would be ${clock(e.seconds)} long. Four minutes is the limit (about 600 words): cut, or make two films.`);
  if (film.conf.chapter && !ch) bad.push(`film.json says chapter "${film.conf.chapter}", which is not in the syllabus.`);
  const want = film.conf.mustSay || [],
    concepts = film.conf.concepts || [],
    low = text.toLowerCase();
  want.forEach((w) => {
    if (!low.includes(w.toLowerCase())) bad.push(`The script never says "${w}" (listed under "mustSay" in film.json).`);
  });
  if (!want.length) tip.push('"mustSay" in film.json is empty. List the exam words this film has to teach.');
  if (concepts.length > 4) bad.push(`film.json lists ${concepts.length} concepts. Four is the most one story can carry: the rest is another film.`);

  // --- length, concepts and money
  if (e.seconds > 150 && concepts.length < 2)
    tip.push('More than two and a half minutes, and film.json lists fewer than two "concepts". A long film needs 2 to 4 linked ideas; one idea is a short film.');
  const finished = fs.existsSync(film.at('data/timing.json')) && read(film.at('data/timing.json')).audio;
  if (!finished && e.total > (film.conf.budget ?? 1) + 0.05)
    tip.push(`It will cost about $${e.total.toFixed(2)}, more than its "budget" of $${film.conf.budget ?? 1}. Ask the person who pays before raising it in film.json.`);

  // --- the story, as far as it can be counted
  const at = [];
  L.forEach((l, i) => {
    let w = 0;
    const all = count(l),
      a = e.starts[i],
      b = e.starts[i + 1] ?? e.seconds - (film.conf.ending ?? 5.5);
    split(l).forEach((s) => {
      at.push({s, line: i, t: a + ((b - a) * w) / all});
      w += count(s);
    });
  });
  const hook = (n[0] / (e.words / (e.seconds - 0.5 - (film.conf.ending ?? 5.5)))) || 0;
  if (n[0] > 14) tip.push(`The first sentence has ${n[0]} words and is still going when five seconds are over. Open with something short that cannot be ignored.`);
  if (count(L[0]) > 40) tip.push('The opening line is long. The first sentence has to stop a student on its own.');
  const q = S.findIndex((s) => s.includes('?'));
  if (q < 0 || q > 8) tip.push('No question in the first eight sentences. Plant the mystery early, answer it late.');
  const turns = [{t: 0, line: 0}, ...at.filter((x) => TURN.test(x.s) || HINDI_TURN.test(x.s)), {t: at.at(-1).t, line: L.length - 1}];
  let flat = {len: 0};
  turns.slice(1).forEach((x, i) => {
    if (x.t - turns[i].t > flat.len) flat = {len: x.t - turns[i].t, from: turns[i].line, to: x.line};
  });
  if (flat.len > 32)
    tip.push(`Nothing turns for about ${Math.round(flat.len)} seconds (lines ${flat.from} to ${flat.to}): no question, no "but", no "so". Something should go wrong or change every 20 to 30 seconds.`);
  const andThen = (text.match(/\band then\b/gi) || []).length;
  if (andThen > 2) tip.push(`"and then" ${andThen} times. A story moves by "but" and "so".`);
  const opening = new Set(wordsOf(L.slice(0, Math.min(3, L.length)).join(' ')));
  if (L.length > 5 && !wordsOf(L.at(-1)).some((w) => opening.has(w)))
    tip.push('The last line shares no word with the opening. The best endings return to the first image.');

  // --- words for the age
  let hard = [];
  if (english) {
    if (!/\b(you|your)\b/i.test(text)) tip.push('The script never says "you". Put the student inside it.');
    if (share((x) => x <= 6) < 5) tip.push('No short sentences. A few of six words or fewer make the jokes land.');
    if (share((x) => x >= 25) > 25) tip.push('Many sentences are longer than 25 words.');
    if (sorted[sorted.length >> 1] > age.sentence) tip.push(`The middle sentence has ${sorted[sorted.length >> 1]} words. For Class ${ch?.class ?? 8} aim for ${age.sentence} or fewer.`);
    const taught = wordsOf([...want, film.conf.title, film.conf.topic || '', ch?.title || ''].join(' ')),
      names = new Set(S.flatMap((s) => s.split(/\s+/).slice(1)).filter((w) => /^[A-Z]/.test(w)).flatMap(wordsOf));
    hard = [...new Set(wordsOf(text))].filter((w) => syllables(w) >= age.syllables && !names.has(w) && !taught.some((x) => x.slice(0, 6) === w.slice(0, 6)));
    if (hard.length > 3) tip.push(`Long words that are not exam words: ${hard.slice(0, 10).join(', ')}. Is there a simpler one that Class ${ch?.class ?? 8} uses at home?`);
  }

  // --- subjects made of other people's words
  if (ch && LANGUAGE.test(ch.book.subject))
    for (const m of text.matchAll(/["“]([^"“”]+)["”]/g))
      if (count(m[1]) > 8) tip.push(`A quotation of ${count(m[1])} words: "${m[1].slice(0, 50)}...". Lines from the textbook's poems and stories are never read out or shown. Write your own example.`);
  if (!english) tip.push(`"language": "${lang}". No finished film has been made with this kit in any language but English: read "Hindi and Sanskrit" in docs/VOICES.md first.`);

  // --- the brief
  const B = brief(film);
  if (Object.keys(B).length) {
    const starter = sections(fs.readFileSync(path.join(ROOT, 'films/_starter/brief.md'), 'utf8'));
    const empty = Object.keys(starter).filter((k) => k in B && !starter[k].includes('{{') && !k.includes('facts') && B[k] === starter[k]);
    if (empty.length) tip.push('Not filled in yet in brief.md: ' + empty.join(', ') + '.');
    const rows = factRows(B),
      numbers = S.filter((s) => NUMBER.test(s)).length;
    if (!rows.length) tip.push('brief.md has no checked facts. Every claim in the script needs a row in the table, with the place it was checked.');
    else if (rows.some((r) => !r[1])) tip.push(`${rows.filter((r) => !r[1]).length} fact(s) in brief.md have no source.`);
    else if (numbers > rows.length) tip.push(`${numbers} sentences contain numbers, but brief.md checks only ${rows.length} facts.`);
  }
  return {
    bad,
    tip,
    facts: {
      lines: L.length,
      words: e.words,
      length: `about ${clock(e.seconds)}`,
      'first sentence': `${hook.toFixed(0)} s`,
      'longest stretch without a turn': `${Math.round(flat.len)} s`,
      'middle sentence': sorted[sorted.length >> 1] + ' words',
      'short sentences': share((x) => x <= 6) + '%',
      cost: `about $${e.total.toFixed(2)} (${Object.entries(e.cost)
        .map(([k, v]) => `${k} ${v.toFixed(2)}`)
        .join(', ')})`,
      chapter: ch ? `Class ${ch.class} ${ch.book.subject}: ${ch.title}` : '-',
    },
  };
}
