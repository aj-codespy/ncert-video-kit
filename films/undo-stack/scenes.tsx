import React from 'react';
import {Confetti, Glow, L, LE, Motes, Pic, Place, Poof, Pop, Recap, Spark, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  BALLOONS, Badge, Balloon, Bracket, CHERRY, Card, Chair, Cloche, Clock, Counter, CurlArrow, Dust, Folk, GILT, Glass, Ground, Kitchen, LINE, MON, NAVY, NX, NXR, NY, Nothing, PH, PLUM, PRN, Paint, Pass, Phone, Photo, PileCard, PlateFace, PlateSide, Plates, Popper, Print, Printer, Seat, Shard, Stache, Study, TopFlag, Trolley, UNDO, Zoom, at, during, lin, onMon, plateAt, popIn, pushDown, type Edits, type Kind, type PlateMove,
} from './cast';

type S = React.FC<{t: number}>;
const AUNT = onMon(960, 300); // her face on the monitor
const ALL: Edits = {m: 1, b: 1, s: 1, f: 1};
const K = 0.77;

/* 0 — the first line: a photo, a moustache, a mistake */
const S0: S = ({t}) => {
  const hit = wd(0, 'moustache') + 0.14,
    out = wd(0, 'photo') - 0.35,
    up = wd(0, 'mistake') - 0.1,
    q = pr(t, hit - 0.75, hit, ei),
    sq = t > hit ? Math.exp(-(t - hit) * 6) * Math.sin((t - hit) * 26) : 0,
    look = during(t, hit + 0.35, hit + 1.15, 0.12);
  let v = fly(t, [[0, AUNT[0], AUNT[1] + 6, 5.4], [out, AUNT[0], AUNT[1], 6.1], [out + 0.9, 960, 540, 1.02], [LE(0) + 1, 930, 560, 1.1]], 0.5);
  v = knock(v, t, hit, 2.4, 0.35);
  const n = pr(t, up, up + 0.45, back);
  return (
    <g>
      <Paint />
      <Study
        t={t}
        v={v}
        photo={<Photo t={t} id="a0" e={{m: t > hit - 0.75 ? 1 : 0}} mx={(1 - q) * 330 + sn(t, 0.2) * 5 * (1 - q)} my={-(1 - q) * 150 - Math.sin(q * 3.14) * 90} ma={(1 - q) * 400} ms={1 + sq * 0.35} mood={t > hit ? 'stern' : 'calm'} ly={look} shut={during(t, 1.1, 1.35, 0.08)} />}
        behind={<Folk t={t} id="ninashock" x={1290} y={NY + (1 - n) * 720} k={K} mood="shock" lx={-0.8} ly={0.1} />}
      />
      <Poof t={t} a={hit} x={960} y={620} r={150} c="#fff6e0" n={9} />
    </g>
  );
};

/* the hall and its big screen */
const SCR: [number, number, number] = [965, 545, 860]; // middle and width
const BigScreen: React.FC<{t: number; id: string; e?: Edits; rise?: number; children?: any}> = ({t, id, e, rise = 1, children}) => {
  const [x, y, w] = SCR,
    h = (w * 9) / 16,
    k = w / 1920;
  return (
    <g>
      <rect x={x - w / 2 - 16} y={y - h / 2 - 4} width={w + 48} height={h + 40} rx={18} fill="#3a2a50" opacity={0.16} />
      <rect x={x - w / 2 - 20} y={y - h / 2 - 20} width={w + 40} height={h + 40} rx={16} fill="url(#uCase)" stroke={LINE} strokeWidth={6} />
      <clipPath id={'scr' + id}>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} />
      </clipPath>
      <g clipPath={`url(#scr${id})`}>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="#e9f4fa" />
        <path d={`M${x - w / 2 + ((t * 260) % (w * 2)) - 200} ${y - h / 2}h150l-240 ${h}h-150Z`} fill="#fff" opacity={0.75} />
        {e && (
          <g transform={`translate(${x} ${y + (1 - rise) * h * 1.05}) scale(${k}) translate(-960 -540)`}>
            <Photo t={t} id={id} e={e} />
          </g>
        )}
      </g>
      {children}
    </g>
  );
};
const Gold: React.FC<{t: number; x: number; y: number; a: number; n: string; seed: number}> = ({t, x, y, a, n, seed}) => (
  <Balloon x={x} y={y + sn(t, 2.6, seed) * 10} r={112} c="uYel" a={a} string={330}>
    <Txt x={0} y={52} s={140} c={NAVY}>
      {n}
    </Txt>
  </Balloon>
);
/* 1 — eighty, ten minutes, and an aunt who is not famous for laughing */
const S1: S = ({t}) => {
  const e80 = wd(1, 'eighty'),
    clk = wd(1, 'ten'),
    up = wd(1, 'up'),
    cut = wd(1, 'The', 2) - 0.12,
    pop = wd(1, 'laughing'),
    b = pr(t, e80 - 0.55, e80, ei),
    bk = t > e80 ? 1 - Math.exp(-(t - e80) * 3) : 0,
    wob = t > e80 ? Math.sin((t - e80) * 13) * Math.exp(-(t - e80) * 2.6) : 0;
  if (t < cut) {
    const gx = 345,
      v = knock(fly(t, [[L(1) - 0.4, gx + 60, 520, 1.38], [clk - 0.1, gx + 40, 520, 1.28], [clk + 1.1, 960, 545, 1.02], [cut, 980, 540, 1.1]]), t, e80, 9),
      rise = 900 * pr(t, clk - 0.3, clk + 1.7, ei);
    return (
      <g>
        <Paint />
        <Place id="hall" v={v} d={1}>
          <BigScreen t={t} id="a1" e={t > up - 0.2 ? ALL : undefined} rise={pr(t, up - 0.2, wd(1, 'screen'), eo)} />
          <Clock x={1700} y={420} r={135 * popIn(t, clk, 0.45)} secs={600 - Math.max(0, t - clk)} t={t} />
          <Ground x={gx} y={1016} r={190} />
          <Folk t={t} id="grandstand" ly={t > clk && t < clk + 1.6 ? -0.8 : 0} x={gx + mix(-260, 0, pr(t, L(1) - 0.3, wd(1, 'Grandfather') + 0.2, eo))} y={1020} k={0.62} a={wob * 7} mood={t > e80 && t < e80 + 0.9 ? 'shock' : 'happy'} lx={t > clk ? 0.9 : wob} />
          <Gold t={t} x={gx - 210 - (1 - b) * 620 - bk * 70} y={400 - rise} a={-8 - wob * 14} n="8" seed={0} />
          <Gold t={t} x={gx + 210 + (1 - b) * 900 + bk * 70} y={390 - rise} a={8 + wob * 14} n="0" seed={0.4} />
          <Confetti t={t} a={e80} x={gx} y={420} n={40} v={620} />
        </Place>
      </g>
    );
  }
  const v = fly(t, [[cut, 1000, 600, 1.16], [wd(1, 'She'), 1000, 560, 1.24], [LE(1) + 1, 940, 545, 1.42]]);
  const out = t < pop ? 0 : pr(t, pop, pop + 0.22, eo) * (1 - pr(t, pop + 0.62, pop + 0.92, eio));
  return (
    <g>
      <Paint />
      <Place id="stairs" v={v} d={1}>
        <Ground x={900} y={1040} r={190} />
        <Ground x={1310} y={1044} r={220} />
        <Folk t={t} id="couple" x={1310} y={1046 - Math.abs(sn(t, 0.42)) * 6} k={0.63} mood="laugh" a={sn(t, 0.84) * 0.8} />
        <Folk t={t} id="auntpose" x={900} y={1040} k={0.63} mood="stern" lx={t > pop + 0.1 ? 0.9 : 0} ly={t > pop + 0.1 ? 0.2 : 0} seed={0.7} />
        <Popper x={1095} y={330} a={-150 + 60} out={out} s={0.8} />
        <Confetti t={t} a={pop} x={1060} y={300} n={t > pop + 0.6 ? 0 : 14} v={330} g={300} life={0.62} />
      </Place>
    </g>
  );
};

/* 2 — how it was made: the joke first, then an hour of honest work */
const S2: S = ({t}) => {
  const came = wd(2, 'came'),
    joke = wd(2, 'joke'),
    hour = wd(2, 'Then') - 0.1,
    b = wd(2, 'balloons'),
    s = wd(2, 'blue'),
    f = wd(2, 'frame'),
    only = wd(2, 'only');
  if (t < hour) {
    const v = fly(t, [[L(2) - 0.4, 960, 560, 1.03], [came, 760, 590, 1.3], [hour, 640, 600, 1.55]]),
      q = pr(t, came - 0.35, came + 0.12, back);
    return (
      <g>
        <Paint />
        <Study
          t={t}
          v={v}
          photo={<Photo t={t} id="a2" e={{m: q}} mood="stern" ly={during(t, joke, joke + 0.7, 0.1) * 0.8} />}
          behind={<Folk t={t} id="ninawork" x={1200} y={NY - 34 + Math.abs(sn(t, 0.5)) * 5} k={K} flip mood={t > came ? 'laugh' : 'sly'} lx={0.7} ly={0.6} />}
        />
      </g>
    );
  }
  const shut = f + 0.05,
    v = knock(fly(t, [[hour, 960, 560, 1.06], [s, 960, 470, 1.22], [f - 0.1, 960, 540, 1.0], [only - 0.25, 960, 540, 1.0], [LE(2) + 0.6, 960, 330, 1.95]], 0.5), t, shut, 15);
  return (
    <g>
      <Paint />
      <Zoom x={v.cx} y={v.cy} z={v.z * 1.03}>
        <Photo t={t} id="b2" e={{m: 1, b: pr(t, b - 0.25, b + 0.75, lin), s: pr(t, s - 0.05, s + 0.8, eio), f: pr(t, f - 0.3, shut, ei)}} flee={during(t, s + 0.8, f + 0.2, 0.4)} mood="stern" ly={t > only ? 0.8 : 0} ms={t > only ? 1 + sn(t, 0.5) * 0.03 : 1} />
        {t > only + 0.3 && [0, 1, 2].map((i) => <Spark key={i} x={890 + i * 70} y={262 + (i % 2) * 40} r={14 * Math.max(0, sn(t, 0.8, i * 0.33))} c="#ffffff" />)}
      </Zoom>
      <Poof t={t} a={shut} x={90} y={90} r={120} n={8} />
      <Poof t={t} a={shut} x={1830} y={990} r={120} n={8} />
    </g>
  );
};

/* 3 — what she imagines, and what happens */
const S3: S = ({t}) => {
  const u = wd(3, 'undo'),
    sr = wd(3, 'Surely') - 0.12,
    silly = wd(3, 'silly'),
    fr = wd(3, 'The', 3) - 0.12,
    off = wd(3, 'disappears');
  if (t < sr) {
    const v = knock(fly(t, [[L(3) - 0.4, 960, 560, 1.03], [u - 0.2, 1080, 690, 1.3], [sr, 1060, 760, 1.55]]), t, u, 7);
    return (
      <g>
        <Paint />
        <Study t={t} v={v} undo={pushDown(t, u)} photo={<Photo t={t} id="a3" e={ALL} />} behind={<Folk t={t} id="ninapress" x={NX} y={NY + pushDown(t, u) * 10 - (1 - pr(t, u - 0.4, u)) * 26} k={K} mood={t > u + 0.2 ? 'happy' : 'sly'} lx={-0.6} ly={0.4} />} />
      </g>
    );
  }
  if (t < fr) {
    const run = pr(t, sr, silly - 0.1, eio),
      gx = kf(t, [[sr, 1250], [wd(3, 'through'), 620], [wd(3, 'everything'), 1310], [wd(3, 'finds'), 700], [silly, 960]]),
      gy = kf(t, [[sr, 420], [wd(3, 'through'), 600], [wd(3, 'everything'), 380], [wd(3, 'finds'), 520], [silly, 520]]),
      found = t > silly;
    return (
      <g>
        <Paint />
        <Zoom x={960} y={600} z={1.02 + run * 0.55}>
          <Pic id="plateroom" x={-96} y={-54} w={2112} />
          {[...Array(12)].map((_, i) => {
            const p = (t * 0.9 + i / 12) % 1,
              d = i % 2 ? 1 : -1,
              z = 0.25 + p * p * 2.4;
            return <PlateFace key={i} k={['m', 'b', 's', 'f', 'blank'][i % 5]} x={960 + d * (200 + p * p * 1100)} y={600 - (rnd(i) - 0.45) * 620 * (0.3 + p * p * 1.4)} r={62 * z} a={sn(t, 2, i) * 12} />;
          })}
        </Zoom>
        {found &&
          [-1, 1].map((d) => (
            <g key={d} transform={`translate(${960 + d * 560} 560) scale(${popIn(t, silly) * d} ${popIn(t, silly)})`}>
              <path d="M110 -44H-60V-90L-200 0L-60 90V44H110Z" fill="url(#uYel)" stroke={LINE} strokeWidth={9} strokeLinejoin="round" transform={`translate(${sn(t, 0.4) * 14} 0)`} />
            </g>
          ))}
        {found && <PlateFace k="m" x={960} y={530} r={128 * popIn(t, silly - 0.05)} />}
        <Glass x={gx} y={gy} a={-24 + sn(t, 1.1) * 6} s={1.05} />
      </g>
    );
  }
  const v = fly(t, [[fr, MON[0] + 30, MON[1], 2.05], [LE(3) + 0.7, MON[0] + 60, MON[1] - 6, 1.86]]),
    p = pr(t, wd(3, 'frame') + 0.1, off + 0.45, ei),
    bars: [number, number, number, number][] = [[960, 37, 1920, 74], [960, 1043, 1920, 74], [37, 540, 74, 1080], [1883, 540, 74, 1080]];
  return (
    <g>
      <Paint />
      <Study
        t={t}
        v={v}
        photo={
          <g>
            <Photo t={t} id="b3" e={{m: 1, b: 1, s: 1}} />
            <clipPath id="barclip">
              <rect width={1920} height={1080} />
            </clipPath>
            <g clipPath="url(#barclip)" stroke={LINE} strokeWidth={6}>
              {bars.map(([x, y, w, h], i) => {
                const q = cl(p * 1.6 - i * 0.2);
                return <rect key={i} x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${w > h ? 'uGold' : 'uGoldH'})`} transform={`translate(${x + q * 2100} ${y - Math.abs(Math.sin(q * 12)) * 40}) rotate(${q * (i % 2 ? 40 : -30)})`} />;
              })}
            </g>
          </g>
        }
        behind={<Folk t={t} id="ninapress" x={NX} y={NY} k={K} mood="shock" lx={-0.9} />}
      />
    </g>
  );
};

/* 4 — again: the sky goes, the moustache stays */
const S4: S = ({t}) => {
  const u = wd(4, 'again'),
    in1 = u + 0.45,
    sky = wd(4, 'blue'),
    st = wd(4, 'The', 2) - 0.15,
    b = wd(4, 'better'),
    so = wd(4, 'So') - 0.12,
    ch = wd(4, 'choose');
  if (t < in1) {
    const v = knock(fly(t, [[L(4) - 0.4, 780, 660, 1.35], [in1, 860, 700, 1.5]]), t, u, 7);
    return (
      <g>
        <Paint />
        <Study t={t} v={v} undo={pushDown(t, u)} photo={<Photo t={t} id="a4" e={{m: 1, b: 1, s: 1}} />} behind={<Folk t={t} id="ninapress" x={NX} y={NY + pushDown(t, u) * 10 - (1 - pr(t, u - 0.35, u)) * 30} k={K} mood="worry" lx={-0.7} ly={0.2} />} />
      </g>
    );
  }
  if (t < so) {
    const v = fly(t, [[in1, 760, 380, 1.35], [sky + 0.7, 760, 330, 1.4], [st, 900, 420, 1.15], [b, 960, 330, 1.9], [so, 960, 318, 2.1]], 0.6),
      gl = pr(t, st, b + 0.2);
    return (
      <g>
        <Paint />
        <Zoom x={v.cx} y={v.cy} z={v.z}>
          <Photo t={t} id="b4" e={{m: 1, b: 1, s: 1 - pr(t, sky - 0.1, sky + 0.8, eio)}} mood="stern" ly={during(t, b - 0.3, b + 0.5) * 0.8} />
          <g opacity={gl}>
            <Stache x={960} y={297} s={0.46} />
          </g>
          <Spark x={997} y={286} r={30 * Math.sin(cl((t - b) / 0.6) * 3.14)} c="#ffffff" />
          <Spark x={918} y={290} r={20 * Math.sin(cl((t - b - 0.25) / 0.5) * 3.14)} c="#fff2b0" />
        </Zoom>
      </g>
    );
  }
  const g = pr(t, ch - 0.1, LE(4) + 0.55, ei),
    nn = t < ch - 0.25;
  const v = fly(t, [[so, 1080, 640, 1.2], [ch - 0.2, 1010, 760, 1.5], [LE(4) + 0.5, UNDO[0], 910, 4]]);
  return (
    <g>
      <Paint />
      <Study t={t} v={v} photo={<Photo t={t} id="c4" e={{m: 1, b: 1}} />} behind={<Folk t={t} id={nn ? 'ninashock' : 'ninapress'} x={nn ? 1240 : NX} y={NY - (nn ? 0 : 40)} k={K} mood={nn ? 'worry' : 'calm'} lx={-0.5} ly={0.7} />} />
      <g transform={`translate(960 540) scale(${0.02 + g * 3.4})`} opacity={cl(g * 6)}>
        <circle r={380} fill="url(#uRed)" stroke={LINE} strokeWidth={14} />
        <CurlArrow r={250} a={-t * 120} />
      </g>
    </g>
  );
};

/* the kitchen: where the piles stand */
const PA: [number, number] = [1010, 1046],
  PB: [number, number] = [1560, 868]; // the second pile, on its trolley
const SV = {id: 'stewserve' as const, x: 640, y: 1505};
/* 5 — inside undo there is a kitchen */
const S5: S = ({t}) => {
  const lit = wd(5, 'kitchen'),
    stw = wd(5, 'steward'),
    each = wd(5, 'Each') - 0.12,
    wr = wd(5, 'wrote'),
    put = wd(5, 'put'),
    land = [wd(5, 'Moustache') + 0.08, wd(5, 'Balloons') + 0.08, wd(5, 'Sky') + 0.08, wd(5, 'Frame') + 0.08],
    [hx, hy] = at(SV.id, SV.x, SV.y, 530, 495);
  if (t < each) {
    const v = fly(t, [[L(5) - 0.4, 960, 640, 1.5], [stw - 0.3, 960, 560, 1.06], [each, 1060, 600, 1.2]]),
      up = pr(t, stw - 0.35, stw + 0.25, back);
    return (
      <g>
        <Paint />
        <Kitchen warm={0.7 * pr(t, lit - 0.1, lit + 0.3) - 0.5 * pr(t, lit + 0.5, lit + 1.8)} v={v} behind={<Folk t={t} id="stewbow" x={1130} y={1440 + (1 - up) * 640} k={K} a={(1 - up) * 14 + Math.sin(cl((t - stw) / 0.8) * 3.14) * -5} mood="calm" lx={-0.4} />}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#7fa6d8" opacity={0.42 * (1 - pr(t, lit - 0.1, lit + 0.35))} />
        </Kitchen>
        <Glow x={960} y={330} r={900} c="#fff2c0" o={0.75 * during(t, lit, lit + 0.9, 0.25)} />
        <Motes t={t} n={26} />
      </g>
    );
  }
  const v = knock(knock(fly(t, [[each, hx - 40, hy - 160, 1.5], [put, hx + 20, hy - 130, 1.55], [land[0] + 0.5, 960, 640, 1.18], [LE(5) + 1, 1000, 640, 1.24]]), t, land[0], 5), t, land[3], 8),
    ink = pr(t, wr - 0.05, wr + 0.6, lin),
    lay = pr(t, put - 0.1, put + 0.25, eio),
    e: Edits = {m: pr(t, land[0], land[0] + 0.2), b: pr(t, land[1], land[1] + 0.6, lin), s: pr(t, land[2], land[2] + 0.45), f: pr(t, land[3], land[3] + 0.2)},
    list: PlateMove[] = (['m', 'b', 's', 'f'] as Kind[]).map((k, i) => ({k, at: ['hand', 0], mv: [[land[i], ['A', i], 0.5]]})),
    next = land.findIndex((a) => t < a - 0.5);
  return (
    <g>
      <Paint />
      <Kitchen
        v={v}
        warm={0.2}
        behind={
          <g>
            <g opacity={pr(t, put, put + 0.4)}>
              <Print t={t} id="a5" e={e} x={1010} y={440} w={620} a={-1 + sn(t, 5) * 0.4} />
            </g>
            <Folk t={t} {...SV} k={K} mood={t > put ? 'calm' : 'stern'} lx={0.5} ly={t < put ? -0.3 : 0.4} a={Math.max(0, ...land.map((a) => during(t, a - 0.5, a + 0.1, 0.15))) * 2.5} />
          </g>
        }
      >
        {t < land[0] - 0.5 &&
          (lay < 0.5 ? (
            <g>
              <PlateFace k="m" x={hx} y={hy - 128 * (1 - lay * 0.6)} r={132} turn={1} ink={ink} />
              {ink > 0 && ink < 1 && (
                <g transform={`translate(${hx - 78 + ink * 156} ${hy - 130 + Math.sin(ink * 9) * 14}) rotate(28)`}>
                  <path d="M0 0L-9 -26V-150H9V-26Z" fill={NAVY} stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
                  <path d="M-9 -120H9" stroke={GILT} strokeWidth={8} />
                </g>
              )}
            </g>
          ) : (
            <PlateSide k="m" x={hx} y={hy + 4} s={0.8} />
          ))}
        {next > 0 && <PlateSide k={['m', 'b', 's', 'f'][next]} x={hx} y={hy + 4} s={0.8 * popIn(t, land[next - 1] + 0.05, 0.25)} />}
        {land.map((a, i) => (
          <Poof key={i} t={t} a={a} x={PA[0]} y={PA[1] - 20 - i * PH * 0.92} r={130} n={10} c="#ffffff" seed={i} />
        ))}
        <Plates t={t} list={list} piles={{hand: [hx, hy + 4], A: PA}} s={0.92} hide="hand" lift={120} />
        {[1, 2].map((i) => {
          const a = land[i] - 1.02,
            p = pr(t, a, a + 0.5, lin);
          return p > 0 && p < 1 ? (
            <g key={i} transform={`translate(${PA[0] - 150 + 300 * p + sn(t, 0.16) * 16} ${PA[1] - i * PH * 0.92 - 44}) rotate(${sn(t, 0.16) * 14})`}>
              <path d="M0 0L60 -130" stroke={LINE} strokeWidth={15} strokeLinecap="round" />
              <path d="M0 0L60 -130" stroke={GILT} strokeWidth={8} strokeLinecap="round" />
              <path d="M-52 10Q-60 -30 -20 -26Q0 -60 22 -26Q60 -28 48 10Q0 36 -52 10Z" fill="#fff" stroke={LINE} strokeWidth={4} />
            </g>
          ) : null;
        })}
      </Kitchen>
      {t > each && t < wr + 0.6 && <Pop t={t} a={each + 0.2} b={wr + 0.5} x={1330} y={200} s={84} c="#ffe08a">ONE HOUR AGO</Pop>}
    </g>
  );
};

/** a plate that is taken off a pile, turned over in the air so that its action is reversed, and set down on another pile */
const Turned: React.FC<{t: number; k: Kind; up: number; flip: number; land: number; from: [number, number]; via: [number, number]; to: [number, number]; s: number; s2: number; r?: number}> = ({t, k, up, flip, land, from, via, to, s, s2, r = 120}) => {
  if (t < up) return <PlateSide k={k} x={from[0]} y={from[1]} s={s} />;
  if (t >= land) return <PlateSide k={k} x={to[0]} y={to[1]} s={s2} sq={t < land + 0.3 ? Math.sin(((t - land) / 0.3) * 3.14) : 0} />;
  const a = pr(t, up, up + 0.4, eio),
    b = pr(t, land - 0.45, land, ei),
    x = b > 0 ? mix(via[0], to[0], pr(t, land - 0.5, land - 0.1)) : mix(from[0], via[0], a),
    y = b > 0 ? mix(via[1], to[1], b) - Math.sin(b * 3.14) * 60 : mix(from[1], via[1], a);
  if (a < 0.45 || b > 0.3) return <PlateSide k={k} x={x} y={y} s={b > 0.3 ? s2 : s} />;
  return <PlateFace k={k} x={x} y={y} r={r * mix(0.7, 1, pr(t, up + 0.15, up + 0.4))} turn={Math.cos(3.14 * pr(t, flip, flip + 0.35))} a={sn(t, 2) * 3} />;
};
const G: React.FC<{children: any}> = ({children}) => (
  <g>
    <Paint />
    {children}
  </g>
);
/** a word on a white card with a coloured edge */
const Word: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 84, c = NAVY, r = 0, children}) => {
  const k = popIn(t, a) * (1 - pr(t, b - 0.2, b, ei)),
    w = children.length * s * 0.7 + s * 0.9;
  return k <= 0 ? null : (
    <Card x={x} y={y} w={w} h={s * 1.65} a={r + sn(t, 4.1) * 0.6} s={k} edge={c}>
      <Txt x={0} y={s * 0.36} s={s} c={c}>
        {children}
      </Txt>
    </Card>
  );
};
const Bell: React.FC<{t: number; x: number; y: number; a: number; s?: number}> = ({t, x, y, a, s = 1}) => {
  const g = t < a ? 0 : Math.sin((t - a) * 22) * 26 * Math.exp(-(t - a) * 1.8);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-70 -96H70V-76H-70Z" fill={NAVY} stroke={LINE} strokeWidth={5} />
      <g transform={`translate(0 -76) rotate(${g})`}>
        <path d="M0 0V26" stroke={LINE} strokeWidth={10} />
        <circle cy={124} r={15} fill="url(#uYel)" stroke={LINE} strokeWidth={5} />
        <path d="M-64 112Q-48 96 -44 62Q-40 22 0 22Q40 22 44 62Q48 96 64 112Q0 128 -64 112Z" fill="url(#uGold)" stroke={LINE} strokeWidth={6} />
      </g>
      <Badge x={0} y={-126} r={38} />
    </g>
  );
};
const slot = (p: [number, number], i: number, s: number): [number, number] => [p[0], p[1] - i * PH * s];

/* 6 — he does not search */
const S6: S = ({t}) => {
  const ring = wd(6, 'undo'),
    no = wd(6, 'he') - 0.12,
    sea = wd(6, 'search'),
    take = wd(6, 'He', 2) - 0.12,
    top = wd(6, 'top'),
    rev = wd(6, 'reverses'),
    what = wd(6, 'whatever'),
    funny = wd(6, 'He', 3) - 0.1;
  if (t < no) {
    const v = fly(t, [[L(6) - 0.4, 1000, 640, 1.24], [ring, 850, 590, 1.14], [no, 840, 580, 1.18]]);
    return (
      <G>
        <Kitchen
          v={v}
          behind={
            <g>
              <Print t={t} id="a6" e={ALL} x={1010} y={440} w={620} />
              <Bell t={t} x={620} y={330} a={ring} />
              <Folk t={t} {...SV} k={K} mood="calm" lx={t > ring ? -0.3 : 0.5} ly={t > ring ? -0.9 : 0.3} />
            </g>
          }
        >
          <Plates t={t} list={[{k: 'm', at: ['A', 0]}, {k: 'b', at: ['A', 1]}, {k: 's', at: ['A', 2]}, {k: 'f', at: ['A', 3]}]} piles={{A: PA}} s={0.92} />
        </Kitchen>
      </G>
    );
  }
  if (t < take) {
    const v = fly(t, [[no, 960, 560, 1.32], [take, 960, 520, 1.12]]),
      h = pr(t, no + 0.1, sea, eio),
      sw = t > sea ? Math.sin((t - sea) * 9) * 16 * Math.exp(-(t - sea) * 2.2) : 0;
    return (
      <G>
        <Place id="plateroom" v={v} d={1}>
          <ellipse cx={960} cy={960} rx={150} ry={16} fill="#5a4a70" opacity={0.18} />
          <path d="M960 236V306" stroke={LINE} strokeWidth={16} strokeLinecap="round" />
          <g transform={`translate(${mix(1500, 960, h)} ${mix(760, 262, h) - Math.sin(h * 3.14) * 90}) rotate(${mix(-60, 180, h) + sw}) translate(0 -330) scale(1)`}>
            <Glass x={0} y={0} />
          </g>
        </Place>
        <Motes t={t} n={34} c="#ffffff" />
      </G>
    );
  }
  if (t < funny) {
    const v = fly(t, [[take, 1000, 600, 1.08], [top, 1040, 606, 1.13], [funny, 1120, 600, 1.1]]),
      s = 0.92,
      s2 = 0.72,
      via: [number, number] = [1010, 660],
      f1 = rev + 0.02,
      f2 = what + 0.22;
    return (
      <G>
        <Kitchen
          id="kitchen_blur"
          v={v}
          behind={
            <g>
              <Print t={t} id="b6" e={{m: 1, b: 1, s: 1 - pr(t, f2 + 0.1, f2 + 0.4), f: 1 - pr(t, f1 + 0.1, f1 + 0.35)}} x={1010} y={380} w={600} />
              <Folk t={t} {...SV} k={K} mood="calm" lx={0.5} ly={0.2} a={(during(t, top - 0.2, f1 + 0.6) + during(t, f1 + 0.7, f2 + 0.6)) * 2} />
            </g>
          }
        >
          <Trolley x={PB[0]} y={PB[1] + 2} s={0.85} />
          <Plates t={t} list={[{k: 'm', at: ['A', 0]}, {k: 'b', at: ['A', 1]}]} piles={{A: PA}} s={s} />
          <Turned t={t} k="s" up={f1 + 0.38} flip={f2} land={f2 + 0.86} from={slot(PA, 2, s)} via={via} to={slot(PB, 1, s2)} s={s} s2={s2} />
          <Turned t={t} k="f" up={top - 0.15} flip={f1} land={f1 + 0.8} from={slot(PA, 3, s)} via={via} to={slot(PB, 0, s2)} s={s} s2={s2} />
          <TopFlag t={t} x={PA[0] + 90} y={slot(PA, t < top - 0.1 ? 4 : t < f1 + 0.42 ? 3 : 2, s)[1] + 12} s={0.8 * popIn(t, take + 0.2)} />
        </Kitchen>
      </G>
    );
  }
  const x = 960,
    y = 1980,
    k = 1.32,
    [lx, ly] = at('stewsorry', x, y, 236, 162, k),
    c = kf(t, [[funny, 0], [wd(6, 'idea'), 1], [wd(6, 'what'), 0.72], [wd(6, 'funny'), 1.04], [LE(6) + 0.4, 1]]);
  return (
    <G>
      <Kitchen
        id="kitchen_blur"
        v={fly(t, [[funny, 960, 560, 1.05], [LE(6) + 0.8, 975, 530, 1.17]])}
        behind={
          <g>
            <Folk t={t} id="stewsorry" x={x} y={y} k={k} mood="stern" lx={0.75} ly={0.35} />
            <g transform={`translate(${mix(lx + 400, lx + 250, c)} ${ly - 30 + (1 - pr(t, funny - 0.1, wd(6, 'idea'), eo)) * 640}) rotate(${8 + sn(t, 2.4) * 2})`}>
              <Card x={0} y={0} w={270} h={190}>
                <Stache x={0} y={4} s={1.08} />
              </Card>
              <g stroke={LINE} strokeWidth={6} strokeLinejoin="round">
                <path d="M2 240L-40 760H250L128 236Z" fill="#8fc0e2" />
                <path d="M-6 196H134V246H-6Z" fill="#ffffff" />
                <path d="M4 204Q-14 150 14 112L20 62Q34 44 48 62L52 104Q70 92 84 108Q104 104 112 126Q136 150 126 204Z" fill="#ffffff" />
                <path d="M52 104Q46 130 60 146M84 108Q78 134 90 150" stroke="#b9c4cc" strokeWidth={5} fill="none" strokeLinecap="round" />
              </g>
            </g>
          </g>
        }
      >
        <g />
      </Kitchen>
    </G>
  );
};

/* 7 — stack, push, pop */
const S7: S = ({t}) => {
  const st = wd(7, 'stack'),
    lvl = wd(7, 'Adding') - 0.12,
    push = wd(7, 'push') + 0.06,
    pop = wd(7, 'pop'),
    both = wd(7, 'Both') - 0.1,
    only = wd(7, 'only'),
    top = wd(7, 'top'),
    s = 1.15,
    P: [number, number] = [960, 1010];
  const tower = (n: number): PlateMove[] => [...Array(n)].map((_, i) => ({k: 'blank', at: ['A', i]}));
  if (t < lvl) {
    const v = fly(t, [[L(7) - 0.4, 960, 800, 1.5], [lvl, 960, 560, 1.06]]),
      l = 'STACK';
    return (
      <G>
        <Counter v={v}>
          <Plates t={t} list={tower(9)} piles={{A: P}} s={s} />
          {[...l].map((ch, i) => (
            <Pop key={i} t={t} a={st - 0.06 + i * 0.07} x={1390} y={950 - (4 - i) * 128} s={130} c="#ffd23a">
              {ch}
            </Pop>
          ))}
        </Counter>
        <Motes t={t} n={24} c="#ffffff" />
      </G>
    );
  }
  if (t < both) {
    const n = 5,
      v = knock(fly(t, [[lvl, 960, 560, 1.12], [push, 960, 600, 1.2], [both, 960, 580, 1.26]]), t, push, 7),
      y = P[1] - n * PH * s,
      dn = pr(t, push - 0.45, push, ei),
      go = pr(t, pop, pop + 0.55, ei),
      sq = t > push && t < push + 0.3 ? Math.sin(((t - push) / 0.3) * 3.14) : 0;
    const py = t < pop ? mix(y - 760, y, dn) : y - go * 780,
      up = t > pop,
      ar = t < pop ? popIn(t, lvl + 0.15) * (1 - pr(t, pop - 0.3, pop - 0.1)) : popIn(t, pop - 0.05);
    return (
      <G>
        <Counter v={v}>
          <Plates t={t} list={tower(n)} piles={{A: P}} s={s} />
          <PlateSide k="blank" x={P[0]} y={py} s={s} sq={sq} />
          <TopFlag t={t} x={P[0] + 150} y={(t < push || t > pop ? y : y - PH * s) + 10} s={0.95} />
          <g transform={`translate(560 ${up ? 500 : 530}) scale(${ar} ${up ? -ar : ar})`}>
            <path d="M-38 -150H38V20H94L0 140L-94 20H-38Z" fill={`url(#${up ? 'uBlu' : 'uYel'})`} stroke={LINE} strokeWidth={8} strokeLinejoin="round" transform={`translate(0 ${sn(t, 0.7) * 12})`} />
          </g>
          <Pop t={t} a={push - 0.05} b={pop - 0.15} x={560} y={300} s={120} c="#ffd23a">
            PUSH
          </Pop>
          <Pop t={t} a={pop - 0.05} x={560} y={720} s={120} c="#a9dcff">
            POP
          </Pop>
        </Counter>
      </G>
    );
  }
  // a plate tries to come in from the side
  const n = 4,
    stop = only + 0.12,
    land = top + 0.04,
    v = knock(fly(t, [[both, 980, 610, 1.1], [stop, 1080, 660, 1.3], [top, 960, 560, 1.12], [LE(7) + 0.8, 960, 540, 1.16]]), t, stop, 6),
    y = P[1] - n * PH * s,
    side = P[1] - 1 * PH * s,
    x1 = P[0] + 470,
    x = t < stop ? mix(2050, x1, pr(t, both, stop, eio)) : t < stop + 0.35 ? x1 + Math.sin(((t - stop) / 0.35) * 3.14) * 60 : mix(x1, P[0], pr(t, stop + 0.4, land - 0.2)),
    py = t < stop + 0.35 ? side : t < land - 0.25 ? mix(side, y - 260, pr(t, stop + 0.35, land - 0.3)) : mix(y - 260, y, pr(t, land - 0.25, land, ei)),
    glove = pr(t, both + 0.1, stop - 0.1, back) * (1 - pr(t, stop + 0.4, stop + 0.75));
  return (
    <G>
      <Counter v={v}>
        <Plates t={t} list={tower(n)} piles={{A: P}} s={s} />
        <PlateSide k="blank" x={x} y={py} s={s} a={t > stop && t < land ? sn(t, 0.4) * 5 : 0} sq={t > land && t < land + 0.3 ? 1 - (t - land) / 0.3 : 0} />
        <g transform={`translate(1212 ${mix(1300, 905, glove)})`} strokeLinejoin="round">
          <path d="M-34 120L-46 520H66L46 120Z" fill="#8fc0e2" stroke={LINE} strokeWidth={6} />
          <path d="M-40 128Q-52 40 -44 -20Q-40 -40 -26 -20L-22 -86Q-14 -108 0 -86L4 -108Q16 -126 26 -104L30 -82Q46 -96 50 -72L54 20Q60 90 44 128Z" fill="#fff" stroke={LINE} strokeWidth={6} />
          <path d="M-20 -20V20M4 -30V18M28 -26V18" stroke="#b9c4cc" strokeWidth={5} strokeLinecap="round" />
        </g>
        <TopFlag t={t} x={P[0] - 90} y={(t > land ? y - PH * s : y) + 10} s={0.95 + 0.25 * during(t, top, top + 0.5, 0.15)} flip />
      </Counter>
    </G>
  );
};

/* 8 — last in, first out */
const S8: S = ({t}) => {
  const li = wd(8, 'last'),
    fo = wd(8, 'first'),
    f = wd(8, 'The') - 0.12,
    fl = wd(8, 'last', 2),
    m = wd(8, 'moustache') - 0.25,
    mf = wd(8, 'first', 2),
    pb = wd(8, 'You') - 0.05,
    prob = wd(8, 'problem'),
    s = 1.12,
    A: [number, number] = [640, 1010],
    B: [number, number] = [1420, 1010];
  const on = [li - 0.75, li - 0.4, li - 0.05, li + 0.32],
    offF = fo + 0.42,
    offS = f + 0.5,
    list: PlateMove[] = [
      {k: 'm', at: ['sky', 0], mv: [[on[0], ['A', 0], 0.4]]},
      {k: 'b', at: ['sky', 0], mv: [[on[1], ['A', 1], 0.4]]},
      {k: 's', at: ['sky', 0], mv: [[on[2], ['A', 2], 0.4], [offS, ['B', 1], 0.6]]},
      {k: 'f', at: ['sky', 0], mv: [[on[3], ['A', 3], 0.4], [offF, ['B', 0], 0.62]]},
    ],
    piles: Record<string, [number, number]> = {A, B, sky: [640, 60]};
  const v = knock(
    fly(t, [[L(8) - 0.4, 960, 600, 1.04], [f, 960, 560, 1.06], [f + 0.4, 1270, 820, 1.42], [m, 1250, 820, 1.46], [m + 0.6, 800, 860, 1.45], [pb, 790, 880, 1.5], [prob, 900, 760, 1.2], [LE(8) + 0.8, 880, 740, 1.24]]),
    t,
    on[3],
    6
  );
  const jump = during(t, wd(8, 'frame') - 0.05, fl + 0.7, 0.25),
    w = t > prob - 0.15 ? sn(t, 0.55) * 12 : 0,
    peek = popIn(t, prob - 0.3, 0.45);
  return (
    <G>
      <Counter v={v}>
        <Plates t={t} list={list} piles={piles} s={s} hide="sky" lift={200} />
        <g transform={`translate(${B[0]} ${B[1] - 250}) scale(${jump})`}>
          <Glow x={0} y={0} r={260} c="#fff0a8" o={0.9} />
          <PlateFace k="f" x={0} y={0} r={140} a={sn(t, 1.6) * 5} />
        </g>
        <Word t={t} a={fl - 0.05} b={m + 0.35} x={1030} y={B[1] - 34} s={44} c="#a8701a">ON LAST</Word>
        <Word t={t} a={mf - 0.05} b={LE(8) + 1.4} x={1030} y={A[1] - 34} s={44} c={CHERRY}>ON FIRST</Word>
        {peek > 0 && (
          <g transform={`translate(${A[0] - 214 * s} ${A[1] - 30}) scale(${peek})`}>
            <path d="M8 0Q-40 6 -62 -40" stroke={LINE} strokeWidth={17} fill="none" strokeLinecap="round" transform={`rotate(${w})`} />
            <g transform={`rotate(${w}) translate(-66 -56) rotate(-18)`}>
              <path d="M-16 24Q-28 -2 -20 -20L-14 -2L-10 -34L0 -6L10 -34L12 -2L24 -16Q26 8 14 26Z" fill="#fff" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
            </g>
          </g>
        )}
      </Counter>
      <Pop t={t} a={li - 0.05} b={f + 0.1} x={620} y={190} s={118} c="#ffd23a">
        LAST IN
      </Pop>
      <Pop t={t} a={fo - 0.02} b={f + 0.35} x={1330} y={190} s={118} c="#a9dcff">
        FIRST OUT
      </Pop>
    </G>
  );
};

/* 9 — the man who pulled from the bottom */
const S9: S = ({t}) => {
  const sor = wd(9, 'He') - 0.12,
    once = wd(9, 'He', 2) - 0.05,
    pull = wd(9, 'pulled'),
    bot = wd(9, 'bottom', 2),
    they = wd(9, 'They') - 0.05,
    list: PlateMove[] = [{k: 'm', at: ['A', 0]}, {k: 'b', at: ['A', 1]}, {k: 'f', at: ['B', 0]}, {k: 's', at: ['B', 1]}];
  if (t < once) {
    const two = t > sor,
      pt = wd(9, 'bottom'),
      v = two ? fly(t, [[sor, 1320, 660, 1.54], [once, 1330, 640, 1.6]]) : fly(t, [[L(9) - 0.4, 900, 700, 1.2], [pt, 760, 830, 1.55], [sor, 760, 840, 1.58]]);
    return (
      <G>
        <Kitchen
          v={v}
          behind={
            <g>
              <Trolley x={PB[0] - 30} y={PB[1] + 2} s={0.85} />
              <Plates t={t} list={list} piles={{A: [-900, 0], B: [PB[0] - 30, PB[1]]}} s={0.72} />
              <Folk t={t} id="stewsorry" x={1240} y={1505} k={K} mood={two ? 'worry' : 'calm'} lx={-0.7} ly={0.5} a={two ? sn(t, 1.5) * 1.6 : 0} />
            </g>
          }
        >
          <Plates t={t} list={list.slice(0, 2)} piles={{A: [900, 1046]}} s={1.05} />
          <Ground x={630} y={1050} r={70} />
          <Folk t={t} id="ninaplead" x={630} y={1052 - Math.abs(sn(t, 0.9)) * 5} k={0.24} mood="worry" lx={0.6} ly={t > pt - 0.6 && !two ? 0.8 : -0.4} />
          <rect x={900 - 236} y={972} width={472} height={90} rx={36} fill="none" stroke={CHERRY} strokeWidth={8} strokeDasharray="26 16" strokeDashoffset={-t * 60} opacity={during(t, pt - 0.1, sor + 0.1)} />
        </Kitchen>
      </G>
    );
  }
  const fall = bot + 0.02,
    v = knock(knock(fly(t, [[once, 1010, 640, 1.32], [pull, 960, 680, 1.42], [fall + 0.3, 960, 560, 1.05], [LE(9) + 0.9, 960, 580, 1.12]]), t, fall, 30, 0.9), t, fall + 0.4, 16),
    q = pr(t, pull - 0.05, fall, ei),
    d = cl((t - fall) / 0.7),
    H = 12,
    s = 0.86,
    X = 960,
    Y = 985,
    sw = sn(t, 1.05),
    roll = pr(t, fall + 0.55, they + 1.35, lin),
    lie = pr(t, they + 1.35, they + 1.75, ei),
    after = pr(t, fall + 0.25, fall + 0.8);
  return (
    <G>
      <Place id="plateroom" v={v} d={1}>
        {t < fall + 0.75 && (
          <g>
            {[...Array(H)].map((_, i) => {
              if (i === 0) return <PlateSide key={i} k="blank" x={X + q * 250} y={Y} s={s} />;
              const w = Math.sin(t * 9 + i * 0.4) * i * 2.6 * pr(t, pull, fall),
                dr = Math.pow(d, 2);
              return <PlateSide key={i} k="blank" x={X + w + dr * (rnd(i) - 0.5) * 1500} y={Math.min(Y + 40, Y - i * PH * s + dr * i * 60 - Math.sin(d * 3.14) * 120 * rnd(i + 4))} s={s} a={w * 0.12 + dr * (rnd(i * 3) - 0.5) * 260} />;
            })}
            {t < fall + 0.1 && (
              <g transform={`translate(${X + 176 + q * 250} ${Y - 22})`} strokeLinejoin="round">
                <path d="M196 -62L1000 -240V110L196 46Z" fill="#6f8f6a" stroke={LINE} strokeWidth={6} />
                <path d="M160 -56L214 -66V50L160 42Z" fill="#fff" stroke={LINE} strokeWidth={6} />
                <path d="M164 -40Q110 -58 74 -46Q30 -40 6 -20Q-2 -4 14 -2L70 -6Q40 6 44 22Q66 40 110 40L164 34Z" fill="#d0915f" stroke={LINE} strokeWidth={6} />
              </g>
            )}
          </g>
        )}
        {after > 0 && (
          <g>
            {[...Array(34)].map((_, i) => (
              <Shard key={i} x={960 + (rnd(i) - 0.5) * 900 * after} y={950 + rnd(i * 2) * 90} r={14 + rnd(i * 7) * 20} a={rnd(i * 5) * 360} i={i} />
            ))}
            <g transform={`translate(${1010 + sw * 90} 980) rotate(${-12 + sw * 9})`} opacity={pr(t, they - 0.2, they + 0.1)}>
              <path d="M0 0L60 -560" stroke={LINE} strokeWidth={24} strokeLinecap="round" />
              <path d="M0 0L60 -560" stroke="#d9a35a" strokeWidth={13} strokeLinecap="round" />
              <path d="M-86 66Q-60 -34 -8 -40H10Q58 -30 84 66Z" fill="#e8c46a" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
              <path d="M-50 62L-22 -20M-8 64L-2 -20M36 64L18 -20" stroke="#b98a2e" strokeWidth={5} />
              <path d="M-26 -30H28" stroke={CHERRY} strokeWidth={14} />
            </g>
            <Dust t={t % 1.05} a={0} x={1010 + sw * 160} y={1010} n={6} w={110} r={70} seed={Math.floor(t / 1.05)} />
          </g>
        )}
        {t > they && <Card x={560} y={690} w={330} h={150} s={popIn(t, wd(9, 'still') - 0.05)} a={-3}><Txt x={0} y={22} s={62} c={NAVY}>YEAR 12</Txt></Card>}
        {t > fall + 0.5 && <PlateFace k="blank" x={mix(200, 1420, roll)} y={970 - 62 * (1 - lie * 0.6) + 24} r={64} a={roll * 1100} turn={1} />}
      </Place>
      <Dust t={t} a={fall} x={960} y={860} n={30} w={1000} r={250} />
      <Dust t={t} a={fall + 0.2} x={700} y={900} n={16} w={900} r={240} seed={9} />
      <rect width={1920} height={1080} fill="#ffe2a0" opacity={0.2} />
    </G>
  );
};

const SVC = {id: 'stewserve' as const, y: 1400, k: 0.9}; // behind the marble of the countertop
const PL = (k: Kind, at: [string, number], ...mv: [number, [string, number], number?][]): PlateMove => ({k, at, mv});
const Burst: React.FC<{t: number; a: number; x: number; y: number; r: number; c: string}> = ({t, a, x, y, r, c}) => {
  const p = (t - a) / 0.45;
  return p < 0 || p > 1 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={1 - p * p}>
      {[...Array(9)].map((_, i) => (
        <path key={i} transform={`rotate(${i * 40 + 11}) translate(${r * (0.5 + eo(p) * 1.1)} 0) rotate(${p * 200})`} d={`M${-r * 0.2} ${-r * 0.12}L${r * 0.22} 0L${-r * 0.12} ${r * 0.2}Z`} fill={c} stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
      ))}
    </g>
  );
};
const BC = ['#dd4350', '#ffcf4a', '#dd4350', '#ffcf4a', '#6db4e6', '#6db4e6'];

/* 10 — one way down */
const S10: S = ({t}) => {
  const down = wd(10, 'down'),
    u1 = wd(10, 'Undo') - 0.14,
    pops = wd(10, 'go') + 0.02,
    u2 = wd(10, 'Undo', 2),
    off = wd(10, 'goes'),
    and = wd(10, 'And') - 0.1,
    whole = wd(10, 'whole');
  if (t < u1) {
    const v = fly(t, [[L(10) - 0.4, 900, 600, 1.06], [down, 800, 620, 1.2], [u1, 790, 622, 1.24]]),
      A: [number, number] = [760, 1010],
      s = 1.12,
      dn = pr(t, down - 0.3, down + 0.25, eio);
    return (
      <G>
        <Counter v={v} behind={<Folk t={t} {...SVC} x={420} mood="calm" lx={0.5} ly={0.5} />}>
          <Plates t={t} list={[PL('m', ['A', 0]), PL('b', ['A', 1]), PL('f', ['B', 0]), PL('s', ['B', 1])]} piles={{A, B: [1420, 1010]}} s={s} />
          <TopFlag t={t} x={A[0] + 120} y={A[1] - 2 * PH * s + 10} s={0.95} />
          <g transform={`translate(${A[0]} ${mix(560, 660, dn) + sn(t, 0.7) * 8}) scale(${popIn(t, down - 0.35)})`}>
            <path d="M-34 -120H34V20H84L0 124L-84 20H-34Z" fill="url(#uYel)" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
          </g>
        </Counter>
      </G>
    );
  }
  const list = [PL('m', ['A', 0], [off + 0.75, ['B', 3]]), PL('b', ['A', 1], [pops + 0.75, ['B', 2]]), PL('f', ['B', 0]), PL('s', ['B', 1])];
  if (t < and) {
    const gone = BC.filter((_, i) => t > pops + i * 0.13).length,
      q = pr(t, off - 0.1, off + 0.35, eio),
      out = pr(t, off + 0.55, and + 0.05, ei),
      v = fly(t, [[u1, 940, 500, 1.05], [u2 - 0.15, 960, 480, 1.12], [off, 1080, 440, 1.5], [and, 1130, 460, 1.36]], 0.5),
      wave = t > off + 0.3 ? Math.sin((t - off) * 16) * 12 * (1 - out) : 0;
    return (
      <G>
        <Zoom x={v.cx} y={v.cy} z={v.z * 1.03}>
          <Photo t={t} id="a10" e={{m: t < off - 0.1 ? 1 : 0, b: gone < 6 ? 1 : 0}} pops={gone} mood={t > off - 0.1 ? 'calm' : 'stern'} lx={t > off ? 0.8 : 0} ly={t > off ? -0.3 : 0} gs={t > pops ? 'shock' : 'happy'} />
          {BALLOONS.map(([x, y, r], i) => (
            <Burst key={i} t={t} a={pops + i * 0.13} x={x} y={y} r={r} c={BC[i]} />
          ))}
          {t > off - 0.1 && <Stache x={mix(mix(961, 1130, q), 1520, out)} y={mix(mix(299, 250, q), 590, out) - Math.sin(out * 3.14) * 90} s={mix(0.51, 0.78, q) * (1 - out * 0.8)} a={-18 * q + wave} wave={wave} />}
        </Zoom>
        <PileCard t={t} x={1600} y={870} list={list} k={popIn(t, u1 + 0.1)} />
        <g transform={`translate(190 890) scale(${popIn(t, u1 + 0.1)})`}>
          <Badge x={0} y={Math.max(pushDown(t, u1 + 0.2), pushDown(t, u2)) * 14} r={96} />
        </g>
      </G>
    );
  }
  const sh = t > whole - 0.1;
  return (
    <G>
      <Study
        t={t}
        v={fly(t, [[and, 820, 640, 1.42], [whole, 900, 580, 1.14], [LE(10) + 0.8, 940, 560, 1.06]])}
        photo={<Photo t={t} id="b10" e={{}} mood="calm" />}
        behind={<Folk t={t} id={sh ? 'ninashock' : 'ninapress'} x={sh ? 1250 : NX} y={NY - (sh ? Math.abs(Math.sin(cl((t - whole + 0.1) / 0.35) * 3.14)) * 30 : 0)} k={K} mood={sh ? 'worry' : 'calm'} lx={-0.7} ly={sh ? 0.1 : 0.2} />}
      />
    </G>
  );
};

/* 11 — underflow */
const S11: S = ({t}) => {
  const press = wd(11, 'more'),
    but = wd(11, 'But') - 0.1,
    emp = wd(11, 'empty'),
    und = wd(11, 'underflow'),
    stw = wd(11, 'The', 2) - 0.12,
    bow = wd(11, 'bows'),
    lift = wd(11, 'beautifully') - 0.3;
  if (t < but) {
    const r = pr(t, press - 0.4, press);
    return (
      <G>
        <Study
          t={t}
          v={knock(fly(t, [[L(11) - 0.4, 1120, 660, 1.3], [but, 1120, 730, 1.58]]), t, press, 7)}
          undo={pushDown(t, press)}
          photo={<Photo t={t} id="a11" e={{}} mood="calm" />}
          behind={<Folk t={t} id="ninapress" x={NX} y={NY + pushDown(t, press) * 10 - (1 - r) * 34} k={K} mood={t > press ? 'sly' : 'happy'} shut={during(t, L(11) + 0.1, L(11) + 0.9)} lx={-0.6} ly={0.5} />}
        />
      </G>
    );
  }
  if (t < stw) {
    const A: [number, number] = [930, 1046],
      s = 0.92;
    return (
      <G>
        <Kitchen
          v={fly(t, [[but, 960, 600, 1.08], [emp + 0.2, 930, 740, 1.32], [und, 960, 640, 1.12], [stw, 960, 630, 1.14]])}
          behind={
            <g>
              <Trolley x={PB[0]} y={PB[1] + 2} s={0.85} />
              <Plates t={t} list={[PL('f', ['B', 0]), PL('s', ['B', 1]), PL('b', ['B', 2]), PL('m', ['B', 3])]} piles={{B: PB}} s={0.72} />
              <Bell t={t} x={330} y={420} a={but + 0.1} s={0.9} />
              <Folk t={t} id="stewsorry" x={560} y={1505} k={K} mood={t > und ? 'calm' : 'worry'} lx={t < emp - 0.4 ? -0.6 : 0.6} ly={t < emp - 0.4 ? -0.7 : 0.9} />
            </g>
          }
        >
          <ellipse cx={A[0]} cy={A[1] - 14} rx={206 * s} ry={30 * s} fill="#fff" stroke="#9fb0bd" strokeWidth={5} strokeDasharray="20 13" strokeDashoffset={t * 16} />
          <ellipse cx={A[0]} cy={A[1] - 14} rx={140 * s} ry={18 * s} fill="none" stroke="#c3cfd8" strokeWidth={4} />
          {[0, 1, 2].map((i) => (
            <Spark key={i} x={A[0] - 130 + i * 130} y={A[1] - 50 - (i % 2) * 26} r={24 * Math.max(0, Math.sin(cl((t - emp - i * 0.12) / 0.7) * 3.14))} c="#ffd76a" />
          ))}
          <g transform={`translate(${A[0]} ${A[1] - 150 + sn(t, 0.7) * 10})`} opacity={during(t, wd(11, 'Popping') - 0.05, und + 0.2)}>
            <path d="M-30 60V-20H-74L0 -104L74 -20H30V60Z" fill="url(#uBlu)" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
          </g>
        </Kitchen>
        <Pop t={t} a={und - 0.04} b={stw + 0.3} x={1080} y={250} s={136} c="#ffd23a">
          UNDERFLOW
        </Pop>
      </G>
    );
  }
  const x = 1230,
    y = 1430,
    b = pr(t, stw, bow + 0.25, back),
    [hx, hy] = at('stewbow', x, y, 62, 575, K),
    dx = (1 - b) * 300,
    up = pr(t, lift, lift + 0.4, back);
  return (
    <G>
      <Kitchen v={fly(t, [[stw, 1080, 640, 1.16], [bow + 0.3, 1040, 700, 1.34], [lift, 1000, 740, 1.46], [LE(11) + 0.9, 985, 735, 1.56]])} behind={<Folk t={t} id="stewbow" x={x + dx} y={y} k={K} mood={t > lift ? 'happy' : 'calm'} lx={-0.5} ly={0.5} a={(1 - b) * 9} />}>
        <g transform={`translate(${hx + dx - 46} ${hy - 12}) rotate(${(1 - b) * 8})`}>
          <Cloche x={0} y={0} s={0.95} up={up} />
          {up > 0.05 && <Nothing x={0} y={-6} s={0.95} t={t} />}
        </g>
        <Glow x={hx - 46} y={hy - 60} r={230} c="#fff6c8" o={0.7 * during(t, lift + 0.1, LE(11) + 1.4, 0.3)} />
      </Kitchen>
    </G>
  );
};

const Code: React.FC<{t: number; x: number; y: number; w: number; rows: [string, number][]; s?: number; hot?: boolean; a?: number}> = ({t, x, y, w, rows, s = 50, hot, a = 0}) => {
  const h = rows.length * s * 1.45 + s * 0.9;
  return (
    <Card x={x} y={y} w={w} h={h} edge={hot ? CHERRY : NAVY} c={hot ? '#ffe3df' : '#fffdf6'} a={a}>
      {rows.map(([r, m], i) => {
        const q = pr(t, m, m + 0.3, lin),
          yy = -h / 2 + s * 1.38 + i * s * 1.45,
          ind = r.length - r.trimStart().length,
          [code, note] = r.trimStart().split('  # ');
        return q <= 0 ? null : (
          <g key={i}>
            {t < m + 0.7 && <rect x={-w / 2 + 14} y={yy - s} width={w - 28} height={s * 1.36} rx={12} fill="#ffe9a0" opacity={0.9 * (1 - pr(t, m + 0.3, m + 0.7))} />}
            <text x={-w / 2 + s * 0.8 + ind * s * 0.42} y={yy} fontFamily={fontFamily} fontWeight={700} fontSize={s} fill={hot ? '#96202e' : NAVY} xmlSpace="preserve">
              {code.slice(0, Math.ceil(code.length * q))}
              {note && q >= 1 && <tspan fill="#3f8a4d">{'   # ' + note}</tspan>}
            </text>
          </g>
        );
      })}
    </Card>
  );
};
const Hook: React.FC<{x: number; y?: number; l?: number}> = ({x, y = 255, l = 60}) => (
  <g>
    <path d={`M${x} ${y - 14}q24 0 24 18t-24 18v${l}`} stroke={LINE} strokeWidth={13} fill="none" strokeLinecap="round" />
    <path d={`M${x} ${y - 14}q24 0 24 18t-24 18v${l}`} stroke={GILT} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

/* 12 — the same thing in Python */
const S12: S = ({t}) => {
  const li = wd(12, 'list'),
    ap = wd(12, 'Append'),
    onto = wd(12, 'pushes'),
    end = wd(12, 'end'),
    p1 = wd(12, 'Pop'),
    t1 = wd(12, 'from') - 0.2,
    e2 = wd(12, 'end', 2),
    but = wd(12, 'But'),
    err = wd(12, 'and') - 0.1,
    tick = wd(12, 'error'),
    so = wd(12, 'So') - 0.1,
    looks = wd(12, 'looks');
  if (t < err) {
    const two = t > p1 - 0.1,
      b1 = popIn(t, li - 0.05, 0.4),
      y = 850,
      fly1 = (a: number, x: number) => {
        const q = pr(t, a - 0.5, a, eo);
        return {x: mix(1900, x, q), y: y - Math.sin(q * 3.14) * 180};
      },
      m = fly1(onto + 0.05, 730),
      b = fly1(end + 0.05, 1000),
      om = pr(t, e2 - 0.1, e2 + 0.45, ei),
      ob = pr(t, t1, t1 + 0.55, ei),
      nIn = (t > onto + 0.05 ? 1 : 0) + (t > end + 0.05 ? 1 : 0) - (t > t1 + 0.05 ? 1 : 0) - (t > e2 - 0.05 ? 1 : 0),
      fx = kf(t, [[onto, 600], [onto + 0.2, 862], [end - 0.35, 862], [end + 0.05, 1132], [t1 + 0.2, 1132], [t1 + 0.55, 862], [e2 + 0.1, 862], [e2 + 0.4, 600]]);
    return (
      <G>
        <Counter v={fly(t, [[L(12) - 0.4, 960, 600, 1.12], [li, 960, 560, 1.03], [but, 960, 560, 1.03], [err, 940, 600, 1.12]])}>
          <ellipse cx={960} cy={y + 122} rx={500} ry={24} fill="#2a2040" opacity={0.12 * b1} />
          <g opacity={cl(b1 * 3)}>
            <Bracket x={520 - (1 - b1) * 300} y={y} h={250} />
            <Bracket x={1400 + (1 - b1) * 300} y={y} h={250} right />
          </g>
          {t > ap && nIn > 0 && <TopFlag t={t} x={fx} y={y + 112} s={0.82 * popIn(t, onto + 0.05)} />}
          {t > onto - 0.45 && om < 1 && <PlateFace k="m" x={m.x + om * 900} y={m.y - om * 700} r={112} a={om * 200} />}
          {t > end - 0.45 && ob < 1 && <PlateFace k="b" x={b.x + ob * 900} y={b.y - ob * 700} r={112} a={ob * 200} />}
          {nIn === 0 && t > but - 0.1 && <Txt x={1060} y={y + 22} s={64} c="#8b98a4">empty</Txt>}
        </Counter>
        {two ? (
          <Code t={t} x={960} y={250} w={1060} rows={[['pile.pop()  # \'balloons\'', t1 - 0.35], ['pile.pop()  # \'moustache\'', e2 - 0.4], ['pile.pop()', wd(12, 'pop', 2)]]} />
        ) : (
          t > li - 0.15 && <Code t={t} x={960} y={250} w={1060} rows={[['pile = []', li - 0.05], ['pile.append("moustache")', ap], ['pile.append("balloons")', end - 0.5]]} />
        )}
      </G>
    );
  }
  const x = 1330,
    y = 1279,
    k = 0.74,
    swing = (a: number) => (t > a ? Math.sin((t - a) * 7) * 6 * Math.exp(-(t - a) * 1.4) : 0),
    s1 = pr(t, tick - 0.5, tick + 0.02, eo),
    away = pr(t, so - 0.1, so + 0.4, ei),
    up = Math.max(during(t, looks - 0.1, looks + 0.42, 0.18), during(t, looks + 0.6, looks + 1.02, 0.16)) * 0.62;
  return (
    <G>
      <Pass v={fly(t, [[err, 900, 460, 1.2], [so, 860, 470, 1.24], [so + 0.6, 960, 520, 1.05], [LE(12) + 0.9, 1010, 530, 1.16]])} behind={<Folk t={t} id="stewsorry" x={x} y={y} k={k} mood={t > looks ? 'stern' : 'calm'} lx={-0.6} ly={t > so ? 0.9 : -0.1} a={up * -4} />}>
        {away < 1 && (
          <g transform={`translate(${mix(-700, 752, s1) - away * 1300} 0) rotate(${swing(tick)} 0 255)`}>
            <Hook x={-260} />
            <Hook x={260} />
            <Card x={0} y={440} w={900} h={250} c="#ffd9d4" edge={CHERRY}>
              <Txt x={0} y={-24} s={74} c="#96202e">IndexError</Txt>
              <Txt x={0} y={62} s={52} c="#96202e">pop from empty list</Txt>
            </Card>
          </g>
        )}
        {t > so && (
          <g transform={`translate(${mix(-500, 590, pr(t, so + 0.1, so + 0.6, eo))} 0) rotate(${swing(so + 0.5)} 0 255)`}>
            <Hook x={-200} />
            <Hook x={200} />
            <Code t={t} x={0} y={480} w={640} s={48} rows={[['if pile:', so + 0.2], ['   pile.pop()', so + 0.6], ['else:', so + 1], ['   print("underflow")', so + 1.3]]} />
          </g>
        )}
        <Cloche x={x - 270} y={800} s={0.92 * popIn(t, so + 0.15)} up={up} />
        {up > 0.1 && <ellipse cx={x - 270} cy={792} rx={90} ry={13} fill="none" stroke="#9fb0bd" strokeWidth={4} strokeDasharray="12 8" />}
      </Pass>
    </G>
  );
};

/* 13 — redo */
const S13: S = ({t}) => {
  const redo = wd(13, 'redo'),
    press = wd(13, 'presses') + 0.05,
    cl1 = wd(13, 'back') - 0.12,
    hit = wd(13, 'moustache') + 0.05,
    sh = LE(13) - 0.12,
    list = [PL('f', ['B', 0]), PL('s', ['B', 1]), PL('b', ['B', 2]), PL('m', ['B', 3], [hit, ['A', 0], 0.8])];
  if (t < cl1)
    return (
      <G>
        <Study
          t={t}
          v={knock(fly(t, [[L(13) - 0.4, 1060, 600, 1.12], [redo, 1130, 640, 1.26], [cl1, 1130, 690, 1.44]]), t, press, 7)}
          redo={pushDown(t, press)}
          lit={pr(t, redo - 0.05, redo + 0.2) * (0.75 + 0.25 * sn(t, 0.8))}
          photo={<Photo t={t} id="a13" e={{}} mood="calm" />}
          behind={<Folk t={t} id="ninapress" x={mix(NX, NXR, pr(t, redo - 0.3, redo + 0.3, eio))} y={NY - (1 - pr(t, press - 0.35, press)) * 34 + pushDown(t, press) * 10} k={K} mood={t > redo ? 'happy' : 'calm'} lx={-0.5} ly={0.5} shut={during(t, L(13), L(13) + 0.5)} />}
        />
      </G>
    );
  if (t < sh) {
    const p = popIn(t, hit, 0.4),
      v = knock(fly(t, [[cl1, 960, 440, 1.55], [hit, 960, 390, 1.85], [sh, 960, 385, 1.95]], 0.5), t, hit, 9);
    return (
      <G>
        <Zoom x={v.cx} y={v.cy} z={v.z}>
          <Photo t={t} id="b13" e={{m: p}} ms={t > hit ? 1.12 : 1} mood={t > hit ? 'stern' : 'calm'} ly={t > hit ? 0.9 : 0} lx={t < hit ? sn(t, 0.7) * 0.7 : 0} />
          {t > hit && [...Array(7)].map((_, i) => <Spark key={i} x={960 + Math.cos(i * 0.9) * 130 * eo(cl((t - hit) / 0.4))} y={296 + Math.sin(i * 0.9) * 96 * eo(cl((t - hit) / 0.4))} r={24 * (1 - cl((t - hit) / 0.8))} c="#fffbe0" />)}
        </Zoom>
        <PileCard t={t} x={1600} y={870} list={list} />
        <g transform={`translate(190 890)`}>
          <Badge x={0} y={0} r={96} redo />
        </g>
      </G>
    );
  }
  return (
    <G>
      <Study t={t} v={fly(t, [[sh, 1230, 620, 1.55], [LE(13) + 0.9, 1235, 610, 1.62]])} photo={<Photo t={t} id="c13" e={{m: 1}} />} behind={<Folk t={t} id="ninashock" x={1250} y={NY} k={K} mood="shock" lx={-0.8} />} />
    </G>
  );
};

/* 14 — last in, first out, again */
const S14: S = ({t}) => {
  const went = wd(14, 'went'),
    stk = wd(14, 'stack'),
    top0 = wd(14, 'The') - 0.12,
    last = wd(14, 'last'),
    top = wd(14, 'top'),
    c = wd(14, 'Last', 2) - 0.12,
    out = wd(14, 'out'),
    A: [number, number] = [560, 1046],
    B: [number, number] = [1420, 868],
    s = 0.92;
  if (t < top0 || t > c) {
    const two = t > c,
      list = two
        ? [PL('f', ['B', 0]), PL('s', ['B', 1]), PL('b', ['B', 2]), PL('m', ['B', 3], [out + 0.12, ['A', 0], 0.85])]
        : [PL('m', ['A', 0], [stk + 0.05, ['B', 3], 0.85]), PL('b', ['A', 1], [went + 0.05, ['B', 2], 0.9]), PL('f', ['B', 0]), PL('s', ['B', 1])],
      nA = two ? (t > out + 0.12 ? 1 : 0) : t < went - 0.7 ? 2 : t < stk - 0.7 ? 1 : 0,
      nB = two ? (t > out - 0.6 ? 3 : 4) : 0,
      v = two ? fly(t, [[c, 1040, 610, 1.1], [out, 960, 620, 1.06], [LE(14) + 0.8, 960, 640, 1.12]]) : fly(t, [[L(14) - 0.4, 900, 620, 1.12], [went, 1000, 610, 1.06], [top0, 1100, 600, 1.12]]),
      hi = two ? during(t, out + 0.45, LE(14) + 1.5) * sn(t, 0.42) * 10 : 0;
    return (
      <G>
        <Kitchen v={v} behind={<Folk t={t} id="stewserve" x={990} y={1505} k={K} flip={two} mood="calm" lx={0.5} ly={0.2} a={Math.max(during(t, went - 0.8, went), during(t, stk - 0.8, stk), during(t, out - 0.7, out + 0.1)) * 3} />}>
          <Trolley x={B[0]} y={B[1] + 2} s={0.85} />
          <Badge x={A[0]} y={650} r={56} />
          <Badge x={B[0]} y={430} r={56} redo />
          <Plates t={t} list={list} piles={{A, B}} s={s} lift={150} />
          {nA > 0 && <g transform={`translate(${A[0] + 100} ${A[1] - nA * PH * s + 8}) rotate(${hi})`}><TopFlag t={t} x={0} y={0} s={0.78} /></g>}
          {nB > 0 && <g transform={`translate(${B[0] - 100} ${B[1] - nB * PH * s + 8}) rotate(${-hi})`}><TopFlag t={t} x={0} y={0} s={0.78} flip /></g>}
        </Kitchen>
        {!two && <Pop t={t} a={wd(14, 'second') - 0.05} b={top0} x={1180} y={170} s={92} c="#a9dcff">SECOND STACK</Pop>}
      </G>
    );
  }
  const P: [number, number] = [960, 1010],
    q = 1.2,
    jump = Math.sin(cl((t - last) / 0.6) * 3.14);
  return (
    <G>
      <Counter v={fly(t, [[top0, 960, 740, 1.24], [last, 960, 700, 1.34], [top, 1000, 660, 1.36], [c, 1010, 650, 1.42]])}>
        <Glow x={P[0]} y={P[1] - 3.4 * PH * q} r={430} c="#fff0a8" o={0.9 * during(t, last, c, 0.3)} />
        <Plates t={t} list={[PL('f', ['A', 0]), PL('s', ['A', 1]), PL('b', ['A', 2])]} piles={{A: P}} s={q} />
        <PlateSide k="m" x={P[0]} y={P[1] - 3 * PH * q - jump * 66} s={q} a={jump * 4} />
        <g transform={`translate(${P[0] + 150} ${P[1] - 4 * PH * q + 10 - (1 - pr(t, top - 0.35, top, ei)) * 600})`}>
          <TopFlag t={t} x={0} y={0} s={1.05} />
        </g>
        <Badge x={P[0] - 370} y={P[1] - 120} r={70} redo />
      </Counter>
    </G>
  );
};

/* 15 — "Keep it for me" */
const S15: S = ({t}) => {
  const walk = wd(15, 'Grandfather') - 0.15,
    inn = wd(15, 'in'),
    la = wd(15, 'laughs'),
    split = wd(15, 'has') - 0.1,
    keep = wd(15, 'Keep') - 0.1,
    look = wd(15, 'Nina') - 0.1,
    then = wd(15, 'Then', 2) - 0.08,
    gx = mix(2330, 1650, pr(t, walk, inn + 0.25, eio)),
    bob = Math.abs(sn(t, 0.7)) * 16 * during(t, walk, inn + 0.25),
    ha = t > la && t < keep ? Math.abs(sn(t, 0.36)) * 12 : 0,
    pic = <Photo t={t} id="a15" e={{m: 1}} ly={t > la ? 0.6 : 0} />;
  if (t < split)
    return (
      <G>
        <Study
          t={t}
          v={fly(t, [[L(15) - 0.4, 1260, 580, 1.12], [inn, 1300, 570, 1.12], [la, 1180, 580, 1.08], [split, 1160, 590, 1.14]])}
          photo={pic}
          behind={
            <g>
              <Folk t={t} id="ninashock" x={1170} y={NY} k={K} mood={t > inn ? 'worry' : 'shock'} lx={t > walk + 0.3 ? 0.95 : -0.6} />
              <Folk t={t} id="grandlaugh" x={gx} y={NY - bob - ha} k={K} mood={t > la ? 'laugh' : 'happy'} lx={-0.8} a={ha * 0.25} />
            </g>
          }
        />
      </G>
    );
  if (t < keep) {
    const [mx, my] = at('grandlaugh', 0, 0, 462, 157, 1.7),
      z = 1.62 / 0.64;
    return (
      <G>
        <clipPath id="left15">
          <path d="M0 0H1000L920 1080H0Z" />
        </clipPath>
        <Pic id="study_blur" x={-96} y={-54} w={2112} />
        <g transform={`translate(${1440 - mx} ${600 - my - ha * 1.6}) rotate(${ha * 0.2})`}>
          <Folk t={t} id="grandlaugh" x={0} y={0} k={1.7} mood="laugh" />
        </g>
        <g clipPath="url(#left15)">
          <Zoom x={960 + (960 - 480) / z} y={300 - (600 - 540) / z} z={z}>
            <Photo t={t} id="b15" e={{m: 1}} mood="stern" lx={0.9} ly={0.1} />
          </Zoom>
        </g>
        <path d="M1000 -10L920 1090" stroke={LINE} strokeWidth={24} />
        <path d="M1000 -10L920 1090" stroke="#fffdf6" strokeWidth={13} />
      </G>
    );
  }
  if (t < look)
    return (
      <G>
        <Study
          t={t}
          v={fly(t, [[keep, 1330, 640, 1.34], [look, 1310, 620, 1.44]])}
          photo={pic}
          behind={
            <g>
              <Folk t={t} id="ninaplead" x={1130} y={NY - 20} k={K} mood="worry" lx={0.8} ly={-0.4} a={sn(t, 0.6) * 1.2} />
              <Folk t={t} id="grandlaugh" x={1650} y={NY} k={K} mood="happy" lx={-0.9} />
            </g>
          }
        />
      </G>
    );
  if (t < then)
    return (
      <G>
        <Study
          t={t}
          v={fly(t, [[look, 980, 470, 1.26], [then, 940, 420, 1.42]])}
          photo={pic}
          far={<Clock x={930} y={225} r={120} secs={390} t={t} />}
          behind={<Folk t={t} id="ninaplead" x={1160} y={NY - 20} k={K} mood="worry" lx={-0.9} ly={-0.9} />}
        />
      </G>
    );
  return (
    <G>
      <Counter v={fly(t, [[then, 960, 590, 1.04], [LE(15) + 0.9, 900, 640, 1.26]])} behind={<Folk t={t} id="stewsorry" x={1010} y={1420} k={0.9} mood="calm" lx={t > wd(15, 'pile') + 0.35 ? 0 : -0.5} ly={t > wd(15, 'pile') + 0.35 ? 0 : 0.9} />}>
        <Plates t={t} list={[PL('m', ['A', 0]), PL('f', ['B', 0]), PL('s', ['B', 1]), PL('b', ['B', 2])]} piles={{A: [760, 1000], B: [1440, 1000]}} s={1.12} />
        <TopFlag t={t} x={870} y={1000 - PH * 1.12 + 10} s={0.95} />
      </Counter>
    </G>
  );
};

/* 16 — again, and this time the moustache goes on last */
const S16: S = ({t}) => {
  const un = wd(16, 'undoes') + 0.12,
    bal = wd(16, 'Balloons') + 0.06,
    fast = wd(16, 'Sky') - 0.22,
    sky = wd(16, 'Sky') + 0.05,
    frm = wd(16, 'Frame') + 0.05,
    low = wd(16, 'And', 2) - 0.1,
    hit = wd(16, 'moustache') + 0.12,
    one = wd(16, 'One') - 0.1;
  if (t < fast) {
    const away = pr(t, bal - 0.75, bal + 0.35, ei) * 1100;
    return (
      <G>
        <Counter
          v={fly(t, [[L(16) - 0.4, 960, 600, 1.1], [un, 960, 590, 1.04], [fast, 900, 600, 1.12]])}
          behind={
            <g>
              <Print t={t} id="a16" e={{m: t < un - 0.4 ? 1 : 0, b: pr(t, bal, bal + 0.5, lin)}} x={1240} y={350} w={640} a={sn(t, 5) * 0.5} mood={t < un - 0.4 ? 'stern' : 'calm'} />
              <Folk t={t} {...SVC} x={400} lx={0.5} ly={0.4} a={Math.max(during(t, un - 0.6, un), during(t, bal - 0.6, bal)) * 3} />
            </g>
          }
        >
          <Plates t={t} list={[PL('m', ['A', 0], [un, ['B', 3]]), PL('f', ['B', 0]), PL('s', ['B', 1]), PL('b', ['B', 2])]} piles={{A: [760, 1010], B: [1370 + away, 1010]}} s={1.05} />
          <Plates t={t} list={[PL('b', ['sky', 0], [bal, ['A', 0], 0.5])]} piles={{A: [760, 1010], sky: [560, 300]}} s={1.05} hide="sky" />
        </Counter>
      </G>
    );
  }
  if (t < low) {
    const cs = mix(390, 90, pr(t, wd(16, 'This') - 0.4, wd(16, 'minutes') + 0.2, eio));
    return (
      <G>
        <Study
          t={t}
          v={fly(t, [[fast, 900, 590, 1.14], [frm + 0.2, 880, 580, 1.08], [low, 980, 520, 1.18]])}
          photo={<Photo t={t} id="b16" e={{b: 1, s: pr(t, sky - 0.1, sky + 0.4), f: pr(t, frm - 0.05, frm + 0.2, ei)}} mood="calm" />}
          far={<Clock x={1080} y={230} r={125} secs={cs} t={t} hot={t > wd(16, 'This') && t < low - 0.4} />}
          behind={<Folk t={t} id="ninawork" x={1190 + sn(t, 0.3) * 4} y={NY - 34 + Math.abs(sn(t, 0.24)) * 8} k={K} flip mood={t > frm ? 'happy' : 'calm'} lx={0.6} ly={0.6} />}
          printer={<g />}
        />
        <PileCard t={t} x={1640} y={850} s={0.95} list={[PL('b', ['A', 0]), PL('s', ['sky', 0], [sky, ['A', 1], 0.4]), PL('f', ['sky', 0], [frm, ['A', 2], 0.4])].filter((p, i) => t > [0, sky - 0.4, frm - 0.4][i])} />
      </G>
    );
  }
  if (t < one) {
    const P: [number, number] = [960, 1020],
      s = 1.7,
      y = P[1] - 3 * PH * s,
      q = pr(t, hit - 0.75, hit, ei),
      v = knock(fly(t, [[low, 960, 870, 1.55], [wd(16, 'very'), 960, 640, 1.2], [hit, 960, 560, 1.06], [one, 960, 550, 1.12]]), t, hit, 9);
    return (
      <G>
        <Counter v={v}>
          <Glow x={960} y={y - 60} r={520} c="#fff0a8" o={0.8 * pr(t, hit, hit + 0.3)} />
          <Plates t={t} list={[PL('b', ['A', 0]), PL('s', ['A', 1]), PL('f', ['A', 2])]} piles={{A: P}} s={s} />
          {t > hit - 0.75 && (
            <g>
              <PlateSide k="m" x={960} y={mix(y - 800, y, q)} s={s} sq={t > hit && t < hit + 0.3 ? Math.sin(((t - hit) / 0.3) * 3.14) : 0} />
            </g>
          )}
          <TopFlag t={t} x={1190} y={(t > hit ? y - PH * s : y) + 14} s={1.2} />
          {t > hit && [...Array(8)].map((_, i) => <Spark key={i} x={960 + Math.cos(i * 0.8) * 460} y={y - 90 + Math.sin(i * 0.8) * 160} r={30 * Math.max(0, sn(t, 0.9, i * 0.3))} c="#fff3b0" />)}
        </Counter>
      </G>
    );
  }
  return (
    <G>
      <Study
        t={t}
        v={fly(t, [[one, 1010, 620, 1.2], [LE(16) + 0.8, 1040, 680, 1.44]])}
        photo={<Photo t={t} id="c16" e={ALL} />}
        behind={<Folk t={t} id="ninapress" x={NX} y={NY - 48 + sn(t, 0.8) * 5} k={K} mood="sly" lx={-0.5} ly={0.6} />}
      />
    </G>
  );
};

const TICK = '#fffdf6';
const Sign: React.FC<{x: number; y: number; s: number; c?: string; children: string; o?: number; a?: number; k?: number}> = ({x, y, s, c = NAVY, children, o = 1, a = 0, k = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} opacity={o}>
    <Txt x={0} y={s * 0.36} s={s} c={c}>
      {children}
    </Txt>
  </g>
);

/* 17 — two each, for three aunts and four uncles */
const S17: S = ({t}) => {
  const pw = wd(17, 'prints'),
    hall = wd(17, 'Two') - 0.12,
    au = wd(17, 'aunts'),
    un = wd(17, 'uncles'),
    three = wd(17, 'Three'),
    plus = wd(17, 'plus'),
    four = wd(17, 'four', 2),
    times = wd(17, 'times'),
    fg = wd(17, 'Forget') - 0.12,
    br = wd(17, 'brackets'),
    el = wd(17, 'eleven'),
    sh = wd(17, 'short'),
    yrs = wd(17, 'years') - 0.1,
    ph = wd(17, 'phone') - 0.1;
  if (t < hall)
    return (
      <G>
        <Study
          t={t}
          v={fly(t, [[L(17) - 0.4, 1400, 580, 1.14], [pw, 1420, 660, 1.36], [hall, 1420, 670, 1.4]])}
          photo={<Photo t={t} id="a17" e={ALL} />}
          behind={
            <g>
              <Folk t={t} id="ninashock" x={1130} y={NY} k={K} mood="worry" lx={0.9} />
              <Folk t={t} id="grandlaugh" x={1690} y={NY - Math.abs(sn(t, 0.8)) * 8} k={K} mood="happy" lx={-0.6} ly={0.6} />
            </g>
          }
          printer={<Printer t={t} run={during(t, pw - 0.1, pw + 0.45, 0.1)} n="?" />}
        />
      </G>
    );
  if (t < fg) {
    const dbl = pr(t, times + 0.05, wd(17, 'two', 2) + 0.12, back),
      cy = 490,
      v = fly(t, [[hall, 960, 540, 1.04], [un, 960, 520, 1.12], [fg, 960, 520, 1.2]]),
      X = (i: number) => (i < 3 ? 606 + i * 112 : 988 + (i - 3) * 112),
      m = (i: number) => (i < 3 ? wd(17, 'three') + i * 0.13 : wd(17, 'four') + (i - 3) * 0.11);
    return (
      <G>
        <Place id="hall" v={v} d={1}>
          <BigScreen t={t} id="s17">
            {[...Array(7)].map((_, i) => (
              <Seat key={i} x={X(i)} y={cy} s={popIn(t, m(i)) * 1.05} uncle={i > 2} two={dbl} />
            ))}
            <Sign x={718} y={362} s={78} c={PLUM} k={popIn(t, three)}>3</Sign>
            <Sign x={909} y={362} s={78} k={popIn(t, plus)}>+</Sign>
            <Sign x={1156} y={362} s={78} k={popIn(t, four)}>4</Sign>
            <Sign x={965} y={748} s={84} c={CHERRY} k={popIn(t, times)}>× 2</Sign>
          </BigScreen>
          <Ground x={330} y={1040} r={170} />
          <Ground x={1625} y={1040} r={210} />
          <Folk t={t} id="auntpose" x={330} y={1042 - during(t, au - 0.1, au + 0.4) * 16} k={0.6} mood="stern" lx={0.8} ly={-0.2} />
          <Folk t={t} id="couple" x={1625} y={1042 - during(t, un - 0.1, un + 0.4) * 16} k={0.6} mood="happy" lx={-0.8} ly={-0.2} />
        </Place>
      </G>
    );
  }
  const drop = pr(t, br, br + 0.6, ei),
    v = knock(fly(t, [[fg, 960, 480, 1.12], [el, 960, 500, 1.16], [sh, 960, 540, 1.04], [LE(17) + 0.8, 960, 560, 1.12]]), t, el, 8),
    xs = [-330, -200, -70, 60, 190];
  return (
    <G>
      <Pass v={v}>
        <g transform={`rotate(${sn(t, 3) * 0.7} 960 255)`}>
          <Hook x={700} />
          <Hook x={1220} />
          <Card x={960} y={440} w={1080} h={240} c={TICK}>
            <g transform={`translate(${mix(110, -80, pr(t, el - 0.35, el))} 0)`}>
              {['3', '+', '4', '×', '2'].map((c, i) => (
                <Sign key={i} x={xs[i]} y={0} s={128} c={t > br + 0.4 && (i === 2 || i === 4) ? CHERRY : NAVY}>{c}</Sign>
              ))}
              <Sign x={-420} y={drop * 700} s={140} c="#a8701a" a={-drop * 160}>(</Sign>
              <Sign x={-2 + 0} y={drop * 760} s={140} c="#a8701a" a={drop * 190}>)</Sign>
              <Sign x={420} y={0} s={140} c={CHERRY} k={popIn(t, el - 0.03)}>= 11</Sign>
            </g>
          </Card>
        </g>
        {t < yrs + 0.1 && [0, 1, 2].map((i) => <Chair key={i} x={700 + i * 260} y={806} s={popIn(t, sh - 0.25 + i * 0.13) * 0.78 * (1 - pr(t, yrs - 0.1, yrs + 0.1))} />)}
        {[...Array(7)].map((_, i) => {
          const a = yrs + i * 0.13,
            q = popIn(t, a);
          return q > 0 ? <Phone key={i} t={t > ph - 0.5 ? t : a} x={360 + i * 200} y={750 - (t > ph - 0.5 ? Math.abs(sn(t, 0.22, i * 0.2)) * 14 : 0)} s={0.74 * q} i={i} /> : null;
        })}
      </Pass>
    </G>
  );
};

const POST = ['3', '4', '+', '2', '×'];
/* 18 — no brackets needed */
const S18: S = ({t}) => {
  const br = wd(18, 'brackets'),
    aft = wd(18, 'after'),
    num = wd(18, 'numbers'),
    post = wd(18, 'postfix'),
    un = pr(t, br - 0.1, br + 0.35, eio),
    fall = pr(t, br + 0.3, br + 0.8, ei),
    // the wide form ( 3 + 4 ) × 2 and the places in 3 4 + 2 ×
    xs: Record<string, number> = {'(': -420, '3': -320, '+': -190, '4': -60, ')': 40, '×': 170, '2': 310},
    to: Record<string, number> = {'3': -360, '4': -180, '+': 0, '2': 180, '×': 360},
    p1 = pr(t, aft - 0.5, aft + 0.35, eio),
    p2 = pr(t, num - 0.35, num + 0.4, eio),
    X: Record<string, number> = {
      '3': mix(xs['3'], to['3'], p1),
      '4': mix(xs['4'], to['4'], p1),
      '+': mix(xs['+'], to['+'], p1),
      '2': mix(xs['2'], to['2'], p2),
      '×': mix(xs['×'], to['×'], p2),
    },
    Y: Record<string, number> = {'+': -Math.sin(p1 * 3.14) * 118, '×': -Math.sin(p2 * 3.14) * 118},
    say = [wd(18, 'Three'), wd(18, 'four'), wd(18, 'plus'), wd(18, 'two'), wd(18, 'times')],
    walk = (p: number) => p > 0.02 && p < 0.98,
    v = knock(fly(t, [[L(18) - 0.4, 1000, 520, 1.04], [br, 1000, 480, 1.14], [num + 0.3, 985, 480, 1.12], [post, 960, 530, 1.06], [LE(18) + 0.8, 960, 530, 1.14]]), t, post, 8);
  return (
    <G>
      <Pass v={v} behind={<Folk t={t} id="stewserve" x={420} y={1279} k={0.74} mood={t > post ? 'happy' : 'calm'} lx={0.6} ly={-0.2} />}>
        <Hook x={800} />
        <Hook x={1360} />
        <Card x={1080} y={450} w={1000} h={270} c={TICK} a={sn(t, 4) * 0.5}>
          {['3', '+', '4', '×', '2'].map((c) => {
            const i = POST.indexOf(c),
              hop = Math.sin(cl((t - say[i] + 0.04) / 0.34) * 3.14),
              w = (c === '+' && walk(p1)) || (c === '×' && walk(p2));
            return (
              <g key={c} transform={`translate(${X[c]} ${(Y[c] || 0) - hop * 30})`}>
                {t > say[i] - 0.04 && t < (say[i + 1] || say[i] + 0.7) && <circle r={84} fill="#ffe08a" />}
                {w && (
                  <g stroke={LINE} strokeWidth={11} strokeLinecap="round" fill="none">
                    <path d={`M-16 44L${-20 + sn(t, 0.2) * 24} 86h16`} />
                    <path d={`M16 44L${20 - sn(t, 0.2) * 24} 86h16`} />
                  </g>
                )}
                <Sign x={0} y={0} s={140} c={'+×'.includes(c) ? CHERRY : NAVY}>{c}</Sign>
                {c === '+' && t > aft + 0.35 && t < say[0] - 0.1 && [0, 1].map((k) => <path key={k} d={`M${56 + k * 20} ${-60 - k * 14}q-12 20 0 26q12 -6 0 -26Z`} fill="#8fd0f0" stroke={LINE} strokeWidth={3} transform={`translate(0 ${((t * 60 + k * 20) % 34)})`} />)}
              </g>
            );
          })}
          {fall < 1 &&
            [['(', -1], [')', 1]].map(([c, d]) => (
              <Sign key={c as string} x={xs[c as string] + (d as number) * un * 40} y={-un * 90 + fall * 900} s={150} c="#a8701a" a={(d as number) * (un * 18 + fall * 90)}>
                {c as string}
              </Sign>
            ))}
        </Card>
        <Word t={t} a={post - 0.04} x={1080} y={690} s={92} c={CHERRY} r={-3}>POSTFIX</Word>
      </Pass>
    </G>
  );
};

/** Nina types the answer; Grandfather's finger comes down on the green light. Nobody mentions it */
const Pressed: React.FC<{t: number; a: number; v: View; id: string; nina?: boolean}> = ({t, a, v, id, nina = true}) => {
  const d = pr(t, a - 0.55, a, eio),
    p = pushDown(t, a);
  return (
    <Study
      t={t}
      v={v}
      photo={<Photo t={t} id={id} e={ALL} />}
      behind={
        <g>
          {nina && <Folk t={t} id="ninawork" x={1130 + sn(t, 0.32) * 3} y={NY - 34 + Math.abs(sn(t, 0.26)) * 6} k={K} flip mood="happy" lx={0.6} ly={0.7} />}
        </g>
      }
      printer={
        <g>
          <Printer t={t} n="14" ready={t > a} pressed={t > a ? 1 : 0} />
          <g clipPath="url(#behindDesk)">
            <Folk t={t} id="grandlaugh" x={1542 + (358 - 15) * K} y={1550 - 8 - (1 - d) * 90 + p * 10} k={K} mood="happy" lx={0.3} ly={-0.95} />
          </g>
        </g>
      }
    />
  );
};
/* 19 — the pile does the sum */
const S19: S = ({t}) => {
  const n3 = wd(19, 'three') + 0.08,
    n4 = wd(19, 'four') + 0.08,
    pl = wd(19, 'Plus'),
    pp = wd(19, 'pops') - 0.02,
    f1 = wd(19, 'pushes') - 0.06,
    n7 = wd(19, 'seven') + 0.1,
    n2 = wd(19, 'two') + 0.1,
    ti = wd(19, 'Times'),
    qq = wd(19, 'pops', 2) - 0.02,
    f2 = wd(19, 'pushes', 2) - 0.06,
    n14 = wd(19, 'fourteen') + 0.1,
    one = wd(19, 'One'),
    cut = wd(19, 'left') + 0.02;
  if (t > cut)
    return (
      <G>
        <Pressed t={t} a={wd(19, 'answer') + 0.12} id="a19" v={fly(t, [[cut, 1330, 600, 1.16], [LE(19) + 0.9, 1440, 640, 1.42]])} />
      </G>
    );
  const s = 1.36,
    P: [number, number] = [960, 812],
    air = 560,
    marks = [wd(19, 'Push') - 0.1, wd(19, 'Push', 2) - 0.1, pl - 0.1, wd(19, 'Push', 3) - 0.1, ti - 0.1, one - 0.1],
    cur = marks.filter((a) => t > a).length - 1,
    v = knock(knock(knock(fly(t, [[L(19) - 0.4, 960, 540, 1.04], [n3, 960, 600, 1.22], [ti, 960, 600, 1.26], [cut, 960, 612, 1.2]]), t, n7, 6), t, n14, 9), t, n3, 5);
  const drop = (a: number, y: number) => mix(air + 30, y, pr(t, a - 0.36, a, ei)),
    sq = (a: number) => (t > a && t < a + 0.3 ? Math.sin(((t - a) / 0.3) * 3.14) : 0);
  /** k lands on slot i at a; leaves at b for the place dx beside the sign; they meet at f */
  const Num: React.FC<{k: string; i: number; a: number; b?: number; dx?: number; f?: number; sum?: boolean}> = ({k, i, a, b = 1e9, dx = 0, f = 1e9, sum}) => {
    const y = P[1] - i * PH * s;
    if (t < a - (sum ? 0.36 : 0.5) || t > f + 0.12) return null;
    const c = pr(t, a - 0.5, a, eio);
    if (t < b) return sum ? <PlateSide k={k} x={P[0]} y={drop(a, y)} s={s} sq={sq(a)} /> : <PlateSide k={k} x={mix(620, P[0], c)} y={mix(650, y, c) - Math.sin(c * 3.14) * 110} s={s * mix(0.6, 1, c)} sq={sq(a)} />;
    const q = pr(t, b, b + 0.42, eio),
      m = pr(t, f - 0.12, f + 0.12, ei);
    return q < 0.4 ? <PlateSide k={k} x={P[0] + dx * q * 0.5} y={mix(y, air, q)} s={s} /> : <PlateFace k={k} x={P[0] + dx * q * (1 - m)} y={mix(y, air, q)} r={104 * mix(0.75, 1, q) * (1 - m * 0.4)} />;
  };
  const op = (c: string, a: number, f: number) => t > a + 0.1 && t < f + 0.05 && <Sign x={P[0]} y={air} s={150} c={CHERRY} k={popIn(t, a + 0.1)}>{c}</Sign>;
  return (
    <G>
      <Pass v={v} behind={<Folk t={t} id="stewserve" x={420} y={1279} k={0.74} mood={t > one ? 'happy' : 'calm'} lx={0.6} ly={0.3} a={Math.max(during(t, pp, pp + 0.6), during(t, qq, qq + 0.6)) * 2.5} />}>
        <Hook x={760} l={30} />
        <Hook x={1160} l={30} />
        <Card x={960} y={375} w={800} h={150} c={TICK}>
          {POST.map((c, i) => (
            <g key={i} transform={`translate(${(i - 2) * 148} 0)`}>
              {i === cur && <circle r={62} fill="#ffd76a" stroke={LINE} strokeWidth={4} />}
              <Sign x={0} y={0} s={100} c={i < cur ? '#b9c2ca' : '+×'.includes(c) ? CHERRY : NAVY}>{c}</Sign>
            </g>
          ))}
        </Card>
        {[f1, f2].map((f, i) => (
          <Glow key={i} x={P[0]} y={air} r={330 * during(t, f - 0.05, f + 0.35, 0.12)} c="#fff0a0" />
        ))}
        <ellipse cx={P[0] + 14} cy={P[1] + 6} rx={190 * s} ry={20 * s} fill="#2a2040" opacity={0.18} />
        <Num k="n3" i={0} a={n3} b={pp + 0.16} dx={-230} f={f1} />
        <Num k="n4" i={1} a={n4} b={pp} dx={230} f={f1} />
        {op('+', pp, f1)}
        <Num sum k="n7" i={0} a={n7} b={qq + 0.16} dx={-230} f={f2} />
        <Num k="n2" i={1} a={n2} b={qq} dx={230} f={f2} />
        {op('×', qq, f2)}
        <Num sum k="n14" i={0} a={n14} />
        {t > n14 && [...Array(8)].map((_, i) => <Spark key={i} x={P[0] + Math.cos(i * 0.8) * 390} y={P[1] - 50 + Math.sin(i * 0.8) * 110} r={30 * Math.max(0, sn(t, 0.8, i * 0.3))} c="#ffd76a" />)}
      </Pass>
    </G>
  );
};

/* 20 — heels on the stairs */
const S20: S = ({t}) => {
  const heel = wd(20, 'heels'),
    aunt = wd(20, 'The') - 0.05,
    press = wd(20, 'Nina') - 0.12,
    u = wd(20, 'undo'),
    kit = wd(20, 'once') - 0.12,
    last = wd(20, 'last'),
    lift = last + 0.72,
    close = wd(20, 'is') - 0.32,
    gone = wd(20, 'gone'),
    door = wd(20, 'What') - 0.12,
    noth = wd(20, 'Nothing'),
    tru = wd(20, 'true');
  if (t < press) {
    const step = (t - heel) / 0.42,
      fr = step - Math.floor(step),
      n = Math.floor(step),
      go = t < heel ? 0 : n + eio(cl(fr * 1.5)),
      x = 330 + go * 44,
      y = 1000 - go * 25 - Math.sin(cl(fr * 1.5) * 3.14) * 10 * (t > heel ? 1 : 0),
      v = t < aunt ? fly(t, [[L(20) - 0.4, 420, 930, 1.66], [aunt, 520, 890, 1.7]], 0.5) : fly(t, [[aunt, 600, 470, 1.32], [press, 640, 440, 1.5]], 0.5);
    return (
      <G>
        <Place id="stairs" v={v} d={1}>
          <Ground x={x} y={y + 2} r={110} />
          <Folk t={t} id="auntwalk" x={x} y={y} k={0.62} mood="stern" />
          {t > heel && fr < 0.5 && (
            <g stroke={GILT} strokeWidth={8} strokeLinecap="round" opacity={1 - fr * 2}>
              {[-60, -30, 0].map((a) => (
                <path key={a} d={`M0 0l34 0`} transform={`translate(${x + 86} ${y - 6}) rotate(${a}) translate(${20 + fr * 50} 0)`} />
              ))}
            </g>
          )}
        </Place>
      </G>
    );
  }
  if (t < kit)
    return (
      <G>
        <Study
          t={t}
          v={knock(fly(t, [[press, 1130, 640, 1.36], [kit, 1110, 730, 1.62]]), t, u + 0.05, 9)}
          undo={pushDown(t, u + 0.05)}
          photo={<Photo t={t} id="a20" e={ALL} />}
          behind={<Folk t={t} id="ninapress" x={NX} y={NY + pushDown(t, u + 0.05) * 12 - (1 - pr(t, u - 0.3, u)) * 40} k={K} mood="shock" lx={t < u - 0.2 ? 0.9 : -0.5} ly={0.4} />}
          printer={<Printer t={t} n="14" ready />}
        />
      </G>
    );
  if (t < close) {
    const s = 1.12,
      A: [number, number] = [780, 1010],
      B: [number, number] = [1400, 1010];
    return (
      <G>
        <Counter v={fly(t, [[kit, 900, 600, 1.08], [last, 860, 640, 1.26], [close, 960, 620, 1.16]])} behind={<Folk t={t} {...SVC} x={420} lx={0.5} ly={0.4} a={during(t, lift - 0.7, lift) * 3} />}>
          <Glow x={A[0]} y={A[1] - 3.5 * PH * s} r={420} c="#fff0a8" o={0.9 * during(t, last - 0.7, lift - 0.5)} />
          <Plates t={t} list={[PL('b', ['A', 0]), PL('s', ['A', 1]), PL('f', ['A', 2]), PL('m', ['A', 3], [lift, ['B', 0], 0.7])]} piles={{A, B}} s={s} />
          <TopFlag t={t} x={A[0] + 120} y={A[1] - (t < lift - 0.65 ? 4 : 3) * PH * s + 10} s={0.95} />
          <ellipse cx={B[0]} cy={B[1] - 8} rx={200} ry={26} fill="none" stroke="#9fb0bd" strokeWidth={4} strokeDasharray="16 11" opacity={t < lift ? 0.8 : 0} />
        </Counter>
      </G>
    );
  }
  if (t < door) {
    const v = fly(t, [[close, 960, 380, 1.75], [door, 960, 500, 1.18]], 0.5);
    return (
      <G>
        <Zoom x={v.cx} y={v.cy} z={v.z}>
          <Photo t={t} id="b20" e={{m: t < gone ? 1 : 0, b: 1, s: 1, f: 1}} mood={t < gone ? 'stern' : 'calm'} />
          <Poof t={t} a={gone} x={960} y={300} r={52} n={9} c="#ffffff" />
        </Zoom>
      </G>
    );
  }
  const quiet = t > tru - 0.1,
    asks = wd(20, 'asks') - 0.2,
    face = noth - 0.1,
    wide = wd(20, 'For') - 0.1;
  return (
    <G>
      <Study
        t={t}
        v={t < asks ? fly(t, [[door, 1330, 560, 1.12], [asks, 1330, 560, 1.18]]) : t < face ? fly(t, [[asks, 1560, 470, 1.52], [face, 1580, 455, 1.58]], 0.5) : t < wide ? fly(t, [[face, 1290, 620, 1.55], [wide, 1290, 610, 1.6]], 0.5) : fly(t, [[wide, 1300, 590, 1.08], [LE(20) + 0.8, 1330, 580, 1.2]], quiet ? 0.4 : 1)}
        photo={<Photo t={t} id="c20" e={{b: 1, s: 1, f: 1}} mood="calm" />}
        far={<Clock x={1100} y={232} r={92} secs={20} t={t} />}
        behind={
          <g>
            <Folk t={t} id="grandstand" x={1030} y={NY + 20} k={K} mood={t > noth ? 'worry' : 'happy'} lx={t > noth ? -0.8 : 0.8} ly={t > noth ? -0.9 : 0} />
            <Folk t={t} id="auntpose" x={mix(1990, 1745, pr(t, door - 0.2, door + 0.5, eo))} y={NY - 6} k={K} mood="stern" lx={-0.8} ly={0.1} shut={during(t, tru + 0.05, tru + 0.3, 0.1)} />
          </g>
        }
        printer={<Printer t={t} n="14" ready />}
      >
        <Folk t={t} id="ninahide" x={1330} y={1530} k={0.85} mood={t > wd(20, 'second') ? 'worry' : t > noth - 0.1 ? 'happy' : 'shock'} lx={quiet ? 0 : sn(t, 1.3) * 0.9} ly={0} />
      </Study>
    </G>
  );
};

/* 21 — paper is not on the pile */
const S21: S = ({t}) => {
  const pr0 = wd(21, 'printer'),
    st = wd(21, 'starts'),
    gf = wd(21, 'Grandfather') - 0.1,
    pre = wd(21, 'pressed'),
    fo = wd(21, 'Fourteen') - 0.12,
    stair = wd(21, 'fourteen', 2) - 0.12,
    can = wd(21, 'Can') - 0.1,
    no = wd(21, 'No'),
    pap = wd(21, 'paper'),
    own = wd(21, 'knows') - 0.2,
    clean: Edits = {b: 1, s: 1, f: 1};
  if (t < gf) {
    const run = during(t, pr0, pr0 + 0.14, 0.05) + pr(t, st - 0.05, st + 0.1);
    return (
      <G>
        <Study
          t={t}
          v={fly(t, [[L(21) - 0.4, 1330, 600, 1.2], [pr0 - 0.05, 1440, 790, 1.62], [gf, 1450, 800, 1.7]])}
          photo={<Photo t={t} id="a21" e={clean} mood="calm" />}
          behind={
            <g>
              <Folk t={t} id="ninashock" x={1130} y={NY} k={K} mood="shock" lx={0.9} ly={0.4} />
              <Folk t={t} id="auntpose" x={1745} y={NY - 6} k={K} mood="stern" lx={-0.9} ly={0.6} />
            </g>
          }
          printer={<Printer t={t} n="14" ready run={run} />}
        >
          {t > st && <Print t={t} id="p21" e={ALL} x={1450} y={mix(905, 965, pr(t, st, gf))} w={200} sy={mix(0.05, 0.55, pr(t, st, gf))} />}
        </Study>
      </G>
    );
  }
  if (t < fo) {
    const k = popIn(t, gf - 0.02, 0.3);
    return (
      <G>
        <Pic id="study_blur" x={-96} y={-54} w={2112} />
        <g transform={`translate(960 540) rotate(${-2 + sn(t, 5)}) scale(${mix(0.8, 0.9, k)})`}>
          <rect x={-990} y={-570} width={1980} height={1140} rx={40} fill="#fffdf6" stroke={LINE} strokeWidth={9} />
          <clipPath id="memo">
            <rect x={-950} y={-530} width={1900} height={1060} rx={24} />
          </clipPath>
          <g clipPath="url(#memo)">
            <g transform="translate(-960 -540)">
              <Pressed t={t} a={pre + 0.05} id="b21" v={fly(t, [[gf, 1500, 640, 1.45], [fo, 1540, 660, 1.62]])} />
              <rect width={1920} height={1080} fill="#ffe2a0" opacity={0.22} />
            </g>
          </g>
        </g>
      </G>
    );
  }
  if (t < stair)
    return (
      <G>
        <Study
          t={t}
          v={fly(t, [[fo, 1330, 620, 1.2], [stair, 1290, 560, 1.06]])}
          photo={<Photo t={t} id="c21" e={clean} mood="calm" />}
          behind={
            <g>
              <Folk t={t} id="grandstand" x={1030} y={NY + 20 - Math.abs(sn(t, 0.5)) * 12} k={K} mood="laugh" />
              <Folk t={t} id="auntpose" x={1745} y={NY - 6} k={K} mood="shock" lx={-0.6} ly={-0.5} />
            </g>
          }
          printer={<Printer t={t} n="14" ready run={1} />}
        >
          <Folk t={t} id="ninahide" x={1330} y={1530} k={0.85} mood="shock" lx={sn(t, 0.5)} ly={-0.6} />
          {[...Array(14)].map((_, i) => {
            const a = fo + i * 0.075,
              q = (t - a) / 1.15;
            return q <= 0 || q > 1.4 ? null : <Print key={i} t={t} id={'q' + i} e={ALL} x={1450 + (rnd(i * 3) - 0.62) * 1500 * q} y={840 - Math.sin(cl(q * 0.8) * 3.14) * (520 + 200 * rnd(i)) + q * q * 260} w={mix(120, 330, cl(q * 1.6))} a={(rnd(i * 7) - 0.5) * 110 * q} />;
          })}
        </Study>
      </G>
    );
  if (t < can)
    return (
      <G>
        <Place id="stairs" v={fly(t, [[stair, 780, 640, 1.14], [can, 660, 700, 1.3]])} d={1}>
          {[...Array(14)].map((_, i) => {
            const lane = (i % 3) - 1,
              u = cl((t - stair + 0.75 - i * 0.1) / 1.55),
              st7 = u * 9,
              f = st7 - Math.floor(st7),
              q = (Math.floor(st7) + eio(f)) / 9,
              x = mix(1130, 330, q) + lane * mix(46, 128, q),
              y = mix(445, 985, q) - Math.sin(f * 3.14) * 26 + lane * 7;
            return u <= 0 ? null : <Print key={i} t={t} id={'r' + i} e={ALL} x={x - (u >= 1 ? (13 - i) * 12 : 0)} y={y - 60} w={mix(130, 330, q)} a={(rnd(i) - 0.5) * 24 + sn(t, 0.5, rnd(i)) * 4} />;
          })}
        </Place>
      </G>
    );
  const s = 1.12,
    A: [number, number] = [860, 1010],
    q = pr(t, pap - 0.5, wd(21, 'not') + 0.2, eio),
    str = pr(t, wd(21, 'it') + 0.12, wd(21, 'it') + 0.5, eio),
    shake = during(t, no - 0.05, no + 0.7, 0.1) * sn(t, 0.34) * 0.9;
  return (
    <G>
      <Counter
        v={t < own ? fly(t, [[can, 860, 610, 1.12], [no, 1000, 590, 1.15], [own, 1000, 590, 1.2]]) : t < pap - 0.62 ? fly(t, [[own, 800, 800, 1.46], [pap, 820, 800, 1.56]], 0.5) : fly(t, [[pap - 0.62, 1020, 600, 1.06], [LE(21) + 0.8, 1090, 640, 1.2]])}
        behind={t > own && t < pap - 0.62 ? null : <Folk t={t} id="stewsorry" x={1190} y={1400} k={0.9} mood={t > no - 0.1 && t < no + 1 ? 'worry' : 'calm'} lx={shake + (t > pap - 0.4 ? 0.7 : t > no + 0.7 ? -0.6 : 0)} ly={t > no + 0.7 ? 0.8 : 0} a={shake * 2} />}
      >
        <Glow x={A[0]} y={A[1] - 90} r={420} c="#fff0a8" o={0.8 * during(t, wd(21, 'its') - 0.1, pap)} />
        <Plates t={t} list={[PL('b', ['A', 0]), PL('s', ['A', 1]), PL('f', ['A', 2])]} piles={{A}} s={s} />
        <TopFlag t={t} x={A[0] + 120} y={A[1] - 3 * PH * s + 10} s={0.9} />
        <Ground x={430} y={1010} r={74} />
        <Folk t={t} id="ninaplead" x={430} y={1012} k={0.26} mood="worry" lx={0.9} ly={-0.5} a={t < no ? sn(t, 0.5) * 2 : 0} />
        {q > 0 && <Print t={t} id="s21" e={ALL} x={mix(1750, 1400, q) + Math.sin(q * 11) * 90 * (1 - q) + str * 12} y={mix(-80, 925, q)} w={mix(380, 430, q)} a={mix(-20, 7, q) + Math.sin(q * 11) * 12 * (1 - q) - str * 7} sy={mix(1, 0.72, pr(q, 0.8, 1))} />}
      </Counter>
    </G>
  );
};

/* 22 — and her aunt kept it */
const S22: S = ({t}) => {
  const one = wd(22, 'one'),
    suits = wd(22, 'It') - 0.12,
    two = wd(22, 'two'),
    so = wd(22, 'So') - 0.12,
    moust = wd(22, 'moustache'),
    kept = wd(22, 'kept') + 0.1,
    laugh = LE(22) + 0.45,
    recap = LE(22) + 1.75,
    clean: Edits = {b: 1, s: 1, f: 1};
  if (t < suits)
    return (
      <G>
        <Place id="hall" v={fly(t, [[L(22) - 0.4, 960, 560, 1.03], [one, 960, 570, 1.1], [suits, 960, 560, 1.14]], 0.6)} d={1}>
          <BigScreen t={t} id="a22" e={clean} />
          <Clock x={1650} y={300} r={96} secs={0} t={t} hot={t < L(22) + 0.7} />
          <Ground x={250} y={1040} r={160} />
          <Ground x={590} y={1040} r={160} />
          <Ground x={1430} y={1040} r={200} />
          <Folk t={t} id="grandstand" x={250} y={1042} k={0.6} mood="shock" lx={0.9} />
          <Folk t={t} id="ninahide" x={560} y={1042} k={0.6} mood="worry" lx={0.9} />
          <Folk t={t} id="couple" x={1430} y={1042} k={0.6} mood="shock" lx={-0.9} />
          <Ground x={960} y={1062} r={170} />
          <Folk t={t} id="auntpose" x={960} y={1066} k={0.66} mood="stern" ly={0.95} lx={sn(t, 2.2) * 0.4} />
          <Print t={t} id="b22" e={ALL} x={960} y={625} w={250} a={sn(t, 3) * 1.2} />
        </Place>
      </G>
    );
  if (t < so) {
    const x = 800,
      y = 1290,
      k = 0.86,
      [hx, hy] = at('auntadmire', x, y, 436, 210, k),
      p = pr(t, two - 0.55, two + 0.05, eio),
      tw = sn(t, 0.5) * during(t, wd(22, 'me') - 0.1, wd(22, 'says') + 0.3, 0.1);
    return (
      <G>
        <Place id="hall" v={fly(t, [[suits, 880, 550, 1.16], [so, 980, 560, 1.08]])} d={1}>
          <BigScreen t={t} id="c22" e={clean} />
          <Folk t={t} id="grandstand" x={1610} y={1150 + 0} k={0.72} a={-13 * during(t, wd(22, 'says') - 0.4, wd(22, 'takes') + 0.5, 0.4)} mood="happy" lx={-0.8} ly={0.2} />
          <Folk t={t} id="auntadmire" x={x} y={y} k={k} mood="sly" lx={0.8} ly={0.2} a={tw} />
          <Print t={t} id="d22" e={ALL} x={hx + 66} y={hy - 62} w={270} a={5 + tw * 2} />
          <path d="M1070 880L1040 1200H1620L1590 880Z" fill="#ffffff" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
          <path d="M1150 900L1136 1200M1260 905V1200M1400 905V1200M1510 900L1526 1200" stroke="#cfdae2" strokeWidth={7} />
          <ellipse cx={1330} cy={880} rx={262} ry={36} fill="#ffffff" stroke={LINE} strokeWidth={5} />
          <ellipse cx={1330} cy={874} rx={236} ry={28} fill="url(#uSilver)" stroke={LINE} strokeWidth={4} />
          {[...Array(12)].map((_, i) => (
            <Print key={i} t={t} id={'e' + i} e={ALL} x={1180 + (i % 6) * 60} y={758 + Math.floor(i / 6) * 64} w={190} a={-10 + (i % 6) * 4} />
          ))}
          <Print t={t} id="f22" e={ALL} x={mix(1500, hx + 96, p)} y={mix(815, hy - 40, p) - Math.sin(p * 3.14) * 130} w={mix(200, 270, p)} a={mix(8, 14, p)} />
        </Place>
      </G>
    );
  }
  const m = popIn(t, kept, 0.42),
    lol = t > laugh && t < laugh + 0.85,
    gave = during(t, moust - 0.1, moust + 0.75, 0.15),
    out = pr(t, laugh + 0.1, laugh + 0.4, eo),
    v = knock(fly(t, [[so, 960, 520, 1.02], [kept - 0.2, 960, 420, 1.42], [laugh, 960, 420, 1.46], [recap, 960, 500, 1.1]], 0.6), t, kept, 8);
  return (
    <G>
      <Place id="hall" v={v} d={1}>
        <BigScreen t={t} id="g22" e={clean} />
        <Folk t={t} id="grandlaugh" x={1560} y={1180} k={0.74} mood={t > kept ? 'laugh' : 'happy'} lx={-0.9} />
        <Folk t={t} id="couple" x={235} y={1180} k={0.74} mood={t > kept + 0.1 ? 'laugh' : 'happy'} lx={0.8} />
        <Folk t={t} id="ninaplead" x={560} y={1190} k={0.74} mood={t > kept + 0.25 ? 'laugh' : t > kept - 0.6 ? 'worry' : 'happy'} lx={0.8} ly={-0.4} />
        <Folk t={t} id="auntpose" x={960} y={1400 - (lol ? Math.abs(sn(t, 0.4)) * 7 : 0)} k={0.98} mood={lol ? 'laugh' : t > kept - 0.5 ? 'sly' : 'calm'} lx={0} ly={0} m={m} ms={1 + (t > kept ? Math.exp(-(t - kept) * 5) * Math.sin((t - kept) * 24) * 0.25 : 0)} />
        <g opacity={gave}>
          <Print t={t} id="h22" e={ALL} x={1262} y={580} w={360} a={5 + sn(t, 1.4) * 2} />
        </g>
        <Popper x={1290} y={478} a={-60} out={out} s={popIn(t, kept + 0.35)} />
        {t > kept && t < kept + 1 && [...Array(8)].map((_, i) => <Spark key={i} x={960 + Math.cos(i * 0.8) * 230 * eo(cl((t - kept) / 0.5))} y={285 + Math.sin(i * 0.8) * 150 * eo(cl((t - kept) / 0.5))} r={34 * (1 - cl((t - kept) / 0.9))} c="#ffd76a" />)}
      </Place>
      <Confetti t={t} a={laugh + 0.1} x={1450} y={420} n={90} v={1100} life={4} />
      <Confetti t={t} a={laugh + 0.3} x={300} y={420} n={70} v={1000} life={4} seed={5} />
      <Recap t={t} a={recap} rows={['stack: last in, first out', 'push and pop: only at the top', 'pop an empty stack: underflow', 'Python list: append(), pop()', 'postfix 3 4 + 2 × = 14']} />
    </G>
  );
};
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd76a', 960, 500]},
  {C: S2, from: ['#fffdf6', 800, 560]},
  {C: S3, from: ['#ff9a93', 960, 700]},
  {C: S4, from: ['#8fc0e2', 900, 600]},
  {C: S5, k: 'zoom'},
  {C: S6, k: 'cut'},
  {C: S7, from: ['#bfe0f2', 960, 640]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#ffb7ae', 700, 860]},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#ff9a93', 1000, 860]},
  {C: S12, from: ['#ffe08a', 960, 700]},
  {C: S13, from: ['#9fdcff', 1100, 800]},
  {C: S14, from: ['#bfe0f2', 960, 640]},
  {C: S15, from: ['#ffe08a', 1500, 560]},
  {C: S16, k: 'cut'},
  {C: S17, from: ['#fffdf6', 1450, 700]},
  {C: S18, k: 'cut'},
  {C: S19, k: 'cut'},
  {C: S20, from: ['#ffd76a', 500, 900]},
  {C: S21, k: 'cut'},
  {C: S22, from: ['#d9b3dd', 960, 560]},
];
