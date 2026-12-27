// The cast, props and sets of this film. The two people and the places are painted (pictures.json); everything that is measured is drawn here, from numbers.
// One rule holds everywhere: `u` is how many pixels stand for one centimetre, and every length is written in centimetres.
import React from 'react';
import {Arc, Coin, Eye, Face, KFace, Layer, Pic, Place, Txt, back, blink, cl, eio, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';

export const HIS = 25, // his foot
  YOURS = 20, // your foot
  WANTED = 8 * HIS, // 200: the space Grandfather paced out
  SHORT = 8 * YOURS, // 160: the bed that was made
  TORN = 10; // the tape starts here
export const INK = '#3b2416',
  NAVY = '#1c2f55',
  RED = '#e8392f',
  BLUE = '#2f8fdc',
  SKIN = '#c98b5b';
const SKIN2 = '#a96c40';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/** colours that shade the round things; put one <Paint/> in every scene */
const G: React.FC<{id: string; s: [number, string][]; h?: boolean}> = ({id, s, h}) => (
  <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>
    {s.map(([o, c]) => (
      <stop key={o} offset={o} stopColor={c} />
    ))}
  </linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G id="wWood" s={[[0, '#f7c987'], [0.5, '#e6a75f'], [1, '#c98242']]} />
    <G id="wWoodH" h s={[[0, '#f9d298'], [0.5, '#e6a75f'], [1, '#c07a3c']]} />
    <G id="wCloth" s={[[0, '#ffffff'], [0.6, '#fdf1d8'], [1, '#e6d3b0']]} />
    <G id="wRed" s={[[0, '#ff7d6b'], [0.45, '#ec4437'], [1, '#c02a26']]} />
    <G id="wBlue" s={[[0, '#7cc4f7'], [0.45, '#3f9ce4'], [1, '#2470b4']]} />
    <G id="wSkin" s={[[0, '#dda172'], [0.6, SKIN], [1, '#b87a4b']]} />
    <G id="wNavy" h s={[[0, '#2b4270'], [1, '#1a2a4b']]} />
    <G id="wGreen" h s={[[0, '#a6dd7c'], [0.55, '#76c25c'], [1, '#4f9a49']]} />
    <G id="wApe" s={[[0, '#ffb25e'], [0.6, '#f08e35'], [1, '#d06f1f']]} />
    <G id="wSteel" s={[[0, '#ffffff'], [0.5, '#c9d7e2'], [1, '#93a8ba']]} />
    <G id="wPaper" s={[[0, '#ffffff'], [1, '#fdeecb']]} />
    <G id="wGold" s={[[0, '#ffeb9a'], [0.5, '#ffc83c'], [1, '#e69a17']]} />
  </defs>
);

/* ---- sets: the painting and everything in it share one camera, so nothing slides on the floor ---- */
/** a camera view kept inside the painting */
export const pin = (v: View): View => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y), r: 0};
};
/** v must come from pin() */
export const Set: React.FC<{id: string; v: View; soft?: number; under?: any; children?: any}> = ({id, v, soft = 0, under, children}) => (
  <g>
    <Place id={id} v={v} d={1}>
      {under}
    </Place>
    {soft > 0 && <Place id={id + '_blur'} v={v} d={1} op={soft} />}
    <Layer v={v}>{children}</Layer>
  </g>
);
/** sunshine across a room, and dust in it */
export const Sun: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => (
      <polygon
        key={i}
        points={`${760 + i * 170 + sn(t, 8, i * 0.2) * 14},-20 ${880 + i * 170 + sn(t, 8, i * 0.2) * 14},-20 ${520 + i * 250},1100 ${330 + i * 250},1100`}
        fill="#fffbe0"
        opacity={0.13 + 0.05 * sn(t, 4.1, i * 0.37)}
      />
    ))}
  </g>
);
/** red petals from the tree outside */
export const Petals: React.FC<{t: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; s?: number; seed?: number}> = ({t, n = 14, x0 = 0, x1 = 1920, y0 = 0, y1 = 1080, s = 1, seed = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (rnd(i * 3 + seed) + t * (0.05 + 0.05 * rnd(i + seed))) % 1,
        x = mix(x0, x1, (rnd(i * 7 + seed) + q * 0.25) % 1) + sn(t, 3 + rnd(i), rnd(i * 2)) * 22;
      return (
        <path
          key={i}
          d="M0 -11Q11 -7 7 5Q0 13 -7 5Q-11 -7 0 -11Z"
          fill={i % 3 ? '#f4705f' : '#ffb3a4'}
          opacity={Math.sin(q * Math.PI) ** 0.5}
          transform={`translate(${x} ${mix(y0, y1, q)}) rotate(${t * 60 * (rnd(i) - 0.3) + i * 50}) scale(${s * (0.7 + 0.6 * rnd(i * 5))} ${s * (0.4 + 0.6 * Math.abs(sn(t, 1.9, rnd(i))))})`}
        />
      );
    })}
  </g>
);
/** the white curtains of the bedroom window */
export const Curtains: React.FC<{t: number}> = ({t}) => (
  <g>
    {[-1, 1].map((d) => {
      const x = d < 0 ? 716 : 1206,
        w = (92 + sn(t, 4.3, d * 0.2) * 16) * -d;
      return (
        <g key={d}>
          <path d={`M${x} 92H${x + w}Q${x + w * 0.7 + sn(t, 3.1) * 8} 330 ${x + w * (1.05 + 0.12 * sn(t, 3.7, d * 0.3))} 690Q${x + w * 0.5} ${704 + sn(t, 2.9) * 5} ${x} 692Z`} fill="#fff" opacity={0.86} stroke="#c9ab86" strokeWidth={3} strokeLinejoin="round" />
          {[0.3, 0.62].map((q) => (
            <path key={q} d={`M${x + w * q} 98Q${x + w * q * 0.8} 340 ${x + w * q * (1.05 + 0.1 * sn(t, 3.7, d * 0.3))} 688`} stroke="#d9c6a8" strokeWidth={3} fill="none" />
          ))}
        </g>
      );
    })}
    <rect x={690} y={80} width={542} height={16} rx={8} fill="url(#wGold)" stroke={INK} strokeWidth={3} />
  </g>
);

/* ---- the two people ---- */
export type Pose = 'puzzled' | 'content' | 'gasp' | 'spread' | 'kneel' | 'pace' | 'tiptoe';
const CM = 0.16; // centimetres of the person per pixel of the picture: he is 175 tall, she is 130
const BROW = {him: '#a5a8ab', her: '#1f1a18'};
const FACES: Record<Pose, {f: [number, number, number]; him?: boolean; side?: boolean}> = {
  puzzled: {f: [244.5, 118, 31.5], him: true},
  content: {f: [444, 117, 31.5], him: true},
  gasp: {f: [148, 148, 27]},
  spread: {f: [380, 148, 29]},
  pace: {f: [399, 119, 0], him: true, side: true},
  tiptoe: {f: [337, 143, 0], side: true},
  kneel: {f: [392, 152, 0], side: true},
};
const SOLE = 13; // empty pixels under the feet
const size = (id: string): P => [1 / sc(id, 1), hOf(id, 1 / sc(id, 1))];
const HisMouth: React.FC<{x: number; y: number; mood: Mood; t: number}> = ({x, y, mood, t}) =>
  mood === 'shock' ? (
    <ellipse cx={x} cy={y + 2} rx={8} ry={9 + sn(t, 0.5)} fill="#6b2230" />
  ) : mood === 'laugh' || mood === 'happy' || mood === 'happy2' ? (
    <path d={`M${x - 20} ${y - 7}Q${x} ${y + 24} ${x + 20} ${y - 7}Q${x} ${y} ${x - 20} ${y - 7}Z`} fill="#6b2230" stroke="#6b2230" strokeWidth={3} strokeLinejoin="round" />
  ) : (
    <Arc x={x} y={y} w={22} b={mood === 'worry' ? -9 : 7} s={4.5} c="#7c3b2b" />
  );
/** the face of someone seen from the side, looking right: one eye, half a mouth. Origin = the eye */
const SideFace: React.FC<{t: number; him?: boolean; mood: Mood; ly: number; seed: number}> = ({t, him, mood, ly, seed}) => {
  const shut = mood === 'happy' || mood === 'laugh' || blink(t, seed) > 0.6,
    big = mood === 'shock' ? 1.25 : 1;
  return him ? (
    <g>
      <ellipse rx={9} ry={20} fill="#ffe9bd" stroke="#33251c" strokeWidth={4.5} />
      {shut ? <path d="M-6 3Q0 -7 6 3" stroke="#1c1c33" strokeWidth={4} fill="none" strokeLinecap="round" /> : <ellipse cx={1.5} cy={ly * 7} rx={4.6} ry={7.6 * big} fill="#17124a" />}
      <path d={`M-20 ${-31 - (mood === 'shock' ? 7 : 0)}Q-6 ${-39 - (mood === 'shock' ? 8 : 0)} 9 ${-33 + (mood === 'worry' ? -4 : 0)}`} stroke="#8f9498" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={mood === 'worry' ? 'M-20 64Q-10 56 0 62' : 'M-22 58Q-12 68 -1 61'} stroke="#7c3b2b" strokeWidth={4.5} fill="none" strokeLinecap="round" />
    </g>
  ) : (
    <g>
      <ellipse cx={-30} cy={32} rx={11} ry={7} fill="#f0584a" opacity={0.35} />
      {shut ? (
        <path d="M-10 4Q0 -11 9 4" stroke="#1c1c33" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <ellipse rx={10.5 * big} ry={16 * big} fill="#fff3d6" stroke="#1c1c33" strokeWidth={2.4} />
          <ellipse cx={3} cy={ly * 6} rx={6} ry={9.6} fill="#17124a" />
          <circle cx={5} cy={ly * 6 - 4} r={2.4} fill="#fff" />
        </g>
      )}
      <path d={mood === 'shock' ? 'M-4 43a6 8 0 1 0 .1 0Z' : mood === 'worry' ? 'M-12 47Q-3 38 7 45' : 'M-14 38Q-4 53 9 42'} fill={mood === 'shock' ? '#6b2230' : 'none'} stroke="#7c2f33" strokeWidth={4.6} strokeLinecap="round" />
    </g>
  );
};
const Head: React.FC<{t: number; id: Pose; mood: Mood; lx: number; ly: number; seed: number}> = ({t, id, mood, lx, ly, seed}) => {
  const {f, him, side} = FACES[id];
  if (side)
    return (
      <g transform={`translate(${f[0]} ${f[1]})`}>
        <SideFace t={t} him={him} mood={mood} ly={ly} seed={seed} />
      </g>
    );
  return (
    <g>
      <KFace t={t} cx={f[0]} cy={f[1]} g={f[2]} mood={mood} lx={lx} ly={ly} skin={him ? '#d0935f' : '#ca8b5e'} bc={him ? BROW.him : BROW.her} mouth={!him} seed={seed} />
      {him && [-1, 1].map((d) => <circle key={d} cx={f[0] + d * f[2]} cy={f[1]} r={22} fill="none" stroke="#33251c" strokeWidth={5} />)}
      {him && <HisMouth x={f[0]} y={f[1] + 66} mood={mood} t={t} />}
    </g>
  );
};
type Who = {t: number; id: Pose; x: number; y: number; u: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; seed?: number; sq?: number; shade?: boolean};
/** someone standing: x, y = the point between the feet. sq squashes (under 1) and stretches */
export const Person: React.FC<Who> = ({t, id, x, y, u, mood = 'calm', lx = 0, ly = 0, a = 0, flip, seed = 0.5, sq = 1, shade = true}) => {
  const [W, H] = size(id),
    k = CM * u,
    s = sq * (1 + sn(t, 2.6, seed) * 0.004);
  return (
    <g>
      {shade && <ellipse cx={x} cy={y} rx={W * k * 0.27} ry={u * 3} fill="#7a4a20" opacity={0.2} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (2 - s)} ${k * s}) translate(${-W / 2} ${-H + SOLE})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <Head t={t} id={id} mood={mood} lx={flip ? -lx : lx} ly={ly} seed={seed} />
      </g>
    </g>
  );
};
/** where a pixel of a standing person's picture is */
export const at = (id: Pose, x: number, y: number, u: number, px: number, py: number, flip = false): P => {
  const [W, H] = size(id),
    k = CM * u;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - SOLE - py) * k];
};

/* ---- feet, drawn exactly as long as they are measured ---- */
/** a bare foot from the side: heel at 0,0, toes `len` to the right, standing on y = 0. shin = how far the ankle goes up */
export const SideFoot: React.FC<{len: number; x?: number; y?: number; a?: number; toe?: number; shin?: number; far?: boolean}> = ({len, x = 0, y = 0, a = 0, toe = 0, shin = 62, far}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${len / 100})`} stroke={INK} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
    <g transform={`rotate(${toe} 80 -8)`}>
      <ellipse cx={89} cy={-9.5} rx={9.6} ry={8} fill={far ? SKIN2 : SKIN} />
      <path d="M93 -16Q99 -14 97.6 -9" fill="#f4cfae" strokeWidth={1.8} />
    </g>
    <path d={`M1.5 -9C0 -2 6 -1.5 14 -1.5C30 -1.5 34 -6 48 -5C60 -4 66 -1.5 76 -1.5C86 -1.5 88 -5 87 -10C86 -16 80 -18 74 -20C62 -24 52 -32 47 -44L46 ${-shin}H16V-42C14 -34 8 -28 4 -20C2 -16 1.8 -12 1.5 -9Z`} fill={far ? SKIN2 : 'url(#wSkin)'} stroke="none" />
    <path d={`M46 ${-shin}L47 -44C52 -32 62 -24 74 -20C80 -18 85 -17 87 -12M83 -2.4C80 -1.5 79 -1.5 76 -1.5C66 -1.5 60 -4 48 -5C34 -6 30 -1.5 14 -1.5C6 -1.5 0 -2 1.5 -9C1.8 -12 2 -16 4 -20C8 -28 14 -34 16 -42V${-shin}`} fill="none" />
    <path d="M22 -20q6 5 10 1" fill="none" strokeWidth={2.4} opacity={0.5} />
  </g>
);
const SOLEPATH = 'M0.8 0C0.8 -15 13 -17 25 -14.5C40 -11 52 -19 68 -20C80 -20.5 85 -10 84 0C83 12 76 20 64 19C48 17 40 11 25 13.5C12 16 0.8 13 0.8 0Z';
const TOES: [number, number, number, number][] = [[90.5, -12.5, 8.8, 7.4], [91, 0, 5.6, 5.4], [88, 9.5, 5, 4.9], [83, 17, 4.6, 4.5], [76, 23, 4.2, 4.2]];
/** a footprint seen from above, exactly `len` long: heel at x, toes to the right */
export const Print: React.FC<{len: number; x: number; y: number; c: 'red' | 'blue' | string; left?: boolean; s?: number; o?: number; a?: number; line?: number; children?: any}> = ({len, x, y, c, left, s = 1, o = 1, a = 0, line = 2.6, children}) => {
  if (s <= 0 || o <= 0) return null;
  const k = len / 100,
    f = c === 'red' ? 'url(#wRed)' : c === 'blue' ? 'url(#wBlue)' : c,
    e = c === 'red' ? '#8f1c1a' : c === 'blue' ? '#17508a' : INK;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) translate(${(len * (1 - s)) / 2} 0) scale(${k * s})`}>
      <g transform={left ? 'scale(1 -1)' : undefined} fill={f} stroke={e} strokeWidth={line}>
        <path d={SOLEPATH} />
        {TOES.map(([X, Y, rx, ry]) => (
          <ellipse key={X} cx={X} cy={Y} rx={rx} ry={ry} />
        ))}
        <path d="M10 -8Q20 -11 28 -9M56 -13Q64 -15.5 71 -13" stroke="#fff" strokeWidth={3} fill="none" opacity={0.55} strokeLinecap="round" />
      </g>
      {children}
    </g>
  );
};
/** a row of prints, heel to toe. when(i) = the moment print i lands */
export const Prints: React.FC<{t: number; n: number; len: number; x: number; y: number; u: number; c: 'red' | 'blue'; when: (i: number) => number; hop?: (i: number) => number}> = ({t, n, len, x, y, u, c, when, hop}) => (
  <g>
    {[...Array(n)].map((_, i) => (
      <Print key={i} len={len * u} x={x + i * len * u} y={y - (hop ? hop(i) : 0)} c={c} left={i % 2 === 1} s={popIn(t, when(i), 0.22)} />
    ))}
  </g>
);

/* ---- walking ---- */
type Foot = {x: number; up: number};
/** where both heels are, in centimetres, if step i lands with its heel at i * stride at the moment times[i] */
export const gait = (t: number, times: number[], stride: number): {feet: [Foot, Foot]; body: number} => {
  const one = (j: number): Foot => {
    let x = (j - 2) * stride,
      up = 0;
    for (let k = j; k < times.length; k += 2) {
      const d = Math.min(0.5, (k ? times[k] - times[k - 1] : 0.4) * 1.05),
        p = (t - times[k] + d) / d;
      if (p >= 1) x = k * stride;
      else {
        if (p > 0) {
          x = mix((k - 2) * stride, k * stride, eio(p));
          up = Math.sin(p * Math.PI);
        }
        break;
      }
    }
    return {x, up};
  };
  const feet: [Foot, Foot] = [one(0), one(1)];
  return {feet, body: (feet[0].x + feet[1].x) / 2 + stride / 2};
};
const limb = (hip: P, ank: P, a: number, b: number): string => {
  const dx = ank[0] - hip[0],
    dy = ank[1] - hip[1],
    d = Math.min(Math.hypot(dx, dy), a + b - 0.01),
    g = Math.atan2(dy, dx) - Math.acos(cl((d * d + a * a - b * b) / (2 * d * a), -1, 1)),
    kn: P = [hip[0] + Math.cos(g) * a, hip[1] + Math.sin(g) * a];
  return `M${hip}L${kn}L${ank}`;
};
const PARTS = {
  // the painted top half, and where its hip is
  pace: {clip: 'M0 0H593V572H380Q320 578 262 563L245 531L229 560L191 562H0Z', hip: [288, 560] as P, leg: [37.4, 38], w: [15.5, 13.5], hipY: 83, foot: HIS},
  tiptoe: {clip: 'M0 0H494V588L354 586Q300 607 230 610Q150 606 95 562H0Z', hip: [226, 500] as P, leg: [21.4, 20.6], w: [7.6, 6.6], hipY: 47, foot: YOURS},
};
/** someone walking: the feet are exactly 25 or 20 long and land exactly where `gait` says. x = where the first heel goes */
export const Walker: React.FC<{t: number; id: 'pace' | 'tiptoe'; x: number; y: number; u: number; times: number[]; stride?: number; mood?: Mood; ly?: number; lean?: number; seed?: number; flip?: boolean}> = ({t, id, x, y, u, times, stride, mood = 'calm', ly = 0.6, lean = 0, seed = 0.5, flip}) => {
  const p = PARTS[id],
    F = p.foot,
    g = gait(t, times, stride ?? F),
    up = Math.max(g.feet[0].up, g.feet[1].up),
    hip: P = [g.body, -p.hipY - up * 1.2],
    [W] = size(id);
  const leg = (f: Foot, far: boolean) => {
    const lift = f.up * (id === 'pace' ? 7 : 6),
      ank: P = [f.x + F * 0.31, -lift - F * 0.42],
      d = limb(hip, ank, p.leg[0], p.leg[1]);
    return (
      <g key={String(far)}>
        <SideFoot len={F} x={f.x} y={-lift} a={f.up * 12} far={far} shin={id === 'pace' ? 54 : 46} toe={f.up * -14} />
        <g fill="none" strokeLinejoin="round" strokeLinecap={id === 'pace' ? 'butt' : 'round'}>
          <path d={d} stroke={INK} strokeWidth={p.w[0] + 1} />
          <path d={d} stroke={id === 'pace' ? (far ? '#17264a' : '#22355d') : far ? SKIN2 : SKIN} strokeWidth={p.w[0]} />
          {!far && <path d={d} stroke={id === 'pace' ? '#3a5385' : '#e0a679'} strokeWidth={p.w[0] * 0.2} transform={`translate(${p.w[0] * 0.22} 0)`} />}
        </g>
        {id === 'pace' && <path d={`M${ank[0] - 8} ${ank[1]}h16`} stroke={INK} strokeWidth={0.9} strokeLinecap="round" />}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -u : u} ${u})`}>
      <ellipse cx={g.body} cy={0.4} rx={26} ry={2.6} fill="#7a4a20" opacity={0.2} />
      {leg(g.feet[1], true)}
      {leg(g.feet[0], false)}
      <g transform={`translate(${hip[0]} ${hip[1]}) rotate(${lean + sn(t, 1.7, seed) * 0.8}) scale(${CM}) translate(${-p.hip[0]} ${-p.hip[1]})`}>
        <clipPath id={'top_' + id}>
          <path d={p.clip} />
        </clipPath>
        {id === 'pace' && <path d="M206 530H366V600Q290 625 214 600Z" fill="#1d2d4e" />}
        <g clipPath={`url(#top_${id})`}>
          <Pic id={id} x={0} y={0} w={W} />
        </g>
        <Head t={t} id={id} mood={mood} lx={0.6} ly={ly} seed={seed} />
      </g>
    </g>
  );
};

/* ---- Grandfather lying down: 175 from head to sole, feet drawn 25 long ---- */
export const TALL = 175;
const LIE = TALL / 994;
/** x = the top of his head, y = what he lies on */
export const Lying: React.FC<{t: number; x: number; y: number; u: number; mood?: Mood; shut?: boolean; wave?: number; look?: number; breathe?: number}> = ({t, x, y, u, mood = 'calm', shut, wave = 0, look = 0.3, breathe = 1}) => {
  const k = LIE * u,
    b = 1 + sn(t, 3.2) * 0.018 * breathe,
    closed = shut || mood === 'happy' || mood === 'laugh' || blink(t, 0.3) > 0.6;
  const foot = (far: boolean) => {
    const w = wave * (far ? sn(t, 0.62, 0.5) : sn(t, 0.62)) * 9;
    return <SideFoot key={String(far)} len={HIS / LIE} x={far ? 987 : 1007} y={far ? 188 : 200} a={-90 + w} far={far} shin={72} toe={wave * (far ? sn(t, 0.31) : sn(t, 0.31, 0.4)) * -16} />;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${k} ${k * b}) translate(-13 -204)`}>
      {foot(true)}
      {foot(false)}
      <clipPath id="noFeet">
        <path d="M0 0H930V230H0Z" />
      </clipPath>
      <g clipPath="url(#noFeet)">
        <Pic id="lie" x={0} y={0} w={1021} />
      </g>
      {/* he looks at the ceiling, so his face is turned with him: one eye behind the glasses */}
      <ellipse cx={102} cy={64} rx={20} ry={11} fill={closed ? '#cf9462' : '#ffe9bd'} stroke="#33251c" strokeWidth={5} />
      {closed ? (
        <path d="M108 57Q96 63 108 71" stroke="#1c1c33" strokeWidth={5} fill="none" strokeLinecap="round" />
      ) : (
        <ellipse cx={102 + look * 8} cy={62} rx={mood === 'shock' ? 6 : 8} ry={5.4} fill="#17124a" />
      )}
      <path d={`M${72 - (mood === 'shock' ? 8 : 0)} 82Q${64 - (mood === 'shock' ? 8 : 0)} 68 ${70 - (mood === 'shock' ? 8 : 0)} 55`} stroke="#8f9498" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={mood === 'shock' ? 'M166 60a6 8 0 1 0 .1 0Z' : mood === 'worry' ? 'M172 84Q164 74 170 62' : 'M163 84Q175 76 168 60'} stroke="#7c3b2b" strokeWidth={4.5} fill={mood === 'shock' ? '#6b2230' : 'none'} strokeLinecap="round" />
    </g>
  );
};

/* ---- the bed: hopeful, polite, and exactly `len` long from the headboard to the foot end ---- */
export const TOP = 62; // height of the bedclothes above the floor
export const Bed: React.FC<{t: number; x: number; y: number; u: number; len: number; mood?: Mood; lx?: number; ly?: number; bow?: boolean; walk?: number; a?: number; sq?: number; press?: number; shut?: number; shade?: boolean; o?: number}> = ({t, x, y, u, len, mood = 'happy2', lx = 0, ly = 0, bow, walk = 0, a = 0, sq = 1, press = 0, shut = 0, shade = true}) => {
  const step = (i: number) => (walk ? Math.max(0, Math.sin(t * 21 + i * 2.2)) * 7 * walk : 0);
  const cx = len / 2 + 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${u})`} strokeLinejoin="round" strokeLinecap="round">
      {shade && <ellipse cx={len / 2} cy={0.5} rx={len * 0.54} ry={4} fill="#7a4a20" opacity={0.22} />}
      <g transform={`rotate(${a} ${len / 2} 0) translate(${len / 2} 0) scale(${2 - sq} ${sq}) translate(${-len / 2} 0)`} stroke={INK} strokeWidth={1}>
        {[7, 15, len - 14, len - 6].map((q, i) => (
          <g key={i} transform={`translate(${q} ${-step(i)}) rotate(${walk ? Math.sin(t * 21 + i * 2.2) * 14 : 0} 0 -20)`}>
            <path d="M-3.6 -20L-2.4 -2H2.4L3.6 -20Z" fill={i % 3 ? '#b87434' : 'url(#wWoodH)'} />
            <ellipse cy={-1.8} rx={4} ry={1.9} fill="url(#wGold)" strokeWidth={0.8} />
          </g>
        ))}
        {/* headboard */}
        <path d={`M0.5 -10V-96Q0.5 -103 4 -103Q7.5 -103 7.5 -96V-10Z`} fill="url(#wWoodH)" />
        <circle cx={4} cy={-105} r={4} fill="url(#wGold)" />
        {/* pillow, mattress */}
        <path d={`M8 ${-TOP + 1}Q6 ${-TOP - 13} 16 ${-TOP - 13}H32Q42 ${-TOP - 13} 40 ${-TOP + 1}Z`} fill="url(#wCloth)" />
        <path d={`M12 ${-TOP - 8}Q22 ${-TOP - 5} 33 ${-TOP - 9}`} fill="none" stroke="#d8c29a" strokeWidth={0.9} />
        <rect x={7} y={-TOP + press} width={len - 8} height={18 - press} rx={5} fill="url(#wCloth)" />
        {[0.2, 0.4, 0.6, 0.8].map((q) => (
          <path key={q} d={`M${len * q} ${-TOP + 9}l1.6 1.6M${len * q + 1.6} ${-TOP + 9}l-1.6 1.6`} stroke="#d8c29a" strokeWidth={0.8} />
        ))}
        {/* the rail, which is its face */}
        <rect x={2} y={-46} width={len - 2.5} height={30} rx={7} fill="url(#wWood)" />
        <path d={`M9 -40H${len * 0.26}M${len * 0.74} -40H${len - 10}M9 -23H${len * 0.3}M${len * 0.7} -23H${len - 10}M16 -31H${len * 0.2}M${len * 0.82} -31H${len - 18}`} stroke="#b87434" strokeWidth={0.9} opacity={0.7} />
        <path d={`M8 -43.6H${len - 9}`} stroke="#fff" strokeWidth={1.6} opacity={0.5} />
        {/* blanket */}
        <path
          d={`M${len * 0.42} ${-TOP + press}Q${len * 0.42} ${-TOP - 3 + press} ${len * 0.45} ${-TOP - 3 + press}H${len - 5}Q${len - 0.5} ${-TOP - 3 + press} ${len - 0.5} ${-TOP + 4}V${-46 + 1}${[...Array(6)].map((_, i) => `q${(-len * 0.58) / 12} 5 ${(-len * 0.58) / 6} 0`).join('')}Z`}
          fill="url(#wRed)"
        />
        <path d={`M${len * 0.45} ${-TOP + 3 + press}H${len - 4}`} stroke="#fff" strokeWidth={1.6} opacity={0.8} strokeDasharray="3 2.4" />
        <g transform={`translate(${cx} -30.5)`} stroke="none">
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * 15} cy={5} rx={4} ry={2.6} fill="#ff6a4d" opacity={0.55} />
          ))}
          <Face t={t} r={24} mood={mood} lx={lx} ly={ly} skin="#e6a75f" ink={INK} seed={2} gap={0.36} shut={shut} />
        </g>
        {bow && (
          <g transform={`translate(${len * 0.2} -46)`}>
            <path d="M-3 -16V30H3V-16Z" fill="url(#wRed)" />
            <path d="M0 -17Q-18 -31 -19 -17Q-18 -6 0 -15Q18 -6 19 -17Q18 -31 0 -17Z" fill="url(#wRed)" />
            <path d="M0 -15L-9 2M0 -15L9 2" stroke="#c02a26" strokeWidth={3.6} />
            <circle cy={-16} r={3.6} fill="#ff7d6b" />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---- the space on the floor, chalked from 0 to `len` ---- */
export const Space: React.FC<{x: number; y: number; u: number; len?: number; h?: number; o?: number; end?: number; start?: number; draw?: number}> = ({x, y, u, len = WANTED, h = 100, o = 1, end = 0, start = 0, draw = 1}) => {
  if (o <= 0 || draw <= 0) return null;
  const w = len * u;
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={w * draw} height={h} fill="#e9f7ff" opacity={0.55} />
      <rect x={x} y={y} width={w * draw} height={h} fill="none" stroke="#6b8fb0" strokeWidth={10} strokeLinejoin="round" opacity={0.55} />
      <rect x={x} y={y} width={w * draw} height={h} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="46 3 30 4" strokeLinejoin="round" />
      {([[x, start], [x + w, end]] as P[]).map(([X, k], i) =>
        k > 0 ? <rect key={i} x={X - 5 - 3 * k} y={y - 26 * k} width={10 + 6 * k} height={h + 44 * k} rx={6} fill="#ffc83c" stroke="#fff" strokeWidth={5} opacity={cl(k)} /> : null,
      )}
    </g>
  );
};
/** a length with an arrow at both ends and its size on a white card */
export const Dim: React.FC<{t: number; a: number; b?: number; x0: number; x1: number; y: number; c?: string; s?: number; dy?: number; children: string}> = ({t, a, b = 1e9, x0, x1, y, c = NAVY, s = 44, dy = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.45) * (1 - pr(t, b - 0.2, b)),
    m = (x0 + x1) / 2,
    l = mix(m, x0, p),
    r = mix(m, x1, p);
  return (
    <g>
      <g stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none">
        <path d={`M${l} ${y}H${r}M${l} ${y - 22}V${y + 22}M${r} ${y - 22}V${y + 22}`} />
      </g>
      <path d={`M${l} ${y}H${r}M${l} ${y - 22}V${y + 22}M${r} ${y - 22}V${y + 22}`} stroke={c} strokeWidth={8} strokeLinecap="round" fill="none" />
      {children && (
        <Card x={m} y={y + dy} s={s * popIn(t, a + 0.15)} c={c}>
          {children}
        </Card>
      )}
    </g>
  );
};
/** navy or coloured letters on a white card */
export const Card: React.FC<{x: number; y: number; s?: number; c?: string; a?: number; bg?: string; children: string}> = ({x, y, s = 44, c = NAVY, a = 0, bg = '#fffdf6', children}) => {
  if (s <= 1) return null;
  const w = [...children].reduce((n, ch) => n + (/[mMW]/.test(ch) ? 0.92 : /[ilIjft1 .,!'’:]/.test(ch) ? 0.38 : 0.66), 0) * s + s * 1.1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <rect x={-w / 2} y={-s * 0.82 + 6} width={w} height={s * 1.64} rx={s * 0.42} fill="#7a4a20" opacity={0.2} />
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.42} fill={bg} stroke={c} strokeWidth={s * 0.1} />
      <Txt x={0} y={s * 0.35} s={s} c={c}>
        {children}
      </Txt>
    </g>
  );
};
/** something said out loud. tip = where the tail points, from the middle of the bubble */
export const Bubble: React.FC<{t: number; a: number; b?: number; x: number; y: number; w: number; h: number; tip: P; c?: string; children: any}> = ({t, a, b = 1e9, x, y, w, h, tip, c = INK, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.18, b));
  const d = Math.sign(tip[0]) * (w / 2 - 14);
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.7) * 4}) scale(${p})`}>
      <path d={`M${d} -34L${tip[0]} ${tip[1]}L${d} 40Z`} fill="#fffdf6" stroke={c} strokeWidth={7} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.36} fill="#fffdf6" stroke={c} strokeWidth={7} />
      <path d={`M${d} -31L${tip[0] * 0.95} ${tip[1] * 0.95}L${d} 36Z`} fill="#fffdf6" />
      {children}
    </g>
  );
};
export const Tick: React.FC<{x: number; y: number; s: number; p: number; c?: string}> = ({x, y, s, p, c = '#2fa84f'}) =>
  p <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s / 40})`} d="M-22 2L-6 20L26 -20" stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="80" strokeDashoffset={80 * (1 - cl(p))} />;

/* ---- the sparrow ---- */
export const Sparrow: React.FC<{t: number; x: number; y: number; s?: number; fly?: number; flip?: boolean; look?: number; mood?: 'calm' | 'wow' | 'nap'}> = ({t, x, y, s = 1, fly = 0, flip, look = 0, mood = 'calm'}) => {
  const f = Math.sin(t * 34),
    hop = fly ? 0 : Math.max(0, sn(t, 1.7)) ** 6 * 5;
  return (
    <g transform={`translate(${x} ${y - hop}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
      {fly < 0.5 && <path d="M-6 -12L-9 0M-9 0h9M9 -12L9 0M9 0h9" fill="none" stroke="#b5651d" />}
      <path d={`M-40 -44L-82 ${-58 + sn(t, 1.3) * 4}L-76 ${-40 + sn(t, 1.3) * 4}Z`} fill="#8a5a38" />
      <path d="M-46 -40Q-44 -8 0 -8Q44 -10 44 -48Q44 -86 12 -88Q-10 -88 -18 -70Q-26 -56 -46 -52Z" fill="#c98a58" />
      <path d="M-10 -10Q30 -4 40 -36Q30 -52 14 -46Q-8 -38 -10 -10Z" fill="#fff3dc" stroke="none" />
      <path d="M-16 -72Q-6 -92 14 -89Q32 -88 40 -72Q14 -78 -16 -72Z" fill="#8a4f2a" stroke="none" />
      {fly > 0 ? (
        <path d={`M-22 -52Q-40 ${-60 - 46 * f} ${-58} ${-60 - 62 * f}Q${-4} ${-74 - 30 * f} 8 -50Z`} fill="#8a5a38" />
      ) : (
        <path d="M-40 -46Q-14 -62 8 -44Q-2 -22 -30 -26Z" fill="#8a5a38" />
      )}
      <path d="M42 -66L62 -58L42 -52Z" fill="#ffb02e" />
      {mood === 'nap' ? (
        <path d="M18 -64q7 6 14 0" fill="none" />
      ) : (
        <g>
          <circle cx={25} cy={-65} r={mood === 'wow' ? 11 : 8.5} fill="#fff" strokeWidth={3} />
          <circle cx={26 + look * 4} cy={-65 + (mood === 'wow' ? 0 : 1)} r={4.6} fill="#17124a" stroke="none" />
        </g>
      )}
      <ellipse cx={20} cy={-50} rx={6} ry={4} fill="#ff8d72" opacity={0.6} stroke="none" />
    </g>
  );
};

/* ---- the measuring tape ---- */
/** the tape between the marks `from` and `to`: the mark v is at x0 + v * u. With torn, its left end is ragged */
export const Tape: React.FC<{x0: number; y: number; u: number; from: number; to: number; h?: number; torn?: boolean; num?: number; hot?: number; glow?: number; o?: number}> = ({x0, y, u, from, to, h = 40, torn, num = 10, hot, glow = 0, o = 1}) => {
  if (to <= from || o <= 0) return null;
  const X = (v: number) => x0 + v * u,
    l = X(from),
    r = X(to),
    rip = torn ? `L${l + h * 0.1} ${y + h}L${l - h * 0.12} ${y + h * 0.82}L${l + h * 0.14} ${y + h * 0.62}L${l - h * 0.1} ${y + h * 0.42}L${l + h * 0.1} ${y + h * 0.22}Z` : `L${l} ${y + h}Z`;
  const marks: any[] = [];
  for (let v = Math.ceil(from); v <= to + 1e-6; v++) {
    const ten = v % 10 === 0,
      five = v % 5 === 0;
    if (!five && u < 3) continue;
    if ((torn && v === from) || X(v) < -200 || X(v) > 2200) {
      if (!(torn && v === from)) continue;
    }
    marks.push(<rect key={v} x={X(v) - (ten ? u * 0.13 + 0.8 : u * 0.07 + 0.5)} y={y} width={2 * (ten ? u * 0.13 + 0.8 : u * 0.07 + 0.5)} height={h * (ten ? 0.42 : five ? 0.34 : 0.2)} fill="#fff" />);
    if (v % num === 0) {
      const on = hot === v ? glow : 0,
        s = Math.min(h * 0.46, u * num * 0.36);
      marks.push(
        <text key={'n' + v} x={X(v) + (torn && v === from ? s * 0.85 : v === to ? -s * 1.05 : 0)} y={y + h * 0.9} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={s * (1 + on * 0.12)} fill={on ? '#fff3a0' : '#fff'}>
          {v}
        </text>,
      );
    }
  }
  return (
    <g opacity={o}>
      <rect x={l} y={y + h * 0.2} width={r - l} height={h} rx={3} fill="#7a4a20" opacity={0.22} />
      <path d={`M${l} ${y}H${r}V${y + h}${rip}`} fill="url(#wRed)" stroke="#8f1c1a" strokeWidth={Math.max(2.4, h * 0.05)} strokeLinejoin="round" />
      <rect x={l + h * 0.16} y={y + h * 0.04} width={Math.max(0, r - l - h * 0.16)} height={h * 0.09} fill="#fff" opacity={0.35} />
      {marks}
    </g>
  );
};
/** the case the tape lives in: it rolls along, and it is not good at looking innocent */
export const TapeCase: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; roll?: number; a?: number}> = ({t, x, y, s = 1, mood = 'happy2', lx = 0, ly = 0, roll = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={70} cy={2} rx={84} ry={9} fill="#7a4a20" opacity={0.22} stroke="none" />
    <path d="M0 -14V-84Q0 -142 62 -142H86Q142 -142 142 -84V-30Q142 -14 126 -14Z" fill="url(#wGold)" />
    <path d="M12 -22V-82Q12 -130 62 -130" fill="none" stroke="#fff" strokeWidth={6} opacity={0.7} strokeLinecap="round" />
    <circle cx={74} cy={-78} r={48} fill="#fff6d8" strokeWidth={4} />
    <rect x={-8} y={-34} width={20} height={26} rx={5} fill="url(#wSteel)" strokeWidth={4} />
    {[34, 112].map((q) => (
      <g key={q} transform={`translate(${q} -9) rotate(${roll})`}>
        <circle r={13} fill="#3c5d86" />
        <path d="M-8 0H8M0 -8V8" stroke="#fff" strokeWidth={3} />
      </g>
    ))}
    <g transform="translate(74 -80)" stroke="none">
      <Face t={t} r={62} mood={mood} lx={lx} ly={ly} skin="#fff6d8" ink={INK} seed={6} gap={0.32} />
    </g>
  </g>
);

/* ---- one metre: the same for everybody ---- */
/** a metre: 100 long. cut 0..100 = how many slices have been marked */
export const Metre: React.FC<{t: number; x: number; y: number; u: number; h?: number; cut?: number; mood?: Mood; c?: 'red' | 'blue'; face?: boolean; lx?: number; ly?: number; text?: string; arms?: number; cy?: number}> = ({t, x, y, u, h = 74, cut = 0, mood = 'happy2', c = 'red', face = true, lx = 0, ly = 0, text, arms = 0}) => {
  const w = 100 * u;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      {arms > 0 &&
        [-1, 1].map((d) => (
          <g key={d} transform={`translate(${w / 2 + d * h * 1.7} ${-h})`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round">
            <path d={`M0 6Q${d * 26} ${-24 * arms} ${d * 40} ${-52 * arms + sn(t, 0.7, d) * 5}`} />
            <circle cx={d * 40} cy={-56 * arms + sn(t, 0.7, d) * 5} r={11} fill="#fff" strokeWidth={4} />
          </g>
        ))}
      <rect x={3} y={-h + 9} width={w} height={h} rx={5} fill="#7a4a20" opacity={0.2} />
      <rect y={-h} width={w} height={h} rx={5} fill="#fff" stroke="#fff" strokeWidth={Math.min(17, h * 0.3)} />
      <rect y={-h} width={w} height={h} rx={5} fill={c === 'red' ? 'url(#wRed)' : 'url(#wBlue)'} stroke={c === 'red' ? '#8f1c1a' : '#17508a'} strokeWidth={5} />
      <rect x={6} y={-h + 7} width={w - 12} height={h * 0.13} rx={4} fill="#fff" opacity={0.45} />
      {[...Array(Math.max(0, Math.min(99, Math.floor(cut))))].map((_, i) => (
        <rect key={i} x={(i + 1) * u - 0.9} y={-h + 3} width={1.8 + ((i + 1) % 10 ? 0 : 1.6)} height={h - 6} fill="#fff" opacity={(i + 1) % 10 ? 0.75 : 1} />
      ))}
      {face && (
        <g transform={`translate(${w / 2} ${-h * 0.5})`}>
          {cut > 0 && <circle r={h * 0.62} fill={c === 'red' ? '#ec4437' : '#3f9ce4'} stroke="#fff" strokeWidth={4} />}
          <Face t={t} r={h * 0.92} mood={mood} lx={lx} ly={ly} skin={c === 'red' ? '#ec4437' : '#3f9ce4'} ink={c === 'red' ? '#5e0f10' : '#0e2f55'} seed={4} gap={0.32} />
        </g>
      )}
      {text && (
        <Txt x={w * 0.2} y={-h * 0.28} s={h * 0.6}>
          {text}
        </Txt>
      )}
    </g>
  );
};
/** a plain ruler that starts at zero. x = the zero mark */
export const Ruler: React.FC<{x: number; y: number; u: number; len: number; h?: number}> = ({x, y, u, len, h = 84}) => (
  <g>
    <rect x={x - 26} y={y + 9} width={len * u + 52} height={h} rx={10} fill="#7a4a20" opacity={0.22} />
    <rect x={x - 26} y={y} width={len * u + 52} height={h} rx={10} fill="#fff4cf" stroke={INK} strokeWidth={5} />
    {[...Array(len + 1)].map((_, v) => (
      <g key={v}>
        <rect x={x + v * u - (v % 5 ? 1.5 : 2.5)} y={y} width={v % 5 ? 3 : 5} height={h * (v % 5 ? 0.2 : 0.36)} fill={NAVY} />
        <rect x={x + v * u - (v % 5 ? 1.5 : 2.5)} y={y + h * (v % 5 ? 0.8 : 0.64)} width={v % 5 ? 3 : 5} height={h * (v % 5 ? 0.2 : 0.36)} fill={NAVY} opacity={0.001} />
        {v % 5 === 0 && (
          <Txt x={x + v * u} y={y + h * 0.82} s={h * 0.4} c={NAVY}>
            {String(v)}
          </Txt>
        )}
      </g>
    ))}
  </g>
);

/* ---- a hand that measures, pressed flat: its span is from the tip of the thumb to the tip of the little finger ---- */
/** w = its span. open 0..1 = how far the span is stretched. Thumb tip at x, little finger tip at x + w * open, both on the line y */
export const Hand: React.FC<{t: number; x: number; y: number; w: number; open?: number; c: 'red' | 'blue'; mood?: Mood; lift?: number}> = ({t, x, y, w, open = 1, c, mood = 'calm', lift = 0}) => {
  const k = w / 220,
    q = (w * open) / k, // everything below is drawn for a span of 220
    px = q * 0.5 - 2,
    py = -118 - (1 - open) * 34;
  const fingers: {b: P; m: P; e: P; w: number}[] = [
    {b: [px + 38, py + 22], m: [mix(px + 44, q - 24, 0.62), -52], e: [q - 14, -13], w: 25},
    {b: [px + 17, py + 34], m: [q * 0.7 - 2, -18], e: [q * 0.76, 40], w: 28},
    {b: [px - 8, py + 38], m: [q * 0.52, -8], e: [q * 0.54, 58], w: 29},
    {b: [px - 32, py + 32], m: [q * 0.35 + 2, -16], e: [q * 0.31, 42], w: 28},
    {b: [px - 42, py - 6], m: [Math.min(px - 58, q * 0.12 + 10), -70], e: [17, -17], w: 33},
  ];
  const d = (f: (typeof fingers)[0]) => `M${f.b}Q${f.m} ${f.e}`,
    arm = `M${px} ${py}Q${px - 4} ${py - 60} ${px - 22} ${py - 104}`;
  return (
    <g transform={`translate(${x} ${y - lift}) scale(${k})`} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={arm} stroke={INK} strokeWidth={70} />
      {fingers.map((f, n) => (
        <g key={n}>
          <path d={d(f)} stroke={INK} strokeWidth={f.w + 9} />
        </g>
      ))}
      <rect x={px - 58} y={py - 50} width={116} height={100} rx={42} fill={INK} />
      <path d={arm} stroke="#d39a6b" strokeWidth={61} />
      <rect x={px - 53.5} y={py - 45.5} width={107} height={91} rx={38} fill="#d39a6b" />
      {fingers.map((f, n) => {
        const g = (Math.atan2(f.e[1] - f.m[1], f.e[0] - f.m[0]) * 180) / Math.PI;
        return (
          <g key={n}>
            <path d={d(f)} stroke="#d39a6b" strokeWidth={f.w} />
            <path d={d(f)} stroke="#e8b88d" strokeWidth={f.w * 0.26} transform="translate(-5 -2)" strokeDasharray="60 400" strokeDashoffset={-34} />
            <g transform={`translate(${f.e[0]} ${f.e[1]}) rotate(${g})`}>
              <rect x={-f.w * 0.36} y={-f.w * 0.3} width={f.w * 0.72} height={f.w * 0.6} rx={f.w * 0.26} fill="#ffe0c6" stroke="#a96c40" strokeWidth={2} />
            </g>
          </g>
        );
      })}
      {[0, 1, 2].map((n) => (
        <path key={n} d={`M${fingers[n + 1].b[0] - 8} ${fingers[n + 1].b[1] + 2}q8 6 16 0`} stroke="#a96c40" strokeWidth={3} />
      ))}
      <g transform={`translate(${px - 22} ${py - 104}) rotate(-14)`}>
        <rect x={-46} y={-54} width={92} height={62} rx={14} fill={c === 'red' ? 'url(#wRed)' : 'url(#wBlue)'} stroke={INK} strokeWidth={6} />
        <path d="M-40 -8H40" stroke="#fff" strokeWidth={4} opacity={0.6} />
      </g>
      <g transform={`translate(${px} ${py - 6})`}>
        <Face t={t} r={88} mood={mood} lx={0.4} ly={0.4} skin="#d39a6b" ink={INK} seed={w} gap={0.24} />
      </g>
    </g>
  );
};

/* ---- small people of the old days: a foot or a hand with legs, never two the same size ---- */
export const Unit: React.FC<{t: number; x: number; y: number; h: number; kind: 'foot' | 'hand' | 'bar'; c: string; go?: number; seed?: number; mood?: Mood; flag?: string; w?: number}> = ({t, x, y, h, kind, c, go = 0, seed = 0, mood = 'happy2', flag, w = 54}) => {
  if (h <= 2) return null;
  const ph = t * 13 + seed * 5,
    bob = Math.abs(Math.sin(ph)) * 10 * go + Math.abs(sn(t, 1.3, rnd(seed))) * 5 * (1 - go);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round" strokeLinejoin="round">
      <ellipse rx={h * 0.24} ry={8} fill="#7a4a20" opacity={0.2} />
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * 12} ${-34 - bob}L${d * 13 + Math.sin(ph + (d > 0 ? Math.PI : 0)) * 15 * go} -5h13`} stroke={INK} strokeWidth={8} fill="none" />
      ))}
      <g transform={`translate(0 ${-26 - bob}) rotate(${sn(t, 1.1, rnd(seed)) * 3})`}>
        {flag && (
          <g>
            <path d={`M${h * 0.18} ${-h * 0.4}L${h * 0.32} ${-h * 1.1}`} stroke={INK} strokeWidth={7} />
            <path d={`M${h * 0.32} ${-h * 1.1}q${26} ${-12 + sn(t, 0.8, rnd(seed)) * 8} ${54} 0v36q-26 12 -58 0Z`} fill={flag} stroke={INK} strokeWidth={4} />
          </g>
        )}
        {kind === 'foot' ? (
          <Print len={h} x={0} y={0} c={c} a={-90} left={rnd(seed) > 0.5} />
        ) : kind === 'hand' ? (
          <g transform={`scale(${h / 100})`} stroke={INK} strokeWidth={2.6} fill={c}>
            {[[-19, -62, -26, -88], [-6, -68, -8, -98], [7, -67, 10, -96], [19, -60, 26, -84]].map(([a, b, e, f]) => (
              <g key={a}>
                <path d={`M${a} ${b + 14}L${e} ${f + 6}`} stroke={INK} strokeWidth={14} />
                <path d={`M${a} ${b + 14}L${e} ${f + 6}`} stroke={c} strokeWidth={9} />
              </g>
            ))}
            <path d="M22 -26L38 -44" stroke={INK} strokeWidth={15} />
            <path d="M22 -26L38 -44" stroke={c} strokeWidth={10} />
            <rect x={-26} y={-60} width={52} height={60} rx={18} />
          </g>
        ) : (
          <g>
            <rect x={-w / 2} y={-h} width={w} height={h} rx={9} fill="url(#wRed)" stroke="#8f1c1a" strokeWidth={5} />
            <rect x={-w / 2 + 8} y={-h + 10} width={9} height={h - 20} rx={4} fill="#fff" opacity={0.45} />
          </g>
        )}
        <g transform={`translate(0 ${kind === 'bar' ? -h * 0.62 : kind === 'hand' ? -h * 0.3 : -h * 0.6})`}>
          <Face t={t} r={kind === 'bar' ? w * 0.92 : h * 0.44} mood={mood} skin={c.startsWith('url') || c === 'red' ? '#ec4437' : c === 'blue' ? '#3f9ce4' : c} ink={INK} seed={seed} gap={0.27} />
        </g>
      </g>
    </g>
  );
};

/* ---- two shopkeepers: the long and the short of it ---- */
/** a strip of cloth hanging from y, w long: exactly one arm */
export const Cloth: React.FC<{t: number; x: number; y: number; w: number; h: number}> = ({t, x, y, w, h}) => {
  const n = Math.max(1, Math.round(w / 60)),
    q = w / n;
  return (
    <g strokeLinejoin="round">
      <path d={`M${x} ${y}H${x + w}V${y + h}${[...Array(n)].map(() => `q${-q / 2} ${12 + sn(t, 1.4) * 4} ${-q} 0`).join('')}Z`} fill="url(#wRed)" stroke="#8f1c1a" strokeWidth={5} />
      {[...Array(n * 2 - 1)].map((_, i) => (
        <path key={i} d={`M${x + ((i + 1) * w) / (n * 2)} ${y + 12}V${y + h - 6}`} stroke="#8f1c1a" strokeWidth={3} opacity={0.28} />
      ))}
    </g>
  );
};
/** the long-armed one: shoulder at x + 70, hand `arm` further right. y = the counter it stands behind */
export const Ape: React.FC<{t: number; x: number; y: number; arm: number; mood?: Mood; lx?: number}> = ({t, x, y, arm, mood = 'calm', lx = 0}) => {
  const b = sn(t, 2.2) * 4;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-70 ${-230 + b}Q-190 -190 -160 -60Q-150 -30 -110 -14`} fill="none" strokeWidth={62} />
      <path d={`M-70 ${-230 + b}Q-190 -190 -160 -60Q-150 -30 -110 -14`} fill="none" stroke="#f08e35" strokeWidth={50} />
      <path d={`M-100 40Q-120 ${-260 + b} 0 ${-268 + b}Q120 ${-260 + b} 100 40Z`} fill="url(#wApe)" />
      <path d={`M-62 40Q-70 ${-190 + b} 0 ${-196 + b}Q70 ${-190 + b} 62 40Z`} fill="#ffe3bb" stroke="none" />
      <path d={`M-96 ${-150 + b}L-34 ${-264 + b}M96 ${-150 + b}L34 ${-264 + b}M-34 ${-262 + b}L-40 40M34 ${-262 + b}L40 40`} stroke="#2f77bd" strokeWidth={13} />
      <g transform={`translate(0 ${-346 + b}) rotate(${sn(t, 3.1) * 2})`}>
        {[-1, 1].map((d) => (
          <circle key={d} cx={d * 104} cy={4} r={27} fill="#ffd3a2" />
        ))}
        <path d="M-104 0Q-108 -108 0 -112Q108 -108 104 0Q100 92 0 96Q-100 92 -104 0Z" fill="url(#wApe)" />
        <path d="M-18 -110Q-8 -142 14 -136M4 -110Q16 -134 34 -124" fill="none" strokeWidth={9} stroke="#d06f1f" />
        <path d="M-78 10Q-86 -62 -34 -58Q0 -44 34 -58Q86 -62 78 10Q72 78 0 80Q-72 78 -78 10Z" fill="#ffe3bb" stroke="none" />
        <Face t={t} r={132} mood={mood} lx={lx} skin="#ffe3bb" ink={INK} seed={1} gap={0.27} />
      </g>
      <path d={`M70 ${-220 + b}Q${70 + arm * 0.5} ${-262 + b} ${70 + arm - 22} -220`} fill="none" strokeWidth={62} />
      <path d={`M70 ${-220 + b}Q${70 + arm * 0.5} ${-262 + b} ${70 + arm - 22} -220`} fill="none" stroke="#f08e35" strokeWidth={50} />
      <circle cx={70 + arm - 16} cy={-216} r={33} fill="#ffd3a2" />
      <path d={`M${70 + arm - 30} -190v-22M${70 + arm - 12} -186v-24`} strokeWidth={5} />
    </g>
  );
};
/** the short-armed one, a dinosaur looking left: shoulder at x - 62, hand `arm` further left */
export const Dino: React.FC<{t: number; x: number; y: number; arm: number; mood?: Mood; rich?: number; jaw?: number}> = ({t, x, y, arm, mood = 'happy2', rich = 0, jaw = 0}) => {
  const b = sn(t, 1.9) * 4;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M60 40Q220 30 ${280 + sn(t, 1.6) * 18} ${-130 + sn(t, 1.6) * 14}Q210 -90 90 -130Z`} fill="url(#wGreen)" />
      <path d={`M-104 40C-124 -110 -96 -210 -50 -290L96 ${-330 + b}C140 -220 134 -60 122 40Z`} fill="url(#wGreen)" />
      <path d="M-88 40C-104 -90 -84 -180 -44 -250C-10 -230 24 -90 18 40Z" fill="#fff0c9" stroke="none" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${-88 + i * 3} ${-20 - i * 52}Q${-40} ${-6 - i * 54} ${12 - i * 9} ${-24 - i * 52}`} stroke="#e6cf97" strokeWidth={5} fill="none" />
      ))}
      <g transform={`translate(0 ${b}) rotate(${sn(t, 2.7) * 1.6})`}>
        <path d={`M-20 -336L-196 ${-318 + jaw * 22}Q-226 ${-312 + jaw * 26} -214 ${-290 + jaw * 28}Q-140 ${-262 + jaw * 24} 10 -262Z`} fill="#62ad50" />
        <path d={`M-30 -330L-190 ${-318 + jaw * 14}V-340H-30Z`} fill="#7a2233" stroke="none" />
        <path d="M100 -300C150 -350 142 -494 46 -506C-6 -512 -40 -500 -62 -470C-140 -474 -226 -458 -238 -402C-246 -360 -224 -336 -186 -330L-30 -322Q30 -290 100 -300Z" fill="url(#wGreen)" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${-196 + i * 27} -331l11 22l12 -20Z`} fill="#fff" strokeWidth={3} />
        ))}
        {[[104, -466], [126, -410], [124, -350]].map(([X, Y], i) => (
          <path key={i} d={`M${X - 8} ${Y - 26}Q${X + 46} ${Y - 14} ${X + 2} ${Y + 22}Z`} fill="#ffb02e" />
        ))}
        <ellipse cx={-206} cy={-414} rx={8} ry={11} fill={INK} stroke="none" />
        <ellipse cx={-96} cy={-378} rx={24} ry={14} fill="#ff8d72" opacity={0.55} stroke="none" />
        {[-40, 22].map((X) => (
          <Eye key={X} x={X} y={-448} r={27} ry={33} lx={-0.5} ly={0.3} skin="#8ed069" closed={mood === 'laugh' ? 1 : blink(t, 0.8)} happy={mood === 'laugh'} brow={[0.3, -9]} bc={INK} line={INK} />
        ))}
        {rich > 0 && (
          <g transform={`translate(-8 ${-448 - (1 - rich) * 420}) rotate(${(1 - rich) * -30})`}>
            <path d="M-84 -24H-4Q-6 34 -44 34Q-80 34 -84 -24ZM4 -24H74Q74 34 38 34Q4 34 4 -24Z" fill="#26375c" />
            <path d="M-72 -14L-50 -14L-66 12ZM16 -14L36 -14L20 12Z" fill="#fff" opacity={0.55} stroke="none" />
            <path d="M-84 -24H92" strokeWidth={9} />
          </g>
        )}
        {rich > 0 && (
          <path transform={`translate(34 ${-506 - (1 - rich) * 520})`} d="M-58 6L-66 -62L-30 -30L0 -76L30 -30L66 -62L58 6Q0 20 -58 6Z" fill="url(#wGold)" />
        )}
      </g>
      <g transform="translate(-52 -262)">
        <path d="M0 0L-40 -24V24ZM0 0L40 -24V24Z" fill="url(#wRed)" />
        <circle r={11} fill="#ff7d6b" />
      </g>
      <path d={`M-60 -192Q${-60 - arm * 0.5} -176 ${-62 - arm + 14} -190`} fill="none" strokeWidth={36} />
      <path d={`M-60 -192Q${-60 - arm * 0.5} -176 ${-62 - arm + 14} -190`} fill="none" stroke="#76c25c" strokeWidth={25} />
      <path d={`M${-62 - arm + 14} -192l-14 -10M${-62 - arm + 14} -188l-14 10`} strokeWidth={7} />
    </g>
  );
};
export const Pile: React.FC<{t: number; a: number; n: number; x: number; y: number; r?: number; every?: number}> = ({t, a, n, x, y, r = 34, every = 0.06}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const p = pr(t, a + i * every, a + i * every + 0.34, (q) => q * q);
      if (p <= 0) return null;
      const row = Math.floor(i / 5),
        c = i % 5;
      return <Coin key={i} x={x + (c - 2) * r * 1.55 + (row % 2) * r * 0.7 + (rnd(i) - 0.5) * 8} y={y - row * r * 0.62 - (1 - p) * 620} r={r} a={(rnd(i * 3) - 0.5) * 14 + (1 - p) * 180} f={0.42} />;
    })}
  </g>
);

/* ---- paper, tools ---- */
export const Plane: React.FC<{x: number; y: number; s?: number; a?: number; text?: string}> = ({x, y, s = 1, a = 0, text}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <path d="M130 0L-110 -92L-62 -8Z" fill="#fff" />
    <path d="M130 0L-62 -8L-74 52Z" fill="#cfe4f4" />
    <path d="M130 0L-24 14L-110 74L-62 -8Z" fill="#fffaf0" />
    {text && (
      <g transform="translate(-10 -34) rotate(14)" stroke="none">
        <Txt x={0} y={10} s={38} c={RED}>
          {text}
        </Txt>
      </g>
    )}
  </g>
);
export const Saw: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d={`M0 0L40 -74H300V-6L282 0${'l-11 12l-11 -12'.repeat(12)}Z`} fill="url(#wSteel)" />
    <path d="M296 -92Q400 -108 412 -40Q410 18 330 18Q296 16 296 -10ZM330 -60Q322 -18 344 -14Q378 -16 378 -42Q374 -66 330 -60Z" fill="url(#wRed)" fillRule="evenodd" />
  </g>
);
export const Pencil: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 0L-19 -56H19Z" fill="#ffe3bb" />
    <path d="M0 0L-7 -20H7Z" fill={INK} />
    <rect x={-19} y={-232} width={38} height={178} fill="url(#wBlue)" />
    <path d="M-6 -230V-56" stroke="#fff" strokeWidth={5} opacity={0.5} />
    <rect x={-20} y={-256} width={40} height={26} fill="url(#wSteel)" />
    <path d="M-19 -256Q-19 -286 0 -286Q19 -286 19 -256Z" fill="#ff8d9a" />
  </g>
);
/** covers the side of the red shoe in the painting `shoeworld` with a plain leather patch */
export const ShoePatch: React.FC = () => (
  <g transform="translate(-96 520) scale(0.8684)" strokeLinejoin="round" strokeLinecap="round">
    <path d="M56 176L246 166Q330 208 454 252L450 306H96Q92 240 56 176Z" fill="#d9533f" stroke="#8d2f22" strokeWidth={4} />
    <path d="M74 188L244 178Q330 220 442 260L438 296H108Q102 238 74 188Z" fill="none" stroke="#ffc9b4" strokeWidth={3} strokeDasharray="11 8" />
    <path d="M280 118Q246 130 250 200Q256 270 238 326" stroke={INK} strokeWidth={17} fill="none" />
    <path d="M280 118Q246 130 250 200Q256 270 238 326" stroke="#fff5e2" strokeWidth={11} fill="none" />
  </g>
);
export const Zzz: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.36 + i / 3) % 1;
      return (
        <Txt key={i} x={x + q * 70 * s + sn(t, 2, i * 0.3) * 8} y={y - q * 130 * s} s={(24 + q * 34) * s} c={BLUE} o={Math.sin(q * Math.PI)}>
          z
        </Txt>
      );
    })}
  </g>
);
/** dust kicked up from the floor, or a soft burst */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; seed?: number; up?: number}> = ({t, a, x, y, r = 120, n = 9, seed = 0, up = 0.35}) => {
  const p = (t - a) / 0.75;
  if (p <= 0 || p >= 1) return null;
  const e = 1 - (1 - p) ** 3;
  return (
    <g opacity={0.9 * (1 - p) ** 0.6} fill="#fffdf4" stroke="#d9bd8e" strokeWidth={3.5}>
      {[...Array(n)].map((_, i) => {
        const d = (i / (n - 1)) * 2 - 1;
        return <circle key={i} cx={x + d * r * (0.35 + 1.05 * e)} cy={y - (1 - Math.abs(d)) * r * up * e - rnd(i + seed) * Math.min(r, 170) * 0.16} r={Math.min(r, 170) * (0.09 + 0.11 * rnd(i * 3 + seed)) * (1 - p * 0.55)} />;
      })}
    </g>
  );
};
/** feathers out of a pillow */
export const Feathers: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number}> = ({t, a, x, y, n = 18, v = 520}) => {
  const d = t - a;
  if (d <= 0 || d > 4) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = -Math.PI * (0.1 + 0.8 * rnd(i)),
          q = (1 - Math.exp(-2.6 * d)) / 2.6,
          sp = v * (0.6 + rnd(i * 3) * 1.6);
        return (
          <g key={i} transform={`translate(${x + Math.cos(g) * sp * q * 1.5 + sn(t, 1.6 + rnd(i), rnd(i * 2)) * 26} ${y + Math.sin(g) * sp * q + 46 * d * d}) rotate(${sn(t, 1.6 + rnd(i), rnd(i * 2)) * 50 + i * 40}) scale(${0.7 + rnd(i * 5) * 0.6})`} opacity={cl((4 - d) * 1.4)}>
            <path d="M-26 0Q-8 -14 26 -4Q10 14 -26 0Z" fill="#fff" stroke="#c9ab86" strokeWidth={3} strokeLinejoin="round" />
            <path d="M-32 1Q-6 -2 16 -3" stroke="#c9ab86" strokeWidth={2.4} fill="none" />
          </g>
        );
      })}
    </g>
  );
};
