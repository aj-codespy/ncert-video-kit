// "How Do You Fold the Biggest Box from One Sheet?"  One scene per line of script.txt.
import React from 'react';
import {Cross, Glow, L, LE, Layer, Motes, Place, Poof, Spark, Sparks, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Axes, Book, p3, Bowl, Box, Cashew, Count, Firework, Foot, Kid, Laddoo, Lantern, MAG, NAVY, Paint, Pencil, Photo, Ribbon, RingBox, Ruler, SAFF, Scissors, Tangent, V, Word, at, curve, dV, gp, popIn, vol, type Corners, type G} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* warm sunset light falling from the upper left over everything */
const Sun: React.FC<{o?: number; x?: number; y?: number}> = ({o = 0.35, x = 300, y = 80}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={o}>
    <defs>
      <radialGradient id={`sun${x}`} cx={x / 1920} cy={y / 1080} r="1">
        <stop offset="0" stopColor="#fff2c4" stopOpacity="1" />
        <stop offset=".45" stopColor="#ffd590" stopOpacity=".45" />
        <stop offset="1" stopColor="#ffc070" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill={`url(#sun${x})`} />
  </g>
);
/* things behind a table or counter are clipped above its edge */
const TABLE_EDGE = 'M-400 -400H2400V855L1810 855L1195 803L95 970L-400 1045Z';
const ISLAND = 'M-400 -400H2400V898H-400Z';
const snip4 = (t: number, ts: number[], d = 0.5): Corners => ts.map((a) => pr(t, a, a + d, eo)) as Corners;

/* ========== 0  Dadi's Diwali contest ... no second sheet. ========== */
const S0: React.FC<T> = ({t}) => {
  const fr = wd(0, 'friendships'),
    eng = wd(0, 'engagement'),
    each = wd(0, 'each'),
    gold = wd(0, 'gold'),
    thirty = wd(0, 'thirty'),
    sc = wd(0, 'scissors'),
    sec = wd(0, 'second');
  const v = fly(t, [[0, 960, 260, 1.5], [0.6, 960, 290, 1.48], [2.6, 960, 600, 1.08], [each - 0.2, 960, 610, 1.1], [each + 0.9, 960, 600, 1.4], [sc - 0.9, 960, 610, 1.42], [sc - 0.1, 990, 600, 1.22], [LE(0) + 0.6, 1000, 620, 1.25]]);
  const DX = 960,
    DY = 1050,
    GH = 780;
  const [hx, hy] = at('dadi_hold', DX, DY, GH, 230, 474);
  const lift = Math.sin(pr(t, gold - 0.1, gold + 0.6) * Math.PI) * 14;
  // the gold card tumbles out of the first firework and lands on Dadi's palms
  const fall = pr(t, 0.15, 2.5, eio),
    cardX = mix(960, hx, fall) + Math.sin(fall * Math.PI) * 330,
    cardY = mix(60, hy, fall) - lift,
    cardS = mix(11, 5.6, fall),
    cardYaw = 0.25 + (1 - fall) * 5.5,
    cardP = mix(1.1, 0.32, fall),
    land = t > 2.5 ? Math.sin(pr(t, 2.5, 2.9) * Math.PI) * 10 : 0;
  const second = kf(t, [[sec - 0.4, 900], [sec, 230], [sec + 0.35, 230], [sec + 0.75, 1200]], eio);
  const scis = pr(t, sc - 0.35, sc, ei);
  const clack = t > sc ? Math.abs(Math.sin((t - sc) * 9)) * cl(1 - (t - sc) * 1.2) : 0.6;
  return (
    <g>
      <Paint />
      <Place id="courtyard" v={v} d={1}>
        <Firework t={t} a={0.05} x={960} y={90} r={260} c="#ffd85a" seed={1} />
        <Firework t={t} a={1.5} x={1320} y={110} r={200} c="#ff7ab0" seed={2} />
        <Firework t={t} a={2.3} x={980} y={200} r={150} c="#9fd2ff" seed={3} />
        <Firework t={t} a={fr} x={420} y={240} r={130} c="#ffb04a" seed={4} />
        <Firework t={t} a={sec + 0.3} x={1500} y={230} r={160} c="#ffd85a" seed={5} />
        <Foot x={560} y={1006} w={110} />
        <Kid t={t} id="zoya_think" x={560} y={1010} gh={GH * 0.9} a={sn(t, 3.1) * 1.5} mood={t > gold ? 'happy2' : 'calm'} lx={0.6} ly={0.4} seed={0.2} />
        <Foot x={1380} y={1006} w={120} />
        <Kid t={t} id="vicky_proud" x={1380} y={1010 - (t > eng && t < eng + 0.6 ? Math.sin(pr(t, eng, eng + 0.6) * Math.PI) * 30 : 0)} gh={GH * 0.9} a={sn(t, 2.7, 0.4) * 1.5} mood={t > sc ? 'sly' : 'happy'} lx={-0.6} seed={0.7} />
        <Foot x={DX} y={DY - 4} w={130} />
        <Kid t={t} id="dadi_hold" x={DX} y={DY} gh={GH} mood={t > sec ? 'sly' : t > each ? 'happy' : 'calm'} lx={t > sec ? 0.7 : 0} ly={0.3} />
        {fall < 1 && <Glow x={cardX} y={cardY} r={260 * (1 - fall) + 80} c="#ffe28a" o={0.7} />}
        {fall < 1 &&
          [...Array(9)].map((_, i) => {
            const q = cl(fall - i * 0.035);
            return <Spark key={i} x={mix(960, hx, q) + Math.sin(q * Math.PI) * 330} y={mix(60, hy, q)} r={14 - i} c="#fff3b0" o={0.8 * (1 - i / 9)} />;
          })}
        <Box x={cardX} y={cardY + land} s={cardS} c={0} f={0} v={{yaw: cardYaw, pitch: cardP}} glow={fall < 1 ? 1 : 0.4 + 0.6 * pr(t, gold - 0.2, gold + 0.4)} t={t} shadow={0} />
        <Box x={hx + second * 0.9} y={hy - 30} s={5.6} c={0} f={0} v={{yaw: 0.25, pitch: 0.32}} o={t > sec - 0.4 && t < sec + 0.75 ? 1 : 0} shadow={0} />
        {t > thirty - 0.1 && t < sc && <Ruler x={hx - 84} y={hy + 30} u={5.6} n={30} w={26} marks={[0, 30]} fs={22} o={pr(t, thirty - 0.1, thirty + 0.3) * (1 - pr(t, sc - 0.4, sc))} />}
        {t > thirty && t < sc && <Word t={t} a={thirty + 0.2} b={sc - 0.3} x={hx} y={hy + 120} s={44} c={MAG}>30 cm</Word>}
        {t > sc - 0.4 && <Scissors x={hx + 150} y={mix(hy - 520, hy - 70, scis) + sn(t, 2.2) * 4} L={130} a={-60 + 30 * scis} open={clack} />}
        {/* two friendships: a photo torn in half drifts past */}
        {t > fr - 0.5 && t < fr + 2.4 && <Photo x={mix(620, 760, pr(t, fr - 0.5, fr + 2.4, lin))} y={mix(500, 840, pr(t, fr - 0.5, fr + 2.4, lin)) + sn(t, 0.9) * 20} s={0.9} p={pr(t, fr, fr + 0.4, eo)} a={sn(t, 1.4) * 14} />}
        {/* one engagement: a ring box snaps shut */}
        {t > eng - 0.4 && t < eng + 1.8 && <RingBox x={1180} y={mix(560, 520, pr(t, eng - 0.4, eng))} s={0.9 * popIn(t, eng - 0.4) * (1 - pr(t, eng + 1.4, eng + 1.8))} shut={pr(t, eng + 0.15, eng + 0.35, back)} />}
        <Poof t={t} a={sec + 0.7} x={1140} y={hy - 30} r={90} c="#fff1c0" />
      </Place>
      <Motes t={t} n={34} c="#ffe2a0" o={0.55} r={3.6} />
      <Sun o={0.4} x={960} y={120} />
    </g>
  );
};

/* ========== 1  Cut the same square ... more than she wants a university. ========== */
const S1: React.FC<T> = ({t}) => {
  const ws = [wd(1, 'square'), wd(1, 'from'), wd(1, 'every'), wd(1, 'corner')],
    fold = wd(1, 'fold'),
    lidA = wd(1, 'box'),
    no = wd(1, 'no'),
    fill = wd(1, 'filled'),
    zo = wd(1, 'zoya'),
    uni = wd(1, 'university');
  const v = fly(t, [[L(1) - 0.4, 1000, 790, 1.45], [fold, 1000, 790, 1.5], [lidA, 1000, 760, 1.4], [fill, 1010, 780, 1.45], [zo - 0.4, 980, 760, 1.4], [zo + 0.5, 830, 640, 1.12], [LE(1) + 0.6, 820, 620, 1.16]]);
  const BX = 1060,
    BY = 900,
    s = 11;
  const f = pr(t, fold, fold + 0.9, back);
  const yaw = -0.55 + 0.25 * pr(t, L(1), LE(1), lin);
  const vv = {yaw, pitch: 0.62};
  const k = ws.findIndex((a) => t < a + 0.5);
  const corner = (i: number): [number, number] => {
    const g = yaw + (Math.PI / 4) * (2 * i + 1),
      r = (15 - 3) * Math.SQRT2 * s;
    return [BX + Math.cos(g) * r, BY + (-Math.sin(g) * Math.sin(0.62)) * r];
  };
  const sk = Math.max(0, k === -1 ? 3 : k);
  const [cx, cy] = corner([0, 1, 2, 3][sk]);
  const showS = t > ws[0] - 0.6 && t < fold;
  const lid = kf(t, [[lidA - 0.3, 40], [lidA + 0.3, 9], [no, 9], [no + 0.6, 60]], eio);
  const n = 140 * pr(t, fill, wd(1, 'laddoos') + 0.4, lin);
  const bookX = kf(t, [[uni - 0.3, 0], [uni + 0.3, 210]], ei),
    bookF = pr(t, uni + 0.25, uni + 0.8, ei);
  return (
    <g>
      <Paint />
      <Place id="table" v={v} d={1}>
        <clipPath id="tb1">
          <path d={TABLE_EDGE} />
        </clipPath>
        <g clipPath="url(#tb1)">
          {t < wd(1, 'laddoos', 2) ? (
            <Kid t={t} id="zoya_think" x={560} y={1330} gh={900} mood={t > fill ? 'happy' : 'calm'} lx={0.7} ly={0.6} seed={0.3} a={sn(t, 3.3) * 1.2} />
          ) : (
            <Kid t={t} id="zoya_cheer" x={560} y={1330 - Math.abs(Math.sin((t - wd(1, 'laddoos', 2)) * 5)) * 24} gh={900} mood="laugh" lx={0.7} ly={0.6} seed={0.3} />
          )}
        </g>
        <Box x={BX} y={BY} s={s} c={3} f={f} v={vv} snip={snip4(t, ws.map((a) => a + 0.15))} n={n} lr={1.5} heap={1} t={t} glow={pr(t, fill, fill + 0.5) * 0.6} />
        {t > lidA - 0.3 && t < no + 0.6 && <Box x={BX + (lid - 9) * 6} y={BY} s={s} c={0} f={0} v={vv} lift={lid} o={0.9 * (1 - pr(t, no + 0.2, no + 0.6))} shadow={0} />}
        {t > lidA && t < no + 0.9 && <Cross t={t} a={no} b={no + 0.9} x={BX + 230} y={BY - 230} s={44} />}
        {showS && <Scissors x={cx - 40} y={cy - 30} L={150} a={-30} open={0.15 + 0.85 * Math.abs(Math.sin((t - ws[0]) * 8))} />}
        {/* laddoos falling in */}
        {t > fill - 0.2 && t < wd(1, 'laddoos') + 0.6 &&
          [...Array(8)].map((_, i) => {
            const q = ((t - fill) * 1.6 + rnd(i)) % 1;
            return <Laddoo key={i} x={BX - 90 + rnd(i * 3) * 180} y={mix(BY - 520, BY - 40, q * q)} r={16} a={q * 200} o={Math.sin(q * Math.PI)} />;
          })}
        {/* the prospectus slides off the table */}
        <g transform={`translate(${720 + bookX} ${925 + bookF * 260}) rotate(${-6 + bookF * 70})`}>
          <Book x={0} y={0} s={1.7} />
        </g>
      </Place>
      <Motes t={t} n={26} c="#ffe2a0" o={0.5} r={3.4} />
      <Sun o={0.3} x={1300} y={60} />
      <Word t={t} a={wd(1, 'seventeen')} b={wd(1, 'laddoos', 2)} x={330} y={250} s={150} c={SAFF} r={-8}>17</Word>
    </g>
  );
};

/* ========== 2  So how big should the corners be? ... every laddoo rolls off. ========== */
const TBX = 960,
  LEDGE = 650,
  TS = 18,
  TV = {yaw: -0.08, pitch: 0.32};
/** where the middle of the floor sits so that the front edge of the box rests on the ledge */
const ty = (c: number, f = 1) => LEDGE - ((30 - 2 * c) / 2 + c * (1 - f)) * TS * Math.sin(TV.pitch);
const TBY = ty(1);
const S2: React.FC<T> = ({t}) => {
  const tiny = wd(2, 'tiny'),
    give = wd(2, 'give'),
    walls = wd(2, 'walls'),
    tray = wd(2, 'tray'),
    sev = wd(2, 'seven'),
    roll = wd(2, 'rolls') - 0.7;
  const v = fly(t, [[L(2) - 0.4, 820, 600, 1.12], [tiny, 900, 590, 1.25], [give, 920, 590, 1.22], [walls, 1140, 630, 1.55], [tray, 900, 590, 1.2], [roll - 0.3, 980, 640, 1.2], [LE(2) + 0.6, 1080, 700, 1.28]]);
  const c = t < tiny ? 7.5 + 5.5 * Math.sin((t - L(2)) * 3) : 1;
  const f = pr(t, give + 0.4, walls, back);
  const snip = snip4(t, [give - 0.2, give - 0.05, give + 0.1, give + 0.25], 0.4);
  const drop = wd(2, 'that') - 0.2;
  // six laddoos drop onto the tray, then roll to the right, over the edge, down to the floor
  const lads = [...Array(6)].map((_, i) => {
    const sx = TBX - 170 + i * 62,
      sy = TBY - 24 + (i % 2) * 24 - 8,
      d0 = drop + i * 0.1,
      dq = pr(t, d0, d0 + 0.4, ei),
      a = roll + (5 - i) * 0.1,
      q = Math.max(0, t - a),
      x = sx + q * 560,
      edge = TBX + 252,
      over = Math.max(0, x - edge),
      fl = 1000 - sy,
      tf = over / 560,
      fall = 1300 * tf * tf,
      landed = fall > fl,
      bounce = landed ? Math.abs(Math.sin((tf - Math.sqrt(fl / 1300)) * 6)) * 120 * Math.exp(-(tf - Math.sqrt(fl / 1300)) * 3) : 0,
      y = (dq < 1 ? mix(sy - 400, sy, dq) : sy) + Math.min(fall, fl) - bounce;
    return {x, y, a: (q * 560) / 0.42, o: t > d0 ? 1 : 0};
  });
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={1}>
        <Glow x={1240} y={240} r={300} c="#ffd48a" o={0.45} />
        <Foot x={330} y={1072} w={130} />
        <Kid t={t} id="zoya_think" x={330} y={1075} gh={800} a={sn(t, 3.1) * 1.4} mood={t > roll + 0.3 ? 'shock' : t > tray ? 'sly' : t > tiny ? 'happy' : 'calm'} lx={0.8} ly={0.3} seed={0.5} />
        <Box x={TBX} y={ty(c, f)} s={TS} c={c} f={f} v={TV} snip={t < tiny ? undefined : snip} t={t} shadow={0.3} glow={t < tiny ? 0.3 : 0} lr={1.5} />
        {t < give && t > tiny - 0.2 && (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <circle key={i} cx={TBX + (i % 2 ? 1 : -1) * 252} cy={ty(1, 0) + (i < 2 ? -1 : 1) * 76} r={26 + 6 * sn(t, 0.5)} fill="none" stroke={MAG} strokeWidth={6} />
            ))}
          </g>
        )}
        {t > walls - 0.2 && t < tray + 0.5 && (
          <g opacity={pr(t, walls - 0.2, walls + 0.2) * (1 - pr(t, tray + 0.1, tray + 0.5))}>
            <path d={`M${TBX + 268} ${LEDGE}h26M${TBX + 268} ${LEDGE - 18}h26M${TBX + 281} ${LEDGE}V${LEDGE - 18}`} stroke={MAG} strokeWidth={5} strokeLinecap="round" />
            <path d={`M${TBX + 300} ${LEDGE - 12}L${TBX + 340} ${LEDGE - 50}`} stroke={MAG} strokeWidth={5} strokeLinecap="round" />
            <Word t={t} a={wd(2, 'centimetre', 2)} b={tray + 0.5} x={TBX + 410} y={LEDGE - 80} s={60} c={MAG}>1 cm</Word>
          </g>
        )}
        {t < tiny + 0.1 && <Word t={t} a={wd(2, 'corners')} b={tiny} x={TBX} y={TBY - 200} s={130} c={MAG}>?</Word>}
        <Word t={t} a={tray} b={roll + 0.4} x={TBX - 40} y={TBY - 170} s={110} c={SAFF} r={-4}>TRAY</Word>
        <Count t={t} a={sev} b={roll + 0.7} x={TBX + 20} y={TBY - 300} n={784} p={pr(t, sev, sev + 0.7, lin)} s={70} />
        {lads.map((l, i) =>
          l.o ? <Laddoo key={i} x={l.x} y={l.y} r={24} a={l.a} face={i === 0 ? (t > roll + 0.3 ? 'shock' : 'happy') : 'none'} t={t} lx={1} /> : null,
        )}
      </Place>
      <Motes t={t} n={30} c="#ffe8b0" o={0.6} r={3.4} />
      <Sun o={0.55} x={1200} y={200} />
    </g>
  );
};

/* ========== 3  Huge corners, fourteen ... Cashews only, in single file. ========== */
const S3: React.FC<T> = ({t}) => {
  const huge = wd(3, 'huge'),
    tall = wd(3, 'tall'),
    floor = wd(3, 'floor'),
    chim = wd(3, 'chimney'),
    fifty = wd(3, 'fifty'),
    cash = wd(3, 'cashews');
  const c = kf(t, [[huge - 0.1, 1], [wd(3, 'centimetres') + 0.2, 14]], back);
  const H = 14 * TS * Math.cos(TV.pitch);
  const v = fly(t, [[L(3) - 0.4, 1080, 700, 1.28], [huge + 0.3, 900, 560, 1.15], [tall, 1120, 470, 1.5], [floor - 0.2, 1120, 560, 1.55], [chim - 0.3, 1120, 600, 1.6], [chim + 0.4, 860, 560, 1.18], [cash, 1040, 560, 1.45], [LE(3) + 0.6, 1060, 570, 1.5]]);
  const ghost = 1 - 0.7 * pr(t, floor - 0.2, floor + 0.3);
  const topY = LEDGE - H - 8;
  const nIn = Math.floor(Math.max(0, t - cash + 0.15) / 0.3);
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={1}>
        <Glow x={1240} y={240} r={300} c="#ffd48a" o={0.45} />
        <Foot x={330} y={1072} w={130} />
        <Kid t={t} id="zoya_think" x={330} y={1075} gh={800} a={sn(t, 3.1) * 1.4} mood={t > cash + 0.6 ? 'laugh' : t > chim ? 'worry' : 'calm'} lx={0.8} ly={t > tall && t < chim ? -0.4 : 0.3} seed={0.5} />
        <Box x={TBX} y={ty(c)} s={TS} c={c} f={1} v={TV} t={t} shadow={0.3} ghost={ghost} cash={Math.min(nIn, 7)} />
        {t > floor - 0.2 && t < chim + 0.3 && (
          <g opacity={pr(t, floor - 0.2, floor + 0.2) * (1 - pr(t, chim - 0.1, chim + 0.3))}>
            <path d={`M${TBX - 18} ${LEDGE + 8}v12H${TBX + 18}v-12`} stroke={MAG} strokeWidth={4} fill="none" strokeLinejoin="round" />
            <Word t={t} a={wd(3, 'two')} b={chim + 0.3} x={TBX - 110} y={LEDGE + 30} s={44} c={MAG}>2 cm</Word>
            <path d={`M${TBX + 44} ${LEDGE - 4}v${-H + 10}`} stroke={MAG} strokeWidth={4} strokeDasharray="8 8" />
            <Word t={t} a={wd(3, 'walls')} b={chim + 0.3} x={TBX + 140} y={LEDGE - H / 2} s={44} c={MAG}>14 cm</Word>
          </g>
        )}
        {/* smoke from the top: it really is a chimney */}
        {t > chim &&
          [...Array(5)].map((_, i) => {
            const q = ((t - chim) * 0.55 + i * 0.2) % 1;
            return <circle key={i} cx={TBX + sn(t, 2, i * 0.3) * 12 + q * 80} cy={topY - q * 240} r={10 + q * 40} fill="#fff5e6" opacity={0.6 * Math.sin(q * Math.PI) * pr(t, chim, chim + 0.5)} />;
          })}
        <Word t={t} a={chim} b={cash - 0.2} x={TBX + 330} y={LEDGE - 300} s={84} c={SAFF} r={4}>CHIMNEY</Word>
        <Count t={t} a={fifty} x={TBX + 330} y={LEDGE - 170} n={56} p={pr(t, fifty, fifty + 0.6, lin)} s={60} />
        {/* the cashews queue along the parapet and hop in one by one */}
        {t > cash - 0.8 &&
          [...Array(7)].map((_, i) => {
            const go = cash - 0.15 + i * 0.3,
              q = pr(t, go, go + 0.4, lin),
              slot = i - Math.min(i, nIn),
              qx = TBX + 80 + slot * 54 + (1 - pr(t, cash - 0.8, cash - 0.2, eo)) * 500,
              x = q > 0 ? mix(TBX + 80, TBX, q) : qx,
              y = q > 0 ? mix(LEDGE - 14, topY - 10, q) - Math.sin(q * Math.PI) * 60 : LEDGE - 14 - Math.abs(sn(t, 0.5, i * 0.25)) * 6;
            return q >= 1 ? null : <Cashew key={i} x={x} y={y} s={34} a={q * 300 - 20} />;
          })}
      </Place>
      <Motes t={t} n={30} c="#ffe8b0" o={0.6} r={3.4} />
      <Sun o={0.55} x={1200} y={200} />
    </g>
  );
};

/* ========== 4  Somewhere in between ... And he cuts. ========== */
const S4: React.FC<T> = ({t}) => {
  const exp = wd(4, 'cannot'),
    unc = wd(4, 'uncle'),
    half = wd(4, 'halfway'),
    sev = wd(4, 'seven'),
    eco = wd(4, 'simple'),
    cut = wd(4, 'cuts');
  const v = fly(t, [[L(4) - 0.4, 960, 800, 1.1], [wd(4, 'best'), 850, 830, 1.25], [exp, 960, 760, 1.25], [unc, 980, 640, 1.06], [half, 960, 700, 1.04], [sev, 960, 690, 1.12], [cut - 0.7, 1100, 600, 1.3], [LE(4) + 0.6, 1150, 560, 1.4]]);
  const gone = pr(t, wd(4, 'sheet') - 0.1, wd(4, 'sheet') + 0.3);
  const walk = pr(t, unc - 0.3, wd(4, 'solved'), eio);
  const VX = mix(2150, 1300, walk),
    hop = Math.abs(Math.sin(walk * Math.PI * 4)) * 18 * (1 - walk);
  const cutting = t > cut - 0.75;
  const RX = 360,
    RU = 80; // ruler: 80 px per cm along the gallery floor
  const mk = kf(t, [[half, 0], [half + 0.5, 0], [wd(4, 'everything'), 15], [sev, 7.5]], eio);
  const [hx, hy] = at('vicky_cut', VX - 120, 1040, 820, 745, 282);
  const [lx, ly] = at('vicky_cut', VX - 120, 1040, 820, 648, 470);
  const flake = Math.max(0, t - cut);
  return (
    <g>
      <Paint />
      <Place id="gallery" v={v} d={1}>
        {/* the line-up: cuts of 1 to 14 cm, all to scale with each other */}
        {[...Array(14)].map((_, i) => {
          const c = i + 1,
            x = 150 + i * 125,
            q = pr(t, L(4) - 0.3 + i * 0.07, L(4) + 0.1 + i * 0.07, back);
          return (
            <g key={i} opacity={1 - gone}>
              <Box x={x} y={960 + gone * -40} s={4.2 * q} c={c} f={1} v={{yaw: -0.4, pitch: 0.45}} t={t} shadow={0.25} />
              {i > 2 && i < 11 && <Word t={t} a={wd(4, 'between') + i * 0.05} b={exp} x={x} y={960 - c * 4.2 - 120 - Math.abs(sn(t, 1.2, i * 0.1)) * 10} s={56} c={MAG}>?</Word>}
            </g>
          );
        })}
        {t < exp + 0.4 && <text x={960} y={1060} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={40} fill={NAVY} opacity={0.75 * (1 - gone)}>boxes to scale with each other</text>}
        {[...Array(14)].map((_, i) => (
          <Poof key={i} t={t} a={wd(4, 'sheet') - 0.1 + i * 0.02} x={150 + i * 125} y={930} r={80} n={8} c="#fff3d0" seed={i} />
        ))}
        {/* one sheet only */}
        {gone > 0 && t < half - 0.2 && <Box x={960} y={930} s={14 * popIn(t, wd(4, 'sheet'))} c={0} f={0} v={{yaw: 0.2 + 0.15 * sn(t, 4), pitch: 0.5}} glow={0.7} t={t} />}
        <Cross t={t} a={exp} b={unc} x={1220} y={760} s={70} />
        {/* the ruler from nothing to everything */}
        {t > half - 0.3 && !cutting && (
          <g opacity={pr(t, half - 0.3, half + 0.2)}>
            <Ruler x={RX} y={1000} u={RU} n={15} w={64} marks={[0, 15]} fs={46} />
            <g transform={`translate(${RX + mk * RU} 996)`}>
              <path d="M0 0L-26 -44H26Z" fill={MAG} stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
            </g>
            <Word t={t} a={sev} x={RX + 7.5 * RU} y={890} s={90} c={MAG}>7.5</Word>
          </g>
        )}
        <Foot x={VX} y={1036} w={150} />
        {!cutting ? (
          <Kid t={t} id="vicky_proud" x={VX} y={1040 - hop} gh={820} mood={t > eco ? 'sly' : t > unc ? 'happy' : 'calm'} lx={-0.7} a={sn(t, 0.9) * 1.2} />
        ) : (
          <g>
            <Kid t={t} id="vicky_cut" x={VX - 120} y={1040} gh={820} mood="happy2" lx={0.8} ly={0.4} />
            {/* the sheet held up in his left hand, the scissors in his right */}
            <Box x={lx + 70} y={ly - 10} s={7} c={t > cut ? 7.5 : 0} f={0} snip={t > cut ? [1, pr(t, cut, cut + 0.9, ei), 1, 1] : undefined} show={t > cut} v={{yaw: 0.15, pitch: 1.35}} shadow={0} />
            <Scissors x={hx + 0.57 * 86 * 1.1 * -1 + 0} y={hy + 0.82 * 86 * 1.1} L={240} a={125} open={t > cut ? 0.05 : 0.8 - 0.7 * pr(t, cut - 0.2, cut)} />
          </g>
        )}
        {t > cut &&
          [...Array(10)].map((_, i) => (
            <Spark key={i} x={lx + 60 + (rnd(i) - 0.5) * 160 + sn(t, 1, i * 0.1) * 20} y={ly + flake * (90 + rnd(i * 3) * 120)} r={8 + 6 * rnd(i * 5)} c="#ffd85a" o={cl(1 - flake * 0.6)} />
          ))}
      </Place>
      <Motes t={t} n={34} c="#fff0c0" o={0.6} r={3.4} />
      <Sun o={0.3} x={700} y={300} />
      <Word t={t} a={eco} b={cut - 0.8} x={560} y={260} s={70} c={NAVY} r={-4}>simple economics</Word>
    </g>
  );
};

/* the formula, written once and carried from scene to scene */
const Formula: React.FC<{x: number; y: number; s?: number; p?: number; c?: string}> = ({x, y, s = 80, p = 1, c = NAVY}) => (
  <g>
    <clipPath id={`fm${Math.round(x)}${Math.round(y)}`}>
      <rect x={x - s * 4.6} y={y - s * 1.2} width={s * 9.2 * p} height={s * 1.8} />
    </clipPath>
    <g clipPath={`url(#fm${Math.round(x)}${Math.round(y)})`}>
      <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke="#fffaf0" strokeWidth={s * 0.16} paintOrder="stroke" strokeLinejoin="round">
        V = <tspan fontStyle="italic">x</tspan>(30 − 2<tspan fontStyle="italic">x</tspan>)²
      </text>
    </g>
  </g>
);

/* ========== 5  Zoya picks up a pencil instead ... the square of thirty minus two x. ========== */
const S5: React.FC<T> = ({t}) => {
  const pen = wd(5, 'pencil'),
    inst = wd(5, 'instead'),
    call = wd(5, 'call'),
    xx = wd(5, 'x'),
    wall = wd(5, 'wall'),
    each = wd(5, 'each'),
    ends = wd(5, 'both'),
    thirty = wd(5, 'thirty'),
    volu = wd(5, 'volume');
  const desk = t < call - 0.1;
  const v = desk
    ? fly(t, [[L(5) - 0.4, 900, 700, 1.3], [pen, 860, 680, 1.4], [call, 880, 690, 1.45]])
    : fly(t, [[call - 0.1, 960, 560, 1.12], [wall, 980, 560, 1.06], [each - 0.2, 960, 600, 1.08], [each + 0.6, 960, 760, 1.32], [thirty + 1.2, 960, 760, 1.3], [volu, 960, 420, 1.15], [LE(5) + 0.6, 960, 400, 1.2]]);
  const ZX = 640,
    ZY = 1335,
    ZG = 900;
  const [px, py] = at('zoya_write', ZX, ZY, ZG, 528, 590);
  const U = 20,
    CX = 960,
    CY = 600,
    X0 = CX - 15 * U,
    Y0 = CY - 15 * U,
    cut = 5 * U;
  const fp = pr(t, volu, wd(5, 'x', 6) + 0.3, lin);
  // where the pencil tip is busy
  const tip: [number, number] =
    t < xx + 0.4 ? [X0 + cut / 2, Y0 - 30] : t < each ? [X0 + 15 * U, Y0 + cut / 2] : t < thirty ? [mix(X0, X0 + 30 * U, pr(t, each, ends + 0.4)), Y0 + 30 * U + 70] : t < volu ? [CX, Y0 + 30 * U + 140] : [CX - 330 + 660 * fp, 190];
  const tx = kf(t, [[call, X0], [xx, tip[0]], [LE(5), tip[0]]]),
    pt: [number, number] = [tip[0] + sn(t, 0.25) * 6, tip[1] + sn(t, 0.19) * 5];
  return (
    <g>
      <Paint />
      {desk ? (
        <Place id="table" v={v} d={1}>
          <clipPath id="tb5">
            <path d={TABLE_EDGE} />
          </clipPath>
          <g clipPath="url(#tb5)">
            <Kid t={t} id="zoya_write" x={ZX} y={ZY} gh={ZG} mood={t > pen ? 'happy' : 'calm'} lx={0.4} ly={0.8} />
          </g>
          <path d="M760 905L1060 885L1110 940L800 965Z" fill="url(#pCard)" stroke="#c8a060" strokeWidth={3} />
          <Pencil x={px + 10} y={py + 12} L={170 * popIn(t, pen - 0.1)} a={-128} />
          {t > pen - 0.1 && t < pen + 0.6 && <Spark x={px} y={py - 20} r={30 * Math.sin(pr(t, pen - 0.1, pen + 0.6) * Math.PI)} c="#fff6c0" />}
          <Scissors x={1180 + pr(t, inst, inst + 0.5, eo) * 260} y={930} L={170} a={-6 + pr(t, inst, inst + 0.5) * 30} open={0.1} />
          <Box x={1350} y={900} s={4} c={3} f={1} v={{yaw: -0.4, pitch: 0.6}} n={60} lr={1.5} heap={1} t={t} />
        </Place>
      ) : (
        <g>
          <Place id="paper" v={v} d={0.5} />
          <Layer v={v}>
            {/* the sheet, from above */}
            <rect x={X0 + 8} y={Y0 + 12} width={30 * U} height={30 * U} fill="#7a4a10" opacity={0.18} />
            <rect x={X0} y={Y0} width={30 * U} height={30 * U} fill="#ffd24a" stroke="#8a5208" strokeWidth={5} />
            {/* the walls: the strips between the corners */}
            {t > wall - 0.2 &&
              [
                [X0 + cut, Y0, 20 * U, cut],
                [X0 + cut, Y0 + 25 * U, 20 * U, cut],
                [X0, Y0 + cut, cut, 20 * U],
                [X0 + 25 * U, Y0 + cut, cut, 20 * U],
              ].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={SAFF} opacity={0.55 * pr(t, wall - 0.2, wall + 0.3)} />)}
            <rect x={X0 + cut} y={Y0 + cut} width={20 * U} height={20 * U} fill="#fff1b0" opacity={0.7 * pr(t, each, each + 0.4)} />
            {[0, 1, 2, 3].map((i) => {
              const x = i % 2 ? X0 + 25 * U : X0,
                y = i < 2 ? Y0 : Y0 + 25 * U;
              return <rect key={i} x={x} y={y} width={cut} height={cut} fill="#fffaf0" stroke={MAG} strokeWidth={5} strokeDasharray="16 10" opacity={pr(t, call - 0.1, call + 0.3)} />;
            })}
            {t > xx - 0.2 && (
              <g fontFamily={fontFamily} fontWeight={800} fontSize={64} fill={MAG} fontStyle="italic" textAnchor="middle" opacity={pr(t, xx - 0.2, xx + 0.2) * cl(1 - pr(t, each - 0.4, each) + pr(t, volu - 0.4, volu))}>
                <text x={X0 + cut / 2} y={Y0 - 22}>x</text>
                <text x={X0 - 40} y={Y0 + cut / 2 + 22}>x</text>
              </g>
            )}
            {t > wall &&
              [
                [CX, Y0 + cut / 2 + 22],
                [CX, Y0 + 27.5 * U + 22],
                [X0 + cut / 2, CY + 22],
                [X0 + 27.5 * U, CY + 22],
              ].map(([x, y], i) => (
                <text key={i} x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontStyle="italic" fontSize={56} fill="#7a3a06" opacity={pr(t, wall + i * 0.12, wall + 0.3 + i * 0.12) * (i === 0 ? cl(1 - pr(t, each - 0.4, each) + pr(t, volu - 0.4, volu)) : 1)}>
                  x
                </text>
              ))}
            {/* along the bottom edge: 30, then x lost at both ends */}
            {t > each - 0.3 && (
              <g opacity={pr(t, each - 0.3, each + 0.1)}>
                <path d={`M${X0} ${Y0 + 30 * U + 40}h${30 * U}M${X0} ${Y0 + 30 * U + 25}v30M${X0 + 30 * U} ${Y0 + 30 * U + 25}v30`} stroke={NAVY} strokeWidth={5} />
                <text x={CX} y={Y0 + 30 * U + 32} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={NAVY} stroke="#fffaf0" strokeWidth={10} paintOrder="stroke">30</text>
                {[X0, X0 + 25 * U].map((x, i) => (
                  <rect key={i} x={x} y={Y0 + 25 * U} width={cut} height={cut} fill={MAG} opacity={0.5 * pr(t, wd(5, 'x', 3) + i * 0.4, wd(5, 'x', 3) + 0.3 + i * 0.4)} />
                ))}
              </g>
            )}
            {t > thirty - 0.2 && (
              <g opacity={pr(t, thirty - 0.2, thirty + 0.2)}>
                <path d={`M${X0 + cut} ${Y0 + 30 * U + 110}h${20 * U}M${X0 + cut} ${Y0 + 30 * U + 95}v30M${X0 + 25 * U} ${Y0 + 30 * U + 95}v30`} stroke={MAG} strokeWidth={6} />
                <text x={CX} y={Y0 + 30 * U + 180} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill={MAG}>
                  30 − 2<tspan fontStyle="italic">x</tspan>
                </text>
              </g>
            )}
            {/* a little box folds up beside the plan: every wall is x high */}
            {t > wall - 0.4 && (
              <g>
                <Box x={1520} y={760} s={7} c={5} f={pr(t, wall - 0.2, wall + 0.6, back)} v={{yaw: -0.5 + 0.3 * sn(t, 6), pitch: 0.45}} t={t} o={popIn(t, wall - 0.4)} />
                <Word t={t} a={wd(5, 'x', 2)} b={each + 0.4} x={1660} y={680} s={60} c={MAG} italic>x</Word>
              </g>
            )}
            {t > volu - 0.1 && <Formula x={CX} y={190} s={84} p={fp} />}
            <g transform={`translate(${pt[0]} ${pt[1]})`}>
              <Pencil x={0} y={0} L={300} a={kf(t, [[each - 0.3, -42], [each, 40], [thirty - 0.2, 40], [thirty + 0.15, -42]], eio)} />
            </g>
          </Layer>
        </g>
      )}
      <Motes t={t} n={22} c="#ffe8b0" o={0.45} r={3} />
      <Sun o={0.25} x={300} y={60} />
    </g>
  );
};

/* ========== 6  Now the box is a function ... A hill, with the best box on top. ========== */
const G6: G = {ox: 330, oy: 900, sx: 85, sy: 300};
const S6: React.FC<T> = ({t}) => {
  const fn = wd(6, 'function'),
    nothing = wd(6, 'nothing'),
    zero = wd(6, 'zero'),
    fif = wd(6, 'fifteen'),
    left = wd(6, 'nothing', 2),
    again = wd(6, 'zero', 2),
    btw = wd(6, 'between'),
    hill = wd(6, 'hill'),
    best = wd(6, 'best');
  const v = fly(t, [[L(6) - 0.4, 960, 540, 1.04], [fn, 960, 560, 1.0], [nothing, 640, 700, 1.4], [fif - 0.3, 660, 700, 1.4], [fif + 0.4, 1240, 700, 1.38], [again + 0.2, 1000, 640, 1.15], [btw + 0.5, 960, 560, 1.0], [hill, 900, 520, 1.04], [best, 760, 420, 1.35], [LE(6) + 0.6, 760, 400, 1.4]]);
  const run = pr(t, btw + 0.2, wd(6, 'falls') + 0.3, (q) => q);
  const dx = t < fif ? 0 : t < btw + 0.2 ? 15 : 15 * run;
  const [dX, dY] = gp(G6, dx);
  const tracing = t > btw + 0.2;
  const grass = pr(t, hill - 0.1, hill + 0.6);
  const bump = (a: number) => (t > a ? Math.sin(pr(t, a, a + 0.5) * Math.PI) * 0.25 : 0);
  const hx = run * 15;
  return (
    <g>
      <Paint />
      <Place id="paper" v={v} d={0.45} />
      <Layer v={v}>
        <defs>
          <linearGradient id="grass6" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffd34a" />
            <stop offset=".5" stopColor="#f0a830" />
            <stop offset="1" stopColor="#e8902a" stopOpacity=".55" />
          </linearGradient>
        </defs>
        <g opacity={1 - pr(t, best - 0.6, best - 0.1)}>
          <Formula x={1380} y={150} s={64} />
        </g>
        {/* a function: put a cut in, a volume comes out */}
        {t > fn && t < nothing - 0.3 &&
          [1, 5, 14].map((c, i) => {
            const a = fn + 0.25 + i * 0.35,
              x = 760 + i * 290,
              o = 1 - pr(t, nothing - 0.9, nothing - 0.3);
            return (
              <g key={c} opacity={o}>
                <Box x={x} y={560} s={6.5 * popIn(t, a)} c={c} f={1} v={{yaw: -0.45 + 0.08 * sn(t, 3, i * 0.3), pitch: 0.45}} t={t} />
                <Word t={t} a={a} x={x} y={380} s={52} c={MAG} italic>{'x = ' + c}</Word>
                <Count t={t} a={a + 0.3} x={x} y={700} n={V(c)} p={pr(t, a + 0.3, a + 0.9, lin)} s={46} />
              </g>
            );
          })}
        {/* both zeros pinned: something must happen in between */}
        {t > again && t < btw + 0.6 && (
          <g opacity={0.5 * pr(t, again, again + 0.4) * (1 - pr(t, btw + 0.1, btw + 0.6))}>
            <path d={curve(G6, 0, 15)} stroke={MAG} strokeWidth={7} fill="none" strokeDasharray="4 22" strokeLinecap="round" />
          </g>
        )}
        <Word t={t} a={again + 0.3} b={btw + 0.3} x={gp(G6, 6)[0]} y={gp(G6, 6)[1] + 120} s={150} c={MAG}>?</Word>
        <Axes g={G6} xmax={16.6} ymax={2350} p={pr(t, L(6) + 0.3, fn + 0.8, eo)} ticks={t > fif ? [0, 5, 10, 15] : [0]} />
        {grass > 0 && (
          <g opacity={grass}>
            <path d={curve(G6, 0, 15) + `L${gp(G6, 15, 0)[0]} ${G6.oy}L${G6.ox} ${G6.oy}Z`} fill="url(#grass6)" />
            {[...Array(60)].map((_, i) => {
              const x = (i + 0.5) * 0.25,
                [X, Y] = gp(G6, x),
                h = 16 + rnd(i) * 22;
              return <path key={i} d={`M${X} ${Y + 4}q${4 + sn(t, 2, i * 0.07) * 4} ${-h / 2} ${2 + sn(t, 2, i * 0.07) * 8} ${-h}`} stroke="#c87a12" strokeWidth={4} fill="none" strokeLinecap="round" />;
            })}
          </g>
        )}
        {tracing && <path d={curve(G6, 0, Math.max(0.01, hx))} stroke={MAG} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        {/* the dot that walks along the cut, with the box that cut makes riding above it */}
        {t > nothing - 0.2 && (
          <g>
            <circle cx={dX} cy={tracing ? dY : G6.oy} r={18 * popIn(t, nothing - 0.2)} fill={MAG} stroke="#fff" strokeWidth={6} />
            {t < fif - 0.05 && <Box x={dX + 230} y={G6.oy - 280} s={10} c={0} f={0} v={{yaw: -0.3 + 0.1 * sn(t, 3), pitch: 0.55}} t={t} glow={0.4} o={popIn(t, nothing - 0.2)} />}
            {t > fif - 0.05 && t < btw + 0.2 && <Box x={dX - 150} y={G6.oy - 200} s={10} c={15} f={0} shadow={0} snip={[0, 1, 2, 3].map((i) => pr(t, left + i * 0.08, left + 0.6 + i * 0.08, eo)) as Corners} v={{yaw: -0.3, pitch: 0.55}} t={t} />}
            {/* what is left after cutting fifteen from every corner: nothing */}
            <Poof t={t} a={left + 0.5} x={dX - 150} y={G6.oy - 200} r={140} c="#fff1c0" />
            {tracing && hx > 0.2 && hx < 14.9 && <Box x={dX} y={dY - 60 - hx * 4} s={4.6} c={hx} f={1} v={{yaw: -0.45, pitch: 0.45}} t={t} />}
          </g>
        )}
        {/* both ends stay pinned at zero until the curve joins them */}
        {t > fif && t < btw + 0.6 && <circle cx={G6.ox} cy={G6.oy} r={18} fill={MAG} stroke="#fff" strokeWidth={6} />}
        {t > again && t < btw + 0.6 && !tracing && <circle cx={gp(G6, 15, 0)[0]} cy={G6.oy} r={18} fill={MAG} stroke="#fff" strokeWidth={6} />}
        <Word t={t} a={zero} b={btw + 0.6} x={G6.ox + 70} y={G6.oy - 90} s={100 * (1 + bump(zero))} c={MAG}>0</Word>
        <Word t={t} a={again} b={btw + 0.6} x={gp(G6, 15, 0)[0] - 60} y={G6.oy - 90} s={100 * (1 + bump(again))} c={MAG}>0</Word>
        {t > best - 0.3 && (
          <g>
            <Box x={gp(G6, 5)[0]} y={gp(G6, 5)[1] - 40} s={5.4 * popIn(t, best - 0.3)} c={5} f={1} v={{yaw: -0.45, pitch: 0.45}} t={t} glow={0.8} n={30} lr={1.5} />
            <Sparks t={t} n={8} x={gp(G6, 5)[0] - 120} y={gp(G6, 5)[1] - 200} w={240} h={140} c="#fff3b0" r={16} />
          </g>
        )}
      </Layer>
      <Motes t={t} n={18} c="#ffe8b0" o={0.4} r={3} />
    </g>
  );
};

/* ========== 7  How do you find the top without climbing? ... the derivative is zero. ========== */
const hillY = (X: number) => {
  const x = X / 1000;
  return -6.002 * x ** 4 - 142.959 * x ** 3 + 629.389 * x * x - 492.791 * x + 671.284;
};
const hillM = (X: number) => {
  const x = X / 1000;
  return (-24.008 * x ** 3 - 428.877 * x * x + 1258.778 * x - 492.791) / 1000;
};
const TOP = 468;
const S7: React.FC<T> = ({t}) => {
  const up = wd(7, 'way'),
    inc = wd(7, 'increasing'),
    down = wd(7, 'way', 2),
    dec = wd(7, 'decreasing'),
    very = wd(7, 'very'),
    step = wd(7, 'step'),
    flat = wd(7, 'flat'),
    slope = wd(7, 'slope'),
    zero = wd(7, 'zero');
  const close = t > very - 0.3;
  const X = close
    ? TOP + kf(t, [[step - 0.25, -14], [step + 0.2, 14]], eio)
    : kf(t, [[up - 0.3, 130], [inc + 0.2, 380], [down - 0.5, 380], [TOP > 0 ? down : 0, TOP + 10], [dec + 0.3, 960]], eio);
  const R = 56,
    Y = hillY(X) - R + 22,
    hop = close ? Math.sin(pr(t, step - 0.25, step + 0.2) * Math.PI) * 26 : 0;
  const m = hillM(X);
  const v = close
    ? fly(t, [[very - 0.3, TOP, 470, 1.55], [slope, TOP + 40, 450, 1.5], [LE(7) + 0.6, TOP + 30, 440, 1.58]])
    : fly(t, [[L(7) - 0.4, 600, 560, 1.3], [up, 420, 600, 1.4], [inc, 520, 580, 1.35], [down - 0.3, 560, 560, 1.3], [dec, 900, 680, 1.3], [very - 0.3, 960, 700, 1.3]]);
  const n = (Math.atan(m) * 180) / Math.PI;
  const ax = X + Math.sin((n * Math.PI) / 180) * (R + 46),
    ay = Y - hop - Math.cos((n * Math.PI) / 180) * (R + 46);
  const look = t < up ? 'worry' : close ? (t > zero ? 'laugh' : 'happy') : 'happy';
  const shownArrow = t > up - 0.1;
  return (
    <g>
      <Paint />
      <Place id="hill" v={v} d={1}>
        {[...Array(4)].map((_, i) => (
          <Lantern key={i} t={t} x={1350 + i * 160 + sn(t, 9, i * 0.3) * 30} y={420 - i * 50 - ((t * 8 + i * 40) % 140)} s={0.28 + i * 0.03} seed={i} />
        ))}
        <ellipse cx={X + 6} cy={hillY(X) + 24} rx={R * 0.9} ry={9} fill="#7a4a10" opacity={0.3} />
        <Laddoo x={X} y={Y - hop} r={R} a={(X / R) * 57.3} face={look as any} t={t} lx={t < up ? 0.6 : 1} />
        {shownArrow && <Tangent x={ax} y={ay} m={m} l={210} c={close ? MAG : t < down - 0.3 ? '#2c4fb8' : MAG} o={pr(t, up - 0.1, up + 0.3)} />}
        {close && t > flat - 0.2 && <Glow x={ax} y={ay} r={160} c="#fff4c0" o={0.6 * pr(t, flat - 0.2, flat + 0.3)} />}
        {close &&
          t > slope - 0.2 &&
          [180, 780].map((gx, i) => {
            const gm = hillM(gx),
              gn = Math.atan(gm);
            return (
              <g key={gx} opacity={0.75 * pr(t, slope - 0.2 + i * 0.3, slope + 0.2 + i * 0.3)}>
                <Laddoo x={gx} y={hillY(gx) - 34} r={36} a={gx} />
                <Tangent x={gx + Math.sin(gn) * 80} y={hillY(gx) - 34 - Math.cos(gn) * 80} m={gm} l={170} c={i ? MAG : '#2c4fb8'} />
              </g>
            );
          })}
      </Place>
      <Motes t={t} n={30} c="#fff0c8" o={0.55} r={3.4} />
      <Sun o={0.25} x={1400} y={200} />
      {!close && (
        <g>
          <Word t={t} a={inc} b={down - 0.2} x={1300} y={200} s={84} c="#2c4fb8" r={-6}>increasing</Word>
          <Word t={t} a={inc + 0.3} b={down - 0.2} x={1300} y={300} s={60} c="#2c4fb8" italic>{"V′ > 0"}</Word>

          <Word t={t} a={L(7) + 0.3} b={up - 0.2} x={1200} y={300} s={120} c={MAG}>?</Word>
        </g>
      )}
      <Word t={t} a={dec} b={very + 0.1} x={1440} y={200} s={84} c={MAG} r={6}>decreasing</Word>
      <Word t={t} a={dec + 0.3} b={very + 0.1} x={1440} y={300} s={60} c={MAG} italic>{"V′ < 0"}</Word>
      {close && (
        <g>
          <Word t={t} a={flat} b={slope - 0.1} x={960} y={190} s={96} c={MAG}>flat</Word>
          <Word t={t} a={slope} b={zero - 0.2} x={960} y={190} s={76} c={NAVY}>slope = derivative</Word>
          <Word t={t} a={zero} x={960} y={200} s={120} c={MAG} italic>{"V′ = 0"}</Word>
        </g>
      )}
    </g>
  );
};

/* ========== 8  Zoya differentiates ... Uncle Vicky, meanwhile, is choosing a ribbon. ========== */
const S8: React.FC<T> = ({t}) => {
  const sets = wd(8, 'sets'),
    zero = wd(8, 'zero'),
    fall = wd(8, 'fall'),
    five = wd(8, 'five'),
    fif = wd(8, 'fifteen'),
    crit = wd(8, 'critical'),
    unc = wd(8, 'uncle'),
    rib = wd(8, 'ribbon');
  const v = fly(t, [[L(8) - 0.4, 1050, 625, 1.2], [zero, 1120, 635, 1.16], [fall, 1180, 640, 1.1], [crit, 1200, 620, 1.08], [unc, 1240, 600, 1.12], [LE(8) + 0.6, 1260, 600, 1.15]]);
  const wp = pr(t, L(8), zero + 0.2, lin);
  const ZX = 470 + 140 * wp,
    ZY = 1760,
    ZG = 1700;
  const [px, py] = at('zoya_write', ZX, ZY, ZG, 528, 590);
  const EX = 1425,
    EY = 900;
  const pop = (a: number, x0: number, x1: number, y1: number) => {
    const q = pr(t, a - 0.1, a + 0.55, lin);
    return [mix(x0, x1, q), mix(EY - 40, y1, q) - Math.sin(q * Math.PI) * 240, q] as const;
  };
  const [ax, ay, aq] = pop(five, EX - 230, 1020, 610),
    [bx, by, bq] = pop(fif, EX + 200, 1480, 610);
  const ringO = pr(t, crit - 0.2, crit + 0.3);
  return (
    <g>
      <Paint />
      <Place id="table" v={v} d={1}>
        <path d="M760 1000L1180 780L1900 800L1700 1080Z" fill="url(#pCard)" stroke="#c8a060" strokeWidth={4} />
        <clipPath id="eq8">
          <rect x={EX - 420} y={EY - 90} width={840 * Math.max(0.55, wp)} height={140} />
        </clipPath>
        <g clipPath="url(#eq8)">
          <text x={EX} y={EY} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={NAVY} transform={`rotate(-4 ${EX} ${EY})`}>
            (30 − 2<tspan fontStyle="italic">x</tspan>)(30 − 6<tspan fontStyle="italic">x</tspan>) = 0
          </text>
        </g>
        <Word t={t} a={sets} b={fall} x={EX + 340} y={EY - 110} s={54} c={MAG} r={-4}>{"V′ = 0"}</Word>
        {t > five - 0.1 && (
          <g>
            <Poof t={t} a={five - 0.05} x={EX - 230} y={EY - 40} r={90} c="#fff3c8" />
            {ringO > 0 && <circle cx={ax} cy={ay - 6} r={110 + 6 * sn(t, 0.6)} fill="#fff6c8" opacity={0.85 * ringO} stroke={MAG} strokeWidth={8} />}
            <Word t={t} a={five - 0.1} x={ax} y={ay} s={84} c={MAG} r={(1 - aq) * 300}>5</Word>
          </g>
        )}
        {t > fif - 0.1 && (
          <g>
            <Poof t={t} a={fif - 0.05} x={EX + 200} y={EY - 40} r={90} c="#fff3c8" />
            {ringO > 0 && <circle cx={bx} cy={by - 6} r={110 + 6 * sn(t, 0.6, 0.5)} fill="#fff6c8" opacity={0.85 * ringO} stroke={MAG} strokeWidth={8} />}
            <Word t={t} a={fif - 0.1} x={bx} y={by} s={84} c={MAG} r={(1 - bq) * -300}>15</Word>
          </g>
        )}
        <Word t={t} a={crit} x={1250} y={460} s={70} c={NAVY}>critical points</Word>
        <Kid t={t} id="zoya_write" x={ZX} y={ZY} gh={ZG} mood={t > five ? 'happy2' : 'calm'} lx={0.8} ly={0.6} />
        <Pencil x={px + 20} y={py + 20} L={300} a={-128} />
      </Place>
      <Motes t={t} n={22} c="#ffe8b0" o={0.45} r={3} />
      <Sun o={0.3} x={1400} y={60} />
      {/* meanwhile, in the gallery */}
      {t > unc - 0.3 && (
        <g transform={`translate(1630 260) scale(${popIn(t, unc - 0.3, 0.45)})`}>
          <clipPath id="in8">
            <circle r={200} />
          </clipPath>
          <circle r={214} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
          <g clipPath="url(#in8)">
            <InsetGallery t={t} lx={sn(t, 1.6) > 0 ? 0.9 : -0.6} />
          </g>
        </g>
      )}
    </g>
  );
};
const InsetGallery: React.FC<{t: number; lx: number}> = ({t, lx}) => {
  const v: View = {cx: 1180, cy: 560, z: 1};
  const [hx, hy] = at('vicky_cut', 1100, 1060, 900, 745, 282),
    [lhx, lhy] = at('vicky_cut', 1100, 1060, 900, 650, 470);
  return (
    <g transform="scale(0.42) translate(-1180 -600)">
      <Place id="gallery" v={v} d={1}>
        <Kid t={t} id="vicky_cut" x={1100} y={1060} gh={900} mood="worry" lx={lx} ly={0.3} />
        <Ribbon x={hx} y={hy + 40} s={1.3} t={t} />
        <Ribbon x={lhx + 40} y={lhy - 10} s={1.3} c="url(#pBlue)" t={t + 1} />
      </Place>
    </g>
  );
};

/* ========== 9  But fifteen? ... Flat can mean top, or bottom. ========== */
const valY = (x: number) => 905 - 0.0009 * (x - 960) ** 2;
const S9: React.FC<T> = ({t}) => {
  const fif = wd(9, 'fifteen', 2),
    left = wd(9, 'left'),
    box = wd(9, 'box'),
    ground = wd(9, 'ground'),
    flat = wd(9, 'flat'),
    split = wd(9, 'flat', 2) - 0.25,
    top = wd(9, 'top'),
    bot = wd(9, 'bottom', 2);
  const v = fly(t, [[L(9) - 0.4, 960, 480, 1.25], [left, 960, 470, 1.28], [box + 0.3, 960, 520, 1.15], [ground - 0.3, 760, 680, 1.2], [flat, 900, 760, 1.35], [split - 0.1, 780, 730, 1.3], [split + 0.5, 649, 700, 1.3]]);
  const tau = Math.max(0, t - (ground - 0.6));
  const lx = 960 + (360 - 960) * Math.exp(-0.95 * tau) * Math.cos(3.1 * tau),
    ly = valY(lx) - 44;
  const m = -0.0018 * (lx - 960);
  const g = Math.atan(m);
  const sp = pr(t, split, split + 0.5, eio);
  const vh: View = {cx: 837, cy: 520, z: 1.3};
  return (
    <g>
      <Paint />
      <Place id="valley" v={v} d={1}>
        {/* the sheet cut by fifteen: the four corners are the whole sheet */}
        {t < left + 0.95 && <Box x={960} y={430} s={12} c={15} f={0} snip={[0, 1, 2, 3].map((i) => pr(t, left - 0.3 + i * 0.1, left + 0.5 + i * 0.1, eo)) as Corners} v={{yaw: 0.2, pitch: 1.2}} t={t} shadow={0} o={popIn(t, L(9) - 0.2)} />}
        <Poof t={t} a={left + 0.3} x={960} y={430} r={180} c="#fff3d0" />
        {/* fifteen off both ends of a thirty side leaves nothing */}
        <Word t={t} a={fif} b={box + 0.2} x={960} y={690} s={84} c={MAG}>15 + 15 = 30</Word>
        <Word t={t} a={left} b={box + 0.2} x={960} y={800} s={60} c={NAVY}>no card left</Word>
        {t > box - 0.3 && t < ground && (
          <g opacity={pr(t, box - 0.3, box + 0.1) * (1 - pr(t, ground - 0.4, ground))}>
            <g opacity={0.35 + 0.1 * sn(t, 0.8)}>
              <Box x={960} y={470 + sn(t, 2) * 10} s={9} c={7} f={1} v={{yaw: -0.4, pitch: 0.5}} t={t} shadow={0} border={false} />
            </g>
            <Count t={t} a={box} x={1240} y={330} n={0} p={1} s={70} />
          </g>
        )}
        {t > ground - 0.6 && (
          <g>
            <ellipse cx={lx + 4} cy={valY(lx) + 6} rx={40} ry={9} fill="#7a4a10" opacity={0.3} />
            <Laddoo x={lx} y={ly} r={44} a={(lx / 44) * 57.3} face={tau > 3.2 ? 'happy' : 'shock'} t={t} lx={-Math.sign(lx - 960)} />
            {t > flat - 0.4 && <Tangent x={lx + Math.sin(g) * 90} y={ly - Math.cos(g) * 90} m={m} l={200} c={MAG} o={pr(t, flat - 0.4, flat)} />}
          </g>
        )}
      </Place>
      {sp > 0 && (
        <g>
          <clipPath id="sp9a">
            <rect x={-10} y={0} width={970 * sp} height={1080} />
          </clipPath>
          <g clipPath="url(#sp9a)">
            <Place id="hill" v={vh} d={1}>
              <Laddoo x={TOP} y={hillY(TOP) + 14} r={44} face="happy" t={t} />
              <Tangent x={TOP} y={hillY(TOP) - 76} m={0} l={200} c={MAG} />
            </Place>
          </g>
          <rect x={970 * sp - 8} y={0} width={12} height={1080} fill="url(#pGoldBar)" />
          <Word t={t} a={top} x={480} y={200} s={110} c={NAVY}>top</Word>
          <Word t={t} a={bot} x={1380} y={200} s={110} c={NAVY}>bottom</Word>
        </g>
      )}
      <Motes t={t} n={30} c="#fff0c8" o={0.5} r={3.4} />
      <Sun o={0.2} x={960} y={100} />
    </g>
  );
};

/* ========== 10  So she asks the second derivative ... like the bottom of a bowl. ========== */
const G10: G = {ox: 230, oy: 860, sx: 85, sy: 280};
const Plot: React.FC<{g: G; t: number; x1?: number; w?: number}> = ({g, x1 = 17, w = 10}) => (
  <g>
    <path d={curve(g, 0, 15)} stroke={MAG} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {x1 > 15 && <path d={curve(g, 15, x1)} stroke={MAG} strokeWidth={w * 0.7} fill="none" strokeDasharray={`${w * 1.6} ${w * 1.4}`} opacity={0.7} />}
  </g>
);
const S10: React.FC<T> = ({t}) => {
  const sec = wd(10, 'second'),
    bends = wd(10, 'bends'),
    five = wd(10, 'five'),
    neg = wd(10, 'negative'),
    lad = wd(10, 'laddoo'),
    max = wd(10, 'maximum'),
    fif = wd(10, 'fifteen'),
    pos = wd(10, 'positive'),
    min = wd(10, 'minimum'),
    bowl = wd(10, 'bowl');
  const [X5, Y5] = gp(G10, 5),
    [X15, Y15] = gp(G10, 15);
  const v = fly(t, [[L(10) - 0.4, 960, 560, 1.02], [bends, 900, 560, 1.0], [five - 0.3, 900, 560, 1.0], [five + 0.5, X5, Y5 + 140, 1.6], [max + 0.3, X5, Y5 + 140, 1.62], [fif + 0.4, X15 - 40, Y15 - 160, 1.6], [LE(10) + 0.6, X15 - 40, Y15 - 170, 1.66]]);
  const gx = mix(1, 9.5, pr(t, sec + 0.6, bends + 0.6, eio));
  const [tX, tY] = gp(G10, gx);
  const m = -(dV(gx) * G10.sy) / 1000 / G10.sx;
  const R = 1000 * G10.sx * G10.sx / (120 * G10.sy); // radius of the bend at 5 and at 15, in px
  const drop = pr(t, wd(10, 'like') - 0.2, lad, back);
  const bw = 2 * R;
  const bl = pr(t, wd(10, 'like', 2) - 0.2, bowl, back);
  return (
    <g>
      <Paint />
      <Place id="paper" v={v} d={0.4} />
      <Layer v={v}>
        <Axes g={G10} xmax={17.6} ymax={2300} ticks={[0, 5, 10, 15]} />
        {/* the laddoo that fits the top */}
        {t > wd(10, 'like') - 0.3 && <Laddoo x={X5} y={mix(Y5 - 700, Y5 + R, drop)} r={R} o={0.9} />}
        {/* the bowl that fits the bottom */}
        {t > wd(10, 'like', 2) - 0.3 && <Bowl x={X15} y={mix(Y15 + 400, Y15 - 0.52 * bw, bl)} w={bw} />}
        <Plot g={G10} t={t} />
        {t > sec + 0.4 && t < five + 0.4 && <Tangent x={tX} y={tY} m={m} l={240} c={NAVY} o={pr(t, sec + 0.4, sec + 0.8) * (1 - pr(t, five, five + 0.4))} />}
        {t > five - 0.2 && <circle cx={X5} cy={Y5} r={16} fill={MAG} stroke="#fff" strokeWidth={5} />}
        {t > fif - 0.2 && <circle cx={X15} cy={Y15} r={16} fill={MAG} stroke="#fff" strokeWidth={5} />}
        <Stamp t={t} a={neg} b={max} x={X5 + 280} y={Y5 + 60} c={NAVY} sign="−" />
        <Stamp t={t} a={pos} x={X15 + 340} y={Y15 - 70} c="#2c4fb8" sign="+" />
      </Layer>
      <Word t={t} a={sec} b={five + 0.3} x={960} y={150} s={84} c={NAVY} italic>{"V′′"}</Word>
      <Word t={t} a={neg} b={fif} x={960} y={110} s={64} c={NAVY} italic>{"V′′ < 0"}</Word>
      <Word t={t} a={max} b={fif} x={960} y={215} s={92} c={MAG}>MAXIMUM</Word>
      <Word t={t} a={pos} x={960} y={110} s={64} c="#2c4fb8" italic>{"V′′ > 0"}</Word>
      <Word t={t} a={min} x={960} y={215} s={92} c={MAG}>MINIMUM</Word>
      <Motes t={t} n={16} c="#ffe8b0" o={0.35} r={3} />
    </g>
  );
};
const Stamp: React.FC<{t: number; a: number; b?: number; x: number; y: number; c: string; sign: string}> = ({t, a, b = 1e9, x, y, c, sign}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.3, back),
    s = mix(2.2, 1, pr(t, a, a + 0.25, ei));
  return (
    <g transform={`translate(${x} ${y}) scale(${s * p}) rotate(-12)`}>
      <circle r={62} fill="#fffaf0" stroke={c} strokeWidth={9} />
      <circle r={50} fill="none" stroke={c} strokeWidth={3} />
      <text y={34} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={100} fill={c}>
        {sign}
      </text>
    </g>
  );
};

/* ========== 11  So, five ... Halfway was not the top. ========== */
const ZB = {x: 640, y: 985},
  VB = {x: 1290, y: 985},
  KS = 13,
  KV = {yaw: -0.4, pitch: 0.45};
const S11: React.FC<T> = ({t}) => {
  const five = wd(11, 'five'),
    tw = wd(11, 'twenty'),
    tw2 = wd(11, 'twenty', 2),
    hi = wd(11, 'high'),
    two = wd(11, 'two'),
    unc = wd(11, 'uncle'),
    six = wd(11, 'sixteen'),
    half = wd(11, 'halfway');
  const v = fly(t, [[L(11) - 0.4, ZB.x + 40, 840, 1.45], [two, ZB.x + 60, 820, 1.4], [unc - 0.2, ZB.x + 60, 820, 1.4], [unc + 0.6, VB.x - 40, 820, 1.45], [half - 0.2, VB.x - 40, 820, 1.42], [half + 0.6, 960, 700, 1.08], [LE(11) + 0.6, 960, 690, 1.1]]);
  const pt = (b: {x: number; y: number}, q: [number, number, number]) => {
    const r = p3(q, KV, KS);
    return [b.x + r.x, b.y + r.y] as const;
  };
  const [a1x, a1y] = pt(ZB, [0, -12, 0]),
    [a2x, a2y] = pt(ZB, [12, 0, 0]),
    [a3x, a3y] = pt(ZB, [10, -10, 2.5]);
  return (
    <g>
      <Paint />
      <Place id="kitchen" v={v} d={1}>
        <clipPath id="is11">
          <path d={ISLAND} />
        </clipPath>
        <g clipPath="url(#is11)">
          {t < two ? (
            <Kid t={t} id="zoya_think" x={430} y={1460} gh={1000} mood="happy2" lx={0.5} ly={0.8} seed={0.4} />
          ) : (
            <Kid t={t} id="zoya_cheer" x={400} y={1460 - Math.abs(Math.sin((t - two) * 5)) * 30 * cl(1.6 - (t - two) * 0.5)} gh={1000} mood={t > half ? 'laugh' : 'happy'} lx={0.5} ly={0.6} seed={0.4} />
          )}
          <Kid t={t} id="vicky_proud" x={1560} y={1470} gh={1000} mood={t > half ? 'worry' : t > unc ? 'happy' : 'calm'} lx={-0.5} ly={0.8} seed={0.8} />
        </g>
        <Box x={ZB.x} y={ZB.y} s={KS} c={5} f={pr(t, five - 0.3, five + 0.4, back)} v={KV} t={t} glow={t > two ? 0.5 : 0} />
        <Box x={VB.x} y={VB.y} s={KS} c={7.5} f={pr(t, unc, unc + 0.6, back)} v={KV} t={t} o={popIn(t, unc - 0.4)} />
        {t > unc && <Ribbon x={VB.x - 40} y={VB.y - 50} s={0.55} droop={pr(t, half, half + 1.0, eo)} t={t} />}
        <Word t={t} a={tw} x={a1x - 70} y={a1y + 10} s={52} c={NAVY}>20</Word>
        <Word t={t} a={tw2} x={a2x + 40} y={a2y + 40} s={52} c={NAVY}>20</Word>
        <Word t={t} a={hi - 0.4} x={a3x + 50} y={a3y - 70} s={52} c={MAG}>5</Word>
        <Count t={t} a={two} x={ZB.x + 120} y={ZB.y - 250} n={2000} p={pr(t, two, two + 0.6, lin)} s={66} />
        <Count t={t} a={wd(11, 'holds') - 0.1} x={VB.x} y={VB.y - 230} n={1690} p={pr(t, wd(11, 'holds'), six + 0.3, lin)} s={66} />
        <Word t={t} a={wd(11, 'about')} b={half} x={VB.x} y={VB.y - 330} s={46} c={NAVY}>about</Word>
      </Place>
      <Motes t={t} n={24} c="#fff0c8" o={0.45} r={3} />
      <Sun o={0.3} x={960} y={60} />
    </g>
  );
};

/* ========== 12  But look how flat the top is ... cut one sixth of the side. ========== */
const Sled: React.FC<{x: number; y: number; a: number; t: number}> = ({x, y, a, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-52 -4H44Q62 -4 62 -22" stroke={NAVY} strokeWidth={6} fill="none" />
    <rect x={-46} y={-30} width={84} height={18} rx={5} fill="url(#pWood)" stroke={INKY2} strokeWidth={4} />
    <path d="M-30 -12V-4M22 -12V-4" stroke={NAVY} strokeWidth={5} />
    <path d="M-30 -30V-110" stroke={INKY2} strokeWidth={5} />
    <path d={`M-30 -110L${20 + sn(t, 0.4) * 6} -96L-30 -80Z`} fill={MAG} stroke="#5a0e2e" strokeWidth={3} />
    <text x={4} y={-122} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={MAG} stroke="#fff" strokeWidth={8} paintOrder="stroke">7.5</text>
  </g>
);
const INKY2 = '#4a2306';
const S12: React.FC<T> = ({t}) => {
  const flat = wd(12, 'flat'),
    four = wd(12, 'four'),
    six = wd(12, 'six'),
    sev = wd(12, 'seven'),
    other = wd(12, 'other'),
    any = wd(12, 'any'),
    sixth = wd(12, 'sixth');
  const [X5, Y5] = gp(G10, 5);
  const v = fly(t, [[L(12) - 0.4, X5, Y5 + 200, 1.6], [flat, X5, Y5 + 20, 3.2], [four, X5, Y5 + 40, 3.6], [sev - 1.0, X5, Y5 + 40, 3.4], [sev + 0.15, 860, 540, 1.3], [any - 0.3, 870, 550, 1.3], [any + 0.6, 1420, 560, 1.05], [LE(12) + 0.6, 1420, 560, 1.1]], 0.5);
  const z = v.z;
  const sx = kf(t, [[sev, 5], [other + 0.2, 7.5]], (q) => q * q);
  const [sX, sY] = gp(G10, sx);
  const sa = (Math.atan(-(dV(sx) * G10.sy) / 1000 / G10.sx) * 180) / Math.PI;
  const SQ = 420,
    QX = 1420 - SQ / 2,
    QY = 430 - SQ / 2,
    div = pr(t, sixth - 0.5, sixth + 0.2);
  return (
    <g>
      <Paint />
      <Place id="paper" v={v} d={0.25} />
      <Layer v={v}>
        <Axes g={G10} xmax={17.6} ymax={2300} ticks={[0, 5, 10, 15]} />
        <Plot g={G10} t={t} w={10 / Math.max(1, z * 0.6)} />
        {t > flat - 0.2 && t < any && <path d={`M${gp(G10, 2.5)[0]} ${gp(G10, 5)[1]}H${gp(G10, 7.5)[0]}`} stroke={NAVY} strokeWidth={4 / z} strokeDasharray={`${14 / z} ${10 / z}`} opacity={0.6 * pr(t, flat - 0.2, flat + 0.3) * (1 - pr(t, sev, sev + 0.5))} />}
        {[4, 5, 6].map((x, i) => {
          const [X, Y] = gp(G10, x),
            o = pr(t, four - 0.4 + (i === 1 ? -0.3 : i * 0.3), four + (i === 1 ? -0.3 : i * 0.3));
          return (
            <g key={x} opacity={o * (1 - pr(t, sev, sev + 0.4) * (i === 1 ? 1 : 0.85))}>
              <circle cx={X} cy={Y} r={14 / z} fill={i === 1 ? MAG : NAVY} stroke="#fff" strokeWidth={4 / z} />
              <text x={X} y={Y - 40 / z} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={48 / z} fill={i === 1 ? MAG : NAVY} stroke="#fffaf0" strokeWidth={10 / z} paintOrder="stroke">
                {Math.round(V(x))}
              </text>
              <text x={X} y={Y + 70 / z} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40 / z} fill="#7a5a30">
                {'x = ' + x}
              </text>
            </g>
          );
        })}
        {t > sev - 0.3 && t < any && <Sled x={sX} y={sY - 4 / z} a={sa} t={t} />}
        {t > other && t < any && <Word t={t} a={other} b={any} x={sX + 140} y={sY + 40} s={46} c={NAVY}>{String(Math.round(V(7.5) / 10) * 10)}</Word>}
        {/* any square sheet: one sixth of the side */}
        {t > any - 0.3 && (
          <g opacity={pr(t, any - 0.3, any + 0.2)}>
            <rect x={QX + 8} y={QY + 10} width={SQ} height={SQ} fill="#7a4a10" opacity={0.15} />
            <rect x={QX} y={QY} width={SQ} height={SQ} fill="#ffd24a" stroke="#8a5208" strokeWidth={5} />
            {[1, 2, 3, 4, 5].map((i) => (
              <g key={i} opacity={pr(div, (i - 1) / 5, i / 5)}>
                <path d={`M${QX + (SQ * i) / 6} ${QY}V${QY + SQ}M${QX} ${QY + (SQ * i) / 6}H${QX + SQ}`} stroke="#b07a1a" strokeWidth={3} strokeDasharray="10 8" />
              </g>
            ))}
            {t > sixth &&
              [0, 1, 2, 3].map((i) => (
                <rect key={i} x={QX + (i % 2 ? (SQ * 5) / 6 : 0)} y={QY + (i < 2 ? 0 : (SQ * 5) / 6)} width={SQ / 6} height={SQ / 6} fill={MAG} opacity={0.75 * pr(t, sixth, sixth + 0.3)} />
              ))}
            <text x={QX + SQ / 2} y={QY + SQ + 70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontStyle="italic" fontSize={60} fill={NAVY}>a</text>
            <path d={`M${QX} ${QY + SQ + 22}h${SQ}`} stroke={NAVY} strokeWidth={4} />
            <Word t={t} a={wd(12, 'side', 2) - 0.2} x={QX + SQ / 2} y={QY - 60} s={48} c={NAVY}>18 cm sheet: cut 3 cm</Word>
            {t > sixth && <Word t={t} a={sixth} x={QX - 150} y={QY + 40} s={64} c={MAG} italic>a/6</Word>}
            <path d={`M${QX - 90} ${QY + 40}L${QX + 6} ${QY + 34}`} stroke={MAG} strokeWidth={5} opacity={pr(t, sixth, sixth + 0.3)} />
          </g>
        )}
      </Layer>
      <Word t={t} a={flat} b={sev - 0.3} x={960} y={160} s={84} c={NAVY}>almost flat</Word>

      <Motes t={t} n={16} c="#ffe8b0" o={0.35} r={3} />
    </g>
  );
};

/* ========== 13  But real card is thick ... Zoya's keeps taking. ========== */
const S13: React.FC<T> = ({t}) => {
  const thick = wd(13, 'thick'),
    gaps = wd(13, 'gaps'),
    less = wd(13, 'less'),
    pours = wd(13, 'pours'),
    full = wd(13, 'full'),
    first = wd(13, 'first'),
    zoyas = wd(13, 'zoyas'),
    taking = wd(13, 'taking');
  const v = fly(t, [[L(13) - 0.4, ZB.x + 120, 900, 1.5], [less, ZB.x + 230, 860, 1.42], [pours - 0.4, 960, 720, 1.04], [full, 1020, 730, 1.08], [zoyas, 900, 720, 1.06], [LE(13) + 0.6, 860, 720, 1.1]]);
  const turn = first + 0.25;
  const right = t < turn;
  const DX = 965,
    DY = 1450,
    DG = 1000;
  const [ux, uy] = at('dadi_pour', DX, DY, DG, 70, 280, right),
    [lx, ly] = at('dadi_pour', DX, DY, DG, 300, 492, right);
  const rimX = mix(ux, lx, 0.45),
    rimY = mix(uy, ly, 0.55);
  const pourOn = t > pours - 0.1;
  const vN = 108 * pr(t, pours + 0.1, full, lin),
    zN = 128 * pr(t, turn + 0.25, LE(13) + 1.2, lin);
  const tgt = right ? VB : ZB;
  const streaming = pourOn && (right ? t < first : t > turn + 0.2);
  return (
    <g>
      <Paint />
      <Place id="kitchen" v={v} d={1}>
        <clipPath id="is13">
          <path d={ISLAND} />
        </clipPath>
        <g clipPath="url(#is13)">
          {t < zoyas ? (
            <Kid t={t} id="zoya_think" x={360} y={1460} gh={1000} mood={t > full ? 'worry' : 'calm'} lx={0.6} ly={0.7} seed={0.4} />
          ) : (
            <Kid t={t} id="zoya_cheer" x={330} y={1460 - Math.abs(Math.sin((t - zoyas) * 6)) * 40} gh={1000} mood="laugh" lx={0.6} ly={0.6} seed={0.4} />
          )}
          <Kid t={t} id="vicky_proud" x={1610} y={1470} gh={1000} mood={t > taking ? 'shock' : t > full ? 'happy2' : 'sly'} lx={-0.6} ly={0.6} seed={0.8} />
          {pourOn && <Kid t={t} id="dadi_pour" x={DX} y={DY} gh={DG} flip={right} mood="calm" lx={right ? 0.6 : -0.6} ly={0.8} o={popIn(t, pours - 0.4)} />}
        </g>
        {pourOn && <Bowl x={rimX} y={rimY} w={200} a={right ? 140 : -140} full={1} />}
        <Box x={ZB.x} y={ZB.y} s={KS} c={5} f={1} v={KV} t={t} n={zN} lr={1.25} />
        <Box x={VB.x} y={VB.y} s={KS} c={7.5} f={1} v={KV} t={t} n={vN} lr={1.25} />
        <Ribbon x={VB.x - 40} y={VB.y - 50} s={0.55} droop={1} t={t} />
        {/* the stream of laddoos from the bowl */}
        {streaming &&
          [...Array(9)].map((_, i) => {
            const q = ((t * 2.2 + i / 9) % 1),
              x = mix(rimX + (right ? 30 : -30), tgt.x + (rnd(i) - 0.5) * 80, q),
              y = mix(rimY + 20, tgt.y - 60, q * q);
            return <Laddoo key={i} x={x} y={y} r={16} a={q * 300 + i * 40} />;
          })}
        {/* overflow: Uncle Vicky's box is full, so the extra ones roll away */}
        {t > full &&
          [...Array(4)].map((_, i) => {
            const d = Math.max(0, t - full - i * 0.25),
              x = VB.x + 60 + d * (260 + i * 40),
              y = VB.y - 70 + Math.min(d * d * 900, 60 + i * 8) - Math.abs(Math.sin(d * 8)) * 20 * Math.exp(-d * 2);
            return d > 0 ? <Laddoo key={i} x={x} y={y} r={16} a={d * 500} /> : null;
          })}
      </Place>
      {/* magnified: card has thickness, round laddoos leave gaps */}
      {t < pours - 0.2 && (
        <g transform={`translate(1360 480) scale(${popIn(t, thick - 0.6, 0.45) * (1 - pr(t, pours - 0.6, pours - 0.2))})`}>
          <clipPath id="mg13">
            <circle r={250} />
          </clipPath>
          <path d="M-190 190L-330 330" stroke={NAVY} strokeWidth={46} strokeLinecap="round" />
          <path d="M-190 190L-330 330" stroke="url(#pGoldBar)" strokeWidth={30} strokeLinecap="round" />
          <circle r={266} fill="#fffaf0" stroke={NAVY} strokeWidth={10} />
          <g clipPath="url(#mg13)">
            <rect x={-260} y={-260} width={520} height={520} fill="#fff6e0" />
            <rect x={-260} y={-150} width={90} height={420} fill="url(#pGoldBar)" stroke="#7a4708" strokeWidth={4} />
            <rect x={-260} y={150} width={520} height={90} fill="url(#pGoldBar)" stroke="#7a4708" strokeWidth={4} />
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => <Laddoo key={r * 4 + c} x={-120 + c * 104} y={98 - r * 104} r={52} a={r * 40 + c * 70} />),
            )}
            {t > gaps - 0.2 &&
              [0, 1].map((r) =>
                [0, 1, 2].map((c) => (
                  <path key={r * 3 + c} transform={`translate(${-68 + c * 104} ${46 - r * 104}) scale(${pr(t, gaps - 0.2 + (r * 3 + c) * 0.05, gaps + 0.2 + (r * 3 + c) * 0.05, back)})`} d="M0 -22Q4 -4 22 0Q4 4 0 22Q-4 4 -22 0Q-4 -4 0 -22Z" fill={MAG} />
                )),
              )}
          </g>
          <Word t={t} a={thick} x={-140} y={-300} s={56} c={NAVY}>thick</Word>
          <Word t={t} a={gaps} x={140} y={-300} s={56} c={MAG}>gaps</Word>
        </g>
      )}
      <text x={90} y={1030} fontFamily={fontFamily} fontWeight={700} fontSize={40} fill={NAVY} opacity={0.8 * pr(t, less, less + 0.4)}>
        card thickness and gaps ignored in the sums
      </text>
      <Motes t={t} n={24} c="#fff0c8" o={0.45} r={3} />
      <Sun o={0.3} x={960} y={60} />
    </g>
  );
};

/* ========== 14  Next Diwali ... He reaches for a pencil. ========== */
const Stand: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cx={0} cy={620} rx={120} ry={18} fill="#5a2a10" opacity={0.3} />
    <path d="M-80 618Q-70 590 -26 580V40H26V580Q70 590 80 618Z" fill="url(#pGoldBar)" stroke="#6a4408" strokeWidth={4} />
    <path d="M-26 200H26M-26 400H26" stroke="#6a4408" strokeWidth={4} />
    <path d="M-150 40Q-150 0 -120 -6H120Q150 0 150 40Z" fill="url(#pMag)" stroke="#5a0e2e" strokeWidth={4} />
    <path d="M-140 40H140" stroke="#ffd85a" strokeWidth={6} />
  </g>
);
const PH = [112, 236]; // the raised hand of vicky_proud, picture pixels
const S14: React.FC<T> = ({t}) => {
  const dadi = wd(14, 'dadi'),
    gold = wd(14, 'gold'),
    unc = wd(14, 'uncle'),
    not = wd(14, 'not'),
    sc = wd(14, 'scissors'),
    pen = wd(14, 'pencil'),
    end = LE(14);
  const v = fly(t, [[L(14) - 0.4, 960, 330, 1.45], [dadi - 0.2, 960, 380, 1.4], [gold, 960, 600, 1.08], [unc, 820, 600, 1.2], [sc - 0.3, 780, 500, 1.55], [pen + 0.3, 740, 500, 1.55], [pen + 1.0, 760, 520, 1.35], [end + 1.2, 940, 540, 1.08], [end + 2.4, 960, 400, 1.25], [end + 7, 960, 390, 1.28]]);
  const DX = 1150,
    DY = 1050,
    GH = 780;
  const [hx, hy] = at('dadi_hold', DX, DY, GH, 230, 474);
  const SX = 860,
    SY = 470;
  const reach = kf(t, [[unc, 0], [sc - 0.4, 1], [sc + 0.3, 1], [pen - 0.2, 2]], eio);
  const VX = mix(420, 470, cl(reach)) + Math.max(0, reach - 1) * 90 - pr(t, pen + 0.4, pen + 1.4) * 60,
    VY = 1040,
    VG = 780;
  const [vx, vy] = at('vicky_cut', VX, VY, VG, 745, 285);
  const held = t > pen - 0.05,
    proud = t > pen + 0.8;
  const [px, py] = at('vicky_proud', VX + 40, VY, VG, PH[0], PH[1]);
  const shape = [...Array(56)].map((_, i) => {
    const x = (i / 55) * 15,
      [gx, gy] = [x * 46, -(V(x) / 1000) * 150];
    return [650 + gx, 230 + gy * 0.55] as [number, number];
  });
  return (
    <g>
      <Paint />
      <Place id="courtyard" v={v} d={1}>
        <Lantern t={t} x={1770} y={150} s={0.9} text="2027" />
        <Firework t={t} a={L(14) + 0.3} x={1350} y={150} r={170} c="#ffd85a" seed={7} />
        <Firework t={t} a={dadi + 0.4} x={600} y={120} r={150} c="#ff7ab0" seed={8} />
        <Firework t={t} a={end + 1.0} x={905} y={260} c="#ffd85a" shape={shape} seed={9} />
        <Firework t={t} a={end + 2.2} x={1400} y={200} r={190} c="#9fd2ff" seed={10} />
        <Firework t={t} a={end + 3.6} x={500} y={170} r={170} c="#ffb04a" seed={11} />
        <Firework t={t} a={end + 5.0} x={1150} y={110} r={160} c="#ff7ab0" seed={12} />
        <Foot x={DX} y={DY - 4} w={130} />
        <Kid t={t} id="dadi_hold" x={DX} y={DY} gh={GH} mood={t > pen ? 'happy' : 'calm'} lx={-0.6} ly={0.3} />
        <Box x={hx} y={hy} s={5.6} c={0} f={0} v={{yaw: 0.25, pitch: 0.32}} glow={0.4 + 0.5 * pr(t, gold - 0.2, gold + 0.4)} t={t} shadow={0} />
        <Foot x={1540} y={1036} w={110} />
        <Kid t={t} id="zoya_cheer" x={1540} y={1040 - (t > pen ? Math.abs(Math.sin((t - pen) * 5)) * 30 * cl(2.5 - (t - pen) * 0.4) : 0)} gh={GH * 0.95} mood={t > pen ? 'laugh' : 'happy'} lx={-0.7} seed={0.3} />
        <Stand x={SX} y={SY} />
        <Scissors x={SX - 30} y={SY - 22} L={230} a={-8} open={0.12 + (t > sc - 0.2 && t < sc + 0.6 ? 0.3 * Math.sin(pr(t, sc - 0.2, sc + 0.6) * Math.PI) : 0)} />
        {!held && <Pencil x={SX - 110} y={SY - 46} L={230} a={-4} />}
        <Foot x={VX} y={VY - 4} w={130} />
        {!proud ? (
          <Kid t={t} id="vicky_cut" x={VX} y={VY} gh={VG} mood={t > pen ? 'happy2' : t > not ? 'calm' : 'happy'} lx={0.9} ly={t > unc ? 0.7 : 0} />
        ) : (
          <Kid t={t} id="vicky_proud" x={VX + 40} y={VY} gh={VG} mood="happy2" lx={0.7} ly={-0.3} a={sn(t, 2.4) * 1.2} />
        )}
        {held && !proud && <Pencil x={vx + 80} y={vy + 22} L={210} a={172} />}
        {proud && <Pencil x={px} y={py - 120} L={220} a={90} />}
        {proud && t < pen + 1.6 && <Spark x={px} y={py - 140} r={44 * Math.sin(pr(t, pen + 0.8, pen + 1.6) * Math.PI)} c="#fff6c0" />}
        {held && t < pen + 0.7 && <Spark x={vx + 10} y={vy} r={40 * Math.sin(pr(t, pen - 0.05, pen + 0.7) * Math.PI)} c="#fff6c0" />}
      </Place>
      <Motes t={t} n={34} c="#ffe2a0" o={0.55} r={3.6} />
      <Sun o={0.4} x={960} y={120} />
      {/* what to remember, held up in the sky while the party goes on */}
      {t > end + 3.0 && (
        <g opacity={pr(t, end + 3.0, end + 3.6)} transform={`translate(0 ${(1 - pr(t, end + 3.0, end + 3.6, eo)) * -30})`}>
          <rect x={560} y={36} width={800} height={330} rx={30} fill="#fffaf0" opacity={0.94} stroke={MAG} strokeWidth={6} />
          {['Volume = a function of the cut', 'Best box: V′ = 0', 'V′′ < 0 top,  V′′ > 0 bottom', 'Square sheet: cut 1/6 of a side'].map((r, i) => (
            <text key={i} x={960} y={114 + i * 74} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={i % 2 ? MAG : NAVY} opacity={pr(t, end + 3.3 + i * 0.35, end + 3.7 + i * 0.35)}>
              {r}
            </text>
          ))}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd85a', 960, 600]},
  {C: S2, from: ['#ff8a1f', 360, 330]},
  {C: S3, k: 'cut'},
  {C: S4, from: ['#ffd85a', 960, 500]},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#fff6d8', 960, 200]},
  {C: S7, k: 'dis'},
  {C: S8, from: ['#ffd85a', 1240, 900]},
  {C: S9, from: ['#ff8a1f', 960, 430]},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#ffd85a', 640, 900]},
  {C: S12, from: ['#fff6d8', 960, 300]},
  {C: S13, from: ['#ffd85a', 640, 900]},
  {C: S14, from: ['#ff7ab0', 960, 300]},
];
