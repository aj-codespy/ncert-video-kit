// The cast, props and sets of "Why Does the Sea Come Back Twice a Day?". Naaz and the places are painted; the sea, the sky and the wedding are drawn here so they can act.
import React from 'react';
import {Face, Glow, Layer, Place, Shimmer, Txt, back, blink, cl, makePeople, mix, mixc, pr, rnd, sn, type Mood, type Person, type View} from '@kit';

export const INK = '#173048'; // the navy outline used on everything drawn, as in the painted pictures
export const SEA = '#2ec4c6';
export const CORAL = '#ff6f5e';
export const SUN = '#ffc93a';
const nz = {skin: '#d58e63', brow: '#1b1d30', lips: '#8a2f3a', size: 0.8};
const PEOPLE = {
  command: {face: [271, 172, 24], ...nz},
  horror: {face: [318, 170, 27], ...nz},
  wade: {face: [530, 212, 20], ...nz, tilt: 4},
  count: {face: [296, 154, 24], ...nz, tilt: -3},
  sit: {face: [289, 137, 17], ...nz, tilt: -8},
  point: {face: [534, 150, 17], ...nz},
  relax: {face: [246, 142, 17], ...nz},
  twirl: {face: [487, 154, 24], ...nz, tilt: -4},
} satisfies Record<string, Person>;
export const {Kid: Naaz, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'command');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
export const wrap = (x: number, m: number) => ((x % m) + m) % m;

/** shared gradients: one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pSea" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8af2e6" />
      <stop offset=".35" stopColor="#3fd0cc" />
      <stop offset="1" stopColor="#1596b4" />
    </linearGradient>
    <linearGradient id="pFlood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#2fbcc6" stopOpacity="0" />
      <stop offset=".25" stopColor="#36c6c8" stopOpacity=".88" />
      <stop offset=".85" stopColor="#5fdcd2" stopOpacity=".9" />
      <stop offset="1" stopColor="#bff7ec" stopOpacity=".95" />
    </linearGradient>
    <linearGradient id="pHump" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8af2e6" />
      <stop offset=".45" stopColor="#3fd0cc" />
      <stop offset=".8" stopColor="#25b4c4" stopOpacity=".85" />
      <stop offset="1" stopColor="#1aa3b8" stopOpacity="0" />
    </linearGradient>
    <linearGradient id="pFloodN" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4a5f9e" stopOpacity="0" />
      <stop offset=".3" stopColor="#5a72b0" stopOpacity=".75" />
      <stop offset="1" stopColor="#9fb4e6" stopOpacity=".85" />
    </linearGradient>
    <linearGradient id="pShade" x1="1" x2="0" y1="0" y2="0">
      <stop offset="0" stopColor="#1a2a6a" stopOpacity="0" />
      <stop offset=".45" stopColor="#1a2a6a" stopOpacity="0" />
      <stop offset=".75" stopColor="#1a2a6a" stopOpacity=".22" />
      <stop offset="1" stopColor="#1a2a6a" stopOpacity=".4" />
    </linearGradient>
    <radialGradient id="pCoat" cx=".5" cy=".5" r=".5">
      <stop offset=".7" stopColor="#3fd8d4" />
      <stop offset=".93" stopColor="#7ff3e8" />
      <stop offset="1" stopColor="#d8fff8" />
    </radialGradient>
    <linearGradient id="pBay" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5fd0d0" stopOpacity=".78" />
      <stop offset="1" stopColor="#2a8aa8" stopOpacity=".9" />
    </linearGradient>
    <radialGradient id="pOcean" cx=".38" cy=".32" r=".8">
      <stop offset="0" stopColor="#7fe6ff" />
      <stop offset=".5" stopColor="#2aa4df" />
      <stop offset="1" stopColor="#1557a8" />
    </radialGradient>
    <radialGradient id="pSkirt" cx=".5" cy=".5" r=".5">
      <stop offset=".6" stopColor="#7ff3e8" />
      <stop offset=".9" stopColor="#38cfd0" />
      <stop offset="1" stopColor="#c8fff6" />
    </radialGradient>
    <radialGradient id="pMoon" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#e3e8f6" />
      <stop offset="1" stopColor="#9aa6c8" />
    </radialGradient>
    <radialGradient id="pSun" cx=".4" cy=".35" r=".8">
      <stop offset="0" stopColor="#fffbd8" />
      <stop offset=".45" stopColor="#ffd84a" />
      <stop offset="1" stopColor="#ff9f1c" />
    </radialGradient>
    <linearGradient id="pIcing" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#e9eef8" />
      <stop offset=".35" stopColor="#ffffff" />
      <stop offset="1" stopColor="#d4dcec" />
    </linearGradient>
    <linearGradient id="pCarpet" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff9a86" />
      <stop offset="1" stopColor="#e2483e" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f6e3c4" />
      <stop offset=".5" stopColor="#fff7e8" />
      <stop offset="1" stopColor="#e0c79e" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0a8" />
      <stop offset=".5" stopColor="#f0b632" />
      <stop offset="1" stopColor="#a8670e" />
    </linearGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#c6d2df" />
      <stop offset="1" stopColor="#8b9bb0" />
    </linearGradient>
    <linearGradient id="pHouse" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff4dc" />
      <stop offset="1" stopColor="#f3d9ad" />
    </linearGradient>
    <linearGradient id="pDeep" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5fe0e0" stopOpacity=".8" />
      <stop offset="1" stopColor="#1678a8" stopOpacity=".92" />
    </linearGradient>
  </defs>
);

/* ---------- the sea's face: a polite hump of water with eyebrows ---------- */
export type SeaMood = 'peek' | 'polite' | 'smug' | 'sleepy' | 'love' | 'proud' | 'shock' | 'bored';
export const SeaFace: React.FC<{t: number; x: number; y: number; s?: number; mood?: SeaMood; lx?: number; ly?: number; watch?: number; hump?: number; o?: number; seed?: number; body?: boolean}> = ({
  t, x, y, s = 1, mood = 'polite', lx = 0, ly = 0, watch = 0, hump = 1, o = 1, seed = 0, body = true,
}) => {
  if (o <= 0 || s <= 0) return null;
  const sh = blink(t, seed + 0.3),
    closed = mood === 'sleepy' ? 0.62 : mood === 'bored' ? 0.45 : mood === 'love' || mood === 'proud' ? 1 : Math.max(sh, mood === 'smug' ? 0.35 : 0),
    big = mood === 'shock' ? 1.25 : mood === 'peek' ? 1.1 : 1,
    h = 120 * hump,
    br = mood === 'smug' ? -14 : mood === 'shock' ? 0 : mood === 'polite' ? 8 : mood === 'peek' ? 4 : mood === 'bored' ? -6 : 10,
    brY = mood === 'shock' ? -34 : mood === 'peek' ? -26 : -20;
  const crest = `M-260 40C-190 30 -150 ${-h * 0.75} -40 ${-h}C40 ${-h * 1.06} 140 ${-h * 0.7} 260 40`;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.6, seed) * 5}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      {body && <path d={crest + 'L260 110H-260Z'} fill="url(#pHump)" />}
      {body && <path d={crest} fill="none" stroke="#ffffff" strokeWidth={13} opacity={0.9} />}
      {body && <path d={`M-120 ${-h * 0.62}Q-70 ${-h * 0.95} 0 ${-h * 0.98}`} fill="none" stroke="#ffffff" strokeWidth={8} opacity={0.55} />}
      {body && <path d={`M-250 44${[...Array(10)].map((_, i) => `q25 ${-14 - 6 * sn(t, 1.3, i * 0.21 + seed)} 50 0`).join('')}`} fill="none" stroke="#ffffff" strokeWidth={9} opacity={0.75} />}
      {[-1, 1].map((d) => {
        const ex = d * 42,
          ey = -h * 0.55;
        return (
          <g key={d} transform={`translate(${ex} ${ey})`}>
            {closed > 0.9 ? (
              <path d={mood === 'love' || mood === 'proud' ? 'M-17 4Q0 -14 17 4' : 'M-17 0Q0 10 17 0'} stroke={INK} strokeWidth={6} fill="none" />
            ) : (
              <g>
                <ellipse rx={19 * big} ry={24 * big} fill="#fff" stroke={INK} strokeWidth={4} />
                <ellipse cx={lx * 8} cy={ly * 9 + 3} rx={10 * big} ry={12 * big} fill={INK} />
                <circle cx={lx * 8 + 4} cy={ly * 9 - 3} r={3.6} fill="#fff" />
                {closed > 0.02 && <path d={`M-22 -26H22V${-26 + 50 * closed}Q0 ${-22 + 50 * closed} -22 ${-26 + 50 * closed}Z`} fill="#46cfcb" stroke={INK} strokeWidth={3} />}
              </g>
            )}
            <rect x={-22} y={brY - 5} width={44} height={11} rx={5.5} fill="#ffffff" stroke={INK} strokeWidth={3} transform={`rotate(${br * d} 0 ${brY})`} />
          </g>
        );
      })}
      {mood === 'shock' ? (
        <ellipse cx={0} cy={-h * 0.24} rx={11} ry={15} fill={INK} />
      ) : mood === 'smug' || mood === 'proud' ? (
        <path d={`M-26 ${-h * 0.28}Q0 ${-h * 0.12} 26 ${-h * 0.3}`} stroke={INK} strokeWidth={6} fill="none" />
      ) : mood === 'love' ? (
        <path d={`M-22 ${-h * 0.3}Q0 ${-h * 0.08} 22 ${-h * 0.3}Z`} fill="#c0394a" stroke={INK} strokeWidth={4} />
      ) : mood === 'peek' || mood === 'bored' ? null : (
        <path d={`M-18 ${-h * 0.26}Q0 ${-h * 0.16} 18 ${-h * 0.26}`} stroke={INK} strokeWidth={5} fill="none" />
      )}
      {watch > 0 && (
        <g transform={`translate(150 ${-h * 0.3}) rotate(${-50 + 30 * watch})`} opacity={cl(watch * 3)}>
          <path d={`M0 0Q40 ${-60 * watch} 20 ${-130 * watch}`} stroke="#fff" strokeWidth={46} fill="none" />
          <path d={`M0 0Q40 ${-60 * watch} 20 ${-130 * watch}`} stroke="#3fd0cc" strokeWidth={34} fill="none" />
          <g transform={`translate(${28 * watch} ${-80 * watch}) rotate(${-10})`}>
            <rect x={-26} y={-12} width={52} height={24} rx={6} fill="url(#pBrass)" stroke={INK} strokeWidth={3} />
            <circle r={20} fill="#fffaf0" stroke={INK} strokeWidth={4} />
            <path d={`M0 0V-13M0 0L${Math.sin(t * 3) * 10} ${-Math.cos(t * 3) * 10}`} stroke={INK} strokeWidth={3} />
          </g>
        </g>
      )}
          </g>
  );
};

/* ---------- a sheet of drawn water over the sand: its front is at `front` (screen y), wobbling ---------- */
export const Flood: React.FC<{t: number; front: (x: number) => number; top?: number; o?: number; foam?: number; seed?: number; x0?: number; x1?: number; night?: boolean}> = ({t, front, top = 560, o = 1, foam = 1, seed = 0, x0 = -100, x1 = 2020, night}) => {
  if (o <= 0) return null;
  const n = Math.max(2, Math.round((x1 - x0) / 53));
  const pts = [...Array(n + 1)].map((_, i) => {
    const x = x0 + ((x1 - x0) * i) / n;
    return [x, Math.max(top + 30, front(x) + sn(t, 2.2, i * 0.13 + seed) * 6 + sn(t, 0.9, i * 0.37) * 3)] as const;
  });
  const line = (dy: number) => 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${(y + dy).toFixed(1)}`).join('L');
  return (
    <g opacity={o}>
      <path d={`M${x0} ${top}L${line(0).slice(1)}L${x1} ${top}Z`} fill={night ? 'url(#pFloodN)' : 'url(#pFlood)'} />
      <path d={line(-26)} fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.35 * foam} />
      <path d={line(0)} fill="none" stroke={night ? '#e6ecff' : '#ffffff'} strokeWidth={14} strokeLinecap="round" strokeDasharray="60 22 18 22" strokeDashoffset={-t * 30} opacity={(night ? 0.6 : 0.9) * foam} />
      <path d={line(10)} fill="none" stroke={night ? '#30305a' : '#b07a3a'} strokeWidth={8} opacity={0.18} />
    </g>
  );
};

/* ---------- the wedding: white chairs with coral sashes, a carpet, a flower arch ---------- */
export const Chair: React.FC<{x: number; y: number; s: number; open?: number; tilt?: number; wet?: number}> = ({x, y, s, open = 1, tilt = 0, wet = 0}) =>
  open <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s} ${s * open})`} stroke={INK} strokeWidth={2.4 / Math.max(s, 0.3)} strokeLinejoin="round">
      <ellipse cx={4} cy={2} rx={30} ry={6} fill="#5a6a8a" opacity={0.25 * (1 - wet)} stroke="none" />
      <path d="M-24 0V-58M24 0V-58M-20 -60L-28 -128M20 -60L28 -128" fill="none" stroke="#e8ecf4" strokeWidth={6} />
      <path d="M-24 0V-58M24 0V-58M-20 -60L-28 -128M20 -60L28 -128" fill="none" strokeWidth={1.4} />
      <rect x={-31} y={-134} width={62} height={14} rx={6} fill="url(#pWood)" />
      {[-12, 0, 12].map((q) => (
        <rect key={q} x={q - 3} y={-120} width={6} height={56} rx={3} fill="#fbf6ee" />
      ))}
      <path d="M-30 -66H30L26 -54H-26Z" fill="url(#pWood)" />
      <path d="M-29 -108Q0 -96 29 -108V-96Q0 -84 -29 -96Z" fill={CORAL} />
      <path d="M-6 -102l-14 -10v20zM6 -102l14 -10v20z" fill="#ff9a8a" />
      <circle cx={0} cy={-102} r={6} fill="#ffd0c4" />
    </g>
  );
/** rows of chairs on a sand floor in perspective, with an aisle; show(row, col) = how open each one is (row 0 is the front) */
export const Rows: React.FC<{show: (r: number, c: number) => number; aisle: (y: number) => number; tilt?: (r: number, c: number) => number; sink?: (y: number) => number; rows?: number; per?: number; far?: number; near?: number}> = ({show, aisle, tilt, sink, rows = 5, per = 5, far = 790, near = 1050}) => (
  <g>
    {[...Array(rows)].map((_, rr) => {
      const r = rows - 1 - rr,
        q = r / (rows - 1),
        y = mix(near, far, Math.pow(q, 0.8)),
        s = mix(1.45, 0.62, q),
        ax = aisle(y);
      return [...Array(per * 2)].map((__, c) => {
        const side = c < per ? -1 : 1,
          k = c < per ? per - 1 - c : c - per,
          x = ax + side * (78 * s + k * 92 * s);
        if (x < -80 || x > 2000) return null;
        return <Chair key={r * 40 + c} x={x} y={y + (sink ? sink(y) : 0)} s={s} open={show(r, c)} tilt={tilt ? tilt(r, c) : 0} />;
      });
    })}
  </g>
);
/** a coral carpet from (x0,y0) in front to (x1,y1) far away; u = how far it has unrolled */
export const Carpet: React.FC<{x0: number; y0: number; x1: number; y1: number; w0: number; w1: number; u: number}> = ({x0, y0, x1, y1, w0, w1, u}) => {
  if (u <= 0) return null;
  const X = mix(x0, x1, u),
    Y = mix(y0, y1, u),
    W = mix(w0, w1, u);
  return (
    <g strokeLinejoin="round">
      <path d={`M${x0 - w0 / 2} ${y0}L${X - W / 2} ${Y}H${X + W / 2}L${x0 + w0 / 2} ${y0}Z`} fill="url(#pCarpet)" stroke="#9c2a2a" strokeWidth={3} />
      <path d={`M${x0 - w0 * 0.38} ${y0}L${X - W * 0.38} ${Y}M${x0 + w0 * 0.38} ${y0}L${X + W * 0.38} ${Y}`} stroke="#ffd36a" strokeWidth={5} opacity={0.9} />
      {[0.2, 0.45, 0.7].map((q) =>
        q < u ? <circle key={q} cx={mix(x0, x1, q)} cy={mix(y0, y1, q)} r={mix(w0, w1, q) * 0.08} fill="#ffe7c2" opacity={0.75} /> : null,
      )}
      {u < 1 && (
        <g transform={`translate(${X} ${Y})`}>
          <rect x={-W * 0.56} y={-W * 0.2} width={W * 1.12} height={W * 0.36} rx={W * 0.18} fill="#ef5a4a" stroke="#8c2222" strokeWidth={3} />
          <ellipse cx={W * 0.56} cy={-W * 0.02} rx={W * 0.07} ry={W * 0.17} fill="#ffb09a" stroke="#8c2222" strokeWidth={2} />
        </g>
      )}
    </g>
  );
};
export const Arch: React.FC<{t: number; x: number; y: number; s: number; sway?: number}> = ({t, x, y, s, sway = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <ellipse cy={4} rx={150} ry={14} fill="#5a6a8a" opacity={0.22} stroke="none" />
    <path d="M-120 0V-210Q-120 -300 0 -310Q120 -300 120 -210V0" fill="none" stroke="#fff6e6" strokeWidth={18} />
    <path d="M-120 0V-210Q-120 -300 0 -310Q120 -300 120 -210V0" fill="none" strokeWidth={2.5} />
    <path d={`M-112 -250Q${-60 + sn(t, 3) * 8} -150 -100 -20`} fill="none" stroke="#ffffff" strokeWidth={26} opacity={0.85} />
    <path d={`M112 -250Q${60 + sn(t, 3.4) * 8} -150 100 -20`} fill="none" stroke="#ffffff" strokeWidth={26} opacity={0.85} />
    {[...Array(13)].map((_, i) => {
      const g = Math.PI + (i / 12) * Math.PI,
        px = Math.cos(g) * 122,
        py = -215 + Math.sin(g) * 95;
      return <circle key={i} cx={px} cy={py} r={20 + 6 * rnd(i)} fill={['#ff7a8a', '#ffd23a', '#ffffff', '#ff9a5a'][i % 4]} />;
    })}
    {[-1, 1].map((d) => (
      <g key={d}>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={d * 120} cy={-40 - i * 55} r={15} fill={['#ffffff', '#ff7a8a', '#ffd23a'][i]} />
        ))}
      </g>
    ))}
  </g>
);

/* ---------- the five-tier cake, with a tiny bride and groom ---------- */
export const Cake: React.FC<{t: number; x: number; y: number; s?: number; a?: number; sail?: number; salute?: number; burnt?: number; salt?: number}> = ({t, x, y, s = 1, a = 0, sail = 0, salute = 0, burnt = 0, salt = 0}) => {
  const tiers = [150, 124, 100, 78, 58];
  let top = 0;
  const skin = mixc('#c98a5c', '#ff6a50', burnt);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round">
      <ellipse cx={0} cy={4} rx={190} ry={16} fill="#3a5a7a" opacity={0.22} stroke="none" />
      <path d="M-180 0H180L164 16H-164Z" fill="url(#pSteel)" />
      {tiers.map((w, i) => {
        const h = 56 - i * 3,
          y0 = top;
        top -= h;
        return (
          <g key={i}>
            <rect x={-w} y={y0 - h} width={w * 2} height={h} rx={10} fill="url(#pIcing)" />
            <path d={`M${-w} ${y0 - h + 12}${[...Array(8)].map((_, k) => `Q${-w + (k + 0.5) * (w / 4)} ${y0 - h + 30} ${-w + (k + 1) * (w / 4)} ${y0 - h + 12}`).join('')}`} fill="none" stroke="#f4c3cc" strokeWidth={5} />
            <rect x={-w} y={y0 - 12} width={w * 2} height={8} fill={CORAL} strokeWidth={2} />
            {[-0.6, 0, 0.6].map((q) => (
              <circle key={q} cx={q * w} cy={y0 - h * 0.45} r={8 - i} fill={i % 2 ? '#ff8fa3' : '#ffd23a'} strokeWidth={2} />
            ))}
          </g>
        );
      })}
      {salt > 0 &&
        [...Array(16)].map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 260} cy={-rnd(i * 3) * 250} r={3} fill="#ffffff" stroke="none" opacity={salt} />)}
      {/* the couple on top */}
      <g transform={`translate(0 ${top})`}>
        <g transform="translate(-20 0)">
          <path d="M-20 0L-8 -46H8L20 0Z" fill="#e03a4a" />
          <path d="M-8 -46Q0 -52 8 -46L10 -30H-10Z" fill="#f2b8c0" />
          <circle cy={-60} r={13} fill={skin} />
          <path d="M-13 -62Q-12 -78 0 -76Q14 -78 13 -60Q8 -70 -13 -62Z" fill="#1b1d30" />
          <path d="M-14 -66Q-20 -40 -24 -10" fill="none" stroke="#ff9aa8" strokeWidth={4} opacity={0.8} />
          <circle cx={-4} cy={-60} r={1.6} fill={INK} stroke="none" />
          <circle cx={5} cy={-60} r={1.6} fill={INK} stroke="none" />
        </g>
        <g transform="translate(20 0)">
          <path d="M-12 0V-46H12V0Z" fill="#fff1d4" />
          <path d="M-12 -46H12L10 -20H-10Z" fill="#f6dca8" />
          <circle cy={-60} r={13} fill={skin} />
          <path d="M-14 -64Q-10 -82 0 -80Q12 -82 14 -64Q4 -70 -14 -64Z" fill="#ff6f5e" />
          <circle cx={-4} cy={-60} r={1.6} fill={INK} stroke="none" />
          <circle cx={5} cy={-60} r={1.6} fill={INK} stroke="none" />
          <path d={`M10 -40Q${20 + 6 * salute} ${-50 - 14 * salute} ${8 + 4 * salute} ${-62 - 4 * salute}`} fill="none" stroke="#fff1d4" strokeWidth={6} />
        </g>
        {sail > 0 && (
          <g transform={`translate(0 -4) rotate(${sn(t, 2.2) * 4})`}>
            <path d={`M0 0V${-170 * sail}`} stroke="url(#pSteel)" strokeWidth={6} />
            <path d={`M0 0V${-170 * sail}`} stroke={INK} strokeWidth={1.5} />
            <path d={`M4 ${-165 * sail}Q${80 + sn(t, 1.4) * 10} ${-110 * sail} 4 ${-40 * sail}Z`} fill="#ffffff" strokeWidth={3} />
            <path d={`M0 ${-170 * sail}l26 8l-26 8z`} fill={CORAL} strokeWidth={2} />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---------- small props ---------- */
export const Tablet: React.FC<{t: number; x: number; y: number; s?: number; a?: number; chart?: number; flat?: number}> = ({t, x, y, s = 1, a = 0, chart = 0, flat = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * (1 - flat * 0.6)})`} strokeLinejoin="round">
    {flat > 0 && <ellipse cx={6} cy={64} rx={92} ry={14} fill="#5a6a8a" opacity={0.3 * flat} />}
    <rect x={-80} y={-60} width={160} height={120} rx={14} fill="#ffffff" stroke={INK} strokeWidth={4} />
    <rect x={-68} y={-48} width={136} height={96} rx={6} fill="#1d2b42" />
    {chart > 0 && (
      <g>
        <path d={`M-60 0${[...Array(24)].map((_, i) => `L${-60 + (i + 1) * 5} ${(-Math.cos(((i + 1) / 24) * Math.PI * 4 + t * 0.6) * 26).toFixed(1)}`).join('')}`} fill="none" stroke="#5ff0e0" strokeWidth={4} opacity={chart} strokeLinecap="round" />
        <circle cx={-60 + 5 * (Math.floor(t * 4) % 24)} cy={18} r={4} fill="#ffd23a" opacity={chart} />
      </g>
    )}
    <path d="M-62 -42L-20 -42" stroke="#ffffff" strokeWidth={5} opacity={0.2} />
  </g>
);
/** a round clock: h is the time in hours (7.5 = half past seven) */
export const Clock: React.FC<{x: number; y: number; r?: number; h: number; c?: string; extra?: [number, number]}> = ({x, y, r = 90, h, c = CORAL, extra}) => {
  const ha = (h % 12) * 30,
    ma = (h % 1) * 360;
  const arc = (a0: number, a1: number, R: number) => {
    const p = (a: number) => `${Math.sin((a * Math.PI) / 180) * R} ${-Math.cos((a * Math.PI) / 180) * R}`;
    return `M0 0L${p(a0)}A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}Z`;
  };
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round">
      <circle r={r * 1.12} fill="#3a5a7a" opacity={0.2} transform={`translate(${r * 0.08} ${r * 0.1})`} />
      <circle r={r * 1.1} fill={c} stroke={INK} strokeWidth={r * 0.05} />
      <circle r={r * 0.94} fill="#fffaf0" stroke={INK} strokeWidth={r * 0.03} />
      {extra && extra[1] > extra[0] && <path d={arc(extra[0] * 6, Math.min(extra[1], extra[0] + 59.9) * 6, r * 0.86)} fill="#ffd23a" opacity={0.8} />}
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-r * 0.03} y={-r * 0.88} width={r * 0.06} height={i % 3 ? r * 0.1 : r * 0.18} rx={r * 0.03} fill={INK} transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-r * 0.05} y={-r * 0.5} width={r * 0.1} height={r * 0.56} rx={r * 0.05} fill={INK} transform={`rotate(${ha + ma / 12})`} />
      <rect x={-r * 0.035} y={-r * 0.78} width={r * 0.07} height={r * 0.84} rx={r * 0.035} fill={CORAL} transform={`rotate(${ma})`} />
      <circle r={r * 0.08} fill={INK} />
      <ellipse cx={-r * 0.4} cy={-r * 0.55} rx={r * 0.25} ry={r * 0.1} fill="#fff" opacity={0.6} transform={`rotate(-35 ${-r * 0.4} ${-r * 0.55})`} />
    </g>
  );
};
/** a card with a time on it: kind 'high' shows a wave up, 'low' a wave down */
export const TimeCard: React.FC<{t: number; x: number; y: number; s?: number; time: string; sub: string; kind: 'high' | 'low'; p?: number; green?: number; a?: number}> = ({t, x, y, s = 1, time, sub, kind, p = 1, green = 0, a = 0}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3.3, x) * 1.2}) scale(${s * p})`} strokeLinejoin="round">
      <rect x={-170} y={-96} width={340} height={192} rx={26} fill="#3a5a7a" opacity={0.25} transform="translate(10 12)" />
      <rect x={-170} y={-96} width={340} height={192} rx={26} fill={mixc('#fffaf0', '#c9f7d2', green)} stroke={mixc(INK, '#1d8a4a', green)} strokeWidth={7} />
      <rect x={-170} y={-96} width={340} height={52} rx={26} fill={mixc(kind === 'high' ? '#2ec4c6' : '#ffb04a', '#2ea85a', green)} />
      <rect x={-170} y={-66} width={340} height={22} fill={mixc(kind === 'high' ? '#2ec4c6' : '#ffb04a', '#2ea85a', green)} />
      <Txt x={0} y={-56} s={32} c="#ffffff">
        {sub}
      </Txt>
      <Txt x={0} y={50} s={62} c={INK}>
        {time}
      </Txt>
    </g>
  );

/* ---------- sky bodies ---------- */
export const Moon: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood; lx?: number; ly?: number; face?: boolean; arms?: number; phase?: number}> = ({t, x, y, r, mood = 'calm', lx = 0, ly = 0, face = true, arms = 0, phase = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <Glow x={0} y={0} r={r * 2.1} c="#e8f0ff" o={0.55} />
    {arms > 0 &&
      [-1, 1].map((d) => (
        <path key={d} d={`M${d * r * 0.8} ${r * 0.3}Q${d * r * 1.35} ${r * (0.3 - 0.5 * arms)} ${d * r * 1.2} ${-r * 0.4 * arms}`} stroke="#c9d2ea" strokeWidth={r * 0.16} fill="none" strokeLinecap="round" />
      ))}
    <circle r={r} fill="url(#pMoon)" stroke="#5a6690" strokeWidth={r * 0.035} />
    {[[-0.4, -0.35, 0.2], [0.42, 0.3, 0.16], [-0.25, 0.48, 0.12], [0.5, -0.38, 0.1], [0.05, 0.62, 0.08]].map(([a, b, c], i) => (
      <circle key={i} cx={a * r} cy={b * r} r={c * r} fill="#c3cbe2" stroke="#a4aed0" strokeWidth={r * 0.02} />
    ))}
    {phase > 0 && <path d={`M0 ${-r}A${r} ${r} 0 0 0 0 ${r}A${r * (1 - 2 * Math.min(phase, 1)) || 0.01} ${r} 0 0 ${phase < 0.5 ? 1 : 0} 0 ${-r}Z`} fill="#3d4f86" opacity={0.55} />}
    <ellipse cx={-r * 0.38} cy={-r * 0.5} rx={r * 0.28} ry={r * 0.12} fill="#fff" opacity={0.6} transform={`rotate(-30 ${-r * 0.38} ${-r * 0.5})`} />
    {face && (
      <g transform={`translate(0 ${r * 0.08})`}>
        <Face t={t} r={r * 1.05} mood={mood} lx={lx} ly={ly} skin="#dfe5f4" ink="#2c3866" seed={2} gap={0.3} />
      </g>
    )}
  </g>
);
export const Sun: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood; lx?: number; shades?: boolean; arms?: number}> = ({t, x, y, r, mood = 'sly', lx = 0, shades = true, arms = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <Glow x={0} y={0} r={r * 2.6} c="#ffe27a" o={0.8} />
    <g transform={`rotate(${t * 8})`}>
      {[...Array(16)].map((_, i) => (
        <path key={i} d={`M${-r * 0.13} ${-r * 1.05}L0 ${-r * (1.42 + 0.08 * sn(t, 0.9, i * 0.2))}L${r * 0.13} ${-r * 1.05}Z`} fill={i % 2 ? '#ffb02e' : '#ffe066'} stroke="#c06a10" strokeWidth={r * 0.015} transform={`rotate(${i * 22.5})`} />
      ))}
    </g>
    {arms > 0 &&
      [-1, 1].map((d) => (
        <path key={d} d={`M${d * r * 0.85} ${r * 0.3}Q${d * r * 1.4} ${r * (0.3 - 0.5 * arms)} ${d * r * 1.25} ${-r * 0.4 * arms}`} stroke="#ffb02e" strokeWidth={r * 0.14} fill="none" strokeLinecap="round" />
      ))}
    <circle r={r} fill="url(#pSun)" stroke="#c06a10" strokeWidth={r * 0.03} />
    <ellipse cx={-r * 0.4} cy={-r * 0.5} rx={r * 0.3} ry={r * 0.12} fill="#fff" opacity={0.55} transform={`rotate(-30 ${-r * 0.4} ${-r * 0.5})`} />
    <g transform={`translate(0 ${r * 0.08})`}>
      <Face t={t} r={r * 1.05} mood={mood} lx={lx} skin="#ffd84a" ink="#7a3a08" seed={4} gap={0.3} />
    </g>
    {shades && (
      <g transform={`translate(0 ${-r * 0.02})`} stroke="#3a1a08" strokeWidth={r * 0.03}>
        <path d={`M${-r * 0.62} ${-r * 0.12}H${r * 0.62}`} strokeWidth={r * 0.05} />
        {[-1, 1].map((d) => (
          <path key={d} d={`M${d * r * 0.08} ${-r * 0.14}H${d * r * 0.56}Q${d * r * 0.56} ${r * 0.16} ${d * r * 0.32} ${r * 0.16}Q${d * r * 0.08} ${r * 0.16} ${d * r * 0.08} ${-r * 0.14}Z`} fill="#24304a" />
        ))}
        <path d={`M${-r * 0.46} ${-r * 0.08}l${r * 0.1} 0`} stroke="#fff" strokeWidth={r * 0.03} opacity={0.7} />
      </g>
    )}
  </g>
);

/* ---------- the Earth seen from above the North Pole, with its coat of water ---------- */
const LANDS: [number, number, number, number][] = [
  // angle (deg), distance (0..1 of R), size, seed
  [20, 0.58, 0.3, 1], [95, 0.55, 0.22, 2], [160, 0.64, 0.28, 3], [230, 0.52, 0.2, 4], [300, 0.62, 0.26, 5]
];
const blob = (cx: number, cy: number, r: number, seed: number) => {
  const n = 9;
  const p = [...Array(n)].map((_, i) => {
    const g = (i / n) * Math.PI * 2,
      k = r * (0.7 + 0.5 * rnd(seed * 13 + i));
    return [cx + Math.cos(g) * k, cy + Math.sin(g) * k * 0.85];
  });
  const m = (i: number) => {
    const [x, y] = p[i % n],
      [nx, ny] = p[(i + 1) % n];
    return `${((x + nx) / 2).toFixed(1)} ${((y + ny) / 2).toFixed(1)}`;
  };
  return `M${m(0)}` + [...Array(n)].map((_, i) => `Q${p[(i + 1) % n][0].toFixed(1)} ${p[(i + 1) % n][1].toFixed(1)} ${m(i + 1)}`).join('') + 'Z';
};
/** amount of water above the sea floor at angle g (deg), for bulges along `moon` (deg) of size m and along `sun` of size s */
export const tideAt = (g: number, moon: number, m: number, sun = 0, s = 0) => {
  const c = Math.cos(((g - moon) * Math.PI) / 180),
    d = Math.cos(((g - sun) * Math.PI) / 180);
  return m * (c * c - 0.5) + s * (d * d - 0.5);
};
export const Earth: React.FC<{t: number; x: number; y: number; R: number; spin: number; moon?: number; m?: number; sun?: number; s?: number; flag?: number | null; eyes?: number; eyeMood?: SeaMood; sunDir?: number; face?: Mood | null; look?: number; skirt?: number}> = ({
  t, x, y, R, spin, moon = 0, m = 0.28, sun = 0, s = 0, flag = null, eyes = 0, eyeMood = 'polite', sunDir = 180, face = null, look = 0,
}) => {
  const N = 90,
    edge = [...Array(N)].map((_, i) => {
      const g = (i / N) * 360,
        rr = R * (1.08 + tideAt(g, moon, m, sun, s));
      return `${(Math.cos((g * Math.PI) / 180) * rr).toFixed(1)} ${(Math.sin((g * Math.PI) / 180) * rr).toFixed(1)}`;
    });
  const tip = (g: number) => {
    const rr = R * (1.08 + tideAt(g, moon, m, sun, s));
    return [Math.cos((g * Math.PI) / 180) * rr, Math.sin((g * Math.PI) / 180) * rr];
  };
  const fa = flag === null ? 0 : flag + spin,
    [fx, fy] = [Math.cos((fa * Math.PI) / 180), Math.sin((fa * Math.PI) / 180)];
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <Glow x={0} y={0} r={R * 1.9} c="#bff4ff" o={0.5} />
      <path d={'M' + edge.join('L') + 'Z'} fill="#5fe6de" stroke="#ffffff" strokeWidth={R * 0.035} opacity={0.95} />
      <path d={'M' + edge.join('L') + 'Z'} fill="none" stroke={INK} strokeWidth={R * 0.012} opacity={0.6} />
      <clipPath id={`ec${Math.round(R)}`}>
        <circle r={R} />
      </clipPath>
      <circle r={R} fill="url(#pOcean)" stroke={INK} strokeWidth={R * 0.02} />
      <g clipPath={`url(#ec${Math.round(R)})`}>
        <g transform={`rotate(${spin})`}>
          {LANDS.map(([a, d, z, sd]) => (
            <path key={sd} d={blob(Math.cos((a * Math.PI) / 180) * d * R, Math.sin((a * Math.PI) / 180) * d * R, z * R, sd)} fill={sd === 6 ? '#f4fbff' : sd % 2 ? '#78d070' : '#9fd66a'} stroke={sd === 6 ? '#b8d4ee' : '#2f7a4a'} strokeWidth={R * 0.012} />
          ))}
          {[...Array(5)].map((_, i) => (
            <path key={i} d={`M${Math.cos(i * 1.3) * R * 0.7} ${Math.sin(i * 1.3) * R * 0.7}q${R * 0.1} ${-R * 0.06} ${R * 0.22} 0`} stroke="#ffffff" strokeWidth={R * 0.05} strokeLinecap="round" fill="none" opacity={0.7} transform={`rotate(${t * 3 + i * 20})`} />
          ))}
        </g>
        <circle r={R} fill="url(#pShade)" transform={`rotate(${sunDir})`} />
        <ellipse cx={-R * 0.35} cy={-R * 0.45} rx={R * 0.35} ry={R * 0.14} fill="#fff" opacity={0.35} transform={`rotate(-35 ${-R * 0.35} ${-R * 0.45})`} />
      </g>
      {face && (
        <g transform={`translate(0 ${R * 0.05})`}>
          <Face t={t} r={R * 0.8} mood={face} lx={look} skin="#4fb8e6" ink={INK} seed={6} gap={0.32} />
        </g>
      )}
      {eyes > 0 &&
        [moon, moon + 180].map((g, i) => {
          const [ex, ey] = tip(g);
          return <SeaFace key={i} t={t} x={ex * 0.9} y={ey * 0.9 + R * 0.02} s={R * 0.0045 * eyes} mood={i && eyeMood === 'polite' ? 'peek' : eyeMood} hump={0.0001} seed={i * 3} lx={Math.cos((g * Math.PI) / 180) * 0.6} body={false} />;
        })}
      {flag !== null && (
        <g transform={`translate(${fx * R * 0.99} ${fy * R * 0.99}) rotate(${fa + 90})`}>
          <path d={`M0 0V${-R * 0.34}`} stroke={INK} strokeWidth={R * 0.03} strokeLinecap="round" />
          <path d={`M0 ${-R * 0.34}L${R * 0.2} ${-R * 0.28 + sn(t, 0.6) * R * 0.02}L0 ${-R * 0.21}Z`} fill={CORAL} stroke={INK} strokeWidth={R * 0.012} />
          <circle r={R * 0.035} fill="#ffd23a" stroke={INK} strokeWidth={R * 0.01} />
        </g>
      )}
    </g>
  );
};

/* ---------- places ---------- */
/** the space painting, washed into a clear bright blue */
export const Space: React.FC<{t: number; v: View; d?: number; wash?: number}> = ({t, v, d = 0.25, wash = 0.62}) => (
  <g>
    <Place id="space" v={v} d={d} />
    <rect width={1920} height={1080} fill="#64b4ff" opacity={wash} style={{mixBlendMode: 'screen'}} />
    <rect width={1920} height={1080} fill="#ffd6f0" opacity={0.12} style={{mixBlendMode: 'screen'}} />
    <Layer v={v} d={d * 0.6}>
      {[...Array(26)].map((_, i) => {
        const x = rnd(i * 3.3) * 2400 - 240,
          y = rnd(i * 7.1) * 1300 - 110,
          k = 4 + 8 * Math.abs(sn(t, 1.6 + rnd(i) * 2, rnd(i * 5)));
        return <path key={i} d={`M${x} ${y - k * 2}L${x + k * 0.4} ${y - k * 0.4}L${x + k * 2} ${y}L${x + k * 0.4} ${y + k * 0.4}L${x} ${y + k * 2}L${x - k * 0.4} ${y + k * 0.4}L${x - k * 2} ${y}L${x - k * 0.4} ${y - k * 0.4}Z`} fill="#ffffff" opacity={0.85} />;
      })}
    </Layer>
  </g>
);
/** the shoreline of the beach painting (where the painted foam meets the sand), in painting pixels */
const SHORE: [number, number][] = [[-100, 600], [300, 592], [400, 575], [500, 605], [600, 712], [700, 728], [800, 744], [900, 765], [1100, 765], [1300, 805], [1500, 830], [1900, 845], [2100, 850]];
export const shore = (x: number) => {
  for (let i = 1; i < SHORE.length; i++) if (x < SHORE[i][0]) return mix(SHORE[i - 1][1], SHORE[i][1], (x - SHORE[i - 1][0]) / (SHORE[i][0] - SHORE[i - 1][0]));
  return 850;
};
/** sparkle on drawn water */
export const Sparkle: React.FC<{t: number; y0: number; y1: number; x0?: number; x1?: number; n?: number; o?: number}> = ({t, y0, y1, x0 = 0, x1 = 1920, n = 50, o = 0.6}) => <Shimmer t={t} y0={y0} y1={y1} x0={x0} x1={x1} n={n} c="#ffffff" o={o} />;

/** a sign that reads "not to scale" */
export const NotToScale: React.FC<{t: number; a: number; x?: number; y?: number}> = ({t, a, x = 1620, y = 1000}) => {
  const p = popIn(t, a);
  return p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-170} y={-30} width={340} height={60} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={4} opacity={0.95} />
      <Txt x={0} y={12} s={30} c={INK}>
        not to scale
      </Txt>
    </g>
  );
};
/** music notes that drift up from a point */
export const Notes: React.FC<{t: number; x: number; y: number; n?: number; c?: string; s?: number; o?: number}> = ({t, x, y, n = 3, c = '#ffffff', s = 1, o = 1}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.6 + i / n) % 1;
      return (
        <g key={i} transform={`translate(${x + q * 90 * s + sn(t, 1.2, i * 0.3) * 14} ${y - q * 160 * s}) scale(${s * (0.6 + 0.4 * Math.sin(q * Math.PI))})`} opacity={Math.sin(q * Math.PI)}>
          <ellipse cx={0} cy={0} rx={13} ry={10} fill={c} stroke={INK} strokeWidth={3} transform="rotate(-20)" />
          <path d="M11 -4V-44L28 -36" fill="none" stroke={INK} strokeWidth={4} />
        </g>
      );
    })}
  </g>
);
/** a strip of bunting with lights, hung between two points */
export const Bunting: React.FC<{t: number; a: [number, number]; b: [number, number]; sag?: number; n?: number; lights?: number}> = ({t, a, b, sag = 60, n = 12, lights = 0}) => {
  const pt = (q: number): [number, number] => [mix(a[0], b[0], q), mix(a[1], b[1], q) + Math.sin(q * Math.PI) * sag];
  return (
    <g>
      <path d={`M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag * 2} ${b[0]} ${b[1]}`} fill="none" stroke={INK} strokeWidth={3} />
      {[...Array(n)].map((_, i) => {
        const [x, y] = pt((i + 0.5) / n);
        return lights ? (
          <g key={i}>
            <Glow x={x} y={y + 8} r={34} c="#ffe08a" o={lights * (0.7 + 0.3 * sn(t, 1.3, i * 0.17))} />
            <circle cx={x} cy={y + 8} r={7} fill="#fff6c8" stroke={INK} strokeWidth={2} />
          </g>
        ) : (
          <path key={i} d={`M${x - 16} ${y}L${x + 16} ${y}L${x} ${y + 34 + sn(t, 1.7, i * 0.2) * 3}Z`} fill={[CORAL, '#ffd23a', '#ffffff', '#2ec4c6'][i % 4]} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        );
      })}
    </g>
  );
};
