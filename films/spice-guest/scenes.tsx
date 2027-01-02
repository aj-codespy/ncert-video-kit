// "How Did a Shop Take Over a Country?"  One scene per line of script.txt.
import React from 'react';
import {Face, INDIA as INDIA_PATH, L, LE, Motes, Place, Rays, Recap, Shimmer, Clouds, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {
  Bag,
  Bale,
  Box,
  Cannon,
  Card,
  Chalk,
  Chest,
  Cradle,
  Crown,
  Diya,
  Dust,
  Flag,
  Globe,
  GoldCoin,
  IndiaMap,
  mapPt,
  INK,
  Keys,
  Ledger,
  Man,
  NAVY,
  Name,
  Paint,
  Pass,
  Quill,
  Rampart,
  ROSE,
  SAFF,
  Scroll,
  Shed,
  Ship,
  SilverCoin,
  Smoke,
  Soft,
  Soldier,
  Troop,
  Year,
  fade,
  hand,
  headAt,
  popIn,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** the frame a Place really shows (it never shows its own edge) */
const fr = (v: View) => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y)};
};
/** where a point of the painting lands on screen */
const S = (v: View, x: number, y: number): P => {
  const f = fr(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
/** a point travelling along an arc from a to b, p 0..1, h = height of the arc */
const arc = (a: P, b: P, p: number, h: number): P => [mix(a[0], b[0], p), mix(a[1], b[1], p) - Math.sin(p * Math.PI) * h];
/** warm sunlight from the upper left, in every bright scene */
const Sun: React.FC<{t: number; o?: number; x?: number; y?: number}> = ({t, o = 1, x = -100, y = -200}) => (
  <g>
    <Rays x={x} y={y} c="#fff2c4" o={0.07 * o} a={20 + sn(t, 17) * 3} n={12} r={2600} />
    <Motes t={t} n={28} c="#fff2c0" o={0.55 * o} r={3.6} />
  </g>
);
/** soft wash that pushes a painting back behind a close-up, without a blur */
const Haze: React.FC<{o: number; c?: string}> = ({o, c = '#fff8ea'}) => (o > 0 ? <rect x={-50} y={-50} width={2020} height={1180} fill={c} opacity={o} /> : null);

/* 0  The guest had perfect manners and one tiny request. Just a corner, he said, for my boxes. So how did he end up collecting rent on the whole house? */
const CORNER: P = [470, 1036];
const S0: React.FC<T> = ({t}) => {
  const man = wd(0, 'manners'),
    tiny = wd(0, 'tiny'),
    cor = wd(0, 'corner'),
    box = wd(0, 'boxes'),
    so = wd(0, 'So'),
    rent = wd(0, 'rent'),
    house = wd(0, 'whole');
  const gx = t < man - 0.3 ? mix(420, 760, pr(t, 0.3, man - 0.3, lin)) : 760,
    id = t < man - 0.3 ? 'guest_walk' : t < tiny - 0.1 ? 'guest_bow' : 'guest_ask';
  const v = fly(t, [
    [0, 690, 900, 1.75],
    [man - 0.5, 720, 880, 1.7],
    [man + 0.2, 800, 740, 1.55],
    [tiny, 860, 720, 1.62],
    [tiny + 0.6, 830, 800, 1.75],
    [cor - 0.1, 820, 810, 1.75],
    [cor + 0.7, 640, 860, 1.75],
    [so, 700, 800, 1.55],
    [rent, 960, 600, 1.08],
    [LE(0) + 0.6, 960, 560, 1.04],
  ]);
  // the box hops into its corner
  const hop = pr(t, cor + 0.25, cor + 0.95, eio),
    [bx, by] = arc([700, 1032], CORNER, hop, 120),
    walkStep = ((t * 1.7) % 1) * 0.0;
  const shadowUp = pr(t, wd(0, 'collecting') - 0.2, house + 0.3, eio);
  return (
    <g>
      <Paint />
      <Place id="door" v={v} d={1}>
        {/* the doors stand open a crack; light inside */}
        <Soft x={960} y={680} r={260} o={0.35 + 0.25 * shadowUp} />
        <Chalk x={CORNER[0]} y={CORNER[1] - 6} w={150} p={pr(t, cor - 0.05, cor + 0.6, lin)} />
        {/* the guest's shadow, which grows over the whole house */}
        {shadowUp > 0 && (
          <g opacity={0.28 * shadowUp}>
            <Man t={t} id="guest_ask" x={mix(760, 880, shadowUp)} y={1040} h={mix(430, 1500, shadowUp)} dark={1} shadow={false} />
          </g>
        )}
        <Man t={t} id="host_welcome" x={1120} y={972} h={410} mood={t > tiny ? 'calm' : 'happy'} lx={-0.6} seed={2} />
        {/* the tiny box drops in beside him the moment he stops */}
        <Dust t={t} a={man - 0.05} x={700} y={1034} w={110} />
        {t > man - 0.35 && <Box x={bx} y={by - (1 - pr(t, man - 0.35, man - 0.05, ei)) * 260} s={52} a={sn(t, 0.25) * 2 * (hop > 0 && hop < 1 ? 6 : 0)} />}
        <Man
          t={t}
          id={id}
          x={gx}
          y={1040 - (id === 'guest_walk' ? Math.abs(sn(t, 0.55)) * 8 : 0)}
          h={440}
          mood={id === 'guest_bow' ? 'shut' : t > so ? 'sly' : 'happy'}
          lx={t > cor && t < so ? -0.8 : 0.6}
          ly={t > cor && t < so ? 0.7 : 0}
          sq={id === 'guest_bow' ? 0.02 * pr(t, man - 0.3, man) : 0}
        />
      </Place>
      <Sun t={t} />
      <Card t={t} a={cor + 0.4} b={so - 0.1} x={S(v, CORNER[0], 0)[0]} y={300} s={64} c="#8a2a1a" r={-3}>
        just a corner
      </Card>
      {walkStep > 0 && null}
    </g>
  );
};

/* 1  The guest was the East India Company. Not a king. Not even a country. A shop, run by London merchants, with a charter to trade with half the world. Half the world had not been asked. */
const S1: React.FC<T> = ({t}) => {
  const eic = wd(1, 'East'),
    king = wd(1, 'king'),
    country = wd(1, 'country'),
    shop = wd(1, 'shop'),
    lon = wd(1, 'London'),
    charter = wd(1, 'charter'),
    half = wd(1, 'half'),
    half2 = wd(1, 'Half'),
    asked = wd(1, 'asked');
  const walk = pr(t, L(1) - 0.3, eic + 0.6, lin),
    gx = mix(260, 1010, walk),
    id = walk < 1 ? 'guest_walk' : t < shop ? 'guest_ask' : t < charter ? 'guest_book' : 'guest_ask';
  const v = fly(t, [
    [L(1) - 0.3, 700, 640, 1.3],
    [eic + 0.5, 960, 600, 1.38],
    [shop, 980, 560, 1.42],
    [lon + 0.2, 900, 600, 1.35],
    [charter, 640, 600, 1.7],
    [half - 0.2, 680, 560, 1.75],
    [half2, 720, 540, 1.8],
    [LE(1) + 0.6, 730, 540, 1.85],
  ]);
  const spin = (t - L(1)) * 0.18 + pr(t, half, half + 1.4) * 1.2,
    [hx, hy] = headAt(id as any, gx, 1040, 600);
  const signDrop = popIn(t, shop - 0.05, 0.6);
  return (
    <g>
      <Paint />
      <Place id="office" v={v} d={1}>
        {/* the royal charter, on the desk */}
        {t > charter - 0.3 && <Scroll x={500} y={610} w={130 * popIn(t, charter - 0.3, 0.5)} open={pr(t, charter - 0.2, charter + 0.4)} seal={popIn(t, charter + 0.4)} a={-6} lines={4} />}
        {/* the globe on the desk */}
        <Globe t={t} x={700} y={520} r={66} lit={pr(t, half, half + 0.8)} spin={spin} />
        {t > half2 &&
          [
            [672, 490],
            [728, 500],
            [700, 548],
            [655, 540],
            [745, 552],
          ].map(([x, y], i) => {
            const p = popIn(t, half2 + 0.15 + i * 0.22);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${p})`}>
                <circle r={13} fill="#fff4dc" stroke={INK} strokeWidth={2} />
                <Face t={t} r={13} mood={t > asked ? 'shock' : 'worry'} lx={0.6} ly={-0.5} skin="#fff4dc" ink="#2a1a10" seed={i} />
              </g>
            );
          })}
        <Man t={t} id={id as any} x={gx} y={1040 - (id === 'guest_walk' ? Math.abs(sn(t, 0.55)) * 10 : 0)} h={600} mood={t > half2 ? 'sly' : t > shop ? 'happy' : 'calm'} lx={t > half ? -0.7 : 0.5} seed={1} />
        {/* what he is not */}
        {[
          [king, 'crown'],
          [country, 'flag'],
        ].map(([a, k], i) => {
          const at = a as number;
          if (t < at - 0.05 || t > shop) return null;
          const p = popIn(t, at - 0.05) * (1 - pr(t, shop - 0.25, shop));
          return (
            <g key={i} transform={`translate(${hx + (i ? 110 : -90)} ${hy - 190}) scale(${p * 0.8})`}>
              {k === 'crown' ? <Crown x={0} y={40} s={0.8} /> : <Flag t={t} x={-30} y={80} s={0.9} kind="nawab" pole={180} />}
              {t > at + 0.35 && (
                <g transform={`scale(${popIn(t, at + 0.35)})`}>
                  <circle r={78} fill="none" stroke="#d0262e" strokeWidth={14} />
                  <path d="M-55 55L55 -55" stroke="#d0262e" strokeWidth={14} strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}
        {/* the shop sign that swings down over him */}
        {signDrop > 0 && (
          <g transform={`translate(1010 ${mix(-100, 330, signDrop) - pr(t, lon, lon + 0.8, ei) * 700}) rotate(${sn(t, 1.4) * 3 * (1 - pr(t, shop, shop + 4))})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M-170 -260V-60M170 -260V-60" stroke="#6e3c1c" strokeWidth={5} />
            <rect x={-250} y={-70} width={500} height={150} rx={18} fill="url(#pWoodD)" />
            <rect x={-232} y={-54} width={464} height={118} rx={10} fill="#fff3d8" />
            <text y={-6} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#8a2a1a" stroke="none">
              EAST INDIA
            </text>
            <text y={46} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#8a2a1a" stroke="none">
              COMPANY
            </text>
          </g>
        )}
      </Place>
      <Sun t={t} x={200} y={-300} />
      <Year t={t} a={charter + 0.4} b={half2} x={330} y={190} n="1600" />
      <Name t={t} a={eic} b={wd(1, 'Not') + 0.6} x={S(v, gx, 0)[0]} y={980} s={46}>
        East India Company
      </Name>
      <Name t={t} a={lon} b={charter + 0.3} x={S(v, 760, 0)[0]} y={980} s={44}>
        London merchants
      </Name>
    </g>
  );
};

/* 2  The house was India, famous for its cloth. In 1613, the emperor Jahangir let the Company trade at Surat. The guest paid in silver, bowed, and asked for nothing more. For a while. */
const CLOTH = ['#e0608a', '#f39c1f', '#4a5bd0', '#2fa37a', '#e8463a', '#f7d04a'];
const S2: React.FC<T> = ({t}) => {
  const cloth = wd(2, 'cloth'),
    yr = wd(2, 'sixteen'),
    jah = wd(2, 'Jahangir'),
    let_ = wd(2, 'let'),
    paid = wd(2, 'paid'),
    silver = wd(2, 'silver'),
    bowed = wd(2, 'bowed'),
    asked = wd(2, 'asked'),
    whl = wd(2, 'For');
  const v = fly(t, [
    [L(2) - 0.3, 1620, 700, 1.5],
    [cloth + 0.4, 1400, 680, 1.4],
    [yr, 1120, 660, 1.3],
    [let_ + 0.4, 1050, 700, 1.36],
    [paid, 900, 760, 1.5],
    [bowed + 0.4, 880, 760, 1.55],
    [whl - 0.1, 760, 640, 1.65],
    [whl + 0.6, 710, 620, 1.8],
    [LE(2) + 0.6, 705, 615, 1.85],
  ]);
  const gid = t > jah - 0.4 && t < jah + 0.6 ? 'guest_walk' : t < paid - 0.2 ? 'guest_ask' : t < asked ? 'guest_bow' : 'guest_ask';
  const gx = t < paid - 0.2 ? mix(520, 720, pr(t, jah - 0.4, jah + 0.6, lin)) : 720;
  const [px, py] = hand('guest_bow', 720, 1046, 560, 'palm');
  const coinsIn = cl((t - silver) / 1.2);
  return (
    <g>
      <Paint />
      <Place id="surat" v={v} d={1}>
        <Shimmer t={t} y0={620} y1={880} x0={0} x1={900} n={50} c="#e8fbff" o={0.55} />
        {/* lengths of bright cloth drying on a line along the quay */}
        <path d="M1380 560Q1640 600 1900 550" stroke="#6e3c1c" strokeWidth={4} fill="none" />
        {CLOTH.map((c, i) => {
          const x = 1420 + i * 88,
            y = 566 + Math.sin(((x - 1380) / 520) * Math.PI) * 30,
            p = pr(t, L(2) - 0.2 + i * 0.22, L(2) + 0.5 + i * 0.22, back),
            len = 200 * p,
            wv = sn(t, 1.6, i * 0.2) * 10;
          return p <= 0 ? null : (
            <g key={i} stroke={INK} strokeLinejoin="round">
              <path d={`M${x - 34} ${y}H${x + 34}L${x + 34 + wv} ${y + len}Q${x + wv} ${y + len - 14} ${x - 34 + wv} ${y + len}Z`} fill={c} strokeWidth={4} />
              {/* a gold border near the hem, a row of little woven flowers, a fold in shade */}
              {len > 60 && <path d={`M${x - 33 + wv * 0.85} ${y + len - 34}H${x + 33 + wv * 0.85}`} stroke="#ffe08a" strokeWidth={9} />}
              {len > 60 && <path d={`M${x - 33 + wv * 0.8} ${y + len - 46}H${x + 33 + wv * 0.8}`} stroke="#fff6dc" strokeWidth={3} />}
              {[0, 1, 2].map((k) => (len > 50 + k * 50 ? <circle key={k} cx={x - 14 + (k % 2) * 28 + wv * (0.2 + k * 0.2)} cy={y + 24 + k * 44} r={6} fill="#fff6dc" strokeWidth={0} opacity={0.85} /> : null))}
              <path d={`M${x + 12} ${y + 4}L${x + 12 + wv * 0.9} ${y + len - 10}`} stroke="#000" strokeWidth={10} opacity={0.08} />
              <path d={`M${x - 22} ${y + 4}L${x - 22 + wv * 0.9} ${y + len - 10}`} stroke="#fff" strokeWidth={6} opacity={0.18} />
            </g>
          );
        })}
        {/* bales stacked on the quay */}
        {[0, 1, 2, 3, 4].map((i) => (
          <Bale key={i} x={1480 + (i % 3) * 110 + (i > 2 ? 55 : 0)} y={1010 - (i > 2 ? 64 : 0)} s={100} c={CLOTH[(i * 2) % 6]} c2="#fff3d0" />
        ))}
        <Chest x={970} y={1052} s={190} fill={cl(coinsIn)} open={pr(t, paid - 0.6, paid)} />
        {/* coins going from his hand into the chest */}
        {t > silver &&
          t < silver + 2 &&
          [0, 1, 2, 3, 4, 5, 6].map((i) => {
            const q = cl((t - silver - i * 0.14) / 0.55);
            if (q <= 0 || q >= 1) return null;
            const [x, y] = arc([px + 10, py], [970 + (rnd(i) - 0.5) * 80, 960], q, 90);
            return <SilverCoin key={i} x={x} y={y} r={15} f={0.3 + 0.6 * Math.abs(Math.cos(q * 9 + i))} />;
          })}
        <Man t={t} id="host_welcome" x={1180} y={1046} h={560} mood={t > let_ ? 'happy' : 'calm'} lx={-0.5} seed={3} o={pr(t, jah - 0.6, jah - 0.2)} />
        {t > let_ - 0.1 && t < paid - 0.2 && (
          <g opacity={1 - pr(t, paid - 0.5, paid - 0.2)} transform={`translate(${hand('host_welcome', 1180, 1046, 560, 'right')[0] - 50} ${hand('host_welcome', 1180, 1046, 560, 'right')[1] - 60})`}>
            <Scroll x={0} y={0} w={150} open={pr(t, let_ - 0.1, let_ + 0.3)} seal={popIn(t, let_ + 0.35, 0.3)} a={-8} lines={3} />
          </g>
        )}
        <Man t={t} id={gid as any} x={gx} y={1046 - (gid === 'guest_walk' ? Math.abs(sn(t, 0.55)) * 9 : 0)} h={560} mood={gid === 'guest_bow' ? 'shut' : t > whl ? 'sly' : 'happy'} lx={t > whl + 0.5 ? -0.9 : 0.5} ly={t > whl + 0.5 ? 0.1 : 0} seed={4} />
      </Place>
      <Sun t={t} x={400} y={-300} />
      <Year t={t} a={yr} b={paid} x={330} y={180} n="1613" />
      <Name t={t} a={jah} b={paid + 0.4} x={S(v, 1180, 0)[0]} y={1010} s={42}>
        Emperor Jahangir
      </Name>
      <Name t={t} a={wd(2, 'Surat')} b={silver} x={1500} y={170} s={44} c="#e6f6ff">
        Surat
      </Name>
    </g>
  );
};

/* 3  Then a warehouse in Madras. Another in Calcutta. Then, for the boxes, a wall. Guns on the wall. Soldiers for the guns. Cloth, it seems, needs a lot of protecting. */
const S3: React.FC<T> = ({t}) => {
  const wh = wd(3, 'warehouse'),
    cal = wd(3, 'Calcutta'),
    wall = wd(3, 'wall'),
    guns = wd(3, 'Guns'),
    sol = wd(3, 'Soldiers'),
    clo = wd(3, 'Cloth'),
    prot = wd(3, 'protecting');
  const v = knock(
    knock(
      fly(t, [
        [L(3) - 0.3, 420, 900, 1.75],
        [wh + 0.2, 430, 860, 1.75],
        [wd(3, 'Another'), 520, 840, 1.6],
        [cal + 0.3, 640, 820, 1.5],
        [wall + 0.5, 620, 780, 1.38],
        [sol + 0.6, 640, 760, 1.35],
        [clo - 0.1, 660, 760, 1.32],
        [clo + 1.0, 960, 600, 1.05],
        [prot, 720, 880, 1.52],
        [LE(3) + 0.6, 700, 885, 1.6],
      ]),
      t,
      wh + 0.25,
      14,
    ),
    t,
    cal + 0.25,
    14,
  );
  const shed = (a: number) => cl(pr(t, a, a + 0.25, ei)),
    build = 1 - pr(t, clo - 0.1, clo + 0.35), // the little fort gives way to the real one
    up = pr(t, wall - 0.1, wall + 0.6, back);
  return (
    <g>
      <Paint />
      <Place id="fort" v={v} d={1}>
        <g opacity={build}>
          {t > wh && (
            <g transform={`translate(0 ${(1 - shed(wh)) * -700})`}>
              <Shed x={330} y={1000} s={0.8} sq={pr(t, wh + 0.25, wh + 0.35) * (1 - pr(t, wh + 0.35, wh + 0.6)) * 0.12} />
            </g>
          )}
          {t > cal && (
            <g transform={`translate(0 ${(1 - shed(cal)) * -700})`}>
              <Shed x={760} y={1000} s={0.8} sq={pr(t, cal + 0.25, cal + 0.35) * (1 - pr(t, cal + 0.35, cal + 0.6)) * 0.12} />
            </g>
          )}
          <Dust t={t} a={wh + 0.25} x={330} y={1000} w={300} />
          <Dust t={t} a={cal + 0.25} x={760} y={1000} w={300} />
          <Rampart x={545} y={1040} w={760} h={150} up={up} />
          {t > guns &&
            [300, 545, 790].map((x, i) => {
              const out = pr(t, guns + i * 0.12, guns + 0.4 + i * 0.12, back);
              return <Cannon key={i} x={x + (out - 1) * 40} y={1040 - 150 * up - 32} s={0.6} recoil={0} />;
            })}
          {t > sol &&
            [0, 1, 2, 3, 4].map((i) => {
              const x = mix(-60, 200 + i * 110, pr(t, sol + i * 0.1, sol + 0.9 + i * 0.1, eo));
              return <Soldier key={i} t={t} x={x} y={1040 - 150 * up - 36} s={0.85} step={t < sol + 1 + i * 0.1 ? t * 2.2 : 0} seed={i} />;
            })}
        </g>
        {/* the little box, unchanged, in the middle of it all; at the end it has its own guard and parasol */}
        <Box x={560} y={1062} s={84} />
        {t > clo && (
          <g>
            {/* the box gets its own bodyguard, who marches up and stands to attention, and a parasol */}
            <Soldier t={t} x={mix(840, 670, pr(t, clo + 0.2, clo + 1.0, eo))} y={1068} s={1.35} seed={9} look={-0.6} step={t < clo + 1.0 ? t * 2.4 : 0} />
            <g transform={`translate(${560 + 10} ${mix(700, 900, popIn(t, prot - 0.3, 0.5)) + sn(t, 1.3) * 3}) scale(${popIn(t, prot - 0.3, 0.5)})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
              <path d="M95 150L0 0" stroke="#6e3c1c" strokeWidth={6} />
              <path d="M-110 12Q0 -86 110 12Q74 -5 37 12Q0 -5 -37 12Q-74 -5 -110 12Z" fill={ROSE} />
              <path d="M-37 12Q0 -86 37 12" fill="none" stroke="#fff0f4" strokeWidth={3} />
              <circle cy={-50} r={7} fill="url(#pGold)" strokeWidth={2.5} />
            </g>
          </g>
        )}
        {t > clo && <Man t={t} id="guest_book" x={860} y={1066} h={430} mood="happy" o={pr(t, clo + 0.5, clo + 0.9)} seed={5} />}
      </Place>
      <Sun t={t} x={300} y={-300} />
      <Name t={t} a={wd(3, 'Madras') - 0.1} b={clo} x={S(v, 330, 0)[0]} y={200} s={46}>
        Madras
      </Name>
      <Name t={t} a={cal - 0.1} b={clo} x={S(v, 760, 0)[0]} y={200} s={46}>
        Calcutta
      </Name>
      <Card t={t} a={prot + 0.3} x={S(v, 560, 0)[0] - 60} y={S(v, 0, 700)[1]} s={60} c="#8a2a1a">
        one small box
      </Card>
    </g>
  );
};

/* 4  In 1717, the Company won tax-free trade in Bengal, and its officials misused it ... Siraj ud Daulah, said stop. And stop building walls. They kept building. So he took Calcutta. */
const S4: React.FC<T> = ({t}) => {
  const yr = wd(4, 'seventeen'),
    free = wd(4, 'tax-free'),
    mis = wd(4, 'misused'),
    priv = wd(4, 'private'),
    forty = wd(4, 'Nearly'),
    sir = wd(4, 'Siraj'),
    stop = wd(4, 'stop'),
    stop2 = wd(4, 'stop', 2),
    kept = wd(4, 'kept'),
    took = wd(4, 'took');
  const cut = kept - 0.45;
  const v = knock(
    fly(t, [
      [L(4) - 0.3, 760, 660, 1.45],
      [free, 720, 640, 1.6],
      [mis + 0.3, 860, 640, 1.42],
      [forty, 880, 640, 1.3],
      [stop, 900, 640, 1.38],
      [stop2, 980, 620, 1.5],
      [cut, 980, 620, 1.52],
    ]),
    t,
    stop,
    18,
  );
  const v2 = fly(t, [
    [cut, 1440, 520, 1.5],
    [kept + 0.8, 1500, 400, 1.55],
    [took, 1560, 300, 1.6],
    [LE(4) + 0.6, 1560, 290, 1.62],
  ]);
  const GX = 700,
    SW = 190,
    SH = SW * 0.72,
    [h1x, h1y] = hand('guest_book', GX, 1050, 600, 'left'),
    [h2x] = hand('guest_book', GX, 1050, 600, 'right'),
    sx = (h1x + h2x) / 2,
    sy = h1y - SH / 2 + 22; // the scroll, resting on his palms
  const yrs = Math.round(mix(1717, 1756, pr(t, forty, forty + 1.4, lin)));
  return (
    <g>
      <Paint />
      {t < cut + 0.01 && (
        <Place id="durbar" v={v} d={1}>
          {/* passes copied, flying off to private boxes */}
          {t > mis &&
            [...Array(14)].map((_, i) => {
              const q = cl((t - mis - i * 0.09) / 1.3);
              if (q <= 0 || q >= 1) return null;
              const g = -Math.PI * (0.1 + 0.8 * rnd(i)),
                d = eo(q) * (380 + 300 * rnd(i * 3));
              const x = sx + Math.cos(g) * d * 1.5,
                y = sy + Math.sin(g) * d * 0.7 + q * q * 260;
              return (
                <g key={i} opacity={1 - pr(q, 0.75, 1)}>
                  <Pass x={x} y={y} s={0.9} a={q * 300 * (rnd(i * 5) - 0.5)} />
                </g>
              );
            })}
          {t > priv &&
            [0, 1, 2, 3, 4, 5].map((i) => {
              const x = ((i * 330 + (t - priv) * 260) % 2200) - 140,
                p = popIn(t, priv + i * 0.06);
              return (
                <g key={i} transform={`translate(${x} ${985 + (i % 2) * 22}) scale(${p})`}>
                  <Box x={0} y={0} s={90} />
                  <Pass x={0} y={-50} s={0.6} a={-8} />
                </g>
              );
            })}
          <Man t={t} id={t < forty ? 'guest_book' : 'guest_ask'} x={t < forty ? GX : 640} y={1050} h={600} mood={t > stop2 + 0.4 ? 'sly' : t > stop ? 'shock' : t > mis ? 'sly' : 'happy'} lx={t > sir ? 0.8 : 0} seed={6} />
          {t < forty + 0.3 && (
            <g opacity={1 - pr(t, forty, forty + 0.3)}>
              <Scroll x={sx} y={sy} w={SW} open={pr(t, yr, yr + 0.5)} seal={popIn(t, yr + 0.5)} lines={4} stamp={t > free ? 'TAX-FREE' : undefined} />
              {t > free && (
                <g transform={`translate(${sx - SW * 0.04} ${sy + SH * 0.32 - SW * 0.044}) rotate(-8) scale(${popIn(t, free, 0.3) * (1 + 0.6 * (1 - pr(t, free, free + 0.25)))})`}>
                  <rect x={-SW * 0.4} y={-SW * 0.1} width={SW * 0.8} height={SW * 0.19} rx={6} fill="none" stroke="#b8452e" strokeWidth={5} opacity={0.9} />
                </g>
              )}
            </g>
          )}
          {/* caught holding one more brick for the wall */}
          {t > stop2 - 0.1 &&
            (() => {
              const [bx, by] = hand('guest_ask', 640, 1050, 600, 'pinch'),
                p = popIn(t, stop2 - 0.1, 0.35);
              return (
                <g transform={`translate(${bx + 6} ${by - 22}) rotate(${-8 + sn(t, 0.9) * 3}) scale(${p})`}>
                  <rect x={-34} y={-20} width={68} height={40} rx={5} fill="url(#pWall)" stroke={INK} strokeWidth={4} />
                  <path d="M-34 0H34M0 -20V0" stroke="#cfc4ad" strokeWidth={3} />
                </g>
              );
            })()}
          <Man t={t} id="host_stop" x={1330} y={1050} h={600} mood={t > stop ? 'sour' : 'calm'} lx={-0.6} o={pr(t, sir - 0.6, sir - 0.2)} seed={7} />
        </Place>
      )}
      {t > cut - 0.01 && (
        <Place id="fort" v={v2} d={1}>
          {/* more wall goes up on the ramparts, brick by brick */}
          {[...Array(12)].map((_, i) => {
            const a = kept - 0.3 + i * 0.12,
              q = pr(t, a, a + 0.3, back);
            return q <= 0 ? null : <rect key={i} x={1440 + (i % 6) * 46} y={598 - Math.floor(i / 6) * 30 - (1 - q) * 300} width={42} height={28} rx={4} fill="url(#pWall)" stroke={INK} strokeWidth={3} />;
          })}
          <Flag t={t} x={1619} y={620} s={1.25} kind="nawab" pole={424} up={pr(t, took, took + 0.9, eio)} bare />
        </Place>
      )}
      <Sun t={t} x={200} y={-300} />
      <Year t={t} a={yr} b={forty} x={330} y={180} n="1717" />
      <Year t={t} a={forty} b={cut} x={330} y={180} n={String(yrs)} />
      <Year t={t} a={took} x={330} y={180} n="1756" />
      <Name t={t} a={wd(4, 'Bengal')} b={mis} x={1340} y={420} s={44}>
        Bengal
      </Name>
      <Name t={t} a={sir} b={cut} x={S(v, 1330, 0)[0]} y={1000} s={40}>
        Nawab Siraj ud-Daulah
      </Name>
      <Name t={t} a={took} x={760} y={420} s={50} c="#ffe9c8">
        Calcutta
      </Name>
    </g>
  );
};

/* 5  At Plassey, Robert Clive had about three thousand men against fifty thousand. But he had a secret deal with ... Mir Jafar, whose troops just watched. Mir Jafar became nawab. The guest had chosen the host. */
const NAW = [...Array(100)].map((_, i) => {
  const c = i % 20,
    r = Math.floor(i / 20);
  return {x: 850 + c * 50 + (r % 2) * 25 + (rnd(i) - 0.5) * 10, y: 884 + r * 36, jafar: c < 8, i};
});
const CO = [...Array(6)].map((_, i) => ({x: 300 + (i % 3) * 56 + Math.floor(i / 3) * 28, y: 920 + Math.floor(i / 3) * 40}));
const S5: React.FC<T> = ({t}) => {
  const three = wd(5, 'three'),
    fifty = wd(5, 'fifty'),
    secret = wd(5, 'secret'),
    mir = wd(5, 'Mir'),
    watched = wd(5, 'watched'),
    became = wd(5, 'Mir', 2),
    chosen = wd(5, 'chosen');
  const v = fly(t, [
    [L(5) - 0.3, 960, 720, 1.08],
    [three - 0.2, 900, 760, 1.12],
    [three + 0.5, 420, 840, 1.55],
    [fifty, 520, 820, 1.4],
    [fifty + 0.7, 900, 800, 1.1],
    [secret, 880, 820, 1.14],
    [mir + 0.3, 800, 820, 1.4],
    [watched + 0.4, 820, 820, 1.45],
    [became - 0.1, 700, 800, 1.45],
    [became + 0.6, 440, 780, 1.52],
    [chosen - 0.1, 430, 770, 1.55],
    [chosen + 0.8, 330, 700, 1.75],
    [LE(5) + 0.6, 320, 690, 1.8],
  ]);
  const grey = pr(t, watched - 0.2, watched + 0.4),
    GX = 200,
    GY = 1000,
    GH = 470,
    bowing = t > secret - 0.15 && t < became - 0.3,
    [qx, qy] = bowing ? hand('guest_bow', GX, GY, GH, 'palm') : hand('guest_ask', GX, GY, GH, 'pinch');
  const deal = pr(t, secret, secret + 1.2, lin),
    J: P = [1030, 880];
  const hx = 640,
    hy = 1066,
    hh = 470,
    host = pr(t, became - 0.3, became + 0.2),
    pull = pr(t, chosen, chosen + 0.5, back);
  return (
    <g>
      <Paint />
      <Place id="grove" v={v} d={1}>
        <Shimmer t={t} y0={600} y1={790} x0={200} x1={1800} n={50} c="#f4fdff" o={0.5} />
        {NAW.map((n) => {
          const sc = 0.85 + (n.y - 884) / 160 * 0.3,
            c = n.jafar && grey > 0 ? (grey > 0.5 ? '#b8b0a4' : '#e9a560') : '#f39c1f';
          return <Troop key={n.i} t={t} x={n.x} y={n.y} c={c} s={sc * popIn(t, L(5) - 0.4 + (n.i % 20) * 0.02, 0.3) * (1 + 0.25 * Math.max(0, 1 - Math.abs(t - fifty - 0.2 - (n.i % 20) * 0.03) / 0.2))} still={n.jafar ? grey : 0} seed={n.i} />;
        })}
        {CO.map((n, i) => (
          <Troop key={i} t={t} x={n.x} y={n.y} c="#d0262e" s={0.95 * popIn(t, L(5) - 0.4, 0.3) * (1 + 0.3 * Math.max(0, 1 - Math.abs(t - three - i * 0.06) / 0.2))} seed={i + 200} />
        ))}
        {/* the secret deal: a dotted line and a note that runs along it */}
        {t > secret && t < became + 0.2 && (
          <g opacity={1 - pr(t, became - 0.2, became + 0.2)}>
            <path d={`M${qx} ${qy}Q${(qx + J[0]) / 2} ${qy - 260} ${J[0]} ${J[1] - 50}`} stroke="#8a2a1a" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" fill="none" strokeDashoffset={-t * 40} />
            {deal < 1 && (() => {
              const u = eio(deal),
                x = (1 - u) * (1 - u) * qx + 2 * u * (1 - u) * ((qx + J[0]) / 2) + u * u * J[0],
                y = (1 - u) * (1 - u) * qy + 2 * u * (1 - u) * (qy - 260) + u * u * (J[1] - 50);
              return <Pass x={x} y={y} s={1.1} a={sn(t, 0.5) * 12} />;
            })()}
          </g>
        )}
        {/* the block that just watched: a soft grey cloud of stillness */}
        <Man t={t} id={bowing ? 'guest_bow' : 'guest_ask'} x={GX} y={GY} h={GH} mood={bowing ? 'sly' : t > secret ? 'sly' : 'calm'} lx={0.8} seed={8} />
        {/* the new nawab, on strings */}
        {host > 0 && (
          <g>
            {[
              [hand('host_welcome', hx, hy, hh, 'right'), 0],
              [headAt('host_welcome', hx, hy, hh), 1],
              [hand('host_welcome', hx, hy, hh, 'left'), 2],
            ].map(([p, i]) => {
              const [x, y] = p as P;
              return <path key={i as number} d={`M${qx + 6} ${qy - 6}Q${(qx + x) / 2} ${Math.min(qy, y) - 120 + pull * 60} ${x} ${y - (i === 1 ? 120 : 0)}`} stroke="#fff8e0" strokeWidth={3.5} fill="none" opacity={host * 0.95} />;
            })}
            <Man t={t} id="host_welcome" x={hx} y={hy - pull * 14} h={hh} o={host} mood="calm" lx={-0.7} ly={-0.6} seed={9} a={sn(t, 1.7) * 1.5} />
          </g>
        )}
      </Place>
      <Sun t={t} x={1500} y={-300} />
      <Year t={t} a={L(5) + 0.1} x={1600} y={180} n="1757" />
      <Name t={t} a={wd(5, 'Plassey')} b={three} x={960} y={170} s={48}>
        Plassey
      </Name>
      <Name t={t} a={wd(5, 'Clive')} b={fifty} x={S(v, GX, 0)[0] + 40} y={S(v, 0, GY)[1] + 40 > 1010 ? 1010 : S(v, 0, GY)[1] + 40} s={42}>
        Robert Clive
      </Name>
      <Card t={t} a={three} b={fifty} x={S(v, 356, 0)[0]} y={S(v, 0, 820)[1] - 40} s={70} c="#c8262e" r={-3}>
        3,000
      </Card>
      <Card t={t} a={fifty} b={secret} x={1320} y={430} s={80} c="#c86a0c" r={2}>
        50,000
      </Card>
      <Name t={t} a={fifty + 0.6} b={secret} x={1320} y={560} s={40}>
        one tent = 500 men
      </Name>
      <Name t={t} a={mir} b={became - 0.2} x={S(v, 1030, 0)[0]} y={S(v, 0, 820)[1] - 70} s={44}>
        Mir Jafar's troops
      </Name>
      <Name t={t} a={became} x={S(v, hx, 0)[0]} y={Math.min(1010, S(v, 0, hy)[1] + 40)} s={42}>
        Nawab Mir Jafar
      </Name>
    </g>
  );
};

/* 6  At Buxar, the Company beat ... together. Surely now it would take the throne? No. It left the emperor his throne, and took his account book. */
const S6: React.FC<T> = ({t}) => {
  const bux = wd(6, 'Buxar'),
    beat = wd(6, 'beat'),
    ben = wd(6, 'Bengal'),
    awa = wd(6, 'Awadh'),
    mug = wd(6, 'Mughal'),
    tog = wd(6, 'together'),
    sure = wd(6, 'Surely'),
    take = wd(6, 'take'),
    no = wd(6, 'No'),
    left = wd(6, 'left'),
    acc = wd(6, 'account');
  const v = knock(
    knock(
      fly(t, [
        [L(6) - 0.3, 900, 760, 1.32],
        [beat, 900, 790, 1.34],
        [mug + 0.3, 1000, 780, 1.25],
        [tog + 0.6, 1000, 790, 1.3],
        [sure, 940, 720, 1.4],
        [take, 960, 660, 1.72],
        [no, 960, 650, 1.78],
        [no + 0.5, 960, 650, 1.78],
        [left + 0.3, 930, 690, 1.55],
        [acc, 900, 720, 1.5],
        [LE(6) + 0.6, 890, 730, 1.55],
      ], t > no - 0.1 && t < no + 0.5 ? 0 : 1),
      t,
      beat,
      12,
    ),
    t,
    tog + 0.3,
    20,
  );
  const fall = pr(t, tog, tog + 0.5, ei);
  const banners: [number, string, number, 'nawab' | 'rebel', string][] = [
    [780, 'Bengal', ben, 'nawab', 'driven-out nawab of Bengal'],
    [1110, 'Awadh', awa, 'rebel', 'nawab of Awadh'],
    [1440, 'Mughal', mug, 'nawab', 'Mughal emperor'],
  ];
  const gx = t < sure ? 520 : t < take - 0.2 ? mix(520, 820, pr(t, sure, take - 0.2, lin)) : mix(820, 690, pr(t, no + 0.3, no + 0.8)),
    gid = t < take - 0.2 ? 'guest_walk' : t < acc - 0.3 ? 'guest_ask' : 'guest_book',
    turned = t > no + 0.3 && t < acc - 0.3;
  const BX = 690,
    BY = 930,
    BH = 430,
    [l1x, l1y] = hand('guest_book', BX, BY, BH, 'left'),
    [l2x] = hand('guest_book', BX, BY, BH, 'right');
  return (
    <g>
      <Paint />
      <Place id="durbar" v={v} d={1}>
        {/* the emperor keeps his throne */}
        <Man t={t} id="host_sit" x={960} y={818} h={430} o={pr(t, left - 0.3, left + 0.2)} mood="calm" lx={t > acc ? -0.7 : 0} ly={0.2} seed={10} />
        {t > sure - 0.5 && <Man t={t} id={gid as any} x={gid === 'guest_book' ? BX : gx} y={gid === 'guest_book' ? BY : 930 - (gid === 'guest_walk' ? Math.abs(sn(t, 0.5)) * 8 : 0)} h={BH} flip={turned} mood={t > no && t < no + 0.4 ? 'shock' : gid === 'guest_book' ? 'happy' : 'sly'} lx={0.6} ly={t < no ? -0.6 : 0} seed={11} o={pr(t, sure - 0.5, sure)} />}
        {gid === 'guest_book' && <Ledger t={t} x={(l1x + l2x) / 2} y={l1y + 12} s={0.34 * popIn(t, acc - 0.3, 0.4)} open={1} glow={pr(t, acc, acc + 0.4)} left="" right="" />}
        {/* the three armies, as banners, and the Company flag */}
        {t < sure + 0.5 && (
          <g>
            <g transform={`translate(330 1000) scale(${popIn(t, beat - 0.15)})`}>
              <Flag t={t} x={0} y={0} s={1} kind="company" pole={330} />
            </g>
            <Dust t={t} a={beat} x={330} y={1000} w={180} />
            {/* the Company's sepoys march in behind their flag, and a cannon answers every name */}
            {[0, 1, 2, 3, 4].map((i) => {
              const q = pr(t, beat - 0.4 + i * 0.12, beat + 1.0 + i * 0.12, eo);
              return q <= 0 ? null : <Soldier key={i} t={t} x={mix(-220 - i * 90, 200 + i * 56, q)} y={1030 + (i % 2) * 18} s={1.15} step={q < 1 ? t * 2.4 : 0} seed={i} look={0.4} />;
            })}
            {(() => {
              const fires = [ben, awa, mug, tog],
                kick = fires.reduce((m, f) => Math.max(m, t > f ? Math.max(0, 1 - (t - f) / 0.35) : 0), 0),
                M: P = [480 + 84 * 1.3, 1000 - 48 * 1.3];
              return (
                <g>
                  <g transform={`translate(${-500 * (1 - pr(t, beat - 0.2, beat + 0.5, eo))} 0)`}>
                    <Cannon x={480} y={1000} s={1.3} recoil={kick} />
                  </g>
                  {fires.map((f, i) => (
                    <Dust key={i} t={t} a={f} x={M[0] + 40} y={M[1] + 20} w={i === 3 ? 260 : 150} c="#fff6e4" />
                  ))}
                  {fires.slice(0, 3).map((f, i) => (
                    <Dust key={'d' + i} t={t} a={f + 0.45} x={banners[i][0] + 70} y={990} w={160} />
                  ))}
                  {fires.map((f, i) => {
                    const q = pr(t, f, f + 0.45, lin);
                    if (q <= 0 || q >= 1) return null;
                    const target: P = i < 3 ? [banners[i][0] + 70, 985] : [960, 985];
                    const [x, y] = arc(M, target, q, 120);
                    return <circle key={'b' + i} cx={x} cy={y} r={14} fill="url(#pIron)" stroke={INK} strokeWidth={3} />;
                  })}
                </g>
              );
            })()}
            {banners.map(([x, , a, k], i) => (
              <g key={i} transform={`translate(${x} 990) rotate(${fall * (70 + i * 6)}) scale(${popIn(t, L(6) - 0.2 + i * 0.15) * (1 + 0.15 * Math.max(0, 1 - Math.abs(t - a - 0.15) / 0.25))})`}>
                <Flag t={t} x={0} y={0} s={1} kind={k} pole={300} seed={i} />
              </g>
            ))}
            {[0, 1, 2].map((i) => (
              <Dust key={i} t={t} a={tog + 0.5} x={banners[i][0] + 200} y={990} w={220} />
            ))}
          </g>
        )}
      </Place>
      <Sun t={t} x={960} y={-300} />
      <Year t={t} a={bux} b={sure} x={330} y={180} n="1764" />
      <Name t={t} a={bux} b={sure} x={960} y={170} s={48}>
        Buxar
      </Name>
      {banners.map(([x, , a, , label], i) => (
        <Name key={i} t={t} a={a} b={sure} x={S(v, x, 0)[0] + (i - 1) * 60} y={i === 1 ? 950 : 1010} s={40}>
          {label}
        </Name>
      ))}
      <Name t={t} a={left} x={S(v, 960, 0)[0]} y={Math.max(120, S(v, 0, headAt('host_sit', 960, 818, 430)[1])[1] - 150)} s={42}>
        Emperor Shah Alam II
      </Name>
    </g>
  );
};

/* 7  In 1765, Shah Alam gave it the diwani of Bengal, Bihar and Odisha. The right to collect land revenue. He got twenty-six lakh rupees a year. Out of that revenue, naturally. */
const S7: React.FC<T> = ({t}) => {
  const di = wd(7, 'diwani'),
    ben = wd(7, 'Bengal'),
    bih = wd(7, 'Bihar'),
    odi = wd(7, 'Odisha'),
    col = wd(7, 'collect'),
    he = wd(7, 'He'),
    lakh = wd(7, 'twenty-six'),
    yr = wd(7, 'year'),
    nat = wd(7, 'naturally');
  const cut = he - 0.25;
  const v = fly(t, [
    [L(7) - 0.3, 960, 330, 1.5],
    [cut, 1000, 360, 1.55],
  ]);
  const v2 = fly(t, [
    [cut, 900, 690, 1.75],
    [lakh + 0.4, 960, 690, 1.55],
    [nat, 980, 700, 1.5],
    [LE(7) + 0.6, 985, 700, 1.54],
  ]);
  const open = pr(t, ben - 0.4, ben + 0.1),
    zoom = mix(1.7, 1.25, open) + 0.06 * pr(t, L(7), cut, lin);
  // the book in the guest's hands, in the hall
  const BX = 760,
    BY = 930,
    BH = 430,
    [l1x, l1y] = hand('guest_book', BX, BY, BH, 'left'),
    [l2x] = hand('guest_book', BX, BY, BH, 'right'),
    bk: P = [(l1x + l2x) / 2, l1y + 12];
  const bag = pr(t, lakh, yr + 0.2, eio),
    EH = hand('host_sit', 1090, 818, 430, 'right'),
    [gx, gy] = arc([bk[0] + 40, bk[1]], [EH[0] + 10, EH[1] + 6], bag, 120);
  return (
    <g>
      <Paint />
      {t < cut + 0.01 ? (
        <g>
          <Place id="durbar" v={v} d={1} />
          <Haze o={0.32} />
          <Sun t={t} x={960} y={-300} />
          {/* fields below the book, where the revenue comes from */}
          <g transform={`translate(0 ${(1 - pr(t, col - 0.4, col + 0.2, eo)) * 300})`}>
            <defs>
              <linearGradient id="field7" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#c8e870" />
                <stop offset="1" stopColor="#5fa83a" />
              </linearGradient>
            </defs>
            <path d="M-40 1100V930Q960 890 1960 930V1100Z" fill="url(#field7)" stroke={INK} strokeWidth={5} />
            <path d="M-40 934Q960 894 1960 934" stroke="#f4ffc0" strokeWidth={6} fill="none" opacity={0.6} />
            {[0, 1, 2].map((r) => (
              <path key={r} d={`M-40 ${950 + r * 42}Q960 ${912 + r * 44} 1960 ${950 + r * 42}`} stroke="#c9a46a" strokeWidth={6} fill="none" opacity={0.7} />
            ))}
            {[...Array(60)].map((_, i) => {
              const r = i % 3,
                x = ((i * 97) % 1960) + r * 30,
                y = 975 + r * 42,
                w = sn(t, 2.2, x / 900) * 5,
                k = 0.8 + r * 0.25;
              return (
                <g key={i} transform={`translate(${x} ${y}) scale(${k})`} stroke="#3f8a2a" strokeWidth={5} strokeLinecap="round" fill="none">
                  <path d={`M0 0Q-6 -20 ${-14 + w} -34M0 0Q0 -24 ${w} -40M0 0Q6 -20 ${14 + w} -34`} />
                  <path d={`M${w} -40l0 -4`} stroke="#e8c84a" strokeWidth={7} />
                </g>
              );
            })}
          </g>
          {t > col + 0.2 &&
            [...Array(12)].map((_, i) => {
              const q = ((t - col - 0.2) * 0.8 + rnd(i)) % 1,
                k = Math.floor((t - col - 0.2) * 0.8 + rnd(i));
              const x0 = 200 + rnd(i * 7 + k) * 1520,
                [x, y] = arc([x0, 960], [960 + (rnd(i * 3 + k) - 0.5) * 300, 560], q, 80);
              return <GoldCoin key={i} x={x} y={y} r={22 * (1 - q * 0.4)} f={0.3 + 0.6 * Math.abs(Math.cos(q * 8 + i))} />;
            })}
          <Ledger
            t={t}
            x={960}
            y={520 + sn(t, 3) * 6}
            a={(1 - pr(t, L(7) - 0.3, L(7) + 0.6, eo)) * -12}
            s={zoom * mix(0.55, 1, pr(t, L(7) - 0.3, L(7) + 0.6, eo))}
            open={open}
            title={t > di ? 'DIWANI' : 'ACCOUNTS'}
            glow={pr(t, di, di + 0.3) * 0.9}
            left={t > ben ? 'Bengal' : ''}
            right={t > bih ? 'Bihar' : ''}
          />
          {open < 0.5 && t > wd(7, 'gave') - 0.1 && (
            <g transform={`translate(${960 + 70 * zoom * (1 - open * 2)} ${520 + 95 * zoom}) scale(${zoom * (1 - open * 2) * popIn(t, wd(7, 'gave') - 0.1, 0.3) * (1 + 0.5 * (1 - pr(t, wd(7, 'gave') - 0.1, wd(7, 'gave') + 0.15)))} ${zoom * popIn(t, wd(7, 'gave') - 0.1, 0.3)})`}>
              <path d="M-40 0Q-44 -34 -12 -42Q22 -48 38 -20Q50 10 22 36Q-8 48 -30 26Q-38 18 -40 0Z" fill="#c0262e" stroke={INK} strokeWidth={4} />
              <circle r={24} fill="none" stroke="#7d1018" strokeWidth={3} />
              <path d="M-12 -6L0 -16L12 -6L8 10H-8Z" fill="#7d1018" />
            </g>
          )}
          {t > odi && (
            <text x={960 + 130 * zoom} y={520 + sn(t, 3) * 6 + 40 * zoom} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42 * zoom} fill="#5a2a10" opacity={pr(t, odi, odi + 0.3)}>
              Odisha
            </text>
          )}
          {t > ben - 0.1 && t < odi + 1 && <Quill x={960 + (t > odi ? 230 : t > bih ? 230 : -100) * zoom + sn(t, 0.3) * 10} y={520 + (t > odi ? 40 : -100) * zoom} s={0.9} />}
          <Card t={t} a={di + 0.1} b={cut} x={960} y={100} s={58} c="#8a2a1a" r={-2}>
            diwani
          </Card>
          <Card t={t} a={col} b={cut} x={960} y={205} s={44} c="#2f7a2a" r={1.5}>
            = the right to collect land revenue
          </Card>
        </g>
      ) : (
        <g>
          <Place id="durbar" v={v2} d={1}>
            <Man t={t} id="host_sit" x={1090} y={818} h={430} mood={t > yr ? 'calm' : 'calm'} lx={-0.7} ly={0.3} seed={10} />
            <Man t={t} id="guest_book" x={BX} y={BY} h={BH} mood={t > nat - 0.3 ? 'sly' : 'happy'} lx={0.5} seed={11} />
            <Ledger t={t} x={bk[0]} y={bk[1]} s={0.34} open={1} left="" right="" glow={0.3} />
            {t > lakh && <Bag x={gx} y={gy} s={0.62 + 0.23 * bag} a={(1 - bag) * -20} label="26 lakh" />}
          </Place>
          <Sun t={t} x={960} y={-300} />
          <Name t={t} a={cut} x={S(v2, 1090, 0)[0]} y={Math.max(160, S(v2, 0, 470)[1])} s={42}>
            Shah Alam II
          </Name>
          <Card t={t} a={lakh + 0.2} x={1600} y={180} s={52} c="#8a5a0c" r={3}>
            26 lakh a year
          </Card>
        </g>
      )}
      <Year t={t} a={L(7) + 0.05} x={330} y={180} n="1765" />
    </g>
  );
};

/* 8  Why is that better than a throne? Before, he paid in silver from home. Now he paid with Bengal's taxes. Bengal was buying its own cloth, then waving it goodbye. */
const S8: React.FC<T> = ({t}) => {
  const before = wd(8, 'Before'),
    now = wd(8, 'Now'),
    buy = wd(8, 'Bengal'),
    wav = wd(8, 'waving'),
    bye = wd(8, 'goodbye');
  const split = pr(t, before - 0.3, before + 0.3) * (1 - pr(t, buy - 0.4, buy + 0.2)),
    dx = mix(1920, 960, split);
  const v0 = fly(t, [
    [L(8) - 0.3, 760, 700, 1.5],
    [before, 800, 720, 1.4],
    [buy, 1000, 720, 1.2],
    [wav, 900, 720, 1.12],
    [LE(8) + 0.6, 880, 710, 1.1],
  ]);
  const vL = fly(t, [
    [before - 0.3, 800, 720, 1.45],
    [now, 840, 740, 1.4],
  ]);
  const ledger: P = [1080, 1000],
    bales: P = [1300, 1000];
  const silverOn = t > before + 0.4,
    goldOn = t > now + 0.3;
  const shipX = mix(700, -500, pr(t, wav - 0.6, LE(8) + 1.2, (x) => x * x));
  const loaded = pr(t, buy + 0.6, buy + 1.6);
  return (
    <g>
      <Paint />
      {/* the whole quay: Now, and then the end of the line */}
      <Place id="surat" v={v0} d={1}>
        <Shimmer t={t} y0={620} y1={880} x0={0} x1={900} n={50} c="#e8fbff" o={0.55} />
        {t > buy - 0.4 && <Ship t={t} x={shipX} y={820} s={0.8} flip />}
        {t > buy - 0.4 &&
          [0, 1, 2].map((i) => {
            const q = pr(t, buy + 0.5 + i * 0.3, buy + 1.1 + i * 0.3),
              [x, y] = q < 1 ? arc([bales[0] - 60 + i * 70, bales[1]], [700 + (i - 1) * 60, 780], q, 160) : [shipX + (i - 1) * 60 * 0.8 - 0, 780];
            return <Bale key={i} x={x} y={y} s={80} c={CLOTH[i * 2]} c2="#fff3d0" />;
          })}
        {[0, 1, 2, 3].map((i) => (
          <Bale key={i} x={bales[0] + 60 + (i % 2) * 110} y={bales[1] - Math.floor(i / 2) * 64} s={100} c={CLOTH[(i * 2 + 1) % 6]} c2="#fff3d0" />
        ))}
        <Ledger t={t} x={ledger[0]} y={ledger[1] - 70} s={0.42} open={1} left="" right="" glow={goldOn ? 0.4 : 0} />
        {goldOn &&
          [...Array(6)].map((_, i) => {
            const q = ((t - now - 0.3) * 1.1 + i / 6) % 1;
            const [x, y] = arc([ledger[0], ledger[1] - 120], [bales[0] + 80, bales[1] - 120], q, 140);
            return <GoldCoin key={i} x={x} y={y} r={18} f={0.3 + 0.6 * Math.abs(Math.cos(q * 8 + i))} />;
          })}
        {t < before + 0.35 && <Man t={t} id="guest_ask" x={820} y={1046} h={560} mood="sly" lx={0.5} ly={-0.2} seed={12} o={1 - pr(t, before - 0.3, before + 0.05)} />}
        <Man t={t} id="host_stop" x={1600} y={1050} h={560} mood={t > wav ? 'calm' : 'calm'} lx={-0.8} ly={-0.2} seed={13} o={pr(t, buy - 0.4, buy)} a={t > wav ? sn(t - wav, 0.9) * 2.5 : 0} />
      </Place>
      {/* Before: the left half shows the old way */}
      {split > 0 && (
        <g>
          <clipPath id="left8">
            <rect x={0} y={0} width={dx} height={1080} />
          </clipPath>
          <g clipPath="url(#left8)">
            <rect x={-10} y={-10} width={1940} height={1100} fill="#fff" />
            <g>
              <Place id="surat" v={vL} d={1}>
                <Shimmer t={t} y0={620} y1={880} x0={0} x1={900} n={50} c="#e8fbff" o={0.55} />
                {/* a ship from Britain sails in with silver */}
                <Ship t={t} x={mix(-200, 330, pr(t, before - 0.4, before + 0.5, eo))} y={830} s={0.6} seed={3} />
                <Chest x={420} y={985} s={120} fill={1} open={1} />
                {silverOn &&
                  [...Array(6)].map((_, i) => {
                    const q = ((t - before - 0.4) * 1.1 + i / 6) % 1;
                    const [x, y] = arc([420, 880], [650, 900], q, 150);
                    return <SilverCoin key={i} x={x} y={y} r={18} f={0.3 + 0.6 * Math.abs(Math.cos(q * 8 + i))} />;
                  })}
                {[0, 1, 2].map((i) => (
                  <Bale key={i} x={620 + (i % 2) * 110} y={1010 - Math.floor(i / 2) * 64} s={100} c={CLOTH[i * 2]} c2="#fff3d0" />
                ))}
              </Place>
            </g>
          </g>
        </g>
      )}
      {split > 0 && (
        <g>
          <rect x={dx - 9} y={-10} width={18} height={1100} fill="url(#pGold)" stroke={INK} strokeWidth={4} />
          <Card t={t} a={before} b={buy - 0.2} x={dx - 480} y={150} s={66} c="#5a6a7a" r={-2}>
            BEFORE
          </Card>
          <Name t={t} a={before + 0.6} b={buy - 0.2} x={dx - 480} y={1000} s={42}>
            silver from Britain
          </Name>
          <Card t={t} a={now} b={buy - 0.2} x={dx + 480} y={150} s={66} c="#b8860b" r={2}>
            NOW
          </Card>
          <Name t={t} a={now + 0.5} b={buy - 0.2} x={dx + 480} y={1000} s={42}>
            Bengal's taxes
          </Name>
        </g>
      )}
      <Sun t={t} x={400} y={-300} />
      <Name t={t} a={buy} x={S(v0, 1600, 0)[0] - 40} y={Math.min(1010, S(v0, 0, 1050)[1] + 30)} s={44}>
        Bengal
      </Name>
    </g>
  );
};

/* 9  So the taxes paid for an army of sepoys, Indian soldiers under British officers. The army won more land. More land, more tax. More tax, more army. The shop had built a machine that fed itself. */
const S9: React.FC<T> = ({t}) => {
  const tax = wd(9, 'taxes'),
    army = wd(9, 'army'),
    ind = wd(9, 'Indian'),
    brit = wd(9, 'British'),
    won = wd(9, 'won'),
    l1 = wd(9, 'land'),
    l2 = wd(9, 'land', 2),
    t1 = wd(9, 'tax'),
    t2 = wd(9, 'tax', 2),
    a2 = wd(9, 'army', 3),
    shop = wd(9, 'shop'),
    fed = wd(9, 'fed');
  const cut = wd(9, 'The', 2) - 0.3;
  const v = fly(t, [
    [L(9) - 0.3, 1180, 780, 1.6],
    [army, 1060, 800, 1.5],
    [ind, 880, 820, 1.45],
    [brit, 760, 820, 1.5],
    [cut, 760, 820, 1.5],
    [cut + 0.01, 1300, 420, 1.3],
    [LE(9) + 0.6, 1340, 430, 1.36],
  ]);
  // marchers out of the gate
  const GATE: P = [1075, 870];
  const marchers = [...Array(8)].map((_, i) => {
    const a = army - 0.2 + i * 0.32,
      q = pr(t, a, a + 2.6, lin);
    return {x: mix(GATE[0], GATE[0] - 760 + i * 0, q) + 90 * i * q * 0, q, i, a};
  });
  // the loop
  const lap = (x: number) => x; // speed grows each lap
  const ph = t < cut ? 0 : (t - cut) * 0.25 + Math.max(0, t - won) * 0.15 + Math.max(0, t - t2) * 0.35 + Math.max(0, t - shop) * 0.6;
  const R = 230 + 22 * pr(t, l2, l2 + 0.5) + 22 * pr(t, a2, a2 + 0.5) + 22 * pr(t, fed, fed + 0.5),
    C: P = [800, 560];
  const ST: [number, string, number[]][] = [
    [-90, 'land', [l1, l2]],
    [30, 'tax', [t1, t2]],
    [150, 'army', [army, a2]],
  ];
  const pulse = (ts: number[]) => ts.reduce((m, a) => Math.max(m, t > a ? Math.max(0, 1 - (t - a) / 0.6) : 0), 0);
  const loopOn = pr(t, cut, cut + 0.5);
  return (
    <g>
      <Paint />
      <Place id="fort" v={v} d={1}>
        {t < cut && (
          <g>
            <Chest x={1250} y={960} s={150} fill={pr(t, tax, tax + 1.2)} open={1} silver={false} />
            {t > tax &&
              [...Array(8)].map((_, i) => {
                const q = cl((t - tax - i * 0.15) / 0.6);
                if (q <= 0 || q >= 1) return null;
                return <GoldCoin key={i} x={1250 + (rnd(i) - 0.5) * 90} y={mix(500, 880, q * q)} r={16} f={0.3 + 0.6 * Math.abs(Math.cos(q * 8 + i))} />;
              })}
            {marchers.map((m) =>
              m.q <= 0 ? null : (
                <Soldier key={m.i} t={t} x={GATE[0] - m.q * 700 + 0} y={930 + (m.i % 2) * 24} s={1.05} kind={m.i === 7 ? 'officer' : 'sepoy'} step={m.q < 1 ? t * 2.2 + m.i * 0.25 : 0} seed={m.i} look={-0.3} />
              ),
            )}
          </g>
        )}
        {t > cut && <Man t={t} id={t > shop ? 'guest_book' : 'guest_ask'} x={1640} y={1066} h={560} mood={t > fed ? 'happy' : 'sly'} lx={-0.7} ly={-0.3} seed={14} />}
      </Place>
      {t > cut && <Haze o={0.35 * loopOn} />}
      {t > cut && (
        <g opacity={loopOn} transform={`translate(${C[0]} ${C[1]})`}>
          {/* the ring, with teeth once it runs by itself */}
          <circle r={R} fill="none" stroke={INK} strokeWidth={30} opacity={0.9} />
          <circle r={R} fill="none" stroke="#ffd23a" strokeWidth={20} />
          {t > shop &&
            [...Array(24)].map((_, i) => (
              <rect key={i} x={-14} y={-R - 34} width={28} height={22} rx={5} fill="#ffd23a" stroke={INK} strokeWidth={4} opacity={pr(t, shop, shop + 0.6)} transform={`rotate(${(i / 24) * 360 + ph * 120})`} />
            ))}
          {/* tokens travelling round: coins, soldiers and land */}
          {[...Array(9)].map((_, i) => {
            const g = (ph + i / 9) * Math.PI * 2 - Math.PI / 2,
              x = Math.cos(g) * R,
              y = Math.sin(g) * R;
            return i % 3 === 0 ? <GoldCoin key={i} x={x} y={y} r={20} /> : i % 3 === 1 ? <Soldier key={i} t={t} x={x} y={y + 40} s={0.6} step={t * 3} seed={i} /> : <path key={i} d={`M${x - 20} ${y - 12}l14 -12l22 6l6 18l-16 14l-24 -4Z`} fill="#d0262e" stroke={INK} strokeWidth={3} />;
          })}
          {ST.map(([g, name, ts], i) => {
            const a = (g * Math.PI) / 180,
              x = Math.cos(a) * R,
              y = Math.sin(a) * R,
              p = pulse(ts),
              k = 1 + p * 0.35;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
                <circle r={92} fill="#fffaf0" stroke={INK} strokeWidth={6} />
                <circle r={92} fill="#ffd23a" opacity={p * 0.6} />
                {name === 'land' ? (
                  <g transform={`scale(${0.22 + 0.05 * pr(t, l2, l2 + 0.5) + 0.05 * pr(t, a2, a2 + 0.5)}) translate(-400 -420)`}>
                    <path d={INDIA_PATH} fill="#f3d79a" stroke={INK} strokeWidth={10} />
                  </g>
                ) : name === 'tax' ? (
                  <g>
                    {[0, 1, 2, 3, 4].map((j) => (
                      <GoldCoin key={j} x={(j % 3) * 22 - 22} y={20 - Math.floor(j / 3) * 18 - j * 4} r={24} />
                    ))}
                  </g>
                ) : (
                  <g>
                    <Soldier t={t} x={-30} y={56} s={0.62} seed={1} />
                    <Soldier t={t} x={30} y={56} s={0.62} seed={2} />
                  </g>
                )}
                <text y={140} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={50} fill={NAVY} stroke="#fffaf0" strokeWidth={10} paintOrder="stroke">
                  {name}
                </text>
              </g>
            );
          })}
          {/* arrows between the stations */}
          {[-30, 90, 210].map((g, i) => {
            const a = ((g + ph * 360 * 0.0) * Math.PI) / 180;
            return <path key={i} d="M-22 -26L16 0L-22 26" stroke={NAVY} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${Math.cos(a) * R} ${Math.sin(a) * R}) rotate(${g + 90})`} />;
          })}
          {lap(0) > 1 && null}
        </g>
      )}
      <Sun t={t} x={300} y={-300} />
      <Name t={t} a={ind} b={cut} x={S(v, GATE[0] - 420, 0)[0]} y={300} s={44}>
        sepoys: Indian soldiers
      </Name>
      <Name t={t} a={brit} b={cut} x={Math.max(300, S(v, GATE[0] - 700 * pr(t, army - 0.2 + 7 * 0.32, army + 2.4 + 7 * 0.32, lin), 0)[0])} y={420} s={40}>
        British officer
      </Name>
    </g>
  );
};

/* 10  By 1770, the crops in Bengal had failed two years running. The Company still demanded its tax, and even raised it. Hunger became a catastrophic famine. Nearly one person in three died, around ten million. */
const S10: React.FC<T> = ({t}) => {
  const yr = wd(10, 'seventy'),
    fail = wd(10, 'failed'),
    dem = wd(10, 'demanded'),
    rai = wd(10, 'raised'),
    fam = wd(10, 'famine'),
    near = wd(10, 'Nearly'),
    three = wd(10, 'three');
  const v = fly(t, [
    [L(10) - 0.3, 980, 600, 1.06],
    [LE(10) + 0.6, 1020, 620, 1.17],
  ], 0.35);
  const droop = 0.3 + 0.7 * pr(t, fail - 0.3, fail + 1.2),
    open = pr(t, dem - 0.4, dem + 0.2) * (1 - pr(t, fam - 0.2, fam + 0.8)),
    up = pr(t, rai, rai + 0.8),
    dim = pr(t, fam - 0.6, fam + 1.0);
  return (
    <g>
      <Paint />
      <Place id="village" v={v} d={1}>
        {/* dry stalks in the cracked field */}
        {[...Array(16)].map((_, i) => {
          const x = 980 + i * 42 + (rnd(i) - 0.5) * 20,
            y = 880 + (i % 3) * 22,
            b = droop * (30 + rnd(i * 3) * 20) + sn(t, 4.2, rnd(i)) * 3;
          return (
            <g key={i}>
              <path d={`M${x} ${y}q${b * 0.15} -40 ${b * 0.6} ${-70 + b * 0.5}M${x} ${y - 30}l${-12 - b * 0.2} ${-8 + b * 0.3}`} stroke="#6e5428" strokeWidth={9} fill="none" strokeLinecap="round" />
              <path d={`M${x} ${y}q${b * 0.15} -40 ${b * 0.6} ${-70 + b * 0.5}M${x} ${y - 30}l${-12 - b * 0.2} ${-8 + b * 0.3}`} stroke="#c9ab6a" strokeWidth={4.5} fill="none" strokeLinecap="round" />
            </g>
          );
        })}
        {/* the account book, at the edge of the frame */}
        <g opacity={pr(t, dem - 0.6, dem) * (1 - pr(t, fam + 0.5, fam + 1.1))}>
          <Ledger t={t} x={1610} y={900} s={0.5} open={open} right="" left="" />
          {open > 0.5 && (
            <g>
              <path d={`M1640 950L1680 ${935 - up * 10}L1720 ${925 - up * 40}L1745 ${920 - up * 70}`} stroke="#b8262e" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <Quill x={1700 + sn(t, 0.35) * 14} y={940 - up * 40} s={0.6} />
            </g>
          )}
        </g>
        {/* one lamp in three goes out */}
        {[...Array(9)].map((_, i) => {
          const on = (i + 1) % 3 === 0 ? 1 - pr(t, three + i * 0.05, three + 0.3 + i * 0.05) : 1;
          return (
            <g key={i}>
              <Diya t={t} x={480 + i * 140} y={985} s={0.78 * popIn(t, near - 0.3 + i * 0.07, 0.4)} on={on} seed={i} />
              {(i + 1) % 3 === 0 && <Smoke x={480 + i * 140 + 62} y={945} age={t - three - 0.3 - i * 0.05} />}
            </g>
          );
        })}
      </Place>
      <Haze o={0.1 + 0.08 * dim} c="#f4f1ea" />
      <Motes t={t} n={16} c="#f6efe0" o={0.35} r={3} vx={4} vy={-3} />
      <Year t={t} a={yr} x={330} y={180} n="1770" />
      <Name t={t} a={wd(10, 'Bengal')} b={dem} x={960} y={170} s={44} c="#f4f1ea">
        Bengal
      </Name>
    </g>
  );
};

/* 11  Next, the guest offered rulers a deal. Keep your palace. Send your army home. Our soldiers will guard you. You pay them. That was a subsidiary alliance. Your guards, your money, his orders. */
const POSTS: P[] = [
  [640, 940],
  [740, 960],
  [840, 940],
  [1080, 940],
  [1180, 960],
  [1280, 940],
];
const S11: React.FC<T> = ({t}) => {
  const deal = wd(11, 'deal'),
    keep = wd(11, 'Keep'),
    send = wd(11, 'Send'),
    our = wd(11, 'Our'),
    pay = wd(11, 'pay'),
    sub = wd(11, 'subsidiary'),
    yg = wd(11, 'guards'),
    his = wd(11, 'his'),
    ord = wd(11, 'orders');
  const v = fly(t, [
    [L(11) - 0.3, 520, 700, 1.6],
    [deal + 0.2, 560, 700, 1.55],
    [keep + 0.4, 920, 660, 1.14],
    [pay + 0.6, 960, 680, 1.16],
    [sub, 900, 690, 1.18],
    [his, 640, 700, 1.35],
    [LE(11) + 0.6, 620, 700, 1.4],
  ]);
  const GX = 330,
    GY = 1064,
    GH = 600,
    [qx, qy] = hand('guest_ask', GX, GY, GH, 'pinch');
  const CH: P = [1080, 818];
  const hop = (a: number) => 26 * Math.sin(Math.PI * cl((t - a) / 0.36)),
    money = wd(11, 'money'),
    shine = Math.max(0, 1 - Math.abs(t - money - 0.2) / 0.5);
  return (
    <g>
      <Paint />
      <Place id="durbar" v={v} d={1}>
        <Soft x={960} y={560} r={420} o={0.25 + 0.2 * pr(t, keep, keep + 0.5) * (1 - pr(t, send, send + 1))} />
        <Man t={t} id="host_sit" x={940} y={818} h={430} mood={t > his ? 'worry' : t > send ? 'calm' : 'happy'} lx={t > our ? -0.6 : -0.2} ly={0.4} seed={15} />
        {shine > 0 && <Soft x={CH[0] + 40} y={CH[1] - 50} r={160} o={shine} />}
        <Chest x={CH[0] + 40} y={CH[1] - hop(money) * 0.5} s={90 * (1 + 0.25 * shine)} fill={1 - 0.6 * pr(t, pay, pay + 1.5)} open={1} silver={false} />
        {POSTS.map(([x, y], i) => {
          // his own guards march out to the right; the Company's sepoys march in from the left
          const out = pr(t, send + i * 0.08, send + 1.4 + i * 0.08, ei),
            inn = pr(t, our + i * 0.1, our + 1.5 + i * 0.1, eo),
            look = t > his ? -1 : 0;
          return (
            <g key={i}>
              {out < 1 && <Soldier t={t} x={x + out * 1400} y={y} s={1.15} kind="guard" step={out > 0 ? t * 2.4 : 0} seed={i} look={out > 0 ? 0.6 : 0} />}
              {inn > 0 && <Soldier t={t} x={mix(-300 - i * 120, x, inn)} y={y - hop(yg + i * 0.05) - hop(his + i * 0.04)} s={1.15} kind="sepoy" step={inn < 1 ? t * 2.4 : 0} seed={i + 5} look={look * pr(t, his + i * 0.05, his + 0.3 + i * 0.05)} />}
              {t > pay && (() => {
                const q = pr(t, pay + i * 0.15, pay + 0.55 + i * 0.15, lin);
                if (q <= 0 || q >= 1) return null;
                const [cx, cy] = arc([CH[0] + 40, CH[1] - 60], [x + 20, y - 80], q, 160);
                return <GoldCoin x={cx} y={cy} r={18} f={0.3 + 0.6 * Math.abs(Math.cos(q * 9 + i))} />;
              })()}
            </g>
          );
        })}
        <Man t={t} id={t > keep - 0.1 && t < our - 0.1 ? 'guest_bow' : t > wd(11, 'money') - 0.1 && t < his - 0.1 ? 'guest_book' : 'guest_ask'} x={GX} y={GY} h={GH} mood={t > his ? 'sly' : t > keep - 0.1 && t < our - 0.1 ? 'shut' : 'happy'} lx={0.7} ly={-0.2} seed={16} />
        {t < keep && (
          <g transform={`translate(${qx + 95} ${qy - 30}) scale(${popIn(t, wd(11, 'offered') - 0.1) * (1 - pr(t, keep - 0.4, keep - 0.12))})`}>
            <Scroll x={0} y={0} w={150} open={pr(t, wd(11, 'offered'), wd(11, 'offered') + 0.5)} seal={popIn(t, deal)} a={8} lines={3} />
          </g>
        )}
      </Place>
      <Sun t={t} x={960} y={-300} />
      <Name t={t} a={keep} b={sub} x={S(v, 940, 0)[0]} y={Math.max(160, S(v, 0, 450)[1])} s={42}>
        an Indian ruler
      </Name>
      <Card t={t} a={sub} b={LE(11) + 1} x={1240} y={160} s={64} c="#8a2a1a" r={-2}>
        subsidiary alliance
      </Card>
      {ord > 1e9 && null}
    </g>
  );
};

/* 12  And if a ruler died without a son of his own, an adopted son did not count, and the kingdom went to the Company. Satara. Jhansi. Nagpur. This was the doctrine of lapse. */
const S12: React.FC<T> = ({t}) => {
  const died = wd(12, 'died'),
    ado = wd(12, 'adopted'),
    cnt = wd(12, 'count'),
    king = wd(12, 'kingdom'),
    sat = wd(12, 'Satara'),
    jha = wd(12, 'Jhansi'),
    nag = wd(12, 'Nagpur'),
    doc = wd(12, 'doctrine');
  const v = fly(t, [
    [L(12) - 0.3, 600, 600, 1.7],
    [ado, 580, 600, 1.75],
    [cnt + 0.2, 620, 590, 1.6],
    [king, 900, 480, 1.3],
    [king + 1.0, 1335, 360, 1.5],
    [LE(12) + 0.6, 1340, 365, 1.52],
  ]);
  const drop = pr(t, king + 0.4, king + 1.2, eo),
    own = (a: number) => pr(t, a - 0.05, a + 0.45);
  return (
    <g>
      <Paint />
      <Place id="office" v={v} d={1}>
        <Cradle t={t} x={600} y={905} s={1.0 * popIn(t, L(12) - 0.3, 0.5)} crossed={pr(t, cnt - 0.2, cnt + 0.4)} />
        {t > ado && <Name t={t} a={ado} b={king + 0.6} x={600} y={630} s={40}>adopted son</Name>}
        <Man t={t} id={t > wd(12, 'Company') - 0.1 ? 'guest_book' : 'guest_ask'} x={1010} y={1050} h={620} flip={t < wd(12, 'Company') - 0.1} mood={t > cnt ? 'sly' : 'calm'} lx={0.8} ly={0.3} seed={17} />
      </Place>
      <Sun t={t} x={200} y={-300} />
      {drop > 0 && (
        <g transform={`translate(960 ${mix(-700, 540, drop)}) rotate(${(1 - drop) * -6})`}>
          <IndiaMap
            t={t}
            x={0}
            y={0}
            s={0.86}
            marks={[
              {lon: 74.0, lat: 17.7, name: 'Satara 1848', owned: own(sat), r: 44, lx: -215, ly: 14},
              {lon: 78.6, lat: 25.4, name: 'Jhansi 1853', owned: own(jha), r: 44, lx: -215, ly: 14},
              {lon: 79.1, lat: 21.1, name: 'Nagpur 1854', owned: own(nag), r: 44, lx: 215, ly: 14},
            ]}
          />
          {[
            [74.0, 17.7, sat],
            [78.6, 25.4, jha],
            [79.1, 21.1, nag],
          ].map(([lon, lat, a], i) => {
            const [mx, my] = mapPt(lon, lat);
            return t > a + 0.3 ? (
              <g key={i} transform={`translate(${mx * 0.86} ${my * 0.86}) scale(${popIn(t, a + 0.3) * 0.5})`}>
                <Flag t={t} x={0} y={0} kind="company" pole={150} seed={i} />
              </g>
            ) : null;
          })}
        </g>
      )}
      <Card t={t} a={doc} b={LE(12) + 1} x={960} y={1000} s={62} c="#8a2a1a" r={-2}>
        doctrine of lapse
      </Card>
      {died > 1e9 && null}
    </g>
  );
};

/* 13  In 1857 came the Great Rebellion. Sepoys, peasants and rulers who had lost their thrones, the Rani of Jhansi among them. It was crushed with terrible force. But it changed everything. */
const RAMP: [number, number][] = [
  [332, 390],
  [656, 210],
  [1254, 372],
  [1700, 320],
  [1822, 172],
  [900, 330],
];
const S13: React.FC<T> = ({t}) => {
  const reb = wd(13, 'Rebellion'),
    sep = wd(13, 'Sepoys'),
    pea = wd(13, 'peasants'),
    rul = wd(13, 'rulers'),
    rani = wd(13, 'Rani'),
    cru = wd(13, 'crushed'),
    cha = wd(13, 'changed');
  const still = t > cru - 0.2 && t < cha;
  const v = fly(t, [
    [L(13) - 0.3, 960, 820, 1.32],
    [reb + 0.4, 980, 420, 1.22],
    [rul + 0.4, 1080, 380, 1.25],
    [rani + 0.3, 1400, 330, 1.45],
    [cru - 0.2, 1380, 340, 1.4],
    [cha, 1380, 340, 1.4],
    [LE(13) + 0.6, 1150, 420, 1.22],
  ], still ? 0 : 0.6);
  const drain = pr(t, cru - 0.1, cru + 0.6) * (1 - pr(t, cha - 0.1, cha + 0.9));
  const fall = pr(t, cru, cru + 0.9, ei);
  return (
    <g>
      <Paint />
      <Place id="jhansi" v={v} d={1}>
        {RAMP.map(([x, y], i) => (
          <Flag key={i} t={t} x={x} y={y} s={0.7} kind="rebel" pole={150} up={pr(t, reb - 0.2 + i * 0.15, reb + 0.7 + i * 0.15, eo) * (1 - fall)} seed={i} />
        ))}
        <Flag t={t} x={1478} y={212} s={1.15} kind="nawab" pole={190} up={pr(t, rani - 0.1, rani + 0.8, eo) * (1 - fall * 0.85)} seed={7} />
      </Place>
      {drain > 0 && <rect x={-10} y={-10} width={1940} height={1100} fill="#9a9a9a" opacity={drain * 0.9} style={{mixBlendMode: 'saturation'}} />}
      {t > cha && <Rays x={200} y={-200} c="#fff4c8" o={0.18 * pr(t, cha, cha + 1)} a={25} n={12} r={2600} />}
      <Motes t={t} n={24} c="#fff2c0" o={0.5 * (1 - drain)} r={3.4} />
      <Year t={t} a={L(13) + 0.1} x={330} y={180} n="1857" />
      <Name t={t} a={reb} b={sep - 0.1} x={960} y={1000} s={46}>
        the Great Rebellion
      </Name>
      {[
        [sep, 'sepoys', 420],
        [pea, 'peasants', 800],
        [rul, 'rulers who lost thrones', 1360],
      ].map(([a, n, x], i) => (
        <Name key={i} t={t} a={a as number} b={rani} x={x as number} y={1000} s={42}>
          {n as string}
        </Name>
      ))}
      <Name t={t} a={rani} b={cru} x={S(v, 1478, 0)[0]} y={Math.max(150, S(v, 0, 0)[1] + 80)} s={44}>
        Rani Lakshmibai of Jhansi
      </Name>
    </g>
  );
};

/* 14  The next year, the British government took India from the Company, for the Queen. So the guest who asked for a corner was shown the door. Not by the family. By his own government, which kept the keys. The family took them back almost ninety years later. */
const S14: React.FC<T> = ({t}) => {
  const gov = wd(14, 'government'),
    queen = wd(14, 'Queen'),
    cor = wd(14, 'corner'),
    shown = wd(14, 'shown'),
    fam = wd(14, 'family'),
    gov2 = wd(14, 'government', 2),
    keys = wd(14, 'keys'),
    fam2 = wd(14, 'family', 2),
    back_ = wd(14, 'back'),
    later = wd(14, 'later');
  const v = fly(t, [
    [L(14) - 0.3, 960, 640, 1.2],
    [gov, 960, 560, 1.12],
    [queen + 0.3, 960, 520, 1.1],
    [cor, 760, 820, 1.5],
    [shown + 0.6, 760, 760, 1.35],
    [fam + 0.2, 700, 760, 1.4],
    [gov2, 960, 420, 1.35],
    [keys + 0.3, 960, 400, 1.42],
    [fam2, 960, 520, 1.2],
    [later, 960, 600, 1.08],
    [LE(14) + 7, 960, 590, 1.04],
  ]);
  const GX = 960,
    GY = 966,
    GH = 400;
  const walking = t > shown - 0.2,
    wx = walking ? mix(GX, -260, pr(t, shown - 0.2, fam + 0.6, lin)) : GX;
  const [kx0, ky0] = hand('guest_ask', GX, GY, GH, 'pinch');
  const CR: P = [960, 250];
  const up = pr(t, shown, shown + 1.0, eio),
    down = pr(t, fam2 + 0.3, back_ + 0.3, eio);
  const [hx, hy] = hand('host_welcome', 1000, GY, GH, 'right');
  const kx = down > 0 ? mix(CR[0], hx + 10, down) : mix(kx0, CR[0], up),
    ky = down > 0 ? mix(CR[1] + 150, hy - 20, down) - Math.sin(down * Math.PI) * 60 : mix(ky0, CR[1] + 150, up) - Math.sin(up * Math.PI) * 120;
  const shade = pr(t, gov - 0.2, gov + 0.8, eo) * (1 - pr(t, fam2 - 0.2, back_, eio)),
    crown = popIn(t, queen - 0.1, 0.5) * (1 - pr(t, back_, back_ + 1.2)),
    stand = t > fam2;
  const flood = pr(t, back_, back_ + 1.5);
  return (
    <g>
      <Paint />
      <Place id="door" v={v} d={1}>
        <Soft x={960} y={680} r={300} o={0.3 + 0.5 * flood} />
        <Chalk x={CORNER[0]} y={CORNER[1] - 6} w={150} p={1} />
        <Box x={CORNER[0]} y={CORNER[1]} s={52} />
        {/* the crown's shadow across the doorway */}
        {shade > 0 && (
          <g opacity={0.24 * shade}>
            <Crown x={960} y={mix(-300, 560, shade)} s={3.6} shade />
          </g>
        )}
        {!stand && <Man t={t} id="host_sit" x={560} y={812} h={400} mood={t > fam ? 'calm' : 'worry'} lx={t > shown && t < fam + 1 ? -0.6 : 0.5} ly={0.2} seed={18} />}
        {stand && <Man t={t} id="host_welcome" x={1000} y={GY} h={GH} mood={t > back_ ? 'happy' : 'calm'} lx={-0.3} ly={-0.6} seed={18} o={pr(t, fam2 - 0.1, fam2 + 0.3)} />}
        {!walking && <Man t={t} id="guest_ask" x={GX} y={GY} h={GH} mood={t > queen ? 'worry' : 'sly'} lx={0.2} ly={-0.6} seed={19} />}
        {walking && wx > -250 && <Man t={t} id="guest_walk" x={wx} y={GY + 20 - Math.abs(sn(t, 0.5)) * 8} h={GH} flip mood="sour" seed={19} />}
        {crown > 0 && (
          <g>
            <Soft x={CR[0]} y={CR[1] - 40} r={260} o={crown * 0.8} />
            <Crown x={CR[0]} y={CR[1] - mix(0, 300, pr(t, back_, back_ + 1.2, ei))} s={0.9 * crown} />
          </g>
        )}
        <Keys t={t} x={kx} y={ky} s={0.55} />
      </Place>
      <Sun t={t} o={1 + flood} />
      <Year t={t} a={L(14) + 0.2} b={fam2} x={330} y={180} n="1858" />
      <Name t={t} a={queen} b={shown} x={960} y={1000} s={44}>
        British Crown rule
      </Name>
      <Year t={t} a={wd(14, 'ninety')} x={330} y={180} n="1947" />
      <Recap
        t={t}
        a={LE(14) + 1.4}
        rows={['A trading company built forts to guard trade.', 'Plassey 1757, Buxar 1764: power by war and deals.', 'Diwani 1765: the right to collect land revenue.', 'Revenue paid an army that took more land.', 'Subsidiary alliance, lapse; then Crown rule, 1858.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffe2b8', 760, 700]},
  {C: S2, from: ['#ffd23a', 700, 470]},
  {C: S3, k: 'dis'},
  {C: S4, from: ['#fff3d8', 560, 960]},
  {C: S5, from: ['#f39c1f', 1560, 300]},
  {C: S6, k: 'dis'},
  {C: S7, k: 'zoom'},
  {C: S8, from: ['#f6c431', 960, 540]},
  {C: S9, from: ['#7fd0f0', 960, 540]},
  {C: S10, k: 'dis'},
  {C: S11, k: 'dis'},
  {C: S12, from: ['#ffd23a', 960, 540]},
  {C: S13, from: ['#f39c1f', 960, 540]},
  {C: S14, k: 'dis'},
];
