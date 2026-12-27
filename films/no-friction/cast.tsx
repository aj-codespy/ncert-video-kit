// The cast and props of this film. The boy and the places are painted (pictures.json); Friction, the vehicles and every prop are drawn here so they can act.
import React from 'react';
import {Eye, Face, Layer, Pic, Txt as Words, back, blink, cl, eo, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INK = '#17203b'; // the dark outline of everything drawn
/** each force keeps one colour through the whole film */
export const C = {foot: '#2b7bf3', fric: '#ffb400', grav: '#27408f', mag: '#ff5a4d'};
const SKIN = '#d6955f',
  SKIN2 = '#b56e47';

/* ---- the boy: seven painted poses ---- */
const boy = {skin: '#d4935d', brow: '#15131a', lips: '#7c2f33', size: 1.32};
const PEOPLE = {
  step: {face: [374, 238, 45], ...boy},
  slip: {face: [788, 246, 45], ...boy},
  sit: {face: [672, 256, 47], ...boy, tilt: -5},
  reach: {face: [460, 236, 45], ...boy},
  glide: {face: [672, 238, 45], ...boy, tilt: -4},
  wave: {face: [425, 240, 50], ...boy},
  leap: {face: [370, 256, 46], ...boy, tilt: -4},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'step');

/* ---- views ---- */
/** keeps the camera inside the painting, so that a world glued to its painting never shows an edge */
export const inside = (v: View): View => {
  const z = Math.max(1.03, v.z),
    X = 1046 - 960 / z,
    Y = 584 - 540 / z;
  return {...v, z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y)};
};
/** a painting with things standing in it: everything moves together */
export const World: React.FC<{id: string; v: View; children?: any; blur?: number}> = ({id, v, children}) => (
  <Layer v={inside(v)}>
    <Pic id={id} x={-96} y={-54} w={2112} />
    {children}
  </Layer>
);
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** gradients; put one <Paint/> in every scene */
export const Paint: React.FC = () => {
  const lin = (id: string, ...s: [number, string][]) => (
    <linearGradient id={id} key={id} x1="0" x2="0" y1="0" y2="1">
      {s.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </linearGradient>
  );
  const rad = (id: string, ...s: [number, string][]) => (
    <radialGradient id={id} key={id} cx=".36" cy=".26" r=".9">
      {s.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </radialGradient>
  );
  return (
    <defs>
      {rad('qFric', [0, '#fff0a0'], [0.4, '#ffcb2e'], [1, '#f39a12'])}
      {rad('qPad', [0, '#ffb09c'], [0.6, '#ff705c'], [1, '#d94836'])}
      {rad('qAqua', [0, '#f2fffb'], [0.45, '#a9e6de'], [1, '#5fb4b6'])}
      {rad('qSole', [0, '#ffd9cd'], [0.45, '#ff9e88'], [1, '#e5634e'])}
      {rad('qBrass', [0, '#fff6cf'], [0.45, '#f4c552'], [1, '#b47a1c'])}
      {rad('qLemon', [0, '#fffbd0'], [0.5, '#ffe14a'], [1, '#eab21a'])}
      {lin('qCrate', [0, '#f3c98c'], [1, '#cf9450'])}
      {lin('qBus', [0, '#ffe169'], [0.5, '#ffca1f'], [1, '#f2a70c'])}
      {lin('qGlass', [0, '#e9fbff'], [0.6, '#aee2f5'], [1, '#86c8e8'])}
      {lin('qRoad', [0, '#c5ccd8'], [1, '#a3adbf'])}
      {lin('qPave', [0, '#f7f0e4'], [1, '#e4d9c8'])}
      {lin('qPants', [0, '#2f74c8'], [1, '#215aa6'])}
      {lin('qWhite', [0, '#ffffff'], [1, '#dfe8f2'])}
      {lin('qCase', [0, '#ff9484'], [1, '#e2574a'])}
      {lin('qDoor', [0, '#ffffff'], [1, '#e9eef5'])}
      {lin('qHedge', [0, '#a9dc7c'], [1, '#5fae5c'])}
      {lin('qSteel', [0, '#f6fafc'], [0.5, '#c2d0da'], [1, '#93a7b6'])}
      {lin('qPillow', [0, '#6fa5f2'], [1, '#3b74d2'])}
    </defs>
  );
};
/** lettering without the outline of the thing it is written on */
const Txt: typeof Words = (p) => (
  <g stroke="none">
    <Words {...p} />
  </g>
);
const O = {stroke: INK, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/* ---- a sneaker like the painted ones. 0,0 = the ankle; the sole touches the ground 116 below ---- */
export const SOLE = 116;
export const Shoe: React.FC<{lace?: number; tread?: boolean; worn?: number; w?: number; kind?: 'sneaker' | 'bootie' | 'sandal'; t?: number}> = ({lace = 1, tread, worn = 0, w = 6, kind = 'sneaker', t = 0}) => {
  if (kind === 'bootie')
    return (
      <g {...O} strokeWidth={w}>
        <path d="M-40 -34Q-58 40 -52 92Q-46 116 -10 116H92Q142 114 132 74Q120 34 62 34Q44 34 42 -34Z" fill="#bfe4ff" />
        <path d="M-50 74H134M-52 94H132" stroke="#7fbdf0" strokeWidth={7} strokeDasharray="10 12" />
        <rect x={-52} y={-52} width={104} height={34} rx={17} fill="#fff" />
        <circle cx={92} cy={46} r={19} fill="#fff" />
      </g>
    );
  const s = 30 * (1 - worn);
  return (
    <g {...O} strokeWidth={w}>
      <g transform={`translate(0 ${24 * worn})`}>
      <rect x={-33} y={-44} width={66} height={76} rx={10} fill="#fff" />
      <path d="M-30 -42H-6V20H-30Z" fill="#cfdbe8" stroke="none" />
      <path d="M-46 92Q-52 40 -32 6Q-22 34 6 34Q36 32 40 2Q58 0 68 18Q88 44 122 52Q160 62 162 94Z" fill={kind === 'sandal' ? '#ffd9cf' : 'url(#qWhite)'} />
      <path d="M-44 88Q-48 44 -31 14Q-20 38 0 40Q-16 60 -12 90Z" fill="#c9d6e4" stroke="none" />
      {kind === 'sneaker' && (
        <>
          <path d="M100 92Q104 60 134 57" fill="none" />
          <path d="M-46 74Q10 62 60 86" stroke="#2b62b4" strokeWidth={w * 1.6} fill="none" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${40 + i * 19} ${32 + i * 10}l24 -14`} strokeWidth={w * 1.05} />
          ))}
        </>
      )}
      {kind === 'sandal' && <path d="M10 88Q24 50 60 26M62 90Q80 66 110 52" stroke="#ff705c" strokeWidth={16} fill="none" />}
      </g>
      <path d={`M-48 ${116 - s}H162Q168 ${116 - s} 164 ${112 - s * 0.2}Q160 116 146 116H-34Q-50 114 -48 ${116 - s}Z`} fill="#ff7d66" />
      <path d={`M-40 ${116 - s * 0.62}H156`} stroke="#ffb3a2" strokeWidth={4 * (1 - worn)} />
      {tread && [...Array(12)].map((_, i) => <path key={i} d={`M${-38 + i * 16.4} 114q6 11 12 0`} fill="#d9523f" strokeWidth={w * 0.6} />)}
      {worn > 0.75 && (
        <g transform={`translate(150 104) rotate(${sn(t, 0.5) * 9})`}>
          <ellipse rx={20} ry={13} fill={SKIN} strokeWidth={w * 0.8} />
          <path d="M8 -6q9 5 4 12" fill="#ffe3cf" strokeWidth={w * 0.4} />
        </g>
      )}
      {lace > 0 && (
        <g transform={`translate(52 14) scale(${lace})`} fill="none" strokeWidth={w * 0.95}>
          <path d="M0 0Q-34 -34 -42 -8Q-40 10 0 0Q30 -36 42 -12Q42 8 0 0" fill="#fff" />
          <path d="M0 0Q-10 18 -22 24M0 0Q12 16 26 18" />
        </g>
      )}
    </g>
  );
};
/** how far under the ankle the lowest point of the shoe is when the foot is turned by a degrees */
export const soleDrop = (a: number) => {
  const g = (a * Math.PI) / 180;
  return Math.max(...[-44, 160].map((x) => SOLE * Math.cos(g) + x * Math.sin(g)));
};
/** one very large trouser leg with its shoe, for close-ups. x,y = where the sole meets the ground, s = 1 is the size in the paintings */
export const BigLeg: React.FC<{x: number; y: number; s: number; a?: number; lean?: number; lift?: number; kind?: 'sneaker' | 'bootie' | 'sandal'; tread?: boolean; worn?: number; lace?: number; t?: number; bare?: string}> = ({
  x, y, s, a = 0, lean = 0, lift = 0, kind, tread, worn, lace = 0, t, bare,
}) => (
  <g transform={`translate(${x} ${y - lift}) scale(${s})`}>
    <ellipse cx={40} cy={(lift / s) + 4} rx={130 * cl(1 - lift / s / 500, 0.4)} ry={11} fill="#33507d" opacity={0.28 * cl(1 - lift / s / 700, 0.3)} />
    <g transform={`translate(0 ${-soleDrop(a)})`}>
      <g transform={`rotate(${lean})`} {...O} strokeWidth={6}>
        <path d="M-66 -28L-86 -900H86L62 -28Z" fill={bare || 'url(#qPants)'} />
        {bare ? (
          <path d="M-60 -34L-80 -900H-34L-24 -34Z" fill={SKIN2} stroke="none" opacity=".5" />
        ) : (
          <>
            <path d="M-63 -31L-83 -900H-28L-20 -31Z" fill="#1b4888" stroke="none" />
            <path d="M-72 -86Q0 -66 68 -86" fill="none" />
          </>
        )}
      </g>
      <g transform={`rotate(${a})`}>
        <Shoe lace={lace} tread={tread} worn={worn} kind={kind} t={t} />
      </g>
    </g>
  </g>
);

/* ---- the boy as a puppet: painted head, body and arms on drawn legs, so that he can really walk ---- */
export type Foot = {x: number; up: number; a: number};
const smooth = (x: number) => x * x * (3 - 2 * x);
/** a walking foot. ph runs 0 to 1; half of it the foot stands still on the ground, which passes under him at STRIDE per turn */
export const HALF = 165;
export const STRIDE = HALF * 4;
export const stepFoot = (ph0: number): Foot => {
  const ph = ((ph0 % 1) + 1) % 1;
  if (ph < 0.5) {
    const q = ph / 0.5;
    return {x: mix(HALF, -HALF, q), up: 0, a: q < 0.2 ? mix(-22, 0, q / 0.2) : q > 0.6 ? mix(0, 38, smooth((q - 0.6) / 0.4)) : 0};
  }
  const q = (ph - 0.5) / 0.5;
  return {x: mix(-HALF, HALF, smooth(q)), up: Math.sin(q * Math.PI) * 62, a: mix(38, -22, smooth(q))};
};
const TORSO = 'M-10 -10H673V500L486 578L426 621L429 812Q300 838 166 805L187 622L102 558L-10 500Z',
  ARM_L = 'M-10 540L104 560L187 620L166 664L130 700L122 960H-10Z',
  ARM_R = 'M426 618L486 578L673 650V960H500L426 720Z';
export const Boy: React.FC<{t: number; x: number; y: number; gh: number; feet?: [Foot, Foot]; lean?: number; drop?: number; armL?: number; armR?: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; bend?: number; shut?: number; lace?: number}> = ({
  t, x, y, gh, feet = [{x: 60, up: 0, a: 0}, {x: -60, up: 0, a: 0}], lean = 0, drop = 0, armL = 0, armR = 0, mood = 'calm', lx = 0.5, ly = 0, flip, bend = 1, shut, lace = 0,
}) => {
  const k = gh / 1480,
    G = 1480,
    // both feet have to reach the ground: the hips sink a little at the ends of a stride, as in a real walk
    need = Math.max(...feet.map((f, i) => G - f.up - soleDrop(f.a) - Math.sqrt(Math.max(0, 522 * 522 - (300 + f.x - (i ? 262 : 338)) ** 2)))),
    dip = Math.max(drop, Math.min(need - 850, 190)),
    hipY = 850 + dip;
  const leg = (f: Foot, hx: number, far: boolean) => {
    const ax = 300 + f.x,
      ay = G - f.up - soleDrop(f.a),
      dx = ax - hx,
      dy = ay - hipY,
      R = 262,
      d = Math.min(Math.hypot(dx, dy), 2 * R - 1),
      g = Math.atan2(dy, dx) - bend * Math.acos(d / (2 * R)),
      kx = hx + Math.cos(g) * R,
      ky = hipY + Math.sin(g) * R,
      // when the leg is too short to reach, the foot comes with it
      ex = hx + (dx / Math.hypot(dx, dy)) * d,
      ey = hipY + (dy / Math.hypot(dx, dy)) * d,
      sh = Math.atan2(ey - hipY, ex - hx),
      p = `M${hx} ${hipY}Q${kx} ${ky} ${mix(kx, ex, 0.12)} ${mix(ky, ey, 0.12)}L${ex} ${ey - 26}`;
    return (
      <g strokeLinecap="butt" strokeLinejoin="round" fill="none">
        <g transform={`translate(${ex} ${ey}) rotate(${f.a})`}>
          <Shoe lace={lace} w={7} />
        </g>
        <path d={p} stroke={INK} strokeWidth={136} />
        <path d={p} stroke={INK} strokeWidth={136} strokeLinecap="round" strokeDasharray="1 9999" />
        <path d={p} stroke={far ? '#1f519a' : '#2867b8'} strokeWidth={122} />
        <path d={p} stroke={far ? '#1a4482' : '#1d4c92'} strokeWidth={36} transform={`translate(${-42 * Math.sin(sh)} ${42 * Math.cos(sh)})`} />
        <g transform={`translate(${ex} ${ey - 26}) rotate(${(Math.atan2(ey - ky, ex - kx) * 180) / Math.PI - 90})`}>
          <path d="M-65 0H65" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <path d="M-61 -36Q0 -22 61 -36" stroke={INK} strokeWidth={5} />
        </g>
      </g>
    );
  };
  const id = 'b';
  const arm = (clip: string, px: number, py: number, a: number) => (
    <g transform={`rotate(${a} ${px} ${py})`}>
      <circle cx={px} cy={py - 6} r={34} fill={SKIN} stroke={INK} strokeWidth={6} />
      <g clipPath={`url(#${id}${clip})`}>
        <Pic id="step" x={0} y={0} w={663} />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k}) translate(-300 ${-G})`}>
      <defs>
        <clipPath id={id + 'T'}>
          <path d={TORSO} />
        </clipPath>
        <clipPath id={id + 'L'}>
          <path d={ARM_L} />
        </clipPath>
        <clipPath id={id + 'R'}>
          <path d={ARM_R} />
        </clipPath>
      </defs>
      {leg(feet[1], 262, true)}
      {leg(feet[0], 338, false)}
      <g transform={`rotate(${lean} 300 ${hipY})`}>
        <path d={`M186 ${785 + dip}H414L408 ${870 + dip}Q300 ${930 + dip} 190 ${870 + dip}Z`} fill="#2867b8" />
        <g transform={`translate(0 ${dip})`}>
          {arm('L', 146, 596, armL)}
          {arm('R', 448, 606, armR)}
          <g clipPath={`url(#${id}T)`}>
            <Kid t={t} id="step" x={331.5} y={1480} gh={1480} mood={mood} lx={lx} ly={ly} shut={shut} />
          </g>
        </g>
      </g>
    </g>
  );
};
/** the boy walking: d = how far the ground has gone under him, in screen pixels */
export const walkFeet = (d: number, gh: number): [Foot, Foot] => {
  const ph = d / ((STRIDE * gh) / 1480);
  return [stepFoot(ph), stepFoot(ph + 0.5)];
};
export const walkArms = (d: number, gh: number) => Math.sin((d / ((STRIDE * gh) / 1480)) * Math.PI * 2);

/* ---- FRICTION: small, sturdy, never thanked. About 215 tall at s = 1. Hands are given in its own units ---- */
export type Grip = 'open' | 'grip' | 'fist';
const Paw: React.FC<{x: number; y: number; a?: number; d: number; g?: Grip; s?: number}> = ({x, y, a = 0, d, g = 'open', s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${d * s} ${s})`} {...O} strokeWidth={5}>
    {g === 'fist' ? (
      <>
        <rect x={-24} y={-24} width={48} height={46} rx={19} fill="url(#qFric)" />
        <path d="M-8 -22V-4M6 -22V-4M-22 2H12" strokeWidth={4} fill="none" />
      </>
    ) : (
      <>
        {[-34, -8, 18].map((q, i) => (
          <g key={q} transform={`rotate(${q})`}>
            <rect x={-9} y={g === 'grip' ? -43 : -51} width={18} height={40} rx={9} fill="url(#qFric)" />
            <circle cy={g === 'grip' ? -34 : -41} r={6} fill="url(#qPad)" stroke="none" />
          </g>
        ))}
        <rect x={-9} y={-40} width={18} height={36} rx={9} fill="url(#qFric)" transform="rotate(64)" />
        <circle r={25} fill="url(#qFric)" />
        <circle r={14} fill="url(#qPad)" stroke="none" />
        {[[-5, -4], [5, -4], [0, 6]].map(([p, q], i) => (
          <circle key={i} cx={p} cy={q} r={3} fill="#ffd2c6" stroke="none" />
        ))}
      </>
    )}
  </g>
);
export const Suitcase: React.FC<{x: number; y: number; s?: number; a?: number; open?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={5}>
    <path d="M-18 0V-14Q-18 -22 -10 -22H10Q18 -22 18 -14V0" fill="none" strokeWidth={9} />
    <rect x={-58} y={0} width={116} height={78} rx={12} fill="url(#qCase)" />
    <path d="M-34 2V76M34 2V76" strokeWidth={11} stroke="#ffe8b0" />
    <path d="M-40 2V76M-28 2V76M28 2V76M40 2V76" strokeWidth={3} />
    <circle cx={-2} cy={30} r={15} fill="#7fd6f2" strokeWidth={3.5} />
    <path d="M-12 34l7 -9l6 6l4 -4l6 8" strokeWidth={3} fill="none" />
    <rect x={-16} y={52} width={30} height={13} rx={3} fill="#fff" strokeWidth={3} transform="rotate(-8 0 58)" />
  </g>
);
export const Fric: React.FC<{
  t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; lean?: number; go?: number; pace?: number;
  L?: P; R?: P; aL?: number; aR?: number; gL?: Grip; gR?: Grip; hat?: 'cap' | 'sun' | null; shades?: boolean; bag?: boolean; tan?: number; squash?: number; o?: number; ghost?: boolean; sweat?: boolean; shut?: number;
}> = ({t, x, y, s = 1, mood = 'calm', lx = 0.4, ly = 0, flip, lean = 0, go = 0, pace = 2, L = [-78, -70], R = [78, -70], aL = -150, aR = 150, gL = 'open', gR = 'open', hat = 'cap', shades, bag, tan = 0, squash = 0, o = 1, ghost, sweat, shut = 0}) => {
  if (o <= 0 || s <= 0) return null;
  const ph = t * pace * Math.PI * 2,
    bob = go ? Math.abs(Math.sin(ph)) * 7 * go : Math.abs(sn(t, 2.2)) * 2,
    q = 1 - squash;
  if (ghost)
    return (
      <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o} fill="#fff" fillOpacity={0.4} stroke={C.fric} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-t * 20} strokeLinecap="round">
        <path d="M-60 -40Q-70 -150 -46 -166Q0 -184 46 -166Q70 -150 60 -40Q0 -18 -60 -40Z" />
        <path d={`M-58 -104L${L[0]} ${L[1]}M58 -104L${R[0]} ${R[1]}M-30 -30V-4M30 -30V-4`} fill="none" />
        <circle cx={L[0]} cy={L[1]} r={24} />
        <circle cx={R[0]} cy={R[1]} r={24} />
      </g>
    );
  const armD = (d: number, h: P) => `M${d * 54} ${-104 - bob}Q${(d * 54 + h[0]) / 2 + d * 16} ${(-104 - bob + h[1]) / 2 + 20} ${h[0]} ${h[1]}`;
  const arm = (d: number, h: P) => (
    <g fill="none" strokeLinecap="round">
      <path d={armD(d, h)} stroke={INK} strokeWidth={33} />
      <path d={armD(d, h)} stroke="#fdb91f" strokeWidth={23} />
      <path d={armD(d, h)} stroke="#ffe27a" strokeWidth={7} transform="translate(-3 -5)" />
    </g>
  );
  const bR: P = bag ? [98, -96 - bob] : R;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      <ellipse cx={0} cy={2} rx={76} ry={10} fill="#33507d" opacity={0.28} />
      <g transform={`rotate(${lean}) scale(${1 + squash * 0.5} ${q})`}>
        {[-1, 1].map((d) => {
          const g = ph + (d > 0 ? Math.PI : 0),
            fx = d * 28 + Math.sin(g) * 24 * go,
            fy = -Math.max(0, Math.cos(g)) * 18 * go;
          return (
            <g key={d} {...O} strokeWidth={5}>
              <path d={`M${d * 26} -48L${fx} ${fy - 18}`} strokeWidth={34} />
              <path d={`M${d * 26} -48L${fx} ${fy - 18}`} strokeWidth={24} stroke="#f7a517" />
              <path d={`M${fx - 25} ${fy - 6}Q${fx - 27} ${fy - 34} ${fx} ${fy - 34}Q${fx + 38} ${fy - 30} ${fx + 38} ${fy - 6}Z`} fill="#2f6fd0" />
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={fx - 25 + i * 16} y={fy - 9} width={14} height={11} rx={4} fill="#fff" strokeWidth={3.5} />
              ))}
            </g>
          );
        })}
        {arm(-1, L)}
        {arm(1, bR)}
        {bag && <Suitcase x={bR[0]} y={bR[1] + 10} s={0.95} a={sn(t, 0.5) * 6 * go} />}
        <g transform={`translate(0 ${-bob})`}>
          {/* a body like a good thick rubber, with a rough edge that can hold on to anything */}
          <path
            d="M-60 -40Q-74 -46 -66 -58Q-78 -66 -67 -78Q-79 -86 -67 -98Q-78 -108 -65 -118Q-74 -130 -60 -138Q-62 -166 -36 -168Q0 -182 36 -168Q62 -166 60 -138Q74 -130 65 -118Q78 -108 67 -98Q79 -86 67 -78Q78 -66 66 -58Q74 -46 60 -40Q48 -24 34 -34Q24 -20 12 -32Q0 -20 -12 -32Q-24 -20 -34 -34Q-48 -24 -60 -40Z"
            fill="url(#qFric)" stroke={INK} strokeWidth={6} strokeLinejoin="round"
          />
          {tan > 0 && <path d="M-58 -130Q0 -150 58 -130L62 -100Q0 -84 -62 -100Z" fill="#ff7a4a" opacity={0.45 * tan} />}
          <ellipse cx={-34} cy={-146} rx={16} ry={8} fill="#fff" opacity=".75" transform="rotate(-24 -34 -146)" />
          <g transform="translate(6 -98)">
            <Face t={t} r={84} mood={mood} lx={lx} ly={ly} skin="#ffcb2e" ink={INK} seed={2} gap={0.27} shut={shut} />
            {mood !== 'shock' && mood !== 'laugh' && <path d="M-22 13Q-11 2 0 10Q11 2 22 13Q12 19 0 15Q-12 19 -22 13Z" fill={INK} opacity={0.9} />}
            {[-1, 1].map((d) => (
              <path key={d} d={`M${d * 23 - 14} ${-27 - (mood === 'shock' ? 8 : 0)}Q${d * 23} ${-37 - (mood === 'shock' ? 10 : 0)} ${d * 23 + 14} ${-27 - (mood === 'shock' ? 8 : 0)}`} transform={`rotate(${d * (mood === 'worry' ? 14 : mood === 'sly' ? -12 : 0)} ${d * 23} -28)`} stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none" />
            ))}
            {shades && (
              <g stroke={INK} strokeWidth={5}>
                <path d="M-50 -14H50" />
                <rect x={-44} y={-20} width={40} height={28} rx={12} fill="#2f6fd0" />
                <rect x={4} y={-20} width={40} height={28} rx={12} fill="#2f6fd0" />
                <path d="M-36 -12l10 -4M12 -12l10 -4" stroke="#d6ecff" strokeLinecap="round" />
              </g>
            )}
          </g>
          <g transform="translate(-38 -56) rotate(-6)">
            <rect x={-15} y={-12} width={30} height={22} rx={5} fill="#fff" stroke={INK} strokeWidth={3.5} />
            <g transform={flip ? 'scale(-1 1)' : undefined}>
              <Txt x={0} y={6} s={18} c="#2b62b4">F</Txt>
            </g>
          </g>
          {hat === 'cap' && (
            <g {...O} strokeWidth={5} transform="translate(2 -160) rotate(-5)">
              <path d="M-52 4Q-50 -42 0 -42Q50 -42 52 4Q0 -10 -52 4Z" fill="url(#qPants)" />
              <path d="M10 -6Q58 -14 86 6Q60 12 16 6Z" fill="#1d4c92" />
              <circle cy={-43} r={6} fill="#ffe14a" strokeWidth={4} />
            </g>
          )}
          {hat === 'sun' && (
            <g {...O} strokeWidth={5} transform="translate(0 -158) rotate(-7)">
              <ellipse rx={96} ry={18} fill="#ffe9b0" />
              <path d="M-46 -4Q-44 -54 0 -54Q44 -54 46 -4Q0 10 -46 -4Z" fill="#fff3cf" />
              <path d="M-46 -8Q0 8 46 -8L45 -20Q0 -6 -45 -20Z" fill="#ff705c" />
            </g>
          )}
          {sweat && [0, 1].map((i) => {
            const p = (t * 0.9 + i * 0.5) % 1;
            return <path key={i} d={`M${(i ? 1 : -1) * (62 + p * 34)} ${-160 - p * 20 + p * p * 50}q8 12 0 16q-8 -4 0 -16`} fill="#8fdcf5" stroke={INK} strokeWidth={3} opacity={1 - p} />;
          })}
        </g>
        <Paw x={L[0]} y={L[1]} a={aL} d={-1} g={gL} />
        <Paw x={bR[0]} y={bR[1]} a={bag ? 180 : aR} d={1} g={bag ? 'fist' : gR} />
      </g>
    </g>
  );
};

/* ---- forces: an arrow with weight. a = direction in degrees (0 right, 90 down, 180 left), p = how much has grown ---- */
export const Force: React.FC<{t: number; x: number; y: number; a: number; l?: number; c: string; p: number; w?: number; dash?: boolean; o?: number}> = ({t, x, y, a, l = 240, c, p, w = 44, dash, o = 1}) => {
  if (p <= 0.01) return null;
  const len = l * p * (1 + sn(t, 0.7) * 0.035),
    h = w * 1.15,
    b = Math.max(len - h * 1.25, 4),
    d = `M0 ${-w / 2}H${b}V${-h}L${b + h * 1.35} 0L${b} ${h}V${w / 2}H0Q${-w * 0.3} 0 0 ${-w / 2}Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round" opacity={o}>
      <path d={d} fill="none" stroke="#fff" strokeWidth={22} />
      <path d={d} fill={dash ? '#fff' : c} fillOpacity={dash ? 0.45 : 1} stroke={dash ? c : INK} strokeWidth={dash ? 9 : 7} strokeDasharray={dash ? '20 14' : undefined} strokeDashoffset={-t * 30} />
      {!dash && <path d={`M10 ${-w * 0.24}H${b - 4}`} stroke="#fff" strokeWidth={w * 0.15} strokeLinecap="round" opacity=".6" />}
    </g>
  );
};

/* ---- the clock that ties the morning together. h, m = the time ---- */
export const Clock: React.FC<{t: number; x: number; y: number; r?: number; h: number; m: number; mood?: Mood | null; bells?: boolean; ring?: number; a?: number}> = ({t, x, y, r = 80, h, m, mood = null, bells, ring = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + ring * Math.sin(t * 60) * 7}) scale(${r / 100})`} {...O} strokeWidth={7}>
    {bells && (
      <g>
        <path d="M-58 82l-20 34M58 82l20 34" strokeWidth={16} />
        {[-1, 1].map((d) => (
          <path key={d} d="M-38 0A38 38 0 0 1 38 0Z" fill="url(#qPad)" transform={`translate(${d * 62} -88) rotate(${d * 36})`} />
        ))}
        <path d="M0 -100V-128" strokeWidth={10} />
        <circle cx={ring * Math.sin(t * 60) * 26} cy={-130} r={12} fill="url(#qBrass)" />
      </g>
    )}
    <circle r={106} fill="url(#qPants)" />
    <circle r={86} fill="#fffdf6" strokeWidth={5} />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={i % 3 ? -2.5 : -5} y={-78} width={i % 3 ? 5 : 10} height={i % 3 ? 10 : 17} rx={2.5} fill={INK} stroke="none" transform={`rotate(${i * 30})`} />
    ))}
    {mood && (
      <g opacity={0.85}>
        <Face t={t} r={74} mood={mood} skin="#fffdf6" ink={INK} seed={7} gap={0.4} />
      </g>
    )}
    <path d="M0 0V-42" strokeWidth={13} transform={`rotate(${(h + m / 60) * 30})`} />
    <path d="M0 0V-64" strokeWidth={8} stroke="#ff5a4d" transform={`rotate(${m * 6})`} />
    <circle r={8} fill="#ffcb2e" strokeWidth={4} />
  </g>
);
/** a white card on a string that says what kind of day we are looking at */
export const Day: React.FC<{t: number; a: number; b?: number; x?: number; y?: number; today?: boolean}> = ({t, a, b = 1e9, x = 300, y = 0, today}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back);
  return (
    <g transform={`translate(${x} ${y - (1 - p) * 260}) rotate(${sn(t, 2.6) * 2.4 + (1 - p) * 8})`} {...O} strokeWidth={6}>
      <path d="M-70 -20V74M70 -20V74" strokeWidth={5} />
      <rect x={-190} y={70} width={380} height={108} rx={20} fill="#fff" />
      <path d="M-190 98V90A20 20 0 0 1 -170 70H170A20 20 0 0 1 190 90V98Z" fill={today ? '#ff705c' : '#ffcb2e'} />
      <Txt x={0} y={158} s={48} c={INK}>
        {today ? 'TODAY' : 'NORMAL DAY'}
      </Txt>
    </g>
  );
};
/** the bedroom door, close to the camera. open 0 to 1; x = its hinge side, right */
export const KNOB: P = [1392, 560];
export const RoomDoor: React.FC<{open?: number; children?: any; hall?: any}> = ({open = 0, children, hall}) => (
  <g {...O} strokeWidth={6}>
    <path d="M1260 -80H2080V1240H1260Z" fill="#fbf4ea" stroke="none" />
    <path d="M1260 -80V1200" stroke="#cfc3b4" strokeWidth={5} />
    <path d="M1300 -80V1060H1900V-80Z" fill="#fff" />
    <clipPath id="hall">
      <path d="M1303 -80V1057H1897V-80Z" />
    </clipPath>
    {open > 0.01 && (
      <g clipPath="url(#hall)">
        <Pic id="kitchen" x={860} y={-10} w={1880} />
        {hall}
      </g>
    )}
    <g transform={`translate(1900 0) scale(${1 - 0.72 * open} 1) skewY(${open * -5}) translate(-1900 0)`}>
      <path d="M1312 -80H1900V1052H1312Z" fill="url(#qDoor)" />
      {[[-30, 420], [640, 330]].map(([y, h]) => (
        <g key={y}>
          <rect x={1470} y={y} width={350} height={h} rx={12} fill="#eef3f9" strokeWidth={5} />
          <path d={`M1484 ${y + h - 12}V${y + 12}H1808`} stroke="#fff" strokeWidth={8} fill="none" />
        </g>
      ))}
      {children}
    </g>
    <path d="M1280 -80V1066M1920 -80V1066" stroke={INK} strokeWidth={34} />
    <path d="M1280 -80V1062M1920 -80V1062" stroke="#fff" strokeWidth={24} />
    <path d="M1180 1062H2100V1240H1180Z" fill="none" stroke="none" />
  </g>
);
export const Knob: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood}> = ({t, x, y, r = 40, mood = 'sly'}) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={r * 0.09}>
    <circle r={r * 1.32} fill="url(#qSteel)" />
    <circle r={r} fill="url(#qBrass)" />
    <ellipse cx={-r * 0.4} cy={-r * 0.55} rx={r * 0.26} ry={r * 0.13} fill="#fff" stroke="none" opacity=".85" transform={`rotate(-34 ${-r * 0.4} ${-r * 0.55})`} />
    <g transform={`translate(0 ${r * 0.05})`}>
      <Face t={t} r={r * 0.95} mood={mood} skin="#f4c552" ink={INK} seed={4} gap={0.36} />
    </g>
  </g>
);
/** a hand in the boy's colours. shape: 'claw' curls round something at 0,0 from below; 'pinch' holds something thin at 0,0 */
export const Hand: React.FC<{x: number; y: number; s?: number; a?: number; flip?: boolean; shape?: 'claw' | 'pinch' | 'flat'; arm?: number; band?: boolean}> = ({x, y, s = 1, a = 0, flip, shape = 'pinch', arm = 500, band}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} {...O} strokeWidth={6}>
    {shape === 'claw' && (
      <>
        <path d={`M-52 120L-60 ${120 + arm}H60L52 120Z`} fill={SKIN} />
        <path d={`M-46 126L-54 ${120 + arm}H-24L-20 126Z`} fill={SKIN2} stroke="none" opacity=".55" />
        {band && <rect x={-66} y={196} width={132} height={44} rx={12} fill="#ffe14a" />}
        {/* a thumb on one side of the round thing, fingers on the other */}
        {[INK, SKIN].map((c, i) => (
          <g key={c} stroke={c} fill="none" strokeWidth={i ? 38 : 50}>
            <path d="M-40 74Q-92 34 -78 -26" />
            <path d="M34 82Q104 44 88 -26" />
            <path d="M30 86Q78 44 66 -44" />
          </g>
        ))}
        <path d="M-66 88Q-52 58 0 66Q56 58 70 88Q74 136 38 142H-38Q-72 138 -66 88Z" fill={SKIN} />
        <path d="M-58 78Q0 50 60 76L52 104H-52Z" fill={SKIN} stroke="none" />
        <path d="M-52 118Q0 140 54 116" stroke={SKIN2} strokeWidth={12} fill="none" opacity=".5" />
        <path d="M-88 -20Q-80 -30 -70 -22M58 -36Q68 -46 76 -36" stroke="#f3cdaa" strokeWidth={7} fill="none" />
      </>
    )}
    {shape === 'pinch' && (
      <>
        <path d={`M-40 70L-150 ${70 + arm}H-20L36 86Z`} fill={SKIN} />
        <path d="M-56 66Q-74 10 -34 -8L-6 -16Q14 -18 12 0Q10 12 -12 14Q24 4 26 24Q26 40 0 40Q34 34 34 52Q32 68 4 68Q30 70 26 84Q14 100 -20 100Q-46 98 -56 66Z" fill={SKIN} />
        <path d="M-30 26Q-22 0 6 -34Q18 -44 26 -32Q30 -20 12 2Q0 22 -8 40" fill={SKIN} />
        <path d="M-48 70Q-30 92 6 88" stroke={SKIN2} strokeWidth={10} fill="none" opacity=".5" />
      </>
    )}
    {shape === 'flat' && (
      <>
        <path d={`M-34 40L-44 ${40 + arm}H44L34 40Z`} fill={SKIN} />
        {[-24, -8, 9, 25].map((q, i) => (
          <rect key={q} x={i * 22 - 44} y={-88 - (i === 1 || i === 2 ? 14 : 0)} width={22} height={96} rx={11} fill={SKIN} transform={`rotate(${q * 0.35} ${i * 22 - 33} 0)`} />
        ))}
        <rect x={30} y={-46} width={24} height={72} rx={12} fill={SKIN} transform="rotate(38 42 20)" />
        <path d="M-44 -8Q-48 48 -28 58H28Q48 40 44 -8Q0 -16 -44 -8Z" fill={SKIN} />
        <path d="M-36 -10H36" stroke={SKIN} strokeWidth={10} />
      </>
    )}
  </g>
);

/* ---- things ---- */
export const Crate: React.FC<{x: number; y: number; w?: number; h?: number; a?: number; text?: string}> = ({x, y, w = 420, h = 380, a = 0, text = 'BOOKS'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} {...O} strokeWidth={7}>
    <ellipse cy={3} rx={w * 0.55} ry={12} fill="#33507d" opacity=".28" stroke="none" />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill="url(#qCrate)" />
    {[1, 2, 3].map((i) => (
      <path key={i} d={`M${-w / 2 + 6} ${(-h * i) / 4}H${w / 2 - 6}`} stroke="#a86f35" strokeWidth={5} />
    ))}
    {[-1, 1].map((d) => (
      <g key={d}>
        <rect x={d * (w / 2 - 26) - 26} y={-h} width={52} height={h} rx={8} fill="#eab876" />
        {[0.1, 0.9].map((q) => (
          <circle key={q} cx={d * (w / 2 - 26)} cy={-h * q} r={6} fill="#8a5a2c" stroke="none" />
        ))}
      </g>
    ))}
    <path d={`M${-w / 2 + 8} ${-h + 10}H${w / 2 - 8}`} stroke="#fff2d6" strokeWidth={7} opacity=".8" />
    <rect x={-w * 0.29} y={-h * 0.64} width={w * 0.58} height={h * 0.28} rx={8} fill="#fffaf0" />
    <Txt x={0} y={-h * 0.5 + w * 0.045} s={w * 0.13} c={INK}>
      {text}
    </Txt>
  </g>
);
export const Pillow: React.FC<{x: number; y: number; s?: number; a?: number; sq?: number; t?: number; mood?: Mood | null}> = ({x, y, s = 1, a = 0, sq = 0, t = 0, mood = null}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.4)} ${s * (1 - sq)})`} {...O} strokeWidth={6}>
    <path d="M-124 -70Q-108 -82 -82 -70Q0 -92 82 -70Q108 -82 124 -70Q116 -40 120 0Q116 40 124 70Q108 82 82 70Q0 92 -82 70Q-108 82 -124 70Q-116 40 -120 0Q-116 -40 -124 -70Z" fill="url(#qPillow)" />
    <path d="M-104 -56Q0 -74 104 -56M-104 56Q0 74 104 56" stroke="#a9ccff" strokeWidth={5} fill="none" strokeDasharray="13 11" />
    <path d="M-70 -34Q-30 -52 20 -46" stroke="#fff" strokeWidth={10} fill="none" opacity=".5" />
    {mood && <Face t={t} r={104} mood={mood} skin="#4d86dd" ink={INK} seed={6} gap={0.3} />}
  </g>
);
export const Slipper: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={6}>
    <path d="M-96 18Q-100 38 -80 40H84Q106 36 98 18Z" fill="#ffcb2e" />
    <path d="M-92 20Q-60 6 -10 14Q0 -44 50 -40Q98 -30 98 20Z" fill="url(#qPad)" />
    <circle cx={52} cy={-10} r={20} fill="#fff" />
    <path d="M44 -14v6M58 -14v6M44 2q7 6 14 0" strokeWidth={4} fill="none" />
  </g>
);
export const Lemon: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={6}>
    <path d="M-86 2Q-72 -10 -62 -26Q-30 -58 8 -54Q48 -50 64 -18Q78 -10 86 2Q76 14 62 22Q40 56 0 54Q-44 52 -62 24Q-74 14 -86 2Z" fill="url(#qLemon)" />
    <path d="M-10 -54Q0 -96 46 -92Q40 -56 -10 -54Z" fill="#8fd07a" />
    <ellipse cx={-26} cy={-24} rx={16} ry={8} fill="#fff" stroke="none" opacity=".8" transform="rotate(-28 -26 -24)" />
  </g>
);
export const Brush: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: Mood; flap?: number}> = ({t, x, y, s = 1, a = 0, mood = 'calm'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={6}>
    <path d="M-150 -12Q-160 0 -150 14H40Q70 18 92 14H170Q186 12 186 0Q186 -14 170 -14H92Q66 -20 40 -12Z" fill="url(#qPillow)" />
    <path d="M-130 -4H30" stroke="#cfe3ff" strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={92 + i * 17} y={-50 + (i % 2) * 5} width={15} height={38} rx={5} fill={i % 2 ? '#7fd6f2' : '#fff'} strokeWidth={4} />
    ))}
    <g transform="translate(66 0)">
      <circle r={25} fill="#6fa5f2" strokeWidth={5} />
      <Face t={t} r={46} mood={mood} lx={0.9} skin="#6fa5f2" ink={INK} seed={8} gap={0.2} />
    </g>
  </g>
);
export const Paste: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={6}>
    <path d="M-120 -44L-132 -48V48L-120 44L70 26V-26Z" fill="url(#qWhite)" />
    <path d="M-60 -37L30 -29V29L-60 37Z" fill="#ff705c" />
    <rect x={70} y={-20} width={34} height={40} rx={7} fill="#2f6fd0" />
    <g transform="translate(-14 2)">
      <Face t={t} r={52} mood="shock" lx={0.9} skin="#ff705c" ink={INK} seed={9} gap={0.3} />
    </g>
  </g>
);
/** a snail in a racing helmet */
export const Racer: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={5}>
    <ellipse cy={3} rx={96} ry={8} fill="#33507d" opacity=".28" stroke="none" />
    <path d="M-104 0Q-86 -26 -40 -24H36Q54 -30 58 -62Q66 -92 92 -84Q112 -74 104 -44Q96 -8 66 0Z" fill="#ffd3a8" />
    <circle cx={-14} cy={-58} r={50} fill="url(#qPillow)" />
    <path d="M18 -52A32 32 0 1 1 -10 -88A24 24 0 1 1 -26 -48A14 14 0 0 1 -6 -52" fill="none" stroke="#fff" strokeWidth={8} />
    <path d="M52 -66Q54 -112 92 -108Q122 -102 114 -66Q84 -78 52 -66Z" fill="url(#qCase)" />
    <path d="M74 -108Q76 -92 72 -72" stroke="#fff" strokeWidth={8} fill="none" />
    {[78, 98].map((q) => (
      <g key={q}>
        <circle cx={q} cy={-58} r={9} fill="#fff" strokeWidth={3.5} />
        <circle cx={q + 3} cy={-58} r={4.4} fill={INK} stroke="none" />
      </g>
    ))}
    <path d="M78 -40Q92 -28 102 -42" fill="#7c2f33" strokeWidth={4} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${-124 - ((t * 260 + i * 34) % 70)} ${-20 - i * 30}h${-44 - i * 12}`} stroke="#fff" strokeWidth={7} opacity=".85" />
    ))}
  </g>
);
export const Plane: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood}> = ({t, x, y, s = 1, mood = 'calm'}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.1) * 8}) rotate(${sn(t, 3) * 1.6}) scale(${s})`} {...O} strokeWidth={6}>
    <path d="M-250 -96L-196 -20H-262L-292 -96Z" fill="url(#qPants)" />
    <path d="M-262 -8Q-240 -44 -120 -48H140Q236 -44 250 4Q236 44 120 48H-150Q-250 40 -262 -8Z" fill="url(#qWhite)" />
    <path d="M-256 6H248Q236 44 120 48H-150Q-240 42 -256 6Z" fill="#cfe0f2" stroke="none" />
    {[...Array(7)].map((_, i) => (
      <rect key={i} x={-150 + i * 40} y={-26} width={22} height={28} rx={9} fill="url(#qGlass)" strokeWidth={4} />
    ))}
    <path d="M20 14L-90 118H-40L110 18Z" fill="url(#qPants)" />
    <g transform="translate(186 -2)">
      <Face t={t} r={62} mood={mood} lx={mood === 'shock' ? 0 : 0.5} ly={mood === 'shock' ? -0.4 : 0} skin="#eef4fa" ink={INK} seed={1} gap={0.36} />
    </g>
  </g>
);

/* ---- the fridge magnet and the timetable it holds ---- */
const LESSONS = ['Maths', 'Science', 'English', 'Hindi', 'SPORTS'];
export const Magnet: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; ly?: number; flap?: number; a?: number; paper?: boolean}> = ({t, x, y, s = 1, mood = 'calm', ly = 0, flap = 0, a = 0, paper = true}) => {
  const f = (k: number) => flap * Math.sin(t * 17 - k * 1.1) * 13 * k;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={5}>
      {paper && (
        <g>
          <path d={`M-104 -6H104Q${112 + f(1)} 130 ${104 + f(1.6)} 272L${-104 + f(1.6)} 272Q${-112 + f(1)} 130 -104 -6Z`} fill="#fffdf6" />
          <path d={`M-104 -6H104L105 40H-105Z`} fill="#7fd6f2" />
          <Txt x={0} y={84} s={30} c="#2b62b4">TIMETABLE</Txt>
          {LESSONS.map((q, i) => (
            <g key={q} transform={`translate(${f(0.4 + i * 0.25)} ${116 + i * 33})`}>
              <rect x={-84} y={-20} width={20} height={20} rx={4} fill={['#ffcb2e', '#8fd07a', '#ff9e88', '#a9ccff', '#ff5a4d'][i]} strokeWidth={3} />
              <Txt x={-52} y={-2} s={25} c={INK} anchor="start">{q}</Txt>
            </g>
          ))}
        </g>
      )}
      <path d="M-62 -46A62 62 0 0 1 62 -46V26H26V-44A26 26 0 0 0 -26 -44V26H-62Z" fill="url(#qPad)" transform="translate(0 10)" />
      <path d="M-62 12H-26V36H-62ZM26 12H62V36H26Z" fill="url(#qSteel)" />
      <path d="M-48 -44A48 48 0 0 1 -8 -86" stroke="#fff" strokeWidth={8} fill="none" opacity=".6" transform="translate(0 6)" />
      <g transform="translate(0 -72)">
        {[-1, 1].map((d) => (
          <Eye key={d} x={d * 19} y={8} r={mood === 'shock' ? 16 : 13} ry={mood === 'shock' ? 20 : 15} ly={ly} lx={0.1} p={mood === 'shock' ? 0.34 : 0.55} skin="#ff705c" pc={INK} closed={blink(t, 3)} w="#fff" />
        ))}
        {mood === 'shock' ? <ellipse cy={40} rx={7} ry={10} fill={INK} stroke="none" /> : <path d={mood === 'worry' ? 'M-11 38q6 -7 11 0t11 0' : 'M-11 33Q0 44 11 33'} strokeWidth={5} fill="none" />}
      </g>
    </g>
  );
};

/* ---- the little hills of a surface. up = true for the floor; false for the sole of a foot, hanging down ---- */
export const Bump: React.FC<{t: number; x: number; y: number; r: number; sole?: boolean; mood?: Mood; lx?: number; hat?: number; seed?: number; tip?: number; plain?: boolean; pink?: boolean}> = ({t, x, y, r, sole, pink = sole, mood = 'calm', lx = 0, hat = 0, seed = 0, tip = 0, plain}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.4, rnd(seed)) * r * 0.015})`}>
    <path d={sole ? `M${-r * 1.02} ${-r}C${-r * 0.9} ${r * 0.1} ${-r * 0.6} ${r * 0.3} 0 ${r * 0.3}C${r * 0.6} ${r * 0.3} ${r * 0.9} ${r * 0.1} ${r * 1.02} ${-r}Z` : `M${-r * 1.02} ${r}C${-r * 0.9} ${-r * 0.1} ${-r * 0.6} ${-r * 0.3} 0 ${-r * 0.3}C${r * 0.6} ${-r * 0.3} ${r * 0.9} ${-r * 0.1} ${r * 1.02} ${r}Z`} fill={pink ? 'url(#qSole)' : 'url(#qAqua)'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={-r * 0.36} cy={sole ? -r * 0.5 : r * 0.02} rx={r * 0.16} ry={r * 0.08} fill="#fff" opacity=".8" transform={`rotate(-30 ${-r * 0.36} ${sole ? -r * 0.5 : r * 0.02})`} />
    {!plain && (
      <g transform={`translate(0 ${sole ? -r * 0.2 : r * 0.24})`}>
        <Face t={t} r={r * 0.72} mood={mood} lx={lx} skin={pink ? '#ffab97' : '#b6e9e2'} ink={INK} seed={seed} gap={0.32} />
      </g>
    )}
    {hat > 0 && (
      <g transform={`translate(${tip * r * 0.24} ${(sole ? -r * 0.62 : -r * 0.3) - tip * r * 0.22}) rotate(${tip * 24}) scale(${(hat * r) / 100})`} {...O} strokeWidth={5}>
        <ellipse rx={52} ry={10} fill={pink ? '#2f6fd0' : '#ff705c'} />
        <path d="M-32 -2V-46Q0 -56 32 -46V-2Z" fill={pink ? '#2f6fd0' : '#ff705c'} />
        <path d="M-32 -12H32" stroke="#fff" strokeWidth={9} />
      </g>
    )}
  </g>
);

/* ---- the bicycle. x,y = the ground under its middle; turn = how far it has rolled ---- */
export const Bike: React.FC<{t: number; x: number; y: number; s?: number; d: number; front?: boolean}> = ({x, y, s = 1, d, front}) => {
  const R = 175,
    wheel = (cx: number) => (
      <g transform={`translate(${cx} ${-R}) rotate(${((d / s / R) * 180) / Math.PI})`} {...O}>
        <circle r={R - 9} fill="#ffffff" fillOpacity=".12" strokeWidth={26} />
        <circle r={R - 9} fill="none" stroke="#46546e" strokeWidth={14} />
        <circle r={R - 24} fill="none" stroke="#e8eff5" strokeWidth={6} />
        {[...Array(10)].map((_, i) => (
          <path key={i} d={`M0 0V${-R + 24}`} stroke="#9fb1c4" strokeWidth={4} transform={`rotate(${i * 36})`} />
        ))}
        <rect x={-13} y={-R + 44} width={26} height={44} rx={9} fill="#ff705c" strokeWidth={4} />
        <circle r={17} fill="url(#qSteel)" strokeWidth={5} />
      </g>
    ),
    tube = (a: P, b: P, w = 20, c = '#2fb5a8') => (
      <g strokeLinecap="round">
        <path d={`M${a}L${b}`} stroke={INK} strokeWidth={w + 11} />
        <path d={`M${a}L${b}`} stroke={c} strokeWidth={w} />
        <path d={`M${a}L${b}`} stroke="#fff" strokeWidth={w * 0.22} opacity=".6" transform="translate(-3 -4)" />
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {front ? (
        <g>
          {tube([232, -520], [176, -548], 15, '#c6d4e0')}
        </g>
      ) : (
        <g>
          <ellipse cy={4} rx={430} ry={14} fill="#33507d" opacity=".25" />
          {wheel(-250)}
          {wheel(270)}
          {tube([-250, -R], [-10, -R], 16)}
          {tube([-250, -R], [-90, -420], 14)}
          {tube([-10, -R], [-100, -470], 22, '#c6d4e0')}
          {tube([-10, -R], [204, -390], 22)}
          {tube([-84, -400], [212, -410], 22)}
          {tube([270, -R], [212, -520], 18, '#c6d4e0')}
          {tube([212, -520], [176, -548], 15, '#c6d4e0')}
          <circle cx={-10} cy={-R} r={44} fill="url(#qSteel)" {...O} strokeWidth={6} />
          <path d="M-160 -470Q-100 -506 -40 -478Q-60 -452 -110 -452Q-150 -452 -160 -470Z" fill="#46546e" {...O} strokeWidth={6} />
          <path d="M-8 -172L44 -128" {...O} strokeWidth={16} />
          <rect x={16} y={-134} width={64} height={16} rx={6} fill="#46546e" {...O} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/* ---- the school bus. x,y = the ground under its middle; d = how far it has rolled. About 1000 long at s = 1 ---- */
export const Bus: React.FC<{t: number; x: number; y: number; s?: number; d: number; cut?: number; stomp?: number; brake?: number; mood?: Mood; wave?: number; lx?: number; bob?: number}> = ({t, x, y, s = 1, d, cut = 0, stomp = 0, brake = 0, mood = 'calm', wave = 0, lx = 0.8, bob = 0}) => {
  const R = 62;
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} ${-R})`} {...O}>
      <circle r={R} fill="#46546e" strokeWidth={8} />
      <g transform={`rotate(${((d / s / R) * 180) / Math.PI})`}>
        <circle r={36} fill="url(#qSteel)" strokeWidth={6} />
        {[0, 72, 144, 216, 288].map((g) => (
          <circle key={g} cy={-22} r={6} fill="#46546e" stroke="none" transform={`rotate(${g})`} />
        ))}
        <path d="M0 -34V-8" stroke="#ff5a4d" strokeWidth={9} />
        <circle r={9} fill="#ffcb2e" strokeWidth={4} />
      </g>
    </g>
  );
  const driver = (
    <g {...O} strokeWidth={6}>
      {/* seat, leg, pedal */}
      <path d="M262 -150V-262Q262 -278 280 -276Q296 -274 296 -256V-160H356V-128H262Z" fill="#2f6fd0" />
      <g opacity={cl(cut * 2)}>
        <path d={`M446 ${-108 + stomp * 12}L468 ${-78 + stomp * 12}`} strokeWidth={13} />
        <rect x={432} y={-122} width={18} height={46} rx={6} fill="#ff5a4d" transform={`translate(${stomp * 8} ${stomp * 12}) rotate(-28 441 -99)`} />
        <path d={`M318 -164Q396 -186 398 -150L${416 + stomp * 8} ${-104 + stomp * 12}`} strokeWidth={50} fill="none" />
        <path d={`M318 -164Q396 -186 398 -150L${416 + stomp * 8} ${-104 + stomp * 12}`} strokeWidth={38} stroke="#6d7f9c" fill="none" />
        <path d={`M400 ${-100 + stomp * 12}l6 -26l28 8l14 20l-14 14z`} transform={`translate(${stomp * 8} 0) rotate(-18 416 -96)`} fill="#7a4a2c" />
      </g>
      <path d="M284 -160Q276 -262 322 -264Q366 -262 364 -160Z" fill="#dff1ff" />
      <path d="M322 -262l10 20l-10 26l-8 -26z" fill="#2f6fd0" strokeWidth={4} />
      <g transform={`translate(330 -306) rotate(${sn(t, 1.7) * 3})`}>
        <circle cx={-32} cy={2} r={10} fill={SKIN2} strokeWidth={5} />
        <circle r={40} fill="#c98855" />
        <g transform="translate(8 0)">
          <Face t={t} r={52} mood={mood} lx={lx} skin="#c98855" ink={INK} seed={5} gap={0.3} />
          <path d="M-16 11Q-8 3 0 9Q8 3 16 11Q8 16 0 13Q-8 16 -16 11Z" fill="#5b4636" strokeWidth={2} />
        </g>
        <path d="M-42 -14Q-42 -50 0 -50Q42 -50 42 -14Q0 -28 -42 -14Z" fill="#2b62b4" />
        <path d="M16 -24Q54 -28 64 -10Q42 -6 18 -14Z" fill="#1d4c92" strokeWidth={5} />
      </g>
      {wave > 0 ? (
        <g transform={`rotate(${-16 * wave + sn(t, 0.55) * 14 * wave} 350 -232)`}>
          <path d="M346 -232L386 -274L392 -330" strokeWidth={32} fill="none" />
          <path d="M346 -232L386 -274" strokeWidth={21} stroke="#dff1ff" fill="none" />
          <path d="M386 -274L392 -330" strokeWidth={20} stroke="#c98855" fill="none" />
          <g transform="translate(393 -344) scale(.46)">
            {[-30, -10, 10, 30].map((q) => (
              <rect key={q} x={-10} y={-68} width={20} height={56} rx={10} fill="#c98855" transform={`rotate(${q})`} strokeWidth={9} />
            ))}
            <circle r={31} fill="#c98855" strokeWidth={11} />
          </g>
        </g>
      ) : (
        <g>
          <path d="M340 -226Q372 -196 404 -214" strokeWidth={30} fill="none" />
          <path d="M340 -226Q372 -196 404 -214" strokeWidth={19} stroke="#dff1ff" fill="none" />
          <circle cx={407} cy={-216} r={14} fill="#c98855" strokeWidth={5} />
        </g>
      )}
      <path d="M396 -252L424 -186M412 -220L446 -160" strokeWidth={11} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={4} rx={530} ry={16} fill="#33507d" opacity=".28" />
      <g transform={`translate(0 ${bob})`}>
        <g {...O} strokeWidth={7}>
          <path d="M-486 -60V-390Q-486 -424 -452 -424H400Q444 -424 456 -386L486 -226Q500 -214 500 -190V-60Z" fill="url(#qBus)" />
          <path d="M-482 -160H498V-128H-482Z" fill="#2b62b4" strokeWidth={5} />
          <path d="M-482 -62H500V-88H-482Z" fill="#46546e" strokeWidth={5} />
          <path d="M-470 -404H396" stroke="#fff3bf" strokeWidth={12} opacity=".9" />
          {[...Array(5)].map((_, i) => (
            <g key={i}>
              <rect x={-452 + i * 118} y={-378} width={102} height={126} rx={16} fill="url(#qGlass)" />
              <path d={`M${-436 + i * 118} ${-280}l46 -84M${-410 + i * 118} -276l30 -54`} stroke="#fff" strokeWidth={8} opacity=".8" />
            </g>
          ))}
          <Txt x={-160} y={-184} s={52} c={INK}>SCHOOL BUS</Txt>
          <rect x={148} y={-378} width={86} height={286} rx={12} fill="#ffdf66" />
          <rect x={160} y={-364} width={62} height={176} rx={10} fill="url(#qGlass)" />
          {/* the driver's window; cut = 1 opens up the side so that the pedal can be seen */}
          <path d="M254 -378H398Q418 -378 424 -360L448 -238H254Z" fill="url(#qGlass)" />
          {cut > 0 && <path d="M252 -378H404L432 -330L470 -210V-94H252Z" fill="#fff6dc" opacity={cut} />}
        </g>
        <clipPath id="drv">
          <path d={cut > 0.5 ? 'M200 -480H520V-90H200Z' : 'M257 -500H480V-300L446 -240H257Z'} />
        </clipPath>
        <g clipPath="url(#drv)">{driver}</g>
        <g {...O} strokeWidth={7}>
          <path d={cut > 0 ? 'M252 -378H404Q418 -378 424 -360L470 -210V-92H252Z' : 'M254 -378H398Q418 -378 424 -360L448 -238H254Z'} fill="none" />
          <ellipse cx={486} cy={-118} rx={16} ry={24} fill="#fffbe0" />
          <rect x={-498} y={-128} width={22} height={44} rx={8} fill={brake ? '#ff4030' : '#d9877f'} />
          <rect x={448} y={-78} width={70} height={24} rx={11} fill="url(#qSteel)" />
          <rect x={-508} y={-78} width={60} height={24} rx={11} fill="url(#qSteel)" />
          <path d="M-60 -424V-444H60V-424" fill="#ffca1f" />
        </g>
        {brake > 0 && <circle cx={-494} cy={-106} r={64} fill="#ff6a50" opacity={0.3 * brake} />}
      </g>
      {wheel(-300)}
      {wheel(320)}
    </g>
  );
};
/** the bus stop sign, which has seen a lot. look -1 to 1 turns its head */
export const StopSign: React.FC<{t: number; x: number; y: number; s?: number; look?: number; mood?: Mood; text?: string}> = ({t, x, y, s = 1, look = 0, mood = 'calm', text = 'BUS STOP'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={6}>
    <ellipse cy={3} rx={54} ry={9} fill="#33507d" opacity=".28" stroke="none" />
    <rect x={-9} y={-330} width={18} height={330} rx={7} fill="url(#qSteel)" />
    <rect x={-44} y={-14} width={88} height={16} rx={8} fill="url(#qSteel)" />
    <g transform={`translate(0 -400) scale(${1 - Math.abs(look) * 0.12} 1) rotate(${look * 5})`}>
      <rect x={-96} y={-92} width={192} height={184} rx={34} fill="url(#qPillow)" />
      <rect x={-82} y={-78} width={164} height={156} rx={24} fill="none" stroke="#fff" strokeWidth={5} />
      <g transform={`translate(${look * 22} -14)`}>
        <Face t={t} r={96} mood={mood} lx={look} skin="#4d86dd" ink="#fff" seed={11} gap={0.32} />
      </g>
      <Txt x={0} y={64} s={27}>{text}</Txt>
    </g>
  </g>
);
export const StopRed: React.FC<{t: number; x: number; y: number; s?: number; look?: number; mood?: Mood}> = ({t, x, y, s = 1, look = 0, mood = 'shock'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={6}>
    <rect x={-9} y={-330} width={18} height={330} rx={7} fill="url(#qSteel)" />
    <g transform={`translate(0 -390) rotate(${look * 8})`}>
      <path d="M-45 -108H45L108 -45V45L45 108H-45L-108 45V-45Z" fill="url(#qCase)" />
      <path d="M-39 -94H39L94 -39V39L39 94H-39L-94 39V-39Z" fill="none" stroke="#fff" strokeWidth={6} />
      <Txt x={0} y={64} s={48}>STOP</Txt>
      <g transform={`translate(${look * 16} -24)`}>
        <Face t={t} r={80} mood={mood} lx={look} skin="#f0705f" ink="#fff" seed={12} gap={0.32} />
      </g>
    </g>
  </g>
);

/* ---- outside ---- */
const mod = (a: number, m: number) => ((a % m) + m) % m;
/** a dead level pavement and road across the bottom of the screen. x = how far they have gone by */
export const Road: React.FC<{x: number; top?: number; kerb?: number; road?: number}> = ({x, top = 872, kerb = 930, road = 938}) => (
  <g>
    <rect x={-300} y={top} width={2600} height={kerb - top} fill="url(#qPave)" />
    <path d={`M-300 ${top}H2300`} stroke={INK} strokeWidth={4} opacity=".55" />
    {[...Array(10)].map((_, i) => (
      <path key={i} d={`M${mod(i * 260 - x, 2600) - 330} ${top + 3}l-24 ${kerb - top - 4}`} stroke="#b9a98f" strokeWidth={4} />
    ))}
    <rect x={-300} y={kerb} width={2600} height={16} fill="#fff" stroke={INK} strokeWidth={4} />
    <rect x={-300} y={road + 8} width={2600} height={400} fill="url(#qRoad)" />
    <path d={`M-300 ${road + 8}H2300`} stroke={INK} strokeWidth={4} opacity=".6" />
    {[...Array(7)].map((_, i) => (
      <rect key={i} x={mod(i * 400 - x * 1.12, 2800) - 500} y={road + 116} width={210} height={14} rx={7} fill="#fff" opacity=".95" />
    ))}
  </g>
);
export const Hedge: React.FC<{t: number; x: number; y: number; w?: number; h?: number; dent?: number; seed?: number}> = ({t, x, y, w = 420, h = 230, dent = 0, seed = 0}) => {
  const n = Math.round(w / 64);
  let d = `M${-w / 2} 0`;
  for (let i = 0; i <= n; i++) {
    const q = i / n,
      X = -w / 2 + q * w,
      Y = -h * (0.72 + 0.28 * Math.sin(q * Math.PI)) - rnd(i + seed) * 16;
    d += i ? `Q${X - w / n / 2} ${Y - 52} ${X} ${Y}` : `Q${X - 40} ${-h * 0.4} ${X} ${Y}`;
  }
  return (
    <g transform={`translate(${x} ${y}) skewX(${dent * 5 + sn(t, 3.3, seed) * 0.6})`} {...O} strokeWidth={6}>
      <path d={d + `Q${w / 2 + 40} ${-h * 0.4} ${w / 2} 0Z`} fill="url(#qHedge)" />
      {[...Array(Math.round(w / 24))].map((_, i) => {
        const X = (rnd(i * 3 + seed) - 0.5) * w * 0.9,
          Y = -rnd(i * 7 + seed) * h * 0.74 - 14;
        return i % 4 ? (
          <path key={i} d={`M${X - 13} ${Y}q13 -13 26 0`} stroke="#4c9450" strokeWidth={5} fill="none" />
        ) : (
          <g key={i}>
            <circle cx={X} cy={Y} r={11} fill={i % 8 ? '#fff' : '#ff9eb0'} strokeWidth={3} />
            <circle cx={X} cy={Y} r={4} fill="#ffcb2e" stroke="none" />
          </g>
        );
      })}
    </g>
  );
};
/** white lines of wind. a = tilt of the direction */
export const Wind: React.FC<{t: number; n?: number; o?: number; a?: number; y0?: number; y1?: number; v?: number; c?: string}> = ({t, n = 16, o = 1, a = 0, y0 = 100, y1 = 980, v = 1, c = '#fff'}) =>
  o <= 0 ? null : (
    <g opacity={o} transform={`rotate(${a} 960 540)`}>
      {[...Array(n)].map((_, i) => {
        const q = (t * v * (1.2 + rnd(i) * 0.8) + rnd(i * 3)) % 1;
        return <rect key={i} x={2200 - q * 2900} y={mix(y0, y1, rnd(i * 7))} width={190 + 260 * rnd(i * 2)} height={6 + 5 * rnd(i * 4)} rx={5} fill={c} opacity={0.75 * Math.sin(q * Math.PI)} />;
      })}
    </g>
  );
/** a burst of short lines round a point: something has just happened here */
export const Clack: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; n?: number}> = ({t, a, x, y, r = 120, c = '#fff', n = 10}) => {
  const p = (t - a) / 0.45;
  if (p < 0 || p > 1) return null;
  const e = eo(p);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round">
      {[...Array(n)].map((_, i) => {
        const l = r * (0.32 + 0.2 * (i % 2)) * (1 - p),
          y1 = -r * (0.5 + 0.6 * e);
        return (
          <g key={i} transform={`rotate(${(i * 360) / n + 9})`}>
            <path d={`M0 ${y1}V${y1 - l}`} stroke={INK} strokeWidth={r * 0.13 * (1 - p) + 5} />
            <path d={`M0 ${y1}V${y1 - l}`} stroke={c} strokeWidth={r * 0.13 * (1 - p)} />
          </g>
        );
      })}
    </g>
  );
};
/** a round window with a white rim, on top of a picture */
export const Lens: React.FC<{id: string; x: number; y: number; r: number; handle?: boolean; children: any}> = ({id, x, y, r, handle, children}) =>
  r <= 1 ? null : (
    <g>
      {handle && (
        <g transform={`translate(${x} ${y}) rotate(42)`} {...O} strokeWidth={6}>
          <rect x={r} y={-r * 0.09} width={r * 0.85} height={r * 0.18} rx={r * 0.08} fill="url(#qPad)" />
        </g>
      )}
      <clipPath id={id}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
      <circle cx={x} cy={y} r={r + 16} fill="#fff" stroke={INK} strokeWidth={6} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={5} />
      <path d={`M${x - r * 0.78} ${y - r * 0.32}A${r * 0.84} ${r * 0.84} 0 0 1 ${x - r * 0.2} ${y - r * 0.82}`} stroke="#fff" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" opacity=".8" />
    </g>
  );
