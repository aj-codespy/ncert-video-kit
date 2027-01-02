// साँप का चाँद: a snake who cannot say its own name, a mouse at the gate, and a moon that lends its hat (ँ).
import React from 'react';
import {Glow, L, LE, Pic, Spark, back, blink, cl, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Animal, Change, Moon, Puffs, Say, Stage, Word, now, type Track, type WhoMood as Mood} from '@class1';

const INK = '#5b2c17',
  NAVY = '#2b4070',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
  H = 1100, // everybody here is small: a mouse is 220 high
  G = 965,
  MX = 1330, // the moon
  MY = 325,
  POT = 1500;

// ---- the night: the sunny terrace turned blue, with stars, lit windows and burning fairy lights
const BULBS = [[20, 196], [60, 218], [104, 226], [150, 218], [196, 268], [240, 282], [286, 276], [330, 262], [372, 236], [1640, 296], [1690, 318], [1742, 330], [1796, 326], [1850, 306], [1900, 280]];
const Night: React.FC<{t: number; lit?: number; pond?: boolean}> = ({t, lit = 0, pond}) => (
  <g>
    <defs>
      <linearGradient id="nt" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2f45a8" /><stop offset=".5" stopColor="#6a78d6" /><stop offset="1" stopColor="#b9b4f0" />
      </linearGradient>
    </defs>
    <rect x={-100} y={-60} width={2120} height={1200} fill="url(#nt)" opacity={0.85 - 0.3 * lit} style={{mixBlendMode: 'multiply'}} />
    {[...Array(46)].map((_, i) => <Spark key={i} x={pond ? rnd(i * 3) * 1900 : 480 + rnd(i * 3) * 1080} y={10 + rnd(i * 7) * 400} r={(5 + rnd(i) * 9) * (1 + 0.35 * sn(t, 1.6 + rnd(i * 5) * 2, rnd(i)))} o={0.9} c="#fff6d0" />)}
    {!pond && [...Array(26)].map((_, i) => <rect key={i} x={500 + rnd(i * 2.3) * 1060} y={520 + rnd(i * 5.1) * 76} width={9} height={12} fill="#ffdf7e" opacity={0.35 + 0.6 * (rnd(i + Math.floor(t / 2.3 + rnd(i))) > 0.25 ? 1 : 0)} />)}
    {!pond && BULBS.map(([x, y], i) => <Glow key={i} x={x} y={y} r={46 + 6 * sn(t, 2, i * 0.3)} c="#ffd468" o={0.85} />)}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Glow key={`f${i}`} x={500 + i * 170 + sn(t, 6 + i, i * 0.3) * 90} y={(pond ? 640 : 700) + sn(t, 4.3 + i * 0.5, i * 0.7) * 90} r={17} c="#eaff8a" o={0.5 + 0.5 * sn(t, 1.7, i * 0.37)} />)}
  </g>
);

// ---- the चंद्रबिंदु as a hat: a small moon and its dot, always this one. 0,0 = where it sits
const Hat: React.FC<{x: number; y: number; s?: number; a?: number; moon?: number; dot?: number}> = ({x, y, s = 1, a = 0, moon = 0, dot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...K}>
    {moon > 0 && <g stroke="none"><Glow x={0} y={-26} r={150} c="#ffe27a" o={moon * 0.8} /></g>}
    <path transform={`scale(${1 + moon * 0.12})`} d="M-66 -62Q-56 4 0 4Q56 4 66 -62Q40 -26 0 -26Q-40 -26 -66 -62Z" fill="#ffc62e" />
    <path d="M-44 -28Q-30 -10 -6 -8" stroke="#fff3b8" fill="none" strokeWidth={6} />
    <g transform={`translate(0 ${-66 - dot * 34}) scale(${1 + dot * 0.3})`}><circle r={17} fill="#ffc62e" /><circle cx={-5} cy={-6} r={4} fill="#fff3b8" stroke="none" /></g>
  </g>
);

// ---- the snake: a painted head on a long body that can lie, rise and roll itself up
type P = [number, number];
const LIE: P[] = [[860, 735], [884, 868], [800, 905], [690, 893], [560, 905], [452, 912], [412, 962], [470, 1012], [620, 1004], [780, 1016], [890, 996], [965, 925]];
const moved = (p: P[], dx: number, dy: number, n = 2): P[] => p.map(([x, y], i) => (i < n ? [x + dx, y + dy] : i === n ? [x + dx * 0.4, y] : [x, y]));
/** rolled up as a small moon around x, y */
const bowl = (x: number, y: number, r: number): P[] => [...Array(12)].map((_, i) => {
  const g = Math.PI * (i ? 0.8 - 0.08 * (i - 1) : 1);
  return [x + Math.cos(g) * r, y + Math.sin(g) * r * 0.78 - (i ? 0 : 26)];
});
/** shapes that melt into each other: [[time it is reached, shape, seconds it takes]] */
const shape = (t: number, k: [number, P[], number?][]): P[] =>
  k.slice(1).reduce((p, [a, q, d = 0.7]) => {
    const e = pr(t, a - d, a);
    return p.map(([x, y], i) => [mix(x, q[i][0], e), mix(y, q[i][1], e)] as P);
  }, k[0][1]);
/** points along the body, each with the side where the belly is */
const spine = (pts: P[], k: number, t: number, wig: number, a = 0) => {
  const g = (a * Math.PI) / 180,
    bend = (x: number, y: number): P => [pts[0][0] + (x * Math.cos(g) - y * Math.sin(g)) * k, pts[0][1] + (x * Math.sin(g) + y * Math.cos(g)) * k];
  const [j, ...rest] = pts,
    c: P[] = [bend(-14, -40), j, bend(36, 100), ...rest],
    out: {x: number; y: number; nx: number; ny: number; u: number}[] = [],
    N = 9;
  for (let i = 0; i < c.length - 1; i++)
    for (let s = 0; s < N + (i === c.length - 2 ? 1 : 0); s++) {
      const q = s / N, a = c[Math.max(0, i - 1)], b = c[i], d = c[i + 1], e = c[Math.min(c.length - 1, i + 2)];
      const f = (n: 0 | 1) => 0.5 * (2 * b[n] + (d[n] - a[n]) * q + (2 * a[n] - 5 * b[n] + 4 * d[n] - e[n]) * q * q + (3 * b[n] - a[n] - 3 * d[n] + e[n]) * q * q * q);
      const u = (i + q) / (c.length - 1);
      out.push({x: f(0), y: f(1) + Math.sin(u * 16 - t * 4) * 5 * wig * cl((u - 0.25) * 4), nx: 0, ny: 0, u});
    }
  out.forEach((p, i) => {
    const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    p.nx = (b.y - a.y) / l;
    p.ny = -(b.x - a.x) / l;
  });
  return out;
};
type SnakeProps = {t: number; pts: P[]; k?: number; a?: number; wig?: number; mood?: Track<Mood>; talk?: [number, number][]; hat?: boolean; leaf?: boolean; mud?: boolean; wrap?: number; moon?: number; hum?: [number, number][]; shade?: boolean};
const Snake: React.FC<SnakeProps> = ({t, pts, k = 0.6, a = 0, wig = 1, mood = 'calm', talk = [], hat, leaf, mud, wrap = 0, moon = 0, hum = [], shade = true}) => {
  const S = spine(pts, k, t, wig, a),
    wide = (u: number) => 59 * k * mix(u < 0.5 ? 1 : mix(1, 0.16, ((u - 0.5) / 0.5) ** 1.5), 0.35 + 1.0 * Math.sin(Math.PI * cl(u * 0.94 + 0.06)), moon),
    at = (i: number, o: number): string => `${(S[i].x + S[i].nx * wide(S[i].u) * o).toFixed(1)} ${(S[i].y + S[i].ny * wide(S[i].u) * o).toFixed(1)}`,
    all = S.map((_, i) => i),
    band = (ids: number[], lo: (u: number) => number, hi: (u: number) => number) => `M${ids.map((i) => at(i, lo(S[i].u))).join('L')}L${[...ids].reverse().map((i) => at(i, hi(S[i].u))).join('L')}Z`,
    belly = (u: number) => mix(-0.32, 0.42, pr(u, 0.05, 0.24)),
    m = now(mood, t),
    says = talk.some(([x, y]) => t > x && t < y) ? Math.abs(sn(t, 0.3)) * 0.8 + 0.2 : 0,
    shut = Math.max(blink(t, 0.6), m === 'proud' || m === 'laugh' ? 1 : 0),
    lid = m === 'sad' || m === 'worry' ? 0.3 : 0,
    flick = (t % 2.9) < 0.34 && !says ? Math.sin(((t % 2.9) / 0.34) * Math.PI) : 0,
    [jx, jy] = S[9] ? [S[9].x, S[9].y] : pts[0],
    done = wrap * S.length;
  const humming = hum.some(([x, y]) => t > x && t < y);
  return (
    <g>
      {shade && <path d={band(all.slice(26), () => -1, () => 1)} transform="translate(0 26)" fill="#1d2156" opacity={0.28} />}
      <path d={band(all, () => -1, () => 1)} fill={NAVY} stroke={NAVY} strokeWidth={20 * k} strokeLinejoin="round" />
      <path d={band(all, () => -1, () => 1)} fill="#67aacd" />
      <path d={band(all, () => -0.92, () => -0.55)} fill="#93d0e6" opacity={0.75} />
      {all.filter((i) => i % 13 === 6 && i > 24).map((i) => <ellipse key={i} cx={S[i].x - S[i].nx * 4} cy={S[i].y - S[i].ny * wide(S[i].u) * 0.25} rx={wide(S[i].u) * 0.6} ry={wide(S[i].u) * 0.3} fill="#4b83b3" opacity={0.8} />)}
      <path d={band(all, belly, () => 1)} fill="#efe3b0" />
      {all.filter((i) => i % 4 === 2).map((i) => <path key={i} d={`M${at(i, belly(S[i].u))}L${at(i, 1)}`} stroke="#a79970" strokeWidth={4 * k} opacity={0.7} />)}
      {mud && (() => {
        const ids = all.filter((i) => S[i].u > 0.87 && S[i].u < 0.985);
        return <g><path d={band(ids, (u) => -0.1 - 0.5 * Math.sin(u * 190), (u) => 1.2 + 0.35 * Math.sin(u * 150))} fill="#8a5a30" stroke="#5f3a18" strokeWidth={5} strokeLinejoin="round" />{ids.filter((i) => i % 3 === 0).map((i) => <circle key={i} cx={S[i].x + S[i].nx * 5} cy={S[i].y - 6} r={5} fill="#b07c48" />)}{[0, 1].map((i) => <ellipse key={i} cx={898 + i * 62} cy={1040 - i * 42} rx={15 - i * 4} ry={7} fill="#8a5a30" />)}</g>;
      })()}
      {done > 10 && (
        <g strokeLinejoin="round">
          {all.filter((i) => i >= 11 && i < done && i < S.length - 2 && (i - 11) % 3 === 0).map((i) => <path key={i} d={band([i, i + 1, i + 2, i + 3].filter((n) => n < S.length), () => -1.16, () => 1.16)} fill={['#ef4f5f', '#ffd766'][((i - 11) / 3) % 2]} stroke={INK} strokeWidth={3.5} />)}
        </g>
      )}
      <g transform={`translate(${jx} ${jy}) scale(${k}) rotate(${a + (says ? sn(t, 0.42) * 2 : 0)}) translate(-392 -320)`}>
        <clipPath id="sh"><path d="M215 383L499 282L739 240V-20H215Z" /></clipPath>
        {flick > 0 && <path d={`M590 186q${26 * flick} 4 ${44 * flick} ${-6 * flick}m0 0l${20 * flick} ${-12 * flick}m${-20 * flick} ${12 * flick}l${22 * flick} ${8 * flick}`} stroke="#e8435a" strokeWidth={8} fill="none" strokeLinecap="round" />}
        <g clipPath="url(#sh)"><Pic id="snake" x={0} y={0} w={739} /></g>
        {says > 0 && <path d={`M384 166Q440 212 500 200Q540 190 562 184Q548 ${196 + 20 * says} 488 ${206 + 30 * says}Q414 ${204 + 16 * says} 384 166Z`} fill="#6d1f2c" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />}
        {(shut > 0.5 || lid > 0) && [[411, 91, 37, 46], [545, 76, 19, 33]].map(([x, y, rx, ry], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i ? -14 : 0})`}>
            {shut > 0.5 ? <g><ellipse rx={rx} ry={ry} fill="#6fb2d3" /><path d={`M${-rx * 0.86} 8Q0 ${m === 'proud' || m === 'laugh' ? -ry * 0.7 : ry * 0.7} ${rx * 0.86} 8`} stroke={NAVY} strokeWidth={9} fill="none" strokeLinecap="round" /></g> : <path d={`M${-rx * 1.06} ${-ry * 0.24}A${rx * 1.06} ${ry * 1.06} 0 0 1 ${rx * 1.06} ${-ry * 0.5}Q0 ${-ry * 0.5} ${-rx * 1.06} ${-ry * 0.24}Z`} fill="#6fb2d3" stroke={NAVY} strokeWidth={5} />}
          </g>
        ))}
        {leaf && <g transform="translate(440 26) rotate(-8)"><path d="M-150 6Q-120 -54 0 -58Q120 -54 150 6Q80 -12 40 8Q0 -14 -40 8Q-80 -12 -150 6Z" fill="#62b655" {...K} strokeWidth={8} /><path d="M0 -56V-4M0 -56Q-60 -40 -90 -8M0 -56Q60 -40 90 -8" stroke="#3b8540" strokeWidth={5} fill="none" /></g>}
        {hat && <Hat x={440} y={22} s={1.5} a={-4} />}
        {humming && [0, 1, 2].map((i) => { const q = (t * 1.5 + i / 3) % 1; return <path key={i} transform={`translate(${612 + q * 120} ${142 - q * 16}) scale(${0.5 + q * 1.3})`} d="M-8 -34Q22 0 -8 34" stroke="#ffe27a" strokeWidth={11} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />; })}
      </g>
    </g>
  );
};
const mouse = {id: 'mouse', s: 1.25};

// ---- the kheer pot on its low table. cat = how far the cat is out (0 to 1)
const Pot: React.FC<{t: number; full?: number; lid?: number; cat?: number; tail?: boolean; spoon?: number; rattle?: boolean; a?: number}> = ({t, full = 1, lid, cat = 0, tail, spoon, rattle}) => {
  const up = cat * 196,
    jig = rattle ? sn(t, 0.16) : 0;
  return (
    <g transform={`translate(${POT} ${G})`} {...K}>
      <ellipse cy={6} rx={220} ry={26} fill="#1d2156" opacity={0.3} stroke="none" />
      {tail && <g transform={`translate(120 -150) rotate(${26 + sn(t, 1.9) * 14})`}><path d="M-12 30Q-30 -70 14 -128Q34 -140 32 -112Q10 -60 22 30Z" fill="#f29a3c" /><path d="M6 -112Q16 -142 32 -134Q38 -116 26 -96Q16 -110 6 -112Z" fill="#fff" /></g>}
      <path d="M-190 -44L-178 0H-150L-146 -44ZM190 -44L178 0H150L146 -44Z" fill="#a8622c" />
      <rect x={-208} y={-66} width={416} height={28} rx={10} fill="#d98d44" />
      <ellipse cy={-262} rx={150} ry={30} fill="#7c4b1b" />
      {full > 0.02 && <g transform={`translate(0 ${(1 - full) * 46})`} opacity={cl(full * 4 - 0.25)}><path d="M-142 -256Q-120 -316 -40 -314Q10 -338 62 -312Q124 -312 142 -256Q0 -226 -142 -256Z" fill="#fffaf0" />{[[-70, -284, '#8cc152'], [-10, -304, '#e8963c'], [54, -286, '#8cc152'], [92, -272, '#e8963c'], [-26, -272, '#8cc152']].map(([x, y, c], i) => <ellipse key={i} cx={+x} cy={+y} rx={12} ry={7} transform={`rotate(${i * 40} ${x} ${y})`} fill={`${c}`} strokeWidth={3} />)}</g>}
      {cat > 0 && (
        <g>
          <clipPath id="ct"><path d="M-400 -900H400V-262H150Q100 -232 0 -232Q-100 -232 -150 -262H-400Z" /></clipPath>
          <g clipPath="url(#ct)" stroke="none">
            <g transform={`translate(0 ${-250 - up}) rotate(${sn(t, 1.8) * 2.5})`}>
              <Pic id="cat_sit" x={-172} y={0} w={310} />
              {/* the kheer on its moustache */}
              <g fill="#fffdf6" stroke="#d9c9a8" strokeWidth={2.5}><path d="M28 117Q2 96 -28 112Q-50 124 -44 136Q-18 142 4 130Q16 126 28 126Q40 126 52 130Q74 142 96 132Q100 120 80 110Q52 96 28 117Z" /><circle cx={-14} cy={151} r={7} /><circle cx={72} cy={62} r={6} /></g>
            </g>
          </g>
        </g>
      )}
      {spoon !== undefined && spoon >= 0 && (() => {
        const q = spoon % 1, out = Math.sin(cl(q * 1.15) * Math.PI), x = mix(-40, 150, pr(q, 0.3, 0.75)), y = -240 - out * 150;
        return <g transform={`translate(${x} ${y}) rotate(${mix(-12, 42, pr(q, 0.3, 0.8))})`}><path d="M-7 -40L-4 -190H8L9 -40Z" fill="#c98a45" /><ellipse rx={38} ry={48} fill="#dca05a" />{q < 0.72 && <path d="M-32 -12Q-20 -56 6 -46Q36 -40 32 -8Q0 10 -32 -12Z" fill="#fffaf0" strokeWidth={4} />}</g>;
      })()}
      <path d="M-154 -262Q-204 -66 -96 -66H96Q204 -66 154 -262Q90 -228 0 -228Q-90 -228 -154 -262Z" fill="#e9b04a" />
      <path d="M-140 -214Q-158 -118 -96 -92" stroke="#fff3c0" strokeWidth={15} fill="none" opacity={0.85} />
      <path d="M-158 -176Q0 -134 158 -176" stroke="#b9772a" strokeWidth={7} fill="none" />
      <path d="M-164 -268Q-176 -258 -158 -250Q-90 -214 0 -214Q90 -214 158 -250Q176 -258 164 -268Q90 -230 0 -230Q-90 -230 -164 -268Z" fill="#f7ca6c" />
      <path d="M-166 -240q-46 6 -34 50q10 24 40 12M166 -240q46 6 34 50q-10 24 -40 12" stroke="#b9772a" strokeWidth={13} fill="none" />
      {lid !== undefined && <g transform={`translate(${jig * 3 + cat * -4} ${-256 - up * 0.95 - lid * 40 - Math.abs(jig) * 9}) rotate(${jig * 3 + cat * -9})`}><path d="M-166 8Q-150 -62 0 -66Q150 -62 166 8Q80 34 0 34Q-80 34 -166 8Z" fill="#f2bd57" /><path d="M-116 -18Q-80 -44 -20 -48" stroke="#fff3c0" strokeWidth={10} fill="none" /><circle cy={-78} r={18} fill="#d99a38" /></g>}
      {lid === undefined && !spoon && full > 0.5 && [0, 1, 2].map((i) => { const q = (t * 0.45 + i / 3) % 1; return <path key={i} d={`M${-60 + i * 60} ${-320 - q * 120}q18 -22 0 -44t0 -44`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.6 * Math.sin(q * Math.PI)} />; })}
    </g>
  );
};

// ---- the guest board: the mouse writes down what it hears
const Board: React.FC<{t: number; children?: React.ReactNode}> = ({children}) => (
  <g {...K}>
    <path d="M1130 690L1100 935M1290 690L1320 935" stroke="#a8622c" strokeWidth={15} />
    <rect x={1060} y={452} width={300} height={262} rx={18} fill="#d98d44" />
    <rect x={1076} y={468} width={268} height={230} rx={10} fill="#fffaf0" strokeWidth={4} />
    <g stroke="none">{children}</g>
  </g>
);
const NAME = {x: 1210, y: 690, size: 128, c: '#3a4a9c'};

/** the terrace with everything that always stands there */
const Terrace: React.FC<{t: number; shots: [number, number, number, number][]; knocks?: number[]; lit?: number; pot?: React.ReactNode; board?: React.ReactNode; moon?: React.ReactNode; children?: React.ReactNode}> = ({t, shots, knocks, lit, pot, board, moon, children}) => (
  <Stage t={t} place="terrace" h={H} floor={G} air="none" shots={shots} knocks={knocks}>
    <Night t={t} lit={lit} />
    {moon ?? <g><Moon t={t} x={MX} y={MY} w={230} mood="happy" look="down" /><Hat x={MX} y={MY - 226} a={-8 + sn(t, 3) * 2} /></g>}
    {board !== null && <Board t={t}>{board}</Board>}
    {pot === undefined ? <Pot t={t} tail /> : pot}
    {children}
  </Stage>
);

const S0: React.FC<{t: number}> = ({t}) => {
  const stop = wd(0, 'रोका'), name = wd(0, 'नाम'), kheer = wd(0, 'खीर');
  return (
    <Terrace t={t} shots={[[0, 1280, 620, 1.3], [1.5, 900, 680, 1.4], [stop, 980, 700, 1.5], [name, 1060, 700, 1.6], [kheer - 0.2, 1080, 700, 1.55], [kheer + 0.5, 1330, 700, 1.5], [LE(0) + 0.4, 1330, 700, 1.56]]} knocks={[stop + 0.1]}>
      <Snake t={t} mud wig={t < stop ? 2 : 1} a={4} mood={[[0, 'happy'], [stop, 'calm']]} pts={shape(t, [[0, LIE.map(([x, y], i) => [x - 190, y + (i ? 0 : 50)] as P)], [stop - 0.1, moved(LIE, 16, -6), 2.1], [stop + 0.35, moved(LIE, -34, 4), 0.35], [name, LIE]])} />
      <Animal t={t} {...mouse} x={1105} y={985} drop={stop} hop={[name, wd(0, 'बताओ'), kheer]} high={36} />
      <Say t={t} at={[name - 0.1, kheer - 0.2]} x={1235} y={590} to={[1135, 790]} text="नाम?" size={84} />
      <Animal t={t} id="crow" x={700} y={624} s={0.62} hop={stop + 0.2} high={30} shade={0} />
    </Terrace>
  );
};

const S1: React.FC<{t: number}> = ({t}) => {
  const me = wd(1, 'साप'), saaf = wd(1, 'साफ़'), look = wd(1, 'चूहे'), tail = wd(1, 'पूँछ'), mud = wd(1, 'मिट्टी');
  return (
    <Terrace t={t} board={<Word t={t} {...NAME} text="साप" show={me} />} shots={[[L(1) - 0.4, 960, 640, 1.35], [me, 1020, 640, 1.5], [saaf + 0.3, 1060, 660, 1.5], [tail - 0.3, 980, 790, 1.55], [mud, 960, 800, 1.72], [LE(1) + 0.4, 955, 800, 1.76]]}>
      <Snake t={t} mud a={t > tail ? 24 : 2} talk={[[wd(1, 'मेरा'), me + 0.35]]} mood={[[0, 'calm'], [wd(1, 'मेरा'), 'happy'], [saaf + 0.3, 'calm'], [mud, 'worry']]} pts={shape(t, [[0, LIE], [me, moved(LIE, 18, -26)], [saaf + 0.3, LIE]])} />
      <Say t={t} at={[me - 0.05, saaf + 0.1]} x={690} y={500} to={[860, 620]} text="साप" size={104} />
      <Animal t={t} {...mouse} walk={[[look + 0.2, 1120, 990], [tail - 0.2, 1075, 1040]]} flip={[[0, false], [tail - 0.3, true]]} hop={[saaf, mud]} high={40} a={t > tail - 0.1 ? -9 : 0} />
      <Say t={t} at={[saaf - 0.05, tail - 0.35]} x={1260} y={610} to={[1150, 790]} think text="साफ़?" size={88} />
      <Puffs t={t} at={[mud - 0.2, LE(1)]} x={1010} y={880} text="!" size={60} c="#ef4f5f" />
    </Terrace>
  );
};

const Drops: React.FC<{t: number; a: number; x: number; y: number; n?: number}> = ({t, a, x, y, n = 16}) => {
  const d = t - a;
  return d < 0 || d > 1 ? null : <g fill="#c9efff" stroke="#4f9ccb" strokeWidth={3}>{[...Array(n)].map((_, i) => { const g = -Math.PI * (0.1 + 0.8 * rnd(i * 3)), v = 300 + 420 * rnd(i * 5); return <circle key={i} cx={x + Math.cos(g) * v * d} cy={y + Math.sin(g) * v * d + 900 * d * d} r={(7 + 9 * rnd(i)) * (1 - d)} />; })}</g>;
};
const S2: React.FC<{t: number}> = ({t}) => {
  const back2 = wd(2, 'लौटा') - 0.02, me = wd(2, 'साप'), yes = wd(2, 'हाँ'), but = wd(2, 'पर'), what = wd(2, 'क्या'), up = wd(2, 'नहाकर') - 0.35,
    leaves = <Change t={t} at={back2} kind="leaves" />;
  if (t < back2) {
    const e = pr(t, up - 0.1, up + 0.35, back), y = mix(1010, 690, e);
    return (
      <g>
        <Stage t={t} place="pond" h={H} air="none" shots={[[L(2) - 0.5, 900, 700, 1.3], [back2, 900, 690, 1.55]]}>
          <Night t={t} pond lit={0.3} />
          <Glow x={900} y={860} r={330} c="#fff3c0" o={0.45} />
          <clipPath id="wl"><rect x={0} y={-100} width={1920} height={960} /></clipPath>
          <g clipPath="url(#wl)">
            <Snake t={t} k={0.7} leaf shade={false} mood={[[0, 'laugh']]} a={sn(t, 0.5) * 7} pts={moved(LIE, 0, 0).map(([x, yy], i) => (i < 1 ? [x + 20, y] : [x + 50 + i * 4, y + 90 + i * 70 + yy * 0]) as P)} />
            {[0, 1].map((i) => <g key={i} transform={`translate(${700 - i * 130} ${872 + sn(t, 0.7, i * 0.3) * 8 + i * 16})`}><path d="M-62 30Q-58 -74 0 -74Q58 -74 62 30Z" fill="#67aacd" stroke={NAVY} strokeWidth={12} /><path d="M-36 -22Q-22 -54 8 -56" stroke="#93d0e6" strokeWidth={10} fill="none" strokeLinecap="round" /></g>)}
          </g>
          {[0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <g key={i} fill="none" stroke="#e8fbff" strokeWidth={6} opacity={0.8 * (1 - q)}><ellipse cx={905} cy={860} rx={70 + 190 * q} ry={14 + 34 * q} /><ellipse cx={690} cy={866} rx={80 + 90 * q} ry={10 + 20 * q} /></g>; })}
          <Drops t={t} a={up} x={900} y={850} n={26} />
          <Drops t={t} a={up + 0.45} x={700} y={850} />
        </Stage>
        {leaves}
      </g>
    );
  }
  return (
    <g>
      <Terrace t={t} board={<g><Word t={t} {...NAME} text="साप" jump={[[me, 0], [me + 0.15, 1], [what, 0], [what + 0.12, 1]]} /></g>} shots={[[back2, 940, 640, 1.35], [me, 1000, 620, 1.5], [yes, 1050, 680, 1.6], [but, 1110, 660, 1.6], [LE(2) + 0.4, 1150, 640, 1.75]]}>
        <Snake t={t} leaf a={t > yes ? 10 : 2} talk={[[wd(2, 'मेरा'), me + 0.4]]} mood={[[0, 'happy'], [me + 0.5, 'calm'], [but, 'worry']]} pts={shape(t, [[0, LIE], [me, moved(LIE, 18, -26)], [yes, moved(LIE, 0, 20)]])} />
        {[...Array(7)].map((_, i) => <Spark key={i} x={480 + i * 74 + rnd(i) * 30} y={880 + rnd(i * 3) * 120} r={22 * Math.abs(sn(t, 1.5, i * 0.19))} c="#ffffff" />)}
        <Say t={t} at={[me - 0.05, yes - 0.1]} x={690} y={500} to={[860, 620]} text="साप" size={104} />
        <Animal t={t} {...mouse} walk={[[me + 0.3, 1120, 990], [yes - 0.2, 1000, 1030], [but - 0.1, 1000, 1030], [but + 0.5, 1110, 990]]} flip={[[0, false], [but + 0.6, false]]} hop={[yes + 0.05, what]} high={40} />
        <Say t={t} at={[yes, but - 0.05]} x={1235} y={862} to={[1070, 890]} text="साफ़" size={64} w={80}><path d="M-34 30L-8 54L42 2" stroke="#4caf50" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${pr(t, yes + 0.3, yes + 0.7)} 2`} /></Say>
        <Puffs t={t} at={[what - 0.2, LE(2) - 0.2]} x={1330} y={600} text="?" size={84} c="#ef4f5f" />
      </Terrace>
      {leaves}
    </g>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const nose = wd(3, 'नाक'), run = wd(3, 'चूहे') + 0.25, tie = wd(3, 'मफ़लर'), all = wd(3, 'पूरा'), end = wd(3, 'है', 2),
    q = mix(0.085, 1, pr(t, tie, end - 0.1, (x) => x * x * (3 - 2 * x))),
    body = spine(LIE, 0.6, t, 1),
    i = Math.min(body.length - 1, Math.floor(q * body.length)),
    p = body[i], n = body[Math.min(body.length - 1, i + 3)],
    on = t > tie;
  return (
    <Terrace t={t} board={<Word t={t} {...NAME} text="साप" />} shots={[[L(3) - 0.4, 1040, 560, 1.6], [nose + 0.2, 1000, 600, 2], [run, 980, 700, 1.6], [tie + 0.6, 900, 740, 1.55], [all - 0.2, 720, 790, 1.5], [end, 820, 780, 1.4], [LE(3) + 0.5, 830, 770, 1.34]]}>
      <Snake t={t} wrap={on ? q : 0} a={t > all ? 16 : 0} mood={[[0, 'worry'], [nose, 'sad'], [all, 'worry']]} pts={LIE} />
      {t > nose - 0.1 && t < run && <g><circle cx={978} cy={631} r={24 + 4 * sn(t, 0.5)} fill="#ff6a5a" opacity={0.55} /><path d="M960 612L997 650M997 612L960 650" stroke="#e8333f" strokeWidth={10} strokeLinecap="round" opacity={pr(t, nose, nose + 0.2)} /></g>}
      {!on && <Animal t={t} {...mouse} walk={[[run, 1120, 990], [tie, 930, 850]]} hop={[nose]} />}
      {!on && t > run && <g transform={`translate(${mix(1090, 925, pr(t, run, tie))} ${mix(890, 760, pr(t, run, tie))})`}><path d="M-60 10Q0 -20 60 10L56 40Q0 12 -56 40Z" fill="#ef4f5f" {...K} /><path d="M-22 -2L-20 28M22 -2L20 28" stroke="#ffd766" strokeWidth={12} /></g>}
      {on && <Animal t={t} {...mouse} s={1.05} x={t > end ? p.x + 50 : p.x} y={p.y - 8 - Math.abs(Math.sin(t * 15)) * 26 * (t < end - 0.1 ? 1 : 0)} flip={n.x < p.x - 2} a={t < end ? (n.x < p.x ? -8 : 8) : 0} shade={0} />}
      <Puffs t={t} at={[end, LE(3) + 0.1]} x={1030} y={760} text="!" size={70} c="#ef4f5f" />
    </Terrace>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const kheer = wd(4, 'खीर'), self = wd(4, 'अपने-आप'), less = wd(4, 'कम'), snake = wd(4, 'साँप') - 0.1, moon = wd(4, 'चाँद'), name = wd(4, 'नाम'), lack = wd(4, 'कमी');
  return (
    <Terrace t={t} board={<Word t={t} {...NAME} text="साप" />} pot={<Pot t={t} tail full={1 - 0.95 * pr(t, self, snake + 0.4)} spoon={t < snake ? (t - kheer + 0.3) / 1.05 : undefined} />} shots={[[L(4) - 0.4, 1440, 720, 1.5], [less, 1480, 690, 1.8], [snake, 1480, 690, 1.85], [snake, 930, 640, 1.5], [moon - 0.1, 1100, 440, 1.35], [name, 1130, 420, 1.42], [LE(4) + 0.4, 1150, 410, 1.5]]}
      moon={<g><Moon t={t} x={MX} y={MY} w={230} mood={[[0, 'calm'], [moon, 'wow'], [name, 'think'], [lack, 'happy']]} look="down" /><Hat x={MX} y={MY - 226} a={-8 + sn(t, 3) * 2} dot={Math.max(0, sn(t, 1.2)) * pr(t, lack, lack + 0.3)} /></g>}>
      <Snake t={t} wrap={1} a={-20 * pr(t, snake + 0.3, moon)} talk={[[wd(4, 'मेरे'), LE(4)]]} mood={[[0, 'worry'], [moon, 'sad']]} pts={shape(t, [[0, LIE], [moon, moved(LIE, 14, -46)]])} />
      <Say t={t} at={[name - 0.1, LE(4) + 0.3]} x={700} y={330} to={[880, 500]} text="साप?" size={92} />
      <Animal t={t} {...mouse} x={1110} y={990} flip={[[0, false], [moon, false]]} hop={moon + 0.2} high={30} />
    </Terrace>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  const off = wd(5, 'टोपी'), take = wd(5, 'यह'), word = wd(5, 'चंद्रबिंदु'), small = wd(5, 'छोटा'), dot = wd(5, 'ऊपर'), nose = wd(5, 'नाक'), fall = wd(5, 'अब') + 0.1,
    e = pr(t, off, take + 0.2), f = pr(t, fall, LE(5) + 0.5),
    x = mix(mix(MX, 1010, e), 985, f) + Math.sin(f * 9) * 50 * (1 - f) * (f > 0 ? 1 : 0),
    y = mix(mix(MY - 226, 262, e), 460, f) - Math.sin(e * Math.PI) * 60,
    s = mix(mix(1, 2.1, e), 0.95, f);
  return (
    <Terrace t={t} board={<Word t={t} {...NAME} text="साप" />} pot={<Pot t={t} tail full={0.05} />} shots={[[L(5) - 0.4, 1260, 300, 1.6], [off, 1260, 260, 1.75], [take + 0.3, 1150, 260, 1.8], [dot + 0.7, 1130, 270, 1.85], [nose, 1060, 440, 1.5], [LE(5) + 0.5, 1040, 560, 1.5]]}
      moon={<Moon t={t} x={MX} y={MY} w={230} mood={[[0, 'happy'], [take, 'proud'], [word, 'happy'], [nose, 'sly']]} look={[[0, 'left'], [nose, 'down']]} talk={[take, LE(5)]} hop={[off - 0.1]} high={26} />}>
      <Snake t={t} a={-20} mood={[[0, 'worry'], [word, 'happy']]} pts={moved(LIE, 14, -46)} hum={[[nose, LE(5) + 0.5]]} />
      <Animal t={t} {...mouse} x={1110} y={990} />
      <Hat x={x} y={y} s={s} a={-8 * (1 - e) + Math.sin(f * 12) * 16 * (1 - f)} moon={Math.sin(cl((t - small) / 1.2) * Math.PI)} dot={Math.sin(cl((t - dot) / 1) * Math.PI)} />
      {t > word - 0.1 && t < fall + 0.2 && <Word t={t} text="चंद्रबिंदु" x={1010} y={446} size={96} show={[word - 0.05, fall + 0.1]} c="#ef4f5f" />}
    </Terrace>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const wear = wd(6, 'पहना'), me = wd(6, 'साँप', 2), rat = wd(6, 'चूहा'), shiver = wd(6, 'काँप'), oh = wd(6, 'अरे'), come = wd(6, 'आइए'), kheer = wd(6, 'खीर'),
    on = t > wear, y = mix(420, 530, pr(t, wear - 0.5, wear, (x) => x * x));
  return (
    <Terrace t={t} pot={<Pot t={t} full={0} lid={0} />} board={<Word t={t} {...NAME} text="साँप" arrive={[[me + 0.12, 'ँ']]} gap start={[960, 500]} hot={[[0, -1], [me + 0.1, 'ँ']]} hotC="#f07f00" />}
      shots={[[L(6) - 0.4, 1040, 600, 1.5], [wear, 1010, 600, 1.6], [me - 0.1, 1040, 580, 1.6], [rat, 1120, 660, 1.65], [oh, 1120, 700, 1.65], [kheer, 1260, 690, 1.35], [LE(6) + 0.4, 1290, 690, 1.35]]} knocks={[me + 0.15]}>
      <Snake t={t} hat={on} a={t > me ? 0 : -6} talk={[[me, me + 0.5]]} hum={[[me - 0.1, rat + 0.3]]} mood={[[0, 'happy'], [wear, 'laugh'], [wear + 0.4, 'happy'], [rat, 'calm'], [come, 'laugh']]} pts={shape(t, [[0, moved(LIE, 14, -26)], [me, moved(LIE, 30, -40)], [oh, LIE], [kheer + 0.3, moved(LIE, 60, 14)]])} />
      {!on && <Hat x={900} y={y} s={0.95} a={sn(t, 0.9) * 8} />}
      {t > me && t < me + 0.9 && [...Array(9)].map((_, i) => <Spark key={i} x={1205 + Math.cos(i * 0.7) * 190 * pr(t, me, me + 0.8)} y={560 + Math.sin(i * 0.7) * 160 * pr(t, me, me + 0.8)} r={26 * (1 - pr(t, me + 0.3, me + 0.9))} />)}
      {/* only now it understands whom it has washed and wrapped; then it is very polite */}
      <Animal t={t} {...mouse} walk={[[rat + 0.1, 1120, 990], [rat + 0.5, 1235, 985], [come - 0.1, 1235, 985], [come + 0.25, 1180, 1000]]} flip={[[0, false], [rat + 0.6, false], [kheer - 0.1, true]]} hop={[me + 0.15, oh]} high={110} shake={[shiver - 0.35, shiver, shiver + 0.4]} a={t > come + 0.3 && t < kheer ? -20 * Math.sin(cl((t - come - 0.3) / (kheer - come - 0.3)) * Math.PI) : 0} />
      <Puffs t={t} at={[rat + 0.2, oh - 0.7]} x={1330} y={820} text="!" size={80} c="#ef4f5f" />
    </Terrace>
  );
};

// ---- lines 7 to 9: the moon's own name stands on the terrace, and something is missing on top
const BIG = {x: 965, y: 905, size: 372},
  SIT: P = [992, 352]; // the middle of the rolled-up snake, over चा
const Aside: React.FC<{children: React.ReactNode}> = ({children}) => <g transform="translate(90 0)">{children}</g>;
/** the moon without its hat: pale */
const Pale = <circle cx={MX} cy={MY - 115} r={114} fill="#4a5cb4" />;
const LOW = LIE.map(([x, y]) => [560 + (x - 860) * 0.7, y + 20] as P);
const S7: React.FC<{t: number}> = ({t}) => {
  const up = wd(7, 'ऊपर'), me = wd(7, 'चाद'), ask = wd(7, 'क्या'), end = LE(7);
  return (
    <Terrace t={t} board={null} lit={-0.1} shots={[[L(7) - 0.4, 900, 660, 1.5], [up, 1200, 300, 1.6], [me - 0.3, 1200, 320, 1.5], [me + 0.3, 1060, 520, 1.15], [ask, 1000, 520, 1.25], [end + 0.9, 960, 480, 1.4], [end + 2, 880, 540, 1.4]]} knocks={[me + 0.1]} pot={<Aside><Pot t={t} full={0} lid={0} /></Aside>}
      moon={<g>{Pale}<Moon t={t} x={MX} y={MY} w={230} o={0.78} mood="sad" look="down" talk={[wd(7, 'मेरा'), me + 0.4]} shake={me + 0.1} /></g>}>
      <Word t={t} {...BIG} text="चाँद" drop={me + 0.1} gap arrive={[[999, 'ँ']]} c="#ffd766" hotC="#ff5a5f" />
      <Snake t={t} hat a={mix(0, -16, pr(t, up - 0.2, up + 0.3))} mood={[[0, 'happy'], [me, 'worry'], [end + 1.3, 'calm']]} pts={LOW} />
      <Animal t={t} {...mouse} walk={[[me + 0.3, 830, 1010], [ask, 1240, 1030]]} hop={[me + 0.1, end + 1.1]} flip={[[0, false], [ask + 0.1, true]]} />
      <Puffs t={t} at={[ask, end + 1]} x={730} y={400} text="?" size={120} c="#ef4f5f" />
    </Terrace>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const a0 = wd(8, 'चंद्रबिंदु'), his = wd(8, 'साँप'), roll = wd(8, 'मुड़कर'), moon = wd(8, 'चाँद'), rat = wd(8, 'उछलकर'), dot = wd(8, 'बिंदी'),
    low = LOW,
    e = pr(t, roll - 0.2, moon), j = cl((t - rat + 0.1) / (dot - rat + 0.1)),
    mx = mix(1240, SIT[0] + 22, j), my = mix(1030, SIT[1] + 62, j) - 4 * j * (1 - j) * 250;
  return (
    <Terrace t={t} board={null} shots={[[L(8) - 0.4, 720, 620, 1.5], [a0 + 0.3, 660, 560, 1.9], [his + 0.5, 680, 560, 1.8], [roll, 860, 540, 1.3], [moon, 980, 450, 1.35], [rat, 1040, 520, 1.3], [dot, 980, 400, 1.55], [LE(8) + 0.4, 980, 390, 1.65]]} knocks={[dot + 0.05]} pot={<Aside><Pot t={t} full={0} lid={0} /></Aside>}
      moon={<g>{Pale}<Moon t={t} x={MX} y={MY} w={230} o={0.8} mood={[[0, 'sad'], [moon, 'wow'], [dot, 'happy']]} look="left" /></g>}>
      <Word t={t} {...BIG} text={t < roll ? 'चाँद' : 'चाद'} gap arrive={[[999, 'ँ']]} c="#ffd766" hotC="#ff5a5f" />
      {t > moon && <Glow x={SIT[0]} y={SIT[1] + 20} r={260} c="#ffe27a" o={0.55 * pr(t, moon, moon + 0.3) + 0.3 * pr(t, dot, dot + 0.2)} />}
      <Snake t={t} hat={t < roll} k={mix(0.6, 0.36, e)} moon={e} wig={1 - e} shade={e < 0.3} a={mix(0, 12, e)} mood={[[0, 'worry'], [his, 'proud'], [roll, 'happy'], [dot, 'laugh']]} pts={shape(t, [[0, low], [moon, bowl(SIT[0], SIT[1], 138), moon - roll + 0.2]]).map(([x, y]) => [x, y - Math.sin(e * Math.PI) * 120] as P)} />
      {t > a0 - 0.1 && t < his + 1 && [0, 1, 2, 3, 4].map((i) => <Spark key={i} x={600 + Math.cos(i * 1.3 + t) * 110} y={500 + Math.sin(i * 1.3 + t) * 80} r={18 + 8 * sn(t, 0.7, i * 0.2)} />)}
      <Animal t={t} {...mouse} s={mix(1.25, 0.72, j)} x={mx} y={my} hop={[a0]} flip={j < 0.1} a={j > 0 && j < 1 ? -360 * j : 0} shade={j > 0 ? 0 : 0.9} />
      {t > dot && t < dot + 0.8 && [...Array(10)].map((_, i) => <Spark key={i} x={SIT[0] + 20 + Math.cos(i * 0.63) * 230 * pr(t, dot, dot + 0.7)} y={SIT[1] + Math.sin(i * 0.63) * 170 * pr(t, dot, dot + 0.7)} r={28 * (1 - pr(t, dot + 0.3, dot + 0.8))} />)}
    </Terrace>
  );
};

const S9: React.FC<{t: number}> = ({t}) => {
  const shine = wd(9, 'चमककर'), me = wd(9, 'चाँद', 2), g = pr(t, shine - 0.2, shine + 0.4);
  return (
    <Terrace t={t} board={null} lit={0.7 * g} shots={[[L(9) - 0.4, 1120, 400, 1.5], [shine, 1160, 400, 1.35], [me, 1080, 480, 1.2], [LE(9) + 0.5, 1060, 480, 1.25]]} pot={<Aside><Pot t={t} full={0} lid={0} /></Aside>}
      moon={<g><Glow x={MX} y={MY - 115} r={200 + 330 * g + 14 * sn(t, 1.3)} c="#fff0b0" o={0.35 + 0.5 * g} /><Moon t={t} x={MX} y={MY} w={mix(230, 262, g)} mood={[[0, 'happy'], [shine, 'laugh']]} look="left" talk={[wd(9, 'मेरा'), LE(9)]} hop={[me]} high={34} /></g>}>
      <Word t={t} {...BIG} text="चाद" c="#ffd766" jump={[[me, 0], [me + 0.14, 1]]} />
      <g transform={`translate(0 ${-Math.abs(Math.sin(cl((t - me) / 0.42) * Math.PI)) * 70})`}>
        <Glow x={SIT[0]} y={SIT[1] + 20} r={270} c="#ffe27a" o={0.8} />
        <Snake t={t} k={0.36} moon={1} wig={0} shade={false} a={12} mood={[[0, 'happy'], [me, 'laugh']]} pts={bowl(SIT[0], SIT[1], 138)} />
        <Animal t={t} {...mouse} s={0.72} x={SIT[0] + 22} y={SIT[1] + 62} shade={0} />
      </g>
      {(() => { const f = pr(t, shine - 0.35, shine + 0.45); return <g><Hat x={mix(SIT[0], MX, f)} y={mix(SIT[1] + 60, MY - 256, f) - Math.sin(f * Math.PI) * 60 - Math.abs(Math.sin(cl((t - me) / 0.52) * Math.PI)) * 34} s={mix(0.3, 1.05, f)} a={-8 * f} moon={1 - f} />{f > 0 && f < 1 && [1, 2, 3].map((i) => <Spark key={i} x={mix(SIT[0], MX, f - i * 0.08)} y={mix(SIT[1] + 60, MY - 256, f - i * 0.08) - Math.sin(f * Math.PI) * 60} r={24 - i * 5} />)}</g>; })()}
      <Say t={t} at={[me - 0.05, LE(9) + 0.6]} x={1530} y={470} to={[1400, 290]} text="चाँद" size={100} />
    </Terrace>
  );
};

const S10: React.FC<{t: number}> = ({t}) => {
  const a = wd(10, 'गुनगुनाया'), b = wd(10, 'चूहा'), c = wd(10, 'चाँद'), d = wd(10, 'पूरी'), pot = wd(10, 'खीर'), too = wd(10, 'भी'), end = LE(10),
    up = 0.45 * pr(t, end + 0.5, end + 0.8, back) + 0.55 * pr(t, end + 1.3, end + 1.65, back),
    lit = 0.5;
  return (
    <Terrace t={t} board={null} lit={lit} shots={[[L(10) - 0.4, 860, 640, 1.5], [a, 900, 620, 1.6], [b + 0.2, 1010, 700, 1.6], [c + 0.1, 1200, 330, 1.5], [d + 0.2, 1000, 520, 1.04], [pot - 0.1, 1100, 560, 1.1], [pot + 0.4, 1440, 660, 1.6], [end + 0.4, 1470, 640, 1.8], [end + 1.9, 1440, 640, 1.65], [end + 3, 1360, 640, 1.45], [end + 5, 1350, 640, 1.48]]}
      pot={<Pot t={t} full={0} lid={0} cat={up} rattle={t > pot && t < end + 0.5} />}
      moon={<g><Glow x={MX} y={MY - 115} r={300} c="#fff0b0" o={0.6} /><Moon t={t} x={MX} y={MY} w={230} mood={[[0, 'calm'], [c, 'proud'], [end + 1.4, 'wow']]} look="down" dance={[c, end + 0.4]} /><g transform={`translate(0 ${sn(t, 1) * 3})`}><Hat x={MX} y={MY - 226} a={-6} /></g></g>}>
      {/* the whole night hums: notes from everybody, stars that beat time */}
      {t > d && t < end + 0.6 && [...Array(9)].map((_, i) => <Puffs key={i} t={t} at={[d + i * 0.07, end - 0.3]} x={480 + i * 128} y={330 + (i % 3) * 120} text="note" size={54} c={['#ef4f5f', '#ffb000', '#3f8fd0', '#58b455'][i % 4]} />)}
      <Animal t={t} id="crow" x={700} y={624} s={0.62} dance={[d, end + 0.5]} shade={0} />
      <Animal t={t} id="tortoise" x={590} y={862} s={0.5} dance={[d, end + 0.5]} />
      <Snake t={t} hat mood={[[0, 'happy'], [a, 'proud'], [end + 1.4, 'happy']]} hum={[[a, end + 0.3]]} a={(t > a && t < end + 0.3 ? sn(t, 1) * 7 : 0) + 4} pts={shape(t, [[0, LIE], [end + 2.9, moved(LIE, 190, 26, 3), 0.9]])} />
      <Puffs t={t} at={[a, c]} x={1010} y={560} text="note" size={64} c="#ffb000" />
      <Animal t={t} {...mouse} walk={[[end + 1.9, 1110, 1000], [end + 2.5, 1215, 1000]]} dance={[b, end + 0.4]} hop={[end + 1.5]} high={90} flip={[[0, false], [end + 2.55, false]]} />
      <Puffs t={t} at={[b, d]} x={1180} y={780} text="note" size={56} c="#ef4f5f" />
      <Puffs t={t} at={[c, d + 0.5]} x={1470} y={170} text="note" size={60} c="#ffffff" />
      <Puffs t={t} at={[pot + 0.3, end + 0.2]} x={1560} y={600} text="note" size={60} c="#58b455" />
      <Puffs t={t} at={[end + 3.1, end + 3.6]} x={1620} y={480} text="note" size={60} c="#ffb000" />
    </Terrace>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#4fb4ea', 960, 860]},
  {C: S3, k: 'cut'},
  {C: S4, from: ['#ffc23d', 1300, 640]},
  {C: S5, k: 'cut'},
  {C: S6, k: 'cut'},
  {C: S7, from: ['#5a6fd6', 1200, 300]},
  {C: S8, k: 'cut'},
  {C: S9, k: 'zoom', from: ['#ffc23d', 960, 400]},
  {C: S10, k: 'dis'},
];
