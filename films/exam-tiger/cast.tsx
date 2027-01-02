// The cast and props of "Why Does an Exam Feel Like a Tiger?". Tanvi and the tiger are painted (pictures.json); everything else is drawn here.
import React from 'react';
import {Glow, Pic, Txt, back, blink, cl, eo, fontFamily, makePeople, mix, pr, rnd, sn, type Person} from '@kit';

export const INK = '#3a1a08'; // the warm dark outline of the paintings
export const NAVY = '#16294a';
export const CORAL = '#ff6f5e';
export const TIGER = '#f28a2e';
const indian = {skin: '#d89160', brow: '#1d1820', lips: '#8a3a32'};
const PEOPLE = {
  tanvi_think: {face: [190, 224, 44], ...indian, size: 1.35, tilt: -6},
  tanvi_write: {face: [506, 270, 40], ...indian, size: 1.3, tilt: 8},
  tanvi_panic: {face: [417, 282, 50], ...indian, size: 1.45},
  tanvi_fight: {face: [414, 238, 45], ...indian, size: 1.4, tilt: -3},
  tanvi_smile: {face: [412, 284, 50], ...indian, size: 1.45},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'tanvi_think');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** how tall a sitting Tanvi is, for a standing height gh */
export const SIT = 1445 / 1535;

/** shared colours; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f2b768" />
      <stop offset=".5" stopColor="#d98d3f" />
      <stop offset="1" stopColor="#a45d22" />
    </linearGradient>
    <linearGradient id="pWoodTop" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffd08a" />
      <stop offset=".6" stopColor="#f0ac5c" />
      <stop offset="1" stopColor="#d98d3f" />
    </linearGradient>
    <linearGradient id="pPaper" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#f1ead9" />
    </linearGradient>
    <radialGradient id="pKidney" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#f0827a" />
      <stop offset=".55" stopColor="#c8443f" />
      <stop offset="1" stopColor="#8a2230" />
    </radialGradient>
    <radialGradient id="pCortex" cx=".4" cy=".3" r=".9">
      <stop offset="0" stopColor="#fff1a8" />
      <stop offset=".6" stopColor="#f5c445" />
      <stop offset="1" stopColor="#d68a18" />
    </radialGradient>
    <radialGradient id="pMedulla" cx=".45" cy=".4" r=".7">
      <stop offset="0" stopColor="#fff3c0" />
      <stop offset=".45" stopColor="#ff9a3a" />
      <stop offset="1" stopColor="#e0532a" />
    </radialGradient>
    <radialGradient id="pDrop" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#fff2b0" />
      <stop offset=".45" stopColor="#ffa834" />
      <stop offset="1" stopColor="#e2601a" />
    </radialGradient>
    <linearGradient id="pGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".55" />
      <stop offset=".25" stopColor="#e9f7ff" stopOpacity=".2" />
      <stop offset=".8" stopColor="#bfe3f5" stopOpacity=".25" />
      <stop offset="1" stopColor="#ffffff" stopOpacity=".5" />
    </linearGradient>
    <linearGradient id="pSteel" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#9fb0bc" />
      <stop offset=".3" stopColor="#f7fbfd" />
      <stop offset=".55" stopColor="#c3d0d8" />
      <stop offset="1" stopColor="#7d8f9c" />
    </linearGradient>
    <linearGradient id="pGold" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2a0" />
      <stop offset=".45" stopColor="#ffc93a" />
      <stop offset="1" stopColor="#c47a10" />
    </linearGradient>
    <radialGradient id="pHeart" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#ff9c9c" />
      <stop offset=".5" stopColor="#f0444f" />
      <stop offset="1" stopColor="#a8182e" />
    </radialGradient>
    <linearGradient id="pBlood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff8a7a" />
      <stop offset=".5" stopColor="#e8434a" />
      <stop offset="1" stopColor="#b52638" />
    </linearGradient>
    <radialGradient id="pSugar" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".55" stopColor="#fff0c2" />
      <stop offset="1" stopColor="#f2b84a" />
    </radialGradient>
    <linearGradient id="pBronze" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#8a5a1a" />
      <stop offset=".35" stopColor="#f2c66a" />
      <stop offset=".6" stopColor="#c8902e" />
      <stop offset="1" stopColor="#6e4210" />
    </linearGradient>
    <linearGradient id="pNavy" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#35507e" />
      <stop offset="1" stopColor="#15274a" />
    </linearGradient>
    <linearGradient id="pCoral" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffa08f" />
      <stop offset=".5" stopColor="#ff6f5e" />
      <stop offset="1" stopColor="#c8443a" />
    </linearGradient>
  </defs>
);

/* ---------------- the tiger ---------------- */
const TG = {
  sit: {id: 'tiger_sit', W: 834, H: 1197, eyes: [[203, 180], [362, 180]], r: 26, lid: '#f7e8cc'},
  leap: {id: 'tiger_leap', W: 1400, H: 828, eyes: [[201, 208], [327, 194]], r: 22, lid: '#f9e6c6'},
} as const;
const TigerEye: React.FC<{x: number; y: number; r: number; lx: number; ly: number; shut: number; happy?: boolean; lid: string; wide?: number}> = ({x, y, r, lx, ly, shut, happy, lid, wide = 0}) => {
  const id = `te${Math.round(x)}_${Math.round(y)}`;
  if (happy || shut > 0.9)
    return <path d={`M${x - r * 0.85} ${y + r * 0.15}Q${x} ${y - r * (happy ? 0.8 : -0.3)} ${x + r * 0.85} ${y + r * 0.15}`} stroke={INK} strokeWidth={r * 0.2} fill="none" strokeLinecap="round" />;
  const ir = r * (0.74 + wide * 0.08),
    pp = r * (0.36 + wide * 0.18);
  return (
    <g>
      <clipPath id={id}>
        <ellipse cx={x} cy={y} rx={r} ry={r * 1.08} />
      </clipPath>
      <ellipse cx={x} cy={y} rx={r} ry={r * 1.08} fill="#fffdf5" />
      <g clipPath={`url(#${id})`}>
        <circle cx={x + lx * r * 0.28} cy={y + ly * r * 0.28} r={ir} fill="#f0a020" />
        <circle cx={x + lx * r * 0.28} cy={y + ly * r * 0.28 + ir * 0.25} r={ir * 0.8} fill="#ffc84a" opacity=".7" />
        <circle cx={x + lx * r * 0.32} cy={y + ly * r * 0.3} r={pp} fill="#2a1405" />
        <circle cx={x + lx * r * 0.28 + ir * 0.35} cy={y + ly * r * 0.28 - ir * 0.4} r={r * 0.2} fill="#fff" />
        <circle cx={x + lx * r * 0.28 - ir * 0.3} cy={y + ly * r * 0.28 + ir * 0.35} r={r * 0.09} fill="#fff" opacity=".8" />
        <rect x={x - r * 1.2} y={y - r * 1.2} width={r * 2.4} height={r * 2.4 * shut} fill={lid} />
      </g>
      <ellipse cx={x} cy={y} rx={r} ry={r * 1.08} fill="none" stroke={INK} strokeWidth={r * 0.13} />
    </g>
  );
};
/** the tiger: x,y = the middle of the ground under it; gh = Tanvi's standing height on screen, so sizes never drift */
export const Tiger: React.FC<{
  t: number;
  x: number;
  y: number;
  gh: number;
  pose?: 'sit' | 'leap';
  lx?: number;
  ly?: number;
  shut?: number;
  happy?: boolean;
  flip?: boolean;
  a?: number;
  puff?: number;
  sq?: number;
  o?: number;
  seed?: number;
  wide?: number;
  shadow?: number;
}> = ({t, x, y, gh, pose = 'sit', lx = 0, ly = 0, shut = 0, happy, flip, a = 0, puff = 0, sq = 0, o = 1, seed = 0.3, wide = 0, shadow = 1}) => {
  if (o <= 0) return null;
  const g = TG[pose],
    k = (gh / 1535) * (1 + puff * 0.35),
    br = 1 + sn(t, 2.6, seed) * 0.008,
    sh = Math.max(shut, blink(t, seed + 1.7));
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && <ellipse cx={x} cy={y} rx={g.W * k * (pose === 'sit' ? 0.42 : 0.36)} ry={g.W * k * 0.05} fill="#5a2c0a" opacity={0.22 * shadow} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.12)} ${k * br * (1 - sq * 0.15)}) translate(${-g.W / 2} ${-g.H})`}>
        {puff > 0.02 && (
          <g opacity={cl(puff * 1.5)}>
            <defs>
              <filter id={'fur' + pose} x="-15%" y="-15%" width="130%" height="130%">
                <feMorphology in="SourceAlpha" operator="dilate" radius={26 * puff} result="d" />
                <feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves={1} seed={4} result="n" />
                <feDisplacementMap in="d" in2="n" scale={70 * puff} xChannelSelector="R" yChannelSelector="G" result="j" />
                <feMorphology in="j" operator="dilate" radius={6} result="j2" />
                <feFlood floodColor={INK} />
                <feComposite in2="j2" operator="in" result="e" />
                <feFlood floodColor="#f7a24a" />
                <feComposite in2="j" operator="in" result="o" />
                <feMerge>
                  <feMergeNode in="e" />
                  <feMergeNode in="o" />
                </feMerge>
              </filter>
            </defs>
            <g filter={`url(#fur${pose})`}>
              <Pic id={g.id} x={0} y={0} w={g.W} />
            </g>
          </g>
        )}
        <Pic id={g.id} x={0} y={0} w={g.W} />
        {g.eyes.map(([ex, ey], i) => (
          <TigerEye key={i} x={ex} y={ey} r={g.r} lx={lx} ly={ly} shut={sh} happy={happy} lid={g.lid} wide={wide} />
        ))}
      </g>
    </g>
  );
};
/** where a pixel of a tiger picture lands on screen */
export const tigerAt = (pose: 'sit' | 'leap', x: number, y: number, gh: number, px: number, py: number, flip = false): [number, number] => {
  const g = TG[pose],
    k = gh / 1535;
  return [x + (flip ? -1 : 1) * (px - g.W / 2) * k, y - (g.H - py) * k];
};

/* ---------------- the exam desk ---------------- */
/** a honey-wood exam desk seen from the side: x,y = the left end of its top; w = length; h = from the top to the floor */
export const Desk: React.FC<{x: number; y: number; w: number; h: number; d?: number; panel?: boolean}> = ({x, y, w, h, d = 0.12, panel}) => {
  const th = w * 0.055,
    dep = w * d;
  return (
    <g stroke={INK} strokeWidth={w * 0.008} strokeLinejoin="round">
      <ellipse cx={x + w / 2} cy={y + h} rx={w * 0.6} ry={w * 0.035} fill="#5a2c0a" opacity=".2" stroke="none" />
      {[0.07, 0.93].map((q) => (
        <g key={q}>
          <rect x={x + w * q - w * 0.025 + dep * 0.5} y={y - dep * 0.4} width={w * 0.045} height={h + dep * 0.4 - w * 0.02} fill="#a45d22" />
          <rect x={x + w * q - w * 0.025} y={y} width={w * 0.05} height={h} fill="url(#pWood)" />
        </g>
      ))}
      <rect x={x + w * 0.07} y={y + h * 0.72} width={w * 0.86} height={w * 0.03} fill="#c47a33" />
      <path d={`M${x} ${y}L${x + dep} ${y - dep * 0.45}H${x + w + dep}L${x + w} ${y}Z`} fill="url(#pWoodTop)" />
      <rect x={x} y={y} width={w} height={th} fill="url(#pWood)" />
      <path d={`M${x + w * 0.05} ${y - dep * 0.18}H${x + w * 0.6}`} stroke="#fff2c8" strokeWidth={w * 0.008} opacity=".6" strokeLinecap="round" />
      <rect x={x + w * 0.04} y={y + th} width={w * 0.92} height={w * 0.09} fill="#b86b2a" />
      {panel && (
        <g>
          <rect x={x + w * 0.04} y={y + th} width={w * 0.92} height={h * 0.78} fill="url(#pWood)" />
          <rect x={x + w * 0.1} y={y + th + h * 0.1} width={w * 0.8} height={h * 0.5} rx={w * 0.02} fill="none" stroke="#a45d22" strokeWidth={w * 0.01} />
          <path d={`M${x + w * 0.12} ${y + th + h * 0.14}H${x + w * 0.5}`} stroke="#ffd9a0" strokeWidth={w * 0.008} opacity=".7" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** a pencil: x,y = the tip, pointing at angle a (degrees, 0 = right) */
export const Pencil: React.FC<{x: number; y: number; l?: number; a?: number}> = ({x, y, l = 200, a = 0}) => {
  const w = l * 0.085;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={l * 0.012} strokeLinejoin="round">
      <path d={`M0 0L${l * 0.14} ${-w / 2}H${l * 0.14}V${w / 2}Z`} fill="#f6d2a0" />
      <path d={`M0 0L${l * 0.05} ${-w * 0.18}V${w * 0.18}Z`} fill="#3a3a44" />
      <rect x={l * 0.14} y={-w / 2} width={l * 0.68} height={w} fill="#ffc93a" />
      <rect x={l * 0.14} y={-w / 2} width={l * 0.68} height={w * 0.3} fill="#fff0a0" stroke="none" />
      <rect x={l * 0.82} y={-w / 2} width={l * 0.07} height={w} fill="url(#pSteel)" />
      <rect x={l * 0.89} y={-w / 2} width={l * 0.11} height={w} rx={w * 0.3} fill="#ff8f9a" />
    </g>
  );
};
/** a ballpoint pen */
export const Pen: React.FC<{x: number; y: number; l?: number; a?: number; c?: string}> = ({x, y, l = 200, a = 0, c = '#2f6fd6'}) => {
  const w = l * 0.08;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={l * 0.012} strokeLinejoin="round">
      <path d={`M0 0L${l * 0.12} ${-w * 0.4}V${w * 0.4}Z`} fill="url(#pSteel)" />
      <rect x={l * 0.12} y={-w / 2} width={l * 0.6} height={w} rx={w * 0.2} fill="#f4f6fa" />
      <rect x={l * 0.72} y={-w / 2} width={l * 0.28} height={w} rx={w * 0.4} fill={c} />
      <rect x={l * 0.7} y={-w * 0.75} width={l * 0.24} height={w * 0.22} rx={w * 0.1} fill={c} />
    </g>
  );
};

/** the question paper, seen from above. lines = the question; hi = which word glows */
export const Sheet: React.FC<{x: number; y: number; w: number; a?: number; title?: string; t?: number; q3?: string[]; hi?: number; glow?: number; scribble?: number; stamp?: number}> = ({
  x,
  y,
  w,
  a = 0,
  title = 'CHEMISTRY',
  t = 0,
  q3,
  hi = -1,
  glow = 0,
  scribble = 0,
  stamp = 0,
}) => {
  const h = w * 1.3,
    s = w / 900;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <rect x={-438} y={-577} width={900} height={1170} rx={14} fill="#5a2c0a" opacity=".18" />
      <rect x={-450} y={-585} width={900} height={1170} rx={14} fill="url(#pPaper)" stroke={INK} strokeWidth={6} />
      <rect x={-450} y={-585} width={900} height={120} rx={14} fill="#16294a" />
      <rect x={-450} y={-490} width={900} height={25} fill="#16294a" />
      <text x={0} y={-505} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill="#ffd23a" letterSpacing={6}>
        {title}
      </text>
      {[0, 1].map((i) => (
        <g key={i}>
          <text x={-390} y={-370 + i * 170} fontFamily={fontFamily} fontWeight={800} fontSize={50} fill="#9a8a70">
            {`Q${i + 1}`}
          </text>
          {[0, 1].map((j) => (
            <rect key={j} x={-280} y={-400 + i * 170 + j * 56} width={[600, 470][j] - i * 60} height={18} rx={9} fill="#d8ccb4" />
          ))}
        </g>
      ))}
      <text x={-390} y={-30} fontFamily={fontFamily} fontWeight={800} fontSize={64} fill="#16294a">
        Q3
      </text>
      {q3 ? (
        (() => {
          /* the browser sets the words of each line; widths are only used to break lines and to place the highlight */
          const wid = (wd: string) => [...wd].reduce((n, ch) => n + (/[A-Z]/.test(ch) ? 46 : /[il.,!'?]/.test(ch) ? 20 : /[mw]/.test(ch) ? 58 : 40), 0);
          const lines: {i: number; wd: string; x: number}[][] = [[]];
          let X = 0;
          q3.forEach((wd, i) => {
            const w = wid(wd);
            if (X > 0 && X + w > 560) {
              lines.push([]);
              X = 0;
            }
            lines[lines.length - 1].push({i, wd, x: X});
            X += w + 20;
          });
          return lines.map((ln, r) => {
            const Y = -30 + r * 100;
            return (
              <g key={r}>
                {ln.map((o) =>
                  o.i === hi && glow > 0 ? (
                    <g key={o.i}>
                      <rect x={-240 + o.x - 16} y={Y - 62} width={wid(o.wd) + 32} height={86} rx={20} fill="#ffd23a" opacity={glow} />
                      {glow > 0.5 && <path d={`M${-240 + o.x} ${Y + 16}H${-240 + o.x + wid(o.wd)}`} stroke="#b8360f" strokeWidth={8} strokeLinecap="round" />}
                    </g>
                  ) : null,
                )}
                <text x={-240} y={Y} fontFamily={fontFamily} fontWeight={800} fontSize={64} fill="#16294a" xmlSpace="preserve">
                  {ln.map((o, k) => (
                    <tspan key={o.i} fill={o.i === hi && glow > 0.5 ? '#b8360f' : '#16294a'}>
                      {(k ? ' ' : '') + o.wd}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          });
        })()
      ) : (
        [0, 1].map((j) => <rect key={j} x={-280} y={-60 + j * 70} width={[620, 420][j]} height={22} rx={11} fill="#a8b6c8" />)
      )}
      {[0, 1, 2].map((j) => (
        <rect key={j} x={-390} y={190 + j * 60} width={[760, 700, 520][j]} height={6} rx={3} fill="#e2d8c2" />
      ))}
      {scribble > 0 && (
        <g fill="none" stroke="#5a5a66" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
          {/* her own doodle: a worried girl, drawn while she thinks */}
          <circle cx={-170} cy={330} r={70} strokeDasharray={`${scribble * 440} 999`} />
          <path d="M-170 400V500M-170 430L-230 470M-170 430L-110 470M-170 500L-210 560M-170 500L-130 560" strokeDasharray={`${cl(scribble * 2 - 0.6) * 420} 999`} />
          <path d="M-195 320h6M-150 320h6M-195 365q25 -18 50 0" opacity={cl(scribble * 3 - 2)} />
          <path d="M-40 260q30 -40 60 0q0 30 -30 40v30M-10 370v6" stroke="#d2382f" strokeWidth={12} opacity={cl(scribble * 3 - 2)} />
        </g>
      )}
      {stamp > 0 && (
        <g transform={`translate(160 360) rotate(-12) scale(${mix(2.4, 1, stamp)})`} opacity={cl(stamp * 2)}>
          <rect x={-200} y={-90} width={400} height={180} rx={24} fill="none" stroke="#d2382f" strokeWidth={18} />
          <text x={0} y={44} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={130} fill="#d2382f">
            YES
          </text>
        </g>
      )}
      <circle cx={-80 + sn(t, 3) * 0} cy={-10} r={0} />
    </g>
  );
};

/** the drawn hands of a clock laid over a painted one */
export const ClockHands: React.FC<{x: number; y: number; r: number; h: number; m: number; t: number; face?: boolean}> = ({x, y, r, h, m, t, face = true}) => {
  const ha = (h % 12) * 30 + m * 0.5,
    ma = m * 6,
    sa = Math.floor(t) * 6;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round">
      {face && <circle r={r} fill="#fffaf0" stroke="#5a3a1a" strokeWidth={r * 0.1} />}
      {face &&
        [...Array(12)].map((_, i) => (
          <rect key={i} x={-r * 0.03} y={-r * 0.9} width={r * 0.06} height={r * (i % 3 ? 0.1 : 0.2)} fill="#3a2a1a" transform={`rotate(${i * 30})`} />
        ))}
      <path d={`M0 ${r * 0.1}V${-r * 0.5}`} stroke="#2a1a10" strokeWidth={r * 0.11} transform={`rotate(${ha})`} />
      <path d={`M0 ${r * 0.12}V${-r * 0.78}`} stroke="#2a1a10" strokeWidth={r * 0.07} transform={`rotate(${ma})`} />
      <path d={`M0 ${r * 0.18}V${-r * 0.82}`} stroke="#d2382f" strokeWidth={r * 0.03} transform={`rotate(${sa})`} />
      <circle r={r * 0.08} fill="#2a1a10" />
    </g>
  );
};

/** a heart with a face that beats; rate = beats per second */
export const Heart: React.FC<{t: number; x: number; y: number; r: number; rate?: number; mood?: 'calm' | 'shock' | 'happy' | 'brave'; o?: number}> = ({t, x, y, r, rate = 1.2, mood = 'calm', o = 1}) => {
  if (o <= 0) return null;
  const ph = (t * rate) % 1,
    b = 1 + 0.16 * Math.exp(-ph * 9) + 0.08 * Math.exp(-Math.abs(ph - 0.22) * 14);
  return (
    <g transform={`translate(${x} ${y}) scale(${(r / 100) * b})`} opacity={cl(o)} stroke={INK} strokeWidth={7} strokeLinejoin="round">
      <path d="M0 95C-60 50 -112 12 -112 -38C-112 -80 -78 -104 -50 -104C-24 -104 -8 -88 0 -70C8 -88 24 -104 50 -104C78 -104 112 -80 112 -38C112 12 60 50 0 95Z" fill="url(#pHeart)" />
      <ellipse cx={-58} cy={-62} rx={22} ry={12} fill="#fff" opacity=".6" stroke="none" transform="rotate(-30 -58 -62)" />
      {[-34, 34].map((d) =>
        mood === 'happy' ? (
          <path key={d} d={`M${d - 13} -18q13 -14 26 0`} fill="none" strokeWidth={8} strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-18} rx={mood === 'shock' ? 17 : 14} ry={mood === 'shock' ? 21 : 17} fill="#fff" strokeWidth={5} />
            <circle cx={d + 2} cy={-16} r={mood === 'shock' ? 7 : 8} fill={INK} stroke="none" />
            {mood === 'brave' && <path d={`M${d - 18} ${-44 + (d > 0 ? -6 : 6) * 0}L${d + 16} ${d > 0 ? -38 : -50}`} strokeWidth={8} strokeLinecap="round" />}
          </g>
        ),
      )}
      {mood === 'shock' ? (
        <ellipse cx={0} cy={26} rx={11} ry={15} fill="#6b1222" strokeWidth={5} />
      ) : (
        <path d="M-20 18Q0 36 20 18" fill="none" strokeWidth={8} strokeLinecap="round" />
      )}
    </g>
  );
};
/** rings that spread out on each beat */
export const Pulse: React.FC<{t: number; x: number; y: number; r: number; rate?: number; c?: string; o?: number}> = ({t, x, y, r, rate = 2, c = '#ff6f5e', o = 1}) => (
  <g opacity={cl(o)}>
    {[0, 1].map((i) => {
      const p = (t * rate + i * 0.5) % 1;
      return <circle key={i} cx={x} cy={y} r={r * (0.4 + p * 1.2)} fill="none" stroke={c} strokeWidth={r * 0.1 * (1 - p)} opacity={1 - p} />;
    })}
  </g>
);

/* ---------------- inside the body ---------------- */
/** a kidney with a face; cap = how far the adrenal gland has settled on top (0 to 1); open = the gland cut in half to show its middle */
export const Kidney: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; cap?: number; open?: number; mood?: 'calm' | 'happy' | 'shock'; seed?: number}> = ({
  t,
  x,
  y,
  s = 1,
  flip,
  cap = 1,
  open = 0,
  mood = 'calm',
  seed = 0,
}) => {
  const sh = blink(t, seed);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <ellipse cx={0} cy={150} rx={120} ry={14} fill="#7a2a20" opacity=".2" stroke="none" />
      <path d="M-20 -130C-110 -150 -140 -60 -130 10C-120 90 -60 140 -10 130C40 120 40 60 20 30C5 10 5 -10 20 -30C45 -70 40 -120 -20 -130Z" fill="url(#pKidney)" />
      <path d="M20 30C5 10 5 -10 20 -30" stroke="#f7c0a8" strokeWidth={10} fill="none" />
      <path d="M16 -12C50 -16 70 -40 80 -90" stroke="#d2382f" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M16 12C50 16 70 40 80 120" stroke="#5b6fd6" strokeWidth={14} fill="none" strokeLinecap="round" />
      <ellipse cx={-80} cy={-80} rx={26} ry={13} fill="#fff" opacity=".45" stroke="none" transform="rotate(-40 -80 -80)" />
      <g>
        {[-88, -42].map((d, i) =>
          mood === 'happy' ? (
            <path key={i} d={`M${d - 12} -30q12 -13 24 0`} fill="none" strokeWidth={6} strokeLinecap="round" />
          ) : sh > 0.5 ? (
            <path key={i} d={`M${d - 11} -28h22`} strokeWidth={6} strokeLinecap="round" />
          ) : (
            <g key={i}>
              <ellipse cx={d} cy={-30} rx={mood === 'shock' ? 15 : 12} ry={mood === 'shock' ? 18 : 15} fill="#fff" strokeWidth={4} />
              <circle cx={d + 3} cy={-28} r={7} fill={INK} stroke="none" />
            </g>
          ),
        )}
        {mood === 'shock' ? <ellipse cx={-64} cy={14} rx={9} ry={12} fill="#6b1222" strokeWidth={4} /> : <path d="M-82 8Q-64 24 -46 8" fill="none" strokeWidth={6} strokeLinecap="round" />}
      </g>
      {cap > 0 && (
        <g transform={`translate(-40 ${-128 - (1 - cap) * 420}) rotate(${(1 - cap) * 40 - 8})`}>
          <Gland open={open} />
        </g>
      )}
    </g>
  );
};
/** an adrenal gland, like a little cap. open (0 to 1) splits it to show the pale outer layer and the glowing middle */
export const Gland: React.FC<{open?: number; s?: number; spread?: number; t?: number}> = ({open = 0, s = 1, t = 0}) => {
  const cap = 'M-95 10C-90 -40 -50 -78 0 -84C50 -78 90 -40 95 10C50 -6 -50 -6 -95 10Z';
  const k = open;
  return (
    <g transform={`scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <path d={cap} fill="url(#pCortex)" />
      {k > 0.01 && (
        <g>
          <g transform={`translate(0 -2) scale(${k})`}>
            <path d="M-64 2C-60 -28 -34 -56 0 -60C34 -56 60 -28 64 2C30 -8 -30 -8 -64 2Z" fill="url(#pMedulla)" strokeWidth={4} />
            <path d="M-40 -18Q-20 -42 10 -44" stroke="#fff6c8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6 + 0.3 * Math.sin(t * 4)} />
          </g>
          <path d={cap} fill="none" stroke="#fff3b0" strokeWidth={3} opacity={0.6} transform="scale(.9) translate(0 -2)" />
        </g>
      )}
      {k < 0.02 && <path d="M-60 -30Q-30 -62 10 -66" stroke="#fffbe0" strokeWidth={8} fill="none" strokeLinecap="round" opacity=".8" />}
      <path d="M-8 -84Q0 -110 18 -112" stroke="#d68a18" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** a glass jar of hormone drops, with a label */
export const Jar: React.FC<{t: number; x: number; y: number; s?: number; label: string; c?: string; tip?: number; fill?: number}> = ({t, x, y, s = 1, label, c = '#16294a', tip = 0, fill = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${tip}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={120} ry={14} fill="#5a2c0a" opacity=".2" stroke="none" />
    <path d="M-95 -20Q-100 -250 -70 -270H70Q100 -250 95 -20Q95 0 70 0H-70Q-95 0 -95 -20Z" fill="#fff8ec" fillOpacity=".5" />
    <clipPath id={`jar${label}`}>
      <path d="M-95 -20Q-100 -250 -70 -270H70Q100 -250 95 -20Q95 0 70 0H-70Q-95 0 -95 -20Z" />
    </clipPath>
    <g clipPath={`url(#jar${label})`} stroke="none">
      {[...Array(26)].map((_, i) => {
        const yy = -20 - (i % 5) * 44 - Math.floor(i / 5) * 6;
        return yy < -20 - fill * 240 ? null : <circle key={i} cx={-70 + ((i * 37) % 140) + sn(t, 2 + rnd(i), rnd(i * 3)) * 5} cy={yy + sn(t, 1.7, rnd(i)) * 4} r={22} fill="url(#pDrop)" stroke={INK} strokeWidth={3} />;
      })}
    </g>
    <path d="M-95 -20Q-100 -250 -70 -270H70Q100 -250 95 -20Q95 0 70 0H-70Q-95 0 -95 -20Z" fill="url(#pGlass)" />
    <rect x={-82} y={-305} width={164} height={44} rx={12} fill="url(#pCoral)" />
    <path d="M-60 -230V-60" stroke="#fff" strokeWidth={12} opacity=".55" strokeLinecap="round" />
    <g transform="translate(0 -135)">
      <rect x={-label.length * 14 - 22} y={-38} width={label.length * 28 + 44} height={76} rx={14} fill="#fffaf0" stroke={c} strokeWidth={5} />
      <text textAnchor="middle" y={16} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={c} stroke="none">
        {label}
      </text>
    </g>
  </g>
);
/** a hormone: an orange drop with a face; siren = the spinning light on its head (0 to 1) */
export const Drop: React.FC<{t: number; x: number; y: number; r?: number; seed?: number; siren?: number; a?: number; mood?: 'go' | 'calm' | 'sleep'}> = ({t, x, y, r = 30, seed = 0, siren = 0, a = 0, mood = 'go'}) => {
  const sh = mood === 'sleep' ? 1 : blink(t, rnd(seed) * 3);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 30})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      {siren > 0 && (
        <g transform={`translate(0 -30) scale(${siren})`}>
          <path d={`M0 -8L${Math.cos(t * 9 + seed) * 70} ${-30 + Math.sin(t * 9 + seed) * 22}L${Math.cos(t * 9 + seed + 0.5) * 70} ${-30 + Math.sin(t * 9 + seed + 0.5) * 22}Z`} fill="#ff4a4a" opacity=".35" stroke="none" />
          <rect x={-10} y={-4} width={20} height={6} rx={2} fill="#3a3a44" />
          <path d="M-8 -4Q-8 -20 0 -20Q8 -20 8 -4Z" fill={Math.sin(t * 18 + seed) > 0 ? '#ff4a4a' : '#ff9a9a'} />
        </g>
      )}
      <path d="M0 -32C12 -16 26 -4 26 10A26 26 0 0 1 -26 10C-26 -4 -12 -16 0 -32Z" fill="url(#pDrop)" />
      <ellipse cx={-10} cy={0} rx={5} ry={8} fill="#fff" opacity=".7" stroke="none" />
      {[-8, 8].map((d) => (sh > 0.5 ? <path key={d} d={`M${d - 4} 10h8`} strokeWidth={2.6} strokeLinecap="round" /> : <circle key={d} cx={d + 2} cy={10} r={3.2} fill={INK} stroke="none" />))}
      {mood === 'go' ? <path d="M-5 18Q0 23 5 18" fill="none" strokeWidth={2.4} strokeLinecap="round" /> : <path d="M-4 19H4" strokeWidth={2.4} strokeLinecap="round" />}
    </g>
  );
};
/** a red blood cell drifting in the stream */
export const Cell: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 34, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke="#8a1a2a" strokeWidth={3}>
    <ellipse rx={r} ry={r * 0.62} fill="#e8434a" />
    <ellipse rx={r * 0.5} ry={r * 0.28} fill="#c22e3c" stroke="none" />
    <ellipse cx={-r * 0.4} cy={-r * 0.3} rx={r * 0.2} ry={r * 0.08} fill="#ffb0a8" stroke="none" />
  </g>
);
/** a nerve: a pale cable from a to b with a spark that runs along it (p = how far the spark has gone) */
export const Nerve: React.FC<{t: number; pts: [number, number][]; p: number; w?: number}> = ({t, pts, p, w = 26}) => {
  const d = pts.map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + y).join('');
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])),
    tot = seg.reduce((a, b) => a + b, 0);
  let left = p * tot,
    sx = pts[0][0],
    sy = pts[0][1];
  for (let i = 0; i < seg.length; i++) {
    if (left <= seg[i]) {
      const q = left / seg[i];
      sx = mix(pts[i][0], pts[i + 1][0], q);
      sy = mix(pts[i][1], pts[i + 1][1], q);
      break;
    }
    left -= seg[i];
    sx = pts[i + 1][0];
    sy = pts[i + 1][1];
  }
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={w + 10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke="#ffe7b0" strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke="#fff8e0" strokeWidth={w * 0.3} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30 40" strokeDashoffset={-t * 120} />
      {p > 0 && p < 1 && (
        <g>
          <Glow x={sx} y={sy} r={w * 6} c="#fff27a" />
          <path transform={`translate(${sx} ${sy}) rotate(${t * 400}) scale(${w * 1.4})`} d="M0-1Q.15-.15 1 0Q.15.15 0 1Q-.15.15-1 0Q-.15-.15 0-1Z" fill="#fffbe0" />
        </g>
      )}
    </g>
  );
};

/* ---------------- fuel ---------------- */
/** one glucose molecule: a hexagon with a face */
export const Glucose: React.FC<{t: number; x: number; y: number; r?: number; a?: number; seed?: number; face?: boolean}> = ({t, x, y, r = 40, a = 0, seed = 0, face = true}) => {
  const p = [...Array(6)].map((_, i) => `${Math.cos((i * Math.PI) / 3) * r},${Math.sin((i * Math.PI) / 3) * r}`).join(' ');
  const sh = blink(t, rnd(seed) * 3);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={r * 0.1} strokeLinejoin="round">
      <polygon points={p} fill="url(#pSugar)" />
      <polygon points={p} fill="none" stroke="#fff" strokeWidth={r * 0.06} transform="scale(.72)" opacity=".8" />
      {face && (
        <g transform={`rotate(${-a})`} strokeWidth={r * 0.07}>
          {[-0.28, 0.28].map((d) => (sh > 0.5 ? <path key={d} d={`M${(d - 0.1) * r} ${-r * 0.05}h${r * 0.2}`} strokeLinecap="round" /> : <circle key={d} cx={d * r} cy={-r * 0.05} r={r * 0.09} fill={INK} stroke="none" />))}
          <path d={`M${-r * 0.16} ${r * 0.2}Q0 ${r * 0.34} ${r * 0.16} ${r * 0.2}`} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
/** stored glycogen: many glucose rings joined in a branched chain. brk = how far it has broken apart (0 to 1) */
export const GLY: [number, number][] = (() => {
  const out: [number, number][] = [];
  for (let i = 0; i < 12; i++) out.push([i * 74, 0]);
  for (let i = 0; i < 6; i++) out.push([222 + i * 74, -64 - (i % 2) * 0]);
  for (let i = 0; i < 5; i++) out.push([518 + i * 74, 64]);
  for (let i = 0; i < 4; i++) out.push([74 + i * 74, 64]);
  for (let i = 0; i < 3; i++) out.push([444 + i * 74, -128]);
  return out;
})();
export const Glycogen: React.FC<{t: number; x: number; y: number; s?: number; brk?: number; fly?: (i: number) => [number, number] | null}> = ({t, x, y, s = 1, brk = 0, fly}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {brk < 0.05 &&
      GLY.map(([gx, gy], i) => {
        const nb = GLY.findIndex(([hx, hy], j) => j < i && Math.hypot(hx - gx, hy - gy) < 100);
        return nb < 0 ? null : <path key={'l' + i} d={`M${GLY[nb][0]} ${GLY[nb][1]}L${gx} ${gy}`} stroke={INK} strokeWidth={10} />;
      })}
    {GLY.map(([gx, gy], i) => {
      const f = fly && brk > 0 ? fly(i) : null;
      const X = f ? f[0] : gx + (rnd(i) - 0.5) * 40 * brk,
        Y = f ? f[1] : gy + (rnd(i * 3) - 0.5) * 40 * brk;
      return <Glucose key={i} t={t} x={X} y={Y + sn(t, 1.6, rnd(i)) * 3} r={34} a={brk * (rnd(i * 5) - 0.5) * 120} seed={i} face={brk > 0.05} />;
    })}
  </g>
);

/** a steel tiffin, three tiers with a clip; open = the lid lifted */
export const Tiffin: React.FC<{t: number; x: number; y: number; s?: number; open?: number; full?: number}> = ({t, x, y, s = 1, open = 0, full = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={0} cy={6} rx={150} ry={18} fill="#5a2c0a" opacity=".2" stroke="none" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={-120} y={-90 - i * 92} width={240} height={88} rx={20} fill="url(#pSteel)" />
        <rect x={-126} y={-28 - i * 92} width={252} height={16} rx={8} fill="#d8e2e8" />
      </g>
    ))}
    {full > 0 &&
      [...Array(5)].map((_, i) => (
        <Glucose key={i} t={t} x={-80 + i * 40} y={-276 - Math.min(1, full * 5 - i) * 22 * (open > 0.5 ? 1 : 0)} r={24} a={i * 25} seed={i + 40} face={false} />
      ))}
    <g transform={`translate(${-120} ${-276}) rotate(${-open * 70}) translate(${120} 0)`}>
      <path d="M-128 0Q-128 -40 0 -44Q128 -40 128 0Z" fill="url(#pSteel)" />
      <rect x={-20} y={-62} width={40} height={22} rx={8} fill="#c3d0d8" />
    </g>
    <path d="M-150 -40V-300H150V-40" fill="none" stroke="#7d8f9c" strokeWidth={14} strokeLinecap="round" opacity={1 - open} />
    <path d="M-150 -40V-300H150V-40" fill="none" stroke="#eef3f6" strokeWidth={5} strokeLinecap="round" opacity={1 - open} />
  </g>
);

/* ---------------- signs and badges ---------------- */
/** a round badge with a drawn icon */
export const Badge: React.FC<{t: number; x: number; y: number; r: number; kind: 'heart' | 'lungs' | 'eye' | 'sugar'; label?: string}> = ({t, x, y, r, kind, label}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.3, x / 500) * 5})`}>
    <circle r={r} fill="#fffaf0" stroke={INK} strokeWidth={r * 0.07} />
    <circle r={r * 0.84} fill="none" stroke="#ffc93a" strokeWidth={r * 0.08} />
    <g transform={`scale(${r / 100})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      {kind === 'heart' && <path d="M0 48C-30 26 -56 6 -56 -19C-56 -40 -39 -52 -25 -52C-12 -52 -4 -44 0 -35C4 -44 12 -52 25 -52C39 -52 56 -40 56 -19C56 6 30 26 0 48Z" fill="url(#pHeart)" />}
      {kind === 'lungs' && (
        <g>
          <path d="M0 -55V-10M0 -20Q-10 -5 -20 -2M0 -20Q10 -5 20 -2" fill="none" />
          <path d="M-12 -18Q-50 -30 -55 15Q-58 50 -20 48Q-10 48 -12 20Z" fill="#ff9aa8" />
          <path d="M12 -18Q50 -30 55 15Q58 50 20 48Q10 48 12 20Z" fill="#ff9aa8" />
        </g>
      )}
      {kind === 'eye' && (
        <g>
          <path d="M-60 0Q0 -55 60 0Q0 55 -60 0Z" fill="#fff" />
          <circle r={28} fill="#7a4a20" />
          <circle r={18} fill="#1a0f08" />
          <circle cx={9} cy={-9} r={6} fill="#fff" stroke="none" />
        </g>
      )}
      {kind === 'sugar' && (
        <g>
          <path d="M-36 -20L0 -40L36 -20V24L0 44L-36 24Z" fill="#fff" />
          <path d="M-36 -20L0 0L36 -20M0 0V44" fill="none" />
          <path d="M0 0L36 -20V24L0 44Z" fill="#e8eef4" />
        </g>
      )}
    </g>
    {label && (
      <text y={r + 54} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY} stroke="#fffaf0" strokeWidth={10} paintOrder="stroke">
        {label}
      </text>
    )}
  </g>
);
/** a gold trophy; shoe = how far it has turned into a pair of running shoes (0 to 1) */
export const Trophy: React.FC<{t: number; x: number; y: number; s?: number; shoe?: number}> = ({t, x, y, s = 1, shoe = 0}) => {
  const turn = Math.cos(shoe * Math.PI),
    showShoe = shoe > 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * Math.abs(turn) + 0.001} ${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <ellipse cx={0} cy={4} rx={130} ry={16} fill="#5a2c0a" opacity=".2" stroke="none" />
      {!showShoe ? (
        <g>
          <rect x={-90} y={-60} width={180} height={60} rx={8} fill="#7a3a1a" />
          <rect x={-60} y={-90} width={120} height={32} rx={6} fill="url(#pGold)" />
          <rect x={-18} y={-150} width={36} height={62} fill="url(#pGold)" />
          <path d="M-100 -330H100Q100 -170 0 -150Q-100 -170 -100 -330Z" fill="url(#pGold)" />
          <path d="M-100 -300Q-160 -300 -150 -250Q-140 -200 -80 -200M100 -300Q160 -300 150 -250Q140 -200 80 -200" fill="none" strokeWidth={16} stroke="#c47a10" />
          <path d="M-60 -300Q-60 -220 -20 -190" stroke="#fff6c0" strokeWidth={14} fill="none" strokeLinecap="round" opacity=".8" />
          <path transform={`translate(0 -250) scale(${22 + sn(t, 1.4) * 2})`} d="M0-1L.3-.3 1-.3.45.15.6.9 0 .45-.6.9-.45.15-1-.3-.3-.3Z" fill="#fff6c0" strokeWidth={0.2} />
        </g>
      ) : (
        [-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 70} 0)`}>
            <path d="M-80 0V-40Q-80 -90 -40 -100L-10 -150H30Q40 -100 70 -80Q100 -60 100 -30V0Z" fill="#fff" />
            <path d="M-80 -6H100V0H-80Z" fill={CORAL} />
            <path d="M-84 -12H104V4H-84Z" fill="#ff8f7a" />
            <path d="M-10 -130L20 -120M-20 -110L15 -98M-30 -90L10 -78" strokeWidth={6} />
            <path d="M-60 -50Q0 -40 80 -60" stroke={CORAL} strokeWidth={12} fill="none" />
          </g>
        ))
      )}
    </g>
  );
};
/** a speech bubble with a few words */
export const Bubble: React.FC<{t: number; a: number; b: number; x: number; y: number; s?: number; tail?: [number, number]; children: string}> = ({t, a, b, x, y, s = 52, tail = [-60, 90], children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.3, back) * (1 - pr(t, b - 0.2, b));
  const w = [...children].reduce((n, ch) => n + (/[A-Z]/.test(ch) ? 0.76 : /[ il.,!'?]/.test(ch) ? 0.34 : /[mw]/.test(ch) ? 0.9 : 0.62), 0) * s + s * 1.4,
    h = s * 1.9;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.1) * 4}) scale(${p})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <path d={`M${-w * 0.15} ${h / 2 - 4}L${tail[0]} ${tail[1]}L${w * 0.05} ${h / 2 - 4}Z`} fill="#fffaf0" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#fffaf0" />
      <path d={`M${-w * 0.15 + 3} ${h / 2 - 5}L${w * 0.05 - 3} ${h / 2 - 5}`} stroke="#fffaf0" strokeWidth={8} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={NAVY} stroke="none">
        {children}
      </text>
    </g>
  );
};
/** a card that flips from one word to another at moment f */
export const FlipCard: React.FC<{t: number; f: number; x: number; y: number; a: string; b: string; s?: number; ca?: string; cb?: string}> = ({t, f, x, y, a, b, s = 1, ca = '#7a8aa0', cb = '#ff8a1a'}) => {
  const p = pr(t, f - 0.15, f + 0.35, eo),
    sx = Math.abs(Math.cos(p * Math.PI)),
    second = p > 0.5;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.7) * 6}) rotate(${sn(t, 3.7) * 2}) scale(${s * sx + 0.001} ${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
      <rect x={-250} y={-130} width={500} height={260} rx={30} fill={second ? '#fff4d0' : '#eef2f6'} />
      <rect x={-232} y={-112} width={464} height={224} rx={20} fill="none" stroke={second ? cb : ca} strokeWidth={10} />
      <text textAnchor="middle" y={44} fontFamily={fontFamily} fontWeight={800} fontSize={130} fill={second ? cb : ca} stroke="none" letterSpacing={6}>
        {second ? b : a}
      </text>
    </g>
  );
};
/** a big question mark that wobbles */
export const QMark: React.FC<{t: number; x: number; y: number; s: number; c?: string}> = ({t, x, y, s, c = '#ffc93a'}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 1.3) * 8}) scale(${s})`}>
      <text textAnchor="middle" y={60} fontFamily={fontFamily} fontWeight={800} fontSize={200} fill={c} stroke={INK} strokeWidth={12} paintOrder="stroke">
        ?
      </text>
    </g>
  );
/** a brain that lights up like a lamp: on = 0 to 1 */
export const Brain: React.FC<{t: number; x: number; y: number; s?: number; on: number}> = ({t, x, y, s = 1, on}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow x={0} y={0} r={260} c="#ffe066" o={on * (0.9 + 0.1 * sn(t, 0.7))} />
    {on > 0.5 &&
      [...Array(10)].map((_, i) => (
        <rect key={i} x={-5} y={-170 - 10 * sn(t, 0.8, i / 5)} width={10} height={36} rx={5} fill="#fff3a0" transform={`rotate(${i * 36 + t * 10})`} opacity={on} />
      ))}
    <g stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-10 -100C-60 -110 -110 -80 -112 -30C-140 -10 -130 50 -90 60C-80 95 -30 100 -10 80Z" fill={on > 0.5 ? '#ffd2e0' : '#f3c2cf'} />
      <path d="M10 -100C60 -110 110 -80 112 -30C140 -10 130 50 90 60C80 95 30 100 10 80Z" fill={on > 0.5 ? '#ffd2e0' : '#f3c2cf'} />
      <path d="M-70 -60Q-40 -40 -60 -10Q-80 20 -50 40M-30 -90Q-10 -60 -40 -40M70 -60Q40 -40 60 -10Q80 20 50 40M30 -90Q10 -60 40 -40M-95 10Q-70 15 -70 30M95 10Q70 15 70 30" fill="none" stroke="#c8607e" strokeWidth={6} />
      <ellipse cx={-60} cy={-70} rx={18} ry={9} fill="#fff" opacity=".6" stroke="none" transform="rotate(-25 -60 -70)" />
    </g>
  </g>
);
/** a desk calendar whose pages flip: n = page number shown, label on top */
export const Calendar: React.FC<{t: number; x: number; y: number; s?: number; text: string; flip?: number; top?: string}> = ({t, x, y, s = 1, text, flip = 0, top = '#d2382f'}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.9) * 4}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={0} cy={180} rx={170} ry={16} fill="#5a2c0a" opacity=".2" stroke="none" />
    <rect x={-150} y={-150} width={300} height={320} rx={22} fill="#fffaf0" />
    <rect x={-150} y={-150} width={300} height={90} rx={22} fill={top} />
    <rect x={-150} y={-90} width={300} height={30} fill={top} />
    {[-80, 80].map((d) => (
      <rect key={d} x={d - 10} y={-176} width={20} height={50} rx={10} fill="url(#pSteel)" />
    ))}
    <text textAnchor="middle" y={70} fontFamily={fontFamily} fontWeight={800} fontSize={text.length > 6 ? 54 : text.length > 4 ? 64 : 110} fill={NAVY} stroke="none">
      {text}
    </text>
    {flip > 0 && flip < 1 && (
      <path d={`M-150 -60H150V${-60 + 230 * (1 - flip)}Q0 ${-60 + 260 * (1 - flip)} -150 ${-60 + 230 * (1 - flip)}Z`} fill="#f1ead9" />
    )}
  </g>
);
/** a little hand-written sign on a stick */
export const SignStick: React.FC<{t: number; x: number; y: number; s?: number; text: string; a?: number}> = ({t, x, y, s = 1, text, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.1) * 3}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <rect x={-12} y={-10} width={24} height={330} rx={8} fill="url(#pWood)" />
    <rect x={-170} y={-150} width={340} height={160} rx={18} fill="#fffaf0" />
    <rect x={-155} y={-135} width={310} height={130} rx={12} fill="none" stroke={CORAL} strokeWidth={6} />
    <text textAnchor="middle" y={-38} fontFamily={fontFamily} fontWeight={800} fontSize={100} fill={NAVY} stroke="none">
      {text}
    </text>
  </g>
);
/** a road sign: a board on a pole */
export const RoadSign: React.FC<{t: number; x: number; y: number; s?: number; text: string; c: string; arrow?: 1 | -1}> = ({t, x, y, s = 1, text, c, arrow = 1}) => {
  const w = text.length * 62 + 120;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 1.9, x) * 1.5}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
      <ellipse cx={0} cy={0} rx={60} ry={10} fill="#5a2c0a" opacity=".2" stroke="none" />
      <rect x={-10} y={-360} width={20} height={360} fill="url(#pSteel)" />
      <path d={arrow > 0 ? `M${-w / 2} -470H${w / 2}L${w / 2 + 60} -410L${w / 2} -350H${-w / 2}Z` : `M${w / 2} -470H${-w / 2}L${-w / 2 - 60} -410L${-w / 2} -350H${w / 2}Z`} fill={c} />
      <text textAnchor="middle" y={-385} fontFamily={fontFamily} fontWeight={800} fontSize={90} fill="#fff" stroke="none">
        {text}
      </text>
    </g>
  );
};
/** a small "not to scale" note */
export const Note: React.FC<{x: number; y: number; children: string; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, children, anchor = 'end'}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={NAVY} stroke="#fffaf0" strokeWidth={8} paintOrder="stroke" opacity={0.9}>
    {children}
  </text>
);
/** a glass of water standing on a desk: wob = how much the water trembles */
export const Glass: React.FC<{t: number; x: number; y: number; s?: number; wob?: number; zen?: boolean}> = ({t, x, y, s = 1, wob = 0, zen}) => {
  const k = wob * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d="M-40 -150L-32 0H32L40 -150Z" fill="#eaf7ff" fillOpacity=".5" />
      <path d={`M-38 -110Q-20 ${-110 - k * sn(t, 0.15)} 0 -110Q20 ${-110 + k * sn(t, 0.15)} 38 -110L32 0H-32Z`} fill="#8fd3f5" fillOpacity=".75" />
      {wob > 0.05 && [0, 1].map((i) => <ellipse key={i} cx={0} cy={-110} rx={10 + ((t * 2 + i * 0.5) % 1) * 30} ry={3 + ((t * 2 + i * 0.5) % 1) * 6} fill="none" stroke="#fff" strokeWidth={2.5} opacity={1 - ((t * 2 + i * 0.5) % 1)} />)}
      <path d="M-26 -140L-22 -10" stroke="#fff" strokeWidth={7} opacity=".7" strokeLinecap="round" />
      {(zen || wob > 0.05) && (
        <g strokeWidth={4} fill="none" strokeLinecap="round">
          {zen ? <path d="M-18 -62q6 6 12 0M6 -62q6 6 12 0M-8 -42q8 6 16 0" /> : <path d="M-16 -64h8M8 -64h8M-6 -40a6 7 0 1 0 12 0a6 7 0 1 0 -12 0" />}
        </g>
      )}
    </g>
  );
};
/** the old bronze bell's face, drawn over the painted bell: x,y = between its eyes */
export const BellFace: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'sleep' | 'calm' | 'puzzled' | 'alarm'; specs?: boolean}> = ({t, x, y, s = 1, mood = 'calm', specs = true}) => {
  const sh = mood === 'sleep' ? 1 : blink(t, 2.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#3a2008" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
      {[-34, 34].map((d, i) =>
        sh > 0.5 ? (
          <path key={d} d={`M${d - 15} 0q15 10 30 0`} fill="none" strokeWidth={6} />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={0} rx={mood === 'alarm' ? 19 : 15} ry={mood === 'alarm' ? 23 : 18} fill="#fffaf0" />
            <circle cx={d + (mood === 'puzzled' ? (i ? -5 : 5) : 2)} cy={mood === 'puzzled' ? -2 : 2} r={mood === 'alarm' ? 6 : 8} fill="#2a1405" stroke="none" />
          </g>
        ),
      )}
      {mood === 'puzzled' ? (
        <path d="M-54 -34L-18 -28M18 -36L54 -24" strokeWidth={7} />
      ) : mood === 'alarm' ? (
        <path d="M-54 -40L-18 -36M18 -36L54 -40" strokeWidth={7} />
      ) : (
        <path d="M-52 -28Q-34 -36 -18 -28M18 -28Q34 -36 52 -28" strokeWidth={6} fill="none" />
      )}
      {specs && (
        <g fill="none" stroke="#6e4210" strokeWidth={5}>
          <circle cx={-34} cy={0} r={26} />
          <circle cx={34} cy={0} r={26} />
          <path d="M-8 -2Q0 -8 8 -2" />
        </g>
      )}
      {mood === 'alarm' ? <ellipse cx={0} cy={48} rx={16} ry={20} fill="#2a1405" /> : <path d={`M-22 44Q0 ${mood === 'puzzled' ? 36 : 56} 22 44`} fill="none" strokeWidth={6} />}
      <path d="M-30 -60q-6 10 0 18M30 -60q6 10 0 18" fill="none" stroke="#fff1c0" opacity={0} />
    </g>
  );
};
/** an open book */
export const Book: React.FC<{x: number; y: number; s?: number; a?: number; title?: string}> = ({x, y, s = 1, a = 0, title}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M0 -10Q-90 -40 -200 -20V140Q-90 120 0 150Q90 120 200 140V-20Q90 -40 0 -10Z" fill="#2f6f8f" />
    <path d="M0 -20Q-90 -50 -186 -30V126Q-90 108 0 136Z" fill="#fffaf0" />
    <path d="M0 -20Q90 -50 186 -30V126Q90 108 0 136Z" fill="#f6efe0" />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} stroke="#c8bba0" strokeWidth={6}>
        <path d={`M-160 ${0 + i * 24}Q-90 ${-10 + i * 24} -30 ${6 + i * 24}`} fill="none" />
        <path d={`M30 ${6 + i * 24}Q90 ${-10 + i * 24} 160 ${0 + i * 24}`} fill="none" />
      </g>
    ))}
    {title && (
      <text x={0} y={-60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={48} fill={NAVY} stroke="#fffaf0" strokeWidth={10} paintOrder="stroke">
        {title}
      </text>
    )}
  </g>
);
/** an eye seen very close: open = how wide the pupil is (0 to 1) */
export const BigEye: React.FC<{t: number; x: number; y: number; r: number; open: number; lx?: number}> = ({t, x, y, r, open, lx = 0}) => {
  const sh = blink(t, 0.9);
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id="bigeye">
        <path d={`M${-r * 1.6} 0Q0 ${-r * 1.25 * (1 - sh)} ${r * 1.6} 0Q0 ${r * 1.15 * (1 - sh)} ${-r * 1.6} 0Z`} />
      </clipPath>
      <path d={`M${-r * 1.6} 0Q0 ${-r * 1.25} ${r * 1.6} 0Q0 ${r * 1.15} ${-r * 1.6} 0Z`} fill="#d89160" />
      <g clipPath="url(#bigeye)">
        <rect x={-r * 2} y={-r * 2} width={r * 4} height={r * 4} fill="#fffdf6" />
        <circle cx={lx * r * 0.3} cy={0} r={r * 0.78} fill="#7a4a20" />
        {[...Array(24)].map((_, i) => (
          <path key={i} d={`M${lx * r * 0.3} 0L${lx * r * 0.3 + Math.cos((i / 24) * 6.283) * r * 0.76} ${Math.sin((i / 24) * 6.283) * r * 0.76}`} stroke="#a8702e" strokeWidth={r * 0.03} opacity=".7" />
        ))}
        <circle cx={lx * r * 0.3} cy={0} r={r * mix(0.2, 0.56, open)} fill="#140a05" />
        <circle cx={lx * r * 0.3 + r * 0.3} cy={-r * 0.3} r={r * 0.14} fill="#fff" />
        <circle cx={lx * r * 0.3 - r * 0.22} cy={r * 0.26} r={r * 0.06} fill="#fff" opacity=".8" />
      </g>
      <path d={`M${-r * 1.6} 0Q0 ${-r * 1.25 * (1 - sh)} ${r * 1.6} 0`} fill="none" stroke="#1d1820" strokeWidth={r * 0.1} strokeLinecap="round" />
      {[...Array(7)].map((_, i) => {
        const q = (i + 1) / 8,
          px = mix(-r * 1.4, r * 1.4, q),
          py = -r * 1.25 * (1 - sh) * (1 - Math.pow(2 * q - 1, 2)) * 0.5 - r * 0.04;
        return <path key={i} d={`M${px} ${py}l${(q - 0.5) * r * 0.3} ${-r * 0.28}`} stroke="#1d1820" strokeWidth={r * 0.06} strokeLinecap="round" />;
      })}
      <path d={`M${-r * 1.1} ${-r * 1.15}Q0 ${-r * 1.55} ${r * 1.2} ${-r * 1.1}`} fill="none" stroke="#1d1820" strokeWidth={r * 0.18} strokeLinecap="round" />
    </g>
  );
};
/** a measuring tape held against something */
export const Tape: React.FC<{x: number; y: number; l: number; text?: string}> = ({x, y, l, text}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4}>
    <rect x={0} y={-24} width={l} height={48} rx={6} fill="#ffd23a" />
    {[...Array(Math.floor(l / 20))].map((_, i) => (
      <path key={i} d={`M${i * 20 + 10} -24v${i % 5 ? 14 : 26}`} strokeWidth={3} />
    ))}
    {text && <Txt x={l / 2} y={90} s={52} c={NAVY}>{text}</Txt>}
  </g>
);
