// "Why Does a Warm Fizzy Drink Go Flat?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Glow, L, LE, Layer, Motes, Pic, Place, Poof, Rays, Recap, Shimmer, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {AQUA, AQUA_SHELF, Badge, Big, Bottle, Bubbles, CORAL, Cap, Clock, Cube, FarTank, Fish, FishFront, Foam, Froth, Gas, GasCrowd, Glass, Grains, Heat, Host, Ice, Iris, Kid, Lounger, Mug, Over, Paint, Petals, Pump, Rosette, Spoon, Sunny, TERRACE_TABLE, TableTop, Tank, Thermo, Umbrella, Violin, at, bump, lin, popIn, spots, type Drink} from './cast';

type T = {t: number};
type Part = Partial<Drink>;

/* ---------------- the places, always alive ---------------- */

/** the terrace. behind = things on the floor between the plants and the table; children stand on the table */
const Terrace: React.FC<{t: number; v: View; behind?: any; children?: any; fish?: number; sun?: number; sx?: number; sy?: number}> = ({t, v, behind, children, fish = -1, sun = 1, sx = 1500, sy = 178}) => (
  <g>
    <Place id="terrace" v={v} d={1}>
      <Clouds t={t} y={130} n={3} c="#ffffff" o={0.55} v={26} s={0.7} seed={4} />
      {sun > 0 && <Sunny t={t} x={sx} y={mix(-160, sy, sun)} r={66} />}
      {[0, 1, 2].map((i) => {
        const X = ((t * 58 + i * 700) % 2300) - 150,
          f = sn(t, 0.55, i * 0.3) * 12;
        return <path key={i} d={`M${X - 24} ${330 + i * 34 - f}q14 -12 24 ${f + 4}q10 ${-f - 16} 24 ${-4}`} stroke="#4a6f8c" strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
      {fish >= -1 && <FarTank t={t} x={1150} y={912} s={0.92} lx={fish} />}
      {behind}
      <Over id="terrace" d={TERRACE_TABLE} />
      {children}
    </Place>
    <Petals t={t} n={10} />
  </g>
);
/** the shade the umbrella throws on the table */
const Shade: React.FC<{x: number; y?: number; w?: number; o?: number}> = ({x, y = 1010, w = 350, o = 0.3}) => <ellipse cx={x} cy={y} rx={w} ry={46} fill="#7a86c8" opacity={o} />;
const COLDX = 540,
  WARMX = 1390,
  TY = 1014;
/** the two rivals at their places on the table, the cold one in its bowl of ice */
const Rivals: React.FC<{t: number; cold?: Part; warm?: Part; bowl?: number; s?: number; cx?: number; wx?: number; y?: number}> = ({t, cold, warm, bowl = 1, s = 1, cx = COLDX, wx = WARMX, y = TY}) => (
  <g>
    {bowl > 0 && <Ice t={t} x={cx - (1 - bowl) * 1100} y={y + 8} s={s * 1.02} part="back" />}
    <Glass t={t} x={cx} y={y - 14 * s * bowl} s={s} who="cold" fizz={0.32} {...cold} />
    {bowl > 0 && <Ice t={t} x={cx - (1 - bowl) * 1100} y={y + 8} s={s * 1.02} part="front" />}
    <Glass t={t} x={wx} y={y} s={s} who="warm" fizz={0.4} {...warm} />
  </g>
);
/** close to the table, the terrace soft behind it */
const Close: React.FC<{t: number; v: View; y?: number; behind?: any; children: any}> = ({t, v, y = 800, behind, children}) => (
  <g>
    <Place id="terrace_blur" v={v} d={0.45}>
      <Clouds t={t} y={120} n={3} c="#ffffff" o={0.4} v={30} s={0.8} seed={7} />
      {[...Array(9)].map((_, i) => <circle key={i} cx={150 + i * 215 + sn(t, 7, rnd(i)) * 20} cy={250 + rnd(i * 3) * 420} r={26 + rnd(i) * 40} fill="#fff" opacity={0.1 + 0.1 * Math.abs(sn(t, 3, rnd(i * 5)))} />)}
    </Place>
    <Layer v={v}>
      {behind}
      <TableTop t={t} y={y} />
      {children}
    </Layer>
    <Petals t={t} n={8} seed={5} />
  </g>
);
/** the glass-topped table in the cool living room */
const Lounge: React.FC<{t: number; v: View; children: any}> = ({t, v, children}) => (
  <g>
    <Place id="lounge" v={v} d={1}>
      {[0, 1].map((i) => <path key={i} d={`M${1690 + i * 90} 240L${560 + i * 190 + sn(t, 8) * 24} 880H${760 + i * 190 + sn(t, 8) * 24}L${1740 + i * 90} 240Z`} fill="#fff" opacity={0.13} />)}
      {children}
    </Place>
    <Motes t={t} n={24} c="#ffffff" o={0.7} r={3.4} />
  </g>
);
/** a party hall seen from inside the water */
const Hall: React.FC<{t: number; id: string; v: View; children?: any; pinned?: any; c?: string}> = ({t, id, v, children, pinned, c = '#ffffff'}) => (
  <g>
    <Place id={id} v={v} d={0.6}>
      {pinned}
    </Place>
    <Layer v={v}>{children}</Layer>
    <Motes t={t} n={26} c={c} o={0.75} r={5} vy={-26} />
  </g>
);
/** inside the fish's tank */
const Water: React.FC<{t: number; v: View; children?: any; warm?: number}> = ({t, v, children, warm = 0}) => (
  <g>
    <Place id="fishworld" v={v} d={1}>
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${420 + i * 330} -60L${250 + i * 340 + sn(t, 6, i * 0.22) * 50} 960H${420 + i * 340 + sn(t, 6, i * 0.22) * 50}L${520 + i * 330} -60Z`} fill="#fffbe0" opacity={0.16 + 0.07 * sn(t, 3.1, i * 0.3)} />)}
      <Shimmer t={t} y0={14} y1={110} n={34} c="#ffffff" o={0.85} />
      {children}
    </Place>
    {warm > 0 && <rect width={1920} height={1080} fill="#ffb347" opacity={0.2 * warm} />}
    <Motes t={t} n={22} c="#ffffff" o={0.7} r={4} vy={-8} />
  </g>
);
const flash = (t: number, a: number) => (t < a ? 0 : cl(1 - (t - a) / 0.35));

/* 0  Two glasses of orange fizz, poured from one bottle ... Which one? */
const S0: React.FC<T> = ({t}) => {
  const cut = 4.36,
    ice = wd(0, 'ice') - 0.1,
    sun = wd(0, 'sun') - 0.35,
    lunch = 8.28,
    bor = wd(0, 'boring'),
    q = wd(0, 'Which');
  /* the close-up: one bottle, two glasses */
  const v1 = knock(fly(t, [[0, 960, 470, 1.32], [1.2, 960, 540, 1.04], [2.2, 820, 590, 1.12], [3.3, 1130, 590, 1.12], [cut, 960, 580, 1.0]]), t, 0.32, 16),
    turn = kf(t, [[1.05, 0], [1.75, -112], [2.75, -112], [3.12, -248], [4.0, -248], [4.4, -260]]),
    bx = kf(t, [[1.05, 960], [1.75, 604], [2.75, 610], [3.12, 1316], [4.0, 1310], [4.4, 1300]]),
    by = kf(t, [[0.9, 306], [1.1, 326], [1.75, 356], [2.75, 340], [3.12, 356], [4.0, 340], [4.4, -200]]),
    fl = pr(t, 1.72, 2.72, lin),
    fr = pr(t, 3.1, 4.02, lin),
    pourL = t > 1.7 && t < 2.76,
    pourR = t > 3.08 && t < 4.06;
  /* the terrace: ice for one, sun for the other */
  const v2 = knock(fly(t, [[cut, 960, 560, 1.1], [ice, 760, 640, 1.32], [ice + 0.7, 760, 640, 1.34], [sun + 0.1, 1210, 600, 1.3], [sun + 0.9, 1190, 590, 1.32], [lunch, 1000, 560, 1.12]]), t, ice + 0.16, 14),
    ux = kf(t, [[cut, 1330], [sun - 0.25, 1330], [sun - 0.1, 1350], [sun + 0.85, 470], [sun + 1.05, 500]]),
    hop = bump(t, ice - 0.32, 0.48),
    lit = pr(t, sun + 0.1, sun + 0.8);
  /* the wait */
  const v3 = fly(t, [[lunch, 960, 600, 1.02], [bor - 0.2, 960, 610, 1.07], [q, 960, 590, 1.12], [LE(0) + 1.2, 960, 580, 1.24]]),
    st = Math.max(0, 1 - pr(t, 9.5, 9.9)),
    bend = sn(t, 1.15) * 15 * st,
    blame = pr(t, bor - 0.15, bor + 0.1, back) * (1 - pr(t, q - 0.1, q + 0.1)),
    stare = t > q - 0.1;
  return (
    <g>
      <Paint />
      {t < cut ? (
        <Close t={t} v={v1}>
          <Glow x={960} y={520} r={760} c="#fff6cf" o={0.55} />
          {t > 0.3 && t < 1.5 && (
            <g>
              <Rays x={960} y={300} c="#ffffff" o={0.5 * (1 - pr(t, 0.4, 1.3))} a={t * 30} />
              {[...Array(26)].map((_, i) => {
                const d = t - 0.3,
                  X = 960 + (rnd(i) - 0.5) * 900 * d,
                  Y = 300 - (700 + rnd(i * 3) * 700) * d + 1300 * d * d;
                return <circle key={i} cx={X} cy={Y} r={(8 + rnd(i * 5) * 15) * cl(2 - d * 1.6)} fill={i % 3 ? '#ffb02e' : '#fff3c4'} stroke="#ff8a1f" strokeWidth={3} />;
              })}
              <Cap x={960 + (t - 0.3) * 180} y={300 - 1500 * (t - 0.3) + 900 * (t - 0.3) ** 2} a={(t - 0.3) * 900} s={1.1} />
            </g>
          )}
          {[pourL && ([580, fl] as const), pourR && ([1340, fr] as const)].map(
            (p, i) =>
              p && (
                <g key={i}>
                  <path d={`M${bx - 16} ${by - 4}Q${p[0] - 14} ${by + 10} ${p[0] - 13 + sn(t, 0.3) * 3} ${mix(884, 556, p[1])}H${p[0] + 13 + sn(t, 0.34) * 3}Q${p[0] + 16} ${by + 34} ${bx + 14} ${by + 10}Z`} fill="url(#cFizz)" stroke="#f26a10" strokeWidth={3} />
                  <path d={`M${p[0] - 4} ${by + 60}V${mix(860, 540, p[1])}`} stroke="#fff3c4" strokeWidth={6} strokeLinecap="round" strokeDasharray="70 26" strokeDashoffset={-t * 900} />
                </g>
              ),
          )}
          <Glass t={t} x={580} y={920} s={1.18} who="cold" wet={0} level={fl} fizz={fl * 0.45} straw={false} slice={t > 2.9} mood={t < 1.2 ? 'shock' : t < 2.8 ? 'laugh' : 'happy2'} lx={0.8} ly={t < 1.7 ? -0.9 : 0} sq={bump(t, 0.3, 0.3) + bump(t, 2.72, 0.3)} hl={[-175, t < 2.8 ? -230 : -70]} hr={[175, t < 2.8 ? -230 : -70]} open />
          <Glass t={t} x={1340} y={920} s={1.18} who="warm" level={fr} fizz={fr * 0.45} straw={false} slice={t > 4.1} mood={t < 1.2 ? 'shock' : t < 3 ? 'worry' : 'laugh'} lx={-0.8} ly={t < 1.7 ? -0.9 : 0} sq={bump(t, 0.32, 0.3) + bump(t, 4.02, 0.3)} hl={[-175, t > 3 ? -230 : -70]} hr={[175, t > 3 ? -230 : -70]} open />
          <Bottle t={t} x={bx} y={by} a={turn} s={0.92} level={1 - fl * 0.48 - fr * 0.48} cap={t < 0.3} />
          <Poof t={t} a={0.3} x={960} y={300} r={150} n={12} c="#fff" />
        </Close>
      ) : t < lunch ? (
        <Terrace
          t={t}
          v={v2}
          sun={pr(t, cut, sun + 0.9, eo)}
          fish={-0.8}
          behind={
            <g>
              <Umbrella t={t} x={ux} y={930} s={0.92} a={t > sun - 0.1 && t < sun + 0.95 ? 6 * bump(t, sun - 0.1, 1.0) : 0} roll={-(ux - 1330) * 2} />
              <Kid t={t} id="judge" x={960} y={1190 + bump(t, cut + 0.1, 0.4) * -26} gh={880} mood={t > sun ? 'sly' : 'calm'} lx={t > sun - 0.3 ? 0.9 : t > ice - 0.7 ? -0.9 : 0} ly={0.5} a={t > sun - 0.3 ? 2.5 : t > ice - 0.7 ? -2.5 : 0} />
            </g>
          }
        >
          <Shade x={ux + 20} />
          {lit > 0 && (
            <g opacity={lit}>
              <path d="M1450 215L1230 1040H1590L1550 215Z" fill="#fff6c4" opacity={0.42} />
              <Glow x={WARMX} y={830} r={360} c="#ffe27a" o={0.85} />
            </g>
          )}
          <Rivals
            t={t}
            bowl={pr(t, ice - 0.55, ice + 0.02, eo)}
            cold={{y: TY - hop * 190 - (t > ice ? 14 : 0), a: hop * -9, mood: t < ice - 0.35 ? 'calm' : t < ice + 0.45 ? 'shock' : 'happy2', sq: bump(t, ice + 0.14, 0.3), wet: pr(t, ice + 0.2, ice + 1.2), hl: [-170, t > ice - 0.3 && t < ice + 0.5 ? -270 : -90], hr: [170, t > ice - 0.3 && t < ice + 0.5 ? -270 : -90], lx: 0.3, straw: true}}
            warm={{mood: t > sun + 0.7 ? 'laugh' : t > sun ? 'happy2' : 'sly', lx: t < sun ? -0.9 : 0, ly: t > sun ? -0.6 : 0, hl: [-168, t > sun + 0.6 ? -240 : -80], hr: [168, t > sun + 0.6 ? -240 : -80], sq: bump(t, sun + 0.6, 0.3) * 0.6}}
          />
          <Poof t={t} a={ice + 0.14} x={COLDX} y={960} r={190} n={12} c="#e8fbff" />
          <Heat t={t} x={WARMX + 10} y={640} w={210} o={lit} />
        </Terrace>
      ) : (
        <Terrace
          t={t}
          v={v3}
          fish={stare ? 0 : -0.7}
          behind={
            <g>
              <Umbrella t={t} x={500} y={930} s={0.92} />
              <g transform={`translate(0 ${(1 - pr(t, lunch, lunch + 0.5, back)) * -260})`}>
                <Lounger x={860} y={1010} gh={800} />
                <Kid t={t} id="rest" x={860} y={1010} gh={800} mood={t > q ? 'sly' : 'happy2'} lx={stare ? 0 : sn(t, 2.2) > 0 ? 0.8 : -0.9} ly={0.4} a={sn(t, 3) * 0.8} />
              </g>
            </g>
          }
        >
          <Shade x={520} />
          <path d="M1450 215L1230 1040H1590L1550 215Z" fill="#fff6c4" opacity={0.36} />
          <Glow x={WARMX} y={830} r={360} c="#ffe27a" o={0.8} />
          <Rivals
            t={t}
            cold={{a: bend + blame * 4, mood: stare ? 'sly' : t > bor ? 'worry' : 'happy2', lx: t > bor - 0.2 ? 0.9 : 0, hl: st > 0.4 ? [-150 + bend * 3, -330] : [-160, -80], hr: st > 0.4 ? [150 + bend * 3, -330] : blame > 0.3 ? [300, -170] : [165, -80], open: st > 0.4}}
            warm={{a: -bend - blame * 4, mood: stare ? 'sly' : t > bor ? 'shock' : 'happy2', lx: t > bor - 0.2 ? -0.9 : 0, hl: st > 0.4 ? [-150 - bend * 3, -330] : blame > 0.3 ? [-300, -170] : [-165, -80], hr: st > 0.4 ? [150 - bend * 3, -330] : [160, -80], open: st > 0.4}}
          />
          <Heat t={t} x={WARMX + 10} y={640} w={210} />
          <Clock t={t} x={960} y={946 - (1 - pr(t, lunch + 0.35, lunch + 0.75, ei)) * 900 - bump(t, lunch + 0.75, 0.25) * 30} s={0.78} turn={kf(t, [[lunch + 0.8, 0.02], [bor, 0.72], [LE(0) + 1, 0.86]])} ring={t > lunch + 0.8 && t < bor ? 0.5 : 0} />
        </Terrace>
      )}
      {stare && t > cut && (
        <g transform={`translate(1250 ${215 + sn(t, 1.3) * 10}) rotate(${sn(t, 1.7) * 9})`}>
          <Big t={t} a={q} x={0} y={0} s={230}>
            ?
          </Big>
        </g>
      )}
      <Froth t={t} a={cut} />
      <Froth t={t} a={lunch} c="#ffd34a" c2="#fff0b0" />
    </g>
  );
};

/* the salt crowd stands on the floor of the cool hall before it mixes */
const SALT: P[] = [[150, 1000], [300, 940], [470, 1010], [1010, 1000], [1170, 930], [1330, 1010], [1490, 940], [1640, 1010], [1800, 960], [890, 925], [1420, 890], [1720, 890], [250, 890], [1080, 880]];
const HERO: P = [860, 1010];

/* 1  Think of water as a party host. Stir in some salt ... it is mixing. */
const S1: React.FC<T> = ({t}) => {
  const host = wd(1, 'party') - 0.25,
    stir = wd(1, 'Stir'),
    van = wd(1, 'vanishes'),
    dive = wd(1, 'It', 2) - 0.12,
    guest = wd(1, 'guest'),
    m = wd(1, 'mixing') - 0.25;
  const GX = 1010,
    GY = 1000;
  const v = fly(t, [[L(1) - 0.4, 960, 560, 1.06], [host + 0.5, 940, 556, 1.2], [stir - 0.2, 960, 560, 1.17], [van, 980, 550, 1.2], [dive - 0.3, 990, 556, 1.24], [dive + 0.35, 1010, 850, 6]]),
    bx = mix(600, 900, pr(t, stir - 0.45, stir + 0.05)),
    step = Math.abs(sn(t, 0.5)) * 16 * (t > stir - 0.45 && t < stir + 0.05 ? 1 : 0),
    up = pr(t, host, host + 0.45, back) * (1 - pr(t, stir - 0.45, stir - 0.1, ei)),
    bow = kf(t, [[host + 0.6, 0], [host + 0.95, 1], [host + 1.25, 1], [host + 1.5, 0]]),
    dip = pr(t, stir + 0.2, stir + 0.6),
    gone = pr(t, van - 0.5, van + 0.55),
    round = t > stir + 0.5 ? t * 7.4 : 0,
    [hx, hy] = at('stir', bx, 884 - step, 760, 416, 524),
    p = pr(t, dive - 0.05, dive + 0.55, ei);
  const cv = knock(fly(t, [[dive, 900, 860, 1.9], [dive + 1, 960, 600, 1.06], [guest, 820, 740, 1.4], [m - 0.1, 840, 740, 1.42], [m + 0.8, 960, 560, 1.03], [LE(1) + 0.6, 960, 540, 1.06]]), t, dive + 0.75, 10);
  const mixp = pr(t, m, m + 1.15, lin);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Lounge t={t} v={v}>
          <ellipse cx={bx} cy={884} rx={130} ry={14} fill="#5b6f9a" opacity={0.25} />
          <Kid t={t} id="stir" x={bx} y={884 - step} gh={760} mood={t > van ? 'shock' : up > 0.3 ? 'happy2' : 'calm'} lx={0.8} ly={up > 0.3 ? 0.2 : 0.8} />
          <Glow x={GX} y={830} r={330} c="#ffffff" o={0.55} />
          {t > stir - 0.1 && (
            <g transform={`rotate(${Math.cos(round) * 3 * dip} ${hx} ${hy})`}>
              <Spoon x={mix(hx + 6, GX - 14, 0.9)} y={mix(520, 720, dip) + 10} s={1.36} a={-3} load={1 - pr(t, stir + 0.45, stir + 0.65)} c="#ffffff" />
            </g>
          )}
          <Glass t={t} x={GX} y={GY} s={1.12} who="water" face={up < 0.4 && t < dive} mood={t < host ? 'calm' : t < van ? 'laugh' : 'happy2'} swirl={dip} lx={sn(t, 2) * 0.4} ly={dip ? -0.4 : 0}>
            {dip > 0.4 &&
              [...Array(34)].map((_, i) => {
                const a = round * (0.8 + rnd(i) * 0.5) + i,
                  k = (1 - gone * (0.55 + rnd(i * 3) * 0.45)) * (gone > 0.96 ? 0 : 1),
                  Y = -270 + ((rnd(i * 7) * 230 + t * 24) % 236);
                return k > 0.05 ? <rect key={i} x={-7} y={-7} width={14} height={14} rx={3} fill="#fff" stroke="#6fa9c4" strokeWidth={2} transform={`translate(${Math.cos(a) * 68} ${Y + Math.sin(a) * 12}) rotate(${a * 60}) scale(${k})`} /> : null;
              })}
            {dip > 0.4 && [0, 1, 2].map((i) => <ellipse key={i} cy={-230 + i * 74} rx={60 - i * 8} ry={13} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="70 60" strokeDashoffset={-round * 42 - i * 30} opacity={0.75} />)}
          </Glass>
          {up > 0.02 && (
            <g>
              <clipPath id="rise1">
                <rect x={600} y={0} width={820} height={694} />
              </clipPath>
              <g clipPath="url(#rise1)">
                <Host t={t} x={GX} y={692 + (1 - up) * 300} s={0.62} a={sn(t, 1.4) * 2 + bow * 16} bow={bow} mood={bow > 0.5 ? 'laugh' : 'happy2'} hl={bow > 0.3 ? [60, -120] : [-190, -260 + sn(t, 0.6) * 20]} hr={[200, -230]} bl={bow > 0.3 ? -60 : 30} />
              </g>
              <ellipse cx={GX} cy={694} rx={104} ry={14} fill="#eafcff" stroke="#8ed4e6" strokeWidth={4} />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const d = cl((t - host) / 0.9);
                return d > 0 && d < 1 ? <circle key={i} cx={GX + (i - 2.5) * 70 * d} cy={680 - Math.sin(d * Math.PI) * (90 + rnd(i) * 90)} r={9 * (1 - d) + 3} fill="#c9f1fb" stroke="#4db4d0" strokeWidth={3} /> : null;
              })}
            </g>
          )}
        </Lounge>
      )}
      <Iris id="i1" x={960} y={560} p={p} c="#d9f7ff">
        <Hall t={t} id="coolhall" v={cv}>
          <Rays x={960} y={-40} c="#ffffff" o={0.28} a={t * 5} n={12} />
          <Grains t={t} m={mixp} from={SALT.map(([x, y]) => [x, y - 42] as P)} />
          <Host t={t} x={600} y={1000} s={0.98} mood={t > m ? 'laugh' : 'happy2'} lx={0.6} ly={t < guest ? -0.5 : 0.4} hl={[-190, t < guest - 0.3 ? -330 : -150]} hr={t > guest - 0.35 ? [165, -170] : [200, -320]} coats={t < dive + 1 ? 0 : t < guest ? 2 : 3} />
          {SALT.map(([X, Y], i) => {
            const a = dive + 0.15 + rnd(i * 3) * 0.9,
              f = pr(t, a, a + 0.5, ei),
              land = bump(t, a + 0.5, 0.35);
            return mixp > rnd(i) * 0.1 || t < a ? null : <Cube key={i} t={t} x={X + (1 - f) * 90 * (rnd(i) - 0.5)} y={mix(-160, Y - 42, f) - land * 60} r={36 + rnd(i * 5) * 12} seed={i + 3} feel={f < 1 ? 'shock' : t > guest ? 'joy' : 'ok'} legs a={f < 1 ? (t - a) * 300 * (rnd(i) - 0.5) : undefined} look={X < 700 ? 1 : -1} />;
          })}
          {/* one of them will not give up its coat */}
          <Cube t={t} x={HERO[0]} y={HERO[1] - 56 - Math.abs(sn(t, 0.8)) * (t > m ? 12 : 4)} r={mix(62, 40, pr(t, m + 0.2, m + 0.9))} seed={3.2} coat legs feel={t > guest - 0.3 && t < guest + 0.4 ? 'shock' : 'ok'} look={-1} />
        </Hall>
        <Big t={t} a={guest - 0.05} b={m + 0.1} x={1290} y={250} s={120} c={AQUA}>
          a guest!
        </Big>
      </Iris>
    </g>
  );
};

/* 2  The guest is the solute. The host is the solvent ... is a solution. */
const S2: React.FC<T> = ({t}) => {
  const su = wd(2, 'solute'),
    sv = wd(2, 'solvent'),
    whole = wd(2, 'whole') - 0.35,
    pick = wd(2, 'cannot'),
    out = wd(2, 'is', 3) - 0.28,
    word = wd(2, 'solution');
  const v = knock(knock(fly(t, [[L(2) - 0.4, 720, 640, 1.3], [su, 700, 650, 1.42], [wd(2, 'host') - 0.1, 740, 650, 1.36], [sv, 1080, 620, 1.24], [whole, 1060, 620, 1.22], [whole + 0.7, 960, 540, 1.03], [pick, 960, 540, 1.1], [out - 0.1, 960, 560, 1.16]]), t, su, 10), t, sv, 12),
    w = pr(t, whole, whole + 0.6),
    mx = kf(t, [[whole + 0.4, 980], [wd(2, 'mixed'), 1330], [pick, 840], [wd(2, 'anyone'), 1180], [out, 960]]),
    my = kf(t, [[whole + 0.4, 700], [wd(2, 'mixed'), 330], [pick - 0.2, 560], [wd(2, 'anyone'), 420], [out, 520]]),
    M = 210,
    hero: P = [mix(660, 560, w), mix(700, 480, w)];
  const lv = fly(t, [[out, 690, 850, 5], [out + 0.7, 780, 640, 1.42], [word + 0.3, 860, 600, 1.16], [LE(2) + 0.8, 870, 590, 1.22]]),
    p = pr(t, out, out + 0.5, eo);
  const grains = <Grains t={t} m={1} from={SALT} r={13} />;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Hall t={t} id="coolhall" v={v}>
          <Rays x={960} y={-40} c="#ffffff" o={0.28} a={t * 5} n={12} />
          {grains}
          <Host t={t} x={mix(1240, 1560, w)} y={1000} s={mix(1.16, 0.86, w)} mood={t > pick ? 'laugh' : t > sv ? 'happy2' : 'calm'} lx={t > sv && w < 0.3 ? 0 : -0.7} hl={w > 0.4 ? [(mx + 150 - 1560) / 0.86, (my + 170 - 1000) / 0.86] : [-230, -210 + sn(t, 0.55) * 22]} hr={w > 0.4 ? [190, -120] : [210, -260]} bl={20} />
          {w < 0.95 && <Cube t={t} x={hero[0]} y={hero[1] - Math.abs(sn(t, 1)) * 14} r={mix(118, 13, w)} seed={3.2} feel={t > su - 0.1 && t < su + 1 ? 'joy' : 'ok'} look={t < su ? 0 : 1} arms={0.9} legs={w < 0.2} />}
          <Badge t={t} a={su - 0.15} b={whole + 0.25} x={660} y={915} s={1.12} c={CORAL}>
            solute
          </Badge>
          <Badge t={t} a={sv - 0.15} b={whole + 0.25} x={1240} y={918} s={1.12} c={AQUA}>
            solvent
          </Badge>
          {w > 0.4 && (
            <g opacity={cl((w - 0.4) * 4)}>
              <clipPath id="mag">
                <circle cx={mx} cy={my} r={M} />
              </clipPath>
              <path d={`M${mx + 130} ${my + 152}L${mx + 215} ${my + 252}`} stroke="#4a2413" strokeWidth={50} strokeLinecap="round" />
              <path d={`M${mx + 130} ${my + 152}L${mx + 215} ${my + 252}`} stroke="#ff9d4a" strokeWidth={34} strokeLinecap="round" />
              <circle cx={mx} cy={my} r={M} fill="#e3f9fd" />
              <g clipPath="url(#mag)">
                {[...Array(16)].map((_, i) => {
                  const wrap = (q: number, m: number) => ((q % m) + m) % m,
                    X = wrap((i % 4) * 150 + (Math.floor(i / 4) % 2) * 75 - mx * 1.6, 600) - 300,
                    Y = wrap(Math.floor(i / 4) * 140 - my * 1.6 + t * 20, 560) - 280;
                  return <Cube key={i} t={t} x={mx + X} y={my + Y} r={44} seed={i + 0.4} hat={false} feel="ok" look={sn(t, 2.4)} />;
                })}
              </g>
              <circle cx={mx} cy={my} r={M} fill="none" stroke="#4a2413" strokeWidth={30} />
              <circle cx={mx} cy={my} r={M} fill="none" stroke="#ffcb35" strokeWidth={18} />
              <path d={`M${mx - 150} ${my - 60}A162 162 0 0 1 ${mx - 50} ${my - 154}`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.9} />
            </g>
          )}
        </Hall>
      )}
      <Iris id="i2" x={960} y={560} p={p} c="#ffffff">
        <Lounge t={t} v={lv}>
          <Glow x={720} y={800} r={420} c="#ffffff" o={0.7} />
          <Glass t={t} x={720} y={1000} s={1.25} who="water" face={false}>
            <g transform="translate(0 -26)">
              <Host t={t} x={0} y={0} s={0.5} mood="laugh" hl={[-120, -330 + sn(t, 0.5) * 40]} hr={[120, -300 - sn(t, 0.5) * 40]} />
            </g>
          </Glass>
          <Kid t={t} id="peer" x={338} y={1200 + sn(t, 2.2) * 4} gh={820} mood={t > word ? 'shock' : 'worry'} lx={0.9} ly={0.5} a={sn(t, 1.9) * 1.2} />
        </Lounge>
      </Iris>
      <Big t={t} a={word} x={1310} y={330} s={150} c="#0f93aa">
        solution
      </Big>
    </g>
  );
};

/* 3  This drink is a solution too. One guest is a gas ... it starts to leave. */
const SIP = {x: 1105, gh: 900, y: 1190};
const S3: React.FC<T> = ({t}) => {
  const tag = wd(3, 'solution') - 0.1,
    dive = wd(3, 'One') - 0.3,
    cd = wd(3, 'carbon'),
    push = wd(3, 'pushed') - 0.15,
    lid = wd(3, 'lid'),
    off = wd(3, 'lid', 2) - 0.1,
    out = wd(3, 'starts') - 0.35;
  const v = fly(t, [[L(3) - 0.4, 900, 620, 1.18], [tag, 880, 640, 1.3], [dive - 0.3, 830, 700, 1.5], [dive + 0.4, 800, 780, 6]]),
    p = pr(t, dive - 0.05, dive + 0.5, ei);
  const [mx, my] = at('sip', SIP.x, SIP.y, SIP.gh, 512, 246, true),
    gs = 1.24,
    gx = mx - 121.6 * gs,
    gy = my + 451 * gs;
  const cv = knock(knock(fly(t, [[dive, 960, 620, 1.7], [cd, 960, 560, 1.22], [push - 0.1, 960, 540, 1.1], [push + 0.5, 960, 400, 1.12], [lid, 960, 420, 1.1], [off - 0.3, 960, 430, 1.13], [off + 0.9, 960, 420, 1.06]]), t, lid + 0.05, 34, 0.6), t, off, 16),
    down = pr(t, lid - 0.32, lid + 0.05, ei),
    up = pr(t, off - 0.02, off + 0.6, eo),
    tight = t > lid ? 1 - pr(t, off, off + 0.3) : 0,
    heroOut = pr(t, off + 0.25, out + 0.5, lin);
  const v4 = fly(t, [[out, 900, 620, 1.08], [LE(3) + 0.8, 900, 560, 1.2]]),
    trip = pr(t, wd(3, 'leave') - 0.75, wd(3, 'leave') + 0.05, lin),
    free = pr(t, wd(3, 'leave') + 0.05, LE(3) + 0.7, lin);
  const pair = (late: boolean) => (
    <Close t={t} v={late ? v4 : v} y={870} behind={<Kid t={t} id="sip" x={SIP.x} y={SIP.y} gh={SIP.gh} flip mood={late && t > wd(3, 'leave') ? 'shock' : 'calm'} lx={0.8} ly={0.6} shut={!late && t > tag + 0.2 && t < tag + 0.9 ? 1 : 0} />}>
      <Glow x={gx} y={gy - 180} r={430} c="#fff0b0" o={0.8} />
      <Glass t={t} x={1590} y={gy - 24} s={0.98} who="warm" fizz={0.5} mood={late ? 'happy2' : 'sly'} lx={-0.9} hl={[-168, -80]} hr={[168, -80]} />
      <Glass t={t} x={gx} y={gy} s={gs} who="cold" fizz={0.42} mood={late ? 'shock' : t > tag ? 'laugh' : 'happy2'} lx={0.3} ly={-0.4} hl={[-170, -110]} hr={[166, -110]} bl={-50} br={50} />
      {late && trip > 0 && trip < 1 && (
        <Gas t={t} x={mix(gx + 40, mx - 8, trip)} y={mix(gy - 300, my, trip)} r={17} sq={-0.6} seed={3} feel="squash" />
      )}
      {late && free > 0 && <Gas t={t} x={mx - 60 - free * 210 + sn(t, 1) * 20} y={my - 40 - free * 330} r={20 + 26 * popIn(t, wd(3, 'leave') + 0.05)} seed={3} feel="joy" />}
      {late && <Bubbles t={t} x={gx - 20} y={gy - 330} h={430} n={14} w={190} r={13} v={0.42} />}
      {late && <Bubbles t={t} x={1580} y={gy - 340} h={430} n={12} w={160} r={12} v={0.45} seed={4} />}
    </Close>
  );
  return (
    <g>
      <Paint />
      {p < 1 && t < out && pair(false)}
      {t < out && (
        <Badge t={t} a={tag} b={dive + 0.1} x={400} y={300} s={1.25} c="#ff8a1f" hi="ALSO A">
          solution
        </Badge>
      )}
      {t < out ? (
        <Iris id="i3" x={820} y={600} p={p} c="#ffd76a">
          <Hall t={t} id="fizzworld" v={cv} c="#fff6d0" pinned={<Glow x={960} y={60} r={520} c="#ffffff" o={0.75} />}>
            <Host t={t} x={330} y={1010} s={0.82} mood={tight ? 'worry' : 'happy2'} lx={0.8} ly={-0.4} hl={[-180, -190]} hr={[190, -310 + sn(t, 0.7) * 16]} />
            <GasCrowd t={t} n={18} r={42} box={[560, 1800, 420, 1000]} seed={2} feel={(i) => (tight ? (i % 3 ? 'squash' : 'shock') : t > off ? 'joy' : 'ok')} gone={(i) => (i % 6 === 1 ? (t - off - 0.35 - i * 0.03) / 1.5 : 0)} to={[960, -60]} clear={[960, 620, 230]} />
            {/* pushed in through the neck */}
            <GasCrowd t={t} n={14} r={42} box={[420, 1760, 170, 480]} seed={8} came={(i) => (t - push - i * 0.075) / 0.5} feel={(i) => (tight ? 'squash' : t < lid ? 'shock' : i % 2 ? 'joy' : 'ok')} gone={(i) => (i % 4 === 2 ? (t - off - 0.2 - i * 0.03) / 1.2 : 0)} to={[960, -60]} />
            {/* the one to remember */}
            <Gas t={t} x={mix(960, 1000, heroOut)} y={mix(620, -60, heroOut) + sn(t, 2.4) * 10} r={mix(108, 60, heroOut) * popIn(t, dive + 0.2)} seed={3} feel={tight ? 'squash' : heroOut > 0 ? 'joy' : t > cd - 0.1 && t < push ? 'joy' : 'ok'} sq={tight * 0.5} look={0} />
            {down > 0 && (
              <g transform={`translate(${960 + up * 420} ${mix(-420, 96, down) - up * 620}) rotate(${up * 50 + (tight ? Math.sin(t * 40) * 0.5 : 0)})`}>
                <Cap x={0} y={0} s={8.8} sw={1.1} />
              </g>
            )}
            {t > off && <Rays x={960} y={0} c="#ffffff" o={0.5 * (1 - pr(t, off, off + 1.2))} a={t * 20} />}
          </Hall>
          <Badge t={t} a={cd - 0.1} b={push - 0.05} x={960} y={905} s={1.1} c="#7a52e6" hi="HELLO, I AM">
              carbon dioxide
            </Badge>
          <Big t={t} a={off + 0.06} x={960} y={330} s={170} c="#7a52e6" r={-5}>
            pssst!
          </Big>
        </Iris>
      ) : (
        pair(true)
      )}
      <Froth t={t} a={out} />
    </g>
  );
};

/* 4  Hot tea takes in more sugar than cold tea ... should win. */
const S4: React.FC<T> = ({t}) => {
  const first = wd(4, 'takes') - 0.3,
    cold = wd(4, 'cold'),
    dive = wd(4, 'So') - 0.28,
    best = wd(4, 'better'),
    cut = wd(4, 'glass') - 0.42,
    give = wd(4, 'win') - 0.25;
  const HX = 690,
    CX = 1230,
    MY = 1000,
    N = 6;
  const v = fly(t, [[L(4) - 0.4, 960, 560, 1.08], [first + 0.5, 880, 568, 1.2], [cold - 0.1, 1040, 550, 1.2], [dive - 0.35, 1040, 552, 1.21], [dive + 0.35, 700, 850, 3.4]]),
    round = t * 7;
  const p = pr(t, dive - 0.02, dive + 0.5, ei);
  const hv = fly(t, [[dive, 960, 760, 1.6], [dive + 1, 960, 560, 1.06], [best, 960, 540, 1.1], [cut, 960, 540, 1.16]]);
  const tv = knock(fly(t, [[cut, 960, 560, 1.06], [give - 0.6, 1100, 590, 1.18], [give + 0.3, 1200, 620, 1.36], [LE(4) + 1.2, 1130, 600, 1.24]]), t, give + 0.3, 14);
  const plop = (hot: boolean) =>
    [...Array(N)].map((_, i) => {
      const a = first + i * 0.36 + (hot ? 0 : 0.18),
        d = t - a;
      if (d < 0) return null;
      const f = cl(d / 0.34),
        sink = cl((d - 0.34) / 0.5),
        melt = hot || i === 0 ? cl((d - 0.5) / 0.75) : 0,
        k = i - 1,
        rest: P = hot ? [Math.cos(round * 0.5 + i) * 70, -110] : [-84 + k * 42, k % 2 ? -62 : -34],
        X = mix(sn(i, 3.3) * 40 + (hot ? 62 : 0), rest[0], sink),
        Y = d < 0.34 ? mix(-640, -226, f * f) : mix(-226, rest[1], eo(sink));
      return (
        <g key={i}>
          {melt < 1 && <Cube t={t} x={X} y={Y} r={(hot ? 33 : mix(33, 25, sink)) * (1 - melt)} kind="sugar" seed={i + (hot ? 0 : 11)} feel={hot ? 'joy' : d < 0.8 ? 'shock' : 'sad'} a={d < 0.4 ? d * 500 : hot ? round * 30 : (i % 3) * 7 - 7} hat={d > 0.34 || i % 2 > 0} />}
          {melt > 0.2 &&
            [...Array(9)].map((_, j) => {
              const g = round * 0.35 + j * 0.7 + i,
                q = cl((melt - 0.2) * 1.4);
              return <circle key={j} cx={mix(X, Math.cos(g) * 104 * rnd(j + i * 3), q)} cy={mix(Y, -30 - rnd(j * 7 + i) * 180, q)} r={4.5} fill="#fff" opacity={0.85} />;
            })}
        </g>
      );
    });
  const bx = 600,
    [hx, hy] = at('stir', bx, 884, 760, 416, 524);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Lounge t={t} v={v}>
          <ellipse cx={bx} cy={884} rx={130} ry={14} fill="#5b6f9a" opacity={0.25} />
          <Kid t={t} id="stir" x={bx} y={884} gh={760} mood={t > cold ? 'worry' : 'happy2'} lx={0.8} ly={0.8} />
          <Glow x={HX} y={850} r={330} c="#fff3cf" o={0.7} />
          <Glow x={CX} y={850} r={330} c="#ffffff" o={0.6} />
          <g transform={`rotate(${Math.cos(round) * 3} ${hx} ${hy})`}>
            <Spoon x={HX + 6} y={hy + 298} s={1.5} a={-1} />
          </g>
          <Mug t={t} x={HX} y={MY} s={1.0} hot mood={t > first + 0.3 ? 'laugh' : 'happy2'} tint={1}>
            {plop(true)}
          </Mug>
          <Mug t={t} x={CX} y={MY} s={1.0} mood={t > cold ? 'worry' : 'calm'} ly={t > cold ? 0.8 : 0}>
            {plop(false)}
          </Mug>
          {/* cubes still in the air */}
          {[0, 1].map((k) =>
            [...Array(N)].map((_, i) => {
              const d = t - (first + i * 0.36 + (k ? 0.18 : 0));
              return d > 0 && d < 0.34 ? <Cube key={k + '_' + i} t={t} x={(k ? CX : HX + 62) + sn(i, 3.3) * 40} y={MY + mix(-640, -226, (d / 0.34) ** 2)} r={33} kind="sugar" seed={i + (k ? 11 : 0)} feel="joy" a={d * 500} /> : null;
            }),
          )}
        </Lounge>
      )}
      {p < 1 && (
        <g>
          <Badge t={t} a={wd(4, 'Hot')} b={dive - 0.1} x={196} y={905} s={0.9} c={CORAL} hi="SO WELCOMING">
            hot tea
          </Badge>
          <Badge t={t} a={cold - 0.05} b={dive - 0.1} x={1690} y={905} s={0.9} c={AQUA} hi="HOUSE FULL">
            cold tea
          </Badge>
        </g>
      )}
      {t < cut ? (
        <Iris id="i4" x={960} y={600} p={p} c="#ffe08a">
          <Hall t={t} id="warmhall" v={hv} c="#fff6d0" pinned={<Glow x={960} y={160} r={620} c="#ffffff" o={0.55 + 0.1 * sn(t, 2)} />}>
            <Place id="warmhall_lit" v={hv} d={0.6} op={pr(t, best - 0.4, best + 0.3)} />
            <Rays x={960} y={120} c="#ffffff" o={0.3} a={t * 6} n={12} />
            {spots(20, 60, 1860, 330, 880, 6).map(([X, Y], i) => {
              const a = dive + 0.25 + i * 0.07,
                q = pr(t, a, a + 0.8);
              return t < a || (Math.abs(X - 960) < 520 && Y < 420) ? null : <Cube key={i} t={t} x={mix(i % 2 ? -120 : 2040, X, q) + sn(t, 3, rnd(i)) * 14} y={mix(1000, Y, q) - Math.sin(q * Math.PI) * 120} r={30} kind="sugar" seed={i} feel={i % 3 ? 'joy' : 'ok'} legs={q < 1} go={1} />;
            })}
            <Host t={t} x={960} y={1010} s={1.1} mood={t > best ? 'laugh' : 'happy2'} warm hl={[-230, -300 + sn(t, 0.8) * 26]} hr={[230, -300 - sn(t, 0.8) * 26]} />
            {/* somebody is already looking for the way out */}
            <g>
              <Gas t={t} x={mix(1500, 1040, pr(t, best - 0.3, cut + 0.3, lin))} y={mix(300, 120, pr(t, best - 0.3, cut + 0.3, lin)) + Math.abs(sn(t, 0.4)) * -14} r={42 * popIn(t, best - 0.4)} seed={3} look={sn(t, 1.1) > 0 ? 1 : -1} />
              {t > best - 0.4 && <rect x={mix(1500, 1040, pr(t, best - 0.3, cut + 0.3, lin)) + 34} y={mix(300, 120, pr(t, best - 0.3, cut + 0.3, lin)) + 20} width={44} height={34} rx={6} fill="#c98a4a" stroke="#4a2413" strokeWidth={4} />}
            </g>
          </Hall>
          <Big t={t} a={best - 0.05} b={cut} x={960} y={290} s={118}>
            better solvent?
          </Big>
        </Iris>
      ) : (
        <Terrace
          t={t}
          v={tv}
          fish={-1}
          behind={
            <g>
              <Umbrella t={t} x={500} y={930} s={0.92} />
              <Kid t={t} id="judge" x={960} y={1190 - bump(t, give - 0.1, 0.4) * 30} gh={880} mood={t > give ? 'laugh' : 'happy2'} lx={0.9} ly={0.4} a={t > give - 0.4 ? 3 : sn(t, 2) * 1.5} />
            </g>
          }
        >
          <Shade x={520} />
          <path d="M1450 215L1230 1040H1590L1550 215Z" fill="#fff6c4" opacity={0.36} />
          <Glow x={WARMX} y={830} r={380} c="#ffe27a" o={0.9} />
          <Rivals
            t={t}
            cold={{mood: t > give + 0.2 ? 'calm' : 'worry', lx: 0.9, hl: [mix(-120, -30, Math.abs(sn(t, 0.9))), -60], hr: [mix(120, 30, Math.abs(sn(t, 0.9))), -60], bl: -40, br: 40}}
            warm={{mood: t > give + 0.3 ? 'laugh' : 'sly', fizz: 0.7, hl: [-150, -250 + sn(t, 0.7) * 14], hr: [150, -250 - sn(t, 0.7) * 14], bl: 60, br: -60, sq: bump(t, give + 0.3, 0.35)}}
          />
          <Heat t={t} x={WARMX + 10} y={640} w={210} />
          {t > give - 0.1 && <Rosette t={t} x={mix(1310, WARMX + 74, pr(t, give - 0.1, give + 0.3, eio))} y={mix(480, 770, pr(t, give - 0.1, give + 0.3, ei))} s={mix(1.5, 0.84, pr(t, give - 0.1, give + 0.3))} a={sn(t, 1.6) * 8} />}
          <Confetti t={t} a={give + 0.3} x={WARMX} y={760} n={34} v={760} life={2} />
        </Terrace>
      )}
      <Froth t={t} a={cut} />
    </g>
  );
};

/* 5  It does not. It fizzes like mad ... still tickling your nose. */
const LAMPS: [number, number, number][] = [[568, 128, 122], [1372, 165, 114], [730, 352, 72], [1212, 375, 60], [758, 20, 64], [1180, 0, 78]];
const S5: React.FC<T> = ({t}) => {
  const no = wd(5, 'not'),
    mad = wd(5, 'fizzes') - 0.1,
    dive = wd(5, 'loses') - 0.12,
    out = wd(5, 'and') - 0.2,
    flat = wd(5, 'flat'),
    cold = wd(5, 'cold') + 0.06,
    tick = wd(5, 'tickling') - 0.3;
  const boil = pr(t, mad, mad + 0.5),
    v = knock(fly(t, [[L(5) - 0.4, 1060, 640, 1.12], [no, 1220, 640, 1.34], [mad + 0.3, 1230, 600, 1.2], [dive - 0.2, 1240, 560, 1.12], [dive + 0.4, 1250, 780, 6]]), t, mad + 0.1, 18, 1.8),
    p = pr(t, dive - 0.05, dive + 0.45, ei);
  const hv = fly(t, [[dive, 960, 700, 1.5], [dive + 0.9, 960, 480, 1.06], [out, 960, 420, 1.1]]);
  const fv = fly(t, [[out, 1180, 600, 1.18], [flat, 1240, 620, 1.34], [cold, 1240, 620, 1.36]]),
    droop = pr(t, flat - 0.1, flat + 0.35, back);
  const cv = fly(t, [[cold, 960, 620, 1.06], [tick, 985, 580, 1.13], [LE(5) + 0.8, 990, 575, 1.17]]),
    swap = pr(t, tick, tick + 0.55, eio);
  const KX = 1240,
    KY = 1320,
    KH = 1060,
    [nx, ny] = at('tickle', KX, KY, KH, 214, 222);
  return (
    <g>
      <Paint />
      {p < 1 && t < out && (
        <Close t={t} v={v}>
          <Glow x={1270} y={700} r={560} c="#fff0b0" o={0.85} />
          <Ice t={t} x={600} y={928} s={1.06} part="back" />
          <Glass t={t} x={600 - boil * 16} y={912} s={1.04} who="cold" fizz={0.32} mood={boil > 0 ? 'shock' : 'calm'} lx={0.9} a={boil * -5} hl={[-160, -80]} hr={boil > 0.3 ? [130, -290] : [160, -90]} open />
          <Ice t={t} x={600} y={928} s={1.06} part="front" />
          {boil > 0 &&
            [...Array(90)].map((_, i) => {
              const q = (t * (0.9 + rnd(i) * 0.7) + rnd(i * 3)) % 1,
                d = (rnd(i * 5) - 0.5) * 2,
                X = 1270 + d * (90 + 330 * q),
                Y = 500 - (330 + rnd(i * 7) * 420) * q * 1.5 + 640 * q * q;
              return <circle key={i} cx={X} cy={Y} r={(10 + rnd(i * 9) * 30) * boil * (1 - q * 0.4)} fill="#fff7dc" fillOpacity={0.75} stroke="#ffa52e" strokeWidth={4} />;
            })}
          <Glass t={t} x={1270 + Math.sin(t * 57) * 7 * boil} y={930} s={1.32} who="warm" fizz={0.6 + boil * 0.4} level={1 + boil * 0.06} mood={t < no - 0.1 ? 'sly' : t < mad ? 'calm' : t < mad + 0.7 ? 'laugh' : 'shock'} lx={t < mad ? sn(t, 0.9) : 0} ly={t > mad + 0.7 ? -0.9 : 0} a={Math.sin(t * 43) * 2.4 * boil} sq={boil * 0.4 * sn(t, 0.26)} hl={[-178, -220 - 60 * boil]} hr={[178, -220 - 60 * boil]} open />
          <Foam t={t} x={1270} y={488} s={1.32} k={boil} run={(t - mad) * 0.75} />
          <g transform={`rotate(${t > no ? Math.sin((t - no) * 9) * 26 * Math.exp((no - t) * 0.6) : 0} 1366 560)`}>
            <Rosette t={t} x={1404} y={590} s={0.94} a={sn(t, 1.4) * 5} />
          </g>
          <Heat t={t} x={1500} y={600} w={150} o={1 - boil} />
        </Close>
      )}
      {t < out && (
        <Iris id="i5" x={960} y={620} p={p} c="#ffe08a">
          <Hall
            t={t}
            id="fizzworld"
            v={hv}
            c="#fff6d0"
            pinned={
              <g>
                <Glow x={960} y={60} r={560} c="#ffffff" o={0.85} />
                {LAMPS.map(([x, y, r], i) => {
                  const on = 1 - pr(t, dive + 0.55 + i * 0.17, dive + 0.65 + i * 0.17);
                  return (
                    <g key={i}>
                      <Glow x={x} y={y} r={r * 2.4} c="#fff3b0" o={on} />
                      <circle cx={x} cy={y} r={r} fill="#e9e2ee" opacity={0.86 * (1 - on)} />
                    </g>
                  );
                })}
              </g>
            }
          >
            <Host t={t} x={420} y={1010} s={0.86} warm mood="shock" lx={0.7} ly={-0.9} hl={[-180, -200]} hr={[180, -330 + sn(t, 0.4) * 24]} />
            <GasCrowd t={t} n={30} r={44} box={[60, 1860, 230, 1000]} seed={2} clear={[420, 850, 270]} gone={(i) => (t - dive - 0.1 - rnd(i * 3) * 0.75) / 0.8} to={[960, -140]} feel={() => 'joy'} />
            {/* the last one remembers its suitcase */}
            <g>
              <Gas t={t} x={mix(1560, 1080, pr(t, dive + 0.5, out + 0.3, lin))} y={mix(840, 330, pr(t, dive + 0.5, out + 0.3, lin)) - Math.abs(sn(t, 0.36)) * 24} r={56} seed={3} look={-1} feel="ok" />
              <rect x={mix(1560, 1080, pr(t, dive + 0.5, out + 0.3, lin)) + 46} y={mix(840, 330, pr(t, dive + 0.5, out + 0.3, lin)) + 22 - Math.abs(sn(t, 0.36)) * 24} width={62} height={48} rx={9} fill="#c98a4a" stroke="#4a2413" strokeWidth={5} />
            </g>
          </Hall>
        </Iris>
      )}
      {t >= out && t < cold && (
        <Terrace t={t} v={fv} fish={0.2} behind={<Kid t={t} id="bored" x={1130} y={1210} gh={880} mood="worry" shut={0.35} lx={0.8} ly={0.8} a={droop * 2} />}>
          <Shade x={520} />
          <path d="M1450 215L1230 1040H1590L1550 215Z" fill="#fff6c4" opacity={0.36} />
          <Rivals t={t} cold={{mood: 'worry', lx: 0.9}} wx={1420} warm={{fizz: 0, mood: t < flat ? 'shock' : 'worry', ly: 0.5, sq: droop * 0.35, hl: [mix(-170, -120, droop), mix(-200, -16, droop)], hr: [mix(170, 120, droop), mix(-200, -16, droop)], level: 0.97}} />
          <Rosette t={t} x={1496} y={778 + droop * 14} s={0.8} a={12 + droop * 34} />
        </Terrace>
      )}
      {t >= out && (
        <Big t={t} a={flat - 0.05} b={cold - 0.05} x={420} y={260} s={170} c="#8a7f9c" r={-3}>
          flat.
        </Big>
      )}
      {t >= cold && (
        <Close t={t} v={cv} y={850} behind={<Kid t={t} id="tickle" x={KX + Math.sin(t * 30) * 3} y={KY - Math.abs(sn(t, 0.42)) * 16} gh={KH} mood="laugh" a={sn(t, 0.84) * 3} />}>
          <Glow x={690} y={700} r={480} c="#fff0b0" o={0.8} />
          <Ice t={t} x={690} y={996} s={1.26} part="back" />
          <Glass t={t} x={690} y={978} s={1.26} who="cold" fizz={0.34} mood={t > tick + 0.3 ? 'laugh' : 'happy2'} lx={0.8} ly={-0.4} hl={[-165, t > tick + 0.4 ? -250 : -90]} hr={[165, t > tick + 0.4 ? -250 : -90]} a={sn(t, 0.84) * 2} open />
          <Ice t={t} x={690} y={996} s={1.26} part="front" />
          {/* tiny guests on their way to his nose */}
          {[...Array(12)].map((_, i) => {
            const q = (t * 0.52 + i / 12) % 1;
            return (
              <g key={i} opacity={cl(q * 8) * cl((1 - q) * 9)}>
                {i % 3 ? (
                  <circle cx={mix(720, nx - 24, q) + sn(t, 0.9, i * 0.3) * 22} cy={mix(590, ny, eo(q)) - Math.sin(q * Math.PI) * 60} r={9 + (i % 4) * 4} fill="#fffbe8" fillOpacity={0.8} stroke="#ffc65a" strokeWidth={4} />
                ) : (
                  <Gas t={t} x={mix(720, nx - 125, q) + sn(t, 0.9, i * 0.3) * 22} y={mix(590, ny, eo(q)) - Math.sin(q * Math.PI) * 60} r={26} seed={i * 3} feel="joy" />
                )}
              </g>
            );
          })}
          <Glass t={t} x={1660} y={990} s={1.0} who="warm" fizz={0} mood="worry" lx={-0.8} ly={0.3} sq={0.3} hl={[-126, -16]} hr={[126, -16]} />
          <Rosette t={t} x={mix(1732, 782, swap)} y={mix(752, 664, swap) - Math.sin(swap * Math.PI) * 360} s={mix(0.8, 1, swap)} a={swap * 720 + sn(t, 1.5) * 6} />
          <Confetti t={t} a={tick + 0.55} x={782} y={660} n={30} v={760} life={2} />
        </Close>
      )}
      <Froth t={t} a={out} />
      <Froth t={t} a={cold} c="#8fe3ee" c2="#d6f8fc" />
    </g>
  );
};

/* 6  ... is called its solubility. For sugar, heat makes more room. For a gas, heat holds the door open. */
const S6: React.FC<T> = ({t}) => {
  const word = wd(6, 'solubility'),
    sugar = wd(6, 'For') - 0.2,
    room = wd(6, 'makes'),
    gas = wd(6, 'For', 2) - 0.15,
    door = wd(6, 'holds') - 0.2,
    D = kf(t, [[room, 960], [room + 0.6, 640], [gas - 0.2, 640], [gas, 960]]),
    open = pr(t, door, door + 0.5),
    isGas = t > gas;
  const vL = fly(t, [[L(6) - 0.4, 960, 560, 1.0], [word, 960, 560, 1.05], [sugar, 960, 560, 1.0], [gas, 960, 560, 1.0], [LE(6) + 1, 960, 540, 1.06]]),
    vR = knock(fly(t, [[L(6) - 0.4, 960, 560, 1.0], [word, 960, 560, 1.05], [sugar, 960, 560, 1.0], [gas, 960, 560, 1.0], [door, 960, 540, 1.0], [LE(6) + 0.8, 960, 470, 1.1]]), t, door + 0.05, 16);
  /** sugar guests come in until the room is full */
  const fill = (n: number, x0: number, x1: number, a: number, seed: number) =>
    spots(n, x0, x1, 330, 830, seed).map(([X, Y], i) => {
      const s = a + i * 0.055,
        q = pr(t, s, s + 0.6);
      return t < s || (Math.abs(X - 960) < 150 && Y > 540) ? null : <Cube key={seed + '_' + i} t={t} x={X + sn(t, 3, rnd(i)) * 12} y={mix(-120, Y, q) + sn(t, 2.6, rnd(i * 3)) * 10} r={27} kind="sugar" seed={i + seed} feel={q < 1 ? 'shock' : i % 2 ? 'joy' : 'ok'} />;
    });
  const side = (hot: boolean, v: View, mid: number) => {
    const id = hot ? 'warmhall' : 'coolhall',
      sh = mid - 960,
      wide = hot ? 1920 - D : D;
    return (
      <g transform={`translate(${sh} 0)`}>
        <Place id={id} v={v} d={0.6}>
          {hot && <Glow x={960} y={150} r={420 + open * 260} c="#ffffff" o={0.4 + open * 0.55} />}
        </Place>
        {hot && open > 0 && <Place id="warmhall_lit" v={v} d={0.6} op={open} />}
        <Layer v={v}>
          {hot && open > 0 && <Rays x={960} y={120} c="#ffffff" o={0.45 * open} a={t * 8} n={14} />}
          {!isGas ? (
            <g>
              <Host t={t} x={960} y={1000} s={0.74} warm={hot} mood={t < sugar ? 'calm' : hot ? 'laugh' : t > room ? 'worry' : 'happy2'} ly={t < room ? -0.5 : 0} hl={hot || t < room ? [-200, -300 + sn(t, 0.7) * 20] : [-150, -190]} hr={hot || t < room ? [200, -300 - sn(t, 0.7) * 20] : [150, -190]} />
              {fill(11, 600, 1320, L(6) + 0.1, hot ? 5 : 9)}
              {/* the warm room takes many more, well before the gas comes in */}
              {hot && fill(18, 960 - wide / 2 + 60, 960 + wide / 2 - 60, sugar + 0.1, 21)}
              {/* no more room: these stay whole, at the bottom */}
              {!hot &&
                t > sugar &&
                [...Array(5)].map((_, i) => {
                  const s = sugar + i * 0.13,
                    q = pr(t, s, s + 0.42, ei);
                  return t < s ? null : <Cube key={i} t={t} x={960 + [-215, -145, 150, 220, 186][i]} y={mix(-100, i === 4 ? 938 : 1000, q) - bump(t, s + 0.42, 0.3) * 26} r={33} kind="sugar" seed={i + 40} feel={q < 1 ? 'shock' : 'sad'} a={(i % 3) * 6 - 6} />;
                })}
            </g>
          ) : (
            <g>
              <GasCrowd
                t={t}
                n={16}
                r={44}
                box={[540, 1380, 300, 880]}
                seed={hot ? 3 : 7}
                came={(i) => (t - gas - 0.05 - i * 0.02) / 0.4}
                gone={hot ? (i) => (i % 8 === 5 ? 0 : (t - door - 0.35 - rnd(i * 5) * 1.0) / 1.05) : (i) => (i === 3 ? (t - door - 0.6) / 2.4 : 0)}
                to={[960, hot ? 110 : -120]}
                feel={(i) => (hot ? (t > door ? 'joy' : 'ok') : t > door ? (i % 3 ? 'joy' : 'ok') : 'ok')}
                dance={hot ? 0 : pr(t, door, door + 0.5)}
              />
              {hot ? (
                <Host t={t} x={960 + Math.sin(t * 5) * (t > door ? 170 : 0)} y={1000 - Math.abs(Math.sin(t * 10)) * (t > door ? 22 : 0)} s={0.74} warm mood={t > door ? 'shock' : 'calm'} ly={t > door ? -0.8 : 0} a={t > door ? Math.cos(t * 5) * 8 : 0} hl={t > door ? [-150, -360] : [-190, -150]} hr={t > door ? [130, -330] : [190, -150]} coats={t > door ? 4 : 0} />
              ) : (
                <Host t={t} x={960} y={1000 - Math.abs(sn(t, 1.04)) * 14} s={0.74} mood="laugh" a={sn(t, 1.04) * 6} hl={[-190, -260 + sn(t, 1.04) * 60]} hr={[190, -260 - sn(t, 1.04) * 60]} />
              )}
            </g>
          )}
        </Layer>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <clipPath id="left6">
        <rect x={-10} y={-10} width={D + 10} height={1100} />
      </clipPath>
      <clipPath id="right6">
        <rect x={D} y={-10} width={1930 - D} height={1100} />
      </clipPath>
      <g clipPath="url(#left6)">{side(false, vL, D / 2)}</g>
      <g clipPath="url(#right6)">{side(true, vR, (D + 1920) / 2)}</g>
      <rect x={D - 9} y={-10} width={18} height={1100} fill="#fff" stroke="#17364a" strokeWidth={5} />
      <Motes t={t} n={20} c="#ffffff" o={0.7} r={5} vy={-26} />
      <Thermo t={t} x={D - 86} y={820} s={0.72} v={0.16} />
      <Thermo t={t} x={1920 - 96} y={820} s={0.72} v={0.92} />
      <Badge t={t} a={L(6) - 0.2} x={Math.max(210, D * 0.24)} y={150} s={0.86} c={AQUA} hi="PARTY AT THE">
        cold hall
      </Badge>
      <Badge t={t} a={L(6) - 0.1} x={1920 - 240} y={150} s={0.86} c={CORAL} hi="PARTY AT THE">
        warm hall
      </Badge>
      <Big t={t} a={word - 0.05} b={sugar + 0.05} x={960} y={420} s={180}>
        solubility
      </Big>
      <Big t={t} a={room} b={gas} x={(D + 1920) / 2} y={318} s={104}>
        more room!
      </Big>
      <Big t={t} a={room + 0.25} b={gas} x={D / 2} y={330} s={92} c="#0f93aa">
        full
      </Big>
      <Big t={t} a={door + 0.4} x={1440} y={1004} s={92} c="#7a52e6">
        bye, gas!
      </Big>
      <Big t={t} a={door + 0.65} x={480} y={1004} s={92} c="#0f93aa">
        we stay
      </Big>
      <Froth t={t} a={gas - 0.05} c="#b9a2ff" c2="#e5dbff" />
    </g>
  );
};

/* 7  So, one flat drink. A small tragedy. But more water is standing in this sun. And somebody lives in it. */
const TX = 1290,
  TKY = 1046;
const S7: React.FC<T> = ({t}) => {
  const trag = wd(7, 'tragedy'),
    go = wd(7, 'But') - 0.05,
    stop = wd(7, 'sun') + 0.2,
    eyes = wd(7, 'somebody') + 0.1;
  const v = fly(t, [[L(7) - 0.4, 1030, 590, 1.32], [trag, 1050, 610, 1.42], [go, 960, 560, 1.05]]),
    S = 2150,
    s = S * pr(t, go + 0.15, stop, eio),
    vel = t > go + 0.15 && t < stop ? Math.sin(((t - go - 0.15) / (stop - go - 0.15)) * Math.PI) : 0,
    kx = kf(t, [[go, 960], [go + 0.6, 820], [stop, 620], [stop + 0.6, 470]]),
    step = Math.abs(sn(t, 0.56)) * 22 * (t > go && t < stop + 0.6 ? 1 : 0);
  const v2 = fly(t, [[stop - 0.1, 960, 540, 1.05], [eyes, 1130, 590, 1.2], [wd(7, 'lives') + 0.4, 1290, 740, 1.6], [LE(7) + 1.4, 1290, 745, 1.7]]);
  const rise = pr(t, eyes, eyes + 1.35, eio);
  const fish = <FishFront t={t} x={0} y={mix(80, -196, rise)} s={1.02} lid={0.46} ly={-0.1} />;
  return (
    <g>
      <Paint />
      {t < go ? (
        <Terrace t={t} v={v} fish={0} behind={<Kid t={t} id="bored" x={1010} y={1200} gh={880} mood="worry" shut={0.4} lx={0.7} ly={0.9} a={sn(t, 3) * 2} />}>
          <Shade x={480} />
          <path d="M1450 215L1230 1040H1590L1550 215Z" fill="#fff6c4" opacity={0.36} />
          <Rivals t={t} cx={660} cold={{mood: 'worry', shut: 1, a: sn(t, 1.8) * 4, hl: [-170, -240], hr: [150 + sn(t, 0.9) * 20, -200], bl: 40, br: 60}} wx={1370} warm={{fizz: 0, level: 0.97, mood: 'worry', ly: 0.7, sq: 0.3, hl: [-122, -16], hr: [122, -16]}} />
          <Violin t={t} x={506} y={800} s={1.0} a={-30} />
          {[0, 1, 2].map((i) => {
            const q = (t * 0.45 + i / 3) % 1;
            return (
              <g key={i} transform={`translate(${450 - q * 60 + sn(t, 1.2, i * 0.3) * 20} ${720 - q * 300}) scale(${0.8 + q * 0.6})`} opacity={Math.sin(q * Math.PI)} fill="#17364a" stroke="#fff" strokeWidth={6} paintOrder="stroke">
                <path d="M8 -56L34 -48V-34L14 -40V8A13 10 0 1 1 8 0Z" />
              </g>
            );
          })}
          {/* the last bubble it has */}
          {t > L(7) && t < trag && <circle cx={1370 + sn(t, 1) * 14} cy={690 - (t - L(7)) * 46} r={14} fill="#fffbe8" fillOpacity={0.7} stroke="#ffc65a" strokeWidth={4} />}
          <Poof t={t} a={trag} x={1370} y={690 - (trag - L(7)) * 46} r={46} n={7} c="#fff" />
          <path d={`M${1348} ${892 + ((t * 60) % 70)}q9 13 0 18q-9 -5 0 -18`} fill="#bfeefa" stroke="#4db4d0" strokeWidth={3} />
        </Terrace>
      ) : t < stop - 0.02 ? (
        <g>
          {/* one long walk: the terrace on the left, the corner with the tank on the right */}
          <g transform={`translate(${-s} 0)`}>
            <Pic id="terrace" x={-96} y={-54} w={2112} />
            <Rivals t={t} cold={{mood: 'calm', lx: 0.9}} warm={{fizz: 0, level: 0.97, mood: 'worry', lx: 0.9, sq: 0.3, hl: [-122, -16], hr: [122, -16]}} />
          </g>
          <g transform={`translate(${S - s} 0)`}>
            <Pic id="aquarium" x={-96} y={-54} w={2112} />
          </g>
          <ellipse cx={kx + 10} cy={944} rx={150} ry={14} fill="#5b6f9a" opacity={0.28} />
          <Kid t={t} id="walk" x={kx} y={942 - step} gh={800} mood={vel > 0.1 ? 'happy2' : 'calm'} lx={0.9} a={sn(t, 1.12) * 3} />
          {[0, 1, 2, 3].map((i) => <Poof key={i} t={t} a={go + 0.35 + i * 0.4} x={kx - 110} y={940} r={50} n={6} c="#fff6e6" seed={i} />)}
          <g transform={`translate(${-s} 0)`}>
            <Over id="terrace" d={TERRACE_TABLE} />
            <Rivals t={t} cold={{mood: 'calm', lx: 0.9}} warm={{fizz: 0, level: 0.97, mood: 'worry', lx: 0.9, sq: 0.3, hl: [-122, -16], hr: [122, -16]}} />
          </g>
          <g transform={`translate(${S - s} 0)`}>
            <Over id="aquarium" d={AQUA_SHELF} />
            <Tank t={t} x={TX} y={TKY} hot={1} />
            {/* the white wall between them */}
            <rect x={-330} y={-60} width={330} height={1200} fill="#fdf9f2" stroke="#b9a99a" strokeWidth={5} />
            <rect x={-330} y={-60} width={90} height={1200} fill="#e3e4ee" />
            {[...Array(26)].map((_, i) => (
              <g key={i} transform={`translate(${-190 + rnd(i * 3) * 150} ${(i / 26) * 1120}) rotate(${rnd(i) * 360})`}>
                <path d="M0 0Q30 -34 62 0Q30 26 0 0Z" fill={i % 2 ? '#6fb36a' : '#4f9a5c'} stroke="#2f6b45" strokeWidth={3} />
                {i % 3 === 0 && [0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-15} rx={10} ry={15} fill="#ff8fa8" stroke="#d65f80" strokeWidth={2} transform={`rotate(${a})`} />)}
              </g>
            ))}
          </g>
          <Petals t={t} n={12} />
        </g>
      ) : (
        <Deck t={t} v={v2} behind={<Kid t={t} id="walk" x={kx} y={942 - step} gh={800} mood={t > eyes ? 'shock' : 'calm'} lx={0.9} ly={0.5} />}>
          <path d={`M${TX + 90} -60L${TX - 420} 1060H${TX + 420}L${TX + 330} -60Z`} fill="#fff6c4" opacity={0.36} />
          <Tank t={t} x={TX} y={TKY} hot={1} behind={fish} />
          <Heat t={t} x={TX} y={606} w={420} />
          <rect x={TX - 330} y={TKY - 370} width={660} height={350} fill="#fff6c4" opacity={0.12 + 0.05 * sn(t, 2.3)} />
        </Deck>
      )}
    </g>
  );
};
/** the corner of the terrace where the tank stands; children stand on the shelf */
const Deck: React.FC<{t: number; v: View; behind?: any; children?: any}> = ({t, v, behind, children}) => (
  <g>
    <Place id="aquarium" v={v} d={1}>
      <Clouds t={t} y={190} n={3} c="#ffffff" o={0.5} v={24} s={0.6} seed={9} />
      {behind}
      <Over id="aquarium" d={AQUA_SHELF} />
      {children}
    </Place>
    <Petals t={t} n={12} seed={3} />
  </g>
);

/* 8  A fish needs a gas too: oxygen ... comes up to the top, and gulps. */
const S8: React.FC<T> = ({t}) => {
  const oxy = wd(8, 'oxygen'),
    warm = wd(8, 'Warmer') - 0.15,
    less = wd(8, 'Less'),
    up = wd(8, 'comes') - 0.35,
    pond = wd(8, 'and') + 0.02,
    gulp = wd(8, 'gulps');
  const v = fly(t, [[L(8) - 0.4, 960, 560, 1.4], [L(8) + 0.9, 960, 560, 1.1], [oxy, 980, 560, 1.2], [warm, 960, 540, 1.06], [less + 0.6, 960, 540, 1.05], [up + 0.3, 960, 500, 1.1], [pond, 1010, 330, 1.5]]),
    heat = pr(t, warm, warm + 2.0),
    rise = pr(t, up, up + 1.15);
  const X = kf(t, [[L(8) - 0.4, 560], [L(8) + 1.6, 900], [oxy + 1.4, 1040], [warm + 0.6, 980], [up, 930], [up + 1.15, 1010]]),
    Y = mix(640 + sn(t, 3) * 16, 190 + sn(t, 1.6) * 10, rise),
    breath = Math.max(0, sn(t, 1.5)),
    N = 24;
  const [gx, gy] = [X + 30, Y + 4];
  return (
    <g>
      <Paint />
      {t < pond + 0.35 && (
        <Water t={t} v={v} warm={heat}>
          {/* a few of the guests go in at the gills: that is what breathing is, down here */}
          {[0, 1, 2, 3, 4].map((i) => {
            const q = (t * 0.42 + i / 5) % 1;
            return rise > 0.2 || (heat > 0.5 && i > 1) ? null : <Gas key={i} t={t} x={mix(X + 420, gx, q)} y={mix(Y - 190 + i * 90, gy, q ** 1.5)} r={mix(27, 7, q ** 3)} kind="oxy" seed={i * 2 + 60} feel="joy" o={cl(q * 6)} />;
          })}
          <GasCrowd t={t} n={N} r={30} kind="oxy" box={[90, 1840, 210, 900]} seed={4} clear={[X, Y, 200]} gone={(i) => (i % 6 === 2 ? 0 : (t - warm - 0.4 - rnd(i * 3) * 1.7) / 1.5)} to={[960, -90]} feel={(i) => (t > warm && i % 6 !== 2 ? 'joy' : 'ok')} />
          <Fish t={t} x={X} y={Y} s={mix(1.16, 1.06, rise)} a={sn(t, 3) * 3 - rise * 34} swim={rise > 0 && rise < 1 ? 1 : 0.5 - heat * 0.35} gill={breath * (1 + heat)} lid={heat > 0.4 ? 0.28 : 0.46} lx={0.5} ly={rise > 0 ? -0.8 : heat > 0.3 ? -0.5 : 0} open={rise > 0.7 ? 0.25 + 0.75 * breath : heat * 0.3 * breath} />
          {rise > 0.75 && [0, 1, 2].map((i) => <ellipse key={i} cx={1130} cy={64} rx={((t * 60 + i * 60) % 180) + 20} ry={(((t * 60 + i * 60) % 180) + 20) * 0.13} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - ((t * 60 + i * 60) % 180) / 180} />)}
        </Water>
      )}
      {t < pond && (
        <g>
          <g transform={`translate(${mix(-260, 0, pr(t, warm - 0.1, warm + 0.4, back))} 0)`}>
            <Thermo t={t} x={190} y={640} s={1.2} v={mix(0.18, 0.92, heat)} />
          </g>
          <Big t={t} a={oxy - 0.05} b={warm + 0.1} x={960} y={220} s={150} c="#1c62d8">
            oxygen
          </Big>
          <Big t={t} a={less} b={pond - 0.35} x={960} y={900} s={124} c="#1c62d8">
            less oxygen
          </Big>
        </g>
      )}
      <Iris id="i8" x={1010} y={420} p={pr(t, pond - 0.05, pond + 0.5, eio)} c="#ffffff">
        <Pond t={t} v={fly(t, [[pond, 960, 760, 1.42], [LE(8) + 1.2, 980, 700, 1.22]])} low={0} shade={0} gulp={t > gulp - 0.5 ? 1 : 0.5} />
      </Iris>
    </g>
  );
};
/** the same thing in a real pond. low = how far the fish have gone back down, shade = how far the tree's shade has grown */
const Pond: React.FC<{t: number; v: View; low: number; shade: number; gulp: number}> = ({t, v, low, shade, gulp}) => (
  <g>
    <Place id="pond" v={v} d={1}>
      <Clouds t={t} y={100} n={3} c="#ffffff" o={0.5} v={16} s={0.6} seed={2} />
      <Shimmer t={t} y0={720} y1={1040} x0={440} x1={1480} n={46} c="#ffffff" o={0.55} />
      <g opacity={1 - shade}>
        <Glow x={1010} y={800} r={520} c="#fff3b0" o={0.7} />
      </g>
      {shade > 0 && (
        <g opacity={0.34}>
          <clipPath id="water10">
            <path d="M560 760Q900 690 1500 690Q1760 720 1900 780V1140H380Q420 860 560 760Z" />
          </clipPath>
          <g clipPath="url(#water10)" fill="#4f66b0">
            {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={mix(-300, 420 + i * 230, shade) + sn(t, 4, i * 0.2) * 12} cy={820 + (i % 2) * 90} rx={300} ry={125} />)}
          </g>
        </g>
      )}
      {([[960, 880, 0.86, false, 0], [1250, 800, 0.5, true, 0.35], [760, 792, 0.44, false, 0.6], [1120, 960, 0.6, true, 0.8]] as const).map(([x, y, s, flip, ph], i) => {
        const o = Math.max(0, sn(t, 2.1, ph)) * gulp,
          sink = cl(low * 1.5 - i * 0.12),
          X = x + sink * (flip ? 1 : -1) * 34;
        return (
          <g key={i}>
            {[0, 1, 2].map((k) => {
              const q = (t * 0.4 + k / 3 + ph) % 1;
              return <ellipse key={k} cx={x} cy={y + 4} rx={s * (90 + q * 190)} ry={s * (17 + q * 36)} fill="none" stroke="#fff" strokeWidth={4} opacity={(1 - q) * 0.85 * (1 - low * 0.8)} />;
            })}
            {/* under the surface: pale and soft. Above it: the mouth, asking for air */}
            <g opacity={0.5}>
              <Fish t={t} x={X} y={y + 30 * s + sink * 60} s={s * 0.92} a={mix(-38, 6, sink)} flip={flip} open={o * (1 - sink)} lid={0.3} swim={0.3 + sink * 0.7} />
            </g>
            {sink < 1 && (
              <g>
                <clipPath id={'top' + i}>
                  <rect x={x - 300} y={y - 400} width={600} height={400 - 4 * s + sn(t, 1.7, ph) * 3} />
                </clipPath>
                <g clipPath={`url(#top${i})`} opacity={1 - sink}>
                  <Fish t={t} x={X} y={y + 30 * s + sink * 60} s={s * 0.92} a={mix(-38, 6, sink)} flip={flip} open={o} lid={0.3} ly={-0.5} swim={0.3} gill={o} />
                </g>
              </g>
            )}
          </g>
        );
      })}
    </Place>
    <Petals t={t} n={8} seed={9} />
  </g>
);

/* 9  Quick. The umbrella moves ... back to ignoring everybody. */
const S9: React.FC<T> = ({t}) => {
  const run = L(9) - 0.25,
    arrive = wd(9, 'moves') + 0.15,
    has = wd(9, 'Now'),
    pump = wd(9, 'pump') - 0.3,
    dive = wd(9, 'stirs') + 0.05,
    back2 = wd(9, 'fish', 2) - 0.32,
    turn = wd(9, 'ignoring') - 0.05;
  const ux = kf(t, [[run, -260], [arrive - 0.35, 1130], [arrive, 1350], [arrive + 0.3, 1262], [arrive + 0.55, TX]], (x) => x * x * (3 - 2 * x)),
    kx = Math.min(ux - 190, kf(t, [[arrive - 0.35, 940], [arrive + 0.1, 690], [arrive + 0.45, 590], [has - 0.15, 590], [pump, 670]])),
    push = t < arrive - 0.3,
    shade = pr(t, arrive - 0.3, arrive + 0.45),
    lean = push ? 13 : 13 * (1 - pr(t, arrive - 0.3, arrive, back)) - 4 * bump(t, arrive - 0.3, 0.5),
    hop = push ? Math.abs(Math.sin(t * 17)) * 30 : t > has - 0.15 && t < pump ? Math.abs(sn(t, 0.56)) * 20 : 0,
    on = t > pump + 0.35 ? 1 : 0;
  const v = knock(knock(fly(t, [[run - 0.2, 860, 540, 1.02], [arrive, 1000, 540, 1.06], [has, 1150, 580, 1.17], [wd(9, 'shade') + 0.3, 1150, 585, 1.22], [pump, 1070, 590, 1.2], [dive - 0.15, 1100, 760, 1.4], [dive + 0.4, 1180, 860, 5]]), t, arrive, 18), t, pump + 0.3, 14),
    p = pr(t, dive, dive + 0.45, ei);
  const wv = fly(t, [[dive, 640, 700, 1.4], [dive + 0.9, 960, 540, 1.05], [back2, 1000, 520, 1.12]]),
    perk = pr(t, dive + 0.4, dive + 1.4);
  const v2 = fly(t, [[back2, 1040, 720, 1.4], [turn - 0.1, 1050, 730, 1.52], [turn + 0.6, 1080, 730, 1.5], [LE(9) + 0.7, 1090, 720, 1.44]]),
    spin = pr(t, turn, turn + 0.4, back);
  const hose = (
    <g fill="none" strokeLinecap="round">
      <path d={`M${862} ${TKY - 100}Q${870} ${TKY - 520} ${TX - 250} ${TKY - 440}Q${TX - 176} ${TKY - 420} ${TX - 176} ${TKY - 60}`} stroke="#4a2413" strokeWidth={17} />
      <path d={`M${862} ${TKY - 100}Q${870} ${TKY - 520} ${TX - 250} ${TKY - 440}Q${TX - 176} ${TKY - 420} ${TX - 176} ${TKY - 60}`} stroke="#8fe3ee" strokeWidth={9} />
    </g>
  );
  const cool = <ellipse cx={ux + 10} cy={1036} rx={430} ry={42} fill="#7a86c8" opacity={0.3} />;
  return (
    <g>
      <Paint />
      {p < 1 && t < back2 && (
        <Deck
          t={t}
          v={v}
          behind={
            <g>
              {push && [0, 1, 2, 3, 4].map((i) => <rect key={i} x={kx - 330 - rnd(i) * 200} y={360 + i * 120} width={210} height={9} rx={5} fill="#fff" opacity={0.8} />)}
              <Umbrella t={t} x={ux} y={940} s={0.94} a={push ? 7 : -9 * bump(t, arrive - 0.05, 0.5)} roll={ux * 2.2} />
              <ellipse cx={kx} cy={950} rx={140} ry={13} fill="#5b6f9a" opacity={0.28} />
              <Kid t={t} id="walk" x={kx} y={948 - hop} gh={800} mood={push ? 'shock' : 'happy2'} lx={0.9} ly={0.2} a={lean} />
              {[0, 1, 2, 3, 4].map((i) => <Poof key={i} t={t} a={run + 0.25 + i * 0.22} x={kx - 170} y={944} r={86} n={8} c="#fff6e6" seed={i} />)}
              <Poof t={t} a={arrive} x={ux + 80} y={944} r={120} n={10} c="#fff6e6" />
            </g>
          }
        >
          <g opacity={1 - shade}>
            <path d={`M${TX + 90} -60L${TX - 420} 1060H${TX + 420}L${TX + 330} -60Z`} fill="#fff6c4" opacity={0.36} />
          </g>
          {cool}
          <Tank t={t} x={TX} y={TKY} hot={1 - shade} o2={on}>
            <FishFront t={t} x={0} y={mix(-268, -210, pr(t, has, has + 0.8)) + sn(t, 2.4) * 6} s={1.0} lid={mix(0.24, 0.46, pr(t, has, has + 0.6))} lx={t < arrive + 0.3 ? cl((ux - TX) / 500, -1, 1) : t > pump - 0.1 ? -0.9 : 0} ly={t < has ? -0.5 : t > pump ? 0.5 : -0.2} open={t < has ? Math.max(0, sn(t, 0.9)) : 0} />
          </Tank>
          <rect x={mix(TX - 1000, TX - 330, shade)} y={TKY - 420} width={660} height={410} fill="#8f9be0" opacity={0.2 * shade} />
          {t > pump - 0.2 && (
            <g>
              <g opacity={pr(t, pump + 0.25, pump + 0.45)}>{hose}</g>
              <Pump t={t} x={862} y={TKY - (1 - pr(t, pump - 0.05, pump + 0.3, ei)) * 760} s={1.02} on={on} mood={on ? 'laugh' : 'happy2'} lx={0.9} />
              <Poof t={t} a={pump + 0.3} x={862} y={TKY} r={110} n={9} c="#ffffff" />
            </g>
          )}
        </Deck>
      )}
      {t < back2 && (
        <Big t={t} a={wd(9, 'shade') - 0.05} b={pump - 0.05} x={955} y={420} s={118} c="#4a63c8">
          shade!
        </Big>
      )}
      {t < back2 && (
        <Iris id="i9" x={700} y={620} p={p} c="#ffffff">
          <Water t={t} v={wv}>
            <Bubbles t={t} x={430} y={930} h={900} n={46} w={130} r={22} v={0.5} />
            <ellipse cx={430} cy={940} rx={62} ry={26} fill="#5f8fa6" stroke="#1d5468" strokeWidth={6} />
            {/* oxygen leaves the bubbles and joins the water, one by one */}
            <GasCrowd t={t} n={24} r={34} kind="oxy" box={[620, 1840, 190, 900]} seed={4} clear={[1120, 560, 210]} came={(i) => (i % 6 === 2 ? 1 : (t - dive - 0.25 - (i % 12) * 0.09) / 0.8)} from={[450, 620]} feel={() => 'joy'} />
            <Fish t={t} x={1120} y={mix(250, 560, perk)} s={1.2} flip a={mix(-18, 0, perk) + sn(t, 2) * 3} swim={0.8} gill={Math.max(0, sn(t, 1.1))} lid={mix(0.24, 0.46, perk)} lx={0.4} open={0.3 * Math.max(0, sn(t, 1.1)) * (1 - perk)} />
          </Water>
          <Big t={t} a={wd(9, 'more') - 0.05} b={back2 + 0.1} x={960} y={930} s={124} c="#1c62d8">
            more oxygen
          </Big>
        </Iris>
      )}
      {t >= back2 && (
        <Deck t={t} v={v2} behind={<Umbrella t={t} x={TX} y={940} s={0.94} />}>
          <ellipse cx={TX + 10} cy={1036} rx={430} ry={42} fill="#7a86c8" opacity={0.3} />
          <Tank t={t} x={TX} y={TKY} o2={1}>
            {[[-40, -300], [60, -110], [230, -250], [120, -330], [-250, -300], [190, -120], [20, -240]].map(([x, y], i) => <Gas key={i} t={t} x={x + sn(t, 4, i * 0.2) * 12} y={y + sn(t, 3, i * 0.3) * 10} r={15} kind="oxy" seed={i * 2 + 7} feel="ok" hat={false} />)}
            <g transform={`translate(${mix(0, 84, spin)} ${-186 + sn(t, 2.2) * 6}) scale(${mix(-1, 1, spin)} 1)`}>
              <Fish t={t} x={0} y={0} s={1.02} lid={t > turn - 0.35 ? 0.56 : 0.46} lx={t > turn + 0.6 ? -0.2 : 0.7} shut={t > turn - 0.4 && t < turn - 0.1 ? 1 : 0} swim={t > turn ? 1 : 0.3} />
            </g>
            <Bubbles t={t} x={-220} y={-120} h={210} n={t > turn && t < turn + 0.9 ? 16 : 0} w={90} r={10} v={1.1} />
          </Tank>
          <rect x={TX - 330} y={TKY - 420} width={660} height={410} fill="#8f9be0" opacity={0.14} />
          {hose}
          <Pump t={t} x={862} y={TKY} s={1.02} on={1} mood="laugh" lx={0.9} />
          <Kid t={t} id="peer" x={786 - bump(t, turn + 0.1, 0.35) * 40} y={1345} gh={840} mood={t > turn + 0.1 ? 'shock' : 'happy2'} lx={0.95} ly={0.2} a={sn(t, 2) * 1 - bump(t, turn + 0.1, 0.35) * 5} />
        </Deck>
      )}
    </g>
  );
};

/* 10  When a warm drink loses its gas ... You keep the cold glass. */
const S10: React.FC<T> = ({t}) => {
  const lose = wd(10, 'some'),
    pond = wd(10, 'When', 2) - 0.12,
    give = wd(10, 'give') - 0.1,
    keep = wd(10, 'You', 2) - 0.32,
    mine = wd(10, 'cold') - 0.1,
    card = LE(10) + 1.75;
  const v = fly(t, [[L(10) - 0.4, 1000, 620, 1.12], [lose, 1010, 610, 1.3], [pond, 1010, 600, 1.34]]),
    pv = fly(t, [[pond, 960, 700, 1.1], [wd(10, 'breath'), 970, 790, 1.42], [give, 960, 780, 1.38], [keep, 860, 600, 1.06]]),
    sh = pr(t, give - 0.1, give + 0.7),
    dv = knock(fly(t, [[keep, 1000, 560, 1.12], [mine + 0.4, 900, 620, 1.22], [card, 960, 590, 1.1]]), t, mine + 0.35, 10),
    hop = pr(t, mine - 0.1, mine + 0.35, lin),
    q = (t - L(10)) / (lose + 0.15 - L(10));
  const GX = 960,
    end = t > card;
  return (
    <g>
      <Paint />
      {t < pond ? (
        <Close t={t} v={v} y={850}>
          <Glow x={1000} y={700} r={480} c="#fff6d8" o={0.75} />
          <Ice t={t} x={500} y={972} s={0.98} part="back" />
          <Glass t={t} x={500} y={956} s={0.96} who="cold" mood="worry" lx={0.9} hl={[-160, -80]} hr={[190, -190 + sn(t, 0.8) * 16]} />
          <Ice t={t} x={500} y={972} s={0.98} part="front" />
          <Glass t={t} x={1010} y={970} s={1.3} who="warm" fizz={0} level={0.97} mood={t > lose ? 'worry' : 'calm'} lx={0} ly={t < lose + 0.1 ? -0.8 : 0.4} sq={0.25} hl={[-124, -16]} hr={t < lose + 0.2 ? [90, -390] : [124, -16]} br={t < lose + 0.2 ? 60 : -26} />
          {/* the very last guest says goodbye */}
          {q > 0 && q < 1.8 && (
            <g>
              <Gas t={t} x={1040 + q * 150 + sn(t, 1.2) * 16} y={560 - q * 250} r={52} seed={3} feel={q > 0.7 ? 'joy' : 'sad'} arms={0.5 + 0.5 * sn(t, 0.5)} look={-1} />
              <rect x={1082 + q * 150 + sn(t, 1.2) * 16} y={580 - q * 250} width={56} height={44} rx={8} fill="#c98a4a" stroke="#4a2413" strokeWidth={5} />
            </g>
          )}
        </Close>
      ) : t < keep ? (
        <Pond t={t} v={pv} low={pr(t, give + 0.25, keep - 0.1)} shade={sh} gulp={1} />
      ) : !end ? (
        <Deck
          t={t}
          v={dv}
          behind={
            <g>
              <Umbrella t={t} x={GX} y={905} s={1.0} />
              <Lounger x={560} y={968} gh={780} />
              <Kid t={t} id="rest" x={560} y={968} gh={780} mood={t > mine + 0.3 ? 'laugh' : 'happy2'} lx={0.9} ly={0.4} a={sn(t, 3) * 0.8} />
            </g>
          }
        >
          <ellipse cx={GX + 40} cy={1036} rx={560} ry={42} fill="#7a86c8" opacity={0.3} />
          <Tank t={t} x={TX} y={TKY} o2={1}>
            {[[-40, -300], [70, -110], [230, -250], [130, -330], [-250, -300], [190, -120], [-90, -110]].map(([x, y], i) => <Gas key={i} t={t} x={x + sn(t, 4, i * 0.2) * 12} y={y + sn(t, 3, i * 0.3) * 10} r={15} kind="oxy" seed={i * 2 + 7} feel="joy" hat={false} />)}
            <FishFront t={t} x={10} y={-206 + sn(t, 2.4) * 7} s={1.02} lx={t > mine + 0.2 && t < LE(10) + 0.2 ? -0.9 : 0} shades={pr(t, LE(10) + 0.25, LE(10) + 0.7, back)} />
          </Tank>
          <rect x={TX - 330} y={TKY - 420} width={660} height={410} fill="#8f9be0" opacity={0.12} />
          <g transform={`translate(${mix(-560, 0, hop)} ${-Math.sin(hop * Math.PI) * 330})`}>
            <Ice t={t} x={800} y={1052} s={0.76} part="back" />
            <Glass t={t} x={800} y={1040} s={0.8} who="cold" fizz={0.32} mood="laugh" hl={[-160, -240]} hr={[160, -240]} a={(1 - hop) * -20 + sn(t, 1) * 2} open />
            <Ice t={t} x={800} y={1052} s={0.76} part="front" />
          </g>
          <Poof t={t} a={mine + 0.35} x={800} y={1050} r={120} n={9} c="#e8fbff" />
          <Confetti t={t} a={mine + 0.35} x={800} y={760} n={44} v={1000} life={2.6} />
        </Deck>
      ) : (
        <g>
          <Place id="terrace_blur" v={fly(t, [[card, 960, 540, 1.04], [card + 8, 1040, 520, 1.14]])} d={1}>
            <Clouds t={t} y={120} n={3} c="#ffffff" o={0.5} v={30} s={0.8} seed={7} />
          </Place>
          <Recap
            t={t}
            a={card - 0.3}
            rows={['Solute + solvent, evenly mixed: a solution.', 'Solubility: how much can dissolve.', 'Warm water dissolves more sugar...', '...but holds less gas.', 'Fish breathe dissolved oxygen: keep ponds cool.']}
          />
          {/* the cast stays for the applause */}
          <g>
            <clipPath id="peek">
              <rect x={0} y={-200} width={1920} height={330} />
            </clipPath>
            <g clipPath="url(#peek)">
              <FishFront t={t} x={960} y={mix(330, 112, pr(t, card + 0.9, card + 1.8, eio))} s={0.92} lid={0.46} lx={sn(t, 5) > 0.3 ? -0.8 : sn(t, 5) < -0.5 ? 0.8 : 0} />
            </g>
            <Glass t={t} x={132} y={1030} s={0.74 * popIn(t, card + 0.3)} who="cold" fizz={0.32} mood="laugh" hl={[-120, -230]} hr={[140, -230 + sn(t, 0.7) * 20]} a={sn(t, 1.4) * 4} open />
            <Rosette t={t} x={188} y={848} s={0.6 * popIn(t, card + 0.45)} a={sn(t, 1.6) * 8} />
            <Glass t={t} x={1788} y={1030} s={0.74 * popIn(t, card + 0.5)} who="warm" fizz={0} level={0.97} mood="worry" lx={-0.8} hl={[-124, -16]} hr={[124, -16]} sq={0.25} />
            {[0, 1, 2, 3, 4].map((i) => {
              const s = (t * 0.13 + i * 0.21) % 1;
              return <Gas key={i} t={t} x={(i % 2 ? 1800 : 120) + sn(t, 3, i * 0.2) * 40} y={760 - s * 900} r={34} seed={i * 4 + 3} feel="joy" o={cl(s * 8)} />;
            })}
          </g>
        </g>
      )}
      <Froth t={t} a={pond} c="#a9ddea" c2="#e2f6fa" />
      <Froth t={t} a={keep} c="#bfe7c8" c2="#eefaf0" />
      <Froth t={t} a={card} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#bfeefa', 1200, 560]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ffc24a', 560, 760]},
  {C: S4, from: ['#ffe2b8', 640, 640]},
  {C: S5, from: ['#ff9d4a', 1240, 700]},
  {C: S6, from: ['#d6f8fc', 700, 640]},
  {C: S7, from: ['#ffd98a', 1440, 600]},
  {C: S8, k: 'zoom'},
  {C: S9, from: ['#e2f6fa', 960, 700]},
  {C: S10, from: ['#ffc24a', 1080, 640]},
];
