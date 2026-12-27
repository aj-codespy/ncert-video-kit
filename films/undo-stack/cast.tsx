// The cast, props and sets of this film. People and places are painted (pictures.json); the photo's edits, the plates and everything that moves are drawn here.
import React from 'react';
import {Glow, Pic, Place, Spark, Txt, back, blink, cl, ei, eio, eo, fontFamily, hOf, mix, pr, rnd, sc, sn, type View} from '@kit';

export const NAVY = '#17324d',
  CHERRY = '#c8323f',
  POWDER = '#8fc0e2',
  LINE = '#3b2a22',
  GILT = '#e2ae3c',
  PLUM = '#7d3b86';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 1 between two moments, with soft edges */
export const during = (t: number, a: number, b: number, e = 0.2) => pr(t, a, a + e) * (1 - pr(t, b - e, b));

export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="uSilver" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".55" stopColor="#cfd6dc" />
      <stop offset="1" stopColor="#8e9aa5" />
    </linearGradient>
    <linearGradient id="uGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe9a6" />
      <stop offset=".5" stopColor="#e5b13f" />
      <stop offset="1" stopColor="#a8701a" />
    </linearGradient>
    <linearGradient id="uGoldH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffe9a6" />
      <stop offset=".5" stopColor="#e5b13f" />
      <stop offset="1" stopColor="#a8701a" />
    </linearGradient>
    <linearGradient id="uChina" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#dfe6ec" />
      <stop offset=".3" stopColor="#ffffff" />
      <stop offset=".75" stopColor="#f3f5f6" />
      <stop offset="1" stopColor="#c3ced8" />
    </linearGradient>
    <linearGradient id="uCase" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#d3dce4" />
    </linearGradient>
    <linearGradient id="uNavy" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#3b638a" />
      <stop offset="1" stopColor="#17324d" />
    </linearGradient>
    <linearGradient id="uSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4aa9e6" />
      <stop offset="1" stopColor="#bfe5f8" />
    </linearGradient>
    <radialGradient id="uPuff">
      <stop offset="0" stopColor="#fffdf8" />
      <stop offset=".55" stopColor="#fffaf0" stopOpacity=".85" />
      <stop offset="1" stopColor="#fff6e6" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="uRed" cx=".35" cy=".28" r=".85">
      <stop offset="0" stopColor="#ff9a93" />
      <stop offset=".45" stopColor="#dd4350" />
      <stop offset="1" stopColor="#96202e" />
    </radialGradient>
    <radialGradient id="uYel" cx=".35" cy=".28" r=".85">
      <stop offset="0" stopColor="#fff6c4" />
      <stop offset=".45" stopColor="#ffcf4a" />
      <stop offset="1" stopColor="#d98a12" />
    </radialGradient>
    <radialGradient id="uBlu" cx=".35" cy=".28" r=".85">
      <stop offset="0" stopColor="#d6f0ff" />
      <stop offset=".45" stopColor="#6db4e6" />
      <stop offset="1" stopColor="#2d6da3" />
    </radialGradient>
    <radialGradient id="uGrn" cx=".35" cy=".28" r=".85">
      <stop offset="0" stopColor="#d9ffd6" />
      <stop offset=".45" stopColor="#4fcf6d" />
      <stop offset="1" stopColor="#1d8a3f" />
    </radialGradient>
  </defs>
);

/* ------------------------------------------------------------------ people */
export type Mood = 'calm' | 'happy' | 'shock' | 'worry' | 'sly' | 'laugh' | 'stern';
type Spec = {
  /** eyes in the picture's own pixels: x, y, half width, half height */
  eyes: [number, number, number, number][];
  tilt?: number;
  skin: string;
  brow?: string; // none when the brows are painted
  nose?: string;
  mouth?: [number, number, number]; // none when the mouth is painted
  lip?: [number, number, number, number, number]; // where a moustache sits: x, y, size, tilt, squeeze of the far half
  cut?: string; // a stray speck of the painting to leave out
};
const NINA = {skin: '#d3925f', brow: '#231a1c'},
  STEW = {skin: '#d0915f', brow: '#201a1c'},
  AUNT = {skin: '#cf8f62', brow: '#2b2226'},
  GRAND = {skin: '#c5845a'};
export const FOLK = {
  ninawork: {...NINA, eyes: [[296, 176, 12, 11], [343, 184, 8.5, 10.5]], tilt: 11, nose: 'M334 187q9 14 -5 17', mouth: [313, 228, 28]},
  ninapress: {...NINA, eyes: [[365, 172, 8.5, 10.5], [410, 172, 12, 11]], tilt: 0, nose: 'M379 176q-10 15 3 19', mouth: [383, 219, 28]},
  ninashock: {...NINA, eyes: [[161, 180, 12.5, 12], [219, 180, 12.5, 12]], nose: 'M188 186q-6 14 5 16', mouth: [190, 226, 28]},
  ninaplead: {...NINA, eyes: [[292, 176, 12, 11], [338, 184, 8.5, 10.5]], tilt: 11, nose: 'M330 187q9 14 -5 17', mouth: [309, 228, 26]},
  ninahide: {...NINA, eyes: [[383, 172, 12.5, 12], [440, 172, 12.5, 12]], nose: 'M409 178q-6 14 5 16', mouth: [411, 219, 30]},
  grandlaugh: {...GRAND, eyes: [[447, 109, 9, 7.5], [502, 112, 11, 7.5]], tilt: 3, lip: [462, 157, 0.7, 4, 0.86]},
  grandstand: {...GRAND, eyes: [[185, 122, 11, 8], [252, 122, 11, 8]], lip: [221, 170, 0.74, 0, 1]},
  stewserve: {...STEW, eyes: [[213, 112, 11.5, 10], [253, 108, 5, 9]], tilt: 0, mouth: [235, 178, 24]},
  stewsorry: {...STEW, eyes: [[205, 124, 12, 10.5], [266, 124, 12, 10.5]], tilt: 0, nose: 'M233 128q-7 18 7 20', mouth: [236, 174, 28], lip: [236, 162, 0.68, 0, 1]},
  stewbow: {...STEW, eyes: [[263, 140, 5, 9], [304, 149, 11.5, 9]], tilt: -18, mouth: [312, 206, 22]},
  auntpose: {...AUNT, eyes: [[180, 120, 12, 10.5], [237, 120, 12, 10.5]], nose: 'M206 124q-7 19 7 21', lip: [209, 163, 0.72, 0, 1]},
  auntwalk: {...AUNT, eyes: [[392, 108, 9, 9.5]], tilt: 0},
  auntadmire: {...AUNT, eyes: [[188, 108, 12, 10.5], [228, 104, 5.5, 9]], tilt: 0, lip: [218, 157, 0.56, -2, 0.5], cut: 'M233 147L262 153L270 163L258 166L233 163Z'},
  couple: {skin: '#dfa269', brow: '#2b2226', eyes: [[168, 172, 11.5, 10.5], [218, 172, 10, 10.5], [366, 113, 11, 9.5], [424, 113, 11, 9.5]], tilt: 0, nose: 'M200 178q8 14 -4 17'},
} satisfies Record<string, Spec>;
export type Who = keyof typeof FOLK;

const EyeP: React.FC<{id: string; e: [number, number, number, number]; tilt: number; skin: string; brow?: string; mood: Mood; lx: number; ly: number; shut: number; side: number}> = ({id, e, tilt, skin, brow, mood, lx, ly, shut, side}) => {
  const [x, y, rx0, ry0] = e,
    big = mood === 'shock' ? 1.22 : 1,
    rx = rx0 * (mood === 'shock' ? 1.08 : 1),
    ry = ry0 * big,
    lid = Math.max(shut, mood === 'sly' ? 0.36 : mood === 'stern' ? 0.24 : mood === 'calm' ? 0.1 : 0),
    closed = mood === 'laugh' || lid > 0.85,
    iris = Math.min(rx0 * 0.62, ry0 * 0.66) * (mood === 'shock' ? 0.8 : 1),
    by = -ry - 7 - (mood === 'shock' ? 7 : mood === 'happy' || mood === 'laugh' ? 3 : mood === 'stern' ? -3 : 0),
    ba = mood === 'worry' ? side * 16 : mood === 'stern' ? -side * 12 : mood === 'sly' ? (side > 0 ? -10 : 9) : side * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      {closed ? (
        <path d={mood === 'laugh' ? `M${-rx} ${ry * 0.3}Q0 ${-ry * 0.95} ${rx} ${ry * 0.3}` : `M${-rx} 0Q0 ${ry * 0.7} ${rx} 0`} stroke="#2a1a1a" strokeWidth={3.4} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <clipPath id={id}>
            <ellipse rx={rx} ry={ry} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <rect x={-rx} y={-ry} width={2 * rx} height={2 * ry} fill="#fffaf0" />
            <circle cx={lx * rx * 0.42} cy={ly * ry * 0.42} r={iris} fill="#4a2a1c" />
            <circle cx={lx * rx * 0.42} cy={ly * ry * 0.42} r={iris * 0.58} fill="#180d0c" />
            <circle cx={lx * rx * 0.42 + iris * 0.36} cy={ly * ry * 0.42 - iris * 0.4} r={iris * 0.3} fill="#fff" />
            <rect x={-rx - 2} y={-ry - 2} width={2 * rx + 4} height={2 + 2 * ry * lid} fill={skin} />
          </g>
          <path d={`M${-rx * 1.06} ${mix(-ry * 0.1, ry * 0.1, lid)}Q0 ${mix(-ry * 1.95, ry * 0.7, lid)} ${rx * 1.06} ${mix(-ry * 0.1, ry * 0.1, lid)}`} stroke="#2a1a1a" strokeWidth={3.2} fill="none" strokeLinecap="round" />
          <path d={`M${-rx * 0.7} ${ry * 0.82}Q0 ${ry * 1.2} ${rx * 0.7} ${ry * 0.82}`} stroke="#7c4a33" strokeWidth={1.4} fill="none" strokeLinecap="round" opacity={0.6} />
        </g>
      )}
      {brow && <path d={`M${-rx * 1.15} 3Q${-rx * 0.1} -5 ${rx * 1.15} 1.5Q0 -1 ${-rx * 1.15} 3Z`} transform={`translate(0 ${by}) rotate(${ba})`} fill={brow} stroke={brow} strokeWidth={3} strokeLinejoin="round" />}
    </g>
  );
};
const Mouth: React.FC<{m: [number, number, number]; tilt: number; mood: Mood; id: string}> = ({m: [x, y, w], tilt, mood, id}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`} strokeLinecap="round" strokeLinejoin="round">
    {mood === 'shock' ? (
      <ellipse rx={w * 0.27} ry={w * 0.38} fill="#5c1c22" stroke="#7a2f2a" strokeWidth={2.4} />
    ) : mood === 'laugh' ? (
      <g>
        <clipPath id={id}>
          <path d={`M${-w * 0.6} -5Q0 2 ${w * 0.6} -5Q${w * 0.45} ${w * 0.5} 0 ${w * 0.5}Q${-w * 0.45} ${w * 0.5} ${-w * 0.6} -5Z`} />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <rect x={-w} y={-10} width={2 * w} height={w} fill="#5c1c22" />
          <rect x={-w} y={-10} width={2 * w} height={14} fill="#fff" />
        </g>
        <path d={`M${-w * 0.6} -5Q0 2 ${w * 0.6} -5Q${w * 0.45} ${w * 0.5} 0 ${w * 0.5}Q${-w * 0.45} ${w * 0.5} ${-w * 0.6} -5Z`} fill="none" stroke="#7a2f2a" strokeWidth={2.4} />
      </g>
    ) : (
      <path
        d={
          mood === 'worry' ? `M${-w * 0.42} 3q${w * 0.21} -8 ${w * 0.42} -2t${w * 0.42} 0` : mood === 'stern' ? `M${-w * 0.4} 1Q0 -2 ${w * 0.4} 1` : mood === 'sly' ? `M${-w * 0.42} 1Q${w * 0.1} 7 ${w * 0.5} -5` : mood === 'happy' ? `M${-w * 0.55} -4Q0 ${w * 0.42} ${w * 0.55} -4` : `M${-w * 0.42} -1Q0 5 ${w * 0.42} -1`
        }
        stroke="#7a2f2a"
        strokeWidth={3.6}
        fill="none"
      />
    )}
  </g>
);
export type FolkProps = {t: number; id: Who; x: number; y: number; k?: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; shut?: number; o?: number; m?: number; ms?: number; still?: boolean; seed?: number};
/** x, y = the point between the feet; k = screen pixels for one pixel of the picture, the same for everybody who stands at the same distance */
export const Folk: React.FC<FolkProps> = ({t, id, x, y, k = 0.77, mood = 'calm', lx = 0, ly = 0, a = 0, flip, shut = 0, o = 1, m, ms = 1, still, seed = 0.4}) => {
  if (o <= 0) return null;
  const f = FOLK[id] as Spec,
    W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    b = still || mood === 'shock' ? 0 : blink(t, seed + id.length * 0.3),
    grand = id.startsWith('grand'),
    mo = m ?? (grand ? 1 : 0),
    br = still ? 1 : 1 + sn(t, 3, seed) * 0.004;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * br}) translate(${-W / 2} ${-H})`}>
      {f.cut ? (
        <g>
          <mask id={'cut' + id} maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <rect width={W} height={H} fill="#fff" />
            <path d={f.cut} fill="#000" />
          </mask>
          <g mask={`url(#cut${id})`}>
            <Pic id={id} x={0} y={0} w={W} />
          </g>
        </g>
      ) : (
        <Pic id={id} x={0} y={0} w={W} />
      )}
      {f.nose && <path d={f.nose} stroke="#8d5030" strokeWidth={3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {f.eyes.map((e, i) => (
        <EyeP key={i} id={`fe${id}${i}${mood === 'shock' ? 's' : ''}`} e={e} tilt={f.tilt || 0} skin={i > 1 ? '#bd7a4c' : f.skin} brow={i > 1 ? '#8b8f94' : f.brow} mood={grand && mood === 'calm' ? 'happy' : mood} lx={flip ? -lx : lx} ly={ly} shut={Math.max(shut, b)} side={f.eyes.length === 1 ? 1 : i % 2 ? 1 : -1} />
      ))}
      {f.mouth && <Mouth m={f.mouth} tilt={f.tilt || 0} mood={mood} id={'mo' + id} />}
      {f.lip && mo > 0 && <Stache x={f.lip[0]} y={f.lip[1] + (mood === 'laugh' ? sn(t, 0.28) * 2.5 : 0)} s={f.lip[2] * mo * ms} a={f.lip[3]} far={f.lip[4]} left={id === 'grandlaugh'} />}
    </g>
  );
};
/** where a pixel of a person's picture lands on the screen, to put a thing exactly into a hand */
export const at = (id: Who, x: number, y: number, px: number, py: number, k = 0.77, flip = false): [number, number] => {
  const W = 1 / sc(id, 1),
    H = hOf(id, 1) * W;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** a soft shadow where somebody stands */
export const Ground: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 170, o = 0.2}) => <ellipse cx={x} cy={y} rx={r} ry={r * 0.13} fill="#3a2a50" opacity={o} />;

/* ------------------------------------------------------------ THE moustache */
const HALF = 'M0 -7C11 -18 31 -17 45 -5C56 5 70 6 73 -4C75 -11 68 -15 64 -11C62 -8 65 -5 68 -7C63 -1 55 -8 59 -17C65 -28 86 -24 89 -6C91 15 62 27 38 19C21 13 9 11 0 5Z';
export const Stache: React.FC<{x: number; y: number; s?: number; a?: number; far?: number; left?: boolean; wave?: number}> = ({x, y, s = 1, a = 0, far = 1, left, wave = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => (
      <g key={d} transform={`scale(${d * ((left ? d < 0 : d > 0) ? far : 1)} 1) rotate(${wave * d})`}>
        <path d={HALF} fill="url(#uSilver)" stroke="#56616c" strokeWidth={4} />
        <path d="M10 -5C24 -8 34 0 46 7M12 3C26 4 36 11 52 13M74 13C82 8 84 0 82 -8" stroke="#8b98a4" strokeWidth={2.4} fill="none" />
      </g>
    ))}
  </g>
);

/* ----------------------------------------------------------------- balloons */
export const Balloon: React.FC<{x: number; y: number; r: number; c?: string; a?: number; string?: number; children?: any}> = ({x, y, r, c = 'uRed', a = 0, string = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    {string > 0 && <path d={`M0 ${r * 1.24}q${r * 0.16} ${string * 0.3} 0 ${string * 0.6}t0 ${string * 0.4}`} stroke="#7b6a62" strokeWidth={Math.max(2, r * 0.03)} fill="none" />}
    <path d={`M${-r * 0.1} ${r * 1.28}L0 ${r * 1.1}L${r * 0.1} ${r * 1.28}Z`} fill={`url(#${c})`} stroke={LINE} strokeWidth={r * 0.04} strokeLinejoin="round" />
    <path d={`M0 ${r * 1.14}C${-r * 0.62} ${r * 0.86} ${-r} ${r * 0.36} ${-r} ${-r * 0.1}A${r} ${r} 0 0 1 ${r} ${-r * 0.1}C${r} ${r * 0.36} ${r * 0.62} ${r * 0.86} 0 ${r * 1.14}Z`} fill={`url(#${c})`} stroke={LINE} strokeWidth={Math.max(2, r * 0.045)} />
    <ellipse cx={-r * 0.4} cy={-r * 0.48} rx={r * 0.16} ry={r * 0.28} fill="#fff" opacity={0.6} transform={`rotate(28 ${-r * 0.4} ${-r * 0.48})`} />
    {children}
  </g>
);

/* --------------------------------------------------------------- the photo */
export type Edits = {m?: number; b?: number; s?: number; f?: number};
/** the family photo, drawn 1920 x 1080. Each edit runs from 0 (not done) to 1 (done). pops = how many balloons have burst. mx, my, ma: the moustache off her lip */
export const Photo: React.FC<{t: number; id: string; e: Edits; mood?: Mood; lx?: number; ly?: number; pops?: number; mx?: number; my?: number; ma?: number; ms?: number; shut?: number; flee?: number; still?: boolean; gs?: Mood}> = ({t, id, e, mood = 'stern', lx = 0, ly = 0, pops = 0, mx = 0, my = 0, ma = 0, ms = 1, shut = 0, flee = 0, still, gs = 'happy'}) => {
  const {m = 0, b = 0, s = 0, f = 0} = e,
    edge = mix(-60, 700, s),
    AX = 960,
    AY = 1030,
    K = 0.64,
    [lx0, ly0] = at('auntpose', AX, AY, 209, 163, K);
  return (
    <g>
      <clipPath id={'ph' + id}>
        <rect width={1920} height={1080} />
      </clipPath>
      <g clipPath={`url(#ph${id})`}>
        <Pic id="lawn" x={-96} y={-54} w={2112} />
        {s < 1 && (
          <g>
            <defs>
              <filter id="blueness" colorInterpolationFilters="sRGB">
                <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -5 0 5 0 -0.35" />
              </filter>
              <mask id={'sky' + id} maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
                <g filter="url(#blueness)">
                  <Pic id="lawn" x={-96} y={-54} w={2112} />
                </g>
              </mask>
              <linearGradient id="uPale" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#d5dade" />
                <stop offset="1" stopColor="#f0f1f0" />
              </linearGradient>
            </defs>
            <clipPath id={'sb' + id}>
              <rect x={0} y={Math.max(0, edge)} width={1290} height={700} />
              <rect x={1289} y={Math.max(0, edge)} width={350} height={Math.max(0, 260 - Math.max(0, edge))} />
            </clipPath>
            <g clipPath={`url(#sb${id})`}>
              <g mask={`url(#sky${id})`}>
                <rect width={1920} height={700} fill="url(#uPale)" />
              </g>
            </g>
            {s > 0 && (
              <g>
                <rect x={-10} y={edge - 20} width={1280} height={34} rx={17} fill="#8fc0e2" stroke={LINE} strokeWidth={5} />
                <path d={`M620 ${edge + 14}v60`} stroke={LINE} strokeWidth={6} />
                <circle cx={620} cy={edge + 84} r={16} fill="url(#uYel)" stroke={LINE} strokeWidth={5} />
              </g>
            )}
          </g>
        )}
        {b > 0 &&
          BUNCH.map(([x, y, r, c], i) => {
            const q = cl(b * 1.5 - i * 0.1),
              gone = i < pops || q <= 0,
              fl = i === 1 ? flee : 0;
            return gone ? null : <Balloon key={i} x={x + sn(t, 4, i * 0.3) * 8 + fl * 60} y={mix(1300, y, eo(q)) + sn(t, 3.3, i * 0.21) * 8 - fl * 130} r={r} c={c} a={sn(t, 3.7, i * 0.4) * 3} string={840 - y} />;
          })}
        <Ground x={520} y={AY - 4} r={170} />
        <Ground x={AX} y={AY - 2} r={170} />
        <Ground x={1390} y={AY - 4} r={220} />
        <Folk t={t} id="grandstand" x={520} y={AY} k={K} mood={gs} still={still} />
        <Folk t={t} id="couple" x={1390} y={AY} k={K} mood="calm" still={still} seed={0.9} />
        <Folk t={t} id="auntpose" x={AX} y={AY} k={K} mood={mood} lx={lx} ly={ly} shut={shut} still={still} seed={0.1} />
        {m > 0 && <Stache x={lx0 + mx} y={ly0 + my} s={0.8 * K * m * ms} a={ma} />}
        {f > 0 && (
          <g stroke={LINE} strokeWidth={6}>
            {[
              [0, -1, 0, 0, 1920, 74],
              [0, 1, 0, 1006, 1920, 74],
              [-1, 0, 0, 0, 74, 1080],
              [1, 0, 1846, 0, 74, 1080],
            ].map(([dx, dy, x, y, w, h], i) => (
              <g key={i} transform={`translate(${dx * (1 - f) * 110} ${dy * (1 - f) * 110})`}>
                <rect x={x} y={y} width={w} height={h} fill={`url(#${w > h ? 'uGold' : 'uGoldH'})`} />
                <rect x={x + (w > h ? 74 : 22)} y={y + (w > h ? 22 : 74)} width={w > h ? w - 148 : 30} height={w > h ? 30 : h - 148} rx={15} fill="#fff1bd" opacity={0.7} stroke="none" />
              </g>
            ))}
            {f > 0.98 &&
              [
                [37, 37],
                [1883, 37],
                [37, 1043],
                [1883, 1043],
              ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={26} fill="url(#uYel)" strokeWidth={5} />)}
          </g>
        )}
      </g>
    </g>
  );
};
const BUNCH: [number, number, number, string][] = [
  [250, 300, 86, 'uRed'],
  [745, 170, 82, 'uYel'],
  [1190, 200, 90, 'uRed'],
  [90, 470, 76, 'uYel'],
  [1140, 420, 70, 'uBlu'],
  [330, 500, 66, 'uBlu'],
];
export const BALLOONS = BUNCH;
/** the photo made small, in a white card edge */
export const Print: React.FC<{t: number; id: string; e: Edits; x: number; y: number; w: number; a?: number; pops?: number; sy?: number; mood?: Mood; lx?: number; ly?: number}> = ({t, id, e, x, y, w, a = 0, pops, sy = 1, mood, lx, ly}) => {
  const k = w / 2040;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k} ${k * sy})`}>
      <rect x={-1020 + 26} y={-600 + 30} width={2040} height={1200} rx={20} fill="#2a2040" opacity={0.18} />
      <rect x={-1020} y={-600} width={2040} height={1200} rx={16} fill="#fffdf8" stroke={LINE} strokeWidth={4 / k} />
      <g transform="translate(-960 -540)">
        <Photo t={t} id={id} e={e} pops={pops} still mood={mood} lx={lx} ly={ly} ms={w < 900 ? 1.35 : 1} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ plates */
export type Kind = 'm' | 'b' | 's' | 'f' | 'blank' | string;
export const RIM: Record<string, string> = {m: '#c8323f', b: '#f2b92f', s: '#4c9fd8', f: '#a8701a', blank: '#c9d2da'};
export const Icon: React.FC<{k: Kind; r: number}> = ({k, r}) =>
  k === 'm' ? (
    <Stache x={0} y={0} s={r / 100} />
  ) : k === 'b' ? (
    <g>
      <Balloon x={-r * 0.42} y={-r * 0.12} r={r * 0.36} c="uYel" string={r * 0.6} a={-8} />
      <Balloon x={r * 0.42} y={-r * 0.12} r={r * 0.36} c="uBlu" string={r * 0.6} a={8} />
      <Balloon x={0} y={-r * 0.34} r={r * 0.4} c="uRed" string={r * 0.7} />
    </g>
  ) : k === 's' ? (
    <g>
      <rect x={-r * 0.86} y={-r * 0.62} width={r * 1.72} height={r * 1.24} rx={r * 0.14} fill="url(#uSky)" stroke={LINE} strokeWidth={r * 0.05} />
      <circle cx={-r * 0.42} cy={-r * 0.2} r={r * 0.22} fill="url(#uYel)" />
      <g fill="#fff">
        <ellipse cx={r * 0.26} cy={r * 0.16} rx={r * 0.42} ry={r * 0.14} />
        <circle cx={r * 0.12} cy={r * 0.06} r={r * 0.18} />
        <circle cx={r * 0.38} cy={r * 0.02} r={r * 0.21} />
      </g>
    </g>
  ) : k === 'f' ? (
    <g stroke={LINE} strokeWidth={r * 0.05}>
      <path d={`M${-r * 0.86} ${-r * 0.64}h${r * 1.72}v${r * 1.28}h${-r * 1.72}ZM${-r * 0.58} ${-r * 0.36}v${r * 0.72}h${r * 1.16}v${-r * 0.72}Z`} fill="url(#uGold)" fillRule="evenodd" strokeLinejoin="round" />
    </g>
  ) : k === 'blank' ? null : (
    <text textAnchor="middle" y={r * 0.46} fontFamily={fontFamily} fontWeight={800} fontSize={r * 1.3} fill={NAVY}>
      {k.slice(1)}
    </text>
  );
/** one plate face on */
export const PlateFace: React.FC<{k: Kind; x: number; y: number; r: number; a?: number; turn?: number; ink?: number}> = ({k, x, y, r, a = 0, turn = 1, ink = 1}) => {
  const c = RIM[k] || NAVY,
    w = Math.abs(turn),
    id = `pf${k}${Math.round(r)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${Math.max(w, 0.04)} 1)`}>
      <circle cx={r * 0.05} cy={r * 0.07} r={r} fill="#2a2040" opacity={0.18} />
      <circle r={r} fill={c} stroke={LINE} strokeWidth={r * 0.04} />
      <circle r={r * 0.86} fill="url(#uChina)" stroke={GILT} strokeWidth={r * 0.035} />
      <circle r={r * 0.66} fill="#fff" stroke="#cfd8df" strokeWidth={r * 0.02} />
      {turn > 0 && (
        <g>
          <clipPath id={id}>
            <rect x={-r} y={-r} width={2 * r * ink} height={2 * r} />
          </clipPath>
          <g clipPath={ink < 1 ? `url(#${id})` : undefined}>
            <Icon k={k} r={r * 0.6} />
          </g>
        </g>
      )}
      <path d={`M${-r * 0.7} ${-r * 0.42}A${r * 0.82} ${r * 0.82} 0 0 1 ${-r * 0.1} ${-r * 0.81}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" opacity={0.85} />
    </g>
  );
};
/** a plate lying down, seen from the front: PH high, with its picture on the edge and on the face */
export const PH = 58;
export const PlateSide: React.FC<{k: Kind; x: number; y: number; s?: number; a?: number; sq?: number; glow?: number}> = ({k, x, y, s = 1, a = 0, sq = 0, glow = 0}) => {
  const c = RIM[k] || NAVY,
    num = k[0] === 'n';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.06)} ${s * (1 - sq * 0.22)})`} strokeLinejoin="round">
      {glow > 0 && <ellipse cy={-PH / 2} rx={250} ry={80} fill="#fff3b0" opacity={0.75 * glow} />}
      <path d={`M-205 ${-PH + 8}C-198 -22 -168 -2 -128 2Q0 14 128 2C168 -2 198 -22 205 ${-PH + 8}Z`} fill="url(#uChina)" stroke={LINE} strokeWidth={5} />
      <path d={`M-206 ${-PH + 4}C-203 ${-PH + 24} -194 ${-PH + 31} -184 ${-PH + 36}Q0 ${-PH + 74} 184 ${-PH + 36}C194 ${-PH + 31} 203 ${-PH + 24} 206 ${-PH + 4}Z`} fill={c} stroke={LINE} strokeWidth={4} />
      <ellipse cy={-PH + 2} rx={206} ry={34} fill={c} stroke={LINE} strokeWidth={5} />
      <ellipse cy={-PH + 3} rx={180} ry={27} fill="url(#uChina)" stroke={GILT} strokeWidth={4} />
      <ellipse cy={-PH + 5} rx={128} ry={17} fill="#fff" stroke="#d4dce2" strokeWidth={3} />
      <g transform={`translate(0 ${-PH + 4}) scale(1 .34)`}>
        <Icon k={k} r={50} />
      </g>
      {k !== 'blank' && (
        <g transform="translate(0 -20)">
          <rect x={num ? -44 : -52} y={num ? -29 : -26} width={num ? 88 : 104} height={num ? 58 : 50} rx={25} fill="#fffdf6" stroke={LINE} strokeWidth={4} />
          <Icon k={k} r={num ? 34 : k === 'm' ? 44 : 23} />
        </g>
      )}
    </g>
  );
};
export type Spot = [pile: string, slot: number];
/** a plate and where it goes: at = its first place, mv = [moment it arrives, place]. It always leaves and arrives from above */
export type PlateMove = {k: Kind; at: Spot; mv?: [number, Spot, number?][]};
const HOP = 0.62;
export const plateAt = (t: number, p: PlateMove, piles: Record<string, [number, number]>, s: number, lift = 170): {x: number; y: number; fly: number; sq: number; spot: Spot} => {
  const pos = ([n, i]: Spot): [number, number] => [piles[n][0], piles[n][1] - i * PH * s];
  let cur = p.at,
    out = {x: pos(cur)[0], y: pos(cur)[1], fly: 0, sq: 0, spot: cur};
  for (const [land, to, d = HOP] of p.mv || []) {
    if (t < land - d) break;
    const [x0, y0] = pos(cur),
      [x1, y1] = pos(to);
    if (t >= land) {
      const q = t - land;
      cur = to;
      out = {x: x1, y: y1, fly: 0, sq: q < 0.3 ? Math.sin((q / 0.3) * Math.PI) * (1 - q / 0.3) : 0, spot: to};
      continue;
    }
    const q = (t - land + d) / d,
      top = Math.min(y0, y1) - lift * s,
      up = pr(q, 0, 0.36, eo),
      down = pr(q, 0.62, 1, ei),
      ac = pr(q, 0.24, 0.76);
    return {x: mix(x0, x1, ac), y: q < 0.5 ? mix(y0, top, up) : mix(top, y1, down), fly: 1, sq: 0, spot: to};
  }
  return out;
};
/** piles of plates. Nothing can enter or leave a pile except at the top, because every flight begins and ends above it */
export const Plates: React.FC<{t: number; list: PlateMove[]; piles: Record<string, [number, number]>; s?: number; lift?: number; hide?: string}> = ({t, list, piles, s = 1, lift, hide}) => {
  const P = list.map((p) => ({p, ...plateAt(t, p, piles, s, lift)})).filter((q) => q.spot[0] !== hide || q.fly);
  P.sort((a, b) => a.fly - b.fly || a.spot[1] - b.spot[1]);
  const bases = [...new Set(P.filter((q) => !q.fly).map((q) => q.spot[0]))];
  return (
    <g>
      {bases.map((b) => (
        <ellipse key={b} cx={piles[b][0] + 14 * s} cy={piles[b][1] + 8 * s} rx={190 * s} ry={24 * s} fill="#2a2040" opacity={0.22} />
      ))}
      {P.map((q, i) => (
        <PlateSide key={i} k={q.p.k} x={q.x} y={q.y} s={s} sq={q.sq} a={q.fly ? sn(t, 0.5) * 2 : 0} />
      ))}
    </g>
  );
};
/** the little gold flag that always stands on the last plate */
export const TopFlag: React.FC<{t: number; x: number; y: number; s?: number; o?: number; flip?: boolean; word?: string}> = ({t, x, y, s = 1, o = 1, flip, word = 'TOP'}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * o})`}>
      <ellipse rx={30} ry={8} fill="url(#uGold)" stroke={LINE} strokeWidth={4} />
      <path d="M0 0V-150" stroke={LINE} strokeWidth={13} strokeLinecap="round" />
      <path d="M0 0V-150" stroke={GILT} strokeWidth={6} strokeLinecap="round" />
      <g transform={flip ? 'scale(-1 1)' : undefined}>
        <path d={`M4 -150Q60 ${-168 + sn(t, 1.3) * 8} 108 -150T206 ${-150 + sn(t, 1.3, 0.3) * 6}V${-80 + sn(t, 1.3, 0.3) * 6}Q160 ${-98 + sn(t, 1.3) * 6} 108 -80T4 -80Z`} fill="url(#uYel)" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
      </g>
      <Txt x={flip ? -105 : 105} y={-97} s={54} c={NAVY}>
        {word}
      </Txt>
    </g>
  );

/* ---------------------------------------------------------- the desk and its things */
export const CurlArrow: React.FC<{r: number; redo?: boolean; a?: number; c?: string; w?: number}> = ({r, redo, a = 0, c = '#fff', w = 0.24}) => (
  <g transform={`scale(${redo ? -1 : 1} 1) rotate(${a})`}>
    <path d={`M${-r * 0.52} ${-r * 0.1}C${-r * 0.3} ${-r * 0.62} ${r * 0.62} ${-r * 0.6} ${r * 0.62} ${r * 0.08}C${r * 0.62} ${r * 0.52} ${r * 0.2} ${r * 0.62} ${-r * 0.18} ${r * 0.56}`} stroke={c} strokeWidth={r * w} fill="none" strokeLinecap="round" />
    <path d={`M${-r * 0.92} ${r * 0.02}L${-r * 0.62} ${-r * 0.62}L${-r * 0.12} ${-r * 0.06}Z`} fill={c} stroke={c} strokeWidth={r * 0.1} strokeLinejoin="round" />
  </g>
);
/** a round push button lying on its box. down = 0 to 1 */
export const Button: React.FC<{x: number; y: number; r: number; down?: number; redo?: boolean; lit?: number; dull?: number}> = ({x, y, r, down = 0, redo, lit = 0, dull = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    {lit > 0 && <Glow x={0} y={0} r={r * 2.4} c={redo ? '#9fdcff' : '#ffb0a8'} o={lit} />}
    <ellipse cy={r * 0.2} rx={r * 1.14} ry={r * 0.52} fill="#aab7c2" stroke={LINE} strokeWidth={5} />
    <g transform={`translate(0 ${down * r * 0.22})`}>
      <path d={`M${-r} ${-r * 0.16}V${r * 0.12}A${r} ${r * 0.44} 0 0 0 ${r} ${r * 0.12}V${-r * 0.16}Z`} fill={redo ? '#2d6da3' : '#96202e'} stroke={LINE} strokeWidth={5} />
      <ellipse cy={-r * 0.16} rx={r} ry={r * 0.44} fill={`url(#${redo ? 'uBlu' : 'uRed'})`} stroke={LINE} strokeWidth={5} />
      <g transform={`translate(0 ${-r * 0.16}) scale(1 .46)`}>
        <CurlArrow r={r * 0.66} redo={redo} />
      </g>
      {dull > 0 && <ellipse cy={-r * 0.16} rx={r} ry={r * 0.44} fill="#c9d2da" opacity={dull * 0.72} />}
    </g>
  </g>
);
export const PH_K = 0.42;
export const MON: [number, number] = [500, 634]; // the middle of the photo on the monitor
/** a point of the photo (1920 x 1080) on the desk */
export const onMon = (x: number, y: number): [number, number] => [MON[0] + (x - 960) * PH_K, MON[1] + (y - 540) * PH_K];
export const Monitor: React.FC<{children: any}> = ({children}) => (
  <g>
    <ellipse cx={520} cy={986} rx={250} ry={22} fill="#5a3a20" opacity={0.28} />
    <path d="M420 978Q500 940 580 978Q584 990 500 990T420 978Z" fill="url(#uCase)" stroke={LINE} strokeWidth={5} />
    <path d="M462 860H538L548 966H452Z" fill="url(#uCase)" stroke={LINE} strokeWidth={5} />
    <rect x={68} y={380} width={864} height={508} rx={26} fill="url(#uCase)" stroke={LINE} strokeWidth={6} />
    <rect x={92} y={402} width={816} height={464} rx={8} fill={NAVY} />
    <g transform={`translate(${MON[0]} ${MON[1]}) scale(${PH_K}) translate(-960 -540)`}>{children}</g>
    <path d="M110 420L330 420L180 846L110 846Z" fill="#fff" opacity={0.05} />
  </g>
);
export const UNDO: [number, number] = [1000, 926],
  REDO: [number, number] = [1120, 926];
export const Console: React.FC<{undo?: number; redo?: number; lit?: number}> = ({undo = 0, redo = 0, lit = 0}) => (
  <g>
    <ellipse cx={1066} cy={1000} rx={150} ry={16} fill="#5a3a20" opacity={0.28} />
    <path d="M936 938Q936 902 970 902H1150Q1184 902 1184 938L1192 980Q1192 1000 1170 1000H950Q928 1000 928 980Z" fill="url(#uCase)" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
    <Button x={UNDO[0]} y={UNDO[1] + 6} r={48} down={undo} />
    <Button x={REDO[0]} y={REDO[1] + 6} r={48} down={redo} redo lit={lit} dull={1 - Math.max(lit, redo)} />
  </g>
);
export const PRN: [number, number] = [1450, 800];
/** the printer. run = shaking while it works; ready = its green light blinks; pressed 0..1; n = the number of copies */
export const Printer: React.FC<{t: number; ready?: boolean; pressed?: number; run?: number; n?: string}> = ({t, ready, pressed = 0, run = 0, n}) => (
  <g transform={`translate(${PRN[0] + sn(t, 0.09) * 5 * run} ${PRN[1] + Math.abs(sn(t, 0.13)) * -7 * run}) rotate(${sn(t, 0.17) * run})`} strokeLinejoin="round">
    <ellipse cx={6} cy={182} rx={170} ry={18} fill="#5a3a20" opacity={0.28} />
    <path d="M-86 6L-98 -78H98L86 6Z" fill="#fffdf8" stroke={LINE} strokeWidth={5} />
    <path d="M-150 30Q-150 0 -120 0H120Q150 0 150 30L158 156Q158 178 134 178H-134Q-158 178 -158 156Z" fill="url(#uCase)" stroke={LINE} strokeWidth={6} />
    <rect x={-112} y={86} width={224} height={36} rx={16} fill={NAVY} stroke={LINE} strokeWidth={4} />
    <rect x={-120} y={28} width={104} height={42} rx={10} fill="#e9f6ff" stroke={LINE} strokeWidth={4} />
    {n && (
      <Txt x={-68} y={62} s={36} c={NAVY}>
        {n}
      </Txt>
    )}
    {ready && <Glow x={92} y={-4} r={80 + 20 * sn(t, 0.7)} c="#7dffa0" o={0.3 + 0.55 * Math.max(0, sn(t, 0.7))} />}
    <path d="M58 6V-6A34 14 0 0 1 126 -6V6A34 14 0 0 1 58 6Z" fill="#1d8a3f" stroke={LINE} strokeWidth={4} transform={`translate(0 ${pressed * 8})`} />
    <ellipse cx={92} cy={-6 + pressed * 8} rx={34} ry={14} fill="url(#uGrn)" stroke={LINE} strokeWidth={4} />
  </g>
);
/** the study: the picture, people behind the desk, then the things that stand on it. Everything uses the painting's own 1920 x 1080 */
export const Study: React.FC<{t: number; v: View; behind?: any; photo: any; undo?: number; redo?: number; lit?: number; printer?: any; children?: any; far?: any}> = ({t, v, behind, photo, undo, redo, lit, printer, children, far}) => (
  <Place id="study" v={v} d={1}>
    {far}
    <clipPath id="behindDesk">
      <path d="M-200 -200H2200V1010H1890L1712 932H252L180 990H-200Z" />
    </clipPath>
    <g clipPath="url(#behindDesk)">{behind}</g>
    <Monitor>{photo}</Monitor>
    <Console undo={undo} redo={redo} lit={lit} />
    {printer ?? <Printer t={t} />}
    {children}
  </Place>
);
/** Nina's place behind the desk so that her finger is on undo (or redo) */
export const NX = 1000 + 255,
  NY = 1424,
  NXR = 1120 + 255;
export const pushDown = (t: number, a: number) => (t < a - 0.16 ? 0 : t < a ? pr(t, a - 0.16, a, ei) : 1 - pr(t, a + 0.22, a + 0.5));
export const Clock: React.FC<{x: number; y: number; r?: number; secs: number; t: number; hot?: boolean}> = ({x, y, r = 100, secs, t, hot}) => {
  const s = Math.max(0, Math.round(secs)),
    txt = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`,
    q = cl(secs / 600);
  const g = q * Math.PI * 2,
    R = r * 0.8;
  return (
    <g transform={`translate(${x} ${y}) rotate(${hot ? sn(t, 0.16) * 2.4 : 0})`}>
      <circle cx={r * 0.06} cy={r * 0.08} r={r} fill="#2a2040" opacity={0.2} />
      <circle r={r} fill="url(#uGold)" stroke={LINE} strokeWidth={r * 0.05} />
      <circle r={r * 0.86} fill="#fffdf6" stroke={LINE} strokeWidth={r * 0.03} />
      {q > 0.003 && <path d={q > 0.998 ? `M0 ${-R}A${R} ${R} 0 1 1 -0.1 ${-R}Z` : `M0 0V${-R}A${R} ${R} 0 ${q > 0.5 ? 1 : 0} 1 ${Math.sin(g) * R} ${-Math.cos(g) * R}Z`} fill={q < 0.3 ? '#ffb7ae' : '#cfe8f7'} />}
      {[...Array(10)].map((_, i) => (
        <rect key={i} x={-r * 0.02} y={-r * 0.82} width={r * 0.04} height={r * 0.12} fill={NAVY} transform={`rotate(${i * 36})`} />
      ))}
      <rect x={-r * 0.025} y={-r * 0.74} width={r * 0.05} height={r * 0.34} rx={r * 0.02} fill={CHERRY} transform={`rotate(${q * 360})`} />
      <Txt x={0} y={r * 0.17} s={r * 0.48} c={NAVY}>
        {txt}
      </Txt>
    </g>
  );
};

/* -------------------------------------------------------------- the kitchen */
/** the kitchen seen over its marble counter; people stand behind it */
export const Kitchen: React.FC<{v: View; behind?: any; children?: any; id?: string; warm?: number}> = ({v, behind, children, id = 'kitchen', warm = 0}) => (
  <Place id={id} v={v} d={1}>
    {warm > 0 && <Pic id="kitchen_lit" x={-96} y={-54} w={2112} op={warm} />}
    <clipPath id="behindMarble">
      <rect x={-200} y={-200} width={2400} height={1196} />
    </clipPath>
    <g clipPath="url(#behindMarble)">{behind}</g>
    {children}
  </Place>
);
export const Counter: React.FC<{v: View; behind?: any; children?: any}> = ({v, behind, children}) => (
  <Place id="countertop" v={v} d={1}>
    <clipPath id="behindTop">
      <rect x={-200} y={-200} width={2400} height={980} />
    </clipPath>
    <g clipPath="url(#behindTop)">{behind}</g>
    {children}
  </Place>
);
export const Pass: React.FC<{v: View; behind?: any; children?: any}> = ({v, behind, children}) => (
  <Place id="pass" v={v} d={1}>
    <clipPath id="behindSill">
      <path d="M250 140H1662V768H250Z" />
    </clipPath>
    <g clipPath="url(#behindSill)">{behind}</g>
    {children}
  </Place>
);
export const Cloche: React.FC<{x: number; y: number; s?: number; up?: number; tray?: boolean}> = ({x, y, s = 1, up = 0, tray = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {tray && (
      <g>
        <ellipse rx={190} ry={34} fill="url(#uSilver)" stroke={LINE} strokeWidth={5} />
        <ellipse cy={-4} rx={160} ry={24} fill="#eef3f6" stroke="#9aa8b3" strokeWidth={3} />
      </g>
    )}
    <g transform={`translate(${up * 40} ${-up * 210}) rotate(${up * 14})`}>
      <path d="M-140 -8Q-140 -150 0 -154Q140 -150 140 -8Q0 26 -140 -8Z" fill="url(#uSilver)" stroke={LINE} strokeWidth={5} />
      <path d="M-104 -36Q-100 -112 -34 -128" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" />
      <circle cy={-168} r={17} fill="url(#uGold)" stroke={LINE} strokeWidth={5} />
    </g>
  </g>
);
/** nothing, beautifully served */
export const Nothing: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={112} ry={17} fill="#fff" stroke="#c5d0d8" strokeWidth={3} strokeDasharray="13 7" />
    <ellipse rx={78} ry={11} fill="none" stroke="#dbe3e8" strokeWidth={3} strokeDasharray="7 6" />
    <g transform="translate(64 -4) rotate(18)" strokeLinecap="round">
      <path d="M0 0Q4 -16 0 -30M1 -12Q-10 -18 -14 -26M1 -14Q12 -18 16 -28" stroke="#2f8a3c" strokeWidth={5} fill="none" />
      {[[0, -34], [-16, -30], [18, -32], [-6, -26], [9, -25]].map(([a, b], i) => (
        <circle key={i} cx={a} cy={b} r={8} fill="#58b558" stroke="#2f8a3c" strokeWidth={2} />
      ))}
    </g>
    {[0, 1, 2].map((i) => (
      <Spark key={i} x={-60 + i * 50} y={-36 - (i % 2) * 34} r={16 * Math.abs(sn(t, 1.4, i * 0.3))} c="#ffd76a" />
    ))}
  </g>
);
export const Glass: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M0 150V330" stroke={LINE} strokeWidth={50} strokeLinecap="round" />
    <path d="M0 160V326" stroke={CHERRY} strokeWidth={36} strokeLinecap="round" />
    <circle r={150} fill="#dff3ff" fillOpacity={0.35} stroke={LINE} strokeWidth={34} />
    <circle r={150} fill="none" stroke="url(#uGold)" strokeWidth={22} />
    <path d="M-96 -40A104 104 0 0 1 -20 -102" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" />
  </g>
);
/** the wheeled table that carries the second stack */
export const Trolley: React.FC<{x: number; y: number; s?: number; roll?: number}> = ({x, y, s = 1, roll = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-190, 190].map((d) => (
      <g key={d}>
        <path d={`M${d} 0V150`} stroke={LINE} strokeWidth={18} />
        <path d={`M${d} 0V150`} stroke={GILT} strokeWidth={9} />
        <g transform={`translate(${d} 168) rotate(${roll})`}>
          <circle r={24} fill={NAVY} stroke={LINE} strokeWidth={5} />
          <path d="M-18 0H18M0 -18V18" stroke="#c9d8e4" strokeWidth={5} />
        </g>
      </g>
    ))}
    <rect x={-236} y={-4} width={472} height={26} rx={13} fill="url(#uGold)" stroke={LINE} strokeWidth={5} />
  </g>
);
export const Card: React.FC<{x: number; y: number; w: number; h: number; c?: string; a?: number; s?: number; children?: any; edge?: string}> = ({x, y, w, h, c = '#fffdf6', a = 0, s = 1, children, edge = LINE}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={16} fill="#2a2040" opacity={0.18} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={c} stroke={edge} strokeWidth={5} />
      {children}
    </g>
  );
export const Bracket: React.FC<{x: number; y: number; h: number; right?: boolean; c?: string; w?: number; round?: boolean}> = ({x, y, h, right, c = NAVY, w = 26, round}) => (
  <g transform={`translate(${x} ${y}) scale(${right ? -1 : 1} 1)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[
      [LINE, w + 9],
      [c, w],
    ].map(([k, q], i) => (
      <path key={i} d={round ? `M${h * 0.2} ${-h / 2}Q${-h * 0.2} 0 ${h * 0.2} ${h / 2}` : `M${h * 0.2} ${-h / 2}H0V${h / 2}H${h * 0.2}`} stroke={k as string} strokeWidth={q as number} />
    ))}
  </g>
);
export const Dust: React.FC<{t: number; a: number; x: number; y: number; n?: number; w?: number; seed?: number; r?: number; life?: number}> = ({t, a, x, y, n = 26, w = 500, seed = 0, r = 170, life = 1.5}) => {
  const p = (t - a) / life;
  if (p < 0 || p > 1) return null;
  const e = eo(p);
  return (
    <g>
      {[...Array(n)].map((_, i) => (
        <circle key={i} cx={x + (rnd(i + seed) - 0.5) * 2 * w * e} cy={y - rnd(i * 3 + seed) * w * 0.55 * e + p * 40} r={r * (0.45 + 0.55 * rnd(i * 5 + seed)) * (0.5 + e * 0.8)} fill="url(#uPuff)" opacity={Math.min(0.9, 1.3 * (1 - p))} />
      ))}
    </g>
  );
};
export const Shard: React.FC<{x: number; y: number; r: number; a: number; i: number}> = ({x, y, r, a, i}) => (
  <path transform={`translate(${x} ${y}) rotate(${a})`} d={i % 2 ? `M0 ${-r}L${r} ${r * 0.4}L${-r * 0.7} ${r * 0.7}Z` : `M${-r} ${-r * 0.3}L${r * 0.8} ${-r * 0.7}L${r * 0.6} ${r * 0.7}L${-r * 0.4} ${r * 0.5}Z`} fill="url(#uChina)" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
);

/** look at a point from close by: for things that have no painted place of their own */
export const Zoom: React.FC<{x: number; y: number; z: number; children: any}> = ({x, y, z, children}) => (
  <g transform={`translate(960 540) scale(${z}) translate(${-Math.min(1920 - 960 / z, Math.max(960 / z, x))} ${-Math.min(1080 - 540 / z, Math.max(540 / z, y))})`}>{children}</g>
);
/** the two stacks of the photo, small, in a corner, so that they can always be compared with the picture */
export const PileCard: React.FC<{t: number; x: number; y: number; s?: number; list: PlateMove[]; k?: number}> = ({t, x, y, s = 1, list, k = 1}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * k})`}>
      <rect x={-262} y={-150} width={540} height={320} rx={30} fill="#2a2040" opacity={0.16} />
      <rect x={-270} y={-160} width={540} height={320} rx={30} fill="#fffdf6" stroke={LINE} strokeWidth={6} />
      <path d="M-236 104H236" stroke="#dcd3c4" strokeWidth={8} strokeLinecap="round" />
      <Plates t={t} list={list} piles={{A: [-130, 92], B: [130, 92], sky: [-130, -70]}} s={0.52} lift={110} hide="sky" />
      <Badge x={-130} y={128} r={24} />
      <Badge x={130} y={128} r={24} redo />
    </g>
  );
export const Badge: React.FC<{x: number; y: number; r: number; redo?: boolean}> = ({x, y, r, redo}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={`url(#${redo ? 'uBlu' : 'uRed'})`} stroke={LINE} strokeWidth={r * 0.13} />
    <CurlArrow r={r * 0.62} redo={redo} />
  </g>
);
export const Popper: React.FC<{x: number; y: number; a?: number; out: number; s?: number}> = ({x, y, a = 0, out, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round" fill="none">
    {out > 0 &&
      [
        ['#e2424e', 'M0 0C40 -60 90 -40 90 -90S150 -150 170 -90S230 -100 250 -40'],
        ['#ffcf4a', 'M0 0C10 -80 60 -90 40 -150S110 -230 130 -170'],
        ['#4c9fd8', 'M0 0C60 -20 100 10 140 -20S200 40 260 30'],
        ['#7d3b86', 'M0 0C30 -50 70 -110 100 -130S180 -190 210 -210'],
      ].map(([c, d], i) => <path key={i} d={d} stroke={c} strokeWidth={13} pathLength={1} strokeDasharray={`${out} 2`} />)}
    <path d="M-92 74L18 -26L46 6L-78 88Z" fill="url(#uGold)" stroke={LINE} strokeWidth={5} />
    <path d="M-60 45L-42 64M-28 16L-4 44" stroke={CHERRY} strokeWidth={9} />
  </g>
);
export const Phone: React.FC<{t: number; x: number; y: number; s?: number; i: number}> = ({t, x, y, s = 1, i}) => {
  const r = sn(t, 0.11, i * 0.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r * 4})`} strokeLinejoin="round">
      <path d="M-90 80Q-96 0 -46 -12H46Q96 0 90 80Q0 98 -90 80Z" fill={i % 2 ? PLUM : NAVY} stroke={LINE} strokeWidth={6} />
      <circle cy={38} r={34} fill="#fffdf6" stroke={LINE} strokeWidth={5} />
      {[...Array(8)].map((_, k) => (
        <circle key={k} cx={Math.cos((k / 8) * 6.283) * 22} cy={38 + Math.sin((k / 8) * 6.283) * 22} r={5} fill={NAVY} />
      ))}
      <g transform={`translate(0 ${-34 - Math.abs(r) * 16}) rotate(${r * 7})`}>
        <path d="M-104 10Q-104 -34 -60 -30Q0 -46 60 -30Q104 -34 104 10L66 14Q60 -6 0 -8Q-60 -6 -66 14Z" fill="url(#uGold)" stroke={LINE} strokeWidth={6} />
      </g>
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * 118} -70q${d * 22} 18 ${d * 10} 44M${d * 140} -92q${d * 38} 34 ${d * 16} 84`} stroke={CHERRY} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * r} />
      ))}
    </g>
  );
};

/** a small place card for a guest: an aunt or an uncle */
export const Seat: React.FC<{x: number; y: number; s?: number; uncle?: boolean; two?: number}> = ({x, y, s = 1, uncle, two = 0}) => {
  const card = (
    <g>
      <rect x={-46} y={-62} width={92} height={124} rx={12} fill="#fffdf6" stroke={uncle ? NAVY : PLUM} strokeWidth={9} />
      <path d={uncle ? 'M-28 40Q-28 10 0 10Q28 10 28 40Z' : 'M-30 40Q-26 8 0 8Q26 8 30 40Z'} fill={uncle ? '#8a929b' : '#9b4aa3'} stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
      {uncle ? <path d="M-5 12H5L7 34L0 40L-7 34Z" fill={NAVY} /> : <circle cy={-46} r={11} fill="#2b2226" />}
      <circle cy={-14} r={22} fill="#cf8f62" stroke={LINE} strokeWidth={4} />
      <path d={uncle ? 'M-22 -16Q-20 -40 0 -38Q20 -40 22 -16Q10 -28 -8 -26Q-18 -24 -22 -16Z' : 'M-22 -10Q-24 -38 0 -38Q24 -38 22 -10Q14 -26 0 -28Q-14 -26 -22 -10Z'} fill={uncle ? '#aeb4ba' : '#2b2226'} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
  return s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {two > 0 && <g transform={`translate(${two * 9} ${two * 146})`}>{card}</g>}
      {card}
    </g>
  );
};
export const Chair: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-58 -100L-66 0M58 -100L66 0" strokeWidth={17} />
      <path d="M-58 -100L-66 0M58 -100L66 0" stroke={GILT} strokeWidth={8} />
      <path d="M-50 -112Q-72 -250 0 -256Q72 -250 50 -112Z" fill="url(#uGold)" />
      <path d="M-34 -124Q-50 -230 0 -234Q50 -230 34 -124Z" fill="#8fc0e2" strokeWidth={4} />
      <path d="M-72 -108Q0 -140 72 -108L66 -78Q0 -66 -66 -78Z" fill="#8fc0e2" />
    </g>
  );
