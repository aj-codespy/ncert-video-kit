// The cast, props and weather of this film. The boy and the places are painted (pictures.json); the guest, the air and the water are drawn here so they can act.
import React from 'react';
import {Eye, Face as KitFace, Glow, Laugh, Pic, Txt as KitTxt, back, blink, cl, eio, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INKY = '#2a2348'; // the dark outline of everything drawn in code
export const PINK = '#f0148c';
/* faces and words without the outline of the thing they sit on */
const Face: typeof KitFace = (p) => (
  <g stroke="none">
    <KitFace {...p} />
  </g>
);
const Txt: typeof KitTxt = (p) => (
  <g stroke="none">
    <KitTxt {...p} />
  </g>
);
const SKY = '#4a5f9e'; // a softer outline, for the guest and other airy things
const boy = {skin: '#df9c68', brow: '#1a1416', size: 0.95};
const PEOPLE = {
  walk: {face: [404, 196, 28], ...boy},
  hold: {face: [277, 232, 31], ...boy, tilt: -13},
  wait: {face: [251, 214, 42], ...boy, size: 1.1},
  hot: {face: [313, 226, 40], ...boy, size: 1.05, skin: '#e0906a'},
  lookup: {face: [277, 208, 29], ...boy, tilt: -15},
  polite: {face: [478, 252, 31], ...boy, tilt: 20},
  run: {face: [738, 200, 28], ...boy, tilt: 3},
  joy: {face: [547, 206, 44], ...boy, size: 1.15},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'hot');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** a jump that starts at a, h high */
export const hop = (t: number, a: number, h = 40, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI) * h);
const num = (x: number) => Math.round(x * 10) / 10;
/** a smooth curve through many points */
const curve = (p: P[], start = 'M') => {
  let d = `${start}${num(p[0][0])} ${num(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) d += `Q${num(p[i][0])} ${num(p[i][1])} ${num((p[i][0] + p[i + 1][0]) / 2)} ${num((p[i][1] + p[i + 1][1]) / 2)}`;
  const e = p[p.length - 1];
  return d + `L${num(e[0])} ${num(e[1])}`;
};

/** shared colours: put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pPink" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff7cc0" />
      <stop offset=".45" stopColor="#f0148c" />
      <stop offset="1" stopColor="#b80a6b" />
    </linearGradient>
    <linearGradient id="pGold" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3b4" />
      <stop offset=".45" stopColor="#ffd24a" />
      <stop offset="1" stopColor="#ee9f1f" />
    </linearGradient>
    <radialGradient id="pSun" cx=".38" cy=".3" r=".85">
      <stop offset="0" stopColor="#fffbd0" />
      <stop offset=".45" stopColor="#ffdc4d" />
      <stop offset="1" stopColor="#ff9f1c" />
    </radialGradient>
    <radialGradient id="pWinter" cx=".38" cy=".3" r=".85">
      <stop offset="0" stopColor="#fffef2" />
      <stop offset=".6" stopColor="#ffefb0" />
      <stop offset="1" stopColor="#f6cf8a" />
    </radialGradient>
    <linearGradient id="pWater" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8fe6fb" />
      <stop offset="1" stopColor="#1f93d6" />
    </linearGradient>
    <radialGradient id="pDrop" cx=".36" cy=".5" r=".8">
      <stop offset="0" stopColor="#e2fbff" />
      <stop offset=".5" stopColor="#6fd0f5" />
      <stop offset="1" stopColor="#1f86d0" />
    </radialGradient>
    <radialGradient id="pWarm" cx=".36" cy=".28" r=".9">
      <stop offset="0" stopColor="#fff0de" />
      <stop offset=".5" stopColor="#ffb48c" />
      <stop offset="1" stopColor="#f47a63" />
    </radialGradient>
    <radialGradient id="pCool" cx=".36" cy=".28" r=".9">
      <stop offset="0" stopColor="#f2fdff" />
      <stop offset=".5" stopColor="#9bd9f8" />
      <stop offset="1" stopColor="#4a9be0" />
    </radialGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e6b27a" />
      <stop offset="1" stopColor="#a8683a" />
    </linearGradient>
    <linearGradient id="pClay" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#e79a6b" />
      <stop offset=".5" stopColor="#cf7443" />
      <stop offset="1" stopColor="#9c4d2b" />
    </linearGradient>
    <linearGradient id="pPaper" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf4" />
      <stop offset="1" stopColor="#ffeec4" />
    </linearGradient>
    <linearGradient id="pLeaf" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a6e84c" />
      <stop offset="1" stopColor="#3f9a2f" />
    </linearGradient>
    <linearGradient id="pDry" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#efe0a0" />
      <stop offset="1" stopColor="#b99a55" />
    </linearGradient>
    <linearGradient id="pIce" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#a5dcf7" />
    </linearGradient>
  </defs>
);

/* ---- one shot blows into the next: a gust sweeps across and leaves the new picture behind it ---- */
export type Shot = {a: number; C: () => React.ReactNode; dir?: 1 | -1; hard?: boolean};
const Gust: React.FC<{t: number; a: number; dir: 1 | -1; children: any}> = ({t, a, dir, children}) => {
  const p = pr(t, a, a + 0.5, eio);
  if (p >= 1) return <g>{children}</g>;
  const x = mix(-420, 2380, p),
    edge = `${x + 170} -40C${x - 90} 300 ${x + 190} 640 ${x - 150} 1120`,
    id = 'gu' + Math.round(a * 10),
    m = dir < 0 ? 'translate(1920 0) scale(-1 1)' : undefined;
  return (
    <g>
      <clipPath id={id}>
        <path d={`M${edge}H-900V-40Z`} transform={m} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <g transform={m} fill="none" strokeLinecap="round">
        <path d={`M${edge}`} stroke="#ffffff" strokeWidth={120} opacity=".92" />
        <path d={`M${edge}`} stroke="#ffc2de" strokeWidth={34} transform="translate(26 0)" />
        <path d={`M${edge}`} stroke="#8fdcf6" strokeWidth={18} transform="translate(-28 0)" />
        <path d={`M${edge}`} stroke="#ffffff" strokeWidth={14} transform="translate(100 0)" opacity=".8" />
        <path d={`M${edge}`} stroke="#8fdcf6" strokeWidth={8} transform="translate(130 0)" opacity=".7" />
      </g>
    </g>
  );
};
export const Shots: React.FC<{t: number; list: Shot[]}> = ({t, list}) => {
  let i = 0;
  list.forEach((s, k) => {
    if (k && t >= s.a) i = k;
  });
  const S = list[i];
  return (
    <g>
      {i > 0 && !S.hard && t < S.a + 0.5 && <g>{list[i - 1].C()}</g>}
      {i > 0 && !S.hard ? (
        <Gust t={t} a={S.a} dir={S.dir || 1}>
          {S.C()}
        </Gust>
      ) : (
        <g>{S.C()}</g>
      )}
    </g>
  );
};

/* ---- water in all its shapes ---- */
export const Drop: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; a?: number; belt?: boolean; seed?: number; face?: boolean; lx?: number; ly?: number}> = ({t, x, y, r = 40, mood = 'happy2', a = 0, belt, seed = 0, face = true, lx = 0, ly = 0}) =>
  r <= 0.5 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 40})`}>
      <path d="M0 -62C18 -30 40 -12 40 12A40 40 0 0 1 -40 12C-40 -12 -18 -30 0 -62Z" fill="url(#pDrop)" stroke="#1a5fa0" strokeWidth={r > 14 ? 5 : 3} strokeLinejoin="round" />
      <ellipse cx={-19} cy={4} rx={6} ry={13} fill="#fff" opacity=".85" transform="rotate(16 -19 4)" />
      {face && (
        <g transform={`translate(0 ${belt ? -1 : 12})`}>
          <Face t={t} r={48} mood={mood} skin="#8fdaf7" ink="#123a63" seed={seed} gap={0.3} lx={lx} ly={ly} />
        </g>
      )}
      {belt && (
        <g>
          <path d="M-39 16Q0 44 39 16" stroke="#2a2348" strokeWidth={11} />
          <path d="M-39 16Q0 44 39 16" stroke={PINK} strokeWidth={6} />
          <rect x={-10} y={22} width={20} height={16} rx={3} fill="url(#pGold)" stroke={INKY} strokeWidth={2.5} />
        </g>
      )}
    </g>
  );
/** warm, bright rain with splashes on the ground. on = 0 to 1 */
export const Shower: React.FC<{t: number; on?: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; ground?: number; slant?: number; s?: number; seed?: number}> = ({
  t, on = 1, n = 110, x0 = -80, x1 = 2000, y0 = -80, y1 = 960, ground = 90, slant = -14, s = 1, seed = 0,
}) =>
  on <= 0 ? null : (
    <g strokeLinecap="round" opacity={cl(on * 2)}>
      {[...Array(Math.round(n * on))].map((_, i) => {
        const v = 1.1 + rnd(i + seed) * 0.6,
          q = (t * v + rnd(i * 3 + seed)) % 1,
          k = Math.floor(t * v + rnd(i * 3 + seed)),
          gx = mix(x0, x1, rnd(i * 7 + k * 1.7 + seed)),
          gy = y1 + rnd(i * 5 + k * 2.3 + seed) * ground,
          fall = cl(q / 0.8),
          H = gy - y0;
        const y = y0 + H * fall,
          x = gx - slant * 0.012 * (gy - y);
        return q < 0.8 ? (
          <g key={i}>
            <path d={`M${num(x)} ${num(y)}l${num(slant * 0.35 * s)} ${num(-46 * s)}`} stroke="#4fb0ec" strokeWidth={6.5 * s} opacity=".75" />
            <path d={`M${num(x)} ${num(y)}l${num(slant * 0.3 * s)} ${num(-38 * s)}`} stroke="#f4fdff" strokeWidth={3 * s} />
          </g>
        ) : (
          <g key={i} opacity={(1 - q) * 5}>
            <ellipse cx={gx} cy={gy} rx={(q - 0.8) * 190 * s} ry={(q - 0.8) * 46 * s} fill="none" stroke="#ffffff" strokeWidth={3.4} />
            <path d={`M${gx - 9 * s} ${gy - 6}l-9 ${-60 * (q - 0.8) - 7}M${gx + 9 * s} ${gy - 6}l9 ${-60 * (q - 0.8) - 7}`} stroke="#9fdcf8" strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
export const Puddle: React.FC<{t: number; x: number; y: number; w: number}> = ({t, x, y, w}) =>
  w <= 2 ? null : (
    <g>
      <ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill="#4fb0e4" stroke="#2c7fc0" strokeWidth={4} />
      <ellipse cx={x - w * 0.06} cy={y - w * 0.02} rx={w * 0.84} ry={w * 0.11} fill="#a6e6fb" />
      {[0, 1].map((i) => {
        const q = (t * 0.8 + i * 0.5 + rnd(x)) % 1;
        return <ellipse key={i} cx={x + (i ? 0.3 : -0.3) * w} cy={y} rx={w * 0.4 * q} ry={w * 0.06 * q} fill="none" stroke="#fff" strokeWidth={4 * (1 - q)} opacity={1 - q} />;
      })}
    </g>
  );

/* ---- luggage: see-through cases full of water. The origin is the handle ---- */
export type BagKind = 'case' | 'round' | 'box' | 'trunk';
const BAGS: Record<BagKind, [number, number]> = {case: [190, 128], round: [168, 150], box: [124, 132], trunk: [290, 190]};
export const Bag: React.FC<{t: number; x: number; y: number; s?: number; kind?: BagKind; fill?: number; swell?: number; a?: number; belt?: boolean; tag?: string; lid?: number; seed?: number}> = ({t, x, y, s = 1, kind = 'case', fill = 0, swell = 0, a = 0, belt, tag, lid = 0, seed = 0}) => {
  const [w, h] = BAGS[kind],
    b = 4 + swell * 26,
    r = kind === 'round' ? 26 : 0,
    X = w / 2,
    top = 34;
  const body = `M${-X + r} ${top}Q0 ${top - b} ${X - r} ${top}Q${X + r * 0.4} ${top} ${X + r * 0.4} ${top + r}Q${X + b + r * 0.4} ${top + h / 2} ${X} ${top + h - 4}Q0 ${top + h + b} ${-X} ${top + h - 4}Q${-X - b - r * 0.4} ${top + h / 2} ${-X - r * 0.4} ${top + r}Q${-X - r * 0.4} ${top} ${-X + r} ${top}Z`;
  const id = `bag${kind}${Math.round(swell * 40)}`,
    lv = top + h + b - (h + b * 1.4) * fill,
    wave = (d: number) => [...Array(9)].map((_, i) => `${i ? 'L' : ''}${-X - 50 + ((w + 100) * i) / 8} ${lv + d + sn(t, 1.3, i / 5 + seed) * 5 * cl(fill * 6)}`).join('');
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-30 ${top + 2}V6Q-30 -8 -16 -8H16Q30 -8 30 6V${top + 2}`} fill="none" stroke={INKY} strokeWidth={17} />
      <path d={`M-30 ${top + 2}V6Q-30 -8 -16 -8H16Q30 -8 30 6V${top + 2}`} fill="none" stroke={PINK} strokeWidth={9} />
      <clipPath id={id}>
        <path d={body} />
      </clipPath>
      <path d={body} fill="#eefaff" stroke={INKY} strokeWidth={11} />
      <g clipPath={`url(#${id})`}>
        {fill > 0.01 && (
          <g>
            <path d={`M${wave(-8)}V500H${-X - 50}Z`} fill="#bdf0fd" />
            <path d={`M${wave(0)}V500H${-X - 50}Z`} fill="url(#pWater)" />
            {[0, 1, 2, 3].map((i) => {
              const q = (t * 0.5 + i * 0.27 + seed) % 1;
              return <circle key={i} cx={-X * 0.7 + i * X * 0.46 + sn(t, 1.7, i) * 5} cy={mix(top + h, lv + 10, q)} r={4 + i} fill="#e6fbff" opacity={Math.sin(q * Math.PI) * 0.9} />;
            })}
          </g>
        )}
        <path d={`M${-X * 0.72} ${top - 40}L${-X * 0.95} ${top + h + 40}h${X * 0.26}L${-X * 0.44} ${top - 40}Z`} fill="#fff" opacity=".5" />
        {kind !== 'round' && [-0.56, 0.56].map((q) => <path key={q} d={`M${X * q} ${top - 40}V${top + h + 50}`} stroke={INKY} strokeWidth={20} />)}
        {kind !== 'round' && [-0.56, 0.56].map((q) => <path key={q} d={`M${X * q} ${top - 40}V${top + h + 50}`} stroke="#ffcf54" strokeWidth={12} />)}
        {kind === 'round' && <path d={`M${-X - 40} ${top + 30}Q0 ${top + 46} ${X + 40} ${top + 30}`} stroke={INKY} strokeWidth={18} fill="none" />}
        {kind === 'round' && <path d={`M${-X - 40} ${top + 30}Q0 ${top + 46} ${X + 40} ${top + 30}`} stroke="#ffcf54" strokeWidth={10} fill="none" />}
      </g>
      {lid > 0 && <path d={`M${-X} ${top}Q0 ${top - 30} ${X} ${top}L${X - 10} ${top - 18}Q0 ${top - 50} ${-X + 10} ${top - 18}Z`} fill={PINK} stroke={INKY} strokeWidth={9} transform={`rotate(${-38 * lid} ${-X} ${top})`} />}
      {belt && <Drop t={t} x={0} y={top + h * 0.62} r={36} belt mood="happy2" lx={sn(t, 2)} />}
      {tag && (
        <g transform={`translate(${X * 0.3} ${top + 4}) rotate(${sn(t, 2.1, seed) * 5 + 6})`}>
          <path d="M0 0V28" stroke={INKY} strokeWidth={5} />
          <rect x={-tag.length * 13 - 16} y={26} width={tag.length * 26 + 32} height={54} rx={10} fill="url(#pPaper)" stroke={INKY} strokeWidth={6} />
          <Txt x={0} y={66} s={36} c={INKY}>
            {tag}
          </Txt>
        </g>
      )}
    </g>
  );
};

/* ---- the guest: a big, courteous traveller made of cloud and wind ---- */
export type Path = (t: number) => P;
const HEAD = [[0, 0, 108], [-72, 34, 62], [72, 34, 62], [0, 52, 78], [-80, -50, 50], [-34, -84, 52], [34, -84, 54], [84, -46, 46]],
  COLLAR = [[-124, 122, 40], [-68, 142, 50], [0, 150, 54], [68, 142, 50], [124, 122, 40]];
export type Look = 'calm' | 'happy' | 'laugh' | 'shock' | 'tired' | 'sad' | 'wink' | 'cold';
export const Hat: React.FC<{x?: number; y?: number; a?: number; s?: number; t: number}> = ({x = 0, y = 0, a = 0, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round">
    <g transform={`translate(70 -34) rotate(${sn(t, 1.3) * 6})`}>
      <path d="M0 10C-6 -40 24 -110 92 -128C112 -84 74 -14 8 14Z" fill="url(#pIce)" />
      <path d="M4 8C16 -40 44 -84 82 -114M26 -36l28 2M42 -64l30 0" stroke={SKY} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
    <path d="M-172 2Q-90 -30 0 -26Q90 -30 172 -4Q128 42 0 40Q-128 46 -172 2Z" fill="url(#pPink)" />
    <path d="M-88 -8Q-98 -108 -46 -120Q-16 -104 6 -112Q60 -130 84 -94Q96 -60 88 -8Q0 24 -88 -8Z" fill="url(#pPink)" />
    <path d="M-92 -40Q0 -8 91 -40L88 -8Q0 24 -88 -8Z" fill="url(#pGold)" strokeWidth={5} />
    <path d="M-66 -92Q-40 -108 -30 -96" stroke="#ffd0ea" strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);
const Glove: React.FC<{x: number; y: number; a?: number; fist?: boolean; d: number}> = ({x, y, a = 0, fist, d}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${d} 1)`} fill="#fff" stroke={SKY} strokeWidth={6} strokeLinejoin="round">
    {fist ? (
      <g>
        <rect x={-26} y={-24} width={56} height={48} rx={22} />
        <path d="M-8 -22v16M8 -23v16" fill="none" strokeWidth={4} strokeLinecap="round" />
      </g>
    ) : (
      <g>
        {[-26, -6, 14].map((g, i) => (
          <rect key={g} x={6} y={-9} width={i === 1 ? 46 : 41} height={19} rx={9.5} transform={`rotate(${g})`} />
        ))}
        <rect x={-12} y={-44} width={19} height={38} rx={9.5} transform="rotate(24)" />
        <circle r={25} />
        <circle cx={6} r={18} stroke="none" />
      </g>
    )}
    <path d="M-30 -20Q-38 0 -30 20" stroke={PINK} strokeWidth={11} fill="none" strokeLinecap="round" />
  </g>
);
export const Guest: React.FC<{
  t: number;
  p: Path | P;
  s?: number;
  dir?: number | ((t: number) => number);
  look?: Look;
  lx?: number;
  ly?: number;
  /** hands, in the guest's own units (its head is about 110 wide each way; forward is +x) */
  hl?: P;
  hr?: P;
  al?: number;
  ar?: number;
  bagL?: Partial<React.ComponentProps<typeof Bag>>;
  bagR?: Partial<React.ComponentProps<typeof Bag>>;
  hat?: {x?: number; y?: number; a?: number; flip?: number} | null;
  len?: number;
  tail?: number;
  lean?: number;
  wave?: number;
  behind?: any;
}> = ({t, p, s = 1, dir = 1, look = 'happy', lx = 0.4, ly = 0, hl, hr, al = 0, ar = 0, bagL, bagR, hat = {}, len = 1, tail = 0.12, lean = 0, wave = 1, behind}) => {
  const P0: Path = typeof p === 'function' ? p : () => p as P,
    D = typeof dir === 'function' ? dir : () => dir as number;
  const [x, y] = P0(t),
    d0 = D(t),
    dx = Math.sign(d0 || 1) * Math.max(0.12, Math.abs(d0)),
    N = 26,
    step = 34 * s * len;
  const pts: P[] = [];
  let ox = 0;
  for (let k = 0; k <= N; k++) {
    const tk = t - k * 0.035,
      q = P0(tk),
      u = k / N;
    pts.push([q[0] + ox, q[1] + 118 * s + Math.sin(tail) * k * step + (sn(t, 2.3, -k * 0.055) * 62 + sn(t, 3.7, -k * 0.09) * 26) * u * s * wave + Math.sin(u * Math.PI) * 46 * s]);
    ox -= D(tk) * Math.cos(tail) * step;
  }
  const norm = pts.map((_, i): P => {
    const a = pts[Math.max(0, i - 1)],
      b = pts[Math.min(N, i + 1)],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
  });
  const wid = (k: number) => {
      const u = k / N;
      return s * (84 * Math.pow(1 - u, 0.75) + 13 * sn(t, 2.1, -u * 1.6) * (1 - u) * Math.min(1, u * 4)) + 1;
    },
    side = (f: number, from = 0, to = N) => pts.slice(from, to + 1).map((q, i): P => [q[0] + norm[i + from][0] * wid(i + from) * f, q[1] + norm[i + from][1] * wid(i + from) * f]);
  const up = side(1),
    dn = side(-1).reverse(),
    shape = curve(up) + curve(dn, 'L') + 'Z',
    e = pts[N],
    gid = `rb${Math.round(x)}_${Math.round(y)}`;
  const L0: P = hl || [-168 + sn(t, 3.1) * 6, 196 + sn(t, 2.7) * 10],
    R0: P = hr || [172 + sn(t, 3.3, 0.3) * 6, 190 + sn(t, 2.5, 0.4) * 10];
  const arm = (d: number, h: P, a: number, bag?: Partial<React.ComponentProps<typeof Bag>>) => {
    const sx = d * 92,
      path = `M${sx} 142Q${(sx + h[0]) / 2 + d * 34} ${Math.max(142, h[1]) * 0.5 + 118} ${h[0]} ${h[1]}`;
    return (
      <g strokeLinecap="round" fill="none">
        <path d={path} stroke={SKY} strokeWidth={48} />
        <path d={path} stroke="#dff3fd" strokeWidth={36} />
        <path d={path} stroke="#ffffff" strokeWidth={14} transform="translate(-3 -7)" />
        {bag && <Bag t={t} x={h[0]} y={h[1] + 6} a={sn(t, 1.9, d * 0.2) * 4} {...bag} />}
        <Glove x={h[0]} y={h[1]} a={a} fist={!!bag} d={d} />
      </g>
    );
  };
  const shut = look === 'laugh' ? 1 : look === 'wink' ? 0 : blink(t, 0.7),
    big = look === 'shock';
  return (
    <g>
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={pts[2][0]} y1={y} x2={e[0]} y2={e[1]}>
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".3" stopColor="#d3f1fb" />
          <stop offset=".62" stopColor="#ffd3e8" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".65" />
        </linearGradient>
      </defs>
      {/* loose air that streams along with it */}
      {[1.75, -1.6, 2.5].map((f, i) => (
        <path key={i} d={curve(side(f, 2 + i * 2, N - 1 - i * 2))} fill="none" stroke={i % 2 ? '#ffb7da' : '#ffffff'} strokeWidth={(i === 2 ? 5 : 9) * s} strokeLinecap="round" strokeDasharray={`${190 * s} ${120 * s}`} strokeDashoffset={-t * 420 * s} opacity={0.9} />
      ))}
      {behind}
      <path d={shape} fill={`url(#${gid})`} stroke={SKY} strokeWidth={6.5 * s} strokeLinejoin="round" />
      {[0.5, 0.05, -0.45].map((f, i) => (
        <path key={i} d={curve(side(f, 1, N - 3 - i * 3))} fill="none" stroke={['#9bdcf3', '#ff9fce', '#9bb8ee'][i]} strokeWidth={(9 - i * 1.6) * s} strokeLinecap="round" opacity=".85" />
      ))}
      <path d={`M${e[0]} ${e[1]}q${-dx * 46 * s} ${8 * s} ${-dx * 42 * s} ${-26 * s}t${dx * 22 * s} ${-4 * s}`} fill="none" stroke={SKY} strokeWidth={6 * s} strokeLinecap="round" />
      <g transform={`translate(${x} ${y}) scale(${dx * s} ${s}) rotate(${lean})`}>
        {arm(-1, L0, al, bagL)}
        <g>
          {COLLAR.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy + sn(t, 2.4, i * 0.2) * 3} r={r} fill="#fff" stroke={SKY} strokeWidth={13} />)}
          {COLLAR.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy + sn(t, 2.4, i * 0.2) * 3} r={r} fill={i % 2 ? '#f3f6ff' : '#ffffff'} />)}
          {COLLAR.map(([cx, cy, r], i) => <path key={i} d={`M${cx - r * 0.5} ${cy + r * 0.5 + sn(t, 2.4, i * 0.2) * 3}q${r * 0.5} ${r * 0.4} ${r} 0`} stroke="#c9d2f2" strokeWidth={6} fill="none" strokeLinecap="round" />)}
        </g>
        <g transform={`translate(0 ${sn(t, 2.8) * 3})`}>
          {HEAD.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" stroke={SKY} strokeWidth={13} />)}
          <clipPath id="gHead">
            {HEAD.map(([cx, cy, r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} />
            ))}
          </clipPath>
          <g clipPath="url(#gHead)">
            <rect x={-200} y={-200} width={400} height={400} fill={look === 'cold' ? '#dcefff' : '#ffffff'} />
            <ellipse cx={-10} cy={150} rx={170} ry={76} fill="#d5dcf8" />
            <ellipse cx={-150} cy={30} rx={60} ry={120} fill="#e6eafc" />
            <path d="M-96 -30q20 -26 42 -8M-34 -64q24 -22 46 0M48 -60q26 -12 38 14" stroke="#d3daf6" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
          {[-1, 1].map((d) => (
            <g key={d}>
              <ellipse cx={d * 78 + 8} cy={34} rx={25} ry={15} fill="#ff8fc0" opacity={look === 'cold' ? 0.3 : 0.6} />
              {!(shut > 0.9 || (look === 'wink' && d > 0)) && <ellipse cx={d * 40 + 10} cy={-2} rx={big ? 26 : 22} ry={big ? 33 : 28} fill="#8fa2de" />}
              <Eye x={d * 40 + 10} y={-2} r={big ? 24 : 20} ry={big ? 31 : 26} lx={lx} ly={ly} p={big ? 0.36 : 0.58} skin="#eef1ff" closed={look === 'wink' ? (d > 0 ? 1 : 0) : shut} lid={look === 'tired' ? 0.45 : 0} happy={look === 'laugh' || look === 'wink'} bc="#6d7fbd" line={INKY} w="#ffffff" pc="#2a2f6b" brow={[big ? 0.75 : 0.5, (look === 'sad' || look === 'tired' || look === 'cold' ? 18 : 7) * d, 0]} />
              {look !== 'laugh' && !(look === 'wink' && d > 0) && <path d={`M${d * 40 + 10 + d * 17} -19l${d * 9} -10M${d * 40 + 10 + d * 21} -9l${d * 12} -5`} stroke={INKY} strokeWidth={5} strokeLinecap="round" />}
            </g>
          ))}
          {look === 'laugh' ? (
            <Laugh x={10} y={56} w={62} h={36} />
          ) : big ? (
            <ellipse cx={10} cy={76} rx={11} ry={14} fill="#5a2350" />
          ) : look === 'cold' ? (
            <path d={`M-14 76l8 ${-6 + sn(t, 0.14) * 3}l8 8l8 -8l8 8l8 -6`} stroke="#5a2350" strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          ) : (
            <path d={look === 'sad' || look === 'tired' ? 'M-8 80Q10 66 28 80' : 'M-14 68Q10 92 34 68'} stroke="#5a2350" strokeWidth={6} fill="none" strokeLinecap="round" />
          )}
          {/* a moustache of two small winds */}
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(10 47) scale(${d} 1) rotate(${sn(t, 2.2, d * 0.1) * 3 + (look === 'sad' || look === 'tired' ? 14 : 0)})`} fill="none" strokeLinecap="round">
              <path d="M2 4C22 -8 44 0 58 8C76 18 98 6 92 -10C88 -20 74 -16 78 -6" stroke={SKY} strokeWidth={21} />
              <path d="M2 4C22 -8 44 0 58 8C76 18 98 6 92 -10C88 -20 74 -16 78 -6" stroke="#c6ecfb" strokeWidth={11} />
            </g>
          ))}
          <ellipse cx={11} cy={38} rx={10} ry={7} fill="#ffb3d3" stroke={SKY} strokeWidth={4} />
          {hat && (
            <g transform={`translate(${hat.x || 0} ${-112 + (hat.y || 0)}) scale(${hat.flip ?? 1} 1)`}>
              <Hat t={t} a={-6 + (hat.a || 0)} />
            </g>
          )}
        </g>
        {arm(1, R0, ar, bagR)}
      </g>
    </g>
  );
};

/* ---- what most people picture instead: a very small cloud with a very small suitcase ---- */
export const LittleCloud: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; rain?: number; a?: number; bag?: boolean; lx?: number; ly?: number; blush?: boolean}> = ({t, x, y, s = 1, mood = 'happy2', rain = 0, a = 0, bag, lx = 0, ly = 0, blush}) => {
  const C = [[0, 0, 62], [-62, 16, 42], [62, 16, 44], [-26, -38, 42], [32, -34, 40]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {rain > 0 &&
        [...Array(9)].map((_, i) => {
          const q = (t * 1.6 + rnd(i)) % 1;
          return <path key={i} d={`M${-72 + i * 18} ${60 + q * 190}v26`} stroke="#4fb0ec" strokeWidth={7} strokeLinecap="round" opacity={rain * (1 - q * 0.6)} />;
        })}
      {C.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" stroke={SKY} strokeWidth={11} />)}
      {C.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" />)}
      <path d="M-86 34Q0 78 90 36Q40 62 0 60Q-50 60 -86 34Z" fill="#cdd9f6" />
      {blush && [-1, 1].map((d) => <ellipse key={d} cx={d * 44} cy={22} rx={16} ry={9} fill="#ff6fae" opacity=".75" />)}
      <g transform="translate(0 6)">
        <Face t={t} r={92} mood={mood} skin="#ffffff" ink={INKY} gap={0.25} lx={lx} ly={ly} seed={2} />
      </g>
      {bag && (
        <g>
          <path d="M84 30Q112 44 108 70" stroke={SKY} strokeWidth={13} fill="none" strokeLinecap="round" />
          <Bag t={t} x={108} y={74} s={0.52} fill={0.4} a={sn(t, 1.4) * 9} />
        </g>
      )}
    </g>
  );
};

/* ---- the umbrella, which has waited longest of all. The origin is where it is held ---- */
export const Umbrella: React.FC<{t: number; x: number; y: number; s?: number; a?: number; open?: number; mood?: Mood; lx?: number; ly?: number; under?: any}> = ({t, x, y, s = 1, a = 0, open = 0, mood = 'calm', lx = 0, ly = 0, under}) => {
  const w = mix(27, 300, open),
    top = mix(-372, -392, open),
    hem = mix(-92, -236, open),
    dome = mix(-300, -412, open);
  const xs = [-1, -0.62, 0, 0.62, 1],
    sc = mix(4, 30, open);
  const canopy = `M${-w} ${hem}C${-w * 0.98} ${mix(-200, -330, open)} ${-w * 0.55} ${dome} 0 ${dome}C${w * 0.55} ${dome} ${w * 0.98} ${mix(-200, -330, open)} ${w} ${hem}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {open > 0.3 && <path d={`M${-w} ${hem}Q0 ${hem - 46} ${w} ${hem}Q0 ${hem + 42} ${-w} ${hem}Z`} fill="#a30a62" stroke={INKY} strokeWidth={6} />}
      <path d={`M0 ${top}V76Q0 104 -24 104Q-46 104 -46 82`} fill="none" stroke={INKY} strokeWidth={17} />
      <path d={`M0 ${top}V40`} fill="none" stroke="#e8edf6" strokeWidth={8} />
      <path d="M0 28V76Q0 104 -24 104Q-46 104 -46 82" fill="none" stroke="#e6a34e" strokeWidth={10} />
      {under}
      <path d={`${canopy}${xs
        .slice(0, -1)
        .reverse()
        .map((q, i) => `Q${(((q + xs[4 - i]) / 2) * w).toFixed(1)} ${hem - sc} ${(q * w).toFixed(1)} ${hem + (i === 3 ? 0 : mix(0, 8, open))}`)
        .join('')}Z`} fill="url(#pPink)" stroke={INKY} strokeWidth={8} />
      <path d={`M${-w * 0.62} ${hem + 2}C${-w * 0.6} ${mix(-220, -350, open)} ${-w * 0.3} ${dome + 8} 0 ${dome}C${w * 0.3} ${dome + 8} ${w * 0.6} ${mix(-220, -350, open)} ${w * 0.62} ${hem + 2}`} fill="none" stroke="#a30a62" strokeWidth={mix(3, 6, open)} />
      <path d={`M${-w * 0.8} ${mix(-160, -290, open)}C${-w * 0.7} ${mix(-230, -346, open)} ${-w * 0.55} ${mix(-270, -376, open)} ${-w * 0.4} ${mix(-290, -388, open)}`} fill="none" stroke="#ffc2e2" strokeWidth={mix(5, 12, open)} />
      {open < 0.2 && <path d={`M${-w} ${-190}Q0 ${-178} ${w} ${-190}`} stroke="#ffd23a" strokeWidth={11} fill="none" />}
      <g transform={`translate(0 ${mix(-240, -316, open)}) scale(${mix(0.62, 1, open)})`}>
        <Face t={t} r={mix(62, 92, open)} mood={mood} skin="#f0148c" ink="#4a0630" gap={0.28} lx={lx} ly={ly} seed={4} />
      </g>
    </g>
  );
};

/* ---- the sun: blamed for everything, author of the invitation ---- */
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; lx?: number; ly?: number; winter?: boolean; heat?: number; children?: any}> = ({t, x, y, r = 130, mood = 'happy2', lx = 0, ly = 0, winter, heat = 1, children}) => (
  <g>
    <Glow x={x} y={y} r={r * 3.4} c={winter ? '#fffbe6' : '#fff1a8'} o={0.9} />
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <g transform={`rotate(${t * (winter ? 5 : 13)})`}>
        {[...Array(winter ? 9 : 12)].map((_, i, A) => {
          const l = r * ((winter ? 1.28 : 1.42) + 0.1 * sn(t, 1.1, i * 0.23) * heat + (i % 2) * 0.1),
            g = (i / A.length) * 360;
          return <path key={i} d={`M${-r * 0.2} ${-r * 1.02}Q${r * 0.03} ${-l} ${r * 0.1} ${-l}Q${r * 0.13} ${-r * 1.16} ${r * 0.22} ${-r * 1.02}Z`} fill={winter ? '#ffe7a6' : '#ffb52e'} stroke="#c9780f" strokeWidth={r * 0.03} transform={`rotate(${g})`} />;
        })}
      </g>
      <circle r={r} fill={winter ? 'url(#pWinter)' : 'url(#pSun)'} stroke="#c9780f" strokeWidth={r * 0.045} />
      <ellipse cx={-r * 0.42} cy={-r * 0.56} rx={r * 0.24} ry={r * 0.12} fill="#fff" opacity=".75" transform={`rotate(-34 ${-r * 0.42} ${-r * 0.56})`} />
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * r * 0.58} cy={r * 0.2} rx={r * 0.17} ry={r * 0.1} fill="#ff7a4d" opacity=".55" />
      ))}
      <Face t={t} r={r * 1.15} mood={mood} skin="#ffd84f" ink="#6b3208" gap={0.3} lx={lx} ly={ly} seed={1} />
      {children}
    </g>
  </g>
);

/* ---- a small parcel of air. Warm ones are light and rise, cool ones are heavy and press down ---- */
export const Puff: React.FC<{t: number; x: number; y: number; r?: number; warm?: number; mood?: Mood; seed?: number; run?: number; dir?: number; sq?: number; o?: number}> = ({t, x, y, r = 34, warm = 0, mood = 'calm', seed = 0, run = 0, dir = 1, sq = 0, o = 1}) =>
  r < 1 || o <= 0 ? null : (
    <g transform={`translate(${num(x)} ${num(y)}) scale(${(r / 40) * (1 + sq * 0.16)} ${(r / 40) * (1 - sq * 0.14)}) rotate(${run * dir * 9})`} opacity={o}>
      {run > 0.1 && [-14, 4, 22].map((h, i) => <path key={h} d={`M${-dir * (52 + i * 6)} ${h}h${-dir * (34 + 22 * Math.abs(sn(t, 0.5, i * 0.3 + seed)))}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.9 * run} />)}
      <path d="M-34 24Q-54 18 -44 -4Q-46 -28 -20 -28Q-6 -48 16 -34Q42 -36 42 -8Q56 12 36 24Q16 40 0 30Q-20 40 -34 24Z" fill={warm > 0.5 ? 'url(#pWarm)' : 'url(#pCool)'} stroke={warm > 0.5 ? '#b04a3c' : '#2c6cb0'} strokeWidth={4.5} strokeLinejoin="round" />
      <g transform="translate(0 2)">
        <Face t={t} r={54} mood={mood} skin={warm > 0.5 ? '#ffc3a0' : '#b5e4fa'} ink={warm > 0.5 ? '#6b2318' : '#153c70'} gap={0.27} seed={seed} lx={dir * 0.5} />
      </g>
    </g>
  );
export const Fat: React.FC<{d: number; x: number; y: number; w: number; h?: number; c?: string; o?: number; p?: number}> = ({d, x, y, w, h = 70, c = '#ffffff', o = 1, p = 1}) => {
  const W = w * p;
  if (p <= 0.02 || o <= 0) return null;
  return (
    <path d={`M${x} ${y - h * 0.22}H${x + d * Math.max(0, W - h * 0.7)}V${y - h / 2}L${x + d * W} ${y}L${x + d * Math.max(0, W - h * 0.7)} ${y + h / 2}V${y + h * 0.22}H${x}Z`} fill={c} stroke={INKY} strokeWidth={7} strokeLinejoin="round" opacity={o} />
  );
};
/** a planted thermometer with a face in its bulb. v = 0 to 1 */
export const Thermo: React.FC<{t: number; x: number; y: number; h?: number; v: number; c?: string; mood?: Mood; hatted?: number; shades?: boolean; lx?: number; name?: string; s?: number}> = ({t, x, y, h = 330, v, c = '#ff4d5a', mood = 'calm', hatted = 0, shades, lx = 0, name, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={4} rx={78} ry={12} fill="#5a4a86" opacity=".28" />
    <rect x={-31} y={-h - 60} width={62} height={h + 20} rx={31} fill="#fdfeff" stroke={INKY} strokeWidth={9} />
    <rect x={-14} y={-h - 42} width={28} height={h} rx={14} fill="#e2ecf7" />
    <rect x={-14} y={-60 - (h - 34) * cl(v)} width={28} height={(h - 34) * cl(v) + 20} rx={14} fill={c} />
    {[...Array(6)].map((_, i) => (
      <path key={i} d={`M22 ${-100 - ((h - 70) * i) / 5}h${i % 2 ? 10 : 18}`} stroke={INKY} strokeWidth={5} />
    ))}
    <circle cy={-58} r={62} fill={c} stroke={INKY} strokeWidth={9} />
    <ellipse cx={-26} cy={-88} rx={15} ry={9} fill="#fff" opacity=".7" transform="rotate(-34 -26 -88)" />
    <g transform="translate(0 -56)">
      <Face t={t} r={80} mood={mood} skin={c} ink="#3a1030" gap={0.29} lx={lx} seed={x} />
    </g>
    {shades && (
      <g transform="translate(0 -64)" fill={INKY}>
        <path d="M-44 -14H44V-6Q42 18 22 18Q6 18 3 -4H-3Q-6 18 -22 18Q-42 18 -44 -6Z" />
        <path d="M-32 -6l10 12M12 -6l10 12" stroke="#8fdcf6" strokeWidth={5} />
      </g>
    )}
    {hatted > 0 && (
      <g transform={`translate(0 ${-h - 52 - (1 - hatted) * 160}) scale(${cl(hatted * 2)})`} stroke={INKY} strokeWidth={7}>
        <path d="M-44 14Q-46 -62 0 -66Q46 -62 44 14Z" fill="#5fa8f0" />
        <rect x={-54} y={0} width={108} height={32} rx={14} fill="#fff" />
        <circle cy={-72} r={18} fill="#fff" />
      </g>
    )}
    {name && (
      <g>
        <rect x={-name.length * 17 - 22} y={14} width={name.length * 34 + 44} height={62} rx={16} fill="#fff" stroke={INKY} strokeWidth={7} />
        <Txt x={0} y={60} s={46} c={INKY}>
          {name}
        </Txt>
      </g>
    )}
  </g>
);

/* ---- neighbours, all different. The origin is where the chest meets the sill or wall ---- */
const HOOD: [string, string, string, number][] = [
  ['#c98a5c', '#2a1c1a', '#2f9aa8', 0], ['#a86a42', '#1d1718', '#ffb52e', 1], ['#d9a070', '#9aa0ad', '#7b5bd6', 2], ['#b87a4e', '#231a1c', '#ef5f7f', 3],
  ['#8f5836', '#1a1416', '#3fae6a', 4], ['#d39866', '#4a2c20', '#3d6fd0', 5], ['#bf8255', '#d9dbe2', '#e8622f', 6], ['#caa07a', '#1d1718', '#18a0c0', 1],
];
export const Neighbour: React.FC<{t: number; x: number; y: number; s?: number; k: number; up?: number; lx?: number; wave?: number; mood?: Mood}> = ({t, x, y, s = 1, k, up = 0, lx = 0, wave = 0, mood = 'happy2'}) => {
  const [skin, hair, top, st] = HOOD[k % HOOD.length];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-62 0Q-60 -52 -22 -58H22Q60 -52 62 0Z" fill={top} />
      <path d="M-16 -58Q0 -34 16 -58" fill={skin} />
      {st === 3 && <path d="M-50 -50Q-10 -20 20 0H54Q58 -30 40 -52Q0 -20 -50 -50Z" fill="#ffd9ec" />}
      {wave > 0 && (
        <g transform={`rotate(${sn(t, 0.5, k * 0.2) * 14 * wave} 48 -34)`}>
          <path d="M48 -30Q92 -50 84 -112" stroke={INKY} strokeWidth={27} fill="none" />
          <path d="M48 -30Q92 -50 84 -112" stroke={skin} strokeWidth={17} fill="none" />
          <path d="M48 -30Q74 -42 82 -66" stroke={top} strokeWidth={22} fill="none" />
          <circle cx={84} cy={-120} r={16} fill={skin} />
          <path d="M76 -132l-6 -16M84 -136v-18M93 -132l6 -14" stroke={INKY} strokeWidth={12} />
          <path d="M76 -132l-6 -16M84 -136v-18M93 -132l6 -14" stroke={skin} strokeWidth={7} />
        </g>
      )}
      <g transform={`translate(0 ${-92 - up * 4}) rotate(${lx * 7}) `}>
        {st === 3 && <path d="M-46 -20Q-60 50 -34 66H34Q60 50 46 -20Z" fill={hair} />}
        {st === 0 && <circle cx={34} cy={-46} r={20} fill={hair} />}
        <ellipse cx={-42} cy={4} rx={8} ry={12} fill={skin} />
        <ellipse cx={42} cy={4} rx={8} ry={12} fill={skin} />
        <path d="M-42 -8Q-42 46 0 48Q42 46 42 -8Q40 -46 0 -46Q-40 -46 -42 -8Z" fill={skin} />
        <g transform={`translate(${lx * 7} ${4 - up * 11})`}>
          <Face t={t} r={70} mood={mood} skin={skin} ink="#1f1622" gap={0.27} lx={lx} ly={-up} seed={k * 0.7} />
          {st === 2 && (
            <g fill="none" stroke="#3a2a5a" strokeWidth={4.5}>
              <circle cx={-19} cy={-5} r={16} />
              <circle cx={19} cy={-5} r={16} />
              <path d="M-3 -5h6" />
            </g>
          )}
          {st === 6 && <path d="M0 14Q-10 6 -28 16Q-14 26 0 18Q14 26 28 16Q10 6 0 14Z" fill={hair} strokeWidth={3} />}
          {st === 4 && <path d="M-34 4Q-32 44 0 46Q32 44 34 4Q24 16 0 14Q-24 16 -34 4Z" fill={hair} strokeWidth={3} opacity=".9" />}
        </g>
        <path
          d={
            [
              'M-46 0Q-50 -58 0 -58Q50 -58 46 0Q34 -26 10 -28Q-26 -26 -46 0Z',
              'M-44 -8Q-46 -60 4 -58Q48 -56 44 -8Q38 -30 16 -32Q-20 -30 -44 -8Z',
              'M-45 4Q-60 -30 -36 -48Q0 -72 36 -48Q60 -30 45 4Q40 -24 0 -32Q-40 -24 -45 4Z',
              'M-46 6Q-52 -58 0 -58Q52 -58 46 6Q38 -20 0 -44Q-38 -20 -46 6Z',
              'M-48 -10Q-46 -66 0 -66Q46 -66 48 -10Q24 -24 0 -24Q-24 -24 -48 -10Z',
              'M-46 -4Q-48 -60 -8 -60Q50 -64 46 -4Q28 -34 -4 -26Q-34 -20 -46 -4Z',
              'M-44 -2Q-50 -38 -32 -44Q-36 -20 -44 -2ZM44 -2Q50 -38 32 -44Q36 -20 44 -2Z',
            ][st]
          }
          fill={st === 4 ? '#ff8f2e' : hair}
        />
        {st === 4 && <path d="M-46 -14Q0 -44 46 -14M-40 -36Q0 -62 40 -36" stroke="#d96a10" strokeWidth={4} fill="none" />}
      </g>
    </g>
  );
};

/* ---- words and paper ---- */
/** the gold invitation, shaped like a sun. o = how far it is unfolded */
export const Card: React.FC<{t: number; x: number; y: number; s?: number; a?: number; open?: number; ink?: number; sub?: string}> = ({t, x, y, s = 1, a = 0, open = 1, ink = 1, sub = 'to the hot land'}) => {
  const teeth = [...Array(32)].map((_, i) => {
    const g = (i / 32) * Math.PI * 2,
      R = i % 2 ? 1 : 1.13;
    return `${num(Math.cos(g) * 215 * R)},${num(Math.sin(g) * 150 * R)}`;
  });
  return s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <Glow x={0} y={0} r={430} c="#fff1a8" o={0.9} />
      <g transform={`scale(${open} 1)`} strokeLinejoin="round">
        <polygon points={teeth.join(' ')} fill="url(#pGold)" stroke="#8d5712" strokeWidth={9} />
        <ellipse rx={196} ry={132} fill="url(#pPaper)" stroke="#e8a631" strokeWidth={6} />
        <clipPath id={'ink' + Math.round(ink * 100)}>
          <rect x={-200} y={-140} width={400 * ink} height={280} />
        </clipPath>
        <g clipPath={`url(#ink${Math.round(ink * 100)})`}>
          <Txt x={0} y={4} s={56} c="#c2107a">
            Invitation
          </Txt>
          <path d="M-120 26Q-60 40 0 28T120 26" stroke="#f0a02a" strokeWidth={6} fill="none" strokeLinecap="round" />
          <Txt x={0} y={76} s={36} c={INKY}>
            {sub}
          </Txt>
          <Txt x={0} y={-60} s={30} c="#a8620c">
            dear Guest
          </Txt>
        </g>
        <path d="M-170 -70L-90 -112" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6 + 0.4 * sn(t, 1.2)} />
      </g>
    </g>
  );
};
export const Post: React.FC<{x: number; y: number; text: string; s?: number; a?: number; c?: string; h?: number; w?: number; arrow?: number}> = ({x, y, text, s = 1, a = 0, c = '#fffdf4', h = 230, w, arrow = 0}) => {
  const W = w || text.length * 33 + 70,
    d = arrow > 0 ? `M${-W / 2} -46H${W / 2}L${W / 2 + 46} 0L${W / 2} 46H${-W / 2}Z` : arrow < 0 ? `M${W / 2} -46H${-W / 2}L${-W / 2 - 46} 0L${-W / 2} 46H${W / 2}Z` : `M${-W / 2} -46H${W / 2}V46H${-W / 2}Z`;
  return s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} stroke={INKY} strokeWidth={8} strokeLinejoin="round">
      <ellipse cy={2} rx={50} ry={9} fill="#5a4a86" opacity=".28" stroke="none" />
      <rect x={-11} y={-h} width={22} height={h} rx={6} fill="url(#pWood)" />
      <g transform={`translate(0 ${-h - 10})`}>
        <path d={d} fill={c} />
        <Txt x={0} y={19} s={54} c={INKY}>
          {text}
        </Txt>
      </g>
    </g>
  );
};
export const Leaf: React.FC<{x: number; y: number; s?: number; a?: number; top: string; big: string; o?: number}> = ({x, y, s = 1, a = 0, top, big, o = 1}) =>
  s <= 0 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} stroke={INKY} strokeWidth={7} strokeLinejoin="round">
      <rect x={-105} y={-110} width={210} height={220} rx={20} fill="url(#pPaper)" />
      <path d="M-105 -46V-90Q-105 -110 -85 -110H85Q105 -110 105 -90V-46Z" fill="url(#pPink)" />
      {[-55, 55].map((q) => (
        <rect key={q} x={q - 8} y={-132} width={16} height={42} rx={8} fill="#fff" strokeWidth={5} />
      ))}
      <Txt x={0} y={-62} s={38}>
        {top}
      </Txt>
      <Txt x={0} y={72} s={big.length > 3 ? 66 : 118} c={INKY}>
        {big}
      </Txt>
    </g>
  );

/* ---- small parts with small jokes ---- */
export const Duck: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; flip?: boolean; ring?: boolean; lx?: number; ly?: number}> = ({t, x, y, s = 1, mood = 'calm', flip, ring = true, lx = 0, ly = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <path d="M28 -44Q22 -84 26 -104Q34 -140 66 -138Q98 -134 94 -100Q90 -74 74 -68Q70 -50 64 -14H20Z" fill="#fffdf6" />
    <path d="M-88 -46Q-104 -84 -72 -76Q-40 -70 -6 -62Q40 -60 56 -34Q56 6 0 8Q-66 6 -88 -46Z" fill="#fffdf6" />
    <path d={`M-52 -42Q-20 ${-66 + sn(t, 1.2) * 5} 14 -36Q-10 -10 -52 -42Z`} fill="#eceaf8" />
    {ring && (
      <g>
        <ellipse cx={-6} cy={-10} rx={82} ry={24} fill={PINK} />
        <path d="M-70 -12q14 14 30 17M8 8q22 -1 38 -8" stroke="#fff" strokeWidth={15} fill="none" />
      </g>
    )}
    <path d="M88 -112Q130 -114 132 -100Q126 -88 86 -90Z" fill="#ffab2e" />
    <g transform="translate(64 -104)" strokeWidth={0}>
      <Face t={t} r={74} mood={mood === 'laugh' ? 'happy2' : mood} skin="#fffdf6" ink={INKY} gap={0.19} lx={lx} ly={ly} seed={9} />
    </g>
    <ellipse cx={64} cy={-84} rx={19} ry={9} fill="#fffdf6" stroke="none" />
  </g>
);
/** an ice cube on its way to a cool holiday */
export const Ice: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; melt?: number; lx?: number; flip?: boolean; go?: number}> = ({t, x, y, s = 1, mood = 'calm', melt = 0, lx = 0, flip, go = 0}) => (
  <g transform={`translate(${x} ${y - Math.abs(sn(t, 0.36)) * 16 * go}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={70 + melt * 60} ry={11 + melt * 5} fill="#9adcf8" stroke="none" />
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 24} -26L${d * 24 + sn(t, 0.36, d * 0.25) * 14 * go} -4h${flip ? -14 : 14}`} strokeWidth={9} fill="none" />
    ))}
    <g transform={`translate(0 -22) scale(1 ${1 - melt * 0.22})`}>
      <path d={`M-56 0L-62 -96L-30 -118H66L58 -14L42 0Z`} fill="url(#pIce)" />
      <path d="M-62 -96H34L66 -118M34 -96L42 0" fill="none" strokeWidth={5} stroke="#5a93c4" />
      <path d="M-46 -80V-44" stroke="#fff" strokeWidth={9} />
      <g transform="translate(-10 -48)">
        <Face t={t} r={76} mood={mood} skin="#d4eefb" ink="#1b3c66" gap={0.29} lx={lx} seed={6} />
      </g>
      <path d="M-50 -94Q-12 -132 50 -112L34 -96Z" fill="#ff8f2e" strokeWidth={5} />
    </g>
    <path d={`M${flip ? 52 : -52} -56Q${flip ? 86 : -86} -52 ${flip ? 82 : -82} -34`} strokeWidth={8} fill="none" />
    <Bag t={t} x={flip ? 82 : -82} y={-30} s={0.34} a={sn(t, 0.7) * 10} />
  </g>
);
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; fly?: number; flip?: boolean; mood?: Mood}> = ({t, x, y, s = 1, fly = 0, flip, mood = 'calm'}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {fly < 0.5 && <path d="M-10 -6V8M12 -6V8" stroke="#e08a1a" strokeWidth={7} />}
    <path d="M-52 -34L-104 -20L-54 -10Z" fill="#2f7fd0" />
    <path d="M-60 -26Q-50 -74 0 -80Q12 -112 44 -108Q74 -100 66 -66Q60 -4 0 -2Q-50 -2 -60 -26Z" fill="#4aa6ee" />
    <path d="M-20 -8Q30 -8 44 -52Q20 -40 -10 -36Z" fill="#fff" stroke="none" />
    <path d={fly > 0.5 ? `M-24 -46Q-50 ${-46 - 90 * sn(t, 0.18)} -84 ${-46 - 120 * sn(t, 0.18)}Q-30 ${-70 - 40 * sn(t, 0.18)} 12 -48Z` : 'M-34 -46Q-10 -62 16 -44Q0 -14 -44 -18Z'} fill="#2f7fd0" />
    <path d="M66 -88L98 -78L66 -70Z" fill="#ffb52e" />
    <g transform="translate(42 -82)">
      <Face t={t} r={58} mood={mood} skin="#4aa6ee" ink="#0f2850" gap={0.2} seed={12} lx={0.4} />
    </g>
    <ellipse cx={42} cy={-66} rx={14} ry={7} fill="#4aa6ee" stroke="none" />
  </g>
);
export const Chair: React.FC<{x: number; y: number; s?: number; t: number; cushion?: number}> = ({x, y, s = 1, t, cushion = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={170} ry={20} fill="#7a5a86" opacity=".3" stroke="none" />
    <path d="M-104 -150L-116 0M104 -150L116 0M-70 -140V-14M70 -140V-14" stroke={INKY} strokeWidth={26} />
    <path d="M-104 -150L-116 0M104 -150L116 0M-70 -140V-14M70 -140V-14" stroke="#e3a45c" strokeWidth={13} />
    <path d="M-112 -160Q-136 -410 -76 -440Q0 -476 76 -440Q136 -410 112 -160Z" fill="url(#pWood)" />
    <path d="M-80 -178Q-98 -376 -56 -400Q0 -424 56 -400Q98 -376 80 -178Z" fill="url(#pPink)" />
    {[[-32, -350], [32, -350], [0, -290], [-36, -232], [36, -232]].map(([a, b]) => (
      <circle key={a + '' + b} cx={a} cy={b} r={7} fill="#ffd23a" strokeWidth={4} />
    ))}
    <path d="M-132 -178H132Q144 -140 124 -136H-124Q-144 -140 -132 -178Z" fill="url(#pWood)" />
    <g transform={`translate(0 ${-178 - (1 - cushion) * 420}) scale(${cl(cushion * 3)}) rotate(${(1 - cushion) * 40})`}>
      <path d="M-106 -2Q-122 -46 -96 -44Q0 -60 96 -44Q122 -46 106 -2Q0 10 -106 -2Z" fill="#7fd8f0" />
      <path d="M-70 -28Q0 -40 70 -28" stroke="#fff" strokeWidth={7} fill="none" />
    </g>
    {/* a garland of marigolds */}
    {[...Array(15)].map((_, i) => {
      const u = i / 14 - 0.5;
      return <circle key={i} cx={u * 220} cy={-418 + (0.25 - u * u) * 470 + sn(t, 2.2, i * 0.05) * 5} r={16} fill={i % 3 === 1 ? '#fff' : i % 2 ? '#ff9a1f' : '#ffc93a'} strokeWidth={4.5} />;
    })}
  </g>
);
/** a clay pot with opinions */
export const Pot: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; droop?: number; seed?: number}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, droop = 0, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={0} rx={84} ry={12} fill="#7a5a86" opacity=".3" stroke="none" />
    {[-1.5, -0.7, 0, 0.7, 1.5].map((q, i) => {
      const w = q * 54 + sn(t, 2.6, i * 0.2 + seed) * 6,
        h = 128 - Math.abs(q) * 26;
      const tx = w * (1 + droop * 0.7),
        ty = -136 - h * (1 - droop * 0.72),
        mx = (q * 16 + tx) / 2,
        my = Math.min((-136 + ty) / 2, ty * droop + (-136 + ty) * 0.5 * (1 - droop)) - droop * 30;
      return (
        <g key={q}>
          <path d={`M${q * 16 - 8} -136Q${mx - 27} ${my} ${tx} ${ty}Q${mx + 27} ${my + droop * 26} ${q * 16 + 8} -136Z`} fill={droop > 0.6 ? '#b9c25a' : 'url(#pLeaf)'} />
          <path d={`M${q * 16} -140Q${mx} ${my + droop * 10} ${mix(mx, tx, 0.6)} ${mix(my, ty, 0.6)}`} fill="none" strokeWidth={3.5} opacity=".5" />
        </g>
      );
    })}
    <path d="M-70 -120Q-98 -56 -48 -2H48Q98 -56 70 -120Z" fill="url(#pClay)" />
    <rect x={-80} y={-146} width={160} height={32} rx={13} fill="url(#pClay)" />
    <g transform="translate(0 -64)">
      <Face t={t} r={92} mood={mood} skin="#d47c4b" ink="#3d1709" gap={0.28} lx={lx} ly={ly} seed={seed} />
    </g>
  </g>
);
/** one rice plant; g = grown, d = drooping */
export const Rice: React.FC<{t: number; x: number; y: number; s?: number; g?: number; d?: number; seed?: number}> = ({t, x, y, s = 1, g = 1, d = 0, seed = 0}) =>
  g <= 0.02 ? null : (
    <g transform={`translate(${num(x)} ${num(y)}) scale(${s})`} strokeLinejoin="round">
      {[-2, -1, 0, 1, 2].map((q) => {
        const b = q * 24 + sn(t, 1.9, seed + q * 0.05) * 8,
          h = (112 - Math.abs(q) * 17) * g;
        return <path key={q} d={`M${q * 5 - 6} 0Q${b * 0.4} ${-h * 0.8} ${b * (1 + d * 1.6)} ${-h * (1 - d * 0.62)}Q${b * 0.8 + 10} ${-h * 0.5} ${q * 5 + 6} 0Z`} fill={d > 0.35 ? 'url(#pDry)' : 'url(#pLeaf)'} stroke={d > 0.35 ? '#8a6a2a' : '#1f6b2b'} strokeWidth={4} />;
      })}
    </g>
  );
/** the vegetable cart. up = how far the prices have climbed */
export const Cart: React.FC<{t: number; x: number; y: number; s?: number; up: number; proud?: number}> = ({t, x, y, s = 1, up, proud = 0}) => {
  const tag = (cx: number, lo: number, hi: number, i: number) => (
    <g transform={`translate(${cx} ${-250 - up * (74 + (i % 2) * 48)}) rotate(${sn(t, 1.7, i * 0.3) * 4})`}>
      <path d={`M0 40V${60 + up * (74 + (i % 2) * 48)}`} stroke={INKY} strokeWidth={8} />
      <path d="M-88 -40H58L86 0L58 40H-88Z" fill={up > 0.5 ? '#ff5f7e' : '#fffdf4'} stroke={INKY} strokeWidth={7} strokeLinejoin="round" />
      <Txt x={-12} y={17} s={44} c={up > 0.5 ? '#fff' : INKY}>
        {'Rs ' + Math.round(mix(lo, hi, cl(up)) / 5) * 5}
      </Txt>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={340} ry={20} fill="#5a4a86" opacity=".28" stroke="none" />
      <path d="M-300 -150V-560M300 -150V-560" stroke={INKY} strokeWidth={22} />
      <path d="M-300 -150V-560M300 -150V-560" stroke="#e3a45c" strokeWidth={10} />
      {[...Array(8)].map((_, i) => (
        <path key={i} d={`M${-350 + i * 87.5} -570L${-306 + i * 76.5} -650H${-229.5 + i * 76.5}L${-262.5 + i * 87.5} -570Q${-306 + i * 87.5} ${-516 + sn(t, 2, i * 0.13) * 5} ${-350 + i * 87.5} -570Z`} fill={i % 2 ? '#fff' : PINK} />
      ))}
      {tag(-190, 40, 95, 0)}
      {tag(0, 30, 80, 1)}
      {tag(190, 25, 70, 2)}
      {/* vegetables in three crates */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${-268 + i * 36} -196Q${-276 + i * 36} -262 ${-244 + i * 36} -262Q${-222 + i * 36} -250 ${-232 + i * 36} -196Z`} fill="#8a4fd0" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={'g' + i} d={`M${-254 + i * 36} -258l8 -20l10 18z`} fill="#4aa63c" strokeWidth={4} />
      ))}
      {[-62, -4, 58].map((q, i) => {
        const lead = i === 1;
        return (
          <g key={q} transform={`translate(${q} ${-216 - (lead ? proud * 34 : 0)}) scale(${lead ? 1 + proud * 0.5 : 1})`}>
            <circle r={36} fill="#ff4b3e" />
            <path d="M-18 -30L0 -26L18 -32L8 -20L0 -40L-6 -20Z" fill="#4aa63c" strokeWidth={4} />
            <ellipse cx={-14} cy={-12} rx={9} ry={5} fill="#fff" opacity=".7" stroke="none" />
            {lead && <Face t={t} r={50} mood={proud > 0.5 ? 'sly' : 'happy2'} skin="#ff4b3e" ink="#4a0c10" gap={0.27} seed={3} lx={-0.4} />}
            {lead && proud > 0.3 && <path d="M-20 -34L-24 -62L-8 -48L0 -68L8 -48L24 -62L20 -34Z" fill="url(#pGold)" strokeWidth={4} />}
          </g>
        );
      })}
      {[0, 1, 2].map((i) => (
        <g key={'c' + i} transform={`translate(${134 + i * 56} -212)`}>
          <circle r={35} fill="#8fd45a" />
          <path d="M-24 -10Q0 14 24 -10M-14 -26Q0 -6 14 -26" fill="none" strokeWidth={4} stroke="#3f8a2f" />
        </g>
      ))}
      <path d="M-330 -198H330L306 -112H-306Z" fill="url(#pWood)" />
      <path d="M-108 -198L-100 -112M108 -198L100 -112" />
      {[-190, 190].map((q) => (
        <g key={q} transform={`translate(${q} -66)`}>
          <circle r={64} fill="#fff3dc" strokeWidth={16} stroke={INKY} />
          <circle r={62} fill="none" strokeWidth={7} stroke="#e3a45c" />
          {[0, 45, 90, 135].map((g) => (
            <path key={g} d="M-54 0H54" transform={`rotate(${g})`} stroke="#b8763e" strokeWidth={8} />
          ))}
          <circle r={12} fill="url(#pGold)" strokeWidth={5} />
        </g>
      ))}
    </g>
  );
};
/** a paper lamp on a cord; hit = the moment it is knocked */
export const PaperLamp: React.FC<{t: number; x: number; y: number; s?: number; hit: number}> = ({t, x, y, s = 1, hit}) => {
  const d = t - hit,
    sw = d < 0 ? sn(t, 4) * 2 : Math.cos(d * 6) * 34 * Math.exp(-d * 0.7);
  return (
    <g transform={`translate(${x} ${y}) rotate(${sw})`} stroke={INKY} strokeLinecap="round">
      <path d="M0 -300V180" strokeWidth={6} />
      <g transform="translate(0 200)">
        <rect x={-14} y={-24} width={28} height={30} rx={6} fill="url(#pGold)" strokeWidth={5} />
        <circle cy={26} r={26} fill="#fffbe0" strokeWidth={5} />
        {d < 0 && <Shade s={s} />}
      </g>
    </g>
  );
};
export const Shade: React.FC<{x?: number; y?: number; a?: number; s?: number}> = ({x = 0, y = 0, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <path d="M-34 -30Q-126 -20 -120 34Q-112 92 -36 98H36Q112 92 120 34Q126 -20 34 -30Z" fill="url(#pPaper)" />
    <path d="M-110 8Q0 -14 110 8M-120 36Q0 22 120 36M-108 66Q0 66 108 66" fill="none" stroke="#d9b06a" strokeWidth={4} />
    <ellipse cy={-30} rx={34} ry={8} fill="#e8a631" />
    <ellipse cy={98} rx={36} ry={8} fill="#e8a631" />
  </g>
);
/** the soil, with a mouth for the first rain of the year */
export const Soil: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; gulp?: number}> = ({t, x, y, s = 1, mood = 'calm', gulp = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`scale(${1 + 0.05 * gulp} ${1 - 0.05 * gulp})`}>
      <Face t={t} r={210} mood={gulp > 0 ? 'happy2' : mood} skin="#c98a52" ink="#4a230d" gap={0.36} shut={gulp > 0.2 ? 1 : 0} seed={5} />
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 118} cy={26} rx={30} ry={17} fill="#ff8a70" opacity=".6" />
      ))}
      {gulp > 0 && <ellipse cx={0} cy={62} rx={38} ry={30 * gulp + 4} fill="#5a1f14" stroke="#4a230d" strokeWidth={7} />}
    </g>
  </g>
);
export const Ground: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 90}) => <ellipse cx={x} cy={y} rx={Math.max(4, w)} ry={Math.max(1, w * 0.14)} fill="#5a4a86" opacity=".28" />;

/** the boy walking with the closed umbrella in his near hand */
/** a shopping basket. The origin is the top of the handle, it stands on y = 214 */
export const Basket: React.FC = () => (
  <g stroke={INKY} strokeWidth={9} strokeLinejoin="round">
    <path d="M-78 104Q-70 4 0 4Q70 4 78 104" fill="none" stroke={INKY} strokeWidth={22} />
    <path d="M-78 104Q-70 4 0 4Q70 4 78 104" fill="none" stroke="#e3a45c" strokeWidth={10} />
    <path d="M-110 100H110L86 214H-86Z" fill="url(#pWood)" />
    <path d="M-102 134H102M-94 170H94M-50 104L-40 210M0 104V210M50 104L40 210" strokeWidth={5} stroke="#8a552c" fill="none" />
  </g>
);
export const Stroll: React.FC<{t: number; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; umb?: boolean; tired?: number; basket?: boolean; umbMood?: Mood; pace?: number}> = ({t, x, y, gh, mood = 'happy2', lx = 0.6, ly = 0, umb = true, tired = 0, basket, umbMood = 'happy2', pace = 0.62}) => {
  const st = Math.abs(Math.sin((t / pace) * Math.PI)),
    Y = y - st * 26 * (1 - tired * 0.6) * (gh / 800),
    a = Math.sin((t / pace) * Math.PI) * 1.6 + tired * 5,
    k = gh / 1250;
  const hx = (82 - 339) * k,
    hy = -(1234 - 712) * k;
  return (
    <g>
      <Ground x={x} y={y} w={gh * (0.24 - st * 0.04)} />
      <g transform={`translate(${x} ${Y}) rotate(${a}) scale(1 ${1 - (1 - st) * 0.018})`}>
        <Kid t={t} id="walk" x={0} y={0} gh={gh} mood={mood} lx={lx} ly={ly} />
        {umb && <Umbrella t={t} x={hx} y={hy} s={k * 1.75} a={66 + Math.sin((t / pace) * Math.PI) * 5} mood={umbMood} lx={0.6} />}
        {basket && (
          <g transform={`translate(${hx} ${hy}) scale(${k * 1.5}) rotate(${Math.sin((t / pace) * Math.PI) * 6 - a})`}>
            <Basket />
          </g>
        )}
        <clipPath id="fist">
          <path d="M20 640H140V790H20Z" />
        </clipPath>
        <g transform={`scale(${k}) translate(-339 -1234)`}>
          <g clipPath="url(#fist)">
            <Pic id="walk" x={0} y={0} w={678} />
          </g>
        </g>
      </g>
    </g>
  );
};
/** the boy holding the umbrella up in his fist */
export const HoldUp: React.FC<{t: number; x: number; y: number; gh: number; open: number; mood?: Mood; umbMood?: Mood; lx?: number; ly?: number; a?: number; s?: number; umbA?: number; umbLy?: number}> = ({t, x, y, gh, open, mood = 'calm', umbMood = 'happy2', lx = 0.4, ly = -0.5, a = 0, s = 1.35, umbA = 0, umbLy = 0}) => {
  const k = gh / 1250;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <Ground x={0} y={0} w={gh * 0.2} />
      <Umbrella t={t} x={(514 - 286.5) * k} y={-(1321 - 72) * k} s={k * s} a={umbA} open={open} mood={umbMood} ly={umbLy} />
      <Kid t={t} id="hold" x={0} y={0} gh={gh} mood={mood} lx={lx} ly={ly} />
    </g>
  );
};
/** heat rising from the ground */
export const Heat: React.FC<{t: number; y?: number; n?: number; o?: number; h?: number}> = ({t, y = 900, n = 14, o = 0.6, h = 260}) => (
  <g fill="none" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.45 + rnd(i * 3)) % 1,
        x = 60 + (i / n) * 1840 + sn(t, 2.4, rnd(i)) * 12,
        Y = y - q * h;
      return <path key={i} d={`M${num(x)} ${num(Y)}q26 -24 0 -48t0 -48`} stroke={i % 2 ? '#ffffff' : '#ffcf8a'} strokeWidth={9} opacity={Math.sin(q * Math.PI) * o} />;
    })}
  </g>
);
/** the boy running, the umbrella held up like a torch */
export const Dash: React.FC<{t: number; x: number; y: number; gh: number}> = ({t, x, y, gh}) => {
  const k = gh / 1250,
    up = Math.abs(Math.sin(t * 8.5)) * 34 * (gh / 700);
  return (
    <g>
      <Ground x={x} y={y} w={gh * 0.24 - up * 0.6} />
      <g transform={`translate(${x} ${y - up}) rotate(${Math.sin(t * 8.5) * 3})`}>
        <Umbrella t={t} x={(911 - 489) * k} y={-(1155 - 391) * k} s={k * 1.4} a={14 + Math.sin(t * 8.5) * 8} mood="laugh" />
        <Kid t={t} id="run" x={0} y={0} gh={gh} mood="laugh" lx={0.6} />
      </g>
      {[0, 1, 2].map((i) => {
        const q = (t * 2.2 + i / 3) % 1;
        return <circle key={i} cx={x - gh * 0.3 - q * 190} cy={y - 8 - q * 40} r={26 * (1 - q) + 4} fill="#fff6e6" opacity={1 - q} />;
      })}
    </g>
  );
};
