// The cast, props and sets of "Why Is Your Photo Torn Up Before It Is Sent?".
// People and places are painted (pictures.json); the photo, its pieces, phones, maps, vehicles and routers are drawn here so that they can act.
import React from 'react';
import {Glow, INDIA, LANKA, Pic, back, blink, cl, eio, eo, fontFamily, hOf, makePeople, mapXY, mix, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INK = '#3b1830'; // the plum-brown outline of the paintings
export const PLUM = '#7d2a5e',
  SAFF = '#f39a1e',
  CORAL = '#f2665a',
  SKY = '#4aa8de',
  CREAM = '#fff6e4',
  GOLDC = '#f6c445',
  NAVY = '#16304a';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ---------------- people ---------------- */
const dadi = {skin: '#d28c5f', brow: '#9a8f92', lips: '#8a3a3a', size: 0.92};
const vir = {skin: '#d89265', brow: '#1d1820', mouth: false, size: 0.9};
const PEOPLE = {
  dadi_wait: {face: [388, 152, 30], ...dadi, tilt: -3},
  dadi_pat: {face: [402, 150, 34], ...dadi},
  dadi_joy: {face: [236, 120, 33], ...dadi},
  dadi_talk: {face: [318, 132, 30], ...dadi, tilt: 3},
  vir_send: {face: [462, 136, 28], ...vir, tilt: -4},
  vir_throw: {face: [483, 146, 31], ...vir},
  vir_worry: {face: [290, 130, 30], ...vir},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
const pp = makePeople(PEOPLE as Record<Who, Person>, 'vir_send');
export const at = pp.at;
/** where Dadi's reading glasses rest on top of her head in each pose: [x, y, angle, width] in the picture's own pixels */
const SPECS: Partial<Record<Who, [number, number, number, number]>> = {
  dadi_wait: [372, 46, -10, 118],
  dadi_pat: [402, 44, 0, 132],
  dadi_joy: [232, 40, 0, 124],
  dadi_talk: [346, 44, 10, 116],
};
const scaleOf = (gh: number) => gh / hOf('vir_send', 706);
/** a person from the people sheet, with breath, sway and an optional pair of glasses (up = on the head, down = on the nose) */
export const Actor: React.FC<{
  t: number;
  id: Who;
  x: number;
  y: number;
  gh: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  a?: number;
  flip?: boolean;
  o?: number;
  seed?: number;
  specs?: number; // 0 none, 1 on head, 2 on the nose; between 1 and 2 they slide down
  shadow?: number;
}> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, seed = 0.4, specs = 0, shadow = 0.28}) => {
  if (o <= 0) return null;
  const k = scaleOf(gh);
  const sway = sn(t, 3.4, seed) * 1.2 + a;
  const s = SPECS[id],
    f = PEOPLE[id].face;
  let glasses = null;
  if (specs > 0 && s) {
    const q = cl(specs - 1),
      gx = mix(s[0], f[0], eio(q)),
      gy = mix(s[1], f[1] - 2, eio(q)),
      ga = mix(s[2], (PEOPLE[id] as Person).tilt || 0, q),
      gw = mix(s[3], f[2] * 3.6, q);
    const [sx, sy] = at(id, x, y, gh, gx, gy, flip);
    glasses = <Specs x={sx} y={sy} w={gw * k} a={(flip ? -ga : ga) + (q > 0 && q < 1 ? sn(t, 0.5) * 3 : 0)} up={1 - q} />;
  }
  return (
    <g opacity={cl(o)} transform={`rotate(${sway} ${x} ${y})`}>
      <ellipse cx={x} cy={y} rx={gh * 0.2} ry={gh * 0.028} fill="#5a3a6a" opacity={shadow} />
      {id === 'vir_worry' ? (
        <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-568 / 2} ${-1315})`}>
          <Pic id="vir_worry" x={0} y={0} w={568} />
        </g>
      ) : (
        <pp.Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} flip={flip} seed={seed} />
      )}
      {glasses}
    </g>
  );
};
/** Dadi's gold reading glasses; up = 1 when they sit on her head (seen from a little above) */
export const Specs: React.FC<{x: number; y: number; w: number; a?: number; up?: number}> = ({x, y, w, a = 0, up = 0}) => {
  const r = w * 0.22,
    sq = 1 - up * 0.45;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(1 ${sq})`}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <circle cx={d * w * 0.27} r={r} fill="#dff4ff" fillOpacity={0.35} stroke="#3a2210" strokeWidth={w * 0.055} />
          <circle cx={d * w * 0.27} r={r} fill="none" stroke="#f6c445" strokeWidth={w * 0.03} />
          <path d={`M${d * w * 0.27 - r * 0.5} ${-r * 0.35}l${r * 0.5} ${-r * 0.3}`} stroke="#fff" strokeWidth={w * 0.03} strokeLinecap="round" opacity={0.9} />
        </g>
      ))}
      <path d={`M${-w * 0.08} ${-r * 0.1}Q0 ${-r * 0.5} ${w * 0.08} ${-r * 0.1}`} stroke="#3a2210" strokeWidth={w * 0.045} fill="none" />
      <path d={`M${-w * 0.08} ${-r * 0.1}Q0 ${-r * 0.5} ${w * 0.08} ${-r * 0.1}`} stroke="#f6c445" strokeWidth={w * 0.022} fill="none" />
    </g>
  );
};

/* ---------------- shared paint ---------------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="gRose" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe3cf" />
      <stop offset=".45" stopColor="#e9a888" />
      <stop offset="1" stopColor="#9c5a4a" />
    </linearGradient>
    <linearGradient id="gScreen" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fdf7ef" />
      <stop offset="1" stopColor="#f2e6f4" />
    </linearGradient>
    <linearGradient id="gPaper" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset="1" stopColor="#f3e3c4" />
    </linearGradient>
    <linearGradient id="gKraft" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe2a8" />
      <stop offset="1" stopColor="#e3a85a" />
    </linearGradient>
    <linearGradient id="gBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".5" stopColor="#e2a634" />
      <stop offset="1" stopColor="#8d5712" />
    </linearGradient>
    <linearGradient id="gCoral" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffa08c" />
      <stop offset=".4" stopColor="#f2665a" />
      <stop offset="1" stopColor="#a8342c" />
    </linearGradient>
    <linearGradient id="gPlum" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c95c9a" />
      <stop offset=".5" stopColor="#8d2f6a" />
      <stop offset="1" stopColor="#4f1638" />
    </linearGradient>
    <linearGradient id="gSaff" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd77a" />
      <stop offset=".5" stopColor="#f39a1e" />
      <stop offset="1" stopColor="#b05a08" />
    </linearGradient>
    <linearGradient id="gSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#bfe8ff" />
      <stop offset=".5" stopColor="#4aa8de" />
      <stop offset="1" stopColor="#1f6a9c" />
    </linearGradient>
    <linearGradient id="gSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#c9d4dc" />
      <stop offset=".6" stopColor="#93a4b0" />
      <stop offset="1" stopColor="#dfe7ec" />
    </linearGradient>
    <linearGradient id="gGlass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#e9fbff" />
      <stop offset="1" stopColor="#8fcbe6" />
    </linearGradient>
    <linearGradient id="gLand" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f9e7a8" />
      <stop offset=".45" stopColor="#b8dc8a" />
      <stop offset="1" stopColor="#6fb57a" />
    </linearGradient>
    <radialGradient id="gTower" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#fffbe8" />
      <stop offset=".5" stopColor="#ffe08a" />
      <stop offset="1" stopColor="#e39a2a" />
    </radialGradient>
    <radialGradient id="gBabyBg" cx=".5" cy=".38" r=".8">
      <stop offset="0" stopColor="#fff8ec" />
      <stop offset=".6" stopColor="#cfeaf8" />
      <stop offset="1" stopColor="#a9d2ef" />
    </radialGradient>
    <radialGradient id="gSkin" cx=".42" cy=".36" r=".75">
      <stop offset="0" stopColor="#ffd9bb" />
      <stop offset=".6" stopColor="#eab089" />
      <stop offset="1" stopColor="#c98660" />
    </radialGradient>
    <BabyArt />
  </defs>
);

/* ---------------- the photo of the baby: 600 x 800, defined once and used everywhere ---------------- */
export const PW = 600,
  PH = 800;
const BabyArt: React.FC = () => (
  <g id="babyArt">
    <rect width={PW} height={PH} fill="url(#gBabyBg)" />
    {[...Array(9)].map((_, i) => (
      <circle key={i} cx={rnd(i + 3) * PW} cy={rnd(i * 4 + 1) * 380} r={18 + rnd(i * 7) * 40} fill="#fff" opacity={0.35} />
    ))}
    {/* the cot's quilt */}
    <path d="M-10 600Q150 560 300 590Q460 620 610 570V810H-10Z" fill="#f7c6d4" />
    {[...Array(7)].map((_, i) => (
      <circle key={i} cx={40 + i * 90} cy={680 + (i % 2) * 50} r={12} fill="#fff" opacity={0.7} />
    ))}
    {/* the swaddle */}
    <path d="M110 470Q100 760 300 770Q500 760 490 470Q470 400 300 400Q130 400 110 470Z" fill="#ffd27a" stroke={INK} strokeWidth={6} />
    <path d="M120 500Q300 600 480 500" stroke="#f39a1e" strokeWidth={14} fill="none" />
    <path d="M130 560Q300 660 470 560" stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.8} />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={200 + i * 66} cy={650 + (i % 2) * 24} r={9} fill="#f2665a" />
    ))}
    {/* ears: the left one (on our left) is the famous one */}
    <ellipse cx={152} cy={350} rx={30} ry={40} fill="#e9a882" stroke={INK} strokeWidth={6} />
    <path d="M150 335q-12 14 2 32" stroke="#c07a56" strokeWidth={6} fill="none" strokeLinecap="round" />
    <ellipse cx={448} cy={350} rx={30} ry={40} fill="#e9a882" stroke={INK} strokeWidth={6} />
    {/* head */}
    <circle cx={300} cy={330} r={150} fill="url(#gSkin)" stroke={INK} strokeWidth={6} />
    <path d="M285 182q-30 -40 10 -50q30 -2 22 30q-6 22 -26 8" stroke="#3a2418" strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M318 184q14 -24 32 -18" stroke="#3a2418" strokeWidth={7} fill="none" strokeLinecap="round" />
    {/* sleeping eyes and lashes */}
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${300 + d * 62 - 30} 330q30 22 60 0`} stroke="#3a2418" strokeWidth={8} fill="none" strokeLinecap="round" />
        {[0, 1, 2].map((j) => (
          <path key={j} d={`M${300 + d * 62 - 18 + j * 18} ${341 + (j === 1 ? 4 : 0)}l${-3 + j * 3} 9`} stroke="#3a2418" strokeWidth={4} strokeLinecap="round" />
        ))}
        <ellipse cx={300 + d * 92} cy={390} rx={30} ry={18} fill="#ff8a8a" opacity={0.45} />
      </g>
    ))}
    {/* the nose that runs in the family */}
    <path d="M300 345q-22 34 -8 44q8 6 16 0q14 -10 -8 -44" fill="#e79e78" stroke="#a85f40" strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={294} cy={372} rx={5} ry={4} fill="#fff" opacity={0.7} />
    <path d="M286 420q14 10 28 0" stroke="#a03c3c" strokeWidth={7} fill="none" strokeLinecap="round" />
    {/* tiny fist by the cheek */}
    <circle cx={392} cy={470} r={36} fill="url(#gSkin)" stroke={INK} strokeWidth={6} />
    <path d="M372 456q10 -8 20 0M380 470q10 -8 20 0" stroke="#b9724e" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);
/** the photo, whole, w wide at x, y (top left) */
export const Photo: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 1}) => (
  <svg x={x} y={y} width={w} height={(w * PH) / PW} viewBox={`0 0 ${PW} ${PH}`} opacity={o} overflow="hidden">
    <use href="#babyArt" />
  </svg>
);
/* the photo cut into C x R pieces; numbering of the pieces */
export const C6 = 6,
  R8 = 8;
export const EAR = 19; // the piece with the left ear (column 1, row 3)
export const NUM = (i: number) => (i === EAR ? 846 : i === 20 ? 900 : 1 + Math.round(i * 43.7));
/** one piece of the photo: cell (c, r) of a cols x rows grid; drawn s px wide, centred on x, y */
export const Tile: React.FC<{x: number; y: number; s: number; c: number; r: number; cols?: number; rows?: number; a?: number; o?: number; edge?: number; glow?: number; back?: number; num?: number; eyes?: number; t?: number}> = ({
  x, y, s, c, r, cols = C6, rows = R8, a = 0, o = 1, edge = 1, glow = 0, back: flipBack = 0, num, eyes = 0, t = 0,
}) => {
  if (o <= 0 || s <= 0.5) return null;
  const cw = PW / cols,
    ch = PH / rows,
    h = (s * ch) / cw,
    fx = Math.cos(flipBack * Math.PI);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${fx} 1)`} opacity={cl(o)}>
      {glow > 0 && <rect x={-s / 2 - 10} y={-h / 2 - 10} width={s + 20} height={h + 20} rx={10} fill="#fff4b0" opacity={glow * 0.8} />}
      <rect x={-s / 2 + s * 0.05} y={-h / 2 + s * 0.07} width={s} height={h} fill="#3b1830" opacity={0.18} />
      {fx > 0 ? (
        <>
          <svg x={-s / 2} y={-h / 2} width={s} height={h} viewBox={`${c * cw} ${r * ch} ${cw} ${ch}`} overflow="hidden">
            <use href="#babyArt" />
          </svg>
          {edge > 0 && <rect x={-s / 2} y={-h / 2} width={s} height={h} fill="none" stroke="#fff" strokeWidth={Math.max(1.5, s * 0.05) * edge} />}
          {eyes !== 0 &&
            [-1, 1].map((d) => (
              <g key={d}>
                <ellipse cx={d * s * 0.17} cy={-h * 0.62} rx={s * 0.13} ry={s * 0.16 * (1 - blink(t, 1.3))} fill="#fff" stroke={INK} strokeWidth={s * 0.03} />
                <circle cx={d * s * 0.17 + eyes * s * 0.05} cy={-h * 0.6} r={s * 0.065 * (1 - blink(t, 1.3))} fill={INK} />
              </g>
            ))}
        </>
      ) : (
        <g transform="scale(-1 1)">
          <rect x={-s / 2} y={-h / 2} width={s} height={h} fill="url(#gKraft)" stroke="#fff" strokeWidth={s * 0.05} />
          <text textAnchor="middle" y={s * 0.13} fontFamily={fontFamily} fontWeight={800} fontSize={s * 0.36} fill={INK}>
            {num ?? NUM(r * cols + c)}
          </text>
        </g>
      )}
    </g>
  );
};
/** a luggage tag tied to something at x, y; rows of words appear with their own times */
export const LTag: React.FC<{t: number; x: number; y: number; s?: number; a?: number; rows: [string, string, number][]; open: number; w?: number}> = ({t, x, y, s = 1, a = 0, rows, open, w = 420}) => {
  if (open <= 0) return null;
  const h = 70 + rows.length * 78;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.6) * 2}) scale(${s * open})`}>
      <path d={`M0 0Q30 -10 60 ${h * 0.1}`} stroke="#8a5a2a" strokeWidth={6} fill="none" />
      <g transform={`translate(60 ${-h * 0.05})`}>
        <path d={`M0 30L40 0H${w}V${h}H40L0 ${h - 30}Z`} fill="url(#gKraft)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={34} cy={h / 2} r={11} fill="#fff" stroke={INK} strokeWidth={5} />
        {rows.map(([k, v, a0], i) => {
          const q = pr(t, a0, a0 + 0.35, back);
          return q <= 0 ? null : (
            <g key={i} transform={`translate(${70} ${74 + i * 78}) scale(${q})`}>
              <text fontFamily={fontFamily} fontWeight={700} fontSize={36} fill="#8a4a1a">
                {k}
              </text>
              <text x={k.length * 22 + 16} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={INK}>
                {v}
              </text>
            </g>
          );
        })}
      </g>
    </g>
  );
};

/* ---------------- phones ---------------- */
/** a premium phone, w wide, standing at x, y (the bottom centre); its screen shows the children, in a 600 x 1200 box */
export const Phone: React.FC<{x: number; y: number; w: number; a?: number; children?: any; glow?: number; id: string}> = ({x, y, w, a = 0, children, glow = 0, id}) => {
  const k = w / 640;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k}) translate(-320 -1280)`}>
      {glow > 0 && <Glow x={320} y={640} r={900} c="#fff3c0" o={glow} />}
      <rect x={-6} y={6} width={652} height={1280} rx={96} fill="#3b1830" opacity={0.25} />
      <rect width={640} height={1280} rx={92} fill="url(#gRose)" stroke={INK} strokeWidth={10} />
      <rect x={18} y={18} width={604} height={1244} rx={78} fill="#1c1a26" />
      <clipPath id={'ph' + id}>
        <rect x={30} y={40} width={580} height={1200} rx={66} />
      </clipPath>
      <g clipPath={`url(#ph${id})`}>
        <rect x={30} y={40} width={580} height={1200} fill="url(#gScreen)" />
        <g transform="translate(30 40) scale(.9667 1)">{children}</g>
        <path d="M30 40L380 40L30 700Z" fill="#fff" opacity={0.12} />
      </g>
      <rect x={250} y={60} width={140} height={34} rx={17} fill="#1c1a26" />
      <rect x={640} y={300} width={10} height={120} rx={5} fill="#b9786a" stroke={INK} strokeWidth={4} />
    </g>
  );
};
/** a messaging screen (600 x 1200) with the photo in it, or empty and waiting */
export const ChatScreen: React.FC<{t: number; photo?: number; name?: string; dots?: boolean; children?: any}> = ({t, photo = 0, name = 'Dadi', dots, children}) => (
  <g>
    <rect width={600} height={1200} fill="url(#gScreen)" />
    <rect width={600} height={170} fill="#7d2a5e" />
    <circle cx={90} cy={110} r={38} fill="#f6c445" stroke="#fff" strokeWidth={5} />
    <text x={150} y={126} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#fff">
      {name}
    </text>
    {photo > 0 && (
      <g opacity={cl(photo * 2)}>
        <rect x={86} y={232} width={460} height={612} rx={30} fill="#fff" stroke="#e6d4e8" strokeWidth={4} />
        <Photo x={102} y={248} w={428} />
      </g>
    )}
    {dots &&
      [0, 1, 2].map((i) => <circle key={i} cx={250 + i * 50} cy={600} r={16} fill="#7d2a5e" opacity={0.3 + 0.7 * Math.abs(sn(t, 1.2, i * 0.15))} />)}
    {children}
    <rect y={1080} width={600} height={120} fill="#fff" />
    <rect x={30} y={1106} width={440} height={68} rx={34} fill="#f0e6f2" />
    <circle cx={530} cy={1140} r={38} fill="#f39a1e" />
    <path d="M515 1125L550 1140L515 1155Z" fill="#fff" />
  </g>
);

/* ---------------- the map of India (true outline), drawn as a sunny island in the sky ---------------- */
export const CITY: Record<string, P> = {
  Mumbai: mapXY(72.88, 19.08),
  Shimla: mapXY(77.17, 31.1),
  Delhi: mapXY(77.21, 28.61),
  Chennai: mapXY(80.27, 13.08),
  Kolkata: mapXY(88.36, 22.57),
  Nagpur: mapXY(79.09, 21.15),
  Bengaluru: mapXY(77.59, 12.97),
  Hyderabad: mapXY(78.47, 17.39),
  Jaipur: mapXY(75.79, 26.91),
  Ahmedabad: mapXY(72.57, 23.02),
  Lucknow: mapXY(80.95, 26.85),
  Bhopal: mapXY(77.41, 23.26),
  Patna: mapXY(85.14, 25.59),
  Guwahati: mapXY(91.74, 26.14),
  Kochi: mapXY(76.27, 9.93),
  Pune: mapXY(73.86, 18.52),
  Goa: mapXY(73.83, 15.49),
  Bhubaneswar: mapXY(85.82, 20.3),
  Srinagar: mapXY(74.8, 34.08),
  Indore: mapXY(75.86, 22.72),
  Chandigarh: mapXY(76.78, 30.73),
  Surat: mapXY(72.83, 21.17),
  Varanasi: mapXY(82.97, 25.32),
  Raipur: mapXY(81.63, 21.25),
  Madurai: mapXY(78.12, 9.93),
  Vizag: mapXY(83.22, 17.69),
  Dehradun: mapXY(78.03, 30.32),
  Udaipur: mapXY(73.71, 24.58),
  Ranchi: mapXY(85.31, 23.34),
  Mangaluru: mapXY(74.86, 12.91),
  Amritsar: mapXY(74.87, 31.63),
  Jodhpur: mapXY(73.02, 26.24),
  Siliguri: mapXY(88.4, 26.73),
  Imphal: mapXY(93.94, 24.82),
  Thiruvananthapuram: mapXY(76.94, 8.52),
  Nashik: mapXY(73.79, 19.99),
  Agra: mapXY(78.01, 27.18),
  Kanpur: mapXY(80.33, 26.45),
  Coimbatore: mapXY(76.96, 11.02),
  Vijayawada: mapXY(80.65, 16.51),
};
/** the map; children are drawn in map units (mapXY). M = map transform [x, y, scale] puts map point (0,0) at x, y */
export const Map: React.FC<{t: number; M: [number, number, number]; children?: any; o?: number}> = ({t, M, children, o = 1}) => (
  <g transform={`translate(${M[0]} ${M[1]}) scale(${M[2]})`} opacity={o}>
    <g transform="translate(14 22)" opacity={0.18}>
      <path d={INDIA} fill="#1f4a7a" />
      <path d={LANKA} fill="#1f4a7a" />
    </g>
    <path d={INDIA} fill="none" stroke="#ffffff" strokeWidth={14 / M[2] + 8} strokeLinejoin="round" opacity={0.55} />
    <path d={INDIA} fill="url(#gLand)" stroke="#5e7d3a" strokeWidth={2.2} strokeLinejoin="round" />
    <path d={LANKA} fill="url(#gLand)" stroke="#5e7d3a" strokeWidth={2.2} />
    {children}
  </g>
);
/** a pin with a name on the map, in map units (stays the same size on screen) */
export const Pin: React.FC<{p: P; k: number; name?: string; c?: string; pop?: number; side?: number; s?: number}> = ({p, k, name, c = CORAL, pop = 1, side = 1, s = 1}) =>
  pop <= 0 ? null : (
    <g transform={`translate(${p[0]} ${p[1]}) scale(${(pop * s) / k})`}>
      <path d="M0 0C-8 -16 -22 -26 -22 -44A22 22 0 0 1 22 -44C22 -26 8 -16 0 0Z" fill={c} stroke={INK} strokeWidth={4} />
      <circle cy={-44} r={8} fill="#fff" />
      {name && (
        <g>
          <text x={side * 34} y={-30} textAnchor={side > 0 ? 'start' : 'end'} fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={INK} stroke="#fff" strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">
            {name}
          </text>
        </g>
      )}
    </g>
  );
/** a smooth curve through points: returns an SVG path and a function giving the point at fraction u */
export const curve = (pts: P[]) => {
  const seg: P[] = [];
  const N = 24;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let j = 0; j < N; j++) {
      const s = j / N,
        s2 = s * s,
        s3 = s2 * s;
      const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * s + (2 * a - 5 * b + 4 * c - d) * s2 + (-a + 3 * b - 3 * c + d) * s3);
      seg.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  seg.push(pts[pts.length - 1]);
  const len = [0];
  for (let i = 1; i < seg.length; i++) len.push(len[i - 1] + Math.hypot(seg[i][0] - seg[i - 1][0], seg[i][1] - seg[i - 1][1]));
  const total = len[len.length - 1];
  const at = (u: number): [number, number, number] => {
    const L = cl(u) * total;
    let i = 1;
    while (i < len.length - 1 && len[i] < L) i++;
    const q = (L - len[i - 1]) / (len[i] - len[i - 1] || 1),
      a = seg[i - 1],
      b = seg[i];
    return [mix(a[0], b[0], q), mix(a[1], b[1], q), (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI];
  };
  const d = 'M' + seg.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  return {d, at, total};
};
/** a glowing route that draws itself from 0 to p */
export const Trail: React.FC<{d: string; total: number; p: number; c: string; w: number; dash?: boolean; o?: number}> = ({d, total, p, c, w, dash, o = 1}) =>
  p <= 0 ? null : (
    <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#fff" strokeWidth={w * 2.2} strokeDasharray={`${total * p} ${total * 2}`} opacity={0.7} />
      <path d={d} stroke={c} strokeWidth={w} strokeDasharray={dash ? `${w * 1.6} ${w * 1.4}` : `${total * p} ${total * 2}`} style={dash ? {} : undefined} />
      {dash && <path d={d} stroke="none" />}
    </g>
  );

/* ---------------- vehicles (side-on, facing right; flip turns them round) ---------------- */
export const Car: React.FC<{t: number; x: number; y: number; s?: number; c?: string; photo?: boolean; go?: number; flip?: boolean; seed?: number; honk?: number}> = ({t, x, y, s = 1, c = 'url(#gCoral)', photo, go = 1, flip, seed = 0, honk = 0}) => {
  const bob = Math.abs(sn(t, 0.22 + rnd(seed) * 0.1, rnd(seed))) * 2 * go + sn(t, 0.9, seed) * 0.8,
    spin = t * 600 * go;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
      <ellipse cy={4} rx={120} ry={12} fill="#2a2440" opacity={0.3} />
      <g transform={`translate(0 ${-bob})`}>
        <path d="M-112 -30Q-114 -62 -84 -66L-50 -70Q-26 -112 20 -112Q64 -112 82 -72Q112 -68 116 -40L114 -22Q112 -14 100 -14H-104Q-114 -16 -112 -30Z" fill={c} stroke={INK} strokeWidth={5} />
        <path d="M-36 -72Q-18 -102 18 -102Q50 -102 64 -72Z" fill="url(#gGlass)" stroke={INK} strokeWidth={4} />
        <path d="M14 -102V-72" stroke={INK} strokeWidth={4} />
        <path d="M-100 -46H104" stroke="#fff" strokeWidth={4} opacity={0.4} />
        <circle cx={104} cy={-46} r={8} fill="#fff6b0" stroke={INK} strokeWidth={3} />
        <rect x={-114} y={-50} width={10} height={14} rx={4} fill="#ff4d4d" stroke={INK} strokeWidth={2} />
        {photo && (
          <g transform="translate(-6 -128) rotate(-3)">
            <rect x={-38} y={-34} width={76} height={92} fill="#fff" stroke={INK} strokeWidth={3} />
            <Photo x={-32} y={-28} w={64} />
            <path d="M-30 58L-38 70M30 58L38 70" stroke={INK} strokeWidth={4} />
          </g>
        )}
      </g>
      {[-66, 70].map((wx) => (
        <g key={wx} transform={`translate(${wx} -12) rotate(${spin})`}>
          <circle r={24} fill="#2a2a38" stroke={INK} strokeWidth={4} />
          <circle r={12} fill="url(#gSteel)" />
          <path d="M-12 0H12M0 -12V12" stroke="#6a7480" strokeWidth={3} />
        </g>
      ))}
      {honk > 0 && (
        <g transform={`translate(${flip ? -150 : 150} -80) scale(${flip ? -1 : 1} 1)`} opacity={honk}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${i * 18} ${-20 - i * 6}q12 ${20 + i * 6} 0 ${40 + i * 12}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
          ))}
        </g>
      )}
    </g>
  );
};
/** the enormous lorry with the whole photo printed on its side; mood shows in its windscreen eyes */
export const Lorry: React.FC<{t: number; x: number; y: number; s?: number; go?: number; flip?: boolean; mood?: 'proud' | 'sad'; sq?: number}> = ({t, x, y, s = 1, go = 1, flip, mood = 'proud', sq = 0}) => {
  const bob = Math.abs(sn(t, 0.3)) * 2 * go,
    spin = t * 400 * go;
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -s : s) * (1 + sq * 0.04)} ${s * (1 - sq * 0.04)})`} strokeLinejoin="round">
      <ellipse cx={-120} cy={6} rx={520} ry={18} fill="#2a2440" opacity={0.3} />
      <g transform={`translate(0 ${-bob})`}>
        <rect x={-640} y={-420} width={720} height={380} rx={14} fill="url(#gPaper)" stroke={INK} strokeWidth={7} />
        <svg x={-600} y={-396} width={640} height={330} viewBox="0 150 600 312" preserveAspectRatio="xMidYMid slice">
          <use href="#babyArt" />
        </svg>
        <rect x={-600} y={-396} width={640} height={330} fill="none" stroke="#fff" strokeWidth={10} />
        <path d="M90 -40V-300Q90 -330 130 -330H220Q250 -330 268 -290L310 -190Q320 -170 320 -140V-60Q320 -40 300 -40Z" fill="url(#gPlum)" stroke={INK} strokeWidth={7} />
        <path d="M140 -300H220Q236 -300 246 -276L276 -200H140Z" fill="url(#gGlass)" stroke={INK} strokeWidth={5} />
        {[0, 1].map((i) => {
          const ex = 178 + i * 52;
          return mood === 'sad' ? (
            <g key={i}>
              <path d={`M${ex - 16} -246q16 12 32 0`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
              <path d={`M${ex - 18} -${270 - i * 8}l36 ${i ? -8 : 8}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
            </g>
          ) : (
            <g key={i}>
              <ellipse cx={ex} cy={-248} rx={16} ry={20 * (1 - blink(t, i * 0.01))} fill="#fff" stroke={INK} strokeWidth={4} />
              <circle cx={ex + 5} cy={-246} r={8 * (1 - blink(t, 0))} fill={INK} />
            </g>
          );
        })}
        <rect x={290} y={-120} width={36} height={30} rx={8} fill="#fff6b0" stroke={INK} strokeWidth={4} />
        <rect x={60} y={-56} width={270} height={22} rx={8} fill="url(#gSteel)" stroke={INK} strokeWidth={4} />
        <rect x={-650} y={-56} width={740} height={22} rx={6} fill="#3a3448" />
      </g>
      {[-560, -440, -120, 220].map((wx) => (
        <g key={wx} transform={`translate(${wx} -18) rotate(${spin})`}>
          <circle r={44} fill="#2a2a38" stroke={INK} strokeWidth={5} />
          <circle r={22} fill="url(#gSteel)" />
          <path d="M-22 0H22M0 -22V22" stroke="#6a7480" strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};
/** a red and white barrier arm that swings down (shut = 1) */
export const Boom: React.FC<{x: number; y: number; s?: number; shut: number; flip?: boolean}> = ({x, y, s = 1, shut, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <rect x={-22} y={-120} width={44} height={120} rx={8} fill="url(#gSteel)" stroke={INK} strokeWidth={5} />
    <g transform={`translate(0 -96) rotate(${-82 * (1 - shut)})`}>
      <rect x={0} y={-12} width={340} height={24} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={30 + i * 80} y={-10} width={40} height={20} fill="#e5484d" />
      ))}
      <circle cx={330} r={10} fill={shut > 0.9 ? '#ff4d4d' : '#ffd0c0'} stroke={INK} strokeWidth={3} />
    </g>
    <circle cy={-96} r={16} fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
  </g>
);

/* ---------------- the router: a glowing tower at a junction that reads labels ---------------- */
export const Router: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; look?: number; arm?: number; scan?: number}> = ({t, x, y, s = 1, mood = 'calm', look = 0, arm = 0, scan = 0}) => {
  const hum = sn(t, 1.6) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <Glow x={0} y={-230} r={320} c="#ffe9a0" o={0.55 + 0.1 * sn(t, 1.1)} />
      <ellipse rx={120} ry={22} fill="#3b1830" opacity={0.25} />
      <rect x={-110} y={-36} width={220} height={36} rx={10} fill="url(#gPlum)" stroke={INK} strokeWidth={6} />
      <path d="M-80 -36L-56 -210H56L80 -36Z" fill="url(#gTower)" stroke={INK} strokeWidth={6} />
      <path d="M-40 -46L-28 -200" stroke="#fff" strokeWidth={10} opacity={0.5} strokeLinecap="round" />
      {[-70, -120, -170].map((y, i) => (
        <rect key={i} x={-74 + i * 6} y={y - 9} width={148 - i * 12} height={18} rx={6} fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
      ))}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={-30 + i * 30} cy={-95} r={9} fill={['#ff6b5a', '#ffd23a', '#3ed08a'][i]} stroke={INK} strokeWidth={3} opacity={0.5 + 0.5 * Math.abs(sn(t, 0.6, i * 0.3))} />
      ))}
      <g transform={`translate(0 ${-300 + hum})`}>
        <path d="M-110 70Q-120 -70 0 -90Q120 -70 110 70Z" fill="url(#gTower)" stroke={INK} strokeWidth={6} />
        <path d="M-120 -64Q0 -150 120 -64L100 -40Q0 -110 -100 -40Z" fill="url(#gPlum)" stroke={INK} strokeWidth={6} />
        <circle cy={-128} r={16} fill="#ff6b5a" stroke={INK} strokeWidth={4} opacity={0.6 + 0.4 * Math.abs(sn(t, 0.8))} />
        <rect x={-80} y={-36} width={160} height={84} rx={36} fill="#fffaf0" stroke={INK} strokeWidth={5} />
        {[-1, 1].map((d) =>
          mood === 'sour' ? (
            <g key={d}>
              <rect x={d * 36 - 20} y={-4} width={40} height={18} rx={9} fill={NAVY} />
            </g>
          ) : (
            <g key={d}>
              <ellipse cx={d * 36} cy={4} rx={20} ry={24 * (1 - blink(t, 2.3))} fill="#fff" stroke={INK} strokeWidth={4} />
              <circle cx={d * 36 + look * 9} cy={6} r={11 * (1 - blink(t, 2.3))} fill={NAVY} />
            </g>
          ),
        )}
        {mood === 'sour' ? (
          <path d="M-22 34H22" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        ) : mood === 'happy' ? (
          <path d="M-22 30Q0 46 22 30" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        ) : (
          <path d="M-14 34Q0 40 14 34" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
        {scan > 0 && (
          <g opacity={scan} style={{mixBlendMode: 'screen'}}>
            <path d={`M0 10L${-160 + look * 200} 260L${60 + look * 200} 260Z`} fill="#7ff0ff" opacity={0.4} />
          </g>
        )}
        {/* the signalling arm */}
        <g transform={`translate(100 20) rotate(${-30 + arm * 70})`}>
          <rect x={0} y={-10} width={120} height={20} rx={10} fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
          <circle cx={130} r={26} fill="#fff" stroke={INK} strokeWidth={5} />
          <circle cx={130} r={14} fill={arm > 0.5 ? '#3ed08a' : '#ff6b5a'} />
        </g>
      </g>
    </g>
  );
};

/* ---------------- small things ---------------- */
/** a pair of golden scissors, open = 0..1 */
export const Scissors: React.FC<{x: number; y: number; s?: number; a?: number; open: number}> = ({x, y, s = 1, a = 0, open}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <g key={d} transform={`rotate(${d * open * 16})`}>
        <path d={`M0 0L150 ${d * -6}L150 ${d * 6}Z`} fill="url(#gSteel)" stroke={INK} strokeWidth={4} />
        <ellipse cx={-50} cy={d * 26} rx={34} ry={22} fill="none" stroke={INK} strokeWidth={16} />
        <ellipse cx={-50} cy={d * 26} rx={34} ry={22} fill="none" stroke={d > 0 ? '#f2665a' : '#f39a1e'} strokeWidth={9} />
      </g>
    ))}
    <circle r={9} fill="url(#gBrass)" stroke={INK} strokeWidth={3} />
  </g>
);
/** a speech bubble */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; tail?: [number, number]; s?: number; children?: any; c?: string}> = ({x, y, w, h, tail = [-40, 60], s = 1, children, c = '#fff'}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d={`M${-w * 0.12} ${h / 2 - 4}L${tail[0]} ${h / 2 + tail[1]}L${w * 0.08} ${h / 2 - 4}Z`} fill={c} stroke={INK} strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.42} fill={c} stroke={INK} strokeWidth={5} />
      <rect x={-w * 0.14} y={h / 2 - 9} width={w * 0.24} height={14} fill={c} />
      {children}
    </g>
  );
/** words in the kit's font */
export const W: React.FC<{x: number; y: number; s: number; c?: string; w?: number; anchor?: 'start' | 'middle' | 'end'; o?: number; edge?: string; children: any}> = ({x, y, s, c = INK, w = 800, anchor = 'middle', o = 1, edge, children}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={w} fontSize={s} fill={c} opacity={o} stroke={edge} strokeWidth={edge ? s * 0.18 : 0} paintOrder="stroke" strokeLinejoin="round">
    {children}
  </text>
);
/** a cream card with navy words, popping in at a and out at b */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 54, c = CREAM, fg = NAVY, r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, eo)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.9 : /[A-Z0-9]/.test(ch) ? 0.7 : /[il.,:'!1]/.test(ch) ? 0.32 : ch === ' ' ? 0.3 : 0.58), 0) * s * 1.04 + s * 1.5;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 3}) rotate(${r + sn(t, 4.4) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-s * 0.82 + 8} width={w} height={s * 1.64} rx={s * 0.4} fill="#3b1830" opacity={0.2} />
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.4} fill={c} stroke={NAVY} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};
/** a round tea table with a cream cloth and a cup, like the one in the painting; x, y = the middle of its top */
export const TeaTable: React.FC<{t: number; x: number; y: number; s?: number; phone?: React.ReactNode; part?: 'all' | 'back' | 'front'}> = ({t, x, y, s = 1, phone, part = 'all'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {part !== 'front' && (
      <>
        <ellipse cy={300} rx={170} ry={26} fill="#5a3a6a" opacity={0.22} />
        <path d="M-12 40L-40 290M12 40L40 290M0 40V296" stroke="#4a2c1c" strokeWidth={12} strokeLinecap="round" />
        <path d="M-60 290Q0 270 60 290" stroke="#4a2c1c" strokeWidth={10} fill="none" />
        <ellipse rx={230} ry={50} fill="#fbf1dc" stroke={INK} strokeWidth={5} />
      </>
    )}
    {part !== 'back' && (
      <>
        {part === 'front' ? (
          <>
            {/* a long cloth to the floor, so whoever stands behind the table is truly behind it */}
            <ellipse cy={300} rx={250} ry={22} fill="#5a3a6a" opacity={0.2} />
            <path d="M-230 0Q-242 150 -232 290Q-170 278 -116 296Q-58 280 0 298Q58 280 116 296Q170 278 232 290Q242 150 230 0Q120 52 0 50Q-120 52 -230 0Z" fill="url(#gPaper)" stroke={INK} strokeWidth={5} />
            <path d="M-120 60Q-128 170 -110 284M110 60Q128 170 116 284" stroke="#e6cfa2" strokeWidth={5} fill="none" opacity={0.7} />
            <path d="M-234 240Q-110 262 0 262Q112 262 234 240" stroke="#e8b85a" strokeWidth={8} fill="none" />
          </>
        ) : (
          <>
            <path d="M-230 0Q-236 120 -190 170Q-100 140 -40 176Q20 140 80 178Q150 140 196 168Q236 120 230 0Q120 52 0 50Q-120 52 -230 0Z" fill="url(#gPaper)" stroke={INK} strokeWidth={5} />
            <path d="M-214 120Q-100 150 0 150Q110 150 214 118" stroke="#e8b85a" strokeWidth={8} fill="none" />
          </>
        )}
        <g transform="translate(150 22)">
          <ellipse cy={18} rx={58} ry={14} fill="#fff" stroke={INK} strokeWidth={4} />
          <path d="M-34 -30Q-34 14 0 16Q34 14 34 -30Z" fill="#fff" stroke={INK} strokeWidth={4} />
          <path d="M34 -18q22 0 18 18q-4 10 -20 6" stroke={INK} strokeWidth={4} fill="none" />
          <ellipse cy={-30} rx={34} ry={8} fill="#c9824a" stroke={INK} strokeWidth={3} />
          {[0, 1].map((i) => (
            <path key={i} d={`M${-10 + i * 18} ${-48 - ((t * 20 + i * 10) % 30)}q-8 -14 0 -26`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
          ))}
        </g>
        {phone}
      </>
    )}
  </g>
);
/** a voice wave: n bars between x0 and x1 around y; amp follows the time */
export const Wave: React.FC<{t: number; x0: number; x1: number; y: number; h: number; n?: number; p?: number; c?: string}> = ({t, x0, x1, y, h, n = 26, p = 1, c = SAFF}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const u = i / (n - 1);
      if (u > p) return null;
      const H = h * (0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + t * 6) * Math.sin(i * 0.43 + 1))) * Math.sin(Math.PI * (0.1 + 0.8 * u));
      return <rect key={i} x={mix(x0, x1, u) - 7} y={y - H / 2} width={14} height={H} rx={7} fill={c} stroke={INK} strokeWidth={3} />;
    })}
  </g>
);
/** a light shaft through a window */
export const Shaft: React.FC<{t: number; pts: string; o?: number}> = ({t, pts, o = 0.18}) => (
  <polygon points={pts} fill="#fff4c8" opacity={o * (0.85 + 0.15 * sn(t, 4.1))} style={{mixBlendMode: 'screen'}} />
);

/** where a point of the phone's screen box (600 x 1200) lands, for a Phone at x, y, w, a */
export const phonePt = (x: number, y: number, w: number, a: number, u: number, v: number): P => {
  const k = w / 640,
    px = (30 + u * 0.9667 - 320) * k,
    py = (40 + v - 1280) * k,
    g = (a * Math.PI) / 180;
  return [x + px * Math.cos(g) - py * Math.sin(g), y + px * Math.sin(g) + py * Math.cos(g)];
};
/** the photo inside ChatScreen: top left and size in screen-box units */
export const CHAT_PHOTO = {u: 102, v: 248, w: 428};
/** a striped road-closed barricade facing us, dropping in from above (p = 0..1) */
export const Barricade: React.FC<{x: number; y: number; s?: number; p: number}> = ({x, y, s = 1, p}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y - (1 - p) * 500}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={4} rx={150} ry={12} fill="#2a2440" opacity={0.3 * p} />
      <path d="M-120 0L-110 -120M120 0L110 -120" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M-120 0L-110 -120M120 0L110 -120" stroke="#dfe7ec" strokeWidth={8} strokeLinecap="round" />
      {[0, 1].map((r) => (
        <g key={r}>
          <clipPath id={'bar' + r + Math.round(x)}>
            <rect x={-150} y={-150 + r * 60} width={300} height={44} rx={8} />
          </clipPath>
          <rect x={-150} y={-150 + r * 60} width={300} height={44} rx={8} fill="#fff" />
          <g clipPath={`url(#bar${r}${Math.round(x)})`}>
            {[...Array(8)].map((_, i) => (
              <path key={i} d={`M${-170 + i * 50} ${-150 + r * 60 + 44}l30 -44h26l-30 44Z`} fill="#e5484d" />
            ))}
          </g>
          <rect x={-150} y={-150 + r * 60} width={300} height={44} rx={8} fill="none" stroke={INK} strokeWidth={5} />
        </g>
      ))}
      {[-1, 1].map((d) => (
        <g key={d}>
          <circle cx={d * 130} cy={-168} r={16} fill="#ffb02e" stroke={INK} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
