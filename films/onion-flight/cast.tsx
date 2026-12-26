// The cast, props and sets of this film. The boy and the places are painted (pictures.json); every particle is drawn here so it can act.
import React from 'react';
import {Eye, Glow, Laugh, Layer, Pic, Txt, back, blink, cl, hOf, mix, pr, rnd, sc, sn, type P, type View} from '@kit';

export const INKY = '#2b1420';
const DARK = '#12202c';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/** colours that shade the round things; put one <Paint/> in every scene */
const ball = (id: string, a: string, b: string, c: string) => (
  <radialGradient key={id} id={id} cx=".36" cy=".28" r=".88">
    <stop offset="0" stopColor={a} />
    <stop offset=".48" stopColor={b} />
    <stop offset="1" stopColor={c} />
  </radialGradient>
);
const slope = (id: string, a: string, b: string, c: string) => (
  <linearGradient key={id} id={id} x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stopColor={a} />
    <stop offset=".45" stopColor={b} />
    <stop offset="1" stopColor={c} />
  </linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    {ball('bsmell', '#ffe3ee', '#f583ad', '#a52a66')}
    {ball('bwood', '#ffe2a8', '#dd9a45', '#87501a')}
    {ball('bwater', '#c9fbff', '#35b3cf', '#0b5a7d')}
    {ball('bair', '#ffffff', '#cfe6fb', '#7fa6d2')}
    {ball('bsugar', '#ffffff', '#fdf3f8', '#cdb6d6')}
    {ball('btea', '#ffd79a', '#c9702a', '#6b2c0b')}
    {ball('byou', '#ffd2ba', '#ef7d5e', '#9c3a28')}
    {ball('bonion', '#ffd9ec', '#b9487f', '#5d1646')}
    {slope('gHat', '#e58bb8', '#a93a78', '#6a1b50')}
    {slope('gBoot', '#ffe58a', '#ffc02e', '#d17f0a')}
    {slope('gLeaf', '#b9ea7a', '#5fae4a', '#2c7038')}
    {slope('gIron', '#5b6873', '#2f3a44', '#151c24')}
    {slope('gSteel', '#f3f8fa', '#a9b9c2', '#74868f')}
    {slope('gWood', '#d9a066', '#a8683a', '#6d3d1e')}
    {slope('gBrass', '#ffe9a0', '#e0a030', '#8d5712')}
    {slope('gClay', '#5fc4c0', '#23817f', '#0f4a52')}
    <linearGradient id="gSmell" x1="0" x2="1">
      <stop offset="0" stopColor="#ffd98a" />
      <stop offset=".5" stopColor="#ffb1a0" />
      <stop offset="1" stopColor="#f590c0" />
    </linearGradient>
    <linearGradient id="gGlass" x1="0" x2="1">
      <stop offset="0" stopColor="#e9fbff" stopOpacity=".55" />
      <stop offset=".25" stopColor="#bfeaf5" stopOpacity=".12" />
      <stop offset=".8" stopColor="#bfeaf5" stopOpacity=".12" />
      <stop offset="1" stopColor="#e9fbff" stopOpacity=".45" />
    </linearGradient>
  </defs>
);

/* ================= the boy: his eyes sit inside the painted glasses ================= */
export type Look = 'calm' | 'happy' | 'laugh' | 'shock' | 'worry' | 'sly' | 'yum';
type Pose = {eyes: [P, P]; far?: number; tilt?: number; mouth: P};
const POSES: Record<string, Pose> = {
  read: {eyes: [[312, 262], [447, 262]], mouth: [380, 352]},
  amazed: {eyes: [[451, 262], [587, 262]], mouth: [519, 352]},
  float: {eyes: [[809, 258], [916, 259]], far: 1, mouth: [866, 346]},
  stir: {eyes: [[370, 272], [467, 299]], far: 1, tilt: 14, mouth: [404, 366]},
  cheer: {eyes: [[314, 260], [425, 285]], far: -1, tilt: 12, mouth: [357, 366]},
  sniff: {eyes: [[338, 211], [338, 211]], mouth: [366, 322]},
};
const LID = '#deb48c',
  BROW = '#16262f',
  LIP = '#7c2f33';
export type BoyId = 'read' | 'amazed' | 'float' | 'stir' | 'cheer' | 'sniff';
const RH = 1695;
/** x, y = the point under his feet; gh = how tall he is when he stands up straight */
export const Boy: React.FC<{t: number; id: BoyId; x: number; y: number; gh: number; mood?: Look; lx?: number; ly?: number; a?: number; flip?: boolean; shut?: number; sx?: number; puff?: number; open?: number; o?: number}> = ({
  t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, shut = 0, sx = 1, puff = 0, open = 0, o = 1,
}) => {
  const W = 1 / sc(id, 1),
    H = hOf(id, W),
    k = gh / RH,
    p = POSES[id],
    sh = mood === 'shock',
    up = mood === 'happy' || mood === 'laugh' || mood === 'yum',
    [mx, my] = p.mouth;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * sx} ${(k * (1 + sn(t, 2.8) * 0.004)) / sx}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {id === 'sniff' ? (
        <g strokeLinecap="round" fill="none">
          {open > 0.5 ? (
            <g transform="rotate(-19 338 211)">
              <ellipse cx={338} cy={211} rx={13} ry={25} fill="#fff3d6" stroke="#1c1c33" strokeWidth={3} />
              <ellipse cx={343} cy={218 + ly * 6} rx={7.5} ry={12} fill="#17124a" />
              <circle cx={345} cy={212 + ly * 6} r={3} fill="#fff" />
            </g>
          ) : (
            <path d="M324 214Q337 193 351 208" stroke="#1c1c33" strokeWidth={6} />
          )}
          <path d={open > 0.5 ? 'M288 128Q306 118 322 138' : 'M290 146Q306 132 326 146'} stroke={BROW} strokeWidth={11} />
          <ellipse cx={382} cy={254} rx={8 + puff * 5} ry={5 + puff * 4} fill="#6b2d1c" transform="rotate(-24 382 254)" />
          {open > 0.5 ? <ellipse cx={372} cy={322} rx={9} ry={13} fill="#6b2230" /> : <path d="M336 316Q362 336 386 308" stroke={LIP} strokeWidth={6} />}
          <ellipse cx={322} cy={300} rx={20} ry={12} fill="#f0584a" opacity=".35" stroke="none" />
        </g>
      ) : (
        <g>
          {p.eyes.map(([ex, ey], i) => {
            const far = p.far === (i ? 1 : -1),
              r = (sh ? 26 : 23) * (far ? 0.82 : 1);
            return (
              <g key={i} transform={`translate(${ex} ${ey}) rotate(${p.tilt || 0})`}>
                <Eye x={0} y={0} r={r} ry={sh ? 33 : 28} lx={lx} ly={ly} p={sh ? 0.4 : 0.6} skin={LID} lid={mood === 'sly' ? 0.3 : 0} closed={up ? 1 : Math.max(shut, blink(t, 0.5))} happy={up} line="#1c1c33" />
                <path d={`M-24 ${sh ? -72 : -64}Q0 ${sh ? -88 : -76} 24 ${sh ? -72 : -64}`} transform={`rotate(${mood === 'worry' ? (i ? 16 : -16) : mood === 'sly' ? (i ? -10 : 10) : i ? 4 : -4})`} stroke={BROW} strokeWidth={11} fill="none" strokeLinecap="round" />
              </g>
            );
          })}
          <g transform={`translate(${mx} ${my}) rotate(${p.tilt || 0})`}>
            {[-1, 1].map((d) => (
              <ellipse key={d} cx={d * (p.far === d ? 46 : 74)} cy={-20} rx={19} ry={11} fill="#f0584a" opacity={0.32} />
            ))}
            {sh ? (
              <ellipse cy={6} rx={15} ry={20 + sn(t, 0.5) * 1.5} fill="#6b2230" />
            ) : mood === 'laugh' ? (
              <Laugh x={0} y={-12} w={78} h={42} />
            ) : mood === 'yum' ? (
              <g>
                <path d="M-34 -4Q0 26 34 -4" stroke={LIP} strokeWidth={8} fill="none" strokeLinecap="round" />
                <path d="M8 12Q30 2 32 2Q40 24 24 28Q8 28 8 12Z" fill="#ff7a80" stroke={LIP} strokeWidth={4} />
              </g>
            ) : mood === 'worry' ? (
              <path d="M-30 8q10 -14 20 0t20 0t20 0" stroke={LIP} strokeWidth={8} fill="none" strokeLinecap="round" />
            ) : (
              <path d={`M-30 -4Q0 ${mood === 'happy' ? 28 : mood === 'sly' ? 14 : 18} 30 ${mood === 'sly' ? -14 : -4}`} stroke={LIP} strokeWidth={8} fill="none" strokeLinecap="round" />
            )}
          </g>
        </g>
      )}
    </g>
  );
};
/** where a pixel of one of his pictures lands: for noses, hands and spoons */
export const at = (id: BoyId, x: number, y: number, gh: number, px: number, py: number): P => {
  const W = 1 / sc(id, 1),
    k = gh / RH;
  return [x + (px - W / 2) * k, y - (hOf(id, W) - py) * k];
};

/* ================= particles. All of one kind are the same size, and never change it ================= */
export type Kind = 'wood' | 'water' | 'air' | 'sugar' | 'smell' | 'tea' | 'you';
export type Feel = 'calm' | 'joy' | 'shock' | 'strain' | 'dizzy' | 'sleep' | 'cool' | 'sly' | 'smile';
const INKS: Record<Kind, string> = {wood: '#3d1d08', water: '#073447', air: '#2b4668', sugar: '#5b4a68', smell: '#4a1030', tea: '#431804', you: '#4a140c'};
/** the face everyone shares, drawn for a body of radius 50 */
const Mug: React.FC<{t: number; feel: Feel; seed: number; lx: number; ly: number; ink: string; y?: number}> = ({t, feel, seed, lx, ly, ink, y = 0}) => {
  const shut = feel === 'sleep' ? 1 : blink(t, rnd(seed) * 2),
    big = feel === 'shock' ? 1.22 : 1;
  return (
    <g transform={`translate(0 ${y})`} strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) => {
        const x = d * 15;
        if (feel === 'joy') return <path key={d} d={`M${x - 10} -1Q${x} -18 ${x + 10} -1`} stroke={ink} strokeWidth={5} fill="none" />;
        if (feel === 'strain') return <path key={d} d={`M${x - d * -9} -13L${x - d * 8} -4L${x - d * -9} 4`} stroke={ink} strokeWidth={5} fill="none" />;
        if (feel === 'dizzy')
          return (
            <g key={d} transform={`translate(${x} -5) rotate(${t * 420 * d})`}>
              <circle r={14} fill="#fff" stroke={ink} strokeWidth={3} />
              <path d="M0 0Q4 -5 7 0Q8 8 -1 8Q-10 6 -9 -2" stroke={ink} strokeWidth={3} fill="none" />
            </g>
          );
        if (shut > 0.6) return <path key={d} d={`M${x - 10} -5Q${x} 4 ${x + 10} -5`} stroke={ink} strokeWidth={4.6} fill="none" />;
        return (
          <g key={d}>
            <ellipse cx={x} cy={-6} rx={13.5 * big} ry={16.5 * big} fill="#fff" stroke={ink} strokeWidth={3} />
            <circle cx={x + lx * 5} cy={-5 + ly * 6} r={feel === 'shock' ? 5 : 7.6} fill={ink} />
            <circle cx={x + lx * 5 + 2.6} cy={-8 + ly * 6} r={2.5} fill="#fff" />
            {(feel === 'cool' || feel === 'sly') && <path d={`M${x - 14} -13Q${x} -9 ${x + 14} -13L${x + 13} -24H${x - 13}Z`} fill={ink} />}
          </g>
        );
      })}
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 32} cy={11} rx={7} ry={4.5} fill="#ff5a6a" opacity=".42" />
      ))}
      {feel === 'joy' ? (
        <path d="M-15 11Q0 15 15 11Q12 32 0 32Q-12 32 -15 11Z" fill="#7c1f2f" stroke={ink} strokeWidth={3} />
      ) : feel === 'shock' ? (
        <ellipse cy={24} rx={6.5} ry={9} fill={ink} />
      ) : feel === 'strain' ? (
        <g>
          <rect x={-14} y={13} width={28} height={13} rx={5} fill="#fff" stroke={ink} strokeWidth={3} />
          <path d="M-5 14V25M5 14V25" stroke={ink} strokeWidth={2} />
        </g>
      ) : feel === 'dizzy' ? (
        <path d="M-15 22q5 -8 10 0t10 0t10 0" stroke={ink} strokeWidth={4} fill="none" />
      ) : feel === 'sleep' ? (
        <ellipse cx={3} cy={20} rx={4} ry={5} fill={ink} />
      ) : feel === 'sly' ? (
        <path d="M-12 19Q4 25 15 13" stroke={ink} strokeWidth={4.4} fill="none" />
      ) : (
        <path d={`M-11 17Q0 ${feel === 'smile' ? 30 : 25} 11 17`} stroke={ink} strokeWidth={4.4} fill="none" />
      )}
    </g>
  );
};
type BeadP = {t: number; x: number; y: number; r?: number; kind: Kind; feel?: Feel; seed?: number; lx?: number; ly?: number; rot?: number; o?: number; sq?: number; wind?: number; plain?: boolean};
export const Bead: React.FC<BeadP> = ({t, x, y, r = 40, kind, feel = 'calm', seed = 0, lx = 0, ly = 0, rot = 0, o = 1, sq = 0, wind = 180, plain}) => {
  if (o <= 0 || r <= 0) return null;
  const ink = INKS[kind],
    v = Math.floor(rnd(seed * 5.13 + 2) * 6),
    s = {stroke: ink, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(r / 50) * (1 + sq)} ${(r / 50) * (1 - sq)})`} opacity={o}>
      {kind === 'air' && !plain && (
        <g transform={`rotate(${wind - rot})`}>
          <path d={`M30 -8Q70 ${-22 + sn(t, 0.5, rnd(seed)) * 14} 108 ${-6 + sn(t, 0.5, rnd(seed) + 0.2) * 18}L104 ${12 + sn(t, 0.5, rnd(seed) + 0.2) * 18}Q70 ${2 + sn(t, 0.5, rnd(seed)) * 14} 30 12Z`} fill={['#ff8a6b', '#ffd23a', '#3fc3b4'][v % 3]} {...s} />
        </g>
      )}
      <circle r={48.5} fill={`url(#b${kind})`} stroke={ink} strokeWidth={3.4} />
      <path d="M38 14A41 41 0 0 1 8 40" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity=".4" />
      <ellipse cx={-20} cy={-31} rx={12} ry={6} fill="#fff" opacity=".85" transform="rotate(-32 -20 -31)" />
      {kind === 'wood' && (
        <g fill="none" stroke="#7a4315" strokeWidth={3} strokeLinecap="round" opacity=".75">
          <path d="M-34 -28Q0 -44 32 -30M-24 -36Q0 -46 22 -38" />
          <path d="M-42 20Q-30 34 -18 40M42 20Q34 32 24 38" />
        </g>
      )}
      {!plain && <Mug t={t} feel={feel} seed={seed} lx={lx} ly={ly} ink={ink} />}
      {plain && (
        <g fill={ink}>
          <circle cx={-14} cy={-4} r={7} />
          <circle cx={14} cy={-4} r={7} />
        </g>
      )}
      {!plain && kind === 'wood' && (
        <g {...s}>
          <path d="M-29 -27L-6 -24M29 -27L6 -24" strokeWidth={6} />
          {v % 3 === 0 && <path d="M0 11Q-10 3 -27 12Q-13 22 0 15Q13 22 27 12Q10 3 0 11Z" fill="#5a2c0c" />}
          {v === 1 && <path d="M0 -48Q4 -66 22 -68Q22 -50 0 -48Z" fill="url(#gLeaf)" />}
        </g>
      )}
      {!plain && kind === 'water' && (
        <g {...s}>
          {v < 2 && <path d="M-44 -20Q-40 -58 0 -58Q40 -58 44 -20Q0 -36 -44 -20Z" fill={v ? '#ff8a6b' : '#ffd23a'} />}
          {v === 2 && (
            <g fill="none">
              <path d="M40 8Q62 6 60 -20V-62" stroke={ink} strokeWidth={12} />
              <path d="M40 8Q62 6 60 -20V-62" stroke="#ff8a6b" strokeWidth={7} />
            </g>
          )}
          {v === 3 && <path d="M0 -47Q-22 -60 -4 -76Q-4 -62 10 -62Q22 -56 0 -47Z" fill="#8ff0ff" />}
          {v === 4 && (
            <g fill="#ffb3cf">
              {[0, 72, 144, 216, 288].map((g) => (
                <circle key={g} cx={26 + Math.cos((g * Math.PI) / 180) * 9} cy={-42 + Math.sin((g * Math.PI) / 180) * 9} r={7} strokeWidth={2} />
              ))}
              <circle cx={26} cy={-42} r={5} fill="#ffd23a" strokeWidth={2} />
            </g>
          )}
        </g>
      )}
      {!plain && kind === 'air' && (
        <g {...s}>
          <path d="M-47 -12Q-46 -54 0 -54Q46 -54 47 -12Q32 -30 0 -30Q-32 -30 -47 -12Z" fill={['#a9643a', '#7b4a9a', '#3d6fa8'][v % 3]} />
          {[-15, 15].map((d) => (
            <ellipse key={d} cx={d} cy={-39} rx={14} ry={10} fill="#bff2ff" stroke="#e0a030" strokeWidth={5} />
          ))}
        </g>
      )}
      {!plain && kind === 'sugar' && (
        <g {...s} strokeWidth={2.6}>
          <path d="M-26 -40L-22 -62L-9 -50L0 -70L9 -50L22 -62L26 -40Q0 -54 -26 -40Z" fill="#ffe9f6" />
          <circle cy={-71} r={4} fill="#ff9ccb" />
        </g>
      )}
      {!plain && kind === 'tea' && <path d="M0 -47Q-20 -64 -30 -56Q-24 -42 0 -47Q14 -72 32 -62Q28 -44 0 -47Z" fill="url(#gLeaf)" {...s} />}
      {!plain && kind === 'you' && (
        <g fill="none" stroke="#2f6b85" strokeWidth={5}>
          <circle cx={-15} cy={-6} r={18} />
          <circle cx={15} cy={-6} r={18} />
          <path d="M-20 -46Q-12 -66 0 -50Q10 -68 20 -46" fill="#16262f" stroke="#16262f" strokeWidth={8} strokeLinejoin="round" />
        </g>
      )}
      {!plain && kind === 'smell' && <path d="M-42 -24Q-50 -56 -18 -66Q-5 -70 0 -86Q5 -70 18 -66Q50 -56 42 -24Q0 -42 -42 -24Z" fill="url(#gHat)" {...s} />}
    </g>
  );
};

/* ---- our hero: one particle of onion smell ---- */
export type Arms = 'down' | 'up' | 'wide' | 'wave' | 'shh' | 'push' | 'pull' | 'hold' | 'limbo' | 'heart' | 'eat' | 'point';
type OnionP = {t: number; x: number; y: number; r?: number; feel?: Feel; lx?: number; ly?: number; rot?: number; go?: number; pace?: number; arms?: Arms; hands?: [P, P]; sq?: number; flip?: boolean; bag?: boolean; fly?: number; o?: number; shadow?: boolean; hatRot?: number; cloth?: boolean};
export const Onion: React.FC<OnionP> = ({t, x, y, r = 60, feel = 'smile', lx = 0, ly = 0, rot = 0, go = 0, pace = 2.4, arms = 'down', hands, sq = 0, flip, bag, fly = 0, o = 1, shadow, hatRot = 0, cloth}) => {
  if (r <= 0 || o <= 0) return null;
  const ink = INKS.smell,
    ph = t * pace * Math.PI * 2,
    w = sn(t, 0.9) * 5,
    H: Record<Arms, [P, P]> = {
      down: [[-70, 34 + w], [70, 34 - w]],
      up: [[-62, -74 + w], [62, -74 - w]],
      wide: [[-96, -8 + w], [96, -8 - w]],
      wave: [[-70, 34], [74 + sn(t, 0.42) * 15, -62]],
      shh: [[-70, 34], [12, 26]],
      push: [[78, -14 + w], [86, 18 - w]],
      pull: [[72, 6], [90, 12]],
      hold: [[-58, 44], [66, 14]],
      limbo: [[-92, 0 + w], [96, -26 - w]],
      heart: [[-70, 34], [20, 40]],
      eat: [[-72, 20 + sn(t, 0.5) * 16], [70, 14 - sn(t, 0.5) * 20]],
      point: [[-70, 34], [100, -22 + w]],
    },
    [A, B] = hands || H[arms],
    foot = (d: number): P => {
      const q = ph + (d > 0 ? Math.PI : 0);
      return [d * 18 + Math.sin(q) * 24 * go - fly * (34 + d * 10), 92 - Math.max(0, Math.cos(q)) * 18 * go - fly * (14 - d * 8 + sn(t, 0.36, d * 0.25) * 7)];
    },
    bob = Math.abs(Math.sin(ph)) * 6 * go;
  const arm = (d: number, [hx, hy]: P) => {
    const sx = d * 40,
      path = `M${sx} 12Q${(sx + hx) / 2 + (hy < 0 ? d * 14 : d * 8)} ${(12 + hy) / 2 + (hy < 0 ? 12 : -4)} ${hx} ${hy}`;
    return (
      <g key={d}>
        <path d={path} stroke={ink} strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d={path} stroke="#e8709f" strokeWidth={6.5} fill="none" strokeLinecap="round" />
        <g transform={`translate(${hx} ${hy})`} fill="#fff" stroke={ink} strokeWidth={3.4}>
          <circle r={12.5} />
          <path d={`M${-d * 3} -9Q${-d * 14} -20 ${-d * 15} -8Q${-d * 14} -1 ${-d * 9} 2`} strokeLinejoin="round" />
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(r / 50) * (flip ? -1 : 1) * (1 + sq)} ${(r / 50) * (1 - sq)})`} opacity={o}>
      {shadow && <ellipse cy={100} rx={54} ry={9} fill="#1a0510" opacity=".35" />}
      <g transform={`translate(0 ${-bob})`}>
        {bag && (
          <g transform={`translate(${A[0] - 2} ${A[1] + 34}) rotate(${sn(t, 0.7) * 8})`} stroke={ink} strokeWidth={3.4} strokeLinejoin="round">
            <path d="M-13 -20V-32H13V-20" fill="none" strokeWidth={5} />
            <rect x={-34} y={-20} width={68} height={48} rx={8} fill="url(#gWood)" />
            <circle cx={-14} cy={2} r={8} fill="#3fc3b4" strokeWidth={2} />
            <path d="M6 -8l18 5l-5 14l-17 -5z" fill="#ffd23a" strokeWidth={2} />
          </g>
        )}
        {[-1, 1].map((d) => {
          const [fx, fy0] = foot(d),
            fy = fy0 + bob;
          return (
            <g key={d} strokeLinejoin="round">
              <path d={`M${d * 17} 42Q${(d * 17 + fx) / 2 + 9 * go} ${(42 + fy) / 2} ${fx} ${fy - 8}`} stroke={ink} strokeWidth={13} fill="none" strokeLinecap="round" />
              <path d={`M${d * 17} 42Q${(d * 17 + fx) / 2 + 9 * go} ${(42 + fy) / 2} ${fx} ${fy - 8}`} stroke="#e8709f" strokeWidth={6.5} fill="none" strokeLinecap="round" />
              <path d={`M${fx - 12} ${fy + 6}V${fy - 14}Q${fx} ${fy - 20} ${fx + 9} ${fy - 13}Q${fx + 28} ${fy - 11} ${fx + 27} ${fy + 6}Z`} fill="url(#gBoot)" stroke={ink} strokeWidth={3.6} transform={`rotate(${fly * 38} ${fx} ${fy - 8})`} />
            </g>
          );
        })}
        {arm(-1, A)}
        <circle r={48.5} fill="url(#bsmell)" stroke={ink} strokeWidth={3.6} />
        <path d="M38 14A41 41 0 0 1 8 40" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity=".45" />
        <Mug t={t} feel={feel} seed={0.31} lx={lx} ly={ly} ink={ink} y={3} />
        {cloth && <path d="M-26 40Q0 34 26 40L14 78Q0 86 -12 78Z" fill="#fff" stroke={ink} strokeWidth={3} strokeLinejoin="round" />}
        {/* the onion hat, with its green sprout */}
        <g transform={`rotate(${hatRot + sn(t, 1.3) * 2.5}) translate(0 ${-Math.abs(hatRot) * 0.3})`} stroke={ink} strokeWidth={3.6} strokeLinejoin="round" strokeLinecap="round">
          <path d={`M0 -96Q-6 -120 ${-24 + sn(t, 0.8) * 7} -132Q${-4 + sn(t, 0.8) * 5} -134 3 -108Q${8 + sn(t, 0.8, 0.2) * 5} -142 ${32 + sn(t, 0.8, 0.2) * 7} -136Q18 -120 5 -96Z`} fill="url(#gLeaf)" />
          <path d="M-48 -22Q-62 -60 -26 -74Q-8 -80 0 -102Q8 -80 26 -74Q62 -60 48 -22Q0 -42 -48 -22Z" fill="url(#gHat)" />
          <g fill="none" stroke="#f7b6d4" strokeWidth={3.4} opacity=".8">
            <path d="M-34 -32Q-44 -58 -8 -82M-13 -36Q-20 -60 -2 -86M13 -36Q20 -60 2 -86M34 -32Q44 -58 8 -82" />
          </g>
          <path d="M-50 -20Q0 -44 50 -20Q53 -10 46 -9Q0 -30 -46 -9Q-53 -10 -50 -20Z" fill="#fff0d8" />
          <ellipse cx={-25} cy={-60} rx={8} ry={4.5} fill="#fff" opacity=".7" stroke="none" transform="rotate(-42 -25 -60)" />
        </g>
        {arm(1, B)}
        {feel === 'dizzy' &&
          [0, 1, 2].map((i) => {
            const g = t * 6 + (i * Math.PI * 2) / 3;
            return <path key={i} transform={`translate(${Math.cos(g) * 62} ${-84 + Math.sin(g) * 14}) scale(10)`} d="M0-1L.3-.3 1 0 .3.3 0 1-.3.3-1 0-.3-.3Z" fill="#ffd23a" stroke={ink} strokeWidth=".2" />;
          })}
      </g>
    </g>
  );
};

/** two hands holding each other between two particles; hold 1 = tight, 0 = let go */
export const Link: React.FC<{a: P; b: P; r: number; kind?: Kind; hold?: number}> = ({a, b, r, kind = 'wood', hold = 1}) => {
  const ink = INKS[kind],
    dx = b[0] - a[0],
    dy = b[1] - a[1],
    d = Math.hypot(dx, dy) || 1,
    ux = dx / d,
    uy = dy / d,
    m = d / 2 - (1 - hold) * r * 0.32,
    drop = (1 - hold) * r * 0.5,
    c = {wood: '#e8ac5e', water: '#6fd3e6', air: '#dcecfb', sugar: '#fff'}[kind as string] || '#fff';
  const one = (p: P, s: number) => {
    const S: P = [p[0] + s * ux * r * 0.86, p[1] + s * uy * r * 0.86],
      E: P = [p[0] + s * ux * m, p[1] + s * uy * m + drop];
    return (
      <g key={s}>
        <path d={`M${S}L${E}`} stroke={ink} strokeWidth={r * 0.3} strokeLinecap="round" />
        <path d={`M${S}L${E}`} stroke={c} strokeWidth={r * 0.17} strokeLinecap="round" />
        <circle cx={E[0]} cy={E[1]} r={r * 0.17} fill="#fff" stroke={ink} strokeWidth={r * 0.06} />
      </g>
    );
  };
  return (
    <g>
      {one(a, 1)}
      {one(b, -1)}
    </g>
  );
};
/** trembling: always round the same place, never away from it */
export const shiver = (t: number, i: number, amp: number): P => [
  amp * (Math.sin(t * (31 + rnd(i) * 9) + i * 2.1) * 0.7 + Math.sin(t * (47 + rnd(i * 3) * 11) + i) * 0.3),
  amp * (Math.cos(t * (35 + rnd(i * 2) * 9) + i * 1.3) * 0.7 + Math.sin(t * (53 + rnd(i * 5) * 9) + i * 3) * 0.3),
];
export const Buzz: React.FC<{x: number; y: number; r: number; k: number; t: number; c?: string}> = ({x, y, r, k, t, c = '#fff6d8'}) =>
  k <= 0 ? null : (
    <g stroke={c} strokeWidth={r * 0.09} fill="none" strokeLinecap="round" opacity={cl(k) * (0.6 + 0.4 * Math.abs(sn(t, 0.13, rnd(x))))}>
      {[-1, 1].map((d) => (
        <path key={d} d={`M${x + d * r * 1.12} ${y - r * 0.42}Q${x + d * r * 1.3} ${y} ${x + d * r * 1.12} ${y + r * 0.42}`} />
      ))}
    </g>
  );

/* ================= small worlds worked out once, so that they are the same in every frame ================= */
type Track = {n: number; at: (t: number, i: number) => P};
const memo = <T,>(f: () => T) => {
  let v: T | undefined;
  return () => (v ??= f());
};
type Seg = [number, number, number, number];
/** round things that fall, touch and slide past each other. Times are in seconds from the start of the little world */
export const pile = (q: {
  n: number; secs: number; start: (i: number) => P; walls: Seg[]; touch: (i: number, j: number) => number; size: (i: number) => number;
  hold?: (i: number, s: number) => P | null; ghost?: (i: number, s: number) => boolean; push?: (x: number, y: number, s: number, i: number) => P; grav?: number; drag?: number; warm?: number;
}): (() => Track) =>
  memo(() => {
    const {n, secs, walls} = q,
      SUB = 3,
      dt = 1 / 60 / SUB,
      warm = Math.round((q.warm || 0) * 60),
      F = Math.ceil(secs * 60) + 2,
      out = new Float32Array(F * n * 2),
      p = [...Array(n)].map((_, i) => [...q.start(i)] as P),
      v = p.map(() => [0, 0] as P),
      g = q.grav ?? 1700,
      drag = q.drag ?? 0.995;
    for (let f = -warm; f < F; f++) {
      if (f >= 0) p.forEach(([x, y], i) => out.set([x, y], (f * n + i) * 2));
      for (let s = 0; s < SUB; s++) {
        const T = f / 60 + s * dt,
          held = p.map((_, i) => (q.hold ? q.hold(i, T) : null)),
          off = p.map((_, i) => (q.ghost ? q.ghost(i, T) : false)),
          was = p.map((a) => [...a] as P);
        for (let i = 0; i < n; i++) {
          const h = held[i];
          if (h) {
            p[i] = [...h] as P;
            continue;
          }
          const a = q.push ? q.push(p[i][0], p[i][1], T, i) : [0, 0];
          p[i][0] += (v[i][0] + a[0] * dt) * dt;
          p[i][1] += (v[i][1] + (g + a[1]) * dt) * dt;
        }
        for (let it = 0; it < 7; it++) {
          for (let i = 0; i < n; i++) {
            if (off[i]) continue;
            for (let j = i + 1; j < n; j++) {
              if (off[j]) continue;
              const D = q.touch(i, j),
                dx = p[j][0] - p[i][0];
              if (dx > D || dx < -D) continue;
              const dy = p[j][1] - p[i][1],
                d2 = dx * dx + dy * dy;
              if (d2 >= D * D || d2 === 0) continue;
              const d = Math.sqrt(d2),
                a = held[i] ? 0 : held[j] ? 1 : 0.5,
                b = held[j] ? 0 : held[i] ? 1 : 0.5,
                k = (D - d) / d;
              p[i][0] -= dx * k * a;
              p[i][1] -= dy * k * a;
              p[j][0] += dx * k * b;
              p[j][1] += dy * k * b;
            }
          }
          for (let i = 0; i < n; i++) {
            if (held[i] || off[i]) continue;
            const R = q.size(i);
            for (const [x1, y1, x2, y2] of walls) {
              const wx = x2 - x1,
                wy = y2 - y1,
                k = cl(((p[i][0] - x1) * wx + (p[i][1] - y1) * wy) / (wx * wx + wy * wy)),
                dx = p[i][0] - x1 - wx * k,
                dy = p[i][1] - y1 - wy * k,
                d = Math.hypot(dx, dy);
              if (d < R && d > 0) {
                p[i][0] += (dx / d) * (R - d);
                p[i][1] += (dy / d) * (R - d);
              }
            }
          }
        }
        for (let i = 0; i < n; i++) v[i] = [cl((p[i][0] - was[i][0]) / dt, -1500, 1500) * drag, cl((p[i][1] - was[i][1]) / dt, -1500, 1500) * drag];
      }
    }
    return track(out, n, F);
  });
const track = (out: Float32Array, n: number, F: number): Track => ({
  n,
  at: (t, i) => {
    const f = cl(t * 60, 0, F - 1.001),
      a = Math.floor(f),
      k = f - a,
      A = (a * n + i) * 2,
      B = A + n * 2;
    return [mix(out[A], out[B], k), mix(out[A + 1], out[B + 1], k)];
  },
});
/** a gas: straight flights, and bounces when two meet or when one meets a wall */
export const gas = (q: {n: number; secs: number; w: number; h: number; r: number; v: number; seed?: number}): (() => Track) =>
  memo(() => {
    const {n, w, h, r} = q,
      seed = q.seed || 0,
      cols = Math.ceil(Math.sqrt((n * w) / h)),
      rows = Math.ceil(n / cols),
      F = Math.ceil(q.secs * 60) + 2,
      out = new Float32Array(F * n * 2),
      p = [...Array(n)].map((_, i) => [(((i % cols) + 0.3 + 0.4 * rnd(i + seed)) / cols) * w, ((Math.floor(i / cols) + 0.3 + 0.4 * rnd(i * 3 + seed)) / rows) * h] as P),
      v = p.map((_, i) => {
        const g = rnd(i * 7.7 + seed) * Math.PI * 2,
          s = q.v * (0.6 + 0.8 * rnd(i * 5 + seed));
        return [Math.cos(g) * s, Math.sin(g) * s] as P;
      });
    for (let f = 0; f < F; f++) {
      p.forEach(([x, y], i) => out.set([x, y], (f * n + i) * 2));
      for (let s = 0; s < 4; s++) {
        for (let i = 0; i < n; i++) {
          p[i][0] += v[i][0] / 240;
          p[i][1] += v[i][1] / 240;
          if ((p[i][0] < r && v[i][0] < 0) || (p[i][0] > w - r && v[i][0] > 0)) v[i][0] *= -1;
          if ((p[i][1] < r && v[i][1] < 0) || (p[i][1] > h - r && v[i][1] > 0)) v[i][1] *= -1;
        }
        for (let i = 0; i < n; i++)
          for (let j = i + 1; j < n; j++) {
            const dx = p[j][0] - p[i][0],
              dy = p[j][1] - p[i][1],
              d = Math.hypot(dx, dy);
            if (d >= 2 * r || d === 0) continue;
            const k = ((v[j][0] - v[i][0]) * dx + (v[j][1] - v[i][1]) * dy) / d;
            if (k >= 0) continue;
            v[i][0] += (k * dx) / d;
            v[i][1] += (k * dy) / d;
            v[j][0] -= (k * dx) / d;
            v[j][1] -= (k * dy) / d;
          }
      }
    }
    return track(out, n, F);
  });

/* ---- a journey made of knocks: he flies straight from one crash to the next ---- */
export type Hit = [number, number, number]; // time, x, y
export const flight = (t: number, H: Hit[]): {x: number; y: number; k: number; since: number} => {
  let k = 0;
  while (k < H.length - 2 && t >= H[k + 1][0]) k++;
  const [a, x0, y0] = H[k],
    [b, x1, y1] = H[k + 1],
    q = cl((t - a) / (b - a));
  return {x: mix(x0, x1, q), y: mix(y0, y1, q), k, since: t - a};
};
/** the air particle that causes crash k: it comes in straight, hits, and bounces off straight */
export const Bumper: React.FC<{t: number; H: Hit[]; k: number; rh: number; ra: number; v?: number; life?: number; feel?: Feel}> = ({t, H, k, rh, ra, v = 1000, life = 1.1, feel}) => {
  const [T, x, y] = H[k],
    d = t - T;
  if (Math.abs(d) > life) return null;
  const vel = (a: Hit, b: Hit): P => [(b[1] - a[1]) / (b[0] - a[0]), (b[2] - a[2]) / (b[0] - a[0])],
    i = vel(H[k - 1], H[k]),
    o = vel(H[k], H[k + 1]),
    dx = o[0] - i[0],
    dy = o[1] - i[1],
    l = Math.hypot(dx, dy) || 1,
    n: P = [dx / l, dy / l],
    s = rnd(k * 3.7) > 0.5 ? 1 : -1,
    tan: P = [-n[1] * s, n[0] * s],
    C: P = [x - n[0] * (rh + ra), y - n[1] * (rh + ra)],
    V: P = d < 0 ? [n[0] * v + tan[0] * v * 0.35, n[1] * v + tan[1] * v * 0.35] : [-n[0] * v * 0.55 + tan[0] * v * 0.5, -n[1] * v * 0.55 + tan[1] * v * 0.5],
    X = C[0] + V[0] * d,
    Y = C[1] + V[1] * d,
    g = (Math.atan2(V[1], V[0]) * 180) / Math.PI + 180;
  return (
    <g>
      {d < 0 && [1, 2, 3].map((q) => <circle key={q} cx={X - V[0] * 0.035 * q} cy={Y - V[1] * 0.035 * q} r={ra * (1 - q * 0.17)} fill="#fff" opacity={0.22 / q} />)}
      <Bead t={t} x={X} y={Y} r={ra} kind="air" seed={k * 1.9 + 1} feel={feel || (d < 0 ? 'cool' : d < 0.35 ? 'shock' : 'joy')} lx={cl(V[0] / 400, -1, 1)} ly={cl(V[1] / 400, -1, 1)} wind={g} sq={Math.max(0, 1 - Math.abs(d) / 0.09) * 0.16} />
    </g>
  );
};
export const Bonk: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string}> = ({t, a, x, y, r = 90, c = '#ffd23a'}) => {
  const p = (t - a) / 0.34;
  if (p < 0 || p > 1) return null;
  const s = pr(p, 0, 0.35, back) * r,
    pts = (k: number) =>
      [...Array(20)]
        .map((_, i) => {
          const g = (i / 20) * Math.PI * 2,
            q = i % 2 ? 0.55 : 0.85 + 0.25 * rnd(i + a);
          return `${x + Math.cos(g) * s * q * k},${y + Math.sin(g) * s * q * k}`;
        })
        .join(' ');
  return (
    <g opacity={cl((1 - p) * 3)}>
      <polygon points={pts(1.12)} fill="#fff" stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
      <polygon points={pts(0.8)} fill={c} />
    </g>
  );
};
export const Trail: React.FC<{t: number; H: Hit[]; from?: number; c?: string; w?: number; o?: number}> = ({t, H, from = -1e9, c = '#ffd98a', w = 9, o = 0.9}) => {
  const f = flight(t, H),
    pts = H.filter((h) => h[0] <= t && h[0] >= from).map((h) => `${h[1]} ${h[2]}`);
  if (!pts.length) return null;
  return <path d={`M${[...pts, `${f.x} ${f.y}`].join('L')}`} stroke={c} strokeWidth={w} strokeDasharray={`2 ${w * 2.3}`} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={o} />;
};

/* ================= the smell: a warm ribbon with a hand at the end ================= */
export const spline = (P0: P[], u: number): P => {
  const n = P0.length - 1,
    q = cl(u) * n,
    i = Math.min(n - 1, Math.floor(q)),
    k = q - i,
    g = (j: number) => P0[Math.max(0, Math.min(n, j))],
    [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)],
    f = (m: 0 | 1) => 0.5 * (2 * b[m] + (c[m] - a[m]) * k + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * k * k + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * k * k * k);
  return [f(0), f(1)];
};
export const Curl: React.FC<{t: number; pts: P[]; a?: number; b: number; w?: number; o?: number; hand?: 'open' | 'fist' | 'hook' | null; hr?: number; hs?: number; wave?: number; ghost?: number}> = ({t, pts, a = 0, b, w = 34, o = 1, hand = 'open', hr, hs = 1, wave = 12, ghost = 0}) => {
  if (b <= a + 0.002 || o <= 0) return null;
  const N = 54,
    C = [...Array(N + 1)].map((_, i) => {
      const u = mix(a, b, i / N),
        [x, y] = spline(pts, u),
        [x2, y2] = spline(pts, u + 0.004),
        [x1, y1] = spline(pts, u - 0.004),
        l = Math.hypot(x2 - x1, y2 - y1) || 1,
        nx = -(y2 - y1) / l,
        ny = (x2 - x1) / l,
        k = Math.sin(u * pts.length * 4 - t * 5) * wave * Math.sin((i / N) * Math.PI),
        W = w * (0.25 + 0.75 * Math.sin(Math.min(1, (i / N) * 1.6) * Math.PI * 0.5)) * (0.86 + 0.14 * Math.sin(u * 40 - t * 7));
      return {x: x + nx * k, y: y + ny * k, nx, ny, W};
    }),
    side = (s: number) => C.map((c) => `${c.x + c.nx * c.W * s} ${c.y + c.ny * c.W * s}`),
    e = C[N],
    e0 = C[N - 2],
    g = hr ?? (Math.atan2(e.y - e0.y, e.x - e0.x) * 180) / Math.PI;
  return (
    <g opacity={o * (1 - ghost * 0.72)}>
      <path d={`M${side(0.5).join('L')}L${side(-0.5).reverse().join('L')}Z`} fill="url(#gSmell)" stroke="#a8486a" strokeWidth={ghost > 0.5 ? 6 : 4} strokeDasharray={ghost > 0.5 ? '4 16' : undefined} strokeLinejoin="round" strokeLinecap="round" fillOpacity={0.82 - ghost * 0.6} />
      <path d={`M${side(-0.22).join('L')}`} stroke="#fff3d6" strokeWidth={w * 0.13} fill="none" strokeLinecap="round" opacity=".8" />
      {hand && (
        <g transform={`translate(${e.x} ${e.y}) rotate(${g}) scale(${hs * (w / 34)})`} fill="#f7a0c0" stroke="#a8486a" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
          {hand === 'fist' ? (
            <g>
              <rect x={-4} y={-28} width={54} height={56} rx={22} />
              <path d="M28 -26Q44 -30 46 -14M30 -8Q50 -10 48 4M30 10Q48 8 44 22" fill="none" />
            </g>
          ) : (
            <g>
              {(hand === 'hook' ? [-20, 6, 22] : [-26, -9, 9, 26]).map((q, i) => (
                <g key={q} transform={`rotate(${q})`}>
                  <rect x={18} y={-9} width={(hand === 'hook' && i === 0 ? 62 : 48) + sn(t, 0.9, i * 0.12) * 6} height={18} rx={9} />
                </g>
              ))}
              <rect x={2} y={12} width={42} height={18} rx={9} transform="rotate(48 8 20)" />
              <circle cx={16} r={25} />
              <path d="M8 -12Q26 -2 14 14" fill="none" strokeWidth={3} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* ================= onions, the pan, the fire ================= */
export const Slice: React.FC<{x: number; y: number; r: number; f?: number; a?: number; brown?: number}> = ({x, y, r, f = 0.4, a = 0, brown = 0.4}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} fill="none">
    <ellipse cy={r * 0.13} rx={r} ry={r * f} stroke="#6a1b50" strokeWidth={r * 0.3} />
    <ellipse rx={r} ry={r * f} stroke="#b9487f" strokeWidth={r * 0.26} />
    <ellipse rx={r * 0.93} ry={r * f * 0.92} stroke="#ffeede" strokeWidth={r * 0.13} />
    <ellipse rx={r * 0.62} ry={r * f * 0.6} stroke="#d98bb0" strokeWidth={r * 0.17} />
    <ellipse rx={r * 0.58} ry={r * f * 0.56} stroke="#fff6ea" strokeWidth={r * 0.09} />
    <path d={`M${-r * 0.98} ${r * f * 0.3}A${r} ${r * f} 0 0 0 ${r * 0.2} ${r * f * 1.02}`} stroke="#c8761e" strokeWidth={r * 0.12} opacity={brown} strokeLinecap="round" />
  </g>
);
export const Flames: React.FC<{t: number; x: number; y: number; w: number; h?: number; n?: number; o?: number; hot?: boolean}> = ({t, x, y, w, h = 40, n = 9, o = 1, hot}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const X = x - w / 2 + (w * (i + 0.5)) / n,
        k = h * (0.75 + 0.35 * sn(t, 0.34 + 0.1 * rnd(i), rnd(i * 3))),
        s = (w / n) * 0.62;
      return (
        <g key={i}>
          <path d={`M${X - s} ${y}Q${X - s * 0.9} ${y - k * 0.5} ${X + sn(t, 0.5, i * 0.3) * 6} ${y - k}Q${X + s * 0.9} ${y - k * 0.5} ${X + s} ${y}Z`} fill={hot ? '#ff8a2e' : '#4aa3ff'} />
          <path d={`M${X - s * 0.5} ${y}Q${X - s * 0.4} ${y - k * 0.3} ${X} ${y - k * 0.6}Q${X + s * 0.4} ${y - k * 0.3} ${X + s * 0.5} ${y}Z`} fill={hot ? '#ffe27a' : '#d9f3ff'} />
        </g>
      );
    })}
  </g>
);
/** a frying pan full of onion; x, y is the middle of its rim. toss = 0..1, how high the slices are thrown */
export const Pan: React.FC<{t: number; x: number; y: number; w?: number; toss?: number; a?: number; fire?: boolean; children?: any}> = ({t, x, y, w = 340, toss = 0, a = 0, fire = true, children}) => {
  const k = w / 340;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {fire && <Flames t={t} x={0} y={104} w={210} h={38} />}
      <g transform={`rotate(${a})`} strokeLinejoin="round">
        <path d="M150 -4L372 -58Q398 -62 398 -42Q398 -30 380 -26L160 34Z" fill="url(#gWood)" stroke={DARK} strokeWidth={6} />
        <path d="M188 -4L366 -48" stroke="#f3c28e" strokeWidth={6} strokeLinecap="round" opacity=".7" />
        <path d="M-172 0Q-160 78 -108 86H108Q160 78 172 0Z" fill="url(#gIron)" stroke={DARK} strokeWidth={6} />
        <path d="M-146 26Q-134 66 -96 74" stroke="#93a4b0" strokeWidth={7} fill="none" strokeLinecap="round" opacity=".7" />
        <ellipse rx={172} ry={44} fill="#3d4954" stroke={DARK} strokeWidth={6} />
        <ellipse cy={5} rx={150} ry={34} fill="#241a14" />
        <ellipse cy={8} rx={138} ry={27} fill="#5c3a16" />
        <Glow x={0} y={8} r={150} c="#ffb52e" o={0.4 + 0.08 * sn(t, 0.7)} />
        {[...Array(11)].map((_, i) => {
          const px = (rnd(i * 3.3) - 0.5) * 210,
            py = (rnd(i * 5.1) - 0.5) * 28 + 4,
            hop = Math.abs(sn(t, 0.55 + rnd(i) * 0.4, rnd(i * 2))) * 7,
            up = toss * (120 + 150 * rnd(i * 7));
          return <Slice key={i} x={px * (1 + toss * 0.25)} y={py - hop - up} r={34 - 9 * rnd(i * 4)} f={0.42 + toss * 0.4 * Math.abs(sn(t, 0.6, rnd(i)))} a={toss * 200 * (rnd(i * 6) - 0.5) + (rnd(i) - 0.5) * 20} brown={0.35 + 0.4 * rnd(i * 8)} />;
        })}
        {[...Array(12)].map((_, i) => {
          const q = (t * (1.5 + rnd(i)) + rnd(i * 3)) % 1;
          return <circle key={i} cx={(rnd(i * 5) - 0.5) * 230 + (rnd(i) - 0.5) * 60 * q} cy={2 - Math.sin(q * Math.PI) * (26 + 40 * rnd(i * 7))} r={3.6 * (1 - q * 0.5)} fill="#ffe08a" />;
        })}
        {children}
        <path d="M-172 0A172 44 0 0 0 172 0" fill="none" stroke="#8fa0ac" strokeWidth={7} />
      </g>
    </g>
  );
};
export const Steam: React.FC<{t: number; x: number; y: number; n?: number; h?: number; w?: number; c?: string; o?: number}> = ({t, x, y, n = 6, h = 260, w = 160, c = '#fff3dc', o = 0.3}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.32 + i / n) % 1;
      return <Glow key={i} x={x + (rnd(i) - 0.5) * w + sn(t, 2.6, rnd(i * 3)) * 26 * q} y={y - q * h} r={34 + q * 80} c={c} o={o * 1.5 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);
/** a whole onion: far too big for any nose */
export const BigOnion: React.FC<{t: number; x: number; y: number; r: number; a?: number; sq?: number; feel?: Feel; go?: number}> = ({t, x, y, r, a = 0, sq = 0, feel = 'smile', go = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r / 100) * (1 - sq)} ${(r / 100) * (1 + sq * 0.7)})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 34} 80L${d * 36 + Math.sin(t * 16 + d) * 22 * go} 136`} strokeWidth={14} />
        <ellipse cx={d * 36 + Math.sin(t * 16 + d) * 22 * go - 10} cy={140} rx={26} ry={12} fill="url(#gBoot)" />
      </g>
    ))}
    <path d={`M-4 -96Q-14 -150 ${-46 + sn(t, 0.7) * 8} -166Q-8 -168 2 -122Q12 -178 ${50 + sn(t, 0.7, 0.2) * 8} -172Q24 -140 10 -96Z`} fill="url(#gLeaf)" />
    <path d="M0 -112Q14 -84 54 -72Q112 -44 100 24Q84 92 0 96Q-84 92 -100 24Q-112 -44 -54 -72Q-14 -84 0 -112Z" fill="url(#bonion)" />
    <g fill="none" stroke="#f3a9cb" strokeWidth={5} opacity=".6">
      <path d="M-20 -78Q-92 -30 -66 70M-6 -84Q-44 -20 -28 90M6 -84Q44 -20 28 90M20 -78Q92 -30 66 70" />
    </g>
    <ellipse cx={-56} cy={-30} rx={16} ry={26} fill="#fff" opacity=".5" stroke="none" transform="rotate(30 -56 -30)" />
    <g transform="translate(0 6) scale(1.5)" strokeWidth={3}>
      <Mug t={t} feel={feel} seed={0.7} lx={-0.9} ly={-0.2} ink={INKY} />
    </g>
  </g>
);

/* ================= the house, cut open: kitchen, corridor, bedroom in a row ================= */
export const HC = 2200,
  HB = 4400;
export const House: React.FC<{t: number; v: View; children?: any; rooms?: number[]}> = ({t, v, children, rooms = [0, 1, 2]}) => (
  <Layer v={v}>
    {['kitchen', 'corridor', 'bedroom'].map((id, i) => (rooms.includes(i) ? <Pic key={id} id={id} x={-96 + i * HC} y={-54} w={2112} /> : null))}
    {rooms.includes(0) && <Glow x={962} y={106} r={420 + 14 * sn(t, 1.1)} c="#ffd98a" o={0.45} />}
    {rooms.includes(1) && [[148, 260], [1200, 335], [1545, 505], [1648, 365]].map(([x, y]) => <Glow key={x} x={HC + x} y={y} r={250 + 12 * sn(t, 1.7, x)} c="#ffd98a" o={0.32} />)}
    {[0, 1].map((i) => (
      <g key={i}>
        <rect x={2016 + i * HC} y={-60} width={88} height={1200} fill="#5a3522" />
        <rect x={2016 + i * HC} y={-60} width={20} height={1200} fill="#8a5a3a" />
        <rect x={2088 + i * HC} y={-60} width={16} height={1200} fill="#341b10" />
      </g>
    ))}
    {children}
  </Layer>
);

/* ================= vessels: the wall the particles feel is the wall you see ================= */
export type Vessel = {pts: P[]; w: number};
export const GLASS: Vessel = {pts: [[-118, -470], [-98, 0], [98, 0], [118, -470]], w: 118};
export const BOWL: Vessel = {
  pts: [[-262, -262], ...[...Array(13)].map((_, i) => {
    const g = Math.PI - (i / 12) * Math.PI;
    return [Math.cos(g) * 252, -210 + Math.sin(g) * 208] as P;
  }), [262, -262]],
  w: 262,
};
export const BOOT: Vessel = {pts: [[-128, -500], [-108, -230], [-122, 0], [214, 0], [240, -46], [212, -112], [108, -150], [84, -230], [104, -500]], w: 128};
export const wallsOf = (V: Vessel, x: number, y: number): Seg[] => V.pts.slice(1).map((p, i) => [x + V.pts[i][0], y + V.pts[i][1], x + p[0], y + p[1]]);
export const VesselBack: React.FC<{V: Vessel; x: number; y: number}> = ({V, x, y}) => {
  const d = 'M' + V.pts.map((p) => p.join(' ')).join('L');
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={V === BOOT ? 40 : 0} cy={12} rx={V.w * (V === BOWL ? 0.6 : 1.3)} ry={16} fill="#1a0c06" opacity=".5" />
      <path d={d + 'Z'} fill="#0d4a5e" opacity=".55" />
      <path d={d + 'Z'} fill="url(#gGlass)" />
    </g>
  );
};
export const VesselFront: React.FC<{V: Vessel; x: number; y: number}> = ({V, x, y}) => {
  const d = 'M' + V.pts.map((p) => p.join(' ')).join('L'),
    a = V.pts[0],
    b = V.pts[V.pts.length - 1];
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={d + 'Z'} fill="url(#gGlass)" opacity=".7" />
      <path d={d} fill="none" stroke="#0b2f3d" strokeWidth={22} />
      <path d={d} fill="none" stroke="#d6f6fb" strokeWidth={12} />
      <ellipse cx={(a[0] + b[0]) / 2} cy={a[1]} rx={(b[0] - a[0]) / 2} ry={13} fill="none" stroke="#d6f6fb" strokeWidth={7} />
      <path d={`M${a[0] + 34} ${a[1] + 44}L${a[0] + (V === BOWL ? 62 : 40)} ${a[1] + (V === BOWL ? 110 : 200)}`} stroke="#fff" strokeWidth={13} opacity=".75" />
    </g>
  );
};
/** a clay jug; x, y = its spout, a = how far it leans to the left */
export const SpoutJug: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${-a}) scale(${s})`} stroke={DARK} strokeWidth={7} strokeLinejoin="round">
    <path d="M214 40Q312 30 300 130Q292 208 206 214" fill="none" stroke={DARK} strokeWidth={40} />
    <path d="M214 40Q312 30 300 130Q292 208 206 214" fill="none" stroke="#2f9a96" strokeWidth={26} />
    <path d="M0 0L52 30Q56 86 26 130Q-10 214 40 282H198Q250 214 212 130Q184 86 190 20Q100 -18 0 0Z" fill="url(#gClay)" />
    <path d="M0 0Q100 34 190 20Q100 -20 0 0Z" fill="#0c3a42" />
    <path d="M30 168Q120 196 218 168" fill="none" stroke="#ffd98a" strokeWidth={9} />
    <path d="M36 200l22 20l22 -20l22 20l22 -20l22 20l22 -20l22 20" fill="none" stroke="#ff9a7a" strokeWidth={7} />
    <path d="M60 60Q64 100 44 140" fill="none" stroke="#c6f3ee" strokeWidth={11} strokeLinecap="round" opacity=".7" />
  </g>
);

/* ================= small props ================= */
export const Lens: React.FC<{x: number; y: number; r: number; id: string; children: any; bg?: string; a?: number}> = ({x, y, r, id, children, bg = '#1a2c3c', a = 42}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${a})`} stroke={DARK} strokeWidth={6} strokeLinejoin="round">
      <rect x={r - 4} y={-15} width={36} height={30} fill="url(#gBrass)" />
      <rect x={r + 28} y={-20} width={r * 0.82} height={40} rx={18} fill="url(#gWood)" />
    </g>
    <clipPath id={id}>
      <circle r={r} />
    </clipPath>
    <circle r={r} fill={bg} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle r={r + 6} fill="none" stroke={DARK} strokeWidth={30} />
    <circle r={r + 6} fill="none" stroke="#e0a030" strokeWidth={20} />
    <circle r={r + 11} fill="none" stroke="#ffe9a0" strokeWidth={5} />
    <path d={`M${-r * 0.78} ${-r * 0.3}A${r * 0.84} ${r * 0.84} 0 0 1 ${-r * 0.2} ${-r * 0.8}`} stroke="#fff" strokeWidth={r * 0.07} fill="none" strokeLinecap="round" opacity=".6" />
  </g>
);
export const Tea: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={DARK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={2} rx={62} ry={11} fill="#fff2dc" />
    <path d="M36 -54Q74 -56 68 -30Q62 -10 32 -14" fill="none" strokeWidth={14} />
    <path d="M36 -54Q74 -56 68 -30Q62 -10 32 -14" fill="none" stroke="#ff8a6b" strokeWidth={6} />
    <path d="M-44 -68Q-42 -4 -22 -2H22Q42 -4 44 -68Z" fill="#ff8a6b" />
    <path d="M-41 -40H41" stroke="#fff2dc" strokeWidth={8} />
    <ellipse cy={-68} rx={44} ry={10} fill="#a8561c" />
    <g stroke="none">
      <Steam t={t} x={0} y={-76} n={4} h={90} w={40} o={0.4} />
    </g>
  </g>
);
export const Stool: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={DARK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={2} rx={74} ry={9} fill="#1a0c06" opacity=".35" stroke="none" />
    <path d="M-40 -92L-60 0H-44L-24 -92ZM40 -92L60 0H44L24 -92Z" fill="url(#gWood)" />
    <rect x={-48} y={-44} width={96} height={12} rx={5} fill="url(#gWood)" />
    <rect x={-64} y={-112} width={128} height={26} rx={12} fill="#ff8a6b" />
    <rect x={-54} y={-108} width={100} height={6} rx={3} fill="#fff" opacity=".5" stroke="none" />
  </g>
);
export const Cube: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`} stroke="#6b5a78" strokeWidth={5} strokeLinejoin="round">
    <path d="M-50 -30L0 -56L50 -30L0 -6Z" fill="#fff" />
    <path d="M-50 -30L0 -6V54L-50 28Z" fill="#f1e6f3" />
    <path d="M50 -30L0 -6V54L50 28Z" fill="#d5c3dd" />
    {[...Array(12)].map((_, i) => (
      <circle key={i} cx={-42 + rnd(i) * 84} cy={-6 + rnd(i * 3) * 24} r={3} fill="#fff" stroke="none" />
    ))}
  </g>
);
export const Heat: React.FC<{t: number; x: number; y: number; h: number; k: number}> = ({t, x, y, h, k}) => (
  <g transform={`translate(${x} ${y})`} stroke={DARK} strokeWidth={7} strokeLinejoin="round">
    <rect x={-27} y={-h} width={54} height={h} rx={27} fill="#fff8ea" />
    <circle cy={8} r={48} fill="#fff8ea" />
    <circle cy={8} r={34} fill="#ff5a3c" stroke="none" />
    <rect x={-12} y={-(h - 40) * k - 10 + sn(t, 0.3) * 4 * k} width={24} height={(h - 40) * k + 24} rx={12} fill="#ff5a3c" stroke="none" />
    {[...Array(6)].map((_, i) => (
      <path key={i} d={`M12 ${-40 - i * ((h - 90) / 5)}h14`} strokeWidth={5} />
    ))}
    <rect x={-17} y={-h + 20} width={8} height={h - 60} rx={4} fill="#fff" stroke="none" opacity=".8" />
  </g>
);
/** a small honest note in the corner */
export const Note: React.FC<{t: number; a: number; b?: number; x?: number; y?: number; children: string}> = ({t, a, b = 1e9, x = 1700, y = 1000, children}) => {
  const o = pr(t, a, a + 0.4) * (1 - pr(t, b - 0.3, b)),
    w = children.length * 17.5 + 48;
  return o <= 0 ? null : (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - 27} width={w} height={54} rx={27} fill="#0b1f33" opacity=".8" />
      <Txt x={x} y={y + 11} s={30} c="#ffe9b8">
        {children}
      </Txt>
    </g>
  );
};
