// The cast, props and sets of this film. The boy and the places are painted (pictures.json); every microbe and prop is drawn here so it can act.
import React from 'react';
import {Motes, Pic, Place, Spark, Txt, back, blink, cl, eio, makePeople, mix, mixc, pr, rnd, sn, type P, type Person, type View} from '@kit';

export const INKY = '#3b1710', // dark outline of warm things
  NAVY = '#14203a'; // dark outline of cool things
const boy = {skin: '#cd9161', brow: '#1a2036', size: 1.72};
const PEOPLE = {
  spoon: {face: [404, 262, 46], ...boy},
  sleep: {face: [398, 238, 44], ...boy, tilt: -48},
  peek: {face: [474, 262, 46], ...boy, tilt: 9},
  yawn: {face: [345, 322, 54], ...boy, tilt: -3, mouth: false},
  wash: {face: [276, 256, 46], ...boy},
  eat: {face: [318, 232, 52], ...boy},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'yawn');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** up and down again between two moments */
export const arc = (t: number, a: number, b: number) => Math.sin(Math.PI * cl((t - a) / (b - a)));

/** colours that shade the round things; put one <Paint/> in every scene */
const G: React.FC<{id: string; c: string[]; h?: boolean}> = ({id, c, h}) => (
  <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>
    {c.map((q, i) => (
      <stop key={i} offset={i / (c.length - 1)} stopColor={q} />
    ))}
  </linearGradient>
);
const R: React.FC<{id: string; c: [string, number?][]; cx?: number; cy?: number; r?: number}> = ({id, c, cx = 0.36, cy = 0.28, r = 0.85}) => (
  <radialGradient id={id} cx={cx} cy={cy} r={r}>
    {c.map(([q, o = 1], i) => (
      <stop key={i} offset={i / (c.length - 1)} stopColor={q} stopOpacity={o} />
    ))}
  </radialGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <G id="pLacto" h c={['#ffb8a0', '#f77f66', '#e05a4a', '#a83238']} />
    <G id="pCold" h c={['#e6c3d4', '#bd8fae', '#8f6c9c', '#5b4a80']} />
    <G id="pOver" h c={['#5fa9c4', '#2f7796', '#174a66']} />
    <R id="pHelm" c={[['#fff6b0'], ['#ffd23a'], ['#d98a0c']]} />
    <R id="pYeast" c={[['#c8fff4'], ['#4fc7c0'], ['#1a6f80']]} />
    <R id="pGlobe" c={[['#fffde0'], ['#ffdc5c'], ['#f0a020'], ['#b9660c']]} />
    <R id="pAcid" c={[['#fbffc0'], ['#c9e83c'], ['#6c9a14']]} />
    <R id="pGerm" c={[['#d7a6e8'], ['#7d4a9c'], ['#38204f']]} />
    <R id="pRot" c={[['#e9f2a0'], ['#9bb53c'], ['#4c6618']]} />
    <R id="pBean" c={[['#fff0fb'], ['#e9a3d6'], ['#96508c']]} />
    <R id="pBubble" c={[['#ffffff', 0.55], ['#ffffff', 0.12], ['#fff3d0', 0.42]]} r={0.75} />
    <R id="pLight" cx={0.5} cy={0.5} r={0.5} c={[['#fffbd8', 0.95], ['#ffe27a', 0.35], ['#ffd23a', 0]]} />
    <R id="pCool" cx={0.5} cy={0.5} r={0.5} c={[['#dff4ff', 0.8], ['#9bd0f0', 0.28], ['#9bd0f0', 0]]} />
    <G id="pSteel" c={['#f6fafc', '#b4c3cc', '#7b8d98', '#d3dde2']} />
    <G id="pSteelH" h c={['#dfe8ec', '#ffffff', '#93a5b0', '#c9d5db']} />
    <G id="pBrass" c={['#ffe9a0', '#e0a030', '#8d5712']} />
    <G id="pBrassH" h c={['#8d5712', '#ffe9a0', '#e0a030', '#7a4a0e']} />
    <G id="pBowl" h c={['#fffdf4', '#fbf0d8', '#d9c3a0', '#a98c6c']} />
    <R id="pMilk" cx={0.42} cy={0.35} c={[['#ffffff'], ['#fff6e0'], ['#ecd9b4']]} />
    <G id="pMilkDeep" c={['#fffaf0', '#fbeccb', '#e6c993']} />
    <G id="pWood" c={['#b9794a', '#8a5230', '#54301c']} />
    <R id="pDough" cx={0.4} cy={0.22} c={[['#fffbe8'], ['#f7dfae'], ['#d9a862']]} />
    <G id="pCrust" c={['#f2b25e', '#c97a2c', '#8a4a18']} />
    <G id="pWall" c={['#12253f', '#183a52', '#0f2236']} />
    <G id="pQuilt" h c={['#f2785e', '#d9503f', '#8f2c34']} />
    <R id="pSoil" c={[['#8a5a38'], ['#4a2c1a'], ['#24130b']]} />
    <G id="pPeel" c={['#ffe25a', '#f0b820', '#a87410']} />
    <G id="pIce" c={['#ffffff', '#bfe8f5', '#6fb4d0']} />
    <G id="pSalt" h c={['#f2fbff', '#cbe2f3', '#94b7d6']} />
    <G id="pSalt2" c={['#c8d9e8', '#8ba6c2']} />
    <R id="pDust" cx={0.42} cy={0.35} r={0.62} c={[['#ffffff', 0.95], ['#fff6e2', 0.7], ['#f0dcb8', 0]]} />
    <R id="pNight" cx={0.5} cy={0.46} r={0.72} c={[['#fff0cc'], ['#f3b780'], ['#8a5a92'], ['#3c2c74']]} />
    <R id="pEarth" c={[['#a8ecff'], ['#3f9fd8'], ['#134a86']]} />
  </defs>
);
/** a soft pool of light */
export const Pool: React.FC<{x: number; y: number; r: number; o?: number; cool?: boolean}> = ({x, y, r, o = 1, cool}) => (o <= 0 || r <= 0 ? null : <circle cx={x} cy={y} r={r} fill={cool ? 'url(#pCool)' : 'url(#pLight)'} opacity={cl(o)} />);

/* ---- faces shared by every small creature. Drawn around 0,0; about 40 wide ---- */
export type Feel = 'go' | 'joy' | 'shock' | 'sleep' | 'tired' | 'cold' | 'eat' | 'sour' | 'full' | 'sly' | 'angry' | 'burp';
const Mug: React.FC<{t: number; feel: Feel; seed: number; lx?: number; ly?: number; ink?: string; e?: number; cheek?: string}> = ({t, feel, seed, lx = 0, ly = 0, ink = INKY, e = 1, cheek = '#ff4f5e'}) => {
  const wide = feel === 'shock' ? 1.32 : 1,
    shut = feel === 'sleep' || feel === 'full' || blink(t, rnd(seed) * 2.2) > 0.55,
    j = feel === 'cold' ? sn(t, 0.09, seed) * 0.8 : 0,
    chew = Math.abs(sn(t, 0.36, rnd(seed)));
  return (
    <g strokeLinecap="round" strokeLinejoin="round" transform={`translate(${j} 0)`}>
      {[-1, 1].map((d) =>
        feel === 'sour' ? (
          <path key={d} d={`M${d * 13} -5L${d * 5} 0L${d * 13} 5`} stroke={ink} strokeWidth={3} fill="none" />
        ) : feel === 'joy' || feel === 'burp' ? (
          <path key={d} d={`M${d * 8.5 - 5} 2q5 -8 10 0`} stroke={ink} strokeWidth={3} fill="none" />
        ) : shut ? (
          <path key={d} d={`M${d * 8.5 - 5} -1q5 5 10 0`} stroke={ink} strokeWidth={3} fill="none" />
        ) : (
          <g key={d} transform={`translate(${d * 8.5} 0) scale(${e})`}>
            <ellipse rx={5.9 * wide} ry={7.2 * wide} fill="#fff" stroke={ink} strokeWidth={1.4} />
            <circle cx={lx * 2.4} cy={ly * 2.8 + 0.4} r={feel === 'shock' ? 2.6 : 3.7} fill={ink} />
            <circle cx={lx * 2.4 + 1.2} cy={ly * 2.8 - 1} r={1.2} fill="#fff" />
          </g>
        ),
      )}
      {(feel === 'cold' || feel === 'tired') && [-1, 1].map((d) => <path key={d} d={`M${d * 14} -9L${d * 5} -12.5`} stroke={ink} strokeWidth={2.6} />)}
      {(feel === 'angry' || feel === 'sly') && [-1, 1].map((d) => <path key={d} d={`M${d * 15} -13L${d * 3} -7`} stroke={ink} strokeWidth={3.4} />)}
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 14.5} cy={9} rx={feel === 'full' ? 5.6 : 3.8} ry={feel === 'full' ? 4.6 : 2.5} stroke="none" fill={cheek} opacity={cheek === '#ff4f5e' ? 0.42 : 0.8} />
      ))}
      {feel === 'joy' ? (
        <path d="M-7 8Q0 20 7 8Z" fill="#7c1f1a" stroke={ink} strokeWidth={1.8} />
      ) : feel === 'shock' ? (
        <ellipse cy={14} rx={3.4} ry={4.8} fill="#5c1512" stroke={ink} strokeWidth={1.4} />
      ) : feel === 'burp' ? (
        <ellipse cy={13} rx={7} ry={7.5} fill="#5c1512" stroke={ink} strokeWidth={1.8} />
      ) : feel === 'eat' ? (
        <ellipse cy={12} rx={6.4 - chew * 1.6} ry={1.8 + chew * 4.4} fill="#7c1f1a" stroke={ink} strokeWidth={1.8} />
      ) : feel === 'cold' ? (
        <g>
          <rect x={-7} y={8.5} width={14} height={6.6} rx={2.4} fill="#fff" stroke={ink} strokeWidth={1.8} />
          <path d="M-3.4 8.5v6.6M0 8.5v6.6M3.4 8.5v6.6" stroke={ink} strokeWidth={1.1} />
        </g>
      ) : feel === 'sour' ? (
        <g stroke={ink} strokeWidth={2.2} fill="#c03a3a">
          <circle cy={12} r={3.4} />
          <path d="M-7 8l3 2.4M7 8l-3 2.4M-7 16l3 -2.4M7 16l-3 -2.4" />
        </g>
      ) : (
        <path d={feel === 'tired' || feel === 'angry' ? 'M-6 14Q0 8 6 14' : feel === 'sly' ? 'M-6 10Q2 15 8 8' : feel === 'sleep' ? 'M-3 11.5h6' : 'M-6 9.5Q0 15.5 6 9.5'} stroke={ink} strokeWidth={2.8} fill="none" />
      )}
    </g>
  );
};
const Zs: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; c?: string}> = ({t, x, y, s = 1, seed = 0, c = '#fff'}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.36 + seed + i / 3) % 1;
      return (
        <Txt key={i} x={x + q * 46 * s + sn(t, 2, i) * 4 * s} y={y - q * 74 * s} s={(12 + q * 26) * s} o={Math.sin(q * Math.PI)} c={c}>
          z
        </Txt>
      );
    })}
  </g>
);
export {Zs};

/* ---- Lactobacillus: a rod-shaped worker in overalls and a small yellow helmet. y = the ground, h = how tall it stands ---- */
const UNIT = 96;
const Helm: React.FC<{y: number; k?: number; lit?: number; sil?: boolean; a?: number}> = ({y, k = 1, lit = 1, sil, a = 0}) => (
  <g transform={`translate(0 ${y}) rotate(${a}) scale(${k})`} stroke={sil ? '#0a1226' : INKY} strokeWidth={2.4} strokeLinejoin="round">
    <path d="M-20 3Q-20 -18 0 -18Q20 -18 20 3Z" fill={sil ? '#16223f' : 'url(#pHelm)'} />
    <path d="M-4 -18.5Q-5 -8 -4 2H4Q5 -8 4 -18.5Z" fill={sil ? '#16223f' : '#fff0a0'} strokeWidth={1.4} />
    <rect x={-25} y={0} width={50} height={6} rx={3} fill={sil ? '#16223f' : '#e39a12'} />
    <circle cy={-6} r={6} fill={lit > 0 ? '#fffbe0' : '#9fb0b8'} strokeWidth={1.8} />
    {lit > 0 && <circle cy={-6} r={26} fill="url(#pLight)" stroke="none" opacity={lit * 0.9} />}
  </g>
);
export type Pose = 'walk' | 'up' | 'carry' | 'hug' | 'salute' | 'wave' | 'hammer' | 'point' | 'out' | 'pull';
const HANDS: Record<Exclude<Pose, 'walk'>, [number, number, number, number]> = {
  up: [-34, -92, 34, -92],
  carry: [-20, -112, 20, -112],
  hug: [-17, -30, 17, -30],
  salute: [-28, -30, 21, -82],
  wave: [-30, -34, 38, -92],
  hammer: [-14, -40, 36, -58],
  point: [-24, -36, 46, -60],
  out: [22, -40, 40, -48],
  pull: [34, -52, 40, -44],
};
export type LactoProps = {
  t: number; x: number; y: number; h?: number; feel?: Feel; seed?: number; go?: number; pace?: number; look?: number; ly?: number; pose?: Pose; up?: number; a?: number; flip?: boolean;
  boss?: boolean; scarf?: boolean; cold?: number; sil?: boolean; ghost?: string; lamp?: number; hit?: number; sq?: number; helm?: number; load?: any; o?: number; bag?: boolean;
};
export const Lacto: React.FC<LactoProps> = ({
  t, x, y, h = 160, feel = 'go', seed = 0, go = 0, pace = 2, look = 0.4, ly = 0, pose = 'walk', up = 0, a = 0, flip, boss, scarf, cold = 0, sil, ghost, lamp = 1, hit = 0, sq = 0, helm = 1, load, o = 1, bag,
}) => {
  if (h <= 1 || o <= 0) return null;
  const k = h / UNIT,
    ph = (t * pace + rnd(seed * 3.3 + 1)) * Math.PI * 2,
    idle = 1 - go,
    bob = Math.abs(Math.sin(ph)) * 4 * go + (1 + sn(t, 1.7, rnd(seed))) * 0.9 * idle,
    dark = !!(sil || ghost),
    line = ghost || (sil ? '#0a1226' : INKY),
    skin = ghost || (sil ? '#16223f' : 'url(#pLacto)'),
    foot = (d: number): P => {
      const q = ph + (d > 0 ? Math.PI : 0);
      return [d * 8 + Math.sin(q) * 10 * go, -Math.max(0, Math.cos(q)) * 7 * go];
    },
    hand = (d: number): P => {
      if (pose === 'walk') return [d * 28 + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 7 * go, -32 - bob];
      const p = HANDS[pose],
        w = pose === 'up' || pose === 'wave' ? sn(t, 0.46, rnd(seed) + d * 0.2) * 5 : 0;
      return d < 0 ? [p[0] + (pose === 'up' ? w : 0), p[1] - bob] : [p[2] + w, p[3] - bob - (pose === 'hammer' ? hit * 34 : 0)];
    };
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      {!ghost && <ellipse cy={1} rx={24 * k * (1 - cl(up / 260) * 0.5)} ry={5 * k} fill="#2a1408" opacity={0.32 * (1 - cl(up / 500))} />}
      <g transform={`translate(0 ${-up}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.2)} ${k * (1 - sq * 0.2)})`} strokeLinejoin="round" strokeLinecap="round">
        {bag && (
          <g stroke={INKY} strokeWidth={2} transform={`translate(-31 ${-19 - bob}) rotate(${sn(t, 0.5) * 6 * go})`}>
            <path d="M-6 -2q6 -9 12 0" fill="none" />
            <rect x={-12} y={-2} width={24} height={17} rx={3} fill="#8a5230" />
            <path d="M-12 6h24" stroke="#ffd23a" />
          </g>
        )}
        {[-1, 1].map((d) => {
          const [fx, fy] = foot(d);
          return (
            <g key={d}>
              <path d={`M${d * 8} ${-16 - bob}Q${(d * 8 + fx) / 2 + 3 * go} ${-9 + fy / 2} ${fx} ${fy - 4}`} stroke={line} strokeWidth={6} fill="none" />
              <path d={`M${fx - 6} ${fy}Q${fx - 6} ${fy - 9} ${fx + 2} ${fy - 9}Q${fx + 12} ${fy - 7} ${fx + 12} ${fy}Z`} fill={dark ? skin : '#ffd23a'} stroke={line} strokeWidth={2} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-bob})`}>
          <rect x={-20} y={-78} width={40} height={66} rx={20} fill={skin} stroke={line} strokeWidth={2.8} />
          {!dark && cold > 0 && <rect x={-20} y={-78} width={40} height={66} rx={20} fill="url(#pCold)" stroke={line} strokeWidth={2.8} opacity={cold} />}
          {!dark && (
            <g>
              <path d="M-19 -33H19V-32A19 19 0 0 1 -19 -32Z" fill="url(#pOver)" stroke={INKY} strokeWidth={2} />
              <rect x={-6} y={-30} width={12} height={9} rx={2} fill="#7cc3da" stroke={INKY} strokeWidth={1.4} />
              <path d="M-15 -60Q-16 -46 -15 -38" stroke="#fff" strokeWidth={4} opacity=".5" fill="none" />
            </g>
          )}
          {sil && !ghost && [-1, 1].map((d) => blink(t, rnd(seed) * 2) < 0.5 && <ellipse key={d} cx={d * 8.5 + look * 2} cy={-57} rx={4.4} ry={5.6} fill="#ffe9a0" />)}
          {!dark && (
            <g transform="translate(0 -57)">
              <Mug t={t} feel={feel} seed={seed} lx={look} ly={ly} />
            </g>
          )}
          {!dark && feel === 'cold' && <path d="M-2 -47l2 9l2 -9z" fill="#c9f0ff" stroke="#4f93b0" strokeWidth={1} />}
          {boss && !dark && (
            <g>
              <path d="M0 -50Q-6 -55 -15 -49Q-19 -45 -21 -49Q-19 -41 -10 -42Q-3 -43 0 -47Q3 -43 10 -42Q19 -41 21 -49Q19 -45 15 -49Q6 -55 0 -50Z" fill="#4a1f12" stroke={INKY} strokeWidth={1} />
              <path d="M-12 -34L0 -25L12 -34" stroke="#fff" strokeWidth={2} fill="none" />
              <rect x={-4} y={-27} width={11} height={7} rx={3} fill="url(#pHelm)" stroke={INKY} strokeWidth={1.4} />
            </g>
          )}
          {helm > 0 && <Helm y={-72} k={0.88 * helm} lit={ghost ? 0 : lamp} sil={dark} a={sn(t, 1.9, rnd(seed)) * 2 - 3} />}
          {scarf && (
            <g stroke={NAVY} strokeWidth={2}>
              <path d={`M13 -36q${10 + sn(t, 0.7, seed) * 3} 6 ${8 + sn(t, 0.7, seed) * 4} 24l-11 -1q2 -10 -5 -20z`} fill="#2fa7a8" />
              <rect x={-23} y={-43} width={46} height={11} rx={5.5} fill="#3fc0c0" />
              <path d="M-12 -43v11M0 -43v11M12 -43v11" stroke="#fff" strokeWidth={3.4} />
            </g>
          )}
        </g>
        {[-1, 1].map((d) => {
          const [hx, hy] = hand(d);
          return (
            <g key={d}>
              <path d={`M${d * 18} ${-42 - bob}Q${mix(d * 18, hx, 0.5) + d * 7} ${mix(-42 - bob, hy, 0.5) + 4} ${hx} ${hy}`} stroke={line} strokeWidth={5.4} fill="none" />
              {pose === 'hammer' && d > 0 && (
                <g transform={`translate(${hx} ${hy}) rotate(${40 - hit * 100})`} stroke={line} strokeWidth={2.2}>
                  <rect x={-3} y={-40} width={6} height={50} rx={3} fill={dark ? skin : 'url(#pWood)'} />
                  <rect x={-16} y={-52} width={32} height={16} rx={4} fill={dark ? skin : 'url(#pSteel)'} />
                </g>
              )}
              <circle cx={hx} cy={hy} r={6} fill={dark ? skin : '#fff'} stroke={line} strokeWidth={2} />
            </g>
          );
        })}
        {load && <g transform={`translate(0 ${-114 - bob})`}>{load}</g>}
      </g>
      {feel === 'sleep' && !dark && <Zs t={t} x={16 * k} y={-86 * k} s={k * 0.42} seed={rnd(seed)} />}
    </g>
  );
};
/** one worker becomes two equal ones. p 0..1; they end at x + dx0 and x + dx1 */
export const Splitter: React.FC<{t: number; x: number; y: number; h: number; p: number; dx0: number; dx1: number; seed?: number; feel?: Feel; boss?: boolean}> = ({t, x, y, h, p, dx0, dx1, seed = 0, feel = 'joy', boss}) => {
  const k = h / UNIT;
  if (p <= 0) return <Lacto t={t} x={x} y={y} h={h} seed={seed} feel={feel} boss={boss} />;
  if (p >= 0.6) {
    const q = eio(cl((p - 0.6) / 0.4));
    return (
      <g>
        <Lacto t={t} x={x + dx0 * q} y={y} h={h} seed={seed} feel={feel} sq={Math.sin(cl((p - 0.6) / 0.4) * Math.PI) * 0.4} helm={popIn(p, 0.6, 0.2)} pose="up" />
        <Lacto t={t} x={x + dx1 * q} y={y} h={h} seed={seed + 0.5} feel="joy" up={mix(66 * k, 0, q) + Math.sin(q * Math.PI) * 60 * k} a={Math.sin(q * Math.PI) * 14} pose="up" boss={boss} />
      </g>
    );
  }
  const g = eio(cl(p / 0.42)),
    q = eio(cl((p - 0.18) / 0.4)),
    H = 66 * (1 + g),
    wob = Math.sin(p * 60) * 0.03 * (1 - q),
    b = -12,
    T = b - H,
    m = b - H / 2,
    off = Math.min(20, H / 2 - 20.01),
    w = 20 * (1 - 0.86 * q);
  const side = (d: number, up: boolean) =>
    up ? `L${d * 20} ${m + off}Q${d * 20} ${m + off * 0.25} ${d * w} ${m}Q${d * 20} ${m - off * 0.25} ${d * 20} ${m - off}L${d * 20} ${T + 20}` : `L${d * 20} ${m - off}Q${d * 20} ${m - off * 0.25} ${d * w} ${m}Q${d * 20} ${m + off * 0.25} ${d * 20} ${m + off}L${d * 20} ${b - 20}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${k * (1 - 0.08 * g + wob)} ${k * (1 - wob)})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={1} rx={24} ry={5} fill="#2a1408" opacity={0.32} />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 8} -16L${d * 9} -4`} stroke={INKY} strokeWidth={6} />
          <path d={`M${d * 9 - 6} 0q0 -9 8 -9q10 2 10 9z`} fill="#ffd23a" stroke={INKY} strokeWidth={2} />
          <path d={`M${d * 18} ${T + 36}Q${d * 34} ${T + 30} ${d * (36 + sn(t, 0.3, d) * 3)} ${T + 10}`} stroke={INKY} strokeWidth={5.4} fill="none" />
          <circle cx={d * (36 + sn(t, 0.3, d) * 3)} cy={T + 10} r={6} fill="#fff" stroke={INKY} strokeWidth={2} />
          <g opacity={q}>
            <path d={`M${d * 18} -42Q${d * 30} -40 ${d * 32} -50`} stroke={INKY} strokeWidth={5.4} fill="none" />
            <circle cx={d * 32} cy={-50} r={6} fill="#fff" stroke={INKY} strokeWidth={2} />
          </g>
        </g>
      ))}
      <path d={`M-20 ${b - 20}${side(-1, true)}A20 20 0 0 1 20 ${T + 20}${side(1, false)}A20 20 0 0 1 -20 ${b - 20}Z`} fill="url(#pLacto)" stroke={INKY} strokeWidth={2.8} />
      <path d="M-19 -33H19V-32A19 19 0 0 1 -19 -32Z" fill="url(#pOver)" stroke={INKY} strokeWidth={2} />
      <path d={`M-19 ${m - 21}H19V${m - 20}A19 19 0 0 1 -19 ${m - 20}Z`} fill="url(#pOver)" stroke={INKY} strokeWidth={2} opacity={q} />
      <g transform={`translate(0 ${T + 21})`}>
        <Mug t={t} feel={q > 0.5 ? 'joy' : 'shock'} seed={seed} />
        {boss && <path transform="translate(0 57)" d="M0 -50Q-6 -55 -15 -49Q-19 -45 -21 -49Q-19 -41 -10 -42Q-3 -43 0 -47Q3 -43 10 -42Q19 -41 21 -49Q19 -45 15 -49Q6 -55 0 -50Z" fill="#4a1f12" stroke={INKY} strokeWidth={1} />}
      </g>
      <g transform="translate(0 -57)" opacity={cl(q * 2 - 0.6)}>
        <Mug t={t} feel="joy" seed={seed + 3} />
      </g>
      <Helm y={T + 6} k={0.88} />
    </g>
  );
};
/** rows of workers on a floor. show, hop and mood depend on where each one stands */
export const Crew: React.FC<{
  t: number; rows?: [number, number, number][]; x?: number; show?: (x: number, row: number, seed: number) => number; hop?: (x: number, row: number, seed: number) => number; mood?: (x: number, seed: number) => Feel; feel?: Feel; go?: number; pace?: number; pose?: (x: number, seed: number) => Pose; look?: (x: number) => number; ly?: number; clear?: [number, number]; x0?: number; x1?: number; more?: Partial<LactoProps>;
}> = ({t, rows = [[900, 104, 76], [950, 140, 104], [1024, 190, 150]], x = 0, show, hop, mood, feel = 'go', go = 0, pace = 2, pose, look, ly, clear, x0 = -160, x1 = 2080, more}) => (
  <g>
    {rows.map(([y, h, gap], w) => {
      const off = x + (w * gap) / 2.6,
        i0 = Math.ceil((x0 - off) / gap);
      return (
        <g key={w}>
          {[...Array(Math.max(0, Math.floor((x1 - off) / gap) - i0 + 1))].map((_, n) => {
            const i = i0 + n,
              seed = i * 1.7 + w * 31,
              sx = i * gap + off + (rnd(seed) - 0.5) * gap * 0.3;
            if (clear && w === rows.length - 1 && sx > clear[0] && sx < clear[1]) return null;
            const s = show ? show(sx, w, seed) : 1;
            return s <= 0.02 ? null : (
              <Lacto key={i} t={t} x={sx} y={y + (rnd(seed * 2) - 0.5) * 16} h={h * s * (0.94 + rnd(seed * 5) * 0.14)} seed={seed} feel={mood ? mood(sx, seed) : feel} go={go} pace={pace * (0.9 + rnd(seed * 7) * 0.2)} up={hop ? hop(sx, w, seed) : 0} pose={pose ? pose(sx, seed) : 'walk'} look={look ? look(sx) : 0.4} ly={ly} {...more} />
            );
          })}
        </g>
      );
    })}
  </g>
);

/* ---- yeast: a round, budding baker ---- */
export const Yeast: React.FC<{t: number; x: number; y: number; r?: number; feel?: Feel; seed?: number; bud?: number; go?: number; look?: number; ly?: number; up?: number; a?: number; pose?: 'walk' | 'up' | 'eat'; puff?: number; flip?: boolean}> = ({
  t, x, y, r = 80, feel = 'go', seed = 0, bud = 0.5, go = 0, look = 0.3, ly = 0, up = 0, a = 0, pose = 'walk', puff = 0, flip,
}) => {
  if (r <= 1) return null;
  const k = r / 34,
    ph = (t * 1.8 + rnd(seed)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 4 * go + (1 + sn(t, 1.9, rnd(seed))) * (1 - go),
    b = bud * (1 + sn(t, 1.3, seed) * 0.05);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={1} rx={30 * k} ry={6 * k} fill="#3a1a08" opacity={0.3 * (1 - cl(up / 400))} />
      <g transform={`translate(0 ${-up}) rotate(${a}) scale(${flip ? -k : k} ${k})`}>
        {[-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * 12 + Math.sin(q) * 9 * go,
            fy = -Math.max(0, Math.cos(q)) * 6 * go;
          return (
            <g key={d}>
              <path d={`M${d * 12} ${-16 - bob}L${fx} ${fy - 4}`} stroke={NAVY} strokeWidth={6} />
              <path d={`M${fx - 6} ${fy}q0 -9 8 -9q10 2 10 9z`} fill="#fff" stroke={NAVY} strokeWidth={2} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-46 - bob}) scale(${1 + puff * 0.13 + sn(t, 2.3, seed) * 0.012})`}>
          {b > 0.02 && (
            <g transform={`translate(${24 + 13 * b} ${-14 - 8 * b}) scale(${b})`}>
              <circle r={22} fill="url(#pYeast)" stroke={NAVY} strokeWidth={2.8 / Math.max(0.5, b)} />
              <g transform="translate(1 -1) scale(.74)">
                <Mug t={t} feel={b > 0.8 ? 'joy' : 'sleep'} seed={seed + 9} ink={NAVY} cheek="#ffa3ad" />
              </g>
            </g>
          )}
          <circle r={34} fill="url(#pYeast)" stroke={NAVY} strokeWidth={3} />
          {b > 0.02 && b < 0.97 && <path d={`M22 ${-24 + 4 * b}Q30 -16 ${31} ${-7 + 4 * b}`} stroke="#bff4ec" strokeWidth={2.4} fill="none" opacity=".8" />}
          <ellipse cx={-14} cy={-19} rx={8} ry={4.6} fill="#fff" opacity=".65" transform="rotate(-32 -14 -19)" />
          <g transform="translate(-3 0) scale(1.12)">
            <Mug t={t} feel={feel} seed={seed} lx={look} ly={ly} ink={NAVY} cheek="#ffa3ad" />
          </g>
          <g transform={`translate(-9 -30) rotate(${-14 + sn(t, 1.6, seed) * 3})`} stroke={NAVY} strokeWidth={2.4} fill="#fff">
            <path d="M-14 0V-9Q-26 -11 -22 -22Q-18 -31 -9 -27Q-5 -36 4 -32Q12 -36 16 -27Q27 -28 25 -17Q23 -9 14 -9V0Z" />
            <path d="M-14 -3H14" stroke="#c8dfe6" />
          </g>
        </g>
        {[-1, 1].map((d) => {
          const hx = pose === 'up' ? d * 44 : pose === 'eat' ? d * 14 : d * 42,
            hy = (pose === 'up' ? -88 + sn(t, 0.5, d + seed) * 4 : pose === 'eat' ? -28 : -34 + sn(t, 1.2, d + seed) * 2) - bob;
          return (
            <g key={d}>
              <path d={`M${d * 30} ${-42 - bob}Q${d * 44} ${mix(-42, hy, 0.4)} ${hx} ${hy}`} stroke={NAVY} strokeWidth={5.4} fill="none" />
              <circle cx={hx} cy={hy} r={6} fill="#fff" stroke={NAVY} strokeWidth={2} />
            </g>
          );
        })}
      </g>
    </g>
  );
};
/** a bubble of carbon dioxide */
export const Bubble: React.FC<{t: number; x: number; y: number; r: number; seed?: number; o?: number; name?: boolean}> = ({t, x, y, r, seed = 0, o = 1, name = true}) =>
  r <= 1 ? null : (
    <g transform={`translate(${x} ${y}) scale(${(1 + sn(t, 0.9, seed) * 0.03) * r} ${(1 - sn(t, 0.9, seed) * 0.03) * r})`} opacity={o}>
      <circle r={1} fill="url(#pBubble)" stroke="#fff" strokeWidth={0.05} />
      <circle r={1.03} fill="none" stroke="#a5602a" strokeWidth={0.035} opacity=".75" />
      <path d="M-.72 -.32A.8 .8 0 0 1 -.24 -.75" stroke="#fff" strokeWidth={0.12} fill="none" strokeLinecap="round" />
      <circle cx={0.5} cy={0.55} r={0.08} fill="#fff" />
      {name && (
        <g stroke="#7a3a12" strokeWidth={0.07} style={{paintOrder: 'stroke'}}>
          <Txt x={-0.1} y={0.18} s={0.56}>
            CO
          </Txt>
          <Txt x={0.47} y={0.32} s={0.34}>
            2
          </Txt>
        </g>
      )}
    </g>
  );

/* ---- food and products ---- */
/** a glowing globe of milk sugar. bites: how many mouthfuls are gone */
export const Globe: React.FC<{t: number; x: number; y: number; r: number; seed?: number; bites?: number; o?: number; glow?: number}> = ({t, x, y, r, seed = 0, bites = 0, o = 1, glow = 1}) => {
  if (r <= 1 || bites >= 8) return null;
  const id = `bite${Math.round(seed * 100)}`,
    n = Math.ceil(bites);
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.6, seed) * 4})`} opacity={o}>
      <circle r={r * 2.3} fill="url(#pLight)" opacity={(0.5 + 0.12 * sn(t, 1.7, seed)) * glow * (1 - bites / 9)} />
      {n > 0 && (
        <mask id={id} maskUnits="userSpaceOnUse" x={-r * 1.3} y={-r * 1.3} width={r * 2.6} height={r * 2.6}>
          <rect x={-r * 1.3} y={-r * 1.3} width={r * 2.6} height={r * 2.6} fill="#fff" />
          {[...Array(n)].map((_, i) => {
            const g = [0.2, 2.9, 1.2, 2.1, -0.5, 3.8, 5, 1.6][i],
              q = i < n - 1 ? 1 : back(cl(bites - (n - 1)));
            return <circle key={i} cx={Math.cos(g) * r * (1 - i * 0.06)} cy={Math.sin(g) * r * (1 - i * 0.06)} r={r * 0.5 * q} fill="#000" />;
          })}
        </mask>
      )}
      <g mask={n > 0 ? `url(#${id})` : undefined}>
        <circle r={r} fill="url(#pGlobe)" stroke="#8a4a0c" strokeWidth={r * 0.05 + 1} />
        <ellipse cx={-r * 0.36} cy={-r * 0.45} rx={r * 0.26} ry={r * 0.14} fill="#fff" opacity=".9" transform={`rotate(-32 ${-r * 0.36} ${-r * 0.45})`} />
        <path d={`M${r * 0.75} ${r * 0.1}A${r * 0.76} ${r * 0.76} 0 0 1 ${r * 0.1} ${r * 0.75}`} stroke="#fff3b0" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" opacity=".8" />
      </g>
      <Spark x={r * 0.6} y={-r * 0.7} r={r * 0.3 * Math.abs(sn(t, 1.9, seed))} />
    </g>
  );
};
/** a sour drop of lactic acid */
export const Acid: React.FC<{t: number; x: number; y: number; r: number; seed?: number; a?: number; face?: boolean; o?: number; feel?: Feel}> = ({t, x, y, r, seed = 0, a = 0, face = true, o = 1, feel = 'sour'}) =>
  r <= 1 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 24})`} opacity={o}>
      <circle r={42} fill="#d8f25a" opacity={0.14 + 0.05 * sn(t, 1, seed)} />
      <path d="M0 -40C7 -24 24 -10 24 6A24 24 0 0 1 -24 6C-24 -10 -7 -24 0 -40Z" fill="url(#pAcid)" stroke="#3c5608" strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M-15 0Q-15 -10 -8 -18" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity=".8" />
      {face && (
        <g transform="translate(0 1) scale(.86)">
          <Mug t={t} feel={feel} seed={seed} ink="#2f4406" />
        </g>
      )}
    </g>
  );

/* ---- the bowl. x, y = where it stands, w = its width. set = 0 liquid milk, 1 firm curd ---- */
export const BH = 0.52;
export const Bowl: React.FC<{t: number; x: number; y: number; w: number; milk?: number; set?: number; steam?: number; lid?: number; lidX?: number; lidY?: number; lidA?: number; glow?: number; inside?: any; jig?: number; tilt?: number}> = ({
  t, x, y, w, milk = 1, set = 0, steam = 0, lid = 0, lidX = 0, lidY = 0, lidA = 0, glow = 0, inside, jig = 0, tilt = 0,
}) => {
  const a = w / 2,
    H = w * BH,
    ry = a * 0.25,
    id = `bw${Math.round(x)}_${Math.round(w)}`,
    level = mix(H * 0.75, a * 0.07, milk);
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`} strokeLinejoin="round">
      <ellipse cx={a * 0.12} cy={2} rx={a * 0.8} ry={a * 0.1} fill="#0a0c18" opacity=".4" />
      {steam > 0 &&
        [0, 1, 2].map((i) => {
          const q = (t * 0.32 + i / 3) % 1,
            X = (i - 1) * a * 0.42;
          return <path key={i} d={`M${X} ${-H - q * w * 0.5}q${sn(t, 1.7, i) * 26} ${-w * 0.1} 0 ${-w * 0.2}q${-sn(t, 1.7, i) * 26} ${-w * 0.1} 0 ${-w * 0.2}`} stroke="#fff" strokeWidth={w * 0.035} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.55 * steam} />;
        })}
      <clipPath id={id}>
        <path d={`M${-a} ${-H - 900}H${a}V${-H}A${a} ${ry} 0 0 1 ${-a} ${-H}Z`} />
      </clipPath>
      <ellipse cy={-H} rx={a} ry={ry} fill="#cdb48e" stroke={INKY} strokeWidth={w * 0.014} />
      <ellipse cy={-H + a * 0.03} rx={a * 0.93} ry={ry * 0.86} fill="#b89a72" />
      <g clipPath={`url(#${id})`}>
        {milk > 0.02 && (
          <g transform={`translate(0 ${-H + level})`}>
            <ellipse rx={a * 0.92 * (0.75 + 0.25 * milk)} ry={ry * 0.86} fill="url(#pMilk)" stroke="#d8bd8c" strokeWidth={w * 0.006} />
            {set < 0.5
              ? [0, 1].map((i) => {
                  const q = (t * 0.4 + i / 2) % 1;
                  return <ellipse key={i} rx={a * 0.85 * q} ry={ry * 0.8 * q} fill="none" stroke="#fff" strokeWidth={w * 0.012} opacity={1 - q} />;
                })
              : [0, 1, 2].map((i) => (
                  <path key={i} d={`M${-a * (0.5 - i * 0.16)} ${ry * (-0.25 + i * 0.26) + jig * sn(t, 0.22, i * 0.2) * 5}q${a * 0.3} ${-ry * 0.3} ${a * (0.7 - i * 0.12)} ${ry * 0.05}`} stroke="#d9c296" strokeWidth={w * 0.012} fill="none" strokeLinecap="round" />
                ))}
          </g>
        )}
        {inside}
      </g>
      {glow > 0 && <ellipse cy={-H} rx={a * 1.5} ry={ry * 3} fill="url(#pLight)" opacity={glow} />}
      <path d={`M${-a} ${-H}A${a} ${ry} 0 0 0 ${a} ${-H}Q${a * 0.96} ${-H * 0.26} ${a * 0.46} ${-H * 0.05}L${a * 0.42} 0H${-a * 0.42}L${-a * 0.46} ${-H * 0.05}Q${-a * 0.96} ${-H * 0.26} ${-a} ${-H}Z`} fill="url(#pBowl)" stroke={INKY} strokeWidth={w * 0.016} />
      <path d={`M${-a * 0.955} ${-H * 0.72}A${a * 0.955} ${ry} 0 0 0 ${a * 0.955} ${-H * 0.72}L${a * 0.9} ${-H * 0.56}A${a * 0.9} ${ry} 0 0 1 ${-a * 0.9} ${-H * 0.56}Z`} fill="#2f86a8" opacity=".9" />
      <path d={`M${-a * 0.8} ${-H * 0.6}Q${-a * 0.7} ${-H * 0.25} ${-a * 0.42} ${-H * 0.14}`} stroke="#fff" strokeWidth={w * 0.026} fill="none" strokeLinecap="round" opacity=".75" />
      {lid > 0 && (
        <g transform={`translate(${lidX} ${-H + lidY}) rotate(${lidA})`} opacity={lid} stroke={NAVY} strokeWidth={w * 0.014}>
          <path d={`M${-a * 1.07} 0Q${-a * 0.9} ${-a * 0.52} 0 ${-a * 0.56}Q${a * 0.9} ${-a * 0.52} ${a * 1.07} 0A${a * 1.07} ${ry * 1.05} 0 0 1 ${-a * 1.07} 0Z`} fill="url(#pSteelH)" />
          <path d={`M${-a * 0.8} ${-a * 0.16}Q${-a * 0.6} ${-a * 0.42} ${-a * 0.2} ${-a * 0.46}`} stroke="#fff" strokeWidth={w * 0.03} fill="none" strokeLinecap="round" />
          <circle cy={-a * 0.64} r={a * 0.13} fill="url(#pBrass)" />
        </g>
      )}
    </g>
  );
};

/** a big spoon seen from the side: the crew's lift, bus and spaceship. Its handle rises to the right */
export const Ship: React.FC<{t: number; x: number; y: number; w: number; a?: number; lights?: number; jet?: number; back?: any; children?: any; flip?: boolean; curd?: boolean}> = ({t, x, y, w, a = 0, lights = 0, jet = 0, back: rear, children, flip, curd = true}) => {
  const q = w / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -1 : 1} 1)`} strokeLinejoin="round">
      {jet > 0 &&
        [-0.5, 0, 0.5].map((d, i) => {
          const f = (0.7 + 0.3 * Math.abs(sn(t, 0.11, i * 0.3))) * jet;
          return (
            <g key={i}>
              <path d={`M${d * q - q * 0.09} ${q * 0.3}Q${d * q} ${q * (0.5 + 0.9 * f)} ${d * q + q * 0.09} ${q * 0.3}Z`} fill="#fff" opacity=".85" />
              <circle cx={d * q} cy={q * 0.42} r={q * 0.34 * f} fill="url(#pLight)" />
            </g>
          );
        })}
      <path d={`M${q * 0.86} ${-q * 0.06}Q${q * 1.3} ${-q * 0.1} ${q * 1.7} ${-q * 0.62}L${q * 4.6} ${-q * 3.4}L${q * 4.8} ${-q * 3.2}L${q * 1.86} ${-q * 0.4}Q${q * 1.4} ${q * 0.16} ${q * 0.8} ${q * 0.16}Z`} fill="url(#pSteel)" stroke={NAVY} strokeWidth={w * 0.009} />
      <ellipse rx={q} ry={q * 0.17} fill="#8fa1ac" stroke={NAVY} strokeWidth={w * 0.009} />
      {curd && <path d={`M${-q * 0.93} 0Q${-q * 0.86} ${-q * 0.17} ${-q * 0.6} ${-q * 0.15}Q${-q * 0.42} ${-q * 0.3} ${-q * 0.1} ${-q * 0.2}Q${q * 0.12} ${-q * 0.32} ${q * 0.4} ${-q * 0.18}Q${q * 0.72} ${-q * 0.22} ${q * 0.93} 0Q${q * 0.5} ${q * 0.16} 0 ${q * 0.16}Q${-q * 0.5} ${q * 0.16} ${-q * 0.93} 0Z`} fill="url(#pMilk)" stroke="#b89a6a" strokeWidth={w * 0.006} />}
      {rear}
      {children}
      <path d={`M${-q} 0A${q} ${q * 0.17} 0 0 0 ${q} 0Q${q * 0.8} ${q * 0.42} 0 ${q * 0.44}Q${-q * 0.8} ${q * 0.42} ${-q} 0Z`} fill="url(#pSteel)" stroke={NAVY} strokeWidth={w * 0.009} />
      <path d={`M${-q * 0.8} ${q * 0.17}Q${-q * 0.5} ${q * 0.33} ${-q * 0.05} ${q * 0.35}`} stroke="#fff" strokeWidth={w * 0.014} fill="none" strokeLinecap="round" opacity=".9" />
      {lights > 0 &&
        [-0.72, -0.36, 0, 0.36, 0.72].map((d, i) => {
          const on = Math.floor(t * 7) % 5 === i ? 1 : 0.35;
          return (
            <g key={i} opacity={lights}>
              <circle cx={d * q} cy={q * (0.27 - d * d * 0.12)} r={q * 0.045} fill={i % 2 ? '#7ff0e0' : '#ffd23a'} stroke={NAVY} strokeWidth={2} />
              <circle cx={d * q} cy={q * (0.27 - d * d * 0.12)} r={q * 0.18} fill="url(#pLight)" opacity={on} />
            </g>
          );
        })}
    </g>
  );
};

/* ---- the microbes that make us ill, and the ones in the soil ---- */
export const Germ: React.FC<{t: number; x: number; y: number; r: number; seed?: number; feel?: Feel; a?: number; o?: number; go?: number}> = ({t, x, y, r, seed = 0, feel = 'angry', a = 0, o = 1, go = 0}) => {
  if (r <= 1 || o <= 0) return null;
  const n = 11;
  return (
    <g transform={`translate(${x} ${y - Math.abs(sn(t, 0.7, seed)) * 6 * go}) rotate(${a + sn(t, 1.4, seed) * 5}) scale(${r / 30})`} opacity={o} stroke="#1f0f30" strokeLinejoin="round" strokeLinecap="round">
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * Math.PI * 2 + 0.2,
          l = 39 + 4 * sn(t, 0.8, i * 0.37 + seed);
        return (
          <g key={i}>
            <path d={`M${Math.cos(g) * 24} ${Math.sin(g) * 24}L${Math.cos(g) * l} ${Math.sin(g) * l}`} strokeWidth={5} />
            <circle cx={Math.cos(g) * l} cy={Math.sin(g) * l} r={4.6} fill="#b7e04a" strokeWidth={2} />
          </g>
        );
      })}
      <path d="M-29 4Q-33 -20 -10 -28Q16 -34 27 -12Q34 10 16 25Q-8 34 -22 20Q-28 14 -29 4Z" fill="url(#pGerm)" strokeWidth={3} />
      <circle cx={-17} cy={15} r={3.6} fill="#4c2c66" strokeWidth={0} />
      <circle cx={19} cy={13} r={4.6} fill="#4c2c66" strokeWidth={0} />
      <g transform="translate(0 -5)">
        <Mug t={t} feel={feel} seed={seed} ink="#1f0f30" lx={0.3} />
      </g>
    </g>
  );
};
/** kind 'rot' works on peels in the soil; kind 'bean' lives on the roots of beans */
export const Soily: React.FC<{t: number; x: number; y: number; r: number; kind: 'rot' | 'bean'; seed?: number; feel?: Feel; up?: number; pose?: 'walk' | 'up'; go?: number; look?: number; ly?: number}> = ({t, x, y, r, kind, seed = 0, feel = 'go', up = 0, pose = 'walk', go = 0, look = 0.3, ly = 0}) => {
  if (r <= 1) return null;
  const ink = kind === 'rot' ? '#26330a' : '#4a1c42',
    ph = (t * 2 + rnd(seed)) * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y - up}) scale(${r / 26})`} stroke={ink} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => {
        const hy = pose === 'up' ? -62 + sn(t, 0.4, d + seed) * 4 : -20;
        return (
          <g key={d}>
            <path d={`M${d * 9} -10L${d * 9 + Math.sin(ph + d) * 5 * go} -2`} strokeWidth={6} />
            <path d={`M${d * 24} -32Q${d * 36} ${mix(-32, hy, 0.4)} ${d * 34} ${hy}`} strokeWidth={5} fill="none" />
            <circle cx={d * 34} cy={hy} r={5} fill="#fff" strokeWidth={2} />
          </g>
        );
      })}
      <g transform={`translate(0 ${-32 - Math.abs(Math.sin(ph)) * 3 * go}) scale(${1 + sn(t, 1.6, seed) * 0.02})`}>
        <ellipse rx={kind === 'rot' ? 29 : 25} ry={kind === 'rot' ? 23 : 27} fill={kind === 'rot' ? 'url(#pRot)' : 'url(#pBean)'} strokeWidth={3} />
        <ellipse cx={-11} cy={-12} rx={7} ry={4} fill="#fff" opacity=".6" stroke="none" transform="rotate(-28 -11 -12)" />
        <Mug t={t} feel={feel} seed={seed} ink={ink} lx={look} ly={ly} />
        {kind === 'rot' ? (
          <path d="M-20 -14Q-16 -38 12 -36Q30 -34 28 -46Q36 -26 20 -14Q0 -22 -20 -14Z" fill="#d9772c" strokeWidth={2.4} />
        ) : (
          <g strokeWidth={2.4}>
            <path d={`M0 -26Q-1 -34 ${sn(t, 1.4, seed) * 3} -40`} fill="none" />
            <path d={`M${sn(t, 1.4, seed) * 3} -40q-16 -12 -22 2q12 8 22 -2zM${sn(t, 1.4, seed) * 3} -40q16 -14 23 0q-11 9 -23 0z`} fill="#6fc04a" />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---- the crowd in a drop of water ---- */
export type PondKind = 'slipper' | 'blob' | 'spiral' | 'bell' | 'boat' | 'ball';
export const Pond: React.FC<{t: number; x: number; y: number; r: number; kind: PondKind; seed?: number; a?: number; lx?: number; ly?: number; feel?: Feel}> = ({t, x, y, r, kind, seed = 0, a = 0, lx = 0, ly = 0, feel = 'go'}) => {
  if (r <= 1) return null;
  const ink = '#0c3a3e';
  const face = (s = 1, fx = 0, fy = 0) => (
    <g transform={`translate(${fx} ${fy}) scale(${s})`}>
      <Mug t={t} feel={feel} seed={seed} ink={ink} lx={lx} ly={ly} e={1.15} cheek="#ffb0a0" />
    </g>
  );
  const hair = (n: number, rx: number, ry: number) =>
    [...Array(n)].map((_, i) => {
      const g = (i / n) * Math.PI * 2,
        w = Math.sin(t * 13 - i * 0.9) * 0.18;
      return <path key={i} d={`M${Math.cos(g) * rx} ${Math.sin(g) * ry}L${Math.cos(g + w) * (rx + 9)} ${Math.sin(g + w) * (ry + 9)}`} stroke="#c9fff0" strokeWidth={2.2} />;
    });
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3.1, seed) * 6}) scale(${r / 40})`} stroke={ink} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
      {kind === 'slipper' && (
        <g>
          {hair(34, 62, 27)}
          <path d="M-62 2Q-58 -26 -14 -27Q40 -28 60 -10Q68 4 52 16Q20 30 -20 26Q-58 24 -62 2Z" fill="#8fe0c8" fillOpacity=".92" />
          <circle cx={-34} cy={4} r={9} fill="#d8fff0" strokeWidth={2} />
          <ellipse cx={-10} cy={12} rx={12} ry={6} fill="#4fb09c" strokeWidth={2} />
          {face(1, 26, -4)}
        </g>
      )}
      {kind === 'blob' && (
        <g>
          <path d={(() => {
            const p = [...Array(9)].map((_, i) => {
              const g = (i / 9) * Math.PI * 2,
                q = 40 + 12 * Math.sin(t * 1.8 + i * 2.1 + seed * 5) + (i % 2 ? 9 : -5);
              return [Math.cos(g) * q, Math.sin(g) * q * 0.86];
            });
            const m = (i: number) => [(p[i % 9][0] + p[(i + 1) % 9][0]) / 2, (p[i % 9][1] + p[(i + 1) % 9][1]) / 2];
            return `M${m(8)}` + p.map((q, i) => `Q${q} ${m(i)}`).join('') + 'Z';
          })()} fill="#f7c9a0" fillOpacity=".92" />
          <circle cx={-16} cy={16} r={8} fill="#e08a6a" strokeWidth={2} />
          {face(1.1, 2, -8)}
        </g>
      )}
      {kind === 'spiral' && (
        <g>
          <path d={`M-64 0` + [...Array(33)].map((_, i) => `L${-64 + i * 4} ${Math.sin(i * 0.78 - t * 9) * 13}`).join('')} fill="none" strokeWidth={17} />
          <path d={`M-64 0` + [...Array(33)].map((_, i) => `L${-64 + i * 4} ${Math.sin(i * 0.78 - t * 9) * 13}`).join('')} fill="none" stroke="#ffd76a" strokeWidth={11} />
          <circle cx={68} cy={Math.sin(25.7 - t * 9) * 13} r={17} fill="#ffd76a" />
          {face(0.62, 70, Math.sin(25.7 - t * 9) * 13 - 3)}
        </g>
      )}
      {kind === 'bell' && (
        <g>
          <path d={`M0 30Q${sn(t, 1.2, seed) * 20} 60 ${sn(t, 1.7, seed) * 12} 96`} stroke={ink} strokeWidth={8} fill="none" />
          <path d={`M0 30Q${sn(t, 1.2, seed) * 20} 60 ${sn(t, 1.7, seed) * 12} 96`} stroke="#9fe07a" strokeWidth={3.6} fill="none" />
          {[...Array(12)].map((_, i) => (
            <path key={i} d={`M${-30 + i * 5.5} -28l${Math.sin(t * 14 + i) * 5} -13`} stroke="#eaffd0" strokeWidth={2.6} />
          ))}
          <path d="M-34 -28Q0 -38 34 -28Q30 24 0 33Q-30 24 -34 -28Z" fill="#a8e07c" fillOpacity=".94" />
          <ellipse cy={-28} rx={34} ry={7} fill="#e2ffc0" strokeWidth={2.4} />
          {face(1, 0, -4)}
        </g>
      )}
      {kind === 'boat' && (
        <g>
          <path d="M-66 0Q-30 -24 0 -24Q30 -24 66 0Q30 24 0 24Q-30 24 -66 0Z" fill="#e8b84a" fillOpacity=".94" />
          {[-44, -34, -24, 24, 34, 44].map((q) => (
            <path key={q} d={`M${q} ${-19 + Math.abs(q) * 0.2}V${19 - Math.abs(q) * 0.2}`} stroke="#8a5a10" strokeWidth={2.4} />
          ))}
          {face(0.95, 0, -3)}
        </g>
      )}
      {kind === 'ball' && (
        <g>
          {hair(24, 38, 38)}
          <circle r={38} fill="#6fcf6a" fillOpacity=".88" />
          {[...Array(11)].map((_, i) => (
            <circle key={i} cx={Math.cos(i * 2.4 + t * 0.5) * (12 + i * 2)} cy={Math.sin(i * 2.4 + t * 0.5) * (12 + i * 2)} r={4.4} fill="#2f8f4a" stroke="none" />
          ))}
          {face(1.05, 0, -3)}
        </g>
      )}
    </g>
  );
};

/* ---- sets ---- */
/** where a point pinned to a painting (Place with d) lands on the screen */
export const pin = (v: View, x: number, y: number, d = 1): P => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return [960 + (x - (960 + cl((v.cx - 960) * d, -X, X))) * z, 540 + (y - (540 + cl((v.cy - 540) * d, -Y, Y))) * z];
};
/** a round window that opens (or shuts) on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string; ry?: number}> = ({id, x, y, p, children, c = '#fff3d0', ry = 1}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <ellipse cx={x} cy={y} rx={p * 2200} ry={p * 2200 * ry} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <ellipse cx={x} cy={y} rx={p * 2200} ry={p * 2200 * ry} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 6} />
    </g>
  );
/** where the bowl stands on the kitchen counter, pinned to the painting */
export const SPOT = {x: 1165, y: 858, w: 280};
export const RIM = SPOT.y - SPOT.w * BH;
/** the kitchen. Things inside it are pinned to the painting and stand behind the front table. day: 0 night, 1 morning */
export const Kitchen: React.FC<{t: number; v: View; day?: number; dim?: number; lamp?: number; children?: any; front?: any; back?: any}> = ({t, v, day = 0, dim = 0, lamp = 1, children, front, back: rear}) => (
  <g>
    <Place id="kitchen" v={v} d={1}>
      {day > 0 && (
        <g opacity={day}>
          <Pic id="kitchen_lit" x={-96} y={-54} w={2112} />
          <g style={{mixBlendMode: 'screen'}}>
            <rect x={214} y={200} width={424} height={500} fill="#ffcf7a" opacity=".62" />
            <circle cx={310} cy={300} r={430} fill="url(#pLight)" />
            <polygon points="230,240 640,240 1500,1130 700,1130" fill="#ffd890" opacity={0.26 + 0.03 * sn(t, 4)} />
          </g>
        </g>
      )}
      <circle cx={1338} cy={700} r={(330 + 14 * sn(t, 0.9) + 8 * sn(t, 0.37)) * (0.4 + 0.6 * lamp)} fill="url(#pLight)" opacity={0.55 * lamp * (1 - day * 0.6)} />
      {[[1690, 800], [1850, 818], [1640, 880]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={80 + 16 * sn(t, 0.5, i * 0.4)} fill="url(#pLight)" opacity={0.5} />
      ))}
      {day < 0.5 && <circle cx={305} cy={210} r={260} fill="url(#pCool)" opacity={0.42 + 0.06 * sn(t, 3.7)} />}
      {rear}
      {dim > 0 && <rect x={-200} y={-200} width={2400} height={1500} fill="#081030" opacity={dim} />}
      <clipPath id="ktable">
        <path d="M-300 -900H2300V1011H772V1001H-300Z" />
      </clipPath>
      <g clipPath="url(#ktable)">{children}</g>
      {front}
    </Place>
    <Motes t={t} n={24} c={day > 0.5 ? '#fff0b8' : '#c4dcff'} o={0.4} r={3} />
  </g>
);
/** the clay jug and the stone mortar that stand in front, painted again over whoever stands behind them */
export const Near: React.FC = () => (
  <g>
    <clipPath id="near">
      <path d="M-100 860H0Q16 854 36 872L45 842Q48 827 105 827Q163 827 165 844Q164 856 153 862Q152 890 174 908Q194 940 190 986V1140H-100Z" />
      <path d="M150 1140V1002Q158 978 240 977L268 976L300 938Q300 924 316 925Q334 930 334 944Q332 956 322 957L296 984Q328 990 329 1004V1140Z" />
    </clipPath>
    <g clipPath="url(#near)">
      <Pic id="kitchen" x={-96} y={-54} w={2112} />
    </g>
  </g>
);
/** the factory inside the milk. night: how dark it is; thick: 0 runny milk, 1 set curd */
export const Hall: React.FC<{t: number; v: View; night?: number; children?: any; lit?: number; front?: boolean; thick?: number; ice?: number; globes?: number}> = ({t, v, night = 0.5, children, lit = 0, front = true, thick = 0, globes = 1}) => (
  <g>
    <Place id="milkhall" v={v} d={0.6} />
    {lit > 0 && <Place id="milkhall_lit" v={v} d={0.6} op={lit} />}
    <rect width={1920} height={1080} fill="url(#pNight)" opacity={cl(night * 1.35)} style={{mixBlendMode: 'multiply'}} />
    {night > 0.8 && <rect width={1920} height={1080} fill="#14103c" opacity={(night - 0.8) * 1.2} />}
    <Place id="milkhall" v={v} d={0.6} op={0}>
      {globes > 0 &&
        [[740, 128, 210], [1148, 100, 180], [1010, 580, 130], [1512, 468, 170], [248, 380, 100], [425, 520, 190], [1738, 332, 100], [590, 286, 90], [1322, 286, 90], [1642, 568, 80]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r * (1 + 0.06 * sn(t, 2.1, i * 0.23))} fill="url(#pLight)" opacity={(0.35 + night * 0.5) * globes} />
        ))}
    </Place>
    <g style={{mixBlendMode: 'screen'}}>
      {[0, 1, 2].map((i) => (
        <polygon key={i} points={`${460 + i * 440 + sn(t, 8, i * 0.3) * 50},-20 ${560 + i * 440 + sn(t, 8, i * 0.3) * 50},-20 ${760 + i * 480},1000 ${330 + i * 480},1000`} fill="#ffe6a0" opacity={0.1 + 0.04 * sn(t, 3.3, i * 0.4)} />
      ))}
    </g>
    {children}
    <Motes t={t} n={34} c="#fff3c4" r={4.6} o={0.6} vy={-20} />
    {front && <Swell t={t} y={1040} v={v} thick={thick} o={1} />}
  </g>
);
/** milk in front of the action. It slops while it is thin and stands in soft lumps when it is thick */
export const Swell: React.FC<{t: number; y: number; v?: View; thick?: number; o?: number; amp?: number; seed?: number}> = ({t, y, v, thick = 0, o = 1, amp = 14, seed = 0}) => {
  const pan = v ? (v.cx - 960) * v.z * 1.3 : 0,
    pts = [...Array(41)].map((_, i) => {
      const x = i * 50 - 40,
        X = x + pan,
        run = Math.sin(X / 170 + t * 2.1 + seed) * amp + Math.sin(X / 71 - t * 3.1 + seed) * amp * 0.45,
        lump = -Math.abs(Math.sin(X / 118 + seed)) * amp * 2.3 + sn(t, 0.8, X / 700) * 2.4;
      return [x, y + mix(run, lump, thick)];
    });
  const d = 'M' + pts.map((p) => p.map((q) => q.toFixed(1)).join(',')).join('L');
  return (
    <g opacity={o}>
      <path d={d + 'L2010,1300L-60,1300Z'} fill="url(#pMilkDeep)" />
      <path d={d} fill="none" stroke="#fff" strokeWidth={9} strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#a07a4a" strokeWidth={3} strokeLinejoin="round" transform="translate(0 -6)" />
    </g>
  );
};
/** the bedroom: a wall with a door, and the kitchen glowing behind it. p walks the camera through the door */
export const DOOR = {x: 1330, y: 660};
export const Bed: React.FC<{t: number; x: number; y: number; k?: number}> = ({t, x, y, k = 1}) => {
  const gh = 1190 * k,
    q = (a: number, b: number) => at('sleep', x, y, gh, a, b).map((n) => n.toFixed(1)).join(' '),
    br = sn(t, 3.2) * 9;
  return (
    <g strokeLinejoin="round">
      <path d={`M${q(-120, 560)}H${x + 640 * k}V${y + 400}H${q(-120, 560).split(' ')[0]}Z`} fill="url(#pWood)" stroke={INKY} strokeWidth={6} />
      <path d={`M${q(-150, 300)}Q${q(-190, 60)} ${q(-120, 40)}L${q(-70, 60)}L${q(-60, 620)}L${q(-150, 640)}Z`} fill="url(#pWood)" stroke={INKY} strokeWidth={6} />
      <path d={`M${q(-80, 440)}Q${q(600, 400)} ${q(1470, 440)}Q${q(1520, 540)} ${q(1470, 590)}H${q(-80, 590).split(' ')[0]}Q${q(-110, 520)} ${q(-80, 440)}Z`} fill="#e9e2f4" stroke={NAVY} strokeWidth={5} />
      <Kid t={t} id="sleep" x={x} y={y} gh={gh} shut={1} mood="calm" />
      <path
        d={`M${q(600, 560)}Q${q(560, 330)} ${q(590, 160 - br)}Q${q(700, 84 - br * 1.6)} ${q(860, 112 - br)}Q${q(1030, 100 - br)} ${q(1100, 262)}Q${q(1330, 280)} ${q(1420, 380)}Q${q(1470, 500)} ${q(1440, 720)}H${q(620, 720).split(' ')[0]}Q${q(570, 640)} ${q(600, 560)}Z`}
        fill="url(#pQuilt)" stroke={INKY} strokeWidth={6}
      />
      <path d={`M${q(600, 560)}Q${q(560, 330)} ${q(590, 160 - br)}L${q(672, 118 - br)}Q${q(640, 330)} ${q(690, 716)}H${q(620, 720).split(' ')[0]}Q${q(570, 640)} ${q(600, 560)}Z`} fill="#fff1cf" stroke={INKY} strokeWidth={5} />
      {[0, 1, 2, 3, 5, 6, 7, 8, 10, 11, 12].map((i) => {
        const [sx, sy] = at('sleep', x, y, gh, 760 + (i % 5) * 136 + (i > 4 ? 60 : 0) - (i > 9 ? 60 : 0), 210 + Math.floor(i / 5) * 170 + (i % 5) * 26 - br * 0.5);
        return <Spark key={i} x={sx} y={sy} r={20 * k} c="#ffd98a" />;
      })}
      <Zs t={t} x={at('sleep', x, y, gh, 330, 40)[0]} y={at('sleep', x, y, gh, 330, 0)[1]} s={2 * k} c="#cfe6ff" />
    </g>
  );
};

/* ---- small props ---- */
export const Jug: React.FC<{t: number; x: number; y: number; w: number; a: number}> = ({x, y, w, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 100})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
    <path d="M-48 -34Q-92 -30 -84 14Q-78 44 -42 40" fill="none" strokeWidth={15} />
    <path d="M-48 -34Q-92 -30 -84 14Q-78 44 -42 40" fill="none" stroke="#c4d0d7" strokeWidth={8} />
    <path d="M-44 -62L40 -62L66 -74L50 -44Q52 -20 54 10Q56 50 30 60H-34Q-60 50 -56 10Q-52 -30 -44 -62Z" fill="url(#pSteelH)" />
    <ellipse cx={2} cy={-62} rx={44} ry={9} fill="#fffaf0" />
    <path d="M-34 -36Q-42 10 -32 42" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
export const Meter: React.FC<{t: number; x: number; y: number; h: number; k: number}> = ({t, x, y, h, k}) => {
  const c = mixc('#3f9fe0', '#f0503c', k),
    H = mix(0.2, 0.86, k) + sn(t, 0.7) * 0.012;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.4) * 1.4}) scale(${h / 400})`} stroke={NAVY} strokeWidth={7} strokeLinejoin="round">
      <path d="M-44 -330A44 44 0 0 1 44 -330V-44A66 66 0 1 1 -44 -44Z" fill="#fffdf4" />
      <rect x={-17} y={-342} width={34} height={320} rx={17} fill="#d9e6ea" strokeWidth={4} />
      <rect x={-12} y={-22 - 310 * H} width={24} height={310 * H + 20} rx={12} fill={c} stroke="none" />
      <circle cy={6} r={44} fill={c} strokeWidth={5} />
      <ellipse cx={-14} cy={-8} rx={11} ry={7} fill="#fff" stroke="none" opacity=".7" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M22 ${-90 - i * 54}h14`} strokeWidth={5} />
      ))}
    </g>
  );
};
export const Samosa: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
    <path d="M-48 0Q-34 -44 -2 -78Q8 -84 16 -74Q42 -40 54 -4Q8 14 -48 0Z" fill="url(#pCrust)" />
    <path d="M4 -76Q10 -40 6 4" stroke="#8a4a18" fill="none" />
    <path d="M-30 -14Q-20 -40 -6 -58" stroke="#ffe0a0" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M-40 -4q8 -8 14 0t14 2t14 0t14 0t14 -1t14 -2" stroke="#8a4a18" strokeWidth={3} fill="none" />
  </g>
);
export const Peel: React.FC<{x: number; y: number; s: number; a?: number; eaten?: number}> = ({x, y, s, a = 0, eaten = 0}) => {
  const f = mixc('#f4c62c', '#5a3a1c', eaten);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 - eaten * 0.35)} ${s * (1 - eaten * 0.75)})`} stroke="#4a2c0c" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 -64Q-30 -44 -56 -4Q-84 26 -112 18Q-84 46 -46 22Q-14 0 0 -34Z" fill={f} />
      <path d="M0 -64Q30 -44 58 -6Q82 22 114 10Q92 42 50 24Q16 4 0 -34Z" fill={f} />
      <path d="M-10 -70Q-22 -20 -14 30Q0 62 18 34Q24 -20 10 -70Z" fill={mixc('#ffe680', '#6a4420', eaten)} />
      <rect x={-8} y={-88} width={16} height={24} rx={5} fill="#6a4a1c" />
      {[[-60, 12], [66, 10], [2, 14]].map(([X, Y], i) => (
        <ellipse key={i} cx={X} cy={Y} rx={9} ry={5} fill="#7a4a14" stroke="none" opacity={0.5 + eaten * 0.5} />
      ))}
    </g>
  );
};
export const Slice: React.FC<{t: number; x: number; y: number; w: number; a?: number; holes: [number, number, number][]}> = ({x, y, w, a = 0, holes}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 400})`} strokeLinejoin="round">
    <ellipse cx={10} cy={6} rx={200} ry={20} fill="#1a0c04" opacity=".45" />
    <path d="M-170 0Q-196 -120 -186 -196Q-226 -216 -220 -270Q-206 -350 -100 -352Q0 -374 100 -352Q206 -350 220 -270Q226 -216 186 -196Q196 -120 170 0Q0 16 -170 0Z" fill="url(#pCrust)" stroke={INKY} strokeWidth={8} />
    <path d="M-150 -14Q-174 -120 -164 -208Q-198 -226 -194 -266Q-184 -326 -96 -328Q0 -350 96 -328Q184 -326 194 -266Q198 -226 164 -208Q174 -120 150 -14Q0 0 -150 -14Z" fill="url(#pDough)" stroke="#b9793a" strokeWidth={4} />
    {holes.map(([hx, hy, r], i) => (
      <g key={i}>
        <ellipse cx={hx} cy={hy} rx={r} ry={r * 0.82} fill="#b87a3c" stroke="#8a5222" strokeWidth={3} />
        <ellipse cx={hx + r * 0.12} cy={hy + r * 0.16} rx={r * 0.76} ry={r * 0.56} fill="#e6bd80" />
      </g>
    ))}
  </g>
);
/** the Earth, with people all over it */
export const Earth: React.FC<{t: number; x: number; y: number; r: number; feel: Feel; lx?: number}> = ({t, x, y, r, feel, lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`} strokeLinejoin="round" strokeLinecap="round">
    <circle r={150} fill="url(#pCool)" opacity=".6" />
    {[...Array(9)].map((_, i) => {
      const up = Math.abs(sn(t, 0.7 + rnd(i) * 0.4, rnd(i * 3))) * 9;
      return (
        <g key={i} transform={`rotate(${i * 40 + sn(t, 6) * 4}) translate(0 ${-94 - up}) scale(1.75)`} stroke={NAVY} strokeWidth={1.8}>
          <path d="M-5.4 0V-13Q0 -19 5.4 -13V0Z" fill={['#ef6a55', '#ffd23a', '#7ff0b8', '#c89af0', '#ffffff'][i % 5]} />
          <path d={`M-5 -11l-7 ${-5 - up * 0.5}M5 -11l7 ${-5 - up * 0.5}`} fill="none" />
          <circle cy={-22} r={7} fill={['#c18150', '#8a5434', '#efc09a'][i % 3]} />
          <path d="M-7 -23Q-6 -31 0 -31Q6 -31 7 -23Q0 -28 -7 -23Z" fill="#2a1a18" strokeWidth={1} />
          <path d="M-3 -21v.6M3 -21v.6M-2.4 -18.4q2.4 2 4.8 0" fill="none" strokeWidth={1.5} />
        </g>
      );
    })}
    <circle r={100} fill="url(#pEarth)" stroke={NAVY} strokeWidth={4.5} />
    <clipPath id="earth">
      <circle r={98} />
    </clipPath>
    <g clipPath="url(#earth)" fill="#6fc06a" stroke="#2c6b3c" strokeWidth={3}>
      <path d="M-108 -40Q-70 -82 -30 -70Q-18 -48 -44 -34Q-50 -8 -76 -4Q-96 -14 -108 -40Z" />
      <path d="M-58 14Q-30 8 -28 34Q-40 70 -52 84Q-70 50 -58 14Z" />
      <path d="M14 -88Q60 -96 104 -50Q100 -14 74 -22Q62 6 48 -14Q24 -20 18 -46Q4 -70 14 -88Z" />
      <path d="M30 48Q56 34 74 56Q66 82 40 76Z" />
      <ellipse cx={-36} cy={-60} rx={40} ry={14} fill="#fff" stroke="none" opacity=".35" transform="rotate(-24 -36 -60)" />
    </g>
    <g transform="translate(0 4) scale(2.3)">
      <Mug t={t} feel={feel} seed={2} ink={NAVY} lx={lx} />
    </g>
  </g>
);
/** a snowflake drift */
export const Snow: React.FC<{t: number; n?: number; o?: number; v?: number}> = ({t, n = 60, o = 0.9, v = 60}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const k = 0.4 + rnd(i * 3) * 1.1,
        x = (((rnd(i) * 2050 - t * v * k * 0.6 + sn(t, 3, rnd(i)) * 20) % 2050) + 2050) % 2050,
        y = (rnd(i * 7) * 1150 + t * v * k) % 1150;
      return <Spark key={i} x={x - 60} y={y - 30} r={5 + 9 * k} c="#eefaff" o={0.85} />;
    })}
  </g>
);
/** soft puffs that roll out along the ground when something lands */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; w?: number; n?: number; seed?: number}> = ({t, a, x, y, w = 300, n = 12, seed = 0}) => {
  const p = (t - a) / 0.95;
  if (p < 0 || p > 1) return null;
  const e = 1 - (1 - p) ** 3;
  return (
    <g opacity={(1 - p) ** 0.8}>
      {[...Array(n)].map((_, i) => {
        const d = i % 2 ? 1 : -1,
          q = 0.25 + rnd(i * 3 + seed) * 0.75;
        return <ellipse key={i} cx={x + d * w * q * e} cy={y - 8 - Math.sin(e * Math.PI * 0.6) * w * 0.13 * rnd(i * 7 + seed)} rx={w * (0.09 + 0.15 * e) * (0.6 + rnd(i * 5 + seed) * 0.6)} ry={w * (0.06 + 0.1 * e) * (0.6 + rnd(i * 5 + seed) * 0.6)} fill="url(#pDust)" />;
      })}
    </g>
  );
};
/** a big number that is easy to read on any picture */
export const Count: React.FC<{x: number; y: number; s: number; c?: string; children: any}> = ({x, y, s, c = '#ffd23a', children}) => (
  <g stroke="#0b1f33" strokeWidth={s * 0.2} strokeLinejoin="round" style={{paintOrder: 'stroke'}}>
    <Txt x={x} y={y + s * 0.36} s={s} c={c}>
      {children}
    </Txt>
  </g>
);
/** a small honest note */
export const NotToScale: React.FC<{t: number; a: number; b?: number; x?: number; y?: number}> = ({t, a, b = 1e9, x = 1700, y = 96}) =>
  t < a || t > b ? null : (
    <g transform={`translate(${x} ${y}) scale(${popIn(t, a)})`} opacity={0.95}>
      <rect x={-146} y={-31} width={292} height={62} rx={31} fill={NAVY} stroke="#ffe9a8" strokeWidth={4} />
      <Txt x={0} y={12} s={34} c="#fff3c9">
        not to scale
      </Txt>
    </g>
  );
