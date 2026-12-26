// "How Does Dinner Find Your Nose?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, GOLD, Glow, L, LE, Layer, Motes, Pic, Place, Point, Pop, Rain, Rays, Recap, Shimmer, Spark, Streaks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {BOOT, BOWL, Bead, BigOnion, Bonk, Boy, Bumper, Buzz, Cube, Curl, Flames, GLASS, HC, Heat, House, Lens, Link, Note, Onion, Paint, Pan, Slice, SpoutJug, Steam, Stool, Tea, Trail, VesselBack, VesselFront, at, flight, gas, lin, pile, popIn, shiver, wallsOf, type Feel, type Hit, type Kind, type Vessel} from './cast';

type T = {t: number};

/* a painted place that shares the camera with the action, so that things can touch what is painted; it never shows its edge */
const inside = (v: View): View => {
  const X = 1044 - 960 / v.z,
    Y = 582 - 540 / v.z;
  return {...v, cx: 960 + cl(v.cx - 960, -Math.max(0, X), Math.max(0, X)), cy: 540 + cl(v.cy - 540, -Math.max(0, Y), Math.max(0, Y))};
};
const Room: React.FC<{id: string; v: View; children?: any; dim?: number}> = ({id, v, children, dim = 0}) => (
  <Layer v={v}>
    <Pic id={id} x={-96} y={-54} w={2112} />
    {id === 'bedroom' && <Glow x={1045} y={492} r={330} c="#ffd98a" o={0.5} />}
    {id === 'bedroom' && <Glow x={1760} y={950} r={210} c="#ffb35a" o={0.55} />}
    {dim > 0 && <rect x={-200} y={-200} width={2400} height={1500} fill="#08101f" opacity={dim} />}
    {children}
  </Layer>
);
/* a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffd98a'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />
    </g>
  );

/* 0  Someone is frying onions, two rooms away ... your stomach already knows. */
const S0: React.FC<T> = ({t}) => {
  const dash = wd(0, 'two') - 0.2,
    door = wd(0, 'The') + 0.05,
    shut = wd(0, 'shut'),
    under = shut + 0.12,
    cut = shut + 0.5,
    look = wd(0, 'cannot'),
    rum = wd(0, 'stomach') - 0.05,
    knows = wd(0, 'knows') - 0.3;
  if (t < cut) {
    const v = knock(
      fly(t, [[0, 955, 790, 2.5], [0.9, 955, 720, 1.75], [dash, 1010, 600, 1.28], [dash + 0.95, HC + 700, 560, 1.12], [door + 0.2, HC + 930, 560, 1.32], [under - 0.05, HC + 940, 600, 1.4], [cut + 0.05, HC + 955, 868, 4.2]]),
      t, shut, 14,
    );
    const pts: P[] = [[955, 850], [900, 730], [1030, 640], [1010, 520], [1260, 470], [1700, 560], [2200, 470], [HC + 420, 600], [HC + 720, 480], [HC + 905, 560]],
      u = kf(t, [[0.25, 0], [1.5, 0.36], [dash, 0.44], [door - 0.05, 0.985], [9, 0.985]], (x) => x * x * (3 - 2 * x)),
      k = Math.max(0, Math.sin(cl((t - door) / (shut - door + 0.1)) * Math.PI * 3)),
      dn = pr(t, under, cut);
    const pts2: P[] = dn > 0 ? [...pts.slice(0, 9), [HC + 930, mix(560, 700, dn)], [mix(HC + 905, HC + 950, dn), mix(560, 880, dn)]] : pts;
    return (
      <g>
        <Paint />
        <House t={t} v={v} rooms={t < dash - 0.1 ? [0] : [0, 1]}>
          <Steam t={t} x={960} y={820} n={7} h={330} w={200} />
          <Pan t={t} x={955} y={850} w={330} toss={Math.max(0, Math.sin(cl((t - 0.35) / 0.75) * Math.PI)) * 0.9} a={-10 * Math.sin(cl((t - 0.2) / 0.5) * Math.PI)} />
          <defs>
            <clipPath id="abovedoor">
              <rect x={-300} y={-300} width={HC + 1400} height={1176} />
              <rect x={HC + 1090} y={-300} width={3000} height={1700} />
            </clipPath>
          </defs>
          <g clipPath="url(#abovedoor)">
            <g transform={`translate(${-k * 26} 0)`}>
              <Curl t={t} pts={pts2} a={Math.max(0, (t - dash) * 0.28)} b={dn > 0 ? 0.99 : u} w={mix(46, 26, dn)} hand={t > door - 0.1 && dn <= 0 ? 'fist' : 'open'} hs={1.25} wave={13} />
            </g>
          </g>
          {[0, 1, 2].map((i) => {
            const a = door + ((i + 0.5) / 3) * (shut - door + 0.1);
            return <Bonk key={i} t={t} a={a} x={HC + 965} y={560} r={44} c="#ffe08a" />;
          })}
        </House>
        <Motes t={t} n={24} c="#ffe2a6" o={0.5} r={3.4} />
        {t > dash && t < door && <Streaks t={t} o={0.35 * Math.sin(cl((t - dash) / (door - dash)) * Math.PI)} c="#ffe9c0" />}
      </g>
    );
  }
  const BX = 1000,
    BH = 860,
    pull = pr(t, knows, knows + 0.75, eio),
    lifted = t > knows + 0.12,
    sw = sn(t, 1.7);
  const v = knock(
    fly(t, [[cut - 0.02, 1690, 860, 2.9], [cut + 0.6, 1230, 690, 1.42], [look + 0.6, 1150, 660, 1.36], [rum - 0.1, 1080, 680, 1.45], [rum + 0.35, 1000, 765, 1.72], [knows - 0.05, 1000, 755, 1.7], [knows + 0.5, 1170, 575, 1.26], [LE(0) + 0.6, 1230, 560, 1.32]]),
    t, rum + 0.1, 13, 0.9,
  );
  const fx = mix(BX + 10, 1130, pull),
    fy = 1030 - 90 * pull + sw * 10,
    nose = at('float', fx, fy, BH, 938, 316),
    quake = t > rum && t < knows ? Math.sin(t * 60) * 5 * cl(1.3 - (t - rum)) : 0;
  const free: P[] = [[1760, 960], [1640, 985], [1520, 1000], [1400, 960], [1330, 840], [1350, 700], [1290, 600]],
    hook: P[] = [[1760, 960], [1690, 900], [1640, 760], [1560, 640], [1450, 600], [nose[0] + 90, nose[1] + 26], [nose[0] + 34, nose[1] + 8]],
    pts = free.map((p, i) => [mix(p[0], hook[i][0], pr(t, knows - 0.25, knows + 0.12)), mix(p[1], hook[i][1], pr(t, knows - 0.25, knows + 0.12))] as P),
    gone = pr(t, look - 0.1, look + 0.25) * (1 - pr(t, wd(0, 'And') + 0.1, wd(0, 'And') + 0.4));
  return (
    <g>
      <Paint />
      <Room id="bedroom" v={inside(v)}>
        {!lifted && <ellipse cx={BX} cy={1042} rx={210} ry={16} fill="#0a0612" opacity={0.45} />}
        {lifted && <ellipse cx={fx} cy={1050} rx={170} ry={13} fill="#0a0612" opacity={0.35} />}
        {lifted ? (
          <Boy t={t} id="float" x={fx} y={fy} gh={BH} mood={t > knows + 0.8 ? 'happy' : 'shock'} lx={0.8} ly={0.1} a={-6 * pull + sw * 2} />
        ) : (
          <Boy t={t} id="read" x={BX + quake} y={1050 - Math.abs(quake)} gh={BH} mood={t > rum ? 'shock' : t > look ? 'worry' : 'calm'} lx={t > rum ? 0 : t > look ? kf(t, [[look, 0.2], [look + 0.25, 0.95], [look + 0.55, 0.95], [look + 0.8, -0.95]]) : 0.1} ly={t > rum ? 0.9 : t > look ? 0 : 0.9} />
        )}
        <defs>
          <clipPath id="belowdoor">
            <path d="M-100 -100H1590V946H2100V1300H-100Z" />
          </clipPath>
        </defs>
        <g clipPath={lifted ? undefined : 'url(#belowdoor)'}>
          <Curl t={t} pts={pts} b={kf(t, [[cut, 0.02], [cut + 0.85, 0.7], [look - 0.1, 0.98], [99, 0.98]])} w={34} hand={t > knows - 0.15 ? 'hook' : 'open'} hr={t > knows ? 192 : t > cut + 0.5 ? 205 + sn(t, 0.5) * 18 : undefined} wave={11} ghost={gone} />
        </g>
        {t > rum && t < knows + 0.1 && (
          <g fill="none" stroke={GOLD} strokeLinecap="round">
            {[0, 1, 2].map((i) => {
              const q = ((t - rum) * 1.7 + i / 3) % 1;
              return [-1, 1].map((d) => <path key={i + ':' + d} d={`M${BX + d * (110 + q * 150)} ${760 - q * 60}Q${BX + d * (146 + q * 190)} 830 ${BX + d * (110 + q * 150)} ${900 + q * 60}`} strokeWidth={13 * (1 - q)} opacity={(1 - q) * 1.2} />);
            })}
          </g>
        )}
      </Room>
      <Motes t={t} n={24} c="#ffe2a6" o={0.5} r={3.4} />
      <Pop t={t} a={rum + 0.05} b={knows - 0.05} x={420} y={330} s={124} c={GOLD} r={-8}>
        GRRROWL!
      </Pop>
    </g>
  );
};

/* 1  So how did an onion get into your nose? A tiny piece of it flew there. Really. */
const S1: React.FC<T> = ({t}) => {
  const on = wd(1, 'onion') - 0.1,
    pop = wd(1, 'nose?') + 0.12,
    cut = wd(1, 'A') - 0.1,
    piece = wd(1, 'piece') - 0.1,
    flew = wd(1, 'flew') - 0.05,
    re = wd(1, 'Really.');
  const p = pr(t, cut, cut + 0.5, ei);
  const nx = 900,
    ny = 540,
    gh = 1560,
    k = gh / 1695;
  const near = () => {
    const push = t > on + 0.1 && t < pop ? 0.5 + 0.5 * Math.sin((t - on) * 17) : 0,
      out = pr(t, pop, pop + 0.7, lin),
      ox = t < pop ? kf(t, [[on - 0.9, 2200], [on, nx + 262], [pop, nx + 236]], (x) => x) - push * 34 : nx + 200 + out * 1150,
      oy = 560 - (t < on ? Math.abs(Math.sin((t - on) * 7.4)) * 120 : 0) - Math.sin(out * Math.PI) * 260,
      squash = t > on && t < pop ? 0.06 + push * 0.16 : 0,
      v = knock(knock(fly(t, [[L(1) - 0.4, 700, 520, 1.5], [on, 820, 480, 1.72], [pop, 860, 480, 1.85], [cut + 0.6, 800, 480, 1.7]]), t, on, 12), t, pop, 22);
    return (
      <g>
        <Room id="bedroom" v={inside(v)} dim={0.28} />
        <g transform={`translate(${(v.cx - 820) * -0.4} ${sn(t, 2.8) * 4})`}>
          <Curl t={t} pts={[[2050, 760], [1700, 640], [1420, 760], [1160, 640], [nx - 14, ny + 34]]} b={0.995} a={pr(t, on - 0.9, on - 0.1)} w={40} hand={null} wave={16} />
          <g transform={`rotate(${-push * 2.4} ${nx - 300} 1200)`}>
            <Boy t={t} id="sniff" x={nx + (231 - 400) * k} y={ny + (1696 - 240) * k} gh={gh} open={t > on ? 1 : 0} ly={0.6} puff={t < on ? 0.6 + 0.6 * sn(t, 1.1) : push} />
          </g>
          <BigOnion t={t} x={ox} y={oy} r={185} sq={squash} a={t > pop ? out * 420 : t < on ? sn(t, 0.42) * 6 : 0} feel={t > pop ? 'dizzy' : t > on ? 'strain' : 'joy'} go={t < on ? 1 : 0.4} />
          {[0, 1, 2].map((i) => (
            <Bonk key={i} t={t} a={on + 0.02 + i * 0.37} x={nx + 40} y={ny - 30} r={70} c="#ffe08a" />
          ))}
        </g>
        <Pop t={t} a={pop} b={cut + 0.4} x={1330} y={200} s={130} c="#ff9a80" r={4}>
          too big!
        </Pop>
      </g>
    );
  };
  const pan = () => {
    const v = fly(t, [[cut, 955, 760, 1.5], [piece - 0.1, 930, 820, 3.1], [flew, 940, 810, 3.1], [flew + 0.7, 960, 620, 1.5], [LE(1) + 0.6, 960, 600, 1.62]]),
      [sx, sy] = proj(inside(v), 905, 838),
      up = pr(t, piece, piece + 0.22, back),
      go = pr(t, flew, flew + 0.62, ei),
      sit = pr(t, flew + 0.62, flew + 1.05, back),
      x = mix(sx, 960, go) + Math.sin(go * Math.PI) * 260,
      y = mix(sy - 60 * up, 640, go) - Math.sin(go * Math.PI) * 190 + (go >= 1 ? sn(t, 1.6) * 10 : 0),
      r = up * mix(42, mix(250, 205, sit), go);
    return (
      <g>
        <Room id="kitchen" v={inside(v)} dim={go * 0.3}>
          <Glow x={955} y={860} r={420} c="#ffb35a" o={0.5} />
          <Steam t={t} x={960} y={820} n={7} h={330} w={220} />
          <Pan t={t} x={955} y={850} w={400} toss={0.12 * Math.abs(sn(t, 1.2))}>
            <Slice x={-42} y={-8 - 6 * up} r={54} f={0.42} brown={0.7} />
          </Pan>
          {[...Array(9)].map((_, i) => {
            const a = piece + 0.25 + i * 0.16,
              q = (t - a) / 1.5;
            return q > 0 && q < 1 ? <Bead key={i} t={t} x={860 + rnd(i) * 200 + (rnd(i * 3) - 0.5) * 520 * q} y={830 - q * 520} r={15} kind="smell" feel="joy" seed={i} rot={(rnd(i) - 0.5) * 160 * q} o={cl(3 - q * 3)} /> : null;
          })}
        </Room>
        {go > 0 && go < 1 && <Rays x={960} y={600} c="#ffe48a" o={0.4 * go} a={t * 30} />}
        {go >= 1 && <Rays x={960} y={600} c="#ffd98a" o={0.2} a={t * 9} />}
        <Onion t={t} x={x} y={y} r={r} feel={go > 0 && go < 1 ? 'joy' : t > re ? 'joy' : 'smile'} arms={go > 0 && go < 1 ? 'up' : t > re - 0.1 ? 'wave' : 'down'} rot={go < 1 ? go * 360 : sn(t, 1.3) * 3 + (t > re ? Math.sin((t - re) * 11) * 5 * cl(1 - (t - re) * 1.4) : 0)} sq={t < flew && t > piece ? Math.sin((t - piece) * 26) * 0.12 : (1 - sit) * (go >= 1 ? 0.12 : 0)} fly={go > 0 && go < 1 ? 1 : 0} />
        {go >= 1 && (
          <g>
            <Point t={t} a={flew + 0.75} x={1172} y={660} dx={350} dy={-30} s={46}>
              one bit of smell
            </Point>
            <Note t={t} a={flew + 0.85}>
              not to scale
            </Note>
          </g>
        )}
      </g>
    );
  };
  return (
    <g>
      <Paint />
      {p < 1 && near()}
      <Iris id="i1" x={nx + 80} y={ny} p={p}>
        {pan()}
      </Iris>
      <Motes t={t} n={24} c="#ffe2a6" o={0.5} r={3.4} />
    </g>
  );
};

/* 2  Everything is made of particles ... They never sit still. */
const airBox = gas({n: 7, secs: 4, w: 320, h: 320, r: 24, v: 330, seed: 4}),
  airStage = gas({n: 1, secs: 3, w: 1700, h: 640, r: 76, v: 1500, seed: 9});
/* what the lens shows, drawn around its middle; R = its radius */
const Micro: React.FC<{t: number; kind: Kind; s: number}> = ({t, kind, s}) => {
  if (s <= 0) return null;
  const q: any[] = [];
  if (kind === 'wood')
    for (let r = -2; r <= 2; r++)
      for (let c = -2; c <= 2; c++) {
        const i = (r + 3) * 9 + c,
          [dx, dy] = shiver(t, i, 1.8);
        q.push(<Bead key={i} t={t} x={c * 62 + dx} y={r * 62 + dy} r={31} kind="wood" seed={i} />);
      }
  if (kind === 'tea' || kind === 'you')
    for (let r = -2; r <= 2; r++)
      for (let c = -3; c <= 3; c++) {
        const i = (r + 3) * 9 + c,
          sl = kind === 'tea' ? (r % 2 ? 1 : -1) * ((t * 46) % 62) : 0,
          [dx, dy] = shiver(t, i, kind === 'you' ? 2.6 : 1);
        q.push(<Bead key={i} t={t} x={(c + (r % 2 ? 0.5 : 0)) * 62 + sl + dx} y={r * 55 + sn(t, 0.9, rnd(i)) * 5 + dy} r={30} kind={kind} feel={kind === 'you' ? 'joy' : 'calm'} seed={i} />);
      }
  if (kind === 'air') for (let i = 0; i < 7; i++) q.push(<Bead key={i} t={t} x={airBox().at(t - 20.4, i)[0] - 160} y={airBox().at(t - 20.4, i)[1] - 160} r={24} kind="air" seed={i + 1} feel="joy" wind={i * 70} />);
  return <g transform={`scale(${s})`}>{q}</g>;
};
const S2: React.FC<T> = ({t}) => {
  const made = wd(2, 'made') - 0.1,
    far = wd(2, 'far') - 0.1,
    desk = wd(2, 'desk.'),
    tea = wd(2, 'tea.'),
    air = wd(2, 'air.'),
    you = wd(2, 'You.'),
    cut = wd(2, 'here') - 0.2,
    sec = wd(2, 'secret.'),
    nev = wd(2, 'never'),
    still = wd(2, 'still.');
  if (t < cut) {
    const stops: [number, Kind, number, number, string][] = [[desk, 'wood', 1300, 700, 'your desk'], [tea, 'tea', 905, 585, 'your tea'], [air, 'air', 955, 300, 'the air'], [you, 'you', 560, 640, 'you!']];
    const lx = kf(t, [[far + 0.5, 2300], [desk - 0.1, 1300], [desk + 0.35, 1300], [tea, 905], [tea + 0.4, 905], [air, 955], [air + 0.35, 955], [you, 560], [99, 560]]),
      ly = kf(t, [[far + 0.5, 300], [desk - 0.1, 700], [desk + 0.35, 700], [tea, 585], [tea + 0.4, 585], [air, 300], [air + 0.35, 300], [you, 640], [99, 640]]);
    const v = inside(knock(fly(t, [[L(2) - 0.4, 960, 540, 1.24], [made, 960, 540, 1.1], [far + 0.6, 960, 540, 1.05], [desk, 1330, 720, 1.6], [desk + 0.35, 1310, 720, 1.62], [tea, 900, 575, 1.46], [tea + 0.4, 900, 570, 1.46], [air, 900, 480, 1.42], [air + 0.35, 890, 480, 1.42], [you, 640, 560, 1.44], [cut + 0.1, 620, 556, 1.52]]), t, made + 0.1, 10));
    const near = stops.reduce((a, b) => (Math.hypot(b[2] - lx, b[3] - ly) < Math.hypot(a[2] - lx, a[3] - ly) ? b : a)),
      s = 1.15 * cl(1.15 - Math.hypot(near[2] - lx, near[3] - ly) / 170),
      p = pr(t, made, made + 0.55, eio),
      S = mix(84, 7, pr(t, far, desk - 0.55, eio)),
      fade = 1 - pr(t, desk - 0.65, desk - 0.3),
      j = shiver(t, 3, S * 0.05),
      H = S * Math.sqrt(3);
    const scene = (key: string) => (
      <Room key={key} id="bedroom" v={v}>
        <Tea t={t} x={905} y={692} s={0.8} />
        <ellipse cx={560} cy={1034} rx={150} ry={15} fill="#0a0612" opacity={0.45} />
        <Boy t={t} id="amazed" x={560} y={1040 - Math.abs(Math.sin((t - you) * 9)) * 26 * (t > you ? cl(1 - (t - you) * 1.5) : 0)} gh={820} mood={t > you ? 'laugh' : t > made ? 'shock' : 'happy'} lx={cl((lx - 560) / 500, -0.2, 1)} ly={cl((ly - 420) / 400, -0.8, 0.8)} />
      </Room>
    );
    return (
      <g>
        <Paint />
        {scene('a')}
        {p > 0 && fade > 0 && (
          <g opacity={fade}>
            <defs>
              <pattern id="dots" width={S} height={H} patternUnits="userSpaceOnUse" patternTransform={`translate(${j[0]} ${j[1]})`}>
                {[[0, 0], [S, 0], [S / 2, H / 2], [0, H], [S, H]].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r={S * mix(0.72, 0.46, p)} fill="#fff" />
                ))}
              </pattern>
              <radialGradient id="shine" cx=".34" cy=".26" r=".8">
                <stop offset="0" stopColor="#fff" stopOpacity=".55" />
                <stop offset=".35" stopColor="#fff" stopOpacity="0" />
                <stop offset="1" stopColor="#050818" stopOpacity=".6" />
              </radialGradient>
              <pattern id="gloss" width={S} height={H} patternUnits="userSpaceOnUse" patternTransform={`translate(${j[0]} ${j[1]})`}>
                {[[0, 0], [S, 0], [S / 2, H / 2], [0, H], [S, H]].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r={S * 0.46} fill="url(#shine)" stroke="#0a1020" strokeWidth={S * 0.03} />
                ))}
              </pattern>
              <mask id="beads" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
                <rect width={1920} height={1080} fill="url(#dots)" />
              </mask>
            </defs>
            <rect width={1920} height={1080} fill="#0a1230" opacity={p * 0.9} />
            <g mask="url(#beads)">{scene('b')}</g>
            <rect width={1920} height={1080} fill="url(#gloss)" opacity={p} />
          </g>
        )}
        <Layer v={v}>
          {t > far + 0.4 && (
            <g>
              <Lens x={lx} y={ly} r={138} id="lens2" bg={near[1] === 'air' ? '#7fb2dc' : near[1] === 'tea' ? '#8a3f12' : near[1] === 'you' ? '#8a2f22' : '#5a3010'}>
                <Micro t={t} kind={near[1]} s={s} />
              </Lens>
              <Onion t={t} x={lx + 196} y={ly + 196} r={34} feel="joy" lx={-0.8} ly={-0.6} hands={[[-26, -42], [22, -34]]} fly={1} rot={8} />
            </g>
          )}
        </Layer>
        <Motes t={t} n={24} c="#ffe2a6" o={0.5} r={3.4} />
        <Pop t={t} a={wd(2, 'particles,')} b={far + 0.4} x={960} y={930} s={140} c={GOLD}>
          particles
        </Pop>
        {stops.map(([a, , , , w], i) => (
          <Pop key={w} t={t} a={a - 0.05} b={(stops[i + 1]?.[0] ?? 99) - 0.3} x={[520, 1400, 1580, 1380][i]} y={[880, 190, 880, 400][i]} s={110} c={i === 3 ? GOLD : '#ffffff'}>
            {w}
          </Pop>
        ))}
        <Note t={t} a={desk} b={cut} x={1720} y={1010}>
          not to scale
        </Note>
      </g>
    );
  }
  /* four of them are asked to sit still */
  const v = inside(knock(fly(t, [[cut, 1180, 545, 2.5], [sec, 1180, 536, 2.3], [nev, 1180, 533, 2.25], [still + 0.1, 1180, 536, 2.34], [LE(2) + 0.6, 1180, 533, 2.25]]), t, still, 16)),
    X = [570, 880, 1190, 1500],
    y0 = 856,
    seat = y0 - 113 * 1.45,
    wild = pr(t, nev - 0.2, nev + 0.2, ei),
    d = Math.max(0, t - nev);
  const spot = (i: number): [number, number, Feel, number] => {
    const [a, b] = shiver(t, i, i === 0 ? 1.5 + wild * 7 : 2 + wild * 3),
      up = Math.max(0, 1 - (t - cut) / 0.35) * -500 * (1 + i * 0.4);
    if (i === 0) return [X[0] + a, seat - 86 + b + up, wild > 0.3 ? 'strain' : 'calm', 0];
    if (i === 1) return [X[1] + Math.sin(d * 7) * 62 * wild, seat - 86 + Math.abs(Math.sin(d * 7)) * 14 * wild + up, wild > 0.3 ? 'joy' : 'calm', Math.sin(d * 7) * 24 * wild];
    if (i === 3) return [X[3] + a, seat - 86 - Math.abs(Math.sin(d * 9)) * 120 * wild + up, wild > 0.3 ? 'joy' : 'calm', Math.sin(d * 4.5) * 14 * wild];
    const s = airStage().at(d, 0),
      s0 = airStage().at(0, 0),
      m = pr(t, nev, nev + 0.25);
    return [mix(X[2] + a, s[0] + 110, m), mix(seat - 86 + b + up, s[1] + 110 + (seat - s0[1] - 200) * (1 - m), m), wild > 0.1 ? 'shock' : 'calm', 0];
  };
  return (
    <g>
      <Paint />
      <Room id="bedroom" v={v} dim={0.2} />
      <Motes t={t} n={24} c="#ffe2a6" o={0.5} r={3.4} />
      {X.map((x, i) => (
        <Stool key={i} x={x + (i === 0 ? shiver(t, 9, wild * 4)[0] : 0)} y={y0} s={1.45} a={i === 2 ? pr(t, nev + 0.1, nev + 0.5, ei) * -14 * Math.sin(cl((t - nev - 0.1) / 1.2) * Math.PI) : 0} />
      ))}
      {[0, 1, 3, 2].map((i) => {
        const [x, y, f, r] = spot(i),
          k = (['wood', 'tea', 'air', 'you'] as Kind[])[i];
        return (
          <g key={i}>
            <Buzz t={t} x={x} y={y} r={86} k={i === 2 ? 0 : wild} />
            <Bead t={t} x={x} y={y} r={86} kind={k} feel={f} seed={[1, 3, 5, 2][i]} rot={r} lx={t < nev ? -0.8 : 0} wind={180 + d * 60} />
          </g>
        );
      })}
      <Onion t={t} x={mix(-160, 236, pr(t, cut, cut + 0.5, back))} y={y0 - 146} r={78} feel={t > nev + 0.2 ? 'shock' : 'sly'} lx={t > nev ? 0.9 : 0.5} arms={t > nev + 0.1 ? 'up' : 'shh'} shadow rot={t < nev ? 5 : 0} />
      <Pop t={t} a={sec - 0.05} b={nev - 0.05} x={960} y={170} s={110}>
        a secret
      </Pop>
      <Pop t={t} a={nev + 0.1} x={960} y={165} s={140} c={GOLD}>
        never still!
      </Pop>
    </g>
  );
};
/* 3  In a solid, the particles are packed tightly ... your desk stays desk-shaped. */
const GAP = 104,
  FL = 962;
type Cell = {x: number; y: number; c: number; r: number; i: number};
const DESK: Cell[] = [];
for (let r = 0; r < 6; r++)
  for (let c = 0; c < 12; c++) if (r > 2 || c < 2 || c > 9) DESK.push({x: 960 + (c - 5.5) * GAP, y: FL - 50 - r * GAP, c, r, i: r * 15 + c});
const cellAt = (c: number, r: number) => DESK.find((q) => q.c === c && q.r === r);
const S3: React.FC<T> = ({t}) => {
  const like = wd(3, 'like') - 0.1,
    hold = wd(3, 'holding'),
    only = wd(3, 'They') - 0.1,
    trem = wd(3, 'tremble'),
    spot = wd(3, 'spot.'),
    why = wd(3, 'That') - 0.1,
    desk = wd(3, 'desk'),
    real = wd(3, 'desk-shaped.') - 0.35;
  const amp = kf(t, [[trem - 0.3, 2.2], [trem, 6], [spot + 0.3, 6], [why + 0.4, 2.6]]),
    tug = t > only && t < spot + 0.15 ? pr(t, only, only + 0.55) * (0.75 + 0.25 * Math.sin(t * 15)) : 0,
    snap = t > spot + 0.15 ? Math.exp(-(t - spot - 0.15) * 7) * Math.cos((t - spot) * 40) * -0.35 : 0,
    pos = (q: Cell): P => {
      const [a, b] = shiver(t, q.i, amp * (0.85 + 0.3 * rnd(q.i)));
      return [q.x + a + (q.r === 4 && q.c === 11 ? (tug + snap) * 24 : 0), q.y + b];
    };
  const v = knock(
    knock(
      fly(t, [[L(3) - 0.4, 560, 440, 2.3], [wd(3, 'packed'), 760, 420, 2.0], [like, 980, 410, 1.9], [hold, 1060, 385, 2.5], [only - 0.15, 1080, 385, 2.5], [only + 0.45, 1500, 480, 1.9], [spot + 0.1, 1520, 480, 1.85], [why + 0.2, 1400, 520, 1.5], [desk + 0.2, 960, 560, 1.03], [real, 960, 560, 1.0], [LE(3) + 0.8, 960, 560, 1.0]]),
      t, hold + 0.1, 6,
    ),
    t, spot + 0.18, 24,
  );
  const m = pr(t, real, real + 0.75, eio),
    /* the crowd shrinks onto the real desk in the painted room: same shape, same place */
    K = 0.535,
    tx = mix(0, 1184 - 960 * K, m),
    ty = mix(0, 1008 - FL * K, m),
    ks = mix(1, K, m),
    rv = fly(t, [[real, 1150, 640, 1.25], [real + 0.9, 1060, 600, 1.12], [LE(3) + 0.9, 1040, 600, 1.16]], 0.4),
    cv = {cx: mix(v.cx, rv.cx, m), cy: mix(v.cy, rv.cy, m), z: mix(v.z, inside(rv).z, m), r: v.r};
  const [gx, gy] = pos(cellAt(11, 4)!),
    off = t - spot - 0.15,
    flung = off > 0,
    hx = flung ? gx + 172 + off * 900 : gx + 178 + tug * 10,
    hy = flung ? gy - 6 - off * 380 + off * off * 620 : gy + 4 + sn(t, 0.2) * 3;
  const crowd = (
    <g transform={`translate(${tx} ${ty}) scale(${ks})`}>
      <ellipse cx={960} cy={FL + 6} rx={700} ry={18} fill="#3a1a06" opacity={0.4} />
      {DESK.map((q) => {
        const [x, y] = pos(q),
          near = Math.hypot(q.x - 1064, q.y - 400) < 200;
        return <Bead key={q.i} t={t} x={x} y={y} r={49.5} kind="wood" seed={q.i} feel={t > hold && t < only && near ? 'joy' : t > trem - 0.1 && t < why ? 'strain' : t > real ? 'joy' : 'calm'} lx={t < like ? 0.7 : t > only && t < why ? 0.9 : 0} ly={0} />;
      })}
      {DESK.map((q) => {
        const r = cellAt(q.c + 1, q.r),
          u = cellAt(q.c, q.r + 1);
        return (
          <g key={q.i}>
            {r && <Link a={pos(q)} b={pos(r)} r={49} />}
            {u && <Link a={pos(q)} b={pos(u)} r={49} />}
          </g>
        );
      })}
      {t > trem - 0.15 && t < why + 0.3 && DESK.filter((q) => q.r > 2 && q.c > 6).map((q) => <Buzz key={q.i} t={t} x={q.x} y={q.y} r={49} k={0.8} />)}
    </g>
  );
  return (
    <g>
      <Paint />
      {m < 1 && (
        <g>
          <Place id="solidland" v={v} d={0.55} />
          <g style={{mixBlendMode: 'screen'}}>
            {[0, 1, 2].map((i) => (
              <polygon key={i} points={`${250 + i * 620 + sn(t, 7, i * 0.3) * 60},-20 ${390 + i * 620 + sn(t, 7, i * 0.3) * 60},-20 ${720 + i * 560},1100 ${280 + i * 560},1100`} fill="#ffcf80" opacity={0.1 + 0.04 * sn(t, 3.1, i * 0.4)} />
            ))}
          </g>
          <Motes t={t} n={36} c="#ffe6a0" r={4.4} />
        </g>
      )}
      {m > 0 && (
        <g opacity={m}>
          <Room id="bedroom" v={inside(rv)}>
            <ellipse cx={640} cy={1036} rx={150} ry={15} fill="#0a0612" opacity={0.45} />
            <Boy t={t} id="amazed" x={640} y={1042} gh={800} mood={t > real + 0.9 ? 'happy' : 'shock'} lx={0.9} ly={0.4} />
          </Room>
        </g>
      )}
      <g opacity={t > real + 1.0 ? 1 - 0.72 * pr(t, real + 1.0, real + 1.5) : 1}>
        <Layer v={m > 0 ? {...cv, ...(m >= 1 ? inside(rv) : {})} : v}>
          {crowd}
          {/* our hero has a go at pulling one out */}
          {t < only && (() => {
            const walk = pr(t, L(3) - 0.2, like, lin),
              jump = pr(t, like, like + 0.42, lin),
              stuck = t > like + 0.42,
              top = 388;
            return <Onion t={t} x={mix(560, 1064, walk)} y={stuck ? top - 118 + Math.sin(t * 22) * 4 : top - 71 - Math.sin(jump * Math.PI) * 70 - jump * 47} r={36} go={jump > 0 ? 0 : 1} pace={2.6} feel={stuck ? 'strain' : 'smile'} lx={0.5} ly={0.6} rot={jump * 180 + (stuck ? Math.sin(t * 13) * 9 : 0)} arms={jump > 0 ? 'up' : 'down'} hands={stuck ? [[-58, -40], [58, -40]] : undefined} />;
          })()}
          <Bonk t={t} a={like + 0.42} x={1064} y={384} r={80} />
          {t > only && t < why + 0.6 && m <= 0 && (
            <g>
              {!flung && (
                <g>
                  <path d={`M${gx + 40} ${gy}L${hx - 50} ${hy}`} stroke="#4a2410" strokeWidth={13} strokeLinecap="round" />
                  <path d={`M${gx + 40} ${gy}L${hx - 50} ${hy}`} stroke="#ffd98a" strokeWidth={7} strokeLinecap="round" strokeDasharray="9 7" />
                </g>
              )}
              <Onion t={t} x={hx} y={hy} r={42} flip feel={flung ? 'dizzy' : 'strain'} hands={flung ? [[-60, -60], [60, -60]] : [[62, 2], [78, 6]]} rot={flung ? off * 500 : 24 + tug * 6} fly={flung ? 1 : 0} />
              {!flung && [0, 1].map((i) => <path key={i} d={`M${hx + 60 + i * 22} ${hy - 70 - ((t * 90 + i * 40) % 60)}q9 12 0 17q-9 -5 0 -17`} fill="#8fdcf5" stroke="#1f5a70" strokeWidth={2} />)}
            </g>
          )}
          <Bonk t={t} a={spot + 0.15} x={gx + 70} y={gy} r={90} />
          {/* he comes down on top and jumps on it: it does not bend */}
          {t > why + 0.6 && t < real + 1.1 && (
            <Onion t={t} x={1010 - 90 * (t - why - 0.6)} y={mix(-260, 268, pr(t, why + 0.6, why + 0.95, ei)) - (t > why + 0.95 ? 74 * Math.abs(Math.sin((t - why - 0.95) * 6.2)) : 0)} r={36} feel={t > why + 0.95 ? 'joy' : 'shock'} arms="up" />
          )}
        </Layer>
      </g>
      <Pop t={t} a={wd(3, 'solid,') - 0.1} b={like} x={1590} y={150} s={130} c={GOLD}>
        solid
      </Pop>
      <Pop t={t} a={trem - 0.05} b={why} x={700} y={950} s={100}>
        only tremble
      </Pop>
      <Pop t={t} a={desk + 0.1} b={real + 0.1} x={960} y={900} s={104} c={GOLD}>
        it keeps its shape
      </Pop>
      <Note t={t} a={L(3) + 0.6} b={like} x={1720} y={1010}>
        not to scale
      </Note>
      <Pop t={t} a={real + 0.9} x={1240} y={130} s={110} c={GOLD}>
        still a desk!
      </Pop>
    </g>
  );
};

/* 4  In a liquid, the grip is looser ... water takes the shape of any cup. */
const T4 = 40.9;
const sea = pile({
  n: 74, secs: 5, warm: 3.5, start: (i) => [-60 + (i % 17) * 128 + rnd(i) * 20, 980 - Math.floor(i / 17) * 130], size: () => 60, touch: () => 120,
  walls: [[-170, 1100, 2090, 1100], [-170, 1100, -170, -900], [2090, 1100, 2090, -900]], grav: 1300, drag: 0.99,
  push: (x, y, s, i) => [Math.sin(y / 62) * Math.sin(s * 2.7) * 1900 + Math.sin(s * 2 + i) * 300, Math.sin(x / 260 + s * 1.6) * 500],
});
/** how high the crowd stands at x: somebody can ride on it */
const crest = (W: ReturnType<typeof sea>, s: number, x: number, R: number, rh: number) => {
  let sum = 0;
  for (let k = -5; k <= 5; k++) {
    let top = 1200;
    for (let i = 0; i < W.n; i++) {
      const [a, b] = W.at(Math.max(0, s + k * 0.045), i),
        d = Math.abs(a - x);
      if (d < R + rh) top = Math.min(top, b - Math.sqrt((R + rh) ** 2 - d * d));
    }
    sum += top;
  }
  return sum / 11;
};
const VN = 46,
  VR = 23,
  VY = 1000,
  VX = [430, 960, 1470];
const POUR = [44.5, 45.6, 46.55],
  SPOUT = 640;
const flask = (V: Vessel, x: number, gap: number, v: number) => {
  const out = (i: number) => 0.1 + Math.floor(i / 2) * gap,
    [a, b] = [V.pts[0], V.pts[V.pts.length - 1]];
  return pile({
    n: VN, secs: 5, start: () => [x, VY - SPOUT], size: () => VR + 7, touch: () => VR * 2 - 1, grav: 2600, drag: 0.99,
    walls: [...wallsOf(V, x, VY), [x + a[0], VY + a[1], x + a[0], VY - 900], [x + b[0], VY + b[1], x + b[0], VY - 900]],
    /* two at a time leave the spout, already falling */
    hold: (i, s) => (s < out(i) + 0.04 ? [x - 12 + (i % 2 ? 24 : -24), VY - SPOUT + Math.max(0, s - out(i)) * v] : null), ghost: (i, s) => s < out(i) + 0.02,
    push: (p, q, s, i) => [Math.sin(s * 5 + q / 40 + i) * 700, Math.sin(s * 4 + p / 50) * 400],
  });
};
const FLOW = [0.036, 0.034, 0.03];
const FLASKS = [flask(GLASS, VX[0], FLOW[0], 1300), flask(BOWL, VX[1], FLOW[1], 1350), flask(BOOT, VX[2], FLOW[2], 1450)];
const S4: React.FC<T> = ({t}) => {
  const loose = wd(4, 'looser.') - 0.1,
    they = wd(4, 'They') - 0.2,
    cut = wd(4, 'So') - 0.28;
  if (t < they) {
    const g = pr(t, wd(4, 'grip'), loose + 0.35),
      v = fly(t, [[L(4) - 0.4, 960, 560, 1.35], [wd(4, 'grip'), 960, 560, 1.12], [they + 0.2, 960, 580, 1.25]]);
    const P4 = [0, 1, 2, 3, 4].map((i): P => [960 + (i - 2) * 306 + sn(t, 1.9, i * 0.23) * (5 + 14 * g) + (i === 2 ? 0 : 0), 640 + sn(t, 1.4, i * 0.31) * (8 + 30 * g)]);
    return (
      <g>
        <Paint />
        <Place id="waterland" v={v} d={0.5} />
        <Shimmer t={t} y0={0} y1={260} n={40} c="#d8fbff" o={0.3} />
        <Layer v={v} d={0.8}>
          {[0, 1].map((r) =>
            [...Array(15)].map((_, i) => {
              const x = ((((i * 170 + r * 85 + (r ? -1 : 1) * (t - 38) * (16 + 60 * g)) % 2550) + 2550) % 2550) - 300;
              return <Bead key={r + ':' + i} t={t} x={x} y={900 + r * 128 + sn(t, 1.6, rnd(i + r * 20)) * 8} r={82} kind="water" seed={i + r * 20} feel={i % 3 ? 'calm' : 'joy'} o={1} />;
            }),
          )}
          <rect x={-400} y={700} width={2800} height={600} fill="#0b5a7d" opacity=".34" />
        </Layer>
        <Layer v={v}>
          {[0, 1, 2, 3].map((i) => (
            <Link key={i} a={P4[i]} b={P4[i + 1]} r={118} kind="water" hold={1 - g * (0.75 + 0.25 * Math.sin(t * 6 + i))} />
          ))}
          {P4.map(([x, y], i) => (
            <Bead key={i} t={t} x={x} y={y} r={118} kind="water" seed={[0, 5, 1, 3, 2][i]} rot={sn(t, 1.7, i * 0.2) * (3 + 10 * g)} feel={t > loose ? 'joy' : t > wd(4, 'grip') ? 'shock' : 'calm'} lx={i < 2 ? 0.8 : i > 2 ? -0.8 : 0} ly={0.4} />
          ))}
          <Onion t={t} x={1266 + sn(t, 1.4, 0.93) * (8 + 30 * g) * 0.2} y={P4[3][1] - 118 - 92 - (1 - pr(t, L(4), L(4) + 0.6, ei)) * 700} r={52} feel={t > loose ? 'shock' : 'smile'} arms={t > loose ? 'wide' : 'down'} rot={g * sn(t, 0.8) * 13} lx={-0.6} ly={0.6} />
        </Layer>
        <Motes t={t} n={40} c="#d8fbff" o={0.7} r={6} vx={5} vy={-46} />
        <Pop t={t} a={wd(4, 'liquid,') - 0.1} b={they} x={640} y={170} s={130} c={GOLD}>
          liquid
        </Pop>
      </g>
    );
  }
  if (t < cut) {
    const s = t - T4,
      W = sea(),
      q = pr(t, they, cut + 0.3, lin),
      sx = mix(330, 1500, q),
      top = crest(W, s, sx, 60, 40),
      slope = (crest(W, s, sx + 60, 60, 40) - crest(W, s, sx - 60, 60, 40)) / 120,
      v = fly(t, [[they, 700, 660, 1.5], [wd(4, 'close,'), 800, 640, 1.2], [wd(4, 'slide'), 960, 640, 1.12], [cut + 0.2, 1180, 640, 1.3]]);
    return (
      <g>
        <Paint />
        <Place id="waterland" v={v} d={0.5} />
        <Shimmer t={t} y0={0} y1={260} n={40} c="#d8fbff" o={0.3} />
        <Layer v={v}>
          {[...Array(W.n)].map((_, i) => {
            const [x, y] = W.at(s, i),
              [x0] = W.at(Math.max(0, s - 0.1), i),
              under = Math.hypot(x - sx, y - top) < 200;
            return <Bead key={i} t={t} x={x} y={y} r={60} kind="water" seed={i} feel={under ? 'shock' : i % 4 === 0 ? 'joy' : 'calm'} lx={cl((x - x0) / 9, -1, 1)} ly={under ? -0.9 : 0} rot={cl((x - x0) * 0.9, -16, 16)} />;
          })}
          {/* carried along on top of the crowd */}
          <Onion t={t} x={sx} y={top - 14} r={42} rot={-80 + slope * 30 + sn(t, 0.7) * 6} feel="joy" hands={[[-66, -66], [-74, 58 + sn(t, 0.4) * 10]]} />
        </Layer>
        <Motes t={t} n={40} c="#d8fbff" o={0.7} r={6} vx={5} vy={-46} />
        <Pop t={t} a={wd(4, 'slide') - 0.05} b={cut} x={960} y={170} s={110} c={GOLD}>
          close, but sliding
        </Pop>
      </g>
    );
  }
  const k = t < POUR[1] - 0.12 ? 0 : t < POUR[2] - 0.12 ? 1 : 2,
    jx = kf(t, [[POUR[0] + 1.0, VX[0]], [POUR[1] - 0.02, VX[1]], [POUR[1] + 0.8, VX[1]], [POUR[2] - 0.02, VX[2]], [POUR[2] + 0.75, VX[2]], [POUR[2] + 1.15, VX[2] + 150]]),
    lean = kf(t, [[cut, 20], [POUR[0] + 0.05, 62], [POUR[0] + 0.95, 66], [POUR[1] - 0.15, 24], [POUR[1] + 0.05, 62], [POUR[1] + 0.8, 66], [POUR[2] - 0.12, 24], [POUR[2] + 0.05, 62], [POUR[2] + 0.62, 66], [POUR[2] + 1.0, 8]]),
    jy = VY - SPOUT - 14,
    v = fly(t, [[cut - 0.1, 900, 545, 1.02], [POUR[0] + 0.9, 900, 545, 1.02], [POUR[1] + 0.1, 960, 545, 1.03], [POUR[1] + 0.75, 960, 545, 1.03], [POUR[2] + 0.1, 1000, 545, 1.03], [POUR[2] + 0.6, 1000, 545, 1.03], [LE(4) - 0.1, 960, 560, 0.98], [LE(4) + 0.8, 960, 560, 1.02]]);
  const rad = (lean * Math.PI) / 180;
  return (
    <g>
      <Paint />
      <Place id="dining" v={v} d={0.55} />
      <rect width={1920} height={1080} fill="#07131f" opacity={0.3} />
      <Layer v={v}>
        {[GLASS, BOWL, BOOT].map((V, j) => {
          const s = t - POUR[j],
            W = FLASKS[j]();
          return (
            <g key={j}>
              <VesselBack V={V} x={VX[j]} y={VY} />
              {s > 0 &&
                [...Array(VN)].map((_, i) => {
                  if (s < 0.1 + Math.floor(i / 2) * FLOW[j]) return null;
                  const [x, y] = W.at(s, i),
                    [ax, ay] = shiver(t, i, 1.2);
                  return <Bead key={i} t={t} x={x + ax} y={y + ay} r={VR} kind="water" seed={i} feel={s < 1.4 ? 'joy' : i % 3 ? 'calm' : 'joy'} rot={sn(t, 1.3, rnd(i)) * 10} />;
                })}
              <VesselFront V={V} x={VX[j]} y={VY} />
            </g>
          );
        })}
        <Onion t={t} x={jx + Math.cos(rad) * 120 + 96} y={jy - Math.sin(rad) * 190 - 40 + sn(t, 0.5) * 4} r={46} feel={k === 2 && t > POUR[2] + 1 ? 'shock' : 'joy'} lx={-0.7} ly={0.8} rot={-lean * 0.4 + 10} arms="up" />
        <SpoutJug x={jx} y={jy} a={lean} s={0.86} />
      </Layer>
      <Steam t={t} x={960} y={500} n={3} h={300} w={900} o={0.08} />
      {[wd(4, 'shape'), wd(4, 'any'), wd(4, 'cup.') + 0.05].map((a, i) => {
        const [x, y] = proj(v, VX[i], VY);
        return t > LE(4) - 0.5 ? (
          <Pop key={i} t={t} a={LE(4) - 0.4 + i * 0.12} x={x + (i === 2 ? 40 : 0)} y={y + 44} s={50} c={i === 2 ? GOLD : '#fff'}>
            {['a glass', 'a bowl', 'a boot!'][i]}
          </Pop>
        ) : null;
      })}
      <Pop t={t} a={wd(4, 'shape') - 0.1} x={700} y={120} s={104} c={GOLD}>
        any shape!
      </Pop>
    </g>
  );
};

/* 5  In a gas, they have let go. They fly about in every direction, with a lot of empty space in between. */
const SKY = gas({n: 9, secs: 5, w: 2700, h: 1500, r: 40, v: 780, seed: 21});
const S5: React.FC<T> = ({t}) => {
  const letgo = wd(5, 'let'),
    fly5 = wd(5, 'They') + 0.1,
    lot = wd(5, 'with') - 0.1,
    empty = wd(5, 'empty');
  if (t < fly5) {
    const d = Math.max(0, t - letgo - 0.12),
      strain = pr(t, L(5) - 0.2, letgo),
      v = knock(fly(t, [[L(5) - 0.4, 960, 490, 1.4], [letgo, 960, 490, 1.25], [fly5 + 0.1, 960, 540, 0.95]]), t, letgo + 0.12, 20),
      sep = 150 + strain * 62 + d * 1700,
      j = t < letgo ? Math.sin(t * 50) * 4 * strain : 0;
    return (
      <g>
        <Paint />
        <Place id="airland" v={v} d={0.4} />
        <Clouds t={t} y={240} n={4} c="#fff" o={0.25} v={60} />
        <Layer v={v}>
          {[...Array(7)].map((_, i) => {
            const g = i * 0.9 + 0.4,
              q = (t - 47.6) * (420 + 260 * rnd(i)) - 900 - i * 160;
            return <Bead key={i} t={t} x={960 + Math.cos(g) * q} y={540 + Math.sin(g) * q * 0.8 + (i % 2 ? -260 : 260)} r={52} kind="air" seed={i + 7} feel="joy" wind={(g * 180) / Math.PI + 180} lx={Math.cos(g)} ly={Math.sin(g)} />;
          })}
          {d <= 0 && <Link a={[960 - sep + j, 560]} b={[960 + sep + j, 520]} r={128} kind="air" hold={1} />}
          {[-1, 1].map((k) => (
            <g key={k}>
              {d > 0 && <Link a={[960 + k * sep, 540 - k * 20]} b={[960 + k * (sep - 400), 540]} r={128} kind="air" hold={0.2} />}
              <Bead t={t} x={960 + k * sep + j} y={540 - k * 20 - d * 500 * k} r={128} kind="air" seed={k + 4} feel={d > 0 ? 'joy' : 'strain'} wind={k > 0 ? (d > 0 ? 180 : 0) + 8 : d > 0 ? 0 : 180} lx={-k * (d > 0 ? -1 : 1) * 0.8} rot={k * d * 160} />
            </g>
          ))}
          <Onion t={t} x={960 + j} y={332 - 30 * strain + d * 700} r={52} feel={d > 0 ? 'shock' : 'smile'} ly={0.9} arms={d > 0 ? 'up' : 'down'} fly={0.6} />
        </Layer>
        <Bonk t={t} a={letgo + 0.12} x={960} y={540} r={170} c="#fff" />
        <Pop t={t} a={wd(5, 'gas,') - 0.1} b={letgo - 0.05} x={420} y={930} s={150} c={GOLD}>
          gas
        </Pop>
        <Pop t={t} a={letgo} b={fly5 + 0.05} x={420} y={930} s={150} c={GOLD}>
          let go!
        </Pop>
      </g>
    );
  }
  if (t < lot) {
    /* straight at us, from every side */
    const v = fly(t, [[fly5, 960, 540, 1.1], [lot, 1000, 500, 1.5]]),
      splat = wd(5, 'every') + 0.18,
      sp = pr(t, splat - 0.35, splat, ei),
      sl = Math.max(0, t - splat - 0.45);
    const cam = Math.sin((t - fly5) * 2.2) * 6;
    return (
      <g>
        <Paint />
        <g transform={`rotate(${cam} 960 540)`}>
          <g transform="translate(960 540) scale(1.12) translate(-960 -540)">
            <Place id="airland" v={v} d={0.8} />
          </g>
          {[...Array(26)]
            .map((_, i) => {
              const z = 1 - (((t - 50) * (0.8 + 0.4 * rnd(i * 3)) + rnd(i * 7)) % 1),
                g = rnd(i * 5) * Math.PI * 2,
                R = 190 + 420 * rnd(i * 9);
              return {i, z, x: 960 + (Math.cos(g) * R) / (z * 1.5 + 0.06), y: 540 + (Math.sin(g) * R * 0.75) / (z * 1.5 + 0.06), r: 46 / (z * 1.5 + 0.06), g};
            })
            .sort((a, b) => b.z - a.z)
            .map(({i, z, x, y, r, g}) =>
              x < -400 || x > 2320 || y < -400 || y > 1480 ? null : (
                <g key={i} opacity={cl((1 - z) * 5)}>
                  <path d={`M${x} ${y}L${mix(x, 960, 0.24)} ${mix(y, 540, 0.24)}`} stroke="#fff" strokeWidth={r * 0.8} strokeLinecap="round" opacity=".28" />
                  <Bead t={t} x={x} y={y} r={r} kind="air" seed={i} feel={i % 3 ? 'joy' : 'cool'} wind={(g * 180) / Math.PI + 180} lx={Math.cos(g)} ly={Math.sin(g)} rot={sn(t, 1.2, rnd(i)) * 14} />
                </g>
              ),
            )}
          <Onion t={t} x={960 + sn(t, 1.1) * 190} y={600 + sn(t, 0.8) * 90} r={66} feel="shock" arms="wide" fly={1} rot={sn(t, 0.9) * 24} lx={sn(t, 0.7)} />
        </g>
        {sp > 0 && (
          <g>
            <Bonk t={t} a={splat} x={1330} y={470} r={400} />
            <Bead t={t} x={mix(1240, 1330, sp)} y={mix(420, 470, sp) + sl * sl * 1500} r={mix(20, 300, sp)} kind="air" seed={5} feel={t > splat ? 'dizzy' : 'shock'} sq={t > splat ? 0.12 * Math.exp(-(t - splat) * 6) * Math.cos((t - splat) * 40) + 0.05 : 0} wind={-60} />
          </g>
        )}
        <Pop t={t} a={wd(5, 'fly') - 0.1} b={lot} x={600} y={950} s={96} c={GOLD}>
          every direction
        </Pop>
      </g>
    );
  }
  const s = t - lot,
    v = fly(t, [[lot - 0.05, 960, 560, 2.4], [empty, 960, 540, 0.95], [LE(5) + 0.7, 960, 530, 0.8]]),
    W = SKY();
  const near = [...Array(9)].map((_, i) => W.at(s, i)).map(([x, y]): P => [x - 390, y - 210]);
  const free = (p: P): P => {
    const dx = p[0] - 960,
      dy = p[1] - 540,
      d = Math.hypot(dx, dy);
    return d < 330 ? [960 + (dx / (d || 1)) * 330, 540 + (dy / (d || 1)) * 330] : p;
  };
  const hello = wd(5, 'space') + 0.05;
  return (
    <g>
      <Paint />
      <Place id="airland" v={v} d={0.45} />
      <Clouds t={t} y={800} n={4} c="#fff" o={0.22} v={40} />
      <Layer v={v}>
        {near.map((p, i) => {
          const [x, y] = free(p),
            [x0, y0] = free([W.at(Math.max(0, s - 0.03), i)[0] - 390, W.at(Math.max(0, s - 0.03), i)[1] - 210]),
            g = (Math.atan2(y - y0, x - x0) * 180) / Math.PI;
          return (
            <g key={i}>
              <path d={`M${x} ${y}L${x - Math.cos((g * Math.PI) / 180) * 210} ${y - Math.sin((g * Math.PI) / 180) * 210}`} stroke="#fff" strokeWidth={44} strokeLinecap="round" opacity=".22" />
              <Bead t={t} x={x} y={y} r={40} kind="air" seed={i + 2} feel="joy" wind={g + 180} lx={Math.cos((g * Math.PI) / 180)} ly={Math.sin((g * Math.PI) / 180)} />
            </g>
          );
        })}
        <Onion t={t} x={960} y={540 + sn(t, 2.2) * 8} r={42} feel={t > hello ? 'shock' : 'calm'} hands={t > hello ? [[-26, 30], [26, 30]] : undefined} lx={sn(t, 1.5)} arms="down" fly={0.3} />
        {t > hello &&
          [0, 1, 2].map((i) => {
            const q = cl((t - hello) * 1.1 - i * 0.22);
            return q > 0 && q < 1 ? <circle key={i} cx={960} cy={560} r={70 + q * 330} fill="none" stroke="#fff" strokeWidth={9 * (1 - q) + 1} opacity={1 - q} /> : null;
          })}
      </Layer>
      <Pop t={t} a={empty - 0.05} x={960} y={150} s={116} c={GOLD}>
        mostly empty space
      </Pop>
      <Pop t={t} a={hello} x={1220} y={520} s={58}>
        hello?
      </Pop>
      <Pop t={t} a={hello + 0.4} x={1500} y={600} s={40}>
        hello?
      </Pop>
      <Note t={t} a={lot + 0.4}>
        not to scale
      </Note>
    </g>
  );
};

/* 6  Even in water there are spaces ... slipped into the gaps. */
const WR = 77,
  WALL6: [number, number, number, number][] = [[-130, 1090, 2050, 1090], [-130, 1090, -130, -900], [2050, 1090, 2050, -900]];
const pool6 = pile({
  n: 72, secs: 4, warm: 3, start: (i) => [-40 + (i % 13) * 165 + rnd(i) * 20, 1000 - Math.floor(i / 13) * 150], size: () => WR, touch: () => WR * 2, walls: WALL6, grav: 900, drag: 0.985,
  push: (x, y, s, i) => [Math.sin(y / 90) * Math.sin(s * 1.8) * 700 + Math.sin(s * 2.2 + i * 1.7) * 330, Math.cos(s * 1.9 + i) * 260],
});
const T6 = 56.2;
/* three neighbours leave a gap between them; the same three are followed for the whole shot */
let trios: number[][] | undefined;
const gaps6 = () => {
  if (trios) return trios;
  const W = pool6(),
    p = [...Array(W.n)].map((_, i) => W.at(2, i)),
    near = (a: number, b: number) => Math.hypot(p[a][0] - p[b][0], p[a][1] - p[b][1]) < WR * 2.3;
  trios = [];
  for (let a = 0; a < W.n; a++) for (let b = a + 1; b < W.n; b++) for (let c = b + 1; c < W.n; c++) if (near(a, b) && near(b, c) && near(a, c)) trios.push([a, b, c]);
  return trios;
};
const SN = 25,
  SR = 15,
  WG = 80,
  T6C = 62.5,
  BREAK = 63.3 - T6C;
const mixing = pile({
  n: SN + 90, secs: 5, warm: 2.5,
  start: (i) => (i < SN ? [960 + ((i % 5) - 2) * 32, 640 + (Math.floor(i / 5) - 2) * 32] : i === SN ? [960, 505] : [-40 + ((i - SN) % 13) * 168, 1000 - Math.floor((i - SN) / 13) * 150]),
  size: (i) => (i < SN ? SR + 1 : WG), touch: (i, j) => (i < SN && j < SN ? SR * 2 + 1 : i > SN && j > SN ? WG * 2 : i === SN || j === SN ? 118 : 75 + SR + 1), walls: WALL6, grav: 700, drag: 0.98,
  hold: (i, s) => {
    if (i === SN) return [960 + 130 * pr(s, BREAK, 3, eio), 505 - 70 * pr(s, BREAK, 3, eio)]; /* the onion bit, swimming */
    if (i > SN) return null;
    const c = (i % 5) - 2,
      r = Math.floor(i / 5) - 2;
    return s < BREAK + (2.9 - Math.hypot(c, r)) * 0.22 + rnd(i) * 0.12 ? [960 + c * 32, 640 + r * 32] : null;
  },
  push: (x, y, s, i) => {
    if (i >= SN) return [Math.sin(s * 2.2 + i * 1.7) * 420 + (s > BREAK + 1.1 ? (960 - x) * 2.4 : (640 - y) * 1.2), Math.cos(s * 1.9 + i) * 320 + (s > BREAK ? 500 : (x - 960) * 0.5)];
    const tx = 960 + Math.cos(i * 2.4) * (140 + 27 * i),
      ty = 700 + Math.sin(i * 2.4) * (100 + 9 * i);
    return [cl((tx - x) * 16, -3600, 3600), cl((ty - y) * 16, -3600, 3600) - 700];
  },
});
const Deep: React.FC<{t: number; v: View}> = ({t, v}) => (
  <g>
    <Place id="waterland" v={v} d={0.5} />
    <Shimmer t={t} y0={0} y1={260} n={40} c="#d8fbff" o={0.3} />
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const sp = wd(6, 'spaces.') - 0.1,
    stir = wd(6, 'Stir') - 0.3,
    sugar = wd(6, 'sugar,'),
    van = wd(6, 'vanishes.'),
    taste = wd(6, 'taste'),
    cut = wd(6, 'The') - 0.22,
    broke = wd(6, 'broke'),
    slip = wd(6, 'slipped');
  if (t < stir) {
    const W = pool6(),
      s = t - T6,
      G = gaps6(),
      mid = (g: number[]): P => {
        const q = g.map((i) => W.at(s, i));
        return [(q[0][0] + q[1][0] + q[2][0]) / 3, (q[0][1] + q[1][1] + q[2][1]) / 3];
      },
      home = G.reduce((a, b) => {
        const f = (g: number[]) => Math.hypot(...([0, 1].map((k) => g.reduce((n, i) => n + W.at(2, i)[k], 0) / 3 - [930, 690][k]) as [number, number]));
        return f(b) < f(a) ? b : a;
      }),
      [hx, hy] = mid(home),
      peek = pr(t, sp + 0.35, sp + 0.75, back),
      v = fly(t, [[L(6) - 0.4, 900, 620, 1.0], [sp - 0.1, 940, 660, 1.25], [stir + 0.1, hx, hy - 20, 2.5]]);
    return (
      <g>
        <Paint />
        <Deep t={t} v={v} />
        <Layer v={v}>
          {t > sp && G.map((g, i) => <Glow key={i} x={mid(g)[0]} y={mid(g)[1]} r={96 * popIn(t, sp + rnd(i) * 0.3)} c="#ffd23a" o={0.95} />)}
          {[...Array(W.n)].map((_, i) => {
            const [x, y] = W.at(s, i);
            return <Bead key={i} t={t} x={x} y={y} r={76} kind="water" seed={i + 3} rot={sn(t, 1.9, rnd(i)) * 9} feel={t > sp + 0.3 && home.includes(i) ? 'shock' : i % 4 ? 'calm' : 'joy'} lx={t > sp + 0.3 ? cl((hx - x) / 120, -1, 1) : sn(t, 2, rnd(i))} ly={t > sp + 0.3 ? cl((hy - y) / 120, -1, 1) : 0} />;
          })}
          {peek > 0 && <Onion t={t} x={hx} y={hy + 26 - peek * 22} r={15} feel="joy" arms={t > sp + 1 ? 'wave' : 'push'} rot={sn(t, 1.1) * 5} />}
          {t > sp && G.map((g, i) => <Spark key={i} x={mid(g)[0]} y={mid(g)[1]} r={g === home ? 0 : 30 * popIn(t, sp + rnd(i) * 0.3) * (0.8 + 0.2 * sn(t, 0.7, rnd(i)))} c="#fff2b0" />)}
        </Layer>
        <Motes t={t} n={30} c="#d8fbff" o={0.6} r={6} vx={5} vy={-46} />
        <Pop t={t} a={sp} x={960} y={130} s={120} c={GOLD}>
          spaces!
        </Pop>
      </g>
    );
  }
  if (t < cut) {
    const drop = sugar - 0.28,
      plop = sugar + 0.02,
      gx = 910,
      busy = pr(t, plop + 0.15, plop + 0.35) * (1 - pr(t, van + 0.15, van + 0.35)),
      w = Math.sin(t * 13) * busy,
      fall = pr(t, drop, plop, ei),
      v = inside(knock(fly(t, [[stir - 0.05, 940, 520, 1.55], [plop, 930, 540, 1.75], [van, 910, 570, 2.35], [van + 0.35, 910, 560, 2.3], [taste + 0.1, 880, 470, 2.1], [cut + 0.1, 880, 460, 2.2]]), t, van, 9)),
      yum = t > taste + 0.05;
    return (
      <g>
        <Paint />
        <Room id="bedroom" v={v}>
          <Boy t={t} id="stir" x={800 + w * 5} y={1034} gh={790} a={w * 0.8} mood={yum ? 'yum' : t > van ? 'shock' : 'calm'} lx={0.7} ly={0.8} />
          <g transform={`translate(${gx} 678)`} strokeLinejoin="round">
            <ellipse cy={2} rx={48} ry={7} fill="#1a0c06" opacity=".45" />
            <path d="M-40 -96L-33 0H33L40 -96Z" fill="#8fe0f0" opacity=".2" />
            <path d={`M-38 -72Q${-14 + w * 8} ${-72 + w * 5} 0 -72T38 -72L33 0H-33Z`} fill="#4cc3dc" opacity=".42" />
            <ellipse cy={-72} rx={38} ry={6 + Math.abs(w) * 2} fill="#c9f6ff" opacity=".6" />
            {fall >= 1 && t < van + 0.1 && <Cube x={-2 + Math.sin(t * 13) * 14 * busy} y={-17 - Math.abs(w) * 12} s={26} a={w * 40} />}
            <path d="M-40 -96L-33 0H33L40 -96" fill="none" stroke={'#12202c'} strokeWidth={6} />
            <path d="M-40 -96L-33 0H33L40 -96" fill="none" stroke="#e2fbff" strokeWidth={3} />
            <path d="M-29 -84L-25 -20" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity=".8" />
          </g>
          {t < plop && <Cube x={gx} y={mix(458, 600, fall)} s={26} a={fall * 80} />}
          {[0, 1, 2, 3, 4].map((i) => {
            const q = (t - plop) / 0.5;
            return q > 0 && q < 1 ? <circle key={i} cx={gx + (i - 2) * 22 * q} cy={600 - Math.sin(q * Math.PI) * (34 + 14 * (i % 2))} r={5} fill="#bff2ff" stroke="#12607a" strokeWidth={1.5} /> : null;
          })}
          {t > van && t < taste && [...Array(8)].map((_, i) => <Spark key={i} x={gx + Math.cos(i * 0.8) * (50 + 60 * pr(t, van, van + 0.6))} y={640 + Math.sin(i * 0.8) * (40 + 46 * pr(t, van, van + 0.6))} r={13 * (1 - pr(t, van + 0.2, van + 0.8))} c="#fff" />)}
          <Onion t={t} x={mix(gx + 60, 1016, pr(t, plop, van, eio))} y={mix(420, 632, pr(t, plop, van, eio)) + sn(t, 0.8) * 4} r={17} fly={t < van - 0.1 ? 1 : 0} feel={t > van && !yum ? 'shock' : 'joy'} hands={t < drop ? [[-70, 70], [-24, 78]] : undefined} arms={t > van ? 'up' : 'down'} lx={-0.9} ly={t > van ? 0.3 : 0.7} />
          {yum &&
            [0, 1, 2, 3].map((i) => {
              const q = ((t - taste) * 0.9 + i * 0.27) % 1;
              return <path key={i} transform={`translate(${890 + (i - 1.5) * 74 + sn(t, 1.2, i * 0.3) * 8} ${330 - q * 130}) scale(${1.2 * Math.sin(q * Math.PI)})`} d="M0 14Q-22 -2 -16 -14Q-8 -24 0 -10Q8 -24 16 -14Q22 -2 0 14Z" fill="#ff6a7d" stroke="#6b1f33" strokeWidth={3} />;
            })}
        </Room>
        <Motes t={t} n={24} c="#ffe2a6" o={0.5} r={3.4} />
        <Pop t={t} a={van} b={taste - 0.15} x={1330} y={300} s={120}>
          vanished?
        </Pop>
        <Pop t={t} a={wd(6, 'it', 2)} x={1400} y={300} s={130} c="#ffb3cf">
          sweet!
        </Pop>
      </g>
    );
  }
  const W = mixing(),
    s = t - T6C,
    v = knock(fly(t, [[cut, 960, 640, 3.2], [broke - 0.05, 960, 640, 2.7], [slip, 960, 690, 1.25], [LE(6) + 0.6, 940, 700, 1.4]]), t, broke, 12);
  return (
    <g>
      <Paint />
      <Deep t={t} v={v} />
      <Layer v={v}>
        {[...Array(W.n - SN - 1)].map((_, i) => {
          const [x, y] = W.at(s, i + SN + 1);
          return <Bead key={i} t={t} x={x} y={y} r={76} kind="water" seed={i + 3} rot={sn(t, 1.9, rnd(i)) * 9} feel={i % 4 ? 'calm' : 'joy'} lx={cl((960 - x) / 400, -1, 1)} ly={cl((640 - y) / 300, -1, 1)} />;
        })}
        {t < broke + 0.15 &&
          [...Array(SN)].map((_, i) => (i % 5 < 4 ? <Link key={i} a={W.at(s, i)} b={W.at(s, i + 1)} r={SR} kind="sugar" /> : null))}
        {[...Array(SN)].map((_, i) => {
          const [x, y] = W.at(s, i),
            [x0] = W.at(Math.max(0, s - 0.08), i);
          return (
            <g key={i}>
              {t > slip && <Glow x={x} y={y} r={44} c="#ffffff" o={0.5} />}
              <Bead t={t} x={x} y={y} r={SR} kind="sugar" seed={i} feel={t < broke ? 'calm' : t < slip ? 'shock' : 'joy'} rot={cl((x - x0) * 1.6, -30, 30)} />
            </g>
          );
        })}
        <Onion t={t} x={W.at(s, SN)[0]} y={W.at(s, SN)[1]} r={24} feel={t > broke ? 'joy' : 'smile'} arms={t > broke ? 'up' : 'wave'} fly={0.7} ly={0.8} />
      </Layer>
      <Motes t={t} n={30} c="#d8fbff" o={0.6} r={6} vx={5} vy={-46} />
      <Pop t={t} a={cut + 0.05} b={broke + 0.15} x={960} y={950} s={96}>
        inside the glass
      </Pop>
      <Pop t={t} a={slip + 0.1} x={960} y={950} s={116} c={GOLD}>
        into the gaps
      </Pop>
      <Note t={t} a={cut + 0.3}>
        not to scale
      </Note>
    </g>
  );
};

/* 7  And if you heat a solid ... That is melting. */
const IR = 42,
  IG = 85,
  IC = 11,
  IN = 66,
  IFL = 972,
  T7 = 66.8;
const icePos = (i: number): P => [960 + ((i % IC) - 5) * IG, IFL - IR - Math.floor(i / IC) * IG];
const FREE = 72.35;
const freeAt = (i: number) => {
  const c = i % IC,
    r = Math.floor(i / IC);
  if (i === 65) return FREE;
  if (i === 54) return FREE + 0.25;
  return FREE + 0.45 + Math.min(c, 10 - c) * 0.16 + (5 - r) * 0.1 + rnd(i) * 0.25;
};
const iceAmp = (t: number) => kf(t, [[67.9, 1.6], [69.9, 4], [70.5, 7.5], [71.1, 11], [72.3, 14]], lin);
const melt = pile({
  n: IN, secs: 10, start: icePos, size: () => IR, touch: () => IR * 2 - 1, walls: [[-120, IFL, 2040, IFL], [-120, IFL, -120, -900], [2040, IFL, 2040, -900]], grav: 2600, drag: 0.99,
  hold: (i, s) => {
    const t = s + T7;
    if (t > freeAt(i)) return null;
    const [x, y] = icePos(i),
      [a, b] = shiver(t, i, iceAmp(t) * cl((freeAt(i) - 0.03 - t) / 0.12)); /* it lets go gently: it slides off, it does not shoot off */
    return [x + a, y + b * 0.8];
  },
  push: (x, y, s, i) => [Math.sin(s * 2.4 + y / 60 + i * 0.3) * 520 + (rnd(i) - 0.5) * 500 + Math.sign(x - 960) * 900 * cl(8.6 - s), s + T7 - freeAt(i) < 0.1 ? (i === 65 || i === 54 ? -4800 : -3400) : 0],
});
const S7: React.FC<T> = ({t}) => {
  const heat = wd(7, 'heat') - 0.1,
    h1 = wd(7, 'harder,') - 0.05,
    h2 = wd(7, 'harder,', 2) - 0.05,
    brk = wd(7, 'break') - 0.15,
    m = wd(7, 'melting.');
  const W = melt(),
    s = t - T7,
    hot = pr(t, heat, h2),
    v0 = fly(t, [[L(7) - 0.4, 960, 660, 1.5], [heat + 0.4, 960, 600, 1.08], [wd(7, 'its'), 960, 640, 1.2], [wd(7, 'particles') + 0.35, 900, 720, 2.35], [h2 + 0.35, 1010, 690, 2.5], [brk - 0.05, 1220, 600, 1.7], [brk + 0.65, 960, 600, 1.06], [LE(7) + 0.6, 960, 640, 1.16]]),
    sh = t > h1 && t < brk + 1.6 ? hot * 5 : 0,
    v = {...v0, cx: v0.cx + Math.sin(t * 61) * sh, cy: v0.cy + Math.cos(t * 53) * sh};
  const hx = kf(t, [[brk, 930], [LE(7) + 0.4, 1090]], eio),
    top = crest(W, s, hx, IR, 34),
    slope = (crest(W, s, hx + 50, IR, 34) - crest(W, s, hx - 50, IR, 34)) / 100,
    [jx, jy] = shiver(t, 5, t < brk ? iceAmp(t) * 0.8 : 0);
  const near = (i: number): P => W.at(s, i),
    fixed = (i: number) => t < freeAt(i);
  return (
    <g>
      <Paint />
      <Place id="icehall" v={v} d={0.6} />
      <rect width={1920} height={1080} fill="#ff6a20" opacity={0.2 * hot} style={{mixBlendMode: 'screen'}} />
      <Glow x={proj(v, 960, 1040)[0]} y={proj(v, 960, 1040)[1]} r={980} c="#ff8a2e" o={0.6 * hot} />
      <Motes t={t} n={44} c={hot > 0.4 ? '#ffc27a' : '#d8f4ff'} r={4.4} vy={-20 - 60 * hot} />
      <Layer v={v}>
        <ellipse cx={960} cy={IFL + 6} rx={540 + 700 * pr(t, brk, brk + 1.4)} ry={16} fill="#06202e" opacity={0.4} />
        <path d={`M-300 ${IFL}H2220V${IFL + 20}H-300Z`} fill="#3a4650" stroke="#12202c" strokeWidth={5} />
        <path d={`M-300 ${IFL + 5}H2220`} stroke="#8fa3b0" strokeWidth={4} opacity=".7" />
        <rect x={400} y={IFL + 78} width={1120} height={26} rx={13} fill="#2a333b" stroke="#12202c" strokeWidth={5} opacity={pr(t, heat - 0.3, heat)} />
        <Flames t={t} x={960} y={IFL + 82} w={1080} h={78 * hot} n={17} hot o={0.92} />
        {[...Array(IN)].map((_, i) => {
          if (!fixed(i)) return null;
          const r = i % IC < IC - 1 && fixed(i + 1),
            u = i + IC < IN && fixed(i + IC);
          return (
            <g key={i}>
              {r && <Link a={near(i)} b={near(i + 1)} r={IR} kind="water" />}
              {u && <Link a={near(i)} b={near(i + IC)} r={IR} kind="water" />}
            </g>
          );
        })}
        {[...Array(IN)].map((_, i) => {
          const [x, y] = near(i),
            [x0, y0] = W.at(Math.max(0, s - 0.05), i),
            f = fixed(i),
            sp = Math.hypot(x - x0, y - y0);
          return (
            <g key={i}>
              {f && t > h1 && <Buzz t={t} x={icePos(i)[0]} y={icePos(i)[1]} r={IR} k={t < brk + 0.3 ? 0.8 : 0.4} c={hot > 0.7 ? '#ffd9a0' : '#fff'} />}
              <Bead t={t} x={x} y={y} r={IR} kind="water" seed={i} feel={f ? (t > h1 ? (i % 3 ? 'strain' : 'shock') : t > wd(7, 'its') ? 'shock' : i % 5 ? 'calm' : 'sleep') : t < freeAt(i) + 0.5 && sp > 6 ? 'shock' : 'joy'} rot={f ? 0 : cl((x - x0) * 2.4, -50, 50)} />
            </g>
          );
        })}
        <Onion t={t} x={hx + jx} y={top + jy - (t < brk ? 32 : 26)} r={34} rot={t < brk ? jx * 0.8 : cl(slope * 34, -30, 30)} feel={t > brk ? 'joy' : t > h1 ? 'dizzy' : t > heat + 0.4 ? 'shock' : 'smile'} arms={t > brk ? 'wide' : t > h1 ? 'up' : 'down'} go={t > wd(7, 'its') && t < brk ? 0.8 : 0} pace={4} />
      </Layer>
      <g transform={`translate(${mix(2060, 1790, pr(t, heat - 0.2, heat + 0.3, back))} 0)`}>
        <Heat t={t} x={0} y={930} h={560} k={0.12 + 0.86 * hot} />
      </g>
      {t > h1 && t < brk - 0.1 && (
        <Pop t={t} a={h1} b={h2} x={960} y={140} s={110}>
          harder
        </Pop>
      )}
      <Pop t={t} a={h2} b={brk} x={960} y={150} s={160} c="#ff9a5a" r={-3}>
        HARDER!
      </Pop>
      <Bonk t={t} a={FREE + 0.02} x={icePos(65)[0] + 30} y={icePos(65)[1] - 20} r={120} />
      <Pop t={t} a={m - 0.05} x={960} y={190} s={160} c={GOLD}>
        melting
      </Pop>
    </g>
  );
};

/* 8  Back to the onion. The hot pan throws particles ... they stumble through the house. */
const H8: Hit[] = [
  [78.45, 900, 830], [79.25, 820, 470], [80.3, 900, 330], [81.3, 960, 400], [81.8, 1000, 380], [82.2, 720, 500], [82.55, 900, 640], [82.9, 830, 330], [83.3, 1120, 400], [83.7, 990, 540], [84.1, 1270, 520], [84.5, 1180, 300], [84.95, 1390, 420],
  [85.36, 1470, 480], [85.9, 930, 380], [86.42, 700, 560], [87.1, 1560, 420], [87.42, 1900, 560], [87.6, 2420, 360], [87.78, 2300, 720], [87.96, 2700, 560], [88.14, 2560, 300], [88.32, 2900, 420], [88.5, 2780, 760], [88.7, 3060, 640], [88.9, 2980, 380], [89.15, 3200, 540], [89.6, 3150, 700],
];
const S8: React.FC<T> = ({t}) => {
  const hot = wd(8, 'hot') - 0.1,
    throws = wd(8, 'throws') + 0.03,
    crash = wd(8, 'crash'),
    left = wd(8, 'left,'),
    right = wd(8, 'right,'),
    out = wd(8, 'they') + 0.12;
  const f = flight(t, H8),
    /* the camera chases him, a little late */
    lag = [0, 1, 2, 3, 4, 5, 6].map((i) => flight(t - i * 0.07, H8)),
    ax = lag.reduce((n, q) => n + q.x, 0) / 7,
    ay = lag.reduce((n, q) => n + q.y, 0) / 7;
  const chase = pr(t, throws, throws + 0.9),
    base = fly(t, [[L(8) - 0.4, 955, 800, 1.9], [hot, 920, 815, 2.6], [throws - 0.1, 920, 800, 2.5], [throws + 0.8, 900, 600, 1.55], [crash, 960, 450, 1.75], [left - 0.1, 1200, 450, 1.6], [right, 900, 470, 1.7], [out, 1500, 480, 1.4]]),
    wide = pr(t, out - 0.1, out + 0.8, eio),
    raw: View = {...base, cx: mix(base.cx, ax, chase), cy: mix(base.cy, ay * 0.6 + 200, chase)},
    kv = t < out - 0.1 ? inside(raw) : raw;
  let v: View = {cx: mix(kv.cx, 3225, wide), cy: mix(kv.cy, 420, wide), z: Math.exp(mix(Math.log(kv.z), Math.log(0.272), wide)), r: (kv.r || 0) * (1 - wide)};
  H8.slice(4).forEach(([a]) => (v = wide > 0 ? v : knock(v, t, a, 9, 0.22)));
  const r = 40 + wide * 230,
    n = cl((t - wd(8, 'billions') + 0.1) / (wd(8, 'second.') + 0.2 - wd(8, 'billions'))),
    hits = Math.round(5e9 * n ** 2.2),
    dance = t > hot && t < throws,
    launched = t > throws;
  const kids = [1, 2, 3, 4, 5, 6, 7];
  return (
    <g>
      <Paint />
      {wide > 0 && (
        <g>
          <Place id="airland" v={{cx: 960, cy: 540, z: 1.06}} />
          <rect width={1920} height={1080} fill="#101a4a" opacity=".62" />
          <Clouds t={t} y={170} n={4} c="#cfd8ff" o={0.22} v={30} />
          {[...Array(22)].map((_, i) => (
            <Spark key={i} x={rnd(i * 3) * 1900} y={rnd(i * 5) * 360} r={5 + 9 * Math.abs(sn(t, 2 + rnd(i) * 2, rnd(i * 2)))} c="#fff2c8" />
          ))}
        </g>
      )}
      <House t={t} v={v} rooms={wide > 0 ? [0, 1, 2] : [0, 1]}>
        <Steam t={t} x={960} y={820} n={7} h={330} w={220} />
        <Pan t={t} x={955} y={850} w={400} toss={launched ? Math.max(0, Math.sin(cl((t - throws) / 0.8) * Math.PI)) * 0.7 : 0.06 * Math.abs(sn(t, 0.7))} a={launched ? -12 * Math.sin(cl((t - throws + 0.06) / 0.5) * Math.PI) : 0} />
        {wide > 0 && (
          /* the house, cut open */
          <g stroke="#2a130a" strokeWidth={22} strokeLinejoin="round" opacity={cl(wide * 3)}>
            <rect x={-130} y={-90} width={6710} height={1250} fill="none" stroke="#6b3a22" strokeWidth={76} />
            <path d="M-420 -110L820 -1050H5640L6880 -110Z" fill="#b4553c" />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M${-420 + (i + 0.5) * 248 + 90} ${-110 - (i + 0.5) * 205}H${6880 - (i + 0.5) * 248 - 90}`} stroke="#8a3a2a" strokeWidth={16} />
            ))}
            <rect x={4600} y={-1400} width={420} height={560} fill="#a8683a" />
            <rect x={4550} y={-1470} width={520} height={110} fill="#8a4a2a" />
            <rect x={-2000} y={1200} width={10800} height={1700} fill="#2c5a3e" stroke="none" />
            <path d="M-2000 1200H8800" stroke="#5fae4a" strokeWidth={60} />
            {/* the garden */}
            <path d="M2900 1200Q3300 1700 2500 2900H4300Q4000 1800 3500 1200Z" fill="#d9b98a" stroke="none" />
            {[...Array(17)].map((_, i) => {
              const x = -300 + i * 440 + rnd(i) * 160,
                y = 1290 + rnd(i * 3) * 160,
                c = 120 + rnd(i * 7) * 90;
              return Math.abs(x - 3150) < 520 ? null : (
                <g key={i} transform={`translate(${x} ${y}) rotate(${sn(t, 3, rnd(i)) * 2})`} strokeWidth={14}>
                  <path d={`M${-c * 1.5} 70Q${-c * 1.9} ${-c * 0.6} ${-c * 0.7} ${-c * 0.7}Q0 ${-c * 1.7} ${c * 0.7} ${-c * 0.7}Q${c * 1.9} ${-c * 0.6} ${c * 1.5} 70Z`} fill={i % 2 ? '#3f8a52' : '#35784a'} />
                  {[-0.9, -0.1, 0.75].map((k, j) => <circle key={k} cx={k * c} cy={-c * (j === 1 ? 0.75 : 0.2)} r={26} fill={['#ffb3cf', '#ffd23a', '#fff'][(i + j) % 3]} strokeWidth={8} />)}
                </g>
              );
            })}
          </g>
        )}
        {wide > 0 && <Trail t={t} H={H8} c="#ffd23a" w={8 + 30 * wide} />}
        {kids.map((i) => {
          const q = t - throws - i * 0.07,
            g = i * 2.4,
            X = 905 + (rnd(i) - 0.5) * 130,
            Y = 830 - 70;
          if (!launched || wide > 0.3) return q < 0 && !launched ? <Bead key={i} t={t} x={X} y={818 - Math.abs(sn(t, 0.4, rnd(i))) * (dance ? 14 : 3)} r={15} kind="smell" seed={i} feel={dance ? 'shock' : 'calm'} /> : null;
          if (q < 0) return null;
          return <Bead key={i} t={t} x={X + Math.cos(g) * q * 130 + 40 * q} y={Y - 330 * (1 - Math.exp(-q * 2.4)) - q * 34 + Math.sin(g) * 60 * q} r={15} kind="smell" seed={i} feel="joy" rot={sn(t, 1.4, rnd(i)) * 40} />;
        })}
        {launched && H8.map((_, k) => (k > 3 && k < H8.length - 1 && wide < 0.6 ? <Bumper key={k} t={t} H={H8} k={k} rh={r} ra={36} v={k === 13 || k === 15 ? 1500 : 900} life={k > 3 && k < 13 ? 0.62 : 0.5} /> : null))}
        {t > crash - 0.8 &&
          wide < 0.5 &&
          [...Array(6)].map((_, i) => {
            const q = t - 81.2 - i * 0.55,
              d = i % 2 ? 1 : -1;
            return Math.abs(q) < 1.6 ? <Bead key={i} t={t} x={1000 + i * 70 + d * q * 760} y={260 + ((i * 197) % 480) + q * 170 * (i % 3 ? 1 : -1)} r={36} kind="air" seed={i + 40} feel="joy" wind={d > 0 ? 170 : 10} lx={d} /> : null;
          })}
        {wide < 0.4 && H8.slice(4, 20).map(([a, x, y], i) => <Bonk key={i} t={t} a={a} x={x} y={y} r={i === 9 || i === 11 ? 116 : 74} c={i % 2 ? '#ff9a7a' : '#ffd23a'} />)}
        {launched ? (
          <Onion t={t} x={f.x} y={f.y} r={r} feel={t < crash - 0.05 ? 'joy' : f.since < 0.16 ? 'shock' : 'dizzy'} rot={t < throws + 0.85 ? (t - throws) * 420 : t < crash ? sn(t, 1.6) * 8 : (f.k % 2 ? 1 : -1) * f.since * (wide > 0 ? 60 : 420)} arms={t < crash ? 'wide' : 'up'} fly={t < crash ? 1 : 0.5} sq={t > crash ? Math.max(0, 1 - f.since / 0.12) * 0.24 : 0} />
        ) : (
          <Onion t={t} x={900} y={dance ? 792 - Math.abs(Math.sin(t * 15)) * 22 : 806} r={27} go={dance ? 1 : 0} pace={4} feel={dance ? 'shock' : 'smile'} arms={dance ? 'up' : 'wave'} />
        )}
      </House>
      {wide <= 0 && <Motes t={t} n={24} c="#ffe2a6" o={0.5} r={3.4} />}
      <Pop t={t} a={wd(8, 'smell') - 0.1} b={crash - 0.1} x={1330} y={890} s={92} c="#ffb3cf">
        up, up and away
      </Pop>
      {n > 0 && t < left - 0.2 && (
        <g transform={`translate(960 985) scale(${popIn(t, wd(8, 'billions') - 0.1) * (1 - pr(t, left - 0.45, left - 0.2, ei))})`}>
          <rect x={-476} y={-84} width={952} height={150} rx={30} fill="#12202c" stroke="#e0a030" strokeWidth={9} />
          {String(hits)
            .padStart(10, '0')
            .split('')
            .map((d, i) => {
              const x = -408 + i * 82 + Math.floor((i + 2) / 3) * 26;
              return (
                <g key={i}>
                  <rect x={x - 36} y={-64} width={72} height={106} rx={10} fill="#fff6e2" />
                  <rect x={x - 36} y={-12} width={72} height={3} fill="#c9b48a" />
                  <Txt x={x} y={22} s={78} c="#7a1f3f">
                    {d}
                  </Txt>
                </g>
              );
            })}
        </g>
      )}
      <Pop t={t} a={wd(8, 'billions') + 0.1} b={left - 0.25} x={960} y={150} s={86} c={GOLD}>
        hits in one second
      </Pop>
      <Note t={t} a={crash + 0.2} b={left - 0.2} x={1640} y={250}>
        shown very, very slowly
      </Note>
      <Pop t={t} a={left - 0.05} b={right - 0.1} x={420} y={190} s={150} c="#ff9a7a" r={-6}>
        left!
      </Pop>
      <Pop t={t} a={right - 0.05} b={out + 0.15} x={1500} y={190} s={150} c="#ff9a7a" r={6}>
        right!
      </Pop>
      <Pop t={t} a={out + 0.75} x={960} y={985} s={96} c={GOLD}>
        what a zigzag!
      </Pop>
    </g>
  );
};

/* 9  Along the corridor. Under the door. Until one of them ... lands in your nose. */
/* corridor: the far door is deep in the picture, so he gets smaller as he goes. [time, x, y, size] */
const RUN: [number, number, number, number][] = [
  [89.3, 1500, 250, 92], [89.66, 1330, 560, 80], [89.95, 640, 380, 66], [90.24, 1190, 700, 54], [90.5, 790, 480, 44], [90.72, 1090, 760, 36], [90.92, 880, 620, 29], [91.1, 960, 800, 24], [91.4, 958, 846, 21],
];
const H9: Hit[] = [
  [91.5, 1770, 900], [92.22, 1700, 890], [92.6, 1590, 560], [92.95, 1720, 330], [93.3, 1290, 470], [93.62, 1010, 180], [94.0, 700, 330], [94.9, 330, 600], [95.25, 560, 250], [95.55, 800, 420], [96.4, 1500, 200],
];
const S9: React.FC<T> = ({t}) => {
  const under = wd(9, 'Under') + 0.3,
    until = wd(9, 'Until'),
    cut = wd(9, 'journey,') + 0.02,
    lands = wd(9, 'lands'),
    nose = wd(9, 'nose.');
  if (t < under) {
    const g = (m: 1 | 2 | 3) => kf(t, RUN.map((q) => [q[0], q[m]] as [number, number]), lin),
      [x, y, r] = [g(1), g(2), g(3)],
      k = RUN.reduce((n, q, i) => (t >= q[0] ? i : n), 0),
      since = t - RUN[k][0],
      z = kf(t, [[89.3, 1.06], [90.2, 1.5], [91.1, 2.9], [under + 0.05, 5]], eio);
    let v = inside({cx: mix(960, x, 0.45), cy: mix(kf(t, [[89.3, 560], [91, 700], [under, 850]]), y, 0.4), z});
    RUN.slice(1, 8).forEach(([a]) => (v = knock(v, t, a, 10, 0.2)));
    return (
      <g>
        <Paint />
        <Room id="corridor" v={v}>
          <Glow x={956} y={868} r={130} c="#ffcf7a" o={0.6} />
          <ellipse cx={956} cy={869} rx={82} ry={2.6} fill="#ffe7a8" />
          {RUN.slice(1, 8).map(([a, X, Y, R], i) => {
            const d = t - a,
              s = X > 960 ? 1 : -1,
              w = R * 0.95;
            return Math.abs(d) < 0.5 ? <Bead key={i} t={t} x={X + s * (R + w) + s * Math.abs(d) * R * 16} y={Y + (d < 0 ? d : -d * 0.6) * R * 9} r={w} kind="air" seed={i + 60} feel={d < 0 ? 'cool' : 'shock'} wind={s > 0 ? 0 : 180} /> : null;
          })}
          {RUN.slice(1, 8).map(([a, X, Y, R], i) => <Bonk key={i} t={t} a={a} x={X + (X > 960 ? R : -R)} y={Y} r={R * 1.5} />)}
          {[0.05, 0.1, 0.15].map((d, i) => {
            const G = (m: 1 | 2 | 3) => kf(t - d, RUN.map((q) => [q[0], q[m]] as [number, number]), lin);
            return <circle key={d} cx={G(1)} cy={G(2)} r={G(3) * (0.6 - i * 0.15)} fill="#ff9fce" opacity={0.28 - i * 0.07} />;
          })}
          <Onion t={t} x={x} y={y} r={r} feel={since < 0.12 ? 'shock' : 'dizzy'} rot={t > 91.1 ? 0 : (k % 2 ? 1 : -1) * since * 300} arms={t > 91.1 ? 'limbo' : 'up'} fly={t > 91.1 ? 0 : 0.5} sq={t > 91.1 ? 0.3 * pr(t, 91.1, 91.35) : 0} />
        </Room>
        <Motes t={t} n={26} c="#ffe2a6" o={0.5} r={3.6} />
      </g>
    );
  }
  if (t < cut) {
    const f = flight(t, H9),
      out = pr(t, under, under + 0.3, eo),
      up = pr(t, under + 0.3, under + 0.5, back),
      fly1 = t > until,
      ride = t > H9[6][0] && t < H9[7][0],
      q = ride ? (t - H9[6][0]) / 0.9 : 0,
      /* one loop on a paper plane */
      loop = (k: number): P => [mix(700, 330, k) - 95 * Math.sin(k * Math.PI * 2), mix(330, 600, k) - 95 * (1 - Math.cos(k * Math.PI * 2))],
      [px, py] = loop(q),
      [qx, qy] = loop(q + 0.01),
      nose = (Math.atan2(qy - py, qx - px) * 180) / Math.PI - 180,
      lag = [0, 1, 2, 3, 4].map((i) => flight(t - i * 0.05, H9)),
      ax = lag.reduce((n, p) => n + p.x, 0) / 5,
      ay = lag.reduce((n, p) => n + p.y, 0) / 5;
    let v = fly(t, [[under - 0.05, 1735, 880, 3.3], [until, 1735, 850, 3.0], [until + 0.6, 1500, 600, 1.7], [H9[6][0], 700, 370, 1.75], [H9[7][0], 700, 410, 1.75], [cut + 0.1, 800, 480, 1.5]]);
    v = fly1 ? {...v, cx: mix(v.cx, ax, 0.55), cy: mix(v.cy, ay, 0.35)} : v;
    H9.slice(1, 10).forEach(([a]) => (v = knock(v, t, a, 7, 0.2)));
    v = inside(v);
    const x = fly1 ? (ride ? px : f.x) : mix(1770, 1712, out),
      y = fly1 ? (ride ? py : f.y) : mix(941, 899, up);
    return (
      <g>
        <Paint />
        <Room id="bedroom" v={v}>
          <Boy t={t} id="read" x={935} y={1050} gh={790} mood="worry" lx={cl((x - 935) / 400, -1, 1)} ly={cl((y - 420) / 300, -1, 1)} />
          <Trail t={t} H={H9.slice(1, 7)} c="#ffb3dc" w={7} />
          {t > H9[6][0] && <path d={`M${[...Array(41)].map((_, i) => loop(cl((t - H9[6][0]) / 0.9) * (i / 40)).join(' ')).join('L')}`} stroke="#ffb3dc" strokeWidth={7} strokeDasharray="2 16.1" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.9} />}
          {t > H9[7][0] && <Trail t={t} H={H9.slice(7)} c="#ffb3dc" w={7} />}
          {t < until && <Glow x={1750} y={946} r={150 * (1 - out)} c="#ffe7a8" o={0.9} />}
          {[2, 3, 4, 5, 7, 8, 9].map((k) => (
            <Bumper key={k} t={t} H={H9} k={k} rh={26} ra={26} v={800} life={0.55} />
          ))}
          {[2, 3, 4, 5, 7, 8, 9].map((k) => (
            <Bonk key={k} t={t} a={H9[k][0]} x={H9[k][1]} y={H9[k][2]} r={62} c={k % 2 ? '#ff9a7a' : '#ffd23a'} />
          ))}
          {ride && (
            <g transform={`translate(${px} ${py}) rotate(${nose})`} strokeLinejoin="round">
              {[0, 1, 2].map((i) => <path key={i} d={`M${84 + i * 8} ${26 + i * 13}h${40 + 24 * Math.abs(sn(t, 0.2, i * 0.3))}`} stroke="#fff6d8" strokeWidth={5} strokeLinecap="round" opacity={0.8} />)}
              <path d="M-90 44L50 60L34 88L-12 60Z" fill="#c9d5e2" stroke="#12202c" strokeWidth={5} />
              <path d="M-90 44L84 26L50 62Z" fill="#fff" stroke="#12202c" strokeWidth={5} />
            </g>
          )}
          <Onion t={t} x={x} y={y} r={24} feel={!fly1 ? (up > 0.2 ? 'dizzy' : 'strain') : ride ? 'joy' : f.since < 0.12 ? 'shock' : 'dizzy'} rot={!fly1 ? mix(-84, 0, up) : ride ? nose : (f.k % 2 ? 1 : -1) * f.since * 700} arms={!fly1 ? (up > 0.2 ? 'down' : 'limbo') : ride ? 'wide' : 'up'} fly={fly1 && !ride ? 0.6 : 0} sq={!fly1 ? 0.3 * (1 - up) : 0} />
          {!fly1 && up > 0.3 && [0, 1, 2].map((i) => <Spark key={i} x={x + Math.cos(t * 6 + i * 2.1) * 34} y={y - 62 + Math.sin(t * 6 + i * 2.1) * 9} r={8} c={GOLD} />)}
        </Room>
        <Motes t={t} n={26} c="#ffe2a6" o={0.5} r={3.6} />
        <Pop t={t} a={under + 0.15} b={until - 0.05} x={620} y={300} s={104}>
          phew!
        </Pop>
        <Pop t={t} a={wd(9, 'long')} b={wd(9, 'silly') - 0.1} x={960} y={985} s={104}>
          very long…
        </Pop>
        <Pop t={t} a={wd(9, 'silly') - 0.05} x={960} y={985} s={120} c="#ffb3cf" r={-3}>
          very silly!
        </Pop>
      </g>
    );
  }
  /* the nose, enormous */
  const gh = 4300,
    [ox, oy] = at('sniff', 0, 0, gh, 400, 240),
    nx = 890,
    ny = 610,
    bx = nx - ox,
    by = ny - oy,
    [hx, hy] = at('sniff', bx, by, gh, 384, 256),
    sway = t < lands ? Math.sin((t - cut) * 6.4) : 0,
    down = pr(t, cut - 0.2, lands, lin),
    hop = pr(t, nose - 0.5, nose - 0.12, lin),
    /* and then up the nostril, hat first */
    up = pr(t, nose - 0.12, nose + 0.06, ei),
    gone = t > nose + 0.06,
    sit = ny - 30 - 1.96 * 44,
    x = hop > 0 ? mix(nx - 20, hx + 4, hop) + Math.sin(hop * Math.PI) * 190 : nx - 20 + sway * 190 * (1 - down),
    y = hop > 0 ? mix(sit, hy + 160, hop) - Math.sin(hop * Math.PI) * 60 - up * 270 : mix(110, sit, down) - Math.abs(sway) * 40 * (1 - down),
    v = knock(knock(fly(t, [[cut - 0.05, 860, 420, 1.12], [lands, 900, 500, 1.25], [nose, 880, 560, 1.5], [LE(9) + 0.7, 960, 500, 1.02]]), t, lands, 8), t, nose + 0.06, 16),
    glow = pr(t, nose + 0.06, nose + 0.4);
  return (
    <g>
      <Paint />
      <Place id="bedroom" v={{cx: 700, cy: 420, z: 1.7}} />
      <rect width={1920} height={1080} fill="#0a1626" opacity={0.42} />
      <Motes t={t} n={40} c="#ffe2a6" o={0.6} r={6} vy={12} />
      <Layer v={v}>
        {[...Array(9)].map((_, i) => (
          <Bead key={i} t={t} x={90 + ((i * 337) % 900) + sn(t, 2 + rnd(i), rnd(i * 2)) * 130} y={120 + ((i * 211) % 820) + sn(t, 1.7 + rnd(i * 5), rnd(i)) * 90} r={42} kind="air" seed={i + 80} feel={t > lands ? 'joy' : i % 3 ? 'smile' : 'cool'} lx={cl((x - 500) / 300, -1, 1)} o={Math.hypot(90 + ((i * 337) % 900) - nx, 120 + ((i * 211) % 820) - 420) < 260 ? 0 : 0.95} />
        ))}
        <Boy t={t} id="sniff" x={bx} y={by} gh={gh} open={t > lands && !gone ? 1 : 0} lx={-1} ly={gone ? 0 : 0.5} mood={gone ? 'yum' : 'calm'} puff={t > nose - 0.4 && !gone ? 1.4 : 0.4 + 0.4 * sn(t, 1.3)} />
        <Bonk t={t} a={lands} x={nx - 20} y={ny - 30} r={80} />
        <clipPath id="nostril">
          <rect x={hx - 400} y={hy + 4} width={800} height={900} />
        </clipPath>
        {!gone && (
          <g clipPath={up > 0 ? 'url(#nostril)' : undefined}>
            <Onion t={t} x={x} y={y} r={44} feel={hop > 0 ? 'joy' : t > lands ? 'joy' : 'smile'} rot={hop > 0 ? hop * 360 : sway * 16 * (1 - down)} arms={hop > 0 ? 'up' : t > lands ? 'wave' : 'wide'} fly={t < lands ? 0.5 : 0} lx={-0.8} sq={up > 0 ? -0.4 * up : 0.25 * (1 - pr(t, lands, lands + 0.25)) * (t > lands ? 1 : 0)} />
          </g>
        )}
        {gone && [...Array(10)].map((_, i) => <Spark key={i} x={hx + Math.cos(i * 0.63) * 150 * glow} y={hy + 30 + Math.sin(i * 0.63) * 110 * glow} r={26 * (1 - glow)} c="#ffd23a" />)}
        {gone &&
          [0, 1, 2, 3, 4].map((i) => {
            const q = cl((t - nose - i * 0.1) / 1.1);
            return q > 0 && q < 1 ? <path key={i} transform={`translate(${hx + 150 + i * 78 + sn(t, 1.1, i * 0.3) * 14} ${hy - 80 - q * 330}) scale(${2.3 * Math.sin(q * Math.PI)})`} d="M0 14Q-22 -2 -16 -14Q-8 -24 0 -10Q8 -24 16 -14Q22 -2 0 14Z" fill="#ff6a7d" stroke="#6b1f33" strokeWidth={3} /> : null;
          })}
      </Layer>
      <Pop t={t} a={nose + 0.1} x={1430} y={860} s={150} c={GOLD} r={-4}>
        onions!
      </Pop>
    </g>
  );
};

/* 10  So when dinner smells good, say hello. A tiny bit of it has already arrived. */
const TB = 876; /* back edge of the painted table */
const Dish: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={96} rx={190} ry={26} fill="#1a0c06" opacity=".45" />
    <path d="M-190 0Q-176 96 -80 104H80Q176 96 190 0Z" fill="#2f8f8a" stroke="#12202c" strokeWidth={7} />
    <path d="M-170 34L-136 60L-102 38L-68 64L-34 40L0 66L34 40L68 64L102 38L136 60L170 34" fill="none" stroke="#ffd98a" strokeWidth={7} />
    <ellipse rx={190} ry={42} fill="#1d5f5c" stroke="#12202c" strokeWidth={7} />
    <ellipse cy={3} rx={168} ry={33} fill="#c9772c" />
    {[[-96, -8, 38], [-30, -20, 44], [48, -14, 42], [108, -4, 34], [0, 8, 40], [-60, 10, 32]].map(([X, Y, R], i) => (
      <Slice key={i} x={X} y={Y + sn(t, 1.4, i * 0.2) * 1.6} r={R} f={0.42} a={i * 23} brown={0.8} />
    ))}
  </g>
);
const S10: React.FC<T> = ({t}) => {
  const smells = wd(10, 'smells'),
    hello = wd(10, 'hello.'),
    tiny = wd(10, 'tiny') - 0.22,
    alr = wd(10, 'already'),
    arr = wd(10, 'arrived.'),
    card = LE(10) + 1.7;
  const wide = t < tiny,
    v = wide
      ? inside(fly(t, [[L(10) - 0.4, 800, 640, 1.18], [smells, 760, 620, 1.28], [hello, 680, 590, 1.42], [tiny + 0.1, 690, 590, 1.48]]))
      : inside(knock(fly(t, [[tiny, 905, 790, 3.4], [alr - 0.1, 905, 780, 3.1], [arr, 760, 600, 1.32], [card, 760, 610, 1.24]]), t, arr, 12)),
    land = pr(t, hello - 0.9, hello - 0.15, eio),
    crowd = t > alr - 0.1;
  /* where the smell has already got to, long before we looked */
  const spots: P[] = [[262, 420], [420, 250], [520, 268], [300, 650], [560, 640], [650, 800], [1150, 806], [1320, 800], [1090, 566], [810, 318], [1500, 790], [190, 806], [1010, 812], [1250, 560], [700, 560], [1420, 430], [960, 240], [600, 420]];
  return (
    <g>
      <Paint />
      <Room id="dining" v={v}>
        <Rain t={t} n={0} />
        <Glow x={960} y={400} r={520} c="#ffd98a" o={0.35} />
        <defs>
          <clipPath id="behindtable">
            <path d={`M-200 -400H2200V${TB}H484Q470 856 380 856T276 ${TB}H-200Z`} />
          </clipPath>
        </defs>
        <g clipPath="url(#behindtable)">
          <Boy t={t} id={t > arr ? 'cheer' : 'amazed'} x={370} y={1190 - (t > arr ? 26 * Math.abs(Math.sin((t - arr) * 6)) : 0)} gh={930} mood={t > arr ? 'laugh' : t > smells && t < hello ? 'yum' : 'happy'} lx={0.9} ly={0.5} />
        </g>
        <Dish t={t} x={925} y={858} s={0.95} />
        <Steam t={t} x={905} y={830} n={8} h={420} w={230} o={0.34} />
        {[...Array(14)].map((_, i) => {
          const q = (t * 0.3 + i / 14) % 1,
            g = rnd(i * 3) * 2 - 1;
          return <Bead key={i} t={t} x={905 + g * 60 + (g * 360 - 120) * q + sn(t, 0.9, rnd(i)) * 18} y={830 - q * 520} r={13} kind="smell" seed={i} feel="joy" rot={sn(t, 1.1, rnd(i)) * 40} o={cl(Math.sin(q * Math.PI) * 4)} />;
        })}
        {crowd &&
          spots.map(([X, Y], i) => {
            const p = popIn(t, alr - 0.1 + i * 0.045);
            return p > 0 ? <Bead key={i} t={t} x={X} y={Y - 16 * Math.abs(Math.sin(t * 7 + i))} r={19 * p} kind="smell" seed={i + 30} feel="joy" rot={sn(t, 0.8, rnd(i)) * 18} /> : null;
          })}
        {wide ? (
          <Onion t={t} x={mix(925, 772, land)} y={mix(790, 776, land) - Math.sin(land * Math.PI) * 330} r={30} feel="joy" arms={land >= 1 ? 'wave' : 'wide'} fly={land > 0 && land < 1 ? 1 : 0} rot={land > 0 && land < 1 ? sn(t, 0.7) * 20 : 0} flip={land >= 1} lx={-0.8} ly={-0.6} o={land > 0 ? 1 : 0} />
        ) : (
          <Onion t={t} x={905} y={792 - (t > arr ? 24 * Math.abs(Math.sin((t - arr) * 6)) : 0)} r={30} cloth feel={t > arr ? 'joy' : t > alr ? 'sly' : 'joy'} arms={t > arr ? 'up' : 'eat'} />
        )}
      </Room>
      <Motes t={t} n={26} c="#ffe2a6" o={0.5} r={3.6} />
      <Pop t={t} a={hello - 0.05} b={tiny - 0.02} x={1330} y={300} s={150} c="#ffb3cf" r={-4}>
        hello!
      </Pop>
      <Pop t={t} a={arr - 0.05} b={card} x={1330} y={200} s={130} c={GOLD}>
        already here!
      </Pop>
      <Confetti t={t} a={arr + 0.1} x={960} y={420} n={90} v={1700} life={3.2} />
      <Recap t={t} a={card} rows={['Everything is made of tiny particles.', 'Solid: packed in place, only trembling.', 'Liquid: close together, sliding past each other.', 'Gas: far apart, flying in every direction.', 'Smells spread as air particles knock them about.']} />
      {t > card + 0.4 && (
        <g>
          {/* the whole cast on top of the card */}
          {(['wood', 'water', 'sugar', 'air', 'smell'] as Kind[]).map((k, i) => {
            const a = card + 0.5 + i * 0.12,
              p = popIn(t, a),
              x = [400, 610, 1310, 1480, 1600][i];
            return p > 0 ? <Bead key={k} t={t} x={x} y={130 - 38 * p - 22 * Math.abs(Math.sin(t * 5 + i * 0.7))} r={(k === 'sugar' || k === 'smell' ? 24 : 40) * p} kind={k} seed={i + 2} feel="joy" rot={sn(t, 1.2, i * 0.2) * 14} /> : null;
          })}
          <Onion t={t} x={960} y={130 - 41 - 8 * Math.abs(Math.sin(t * 5))} r={21 * popIn(t, card + 0.4)} feel="joy" arms="wave" go={0.7} pace={1.6} />
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd98a', 1065, 240]},
  {C: S2, from: ['#f583ad', 960, 600]},
  {C: S3, from: ['#dd9a45', 570, 640]},
  {C: S4, from: ['#35b3cf', 960, 700]},
  {C: S5, k: 'zoom'},
  {C: S6, from: ['#c9f6ff', 960, 540]},
  {C: S7, from: ['#d8f4ff', 960, 600]},
  {C: S8, from: ['#ff8a2e', 920, 560]},
  {C: S9, from: ['#ffb35a', 960, 500]},
  {C: S10, from: ['#ffd98a', 600, 640]},
];
