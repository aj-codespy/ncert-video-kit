// "How Does a Daisy Know a Poem?"  One scene per line of script.txt.
import React from 'react';
import {GOLD, Glow, L, LE, Layer, Lit, Motes, Place, Poof, Pop, Rays, Recap, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Bead, Bird, Card, Daisy, FIB, Foot, INK, Kid, Medal, PalmLeaf, Paint, Petal, Plate, RASP, Shafts, Sparkle, Tray, Year, at, comps, popIn} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff3c0'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 6} />}
    </g>
  );
/* a ring of light where hands meet */
const Clap: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string}> = ({t, a, x, y, s = 1, c = '#fff3b0'}) => {
  const d = t - a;
  if (d < 0 || d > 0.6) return null;
  const q = d / 0.6;
  return (
    <g>
      <circle cx={x} cy={y} r={(20 + 120 * eo(q)) * s} fill="none" stroke={c} strokeWidth={14 * (1 - q) * s} opacity={1 - q} />
      {[...Array(8)].map((_, i) => {
        const g = (i / 8) * Math.PI * 2 + 0.3;
        return <Spark key={i} x={x + Math.cos(g) * (30 + 110 * eo(q)) * s} y={y + Math.sin(g) * (30 + 110 * eo(q)) * s} r={16 * (1 - q) * s} c={c} />;
      })}
    </g>
  );
};
/* the verse that the poet writes: its beats as one rhythm */
const VERSE = [1, 2, 1, 1, 2, 2, 1, 2, 1, 1, 2, 1, 2, 1, 1, 2, 1, 2, 2, 1, 1];

/* 0  Thirteen hundred years ago, a poet solved a puzzle about rhythm. This daisy is wearing the answer. So how does a flower know a poem? */
const GX = 820,
  GY = 1050,
  GH = 760; // the girl kneeling in the garden
const S0: React.FC<T> = ({t}) => {
  const poet = wd(0, 'poet'),
    rh = wd(0, 'rhythm'),
    sw = wd(0, 'This') - 0.15,
    ans = wd(0, 'answer'),
    so = wd(0, 'So') - 0.1,
    know = wd(0, 'know');
  // shot A: the courtyard, the poet writing; beads lift off his leaf
  const va = fly(t, [[0, 520, 760, 1.7], [poet, 560, 720, 1.55], [rh, 820, 520, 1.25], [sw + 0.3, 1000, 420, 1.3]]);
  const PX = 460,
    PY = 1065,
    PH = 640;
  const [lx, ly] = at('poet', PX, PY, PH, 690, 745);
  // shot B/C: the garden; the girl touches a small daisy, which wears the beads as petals
  const [hx, hy] = at('kneel', GX, GY, GH, 700, 822);
  const DX = hx + 70,
    DY = hy - 95;
  const vb = fly(t, [[sw, DX, DY - 30, 3.6], [ans, DX, DY, 3.2], [so, DX - 10, DY + 10, 3.0], [so + 1.1, 960, 760, 1.25], [LE(0) + 0.5, 980, 740, 1.2]]);
  const ip = pr(t, sw, sw + 0.6, ei);
  const [ix, iy] = proj(va, 1000, 420);
  const landed = (i: number) => sw + 0.25 + i * 0.07; // when bead i becomes petal i
  const lit = VERSE.reduce((n, _, i) => n + cl((t - landed(i)) / 0.12), 0);
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <g>
          <Place id="scholar" v={va} d={0.45} />
          <Shafts t={t} x={1100} y={-80} a={22} n={6} o={0.2} />
          <Motes t={t} n={30} c="#fff2c0" o={0.6} r={4} />
          <Layer v={va}>
            <Foot x={PX + 20} y={PY - 4} w={520} />
            <Kid t={t} id="poet" x={PX} y={PY + sn(t, 3) * 1.5} gh={PH} mood={t > rh ? 'happy2' : 'calm'} lx={0.5} ly={0.9} />
            <Glow x={lx} y={ly} r={170 + 20 * sn(t, 0.8)} c="#fff0a0" o={pr(t, 0.6, 1.6)} />
            <Sparks t={t} n={5} x={at('poet', PX, PY, PH, 632, 752)[0] - 30} y={at('poet', PX, PY, PH, 632, 752)[1] - 30} w={60} h={50} r={12} c="#fff6c0" seed={2} />
            {VERSE.map((k, i) => {
              const a = wd(0, 'ago') - 0.2 + i * 0.16,
                q = cl((t - a) / 2.9);
              if (t < a) return null;
              const x = lx + q * 900 + Math.sin(q * 7 + i) * 40 - i * 10,
                y = ly - q * 520 - Math.sin(q * 3.2) * 120 + Math.cos(i * 1.7 + t * 2) * 18;
              return <Bead key={i} x={x} y={y} u={46} k={k} glow={0.5 + 0.4 * sn(t, 0.6, i * 0.1)} o={cl(q * 6)} />;
            })}
          </Layer>
          <Year t={t} a={0.35} b={sw} x={1500} y={170} n="c. 700 CE" s={0.8} />
        </g>
      )}
      <Iris id="i0" x={ix} y={iy} p={ip}>
        <Place id="garden" v={vb} d={0.5} />
        <Motes t={t} n={28} c="#fff7c8" o={0.6} r={4} />
        <Layer v={vb}>
          <Foot x={GX + 10} y={GY - 4} w={420} />
          <Kid t={t} id="kneel" x={GX} y={GY} gh={GH} mood={t > know ? 'worry' : 'happy2'} lx={0.7} ly={0.3} seed={0.2} />
          <Daisy t={t} x={DX} y={DY} r={78} n={VERSE.length} lit={lit} stem={GY - DY - 8} face={t > ans ? (t > know ? 'sly' : 'happy2') : 'calm'} lx={t > so ? -0.8 : 0} ly={0.4} glow={0.5 * pr(t, ans - 0.3, ans + 0.3)} seed={0.4} />
          {VERSE.map((k, i) => {
            const e = landed(i);
            if (t > e + 0.05) return null;
            const q = pr(t, e - 0.8, e, eio),
              g = ((i * 360) / VERSE.length - 90) * (Math.PI / 180);
            const x = mix(DX - 260 + i * 6, DX + Math.cos(g) * 60, q),
              y = mix(DY - 230 - (i % 3) * 20, DY + Math.sin(g) * 60, q) - Math.sin(q * Math.PI) * 50;
            return <Bead key={i} x={x - 10} y={y} u={20} k={k} glow={0.7} o={cl((t - (sw + 0.1)) * 4)} />;
          })}
        </Layer>
        <Year t={t} a={sw + 0.6} b={so} x={1560} y={160} n="today" s={0.7} />
        <Pop t={t} a={know - 0.1} x={DX < 1300 ? 1350 : 700} y={300} s={210} c={GOLD}>
          ?
        </Pop>
      </Iris>
    </g>
  );
};

/* the music room: the girl, a sparrow on the window ledge, the beat strip on the floor */
const BEAT = 0.62;
const beatOf = (t: number, a: number) => (t < a ? 0 : 1 - ((t - a) % BEAT) / BEAT); // 1 on each beat after a, fading
const Room: React.FC<{t: number; v: View; bob: number; sing?: number; children?: any}> = ({t, v, bob, sing = 0, children}) => (
  <g>
    <Place id="music" v={v} d={0.55}>
      <Shafts t={t} x={1000} y={-120} a={-28} n={5} o={0.18} len={1400} />
      <Bird t={t} x={1035} y={652} s={0.9} bob={bob} sing={sing} look={sn(t, 3.3)} />
    </Place>
    <Motes t={t} n={30} c="#fff3c8" o={0.55} r={4} />
    {children}
  </g>
);

/* 1  Start with your hands. ... A short one lasts one beat. Ta. A long one lasts two. Taaa. */
const S1: React.FC<T> = ({t}) => {
  const hands = wd(1, 'hands'),
    syl = wd(1, 'syllable'),
    sh = wd(1, 'short'),
    lo = wd(1, 'long'),
    sit = wd(1, 'A', 2) - 0.05,
    one = wd(1, 'beat'),
    ta = wd(1, 'Ta'),
    two = wd(1, 'two'),
    taa = wd(1, 'Taaa');
  const claps = [hands, hands + BEAT, hands + 2 * BEAT, syl, sh, lo];
  const v = knock(
    fly(t, [[L(1) - 0.4, 960, 470, 1.15], [hands, 960, 560, 1.32], [syl - 0.3, 1060, 520, 1.18], [sit - 0.2, 1120, 520, 1.12], [sit + 0.6, 1060, 790, 1.18], [ta, 1020, 800, 1.2], [two - 0.2, 1040, 810, 1.15], [LE(1) + 0.5, 1030, 800, 1.18]]),
    t,
    hands,
    7,
  );
  const CX = 820,
    CY = 1060,
    CH = 820;
  const [px, py] = at('clap', CX, CY, CH, 393, 335);
  const pulse = Math.max(...claps.map((c) => (t > c ? Math.max(0, 1 - (t - c) / 0.25) : 0)));
  // the beat strip: two rows of cells, 150 px a beat
  const U = 150,
    SX = 1080,
    R1 = 830,
    R2 = 990;
  const TX = 640,
    TY = 1062,
    TH = 820;
  const taps = [ta, taa];
  const bob = Math.max(beatOf(t, hands) * (t < sit ? 1 : 0), ...taps.map((c) => (t > c ? Math.max(0, 1 - (t - c) / 0.3) : 0)));
  const big = pr(t, sit - 0.3, sit + 0.3);
  return (
    <g>
      <Paint />
      <Room t={t} v={v} bob={bob} sing={t > taa && t < taa + 2 * BEAT ? 1 : 0}>
        <Layer v={v}>
          {t < sit ? (
            <g>
              <Foot x={CX} y={CY - 4} w={300} />
              <Kid t={t} id="clap" x={CX} y={CY + pulse * 4} gh={CH} mood={t > sh ? 'happy2' : 'happy'} lx={0.6} ly={0.1} />
              {claps.map((c, i) => (
                <Clap key={i} t={t} a={c} x={px} y={py} s={0.8} />
              ))}
              {claps.slice(0, 4).map((c, i) => {
                const q = (t - c) / 1.6;
                return q > 0 && q < 1 ? <Bead key={'b' + i} x={px - 30 + (i % 2 ? 60 : -60) * q} y={py - 40 - q * 360} u={60} k={1} glow={0.5} o={Math.sin(q * Math.PI) * 1.4} /> : null;
              })}
            </g>
          ) : (
            <g>
              <Foot x={TX} y={TY - 6} w={560} />
              <Kid t={t} id="tap" x={TX} y={TY} gh={TH} mood={t > taa ? 'laugh' : 'happy2'} lx={0.8} ly={0.5} />
              {taps.map((c, i) => (
                <Clap key={i} t={t} a={c} x={at('tap', TX, TY, TH, 380, 715)[0]} y={at('tap', TX, TY, TH, 380, 715)[1]} s={0.7} />
              ))}
            </g>
          )}
          {/* the strip of beats on the floor */}
          <g opacity={big}>
            {[R1, R2].map((ry, row) =>
              [0, 1].map((c) => {
                const on = row === 0 ? (c === 0 ? beatOf(t, ta) * (t < ta + BEAT ? 1 : 0) : 0) : c < 2 ? (t > taa && t < taa + 2 * BEAT ? 0.8 : 0) : 0;
                return (
                  <g key={row * 9 + c}>
                    <rect x={SX + c * U} y={ry - 62} width={U - 8} height={124} rx={22} fill={on > 0 ? '#fff6b0' : '#fff4dc'} stroke={INK} strokeWidth={5} opacity={0.92} />
                  </g>
                );
              }),
            )}
          </g>
          {/* row 1: one short = one cell. row 2: one long = two cells */}
          {t > sh - 0.2 && t < sit + 0.3 && (
            <g transform={`translate(${mix(px + 100, SX, big)} ${mix(py - 260, R1, big)})`}>
              <Bead x={0} y={0} u={U} k={1} o={popIn(t, sh)} glow={0.4 * Math.max(0, 1 - (t - sh) / 0.6)} />
            </g>
          )}
          {t > lo - 0.2 && t < sit + 0.3 && (
            <g transform={`translate(${mix(px + 60, SX, big)} ${mix(py - 60, R2, big)})`}>
              <Bead x={0} y={0} u={U} k={2} o={popIn(t, lo)} glow={0.4 * Math.max(0, 1 - (t - lo) / 0.6)} />
            </g>
          )}
          {t >= sit + 0.3 && (
            <g>
              <Bead x={SX} y={R1 - (t > ta && t < ta + 0.3 ? 14 : 0)} u={U} k={1} glow={t > one ? 0.25 + 0.7 * beatOf(t, ta) * (t < ta + BEAT ? 1 : 0) : 0} />
              <Bead x={SX} y={R2 - (t > taa && t < taa + 0.3 ? 14 : 0)} u={U} k={2} o={t > two - 0.15 ? 1 : 0.35} glow={t > taa && t < taa + 2 * BEAT ? 0.9 : 0.15} />
              {t > taa && t < taa + 2 * BEAT + 0.4 && <rect x={SX + U * 2 * cl((t - taa) / (2 * BEAT)) - 4} y={R2 - 80} width={8} height={160} rx={4} fill="#fffbe0" />}
            </g>
          )}
        </Layer>
      </Room>
      <Card t={t} a={sh} b={sit + 0.2} x={1500} y={300} s={60}>
        short
      </Card>
      <Card t={t} a={lo} b={sit + 0.2} x={1500} y={470} s={60} c="#ffe1ec">
        long
      </Card>
      <Card t={t} a={one - 0.1} x={proj(v, SX + U * 2.9, R1)[0] + 40} y={proj(v, SX, R1)[1]} s={56}>
        1 beat
      </Card>
      <Card t={t} a={two - 0.1} x={proj(v, SX + U * 2.95, R2)[0] + 40} y={proj(v, SX, R2)[1]} s={56} c="#ffe1ec">
        2 beats
      </Card>
      <Pop t={t} a={ta} b={ta + 1.2} x={proj(v, SX + U * 0.5, R1)[0]} y={proj(v, SX, R1 - 170)[1]} s={92} c={GOLD}>
        Ta
      </Pop>
      <Pop t={t} a={taa} x={proj(v, SX + U, R2)[0]} y={proj(v, SX, R2 + 120)[1]} s={92} c="#ff8ab8">
        Taaa
      </Pop>
    </g>
  );
};

/* the board of rhythms: column n holds every rhythm of n beats, stacked */
const U2 = 90;
const COLX = [0, 600, 770, 1020, 1350]; // left edge of the column for 1, 2, 3, 4 beats
const ROW0 = 930,
  ROWD = 110;
/** when tray j of column n appears, and when each of its beads drops */
const Board: React.FC<{t: number; cols: {n: number; a: number; d?: number}[]; play?: number}> = ({t, cols}) => (
  <g>
    {cols.map(({n, a, d = 0.22}) =>
      comps(n).map((r, j) => {
        const ta = a + j * d,
          s = popIn(t, ta, 0.35);
        if (s <= 0) return null;
        const shown = (t - ta - 0.15) / 0.12,
          play = (t - ta - 0.15 - r.length * 0.12) / 0.16;
        return <Tray key={n * 10 + j} x={COLX[n]} y={ROW0 - j * ROWD + (1 - s) * 60} u={U2} r={r} shown={shown} play={play} s={s} />;
      }),
    )}
  </g>
);

/* 2  So how many rhythms can you make? With one beat, only one. With two beats, two: short short, or long. */
const S2: React.FC<T> = ({t}) => {
  const how = wd(2, 'rhythms'),
    one = wd(2, 'one'),
    only = wd(2, 'only'),
    two = wd(2, 'two'),
    ss = wd(2, 'short'),
    lo = wd(2, 'long');
  const v = fly(t, [[L(2) - 0.4, 900, 620, 1.12], [how, 940, 600, 1.06], [one - 0.2, 680, 760, 1.32], [only + 0.3, 680, 760, 1.36], [two - 0.1, 800, 750, 1.32], [lo + 0.2, 830, 740, 1.3], [LE(2) + 0.5, 850, 730, 1.27]]);
  const GX2 = 330,
    GY2 = 1062,
    GH2 = 620;
  // the two trays of two beats: built from the words
  const tray2 = (j: number) => (j === 0 ? Math.min((t - ss) / 0.16 + 0.001, 2) : (t - lo) / 0.2);
  const [hx, hy] = at('tangle', GX2, GY2, GH2, 680, 380);
  return (
    <g>
      <Paint />
      <Room t={t} v={v} bob={beatOf(t, L(2)) * 0.6}>
        <Layer v={v}>
          <Foot x={GX2} y={GY2 - 4} w={300} />
          {t < one ? (
            <Kid t={t} id="tangle" x={GX2} y={GY2} gh={GH2} mood="happy2" lx={0.7} ly={0.2} />
          ) : (
            <Kid t={t} id="clap" x={GX2} y={GY2} gh={GH2} mood={t > lo ? 'laugh' : 'happy2'} lx={0.8} ly={0.4} />
          )}
          {t < one && <Pop t={t} a={how} b={one} x={hx + 90} y={hy - 120} s={150} c={GOLD}>?</Pop>}
          {t > L(2) - 0.4 && t < one + 0.5 &&
            VERSE.slice(0, 14).map((k, i) => {
              const g = i * 0.9 + (t - L(2)) * (0.9 + (i % 3) * 0.25),
                rr = 140 + (i % 4) * 60,
                out = pr(t, one - 0.2, one + 0.4, ei);
              return <Bead key={i} x={1060 + Math.cos(g) * rr * 1.4 - 30} y={620 + Math.sin(g) * rr * 0.55 - Math.abs(sn(t, 0.62, i * 0.37)) * 40} u={58} k={k} glow={0.35} o={pr(t, L(2) - 0.3 + i * 0.06, L(2) + i * 0.06) * (1 - out)} />;
            })}
          {t > one - 0.1 && <Tray x={COLX[1]} y={ROW0} u={U2} r={[1]} shown={(t - only) / 0.15} play={(t - only - 0.4) / 0.3} s={popIn(t, one - 0.1)} />}
          {t > two - 0.1 && (
            <g>
              <Tray x={COLX[2]} y={ROW0} u={U2} r={[1, 1]} shown={t > ss ? tray2(0) : 0} play={(t - ss - 0.4) / 0.25} s={popIn(t, two - 0.1)} />
              <Tray x={COLX[2]} y={ROW0 - ROWD} u={U2} r={[2]} shown={t > lo ? tray2(1) : 0} play={(t - lo - 0.3) / 0.25} s={popIn(t, two + 0.05)} />
            </g>
          )}
        </Layer>
      </Room>
      <Medal t={t} a={wd(2, 'one', 2)} x={proj(v, COLX[1] + U2 / 2, 0)[0]} y={proj(v, 0, ROW0 - 175)[1]} n={1} s={0.8} />
      <Medal t={t} a={lo + 0.2} x={proj(v, COLX[2] + U2, 0)[0]} y={proj(v, 0, ROW0 - ROWD - 175)[1]} n={2} s={0.8} />
    </g>
  );
};

/* 3  Three beats give you three. Four beats give you five. Five beats, and your fingers are in a knot. There has to be a cleverer way. */
const S3: React.FC<T> = ({t}) => {
  const three = wd(3, 'Three'),
    four = wd(3, 'Four'),
    fiv = wd(3, 'five'),
    five = wd(3, 'five', 2),
    knot = wd(3, 'knot'),
    there = wd(3, 'There'),
    clever = wd(3, 'cleverer');
  const crash = there + 0.05;
  const v = knock(
    fly(t, [[L(3) - 0.4, 860, 740, 1.28], [three, 1080, 780, 1.3], [four - 0.15, 1300, 740, 1.22], [fiv, 1380, 680, 1.12], [five - 0.1, 1060, 600, 1.0], [five + 0.7, 520, 640, 1.18], [knot, 480, 660, 1.42], [there, 500, 700, 1.3], [LE(3) + 0.5, 600, 680, 1.2]]),
    t,
    crash,
    18,
  );
  const GX3 = 330,
    GY3 = 1062,
    GH3 = 620;
  const [cx, cy] = at('tangle', GX3, GY3, GH3, 377, 480);
  const tang = pr(t, five - 0.1, five + 0.9, eio),
    fall = pr(t, crash - 0.25, crash, ei);
  const F5 = comps(5);
  return (
    <g>
      <Paint />
      <Room t={t} v={v} bob={beatOf(t, L(3))}>
        <Layer v={v}>
          <Board t={t} cols={[{n: 1, a: -9}, {n: 2, a: -9}, {n: 3, a: three, d: 0.28}, {n: 4, a: four, d: 0.2}]} />
          <Foot x={GX3} y={GY3 - 4} w={300} />
          {t < five ? (
            <Kid t={t} id="clap" x={GX3} y={GY3} gh={GH3} mood="happy2" lx={0.9} ly={-0.2} />
          ) : (
            <Kid t={t} id="tangle" x={GX3} y={GY3} gh={GH3} mood={t > clever ? 'sly' : t > crash ? 'shock' : 'worry'} lx={t > clever ? 0.5 : sn(t, 0.9) * 0.8} ly={t > clever ? -0.9 : 0} a={t < crash ? sn(t, 0.5) * 1.5 : 0} />
          )}
          {/* five beats: eight trays, and her fingers lose count */}
          {t > five - 0.1 &&
            F5.map((r, j) => {
              const g = j * 0.785 + (t - five) * (1.6 + (j % 3) * 0.4) * (j % 2 ? 1 : -1),
                rr = 170 + (j % 4) * 45 + sn(t, 1.3, j * 0.2) * 20,
                ox = cx + Math.cos(g) * rr * 1.25 - 90,
                oy = cy + Math.sin(g) * rr * 0.3 + 70,
                sx = COLX[4] - 40 + (j % 3) * 30,
                sy = 300 + j * 30;
              const x = mix(sx, ox, tang),
                y = mix(sy, oy, tang),
                fx = x,
                fy = mix(y, GY3 - 20 - (j % 3) * 14, fall),
                a = t < crash ? sn(t, 0.8, j * 0.13) * 50 + j * 25 : j * 25 + 90 * (1 - fall) - 90 + (j % 2 ? 6 : -6);
              return <Tray key={j} x={fx} y={fy} u={36} r={r} play={((t - five) * 3 + j) % 7} a={t < crash ? a : mix(a, (j % 2 ? 4 : -4), fall)} o={t > crash + 1.2 ? 1 - pr(t, crash + 1.2, crash + 1.6) : 1} />;
            })}
          {t > five + 0.3 && t < crash && [0, 1].map((k) => {
            const q = ((t - five) * 1.3 + k * 0.5) % 1;
            return <path key={k} d="M0 -22Q14 0 0 10Q-14 0 0 -22Z" fill="#bfe8ff" stroke={INK} strokeWidth={3} transform={`translate(${cx + 70 + k * 40} ${cy - 330 + q * 60}) scale(${1.4})`} opacity={1 - q} />;
          })}
          <Poof t={t} a={crash} x={cx - 60} y={GY3 - 20} r={260} n={14} c="#fff1d8" />
        </Layer>
      </Room>
      <Medal t={t} a={wd(3, 'three', 2)} x={proj(v, COLX[3] + 1.5 * U2, 0)[0]} y={proj(v, 0, ROW0 - 2 * ROWD - 150)[1]} n={3} s={0.75} b={five + 0.4} />
      <Medal t={t} a={fiv} x={proj(v, COLX[4] + 2 * U2, 0)[0]} y={proj(v, 0, ROW0 - 4 * ROWD - 150)[1]} n={5} s={0.75} b={five + 0.4} />
      <Medal t={t} a={-9} x={proj(v, COLX[1] + U2 / 2, 0)[0]} y={proj(v, 0, ROW0 - 150)[1]} n={1} s={0.75} b={five + 0.4} />
      <Medal t={t} a={-9} x={proj(v, COLX[2] + U2, 0)[0]} y={proj(v, 0, ROW0 - ROWD - 150)[1]} n={2} s={0.75} b={five + 0.4} />
      <Pop t={t} a={knot - 0.3} b={crash} x={1250} y={240} s={110} c="#ff8ab8">
        ???
      </Pop>
      {t > clever - 0.1 && <Spark x={proj(v, cx + 150, cy - 330)[0]} y={proj(v, cx + 150, cy - 330)[1]} r={60 * popIn(t, clever - 0.1)} c="#fff6a0" />}
    </g>
  );
};

/* 4  There is. Every rhythm has to begin with something. Begin with a short, and you have four beats left to fill. Begin with a long, and you have three. */
const U4 = 120,
  TX4 = 980,
  KX4 = 790,
  KY4 = 1052,
  KH4 = 760;
const S4: React.FC<T> = ({t}) => {
  const is = wd(4, 'is'),
    begin = wd(4, 'begin'),
    some = wd(4, 'something'),
    b1 = wd(4, 'begin', 2),
    sh = wd(4, 'short'),
    four = wd(4, 'four'),
    b2 = wd(4, 'begin', 3),
    lo = wd(4, 'long'),
    three = wd(4, 'three');
  const split = pr(t, b1 - 0.3, b1 + 0.4, eio);
  const yA = mix(900, 610, split),
    yB = 900;
  const v = fly(t, [[L(4) - 0.4, 1060, 700, 1.05], [is, 1150, 780, 1.22], [begin, 1100, 820, 1.42], [b1 - 0.2, 1150, 800, 1.3], [b1 + 0.6, 1250, 640, 1.34], [four + 0.3, 1270, 640, 1.3], [b2, 1250, 880, 1.32], [three + 0.2, 1240, 860, 1.28], [LE(4) + 0.5, 1150, 760, 1.08]]);
  const pulse = 0.6 + 0.4 * Math.abs(sn(t, 0.9));
  return (
    <g>
      <Paint />
      <Room t={t} v={v} bob={beatOf(t, is) * 0.8}>
        <Layer v={v}>
          <Foot x={KX4} y={KY4 - 4} w={420} />
          <Kid t={t} id="kneel" x={KX4} y={KY4} gh={KH4} mood={t > b1 ? 'happy2' : 'calm'} lx={0.8} ly={t > b1 + 0.3 && t < b2 ? -0.6 : 0.4} seed={0.3} />
          <Tray x={TX4} y={yB} u={U4} r={t > lo - 0.1 ? [2] : []} n={5} drop0={(t - lo) / 0.3} s={popIn(t, is - 0.1)} hl={t < b1 ? [0, 1] : t > lo + 0.2 ? [2, 5] : undefined} hlo={t < b1 ? pr(t, begin - 0.2, begin + 0.2) * pulse : pr(t, three - 0.4, three) * pulse} />
          {split > 0 && <Tray x={TX4} y={yA} u={U4} r={t > sh - 0.1 ? [1] : []} n={5} drop0={(t - sh) / 0.3} o={cl(split * 3)} hl={[1, 5]} hlo={pr(t, four - 0.4, four) * pulse} />}
          {t > some - 0.1 && t < b1 + 0.3 && (
            <text x={TX4 + U4 / 2} y={900 + 40 - Math.abs(sn(t, 0.7)) * 16} textAnchor="middle" fontFamily="inherit" fontWeight={800} fontSize={110 * popIn(t, some - 0.1)} fill="#ff6a1e" stroke={INK} strokeWidth={6} paintOrder="stroke">
              ?
            </text>
          )}
          {/* the fork: one road for each first bead */}
          {split > 0 && (
            <path d={`M${TX4 + 5 * U4 + 40} 900C${TX4 + 5 * U4 + 150} 820 ${TX4 + 5 * U4 + 150} ${yA + 60} ${TX4 + 5 * U4 + 40} ${yA}`} stroke="#ff9a1e" strokeWidth={10} fill="none" strokeDasharray="18 14" strokeDashoffset={-t * 40} opacity={split} strokeLinecap="round" />
          )}
        </Layer>
      </Room>
      <Card t={t} a={four - 0.1} x={proj(v, TX4 + 3 * U4, 0)[0]} y={Math.max(90, proj(v, 0, yA - 130)[1])} s={58}>
        4 beats left
      </Card>
      <Card t={t} a={three - 0.1} x={proj(v, TX4 + 3.5 * U4, 0)[0]} y={proj(v, 0, yB + 125)[1]} s={58}>
        3 beats left
      </Card>
    </g>
  );
};

/* 5  So the rhythms of five are the rhythms of four, plus the rhythms of three. Five plus three is eight. No tapping needed. */
const U5 = 62;
const S5: React.FC<T> = ({t}) => {
  const r1 = wd(5, 'rhythms'),
    four = wd(5, 'four'),
    plus = wd(5, 'plus'),
    three = wd(5, 'three'),
    F = wd(5, 'five', 2),
    P = wd(5, 'plus', 2),
    Th = wd(5, 'three', 2),
    eight = wd(5, 'eight'),
    no = wd(5, 'No');
  const merge = pr(t, eight - 0.45, eight, eio);
  const v = knock(fly(t, [[L(5) - 0.4, 760, 580, 1.1], [four, 700, 560, 1.2], [plus, 1200, 560, 1.22], [three + 0.3, 1220, 560, 1.2], [F - 0.1, 980, 560, 1.0], [eight, 900, 580, 1.06], [no, 1000, 580, 1.04], [LE(5) + 0.5, 1020, 570, 1.08]]), t, eight, 16);
  const A = comps(4),
    B = comps(3);
  // where each tray of five sits: before the merge in two groups, after it in one column
  const pos = (g: number, j: number): [number, number] => {
    const k = g === 0 ? j : 5 + j,
      gx = g === 0 ? 470 : 1150,
      gy = 330 + j * 92 + (g === 1 ? 0 : 0);
    return [mix(gx, 470, merge), mix(gy, 250 + k * 84, merge)];
  };
  const cascade = (k: number) => (t - (eight + 0.6) - k * 0.18) / 0.14;
  return (
    <g>
      <Paint />
      <Room t={t} v={v} bob={t > no ? beatOf(t, no) : 0} sing={t > no ? 1 : 0}>
        <Layer v={v}>
          {A.map((r, j) => {
            const [x, y] = pos(0, j);
            return <Tray key={'a' + j} x={x} y={y} u={U5} r={[1, ...r]} n={5} drop0={(t - four - j * 0.07) / 0.3} s={popIn(t, r1 + j * 0.1)} hl={[0, 1]} hlo={t < four ? pr(t, r1 + 0.4, r1 + 0.8) : 1 - pr(t, four, four + 0.4)} play={cascade(j)} />;
          })}
          {B.map((r, j) => {
            const [x, y] = pos(1, j);
            return <Tray key={'b' + j} x={x} y={y} u={U5} r={[2, ...r]} n={5} drop0={(t - three - j * 0.07) / 0.3} s={popIn(t, plus + j * 0.1)} hl={[0, 2]} hlo={t < three ? pr(t, plus + 0.4, plus + 0.8) : 1 - pr(t, three, three + 0.4)} play={cascade(5 + j)} />;
          })}
          <Foot x={980} y={1058} w={280} />
          {t < no - 0.1 ? (
            <Kid t={t} id="clap" x={980} y={1060} gh={620} mood={t > eight ? 'happy2' : 'calm'} lx={t < plus ? -0.8 : t < F ? 0.8 : -0.5} ly={-0.3} />
          ) : (
            <Kid t={t} id="dance" x={980} y={1058 - Math.abs(sn(t, 1.24)) * 16} gh={620} mood="laugh" a={sn(t, 1.24) * 3} />
          )}
        </Layer>
      </Room>
      <Medal t={t} a={F} b={eight - 0.2} x={proj(v, 470 - 120, 0)[0]} y={proj(v, 0, 330 + 2 * 92)[1]} n={5} s={0.8} c={GOLD} />
      <Medal t={t} a={Th} b={eight - 0.2} x={proj(v, 1150 + 5 * U5 + 130, 0)[0]} y={proj(v, 0, 330 + 92)[1]} n={3} s={0.8} />
      <Pop t={t} a={P} b={eight - 0.2} x={proj(v, 970, 0)[0]} y={proj(v, 0, 330)[1]} s={170} c={GOLD}>
        +
      </Pop>
      <Medal t={t} a={eight} x={proj(v, 1010, 0)[0]} y={proj(v, 0, 300)[1]} n={8} s={1.3} c="#3fae4a" />
      <Card t={t} a={no} x={1460} y={420} s={58} r={3}>
        no tapping!
      </Card>
    </g>
  );
};

/* 6  And it never stops. Each number is the two before it, added together. One, two, three, five, eight, thirteen, twenty-one, thirty-four. */
const U6 = 22,
  G6 = 1000;
const bx = (i: number) => 330 + i * 175;
const COUNT: [string, number][] = [['One', 1], ['two', 2], ['three', 1], ['five', 1], ['eight', 1], ['thirteen', 1], ['twentyone', 1], ['thirtyfour', 1]];
/** a block of n slabs: the lower `lo` slabs came from the block two back, the rest from the block one back */
const Block: React.FC<{x: number; n: number; lo: number; glow?: number; o?: number; w?: number; y?: number}> = ({x, n, lo, glow = 0, o = 1, w = 140, y = G6}) => (
  <g opacity={o}>
    <ellipse cx={x + 10} cy={y + 4} rx={w * 0.6} ry={12} fill="#7a2a40" opacity={0.25} />
    {glow > 0 && <Glow x={x} y={y - (n * U6) / 2} r={w + n * U6 * 0.6} c="#fff2a0" o={glow} />}
    {[...Array(n)].map((_, k) => {
      const low = k < lo,
        yy = y - (k + 1) * U6;
      return (
        <g key={k}>
          <rect x={x - w / 2} y={yy} width={w} height={U6} rx={7} fill={low ? 'url(#eL)' : 'url(#eS)'} stroke={INK} strokeWidth={3} />
          <rect x={x - w / 2 + 10} y={yy + 4} width={w - 40} height={4} rx={2} fill="#fff" opacity={0.55} />
        </g>
      );
    })}
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const never = wd(6, 'never'),
    each = wd(6, 'Each'),
    two = wd(6, 'two'),
    added = wd(6, 'added'),
    tog = wd(6, 'together');
  const cw = COUNT.map(([w, k]) => wd(6, w, k));
  // when block i first stands: the first five on "never stops", 13 while "added together", 21 and 34 on their words
  const born = (i: number) => (i < 5 ? never - 0.3 + i * 0.22 : i === 5 ? tog + 0.1 : cw[i] - 0.05);
  const fly2 = (i: number) => (i === 5 ? added - 0.2 : cw[i] - 0.5); // when the two copies take off to build block i
  // the girl: on the floor, then a hop onto each block as it is counted
  const top = (i: number): [number, number] => [bx(i), G6 - FIB[i] * U6];
  let gx = 150,
    gy = G6,
    air = 0;
  for (let i = 0; i < 8; i++) {
    const a = cw[i] - 0.36,
      b = cw[i];
    if (t >= b) [gx, gy] = top(i);
    else if (t > a) {
      const [x0, y0] = i ? top(i - 1) : [150, G6],
        [x1, y1] = top(i),
        q = (t - a) / (b - a);
      gx = mix(x0, x1, q);
      gy = mix(y0, y1, q) - Math.sin(q * Math.PI) * 110;
      air = 1;
      break;
    }
  }
  const v = knock(
    fly(t, [
      [L(6) - 0.4, 820, 640, 1.08],
      [each - 0.3, 760, 700, 1.15],
      [two, 850, 800, 1.55],
      [tog + 0.4, 900, 760, 1.4],
      [cw[0] - 0.2, 420, 860, 1.5],
      [cw[3], 860, 760, 1.3],
      [cw[5], 1180, 600, 1.08],
      [cw[7], 1240, 480, 0.92],
      [LE(6) + 0.5, 1180, 500, 0.9],
    ]),
    t,
    cw[7],
    10,
  );
  return (
    <g>
      <Paint />
      <Place id="stairs" v={v} d={0.35} />
      <Motes t={t} n={34} c="#fff6d8" o={0.7} r={4} />
      <Layer v={v}>
        <rect x={60} y={G6} width={1640} height={36} rx={18} fill="url(#eT)" stroke={INK} strokeWidth={5} />
        <rect x={80} y={G6 + 6} width={1600} height={6} rx={3} fill="#fff" opacity={0.6} />
        {FIB.map((n, i) => {
          const b = born(i);
          if (t < b - 0.6) return null;
          const lo = i >= 2 ? FIB[i - 2] : 0,
            lit = t > cw[i] ? Math.max(0.35, 1 - (t - cw[i]) / 0.6) : 0,
            hop = t > cw[i] && t < cw[i] + 0.3 ? Math.sin(((t - cw[i]) / 0.3) * Math.PI) * 8 : 0;
          if (i < 5) {
            const s = popIn(t, b, 0.35);
            return (
              <g key={i} transform={`translate(${bx(i)} ${G6 + hop}) scale(1 ${Math.max(0.001, s)}) translate(${-bx(i)} ${-G6})`}>
                <Block x={bx(i)} n={n} lo={lo} glow={lit} />
              </g>
            );
          }
          // built from the two blocks before it: block i-1 lands first, then block i-2 drops on top of it
          const f = fly2(i),
            q1 = pr(t, f, f + 0.35, eio),
            q2 = pr(t, f + 0.15, f + 0.5, eio);
          if (t < f + 0.5) {
            const n1 = FIB[i - 1],
              n2 = FIB[i - 2];
            return (
              <g key={i}>
                <g transform={`translate(${mix(bx(i - 1), bx(i), q1)} ${-Math.sin(q1 * Math.PI) * 140})`}>
                  <Block x={0} n={n1} lo={0} glow={0.5} o={0.85 + 0.15 * q1} />
                </g>
                <g transform={`translate(${mix(bx(i - 2), bx(i), q2)} ${-Math.sin(q2 * Math.PI) * 220 - n1 * U6 * q2})`}>
                  <Block x={0} n={n2} lo={n2} glow={0.5} o={0.85 + 0.15 * q2} />
                </g>
              </g>
            );
          }
          return (
            <g key={i} transform={`translate(0 ${hop})`}>
              <Block x={bx(i)} n={n} lo={lo} glow={Math.max(lit, t < f + 0.9 ? 1 - (t - f - 0.5) / 0.4 : 0)} />
            </g>
          );
        })}
        {t > cw[7] + 0.1 && <Daisy t={t} x={bx(7)} y={G6 - 34 * U6 - 190} r={130} n={34} open={pr(t, cw[7] + 0.1, cw[7] + 0.9, back)} spin={(t - cw[7]) * 8} glow={0.6} />}
        {/* the girl hops up, one block per number */}
        <ellipse cx={gx} cy={gy} rx={70 * (air ? 0.6 : 1)} ry={9} fill="#3a1a08" opacity={0.25} />
        {t < cw[0] - 0.36 ? (
          <Kid t={t} id="clap" x={gx} y={gy} gh={300} mood={t > each ? 'happy2' : 'calm'} lx={0.8} ly={-0.2} />
        ) : (
          <Kid t={t} id="dance" x={gx} y={gy} gh={300} mood="laugh" a={air ? -6 : sn(t, 1.2) * 2} />
        )}
      </Layer>
      {/* the sums, during the rule */}
      <Card t={t} a={added - 0.1} b={cw[0] - 0.3} x={proj(v, bx(5), 0)[0]} y={Math.max(110, proj(v, 0, G6 - 13 * U6 - 110)[1])} s={64}>
        5 + 8 = 13
      </Card>
      {FIB.map((n, i) => (
        <Medal key={i} t={t} a={cw[i]} x={proj(v, bx(i) + (i === 7 ? 190 : 0), 0)[0]} y={Math.max(80, proj(v, 0, G6 - n * U6 - (i === 7 ? 120 : mix(380, 80, pr(t, cw[7], cw[7] + 0.7))))[1])} n={n} s={0.62} />
      ))}
      <Pop t={t} a={never} b={each} x={960} y={180} s={100} c={GOLD}>
        never stops
      </Pop>
    </g>
  );
};

/* 7  The scholar Virahanka wrote down this rule around the year seven hundred. And of course, he wrote it as a poem. */
const S7: React.FC<T> = ({t}) => {
  const vir = wd(7, 'Virahanka'),
    rule = wd(7, 'rule'),
    seven = wd(7, 'seven'),
    course = wd(7, 'course'),
    poem = wd(7, 'poem');
  const stand = course - 0.1;
  const v = fly(t, [[L(7) - 0.4, 1060, 560, 1.06], [vir, 1140, 640, 1.18], [rule, 1200, 680, 1.28], [seven + 0.3, 1180, 650, 1.22], [stand, 1250, 650, 1.3], [stand + 0.6, 1150, 560, 1.32], [poem, 1060, 520, 1.4], [LE(7) + 0.5, 1020, 520, 1.45]]);
  const PX = 1340,
    PY = 1066,
    PH = 640;
  const [lx, ly] = at('poet', PX, PY, PH, 690, 745);
  const IX = 1360,
    IY = 1066,
    IH = 760;
  const [fx, fy] = at('idea', IX, IY, IH, 62, 128);
  return (
    <g>
      <Paint />
      <Place id="scholar" v={v} d={0.45} />
      <Shafts t={t} x={1150} y={-80} a={18} n={6} o={0.22} />
      <Motes t={t} n={34} c="#fff2c0" o={0.65} r={4} />
      <Layer v={v}>
        <Foot x={t < stand ? PX + 20 : IX} y={PY - 4} w={t < stand ? 520 : 300} />
        {t < stand ? (
          <g>
            <Kid t={t} id="poet" x={PX} y={PY + sn(t, 3) * 1.5} gh={PH} mood={t > rule ? 'happy2' : 'calm'} lx={0.5} ly={0.9} />
            <Glow x={lx} y={ly} r={150 + 20 * sn(t, 0.8)} c="#fff0a0" o={pr(t, rule - 0.4, rule + 0.2)} />
            <Sparks t={t} n={5} x={at('poet', PX, PY, PH, 632, 752)[0] - 30} y={at('poet', PX, PY, PH, 632, 752)[1] - 30} w={60} h={50} r={12} c="#fff6c0" seed={5} />
          </g>
        ) : (
          <g>
            <Kid t={t} id="idea" x={IX} y={IY} gh={IH} mood="laugh" a={sn(t, 1.6) * 1.2} />
            <Spark x={fx} y={fy - 20} r={40 * popIn(t, stand)} c="#fff6a0" />
          </g>
        )}
        {/* the rule rises from the leaf: each number from the two before */}
        {FIB.slice(0, 6).map((n, i) => {
          const a = rule + i * 0.16,
            q = pr(t, a, a + 0.7, eo),
            out = pr(t, stand - 0.45, stand - 0.05);
          if (t < a) return null;
          const x = mix(lx, 640 + i * 105, q),
            y = mix(ly, 600 - Math.sin((i / 5) * Math.PI) * 60, q) + sn(t, 2, i * 0.2) * 8;
          return (
            <g key={i} opacity={1 - out} transform={`translate(${x} ${y}) scale(${0.45 * q})`}>
              <Medal t={t} a={-9} x={0} y={0} n={n} c={i % 2 ? RASP : '#f0a020'} />
            </g>
          );
        })}
        {/* the verse: a palm leaf, with the beats of each line above it */}
        {t > stand && (
          <g transform={`translate(${880} ${470}) scale(${0.9 * popIn(t, stand + 0.2, 0.5)}) rotate(${sn(t, 3.6) * 1.5 - 3})`}>
            <PalmLeaf t={t} x={0} y={0} w={640} h={120} p={pr(t, stand + 0.3, poem + 0.3, lin)} lines={3} glow={0.5} />
            {VERSE.slice(0, 13).map((k, i) => {
              let x0 = 0;
              for (let j = 0; j < i; j++) x0 += VERSE[j];
              const a = stand + 0.4 + i * 0.12;
              return <Bead key={i} x={-300 + x0 * 30} y={-110 - (t > poem && Math.floor((t - poem) / 0.31) % 13 === i ? 10 : 0)} u={30} k={k} glow={t > poem ? 0.4 : 0.15} o={popIn(t, a)} />;
            })}
          </g>
        )}
      </Layer>
      <Plate t={t} x={560} y={mix(-200, 150, pr(t, vir - 0.25, vir + 0.35, back))} w={480} s={62} swing={sn(t, 1.9) * 2} cord={80}>
        Virahanka
      </Plate>
      <Year t={t} a={seven} x={1580} y={880} n="c. 700 CE" s={0.75} />
    </g>
  );
};

/* a small merchant ship with a wake */
const Ship: React.FC<{t: number; x: number; y: number; s?: number; go?: number}> = ({t, x, y, s = 1, go = 1}) => (
  <g transform={`translate(${x} ${y + sn(t, 1.6) * 4}) scale(${s})`}>
    {[0, 1, 2].map((k) => (
      <path key={k} d={`M${120 + k * 60} ${22 + k * 4}q30 ${6 + k * 3} ${70 + k * 30} 0`} stroke="#fff" strokeWidth={6 - k * 1.5} fill="none" strokeLinecap="round" opacity={go * (0.8 - k * 0.22) * (0.6 + 0.4 * Math.abs(sn(t, 0.7, k * 0.3)))} />
    ))}
    <g transform={`rotate(${sn(t, 2.2) * 2})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <ellipse cx={0} cy={30} rx={150} ry={12} fill="#1d4f7a" opacity={0.35} stroke="none" />
      <path d="M-30 -10V-250M60 -10V-200" strokeWidth={8} />
      <path d={`M-26 -240Q${40 + sn(t, 1.4) * 6} -180 ${20 + sn(t, 1.4) * 6} -50H-26Z`} fill="url(#eT)" />
      <path d={`M-34 -230Q${-100 + sn(t, 1.4) * 4} -170 ${-84 + sn(t, 1.4) * 4} -60H-34Z`} fill="url(#eT)" />
      <path d={`M64 -190Q${120 + sn(t, 1.3) * 5} -140 ${108 + sn(t, 1.3) * 5} -50H64Z`} fill="url(#eT)" />
      <path d="M-24 -170Q14 -150 16 -120H-24Z" fill="#c8325f" opacity={0.85} strokeWidth={0} />
      <path d={`M-30 -250L${10 + sn(t, 0.6) * 5} -240L-30 -230Z`} fill={RASP} />
      <path d="M-160 -26H170Q160 10 120 30H-120Q-150 8 -160 -26Z" fill="url(#eWood)" />
      <path d="M-150 -14H160" stroke="#f0c070" strokeWidth={4} />
      {[-90, -40, 10, 60, 110].map((cx) => (
        <circle key={cx} cx={cx} cy={4} r={7} fill="#3a1a08" strokeWidth={2.5} />
      ))}
    </g>
  </g>
);

/* 8  Five hundred years later, an Italian mathematician wrote about the same numbers. His name was Fibonacci. Guess whose name they got. */
const S8: React.FC<T> = ({t}) => {
  const five = wd(8, 'Five'),
    later = wd(8, 'later'),
    ital = wd(8, 'Italian'),
    same = wd(8, 'same'),
    fib = wd(8, 'Fibonacci'),
    guess = wd(8, 'Guess'),
    got = wd(8, 'got');
  const v = fly(t, [[L(8) - 0.4, 1500, 600, 1.2], [later, 1250, 640, 1.12], [ital, 820, 640, 1.18], [same, 860, 600, 1.22], [fib, 1000, 560, 1.1], [got, 1000, 540, 1.06], [LE(8) + 0.5, 980, 540, 1.1]]);
  const year = Math.round(mix(700, 1202, pr(t, five - 0.2, later + 0.6, eio)));
  const IX = 640,
    IY = 1060,
    IH = 740;
  const [bx0, by0] = at('italian', IX, IY, IH, 470, 470);
  const plate = pr(t, fib - 0.2, fib + 0.4, back),
    vk = pr(t, got - 0.35, got + 0.25, back);
  return (
    <g>
      <Paint />
      <Place id="pisa" v={v} d={0.5}>
        <Ship t={t} x={mix(2200, 1430, pr(t, L(8) - 0.3, ital, eo))} y={930} s={0.85} go={1 - pr(t, ital - 0.5, ital + 0.5)} />
      </Place>
      <Motes t={t} n={24} c="#ffffff" o={0.5} r={3.5} />
      <Layer v={v}>
        {t > ital - 0.4 && (
          <g transform={`translate(${mix(-260, 0, pr(t, ital - 0.4, ital + 0.4, eo))} 0)`}>
            <Foot x={IX} y={IY - 4} w={320} />
            <Kid t={t} id="italian" x={IX} y={IY - (t < ital + 0.4 ? Math.abs(Math.sin((t - ital) * 9)) * 12 : 0)} gh={IH} a={sn(t, 2.4) * 1.2} mood={t > got ? 'shock' : t > guess ? 'sly' : 'happy2'} lx={t > got ? 0.9 : 0.6} ly={t > fib ? -0.4 : 0.2} seed={0.7} />
            {/* the same numbers fly out of his book */}
            {FIB.slice(0, 6).map((n, i) => {
              const a = same - 0.3 + i * 0.13,
                q = pr(t, a, a + 0.8, eo);
              if (t < a) return null;
              const x = mix(bx0, 860 + i * 125, q),
                y = mix(by0, 520 - Math.sin((i / 5) * Math.PI) * 70, q) + sn(t, 2.1, i * 0.3) * 8;
              return (
                <g key={i} transform={`translate(${x} ${y}) scale(${0.42 * q})`}>
                  <Medal t={t} a={-9} x={0} y={0} n={n} c={i % 2 ? RASP : '#3f7fd0'} />
                </g>
              );
            })}
          </g>
        )}
      </Layer>
      <Year t={t} a={five - 0.2} b={ital + 0.2} x={1240} y={190} n={year + ' CE'} s={0.9} />
      {plate > 0 && (
        <g>
          <Plate t={t} x={1160 + vk * 170} y={mix(-260, 170, plate)} w={640} s={60} swing={sn(t, 1.7) * 2.5 * (1 - vk * 0.6)} cord={90} shine={pr(t, guess, guess + 0.8, lin)}>
            Fibonacci numbers
          </Plate>
          {vk > 0 && (
            <Plate t={t} x={mix(-300, 1160 + 170 - 320 - 200, vk)} y={170} w={400} s={60} swing={(1 - vk) * -10 + sn(t, 1.7) * 1.5} cord={90} c="url(#eL)" shine={pr(t, got + 0.3, got + 1.1, lin)}>
              Virahanka–
            </Plate>
          )}
        </g>
      )}
    </g>
  );
};

/* a bee that counts petals */
const Bee: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean}> = ({t, x, y, s = 1, flip}) => {
  const f = Math.abs(Math.sin(t * 40));
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
      <ellipse cx={-6} cy={-20} rx={14} ry={22 * f + 4} fill="#eaf6ff" opacity={0.85} transform="rotate(-20 -6 -20)" />
      <ellipse cx={8} cy={-20} rx={12} ry={18 * f + 4} fill="#eaf6ff" opacity={0.85} transform="rotate(20 8 -20)" />
      <ellipse cx={0} cy={0} rx={26} ry={19} fill="url(#eS)" />
      <path d="M-8 -17Q-12 0 -8 17M6 -18Q2 0 6 18" stroke="#3a1a08" strokeWidth={6} fill="none" />
      <circle cx={26} cy={-4} r={13} fill="#3a2a20" />
      <circle cx={30} cy={-7} r={4} fill="#fff" strokeWidth={0} />
      <path d="M30 -16Q36 -30 44 -30M24 -16Q24 -32 30 -34" fill="none" strokeWidth={3} />
      <path d="M-26 0L-36 2L-26 5Z" fill="#3a1a08" />
    </g>
  );
};

/* 9  Now step into the garden, and count the petals on a daisy. Very often there are thirteen. Or twenty-one. Or thirty-four. */
const MEADOW = [
  {n: 13, x: 430, y: 560, r: 190, w: 'thirteen'},
  {n: 21, x: 960, y: 470, r: 215, w: 'twentyone'},
  {n: 34, x: 1490, y: 560, r: 205, w: 'thirtyfour'},
];
const S9: React.FC<T> = ({t}) => {
  const step = wd(9, 'step'),
    count = wd(9, 'count'),
    dive = wd(9, 'daisy') - 0.1;
  const ends = MEADOW.map((m) => wd(9, m.w));
  const starts = [dive + 0.5, ends[0] + 0.08, ends[1] + 0.06];
  const lit = (k: number) => cl((t - starts[k]) / (ends[k] - 0.05 - starts[k])) * MEADOW[k].n;
  // shot A: the girl steps into the garden and kneels by a daisy
  const [hx, hy] = at('kneel', GX, GY, GH, 700, 822);
  const DX = hx + 70,
    DY = hy - 95;
  const walk = pr(t, L(9) - 0.3, step + 0.6, eo);
  const va = fly(t, [[L(9) - 0.4, 900, 640, 1.02], [step + 0.5, 930, 720, 1.15], [count, DX - 80, DY + 20, 1.9], [dive + 0.1, DX, DY, 7]]);
  const ip = pr(t, dive - 0.15, dive + 0.5, ei);
  const [ix, iy] = proj(va, DX, DY);
  // shot B: the meadow, three daisies counted one after another
  const vb = fly(t, [[dive, 430, 600, 1.55], [starts[1] - 0.1, 470, 590, 1.45], [starts[1] + 0.3, 960, 530, 1.38], [starts[2] + 0.2, 1480, 600, 1.38], [ends[2] + 0.3, 1300, 580, 1.15], [LE(9) + 0.5, 960, 560, 1.02]]);
  // the bee sits on the petal being counted
  let bk = 0;
  for (let k = 0; k < 3; k++) if (t > starts[k]) bk = k;
  const m = MEADOW[bk],
    pi = Math.min(m.n - 1, Math.floor(lit(bk))),
    g = ((pi * 360) / m.n) * (Math.PI / 180),
    bxp = m.x + Math.sin(g) * m.r * 0.95,
    byp = m.y - Math.cos(g) * m.r * 0.95 - 30;
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <g>
          <Place id="garden" v={va} d={0.5} />
          <Motes t={t} n={28} c="#fff7c8" o={0.6} r={4} />
          <Layer v={va}>
            <g transform={`translate(${mix(-500, 0, walk)} ${t < step + 0.6 ? -Math.abs(Math.sin((t - L(9)) * 7)) * 20 * (1 - walk) : 0})`}>
              <Foot x={GX + 10} y={GY - 4} w={420} />
              <Kid t={t} id="kneel" x={GX} y={GY} gh={GH} mood={t > count ? 'happy2' : 'happy'} lx={0.7} ly={0.3} seed={0.2} />
            </g>
            <Daisy t={t} x={DX} y={DY} r={78} n={13} stem={GY - DY - 8} seed={0.4} />
          </Layer>
        </g>
      )}
      <Iris id="i9" x={ix} y={iy} p={ip}>
        <Place id="daisies" v={vb} d={0.4} />
        <Shafts t={t} x={700} y={-120} a={-20} n={6} o={0.18} />
        <Motes t={t} n={30} c="#ffffff" o={0.6} r={4} />
        <Layer v={vb}>
          {MEADOW.map((d, k) => (
            <Daisy key={k} t={t} x={d.x} y={d.y} r={d.r} n={d.n} lit={lit(k)} stem={1200 - d.y} seed={k * 0.3} glow={t > ends[k] ? 0.5 * Math.max(0.3, 1 - (t - ends[k]) / 0.8) : 0} />
          ))}
          {t > starts[0] - 0.4 && <Bee t={t} x={bxp + sn(t, 0.4) * 6} y={byp + sn(t, 0.3) * 6} s={1.1} flip={Math.sin(g) < 0} />}
        </Layer>
        {MEADOW.map((d, k) =>
          t > starts[k] ? (
            <Medal key={k} t={t} a={starts[k]} x={proj(vb, d.x, 0)[0]} y={proj(vb, 0, d.y + d.r + 130)[1]} n={Math.max(1, Math.ceil(lit(k) - 0.01))} s={t > ends[k] ? 0.9 + 0.2 * Math.max(0, 1 - (t - ends[k]) / 0.4) : 0.75} c={t > ends[k] ? '#3fae4a' : RASP} />
          ) : null,
        )}
      </Iris>
    </g>
  );
};

/* 10  The daisy has never heard a poem. The poem says nothing about daisies. And yet the same numbers live in both. */
const S10: React.FC<T> = ({t}) => {
  const heard = wd(10, 'heard'),
    poemW = wd(10, 'poem', 2),
    nothing = wd(10, 'nothing'),
    daisies = wd(10, 'daisies'),
    yet = wd(10, 'yet'),
    same = wd(10, 'same'),
    both = wd(10, 'both');
  const v = fly(t, [[L(10) - 0.4, 1240, 560, 1.3], [heard, 1300, 540, 1.38], [poemW - 0.2, 640, 560, 1.32], [daisies, 620, 540, 1.38], [yet - 0.2, 960, 520, 1.0], [both, 960, 520, 1.02], [LE(10) + 0.5, 960, 520, 1.06]]);
  const DX = 1380,
    DY = 520,
    LX = 560,
    LY = 520;
  const rows = pr(t, same - 0.6, same, eio);
  return (
    <g>
      <Paint />
      <Place id="night" v={v} d={0.45} />
      <Motes t={t} n={46} c="#fff3a0" o={0.85} r={4} vx={6} vy={-8} />
      <Layer v={v}>
        {/* the daisy, asleep and deaf to poetry */}
        <Daisy t={t} x={DX} y={DY} r={230} n={21} stem={600} face={t > both ? 'happy2' : t > yet ? 'shock' : 'calm'} shut={t < yet ? 1 : 0} lx={t > yet ? -0.6 : 0} ly={t > yet ? 0.6 : 0} glow={0.5 + 0.2 * sn(t, 2)} seed={0.6} />
        {t < yet && (
          <g>
            <rect x={DX - 60} y={DY - 30} width={120} height={0} />
            {[0, 1, 2].map((k) => {
              const q = ((t - L(10)) * 0.8 + k / 3) % 1;
              return (
                <text key={k} x={DX + 90 + q * 120} y={DY - 120 - q * 160} fontFamily="inherit" fontWeight={800} fontSize={40 + q * 30} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke" opacity={Math.sin(q * Math.PI)}>
                  z
                </text>
              );
            })}
          </g>
        )}
        {/* the poem: beads float out of the leaf and past the daisy, unheard */}
        <PalmLeaf t={t} x={LX} y={LY + sn(t, 3) * 8} w={520} h={110} a={-4 + sn(t, 4) * 2} glow={0.5} />
        {VERSE.slice(0, 12).map((k, i) => {
          const q = ((t - L(10)) * 0.22 + i / 12) % 1;
          return t < yet ? <Bead key={i} x={mix(LX + 200, DX - 60, q)} y={LY - 140 - Math.sin(q * Math.PI) * 120 + sn(t, 1.3, i * 0.2) * 14} u={34} k={k} glow={0.5} o={Math.sin(q * Math.PI) * (1 - pr(t, yet - 0.4, yet))} /> : null;
        })}
        {/* no daisies in the poem */}
        {t > daisies - 0.3 && t < yet + 0.2 && (
          <g transform={`translate(${LX + 330} ${LY - 120}) scale(${1.3 * popIn(t, daisies - 0.3) * (1 - pr(t, yet - 0.1, yet + 0.2))})`}>
            <circle r={78} fill="url(#eT)" stroke={INK} strokeWidth={5} />
            <Daisy t={t} x={0} y={0} r={56} n={13} sway={0} />
            <path d="M-62 -62L62 62M62 -62L-62 62" stroke="#e8336e" strokeWidth={18} strokeLinecap="round" />
          </g>
        )}
      </Layer>
      {/* the same numbers, from both */}
      {t > same - 0.6 &&
        FIB.map((n, i) => {
          const x = 330 + i * 180,
            p = pr(t, same - 0.6 + i * 0.06, same + i * 0.06, eo),
            [sx, sy] = proj(v, LX, LY - 60),
            [dx, dy] = proj(v, DX, DY);
          const link = pr(t, both - 0.2 + i * 0.05, both + 0.2 + i * 0.05);
          return (
            <g key={i}>
              {link > 0 && <rect x={x - 6} y={790} width={12} height={110 * link} rx={6} fill="#fff6a0" opacity={0.9} />}
              {link > 0 && <Glow x={x} y={845} r={70} c="#fff6a0" o={link * 0.8} />}
              <g transform={`translate(${mix(sx, x, p)} ${mix(sy, 780, p)}) scale(${0.5 * p})`}>
                <Medal t={t} a={-9} x={0} y={0} n={n} c="#e8a010" />
              </g>
              <g transform={`translate(${mix(dx, x, p)} ${mix(dy, 920, p)}) scale(${0.5 * p})`}>
                <Medal t={t} a={-9} x={0} y={0} n={n} c="#ffffff" />
              </g>
            </g>
          );
        })}
      {t > same - 0.3 && (
        <g opacity={rows}>
          <g transform={`translate(150 780) scale(${0.9})`}>
            <Bead x={-40} y={0} u={40} k={1} />
            <Bead x={0} y={0} u={40} k={2} />
          </g>
          <g transform="translate(160 920)">
            <Daisy t={t} x={0} y={0} r={44} n={13} sway={0.5} />
          </g>
        </g>
      )}
    </g>
  );
};

/* 11  So how many rhythms fit into eight beats? You do not have to try them all. Thirty-four. One for every petal on this flower. */
const F8 = comps(8),
  CX11 = 700,
  CY11 = 525,
  R0 = 165,
  U11 = 30;
const S11: React.FC<T> = ({t}) => {
  const so = wd(11, 'So'),
    eight = wd(11, 'eight'),
    beats = wd(11, 'beats'),
    you = wd(11, 'You'),
    all = wd(11, 'all'),
    tf = wd(11, 'Thirtyfour'),
    one = wd(11, 'One'),
    petal = wd(11, 'petal'),
    flower = wd(11, 'flower'),
    end = LE(11);
  const claps = [...Array(8)].map((_, i) => eight - 0.55 + i * 0.12);
  const rise = (j: number) => you - 0.1 + j * 0.055; // tray j rises
  const ring = (j: number) => one - 0.55 + j * 0.014; // tray j flies into the ring
  const morph = (j: number) => petal - 0.5 + ((j * 7) % 34) * 0.025; // tray j turns into a petal
  const v = knock(
    fly(t, [
      [L(11) - 0.4, 960, 620, 1.18],
      [eight, 960, 760, 1.3],
      [beats + 0.3, 960, 700, 1.15],
      [you + 0.3, 960, 560, 1.0],
      [tf, 960, 540, 1.0],
      [one, 900, 540, 1.0],
      [flower, 920, 540, 1.0],
      [end + 3, 930, 540, 1.03],
      [end + 8, 940, 540, 1.05],
    ]),
    t,
    tf,
    12,
  );
  const lit = pr(t, so - 0.2, so + 0.8);
  const count = Math.min(34, F8.reduce((n, _, j) => n + (t > rise(j) + 0.2 ? 1 : 0), 0));
  const spin = t > one ? (t - one) * 3 : 0;
  const pulse = (j: number) => (t > end ? Math.max(0, Math.sin(((t - end) * 1.6 - j / 34) * Math.PI * 2)) : 0);
  const GXX = t < one ? 960 : 1540;
  return (
    <g>
      <Paint />
      <Place id="hall" v={v} d={0.4} />
      <Lit id="hall" v={v} d={0.4} x={960} y={900} r={1600} on={lit} />
      <Motes t={t} n={40} c="#ffe9a0" o={0.7} r={4} />
      <Layer v={v}>
        {/* the eight beats on the stage floor */}
        {claps.map((c, i) => {
          const on = t > c ? (t < one ? Math.max(0.4, 1 - (t - c) / 0.4) : 0.4 * (1 - pr(t, one, one + 0.6))) : 0;
          return on > 0 ? (
            <g key={i} opacity={cl(on * 1.6)}>
              <Glow x={960 + (i - 3.5) * 150} y={1010} r={90} c="#fff3a0" o={on} />
              <ellipse cx={960 + (i - 3.5) * 150} cy={1010} rx={60} ry={17} fill="url(#eS)" stroke={INK} strokeWidth={3} />
            </g>
          ) : null;
        })}
        {/* thirty-four trays: up like organ pipes, round into a ring, open into petals */}
        {F8.map((r, j) => {
          if (t < rise(j)) return null;
          const s = popIn(t, rise(j), 0.4),
            q = pr(t, ring(j), ring(j) + 0.9, eio),
            m = pr(t, morph(j), morph(j) + 0.6, eio),
            e = (j - 16.5) / 16.5,
            ox = 236 + j * 44,
            oy = 820 - (1 - e * e) * 170,
            g = (j * 360) / 34 + spin,
            gr = (g * Math.PI) / 180,
            rx = CX11 + Math.sin(gr) * R0,
            ry = CY11 - Math.cos(gr) * R0,
            x = mix(ox, rx, q),
            y = mix(oy + (1 - s) * 200, ry, q) - Math.sin(q * Math.PI) * 120,
            ang = mix(0, g, q),
            L1 = 8 * U11 + 8,
            grow = mix(0, 70, m);
          return (
            <g key={j} transform={`translate(${x} ${y}) rotate(${ang})`}>
              {m < 1 && <Tray x={0} y={0} u={U11} r={r} a={-90} o={(1 - m) * cl(s * 2)} play={t < one ? (t - rise(j) - 0.4) * 9 : -9} />}
              {m > 0 && (
                <g transform={`translate(0 ${R0})`} opacity={cl(m * 1.5)}>
                  <Petal r0={R0 - 30} r1={R0 + L1 + grow} w={34} m={m} />
                  <path d={`M0 ${-R0 + 10}L0 ${-R0 - L1 * 0.8 - grow}`} stroke="#e8cfc0" strokeWidth={3} strokeLinecap="round" />
                  {pulse(j) > 0 && <Glow x={0} y={-R0 - L1 * 0.75} r={90} c="#ffd84a" o={pulse(j) * 0.7} />}
                </g>
              )}
              {m > 0 && m < 1 && <Glow x={0} y={-L1 / 2} r={70} c="#fff6c0" o={Math.sin(m * Math.PI)} />}
            </g>
          );
        })}
        {t > petal && <Rays x={CX11} y={CY11} n={18} r={1500} c="#fff3c0" o={0.16 * pr(t, petal, petal + 1)} a={t * 4} />}
        {t > petal + 0.15 && (
          <g transform={`translate(${CX11} ${CY11}) scale(${popIn(t, petal + 0.15, 0.6)}) rotate(${spin})`}>
            <circle cy={8} r={R0 * 0.82} fill="#3a1a08" opacity={0.2} />
            <circle r={R0 * 0.8} fill="url(#eY)" stroke={INK} strokeWidth={5} />
            {[...Array(90)].map((_, k) => {
              const q = Math.sqrt((k + 0.5) / 90) * R0 * 0.7,
                a = k * 2.39996;
              return <circle key={k} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={4.2} fill="#d67800" opacity={0.8} />;
            })}
            <ellipse cx={-40} cy={-50} rx={34} ry={16} fill="#fff" opacity={0.5} transform="rotate(-30 -40 -50)" />
          </g>
        )}
        {t > flower && <Glow x={CX11} y={CY11} r={700} c="#fff3c0" o={0.25 + 0.1 * sn(t, 2.5)} />}
        {/* the girl */}
        <Foot x={GXX} y={1046} w={300} />
        {t < one ? (
          <Kid t={t} id="clap" x={960} y={1050 + (claps.some((c) => t > c && t < c + 0.08) ? 3 : 0)} gh={600} mood={t > tf ? 'laugh' : t > you ? 'happy2' : 'calm'} lx={0} ly={t > you ? -0.8 : 0.3} />
        ) : (
          <g transform={`translate(${mix(-540, 0, pr(t, one - 0.2, one + 0.5, eo))} 0)`}>
            <Kid t={t} id="dance" x={1540} y={1046 - Math.abs(sn(t, 1.25)) * 18} gh={520} mood={t > flower ? 'laugh' : 'happy2'} a={sn(t, 1.25) * 3} lx={-0.8} ly={-0.4} />
          </g>
        )}
        {claps.map((c, i) => (
          <Clap key={i} t={t} a={c} x={at('clap', 960, 1050, 600, 393, 335)[0]} y={at('clap', 960, 1050, 600, 393, 335)[1]} s={0.6} />
        ))}
        {t > flower &&
          [...Array(9)].map((_, k) => {
            const q = ((t - flower) * 0.12 + rnd(k * 3)) % 1;
            return <path key={k} d="M0 -26C10 -18 10 18 0 26C-10 18 -10 -18 0 -26Z" fill="url(#eP)" stroke={INK} strokeWidth={2.5} opacity={Math.sin(q * Math.PI) * pr(t, flower, flower + 1)} transform={`translate(${150 + rnd(k) * 1100 + sn(t, 3 + k * 0.3, k * 0.2) * 60} ${-40 + q * 1150}) rotate(${(t - flower) * (40 + k * 9) + k * 40})`} />;
          })}
        <Sparks t={t} n={t > flower ? 14 : 0} x={CX11 - 560} y={CY11 - 560} w={1120} h={1000} seed={3} c="#fff6c0" r={18} />
      </Layer>
      {t > you && t < one + 0.4 && (
        <Medal t={t} a={you} b={one + 0.4} x={1600} y={210} n={count} s={t > tf ? 1.2 : 0.9} c={t >= tf ? '#3fae4a' : RASP} />
      )}
      <Pop t={t} a={eight - 0.2} b={you} x={1420} y={330} s={100} c={GOLD}>
        8 beats
      </Pop>
      {/* what to remember: the numbers, and both names */}
      {t > end + 0.8 &&
        FIB.map((n, i) => (
          <g key={i} transform={`translate(${1300 + (i % 4) * 130} ${i < 4 ? 250 : 370})`}>
            <Medal t={t} a={end + 0.8 + i * 0.16} x={0} y={0} n={n} s={0.62} c={i % 2 ? RASP : '#f0a020'} />
          </g>
        ))}
      {t > end + 2.4 && (
        <Plate t={t} x={1495} y={mix(-200, 80, pr(t, end + 2.4, end + 3.1, back))} w={780} s={44} swing={sn(t, 2.3) * 1.5} cord={70} shine={pr(t, end + 3.2, end + 4.2, lin)}>
          Virahanka–Fibonacci numbers
        </Plate>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd23a', 960, 540]},
  {C: S2, from: ['#fff6e2', 700, 900]},
  {C: S3, k: 'dis'},
  {C: S4, from: ['#fff38a', 1040, 900]},
  {C: S5, from: ['#fff38a', 600, 500]},
  {C: S6, from: ['#ffb21e', 960, 540]},
  {C: S7, k: 'dis'},
  {C: S8, from: ['#5fb8f0', 960, 540]},
  {C: S9, k: 'dis'},
  {C: S10, from: ['#2a2060', 960, 540]},
  {C: S11, from: ['#ffd23a', 960, 600]},
];
