// "How Many Folds to Reach the Moon?"  One scene per line of script.txt.
import React from 'react';
import timing from '@film/data/timing.json';
import {Bg, fontFamily, Glow, L, LE, Layer, Motes, Pic, Place, Poof, Pop, Txt, cl, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Awning, Bits, Puffs, Boy, Bubble, CORAL, CREAM, Card, Counter, Earth, Far, INK, Kid, LILAC, MINT, Moon, NAVY, Note, Paint, Pin, Plane, Rush, SUN, Scale, Shadow, Stack, at, back, ei, eio, eo, popIn, say, type Pose} from './cast';

type T = {t: number};
const lin = (x: number) => x;
const lines = timing.lines as {text: string}[];
/** where to put a person's feet so that a pixel (px, py) of their picture lands on screen at (sx, sy) */
const DIM: Record<Pose, [number, number]> = {fold: [815, 1732], show: [686, 1778], lookup: [638, 1782], reach: [676, 2008], ride: [1019, 1410], wave: [754, 1786], shrug: [906, 1771]};
const feet = (id: Pose, gh: number, px: number, py: number, sx: number, sy: number): [number, number] => {
  const k = gh / 1778;
  return [sx - (px - DIM[id][0] / 2) * k, sy + (DIM[id][1] - py) * k];
};
/** the fold count at time t, from a list of [time, folds]: it rolls quickly to each new number */
const folds = (t: number, k: [number, number][]) => kf(t, k, eo);
/** the counter for a stack that jumps at the moments st, starting from k0 folds */
const jumps = (t: number, st: number[], k0: number) => folds(t, [[-1, k0], ...st.flatMap((s, i) => [[s - 0.14, k0 + i], [s, k0 + i + 1]] as [number, number][])]);

/* ---------- the flat: a living room high up, in the morning ---------- */
const TABLE = 'M495 938H2100V1200H200L322 1080ZM890 940V892Q1058 872 1226 892V940ZM1585 940V924Q1700 900 1850 924V940ZM1815 940V780H2100V940Z';
const MOON0: [number, number, number] = [1035, 207, 33];
const Flat: React.FC<{t: number; v: View; children?: any; front?: any; moon?: any}> = ({t, v, children, front, moon}) => (
  <g>
    <Place id="flat" v={v} d={1}>
      {moon}
      {/* the sheer curtains breathe */}
      <g opacity={0.22}>
        {[300, 1400].map((x, i) => (
          <path key={i} d={`M${x} 40Q${x + 40 + sn(t, 4.4, i * 0.3) * 30} 500 ${x + sn(t, 3.7, i) * 24} 900H${x + 180}Q${x + 220 + sn(t, 4, i) * 20} 500 ${x + 180} 40Z`} fill="#fffaf0" />
        ))}
      </g>
      {/* sun shafts through the big window */}
      <g style={{mixBlendMode: 'screen'}} opacity={0.32 + 0.05 * sn(t, 5)}>
        <polygon points="620,60 820,60 1240,1100 760,1100" fill="#fff3c4" />
        <polygon points="900,60 1000,60 1500,1100 1260,1100" fill="#fff3c4" opacity={0.6} />
      </g>
      {children}
      <clipPath id="table">
        <path d={TABLE} />
      </clipPath>
      <g clipPath="url(#table)">
        <Pic id="flat" x={-96} y={-54} w={2112} />
      </g>
      {front}
    </Place>
    <Motes t={t} n={34} c="#fff1c4" o={0.55} r={3.2} />
  </g>
);
/** a sheet held between two points (the boy's hands), hanging and swaying; or lying on the table (lie = 1) */
const Sheet: React.FC<{t: number; a: [number, number]; b: [number, number]; lie?: number; lx?: number; ly?: number; w?: number; label?: string; lo?: number}> = ({t, a, b, lie = 0, lx = 760, ly = 968, w = 250, label, lo = 0}) => {
  const W = Math.hypot(b[0] - a[0], b[1] - a[1]),
    H = W * 0.7,
    sw = sn(t, 2.6) * 8;
  const hang = [a, b, [b[0] + 6 + sw, b[1] + H], [a[0] - 4 + sw, a[1] + H]] as [number, number][];
  const flat = [
    [lx - w * 0.42, ly - 30],
    [lx + w * 0.42, ly - 30],
    [lx + w * 0.5, ly + 32],
    [lx - w * 0.5, ly + 32],
  ] as [number, number][];
  const flut = Math.sin(lie * Math.PI) * 40;
  const P = hang.map((p, i) => [mix(p[0], flat[i][0], eio(lie)) + (i % 2 ? flut : -flut) * 0.3, mix(p[1], flat[i][1], eio(lie)) - flut * (i < 2 ? 1 : 0.3)]);
  const cx = (P[0][0] + P[1][0] + P[2][0] + P[3][0]) / 4,
    cy = (P[0][1] + P[1][1] + P[2][1] + P[3][1]) / 4;
  return (
    <g strokeLinejoin="round">
      {lie > 0.6 && <polygon points={flat.map((p) => `${p[0] + 14},${p[1] + 10}`).join(' ')} fill="#5a3a20" opacity={0.18 * cl((lie - 0.6) * 3)} />}
      <path
        d={`M${P[0][0]} ${P[0][1]}Q${(P[0][0] + P[1][0]) / 2} ${(P[0][1] + P[1][1]) / 2 - 6 + sw * 0.4} ${P[1][0]} ${P[1][1]}L${P[2][0]} ${P[2][1]}Q${(P[2][0] + P[3][0]) / 2} ${(P[2][1] + P[3][1]) / 2 + 6 - sw * 0.4} ${P[3][0]} ${P[3][1]}Z`}
        fill="url(#pmSheet)"
        stroke={INK}
        strokeWidth={4}
      />
      <path d={`M${mix(P[0][0], P[3][0], 0.15) + 10} ${mix(P[0][1], P[3][1], 0.15)}L${mix(P[0][0], P[3][0], 0.85) + 10} ${mix(P[0][1], P[3][1], 0.85)}`} stroke="#ffffff" strokeWidth={5} opacity={0.8} strokeLinecap="round" />
      {label && lo > 0 && (
        <g transform={`translate(${cx} ${cy + 6}) scale(${lo})`}>
          <Txt x={0} y={20} s={58} c={CORAL}>
            {label}
          </Txt>
        </g>
      )}
    </g>
  );
};

/* 0  This is a sheet of paper. That is the Moon. ... A thousand? A million? */
const BX0 = 690,
  BY0 = 938 + 0.48 * 880,
  BG0 = 880;
const S0: React.FC<T> = ({t}) => {
  const moonW = wd(0, 'Moon'),
    wide = wd(0, 'With'),
    how = wd(0, 'how'),
    so = wd(0, 'So');
  const v = fly(t, [
    [0, 690, 700, 1.75],
    [moonW - 0.9, 720, 660, 1.66],
    [moonW - 0.15, 1035, 225, 4.2],
    [wide - 0.1, 1035, 220, 4.4],
    [wide + 0.9, 960, 570, 1.05],
    [so, 940, 560, 1.07],
    [how + 0.4, 760, 630, 1.45],
    [LE(0) + 0.9, 790, 625, 1.52],
  ]);
  const pose: Pose = t < how ? 'show' : 'shrug',
    a = at('show', BX0, BY0, BG0, 112, 520),
    b = at('show', BX0, BY0, BG0, 578, 515),
    lie = pr(t, so - 0.1, so + 0.7, lin),
    breathe = sn(t, 2.8) * 3;
  const line = pr(t, wd(0, 'get') - 0.2, wd(0, 'other') + 0.2),
    s0: [number, number] = [mix(a[0], b[0], 0.75), a[1] + 120],
    m0: [number, number] = [MOON0[0], MOON0[1] + 40],
    arc = (q: number): [number, number] => {
      const c: [number, number] = [s0[0] + 520, s0[1] - 140];
      return [(1 - q) ** 2 * s0[0] + 2 * q * (1 - q) * c[0] + q * q * m0[0], (1 - q) ** 2 * s0[1] + 2 * q * (1 - q) * c[1] + q * q * m0[1]];
    };
  const pts = [...Array(41)].map((_, i) => arc((i / 40) * line).join(',')).join(' ');
  const look = t < moonW - 0.4 ? 0 : t < wide + 1 ? 1 : 2;
  return (
    <g>
      <Paint />
      <Flat
        t={t}
        v={v}
        moon={<Moon t={t} x={MOON0[0]} y={MOON0[1]} r={MOON0[2]} face={pr(t, moonW - 0.2, moonW + 0.4)} mood={t > wd(0, 'thousand') ? 'smile' : 'calm'} lx={look === 2 ? -0.7 : 0} ly={look === 2 ? 0.6 : 0.1} glow={0.7} seed={2} />}
        front={
          <g>
            {line > 0 && (
              <g opacity={1 - pr(t, so + 0.2, so + 0.7)}>
                <polyline points={pts} fill="none" stroke="#ffffff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
                <polyline points={pts} fill="none" stroke={CORAL} strokeWidth={6} strokeDasharray="4 18" strokeDashoffset={-t * 60} strokeLinecap="round" />
              </g>
            )}
            <Pin t={t} a={wide - 0.15} b={so + 0.1} x={s0[0]} y={s0[1]} c={CORAL} s={0.7} />
            {lie > 0 && <Sheet t={t} a={a} b={b} lie={lie} />}
            <Pin t={t} a={wide + 0.25} b={so + 0.5} x={MOON0[0]} y={MOON0[1] - 36} c={MINT} s={0.8} />
          </g>
        }
      >
        <Kid t={t} id={pose} x={BX0} y={BY0 + breathe} gh={BG0} mood={t < moonW ? 'happy2' : t < how ? 'happy2' : t < wd(0, 'thousand') ? 'sly' : 'worry'} lx={look === 1 ? 0.7 : 0.2} ly={look === 1 ? -0.9 : look === 2 ? 0.1 : 0.7} seed={0.4} />
        {pose === 'show' && lie <= 0 && <Sheet t={t} a={[a[0], a[1] + breathe]} b={[b[0], b[1] + breathe]} />}
      </Flat>
      <Bubble t={t} a={wd(0, 'thousand') - 0.05} b={LE(0) + 0.15} x={330} y={340} s={64} tx="1000?" tail={1} />
      <Bubble t={t} a={wd(0, 'million') - 0.05} b={LE(0) + 0.4} x={1310} y={300} s={76} tx="10,00,000?" tail={-1} c="#fff4c8" />
      <Counter t={t} n={-1} o={popIn(t, wd(0, 'folds') - 0.1, 0.45)} />
    </g>
  );
};

/* ---------- the study desk ---------- */
const HZ = 380,
  GY = 1060,
  F = 1200;
/** the desk seen in true perspective: X across (0 = middle), Y up, Z away from us */
const P3 = (X: number, Y: number, Z: number): [number, number] => {
  const s = F / (F + Z);
  return [960 + X * s, HZ + (GY - HZ) * s - Y * s];
};
const pts = (p: [number, number][]) => p.map((q) => q.join(',')).join(' ');
type Box3 = {x0: number; x1: number; z0: number; z1: number};
const LAYER = 5; // one layer of paper on the desk, magnified
/** a block of folded paper in perspective: footprint b, h tall, n layers */
const Block3: React.FC<{b: Box3; h: number; n: number}> = ({b, h, n}) => {
  const {x0, x1, z0, z1} = b,
    A = P3(x0, 0, z0),
    B = P3(x1, 0, z0),
    C = P3(x1, h, z0),
    D = P3(x0, h, z0),
    E = P3(x1, h, z1),
    G = P3(x0, h, z1),
    H = P3(x1, 0, z1),
    m = Math.min(n, Math.floor(h / 2.2));
  return (
    <g strokeLinejoin="round">
      <polygon points={pts([P3(x0 + 20, 0, z0), P3(x1 + 60, 0, z0 - 10), P3(x1 + 120, 0, z1), P3(x0 + 40, 0, z1)])} fill="#5a3a20" opacity={0.2} />
      {x1 < 0 && <polygon points={pts([B, H, E, C])} fill="url(#pmSide)" stroke={INK} strokeWidth={3} />}
      {x0 > 0 && <polygon points={pts([A, P3(x0, 0, z1), G, D])} fill="url(#pmSide)" stroke={INK} strokeWidth={3} />}
      <polygon points={pts([A, B, C, D])} fill="url(#pmFront)" stroke={INK} strokeWidth={3} />
      {[...Array(Math.max(0, m - 1))].map((_, i) => {
        const y = (h * (i + 1)) / m,
          p = P3(x0, y, z0),
          q = P3(x1, y, z0),
          r = P3(x1, y, z1);
        return <polyline key={i} points={pts(x1 < 0 ? [p, q, r] : [p, q])} fill="none" stroke="#a9abc8" strokeWidth={1.8} />;
      })}
      <polygon points={pts([D, C, E, G])} fill="url(#pmTop)" stroke={INK} strokeWidth={3} />
    </g>
  );
};
/** a half sheet turning over a hinge: axis 'x' = the right half folds over to the left, 'z' = the front half folds over to the back */
const Flap: React.FC<{b: Box3; h: number; th: number; axis: 'x' | 'z'; q: number}> = ({b, h, th, axis, q}) => {
  const g = Math.PI * q,
    c = Math.cos(g),
    s = Math.sin(g);
  let poly: [number, number][];
  if (axis === 'x') {
    const hinge = (b.x0 + b.x1) / 2,
      w = (b.x1 - b.x0) / 2,
      X = hinge + w * c,
      Y = h + w * s;
    poly = [P3(hinge, h, b.z0), P3(X, Y, b.z0), P3(X, Y, b.z1), P3(hinge, h, b.z1)];
  } else {
    const hinge = (b.z0 + b.z1) / 2,
      w = (b.z1 - b.z0) / 2,
      Z = hinge - w * c,
      Y = h + w * s;
    poly = [P3(b.x0, h, hinge), P3(b.x1, h, hinge), P3(b.x1, Y, Z), P3(b.x0, Y, Z)];
  }
  return (
    <g strokeLinejoin="round">
      <polygon points={pts(poly)} fill={s > 0.05 && q > 0.5 ? '#ecebf4' : 'url(#pmSheet)'} stroke={INK} strokeWidth={Math.max(3, th * 0.8)} />
      <polygon points={pts(poly)} fill="none" stroke="#ffffff" strokeWidth={Math.max(1, th * 0.5)} opacity={0.6} />
    </g>
  );
};
const SHEET: Box3 = {x0: -560, x1: 340, z0: 160, z1: 660};
/** footprint after k folds: right over left, front over back, right over left */
const foot = (k: number): Box3 => {
  const b = {...SHEET};
  if (k >= 1) b.x1 = (b.x0 + b.x1) / 2;
  if (k >= 2) b.z0 = (b.z0 + b.z1) / 2;
  if (k >= 3) b.x1 = (b.x0 + b.x1) / 2;
  return b;
};
const AXIS: ('x' | 'z')[] = ['x', 'z', 'x'];
const Desk: React.FC<{t: number; v: View; children?: any; moon?: any}> = ({t, v, children, moon}) => (
  <g>
    <Place id="desk" v={v} d={1}>
      {moon}
      <g style={{mixBlendMode: 'screen'}} opacity={0.35 + 0.06 * sn(t, 4.6)}>
        <polygon points="330,0 520,0 900,1080 560,1080" fill="#fff4c0" />
        <polygon points="1180,0 1260,0 1500,900 1340,900" fill="#fff4c0" opacity={0.6} />
      </g>
      {/* leaves outside sway */}
      {[...Array(7)].map((_, i) => (
        <ellipse key={i} cx={300 + rnd(i) * 1300 + sn(t, 3 + i * 0.4) * 10} cy={60 + rnd(i * 3) * 380 + sn(t, 2.6, i) * 6} rx={22} ry={11} fill="#8cc96a" opacity={0.5} transform={`rotate(${sn(t, 2.2, i) * 20 + i * 30} ${300 + rnd(i) * 1300} ${60 + rnd(i * 3) * 380})`} />
      ))}
      {children}
    </Place>
    <Motes t={t} n={30} c="#fff3c0" o={0.6} r={3.4} />
  </g>
);

/* 1  Take very thin paper ... Every fold doubles it. */
const S1: React.FC<T> = ({t}) => {
  const f1 = wd(1, 'Fold'),
    f2 = wd(1, 'Again'),
    f3 = wd(1, 'Again', 2),
    dbl = wd(1, 'doubles'),
    th = wd(1, 'thousandth');
  const ends = [wd(1, 'two'), wd(1, 'four'), wd(1, 'eight')],
    starts = [f1 + 0.05, f2 - 0.05, f3 - 0.12];
  const k = ends.filter((e) => t >= e).length,
    cur = Math.min(k, 2),
    q = k < 3 ? pr(t, starts[k], ends[k], (x) => eio(x)) : 0,
    folding = k < 3 && t > starts[k];
  const h = LAYER * Math.pow(2, k);
  const corner = P3(foot(3).x0, LAYER * 4, foot(3).z0);
  let v = fly(t, [
    [L(1) - 0.5, 900, 780, 1.12],
    [th - 0.5, 700, 900, 1.7],
    [th + 0.3, 520, 950, 3.4],
    [f1 - 0.3, 560, 940, 3.2],
    [f1 + 0.4, 840, 760, 1.1],
    [f2 + 0.6, 780, 820, 1.25],
    [f3 + 0.9, 700, 860, 1.7],
    [dbl - 0.2, 660, 880, 1.9],
    [dbl + 0.5, corner[0] + 30, corner[1], 6.5],
    [LE(1) + 0.7, corner[0] + 40, corner[1] + 4, 7.2],
  ]);
  ends.forEach((e) => (v = knock(v, t, e, 8, 0.3)));
  const edge = P3(SHEET.x0, 0, SHEET.z0);
  const inset = t > th - 0.2 && t < dbl - 0.3;
  const nIn = Math.pow(2, k),
    incoming = folding ? nIn : 0;
  return (
    <g>
      <Paint />
      <Desk t={t} v={v} moon={<Moon t={t} x={720} y={140} r={40} face={0} glow={0.5} />}>
        {k === 0 && !folding ? (
          <Flap b={SHEET} h={0} th={3} axis="x" q={0} />
        ) : null}
        {k === 0 && !folding && (
          <g>
            <polygon points={pts([P3(SHEET.x0, 0, SHEET.z0), P3(SHEET.x1, 0, SHEET.z0), P3(SHEET.x1, 0, SHEET.z1), P3(SHEET.x0, 0, SHEET.z1)])} fill="url(#pmSheet)" stroke={INK} strokeWidth={3} />
          </g>
        )}
        {(k > 0 || folding) && (
          <g>
            <Block3 b={folding ? foot(k + 1) : foot(k)} h={h} n={Math.pow(2, k)} />
            {folding && <Flap b={foot(k)} h={h} th={h * 0.6} axis={AXIS[k]} q={q} />}
          </g>
        )}
        {/* the edge, magnified, when we first look at it */}
        {t > th - 0.3 && t < f1 + 0.3 && (
          <g opacity={pr(t, th - 0.3, th) * (1 - pr(t, f1, f1 + 0.3))}>
            <path d={`M${edge[0] - 6} ${edge[1] - 60}V${edge[1] - 14}M${edge[0] - 6} ${edge[1] + 60}V${edge[1] + 14}`} stroke={CORAL} strokeWidth={2.5} />
            <path d={`M${edge[0] - 18} ${edge[1] - 14}H${edge[0] + 6}M${edge[0] - 18} ${edge[1] + 14}H${edge[0] + 6}`} stroke={CORAL} strokeWidth={2.5} />
          </g>
        )}
      </Desk>
      {/* a round window that shows the edge of the paper, layer by layer */}
      {inset && (
        <g transform={`translate(1560 600) scale(${popIn(t, th - 0.2, 0.4) * (1 - pr(t, dbl - 0.6, dbl - 0.3, ei))})`}>
          <circle r={214} fill="#1d2b4f" opacity={0.2} transform="translate(10 12)" />
          <circle r={214} fill="#ffffff" stroke={INK} strokeWidth={6} />
          <circle r={196} fill="#dff1fb" />
          <clipPath id="edgec">
            <circle r={196} />
          </clipPath>
          <g clipPath="url(#edgec)">
            <rect x={-260} y={120} width={520} height={120} fill="#d9a46a" />
            <rect x={-260} y={120} width={520} height={10} fill="#b9814a" />
            {[...Array(Math.min(8, cur === 2 && k === 3 ? 8 : nIn))].map((_, i) => (
              <g key={i}>
                <rect x={-170} y={120 - (i + 1) * 26} width={360} height={24} rx={4} fill="url(#pmFront)" stroke={INK} strokeWidth={3} />
              </g>
            ))}
            {incoming > 0 &&
              [...Array(incoming)].map((_, i) => {
                const y = 120 - (nIn + i + 1) * 26,
                  lift = (1 - eo(q)) * -260;
                return <rect key={'n' + i} x={-170 + (1 - q) * 160} y={y + lift} width={360} height={24} rx={4} fill="#fff7dd" stroke={CORAL} strokeWidth={3} opacity={cl(q * 3)} />;
              })}
          </g>
          <Txt x={0} y={-150} s={34} c={NAVY}>
            {(() => {
              const c = folding && q > 0.5 ? Math.pow(2, k + 1) : Math.pow(2, k);
              return `${c} ${c === 1 ? 'layer' : 'layers'}`;
            })()}
          </Txt>
        </g>
      )}
      <Pop t={t} a={th + 0.05} b={f1 - 0.1} x={1560} y={330} s={80} c={CREAM}>
        0.001 cm
      </Pop>
      <Pop t={t} a={dbl} x={1080} y={300} s={190} c={CORAL} r={-5}>
        ×2
      </Pop>
      <Counter t={t} n={folds(t, [[L(1), 0], [ends[0] - 0.3, 0], [ends[0], 1], [ends[1] - 0.3, 1], [ends[1], 2], [ends[2] - 0.3, 2], [ends[2], 3]])} o={1} x={1700} y={150} />
      <Scale t={t} a={th} b={dbl - 0.4} tx="layers magnified" x={1560} y={870} />
    </g>
  );
};

/* 2  Ten folds, and it is one centimetre thick ... The Moon is not worried. */
const PX = 120; // pixels in one centimetre, in this shot
const S2: React.FC<T> = ({t}) => {
  const ten = wd(2, 'Ten'),
    cm = wd(2, 'centimetre'),
    fing = wd(2, 'finger'),
    moonW = wd(2, 'Moon') - 0.5;
  const n = folds(t, [[L(2) - 0.2, 3], [ten - 0.1, 3], [ten + 0.6, 10]]);
  const hcm = thick(n),
    BXc = 900,
    BYc = 1000,
    h = hcm * PX;
  const v = fly(t, [
    [L(2) - 0.3, 900, 860, 2.2],
    [ten + 0.8, 860, 880, 2.0],
    [cm + 0.3, 840, 880, 2.1],
    [fing - 0.4, 820, 870, 1.8],
    [moonW - 0.3, 820, 840, 1.7],
    [moonW + 0.6, 860, 300, 1.9],
    [LE(2) + 0.8, 860, 300, 2.1],
  ]);
  const hand = pr(t, fing - 0.9, fing - 0.1, eo),
    [kx, ky] = feet('fold', 5200, 760, 770, mix(-200, 690, hand), BYc - 56),
    yawn = kf(t, [[moonW + 0.2, 0], [moonW + 0.7, 0.6], [moonW + 1.1, 1], [moonW + 1.5, 1], [moonW + 1.9, 0.55]]);
  return (
    <g>
      <Paint />
      <Desk t={t} v={v} moon={<Moon t={t} x={760} y={230} r={70}  face={1} shut={Math.max(yawn, 0.3)} yawn={yawn} mood="calm" lx={-0.5} ly={0.5} glow={0.8} seed={4} />}>
        {/* a ruler stands beside the block */}
        <g transform={`translate(${BXc - 360} ${BYc})`} strokeLinejoin="round">
          <rect x={-30} y={-2.6 * PX} width={96} height={2.6 * PX + 4} fill="#ffe27a" stroke={INK} strokeWidth={4} />
          {[...Array(26)].map((_, i) => (
            <rect key={i} x={-30} y={-i * (PX / 10) - 1.5} width={i % 10 ? (i % 5 ? 16 : 26) : 40} height={3} fill={INK} />
          ))}
          {[0, 1, 2].map((c) => (
            <Txt key={c} x={48} y={-c * PX + 12} s={32} c={INK}>
              {String(c)}
            </Txt>
          ))}
          <Shadow x={10} y={2} w={110} o={0.3} />
        </g>
        <Shadow x={BXc + 60} y={BYc + 6} w={560} o={0.35} />
        <Stack x={BXc} y={BYc} w={440} h={h} n={Math.round(Math.pow(2, n))} d={150} sw={4} />
        {t > cm - 0.3 && (
          <g opacity={pr(t, cm - 0.3, cm)}>
            <path d={`M${BXc - 330} ${BYc - h}H${BXc - 230}`} stroke={CORAL} strokeWidth={5} strokeDasharray="10 8" />
          </g>
        )}
        {hand > 0 && <Kid t={t} id="fold" x={kx} y={ky} gh={5200} />}
        <Note t={t} a={cm - 0.1} b={moonW + 0.4} x={BXc - 250} y={BYc - PX - 64} tx="1 cm" s={40} />
        <Note t={t} a={fing} b={moonW + 0.4} x={BXc - 120} y={BYc + 50} tx="finger" s={34} dot={SUN} />
      </Desk>
      <Counter t={t} n={n} sub={say(Math.round(n))} />
    </g>
  );
};
const thick = (k: number) => 0.001 * Math.pow(2, k);

/* ---------- the terrace ---------- */
const BAL = {up: '#3f8fd6', top: ['#8cc0e7', '#d0dfe4'] as [string, string]};
const FLOOR = 1030,
  CM = 4; // pixels in a centimetre on the terrace
/** the height a stack jumps to: it overshoots a little and settles after every new fold */
const jumpH = (t: number, steps: number[], k0: number, px: number) => {
  let k = k0,
    since = 99;
  steps.forEach((s) => {
    if (t >= s) {
      k++;
      since = t - s;
    }
  });
  const h = thick(k) * px,
    prev = thick(k - 1) * px,
    p = since < 99 ? cl(since / 0.32) : 1,
    over = since < 99 ? Math.sin(cl(since / 0.5) * Math.PI) * 0.06 * Math.exp(-since * 3) : 0;
  return {k, h: since < 99 ? mix(prev, h, back(p)) * (1 + over) : h, since};
};
const steps = (a: number, b: number, n: number) => [...Array(n)].map((_, i) => mix(a, b, n === 1 ? 0 : i / (n - 1)));

/* 3  Seventeen folds: one hundred and thirty-one centimetres ... stops being polite. */
const S3: React.FC<T> = ({t}) => {
  const sev = wd(3, 'Seventeen'),
    cmW = wd(3, 'centimetres'),
    chin = wd(3, 'chin'),
    pol = wd(3, 'polite'),
    dbl = wd(3, 'doubling');
  const st = steps(sev, wd(3, 'one') - 0.1, 7),
    {k, h, since} = jumpH(t, st, 10, CM),
    BXs = 1150;
  const shiver = t > dbl ? pr(t, dbl, pol + 0.3) * 3.5 : 0;
  const v = knock(
    fly(t, [
      [L(3) - 0.4, 1080, 890, 2.4],
      [sev + 0.3, 1060, 870, 2.2],
      [st[6] + 0.3, 960, 660, 1.18],
      [chin - 0.4, 940, 660, 1.2],
      [chin + 0.3, 1000, 620, 1.55],
      [wd(3, 'And') + 0.2, 1010, 600, 1.5],
      [pol - 0.6, 1060, 520, 1.12],
      [LE(3) + 0.7, 1080, 460, 1.06],
    ]),
    t,
    st[6],
    6,
  );
  const pose: Pose = t < chin - 0.2 ? 'show' : t < dbl - 0.3 ? 'shrug' : 'ride';
  const BX = pose === 'ride' ? 840 : 820;
  return (
    <g>
      <Paint />
      <Far id="balcony" v={v} up={BAL.up} top={BAL.top} bot="#f0dcc0" />
      <Layer v={v}>
        <Awning t={t} y={-150} x0={760} x1={1560} rip={0} hole={BXs} hw={0} />
        {/* a measuring tape fixed to the post */}
        <g transform={`translate(${BXs + 250} ${FLOOR})`}>
          <rect x={-22} y={-150 * CM} width={44} height={150 * CM} fill="#ffffff" stroke={INK} strokeWidth={3} opacity={0.92} />
          {[...Array(16)].map((_, i) => (
            <g key={i}>
              <rect x={-22} y={-i * 10 * CM - 2} width={i % 5 ? 18 : 30} height={4} fill={INK} />
              {i % 5 === 0 && i > 0 && (
                <Txt x={44} y={-i * 10 * CM + 10} s={26} c={NAVY}>
                  {String(i * 10)}
                </Txt>
              )}
            </g>
          ))}
        </g>
        <Shadow x={BXs + 70} y={FLOOR + 4} w={420} o={0.35} />
        <Stack x={BXs} y={FLOOR} w={300} h={h} n={Math.pow(2, k)} d={110} sw={3.5} t={t} shiver={shiver} seed={3} />
        {t > dbl &&
          [0, 1, 2].map((i) => (
            <path key={i} d={`M${BXs - 190 - i * 18} ${FLOOR - h + 40 + i * 50}q-14 14 0 28`} stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5 * Math.abs(sn(t, 0.25, i * 0.3))} />
          ))}
        <Boy t={t} pose={pose} x={BX} y={FLOOR} gh={620} flip={pose === 'ride'} mood={t < chin ? 'happy2' : t < dbl ? 'happy2' : 'shock'} lx={0.8} ly={t < st[6] ? 0.9 : t < chin ? -0.2 : 0} />
        {since < 0.9 && (
          <g opacity={0.55}>
            <Poof t={t} a={st[Math.min(6, k - 11)]} x={BXs + 60} y={FLOOR} r={60 + h * 0.3} n={10} c="#fff6e4" seed={k} />
          </g>
        )}
      </Layer>
      <Note t={t} a={cmW - 0.1} b={LE(3) + 0.6} x={proj(v, BXs, FLOOR - h - 80)[0] - 60} y={proj(v, BXs, FLOOR - h - 80)[1]} tx="131 cm" s={44} />
      <Counter t={t} n={jumps(t, st, 10)} sub={say(Math.round(jumps(t, st, 10)))} />
    </g>
  );
};

/* 4  Twenty folds, and it is through the roof ... looking down on the tallest building in the world. */
const TOW = {up: '#2a78c8', top: ['#54a3de', '#9ccbe9'] as [string, string]};
const S4: React.FC<T> = ({t}) => {
  const roof = wd(4, 'through'),
    tenM = wd(4, 'ten'),
    six = wd(4, 'Twentysix'),
    seventy = wd(4, 'metres', 2),
    more = wd(4, 'One'),
    down = wd(4, 'looking'),
    cut = six - 0.35;
  const A = t < cut;
  if (A) {
    const st = [wd(4, 'Twenty') + 0.15, roof, tenM - 0.05],
      {k, h} = jumpH(t, st, 17, CM),
      BXs = 1150,
      top = FLOOR - h;
    const base = fly(t, [[L(4) - 0.5, 1080, 460, 1.06], [cut, 1150, 400, 1.04]]),
      z = cl(1150 / (h + 250), 0.6, 1.06),
      v = knock({...base, z, cy: Math.min(460, top - 150 + 540 / z)}, t, roof, 18);
    return (
      <g>
        <Paint />
        <Far id="balcony" v={v} up={BAL.up} top={BAL.top} bot="#f0dcc0" />
        <Layer v={v} d={0.8}>
          <Puffs t={t} y0={-4600} y1={-300} n={20} x0={-500} x1={2600} s={1.4} seed={2} />
        </Layer>
        <Layer v={v}>
          <Awning t={t} y={-150} x0={760} x1={1560} rip={t > roof ? 1 : 0} hole={BXs + 40} hw={t > roof ? 230 : 0} />
          <Stack x={BXs} y={FLOOR} w={300} h={h} n={Math.pow(2, k)} d={110} sw={3.5} />
          <Bits t={t} a={roof} x={BXs + 40} y={-150} n={26} v={900} />
          <Boy t={t} pose={t < st[0] ? 'ride' : 'lookup'} x={820} y={FLOOR} gh={620} flip={t < st[0]} mood="shock" lx={0.5} ly={-1} />
          <Glow x={BXs + 40} y={top} r={260} c="#fff6c8" o={0.6} />
        </Layer>
        <Rush t={t} o={pr(t, st[0], st[0] + 0.3) * (1 - pr(t, tenM - 0.2, tenM + 0.4)) * 0.9} />
        <Note t={t} a={tenM} b={cut} x={proj(v, BXs - 320, top + 40)[0]} y={proj(v, BXs, top + 40)[1]} tx="10 m" s={50} />
        <Counter t={t} n={jumps(t, st, 17)} sub={say(Math.round(jumps(t, st, 17)))} />
      </g>
    );
  }
  // the city: 1.12 pixels in a metre, so the paper tower and the tallest building are to scale
  const M = 930 / 830,
    BXs = 870,
    BASE = 905,
    st = [...steps(six + 0.05, wd(4, 'six') + 0.1, 6), more + 0.1],
    {k, h} = jumpH(t, st, 20, M / 100),
    top = BASE - h;
  const v = knock(
    fly(t, [
      [cut, 880, 860, 2.6],
      [six + 0.3, 880, 840, 2.3],
      [st[5], 900, 560, 1.06],
      [more, 900, 540, 1.04],
      [more + 0.6, 880, 120, 1.05],
      [down, 860, -180, 1.12],
      [LE(4) + 0.8, 840, -230, 1.2],
    ]),
    t,
    st[6],
    10,
  );
  return (
    <g>
      <Paint />
      <Far id="towers" v={v} up={TOW.up} top={TOW.top} bot="#e5ddc6">
        <Puffs t={t} y0={-700} y1={-150} n={5} x0={-400} x1={2300} s={0.8} o={0.85} seed={4} />
        <g opacity={0.9}>
          {[...Array(5)].map((_, i) => {
            const x = ((t * 60 + i * 300) % 1500) + 200,
              y = 380 + i * 50 + sn(t, 1.3, i) * 10,
              f = sn(t, 0.4, i * 0.2) * 10;
            return <path key={i} d={`M${x - 18} ${y - f}Q${x - 8} ${y - 8} ${x} ${y}Q${x + 8} ${y - 8} ${x + 18} ${y - f}`} stroke="#2b3a55" strokeWidth={3.5} fill="none" strokeLinecap="round" />;
          })}
        </g>
        <Shadow x={BXs + 30} y={BASE + 4} w={90} o={0.4} />
        <Stack x={BXs} y={BASE} w={44} h={h} n={Math.pow(2, k)} d={22} sw={2.6} />
        <Glow x={BXs + 8} y={top} r={90} c="#ffffff" o={0.8} />
      </Far>
      <Note t={t} a={seventy} b={more} x={proj(v, BXs + 150, top)[0]} y={proj(v, BXs, top)[1]} tx="670 m" s={44} />
      <Note t={t} a={more + 0.5} x={proj(v, BXs + 170, top + 30)[0]} y={proj(v, BXs, top + 30)[1]} tx="1.3 km" s={44} />
      <Note t={t} a={down + 0.3} x={proj(v, 645, -20)[0]} y={proj(v, 645, 60)[1]} tx="tallest building" s={34} dot={MINT} />
      <Counter t={t} n={jumps(t, st, 20)} sub={say(Math.round(jumps(t, st, 20)))} />
    </g>
  );
};

/* 5  Thirty folds. More than ten kilometres. Wave to the aeroplanes. */
const S5: React.FC<T> = ({t}) => {
  const th = wd(5, 'Thirty'),
    km = wd(5, 'kilometres'),
    wave = wd(5, 'Wave');
  const rise = pr(t, L(5) - 0.6, th + 0.5, eo),
    top = mix(1500, 470, rise) + sn(t, 3.3) * 4,
    TX = 1000;
  const v = fly(t, [
    [L(5) - 0.6, 980, 760, 1.35],
    [th + 0.5, 990, 560, 1.3],
    [wave - 0.4, 980, 540, 1.22],
    [wave + 0.6, 960, 540, 1.05],
    [LE(5) + 0.8, 960, 540, 1.04],
  ]);
  const p1 = pr(t, wave - 0.6, LE(5) + 1.2, lin),
    p2 = pr(t, wave - 0.1, LE(5) + 1.0, lin);
  return (
    <g>
      <Paint />
      <Place id="highsky" v={v} d={0.5} />
      <Layer v={v} d={0.6}>
        <Plane x={mix(-300, 2200, p1)} y={330} s={0.45} trail={900} />
      </Layer>
      <Layer v={v}>
        <Stack x={TX} y={1700} w={130} h={1700 - top} n={1 << 20} d={60} sw={3.5} />
        <Glow x={TX + 20} y={top} r={220} c="#fff8d0" o={0.7} />
        <Boy t={t} pose={t < wave ? 'ride' : 'wave'} x={TX + 18} y={top - 10} gh={260} mood={t < wave ? 'happy2' : 'laugh'} lx={t < wave ? 0 : -0.6} ly={-0.3} />
      </Layer>
      {/* clouds swallow the foot of the tower */}
      <Layer v={v} d={0.85}>
        <Puffs t={t} y0={980} y1={1140} n={7} x0={-200} x1={2000} s={1.7} seed={9} o={0.75} />
      </Layer>
      <Layer v={v} d={1.3}>
        <Plane x={mix(2400, -500, p2)} y={720} s={1.05} flip trail={1200} />
      </Layer>
      <Note t={t} a={km - 0.1} x={proj(v, TX - 270, top + 30)[0]} y={proj(v, TX, top + 30)[1]} tx="10.7 km" s={46} />
      <Scale t={t} a={L(5)} b={LE(5) + 0.6} light />
      <Counter t={t} n={folds(t, [[L(5) - 0.7, 27], [th - 0.1, 27], [th + 0.4, 30]])} sub={say(30)} />
    </g>
  );
};

/* ---------- the paper world ---------- */
const STP = {up: '#5d9fd0', top: ['#b1cfda', '#75afd4'] as [string, string], bot: '#d6d3dc'};
const U = 70, // one block of paper, in the paper world
  GND = 1040;
/** a column of n paper blocks, each U tall */
const Column: React.FC<{x: number; n: number; tint: string; w?: number; seed?: number}> = ({x, n, tint, w = 170, seed = 0}) => (
  <g>
    {[...Array(Math.max(0, Math.round(n)))].map((_, i) => (
      <Stack key={i} x={x} y={GND - i * U} w={w} h={U} n={6} d={64} sw={3.5} tint={tint} seed={seed + i} />
    ))}
  </g>
);
/** a bracket beside a column, from y0 up to y1 */
const Brace: React.FC<{x: number; y0: number; y1: number; c: string; p: number; side?: number}> = ({x, y0, y1, c, p, side = -1}) =>
  p <= 0 ? null : (
    <g opacity={cl(p * 2)}>
      <path d={`M${x - side * 30} ${y0}h${side * 30}V${mix(y0, y1, p)}h${-side * 30}`} stroke="#ffffff" strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M${x - side * 30} ${y0}h${side * 30}V${mix(y0, y1, p)}h${-side * 30}`} stroke={c} strokeWidth={12} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );

/* 6  Here is the trick. Adding climbs one step at a time. Doubling jumps. Every new fold adds as much as the whole tower you have built so far. */
const S6: React.FC<T> = ({t}) => {
  const add = wd(6, 'Adding'),
    dbl = wd(6, 'Doubling'),
    adds = wd(6, 'adds'),
    tower = wd(6, 'tower'),
    whole = wd(6, 'whole');
  const addT = [add, wd(6, 'one'), wd(6, 'step'), wd(6, 'at') + 0.1, wd(6, 'time') + 0.2],
    dblT = [dbl, wd(6, 'jumps'), wd(6, 'jumps') + 0.45, wd(6, 'Every') - 0.15],
    LX = 520,
    RX = 1400;
  const nL = 1 + addT.filter((a) => t >= a + 0.3).length - 1 + (t > addT[0] + 0.3 ? 0 : 0);
  const added = addT.filter((a) => t >= a).length; // blocks the left column has received
  const dn = dblT.filter((a) => t >= a + 0.32).length,
    base = Math.pow(2, dn); // blocks resting in the right column
  const flying = dblT.findIndex((a) => t >= a && t < a + 0.32);
  // the last, slow doubling: 16 more blocks rise beside the tower and land on its head
  const slowA = adds - 0.2,
    slowB = tower,
    rise = pr(t, slowA, slowB, eio),
    landed = t >= slowB;
  const v = knock(
    fly(t, [
      [L(6) - 0.6, 960, 700, 1.06],
      [add - 0.2, 900, 780, 1.2],
      [addT[4] + 0.2, 860, 760, 1.15],
      [dbl + 0.2, 1000, 620, 1.0],
      [dblT[3] + 0.3, 1100, 200, 0.62],
      [slowA, 1100, 120, 0.56],
      [whole, 1150, -40, 0.47],
      [LE(6) + 0.7, 1150, -60, 0.47],
    ]),
    t,
    slowB,
    14,
  );
  const ghostN = flying >= 0 ? Math.pow(2, flying) : 0,
    gp = flying >= 0 ? pr(t, dblT[flying], dblT[flying] + 0.32, eo) : 0;
  const pose: Pose = t < add ? 'shrug' : t < dbl ? 'show' : 'lookup';
  return (
    <g>
      <Paint />
      <Far id="steps" v={v} d={0.25} up={STP.up} top={STP.top} bot={STP.bot} />
      <Layer v={v} d={0.75}>
        <Puffs t={t} y0={-1800} y1={-300} n={8} x0={-600} x1={2800} s={0.9} seed={5} />
      </Layer>
      <Layer v={v}>
        <defs>
          <linearGradient id="gnd" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f4f1f7" />
            <stop offset="1" stopColor="#d9d3e6" />
          </linearGradient>
        </defs>
        <rect x={-2000} y={GND} width={6000} height={1200} fill="url(#gnd)" />
        {[...Array(14)].map((_, i) => (
          <path key={i} d={`M${-1600 + i * 420} ${GND}L${-1900 + i * 520} ${GND + 900}`} stroke="#ccc6dc" strokeWidth={3} opacity={0.7} />
        ))}
        <path d={`M-2000 ${GND}H4000`} stroke="#c9c6d8" strokeWidth={4} />
        <Shadow x={LX + 40} y={GND + 6} w={300} />
        <Shadow x={RX + 40} y={GND + 6} w={300} />
        {/* adding: one block at a time drops onto the left column */}
        {[...Array(added)].map((_, i) => {
          const p = pr(t, addT[i], addT[i] + 0.3, (x) => x * x),
            y = GND - (i + 1) * U + U - (1 - p) * 500;
          return <Stack key={i} x={LX} y={y} w={170} h={U} n={6} d={64} sw={3.5} tint={MINT} seed={i} />;
        })}
        {/* doubling: the whole column copies itself and lands on its own head */}
        <Column x={RX} n={landed ? 32 : base} tint={landed ? '' : CORAL} seed={9} />
        {landed && <Column x={RX} n={16} tint={CORAL} seed={9} />}
        {ghostN > 0 && (
          <g transform={`translate(${(1 - gp) * 260} ${-base * U * gp - (1 - gp) * 0})`}>
            <Column x={RX} n={ghostN} tint={SUN} seed={30} />
          </g>
        )}
        {t > slowA && !landed && (
          <g transform={`translate(${mix(300, 0, pr(t, slowA + (slowB - slowA) * 0.6, slowB, eio))} ${-16 * U * pr(t, slowA, slowA + (slowB - slowA) * 0.7, eo)})`}>
            <Column x={RX} n={16} tint={SUN} seed={40} />
          </g>
        )}
        {landed && (
          <g transform={`translate(0 ${-16 * U})`}>
            <Column x={RX} n={16} tint={SUN} seed={40} />
          </g>
        )}
        <Brace x={RX - 150} y0={GND} y1={GND - 16 * U} c={MINT} p={pr(t, whole - 0.3, whole + 0.4)} />
        <Brace x={RX - 150} y0={GND - 16 * U} y1={GND - 32 * U} c={SUN} p={landed ? pr(t, slowB + 0.1, slowB + 0.6) : 0} />
        <Boy t={t} pose={pose} x={960} y={GND} gh={430} mood={t < dbl ? 'sly' : 'shock'} lx={t < dbl ? -0.6 : 0.4} ly={t < dbl ? 0.3 : -1} />
        {t > slowB && <Poof t={t} a={slowB} x={RX + 40} y={GND - 16 * U} r={260} n={12} c="#fff7e4" />}
      </Layer>
      {addT.map((a, i) => {
        const [x, y] = proj(v, LX - 140, GND - (i + 0.5) * U);
        return <Note key={i} t={t} a={a + 0.25} b={i < 4 ? addT[i + 1] + 0.25 : dbl + 0.1} x={x} y={y} tx="+1" s={50} dot={MINT} />;
      })}
      {dblT.map((a, i) => {
        const [x, y] = proj(v, RX + 210, GND - Math.pow(2, i + 1) * U + U * 0.5);
        return <Note key={i} t={t} a={a + 0.3} b={i < 3 ? dblT[i + 1] + 0.3 : slowA} x={x} y={y} tx="×2" s={42} />;
      })}
      <Note t={t} a={whole} x={proj(v, RX - 330, 0)[0]} y={proj(v, 0, GND - 8 * U)[1]} tx="so far" s={44} dot={MINT} />
      <Note t={t} a={adds + 0.1} x={proj(v, RX - 330, 0)[0]} y={proj(v, 0, GND - 24 * U)[1]} tx="new fold" s={44} dot={SUN} />
      <Counter t={t} n={folds(t, [[L(6), 0], ...dblT.flatMap((a, i) => [[a, i], [a + 0.32, i + 1]] as [number, number][]), [slowB - 0.2, 4], [slowB, 5]])} />
    </g>
  );
};

/* 7  There is a short way to write it ... two to the power thirty ... the exponent ... counts your folds. */
const GAPX = 150;
const S7: React.FC<T> = ({t}) => {
  const two = wd(7, 'Two'),
    times = wd(7, 'times'),
    power = wd(7, 'power'),
    thirty = wd(7, 'thirty', 2),
    expo = wd(7, 'exponent'),
    raised = wd(7, 'raised'),
    counts = wd(7, 'counts'),
    here = wd(7, 'Here');
  const land = (i: number) => mix(two - 0.2, times - 0.15, Math.pow(i / 29, 0.8)),
    squeeze = pr(t, times + 0.35, power - 0.1, eio),
    big = popIn(t, power - 0.2, 0.45),
    rowY = 560,
    X0 = 0;
  const lastLanded = [...Array(30)].reduce((n, _, i) => (t >= land(i) ? i : n), 0);
  const follow = X0 + lastLanded * GAPX;
  const v = fly(t, [
    [L(7) - 0.5, 300, 60, 1.1],
    [two - 0.3, 300, 460, 1.25],
    [mix(two, times, 0.5), 1900, 520, 1.05],
    [times - 0.1, 2180, 560, 0.47],
    [times + 0.4, 2180, 560, 0.46],
    [power, 2180, 520, 1.0],
    [expo + 0.4, 2240, 480, 1.18],
    [here, 2280, 500, 1.12],
    [LE(7) + 0.8, 2300, 500, 1.15],
  ]);
  const cx = 2180,
    ex = counts - 0.6 < t ? Math.min(30, 1 + Math.floor(pr(t, here + 0.2, wd(7, 'folds') + 0.1, lin) * 29.999)) : 30;
  const glow = pr(t, raised - 0.2, raised + 0.3) * (1 - pr(t, here + 0.5, here + 1));
  return (
    <g>
      <Paint />
      <Far id="steps" v={v} d={0.35} up={STP.up} top={STP.top} bot={STP.bot} />
      <Layer v={v} d={0.6}>
        <Puffs t={t} y0={60} y1={420} n={9} x0={-1200} x1={5200} s={1} seed={11} o={0.85} />
      </Layer>
      <Layer v={v}>
        {squeeze < 1 &&
          [...Array(30)].map((_, i) => {
            if (t < land(i) - 0.5 && i > 0) return null;
            const p = i === 0 ? pr(t, L(7) + 0.2, land(0), (x) => x) : pr(t, land(i) - 0.5, land(i), (x) => x * x),
              x0 = X0 + i * GAPX,
              x = mix(x0, cx, squeeze),
              y = rowY - (1 - p) * 700,
              r = (1 - p) * (rnd(i) - 0.5) * 80;
            return (
              <g key={i} opacity={1 - pr(squeeze, 0.75, 1)}>
                <Card x={x} y={y} w={96} h={128} tx="2" r={r} s={0.72} />
                {i < 29 && t > land(i) + 0.1 && (
                  <Txt x={mix(x0 + GAPX / 2, cx, squeeze)} y={rowY + 18} s={50} c={CORAL} o={1 - squeeze}>
                    ×
                  </Txt>
                )}
              </g>
            );
          })}
        {t > times - 0.1 && squeeze < 0.9 && (
          <g opacity={pr(t, times - 0.1, times + 0.2) * (1 - pr(squeeze, 0.3, 0.6))}>
            <path d={`M${X0 - 40} ${rowY + 110}q0 40 40 40H${cx - 40}q30 0 40 40q10 -40 40 -40H${X0 + 29 * GAPX}q40 0 40 -40`} stroke={CORAL} strokeWidth={14} fill="none" strokeLinecap="round" />
            <Txt x={cx} y={rowY + 330} s={150} c={NAVY}>
              30 times
            </Txt>
          </g>
        )}
        {big > 0 && (
          <g>
            <Card x={cx - 60} y={rowY} w={300 * big} h={400 * big} tx="2" s={0.78} sw={6} />
            {t > power && (
              <g transform={`translate(${mix(cx - 60, cx + 170, pr(t, power, thirty + 0.2, eo))} ${mix(rowY + 160, rowY - 210, pr(t, power, thirty + 0.2, back))}) scale(${1 + glow * 0.18 + Math.abs(sn(t, 0.9)) * glow * 0.05})`}>
                {glow > 0 && <Glow x={0} y={0} r={180} c={SUN} o={glow} />}
                <circle r={88} fill={CORAL} stroke={INK} strokeWidth={6} />
                <Txt x={0} y={36} s={100} c="#ffffff">
                  {String(ex)}
                </Txt>
              </g>
            )}
          </g>
        )}
      </Layer>
      <Note t={t} a={expo - 0.2} x={proj(v, cx + 470, 0)[0]} y={proj(v, 0, rowY - 210)[1]} tx="exponent" s={52} dot={CORAL} />
      <Note t={t} a={counts} x={proj(v, cx + 420, 0)[0]} y={proj(v, 0, rowY - 60)[1]} tx="= folds" s={46} dot={SUN} />
      <Counter t={t} n={t > here + 0.2 ? ex : 30} o={1} />
    </g>
  );
};

/* 8  And every ten folds make the tower one thousand and twenty-four times taller ... Forty, almost eleven thousand kilometres. */
/** one of the four worlds of line 8, seen from its own fixed camera; ax, ay = where its tower stands on the screen */
const WORLD = [
  {ax: 960, ay: 640},
  {ax: 1150, ay: 1030},
  {ax: 1000, ay: 900},
  {ax: 820, ay: 640},
];
const World: React.FC<{t: number; k: number}> = ({t, k}) => {
  if (k === 0) {
    const v = fly(t, [[0, 900, 820, 1.7]]);
    return (
      <g>
        <Desk t={t} v={v}>
          <Shadow x={1020} y={1006} w={480} o={0.35} />
          <Stack x={960} y={1000} w={360} h={1.024 * PX} n={1024} d={130} sw={4} />
          {/* a pencil lying beside it, for size */}
          <g transform="translate(560 1010) rotate(-4)" strokeLinejoin="round">
            <rect x={-260} y={-36} width={440} height={36} rx={6} fill="#ffc93c" stroke={INK} strokeWidth={4} />
            <rect x={-260} y={-36} width={440} height={12} rx={6} fill="#ffe28a" />
            <path d="M180 -36L250 -18L180 0Z" fill="#f6d3a8" stroke={INK} strokeWidth={4} />
            <path d="M232 -23L250 -18L232 -13Z" fill={INK} />
            <rect x={-300} y={-36} width={44} height={36} rx={6} fill="#f48aa0" stroke={INK} strokeWidth={4} />
          </g>
        </Desk>
      </g>
    );
  }
  if (k === 1) {
    const v = fly(t, [[wd(8, 'Twenty'), 1000, 560, 1.03], [wd(8, 'Thirty'), 1060, 500, 1.1]]);
    return (
      <g>
        <Far id="balcony" v={v} up={BAL.up} top={BAL.top} bot="#f0dcc0" />
        <Layer v={v}>
          <Shadow x={1190} y={1036} w={210} />
          <Stack x={1150} y={1030} w={120} h={1048 * 0.86} n={1 << 20} d={50} sw={3} />
          <Boy t={t} pose="lookup" x={1000} y={1030} gh={155 * 0.86} mood="shock" ly={-1} />
        </Layer>
      </g>
    );
  }
  if (k === 2) {
    const v = fly(t, [[wd(8, 'Thirty'), 960, 540, 1.04], [wd(8, 'Forty'), 990, 480, 1.12]]);
    return (
      <g>
        <Place id="highsky" v={v} d={0.5} />
        <Layer v={v}>
          <Stack x={1000} y={1400} w={70} h={1100} n={1 << 30} d={34} sw={3} />
          <Glow x={1012} y={300} r={140} c="#fff8d0" o={0.8} />
          <Plane x={((t * 220) % 2600) - 400} y={330} s={0.4} trail={500} />
        </Layer>
        <Layer v={v} d={0.85}>
          <Puffs t={t} y0={980} y1={1140} n={7} x0={-200} x1={2000} s={1.6} seed={13} o={0.7} />
        </Layer>
      </g>
    );
  }
  const v = fly(t, [[wd(8, 'Forty'), 960, 330, 1.7], [LE(8) + 1.2, 900, 380, 1.85]]);
  const R = 140,
    H = (10995 / 6371) * R;
  return (
    <g>
      <Place id="orbit" v={v} d={1} />
      <Glow x={1600} y={180} r={260} c="#b8a0ff" o={0.4} />
      <Layer v={fly(t, [[wd(8, 'Forty'), 960, 540, 1], [LE(8) + 1.2, 930, 560, 1.1]])}>
        <Earth t={t} x={820} y={640 + R} r={R} />
        <Stack x={820} y={640} w={14} h={H} n={1 << 30} d={7} sw={2} />
        <Glow x={824} y={640 - H} r={60} c="#ffffff" o={0.9} />
      </Layer>
    </g>
  );
};
const S8: React.FC<T> = ({t}) => {
  const T1 = wd(8, 'Twenty') - 0.25,
    T2 = wd(8, 'Thirty') - 0.25,
    T3 = wd(8, 'Forty') - 0.25,
    D = 0.55,
    TT = [T1, T2, T3];
  const k = TT.filter((x) => t >= x).length,
    q = k > 0 ? pr(t, TT[k - 1], TT[k - 1] + D, eio) : 1,
    Z = 6;
  const cur = WORLD[k];
  const S = mix(Z, 1, q);
  const tag = ['1 cm', '10 m', '10 km', '10,995 km'][k],
    tagAt: [number, number][] = [
      [1260, 700],
      [800, 380],
      [1300, 300],
      [1180, 420],
    ];
  const intro = t < T1;
  const zoomIn = intro ? mix(1.35, 1, pr(t, L(8), wd(8, 'taller') + 0.5, eio)) : 1;
  return (
    <g>
      <Paint />
      <g transform={`translate(${cur.ax} ${cur.ay}) scale(${S * zoomIn}) translate(${-cur.ax} ${-cur.ay})`}>
        <World t={t} k={k} />
      </g>
      {k > 0 && q < 1 && (
        <g>
          <clipPath id={'port' + k}>
            <circle cx={cur.ax} cy={cur.ay} r={mix(1200, 1100 / Z, q)} />
          </clipPath>
          <g clipPath={`url(#port${k})`} opacity={1 - pr(q, 0.7, 1)}>
            <g transform={`translate(${cur.ax} ${cur.ay}) scale(${S / Z}) translate(${-960} ${-540})`}>
              <World t={t} k={k - 1} />
            </g>
          </g>
          <circle cx={cur.ax} cy={cur.ay} r={mix(1200, 1100 / Z, q)} fill="none" stroke="#ffffff" strokeWidth={10} opacity={1 - pr(q, 0.7, 1)} />
        </g>
      )}
      <Note t={t} a={k === 0 ? wd(8, 'centimetre') - 0.1 : TT[k - 1] + D} b={k < 3 ? TT[k] : 1e9} x={tagAt[k][0]} y={tagAt[k][1]} tx={tag} s={54} />
      {TT.map((a, i) => (
        <Pop key={i} t={t} a={a + 0.1} b={a + 1.2} x={960} y={200} s={130} c={SUN} r={-4}>
          ×1024
        </Pop>
      ))}
      {/* ten small doublings join into one big one: 2 x 2 x ... ten times = 1024 */}
      {intro &&
        [...Array(10)].map((_, i) => {
          const a = wd(8, 'ten') + i * 0.12,
            join = pr(t, wd(8, 'thousand') - 0.25, wd(8, 'thousand') + 0.05, ei);
          if (t < a || join >= 1) return null;
          return (
            <g key={i} transform={`translate(${mix(330 + i * 140, 960, join)} ${mix(250, 240, join)}) scale(${popIn(t, a, 0.3) * (1 - join * 0.6)})`}>
              <circle r={52} fill="#ffffff" stroke={INK} strokeWidth={5} />
              <Txt x={0} y={16} s={44} c={CORAL}>
                ×2
              </Txt>
            </g>
          );
        })}
      <Pop t={t} a={wd(8, 'thousand') + 0.05} b={wd(8, 'Ten', 2) - 0.1} x={960} y={240} s={150} c={SUN} r={-4}>
        ×1024
      </Pop>
      {k === 3 && <Scale t={t} a={T3 + D} tx="Earth and tower to scale" x={960} y={1000} light />}
      <Counter t={t} n={folds(t, [[L(8), 10], [T1, 10], [T1 + D, 20], [T2, 20], [T2 + D, 30], [T3, 30], [T3 + D, 40]])} sub={['1 cm', '10 m', '10.7 km', '10,995 km'][Math.min(3, k)]} />
    </g>
  );
};

/* 9  Forty-five folds, and the Moon fills the whole sky. Now fold it just once more. Forty-six. And you have sailed straight past it. */
const S9: React.FC<T> = ({t}) => {
  const sky = wd(9, 'sky'),
    now = wd(9, 'Now'),
    fs = wd(9, 'Fortysix'),
    sail = wd(9, 'sailed'),
    cut = wd(9, 'And', 2) - 0.3;
  if (t < cut) {
    const grow = pr(t, L(9) - 0.4, sky, eo),
      MR = 560,
      MY = 70,
      gap = 34,
      tipStop = MY + MR + gap,
      shoot = pr(t, fs - 0.05, fs + 0.5, ei),
      top = mix(mix(1000, tipStop, grow), -2600, shoot),
      quake = t > now && t < fs ? pr(t, now, fs) * 3 : 0;
    const v = knock(fly(t, [[L(9) - 0.5, 960, 600, 1.0], [sky, 960, 560, 1.06], [fs - 0.1, 960, 540, 1.1], [fs + 0.6, 960, 520, 1.0]]), t, fs, 24, 0.7);
    return (
      <g>
        <Paint />
        <Place id="orbit" v={v} d={0.3} />
        <Layer v={v} d={0.7}>
          <Moon t={t} x={960} y={MY} r={MR} face={1} mood={t > fs ? 'shock' : t > now ? 'worry' : 'calm'} lx={t > fs ? 0.1 : 0} ly={t > fs + 0.1 ? -1 : 0.9} glow={1} seed={6} />
        </Layer>
        <Layer v={v}>
          <Stack x={960} y={1300} w={56} h={1300 - top} n={1 << 30} d={26} sw={2.6} t={t} shiver={quake} seed={2} />
          <Glow x={972} y={top} r={120} c="#ffffff" o={0.85} />
        </Layer>
        <Rush t={t} o={pr(t, fs, fs + 0.2) * 0.8} />
        <Note t={t} a={sky - 0.4} b={fs} x={1330} y={proj(v, 0, tipStop + 120)[1]} tx="3,51,844 km" s={40} />
        <Scale t={t} a={L(9)} light />
        <Counter t={t} n={folds(t, [[L(9) - 0.5, 40], [wd(9, 'Fortyfive') + 0.3, 45], [fs - 0.05, 45], [fs + 0.2, 46]])} sub={t > fs ? '7,03,687 km' : '3,51,844 km'} />
      </g>
    );
  }
  // the whole trip, from the side: distances to scale, sizes not
  const v = fly(t, [[cut, 1000, 420, 1.25], [LE(9) + 1, 960, 420, 1.2]]),
    bgv = fly(t, [[cut, 960, 300, 1.7], [LE(9) + 1, 1000, 300, 1.7]]);
  const k = 1500 / 703687,
    EX = 230,
    MX = EX + 384400 * k,
    TX = EX + 703687 * k,
    Y = 560;
  const reach = mix(MX + 60, TX, pr(t, cut - 0.1, sail + 0.6, eo));
  return (
    <g>
      <Paint />
      <Place id="orbit" v={bgv} d={1} />
      <Layer v={v}>
        <Earth t={t} x={EX + 40} y={Y} r={70} />
        <g transform={`translate(${EX + 60} ${Y + 12}) rotate(90)`}>
          <Stack x={0} y={0} w={22} h={reach - EX - 60} n={1 << 30} d={10} sw={2} />
        </g>
        <Moon t={t} x={MX} y={Y - 150} r={90} face={1} mood="shock" lx={0.9} ly={0.5} glow={1} seed={7} />
        <Boy t={t} pose="ride" x={reach - 30} y={Y - 2} gh={150} mood="laugh" />
        <Glow x={reach} y={Y} r={80} c="#ffffff" o={0.8} />
      </Layer>
      <Note t={t} a={cut + 0.2} x={proj(v, MX, 0)[0]} y={proj(v, 0, Y + 110)[1]} tx="Moon: 3,84,400 km" s={36} dot={LILAC} />
      <Note t={t} a={sail} x={proj(v, TX - 120, 0)[0]} y={proj(v, 0, Y - 120)[1]} tx="7,03,687 km" s={40} />
      <Scale t={t} a={cut + 0.3} tx="sizes not to scale" x={960} y={1010} light />
      <Counter t={t} n={46} sub="7,03,687 km" />
    </g>
  );
};

/* 10  This is called exponential growth. For a long time, it looks like nothing. And then, suddenly, it is everything. */
const S10: React.FC<T> = ({t}) => {
  const ex = wd(10, 'exponential'),
    long = wd(10, 'long'),
    noth = wd(10, 'nothing'),
    sud = wd(10, 'suddenly'),
    every = wd(10, 'everything');
  // the graph card: folds 0..46 across, thickness up
  const CX0 = 600,
    CX1 = 1360,
    CY = 850,
    TOP = 400;
  const draw = kf(t, [[L(10) + 0.2, 0], [noth + 0.2, 38], [sud - 0.2, 41], [sud + 0.4, 46]], lin);
  const HH = 5400; // how high fold 46 would be on this card
  const X = (n: number) => mix(CX0, CX1, n / 46),
    Y = (n: number) => CY - HH * Math.pow(2, n - 46);
  const path = [...Array(Math.ceil(draw * 4) + 1)].map((_, i) => {
    const n = Math.min(draw, i / 4);
    return `${X(n)},${Y(n)}`;
  });
  const tipY = Y(draw);
  const v = fly(t, [
    [L(10) - 0.5, 960, 640, 1.02],
    [long, 940, 660, 1.08],
    [noth + 0.3, 900, 700, 1.2],
    [sud - 0.3, 1100, 620, 1.1],
    [sud + 0.5, 1300, -1600, 0.8],
    [every, 1330, -3900, 0.85],
    [LE(10) + 0.7, 1340, -4300, 0.9],
  ]);
  return (
    <g>
      <Paint />
      <Far id="desk" v={v} up="#22306e" top={['#8fc6ef', '#a8d4f2']} stars={0.4 + 0.6 * pr(t, sud, every)} t={t}>
        <Puffs t={t} y0={-4400} y1={-400} n={22} x0={0} x1={2600} s={1.2} seed={21} o={0.85} />
      </Far>
      <Layer v={v}>
        <Moon t={t} x={1650} y={-4200} r={200} face={1} mood={t > every - 0.3 ? 'shock' : 'calm'} lx={-0.8} ly={0.4} seed={8} />
        <Plane x={mix(400, 2200, pr(t, sud, LE(10) + 1, lin))} y={-1500} s={0.8} trail={700} />
      </Layer>
      <Layer v={v}>
        {/* the card stands on the desk */}
        <rect x={CX0 - 110} y={TOP - 60} width={CX1 - CX0 + 200} height={CY - TOP + 150} rx={30} fill="#1d2b4f" opacity={0.18} transform="translate(14 18)" />
        <rect x={CX0 - 110} y={TOP - 60} width={CX1 - CX0 + 200} height={CY - TOP + 150} rx={30} fill="url(#pmCard)" stroke={INK} strokeWidth={5} />
        {[...Array(10)].map((_, i) => (
          <path key={i} d={`M${CX0} ${CY - i * 55}H${CX1}`} stroke="#e9e1cf" strokeWidth={2} />
        ))}
        <path d={`M${CX0} ${TOP - 20}V${CY}H${CX1 + 40}`} stroke={NAVY} strokeWidth={6} fill="none" strokeLinecap="round" />
        {[0, 10, 20, 30, 40].map((n) => (
          <Txt key={n} x={X(n)} y={CY + 52} s={34} c={NAVY}>
            {String(n)}
          </Txt>
        ))}
        <Txt x={CX1 - 20} y={CY + 52} s={30} c={CORAL}>
          folds
        </Txt>
        <polyline points={path.join(' ')} fill="none" stroke="#ffffff" strokeWidth={26} strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={path.join(' ')} fill="none" stroke={CORAL} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
        <Glow x={X(draw)} y={tipY} r={70} c="#fff3b0" o={0.9} />
        {t > sud && <Boy t={t} pose="ride" x={X(draw) - 10} y={tipY - 8} gh={170} mood="laugh" />}
        <g opacity={popIn(t, ex - 0.1, 0.4)}>
          <Txt x={(CX0 + CX1) / 2} y={TOP + 26} s={56} c={NAVY}>
            EXPONENTIAL GROWTH
          </Txt>
        </g>
      </Layer>
      <Note t={t} a={noth - 0.2} b={sud - 0.2} x={proj(v, 900, 0)[0]} y={proj(v, 0, CY - 110)[1]} tx="nothing?" s={44} dot={MINT} />
      <Rush t={t} o={pr(t, sud, sud + 0.3) * 0.7} />
      <Counter t={t} n={draw} sub={say(Math.round(draw))} />
    </g>
  );
};

/* 11  Real paper gives up after about seven folds ... Only forty-six folds from the Moon. */
const S11: React.FC<T> = ({t}) => {
  const gives = wd(11, 'gives'),
    go = wd(11, 'Go'),
    but = wd(11, 'But'),
    one = wd(11, 'One'),
    only = wd(11, 'Only'),
    moonW = wd(11, 'Moon'),
    end = LE(11);
  const v = fly(t, [
    [L(11) - 0.6, 760, 720, 1.6],
    [gives + 0.5, 740, 740, 1.75],
    [go, 720, 660, 1.55],
    [but, 760, 560, 1.35],
    [one - 0.2, 740, 660, 1.7],
    [only - 0.3, 900, 560, 1.15],
    [end + 2, 960, 560, 1.06],
    [end + 8, 980, 550, 1.1],
  ]);
  const pose: Pose = t < go ? 'fold' : t < but + 0.9 ? 'shrug' : 'show';
  const a = at('show', BX0, BY0, BG0, 112, 520),
    b = at('show', BX0, BY0, BG0, 578, 515);
  // the wad of seven folds under his palm, which will not fold again
  const push = t < go ? Math.abs(Math.sin((t - L(11)) * 3.2)) : 0,
    wadH = 46 - push * 10,
    [hx, hy] = at('fold', BX0 + 40, BY0, BG0, 700, 800);
  const fall = pr(t, but - 0.4, one - 0.3, lin),
    held = t > one - 0.3;
  const fx = mix(1250, mix(a[0], b[0], 0.5), eio(fall)) + Math.sin(fall * 9) * 60 * (1 - fall),
    fy = mix(-60, a[1] + 85, eo(fall));
  const s0: [number, number] = [b[0] - 6, a[1] + 70],
    m0: [number, number] = [MOON0[0], MOON0[1] + 40],
    line = pr(t, only - 0.1, moonW + 0.2),
    c: [number, number] = [s0[0] + 420, s0[1] - 60],
    arc = (q: number) => [(1 - q) ** 2 * s0[0] + 2 * q * (1 - q) * c[0] + q * q * m0[0], (1 - q) ** 2 * s0[1] + 2 * q * (1 - q) * c[1] + q * q * m0[1]].join(',');
  const recap = end + 1.4;
  return (
    <g>
      <Paint />
      <Flat
        t={t}
        v={v}
        moon={<Moon t={t} x={MOON0[0]} y={MOON0[1]} r={MOON0[2]} face={1} mood={t > moonW ? 'smile' : 'calm'} shut={t > moonW + 0.6 && t < moonW + 1.2 ? 1 : 0} lx={-0.7} ly={0.6} glow={0.9} seed={2} />}
        front={
          <g>
            {pose === 'fold' && (
              <g>
                <Shadow x={hx + 40} y={968} w={240} o={0.3} />
                <Stack x={hx} y={964} w={180} h={964 - hy + 14 - push * 12} n={128} d={60} sw={3} />
                <clipPath id="hand">
                  <rect x={hx - 260} y={hy - 140} width={420} height={160} />
                </clipPath>
                <g clipPath="url(#hand)">
                  <Kid t={t} id="fold" x={BX0 + 40} y={BY0 + sn(t, 2.8) * 3 + push * 12} gh={BG0} mood="worry" lx={0.6} ly={0.9} seed={0.4} />
                </g>
                {[0, 1].map((i) => (
                  <path key={i} d={`M${hx + 110 + i * 26} ${hy - 50 - i * 20}q10 -16 0 -30`} stroke={NAVY} strokeWidth={4} fill="none" opacity={push} strokeLinecap="round" />
                ))}
              </g>
            )}
            {line > 0 && (
              <g>
                <polyline points={[...Array(41)].map((_, i) => arc((i / 40) * line)).join(' ')} fill="none" stroke="#ffffff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
                <polyline points={[...Array(41)].map((_, i) => arc((i / 40) * line)).join(' ')} fill="none" stroke={CORAL} strokeWidth={6} strokeDasharray="4 18" strokeDashoffset={-t * 60} strokeLinecap="round" />
              </g>
            )}
          </g>
        }
      >
        <Kid t={t} id={pose} x={pose === 'fold' ? BX0 + 40 : BX0} y={BY0 + sn(t, 2.8) * 3 + push * 12} gh={BG0} mood={pose === 'fold' ? 'worry' : pose === 'shrug' ? 'sly' : t > only ? 'happy2' : 'happy2'} lx={pose === 'fold' ? 0.6 : pose === 'shrug' ? 0 : 0.3} ly={pose === 'fold' ? 0.9 : pose === 'shrug' ? 0 : t > only ? -0.6 : 0.8} seed={0.4} />
        {pose === 'fold' &&
          [0, 1].map((i) => {
            const p = (t * 0.9 + i * 0.5) % 1,
              [x, y] = at('fold', BX0 + 40, BY0, BG0, 470 + i * 60, 140);
            return <ellipse key={i} cx={x} cy={y + p * 60} rx={7} ry={10} fill="#bfe6ff" stroke={INK} strokeWidth={2} opacity={1 - p} />;
          })}
        {held && pose === 'show' && <Sheet t={t} a={a} b={b} label="46" lo={popIn(t, only + 0.3)} />}
      </Flat>
      {!held && t > but - 0.4 && (
        <g transform={`translate(${proj(v, fx, fy)[0]} ${proj(v, fx, fy)[1]}) rotate(${Math.sin(fall * 7) * 25}) scale(${v.z})`}>
          <path d="M-116 -80Q0 -92 116 -80L122 80Q0 70 -122 80Z" fill="url(#pmSheet)" stroke={INK} strokeWidth={4 / v.z} strokeLinejoin="round" />
        </g>
      )}
      <Note t={t} a={one} b={only} x={proj(v, b[0] + 220, 0)[0]} y={proj(v, 0, a[1] + 40)[1]} tx="one thin page" s={42} dot={SUN} />
      <Counter t={t} n={t < but ? 7 : t < only ? 0 : folds(t, [[only, 0], [wd(11, 'folds', 2), 46]])} sub={t < but ? 'too thick!' : undefined} />
      {/* what to remember, on a bright card beside the living room */}
      {t > recap && (
        <g opacity={pr(t, recap, recap + 0.5)} transform={`translate(${(1 - pr(t, recap, recap + 0.6, eo)) * 60} 0)`}>
          <rect x={1150} y={330} width={700} height={540} rx={36} fill="#1d2b4f" opacity={0.18} transform="translate(12 16)" />
          <rect x={1150} y={330} width={700} height={540} rx={36} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <rect x={1150} y={330} width={700} height={100} rx={36} fill={SUN} stroke={INK} strokeWidth={5} />
          <rect x={1153} y={390} width={694} height={38} fill={SUN} />
          <Txt x={1500} y={400} s={52} c={NAVY}>
            REMEMBER
          </Txt>
          {[
            ['Each fold doubles it.', MINT],
            ['2 × 2 × … 30 times = 2^30', SUN],
            ['The exponent counts folds.', CORAL],
            ['Slow, slow… then huge.', LILAC],
          ].map(([r, c], i) => {
            const q = pr(t, recap + 0.5 + i * 0.45, recap + 0.9 + i * 0.45, eo);
            const parts = r.split('^');
            return (
              <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
                <circle cx={1210} cy={498 + i * 96} r={20} fill={c} stroke={INK} strokeWidth={3} />
                <text x={1250} y={511 + i * 96} fontFamily={fontFamily} fontWeight={800} fontSize={37} fill={NAVY}>
                  {parts[0]}
                  {parts[1] && (
                    <tspan dy={-17} fontSize={24}>
                      {parts[1]}
                    </tspan>
                  )}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

const COLORS = ['#14506a', '#7a3b2e', '#2f5d3a', '#4a3a6e'];
const placeholder =
  (i: number): React.FC<{t: number}> =>
  ({t}) => {
    const rows = lines[i].text.match(/.{1,42}(\s|$)/g) || [];
    return (
      <g>
        <Bg id={'p' + i} a={COLORS[i % 4]} b="#07202b" />
        {rows.map((r, k) => (
          <Txt key={k} x={960} y={400 + k * 86} s={60}>
            {r.trim()}
          </Txt>
        ))}
        <rect x={360} y={960} width={1200 * cl((t - L(i)) / (LE(i) - L(i)))} height={10} rx={5} fill="#ffd23a" />
      </g>
    );
  };

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffffff', 760, 980]},
  {C: S2, k: 'dis'},
  {C: S3, from: [SUN, 960, 700]},
  {C: S4, k: 'cut'},
  {C: S5, from: ['#ffffff', 960, 500]},
  {C: S6, from: [MINT, 960, 700]},
  {C: S7, k: 'dis'},
  {C: S8, from: [SUN, 960, 600]},
  {C: S9, k: 'zoom'},
  {C: S10, from: [CORAL, 960, 540]},
  {C: S11, from: ['#fff6dc', 960, 540]},
];
