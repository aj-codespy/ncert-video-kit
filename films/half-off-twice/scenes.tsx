// "Why Isn't Fifty Percent Off, Twice, Free?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, Glow, LE, Motes, Poof, Pop, Rays, Recap, Sparks, back, blink, cl, ei, eio, eo, kf, mix, pr, sn, wd, type Scene} from '@kit';
import {Bag, Band, Below, CORAL, Card, Cuts, Dummy, Frac, Hammock, INK, Ladder, Member, Moon, NAVY, OfTag, Paint, Pen, Pigeon, Pizza, Price, Rig, Scanner, Scissors, Set, Shade, Sign, SnipAt, Spool, Tape, Telescope, Ticket, Till, Trolley, Txt, Watcher, Who, cam, hand, lin, popIn, rs, span, type Mood} from './cast';

type T = {t: number};
const hop = (t: number, a: number, d: number, h: number) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI) * h);
/** she walks and pushes: the picture rocks a little on its feet */
const Walk: React.FC<{t: number; x: number; y: number; h: number; mood?: Mood; go?: number; lx?: number; ly?: number}> = ({t, x, y, h, mood = 'smile', go = 1, lx, ly}) => (
  <Who t={t} id="stride" x={x} y={y - Math.abs(sn(t, 0.84)) * h * 0.014 * go} h={h} a={sn(t, 0.84, 0.1) * 1.3 * go} mood={mood} lx={lx} ly={ly} />
);
/** a trolley at the end of her fists */
const Push: React.FC<{t: number; x: number; y: number; h: number; len: number; load?: number; mood?: Mood; run?: number; go?: number; lx?: number; ly?: number}> = ({t, x, y, h, len, load, mood, run = 0, go = 1, lx, ly}) => {
  const [hx, hy] = hand('stride', x, y, h, 585, 412),
    s = (y - hy) / 300;
  return (
    <g>
      <Walk t={t} x={x} y={y} h={h} mood={mood} go={go} lx={lx} ly={ly} />
      <Trolley t={t} x={hx - 22 * s} y={y + 6} s={s} len={len} load={load} run={run / s} />
    </g>
  );
};

/* 0  the sign says ... where is the mistake? */
const Drape: React.FC<{t: number; a: number}> = ({t, a}) => {
  const q = cl((t - a) / 0.95),
    f = q * q * 760;
  if (q >= 1) return null;
  const y1 = 402 + f + Math.sin(q * 3) * 40;
  let d = `M480 ${112 + f * 1.05}`;
  for (let i = 0; i <= 12; i++) d += `L${480 + i * 80} ${112 + f * 1.05 + (i % 2 ? 10 : 0) * (1 + q * 4)}`;
  for (let i = 12; i >= 0; i--) d += `L${480 + i * 80} ${y1 + Math.sin(i * 1.3 + t * 5) * (8 + q * 40)}`;
  return (
    <g opacity={1 - pr(t, a + 0.8, a + 0.95)}>
      <path d={d + 'Z'} fill="url(#qblue)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <path key={i} d={`M${480 + i * 80} ${130 + f * 1.05}Q${480 + i * 80 + Math.sin(t * 4 + i) * 16} ${(y1 + 130 + f) / 2} ${480 + i * 80} ${y1 - 14}`} stroke={i % 2 ? '#fff' : '#2c6a9e'} strokeWidth={i % 2 ? 7 : 10} opacity={0.35} fill="none" />
      ))}
    </g>
  );
};
const SHOP = '₹8,000';
const S0: React.FC<T> = ({t}) => {
  const sign = wd(0, 'sign'),
    card = wd(0, 'card'),
    an = wd(0, 'another'),
    f2 = wd(0, 'fifty', 2),
    f3 = wd(0, 'Fifty', 3),
    hu = wd(0, 'hundred'),
    wh = wd(0, 'Where'),
    mi = wd(0, 'mistake');
  const A = () => {
    const v = cam(t, [[0, 960, 690, 1.42], [sign + 0.1, 960, 560, 1.4], [wd(0, 'fifty') + 0.1, 960, 330, 1.42], [card, 960, 350, 1.32]]);
    return (
      <g>
        <Set id="front" v={v}>
          <Sign t={t} p={1 + hop(t, wd(0, 'fifty'), 0.4, 0.08)} />
          <OfTag t={t} x={1368} y={330} text="of ?" s={0.8} from={[1352, 296]} swing={2.4} />
          <Drape t={t} a={sign - 0.12} />
          <Pigeon t={t} x={590} y={116} s={1} look={t > sign ? 1 : -1} />
        </Set>
        <Sparks t={t} n={t > sign + 0.5 ? 9 : 0} x={500} y={160} w={920} h={420} c="#fffbe0" r={24} />
      </g>
    );
  };
  const B = () => {
    const v = cam(t, [[card - 0.7, 900, 560, 1.06], [f3, 990, 500, 1.13]]),
      gx = 700,
      gy = 1400,
      gh = 1080,
      fl = pr(t, card - 0.16, card + 0.34, eio),
      cx = 1350,
      cy = 580;
    return (
      <Set id="front_blur" v={v}>
        <g style={{filter: 'blur(7px)'}}>
          <Sign t={t} />
          <OfTag t={t} x={1368} y={330} text="of ?" s={0.8} from={[1352, 296]} />
        </g>
        <Rays x={cx} y={cy} n={16} r={900} c="#fff3b0" o={0.34 * pr(t, card, card + 0.6)} a={t * 6} />
        <Who t={t} id="proud" x={gx} y={gy} h={gh} mood={t < card ? 'smile' : 'proud'} lx={0.8} ly={-0.1} />
        <Ticket t={t} x={mix(1240, 1130, pr(t, an, an + 0.5))} y={kf(t, [[an - 0.1, -60], [an + 0.42, cy - 206]], ei) - hop(t, an + 0.42, 0.3, 40)} s={1.12} c="coral" mood={t < an + 0.5 ? 'shock' : 'smile'} arms={t < an + 0.5 ? 1 : 0.2} look={1} turn={0} side={-1} />
        <Member x={cx} y={cy} s={2} flip={fl} a={sn(t, 3.2) * 1.4 - 2} />
        <OfTag t={t} x={cx + 250} y={cy + 214} s={1.02} text="of ?" from={[cx + 236, cy + 190]} p={popIn(t, card + 0.3)} swing={2} />
        {t > f2 - 0.35 && <Ticket t={t} x={1520} y={cy - 208 - hop(t, f2 - 0.3, 0.55, 120)} s={1.12 * popIn(t, f2 - 0.35)} c="blue" mood="joy" arms={0.9} look={-1} turn={0} />}
        <Sparks t={t} n={t > card ? 10 : 0} x={960} y={300} w={760} h={560} c="#fffbe0" r={24} />
      </Set>
    );
  };
  const C = () => {
    const v = cam(t, [[f3 - 0.6, 960, 760, 1.3], [hu, 960, 740, 1.42], [mi + 0.3, 960, 760, 1.55]]),
      go = pr(t, f3 - 0.5, hu - 0.35, eo),
      sh = t > hu - 0.35 && t < mi - 0.3 ? sn(t, 0.32) * 9 : 0,
      turn = pr(t, mi - 0.25, mi + 0.15, eio),
      faint = pr(t, wh + 0.1, wh + 0.6, ei);
    return (
      <Set id="front" v={v}>
        <Sign t={t} />
        <g transform={`translate(425 ${716 + faint * 128}) rotate(${faint * 86}) scale(.94)`}>
          <Price t={t} a={0} x={0} y={0} s={46} c={t > hu ? CORAL : NAVY}>
            {t > hu + 0.1 ? '₹0' : SHOP}
          </Price>
          {t > hu + 0.1 && <path d="M-20 -52q6 -9 12 0M10 -52q6 -9 12 0" stroke={INK} strokeWidth={4} fill="none" />}
        </g>
        <Ticket t={t} x={mix(560, 868, go)} y={1012} s={1.5} c="coral" go={1 - go} look={1} arms={[0.1, 0.36 + sh * 0.02]} mood={t > hu ? 'joy' : 'smile'} turn={turn} side={-1} seed={0.1} />
        <Ticket t={t} x={mix(1370, 1072, go)} y={1012} s={1.5} c="blue" go={1 - go} look={-1} arms={[0.36 + sh * 0.02, 0.1]} mood={t > hu ? 'joy' : 'smile'} turn={turn} seed={0.6} />
        {go >= 1 && <circle cx={970} cy={876 + sh} r={17} fill="#fff" stroke={INK} strokeWidth={5} />}
        {t > hu - 0.1 && (
          <g transform={`translate(960 ${590 - hop(t, hu, 0.4, 26)}) scale(${popIn(t, hu - 0.1)})`}>
            <rect x={-170} y={-86} width={340} height={150} rx={30} fill="#fff" stroke={INK} strokeWidth={7} />
            <Txt x={0} y={28} s={118} c={CORAL}>
              100%
            </Txt>
            <OfTag t={t} x={226} y={2} text="of ?" s={1.05} from={[166, -56]} swing={2} />
          </g>
        )}
        <Confetti t={t} a={hu} x={960} y={600} n={36} v={620} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="a" list={[{a: 0, el: A}, {a: card - 0.6, el: B, x: 960, y: 330, c: CORAL}, {a: f3 - 0.45, el: C, x: 960, y: 760, c: '#62ade6'}]} />
    </g>
  );
};

/* 1  a very large trolley */
const Vase: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-62} y={0} width={124} height={190} rx={8} fill="url(#qivory)" />
    <rect x={-74} y={-12} width={148} height={22} rx={8} fill="url(#qbrass)" />
    <path d="M-20 -128Q-14 -104 -34 -86Q-56 -60 -38 -26Q-30 -12 0 -12Q30 -12 38 -26Q56 -60 34 -86Q14 -104 20 -128Z" fill="url(#qblue)" />
    <path d="M-44 -62Q0 -46 44 -62" stroke="#fff" strokeWidth={6} fill="none" />
    <ellipse cy={-128} rx={22} ry={7} fill="#2c4f7c" />
  </g>
);
const S1: React.FC<T> = ({t}) => {
  const ex = wd(1, 'expensive'),
    shop = wd(1, 'shop'),
    tr = wd(1, 'trolley'),
    th = wd(1, 'thief'),
    ma = wd(1, 'maths'),
    ev = wd(1, 'Everything'),
    fr = wd(1, 'free'),
    no = wd(1, 'noticed');
  const A = () => {
    const v = cam(t, [[ex - 2.5, 640, 60, 2.3], [ex + 0.15, 660, 60, 2.05], [shop + 0.9, 960, 530, 1.03], [tr + 1.2, 960, 530, 1.03]]),
      run = pr(t, tr - 1.15, tr + 0.95, lin) * 1730,
      gx = -1230 + run,
      bow = pr(t, ex - 0.5, ex + 0.25, eio);
    return (
      <Set id="front" v={v}>
        <Sign t={t} />
        <OfTag t={t} x={1368} y={330} text="of ?" s={0.8} from={[1352, 296]} swing={2} />
        <Pigeon t={t} x={620} y={116} s={1} tie={bow} look={t > tr - 0.9 ? -1.6 : 1} />
        {t > ex && t < ex + 1.2 && <Sparks t={t} n={4} x={600} y={-10} w={130} h={90} c="#fff" r={16} />}
        <Push t={t} x={gx} y={1040} h={350} len={1500} run={run} mood="proud" load={0} />
        {t > tr + 0.35 && <path d={`M${gx + 560} 884V790`} stroke={INK} strokeWidth={9} />}
        {t > tr + 0.2 && <Price t={t} a={tr + 0.35} x={gx + 560} y={770} s={46} c={CORAL}>STILL ARRIVING</Price>}
      </Set>
    );
  };
  const B1 = () => {
    const run = (t - th + 1) * 330,
      v = cam(t, [[th - 1, 740, 700, 1.3], [th + 1.2, 1100, 700, 1.3]]);
    return (
      <Set id="store" v={v}>
        <Watcher t={t} x={1180} y={440} s={1.05} look={[kf(t, [[th - 0.5, 0.9], [th - 0.05, -1]]), 0.9]} />
        <Push t={t} x={360 + run} y={1050} h={480} len={330} run={run} mood={t > th ? 'calm' : 'smile'} lx={0.6} ly={t > th ? -0.8 : 0} />
        <Pop t={t} a={th - 0.05} b={th + 0.7} x={1310} y={470} s={100} c="#fff" edge={CORAL}>?</Pop>
      </Set>
    );
  };
  const SUMS = ['7 × 8 = 56', '12 × 12 = 144', '99 + 1 = 100', '15 × 4 = 60', '81 ÷ 9 = 9'];
  const B2 = () => {
    const v = cam(t, [[th + 0.6, 900, 560, 1.3], [ev, 980, 540, 1.42]]);
    return (
      <Set id="store" v={v}>
        <Watcher t={t} x={1330} y={440} s={1.35} look={[-1, 0.4]} mood={t > ma ? 'soft' : 'stern'} />
        <Who t={t} id="proud" x={850} y={1230} h={860} mood={t > ma ? 'proud' : 'calm'} lx={0.9} ly={-0.4} />
        {SUMS.map((s, i) => {
          const a = ma - 0.75 + i * 0.34,
            q = (t - a) / 2.2;
          return q < 0 ? null : (
            <g key={i} opacity={cl(1.5 - q * 1.2)}>
              <Price t={t} a={a} x={[500, 520, 470, 1180, 1290][i] + sn(t, 2.4, i * 0.3) * 14} y={[560, 380, 730, 760, 640][i] - q * 70} s={44} c={['#c8433a', '#3a7cb8', '#8465c2', '#c98a12', '#2f7d5b'][i]} r={i % 2 ? 4 : -4}>
                {s}
              </Price>
            </g>
          );
        })}
      </Set>
    );
  };
  const TAGS: [number, number, number][] = [[320, 806, 4], [475, 800, 3], [270, 575, 5], [425, 560, 4], [1650, 806, 4], [1550, 575, 4], [1700, 560, 5]];
  const C = () => {
    const v = cam(t, [[ev - 0.6, 960, 600, 1.05], [fr + 1.2, 960, 640, 1.2], [no - 0.3, 1120, 700, 1.36], [LE(1) + 1, 1250, 720, 1.5]]),
      q = pr(t, ev - 0.6, no + 1.2, lin),
      gx = mix(120, 760, q),
      hx = gx + 150;
    return (
      <Set id="store" v={v}>
        {TAGS.map(([x, y, z], i) => {
          const at = fr - 0.35 + Math.abs(x < 960 ? x - 480 : x - 480) / 620,
            k = pr(t, at, at + 0.32, eio),
            w = Math.abs(Math.cos(k * Math.PI));
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${Math.max(0.05, w)} 1) translate(${-x} ${-y})`}>
              <Price t={t} a={0} x={x} y={y} s={34} c={k > 0.5 ? CORAL : NAVY}>
                {k > 0.5 ? '₹0' : '₹' + z + ',000'}
              </Price>
            </g>
          );
        })}
        <Vase x={1290} y={840} s={0.86} />
        <Price t={t} a={0} x={1290} y={895} s={28}>₹3,000</Price>
        <Who t={t} id="uncle" x={1430} y={1010} h={440} mood={t > no ? 'smile' : 'calm'} lx={-0.7} ly={0.3} seed={0.7} />
        {[0, 1, 2, 3].map((i) => {
          const a = no - 0.15 + i * 0.22,
            p = cl((t - a) / 0.42);
          return p <= 0 || p >= 1 ? null : (
            <g key={i} transform={`translate(${mix(1385, 1300, p)} ${mix(800, 820, p) - Math.sin(p * Math.PI) * 90}) rotate(${p * 300})`}>
              <circle r={15} fill="url(#qbrass)" stroke={INK} strokeWidth={3.4} />
            </g>
          );
        })}
        {t > no + 0.7 && <Price t={t} a={no + 0.7} x={1290} y={690} s={32} c="#2f7d5b">PAID</Price>}
        <Push t={t} x={gx} y={1056} h={520} len={300} run={hx} mood="proud" lx={0.4} />
        <Sparks t={t} n={t > fr ? 14 : 0} x={60} y={480} w={1800} h={330} c="#fff" r={20} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="b" list={[{a: 0, el: A}, {a: th - 0.7, el: B1, k: 'push'}, {a: th + 0.75, el: B2, x: 1180, y: 330, c: '#a9d8f7'}, {a: ev - 0.25, el: C, x: 960, y: 700, c: '#fcd444'}]} />
    </g>
  );
};

/* 2  a telescope, a lamp, a hammock */
const GardenHammock: React.FC<{t: number; hug: number; mood: Mood; shut?: number}> = ({t, hug, mood, shut}) => (
  <Hammock t={t} ax={574} ay={452} bx={1346} by={452} sag={250} fold={hug}>
    <Who t={t} id="lounge" x={962} y={800} h={700} mood={mood} a={sn(t, 3.8) * 0.8} shut={shut} />
  </Hammock>
);
const S2: React.FC<T> = ({t}) => {
  const te = wd(2, 'telescope'),
    la = wd(2, 'lamp'),
    mo = wd(2, 'moon'),
    ha = wd(2, 'hammock'),
    so = wd(2, 'soft'),
    hu = wd(2, 'hugs'),
    tk = wd(2, 'thank'),
    ev = wd(2, 'everybody'),
    now = wd(2, 'Now'),
    co = wd(2, 'counter');
  const A = () => {
    const v = cam(t, [[te - 1, 770, 620, 1.12], [te + 1.6, 800, 590, 1.22]]),
      d = pr(t, te - 0.35, te + 0.2, ei),
      look = kf(t, [[te + 0.3, 0], [te + 0.6, -1], [te + 0.95, 1], [te + 1.2, 0]]);
    return (
      <Set id="store" v={v}>
        <Trolley t={t} x={398} y={1168} s={1.75} len={520} />
        <g transform={`translate(1010 ${mix(120, 726, d) - hop(t, te + 0.2, 0.26, 34)})`}>
          <Telescope t={t} x={0} y={0} s={2.05} a={kf(t, [[te - 0.35, 16], [te + 0.2, -38], [te + 0.55, -26], [te + 0.8, -30]])} eye={popIn(t, te + 0.25, 0.3)} look={look} />
        </g>
        <g clipPath="url(#front1)">
          <Trolley t={t} x={398} y={1168} s={1.75} len={520} />
        </g>
        <clipPath id="front1">
          <rect x={300} y={754} width={1300} height={500} />
        </clipPath>
        <Walk t={t} x={196} y={1186} h={890} go={0.3} mood={t > te ? 'happy' : 'smile'} lx={0.8} />
        <Sparks t={t} n={t > te + 0.2 ? 7 : 0} x={1050} y={330} w={440} h={320} c="#fff" r={24} />
      </Set>
    );
  };
  const B = () => {
    const v = cam(t, [[la - 0.7, 960, 430, 1.1], [mo + 0.4, 930, 640, 1.5], [ha, 930, 650, 1.62]]),
      gx = 850,
      gy = 1016,
      gh = 580,
      [px, py] = hand('hold', gx, gy, gh, 545, 368),
      d = pr(t, la - 0.1, mo + 0.35, eio),
      my = mix(300, py - 58, d);
    return (
      <Set id="lamps" v={v}>
        <Glow x={px} y={my} r={420} c="#fff3b8" o={0.5} />
        <Who t={t} id="hold" x={gx} y={gy} h={gh} mood={t > mo ? 'happy' : 'smile'} lx={0.8} ly={mix(-1, 0.4, d)} />
        <Moon t={t} x={px} y={my} r={76} cord={Math.max(0, my + 180)} face={t > mo + 0.4 ? 'smile' : 'sleep'} />
        <Sparks t={t} n={12} x={px - 260} y={my - 200} w={520} h={400} c="#fffbe0" r={20} />
      </Set>
    );
  };
  const C = () => {
    const v = cam(t, [[ha - 0.6, 960, 560, 1.08], [so, 960, 580, 1.22], [tk, 940, 610, 1.4]]),
      h = pr(t, hu - 0.12, hu + 0.45, back) + sn(t, 0.7) * 0.02;
    return (
      <Set id="garden" v={v}>
        <Shade x={960} y={1010} w={330} />
        <GardenHammock t={t} hug={t < hu - 0.12 ? 0 : h} mood={t > hu ? 'laugh' : t > so ? 'happy' : 'smile'} />
        {[0, 1, 2].map((i) => (
          <path key={i} transform={`translate(${800 + i * 150 + sn(t, 1.7, i * 0.3) * 14} ${470 - cl((t - hu - 0.2 - i * 0.18) / 1.2) * 150}) scale(${span(t, hu + 0.2 + i * 0.18, hu + 1.4 + i * 0.18) * 1.5})`} d="M0 12C-14 0 -20 -14 -9 -18C-3 -20 0 -15 0 -11C0 -15 3 -20 9 -18C20 -14 14 0 0 12Z" fill={CORAL} stroke={INK} strokeWidth={2.6} />
        ))}
        <Motes t={t} n={18} c="#fffbe0" o={0.6} r={4} />
      </Set>
    );
  };
  const D = () => {
    const v = cam(t, [[tk - 0.7, 960, 480, 1.05], [ev, 960, 640, 1.2], [now, 1080, 660, 1.26], [co + 0.9, 1240, 660, 1.44]]),
      y = kf(t, [[tk - 0.8, -330], [ev - 0.2, 0]], eo),
      open = pr(t, ev, ev + 0.45, eio),
      go = pr(t, ev + 0.35, co + 0.6, eio) * 760,
      light = pr(t, co - 0.3, LE(2) + 0.6, ei);
    return (
      <Set id="atrium" v={v}>
        <rect x={758} y={180} width={404} height={850} fill="#e6f5fb" opacity={0.5} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <path d={`M758 ${1022 - i * 262}H1162`} stroke="url(#qbrass)" strokeWidth={14} />
            <Card x={718} y={962 - i * 262} w={58} h={62}>
              <Txt x={0} y={16} s={44} c={NAVY}>{String(i)}</Txt>
            </Card>
          </g>
        ))}
        <path d="M760 180V1030M1160 180V1030" stroke="url(#qbrass)" strokeWidth={16} />
        <path d={`M960 180V${640 + y}`} stroke={INK} strokeWidth={7} />
        <Dummy t={t} x={1372} y={1040} s={1.05} joy={pr(t, now + 0.1, now + 0.7, back)} />
        <g transform={`translate(0 ${y})`}>
          <rect x={776} y={636} width={368} height={384} rx={10} fill="#fff" fillOpacity={0.45} stroke={INK} strokeWidth={7} />
          <rect x={770} y={626} width={380} height={24} rx={8} fill="url(#qbrass)" stroke={INK} strokeWidth={5} />
          <Push t={t} x={846 + go} y={1016} h={330} len={150} load={3} run={go} go={go > 2 && go < 750 ? 1 : 0} mood={t > tk ? 'happy' : 'smile'} />
          <g opacity={0.55}>
            <rect x={mix(780, 700, open)} y={650} width={182} height={368} fill="#d9f1fa" stroke={INK} strokeWidth={5} opacity={1 - open} />
            <rect x={mix(962, 1040, open)} y={650} width={182} height={368} fill="#d9f1fa" stroke={INK} strokeWidth={5} opacity={1 - open} />
          </g>
        </g>
        <Price t={t} a={tk} b={now + 0.4} x={860 + go * 0.9} y={548 + y * 0.6} s={46} c={CORAL}>THANK YOU!</Price>
        <Glow x={1900} y={620} r={mix(200, 1500, light)} c="#ffffff" o={light} />
        <rect x={-100} y={-60} width={2120} height={1200} fill="#fffdf4" opacity={light * 0.62} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="c" list={[{a: 0, el: A}, {a: la - 0.5, el: B, x: 960, y: 300, c: '#fff1bd'}, {a: ha - 0.45, el: C, x: 960, y: 600, c: '#f4695b'}, {a: tk - 0.5, el: D, k: 'push'}]} />
    </g>
  );
};

/* 3  at the counter */
const CX = 540,
  CP = 0.135,
  TOP = 760; // the ribbon on the counter: where it starts, how many pixels a rupee is, the marble top
const S3: React.FC<T> = ({t}) => {
  const be = wd(3, 'beep'),
    ei8 = wd(3, 'Eight'),
    f1 = wd(3, 'Fifty'),
    o1 = wd(3, 'off'),
    nod = wd(3, 'nods'),
    card = wd(3, 'card'),
    f2 = wd(3, 'Fifty', 2),
    o2 = wd(3, 'off', 2),
    bag = wd(3, 'bag'),
    two = wd(3, 'Two'),
    cut1 = o1 + 0.05,
    cut2 = o2 + 0.02;
  const v = cam(t, [[be - 2.2, 860, 640, 1.2], [be, 900, 690, 1.16], [f1 - 0.4, 985, 690, 1.1], [cut1, 1085, 715, 1.15], [nod - 0.5, 1075, 715, 1.16], [nod + 0.3, 900, 720, 1.34], [cut2, 830, 720, 1.42], [bag, 850, 720, 1.42]]);
  const cx = 1200,
    cy = 1080,
    [hx, hy] = hand('scan', cx, cy, 684, 40, 540),
    give = pr(t, be - 1.5, be - 0.5, eio),
    [gx, gy] = hand('hold', 230, 1120, 700, 540, 330),
    beep = t > be && t < be + 0.7 ? 1 - (t - be) / 0.7 : 0,
    mid1 = CX + 4000 * CP,
    mid2 = CX + 2000 * CP;
  const A = () => (
    <Set id="counter" v={v}>
      <Who t={t} id="scan" x={cx} y={cy} h={684} mood={t > cut1 ? (t > nod - 0.1 && t < nod + 1 ? 'think' : 'smile') : 'calm'} ly={0.7} lx={t > nod - 0.1 && t < nod + 1 ? -0.9 : -0.3} talk={(t > ei8 && t < ei8 + 1.2) || (t > f1 && t < o1 + 1.2) || (t > card - 0.5 && t < o2 + 0.4)} shade={false} />
      <Below id="counter" y={748} />
      <Till t={t} x={1610} y={762} s={0.95} text={t > cut2 ? '₹2,000' : t > cut1 ? '₹4,000' : t > be ? SHOP : '₹0'} beep={beep} />
      <Scanner x={hx + 10} y={hy + 4} s={0.95} a={-3} on={t > be - 0.3 && t < be + 0.35 ? 1 : 0} />
      <Telescope t={t} x={mix(gx, 780, give)} y={mix(gy - 40, TOP - 44, give) - Math.sin(give * Math.PI) * 60} s={0.92} a={mix(-12, 0, give)} eye={0.8} look={t > be ? 1 : 0.2} />
      <Rig t={t} x={CX} y={850} px={CP} start={8000} roll={be + 0.1} clip={ei8 + 0.45} steps={[{cut: cut1, to: 4000, snap: nod, gone: nod - 0.4}, {cut: cut2, to: 2000}]} floor={1064} h={92} tapeH={42} tagS={0.86} />
      {t > f1 - 0.55 && <Ticket t={t} x={kf(t, [[f1 - 0.5, 1340], [cut1 - 0.3, mid1 + 74], [nod - 0.2, mid1 + 74], [nod + 0.7, 2150]])} y={TOP + 26} s={0.92 * popIn(t, f1 - 0.55)} c="coral" go={(t > f1 - 0.5 && t < cut1 - 0.3) || (t > nod - 0.2 && t < nod + 0.7) ? 1.4 : 0} mood={t > cut1 ? 'joy' : 'sly'} look={-1} tag={'of ' + SHOP} arms={t > cut1 - 0.3 && t < cut1 + 0.5 ? 0.8 : 0.1} />}
      {t > card - 0.35 && <Ticket t={t} x={kf(t, [[card - 0.3, 1430], [f2 + 0.05, mid2 + 74]])} y={TOP + 26} s={0.92 * popIn(t, card - 0.35)} c="blue" go={t < f2 ? 1 : 0} mood={t > cut2 ? 'joy' : 'sly'} look={-1} tag="of ₹4,000" arms={t > f2 && t < cut2 + 0.5 ? 0.8 : 0.1} seed={0.5} />}
      <SnipAt t={t} cut={cut1} x={mid1} y={1010} />
      <SnipAt t={t} cut={cut2} x={mid2} y={1010} />
      <Who t={t} id="hold" x={230} y={1120} h={700} mood={t > nod && t < nod + 0.7 ? 'happy' : t > cut1 ? 'proud' : 'smile'} lx={0.9} ly={0.2} a={hop(t, nod, 0.5, 2.4)} />
    </Set>
  );
  const B = () => {
    const w = cam(t, [[bag - 0.5, 1000, 540, 1.05], [LE(3) + 1, 960, 500, 1.18]]),
      [bx, by] = hand('hold', 520, 1290, 960, 540, 372),
      q = pr(t, two - 0.75, two + 0.05, eio),
      [rx, ry] = hand('scan', 1690, 1330, 960, 30, 545);
    return (
      <Set id="counter_blur" v={w}>
        <Who t={t} id="scan" x={1690} y={1330} h={960} mood="smile" lx={-0.8} ly={0.1} talk={t > two - 0.05 && t < LE(3)} />
        <Bag t={t} x={bx + 50} y={by + 30} s={1.38} open={1}>
          {t > two && <g transform="translate(-70 -272) rotate(-8)"><Telescope t={t} x={60} y={0} s={0.8} a={-62} eye={0.9} look={sn(t, 1.9)} /></g>}
        </Bag>
        <Who t={t} id="hold" x={520} y={1290} h={960} mood={t > two + 0.1 ? 'shock' : 'happy'} lx={0.9} ly={t > two ? 0 : 0.5} />
        <Band t={t} x={mix(rx - 180, bx - 130, q)} y={mix(ry - 40, by - 118, q) - Math.sin(q * Math.PI) * 130} w={360} h={104} text="₹2,000" a={mix(6, -2, q)} cutR />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="d" list={[{a: 0, el: A}, {a: bag - 0.3, el: B, x: 780, y: 700, c: '#ecd3a4'}]} />
    </g>
  );
};

/* 4  the bag closes, the queue grows */
const S4: React.FC<T> = ({t}) => {
  const two = wd(4, 'Two'),
    cl0 = wd(4, 'closes'),
    be = wd(4, 'Behind'),
    qu = wd(4, 'queue'),
    gr = wd(4, 'grow'),
    ha = wd(4, 'happened');
  const A = () => {
    const v = cam(t, [[two - 1, 880, 540, 1.05], [be, 1010, 560, 1.22]]);
    return (
      <Set id="counter_blur" v={v}>
        <Bag t={t} x={1300} y={800} s={1.62} open={1 - pr(t, cl0 - 0.1, cl0 + 1.1, eio)} mood={t > cl0 + 0.7 ? 'sad' : null} />
        <Band t={t} x={1070} y={840} w={360} h={104} text="₹2,000" cutR />
        <Price t={t} a={two - 0.2} b={be + 0.4} x={960} y={330} s={92} c={CORAL} r={-4}>₹0</Price>
        <Cross t={t} a={two + 0.35} b={be + 0.4} x={1040} y={270} s={46} />
        <Who t={t} id="stunned" x={640} y={1300} h={980} mood="shock" lx={0.9} ly={kf(t, [[cl0, -0.1], [cl0 + 0.6, 0.5]])} a={-1} />
      </Set>
    );
  };
  const B = () => {
    const v = cam(t, [[be - 0.4, 1240, 620, 1.62], [gr + 0.2, 960, 600, 1.03], [ha - 0.2, 960, 600, 1.05], [ha + 0.3, 1230, 560, 1.7], [LE(4) + 1, 1230, 550, 1.85]]),
      come = (a: number, x: number) => mix(-420, x, pr(t, a, a + 0.75, eo)),
      peek = pr(t, ha - 0.35, ha + 0.05, back);
    const uq = come(be + 0.1, 740),
      gq = come(qu - 0.1, 520);
    return (
      <Set id="counter" v={v}>
        <Who t={t} id="scan" x={1560} y={1080} h={640} mood="think" lx={-0.8} ly={-0.2} shade={false} />
        <Below id="counter" y={748} />
        <Bag t={t} x={1300} y={772} s={0.92} open={0.1 + 0.7 * peek}>
          {peek > 0 && <Ticket t={t} x={-58} y={-196 - 78 * peek} s={0.56} c="coral" sit mood="think" side={-1} arms={0.55 + 0.35 * Math.abs(sn(t, 1))} />}
          {peek > 0 && <Ticket t={t} x={26} y={-196 - 78 * peek} s={0.56} c="blue" sit mood="think" arms={0.55 + 0.35 * Math.abs(sn(t, 1, 0.2))} />}
        </Bag>
        <Who t={t} id="granny" x={gq} y={1092} h={590} flip mood="calm" lx={0.8} a={t < qu + 0.6 ? sn(t, 0.5) * 1.6 : 0} />
        <Who t={t} id="uncle" x={uq} y={1100} h={620} flip mood={t > gr ? 'worry' : 'calm'} lx={0.9} a={t < be + 0.8 ? sn(t, 0.5) * 1.6 : 0} seed={0.8} />
        <Who t={t} id="stunned" x={1010} y={1112} h={640} mood={t > ha - 0.4 ? 'think' : 'shock'} lx={0.9} />
        {[0, 1, 2].map((i) => (
          <Trolley key={i} t={t} x={come(gr - 0.5 + i * 0.3, 190 - i * 200)} y={1104 + (i % 2) * 6} s={0.78} len={210} load={3} run={come(gr - 0.5 + i * 0.3, 190 - i * 200)} />
        ))}
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="e" list={[{a: 0, el: A}, {a: be - 0.2, el: B, k: 'push'}]} />
    </g>
  );
};

/* 5  a percentage is never alone */
const PX = 0.16,
  RX = 210; // the ribbon on the long table: pixels for one rupee, and where it starts
const S5: React.FC<T> = ({t}) => {
  const al = wd(5, 'alone'),
    aw = wd(5, 'always'),
    of = wd(5, 'something'),
    pc = wd(5, 'Percent'),
    hu = wd(5, 'hundred'),
    qn = wd(5, 'question'),
    ask = wd(5, 'ask'),
    fi = wd(5, 'Fifty'),
    wh = wd(5, 'what');
  const A = () => {
    const v = cam(t, [[al - 1.6, 960, 760, 1.3], [al + 0.4, 970, 830, 1.95], [aw + 0.2, 1010, 760, 1.6], [of + 0.8, 1040, 830, 2]]),
      d = pr(t, al + 0.1, of - 0.1, eio),
      on = t > of - 0.1,
      tx = mix(1420, 1206, d) + sn(t, 1.6) * 26 * (1 - d),
      ty = mix(-60, 862, d);
    return (
      <Set id="ribbons" v={v}>
        <g opacity={1 - pr(t, of - 0.3, of + 0.2)} transform={`translate(${958 + sn(t, 4) * 6} 742)`}>
          <path d="M-78 24Q-104 22 -100 -4Q-94 -26 -66 -22Q-58 -56 -20 -52Q6 -76 38 -50Q72 -52 76 -20Q106 -18 100 8Q96 26 72 24Z" fill="#dfeaf2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {[0, 1, 2, 3, 4].map((i) => {
            const q = (t * 1.5 + i * 0.37) % 1;
            return <path key={i} d={`M${-60 + i * 30} ${36 + q * 60}l-4 14`} stroke="#5aa2d8" strokeWidth={5} strokeLinecap="round" opacity={1 - q} />;
          })}
        </g>
        <Ticket t={t} x={960} y={990 - hop(t, of, 0.4, 36)} s={1.05} c="coral" num={on ? '50%' : ''} tag={on ? 'of something' : null} at={[232, -100]} sit={!on} mood={on ? 'joy' : t > al + 0.5 ? 'shock' : 'sad'} look={t > al + 0.5 ? 1 : 0} arms={on ? [0.2, 0.55] : 0} />
        {!on && (
          <g transform={`rotate(${sn(t, 1.6, 0.2) * 7} ${tx} ${ty - 200})`}>
            <path d={`M${tx - 86} ${ty - 128}L${tx} ${ty}M${tx + 86} ${ty - 128}L${tx} ${ty}M${tx} ${ty - 140}V${ty}`} stroke={INK} strokeWidth={4} />
            <path d={`M${tx - 96} ${ty - 124}Q${tx - 90} ${ty - 226} ${tx} ${ty - 228}Q${tx + 90} ${ty - 226} ${tx + 96} ${ty - 124}Q${tx + 66} ${ty - 146} ${tx + 34} ${ty - 126}Q${tx} ${ty - 150} ${tx - 34} ${ty - 126}Q${tx - 66} ${ty - 146} ${tx - 96} ${ty - 124}Z`} fill="url(#qlemon)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M${tx - 34} ${ty - 126}Q${tx - 34} ${ty - 206} ${tx} ${ty - 228}Q${tx + 34} ${ty - 206} ${tx + 34} ${ty - 126}Q${tx} ${ty - 150} ${tx - 34} ${ty - 126}Z`} fill="#fff" stroke={INK} strokeWidth={4} />
            <OfTag t={t} x={tx} y={ty} text="of something" s={1.05} />
          </g>
        )}
        <Sparks t={t} n={on ? 9 : 0} x={800} y={760} w={440} h={220} c="#fffbe0" r={18} />
      </Set>
    );
  };
  const B = () => {
    const v = cam(t, [[pc - 0.4, 960, 620, 1.08], [hu, 880, 640, 1.2], [qn, 960, 640, 1.16]]),
      gone = pr(t, hu + 1.35, hu + 1.8, ei),
      inn = pr(t, hu + 0.55, hu + 1.05, eo),
      half = pr(t, hu - 0.1, hu + 0.3);
    return (
      <Set id="ribbons" v={v}>
        <Card x={634} y={640} w={650} h={640} c="#fffaf0" />
        {[...Array(100)].map((_, i) => {
          const c = i % 10,
            r = Math.floor(i / 10),
            a = pc - 0.1 + (c + r) * 0.055,
            k = -Math.cos(pr(t, a, a + 0.3, eio) * Math.PI),
            red = r >= 5 && t > hu - 0.15 + (r - 5) * 0.09 + c * 0.02;
          return <Spool key={i} x={634 + (c - 4.5) * 61} y={640 + (r - 4.5) * 60} r={26 * (red ? 1 + hop(t, hu - 0.15 + (r - 5) * 0.09 + c * 0.02, 0.24, 0.25) : 1)} c={red ? 'coral' : 'ivory'} k={k} />;
        })}
        <g opacity={half}>
          <path d="M978 646H1006V938H978" stroke={CORAL} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Price t={t} a={hu - 0.05} x={1270} y={722} s={80} c={CORAL}>50 out of</Price>
        <Price t={t} a={hu + 0.15} x={1270} y={870} s={80} c={CORAL}>every 100</Price>
        <Ticket t={t} x={1210} y={620} s={popIn(t, pc + 0.35) * 1.5} c="coral" tag="of 100" mood={t > hu ? 'joy' : 'smile'} arms={t > hu ? 0.9 : 0.1} look={-1} />
        <rect x={1060} y={618} width={420} height={18} rx={8} fill="url(#qbrass)" stroke={INK} strokeWidth={4} opacity={cl(popIn(t, pc + 0.3))} />
        <Spool x={mix(1760, 1080, inn) + gone * 900} y={962} r={30} c="ivory" />
      </Set>
    );
  };
  const C = () => {
    const v = cam(t, [[qn - 0.6, 960, 540, 1.05], [LE(5) + 0.8, 960, 520, 1.2]]),
      turn = pr(t, qn - 0.05, qn + 0.45, eio),
      big = mix(3.3, 4.7, pr(t, wh - 0.35, wh + 0.1, back)),
      s1 = popIn(t, ask - 0.5),
      s2 = popIn(t, ask + 0.1);
    return (
      <Set id="ribbons_blur" v={v}>
        <Rays x={960} y={560} n={18} r={1300} c="#fffbe0" o={0.5} a={t * 7} />
        <g transform={`translate(480 ${310 + sn(t, 3) * 8}) scale(${s1 * 0.52}) rotate(-5) translate(-958 -246)`}>
          <rect x={492} y={122} width={932} height={250} rx={18} fill="#fff8ea" stroke={INK} strokeWidth={9} />
          <rect x={508} y={138} width={900} height={218} rx={12} fill="none" stroke="#e7b64c" strokeWidth={16} />
          <Sign t={t} />
          <OfTag t={t} x={1350} y={356} text="of ?" s={1.9} from={[1330, 300]} swing={2} />
        </g>
        <g transform={`translate(1520 ${290 + sn(t, 3, 0.4) * 8}) scale(${s2})`}>
          <Member x={0} y={0} s={1.25} flip={1} a={5} />
          <OfTag t={t} x={150} y={120} text="of ?" s={1} from={[140, 96]} swing={2} />
        </g>
        <Sparks t={t} n={14} x={420} y={250} w={1100} h={640} c="#fff" r={26} />
        <path d={`M960 -60V${mix(420, 330, pr(t, wh - 0.35, wh))}`} stroke={INK} strokeWidth={12} />
        <OfTag t={t} x={960} y={mix(440, 356, pr(t, wh - 0.35, wh))} s={big} text="of ?" turn={turn} swing={0.9} />
        <Ticket t={t} x={420} y={944} s={1.5 * popIn(t, fi - 0.2)} c="coral" tag="of ?" look={1} mood="think" arms={[0.1, 0.9]} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="f" list={[{a: 0, el: A}, {a: pc - 0.35, el: B, k: 'push'}, {a: qn - 0.35, el: C, x: 960, y: 540, c: '#ffe27a'}]} />
    </g>
  );
};

/* 6  of eight thousand, then of four thousand */
const S6: React.FC<T> = ({t}) => {
  const fi = wd(6, 'first'),
    e1 = wd(6, 'eight'),
    but = wd(6, 'But'),
    no = wd(6, 'not'),
    e2 = wd(6, 'eight', 2),
    f1 = wd(6, 'four'),
    se = wd(6, 'second'),
    f2 = wd(6, 'four', 2),
    same = wd(6, 'Same'),
    sm = wd(6, 'smaller'),
    cut1 = but - 0.12,
    cut2 = f2 + 0.34,
    snap = f1 - 0.05,
    Y = 560,
    H = 120,
    m1 = RX + 4000 * PX,
    m2 = RX + 2000 * PX;
  const v = cam(t, [[fi - 1, 960, 640, 1.05], [e1, 960, 660, 1.06], [but + 0.4, 960, 680, 1.08], [snap - 0.5, 940, 680, 1.1], [snap + 0.4, 820, 700, 1.3], [se + 0.4, 960, 640, 1.06], [cut2 - 0.3, 900, 660, 1.14], [same, 960, 640, 1.05], [LE(6) + 1, 900, 680, 1.12]]);
  const up = pr(t, same - 0.45, same + 0.1, eio),
    big = t < se + 0.62; // he has come with the scissors for the big ribbon
  const cardX = kf(t, [[se + 0.6, m2 + 250], [cut2 - 0.4, m2 + 78]]),
    cardY = mix(-120, Y - 58, pr(t, se - 0.4, se + 0.05, ei)) - hop(t, se + 0.05, 0.25, 24);
  return (
    <g>
      <Paint />
      <Set id="ribbons" v={v}>
        <Rig t={t} x={RX} y={Y} px={PX} start={8000} roll={fi - 0.45} clip={e1 - 0.35} steps={[{cut: cut1, to: 4000, snap, gone: same - 0.45}, {cut: cut2, to: 2000, gone: same - 0.45}]} floor={1010} h={H} tagS={1.1} fade={0.01} />
        <Price t={t} a={no - 0.1} b={snap + 0.2} x={RX + 6000 * PX} y={Y + 60} s={64} c="#8b98a8">₹8,000</Price>
        <Cross t={t} a={e2 - 0.05} b={snap + 0.1} x={RX + 6000 * PX + 150} y={Y + 8} s={44} />
        <Ticket t={t} x={kf(t, [[fi - 0.6, 1960], [fi + 0.5, 1330], [e1 + 0.2, 1330], [cut1 - 0.35, m1 + 80], [snap - 0.75, m1 + 80], [snap - 0.35, 1130], [same - 0.55, 1130], [same - 0.05, 1500]])} y={kf(t, [[e1 - 0.2, 1010], [e1 + 0.15, Y - 58], [snap - 0.75, Y - 58], [snap - 0.35, 1010 - H + 4], [same - 0.5, 1010 - H + 4], [same - 0.1, 1016]])} s={1.12} c="coral" side={t > snap - 0.75 ? -1 : 1} tag="of ₹8,000" go={t < fi + 0.5 || (t > e1 + 0.2 && t < cut1 - 0.35) ? 1 : 0} mood={t > snap - 0.6 && t < snap + 0.6 ? 'shock' : t > cut1 ? 'joy' : 'sly'} look={-1} arms={t > cut1 - 0.35 && t < cut1 + 0.4 ? 0.9 : 0.12} />
        <SnipAt t={t} cut={cut1} x={m1} y={Y + H + 112} s={0.95} />
        {t > se - 0.5 && (
          <g>
            <Ticket t={t} x={cardX} y={cardY} s={1.12} c="blue" tag="of ₹4,000" go={t > se + 0.6 && t < cut2 - 0.4 ? 1 : 0} mood={t > cut2 ? 'joy' : big ? (t > se + 0.25 ? 'shock' : 'sly') : 'sly'} look={-1} arms={big ? [0.1, 0.1] : [0.9, 0.12]} seed={0.4} />
            {big && <Scissors x={cardX - 200} y={cardY - 60} s={1.2} open={0.35 + 0.2 * sn(t, 0.7)} a={-26} />}
            <Poof t={t} a={se + 0.55} x={cardX - 200} y={Y - 130} r={120} c="#fff" />
          </g>
        )}
        <SnipAt t={t} cut={cut2} x={m2} y={Y + H + 86} s={0.72} />
        {up > 0 && (
          <g>
            <g>
              <Band t={t} x={mix(m1 + 20, RX, up)} y={mix(1010 - H, 730, up)} w={4000 * PX} h={104} c="pale" text="−₹4,000" cutL />
              <Band t={t} x={mix(m2 + 20, RX, up)} y={mix(1010 - H, 866, up)} w={2000 * PX} h={104} c="pale" text="−₹2,000" cutL cutR />
            </g>
            <Price t={t} a={same + 0.05} x={RX + 4000 * PX + 262} y={782} s={52}>50% of ₹8,000</Price>
            <Price t={t} a={same + 0.4} x={RX + 2000 * PX + 262} y={918} s={52}>50% of ₹4,000</Price>
          </g>
        )}
        <Who t={t} id="point" x={1716 + (1 - pr(t, se - 0.2, se + 0.35, eo)) * 520} y={1330} h={800} flip mood={t > sm - 0.2 ? 'proud' : t > same - 0.2 ? 'happy' : t > cut2 ? 'shock' : 'think'} lx={-0.8} ly={0.5} o={t > se - 0.3 ? 1 : 0} />
        <Pop t={t} a={sm - 0.1} x={1180} y={262} s={100} c="#fff" edge={CORAL}>SMALLER WHOLE</Pop>
        <Pop t={t} a={same - 0.05} b={sm - 0.1} x={1180} y={262} s={100} c="#fff" edge={NAVY}>SAME PERCENT</Pop>
      </Set>
    </g>
  );
};

/* 7  half of a pizza, half of what is left */
const S7: React.FC<T> = ({t}) => {
  const h1 = wd(7, 'half'),
    pz = wd(7, 'pizza'),
    h2 = wd(7, 'half', 2),
    ag = wd(7, 'again'),
    ni = wd(7, 'night'),
    on = wd(7, 'On'),
    pa = wd(7, 'paper'),
    cr = wd(7, 'crumb'),
    shp = wd(7, 'shop'),
    mo = wd(7, 'money');
  const c1 = pz + 0.35,
    cuts = [c1, h2 + 0.3, ag + 0.1, ag + 0.7, ag + 1.15, ag + 1.5];
  const A = () => {
    const v = cam(t, [[h1 - 1, 960, 640, 1.08], [pz + 0.2, 960, 760, 1.5], [h2 + 0.5, 960, 780, 1.62]]),
      d = pr(t, h1 - 0.6, h1 - 0.15, ei),
      away = pr(t, c1 + 0.1, c1 + 0.75, eio);
    return (
      <Set id="cafe" v={v}>
        <Shade x={960} y={962} w={330 * d} />
        <g transform={`translate(0 ${mix(-760, 0, d) - hop(t, h1 - 0.15, 0.25, 26)})`}>
          {t < c1 ? (
            <Pizza x={960} y={930} r={300} part={1} f={0.36} a={0} />
          ) : (
            <g>
              <Pizza x={960} y={930} r={300} part={0.5} f={0.36} a={0} />
              <g transform={`translate(${away * 900} ${-Math.sin(away * Math.PI) * 60})`}>
                <Pizza x={960} y={930} r={300} part={0.5} f={0.36} a={180} />
              </g>
            </g>
          )}
        </g>
        {t > c1 - 0.55 && t < c1 + 0.35 && <g transform={`translate(${mix(560, 1360, pr(t, c1 - 0.3, c1 + 0.05, eio))} 905)`}><Scissors x={0} y={0} s={0.9} a={80} open={0.4 + 0.4 * sn(t, 0.16)} /></g>}
        <Price t={t} a={c1 + 0.2} x={960} y={700} s={50} c={CORAL}>half of the pizza</Price>
      </Set>
    );
  };
  const B = () => {
    const v = cam(t, [[h2 - 0.4, 960, 540, 1.12], [ag, 900, 560, 1.16], [on, 860, 600, 1.42]]);
    let part = 0.5;
    const lost: any[] = [];
    cuts.forEach((c, i) => {
      if (i === 0) return;
      if (t >= c) {
        const q = cl((t - c) / 0.55);
        part = Math.pow(0.5, i + 1);
        if (q < 1) lost.push({i, q, part});
      }
    });
    const sun = pr(t, ag + 0.2, on - 0.1, lin) * 2 + 0.25, // two nights go by
      nightish = Math.max(0, -Math.cos((sun - 0.25) * Math.PI * 2) * 0.5 + 0.5),
      sx = (k: number) => 980 - Math.cos((sun + k) * Math.PI * 2 - Math.PI / 2 - 0.4) * 760,
      sy = (k: number) => 520 - Math.sin((sun + k) * Math.PI * 2 - Math.PI / 2 + Math.PI / 2 + 0.5) * 460,
      R = 330;
    return (
      <g>
        <Set id="cafe" v={v}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#a58ad8" opacity={nightish * 0.3} />
          <Glow x={sx(0)} y={sy(0)} r={260} c="#fff0a0" o={0.8} />
          <circle cx={sx(0)} cy={sy(0)} r={74} fill="#ffd23a" stroke={INK} strokeWidth={5} />
          <Moon t={t} x={sx(0.5)} y={sy(0.5)} r={62} />
          {nightish > 0.4 && <Sparks t={t} n={16} x={560} y={40} w={900} h={360} c="#fff" r={18} />}
          <ellipse cx={860} cy={700} rx={500} ry={452} fill="#8a7a94" opacity={0.25} />
          <circle cx={860} cy={650} r={440} fill="#fffaf2" stroke={INK} strokeWidth={7} />
          <circle cx={860} cy={650} r={424} fill="none" stroke="#e7b64c" strokeWidth={14} />
          <circle cx={860} cy={650} r={R} fill="none" stroke={NAVY} strokeWidth={5} strokeDasharray="4 15" strokeLinecap="round" opacity={0.6} />
          <Pizza x={860} y={650} r={R} part={part} a={-90} />
          {lost.map((l) => {
            const mid = ((l.part * 1.5 * 360 - 90) * Math.PI) / 180;
            return (
              <g key={l.i} opacity={1 - l.q} transform={`translate(${Math.cos(mid) * l.q * 300} ${Math.sin(mid) * l.q * 300})`}>
                <Pizza x={860} y={650} r={R} part={l.part} a={-90 + l.part * 360} />
              </g>
            );
          })}
          <Price t={t} a={h2 - 0.2} x={860} y={650 + 250} s={56} c={CORAL}>half of what is left</Price>
          <g transform="translate(1440 760)">
            <circle r={128} fill="url(#qbrass)" stroke={INK} strokeWidth={7} />
            <circle r={104} fill="#fffaf2" stroke={INK} strokeWidth={5} />
            {[...Array(12)].map((_, i) => (
              <path key={i} d="M0 -92V-78" stroke={INK} strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" transform={`rotate(${i * 30})`} />
            ))}
            <path d="M0 0V-52" stroke={INK} strokeWidth={11} strokeLinecap="round" transform={`rotate(${sun * 720})`} />
            <path d="M0 0V-78" stroke={CORAL} strokeWidth={7} strokeLinecap="round" transform={`rotate(${sun * 8640})`} />
            <circle r={10} fill={INK} />
          </g>
        </Set>
      </g>
    );
  };
  const D = () => {
    const v = cam(t, [[on - 0.5, 960, 860, 1.5], [cr, 960, 900, 1.62], [LE(7) + 1, 1000, 880, 1.5]]),
      lean = pr(t, shp - 0.4, shp + 0.15, eo),
      beep = t > mo ? 1 - cl((t - mo) / 0.6) : 0,
      R = 500 + sn(t, 3) * 6;
    return (
      <g>
        <rect width={1920} height={1080} fill="#fff3d6" />
        {[...Array(26)].map((_, i) => (
          <path key={i} d={`M${i * 90 - 240} 1080L${i * 90 + 60} 0`} stroke="#fbe3ac" strokeWidth={26} />
        ))}
        <circle cx={960} cy={540} r={R + 66} fill="url(#qnavy)" stroke={INK} strokeWidth={8} />
        <circle cx={960} cy={540} r={R + 30} fill="url(#qbrass)" stroke={INK} strokeWidth={7} />
        <clipPath id="eyepiece">
          <circle cx={960} cy={540} r={R} />
        </clipPath>
        <g clipPath="url(#eyepiece)">
          <Set id="cafe" v={v}>
            <g transform="translate(900 936)">
              <Shade x={0} y={0} w={150} />
              <path d={`M-118 -6Q-132 -74 -70 -96Q-52 -142 2 -132Q58 -146 78 -98Q128 -74 112 -10Q0 14 -118 -6Z`} fill="#eeb05a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <path d="M-92 -20Q-104 -66 -58 -80M10 -118Q48 -124 58 -92" stroke="#fbd998" strokeWidth={10} strokeLinecap="round" fill="none" />
              <path d="M-80 -8Q0 8 90 -14Q60 -30 0 -26Q-60 -26 -80 -8Z" fill="#c97f32" />
              {[-1, 1].map((d) => (
                <g key={d}>
                  <ellipse cx={d * 27} cy={-70} rx={13} ry={16} fill="#fff" stroke={INK} strokeWidth={4} />
                  <circle cx={d * 27 + 4 * lean} cy={-68} r={7} fill={INK} />
                  <path d={`M${d * 27 - 13} -78h26`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
                </g>
              ))}
              <path d="M-11 -42Q0 -33 11 -42" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
              <path d="M96 -96Q120 -92 128 -76" stroke={INK} strokeWidth={4} fill="none" />
            </g>
            <Price t={t} a={cr - 0.1} x={1050} y={800} s={34} c={t > mo ? '#2f7d5b' : CORAL}>{t > mo ? 'please pay' : 'not free'}</Price>
            <g transform={`translate(${(1 - lean) * 460} 0)`}>
              <Who t={t} id="scan" x={1480} y={1370} h={930} mood={t > mo ? 'smile' : 'calm'} lx={-0.6} ly={0.8} shade={false} />
              <Scanner x={hand('scan', 1480, 1370, 930, 40, 540)[0]} y={hand('scan', 1480, 1370, 930, 40, 540)[1]} s={0.8} a={6} on={beep} />
            </g>
          </Set>
        </g>
        <path d={`M560 300A${R} ${R} 0 0 1 760 120`} stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.7} />
        <Price t={t} a={pa + 0.3} x={960} y={1022} s={34}>On paper. A real pizza runs out.</Price>
        {beep > 0 && <Pop t={t} a={mo} b={mo + 0.7} x={1190} y={330} s={84} c="#fff" edge={CORAL}>BEEP</Pop>}
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="g" list={[{a: 0, el: A}, {a: h2 - 0.25, el: B, x: 960, y: 800, c: '#fffaf2'}, {a: on - 0.35, el: D, x: 860, y: 600, c: '#e7b64c'}]} />
    </g>
  );
};

/* 8  multiply what is left */
const S8: React.FC<T> = ({t}) => {
  const no = wd(8, 'not'),
    add = wd(8, 'add'),
    di = wd(8, 'discounts'),
    mu = wd(8, 'Multiply'),
    h1 = wd(8, 'half'),
    h2 = wd(8, 'half', 2),
    q = wd(8, 'quarter'),
    full = wd(8, 'full'),
    tf = wd(8, 'twenty-five'),
    so = wd(8, 'So', 2),
    sf = wd(8, 'seventy-five'),
    ve = wd(8, 'Very'),
    fr = wd(8, 'Not', 2);
  const A = () => {
    const v = cam(t, [[no - 1, 960, 520, 1.3], [di, 960, 500, 1.4]]),
      climb = pr(t, add - 0.95, add - 0.35, eio),
      fall = pr(t, add + 0.35, add + 0.85, ei),
      wob = climb >= 1 ? sn(t, 0.42) * 7 * (1 - fall) : 0;
    return (
      <Set id="counter" v={v}>
        <path d="M640 262H1290" stroke={NAVY} strokeWidth={7} strokeDasharray="5 16" strokeLinecap="round" />
        <g transform="translate(700 262)">
          <rect x={-118} y={-52} width={236} height={104} rx={20} fill="#fff" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={28} s={80} c={CORAL}>100%</Txt>
          <OfTag t={t} x={-190} y={-26} text="of ?" s={1.05} from={[-112, -34]} />
        </g>
        <g transform={`rotate(${wob} 960 770)`}>
          <Ticket t={t} x={960} y={770} s={1.5} c="coral" tag="of ?" side={-1} mood={fall > 0 ? 'shock' : climb >= 1 ? 'think' : 'sly'} arms={climb > 0.2 ? 0.95 : 0.1} />
          <Ticket t={t} x={mix(mix(1240, 960, climb), 1150, fall)} y={mix(mix(770, 536, climb) - Math.sin(climb * Math.PI) * 170, 680, fall)} s={1.5} c="blue" tag="of ?" a={fall * 90} mood={fall > 0 ? 'shock' : 'sly'} arms={climb >= 1 ? 1 : 0.4} go={climb < 0.1 ? 1 : 0} />
        </g>
        <g transform={`translate(1450 400) scale(${popIn(t, add - 0.1)}) rotate(${sn(t, 1) * 5})`}>
          <path d="M-20 -78H20V-20H78V20H20V78H-20V20H-78V-20H-20Z" fill="url(#qlemon)" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        </g>
        <Cross t={t} a={add + 0.45} x={1514} y={340} s={56} />
      </Set>
    );
  };
  const W = 8000 * PX,
    Y = 560,
    H = 150;
  const B = () => {
    const v = cam(t, [[mu - 0.7, 960, 600, 1.06], [h1 + 0.4, 960, 600, 1.06], [q - 0.4, 930, 600, 1.12], [q + 0.1, 960, 620, 1.06], [tf + 0.2, 930, 640, 1.1], [so, 960, 630, 1.06], [sf + 0.3, 980, 640, 1.1]]),
      f1 = pr(t, h1 - 0.1, h1 + 0.4, eio),
      f2 = pr(t, h2 - 0.05, h2 + 0.45, eio),
      un = pr(t, q - 0.35, q + 0.05, eo),
      open = t > q - 0.35,
      off = pr(t, sf - 0.25, sf + 0.5, eio);
    const Flap = ({x, w, k}: {x: number; w: number; k: number}) => {
      const c = Math.cos(k * Math.PI);
      return (
        <g transform={`translate(${x} ${Y - Math.sin(k * Math.PI) * 60 - (k >= 1 ? 7 : 0)}) skewY(${-Math.sin(k * Math.PI) * 9 * Math.sign(c || 1)}) scale(${Math.abs(c) < 0.03 ? 0.03 : c} 1)`}>
          <Band t={t} x={0} y={0} w={w} h={H} />
        </g>
      );
    };
    return (
      <Set id="ribbons" v={v}>
        <Tape t={t} x={RX} y={Y - 62} w={W * pr(t, mu - 0.2, mu + 0.3, eo)} h={46} tag={t > mu + 0.3 ? 'of ₹8,000' : undefined} tagS={1.1} />
        {!open && (
          <g>
            <rect x={RX} y={Y} width={W} height={H} rx={4} fill="#fff" fillOpacity={0.25} stroke={NAVY} strokeWidth={4} strokeDasharray="5 13" strokeLinecap="round" opacity={0.7} />
            {f2 <= 0 && <Band t={t} x={RX} y={Y} w={W / 2} h={H} />}
            {f2 <= 0 && <Flap x={RX + W / 2} w={W / 2} k={f1} />}
            {f2 > 0 && <Band t={t} x={RX} y={Y} w={W / 4} h={H} />}
            {f2 > 0 && <Flap x={RX + W / 4} w={W / 4} k={f2} />}
          </g>
        )}
        {open &&
          [0, 1, 2, 3].map((i) => {
            const x = RX + mix(0, (i * W) / 4, un),
              roll = i ? cl(off * 1.6 - (3 - i) * 0.2) : 0;
            return roll >= 1 ? null : (
              <g key={i}>
                <Band t={t} x={x} y={Y} w={(W / 4) * (1 - roll) - (i < 3 ? 3 : 0)} h={H} c={i ? 'pale' : 'coral'} text={roll > 0 ? undefined : '₹2,000'} s={62} />
                {roll > 0 && (
                  <g transform={`translate(${x + (W / 4) * (1 - roll)} ${Y + H / 2})`}>
                    <ellipse rx={18 + roll * 16} ry={H * 0.56} fill="url(#qpale)" stroke={INK} strokeWidth={5} />
                    <ellipse rx={8 + roll * 6} ry={H * 0.3} fill="none" stroke={INK} strokeWidth={4} />
                  </g>
                )}
              </g>
            );
          })}
        {off > 0 && <rect x={RX + W / 4 + 4} y={Y} width={(W * 3) / 4 - 4} height={H} rx={4} fill="#fff" fillOpacity={0.35 * off} stroke={NAVY} strokeWidth={4} strokeDasharray="5 13" strokeLinecap="round" opacity={off} />}
        {off > 0.6 && <Txt x={RX + (W * 5) / 8} y={Y + H / 2 + 24} s={66} c={CORAL} o={(off - 0.6) / 0.4}>−₹6,000</Txt>}
        {t < h1 - 0.1 && <Price t={t} a={mu - 0.4} b={h1 - 0.05} x={RX + W / 2} y={Y + 76} s={72} c={CORAL}>₹8,000</Price>}
        <Card x={kf(t, [[h2 - 0.1, 950], [h2 + 0.2, 805], [q - 0.25, 805], [q, 930]])} y={350} w={kf(t, [[h2 - 0.1, 190], [h2 + 0.2, 420], [q - 0.25, 420], [q, 660]])} h={210} p={span(t, h1 - 0.1, tf - 0.15)} />
        <Frac x={t < h2 - 0.1 ? 950 : mix(950, 700, pr(t, h2 - 0.1, h2 + 0.2, eio))} y={350} s={88} a="1" b="2" c={CORAL} p={span(t, h1 - 0.05, tf - 0.15)} />
        <Txt x={808} y={382} s={92} c={NAVY} o={t > tf - 0.15 ? 0 : cl((t - h2) * 5)}>×</Txt>
        <Frac x={910} y={350} s={88} a="1" b="2" c="#3a7cb8" p={span(t, h2 - 0.05, tf - 0.15)} />
        <Txt x={1030} y={382} s={92} c={NAVY} o={t > tf - 0.15 ? 0 : cl((t - q + 0.15) * 5)}>=</Txt>
        <Frac x={1160} y={350} s={88} a="1" b="4" c={NAVY} p={span(t, q - 0.1, tf - 0.15)} />
        <path d={`M${RX + 6} ${Y + H + 18}V${Y + H + 42}H${RX + W / 4 - 8}V${Y + H + 18}`} stroke={CORAL} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={cl((t - q) * 5)} />
        <Price t={t} a={tf - 0.1} x={RX + 262} y={Y + H + 104} s={56} c={CORAL}>25% of ₹8,000</Price>
        <Price t={t} a={tf + 0.35} x={RX + 262} y={Y + H + 214} s={56}>YOU PAY ₹2,000</Price>
        <path d={`M${RX + W / 4 + 10} ${Y + H + 18}V${Y + H + 42}H${RX + W - 6}V${Y + H + 18}`} stroke="#3a7cb8" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={cl((t - sf + 0.2) * 5)} />
        <Price t={t} a={sf - 0.1} x={1112} y={Y + H + 112} s={60} c="#3a7cb8">75% of ₹8,000 OFF</Price>
        <Ticket t={t} x={mix(1760, 1640, pr(t, mu - 0.4, mu + 0.1))} y={1030} s={1.25} c="blue" tag="of ₹4,000" side={-1} look={-1} mood={t > q ? 'joy' : 'think'} arms={t > q && t < q + 1 ? 0.9 : 0.1} />
      </Set>
    );
  };
  const D = () => {
    const v = cam(t, [[ve - 0.6, 980, 520, 1.1], [LE(8) + 1, 1020, 500, 1.26]]),
      got = t > fr - 0.25;
    return (
      <Set id="counter_blur" v={v}>
        <Bag t={t} x={1330} y={800} s={1.62} open={0.25 * pr(t, fr, fr + 0.5, back)} mood={t > fr + 0.2 ? 'happy' : 'sad'} />
        <Price t={t} a={0} x={1330} y={860} s={64} c={CORAL}>₹2,000</Price>
        {got ? <Who t={t} id="point" x={700} y={1330} h={1020} mood="proud" lx={0.4} ly={-0.4} a={-hop(t, fr - 0.25, 0.4, 3)} /> : <Who t={t} id="stunned" x={680} y={1330} h={1020} mood={t > ve + 0.2 ? 'smile' : 'think'} lx={0.9} ly={0.2} />}
        <Price t={t} a={ve - 0.05} b={fr - 0.2} x={1110} y={250} s={76} c="#3a7cb8">75% of ₹8,000 OFF</Price>
        <Pop t={t} a={fr - 0.05} x={1240} y={270} s={130} c="#fff" edge={CORAL}>NOT FREE</Pop>
        {got && <Sparks t={t} n={8} x={860} y={300} w={300} h={260} c="#fffbe0" r={26} />}
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="h" list={[{a: 0, el: A}, {a: mu - 0.4, el: B, k: 'push'}, {a: ve - 0.3, el: D, x: 1330, y: 640, c: '#ecd3a4'}]} />
    </g>
  );
};

/* 9  the lamp has its own label */
const LampLabel: React.FC<{t: number; x: number; y: number; s?: number; flip: number}> = ({x, y, s = 1, flip}) => {
  const k = -Math.cos(flip * Math.PI);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (Math.abs(k) < 0.05 ? 0.05 : k)} ${s})`}>
      <rect x={-190} y={-92} width={380} height={184} rx={20} fill={k > 0 ? '#fff' : '#f3dcae'} stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={-72} r={9} fill={INK} />
      {k <= 0 && (
        <g transform="scale(-1 1)">
          <Txt x={0} y={4} s={44} c={INK}>MOON LAMP</Txt>
          <Txt x={0} y={62} s={52} c="#b8780a">₹1,000</Txt>
        </g>
      )}
      {k > 0 && (
        <g>
          <Txt x={-98} y={12} s={64} c="#b8780a">40%</Txt>
          <Txt x={0} y={10} s={56} c={INK}>+</Txt>
          <Txt x={98} y={12} s={64} c="#6d4fb0">10%</Txt>
          <Txt x={-98} y={62} s={36} c="#b8351f">of ?</Txt>
          <Txt x={98} y={62} s={36} c="#b8351f">of ?</Txt>
        </g>
      )}
    </g>
  );
};
const S9: React.FC<T> = ({t}) => {
  const qk = wd(9, 'quick'),
    ho = wd(9, 'holds'),
    la = wd(9, 'lamp'),
    lb = wd(9, 'label'),
    fo = wd(9, 'Forty'),
    te = wd(9, 'ten'),
    so = wd(9, 'So'),
    fi = wd(9, 'fifty'),
    tell = wd(9, 'tell'),
    ca = wd(9, 'cashier'),
    en = wd(9, 'enjoy');
  const A = () => {
    const v = cam(t, [[qk - 0.6, 780, 520, 1.1], [lb, 900, 520, 1.2], [te, 1010, 540, 1.08], [so + 0.5, 1040, 560, 1.1]]),
      gx = 480,
      gy = 1360,
      gh = 1040,
      [px, py] = hand('hold', gx, gy, gh, 546, 366),
      up = pr(t, ho - 0.35, la + 0.2, eo),
      my = mix(1240, py - 116, up) ,
      slip = pr(t, te + 0.75, te + 1.05, eio) * (1 - pr(t, te + 1.3, te + 1.6, ei));
    return (
      <Set id="counter_blur" v={v}>
        <Glow x={px} y={my} r={620} c="#fff3b8" o={0.6 * up} />
        {t < fo + 0.1 && <Bag t={t} x={1470 + pr(t, fo - 0.4, fo + 0.1, ei) * 700} y={800} s={1.3} open={0} mood="happy" />}
        {t < ho - 0.3 ? <Who t={t} id="proud" x={560} y={gy - hop(t, qk - 0.1, 0.35, 26)} h={gh} mood="sly" lx={0.9} /> : <Who t={t} id="hold" x={gx} y={gy} h={gh} mood={t > lb ? 'sly' : 'happy'} lx={0.9} ly={t > lb ? 0 : -0.2} talk={t > fo - 0.05 && t < so + 0.6} />}
        <Moon t={t} x={px} y={my} r={128} face={t > lb ? 'smile' : 'sleep'} />
        <path d={`M${px + 90} ${my + 88}Q${px + 150} ${my + 90} ${px + 190} ${my + 100}`} stroke={INK} strokeWidth={5} fill="none" opacity={t < fo - 0.12 ? up : 0} />
        {t > la && t < fo - 0.12 && <LampLabel t={t} x={px + 190} y={my + 166} s={mix(0.7, 0.92, pr(t, lb - 0.3, lb))} flip={pr(t, lb - 0.2, lb + 0.25, eio)} />}
        {t > fo - 0.25 && <Ticket t={t} x={1320} y={800 - hop(t, fo - 0.25, 0.5, 150)} s={1.72} c="lemon" num="40%" look={-1} mood={slip > 0.2 ? 'shock' : 'smile'} arms={[0.1, 0.3]} p={popIn(t, fo - 0.25)} side={-1} />}
        {t > te - 0.25 && <Ticket t={t} x={mix(1600, 1400, slip)} y={800 - hop(t, te - 0.25, 0.5, 150) - slip * 250} s={1.42} c="lilac" num="10%" look={-1} mood="sly" arms={slip > 0.1 ? 0.95 : [0.3, 0.1]} p={popIn(t, te - 0.25)} />}
        <Sparks t={t} n={t > la ? 10 : 0} x={px - 260} y={my - 260} w={520} h={420} c="#fffbe0" r={26} />
      </Set>
    );
  };
  const B = () => {
    const v = cam(t, [[fi - 0.6, 900, 600, 1.24], [tell, 1040, 580, 1.34], [ca, 1120, 570, 1.42], [en + 0.4, 1240, 520, 1.9]]),
      lean = pr(t, fi - 0.1, fi + 0.7, eo);
    return (
      <Set id="counter" v={v}>
        <Who t={t} id="folded" x={1330} y={1110} h={690} flip mood={t > en - 0.1 ? 'laugh' : t > ca ? 'sly' : 'calm'} lx={-0.8} ly={0.1} talk={t > tell - 0.35 && t < ca - 0.1} shade={false} />
        <Below id="counter" y={748} />
        <Moon t={t} x={1070} y={662} r={76} base face="smile" />
        <Who t={t} id="granny" x={mix(180, 300, lean)} y={1096} h={600} flip mood="think" lx={0.9} a={lean * 3} />
        <Who t={t} id="uncle" x={mix(420, 530, lean)} y={1104} h={630} flip mood="calm" lx={0.9} a={lean * 3} seed={0.8} />
        <Who t={t} id="proud" x={830} y={1122} h={690} mood="sly" lx={1} ly={0} />
        <Price t={t} a={fi - 0.15} b={tell - 0.1} x={850} y={320} s={52} c={CORAL}>40% + 10% = 50% ?</Price>
        {t < tell - 0.1 && <OfTag t={t} x={1180} y={352} text="of ?" s={1.1 * span(t, fi, tell - 0.1)} from={[1118, 340]} />}
        <Price t={t} a={tell - 0.25} b={ca + 0.3} x={1500} y={268} s={54} c={NAVY}>You tell me.</Price>
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="i" list={[{a: 0, el: A}, {a: fi - 0.35, el: B, x: 900, y: 500, c: '#fcd444'}]} />
    </g>
  );
};

/* 10  one thousand, six hundred, five hundred and forty */
const PL = 1.28; // the lamp's ribbon: pixels for one rupee
const S10: React.FC<T> = ({t}) => {
  const la = wd(10, 'lamp'),
    th = wd(10, 'thousand'),
    off = wd(10, 'off'),
    lv = wd(10, 'leaves'),
    ten = wd(10, 'Ten'),
    s2 = wd(10, 'six', 2),
    si = wd(10, 'sixty'),
    pays = wd(10, 'pays'),
    fv = wd(10, 'five'),
    fs = wd(10, 'forty-six'),
    nf = wd(10, 'not'),
    cut1 = off + 0.02,
    snap = ten + 0.1,
    cut2 = si - 0.02,
    Y = 560,
    H = 124,
    FL = 1026,
    m1 = RX + 600 * PL,
    m2 = RX + 540 * PL,
    lie = pr(t, fs - 0.75, fs - 0.15, eio);
  const v = cam(t, [[la - 0.8, 960, 420, 1.12], [th, 960, 600, 1.05], [cut1, 960, 610, 1.08], [snap, 860, 640, 1.2], [cut2 - 0.3, 960, 640, 1.56], [cut2 + 0.5, 940, 660, 1.5], [fv, 820, 620, 1.24], [fs - 0.3, 960, 640, 1.05], [LE(10) + 1, 930, 660, 1.14]]);
  const Y2 = 846,
    half = RX + 500 * PL;
  return (
    <g>
      <Paint />
      <Set id="lamps" v={v}>
        <Moon t={t} x={560} y={290} r={88} cord={420} face={t > fv ? 'smile' : 'sleep'} />
        <Rig t={t} x={RX} y={Y} px={PL} start={1000} roll={la - 0.1} clip={th + 0.35} c="lemon" steps={[{cut: cut1, to: 600, snap, gone: fs - 0.75}, {cut: cut2, to: 540, gone: fs - 0.75}]} floor={FL} h={H} tagS={1.1} fade={0.01} />
        <Ticket t={t} x={kf(t, [[th + 1.2, 1180], [cut1 - 0.35, m1 + 84], [snap - 0.6, m1 + 84], [snap - 0.25, 1180], [fs - 0.8, 1180], [fs + 0.35, 2250]])} y={kf(t, [[th + 0.7, -140], [th + 1.05, Y - 58], [snap - 0.6, Y - 58], [snap - 0.25, FL - H + 4], [fs - 0.75, FL - H + 4], [fs - 0.2, 1040]])} s={1.12} c="lemon" num="40%" tag="of ₹1,000" go={t < cut1 - 0.35 || t > fs - 0.9 ? 1.5 : 0} mood={t > cut1 ? 'joy' : 'sly'} look={-1} arms={t > cut1 - 0.35 && t < cut1 + 0.4 ? 0.9 : t > fs ? [0.9, 0.1] : 0.12} />
        <SnipAt t={t} cut={cut1} x={m1} y={Y + H + 112} s={0.95} />
        {t > ten - 0.1 && t < fs - 0.6 && <Ticket t={t} x={kf(t, [[ten, 1100], [s2 + 0.2, m2 + 60]])} y={mix(-100, Y - 58, pr(t, ten - 0.1, ten + 0.3, ei))} s={0.9} c="lilac" num="10%" tag="of ₹600" go={t > ten + 0.3 && t < s2 + 0.2 ? 1 : 0} mood={t > cut2 ? 'joy' : 'sly'} look={-1} arms={t > s2 && t < cut2 + 0.5 ? 0.9 : 0.12} seed={0.3} />}
        <SnipAt t={t} cut={cut2} x={m2} y={Y + H + 72} s={0.62} />
        <Price t={t} a={si - 0.1} b={pays - 0.1} x={m2 - 330} y={Y + H + 92} s={48} c="#6d4fb0">10% of ₹600 = ₹60</Price>
        <Price t={t} a={pays - 0.05} b={fs - 0.7} x={RX + 270 * PL} y={Y + H + 96} s={64} c="#b8780a">SHE PAYS ₹540</Price>
        {lie > 0 && (
          <g>
            <rect x={RX} y={Y2} width={500 * PL} height={96} rx={4} fill="#fff" fillOpacity={0.5 * lie} stroke={NAVY} strokeWidth={5} strokeDasharray="5 13" strokeLinecap="round" opacity={lie} />
            <Band t={t} x={mix(m1 + 20, RX, lie)} y={mix(FL - H, Y2, lie)} w={400 * PL} h={96} c="lemon" text="−₹400" s={56} cutR />
            <Band t={t} x={mix(m2 + 20, RX + 400 * PL, lie)} y={mix(FL - H, Y2, lie)} w={60 * PL} h={96} c="lilac" cutL />
            <g opacity={cl((t - fs + 0.2) * 5)}>
              <path d={`M${half} ${Y2 - 34}V${Y2 + 150}`} stroke={CORAL} strokeWidth={8} strokeDasharray="4 14" strokeLinecap="round" />
              <Txt x={RX + 430 * PL} y={Y2 + 136} s={36} c="#6d4fb0">−₹60</Txt>
            </g>
            <Price t={t} a={nf - 0.15} x={half + 150} y={Y2 + 4} s={36} c={CORAL}>₹40 short</Price>
            <Price t={t} a={nf + 0.05} x={half + 100} y={Y2 + 178} s={36} c={CORAL}>50% of ₹1,000</Price>
            <Price t={t} a={fs - 0.1} x={RX + 230 * PL} y={Y2 - 78} s={56} c={NAVY}>46% of ₹1,000 OFF</Price>
          </g>
        )}
        <Who t={t} id="point" x={1650 + (1 - pr(t, fs - 0.7, fs - 0.2, eo)) * 640} y={1320} h={800} flip mood={t > nf ? 'proud' : 'happy'} lx={-0.8} ly={0.4} o={t > fs - 0.75 ? 1 : 0} />
      </Set>
    </g>
  );
};

/* 11  the ten first */
const S11: React.FC<T> = ({t}) => {
  const wh = wd(11, 'ten'),
    sh = wd(11, 'shouts'),
    qu = wd(11, 'queue'),
    ni = wd(11, 'Nine'),
    fo = wd(11, 'forty'),
    three = wd(11, 'three'),
    si = wd(11, 'sixty'),
    fv = wd(11, 'Five'),
    ag = wd(11, 'again'),
    ord = wd(11, 'order'),
    ma = wd(11, 'matter'),
    q2 = wd(11, 'queue', 2),
    lo = wd(11, 'lovely');
  const A = () => {
    const v = cam(t, [[wh - 0.9, 560, 560, 1.5], [sh, 620, 560, 1.4], [qu + 0.6, 860, 610, 1.12]]),
      turn = t > sh - 0.05;
    return (
      <Set id="counter" v={v}>
        <Who t={t} id="folded" x={1480} y={1100} h={660} flip mood={turn ? 'shock' : 'calm'} lx={-0.9} shade={false} />
        <Below id="counter" y={748} />
        <Moon t={t} x={1240} y={662} r={76} base face="smile" />
        <Who t={t} id="proud" x={1030} y={1116} h={660} mood={turn ? 'shock' : 'proud'} lx={-1} />
        <Who t={t} id="uncle" x={720} y={1108} h={640} flip={!turn} mood={turn ? 'shock' : 'calm'} lx={turn ? -0.9 : 0.8} seed={0.8} />
        <g transform={`translate(0 ${-hop(t, wh - 0.1, 0.3, 14)})`}>
          <Who t={t} id="granny" x={430} y={1100} h={640} flip mood={t > wh - 0.8 && t < sh + 0.3 ? 'shout' : 'happy'} lx={0.8} a={sn(t, 0.9) * 1.2} />
        </g>
        {[0, 1, 2].map((i) => {
          const q = (t * 1.4 + i / 3) % 1;
          return t < sh + 0.4 ? <path key={i} transform={`translate(${535 + q * 75} 440) scale(${0.5 + q})`} d="M0 -46Q30 0 0 46" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={1 - q} /> : null;
        })}
        <Price t={t} a={wh - 0.1} b={qu + 0.4} x={770} y={350} s={58} c="#6d4fb0">10% FIRST?</Price>
        <OfTag t={t} x={1010} y={344} text="of ?" s={span(t, wh, qu + 0.4)} from={[948, 320]} />
      </Set>
    );
  };
  const Y1 = 400,
    Y2 = 770,
    H = 96;
  const B = () => {
    const v = cam(t, [[ni - 0.6, 960, 600, 1.04], [fo + 0.4, 960, 640, 1.08], [three, 960, 680, 1.12], [fv, 860, 600, 1.16], [ag, 900, 590, 1.05]]),
      end = RX + 540 * PL,
      cutB = si - 0.1,
      flash = t > ag - 0.05 ? 1 - cl((t - ag + 0.05) / 0.45) : 0,
      m6 = RX + 600 * PL,
      m9 = RX + 900 * PL;
    return (
      <Set id="ribbons" v={v}>
        <Rig t={t} x={RX} y={Y1} px={PL} start={1000} roll={ni - 1.6} clip={ni - 1.3} c="lemon" steps={[{cut: ni - 0.25, to: 600, snap: fo - 0.1, gone: ni + 0.5}, {cut: cutB, to: 540, gone: cutB + 0.7}]} floor={600} h={H} tagS={0.95} tapeH={40} />
        <Ticket t={t} x={kf(t, [[ni + 0.4, m6 + 70], [ni + 0.8, 1640], [ni + 1.35, 2400]], lin)} y={kf(t, [[ni + 0.35, Y1 - 50], [ni + 0.9, 1030]], ei)} go={t > ni + 0.9 ? 1.4 : 0} s={0.84} c="lemon" num="40%" tag="of ₹1,000" mood="joy" look={-1} />
        {t > fo - 0.2 && <Ticket t={t} x={end + 64} y={mix(-100, Y1 - 50, pr(t, fo - 0.2, fo + 0.15, ei))} s={0.84} c="lilac" num="10%" tag="of ₹600" mood={t > cutB ? 'joy' : 'sly'} look={-1} arms={t > cutB - 0.4 && t < cutB + 0.4 ? 0.9 : 0.1} seed={0.3} />}
        <Rig t={t} x={RX} y={Y2} px={PL} start={1000} roll={ni - 1.6} clip={ni - 1.3} c="lemon" steps={[{cut: ni + 0.02, to: 900, snap: fo - 0.1, gone: fo + 0.5}, {cut: cutB, to: 540, gone: ag + 0.6}]} floor={1010} h={H} tagS={0.95} tapeH={40} />
        <Ticket t={t} x={kf(t, [[ni + 0.3, m9 + 70], [ni + 0.55, 1780], [ni + 0.95, 2500]], lin)} y={kf(t, [[ni + 0.3, Y2 - 50], [ni + 0.8, 1030]], ei)} go={t > ni + 0.8 ? 1.4 : 0} s={0.84} c="lilac" num="10%" tag="of ₹1,000" mood="joy" look={-1} seed={0.3} />
        {t > fo - 0.2 && <Ticket t={t} x={end + 190} y={mix(Y2 - 170, Y2 - 50, pr(t, fo - 0.1, fo + 0.15, ei))} s={0.84 * popIn(t, fo - 0.2)} c="lemon" num="40%" tag="of ₹900" mood={t > cutB ? 'joy' : 'sly'} look={-1} arms={t > cutB - 0.4 && t < cutB + 0.4 ? 0.9 : 0.1} />}
        <SnipAt t={t} cut={ni - 0.25} x={m6} y={Y1 + H + 80} s={0.7} />
        <SnipAt t={t} cut={ni + 0.02} x={m9} y={Y2 + H + 80} s={0.7} />
        <SnipAt t={t} cut={cutB} x={end} y={Y1 + H + 80} s={0.7} />
        <SnipAt t={t} cut={cutB} x={end} y={Y2 + H + 80} s={0.7} />
        {t > fv - 0.2 && <path d={`M${end} ${Y1 - 20}V${mix(Y1, Y2 + H + 50, pr(t, fv - 0.2, fv + 0.25))}`} stroke={CORAL} strokeWidth={10} strokeDasharray="4 17" strokeLinecap="round" />}
        <Price t={t} a={ag - 0.1} x={1330} y={Y1 + 64} s={62} c="#b8780a">0.6 × 0.9 = 0.54</Price>
        <Price t={t} a={ag + 0.1} x={1330} y={Y2 + 64} s={62} c="#b8780a">0.9 × 0.6 = 0.54</Price>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#fff" opacity={flash * 0.85} />
      </Set>
    );
  };
  const D = () => {
    const v = cam(t, [[ord - 0.6, 1080, 640, 1.42], [ma + 0.2, 1090, 640, 1.5], [q2 + 0.2, 900, 600, 1.06], [LE(11) + 1, 900, 590, 1.1]]),
      sw = pr(t, ord - 0.1, ord + 0.35, eio) - pr(t, ma + 0.05, ma + 0.5, eio),
      jump = t > q2 - 0.3 ? Math.abs(Math.sin(((t - q2) / 0.66) * Math.PI)) : 0;
    return (
      <Set id="counter" v={v}>
        <Who t={t} id="folded" x={1510} y={1100} h={660} flip mood={t > q2 ? 'happy' : 'smile'} lx={-0.8} a={-hop(t, lo + 0.1, 0.9, 9)} shade={false} />
        <Below id="counter" y={748} />
        <Price t={t} a={0} x={1120} y={500} s={60} c="#b8780a">₹540</Price>
        <Ticket t={t} x={mix(1040, 1200, sw)} y={768 - Math.sin(cl(sw) * Math.PI) * 110} s={0.94} c="lemon" num="40%" tag={sw > 0.5 ? 'of ₹900' : 'of ₹1,000'} side={sw > 0.5 ? 1 : -1} turn={Math.abs(1 - 2 * cl(sw))} look={1} mood={sw > 0.8 ? 'think' : 'joy'} arms={0.5} />
        <Ticket t={t} x={mix(1200, 1040, sw)} y={768} s={0.94} c="lilac" num="10%" tag={sw > 0.5 ? 'of ₹1,000' : 'of ₹600'} side={sw > 0.5 ? -1 : 1} turn={Math.abs(1 - 2 * cl(sw))} look={-1} mood={sw > 0.8 ? 'think' : 'joy'} arms={0.5} seed={0.4} />
        <Who t={t} id="granny" x={470} y={1100 - hop(t, lo, 0.5, 26)} h={620} flip mood="laugh" a={sn(t, 0.66) * 2} />
        <Who t={t} id="uncle" x={665} y={1108 - hop(t, lo + 0.25, 0.5, 30)} h={640} flip mood="laugh" a={sn(t, 0.66, 0.3) * 2.4} seed={0.8} />
        <Shade x={240} y={1096} w={150 - jump * 50} />
        <Who t={t} id="cheer" x={240} y={1090 - 30 - jump * 110} h={620} flip mood="laugh" a={sn(t, 1.32) * 4} />
        <Confetti t={t} a={q2 - 0.1} x={560} y={420} n={60} v={900} />
        <Confetti t={t} a={lo - 0.05} x={1200} y={420} n={60} v={900} seed={7} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="j" list={[{a: 0, el: A}, {a: ni - 0.5, el: B, k: 'push'}, {a: ord - 0.45, el: D, x: 960, y: 600, c: '#fcd444'}]} />
    </g>
  );
};

/* 12  the old price tags */
const OldTag: React.FC<{t: number; x: number; y: number; s?: number; turn: number; text: string; day: string; from: [number, number]}> = ({t, x, y, s = 1, turn, text, day, from}) => {
  const k = -Math.cos(turn * Math.PI);
  return (
    <g>
      <path d={`M${from[0]} ${from[1]}L${x} ${y}`} stroke={INK} strokeWidth={4} />
      <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.6, x * 0.002) * 3}) scale(${s}) scale(${Math.abs(k) < 0.05 ? 0.05 : k} 1)`}>
        <path d="M-40 -14H40L124 40V188Q124 204 108 204H-108Q-124 204 -124 188V40Z" fill={k > 0 ? '#fffdf5' : '#f3dcae'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <circle cy={14} r={11} fill={INK} />
        {k > 0 ? (
          <g>
            <Txt x={0} y={82} s={32} c="#3a7cb8">{day}</Txt>
            <Txt x={0} y={152} s={56} c={NAVY}>{text}</Txt>
          </g>
        ) : (
          <path d="M-70 80H70M-70 116H70M-70 152H20" stroke="#d8b87c" strokeWidth={8} strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};
const S12: React.FC<T> = ({t}) => {
  const now = wd(12, 'Now'),
    tg = wd(12, 'tags'),
    ha = wd(12, 'hammock'),
    six = wd(12, 'six'),
    ra = wd(12, 'raised'),
    f1 = wd(12, 'fifty'),
    to = wd(12, 'Today'),
    cut = wd(12, 'cut'),
    f2 = wd(12, 'fifty', 2),
    ba = wd(12, 'back'),
    s2 = wd(12, 'six', 2),
    ca = wd(12, 'cashier'),
    st = wd(12, 'stops'),
    sm = wd(12, 'smiling');
  const rope = (x: number) => 336 + 90 * (1 - Math.pow((x - 960) / 386, 2));
  const A = () => {
    const v = cam(t, [[now - 0.7, 960, 560, 1.1], [ha, 930, 520, 1.34], [six, 930, 510, 1.5], [ra, 940, 510, 1.56]]),
      hide = hop(t, tg - 0.1, 0.9, 40);
    return (
      <Set id="garden" v={v}>
        <Shade x={960} y={1010} w={300} />
        <Hammock t={t} ax={574} ay={560} bx={1346} by={560} sag={170} />
        <path d="M574 336Q960 516 1346 336" stroke={INK} strokeWidth={6} fill="none" />
        <path d="M574 336Q960 516 1346 336" stroke="#f3dcae" strokeWidth={2.6} fill="none" />
        {[0, 1, 2].map((i) => {
          const x = 770 + i * 200;
          return <OldTag key={i} t={t} x={x} y={rope(x) + 16 + hide * 0.4} s={0.68} from={[x, rope(x)]} turn={i ? 0 : pr(t, six - 0.2, six + 0.2, eio)} text="₹6,000" day="FIRST" />;
        })}
        <Who t={t} id="point" x={500} y={1046} h={640} mood={t > six ? 'proud' : 'think'} lx={0.9} ly={-0.4} talk={t > ha + 0.6} />
        <path d="M-60 -60Q160 120 60 420Q-10 300 -60 330Z" fill="#7cb56b" stroke="#3f7a4a" strokeWidth={5} opacity={cl(1.3 - (t - now) * 0.7)} />
        <path d="M1980 -60Q1760 140 1850 460Q1900 330 1980 350Z" fill="#7cb56b" stroke="#3f7a4a" strokeWidth={5} opacity={cl(1.3 - (t - now) * 0.7)} />
      </Set>
    );
  };
  const B = () => {
    const v = cam(t, [[ra - 0.8, 700, 560, 1.1], [f1 + 0.4, 860, 520, 1.12], [cut, 1100, 520, 1.12], [ba, 960, 540, 1.05], [ca, 1040, 560, 1.12]]),
      up = pr(t, ra - 0.05, f1 + 0.2, eio),
      dn = pr(t, cut - 0.05, f2 + 0.25, eio),
      ar = pr(t, ba - 0.2, s2 + 0.05, eio);
    const xs = [390, 960, 1530],
      ys = [620, 250, 620];
    return (
      <Set id="garden_blur" v={v}>
        <path d={`M-100 560L390 ${ys[0]}L960 ${ys[1]}L1530 ${ys[2]}L2020 560`} stroke={INK} strokeWidth={9} fill="none" strokeLinejoin="round" />
        <path d={`M-100 560L390 ${ys[0]}L960 ${ys[1]}L1530 ${ys[2]}L2020 560`} stroke="#f3dcae" strokeWidth={4} fill="none" strokeLinejoin="round" />
        <OldTag t={t} x={xs[0]} y={ys[0] + 14} s={1.32} from={[xs[0], ys[0]]} turn={1} text="₹6,000" day="FIRST" />
        <OldTag t={t} x={xs[1]} y={ys[1] + 14} s={1.32} from={[xs[1], ys[1]]} turn={0} text="" day="" />
        <OldTag t={t} x={xs[2]} y={ys[2] + 14} s={1.32} from={[xs[2], ys[2]]} turn={0} text="" day="" />
        <Ticket t={t} x={mix(470, 900, up)} y={mix(572, 292, up) - 6} a={mix(-24, -10, up)} s={1.42 * popIn(t, ra - 0.5)} c="ivory" arrow={1} tag="of ?" side={-1} go={up > 0 && up < 1 ? 1 : 0} mood="sly" look={1} arms={0.5} />
        <Pop t={t} a={ra} b={to - 0.1} x={960} y={760} s={104} c="#fff" edge={CORAL}>LAST WEEK</Pop>
        {t > to - 0.1 && <Ticket t={t} x={mix(1030, 1440, dn)} y={mix(294, 560, dn) - 4} a={mix(8, 33, Math.min(1, dn * 4))} s={1.42 * popIn(t, to - 0.1)} c="ivory" arrow={-1} tag="of ?" go={0} mood={dn > 0 ? 'joy' : 'smile'} look={1} arms={dn > 0 && dn < 1 ? 1 : 0.2} />}
        <Pop t={t} a={to - 0.05} b={ba - 0.1} x={960} y={760} s={104} c="#fff" edge="#3a7cb8">TODAY</Pop>
        {ar > 0 && (
          <g opacity={cl(ar * 4)}>
            <path d={`M1360 962Q960 ${1010 + 26} ${mix(1360, 590, ar)} ${962 + 34 * Math.sin(ar * Math.PI) * 0.6}`} stroke={CORAL} strokeWidth={11} strokeDasharray="3 24" strokeLinecap="round" fill="none" />
            {ar > 0.9 && <path d="M626 930L584 962L630 990" stroke={CORAL} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none" />}
          </g>
        )}
        <Price t={t} a={s2 - 0.15} x={960} y={846} s={78} c={CORAL}>back to ₹6,000?</Price>
      </Set>
    );
  };
  const D = () => {
    const v = cam(t, [[ca - 0.5, 960, 480, 1.3], [LE(12) + 1, 960, 430, 1.75]]);
    return (
      <Set id="garden" v={v}>
        <Hammock t={t} ax={574} ay={560} bx={1346} by={560} sag={170} />
        <Who t={t} id="folded" x={960} y={1230} h={960} mood={t > sm - 0.05 ? 'worry' : t > st - 0.05 ? 'flat' : 'smile'} lx={t > sm ? 0.9 : 0.4} ly={t > sm ? -0.4 : 0} />
        {t > sm - 0.1 && (
          <path transform={`translate(884 ${300 + ((t - sm) * 40) % 60})`} d="M0 -16Q12 4 0 10Q-12 4 0 -16Z" fill="#8fd0f0" stroke={INK} strokeWidth={3.4} />
        )}
        <Motes t={t} n={16} c="#fffbe0" o={0.6} r={4} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="k" list={[{a: 0, el: A}, {a: ra - 0.6, el: B, x: 780, y: 480, c: '#fff'}, {a: ca - 0.3, el: D, k: 'push'}]} />
    </g>
  );
};

/* 13  up by a half, down by a half: the lift */
const FL = 240; // one floor = one thousand rupees
const S13: React.FC<T> = ({t}) => {
  const up = wd(13, 'Up'),
    six = wd(13, 'six'),
    n1 = wd(13, 'nine'),
    dn = wd(13, 'Down'),
    n2 = wd(13, 'nine', 2),
    four = wd(13, 'four'),
    five = wd(13, 'five'),
    u2 = wd(13, 'up', 2),
    same = wd(13, 'same'),
    come = wd(13, 'come'),
    home = wd(13, 'home'),
    pri = wd(13, 'price'),
    fif = wd(13, 'fifteen'),
    low = wd(13, 'lower');
  const f = kf(t, [[six - 1, 6], [n1 + 0.1, 9], [n2 + 0.1, 9], [five - 0.05, 4.5]]), // the floor she is at = the price in thousands
    let0 = n1 + 0.45,
    grip = dn + 0.55,
    tapeF = kf(t, [[up - 1, 0.2], [up - 0.55, 6], [let0, 6], [let0 + 0.3, 0.25], [grip, 0.25], [grip + 0.35, 9]]),
    base = t < grip ? 6 : 9,
    loose = t > let0 && t < grip + 0.2;
  const z = kf(t, [[up - 0.5, 0.46], [up + 0.3, 1.72], [n1, 1.6], [n2, 1.6], [five + 0.45, 1.6], [same - 0.25, 0.4], [come - 0.1, 0.42], [home - 0.15, 1.3], [low + 0.6, 1.24]]),
    kW = eio(cl((1.25 - z) / 0.75)),
    late = t > same,
    cy = mix(late ? -5.12 * FL : -f * FL - 90, -4.75 * FL, kW),
    cx = mix(late ? 130 : -140, 760, kW);
  const bg = {cx: 960, cy: 540 - (cy + 4.7 * FL) * -0.045, z: 1.14, r: 0};
  const Y = (n: number) => -n * FL,
    jolt = hop(t, five - 0.05, 0.28, 16) - hop(t, n1 + 0.1, 0.25, 10);
  const hx = home - 0.25;
  return (
    <g>
      <Paint />
      <Set id="atrium" v={{...bg, cy: cl(bg.cy, 470, 610)}} />
      <rect width={1920} height={1080} fill="#fffaf0" opacity={0.34} />
      <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
        {/* the shaft */}
        <rect x={-150} y={Y(9) - 420} width={300} height={9 * FL + 420} fill="#eaf8fd" opacity={0.72} />
        {[...Array(10)].map((_, i) => (
          <g key={i}>
            <path d={`M-168 ${Y(i)}H168`} stroke={INK} strokeWidth={15} />
            <path d={`M-168 ${Y(i)}H168`} stroke="#e7b64c" strokeWidth={8} />
            <rect x={-246} y={Y(i) - 42} width={80} height={84} rx={20} fill={i === 6 ? '#ffe27a' : '#fff'} stroke={INK} strokeWidth={6} />
            <Txt x={-206} y={Y(i) + 22} s={62} c={NAVY}>{String(i)}</Txt>
          </g>
        ))}
        {[-150, 150].map((x) => (
          <g key={x}>
            <path d={`M${x} ${Y(9) - 420}V8`} stroke={INK} strokeWidth={24} />
            <path d={`M${x} ${Y(9) - 420}V8`} stroke="#e7b64c" strokeWidth={14} />
          </g>
        ))}
        <rect x={-190} y={Y(9) - 460} width={380} height={48} rx={14} fill="url(#qbrass)" stroke={INK} strokeWidth={7} />
        {/* the landings where the others stand */}
        {[4, 5, 6].map((i) => (
          <g key={i}>
            <rect x={168} y={Y(i) - 4} width={390} height={26} rx={8} fill="url(#qivory)" stroke={INK} strokeWidth={6} />
          </g>
        ))}
        <g>
          <path d={`M196 ${Y(6) - 4}L226 ${Y(6) - 30}H486L516 ${Y(6) - 4}Z`} fill="url(#qcoral)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <g transform={`translate(356 ${Y(6) - 10}) scale(1 .5)`}>
            <Txt x={0} y={6} s={56}>HOME</Txt>
          </g>
          <path d={`M206 ${Y(6) - 4}v-150M206 ${Y(6) - 154}h118v-52h-118z`} stroke={INK} strokeWidth={7} fill="#fff" strokeLinejoin="round" />
          <Txt x={266} y={Y(6) - 168} s={34} c={CORAL}>HOME</Txt>
        </g>
        <Who t={t} id="granny" x={420} y={Y(5) - 6} h={186} mood={t > five ? 'shock' : 'calm'} lx={-0.9} ly={t > five ? -0.2 : -0.6} />
        <Who t={t} id="uncle" x={400} y={Y(4) - 6} h={190} mood={t > five ? 'think' : 'calm'} lx={-0.9} ly={-0.8} seed={0.8} />
        {/* the price as a ribbon that stands up, and the tape beside it */}
        <g transform="translate(72 0)">
          {t > n1 && <rect x={-430} y={Y(9)} width={100} height={9 * FL} rx={4} fill="#fff" fillOpacity={0.3} stroke={NAVY} strokeWidth={5} strokeDasharray="6 15" strokeLinecap="round" opacity={0.7} />}
          <rect x={-424} y={Y(f) + 9} width={100} height={f * FL} fill="#6a4a5e" opacity={0.2} />
          <rect x={-430} y={Y(f)} width={100} height={f * FL} fill="url(#qblue)" stroke={INK} strokeWidth={6} />
          <path d={`M-416 ${Y(f) + 16}V-12M-344 ${Y(f) + 16}V-12`} stroke="#fff" strokeWidth={4} strokeDasharray="10 9" opacity={0.75} />
          <path d={`M-430 ${Y(6)}H-330`} stroke="#fff" strokeWidth={7} strokeDasharray="4 14" strokeLinecap="round" opacity={t > n1 ? 0.95 : 0} />
          <rect x={-504} y={Y(tapeF)} width={56} height={tapeF * FL} rx={6} fill="#fff3c4" stroke={INK} strokeWidth={5} />
          {tapeF > 2 &&
            [...Array(11)].map((_, i) => <path key={i} d={`M-448 ${Y((tapeF * i) / 10)}h${i % 5 ? -17 : -27}`} stroke={i % 5 ? INK : CORAL} strokeWidth={i % 5 ? 4 : 7} />)}
          {tapeF > 2 && <g transform={`translate(-492 ${Y(tapeF / 2)}) rotate(-90)`}><Txt x={0} y={14} s={34} c={INK}>50%</Txt></g>}
          {tapeF > 2 && <g transform={`translate(-492 ${Y(tapeF) + 62}) rotate(-90)`}><Txt x={0} y={14} s={34} c={INK}>100%</Txt></g>}
          {[0, tapeF].map((q, i) => (
            <rect key={i} x={-516} y={Y(q) - 12} width={80} height={24} rx={8} fill="url(#qbrass)" stroke={INK} strokeWidth={5} />
          ))}
          {!loose && t > up - 0.5 && <OfTag t={t} x={-648} y={Y(tapeF) - 20} text={'of ' + rs(base * 1000)} s={1.15} from={[-512, Y(tapeF)]} />}
        </g>
        {/* the cabin */}
        <path d={`M0 ${Y(9) - 420}V${Y(f) - 236}`} stroke={INK} strokeWidth={9} />
        <g transform={`translate(0 ${Y(f) + jolt})`}>
          <rect x={-128} y={-232} width={256} height={232} rx={10} fill="#fff" fillOpacity={0.55} stroke={INK} strokeWidth={8} />
          {t > hx ? (
            <Who t={t} id="point" x={-26} y={-8} h={190} mood={t > fif ? 'proud' : 'shock'} lx={0.8} ly={-0.9} a={3 * hop(t, hx, 0.5, 1)} shade={false} />
          ) : (
            <Who t={t} id="proud" x={0} y={-8} h={190} mood={t > n2 + 0.1 && t < u2 ? 'shock' : t > n1 ? 'happy' : 'smile'} ly={t > n2 && t < five ? 0.8 : -0.3} shade={false} />
          )}
          <rect x={-128} y={-232} width={256} height={232} rx={10} fill="none" stroke={INK} strokeWidth={8} />
          <path d="M-104 -210L-60 -210L-112 -120Z" fill="#fff" opacity={0.75} />
          <rect x={-140} y={-250} width={280} height={30} rx={10} fill="url(#qbrass)" stroke={INK} strokeWidth={6} />
          {t < dn - 0.1 && <Ticket t={t} x={62} y={-250} s={0.74 * popIn(t, up - 0.4)} c="ivory" arrow={1} tag="of ₹6,000" mood={t > six ? 'joy' : 'sly'} arms={t > six - 1 && t < n1 ? 1 : 0.2} />}
          {t > dn - 0.1 && <Ticket t={t} x={62} y={-250} s={0.74 * popIn(t, dn - 0.1)} c="ivory" arrow={-1} tag={t > grip + 0.2 ? 'of ₹9,000' : 'of ?'} mood={t > n2 ? 'joy' : 'sly'} arms={t > n2 && t < five ? 1 : 0.2} seed={0.4} />}
          {[6, 9, 4.5].includes(f) && <Price t={t} a={t < six ? up - 0.6 : t < n2 ? n1 + 0.1 : five - 0.05} x={0} y={42} s={46} c={CORAL}>{rs(f * 1000)}</Price>}
        </g>
        {/* how far below the start */}
        {t > hx && (
          <g>
            <path d={`M176 ${Y(4.5)}H640M560 ${Y(6)}H640`} stroke={CORAL} strokeWidth={8} strokeDasharray="4 17" strokeLinecap="round" opacity={cl((t - fif + 0.4) * 4)} />
            {t > fif - 0.25 && <path d={`M640 ${Y(6)}V${mix(Y(6), Y(4.5), pr(t, fif - 0.3, fif + 0.25, eio))}`} stroke={CORAL} strokeWidth={14} strokeLinecap="round" />}
            {t > fif + 0.2 && <path d={`M612 ${Y(4.5) - 34}L640 ${Y(4.5)}L668 ${Y(4.5) - 34}`} stroke={CORAL} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />}
            <Price t={t} a={fif + 0.05} x={560} y={Y(4) + 88} s={64} c={CORAL}>₹1,500 lower</Price>
          </g>
        )}
        {z < 0.9 && (
          <g opacity={cl((0.62 - z) * 8)}>
            <Price t={t} a={0} x={1120} y={Y(1.2)} s={150}>1 floor = ₹1,000</Price>
            {t > five && (
              <g strokeLinecap="round" strokeLinejoin="round" fill="none">
                {[
                  [760, 6, 9, u2 - 0.25, '#3a7cb8', 7.5, '50% of ₹6,000'],
                  [980, 9, 4.5, u2 + 0.3, CORAL, 5.9, '50% of ₹9,000'],
                ].map(([x, from, to, at, c, ly, label]: any) => {
                  const q = pr(t, at, at + 0.45, eio),
                    d = to > from ? 1 : -1;
                  return q <= 0 ? null : (
                    <g key={x}>
                      <path d={`M${x} ${Y(from)}V${Y(mix(from, to, q))}`} stroke={INK} strokeWidth={66} />
                      <path d={`M${x - 74} ${Y(mix(from, to, q)) + d * 74}L${x} ${Y(mix(from, to, q))}L${x + 74} ${Y(mix(from, to, q)) + d * 74}`} stroke={INK} strokeWidth={66} />
                      <path d={`M${x} ${Y(from)}V${Y(mix(from, to, q))}`} stroke={c} strokeWidth={42} />
                      <path d={`M${x - 74} ${Y(mix(from, to, q)) + d * 74}L${x} ${Y(mix(from, to, q))}L${x + 74} ${Y(mix(from, to, q)) + d * 74}`} stroke={c} strokeWidth={42} />
                      <Price t={t} a={at + 0.2} x={1880} y={Y(ly)} s={180} c={c}>{label}</Price>
                    </g>
                  );
                })}
              </g>
            )}
          </g>
        )}
      </g>
    </g>
  );
};

/* 14  the manager does the sum */
const Crumb: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M-118 -6Q-132 -74 -70 -96Q-52 -142 2 -132Q58 -146 78 -98Q128 -74 112 -10Q0 14 -118 -6Z" fill="#eeb05a" />
    {[-27, 27].map((d) => (
      <g key={d}>
        <ellipse cx={d} cy={-70} rx={13} ry={16 * (1 - blink(t, 0.2) * 0.9)} fill="#fff" strokeWidth={4} />
        <circle cx={d + 3} cy={-72} r={7} fill={INK} stroke="none" />
      </g>
    ))}
    <path d="M-11 -42Q0 -33 11 -42" fill="none" strokeWidth={5} />
  </g>
);
const S14: React.FC<T> = ({t}) => {
  const ma = wd(14, 'manager'),
    ar = wd(14, 'arrives'),
    su = wd(14, 'sum'),
    ag = wd(14, 'again'),
    pen = wd(14, 'pen'),
    cb = wd(14, 'climbs'),
    la = wd(14, 'ladder'),
    si = wd(14, 'sign'),
    dw = wd(14, 'down'),
    qt = wd(14, 'quietly');
  const A = () => {
    const v = cam(t, [[ma - 0.8, 1000, 600, 1.2], [ar + 0.6, 1030, 560, 1.42]]),
      g = pr(t, ma - 0.25, ar + 0.2, eo);
    return (
      <Set id="counter" v={v}>
        <Who t={t} id="folded" x={1500} y={1110} h={680} flip mood="worry" lx={-0.8} shade={false} />
        <Below id="counter" y={748} />
        <Who t={t} id="proud" x={640} y={1116} h={690} mood="smile" lx={0.9} />
        <Who t={t} id="offer" x={mix(2300, 1130, g)} y={1126} h={700} mood="proud" lx={-0.7} a={(1 - g) * -5} talk={t > ar && t < ar + 0.8} />
        {t < ar + 0.2 && t > ma - 0.2 && [0, 1, 2].map((i) => <path key={i} d={`M${mix(2300, 1130, g) + 170} ${560 + i * 170}h${190 * (1 - g) + 30}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8 * (1 - g)} />)}
        <Sparks t={t} n={t > ar ? 5 : 0} x={1010} y={230} w={300} h={110} c="#fffbe0" r={26} />
      </Set>
    );
  };
  const NUM = ['₹6,000', '₹9,000', '₹4,500'];
  const B = () => {
    const v = cam(t, [[su - 0.9, 960, 640, 1.12], [ag, 1000, 660, 1.3], [pen + 0.8, 1030, 670, 1.42]]),
      second = t > ag - 0.1;
    return (
      <Set id="cafe" v={v}>
        <Who t={t} id="sum" x={760} y={1190} h={760} mood={t > pen ? 'shock' : 'think'} lx={0.5} ly={0.7} shade={false} />
        <clipPath id="cafetable">
          <ellipse cx={960} cy={966} rx={617} ry={119} />
          <rect x={343} y={966} width={1234} height={200} />
        </clipPath>
        <g clipPath="url(#cafetable)">
          <Set0 />
        </g>
        <Crumb t={t} x={560} y={962} s={0.42} />
        <Price t={t} a={0} x={640} y={918} s={20} c={CORAL}>not free</Price>
        <g transform={`translate(1250 ${716 + sn(t, 3.3) * 4}) rotate(${3 + sn(t, 4) * 0.6}) scale(${popIn(t, su - 0.75)})`}>
          <path d="M-262 -270Q0 -286 262 -262Q276 0 258 262Q0 280 -258 264Q-278 0 -262 -270Z" fill="#fffef8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-240 -246Q0 -260 240 -240Q252 0 236 240Q0 256 -236 242Q-254 0 -240 -246Z" fill="none" stroke="#f4a79c" strokeWidth={6} strokeDasharray="10 11" />
          <path d="M0 -262V262" stroke="#e5dccb" strokeWidth={4} />
          {NUM.map((n, i) => (
            <g key={n}>
              <Txt x={-118} y={-128 + i * 150} s={56} c="#2c6fb3" o={cl((t - su + 0.5 - i * 0.28) * 6)}>{n}</Txt>
              <Txt x={116} y={-128 + i * 150} s={56} c={CORAL} o={second ? cl((t - pen + 0.75 - i * 0.28) * 6) : 0}>{n}</Txt>
            </g>
          ))}
          {t > su - 0.4 && !second && <Pen x={-160 + ((t * 260) % 90)} y={-110 + 150 * cl((t - su + 0.4) / 0.9) * 2} a={28} c="#2c6fb3" s={1.1} />}
          {second && <Pen x={90 + ((t * 260) % 90)} y={-110 + 150 * cl((t - pen + 0.7) / 0.9) * 2} a={28} c={CORAL} s={1.1} />}
        </g>
        {second && <g opacity={cl((t - ag) * 6)}><Pen x={820} y={1010} a={82} c="#2c6fb3" s={0.9} /></g>}
      </Set>
    );
  };
  const Set0 = () => <Below id="cafe" y={800} />;
  const D = () => {
    const v = cam(t, [[cb - 0.6, 1000, 700, 1.24], [la + 0.3, 1040, 560, 1.36], [si, 1000, 400, 1.36], [dw + 0.2, 1000, 405, 1.33], [LE(14) + 0.7, 960, 525, 1.03]]),
      climb = kf(t, [[cb - 0.3, 0], [si - 0.35, 1], [si + 0.35, 1], [LE(14) + 0.2, 0.12]]),
      off = pr(t, si - 0.1, si + 0.35, eio),
      gy = mix(1012, 620, climb),
      step = climb > 0.02 && climb < 0.98 ? Math.abs(sn(t, 0.62)) * 7 : 0,
      h = 356,
      mx = 1098,
      sx = mix(958, mx + 40, off),
      sy = mix(246, gy - 150, off),
      ss = mix(1, 0.46, off);
    const letters = (
      <g transform={`translate(${sx} ${sy}) rotate(${-7 * off}) scale(${ss}) translate(-958 -246)`}>
        <Sign t={t} />
        <OfTag t={t} x={1368} y={330} text="of ?" s={0.8 + off * 0.5} from={[1352, 296]} swing={2} />
      </g>
    );
    return (
      <Set id="front" v={v}>
        <Shade x={1200} y={1022} w={110} />
        <Ladder x={1206} y={1024} h={690} a={-1.5} w={84} />
        {off < 0.5 && letters}
        <Who t={t} id="climb" x={mx} y={gy - step} h={h} mood={t > qt - 0.3 ? 'worry' : t > si ? 'flat' : 'calm'} ly={climb > 0.5 ? -0.3 : 0.4} a={sn(t, 0.62) * 1.4 * (step > 0 ? 1 : 0)} />
        {off >= 0.5 && letters}
        <Pigeon t={t} x={620} y={116} s={1} away={t > qt - 0.15} look={t > cb ? 1.6 : 1} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="m" list={[{a: 0, el: A}, {a: su - 0.7, el: B, x: 1250, y: 700, c: '#fffef8'}, {a: cb - 0.4, el: D, k: 'push'}]} />
    </g>
  );
};

/* 15  do not ask how much; ask, of what? */
const S15: React.FC<T> = ({t}) => {
  const tw = wd(15, 'two'),
    me = wd(15, 'meet'),
    no = wd(15, 'not'),
    mu = wd(15, 'much'),
    of = wd(15, 'of'),
    wh = wd(15, 'what'),
    ho = wd(15, 'whole'),
    ch = wd(15, 'changed'),
    ca = wd(15, 'cannot'),
    ad = wd(15, 'add'),
    th = wd(15, 'them');
  const A = () => {
    const v = cam(t, [[tw - 1, 960, 540, 1.05], [me, 960, 620, 1.07], [wh, 960, 600, 1.04]]),
      come = pr(t, tw - 0.8, me - 0.3, eo),
      reach = kf(t, [[me - 0.45, 0], [me, 1], [no - 0.1, 1], [no + 0.25, 0]]),
      t1 = pr(t, of - 0.15, of + 0.25, eio),
      t2 = pr(t, wh - 0.15, wh + 0.25, eio),
      shake = t > no && t < mu + 0.4 ? sn(t, 0.36) * 5 : 0;
    return (
      <Set id="front_blur" v={v}>
        <Rays x={960} y={700} n={16} r={1300} c="#fffbe0" o={0.35} a={t * 6} />
        <Ticket t={t} x={mix(200, 785, come)} y={990} s={2.25} c="coral" go={1 - come} side={-1} tag={t1 > 0.5 ? 'of ₹8,000' : 'of ?'} turn={Math.abs(1 - 2 * t1)} look={t > no ? 1 : 0.4} arms={[t1 * 0.5, 0.16 + reach * 0.24]} mood={t > wh ? 'joy' : t > no ? 'think' : 'smile'} a={shake * 0.4} />
        <Ticket t={t} x={mix(1720, 1135, come)} y={990} s={2.25} c="blue" go={1 - come} tag={t2 > 0.5 ? 'of ₹4,000' : 'of ?'} turn={Math.abs(1 - 2 * t2)} look={t > no ? -1 : -0.4} arms={[0.16 + reach * 0.24, t2 * 0.5]} mood={t > wh ? 'joy' : t > no ? 'think' : 'smile'} a={-shake * 0.4} seed={0.4} />
        <Pop t={t} a={mu - 0.35} b={of - 0.1} x={960} y={250} s={120} c="#fff" edge="#8b98a8">HOW MUCH?</Pop>
        <Cross t={t} a={mu + 0.2} b={of - 0.1} x={1330} y={170} s={62} />
        <Pop t={t} a={of - 0.05} x={960} y={250} s={150} c="#fff" edge={CORAL}>OF WHAT?</Pop>
      </Set>
    );
  };
  const B = () => {
    const v = cam(t, [[ho - 0.8, 960, 580, 1.04], [ch + 0.3, 960, 640, 1.1], [th + 1, 980, 630, 1.18]]),
      half = pr(t, ch - 0.15, ch + 0.25, eio),
      w = mix(1040, 520, half),
      tw2 = kf(t, [[ch + 0.2, 1040], [ch + 0.45, 520]]),
      turn = pr(t, ad + 0.05, th + 0.25, back),
      sh = t > ca - 0.1 && t < ad ? sn(t, 0.34) * 13 : 0;
    return (
      <Set id="store" v={v}>
        <Who t={t} id="point" x={300} y={1066} h={600} mood={t > ad ? 'proud' : 'smile'} lx={0.8} ly={-0.1} />
        <rect x={540} y={850} width={1040} height={110} rx={4} fill="#fff" fillOpacity={0.35} stroke={NAVY} strokeWidth={5} strokeDasharray="5 14" strokeLinecap="round" />
        <Band t={t} x={540} y={850} w={w} h={110} cutR={half > 0} text={half === 0 ? '₹8,000' : half > 0.97 ? '₹4,000' : undefined} />
        <Tape t={t} x={540} y={788} w={tw2} h={46} tag={half === 0 ? 'of ₹8,000' : tw2 < 525 ? 'of ₹4,000' : undefined} tagS={1} />
        <g transform={`translate(1140 ${450 + sn(t, 2.4) * 8}) scale(${popIn(t, ho - 0.2) * 1.25}) rotate(${sh + turn * 45})`}>
          <path d="M-30 -118H30V-30H118V30H30V118H-30V30H-118V-30H-30Z" fill={turn > 0.5 ? 'url(#qcoral)' : 'url(#qlemon)'} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <g transform={`rotate(${-turn * 45})`}>
            {[-1, 1].map((d) => (
              <g key={d}>
                <ellipse cx={d * 17} cy={-10} rx={11} ry={14 * (1 - 0.9 * blink(t, 0.5))} fill="#fff" stroke={INK} strokeWidth={4} />
                <circle cx={d * 17} cy={-8} r={6} fill={INK} />
              </g>
            ))}
            <path d={turn > 0.5 ? 'M-11 14Q0 26 11 14' : 'M-10 18H10'} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        </g>
        <Price t={t} a={th + 0.05} x={1530} y={450} s={66} c={CORAL}>MULTIPLY</Price>
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="n" list={[{a: 0, el: A}, {a: ho - 0.55, el: B, x: 960, y: 700, c: '#fcd444'}]} />
    </g>
  );
};

/* 16  fifty percent of what? */
const S16: React.FC<T> = ({t}) => {
  const pay = wd(16, 'pays'),
    job = wd(16, 'job'),
    man = wd(16, 'manager'),
    five = wd(16, 'five'),
    fi = wd(16, 'fifty'),
    more = wd(16, 'more'),
    lies = wd(16, 'lies'),
    hug = wd(16, 'hugs'),
    f2 = wd(16, 'Fifty', 2),
    wh = wd(16, 'what'),
    says = wd(16, 'says', 2),
    end = says + 1.7;
  const A = () => {
    const v = cam(t, [[pay - 0.8, 960, 580, 1.1], [job, 980, 580, 1.26], [five, 1000, 560, 1.2], [more, 1060, 560, 1.36]]),
      [hx, hy] = hand('hold', 560, 1066, 680, 540, 370),
      [ox, oy] = hand('offer', 1320, 1080, 700, 60, 535),
      g = pr(t, pay - 0.2, pay + 0.45, eio),
      jump = pr(t, fi - 0.15, fi + 0.35, eo);
    return (
      <Set id="garden" v={v}>
        <Hammock t={t} ax={574} ay={470} bx={1346} by={470} sag={170} />
        <Who t={t} id="hold" x={560} y={1066} h={680} mood={t > more ? 'think' : t > job ? 'smile' : 'happy'} lx={0.9} ly={0} />
        <Who t={t} id="offer" x={1320} y={1080} h={700} mood={t > job - 0.8 ? 'smile' : 'calm'} lx={-0.8} talk={(t > job - 1.1 && t < man - 0.1) || (t > five - 0.3 && t < more + 0.3)} />
        <g transform={`translate(${mix(hx, ox + 14, g)} ${mix(hy - 34, oy - 44, g) - Math.sin(g * Math.PI) * 90}) rotate(${sn(t, 2) * 3})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d="M-38 -14Q-74 48 0 50Q74 48 38 -14Z" fill="url(#qlilac)" />
          <path d="M-24 4Q-40 30 -20 38M24 4Q40 30 20 38" fill="none" strokeWidth={3} opacity={0.5} />
          <rect x={-46} y={-24} width={92} height={16} rx={7} fill="url(#qbrass)" />
          <circle cx={-7} cy={-31} r={8} fill="#ffeeb0" />
          <circle cx={9} cy={-31} r={8} fill="#ffeeb0" />
        </g>
        <Price t={t} a={pay + 0.2} b={job - 0.6} x={760} y={320} s={54} c={CORAL}>THANK YOU!</Price>
        <Price t={t} a={job - 0.25} b={five - 0.4} x={960} y={330} s={58} c={NAVY}>A JOB HERE?</Price>
        {t > five - 0.55 && t < more + 0.4 && (
          <g>
            <g transform={`translate(960 330) scale(${span(t, five - 0.55, more - 0.4)})`}>
              <rect x={-104} y={-104} width={208} height={220} rx={16} fill="#fff" stroke={INK} strokeWidth={6} />
              <path d="M-104 -60V-88Q-104 -104 -88 -104H88Q104 -104 104 -88V-60Z" fill={CORAL} stroke={INK} strokeWidth={6} />
              <Txt x={0} y={26} s={64} c={NAVY}>{t > five + 1.25 ? '18' : '13'}</Txt>
              <Txt x={0} y={84} s={36} c="#8b98a8">YEARS</Txt>
            </g>
            {[0, 1, 2, 3, 4].map((i) => {
              const a = five - 0.1 + i * 0.27,
                q = (t - a) / 1.1;
              return q < 0 || q > 1 ? null : (
                <g key={i} transform={`translate(${960 + q * 150 + Math.sin(q * 6 + i) * 40} ${330 - q * 560}) rotate(${q * 150})`} opacity={cl(3 - q * 3)}>
                  <rect x={-92} y={-56} width={184} height={160} rx={10} fill="#fffdf5" stroke={INK} strokeWidth={5} />
                  <Txt x={0} y={44} s={60} c={CORAL}>{'+' + (i + 1)}</Txt>
                </g>
              );
            })}
          </g>
        )}
        {t > fi - 0.15 && (
          <g>
            <Ticket t={t} x={mix(1300, 960, jump)} y={mix(720, 690, jump) - Math.sin(jump * Math.PI) * 230} s={mix(0.3, 1.45, jump)} c="lemon" num="50%" tag="of ?" turn={0} side={-1} at={[-118, -60]} mood="sly" look={-1} arms={0.5} />
            <Price t={t} a={more - 0.15} x={960} y={375} s={66} c="#b8780a">MORE</Price>
          </g>
        )}
      </Set>
    );
  };
  const B = () => {
    const v = cam(t, [[lies - 0.6, 960, 600, 1.24], [hug, 950, 640, 1.42], [f2, 900, 600, 1.62]]),
      h = t < hug - 0.12 ? 0 : pr(t, hug - 0.12, hug + 0.45, back) + sn(t, 0.7) * 0.02;
    return (
      <Set id="garden" v={v}>
        <Shade x={960} y={1010} w={330} />
        <GardenHammock t={t} hug={h} mood={t > hug ? 'laugh' : 'happy'} />
        {[0, 1, 2].map((i) => (
          <path key={i} transform={`translate(${800 + i * 150 + sn(t, 1.7, i * 0.3) * 14} ${470 - cl((t - hug - 0.2 - i * 0.18) / 1.2) * 150}) scale(${span(t, hug + 0.2 + i * 0.18, hug + 1.4 + i * 0.18) * 1.5})`} d="M0 12C-14 0 -20 -14 -9 -18C-3 -20 0 -15 0 -11C0 -15 3 -20 9 -18C20 -14 14 0 0 12Z" fill={CORAL} stroke={INK} strokeWidth={2.6} />
        ))}
        <Motes t={t} n={18} c="#fffbe0" o={0.6} r={4} />
      </Set>
    );
  };
  const D = () => {
    const v = cam(t, [[f2 - 0.5, 900, 540, 1.08], [says + 0.4, 1000, 540, 1.16], [end + 1, 960, 540, 1.05]]),
      turn = pr(t, wh - 0.2, wh + 0.25, eio),
      sway = sn(t, 3.8) * 8;
    return (
      <Set id="garden_blur" v={v}>
        <Who t={t} id="sum" x={1690} y={1420} h={960} flip mood={t > wh ? 'shock' : 'think'} lx={-0.8} ly={0.1} shade={false} />
        <g transform={`translate(0 ${sway * 0.5})`}>
          <Who t={t} id="proud" x={750} y={2220} h={2040} mood={t > wh - 0.1 ? 'proud' : 'calm'} lx={0.9} ly={-0.1} shade={false} />
          <path d={`M-140 420Q180 560 640 ${566}Q1100 560 1460 430L1500 1300H-140Z`} fill="#fff4e0" />
          <clipPath id="lastcloth">
            <path d={`M-140 420Q180 560 640 ${566}Q1100 560 1460 430L1500 1300H-140Z`} />
          </clipPath>
          <g clipPath="url(#lastcloth)">
            {[...Array(9)].map((_, i) => (
              <path key={i} d={`M${-140 + i * 190} 380Q${mix(-140 + i * 190, 640, 0.12)} 800 ${mix(-140 + i * 190, 640, 0.3)} 1300H${mix(-40 + i * 190, 640, 0.3)}Q${mix(-40 + i * 190, 640, 0.12)} 800 ${-40 + i * 190} 380Z`} fill="#f4695b" />
            ))}
          </g>
          <path d={`M-140 420Q180 560 640 ${566}Q1100 560 1460 430`} fill="none" stroke={INK} strokeWidth={9} />
          <path d={`M-140 440Q180 582 640 ${588}Q1100 582 1460 452`} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 13" opacity={0.8} />
        </g>
        <Ticket t={t} x={1110} y={536 + sway * 0.5} s={1.9} c="lemon" num="50%" tag="of ?" turn={turn} at={[126, -66]} mood={turn > 0.5 ? 'shock' : 'sly'} look={t > wh ? 1 : -1} arms={0.4} />
        {t > wh && t < end && <Sparks t={t} n={6} x={1130} y={190} w={300} h={130} c="#fff" r={28} />}
        <Recap
          t={t}
          a={end}
          rows={['PERCENT OF WHAT?', '50% OFF, THEN 50% OFF = 75% OFF THE FULL PRICE', 'MULTIPLY WHAT IS LEFT: ½ × ½ = ¼', 'UP 50%, DOWN 50% = 25% BELOW THE START']}
        />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Cuts t={t} id="o" list={[{a: 0, el: A}, {a: lies - 0.35, el: B, k: 'push'}, {a: f2 - 0.35, el: D, x: 760, y: 480, c: '#f4695b'}]} />
    </g>
  );
};

export const SCENES: Scene[] = [{C: S0}, {C: S1, from: ['#a9d8f7', 640, 300]}, {C: S2, k: 'zoom'}, {C: S3, from: ['#fffdf4', 1700, 620]}, {C: S4, from: ['#f6b9a4', 760, 620]}, {C: S5, from: ['#e9a48e', 1230, 480]}, {C: S6, from: ['#ffe27a', 960, 520]}, {C: S7, from: ['#f4695b', 520, 640]}, {C: S8, from: ['#f2b45c', 860, 620]}, {C: S9, from: ['#ecd3a4', 1330, 640]}, {C: S10, from: ['#fff1bd', 1070, 660]}, {C: S11, from: ['#fcd444', 600, 860]}, {C: S12, from: ['#7cc78a', 960, 520]}, {C: S13, from: ['#62ade6', 960, 420]}, {C: S14, from: ['#d9a23a', 960, 560]}, {C: S15, from: ['#e8503f', 960, 380]}, {C: S16, from: ['#7cc78a', 960, 700]}];
