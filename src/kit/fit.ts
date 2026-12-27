// Runs in the browser, for `npm run film -- fit`: where every word and every head is on the screen at this moment.
export type Box = [number, number, number, number]; // left, top, right, bottom, in pixels of a 1920x1080 screen
const box = (el: Element): Box => {
  const r = el.getBoundingClientRect();
  return [r.left, r.top, r.right, r.bottom];
};
const join = (a: Box, b: Box): Box => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
const seen = (el: Element, root: Element) => {
  let o = 1;
  for (let e: Element | null = el; e && e !== root; e = e.parentElement) {
    if (/^(defs|clipPath|mask|pattern|symbol)$/.test(e.tagName)) return 0;
    o *= +getComputedStyle(e).opacity;
  }
  return o;
};
const clipped = (el: Element, root: Element) => {
  for (let e: Element | null = el; e && e !== root; e = e.parentElement) if (e.getAttribute('clip-path') || e.getAttribute('mask') || getComputedStyle(e).clipPath !== 'none') return true;
  return false;
};
const zoom = (el: SVGGraphicsElement) => {
  const m = el.getScreenCTM();
  return m ? Math.hypot(m.c, m.d) : 1;
};
/** the head of a cut-out person: the middle of what is painted in the top part of the picture */
const heads: Record<string, [number, number] | null> = {};
const head = async (im: SVGImageElement) => {
  const src = im.href.baseVal;
  if (heads[src] !== undefined) return heads[src];
  const p = new Image();
  p.src = src;
  await p.decode();
  const w = 200,
    h = Math.round((200 * p.naturalHeight) / p.naturalWidth),
    c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d')!;
  x.drawImage(p, 0, 0, w, h);
  const n = Array(w).fill(0),
    d = x.getImageData(0, 0, w, Math.ceil(h * 0.16)).data;
  for (let i = 3; i < d.length; i += 4) if (d[i] > 128) n[((i - 3) / 4) % w]++;
  const all = n.reduce((a, b) => a + b, 0);
  let s = 0,
    m = 0;
  while (m < w && (s += n[m]) < all / 2) m++;
  return (heads[src] = all ? [m / w, h / w] : null);
};
const inside = (b: Box, x: number, y: number) => x > b[0] && x < b[2] && y > b[1] && y < b[3];

/** how much of a word is hidden by something painted after it: 0, a third, two thirds or 1 */
const hidden = (els: Element[], b: Box, root: Element) =>
  [0.2, 0.5, 0.8].filter((k) => {
    for (const q of document.elementsFromPoint(b[0] + (b[2] - b[0]) * k, (b[1] + b[3]) / 2)) {
      if (els.includes(q)) return false;
      if (!q.matches('rect,path,circle,ellipse,polygon') || !els.every((e) => e.compareDocumentPosition(q) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
      const c = getComputedStyle(q);
      if (c.fill !== 'none' && !/, 0(\.\d+)?\)$/.test(c.fill) && +c.fillOpacity > 0.8 && seen(q, root) > 0.85 && !/vig/.test(c.fill)) return true;
    }
    return false;
  }).length / 3;

/** the card, sign or bubble a word is written on: the nearest shape painted before it, around its middle */
const card = (el: Element, b: Box, root: Element): Box | null => {
  const x = (b[0] + b[2]) / 2,
    y = (b[1] + b[3]) / 2;
  for (let e: Element | null = el, up = 0; e && e !== root && up < 4; e = e.parentElement, up++)
    for (let s = e.previousElementSibling; s; s = s.previousElementSibling) {
      const shapes = (s.matches('rect,path,circle,ellipse,polygon') ? [s] : s.tagName === 'g' ? Array.from(s.querySelectorAll('rect,path,circle,ellipse,polygon')).slice(-12).reverse() : []) as SVGGraphicsElement[];
      for (const q of shapes) {
        const f = getComputedStyle(q).fill,
          k = box(q);
        if (f === 'none' || /, 0\)$/.test(f) || !inside(k, x, y) || k[3] - k[1] < (b[3] - b[1]) * 0.6 || k[2] - k[0] > 1500 || k[2] - k[0] < (b[2] - b[0]) * 0.4) continue;
        return k;
      }
    }
  return null;
};

export const measure = async (root: SVGSVGElement) => {
  const words: any[] = [];
  const done = new Set<Element>();
  for (const el of Array.from(root.querySelectorAll('text'))) {
    const say = (el.textContent || '').trim();
    if (!say || done.has(el)) continue;
    const o = seen(el, root);
    if (o < 0.6) continue;
    let b = box(el),
      text = say,
      top: Element = el,
      parts: Element[] = [el];
    const g = el.parentElement?.parentElement; // Pop: every word is a <text> in its own <g>
    if (g && el.parentElement!.childElementCount === 1 && Array.from(g.children).every((q) => q.tagName === 'g' && q.childElementCount === 1 && q.firstElementChild!.tagName === 'text')) {
      const all = Array.from(g.children).map((q) => q.firstElementChild!);
      all.forEach((q) => done.add(q));
      text = all.map((q) => q.textContent).join(' ');
      b = all.map(box).reduce(join);
      top = g;
      parts = all;
    }
    const s = parseFloat(getComputedStyle(el).fontSize) * zoom(el);
    b = [b[0], b[1] + (b[3] - b[1]) * 0.14, b[2], b[3] - (b[3] - b[1]) * 0.16]; // the letters, without the room above and below them
    if (b[2] - b[0] < 2) continue;
    const hid = hidden(parts, b, root);
    if (hid > 0.5) continue;
    words.push({text, b: b.map(Math.round), s: Math.round(s), hid: hid > 0, clip: clipped(el, root), card: card(top, b, root)?.map(Math.round) || null});
  }
  const people: any[] = [];
  for (const im of Array.from(root.querySelectorAll('image'))) {
    if (!/\.webp/.test(im.href.baseVal) || seen(im, root) < 0.6 || clipped(im, root)) continue;
    const h = await head(im);
    if (!h) continue;
    const m = im.getScreenCTM()!,
      W = im.width.baseVal.value,
      H = im.height.baseVal.value,
      at = (x: number, y: number) => new DOMPoint(im.x.baseVal.value + x, im.y.baseVal.value + y).matrixTransform(m),
      r = 0.075 * H,
      p = at(h[0] * W - r, 0.015 * H),
      q = at(h[0] * W + r, 0.16 * H);
    people.push({id: im.href.baseVal.replace(/^.*\/|\.webp.*$/g, ''), b: [Math.min(p.x, q.x), Math.min(p.y, q.y), Math.max(p.x, q.x), Math.max(p.y, q.y)].map(Math.round)});
  }
  return {words, people};
};
