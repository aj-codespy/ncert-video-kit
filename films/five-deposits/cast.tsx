// The cast and props of this film. People and places are painted (pictures.json); the note, the car, the dog, the cards and the fountain are drawn here so they can act.
import React from 'react';
import {Pic, Txt, back, blink, cl, fontFamily, hOf, mix, pr, rnd, sc, sn, type View} from '@kit';

export const INK = '#3b2417'; // the outline of the painted pictures
export const TEAL = '#2f9f9b',
  CORAL = '#ef6f63',
  BRASS = '#d9a441',
  CREAM = '#fff8ea',
  NAVY = '#24425c';
export const popIn = (t: number, a: number, d = 0.38) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** there and back: 1 between a and b, soft at both ends */
export const during = (t: number, a: number, b: number, e = 0.35) => pr(t, a, a + e) * (1 - pr(t, b - e, b));

/** colours that shade the drawn things; one <Paint/> in every scene */
export const Paint: React.FC = () => {
  const g = (id: string, c: string[], v = true) => (
    <linearGradient id={id} x1="0" y1="0" x2={v ? 0 : 1} y2={v ? 1 : 0}>
      {c.map((k, i) => (
        <stop key={i} offset={i / (c.length - 1)} stopColor={k} />
      ))}
    </linearGradient>
  );
  return (
    <defs>
      {g('qNote', ['#ffd3c7', '#ffab9d', '#f58e84'])}
      {g('qPale', ['#ffdcd2', '#fbbcb0', '#f0a095'])}
      {g('qCard', ['#a5ebe4', '#4fc2bd', '#2f9f9b'])}
      {g('qCoral', ['#ff9f8f', '#ef6f63', '#cf4f4a'])}
      {g('qBrass', ['#fff0b8', '#e8b94f', '#b57d22'])}
      {g('qBrassH', ['#c08a2c', '#fff0b8', '#d9a441', '#a8741f'], false)}
      {g('qCar', ['#8fe3dc', '#45bab4', '#24918f'])}
      {g('qGlass', ['#ffffff', '#cfeef5'])}
      {g('qMarble', ['#fffdf6', '#efe4d0'])}
      {g('qFront', ['#f7eedd', '#dccdb2'])}
      {g('qWater', ['#c4f1fb', '#6cc9e6', '#3fa7d3'])}
      {g('qSteel', ['#f7fbfc', '#c3d0d6', '#8fa2ab'])}
      {g('qRoad', ['#b9b4ad', '#a39d96'])}
      {g('qHedge', ['#a5cf6c', '#79b04f', '#558f3f'])}
      {g('qStraw', ['#fbe6a8', '#e9c46f'])}
      {g('qWool', ['#8cc7e6', '#5fa5cf'])}
      {g('qFur', ['#ffffff', '#f4eee6', '#dccfc0'])}
    </defs>
  );
};

/* ---------- people ---------- */
export type Mood = 'calm' | 'smile' | 'laugh' | 'shock' | 'worry' | 'sly' | 'focus' | 'proud' | 'sad';
type Look = {f: [number, number, number]; turn: number; tilt?: number; who: 'girl' | 'teacher' | 'manager' | 'music' | 'bath'};
/** f = the point between the eyes and half the distance between them, in the picture's own pixels */
const WHO: Record<string, Look> = {
  girlnote: {f: [422, 222, 30], turn: 0.6, tilt: -4, who: 'girl'},
  girllean: {f: [366, 168, 29], turn: 0.7, tilt: 4, who: 'girl'},
  girldrive: {f: [244, 168, 32], turn: 0, who: 'girl'},
  girlcount: {f: [226, 172, 29], turn: 0.6, tilt: 5, who: 'girl'},
  girlshock: {f: [246, 166, 32], turn: 0, who: 'girl'},
  girlwin: {f: [282, 240, 30], turn: -0.5, tilt: 4, who: 'girl'},
  teachersit: {f: [262, 146, 30], turn: 0.5, who: 'teacher'},
  teachernote: {f: [334, 146, 30], turn: -0.5, who: 'teacher'},
  managerpalms: {f: [413, 152, 30], turn: 0, who: 'manager'},
  managershare: {f: [410, 152, 28], turn: -0.6, who: 'manager'},
  musicowner: {f: [562, 160, 28], turn: 0.5, who: 'music'},
  bathowner: {f: [402, 146, 28], turn: -0.6, who: 'bath'},
};
export type Pose = keyof typeof WHO;
const HAIR = {girl: '#25201f', teacher: '#a9adb0', manager: '#2a2422', music: '#241d1b', bath: '#241d1b'};
/** a face drawn on the blank head. lx, ly = where the eyes look; turn = which way the head is turned */
const FaceOn: React.FC<{t: number; L: Look; mood: Mood; lx: number; ly: number; turn?: number; seed: number; shut?: number}> = ({t, L, mood, lx, ly, turn = L.turn, seed, shut = 0}) => {
  const g = L.f[2],
    who = L.who,
    lady = who !== 'teacher' && who !== 'music',
    old = who === 'teacher' || who === 'manager',
    happy = mood === 'laugh' || mood === 'proud',
    big = mood === 'shock' ? 1.22 : mood === 'focus' || mood === 'sly' ? 0.86 : 1,
    c = Math.max(shut, happy ? 1 : blink(t, seed)),
    browY = {calm: -30, smile: -32, laugh: -34, shock: -42, worry: -34, sly: -27, focus: -25, proud: -35, sad: -31}[mood],
    browA = {calm: 4, smile: 6, laugh: 8, shock: 6, worry: 17, sly: -9, focus: -9, proud: 8, sad: 15}[mood],
    mx = turn * 9,
    lip = lady ? '#a8443f' : '#7d3b2c';
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {lady && [-1, 1].map((d) => <ellipse key={d} cx={mx + d * (g + 7) * (d * turn > 0 ? 0.86 : 1)} cy={29} rx={11} ry={7} fill="#e9604f" opacity={0.28} />)}
      {[-1, 1].map((d) => {
        const far = d * turn > 0 ? 1 - Math.abs(turn) * 0.24 : 1,
          x = d * g * (d * turn > 0 ? 1 - Math.abs(turn) * 0.12 : 1),
          rx = 12.5 * far * (big > 1 ? 1.08 : 1),
          ry = 15.5 * big,
          id = `ey${L.f.join('')}${d}`.replace('.', '_');
        return (
          <g key={d} transform={`translate(${x} 0)`}>
            {c > 0.8 ? (
              <path d={happy ? `M${-rx} 3Q0 ${-15} ${rx} 3` : `M${-rx} 1Q0 10 ${rx} 1`} stroke={INK} strokeWidth={4.6} fill="none" />
            ) : (
              <g>
                <clipPath id={id}>
                  <ellipse rx={rx} ry={ry * (1 - c * 0.9)} />
                </clipPath>
                <ellipse rx={rx} ry={ry * (1 - c * 0.9)} fill="#fffdf8" />
                <g clipPath={`url(#${id})`}>
                  <circle cx={lx * 5 * far} cy={ly * 6} r={mood === 'shock' ? 7 : 9.4} fill="#3a2015" />
                  <circle cx={lx * 5 * far + 3} cy={ly * 6 - 4} r={2.9} fill="#fff" />
                </g>
                <path d={`M${-rx - 1} ${-ry * 0.35 * (1 - c)}Q${-rx * 0.4} ${-ry * 1.12 * (1 - c)} ${rx * 0.4} ${-ry * 1.02 * (1 - c)}Q${rx} ${-ry * 0.7 * (1 - c)} ${rx + 1} ${-ry * 0.2 * (1 - c)}`} stroke={INK} strokeWidth={lady ? 4.4 : 3.2} fill="none" />
                {lady && <path d={`M${d * rx} ${-ry * 0.4}l${d * 6} -5`} stroke={INK} strokeWidth={3.4} />}
                {(mood === 'sly' || old) && <path d={`M${-rx * 0.8} ${ry + 4}Q0 ${ry + 8} ${rx * 0.8} ${ry + 4}`} stroke="#8d5232" strokeWidth={2} fill="none" opacity={0.6} />}
              </g>
            )}
            <path
              d={`M${-13 * far} ${3 * d}Q0 -6 ${13 * far} ${-3 * d}`}
              transform={`translate(0 ${browY - (d > 0 && mood === 'sly' ? 7 : 0)}) rotate(${browA * d})`}
              stroke={HAIR[who]}
              strokeWidth={lady ? 5 : 7}
              fill="none"
            />
          </g>
        );
      })}
      <path d={turn >= 0 ? `M${mx} 10q${7 + turn * 5} 12 -3 14` : `M${mx} 10q${-7 + turn * 5} 12 3 14`} stroke="#9a5a38" strokeWidth={3.4} fill="none" />
      <g transform={`translate(${mx * 0.9} 0)`}>
        {mood === 'shock' ? (
          <ellipse cy={48} rx={8} ry={11} fill="#6b231f" stroke={INK} strokeWidth={2} />
        ) : mood === 'laugh' ? (
          <g>
            <path d="M-19 39Q0 45 19 39Q15 62 0 62Q-15 62 -19 39Z" fill="#7c2a26" stroke={INK} strokeWidth={2.6} />
            <path d="M-15 41Q0 46 15 41L13 47Q0 50 -13 47Z" fill="#fff" />
          </g>
        ) : mood === 'worry' ? (
          <path d="M-14 48q7 -8 14 0t14 -1" stroke={lip} strokeWidth={4.4} fill="none" />
        ) : mood === 'sad' ? (
          <path d="M-13 50Q0 40 13 50" stroke={lip} strokeWidth={4.4} fill="none" />
        ) : mood === 'focus' ? (
          <path d="M-9 47H10" stroke={lip} strokeWidth={4.6} fill="none" />
        ) : mood === 'sly' ? (
          <path d="M-12 45Q6 52 17 39" stroke={lip} strokeWidth={4.4} fill="none" />
        ) : (
          <path d={mood === 'calm' ? 'M-12 44Q0 50 12 44' : 'M-17 41Q0 57 17 41'} stroke={lip} strokeWidth={4.6} fill="none" />
        )}
        {who === 'teacher' && <path d="M0 29Q-8 25 -17 30Q-25 35 -28 42Q-16 42 0 37Q16 42 28 42Q25 35 17 30Q8 25 0 29Z" fill="#c9cccd" stroke="#6f6a66" strokeWidth={2.2} />}
      </g>
    </g>
  );
};
/** x,y = the ground between the feet, s = size (1 = the picture's own pixels). children are drawn in the picture's pixels, on top */
export const Actor: React.FC<{t: number; id: Pose; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; turn?: number; a?: number; flip?: boolean; o?: number; under?: any; children?: any; shade?: boolean; shut?: number}> = ({
  t, id, x, y, s = 0.6, mood = 'calm', lx = 0, ly = 0, turn, a = 0, flip, o = 1, under, children, shade = true, shut,
}) => {
  if (o <= 0) return null;
  const W = 1 / sc(id as string, 1),
    H = hOf(id as string, 1) * W,
    L = WHO[id],
    seed = {girl: 0.5, teacher: 1.4, manager: 0.9, music: 2.1, bath: 1.8}[L.who];
  return (
    <g opacity={cl(o)}>
      {shade && <ellipse cx={x} cy={y - 4 * s} rx={W * 0.42 * s} ry={20 * s} fill="#5a4636" opacity={0.2} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s * (1 + sn(t, 3, seed) * 0.004)}) translate(${-W / 2} ${-H + 12})`}>
        {under}
        <Pic id={id as string} x={0} y={0} w={W} />
        <g transform={`translate(${L.f[0]} ${L.f[1]}) rotate(${L.tilt || 0})`}>
          <FaceOn t={t} L={L} mood={mood} lx={flip ? -lx : lx} ly={ly} turn={turn} seed={seed} shut={shut} />
        </g>
        {children}
      </g>
    </g>
  );
};
/** where a pixel of a pose lands */
export const spot = (id: Pose, x: number, y: number, s: number, px: number, py: number, flip = false): [number, number] => {
  const W = 1 / sc(id as string, 1),
    H = hOf(id as string, 1) * W;
  return [x + (flip ? -1 : 1) * (px - W / 2) * s, y - (H - 12 - py) * s];
};

/* ---------- a place that everything is pinned to ---------- */
/** the camera cannot leave the painting, so feet stay on the painted floor */
export const hold = (v: View): View => {
  const z = Math.max(1.03, v.z);
  return {z, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
export const Stage: React.FC<{id: string; v: View; op?: number; children?: any; over?: any}> = ({id, v, op, children, over}) => {
  const f = hold(v);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <Pic id={id} x={-96} y={-54} w={2112} op={op} />
      {over}
      {children}
    </g>
  );
};
export const onScreen = (v: View, x: number, y: number): [number, number] => {
  const f = hold(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
export const ROAD = 990; // where wheels stand on the avenue
/** the avenue with a road in front of it. x = how far it has rolled past */
export const Avenue: React.FC<{v: View; x?: number; blur?: boolean; children?: any; behind?: any}> = ({v, x = 0, blur, children, behind}) => {
  const f = hold(v),
    W = 2111,
    i0 = Math.floor((x - 1100) / W);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <rect x={-100} y={-60} width={2120} height={700} fill="#bfe3f6" />
      {[0, 1, 2].map((k) => {
        const i = i0 + k,
          X = i * W - x;
        if (X > 2020 || X + W < -110) return null;
        return (
          <g key={i} transform={i % 2 ? `translate(${2 * X + W} 0) scale(-1 1)` : undefined}>
            <Pic id={blur ? 'avenue_blur' : 'avenue'} x={X} y={-208} w={2113} />
          </g>
        );
      })}
      {behind}
      <rect x={-100} y={866} width={2120} height={300} fill="url(#qRoad)" />
      <rect x={-100} y={862} width={2120} height={13} fill="#e9dfcd" />
      <path d="M-100 875H2020M-100 862H2020" stroke={INK} strokeWidth={2.5} opacity={0.65} />
      {[...Array(11)].map((_, i) => {
        const X = ((((i * 230 - x) % 2530) + 2530) % 2530) - 260;
        return <path key={i} d={`M${X} 1052h120l-10 14h-122z`} fill="#fffaf0" opacity={0.9} />;
      })}
      {children}
    </g>
  );
};

/* ---------- the note ---------- */
export type NMood = 'happy' | 'wow' | 'tired' | 'sleep' | 'sly' | 'sad' | 'calm';
export const NUM = '230908';
/** feet stand on x,y. s = 1 is 150 wide. face = our note; the others have none */
export const Note: React.FC<{t: number; x: number; y: number; s?: number; mood?: NMood; go?: number; pace?: number; face?: boolean; legs?: boolean; cap?: boolean; tie?: boolean; a?: number; flip?: boolean; seed?: number; lx?: number; wave?: number; up?: number; o?: number; num?: boolean; children?: any}> = ({
  t, x, y, s = 1, mood = 'happy', go = 0, pace = 2.4, face = true, legs = true, cap, tie, a = 0, flip, seed = 0, lx = 0.3, wave = 0, up = 0, o = 1, num = true, children,
}) => {
  if (s <= 0.01 || o <= 0) return null;
  const ph = (t * pace + rnd(seed * 3.1 + 0.3)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 7 * go + up,
    w = sn(t, 1.6, rnd(seed)) * (2 + go * 3),
    shut = mood === 'sleep' ? 1 : blink(t, 1.1 + rnd(seed)),
    foot = (d: number) => {
      const q = ph + (d > 0 ? Math.PI : 0);
      return [d * 24 + Math.sin(q) * 17 * go, -Math.max(0, Math.cos(q)) * 12 * go - up] as const;
    },
    T = {fontFamily, fontWeight: 800} as const;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      {legs && <ellipse cy={1} rx={52} ry={6} fill="#5a4636" opacity={0.22} />}
      <g transform={flip ? 'scale(-1 1)' : undefined}>
        {legs &&
          [-1, 1].map((d) => {
            const [fx, fy] = foot(d);
            return (
              <g key={d}>
                <path d={`M${d * 24} ${-38 - bob}Q${(d * 24 + fx) / 2 + 8 * go} ${-20 + fy / 2} ${fx} ${fy - 4}`} stroke={INK} strokeWidth={5.5} fill="none" />
                <path d={`M${fx - 7} ${fy}Q${fx - 7} ${fy - 11} ${fx + 3} ${fy - 11}Q${fx + 15} ${fy - 9} ${fx + 15} ${fy}Z`} fill={face ? '#ffd23a' : '#4fc2bd'} stroke={INK} strokeWidth={2.6} />
              </g>
            );
          })}
      </g>
      <g transform={`translate(0 ${-74 - bob}) rotate(${sn(t, 1.1, rnd(seed)) * 2 * (0.4 + go)})`}>
        {face && (legs || wave > 0) && (
          <g stroke={INK} strokeWidth={5} fill="none">
            <path d={`M-72 4Q-92 ${10 - 10 * go} -90 ${26 + Math.sin(ph) * 14 * go}`} />
            <path d={wave > 0 ? `M72 4Q96 -10 ${92 + Math.sin(t * 13) * 12 * wave} ${-46 * wave}` : `M72 4Q92 ${10 - 10 * go} 90 ${26 - Math.sin(ph) * 14 * go}`} />
          </g>
        )}
        <path d={`M-75 ${-37 + w}Q-38 ${-42 - w} 0 -37T75 ${-37 - w}V${37 - w}Q38 ${42 + w} 0 37T-75 ${37 + w}Z`} fill={face ? 'url(#qNote)' : 'url(#qPale)'} stroke={INK} strokeWidth={3.6} />
        <path d={`M-67 ${-29 + w}Q-34 ${-34 - w} 0 -29T67 ${-29 - w}V${29 - w}Q34 ${34 + w} 0 29T-67 ${29 + w}Z`} fill="none" stroke="#c9584f" strokeWidth={1.6} />
        {[0, 1, 2].map((i) => (
          <path key={i} d="M0 0Q9 -9 20 -4Q12 6 0 0Z" fill="#fff" opacity={0.5} transform={`translate(${-58 + i * 6} ${20 - i * 2}) rotate(${-50 + i * 34})`} />
        ))}
        <text x={face ? -39 : 0} y={face ? -4 : 11} textAnchor="middle" fontSize={face ? 23 : 32} fill="#8c2f35" {...T}>
          ₹100
        </text>
        {num && face && (
          <text x={62} y={26} textAnchor="end" fontSize={11.5} fill="#8c2f35" {...T}>
            {NUM}
          </text>
        )}
        {face && (
          <g transform={`translate(${26} -7)`}>
            {[-14, 14].map((d) =>
              shut > 0.7 ? (
                <path key={d} d={`M${d - 7} 0q7 6 14 0`} stroke={INK} strokeWidth={3.4} fill="none" />
              ) : (
                <g key={d}>
                  <ellipse cx={d} rx={8.4 * (mood === 'wow' ? 1.18 : 1)} ry={(mood === 'sly' || mood === 'tired' ? 7 : 10.4) * (mood === 'wow' ? 1.18 : 1)} fill="#fff" stroke={INK} strokeWidth={2.2} />
                  <circle cx={d + lx * 3.4 * (flip ? -1 : 1)} cy={1} r={4.7} fill={INK} />
                  <circle cx={d + lx * 3.4 * (flip ? -1 : 1) + 1.6} cy={-1} r={1.6} fill="#fff" />
                  {(mood === 'sad' || mood === 'tired') && <path d={`M${d - 9} ${d < 0 ? -9 : -14}L${d + 9} ${d < 0 ? -14 : -9}`} stroke={INK} strokeWidth={3} />}
                </g>
              ),
            )}
            {mood === 'wow' ? (
              <ellipse cy={17} rx={4.6} ry={5} fill="#7c2a26" stroke={INK} strokeWidth={2} />
            ) : mood === 'happy' ? (
              <path d="M-10 13Q0 27 10 13Z" fill="#7c2a26" stroke={INK} strokeWidth={2.4} />
            ) : (
              <path d={mood === 'sad' || mood === 'tired' ? 'M-8 20Q0 13 8 20' : mood === 'sly' ? 'M-8 16Q3 22 11 13' : 'M-7 16Q0 21 7 16'} stroke={INK} strokeWidth={3} fill="none" />
            )}
            {[-24, 24].map((d) => (
              <ellipse key={d} cx={d} cy={11} rx={5.5} ry={3.4} fill="#e2453f" opacity={0.4} />
            ))}
          </g>
        )}
        {cap && (
          <g transform={`translate(${face ? 26 : 0} -38) rotate(-5)`} stroke={INK} strokeWidth={3}>
            <path d="M-24 3Q-22 -22 2 -22Q24 -21 25 3Z" fill="url(#qCard)" />
            <rect x={12} y={-3} width={32} height={8} rx={4} fill={TEAL} />
          </g>
        )}
        {tie && <path d="M-6 34H6L3 42L9 62L0 70L-9 62L-3 42Z" fill={NAVY} stroke={INK} strokeWidth={2.4} />}
        {mood === 'sleep' &&
          [0, 1].map((i) => {
            const q = (t * 0.4 + i * 0.5) % 1;
            return (
              <Txt key={i} x={62 + q * 22} y={-44 - q * 34} s={16 + q * 12} c={NAVY} o={Math.sin(q * Math.PI)}>
                z
              </Txt>
            );
          })}
        {children}
      </g>
    </g>
  );
};
/** a note lying flat, seen from above; k = its size */
export const Flat: React.FC<{x: number; y: number; w?: number; a?: number; o?: number; hero?: boolean}> = ({x, y, w = 60, a = 0, o = 1, hero}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 60})`} opacity={o}>
    <rect x={-29} y={-13} width={60} height={30} rx={2} fill="#5a4636" opacity={0.18} />
    <rect x={-30} y={-15} width={60} height={30} rx={2} fill={hero ? 'url(#qNote)' : 'url(#qPale)'} stroke={INK} strokeWidth={1.8} />
    <rect x={-26} y={-11} width={52} height={22} fill="none" stroke="#c9584f" strokeWidth={0.8} />
    {hero ? (
      <g fill={INK}>
        <circle cx={-7} cy={-2} r={3} />
        <circle cx={7} cy={-2} r={3} />
        <path d="M-5 4Q0 9 5 4" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
      </g>
    ) : (
      <Txt x={0} y={5} s={14} c="#8c2f35">
        ₹100
      </Txt>
    )}
  </g>
);
/** a bundle: n layers of notes seen from the front */
export const Bundle: React.FC<{x: number; y: number; w?: number; n?: number; band?: boolean; a?: number}> = ({x, y, w = 200, n = 8, band = true, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <ellipse cy={2} rx={w * 0.56} ry={w * 0.05} fill="#5a4636" opacity={0.22} />
    {[...Array(Math.max(0, Math.round(n)))].map((_, i) => (
      <rect key={i} x={-w / 2 + (rnd(i * 3.7) - 0.5) * w * 0.05} y={-(i + 1) * w * 0.055} width={w} height={w * 0.058} rx={3} fill={i % 2 ? '#ffc0b3' : '#f79f93'} stroke={INK} strokeWidth={2.2} />
    ))}
    {n >= 1 && <path d={`M${-w * 0.46} ${-Math.round(n) * w * 0.055}L${-w * 0.34} ${-Math.round(n) * w * 0.055 - w * 0.12}H${w * 0.34}L${w * 0.46} ${-Math.round(n) * w * 0.055}Z`} fill="url(#qNote)" stroke={INK} strokeWidth={2.4} />}
    {band && n >= 2 && <rect x={-w * 0.09} y={-Math.round(n) * w * 0.055 - w * 0.12} width={w * 0.18} height={Math.round(n) * w * 0.055 + w * 0.12} fill="#fffaf0" stroke={INK} strokeWidth={2.2} />}
  </g>
);

/* ---------- the two kinds of paper ---------- */
/** turquoise: what the bank owes somebody. x,y = the middle */
export const Card: React.FC<{x: number; y: number; s?: number; name: string; sum: string; a?: number; o?: number; top?: string}> = ({x, y, s = 1, name, sum, a = 0, o = 1, top = 'DEPOSIT'}) =>
  s <= 0.01 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
      <rect x={-164} y={-88} width={336} height={188} rx={20} fill="#5a4636" opacity={0.2} />
      <rect x={-168} y={-94} width={336} height={188} rx={20} fill="url(#qCard)" stroke={INK} strokeWidth={5} />
      <path d="M-164 -46Q0 -70 164 -46V-74Q164 -90 148 -90H-148Q-164 -90 -164 -74Z" fill="#fff" opacity={0.32} />
      <Txt x={-146} y={-56} s={22} c="#17555a" anchor="start">
        {top}
      </Txt>
      <Txt x={0} y={-4} s={name.length > 9 ? 38 : 44} c="#fff">
        {name}
      </Txt>
      <rect x={-146} y={16} width={292} height={62} rx={12} fill="#fffdf4" stroke={INK} strokeWidth={3} />
      <Txt x={0} y={64} s={46} c={NAVY}>
        {sum}
      </Txt>
    </g>
  );
/** coral: what somebody owes the bank. It hangs from x,y */
export const Ribbon: React.FC<{t: number; x: number; y: number; s?: number; sum: string; o?: number; swing?: number; string?: number; top?: string}> = ({t, x, y, s = 1, sum, o = 1, swing = 1, string = 46, top = 'LOAN'}) =>
  s <= 0.01 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.1, 0.2) * 5 * swing}) scale(${s})`} opacity={o} strokeLinejoin="round">
      {string > 0 && <path d={`M0 0V${string}`} stroke={INK} strokeWidth={5} />}
      {string > 0 && <circle r={9} fill="url(#qCoral)" stroke={INK} strokeWidth={4} />}
      <g transform={`translate(0 ${string})`}>
        <path d="M-124 0H124V104L104 88L84 104V104H-84L-104 88L-124 104Z" fill="#5a4636" opacity={0.2} transform="translate(5 7)" />
        <path d="M-124 0H124V112L104 94L84 112H-84L-104 94L-124 112Z" fill="url(#qCoral)" stroke={INK} strokeWidth={5} />
        <Txt x={0} y={34} s={25} c="#ffe9df">
          {top}
        </Txt>
        <Txt x={0} y={82} s={49} c="#fff">
          {sum}
        </Txt>
      </g>
    </g>
  );

/* ---------- bank things ---------- */
/** a marble counter from x0 to x1 with its top at y */
export const Counter: React.FC<{x0: number; x1: number; y: number; h?: number}> = ({x0, x1, y, h = 500}) => (
  <g strokeLinejoin="round">
    <rect x={x0 + 16} y={y + 22} width={x1 - x0 - 32} height={h} fill="url(#qFront)" stroke={INK} strokeWidth={4} />
    {[...Array(Math.max(1, Math.floor((x1 - x0) / 330)))].map((_, i, A) => {
      const w = (x1 - x0 - 60) / A.length;
      return <rect key={i} x={x0 + 46 + i * w} y={y + 66} width={w - 30} height={h - 90} rx={6} fill="#6fbdb7" opacity={0.75} stroke={BRASS} strokeWidth={6} />;
    })}
    <rect x={x0} y={y} width={x1 - x0} height={34} rx={8} fill="url(#qMarble)" stroke={INK} strokeWidth={4} />
    <path d={`M${x0 + 30} ${y + 12}h${(x1 - x0) * 0.3}M${x0 + (x1 - x0) * 0.5} ${y + 20}h${(x1 - x0) * 0.22}`} stroke="#d9cbb3" strokeWidth={4} strokeLinecap="round" />
  </g>
);
/** the brass tray with the notes that stay. n = how many layers lie in it; word = 0..1 the engraving */
export const Tray: React.FC<{x: number; y: number; s?: number; n: number; word?: number; sum?: string}> = ({x, y, s = 1, n, word = 1, sum}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={3} rx={218} ry={13} fill="#5a4636" opacity={0.25} />
    {[-88, 88].map((d, k) => (
      <Bundle key={d} x={d} y={-24} w={158} n={n / 2 + (k ? 0 : 0.5)} band={false} />
    ))}
    <path d="M-214 -52H214L190 0H-190Z" fill="url(#qBrass)" stroke={INK} strokeWidth={5} />
    <path d="M-204 -44H204" stroke="#fffbe0" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    <g opacity={word}>
      <Txt x={0} y={-11} s={32} c="#6d430c">
        RESERVES
      </Txt>
    </g>
    {sum && (
      <g transform="translate(0 32)">
        <rect x={-88} y={-22} width={176} height={52} rx={12} fill={CREAM} stroke={INK} strokeWidth={4} />
        <Txt x={0} y={17} s={36} c={NAVY}>
          {sum}
        </Txt>
      </g>
    )}
  </g>
);

/* ---------- the car ---------- */
const LPlate: React.FC<{x: number; y: number; s?: number; a?: number; o?: number}> = ({x, y, s = 1, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <rect x={-38} y={-38} width={76} height={76} rx={6} fill="#fff" stroke={INK} strokeWidth={4.5} />
    <path d="M-15 -25H-1V13H21V26H-15Z" fill="#e02f2f" />
  </g>
);
export {LPlate};
const CUP = (t: number, x: number, y: number, s = 1, a = 0) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M38 -36q34 0 30 22q-4 20 -38 18" stroke={INK} strokeWidth={14} fill="none" />
    <path d="M38 -36q34 0 30 22q-4 20 -38 18" stroke="#fff" strokeWidth={7} fill="none" />
    <path d="M-44 -48H44Q44 20 14 26H-14Q-44 20 -44 -48Z" fill="#fff" stroke={INK} strokeWidth={5} />
    <ellipse cy={-48} rx={44} ry={9} fill="#c98a4a" stroke={INK} strokeWidth={4.5} />
    <path d="M-34 -16Q0 -4 34 -16" stroke={TEAL} strokeWidth={8} fill="none" />
    {[0, 1].map((i) => {
      const q = (t * 0.5 + i * 0.5) % 1;
      return <path key={i} d={`M${-12 + i * 24} ${-62 - q * 40}q10 -12 0 -24t0 -24`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.75} />;
    })}
  </g>
);
/** a teacup drawn into the raised hand: fingers of teachersit are at 490,370 */
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s, a}) => CUP(t, x, y, s, a);
const Belt: React.FC<{d: string}> = ({d}) => (
  <g fill="none" strokeLinecap="butt">
    <path d={d} stroke={INK} strokeWidth={27} />
    <path d={d} stroke="#5d6b78" strokeWidth={20} />
    <path d={d} stroke="#8494a1" strokeWidth={4} />
  </g>
);
const Wheel: React.FC<{cx: number; cy: number; rx: number; ry: number; gaps?: [number, number][]; a?: number}> = ({cx, cy, rx, ry, gaps = [], a = 0}) => {
  // an arc for each piece of the ring that no fist covers
  const cuts = gaps.length ? gaps : ([[0, 0]] as [number, number][]);
  const pt = (g: number) => `${cx + Math.cos((g * Math.PI) / 180) * rx} ${cy + Math.sin((g * Math.PI) / 180) * ry}`;
  const arcs = cuts.map((c, i) => {
    const from = c[1],
      to = cuts[(i + 1) % cuts.length][0] + (i === cuts.length - 1 ? 360 : 0);
    return `M${pt(from)}A${rx} ${ry} 0 ${to - from > 180 ? 1 : 0} 1 ${pt(to - 0.01)}`;
  });
  return (
    <g fill="none" strokeLinecap="round">
      <g transform={`rotate(${a} ${cx} ${cy})`}>
        <path d={`M${cx - rx * 0.86} ${cy + 4}H${cx + rx * 0.86}M${cx} ${cy}V${cy + ry * 0.9}`} stroke={INK} strokeWidth={24} />
        <path d={`M${cx - rx * 0.86} ${cy + 4}H${cx + rx * 0.86}M${cx} ${cy}V${cy + ry * 0.9}`} stroke="#8fa2ab" strokeWidth={14} />
        <ellipse cx={cx} cy={cy + 6} rx={36} ry={28} fill="#5d6b78" stroke={INK} strokeWidth={6} />
      </g>
      {arcs.map((d, i) => (
        <g key={i}>
          <path d={d} stroke={INK} strokeWidth={30} />
          <path d={d} stroke="#e9c9a0" strokeWidth={19} />
        </g>
      ))}
    </g>
  );
};
export type CarFolk = {mood?: Mood; lx?: number; ly?: number; turn?: number};
/** the car from the front: she sits on the left of the picture (the right-hand seat), the teacher on the right. x,y = the ground */
export const CarFront: React.FC<{t: number; x: number; y: number; s?: number; girl?: CarFolk; teacher?: CarFolk; note?: number; steer?: number; bump?: number; plate?: number; cup?: number; pose?: 'sit' | 'note'; children?: any; wind?: any; alone?: boolean}> = ({
  t, x, y, s = 1, girl = {}, teacher = {}, steer = 0, bump = 0, plate = 0, cup = 0, pose = 'sit', note = 0, children, wind, alone,
}) => {
  const j = sn(t, 0.16) * 1.4 + bump;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={2} rx={430} ry={24} fill="#4a3a2e" opacity={0.3} />
      {[-300, 300].map((d) => (
        <g key={d}>
          <rect x={d - 62} y={-128} width={124} height={130} rx={34} fill="#4c4a4d" stroke={INK} strokeWidth={6} />
          <rect x={d - 34} y={-120} width={8} height={112} fill="#6b696c" />
          <rect x={d + 20} y={-120} width={8} height={112} fill="#6b696c" />
        </g>
      ))}
      <g transform={`translate(0 ${j})`}>
        {/* seats */}
        {[-168, 168].map((d) => (
          <g key={d}>
            <rect x={d - 44} y={-706} width={88} height={86} rx={26} fill="#f3dcb6" stroke={INK} strokeWidth={5} />
            <path d={`M${d - 118} -300V-590Q${d - 118} -640 ${d - 66} -640H${d + 66}Q${d + 118} -640 ${d + 118} -590V-300Z`} fill="#f7e6c6" stroke={INK} strokeWidth={5} />
          </g>
        ))}
        <path d="M-392 -330L-352 -330L-300 -745H300L352 -330L392 -330L330 -775Q326 -790 308 -790H-308Q-326 -790 -330 -775Z" fill="url(#qCar)" stroke={INK} strokeWidth={5} />
        {alone && <Wheel cx={-166} cy={-392} rx={76} ry={63} a={steer} />}
        {!alone && <Actor t={t} id="girldrive" x={-166} y={-100} s={0.565} shade={false} mood={girl.mood} lx={girl.lx} ly={girl.ly} turn={girl.turn}>
          <Belt d="M168 262Q210 380 336 540" />
          <Wheel cx={247} cy={430} rx={134} ry={112} gaps={[[-38, -2], [182, 218]]} a={steer} />
        </Actor>}
        <Actor t={t} id={pose === 'sit' ? 'teachersit' : 'teachernote'} x={pose === 'sit' ? 172 : 158} y={-60} s={0.565} shade={false} mood={teacher.mood ?? 'smile'} lx={teacher.lx} ly={teacher.ly} turn={teacher.turn}>
          {pose === 'sit' && <Peek t={t} p={note} />}
          <Belt d={pose === 'sit' ? 'M330 262Q290 420 110 600' : 'M440 262Q380 420 190 600'} />
          {pose === 'sit' && CUP(t, 486, 330 - cup * 9, 1.15, 0)}
          {wind}
        </Actor>
        {/* the glass */}
        <path d="M-352 -330L-300 -745H300L352 -330Z" fill="#dff6fb" opacity={0.13} />
        <path d="M-252 -720L-296 -380M-214 -720L-268 -380" stroke="#fff" strokeWidth={13} opacity={0.32} strokeLinecap="round" />
        <path d="M-352 -330L-300 -745H300L352 -330Z" fill="none" stroke={INK} strokeWidth={5} />
        {/* bonnet and nose */}
        <path d="M-424 -110Q-438 -280 -372 -338Q0 -392 372 -338Q438 -280 424 -110Q424 -62 380 -62H-380Q-424 -62 -424 -110Z" fill="url(#qCar)" stroke={INK} strokeWidth={6} />
        <path d="M-346 -318Q0 -366 346 -318" stroke="#e4fffb" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.75} />
        <path d="M-212 -338Q-196 -250 -160 -206M212 -338Q196 -250 160 -206" stroke="#1f7f7d" strokeWidth={5} fill="none" opacity={0.6} />
        {[-312, 312].map((d) => (
          <g key={d}>
            <circle cx={d} cy={-218} r={58} fill="url(#qSteel)" stroke={INK} strokeWidth={5} />
            <circle cx={d} cy={-218} r={44} fill="#fff6d0" stroke={INK} strokeWidth={4} />
            <path d={`M${d - 24} -236q12 -16 28 -16`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <path d="M-196 -204Q0 -178 196 -204L176 -146Q0 -124 -176 -146Z" fill="#e8f3f3" stroke={INK} strokeWidth={5} />
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${i * 46} ${-186 + Math.abs(i) * -3}V${-140 - Math.abs(i) * 2}`} stroke="#7d9298" strokeWidth={6} />
        ))}
        <rect x={-410} y={-112} width={820} height={46} rx={22} fill="url(#qSteel)" stroke={INK} strokeWidth={5} />
        {plate < 1 && <LPlate x={0 + plate * 60} y={-246 + plate * plate * 240} s={1.28} a={plate * 70} />}
        {children}
      </g>
    </g>
  );
};
/** the pocket of the cardigan of teachersit (in the picture's pixels); p = how far the note looks out of it */
const Peek: React.FC<{t: number; p: number}> = ({t, p}) => (
  <g transform="translate(192 432) rotate(-6)">
    <clipPath id="peek">
      <rect x={-90} y={-200} width={180} height={206} />
    </clipPath>
    {p > 0 && (
      <g clipPath="url(#peek)">
        <g transform={`translate(0 ${4 + (1 - p) * 25}) rotate(${-14 + p * 8 + sn(t, 1.3) * 4})`}>
          <Note t={t} x={0} y={36} s={0.6} legs={false} lx={0.8} mood="sly" num={false} />
        </g>
      </g>
    )}
    <path d="M-50 0H50V70Q50 86 34 86H-34Q-50 86 -50 70Z" fill="#6ea9d3" stroke="#2f5f86" strokeWidth={4} />
    <path d="M-50 16H50" stroke="#2f5f86" strokeWidth={3} />
    {p > 1.5 && (
      <g fill="none">
        <circle cy={-10} r={112} stroke="#fff" strokeWidth={18} />
        <circle cy={-10} r={112} stroke={CORAL} strokeWidth={10} />
      </g>
    )}
  </g>
);
/** from behind: her hair is on the right now */
export const CarBack: React.FC<{t: number; x: number; y: number; s?: number; plate?: number}> = ({t, x, y, s = 1, plate = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={2} rx={430} ry={24} fill="#4a3a2e" opacity={0.3} />
    {[-300, 300].map((d) => (
      <rect key={d} x={d - 62} y={-128} width={124} height={130} rx={34} fill="#4c4a4d" stroke={INK} strokeWidth={6} />
    ))}
    <g transform={`translate(0 ${sn(t, 0.16) * 1.4})`}>
      <path d="M-392 -330L-330 -775Q-326 -790 -308 -790H308Q326 -790 330 -775L392 -330H352L300 -745H-300L-352 -330Z" fill="url(#qCar)" stroke={INK} strokeWidth={5} />
      {/* him, silver; her, black */}
      <g transform="translate(0 -138) scale(1 .73)">
      <path d="M-250 -520Q-262 -716 -168 -720Q-74 -716 -88 -520Q-168 -496 -250 -520Z" fill="#d8dcde" stroke={INK} strokeWidth={5} />
      <path d="M-226 -600Q-200 -676 -168 -690M-196 -580Q-176 -660 -140 -672" stroke="#a9adb0" strokeWidth={6} fill="none" />
      <path d="M62 -484Q50 -700 166 -712Q284 -700 272 -484Q246 -462 220 -482Q166 -462 114 -482Q88 -462 62 -484Z" fill="#2a2524" stroke={INK} strokeWidth={5} />
      <path d="M108 -560Q104 -650 160 -684M226 -560Q232 -640 196 -680" stroke="#59504e" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
      {[-168, 168].map((d) => (
        <g key={d}>
          <path d={`M${d - 122} -300V-478Q${d - 122} -520 ${d - 76} -520H${d + 76}Q${d + 122} -520 ${d + 122} -478V-300Z`} fill="#f7e6c6" stroke={INK} strokeWidth={5} />
          <path d={`M${d - 90} -470H${d + 90}`} stroke="#e2c691" strokeWidth={6} />
        </g>
      ))}
      <path d="M-424 -110Q-438 -290 -380 -366Q0 -404 380 -366Q438 -290 424 -110Q424 -62 380 -62H-380Q-424 -62 -424 -110Z" fill="url(#qCar)" stroke={INK} strokeWidth={6} />
      <path d="M-350 -342Q0 -378 350 -342" stroke="#e4fffb" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.75} />
      {[-340, 340].map((d) => (
        <rect key={d} x={d - 34} y={-262} width={68} height={92} rx={24} fill="#ef6f63" stroke={INK} strokeWidth={5} />
      ))}
      <rect x={-410} y={-112} width={820} height={46} rx={22} fill="url(#qSteel)" stroke={INK} strokeWidth={5} />
      {plate < 1 && <LPlate x={0} y={-224} s={1.5} />}
    </g>
  </g>
);
/** from the side, driving to the right; the far side is the left-hand side of the car. roll = distance driven */
export const CarSide: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; girl?: CarFolk; teacher?: CarFolk; note?: number; bump?: number; empty?: boolean; pupil?: boolean; plate?: boolean; children?: any}> = ({
  t, x, y, s = 1, roll = 0, girl = {}, teacher = {}, note = 0, bump = 0, empty, pupil, plate = true, children,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={2} rx={470} ry={20} fill="#4a3a2e" opacity={0.3} />
    <g transform={`translate(0 ${sn(t, 0.17) * 1.6 + bump})`}>
      <clipPath id="sideDoor">
        <rect x={-460} y={-900} width={920} height={700} />
      </clipPath>
      <g clipPath="url(#sideDoor)">
      <path d="M-180 -300V-470Q-176 -510 -140 -506L-104 -500Q-84 -496 -84 -470V-300Z" fill="#f3dcb6" stroke={INK} strokeWidth={5} />
      <Actor t={t} id="teachersit" x={96} y={-2} s={0.5} shade={false} mood={teacher.mood ?? 'smile'} lx={teacher.lx} ly={teacher.ly} turn={teacher.turn}>
        <Peek t={t} p={note} />
        <Belt d="M196 262Q240 420 330 600" />
        {CUP(t, 486, 326, 1.15, 0)}
      </Actor>
      {!empty && !pupil && (
        <Actor t={t} id="girlcount" x={-38} y={28} s={0.5} shade={false} mood={girl.mood ?? 'focus'} lx={girl.lx} ly={girl.ly} turn={girl.turn}>
          <Belt d="M92 300Q140 420 250 560" />
        </Actor>
      )}
      {pupil && (
        // the new pupil: a scarf, sunglasses, a very straight back
        <g transform="translate(-38 -300)">
          <path d="M-86 60Q-90 -110 -20 -130Q74 -120 84 60Z" fill="#b79ae0" stroke={INK} strokeWidth={5} />
          <path d="M40 -60Q110 -40 142 -66" stroke={INK} strokeWidth={44} fill="none" strokeLinecap="round" />
          <path d="M40 -60Q110 -40 142 -66" stroke="#b79ae0" strokeWidth={34} fill="none" strokeLinecap="round" />
          <circle cx={150} cy={-68} r={17} fill="#c98a5c" stroke={INK} strokeWidth={4} />
          <ellipse cx={4} cy={-196} rx={56} ry={66} fill="#c98a5c" stroke={INK} strokeWidth={5} />
          <path d="M-60 -176Q-76 -280 6 -276Q66 -272 62 -218Q20 -240 -10 -214Q-22 -190 -18 -150Q-60 -120 -60 -176Z" fill="#fff" stroke={INK} strokeWidth={5} />
          <path d="M-52 -150Q-94 -130 -122 -156" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" />
          <rect x={8} y={-214} width={54} height={30} rx={12} fill={NAVY} stroke={INK} strokeWidth={4} />
          <path d="M22 -152Q36 -144 48 -156" stroke="#a8443f" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      )}
      </g>
      {children}
      {/* steering wheel, screen, body */}
      <g transform="translate(66 -398) rotate(18)">
        <ellipse rx={15} ry={66} fill="none" stroke={INK} strokeWidth={17} />
        <ellipse rx={15} ry={66} fill="none" stroke="#e9c9a0" strokeWidth={9} />
      </g>
      <path d="M176 -318L262 -330L196 -560L176 -556Z" fill="#dff6fb" opacity={0.55} stroke={INK} strokeWidth={5} />
      <path d="M-448 -150Q-452 -300 -330 -318Q-220 -330 -150 -318H190Q300 -318 392 -276Q458 -246 456 -150Q456 -96 416 -92H-416Q-448 -96 -448 -150Z" fill="url(#qCar)" stroke={INK} strokeWidth={6} />
      <path d="M-410 -262Q-330 -300 -150 -298H180Q300 -296 380 -258" stroke="#e4fffb" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />
      <path d="M-140 -314V-112M168 -314L176 -112" stroke="#1f7f7d" strokeWidth={5} opacity={0.6} />
      <rect x={104} y={-270} width={44} height={12} rx={6} fill="url(#qSteel)" stroke={INK} strokeWidth={3} />
      <ellipse cx={432} cy={-214} rx={20} ry={32} fill="#fff6d0" stroke={INK} strokeWidth={5} />
      <rect x={-456} y={-236} width={24} height={46} rx={10} fill="#ef6f63" stroke={INK} strokeWidth={4} />
      {plate && (
        <g>
          <g transform="translate(462 -150) skewY(-8) scale(.5 1)"><LPlate x={0} y={0} s={0.9} /></g>
          <g transform="translate(-458 -140) skewY(8) scale(.5 1)"><LPlate x={0} y={0} s={0.9} /></g>
        </g>
      )}
    </g>
    {[-262, 268].map((d) => (
      <g key={d} transform={`translate(${d} -76) rotate(${(roll / (76 * s)) * 57.3})`}>
        <circle r={78} fill="#4c4a4d" stroke={INK} strokeWidth={6} />
        <circle r={46} fill="url(#qSteel)" stroke={INK} strokeWidth={5} />
        {[0, 72, 144, 216, 288].map((a) => (
          <rect key={a} x={-5} y={-40} width={10} height={32} rx={4} fill="#7d9298" transform={`rotate(${a})`} />
        ))}
        <circle r={11} fill={TEAL} stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);

/* ---------- what the loans have bought ---------- */
/** the trumpet; the bell is on the right, the mouthpiece at x,y */
export const Trumpet: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[['#3b2417', 1], ['url(#qBrassH)', 0]].map(([c, o]) => (
      <g key={c as string} stroke={o ? INK : '#e8b94f'} fill="none">
        <path d="M30 0H270" strokeWidth={o ? 27 : 17} />
        <path d="M110 0Q70 0 70 36Q70 70 110 70H214Q252 70 252 36Q252 0 214 0" strokeWidth={o ? 24 : 14} />
      </g>
    ))}
    <path d="M36 -5H262M96 65H214" stroke="#fff6cc" strokeWidth={4} fill="none" />
    <path d="M258 -12Q330 -18 372 -70Q392 0 372 70Q330 18 258 12Z" fill="url(#qBrass)" stroke={INK} strokeWidth={5} />
    <ellipse cx={374} rx={15} ry={71} fill="#a8741f" stroke={INK} strokeWidth={5} />
    <path d="M0 -14Q-12 0 0 14L16 8H36V-8H16Z" fill="url(#qBrass)" stroke={INK} strokeWidth={4.5} />
    {[128, 162, 196].map((v) => (
      <g key={v}>
        <rect x={v - 13} y={-28} width={26} height={90} rx={7} fill="url(#qBrassH)" stroke={INK} strokeWidth={4.5} />
        <rect x={v - 5} y={-48} width={10} height={22} fill="#fff3c4" stroke={INK} strokeWidth={3.5} />
        <ellipse cx={v} cy={-50} rx={13} ry={5} fill="#fff" stroke={INK} strokeWidth={3.5} />
      </g>
    ))}
  </g>
);
/** a very large white dog, walking right. feet on y */
export const Dog: React.FC<{t: number; x: number; y: number; s?: number; go?: number; pace?: number; cap?: boolean; paw?: number; flip?: boolean; joy?: boolean}> = ({t, x, y, s = 1, go = 1, pace = 1.1, cap, paw = 0, flip, joy}) => {
  const ph = t * pace * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 9 * go,
    leg = (d: number, k: number) => Math.sin(ph + k * Math.PI) * 42 * go + d;
  const Leg = ({d, k, back: b}: {d: number; k: number; back?: boolean}) => {
    const f = leg(d, k),
      lift = Math.max(0, Math.cos(ph + k * Math.PI)) * 22 * go;
    return <path d={`M${d - 42} -250L${f - 34} ${-26 - lift}Q${f - 40} ${-lift} ${f - 14} ${-lift}H${f + 34}Q${f + 54} ${-8 - lift} ${f + 36} ${-32 - lift}L${d + 44} -250Z`} fill={b ? '#e2d6c8' : 'url(#qFur)'} stroke={INK} strokeWidth={6} />;
  };
  // a woolly outline: bumps around an oval
  const wool = (cx: number, cy: number, rx: number, ry: number, n: number, b: number) =>
    [...Array(n)].map((_, i) => {
      const g0 = (i / n) * 2 * Math.PI,
        g1 = ((i + 1) / n) * 2 * Math.PI,
        gm = (g0 + g1) / 2;
      return `${i ? '' : `M${cx + Math.cos(g0) * rx} ${cy + Math.sin(g0) * ry}`}Q${cx + Math.cos(gm) * (rx + b)} ${cy + Math.sin(gm) * (ry + b)} ${cx + Math.cos(g1) * rx} ${cy + Math.sin(g1) * ry}`;
    }).join('') + 'Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={4} rx={330} ry={22} fill="#4a3a2e" opacity={0.26} />
      <Leg d={-150} k={0.5} back />
      <Leg d={130} k={0} back />
      <Leg d={-190} k={0} />
      {paw <= 0 && <Leg d={180} k={0.5} />}
      <g transform={`translate(0 ${-bob})`}>
        <path d={wool(-322, -400, 66, 74, 9, 34)} fill="url(#qFur)" stroke={INK} strokeWidth={6} transform={`rotate(${sn(t, joy ? 0.35 : 0.8) * 16} -250 -340)`} />
        <path d={wool(-20, -300, 262, 146, 17, 42)} fill="url(#qFur)" stroke={INK} strokeWidth={6} />
        <path d="M-150 -330q24 26 50 4M-40 -270q26 28 54 4M70 -350q24 26 50 4M-90 -230q24 22 46 4" stroke="#cbbba8" strokeWidth={7} fill="none" />
      </g>
      {paw <= 0 ? null : <path d={`M150 -220L${250 + 50 * paw} ${-180 - 60 * paw}Q${300 + 40 * paw} ${-200 - 70 * paw} ${296 + 44 * paw} ${-166 - 60 * paw}Q${280 + 40 * paw} ${-130 - 50 * paw} ${240 + 40 * paw} ${-140 - 40 * paw}L170 -130Z`} fill="url(#qFur)" stroke={INK} strokeWidth={6} />}
      <g transform={`translate(262 ${-452 - bob * 1.3}) rotate(${sn(t, 1.9) * 3})`}>
        <path d={wool(0, 0, 112, 104, 12, 26)} fill="url(#qFur)" stroke={INK} strokeWidth={6} />
        <path d="M-92 -66Q-160 -60 -150 30Q-140 78 -104 60Q-84 0 -66 -44Z" fill="#eadfd2" stroke={INK} strokeWidth={6} />
        <path d="M22 6Q60 -14 116 0Q146 20 122 52Q74 78 26 54Q0 30 22 6Z" fill="#fff" stroke={INK} strokeWidth={5} />
        <ellipse cx={118} cy={10} rx={24} ry={18} fill={INK} />
        <ellipse cx={112} cy={4} rx={7} ry={4} fill="#fff" opacity={0.7} />
        <path d={joy ? 'M50 40Q84 74 112 44' : 'M54 44Q84 58 108 44'} stroke={INK} strokeWidth={6} fill="none" />
        {joy && <path d="M70 52Q70 96 88 96Q104 94 98 54Z" fill="#f28a8a" stroke={INK} strokeWidth={5} />}
        {[-6, 52].map((d) =>
          blink(t, 0.7) > 0.7 || joy ? (
            <path key={d} d={`M${d - 13} -26q13 -14 26 0`} stroke={INK} strokeWidth={6} fill="none" />
          ) : (
            <g key={d}>
              <ellipse cx={d} cy={-28} rx={12} ry={15} fill={INK} />
              <circle cx={d + 4} cy={-34} r={5} fill="#fff" />
            </g>
          ),
        )}
        {cap ? (
          <g>
            <path d={wool(-4, -104, 96, 52, 9, 22)} fill="#bfeaf0" stroke={INK} strokeWidth={5} />
            <path d="M-96 -76Q0 -44 90 -78" stroke="#fff" strokeWidth={14} fill="none" />
          </g>
        ) : (
          <Rose x={-62} y={-84} s={1.25} />
        )}
      </g>
    </g>
  );
};
export const Rose: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round">
    <path d="M14 14Q44 6 52 26Q30 38 14 20Z" fill="#7fb069" />
    <circle r={25} fill="#f58e93" />
    <path d="M-22 -4Q-8 -26 12 -18Q26 -8 14 6Q2 16 -8 6Q-14 -6 2 -8" fill="none" />
    <path d="M-20 12Q0 26 20 10" fill="none" />
  </g>
);
/** a bath on brass feet; x,y = the ground */
export const Bath: React.FC<{t: number; x: number; y: number; s?: number; foam?: boolean; small?: boolean}> = ({t, x, y, s = 1, foam = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={3} rx={300} ry={16} fill="#5a4636" opacity={0.24} />
    {[-190, 190].map((d) => (
      <path key={d} d={`M${d - 24} -52Q${d - 44} -14 ${d - 6} 0H${d + 12}Q${d + 40} -20 ${d + 24} -52Z`} fill="url(#qBrass)" stroke={INK} strokeWidth={5} />
    ))}
    {foam && (
      <g fill="#fff" stroke="#9cc9d8" strokeWidth={4}>
        {[...Array(11)].map((_, i) => (
          <circle key={i} cx={-250 + i * 50} cy={-226 + sn(t, 2.2, i * 0.17) * 7 - (i % 3) * 14} r={34 + (i % 3) * 9} />
        ))}
      </g>
    )}
    <path d="M-318 -222H318Q316 -60 170 -44H-170Q-316 -60 -318 -222Z" fill="url(#qGlass)" stroke={INK} strokeWidth={6} />
    <rect x={-336} y={-246} width={672} height={34} rx={17} fill="#fff" stroke={INK} strokeWidth={6} />
    <path d="M-262 -180Q-246 -96 -176 -74" stroke="#a9d9e3" strokeWidth={12} fill="none" />
  </g>
);

/* ---------- small things ---------- */
/** her notebook, seen from the front */
export const Book: React.FC<{x: number; y: number; w: number; h: number; a?: number; children?: any}> = ({x, y, w, h, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <rect x={-w / 2 + 12} y={-h / 2 + 16} width={w} height={h} rx={22} fill="#5a4636" opacity={0.22} />
    <rect x={-w / 2 - 16} y={-h / 2 - 12} width={w + 32} height={h + 24} rx={24} fill="url(#qCoral)" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="#fffdf4" stroke={INK} strokeWidth={4} />
    {[...Array(Math.floor(h / 74) - 1)].map((_, i) => (
      <path key={i} d={`M${-w / 2 + 70} ${-h / 2 + 92 + i * 74}H${w / 2 - 26}`} stroke="#bfe0e6" strokeWidth={3} />
    ))}
    <path d={`M${-w / 2 + 56} ${-h / 2}V${h / 2}`} stroke="#f3aaa2" strokeWidth={3} />
    {[...Array(Math.floor(h / 84))].map((_, i) => (
      <g key={i}>
        <circle cx={-w / 2 + 24} cy={-h / 2 + 50 + i * 84} r={9} fill="#d8c9b4" />
        <path d={`M${-w / 2 + 24} ${-h / 2 + 50 + i * 84}Q${-w / 2 - 14} ${-h / 2 + 30 + i * 84} ${-w / 2 - 30} ${-h / 2 + 50 + i * 84}`} stroke={INK} strokeWidth={6} fill="none" />
      </g>
    ))}
    {children}
  </g>
);
/** an arm that comes in and holds something: the fingertips are at x,y; a = where it comes from (0 = from above) */
export const Arm: React.FC<{x: number; y: number; s?: number; a?: number; sleeve?: string; skin?: string; open?: boolean; children?: any}> = ({x, y, s = 1, a = 0, sleeve = '#f6cf4d', skin = '#c98a5c', open, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {children}
    <path d="M-46 -150L-62 -900H62L46 -150Z" fill={sleeve} stroke={INK} strokeWidth={6} />
    <rect x={-54} y={-176} width={108} height={42} rx={14} fill={sleeve} stroke={INK} strokeWidth={6} />
    {open ? (
      <path d="M-34 -136Q-48 -70 -44 -40Q-56 0 -40 6Q-26 6 -24 -26Q-22 20 -8 20Q6 20 6 -22Q10 14 22 12Q36 8 30 -34Q40 -10 50 -18Q60 -30 40 -74L34 -136Z" fill={skin} stroke={INK} strokeWidth={5} />
    ) : (
      <g fill={skin} stroke={INK} strokeWidth={5}>
        <path d="M-32 -136Q-52 -80 -36 -52L-14 4Q-2 12 6 0L18 -44Q46 -70 32 -136Z" />
        <path d="M22 -96Q34 -44 10 -4Q0 6 -8 -2Q6 -34 0 -70" />
      </g>
    )}
  </g>
);
/** The fountain. Every basin is as deep as the first and four fifths as wide, and so is every fall: areas and widths are to scale */
export type Pour = {fall: number; keep: number};
const BW = 460,
  BH = 132;
export const basin = (i: number) => {
  let x = 0,
    y = 0,
    w = BW;
  for (let k = 0; k < i; k++) {
    const q = Math.pow(0.8, k),
      n = w * 0.8;
    x += w / 2 + 10 * q + n / 2 - 24 * q;
    y += 235 * q;
    w = n;
  }
  const q = Math.pow(0.8, i),
    k = i > 4 ? Math.pow(0.8, i - 4) : 1;
  return {x, y, w, h: BH * k, f: 100 * q, fx: i ? x - w / 2 + 24 * q / 0.8 + 12 * q + 30 * q : -120, up: i ? 235 * Math.pow(0.8, i - 1) : 420};
};
export const Fountain: React.FC<{t: number; n: number; ground: number; pour: (i: number) => Pour; gone?: (i: number) => number}> = ({t, n, ground, pour, gone}) => (
  <g strokeLinejoin="round">
    {[...Array(n)].map((_, i) => {
      const b = basin(i),
        G = gone ? gone(i) : 0;
      return (
        <g key={i} opacity={1 - G} transform={`translate(0 ${-G * 260})`}>
          <path d={`M${b.x - b.w * 0.1} ${b.y + b.h - 4}H${b.x + b.w * 0.1}L${b.x + b.w * 0.13} ${ground}H${b.x - b.w * 0.13}Z`} fill="url(#qFront)" stroke={INK} strokeWidth={Math.max(2, b.w * 0.011)} />
          <rect x={b.x - b.w * 0.2} y={ground - b.w * 0.06} width={b.w * 0.4} height={b.w * 0.08} rx={6} fill="url(#qMarble)" stroke={INK} strokeWidth={Math.max(2, b.w * 0.011)} />
        </g>
      );
    })}
    {[...Array(n)].map((_, i) => {
      const b = basin(i),
        q = pour(i),
        G = gone ? gone(i) : 0,
        lw = Math.max(2, b.w * 0.013),
        pad = b.w * 0.05,
        wh = b.h * 0.56 * cl(q.keep),
        top = b.y + b.h * 0.86 - wh;
      return (
        <g key={i} opacity={1 - G} transform={`translate(0 ${-G * 260}) rotate(${G * 20} ${b.x} ${b.y})`}>
          <path d={`M${b.x - b.w / 2} ${b.y}H${b.x + b.w / 2}L${b.x + b.w / 2 - pad * 0.6} ${b.y + b.h * 0.8}Q${b.x + b.w / 2 - pad} ${b.y + b.h} ${b.x + b.w / 2 - pad * 2.4} ${b.y + b.h}H${b.x - b.w / 2 + pad * 2.4}Q${b.x - b.w / 2 + pad} ${b.y + b.h} ${b.x - b.w / 2 + pad * 0.6} ${b.y + b.h * 0.8}Z`} fill="url(#qMarble)" stroke={INK} strokeWidth={lw} />
          <rect x={b.x - b.w / 2 + pad * 1.6} y={b.y + b.h * 0.2} width={b.w - pad * 3.2} height={b.h * 0.66} rx={b.h * 0.08} fill="#d7eef2" stroke={INK} strokeWidth={lw * 0.7} />
          {wh > 1 && (
            <g>
              <rect x={b.x - b.w / 2 + pad * 1.6 + lw * 0.35} y={top} width={b.w - pad * 3.2 - lw * 0.7} height={wh - lw * 0.35} rx={b.h * 0.05} fill="url(#qWater)" />
              <path d={`M${b.x - b.w * 0.4} ${top + 5 + sn(t, 1.6, i * 0.2) * 2}Q${b.x - b.w * 0.2} ${top - 1} ${b.x} ${top + 5}T${b.x + b.w * 0.4} ${top + 5}`} stroke="#fff" strokeWidth={lw} fill="none" opacity={0.85} />
            </g>
          )}
          <rect x={b.x - b.w / 2 - 7} y={b.y - b.h * 0.1} width={b.w + 14} height={b.h * 0.17} rx={b.h * 0.08} fill="url(#qMarble)" stroke={INK} strokeWidth={lw} />
          <path d={`M${b.x - b.w / 2 + 10} ${b.y - b.h * 0.05}h${b.w * 0.4}`} stroke="#fff" strokeWidth={lw} strokeLinecap="round" />
        </g>
      );
    })}
    {[...Array(n)].map((_, i) => {
      const b = basin(i),
        q = pour(i),
        G = gone ? gone(i) : 0;
      return G > 0.05 ? null : <Fall key={i} t={t} x={b.fx} y0={b.y - b.up - (i ? 12 * Math.pow(0.8, i - 1) : 0)} y1={b.y + 2} w={b.f} p={q.fall} />;
    })}
  </g>
);
/** falling water, a stream of the given width between two heights */
export const Fall: React.FC<{t: number; x: number; y0: number; y1: number; w: number; p?: number}> = ({t, x, y0, y1, w, p = 1}) => {
  const Y = mix(y0, y1, cl(p));
  if (p <= 0.01) return null;
  return (
    <g>
      <path d={`M${x - w / 2} ${y0}Q${x - w / 2 - 3} ${(y0 + Y) / 2} ${x - w / 2} ${Y}H${x + w / 2}Q${x + w / 2 + 3} ${(y0 + Y) / 2} ${x + w / 2} ${y0}Z`} fill="url(#qWater)" stroke="#2f83ab" strokeWidth={3} />
      {[0.25, 0.5, 0.75].map((k, i) => (
        <path key={k} d={`M${x - w / 2 + w * k} ${y0 + 4}V${Y - 4}`} stroke="#fff" strokeWidth={Math.max(2, w * 0.07)} strokeDasharray={`${26 + i * 9} ${20 + i * 7}`} strokeDashoffset={-t * 330 - i * 30} opacity={0.75} strokeLinecap="round" />
      ))}
      {p >= 1 &&
        [...Array(5)].map((_, i) => {
          const q = (t * 1.7 + i * 0.2) % 1;
          return <circle key={i} cx={x + (rnd(i) - 0.5) * w * 1.9 * (0.6 + q)} cy={y1 - Math.sin(q * Math.PI) * (16 + 10 * rnd(i * 3))} r={3 + 4 * rnd(i * 7)} fill="#e6fbff" stroke="#6cc9e6" strokeWidth={1.5} />;
        })}
    </g>
  );
};
/** an arrow drawn as a curve with a head */
export const Curve: React.FC<{d: string; tip: [number, number, number]; p?: number; c?: string; w?: number}> = ({d, tip, p = 1, c = CORAL, w = 14}) =>
  p <= 0.01 ? null : (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} pathLength={1} strokeDasharray={`${p} 2`} stroke="#fff" strokeWidth={w + 12} />
      <path d={d} pathLength={1} strokeDasharray={`${p} 2`} stroke={c} strokeWidth={w} />
      {p > 0.95 && <path d="M-26 -24L10 0L-26 24Z" fill={c} stroke="#fff" strokeWidth={6} transform={`translate(${tip[0]} ${tip[1]}) rotate(${tip[2]})`} />}
    </g>
  );
/** a small sign: dark words on cream */
export const Sign: React.FC<{x: number; y: number; s?: number; size?: number; c?: string; fg?: string; children: string; a?: number}> = ({x, y, s = 1, size = 40, c = CREAM, fg = NAVY, children, a = 0}) => {
  if (s <= 0.01) return null;
  const w = [...children].reduce((n, ch) => n + (/[MWmw₹%]/.test(ch) ? 0.92 : /[iIl.,:!' 1]/.test(ch) ? 0.36 : /[A-Z0-9]/.test(ch) ? 0.72 : 0.6), 0) * size + size * 1.3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <rect x={-w / 2 + 4} y={-size * 0.86 + 7} width={w} height={size * 1.72} rx={size * 0.45} fill="#5a4636" opacity={0.22} />
      <rect x={-w / 2} y={-size * 0.86} width={w} height={size * 1.72} rx={size * 0.45} fill={c} stroke={INK} strokeWidth={size * 0.11} />
      <Txt x={0} y={size * 0.35} s={size} c={fg}>
        {children}
      </Txt>
    </g>
  );
};
/** a snail in no hurry */
export const Snail: React.FC<{t: number; x: number; y: number; s?: number; wink?: boolean; card?: boolean}> = ({t, x, y, s = 1, wink, card}) => {
  const st = 1 + sn(t, 0.7) * 0.07;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={96} ry={8} fill="#4a3a2e" opacity={0.28} stroke="none" />
      <g transform={`scale(${st} ${2 - st})`}>
        <path d="M-108 0Q-92 -20 -50 -22H34Q48 -24 52 -58Q56 -86 82 -84Q108 -80 104 -50Q100 -12 66 0Z" fill="#f3d9a4" />
        {[66, 94].map((q, i) => (
          <g key={q} transform={`translate(${q} -80) rotate(${(i ? 14 : -8) + sn(t, 1.7, i * 0.3) * 6})`}>
            <path d="M0 0V-34" strokeWidth={7} />
            <circle cy={-42} r={13} fill="#fff" />
            <circle cx={4} cy={-41} r={6} fill={INK} stroke="none" />
          </g>
        ))}
        <path d="M80 -46Q92 -36 100 -49" fill="none" />
      </g>
      <circle cx={-22} cy={-60} r={56} fill="url(#qCoral)" />
      <path d="M12 -54A34 34 0 1 1 -18 -90A25 25 0 1 1 -40 -58A15 15 0 0 1 -14 -52" stroke="#ffe3c0" strokeWidth={9} fill="none" />
      {wink && sn(t, 0.6) > 0 && <circle cx={98} cy={-18} r={11} fill="#ffb52e" />}
      {card && (
        <g transform="translate(142 -86) rotate(8)">
          <rect x={-44} y={-30} width={88} height={60} rx={8} fill="#fff" />
          <circle cx={-20} cy={-6} r={12} fill="#f3d9a4" strokeWidth={3} />
          <path d="M4 -12H32M4 2H26M-30 18H30" strokeWidth={4} stroke={TEAL} />
        </g>
      )}
    </g>
  );
};
export const Cone: React.FC<{x: number; y: number; s?: number; mood?: 'wow' | 'calm' | null; t: number}> = ({x, y, s = 1, mood, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={3} rx={92} ry={11} fill="#4a3a2e" opacity={0.28} stroke="none" />
    <rect x={-84} y={-24} width={168} height={26} rx={10} fill="#e2574d" />
    <path d="M-60 -24L-15 -206Q0 -218 15 -206L60 -24Z" fill="url(#qCoral)" />
    <path d="M-48 -72L-38 -112H38L48 -72Z" fill="#fff" />
    {mood && (
      <g stroke="none">
        {[-15, 15].map((d) =>
          mood === 'calm' ? (
            <path key={d} d={`M${d - 9} -92q9 7 18 0`} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
          ) : (
            <g key={d}>
              <circle cx={d} cy={-96} r={12} fill="#fff" stroke={INK} strokeWidth={3} />
              <circle cx={d} cy={-96} r={4.5} fill={INK} />
            </g>
          ),
        )}
        {mood === 'wow' ? <ellipse cy={-58} rx={8} ry={10} fill="#7c2a26" /> : <ellipse cx={0} cy={-58} rx={7} ry={4 + 2 * sn(t, 1.4)} fill="#7c2a26" />}
      </g>
    )}
  </g>
);
/** a small box with a name plate, a sofa and slippers. open 0..1 */
export const LuckyBox: React.FC<{t: number; x: number; y: number; s?: number; open?: number; name?: string; note?: 'sit' | 'sleep' | null; sign?: boolean; glass?: boolean}> = ({t, x, y, s = 1, open = 1, name = 'TARA', note = null, sign, glass}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-206} y={-164} width={424} height={344} rx={22} fill="#5a4636" opacity={0.22} />
    <rect x={-212} y={-172} width={424} height={344} rx={22} fill="url(#qBrass)" stroke={INK} strokeWidth={6} />
    <rect x={-184} y={-144} width={368} height={232} rx={12} fill="#fff1c9" stroke={INK} strokeWidth={5} />
    <path d="M-184 -40H184" stroke="#f1dba4" strokeWidth={5} />
    <path d="M-184 56H184V80Q184 88 176 88H-176Q-184 88 -184 80Z" fill="#e6bf7c" />
    {/* a sofa for one note */}
    <g stroke={INK} strokeWidth={4.5}>
      <path d="M-118 -46Q-118 -78 -84 -78H84Q118 -78 118 -46V26H-118Z" fill="url(#qCard)" />
      <rect x={-146} y={-26} width={44} height={86} rx={18} fill="url(#qCard)" />
      <rect x={102} y={-26} width={44} height={86} rx={18} fill="url(#qCard)" />
      <rect x={-104} y={18} width={208} height={40} rx={12} fill="#8fe0d8" />
    </g>
    {note === 'sit' && <Note t={t} x={0} y={48} s={0.94} mood="happy" legs={false} lx={0.2} />}
    {note === 'sleep' && (
      <g>
        <Note t={t} x={0} y={48} s={0.94} mood="sleep" legs={false} />
        <path d={`M-94 ${8 + sn(t, 3.2) * 2}Q0 ${-8 + sn(t, 3.2) * 4} 94 ${8 + sn(t, 3.2) * 2}L100 56H-100Z`} fill="#ffe07a" stroke={INK} strokeWidth={4.5} />
        <path d="M-60 18L-64 50M-20 10L-22 50M20 10L22 50M60 18L64 50" stroke="#fff" strokeWidth={6} />
      </g>
    )}
    {[-30, 30].map((d) => (
      <path key={d} d={`M${d - 20} 78Q${d - 22} 62 ${d - 2} 62Q${d + 20} 64 ${d + 22} 78Z`} fill="#ef6f63" stroke={INK} strokeWidth={3.5} />
    ))}
    {glass && <path d="M-150 -130L-172 -40M-110 -132L-146 20" stroke="#fff" strokeWidth={12} opacity={0.6} />}
    {open < 1 && (
      <g transform={`translate(-184 0) scale(${1 - open} 1)`}>
        <rect y={-144} width={368} height={232} rx={12} fill="url(#qMarble)" stroke={INK} strokeWidth={5} />
        <circle cx={330} cy={-20} r={14} fill="url(#qBrass)" stroke={INK} strokeWidth={4} />
      </g>
    )}
    <rect x={-104} y={102} width={208} height={54} rx={10} fill="#fffdf4" stroke={INK} strokeWidth={5} />
    <Txt x={0} y={143} s={40} c={NAVY}>
      {name}
    </Txt>
    {sign && (
      <g transform={`translate(0 240) rotate(${sn(t, 3.4) * 1.5})`}>
        <path d="M-110 -66V-30M110 -66V-30" stroke={INK} strokeWidth={5} />
        <Sign x={0} y={0} size={38}>
          BACK ON MONDAY
        </Sign>
      </g>
    )}
  </g>
);

/* ---------- helpers for the scenes ---------- */
/** hops through points [time, x, y, height of the hop that ends there]. Gives x, y and 1 while in the air */
export const hop = (t: number, P: [number, number, number, number?][]): [number, number, number] => {
  for (let i = 0; i < P.length - 1; i++) {
    const [a, x0, y0] = P[i],
      [b, x1, y1, h = 0] = P[i + 1];
    if (t <= a) return [x0, y0, 0];
    if (t < b) {
      const p = (t - a) / (b - a);
      return [mix(x0, x1, p), mix(y0, y1, p) - Math.sin(p * Math.PI) * h, 1];
    }
  }
  const z = P[P.length - 1];
  return [z[1], z[2], 0];
};
/** a page of the week */
export const Day: React.FC<{t: number; a: number; b?: number; children: string; x?: number; y?: number}> = ({t, a, b = 1e9, children, x = 190, y = 150}) => {
  const p = popIn(t, a) * (1 - pr(t, b, b + 0.25));
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${-4 + sn(t, 3.6) * 1.5}) scale(${p})`} strokeLinejoin="round">
      <rect x={-112} y={-62} width={236} height={142} rx={16} fill="#5a4636" opacity={0.22} />
      <rect x={-118} y={-70} width={236} height={142} rx={16} fill="#fffdf4" stroke={INK} strokeWidth={5} />
      <path d="M-118 -26V-54Q-118 -70 -102 -70H102Q118 -70 118 -54V-26Z" fill="url(#qCoral)" stroke={INK} strokeWidth={5} />
      {[-62, 62].map((d) => (
        <rect key={d} x={d - 7} y={-88} width={14} height={36} rx={7} fill="url(#qSteel)" stroke={INK} strokeWidth={4} />
      ))}
      <Txt x={0} y={40} s={children.length > 8 ? 31 : children.length > 7 ? 36 : 42} c={NAVY}>
        {children}
      </Txt>
    </g>
  );
};
/** the road coming towards us (or running away). move = metres driven, blurred town behind */
export const RoadAhead: React.FC<{move: number; z?: number; children?: any; id?: string; dir?: number}> = ({move, z = 1, children, id = 'avenue_blur', dir = -1}) => (
  <g>
    <g transform={`translate(960 560) scale(${z}) translate(-960 -560)`}>
      <Pic id={id} x={-96} y={-230} w={2112} />
    </g>
    <path d="M700 640H1220L2700 1090H-780Z" fill="url(#qRoad)" />
    <path d="M700 640L-780 1090H-940L672 640Z" fill="#efe6d6" stroke={INK} strokeWidth={3} />
    <path d="M1220 640L2700 1090H2860L1248 640Z" fill="#efe6d6" stroke={INK} strokeWidth={3} />
    <path d="M-100 640L672 640L-100 856Z" fill="#8fbf6a" />
    <path d="M2020 640L1248 640L2020 856Z" fill="#8fbf6a" />
    <path d="M-100 640H672M1248 640H2020" stroke={INK} strokeWidth={3} opacity={0.5} />
    {[...Array(7)].map((_, k) => {
      const d = ((((6 - k) * 1.1 - move * 0.55) % 7.7) + 7.7) % 7.7;
      return {d: d + 1.15, k};
    })
      .sort((a, b) => b.d - a.d)
      .map(({d, k}) =>
        [-1, 1].map((m) => (
          <g key={k + '_' + m} transform={`translate(${960 + (m * 1880) / d - m * 20} ${640 + 420 / d}) scale(${1.25 / d})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <ellipse cy={4} rx={190} ry={18} fill="#4f7f3f" opacity={0.5} stroke="none" />
            <path d="M-180 0Q-226 -60 -160 -110Q-150 -190 -70 -178Q-10 -236 60 -184Q150 -190 160 -108Q222 -60 180 0Z" fill="url(#qHedge)" />
            <path d="M-110 -100q22 -26 46 -4M10 -130q24 -24 48 0M60 -60q22 -22 46 0M-60 -50q22 -20 44 0" stroke="#5f9440" fill="none" strokeLinecap="round" />
            {[[-120, -60], [-20, -110], [96, -100], [20, -40]].map(([a, b], i) => (
              <circle key={i} cx={a} cy={b} r={15} fill={i % 2 ? '#f58e93' : '#ffd84a'} strokeWidth={4} />
            ))}
          </g>
        )),
      )}
    {[...Array(9)].map((_, i) => {
      // distance in front of the eye runs from 1 (bottom of the picture) to far away
      const d = ((((i * 1.2 - move) % 10.8) + 10.8) % 10.8) + 0.9,
        y = (q: number) => 640 + 450 / q,
        w = (q: number) => 15 / q;
      const c = (q: number) => 960 + (dir * 340) / q; // the middle of the road: on the left of a car that comes, on the right of one that goes
      return <path key={i} d={`M${c(d) - w(d)} ${y(d)}H${c(d) + w(d)}L${c(d + 0.55) + w(d + 0.55)} ${y(d + 0.55)}H${c(d + 0.55) - w(d + 0.55)}Z`} fill="#fffaf0" />;
    })}
    {children}
  </g>
);
export const PartyHat: React.FC<{x: number; y: number; s?: number; c?: string; a?: number}> = ({x, y, s = 1, c = TEAL, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-30 0L0 -72L30 0Q0 12 -30 0Z" fill={c} />
    <path d="M-20 -22L14 -36M-26 -6L24 -16" stroke="#fff" strokeWidth={6} />
    <circle cy={-74} r={11} fill="#ffd23a" />
  </g>
);

/** a very large printing press that nobody has asked for. It rolls on little wheels and brings its own mat */
export const Press: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; sad?: boolean}> = ({t, x, y, s = 1, roll = 0, sad}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={6} rx={430} ry={24} fill="#4a3a2e" opacity={0.28} stroke="none" />
    <path d="M-420 0L-400 -14H-280L-300 0Z" fill="#d8756a" strokeWidth={5} />
    {[-250, 0, 250].map((d) => (
      <g key={d} transform={`translate(${d} -44) rotate(${(roll / 44) * 57.3})`}>
        <circle r={44} fill="#5d6b78" />
        <path d="M-24 0H24M0 -24V24" stroke="#c3d0d6" strokeWidth={8} />
      </g>
    ))}
    <rect x={-350} y={-420} width={700} height={350} rx={34} fill="url(#qSteel)" />
    <rect x={-310} y={-640} width={360} height={240} rx={30} fill="url(#qSteel)" />
    <path d="M90 -420V-560Q90 -600 130 -600H250Q290 -600 290 -560V-420Z" fill="url(#qCard)" />
    {[150, 230].map((d) => (
      <g key={d} transform={`translate(${d} -500) rotate(${t * 60 * (d > 200 ? -1 : 1)})`}>
        <circle r={34} fill="url(#qBrass)" strokeWidth={5} />
        <path d="M-20 0H20M0 -20V20" strokeWidth={6} />
      </g>
    ))}
    <rect x={-300} y={-300} width={600} height={34} rx={17} fill={INK} />
    <path d="M-220 -282L-250 -150H250L220 -282Z" fill="#fffdf4" />
    {[-190, -100].map((d) => (
      <g key={d}>
        <ellipse cx={d} cy={-530} rx={34} ry={38} fill="#fff" />
        <circle cx={d + 8} cy={-524 + (sad ? 10 : 0)} r={16} fill={INK} stroke="none" />
        <path d={d < -150 ? `M${d - 34} ${sad ? -574 : -590}L${d + 26} ${sad ? -596 : -584}` : `M${d - 26} ${sad ? -596 : -584}L${d + 34} ${sad ? -574 : -590}`} strokeWidth={9} />
      </g>
    ))}
    <path d={sad ? 'M-186 -440Q-145 -468 -104 -440' : 'M-190 -458Q-145 -420 -100 -458'} fill="none" strokeWidth={9} />
    <path d="M-310 -380H310M-310 -100H310" stroke="#fff" strokeWidth={6} opacity={0.6} />
  </g>
);
