// The library card of a film: everything somebody needs to file it and find it again. Free, reads only this folder.
import fs from 'node:fs';
import {allChapters, read, stop} from './lib.mjs';
import {brief, part} from './brief.mjs';
import {planned, tags} from './track.mjs';

export const slug = (s) =>
  s
    .toLowerCase()
    .normalize('NFC')
    .replace(/[’']/g, '')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');
const first = (s) =>
  s
    .replace(/^>\s*/gm, '')
    .split(/\n\s*\n/)[0]
    .replace(/\s+/g, ' ')
    .replace(/[*`]/g, '')
    .trim();
const capital = (s) => s && s[0].toUpperCase() + s.slice(1);
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

/** one bucket for each class and subject, e.g. ncert-class-8-science */
export const bucket = (cls, subject) => `ncert-class-${cls}-${slug(subject)}`;

export function card(film) {
  const c = allChapters().find((x) => x.id === film.conf.chapter) || stop(`film.json says chapter "${film.conf.chapter}", which is not in the syllabus.`);
  const b = brief(film),
    T = fs.existsSync(film.at('data/timing.json')) ? read(film.at('data/timing.json')) : null;
  const concept = capital(first(part(b, 'the one idea', 'one idea', 'the idea') || b.idea || '').replace(/^after this film,? (a|the) student can\s*(explain\b)?\s*:?\s*/i, '')).replace(/^\.+$/, '');
  const mistake = capital(first(part(b, 'wrong idea', 'common mistake')).replace(/^what most students believe before watching:?\s*/i, ''));
  const d = {
    title: film.conf.title,
    class: c.class,
    subject: c.book.subject,
    book: c.book.title,
    chapter: c.title,
    topic: film.conf.topic || '',
    concept,
    concepts: film.conf.concepts || [],
    mistake,
    tags: [],
    bucket: bucket(c.class, c.book.subject),
    language: film.conf.language || 'en',
    length: T && !T.draft ? clock(T.length) : '',
    chapterId: c.id,
    videoId: planned(film.name, c.id)?.id || '',
    film: film.name,
  };
  const v = planned(film.name, c.id);
  // a library takes about 20 tags: the film's own exam words come before the long list of search words
  d.tags = tags(c, [d.topic, ...(film.conf.tags || []), ...(film.conf.mustSay || []), ...(v ? v.concepts.flatMap((x) => x.keywords) : [])].filter(Boolean), [`language-${d.language}`, ...(v ? [v.id] : [])]);
  const missing = [
    !d.topic && 'topic: add "topic" to film.json, spelled as in `show ' + c.id + '`',
    !d.concept && 'concept: fill in "The one idea" in brief.md',
    !d.mistake && d.class > 2 && 'common mistake: fill in "The wrong idea it fixes" in brief.md',
    !d.length && 'length: the words are not timed yet',
  ].filter(Boolean);
  return {card: d, missing};
}

export const asText = (d) =>
  [
    ['Title', d.title],
    ['Class', d.class],
    ['Subject', d.subject],
    ['Book', d.book],
    ['Chapter', `${d.chapter} (${d.chapterId})`],
    ['Topic', d.topic],
    ['Concept', d.concept],
    ...(d.concepts.length ? [['Steps', d.concepts.join(' > ')]] : []),
    ['Mistake fixed', d.mistake],
    ['Length', d.length],
    ['Plan', d.videoId],
    ['Tags', d.tags.join(', ')],
    ['Bucket', d.bucket],
  ]
    .map(([k, v]) => `${(k + ':').padEnd(15)}${v || (k === 'Plan' ? '(run: npm run film -- track --refresh)' : '(missing)')}`)
    .join('\n');
