// "Why Does an Umbrella Cost More in the Rain?"  One scene per line of script.txt.
import React from 'react';
import {Cross, Glow, L, LE, Pic, Layer, Motes, Place, Poof, Pop, Rays, Recap, Sparks, Confetti, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, back, type Scene, type View} from '@kit';
import {
  Axes, BLUE, Board, Brolly, CEDAR, CHALK, Chalk, ChalkRain, ChalkStick, ChalkSun, ClockHands, Cloudy, Crate, BoxWall, Cup, F, GLine, HANDS, INK, MARI, Meter, Note, PLUM, Paint, PriceTag,
  Puddle, Pup, Queue, RUBY, Shade, ShawlShop, Shutter, Silver, Splashes, SunBurst, Teapot, Tourist, Truck, Underline, Who, at, cross, dLine, gp, lin, popIn, sLine, type GBox,
} from './cast';

type T = {t: number};

/** how wide a line of heavy capitals really is in the film's font */
const textW = (str: string, s: number) => [...str].reduce((w, ch) => w + s * (ch === ' ' ? 0.3 : /[A-Z0-9₹?!]/.test(ch) ? 0.74 : ch === '·' || ch === ':' ? 0.34 : 0.64), 0);
/** a pill of words; sized to its words, with room to breathe */
const Tag: React.FC<{t: number; a: number; b?: number; x: number; y: number; c?: string; s?: number; fg?: string; children: string}> = ({t, a, b = 1e9, x, y, c = '#0d2c3a', s = 40, fg = '#fff', children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.3, back) * (1 - pr(t, b - 0.2, b, ei));
  const w = textW(children, s) + s * 1.4,
    h = s * 1.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2} y={-h / 2 + 5} width={w} height={h} rx={h / 2} fill={INK} opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={c} stroke="#fff" strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={F} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};
/** a small sign on a stick, pointing at something */
const Point: React.FC<{t: number; a: number; b?: number; x: number; y: number; dx?: number; dy?: number; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, dx = 0, dy = -130, s = 40, c = '#fff7e2', children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, ei)),
    q = pr(t, a, a + 0.3, eio),
    w = textW(children, s) + s * 1.5;
  return (
    <g>
      <path d={`M${x} ${y}L${x + dx * q} ${y + dy * q}`} stroke={INK} strokeWidth={14} strokeLinecap="round" opacity={p > 0 ? 1 : 0} />
      <path d={`M${x} ${y}L${x + dx * q} ${y + dy * q}`} stroke={c} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={13 * p} fill={c} stroke={INK} strokeWidth={5} />
      <g transform={`translate(${x + dx} ${y + dy}) scale(${Math.max(p, 0)}) rotate(${sn(t, 3.3) * 1.1})`}>
        <rect x={-w / 2} y={-s * 0.9} width={w} height={s * 1.8} rx={s * 0.5} fill={c} stroke={INK} strokeWidth={6} />
        <text textAnchor="middle" y={s * 0.36} fontFamily={F} fontWeight={800} fontSize={s} fill={INK}>
          {children}
        </text>
      </g>
    </g>
  );
};

/* ---------------------------------------------------------------- the umbrella shop ---- */
const WIN = {x: 650, y: 290, w: 605, h: 425}; // the big window, in painting coordinates
const BX = 470, // the easel board
  BY = 1012;
/** the window's own glazing bars, where the painting has them, drawn again in front of anything behind the glass */
const Bars: React.FC = () => (
  <g strokeLinecap="butt">
    {[750, 960, 1167].map((x) => <path key={x} d={`M${x} ${WIN.y}V${WIN.y + WIN.h}`} stroke="#e2c79c" strokeWidth={9} />)}
    <path d={`M${WIN.x} 495H${WIN.x + WIN.w}`} stroke="#e2c79c" strokeWidth={9} />
    {[855, 1065].map((x) => <path key={x} d={`M${x} ${WIN.y}V${WIN.y + WIN.h}`} stroke="#8a5530" strokeWidth={15} />)}
    {[393, 600].map((y) => <path key={y} d={`M${WIN.x} ${y}H${WIN.x + WIN.w}`} stroke="#8a5530" strokeWidth={15} />)}
    <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="#ffffff" opacity={0.12} />
  </g>
);
/** rain (or sun) seen through the window; peek = the cloud's face pressed to the glass */
const ShopWindow: React.FC<{t: number; id: string; rain: number; sun?: number; peek?: number; peekX?: number}> = ({t, id, rain, sun = 1 - rain, peek = 0, peekX = 950}) => (
  <g>
    <clipPath id={id}>
      <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="#9fb8d8" opacity={0.28 * rain} />
      {peek > 0 && <Cloudy t={t} x={peekX} y={WIN.y + WIN.h + 300 - 430 * peek} s={1.05} mood="sly" lx={-0.6} bag={false} rain={0.6} />}
      <Silver t={t} o={0.85 * rain} n={70} x0={WIN.x} x1={WIN.x + WIN.w + 80} y0={WIN.y - 40} y1={WIN.y + WIN.h + 40} />
      {/* the window bars, drawn again in front of the cloud */}
      {peek > 0 && <Bars />}
    </g>
    {sun > 0 && (
      <g style={{mixBlendMode: 'screen'}} opacity={0.5 * sun}>
        <path d={`M${WIN.x} ${WIN.y}L${WIN.x + WIN.w} ${WIN.y}L${WIN.x + WIN.w - 120} 1100L${WIN.x - 380} 1100Z`} fill="#fff1c0" opacity={0.35 + 0.05 * sn(t, 4)} />
        <Glow x={WIN.x + WIN.w / 2} y={WIN.y + WIN.h / 2} r={600} c="#fff6d8" o={0.8} />
      </g>
    )}
  </g>
);
/** the brass stand of red umbrellas by the window; n = how many are left */
const Rack: React.FC<{t: number; x: number; y: number; n: number; s?: number; fly?: number}> = ({t, x, y, n, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={110} ry={16} fill="#3b2a6a" opacity={0.25} />
    {[...Array(6)].map((_, i) => {
      if (i >= n) return null;
      return <Brolly key={i} x={-70 + i * 28} y={-120 - (i % 2) * 14} s={0.62} open={0} a={-12 + i * 5 + sn(t, 3, i * 0.2) * 1} />;
    })}
    <path d="M-90 -150H90L76 0H-76Z" fill="url(#brass)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-80 -110H80M-78 -60H78" stroke="#8f5a14" strokeWidth={5} />
    <rect x={-70} y={-142} width={20} height={130} rx={8} fill="#fff" opacity={0.3} />
  </g>
);
/** the shop; children are pinned to the painting */
const Shop: React.FC<{t: number; v: View; id: string; rain: number; peek?: number; peekX?: number; children?: any}> = ({t, v, id, rain, peek, peekX, children}) => (
  <g>
    <Place id="shop" v={v} d={1}>
      <rect x={-100} y={-60} width={2120} height={1200} fill="#fff1dc" opacity={0.19} style={{mixBlendMode: 'screen'}} />
      <Glow x={960} y={560} r={1000} c="#fff6e2" o={0.3} />
      <ShopWindow t={t} id={id} rain={rain} peek={peek} peekX={peekX} />
      {children}
    </Place>
    <Motes t={t} n={30} c="#fff1c4" o={0.45 * (1 - rain * 0.6)} r={3.4} />
  </g>
);
/** the price board as it stands in the shop. price = what it says; wipe 0..1 rubs it out */
const Price: React.FC<{t: number; day?: string; price: string; p?: number; sun?: number; rain?: number; wipe?: number; sub?: string; subP?: number; ul?: number}> = ({
  t, day, price, p = 1, sun = 0, rain = 0, wipe = 0, sub, subP = 0, ul = 0,
}) => (
  <g>
    {day && <Chalk x={222} y={58} s={34} c="#ffe9a8">{day}</Chalk>}
    <ChalkSun x={56} y={62} t={t} o={sun} r={16} />
    <ChalkRain x={354} y={70} t={t} o={rain} />
    <g opacity={1 - wipe}>
      <Chalk x={210} y={186} s={124} p={p} w={330}>{`₹${price}`}</Chalk>
    </g>
    {wipe > 0 && wipe < 1 && <path d={`M${40 + wipe * 340} 100q-40 40 0 100`} stroke="#ffffff" strokeOpacity={0.25} strokeWidth={60} strokeLinecap="round" fill="none" />}
    {sub && <Chalk x={210} y={262} s={44} p={subP} w={330}>{sub}</Chalk>}
    <Underline x={60} y={210} w={300} p={ul} />
  </g>
);

/* 0  In Mussoorie in July, the clouds go shopping ... Who decided that? */
const S0: React.FC<T> = ({t}) => {
  const walk = wd(0, 'walk'),
    look = wd(0, 'windows') - 0.3,
    mon = wd(0, 'Monday') - 0.25,
    tue = wd(0, 'Tuesday'),
    pour = wd(0, 'poured'),
    five = wd(0, 'five'),
    who = wd(0, 'Who');
  if (t < mon) {
    // a cloud drops out of the sky onto the promenade, in rain boots, with a shopping bag
    const land = 0.55,
      shop = wd(0, 'shopping');
    const v = knock(fly(t, [[0, 900, 520, 1.22], [land, 900, 600, 1.18], [shop, 940, 600, 1.12], [look, 640, 600, 1.2], [mon, 380, 700, 1.55]]), t, land, 14);
    const cx = kf(t, [[0, 900], [walk - 0.3, 900], [look, 560]], eio),
      cy = t < land ? mix(120, 790, pr(t, 0, land, ei)) : 790,
      squash = t < land ? 0 : Math.sin(pr(t, land, land + 0.5) * Math.PI) * (1 - pr(t, land, land + 0.5)) * 0.22,
      go = t > walk - 0.3 && t < look ? 1 : 0,
      lean = pr(t, look, look + 0.5, back) * -16 + pr(t, shop - 0.2, shop + 0.3, back) * (1 - pr(t, walk - 0.6, walk - 0.2)) * 8;
    return (
      <g>
        <Paint />
        <Place id="mall" v={v} d={1}>
          {/* tourists strolling far down the promenade in the sun */}
          {[0, 1, 2].map((i) => (
            <Tourist key={i} t={t} x={1500 - ((t * 40 + i * 260) % 700)} y={830 + i * 12} s={0.42 + i * 0.03} seed={20 + i} go={1} back mood="happy" shades={i === 1} />
          ))}
          <Puddle t={t} x={900} y={1045} w={150} o={pr(t, land, land + 0.4) * (1 - pr(t, look, look + 1))} />
          <Puddle t={t} x={600} y={1040} w={120} o={pr(t, look + 0.4, look + 1.4)} />
          <g transform={`translate(${cx} 1040) scale(${1 + squash} ${1 - squash}) translate(${-cx} -1040)`}>
            <Cloudy t={t} x={cx} y={cy} s={0.95} go={go} lean={lean} lx={t > look ? -1 : t < walk - 0.3 ? 0 : -0.6} ly={t < land ? -0.6 : 0.2} mood={t > look ? 'sly' : t < land + 0.3 ? 'shock' : 'happy'} rain={0.25} />
          </g>
          <Poof t={t} a={land} x={900} y={1030} r={150} c="#e8f6ff" n={10} />
          <Point t={t} a={wd(0, 'Mall')} b={look + 0.1} x={1240} y={930} dx={-80} dy={-290} s={44}>
            MALL ROAD
          </Point>
        </Place>
        <Motes t={t} n={24} o={0.5} />
        <Tag t={t} a={wd(0, 'July') - 0.1} b={walk} x={960} y={150} s={50} c={BLUE}>
          MUSSOORIE · JULY
        </Tag>
      </g>
    );
  }
  // inside: the board on Monday, then Tuesday
  const v = fly(t, [[mon, 760, 560, 1.5], [tue - 0.3, 700, 600, 1.12], [who - 0.2, 650, 580, 1.15], [LE(0) + 0.6, 520, 640, 1.48]]);
  const rain = pr(t, pour - 0.3, pour + 0.6),
    wipe = pr(t, five - 0.9, five - 0.2),
    tuesday = t > tue;
  return (
    <g>
      <Paint />
      <Shop t={t} v={v} id="w0" rain={rain} peek={pr(t, pour + 0.3, pour + 1.1, back) * (1 - pr(t, who + 0.5, who + 1.2))} peekX={1000}>
        {/* Monday: sunny shoppers stroll past the window, and one comes in for an umbrella at three hundred */}
        {t < pour && (
          <g>
            <clipPath id="w0p">
              <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} />
            </clipPath>
            <g clipPath="url(#w0p)" opacity={1 - rain}>
              {[0, 1].map((i) => (
                <Tourist key={i} t={t} x={mix(WIN.x + WIN.w + 120, WIN.x - 140, pr(t, mon + i * 1.4, mon + 3.4 + i * 1.4, lin))} y={WIN.y + WIN.h + 150} s={0.95} seed={12 + i * 5} go={1} mood="happy" shades={i === 0} look={-1} corn={i === 1} />
              ))}
              <Bars />
            </g>
          </g>
        )}
        <Rack t={t} x={1210} y={1000} n={6} />
        {/* a happy customer pays three hundred: the price is no drama on a sunny day */}
        {t > wd(0, 'umbrellas') - 0.4 && t < pour && (
          <g opacity={1 - pr(t, tue - 0.3, tue)}>
            <Tourist t={t} x={mix(1500, 1080, pr(t, wd(0, 'umbrellas') - 0.4, wd(0, 'three'), eo))} y={1030} s={1.5} seed={33} mood="happy" look={-1} money={t < wd(0, 'rupees') ? 1 : 0} arm={0.5} brolly={pr(t, wd(0, 'rupees'), wd(0, 'rupees') + 0.4, back)} />
          </g>
        )}
        <Board x={BX} y={BY} s={0.95}>
          <Price t={t} day={tuesday ? 'TUESDAY' : 'MONDAY'} price={t > five - 0.2 ? '500' : '300'} p={t > five - 0.2 ? pr(t, five - 0.2, five + 0.5, lin) : 1} sun={1 - rain} rain={rain} wipe={t < five - 0.2 ? wipe : 0} />
        </Board>
        {t > who - 0.1 &&
          [0, 1, 2].map((i) => {
            const k = popIn(t, who + i * 0.18);
            return (
              <text key={i} x={BX - 230 + i * 230} y={430 - (i % 2) * 50 + sn(t, 1.2, i * 0.3) * 8} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={110 * k} fill={[MARI, '#fff', RUBY][i]} stroke={INK} strokeWidth={12} paintOrder="stroke">
                ?
              </text>
            );
          })}
      </Shop>
    </g>
  );
};

/* 1  That is daylight robbery, says Kabir ... You run the shop, then. */
const NX = 1690, // Neelam behind the counter
  NY = 1000,
  NH = 650;
const Behind: React.FC<{y: number; id: string; children: any}> = ({y, id, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={-500} y={-500} width={3000} height={500 + y} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
const NeelamAtCounter: React.FC<{t: number; mood: any; chalk?: boolean; lx?: number; steam?: number}> = ({t, mood, chalk, lx = -0.6, steam = 1}) => {
  const [fx, fy] = at('neelam_tea', NX, NY, NH, ...HANDS.fist),
    [sx, sy] = at('neelam_tea', NX, NY, NH, ...HANDS.saucer);
  return (
    <Behind y={716} id="nb">
      <Who t={t} id="neelam_tea" x={NX} y={NY} h={NH} mood={mood} lx={lx} seed={0.8} />
      <Cup t={t} x={sx - 6} y={sy + 4} s={0.42} steam={steam} />
      {chalk && <ChalkStick x={fx - 4} y={fy - 4} a={-70} s={0.55} />}
    </Behind>
  );
};
const S1: React.FC<T> = ({t}) => {
  const rob = wd(1, 'robbery'),
    op = wd(1, 'fourteen'),
    there = wd(1, 'There') - 0.2,
    rain = wd(1, 'raining'),
    hand = wd(1, 'hands'),
    run = wd(1, 'run');
  if (t < there) {
    const v = knock(fly(t, [[L(1) - 0.4, 420, 600, 1.35], [rob, 380, 620, 1.45], [op, 450, 600, 1.3], [there, 520, 590, 1.25]]), t, rob, 8);
    const kx = 150;
    return (
      <g>
        <Paint />
        <Shop t={t} v={v} id="w1" rain={1}>
          <Rack t={t} x={1210} y={1000} n={6} />
          <Board x={BX} y={BY} s={0.95}>
            <Price t={t} day="TUESDAY" price="500" rain={1} />
          </Board>
          <Shade x={kx + 20} y={1004} w={150} />
          <Who t={t} id="kabir_point" x={kx} y={1004} h={720} mood="cross" lx={0.8} a={t > rob ? sn(t, 0.35) * 1.5 : 0} />
          {/* opinions: they keep popping out of him */}
          {[...Array(6)].map((_, i) => {
            const a = op - 0.2 + i * 0.16,
              k = popIn(t, a) * (1 - pr(t, there - 0.3, there));
            if (k <= 0) return null;
            const x = kx + 200 + (i % 3) * 128 + rnd(i) * 20,
              y = 392 - Math.floor(i / 3) * 100 - (i % 2) * 16 + sn(t, 1.3, i * 0.2) * 6;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
                <path d="M-46 -34H46Q58 -34 58 -20V16Q58 30 46 30H-6L-22 50L-20 30H-46Q-58 30 -58 16V-20Q-58 -34 -46 -34Z" fill="#fff" stroke={INK} strokeWidth={5} />
                <text x={0} y={14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={[RUBY, BLUE, PLUM][i % 3]}>
                  {['!', '₹?!', '!!'][i % 3]}
                </text>
              </g>
            );
          })}
        </Shop>
        <Pop t={t} a={rob - 0.15} b={op - 0.2} x={1240} y={210} s={92} c={MARI} r={-4}>
          ROBBERY!
        </Pop>
      </g>
    );
  }
  // Neelam, calm, then the chalk crosses the shop
  const fly0 = hand + 0.1,
    fly1 = hand + 0.85;
  const v = fly(t, [[there, 1420, 470, 1.58], [rain - 0.3, 1400, 480, 1.55], [rain + 0.4, 1100, 500, 1.3], [hand, 1300, 540, 1.25], [fly0, 1300, 560, 1.2], [fly1, 960, 580, 1.15], [LE(1) + 0.6, 900, 600, 1.3]]);
  const kx = 820,
    [cx, cy] = at('kabir_write', kx, 1004, 700, ...HANDS.chalk, true),
    [fx, fy] = at('neelam_tea', NX, NY, NH, ...HANDS.fist),
    q = pr(t, fly0, fly1, lin),
    px = mix(fx, cx, q),
    py = mix(fy, cy, q) - Math.sin(q * Math.PI) * 260,
    caught = t > fly1;
  return (
    <g>
      <Paint />
      <Shop t={t} v={v} id="w1b" rain={1}>
        <Rack t={t} x={1210} y={1000} n={6} />
        <NeelamAtCounter t={t} mood={t > rain - 0.4 && t < hand ? 'sly' : 'calm'} chalk={t < fly0} lx={t > fly0 ? -1 : -0.4} />
        {t > hand - 0.6 && (
          <g>
            <Shade x={kx} y={1006} w={140} />
            <Who t={t} id="kabir_write" x={kx} y={1004} h={700} flip mood={caught ? (t > run ? 'grin' : 'shock') : 'worry'} lx={0.8} ly={-0.3} />
          </g>
        )}
        {t > fly0 && <ChalkStick x={caught ? cx + 4 : px} y={caught ? cy : py} a={caught ? 40 : q * 900} s={0.55} />}
        {caught && <Poof t={t} a={fly1} x={cx} y={cy} r={60} c="#ffffff" n={8} />}
      </Shop>
      <Point t={t} a={rain - 0.1} b={hand - 0.2} x={1080} y={420} dx={-40} dy={-120} s={46}>
        RAINING
      </Point>
    </g>
  );
};

/* 2  Kabir writes a fair price on the board. Three hundred ... for one hour, he is. */
const S2: React.FC<T> = ({t}) => {
  const fair = wd(2, 'fair'),
    three = wd(2, 'Three'),
    every = wd(2, 'Every'),
    rain = wd(2, 'rain'),
    hero = wd(2, 'hero'),
    hour = wd(2, 'one'),
    is = wd(2, 'is');
  const pP = pr(t, three - 0.1, three + 0.9, lin),
    pE = pr(t, every - 0.1, every + 0.6, lin),
    pR = pr(t, rain - 0.1, rain + 0.9, lin),
    ul = pr(t, rain + 0.9, rain + 1.4, lin),
    wipe = pr(t, fair - 0.2, fair + 0.6);
  const wide = t > hero - 0.5;
  // where the chalk is: it follows the writing
  const bs = 1.25,
    bx = 520,
    by = 1030,
    slate = (u: number, w: number): [number, number] => [bx + (u - 210) * bs, by + (-560 + w) * bs];
  const tip: [number, number] =
    t < three - 0.1
      ? slate(60 + wipe * 300, 160)
      : t < every - 0.1
        ? slate(55 + pP * 320, 150)
        : t < rain - 0.1
          ? slate(120 + pE * 190, 232)
          : slate(40 + pR * 340, 272 + ul * 10);
  const kh = 640,
    k = (kh / 1360) * 1,
    kx = tip[0] - (HANDS.chalk[0] - 691 / 2) * k + sn(t, 0.25) * 3 + pr(t, rain + 1.5, hero - 0.4, back) * 330,
    ky = tip[1] + (1382 - 11 - HANDS.chalk[1]) * k;
  const v = wide
    ? fly(t, [[hero - 0.5, 760, 560, 1.32], [hero + 0.6, 960, 540, 1.04], [LE(2) + 0.6, 1000, 520, 1.1]])
    : fly(t, [[L(2) - 0.4, 560, 520, 1.5], [three, 540, 520, 1.48], [rain, 560, 560, 1.42], [hero - 0.5, 620, 560, 1.36]]);
  const spin = pr(t, hour - 0.2, is + 0.4, eio);
  return (
    <g>
      <Paint />
      <Shop t={t} v={v} id="w2" rain={0} >
        {wide && <Rays x={950} y={480} c="#fff2b0" o={0.35 * pr(t, hero - 0.3, hero + 0.4)} n={16} a={t * 3} />}
        <ClockHands x={1602} y={303} r={34} h={10 + spin} />
        <Rack t={t} x={1210} y={1000} n={6} />
        <Board x={bx} y={by} s={bs}>
          <Chalk x={210} y={186} s={124} w={330} o={1 - wipe}>₹500</Chalk>
          <Chalk x={210} y={150} s={110} p={pP} w={300}>₹300</Chalk>
          <Chalk x={210} y={232} s={44} p={pE} w={210}>EVERY DAY</Chalk>
          <Chalk x={210} y={280} s={40} p={pR} w={320} c="#ffe9a8">RAIN OR SHINE</Chalk>
          <Underline x={60} y={170} w={300} p={ul} />
        </Board>
        {/* chalk dust while he writes */}
        {t > fair - 0.2 && t < rain + 1.4 && [0, 1, 2, 3].map((i) => {
          const q = (t * 2 + i * 0.25) % 1;
          return <circle key={i} cx={tip[0] + q * 20 - 10} cy={tip[1] + q * 60} r={4 * (1 - q)} fill="#fff" opacity={0.7 * (1 - q)} />;
        })}
        <Who t={t} id="kabir_write" x={kx} y={ky} h={kh} mood={wide ? 'laugh' : t > rain + 1.4 ? 'happy' : 'calm'} lx={-0.9} ly={0.2} />
        <ChalkStick x={tip[0] + 6 + pr(t, rain + 1.5, hero - 0.4, back) * 330} y={tip[1] + 2} a={-50} s={0.5} />
        {wide && (
          <g>
            {[0, 1].map((i) => (
              <Tourist key={i} t={t} x={mix(1620, 2050 + i * 120, pr(t, hero + 0.4 + i * 0.6, hero + 2.6 + i * 0.6, lin))} y={1020 - i * 20} s={1.45} seed={40 + i * 3} brolly={1} mood="happy" go={1} />
            ))}
            <Sparks t={t} n={10} x={kx - 200} y={300} w={400} h={400} seed={2} r={18} />
          </g>
        )}
      </Shop>
      <Pop t={t} a={hero - 0.1} b={hour - 0.2} x={1420} y={200} s={100} c={MARI} r={-3}>
        HERO!
      </Pop>
      <Tag t={t} a={hour} b={LE(2) + 0.4} x={1500} y={200} s={52} c={RUBY}>
        ONE HOUR
      </Tag>
    </g>
  );
};

/* 3  But the cloud comes back ... That is a shortage. */
const SX = (x: number) => 940 - (x - 375) * 0.155, // the line the queue stands on, along the colonnade
  SS = (x: number) => Math.max(0.24, 1 - (x - 375) * 0.00056);
/** a little thought: I want an umbrella */
const WantBubble: React.FC<{t: number; x: number; y: number; s: number; seed: number}> = ({t, x, y, s, seed}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 1.4, seed) * 5}) scale(${s})`}>
      <circle cx={-18} cy={62} r={9} fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={-6} cy={40} r={13} fill="#fff" stroke={INK} strokeWidth={4} />
      <path d="M-62 4Q-74 -36 -36 -44Q-24 -76 12 -66Q46 -80 60 -46Q86 -28 70 4Q66 30 30 28Q0 40 -26 28Q-60 34 -62 4Z" fill="#fff" stroke={INK} strokeWidth={5} />
      <Brolly x={6} y={22} s={0.2} open={1} />
    </g>
  );
const ColQueue: React.FC<{t: number; n: number; grow?: number; shrink?: (i: number) => number; seed?: number; give?: (i: number) => number; mood?: any; x0?: number; want?: (i: number) => number}> = ({t, n, grow = 1, shrink, seed = 0, give, mood = 'worry', x0 = 140, want}) => {
  const xs: number[] = [];
  let x = x0;
  for (let i = 0; i < n; i++) {
    xs.push(x);
    x += 150 * SS(x) + 6;
  }
  return (
    <g>
      {xs
        .map((x, i) => ({x, i}))
        .reverse()
        .map(({x, i}) => {
          const g = cl(grow * n - i),
            sh = shrink ? shrink(i) : 1,
            gv = give ? give(i) : 0;
          if (g <= 0 || sh <= 0) return null;
          const sc = SS(x) * 1.05 * Math.min(g * 1.4, 1),
            tall = 0.9 + rnd((i + seed) * 2.2) * 0.2;
          return (
            <g key={i}>
              <Tourist t={t} x={x} y={SX(x) + (i % 2) * 6} s={sc} seed={i + seed} wet={1 - gv} money={gv > 0.5 ? 0 : 1} mood={gv > 0.5 ? 'happy' : mood} look={-0.8} brolly={gv} o={sh} arm={rnd(i * 3 + seed) > 0.65 && gv < 0.5 ? 0.7 : 0} hl={gv > 0.5 ? 0.5 : 0} />
              {want && <WantBubble t={t} x={x + 40 * sc} y={SX(x) + (i % 2) * 6 - 400 * sc * tall} s={sc * want(i)} seed={i} />}
            </g>
          );
        })}
    </g>
  );
};
const BusSign: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M0 0V-260" stroke={INK} strokeWidth={14} />
    <path d="M0 0V-260" stroke="#c9ccd8" strokeWidth={7} />
    <rect x={-80} y={-340} width={160} height={90} rx={14} fill={BLUE} stroke={INK} strokeWidth={6} />
    <text x={0} y={-278} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={48} fill="#fff">
      BUS
    </text>
  </g>
);
const ShopDoor: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-120} y={-470} width={240} height={470} rx={10} fill="url(#cedar)" stroke={INK} strokeWidth={8} />
    <rect x={-92} y={-440} width={184} height={250} rx={8} fill="url(#glassW)" stroke={INK} strokeWidth={5} />
    <rect x={-175} y={-560} width={350} height={80} rx={14} fill={RUBY} stroke={INK} strokeWidth={6} />
    <text x={0} y={-506} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={42} fill="#fff">
      UMBRELLAS
    </text>
    <circle cx={70} cy={-160} r={10} fill="url(#brass)" stroke={INK} strokeWidth={3} />
  </g>
);
const S3: React.FC<T> = ({t}) => {
  const cloud = wd(3, 'cloud'),
    ten = wd(3, 'ten'),
    ten2 = wd(3, 'ten', 2),
    gone = wd(3, 'gone'),
    forty = wd(3, 'forty'),
    want = wd(3, 'want'),
    has = wd(3, 'has'),
    short = wd(3, 'shortage');
  if (t < ten - 0.2) {
    const v = fly(t, [[L(3) - 0.4, 1100, 520, 1.1], [cloud, 1200, 560, 1.15], [ten - 0.2, 700, 620, 1.3]]);
    const rain = pr(t, cloud - 0.3, cloud + 0.6),
      cx = kf(t, [[L(3), 2200], [cloud + 0.8, 1350]], eo);
    return (
      <g>
        <Paint />
        <Place id="mall" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.25 * rain} />
          <Cloudy t={t} x={cx} y={790} s={1.05} go={t < cloud + 0.8 ? 1 : 0} lx={-0.8} mood="grin" rain={rain} />
          {[...Array(5)].map((_, i) => {
            const a = cloud + 0.3 + i * 0.15,
              x = mix(250 + i * 150, -300, pr(t, a, a + 2.4, ei));
            return <Tourist key={i} t={t} x={x} y={1000 + (i % 2) * 30} s={1.25} seed={60 + i} go={1.6} mood="shock" wet={rain} />;
          })}
          <Splashes t={t} y0={900} y1={1080} o={rain} />
        </Place>
        <Silver t={t} o={rain * 0.8} />
      </g>
    );
  }
  if (t < ten2 - 0.2) {
    // the queue grows along the colonnade, all the way to the bus stand
    const v = fly(t, [[ten - 0.2, 420, 700, 1.4], [ten2 - 0.2, 1350, 640, 1.3]], 0.6);
    const g = pr(t, ten - 0.1, ten2 - 0.4, lin);
    return (
      <g>
        <Paint />
        <Place id="stand" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.2} />
          <BusSign x={1700} y={720} s={0.5} />
          <ColQueue t={t} n={22} grow={g} seed={3} />
          <Splashes t={t} y0={880} y1={1100} x0={600} x1={1920} o={0.8} />
        </Place>
        <Silver t={t} o={0.75} seed={3} />
        <Tag t={t} a={ten - 0.1} x={360} y={160} s={56} c={INK}>
          10:00
        </Tag>
      </g>
    );
  }
  if (t > forty - 0.2) {
    // outside again: forty people in the rain, holding money up
    const v = knock(fly(t, [[forty - 0.2, 640, 720, 1.4], [want, 1100, 660, 1.32], [short - 0.3, 900, 640, 1.15], [LE(3) + 0.6, 880, 640, 1.12]], 0.6), t, short, 12);
    return (
      <g>
        <Paint />
        <Place id="stand" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.2} />
          <ShopDoor x={200} y={975} s={0.95} />
          <ColQueue t={t} n={18} seed={23} x0={760} mood="worry" want={(i) => popIn(t, wd(3, 'price') + i * 0.13)} />
          <Shade x={560} y={990} w={120} />
          <Who t={t} id="kabir_swamped" x={560} y={990} h={560} mood={t > want ? 'shock' : 'worry'} lx={1} a={sn(t, 0.4) * 2} />
          <Splashes t={t} y0={880} y1={1100} x0={500} x1={1920} o={0.8} />
        </Place>
        <Silver t={t} o={0.75} seed={4} />
        <Meter t={t} x={1390} y={560} want={kf(t, [[forty - 0.1, 0], [forty + 0.7, 40]], eo)} have={0} o={pr(t, forty - 0.1, forty + 0.3)} />
        <Shutter t={t} a={short - 0.1} x={760} y={200} w={720} c={RUBY}>
          SHORTAGE
        </Shutter>
      </g>
    );
  }
  // inside: the rack empties, Kabir panics
  const v = fly(t, [[ten2 - 0.2, 1100, 600, 1.35], [gone, 1060, 620, 1.3], [forty, 1000, 600, 1.22]]);
  const left = Math.max(0, 6 - Math.floor(pr(t, gone - 0.8, gone + 0.6, lin) * 6.99));
  return (
    <g>
      <Paint />
      <Shop t={t} v={v} id="w3" rain={1}>
        {/* faces at the window: the queue outside */}
        <clipPath id="q3">
          <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} />
        </clipPath>
        <g clipPath="url(#q3)">
          {[...Array(7)].map((_, i) => (
            <Tourist key={i} t={t} x={WIN.x + 40 + i * 90} y={WIN.y + WIN.h + 240 - (i % 2) * 30} s={0.95} seed={80 + i} mood="worry" wet={1} money={1} arm={i % 2 ? 0.8 : 0.3} look={0.4} />
          ))}
          <Silver t={t} o={0.8} n={40} x0={WIN.x} x1={WIN.x + WIN.w} y0={WIN.y} y1={WIN.y + WIN.h} seed={9} />
          <Bars />
        </g>
        <Board x={BX} y={BY} s={0.95}>
          <Price t={t} price="300" sub="RAIN OR SHINE" subP={1} rain={1} />
        </Board>
        <Rack t={t} x={1210} y={1000} n={left} />
        {[...Array(6)].map((_, i) => {
          const a = gone - 0.8 + i * 0.2,
            q = pr(t, a, a + 0.7, ei);
          if (t < a || q >= 1) return null;
          return <Brolly key={i} x={1140 + i * 28 + q * 200} y={880 - q * 500} s={0.62} open={q} a={q * 200} />;
        })}
        <Shade x={1000} y={1006} w={170} />
        <Who t={t} id="kabir_swamped" x={980} y={1006} h={720} mood="shock" lx={-0.5} a={sn(t, 0.3) * 2} />
      </Shop>
    </g>
  );
};

/* 4  Now look outside. A man in a very good suit ... And people are paying. */
const SUX = 1330,
  SUY = 1010,
  SUH = 760;
const Suri: React.FC<{t: number; mood?: any; open?: number; tag?: React.ReactNode; x?: number; walk?: number; o?: number; flip?: boolean}> = ({t, mood = 'grin', open = 1, tag, x = SUX, walk = 0, o = 1, flip}) => {
  const bob = Math.abs(Math.sin(t * 7)) * 10 * walk,
    [hx, hy] = at('suri_sell', x, SUY - bob, SUH, ...HANDS.sell, flip);
  return (
    <g opacity={o}>
      <Shade x={x + 30} y={SUY + 4} w={190} />
      <Who t={t} id="suri_sell" x={x} y={SUY - bob} h={SUH} mood={mood} lx={-0.6} flip={flip} a={walk ? sn(t, 0.28) * 2 : 0} />
      <Brolly x={hx + (flip ? 4 : -4)} y={hy + 8} s={0.9} open={open} a={flip ? 8 : -8} t={t} wet={1} />
      {tag}
    </g>
  );
};
const Flashback: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.25, b, ei)),
    pay = pr(t, a + 0.6, a + 1.4, eio);
  return (
    <g transform={`translate(1612 340) scale(${p * 0.92})`}>
      <clipPath id="fb4">
        <circle r={300} />
      </clipPath>
      <circle r={316} fill="#fffaf0" stroke={INK} strokeWidth={8} />
      <g clipPath="url(#fb4)">
        <g transform="scale(0.62) translate(-1100 -640)">
          <Pic id="shop" x={-96} y={-54} w={2112} />
          <rect x={-96} y={-54} width={2112} height={1188} fill="#fff1dc" opacity={0.25} />
          <Board x={BX + 300} y={BY} s={0.95}>
            <Price t={t} price="300" sub="RAIN OR SHINE" subP={1} />
          </Board>
          <Who t={t} id="suri_sell" x={1380} y={1010} h={760} mood="sly" lx={-0.8} />
          <Note x={mix(1150, 1040, pay)} y={mix(500, 610, pay)} a={pay * 40} s={1.3} />
        </g>
      </g>
      <circle r={300} fill="none" stroke={MARI} strokeWidth={10} />
      <rect x={-150} y={250} width={300} height={70} rx={35} fill={INK} />
      <text y={300} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={42} fill="#fff">
        10:05
      </text>
    </g>
  );
};
const S4: React.FC<T> = ({t}) => {
  const look = wd(4, 'outside'),
    suit = wd(4, 'suit'),
    paid = wd(4, 'paid'),
    six = wd(4, 'six'),
    paying = wd(4, 'paying');
  const v = fly(t, [[L(4) - 0.4, 520, 560, 1.28], [look + 0.3, 700, 560, 1.15], [suit, 1150, 540, 1.32], [paid, 1180, 520, 1.38], [six + 0.5, 1220, 530, 1.4], [paying, 960, 560, 1.12], [LE(4) + 0.6, 940, 570, 1.16]]);
  const [hx, hy] = at('suri_sell', SUX, SUY, SUH, ...HANDS.sell);
  const flip = pr(t, six - 0.15, six + 0.35);
  const pocket = at('suri_sell', SUX, SUY, SUH, 600, 560);
  return (
    <g>
      <Paint />
      <Place id="mall" v={v} d={1}>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.2} />
        <Suri t={t} mood={t > six ? 'grin' : 'smug'} />
        {/* his bow tie stays perfectly dry */}
        {t > suit && t < paid + 1 && <Sparks t={t} n={4} x={SUX - 10} y={420} w={90} h={60} seed={4} r={14} />}
        <PriceTag t={t} x={hx - 160} y={hy - 260} s={0.9} a="₹300" b="₹600" flip={flip} />
        {/* the wet queue that turns to look at him, then pays */}
        {[...Array(4)].map((k, j) => {
          const i = 3 - j,
            x = 860 - i * 250,
            pay = t > paying + i * 0.3;
          return <Tourist key={i} t={t} x={x} y={985 - (i % 2) * 24} s={1.65} seed={100 + i} wet={1} money={pay ? 0 : 1} arm={t > six ? 0.9 : 0.3} mood={t > six ? 'shock' : 'worry'} look={t > look ? 1 : -0.5} />;
        })}
        {[...Array(4)].map((_, i) => {
          const a = paying + i * 0.3,
            q = pr(t, a, a + 0.7, eio);
          if (t < a || q >= 1) return null;
          const x0 = 860 - i * 250 + 100,
            y0 = 985 - (i % 2) * 24 - 320;
          return <Note key={i} x={mix(x0, pocket[0], q)} y={mix(y0, pocket[1], q) - Math.sin(q * Math.PI) * 180} a={q * 540} s={0.9} />;
        })}
        <Splashes t={t} y0={930} y1={1080} o={0.8} />
      </Place>
      <Silver t={t} o={0.7} seed={5} />
      <Flashback t={t} a={paid - 0.1} b={six - 0.1} />
    </g>
  );
};

/* 5  So the fair price never stopped the high price ... nearest the door. */
const S5: React.FC<T> = ({t}) => {
  const never = wd(5, 'never'),
    moved = wd(5, 'moved'),
    rain = wd(5, 'rain'),
    suit = wd(5, 'suit'),
    umb = wd(5, 'umbrellas'),
    near = wd(5, 'nearest');
  if (t < umb - 0.2) {
    const vL = fly(t, [[L(5) - 0.4, 1000, 560, 1.1], [moved, 1120, 600, 1.32], [umb, 1100, 600, 1.3]]),
      vR = fly(t, [[L(5) - 0.4, 760, 580, 1.14], [moved, 780, 600, 1.16], [suit + 0.4, 825, 530, 1.27], [umb, 830, 530, 1.28]]);
    const pocket = at('suri_sell', SUX, SUY, SUH, 600, 560),
      [pkx, pky] = [960 + (pocket[0] - vR.cx) * vR.z, 540 + (pocket[1] - vR.cy) * vR.z];
    // the high price: it starts above the queue at the shop window, goes out of the door, through the rain, into the suit
    const q = pr(t, moved - 0.1, suit + 0.2, eio),
      pts: [number, number][] = [[560, 300], [950, 640], [1150, 520], [pkx, pky]];
    const seg = Math.min(2, Math.floor(q * 3)),
      u = q * 3 - seg,
      tx = mix(pts[seg][0], pts[seg + 1][0], u),
      ty = mix(pts[seg][1], pts[seg + 1][1], u) - Math.sin(u * Math.PI) * 80,
      show = popIn(t, L(5) + 0.4) * (1 - pr(t, suit + 0.15, suit + 0.45));
    return (
      <g>
        <Paint />
        <clipPath id="sl">
          <rect x={0} y={0} width={944} height={1080} />
        </clipPath>
        <clipPath id="sr">
          <rect x={976} y={0} width={944} height={1080} />
        </clipPath>
        <g clipPath="url(#sl)">
          <Shop t={t} v={vL} id="w5" rain={1}>
            <Board x={BX + 250} y={BY} s={1.05}>
              <Price t={t} price="300" sub="RAIN OR SHINE" subP={1} rain={1} />
            </Board>
            <Rack t={t} x={1210} y={1000} n={0} />
          </Shop>
          <Pop t={t} a={L(5) + 0.3} b={never + 0.6} x={480} y={150} s={60} c="#fff">
            FAIR PRICE
          </Pop>
        </g>
        <g clipPath="url(#sr)">
          <Place id="mall" v={vR} d={1}>
            <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.2} />
            <Suri t={t} mood={t > suit ? 'laugh' : 'smug'} />
            <PriceTag t={t} x={at('suri_sell', SUX, SUY, SUH, ...HANDS.sell)[0] - 160} y={at('suri_sell', SUX, SUY, SUH, ...HANDS.sell)[1] - 260} s={0.9} a="₹600" />
            {t > suit + 0.2 && <Sparks t={t} n={6} x={pocket[0] - 80} y={pocket[1] - 80} w={160} h={160} seed={7} r={20} />}
          </Place>
          <Silver t={t} o={0.7} x0={976} seed={6} />
        </g>
        {/* the wall between, with the open door */}
        <rect x={938} y={-20} width={44} height={1120} fill="url(#cedarH)" stroke={INK} strokeWidth={6} />
        <rect x={930} y={560} width={60} height={440} rx={8} fill="#c9e6f7" stroke={INK} strokeWidth={6} />
        <path d="M934 560L1010 600V1030L934 1000Z" fill="url(#cedar)" stroke={INK} strokeWidth={5} />
        {show > 0 && (
          <g transform={`translate(${tx} ${ty}) scale(${show}) rotate(${sn(t, 0.8) * 6})`}>
            <Glow x={0} y={0} r={160} c="#ffe36a" o={0.8} />
            <circle r={78} fill="#ffe36a" stroke={INK} strokeWidth={7} />
            <circle r={62} fill="none" stroke={MARI} strokeWidth={6} />
            <text y={20} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={54} fill={RUBY}>
              ₹600
            </text>
          </g>
        )}
        <Tag t={t} a={moved} b={umb - 0.3} x={1440} y={990} s={56} c={RUBY}>
          OUTSIDE
        </Tag>
      </g>
    );
  }
  // the colonnade: only the first few get one
  const v = fly(t, [[umb - 0.2, 520, 720, 1.5], [near, 600, 700, 1.4], [LE(5) + 0.6, 820, 660, 1.24]]);
  return (
    <g>
      <Paint />
      <Place id="stand" v={v} d={1}>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.2} />
        <BusSign x={1700} y={720} s={0.5} />
        <ShopDoor x={200} y={975} s={0.95} />
        <ColQueue t={t} n={18} seed={11} x0={350} give={(i) => (i < 3 ? pr(t, umb + i * 0.35, umb + i * 0.35 + 0.5, back) : 0)} mood="cross" />
        <Splashes t={t} y0={880} y1={1100} x0={600} x1={1920} o={0.8} />
      </Place>
      <Silver t={t} o={0.7} seed={8} />
      <Point t={t} a={near} x={960 + (350 - v.cx) * v.z} y={540 + (590 - v.cy) * v.z} dx={330} dy={-210} s={46}>
        NEAREST THE DOOR
      </Point>
    </g>
  );
};

/* 6  Kabir orders five hundred more ... That is a surplus. */
const ROAD: [number, number][] = [[1760, 1120], [1640, 930], [1450, 790], [1110, 665], [890, 605], [790, 560]];
const onRoad = (u: number): [number, number, number] => {
  const k = cl(u) * (ROAD.length - 1),
    i = Math.min(ROAD.length - 2, Math.floor(k)),
    f = k - i,
    a = ROAD[i],
    b = ROAD[i + 1];
  return [mix(a[0], b[0], f), mix(a[1], b[1], f), (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI + 180];
};
/** a gentle tilt for a truck facing left along the road */
const tilt = (a: number) => cl((((a % 360) + 540) % 360) - 180, -22, 22);
const S6: React.FC<T> = ({t}) => {
  const five = wd(6, 'five'),
    arrive = wd(6, 'arrive'),
    sun = wd(6, 'sun'),
    tour = wd(6, 'Tourists'),
    nobody = wd(6, 'Nobody'),
    more = wd(6, 'more', 2),
    sur = wd(6, 'surplus');
  if (t < arrive - 0.2) {
    const v = fly(t, [[L(6) - 0.4, 700, 620, 1.3], [five, 760, 600, 1.2], [arrive, 820, 580, 1.15]]);
    return (
      <g>
        <Paint />
        <Place id="stock" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#fff1dc" opacity={0.2} style={{mixBlendMode: 'screen'}} />
          <Glow x={940} y={190} r={500} c="#fff6d0" o={0.7} />
          <Shade x={430} y={1010} w={160} />
          <Who t={t} id="kabir_point" x={400} y={1010} h={760} mood="smug" lx={1} />
          <Rays x={940} y={190} c="#fff2c0" o={0.25} n={10} a={t * 2} />
        </Place>
        <Shutter t={t} a={five - 0.1} x={1250} y={330} w={560} c={BLUE} s={84}>
          +500
        </Shutter>
      </g>
    );
  }
  if (t < tour - 0.2) {
    const v = fly(t, [[arrive - 0.2, 1300, 760, 1.3], [sun, 1100, 620, 1.12], [tour, 1000, 560, 1.08]]);
    const sunOn = pr(t, sun - 0.4, sun + 0.5, eo);
    return (
      <g>
        <Paint />
        <Place id="ridge" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#b9c6dc" opacity={0.3 * (1 - sunOn)} />
          <SunBurst t={t} x={420} y={150} on={sunOn} r={90} />
          {[0, 1].map((i) => {
            const [x, y, a] = onRoad(pr(t, arrive - 0.6 - i * 0.9, tour + 1.2 - i * 0.9, lin));
            return <Truck key={i} t={t} x={x} y={y} s={mix(0.75, 0.3, cl((1120 - y) / 600))} a={tilt(a)} flip />;
          })}
        </Place>
        <Silver t={t} o={0.6 * (1 - sunOn)} seed={10} />
        <Motes t={t} n={30} o={0.6 * sunOn} />
        <Tag t={t} a={arrive} b={tour - 0.3} x={1460} y={150} s={52} c={MARI} fg={INK}>
          THURSDAY
        </Tag>
      </g>
    );
  }
  if (t < more - 0.3) {
    const v = fly(t, [[tour - 0.2, 900, 600, 1.18], [nobody, 1250, 640, 1.3], [more, 1300, 650, 1.35]]);
    const kx = 1480,
      [px, py] = at('kabir_wise', kx, 1000, 740, ...HANDS.palm);
    return (
      <g>
        <Paint />
        <Place id="lawn" v={v} d={1}>
          <Glow x={1600} y={120} r={700} c="#fff6c8" o={0.6} />
          {[...Array(5)].map((_, i) => {
            const a = tour - 1.2 + i * 0.8,
              x = mix(2200, -300, pr(t, a, a + 5, lin));
            return <Tourist key={i} t={t} x={x} y={905 + (i % 2) * 15} s={1.2} seed={140 + i * 2} go={1} corn={i % 2 === 0} shades={i !== 3} mood="happy" look={-1} />;
          })}
          <Shade x={kx} y={1004} w={140} />
          <Who t={t} id="kabir_wise" x={kx} y={1000} h={740} mood={t > nobody ? 'worry' : 'happy'} lx={-0.7} />
          <Brolly x={px - 10} y={py - 6} s={0.55} open={0} a={-80} />
        </Place>
        <Motes t={t} n={30} o={0.6} />
      </g>
    );
  }
  const v = knock(fly(t, [[more - 0.3, 960, 420, 1.35], [sur - 0.4, 960, 560, 1.06], [LE(6) + 0.6, 960, 570, 1.1]]), t, sur, 10);
  return (
    <g>
      <Paint />
      <Place id="stock" v={v} d={1}>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#fff1dc" opacity={0.2} style={{mixBlendMode: 'screen'}} />
        <BoxWall x={420} y={960} cols={7} rows={9} fill={pr(t, more - 0.6, more + 1.2, lin)} s={0.95} seed={3} />
        <Shade x={960} y={1012} w={180} />
        <Who t={t} id="kabir_slump" x={960} y={1012} h={760} />
        {t > sur - 0.2 && <Crate x={mix(1500, 1180, pr(t, sur - 0.2, sur + 0.3, ei))} y={mix(300, 1010, pr(t, sur - 0.2, sur + 0.3, ei))} a={pr(t, sur - 0.2, sur + 0.3) * 30} />}
      </Place>
      <Meter t={t} x={1440} y={560} want={3} have={kf(t, [[more - 0.3, 0], [more + 0.8, 500]], eo)} max={500} o={pr(t, more - 0.2, more + 0.3)} />
      <Shutter t={t} a={sur - 0.1} x={960} y={190} w={640} c={BLUE}>
        SURPLUS
      </Shutter>
    </g>
  );
};

/* 7  Aunt Neelam pours the tea ... Watch both sides of the counter. */
const pourAt = (nx: number, ny: number, nh: number, a: number, s: number) => {
  const [fx, fy] = at('neelam_tea', nx, ny, nh, ...HANDS.fist),
    g = (a * Math.PI) / 180,
    sx = fx + s * (198 * Math.cos(g) + 50 * Math.sin(g)),
    sy = fy + s * (198 * Math.sin(g) - 50 * Math.cos(g));
  return {fx, fy, sx, sy};
};
const Counter: React.FC<{t: number; up: number}> = ({t, up}) => {
  if (up <= 0) return null;
  const y = mix(1180, 760, up);
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x={-40} y={0} width={2000} height={420} fill="url(#cedar)" stroke={INK} strokeWidth={8} />
      <rect x={-40} y={-30} width={2000} height={44} rx={12} fill="#c98a4e" stroke={INK} strokeWidth={7} />
      <rect x={-40} y={-24} width={2000} height={10} fill="#fff" opacity={0.3} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={40 + i * 330} y={50} width={280} height={220} rx={16} fill="none" stroke="#6a3e1c" strokeWidth={6} opacity={0.6} />
      ))}
      <path d="M960 -40V420" stroke={INK} strokeWidth={10} strokeDasharray="30 20" opacity={0.0 + 0.6 * up} />
      {void t}
    </g>
  );
};
const S7: React.FC<T> = ({t}) => {
  const pours = wd(7, 'pours'),
    tried = wd(7, 'tried'),
    one = wd(7, 'One'),
    watch = wd(7, 'Watch'),
    both = wd(7, 'both');
  const nx = 1250,
    ny = 990,
    nh = 760;
  const v = fly(t, [[L(7) - 0.4, 960, 330, 1.25], [pours, 1080, 560, 1.2], [tried, 1060, 590, 1.32], [one, 1020, 540, 1.36], [watch, 960, 540, 1.04], [LE(7) + 0.6, 960, 520, 1.06]]);
  const tilt = 22 + 14 * pr(t, pours - 0.2, pours + 0.4) * (1 - pr(t, tried + 1, tried + 1.5)),
    ts = 0.62,
    {fx, fy, sx, sy} = pourAt(nx, ny, nh, tilt, ts),
    [cx, cy] = at('neelam_tea', nx, ny, nh, ...HANDS.saucer),
    pouring = t > pours - 0.1 && t < tried + 1.2;
  const up = pr(t, watch - 0.2, both + 0.4, eo);
  return (
    <g>
      <Paint />
      <Place id="cafe" v={v} d={1}>
        <Glow x={900} y={300} r={800} c="#fff6d0" o={0.4} />
        <Shade x={640} y={1004} w={170} />
        <Who t={t} id="kabir_slump" x={640} y={1004} h={760} />
        <Shade x={nx} y={ny + 4} w={130} />
        <Who t={t} id="neelam_tea" x={nx} y={ny} h={nh} mood={t > one ? 'sly' : 'calm'} lx={-0.8} ly={0.4} />
        <Cup t={t} x={cx - 6} y={cy + 4} s={0.5} steam={t > tried ? 1 : 0.3} />
        {pouring && <path d={`M${sx} ${sy}Q${sx + 20} ${(sy + cy) / 2} ${cx - 10} ${cy - 26}`} stroke="#b8692e" strokeWidth={7} fill="none" strokeLinecap="round" />}
        <Teapot x={fx} y={fy} s={ts} a={tilt} />
        {/* what he tried: one shop, one price */}
        {t > tried - 0.2 && up <= 0 && (
          <g transform={`translate(820 ${330 + sn(t, 1.6) * 6}) scale(${popIn(t, tried - 0.2)})`}>
            {[[-118, 246, 11], [-96, 214, 17]].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth={5} />
            ))}
            <path d="M-170 140Q-220 60 -150 10Q-140 -70 -40 -60Q20 -110 100 -60Q190 -60 180 30Q230 110 140 160Q60 220 -40 180Q-140 210 -170 140Z" fill="#fff" stroke={INK} strokeWidth={6} />
            <Board x={0} y={200} s={0.42}>
              <Price t={t} price="300" />
            </Board>
          </g>
        )}
        {t > one && up <= 0 && <Cross t={t} a={one + 0.1} x={820} y={360} s={95} />}
        {/* the buyers and the sellers come up behind the counter */}
        {up > 0 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const left = i < 3,
              x = left ? 110 + i * 190 : 1180 + (i - 3) * 260;
            const yy = mix(1500, 900, pr(t, watch + i * 0.12, watch + i * 0.12 + 0.5, back));
            return (
              <g key={i}>
                <Tourist t={t} x={x} y={yy} s={1.5} seed={170 + i * 3} money={left ? 1 : 0} arm={left ? 0.6 : 0} mood="happy" look={left ? 1 : -1} />
                {!left && <Crate x={x + 40} y={yy - 160} s={0.9} />}
              </g>
            );
          })}
      </Place>
      <Counter t={t} up={up} />
      {up > 0.6 && (
        <g>
          <Tag t={t} a={both} x={480} y={980} s={64} c={BLUE}>
            BUYERS
          </Tag>
          <Tag t={t} a={both + 0.3} x={1440} y={980} s={64} c={RUBY}>
            SELLERS
          </Tag>
        </g>
      )}
    </g>
  );
};

/* the price gauge: a brass thermometer with an umbrella for a pointer */
const Gauge: React.FC<{t: number; x: number; y: number; p: number; o?: number}> = ({t, x, y, p, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) scale(0.72)`}>
      <rect x={-70} y={-40} width={140} height={520} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={7} />
      <rect x={-14} y={0} width={28} height={420} rx={14} fill="#e9dccb" />
      <rect x={-14} y={420 - 420 * p} width={28} height={420 * p} rx={14} fill={RUBY} />
      <circle cx={0} cy={430} r={30} fill={RUBY} stroke={INK} strokeWidth={5} />
      <text x={0} y={-60} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={INK} stroke="#fff" strokeWidth={10} paintOrder="stroke">
        PRICE
      </text>
      <text x={0} y={438} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#fff">
        ₹
      </text>
      <g transform={`translate(80 ${420 - 420 * p}) rotate(${-90 + sn(t, 1.2) * 4})`}>
        <Brolly x={0} y={0} s={0.3} open={1} />
      </g>
    </g>
  );
/* a big slate on the tea terrace, where the graph is drawn */
const SB: GBox = {x: 620, y: 230, w: 720, h: 470};
const BigSlate: React.FC<{children: any; title?: string; c?: string}> = ({children, title, c = BLUE}) => (
  <g strokeLinejoin="round">
    <path d="M560 1000L640 860M1360 1000L1290 860" stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d="M560 1000L640 860M1360 1000L1290 860" stroke="url(#cedar)" strokeWidth={20} strokeLinecap="round" />
    <rect x={430} y={90} width={1060} height={790} rx={28} fill="url(#cedar)" stroke={INK} strokeWidth={9} />
    <rect x={462} y={122} width={996} height={726} rx={12} fill="#fffaf0" stroke="#5a3418" strokeWidth={6} />
    <path d="M480 160H1440" stroke="#f3e6cc" strokeWidth={40} />
    {title && (
      <text x={960} y={175} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill={c} letterSpacing={6}>
        {title}
      </text>
    )}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <circle key={i} cx={560 + i * 133} cy={110} r={12} fill="url(#brass)" stroke={INK} strokeWidth={4} />
    ))}
    {children}
  </g>
);
const Icons: React.FC<{b: GBox; q: number; p: number; n: number; kind: 'brolly' | 'box'; o: number}> = ({b, q, p, n, kind, o}) => {
  if (o <= 0) return null;
  const [x, y] = gp(b, q, p);
  return (
    <g opacity={cl(o)}>
      <path d={`M${b.x} ${y}H${x}`} stroke={INK} strokeWidth={4} strokeDasharray="10 12" opacity={0.5} />
      {[...Array(n)].map((_, i) =>
        kind === 'brolly' ? <Brolly key={i} x={b.x + 50 + i * 52} y={y + 26} s={0.17} open={1} /> : <Crate key={i} x={b.x + 50 + i * 48} y={y + 14} s={0.36} />,
      )}
      <circle cx={x} cy={y} r={14} fill="#fff" stroke={INK} strokeWidth={5} />
    </g>
  );
};
/* 8  Buyers first ... That is the law of demand. */
const S8: React.FC<T> = ({t}) => {
  const share = wd(8, 'share'),
    balc = wd(8, 'balcony'),
    hat = wd(8, 'hat'),
    cheap = wd(8, 'cheap'),
    dog = wd(8, 'dog'),
    higher = wd(8, 'Higher'),
    fewer = wd(8, 'fewer'),
    law = wd(8, 'law');
  if (t < higher - 0.3) {
    const v = fly(t, [[L(8) - 0.4, 1240, 560, 1.3], [share + 0.4, 1150, 580, 1.4], [balc + 0.3, 420, 600, 1.35], [hat + 0.4, 760, 640, 1.4], [cheap + 0.2, 960, 580, 1.1], [higher, 1000, 600, 1.15]]);
    const p = kf(t, [[L(8), 0.3], [L(8) + 1, 0.85], [cheap - 0.2, 0.85], [cheap + 0.5, 0.18]]),
      dear = t < cheap;
    const dx = mix(-200, 1500, pr(t, dog - 1.6, dog + 2.6, lin));
    return (
      <g>
        <Paint />
        <Place id="mall" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.2} />
          {dear ? (
            <g>
              {/* waiting under the balcony */}
              <Tourist t={t} x={230} y={990} s={1.3} seed={201} mood="cross" look={1} />
              {/* a shopping bag is a hat */}
              <Tourist t={t} x={720} y={1020} s={1.3} seed={207} bag={t > hat - 0.12} wet={t > hat - 0.12 ? 0 : 1} mood={t > hat ? 'laugh' : 'worry'} look={-0.6} go={0.2} />
              {t > hat - 0.7 && t < hat - 0.12 && (() => {
                const q = pr(t, hat - 0.7, hat - 0.12, eio),
                  bx = mix(720 + 57, 720, q),
                  by = mix(1020 - 150, 1020 - 1.3 * 290, q) - Math.sin(q * Math.PI) * 120;
                return (
                  <g transform={`translate(${bx} ${by}) rotate(${(1 - q) * 160}) scale(1.3)`}>
                    <path d="M-56 4L-46 -64H46L56 4Z" fill="#fff4df" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                    <path d="M-20 -64Q0 -96 20 -64" stroke={INK} strokeWidth={6} fill="none" />
                    <circle cx={10} cy={-30} r={12} fill={RUBY} />
                  </g>
                );
              })()}
              {t > hat - 0.12 && t < hat + 0.8 && <Sparks t={t} n={6} x={620} y={560} w={200} h={160} seed={8} r={16} />}
              {/* two people share one umbrella */}
              <Tourist t={t} x={1215} y={995} s={1.25} seed={203} mood="happy" look={-1} />
              <Tourist t={t} x={1110} y={995} s={1.25} seed={205} brolly={popIn(t, share - 0.3)} mood="happy" look={1} />
            </g>
          ) : (
            <g>
              {[0, 1, 2, 3].map((i) => (
                <Tourist key={i} t={t} x={300 + i * 300} y={990 + (i % 2) * 24} s={1.25} seed={210 + i * 2} brolly={popIn(t, cheap + 0.2 + i * 0.25)} money={0} mood="happy" look={0.5} />
              ))}
              <Pup t={t} x={dx} y={1050} s={1.1} />
              <Tourist t={t} x={dx - 220} y={1045} s={1.3} seed={219} go={1} mood="laugh" brolly={1} />
            </g>
          )}
          <Splashes t={t} y0={930} y1={1080} o={dear ? 0.8 : 0.5} />
        </Place>
        <Silver t={t} o={dear ? 0.7 : 0.45} seed={12} />
        <Gauge t={t} x={1790} y={150} p={p} o={popIn(t, L(8) + 0.2)} />
        <Tag t={t} a={L(8)} b={share - 0.4} x={960} y={150} s={58} c={BLUE}>
          BUYERS
        </Tag>
        <Pop t={t} a={dog + 0.1} b={higher - 0.3} x={900} y={200} s={80} c={MARI} r={-3}>
          ONE FOR THE DOG
        </Pop>
      </g>
    );
  }
  const v = fly(t, [[higher - 0.3, 980, 520, 1.2], [fewer + 0.6, 960, 500, 1.26], [LE(8) + 0.6, 960, 520, 1.2]]);
  const pD = pr(t, fewer - 0.4, fewer + 0.8, eio);
  return (
    <g>
      <Paint />
      <Place id="cafe" v={v} d={1}>
        <Glow x={960} y={300} r={900} c="#fff6d0" o={0.5} />
        <BigSlate title="BUYERS">
          <Axes b={SB} />
          <GLine b={SB} f={(q) => dLine(q)} p={pD} c={BLUE} w={14} label={t > law ? 'DEMAND' : undefined} lq={0.72} />
          <Icons b={SB} q={0.17} p={dLine(0.17)} n={1} kind="brolly" o={pr(t, higher, higher + 0.4)} />
          <Icons b={SB} q={0.83} p={dLine(0.83)} n={8} kind="brolly" o={pr(t, higher + 0.6, higher + 1)} />
        </BigSlate>
        <Shade x={1640} y={1000} w={120} />
        <Who t={t} id="neelam_tea" x={1640} y={996} h={740} mood="sly" lx={-1} />
        <Cup t={t} x={at('neelam_tea', 1640, 996, 740, ...HANDS.saucer)[0] - 6} y={at('neelam_tea', 1640, 996, 740, ...HANDS.saucer)[1] + 4} s={0.48} />
      </Place>
      <Pop t={t} a={law - 0.1} x={960} y={1000} s={86} c="#8fd3ff" edge={INK}>
        LAW OF DEMAND
      </Pop>
    </g>
  );
};

/* 9  But sellers do the opposite ... That is the law of supply. */
const S9: React.FC<T> = ({t}) => {
  const shawl = wd(9, 'shawl'),
    sell = wd(9, 'selling'),
    trucks = wd(9, 'trucks'),
    deh = wd(9, 'Dehradun'),
    higher = wd(9, 'Higher'),
    more = wd(9, 'more'),
    law = wd(9, 'law');
  if (t < trucks - 0.2) {
    const v = fly(t, [[L(9) - 0.4, 900, 520, 1.12], [shawl, 640, 640, 1.38], [sell + 0.6, 600, 660, 1.5]]);
    const turn = pr(t, sell - 0.2, sell + 0.5, eio);
    return (
      <g>
        <Paint />
        <Place id="mall" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.15} />
          <ShawlShop t={t} x={560} y={545} s={0.8} turn={turn} umb={pr(t, sell + 0.2, sell + 1.4, lin)} lit={turn} />
          {t > sell && <Sparks t={t} n={8} x={420} y={500} w={300} h={300} seed={5} r={18} />}
          <Tourist t={t} x={1000} y={1020} s={1.3} seed={230} money={1} arm={mix(0.2, 1, pr(t, wd(9, 'dear') - 0.2, wd(9, 'dear') + 0.3, back))} mood={t > wd(9, 'dear') ? 'happy' : 'calm'} look={-1} wet={0.5} />
        </Place>
        <Silver t={t} o={0.45} seed={14} />
        <Gauge t={t} x={1790} y={150} p={kf(t, [[L(9), 0.2], [wd(9, 'dear') - 0.3, 0.2], [wd(9, 'dear') + 0.4, 0.85]])} />
        <Tag t={t} a={L(9)} b={shawl - 0.4} x={960} y={150} s={58} c={RUBY}>
          SELLERS
        </Tag>
      </g>
    );
  }
  if (t < higher - 0.3) {
    const v = fly(t, [[trucks - 0.2, 1350, 800, 1.32], [deh, 1150, 700, 1.15], [higher, 1050, 640, 1.1]]);
    return (
      <g>
        <Paint />
        <Place id="ridge" v={v} d={1}>
          {[0, 1, 2].map((i) => {
            const [x, y, a] = onRoad(pr(t, trucks - 0.4 - i * 1.1, higher + 1.6 - i * 1.1, lin));
            return <Truck key={i} t={t} x={x} y={y} s={mix(0.75, 0.3, cl((1120 - y) / 600))} a={tilt(a)} flip />;
          })}
          <Point t={t} a={deh - 0.1} x={1560} y={1000} dx={-330} dy={-80} s={46}>
            From Dehradun
          </Point>
        </Place>
        <Motes t={t} n={24} o={0.5} />
        <Gauge t={t} x={1790} y={150} p={0.85} />
      </g>
    );
  }
  const v = fly(t, [[higher - 0.3, 860, 480, 1.4], [more + 0.6, 940, 500, 1.26], [LE(9) + 0.6, 960, 520, 1.2]]);
  const pS = pr(t, more - 0.4, more + 0.8, eio);
  return (
    <g>
      <Paint />
      <Place id="cafe" v={v} d={1}>
        <Glow x={960} y={300} r={900} c="#fff6d0" o={0.5} />
        <BigSlate title="SELLERS" c={RUBY}>
          <Axes b={SB} />
          <GLine b={SB} f={(q) => dLine(q)} p={1} c="#9cc3e6" w={8} />
          <GLine b={SB} f={sLine} p={pS} c="#f08a1c" w={14} label={t > law ? 'SUPPLY' : undefined} lq={0.62} />
          <Icons b={SB} q={0.17} p={sLine(0.17)} n={1} kind="box" o={pr(t, higher, higher + 0.4)} />
          <Icons b={SB} q={0.83} p={sLine(0.83)} n={9} kind="box" o={pr(t, higher + 0.6, higher + 1)} />
        </BigSlate>
        <Shade x={310} y={1004} w={150} />
        <Who t={t} id="kabir_point" x={280} y={1000} h={740} mood={t > law ? 'grin' : 'happy'} lx={1} />
      </Place>
      <Pop t={t} a={law - 0.1} x={960} y={1000} s={86} c="#ffd36a">
        LAW OF SUPPLY
      </Pop>
    </g>
  );
};

/* the big graph in the sky */
const GB: GBox = {x: 470, y: 190, w: 1120, h: 640};
const qD = (p: number, sh = 0) => sh + (0.92 - p) / 0.84,
  qS = (p: number) => (p - 0.08) / 0.84;
const SkyGraph: React.FC<{t: number; axes: number; d: number; s: number; sh?: number; ghost?: number; glow?: number}> = ({t, axes, d, s, sh = 0, ghost = 0, glow = 0}) => {
  const [ex, ey] = gp(GB, ...cross(sh));
  return (
    <g>
      <rect x={GB.x - 110} y={GB.y - 60} width={GB.w + 190} height={GB.h + 180} rx={40} fill="#ffffff" opacity={0.55 * cl(axes * 2)} />
      <Axes b={GB} p={axes} />
      {ghost > 0 && (
        <g opacity={ghost * 0.45} strokeDasharray="1 0">
          <GLine b={GB} f={(q) => dLine(q)} p={1} c="#7fa8d0" w={10} />
        </g>
      )}
      <GLine b={GB} f={(q) => dLine(q, sh)} p={d} c={BLUE} label={d > 0.95 ? 'DEMAND' : undefined} lq={0.84 + sh * 0.1} />
      <GLine b={GB} f={sLine} p={s} c="#f08a1c" label={s > 0.95 ? 'SUPPLY' : undefined} lq={0.78} />
      {glow > 0 && (
        <g>
          <Glow x={ex} y={ey} r={150} c="#ffe36a" o={glow} />
          <circle cx={ex} cy={ey} r={20 * glow} fill="#fff" stroke={INK} strokeWidth={5} />
        </g>
      )}
      {void t}
    </g>
  );
};
/* 10  Too low, and you get a queue ... Nobody sets it. Everybody does. */
const S10: React.FC<T> = ({t}) => {
  const low = wd(10, 'low'),
    queue = wd(10, 'queue'),
    high = wd(10, 'high'),
    pile = wd(10, 'pile'),
    betw = wd(10, 'between'),
    eq = wd(10, 'equilibrium'),
    nob = wd(10, 'Nobody'),
    every = wd(10, 'Everybody');
  const v = fly(t, [[L(10) - 0.4, 960, 900, 1.35], [low - 0.1, 1000, 560, 1.05], [pile, 1000, 540, 1.04], [eq, 1040, 520, 1.14], [LE(10) + 0.6, 1000, 540, 1.06]]);
  const axes = pr(t, L(10) - 0.4, L(10) + 0.3, eo),
    lines = pr(t, L(10) - 0.1, low + 0.2, eio);
  const p = kf(t, [[low - 0.2, 0.5], [low + 0.3, 0.24], [high - 0.3, 0.24], [high + 0.3, 0.8], [betw, 0.8], [eq - 0.3, 0.5]]),
    show = pr(t, low + 0.2, low + 0.5);
  const a = qS(p),
    b = qD(p),
    [, py] = gp(GB, 0, p),
    gap = Math.abs(b - a),
    lo = Math.min(a, b),
    nQ = Math.round(gap * 16),
    settled = t > eq - 0.3;
  return (
    <g>
      <Paint />
      <Place id="sky" v={v} d={1}>
        <SkyGraph t={t} axes={axes} d={lines} s={lines} glow={settled ? pr(t, eq - 0.3, eq + 0.3) * (0.8 + 0.2 * sn(t, 0.8)) : 0} />
        {show > 0 && (
          <g opacity={show}>
            <path d={`M${GB.x} ${py}H${GB.x + GB.w}`} stroke={INK} strokeWidth={5} strokeDasharray="14 14" opacity={0.6} />
            <g transform={`translate(${GB.x} ${py})`}>
              <circle r={30} fill={RUBY} stroke="#fff" strokeWidth={6} />
              <text y={13} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={36} fill="#fff">
                ₹
              </text>
            </g>
            {/* the gap at this price: people waiting, or boxes nobody buys */}
            {!settled &&
              [...Array(nQ)].map((_, i) => {
                const x = gp(GB, lo + ((i + 0.5) / nQ) * gap, p)[0];
                return p < 0.5 ? (
                  <Tourist key={i} t={t} x={x} y={py - 4} s={0.2} seed={300 + i} mood="worry" money={1} wet={0} />
                ) : (
                  <g key={i}>
                    <Crate x={x} y={py - 4} s={0.42} />
                    <Crate x={x + 10} y={py - 40} s={0.42} />
                  </g>
                );
              })}
          </g>
        )}
        {t > every - 0.3 &&
          [0.15, 0.3, 0.7, 0.85].map((q, i) => {
            const [x, y] = gp(GB, q, dLine(q)),
              [x2, y2] = gp(GB, q, sLine(q)),
              hop = Math.abs(sn(t, 0.5, i * 0.25)) * 14;
            return (
              <g key={i}>
                <Tourist t={t} x={x} y={y - 8 - hop} s={0.22} seed={330 + i} mood="laugh" brolly={1} />
                <Truck t={t} x={x2} y={y2 - 6} s={0.16} go={0.3} />
              </g>
            );
          })}
        <Cloudy t={t} x={1790} y={150} s={0.34} mood={settled ? 'laugh' : 'happy'} lx={-0.8} ly={p < 0.5 ? 0.6 : -0.4} bag={false} />
      </Place>
      <Motes t={t} n={24} o={0.5} />
      <Tag t={t} a={queue - 0.1} b={pile - 0.2} x={1500} y={960} s={52} c={BLUE}>
        TOO LOW: QUEUE
      </Tag>
      <Tag t={t} a={pile - 0.1} b={betw} x={1500} y={960} s={52} c="#d0661a">
        TOO HIGH: PILE
      </Tag>
      <Pop t={t} a={eq - 0.1} b={nob - 0.1} x={960} y={110} s={78} c="#fff" edge={INK}>
        EQUILIBRIUM PRICE
      </Pop>
      <Confetti t={t} a={every} x={960} y={420} n={60} v={1400} life={3} />
    </g>
  );
};

/* 11  Then what did the rain change? ... the meeting point moves up with it. */
const S11: React.FC<T> = ({t}) => {
  const rules = wd(11, 'rules'),
    buyers = wd(11, 'buyers'),
    every = wd(11, 'every'),
    whole = wd(11, 'whole'),
    moves = wd(11, 'moves'),
    up = wd(11, 'up');
  if (t < every - 0.3) {
    const v = fly(t, [[L(11) - 0.4, 1200, 620, 1.2], [buyers, 700, 680, 1.32], [every, 600, 700, 1.38]], 0.6);
    return (
      <g>
        <Paint />
        <Place id="stand" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.2} />
          <BusSign x={1700} y={720} s={0.5} />
          <ColQueue t={t} n={22} grow={mix(0.35, 1, pr(t, buyers - 0.4, every, lin))} seed={40} mood="worry" />
          <Splashes t={t} y0={880} y1={1100} x0={600} x1={1920} o={0.8} />
        </Place>
        <Silver t={t} o={0.75} seed={16} />
        <Pop t={t} a={rules - 0.1} b={buyers - 0.1} x={960} y={200} s={80} c="#fff">
          SAME RULES
        </Pop>
        <Pop t={t} a={buyers} x={960} y={200} s={80} c={MARI}>
          MORE BUYERS
        </Pop>
      </g>
    );
  }
  const v = fly(t, [[every - 0.3, 1100, 500, 1.22], [whole, 1060, 520, 1.12], [up, 1000, 480, 1.16], [LE(11) + 0.6, 990, 500, 1.18]]);
  const sh = pr(t, whole - 0.1, moves + 0.5, eio) * 0.26,
    [ox, oy] = gp(GB, ...cross(0)),
    [nx, ny] = gp(GB, ...cross(sh));
  return (
    <g>
      <Paint />
      <Place id="sky" v={v} d={1}>
        <SkyGraph t={t} axes={1} d={1} s={1} sh={sh} ghost={pr(t, whole - 0.1, whole + 0.3)} glow={pr(t, up - 0.4, up)} />
        {/* at every price, more people: arrows push the line right */}
        {[0.82, 0.66, 0.5].map((p, i) => {
          const a = every + 0.2 + i * 0.3,
            k = popIn(t, a) * (1 - pr(t, moves + 0.4, moves + 0.8));
          if (k <= 0) return null;
          const [x, y] = gp(GB, qD(p, sh), p);
          return (
            <g key={i} transform={`translate(${x + 30} ${y}) scale(${k})`}>
              <path d="M0 -14H70V-34L112 0L70 34V14H0Z" fill={BLUE} stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
            </g>
          );
        })}
        {t > up - 0.4 && (
          <g>
            <path d={`M${GB.x} ${oy}H${ox}`} stroke="#7fa8d0" strokeWidth={5} strokeDasharray="12 12" />
            <path d={`M${GB.x} ${ny}H${nx}`} stroke={RUBY} strokeWidth={6} strokeDasharray="12 12" />
            <path d={`M${GB.x + 40} ${oy - 10}V${ny + 30}`} stroke={RUBY} strokeWidth={10} strokeLinecap="round" />
            <path d={`M${GB.x + 18} ${ny + 34}L${GB.x + 40} ${ny + 4}L${GB.x + 62} ${ny + 34}`} stroke={RUBY} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        <Cloudy t={t} x={1180} y={250} s={0.42} mood="sly" rain={1} bag={false} lx={-0.5} />
        <text x={GB.x + GB.w} y={GB.y + 40} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={34} fill={INK} opacity={0.8}>
          NOT TO SCALE
        </text>
      </Place>
      <Silver t={t} o={0.35} seed={18} n={50} />
      <Tag t={t} a={moves - 0.1} b={up - 0.2} x={560} y={110} s={50} c={BLUE}>
        Demand moves
      </Tag>
      <Tag t={t} a={up} x={560} y={110} s={50} c={RUBY}>
        Price goes up
      </Tag>
    </g>
  );
};

/* 12  Sometimes a fixed price is right ... Umbrellas can look after themselves. */
const SHELF = [314, 422, 541, 650, 768];
const Medicines: React.FC<{t: number; full: number}> = ({t, full}) => (
  <g>
    {SHELF.map((y, r) =>
      [...Array(9)].map((_, i) => {
        const q = cl(full * 10 - ((i * 7 + r * 3) % 10));
        if (q <= 0) return null;
        const h = 70 + ((i * 5 + r * 3) % 3) * 12,
          c = ['#e9f6ff', '#fff2c8', '#ffe1ea', '#e2f7e6'][(i + r) % 4];
        return (
          <g key={r + '-' + i} transform={`translate(${410 + i * 84} ${y}) scale(${q})`}>
            <rect x={-34} y={-h} width={68} height={h} rx={6} fill={c} stroke={INK} strokeWidth={4} />
            <rect x={-34} y={-h + 14} width={68} height={14} fill={['#2f9aa0', RUBY, BLUE, '#3bb273'][(i * 3 + r) % 4]} />
            <path d={`M-7 ${-h / 2 + 12}h14M0 ${-h / 2 + 5}v14`} stroke="#2fb36a" strokeWidth={5} />
          </g>
        );
      }),
    )}
    {void t}
  </g>
);
const S12: React.FC<T> = ({t}) => {
  const caps = wd(12, 'caps'),
    nobody = wd(12, 'nobody'),
    well = wd(12, 'well'),
    keep = wd(12, 'keep'),
    full = wd(12, 'full'),
    umb = wd(12, 'Umbrellas'),
    them = wd(12, 'themselves');
  if (t < umb - 0.2) {
    const v = fly(t, [[L(12) - 0.4, 960, 540, 1.08], [caps, 1150, 520, 1.25], [nobody, 1100, 600, 1.2], [keep, 920, 560, 1.12], [umb, 940, 560, 1.1]]);
    const rise = kf(t, [[caps - 0.6, 0], [caps + 0.3, 1]], eo),
      capY = mix(80, 330, pr(t, caps - 0.2, caps + 0.4, back)),
      colTop = Math.max(capY + 14, mix(700, 160, rise));
    const fullP = kf(t, [[L(12), 1], [keep - 0.5, 1], [keep, 0.45], [full + 0.6, 1]]);
    const granX = mix(-150, 700, pr(t, nobody - 1, nobody + 0.6, eo));
    return (
      <g>
        <Paint />
        <Place id="stock" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#ffffff" opacity={0.25} style={{mixBlendMode: 'screen'}} />
          <Medicines t={t} full={fullP} />
          {/* the green cross in the round window */}
          <g transform={`translate(940 190) scale(${1 + sn(t, 2) * 0.03})`}>
            <Glow x={0} y={0} r={220} c="#c8ffd8" o={0.7} />
            <path d="M-26 -78H26V-26H78V26H26V78H-26V26H-78V-26H-26Z" fill="#2fb36a" stroke="#fff" strokeWidth={10} strokeLinejoin="round" />
          </g>
          {/* the chemist's counter */}
          <rect x={150} y={800} width={1640} height={330} fill="url(#cedar)" stroke={INK} strokeWidth={8} />
          <rect x={130} y={776} width={1680} height={40} rx={12} fill="#f6e7c8" stroke={INK} strokeWidth={6} />
          {/* a price that wants to climb, and the cap that stops it */}
          <g transform="translate(1520 0)">
            {/* the price is a stack of gold coins that wants to grow */}
            <ellipse cx={0} cy={772} rx={110} ry={16} fill="#3b2a6a" opacity={0.2 * cl(rise * 3)} />
            {[...Array(Math.max(0, Math.floor((766 - colTop) / 30)))].map((_, i) => {
              const y = 766 - i * 30,
                wob = Math.sin(i * 1.7) * 6;
              return (
                <g key={i} transform={`translate(${wob} ${y})`}>
                  <path d="M-72 -30V-6A72 16 0 0 0 72 -6V-30Z" fill="url(#brass)" stroke={INK} strokeWidth={4} />
                  <ellipse cx={0} cy={-30} rx={72} ry={16} fill="#ffe27a" stroke={INK} strokeWidth={4} />
                  <path d="M-56 -18V-10" stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
                </g>
              );
            })}
            {rise > 0 && (
              <text x={Math.sin(Math.floor((766 - colTop) / 30 - 1) * 1.7) * 6} y={766 - (Math.floor((766 - colTop) / 30) - 1) * 30 - 22} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} fill="#8f5a14">
                ₹
              </text>
            )}
            {t > caps - 0.2 && (
              <g transform={`translate(0 ${capY})`}>
                <rect x={-190} y={-14} width={380} height={28} rx={14} fill={RUBY} stroke={INK} strokeWidth={5} />
                <rect x={-150} y={-90} width={300} height={66} rx={14} fill="#fff" stroke={RUBY} strokeWidth={6} />
                <text x={0} y={-42} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={42} fill={RUBY}>
                  PRICE CAP
                </text>
              </g>
            )}
          </g>
          {/* a grandmother gets her medicine */}
          <Tourist t={t} x={granX} y={1110} s={1.5} seed={4} gran go={t < nobody + 0.6 ? 1 : 0} mood={t > well - 0.4 ? 'happy' : 'calm'} look={1} />
          {t > well - 0.4 && <g transform={`translate(${granX + 80} ${860 - pr(t, well - 0.4, well + 0.2, back) * 20})`}><rect x={-30} y={-60} width={60} height={60} rx={6} fill="#e9f6ff" stroke={INK} strokeWidth={4} /><path d="M-8 -30h16M0 -38v16" stroke="#2fb36a" strokeWidth={5} /></g>}
          {t > keep && [0, 1, 2].map((i) => {
            const a = keep + i * 0.35,
              q = pr(t, a, a + 0.6, ei);
            return q > 0 && q < 1 ? <Crate key={i} x={mix(1900, 700 + i * 140, q)} y={mix(400, 770, q)} s={0.7} a={q * 20} /> : null;
          })}
        </Place>
        <Tag t={t} a={L(12) + 0.3} b={caps - 0.3} x={960} y={930} s={56} c="#2fb36a">
          ESSENTIAL MEDICINES
        </Tag>
      </g>
    );
  }
  const v = fly(t, [[umb - 0.2, 1240, 620, 1.55], [them, 1220, 640, 1.5], [LE(12) + 0.6, 1210, 650, 1.45]]);
  const shrug = pr(t, them - 0.4, them + 0.2) * (1 - pr(t, them + 1.4, them + 1.8));
  return (
    <g>
      <Paint />
      <Shop t={t} v={v} id="w12" rain={0.4}>
        <Rack t={t} x={1210} y={1000} n={5} />
        <Brolly x={1330} y={930} s={0.8} open={0.5} a={4} face="shrug" t={t} shrug={shrug} />
      </Shop>
    </g>
  );
};

/* 13  Next morning it pours again ... The man in the suit goes home. */
const S13: React.FC<T> = ({t}) => {
  const climb = wd(13, 'climb'),
    four = wd(13, 'Four'),
    some = wd(13, 'Some'),
    shawl = wd(13, 'shawl'),
    corner = wd(13, 'corner'),
    noon = wd(13, 'noon'),
    pile = wd(13, 'pile'),
    man = wd(13, 'man'),
    home = wd(13, 'home');
  if (t < some - 0.2) {
    const v = fly(t, [[L(13) - 0.4, 1000, 640, 1.08], [climb, 760, 620, 1.28], [four, 680, 580, 1.42]]);
    const steps = ['300', '350', '400', '450'],
      k = Math.min(3, Math.floor(pr(t, climb, four + 0.2, lin) * 3.999)),
      kx = 960,
      [cx, cy] = at('kabir_wise', kx, 1010, 740, ...HANDS.palm);
    return (
      <g>
        <Paint />
        <Shop t={t} v={v} id="w13" rain={1}>
          <Rack t={t} x={1210} y={1000} n={6} />
          <Board x={BX + 60} y={BY} s={1}>
            <Price t={t} price={steps[k]} p={1} rain={1} />
            {t > climb && <path d={`M380 260V${260 - 60 * (k + 1)}`} stroke={MARI} strokeWidth={10} strokeLinecap="round" />}
            {t > climb && <path d={`M362 ${280 - 60 * (k + 1)}L380 ${255 - 60 * (k + 1)}L398 ${280 - 60 * (k + 1)}`} stroke={MARI} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          </Board>
          <Shade x={kx} y={1012} w={140} />
          <Who t={t} id="kabir_wise" x={kx} y={1010} h={740} mood={t > four ? 'smug' : 'calm'} lx={-1} />
          {t > four && <Sparks t={t} n={6} x={cx - 380} y={cy - 300} w={340} h={240} seed={9} r={18} />}
        </Shop>
      </g>
    );
  }
  if (t < shawl - 0.2) {
    const v = fly(t, [[some - 0.2, 700, 680, 1.35], [shawl, 790, 640, 1.25]], 0.6);
    return (
      <g>
        <Paint />
        <Place id="stand" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.15} />
          <BusSign x={1700} y={720} s={0.5} />
          <ShopDoor x={200} y={975} s={0.95} />
          <ColQueue t={t} n={8} seed={60} x0={360} mood="happy" give={(i) => (i % 2 === 0 ? popIn(t, some + i * 0.12) : 0)} shrink={(i) => 1 - pr(t, some + 0.8 + i * 0.15, some + 1.3 + i * 0.15)} />
          <Splashes t={t} y0={880} y1={1100} x0={600} x1={1920} o={0.7} />
        </Place>
        <Silver t={t} o={0.6} seed={20} />
      </g>
    );
  }
  const v = fly(t, [[shawl - 0.2, 860, 590, 1.36], [corner + 0.5, 860, 570, 1.26], [noon, 950, 540, 1.12], [man, 1120, 540, 1.16], [LE(13) + 0.6, 1000, 540, 1.1]]);
  const walk = pr(t, home - 0.6, LE(13) + 0.6, lin),
    sx = mix(SUX, SUX - 1500, walk);
  return (
    <g>
      <Paint />
      <Place id="mall" v={v} d={1}>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.12} />
        <ShawlShop t={t} x={560} y={545} s={0.8} turn={1} umb={1} lit={pr(t, corner - 0.3, corner + 0.3)} />
        {[0, 1].map((i) => (
          <Tourist key={i} t={t} x={mix(720 + i * 110, -260 - i * 160, pr(t, corner + 0.4 + i * 0.5, corner + 4.4 + i * 0.5, lin))} y={1000 + i * 25} s={1.4} seed={250 + i * 3} brolly={popIn(t, corner + i * 0.5)} mood="happy" look={-1} go={t > corner + 0.4 + i * 0.5 ? 1 : 0} />
        ))}
        <Suri t={t} x={sx} mood={t > man ? 'worry' : 'calm'} open={1 - pr(t, man - 0.4, man + 0.2)} walk={walk > 0 ? 1 : 0} />
        <Splashes t={t} y0={930} y1={1080} o={0.5} />
      </Place>
      <Silver t={t} o={0.5} seed={22} />
      <Tag t={t} a={noon} b={home + 0.2} x={420} y={150} s={56} c={BLUE}>
        QUEUE: 0
      </Tag>
      <Tag t={t} a={pile} b={home + 0.2} x={420} y={260} s={56} c="#d0661a">
        PILE: 0
      </Tag>
    </g>
  );
};

/* 14  A wet tourist frowns at the board ... Mostly him. */
const Rainbow: React.FC<{p: number; x: number; y: number; r: number}> = ({p, x, y, r}) =>
  p <= 0 ? null : (
    <g opacity={0.7 * p} fill="none">
      {['#ff5a5a', '#ffa53a', '#ffe14a', '#5fd36a', '#4aa8ff', '#8a6aff'].map((c, i) => (
        <path key={i} d={`M${x - (r - i * 22)} ${y}A${r - i * 22} ${r - i * 22} 0 0 1 ${x + (r - i * 22)} ${y}`} stroke={c} strokeWidth={22} strokeDasharray={`${Math.PI * (r - i * 22) * p} 99999`} />
      ))}
    </g>
  );
const S14: React.FC<T> = ({t}) => {
  const frowns = wd(14, 'frowns'),
    who = wd(14, 'Who'),
    looks = wd(14, 'looks'),
    shawl = wd(14, 'shawl'),
    cloud = wd(14, 'cloud'),
    you = wd(14, 'You'),
    all = wd(14, 'All'),
    mostly = wd(14, 'Mostly'),
    end = LE(14);
  const v = fly(t, [
    [L(14) - 0.4, 1000, 590, 1.36],
    [who + 0.4, 960, 600, 1.4],
    [looks, 620, 640, 1.36],
    [shawl + 0.2, 560, 560, 1.4],
    [cloud + 0.3, 1400, 520, 1.3],
    [you, 1180, 590, 1.3],
    [all + 0.3, 960, 560, 1.04],
    [mostly + 0.5, 1360, 520, 1.22],
    [end + 2.2, 1100, 560, 1.1],
    [end + 7, 1060, 560, 1.12],
  ]);
  const kx = 1480,
    [px, py] = at('kabir_wise', kx, 1010, 760, ...HANDS.palm),
    sun = pr(t, mostly - 0.2, mostly + 1.2),
    proud = pr(t, mostly, mostly + 0.5, back),
    cxx = mix(1980, 1740, pr(t, L(14), mostly, lin));
  return (
    <g>
      <Paint />
      <Place id="mall" v={v} d={1}>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#c9d8ee" opacity={0.15 * (1 - sun)} />
        <Rainbow p={pr(t, mostly + 0.2, mostly + 2)} x={1350} y={820} r={760} />
        <SunBurst t={t} x={1700} y={110} on={sun * 0.8} r={70} />
        {/* the cloud, walking down the Mall Road */}
        <Cloudy t={t} x={cxx} y={650} s={0.58 + proud * 0.14} go={t < mostly ? 0.8 : 0} mood={t > mostly ? 'laugh' : t > cloud ? 'smug' : 'happy'} lx={-0.4} rain={0.8 * (1 - sun * 0.6)} proud={proud} />
        <ShawlShop t={t} x={560} y={545} s={0.8} turn={1} umb={1} lit={pr(t, shawl - 0.2, shawl + 0.3) * (1 - pr(t, cloud, cloud + 0.4))} />
        {/* the short, happy queue */}
        {[0, 1].map((i) => (
          <Tourist key={i} t={t} x={150 + i * 230} y={1015 + (i % 2) * 20} s={1.7} seed={270 + i * 2} brolly={1} mood={t > all ? 'laugh' : 'happy'} look={1} hl={pr(t, looks - 0.2, looks + 0.3) * (1 - pr(t, shawl, shawl + 0.3)) * 0.6} />
        ))}
        <Board x={760} y={1015} s={0.95} wet={1 - sun} t={t}>
          <Price t={t} price="450" rain={1 - sun} sun={sun} />
        </Board>
        {/* the wet tourist, frowning at the board */}
        <Tourist t={t} x={1080} y={1035} s={1.9} seed={281} wet={1 - sun} mood={t > all ? 'laugh' : 'cross'} look={t > you ? 1 : -1} money={1} arm={t > who && t < looks ? 0.8 : 0} />
        <Shade x={kx} y={1014} w={140} />
        <Who t={t} id="kabir_wise" x={kx} y={1010} h={760} mood={t > mostly ? 'laugh' : t > you ? 'smug' : 'happy'} lx={t > looks && t < cloud ? -1 : t > cloud && t < you ? -0.4 : -0.7} ly={t > cloud && t < you ? -0.9 : 0} />
        <Brolly x={px - 6} y={py - 4} s={0.45} open={0} a={-84} />
        <Splashes t={t} y0={930} y1={1080} o={0.5 * (1 - sun)} />
      </Place>
      <Silver t={t} o={0.45 * (1 - sun * 0.7)} seed={24} />
      <Motes t={t} n={30} o={0.5 * sun} />
      {t > who - 0.1 && t < looks && (
        <g transform={`translate(1180 ${210 + sn(t, 1.2) * 6}) scale(${popIn(t, who - 0.1)})`}>
          <path d="M-90 -60H90Q110 -60 110 -40V30Q110 50 90 50H20L-10 86L-4 50H-90Q-110 50 -110 30V-40Q-110 -60 -90 -60Z" fill="#fff" stroke={INK} strokeWidth={6} />
          <text y={20} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={58} fill={RUBY}>
            WHO?
          </text>
        </g>
      )}
      <Pop t={t} a={mostly + 0.1} b={end + 1.3} x={1150} y={150} s={92} c={MARI}>
        MOSTLY HIM
      </Pop>
      <Recap
        t={t}
        a={end + 1.4}
        rows={['Higher price: fewer wanted. Law of demand.', 'Higher price: more for sale. Law of supply.', 'Too low: shortage. Too high: surplus.', 'Equilibrium price: wanted = for sale.', 'Rain moves the whole demand: price rises.']}
      />
    </g>
  );
};

void Queue;
void Layer;
void Puddle;
void back;
void rnd;
void CEDAR;
void Rays;
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fff1c4', 600, 560]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#cfe6ff', 960, 400]},
  {C: S4, k: 'zoom'},
  {C: S5, from: ['#ffe36a', 1300, 400]},
  {C: S6, from: ['#cfe6ff', 700, 600]},
  {C: S7, from: ['#fff6d0', 960, 300]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#8fd3ff', 960, 600]},
  {C: S10, from: ['#ffffff', 960, 500]},
  {C: S11, k: 'dis'},
  {C: S12, from: ['#c8ffd8', 940, 300]},
  {C: S13, from: ['#cfe6ff', 700, 500]},
  {C: S14, from: ['#ffffff', 760, 700]},
];
