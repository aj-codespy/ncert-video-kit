// Finished films that were filed in a video library. Whoever files one, from any computer, is counted in the tracker.
// It needs three settings, in .env or as secrets on GitHub: LIBRARY_API, LIBRARY_USER, LIBRARY_PASSWORD.
// It only reads, and it never prints an address, a name or a link: the log of a public repository is public.
import {allChapters} from './lib.mjs';
import {slug} from './card.mjs';
import {all, films} from './track.mjs';

export const connected = () => ['LIBRARY_API', 'LIBRARY_USER', 'LIBRARY_PASSWORD'].every((k) => process.env[k]);

/** everything in the library, as its search list has it */
export async function shelf(ask = fetch) {
  const api = process.env.LIBRARY_API.trim().replace(/\/+$/, '');
  if (!/^https:\/\/|^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(api)) throw new Error('LIBRARY_API must start with https://');
  const call = async (what, url, o) => {
    let r;
    for (let i = 0; i < 3 && !r; i++) {
      r = await ask(url, {...o, signal: AbortSignal.timeout(30000)}).catch(() => null);
      if (r?.status >= 500) r = null;
      if (!r) await new Promise((k) => setTimeout(k, 2000 * i));
    }
    if (!r) throw new Error(`The library did not answer (${what}).`);
    if (!r.ok) throw new Error(`The library said no (${what}, ${r.status}).`);
    return r.status === 204 ? {} : r.json();
  };
  const post = (body, token) => ({method: 'POST', headers: {'content-type': 'application/json', ...(token && {authorization: `Bearer ${token}`})}, body: JSON.stringify(body)});
  const me = await call('sign in', api + '/auth/sign-in', post({username: process.env.LIBRARY_USER.trim(), password: process.env.LIBRARY_PASSWORD}));
  try {
    const {searchUrl} = await call('list', api + '/index', {headers: {authorization: `Bearer ${me.accessToken}`}});
    return searchUrl ? (await call('list', searchUrl, {})).docs : [];
  } finally {
    await call('sign out', api + '/auth/sign-out', post({refreshToken: me.refreshToken}, me.accessToken)).catch(() => {});
  }
}

const LITTLE = new Set('a an and are as at be but by can do does for from has have how i if in is it its make more no not of on one or so than that the their them then there they this to two up was what when where which who why will with you your film student after explain tell different chapter class ncert story'.split(' '));
const words = (s) => new Set(slug(s).split('-').filter((w) => w.length > 2 && !LITTLE.has(w)).map((w) => w.replace(/(ies|es|s|ing|ed)$/, '')));

/** the library's films as rows for `track --refresh`: [{film, title, chapterId, topic, length, video}] */
export function rows(docs) {
  const chapters = allChapters(),
    plan = all(),
    F = films(),
    out = [];
  for (const d of docs) {
    if (d.type !== 'video' || !d.tags?.includes('ncert')) continue;
    const text = d.synopsis || d.body || '',
      head = text.match(/^NCERT Class (\d+) (.+?) · (.+?) · Chapter (\d+): (.+?)\. /),
      id = d.tags.find((t) => plan.some((v) => v.id === t)),
      cls = +(head?.[1] || d.tags.map((t) => t.match(/^class-(\d+)$/)?.[1]).find(Boolean) || 0),
      n = +(head?.[4] || d.tags.map((t) => t.match(/^chapter-(\d+)$/)?.[1]).find(Boolean) || 0);
    // the chapter: by the planned video's id, or by class, number and name. Names decide when two books share a number
    let ch = id && plan.find((v) => v.id === id).ch;
    if (!ch) {
      const could = chapters.filter((c) => c.class === cls && c.n === n && (head ? slug(c.book.subject) === slug(head[2]) : d.tags.includes(slug(c.book.subject))));
      const named = could.filter((c) => (head ? slug(c.title) === slug(head[5]) : d.tags.includes(slug(c.title))));
      ch = named.length === 1 ? named[0] : could.length === 1 ? could[0] : null;
    }
    if (!ch) continue;
    const known = Object.entries(F).find(([, f]) => f.chapter === ch.id && slug(f.title) === slug(d.title)),
      topic = text.match(/ Topic: (.+?)\. (?=Concept: )/)?.[1] || '';
    const row = {film: known?.[0] || slug(d.title).slice(0, 60).replace(/-$/, ''), title: d.title, chapterId: ch.id, topic, length: d.durationSec ? `${Math.floor(d.durationSec / 60)}:${String(Math.round(d.durationSec) % 60).padStart(2, '0')}` : ''};
    out.push(known ? row : {...row, video: id || closest(plan.filter((v) => v.ch.id === ch.id), `${d.title} ${topic} ${text.match(/Concept: (.+?)\. (?=Common mistake|Story)/)?.[1] || ''} ${text.match(/Common mistake it fixes: (.+?) (?=Story: )/)?.[1] || ''} ${d.tags.join(' ')}`)});
  }
  return out;
}

/** the planned video of this chapter that teaches the same thing, or nothing when none is clearly nearer than the others */
export function closest(vs, text) {
  const w = words(text),
    of = vs.map((v) => words(`${v.title} ${v.concepts.map((c) => `${c.name} ${c.learn} ${c.mistake || ''} ${c.keywords.join(' ')}`).join(' ')}`)),
    score = of.map((x) => [...x].filter((k) => w.has(k)).reduce((a, k) => a + 1 / of.filter((y) => y.has(k)).length, 0) / Math.sqrt(x.size)),
    top = Math.max(...score),
    i = score.indexOf(top);
  const second = Math.max(0, ...score.filter((_, k) => k !== i));
  return top > 0.5 && top > second * 1.25 ? vs[i].id : undefined;
}
