// The cast and props of this film. The captain and the places are painted (pictures.json); the wind, the boat and everybody else are drawn here so they can act.
// World wind everywhere: +1 blows to the right (from land to sea), -1 blows to the left (from sea to land).
import React from 'react';
import {Eye, Glow, KFace, Pic, Shimmer, back, blink, cl, mix, mixc, pr, rnd, sn, type Mood} from '@kit';

export const NAVY = '#17304a';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
const TAU = Math.PI * 2;
type XY = [number, number];
const smooth = (p: XY[], close = false) => {
  // a soft line through points
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 1; i < p.length - 1; i++) d += `Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${((p[i][0] + p[i + 1][0]) / 2).toFixed(1)} ${((p[i][1] + p[i + 1][1]) / 2).toFixed(1)}`;
  const e = p[p.length - 1];
  return d + `L${e[0].toFixed(1)} ${e[1].toFixed(1)}` + (close ? 'Z' : '');
};

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {[...Array(11)].map((_, i) => (
      <radialGradient key={i} id={'pf' + i} cx=".38" cy=".28" r=".85">
        <stop offset="0" stopColor={mixc('#ffffff', '#fff6e6', i / 10)} />
        <stop offset=".45" stopColor={i < 5 ? mixc('#a9dcfa', '#e6d9ee', i / 5) : mixc('#e6d9ee', '#ffb394', (i - 5) / 5)} />
        <stop offset="1" stopColor={i < 5 ? mixc('#58acea', '#c39ad0', i / 5) : mixc('#c39ad0', '#f5684c', (i - 5) / 5)} />
      </radialGradient>
    ))}
    <linearGradient id="hull" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f3f7fb" />
      <stop offset="1" stopColor="#bdd0e4" />
    </linearGradient>
    <linearGradient id="wood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f2c58a" />
      <stop offset="1" stopColor="#b9793f" />
    </linearGradient>
    <linearGradient id="sailg" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#dfe9f4" />
      <stop offset=".5" stopColor="#ffffff" />
      <stop offset="1" stopColor="#e9f1f8" />
    </linearGradient>
    <radialGradient id="sung" cx=".4" cy=".35" r=".75">
      <stop offset="0" stopColor="#fff7b8" />
      <stop offset=".55" stopColor="#ffd84a" />
      <stop offset="1" stopColor="#ffb02e" />
    </radialGradient>
    <radialGradient id="crabg" cx=".4" cy=".25" r=".85">
      <stop offset="0" stopColor="#ffb08e" />
      <stop offset=".5" stopColor="#fb7455" />
      <stop offset="1" stopColor="#d6452f" />
    </radialGradient>
    <linearGradient id="straw" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset="1" stopColor="#eebf5c" />
    </linearGradient>
    <radialGradient id="tealg" cx=".4" cy=".25" r=".9">
      <stop offset="0" stopColor="#d3fbf6" />
      <stop offset=".5" stopColor="#5fd6d6" />
      <stop offset="1" stopColor="#1f9fb4" />
    </radialGradient>
    <radialGradient id="sandg" cx=".4" cy=".25" r=".9">
      <stop offset="0" stopColor="#ffeebc" />
      <stop offset=".55" stopColor="#f3c76c" />
      <stop offset="1" stopColor="#cf9238" />
    </radialGradient>
    <linearGradient id="leaf" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a6d765" />
      <stop offset="1" stopColor="#3f9a55" />
    </linearGradient>
    <linearGradient id="flameg" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe25a" />
      <stop offset="1" stopColor="#ff7a3a" />
    </linearGradient>
  </defs>
);

/* ================= the captain ================= */
/** cut: the painted ponytail, which is left out and drawn again so that it can fly; root: where it is tied; face: between the eyes, and half the gap */
const POSE: Record<string, {face: [number, number, number]; tilt?: number; mouth?: boolean; side?: boolean; root: XY; out: number; cut: XY[][]}> = {
  sail: {face: [394, 132, 24], root: [252, 52], out: -1, cut: [[[270, 28], [250, 44], [243, 60], [246, 84], [250, 120], [262, 165], [285, 200], [290, 225], [280, 236], [258, 248], [236, 264], [214, 288], [200, 318], [187, 376], [176, 424], [150, 450], [60, 450], [60, 0], [270, 0]]]},
  look: {face: [386, 142, 24], root: [234, 56], out: -1, cut: [[[252, 28], [234, 43], [223, 64], [225, 88], [226, 128], [242, 176], [268, 214], [254, 248], [230, 266], [202, 296], [182, 326], [162, 384], [146, 432], [120, 460], [30, 460], [30, 0], [252, 0]]]},
  relax: {face: [370, 137, 30], root: [272, 54], out: -1, cut: [[[292, 26], [270, 42], [263, 60], [265, 80], [270, 110], [274, 142], [280, 192], [288, 236], [278, 260], [258, 276], [234, 296], [220, 336], [206, 384], [188, 420], [170, 440], [110, 440], [110, 0], [292, 0]]]},
  walk: {face: [416, 140, 0], side: true, root: [254, 56], out: -1, cut: [[[272, 26], [252, 42], [245, 60], [247, 84], [246, 110], [248, 150], [258, 180], [250, 225], [225, 260], [190, 298], [100, 390], [-5, 390], [-5, -5], [272, -5]]]},
  hop: {face: [529, 200, 31], root: [505, 52], out: -1, cut: [[[552, 62], [540, 49], [520, 45], [500, 51], [490, 66], [474, 90], [460, 120], [450, 150], [441, 180], [425, 200], [410, 262], [190, 290], [180, -5], [560, -5]]]},
  wind: {face: [499, 152, 24], tilt: 4, root: [366, 62], out: -1, cut: [[[384, 36], [364, 53], [355, 74], [356, 94], [350, 100], [340, 180], [300, 230], [-5, 230], [-5, -5], [384, -5]]]},
  yawn: {face: [376, 212, 24], tilt: 6, mouth: false, root: [226, 184], out: -1, cut: [[[236, 150], [219, 170], [218, 222], [222, 270], [206, 254], [182, 214], [157, 184], [165, 150]], [[120, 262], [150, 320], [182, 376], [222, 432], [246, 472], [256, 530], [262, 590], [80, 590], [80, 262]]]},
  cheer: {face: [324, 215, 26], tilt: -4, root: [456, 164], out: 1, cut: [[[436, 138], [458, 152], [469, 172], [469, 196], [500, 215], [600, 215], [640, 190], [655, 110], [664, 0], [436, -5]]]},
};
export type Pose = 'sail' | 'look' | 'relax' | 'walk' | 'hop' | 'wind' | 'yawn' | 'cheer';
const K0 = 1257; // how tall she stands in the pictures
const Hair: React.FC<{t: number; root: XY; out: number; w: number; seed?: number}> = ({t, root, out, w, seed = 0}) => {
  const a = Math.min(1, Math.abs(w)),
    s = Math.sign(w) || out,
    len = 400,
    strand = (L: number, wide: number, ph: number, lift: number) => {
      const N = 13,
        mid: XY[] = [...Array(N)].map((_, i) => {
          const q = i / (N - 1),
            wave = Math.sin(TAU * (q * 0.95 - t * (0.5 + a * 0.9) + ph)) * (10 + 44 * a) * q,
            hang = L * q * Math.sqrt(Math.max(0, 1 - a * a * 0.97));
          return [root[0] + s * a * L * q * 0.95 + out * (26 * Math.sin(Math.PI * Math.min(1, q * 2.2)) * (1 - a) + 18 * q * (1 - a)) + wave * (1 - a) * 0.4, root[1] + hang + wave * a - lift * Math.sin(Math.PI * Math.min(1, q * 1.7))];
        });
      const l: XY[] = [],
        r: XY[] = [];
      mid.forEach((p, i) => {
        const q = i / (N - 1),
          n = mid[Math.min(N - 1, i + 1)],
          b = mid[Math.max(0, i - 1)],
          dx = n[0] - b[0],
          dy = n[1] - b[1],
          m = Math.hypot(dx, dy) || 1,
          h = wide * (0.42 + 1.1 * Math.sin(Math.PI * Math.min(1, q * 1.15 + 0.08)) ** 0.8) * (q > 0.6 ? 1 - ((q - 0.6) / 0.4) ** 1.3 : 1);
        l.push([p[0] - (dy / m) * h, p[1] + (dx / m) * h]);
        r.unshift([p[0] + (dy / m) * h, p[1] - (dx / m) * h]);
      });
      return smooth([...l, ...r], true);
    };
  return (
    <g>
      <path d={strand(len, 33, seed, 26)} fill="#1d2e3e" />
      <path d={strand(len * 0.8, 20, seed + 0.17, 44)} fill="#1d2e3e" />
      <path d={strand(len * 0.72, 5, seed + 0.03, 30)} fill="#3b5670" opacity=".8" />
    </g>
  );
};
export const Girl: React.FC<{t: number; id?: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; wind?: number; shut?: number; sq?: number; o?: number}> = ({t, id = 'relax', x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, wind = 0, shut = 0, sq = 1, o = 1}) => {
  const P = POSE[id],
    [pw, ph] = DIM[id],
    k = gh / K0;
  const [fx, fy, g] = P.face;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (2 - sq)} ${k * sq * (1 + sn(t, 2.8) * 0.004)}) translate(${-pw / 2} ${-ph})`}>
      <Hair t={t} root={P.root} out={P.out} w={flip ? -wind : wind} />
      <clipPath id={'cut' + id}>
        <path clipRule="evenodd" d={`M-20 -20H${pw + 20}V${ph + 20}H-20Z` + P.cut.map((c) => 'M' + c.map((q) => q.join(' ')).join('L') + 'Z').join('')} />
      </clipPath>
      <g clipPath={`url(#cut${id})`}>
        <Pic id={id} x={0} y={0} w={pw} />
      </g>
      <g transform={`translate(${fx} ${fy}) rotate(${P.tilt || 0})`}>
        {P.side ? (
          <g>
            <ellipse cx={-14} cy={32} rx={13} ry={8} fill="#f0584a" opacity=".35" />
            <Eye x={2} y={0} r={13} ry={19} lx={lx} ly={ly} p={0.6} skin="#de9b66" closed={mood === 'happy' || mood === 'laugh' ? 1 : Math.max(shut, blink(t, 0.5))} happy={mood === 'happy' || mood === 'laugh'} brow={[0.5, -6, 0]} bc="#1d2e3e" line="#1c1c33" />
            <path d="M-6 47Q8 60 22 44" stroke="#7c2f33" strokeWidth={5.5} fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <KFace t={t} cx={0} cy={0} g={g} mood={mood === 'sour' ? 'sly' : mood} lx={lx} ly={ly} skin="#de9b66" bc="#1d2e3e" shut={shut} mouth={mood !== 'sour' && (P.mouth ?? true)} />
            {mood === 'sour' && <path d="M-20 52Q0 32 20 50" stroke="#7c2f33" strokeWidth={6} fill="none" strokeLinecap="round" />}
          </g>
        )}
      </g>
    </g>
  );
};
const DIM: Record<string, XY> = {sail: [939, 1055], hop: [1060, 1252], relax: [769, 1257], walk: [711, 1220], look: [651, 1256], wind: [849, 1224], yawn: [693, 1352], cheer: [795, 1287]};
export const Shade: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 0.22}) => <ellipse cx={x} cy={y} rx={Math.max(0, r)} ry={Math.max(0, r * 0.13)} fill="#4a4a86" opacity={o} />;

/** an eye that closes to a soft line, so that no lid of the wrong colour shows on ground, water or hull */
const Peep: React.FC<React.ComponentProps<typeof Eye>> = (p) =>
  (p.closed ?? 0) > 0.35 && !p.happy ? <path d={`M${p.x - p.r * 0.8} ${p.y - p.r * 0.1}q${p.r * 0.8} ${p.r * 0.7} ${p.r * 1.6} 0`} stroke={p.line} strokeWidth={p.r * 0.24} fill="none" strokeLinecap="round" /> : <Eye {...p} closed={p.happy ? p.closed : 0} />;

/* ================= the boat ================= */
export const Bow: React.FC<{x: number; y: number; s?: number; a?: number; t: number}> = ({x, y, s = 1, a = 0, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#a8324a" strokeWidth={3.5} strokeLinejoin="round" fill="#ff6f91">
    <path d={`M0 4Q-18 26 ${-22 + sn(t, 1.6) * 3} 48L-8 42L0 52Q2 26 0 4Z`} />
    <path d={`M0 4Q16 24 ${22 + sn(t, 1.6, 0.2) * 3} 44L10 42L4 50Q0 26 0 4Z`} />
    <path d="M0 0Q-34 -34 -46 -12Q-50 16 0 0Z" />
    <path d="M0 0Q34 -34 46 -12Q50 16 0 0Z" />
    <path d="M-10 -3Q-26 -16 -34 -10M10 -3Q26 -16 34 -10" fill="none" stroke="#ffc1d0" />
    <rect x={-10} y={-10} width={20} height={20} rx={7} fill="#ff4f7b" />
  </g>
);
export type Look = {mood?: Mood; lx?: number; ly?: number; shut?: number};
/** x,y is the waterline under the middle of the boat; it sails to the right, or to the left when flipped. wind is world wind */
export const Boat: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; wind?: number; go?: number; face?: Look; girl?: (Look & {id?: Pose}) | null; tilt?: number; web?: boolean; wet?: boolean}> = ({t, x, y, s = 1, flip, wind = 0, go = 0, face = {}, girl, tilt = 0, web, wet = true}) => {
  const uid = React.useId().replace(/:/g, ''),
    w = flip ? -wind : wind,
    full = (w < 0 ? -1 : 1) * Math.max(0.26, Math.abs(w)), // even a sleepy sail has some belly
    shut = Math.max(face.shut ?? 0, blink(t, 2.2)),
    a = Math.abs(w),
    limp = 1 - Math.min(1, a),
    fl = (p: number) => sn(t, 0.55, p) * (3 + 11 * limp) + sn(t, 1.7, p) * 9 * limp,
    X = (q: number) => 62 + q * full,
    ang = sn(t, 2.1) * 2 + tilt + w * 3 * Math.min(1, go + 0.3),
    up = sn(t, 1.7, 0.2) * 5;
  const sail = `M62 -500C${X(120)} ${-470 + fl(0)} ${X(330) + fl(0.3)} ${-330 + fl(0.1)} ${X(262) + fl(0.5)} ${-152 + fl(0.2) * 0.5}Q${X(150)} ${-112 - 22 * a} 62 -140Z`;
  const wave = [...Array(17)].map((_, i) => [-420 + i * 52.5, 4 + Math.sin(i * 0.9 + t * 3) * 5] as XY);
  const flag = [...Array(7)].map((_, i) => [(i / 6) * (w >= 0 ? 1 : -1) * mix(26, 92, Math.min(1, a)), (i / 6) * 52 * limp + Math.sin(i * 1.1 - t * 11) * (2 + i * 1.3)] as XY);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {wet && <ellipse cx={10} cy={12} rx={270} ry={17} fill="#1f7f96" opacity=".28" />}
      <clipPath id={'w' + uid}>
        <path d={wet ? `M-600 -900H700V${wave[16][1]}L${[...wave].reverse().map((p) => p.map((q) => q.toFixed(1)).join(' ')).join('L')}L-600 4Z` : 'M-600 -900H700V200H-600Z'} />
      </clipPath>
      <g clipPath={`url(#w${uid})`}>
        <g transform={`translate(0 ${up - 26}) rotate(${ang})`} strokeLinejoin="round" strokeLinecap="round">
          {/* mast, flag */}
          <rect x={55} y={-545} width={14} height={470} rx={7} fill="url(#wood)" stroke={NAVY} strokeWidth={5} />
          <g transform="translate(62 -548)">
            <path d={smooth([[0, -16], ...flag.map(([p, q], i) => [p, q - 15 + i * 0.6] as XY), ...[...flag].reverse().map(([p, q], i) => [p, q + 17 - (6 - i) * 0.6] as XY), [0, 18]], true)} fill="#ff6a55" stroke={NAVY} strokeWidth={4.5} />
            <circle r={8} cy={-20} fill="#ffd84a" stroke={NAVY} strokeWidth={4} />
          </g>
          {/* sail */}
          <path d={sail} fill="url(#sailg)" stroke={NAVY} strokeWidth={6} />
          <clipPath id={'s' + uid}>
            <path d={sail} />
          </clipPath>
          <g clipPath={`url(#s${uid})`}>
            <path d={`M-400 ${-205}Q62 ${-250 + 30 * a} 520 -205V-90H-400Z`} fill="#25b8c4" />
            <path d={`M-400 ${-232}Q62 ${-277 + 30 * a} 520 -232V-216Q62 ${-261 + 30 * a} -400 -216Z`} fill="#ff7a5e" />
            {a > 0.25 && (
              <g transform={`translate(${X(118)} -318) scale(${Math.min(1, a)} 1)`}>
                {[...Array(8)].map((_, i) => (
                  <rect key={i} x={-4.5} y={-58} width={9} height={15} rx={4} fill="#ffb02e" transform={`rotate(${i * 45 + t * 12})`} />
                ))}
                <circle r={36} fill="#ffd23a" />
              </g>
            )}
            <path d={`M62 -500C${X(60)} -420 ${X(120)} -300 ${X(80)} -120L62 -120Z`} fill="#8fa9c8" opacity=".35" />
          </g>
          {/* captain */}
          {girl && <Girl t={t} id={girl.id || 'sail'} x={-70} y={39} gh={K0 * 0.36} mood={girl.mood || 'happy2'} lx={girl.lx ?? 0.7} ly={girl.ly} shut={girl.shut} wind={w} />}
          {/* hull */}
          <path d="M-222 -96Q-120 -78 60 -84Q180 -90 262 -128Q236 -20 170 46H-160Q-212 -10 -222 -96Z" fill="url(#hull)" stroke={NAVY} strokeWidth={7} />
          <path d="M-214 -54Q-100 -38 60 -44Q170 -50 246 -84L240 -66Q170 -28 60 -22Q-100 -16 -206 -32Z" fill="#25b8c4" opacity=".95" />
          <path d="M-206 -86Q-110 -70 40 -74" stroke="#fff" strokeWidth={6} fill="none" opacity=".9" />
          <path d="M-196 0Q0 30 190 0L166 46H-160Z" fill="#7f9cc4" opacity=".35" />
          {/* the oars, never used */}
          <g>
            <path d="M54 -104L-262 -88" stroke={NAVY} strokeWidth={19} />
            <path d="M54 -104L-262 -88" stroke="#d99a55" strokeWidth={10} />
            <path d="M50 -92L-256 -112" stroke={NAVY} strokeWidth={19} />
            <path d="M50 -92L-256 -112" stroke="#f2bd7c" strokeWidth={10} />
            <path d="M-246 -98Q-300 -110 -350 -92Q-362 -78 -346 -68Q-296 -60 -248 -78Z" fill="#ffd84a" stroke={NAVY} strokeWidth={5} />
            <path d="M-242 -122Q-290 -146 -340 -140Q-354 -130 -342 -116Q-296 -98 -244 -102Z" fill="#ffe58a" stroke={NAVY} strokeWidth={5} />
            {web && <Web t={t} />}
            <Bow t={t} x={-196} y={-99} s={0.95} a={-4} />
          </g>
          {/* its face */}
          <g transform="translate(150 -46)">
            {[-1, 1].map((d) => (
              <Peep key={d} x={d * 27} y={-6} r={face.mood === 'shock' ? 21 : 18} ry={face.mood === 'shock' ? 25 : 21} w="#fff" pc={NAVY} skin="#dfe9f2" lx={face.lx ?? 0.6} ly={face.ly ?? 0} p={face.mood === 'shock' ? 0.4 : 0.58} closed={face.mood === 'laugh' ? 1 : shut} happy={face.mood === 'laugh'} line={NAVY} brow={face.mood === 'worry' ? [0.35, d * 16, 0] : face.mood === 'sly' ? [0.3, d * -14, 0] : null} bc={NAVY} />
            ))}
            {[-1, 1].map((d) => (
              <circle key={d} cx={d * 27} cy={-6} r={face.mood === 'laugh' || shut > 0.3 ? 0 : 20} fill="none" stroke={NAVY} strokeWidth={3} />
            ))}
            <ellipse cx={-54} cy={16} rx={12} ry={8} fill="#ff8f7a" opacity=".65" />
            <ellipse cx={54} cy={16} rx={12} ry={8} fill="#ff8f7a" opacity=".65" />
            {face.mood === 'shock' ? <ellipse cy={26} rx={9} ry={12} fill={NAVY} /> : face.mood === 'laugh' || face.mood === 'happy2' ? <path d="M-20 16Q0 50 20 16Z" fill="#8f2440" stroke={NAVY} strokeWidth={4.5} /> : <path d={face.mood === 'worry' ? 'M-14 28Q0 14 14 28' : 'M-15 18Q0 34 15 18'} stroke={NAVY} strokeWidth={6} fill="none" />}
          </g>
        </g>
      </g>
      {wet && (
        <g>
          <path d={smooth(wave.slice(3, 14).map(([p, q]) => [p, q + 1] as XY))} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".95" />
          {go > 0.05 &&
            [...Array(12)].map((_, i) => {
              const q = (t * (1.3 + rnd(i) * 0.7) + rnd(i * 3)) % 1,
                far = 60 + rnd(i * 5) * 130;
              return <circle key={i} cx={232 + q * far * 0.5} cy={-Math.sin(q * Math.PI) * (26 + 60 * rnd(i * 7)) * go + 6} r={(11 - 8 * q) * go} fill="#fff" stroke="#8fd9e6" strokeWidth={2} />;
            })}
          {go > 0.05 && [0, 1, 2].map((i) => <path key={i} d={`M${-230 - i * 90 - ((t * 130) % 90)} ${8 + i * 7}h${-70 * go}`} stroke="#fff" strokeWidth={8 - i * 1.6} strokeLinecap="round" opacity={0.85 - i * 0.2} />)}
        </g>
      )}
    </g>
  );
};
const Web: React.FC<{t: number}> = ({t}) => (
  <g>
    <g stroke="#fff" strokeWidth={2.6} fill="none">
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M-262 -104L${-262 + Math.cos(2.2 + i * 0.42) * 92} ${-104 - Math.sin(2.2 + i * 0.42) * 92}`} />
      ))}
      {[30, 52, 74].map((r) => (
        <path key={r} d={'M' + [0, 1, 2, 3, 4].map((i) => `${(-262 + Math.cos(2.2 + i * 0.42) * r).toFixed(1)} ${(-104 - Math.sin(2.2 + i * 0.42) * r).toFixed(1)}`).join('L')} />
      ))}
    </g>
    <g transform={`translate(-318 ${-196 + Math.abs(sn(t, 1.7)) * 26})`} stroke={NAVY} strokeWidth={3}>
      <path d="M0 -14V-60" stroke="#fff" />
      {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={d + '' + i} d={`M${d * 10} ${i * 5 - 4}q${d * 14} ${-10 + i * 5} ${d * 20} ${4 + i * 7 + sn(t, 0.6, i * 0.2) * 3}`} fill="none" />))}
      <circle r={16} fill="#8f6fd0" />
      {[-6, 6].map((d) => (
        <g key={d}>
          <circle cx={d} cy={-3} r={5.4} fill="#fff" strokeWidth={1.6} />
          <circle cx={d + 1.4} cy={-2} r={2.4} fill={NAVY} stroke="none" />
        </g>
      ))}
      <path d="M-5 7q5 5 10 0" fill="none" />
    </g>
  </g>
);

/* ================= the air ================= */
/** a parcel of air. h = heat: 0 cool and blue, 1 warm, coral and swollen */
export const Puff: React.FC<{t: number; x: number; y: number; r?: number; h?: number; seed?: number; mood?: 'joy' | 'calm' | 'shock' | 'brr' | 'sly'; lx?: number; ly?: number; go?: XY; sx?: number; o?: number}> = ({t, x, y, r = 44, h = 0, seed = 0, mood, lx = 0, ly = 0, go, sx = 1, o = 1}) => {
  if (r <= 1 || o <= 0) return null;
  const R = r * (0.86 + 0.42 * h) * (1 + sn(t, 1.5, rnd(seed)) * 0.035),
    m = mood || (h > 0.55 ? 'joy' : 'calm'),
    line = h < 0.5 ? mixc('#2f78b8', '#8d5a9c', h * 2) : mixc('#8d5a9c', '#c23f2a', h * 2 - 1),
    lobes: [number, number, number][] = [[-0.62, 0.16, 0.56], [0.64, 0.14, 0.54], [-0.3, -0.36, 0.6], [0.34, -0.34, 0.58], [0, 0.26, 0.66]],
    shut = m === 'joy' ? 0 : blink(t, rnd(seed) * 3),
    wig = m === 'brr' ? sn(t, 0.11) * 2.5 : 0;
  return (
    <g transform={`translate(${x + wig} ${y}) scale(${(R / 50) * sx} ${R / 50})`} opacity={o}>
      {go && (
        <g stroke={h > 0.5 ? '#ffd2bd' : '#ffffff'} strokeWidth={8} strokeLinecap="round" opacity=".9">
          {[-22, 4, 28].map((q, i) => {
            const L = 24 + 16 * ((t * 2.3 + i * 0.4 + rnd(seed)) % 1);
            return <path key={i} d={`M${-go[0] * 74 + go[1] * q} ${-go[1] * 74 + go[0] * q}l${-go[0] * L} ${-go[1] * L}`} />;
          })}
        </g>
      )}
      <g fill={line}>
        {lobes.map(([a, b, c], i) => (
          <circle key={i} cx={a * 50 + sn(t, 1.9, i * 0.2 + rnd(seed)) * 1.6} cy={b * 50} r={c * 50 + 4.6} />
        ))}
      </g>
      <g fill={`url(#pf${Math.round(cl(h) * 10)})`}>
        <ellipse cy={0} rx={50} ry={38} />
        {lobes.map(([a, b, c], i) => (
          <circle key={i} cx={a * 50 + sn(t, 1.9, i * 0.2 + rnd(seed)) * 1.6} cy={b * 50} r={c * 50} />
        ))}
      </g>
      <ellipse cx={-26} cy={-38} rx={13} ry={7} fill="#fff" opacity=".85" transform="rotate(-28 -26 -38)" />
      <g transform={`translate(${lx * 5} ${ly * 4})`}>
        {[-15, 15].map((d) =>
          m === 'joy' || shut > 0.6 ? (
            <path key={d} d={m === 'joy' ? `M${d - 8} 1Q${d} -11 ${d + 8} 1` : `M${d - 8} -3q8 6 16 0`} stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <g key={d}>
              <ellipse cx={d} cy={-3} rx={m === 'shock' ? 11 : 9} ry={m === 'shock' ? 13 : 10.5} fill="#fff" stroke={NAVY} strokeWidth={2.4} />
              <circle cx={d + lx * 3.5} cy={-3 + ly * 3.5} r={5.2} fill={NAVY} />
              <circle cx={d + lx * 3.5 + 1.8} cy={-5 + ly * 3.5} r={1.7} fill="#fff" />
              {m === 'sly' && <path d={`M${d - 9} ${-13 + (d < 0 ? 0 : -3)}l18 ${d < 0 ? 3 : -1}`} stroke={NAVY} strokeWidth={4} strokeLinecap="round" />}
            </g>
          ),
        )}
        <ellipse cx={-29} cy={11} rx={7} ry={4.5} fill="#ff7a70" opacity={0.3 + 0.35 * h} />
        <ellipse cx={29} cy={11} rx={7} ry={4.5} fill="#ff7a70" opacity={0.3 + 0.35 * h} />
        {m === 'joy' ? <path d="M-11 9Q0 29 11 9Z" fill="#8f2440" stroke={NAVY} strokeWidth={3} strokeLinejoin="round" /> : m === 'shock' ? <ellipse cy={18} rx={5} ry={7} fill={NAVY} /> : m === 'brr' ? <path d="M-12 16l5 -5l5 5l5 -5l5 5l5 -5" stroke={NAVY} strokeWidth={3.6} fill="none" strokeLinejoin="round" /> : <path d="M-8 12Q0 20 8 12" stroke={NAVY} strokeWidth={4.4} fill="none" strokeLinecap="round" />}
      </g>
    </g>
  );
};
/** white ribbons of wind that curl. dir +1 to the right, -1 to the left */
export const Gust: React.FC<{t: number; dir: number; n?: number; y0?: number; y1?: number; x0?: number; x1?: number; o?: number; seed?: number; v?: number; s?: number; c?: string}> = ({t, dir, n = 7, y0 = 150, y1 = 800, x0 = 0, x1 = 1920, o = 0.85, seed = 0, v = 1, s = 1, c = '#ffffff'}) => (
  <g fill="none" stroke={c} strokeLinecap="round" opacity={o}>
    {[...Array(n)].map((_, i) => {
      const k = t * v * (0.42 + 0.2 * rnd(i + seed)) + rnd(i * 3 + seed),
        q = k % 1,
        j = Math.floor(k),
        x = mix(x0, x1, dir > 0 ? rnd(i * 5 + j * 7 + seed) * 0.8 : 1 - rnd(i * 5 + j * 7 + seed) * 0.8),
        y = y0 + ((i + rnd(j * 3 + i)) / n) * (y1 - y0);
      return (
        <path
          key={i}
          transform={`translate(${x + dir * q * 260} ${y}) scale(${dir * s * (0.8 + 0.6 * rnd(i * 9))} ${s * (0.8 + 0.6 * rnd(i * 9))})`}
          d="M-260 6C-160 -26 -60 34 60 4C130 -14 176 -34 170 -66C164 -92 122 -90 124 -62C126 -44 148 -42 156 -52"
          pathLength={1}
          strokeWidth={7}
          strokeDasharray="0.55 2"
          strokeDashoffset={0.55 - q * 1.55}
          opacity={Math.sin(Math.PI * q) ** 0.5}
        />
      );
    })}
  </g>
);

/* ================= the wheel of air over the coast (positions on the painting "slice") ================= */
export const LP = {x0: 430, x1: 1500, y0: 165, y1: 585, r: 150};
const lpW = LP.x1 - LP.x0 - 2 * LP.r,
  lpH = LP.y1 - LP.y0 - 2 * LP.r,
  lpQ = (Math.PI * LP.r) / 2,
  lpP = 2 * lpW + 2 * lpH + 4 * lpQ;
/** u runs round once from 0 to 1, clockwise, starting low on the left: up over the land, out to sea high up, down over the sea, back along the water */
export const loopAt = (u: number): [number, number, number] => {
  let d = (((u % 1) + 1) % 1) * lpP;
  const arc = (cx: number, cy: number, a0: number): [number, number, number] => {
    const a = a0 + d / LP.r;
    return [cx + Math.cos(a) * LP.r, cy + Math.sin(a) * LP.r, a + Math.PI / 2];
  };
  if (d < lpQ) return arc(LP.x0 + LP.r, LP.y1 - LP.r, Math.PI / 2);
  d -= lpQ;
  if (d < lpH) return [LP.x0, LP.y1 - LP.r - d, -Math.PI / 2];
  d -= lpH;
  if (d < lpQ) return arc(LP.x0 + LP.r, LP.y0 + LP.r, Math.PI);
  d -= lpQ;
  if (d < lpW) return [LP.x0 + LP.r + d, LP.y0, 0];
  d -= lpW;
  if (d < lpQ) return arc(LP.x1 - LP.r, LP.y0 + LP.r, -Math.PI / 2);
  d -= lpQ;
  if (d < lpH) return [LP.x1, LP.y0 + LP.r + d, Math.PI / 2];
  d -= lpH;
  if (d < lpQ) return arc(LP.x1 - LP.r, LP.y1 - LP.r, 0);
  d -= lpQ;
  return [LP.x1 - LP.r - d, LP.y1, Math.PI];
};
/** how warm the air is at a place on the wheel. night 0: warmed over the land; night 1: warmed over the sea */
export const loopHeat = (u: number, night: number) => {
  const [x, y] = loopAt(u),
    side = (q: number) => {
      const low = cl((y - LP.y0) / (LP.y1 - LP.y0)); // 1 at the bottom
      const over = cl(1 - q * 1.05); // 1 over the warm side
      return cl(over * 1.5 - low * 0.25 * (1 - over) - (low > 0.9 ? cl(q * 4) * 0.9 : 0));
    },
    q = (x - LP.x0) / (LP.x1 - LP.x0);
  return mix(side(q), side(1 - q), night);
};
/** the whole wheel. turn = how far it has gone round (1 = once); dir = which way it is going now; n puffs */
export const Wheel: React.FC<{t: number; turn: number; dir: number; night?: number; n?: number; r?: number; o?: number; show?: (i: number) => number; mood?: (i: number, h: number) => 'joy' | 'calm' | 'shock' | 'brr' | 'sly' | undefined; hero?: number}> = ({t, turn, dir, night = 0, n = 12, r = 54, o = 1, show, mood}) => (
  <g opacity={o}>
    <rect x={LP.x0} y={LP.y0} width={LP.x1 - LP.x0} height={LP.y1 - LP.y0} rx={LP.r} fill="none" stroke="#fff" strokeWidth={74} opacity=".5" />
    {[...Array(n)].map((_, i) => {
      const u = (i + 0.5) / n + turn + 0.013,
        [x, y, a] = loopAt(u);
      return <path key={i} d="M-13 -17L9 0L-13 17" stroke={mixc('#4aa3e0', '#f5684c', loopHeat(u, night))} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.75 * Math.min(1, Math.abs(dir) * 1.5)} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + (dir < 0 ? 180 : 0)})`} />;
    })}
    {[...Array(n)].map((_, i) => {
      const u = i / n + turn + 0.013,
        [x, y, a] = loopAt(u),
        h = loopHeat(u, night),
        d = dir < 0 ? -1 : 1;
      return <Puff key={i} t={t} x={x} y={y + sn(t, 1.3, rnd(i)) * 5} r={r * (show ? show(i) : 1)} h={h} seed={i} mood={mood?.(i, h)} lx={Math.cos(a) * d * Math.min(1, Math.abs(dir) * 2)} ly={Math.sin(a) * d * Math.min(1, Math.abs(dir) * 2)} />;
    })}
  </g>
);

/* ================= Land and Sea, two neighbours. Their faces are in the cut-away coast of "slice" ================= */
const LANDP = 'M-100 690H480L640 686L780 706L940 732L880 760L640 778L800 842Q900 880 960 945Q1010 1010 1080 1032L1210 1160H-100Z';
export const Hand: React.FC<{x: number; y: number; a?: number; s?: number; c?: 'sand' | 'teal'; flip?: boolean}> = ({x, y, a = 0, s = 1, c = 'sand', flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} fill={`url(#${c}g)`} stroke={c === 'sand' ? '#8a5420' : '#12657c'} strokeWidth={5} strokeLinejoin="round">
    <path d="M-20 60Q-30 10 -34 -6Q-36 -22 -24 -20Q-18 -18 -16 -4L-14 -44Q-12 -58 -2 -56Q6 -54 6 -42L8 -50Q14 -62 22 -54Q28 -48 26 -34Q34 -40 38 -28Q42 -6 24 20L22 60Z" />
  </g>
);
/** temper 0 (cool, lilac) .. 0.5 (himself) .. 1 (red hot) */
export const Land: React.FC<{t: number; temper?: number; mood?: Mood; lx?: number; ly?: number; fan?: number; scarf?: number; shut?: number; x?: number; y?: number}> = ({t, temper = 0.5, mood = 'calm', lx = 0, ly = 0, fan = 0, scarf = 0, shut = 0, x = 370, y = 868}) => {
  const hot = cl(temper * 2 - 1),
    cold = cl(1 - temper * 2),
    shake = hot > 0.7 ? sn(t, 0.09) * 3 * hot : cold > 0.7 ? sn(t, 0.12) * 2.4 : 0,
    ink = '#6b3410',
    br = mood === 'sour' ? -22 : mood === 'worry' ? 20 : mood === 'shock' ? -4 : 4;
  return (
    <g>
      <path d={LANDP} fill="#ff4a2a" opacity={0.5 * hot} />
      <path d={LANDP} fill="#a99cf0" opacity={0.42 * cold} />
      {hot > 0.2 &&
        [...Array(9)].map((_, i) => {
          const q = (t * 0.7 + rnd(i * 3)) % 1;
          return <path key={i} d={`M${60 + i * 95} ${676 - q * 90}q14 -16 0 -32t0 -32`} stroke="#ff8a5c" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * hot * 0.8} />;
        })}
      <g transform={`translate(${x + shake} ${y}) scale(${1 + hot * 0.06})`}>
        <ellipse cx={-122} cy={34} rx={32} ry={20} fill="#ff5a3a" opacity={0.35 + 0.4 * hot} />
        <ellipse cx={122} cy={34} rx={32} ry={20} fill="#ff5a3a" opacity={0.35 + 0.4 * hot} />
        {[-1, 1].map((d) => (
          <g key={d}>
            {mood !== 'laugh' && mood !== 'happy' && Math.max(shut, blink(t, 1.1)) < 0.3 && <ellipse cx={d * 64} rx={42} ry={48} fill="none" stroke={ink} strokeWidth={9} />}
            <Peep x={d * 64} y={0} r={mood === 'shock' ? 41 : 39} ry={46} lx={lx} ly={ly} w="#fffaf0" pc="#3a1c08" skin="#e2a456" lid={mood === 'sour' ? 0.26 : 0} la={mood === 'sour' ? d * -13 : 0} closed={mood === 'laugh' || mood === 'happy' ? 1 : Math.max(shut, blink(t, 1.1))} happy={mood === 'laugh' || mood === 'happy'} line="#3a1c08" p={mood === 'shock' ? 0.38 : 0.5} />
            <path d={`M${d * 64 - 46} ${-66 - d * br * 0.9}Q${d * 64} ${-88} ${d * 64 + 46} ${-66 + d * br * 0.9}`} stroke="#5a8a2e" strokeWidth={24} fill="none" strokeLinecap="round" />
            <path d={`M${d * 64 - 30} ${-74 - d * br * 0.6}l4 -16M${d * 64} ${-82}l0 -18M${d * 64 + 28} ${-74 + d * br * 0.6}l8 -14`} stroke="#5a8a2e" strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
        {mood === 'sour' ? (
          <g>
            <path d="M-52 74Q0 50 52 74L46 98Q0 78 -46 98Z" fill="#fff" stroke={ink} strokeWidth={8} strokeLinejoin="round" />
            <path d="M-26 62V88M0 60V84M26 62V88" stroke={ink} strokeWidth={5} />
          </g>
        ) : mood === 'laugh' || mood === 'happy2' ? (
          <path d="M-50 58Q0 134 50 58Q0 72 -50 58Z" fill="#8f2440" stroke={ink} strokeWidth={8} strokeLinejoin="round" />
        ) : mood === 'shock' ? (
          <ellipse cy={82} rx={18} ry={24} fill="#5a1f10" stroke={ink} strokeWidth={6} />
        ) : mood === 'worry' ? (
          <path d="M-48 84l16 -14l16 14l16 -14l16 14l16 -14l16 14" stroke={ink} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        ) : (
          <path d="M-34 66Q0 92 34 66" stroke={ink} strokeWidth={10} fill="none" strokeLinecap="round" />
        )}
        {scarf > 0 && (
          <g transform={`translate(0 ${116 + (1 - scarf) * 90})`} opacity={cl(scarf * 2)} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
            <path d={`M96 10Q${150 + sn(t, 1.4) * 8} 50 ${132 + sn(t, 1.4) * 12} 110L84 104Q96 50 60 20Z`} fill="#25b8c4" />
            <path d="M-190 -14Q0 40 190 -14L196 28Q0 84 -196 28Z" fill="#ff7a5e" />
            {[-130, -70, -10, 50, 110].map((q) => (
              <path key={q} d={`M${q} ${8 + 12 * (1 - (q / 190) ** 2)}l-8 40`} stroke="#fff0d8" strokeWidth={13} />
            ))}
          </g>
        )}
      </g>
      {fan > 0 && (
        <g transform={`translate(678 ${815 + (1 - fan) * 200})`}>
          <g transform={`rotate(${-22 + sn(t, 0.5) * 20})`}>
            <path d="M0 0V-60" stroke="#8a5420" strokeWidth={16} strokeLinecap="round" />
            <path d="M0 -50Q-96 -70 -92 -150Q-50 -210 0 -206Q50 -210 92 -150Q96 -70 0 -50Z" fill="url(#leaf)" stroke="#2f6b3a" strokeWidth={6} strokeLinejoin="round" />
            <path d="M0 -54V-200M0 -54L-52 -184M0 -54L52 -184M0 -54L-84 -140M0 -54L84 -140" stroke="#d9f0a0" strokeWidth={4} />
            <Hand x={2} y={0} s={0.8} a={-6} />
          </g>
        </g>
      )}
    </g>
  );
};
export const Sea: React.FC<{t: number; warm?: number; mood?: Mood; lx?: number; ly?: number; tea?: number; shut?: number; x?: number; y?: number; lid?: number}> = ({t, warm = 0, mood = 'calm', lx = 0, ly = 0, tea = 0, shut = 0, x = 1470, y = 895, lid = 0.34}) => {
  const ink = '#0e5268',
    bob = sn(t, 4.2) * 7,
    sip = tea > 0 ? cl(sn(t, 3.4, 0.1) * 2 - 0.4) : 0;
  return (
    <g>
      {warm > 0 && <Glow x={x + 40} y={y - 20} r={460} c="#ffb48a" o={warm * 0.75} />}
      <g transform={`translate(${x} ${y + bob})`}>
        <ellipse cx={-122} cy={36} rx={30} ry={18} fill="#ff9c98" opacity=".6" />
        <ellipse cx={122} cy={36} rx={30} ry={18} fill="#ff9c98" opacity=".6" />
        {[-1, 1].map((d) => (
          <g key={d}>
            {mood !== 'laugh' && mood !== 'happy' && Math.max(shut, sip, blink(t, 0.2)) < 0.3 && <ellipse cx={d * 64} rx={42} ry={46} fill="none" stroke={ink} strokeWidth={9} />}
            <Peep x={d * 64} y={0} r={39} ry={44} lx={lx} ly={ly} w="#ffffff" pc="#0d3a50" skin="#3fb6c4" lid={mood === 'calm' ? lid : 0} closed={mood === 'laugh' || mood === 'happy' ? 1 : Math.max(shut, sip, blink(t, 0.2))} happy={mood === 'laugh' || mood === 'happy' || sip > 0.5} line="#0d3a50" p={0.52} />
            <path d={`M${d * 64 - 40} -70Q${d * 64} ${mood === 'shock' ? -104 : -88} ${d * 64 + 40} -70`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" />
          </g>
        ))}
        {mood === 'laugh' || mood === 'happy2' ? <path d="M-44 58Q0 122 44 58Q0 72 -44 58Z" fill="#8f2440" stroke={ink} strokeWidth={8} strokeLinejoin="round" /> : <path d={sip > 0.4 ? 'M-12 74Q0 84 12 74' : 'M-34 64Q0 92 34 64'} stroke={ink} strokeWidth={10} fill="none" strokeLinecap="round" />}
      </g>
      {tea > 0 && (
        <g transform={`translate(${mix(x + 250, x + 86, sip)} ${mix(y + 40, y + 92, sip) + bob + (1 - tea) * 300})`}>
          {[0, 1].map((i) => {
            const q = (t * 0.6 + i * 0.5) % 1;
            return <path key={i} d={`M${-12 + i * 26} ${-60 - q * 50}q12 -14 0 -28t0 -24`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.9} />;
          })}
          <g transform={`rotate(${-24 * sip})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
            <path d="M52 -34Q92 -36 84 -4Q76 18 44 12" fill="none" stroke={NAVY} strokeWidth={20} />
            <path d="M52 -34Q92 -36 84 -4Q76 18 44 12" fill="none" stroke="#fff" strokeWidth={9} />
            <path d="M-58 -46H58Q56 24 26 38H-26Q-56 24 -58 -46Z" fill="#fff" />
            <ellipse cy={-46} rx={58} ry={13} fill="#c9793a" />
            <path d="M-54 -12Q0 6 54 -12L50 4Q0 22 -50 4Z" fill="#ff7a5e" stroke="none" />
          </g>
          <Hand x={-4} y={56} s={0.95} c="teal" a={12} />
        </g>
      )}
    </g>
  );
};
/** the Sea as somebody who stands up out of the water (for close shots at sea) */
export const SeaBoss: React.FC<{t: number; x: number; y: number; s?: number; puff?: number; crown?: number; slip?: number; mood?: Mood; lx?: number; ly?: number; hands?: number}> = ({t, x, y, s = 1, puff = 0, crown = 0, slip = 0, mood = 'calm', lx = 0, ly = 0, hands = 0}) => {
  const w = 1 + puff * 0.2,
    h = 1 + puff * 0.3 + sn(t, 2.6) * 0.012,
    ink = '#0e5268',
    q = (i: number) => sn(t, 2.2, i * 0.13) * 7;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <g transform={`scale(${w} ${h})`}>
        <path d={`M-420 40Q-300 20 -262 -110Q-236 -330 -60 -372Q${100 + q(0)} -404 ${196 + q(1)} -300Q${250 + q(2)} -250 ${222 + q(3)} -204Q196 -250 150 -238Q226 -170 250 -70Q290 20 420 40Z`} fill="url(#tealg)" stroke={ink} strokeWidth={9} />
        <path d={`M-236 -140Q-206 -312 -52 -344Q${92 + q(0)} -372 ${176 + q(1)} -290Q${226 + q(2)} -246 ${218 + q(3)} -212`} stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={-120 + i * 74 + q(i)} cy={-352 - Math.sin((i / 4) * Math.PI) * 26 + q(i + 2)} r={24 - (i % 2) * 7} fill="#fff" stroke="#bfeef2" strokeWidth={4} />
        ))}
        <path d="M-200 0Q-120 -60 -30 -30Q60 0 150 -30Q200 -44 240 -20" stroke="#dffcfa" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".7" />
        <g transform="translate(-14 -196)">
          <ellipse cx={-112} cy={44} rx={28} ry={17} fill="#ff9c98" opacity=".7" />
          <ellipse cx={112} cy={44} rx={28} ry={17} fill="#ff9c98" opacity=".7" />
          {[-1, 1].map((d) => (
            <g key={d}>
              {mood !== 'laugh' && blink(t, 1.5) < 0.35 && <ellipse cx={d * 56} rx={41} ry={46} fill="none" stroke={ink} strokeWidth={8} />}
              <Peep x={d * 56} y={0} r={38} ry={44} lx={lx} ly={ly} w="#fff" pc="#0d3a50" skin="#6fdada" lid={mood === 'sly' ? 0.4 : 0} la={mood === 'sly' ? d * -8 : 0} closed={mood === 'laugh' ? 1 : blink(t, 1.5)} happy={mood === 'laugh'} line="#0d3a50" p={0.52} />
              <path d={`M${d * 56 - 38} ${-66 + (mood === 'worry' ? d * -14 : d * -6)}Q${d * 56} -86 ${d * 56 + 38} ${-66 + (mood === 'worry' ? d * 14 : d * 6)}`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" />
            </g>
          ))}
          {mood === 'worry' ? <path d="M-24 82Q0 66 24 82" stroke={ink} strokeWidth={10} fill="none" strokeLinecap="round" /> : mood === 'laugh' ? <path d="M-40 60Q0 118 40 60Q0 72 -40 60Z" fill="#8f2440" stroke={ink} strokeWidth={7} /> : <path d={mood === 'sly' ? 'M-34 70Q14 98 44 58' : 'M-32 64Q0 90 32 64'} stroke={ink} strokeWidth={10} fill="none" strokeLinecap="round" />}
        </g>
        {hands > 0 && (
          <g>
            <Hand x={-250} y={mix(60, -120, hands)} a={-28 + sn(t, 0.9) * 5} s={1.15} c="teal" flip />
            <Hand x={268} y={mix(60, -120, hands)} a={28 - sn(t, 0.9) * 5} s={1.15} c="teal" />
          </g>
        )}
        {crown > 0 && (
          <g transform={`translate(${10 + slip * 120} ${-372 - (1 - crown) * 420 + slip * 34}) rotate(${-6 + slip * 34})`} stroke="#a86a10" strokeWidth={7}>
            <path d="M-96 0L-112 -92L-54 -44L0 -118L54 -44L112 -92L96 0Q0 22 -96 0Z" fill="#ffd23a" />
            <path d="M-94 -10Q0 14 94 -10" stroke="#fff3b0" strokeWidth={9} fill="none" />
            {[[-112, -96], [0, -124], [112, -96]].map(([a, b], i) => (
              <circle key={i} cx={a} cy={b} r={14} fill={['#ff6a55', '#25b8c4', '#ff6a55'][i]} strokeWidth={5} />
            ))}
          </g>
        )}
      </g>
    </g>
  );
};

/* ================= Sun and Moon ================= */
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; lx?: number; ly?: number; wave?: number; glow?: number}> = ({t, x, y, r = 92, mood = 'happy2', lx = 0, ly = 0, wave = 0, glow = 1}) => (
  <g>
    <Glow x={x} y={y} r={r * 4} c="#fff2a8" o={0.75 * glow} />
    <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
      <g transform={`rotate(${t * 9})`}>
        {[...Array(14)].map((_, i) => (
          <path key={i} d={`M-15 -112L0 ${-156 - (i % 2) * 16 - sn(t, 1.1, i / 14) * 7}L15 -112Z`} transform={`rotate(${(i * 360) / 14})`} fill="#ffc531" stroke="#e8891a" strokeWidth={5} strokeLinejoin="round" />
        ))}
      </g>
      {wave > 0 && <Hand x={136} y={-34 + (1 - wave) * 60} s={0.9 * wave} a={20 + sn(t, 0.55) * 24} />}
      <circle r={102} fill="url(#sung)" stroke="#e8891a" strokeWidth={7} />
      <ellipse cx={-40} cy={-58} rx={26} ry={13} fill="#fff" opacity=".7" transform="rotate(-32 -40 -58)" />
      <g transform="translate(0 -6)">
        <KFaceBig t={t} mood={mood} lx={lx} ly={ly} ink="#7a3a08" skin="#ffd84a" />
      </g>
    </g>
  </g>
);
const KFaceBig: React.FC<{t: number; mood: Mood; lx: number; ly: number; ink: string; skin: string; shut?: number}> = ({t, mood, lx, ly, ink, skin, shut = 0}) => (
  <g>
    <ellipse cx={-62} cy={26} rx={16} ry={10} fill="#ff6a55" opacity=".5" />
    <ellipse cx={62} cy={26} rx={16} ry={10} fill="#ff6a55" opacity=".5" />
    {[-1, 1].map((d) => (
      <Peep key={d} x={d * 34} y={-6} r={19} ry={24} lx={lx} ly={ly} skin={skin} pc={ink} w="#fff" p={0.56} closed={mood === 'laugh' ? 1 : Math.max(shut, blink(t, 1.7))} happy={mood === 'laugh'} line={ink} brow={mood === 'worry' ? [0.4, d * 14, 0] : null} bc={ink} />
    ))}
    {mood === 'laugh' || mood === 'happy2' ? <path d="M-28 30Q0 72 28 30Q0 40 -28 30Z" fill="#a5324a" stroke={ink} strokeWidth={5} strokeLinejoin="round" /> : mood === 'shock' ? <ellipse cy={44} rx={9} ry={12} fill={ink} /> : <path d="M-20 34Q0 52 20 34" stroke={ink} strokeWidth={7} fill="none" strokeLinecap="round" />}
  </g>
);
/** a face for the painted moon of "evening" */
export const MoonFace: React.FC<{t: number; shut?: number; mood?: Mood; lx?: number; ly?: number; yawn?: number}> = ({t, shut = 0, mood = 'calm', lx = -0.6, ly = 0.4, yawn = 0}) => (
  <g>
    <Glow x={1650} y={226} r={330 + sn(t, 3) * 14} c="#fff8dc" o={0.6} />
    <g transform={`translate(1650 224) rotate(${sn(t, 5) * 3}) scale(.72)`}>
      <KFaceBig t={t} mood={yawn > 0.3 ? 'shock' : mood} lx={lx} ly={ly} shut={Math.max(shut, yawn)} ink="#5a5690" skin="#f3ead2" />
    </g>
  </g>
);

/* ================= the crab, who has an answer to everything ================= */
export const Hat: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#9a6a1c" strokeWidth={5} strokeLinejoin="round">
    <ellipse rx={104} ry={24} fill="url(#straw)" />
    <path d="M-54 -4Q-58 -74 0 -78Q58 -74 54 -4Q0 14 -54 -4Z" fill="url(#straw)" />
    <path d="M-55 -20Q0 0 55 -20L54 -2Q0 16 -54 -2Z" fill="#ff6a55" />
    <path d="M-90 4Q0 32 90 4" stroke="#fff6cf" strokeWidth={4} fill="none" />
  </g>
);
export const Crab: React.FC<{t: number; x: number; y: number; s?: number; go?: number; hold?: 'shade' | 'flops' | 'wave' | 'none'; cool?: boolean; air?: number; give?: number; lx?: number; shades?: boolean}> = ({t, x, y, s = 1, go = 0, hold = 'none', air = 0, give = 0, lx = 0, shades = true}) => {
  const st = (i: number, d: number) => Math.sin(t * 15 + i * 2 + d) * 9 * (go + air * 0.7);
  return (
    <g transform={`translate(${x} ${y - Math.abs(sn(t, 0.42)) * 5 * go}) scale(${s})`} stroke="#8f2a1c" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      {air < 0.5 && <ellipse cy={4} rx={82} ry={9} fill="#4a4a86" opacity=".2" stroke="none" />}
      {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={d + '' + i} d={`M${d * (34 + i * 6)} ${-24 + i * 5}Q${d * (66 + i * 6)} ${-34 + i * 12} ${d * (70 + i * 8) + st(i, d)} ${i * 1 - 1 + air * 12 + Math.max(0, -st(i, d)) * -0.5}`} fill="none" strokeWidth={9} stroke="#d6452f" />))}
      {hold === 'shade' && (
        <g transform={`translate(74 -58) rotate(${5 + sn(t, 1.3) * 3})`}>
          <path d="M0 10V-150" stroke="#8a5420" strokeWidth={8} />
          <path d="M-124 -128Q-108 -226 0 -232Q108 -226 124 -128Q94 -146 62 -128Q30 -146 0 -128Q-30 -146 -62 -128Q-94 -146 -124 -128Z" fill="#fff" stroke={NAVY} />
          <path d="M-62 -128Q-52 -214 0 -232Q-92 -222 -124 -128Q-94 -146 -62 -128ZM0 -128Q-4 -190 0 -232Q56 -210 62 -128Q30 -146 0 -128Z" fill="#25b8c4" stroke={NAVY} strokeWidth={4} />
        </g>
      )}
      {[-1, 1].map((d) => {
        const lift = hold === 'shade' && d > 0 ? 0.35 : hold === 'wave' ? 1 : hold === 'flops' ? 0.5 + give * 0.4 : air;
        return (
          <g key={d}>
            <path d={`M${d * 46} -34Q${d * 82} ${-34 - lift * 20} ${d * 78} ${-52 - lift * 34}`} fill="none" strokeWidth={11} stroke="#d6452f" />
            <g transform={`translate(${d * 78} ${-66 - lift * 36}) rotate(${d * (10 + (hold === 'wave' || air ? sn(t, 0.4) * 18 : sn(t, 1.4) * 5))})`}>
              <path d={`M0 18Q${-d * 30} 6 ${-d * 24} -24Q${-d * 10} -34 ${-d * 2} -8Q${d * 8} -38 ${d * 24} -26Q${d * 32} 4 0 18Z`} fill="url(#crabg)" />
              {hold === 'flops' && (
                <g transform={`translate(${d * -4} -40) rotate(${d * 12})`} stroke={NAVY} strokeWidth={4}>
                  <path d="M-15 24Q-22 -14 -10 -30Q0 -40 10 -30Q22 -14 15 24Q0 34 -15 24Z" fill="#ffd84a" />
                  <path d="M-15 4Q-6 -16 0 -18Q6 -16 15 4" fill="none" stroke="#25b8c4" strokeWidth={6} />
                </g>
              )}
            </g>
          </g>
        );
      })}
      <path d="M-58 -34Q-52 -74 0 -76Q52 -74 58 -34Q46 -6 0 -6Q-46 -6 -58 -34Z" fill="url(#crabg)" />
      <ellipse cx={-26} cy={-60} rx={14} ry={6} fill="#fff" opacity=".6" stroke="none" transform="rotate(-20 -26 -60)" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 17} -70V-92`} strokeWidth={8} stroke="#d6452f" />
          <circle cx={d * 18} cy={-98} r={14} fill="#fff" strokeWidth={4} />
          <circle cx={d * 18 + lx * 5} cy={-97} r={6} fill={NAVY} stroke="none" />
        </g>
      ))}
      {shades && (
        <g stroke={NAVY} strokeWidth={5}>
          <path d="M-38 -110H38L34 -92Q18 -78 4 -98H-4Q-18 -78 -34 -92Z" fill="#23406a" />
          <path d="M-28 -104l10 0M12 -104l10 0" stroke="#bfe6ff" strokeWidth={4} />
        </g>
      )}
      <path d={air > 0.3 ? 'M-10 -30Q0 -14 10 -30Z' : 'M-14 -32Q0 -18 14 -32'} fill={air > 0.3 ? '#6b1a10' : 'none'} />
    </g>
  );
};

/* ================= props ================= */
/** a thermometer; v = 0 cool .. 1 hot. x,y is the foot */
export const Thermo: React.FC<{t: number; x: number; y: number; s?: number; v: number; a?: number}> = ({x, y, s = 1, v, a = 0}) => {
  const c = mixc('#3aa0e0', '#f2502f', cl(v * 1.35 - 0.2)),
    H = 230 * cl(v, 0.03, 1);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <path d="M-34 -84V-316A34 34 0 0 1 34 -316V-84A52 52 0 1 1 -34 -84Z" fill="#fffdf6" stroke={NAVY} strokeWidth={8} />
      <rect x={-13} y={-318} width={26} height={270} rx={13} fill="#dce8f0" />
      <rect x={-13} y={-78 - H} width={26} height={H + 40} rx={13} fill={c} />
      <circle cy={-46} r={36} fill={c} />
      <ellipse cx={-12} cy={-58} rx={9} ry={6} fill="#fff" opacity=".8" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M20 ${-90 - i * 42}h${i % 2 ? 9 : 14}`} stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
      ))}
    </g>
  );
};
/** makes the palms of a painting lean with the wind: each crown is shown again, sheared, inside a soft window that hides the still one. Put it inside the Place */
const CROWNS: Record<string, [number, [number, number, number, number][]][]> = {
  bay: [
    [385, [[62, 205, 215, 205]]],
    [470, [[486, 328, 150, 138]]],
    [565, [[812, 450, 92, 92]]],
    [625, [[1200, 512, 62, 62], [1296, 560, 50, 48]]],
  ],
  slice: [
    [500, [[78, 336, 225, 175]]],
    [600, [[358, 492, 98, 76], [416, 572, 52, 44]]],
  ],
};
export const Sway: React.FC<{t: number; id: string; wind: number}> = ({t, id, wind}) => (
  <g>
    {CROWNS[id === 'slice' ? 'slice' : 'bay'].map(([py, el], i) => (
      <g key={i}>
        <defs>
          <radialGradient id={`swg`}>
            <stop offset=".8" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id={`sw${id}${i}`} maskUnits="userSpaceOnUse" x={-100} y={-60} width={2120} height={1200}>
            {el.map(([a, b, rx, ry], j) => (
              <ellipse key={j} cx={a} cy={b} rx={rx} ry={ry} fill="url(#swg)" />
            ))}
          </mask>
        </defs>
        <g mask={`url(#sw${id}${i})`}>
          <g transform={`translate(0 ${py}) skewX(${-wind * 9 - sn(t, 1.5, i * 0.21) * (1.2 + 2.4 * Math.abs(wind))}) translate(0 ${-py})`}>
            <Pic id={id} x={-96} y={-54} w={2112} />
          </g>
        </g>
      </g>
    ))}
  </g>
);
/** curtains in the windows of the first two villas. They are tied at the window, and go with the wind: in by day, out by night */
export const Curtains: React.FC<{t: number; wind: number}> = ({t, wind}) => {
  const one = (i: number, x0: number, x1: number, y0: number, h: number) => {
    const a = Math.abs(wind),
      wide = (x1 - x0) * 0.36,
      side = (x: number): XY[] => [...Array(8)].map((_, j) => {
        const q = j / 7;
        return [x + wind * (x1 - x0) * 0.62 * q ** 1.3 + Math.sin(q * 5 - t * 6 + i + x * 0.02) * 5 * q, y0 + h * q * (1 - 0.34 * a) + Math.sin(q * 4 - t * 7 + i) * 4 * q * a];
      }),
      X = wind < 0 ? x1 - wide : x0 + (x1 - x0) * 0.45;
    return (
      <g key={i}>
        <path d={smooth([...side(X), ...side(X + wide).reverse()], true)} fill="#fff" stroke="#e8745c" strokeWidth={3} strokeLinejoin="round" />
        {[0.33, 0.66].map((q) => (
          <path key={q} d={smooth(side(X + wide * q))} stroke="#ffc3b0" strokeWidth={3} fill="none" />
        ))}
        <path d={`M${x0} ${y0 - 2}H${x1}`} stroke="#b9793f" strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g>
      {one(0, 146, 292, 398, 92)}
      {one(1, 146, 292, 578, 116)}
      {one(2, 628, 712, 507, 50)}
      {one(3, 628, 712, 618, 56)}
    </g>
  );
};
/** a strip of water that rolls in front of things; boats sit behind it */
export const Wave: React.FC<{t: number; y: number; a?: number; c?: string; c2?: string; v?: number; o?: number; len?: number; seed?: number}> = ({t, y, a = 14, c = '#38c0cc', c2 = '#1c93ad', v = 90, o = 1, len = 420, seed = 0}) => {
  const p = [...Array(41)].map((_, i) => {
    const x = -200 + i * 58;
    return [x, y + Math.sin(((x - t * v) / len) * TAU + seed) * a + Math.sin(((x + t * v * 0.6) / (len * 0.46)) * TAU) * a * 0.35] as XY;
  });
  const id = React.useId().replace(/:/g, '');
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={c} stopOpacity=".92" />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <path d={smooth(p) + 'V1500H-200Z'} fill={`url(#${id})`} />
      <path d={smooth(p.map(([q, r]) => [q, r + 4] as XY))} stroke="#fff" strokeWidth={9} fill="none" opacity=".9" />
      <path d={smooth(p.map(([q, r]) => [q, r + 26 + Math.sin(q / 90) * 5] as XY))} stroke="#fff" strokeWidth={4} fill="none" opacity=".5" strokeDasharray="90 60 30 80" strokeDashoffset={-t * v * 0.6} />
    </g>
  );
};
export const Jetty: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g stroke="#6e4526" strokeWidth={5} strokeLinejoin="round">
    {[...Array(Math.floor(w / 240))].map((_, i) => (
      <g key={i}>
        <rect x={x + w - 50 - i * 240} y={y + 10} width={34} height={330} rx={8} fill="#a9744a" />
        <rect x={x + w - 46 - i * 240} y={y + 14} width={10} height={320} fill="#d3a071" stroke="none" />
      </g>
    ))}
    <rect x={x} y={y - 12} width={w} height={20} rx={5} fill="#f0cfa0" />
    <rect x={x} y={y + 6} width={w} height={34} rx={6} fill="url(#wood)" />
    {[...Array(Math.floor(w / 74))].map((_, i) => (
      <path key={i} d={`M${x + w - 74 - i * 74} ${y - 10}v16`} strokeWidth={4} />
    ))}
  </g>
);
/** a glass pan of water over a small flame: the coloured streak goes up in the middle and comes down at the sides */
export const Pan: React.FC<{t: number; x: number; y: number; s?: number; a: number}> = ({t, x, y, s = 1, a}) => {
  const k = cl((t - a) / 1.3),
    side = (d: number) => `M0 122C${d * 14} 40 ${d * -8} -20 ${d * 6} -70C${d * 24} -104 ${d * 190} -110 ${d * 214} -58C${d * 232} 0 ${d * 226} 60 ${d * 196} 104C${d * 160} 134 ${d * 60} 128 ${d * 14} 122`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {/* stand and burner */}
      <path d="M-250 176H250M-210 178L-262 420M210 178L262 420" stroke={NAVY} strokeWidth={20} fill="none" />
      <path d="M-250 176H250M-210 178L-262 420M210 178L262 420" stroke="#9fb4c8" strokeWidth={10} fill="none" />
      <path d="M-74 420Q-82 330 -30 318H30Q82 330 74 420Z" fill="#ff7a5e" stroke={NAVY} strokeWidth={8} />
      <rect x={-24} y={296} width={48} height={30} rx={8} fill="#ffd84a" stroke={NAVY} strokeWidth={7} />
      <Glow x={0} y={240} r={150} c="#ffd27a" o={0.8} />
      <g transform={`translate(0 298) scale(${1 + sn(t, 0.23) * 0.07} ${1 + sn(t, 0.31) * 0.1})`}>
        <path d="M0 0Q-46 -30 -20 -72Q-12 -54 -4 -62Q-14 -92 8 -112Q10 -78 28 -62Q48 -28 0 0Z" fill="url(#flameg)" stroke="#e0562f" strokeWidth={5} />
        <path d="M0 -4Q-18 -24 0 -52Q20 -24 0 -4Z" fill="#fff7c8" />
      </g>
      {/* water */}
      <path d="M-262 -122L-250 128Q-244 158 -210 160H210Q244 158 250 128L262 -122Z" fill="#c9f1fb" opacity=".95" />
      <ellipse cy={-122} rx={262} ry={24} fill="#eafcff" />
      <ellipse cy={128} rx={110} ry={34} fill="#ffb48a" opacity=".55" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={side(d)} stroke="#c05ad0" strokeWidth={30} fill="none" pathLength={1} strokeDasharray={`${k} 2`} opacity=".45" />
          <path d={side(d)} stroke="#e85a9a" strokeWidth={13} fill="none" pathLength={1} strokeDasharray={`${k} 2`} />
          {k >= 0.98 &&
            [0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={side(d)} stroke="#fff" strokeWidth={9} fill="none" pathLength={1} strokeDasharray="0.035 0.965" strokeDashoffset={-((t * 0.42 + i / 5) % 1)} />
            ))}
        </g>
      ))}
      <circle cy={132} r={17} fill="#8f3aa8" stroke={NAVY} strokeWidth={4} />
      {/* glass */}
      <path d="M-276 -168L-256 130Q-250 172 -210 174H210Q250 172 256 130L276 -168" stroke={NAVY} strokeWidth={9} fill="none" />
      <path d="M-240 -100L-228 90" stroke="#fff" strokeWidth={14} opacity=".85" />
      <path d="M-282 -170H-262M262 -170H282" stroke={NAVY} strokeWidth={11} />
    </g>
  );
};
/** a plate of rice, curry and a puri: lunch */
export const Lunch: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    {[0, 1, 2].map((i) => {
      const q = (t * 0.6 + i * 0.33) % 1;
      return <path key={i} d={`M${-34 + i * 34} ${-56 - q * 34}q10 -12 0 -24t0 -20`} stroke="#ffb48a" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />;
    })}
    <ellipse cy={6} rx={118} ry={30} fill="#dfe8ef" />
    <ellipse cy={0} rx={104} ry={22} fill="#f7fbfd" strokeWidth={3} />
    <path d="M-58 -2Q-54 -50 -14 -50Q26 -48 28 -2Q-14 12 -58 -2Z" fill="#fff" />
    <path d="M-46 -30Q-14 -60 18 -28Q8 -16 -2 -26Q-14 -10 -24 -24Q-36 -14 -46 -30Z" fill="#ffb02e" />
    <path d="M34 0Q32 -26 60 -28Q88 -26 88 0Q60 12 34 0Z" fill="#9c5a34" />
    <ellipse cx={61} cy={-22} rx={24} ry={7} fill="#ff7a3a" strokeWidth={3} />
    <circle cx={-80} cy={-12} r={19} fill="#ffd27a" />
  </g>
);
export const Cloudlet: React.FC<{x: number; y: number; s?: number; children: any; tail?: XY[]; t: number}> = ({x, y, s = 1, children, tail = [], t}) => (
  <g>
    {tail.map(([a, b], i) => (
      <circle key={i} cx={a} cy={b + sn(t, 1.8, i * 0.2) * 5} r={(11 + i * 8) * Math.min(1, s)} fill="#fff" stroke={NAVY} strokeWidth={6} />
    ))}
    <g transform={`translate(${x} ${y + sn(t, 3) * 6}) scale(${s})`}>
      <path d="M-170 60A80 80 0 0 1 -150 -70A96 96 0 0 1 -20 -124A110 110 0 0 1 130 -96A90 90 0 0 1 186 20A84 84 0 0 1 96 106A120 120 0 0 1 -60 112A80 80 0 0 1 -170 60Z" fill="#fff" stroke={NAVY} strokeWidth={7} strokeLinejoin="round" />
      {children}
    </g>
  </g>
);
/** a fat arrow with a dark edge. dir +1 right, -1 left */
export const BigArrow: React.FC<{t: number; x: number; y: number; dir: number; l?: number; c?: string; p?: number; s?: number; a?: number}> = ({t, x, y, dir, l = 300, c = '#ff6a55', p = 1, s = 1, a = 0}) => {
  if (p <= 0.01) return null;
  const L = l * p;
  return (
    <g transform={`translate(${x + dir * sn(t, 0.8) * 8} ${y}) rotate(${a}) scale(${dir * s} ${s})`}>
      <path d={`M${-l / 2} -26H${-l / 2 + L}V-66L${-l / 2 + L + 84} 0L${-l / 2 + L} 66V26H${-l / 2}Q${-l / 2 + 26} 0 ${-l / 2} -26Z`} fill={c} stroke="#fff" strokeWidth={22} strokeLinejoin="round" />
      <path d={`M${-l / 2} -26H${-l / 2 + L}V-66L${-l / 2 + L + 84} 0L${-l / 2 + L} 66V26H${-l / 2}Q${-l / 2 + 26} 0 ${-l / 2} -26Z`} fill={c} stroke={NAVY} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M${-l / 2 + 26} -12H${-l / 2 + Math.max(40, L - 10)}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity=".6" />
    </g>
  );
};
/** light on the painted water of a place (positions of the painting) */
export const Water: React.FC<{t: number; id: string}> = ({t, id}) =>
  id === 'opensea' ? <Shimmer t={t} y0={785} y1={1080} n={90} c="#ffffff" o={0.55} /> : <Shimmer t={t} y0={700} y1={1070} x0={1180} x1={1990} n={60} c="#ffffff" o={0.5} />;

/** a face for a painted grain of sand. heat 1 glowing and giggling, 0 pale and shivering */
export const GrainFace: React.FC<{t: number; x: number; y: number; s?: number; heat: number; seed?: number; a?: number}> = ({t, x, y, s = 1, heat, seed = 0, a = 0}) => {
  const hot = heat > 0.55,
    cold = heat < 0.3,
    k = hot || cold ? sn(t, hot ? 0.1 : 0.13, rnd(seed)) * 3 : 0;
  return (
    <g transform={`translate(${x + k} ${y}) rotate(${a}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx={-56} cy={24} rx={16} ry={10} fill="#ff5a4a" opacity={0.25 + 0.45 * heat} />
      <ellipse cx={56} cy={24} rx={16} ry={10} fill="#ff5a4a" opacity={0.25 + 0.45 * heat} />
      {[-30, 30].map((d) => blink(t, seed) > 0.4 ? <path key={d} d={`M${d - 18} -2q18 14 36 0`} stroke="#5a2c14" strokeWidth={7} fill="none" /> : (
        <g key={d}>
          <ellipse cx={d} rx={19} ry={hot ? 24 : 21} fill="#fff" stroke="#5a2c14" strokeWidth={5} />
          <circle cx={d + sn(t, 2.3, rnd(seed)) * 6} cy={hot ? -3 : 3} r={10} fill="#4a2210" />
          <circle cx={d + 4 + sn(t, 2.3, rnd(seed)) * 6} cy={hot ? -7 : -1} r={3.4} fill="#fff" />
          {cold && <path d={`M${d - 20} -6h40`} stroke="#5a2c14" strokeWidth={7} />}
        </g>
      ))}
      {hot ? <path d="M-24 34Q0 78 24 34Q0 42 -24 34Z" fill="#8f2440" stroke="#5a2c14" strokeWidth={5} /> : cold ? <path d="M-24 46l8 -8l8 8l8 -8l8 8l8 -8l8 8" stroke="#5a2c14" strokeWidth={6} fill="none" /> : <path d="M-16 38Q0 52 16 38" stroke="#5a2c14" strokeWidth={6} fill="none" />}
    </g>
  );
};
export const Fish: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; c?: string}> = ({t, x, y, s = 1, flip, c = '#ffb02e'}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.1, x * 0.001) * 6}) scale(${flip ? -s : s} ${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <path d={`M-44 0L${-88 + sn(t, 0.5) * 6} -30Q-74 0 ${-88 - sn(t, 0.5) * 6} 30Z`} fill={c} />
    <path d="M-56 0Q-20 -46 30 -34Q64 -22 66 0Q64 24 30 34Q-20 46 -56 0Z" fill={c} />
    <path d="M-10 -38Q4 0 -10 38M16 -37Q30 0 16 37" stroke="#fff" strokeWidth={9} fill="none" opacity=".85" />
    <circle cx={42} cy={-8} r={9} fill="#fff" strokeWidth={3} />
    <circle cx={44} cy={-7} r={4.4} fill={NAVY} stroke="none" />
    <path d="M50 12q8 2 12 -4" fill="none" strokeLinecap="round" />
  </g>
);
/** the blanket the Sea lends to Land. p: 0 with the Sea, 1 lying on Land */
export const Blanket: React.FC<{t: number; p: number}> = ({t, p}) => {
  const id = React.useId().replace(/:/g, ''),
    far = 1 - p,
    N = 14,
    air = Math.sin(Math.PI * cl(p)),
    top = [...Array(N + 1)].map((_, i) => {
      const q = i / N;
      return [80 + q * 670 + far * 620, 672 + 16 * (2 * q - 0.9) ** 2 - air * 230 - far * 60 + Math.sin(q * 7 + t * 9) * 26 * air + sn(t, 3.2, q * 0.5) * 2] as XY;
    }),
    H = 80,
    low = top.map(([a, b], i) => [a + (i / N - 0.5) * 26, b + H + (i % 2 ? 9 : 0)] as XY),
    line = (q: number) => smooth(top.map(([a, b], i) => [mix(a, low[i][0], q), b + H * q] as XY));
  return (
    <g strokeLinejoin="round" strokeLinecap="round" opacity={cl(p * 8)}>
      {low.map(([a, b], i) => (i % 2 ? <path key={i} d={`M${a} ${b - 6}v${20 + sn(t, 1.3, i * 0.1) * 3}`} stroke="#ff7a5e" strokeWidth={9} /> : null))}
      <clipPath id={id}>
        <path d={smooth([...top, ...[...low].reverse()], true)} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        {top.slice(0, N).map(([a, b], i) => {
          const [a2, b2] = top[i + 1],
            [c, d] = low[i],
            [c2, d2] = low[i + 1];
          return <path key={i} d={`M${a - 2} ${b - 24}L${a2 + 2} ${b2 - 24}L${c2 + 2} ${d2 + 24}L${c - 2} ${d + 24}Z`} fill={['#ffb3a0', '#fff3dc', '#8fdcdc', '#fff3dc'][i % 4]} />;
        })}
        <path d={line(0.62)} stroke="#4a4a86" strokeWidth={56} fill="none" opacity=".07" />
        <path d={line(0.14)} stroke="#fff" strokeWidth={16} fill="none" opacity=".75" />
      </g>
      <path d={line(0.34)} stroke="#e8745c" strokeWidth={4} fill="none" strokeDasharray="13 13" />
      <path d={line(0.8)} stroke="#e8745c" strokeWidth={4} fill="none" strokeDasharray="13 13" />
      <path d={smooth([...top, ...[...low].reverse()], true)} fill="none" stroke={NAVY} strokeWidth={6} />
    </g>
  );
};
export const Deckchair: React.FC<{x: number; y: number; s?: number; flat?: number}> = ({x, y, s = 1, flat = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + flat * 0.3)} ${s * (1 - flat * 0.8)})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-120 0L70 -150M120 0L-90 -190M-70 -40H90" stroke={NAVY} strokeWidth={20} />
    <path d="M-120 0L70 -150M120 0L-90 -190M-70 -40H90" stroke="#e0a866" strokeWidth={11} />
    <path d="M-104 -196Q-60 -60 70 -146L96 -128Q-60 10 -132 -186Z" fill="#25b8c4" stroke={NAVY} strokeWidth={6} />
    <path d="M-112 -172Q-60 -46 80 -138" stroke="#fff" strokeWidth={9} fill="none" />
  </g>
);
