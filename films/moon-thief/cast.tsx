// The cast, props and sets of this film. People and places are painted (pictures.json); the Moon, the Sun, the Earth, the thief and the orange are drawn here so they can act and be lit properly.
import React, {useId} from 'react';
import {Eye, Face, Glow, Pic, Spark, Txt, back, blink, cl, eio, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INKY = '#1c1226'; // the dark outline of the painted girl
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const useKey = () => 'k' + useId().replace(/[^a-zA-Z0-9]/g, '');
const girl = {skin: '#cc8b5a', brow: '#1f1a1c', size: 1.3};
const PEOPLE = {
  magnify: {face: [582, 262, 42], ...girl, tilt: 6},
  accuse: {face: [556, 250, 42], ...girl},
  lookup: {face: [312, 214, 40], ...girl, tilt: -10},
  shrug: {face: [497, 262, 48], ...girl},
  cheer: {face: [344, 290, 44], ...girl, tilt: 6},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'shrug');

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="mMoon" cx=".42" cy=".36" r=".75">
      <stop offset="0" stopColor="#fffbe6" />
      <stop offset=".6" stopColor="#f6e9c0" />
      <stop offset="1" stopColor="#d9c290" />
    </radialGradient>
    <radialGradient id="mOrange" cx=".45" cy=".4" r=".7">
      <stop offset="0" stopColor="#ffc264" />
      <stop offset=".55" stopColor="#ff9a2a" />
      <stop offset="1" stopColor="#ee7314" />
    </radialGradient>
    <radialGradient id="mSea" cx=".42" cy=".36" r=".75">
      <stop offset="0" stopColor="#7fd6ee" />
      <stop offset=".6" stopColor="#3595c4" />
      <stop offset="1" stopColor="#1d5f96" />
    </radialGradient>
    <radialGradient id="mSun" cx=".42" cy=".38" r=".7">
      <stop offset="0" stopColor="#fff9cf" />
      <stop offset=".55" stopColor="#ffd84a" />
      <stop offset="1" stopColor="#ff9f1f" />
    </radialGradient>
    <linearGradient id="mThief" x1="0" x2=".8" y1="0" y2="1">
      <stop offset="0" stopColor="#6a5cc0" />
      <stop offset=".45" stopColor="#3d3387" />
      <stop offset="1" stopColor="#1c1648" />
    </linearGradient>
    <linearGradient id="mHat" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#4b4a6e" />
      <stop offset="1" stopColor="#17162c" />
    </linearGradient>
    <linearGradient id="mPlum" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ac5c80" />
      <stop offset=".45" stopColor="#954867" />
      <stop offset="1" stopColor="#70314d" />
    </linearGradient>
    <linearGradient id="mBrass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#8d5712" />
      <stop offset=".35" stopColor="#ffe9a0" />
      <stop offset="1" stopColor="#a5681a" />
    </linearGradient>
    <linearGradient id="mWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a8693c" />
      <stop offset="1" stopColor="#5e331b" />
    </linearGradient>
    <linearGradient id="mOwl" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#b98a5c" />
      <stop offset="1" stopColor="#6b4329" />
    </linearGradient>
    <linearGradient id="mGlass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#dff6ff" stopOpacity=".6" />
      <stop offset=".5" stopColor="#a9dcf5" stopOpacity=".14" />
      <stop offset="1" stopColor="#dff6ff" stopOpacity=".34" />
    </linearGradient>
  </defs>
);

/* ---- LIGHT. The one rule of the film: half of a ball is lit, and we see part of that half.
   p = phase, 0 to 1: 0 new, .25 first half Moon (lit on the right), .5 full, .75 last half Moon (lit on the left), 1 new again.
   The edge of the light is half an ellipse whose width is cos(2 pi p) of the radius. ---- */
const TAU = Math.PI * 2;
/** the unlit part of a ball of radius r in phase p; `soft` moves the edge a little */
export const darkPath = (r: number, p0: number, soft = 0) => {
  const p = ((p0 % 1) + 1) % 1,
    wax = p < 0.5,
    e = cl(Math.cos(TAU * p) * (wax ? 1 : 1) * r + soft * Math.abs(Math.sin(TAU * p)), -r, r);
  // waxing: the left edge of the disc is dark, up to an edge that crosses the middle at x = e
  const d = `M0 ${-r}A${r} ${r} 0 0 0 0 ${r}A${Math.max(0.01, Math.abs(e))} ${r} 0 0 ${e > 0 ? 0 : 1} 0 ${-r}Z`;
  return {d, flip: !wax};
};
/** the night side, with a soft edge. rot turns the direction of the light (0: from the right when waxing) */
const Night: React.FC<{r: number; p: number; rot?: number; c: string; o?: number; soft?: number}> = ({r, p, rot = 0, c, o = 0.93, soft = 0.05}) => {
  const n = 11,
    a = 1 - Math.pow(1 - o, 1 / n);
  return (
    <g transform={`rotate(${rot})`}>
      {[...Array(n)].map((_, i) => {
        const {d, flip} = darkPath(r, p, ((i - (n - 1) / 2) * r * soft * 4) / (n - 1));
        return <path key={i} d={d} transform={flip ? 'scale(-1 1)' : undefined} fill={c} opacity={a} />;
      })}
    </g>
  );
};

const MARIA = ['M-58 -34Q-44 -66 -12 -58Q10 -50 2 -28Q-8 -8 -30 -12Q-58 -10 -58 -34Z', 'M14 -52Q36 -64 52 -44Q56 -24 38 -20Q18 -22 14 -52Z', 'M40 -8Q62 -14 70 6Q66 26 48 22Q36 10 40 -8Z', 'M-70 4Q-50 -6 -40 10Q-36 34 -54 42Q-76 32 -70 4Z'];
const PITS = [[-26, 52, 13], [10, 66, 8], [34, 46, 10], [-4, 34, 6], [66, -26, 6], [-78, -12, 6], [16, 8, 7], [58, 40, 6], [-14, -78, 7], [-50, 62, 6], [28, -76, 5], [78, 12, 5]];
/** the Moon: lit for phase p, wherever it is used in the film */
export const Moon: React.FC<{t: number; x: number; y: number; r: number; p: number; rot?: number; mood?: Mood; lx?: number; ly?: number; glow?: number; night?: number; face?: number; seed?: number; tilt?: number; shut?: number; nightC?: string; ringC?: string; children?: any}> = ({
  t, x, y, r, p, rot = 0, mood, lx = 0, ly = 0, glow = 1, night = 0.93, face = 1, seed = 2, tilt = 0, shut = 0, nightC = '#0f1c3a', ringC = '#2f3f63', children,
}) => {
  const k = useKey(),
    lit = (1 - Math.cos(TAU * p)) / 2,
    {d, flip} = darkPath(100, p);
  if (r <= 0) return null;
  return (
    <g>
      <Glow x={x} y={y} r={r * 2.6} c="#fff0b8" o={glow * lit * (0.62 + 0.05 * sn(t, 3))} />
      <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
        <clipPath id={k}>
          <circle r={100} />
        </clipPath>
        <clipPath id={k + 'd'}>
          <path d={d} transform={`rotate(${rot})${flip ? ' scale(-1 1)' : ''}`} />
        </clipPath>
        <circle r={101} fill={nightC} stroke={ringC} strokeWidth={3} />
        <g clipPath={`url(#${k})`}>
          <g transform={`rotate(${tilt})`}>
            <circle r={101} fill="url(#mMoon)" />
            {MARIA.map((m, i) => (
              <path key={i} d={m} fill="#d3bd8c" opacity={0.75} />
            ))}
            {PITS.map(([a, b, q], i) => (
              <g key={i} transform={`translate(${a} ${b})`}>
                <circle r={q} fill="#cdb585" />
                <path d={`M${-q} 0A${q} ${q} 0 0 1 ${q * 0.7} ${-q * 0.7}`} stroke="#a58c5e" strokeWidth={2.2} fill="none" strokeLinecap="round" />
                <path d={`M${q * 0.95} ${q * 0.3}A${q} ${q} 0 0 1 ${-q * 0.5} ${q * 0.87}`} stroke="#fffdf0" strokeWidth={2.4} fill="none" strokeLinecap="round" />
              </g>
            ))}
            {mood && (
              <g opacity={face}>
                <Face t={t} r={96} mood={mood} lx={lx} ly={ly} skin="#f3e4b8" ink="#4a3418" seed={seed} gap={0.34} shut={shut} />
              </g>
            )}
          </g>
          <Night r={101} p={p} rot={rot} c={nightC} o={night} />
          {mood && face > 0.5 && (
            <g clipPath={`url(#${k}d)`} opacity={0.62}>
              <g transform={`rotate(${tilt})`}>
                <Face t={t} r={96} mood={mood} lx={lx} ly={ly} skin="#1c2a4c" ink="#8fa4d4" seed={seed} gap={0.34} shut={shut} />
              </g>
            </g>
          )}
          {children}
        </g>
        <circle r={100} fill="none" stroke="#fffbe0" strokeWidth={2.5} opacity={0.25 * lit} />
      </g>
    </g>
  );
};
/** the orange, lit by exactly the same rule */
export const Orange: React.FC<{t: number; x: number; y: number; r: number; p: number; rot?: number; mood?: Mood; leaf?: boolean; glow?: number; night?: number; lx?: number; ly?: number}> = ({t, x, y, r, p, rot = 0, mood, leaf = true, glow = 0, night = 0.86, lx = 0, ly = 0}) => {
  const k = useKey();
  if (r <= 0) return null;
  return (
    <g>
      {glow > 0 && <Glow x={x} y={y} r={r * 2.3} c="#ffb648" o={glow} />}
      <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
        <clipPath id={k}>
          <circle r={100} />
        </clipPath>
        <circle r={103} fill="url(#mOrange)" stroke="#3a1505" strokeWidth={7} />
        <g clipPath={`url(#${k})`}>
          {[...Array(46)].map((_, i) => {
            const a = rnd(i) * TAU,
              q = Math.sqrt(rnd(i * 3.7)) * 92;
            return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={2.6} fill="#d9660c" opacity={0.6} />;
          })}
          {mood && <Face t={t} r={100} mood={mood} lx={lx} ly={ly} skin="#ff9a2a" ink="#4a1a04" seed={4} gap={0.34} />}
          <Night r={102} p={p} rot={rot} c="#2a0f0a" o={night} soft={0.06} />
        </g>
        {leaf && (
          <g stroke="#1d3a12" strokeWidth={5} strokeLinejoin="round">
            <path d="M0 -96Q-4 -116 6 -128" stroke="#4a3418" strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d="M6 -122Q34 -158 82 -138Q62 -104 6 -122Z" fill="#4f9a3a" />
            <path d="M10 -122Q40 -134 70 -136" fill="none" strokeWidth={3} />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---- the Earth. The Sun's side is chosen with rot: 180 means the Sun is on the left, 0 on the right ---- */
export const Earth: React.FC<{t: number; x: number; y: number; r: number; rot?: number; mood?: Mood; lx?: number; ly?: number; spin?: number; night?: number; turn?: number; pinIndia?: boolean; shut?: number}> = ({t, x, y, r, rot = 180, mood, lx = 0, ly = 0, night = 0.72, turn = 0, shut = 0}) => {
  const k = useKey();
  if (r <= 0) return null;
  return (
    <g>
      <Glow x={x} y={y} r={r * 1.75} c="#6fd0ff" o={0.5} />
      <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
        <clipPath id={k}>
          <circle r={100} />
        </clipPath>
        <circle r={102} fill="url(#mSea)" stroke="#0f2c4a" strokeWidth={5} />
        <g clipPath={`url(#${k})`}>
          <g transform={`rotate(${turn})`} strokeLinejoin="round">
            <g fill="#67b85c" stroke="#3d7f42" strokeWidth={3}>
              <path d="M-104 -20Q-76 -34 -58 -20Q-46 -6 -36 2Q-46 14 -52 34Q-60 64 -74 60Q-94 34 -104 -20Z" />
              <path d="M-98 -36Q-64 -92 0 -102Q62 -92 88 -52Q90 -30 70 -22Q62 0 52 -4Q46 16 40 4Q36 -12 26 -14Q18 -10 12 4Q6 26 0 30Q-9 14 -15 -8Q-26 -16 -34 -14Q-44 -4 -52 -12Q-60 -26 -98 -36Z" />
              <path d="M42 46Q58 30 78 42Q82 60 62 64Q44 62 42 46Z" />
              <circle cx={8} cy={37} r={3.4} />
              <path d="M44 18q10 4 16 12q-10 0 -16 -12Z" />
            </g>
            <path d="M-70 -48Q-40 -74 0 -78Q-30 -58 -40 -40Q-56 -36 -70 -48Z" fill="#d9c27a" opacity=".7" />
            <path d="M-120 78Q0 64 120 82V120H-120Z" fill="#f4fbff" />
          </g>
          <g fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".62">
            {[[-60, 0.6], [22, 1], [52, 0.8], [-22, 0.5]].map(([yy, v], i) => {
              const q = ((((t * 7 * v + i * 71) % 260) + 260) % 260) - 130;
              return <path key={i} d={`M${q} ${yy}q14 -7 28 0t26 0`} />;
            })}
          </g>
          {mood && (
            <g transform="translate(0 6)">
              <Face t={t} r={104} mood={mood} lx={lx} ly={ly} skin="#4fa8cf" ink="#0f2c4a" seed={6} gap={0.36} shut={shut} />
            </g>
          )}
          <Night r={102} p={0.25} rot={rot} c="#081430" o={night} soft={0.09} />
        </g>
        <circle r={104} fill="none" stroke="#bfeaff" strokeWidth={4} opacity=".55" />
      </g>
    </g>
  );
};

/* ---- the Sun ---- */
export const Sun: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood; lx?: number; ly?: number; glow?: number}> = ({t, x, y, r, mood = 'happy2', lx = 0, ly = 0, glow = 1}) =>
  r <= 0 ? null : (
    <g>
      <Glow x={x} y={y} r={r * 3.4} c="#ffcf5a" o={glow * (0.9 + 0.06 * sn(t, 1.9))} />
      <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
        {[0, 1].map((j) => (
          <g key={j} transform={`rotate(${t * (j ? -9 : 12)})`} fill={j ? '#ffb52e' : '#ff8f1f'} stroke={j ? 'none' : '#b8560a'} strokeWidth={4} strokeLinejoin="round">
            {[...Array(12)].map((_, i) => {
              const h = 134 + 16 * sn(t, 1.3, i * 0.37 + j * 0.2) - j * 8;
              return <path key={i} transform={`rotate(${i * 30 + j * 15})`} d={`M-26 -84Q-16 ${-h * 0.86} 4 ${-h}Q12 ${-h * 0.82} 26 -84Z`} />;
            })}
          </g>
        ))}
        <circle r={100} fill="url(#mSun)" stroke="#b8560a" strokeWidth={5} />
        <path d="M-78 -34A84 84 0 0 1 -26 -80" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".8" />
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * 56} cy={22} rx={15} ry={9} fill="#ff7a3a" opacity=".55" />
        ))}
        <Face t={t} r={104} mood={mood} lx={lx} ly={ly} skin="#ffd84a" ink="#5a2404" seed={1} gap={0.32} />
      </g>
    </g>
  );

/* ---- places: like <Place>, but the painting can be mirrored (so that light comes from the right side) and things can stand in it ---- */
const see = (v: View, d: number) => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl((v.cx - 960) * d, -X, X), cy: 540 + cl((v.cy - 540) * d, -Y, Y)};
};
/** where a point of a Stage lands on the screen */
export const spot = (v: View, x: number, y: number, d = 1): P => {
  const f = see(v, d);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
export const Stage: React.FC<{id: string; v: View; d?: number; flip?: boolean; lit?: number; dark?: number; darkC?: string; children?: any}> = ({id, v, d = 1, flip, lit = 0, dark = 0, darkC = '#060a1e', children}) => {
  const f = see(v, d);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <g transform={flip ? 'translate(1920 0) scale(-1 1)' : undefined}>
        <Pic id={id} x={-96} y={-54} w={2112} />
        {lit > 0 && <Pic id={id + '_lit'} x={-96} y={-54} w={2112} op={lit} />}
      </g>
      {dark > 0 && <rect x={-100} y={-60} width={2120} height={1200} fill={darkC} opacity={dark} />}
      {children}
    </g>
  );
};
/** big soft leaves close to the camera */
export const Leaves: React.FC<{t: number; x: number; y: number; s?: number; c?: string; flip?: boolean}> = ({t, x, y, s = 1, c = '#071521', flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={c}>
    {[-62, -38, -14, 12, 38, 60].map((a, i) => (
      <path key={i} transform={`rotate(${a + sn(t, 3.4, i * 0.17) * 3})`} d={`M0 0Q${-46 - i * 3} -150 0 ${-290 - rnd(i) * 90}Q${44 + i * 2} -150 0 0Z`} />
    ))}
  </g>
);

/* ---- the thief: a bag of darkness with a hat, a mask and a napkin. It comes at the Moon from the right ---- */
export const Thief: React.FC<{t: number; x: number; y: number; s?: number; open?: number; look?: number; ly?: number; mood?: 'sly' | 'shock' | 'full'; a?: number; o?: number; fat?: number; flip?: boolean; hat?: boolean; fork?: boolean}> = ({
  t, x, y, s = 1, open = 0, look = -0.7, ly = 0, mood = 'sly', a = 0, o = 1, fat = 0, flip, hat = true, fork = true,
}) => {
  if (s <= 0 || o <= 0) return null;
  const w = 1 + fat * 0.26,
    k = (i: number) => sn(t, 1.5, i * 0.23) * 9,
    m = open * 74;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.1) * 6 * s}) rotate(${a + sn(t, 2.7) * 2}) scale(${flip ? -s : s} ${s})`} opacity={o} stroke="#0c0a24" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`scale(${w} 1)`}>
        <path
          d={`M-66 -54Q-78 -122 0 -126Q80 -122 74 -50Q92 12 ${96 + k(1)} 96Q80 ${120 + k(2)} 58 98Q42 ${132 + k(3)} 18 104Q0 ${138 + k(4)} -22 104Q-46 ${130 + k(5)} -58 96Q-82 ${118 + k(6)} ${-94 + k(7)} 88Q-90 10 -66 -54Z`}
          fill="url(#mThief)"
        />
        <path d="M-58 -52Q-66 -104 -8 -112" stroke="#a59bf0" strokeWidth={7} fill="none" opacity=".75" />
        {fat > 0.2 && <path d="M-34 74q34 20 68 0" stroke="#a59bf0" strokeWidth={5} fill="none" opacity={fat} />}
      </g>
      {/* napkin */}
      <g transform={`translate(-4 ${34 + m * 0.5})`}>
        <path d="M-52 0Q0 22 52 0Q36 40 2 74Q-34 42 -52 0Z" fill="#fff7e2" strokeWidth={4.5} />
        <path d="M-32 14L14 58M-6 14L26 42M34 12L-14 58M8 14L-28 42" stroke="#ef6a55" strokeWidth={5} opacity=".8" />
      </g>
      {/* mouth */}
      {open > 0.05 ? (
        <g transform="translate(-12 -4)">
          <path d={`M-50 0Q-10 -14 46 0Q50 ${m} 0 ${m + 8}Q-54 ${m} -50 0Z`} fill="#5a1030" strokeWidth={5} />
          <path d={`M-22 ${m * 0.86}Q0 ${m * 0.45} 24 ${m * 0.86}Q0 ${m + 4} -22 ${m * 0.86}Z`} fill="#ff6a6a" stroke="none" />
          <path d="M-46 0L-34 16L-22 -3L-8 16L6 -4L20 15L32 -2L42 3Q-4 -14 -46 0Z" fill="#fffdf0" strokeWidth={3} />
        </g>
      ) : mood === 'full' ? (
        <ellipse cx={-14} cy={10} rx={11} ry={9} fill="#5a1030" strokeWidth={4} />
      ) : mood === 'shock' ? (
        <ellipse cx={-12} cy={14} rx={13} ry={17} fill="#5a1030" strokeWidth={4} />
      ) : (
        <g>
          <path d="M-52 2Q-12 34 34 -2Q26 32 -14 34Q-42 32 -52 2Z" fill="#fffdf0" strokeWidth={5} />
          <path d="M-32 13V28M-14 17V33M6 15V31" strokeWidth={3} />
        </g>
      )}
      {/* mask and eyes */}
      <path d="M-70 -56Q-40 -78 -8 -66Q36 -80 74 -54Q78 -20 40 -18Q8 -20 -6 -34Q-20 -16 -50 -18Q-78 -26 -70 -56Z" fill="#0c0a1c" strokeWidth={4} />
      {[-36, 28].map((d, i) => (
        <g key={d} transform={`translate(${d} -44)`}>
          <ellipse rx={mood === 'shock' ? 20 : 17} ry={mood === 'shock' ? 20 : 13} fill="#fffbe0" stroke="none" />
          {mood === 'full' || blink(t, 3) > 0.6 ? (
            <path d="M-19 -14H19V3Q0 -8 -19 3Z" fill="#3d3387" stroke="none" />
          ) : null}
          <circle cx={look * 8} cy={ly * 6} r={mood === 'shock' ? 5 : 7} fill="#0c0a1c" stroke="none" />
          {mood === 'sly' && open < 0.4 && <path d={i ? 'M-20 -16L22 -20L22 -10L-20 -3Z' : 'M20 -16L-22 -20L-22 -10L20 -3Z'} fill="#0c0a1c" stroke="none" />}
        </g>
      ))}
      {/* hat */}
      {hat && (
        <g transform={`translate(2 -98) rotate(${-7 - open * 12})`}>
          <path d="M-50 -2Q-52 -74 -26 -80Q-4 -64 24 -80Q52 -74 52 -2Z" fill="url(#mHat)" />
          <path d="M-51 -22Q0 -8 52 -22V-2Q0 12 -50 -2Z" fill="#ef6a55" strokeWidth={4} />
          <path d="M-98 4Q-60 -14 0 -4Q60 -14 100 4Q60 26 0 22Q-60 26 -98 4Z" fill="url(#mHat)" />
          <path d="M-36 -66Q-42 -46 -42 -34" stroke="#8b8ab8" strokeWidth={5} fill="none" opacity=".7" />
        </g>
      )}
      {/* gloves with a fork and a knife */}
      {fork &&
        [-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * (86 + fat * 18)} ${24 + sn(t, 1.1, d * 0.2) * 6 - open * 22}) rotate(${d * 16 + open * d * 20})`}>
            {d < 0 ? (
              <path d="M0 0V-46M-13 -84V-60Q-13 -46 0 -46Q13 -46 13 -60V-84M0 -84V-50" stroke="#dfe8f0" strokeWidth={7} fill="none" />
            ) : (
              <path d="M-5 0V-86Q16 -72 13 -36L6 -30V0Z" fill="#dfe8f0" strokeWidth={4} />
            )}
            <circle r={19} fill="#fffdf0" strokeWidth={4.5} />
            <path d="M-12 -7h22M-12 4h22" strokeWidth={3} />
          </g>
        ))}
    </g>
  );
};
/** crumbs of moonlight that fly off a bite */
export const Crumbs: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; seed?: number; c?: string}> = ({t, a, x, y, n = 16, v = 520, seed = 0, c = '#fff0b8'}) => {
  const d = t - a;
  if (d < 0 || d > 1.5) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = -0.9 + (rnd(i + seed) - 0.5) * 3.6,
          q = v * (0.4 + 0.7 * rnd(i * 3 + seed)),
          z = 6 + 15 * rnd(i * 7 + seed);
        return (
          <path
            key={i}
            d="M-1 -.6L.2 -1L1 -.2L.6 .9L-.6 .8Z"
            transform={`translate(${x + Math.cos(g) * q * d} ${y + Math.sin(g) * q * d + 560 * d * d}) rotate(${d * 400 * (rnd(i * 5) - 0.5)}) scale(${z})`}
            fill={c}
            stroke="#8a6a30"
            strokeWidth={0.22}
            opacity={cl((1.5 - d) * 2.4)}
          />
        );
      })}
    </g>
  );
};
/* the night constable: an owl who sleeps on duty, beside a telephone that nobody rings */
export const Owl: React.FC<{t: number; x: number; y: number; s?: number; awake?: number; look?: number}> = ({t, x, y, s = 1, awake = 0, look = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={80} ry={9} fill="#050818" opacity=".5" stroke="none" />
    <g transform={`scale(${1 + sn(t, 3.2) * 0.012} ${1 - sn(t, 3.2) * 0.016})`}>
      <path d="M-26 0l-10 8M-20 0l0 10M-14 0l10 8M26 0l10 8M20 0l0 10M14 0l-10 8" stroke="#e0a030" strokeWidth={7} />
      <path d="M-62 -40Q-74 -150 0 -156Q74 -150 62 -40Q54 0 0 0Q-54 0 -62 -40Z" fill="url(#mOwl)" />
      <path d="M-36 -44Q-40 -84 0 -88Q40 -84 36 -44Q28 -8 0 -8Q-28 -8 -36 -44Z" fill="#f0d9ae" strokeWidth={3} />
      <path d="M-20 -62q7 8 14 0m4 0q7 8 14 0M-26 -42q7 8 14 0m5 0q7 8 14 0m5 0q7 8 14 0M-16 -24q7 8 14 0m4 0q7 8 14 0" stroke="#b98a5c" strokeWidth={3.5} fill="none" />
      <path d="M-60 -96Q-88 -60 -64 -22Q-46 -44 -50 -84Z" fill="#8a5a38" />
      <path d="M60 -96Q88 -60 64 -22Q46 -44 50 -84Z" fill="#8a5a38" />
      {[-26, 26].map((d) => (
        <g key={d} transform={`translate(${d} -116)`}>
          <circle r={27} fill="#f6e6c4" strokeWidth={4} />
          {awake > 0.5 ? <circle cx={look * 8} r={13} fill="#2a1a10" stroke="none" /> : <path d="M-14 0Q0 12 14 0" fill="none" strokeWidth={5} />}
        </g>
      ))}
      <path d="M-9 -106L0 -88L9 -106Q0 -114 -9 -106Z" fill="#e0a030" strokeWidth={4} />
      {/* khaki cap */}
      <g transform={`translate(0 -142) rotate(${awake > 0.5 ? 0 : 7})`}>
        <path d="M-66 -10Q-72 -50 0 -54Q72 -50 66 -10Z" fill="#c9a865" />
        <path d="M-58 -14H58V6H-58Z" fill="#b0402f" />
        <path d="M-46 6Q0 26 46 6Q32 0 0 0Q-32 0 -46 6Z" fill="#2a1a10" />
        <circle cy={-28} r={10} fill="#ffd23a" strokeWidth={3} />
      </g>
    </g>
    {awake < 0.5 &&
      [0, 1, 2].map((i) => {
        const q = (t * 0.42 + i / 3) % 1;
        return (
          <g key={i} stroke="none">
            <Txt x={56 + q * 60} y={-170 - q * 100} s={30 + q * 34} o={Math.sin(q * Math.PI)}>
              z
            </Txt>
          </g>
        );
      })}
  </g>
);
export const Phone: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={2} rx={66} ry={7} fill="#050818" opacity=".5" stroke="none" />
    <path d="M-58 0Q-56 -46 -30 -58H30Q56 -46 58 0Z" fill="#c93d33" />
    <circle cy={-28} r={19} fill="#fff3d8" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <circle key={i} cx={Math.cos(i) * 12} cy={-28 + Math.sin(i) * 12} r={2.6} fill={INKY} stroke="none" />
    ))}
    <path d="M-66 -62Q-70 -88 -40 -86Q0 -96 40 -86Q70 -88 66 -62Q50 -54 38 -66Q0 -74 -38 -66Q-50 -54 -66 -62Z" fill="#ef6a55" />
    {/* a spider has moved in */}
    <g stroke="#e8f0ff" strokeWidth={2} fill="none" opacity=".75">
      <path d="M58 -72L100 -4M58 -72L74 0M58 -72L122 -30M66 -46Q80 -46 86 -56M70 -24Q88 -26 100 -42" />
    </g>
    <g transform={`translate(110 ${-60 + sn(t, 2.4) * 14})`}>
      <path d="M0 -60V0" stroke="#e8f0ff" strokeWidth={2} />
      <circle r={8} fill="#1c1226" strokeWidth={0} />
      <path d="M-14 -6l8 4M14 -6l-8 4M-14 6l8 -3M14 6l-8 -3" strokeWidth={2.5} />
    </g>
  </g>
);

/* ---- the shadow of the Earth: a rare, polite visitor. R = its radius (about 2.7 Moons) ---- */
export const Visitor: React.FC<{t: number; x: number; y: number; R: number; o?: number; lx?: number; tip?: number; shut?: number}> = ({t, x, y, R, o = 1, lx = 0.6, tip = 0, shut = 0}) => {
  const k = useKey();
  return (
    <g transform={`translate(${x} ${y}) scale(${R / 300})`} opacity={o}>
      <radialGradient id={k}>
        <stop offset="0" stopColor="#3a1d3a" stopOpacity=".78" />
        <stop offset=".86" stopColor="#2a1430" stopOpacity=".66" />
        <stop offset="1" stopColor="#2a1430" stopOpacity="0" />
      </radialGradient>
      <circle r={308} fill={`url(#${k})`} />
      <circle r={296} fill="none" stroke="#d9a0b8" strokeWidth={4} strokeDasharray="3 15" strokeLinecap="round" opacity=".55" transform={`rotate(${t * 4})`} />
      <g stroke="#0c0716" strokeLinejoin="round" strokeLinecap="round">
        <g transform="translate(-40 -60) scale(1.5)">
          <Face t={t} r={100} mood="calm" lx={lx} skin="#3a1d3a" ink="#f0d9e4" seed={9} gap={0.36} shut={shut} />
          <circle cx={36} cy={-7} r={25} fill="#dff6ff" fillOpacity=".16" stroke="#ffd23a" strokeWidth={5} />
          <path d="M60 2Q76 40 62 74" stroke="#ffd23a" strokeWidth={3} fill="none" />
          <path d="M0 24Q-14 10 -40 20Q-52 26 -58 14Q-54 42 -28 40Q-10 38 0 28Q10 38 28 40Q54 42 58 14Q52 26 40 20Q14 10 0 24Z" fill="#f0d9e4" stroke="none" />
        </g>
        <g transform={`translate(-40 ${-196 - tip * 14}) rotate(${-10 - tip * 22}) scale(.8)`} strokeWidth={9}>
          <path d="M-86 0Q-92 -120 -98 -172Q0 -204 98 -172Q92 -120 86 0Z" fill="url(#mHat)" />
          <path d="M-88 -42Q0 -20 88 -42L86 0Q0 22 -86 0Z" fill="#c8502c" />
          <path d="M-160 4Q-80 -22 0 -4Q80 -22 160 4Q84 42 0 34Q-84 42 -160 4Z" fill="url(#mHat)" />
          <path d="M-74 -150Q-70 -90 -68 -64" stroke="#8b8ab8" strokeWidth={9} fill="none" opacity=".7" />
        </g>
        <g transform={`translate(-30 104)`} strokeWidth={7}>
          <path d="M0 0L-70 -34Q-82 0 -70 34ZM0 0L70 -34Q82 0 70 34Z" fill="#c8502c" />
          <circle r={18} fill="#e8794f" />
        </g>
      </g>
    </g>
  );
};

/* ---- her lamp: a round paper lamp on a pile of books, so that it is higher than her head. x, y = the table top under it ---- */
export const GLOBE = 418; // how far above the table the middle of the lamp is
export const SunLamp: React.FC<{t: number; x: number; y: number; on: number; mood?: Mood; lx?: number; ly?: number; rays?: number; crown?: number}> = ({t, x, y, on, mood = 'happy2', lx = 0, ly = 0.2, rays = 1, crown = 0}) => (
  <g transform={`translate(${x} ${y})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
    {[['#2f7f86', 176, 6], ['#c8502c', 158, -8], ['#e0a030', 170, 4], ['#35528f', 150, -4], ['#8c4a68', 162, 5]].map(([c, w, dx], i) => (
      <g key={i} transform={`translate(${dx} ${-42 - i * 41})`}>
        <rect x={-(w as number) / 2} width={w as number} height={41} rx={6} fill={c as string} />
        <rect x={-(w as number) / 2 + 12} y={8} width={(w as number) - 12} height={25} fill="#fff1cf" strokeWidth={2.5} />
        <path d={`M${-(w as number) / 2 + 16} 16H${(w as number) / 2 - 4}M${-(w as number) / 2 + 16} 24H${(w as number) / 2 - 4}`} stroke="#c9ae7a" strokeWidth={2} />
        <rect x={-(w as number) / 2} y={0} width={w as number} height={9} rx={4} fill={c as string} strokeWidth={2.5} />
      </g>
    ))}
    <path d="M-54 -205Q-50 -226 -12 -232L-8 -346H8L12 -232Q50 -226 54 -205Z" fill="url(#mBrass)" />
    <g transform={`translate(0 ${-GLOBE})`}>
      <g stroke="none">{on > 0 && <Glow x={0} y={0} r={430 * rays} c="#ffd76a" o={on * (0.8 + 0.04 * sn(t, 1.7))} />}</g>
      {crown > 0 &&
        [...Array(14)].map((_, i) => (
          <path key={i} transform={`rotate(${i * (360 / 14) + t * 10}) scale(${crown})`} d={`M-13 -88L0 ${-122 - 10 * sn(t, 1.2, i * 0.3)}L13 -88Z`} fill="#ffb52e" stroke="#b8560a" strokeWidth={3} />
        ))}
      <circle r={80} fill={on > 0.5 ? 'url(#mSun)' : '#b9ad92'} stroke={on > 0.5 ? '#b8560a' : INKY} strokeWidth={4.5} />
      {[-0.62, -0.25, 0.25, 0.62].map((q) => (
        <path key={q} d={`M${-80 * Math.sqrt(1 - q * q)} ${q * 80}Q0 ${q * 80 + 14} ${80 * Math.sqrt(1 - q * q)} ${q * 80}`} stroke={on > 0.5 ? '#f0a02a' : '#8c8168'} strokeWidth={2} fill="none" opacity=".7" />
      ))}
      <g stroke="none">
        <Face t={t} r={84} mood={mood} lx={lx} ly={ly} skin={on > 0.5 ? '#ffd84a' : '#b9ad92'} ink="#5a2404" seed={1} gap={0.33} shut={on > 0.5 ? 0 : 1} />
      </g>
    </g>
  </g>
);

/* ---- the girl with the orange. Her painted arm is replaced by one that can move, and her orange by one that is lit properly ---- */
const HW = 972,
  HH = 1639,
  RULER = 1666,
  SH: P = [488, 452],
  ARM = 352;
const wrist = (arm: number): P => [SH[0] + Math.cos((arm * Math.PI) / 180) * ARM, SH[1] - Math.sin((arm * Math.PI) / 180) * ARM];
const handA = (arm: number) => -(arm - 20) * 0.45;
const orangePx = (arm: number): P => {
  const [wx, wy] = wrist(arm),
    g = (handA(arm) * Math.PI) / 180;
  return [wx + Math.cos(g) * 84 + Math.sin(g) * 104, wy + Math.sin(g) * 84 - Math.cos(g) * 104];
};
const place = (x: number, y: number, gh: number, flip: boolean, [px, py]: P): P => [x + ((flip ? -1 : 1) * (px - HW / 2) * gh) / RULER, y - ((HH - py) * gh) / RULER];
export const holderOrange = (x: number, y: number, gh: number, arm: number, flip = false) => place(x, y, gh, flip, orangePx(arm));
export const holderEye = (x: number, y: number, gh: number, flip = false) => place(x, y, gh, flip, [500, 215]);
export const holderHead = (x: number, y: number, gh: number, flip = false) => place(x, y, gh, flip, [320, 200]);
/** x, y = her feet. arm = degrees above level. rot and p light the orange. `shade` darkens the side of her that faces away from the lamp */
export const Holder: React.FC<{t: number; x: number; y: number; gh: number; arm: number; flip?: boolean; p?: number; rot?: number; mood?: Mood; ly?: number; face?: Mood; glow?: number; orange?: number; sx?: number; shade?: number}> = ({
  t, x, y, gh, arm, flip = false, p = 0.25, rot = 0, mood = 'happy2', ly = -0.3, face, glow = 0, orange = 1, sx = 1,
}) => {
  const key = useKey(),
    k = gh / RULER,
    [wx, wy] = wrist(arm),
    [ox, oy] = holderOrange(x, y, gh, arm, flip),
    shut = blink(t, 0.5);
  const T = `translate(${x} ${y}) scale(${(flip ? -k : k) * sx} ${k * (1 + sn(t, 2.8) * 0.003)}) translate(${-HW / 2} ${-HH})`;
  return (
    <g>
      <ellipse cx={x} cy={y - 4} rx={gh * 0.19} ry={gh * 0.02} fill="#0a0512" opacity=".45" />
      <g transform={T} strokeLinejoin="round" strokeLinecap="round">
        <g transform={`translate(${SH[0]} ${SH[1]}) rotate(${-arm})`} stroke={INKY} strokeWidth={9}>
          <path d="M-40 -56Q120 -66 306 -50V50Q120 66 -40 62Z" fill="url(#mPlum)" />
          <path d="M20 40Q160 46 300 32" stroke="#5a2440" strokeWidth={14} opacity=".4" fill="none" />
        </g>
        <g transform={`translate(${wx} ${wy}) rotate(${handA(arm)})`} stroke={INKY} strokeWidth={8}>
          <path d="M-30 -38Q0 -56 18 -74Q32 -82 36 -62Q36 -48 54 -40Q92 -24 122 -46Q134 -64 146 -56Q160 -82 172 -66Q178 -46 152 -18Q136 6 96 14Q46 20 6 44Z" fill="#c98757" />
          <path d="M60 -6Q100 -2 128 -26" stroke="#a5663c" strokeWidth={6} fill="none" />
        </g>
        <g transform={`translate(${SH[0]} ${SH[1]}) rotate(${-arm})`} stroke={INKY} strokeWidth={9}>
          <rect x={296} y={-58} width={56} height={116} rx={10} fill="url(#mPlum)" />
        </g>
        <clipPath id={key}>
          <path clipRule="evenodd" d="M-20 -20H1000V1700H-20ZM466 384L532 350V-40H1020V524L522 514L508 488L494 458L478 444L477 420Z" />
        </clipPath>
        <g clipPath={`url(#${key})`}>
          <Pic id="orange" x={0} y={0} w={HW} />
        </g>
        {/* a face seen from the side has one eye */}
        <ellipse cx={428} cy={262} rx={20} ry={12} fill="#f0584a" opacity=".3" stroke="none" />
        <Eye x={456} y={212} r={mood === 'shock' ? 22 : 19} ry={mood === 'shock' ? 30 : 25} lx={0.8} ly={ly} p={mood === 'shock' ? 0.42 : 0.62} skin="#cc8b5a" brow={[mood === 'shock' ? 0.8 : 0.45, -4, 0]} bc="#1f1a1c" closed={mood === 'laugh' || mood === 'happy' ? 1 : shut} happy={mood === 'laugh' || mood === 'happy'} line="#1c1c33" />
        {mood === 'shock' ? (
          <ellipse cx={486} cy={294} rx={9} ry={13} fill="#6b2230" />
        ) : mood === 'laugh' ? (
          <path d="M448 284Q474 294 500 282Q494 318 470 316Q452 310 448 284Z" fill="#6b1235" stroke="#4a1020" strokeWidth={4} />
        ) : (
          <path d="M456 290Q478 306 500 288" stroke="#7c2f33" strokeWidth={6.5} fill="none" />
        )}
      </g>
      {orange > 0 && <Orange t={t} x={x + (ox - x) * sx} y={oy} r={70 * k * orange} p={p} rot={rot} mood={face} glow={glow} />}
    </g>
  );
};

/* ---- the same room seen from the ceiling. She stands at 0, 0 and the lamp is on the left. e = how far she has turned, in degrees, to her own left ---- */
export const LAMP_X = -440,
  REACH = 268;
export const topOrange = (e: number, reach = REACH): P => [-Math.cos((e * Math.PI) / 180) * reach, Math.sin((e * Math.PI) / 180) * reach];
export const TopFloor: React.FC<{t: number}> = ({t}) => {
  const k = useKey();
  return (
    <g>
      <radialGradient id={k} gradientUnits="userSpaceOnUse" cx={LAMP_X} cy={0} r={1500}>
        <stop offset="0" stopColor="#ffd98a" stopOpacity=".42" />
        <stop offset=".22" stopColor="#ffb85a" stopOpacity=".12" />
        <stop offset=".5" stopColor="#0b0a20" stopOpacity=".36" />
        <stop offset="1" stopColor="#060818" stopOpacity=".82" />
      </radialGradient>
      {[...Array(17)].map((_, i) => (
        <g key={i} transform={`translate(0 ${-820 + i * 100})`}>
          <rect x={-1400} width={2800} height={100} fill={['#9a5e38', '#8d5432', '#a4673e'][Math.floor(rnd(i * 3) * 3)]} stroke="#4a2814" strokeWidth={4} />
          {[0, 1, 2, 3].map((j) => (
            <path key={j} d={`M${-1300 + j * 720 + rnd(i * 5) * 420} 0V100`} stroke="#4a2814" strokeWidth={4} />
          ))}
          <path d={`M-1400 34Q-600 ${24 + rnd(i) * 22} 0 36T1400 30M-1400 70Q-500 ${60 + rnd(i * 2) * 18} 200 72T1400 66`} stroke="#6f3f22" strokeWidth={3} fill="none" opacity=".5" />
        </g>
      ))}
      <g strokeLinejoin="round">
        {[...Array(27)].map((_, i) => (
          <path key={i} d={`M-560 ${-403 + i * 31}h-34M560 ${-403 + i * 31}h34`} stroke="#e8d3a4" strokeWidth={7} strokeLinecap="round" />
        ))}
        <rect x={-566} y={-424} width={1132} height={848} rx={14} fill="#27406b" stroke="#1a1330" strokeWidth={7} />
        <rect x={-526} y={-384} width={1052} height={768} rx={10} fill="#c65a42" stroke="#f0cf8a" strokeWidth={8} />
        {[...Array(22)].map((_, i) => (
          <g key={i} fill="#f0cf8a">
            <path d={`M${-496 + i * 47} -404l10 -10l10 10l-10 10Z`} />
            <path d={`M${-496 + i * 47} 404l10 -10l10 10l-10 10Z`} />
          </g>
        ))}
        <rect x={-452} y={-312} width={904} height={624} rx={60} fill="#2c5a72" stroke="#f0cf8a" strokeWidth={6} />
        <ellipse rx={400} ry={268} fill="#b34c3a" stroke="#f0cf8a" strokeWidth={6} />
        {[...Array(16)].map((_, i) => (
          <g key={i} transform={`rotate(${i * 22.5}) translate(0 -236) scale(1.2)`}>
            <path d="M0 -14Q12 0 0 14Q-12 0 0 -14Z" fill="#f0cf8a" />
          </g>
        ))}
        {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => (
          <g key={i} transform={`translate(${a * 398} ${b * 258}) scale(${a} ${b})`} fill="#f0cf8a">
            <path d="M0 0Q-60 -6 -70 -44Q-20 -46 0 0ZM0 0Q-6 -46 -40 -66Q-34 -14 0 0Z" fill="#c65a42" stroke="#f0cf8a" strokeWidth={4} />
          </g>
        ))}
      </g>
      <rect x={-1400} y={-900} width={2800} height={1800} fill={`url(#${k})`} />
      <Glow x={LAMP_X} y={0} r={520} c="#ffd76a" o={0.7 + 0.04 * sn(t, 1.9)} />
    </g>
  );
};
export const TopGirl: React.FC<{t: number; e: number; mood?: Mood; earth?: number; orange?: number; oface?: Mood; reach?: number}> = ({t, e, earth = 0, orange = 1, oface, reach = REACH}) => {
  const [ox, oy] = topOrange(e, reach),
    k = useKey(),
    l = reach - 74;
  return (
    <g>
      {/* light runs from left to right, so every shadow lies to the right */}
      <linearGradient id={k} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#0a0618" stopOpacity=".62" />
        <stop offset="1" stopColor="#0a0618" stopOpacity="0" />
      </linearGradient>
      <path d="M0 -84L620 -150V150L0 84Z" fill={`url(#${k})`} />
      <g transform={`rotate(${-e})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
        {[-1, 1].map((d) => (
          <path key={d} d={`M-96 ${d * 34 - 20}Q-128 ${d * 34} -96 ${d * 34 + 20}H-30V${d * 34 - 20}Z`} fill="#8a5232" />
        ))}
        {/* coat */}
        <path d="M-52 -96Q-78 0 -52 96Q-34 142 24 128Q82 96 84 0Q82 -96 24 -128Q-34 -142 -52 -96Z" fill="url(#mPlum)" />
        <path d="M60 -70Q78 0 60 70" stroke="#5a2440" strokeWidth={9} fill="none" opacity=".5" />
        {/* the other arm hangs down */}
        <path d="M-6 112Q-46 128 -58 104" stroke={INKY} strokeWidth={54} fill="none" />
        <path d="M-6 112Q-46 128 -58 104" stroke="#954867" strokeWidth={42} fill="none" />
        {/* the arm with the orange */}
        <path d={`M-10 -98Q-90 -96 ${-l + 46} -22`} stroke={INKY} strokeWidth={58} fill="none" strokeLinecap="butt" />
        <path d={`M-10 -98Q-90 -96 ${-l + 46} -22`} stroke="#954867" strokeWidth={46} fill="none" strokeLinecap="butt" />
        <path d={`M-20 -110Q-92 -106 ${-l + 44} -32`} stroke="#b8688c" strokeWidth={9} fill="none" />
        <g transform={`translate(${-l + 30} -16) rotate(18)`}>
          <rect x={-10} y={-32} width={26} height={62} rx={8} fill="#a5557a" />
          <path d="M-8 -24Q-44 -40 -84 -28Q-100 -20 -84 -10Q-104 -2 -88 10Q-98 24 -76 26Q-40 34 -8 22Z" fill="#c98757" />
        </g>
        {/* scarf, plaits, head */}
        <ellipse cx={-4} rx={86} ry={92} fill="#e3aa3c" />
        <path d="M-70 40Q-20 92 50 62M-76 -30Q-30 -88 40 -72" stroke="#b27c1e" strokeWidth={7} fill="none" />
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(38 ${d * 62}) rotate(${d * (34 + sn(t, 1.9) * 3)})`}>
            {[0, 1, 2].map((i) => (
              <ellipse key={i} cx={20 + i * 28} rx={21} ry={16 - i} fill="#332c28" />
            ))}
            <rect x={84} y={-10} width={12} height={20} rx={4} fill="#c65a80" strokeWidth={4} />
            <path d="M96 -9Q126 -16 136 0Q126 16 96 9Z" fill="#332c28" />
          </g>
        ))}
        <path d="M-66 -22Q-90 0 -66 22Z" fill="#cc8b5a" />
        <circle r={74} fill="#38302c" />
        <path d="M-72 0H70" stroke="#c98757" strokeWidth={5} />
        <path d="M-52 -34Q-10 -56 44 -34M-56 -18Q-8 -34 56 -16M-52 34Q-10 56 44 34M-56 18Q-8 34 56 16" stroke="#5c504a" strokeWidth={5} fill="none" />
      </g>
      <g opacity={0.6}>
        <Night r={77} p={0.25} rot={180} c="#0a0618" o={0.62} soft={0.12} />
      </g>
      {earth > 0 && (
        <g transform={`scale(${earth})`} opacity={0.94}>
          <Earth t={t} x={0} y={0} r={86} rot={180} mood="happy2" lx={-Math.cos((e * Math.PI) / 180)} ly={Math.sin((e * Math.PI) / 180)} />
        </g>
      )}
      <Orange t={t} x={ox} y={oy} r={54 * orange} p={0.25} rot={180} mood={oface} leaf={false} night={0.82} />
    </g>
  );
};
/** the lamp from above */
export const TopLamp: React.FC<{t: number; lx?: number; rays?: number}> = ({t, lx = 0.8, rays = 1}) => (
  <g>
    <g transform={`translate(${LAMP_X} 0)`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
      <rect x={-126} y={-120} width={230} height={240} rx={14} fill="#7a4526" />
      <rect x={-112} y={-106} width={202} height={212} rx={10} fill="none" stroke="#a8693c" strokeWidth={5} />
      <rect x={-86} y={-66} width={160} height={132} rx={6} fill="#8c4a68" transform="rotate(8)" />
      <rect x={-80} y={-62} width={152} height={124} rx={6} fill="#35528f" transform="rotate(-7)" />
    </g>
    {rays > 0 &&
      [...Array(9)].map((_, i) => {
        const g = ((i - 4) * 9 * Math.PI) / 180,
          q = (t * 0.55 + i * 0.29) % 1;
        return <path key={i} d={`M${LAMP_X + Math.cos(g) * (100 + q * 330)} ${Math.sin(g) * (100 + q * 330)}l${Math.cos(g) * 64} ${Math.sin(g) * 64}`} stroke="#fff3b8" strokeWidth={8} strokeLinecap="round" opacity={0.75 * Math.sin(q * Math.PI) * rays} />;
      })}
    <Sun t={t} x={LAMP_X} y={0} r={66} lx={lx} glow={0.9} />
  </g>
);

/* ---- what she sees: the orange in her own hand, with the room turning behind it. e as above ---- */
export const Pov: React.FC<{t: number; e: number; r?: number; face?: Mood; oy?: number}> = ({t, e, r = 168, face, oy = 318}) => {
  const z = 1.5,
    cy = 330,
    u = 1540 - e * 10, // the part of the painted room that is straight ahead
    x = u + 96 - 960,
    [hx, hy] = [960, oy];
  const W = 2111,
    i0 = Math.floor((x - 1100) / W);
  return (
    <g>
      <g transform={`translate(960 540) scale(${z}) translate(-960 ${-cy})`}>
        {[0, 1, 2, 3].map((k) => {
          const i = i0 + k,
            X = i * W - x;
          if (X > 1960 || X + W < -40) return null;
          return (
            <g key={i} transform={i % 2 ? `translate(${2 * X + W} 0) scale(-1 1)` : undefined}>
              <Pic id="room" x={X} y={-54} w={2112} />
              <Pic id="room_lit" x={X} y={-54} w={2112} op={0.45} />
              {i === 0 && <SunLamp t={t} x={X + 1400 + 96} y={745} on={1} crown={1} lx={-0.3} ly={-0.4} />}
            </g>
          );
        })}
      </g>
      {/* the shadow of her own head on the wall, under the orange */}
      <g opacity={0.5 * cl((e - 110) / 60)} transform={`translate(${960 + (180 - e) * 15} 850)`} fill="#0a0618">
        <path d="M-150 60Q-160 -150 0 -156Q160 -150 150 60Q200 100 214 190Q170 210 150 150Q120 110 100 130L340 260V400H-340V260L-100 130Q-120 110 -150 150Q-170 210 -214 190Q-200 100 -150 60Z" />
      </g>
      <Glow x={hx} y={hy} r={r * 2.4} c="#ffb648" o={0.5 * ((1 - Math.cos((e * Math.PI) / 180)) / 2)} />
      {/* her sleeve and hand come up from below */}
      <g transform={`translate(${hx} ${hy + r}) scale(${r / 168})`} stroke={INKY} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
        <path d="M70 116L236 640H470L196 78Z" fill="url(#mPlum)" />
        <path d="M54 130L206 62L228 116L78 188Z" fill="#a5557a" />
        <path d="M66 136Q10 116 -52 62Q-96 30 -84 4Q-66 -10 -44 14Q-6 44 40 34Q96 24 124 -26Q142 -44 156 -24Q170 30 196 70Z" fill="#c98757" />
      </g>
      <Orange t={t} x={hx} y={hy} r={r} p={e / 360} mood={face} night={0.9} glow={0} />
      <g transform={`translate(${hx} ${hy + r}) scale(${r / 168})`} stroke={INKY} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" fill="#c98757">
        {[[-92, 16, 34], [-50, 40, 14], [4, 52, -6]].map(([a, b, g], i) => (
          <rect key={i} x={-19} y={-52} width={38} height={74} rx={19} transform={`translate(${a} ${b}) rotate(${g})`} />
        ))}
      </g>
    </g>
  );
};

/* ---- small props ---- */
/** a tear-off calendar. day is a number; the page flips when it changes */
export const Calendar: React.FC<{t: number; x: number; y: number; s?: number; day: number; o?: number; head?: string}> = ({t, x, y, s = 1, day, o = 1, head = 'DAY'}) => {
  const n = Math.floor(day),
    q = day - n;
  const page = (m: number) => (
    <g>
      <path d="M-86 -70H86V84Q40 92 0 86Q-46 80 -86 90Z" fill="#fff7e2" />
      <text textAnchor="middle" y={58} fontFamily="Montserrat, sans-serif" fontWeight={800} fontSize={104} fill="#24344f" stroke="none">
        {m}
      </text>
    </g>
  );
  return s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${-5 + sn(t, 3) * 1.6}) scale(${s})`} opacity={o} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
      <path d="M-80 96H92V-60H80V84H-80Z" fill="#d9c89a" />
      {page(n)}
      {q < 0.5 && n > 1 && (
        <g transform={`translate(${q * 200} ${q * 300 - 0}) rotate(${q * 90})`} opacity={1 - q * 2}>
          {page(n - 1)}
        </g>
      )}
      <rect x={-94} y={-118} width={188} height={56} rx={10} fill="#d5503f" />
      <g stroke="none">
        <Txt x={0} y={-78} s={36}>
          {head}
        </Txt>
      </g>
      {[-54, 54].map((d) => (
        <rect key={d} x={d - 7} y={-136} width={14} height={36} rx={7} fill="#dfe8f0" strokeWidth={4} />
      ))}
    </g>
  );
};
export const Stamp: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, x, y, s = 150, c = '#d9372c', r = -11, children}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.14, (q) => q * q),
    w = children.length * s * 0.76 + s * 0.8;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${mix(3.2, 1, p)})`} opacity={cl(p * 2)}>
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.16} fill="#fff4e4" fillOpacity={0.93} stroke={c} strokeWidth={s * 0.1} />
      <rect x={-w / 2 + s * 0.15} y={-s * 0.67} width={w - s * 0.3} height={s * 1.34} rx={s * 0.08} fill="none" stroke={c} strokeWidth={s * 0.035} />
      <text textAnchor="middle" y={s * 0.36} fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={s} fill={c} textLength={w - s * 0.8} lengthAdjust="spacingAndGlyphs">
        {children}
      </text>
    </g>
  );
};
/** a pointing hand in a sleeve; the tip of the finger is at x, y and the arm comes from direction a (degrees) */
export const Finger: React.FC<{x: number; y: number; a: number; s?: number; c?: string; skin?: string}> = ({x, y, a, s = 1, c = '#2f7f86', skin = '#c98757'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M150 -44H900V52H150Z" fill={c} />
    <path d="M150 28H900V52H150Z" fill="#000" opacity=".2" stroke="none" />
    <path d="M10 -42H104Q138 -48 168 -42V46H112Q84 48 78 26Q72 4 82 -14H10Q-9 -28 10 -42Z" fill={skin} />
    <path d="M80 10H112M84 28H114" strokeWidth={4} fill="none" />
    <path d="M140 -26Q104 -24 82 -8Q74 6 92 8Q120 6 146 -4" fill={skin} strokeWidth={5} />
    <rect x={150} y={-52} width={44} height={112} rx={10} fill={c} />
  </g>
);
/** a strip of film: eight frames, one phase in each. x = how far it has rolled; now = the phase that is lit up */
export const Reel: React.FC<{t: number; x: number; y: number; h?: number; now: number; o?: number}> = ({t, x, y, h = 236, now, o = 1}) => {
  const w = h * 1.08,
    i0 = Math.floor((x - w) / w);
  return (
    <g opacity={o}>
      <rect x={-20} y={y - h / 2 - 34} width={1960} height={h + 68} fill="#0c0a18" stroke="#3b3560" strokeWidth={5} />
      {[...Array(Math.ceil(1920 / w) + 3)].map((_, k) => {
        const i = i0 + k,
          X = i * w - x + w / 2,
          p = ((((i % 8) + 8) % 8) / 8) as number,
          near = Math.abs(i / 8 - now) < 0.063;
        return (
          <g key={i}>
            {[0, 1, 2, 3].map((j) => (
              <g key={j} fill="#f0e6cc">
                <rect x={X - w / 2 + (j + 0.28) * (w / 4)} y={y - h / 2 - 25} width={w * 0.12} height={16} rx={4} />
                <rect x={X - w / 2 + (j + 0.28) * (w / 4)} y={y + h / 2 + 9} width={w * 0.12} height={16} rx={4} />
              </g>
            ))}
            <rect x={X - w / 2 + 7} y={y - h / 2} width={w - 14} height={h} rx={12} fill={near ? '#23407a' : '#122143'} stroke={near ? '#ffd23a' : '#33456f'} strokeWidth={near ? 8 : 3} />
            <Moon t={t} x={X} y={y} r={h * (near ? 0.39 : 0.33)} p={p} glow={near ? 0.8 : 0.2} />
          </g>
        );
      })}
    </g>
  );
};
/** a wooden river boat; x, y = the middle of the water line. Children stand in it */
export const Boat: React.FC<{t: number; x: number; y: number; s?: number; children?: any}> = ({t, x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.9) * 7}) rotate(${sn(t, 3.7) * 1.6}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {children}
    <g stroke={INKY} strokeWidth={6}>
      <path d="M-360 -92Q-250 -40 0 -36Q250 -40 370 -104Q330 30 210 44H-200Q-310 34 -360 -92Z" fill="url(#mWood)" />
      <path d="M-352 -72Q-240 -14 0 -10Q240 -14 358 -80" stroke="#e0a030" strokeWidth={11} fill="none" />
      <path d="M-320 -28Q-210 14 0 16Q210 12 324 -36" stroke="#4a2814" strokeWidth={4} fill="none" />
      {[-210, -110, 0, 110, 210].map((q, i) => (
        <path key={i} d={`M${q} ${6 + Math.abs(q) * -0.05}l12 14l-12 14l-12 -14Z`} fill={i % 2 ? '#ef6a55' : '#fff1cf'} strokeWidth={3} />
      ))}
    </g>
    <g transform="translate(318 -96)">
      <Glow x={0} y={-34} r={150} c="#ffc860" o={0.85 + 0.1 * sn(t, 0.7)} />
      <path d="M-30 -6Q0 26 30 -6Q0 -16 -30 -6Z" fill="#c8693a" stroke={INKY} strokeWidth={5} />
      <path d={`M0 -58Q${16 + sn(t, 0.5) * 3} -28 0 -12Q-15 -28 0 -58Z`} fill="#fff3b8" stroke="#ff9a2a" strokeWidth={5} />
    </g>
    <path d="M-440 46Q-200 62 0 50T440 48" stroke="#ffe0a0" strokeWidth={6} fill="none" opacity=".55" />
  </g>
);
/** a glass helmet round the head of a person drawn at the same x, y, gh */
export const Dome: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
    <circle r={100} fill="url(#mGlass)" stroke="#e8f4ff" strokeWidth={5} />
    <path d="M-74 -34A82 82 0 0 1 -30 -76" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity=".85" />
    <circle cx={-80} cy={-12} r={5} fill="#fff" opacity=".85" />
    <path d="M58 62A86 86 0 0 0 84 14" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity=".5" />
    <path d="M-66 74Q0 116 66 74L74 96Q0 142 -74 96Z" fill="#e8eef4" stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
export {Spark, eio};
