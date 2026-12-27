// The cast and props of this film. The boy and the places are painted (pictures.json); every animal, thread and prop is drawn here so it can act.
import React from 'react';
import {Eye, Glow, Pic, Pop, Txt, back, blink, cl, eio, eo, hOf, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const NAVY = '#1d2b4f',
  PINK = '#f2719f',
  GOLDY = '#ffcf3f';
const OG = '#1f4527', // outlines: deep versions of each animal's own colour
  OH = '#4a4a12',
  OS = '#3c2a6b',
  OE = '#4b2a1c',
  OP = '#8c2b56';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** up at a, down at b, both quick */
export const during = (t: number, a: number, b: number, i = 0.25, o = 0.25) => pr(t, a, a + i) * (1 - pr(t, b - o, b));
/** a croak: the throat fills fast and empties slowly. `at` = when each one starts */
export const croak = (t: number, at: number[], d = 0.62) => at.reduce((m, a) => (t < a || t > a + d ? m : Math.max(m, Math.sin(Math.PI * Math.pow((t - a) / d, 0.6)))), 0);

/* ---- the boy ---- */
const kid = {skin: '#f6a681', brow: '#17130f', size: 1.32};
const PEOPLE = {
  sleep: {face: [226, 206, 40], ...kid, tilt: -76},
  grumpy: {face: [380, 214, 41], ...kid},
  wish: {face: [232, 206, 40], ...kid, tilt: -3},
  swat: {face: [406, 214, 42], ...kid},
  listen: {face: [424, 214, 42], ...kid},
  walk: {face: [450, 206, 40], ...kid},
  shock: {face: [304, 226, 42], ...kid},
  happy: {face: [236, 186, 38], ...kid, tilt: -56},
} satisfies Record<string, Person>;
type Pose = keyof typeof PEOPLE;
const made = makePeople(PEOPLE as Record<Pose, Person>, 'shock');
export const at = made.at;
export const Boy: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; shut?: number; flip?: boolean}> = (p) => {
  if (p.id !== 'walk') return <made.Kid {...p} />;
  // seen from the side: one eye, one brow, half a mouth
  const {t, x, y, gh, mood = 'calm', lx = 0.4, ly = 0, a = 0, flip} = p,
    W = 750,
    H = hOf('walk', W),
    k = gh / 1299,
    sh = mood === 'shock',
    joy = mood === 'laugh' || mood === 'happy';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(${-W / 2} ${-H})`}>
      <Pic id="walk" x={0} y={0} w={W} />
      <Eye x={450} y={206} r={sh ? 24 : 20} ry={sh ? 31 : 26} lx={lx} ly={ly} p={sh ? 0.4 : 0.6} skin={kid.skin} closed={joy ? 1 : blink(t, 0.5)} happy={joy} brow={[sh ? 0.75 : 0.5, mood === 'worry' ? 16 : 4, 0]} bc={kid.brow} line={kid.brow} pc={kid.brow} w="#fff" />
      <ellipse cx={418} cy={250} rx={15} ry={9} fill="#f0584a" opacity=".35" />
      {sh ? (
        <ellipse cx={474} cy={278} rx={11} ry={15} fill="#6b2230" />
      ) : (
        <path d={mood === 'worry' ? 'M448 284Q466 268 488 276' : 'M444 268Q462 292 488 274'} stroke="#7c2f33" strokeWidth={7} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

/** where a point pinned to a painting lands on the screen (the same sum Place does) */
export const pin = (v: View, d: number, x: number, y: number): P => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return [960 + (x - 960 - cl((v.cx - 960) * d, -X, X)) * z, 540 + (y - 540 - cl((v.cy - 540) * d, -Y, Y)) * z];
};

/** colours that shade the round things; put one <Paint/> in every scene */
const Ra: React.FC<{id: string; c: string[]; cx?: number; cy?: number; r?: number}> = ({id, c, cx = 0.38, cy = 0.26, r = 0.9}) => (
  <radialGradient id={id} cx={cx} cy={cy} r={r}>
    {c.map((q, i) => (
      <stop key={i} offset={i / (c.length - 1)} stopColor={q} />
    ))}
  </radialGradient>
);
const Li: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" y1="0" x2={h ? '1' : '0'} y2={h ? '0' : '1'}>
    {c.map((q, i) => (
      <stop key={i} offset={i / (c.length - 1)} stopColor={q} />
    ))}
  </linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <Ra id="cFrog" c={['#d3f584', '#8fd94f', '#4aa83a']} />
    <Ra id="cFrogB" c={['#b2ea68', '#6fc543', '#3a8f33']} />
    <Ra id="cBelly" c={['#fffbe0', '#fdeeb0', '#eed27c']} />
    <Ra id="cSac" c={['#ffffff', '#ffe9a6', '#ffc1b0']} cx={0.36} cy={0.26} r={0.95} />
    <Ra id="cPetal" c={['#ffe3ec', '#ff9fbf', '#ee5f93']} cy={0.9} />
    <Ra id="cHop" c={['#fbf7a0', '#d8dc4a', '#97a823']} />
    <Ra id="cHop2" c={['#e8ee78', '#a9bb2e', '#6f8218']} />
    <Ra id="cMoth" c={['#ffffff', '#f3e2ff', '#cdb0ec']} />
    <Ra id="cMoth2" c={['#fff7ec', '#ffdcc0', '#f2ac8c']} />
    <Ra id="cSnake" c={['#d9c8ff', '#a78ce8', '#7558c2']} />
    <Li id="cSnakeV" c={['#c9b4fb', '#9c80e2', '#7253c0']} />
    <Ra id="cEagle" c={['#d99a63', '#a8683c', '#6f3f22']} />
    <Li id="cWing" c={['#b87545', '#8a5230', '#5c331c']} />
    <Ra id="cCrest" c={['#fffaf0', '#fbe2b0', '#dba862']} />
    <Li id="cBlade" c={['#d6f27e', '#86cf4a', '#3f9a3c']} />
    <Li id="cBlade2" c={['#b6e567', '#62b53f', '#2f7f36']} />
    <Li id="cStub" c={['#f3e6a0', '#d5c46a', '#a99a4a']} />
    <Ra id="cPlate" c={['#ffffff', '#f4f8ff', '#cfdcf0']} />
    <Li id="cWood" c={['#ffd9a6', '#e0a066', '#b27340']} />
    <Ra id="cGold" c={['#fffbd0', '#ffd84a', '#f0a020']} />
    <Ra id="cSky" c={['#e2f6ff', '#9ad8f5', '#4f9fd6']} />
    <Ra id="cPeach" c={['#fff0e0', '#ffc9a0', '#ee9468']} />
    <Ra id="cPink" c={['#ffe0ec', '#ff9bbd', '#e8588d']} />
    <Ra id="cMouse" c={['#ffffff', '#dfe3ee', '#a9b1c8']} />
    <Ra id="cRab" c={['#fffaf2', '#f6dcc2', '#dcae88']} />
    <Ra id="cBird" c={['#c4ecff', '#5cb8ee', '#2a78c4']} />
    <Ra id="cLeaf" c={['#fff0a0', '#ffc64a', '#e88a2a']} />
    <Ra id="cLily" c={['#c9ec86', '#8cc65a', '#4e9450']} cy={0.4} r={0.75} />
    <Li id="cSteel" c={['#ffffff', '#d4dfec', '#93a5bf']} />
    <Li id="cTruck" c={['#ffb3c9', '#f2719f', '#cf4d7e']} />
    <Li id="cBlue" c={['#a6dcfa', '#5cb0e6', '#3079b8']} />
  </defs>
);
export const Shade: React.FC<{x?: number; y?: number; r: number; o?: number}> = ({x = 0, y = 0, r, o = 0.22}) => <ellipse cx={x} cy={y} rx={r} ry={r * 0.16} fill="#2b3a6b" opacity={o} />;

/* two round eyes that can look, blink, laugh and worry; used by all the animals */
export type Feel = 'calm' | 'joy' | 'wow' | 'sly' | 'sad' | 'shut';
const Eyes: React.FC<{t: number; gap: number; y: number; r: number; feel: Feel; lx?: number; ly?: number; ink: string; lid: string; iris?: string; seed?: number}> = ({t, gap, y, r, feel, lx = 0, ly = 0, ink, lid, iris, seed = 0}) => {
  const closed = feel === 'joy' || feel === 'shut' || blink(t, seed) > 0.6,
    k = feel === 'wow' ? 1.16 : 1,
    up = feel === 'joy';
  return (
    <g>
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * gap} ${y}) scale(${r / 20})`}>
          {closed ? (
            <path d={up ? 'M-15 6Q0 -17 15 6' : 'M-15 -3Q0 12 15 -3'} stroke={ink} strokeWidth={6.5} fill="none" strokeLinecap="round" />
          ) : (
            <>
              <circle r={20 * k} fill="#fff" stroke={ink} strokeWidth={3.6} />
              <circle cx={lx * 6} cy={ly * 6} r={(iris ? 13.5 : 11.5) / (feel === 'wow' ? 1.35 : 1)} fill={iris || ink} />
              <circle cx={lx * 6.6} cy={ly * 6.6} r={8.6 / (feel === 'wow' ? 1.3 : 1)} fill={ink} />
              <circle cx={lx * 6 + 4.5} cy={ly * 6 - 5.5} r={4} fill="#fff" />
              {(feel === 'sly' || feel === 'sad') && <path d={feel === 'sly' ? `M-22 ${-7}L22 ${-7}Q20 -23 0 -23Q-20 -23 -22 -7Z` : `M-22 ${d < 0 ? 1 : -15}L22 ${d < 0 ? -15 : 1}Q20 -25 0 -25Q-20 -25 -22 ${d < 0 ? 1 : -15}Z`} fill={lid} stroke={ink} strokeWidth={3} strokeLinejoin="round" />}
            </>
          )}
        </g>
      ))}
    </g>
  );
};

/* ---- the star: one small, very loud frog. Origin: the ground between its feet. About 220 wide, 250 tall ---- */
const PETALS: [number, number][] = [[-42, 0.86], [42, 0.86], [-22, 1], [22, 1], [0, 1.08]];
export const LotusHat: React.FC<{x?: number; y?: number; a?: number; s?: number; dots?: boolean}> = ({x = 0, y = 0, a = 0, s = 1, dots}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={dots ? '#fff' : OP} strokeWidth={dots ? 4 : 3.4} strokeLinejoin="round" strokeDasharray={dots ? '7 7' : undefined}>
    {PETALS.map(([g, k], i) => (
      <path key={i} d="M0 4Q-17 -16 0 -46Q17 -16 0 4Z" fill={dots ? 'none' : 'url(#cPetal)'} transform={`rotate(${g}) scale(${k})`} />
    ))}
    {!dots && <path d="M-15 3Q0 11 15 3Q0 -5 -15 3Z" fill="#ffd84a" strokeWidth={2.6} />}
  </g>
);
const OUTLINE = 'M-98 0C-142 -4 -138 -62 -106 -76C-98 -92 -98 -106 -102 -126C-116 -154 -108 -178 -92 -190C-98 -230 -62 -252 -38 -238C-26 -232 -20 -224 -18 -214Q0 -218 18 -214C20 -224 26 -232 38 -238C62 -252 98 -230 92 -190C108 -178 116 -154 102 -126C98 -106 98 -92 106 -76C138 -62 142 -4 98 0Q0 10 -98 0Z';
export type Arms = 'down' | 'up' | 'burp' | 'cup';
export const Frog: React.FC<{t: number; x: number; y: number; s?: number; throat?: number; feel?: Feel; lx?: number; ly?: number; arms?: Arms; fill?: number; dots?: number; hat?: boolean; a?: number; sq?: number; seed?: number; shadow?: boolean; hue?: number; mouth?: 'smile' | 'o' | 'flat'; chew?: number; o?: number}> = ({
  t, x, y, s = 1, throat = 0, feel = 'calm', lx = 0, ly = 0, arms = 'down', fill = 1, dots = 0, hat = true, a = 0, sq = 0, seed = 0, shadow = true, mouth = 'smile', chew = 0, o = 1,
}) => {
  const q = sq - throat * 0.05 + sn(t, 2.6, seed) * 0.008,
    clip = `fr${Math.round(fill * 200)}`,
    rise = 1 - fill;
  const limb = (d: string, w: number, c: string) => (
    <>
      <path d={d} stroke={OG} strokeWidth={w + 9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
  const foot = (fx: number, fy: number, d: number, k: number) => (
    <g transform={`translate(${fx} ${fy}) scale(${d * k} ${k})`} stroke={OG} strokeWidth={4 / k}>
      <path d="M-10 -8Q-26 2 -22 5Q-14 8 -4 3Q2 10 10 5Q26 9 30 3Q28 -4 8 -11Z" fill="#8fd94f" strokeLinejoin="round" />
      {[[-21, 4], [5, 6], [29, 3]].map(([p, r], i) => (
        <circle key={i} cx={p} cy={r - 1} r={6} fill="#c2ee7a" strokeWidth={3 / k} />
      ))}
    </g>
  );
  const hands: Record<Arms, P[]> = {down: [[-46, -6], [46, -6]], up: [[-122, -196], [122, -196]], burp: [[-46, -6], [20, -134]], cup: [[-58, -138], [58, -138]]};
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
      {shadow && fill > 0 && <Shade r={122} o={0.24 * fill} y={2} />}
      {dots > 0 && (
        <g opacity={dots} strokeLinecap="round" transform={`scale(${1 - q * 0.4} ${1 + q})`}>
          <path d={OUTLINE} fill="#ffffff" fillOpacity={0.34} stroke="#ffffff" strokeWidth={13} opacity={0.75} />
          <path d={OUTLINE} fill="none" stroke="#5a6bb0" strokeWidth={6} strokeDasharray="4 15" />
          {[-52, 52].map((d) => (
            <path key={d} d={`M${d - 15} -194Q${d} -182 ${d + 15} -194`} fill="none" stroke="#5a6bb0" strokeWidth={5} strokeDasharray="3 10" />
          ))}
          <path d="M-56 -148Q0 -126 56 -148" fill="none" stroke="#5a6bb0" strokeWidth={5} strokeDasharray="3 11" />
        </g>
      )}
      {fill > 0 && (
        <g clipPath={fill < 1 ? `url(#${clip})` : undefined}>
          {fill < 1 && (
            <clipPath id={clip}>
              <rect x={-200} y={-300 + rise * 300 - 4} width={400} height={340} />
            </clipPath>
          )}
          <g transform={`scale(${1 - q * 0.7 + throat * 0.04} ${1 + q})`}>
            {/* back legs */}
            {[-1, 1].map((d) => (
              <g key={d}>
                {foot(d * 104, -4, d, 1.12)}
                <ellipse cx={d * 88} cy={-42} rx={40} ry={38} fill="url(#cFrogB)" stroke={OG} strokeWidth={5.5} transform={`rotate(${d * 18} ${d * 88} -42)`} />
              </g>
            ))}
            {/* body and head in one outline */}
            <g fill={OG} stroke={OG} strokeWidth={11} strokeLinejoin="round">
              <path d="M-74 -6C-104 -60 -92 -116 -84 -136H84C92 -116 104 -60 74 -6Q0 10 -74 -6Z" />
              <ellipse cy={-150} rx={105} ry={66} />
              <circle cx={-55} cy={-204} r={34} />
              <circle cx={55} cy={-204} r={34} />
            </g>
            <path d="M-74 -6C-104 -60 -92 -116 -84 -136H84C92 -116 104 -60 74 -6Q0 10 -74 -6Z" fill="url(#cFrogB)" />
            <circle cx={-55} cy={-204} r={34} fill="url(#cFrog)" />
            <circle cx={55} cy={-204} r={34} fill="url(#cFrog)" />
            {chew > 0.05 && [-1, 1].map((d) => <circle key={d} cx={d * 84} cy={-140} r={30 + chew * 12} fill="url(#cFrog)" stroke={OG} strokeWidth={5.5} />)}
            <ellipse cy={-150} rx={105} ry={66} fill="url(#cFrog)" />
            <path d="M-66 -10C-86 -62 -72 -100 0 -106C72 -100 86 -62 66 -10Q0 4 -66 -10Z" fill="url(#cBelly)" />
            {[[-86, -166, 9], [-92, -146, 6], [88, -168, 8], [92, -148, 5], [-2, -205, 7], [14, -197, 4]].map(([cx, cy, r], i) => (
              <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.8} fill="#4aa83a" opacity=".7" />
            ))}
            <ellipse cx={-40} cy={-186} rx={26} ry={9} fill="#fff" opacity=".35" transform="rotate(-14 -40 -186)" />
            {/* face */}
            <Eyes t={t} gap={55} y={-206} r={25} feel={feel} lx={lx} ly={ly} ink="#12301b" lid="#8fd94f" iris="#f0a820" seed={seed} />
            <ellipse cx={-7} cy={-170} rx={2.6} ry={3.6} fill={OG} />
            <ellipse cx={7} cy={-170} rx={2.6} ry={3.6} fill={OG} />
            {[-1, 1].map((d) => (
              <ellipse key={d} cx={d * (76 + chew * 8)} cy={-146} rx={17 + chew * 12} ry={11 + chew * 9} fill="#ff8fa8" opacity=".65" />
            ))}
            {mouth === 'o' ? (
              <ellipse cy={-134} rx={20} ry={15} fill="#8c2f4a" stroke={OG} strokeWidth={5} />
            ) : (
              <path d={mouth === 'flat' ? 'M-52 -138Q0 -142 52 -138' : 'M-68 -152Q-60 -141 -46 -138Q0 -122 46 -138Q60 -141 68 -152'} stroke={OG} strokeWidth={6} fill="none" strokeLinecap="round" />
            )}
            {/* the throat */}
            {throat > 0.02 && (
              <g transform={`translate(0 ${-118 + 28 * throat}) scale(${0.35 + 0.95 * throat} ${0.18 + 0.95 * throat})`}>
                <ellipse rx={80} ry={64} fill="url(#cSac)" stroke={OG} strokeWidth={5.5 / (0.35 + 0.8 * throat)} />
                <ellipse cx={-30} cy={-28} rx={18} ry={10} fill="#fff" opacity=".9" transform="rotate(-28 -30 -28)" />
                <path d="M-44 34Q0 54 44 34M-56 12Q0 34 56 12" stroke="#f0987e" strokeWidth={3.4} fill="none" opacity=".5" strokeLinecap="round" />
              </g>
            )}
            {/* arms */}
            {[-1, 1].map((d, i) => {
              const [hx, hy] = hands[arms][i],
                j = arms === 'up' ? sn(t, 0.5, i * 0.3) * 8 : 0;
              return (
                <g key={d}>
                  {limb(`M${d * 72} -88Q${arms === 'down' || (arms === 'burp' && d < 0) ? d * 84 : d * 112} ${(hy - 88) / 2} ${hx + j} ${hy}`, 17, '#7fce48')}
                  {hy > -20 ? (
                    foot(hx, hy + 3, d, 0.82)
                  ) : (
                    <g transform={`translate(${hx + j} ${hy})`} stroke={OG} strokeWidth={3.6}>
                      {[-32, 0, 32].map((g) => (
                        <circle key={g} cx={Math.sin((g * Math.PI) / 90) * 15} cy={-Math.cos((g * Math.PI) / 90) * 15} r={6.5} fill="#c2ee7a" />
                      ))}
                      <circle r={11.5} fill="#8fd94f" />
                    </g>
                  )}
                </g>
              );
            })}
            {hat && <LotusHat y={-212} a={sn(t, 1.7, seed) * 4} />}
          </g>
        </g>
      )}
    </g>
  );
};
/** the sound of it: rings that leave the frog on every croak */
export const Loud: React.FC<{t: number; at: number[]; x: number; y: number; r?: number; c?: string; life?: number; w?: number}> = ({t, at: A, x, y, r = 620, c = '#ffffff', life = 0.95, w = 16}) => (
  <g fill="none">
    {A.flatMap((a) =>
      [0, 0.11, 0.22].map((d, i) => {
        const q = (t - a - d) / life;
        if (q <= 0 || q >= 1) return null;
        const R = 40 + r * eo(q);
        return (
          <g key={a + '-' + i} opacity={(1 - q) * 0.95}>
            <circle cx={x} cy={y} r={R} stroke={PINK} strokeWidth={w * (1 - q) + 5} strokeDasharray={`${R * 0.72} ${R * 0.33}`} transform={`rotate(${-20 + i * 12} ${x} ${y})`} />
            <circle cx={x} cy={y} r={R} stroke={c} strokeWidth={w * 0.5 * (1 - q) + 2} strokeDasharray={`${R * 0.72} ${R * 0.33}`} transform={`rotate(${-20 + i * 12} ${x} ${y})`} />
          </g>
        );
      }),
    )}
  </g>
);

/* ---- a grasshopper, looking right. Origin: the ground under its middle. About 190 long ---- */
export const Hopper: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; feel?: Feel; lx?: number; ly?: number; a?: number; crown?: boolean; fiddle?: number; plate?: number; seed?: number; kick?: number; shadow?: boolean; hands?: number}> = ({
  t, x, y, s = 1, flip, feel = 'calm', lx = 0.4, ly = 0, a = 0, crown, fiddle = 0, plate = 0, seed = 0, kick = 0, shadow = true, hands = 0,
}) => {
  const bob = sn(t, 1.3, rnd(seed)) * 1.6,
    saw = Math.sin(t * 15 + seed) * 16;
  const leg = (d: string, w: number) => (
    <>
      <path d={d} stroke={OH} strokeWidth={w + 7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke="#b9c83a" strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
      {shadow && <Shade r={86} o={0.22} />}
      <g transform={`translate(0 ${bob})`}>
        {leg(`M-14 -46L${-46 + kick * -20} ${-112 + kick * 40}L${-74 - kick * 36} ${-4 - kick * 6}l-16 2`, 7)}
        <path d="M-104 -34Q-60 -78 26 -78Q50 -66 44 -44Q20 -26 -40 -28Q-84 -28 -104 -34Z" fill="url(#cHop)" stroke={OH} strokeWidth={5} />
        <path d="M-88 -34Q-30 -28 36 -40" stroke="#fdf6c0" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".8" />
        <path d="M-112 -42Q-60 -92 22 -80Q0 -56 -48 -48Q-86 -42 -112 -42Z" fill="url(#cHop2)" stroke={OH} strokeWidth={4.5} />
        <path d="M-86 -50Q-40 -68 6 -74" stroke="#eef49a" strokeWidth={3.5} fill="none" strokeLinecap="round" />
        {leg('M22 -34L28 -12L40 -2', 5)}
        {leg('M-2 -32L-6 -12L6 -2', 5)}
        {/* the big back leg */}
        <g transform={`rotate(${kick * -24} -18 -50)`}>
          {leg(`M-62 -124L-86 -2l-20 1`, 7)}
          <path d="M-12 -40Q-34 -58 -72 -126Q-62 -140 -48 -124Q-14 -88 2 -52Q0 -38 -12 -40Z" fill="url(#cHop)" stroke={OH} strokeWidth={5} />
          <path d="M-54 -112Q-34 -84 -16 -62" stroke="#8a9a22" strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="7 8" />
        </g>
        {fiddle > 0 && (
          <g transform={`translate(${-20 + saw * 0.7} ${-92 + saw * 0.2}) rotate(24)`} opacity={cl(fiddle * 3)}>
            <path d="M-66 0H66" stroke={OE} strokeWidth={9} strokeLinecap="round" />
            <path d="M-66 0H66" stroke="#e0a066" strokeWidth={4} strokeLinecap="round" />
            <path d="M-60 8H60" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
          </g>
        )}
        {/* head */}
        <g transform={`translate(62 -78) rotate(${sn(t, 2.1, rnd(seed)) * 4})`}>
          {[0, 1].map((i) => (
            <path key={i} d={`M${6 + i * 12} -28Q${18 + i * 16} -76 ${52 + i * 24 + sn(t, 1.1, i * 0.2 + rnd(seed)) * 8} ${-84 + i * 12}`} stroke={OH} strokeWidth={4.6} fill="none" strokeLinecap="round" />
          ))}
          <path d="M-32 -4Q-32 -36 4 -36Q40 -34 38 0Q36 34 6 36Q-30 32 -32 -4Z" fill="url(#cHop)" stroke={OH} strokeWidth={5} />
          <g transform="translate(6 0)">
            <Eyes t={t} gap={15} y={-10} r={13} feel={feel} lx={lx} ly={ly} ink="#33330c" lid="#d8dc4a" seed={seed + 0.4} />
            <ellipse cx={-22} cy={9} rx={7} ry={5} fill="#ff8f7a" opacity=".6" />
            <ellipse cx={24} cy={9} rx={6} ry={5} fill="#ff8f7a" opacity=".6" />
            {feel === 'joy' ? (
              <path d="M-10 9Q2 13 14 8Q12 25 2 25Q-9 24 -10 9Z" fill="#8c2f4a" stroke={OH} strokeWidth={3} />
            ) : feel === 'wow' ? (
              <ellipse cx={2} cy={16} rx={5} ry={7} fill="#8c2f4a" />
            ) : (
              <path d={feel === 'sad' ? 'M-7 19Q2 11 11 19' : 'M-8 13Q2 22 12 12'} stroke={OH} strokeWidth={4} fill="none" strokeLinecap="round" />
            )}
          </g>
          {crown && (
            <g transform="translate(2 -34) rotate(-8)" stroke="#8a5a08" strokeWidth={4}>
              <path d="M-24 0L-30 -32L-12 -16L0 -40L12 -16L30 -32L24 0Z" fill="url(#cGold)" />
              <circle cy={-9} r={4.5} fill={PINK} strokeWidth={2} />
            </g>
          )}
        </g>
        {(plate > 0 || hands > 0) && leg(`M34 -48Q60 ${-40 - hands * 40} ${96 + plate * 38} ${-44 - Math.max(plate, hands) * 30}`, 5)}
        {plate > 0 && <Plate x={146} y={-50 - plate * 32} s={0.62 * plate} />}
      </g>
    </g>
  );
};

/* ---- a moth, facing us. About 120 wide ---- */
export const Moth: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; feel?: Feel; lx?: number; a?: number; buzz?: number}> = ({t, x, y, s = 1, seed = 0, feel = 'calm', lx = 0, a = 0, buzz = 1}) => {
  const f = 0.55 + 0.45 * Math.abs(Math.sin(t * 17 * buzz + seed * 2)),
    c = rnd(seed * 3.7) > 0.5 ? 'url(#cMoth)' : 'url(#cMoth2)',
    o = '#6a4a7c';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 0.9, rnd(seed)) * 10}) scale(${s})`} stroke={o} strokeWidth={4} strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d * f} 1)`}>
          <path d="M8 -6Q30 -58 66 -44Q74 -12 34 4Q58 10 48 34Q24 42 8 12Z" fill={c} />
          <circle cx={46} cy={-24} r={9} fill={GOLDY} strokeWidth={3} />
        </g>
      ))}
      <path d="M-5 -24Q-12 -46 -26 -48M5 -24Q12 -46 26 -48" fill="none" strokeLinecap="round" />
      <path d="M-14 -14Q-14 -32 0 -32Q14 -32 14 -14Q18 20 0 36Q-18 20 -14 -14Z" fill="#fff7ff" />
      <Eyes t={t} gap={8} y={-14} r={7.5} feel={feel} lx={lx} ink="#3a2450" lid="#f3e2ff" seed={seed} />
      <path d="M-4 -2Q0 3 4 -2" fill="none" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

/* ---- the snake: slim, polite, always properly dressed. Origin: the ground under its coils. About 170 wide, 300 tall ---- */
const SnakeHead: React.FC<{t: number; feel: Feel; lx: number; ly: number; hat?: number; seed?: number}> = ({t, feel, lx, ly, hat = 0, seed = 0}) => {
  const lick = Math.max(0, Math.sin(t * 2.1 + seed)) > 0.93 ? 1 : 0;
  return (
    <g strokeLinejoin="round">
      {lick > 0 && <path d="M14 24Q18 40 12 50M14 40Q22 46 26 52" stroke="#e8588d" strokeWidth={5} fill="none" strokeLinecap="round" />}
      <path d="M-46 4Q-50 -34 0 -38Q52 -34 48 6Q42 34 0 34Q-42 32 -46 4Z" fill="url(#cSnake)" stroke={OS} strokeWidth={5.5} />
      <path d="M-34 14Q0 34 36 14Q28 30 0 31Q-28 30 -34 14Z" fill="#fdf3d8" />
      <ellipse cx={-14} cy={-27} rx={15} ry={5} fill="#fff" opacity=".5" transform="rotate(-10 -14 -27)" />
      <Eyes t={t} gap={21} y={-10} r={14} feel={feel} lx={lx} ly={ly} ink="#241548" lid="#b9a0f0" iris="#f0a820" seed={seed + 0.9} />
      <ellipse cx={-36} cy={11} rx={8} ry={5} fill="#ff8fb0" opacity=".7" />
      <ellipse cx={38} cy={11} rx={8} ry={5} fill="#ff8fb0" opacity=".7" />
      <path d={feel === 'sad' ? 'M-13 21Q1 11 15 21' : feel === 'joy' ? 'M-20 11Q1 32 22 11' : 'M-16 14Q1 25 18 14'} stroke={OS} strokeWidth={4.6} fill="none" strokeLinecap="round" />
      {hat > 0 && (
        <g transform={`translate(0 ${-36 - (1 - hat) * 90}) rotate(-7)`} opacity={cl(hat * 3)} stroke={NAVY} strokeWidth={4.6}>
          <path d="M-26 0Q-30 -38 0 -39Q30 -38 26 0Z" fill="#5b78c9" />
          <path d="M-26 -3Q0 5 26 -3L26 -12Q0 -4 -27 -12Z" fill={PINK} strokeWidth={3} />
          <path d="M-46 0Q0 14 46 0Q30 -8 0 -7Q-30 -8 -46 0Z" fill="#7b95e0" />
        </g>
      )}
    </g>
  );
};
const band = (d: string, w: number, belly = true) => (
  <>
    <path d={d} stroke={OS} strokeWidth={w + 11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#9c80e2" strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#c9b4fb" strokeWidth={w * 0.3} fill="none" strokeLinecap="round" transform={`translate(${-w * 0.2} ${-w * 0.16})`} opacity=".9" />
    {belly && <path d={d} stroke={GOLDY} strokeWidth={w * 0.36} fill="none" strokeDasharray={`3 ${w * 0.95}`} strokeLinecap="round" />}
  </>
);
/** tail = where the tip of its tail is (it is also its hand), from the origin */
export const Snake: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; feel?: Feel; lx?: number; ly?: number; bib?: number; hat?: number; tail?: P; plate?: number; seed?: number; lean?: number; low?: number; shadow?: boolean; children?: any}> = ({
  t, x, y, s = 1, flip, feel = 'calm', lx = 0, ly = 0, bib = 0, hat = 0, tail = [112, -44], plate = 0, seed = 0, lean = 0, low = 0, shadow = true, children,
}) => {
  const w = sn(t, 3.1, seed) * 7 + lean,
    hx = 4 + w,
    hy = mix(-262, -168, low) + sn(t, 2.3, seed) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {shadow && <Shade r={112} />}
      {band(`M30 -20Q${mix(90, tail[0], 0.6)} -8 ${mix(100, tail[0], 0.8)} ${tail[1] * 0.4}T${tail[0]} ${tail[1]}`, 17, false)}
      {plate > 0 && <Plate x={tail[0]} y={tail[1] - 4} s={0.66 * plate} />}
      {[[0, -20, 88, 24], [2, -46, 70, 21], [4, -69, 52, 17]].map(([cx, cy, rx, ry], i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#cSnakeV)" stroke={OS} strokeWidth={5.5} />
          <path d={`M${cx - rx * 0.72} ${cy + ry * 0.42}Q${cx} ${cy + ry * 0.95} ${cx + rx * 0.72} ${cy + ry * 0.42}`} stroke={GOLDY} strokeWidth={6} fill="none" strokeDasharray="4 17" strokeLinecap="round" />
          <path d={`M${cx - rx * 0.6} ${cy - ry * 0.45}Q${cx - rx * 0.2} ${cy - ry * 0.85} ${cx + rx * 0.2} ${cy - ry * 0.75}`} stroke="#e4d8ff" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {band(`M6 -78C${-42 + w * 0.3} ${mix(-120, -100, low)} ${46 + w} ${mix(-172, -120, low)} ${hx} ${hy + 22}`, 31)}
      {bib > 0 && (
        <g transform={`translate(${hx} ${hy + 30}) scale(${bib})`} stroke="#7a8fc0" strokeWidth={4} strokeLinejoin="round">
          <path d={`M-32 -4Q0 12 32 -4L${42 + sn(t, 2) * 3} 62Q0 84 -42 62Z`} fill="#fff" />
          <path d="M-36 50Q0 70 36 50" stroke={PINK} strokeWidth={6} fill="none" />
          <path d="M30 -6L52 -20L50 4Z" fill="#fff" />
        </g>
      )}
      <g transform={`translate(${hx} ${hy}) rotate(${w * 0.5})`}>
        <SnakeHead t={t} feel={feel} lx={lx} ly={ly} hat={hat} seed={seed} />
      </g>
      {children}
    </g>
  );
};
/** on the move, to the right (flip: left). go = how far along its own wave */
export const Slither: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; go: number; feel?: Feel; hat?: number; bag?: boolean; lx?: number}> = ({t, x, y, s = 1, flip, go, feel = 'calm', hat = 0, bag, lx = 0.6}) => {
  const pts = [...Array(27)].map((_, i) => {
    const q = i / 26;
    return `${-300 + q * 300} ${-18 - Math.max(0, Math.sin(q * 11 + go * 0.03)) * 34 * Math.min(1, q * 3)}`;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={-130} rx={190} ry={13} fill="#2b3a6b" opacity=".2" />
      {band('M' + pts.join('L'), 29)}
      {band(`M0 ${pts[26].split(' ')[1]}Q44 -20 40 -70Q38 -96 46 -112`, 30)}
      <g transform={`translate(52 -134) rotate(${sn(t, 1.3) * 4})`}>
        <SnakeHead t={t} feel={feel} lx={lx} ly={0} hat={hat} />
      </g>
      {bag && <Bag x={-292} y={-26 + sn(t, 0.7) * 4} s={0.95} a={sn(t, 0.7, 0.2) * 7} />}
    </g>
  );
};
export const Bag: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OE} strokeWidth={5} strokeLinejoin="round">
    <path d="M-20 -62V-82H20V-62" fill="none" strokeWidth={9} strokeLinecap="round" />
    <rect x={-54} y={-64} width={108} height={74} rx={12} fill="url(#cPeach)" />
    <path d="M-30 -64V10M30 -64V10" stroke="#a8683c" strokeWidth={8} />
    <circle cx={-6} cy={-32} r={13} fill="#8fd8f5" strokeWidth={3} />
    <path d="M6 -18l18 -7l4 12l-18 7z" fill={PINK} strokeWidth={3} />
  </g>
);

/* ---- the eagle. Origin: its feet. About 220 wide, 330 tall. wings 0 folded .. 1 lifted ---- */
export const Eagle: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; lx?: number; ly?: number; wings?: number; plate?: number; bow?: number; seed?: number; shadow?: boolean; droop?: number}> = ({t, x, y, s = 1, feel = 'calm', lx = 0, ly = 0, wings = 0, plate = 0, bow = 0, seed = 0, shadow, droop = 0}) => {
  const br = sn(t, 2.7, seed) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OE} strokeWidth={5.5} strokeLinejoin="round">
      {shadow && <Shade r={105} />}
      <path d="M-34 -52L-48 26Q-24 34 0 26Q24 34 48 26L34 -52Z" fill="url(#cWing)" />
      <path d="M-18 -20L-24 24M18 -20L24 24M0 -20V26" stroke="#fbe9c4" strokeWidth={4} opacity=".8" />
      <path d={`M-76 -92Q-92 -196 -46 -224H46Q92 -196 76 -92Q58 -30 0 -28Q-58 -30 -76 -92Z`} fill="url(#cEagle)" />
      {[[-26, -150], [0, -140], [26, -150], [-38, -114], [-13, -106], [13, -106], [38, -114], [-24, -76], [0, -70], [24, -76]].map(([a, b], i) => (
        <path key={i} d={`M${a - 11} ${b}q11 16 22 0`} fill="none" stroke="#fbe0b4" strokeWidth={5} strokeLinecap="round" opacity=".85" />
      ))}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 70} -196) rotate(${d * -(wings * 96 + sn(t, 0.6, d) * 4 * wings - droop * 3)}) scale(${d} 1)`}>
          <path d="M-14 -8Q34 -26 40 34Q44 104 14 148Q6 154 2 142Q-10 154 -14 138Q-26 142 -24 124Q-34 60 -14 -8Z" fill="url(#cWing)" />
          <path d="M14 100Q12 124 4 136M-4 92Q-6 118 -12 130M16 20Q24 60 18 84" fill="none" stroke="#e0aa74" strokeWidth={4.5} strokeLinecap="round" />
          {plate > 0 && d > 0 && (
            <g transform={`rotate(${wings * 96} 4 146)`}>
              <Plate x={8} y={136} s={0.75 * plate} />
            </g>
          )}
        </g>
      ))}
      {[-26, 26].map((d) => (
        <g key={d} fill="url(#cGold)" stroke="#8a5a08" strokeWidth={4}>
          <path d={`M${d - 8} -34V-6H${d + 8}V-34Z`} />
          <path d={`M${d - 22} 2Q${d - 22} -11 ${d - 9} -9Q${d} -15 ${d + 9} -9Q${d + 22} -11 ${d + 22} 2Q${d + 14} 7 ${d + 8} 0Q${d} 9 ${d - 8} 0Q${d - 14} 7 ${d - 22} 2Z`} />
        </g>
      ))}
      <g transform={`translate(${lx * 5} ${-250 + br + droop * 22}) rotate(${sn(t, 3.3, seed) * 2.5 + droop * 5})`}>
        <path d="M-52 40Q-70 30 -58 16Q-74 2 -56 -12Q-62 -38 -40 -44Q-44 -66 -26 -64Q-18 -84 0 -72Q18 -84 26 -64Q44 -66 40 -44Q62 -38 56 -12Q74 2 58 16Q70 30 52 40Q30 58 0 54Q-30 58 -52 40Z" fill="url(#cCrest)" />
        <path d="M-26 -64Q-16 -56 -14 -46M26 -64Q16 -56 14 -46M0 -72V-54" fill="none" strokeWidth={4} strokeLinecap="round" />
        <Eyes t={t} gap={24} y={-8} r={16} feel={feel} lx={lx} ly={ly} ink="#2c160c" lid="#fbe9c4" iris="#f0a820" seed={seed + 1.7} />
        {feel !== 'joy' && feel !== 'sad' && <path d="M-42 -33L-12 -28M42 -33L12 -28" strokeWidth={8} strokeLinecap="round" />}
        <path d="M-17 4Q0 -8 17 4Q18 22 2 42Q-4 34 -4 25Q-17 20 -17 4Z" fill="url(#cGold)" stroke="#8a5a08" />
        <path d="M-14 13Q0 20 15 11" fill="none" stroke="#8a5a08" strokeWidth={3.6} strokeLinecap="round" />
      </g>
      {bow > 0 && <Bow x={0} y={-186} s={0.95 * bow} />}
    </g>
  );
};
/** in the air, seen from the front, gliding to the right (flip: left) */
export const Glide: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; feel?: Feel; flap?: number; a?: number; bag?: boolean}> = ({t, x, y, s = 1, flip, feel = 'calm', flap = 0.3, a = 0, bag}) => {
  const f = sn(t, 0.85) * flap;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.1) * 8}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={OE} strokeWidth={5.5} strokeLinejoin="round">
      <g transform={`translate(-10 -16) rotate(${-14 - f * 34})`}>
        <path d="M-40 6Q-60 -110 -10 -214Q0 -232 10 -212Q24 -222 28 -200Q44 -206 44 -182Q62 -176 54 -152Q66 -70 44 8Z" fill="url(#cWing)" transform="rotate(-24) scale(1 .94)" />
      </g>
      <path d="M-150 -26L-86 -20L-74 18L-142 30Q-150 16 -138 6Q-156 0 -150 -26Z" fill="url(#cWing)" />
      <path d="M-104 -4Q-60 -56 30 -44Q82 -34 84 2Q70 38 0 40Q-66 38 -104 -4Z" fill="url(#cEagle)" />
      {[[-40, 6], [-14, 14], [12, 14], [-28, 24], [0, 28]].map(([p, q], i) => (
        <path key={i} d={`M${p - 10} ${q}q10 12 20 0`} fill="none" stroke="#fbe0b4" strokeWidth={5} strokeLinecap="round" />
      ))}
      <g transform={`rotate(${f * 40})`}>
        <path d="M-46 -10Q-96 30 -70 146Q-64 164 -50 150Q-42 170 -28 150Q-14 164 -8 142Q10 144 8 122Q50 60 44 -14Z" fill="url(#cWing)" transform="rotate(10)" />
        <path d="M-56 124Q-58 90 -46 60M-30 130Q-28 96 -20 66M-6 120Q2 92 6 66" fill="none" stroke="#e0aa74" strokeWidth={5} strokeLinecap="round" transform="rotate(10)" />
      </g>
      {bag && <Bag x={6} y={110} s={0.8} a={sn(t, 1.1) * 9} />}
      <g transform="translate(92 -24)">
        <path d="M-52 34Q-66 16 -52 2Q-62 -20 -42 -28Q-42 -50 -22 -48Q-8 -62 8 -50Q40 -46 42 -8Q40 28 4 34Q-26 48 -52 34Z" fill="url(#cCrest)" />
        <Eyes t={t} gap={15} y={-10} r={12} feel={feel} lx={0.6} ly={0.4} ink="#2c160c" lid="#fbe9c4" iris="#f0a820" seed={2.2} />
        <path d="M10 2Q36 -8 46 12Q46 26 36 30Q30 20 14 20Q6 12 10 2Z" fill="url(#cGold)" stroke="#8a5a08" />
      </g>
    </g>
  );
};

/* ---- grass: the one who cooks. h = how tall it still is ---- */
export const Grass: React.FC<{t: number; x: number; y: number; s?: number; h?: number; feel?: Feel; lx?: number; ly?: number; chef?: number; seed?: number; glow?: number; shadow?: boolean}> = ({t, x, y, s = 1, h = 1, feel = 'joy', lx = 0, ly = 0, chef = 0, seed = 0, glow = 0, shadow = true}) => {
  const sway = sn(t, 2.9, seed) * 9,
    H = Math.max(0.32, h),
    ink = '#1d4a28';
  const blade = (bx: number, top: number, lean: number, w: number, c: string, k: number) => {
    const T = -top * (0.25 + 0.75 * h),
      tx = bx * 1.2 + (lean + sway * (0.6 + k * 0.2)) * (0.3 + 0.7 * h);
    return h > 0.8 || k === 9 ? (
      <path key={k} d={`M${bx - w} 0Q${bx - w * 0.9 + lean * 0.2} ${T * 0.6} ${tx} ${T}Q${bx + w * 1.1 + lean * 0.3} ${T * 0.55} ${bx + w} 0Z`} fill={c} />
    ) : (
      <path key={k} d={`M${bx - w} 0L${tx - w * 0.7} ${T}l${w * 0.5} ${-8}l${w * 0.4} ${9}l${w * 0.5} ${-6}L${bx + w} 0Z`} fill={c} />
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeWidth={5} strokeLinejoin="round">
      {shadow && <Shade r={104} />}
      {glow > 0 && <g stroke="none"><Glow x={0} y={-140} r={330} c="#fff6b0" o={glow} /></g>}
      {blade(-62, 210, -58, 17, 'url(#cBlade2)', 1)}
      {blade(64, 226, 62, 17, 'url(#cBlade2)', 2)}
      {blade(-34, 282, -34, 19, 'url(#cBlade)', 3)}
      {blade(38, 296, 30, 19, 'url(#cBlade)', 4)}
      <path d={`M-46 2Q-60 ${-120 * H} ${-20 + sway * 0.4} ${-196 * H}Q${sway} ${-330 * H} ${10 + sway * 1.4} ${-338 * H}Q${22 + sway} ${-300 * H} ${34 + sway * 0.4} ${-190 * H}Q58 ${-110 * H} 46 2Z`} fill="url(#cBlade)" />
      <path d={`M-6 ${-250 * H}Q0 ${-290 * H} ${8 + sway * 1.2} ${-318 * H}`} fill="none" stroke="#e8fbb0" strokeWidth={5} strokeLinecap="round" />
      {blade(-84, 120, -40, 13, 'url(#cBlade)', 5)}
      {blade(84, 128, 40, 13, 'url(#cBlade)', 6)}
      <g transform={`translate(${2 + sway * 0.25} ${Math.min(-62, -122 * H)})`}>
        <Eyes t={t} gap={20} y={-8} r={14} feel={feel} lx={lx} ly={ly} ink={ink} lid="#a9dc5e" seed={seed + 0.2} />
        <ellipse cx={-34} cy={14} rx={9} ry={6} fill="#ff8f9c" opacity=".7" stroke="none" />
        <ellipse cx={34} cy={14} rx={9} ry={6} fill="#ff8f9c" opacity=".7" stroke="none" />
        {feel === 'joy' ? <path d="M-15 10Q0 16 15 10Q13 32 0 32Q-13 32 -15 10Z" fill="#8c2f4a" strokeWidth={4} /> : <path d={feel === 'sad' || feel === 'wow' ? 'M-11 24Q0 12 11 24' : 'M-13 13Q0 25 13 13'} fill="none" strokeLinecap="round" />}
      </g>
      {chef > 0 && <ChefHat x={6 + sway * 0.5} y={-172 * H - (1 - chef) * 120} s={chef} a={-6 + sway * 0.4} />}
    </g>
  );
};
export const ChefHat: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#4a5a88" strokeWidth={5} strokeLinejoin="round">
    <path d="M-38 -22Q-76 -34 -62 -68Q-46 -92 -24 -78Q0 -110 26 -78Q52 -90 64 -64Q72 -34 38 -22V8H-38Z" fill="#fff" />
    <path d="M-38 8Q0 18 38 8V-14Q0 -4 -38 -14Z" fill={PINK} />
    <path d="M-16 -26V-48M8 -26V-54" fill="none" strokeWidth={4} opacity=".5" strokeLinecap="round" />
  </g>
);
/** a rice plant; cut 0 = whole, 1 = eaten down */
export const Rice: React.FC<{t: number; x: number; y: number; s?: number; cut?: number; seed?: number}> = ({t, x, y, s = 1, cut = 0, seed = 0}) => {
  const w = sn(t, 2.4, seed * 0.13) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#2d6a34" strokeWidth={3.4} strokeLinejoin="round">
      <ellipse rx={44} ry={7} fill="#fff" opacity=".5" stroke="none" />
      {[-34, 30, -20, 18, -6, 7].map((l, i) => {
        const H = (92 + 26 * rnd(i * 3 + seed)) * (1 - cut * 0.72),
          T = l * 1.5 * (1 - cut * 0.6) + w * (1 - cut);
        return cut > 0.5 ? (
          <path key={i} d={`M${l * 0.3 - 5} 0L${T * 0.6 - 5} ${-H}l5 -5l5 6L${l * 0.3 + 5} 0Z`} fill="url(#cStub)" stroke="#857a34" />
        ) : (
          <path key={i} d={`M${l * 0.3 - 5} 0Q${l * 0.6 - 6} ${-H * 0.6} ${T} ${-H}Q${l * 0.7 + 7} ${-H * 0.55} ${l * 0.3 + 5} 0Z`} fill={i % 2 ? 'url(#cBlade)' : 'url(#cBlade2)'} />
        );
      })}
    </g>
  );
};
/** big soft blades in front of the camera */
export const Near: React.FC<{t: number; x?: number; seed?: number; side?: number}> = ({t, x = 0, seed = 0, side = 0}) => (
  <g opacity=".96">
    {[...Array(12)].map((_, i) => {
      const L = i < 6,
        X = (L ? -170 + i * 60 : 1660 + (i - 6) * 72) + x + rnd(i + seed) * 40,
        H = 250 + rnd(i * 3 + seed) * 300,
        k = L ? i / 6 : 1 - (i - 6) / 6;
      if ((side < 0 && !L) || (side > 0 && L)) return null;
      return <path key={i} d={`M${X - 34} 1160Q${X - 26} ${1160 - H * 0.6} ${X + (L ? 90 : -90) + sn(t, 3.4, rnd(i)) * 18} ${1160 - H * (1 - k * 0.45)}Q${X + 40} ${1160 - H * 0.5} ${X + 38} 1160Z`} fill={i % 2 ? '#7cc653' : '#5dab49'} />;
    })}
  </g>
);

/* ---- the threads: from the one eaten to the one who eats ---- */
export const Bow: React.FC<{x: number; y: number; s?: number; a?: number; eyes?: number; t?: number}> = ({x, y, s = 1, a = 0, eyes, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OP} strokeWidth={4} strokeLinejoin="round">
    <path d="M-4 6Q-16 24 -24 44L-10 38L-2 46Q2 24 2 8ZM4 6Q16 24 24 44L10 38L2 46Q-2 24 -2 8Z" fill="#ee5f93" />
    <path d="M0 0Q-34 -34 -46 -18Q-52 2 -44 20Q-32 32 0 0Z" fill="url(#cPink)" />
    <path d="M0 0Q34 -34 46 -18Q52 2 44 20Q32 32 0 0Z" fill="url(#cPink)" />
    <ellipse rx={11} ry={12} fill="#ff9bbd" />
    {eyes !== undefined &&
      [-26, 26].map((d) => (
        <g key={d}>
          {blink(t, 0.3) > 0.6 ? <path d={`M${d - 8} 0q8 6 16 0`} fill="none" /> : <circle cx={d} cy={-2} r={10} fill="#fff" strokeWidth={3} />}
          {blink(t, 0.3) <= 0.6 && <circle cx={d + eyes * 4} cy={-1} r={5} fill={NAVY} stroke="none" />}
        </g>
      ))}
  </g>
);
export type Curve = [P, P, P];
export const bend = (a: P, b: P, up = 90): Curve => [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - up * 2], b];
export const on = ([a, c, b]: Curve, q: number): [number, number, number] => {
  const f = (i: 0 | 1) => (1 - q) ** 2 * a[i] + 2 * q * (1 - q) * c[i] + q * q * b[i],
    g = (i: 0 | 1) => 2 * (1 - q) * (c[i] - a[i]) + 2 * q * (b[i] - c[i]);
  return [f(0), f(1), (Math.atan2(g(1), g(0)) * 180) / Math.PI];
};
/** p = how far it has been tied; buzz = how hard it is being plucked; the arrows run from the eaten to the eater */
export const Thread: React.FC<{t: number; c: Curve; p?: number; buzz?: number; w?: number; bows?: boolean; o?: number; n?: number; gold?: number; eyes?: [number, number]; still?: boolean}> = ({t, c, p = 1, buzz = 0, w = 10, bows = true, o = 1, n = 3, gold = 0, eyes, still}) => {
  if (p <= 0.01 || o <= 0) return null;
  const N = 26,
    pts = [...Array(N + 1)].map((_, i) => {
      const q = (i / N) * p,
        [x, y, g] = on(c, q),
        j = buzz ? Math.sin(q * Math.PI * 5) * Math.sin(q * Math.PI) * Math.sin(t * 46) * buzz : 0,
        r = ((g + 90) * Math.PI) / 180;
      return [x + Math.cos(r) * j, y + Math.sin(r) * j] as P;
    }),
    d = 'M' + pts.map((q) => q.map((k) => k.toFixed(1)).join(' ')).join('L'),
    [ex, ey, eg] = on(c, p),
    len = Math.hypot(c[2][0] - c[0][0], c[2][1] - c[0][1]);
  return (
    <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#fff" strokeWidth={w + 15} opacity=".75" />
      <path d={d} stroke={OP} strokeWidth={w + 7} />
      <path d={d} stroke={mixc('#ff7fab', '#ffcf3f', gold)} strokeWidth={w} />
      <path d={d} stroke="#ffd3e2" strokeWidth={w * 0.5} strokeDasharray={`${w * 0.9} ${w * 1.3}`} />
      {n > 0 &&
        len > 120 &&
        [...Array(n)].map((_, i) => {
          const q = still ? (i + 1) / (n + 1) : (i / n + t * 0.28) % 1;
          if (q > p * 0.94 || q < 0.06) return null;
          const [x, y, g] = on(c, q);
          return <path key={i} transform={`translate(${x} ${y}) rotate(${g}) scale(${(w / 10) * Math.min(1, q * 8, (1 - q) * 8)})`} d="M-15 -21L17 0L-15 21L-6 0Z" fill={GOLDY} stroke={NAVY} strokeWidth={4.5} />;
        })}
      {bows && <Bow x={c[0][0]} y={c[0][1]} s={w / 13} eyes={eyes?.[0]} t={t} />}
      <path transform={`translate(${ex} ${ey}) rotate(${eg}) scale(${w / 9})`} d="M-30 -24L10 0L-30 24L-20 0Z" fill={PINK} stroke={OP} strokeWidth={5} />
      {bows && p > 0.98 && <Bow x={ex + Math.cos((eg * Math.PI) / 180) * 14} y={ey + Math.sin((eg * Math.PI) / 180) * 14} s={w / 13} eyes={eyes?.[1]} t={t} />}
    </g>
  );
};
/** a thread that has lost its other end: it hangs from a and swings */
export const Loose: React.FC<{t: number; a: P; l?: number; dir?: number; w?: number; swing?: number; eyes?: number; cut?: number}> = ({t, a, l = 150, dir = 1, w = 10, swing = 1, eyes, cut = 1}) => {
  const g = (dir * (1 - cut) * 70 + sn(t, 1.5, dir * 0.2) * 12 * swing + dir * 10) * (Math.PI / 180),
    e: P = [a[0] + Math.sin(g) * l, a[1] + Math.cos(g) * l],
    d = `M${a}Q${a[0] - dir * 14} ${a[1] + l * 0.55} ${e}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#fff" strokeWidth={w + 15} opacity=".75" />
      <path d={d} stroke={OP} strokeWidth={w + 7} />
      <path d={d} stroke="#ff7fab" strokeWidth={w} />
      <path d={d} stroke="#ffd3e2" strokeWidth={w * 0.5} strokeDasharray={`${w * 0.9} ${w * 1.3}`} />
      <Bow x={a[0]} y={a[1]} s={w / 13} />
      <Bow x={e[0]} y={e[1]} s={w / 10} a={-g * 40} eyes={eyes} t={t} />
    </g>
  );
};

/* ---- the tableware ---- */
export const Plate: React.FC<{x: number; y: number; s?: number; shine?: number}> = ({x, y, s = 1, shine = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${Math.max(0, s)})`} stroke="#6b7fb0" strokeWidth={4.4}>
    <ellipse cy={7} rx={62} ry={18} fill="#b9c9e6" />
    <ellipse rx={64} ry={19} fill="url(#cPlate)" />
    <ellipse cy={1} rx={44} ry={11.5} fill="#fff" stroke={PINK} strokeWidth={3.6} />
    <path d="M-34 -4Q-20 -9 -6 -9" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
    {shine > 0 && <path d="M0 -26Q2 -2 26 0Q2 2 0 26Q-2 2 -26 0Q-2 -2 0 -26Z" fill={GOLDY} strokeWidth={3} transform={`translate(34 -8) scale(${shine})`} />}
  </g>
);
export const Table: React.FC<{x: number; y: number; s?: number; w?: number}> = ({x, y, s = 1, w = 260}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OE} strokeWidth={5} strokeLinejoin="round">
    <Shade r={w * 0.5} />
    <path d={`M${-w * 0.34} -60L${-w * 0.4} 0M${w * 0.34} -60L${w * 0.4} 0`} strokeWidth={18} strokeLinecap="round" />
    <path d={`M${-w * 0.34} -60L${-w * 0.4} 0M${w * 0.34} -60L${w * 0.4} 0`} strokeWidth={9} stroke="#e0a066" strokeLinecap="round" />
    <path d={`M${-w / 2} -84H${w / 2}L${w / 2 + 8} -36Q${w * 0.4} -20 ${w * 0.3} -36Q${w * 0.2} -20 ${w * 0.1} -36Q0 -20 ${-w * 0.1} -36Q${-w * 0.2} -20 ${-w * 0.3} -36Q${-w * 0.4} -20 ${-w / 2 - 8} -36Z`} fill="#fff" stroke="#6b7fb0" />
    <ellipse cy={-86} rx={w / 2} ry={15} fill="#ffeef4" stroke="#6b7fb0" />
    <path d={`M${-w / 2 - 3} -48Q${-w * 0.4} -32 ${-w * 0.3} -48Q${-w * 0.2} -32 ${-w * 0.1} -48Q0 -32 ${w * 0.1} -48Q${w * 0.2} -32 ${w * 0.3} -48Q${w * 0.4} -32 ${w / 2 + 3} -48`} fill="none" stroke={PINK} strokeWidth={6} />
  </g>
);
/** the silver cover over a dinner */
export const Dome: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#4a5a88" strokeWidth={5}>
    <circle cy={-86} r={11} fill="url(#cGold)" />
    <path d="M-74 0Q-74 -76 0 -76Q74 -76 74 0Z" fill="url(#cSteel)" />
    <path d="M-52 -18Q-48 -54 -14 -62" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-82 0H82" strokeWidth={11} strokeLinecap="round" />
    <path d="M-80 0H80" strokeWidth={4} stroke="#fff" strokeLinecap="round" />
  </g>
);
export const Lily: React.FC<{x: number; y: number; s?: number; t: number; lift?: number}> = ({x, y, s = 1, t, lift = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 3.2) * 3 - lift}) scale(${s})`} stroke="#2f6a40" strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={16} rx={168} ry={32} fill="#3c7fae" opacity=".28" stroke="none" />
    <path d="M8 -4L70 -34Q176 -28 172 6Q150 42 0 42Q-168 42 -170 2Q-160 -38 -10 -38Q24 -38 40 -36Z" fill="url(#cLily)" />
    <path d="M0 0L-130 -6M0 0L-90 24M0 0L-10 36M0 0L80 28M0 0L140 8M0 0L-80 -24" stroke="#d6f0a0" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/* ---- small friends, for the web ---- */
export const Mouse: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; seed?: number}> = ({t, x, y, s = 1, feel = 'calm', seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#4c5470" strokeWidth={4.6} strokeLinejoin="round">
    <path d={`M40 -14Q84 -10 84 -44T${106 + sn(t, 1.9, seed) * 8} -70`} fill="none" stroke="#e58aa4" strokeWidth={7} strokeLinecap="round" />
    <path d="M-44 -4Q-60 -70 0 -76Q62 -70 48 -4Q0 8 -44 -4Z" fill="url(#cMouse)" />
    <ellipse cy={-22} rx={26} ry={20} fill="#fff" stroke="none" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <circle cx={d * 38} cy={-112} r={24} fill="url(#cMouse)" />
        <circle cx={d * 38} cy={-110} r={13} fill="#ffb3c6" stroke="none" />
      </g>
    ))}
    <ellipse cy={-80} rx={46} ry={36} fill="url(#cMouse)" />
    <Eyes t={t} gap={17} y={-86} r={11} feel={feel} ink="#2a304a" lid="#dfe3ee" seed={seed + 0.6} />
    <circle cy={-70} r={6} fill={PINK} strokeWidth={3} />
    <path d="M-10 -60Q0 -52 10 -60" fill="none" strokeWidth={3.6} strokeLinecap="round" />
  </g>
);
export const Rabbit: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; seed?: number}> = ({t, x, y, s = 1, feel = 'calm', seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#7a4f34" strokeWidth={4.6} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 18} -112) rotate(${d * 10 + sn(t, 2.2, seed + d * 0.2) * 5})`}>
        <path d="M-14 0Q-20 -70 0 -78Q20 -70 14 0Z" fill="url(#cRab)" />
        <path d="M-6 -8Q-9 -56 0 -62Q9 -56 6 -8Z" fill="#ffb3c6" stroke="none" />
      </g>
    ))}
    <path d="M-48 -4Q-62 -68 0 -72Q62 -68 48 -4Q0 8 -48 -4Z" fill="url(#cRab)" />
    <ellipse cy={-24} rx={26} ry={20} fill="#fff" stroke="none" />
    <ellipse cy={-86} rx={46} ry={38} fill="url(#cRab)" />
    <Eyes t={t} gap={18} y={-92} r={11} feel={feel} ink="#4a2c1a" lid="#f6dcc2" seed={seed + 1.6} />
    <path d="M-6 -78H6L0 -71Z" fill={PINK} strokeWidth={3} />
    <path d="M0 -70Q-6 -62 -13 -66M0 -70Q6 -62 13 -66" fill="none" strokeWidth={3.4} strokeLinecap="round" />
  </g>
);
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; seed?: number}> = ({t, x, y, s = 1, feel = 'calm', seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#1c3f78" strokeWidth={4.6} strokeLinejoin="round">
    <path d="M-12 -6V8M14 -6V8" stroke="#8a5a08" strokeWidth={6} strokeLinecap="round" />
    <path d="M-46 -34L-104 -20L-98 -46L-50 -62Z" fill="#2a78c4" />
    <path d="M-58 -48Q-50 -112 10 -118Q58 -114 58 -64Q54 -4 0 -2Q-52 -4 -58 -48Z" fill="url(#cBird)" />
    <path d="M50 -44Q36 -8 2 -8Q-12 -40 8 -56Q34 -60 50 -44Z" fill="#fff0c8" stroke="none" />
    <path d={`M-34 -60Q6 -76 6 -44Q-6 -18 -44 ${-28 + sn(t, 1.2, seed) * 4}Q-34 -44 -34 -60Z`} fill="#2a78c4" />
    <path d="M52 -84L92 -74L54 -62Z" fill="url(#cGold)" stroke="#8a5a08" />
    <Eyes t={t} gap={15} y={-84} r={11} feel={feel} lx={0.4} ink="#152c58" lid="#8fd0f5" seed={seed + 2.6} />
    <path d="M4 -118Q-2 -140 12 -146M12 -118Q16 -134 28 -138" fill="none" strokeLinecap="round" />
  </g>
);
export const Lotus: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel}> = ({t, x, y, s = 1, feel = 'joy'}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.1) * 3}) scale(${s})`} stroke={OP} strokeWidth={4.4} strokeLinejoin="round">
    {[[-74, 0.94], [74, 0.94], [-48, 1.05], [48, 1.05], [-24, 1.12], [24, 1.12], [0, 1.16]].map(([g, k], i) => (
      <path key={i} d="M0 4Q-30 -34 0 -92Q30 -34 0 4Z" fill="url(#cPetal)" transform={`rotate(${g}) scale(${k})`} />
    ))}
    <g transform="translate(0 -36)">
      <Eyes t={t} gap={13} y={-4} r={9} feel={feel} ink="#5c1838" lid="#ff9fbf" />
      <path d="M-8 9Q0 17 8 9" fill="none" strokeWidth={4} strokeLinecap="round" />
    </g>
  </g>
);

/* ---- the workers under the ground ---- */
const WorkCap: React.FC<{y: number; s?: number; c?: string}> = ({y, s = 1, c = 'url(#cGold)'}) => (
  <g transform={`translate(0 ${y}) scale(${s}) rotate(-5)`} stroke="#8a5a08" strokeWidth={4} strokeLinejoin="round">
    <path d="M-26 2Q-28 -28 0 -29Q28 -28 26 2Z" fill={c} />
    <path d="M-6 -28Q-9 -12 -6 0M7 -28Q10 -12 7 0" fill="none" strokeWidth={3} />
    <rect x={-36} y={-3} width={72} height={9} rx={4.5} fill="#ffe37a" />
  </g>
);
const WC = ['cSky', 'cPink', 'cPeach', 'cMoth'],
  WO = ['#235a8c', '#8c2b56', '#8a4a24', '#5a3f80'];
/** a bacterium with a job: hands says where its hands are */
export const Germ: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; feel?: Feel; go?: number; up?: number; clip?: number; lx?: number; flip?: boolean}> = ({t, x, y, s = 1, seed = 0, feel = 'calm', go = 0, up = 0, clip = 0, lx = 0.4, flip}) => {
  const k = Math.floor(rnd(seed * 7.1) * 4),
    ink = WO[k],
    ph = t * 13 + seed * 2,
    bob = Math.abs(Math.sin(ph)) * 6 * go;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={ink} strokeWidth={4.6} strokeLinejoin="round" strokeLinecap="round">
      <Shade r={44} o={0.2} />
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * 12} -26L${d * 13 + Math.sin(ph + (d > 0 ? Math.PI : 0)) * 11 * go} ${-2 - Math.max(0, Math.cos(ph + (d > 0 ? Math.PI : 0))) * 7 * go}h9`} strokeWidth={7} fill="none" />
      ))}
      <g transform={`translate(0 ${-bob})`}>
        <path d={`M-28 -34Q-48 ${-30 + sn(t, 0.7, seed) * 9} -58 -40T-86 ${-34 + sn(t, 0.7, seed + 0.3) * 9}`} fill="none" strokeWidth={5} />
        <rect x={-32} y={-104} width={64} height={88} rx={32} fill={`url(#${WC[k]})`} />
        <ellipse cx={-14} cy={-84} rx={6} ry={10} fill="#fff" opacity=".7" stroke="none" />
        <Eyes t={t} gap={12} y={-66} r={9.5} feel={feel} lx={lx} ink={ink} lid="#ffffff" seed={seed} />
        <path d={feel === 'joy' ? 'M-9 -48Q0 -43 9 -48Q7 -34 0 -34Q-7 -34 -9 -48Z' : 'M-8 -46Q0 -38 8 -46'} fill={feel === 'joy' ? '#8c2f4a' : 'none'} strokeWidth={3.6} />
        <WorkCap y={-92} />
        <path d={`M-30 -56Q-46 ${-50 - up * 40} ${-42 + clip * 60} ${-42 - up * 86}`} fill="none" strokeWidth={6.5} />
        <path d={`M30 -56Q48 ${-50 - up * 40} 42 ${-42 - up * 86}`} fill="none" strokeWidth={6.5} />
        {clip > 0 && (
          <g transform={`translate(44 -44) rotate(8) scale(${clip})`} stroke="#8a5a34" strokeWidth={4}>
            <rect x={-20} y={-28} width={46} height={58} rx={5} fill="#e0a066" />
            <rect x={-14} y={-19} width={34} height={44} fill="#fff" strokeWidth={2} />
            <path d="M-8 -8H14M-8 2H14" strokeWidth={3} stroke="#9fb0d0" />
            <path d="M-8 14q5 -9 9 0t10 -2" fill="none" stroke={PINK} strokeWidth={4} strokeDasharray={`${40 * clip} 60`} />
            <rect x={-6} y={-34} width={18} height={10} rx={4} fill="#d4dfec" strokeWidth={3} />
          </g>
        )}
      </g>
    </g>
  );
};
export const Shroom: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; feel?: Feel; up?: number; lx?: number; grow?: number}> = ({t, x, y, s = 1, seed = 0, feel = 'calm', up = 0, lx = 0, grow = 1}) => {
  const j = sn(t, 1.2, seed) * 0.03;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 - j)} ${s * (1 + j) * grow})`} stroke={OP} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-26 -4Q-70 4 -96 -4M-18 0Q-50 16 -84 18M26 -4Q66 6 98 -2M16 0Q46 16 80 18" fill="none" stroke="#fff" strokeWidth={6} opacity=".95" />
      <path d="M-30 -80Q-26 -30 -38 0Q0 12 38 0Q26 -30 30 -80Z" fill="#fff6ea" />
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * 28} -40Q${d * 54} ${-40 - up * 30} ${d * 58} ${-26 - up * 100}`} fill="none" strokeWidth={7} />
      ))}
      <Eyes t={t} gap={13} y={-52} r={10} feel={feel} lx={lx} ink="#5c1838" lid="#fff6ea" seed={seed} />
      <path d={feel === 'joy' ? 'M-9 -34Q0 -29 9 -34Q7 -20 0 -20Q-7 -20 -9 -34Z' : 'M-8 -32Q0 -24 8 -32'} fill={feel === 'joy' ? '#8c2f4a' : 'none'} strokeWidth={3.8} />
      <path d="M-84 -76Q-80 -156 0 -160Q80 -156 84 -76Q0 -56 -84 -76Z" fill="url(#cPink)" />
      {[[-44, -104, 13], [2, -128, 16], [46, -100, 12], [-12, -90, 8]].map(([a, b, r], i) => (
        <ellipse key={i} cx={a} cy={b} rx={r} ry={r * 0.8} fill="#fff" stroke="none" opacity=".95" />
      ))}
    </g>
  );
};
export const DryLeaf: React.FC<{x: number; y: number; s?: number; a?: number; o?: number}> = ({x, y, s = 1, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} stroke="#8a4a18" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M168 -10Q210 -18 230 -40" fill="none" strokeWidth={10} />
    <path d="M-170 14Q-120 -84 0 -78Q120 -74 172 -8Q120 72 6 70Q-104 72 -170 14Z" fill="url(#cLeaf)" />
    <path d="M-150 12Q0 -10 166 -8M-86 4L-62 -46M-20 -2L6 -58M48 -6L78 -48M-70 6L-40 48M0 0L32 52M66 -4L96 32" fill="none" stroke="#c4681e" strokeWidth={4.6} />
  </g>
);

/* ---- bits and pieces ---- */
export const Clock: React.FC<{t: number; x: number; y: number; s?: number; shake?: number}> = ({t, x, y, s = 1, shake = 0}) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 30)) * 8 * shake}) rotate(${Math.sin(t * 41) * 5 * shake}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-26 -8L-38 6M26 -8L38 6" strokeWidth={9} strokeLinecap="round" />
    <circle cx={-30} cy={-94} r={17} fill={PINK} />
    <circle cx={30} cy={-94} r={17} fill={PINK} />
    <circle cy={-50} r={48} fill="url(#cPink)" />
    <circle cy={-50} r={37} fill="#fff" strokeWidth={3.5} />
    {[...Array(12)].map((_, i) => (
      <circle key={i} cx={Math.sin((i * Math.PI) / 6) * 30} cy={-50 - Math.cos((i * Math.PI) / 6) * 30} r={i % 3 ? 1.8 : 3.2} fill={NAVY} stroke="none" />
    ))}
    <path d={`M0 -50V-77`} strokeWidth={4.5} strokeLinecap="round" />
    <path d={`M0 -50L${Math.sin((5 * Math.PI) / 6) * 18} ${-50 - Math.cos((5 * Math.PI) / 6) * 18}`} strokeWidth={6.5} strokeLinecap="round" />
  </g>
);
/** white curtains that the croaks blow into the room; lift 0..1 */
export const Curtains: React.FC<{t: number; lift: number}> = ({t, lift}) => (
  <g stroke="#b9a894" strokeWidth={4} strokeLinejoin="round">
    {[0, 1].map((i) => {
      const f = (x: number) => (i ? 1922 - x : x),
        w = sn(t, 2.8, i * 0.4) * 5,
        k = lift,
        by = 884 - k * 330,
        bx = 505 - k * 250 + w,
        ex = 618 + k * 90 + w;
      return (
        <g key={i}>
          <path d={`M${f(554)} 36H${f(676)}C${f(664)} 300 ${f(640 + k * 140)} ${420 - k * 40} ${f(ex)} ${by}Q${f(ex - 28)} ${by + 20} ${f(mix(bx, ex, 0.66))} ${by - 6}Q${f(mix(bx, ex, 0.5))} ${by + 26} ${f(mix(bx, ex, 0.33))} ${by - 2}Q${f(bx + 20)} ${by + 22} ${f(bx)} ${by - 8}C${f(556 - k * 60)} ${560 - k * 160} ${f(560)} 300 ${f(554)} 36Z`} fill="#fffdf8" fillOpacity=".95" />
          {[0.25, 0.5, 0.75].map((q) => (
            <path key={q} d={`M${f(mix(554, 676, q))} 44C${f(mix(558, 668, q))} 300 ${f(mix(556 - k * 60, 640 + k * 130, q))} ${500 - k * 100} ${f(mix(bx, ex, q))} ${by - 8}`} fill="none" stroke="#d9cdbd" strokeWidth={3.4} />
          ))}
        </g>
      );
    })}
  </g>
);
export const Calendar: React.FC<{t: number; x: number; y: number; s?: number; days: number; from: number; to: number}> = ({t, x, y, s = 1, days, from, to}) => {
  const q = cl((t - from) / (to - from)) * days,
    n = Math.min(days, Math.floor(q) + 1),
    f = q >= days ? 0 : q - Math.floor(q);
  const page = (k: number) => (
    <g>
      <rect x={-92} y={-60} width={184} height={176} rx={10} fill="#fff" stroke={NAVY} strokeWidth={5} />
      <Txt x={0} y={82} s={132} c={NAVY}>
        {k}
      </Txt>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.4) * 2}) scale(${s})`}>
      <path d="M-50 -110L0 -160L50 -110" fill="none" stroke={OE} strokeWidth={5} />
      <circle cy={-160} r={8} fill="url(#cGold)" stroke={OE} strokeWidth={3} />
      {page(Math.min(days, n + 1))}
      {f > 0.45 && n < days ? null : page(n)}
      <rect x={-98} y={-112} width={196} height={60} rx={12} fill={PINK} stroke={NAVY} strokeWidth={5} />
      <Txt x={0} y={-68} s={40}>
        DAY
      </Txt>
      {[-54, 54].map((d) => (
        <rect key={d} x={d - 6} y={-126} width={12} height={30} rx={6} fill="#fff" stroke={NAVY} strokeWidth={4} />
      ))}
      {[...Array(days)].map((_, i) => {
        const a = from + ((i + 0.45) / days) * (to - from),
          p = (t - a) / 1.1;
        if (p <= 0 || p >= 1 || i === days - 1) return null;
        return (
          <g key={i} transform={`translate(${-p * 520 - Math.sin(p * 5 + i) * 60} ${-Math.sin(p * 2.6) * 190 + p * p * 520}) rotate(${-p * 260}) scale(${1 - p * 0.35} ${Math.cos(p * 9) * 0.5 + 0.55})`} opacity={cl((1 - p) * 4)}>
            {page(i + 1)}
          </g>
        );
      })}
    </g>
  );
};
export const Note: React.FC<{x: number; y: number; s?: number; a?: number; c?: string; k?: number; o?: number}> = ({x, y, s = 1, a = 0, c = PINK, k = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    {k % 2 ? (
      <path d="M-28 20V-46L30 -58V10A15 12 0 1 1 18 -1V-34L-16 -27V20A15 12 0 1 1 -28 9Z" fill={c} />
    ) : (
      <path d="M-4 18V-58Q8 -38 28 -32Q32 -14 22 -2Q22 -20 8 -24V18A17 13 0 1 1 -4 6Z" fill={c} />
    )}
  </g>
);
/** two columns side by side. The animals ride on top, so up and down are plain to see. h 0..1 */
export type Col = {h: number; c: string; icon: any; name: string; way?: number};
export const Meter: React.FC<{t: number; x: number; y: number; s?: number; a: number; b?: number; cols: Col[]; H?: number}> = ({t, x, y, s = 1, a, b = 1e9, cols, H = 230}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.25, b)),
    W = cols.length * 190 + 50;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * p})`} strokeLinejoin="round">
      <rect x={-W / 2 + 6} y={-H - 142 + 9} width={W} height={H + 216} rx={34} fill="#2b3a6b" opacity=".18" />
      <rect x={-W / 2} y={-H - 142} width={W} height={H + 216} rx={34} fill="#fffdf6" stroke={NAVY} strokeWidth={6} />
      {cols.map((q, i) => {
        const X = -W / 2 + 120 + i * 190,
          h = Math.max(8, q.h * H);
        return (
          <g key={i} transform={`translate(${X} 0)`}>
            <rect x={-46} y={-H} width={92} height={H} rx={14} fill="#e6eefb" />
            <rect x={-46} y={-h} width={92} height={h} rx={14} fill={`url(#${q.c})`} stroke={NAVY} strokeWidth={5} />
            <rect x={-32} y={-h + 10} width={14} height={Math.max(0, h - 24)} rx={7} fill="#fff" opacity=".5" />
            <g transform={`translate(0 ${-h})`}>{q.icon}</g>
            <Txt x={0} y={48} s={q.name.length > 10 ? 28 : 33} c={NAVY}>
              {q.name}
            </Txt>
            {q.way !== undefined && q.way !== 0 && (
              <path transform={`translate(72 ${-H * 0.5 - q.way * (((t * 1.4) % 1) * 26 - 13)}) scale(1 ${q.way})`} d="M-9 24V0H-21L0 -30L21 0H9V24Z" fill={q.way > 0 ? '#f0803c' : '#4a9be0'} stroke={NAVY} strokeWidth={4.5} />
            )}
          </g>
        );
      })}
    </g>
  );
};
/** the wish: a comet of petals and stars along a curve */
export const Wish: React.FC<{t: number; a: number; b: number; c: Curve; n?: number}> = ({t, a, b, c, n = 22}) => {
  if (t < a || t > b + 0.7) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const q = (t - a - i * 0.022) / (b - a);
        if (q <= 0 || q >= 1.02) return null;
        const [x, y] = on(c, eio(cl(q))),
          k = 1 - i / n,
          j = (rnd(i) - 0.5) * 70 * (i / n);
        return i % 3 === 0 ? (
          <path key={i} d="M0 14Q-15 -6 0 -28Q15 -6 0 14Z" fill="url(#cPetal)" stroke={OP} strokeWidth={2.5} transform={`translate(${x + j} ${y + j * 0.8}) rotate(${t * 300 + i * 50}) scale(${k * 1.1 + 0.2})`} />
        ) : (
          <path key={i} d="M0 -1Q.12 -.12 1 0Q.12 .12 0 1Q-.12 .12 -1 0Q-.12 -.12 0 -1Z" fill={i % 2 ? '#ffe16a' : '#fff'} stroke="#f0a020" strokeWidth={0.05} transform={`translate(${x + j} ${y - j}) scale(${k * 34 + 6})`} />
        );
      })}
    </g>
  );
};
/** rings on the water */
export const Rings: React.FC<{t: number; x: number; y: number; r?: number; n?: number; o?: number}> = ({t, x, y, r = 220, n = 3, o = 0.7}) => (
  <g fill="none" stroke="#fff">
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.34 + i / n) % 1;
      return <ellipse key={i} cx={x} cy={y} rx={r * (0.5 + q * 0.8)} ry={r * (0.5 + q * 0.8) * 0.2} strokeWidth={4} opacity={o * Math.sin(q * Math.PI)} />;
    })}
  </g>
);
export const Sprayer: React.FC<{t: number; x: number; y: number; s?: number; on: number}> = ({t, x, y, s = 1, on: k}) => {
  const j = Math.abs(Math.sin(t * 5 + x)) * 6 * k;
  return (
    <g transform={`translate(${x} ${y - j}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <Shade r={62} y={j} />
      {k > 0 &&
        [...Array(12)].map((_, i) => {
          const q = (t * 0.9 + i / 12) % 1;
          return <circle key={i} cx={138 + q * 190} cy={-96 + (rnd(i) - 0.3) * 120 * q + q * 40} r={12 + q * 34} fill="#fff" opacity={0.75 * (1 - q) * k} />;
        })}
      <path d="M40 -26Q92 -14 88 -66L132 -98" fill="none" stroke={NAVY} strokeWidth={14} />
      <path d="M40 -26Q92 -14 88 -66L132 -98" fill="none" stroke="#7fc4ee" strokeWidth={6} />
      <path d="M124 -110L150 -98L132 -80Z" fill={GOLDY} stroke={NAVY} strokeWidth={5} />
      <path d={`M-30 -130L${-74} ${-150 + Math.sin(t * 10) * 22 * k}`} stroke={NAVY} strokeWidth={13} />
      <path d={`M-30 -130L${-74} ${-150 + Math.sin(t * 10) * 22 * k}`} stroke="#d4dfec" strokeWidth={6} />
      <rect x={-46} y={-140} width={92} height={140} rx={24} fill="url(#cBlue)" stroke={NAVY} strokeWidth={5.5} />
      <rect x={-22} y={-164} width={44} height={28} rx={9} fill={PINK} stroke={NAVY} strokeWidth={5} />
      <rect x={-46} y={-76} width={92} height={34} fill="#fff" stroke={NAVY} strokeWidth={4} />
      <path d="M-14 -59q14 -16 28 0q-14 16 -28 0" fill="#8fd94f" stroke="#1d4a28" strokeWidth={3} />
      <path d="M-30 -124V-88" stroke="#fff" strokeWidth={8} opacity=".7" />
    </g>
  );
};
/** an open lorry; what rides in it is up to you. Origin: the road under its middle */
export const Truck: React.FC<{t: number; x: number; y: number; s?: number; roll: number; children?: any}> = ({t, x, y, s = 1, roll, children}) => {
  const j = Math.sin(roll * 0.05) * 2.4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
      <ellipse rx={330} ry={18} fill="#2b3a6b" opacity=".22" stroke="none" />
      <g transform={`translate(0 ${j})`}>
        <g transform="translate(-90 -118)">{children}</g>
        <path d="M120 -60V-226H214Q236 -224 244 -200L268 -142Q312 -138 316 -108V-60Z" fill="url(#cTruck)" />
        <path d="M142 -150V-206H204Q216 -204 222 -190L236 -150Z" fill="#d9f3ff" />
        <path d="M156 -160L178 -200" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
        <circle cx={302} cy={-96} r={13} fill={GOLDY} />
        <path d="M-310 -168H110V-60H-310Z" fill="url(#cWood)" />
        <path d="M-310 -132H110M-310 -96H110M-206 -168V-60M-100 -168V-60M6 -168V-60" fill="none" strokeWidth={4.4} opacity=".65" />
        <rect x={-318} y={-66} width={640} height={22} rx={8} fill="#5b78c9" />
      </g>
      {[-214, -100, 224].map((w) => (
        <g key={w} transform={`translate(${w} -38) rotate(${roll * 1.5})`}>
          <circle r={40} fill="#4a5a88" />
          <circle r={21} fill="#fff" strokeWidth={4} />
          <path d="M-18 0H18M0 -18V18" strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};
export const Stamp: React.FC<{t: number; a: number; x: number; y: number; s?: number; children: string}> = ({t, a, x, y, s = 1, children}) => {
  if (t < a - 0.22) return null;
  const p = pr(t, a - 0.22, a, lin),
    w = children.length * 88 + 110;
  return (
    <g transform={`translate(${x} ${y}) rotate(-8) scale(${s * mix(3.2, 1, p)})`} opacity={cl(p * 2)}>
      <rect x={-w / 2} y={-104} width={w} height={208} rx={26} fill="#fff" fillOpacity=".93" stroke="#d8366a" strokeWidth={18} />
      <rect x={-w / 2 + 22} y={-82} width={w - 44} height={164} rx={14} fill="none" stroke="#d8366a" strokeWidth={6} />
      <Txt x={0} y={46} s={128} c="#d8366a">
        {children}
      </Txt>
    </g>
  );
};
/** gold balls of sugar, the food a leaf makes */
export const Sugar: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 34, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 34})`}>
    <Glow x={0} y={0} r={88} c="#fff3a0" o={0.9} />
    <circle r={34} fill="url(#cGold)" stroke="#b5700f" strokeWidth={5} />
    <path d="M-20 -12Q-12 -24 2 -25" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);
/** the little green cooks inside a leaf */
export const Cook: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; feel?: Feel; up?: number; lx?: number}> = ({t, x, y, s = 1, seed = 0, feel = 'joy', up = 0, lx = 0}) => {
  const j = Math.abs(sn(t, 0.9, rnd(seed))) * 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#1d5a30" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <Shade r={60} o={0.18} />
      <g transform={`translate(0 ${-j})`}>
        <path d={`M-50 -44Q-78 ${-50 - up * 30} ${-72} ${-34 - up * 74}M50 -44Q78 ${-50 - up * 30} 72 ${-34 - up * 74}`} fill="none" strokeWidth={8} />
        <rect x={-58} y={-92} width={116} height={84} rx={42} fill="url(#cFrog)" />
        <ellipse cx={-28} cy={-76} rx={16} ry={7} fill="#fff" opacity=".6" stroke="none" />
        <Eyes t={t} gap={17} y={-54} r={11} feel={feel} lx={lx} ink="#163f22" lid="#a9dc5e" seed={seed} />
        <path d="M-10 -34Q0 -29 10 -34Q8 -19 0 -19Q-8 -19 -10 -34Z" fill="#8c2f4a" strokeWidth={3.8} />
        <ChefHat x={0} y={-90} s={0.72} a={sn(t, 1.4, seed) * 5} />
      </g>
    </g>
  );
};
/** big words in this film's own colours: strong colour, white edge */
export const Say: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({c = '#e0387a', ...p}) => <Pop {...p} c={c} edge="#ffffff" />;
/** a soft puff of cloud: something has just gone, or just come */
export const Puff: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; d?: number; seed?: number}> = ({t, a, x, y, r = 200, n = 11, d = 0.8, seed = 0}) => {
  const p = (t - a) / d;
  if (p < 0 || p > 1) return null;
  const e = eo(p),
    blobs = [...Array(n)].map((_, i) => {
      const g = (i / n) * Math.PI * 2 + rnd(i + seed) * 0.5;
      return [x + Math.cos(g) * r * e * (0.7 + 0.4 * rnd(i * 3 + seed)), y + Math.sin(g) * r * 0.74 * e * (0.7 + 0.4 * rnd(i * 4 + seed)), r * 0.4 * (1 - p) * (0.6 + 0.6 * rnd(i * 5 + seed))];
    });
  return (
    <g>
      {blobs.map(([cx, cy, q], i) => <circle key={i} cx={cx} cy={cy} r={q + 5 * (1 - p)} fill="#e79abb" />)}
      {blobs.map(([cx, cy, q], i) => <circle key={i} cx={cx} cy={cy} r={q} fill="#fff6fa" />)}
      {[...Array(7)].map((_, i) => {
        const g = i * 0.9 + 0.4;
        return <path key={i} d="M0 14Q-15 -6 0 -28Q15 -6 0 14Z" fill={i % 2 ? GOLDY : '#ff9fbf'} transform={`translate(${x + Math.cos(g) * r * 1.35 * e} ${y + Math.sin(g) * r * e + p * p * r * 0.5}) rotate(${g * 57 + p * 200}) scale(${(r / 200) * (1 - p) * 1.4})`} />;
      })}
    </g>
  );
};
/** a fat arrow, up (way 1) or down (way -1) */
export const Way: React.FC<{t: number; a: number; x: number; y: number; way: number; s?: number}> = ({t, a, x, y, way, s = 1}) => {
  const p = popIn(t, a);
  return p <= 0 ? null : <path transform={`translate(${x} ${y - way * (((t * 1.3) % 1) * 24 - 12)}) scale(${s * p} ${s * p * way})`} d="M-26 70V0H-62L0 -78L62 0H26V70Z" fill={way > 0 ? '#ff9440' : '#4aa6ec'} stroke="#fff" strokeWidth={12} paintOrder="stroke" strokeLinejoin="round" />;
};
