// The cast, props and sets of this film. The girl and the places are painted (pictures.json); everyone else is drawn here so that they can act.
import React from 'react';
import {Clouds, Face, Glow, KFace, Pic, Txt, back, blink, cl, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INK = '#14283a'; // the dark outline of the painted girl, used on everything that acts
const HAIR = '#16293b',
  SKIN = '#d18c5a';
const girl = {skin: '#d18c5a', brow: '#14283a', lips: '#7c2f2a', size: 1.55};
const PEOPLE = {
  give: {face: [318, 216, 46], ...girl},
  peer: {face: [612, 230, 40], ...girl, mouth: false},
  amazed: {face: [227, 226, 49], ...girl},
  relax: {face: [742, 214, 46], ...girl, tilt: -4},
  run: {face: [682, 222, 45], ...girl, tilt: 3},
  cheer: {face: [374, 212, 46], ...girl, tilt: -3},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'give');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** a jump from one place to another: gives x, y and how far through it is */
export const hop = (t: number, a: number, b: number, from: P, to: P, high: number): [number, number, number] => {
  const p = cl((t - a) / (b - a));
  return [mix(from[0], to[0], p), mix(from[1], to[1], p) - Math.sin(p * Math.PI) * high, p];
};

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => {
  const lin = (id: string, c: string[], h = false) => (
    <linearGradient id={id} x1="0" y1="0" x2={h ? '1' : '0'} y2={h ? '0' : '1'}>
      {c.map((q, i) => (
        <stop key={i} offset={i / (c.length - 1)} stopColor={q} />
      ))}
    </linearGradient>
  );
  const rad = (id: string, c: string[]) => (
    <radialGradient id={id} cx=".35" cy=".28" r=".85">
      {c.map((q, i) => (
        <stop key={i} offset={i / (c.length - 1)} stopColor={q} />
      ))}
    </radialGradient>
  );
  return (
    <defs>
      {lin('mNote', ['#a9ecb4', '#74cf8d', '#46a573'])}
      {lin('mNote2', ['#b9e6df', '#85c9c2', '#549a9c'])}
      {lin('mNote3', ['#d5e8a8', '#aacf78', '#7ba54e'])}
      {lin('mSteel', ['#eaf5f5', '#9dbcc2', '#5f8791', '#8fb0b7'])}
      {lin('mTeal', ['#4fa3a8', '#2b7582', '#174a5c'])}
      {lin('mBrass', ['#ffe9a0', '#e5a834', '#9a6216'])}
      {lin('mCoral', ['#ff9d86', '#ee6a57', '#b03e38'])}
      {lin('mYellow', ['#ffe98a', '#ffc933', '#e0920f'])}
      {lin('mCream', ['#fffaf0', '#f8e7c6', '#d9b98a'])}
      {lin('mWood', ['#c98a52', '#a4673a', '#744322'])}
      {lin('mBark', ['#5c3b26', '#9a6a44', '#7a5033', '#4a2e1d'], true)}
      {lin('mFire', ['#7a1d10', '#e2571d', '#ffc24a'])}
      {lin('mSnow', ['#ffffff', '#e4f1fb', '#a9c9e2'])}
      {lin('mIce', ['#e9fbff', '#a8dcf2', '#5fa7cf'])}
      {rad('mGold', ['#fff6b4', '#ffd23f', '#e8930f'])}
      {rad('mBread', ['#ffe0a0', '#e9a24c', '#a85f22'])}
      {rad('mBall', ['#ffffff', '#e6f2fb', '#9dbfdc'])}
      {rad('mDark', ['#cfd6f2', '#8d93c4', '#4a4a82'])}
      {rad('mIn', ['#21506a', '#123247', '#0a1f30'])}
    </defs>
  );
};
/** the rupee sign, drawn as strokes about 1 unit tall around its middle */
export const Rupee: React.FC<{x: number; y: number; s: number; c?: string; w?: number}> = ({x, y, s, c = '#fff', w = 0.13}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-.34 -.44H.34M-.34 -.2H.34M-.34 -.44H-.08Q.18 -.42 .18 -.2Q.18 .06 -.1 .06H-.3L.2 .5" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);
/** an arm or a leg: a bent tube with an outline */
export const Limb: React.FC<{a: P; b: P; k?: number; w: number; c: string; o?: number}> = ({a, b, k = 0, w, c, o = 0.16}) => {
  const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * k,
    my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * k,
    d = `M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={w * (1 + 2 * o)} />
      <path d={d} stroke={c} strokeWidth={w} />
    </g>
  );
};
export const Glove: React.FC<{x: number; y: number; s?: number; a?: number; d?: number; c?: string}> = ({x, y, s = 1, a = 0, d = 1, c = '#fff'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${d * s} ${s})`} fill={c} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <ellipse cx={-3} cy={-9} rx={4.6} ry={8} transform="rotate(-24)" />
    <circle r={11} />
    <path d="M4 -6q5 1 6 4M5 0q4 1 5 4" fill="none" strokeWidth={2} strokeLinecap="round" />
  </g>
);

/* ---- hats ---- */
export type HatId = 'night' | 'helmet' | 'guard' | 'top' | 'none';
export const Hat: React.FC<{t: number; id: HatId; seed?: number; c?: string}> = ({t, id, seed = 0, c}) => {
  const w = sn(t, 2.2, seed) * 5;
  if (id === 'none') return null;
  return (
    <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
      {id === 'night' && (
        <g>
          <path d={`M-46 0Q-40 -44 -6 -70Q40 -96 ${92 + w} -58Q${116 + w} -40 ${112 + w} ${6 + w}Q${92 + w} -34 62 -40Q48 -30 46 0Z`} fill="#4b63b8" />
          <path d={`M-30 -14Q-22 -46 8 -62`} stroke="#8fa4ea" strokeWidth={7} fill="none" strokeLinecap="round" />
          {[[8, -26, 1], [38, -58, 0.9], [72, -58, 0.7]].map(([a, b, k], i) => (
            <path key={i} d="M0 -9L3 -3L9 0L3 3L0 9L-3 3L-9 0L-3 -3Z" fill="#ffe27a" stroke="none" transform={`translate(${a} ${b}) scale(${k})`} />
          ))}
          <circle cx={112 + w} cy={14 + w} r={13} fill="#ffd23f" />
          <rect x={-52} y={-9} width={104} height={19} rx={9} fill="#8fa4ea" />
        </g>
      )}
      {id === 'helmet' && (
        <g>
          <path d="M-46 -2Q-46 -50 0 -52Q46 -50 46 -2Z" fill={c || 'url(#mYellow)'} />
          <path d="M-13 -50Q-15 -24 -14 -4H14Q15 -24 13 -50Q0 -58 -13 -50Z" fill={c || '#ffdf6b'} />
          <path d="M-34 -18Q-32 -36 -20 -42" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity=".8" />
          <rect x={-58} y={-7} width={116} height={13} rx={6.5} fill={c || '#f0a91c'} />
        </g>
      )}
      {id === 'guard' && (
        <g>
          <path d="M-52 -34Q0 -64 52 -34L42 -8H-42Z" fill="#24507a" />
          <rect x={-43} y={-16} width={86} height={14} fill="#173655" />
          <path d="M-42 -2Q0 -10 42 -2Q34 12 0 12Q-34 12 -42 -2Z" fill="#0f2233" />
          <circle cy={-30} r={9} fill="url(#mGold)" strokeWidth={3} />
        </g>
      )}
      {id === 'top' && (
        <g>
          <path d="M-32 0L-38 -70Q0 -78 38 -70L32 0Z" fill="#23305c" />
          <path d="M-26 -10L-30 -62" stroke="#5a6bb0" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M-33 -18Q0 -10 33 -18L32 -2H-32Z" fill="#ee6a57" />
          <ellipse rx={58} ry={10} fill="#23305c" />
        </g>
      )}
    </g>
  );
};

/* ---- the hero: a banknote. x, y = the ground between its feet; about 140 tall at s = 1. Hands are given from the middle of the ground ---- */
export type Hero = {
  t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; hat?: HatId; go?: number; pace?: number; dir?: number; tip?: number;
  lh?: P; rh?: P; lean?: number; up?: number; seed?: number; tint?: 1 | 2 | 3; shut?: number; legs?: P[]; hatUp?: number; bag?: boolean; helmet?: string; shadow?: boolean; squash?: number;
};
export const Note: React.FC<Hero> = ({
  t, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, hat = 'none', go = 0, pace = 2.2, dir = 1, tip = 0, lh, rh, lean = 0, up = 0, seed = 0, tint = 1, shut = 0, legs, hatUp = 0, bag, helmet, shadow = true, squash = 0,
}) => {
  if (s <= 0.02) return null;
  const ph = (t * pace + rnd(seed * 3.3 + 0.4)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * (6 + tip * 8) * go + Math.abs(sn(t, 2, rnd(seed))) * 2 * (1 - go),
    q = 9 * sn(t, 1.7, rnd(seed)) + go * 7 * Math.sin(ph),
    body = (k: number) => `M${-88 * k} ${-48 * k}C${-40 * k} ${-48 * k - q} ${40 * k} ${-48 * k + q} ${88 * k} ${-48 * k}L${88 * k} ${50 * k}C${40 * k} ${50 * k + q} ${-40 * k} ${50 * k - q} ${-88 * k} ${50 * k}Z`,
    foot = (d: number): P => {
      const g = ph + (d > 0 ? Math.PI : 0);
      return legs ? legs[d > 0 ? 1 : 0] : [d * 27 + dir * Math.sin(g) * 25 * go, -Math.max(0, Math.cos(g)) * (17 + tip * 22) * go - 6];
    },
    hand = (d: number): P => (d < 0 ? lh : rh) || [d * 106 + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 13 * go * dir, -56 - bob + sn(t, 1.9, d * 0.2) * 3 - tip * 34],
    laugh = mood === 'laugh' ? Math.abs(sn(t, 0.5)) * 4 : 0,
    skin = ['', '#80d596', '#8fcfc8', '#b4d584'][tint];
  return (
    <g transform={`translate(${x} ${y - up * s}) scale(${s})`}>
      {shadow && <ellipse cy={2 + up} rx={Math.max(20, 84 - up * 0.12)} ry={11} fill="#0c1826" opacity={0.32 * cl(1 - up / 500)} />}
      <g transform={`rotate(${lean}) scale(${1 + squash * 0.18} ${1 - squash * 0.22})`}>
        {[-1, 1].map((d) => {
          const f = foot(d);
          return (
            <g key={d}>
              <Limb a={[d * 27, -42 - bob]} b={[f[0], f[1] - 6]} k={legs ? 0.12 : -0.12 * dir * go} w={9} c="#3c9468" o={0.36} />
              <path transform={`translate(${f[0]} ${f[1] + 6})`} d={dir > 0 ? 'M-12 0V-15Q-11 -19 -2 -18Q6 -13 15 -12Q22 -8 20 0Z' : 'M12 0V-15Q11 -19 2 -18Q-6 -13 -15 -12Q-22 -8 -20 0Z'} fill="#ee6a57" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            </g>
          );
        })}
        {bag && (
          <g transform={`translate(${-dir * 74} ${-122 - bob}) rotate(${-dir * 24 + sn(t, 0.9) * 5})`}>
            <rect x={-70} y={-5} width={140} height={9} rx={4} fill="#a4673a" stroke={INK} strokeWidth={3.5} />
            <path d={`M${-dir * 62 - 24} 4Q${-dir * 62 - 40} 44 ${-dir * 62} 46Q${-dir * 62 + 40} 44 ${-dir * 62 + 24} 4Q${-dir * 62} -14 ${-dir * 62 - 24} 4Z`} fill="url(#mCoral)" stroke={INK} strokeWidth={4} />
            {[-12, 10].map((d) => (
              <circle key={d} cx={-dir * 62 + d} cy={18 + d} r={5} fill="#fff3d8" />
            ))}
          </g>
        )}
        <g transform={`translate(0 ${-92 - bob - laugh}) rotate(${go * Math.sin(ph) * 3 * dir})`}>
          <path d={body(1)} fill={`url(#mNote${tint === 1 ? '' : tint})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={body(0.86)} fill="none" stroke="#fff" strokeWidth={3} opacity=".55" strokeDasharray="1 7" strokeLinecap="round" />
          <circle cx={-61} cy={-16} r={15} fill="#24705a" />
          <Rupee x={-61} y={-16} s={20} c="#e9ffe4" w={0.14} />
          <Txt x={52} y={39} s={21} c="#1d5f4b">
            1000
          </Txt>
          <path d="M-74 36Q-62 22 -50 36T-26 36" stroke="#24705a" strokeWidth={3.5} fill="none" opacity=".55" strokeLinecap="round" />
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * 41} cy={10} rx={9} ry={6} fill="#ff8f7a" opacity=".55" />
          ))}
          <g transform="translate(0 -6)">
            <Face t={t} r={80} mood={mood} lx={lx} ly={ly} skin={skin} ink={INK} seed={seed + 0.6} shut={shut} />
          </g>
          <g transform={`translate(${hat === 'night' ? -8 : 0} ${-50 - hatUp}) rotate(${-4 + sn(t, 2.7) * 1.5 + hatUp * 0.05})`}>
            <Hat t={t} id={hat} seed={seed} c={helmet} />
          </g>
        </g>
        {[-1, 1].map((d) => {
          const h = hand(d);
          return (
            <g key={d}>
              <Limb a={[d * 86, -90 - bob]} b={h} k={d * (h[1] < -110 ? -0.2 : 0.22)} w={9} c="#5cba80" o={0.36} />
              <Glove x={h[0]} y={h[1]} d={d} a={h[1] < -100 ? 0 : 180 * (d > 0 ? 1 : -1)} />
            </g>
          );
        })}
      </g>
    </g>
  );
};
export const Zzz: React.FC<{t: number; x: number; y: number; s?: number; c?: string}> = ({t, x, y, s = 1, c = '#cfe8ff'}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.38 + i / 3) % 1;
      return (
        <g key={i} transform={`translate(${x + q * 90 * s + sn(t, 1.9, i * 0.3) * 10} ${y - q * 130 * s}) rotate(${-14 + q * 30})`}>
          <Txt x={0} y={0} s={(26 + q * 44) * s} c={c} o={Math.sin(q * Math.PI)}>
            z
          </Txt>
        </g>
      );
    })}
  </g>
);

/* ---- interest: a small gold coin child, about 78 tall at s = 1 ---- */
export const CoinKid: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'joy' | 'calm' | 'wow' | 'sleep' | 'sly'; look?: number; ly?: number; go?: number; pace?: number; dir?: number; up?: number; seed?: number; lh?: P; rh?: P; bib?: boolean; lean?: number; plain?: boolean; shadow?: boolean}> = ({
  t, x, y, s = 1, mood = 'calm', look = 0.3, ly = 0, go = 0, pace = 3, dir = 1, up = 0, seed = 0, lh, rh, bib, lean = 0, plain, shadow = true,
}) => {
  if (s <= 0.01) return null;
  const ph = (t * pace + rnd(seed * 2.7)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 5 * go + Math.abs(sn(t, 1.5, rnd(seed))) * 2,
    shut = mood === 'sleep' ? 1 : blink(t, rnd(seed) * 2),
    e = mood === 'wow' ? 1.25 : 1,
    lift = mood === 'joy' ? 1 : 0;
  return (
    <g transform={`translate(${x} ${y - up * s}) scale(${s}) rotate(${lean})`}>
      {shadow && <ellipse cy={1 + up} rx={Math.max(8, 24 - up * 0.1)} ry={5} fill="#0c1826" opacity={0.3 * cl(1 - up / 260)} />}
      {[-1, 1].map((d) => {
        const g = ph + (d > 0 ? Math.PI : 0),
          fx = d * 9 + dir * Math.sin(g) * 11 * go,
          fy = -Math.max(0, Math.cos(g)) * 8 * go,
          h = (d < 0 ? lh : rh) || ([d * mix(34, 36, lift), mix(-26, -66, lift) - bob + sn(t, 0.55, rnd(seed) + d * 0.2) * (lift ? 5 : 2)] as P);
        return (
          <g key={d} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={`M${d * 9} ${-20 - bob}L${fx} ${fy - 5}`} stroke={INK} strokeWidth={6} />
            <path d={`M${fx - 7} ${fy}Q${fx - 6} ${fy - 9} ${fx + dir * 2} ${fy - 8}Q${fx + dir * 11} ${fy - 6} ${fx + dir * 10} ${fy}Z`} fill="#3f8fb8" stroke={INK} strokeWidth={2.6} />
            <path d={`M${d * 24} ${-40 - bob}Q${d * 33} ${(-40 - bob + h[1]) / 2} ${h[0]} ${h[1]}`} stroke={INK} strokeWidth={5.5} />
            <circle cx={h[0]} cy={h[1]} r={5.5} fill="#fff" stroke={INK} strokeWidth={2.4} />
          </g>
        );
      })}
      <g transform={`translate(0 ${-44 - bob})`} strokeLinecap="round" strokeLinejoin="round">
        {!plain && <path d={`M-2 -26Q-8 -40 4 -42Q14 -42 10 -33M2 -27Q10 -36 16 -30`} stroke={INK} strokeWidth={3.6} fill="none" />}
        <circle r={28} fill="url(#mGold)" stroke={INK} strokeWidth={4} />
        <circle r={22.5} fill="none" stroke="#c77a10" strokeWidth={2} opacity=".55" />
        <ellipse cx={-11} cy={-17} rx={7} ry={3.6} fill="#fff" opacity=".85" transform="rotate(-28 -11 -17)" />
        {[-9, 9].map((d) =>
          shut > 0.6 || mood === 'joy' ? (
            <path key={d} d={`M${d - 5} ${mood === 'joy' ? 0 : -3}q5 ${mood === 'joy' ? -8 : 5} 10 0`} stroke={INK} strokeWidth={3.2} fill="none" />
          ) : (
            <g key={d}>
              <ellipse cx={d} cy={-3} rx={6.6 * e} ry={7.8 * e} fill="#fff" stroke={INK} strokeWidth={1.6} />
              <circle cx={d + look * 2.4} cy={-2.4 + ly * 2.6} r={4} fill={INK} />
              <circle cx={d + look * 2.4 + 1.4} cy={-4 + ly * 2.6} r={1.3} fill="#fff" />
            </g>
          ),
        )}
        {[-17, 17].map((d) => (
          <ellipse key={d} cx={d} cy={7} rx={4.4} ry={3} fill="#ff7a5c" opacity=".6" />
        ))}
        {mood === 'joy' ? (
          <path d="M-8 7Q0 20 8 7Z" fill="#8a2f22" stroke={INK} strokeWidth={2} />
        ) : mood === 'wow' ? (
          <ellipse cy={12} rx={3.6} ry={5} fill={INK} />
        ) : (
          <path d={mood === 'sleep' ? 'M-3 11h6' : 'M-6 8Q0 14 6 8'} stroke={INK} strokeWidth={2.8} fill="none" />
        )}
        {bib && (
          <g>
            <path d="M-17 17Q0 28 17 17L13 34Q0 40 -13 34Z" fill="#fff" stroke={INK} strokeWidth={2.6} />
            <circle cy={28} r={3.4} fill="#ee6a57" />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---- the bank: a kindly old safe with a moustache. x, y = the ground; about 420 tall. open = the round door in its belly ---- */
export const BELLY: P = [0, -142];
export const Bank: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; open?: number; lh?: P; rh?: P; lean?: number; up?: number; inside?: any; flip?: boolean; front?: any; squash?: number}> = ({
  t, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, open = 0, lh, rh, lean = 0, up = 0, inside, front, squash = 0,
}) => {
  const br = sn(t, 2.6) * 2,
    hand = (d: number): P => (d < 0 ? lh : rh) || [d * 196, -118 + sn(t, 2.4, d * 0.25) * 6],
    w = mix(1, -0.42, open);
  return (
    <g transform={`translate(${x} ${y - up}) scale(${s})`}>
      <ellipse cy={4 + up / s} rx={170} ry={18} fill="#0c1826" opacity=".34" />
      <g transform={`rotate(${lean}) scale(${1 + squash * 0.1} ${1 - squash * 0.12})`} strokeLinejoin="round">
        {[-1, 1].map((d) => (
          <path key={d} d={`M${d * 96 - 30} 0Q${d * 96 - 30} -34 ${d * 96} -36Q${d * 96 + 30} -34 ${d * 96 + 30} 0Z`} fill="url(#mBrass)" stroke={INK} strokeWidth={6} />
        ))}
        <rect x={-152} y={-346 - br} width={304} height={326 + br} rx={38} fill="url(#mTeal)" stroke={INK} strokeWidth={8} />
        <rect x={-134} y={-328 - br} width={268} height={290 + br} rx={26} fill="none" stroke="#7cc4c4" strokeWidth={5} opacity=".6" />
        <path d={`M-120 ${-300 - br}Q-118 ${-318 - br} -96 ${-318 - br}H-30`} stroke="#dffaf5" strokeWidth={9} strokeLinecap="round" fill="none" opacity=".8" />
        {[-1, 1].flatMap((d) => [-306, -60].map((yy) => <circle key={d + ',' + yy} cx={d * 118} cy={yy} r={8} fill="url(#mBrass)" stroke={INK} strokeWidth={3} />))}
        {/* face */}
        <g transform={`translate(0 ${-262 - br})`}>
          <Face t={t} r={118} mood={mood === 'laugh' ? 'happy2' : mood} lx={lx} ly={ly} skin="#3a8c94" ink={INK} seed={5} gap={0.3} shut={mood === 'laugh' ? 1 : 0} />
          <path d="M-60 14 h44 M16 14 h44" stroke="none" />
          <ellipse cy={13} rx={15} ry={11} fill="#ee8a6a" stroke={INK} strokeWidth={5} />
          <g transform={`translate(0 34) rotate(${sn(t, 1.3) * 2})`}>
            <path d="M0 -8Q-26 -24 -52 -4Q-66 6 -82 -6Q-74 26 -44 22Q-16 20 0 4Q16 20 44 22Q74 26 82 -6Q66 6 52 -4Q26 -24 0 -8Z" fill="#fffaf0" stroke={INK} strokeWidth={5} />
          </g>
        </g>
        {/* belly */}
        <g transform={`translate(${BELLY[0]} ${BELLY[1]})`}>
          <circle r={86} fill="url(#mBrass)" stroke={INK} strokeWidth={6} />
          <circle r={70} fill="url(#mIn)" stroke={INK} strokeWidth={5} />
          {open > 0.05 && (
            <g>
              <clipPath id="belly">
                <circle r={67} />
              </clipPath>
              <g clipPath="url(#belly)">
                <Glow x={0} y={20} r={120} c="#ffcf6a" o={0.8 * open} />
                {inside}
              </g>
            </g>
          )}
          <g transform={`translate(-80 0) scale(${w} 1) translate(80 0)`}>
            <circle r={78} fill="url(#mSteel)" stroke={INK} strokeWidth={6} />
            <circle r={58} fill="none" stroke="#5f8791" strokeWidth={5} />
            {w > 0 && (
              <g transform={`rotate(${open * 200 + sn(t, 5) * 8})`}>
                {[0, 60, 120].map((g) => (
                  <rect key={g} x={-46} y={-6} width={92} height={12} rx={6} fill="url(#mBrass)" stroke={INK} strokeWidth={4} transform={`rotate(${g})`} />
                ))}
                <circle r={17} fill="url(#mBrass)" stroke={INK} strokeWidth={5} />
              </g>
            )}
          </g>
        </g>
        {/* cap with a badge */}
        <g transform={`translate(0 ${-346 - br}) rotate(${sn(t, 3.1) * 1.2})`} stroke={INK} strokeWidth={7}>
          <path d="M-122 -52Q0 -104 122 -52L104 0H-104Z" fill="#23456b" />
          <path d="M-100 -58Q-50 -76 -10 -78" stroke="#5d8fc0" strokeWidth={8} fill="none" strokeLinecap="round" />
          <rect x={-76} y={-52} width={152} height={48} rx={12} fill="url(#mBrass)" strokeWidth={5} />
          <g stroke="none">
            <Txt x={0} y={-14} s={38} c="#3a2400">
              BANK
            </Txt>
          </g>
          <path d="M-106 -2Q0 -20 106 -2Q86 24 0 24Q-86 24 -106 -2Z" fill="#122338" />
        </g>
        {front}
        {[-1, 1].map((d) => {
          const h = hand(d);
          return (
            <g key={d}>
              <Limb a={[d * 150, -206]} b={h} k={d * (h[1] < -230 ? -0.22 : 0.24)} w={24} c="#3a8c94" o={0.26} />
              <Glove x={h[0]} y={h[1]} s={2.5} d={d} a={h[1] < -200 ? 0 : 180 * d} />
            </g>
          );
        })}
      </g>
    </g>
  );
};

/* ---- grown-ups, drawn to match the painted girl. Units are the girl's own pixels: she is 1425 tall, they are about 1640. ---- */
export type Look = {shirt: string; shade: string; legs: string; shoe: string; hair: 'bun' | 'short' | 'long' | 'grey' | 'none'; hat?: 'chef' | 'turban' | 'cap' | 'none'; apron?: string; tache?: boolean; long?: boolean; skin?: string; hatC?: string; glasses?: boolean; dupatta?: string; bag?: boolean};
export const LOOKS: Record<string, Look> = {
  baker: {shirt: '#ee6a57', shade: '#c14a40', legs: '#2f7f8c', shoe: HAIR, hair: 'bun', hat: 'chef', apron: '#fff6e2', long: true},
  farmer: {shirt: '#fff3da', shade: '#d9c39a', legs: '#5f8fb8', shoe: '#7a4a28', hair: 'short', hat: 'turban', tache: true, long: true, skin: '#bd7848', hatC: '#ee6a57'},
  tailor: {shirt: '#3f8fb8', shade: '#2b688c', legs: '#e8d3ab', shoe: HAIR, hair: 'grey', glasses: true, tache: true, skin: '#c98556'},
  aunty: {shirt: '#9a5bb0', shade: '#733e88', legs: '#ffd23f', shoe: '#7a4a28', hair: 'long', dupatta: '#ffd23f', long: true, skin: '#c98556'},
  uncle: {shirt: '#ffc933', shade: '#d99a1c', legs: '#37506e', shoe: HAIR, hair: 'short', skin: '#b87444', bag: true},
  didi: {shirt: '#2fa08e', shade: '#1f7567', legs: '#fff3da', shoe: '#b03e38', hair: 'long', long: true, skin: '#d99a68'},
};
const HANDX = 26;
export const Adult: React.FC<{t: number; x: number; y: number; h: number; look: Look; mood?: Mood; lx?: number; ly?: number; flip?: boolean; lh?: P; rh?: P; go?: number; pace?: number; seed?: number; lean?: number; up?: number; o?: number; hold?: any; back?: any}> = ({
  t, x, y, h, look: K, mood = 'happy2', lx = 0.4, ly = 0, flip, lh, rh, go = 0, pace = 1.6, seed = 0, lean = 0, up = 0, hold, back: behind,
}) => {
  const k = h / 1640,
    skin = K.skin || SKIN,
    ph = (t * pace + rnd(seed)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 26 * go + (sn(t, 2.8, rnd(seed)) + 1) * 5 * (1 - go),
    hem = K.long ? -500 : -640,
    foot = (d: number): P => {
      const g = ph + (d > 0 ? Math.PI : 0);
      return [d * 74 + 10 + Math.sin(g) * 120 * go, -58 - Math.max(0, Math.cos(g)) * 70 * go];
    },
    hand = (d: number): P => (d < 0 ? lh : rh) || [d * 210 + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 90 * go, -690 + sn(t, 2.8, rnd(seed)) * 8],
    grey = K.hair === 'grey',
    hair = grey ? '#b9c3cc' : HAIR;
  const arm = (d: number) => {
    const s: P = [d * 108, -1082 - bob],
      e = hand(d),
      dx = e[0] - s[0],
      dy = e[1] - s[1],
      len = Math.min(Math.hypot(dx, dy), 455),
      B = Math.sqrt(Math.max(0, 230 * 230 - (len / 2) ** 2)),
      n = Math.hypot(dx, dy) || 1,
      hx = s[0] + (dx / n) * len,
      hy = s[1] + (dy / n) * len,
      two = [-1, 1].map((q): P => [(s[0] + hx) / 2 - (dy / n) * B * q, (s[1] + hy) / 2 + (dx / n) * B * q]),
      // a hanging arm bends outwards, a lifted one bends down
      sc = (q: P) => (dy > 260 ? q[0] * d : q[1]),
      el = sc(two[0]) > sc(two[1]) ? two[0] : two[1],
      mid: P = [mix(s[0], el[0], 0.6), mix(s[1], el[1], 0.6)];
    return (
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M${s[0]} ${s[1]}L${el[0]} ${el[1]}L${hx} ${hy}`} stroke={INK} strokeWidth={84} />
        <path d={`M${s[0]} ${s[1]}L${el[0]} ${el[1]}L${hx} ${hy}`} stroke={skin} strokeWidth={62} />
        <path d={`M${s[0]} ${s[1]}L${mid[0]} ${mid[1]}`} stroke={INK} strokeWidth={118} />
        <path d={`M${s[0]} ${s[1]}L${mid[0]} ${mid[1]}`} stroke={d < 0 ? K.shade : K.shirt} strokeWidth={96} />
        <g transform={`translate(${hx} ${hy}) rotate(${(Math.atan2(hy - el[1], hx - el[0]) * 180) / Math.PI}) scale(1 ${d})`} stroke={INK} strokeWidth={10} fill={skin}>
          <path d={`M-16 -36Q18 -46 46 -34Q74 -30 72 -14Q80 0 70 12Q70 30 44 34Q12 42 -16 34Z`} />
          <path d="M-4 -34Q10 -66 34 -62Q46 -56 36 -42Q26 -30 20 -20" />
          <path d="M44 -12H70M42 12H68" strokeWidth={7} />
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y - up}) scale(${flip ? -k : k} ${k}) rotate(${lean})`}>
      <ellipse cx={10} cy={6 + up / k} rx={230} ry={30} fill="#0c1826" opacity=".32" />
      {behind}
      {[-1, 1].map((d) => {
        const f = foot(d);
        return (
          <g key={d}>
            <Limb a={[d * 62 + 4, -660 - bob]} b={f} k={-0.06 * go} w={92} c={K.legs} o={0.12} />
            <path transform={`translate(${f[0]} ${f[1] + 58})`} d="M-58 0Q-66 -84 -8 -86Q34 -80 66 -56Q108 -38 104 0Z" fill={K.shoe} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          </g>
        );
      })}
      {arm(-1)}
      {K.hair === 'long' && <path d={`M-150 ${-1420 - bob}Q-226 ${-1180 - bob} -168 ${-960 - bob}Q-90 ${-930 - bob} -40 ${-1010 - bob}L60 ${-1300 - bob}Z`} fill={hair} stroke={INK} strokeWidth={10} />}
      <g transform={`translate(0 ${-bob})`} strokeLinejoin="round" strokeLinecap="round">
        <path d={`M-150 -1100Q-120 -1148 -50 -1154H60Q126 -1148 150 -1100L168 -760L${K.long ? 214 : 176} ${hem + bob * 0.6}Q10 ${hem + 44 + bob * 0.6} ${K.long ? -194 : -164} ${hem + bob * 0.6}L-156 -760Z`} fill={K.shirt} stroke={INK} strokeWidth={12} />
        <path d={`M-140 -1080L-146 -760L${K.long ? -184 : -154} ${hem - 4 + bob * 0.6}Q-120 ${hem + 18 + bob * 0.6} -90 ${hem + 22 + bob * 0.6}Q-70 -800 -96 -1060Z`} fill={K.shade} opacity=".75" />
        {K.apron && (
          <g stroke={INK} strokeWidth={10}>
            <path d={`M-72 -1060Q6 -1030 84 -1060L104 -830L156 ${hem - 50}Q10 ${hem + 4} -132 ${hem - 50}L-92 -830Z`} fill={K.apron} />
            <path d="M-72 -1060L-54 -1146M84 -1060L66 -1146M-92 -830Q6 -800 104 -830" fill="none" />
            <path d="M-46 -770H66L58 -660Q10 -640 -38 -660Z" fill="#f3dfb8" strokeWidth={8} />
            <ellipse cx={96} cy={-610} rx={18} ry={12} fill="#fff" stroke="none" />
          </g>
        )}
        {K.dupatta && <path d={`M-134 -1122Q0 -960 150 -1110L166 -1010Q20 -850 -146 -1010Z`} fill={K.dupatta} stroke={INK} strokeWidth={10} />}
        {!K.apron && !K.dupatta && (
          <g stroke={INK} strokeWidth={8} fill="none">
            <path d="M6 -1120V-900" />
            {[-1060, -990, -920].map((q) => (
              <circle key={q} cx={26} cy={q} r={7} fill={INK} stroke="none" />
            ))}
          </g>
        )}
        {K.bag && <path d="M-130 -1120L150 -760" stroke="#7a4a28" strokeWidth={26} />}
        <path d="M-46 -1190H58V-1136Q6 -1092 -46 -1136Z" fill={skin} stroke={INK} strokeWidth={11} />
        <path d="M-41 -1186H53V-1158Q0 -1136 -41 -1166Z" fill="#a8623f" opacity=".7" />
        <g transform={`translate(14 -1312) rotate(${sn(t, 3.7, rnd(seed)) * 1.4 + go * Math.sin(ph) * 2})`}>
          {K.hair === 'bun' && <circle cx={-168} cy={-30} r={66} fill={hair} stroke={INK} strokeWidth={10} />}
          {K.hair !== 'none' && <path d={`M-150 ${K.hair === 'short' || grey ? 60 : 110}Q-190 -150 -30 -212Q130 -222 158 -60Q166 20 140 ${K.hair === 'long' ? 110 : 40}Z`} fill={hair} stroke={INK} strokeWidth={10} />}
          <path d="M-104 -70Q-112 70 -40 132Q10 168 70 128Q122 82 122 -10Q122 -90 96 -128Q10 -176 -84 -124Z" fill={skin} stroke={INK} strokeWidth={9} />
          <path d="M-108 -14Q-150 -36 -152 8Q-150 46 -106 40Z" fill={skin} stroke={INK} strokeWidth={9} />
          {K.hair !== 'none' && <path d={`M-122 -20Q-128 -150 -30 -186Q96 -206 128 -84Q70 -92 34 -124Q-20 -66 -92 -56Q-104 -40 -108 -14Z`} fill={hair} />}
          <g transform="translate(24 -8) scale(1.6)">
            <KFace t={t} cx={0} cy={0} g={30} mood={mood} lx={lx} ly={ly} skin={skin} bc={grey ? '#8d98a3' : HAIR} seed={rnd(seed) * 3} mc="#7c2f2a" />
          </g>
          {K.glasses && (
            <g fill="#fff" fillOpacity=".18" stroke={INK} strokeWidth={8}>
              <circle cx={-26} cy={-6} r={38} />
              <circle cx={74} cy={-6} r={38} />
              <path d="M12 -8H36M-64 -10L-108 -18" />
            </g>
          )}
          {K.tache && <path d="M24 42Q-4 28 -26 46Q-42 56 -52 46Q-44 74 -14 70Q12 68 24 54Q36 68 62 70Q92 74 100 46Q90 56 74 46Q52 28 24 42Z" fill={grey ? '#dfe6ea' : HAIR} stroke={INK} strokeWidth={5} />}
          {K.hat === 'chef' && (
            <g stroke={INK} strokeWidth={11} transform={`translate(0 -108) rotate(${-5 + sn(t, 1.7) * 1.6})`}>
              <path d="M-96 -40Q-190 -70 -160 -160Q-130 -226 -58 -200Q-30 -262 40 -246Q90 -236 100 -194Q180 -204 186 -124Q184 -60 116 -40Z" fill="#fffdf6" />
              <path d="M-60 -60Q-72 -110 -54 -146M12 -60Q10 -120 22 -168M78 -60Q92 -104 84 -138" fill="none" stroke="#d6cdbb" strokeWidth={9} />
              <path d="M-108 -48Q8 -20 124 -48L118 20Q8 46 -104 20Z" fill="#fff6e2" />
            </g>
          )}
          {K.hat === 'turban' && (
            <g stroke={INK} strokeWidth={10} transform="translate(4 -112)">
              <path d="M-146 10Q-176 -110 -40 -130Q120 -150 146 -30Q150 6 122 20Q10 -40 -146 10Z" fill={K.hatC} />
              <path d="M-140 -14Q-40 -90 138 -44M-120 -76Q-20 -110 118 -88M-150 6Q-70 -30 -6 -26" fill="none" stroke="#a83a33" strokeWidth={9} />
              <path d="M-140 -40Q-200 -50 -206 14Q-170 30 -146 0Z" fill={K.hatC} />
            </g>
          )}
        </g>
      </g>
      {hold}
      {arm(1)}
    </g>
  );
};
/** where a point of the rig lands in the world (hand = the palm a bit beyond the wrist) */
export const onAdult = (x: number, y: number, h: number, p: P, flip = false): P => [x + ((flip ? -1 : 1) * (p[0] + HANDX) * h) / 1640, y + (p[1] * h) / 1640];

/* ---- the girl holding our note instead of the painted one ---- */
const HAND = 'M-40 -40H700V395H735L744 404L742 416L728 428L708 440L712 455L735 452L770 442L772 456L764 470L754 494L738 502L705 506L660 540H940V1460H-40Z',
  THUMB = 'M640 440L690 402L728 398L744 404L744 416L728 429L704 440L690 470Z',
  FINGERS = 'M712 458L735 450L770 442L772 456L764 470L754 494L738 502L712 498Z';
export const GIVE: P = [812, 402];
export const Give: React.FC<{t: number; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; a?: number; children?: any}> = ({t, x, y, gh, mood = 'happy2', lx = 0.6, ly = 0, flip, a = 0, children}) => {
  const k = gh / 1425,
    id = `gv${Math.round(gh)}${flip ? 'f' : ''}`,
    T = `translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(-455 -1425)`;
  return (
    <g transform={T}>
      <defs>
        <clipPath id={id}>
          <path d={HAND} />
        </clipPath>
        <clipPath id={id + 't'}>
          <path d={THUMB} />
          <path d={FINGERS} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <Kid t={t} id="give" x={455} y={1425} gh={1425} mood={mood} lx={lx} ly={ly} />
      </g>
      {children && (
        <g>
          {children}
          <g clipPath={`url(#${id}t)`}>
            <Pic id="give" x={0} y={0} w={910} />
          </g>
        </g>
      )}
    </g>
  );
};

/* ---- a bed for a banknote. x, y = the floor under its middle; 380 wide. who = the note is in it, peek = how far its eyes come up ---- */
export const Bed: React.FC<{t: number; x: number; y: number; s?: number; who?: boolean; mood?: Mood; shut?: number; lift?: number; lx?: number; rise?: number; children?: any; flat?: number}> = ({t, x, y, s = 1, who = true, mood = 'calm', shut = 1, lift = 0, lx = 0, rise = 0, children, flat = 0}) => {
  const b = who ? sn(t, 3.2) * 5 : 0,
    f = 1 - flat;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={4} rx={230} ry={18} fill="#081420" opacity=".45" />
      <g stroke={INK} strokeWidth={6}>
        <path d="M-206 0V-196Q-206 -226 -178 -226H-172V0Z" fill="url(#mBrass)" />
        <circle cx={-190} cy={-236} r={16} fill="url(#mGold)" />
        <rect x={-190} y={-104} width={380} height={52} rx={12} fill="#fff6e2" />
        <rect x={-196} y={-58} width={392} height={30} rx={8} fill="url(#mWood)" />
        <path d="M-172 -100Q-184 -158 -120 -160Q-30 -168 -26 -130Q-22 -100 -40 -98Z" fill="#fffdf6" />
      </g>
      <path d="M-150 -138Q-120 -150 -84 -146" stroke="#cfdbe2" strokeWidth={5} fill="none" />
      {who && (
        <g transform={`translate(-66 ${-146 - rise * 40 + b * 0.5}) rotate(${-9 + rise * 9})`}>
          <g transform="translate(0 92)">
            <Note t={t} x={0} y={0} mood={mood} shut={shut} hat="night" lx={lx} lh={[-70, -70]} rh={[70, -70]} legs={[[-20, -20], [20, -20]]} shadow={false} />
          </g>
        </g>
      )}
      {children}
      <g transform={`rotate(${-lift * 74} 176 -90)`}>
        <path d={`M-168 -96Q-166 ${-124 - b} -110 ${-126 - b}Q-20 ${-134 - b * 1.4} 60 ${-104 - 30 * f - b * 0.7}Q150 ${-90 - 44 * f} 184 -96V-44Q0 -30 -168 -44Z`} fill="url(#mTeal)" stroke={INK} strokeWidth={6} />
        <path d={`M-168 -96Q-166 ${-124 - b} -110 ${-126 - b}Q-20 ${-134 - b * 1.4} 60 ${-104 - 30 * f - b * 0.7}Q150 ${-90 - 44 * f} 184 -96L183 -76Q150 ${-70 - 44 * f} 60 ${-84 - 30 * f - b * 0.7}Q-20 ${-112 - b * 1.4} -110 ${-104 - b}Q-150 ${-102 - b} -167 -76Z`} fill="#fff3d8" stroke={INK} strokeWidth={5} />
        {[-120, -60, 0, 60, 120].map((q, i) => (
          <path key={q} d="M0 -9L3 -3L9 0L3 3L0 9L-3 3L-9 0L-3 -3Z" fill={i % 2 ? '#ffd23f' : '#ff9d86'} transform={`translate(${q} ${-68 + (i % 2) * 12}) scale(1.3)`} />
        ))}
      </g>
      <g stroke={INK} strokeWidth={6}>
        <path d="M172 0V-136Q172 -160 194 -160Q210 -160 210 -136V0Z" fill="url(#mBrass)" />
        <circle cx={191} cy={-168} r={14} fill="url(#mGold)" />
      </g>
    </g>
  );
};

/* ---- bread, and an oven that talks. x, y = the floor; 520 wide, 600 tall. open = its mouth ---- */
export const Loaf: React.FC<{x: number; y: number; s?: number; a?: number; k?: number}> = ({x, y, s = 1, a = 0, k = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    {k % 3 === 0 ? (
      <g>
        <path d="M-58 22Q-72 -12 -40 -26Q0 -40 40 -26Q72 -12 58 22Q0 32 -58 22Z" fill="url(#mBread)" />
        <path d="M-28 -22q10 14 4 26M0 -26q10 14 4 28M28 -22q10 14 4 24" fill="none" stroke="#fff0c4" strokeWidth={6} />
      </g>
    ) : k % 3 === 1 ? (
      <g>
        <path d="M-84 8Q-88 -14 -60 -14Q0 -24 60 -14Q88 -14 84 8Q40 22 0 20Q-40 22 -84 8Z" fill="url(#mBread)" />
        <path d="M-50 -12l14 20M-18 -16l14 22M14 -16l14 22M46 -12l12 18" fill="none" stroke="#fff0c4" strokeWidth={6} />
      </g>
    ) : (
      <g>
        <path d="M-36 24Q-52 -4 -30 -22Q0 -42 30 -22Q52 -4 36 24Q0 32 -36 24Z" fill="url(#mBread)" />
        <path d="M-18 -12Q0 -24 18 -12" fill="none" stroke="#fff0c4" strokeWidth={6} />
      </g>
    )}
  </g>
);
export const Steam: React.FC<{t: number; x: number; y: number; s?: number; n?: number; o?: number; c?: string; w?: number}> = ({t, x, y, s = 1, n = 5, o = 0.6, c = '#fff', w = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.55 + i / n) % 1;
      return <circle key={i} cx={x + sn(t, 2.1, i * 0.37) * 16 * s + q * w} cy={y - q * 190 * s} r={(12 + q * 34) * s} fill={c} opacity={o * Math.sin(q * Math.PI)} />;
    })}
  </g>
);
export const Oven: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; open?: number; squash?: number; lean?: number; ly?: number}> = ({t, x, y, s = 1, mood = 'happy2', lx = 0, ly = 0, open = 0, squash = 0, lean = 0}) => {
  const w = 270 + open * 14,
    top = -300,
    H = 90 + open * 100;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + squash * 0.16)} ${s * (1 - squash * 0.22)}) rotate(${lean})`} stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={6} rx={290} ry={24} fill="#0c1826" opacity=".36" stroke="none" />
      <rect x={96} y={-760} width={86} height={210} fill="url(#mSteel)" />
      <rect x={82} y={-776} width={114} height={34} rx={10} fill="url(#mBrass)" />
      {[-200, 200].map((d) => (
        <path key={d} d={`M${d - 28} 0L${d - 20} -56H${d + 20}L${d + 28} 0Z`} fill="url(#mBrass)" />
      ))}
      <rect x={-252} y={-548} width={504} height={506} rx={40} fill="url(#mCream)" />
      <rect x={-274} y={-580} width={548} height={50} rx={18} fill="url(#mTeal)" />
      <path d="M-226 -510V-250" stroke="#fff" strokeWidth={12} opacity=".85" />
      <rect x={-252} y={-96} width={504} height={54} fill="url(#mTeal)" />
      <g transform="translate(0 -440)" stroke="none">
        {[-1, 1].map((d) => {
          const shut = blink(t, 1.3) > 0.5 || mood === 'laugh',
            wow = mood === 'shock' ? 1.22 : 1;
          return (
            <g key={d} transform={`translate(${d * 72} -14)`} stroke={INK} strokeWidth={7} strokeLinecap="round">
              {shut ? (
                <path d="M-30 8Q0 -26 30 8" fill="none" />
              ) : (
                <g>
                  <ellipse rx={32 * wow} ry={40 * wow} fill="#fff" />
                  <circle cx={lx * 13} cy={4 + ly * 16} r={17} fill={INK} stroke="none" />
                  <circle cx={lx * 13 + 6} cy={-3 + ly * 16} r={6} fill="#fff" stroke="none" />
                </g>
              )}
              <path d={`M-28 ${-58 * wow}Q0 ${-74 * wow} 28 ${-58 * wow}`} fill="none" />
            </g>
          );
        })}
      </g>
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 188} -386) rotate(${sn(t, 1.6, d * 0.2) * 40})`}>
          <circle r={27} fill="url(#mCoral)" strokeWidth={6} />
          <path d="M0 -18V-4" stroke="#fff" strokeWidth={7} />
        </g>
      ))}
      {/* the mouth is the oven door */}
      <path d={`M${-w / 2} ${top}Q0 ${top - 34} ${w / 2} ${top}V${top + H}Q0 ${top + H + 34} ${-w / 2} ${top + H}Z`} fill="url(#mFire)" />
      {[0, 1, 2, 3, 4].map((i) => {
        const q = 0.6 + 0.4 * Math.abs(sn(t, 0.7, i * 0.23));
        return <path key={i} d={`M${-104 + i * 52 - 22} ${top + H + 12}Q${-104 + i * 52} ${top + H + 12 - 88 * q} ${-104 + i * 52 + 22} ${top + H + 12}Z`} fill={i % 2 ? '#ffd23f' : '#ff9a3c'} stroke="none" />;
      })}
      {open < 0.3 && <Loaf x={0} y={top + 44} s={0.9} />}
      <g transform={`translate(0 ${top + H + 24})`}>
        <path d={`M${-w / 2 - 8} -10Q0 26 ${w / 2 + 8} -10V${12 + open * 10}Q0 ${48 + open * 10} ${-w / 2 - 8} ${12 + open * 10}Z`} fill="url(#mSteel)" />
      </g>
    </g>
  );
};

/* ---- a tractor, driving right. x, y = the ground under its middle; 560 long ---- */
export const Tractor: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; driver?: any; rider?: any}> = ({t, x, y, s = 1, roll = 0, driver, rider}) => {
  const j = sn(t, 0.19) * 3,
    wheel = (cx: number, r: number) => (
      <g transform={`translate(${cx} ${-r}) rotate(${(roll / r) * 57.3})`}>
        <circle r={r} fill="#2a3440" stroke={INK} strokeWidth={8} />
        {[...Array(12)].map((_, i) => (
          <rect key={i} x={-8} y={-r - 5} width={16} height={18} rx={4} fill="#2a3440" stroke={INK} strokeWidth={4} transform={`rotate(${i * 30})`} />
        ))}
        <circle r={r * 0.58} fill="url(#mYellow)" stroke={INK} strokeWidth={7} />
        {[0, 72, 144, 216, 288].map((g) => (
          <circle key={g} cx={r * 0.34} r={r * 0.09} fill={INK} transform={`rotate(${g})`} />
        ))}
        <circle r={r * 0.15} fill="url(#mSteel)" stroke={INK} strokeWidth={5} />
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={6} rx={320} ry={22} fill="#0c1826" opacity=".34" />
      <g transform={`translate(0 ${j})`} stroke={INK} strokeWidth={8}>
        <rect x={86} y={-392} width={22} height={130} rx={8} fill="url(#mSteel)" />
        <path d="M-226 -190Q-220 -316 -120 -316H-60V-120H-226Z" fill="url(#mCoral)" />
        <g stroke="none" strokeWidth={1}>
          {driver}
        </g>
        <path d="M-70 -278H216Q258 -276 262 -230V-120H-70Z" fill="url(#mCoral)" />
        <path d="M-40 -258H196" stroke="#ffd3c6" strokeWidth={10} opacity=".9" />
        <path d="M20 -226H150M20 -200H150M20 -174H150" strokeWidth={7} opacity=".5" />
        <rect x={236} y={-236} width={34} height={96} rx={8} fill="url(#mSteel)" />
        <circle cx={246} cy={-254} r={22} fill="#fff6c8" />
        <path d="M-62 -290L-26 -356" strokeWidth={14} />
        <ellipse cx={-22} cy={-360} rx={14} ry={42} fill="none" strokeWidth={12} transform="rotate(28 -22 -360)" />
        <g stroke="none" strokeWidth={1}>
          {rider}
        </g>
      </g>
      <Steam t={t} x={97} y={-400 + j} s={0.7} c="#dfe6ea" w={-90} />
      {wheel(-128, 128)}
      {wheel(186, 78)}
    </g>
  );
};

/* ---- a rubber band: a loan always pulls home. slack = how much it hangs ---- */
export const Band: React.FC<{a: P; b: P; slack?: number; t: number; hum?: number}> = ({a, b, slack = 40, t, hum = 0}) => {
  const d = `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + slack + Math.sin(t * 60) * hum} ${b[0]} ${b[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={17} />
      <path d={d} stroke="#ee6a57" strokeWidth={10} />
      <path d={d} stroke="#ffc2b0" strokeWidth={3} transform="translate(0 -2)" />
    </g>
  );
};
/* a luggage label */
export const LabelTag: React.FC<{x: number; y: number; s?: number; a?: number; children: string; c?: string}> = ({x, y, s = 1, a = 0, children, c = '#fff3d8'}) => {
  const w = children.length * 31 + 72;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <path d={`M0 0L26 -30H${w}V30H26Z`} fill={c} stroke={INK} strokeWidth={6} />
      <circle cx={26} r={8} fill={INK} />
      <Txt x={(w + 40) / 2} y={15} s={42} c={INK}>
        {children}
      </Txt>
    </g>
  );
};

/* ---- a hanging board that counts money. value is already written out: '1,060' ---- */
export const Board: React.FC<{t: number; x: number; y: number; s?: number; title: string; value: string; bump?: number; rope?: number; c?: string; w?: number}> = ({t, x, y, s = 1, title, value, bump = 0, rope = 300, c = '#fff', w: w0}) => {
  const dw = 58,
    W = [...value].reduce((n, ch) => n + (/[,.]/.test(ch) ? 26 : dw), 0),
    w = w0 || Math.max(430, W + 150);
  let X = -W / 2 + 26;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 3.4) * 1.2 + bump * 3 * Math.sin(t * 26)} 0 ${-rope})`} strokeLinejoin="round">
      <path d={`M${-w * 0.36} -100L${-w * 0.36} ${-rope - 100}M${w * 0.36} -100L${w * 0.36} ${-rope - 100}`} stroke={INK} strokeWidth={14} />
      <path d={`M${-w * 0.36} -100L${-w * 0.36} ${-rope - 100}M${w * 0.36} -100L${w * 0.36} ${-rope - 100}`} stroke="#e0c08a" strokeWidth={7} />
      <rect x={-w / 2} y={-110} width={w} height={212} rx={26} fill="url(#mWood)" stroke={INK} strokeWidth={8} />
      <path d={`M${-w / 2 + 24} -88H${w / 2 - 60}`} stroke="#eabf8c" strokeWidth={6} strokeLinecap="round" opacity=".7" />
      <Txt x={0} y={-50} s={44} c="#fff3d8">
        {title}
      </Txt>
      <rect x={-w / 2 + 22} y={-32} width={w - 44} height={112} rx={16} fill="#10283a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 24) scale(${1 + bump * 0.12})`}>
        <Rupee x={-W / 2 - 14} y={0} s={56} c="#ffd23f" w={0.15} />
        {[...value].map((ch, i) => {
          const cw = /[,.]/.test(ch) ? 26 : dw,
            cx = X + cw / 2;
          X += cw;
          return (
            <Txt key={i} x={cx} y={28} s={80} c={c}>
              {ch}
            </Txt>
          );
        })}
      </g>
    </g>
  );
};

/* ---- the snowball: r is worked out from the money, a = how far it has turned. dark = it is a debt, with a face that grins ---- */
export const Ball: React.FC<{t: number; x: number; y: number; r: number; a?: number; dark?: number; awake?: number; lx?: number; ly?: number; mad?: number}> = ({t, x, y, r, a = 0, dark = 0, awake = 0, lx = 0, ly = 0, mad = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`} strokeLinecap="round" strokeLinejoin="round">
    <circle r={100} fill="url(#mBall)" stroke={INK} strokeWidth={600 / r} />
    {dark > 0 && <circle r={98} fill="url(#mDark)" opacity={dark} />}
    <g transform={`rotate(${a})`} fill="none" stroke={dark > 0.5 ? '#3b3a72' : '#8db4d4'} strokeWidth={5} opacity=".75">
      <path d="M-70 -30Q-40 -76 10 -74M74 10Q64 60 14 76M-52 44Q-30 66 -6 64M34 -52Q54 -44 60 -22" />
      <path d="M-30 -8q10 -10 22 -6M20 26q12 4 20 -8" />
      {[[-58, 6], [38, 46], [6, -44], [-14, 34], [58, -4]].map(([p, q], i) => (
        <circle key={i} cx={p} cy={q} r={4 + (i % 3) * 2} fill="#fff" stroke="none" />
      ))}
    </g>
    <ellipse cx={-38} cy={-54} rx={26} ry={13} fill="#fff" opacity=".9" transform="rotate(-34 -38 -54)" />
    {awake > 0 && (
      <g transform={`scale(1 ${mix(0.1, 1, cl(awake))})`}>
        <Face t={t} r={120} mood="sly" lx={lx} ly={ly} skin="#8086ba" ink="#1a1740" gap={0.32} seed={9} />
        <path d={`M-46 24Q0 ${46 + mad * 26} 46 24Q40 ${58 + mad * 34} 0 ${60 + mad * 36}Q-40 ${58 + mad * 34} -46 24Z`} fill="#1a1740" stroke="#1a1740" strokeWidth={4} />
        <path d={`M-38 31L-28 46L-18 36L-8 50L2 39L12 50L22 36L31 45L39 30Q0 48 -38 31Z`} fill="#fff" />
      </g>
    )}
  </g>
);
export const Pine: React.FC<{x: number; y: number; s?: number; dark?: number; seed?: number; t: number}> = ({x, y, s = 1, dark = 0, seed = 0, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) skewX(${sn(t, 4, rnd(seed)) * 1.2 + dark * 5})`} stroke={dark ? '#0d1530' : '#17364a'} strokeWidth={5} strokeLinejoin="round">
    <rect x={-13} y={-60} width={26} height={66} fill="#6a4630" />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(0 ${-40 - i * 82}) scale(${1 - i * 0.22})`}>
        <path d="M-116 0Q-60 -30 0 -140Q60 -30 116 0Q88 6 66 -6Q40 16 14 0Q-14 18 -40 0Q-70 14 -116 0Z" fill={dark ? '#27406a' : '#2f7a78'} />
        <path d="M-66 -46Q-24 -84 0 -140Q24 -84 66 -46Q40 -30 24 -46Q0 -24 -20 -44Q-42 -30 -66 -46Z" fill={dark ? '#aeb9e2' : '#ffffff'} stroke="none" />
      </g>
    ))}
  </g>
);
/** snow in the air. v < 0 blows to the left */
export const Snow: React.FC<{t: number; n?: number; v?: number; o?: number; fall?: number}> = ({t, n = 70, v = 40, o = 0.9, fall = 110}) => (
  <g fill="#fff" opacity={o}>
    {[...Array(n)].map((_, i) => {
      const k = 0.5 + rnd(i * 3.1),
        w = (q: number, m: number) => ((q % m) + m) % m;
      return <circle key={i} cx={w(rnd(i) * 2000 + v * k * t + sn(t, 3 + k, i) * 18, 2000) - 40} cy={w(rnd(i * 7) * 1140 + fall * k * t, 1140) - 30} r={3 + 5 * k} opacity={0.4 + 0.5 * rnd(i * 5)} />;
    })}
  </g>
);

/* ---- two trees and a hammock. x, y = the ground under the middle; 1500 wide ---- */
const Leaves: React.FC<{t: number; x: number; y: number; s: number; seed: number; snow: number; bloom: number}> = ({t, x, y, s, seed, snow, bloom}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 4.6, rnd(seed)) * 1.6})`}>
    {(
      [
        ['#24401f', 40, 9, 0],
        ['#3f7038', 40, 0, 0],
        ['#5f9445', 32, -12, 40],
        ['#86b552', 24, -30, 70],
        ['#b9d870', 14, -48, 92],
      ] as [string, number, number, number][]
    ).map(([c, n, dy, cut], w) => (
      <g key={w} fill={c}>
        {[...Array(n)].map((_, i) => {
          const g = rnd(i * 1.7 + seed) * Math.PI * 2,
            q = Math.sqrt(rnd(i * 3.3 + seed)),
            r = 44 + rnd(i * 5.1 + seed) * 34 - w * 5 + (w === 0 ? 14 : 0);
          return <circle key={i} cx={Math.cos(g) * q * (225 - cut * 0.7) - w * 5} cy={Math.sin(g) * q * (128 - cut * 0.5) + dy} r={r} />;
        })}
      </g>
    ))}
    {snow > 0 && <path d="M-256 0Q-220 -96 -150 -90Q-110 -176 0 -150Q100 -190 160 -96Q250 -90 268 10Q230 -20 200 10Q160 -40 110 -14Q70 -60 10 -30Q-40 -60 -80 -20Q-130 -44 -170 -4Q-210 -26 -256 0Z" fill="#fff" opacity={snow} />}
    {bloom > 0 &&
      [...Array(16)].map((_, i) => (
        <g key={i} transform={`translate(${(rnd(i * 2 + seed) - 0.5) * 440} ${(rnd(i * 4 + seed) - 0.6) * 230}) scale(${bloom})`}>
          {[0, 72, 144, 216, 288].map((g) => (
            <circle key={g} cx={0} cy={-11} r={10} fill="#ffb3c4" transform={`rotate(${g})`} />
          ))}
          <circle r={7} fill="#ffd23f" />
        </g>
      ))}
  </g>
);
export const Hammock: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; shut?: number; snow?: number; bloom?: number; leaf?: number; sway?: number; shades?: boolean; trees?: boolean; children?: any; lx?: number}> = ({t, x, y, s = 1, mood = 'calm', shut = 1, snow = 0, bloom = 0, leaf = 0, sway = 1, shades, trees = true, children, lx = 0}) => {
  const g = sn(t, 3.8) * 3.2 * sway,
    trunk = (d: number) => (
      <g>
        <path d={`M${d * 560 - 46} 6Q${d * 560 - 26} -200 ${d * 560 - 30} -560H${d * 560 + 30}Q${d * 560 + 22} -200 ${d * 560 + 58} 6Q${d * 560} 22 ${d * 560 - 46} 6Z`} fill="url(#mBark)" stroke="#2f1d12" strokeWidth={7} strokeLinejoin="round" />
        <path d={`M${d * 560 - 8} -40Q${d * 560 - 14} -160 ${d * 560 - 6} -250M${d * 560 + 12} -300Q${d * 560 + 6} -400 ${d * 560 + 10} -470`} stroke="#4a2e1d" strokeWidth={5} fill="none" strokeLinecap="round" />
        <g transform={`translate(${d * 560} -330)`}>
          {[-8, 4, 16].map((q) => (
            <rect key={q} x={-34} y={q} width={68} height={9} rx={4} fill="#f0d9a8" stroke="#2f1d12" strokeWidth={3} />
          ))}
        </g>
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={330} ry={22} fill="#122a14" opacity=".3" />
      {trees && trunk(-1)}
      {trees && trunk(1)}
      <g transform={`rotate(${g} 0 -620)`}>
        <g fill="none" stroke="#2f1d12" strokeLinecap="round">
          {[-1, 1].flatMap((d) => [0, 1, 2, 3].map((i) => <path key={d + ',' + i} d={`M${d * 536} -326L${d * (386 - i * 2)} ${-268 + i * 26}`} strokeWidth={5} />))}
        </g>
        <path d="M-392 -276Q-250 -110 20 -96Q290 -110 392 -276L384 -180Q260 -40 0 -36Q-260 -40 -384 -180Z" fill="#b5483f" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <g transform="translate(10 -50) rotate(27)">
          <Kid t={t} id="relax" x={0} y={84} gh={540} mood={mood} shut={shut} lx={lx} />
          {shades && (
            <g transform="translate(75 -276) rotate(-4)" fill="#14283a" stroke="#14283a" strokeWidth={5} strokeLinejoin="round">
              <path d="M-50 -10H34" strokeWidth={6} />
              <path d="M-46 -12H-12Q-12 14 -28 14Q-46 14 -46 -12ZM-2 -12H34Q34 14 16 14Q-2 14 -2 -12Z" />
              <path d="M-40 -6L-30 4M4 -6L14 4" stroke="#7fc4e0" strokeWidth={4} />
            </g>
          )}
        </g>
        <path d="M-392 -276Q-380 -190 -250 -118Q-60 -40 80 -62Q300 -100 392 -276Q396 -150 270 -72Q130 10 -20 2Q-230 -10 -330 -112Q-388 -180 -392 -276Z" fill="url(#mCoral)" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-350 -176Q-210 -40 0 -32Q210 -40 350 -170" stroke="#ffe0a8" strokeWidth={15} fill="none" strokeDasharray="30 16" />
        <path d="M-290 -86Q-150 -16 0 -14Q160 -18 280 -92" stroke="#ffd23f" strokeWidth={9} fill="none" />
        {snow > 0 && (
          <g opacity={cl(snow * 2)} fill="url(#mSnow)" stroke="#8fb2cc" strokeWidth={4}>
            <path d={`M-300 -110Q-200 ${-130 - 60 * snow} -90 ${-110 - 60 * snow}Q30 ${-110 - 50 * snow} 120 -70Q0 -30 -120 -50Q-240 -70 -300 -110Z`} />
            <path transform="translate(16 88)" d={`M118 -388Q160 ${-420 - 60 * snow} 214 ${-412 - 50 * snow}Q286 ${-400 - 30 * snow} 292 -352Q250 -386 200 -384Q160 -388 118 -388Z`} />
          </g>
        )}
        {leaf > 0 &&
          [[-150, -150, 20], [20, -190, -30], [206, -322, 10], [-40, -96, 60]].map(([a, b, r], i) => (
            <path key={i} d="M-24 0Q0 -20 26 0Q0 20 -24 0ZM-24 0H20" transform={`translate(${a} ${b}) rotate(${r}) scale(${popIn(t, 0) * cl(leaf * 4 - i)})`} fill={i % 2 ? '#e8862e' : '#d8503a'} stroke={INK} strokeWidth={4} />
          ))}
        {bloom > 0 &&
          [[-190, -140], [-60, -150], [262, -318], [196, -334], [60, -90]].map(([a, b], i) => (
            <g key={i} transform={`translate(${a} ${b}) scale(${bloom * 1.5})`}>
              {[0, 72, 144, 216, 288].map((q) => (
                <circle key={q} cy={-10} r={9} fill="#ff9db4" stroke={INK} strokeWidth={2} transform={`rotate(${q})`} />
              ))}
              <circle r={7} fill="#ffd23f" />
            </g>
          ))}
        {children}
      </g>
      {trees && <Leaves t={t} x={-560} y={-640} s={1.25} seed={3} snow={snow} bloom={bloom} />}
      {trees && <Leaves t={t} x={560} y={-650} s={1.2} seed={8} snow={snow} bloom={bloom} />}
    </g>
  );
};

/* ---- the brass and glass post pipe of the bank: money goes up with a thwup ---- */
export const Tube: React.FC<{t: number; x: number; y0: number; y1: number; w?: number; suck?: number; children?: any}> = ({t, x, y0, y1, w = 210, suck = 0, children}) => (
  <g strokeLinejoin="round">
    <rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill="#0d3040" opacity=".34" />
    {children}
    {suck > 0 &&
      [...Array(9)].map((_, i) => {
        const q = (t * 2.6 + rnd(i)) % 1;
        return <rect key={i} x={x - w / 2 + 20 + rnd(i * 3) * (w - 40)} y={mix(y1 - 60, y0, q)} width={5} height={70} rx={3} fill="#fff" opacity={0.7 * suck * Math.sin(q * Math.PI)} />;
      })}
    <rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill="#bfeaf2" opacity=".18" stroke={INK} strokeWidth={8} />
    <rect x={x - w / 2 + 16} y={y0} width={20} height={y1 - y0} fill="#fff" opacity=".45" />
    <rect x={x + w / 2 - 30} y={y0} width={9} height={y1 - y0} fill="#fff" opacity=".3" />
    <rect x={x - w / 2 - 22} y={y1 - 34} width={w + 44} height={52} rx={14} fill="url(#mBrass)" stroke={INK} strokeWidth={7} />
    <rect x={x - w / 2 - 14} y={(y0 + y1) / 2 - 130} width={w + 28} height={34} rx={10} fill="url(#mBrass)" stroke={INK} strokeWidth={6} />
  </g>
);
/* lamps, dust and warm light that make the bank breathe */
export const Shafts: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g style={{mixBlendMode: 'screen'}} fill="#ffe7ac">
    {[[300, 0.17], [860, 0.2], [1430, 0.17]].map(([x, k], i) => (
      <polygon key={i} points={`${x},120 ${x + 210},120 ${x + 520 + sn(t, 9, i * 0.3) * 40},1080 ${x + 120 + sn(t, 9, i * 0.3) * 40},1080`} opacity={o * k * (0.75 + 0.25 * sn(t, 5, i * 0.31))} />
    ))}
  </g>
);
export {Clouds};
/** the girl bending down with her hands round her eyes: no face shows behind the hands */
export const Peer: React.FC<{t: number; x: number; y: number; gh: number; flip?: boolean; a?: number}> = ({t, x, y, gh, flip, a = 0}) => {
  const k = gh / 1425;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.4) * 0.005)}) translate(-382 -1262)`}>
      <Pic id="peer" x={0} y={0} w={765} />
    </g>
  );
};
/* things notes work with */
export const Barrow: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; children?: any}> = ({x, y, s = 1, roll = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={20} cy={4} rx={120} ry={12} fill="#0c1826" opacity=".3" stroke="none" />
    <path d="M-150 -78L-60 -62L96 -34M-40 -60L-64 -8" stroke={INK} strokeWidth={15} fill="none" />
    <path d="M-150 -78L-60 -62L96 -34M-40 -60L-64 -8" stroke="#c98a52" strokeWidth={6} fill="none" />
    {children}
    <path d="M-84 -122H110L74 -46H-40Z" fill="url(#mCoral)" />
    <path d="M-66 -108H88" stroke="#ffd3c6" strokeWidth={6} />
    <g transform={`translate(98 -32) rotate(${roll})`}>
      <circle r={31} fill="#2a3440" />
      <circle r={16} fill="url(#mYellow)" strokeWidth={4} />
      <path d="M-14 0H14M0 -14V14" strokeWidth={4} />
    </g>
  </g>
);
export const Duster: React.FC<{t: number; x: number; y: number; a?: number; s?: number}> = ({t, x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-8} y={-10} width={16} height={104} rx={8} fill="url(#mWood)" />
    {[-40, -20, 0, 20, 40].map((q, i) => (
      <ellipse key={q} cx={0} cy={-50} rx={19} ry={50} fill={['#ffd23f', '#ff9d86', '#fff6e2', '#ff9d86', '#ffd23f'][i]} transform={`rotate(${q + sn(t, 0.4, i * 0.2) * 6} 0 0)`} />
    ))}
  </g>
);
/** true height: k pixels stand for one rupee. A pillar of ice with a note frozen into every thousand */
export const Pillar: React.FC<{t: number; x: number; y: number; h: number; unit: number; w?: number}> = ({t, x, y, h, unit, w = 170}) => {
  if (h < 2) return null;
  const id = `pl${Math.round(x)}`;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={2} rx={w * 0.72} ry={13} fill="#3d6d94" opacity=".4" />
      <clipPath id={id}>
        <rect x={-w / 2} y={-h} width={w} height={h} rx={10} />
      </clipPath>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill="url(#mIce)" opacity=".94" />
      <g clipPath={`url(#${id})`}>
        {[...Array(Math.ceil(h / unit))].map((_, i) => (
          <g key={i} transform={`translate(0 ${-unit * (i + 0.5)}) scale(${unit / 112})`}>
            <rect x={-68} y={-36} width={136} height={72} rx={6} fill="url(#mNote)" stroke={INK} strokeWidth={4} />
            <circle cx={-42} cy={-10} r={14} fill="#24705a" />
            <Rupee x={-42} y={-10} s={18} />
            <Txt x={26} y={18} s={30} c="#1d5f4b">
              1000
            </Txt>
            <path d="M-86 -56H86" stroke="#fff" strokeWidth={4} opacity=".9" />
          </g>
        ))}
        <rect x={-w / 2 + 12} y={-h} width={16} height={h} fill="#fff" opacity=".5" />
        <path d={`M${w / 2 - 60} ${-h}L${w / 2} ${-h + 60}V${-h + 130}L${w / 2 - 130} ${-h}Z`} fill="#fff" opacity={0.3 + 0.1 * sn(t, 2)} />
      </g>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill="none" stroke={INK} strokeWidth={6} />
    </g>
  );
};
/** a snowy slope that goes on for ever: height at x is y0 + k * x; dir -1 falls to the left */
export const Slope: React.FC<{x0: number; x1: number; g: (x: number) => number; dark?: number; track?: [number, number]}> = ({x0, x1, g, dark = 0, track}) => {
  const st = 60,
    a = Math.floor(x0 / st),
    n = Math.ceil((x1 - x0) / st) + 2,
    pts = [...Array(n)].map((_, i) => [(a + i) * st, g((a + i) * st)] as P);
  const c = dark ? ['#aab4e0', '#6f79b4', '#dfe4fb'] : ['#fdfeff', '#a9cbe6', '#ffffff'];
  return (
    <g>
      <defs>
        <linearGradient id={dark ? 'slD' : 'sl'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c[0]} />
          <stop offset="1" stopColor={c[1]} />
        </linearGradient>
      </defs>
      <path d={`M${pts.map((p) => p.join(' ')).join('L')}L${pts[n - 1][0]} ${pts[n - 1][1] + 1500}L${pts[0][0]} ${pts[0][1] + 1500}Z`} fill={`url(#${dark ? 'slD' : 'sl'})`} stroke={dark ? '#2a2c5c' : '#5d8fb5'} strokeWidth={7} strokeLinejoin="round" />
      {pts.map(([x, y], i) => {
        const q = a + i,
          r = rnd(q * 1.3);
        return (
          <g key={q}>
            <path d={`M${x + r * 50} ${y + 46 + rnd(q * 3) * 330}q${40 + r * 50} ${-14 + r * 10} ${90 + r * 90} 12`} stroke={c[2]} strokeWidth={8} fill="none" strokeLinecap="round" opacity=".9" />
            {q % 3 === 0 && <path d={`M${x + 20} ${y + 90 + rnd(q * 5) * 250}q30 14 70 8`} stroke={dark ? '#4d558f' : '#7fb0d3'} strokeWidth={7} fill="none" strokeLinecap="round" opacity=".6" />}
          </g>
        );
      })}
      {track && track[1] > track[0] && (
        <path d={`M${track[0]} ${g(track[0]) + 16}L${track[1]} ${g(track[1]) + 16}`} stroke={dark ? '#4d558f' : '#8fbbdc'} strokeWidth={26} strokeLinecap="round" opacity=".55" />
      )}
    </g>
  );
};
/** a small painted sign on a stick or a string */
export const Placard: React.FC<{x: number; y: number; s?: number; a?: number; c?: string; fg?: string; children: string; stick?: number}> = ({x, y, s = 1, a = 0, c = '#fff3d8', fg = INK, children, stick = 0}) => {
  const w = children.length * 34 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      {stick > 0 && <rect x={-8} y={30} width={16} height={stick} rx={6} fill="url(#mWood)" />}
      <rect x={-w / 2} y={-40} width={w} height={80} rx={12} fill={c} />
      <g stroke="none">
        <Txt x={0} y={17} s={48} c={fg}>
          {children}
        </Txt>
      </g>
    </g>
  );
};
