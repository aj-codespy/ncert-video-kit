// "How Do You Trap Light Inside a Hair of Glass?"  One scene per line of script.txt.
import React from 'react';
import {held, ASIA, INDIA, mapXY, Confetti, Glow, L, LE, Layer, Motes, Pic, Place, Poof, Pop, Rays, Recap, Shimmer, Spark, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {
  AngleArc, Splash, Bubbles, Cable, Card, Cone, Gem, INK, Kid, Lumi, Mango, Mirror, N_DIAMOND, N_GLASS, N_WATER, Normal, Paint, Phone, Photo, Ray, Repeater, RingGem, Small, Soda, Split, SY, Thread, Tick, Torch,
  inside, mixc, along, at, atR, bendLine, brilliant, crit, cut, inOut, lin, outAngle, plen, popIn, tip, trace, tube,
} from './cast';

type T = {t: number};
const DEG = Math.PI / 180;
const CRIT = crit(N_WATER); // 48.75
const GRAZE = CRIT - 0.02; // a hair under the critical angle: the ray just gets out, flat along the water

/* ---------- the pool rig: Nani on the lounger, Meher kneeling on the floor, and the torch's light between them ---------- */
const NX = 185,
  NY = 596,
  GH = 472; // everybody in the half-and-half pool is drawn at this scale
const MX = 1476,
  MY = 1040;
const NANI_EYE = at('nani_sip', NX, NY, GH, 633, 184);
/** where Meher's torch is, and the light's path, for an aim `th` degrees from straight up (towards Nani) */
const aim = (th: number, mx = MX, my = MY) => {
  const rot = (66 - th) * 0.42,
    fist = atR('meher_aim', mx, my, GH, 690, 132, rot, true),
    h = -90 - th,
    dx = Math.cos(h * DEG),
    dy = Math.sin(h * DEG),
    s = 0.55,
    o: P = [fist[0] + dx * 70 * s, fist[1] + dy * 70 * s],
    tp = tip(o[0], o[1], h, s),
    hit: P = [tp[0] - (tp[1] - SY) * Math.tan(th * DEG), SY],
    out = outAngle(th);
  const end: P =
    out === null
      ? [hit[0] - (1060 - SY) * Math.tan(th * DEG), 1060]
      : [hit[0] - Math.sin(out * DEG) * 1600, SY - Math.cos(out * DEG) * 1600];
  return {rot, o, h, s, tp, hit, out, end, pts: [tp, hit, end] as P[]};
};
const NaniLounge: React.FC<{t: number; mood?: any; lx?: number; ly?: number; straw?: number; flash?: number}> = ({t, mood = 'sly', lx = 0.6, ly = 0, straw, flash = 0}) => {
  const g = at('nani_sip', NX, NY, GH, 432, 405);
  return (
    <g>
      <Kid t={t} id="nani_sip" x={NX} y={NY} gh={GH} mood={mood} lx={lx} ly={ly} seed={0.2} />
      <Soda t={t} x={g[0]} y={g[1]} s={0.3} straw={straw ?? -14 + sn(t, 3) * 4} />
      {flash > 0 && (
        <g>
          <Glow x={NANI_EYE[0]} y={NANI_EYE[1]} r={120} c="#fff6c0" o={flash} />
          <Spark x={NANI_EYE[0] - 14} y={NANI_EYE[1] - 4} r={34 * flash} c="#ffffff" />
          <Spark x={NANI_EYE[0] + 16} y={NANI_EYE[1] - 2} r={26 * flash} c="#ffffff" />
        </g>
      )}
    </g>
  );
};
const MeherKneel: React.FC<{t: number; th: number; on?: number; mood?: any; tag?: number; mx?: number}> = ({t, th, on = 1, mood = 'calm', tag = 0, mx = MX}) => {
  const A = aim(th, mx);
  return (
    <g>
      <ellipse cx={mx + 20} cy={MY + 4} rx={150} ry={16} fill="#1d5a78" opacity={0.25} />
      <Kid t={t} id="meher_aim" x={mx} y={MY} gh={GH} a={A.rot} flip mood={mood} lx={-0.6} ly={-0.6} seed={0.7} />
      <Torch t={t} x={A.o[0]} y={A.o[1]} a={A.h} s={A.s} on={on} tag={tag} />
      <Bubbles t={t} x={at('meher_aim', mx, MY, GH, 400, 260, true)[0]} y={at('meher_aim', mx, MY, GH, 400, 260, true)[1]} top={SY + 8} n={5} s={0.7} seed={3} />
    </g>
  );
};
/** the light: a cone near the torch, a ray to the surface, and on from there (`len` = how far it has got) */
const Light: React.FC<{t: number; th: number; len: number; on?: number; mx?: number; id: string; w?: number}> = ({t, th, len, on = 1, mx = MX, id, w = 8}) => {
  if (on <= 0) return null;
  const A = aim(th, mx);
  return (
    <g opacity={on}>
      <Cone x={A.tp[0]} y={A.tp[1]} a={A.h} len={Math.min(len, 340)} id={id} o={0.8} />
      <Ray t={t} pts={A.pts} len={len} w={w} />
      {len > plen(A.pts.slice(0, 2)) && <Glow x={A.hit[0]} y={A.hit[1]} r={90} c="#fff6c0" o={0.9} />}
    </g>
  );
};
/** a question mark made of bubbles */
const QBubbles: React.FC<{t: number; x: number; y: number; p: number; s?: number}> = ({t, x, y, p, s = 1}) => {
  if (p <= 0) return null;
  const pts: P[] = [];
  for (let a = -200; a <= 70; a += 22) pts.push([Math.cos(a * DEG) * 60, -80 + Math.sin(a * DEG) * 60]);
  pts.push([12, 10], [0, 40], [0, 70], [0, 125]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {pts.map(([px, py], i) => {
        const q = pr(p, i / pts.length * 0.7, i / pts.length * 0.7 + 0.3, back),
          r = i === pts.length - 1 ? 22 : 15 + rnd(i) * 6;
        return (
          <g key={i} transform={`translate(${px + sn(t, 1.4, i * 0.1) * 4} ${py + (1 - q) * 120}) scale(${q})`}>
            <circle r={r} fill="#e8fbff" fillOpacity={0.35} stroke="#fff" strokeWidth={4} />
            <circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.28} fill="#fff" />
          </g>
        );
      })}
    </g>
  );
};

/* 0  Meher is losing a bet ... the light simply refuses to leave. */
const S0: React.FC<T> = ({t}) => {
  const fromW = wd(0, 'From') - 0.1,
    flash = wd(0, 'flashes'),
    noth = wd(0, 'nothing'),
    water = wd(0, 'water') - 0.15,
    ref = wd(0, 'refuses');
  if (t < fromW) {
    // shot A: under the water, Meher swims in and clicks on her new torch: a burst of light, in the middle
    const CLICK = 0.55;
    const v = fly(t, [[0, 560, 600, 1.35], [fromW, 1000, 620, 1.22]]);
    const sx = mix(-380, 980, pr(t, 0, fromW - 0.2, eo)),
      sy = 760 + sn(t, 1.6) * 14,
      [fx, fy] = at('meher_swim', sx, sy, 560, 1330, 282);
    return (
      <g>
        <Paint />
        <Place id="deep" v={v} d={0.6} />
        <Layer v={v}>
          <Shimmer t={t} y0={0} y1={300} n={60} c="#ffffff" o={0.4} />
          <ellipse cx={sx + 40} cy={1010} rx={300} ry={24} fill="#1d5a78" opacity={0.18} />
          <Cone x={fx + 40} y={fy} a={-2} len={mix(200, 900, pr(t, CLICK, CLICK + 0.5, eo))} w={0.16} id="c0a" o={0.9 * pr(t, CLICK, CLICK + 0.15)} />
          {t > CLICK && t < CLICK + 1.2 && <Rays x={fx + 40} y={fy} n={14} r={mix(100, 380, pr(t, CLICK, CLICK + 0.6, eo))} c="#fff6c0" o={0.5 * (1 - pr(t, CLICK + 0.5, CLICK + 1.2))} a={t * 40} />}
          <Kid t={t} id="meher_swim" x={sx} y={sy} gh={560} a={sn(t, 1.6) * 2} mood={t > CLICK + 0.3 ? 'happy2' : 'calm'} lx={0.8} seed={0.3} />
          <Torch t={t} x={fx + 26} y={fy} a={-2} s={0.62} on={t > CLICK ? 1 : 0} tag={1} />
          {t > CLICK && t < CLICK + 1.2 && (
            <g opacity={1 - pr(t, CLICK + 0.5, CLICK + 1.2)}>
              <Glow x={fx + 40} y={fy} r={mix(60, 260, pr(t, CLICK, CLICK + 0.3, eo))} c="#ffffff" o={0.95} />
              <Spark x={fx + 44} y={fy} r={mix(30, 110, pr(t, CLICK, CLICK + 0.25, back))} c="#ffffff" />
            </g>
          )}
          <Bubbles t={t} x={sx + 160} y={sy - 250} top={0} n={8} seed={1} />
        </Layer>
        <Motes t={t} n={30} c="#ffffff" o={0.45} r={3} vy={-26} />
        <Pop t={t} a={wd(0, 'bet')} b={fromW + 0.2} x={1360} y={210} s={92} c="#ffd23a" r={-3}>
          LOSING A BET
        </Pop>
      </g>
    );
  }
  const th = 62,
    A = aim(th);
  if (t < water) {
    // shot B: the whole pool, cut in half; the flashes never get out
    const v = fly(t, [[fromW, 1250, 720, 1.42], [flash, 1150, 650, 1.22], [noth - 0.3, 760, 560, 1.04], [water, 700, 540, 1.06]]);
    const pulse = t < flash ? 0 : Math.floor((t - flash) * 2.4) % 2 === 0 ? 1 : 0.15;
    const len = t < flash ? 0 : 3000;
    return (
      <g>
        <Paint />
        <Split t={t} v={v} mirror={pulse * 0.55} win={[A.hit[0] - 900, A.hit[0] - 120]}>
          <NaniLounge t={t} mood={t > noth ? 'sly' : 'calm'} lx={t > noth ? -0.2 : 0.7} />
          <QBubbles t={t} x={NANI_EYE[0] + 150} y={NANI_EYE[1] - 110} p={0} />
          <Light t={t} th={th} len={len} on={pulse} id="c0b" />
          <MeherKneel t={t} th={th} on={pulse} mood={t > noth ? 'worry' : 'calm'} />
          {t > noth && <Poof t={t} a={noth} x={NANI_EYE[0] + 380} y={SY - 4} r={60} c="#ffffff" />}
        </Split>
        <Card t={t} a={noth} b={water + 0.4} x={NANI_EYE[0] + 230} y={NANI_EYE[1] - 120} s={46}>
          nothing
        </Card>
      </g>
    );
  }
  // shot C: up close: a brand new torch, a clear pool, and light that will not go
  const v = fly(t, [[water, A.o[0] - 40, A.o[1] - 30, 1.6], [wd(0, 'new') + 0.3, A.o[0] - 80, A.o[1] - 60, 1.55], [ref - 0.4, A.hit[0] + 60, SY + 60, 1.5], [LE(0) + 1, A.hit[0] + 20, SY + 120, 1.4]]);
  const L0 = plen(A.pts.slice(0, 2)),
    q = pr(t, wd(0, 'light') - 0.2, ref, eio),
    back2 = pr(t, ref + 0.35, LE(0) + 0.6, eio),
    pos = back2 > 0 ? along(A.pts, L0 + back2 * 380) : along(A.pts, q * L0 - 4),
    bonk = Math.exp(-((t - ref) * (t - ref)) / 0.02);
  return (
    <g>
      <Paint />
      <Split t={t} v={knock(v, t, ref, 10)} mirror={0.6} win={[A.hit[0] - 900, A.hit[0] - 120]}>
        <NaniLounge t={t} />
        <Light t={t} th={th} len={3000} id="c0c" />
        <MeherKneel t={t} th={th} tag={1} mood="worry" />
        <Lumi t={t} x={pos[0]} y={pos[1]} r={38} a={pos[2]} mood={t > ref ? 'sly' : 'happy2'} arms={t > ref ? 'cross' : 'none'} sq={bonk} tail={t > ref ? 0.6 : 1} ly={-0.6} />
      </Split>
      <Card t={t} a={wd(0, 'clear')} b={wd(0, 'torch', 2)} x={A.hit[0] - 160} y={SY - 120} s={44}>
        clear water
      </Card>
    </g>
  );
};

/* ---------- the pool from the deck, as painted: Nani on the lounger, the mango on its little table ---------- */
const PX = 143,
  PY = 960,
  PGH = 598;
const SideTable: React.FC<{t: number; x: number; y: number; mango?: number; tilt?: number}> = ({t, x, y, mango = 1, tilt = 0}) => (
  <g strokeLinejoin="round">
    <ellipse cx={x} cy={y + 6} rx={80} ry={14} fill="#5d4a3a" opacity={0.25} />
    <path d={`M${x - 8} ${y}L${x - 5} ${y - 120}H${x + 5}L${x + 8} ${y}Z`} fill="url(#pRose)" stroke={INK} strokeWidth={4} />
    <ellipse cx={x} cy={y} rx={46} ry={9} fill="url(#pRose)" stroke={INK} strokeWidth={4} />
    <ellipse cx={x} cy={y - 124} rx={96} ry={20} fill="#fffaf0" stroke={INK} strokeWidth={5} />
    <path d={`M${x - 70} ${y - 128}Q${x} ${y - 140} ${x + 60} ${y - 130}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.8} />
    {mango > 0 && <Mango t={t} x={x} y={y - 170} s={0.62 * mango} a={tilt} plate />}
  </g>
);
const DeckNani: React.FC<{t: number; mood?: any; lx?: number; ly?: number; straw?: number}> = ({t, mood = 'calm', lx = 0, ly = 0, straw}) => {
  const g = at('nani_sip', PX, PY, PGH, 432, 405);
  return (
    <g>
      <ellipse cx={PX + 60} cy={PY + 4} rx={170} ry={18} fill="#6b5a48" opacity={0.2} />
      <Kid t={t} id="nani_sip" x={PX} y={PY} gh={PGH} mood={mood} lx={lx} ly={ly} seed={0.2} />
      <Soda t={t} x={g[0]} y={g[1]} s={0.38} straw={straw ?? -14 + sn(t, 3) * 4} />
    </g>
  );
};

/* 1  Nani sips her lime soda ... Again, says Nani. */
const S1: React.FC<T> = ({t}) => {
  const a = L(1) - 0.32,
    thirty = wd(1, 'thirty'),
    mango = wd(1, 'mango'),
    that = wd(1, 'That') - 0.1,
    again = wd(1, 'Again') - 0.1;
  const v = fly(t, [
    [a, 330, 660, 1.55],
    [thirty - 0.2, 360, 600, 1.5],
    [mango - 0.5, 380, 650, 1.45],
    [mango + 0.3, 470, 720, 1.55],
    [that - 0.35, 560, 700, 1.38],
    [that + 0.3, 800, 700, 1.14],
    [again, 800, 690, 1.12],
    [again + 0.5, 700, 700, 1.3],
    [LE(1) + 0.6, 680, 720, 1.36],
  ]);
  const rise = pr(t, that - 0.05, that + 0.45, back),
    sink = pr(t, LE(1) - 0.4, LE(1) + 0.4, ei),
    my = 948 + (1 - rise) * 420 + sink * 420;
  const sip = t < wd(1, 'soda') + 0.6 && t > wd(1, 'sips') - 0.2;
  const card = pr(t, thirty - 0.1, thirty + 0.35, back) * (1 - pr(t, mango - 0.6, mango - 0.3));
  return (
    <g>
      <Paint />
      <Place id="pool" v={v} d={1}>
        <Shimmer t={t} y0={840} y1={1100} x0={500} x1={2000} n={50} c="#ffffff" o={0.5} />
        <SideTable t={t} x={470} y={905} mango={t < mango - 0.4 ? 0 : 1} tilt={sn(t, 2) * 3} />
        {t > mango - 0.4 && t < mango + 1.4 && <Rays x={470} y={735} n={12} r={260} c="#fff3b0" o={0.5 * inOut(t, mango - 0.3, mango + 1.4)} a={t * 20} />}
        {t > mango - 0.4 && <Sparks t={t} n={4} x={410} y={680} w={120} h={90} r={16} seed={2} />}
        <DeckNani t={t} mood={t > again ? 'sly' : t > that ? 'happy' : sip ? 'calm' : 'sly'} lx={t > that ? 1 : 0.3} ly={t > again ? 0.5 : 0} straw={t > again ? mix(-14, 62, pr(t, again, again + 0.4, back)) : undefined} />
        <clipPath id="s1w">
          <rect x={900} y={-200} width={900} height={1108} />
        </clipPath>
        <g clipPath="url(#s1w)">
          {t > that - 0.1 && <Kid t={t} id="meher_edge" x={1250} y={my} gh={PGH} mood={t > wd(1, 'How') ? 'worry' : 'shock'} lx={-0.8} seed={0.6} />}
        </g>
        <Splash t={t} a={that} x={1250} y={905} />
        <Splash t={t} a={LE(1) - 0.25} x={1250} y={905} seed={4} />
        {t > again + 0.3 && t < LE(1) && (
          <path d={`M${560} ${640}Q${900} ${560} ${1130} ${880}`} stroke="#ffffff" strokeWidth={10} strokeDasharray="4 26" strokeLinecap="round" fill="none" opacity={pr(t, again + 0.3, again + 0.7)} />
        )}
      </Place>
      <Photo id="s1p" pic="ship" x={1240} y={330} w={480} h={290} a={-5 + sn(t, 3) * 1.5} p={card} fx={1450} fy={560} zoom={1.7} />
      {card > 0.5 && (
        <g opacity={card}>
          <circle cx={proj(held(v), 330, 470)[0] + 60} cy={proj(held(v), 330, 470)[1] - 40} r={16} fill="#fffdf6" stroke={INK} strokeWidth={4} />
          <circle cx={proj(held(v), 330, 470)[0] + 130} cy={proj(held(v), 330, 470)[1] - 100} r={24} fill="#fffdf6" stroke={INK} strokeWidth={4} />
        </g>
      )}
      <Card t={t} a={thirty} b={mango - 0.3} x={1240} y={530} s={50} c="#ffd23a">
        30 years
      </Card>
      <Card t={t} a={mango} b={that} x={proj(held(v), 470, 600)[0]} y={proj(held(v), 470, 600)[1] - 40} s={52} c="#ffd23a" r={-4}>
        the prize
      </Card>
      <Pop t={t} a={wd(1, 'cheating')} b={wd(1, 'How')} x={proj(held(v), 1250, 480)[0]} y={proj(held(v), 1250, 480)[1]} s={86} c="#ff7a5c" r={4}>
        CHEATING!
      </Pop>
    </g>
  );
};

/* 2  Meher points the torch straight up ... it bends, even further from straight up. Why? */
const S2: React.FC<T> = ({t}) => {
  const a = L(2) - 0.32,
    tilts = wd(2, 'tilts'),
    comes = wd(2, 'comes'),
    beam = wd(2, 'beam'),
    bends = wd(2, 'bends'),
    why = wd(2, 'Why');
  const th = 32 * pr(t, tilts, tilts + 0.9, eio),
    A = aim(th),
    out = outAngle(th) ?? 90;
  const len = t < tilts ? mix(0, 1300, pr(t, wd(2, 'straight') - 0.2, comes, eo)) : 3000;
  const v0 = fly(t, [
    [a, 1500, 860, 1.5],
    [wd(2, 'straight'), 1480, 760, 1.45],
    [comes, 1420, 505, 1.3],
    [tilts - 0.2, 1400, 520, 1.25],
    [beam, 1300, 640, 1.3],
    [bends, 1120, 560, 1.55],
    [why - 0.3, 1150, 580, 1.5],
    [LE(2) + 0.6, 1250, 640, 1.25],
  ]);
  const v = knock(v0, t, comes, 6);
  const L0 = plen(A.pts.slice(0, 2)),
    lp = t < tilts ? Math.min(len, 1300) : L0 + ((t - tilts) * 240) % 900,
    lu = along(A.pts, t < tilts ? Math.max(0, len - 20) : lp);
  return (
    <g>
      <Paint />
      <Split t={t} v={v}>
        <NaniLounge t={t} mood="calm" lx={0.8} ly={-0.3} />
        <Light t={t} th={th} len={len} id="c2" />
        <MeherKneel t={t} th={th} mood={t > why ? 'worry' : 'happy2'} />
        <Normal x={A.hit[0]} y={SY} p={pr(t, beam, beam + 0.5)} up={300} down={260} />
        <AngleArc x={A.hit[0]} y={SY} r={150} a0={90} a1={90 - th} c="#7fe3ff" p={pr(t, beam + 0.2, beam + 0.6)} />
        <AngleArc x={A.hit[0]} y={SY} r={190} a0={-90} a1={-90 - out} c="#ffb23a" p={pr(t, bends, bends + 0.5)} />
        {t > beam + 0.4 && (
          <text x={A.hit[0] - 80} y={SY + 200} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill="#7fe3ff" stroke={INK} strokeWidth={10} paintOrder="stroke">
            {`${Math.round(th)}°`}
          </text>
        )}
        {t > bends + 0.3 && (
          <text x={A.hit[0] - 150} y={SY - 230} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={58} fill="#ffb23a" stroke={INK} strokeWidth={10} paintOrder="stroke">
            {`${Math.round(out)}°`}
          </text>
        )}
        <Lumi t={t} x={lu[0]} y={lu[1]} r={34} a={lu[2]} mood={t < tilts ? 'laugh' : 'happy2'} arms={t > comes - 0.3 && t < tilts ? 'up' : 'none'} o={pr(t, wd(2, 'straight'), wd(2, 'straight') + 0.3)} />
        <Tick t={t} a={comes} x={A.hit[0] + 110} y={325} s={44} />
        <QBubbles t={t} x={A.hit[0] + 330} y={SY + 220} p={pr(t, why - 0.1, why + 0.7, lin)} s={0.9} />
      </Split>
    </g>
  );
};

/* a finishing post across both lanes of the race */
const Post: React.FC<{x: number; y0: number; y1: number}> = ({x, y0, y1}) => (
  <g>
    <path d={`M${x} ${y0}V${y1}`} stroke={INK} strokeWidth={12} strokeLinecap="round" opacity={0.4} />
    <path d={`M${x} ${y0}V${y1}`} stroke="#ffffff" strokeWidth={7} strokeDasharray="26 18" strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={x + (i % 2) * 26} y={y0 - 60 + Math.floor(i / 2) * 26} width={26} height={26} fill={i === 1 || i === 2 ? INK : '#ffffff'} stroke={INK} strokeWidth={2} />
    ))}
  </g>
);

/* 3  Light is slower in water ... That is refraction. */
const S3: React.FC<T> = ({t}) => {
  const a = L(3) - 0.32,
    slow = wd(3, 'slower'),
    quarters = wd(3, 'quarters'),
    how = wd(3, 'How') - 0.1,
    refr = wd(3, 'refractive'),
    so = wd(3, 'So') - 0.1,
    ref2 = wd(3, 'refraction');
  const AIR = SY - 170,
    WAT = SY + 210,
    X0 = 250,
    X1 = 1690;
  if (t < how) {
    const v = fly(t, [[a, 1000, 560, 1.12], [slow, 975, 570, 1.02], [quarters, 970, 575, 1.0], [how, 980, 570, 1.04]]);
    const dur = quarters + 0.25 - slow,
      g = cl((t - slow + 0.15) / dur),
      ax = mix(X0, X1, g),
      wx = mix(X0, X0 + (X1 - X0) * 0.75, g);
    const done = g >= 1;
    return (
      <g>
        <Paint />
        <Split t={t} v={v}>
          <NaniLounge t={t} mood="happy" lx={1} />
          <Post x={X1 + 40} y0={AIR - 90} y1={WAT + 90} />
          <Ray t={t} pts={[[X0 - 200, AIR], [ax, AIR]]} w={5} o={0.6} dots={false} />
          <Ray t={t} pts={[[X0 - 200, WAT], [wx, WAT]]} w={5} o={0.6} dots={false} />
          <Lumi t={t} x={ax} y={AIR} r={40} a={0} mood={done ? 'laugh' : 'happy2'} arms={done ? 'up' : 'none'} tail={done ? 0.4 : 1.3} lx={1} />
          <Lumi t={t} x={wx} y={WAT} r={40} a={0} mood="worry" sweat tail={0.9} lx={1} seed={2} />
          <g opacity={pr(t, quarters - 0.2, quarters + 0.3)}>
            <path d={`M${X0} ${WAT + 110}H${X1 + 40}`} stroke={INK} strokeWidth={14} strokeLinecap="round" opacity={0.35} />
            <path d={`M${X0} ${WAT + 110}H${X0 + (X1 + 40 - X0) * 0.75}`} stroke="#ffd23a" strokeWidth={12} strokeLinecap="round" />
            <path d={`M${X0 + (X1 + 40 - X0) * 0.75} ${WAT + 110}H${X1 + 40}`} stroke="#ffffff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
          </g>
        </Split>
        <Card t={t} a={slow} x={proj(inside(v), X0 + 330, AIR - 95)[0]} y={proj(inside(v), X0 + 330, AIR - 95)[1]} s={48}>
          air
        </Card>
        <Card t={t} a={slow + 0.15} x={proj(inside(v), X0 + 330, WAT - 95)[0]} y={proj(inside(v), X0 + 330, WAT - 95)[1]} s={48} c="#bdf0ff">
          water
        </Card>
        <Card t={t} a={quarters} x={proj(inside(v), X0 + (X1 - X0) * 0.75, WAT + 190)[0]} y={proj(inside(v), X0 + (X1 - X0) * 0.75, WAT + 190)[1] - 20} s={56} c="#ffd23a">
          3/4 as fast
        </Card>
      </g>
    );
  }
  if (t < so) {
    // the slow lane, close: the number that says how much water slows light
    const wx = 40 + 220 * (t - how),
      ax = -300 + 1000 * (t - how);
    const v0 = fly(t, [[how, 0, 740, 1.45], [so, 0, 730, 1.5]]),
      v = {...v0, cx: v0.cx + wx + 300};
    return (
      <g>
        <Paint />
        <Split t={t} v={v}>
          <Lumi t={t} x={ax} y={AIR + 40} r={40} a={0} mood="laugh" tail={1.8} />
          <Ray t={t} pts={[[wx - 600, WAT - 60], [wx, WAT - 60]]} w={5} o={0.5} dots={false} />
          <Lumi t={t} x={wx} y={WAT - 60} r={46} a={0} mood="worry" sweat tail={0.8} lx={1} seed={2} />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={wx - 70 - i * 60} cy={WAT - 60 + sn(t, 0.8, i * 0.3) * 18} rx={18 - i * 4} ry={12 - i * 3} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.6 - i * 0.15} />
          ))}
        </Split>
        <Card t={t} a={refr - 0.1} x={1240} y={700} s={84} c="#ffffff">
          n = 1.33
        </Card>
        {t > refr + 0.3 && (
          <g opacity={pr(t, refr + 0.3, refr + 0.7)}>
            <text x={1240} y={830} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42} fill="#ffffff" stroke={INK} strokeWidth={9} paintOrder="stroke" strokeLinejoin="round">
              speed in air ÷ speed in water
            </text>
          </g>
        )}
        <Card t={t} a={refr + 0.2} x={1240} y={590} s={40} c="#ffd23a">
          refractive index
        </Card>
      </g>
    );
  }
  // a row of light crosses the surface at a slant: whoever gets in first slows first, and the row swings round
  const v = fly(t, [[so, 900, 560, 1.18], [LE(3) + 0.6, 960, 600, 1.26]]);
  const th1 = 45,
    th2 = Math.asin(Math.sin(th1 * DEG) / N_WATER) / DEG,
    d0: P = [Math.sin(th1 * DEG), Math.cos(th1 * DEG)],
    d1: P = [Math.sin(th2 * DEG), Math.cos(th2 * DEG)],
    w: P = [Math.cos(th1 * DEG), -Math.sin(th1 * DEG)],
    V = 270,
    tau = Math.min(t - so, wd(3, 'That') - so),
    mid: P = [820 - d0[0] * V * 2.0, SY - d0[1] * V * 2.0];
  const row = [0, 1, 2, 3, 4, 5].map((i) => {
    const o = (i - 2.5) * 90,
      S: P = [mid[0] + w[0] * o, mid[1] + w[1] * o],
      s = (SY - S[1]) / d0[1],
      ti = s / V,
      H: P = [S[0] + d0[0] * s, SY];
    const p: P = tau < ti ? [S[0] + d0[0] * V * tau, S[1] + d0[1] * V * tau] : [H[0] + d1[0] * 0.75 * V * (tau - ti), SY + d1[1] * 0.75 * V * (tau - ti)];
    return {p, path: (tau < ti ? [S, p] : [S, H, p]) as P[], wet: tau >= ti};
  });
  const front = row.map((r) => `${r.p[0]},${r.p[1]}`).join(' ');
  return (
    <g>
      <Paint />
      <Split t={t} v={v}>
        {row.map((r, i) => (
          <Ray key={i} t={t} pts={r.path} w={4} o={0.55} dots={false} />
        ))}
        <polyline points={front} stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.5} />
        <polyline points={front} stroke="#fff1a0" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {row.map((r, i) => (
          <Lumi key={i} t={t} x={r.p[0]} y={r.p[1]} r={30} a={r.wet ? 90 - th2 : 90 - th1} mood={r.wet ? 'worry' : 'happy2'} tail={0} seed={i} lx={0.5} ly={0.5} />
        ))}
        <Normal x={820} y={SY} p={pr(t, wd(3, 'crossing'), wd(3, 'crossing') + 0.5)} up={250} down={330} />
      </Split>
      <Pop t={t} a={wd(3, 'changes')} b={ref2 - 0.1} x={1380} y={240} s={70} c="#ffffff">
        it turns
      </Pop>
      <Pop t={t} a={ref2} x={960} y={150} s={110} c="#ffd23a">
        REFRACTION
      </Pop>
    </g>
  );
};

/* the angle in the water, measured from straight down: a half-ring of marks under the surface */
const Protractor: React.FC<{x: number; th: number; glow: number; r?: number}> = ({x, th, glow, r = 250}) => (
  <g>
    <path d={`M${x - r} ${SY + 2}A${r} ${r} 0 0 0 ${x + r} ${SY + 2}`} fill="#ffffff" opacity={0.16 + glow * 0.2} />
    <path d={`M${x - r} ${SY + 2}A${r} ${r} 0 0 0 ${x + r} ${SY + 2}`} fill="none" stroke={glow > 0 ? mixc('#ffffff', '#ffb23a', glow) : '#ffffff'} strokeWidth={8 + glow * 6} />
    {[...Array(19)].map((_, i) => {
      const g = i * 10 * DEG,
        L0 = i % 3 === 0 ? 34 : 18;
      return <path key={i} d={`M${x + Math.cos(g) * r} ${SY + Math.sin(g) * r}L${x + Math.cos(g) * (r - L0)} ${SY + Math.sin(g) * (r - L0)}`} stroke="#ffffff" strokeWidth={5} />;
    })}
    {glow > 0 && <Glow x={x + Math.sin(th * DEG) * r} y={SY + Math.cos(th * DEG) * r} r={90} c="#ffc94a" o={glow} />}
  </g>
);

/* 4  The more Meher tilts, the more it bends ... That is the critical angle. */
const S4: React.FC<T> = ({t}) => {
  const a = L(4) - 0.32,
    tilts = wd(4, 'tilts'),
    bends = wd(4, 'bends'),
    at_ = wd(4, 'At') - 0.1,
    nine = wd(4, 'nine'),
    flat = wd(4, 'flat'),
    that = wd(4, 'That') - 0.1,
    cw = wd(4, 'critical');
  const th = kf(t, [[a, 32], [tilts - 0.3, 33], [bends + 0.3, 42], [at_, 44], [nine + 0.2, GRAZE]]),
    A = aim(th),
    out = outAngle(th) ?? 90;
  const lie: P = [A.hit[0] - 560, SY - 26];
  const v = fly(t, [
    [a, 1300, 760, 1.38],
    [bends, 1260, 720, 1.42],
    [at_, 1200, 700, 1.36],
    [nine + 0.3, 1060, 640, 1.45],
    [flat + 0.2, lie[0] + 300, SY - 30, 1.58],
    [that, lie[0] + 340, SY, 1.5],
    [cw + 0.5, 1140, 640, 1.22],
    [LE(4) + 0.6, 1150, 650, 1.2],
  ]);
  const ride = pr(t, nine + 0.3, flat, eio),
    p0 = along([A.hit, lie], ride * 560);
  const glow = pr(t, cw - 0.1, cw + 0.4);
  return (
    <g>
      <Paint />
      <Split t={t} v={v}>
        <NaniLounge t={t} mood="calm" lx={0.9} />
        <Protractor x={A.hit[0]} th={th} glow={glow} />
        <Light t={t} th={th} len={3000} id="c4" />
        <MeherKneel t={t} th={th} mood={t > flat ? 'happy2' : 'calm'} />
        <Normal x={A.hit[0]} y={SY} p={1} up={280} down={260} />
        <AngleArc x={A.hit[0]} y={SY} r={170} a0={90} a1={90 - th} c={glow > 0 ? '#ffb23a' : '#7fe3ff'} />
        <AngleArc x={A.hit[0]} y={SY} r={200} a0={-90} a1={-90 - out} c="#ffb23a" />
        <text x={A.hit[0] - 130} y={SY + 200} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={72} fill={glow > 0 ? '#ffd23a' : '#ffffff'} stroke={INK} strokeWidth={12} paintOrder="stroke">
          {`${Math.round(th)}°`}
        </text>
        <Lumi t={t} x={p0[0]} y={p0[1]} r={36} a={180} mood={t > wd(4, 'tired') - 0.2 ? 'worry' : 'calm'} sweat={t > flat} tail={t > flat ? 0.3 : 1} o={pr(t, nine + 0.2, nine + 0.5)} ly={-0.4} />
        {t > flat &&
          [0, 1].map((i) => {
            const q = (t * 0.6 + i * 0.5) % 1;
            return (
              <Txt key={i} x={lie[0] + 30 + q * 30} y={lie[1] - 50 - q * 50} s={26 + q * 14} c="#ffffff" o={Math.sin(q * Math.PI)}>
                z
              </Txt>
            );
          })}
      </Split>
      <Pop t={t} a={cw} x={960} y={150} s={100} c="#ffd23a">
        CRITICAL ANGLE
      </Pop>
    </g>
  );
};

/* a glass tube that fills with light: how much of it is reflected */
const Gauge: React.FC<{t: number; x: number; y: number; level: number; o: number}> = ({t, x, y, level, o}) => {
  if (o <= 0) return null;
  const H = 520,
    W = 96;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * o})`}>
      <rect x={-W / 2 - 18} y={-H - 18} width={W + 36} height={H + 36} rx={W / 2 + 18} fill="#ffffff" opacity={0.75} stroke={INK} strokeWidth={6} />
      <rect x={-W / 2} y={-H} width={W} height={H} rx={W / 2} fill="#d6eef7" />
      <clipPath id="gauge">
        <rect x={-W / 2} y={-H} width={W} height={H} rx={W / 2} />
      </clipPath>
      <g clipPath="url(#gauge)">
        <rect x={-W / 2} y={-H * level} width={W} height={H * level + 4} fill="url(#pGold)" />
        <path d={`M${-W / 2} ${-H * level + sn(t, 0.7) * 5}Q0 ${-H * level - 14} ${W / 2} ${-H * level - sn(t, 0.7) * 5}`} stroke="#fff6c8" strokeWidth={8} fill="none" />
        <rect x={-W / 2 + 14} y={-H} width={14} height={H} rx={7} fill="#fff" opacity={0.6} />
      </g>
      {[0, 0.5, 1].map((q) => (
        <path key={q} d={`M${W / 2 + 18} ${-H * q}h30`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      ))}
      <text x={0} y={70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill="#ffffff" stroke={INK} strokeWidth={11} paintOrder="stroke">
        {`${Math.round(level * 100)}%`}
      </text>
      <text x={0} y={-H - 50} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42} fill="#ffffff" stroke={INK} strokeWidth={9} paintOrder="stroke">
        reflected
      </text>
      {level > 0.995 && <Sparks t={t} n={6} x={-90} y={-H - 40} w={180} h={120} r={22} />}
    </g>
  );
};

/* 5  Tilt one degree more ... This is total internal reflection. */
const S5: React.FC<T> = ({t}) => {
  const a = L(5) - 0.32,
    deg = wd(5, 'degree'),
    noway = wd(5, 'no'),
    surf = wd(5, 'surface'),
    mirror = wd(5, 'mirror'),
    bounces = wd(5, 'bounces'),
    not = wd(5, 'Not') - 0.1,
    all = wd(5, 'All'),
    tot = wd(5, 'total');
  const th = kf(t, [[a, GRAZE], [deg - 0.1, GRAZE], [wd(5, 'more') + 0.1, 50]]),
    A = aim(th),
    L0 = plen(A.pts.slice(0, 2));
  // Lumi rides up, bonks into the surface, and slides back down the reflected ray
  const up = pr(t, deg, noway, eio),
    down = pr(t, bounces - 0.2, bounces + 1.1, eio),
    pos = t < noway ? along(A.pts, mix(L0 * 0.25, L0 - 30, up)) : along(A.pts, L0 + down * 520),
    bonk = Math.exp(-((t - noway) * (t - noway)) / 0.015);
  const mir = pr(t, surf - 0.2, mirror + 0.2);
  const v0 = fly(t, [
    [a, A.hit[0] + 80, SY + 60, 1.6],
    [noway, A.hit[0] + 20, SY + 70, 1.6],
    [mirror, A.hit[0] - 120, SY + 120, 1.35],
    [not, A.hit[0] - 80, SY + 140, 1.3],
    [tot - 0.2, 960, 600, 1.0],
    [LE(5) + 0.6, 960, 600, 1.02],
  ]);
  const v = knock(v0, t, noway, 12);
  const level = kf(t, [[not, 0], [all + 0.15, 1]], eo);
  return (
    <g>
      <Paint />
      <Split t={t} v={v} mirror={mir}>
        <NaniLounge t={t} mood="sly" lx={0.9} />
        <Protractor x={A.hit[0]} th={th} glow={1 - mir} />
        <Light t={t} th={th} len={3000} id="c5" />
        <MeherKneel t={t} th={th} mood={t > all ? 'shock' : 'calm'} />
        <Normal x={A.hit[0]} y={SY} p={1 - mir * 0.6} up={220} down={260} />
        <AngleArc x={A.hit[0]} y={SY} r={170} a0={90} a1={90 - th} c="#ffb23a" p={1 - mir} />
        <AngleArc x={A.hit[0]} y={SY} r={170} a0={90} a1={90 + th} c="#7fe3ff" p={pr(t, bounces, bounces + 0.5)} />
        <text x={A.hit[0] + 90} y={SY + 330} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={72} fill="#ffd23a" stroke={INK} strokeWidth={12} paintOrder="stroke" opacity={1 - pr(t, mirror, mirror + 0.4)}>
          {`${Math.round(th)}°`}
        </text>
        <Lumi t={t} x={pos[0]} y={pos[1]} r={36} a={pos[2]} mood={t > noway ? 'shock' : 'calm'} sq={bonk} ly={t < noway ? -0.7 : 0.5} />
        {t > noway && t < noway + 0.9 && <Sparks t={t} n={5} x={A.hit[0] - 60} y={SY - 40} w={120} h={60} r={20} />}
      </Split>
      <Card t={t} a={noway} b={surf} x={proj(inside(v), A.hit[0], SY)[0]} y={proj(inside(v), A.hit[0], SY)[1] - 150} s={54} c="#ff7a5c" fg="#ffffff">
        no way out
      </Card>
      <Gauge t={t} x={1640} y={820} level={level} o={pr(t, not - 0.2, not + 0.3) * (1 - pr(t, tot - 0.1, tot + 0.3))} />
      <Card t={t} a={wd(5, 'most')} b={all} x={1370} y={420} s={50}>
        most?
      </Card>
      <Card t={t} a={all} b={tot} x={1370} y={420} s={60} c="#ffd23a">
        ALL
      </Card>
      <Pop t={t} a={tot} x={960} y={130} s={86} c="#ffffff">
        TOTAL INTERNAL
      </Pop>
      <Pop t={t} a={wd(5, 'reflection')} x={960} y={240} s={86} c="#ffd23a">
        REFLECTION
      </Pop>
    </g>
  );
};

/* the sky through the round window, as Meher sees it from the floor (the painting of the pool, from below) */
const WX = 960,
  WY = 470,
  NA = 114; // where Nani sits on the rim, in degrees (0 = right, 90 = down)
/** the feet, poking into the bottom of Meher's view; `mirror` draws their reflection in the silver */
const Feet: React.FC<{t: number; o: number; mirror?: boolean}> = ({t, o, mirror}) =>
  o <= 0 ? null : (
    <g opacity={o} transform={mirror ? 'translate(0 1120) scale(1 -1)' : undefined}>
      <clipPath id={mirror ? 'feetM' : 'feet'}>
        <rect x={1000} y={330} width={420} height={380} />
      </clipPath>
      <g transform={`translate(1540 1150) rotate(${-90 + sn(t, 0.6) * 6}) scale(0.95) translate(-1000 -520)`}>
        <g clipPath={`url(#${mirror ? 'feetM' : 'feet'})`}>
          <Pic id="meher_float" x={0} y={0} w={1400} />
        </g>
      </g>
    </g>
  );
const Window: React.FC<{t: number; r: number; feet: number; nani: number; silver: number; ring?: number}> = ({t, r, feet, nani, silver, ring = 1}) => {
  const k = GH / 1574,
    sP = 0.8 + cl((r - 360) / 940) * 0.36, // the painting always covers the window: no edge of it shows
    sr = mix(r, 1500, silver); // how far the silver has spread from the rim
  return (
    <g>
      {/* outside the window: the pool floor, upside down, turning to silver */}
      <g transform={`translate(0 ${1080}) scale(1 -1)`}>
        <Pic id="deep" x={-96} y={-100} w={2112} />
      </g>
      <rect width={1920} height={1080} fill="#eef6fb" opacity={0.42} />
      <Shimmer t={t} y0={0} y1={1080} n={70} c="#ffffff" o={0.55} />
      {silver > 0 && (
        <g>
          <clipPath id="silv">
            <circle cx={WX} cy={WY} r={sr} />
          </clipPath>
          {/* a mirror: the reflection comes up sharp, with a cool metal sheen and glints sliding across */}
          <g clipPath="url(#silv)">
            <g transform={`translate(0 ${1080}) scale(1 -1)`}>
              <Pic id="deep" x={-96} y={-100} w={2112} />
            </g>
            <Feet t={t} o={feet * 0.85} mirror />
            <rect x={-100} y={-100} width={2120} height={1280} fill="url(#pChrome)" opacity={0.6} />
            {[0, 1, 2, 3].map((i) => {
              const x = ((t * 300 + i * 650) % 2600) - 500;
              return (
                <g key={i}>
                  <path d={`M${x} -100l90 0l-420 1300l-90 0Z`} fill="#ffffff" opacity={0.6} />
                  <path d={`M${x + 130} -100l26 0l-420 1300l-26 0Z`} fill="#ffffff" opacity={0.7} />
                </g>
              );
            })}
          </g>
          {silver < 1 && <circle cx={WX} cy={WY} r={sr} fill="none" stroke="#ffffff" strokeWidth={16} opacity={0.9 * (1 - silver)} />}
        </g>
      )}
      <Feet t={t} o={feet} />
      <clipPath id="win">
        <circle cx={WX} cy={WY} r={r} />
      </clipPath>
      <g clipPath="url(#win)">
        <circle cx={WX} cy={WY} r={r} fill="#9fdcff" />
        <g transform={`translate(${WX} ${WY}) rotate(${sn(t, 7) * 3}) scale(${sP}) translate(-1000 -440)`}>
          <Pic id="pool" x={-96} y={-54} w={2112} />
        </g>
        <rect x={0} y={0} width={1920} height={1080} fill="#bfeaff" opacity={0.12} />
        {nani > 0 && (
          <g opacity={nani} transform={`translate(${WX + Math.cos(NA * DEG) * (r - 12)} ${WY + Math.sin(NA * DEG) * (r - 12)}) rotate(${NA - 90})`}>
            <ellipse cx={0} cy={-4} rx={150} ry={16} fill="#5d6f80" opacity={0.25} />
            <g transform={`scale(1 ${0.42 + 0.02 * sn(t, 2)})`}>
              <Pic id="nani_sip" x={-470 * k} y={-1420 * k} w={940 * k} />
            </g>
          </g>
        )}
        <circle cx={WX} cy={WY} r={r - 18} fill="none" stroke="#ffffff" strokeWidth={36} opacity={0.22} />
      </g>
      {ring > 0 && (
        <g opacity={ring} fill="none">
          <circle cx={WX} cy={WY} r={r + 6} stroke="#ff9a8a" strokeWidth={6} opacity={0.6} />
          <circle cx={WX} cy={WY} r={r + 12} stroke="#ffe27a" strokeWidth={6} opacity={0.6} />
          <circle cx={WX} cy={WY} r={r + 18} stroke="#8fe8ff" strokeWidth={6} opacity={0.6} />
          <circle cx={WX} cy={WY} r={r} stroke="#ffffff" strokeWidth={8} />
        </g>
      )}
    </g>
  );
};

/* 6  Meher lies back and looks up ... showing Meher her own feet. */
const S6: React.FC<T> = ({t}) => {
  const a = L(6) - 0.32,
    the = wd(6, 'The') - 0.15,
    sq = wd(6, 'squeezed'),
    nani = wd(6, 'Nani'),
    every = wd(6, 'Everywhere') - 0.1,
    silverW = wd(6, 'silver'),
    feet = wd(6, 'feet');
  if (t < the) {
    const v = fly(t, [[a, 900, 640, 1.3], [the, 960, 700, 1.42]]);
    const fy = mix(780, 900, pr(t, a, the, eio));
    return (
      <g>
        <Paint />
        <Place id="deep" v={v} d={0.8} />
        <Layer v={v}>
          <Shimmer t={t} y0={0} y1={300} n={60} c="#ffffff" o={0.4} />
          <ellipse cx={960} cy={1030} rx={330} ry={26} fill="#1d5a78" opacity={0.2} />
          <Kid t={t} id="meher_float" x={960} y={fy} gh={760} a={mix(-8, 0, pr(t, a, the)) + sn(t, 2.2) * 1.5} mood="happy2" ly={-1} seed={0.4} />
          <Bubbles t={t} x={850} y={fy - 330} top={0} n={6} seed={5} />
        </Layer>
        <Motes t={t} n={24} c="#ffffff" o={0.4} r={3} vy={-22} />
      </g>
    );
  }
  const r = kf(t, [[the, 1300], [sq + 0.6, 360]], eio);
  // the camera: the window forms; a push in to Nani on its rim; back out as the silver spreads
  const P: P = [WX + Math.cos(NA * DEG) * 300, WY + Math.sin(NA * DEG) * 300];
  const go = pr(t, nani - 0.35, nani + 0.4, eio) * (1 - pr(t, every - 0.1, every + 0.7, eio));
  const zoom = mix(kf(t, [[the, 1.0], [every, 1.02], [LE(6) + 0.6, 1.1]]), 1.75, go),
    fx = mix(960, P[0], go),
    fy = mix(540, P[1], go);
  const S = (x: number, y: number): P => [960 + (x - fx) * zoom, 540 + (y - fy) * zoom];
  const nq = S(WX + Math.cos(NA * DEG) * 290, WY + Math.sin(NA * DEG) * 290);
  return (
    <g>
      <Paint />
      <g transform={`translate(960 540) scale(${zoom}) rotate(${sn(t, 6) * 1.2 * (1 - go)}) translate(${-fx} ${-fy})`}>
        <Window t={t} r={r} feet={pr(t, every + 0.6, feet - 0.4)} nani={pr(t, nani - 0.3, nani + 0.2)} silver={pr(t, every + 0.2, silverW + 0.3, eio)} />
        <Bubbles t={t} x={1500} y={1100} top={-40} n={6} s={1.4} seed={9} />
      </g>
      <Card t={t} a={wd(6, 'window')} b={nani - 0.4} x={WX} y={WY + 440} s={50}>
        97° of sky
      </Card>
      {t > nani && t < every + 0.2 && (
        <g opacity={inOut(t, nani, every + 0.2)}>
          <path d={`M${nq[0] + 40} ${nq[1] - 70}L${nq[0] + 210} ${nq[1] - 260}`} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" />
          <Card t={t} a={nani} b={every + 0.2} x={nq[0] + 250} y={nq[1] - 300} s={56} c="#ffd23a">
            Nani
          </Card>
        </g>
      )}
      <Card t={t} a={silverW - 0.1} x={430} y={170} s={60}>
        silver
      </Card>
      <Card t={t} a={feet - 0.1} x={1580} y={560} s={52} c="#ffd23a" r={-4}>
        her own feet
      </Card>
    </g>
  );
};

/* 7  So here is the rule ... A clear window becomes a mirror. */
const S7: React.FC<T> = ({t}) => {
  const a = L(7) - 0.32,
    going = wd(7, 'Going') - 0.1,
    water = wd(7, 'water'),
    air = wd(7, 'air'),
    cannot = wd(7, 'cannot'),
    beyond = wd(7, 'beyond'),
    clear = wd(7, 'a', 3) - 0.1,
    mir = wd(7, 'mirror');
  const [EX, EY] = at('meher_float', 1230, 1050, GH, 372, 168); // Meher's eyes, as she lies on the floor
  const half = CRIT * DEG,
    wl = EX - (EY - SY) * Math.tan(half),
    wr = EX + (EY - SY) * Math.tan(half);
  const v = fly(t, [
    [a, 1210, 800, 1.42],
    [going, 1150, 720, 1.25],
    [cannot, 972, 600, 1.04],
    [clear, 970, 595, 1.03],
    [LE(7) + 0.6, 965, 590, 1.02],
  ]);
  // Lumi floats just beside her head, on the window side, and the rays start from it
  const LX = EX - 120,
    LY = EY - 70;
  const ray = (th: number, d: number) => {
    const hx = LX - (LY - SY) * Math.tan(th * DEG),
      o = outAngle(th);
    const end: P = o === null ? [hx - (LY - SY) * Math.tan(th * DEG), LY] : [hx - Math.sin(o * DEG) * 900, SY - Math.cos(o * DEG) * 900];
    return {pts: [[LX, LY], [hx, SY], end] as P[], len: pr(t, d, d + 1.0, eo) * 1900, hx};
  };
  const r1 = ray(24, water - 0.3),
    r2 = ray(GRAZE, air - 0.3),
    r3 = ray(63, beyond - 0.2);
  // the surface flips tile by tile, from clear to silver
  const flipAt = (x: number) => pr(t, clear + 0.1 + (x + 100) / 2400, clear + 0.45 + (x + 100) / 2400, eio);
  const cone = 1 - pr(t, going - 0.2, going + 0.3);
  return (
    <g>
      <Paint />
      <Split t={t} v={v} mirror={cone} win={[wl, wr]}>
        <NaniLounge t={t} mood="calm" lx={0.9} ly={0.3} />
        <Kid t={t} id="meher_float" x={1230} y={1050} gh={GH} mood="happy2" ly={-1} seed={0.4} />
        {cone > 0 && (
          <g opacity={cone}>
            <path d={`M${EX} ${EY}L${wl} ${SY}L${wr} ${SY}Z`} fill="#fff6c0" opacity={0.25} />
            <path d={`M${wl} ${SY}L${EX} ${EY}L${wr} ${SY}`} stroke="#ffffff" strokeWidth={6} strokeDasharray="18 12" fill="none" />
            <AngleArc x={EX} y={EY} r={130} a0={-90 - CRIT} a1={-90 + CRIT} c="#ffd23a" />
          </g>
        )}
        <Ray t={t} pts={r1.pts} len={r1.len} w={7} />
        <Ray t={t} pts={r2.pts} len={r2.len} w={7} />
        <Ray t={t} pts={r3.pts} len={r3.len} w={7} />
        <Tick t={t} a={water + 0.5} x={r1.hx - 260} y={SY - 300} s={40} />
        {t > beyond + 0.6 && <Glow x={r3.hx} y={SY} r={90} c="#ffffff" o={0.8} />}
        <Lumi t={t} x={LX} y={LY} r={36} mood={t > beyond ? 'sly' : 'happy2'} tail={0} lx={-0.5} ly={-1} arms={t > beyond + 0.6 ? 'cross' : 'none'} o={1 - cone} />
        {/* the surface flips, tile by tile */}
        {t > clear &&
          [...Array(22)].map((_, i) => {
            const x = -100 + i * 110,
              f = flipAt(x),
              k = Math.abs(Math.cos(f * Math.PI));
            return (
              <g key={i} transform={`translate(${x + 55} ${SY + 20}) scale(1 ${k})`}>
                <rect x={-53} y={-20} width={106} height={40} rx={6} fill={f > 0.5 ? 'url(#pSilver)' : '#c9f1ff'} opacity={f > 0.5 ? 1 : 0.5 * f * 2} stroke={f > 0.5 ? '#7c95ab' : 'none'} strokeWidth={3} />
                {f > 0.5 && <path d="M-30 -14l26 0l-18 28l-26 0Z" fill="#fff" opacity={0.7} />}
              </g>
            );
          })}
      </Split>
      <Card t={t} a={a + 0.4} b={going} x={proj(inside(v), EX, EY - 190)[0]} y={proj(inside(v), EX, EY - 190)[1]} s={52} c="#ffd23a">
        97°
      </Card>
      <Card t={t} a={wd(7, 'denser')} b={clear} x={330} y={850} s={56} c="#bdf0ff">
        denser
      </Card>
      <Card t={t} a={wd(7, 'rarer')} b={clear} x={1480} y={340} s={56}>
        rarer
      </Card>
      <Pop t={t} a={mir} x={960} y={140} s={96} c="#ffd23a">
        WINDOW = MIRROR
      </Pop>
    </g>
  );
};

/* ---------- the terrace at evening ---------- */
const BLOCKS = [
  {x: 1010, n: N_WATER, name: 'water', fill: 'url(#pWater)', word: 'Water'},
  {x: 1330, n: N_GLASS, name: 'glass', fill: 'url(#pGlass)', word: 'Glass'},
  {x: 1650, n: N_DIAMOND, name: 'diamond', fill: 'url(#pGem)', word: 'Diamond'},
];
const BT = 330,
  BH = 270,
  BW = 300,
  BD = 120; // blocks on the terrace railing: top, height, width, depth of the light under the top
/** a block of a material with a light inside it: only the light inside its cone gets out of the top */
const Block: React.FC<{t: number; x: number; n: number; fill: string; name: string; p: number; hot: number; o?: number}> = ({t, x, n, fill, name, p, hot, o = 1}) => {
  const c = crit(n),
    sx = x,
    sy = BT + BD,
    hw = BD * Math.tan(c * DEG);
  const up = (g: number, L0: number): P => [sx + Math.sin(g * DEG) * L0, sy - Math.cos(g * DEG) * L0];
  return (
    <g strokeLinejoin="round" opacity={cl(p * 2) * o} transform={`translate(${x} ${BT + BH}) scale(${0.6 + 0.4 * p}) translate(${-x} ${-BT - BH})`}>
      <ellipse cx={x} cy={BT + BH + 6} rx={BW * 0.6} ry={16} fill="#5a2e1a" opacity={0.25} />
      <rect x={x - BW / 2} y={BT} width={BW} height={BH} rx={12} fill={fill} stroke={INK} strokeWidth={6} />
      {name === 'diamond' && <path d={`M${x - BW / 2} ${BT + 60}L${x - 40} ${BT}M${x + 30} ${BT}L${x + BW / 2} ${BT + 90}M${x - BW / 2} ${BT + BH - 40}L${x + 60} ${BT + BH}`} stroke="#86c3dc" strokeWidth={3} />}
      <rect x={x - BW / 2 + 16} y={BT + 14} width={18} height={BH - 28} rx={9} fill="#fff" opacity={0.55} />
      {/* the cone of light that can leave */}
      <path d={`M${sx} ${sy}L${sx - hw} ${BT}L${sx + hw} ${BT}Z`} fill="#ffe066" opacity={0.6 * hot + 0.35} />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${sx} ${sy}L${sx + d * hw} ${BT}L${sx + d * hw * 2.2} ${BT - 110}`} stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.9} />
          {/* outside the cone: back down */}
          <path d={`M${sx} ${sy}L${up(d * (c + 18), BD / Math.cos((c + 18) * DEG))[0]} ${BT}L${sx + d * BD * Math.tan((c + 18) * DEG) * 2} ${sy}`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.5} strokeDasharray="10 8" />
        </g>
      ))}
      <path d={`M${sx} ${sy}V${BT - 70}`} stroke="#ffffff" strokeWidth={5} strokeDasharray="12 9" opacity={0.95} />
      <AngleArc x={sx} y={sy} r={95} a0={-90} a1={-90 + c} c="#ffb23a" w={7} />
      <Glow x={sx} y={sy} r={70} c="#fff3b0" o={0.9} />
      <circle cx={sx} cy={sy} r={12} fill="#fff" stroke="#e9a530" strokeWidth={3} />
      <text x={x} y={BT + BH - 22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={INK}>
        {name}
      </text>
    </g>
  );
};
const NRX = 470,
  NRY = 1050,
  NRH = 900; // Nani standing on the terrace
const RING = at('nani_ring', NRX, NRY, NRH, 638, 291);

/* 8  But every material has its own critical angle ... Its light is nearly as stubborn. */
const S8: React.FC<T> = ({t}) => {
  const a = L(8) - 0.32,
    wW = wd(8, 'Water'),
    wG = wd(8, 'Glass'),
    wD = wd(8, 'Diamond'),
    nani = wd(8, "Nani's") - 0.15,
    wed = wd(8, 'wedding'),
    stub = wd(8, 'stubborn');
  const v = fly(t, [
    [a, 1330, 520, 1.12],
    [wW, 1060, 500, 1.27],
    [wG, 1330, 500, 1.3],
    [wD, 1590, 500, 1.27],
    [wd(8, 'four') + 0.2, 1330, 520, 1.2],
    [nani, 1000, 520, 1.12],
    [wd(8, 'finger'), RING[0] + 80, RING[1] + 40, 1.5],
    [stub - 0.4, RING[0] + 30, RING[1] + 20, 1.6],
    [LE(8) + 0.6, RING[0] + 20, RING[1] + 10, 1.62],
  ]);
  const hotOf = (w: string, i: number) => pr(t, wd(8, w) - 0.1, wd(8, w) + 0.3) * (1 - pr(t, [wG, wD, nani][i] - 0.1, [wG, wD, nani][i] + 0.2) * 0.7);
  const ninP = pr(t, nani - 0.2, nani + 0.5, back);
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={1}>
        {[40, 180, 330, 470, 610, 760].map((x, i) => (
          <Glow key={i} x={x + 60} y={70 + (i % 3) * 40} r={60 + 8 * sn(t, 1.3, i * 0.2)} c="#ffd98a" o={0.7} />
        ))}
        {BLOCKS.map((b, i) => (
          <Block key={b.name} t={t} x={b.x} n={b.n} fill={b.fill} name={b.name} p={pr(t, a + 0.2 + i * 0.25, a + 0.8 + i * 0.25, back)} hot={hotOf(b.word, i)} o={1 - pr(t, nani + 0.1, nani + 0.7)} />
        ))}
        {ninP > 0 && (
          <g>
            <ellipse cx={NRX + 20} cy={NRY + 6} rx={200} ry={22} fill="#5a2e1a" opacity={0.25 * ninP} />
            <g transform={`translate(${(1 - ninP) * -500} 0)`}>
              {t > wd(8, 'ring') && <Rays x={RING[0]} y={RING[1]} n={10} r={300} c="#ffffff" o={0.3} a={t * 15} />}
              <Kid t={t} id="nani_ring" x={NRX} y={NRY} gh={NRH} mood={t > stub ? 'happy' : t > wed ? 'happy2' : 'sly'} lx={0.6} ly={-0.3} seed={0.8} />
              <RingGem t={t} x={RING[0] + 2} y={RING[1] - 4} s={0.9} shine={0.6 + pr(t, wd(8, 'ring'), wd(8, 'ring') + 0.4)} />
              {t > stub - 0.4 && <Lumi t={t} x={RING[0] + 2} y={RING[1] - 12} r={21} mood="sly" arms="cross" tail={0} o={pr(t, stub - 0.4, stub)} />}
            </g>
          </g>
        )}
      </Place>
      <Motes t={t} n={30} c="#ffe2a0" o={0.6} r={4} vy={-10} />
      {BLOCKS.map((b, i) => {
        const [x, y] = proj(held(v), b.x, BT + BH + 80);
        return (
          <Card key={b.name} t={t} a={wd(8, b.word) + 0.3} b={nani + 0.2} x={x} y={y} s={64} c="#ffd23a">
            {`${Math.round(crit(b.n))}°`}
          </Card>
        );
      })}
      <Photo id="s8p" pic="terrace" x={1530} y={290} w={420} h={260} a={6} p={pr(t, wed - 0.3, wed + 0.2, back) * (1 - pr(t, stub - 0.6, stub - 0.3))} fx={500} fy={300} zoom={1.4} sepia>
        {[...Array(13)].map((_, i) => (
          <circle key={i} cx={150 + i * 70} cy={280 + Math.sin(i * 0.5) * 60} r={26} fill={i % 2 ? '#ff9f1c' : '#ffc53a'} stroke="#a85a00" strokeWidth={4} />
        ))}
      </Photo>
    </g>
  );
};

/* 9  It finds almost every face a mirror ... light leaks out of the back. */
const S9: React.FC<T> = ({t}) => {
  const a = L(9) - 0.32,
    cutW = wd(9, 'Cut') - 0.1,
    esc = wd(9, 'escapes'),
    sparkle = wd(9, 'sparkle'),
    leaks = wd(9, 'leaks');
  if (t < cutW) {
    const D = 980,
      poly = brilliant(D, 960, 520),
      top = poly[0][1];
    const xs = [-150, -40, 110];
    const v = fly(t, [[a, 960, 560, 1.12], [esc, 960, 520, 1.18], [sparkle, 960, 480, 1.1], [cutW, 960, 470, 1.06]]);
    return (
      <g>
        <Paint />
        <Place id="terrace" v={v} d={0.3} />
        <rect width={1920} height={1080} fill="#fff6ea" opacity={0.45} />
        <Motes t={t} n={40} c="#ffffff" o={0.7} r={4} vy={-8} />
        <Layer v={v}>
          <Gem t={t} poly={poly} />
          {xs.map((dx, i) => {
            const st = 0.9 * i,
              start: P = [960 + dx, top - 380],
              inP: P = [960 + dx, top + 0.01],
              tr = trace(poly, N_DIAMOND, inP, [0, 1]),
              last = tr.pts[tr.pts.length - 1],
              out = tr.out ?? [0, -1],
              pts: P[] = [start, ...tr.pts, [last[0] + out[0] * 700, last[1] + out[1] * 700]],
              len = pr(t, a + 0.2 + st, esc + 0.4 + st * 0.6, lin) * plen(pts);
            let acc = plen([start, inP]);
            return (
              <g key={i}>
                <Ray t={t} pts={pts} len={len} w={8} c={['#fff1a0', '#ffd6f0', '#c6f4ff'][i]} />
                {tr.hits.map((h, k) => {
                  acc += Math.hypot(h.p[0] - tr.pts[k][0], h.p[1] - tr.pts[k][1]);
                  const hit = len - acc;
                  return hit > 0 && hit < 500 ? <Spark key={k} x={h.p[0]} y={h.p[1]} r={46 * Math.sin((hit / 500) * Math.PI)} c="#ffffff" /> : null;
                })}
                {i === 0 && len > 10 && (() => {
                  const q = along(pts, len - 10);
                  return <Lumi t={t} x={q[0]} y={q[1]} r={32} a={q[2]} mood="laugh" />;
                })()}
              </g>
            );
          })}
          {t > esc + 0.6 && (
            // the blaze leaves through the top only: a fan of light above the table, none below
            <g opacity={0.5 * pr(t, esc + 0.6, esc + 1)} style={{mixBlendMode: 'screen'}}>
              {[...Array(9)].map((_, i) => {
                const g = (-160 + i * 17.5 + sn(t, 3.2, i * 0.13) * 4) * DEG,
                  w = 2.6 * DEG,
                  L1 = 520 + 160 * rnd(i + 3) + 60 * sn(t, 1.4, i * 0.2);
                return (
                  <path key={i} d={`M960 ${top + 4}L${960 + Math.cos(g - w) * L1} ${top + Math.sin(g - w) * L1}L${960 + Math.cos(g + w) * L1} ${top + Math.sin(g + w) * L1}Z`} fill={['#fff6c8', '#ffffff', '#d9f6ff'][i % 3]} />
                );
              })}
            </g>
          )}
          {t > esc + 0.6 && <Sparks t={t} n={10} x={560} y={40} w={800} h={300} r={28} />}
        </Layer>
        <Card t={t} a={wd(9, 'mirror')} b={esc} x={1500} y={760} s={50}>
          mirror, mirror...
        </Card>
        <Pop t={t} a={sparkle} x={960} y={150} s={96} c="#ffd23a">
          SPARKLE!
        </Pop>
      </g>
    );
  }
  // the glass copy in the drawing room: the same cut, and its light falls out of the bottom
  const D = 330,
    gx = 1080,
    gy = 640,
    poly = brilliant(D, gx, gy),
    top = poly[0][1];
  const v = fly(t, [[cutW, 960, 330, 1.25], [wd(9, 'glass') + 0.2, 1020, 640, 1.45], [leaks + 0.5, 1050, 700, 1.55], [LE(9) + 0.6, 1050, 710, 1.56]]);
  const xs = [-60, 20, 70];
  return (
    <g>
      <Paint />
      <Place id="lounge" v={v} d={1}>
        <Sparks t={t} n={6} x={820} y={120} w={300} h={180} r={18} />
        <path d="M1240 330L1180 330L960 860L1120 860Z" fill="#fff6d0" opacity={0.25} />
        {/* the real diamond in its velvet box */}
        <g strokeLinejoin="round">
          <rect x={780} y={790} width={130} height={60} rx={10} fill="#a8304a" stroke={INK} strokeWidth={5} />
          <path d="M780 790L800 720H890L910 790Z" fill="#c4415f" stroke={INK} strokeWidth={5} />
          <circle cx={845} cy={790} r={26} fill="none" stroke="url(#pGold)" strokeWidth={9} />
          <RingGem t={t} x={845} y={756} s={1.1} shine={1} />
        </g>
        {/* a little stand */}
        <path d={`M${gx - 60} 862L${gx - 30} ${gy + 130}H${gx + 30}L${gx + 60} 862Z`} fill="url(#pRose)" stroke={INK} strokeWidth={5} />
        <ellipse cx={gx} cy={865} rx={90} ry={12} fill="#7a5a40" opacity={0.25} />
        <Gem t={t} poly={poly} glass mood={t > leaks ? 'worry' : 'calm'} />
        {xs.map((dx, i) => {
          const start: P = [gx + dx, top - 300],
            inP: P = [gx + dx, top + 0.01],
            tr = trace(poly, N_GLASS, inP, [0, 1]),
            last = tr.pts[tr.pts.length - 1],
            out = tr.out ?? [0, 1],
            k = out[1] > 0 ? (860 - last[1]) / out[1] : 400,
            end: P = [last[0] + out[0] * k, last[1] + out[1] * k],
            pts: P[] = [start, ...tr.pts, end],
            len = pr(t, wd(9, 'shape') + i * 0.3, leaks + 0.3 + i * 0.2, lin) * plen(pts);
          return (
            <g key={i}>
              <Ray t={t} pts={pts} len={len} w={6} />
              {len >= plen(pts) - 2 && out[1] > 0 && <ellipse cx={end[0]} cy={end[1] + 2} rx={40 + sn(t, 0.7, i * 0.3) * 4} ry={9} fill="#fff6c0" opacity={0.85} />}
            </g>
          );
        })}
      </Place>
      <Card t={t} a={wd(9, 'glass') + 0.1} x={proj(held(v), gx + 250, gy - 160)[0]} y={proj(held(v), gx + 250, gy - 160)[1]} s={48} c="#bfe6dc">
        glass copy
      </Card>
      <Card t={t} a={leaks} x={proj(held(v), gx + 260, 900)[0]} y={proj(held(v), gx + 260, 900)[1]} s={50} c="#ff7a5c" fg="#ffffff">
        leaks!
      </Card>
    </g>
  );
};

/* ---------- the sea floor and its cable ---------- */
const CABLE_K: P[] = [[-160, 700], [150, 690], [330, 750], [520, 890], [760, 955], [1000, 972], [1250, 948], [1420, 875], [1580, 792], [1800, 742], [2100, 722]];
const smooth = (k: P[], n = 10): P[] => {
  const out: P[] = [];
  for (let i = 0; i < k.length - 1; i++) {
    const p0 = k[Math.max(0, i - 1)],
      p1 = k[i],
      p2 = k[i + 1],
      p3 = k[Math.min(k.length - 1, i + 2)];
    for (let j = 0; j < n; j++) {
      const s = j / n,
        s2 = s * s,
        s3 = s2 * s;
      out.push([0, 1].map((c) => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * s + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * s2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * s3)) as P);
    }
  }
  out.push(k[k.length - 1]);
  return out;
};
const CABLE = smooth(CABLE_K);
const Fish: React.FC<{t: number; x: number; y: number; s?: number; c?: string; seed?: number}> = ({t, x, y, s = 1, c = '#ff8a5c', seed = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 1.7, seed) * 10}) scale(${s})`} strokeLinejoin="round">
    <path d={`M-40 0L-62 ${-18 + sn(t, 0.4, seed) * 5}L-62 ${18 + sn(t, 0.4, seed) * 5}Z`} fill={c} stroke={INK} strokeWidth={3.5} />
    <ellipse rx={44} ry={24} fill={c} stroke={INK} strokeWidth={3.5} />
    <path d="M-6 -22Q4 0 -6 22" stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} />
    <circle cx={24} cy={-6} r={7} fill="#fff" stroke={INK} strokeWidth={2.5} />
    <circle cx={26} cy={-6} r={3.5} fill={INK} />
  </g>
);
const School: React.FC<{t: number; y: number; n?: number; v?: number; seed?: number; s?: number}> = ({t, y, n = 5, v = 90, seed = 0, s = 0.8}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const x = ((((rnd(i + seed) * 2400 + t * v * (0.8 + rnd(i * 3) * 0.4)) % 2600) + 2600) % 2600) - 340;
      return <Fish key={i} t={t} x={x} y={y + (rnd(i * 7 + seed) - 0.5) * 160} s={s * (0.7 + rnd(i * 5) * 0.5)} c={['#ff8a5c', '#ffd23a', '#7fd6ff', '#ff6f9f'][i % 4]} seed={i} />;
    })}
  </g>
);

/* 10  Now the real question ... why did it not leak out at the first bend? */
const S10: React.FC<T> = ({t}) => {
  const a = L(10) - 0.32,
    cab = wd(10, 'cables') - 0.15,
    rocks = wd(10, 'rocks'),
    light = wd(10, 'Light') - 0.15,
    first = wd(10, 'first'),
    bend = wd(10, 'bend');
  if (t < cab) {
    const v = fly(t, [[a, 1180, 720, 1.55], [cab, 1220, 700, 1.6]]);
    return (
      <g>
        <Paint />
        <Place id="pool" v={v} d={1}>
          <Shimmer t={t} y0={840} y1={1100} x0={500} x1={2000} n={50} c="#ffffff" o={0.5} />
          <Kid t={t} id="meher_edge" x={1250} y={948} gh={PGH} mood="sly" lx={-1} ly={-0.3} seed={0.6} />
        </Place>
        <Card t={t} a={wd(10, 'real')} x={1500} y={240} s={58} c="#ffd23a" r={-4}>
          the real question
        </Card>
      </g>
    );
  }
  const lay = pr(t, cab, rocks + 0.5, eio);
  const v = fly(t, [[cab, 500, 700, 1.4], [rocks + 0.4, 1150, 780, 1.3], [light, 900, 700, 1.1], [first, 520, 720, 1.25], [LE(10) + 0.6, 600, 730, 1.3]]);
  const shown = cut(CABLE, 0, lay * plen(CABLE) + 1);
  // a straight line of light from the cable's start: it does not bend with the cable
  const s0: P = [150, 690],
    dir: P = [Math.cos(6 * DEG), Math.sin(6 * DEG)],
    beamLen = pr(t, wd(10, 'straight') - 0.2, bend + 0.2, lin) * 1500,
    beam: P[] = [s0, [s0[0] + dir[0] * 1500, s0[1] + dir[1] * 1500]],
    head = along(beam, beamLen);
  return (
    <g>
      <Paint />
      <Place id="seabed" v={v} d={1}>
        <School t={t} y={380} n={6} seed={2} />
        <Cable pts={shown} w={34} />
        {lay < 1 && <Glow x={shown[shown.length - 1][0]} y={shown[shown.length - 1][1]} r={50} c="#ffffff" o={0.6} />}
        {t > light && <Ray t={t} pts={beam} len={beamLen} w={8} />}
        {t > light && beamLen > 10 &&  <Lumi t={t} x={head[0]} y={head[1]} r={36} a={6} mood={beamLen > 330 ? 'shock' : 'happy2'} />}
        {t > first && <Poof t={t} a={first} x={420} y={725} r={80} c="#ffffff" />}
        <QBubbles t={t} x={680} y={560} p={pr(t, bend - 0.2, bend + 0.5, lin)} s={1.4} />
        <Shimmer t={t} y0={0} y1={260} n={50} c="#ffffff" o={0.4} />
      </Place>
      <Motes t={t} n={30} c="#ffffff" o={0.4} r={3} vy={-18} />
      <Card t={t} a={wd(10, 'straight')} b={LE(10) + 1} x={1400} y={210} s={54}>
        straight lines
      </Card>
    </g>
  );
};

/* a cable cut open: a tough jacket, steel wires, and a few glass threads in the middle */
const CableEnd: React.FC<{t: number; x: number; y: number; r: number; lit: number}> = ({t, x, y, r, lit}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <circle r={r + 10} fill={INK} opacity={0.25} transform="translate(10 14)" />
    <circle r={r} fill="url(#pNavy)" stroke={INK} strokeWidth={6} />
    <circle r={r * 0.82} fill="#f3b25a" stroke={INK} strokeWidth={4} />
    {[...Array(18)].map((_, i) => {
      const g = (i / 18) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(g) * r * 0.68} cy={Math.sin(g) * r * 0.68} r={r * 0.11} fill="url(#pSteel)" stroke={INK} strokeWidth={3} />;
    })}
    <circle r={r * 0.52} fill="#eaf6fb" stroke={INK} strokeWidth={4} />
    {[...Array(8)].map((_, i) => {
      const g = (i / 8) * Math.PI * 2 + 0.3,
        q = i === 0 ? 0 : 0.3;
      return (
        <g key={i}>
          {lit > 0 && <Glow x={Math.cos(g) * r * q} y={Math.sin(g) * r * q} r={r * 0.22} c="#fff3b0" o={lit * (0.8 + 0.2 * sn(t, 0.6, i * 0.1))} />}
          <circle cx={Math.cos(g) * r * q} cy={Math.sin(g) * r * q} r={r * 0.07} fill={lit > 0.5 ? '#fffbe0' : '#bfe8f2'} stroke="#4fb6d3" strokeWidth={2.5} />
        </g>
      );
    })}
    <path d={`M${-r * 0.7} ${-r * 0.5}A${r * 0.86} ${r * 0.86} 0 0 1 ${r * 0.1} ${-r * 0.86}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);

/* 11  Because each cable holds glass threads as thin as a hair ... The wall of the core is the pool surface again. */
const S11: React.FC<T> = ({t}) => {
  const a = L(11) - 0.32,
    threads = wd(11, 'threads'),
    hair = wd(11, 'hair'),
    each = wd(11, 'has') - 0.1,
    core = wd(11, 'core'),
    clad = wd(11, 'cladding'),
    lower = wd(11, 'lower'),
    wall = wd(11, 'The') - 0.1,
    pool = wd(11, 'pool');
  if (t < each) {
    const v = fly(t, [[a, 960, 520, 1.06], [wd(11, 'holds'), 880, 540, 1.5], [each, 870, 540, 1.6]]);
    const pop = pr(t, wd(11, 'holds') - 0.2, wd(11, 'holds') + 0.4, back);
    return (
      <g>
        <Paint />
        <Place id="lab" v={v} d={1}>
          <Glow x={870} y={532} r={120} c="#bff3ff" o={0.6 + 0.3 * sn(t, 0.8)} />
        </Place>
        <Motes t={t} n={24} c="#ffffff" o={0.5} r={3} />
        {pop > 0 && (
          <g transform={`translate(760 560) scale(${pop})`}>
            <CableEnd t={t} x={0} y={0} r={300} lit={pr(t, threads - 0.2, threads + 0.4)} />
          </g>
        )}
        {t > hair - 1 && (
          <g opacity={pr(t, hair - 1, hair - 0.6)} transform={`translate(1450 560)`}>
            <rect x={-260} y={-250} width={520} height={500} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={6} />
            <path d="M-220 -90C-80 -130 60 -40 220 -100" stroke="#3a2418" strokeWidth={46} fill="none" strokeLinecap="round" />
            <path d="M-220 -98C-80 -138 60 -48 220 -108" stroke="#7a5038" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} />
            <path d="M-220 90H220" stroke="#4fb6d3" strokeWidth={52} strokeLinecap="round" />
            <path d="M-220 90H220" stroke="#e6fbff" strokeWidth={40} strokeLinecap="round" />
            <path d="M-220 90H220" stroke="#fffbe0" strokeWidth={14} strokeLinecap="round" opacity={0.9 + 0.1 * sn(t, 0.5)} />
            <Txt x={0} y={-170} s={40} c={INK}>
              a hair
            </Txt>
            <Txt x={0} y={190} s={40} c={INK}>
              a glass thread
            </Txt>
          </g>
        )}
        <Small x={1880} y={1040}>not to scale</Small>
      </g>
    );
  }
  if (t < wall) {
    // one thread, cut across: the core and its cladding
    const z = kf(t, [[each, 0.6], [each + 0.6, 1]], back);
    return (
      <g>
        <Paint />
        <Place id="lab" v={fly(t, [[each, 870, 540, 1.6]])} d={1} />
        <rect width={1920} height={1080} fill="#f4fbff" opacity={0.3} />
        <Motes t={t} n={30} c="#bff3ff" o={0.6} r={4} />
        <g transform={`translate(860 560) scale(${z}) rotate(${t * 4})`}>
          <circle r={400} fill={INK} opacity={0.15} transform="translate(12 16)" />
          <circle r={390} fill="url(#pClad)" stroke={INK} strokeWidth={8} />
          <Glow x={0} y={0} r={330} c="#fff6c0" o={pr(t, core - 0.2, core + 0.3)} />
          <circle r={160} fill="url(#pCore)" stroke="#4fb6d3" strokeWidth={6} />
          <ellipse cx={-120} cy={-240} rx={90} ry={30} fill="#fff" opacity={0.5} transform="rotate(-35 -120 -240)" />
        </g>
        <Card t={t} a={core} x={860} y={560} s={64} c="#fffbe0">
          core
        </Card>
        <Card t={t} a={clad} x={1500} y={330} s={60} c="#bdf0ff">
          cladding
        </Card>
        {t > clad && <path d={`M${1500} 380L${1160} 470`} stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={pr(t, clad, clad + 0.3)} />}
        <Card t={t} a={lower - 0.1} x={1500} y={460} s={44}>
          lower n
        </Card>
        <Card t={t} a={lower + 0.3} x={860} y={660} s={44}>
          higher n
        </Card>
        <Small x={1880} y={1040}>not to scale</Small>
      </g>
    );
  }
  // the same thread from the side: its core wall is the pool's surface all over again
  const YW = 470; // the top wall of the core
  const c: P[] = [[-200, 600], [2200, 600]];
  const slide = pr(t, pool - 0.6, pool + 0.3, eo);
  const th = 62,
    hx = 900,
    rayIn: P[] = [[hx + (600 - YW) * Math.tan(th * DEG) * 1.8, YW + (600 - YW) * 1.8], [hx, YW], [hx - (600 - YW) * Math.tan(th * DEG) * 1.8, YW + (600 - YW) * 1.8]];
  const iv: View = {cx: 960, cy: 540, z: 1};
  return (
    <g>
      <Paint />
      <Place id="lab" v={fly(t, [[wall, 900, 540, 1.3], [LE(11) + 0.6, 960, 540, 1.2]])} d={0.6} />
      <rect width={1920} height={1080} fill="#f4fbff" opacity={0.25} />
      <Thread t={t} c={c} w={260} clad={2.3} />
      <Ray t={t} pts={rayIn} len={pr(t, wall, wall + 1.2, lin) * 1200} w={8} />
      <Lumi t={t} x={hx + 40} y={YW + 50} r={34} mood={t > pool ? 'shock' : 'happy2'} tail={0} ly={-1} o={pr(t, wall + 0.6, wall + 0.9)} />
      {slide > 0 && (
        <g transform={`translate(${mix(2300, 1460, slide)} ${YW})`}>
          <clipPath id="s11i">
            <rect x={-340} y={-230} width={680} height={460} rx={24} />
          </clipPath>
          <rect x={-352} y={-242} width={704} height={484} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          <g clipPath="url(#s11i)">
            <g transform={`scale(0.62) translate(-1100 ${-SY})`}>
              <Split t={t} v={iv}>
                <Ray t={t} pts={[[1460, 900], [1100, SY], [740, 900]]} w={10} />
              </Split>
            </g>
          </g>
        </g>
      )}
      <Card t={t} a={pool + 0.2} x={1460} y={YW - 300} s={48} c="#bdf0ff">
        air = cladding
      </Card>
      <Card t={t} a={pool + 0.4} x={1460} y={YW + 300} s={48} c="#fffbe0">
        water = core
      </Card>
    </g>
  );
};

/* 12  Light goes in almost along the thread ... It zigzags round it. */
const S12: React.FC<T> = ({t}) => {
  const a = L(12) - 0.32,
    glance = wd(12, 'glancing'),
    beyond = wd(12, 'beyond'),
    b1 = wd(12, 'Bounce'),
    b2 = wd(12, 'Bounce', 2),
    and = wd(12, 'And') - 0.1,
    corner = wd(12, 'corner'),
    zig = wd(12, 'zigzags');
  if (t < and) {
    const W = 190,
      c: P[] = [[-300, 560], [9000, 560]],
      poly = tube(c, W),
      tr = trace(poly, 1.5, [-280, 560], [Math.cos(15 * DEG), Math.sin(15 * DEG)], 40),
      speed = 520,
      d = Math.max(0, (t - a) * speed),
      head = along(tr.pts, d);
    const v0 = fly(t, [[a, 0, 560, 1.15], [and, 0, 560, 1.25]]),
      v = {...v0, cx: v0.cx + head[0] + 220};
    // the last bounce on the top wall behind Lumi: it gets the angle marker
    const mark = tr.hits.filter((h) => h.p[1] < 560 && h.p[0] < head[0] - 60).slice(-1)[0];
    return (
      <g>
        <Paint />
        <Place id="lab" v={{...v, cx: 960 + Math.sin(t / 6) * 60}} d={0.2} />
        <rect width={1920} height={1080} fill="#f4fbff" opacity={0.3} />
        <Layer v={v}>
          <Thread t={t} c={c} w={W} clad={1.9} />
          <Ray t={t} pts={tr.pts} len={d} w={7} />
          {tr.hits.map((h, k) => {
            const ago = d - plen(tr.pts.slice(0, k + 2));
            return ago > 0 && ago < 300 ? <Spark key={k} x={h.p[0]} y={h.p[1]} r={50 * Math.sin((ago / 300) * Math.PI)} c="#ffffff" /> : null;
          })}
          <Lumi t={t} x={head[0]} y={head[1]} r={36} a={head[2]} mood={t > b1 ? 'laugh' : 'happy2'} />
          {t > glance && t < and && mark && (
            <g opacity={pr(t, glance, glance + 0.4)}>
              <Normal x={mark.p[0]} y={mark.p[1]} p={1} up={0} down={170} />
              <AngleArc x={mark.p[0]} y={mark.p[1]} r={130} a0={90} a1={90 + mark.inc} c="#ffb23a" />
            </g>
          )}
        </Layer>
        <Card t={t} a={glance} b={b1} x={960} y={250} s={54}>
          glancing angle
        </Card>
        <Card t={t} a={beyond} b={and} x={960} y={880} s={54} c="#ffd23a">
          beyond critical
        </Card>
        <Pop t={t} a={b1} b={b2} x={1300} y={300} s={90} c="#ffffff">
          BOUNCE!
        </Pop>
        <Pop t={t} a={b2} b={and} x={1450} y={330} s={90} c="#ffd23a">
          BOUNCE!
        </Pop>
        <Small x={1880} y={1040}>not to scale</Small>
      </g>
    );
  }
  // round a gentle bend
  const W = 110,
    c = bendLine(-200, 420, 760, 560, 55, 1200),
    poly = tube(c, W),
    tr = trace(poly, 1.5, [-180, 420], [Math.cos(9 * DEG), Math.sin(9 * DEG)], 80),
    d = Math.max(0, (t - and) * 560),
    head = along(tr.pts, d);
  const v = fly(t, [[and, 400, 450, 1.3], [corner, 800, 560, 1.08], [zig, 900, 600, 1.0], [LE(12) + 0.6, 920, 600, 1.0]]);
  const ghost = bendLine(-200, 420, 760, 560, 55, 300);
  return (
    <g>
      <Paint />
      <Place id="lab" v={v} d={0.3} />
      <rect width={1920} height={1080} fill="#f4fbff" opacity={0.3} />
      <Layer v={v}>
        <Thread t={t} c={c} w={W} clad={2.3} glow={1} />
        {t > corner - 0.3 && t < zig + 0.2 && (
          <g opacity={inOut(t, corner - 0.3, zig + 0.2)}>
            <path d={ghost.slice(30, 110).map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join('')} stroke="#ffffff" strokeWidth={10} strokeDasharray="20 16" fill="none" strokeLinecap="round" />
            <path d={ghost.slice(30, 110).map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join('')} stroke={INK} strokeWidth={3} strokeDasharray="20 16" fill="none" opacity={0.5} />
          </g>
        )}
        <Ray t={t} pts={tr.pts} len={d} w={9} />
        {tr.hits.map((h, k) => {
          const ago = d - plen(tr.pts.slice(0, k + 2));
          return ago > 0 && ago < 260 ? <Spark key={k} x={h.p[0]} y={h.p[1]} r={36 * Math.sin((ago / 260) * Math.PI)} c="#ffffff" /> : null;
        })}
        <Lumi t={t} x={head[0]} y={head[1]} r={30} a={head[2]} mood="laugh" />
      </Layer>
      <Card t={t} a={wd(12, 'gentle')} b={corner} x={960} y={200} s={54}>
        a gentle bend
      </Card>
      {t > corner && t < zig + 0.2 && (
        <g transform={`translate(${proj(v, ghost[80][0], ghost[80][1] - 150)[0]} ${proj(v, ghost[80][0], ghost[80][1] - 150)[1]})`}>
          <circle r={52 * popIn(t, corner)} fill="#e5484d" stroke="#fff" strokeWidth={6} />
          <path d="M-20 -20L20 20M20 -20L-20 20" stroke="#fff" strokeWidth={11} strokeLinecap="round" transform={`scale(${popIn(t, corner)})`} />
        </g>
      )}
      <Pop t={t} a={zig} x={960} y={160} s={110} c="#ffd23a">
        ZIGZAG!
      </Pop>
    </g>
  );
};

/* the coast of southern Asia and East Africa, with cable routes drawn on it (routes simplified) */
const MAPK = 0.78,
  MX0 = 1000 - mapXY(75, 15)[0] * MAPK,
  MY0 = 560 - mapXY(75, 15)[1] * MAPK;
const mp = (lon: number, lat: number): P => {
  const [x, y] = mapXY(lon, lat);
  return [MX0 + x * MAPK, MY0 + y * MAPK];
};
const ROUTES: [number, number][][] = [
  [[72.8, 19.0], [66, 16], [56, 13.5], [45, 12], [43, 13.5], [38, 21], [34, 28], [32.5, 31]],
  [[80.3, 13.1], [84, 8], [92, 6], [98, 4.5], [103.8, 1.3]],
  [[72.8, 19.0], [64, 22], [57, 24.5], [56.3, 26.5]],
  [[103.8, 1.3], [108, 8], [114, 22.3]],
];
/* 13  Flash it on and off very fast ... boost it now and then. */
const S13: React.FC<T> = ({t}) => {
  const a = L(13) - 0.32,
    voices = wd(13, 'voices'),
    between = wd(13, 'between') - 0.1,
    real = wd(13, 'Real'),
    so = wd(13, 'so') - 0.1,
    boost = wd(13, 'boost');
  if (t < between) {
    const v = fly(t, [[a, 1200, 620, 1.3], [voices, 900, 640, 1.18], [between, 760, 660, 1.2]]);
    const run: P[] = smooth([[1330, 860], [1100, 940], [800, 960], [500, 900], [250, 790], [120, 700]], 8);
    const L1 = plen(run);
    return (
      <g>
        <Paint />
        <Place id="ship" v={v} d={1}>
          <Cable pts={run} w={26} />
          {[...Array(14)].map((_, i) => {
            const on = '10110010111011'[i] === '1',
              q = ((t * 520 + i * 70) % L1) / L1,
              p = along(run, q * L1);
            return on ? (
              <g key={i}>
                <Glow x={p[0]} y={p[1]} r={46} c="#fff3b0" o={0.9} />
                <circle cx={p[0]} cy={p[1]} r={11} fill="#ffffff" />
              </g>
            ) : null;
          })}
          {[0, 1, 2, 3].map((i) => {
            const q = pr(t, voices + i * 0.25, voices + i * 0.25 + 1.6, lin),
              p = along(run, (0.25 + i * 0.17) * L1);
            if (q <= 0 || q >= 1) return null;
            return (
              <g key={i} transform={`translate(${p[0]} ${p[1] - 40 - q * 260}) scale(${Math.sin(q * Math.PI) * 1.2})`} opacity={Math.sin(q * Math.PI)}>
                {i % 2 === 0 ? (
                  <g>
                    <circle r={44} fill="#ffd23a" stroke={INK} strokeWidth={5} />
                    <Lumi t={t} x={0} y={0} r={0.01} o={0} />
                    <path d="M-16 -8v6M16 -8v6M-20 12Q0 30 20 12" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
                  </g>
                ) : (
                  <g>
                    <path d="M-50 -34H50Q60 -34 60 -24V16Q60 26 50 26H-10L-30 46L-26 26H-50Q-60 26 -60 16V-24Q-60 -34 -50 -34Z" fill="#fffaf0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                    {[-24, 0, 24].map((x) => (
                      <circle key={x} cx={x} cy={-4} r={7} fill={INK} />
                    ))}
                  </g>
                )}
              </g>
            );
          })}
        </Place>
        <Card t={t} a={wd(13, 'on')} b={between} x={760} y={240} s={56}>
          on, off, on, on...
        </Card>
      </g>
    );
  }
  if (t < so) {
    // the map: cables between continents, and the light growing fainter along the way
    const v = fly(t, [[between, 1300, 560, 1.2]]);
    const grow = pr(t, between, between + 1.4, eo),
      fade = pr(t, real - 0.1, so - 0.2);
    return (
      <g>
        <Paint />
        <Place id="ship" v={v} d={0.4} />
        <rect width={1920} height={1080} fill="#dff4fb" opacity={0.78} />
        <g transform={`translate(${MX0} ${MY0}) scale(${MAPK})`}>
          <rect x={-470} y={-370} width={1860} height={1420} fill="#9fdcf2" stroke={INK} strokeWidth={4 / MAPK} />
          <path d={ASIA} fill="#fff4dc" stroke={INK} strokeWidth={3 / MAPK} strokeLinejoin="round" />
          <path d={INDIA} fill="#ffe3b0" stroke={INK} strokeWidth={2 / MAPK} strokeLinejoin="round" />
        </g>
        {ROUTES.map((r, i) => {
          const pts = r.map(([lo, la]) => mp(lo, la)),
            Lr = plen(pts),
            k = cl(grow * 1.6 - i * 0.25);
          return (
            <g key={i}>
              <path d={pts.map((p, j) => `${j ? 'L' : 'M'}${p[0]} ${p[1]}`).join('')} stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.3} />
              <Ray t={t} pts={pts} len={k * Lr} w={5} c="#ffd23a" dots={false} />
              {[0, 1, 2].map((j) => {
                const q = ((t * 0.45 + j / 3 + i * 0.2) % 1) * k,
                  p = along(pts, q * Lr),
                  dim = 1 - fade * q * 0.85;
                return <Glow key={j} x={p[0]} y={p[1]} r={34} c="#fff3b0" o={dim} />;
              })}
            </g>
          );
        })}
        <circle cx={mp(73.8, 15.5)[0]} cy={mp(73.8, 15.5)[1]} r={12} fill="#ff6f5c" stroke={INK} strokeWidth={4} />
        <Card t={t} a={between + 0.3} x={mp(73.8, 15.5)[0] + 120} y={mp(73.8, 15.5)[1] + 10} s={40} c="#ffd23a">
          Goa
        </Card>
        <Card t={t} a={between + 0.8} x={mp(32.5, 31)[0] + 40} y={mp(32.5, 31)[1] - 60} s={40}>
          to London
        </Card>
        <Card t={t} a={real} b={so} x={1420} y={210} s={52} c="#ff7a5c" fg="#ffffff">
          fainter and fainter
        </Card>
        <Small x={1880} y={1040}>routes simplified</Small>
      </g>
    );
  }
  // on the sea floor: a booster box gives the fading flashes a fresh glow
  const v = fly(t, [[so, 1000, 820, 1.35], [boost, 1060, 840, 1.45], [LE(13) + 0.6, 1080, 840, 1.45]]);
  const RX = 1000,
    LC = plen(CABLE),
    uR = (() => {
      let best = 0,
        bd = 1e9;
      for (let u = 0; u < LC; u += 10) {
        const p = along(CABLE, u);
        if (Math.abs(p[0] - RX) < bd) {
          bd = Math.abs(p[0] - RX);
          best = u;
        }
      }
      return best;
    })(),
    R = along(CABLE, uR);
  return (
    <g>
      <Paint />
      <Place id="seabed" v={v} d={1}>
        <School t={t} y={420} n={5} seed={7} />
        <Cable pts={CABLE} w={34} />
        {[...Array(12)].map((_, i) => {
          const u = (t * 300 + i * 140) % LC,
            p = along(CABLE, u),
            strong = u < uR ? 1 - (u / uR) * 0.85 : t > boost - 0.4 ? 1 - ((u - uR) / LC) * 0.6 : 0.12;
          return (
            <g key={i}>
              <Glow x={p[0]} y={p[1]} r={50} c="#fff3b0" o={strong} />
              <circle cx={p[0]} cy={p[1]} r={10} fill="#ffffff" opacity={strong} />
            </g>
          );
        })}
        <Repeater t={t} x={R[0]} y={R[1]} s={0.9} a={R[2]} zap={t > boost - 0.4 ? 0.6 + 0.4 * Math.abs(sn(t, 0.5)) : 0} />
        <Shimmer t={t} y0={0} y1={260} n={50} c="#ffffff" o={0.4} />
      </Place>
      <Motes t={t} n={30} c="#ffffff" o={0.4} r={3} vy={-18} />
      <Card t={t} a={wd(13, 'boxes')} x={proj(held(v), R[0], R[1] - 170)[0]} y={proj(held(v), R[0], R[1] - 170)[1]} s={50} c="#ffd23a">
        booster
      </Card>
      <Small x={1880} y={1040}>not to scale</Small>
    </g>
  );
};

/* 14  Meher dives once more ... All the way under the sea, the light refused to leave. */
const S14: React.FC<T> = ({t}) => {
  const a = L(14) - 0.32,
    aims = wd(14, 'aims'),
    edge = wd(14, 'edge'),
    sits = wd(14, 'sits'),
    wins = wd(14, 'wins') - 0.1,
    week = wd(14, 'week') - 0.25,
    perfect = wd(14, 'perfectly'),
    all = wd(14, 'All') - 0.1,
    end = LE(14);
  // the aim that sends the light out at the very edge of the window, straight into Nani's glasses
  let lo = 30,
    hi = GRAZE;
  for (let k = 0; k < 40; k++) {
    const m = (lo + hi) / 2,
      A = aim(m),
      o = outAngle(m) ?? 90,
      yAt = SY - (A.hit[0] - NANI_EYE[0]) / Math.tan(o * DEG);
    if (yAt < NANI_EYE[1]) lo = m;
    else hi = m;
  }
  const TH = (lo + hi) / 2,
    AT = aim(TH);
  if (t < wins) {
    const dive = pr(t, a, aims - 0.2, eio);
    const v = fly(t, [[a, 1300, 700, 1.3], [aims, 1250, 720, 1.25], [edge, 900, 600, 1.08], [sits, 800, 560, 1.08], [wins, 806, 560, 1.1]]);
    const th = kf(t, [[aims - 0.1, 60], [edge, TH]]),
      len = t < aims ? 0 : t < edge ? 0 : pr(t, edge, sits, eio) * 2200;
    const hitN = t > sits - 0.05;
    const [EX, EY] = AT.tp;
    const half = CRIT * DEG;
    return (
      <g>
        <Paint />
        <Split t={t} v={v} mirror={0.5 * pr(t, aims, edge)} win={[EX - (EY - SY) * Math.tan(half), EX + (EY - SY) * Math.tan(half)]}>
          <NaniLounge t={t} mood={hitN ? 'laugh' : 'calm'} lx={0.9} flash={hitN ? Math.exp(-(t - sits) * 1.5) : 0} />
          {t > aims && (
            <g opacity={pr(t, aims, aims + 0.4) * (1 - pr(t, sits, sits + 0.6) * 0.6)}>
              <path d={`M${EX - (EY - SY) * Math.tan(half)} ${SY}L${EX} ${EY}L${EX + (EY - SY) * Math.tan(half)} ${SY}`} stroke="#ffffff" strokeWidth={5} strokeDasharray="16 12" fill="none" />
              <circle cx={EX - (EY - SY) * Math.tan(half)} cy={SY} r={18 + 4 * sn(t, 0.5)} fill="none" stroke="#ffd23a" strokeWidth={6} />
            </g>
          )}
          {t < aims ? (
            <g>
              <Kid t={t} id="meher_swim" x={mix(1900, MX + 40, dive)} y={mix(560, 990, dive)} gh={GH * 1.05} a={mix(40, 10, dive)} flip mood="happy2" seed={0.3} />
              <Splash t={t} a={a + 0.1} x={1800} y={SY} s={0.8} />
            </g>
          ) : (
            <g>
              <Light t={t} th={th} len={len} id="c14" />
              <MeherKneel t={t} th={th} mood={hitN ? 'laugh' : 'calm'} />
            </g>
          )}
        </Split>
        <Card t={t} a={edge} b={sits + 0.4} x={proj(inside(v), EX - (EY - SY) * Math.tan(half), SY - 120)[0]} y={proj(inside(v), EX - (EY - SY) * Math.tan(half), SY - 120)[1]} s={46} c="#ffd23a">
          the edge
        </Card>
        <Pop t={t} a={sits + 0.1} x={proj(inside(v), NANI_EYE[0] + 430, NANI_EYE[1] + 40)[0]} y={proj(inside(v), NANI_EYE[0] + 430, NANI_EYE[1] + 40)[1]} s={80} c="#ffd23a" r={-6}>
          SPOTTED!
        </Pop>
      </g>
    );
  }
  if (t < week) {
    // the mango, thrown and caught
    const v = fly(t, [[wins, 700, 700, 1.15], [week, 760, 690, 1.12]]);
    const q = pr(t, wins + 0.1, wins + 0.9, lin),
      mx = mix(470, 1150, q),
      my = mix(740, 650, q) - Math.sin(q * Math.PI) * 330;
    return (
      <g>
        <Paint />
        <Place id="pool" v={v} d={1}>
          <Shimmer t={t} y0={840} y1={1100} x0={500} x1={2000} n={50} c="#ffffff" o={0.5} />
          <SideTable t={t} x={470} y={905} mango={0} />
          <DeckNani t={t} mood="laugh" />
          <Kid t={t} id="meher_edge" x={1250} y={948} gh={PGH} mood={q >= 1 ? 'laugh' : 'happy2'} lx={-0.8} ly={-0.6} seed={0.6} />
          <Mango t={t} x={q >= 1 ? at('meher_edge', 1250, 948, PGH, 800, 330)[0] : mx} y={q >= 1 ? at('meher_edge', 1250, 948, PGH, 800, 330)[1] - 30 : my} s={0.7} a={q * 540} />
        </Place>
        <Confetti t={t} a={wins + 0.9} x={1100} y={500} n={70} v={1300} life={2} />
      </g>
    );
  }
  if (t < all) {
    // a week later, in London
    const NX2 = 1000,
      NY2 = 1050,
      NH = 860;
    const hand = at('nani_call', NX2, NY2, NH, 70, 330);
    const v = fly(t, [[week, 960, 560, 1.08], [perfect, hand[0] + 160, hand[1] + 60, 1.45], [all, hand[0] + 120, hand[1] + 20, 1.55]]);
    return (
      <g>
        <Paint />
        <Place id="london" v={v} d={1}>
          <ellipse cx={NX2 + 20} cy={NY2 + 6} rx={220} ry={22} fill="#6b5236" opacity={0.2} />
          <Kid t={t} id="nani_call" x={NX2} y={NY2} gh={NH} mood={t > perfect ? 'laugh' : 'happy'} lx={-0.8} ly={0.3} seed={0.5} />
          <Phone x={hand[0] + 10} y={hand[1] - 40} s={0.62} a={-8} id="s14ph">
            <g transform="translate(-100 -190) scale(0.2)">
              <Pic id="pool" x={-700} y={-200} w={2112} />
            </g>
            <g transform="translate(0 196)">
              <Kid t={t} id="meher_edge" x={0} y={0} gh={330} mood="laugh" seed={0.6} ly={-0.2} />
            </g>
            <Mango t={t} x={at('meher_edge', 0, 196, 330, 800, 330)[0]} y={at('meher_edge', 0, 196, 330, 800, 330)[1] - 14} s={0.36} a={-10} />
          </Phone>
        </Place>
        <Card t={t} a={week + 0.2} b={perfect} x={700} y={180} s={58} c="#ffd23a" r={-3}>
          a week later
        </Card>
        <Motes t={t} n={24} c="#fff0c0" o={0.6} r={3} />
      </g>
    );
  }
  // and down under the sea, along the glass, the light refuses to leave
  const W = 170,
    c: P[] = [[-300, 560], [9000, 560]],
    poly = tube(c, W),
    tr = trace(poly, 1.5, [-280, 560], [Math.cos(15 * DEG), Math.sin(15 * DEG)], 40),
    d = Math.max(0, (t - all) * 480),
    head = along(tr.pts, d);
  const pull = pr(t, end - 0.4, end + 2.2, eio);
  const v0 = fly(t, [[all, 0, 560, 1.4], [end - 0.4, 0, 560, 1.25]]),
    vf = {...v0, cx: v0.cx + head[0] + 160};
  const vs = fly(t, [[end, 700, 780, 1.4], [end + 2.6, 960, 600, 1.05], [end + 8, 1000, 600, 1.06]]);
  return (
    <g>
      <Paint />
      <Place id="seabed" v={vs} d={1}>
        <School t={t} y={380} n={7} seed={11} />
        <Cable pts={CABLE} w={34} />
        {[...Array(12)].map((_, i) => {
          const p = along(CABLE, (t * 300 + i * 140) % plen(CABLE));
          return (
            <g key={i}>
              <Glow x={p[0]} y={p[1]} r={50} c="#fff3b0" o={0.9} />
              <circle cx={p[0]} cy={p[1]} r={10} fill="#ffffff" />
            </g>
          );
        })}
        <Shimmer t={t} y0={0} y1={260} n={60} c="#ffffff" o={0.45} />
      </Place>
      <Motes t={t} n={34} c="#ffffff" o={0.45} r={3} vy={-18} />
      {pull < 1 && (
        <g>
          <clipPath id="s14f">
            <circle cx={960} cy={560} r={mix(1400, 0, pull)} />
          </clipPath>
          <g clipPath="url(#s14f)" opacity={cl(mix(1400, 0, pull) / 260)}>
            <Place id="lab" v={{...vf, cx: 960}} d={0.2} />
            <rect width={1920} height={1080} fill="#eaf8ff" opacity={0.6} />
            <Layer v={vf}>
              <Thread t={t} c={c} w={W} clad={2} />
              <Ray t={t} pts={tr.pts} len={d} w={7} />
              {tr.hits.map((h, k) => {
                const ago = d - plen(tr.pts.slice(0, k + 2));
                return ago > 0 && ago < 300 ? <Spark key={k} x={h.p[0]} y={h.p[1]} r={46 * Math.sin((ago / 300) * Math.PI)} c="#ffffff" /> : null;
              })}
              <Lumi t={t} x={head[0]} y={head[1]} r={34} a={head[2]} mood="laugh" arms="wave" />
            </Layer>
          </g>
          <circle cx={960} cy={560} r={mix(1400, 0, pull)} fill="none" stroke="#ffffff" strokeWidth={14 * cl(mix(1400, 0, pull) / 260)} opacity={cl(mix(1400, 0, pull) / 120)} />
        </g>
      )}
      <Recap
        t={t}
        a={end + 2.2}
        rows={['Light bends when it crosses at a slant: refraction.', 'Denser to rarer, it bends away from the normal.', 'Beyond the critical angle (49° for water), none leaves.', 'That is total internal reflection.', 'Diamonds and glass fibres trap light this way.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, from: ['#bdf0ff', 1450, 900]},
  {C: S3, k: 'dis'},
  {C: S4, from: ['#fff1a0', 960, 600]},
  {C: S5, k: 'zoom'},
  {C: S6, from: ['#ffffff', 960, 470]},
  {C: S7, k: 'dis'},
  {C: S8, from: ['#ffd98a', 960, 540]},
  {C: S9, k: 'zoom'},
  {C: S10, from: ['#bdf0ff', 1250, 700]},
  {C: S11, from: ['#ffffff', 870, 540]},
  {C: S12, k: 'zoom'},
  {C: S13, from: ['#fff3b0', 960, 540]},
  {C: S14, from: ['#bdf0ff', 1300, 700]},
];
