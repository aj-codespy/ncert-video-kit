// "Who Painted the Moths Black?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, Glow, fontFamily, L, LE, Layer, Motes, Place, Poof, Pop, Rain, Rays, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Ask,
  Brush,
  Bug,
  Card,
  Chair,
  DeskLamp,
  Dish,
  Flight,
  Germ,
  HONEY,
  Iyer,
  Letter,
  Lichen,
  Moth,
  MothPaint,
  MothWall,
  NAVY,
  Notebook,
  PLUM,
  Pencil,
  Photo,
  Pram,
  Puff,
  Robin,
  ROBIN,
  Shade,
  Shafts,
  Smoke,
  Soot,
  Sprayer,
  Stamp,
  Tub,
  beat,
  darkShare,
  iat,
  lin,
  popIn,
  soot,
  type MFeel,
} from './cast';

type T = {t: number};

/* sunlight dappling the dark bark, so that close-ups of soot stay bright */
const Sunny: React.FC = () => (
  <g style={{mixBlendMode: 'screen'}}>
    <rect x={-100} y={-100} width={2200} height={1300} fill="#9c8fb8" opacity={0.28} />
    {[[300, 200, 420], [1200, 300, 520], [700, 800, 460], [1650, 820, 380]].map(([x, y, r], i) => (
      <Glow key={i} x={x} y={y} r={r} c="#ffe2a8" o={0.35} />
    ))}
  </g>
);
/* the robin's head and beak, coming in close to peck; (x, y) is the tip of the beak */
const PeckHead: React.FC<{t: number; x: number; y: number; s: number; flip?: boolean}> = ({t, x, y, s, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={330} cy={60} rx={210} ry={160} fill="url(#pBrown)" stroke={NAVY} strokeWidth={5} />
    <path d="M150 -10Q260 60 250 180Q150 200 120 80Z" fill="url(#pRed)" />
    <circle cx={160} cy={-70} r={92} fill="url(#pBrown)" stroke={NAVY} strokeWidth={5} />
    <path d="M90 -120Q60 -40 110 10Q170 20 200 -20Q130 -40 130 -120Z" fill="url(#pRed)" />
    <path d="M0 0L82 -60L96 -18Z" fill={HONEY} stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={130} cy={-96} rx={20} ry={22} fill="#fff" stroke={NAVY} strokeWidth={3} />
    <circle cx={124 + sn(t, 0.7) * 2} cy={-94} r={12} fill="#16121f" />
    <circle cx={120} cy={-99} r={4} fill="#fff" />
  </g>
);
/* a round window that opens on another shot */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = HONEY}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />}
    </g>
  );
/* a soft-edged wipe from right to left: p = 0 shows a, 1 shows b; a band of rolling puffs rides the edge */
const Wipe: React.FC<{id: string; p: number; a: any; b: any; puff?: string; t: number}> = ({id, p, a, b, puff = '#6a6072', t}) => {
  const X = mix(2300, -380, p);
  return (
    <g>
      {p < 1 && a}
      {p > 0 && (
        <g>
          <clipPath id={id}>
            <path d={`M${X} -50Q${X - 120} 300 ${X + 40} 540T${X} 1130H2400V-50Z`} />
          </clipPath>
          <g clipPath={`url(#${id})`}>{b}</g>
          {p < 1 &&
            [...Array(9)].map((_, i) => (
              <Puff key={i} x={X + sn(t, 1.4, i * 0.2) * 30 + (i % 2) * 40} y={-40 + i * 145} r={120 + rnd(i) * 50} c={puff} o={0.85} />
            ))}
        </g>
      )}
    </g>
  );
};
/* a thought bubble: a scalloped window that grows from a point */
const Bubble: React.FC<{id: string; t: number; x: number; y: number; rx: number; ry: number; p: number; from: [number, number]; children: any}> = ({id, t, x, y, rx, ry, p, from, children}) => {
  if (p <= 0) return null;
  const n = 18,
    pts = [...Array(n)].map((_, i) => {
      const g = (i / n) * Math.PI * 2;
      return [x + Math.cos(g) * rx * p, y + Math.sin(g) * ry * p] as [number, number];
    });
  const scal = pts.map((q, i) => {
    const r = ((rx + ry) / n) * 1.25 * p * (1 + 0.06 * sn(t, 2, i * 0.13));
    return <circle key={i} cx={q[0]} cy={q[1]} r={r} />;
  });
  return (
    <g>
      {[0.25, 0.5, 0.75].map((k, i) => (
        <circle key={i} cx={mix(from[0], x - rx * 0.45, k)} cy={mix(from[1], y + ry * 0.75, k)} r={(10 + i * 9) * p} fill="#fffdf6" stroke={NAVY} strokeWidth={4} />
      ))}
      <g fill="#fffdf6" stroke={NAVY} strokeWidth={10}>
        {scal}
        <ellipse cx={x} cy={y} rx={rx * p} ry={ry * p} />
      </g>
      <g fill="#fffdf6">
        {scal}
        <ellipse cx={x} cy={y} rx={rx * p} ry={ry * p} />
      </g>
      <clipPath id={id}>
        <ellipse cx={x} cy={y} rx={rx * p * 0.97} ry={ry * p * 0.95} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};
/* a flock of moths drifting across a place; dark(i) says how dark each one is */
const Flock: React.FC<{t: number; n: number; y0: number; y1: number; s?: number; dark: (i: number) => number; seed?: number; v?: number}> = ({t, n, y0, y1, s = 0.4, dark, seed = 0, v = 70}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const sp = v * (0.7 + 0.6 * rnd(i * 2 + seed)),
        x = ((((rnd(i + seed) * 2500 + t * sp) % 2500) + 2500) % 2500) - 290,
        y = mix(y0, y1, rnd(i * 3 + seed)) + Math.sin(t * 1.3 + i) * 34;
      return <Moth key={i} t={t} x={x} y={y} s={s * (0.7 + 0.6 * rnd(i * 5 + seed))} dark={dark(i)} flap={beat(t, i + seed)} a={70 + sn(t, 1.1, i * 0.3) * 14} seed={i + seed} />;
    })}
  </g>
);
/* a wooden post in the foreground with a poster nailed to it */
const Poster: React.FC<{t: number; x: number; y: number; s?: number; dark: number; feel?: MFeel; look?: number; year?: string}> = ({t, x, y, s = 1, dark, feel = 'calm', look = 0, year}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-46} y={-80} width={92} height={1200} fill="url(#pWood)" stroke={NAVY} strokeWidth={6} />
    <path d="M-30 -40V1100M14 -60V1100" stroke="#7a4a28" strokeWidth={4} opacity={0.5} />
    <g transform={`rotate(${-3 + sn(t, 3.7) * 1.2})`}>
      <rect x={-214} y={-14} width={440} height={540} rx={8} fill="#3b2a52" opacity={0.25} />
      <rect x={-222} y={-28} width={440} height={540} rx={8} fill="url(#pPaper)" stroke={NAVY} strokeWidth={6} />
      <text x={-2} y={58} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={74} fill="#c23a3a" letterSpacing={6}>
        WANTED
      </text>
      <rect x={-170} y={90} width={336} height={300} fill="#eaf2ea" stroke={NAVY} strokeWidth={3} />
      <Moth t={t} x={-2} y={244} s={1.25} dark={dark} feel={feel} look={look} seed={3} />
      {year && (
        <text x={-2} y={460} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={56} fill={NAVY}>
          {year}
        </text>
      )}
      <circle cx={-2} cy={-8} r={14} fill={ROBIN} stroke={NAVY} strokeWidth={4} />
    </g>
  </g>
);

/* 0  A crime has been reported. 1850: pale. Seventy years later: black. Somebody has been painting the moths. But who? */
const S0: React.FC<T> = ({t}) => {
  const y50 = wd(0, '1850'),
    sev = wd(0, 'Seventy'),
    blk = wd(0, 'black'),
    some = wd(0, 'Somebody') - 0.25,
    who = wd(0, 'who');
  const yr = t < sev ? 1850 : Math.round(mix(1850, 1920, pr(t, sev, sev + 1.7, lin)));
  const v = fly(t, [[0, 640, 380, 1.5], [y50, 700, 420, 1.38], [wd(0, 'pale'), 820, 480, 1.22], [sev + 0.2, 880, 500, 1.15], [blk, 960, 540, 1.05], [some + 0.5, 960, 560, 1.12]]);
  const p = pr(t, some, some + 0.6, ei);
  const v2 = fly(t, [[some, 900, 760, 1.5], [some + 1, 960, 700, 1.32], [LE(0) + 0.6, 1000, 680, 1.36]]);
  const paint = pr(t, wd(0, 'painting') - 0.1, who - 0.3, lin);
  const bx = -120 + Math.sin(paint * Math.PI * 7) * 140,
    by = -40 + mix(-60, 80, paint);
  return (
    <g>
      <MothPaint />
      {p < 1 && (
        <g>
          <Place id="town" v={v} d={1}>
            {[[270, 183, 0], [27, 354, 1], [637, 297, 2], [1470, 270, 3], [1672, 360, 4]].map(([x, y, i]) => (
              <Smoke key={i} t={t} x={x} y={y} on={0.25 + 0.75 * pr(t, sev, sev + 2)} s={0.8 + 0.5 * pr(t, sev, sev + 2)} seed={i} dark={0.15 + 0.55 * pr(t, sev, sev + 2)} />
            ))}
            <Flock t={t} n={18} y0={150} y1={640} s={0.62} dark={(i) => (i === 5 ? 1 : pr(t, sev + 0.2 + rnd(i * 7) * 2.1, sev + 0.5 + rnd(i * 7) * 2.1))} />
          </Place>
          <Motes t={t} n={30} c="#fff4cc" o={0.6} r={3.5} />
          <Layer v={v} d={1.5}>
            <Flock t={t + 3} n={5} y0={700} y1={960} s={1.35} seed={40} v={150} dark={(i) => pr(t, sev + 0.6 + i * 0.4, sev + 0.9 + i * 0.4)} />
          </Layer>
          <Stamp t={t} a={wd(0, 'reported') - 0.1} x={360} y={170} s={0.9} r={-8}>
            CASE No. 1
          </Stamp>
          {t > y50 && (
            <g transform={`translate(1500 190) scale(${popIn(t, y50)}) rotate(${sn(t, 3) * 2})`}>
              <rect x={-190} y={-84} width={380} height={168} rx={26} fill="#3b2a52" opacity={0.22} transform="translate(10 12)" />
              <rect x={-190} y={-84} width={380} height={168} rx={26} fill="url(#pBrass)" stroke={NAVY} strokeWidth={6} />
              <rect x={-170} y={-64} width={340} height={128} rx={16} fill="#fffaf0" stroke={NAVY} strokeWidth={3} />
              <Txt x={0} y={36} s={104} c={yr > 1850 ? mixc('#24506a', '#2a2230', (yr - 1850) / 70) : '#24506a'}>
                {String(yr)}
              </Txt>
            </g>
          )}
        </g>
      )}
      <Iris id="i0" x={960} y={560} p={p}>
        <Place id="town" v={v2} d={0.5} />
        <rect width={1920} height={1080} fill="#eaf6fb" opacity={0.25} />
        <Layer v={v2}>
          <Poster t={t} x={960} y={420} s={0.95} dark={paint} feel={t > who ? 'shock' : paint > 0.2 ? 'sly' : 'calm'} look={t > who ? sn(t, 0.8) : -0.6} />
          {t < who + 0.9 && (
            <g transform={`translate(${960 + (t > who ? (t - who) * 1200 : 0)} ${420})`}>
              <Brush t={t} x={bx + 60} y={by + 240} a={-38 + Math.sin(paint * Math.PI * 7) * 10} s={1.3} drip={1} />
            </g>
          )}
        </Layer>
        <Ask t={t} x={1460} y={330} s={1.4} p={popIn(t, who)} />
        <Ask t={t + 1} x={470} y={360} s={0.9} p={popIn(t, who + 0.2)} c={SKYC} />
      </Iris>
    </g>
  );
};
const SKYC = '#7cc4ea';

/* 1  Inspector Iyer takes the case. First suspect: soot. New factories. Black smoke. Black trees. Perhaps the moths have simply got dirty. */
const S1: React.FC<T> = ({t}) => {
  const a = L(1) - 0.32,
    insp = wd(1, 'Inspector'),
    caseW = wd(1, 'case'),
    sootW = wd(1, 'soot'),
    fac = wd(1, 'factories'),
    smoke = wd(1, 'smoke'),
    trees = wd(1, 'trees'),
    per = wd(1, 'Perhaps') - 0.2,
    dirty = wd(1, 'dirty');
  // she walks in from the left along the path and stops on "case"
  const walk = pr(t, a, sootW, (x) => x),
    ix = mix(-160, 600, walk),
    going = t < sootW,
    step = going ? Math.abs(Math.sin((t - a) * 5.2)) : 0;
  const v = fly(t, [[a, 380, 640, 1.3], [caseW, 560, 610, 1.24], [sootW, 820, 540, 1.1], [fac, 900, 430, 1.38], [smoke + 0.4, 900, 420, 1.42], [trees, 960, 540, 1.06], [per, 960, 560, 1.08]]);
  const wp = pr(t, sootW - 0.1, trees + 0.2, eio);
  const p = pr(t, per, per + 0.55, ei);
  // the close-up: her lens, with a black moth on bark inside it
  const MH = 2400,
    mx = 520,
    my = 2140,
    [lx, ly] = iat('magnify', mx, my, MH, 745, 265),
    k = MH / 1330;
  const cv = fly(t, [[per, 900, 560, 1.06], [dirty - 0.4, 960, 540, 1.14], [LE(1) + 0.5, 980, 540, 1.18]]);
  const sneeze = dirty + 0.15;
  const her = (
    <g>
      <Shade x={ix + 10} y={1012} w={150} />
      <Iyer t={t} pose={going ? 'enter' : 'think'} x={ix} y={1016 - step * 10} gh={760} mood={t > fac ? 'hmm' : t > caseW ? 'smug' : 'calm'} lx={going ? 0.5 : 0.4} ly={t > fac && t < trees ? -0.6 : 0} a={going ? sn(t, 0.38) * 1.5 : 0} />
    </g>
  );
  return (
    <g>
      <MothPaint />
      {p < 1 && (
        <g>
          <Wipe
            id="w1"
            t={t}
            p={wp}
            a={
              <g>
                <Place id="palewood" v={v} d={1}>
                  {her}
                </Place>
                <Shafts t={t} o={0.25} />
              </g>
            }
            b={
              <Place id="sootwood" v={v} d={1}>
                <Smoke t={t} x={1032} y={288} on={pr(t, sootW, fac)} s={1.1 + pr(t, smoke - 0.3, smoke + 0.6)} seed={1} dark={0.5 + 0.4 * pr(t, smoke - 0.3, smoke)} />
                <Smoke t={t} x={1107} y={378} on={pr(t, sootW, fac)} s={0.9 + pr(t, smoke - 0.3, smoke + 0.6)} seed={2} dark={0.5 + 0.4 * pr(t, smoke - 0.3, smoke)} />
                <Smoke t={t} x={1360} y={402} on={pr(t, fac, smoke)} s={0.8 + pr(t, smoke - 0.3, smoke + 0.6)} seed={3} dark={0.7} />
                {her}
              </Place>
            }
          />
          <Motes t={t} n={34} c={wp > 0.5 ? '#d8cfd8' : '#fff3c8'} o={0.55} r={4} />
          <Card t={t} a={insp + 0.1} b={sootW - 0.3} x={1340} y={190} s={62} c={PLUM}>
            Inspector Iyer
          </Card>
          <Card t={t} a={sootW} b={fac - 0.05} x={1340} y={190} s={62}>
            Suspect 1: SOOT
          </Card>
        </g>
      )}
      <Iris id="i1" x={lx} y={ly} p={p} c="#e2a634">
        <Place id="sootwood" v={cv} d={0.35} />
        <rect width={1920} height={1080} fill="#fff3d6" opacity={0.25} />
        <Layer v={cv}>
          <Iyer t={t} pose="magnify" x={mx} y={my} gh={MH} mood={t > sneeze ? 'shock' : 'hmm'} lx={0.6} ly={0.3} />
          <g transform={`translate(${lx} ${ly}) rotate(20)`}>
            <clipPath id="lens1">
              <ellipse rx={35 * k} ry={52 * k} />
            </clipPath>
            <g clipPath="url(#lens1)">
              <g transform="rotate(-20)">
                <rect x={-200} y={-200} width={400} height={400} fill="#3a3040" />
                {[...Array(9)].map((_, i) => (
                  <path key={i} d={`M${-200 + i * 50} -200q${20 * sn(i, 3)} 200 ${-10} 400`} stroke="#5a4c60" strokeWidth={10} fill="none" opacity={0.6} />
                ))}
                <Moth t={t} x={0} y={14} s={0.62} dark={1} feel={t > sneeze ? 'happy' : t > sneeze - 0.5 ? 'sneeze' : 'calm'} seed={11} a={sn(t, 2) * 3} />
                {[...Array(10)].map((_, i) => (
                  <circle key={i} cx={-60 + rnd(i) * 120} cy={-50 + rnd(i * 3) * 110} r={3 + rnd(i * 5) * 4} fill="#1a141e" opacity={0.7} />
                ))}
              </g>
            </g>
            <ellipse rx={35 * k} ry={52 * k} fill="url(#pGlass)" opacity={0.5} />
          </g>
          {t > sneeze && <Poof t={t} a={sneeze} x={lx + 90} y={ly - 10} r={110} n={12} c="#5a5060" />}
        </Layer>
      </Iris>
    </g>
  );
};

/* 2  She washes one. Still black. Its children, born in clean air: black too. Not dirt. It is in the genes. */
const S2: React.FC<T> = ({t}) => {
  const a = L(2) - 0.32,
    still = wd(2, 'still'),
    blk = wd(2, 'black'),
    kids = wd(2, 'children') - 0.3,
    clean = wd(2, 'clean'),
    blk2 = wd(2, 'black', 2),
    notW = wd(2, 'not'),
    genes = wd(2, 'genes');
  // shot 1: on the hill above the town, the tub in her palm
  const GH = 1250,
    X = 1240,
    Y = 1330,
    [px, py] = iat('wash', X, Y, GH, 520, 395);
  const v = fly(t, [[a, 1060, 620, 1.12], [wd(2, 'washes'), px - 120, py - 20, 1.45], [still, px - 80, py - 40, 1.75], [kids, px - 60, py - 40, 1.85]]);
  const foam = 1 - pr(t, still - 0.15, still + 0.25, eo);
  const p = pr(t, kids, kids + 0.55, ei);
  // shot 2: clean pale bark, a mother and her children; then we see the genes inside
  const v2 = fly(t, [[kids, 760, 520, 1.25], [clean, 900, 560, 1.1], [notW, 960, 560, 1.05], [genes, 960, 520, 1.12], [LE(2) + 0.5, 980, 520, 1.15]]);
  const xr = pr(t, genes - 0.6, genes, eio);
  const KID = [
    [760, 690],
    [980, 740],
    [1200, 690],
    [1420, 740],
  ];
  return (
    <g>
      <MothPaint />
      {p < 1 && (
        <g>
          <Place id="town" v={v} d={0.45} />
          <Motes t={t} n={30} c="#fff4cc" o={0.6} r={3.5} />
          <Layer v={v}>
            <Iyer t={t} pose="wash" x={X} y={Y} gh={GH} mood={t > still ? 'hmm' : 'calm'} ly={0.7} lx={0.6} />
            <Tub t={t} x={px} y={py + 4} s={0.42} foam={foam} />
            <Moth t={t} x={px} y={py - 40 + (foam > 0 ? Math.abs(sn(t, 0.4)) * 6 : 0)} s={0.36} dark={1} a={sn(t, 0.7) * (foam > 0.1 ? 16 : 3)} feel={t > still ? 'proud' : 'sleep'} seed={21} />
            {foam > 0.1 &&
              [0, 1, 2].map((i) => {
                const q = (t * 1.2 + i / 3) % 1;
                return <circle key={i} cx={px - 30 + i * 30} cy={py - 60 - q * 90} r={6 + q * 6} fill="none" stroke="#9ed6ee" strokeWidth={2} opacity={1 - q} />;
              })}
          </Layer>
          {t > still && <Sparks t={t} n={8} x={px - 160} y={py - 260} w={320} h={200} c="#fff6c0" r={14} />}
          <Card t={t} a={blk} b={kids} x={px - 40} y={py - 360} s={58}>
            still black
          </Card>
        </g>
      )}
      <Iris id="i2" x={px} y={py - 40} p={p}>
        <Place id="bark_light" v={v2} d={0.6} />
        <Shafts t={t} o={0.2} x={100} />
        <Layer v={v2}>
          <Moth t={t} x={480} y={560} s={1.5} dark={1} feel={t > blk2 ? 'proud' : 'happy'} seed={31} look={0.8} a={-8} />
          {KID.map(([x, y], i) => {
            const hatch = clean - 0.9 + i * 0.28;
            return (
              <g key={i}>
                {t < hatch + 0.2 && (
                  <ellipse cx={x} cy={y + 20} rx={34} ry={40} fill="#f5f0dc" stroke={NAVY} strokeWidth={4} opacity={1 - pr(t, hatch, hatch + 0.2)} />
                )}
                <Moth t={t} x={x} y={y - Math.abs(sn(t, 0.8, i * 0.2)) * 10 * pr(t, hatch, hatch + 0.5)} s={0.72 * popIn(t, hatch)} dark={1} seed={40 + i} feel={t > blk2 + i * 0.1 ? 'joy' : 'calm'} look={-0.6} a={(i - 1.5) * 6} />
                {t > hatch && <Poof t={t} a={hatch} x={x} y={y + 20} r={70} n={8} c="#fff6dc" />}
                {xr > 0 && (
                  <g opacity={xr}>
                    <path d={`M500 590Q${(500 + x) / 2} ${400 + i * 30} ${x} ${y + 10}`} stroke={HONEY} strokeWidth={6} fill="none" strokeDasharray="14 12" strokeDashoffset={-t * 60} />
                    <circle cx={x} cy={y + 12} r={14 + sn(t, 0.6, i * 0.2) * 2} fill="#ffe27a" stroke="#b37a10" strokeWidth={3} />
                    <Glow x={x} y={y + 12} r={60} c="#fff1a0" o={0.8} />
                  </g>
                )}
              </g>
            );
          })}
          {xr > 0 && (
            <g opacity={xr}>
              <circle cx={500} cy={590} r={20 + sn(t, 0.6) * 2} fill="#ffe27a" stroke="#b37a10" strokeWidth={4} />
              <Glow x={500} y={590} r={90} c="#fff1a0" o={0.9} />
            </g>
          )}
        </Layer>
        <Card t={t} a={clean} b={notW - 0.2} x={1120} y={230} s={56} c="#2f7a6c">
          born in clean air
        </Card>
        <Card t={t} a={notW} b={genes - 0.1} x={960} y={220} s={78}>
          DIRT
        </Card>
        <Cross t={t} a={wd(2, 'dirt')} b={genes - 0.1} x={1150} y={190} s={64} />
        <Pop t={t} a={genes} x={960} y={220} s={110} c={HONEY}>
          GENES
        </Pop>
      </Iris>
    </g>
  );
};

/* 3  The second suspect is the moth itself. Perhaps it saw that the trees were dark, and decided to change, so that it could hide. */
const S3: React.FC<T> = ({t}) => {
  const a = L(3) - 0.32,
    sus = wd(3, 'suspect'),
    moth = wd(3, 'moth'),
    per = wd(3, 'Perhaps') - 0.15,
    saw = wd(3, 'saw'),
    dark = wd(3, 'dark'),
    dec = wd(3, 'decided'),
    chg = wd(3, 'change'),
    hide = wd(3, 'hide');
  // shot 1: a line-up on the big black trunk; the flash goes on "moth"
  const v = fly(t, [[a, 1100, 560, 1.12], [moth, 1250, 520, 1.25], [per, 1180, 540, 1.18], [per + 0.8, 900, 560, 1.06], [LE(3) + 0.6, 920, 560, 1.1]]);
  const flash = t > moth ? Math.max(0, 1 - (t - moth) / 0.35) : 0;
  const bub = pr(t, per, per + 0.6, back);
  // the dream inside the bubble
  const paint = pr(t, chg - 0.2, chg + 0.9, lin),
    pose = t > chg + 1 && t < hide;
  const bv: View = {cx: 1520 + (t - per) * 10, cy: 400, z: 1.5};
  return (
    <g>
      <MothPaint />
      <Place id="sootwood" v={v} d={1}>
        {/* the line-up board nailed to the trunk at the right */}
        <g opacity={1 - pr(t, per, per + 0.5)}>
          <rect x={1580} y={250} width={260} height={430} rx={10} fill="#f4efe2" stroke={NAVY} strokeWidth={5} />
          {[0, 1].map((i) => <circle key={i} cx={1710} cy={266 + i * 398} r={8} fill="#9aa0aa" stroke={NAVY} strokeWidth={3} />)}
          {[...Array(7)].map((_, i) => (
            <g key={i}>
              <path d={`M1580 ${300 + i * 55}H${i % 2 ? 1612 : 1630}M1840 ${300 + i * 55}H${i % 2 ? 1808 : 1790}`} stroke={NAVY} strokeWidth={4} />
            </g>
          ))}
          <Moth t={t} x={1710} y={430} s={0.95} feel={t > moth ? (t < moth + 0.5 ? 'shock' : 'sly') : 'calm'} seed={51} look={t > moth + 0.5 ? -0.8 : 0.3} />
          <rect x={1640} y={560} width={140} height={70} rx={8} fill={NAVY} />
          <Txt x={1710} y={612} s={46} c="#fff">
            No. 2
          </Txt>
        </g>
        <Shade x={600} y={1010} w={140} />
        <Iyer t={t} pose="think" x={600} y={1014} gh={700} mood={t > per ? 'hmm' : 'smug'} lx={0.7} ly={-0.2} />
      </Place>
      <Shafts t={t} o={0.18} />
      <rect width={1920} height={1080} fill="#ffffff" opacity={flash * 0.85} />
      <Card t={t} a={sus} b={per} x={700} y={170} s={60}>
        Suspect 2: THE MOTH
      </Card>
      <Bubble id="b3" t={t} x={1320} y={380} rx={500} ry={300} p={bub} from={proj(v, 630, 650)}>
        <Place id="sootwood" v={bv} d={1}>
          <Smoke t={t} x={1032} y={288} on={1} seed={1} dark={0.6} />
        </Place>
        <rect width={1920} height={1080} fill="#fff8ea" opacity={0.18} />
        {(() => {
          // the moth in a beret looks at the trunk, paints itself, and presses onto the bark
          const mx = mix(1040, 1300, pr(t, dec, chg, eio)) + (t > hide - 0.3 ? 220 * pr(t, hide - 0.3, hide + 0.2) : 0),
            my = 420 - (pose ? Math.abs(sn(t, 0.6)) * 20 : 0),
            hd = pr(t, hide, hide + 0.6);
          return (
            <g>
              <Moth t={t} x={mx} y={my} s={1.5} dark={paint} feel={t > hide + 0.3 ? 'sly' : pose ? 'proud' : t > saw ? 'calm' : 'calm'} look={t < dark + 0.5 ? 1 : 0} a={pose ? sn(t, 1) * 8 : 0} seed={52} hide={hd * 0.9} flap={t > chg + 1.2 && t < hide ? 0.3 * Math.abs(sn(t, 0.4)) : 0} />
              {hd < 0.6 && (
                <g transform={`translate(${mx} ${my - 58}) rotate(-14) scale(1.4)`} opacity={1 - hd * 1.6}>
                  <path d="M-38 -8Q-30 -40 6 -40Q40 -38 38 -8Z" fill="#d93b4a" stroke={NAVY} strokeWidth={4} />
                  <path d="M2 -40l2 -12" stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
                </g>
              )}
              {t > dec && t < hide && (
                <g transform={`translate(${mx - 230} ${590}) scale(1.4)`}>
                  <path d="M-46 0L-40 -80H40L46 0Z" fill="#c9cdd6" stroke={NAVY} strokeWidth={4} />
                  <ellipse cx={0} cy={-80} rx={40} ry={10} fill="#2a2230" stroke={NAVY} strokeWidth={3} />
                  <rect x={-30} y={-56} width={60} height={30} rx={4} fill="#fff" stroke={NAVY} strokeWidth={2} />
                  <Txt x={0} y={-33} s={20} c={NAVY}>
                    BLACK
                  </Txt>
                </g>
              )}
              {t > chg - 0.2 && t < chg + 1 && <Brush t={t} x={mx + 90 - Math.sin(t * 12) * 70} y={my - 10} a={-20} s={1.2} />}
              {pose && <Sparks t={t} n={6} x={mx - 140} y={my - 140} w={280} h={240} c="#ffffff" r={18} />}
            </g>
          );
        })()}
        <g opacity={pr(t, per + 0.4, per + 0.8)}>
          <rect x={1190} y={152} width={260} height={66} rx={33} fill="#fffaf0" stroke={NAVY} strokeWidth={4} />
          <Txt x={1320} y={200} s={42} c={NAVY}>
            the theory
          </Txt>
        </g>
      </Bubble>
    </g>
  );
};

/* the museum table, drawn again over whoever stands behind it (positions on place_museum.jpg) */
const TABLE = 'M300 858L1535 858L1700 1010V1140H160V1010Z';
const Table: React.FC<{v: View; d?: number; id: string}> = ({v, d = 1, id}) => (
  <g>
    <clipPath id={id}>
      <path d={TABLE} transform={(() => {
        const z = Math.max(1.02, 1 + (v.z - 1) * d),
          X = 1050 - 960 / z,
          Y = 588 - 540 / z,
          cx = 960 + cl((v.cx - 960) * d, -X, X),
          cy = 540 + cl((v.cy - 540) * d, -Y, Y);
        return `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
      })()} />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      <Place id="museum" v={v} d={d} />
    </g>
  </g>
);

/* 4  She questions a moth. A brain the size of a poppy seed, and no plans at all. Wanting to be black has never turned anybody black. So who did it? */
const S4: React.FC<T> = ({t}) => {
  const a = L(4) - 0.32,
    moth = wd(4, 'moth'),
    brain = wd(4, 'brain') - 0.3,
    poppy = wd(4, 'poppy'),
    no = wd(4, 'no'),
    plans = wd(4, 'plans'),
    want = wd(4, 'Wanting') - 0.25,
    never = wd(4, 'never'),
    blk = wd(4, 'black', 2),
    so = wd(4, 'So') - 0.2,
    who = wd(4, 'who');
  const v = fly(t, [[a, 820, 640, 1.18], [moth, 900, 660, 1.3], [brain, 980, 700, 1.45], [want, 1060, 760, 1.5], [blk, 1080, 740, 1.48], [so, 860, 600, 1.05], [LE(4) + 0.6, 850, 600, 1.08]]);
  const p = pr(t, brain - 0.1, brain + 0.45, ei) * (1 - pr(t, want - 0.1, want + 0.4, eo));
  const cv = fly(t, [[brain, 940, 560, 1.12], [poppy, 900, 500, 1.3], [no, 960, 540, 1.12], [want, 980, 540, 1.16]]);
  // where the moth flies when it gives up: to the lamp
  const gone = pr(t, blk + 0.15, blk + 1.2, eio),
    MX = mix(1020, 1300, gone),
    MY = mix(808, 742, gone) - Math.sin(gone * Math.PI) * 120,
    flying = t > blk + 0.15;
  const strain = t > want && t < blk + 0.15;
  const wantBar = pr(t, want + 0.2, never, eio);
  return (
    <g>
      <MothPaint />
      <Place id="museum" v={v} d={1}>
        <Iyer t={t} pose={t > so ? 'think' : 'ask'} x={t > so ? 560 : 590} y={t > so ? 1420 : 1200} gh={1280} mood={t > who ? 'hmm' : t > blk ? 'worry' : t > want ? 'sly' : 'calm'} lx={t > who ? 0 : 0.8} ly={t > who ? 0 : 0.5} />
      </Place>
      <Layer v={v}>
        <Table v={v} id="tb4" />
      </Layer>
      <Place id="museum" v={v} d={1} op={0}>
        <ellipse cx={1020} cy={932} rx={120} ry={16} fill="#3b2a52" opacity={0.22} />
        <Chair x={1020} y={930} s={1.2} />
        <DeskLamp t={t} x={1300} y={930} s={0.9} />
        <Moth t={t} x={flying ? MX : 1020 + (strain ? Math.sin(t * 60) * 3 : 0)} y={flying ? MY : 808} s={0.55} feel={strain ? 'strain' : flying ? 'joy' : t > plans ? 'blank' : 'calm'} flap={flying ? beat(t, 2) : 0} seed={61} look={-0.8} a={flying ? sn(t, 0.5) * 20 : 0} />
        {strain && [0, 1].map((i) => <path key={i} d={`M${990 + i * 60} ${790 - ((t * 60 + i * 20) % 30)}q6 9 0 12q-6 -3 0 -12`} fill="#8fdcf5" />)}
        {t > blk + 1.2 && <Poof t={t} a={blk + 1.2} x={1300} y={740} r={50} n={8} c="#fff3c0" />}
      </Place>
      {t > want && t < so + 0.3 && (
        <g transform={`translate(1460 250) scale(${popIn(t, want) * (1 - pr(t, so, so + 0.3))})`}>
          {[
            ['WANTING', wantBar, ROBIN],
            ['BLACK', 0, '#2a2230'],
          ].map(([lab, q, c], i) => (
            <g key={i} transform={`translate(0 ${i * 110})`}>
              <rect x={-250} y={-42} width={500} height={84} rx={42} fill="#fffaf0" stroke={NAVY} strokeWidth={5} />
              <Txt x={-150} y={14} s={34} c={NAVY}>
                {lab as string}
              </Txt>
              <rect x={-50} y={-22} width={270} height={44} rx={22} fill="#e6e0d6" stroke={NAVY} strokeWidth={3} />
              <rect x={-50} y={-22} width={Math.max(0.001, 270 * (q as number))} height={44} rx={22} fill={c as string} />
              {i === 1 && t > never && <Txt x={85} y={13} s={34} c={ROBIN}>0%</Txt>}
            </g>
          ))}
        </g>
      )}
      <Iris id="i4" x={960} y={560} p={p}>
        <Place id="museum" v={cv} d={0.35} />
        <rect width={1920} height={1080} fill="#fff6e0" opacity={0.35} />
        <Glow x={1300} y={200} r={700} c="#fff3b0" o={0.6} />
        <Layer v={cv}>
          <Chair x={960} y={1060} s={3.4} />
          <Moth t={t} x={960} y={700} s={1.7} feel={t > plans ? 'blank' : 'calm'} seed={61} look={-0.3} />
          {/* to scale: this moth's wings span about 4.5 cm, so 1 mm is about 7.5 px here */}
          {t > poppy - 0.2 && (
            <g opacity={popIn(t, poppy - 0.2)}>
              <circle cx={960} cy={652} r={34} fill="#ffffff" opacity={0.55} stroke={HONEY} strokeWidth={4} />
              <ellipse cx={960} cy={652} rx={6} ry={4.5} fill="#f08aa0" stroke="#b0445e" strokeWidth={1.5} />
              <path d="M994 652L1210 520" stroke={NAVY} strokeWidth={4} strokeDasharray="10 8" />
              <g transform="translate(1330 470)">
                <circle r={160} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
                <ellipse cx={-70} cy={-14} rx={40} ry={30} fill="#f08aa0" stroke="#b0445e" strokeWidth={4} />
                <path d="M-92 -20q10 -12 22 0t22 0M-96 -4q12 -10 26 0" stroke="#b0445e" strokeWidth={3} fill="none" />
                <path d="M52 -42Q92 -50 88 -14Q84 20 52 14Q70 -14 52 -42Z" fill="#5e5a6a" stroke={NAVY} strokeWidth={4} />
                <Txt x={-70} y={52} s={28} c={NAVY}>brain</Txt>
                <Txt x={70} y={52} s={28} c={NAVY}>poppy</Txt>
                <Txt x={70} y={84} s={28} c={NAVY}>seed</Txt>
              </g>
            </g>
          )}
        </Layer>
        <Bubble id="b4" t={t} x={600} y={300} rx={200} ry={130} p={pr(t, plans - 0.3, plans + 0.2, back)} from={[900, 640]}>
          <Txt x={600} y={320} s={70} c="#b9b2c4">
            . . .
          </Txt>
        </Bubble>
        <Card t={t} a={plans} b={want - 0.2} x={600} y={520} s={52} c={PLUM}>
          no plans
        </Card>
      </Iris>
      <Ask t={t} x={1500} y={300} s={1.2} p={popIn(t, who)} />
    </g>
  );
};

/* 5  The drawer in the museum. Moths collected before the smoke. Pale. Pale. Pale. And one, in the corner, is black. There had always been a few. */
const DR = {x: 960, y: 600, cols: 6, rows: 4, gap: 230};
const drawerPos = (i: number): [number, number] => [DR.x + ((i % DR.cols) - (DR.cols - 1) / 2) * DR.gap, DR.y + (Math.floor(i / DR.cols) - (DR.rows - 1) / 2) * 190];
const Drawer: React.FC<{t: number; x: number; y: number; s: number; darkAt: number; seed?: number; tags?: boolean}> = ({t, x, y, s, darkAt, seed = 0, tags}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-740} y={-430} width={1500} height={880} rx={30} fill="#3b2a52" opacity={0.25} transform="translate(16 22)" />
    <rect x={-740} y={-440} width={1480} height={880} rx={30} fill="url(#pWood)" stroke={NAVY} strokeWidth={8} />
    <rect x={-700} y={-400} width={1400} height={800} rx={14} fill="#f6efdf" stroke="#7a4a28" strokeWidth={6} />
    {[...Array(DR.cols * DR.rows)].map((_, i) => {
      const [px, py] = drawerPos(i);
      return (
        <g key={i}>
          <Moth t={t} x={px - DR.x} y={py - DR.y - 16} s={0.68} dark={i === darkAt ? 1 : 0} seed={i * 3 + seed} face={false} a={(rnd(i + seed) - 0.5) * 8} />
          <circle cx={px - DR.x} cy={py - DR.y - 20} r={5} fill="#d93b4a" stroke={NAVY} strokeWidth={2} />
          {tags && <rect x={px - DR.x - 40} y={py - DR.y + 52} width={80} height={24} rx={3} fill="#fffdf5" stroke="#b8a888" strokeWidth={2} />}
        </g>
      );
    })}
    <rect x={-700} y={-400} width={1400} height={800} rx={14} fill="url(#pGlass)" opacity={0.35} />
  </g>
);
const S5: React.FC<T> = ({t}) => {
  const a = L(5) - 0.32,
    opens = wd(5, 'opens'),
    drawer = wd(5, 'drawer'),
    mo = wd(5, 'Moths') - 0.3,
    p1 = wd(5, 'Pale'),
    p2 = wd(5, 'Pale', 2),
    p3 = wd(5, 'Pale', 3),
    one = wd(5, 'one'),
    corner = wd(5, 'corner'),
    blk = wd(5, 'black'),
    always = wd(5, 'always') - 0.4;
  const walk = pr(t, a, opens + 0.2, lin);
  const v = fly(t, [[a, 760, 600, 1.12], [opens, 840, 620, 1.25], [drawer, 900, 720, 1.45]]);
  const out = pr(t, opens, drawer + 0.5, back);
  const p = pr(t, mo - 0.3, mo + 0.3, ei);
  // the lens visits three pale moths, then the corner
  const T0: [number, number][] = [[mo, 5], [p1 - 0.15, 1], [p2 - 0.12, 8], [p3 - 0.05, 14], [one, 16], [corner - 0.2, 23]];
  const at = (i: number) => drawerPos(i);
  const lxk = kf(t, T0.map(([tt, i]) => [tt, at(i)[0]] as [number, number])),
    lyk = kf(t, T0.map(([tt, i]) => [tt, at(i)[1]] as [number, number]));
  const back5 = pr(t, always, always + 1.2, eio),
    dv: View = {cx: 960, cy: mix(560, 520, back5), z: mix(1.08, 1, back5)},
    ds = mix(1, 0.36, back5);
  const hl = (i: number) => (Math.hypot(lxk - at(i)[0], lyk - at(i)[1]) < 40 ? 1 : 0);
  return (
    <g>
      <MothPaint />
      {p < 1 && (
        <g>
          <Place id="museum" v={v} d={1}>
            {/* the drawer slides out of the middle cabinet */}
            <g transform={`translate(913 752) scale(${1.4 + out * 0.6}) translate(0 ${out * 6})`}>
              <rect x={-36} y={-13} width={72} height={26 + out * 26} rx={3} fill="url(#pWood)" stroke={NAVY} strokeWidth={2.5} />
              <rect x={-30} y={-9} width={60} height={out * 22} fill="#f6efdf" />
              {out > 0.3 && [...Array(5)].map((_, i) => <Moth key={i} t={t} x={-22 + i * 11} y={0 + out * 8} s={0.04} dark={i === 4 ? 1 : 0} face={false} />)}
              <rect x={-10} y={8 + out * 26} width={20} height={6} rx={3} fill="url(#pBrass)" stroke={NAVY} strokeWidth={1.5} />
            </g>
            {out > 0 && <Glow x={913} y={780} r={160} c="#fff3b0" o={out * 0.8} />}
            <Shade x={mix(-100, 560, walk)} y={1075} w={120} />
            <Iyer t={t} pose={t < opens + 0.2 ? 'enter' : 'magnify'} x={mix(-100, 560, walk)} y={1078 - (t < opens + 0.2 ? Math.abs(Math.sin(t * 5.2)) * 8 : 0)} gh={860} mood={t > drawer ? 'happy2' : 'calm'} lx={0.6} ly={-0.3} />
          </Place>
          <Table v={v} id="tb5" />
          <Shafts t={t} o={0.18} x={500} />
        </g>
      )}
      <Iris id="i5" x={proj(v, 913, 780)[0]} y={proj(v, 913, 780)[1]} p={p} c="#d9a06a">
        <Place id="museum" v={dv} d={0.3} />
        <rect width={1920} height={1080} fill="#fff6e0" opacity={0.3} />
        <Layer v={dv}>
          {back5 > 0 &&
            [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]].map(([cx, cy], k) => (
              <Drawer key={k} t={t} x={960 + cx * 560} y={560 + cy * 340} s={ds} darkAt={Math.floor(rnd(k + 3) * 24)} seed={k * 30 + 7} />
            ))}
          <Drawer t={t} x={960} y={560} s={ds} darkAt={23} tags />
          {back5 < 0.3 && (
            <g opacity={1 - back5 * 3}>
              {[1, 8, 14].map((i, k) => (
                <Txt key={i} x={at(i)[0]} y={at(i)[1] + 96} s={34} c="#2f7a6c" o={pr(t, [p1, p2, p3][k], [p1, p2, p3][k] + 0.2)}>
                  pale
                </Txt>
              ))}
              {t > blk - 0.1 && (
                <g transform={`translate(${at(23)[0] - 280} ${at(23)[1] + 10}) scale(${popIn(t, blk - 0.1)})`}>
                  <rect x={-70} y={-30} width={140} height={46} rx={8} fill={HONEY} stroke={NAVY} strokeWidth={3} />
                  <Txt x={0} y={4} s={32} c={NAVY}>1848</Txt>
                </g>
              )}
              {(() => {
                const i = [1, 8, 14, 23].find((q) => hl(q)),
                  big = i !== undefined;
                return (
                  <g transform={`translate(${lxk + 60} ${lyk + 50})`}>
                    <path d="M70 80L190 230" stroke="#6a3c1c" strokeWidth={30} strokeLinecap="round" />
                    <path d="M70 80L190 230" stroke="#9a6236" strokeWidth={18} strokeLinecap="round" />
                    <clipPath id="lens5">
                      <circle cx={-60} cy={-50} r={118} />
                    </clipPath>
                    <circle cx={-60} cy={-50} r={118} fill="#f6efdf" />
                    <g clipPath="url(#lens5)">
                      {big && <Moth t={t} x={-60} y={-66} s={1.45} dark={i === 23 ? 1 : 0} seed={i * 3} face={false} />}
                    </g>
                    <circle cx={-60} cy={-50} r={118} fill="url(#pGlass)" opacity={0.35} />
                    <circle cx={-60} cy={-50} r={124} fill="none" stroke="url(#pBrass)" strokeWidth={22} />
                    <circle cx={-60} cy={-50} r={135} fill="none" stroke={NAVY} strokeWidth={4} />
                    <circle cx={-60} cy={-50} r={113} fill="none" stroke={NAVY} strokeWidth={3} />
                  </g>
                );
              })()}
            </g>
          )}
        </Layer>
        <Card t={t} a={mo + 0.4} b={p1 - 0.2} x={960} y={110} s={52}>
          collected before the smoke
        </Card>
        <Card t={t} a={always + 0.6} x={960} y={110} s={58} c={PLUM}>
          always a few
        </Card>
      </Iris>
    </g>
  );
};

/* 6  That changes the whole case. Nobody has been painting moths black. Somebody has been removing the pale ones. */
const TRUNK: [number, number, number][] = [
  [1660, 250, 0], [1760, 340, 1], [1650, 430, 0], [1770, 510, 0], [1670, 600, 1], [1775, 690, 0], [1655, 780, 0], [1760, 860, 1], [1720, 170, 0],
];
const S6: React.FC<T> = ({t}) => {
  const a = L(6) - 0.32,
    chg = wd(6, 'changes'),
    nob = wd(6, 'Nobody') - 0.3,
    paint = wd(6, 'painting'),
    blk = wd(6, 'black'),
    some = wd(6, 'Somebody') - 0.35,
    rem = wd(6, 'removing'),
    ones = wd(6, 'ones');
  const v = knock(fly(t, [[a, 980, 470, 1.2], [chg, 960, 450, 1.32], [nob, 960, 560, 1.06], [some, 1000, 580, 1.1]]), t, blk, 14);
  const [fx, fy] = proj(v, ...iat('aha', 700, 1120, 1080, 77, 125));
  const p = pr(t, some, some + 0.5, ei);
  const tv = fly(t, [[some, 1600, 330, 1.45], [rem, 1560, 520, 1.38], [LE(6) + 0.6, 1520, 560, 1.32]]);
  const gone = (i: number) => (TRUNK[i][2] ? 0 : pr(t, rem - 0.25 + i * 0.12, rem + 0.1 + i * 0.12));
  return (
    <g>
      <MothPaint />
      {p < 1 && (
        <g>
          <Place id="museum" v={v} d={1}>
            <Rays x={1365} y={380} n={16} r={1500} c="#fff4c0" o={0.14 + 0.12 * pr(t, chg - 0.2, chg + 0.3)} a={t * 3} />
            <Glow x={1365} y={400} r={460} c="#fff6d0" o={0.8} />
            <Iyer t={t} pose="aha" x={700} y={1120} gh={1080} mood={t > chg ? 'happy2' : 'shock'} sq={t > chg && t < chg + 0.4 ? Math.sin(((t - chg) / 0.4) * Math.PI) : 0} lx={0.2} ly={-0.4} />
            {/* the paint brush from the first scene, lying on the table, found not guilty */}
            <g transform={`translate(1230 ${930 - (t > paint ? Math.abs(Math.sin((t - paint) * 9)) * 30 * cl(1 - (t - paint)) : 0)})`}>
              <Brush t={t} x={0} y={0} a={-8} s={1.1} />
            </g>
          </Place>
          <Sparks t={t} n={7} x={fx - 90} y={fy - 120} w={180} h={170} c="#fff6b0" r={20} />
          <Cross t={t} a={paint} b={some} x={proj(v, 1340, 925)[0]} y={proj(v, 1340, 925)[1]} s={70} />
          <Stamp t={t} a={blk} x={proj(v, 1340, 860)[0]} y={proj(v, 1340, 860)[1] - 170} s={0.9} r={-8}>
            NOT GUILTY
          </Stamp>
        </g>
      )}
      <Iris id="i6" x={960} y={540} p={p} c={PLUM}>
        <Place id="sootwood" v={tv} d={1}>
          {TRUNK.map(([x, y, d], i) => (
            <g key={i}>
              {!d && gone(i) > 0 && (
                <g opacity={gone(i)}>
                  <path d="M0 -30L-90 -40L-100 -16L-60 14L0 8L60 14L100 -16L90 -40Z" transform={`translate(${x} ${y}) scale(0.62)`} fill="none" stroke="#fff6d0" strokeWidth={4} strokeDasharray="8 8" />
                </g>
              )}
              <Moth t={t} x={x} y={y} s={0.62 * (1 + 0.35 * Math.sin(gone(i) * Math.PI))} dark={d} o={1 - gone(i)} seed={i + 70} feel={d && t > rem ? 'shock' : 'calm'} look={d ? sn(t, 1.2, i * 0.2) : 0} a={(rnd(i) - 0.5) * 30} glow={gone(i) > 0 && gone(i) < 1 ? 1 - gone(i) : 0} />
              {!d && <Sparks t={t} n={gone(i) > 0 && gone(i) < 1 ? 5 : 0} x={x - 60} y={y - 60} w={120} h={120} c="#fffbe0" r={14} seed={i} />}
            </g>
          ))}
        </Place>
        <Card t={t} a={rem} x={proj(tv, 1300, 330)[0]} y={proj(tv, 1300, 330)[1]} s={56} c={ROBIN}>
          removed
        </Card>
      </Iris>
    </g>
  );
};

/* 7  She waits by a sooty tree before sunrise. A pale moth lands on the black bark and shines like a lamp. A dark moth lands beside it, and disappears. Then breakfast arrives. */
const S7: React.FC<T> = ({t}) => {
  const a = L(7) - 0.32,
    sun = wd(7, 'sunrise'),
    pale = wd(7, 'pale') - 0.3,
    lands = wd(7, 'lands'),
    shines = wd(7, 'shines'),
    dark = wd(7, 'dark') - 0.2,
    lands2 = wd(7, 'lands', 2),
    dis = wd(7, 'disappears'),
    then = wd(7, 'then') - 0.2,
    brk = wd(7, 'breakfast'),
    arr = wd(7, 'arrives');
  const dawn = 1 - pr(t, a + 0.5, sun + 1.2, eio);
  const v = fly(t, [[a, 760, 600, 1.12], [sun, 900, 560, 1.22], [pale, 1100, 520, 1.38]]);
  const bin = pr(t, pale - 0.4, pale + 0.2, eio) * (1 - pr(t, then + 1.0, then + 1.5, eio));
  const bv = fly(t, [[pale, 820, 600, 1.15], [shines, 900, 560, 1.25], [dis, 960, 560, 1.3], [then + 1.2, 960, 560, 1.32]]);
  const P1: [number, number] = [860, 560],
    P2: [number, number] = [1080, 580];
  const shadow = pr(t, then + 0.1, then + 1.1, eio);
  const wv = fly(t, [[then + 1, 1000, 700, 1.3], [arr, 980, 660, 1.18], [LE(7) + 0.6, 960, 640, 1.14]]);
  const land = pr(t, brk - 0.2, arr + 0.15, eo),
    rx = mix(1900, 1080, land),
    ry = mix(380, 968, land) - Math.sin(land * Math.PI) * 120;
  const wide = t > then + 1.0;
  const woodV = wide ? wv : v;
  return (
    <g>
      <MothPaint />
      <Place id="sootwood" v={woodV} d={1}>
        <Glow x={900} y={mix(560, 300, 1 - dawn)} r={500} c="#ffe6a0" o={0.9} />
        {wide && <Robin t={t} x={rx} y={ry} s={1.1} flip peck={0} wing={land < 1 ? Math.abs(Math.sin(t * 14)) : 0} hop={0} feel={land >= 1 ? 'hungry' : 'calm'} look={-0.6} />}
        <Shade x={420} y={1052} w={170} />
        <Iyer t={t} pose="hide" x={420} y={1056} gh={760} />
      </Place>
      <rect width={1920} height={1080} fill="#c9bdf2" opacity={0.3 * dawn} />
      <Shafts t={t} o={0.25 * (1 - dawn)} x={500} c="#ffe6b0" />
      <Motes t={t} n={30} c="#fff0c8" o={0.5} r={3.6} />
      {bin > 0 && (
        <g>
          <defs>
            <mask id="bino" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
              <circle cx={mix(960, 720, bin)} cy={540} r={mix(60, 420, bin)} fill="#fff" />
              <circle cx={mix(960, 1200, bin)} cy={540} r={mix(60, 420, bin)} fill="#fff" />
            </mask>
          </defs>
          <rect width={1920} height={1080} fill="#f6f0ff" opacity={0.65 * bin} />
          <g mask="url(#bino)">
            <Place id="bark_dark" v={bv} d={1}>
              <Soot />
              <Sunny />
            </Place>
            <Layer v={bv}>
              <Flight t={t} a={pale} b={lands} from={[200, 200]} to={P1} s={1.25} seed={81} feel={t > shines ? 'proud' : 'calm'} glow={pr(t, shines - 0.2, shines + 0.2) * (1 - shadow * 0.8)} />
              {t > shines - 0.2 && <Glow x={P1[0]} y={P1[1]} r={360} c="#fff3c0" o={0.75 * pr(t, shines - 0.2, shines + 0.3) * (1 - shadow)} />}
              <Flight t={t} a={dark} b={lands2} from={[1800, 220]} to={P2} s={1.25} dark={1} seed={82} feel={t > dis ? 'sly' : 'calm'} hide={pr(t, dis - 0.3, dis + 0.4)} restA={8} />
              {shadow > 0 && shadow < 1 && (
                <g transform={`translate(${mix(1900, -300, shadow)} ${mix(300, 650, shadow)}) scale(2.4) rotate(-10)`} opacity={0.55}>
                  <path d="M-110 0Q-60 -60 0 -50Q30 -80 60 -60L100 -64L66 -40Q70 0 30 20Q-40 40 -110 0Z" fill="#160f1e" />
                  <path d="M-60 -30Q-120 -120 -10 -40Q60 -150 40 -40Z" fill="#160f1e" />
                </g>
              )}
            </Layer>
          </g>
          {[720, 1200].map((cx, i) => (
            <g key={i}>
              <circle cx={mix(960, cx, bin)} cy={540} r={mix(60, 420, bin)} fill="none" stroke="url(#pBrass)" strokeWidth={26} />
              <circle cx={mix(960, cx, bin)} cy={540} r={mix(60, 420, bin) + 14} fill="none" stroke={NAVY} strokeWidth={5} />
            </g>
          ))}
        </g>
      )}
      <Card t={t} a={shines + 0.1} b={dark} x={960} y={110} s={58} c={HONEY} bg={NAVY}>
        like a lamp
      </Card>
      <Card t={t} a={dis} b={then + 0.9} x={960} y={110} s={58}>
        gone?
      </Card>
    </g>
  );
};

/* 8  A bird. Not a villain. Just hungry, with excellent eyes. It eats the moths it can see. The ones it misses survive, and have children. And the children look like them. */
const BAR: [number, number, number][] = [
  [620, 380, 0], [900, 260, 1], [1250, 420, 0], [760, 700, 1], [1120, 690, 0], [1430, 640, 1],
];
const S8: React.FC<T> = ({t}) => {
  const a = L(8) - 0.32,
    notW = wd(8, 'Not') - 0.1,
    vil = wd(8, 'villain'),
    hun = wd(8, 'hungry'),
    exc = wd(8, 'excellent'),
    eats = wd(8, 'eats') - 0.3,
    see = wd(8, 'see'),
    ones = wd(8, 'ones') - 0.2,
    mis = wd(8, 'misses'),
    surv = wd(8, 'survive'),
    kids = wd(8, 'children'),
    look = wd(8, 'look');
  const v = fly(t, [[a, 1080, 860, 1.5], [vil, 1060, 840, 1.56], [exc, 1090, 800, 1.6], [eats, 1100, 800, 1.62]]);
  const p = pr(t, eats - 0.3, eats + 0.2, ei) * (1 - pr(t, ones - 0.2, ones + 0.3, eo));
  const bv = fly(t, [[eats, 960, 540, 1.1], [see, 1000, 540, 1.16], [ones, 1010, 540, 1.18]]);
  const pecks = [eats + 0.35, see - 0.1];
  const ate = (k: number) => pr(t, pecks[k] + 0.12, pecks[k] + 0.55);
  const pk = (k: number) => (t > pecks[k] - 0.3 && t < pecks[k] + 0.4 ? Math.sin(((t - pecks[k] + 0.3) / 0.7) * Math.PI) : 0);
  const target = (k: number): [number, number] => (k === 0 ? [BAR[0][0], BAR[0][1]] : [BAR[2][0], BAR[2][1]]);
  const cur = t < pecks[0] + 0.45 ? 0 : 1,
    [tx, ty] = target(cur),
    reach = pk(cur);
  // shot 3: the survivors' family, out on the path
  const fv = fly(t, [[ones, 1000, 860, 1.42], [kids, 1060, 840, 1.36], [look, 1100, 820, 1.3], [LE(8) + 0.6, 1120, 820, 1.32]]);
  const pram = pr(t, surv - 0.2, kids + 0.2, eo),
    out = (i: number) => pr(t, look - 0.3 + i * 0.12, look + 0.3 + i * 0.12, back);
  const props = t > notW && t < vil + 0.5;
  const wood = t < ones ? v : fv;
  return (
    <g>
      <MothPaint />
      <Place id="sootwood" v={wood} d={1}>
        {t < ones ? (
          <g>
            <Robin t={t} x={1080} y={968} s={1.1} flip feel={t > exc - 0.1 ? 'calm' : t > hun ? 'hungry' : 'calm'} glasses={pr(t, exc - 0.1, exc + 0.4, back)} look={-0.4} hop={t < notW ? Math.abs(Math.sin((t - a) * 6)) * 14 : 0} />
            {props && (
              <g transform={`translate(1036 ${830 - pr(t, vil + 0.1, vil + 0.5) * 80})`} opacity={1 - pr(t, vil + 0.2, vil + 0.5)}>
                <rect x={-24} y={-60} width={48} height={54} rx={4} fill="#2a2230" stroke={NAVY} strokeWidth={3} />
                <rect x={-36} y={-10} width={72} height={10} rx={4} fill="#2a2230" stroke={NAVY} strokeWidth={3} />
                <rect x={-24} y={-26} width={48} height={8} fill="#d93b4a" />
              </g>
            )}
            {props && <path d="M972 878q-18 -14 -32 0q14 5 32 0zM972 878q-8 12 -26 12" stroke={NAVY} strokeWidth={4} fill="#2a2230" opacity={1 - pr(t, vil + 0.2, vil + 0.5)} />}
            {t > hun && t < exc &&
              [0, 1, 2].map((i) => <path key={i} d={`M${1110 + i * 16} ${880 - i * 5}q8 -10 16 0`} stroke={NAVY} strokeWidth={3} fill="none" opacity={Math.abs(sn(t, 0.4, i * 0.2))} />)}
          </g>
        ) : (
          <g>
            <Robin t={t} x={760} y={960} s={0.8} feel="full" napkin look={0.4} peck={Math.max(0, sn(t, 1.4)) * 0.5} />
            <Flight t={t} a={ones} b={mis + 0.3} from={[1700, 500]} to={[1180, 760]} s={0.62} dark={1} seed={91} feel={t > surv ? 'joy' : 'calm'} restA={-6} />
            <Pram t={t} x={mix(1900, 1260, pram)} y={1010} s={0.9} babies={4} roll={pram * 6} />
            {[0, 1, 2, 3].map((i) => (
              <Moth key={i} t={t} x={mix(1230 + i * 30, 1300 + i * 120, out(i))} y={mix(900, 700 - (i % 2) * 70, out(i))} s={0.42 * cl(out(i) * 3)} dark={1} seed={92 + i} feel="joy" flap={out(i) < 1 && out(i) > 0 ? beat(t, i) : 0} a={sn(t, 1, i * 0.3) * 6} />
            ))}
          </g>
        )}
      </Place>
      <Shafts t={t} o={0.2} x={600} />
      <Card t={t} a={vil - 0.05} b={hun - 0.1} x={proj(v, 1080, 700)[0]} y={proj(v, 1080, 700)[1]} s={50} c={ROBIN}>
        not a villain
      </Card>
      <Card t={t} a={look + 0.2} x={960} y={130} s={56} c={PLUM}>
        just like them
      </Card>
      <Iris id="i8" x={proj(v, 1020, 830)[0]} y={proj(v, 1020, 830)[1]} p={p} c={HONEY}>
        <Place id="bark_dark" v={bv} d={1}>
          <Soot />
          <Sunny />
          {BAR.map(([x, y, d], i) => {
            const k = i === 0 ? 0 : i === 2 ? 1 : -1,
              g = k >= 0 ? ate(k) : 0;
            return (
              <g key={i}>
                <Moth t={t} x={x} y={y} s={0.95 * (1 + 0.3 * Math.sin(g * Math.PI))} dark={d} hide={d ? 0.75 : 0} seed={100 + i} feel={d ? (t > see ? 'sly' : 'calm') : 'calm'} o={1 - g} glow={g > 0 && g < 1 ? 1 - g : 0} a={(rnd(i * 3) - 0.5) * 30} />
                {!d && t > eats && g < 0.3 && <circle cx={x} cy={y} r={120 + sn(t, 0.5, i * 0.2) * 8} fill="none" stroke={HONEY} strokeWidth={8} strokeDasharray="30 18" />}
                {g > 0 && g < 1 && <Sparks t={t} n={6} x={x - 80} y={y - 80} w={160} h={160} c="#fffbe0" r={18} seed={i} />}
              </g>
            );
          })}
        </Place>
        <Layer v={bv}>
          <PeckHead t={t} x={mix(mix(2300, 1560, pr(t, eats, eats + 0.5, eo)), tx + 40, reach)} y={mix(ty - 260 + sn(t, 1.1) * 12, ty - 10, reach)} s={1.5} />
        </Layer>
      </Iris>
    </g>
  );
};

/* 9  Small differences, already there. Passed from parent to child. Some surviving more often. Repeat every year for seventy years, and the whole population has changed. */
const SHADES = [0, 0.1, 0.22, 0.55, 1];
const S9: React.FC<T> = ({t}) => {
  const a = L(9) - 0.32,
    dif = wd(9, 'differences') - 0.4,
    passed = wd(9, 'Passed') - 0.3,
    parent = wd(9, 'parent'),
    child = wd(9, 'child'),
    some = wd(9, 'some') - 0.3,
    surv = wd(9, 'surviving'),
    oth = wd(9, 'others'),
    rep = wd(9, 'Repeat') - 0.35,
    chg = wd(9, 'changed');
  const v = fly(t, [[a, 800, 800, 1.42], [dif + 1, 960, 820, 1.4], [passed, 980, 820, 1.38], [some, 1000, 800, 1.36]]);
  const p = pr(t, some - 0.2, some + 0.3, ei);
  const sv = fly(t, [[some, 900, 720, 1.38], [oth, 1000, 700, 1.32], [rep, 1040, 700, 1.3]]);
  const q = pr(t, rep - 0.2, rep + 0.4, ei);
  const yr = mix(1850, 1920, pr(t, rep + 0.5, chg, lin));
  const wv: View = {cx: 960, cy: 540, z: 1.04 + 0.03 * pr(t, rep, LE(9) + 0.6)};
  const ROW: [number, number, number][] = [...Array(10)].map((_, i) => [1630 + (i % 2) * 120, 220 + i * 70, i % 3 === 0 ? 1 : 0]);
  const eaten = (i: number) => (ROW[i][2] ? (i === 6 ? pr(t, oth - 0.4, oth) : 0) : [1, 4, 7].includes(i) ? pr(t, surv + i * 0.08, surv + 0.4 + i * 0.08) : 0);
  return (
    <g>
      <MothPaint />
      <Place id="museum" v={v} d={1}>
        {SHADES.map((d, i) => {
          const x = 560 + i * 200,
            pop = popIn(t, dif + i * 0.16);
          return (
            <g key={i}>
              <ellipse cx={x + 6} cy={930} rx={90} ry={12} fill="#3b2a52" opacity={0.2 * pop} />
              <Moth t={t} x={x} y={880 - (t > passed && (i === 0 || i === 4) ? 40 : 0)} s={0.78 * pop} dark={d} seed={110 + i} feel={i === 2 ? 'sly' : 'calm'} look={sn(t, 1.4, i * 0.2)} />
              {(i === 0 || i === 4) && t > parent - 0.2 && (
                <g>
                  <path d={`M${x} 905V985`} stroke={HONEY} strokeWidth={8} strokeLinecap="round" strokeDasharray="12 10" strokeDashoffset={-t * 50} opacity={popIn(t, parent - 0.2)} />
                  <Moth t={t} x={x} y={1020} s={0.42 * popIn(t, child - 0.3)} dark={d} seed={120 + i} feel="joy" />
                </g>
              )}
            </g>
          );
        })}
      </Place>
      <Card t={t} a={dif + 0.6} b={passed} x={960} y={200} s={58} c="#2f7a6c">
        already there
      </Card>
      <Card t={t} a={parent} b={some} x={960} y={200} s={58} c={PLUM}>
        parent to child
      </Card>
      <Iris id="i9" x={960} y={540} p={p} c={NAVY}>
        <Place id="sootwood" v={sv} d={1}>
          {ROW.map(([, , d], i) => {
            const x = 420 + (t - some) * 300 + (i - 5) * 150,
              y = 640 + (i % 3) * 70 + Math.sin(t * 2.2 + i) * 24;
            return <Moth key={i} t={t} x={x} y={y} s={0.75 * (1 + 0.3 * Math.sin(eaten(i) * Math.PI))} dark={d} o={1 - eaten(i)} seed={130 + i} glow={eaten(i) > 0 && eaten(i) < 1 ? 1 - eaten(i) : 0} flap={beat(t, i)} a={80 + sn(t, 0.9, i * 0.2) * 10} />;
          })}
          {t > surv - 0.4 && t < oth + 0.6 && (
            <g transform={`translate(${mix(2000, 400, pr(t, surv - 0.4, oth + 0.6, lin))} ${560 + sn(t, 0.7) * 30}) scale(1.6) rotate(-8)`} opacity={0.4}>
              <path d="M-110 0Q-60 -60 0 -50Q30 -80 60 -60L100 -64L66 -40Q70 0 30 20Q-40 40 -110 0Z" fill="#160f1e" />
              <path d="M-60 -30Q-120 -120 -10 -40Q60 -150 40 -40Z" fill="#160f1e" />
            </g>
          )}
        </Place>
        <Card t={t} a={surv} b={rep} x={960} y={150} s={52}>
          more often
        </Card>
      </Iris>
      {q > 0 && (
        <g opacity={q}>
          <Place id="palewood" v={wv} d={1} />
          <g opacity={soot(yr)}>
            <Place id="sootwood" v={wv} d={1} />
          </g>
          <MothWall t={t} x={960} y={500} w={660} yr={yr} show={pr(t, rep, rep + 0.8, lin)} />
          <Card t={t} a={rep + 0.6} x={1560} y={160} s={44} bg={HONEY}>
            a model
          </Card>
          <Card t={t} a={chg - 0.6} x={960} y={1010} s={56} c={PLUM}>
            population changed
          </Card>
        </g>
      )}
    </g>
  );
};

/* 10  This is natural selection. Darwin worked it out, and so did Wallace. Not one moth ever changed its colour. Only the population changed. */
const CROWD: [number, number][] = [
  [160, 190], [280, 270], [140, 330], [300, 390], [150, 680], [290, 700], [170, 800], [300, 860], [150, 920], [230, 120],
];
const S10: React.FC<T> = ({t}) => {
  const a = L(10) - 0.32,
    nat = wd(10, 'natural'),
    char = wd(10, 'Charles') - 0.3,
    dar = wd(10, 'Darwin'),
    wal = wd(10, 'Wallace'),
    notice = wd(10, 'notice') - 0.4,
    notW = wd(10, 'Not'),
    each = wd(10, 'Each'),
    born = wd(10, 'born'),
    only = wd(10, 'Only') - 0.2,
    pop = wd(10, 'population');
  const v = fly(t, [[a, 700, 520, 1.32], [nat, 860, 480, 1.2], [char, 960, 420, 1.12], [wal + 0.4, 1020, 430, 1.18]]);
  const meet = pr(t, char, wal + 0.2, eio);
  const p = pr(t, notice - 0.1, notice + 0.4, ei);
  const tv = fly(t, [[notice, 560, 520, 1.5], [each, 560, 530, 1.45], [only, 600, 540, 1.3], [LE(10) + 0.6, 620, 540, 1.26]]);
  // the crowd around one pale moth turns over, generation by generation
  const gen = (t - notW + 0.5) * 1.1;
  return (
    <g>
      <MothPaint />
      <Place id="town" v={v} d={1} />
      <Motes t={t} n={26} c="#fff4cc" o={0.6} r={3.5} />
      <Pop t={t} a={nat - 0.1} b={char + 0.2} x={960} y={300} s={120} c={HONEY}>
        natural selection
      </Pop>
      {t > char - 0.2 && (
        <g>
          <Letter x={mix(-260, 820, meet)} y={mix(520, 360, meet) - Math.sin(meet * Math.PI) * 80} a={mix(-20, -6, meet)} s={0.9} label="Darwin" />
          <Letter x={mix(2180, 1100, pr(t, dar, wal + 0.2, eio))} y={mix(520, 360, pr(t, dar, wal + 0.2, eio)) - Math.sin(pr(t, dar, wal + 0.2, eio) * Math.PI) * 80} a={mix(20, 6, pr(t, dar, wal + 0.2, eio))} s={0.9} label="Wallace" c={MOSSC} />
          {t > wal + 0.2 && <Glow x={960} y={360} r={260} c="#fff3b0" o={pr(t, wal + 0.2, wal + 0.5)} />}
          <Confetti t={t} a={wal + 0.2} x={960} y={360} n={40} v={900} life={1.6} />
        </g>
      )}
      <Iris id="i10" x={960} y={540} p={p} c={HONEY}>
        <Place id="sootwood" v={tv} d={1}>
          {CROWD.map(([x, y], i) => {
            const g = Math.floor(gen + rnd(i) * 0.9),
              f = gen + rnd(i) * 0.9 - g,
              d = rnd(i * 13 + g * 7) < cl(0.15 + g * 0.22) ? 1 : 0,
              fly2 = t > notW - 0.5 ? (f < 0.18 ? 1 - f / 0.18 : f > 0.86 ? (f - 0.86) / 0.14 : 0) : 0;
            return <Moth key={i + '-' + g} t={t} x={x + fly2 * 300 * (i % 2 ? 1 : 0.4)} y={y - fly2 * 200} s={0.5} dark={d} flap={fly2 > 0 ? beat(t, i) : 0} o={1 - fly2} seed={140 + i + g * 10} hide={d ? 0.35 : 0} a={(rnd(i + g) - 0.5) * 40} />;
          })}
          <circle cx={215} cy={520} r={110 + sn(t, 0.6) * 4} fill="none" stroke={HONEY} strokeWidth={8} />
          <Moth t={t} x={215} y={520} s={0.62} dark={0} seed={150} feel={t > born ? 'proud' : 'calm'} look={sn(t, 1.3)} />
        </Place>
        <Card t={t} a={notW + 0.6} b={only} x={proj(tv, 520, 640)[0]} y={proj(tv, 520, 640)[1]} s={46} bg={HONEY}>
          born pale, stays pale
        </Card>
        {t > notW && (
          <g transform={`translate(1640 140) scale(${popIn(t, notW)})`}>
            <rect x={-170} y={-44} width={340} height={88} rx={44} fill={HONEY} stroke={NAVY} strokeWidth={5} />
            <Txt x={0} y={14} s={40} c={NAVY}>{`generation ${Math.max(1, Math.floor(gen) + 1)}`}</Txt>
          </g>
        )}
        <Card t={t} a={pop} x={proj(tv, 560, 260)[0]} y={proj(tv, 560, 260)[1]} s={56} c={PLUM}>
          population
        </Card>
      </Iris>
    </g>
  );
};
const MOSSC = '#3f9c8a';

/* 11  Black was never simply better. In the clean countryside, where pale lichen still grew, the pale moths went on winning. The fittest is not the strongest: it is the best fit, here, for now. */
const Muscle: React.FC<{t: number; x: number; y: number; s: number; flex: number}> = ({t, x, y, s, flex}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((d) => (
      <g key={d} transform={`scale(${d} 1)`}>
        <path d={`M8 0Q40 ${-10 - flex * 20} 56 ${-40 - flex * 30}`} stroke={NAVY} strokeWidth={16} fill="none" strokeLinecap="round" />
        <path d={`M8 0Q40 ${-10 - flex * 20} 56 ${-40 - flex * 30}`} stroke="#4a4252" strokeWidth={10} fill="none" strokeLinecap="round" />
        <ellipse cx={34} cy={-14 - flex * 18} rx={14} ry={10 + flex * 4} fill="#5a5064" stroke={NAVY} strokeWidth={3} />
        <g transform={`translate(${56} ${-40 - flex * 30}) rotate(${sn(t, 0.8) * 8})`}>
          <rect x={-22} y={-5} width={44} height={10} fill="#9aa0aa" stroke={NAVY} strokeWidth={2.5} />
          <rect x={-30} y={-14} width={12} height={28} rx={3} fill="#3a3a48" stroke={NAVY} strokeWidth={2.5} />
          <rect x={18} y={-14} width={12} height={28} rx={3} fill="#3a3a48" stroke={NAVY} strokeWidth={2.5} />
        </g>
      </g>
    ))}
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const a = L(11) - 0.32,
    better = wd(11, 'better'),
    out = wd(11, 'Out') - 0.3,
    lich = wd(11, 'lichen'),
    pale = wd(11, 'pale', 2),
    win = wd(11, 'winning'),
    fit = wd(11, 'fittest') - 0.3,
    strong = wd(11, 'strongest'),
    best = wd(11, 'best'),
    fitW = wd(11, 'fit'),
    here = wd(11, 'here'),
    now = wd(11, 'now');
  const v: View = {cx: 960 + (t - a) * 8, cy: 540, z: 1.08};
  const split = mix(0, 1, pr(t, a + 0.2, a + 1, eo));
  const crown = pr(t, better - 0.1, better + 0.6, ei);
  const p = pr(t, out - 0.2, out + 0.4, ei);
  const lv = fly(t, [[out, 960, 540, 1.12], [pale, 960, 540, 1.18], [fit, 960, 540, 1.2]]);
  const peck = pr(t, pale - 0.2, pale + 0.3) * (1 - pr(t, pale + 0.3, pale + 0.8)),
    gone = pr(t, pale + 0.15, pale + 0.5);
  const q = pr(t, fit - 0.2, fit + 0.3, ei);
  const fv = fly(t, [[fit, 900, 540, 1.2], [best, 960, 540, 1.25], [here, 1000, 520, 1.2], [LE(11) + 0.6, 1020, 520, 1.22]]);
  const eat = pr(t, strong + 0.1, strong + 0.5);
  const slide = pr(t, best - 0.3, fitW + 0.1, eio);
  const half = (left: boolean) => {
    const P1: [number, number] = left ? [520, 520] : [1400, 520],
      P2: [number, number] = left ? [720, 700] : [1600, 700],
      eatDark = left,
      gp = gone;
    return (
      <g>
        <Moth t={t} x={P1[0]} y={P1[1]} s={0.95 * (1 + (eatDark ? 0 : 0.3 * Math.sin(gp * Math.PI)))} dark={0} hide={left ? 0.6 : 0} o={eatDark ? 1 : 1 - gp} seed={160} feel={left && t > win ? 'proud' : 'calm'} glow={!eatDark && gp > 0 && gp < 1 ? 1 - gp : 0} />
        <Moth t={t} x={P2[0]} y={P2[1]} s={0.95 * (1 + (eatDark ? 0.3 * Math.sin(gp * Math.PI) : 0))} dark={1} hide={left ? 0 : 0.6} o={eatDark ? 1 - gp : 1} seed={161} feel={!left && t > win ? 'proud' : 'calm'} glow={eatDark && gp > 0 && gp < 1 ? 1 - gp : 0} />
        {t > win && (
          <g transform={`translate(${(left ? P1[0] : P2[0]) + 70} ${(left ? P1[1] : P2[1]) - 90}) scale(${popIn(t, win)})`}>
            <path d="M-14 -40L0 -10L14 -40" stroke={ROBIN} strokeWidth={10} fill="none" />
            <circle r={26} fill="url(#pBrass)" stroke={NAVY} strokeWidth={4} />
            <Txt x={0} y={10} s={28} c={NAVY}>1</Txt>
          </g>
        )}
      </g>
    );
  };
  return (
    <g>
      <MothPaint />
      <Place id="palewood" v={v} d={1} />
      <clipPath id="sp11">
        <path d={`M${mix(1920, 1060, split)} -10H1930V1090H${mix(1920, 860, split)}Z`} />
      </clipPath>
      <g clipPath="url(#sp11)">
        <Place id="sootwood" v={v} d={1} />
      </g>
      <path d={`M${mix(1920, 1060, split)} -10L${mix(1920, 860, split)} 1090`} stroke="#fffaf0" strokeWidth={14} />
      <Card t={t} a={a + 0.6} b={out} x={480} y={160} s={52} c="#2f7a6c">
        clean
      </Card>
      <Card t={t} a={a + 0.8} b={out} x={1460} y={160} s={52} c={NAVY}>
        sooty
      </Card>
      {t < out + 0.2 && (
        <g transform={`translate(960 600)`}>
          <Moth t={t} x={0} y={0} s={1.2} dark={1} feel={t > better ? 'shock' : 'proud'} seed={170} />
          <g transform={`translate(${crown * 220} ${-80 + crown * 500}) rotate(${crown * 200})`}>
            <path d="M-50 0L-56 -50L-28 -26L0 -60L28 -26L56 -50L50 0Z" fill="url(#pBrass)" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
          </g>
        </g>
      )}
      <Iris id="i11" x={960} y={560} p={p} c="#fffaf0">
        <Place id="bark_light" v={lv} d={1} />
        <clipPath id="sp11b">
          <path d="M1060 -10H1930V1090H860Z" />
        </clipPath>
        <g clipPath="url(#sp11b)">
          <Place id="bark_dark" v={lv} d={1}>
            <Soot />
            <Sunny />
          </Place>
        </g>
        <path d="M1060 -10L860 1090" stroke="#fffaf0" strokeWidth={14} />
        {[[330, 300], [700, 380], [250, 820], [600, 930], [420, 560]].map(([x, y], i) => (
          <Lichen key={i} x={x} y={y} r={46} g={pr(t, lich - 0.3 + i * 0.15, lich + 0.3 + i * 0.15, back)} seed={i} />
        ))}
        <Layer v={lv}>
          {half(true)}
          {half(false)}
          {peck > 0 && (
            <g>
              <PeckHead t={t} x={mix(-500, 680, peck)} y={mix(400, 690, peck)} s={1.1} flip />
              <PeckHead t={t} x={mix(2400, 1440, peck)} y={mix(200, 510, peck)} s={1.1} />
            </g>
          )}
        </Layer>
      </Iris>
      {q > 0 && (
        <Iris id="i11c" x={960} y={540} p={q} c={HONEY}>
          <Place id="bark_light" v={fv} d={1}>
            {/* a moth-shaped hollow in the bark, and the pale moth that fits it */}
            <g transform="translate(1150 560) scale(1.3)" opacity={1 - pr(t, fitW, fitW + 0.4)}>
              <path d="M4 -22C36 -40 76 -38 101 -18C97 -6 82 8 60 13C40 17 18 15 4 6Z M-4 -22C-36 -40 -76 -38 -101 -18C-97 -6 -82 8 -60 13C-40 17 -18 15 -4 6Z" fill="none" stroke={HONEY} strokeWidth={5} strokeDasharray="10 8" />
            </g>
            <Moth t={t} x={mix(1500, 1150, slide)} y={mix(860, 560, slide)} s={1.3} dark={0} hide={pr(t, fitW, fitW + 0.4) * 0.7} seed={171} feel={t > fitW ? 'proud' : 'calm'} flap={slide > 0 && slide < 1 ? beat(t, 4) : 0} />
            {t > fitW && t < fitW + 0.8 && <Sparks t={t} n={8} x={1000} y={420} w={300} h={260} c="#fffbe0" r={20} />}
            <g opacity={1 - eat}>
              <Moth t={t} x={640} y={560} s={1.2 * (1 + 0.3 * Math.sin(eat * Math.PI))} dark={1} seed={172} feel={t > strong ? 'shock' : 'proud'} glow={eat > 0 ? 1 - eat : 0} />
              <Muscle t={t} x={640} y={576} s={1.2} flex={Math.abs(sn(t, 0.9))} />
            </g>
          </Place>
          <Card t={t} a={fit + 0.5} b={strong + 0.4} x={proj(fv, 640, 330)[0]} y={proj(fv, 640, 330)[1]} s={50}>
            strongest?
          </Card>
          <Cross t={t} a={strong + 0.1} b={strong + 0.4} x={proj(fv, 640, 330)[0] + 190} y={proj(fv, 640, 330)[1]} s={44} />
          <Card t={t} a={fitW} x={proj(fv, 1150, 360)[0]} y={proj(fv, 1150, 360)[1]} s={60} c="#2f7a6c">
            best fit
          </Card>
          {t > here - 0.1 && (
            <g transform={`translate(${proj(fv, 760, 820)[0]} ${proj(fv, 760, 820)[1] - (1 - popIn(t, here - 0.1)) * 200})`}>
              <path d="M0 0C-50 -60 -50 -110 0 -110C50 -110 50 -60 0 0Z" fill={ROBIN} stroke={NAVY} strokeWidth={5} />
              <circle cx={0} cy={-74} r={16} fill="#fff" stroke={NAVY} strokeWidth={3} />
              <Txt x={0} y={50} s={40} c={NAVY}>here</Txt>
            </g>
          )}
          {t > now - 0.1 && (
            <g transform={`translate(${proj(fv, 1500, 820)[0]} ${proj(fv, 1500, 820)[1] - 50}) scale(${popIn(t, now - 0.1)})`}>
              <circle r={58} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
              <path d={`M0 0V-40M0 0L${Math.sin(t * 2) * 30} ${-Math.cos(t * 2) * 30}`} stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
              <Txt x={0} y={100} s={40} c={NAVY}>now</Txt>
            </g>
          )}
        </Iris>
      )}
    </g>
  );
};

/* 12  One last test. Britain cleaned up its air. The lichen came back, and the trees grew pale again. And year by year, as you would now predict, so did the moths. */
const CHIMNEYS: [number, number][] = [[270, 183], [27, 354], [637, 297], [1470, 270], [1672, 360]];
const S12: React.FC<T> = ({t}) => {
  const a = L(12) - 0.32,
    test = wd(12, 'test'),
    brit = wd(12, 'Britain'),
    clean = wd(12, 'cleaned'),
    air = wd(12, 'air'),
    lich = wd(12, 'lichen') - 0.3,
    trees = wd(12, 'trees'),
    pale = wd(12, 'pale'),
    year = wd(12, 'year') - 0.4,
    pred = wd(12, 'predict'),
    so = wd(12, 'so');
  const v = fly(t, [[a, 760, 420, 1.3], [brit, 820, 400, 1.24], [air, 900, 460, 1.12], [lich, 960, 500, 1.08]]);
  const stop = 1 - pr(t, clean - 0.1, air + 0.3);
  const wash = pr(t, air - 0.2, air + 0.2) * (1 - pr(t, lich - 0.4, lich));
  const p = pr(t, lich - 0.3, lich + 0.3, ei);
  const lv = fly(t, [[lich, 1520, 560, 1.35], [trees, 1480, 520, 1.25], [year, 1400, 540, 1.15]]);
  const grow = pr(t, trees - 0.3, pale + 0.4, eio);
  const q = pr(t, year - 0.2, year + 0.4, ei);
  const yr = mix(1958, 2005, pr(t, year + 0.3, so + 0.5, lin));
  const wv: View = {cx: 960 + (t - year) * 6, cy: 540, z: 1.06};
  const LI: [number, number, number][] = [[1640, 260, 42], [1760, 380, 50], [1650, 500, 38], [1780, 620, 46], [1620, 720, 52], [1740, 840, 40], [1700, 140, 36], [1200, 420, 30], [1180, 620, 34], [380, 480, 40], [250, 700, 46], [420, 820, 36]];
  return (
    <g>
      <MothPaint />
      <Place id="town" v={v} d={1}>
        {CHIMNEYS.map(([x, y], i) => (
          <g key={i}>
            <Smoke t={t} x={x} y={y} on={stop} s={1.3} seed={i} dark={0.75} />
            {t > clean + i * 0.1 && (
              <g transform={`translate(${x} ${y - 4 + (1 - popIn(t, clean + i * 0.1)) * -80})`}>
                <path d="M-14 0L-10 -20H10L14 0Z" fill="#c98a52" stroke={NAVY} strokeWidth={3} strokeLinejoin="round" />
                <ellipse cx={0} cy={-20} rx={10} ry={3.5} fill="#e0a86e" stroke={NAVY} strokeWidth={2} />
              </g>
            )}
            <Poof t={t} a={clean + i * 0.1} x={x} y={y - 20} r={50} n={7} c="#ffffff" />
          </g>
        ))}
      </Place>
      {wash > 0 && <Rain t={t} n={110} o={0.55 * wash} />}
      <rect width={1920} height={1080} fill="#bfe6f5" opacity={0.25 * wash} />
      <Rays x={300} y={-60} n={12} r={1800} c="#fff4c8" o={0.18 * pr(t, air + 0.1, air + 0.6)} a={20 + sn(t, 6) * 3} />
      <Card t={t} a={test - 0.2} b={clean} x={960} y={150} s={60} c={PLUM}>
        the last test
      </Card>
      <Card t={t} a={air} b={lich} x={960} y={150} s={60} c="#2f7a6c">
        clean air
      </Card>
      <Iris id="i12" x={960} y={540} p={p} c="#cfe9dc">
        <Place id="sootwood" v={lv} d={1} />
        <g opacity={grow}>
          <Place id="palewood" v={lv} d={1} />
        </g>
        <Place id="palewood" v={lv} d={1} op={0}>
          {LI.map(([x, y, r], i) => (
            <g key={i} opacity={1 - grow * 0.7}><Lichen x={x} y={y} r={r * 0.75} g={pr(t, lich + i * 0.12, lich + 0.6 + i * 0.12, back)} seed={i + 3} /></g>
          ))}
        </Place>
        <Shafts t={t} o={0.25 * grow} x={300} />
        <Motes t={t} n={30} c="#ffffff" o={0.6} r={3.5} />
        <Card t={t} a={lich + 0.5} b={year} x={proj(lv, 1300, 240)[0]} y={proj(lv, 1300, 240)[1]} s={56} c="#2f7a6c">
          lichen
        </Card>
      </Iris>
      {q > 0 && (
        <Iris id="i12b" x={960} y={540} p={q} c={HONEY}>
          <Place id="palewood" v={wv} d={1} />
          <g opacity={soot(yr) * 0.8}>
            <Place id="sootwood" v={wv} d={1} />
          </g>
          <MothWall t={t} x={1100} y={500} w={620} yr={yr} />
          <Card t={t} a={year + 0.5} x={1660} y={150} s={44} bg={HONEY}>
            a model
          </Card>
          <Shade x={430} y={1050} w={150} />
          <Iyer t={t} pose="aha" x={430} y={1054} gh={820} mood={t > pred ? 'happy2' : 'smug'} lx={0.8} ly={-0.3} sq={t > pred && t < pred + 0.4 ? Math.sin(((t - pred) / 0.4) * Math.PI) : 0} />
        </Iris>
      )}
    </g>
  );
};

/* 13  Still going on. The same poison on every field: the few insects that survive it have all the children. Use antibiotics carelessly, and so will the bacteria. */
const BUGS: [number, number, boolean][] = [...Array(16)].map((_, i) => [120 + i * 115 + (rnd(i) - 0.5) * 40, 640 + (i % 3) * 55 + rnd(i * 3) * 20, i === 3 || i === 9 || i === 13]);
const S13: React.FC<T> = ({t}) => {
  const a = L(13) - 0.32,
    use = wd(13, 'Use') - 0.2,
    field = wd(13, 'field'),
    few = wd(13, 'few'),
    surv = wd(13, 'survive'),
    all = wd(13, 'all'),
    kids = wd(13, 'children'),
    use2 = wd(13, 'Use', 2) - 0.35,
    anti = wd(13, 'antibiotics'),
    care = wd(13, 'carelessly'),
    so = wd(13, 'so'),
    bac = wd(13, 'bacteria');
  const v = fly(t, [[a, 700, 640, 1.3], [use, 760, 660, 1.25], [field, 960, 640, 1.12], [few, 1060, 640, 1.22], [all, 960, 560, 1.06], [use2, 960, 560, 1.08]]);
  const sx = mix(-500, 2400, pr(t, use, few + 0.2, lin));
  const asleep = (x: number) => (sx > x + 100 ? pr(t, 0, 1) * cl((sx - x - 100) / 200) : 0);
  const next = pr(t, all - 0.5, all + 0.3, eio);
  const p = pr(t, use2 - 0.2, use2 + 0.35, ei);
  const dv = fly(t, [[use2, 960, 540, 1.15], [anti, 960, 520, 1.25], [so, 960, 540, 1.12], [LE(13) + 0.6, 960, 540, 1.1]]);
  const drop = pr(t, anti - 0.2, anti + 0.4, ei);
  const GERMS: [number, number, number][] = [...Array(26)].map((_, i) => [(rnd(i * 3.3) - 0.5) * 560, (rnd(i * 5.7) - 0.5) * 560, rnd(i) * 180]);
  return (
    <g>
      <MothPaint />
      <Place id="field" v={v} d={1}>
        {BUGS.map(([x, y, tough], i) => {
          const s = tough ? 0 : asleep(x);
          return <Bug key={i} t={t} x={x} y={y + s * 20} s={1.5 * (1 - next * (tough ? 0 : 1))} sleep={s} tough={tough} seed={i} shrug={tough && t > few ? Math.abs(sn(t, 0.8, i * 0.1)) : 0} />;
        })}
        {[...Array(18)].map((_, i) => (
          <Bug key={'n' + i} t={t} x={150 + i * 95 + rnd(i * 9) * 30} y={600 + (i % 4) * 50} s={1.25 * popIn(t, all - 0.2 + i * 0.07)} tough seed={i + 40} shrug={t > kids ? Math.abs(sn(t, 0.9, i * 0.1)) * 0.6 : 0} />
        ))}
        {t > use - 0.1 && sx < 2300 && <Sprayer t={t} x={sx} y={930} s={1} mist={1} />}
      </Place>
      <Motes t={t} n={24} c="#fff6cc" o={0.6} r={3.5} />
      <Card t={t} a={field} b={few} x={960} y={150} s={58} c={ROBIN}>
        the same poison
      </Card>
      <Card t={t} a={surv} b={all - 0.3} x={960} y={150} s={58} c="#2f7a6c">
        a few survive
      </Card>
      <Card t={t} a={all} b={use2} x={960} y={150} s={58} c={PLUM}>
        next year
      </Card>
      <Iris id="i13" x={960} y={540} p={p} c="#a9db6a">
        <Place id="museum" v={dv} d={0.4} />
        <rect width={1920} height={1080} fill="#fff8e6" opacity={0.3} />
        <Layer v={dv}>
          <Dish x={960} y={560} r={330} id="dish13">
            {GERMS.map(([x, y, an], i) => {
              const tough = i === 4 || i === 17 || i === 22,
                pop = tough ? 0 : pr(t, anti + 0.4 + Math.hypot(x, y) / 600, anti + 0.7 + Math.hypot(x, y) / 600);
              return <Germ key={i} t={t} x={x} y={y} a={an} s={1.1} pop={pop} shield={tough} seed={i} />;
            })}
            {[...Array(30)].map((_, i) => {
              const k = [4, 17, 22][i % 3],
                [gx, gy] = GERMS[k],
                g = popIn(t, so - 0.3 + i * 0.05),
                ang = rnd(i * 7) * Math.PI * 2,
                d = 60 + rnd(i * 3) * 220;
              return g > 0 ? <Germ key={'c' + i} t={t} x={gx * 0.5 + Math.cos(ang) * d * g} y={gy * 0.5 + Math.sin(ang) * d * g} a={rnd(i) * 180} s={1.05 * g} shield seed={i + 50} /> : null;
            })}
            {drop > 0 && drop < 1 && <circle cx={0} cy={0} r={drop * 340} fill="none" stroke="#7cc4ea" strokeWidth={10 * (1 - drop)} />}
          </Dish>
          {t < anti + 0.4 && (
            <g transform={`translate(960 ${mix(-60, 560, pr(t, anti - 0.5, anti, ei))})`}>
              <path d="M0 -40Q26 0 26 16A26 26 0 0 1 -26 16Q-26 0 0 -40Z" fill="#7cc4ea" stroke={NAVY} strokeWidth={4} />
            </g>
          )}
          <g transform={`translate(${1440} ${-60 + pr(t, use2, anti - 0.5, eo) * 260})`}>
            <rect x={-26} y={-40} width={52} height={150} rx={10} fill="#eef9fb" stroke={NAVY} strokeWidth={4} />
            <rect x={-26} y={40} width={52} height={70} rx={8} fill="#7cc4ea" opacity={0.8} />
            <rect x={-34} y={-70} width={68} height={36} rx={8} fill={ROBIN} stroke={NAVY} strokeWidth={4} />
          </g>
        </Layer>
        <Card t={t} a={anti} b={so} x={960} y={120} s={54} c="#2a7ab0">
          antibiotic
        </Card>
        <Card t={t} a={bac} x={960} y={120} s={54} c="#2f7a6c">
          the survivors win
        </Card>
      </Iris>
    </g>
  );
};

/* 14  Case closed. Inspector Iyer takes out her notebook and writes one line. Nobody painted the moths. The birds were only choosing breakfast. */
const S14: React.FC<T> = ({t}) => {
  const a = L(14) - 0.32,
    closed = wd(14, 'closed'),
    note = wd(14, 'notebook') - 0.3,
    writes = wd(14, 'writes'),
    nob = wd(14, 'Nobody'),
    moths = wd(14, 'moths'),
    birds = wd(14, 'birds'),
    brk = wd(14, 'breakfast'),
    end = LE(14);
  const v = fly(t, [[a, 1000, 600, 1.25], [closed, 960, 600, 1.2], [note, 960, 620, 1.3]]);
  const p = pr(t, note - 0.2, note + 0.3, ei) * (1 - pr(t, brk + 0.5, brk + 1.1, eo));
  const nv = fly(t, [[note, 960, 540, 1.2], [brk, 1000, 540, 1.3]]);
  const w1 = pr(t, writes, moths + 0.3, lin),
    w2 = pr(t, birds - 0.2, brk + 0.6, lin);
  const wide = t > brk + 0.5;
  const fv = fly(t, [[brk + 0.5, 980, 600, 1.2], [end + 1, 960, 560, 1.1], [end + 8, 940, 540, 1.06]]);
  const wood = wide ? fv : v;
  const land = pr(t, end - 0.4, end + 1.4, eio);
  const pen = w2 > 0 && w2 < 1 ? w2 : w1 > 0 && w1 < 1 ? w1 : -1;
  return (
    <g>
      <MothPaint />
      <Place id="cleanwood" v={wood} d={1}>
        <Shade x={wide ? 640 : 900} y={1046} w={150} />
        <Iyer t={t} pose="close" x={wide ? 640 : 900} y={1050} gh={830} mood={wide ? 'happy2' : t > closed ? 'smug' : 'calm'} lx={wide ? 0.6 : 0} ly={wide ? 0 : 0.5} />
        <Robin t={t} x={wide ? 980 : 1320} y={1000} s={0.95} flip={!wide} feel={wide && land >= 1 ? 'shrug' : 'calm'} look={wide ? (t < end + 2.4 ? -1 : t < end + 3.6 ? -0.4 : 1) : -0.6} peck={wide && land >= 1 ? Math.max(0, sn(t, 1.6)) * 0.6 : 0} />
        {/* a pale moth lands on the birch and is gone */}
        {wide && (() => {
          const sh = iat('close', 640, 1050, 830, 118, 360);
          return t < end + 2.4 ? (
            <Flight t={t} a={end - 0.6} b={end + 0.8} from={[1700, 260]} to={sh} s={0.8} seed={180} glow={0.6} restA={-10} />
          ) : (
            <Flight t={t} a={end + 2.4} b={end + 3.6} from={sh} to={[200, 520]} s={0.8} seed={180} hide={pr(t, end + 3.6, end + 4.2)} restA={-10} arc={-200} />
          );
        })()}
        <Flock t={t} n={5} y0={120} y1={480} s={0.4} seed={60} v={50} dark={() => 0} />
      </Place>
      <Shafts t={t} o={0.22} x={500} c="#fff8d0" />
      <Motes t={t} n={34} c="#ffffff" o={0.6} r={3.6} />
      <Stamp t={t} a={closed} b={note + 0.6} x={1360} y={300} s={1.2} r={-10}>
        CASE CLOSED
      </Stamp>
      <Iris id="i14" x={960} y={560} p={p} c={PLUM}>
        <Place id="cleanwood" v={nv} d={0.35} />
        <rect width={1920} height={1080} fill="#fffaf0" opacity={0.25} />
        <g transform="translate(960 560) scale(1.25)">
          <Notebook t={t} x={0} y={0} rows={[['Nobody painted', w1 * 2], ['the moths.', w1 * 2 - 1], ['The birds were only', w2 * 2], ['choosing breakfast.', w2 * 2 - 1]]} />
          <g opacity={0.85}>
            <Moth t={t} x={-300} y={-110} s={0.55} face={false} />
            <Moth t={t} x={-120} y={-110} s={0.55} dark={1} face={false} />
            <Robin t={t} x={-200} y={190} s={0.5} feel="happy" />
            <path d="M-300 -40Q-260 40 -230 60M-120 -40Q-150 40 -170 60" stroke={ROBIN} strokeWidth={4} fill="none" strokeDasharray="8 8" />
          </g>
          {pen >= 0 &&
            (() => {
              const rows = w2 > 0 && w2 < 1 ? [2, 3] : [0, 1],
                k = pen < 0.5 ? 0 : 1,
                txt = ['Nobody painted', 'the moths.', 'The birds were only', 'choosing breakfast.'][rows[k]],
                n = txt.length * cl(pen * 2 - k);
              return <Pencil x={30 + n * 21} y={-150 + rows[k] * 112 + Math.sin(t * 30) * 3} a={-40} s={1} />;
            })()}
        </g>
      </Iris>
      {wide && (
        <g transform={`translate(${mix(1900, 1010, pr(t, end + 0.3, end + 1.2, eo))} 0) rotate(${sn(t, 6) * 0.4} 420 460)`}>
          <rect x={0} y={180} width={840} height={560} rx={28} fill="#3b2a52" opacity={0.2} transform="translate(12 16)" />
          <rect x={0} y={180} width={840} height={560} rx={28} fill="url(#pPaper)" stroke={NAVY} strokeWidth={6} />
          <rect x={0} y={180} width={840} height={96} rx={28} fill={PLUM} />
          <rect x={0} y={240} width={840} height={36} fill={PLUM} />
          <Txt x={420} y={248} s={52} c="#fff">REMEMBER</Txt>
          {['Differences were already there.', 'Colour is passed on, in the genes.', 'Birds ate the moths they could see.', 'No moth changed: the population did.'].map((r, i) => {
            const q = pr(t, end + 1.2 + i * 0.5, end + 1.6 + i * 0.5, eo);
            return (
              <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
                <circle cx={54} cy={350 + i * 104} r={24} fill={HONEY} stroke={NAVY} strokeWidth={3} />
                <Txt x={54} y={362 + i * 104} s={30} c={NAVY}>{String(i + 1)}</Txt>
                <Txt x={94} y={362 + i * 104} s={32} c={NAVY} anchor="start">{r}</Txt>
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#e2a634', 960, 600]},
  {C: S2, from: ['#7cc4ea', 1200, 500]},
  {C: S3, from: [PLUM, 960, 540]},
  {C: S4, from: ['#fff3b0', 1100, 700]},
  {C: S5, from: ['#d9a06a', 960, 600]},
  {C: S6, k: 'zoom'},
  {C: S7, from: ['#b4a6e8', 960, 540]},
  {C: S8, k: 'dis'},
  {C: S9, from: [HONEY, 960, 540]},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#fffaf0', 960, 540]},
  {C: S12, from: ['#bfe6f5', 960, 300]},
  {C: S13, from: ['#cfe9dc', 960, 540]},
  {C: S14, from: [PLUM, 960, 540]},
];
