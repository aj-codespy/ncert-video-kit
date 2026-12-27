// The cast, props and sets of "What Bounced Back From the Gold?". People and places are painted (pictures.json);
// the alpha particles, electrons and every piece of apparatus are drawn here, in the same warm ink and soft light.
import React from 'react';
import {Glow, Place, Spark, back, blink, cl, eo, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INK = '#4a2a17'; // the warm brown line of the paintings
export const CHALK = '#f6f4e8';
const marsden = {skin: '#f4b88c', brow: '#6b4126', lips: '#9a3f36', size: 1.05};
const ruth = {skin: '#f2b288', brow: '#a57a44', mouth: false, size: 1.12};
const PEOPLE = {
  marsden_stand: {face: [212, 158, 31], ...marsden},
  marsden_jump: {face: [318, 162, 27], ...marsden, tilt: -6},
  marsden_point: {face: [534, 152, 30], ...marsden, tilt: 4},
  marsden_peer: {face: [556, 150, 0], ...marsden, mouth: false},
  ruth_stand: {face: [350, 138, 38], ...ruth},
  ruth_shock: {face: [392, 150, 38], ...ruth},
  ruth_think: {face: [286, 118, 0], ...ruth},
  ruth_throw: {face: [662, 112, 0], ...ruth},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'marsden_stand');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/** a soft shadow on the floor under someone or something */
export const Shadow: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => (
  <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.09} fill="#6a4a6a" opacity={o} />
);

/** gradients used by everything drawn here: put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="pAlpha" cx=".34" cy=".28" r=".85">
      <stop offset="0" stopColor="#ffc2a6" />
      <stop offset=".45" stopColor="#ff7a5c" />
      <stop offset="1" stopColor="#c23d34" />
    </radialGradient>
    <radialGradient id="pElec" cx=".34" cy=".28" r=".85">
      <stop offset="0" stopColor="#dff6ff" />
      <stop offset=".45" stopColor="#58b8f2" />
      <stop offset="1" stopColor="#1f5fae" />
    </radialGradient>
    <radialGradient id="pGold" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#fff6c0" />
      <stop offset=".4" stopColor="#ffd24a" />
      <stop offset="1" stopColor="#c27a0e" />
    </radialGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".35" stopColor="#e8b448" />
      <stop offset=".75" stopColor="#b77a1c" />
      <stop offset="1" stopColor="#e7b85a" />
    </linearGradient>
    <linearGradient id="pBrassH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#b77a1c" />
      <stop offset=".3" stopColor="#ffe9a0" />
      <stop offset=".6" stopColor="#e0a838" />
      <stop offset="1" stopColor="#9c6414" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c9864a" />
      <stop offset="1" stopColor="#8a5128" />
    </linearGradient>
    <linearGradient id="pLeaf" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3a8" />
      <stop offset=".3" stopColor="#ffcf3a" />
      <stop offset=".55" stopColor="#fff0a0" />
      <stop offset=".8" stopColor="#f0b020" />
      <stop offset="1" stopColor="#ffe27a" />
    </linearGradient>
    <radialGradient id="pPud" cx=".38" cy=".3" r=".85">
      <stop offset="0" stopColor="#b8723e" />
      <stop offset=".6" stopColor="#7a3f1e" />
      <stop offset="1" stopColor="#4d240f" />
    </radialGradient>
    <radialGradient id="pAtom" cx=".38" cy=".32" r=".8">
      <stop offset="0" stopColor="#fff0e4" />
      <stop offset=".55" stopColor="#ffbfa6" />
      <stop offset="1" stopColor="#f08a86" />
    </radialGradient>
    <radialGradient id="pPlum" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#d79ad8" />
      <stop offset=".5" stopColor="#8a3d8f" />
      <stop offset="1" stopColor="#4a1650" />
    </radialGradient>
    <radialGradient id="pPepper" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#a1785a" />
      <stop offset=".5" stopColor="#5a3a26" />
      <stop offset="1" stopColor="#24140c" />
    </radialGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#c4d0d8" />
      <stop offset=".6" stopColor="#8e9fab" />
      <stop offset="1" stopColor="#dbe4ea" />
    </linearGradient>
    <linearGradient id="pScreen" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f4fff6" />
      <stop offset="1" stopColor="#b8e8cf" />
    </linearGradient>
    <linearGradient id="pPaper" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf4" />
      <stop offset="1" stopColor="#f3e6c8" />
    </linearGradient>
  </defs>
);

/* ---------- the two heroes of the small world ---------- */
export type AMood = 'cocky' | 'shock' | 'joy' | 'dizzy' | 'grit';
/** an alpha particle: round, coral, cocky, a plus on its belly. vx = how fast it goes to the right (negative: left), for the trail */
export const Alpha: React.FC<{t: number; x: number; y: number; r?: number; mood?: AMood; vx?: number; vy?: number; seed?: number; o?: number; lx?: number}> = ({
  t, x, y, r = 40, mood = 'cocky', vx = 0, vy = 0, seed = 0, o = 1, lx,
}) => {
  if (o <= 0 || r <= 0) return null;
  const sp = Math.hypot(vx, vy),
    dir = Math.atan2(vy, vx),
    look = lx ?? (sp > 1 ? cl(vx / sp, -1, 1) : 0.3),
    flip = vx < -1,
    sh = mood === 'shock',
    shut = blink(t, seed * 1.7 + 0.3),
    lean = cl(vx / 3000, -1, 1) * 12;
  return (
    <g opacity={o}>
      {sp > 60 && (
        <g transform={`translate(${x} ${y}) rotate(${(dir * 180) / Math.PI})`}>
          {[1, 2, 3].map((i) => (
            <circle key={i} cx={-i * r * 0.62 * cl(sp / 1500)} cy={0} r={r * (1 - i * 0.2)} fill="#ff8a6a" opacity={0.28 - i * 0.07} />
          ))}
          {[-0.5, 0, 0.5].map((q, i) => (
            <path key={i} d={`M${-r * 1.3} ${q * r}h${-r * (1.1 + rnd(i + seed) * 1.2) * cl(sp / 1200)}`} stroke="#fff" strokeWidth={r * 0.1} strokeLinecap="round" opacity={0.85} />
          ))}
        </g>
      )}
      <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${flip ? -1 : 1} 1)`}>
        <circle r={r} fill="url(#pAlpha)" stroke={INK} strokeWidth={r * 0.075} />
        <ellipse cx={-r * 0.38} cy={-r * 0.52} rx={r * 0.26} ry={r * 0.13} fill="#fff" opacity={0.75} transform={`rotate(-28 ${-r * 0.38} ${-r * 0.52})`} />
        <g transform={`translate(${r * 0.02} ${r * 0.5})`}>
          <path d={`M${-r * 0.2} 0H${r * 0.2}M0 ${-r * 0.2}V${r * 0.2}`} stroke="#fff" strokeWidth={r * 0.13} strokeLinecap="round" />
        </g>
        {[-1, 1].map((d) => {
          const ex = d * r * 0.3 + r * 0.06,
            ey = -r * 0.12;
          if (mood === 'joy' || shut > 0.6)
            return <path key={d} d={`M${ex - r * 0.13} ${ey + (mood === 'joy' ? r * 0.04 : 0)}q${r * 0.13} ${mood === 'joy' ? -r * 0.15 : r * 0.08} ${r * 0.26} 0`} stroke={INK} strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />;
          if (mood === 'dizzy')
            return <path key={d} d={`M${ex - r * 0.1} ${ey - r * 0.1}l${r * 0.2} ${r * 0.2}M${ex + r * 0.1} ${ey - r * 0.1}l${-r * 0.2} ${r * 0.2}`} stroke={INK} strokeWidth={r * 0.07} strokeLinecap="round" />;
          const er = r * (sh ? 0.17 : 0.14);
          return (
            <g key={d}>
              <ellipse cx={ex} cy={ey} rx={er} ry={er * 1.2} fill="#fff" stroke={INK} strokeWidth={r * 0.04} />
              <circle cx={ex + (flip ? -1 : 1) * look * er * 0.4} cy={ey + er * 0.1} r={er * 0.55} fill="#2a1430" />
              {mood === 'cocky' && <path d={`M${ex - er * 1.2} ${ey - er * 0.5}L${ex + er * 1.2} ${ey - er * (d > 0 ? 0.2 : 0.75)}V${ey - er * 1.6}H${ex - er * 1.2}Z`} fill="#ff8a6a" />}
              <path d={`M${ex - er} ${ey - er * (sh ? 1.9 : 1.5)}Q${ex} ${ey - er * (sh ? 2.4 : 1.9) - (mood === 'cocky' && d > 0 ? er * 0.5 : 0)} ${ex + er} ${ey - er * (sh ? 1.9 : 1.5)}`} stroke={INK} strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />
            </g>
          );
        })}
        {sh ? (
          <ellipse cx={r * 0.06} cy={r * 0.2} rx={r * 0.09} ry={r * 0.12} fill="#5a1420" />
        ) : mood === 'grit' ? (
          <path d={`M${-r * 0.16} ${r * 0.2}h${r * 0.42}`} stroke={INK} strokeWidth={r * 0.07} strokeLinecap="round" />
        ) : mood === 'joy' ? (
          <path d={`M${-r * 0.14} ${r * 0.14}Q${r * 0.08} ${r * 0.42} ${r * 0.3} ${r * 0.14}Z`} fill="#7c1f24" stroke={INK} strokeWidth={r * 0.04} />
        ) : (
          <path d={`M${-r * 0.1} ${r * 0.2}Q${r * 0.12} ${r * 0.32} ${r * 0.32} ${r * 0.1}`} stroke={INK} strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};

/** an electron: small, blue, quick, a minus on its belly */
export const Electron: React.FC<{t: number; x: number; y: number; r?: number; mood?: 'calm' | 'push' | 'joy' | 'shock' | 'dizzy'; seed?: number; o?: number; lx?: number; flip?: boolean}> = ({
  t, x, y, r = 22, mood = 'calm', seed = 0, o = 1, lx = 0, flip,
}) => {
  if (o <= 0 || r <= 0) return null;
  const shut = blink(t, seed * 2.3 + 1.1);
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <circle r={r} fill="url(#pElec)" stroke="#173a6e" strokeWidth={r * 0.09} />
      <ellipse cx={-r * 0.36} cy={-r * 0.5} rx={r * 0.24} ry={r * 0.12} fill="#fff" opacity={0.8} transform={`rotate(-28 ${-r * 0.36} ${-r * 0.5})`} />
      <path d={`M${-r * 0.2} ${r * 0.52}H${r * 0.2}`} stroke="#fff" strokeWidth={r * 0.15} strokeLinecap="round" />
      {[-1, 1].map((d) =>
        mood === 'joy' || shut > 0.6 ? (
          <path key={d} d={`M${d * r * 0.3 - r * 0.12} ${-r * 0.08}q${r * 0.12} ${-r * 0.14} ${r * 0.24} 0`} stroke="#10284e" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
        ) : mood === 'dizzy' ? (
          <path key={d} d={`M${d * r * 0.3 - r * 0.1} ${-r * 0.18}l${r * 0.2} ${r * 0.2}M${d * r * 0.3 + r * 0.1} ${-r * 0.18}l${-r * 0.2} ${r * 0.2}`} stroke="#10284e" strokeWidth={r * 0.09} strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d * r * 0.3} cy={-r * 0.1} rx={r * (mood === 'shock' ? 0.18 : 0.14)} ry={r * (mood === 'shock' ? 0.22 : 0.17)} fill="#fff" stroke="#10284e" strokeWidth={r * 0.05} />
            <circle cx={d * r * 0.3 + lx * r * 0.06} cy={-r * 0.08} r={r * 0.08} fill="#10284e" />
            {mood === 'push' && <path d={`M${d * r * 0.3 - r * 0.18} ${-r * 0.42 + (d > 0 ? -r * 0.08 : r * 0.08) * -1}L${d * r * 0.3 + r * 0.18} ${-r * 0.42 + (d > 0 ? r * 0.08 : -r * 0.08) * -1}`} stroke="#10284e" strokeWidth={r * 0.1} strokeLinecap="round" />}
          </g>
        ),
      )}
      {mood === 'push' ? (
        <path d={`M${-r * 0.16} ${r * 0.24}h${r * 0.32}`} stroke="#10284e" strokeWidth={r * 0.09} strokeLinecap="round" />
      ) : mood === 'shock' ? (
        <ellipse cy={r * 0.25} rx={r * 0.08} ry={r * 0.1} fill="#10284e" />
      ) : (
        <path d={`M${-r * 0.14} ${r * 0.18}Q0 ${r * 0.32} ${r * 0.14} ${r * 0.18}`} stroke="#10284e" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

/** a plus that glows: a positive charge drawn on its own */
export const Plus: React.FC<{x: number; y: number; s: number; o?: number; c?: string}> = ({x, y, s, o = 1, c = '#e8473c'}) =>
  o <= 0 ? null : (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <path d={`M${-s} 0H${s}M0 ${-s}V${s}`} stroke="#fff" strokeWidth={s * 0.9} strokeLinecap="round" />
      <path d={`M${-s} 0H${s}M0 ${-s}V${s}`} stroke={c} strokeWidth={s * 0.5} strokeLinecap="round" />
    </g>
  );

/* ---------- the apparatus on the bench ---------- */
/** the brass box that fires alpha particles. x, y = the point on the bench under its middle; the muzzle is at muzzle(x, y, s) */
export const muzzle = (x: number, y: number, s = 1): P => [x + 196 * s, y - 112 * s];
export const Gun: React.FC<{t: number; x: number; y: number; s?: number; fire?: number; kick?: number}> = ({t, x, y, s = 1, fire = 0, kick = 0}) => (
  <g transform={`translate(${x - kick * 8 * s} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={10} cy={4} rx={200} ry={20} fill="#6a4a3a" opacity={0.25} stroke="none" />
    <rect x={-170} y={-24} width={340} height={26} rx={8} fill="url(#pWood)" />
    {[-130, 130].map((fx) => (
      <rect key={fx} x={fx - 18} y={-40} width={36} height={18} rx={4} fill="url(#pBrass)" />
    ))}
    <rect x={-150} y={-190} width={300} height={152} rx={22} fill="url(#pBrass)" />
    <rect x={-150} y={-190} width={300} height={34} rx={16} fill="#ffe9a6" opacity={0.6} stroke="none" />
    <rect x={150} y={-136} width={46} height={48} rx={8} fill="url(#pBrassH)" />
    <rect x={186} y={-142} width={16} height={60} rx={6} fill="url(#pBrass)" />
    {[-130, -60, 60, 130].map((rx) => (
      <circle key={rx} cx={rx} cy={-170} r={6} fill="#fff2c0" strokeWidth={3} />
    ))}
    <circle cx={-70} cy={-108} r={42} fill="#fff8e6" />
    <path d={`M-70 -108L${-70 + Math.cos(-2.2 + fire * 1.6 + sn(t, 0.7) * 0.05) * 32} ${-108 + Math.sin(-2.2 + fire * 1.6 + sn(t, 0.7) * 0.05) * 32}`} stroke="#c23d34" strokeWidth={5} strokeLinecap="round" />
    <circle cx={-70} cy={-108} r={6} fill={INK} />
    <rect x={10} y={-138} width={110} height={62} rx={10} fill="#3c5a78" />
    <path d="M84 -120C70 -132 44 -126 44 -106C44 -86 70 -84 84 -102L94 -88M84 -102L92 -126" stroke="#ffe9a6" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {fire > 0 && (
      <g stroke="none">
        <Glow x={200} y={-112} r={80 + 20 * fire} c="#ffb08a" o={fire} />
      </g>
    )}
  </g>
);

/** the gold leaf in its brass frame, turned a little towards us. x, y = foot on the bench; the leaf centre is at leaf(x, y, s) */
export const leaf = (x: number, y: number, s = 1): P => [x, y - 230 * s];
export const Foil: React.FC<{t: number; x: number; y: number; s?: number; see?: number; glint?: number}> = ({t, x, y, s = 1, see = 0, glint = 0}) => {
  const w = 22 + 4 * sn(t, 1.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <ellipse cx={0} cy={4} rx={90} ry={14} fill="#6a4a3a" opacity={0.25} stroke="none" />
      <ellipse cx={0} cy={-6} rx={70} ry={16} fill="url(#pBrass)" />
      <rect x={-9} y={-120} width={18} height={112} fill="url(#pBrassH)" />
      <path d="M-62 -346L62 -312L62 -126L-62 -150ZM-48 -330L48 -298L48 -142L-48 -162Z" fill="url(#pBrass)" fillRule="evenodd" />
      <path
        d={`M-48 -330Q${-48 + w * 0.2} -240 -48 -162L48 -142Q${48 - w * 0.2} -230 48 -298Z`}
        fill="url(#pLeaf)"
        stroke="#b87a12"
        strokeWidth={2}
        opacity={1 - see * 0.85}
      />
      <path d={`M-30 -300L${-10 + sn(t, 2.2) * 8} -180`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={(0.5 + 0.4 * glint) * (1 - see * 0.8)} />
      {glint > 0 && (
        <g stroke="none">
          <Spark x={-20} y={-280} r={50 * glint} c="#fffbe0" />
        </g>
      )}
    </g>
  );
};

/** the small round screen that sparkles where a particle lands. x, y = foot; face centre at scr(x, y, s) */
export const scr = (x: number, y: number, s = 1): P => [x, y - 220 * s];
export const Screen: React.FC<{t: number; x: number; y: number; s?: number; flash?: number[]; flip?: boolean}> = ({t, x, y, s = 1, flash = [], flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={80} ry={13} fill="#6a4a3a" opacity={0.25} stroke="none" />
    <ellipse cx={0} cy={-6} rx={60} ry={14} fill="url(#pBrass)" />
    <rect x={-8} y={-140} width={16} height={134} fill="url(#pBrassH)" />
    <ellipse cx={0} cy={-220} rx={62} ry={90} fill="url(#pBrass)" />
    <ellipse cx={0} cy={-220} rx={46} ry={72} fill="url(#pScreen)" strokeWidth={3} />
    {flash.map((f, i) =>
      f <= 0 ? null : (
        <g key={i} stroke="none">
          <Glow x={(rnd(i * 3.1) - 0.5) * 50} y={-220 + (rnd(i * 7.7) - 0.5) * 100} r={40 * f} c="#9dffc8" o={f} />
          <Spark x={(rnd(i * 3.1) - 0.5) * 50} y={-220 + (rnd(i * 7.7) - 0.5) * 100} r={22 * f} c="#fff" />
        </g>
      ),
    )}
  </g>
);

/** a brass microscope looking down-left at a point; x, y = foot. Its eyepiece is at eyepiece(x, y, s) (flip mirrors it) */
export const eyepiece = (x: number, y: number, s = 1, flip = false): P => [x - (flip ? -1 : 1) * 28 * s, y - 360 * s];
export const Microscope: React.FC<{x: number; y: number; s?: number; flip?: boolean; glow?: number}> = ({x, y, s = 1, flip, glow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={110} ry={16} fill="#6a4a3a" opacity={0.25} stroke="none" />
    <path d="M-90 0Q-96 -34 -50 -40H60Q96 -34 90 0Z" fill="#3c5a78" />
    <path d="M-70 -14H70" stroke="#6d8fb0" strokeWidth={4} />
    <rect x={-18} y={-120} width={36} height={82} rx={6} fill="url(#pBrassH)" />
    <rect x={-80} y={-132} width={120} height={16} rx={5} fill="url(#pBrass)" />
    <path d="M10 -120Q90 -150 84 -250Q80 -300 40 -320L22 -300Q56 -280 58 -240Q60 -170 -6 -140Z" fill="url(#pBrassH)" />
    <g transform="rotate(-24 20 -250)">
      <rect x={2} y={-330} width={38} height={190} rx={8} fill="url(#pBrassH)" />
      <rect x={6} y={-150} width={30} height={46} rx={6} fill="#2e4560" />
      <rect x={-4} y={-366} width={50} height={44} rx={8} fill="#2e4560" />
      <ellipse cx={21} cy={-366} rx={25} ry={8} fill="#9fd4f5" />
      <rect x={8} y={-310} width={8} height={150} rx={4} fill="#fff4c4" opacity={0.55} stroke="none" />
    </g>
    <circle cx={60} cy={-196} r={22} fill="url(#pBrass)" />
    <circle cx={60} cy={-196} r={8} fill={INK} />
    {glow > 0 && (
      <g stroke="none">
        <Glow x={-28} y={-360} r={60 * glow} c="#b8ffd8" o={glow} />
      </g>
    )}
  </g>
);

/** Thomson's pudding: atom = 0 is a pudding on a plate, 1 is a soft ball of positive charge with electrons in it.
 *  pack = 0..1 sweeps every plus into one point in the middle and empties the ball (clue two). */
const PLUMS: [number, number][] = [[-0.5, -0.3], [0.35, -0.5], [0.55, 0.15], [-0.15, 0.35], [-0.3, 0.04], [-0.6, 0.25], [0.3, 0.55], [-0.25, -0.62]];
export const Pudding: React.FC<{t: number; x: number; y: number; r: number; atom?: number; pack?: number; wob?: number; steam?: number; plate?: number; hole?: number; mood?: 'calm' | 'shock' | 'joy'; elec?: number}> = ({
  t, x, y, r, atom = 0, pack = 0, wob = 0, steam = 1, plate = 1, hole = -1, mood = 'calm', elec,
}) => {
  const E = elec ?? atom;
  const sx = 1 + wob * 0.06 * Math.sin(t * 19),
    sy = 1 - wob * 0.06 * Math.sin(t * 19),
    cy = -r * mix(0.75, 1.02, atom);
  const empty = pack;
  return (
    <g transform={`translate(${x} ${y})`}>
      {plate > 0 && (
        <g opacity={plate * (1 - atom * 0.6)}>
          <ellipse cx={0} cy={6} rx={r * 1.45} ry={r * 0.3} fill="#6a4a6a" opacity={0.22} />
          <ellipse cx={0} cy={0} rx={r * 1.35} ry={r * 0.26} fill="#fffdf6" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={-2} rx={r * 1.1} ry={r * 0.19} fill="none" stroke="#5a9ad0" strokeWidth={5} />
        </g>
      )}
      <g transform={`translate(0 ${cy}) scale(${sx} ${sy})`}>
        {/* the pudding */}
        {atom < 1 && (
          <g opacity={1 - atom}>
            <path d={`M${-r} ${r * 0.72}C${-r * 1.05} ${-r * 0.4} ${-r * 0.55} ${-r * 0.95} 0 ${-r * 0.95}C${r * 0.55} ${-r * 0.95} ${r * 1.05} ${-r * 0.4} ${r} ${r * 0.72}Z`} fill="url(#pPud)" stroke={INK} strokeWidth={5} />
            {[...Array(14)].map((_, i) => (
              <circle key={i} cx={(rnd(i) - 0.5) * r * 1.5} cy={(rnd(i * 3) - 0.3) * r * 0.9} r={r * 0.035} fill="#f3d39a" opacity={0.7} />
            ))}
            <path d={`M${-r * 0.78} ${-r * 0.35}C${-r * 0.5} ${-r * 0.98} ${r * 0.5} ${-r * 0.98} ${r * 0.78} ${-r * 0.35}Q${r * 0.7} ${-r * 0.05} ${r * 0.6} ${-r * 0.3}Q${r * 0.5} ${r * 0.05} ${r * 0.32} ${-r * 0.28}Q${r * 0.15} ${-r * 0.02} 0 ${-r * 0.3}Q${-r * 0.2} ${r * 0.1} ${-r * 0.35} ${-r * 0.26}Q${-r * 0.55} ${-r * 0.05} ${-r * 0.78} ${-r * 0.35}Z`} fill="#fff4cc" stroke={INK} strokeWidth={4} />
            <g transform={`translate(${r * 0.05} ${-r * 0.92})`}>
              <path d={`M0 0Q${-r * 0.25} ${-r * 0.2} ${-r * 0.32} ${-r * 0.05}Q${-r * 0.15} ${r * 0.02} 0 0Q${r * 0.25} ${-r * 0.22} ${r * 0.34} ${-r * 0.06}Q${r * 0.15} ${r * 0.03} 0 0Z`} fill="#3f9a4a" stroke={INK} strokeWidth={3} />
              <circle cx={-r * 0.04} cy={-r * 0.04} r={r * 0.06} fill="#e23a3a" stroke={INK} strokeWidth={2} />
              <circle cx={r * 0.06} cy={-r * 0.02} r={r * 0.06} fill="#e23a3a" stroke={INK} strokeWidth={2} />
            </g>
          </g>
        )}
        {/* Thomson's atom */}
        {atom > 0 && (
          <g opacity={atom}>
            <circle r={r} fill="url(#pAtom)" opacity={1 - empty * 0.85} />
            <circle r={r} fill="none" stroke={INK} strokeWidth={5} strokeDasharray={empty > 0.5 ? '18 16' : undefined} opacity={1 - empty * 0.4} />
            <ellipse cx={-r * 0.38} cy={-r * 0.5} rx={r * 0.25} ry={r * 0.12} fill="#fff" opacity={0.6 * (1 - empty)} transform={`rotate(-30 ${-r * 0.38} ${-r * 0.5})`} />
            {[...Array(16)].map((_, i) => {
              const a0 = rnd(i * 2.1) * Math.PI * 2,
                d0 = Math.sqrt(rnd(i * 5.3)) * 0.78,
                k = pr(pack, i * 0.02, 0.6 + i * 0.02, eo),
                px = Math.cos(a0 + k * 2.5) * d0 * r * (1 - k),
                py = Math.sin(a0 + k * 2.5) * d0 * r * (1 - k);
              return <Plus key={i} x={px} y={py} s={r * 0.07 * (1 - k * 0.6)} o={1 - pr(pack, 0.7, 0.95)} />;
            })}
            {pack > 0.6 && (
              <g>
                <Glow x={0} y={0} r={r * 0.4 * pr(pack, 0.6, 1)} c="#ffd27a" />
                <circle r={r * 0.06 * pr(pack, 0.6, 1, back)} fill="url(#pGold)" stroke={INK} strokeWidth={3} />
                <Plus x={0} y={0} s={r * 0.03 * pr(pack, 0.75, 1, back)} />
              </g>
            )}
          </g>
        )}
        {/* plums that are electrons */}
        {PLUMS.map(([px, py], i) => {
          if (i === hole) return null;
          const jig = sn(t, 1.3 + i * 0.1, i * 0.3) * r * 0.012;
          const X = px * r * mix(0.85, 0.92, atom) + jig,
            Y = py * r * mix(0.6, 0.92, atom) + (1 - atom) * r * 0.1;
          return (
            <g key={i}>
              {E < 1 && (
                <g opacity={1 - E}>
                  <ellipse cx={X} cy={Y} rx={r * 0.1} ry={r * 0.085} fill="url(#pPlum)" stroke={INK} strokeWidth={3} />
                  <path d={`M${X - r * 0.04} ${Y + r * 0.02}h${r * 0.08}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
                </g>
              )}
              {E > 0 && <Electron t={t} x={X} y={Y} r={r * mix(0.1, 0.12, E) * E} seed={i} mood={mood === 'shock' ? 'shock' : mood === 'joy' ? 'joy' : 'calm'} o={E} lx={sn(t, 3, i * 0.2)} />}
            </g>
          );
        })}
      </g>
      {steam > 0 && atom < 0.5 &&
        [0, 1, 2].map((i) => {
          const q = (t * 0.45 + i / 3) % 1;
          return (
            <path
              key={i}
              d={`M${(i - 1) * r * 0.4} ${cy - r * 1.05 - q * r * 0.9}q${r * 0.12} ${-r * 0.15} 0 ${-r * 0.3}t0 ${-r * 0.3}`}
              stroke="#fff"
              strokeWidth={r * 0.06}
              fill="none"
              strokeLinecap="round"
              opacity={steam * Math.sin(q * Math.PI) * 0.8 * (1 - atom * 2)}
            />
          );
        })}
    </g>
  );
};

/** a small brass cannon on a wooden carriage; x, y = between the wheels on the floor. Muzzle at cannonMouth */
export const cannonMouth = (x: number, y: number, s = 1): P => [x + 250 * s, y - 175 * s];
export const Cannon: React.FC<{t: number; x: number; y: number; s?: number; kick?: number}> = ({t, x, y, s = 1, kick = 0}) => (
  <g transform={`translate(${x - kick * 40 * s} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={0} cy={6} rx={240} ry={26} fill="#6a4a6a" opacity={0.25} stroke="none" />
    <path d="M-170 -40L120 -60L140 -10L-150 -10Z" fill="url(#pWood)" />
    <g transform={`rotate(${-10 - kick * 6} -60 -110)`}>
      <path d="M-200 -150Q-230 -110 -200 -70L210 -88Q226 -110 210 -132Z" fill="url(#pBrass)" />
      <rect x={196} y={-142} width={40} height={64} rx={10} fill="url(#pBrass)" />
      <rect x={-120} y={-152} width={22} height={86} rx={6} fill="url(#pBrassH)" />
      <rect x={60} y={-140} width={20} height={64} rx={6} fill="url(#pBrassH)" />
      <circle cx={-222} cy={-110} r={18} fill="url(#pBrass)" />
    </g>
    {[-80, 70].map((wx) => (
      <g key={wx} transform={`translate(${wx} -55) rotate(${-kick * 40})`}>
        <circle r={58} fill="url(#pWood)" />
        {[0, 45, 90, 135].map((a) => (
          <rect key={a} x={-5} y={-50} width={10} height={100} fill="#6b3a1a" stroke="none" transform={`rotate(${a})`} />
        ))}
        <circle r={58} fill="none" stroke="#3a2010" strokeWidth={10} />
        <circle r={14} fill="url(#pBrass)" />
      </g>
    ))}
  </g>
);

/** a cannon shell, nose to the right (turn it with a) */
export const Shell: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-60 -24H20Q64 -24 80 0Q64 24 20 24H-60Z" fill="url(#pSteel)" />
    <rect x={-66} y={-26} width={22} height={52} rx={4} fill="url(#pBrass)" />
    <path d="M10 -24V24" stroke={INK} strokeWidth={4} />
  </g>
);

/** a sheet of tissue paper hanging from a little wooden gallows; x, y = foot; hit = 0..1 how hard it is struck */
export const Tissue: React.FC<{t: number; x: number; y: number; s?: number; hit?: number}> = ({t, x, y, s = 1, hit = 0}) => {
  const f = sn(t, 2.4) * 10 + hit * 40 * Math.sin(t * 25) * Math.exp(-hit * 0.5);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <ellipse cx={0} cy={4} rx={110} ry={14} fill="#6a4a6a" opacity={0.22} stroke="none" />
      <rect x={-100} y={-14} width={200} height={18} rx={6} fill="url(#pWood)" />
      <rect x={-90} y={-430} width={16} height={420} fill="url(#pWood)" />
      <rect x={-96} y={-440} width={190} height={16} rx={6} fill="url(#pWood)" />
      <path d={`M50 -426V-380`} stroke="#8a6a4a" strokeWidth={3} />
      <path d={`M-10 -380L110 -380Q${120 + f} -260 ${110 + f * 1.4} -140L${-10 + f * 1.4} -140Q${-20 + f} -260 -10 -380Z`} fill="#fffafd" opacity={0.92} strokeWidth={3} />
      <path d={`M10 -350Q${20 + f * 0.6} -260 ${16 + f} -170`} stroke="#e8d8e8" strokeWidth={4} fill="none" />
    </g>
  );
};

/** the peppercorn that is the nucleus, with a smug little face */
export const Pepper: React.FC<{t: number; x: number; y: number; r: number; glow?: number; face?: boolean; mood?: 'smug' | 'shock'}> = ({t, x, y, r, glow = 1, face = true, mood = 'smug'}) => (
  <g transform={`translate(${x} ${y})`}>
    {glow > 0 && <Glow x={0} y={0} r={r * 4} c="#ffd56a" o={glow * (0.85 + 0.15 * sn(t, 1.1))} />}
    <circle r={r} fill="url(#pPepper)" stroke="#1e100a" strokeWidth={r * 0.08} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${-r * 0.7 + i * r * 0.35} ${-r * 0.6}q${r * 0.2} ${r * 0.6} 0 ${r * 1.2}`} stroke="#2a160c" strokeWidth={r * 0.06} fill="none" opacity={0.5} />
    ))}
    <ellipse cx={-r * 0.35} cy={-r * 0.45} rx={r * 0.25} ry={r * 0.12} fill="#fff" opacity={0.55} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.45})`} />
    {face && (
      <g>
        {[-1, 1].map((d) =>
          blink(t, 2.2) > 0.6 ? (
            <path key={d} d={`M${d * r * 0.3 - r * 0.12} ${-r * 0.05}h${r * 0.24}`} stroke="#fff" strokeWidth={r * 0.08} strokeLinecap="round" />
          ) : (
            <g key={d}>
              <ellipse cx={d * r * 0.3} cy={-r * 0.05} rx={r * 0.14} ry={r * (mood === 'shock' ? 0.2 : 0.11)} fill="#fff" />
              <circle cx={d * r * 0.3 + r * 0.03} cy={-r * 0.03} r={r * 0.07} fill="#1e100a" />
            </g>
          ),
        )}
        {mood === 'shock' ? (
          <ellipse cy={r * 0.35} rx={r * 0.08} ry={r * 0.1} fill="#fff" />
        ) : (
          <path d={`M${-r * 0.2} ${r * 0.28}Q${r * 0.05} ${r * 0.45} ${r * 0.28} ${r * 0.22}`} stroke="#fff" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />
        )}
      </g>
    )}
  </g>
);

/** a silver teaspoon with a sugar cube; x, y = middle of the cube */
export const Spoon: React.FC<{t: number; x: number; y: number; s?: number; cube?: number}> = ({t, x, y, s = 1, cube = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#4a5a68" strokeWidth={4} strokeLinejoin="round">
    <path d="M60 30L420 120Q440 130 430 140L56 60Z" fill="url(#pSteel)" />
    <ellipse cx={0} cy={40} rx={110} ry={46} fill="url(#pSteel)" />
    <ellipse cx={-6} cy={34} rx={86} ry={30} fill="#eef4f8" stroke="none" />
    {cube > 0 && (
      <g transform={`scale(${cube})`} stroke="#c9b8a8">
        <path d="M-46 -40L0 -62L50 -42L50 20L4 42L-46 20Z" fill="#fff" />
        <path d="M-46 -40L4 -18L50 -42M4 -18V42" fill="none" />
        <path d="M4 -18L50 -42V20L4 42Z" fill="#eadfd6" />
        {[...Array(10)].map((_, i) => (
          <circle key={i} cx={-36 + rnd(i) * 80} cy={-40 + rnd(i * 3) * 70} r={2.4} fill="#d9cfc4" stroke="none" />
        ))}
        <g stroke="none">
          <Spark x={-20} y={-30} r={22 + 6 * sn(t, 1.2)} c="#fff" />
        </g>
      </g>
    )}
  </g>
);

/** a checked deerstalker hat, for the detective. x, y = the middle of the brim at the front */
export const Deerstalker: React.FC<{x: number; y: number; s?: number; a?: number; flip?: boolean}> = ({x, y, s = 1, a = 0, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <defs>
      <pattern id="check" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="#b98a52" />
        <rect width="8" height="16" fill="#9b6c3c" opacity=".6" />
        <rect width="16" height="8" fill="#9b6c3c" opacity=".5" />
      </pattern>
    </defs>
    <path d="M-110 6Q-130 18 -150 10Q-130 -6 -100 -10Z" fill="url(#check)" />
    <path d="M110 6Q130 18 150 10Q130 -6 100 -10Z" fill="url(#check)" />
    <path d="M-100 4Q-100 -96 0 -100Q100 -96 100 4Q0 22 -100 4Z" fill="url(#check)" />
    <path d="M-60 -6Q-70 40 -40 60L-24 54Q-40 30 -36 -2Z" fill="url(#check)" />
    <path d="M60 -6Q70 40 40 60L24 54Q40 30 36 -2Z" fill="url(#check)" />
    <path d="M0 -100V-2" stroke="#7a4a22" strokeWidth={3} />
    <circle cx={0} cy={-102} r={8} fill="#9b6c3c" />
  </g>
);

/** a brass magnifying glass; x, y = middle of the lens */
export const Lens: React.FC<{x: number; y: number; r: number; a?: number; children?: any; id: string}> = ({x, y, r, a = 40, children, id}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${a})`}>
      <rect x={r * 0.95} y={-r * 0.12} width={r * 1.2} height={r * 0.24} rx={r * 0.1} fill="#7a3a1e" stroke={INK} strokeWidth={5} />
    </g>
    <clipPath id={id}>
      <circle r={r} />
    </clipPath>
    <circle r={r} fill="#eaf8ff" opacity={0.55} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <ellipse cx={-r * 0.4} cy={-r * 0.45} rx={r * 0.3} ry={r * 0.12} fill="#fff" opacity={0.6} transform={`rotate(-35 ${-r * 0.4} ${-r * 0.45})`} />
    <circle r={r} fill="none" stroke="url(#pBrass)" strokeWidth={r * 0.13} />
    <circle r={r * 1.065} fill="none" stroke={INK} strokeWidth={4} />
    <circle r={r * 0.935} fill="none" stroke={INK} strokeWidth={3} />
  </g>
);

/** an index card pinned up: "CLUE 1" */
export const Card: React.FC<{t: number; x: number; y: number; s?: number; a?: number; n: number; p?: number}> = ({t, x, y, s = 1, a = -4, n, p = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3.3) * 0.8}) scale(${s * p})`} stroke={INK} strokeWidth={4}>
      <rect x={-150} y={-90} width={300} height={180} rx={8} fill="#6a4a6a" opacity={0.2} stroke="none" transform="translate(8 10)" />
      <rect x={-150} y={-90} width={300} height={180} rx={8} fill="url(#pPaper)" />
      <path d="M-120 -40H120" stroke="#e8705a" strokeWidth={3} />
      {[0, 30, 60].map((q) => (
        <path key={q} d={`M-120 ${q - 6}H120`} stroke="#9ac0e0" strokeWidth={2} />
      ))}
      <text y={52} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={74} fill="#c23d34" stroke="none">
        {`CLUE ${n}`}
      </text>
      <circle cx={0} cy={-78} r={16} fill="#e8473c" />
      <circle cx={-5} cy={-83} r={5} fill="#fff" stroke="none" opacity={0.8} />
    </g>
  );

/** the job sheet on a clipboard */
export const JobSheet: React.FC<{t: number; x: number; y: number; s?: number; a?: number; tick?: number; cross?: number}> = ({t, x, y, s = 1, a = 0, tick = 0, cross = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.1) * 0.6}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-170} y={-220} width={340} height={440} rx={18} fill="url(#pWood)" />
    <rect x={-140} y={-190} width={280} height={390} rx={6} fill="url(#pPaper)" strokeWidth={3} />
    <rect x={-60} y={-236} width={120} height={44} rx={10} fill="url(#pBrass)" />
    <text x={0} y={-120} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#3c5a78" stroke="none">
      JOB
    </text>
    {[-70, -40].map((q) => (
      <path key={q} d={`M-100 ${q}H${q === -70 ? 100 : 60}`} stroke="#b0a090" strokeWidth={8} strokeLinecap="round" />
    ))}
    <text x={0} y={40} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#3c5a78" stroke="none">
      Expect:
    </text>
    <text x={0} y={110} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={50} fill="#c23d34" stroke="none" opacity={1 - cross}>
      nothing
    </text>
    {tick > 0 && <path d={`M-110 150l30 30l${60 * tick} ${-60 * tick}`} stroke="#3f9a4a" strokeWidth={14} fill="none" strokeLinecap="round" />}
    {cross > 0 && (
      <g>
        <path d={`M-110 80L${-110 + 220 * cross} 130`} stroke="#c23d34" strokeWidth={10} strokeLinecap="round" />
        <text x={0} y={175} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#3f9a4a" stroke="none" opacity={cross} transform={`rotate(-6 0 165)`}>
          a nucleus!
        </text>
      </g>
    )}
  </g>
);

/** chalk: a path drawn over time p = 0..1 */
export const Chalk: React.FC<{d: string; p: number; w?: number; c?: string; dash?: string}> = ({d, p, w = 9, c = CHALK, dash}) => {
  if (p <= 0) return null;
  if (!dash) return <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 2`} opacity={0.92} />;
  let h = 7;
  for (let i = 0; i < d.length; i++) h = (h * 31 + d.charCodeAt(i)) % 1000003;
  const id = `cm${h}_${Math.round(w)}`;
  return (
    <g>
      <mask id={id} maskUnits="userSpaceOnUse" x={-3000} y={-3000} width={9000} height={9000}>
        <path d={d} stroke="#fff" strokeWidth={w * 3} fill="none" pathLength={1} strokeDasharray={`${p} 2`} />
      </mask>
      <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={dash} opacity={0.92} mask={`url(#${id})`} />
    </g>
  );
};
export const ChalkTxt: React.FC<{x: number; y: number; s: number; c?: string; o?: number; children: string; a?: number}> = ({x, y, s, c = CHALK, o = 1, children, a = 0}) =>
  o <= 0 ? null : (
    <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} opacity={0.9 * cl(o)} transform={`rotate(${a} ${x} ${y})`}>
      {children}
    </text>
  );

/** a wooden door with a brass knob; open = 0..1 swings the leaf; x, y = middle of the threshold */
export const Door: React.FC<{x: number; y: number; w: number; h: number; open: number; light?: string; sign?: string}> = ({x, y, w, h, open, light = '#fff6cf', sign}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-w / 2 - 16} y={-h - 16} width={w + 32} height={h + 16} rx={6} fill="url(#pWood)" />
    <rect x={-w / 2} y={-h} width={w} height={h} fill={light} />
    <g stroke="none">
      <Glow x={0} y={-h / 2} r={h * 0.6 * open} c="#fff3b0" o={open} />
    </g>
    <g transform={`translate(${-w / 2} 0) scale(${Math.cos(open * 1.3)} 1)`}>
      <rect x={0} y={-h} width={w} height={h} fill="#b8743e" />
      <rect x={w * 0.14} y={-h * 0.9} width={w * 0.72} height={h * 0.36} rx={6} fill="#a2622e" strokeWidth={3} />
      <rect x={w * 0.14} y={-h * 0.46} width={w * 0.72} height={h * 0.36} rx={6} fill="#a2622e" strokeWidth={3} />
      <circle cx={w * 0.86} cy={-h * 0.5} r={w * 0.05} fill="url(#pBrass)" />
    </g>
    <rect x={-w / 2 - 10} y={-6} width={w + 20} height={8} fill="#fff6cf" opacity={0.9} stroke="none" />
    {sign && (
      <g transform={`translate(0 ${-h * 0.68}) rotate(-4)`}>
        <rect x={-w * 1.1} y={-30} width={w * 2.2} height={60} rx={10} fill="#3c5a78" />
        <text y={10} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={24} fill="#ffe9a6" stroke="none">
          {sign}
        </text>
      </g>
    )}
  </g>
);

/** a gold bar, lit from the upper left; mist = 0..1 turns it into a cloud of far-apart specks */
export const GoldBar: React.FC<{t: number; x: number; y: number; s?: number; mist?: number}> = ({t, x, y, s = 1, mist = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={230} ry={24} fill="#6a4a3a" opacity={0.25 * (1 - mist)} />
    <g opacity={1 - mist} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <path d="M-210 0L-150 -110H150L210 0Z" fill="#d18e16" />
      <path d="M-150 -110H150L120 -150H-120Z" fill="#ffe37a" />
      <path d="M-210 0L-150 -110L-120 -150L-170 -40Z" fill="#f2b828" />
      <path d="M-100 -132H60" stroke="#fff7c8" strokeWidth={10} strokeLinecap="round" />
    </g>
    {mist > 0 &&
      [...Array(60)].map((_, i) => {
        const bx = (rnd(i) - 0.5) * 400,
          by = -rnd(i * 3) * 140,
          k = mist,
          X = bx * (1 + k * 1.6) + sn(t, 2 + rnd(i), i) * 10 * k,
          Y = by * (1 + k * 1.6) - k * 80;
        return <circle key={i} cx={X} cy={Y} r={3 + 3 * rnd(i * 5)} fill="#ffcf3a" opacity={k * (0.5 + 0.5 * rnd(i * 7))} />;
      })}
  </g>
);

/** a brass balance; tip = -1..1 (positive: the left pan goes down). Things to put in the pans are children positioned by pans() */
export const pans = (x: number, y: number, s: number, tip: number): [P, P] => {
  const g = tip * 0.32;
  return [
    [x - Math.cos(g) * 230 * s, y - 300 * s + Math.sin(g) * 230 * s + 120 * s],
    [x + Math.cos(g) * 230 * s, y - 300 * s - Math.sin(g) * 230 * s + 120 * s],
  ];
};
export const Balance: React.FC<{x: number; y: number; s?: number; tip: number; children?: any}> = ({x, y, s = 1, tip, children}) => {
  const g = tip * 0.32,
    L: P = [-Math.cos(g) * 230, -300 + Math.sin(g) * 230],
    R: P = [Math.cos(g) * 230, -300 - Math.sin(g) * 230];
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <ellipse cx={0} cy={6} rx={160} ry={18} fill="#6a4a3a" opacity={0.25} stroke="none" />
        <path d="M-110 0Q-100 -40 -30 -44H30Q100 -40 110 0Z" fill="url(#pBrass)" />
        <rect x={-12} y={-300} width={24} height={260} fill="url(#pBrassH)" />
        <path d={`M${L[0]} ${L[1]}L${R[0]} ${R[1]}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d={`M${L[0]} ${L[1]}L${R[0]} ${R[1]}`} stroke="#e8b448" strokeWidth={12} strokeLinecap="round" />
        <circle cx={0} cy={-300} r={18} fill="url(#pBrass)" />
        {[L, R].map(([px, py], i) => (
          <g key={i}>
            <path d={`M${px} ${py}L${px - 70} ${py + 110}M${px} ${py}L${px + 70} ${py + 110}`} stroke="#8a6a3a" strokeWidth={3} />
            <path d={`M${px - 90} ${py + 110}Q${px} ${py + 160} ${px + 90} ${py + 110}Z`} fill="url(#pBrass)" />
          </g>
        ))}
      </g>
      {children}
    </g>
  );
};

/** a set: a painted place with the camera on it; children are pinned to the painting (use place_<id>.jpg positions) */
export const Set: React.FC<{id: string; v: View; children?: any; op?: number}> = ({id, v, children, op}) => (
  <Place id={id} v={v} d={1} op={op}>
    {children}
  </Place>
);

/** sunbeams through a window, slowly breathing */
export const Beams: React.FC<{t: number; x: number; y: number; a?: number; n?: number; len?: number; o?: number; w?: number}> = ({t, x, y, a = 35, n = 4, len = 1500, o = 0.22, w = 90}) => (
  <g style={{mixBlendMode: 'screen'}} transform={`translate(${x} ${y}) rotate(${a})`}>
    {[...Array(n)].map((_, i) => (
      <polygon key={i} points={`${i * w * 1.6},0 ${i * w * 1.6 + w},0 ${i * w * 1.6 + w * 2.2},${len} ${i * w * 1.6 + w * 0.6},${len}`} fill="#fff3c4" opacity={o * (0.6 + 0.4 * sn(t, 4 + i, i * 0.3))} />
    ))}
  </g>
);

/** the one person who looks identical everywhere, with a shadow: a thin wrapper on Kid */
export const Man: React.FC<{t: number; id: Who; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; seed?: number; shut?: number; shadow?: boolean}> = (p) => (
  <g>
    {p.shadow !== false && <Shadow x={p.x} y={p.y} w={p.gh * 0.42} o={0.25 * (p.o ?? 1)} />}
    <Kid {...p} />
  </g>
);
