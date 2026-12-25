// Judges script.txt the way a tired student would, before any money is spent.
import {allChapters} from './lib.mjs';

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
];
const COMMON = new Set(
  'about after again also around because before being between comes could does doing down every first from gets goes have into itself just keep keeps like makes many more most much never next only other over same should some than that their them then there these they this those through time under until very want water what when where which while will with without work would your'.split(
    ' ',
  ),
);

export function checkScript(film) {
  const L = film.lines,
    bad = [],
    tip = [];
  if (!L.length) return {bad: ['script.txt is empty.'], tip, facts: {}};
  const text = L.join(' ');
  const S = L.flatMap((l) => l.split(/(?<=[.!?])\s+/));
  const count = (s) => s.split(/\s+/).filter(Boolean).length;
  const n = S.map(count),
    words = count(text),
    sorted = [...n].sort((a, b) => a - b);
  const minutes = words / 152,
    share = (f) => Math.round((100 * n.filter(f).length) / n.length);
  const wordsOf = (s) => (s.toLowerCase().match(/[\p{L}\p{M}]{4,}/gu) || []).filter((w) => !COMMON.has(w));
  const english = (film.conf.language || 'en') === 'en';

  L.forEach((l, i) => {
    if (count(l) > 48) bad.push(`Line ${i} has ${count(l)} words. One line is one scene: split it (48 at most).`);
  });
  STALE.forEach((r) => {
    const m = text.match(r);
    if (m) bad.push(`Remove the stock phrase "${m[0]}".`);
  });
  if (minutes > 4.5) bad.push(`${minutes.toFixed(1)} minutes is too long for one idea. Aim for 1.5 to 4.`);
  if (count(L[0]) > 40) tip.push('The opening line is long. The first sentence has to stop a student on its own.');
  const q = S.findIndex((s) => s.includes('?'));
  if (q < 0 || q > 8) tip.push('No question in the first eight sentences. Plant the mystery early, answer it late.');
  const opening = new Set(wordsOf(L.slice(0, Math.min(3, L.length)).join(' ')));
  if (L.length > 5 && !wordsOf(L.at(-1)).some((w) => opening.has(w)))
    tip.push('The last line shares no word with the opening. The best endings return to the first image.');
  if (english) {
    if (!/\b(you|your)\b/i.test(text)) tip.push('The script never says "you". Put the student inside it.');
    if (share((x) => x <= 6) < 5) tip.push('No short sentences. A few of six words or fewer make the jokes land.');
    if (share((x) => x >= 25) > 25) tip.push('Many sentences are longer than 25 words.');
  }
  const ch = film.conf.chapter && allChapters().find((c) => c.id === film.conf.chapter);
  if (film.conf.chapter && !ch) bad.push(`film.json says chapter "${film.conf.chapter}", which is not in the syllabus.`);
  const want = film.conf.mustSay || [];
  const low = text.toLowerCase();
  want.forEach((w) => {
    if (!low.includes(w.toLowerCase())) bad.push(`The script never says "${w}" (listed under "mustSay" in film.json).`);
  });
  if (!want.length) tip.push('"mustSay" in film.json is empty. List the exam words this film has to teach.');
  return {
    bad,
    tip,
    facts: {
      lines: L.length,
      words,
      minutes: +minutes.toFixed(1),
      'middle sentence': sorted[sorted.length >> 1] + ' words',
      'short sentences': share((x) => x <= 6) + '%',
      chapter: ch ? `Class ${ch.class} ${ch.book.subject}: ${ch.title}` : '-',
    },
  };
}
