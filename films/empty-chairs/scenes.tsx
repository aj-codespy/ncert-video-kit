// "How Do You Describe a Guest Who Has Not Arrived?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, Glow, Recap, GOLD, L, LE, Layer, Motes, Place, Pop, Spark, back, fontFamily, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Beams, Candle, Book, Gent, Bubble, Formula, Gauge, Lectern, Letter, Bead, Ribbon, Saved, Stamp, Thermo, TopHat, Tricolour, Argon, Balance, WallTable, NEVA, PLUM, Chair, ClothFront, EL, Flame, GX, GY, Glass, Glints, INK, Man, at, NAVY, Paint, ROSE, TentCard, TopCard, Wisp, gridXY, popIn} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* ---- the banquet hall: cards stand on the painted table ---- */
const HALL_CARDS: [number, number, number, string][] = [
  // x, y, size, guest
  [520, 712, 0.26, 'Li'], [640, 724, 0.28, 'O'], [770, 738, 0.3, 'Mg'], [905, 752, 0.33, 'Na'], [1050, 768, 0.36, 'S'], [1200, 786, 0.68, 'K'], [1395, 806, 0.74, 'Cl'], [1560, 828, 0.5, 'C'],
];
const Hall: React.FC<{t: number; v: View; flip?: number; children?: any}> = ({t, v, flip = 0, children}) => (
  <g>
    <Place id="hall" v={v} d={0.55}>
      <Beams t={t} x={1150} y={250} n={4} a={118} o={0.18} len={900} w={70} />
      {children}
    </Place>
  </g>
);

/* 0  In 1869, Dmitri Mendeleev made a seating plan for sixty-three guests ... The guests were the elements. */
const S0: React.FC<T> = ({t}) => {
  const sixty = wd(0, 'sixty-three'),
    flames = wd(0, 'flames'),
    water = wd(0, 'water'),
    pois = wd(0, 'poisonous'),
    els = wd(0, 'elements');
  const v = fly(t, [
    [0, 1400, 730, 1.6],
    [1.9, 1180, 680, 1.36],
    [3.6, 840, 590, 1.12],
    [sixty, 900, 600, 1.2],
    [wd(0, 'One') - 0.2, 1000, 640, 1.25],
    [flames - 0.3, 1220, 690, 1.6],
    [water + 0.4, 1240, 700, 1.62],
    [pois - 0.4, 1390, 700, 1.62],
    [pois + 1.2, 1400, 705, 1.64],
    [els - 0.5, 1100, 640, 1.2],
    [LE(0) + 1, 1060, 620, 1.16],
  ]);
  const pv = {...v, cx: 960 + (v.cx - 960) * 0.55, cy: 540 + (v.cy - 540) * 0.55, z: 1 + (v.z - 1) * 0.55};
  void pv;
  // the place cards spring up one after another, nearest first, as the camera sweeps down the table
  const cardIn = (i: number) => 0.2 + (HALL_CARDS.length - 1 - i) * 0.2;
  const flipAt = (i: number) => pr(t, els - 0.25 + i * 0.06, els + 0.2 + i * 0.06, eio);
  return (
    <g>
      <Paint />
      <Place id="hall" v={v} d={1}>
        <Beams t={t} x={1150} y={250} n={4} a={118} o={0.18} len={900} w={70} />
        {HALL_CARDS.map(([x, y, s, sym], i) => {
          const hot = sym === 'K',
            gas = sym === 'Cl';
          const wob = hot && t > flames ? Math.sin(t * 30) * 4 * cl(1 - (t - flames) / 1.5) : gas && t > pois ? sn(t, 1.4) * 2 : 0;
          return (
            <g key={i}>
              <TentCard t={t} x={x} y={y} s={s * popIn(t, cardIn(i))} sym={sym} flip={(hot && t > flames - 0.2) || (gas && t > pois - 0.2) ? 1 : flipAt(i)} wob={wob} feel={hot && t > flames && t < els + 1.5 ? 'shock' : gas && t > pois ? 'sly' : 'none'} seed={i} />
              <Glints t={t} a={cardIn(i)} x={x} y={y - 80 * s} r={150 * s + 40} n={6} />
              {hot && <Flame t={t} x={x + 64 * s} y={y - 100 * s} s={0.5 * pr(t, flames, flames + 0.3, back) * (1 - pr(t, pois - 0.6, pois - 0.2))} />}
              {hot && <Glass t={t} x={x + 52} y={y + 4} s={0.3} shake={t > water - 0.3 && t < pois ? 1 : t > flames ? 0.4 : 0} />}
              {gas && <Wisp t={t} x={x} y={y - 80} s={0.6} a={pois} o={1 - pr(t, els + 0.5, els + 1.5)} />}
              {gas && <Candle t={t} x={x + 62} y={y + 2} s={0.3} lean={pr(t, pois + 0.2, pois + 0.8, back) * (1 - pr(t, els + 0.6, els + 1.4))} />}
            </g>
          );
        })}
      </Place>
      <Layer v={v} d={1}>
        <Man t={t} id="dmitri_host" x={440} y={1075} gh={700} mood={t > els ? 'happy2' : t > flames ? 'shock' : 'happy'} lx={0.4} a={sn(t, 3) * 1} />
      </Layer>
      <Motes t={t} n={30} c="#fff4c8" r={3.4} o={0.6} />
      <Pop t={t} a={0.6} b={3.0} x={960} y={160} s={110} c={GOLD}>
        1869
      </Pop>
      <Pop t={t} a={sixty} b={sixty + 1.6} x={960} y={160} s={96} c="#fff">
        63 guests
      </Pop>
      <Pop t={t} a={els + 0.1} b={LE(0) + 0.8} x={960} y={150} s={100} c={GOLD}>
        the elements
      </Pop>
    </g>
  );
};


/* ---- the cloth seen from above: the seating plan ---- */
const LINE = ['H', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'K', 'Ca'];
const lineXY = (i: number): [number, number] => [260 + i * 190, 560];
// scattered over the cloth, but never on top of each other: a loose 6 x 3 grid in a shuffled order
const SHUF = [7, 2, 13, 4, 16, 0, 10, 15, 5, 11, 1, 8, 14, 3, 12, 6, 9];
const jumbleXY = (i: number): [number, number, number] => {
  const k = SHUF[i];
  return [380 + (k % 6) * 232 + (rnd(i * 1.3 + 2) - 0.5) * 70 + (Math.floor(k / 6) % 2) * 100, 330 + Math.floor(k / 6) * 210 + (rnd(i * 3.1 + 5) - 0.5) * 60, (rnd(i * 7.7) - 0.5) * 40];
};
const Cloth: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="cloth" v={v} d={0.5} />
    <Layer v={v}>{children}</Layer>
    <Motes t={t} n={22} c="#fff6d8" r={3} o={0.5} />
  </g>
);

/* 1  He wanted a table where every seat made sense. So who sits where? Rule one. Lightest first, by atomic weight. */
const S1: React.FC<T> = ({t}) => {
  const rain = L(1) + 0.2,
    who = wd(1, 'who'),
    light = wd(1, 'Lightest'),
    aw = wd(1, 'atomic');
  const pan = pr(t, light + 0.4, LE(1) + 0.7, eio);
  const v = fly(t, [[L(1) - 0.5, 960, 560, 1.25], [who, 960, 540, 1.0], [light, 940, 560, 1.05], [light + 0.6, 760, 560, 1.15], [LE(1) + 0.7, 2350, 560, 1.0]]);
  return (
    <g>
      <Paint />
      <Cloth t={t} v={v}>
        {LINE.map((sym, i) => {
          const a = rain + i * 0.16,
            drop = pr(t, a, a + 0.4, eo),
            [jx, jy, jr] = jumbleXY(i),
            jost = t > who - 0.2 && t < light ? sn(t, 0.22, rnd(i)) * 10 : 0,
            snap = pr(t, light + 0.15 + (i === 0 ? 0 : 0.12 + i * 0.045), light + 0.7 + i * 0.045, back),
            [lx, ly] = lineXY(i),
            hop = i === 0 ? Math.abs(Math.sin(cl((t - light - 0.1) / 0.5) * Math.PI)) * 50 : 0;
          if (t < a) return null;
          return (
            <TopCard
              key={sym}
              t={t}
              x={mix(jx + jost, lx, snap)}
              y={mix(jy - (1 - drop) * 120, ly, snap) - hop}
              rot={mix(jr + jost * 0.6, 0, snap)}
              s={mix(1.5, 1, drop)}
              o={drop * 1.5}
              lift={1 - drop + (snap > 0 && snap < 1 ? 0.6 : 0)}
              sym={sym}
              feel={t > who - 0.2 && t < light + 0.4 ? (i % 3 ? 'worry' : 'shock') : i === 0 && t > light ? 'happy' : 'none'}
              look={rnd(i) - 0.5}
              seed={i}
              glow={t > aw ? 0.4 * pr(t, aw + i * 0.05, aw + 0.3 + i * 0.05) * (1 - pr(t, aw + 0.6 + i * 0.05, aw + 1.1 + i * 0.05)) : 0}
            />
          );
        })}
        {/* the line wants more cloth than the table has */}
        <g opacity={pr(t, light + 0.8, light + 1.2)}>
          <path d={`M${lineXY(0)[0] - 90} 650H${mix(lineXY(0)[0], lineXY(16)[0] + 90, pan)}`} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
          <path d={`M${mix(lineXY(0)[0], lineXY(16)[0] + 90, pan) - 26} 630l30 20l-30 20`} stroke={GOLD} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Cloth>
      <Pop t={t} a={who - 0.1} b={wd(1, 'Rule') - 0.1} x={960} y={130} s={92} c="#fff">
        who sits where?
      </Pop>
      <Pop t={t} a={wd(1, 'Rule')} b={LE(1) + 0.6} x={960} y={120} s={84} c={GOLD}>
        RULE 1: lightest first
      </Pop>
      <Pop t={t} a={aw} b={LE(1) + 0.6} x={960} y={960} s={66} c="#fff" edge="#7a2a55">
        by atomic weight
      </Pop>
    </g>
  );
};

/* a tear-off calendar page: every new row starts on a Monday */
const Monday: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => {
  if (t < a || t > a + 1.6) return null;
  const p = pr(t, a, a + 0.3, back),
    f = pr(t, a + 0.9, a + 1.4, ei);
  return (
    <g transform={`translate(${x} ${y - f * 140}) rotate(${-8 + f * 30}) scale(${p})`} opacity={1 - f} strokeLinejoin="round">
      <rect x={-62} y={-70} width={124} height={140} rx={12} fill="#fffaf0" stroke={INK} strokeWidth={5} />
      <path d="M-62 -30V-58Q-62 -70 -50 -70H50Q62 -70 62 -58V-30Z" fill="#d8283a" stroke={INK} strokeWidth={5} />
      <text y={-38} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={26} fill="#fff">
        WEEK
      </text>
      <text y={40} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY}>
        MON
      </text>
    </g>
  );
};
const ROWS2 = ['H', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'K', 'Ca'];
const HOT = ['Li', 'Na', 'K'];

/* 2  Rule two. Guests who behave alike share a column. Lithium, sodium, potassium ... So the table is periodic. */
const S2: React.FC<T> = ({t}) => {
  const li = wd(2, 'Lithium'),
    so = wd(2, 'sodium'),
    po = wd(2, 'potassium'),
    hot = wd(2, 'hotheads'),
    fold = wd(2, 'every'),
    land = wd(2, 'land'),
    mon = wd(2, 'like'),
    per = wd(2, 'periodic');
  const at3 = [li, so, po];
  const v = fly(t, [
    [L(2) - 0.8, 2350, 560, 1.0],
    [L(2) + 0.3, 2350, 560, 1.0],
    [wd(2, 'column') - 0.4, 1780, 480, 0.66],
    [li - 0.5, 1700, 480, 0.68],
    [li - 0.1, 700, 540, 1.0],
    [li + 0.2, 560, 540, 1.15],
    [so - 0.1, 1560, 540, 1.15],
    [po - 0.1, 2700, 540, 1.15],
    [hot + 0.5, 2300, 560, 0.85],
    [fold + 1.6, 960, 450, 0.9],
    [land - 0.2, 900, 430, 1.05],
    [land + 1.2, 640, 470, 1.3],
    [mon - 0.5, 700, 440, 1.15],
    [per - 0.6, 960, 420, 1.12],
    [LE(2) + 0.7, 960, 400, 1.2],
  ]);
  return (
    <g>
      <Paint />
      <Cloth t={t} v={v}>
        {ROWS2.map((sym, i) => {
          const [gx, gy] = gridXY(sym),
            [lx, ly] = lineXY(i),
            hotOne = HOT.includes(sym),
            k = HOT.indexOf(sym),
            a = hotOne ? land - 0.35 + k * 0.18 : fold + 0.1 + i * 0.12,
            q = pr(t, a, a + 0.65, eio),
            arc = Math.sin(q * Math.PI) * (hotOne ? 160 : 70),
            lit = hotOne ? pr(t, at3[k] - 0.1, at3[k] + 0.25) : 0,
            wave = t > per - 0.2 ? Math.max(0, Math.sin((t - per) * 5 - EL[sym][3] * 0.9)) * pr(t, per - 0.2, per + 0.2) : 0;
          return (
            <g key={sym}>
              <TopCard
                t={t}
                x={mix(lx, gx, q)}
                y={mix(ly, gy, q) - arc}
                s={1 + Math.sin(q * Math.PI) * 0.12}
                lift={Math.sin(q * Math.PI)}
                sym={sym}
                feel={hotOne && t > at3[k] - 0.1 ? (t > hot && t < fold ? 'sour' : 'happy') : 'none'}
                glow={Math.max(lit * 0.55, hotOne && t > land + 0.5 ? 0.6 + 0.2 * sn(t, 0.8) : 0, wave * 0.7)}
                seed={i}
              />
              {hotOne && t > hot - 0.1 && t < fold + 0.6 && (
                <g>
                  {[0, 1].map((j) => {
                    const d = ((t - hot) * 1.3 + j * 0.5) % 1;
                    return <circle key={j} cx={mix(lx, gx, q) + (j ? 46 : -46)} cy={mix(ly, gy, q) - 70 - d * 90} r={16 + d * 26} fill="#fff" opacity={0.75 * (1 - d)} />;
                  })}
                </g>
              )}
            </g>
          );
        })}
        {/* the alike guests find each other along the line */}
        {t < fold + 0.4 && (
          <g opacity={1 - pr(t, fold, fold + 0.4)}>
            <Thread t={t} a={[lineXY(1)[0], 470]} b={[lineXY(8)[0], 470]} p={pr(t, wd(2, 'share'), wd(2, 'column') + 0.2)} c={ROSE} />
            <Thread t={t} a={[lineXY(8)[0], 470]} b={[lineXY(15)[0], 470]} p={pr(t, wd(2, 'column') - 0.2, wd(2, 'column') + 0.5)} c={ROSE} />
            <Thread t={t} a={[lineXY(14)[0], 650]} b={[lineXY(7)[0], 650]} p={pr(t, wd(2, 'column'), wd(2, 'column') + 0.6)} c="#6ac0a0" />
          </g>
        )}
        {HOT.map((sym, k) => {
          const [lx, ly] = lineXY(ROWS2.indexOf(sym));
          return <Flame key={sym} t={t} x={lx + 62} y={ly - 40} s={0.95 * pr(t, hot - 0.1, hot + 0.25, back) * (1 - pr(t, fold - 0.2, fold + 0.2))} />;
        })}
        {[1, 2, 3].map((r, i) => (
          <Monday key={r} t={t} a={mon - 0.7 + i * 0.35} x={GX(0) - 175} y={GY(r)} />
        ))}
        <rect x={GX(0) - 100} y={GY(1) - 86} width={200} height={GY(3) - GY(1) + 172} rx={30} fill="none" stroke={ROSE} strokeWidth={8} strokeDasharray="20 14" opacity={pr(t, land + 0.6, land + 1.0)} />
      </Cloth>
      <Pop t={t} a={L(2) + 0.05} b={li - 0.3} x={960} y={130} s={84} c={GOLD}>
        RULE 2: alike share a column
      </Pop>
      <Pop t={t} a={hot} b={fold} x={960} y={150} s={100} c="#ff8a4a">
        hotheads!
      </Pop>
      <Pop t={t} a={per} b={LE(2) + 0.6} x={960} y={1000} s={96} c={GOLD}>
        periodic
      </Pop>
    </g>
  );
};

/* ---- a table seen from the front, close: the cloth falls over its front edge ---- */
const FRONT = 760;
const backX = (c: number) => 560 + c * 200,
  frontX = (c: number) => 520 + c * 230;
const Tabletop: React.FC = () => (
  <g>
    <path d={`M-200 600H2120V${FRONT}H-200Z`} fill="url(#eCloth)" />
    <path d="M-200 600H2120" stroke="#e6d2ae" strokeWidth={6} />
    <ClothFront x0={-200} x1={2120} y={FRONT} h={420} />
  </g>
);

/* 3  It worked beautifully, until zinc. Next by weight came arsenic ... It belongs with phosphorus. */
const S3: React.FC<T> = ({t}) => {
  const zinc = wd(3, 'zinc'),
    ars = wd(3, 'arsenic'),
    under = wd(3, 'under'),
    noth = wd(3, 'nothing'),
    phos = wd(3, 'phosphorus');
  const v = fly(t, [[L(3) - 0.5, 900, 545, 1.25], [zinc, 940, 550, 1.27], [ars + 0.1, 1040, 560, 1.36], [noth, 1060, 560, 1.38], [phos - 0.5, 1180, 555, 1.3], [LE(3) + 0.7, 1200, 555, 1.28]]);
  const placed: [string, number, number][] = [['Cu', 0, L(3) + 0.3], ['Zn', 1, zinc - 0.3], ['As', 2, ars - 0.3]];
  // Dmitri walks along behind the table so that his hand is over the card he is putting down
  const k = 820 / 1420,
    reach = (800 - 847 / 2) * k;
  const target = kf(t, [[L(3), frontX(0)], [L(3) + 0.3, frontX(0)], [zinc - 0.9, frontX(1)], [zinc - 0.3, frontX(1)], [ars - 0.9, frontX(2)], [ars - 0.3, frontX(2)]]);
  const dx = target - reach,
    bob = Math.abs(sn(t, 0.5)) * 6;
  const fizz = t > ars ? Math.sin(t * 14) * 18 * (t < phos + 0.3 ? 1 : 0.2) : 0;
  return (
    <g>
      <Paint />
      <Place id="hall" v={v} d={0.45} />
      <Layer v={v}>
        {/* he places the cards; on "nothing" he straightens up and frowns; on "belongs" he points the way */}
        {t < noth - 0.15 ? (
          <Man t={t} id="dmitri_place" x={dx} y={1080 + bob} gh={820} mood={t > ars ? 'shock' : 'happy'} lx={0.5} ly={0.4} />
        ) : t < wd(3, 'belongs') - 0.1 ? (
          <Man t={t} id="dmitri_doubt" x={dx - 40} y={1080} gh={820} mood="worry" lx={0.6} ly={0.4} />
        ) : (
          <Man t={t} id="dmitri_point" x={dx - 160} y={1080} gh={820} mood="happy2" lx={0.8} />
        )}
      </Layer>
      <Layer v={v}>
        <Tabletop />
        {['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'].map((s, c) => (
          <TentCard key={s} t={t} x={backX(c)} y={610} s={0.72} sym={s} feel={s === 'Al' && t > noth ? 'sour' : s === 'P' && t > phos - 0.2 ? 'happy' : 'none'} look={s === 'P' ? -1 : 0} seed={c} />
        ))}
        {placed.map(([s, c, a]) => {
          const p = pr(t, a, a + 0.45, back),
            isAs = s === 'As';
          if (t < a) return null;
          return (
            <TentCard
              key={s}
              t={t}
              x={frontX(c) + (isAs ? fizz : 0)}
              y={FRONT - 6 - (1 - p) * 60}
              s={1.0}
              sym={s}
              wob={isAs ? fizz * 0.3 : 0}
              feel={isAs ? (t > phos - 0.3 ? 'happy' : t > under ? 'blush' : 'calm') : s === 'Zn' && t > ars ? 'shock' : 'none'}
              look={isAs && t > phos - 0.3 ? 1 : 0}
              seed={c + 9}
            />
          );
        })}
        {/* the seat that is "next" */}
        <g opacity={pr(t, under - 0.3, under) * (1 - pr(t, phos + 0.6, phos + 1.2))}>
          <path d={`M${backX(2)} 600V${FRONT - 140}`} stroke={ROSE} strokeWidth={8} strokeDasharray="14 12" strokeLinecap="round" />
        </g>
        {t > phos - 0.3 && (
          <path
            d={`M${frontX(2) + 40} ${FRONT - 160}Q${(frontX(2) + backX(4)) / 2 + 60} ${FRONT - 330} ${backX(4)} ${650 - 130}`}
            stroke={GOLD}
            strokeWidth={9}
            fill="none"
            strokeLinecap="round"
            strokeDasharray="1200"
            strokeDashoffset={1200 * (1 - pr(t, phos - 0.3, phos + 0.4))}
          />
        )}
        {t > ars &&
          [0, 1, 2, 3, 4].map((i) => {
            const d = ((t - ars) * 1.6 + i / 5) % 1;
            return <circle key={i} cx={frontX(2) + fizz + (rnd(i) - 0.5) * 120} cy={FRONT - 40 - d * 170} r={6 + d * 8} fill="#bff0ff" stroke="#7ab8d8" strokeWidth={2} opacity={(1 - d) * (t < phos + 1 ? 1 : 0.3)} />;
          })}
      </Layer>
      <Motes t={t} n={24} c="#fff4c8" r={3} o={0.5} />
      <Pop t={t} a={noth} b={phos - 0.2} x={1060} y={170} s={86} c="#fff" edge="#7a2a55">
        nothing alike
      </Pop>
    </g>
  );
};

/* 4  Any other host would have squeezed everyone up. Mendeleev moved arsenic ... left two chairs empty. */
const CH = (c: number) => 370 + c * 232;
const S4: React.FC<T> = ({t}) => {
  const sq = wd(4, 'squeezed'),
    up = wd(4, 'up'),
    moved = wd(4, 'moved'),
    left = wd(4, 'left'),
    empty = wd(4, 'empty'),
    nob = wd(4, 'nobody');
  const v = knock(fly(t, [[L(4) - 0.4, 1080, 720, 1.1], [up, 1090, 730, 1.15], [moved, 960, 660, 1.0], [left - 0.3, 1000, 660, 1.02], [empty + 0.4, 850, 760, 1.4], [LE(4) + 0.7, 840, 760, 1.5]]), t, up + 0.1, 14);
  // squeezed: As, Se, Br in chairs 2, 3, 4; then hop to 4, 5, 6
  const hopper = (s: string, from: number, to: number, a: number) => {
    const q = pr(t, a, a + 0.55, eio);
    const sx = mix(CH(from), CH(to), q),
      sy = 870 - Math.sin(q * Math.PI) * 220;
    return {x: sx, y: sy, q};
  };
  const cards: [string, number, number, number][] = [['As', 2, 4, moved + 0.2], ['Se', 3, 5, moved + 0.65], ['Br', 4, 6, moved + 1.0]];
  const spot = pr(t, left, empty, eio);
  return (
    <g>
      <Paint />
      <Place id="hall" v={{...v, cx: v.cx - 300, cy: v.cy + 120}} d={0.4} />
      <Layer v={v}>
        <ellipse cx={(CH(2) + CH(3)) / 2} cy={1030} rx={330 * spot} ry={60 * spot} fill="#fff6c8" opacity={0.6} />
        {[0, 1, 2, 3, 4, 5, 6].map((c) => (
          <g key={c}>
            <Chair x={CH(c)} y={1040} s={1.0} glow={c === 2 || c === 3 ? spot : 0} />
            {/* a brass plaque on the chair back says who sits above this seat */}
            <g transform={`translate(${CH(c)} ${1040 - 318})`}>
              <rect x={-44} y={-26} width={88} height={52} rx={10} fill="url(#eGold)" stroke={INK} strokeWidth={3} />
              <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={NAVY}>
                {['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'][c]}
              </text>
            </g>
          </g>
        ))}
        <TentCard t={t} x={CH(0)} y={900} s={0.85} sym="Cu" seed={1} />
        <TentCard t={t} x={CH(1)} y={900} s={0.85} sym="Zn" seed={2} feel={t > moved ? 'happy' : 'none'} />
        {cards.map(([s, a, b, when]) => {
          const h = hopper(s, a, b, when);
          return <TentCard key={s} t={t} x={h.x} y={h.y + 30} s={0.85} sym={s} seed={a} feel={t < moved ? (t > sq ? 'worry' : 'sour') : h.q < 1 ? 'shock' : 'happy'} wob={t < moved && t > sq ? Math.sin(t * 20) * 4 : 0} />;
        })}
        {[2, 3].map((c, i) => (
          <g key={c} opacity={pr(t, empty + i * 0.15, empty + 0.4 + i * 0.15)}>
            <text x={CH(c)} y={880 - Math.abs(sn(t, 1.6, i * 0.3)) * 20} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={110} fill={GOLD} stroke={INK} strokeWidth={6} paintOrder="stroke">
              ?
            </text>
          </g>
        ))}
        <Sparkles t={t} a={nob} x={(CH(2) + CH(3)) / 2} y={720} />
      </Layer>
      <Layer v={v} d={1.15}>
        {t > moved - 0.6 && t < left + 0.3 && <Man t={t} id="dmitri_point" x={mix(-300, 150, pr(t, moved - 0.6, moved, eo)) - pr(t, left - 0.4, left + 0.3, ei) * 500} y={1110} gh={760} mood={t > empty ? 'happy2' : 'sly'} lx={0.8} />}
      </Layer>
      <Cross t={t} a={up} b={moved - 0.2} x={1340} y={560} s={110} />
      <Pop t={t} a={sq} b={moved - 0.2} x={960} y={150} s={84} c="#fff" edge="#7a2a55">
        squeeze up?
      </Pop>
      <Pop t={t} a={empty} b={LE(4) + 0.6} x={1000} y={140} s={90} c={GOLD}>
        two empty chairs
      </Pop>
    </g>
  );
};
const Sparkles: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) =>
  t < a ? null : (
    <g>
      {[...Array(9)].map((_, i) => (
        <Spark key={i} x={x + (rnd(i) - 0.5) * 420} y={y + (rnd(i * 3) - 0.5) * 260 + sn(t, 3, rnd(i)) * 16} r={(10 + 10 * rnd(i * 5)) * Math.abs(sn(t, 1.4 + rnd(i), rnd(i * 2)))} c="#fff6c0" />
      ))}
    </g>
  );


/* a card that writes itself: the words appear from left to right between a and b */
const Written: React.FC<{id: string; t: number; a: number; b: number; x: number; y: number; w: number; children: any}> = ({id, t, a, b, x, y, w, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={x - w / 2} y={y - 200} width={w * pr(t, a, b, lin)} height={400} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
/** a big name card in the air, as if the camera were right in front of it */
const BigCard: React.FC<{x: number; y: number; w: number; h: number; s?: number; rot?: number; children?: any}> = ({x, y, w, h, s = 1, rot = 0, children}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round">
      <rect x={-w / 2 + 14} y={-h / 2 + 20} width={w} height={h} rx={22} fill="#4a2a10" opacity={0.22} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="url(#eIvory)" stroke="#b07a26" strokeWidth={6} />
      <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={14} fill="none" stroke="#d9a93c" strokeWidth={3} />
      {children}
    </g>
  );

/* 5  Then he wrote them name cards, with a word from Sanskrit. Eka. One ... naming strangers in Sanskrit. */
const S5: React.FC<T> = ({t}) => {
  const word = wd(5, 'word'),
    eka = wd(5, 'Eka'),
    al = wd(5, 'aluminium'),
    after = wd(5, 'after'),
    si = wd(5, 'silicon'),
    rus = wd(5, 'Russian'),
    str = wd(5, 'strangers');
  const LX = 720; // the lectern
  const v = fly(t, [[L(5) - 0.4, 820, 640, 1.08], [word - 0.3, 760, 620, 1.12], [eka - 0.2, 760, 560, 1.3], [si + 0.4, 800, 560, 1.3], [rus - 0.2, 1040, 700, 1.14], [LE(5) + 0.7, 1070, 710, 1.2]]);
  const card = pr(t, wd(5, 'cards') - 0.3, wd(5, 'cards') + 0.2, back);
  // on "Russian" the two cards fly down and lie on the desk between the two dictionaries
  const land = pr(t, rus - 0.3, rus + 0.5, eio);
  const k = 760 / 1420,
    hx = LX - (640 - 669 / 2) * k + 6;
  return (
    <g>
      <Paint />
      <Place id="study" v={v} d={0.6}>
        <Beams t={t} x={1300} y={60} n={4} a={128} o={0.2} len={1100} w={80} />
        <Book x={1230} y={890} s={0.85} c="#b8243a" word="RUSSIAN" sub="dictionary" rot={-4} />
        <Book x={1470} y={880} s={0.85} c="#2a6aa8" word="SANSKRIT" sub="संस्कृत" rot={5} />
      </Place>
      <Layer v={v}>
        <Man t={t} id="dmitri_write" x={hx} y={1062} gh={760} mood={t > rus ? 'sly' : t > eka ? 'happy' : 'calm'} lx={0.6} ly={0.5} />
        <Lectern x={LX} y={620} s={0.85}>
          <g transform="rotate(-5)">
            <rect x={-90} y={-44} width={150} height={40} rx={4} fill="url(#eIvory)" stroke="#b07a26" strokeWidth={3} />
          </g>
        </Lectern>
        {/* a quill in his hand */}
        <path d={`M${LX + 6} 592Q${LX + 40} 520 ${LX + 96} 470`} stroke="#fffaf0" strokeWidth={9} strokeLinecap="round" />
        <path d={`M${LX + 40} 540Q${LX + 80} 470 ${LX + 110} 452Q${LX + 90} 500 ${LX + 46} 548Z`} fill="#fffaf0" stroke="#c9b28a" strokeWidth={2} />
      </Layer>
      <Motes t={t} n={26} c="#fff2c8" r={3} o={0.55} />
      <Glints t={t} a={str} x={1350} y={560} r={260} n={10} />
      {/* the name cards, close up */}
      <BigCard x={mix(1390, 600, land)} y={mix(470, 395, land)} w={700} h={420} s={card * mix(1, 0.27, land)} rot={sn(t, 5) * 1.2 * (1 - land) - 6 * land}>
        {/* a card for a guest nobody has met: a question mark, until the name is written */}
        <text y={60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={200} fill="#d9a93c" opacity={0.55 * (1 - pr(t, eka - 0.3, eka))} transform={`rotate(${sn(t, 1.6) * 4} 0 0)`}>
          ?
        </text>
        <g opacity={pr(t, wd(5, 'Sanskrit') - 0.1, wd(5, 'Sanskrit') + 0.3)}>
          <text y={-140} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#8a5a1a">
            Sanskrit · संस्कृत
          </text>
        </g>
        <Written id="w5a" t={t} a={eka - 0.15} b={eka + 0.35} x={0} y={-60} w={700}>
          <text x={-150} y={-30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={120} fill={NAVY}>
            Eka
          </text>
        </Written>
        <g opacity={pr(t, wd(5, 'One') - 0.1, wd(5, 'One') + 0.3)}>
          <text x={150} y={-30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={110} fill={PLUM}>
            एक
          </text>
          <text x={0} y={70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill="#8a5a1a">
            = one
          </text>
        </g>
        <g opacity={pr(t, al - 0.2, al + 0.2)}>
          <rect x={-360} y={110} width={720} height={84} rx={14} fill="#fff3d0" stroke="#d9a93c" strokeWidth={3} />
          <text x={0} y={168} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill={NAVY}>
            eka-aluminium
          </text>
        </g>
      </BigCard>
      <BigCard x={mix(1500, 700, land)} y={mix(850, 440, land)} w={560} h={150} s={pr(t, si - 0.3, si + 0.2, back) * mix(1, 0.3, land)} rot={-3 + sn(t, 4) * 1.5 * (1 - land) - 5 * land}>
        <text x={0} y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={58} fill={NAVY}>
          eka-silicon
        </text>
      </BigCard>
      {/* one place after aluminium: a little arrow of seats */}
      <g opacity={pr(t, after - 0.3, after + 0.1) * (1 - pr(t, si - 0.1, si + 0.3))} transform="translate(520 190)">
        <rect x={-270} y={-140} width={510} height={240} rx={30} fill="#fffaf0" stroke={GOLD} strokeWidth={5} opacity={0.94} />
        <TopCard t={t} x={-150} y={0} sym="Al" s={1} weight={false} />
        <Saved t={t} x={110} y={0} s={1} name="eka-Al" pulse={1} />
        <path d="M-70 -70Q-20 -120 40 -70" stroke={GOLD} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M24 -84l18 14l-20 10" stroke={GOLD} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
};

/* ---- the full seating plan on the cloth, with the saved seats ---- */
const PLAN = Object.keys(EL);
const SAVED: Record<string, string> = {Sc: 'eka-B', Ga: 'eka-Al', Ge: 'eka-Si'};
const Plan: React.FC<{t: number; filled?: (s: string) => number; feel?: (s: string) => any; glow?: (s: string) => number; dim?: (s: string) => number; num?: (s: string) => number; pos?: (s: string) => [number, number] | null; weight?: boolean}> = ({
  t, filled, feel, glow, dim, num, pos, weight = true,
}) => (
  <g>
    {PLAN.map((sym, i) => {
      const [x, y] = (pos && pos(sym)) || gridXY(sym),
        o = dim ? dim(sym) : 1;
      if (SAVED[sym]) {
        const f = filled ? filled(sym) : 0;
        return (
          <g key={sym} opacity={o}>
            <Saved t={t} x={x} y={y} name={SAVED[sym]} o={1 - f} glow={glow ? glow(sym) : 0} pulse={1} />
            {f > 0 && <TopCard t={t} x={x} y={y - (1 - f) * 220} s={1 + (1 - f) * 0.4} o={f * 2} lift={1 - f} sym={sym} feel={feel ? feel(sym) : 'none'} glow={glow ? glow(sym) : 0} num={num ? num(sym) : 0} weight={weight} seed={i} />}
          </g>
        );
      }
      return <TopCard key={sym} t={t} x={x} y={y} sym={sym} o={o} feel={feel ? feel(sym) : 'none'} glow={glow ? glow(sym) : 0} num={num ? num(sym) : 0} weight={weight} seed={i} />;
    })}
  </g>
);
/** a glowing thread from one seat to another */
const Thread: React.FC<{t: number; a: [number, number]; b: [number, number]; p: number; c?: string}> = ({t, a, b, p, c = GOLD}) => {
  if (p <= 0) return null;
  const mx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.15,
    my = (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.15,
    d = `M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={c} strokeWidth={22} opacity={0.25} strokeDasharray="1400" strokeDashoffset={1400 * (1 - p)} />
      <path d={d} stroke={c} strokeWidth={8} strokeDasharray="1400" strokeDashoffset={1400 * (1 - p)} />
      <path d={d} stroke="#fff" strokeWidth={4} strokeDasharray="30 60" strokeDashoffset={-t * 120} opacity={p >= 1 ? 0.8 : 0} />
    </g>
  );
};

/* 6  So how do you describe a guest who has not arrived? ... Its oxide, E two O three. */
const S6: React.FC<T> = ({t}) => {
  const arr = wd(6, 'arrived'),
    look = wd(6, 'Look'),
    ab = wd(6, 'Above'),
    be = wd(6, 'below'),
    le = wd(6, 'left'),
    ri = wd(6, 'right'),
    eka = wd(6, 'Eka'),
    met = wd(6, 'metal'),
    five = wd(6, 'five'),
    low = wd(6, 'low'),
    ox = wd(6, 'oxide'),
    e2 = wd(6, 'E');
  const G = gridXY('Ga');
  const v = fly(t, [[L(6) - 0.4, 960, 510, 0.92], [arr - 0.3, 930, 530, 0.96], [look, 800, 640, 1.35], [ri + 0.2, 800, 650, 1.42], [wd(6, 'wrote') - 0.4, 860, 640, 1.38], [wd(6, 'wrote') + 0.6, 1080, 640, 1.4], [LE(6) + 0.7, 1090, 650, 1.44]]);
  const nb: [string, number][] = [['Al', ab], ['In', be], ['Zn', le], ['Ge', ri]];
  const near = ['Al', 'In', 'Zn', 'Ge', 'Ga'];
  const focus = pr(t, look - 0.2, look + 0.5);
  return (
    <g>
      <Paint />
      <Cloth t={t} v={v}>
        <Plan
          t={t}
          dim={(s) => (near.includes(s) ? 1 : 1 - focus * 0.55)}
          glow={(s) => {
            const n = nb.find((q) => q[0] === s);
            return s === 'Ga' ? 0.3 + 0.3 * sn(t, 0.9) * focus : n ? pr(t, n[1] - 0.1, n[1] + 0.2) * 0.7 : 0;
          }}
          feel={() => 'none'}
        />
        {nb.map(([s, a]) => (
          <Thread key={s} t={t} a={gridXY(s)} b={G} p={pr(t, a, a + 0.5)} />
        ))}
        {/* the other saved seat shrugs */}
        {t > ri - 0.1 && (
          <g opacity={1 - pr(t, eka + 0.6, eka + 1)}>
            <Bubble t={t} a={ri} x={gridXY('Ge')[0] - 20} y={gridXY('Ge')[1] - 175} s={40} tail={[20, 90]}>
              me? no idea!
            </Bubble>
          </g>
        )}
      </Cloth>
      {/* the prediction, written on the card */}
      <BigCard x={1440} y={560} w={680} h={760} s={pr(t, wd(6, 'wrote') - 0.3, wd(6, 'wrote') + 0.3, back)} rot={1.5 + sn(t, 5) * 0.8}>
        <text y={-290} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={58} fill={PLUM}>
          eka-aluminium
        </text>
        <path d="M-280 -260H280" stroke="#d9a93c" strokeWidth={4} />
        <g opacity={pr(t, met - 0.3, met)}>
          <Bead t={t} x={-220} y={-150} r={34} melt={0} />
          <text x={-150} y={-160} fontFamily={fontFamily} fontWeight={800} fontSize={58} fill={NAVY}>
            a metal
          </text>
        </g>
        <g opacity={pr(t, wd(6, 'Density') - 0.2, wd(6, 'Density') + 0.1)}>
          <text x={-260} y={-30} fontFamily={fontFamily} fontWeight={800} fontSize={50} fill="#8a5a1a">
            density
          </text>
          <text x={240} y={-24} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={84} fill={NAVY} opacity={pr(t, five - 0.1, five + 0.2)}>
            {t < wd(6, 'nine') - 0.1 ? '5.' : '5.9'}
          </text>
        </g>
        <g opacity={pr(t, low - 0.2, low + 0.1)}>
          <Thermo x={-225} y={140} s={0.55} level={mix(0.9, 0.25, pr(t, low, low + 0.8, eo))} />
          <text x={-150} y={90} fontFamily={fontFamily} fontWeight={800} fontSize={48} fill={NAVY}>
            low melting
          </text>
          <text x={-150} y={146} fontFamily={fontFamily} fontWeight={800} fontSize={48} fill={NAVY}>
            point
          </text>
        </g>
        <g opacity={pr(t, ox - 0.2, ox + 0.1)}>
          <text x={-260} y={270} fontFamily={fontFamily} fontWeight={800} fontSize={50} fill="#8a5a1a">
            oxide
          </text>
          <Formula x={240} y={280} s={88} f={t < e2 - 0.05 ? '' : t < wd(6, 'O') - 0.05 ? 'E2' : 'E2O3'} anchor="end" />
        </g>
      </BigCard>
      <Glints t={t} a={wd(6, 'nine')} x={1600} y={520} r={150} />
      <Pop t={t} a={L(6) + 0.2} b={look - 0.1} x={960} y={110} s={78} c="#fff" edge="#7a2a55">
        a guest nobody has met
      </Pop>
      {/* the four directions, on an ivory plate so that they never sit on the cards */}
      <g opacity={pr(t, ab - 0.2, ab) * (1 - pr(t, eka - 0.4, eka - 0.1))}>
        <rect x={440} y={962} width={1040} height={96} rx={48} fill="#fffaf0" stroke={GOLD} strokeWidth={5} opacity={0.95} />
      </g>
      {[['above', ab], ['below', be], ['left', le], ['right', ri]].map(([w, a], i) => (
        <Pop key={i} t={t} a={a as number} b={eka - 0.3} x={600 + i * 240} y={1010} s={60} c={GOLD}>
          {w as string}
        </Pop>
      ))}
    </g>
  );
};

/* 7  His fellow chemists smiled politely. Then, in 1875, a Frenchman, Monsieur Lecoq, found a new metal ... It melts in your hand. */
const S7: React.FC<T> = ({t}) => {
  const then = wd(7, 'Then'),
    fr = wd(7, 'Frenchman'),
    found = wd(7, 'found'),
    gal = wd(7, 'gallium'),
    france = wd(7, 'France'),
    melts = wd(7, 'melts');
  const quay = t < then + 0.2;
  const vq = fly(t, [[L(7) - 0.5, 900, 640, 1.1], [then + 0.3, 1080, 660, 1.16]]);
  const LX = 1240,
    k = 760 / 1420;
  const palm: [number, number] = [LX + (88 - 791 / 2) * k, 1050 - (1412 - 300) * k];
  const vl = fly(t, [[then, 1100, 560, 1.04], [found - 0.3, 1060, 560, 1.1], [found + 0.4, palm[0] + 120, palm[1] + 120, 1.55], [gal + 0.4, palm[0] + 160, palm[1] + 140, 1.5], [melts - 0.2, palm[0] + 40, palm[1] + 30, 2.3], [LE(7) + 0.7, palm[0] + 30, palm[1] + 30, 2.4]]);
  const walk = pr(t, then, fr + 0.4, eo);
  const melt = pr(t, melts, melts + 1.0, eio);
  return (
    <g>
      <Paint />
      {quay ? (
        <g>
          <Place id="quay" v={vq} d={0.6} />
          <Motes t={t} n={40} c="#ffffff" r={4} o={0.7} vx={-10} vy={30} />
          <Layer v={vq} d={1.2}>
            {[0, 1].map((i) => {
              const x = mix(260 + i * 330, 760 + i * 430, pr(t, L(7) - 0.3, then + 0.3, lin)),
                bob = Math.abs(sn(t, 0.55, i * 0.3)) * 22;
              const tip = pr(t, wd(7, 'smiled') + i * 0.25, wd(7, 'smiled') + 0.3 + i * 0.25, back) * (1 - pr(t, wd(7, 'politely') + 0.4 + i * 0.2, wd(7, 'politely') + 0.8 + i * 0.2));
              const gy = 700 - bob + i * 30;
              return (
                <g key={i}>
                  <Gent t={t} x={x} y={gy} s={1.15 - i * 0.12} tip={tip} c={i ? '#3a3050' : '#2a2438'} seed={i * 2} look={i ? -1 : 1} />
                  <Bubble t={t} a={i ? wd(7, 'politely') : wd(7, 'smiled')} b={then + 0.1} x={x + 30} y={gy - 300} tail={[0, 100]}>
                    {i ? 'Mm-hm.' : 'How nice.'}
                  </Bubble>
                </g>
              );
            })}
          </Layer>
        </g>
      ) : (
        <g>
          <Place id="lab" v={vl} d={0.7}>
            <Beams t={t} x={760} y={40} n={4} a={122} o={0.2} len={1100} w={80} />
          </Place>
          <Layer v={vl}>
            <ellipse cx={LX + 20} cy={1052} rx={190} ry={22} fill="#4a2a10" opacity={0.25} />
            <Man t={t} id="lecoq_show" x={mix(LX + 500, LX, walk)} y={1050 - Math.abs(Math.sin(walk * Math.PI * 4)) * 10 * (1 - walk)} gh={760} mood={t > melts + 0.4 ? 'shock' : t > found ? 'happy2' : 'calm'} lx={-0.8} ly={0.3} />
            {t > found - 0.2 && (
              <g>
                <Bead t={t} x={palm[0] + (mix(LX + 500, LX, walk) - LX)} y={palm[1] + 4} r={26 * popIn(t, found - 0.1)} melt={melt} />
                <Glints t={t} a={found} x={palm[0]} y={palm[1] - 30} r={90} />
              </g>
            )}
            {t > france - 0.4 && <Tricolour t={t} x={palm[0] - 190} y={palm[1] - 10} s={0.45 * popIn(t, france - 0.4)} />}
            {melt > 0 &&
              [0, 1].map((i) => {
                const q = ((t - melts) * 0.8 + i * 0.5) % 1;
                return <path key={i} d={`M${palm[0] - 30 + i * 50} ${palm[1] + 10}q4 ${20 + q * 40} 0 ${30 + q * 60}`} stroke="#c8d4e0" strokeWidth={8 * melt} strokeLinecap="round" opacity={(1 - q) * melt} fill="none" />;
              })}
          </Layer>
          <Pop t={t} a={then + 0.1} b={found - 0.2} x={760} y={170} s={110} c={GOLD}>
            1875
          </Pop>
          <Ribbon t={t} a={wd(7, 'Lecoq') - 0.2} b={gal - 0.2} x={760} y={960} s={40} sub="French chemist">
            Paul-Émile Lecoq de Boisbaudran
          </Ribbon>
          <Pop t={t} a={gal} b={melts - 0.1} x={560} y={150} s={100} c="#fff" edge={NEVA}>
            gallium
          </Pop>
          <Pop t={t} a={france} b={melts - 0.1} x={560} y={262} s={58} c="#fff" edge="#d8283a">
            Gallia = France
          </Pop>
          <Pop t={t} a={melts + 0.2} b={LE(7) + 0.6} x={850} y={140} s={84} c="#fff" edge={NEVA}>
            melts at 29.8 °C
          </Pop>
          <g opacity={pr(t, melts, melts + 0.4)}>
            <text x={1830} y={1040} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#fff" stroke={NAVY} strokeWidth={6} paintOrder="stroke">
              not to scale
            </text>
          </g>
        </g>
      )}
    </g>
  );
};


/* a split screen: two places side by side with a gold seam */
const Split: React.FC<{p: number; left: any; right: any}> = ({p, left, right}) => {
  const w = 960 * p;
  return (
    <g>
      <clipPath id="splL">
        <rect x={0} y={0} width={960 - (960 - w) * 0} height={1080} />
      </clipPath>
      <clipPath id="splR">
        <rect x={1920 - w} y={0} width={w} height={1080} />
      </clipPath>
      <g clipPath="url(#splL)">{left}</g>
      <g clipPath="url(#splR)">{right}</g>
      <rect x={1920 - w - 8} y={0} width={16} height={1080} fill="url(#eGoldH)" />
    </g>
  );
};
const GAUGE_LOW = 4.7; // the first, too low reading: only the needle shows it, never a number

/* 8  It fitted the chair under aluminium perfectly. Except one thing. Its density was too low ... You have measured it wrongly. */
const S8: React.FC<T> = ({t}) => {
  const fit = wd(8, 'fitted'),
    perf = wd(8, 'perfectly'),
    exc = wd(8, 'Except'),
    low = wd(8, 'low'),
    so = wd(8, 'So'),
    wrote = wd(8, 'wrote'),
    you = wd(8, 'You');
  const v = fly(t, [[L(8) - 0.4, 800, 640, 1.2], [perf, 770, 720, 1.5], [exc, 770, 730, 1.55]]);
  const stage = t < exc - 0.05 ? 0 : t < so ? 1 : 2;
  const vl = fly(t, [[exc - 0.3, 760, 560, 1.18], [low + 0.6, 790, 560, 1.3], [so, 820, 560, 1.26]]);
  const palm8 = at('lecoq_show', 1090, 1050, 760, 88, 300, true);
  const needle = kf(t, [[exc, 0], [wd(8, 'density'), 7.5], [low - 0.3, 3.8], [low, GAUGE_LOW + 0.3], [low + 0.4, GAUGE_LOW]], eio);
  const sp = pr(t, so - 0.1, so + 0.5, eo);
  const fly1 = pr(t, wrote, you - 0.1, eio),
    lx = mix(1640, 790, fly1),
    ly = mix(720, 470, fly1) - Math.sin(fly1 * Math.PI) * 330,
    open = pr(t, you - 0.15, you + 0.4, eo);
  const L1 = 300; // Lecoq on the left, facing right
  return (
    <g>
      <Paint />
      {stage === 0 && (
        <Cloth t={t} v={v}>
          <Plan t={t} filled={(s) => (s === 'Ga' ? pr(t, fit - 0.2, fit + 0.4, back) : 0)} glow={(s) => (s === 'Ga' ? 0.6 * pr(t, perf - 0.2, perf + 0.2) : s === 'Al' ? 0.4 * pr(t, wd(8, 'aluminium') - 0.2, wd(8, 'aluminium')) : 0)} feel={(s) => (s === 'Ga' ? 'happy' : 'none')} />
          <Glints t={t} a={perf} x={gridXY('Ga')[0]} y={gridXY('Ga')[1]} r={150} />
        </Cloth>
      )}
      {stage === 1 && (
        <g>
          <Place id="lab" v={vl} d={0.7} />
          <Layer v={vl}>
            <Gauge t={t} x={560} y={500} s={0.95} val={needle} mark={5.9} shake={t > low ? 0.4 : 0} />
            <ellipse cx={1100} cy={1052} rx={190} ry={22} fill="#4a2a10" opacity={0.25} />
            <Man t={t} id="lecoq_show" x={1090} y={1050} gh={760} flip mood={t > low ? 'happy2' : 'calm'} lx={-0.9} ly={-0.2} />
            <Bead t={t} x={palm8[0]} y={palm8[1] + 4} r={26} melt={0} />
          </Layer>
          <Pop t={t} a={low} b={so + 0.2} x={1000} y={130} s={110} c="#fff" edge="#d8283a">
            too low!
          </Pop>
        </g>
      )}
      {stage === 2 && (
        <g>
          <Split
            p={sp}
            left={
              <g>
                <Place id="lab" v={{cx: 760, cy: 560, z: 1.12}} d={1} />
                <Man t={t} id="lecoq_show" x={L1} y={1060} gh={780} flip mood={t > you + 0.3 ? 'shock' : 'happy2'} lx={0.8} ly={0.2} />
                <Bead t={t} x={L1 - (88 - 791 / 2) * (780 / 1420)} y={1060 - (1412 - 300) * (780 / 1420) + 4} r={24} melt={0} />
              </g>
            }
            right={
              <g>
                <Place id="study" v={{cx: 900, cy: 600, z: 1.1}} d={1} />
                <rect x={960} width={960} height={1080} fill="#fff1d6" opacity={0.2} />
                <Lectern x={1560} y={640} s={0.8} />
                <Man t={t} id="dmitri_write" x={1560 + (640 - 669 / 2) * (760 / 1420) - 8} y={1060} gh={760} flip mood={t > you ? 'sly' : 'calm'} lx={-0.8} ly={0.4} />
              </g>
            }
          />
          {t > wrote - 0.1 && (
            <Letter x={lx} y={ly + 60 * open} s={mix(0.5, 1.05, open)} open={open} rot={mix(-20, -3, fly1) + sn(t, 3) * 2}>
              <text y={-110} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={48} fill="#8a5a1a">
                density:
              </text>
              <text y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={130} fill="#b8243a">
                5.9 !
              </text>
              <path d="M-140 80Q0 60 150 84" stroke="#b8243a" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="320" strokeDashoffset={320 * (1 - pr(t, wd(8, 'wrongly') - 0.3, wd(8, 'wrongly') + 0.2))} />
              <text y={170} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={NAVY}>
                — D. Mendeleev
              </text>
            </Letter>
          )}
          <Pop t={t} a={wd(8, 'never')} b={wrote} x={1440} y={150} s={64} c="#fff" edge={PLUM}>
            never seen it
          </Pop>
          <Pop t={t} a={wd(8, 'holding')} b={you} x={480} y={150} s={64} c="#fff" edge={NEVA}>
            holding it
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 9  This is not how to make friends. I have the metal, said Monsieur Lecoq. You have a card ... Five point nine. */
const S9: React.FC<T> = ({t}) => {
  const ih = wd(9, 'I'),
    card = wd(9, 'card'),
    but = wd(9, 'But'),
    clean = wd(9, 'cleaned'),
    meas = wd(9, 'measured'),
    five = wd(9, 'Five');
  const A = t < but + 0.2;
  const va = fly(t, [[L(9) - 0.4, 960, 600, 1.05], [ih, 940, 560, 1.2], [card, 900, 560, 1.22], [but + 0.2, 880, 580, 1.15]]);
  const vb = fly(t, [[but + 0.2, 700, 620, 1.3], [clean + 0.4, 640, 600, 1.45], [meas - 0.2, 1000, 560, 1.3], [five + 0.2, 1080, 540, 1.45], [LE(9) + 0.7, 1090, 540, 1.5]]);
  const needle = kf(t, [[meas, GAUGE_LOW], [meas + 0.4, 8.6], [five - 0.2, 5.2], [wd(9, 'nine') - 0.1, 6.15], [wd(9, 'nine') + 0.4, 5.9]], eio);
  const hit = pr(t, wd(9, 'nine'), wd(9, 'nine') + 0.3) * (1 - pr(t, wd(9, 'nine') + 1, wd(9, 'nine') + 2));
  return (
    <g>
      <Paint />
      {A ? (
        <g>
          <Place id="lab" v={va} d={0.7}>
            <Beams t={t} x={760} y={40} n={4} a={122} o={0.2} len={1100} w={80} />
          </Place>
          <Layer v={va}>
            <ellipse cx={980} cy={1062} rx={200} ry={22} fill="#4a2a10" opacity={0.25} />
            <Man t={t} id="lecoq_huff" x={980} y={1060 - (t > ih && t < ih + 0.5 ? Math.sin(((t - ih) / 0.5) * Math.PI) * 30 : 0)} gh={800} mood={t > card ? 'sly' : t > ih ? 'shock' : 'worry'} lx={t > card ? -0.7 : 0} />
            {/* the bead he has, on the bench */}
            <g opacity={pr(t, ih + 0.3, ih + 0.6)}>
              <rect x={1300} y={680} width={150} height={16} rx={8} fill="url(#eGold)" stroke={INK} strokeWidth={3} />
              <Bead t={t} x={1375} y={682} r={30} melt={0} />
              <Glints t={t} a={wd(9, 'metal')} x={1375} y={640} r={90} />
            </g>
          </Layer>
          <Letter x={470} y={430} s={0.62} open={1} rot={-6 + sn(t, 3) * 2}>
            <text y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={130} fill="#b8243a">
              5.9 !
            </text>
          </Letter>
          <TentCard t={t} x={470} y={860 - pr(t, card - 0.3, card + 0.2, back) * 40} s={0.95 * popIn(t, card - 0.3)} text="eka-Al" feel="sly" seed={3} />
          <Heart t={t} a={L(9) + 0.4} x={470} y={170} />
          <Bubble t={t} a={wd(9, 'have')} b={but + 0.1} x={1380} y={290} s={80} tail={[-150, 130]}>
            {'     '}
          </Bubble>
          {t > wd(9, 'have') + 0.1 && t < but + 0.1 && <Bead t={t} x={1380} y={320} r={40} melt={0} />}
          <Bubble t={t} a={wd(9, 'You')} b={but + 0.1} x={1380} y={520} s={80} tail={[-170, 60]} c="#fff3d0">
            {'     '}
          </Bubble>
          {t > wd(9, 'You') + 0.1 && t < but + 0.1 && <TopCard t={t} x={1380} y={520} s={0.82} sym="?" weight={false} label="eka-Al" />}
        </g>
      ) : (
        <g>
          <Place id="lab" v={vb} d={0.7} />
          <Layer v={vb}>
            {/* washing the sample */}
            <g transform="translate(600 690)">
              <path d="M-60 0L-44 -170H44L60 0Z" fill="url(#eGlass)" stroke="#7aa8c8" strokeWidth={4} />
              <path d="M-56 -4L-46 -110H46L56 -4Z" fill="#8fd0f0" opacity={0.6} />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const q = (t * 1.2 + i / 6) % 1;
                return <circle key={i} cx={(rnd(i) - 0.5) * 70} cy={-10 - q * 100} r={5 + 4 * q} fill="#fff" opacity={(1 - q) * pr(t, clean - 0.2, clean + 0.2) * (1 - pr(t, meas, meas + 0.4))} />;
              })}
              {t < meas + 0.3 && <Bead t={t} x={mix(0, 480, pr(t, meas - 0.4, meas + 0.2, eio))} y={mix(-10, -200, pr(t, wd(9, 'sample'), wd(9, 'sample') + 0.5, back)) + pr(t, meas - 0.4, meas + 0.2, eio) * 200 - Math.sin(pr(t, meas - 0.4, meas + 0.2) * Math.PI) * 120} r={24} melt={0} />}
              {t > meas + 0.3 && <Bead t={t} x={480} y={0} r={24} melt={0} />}
              <Sparkles t={t} a={wd(9, 'sample')} x={0} y={-160} />
            </g>
            <Gauge t={t} x={1080} y={470} s={1} val={needle} mark={5.9} hit={hit} />
            <TentCard t={t} x={1400} y={690} s={0.9} text="eka-Al" sub="5.9" seed={3} wob={t > wd(9, 'nine') ? Math.sin((t - wd(9, 'nine')) * 14) * 6 * cl(1 - (t - wd(9, 'nine')) / 1.2) : 0} />
            <Glints t={t} a={wd(9, 'nine')} x={1400} y={600} r={120} />
            <Glints t={t} a={wd(9, 'nine') + 0.1} x={1080} y={330} r={160} />
          </Layer>
          <Man t={t} id="lecoq_show" x={360} y={1110} gh={640} flip mood={t > wd(9, 'nine') ? 'happy2' : 'worry'} lx={0.8} />
          <Pop t={t} a={five} b={LE(9) + 0.6} x={1250} y={150} s={110} c={GOLD}>
            5.9
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 10  The chairs filled. Scandium came from Sweden ... Germanium, from Germany ... Nobody smiled politely any more. */
const S10: React.FC<T> = ({t}) => {
  const filled = wd(10, 'filled'),
    sc = wd(10, 'Scandium'),
    swe = wd(10, 'Sweden'),
    ge = wd(10, 'Germanium'),
    ger = wd(10, 'Germany'),
    eka = wd(10, 'Eka'),
    d1 = wd(10, 'density'),
    f1 = wd(10, 'five'),
    o1 = wd(10, 'oxide'),
    ge2 = wd(10, 'Germanium', 2),
    f2 = wd(10, 'five', 2),
    g2 = wd(10, 'G'),
    nob = wd(10, 'Nobody');
  const A = t < ge - 0.1;
  const v = fly(t, [[L(10) - 0.4, 960, 500, 0.92], [sc - 0.3, 900, 580, 1.15], [swe + 0.6, 880, 620, 1.25], [ge, 900, 660, 1.3]]);
  const vt = fly(t, [[ge - 0.1, 1500, 360, 1.5], [ger + 0.4, 1300, 420, 1.25], [eka, 960, 560, 1.05], [nob, 960, 540, 1.04], [LE(10) + 0.7, 960, 600, 1.1]]);
  return (
    <g>
      <Paint />
      {A ? (
        <g>
          <Cloth t={t} v={v}>
            <Plan t={t} filled={(s) => (s === 'Ga' ? 1 : s === 'Sc' ? pr(t, sc - 0.1, sc + 0.4, back) : 0)} glow={(s) => (s === 'Sc' ? 0.6 * pr(t, swe, swe + 0.3) : s === 'Ga' ? 0.4 * pr(t, filled - 0.3, filled) : s === 'Ge' ? 0.5 * pr(t, wd(10, 'saved') - 0.3, wd(10, 'saved')) : 0)} feel={(s) => (s === 'Sc' || s === 'Ga' ? 'happy' : 'none')} />
            <Glints t={t} a={sc + 0.3} x={gridXY('Sc')[0]} y={gridXY('Sc')[1]} r={150} />
          </Cloth>
          {t > swe - 0.3 && <Stamp x={1450} y={330} s={1.05 * mix(1.8, 1, pr(t, swe - 0.3, swe, ei))} o={pr(t, swe - 0.3, swe - 0.1)} top="SVERIGE" mid="1879" c="#2a5aa8" />}
          <Pop t={t} a={L(10) + 0.2} b={sc - 0.2} x={960} y={120} s={90} c={GOLD}>
            the chairs fill
          </Pop>
          <g opacity={pr(t, sc - 0.1, sc + 0.1) * (1 - pr(t, ge - 0.4, ge - 0.2))}>
            <rect x={1260} y={452} width={380} height={96} rx={48} fill="#fffaf0" stroke="#2a5aa8" strokeWidth={5} />
          </g>
          <Pop t={t} a={sc} b={ge - 0.2} x={1450} y={500} s={66} c="#fff" edge="#2a5aa8">
            scandium
          </Pop>
        </g>
      ) : (
        <g>
          <Place id="town" v={vt} d={0.6} />
          <Motes t={t} n={24} c="#fffbe8" r={3} o={0.5} />
          {t > ger - 0.3 && t < eka + 0.3 && <Stamp x={1450} y={520} s={0.95 * mix(1.8, 1, pr(t, ger - 0.3, ger, ei))} o={pr(t, ger - 0.3, ger - 0.1) * (1 - pr(t, eka, eka + 0.3))} top="DEUTSCHLAND" mid="1886" c="#b8243a" />}
          <Pop t={t} a={ge} b={eka - 0.1} x={760} y={200} s={100} c="#fff" edge="#b8243a">
            germanium
          </Pop>
          {/* the card against the guest */}
          <BigCard x={560} y={560} w={640} h={520} s={pr(t, eka - 0.2, eka + 0.3, back) * (1 - pr(t, nob - 0.2, nob + 0.2, ei))} rot={-2 + sn(t, 5) * 0.8}>
            <text y={-180} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={56} fill={PLUM}>
              eka-silicon
            </text>
            <text y={-128} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={32} fill="#8a5a1a">
              predicted, 1871
            </text>
            <g opacity={pr(t, d1 - 0.2, d1 + 0.1)}>
              <text x={-250} y={0} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#8a5a1a">
                density
              </text>
              <text x={250} y={6} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={86} fill={NAVY} opacity={pr(t, f1, f1 + 0.4)}>
                5.5
              </text>
            </g>
            <g opacity={pr(t, o1 - 0.2, o1 + 0.1)}>
              <text x={-250} y={150} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#8a5a1a">
                oxide
              </text>
              <Formula x={250} y={160} s={86} f="EO2" anchor="end" />
            </g>
          </BigCard>
          <BigCard x={1360} y={560} w={640} h={520} s={pr(t, ge2 - 0.2, ge2 + 0.3, back) * (1 - pr(t, nob - 0.2, nob + 0.2, ei))} rot={2 + sn(t, 5.5) * 0.8}>
            <text y={-180} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={56} fill="#b8243a">
              germanium
            </text>
            <text y={-128} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={32} fill="#8a5a1a">
              found, 1886
            </text>
            <g>
              <text x={-250} y={0} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#8a5a1a">
                density
              </text>
              <text x={250} y={6} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={86} fill={NAVY} opacity={pr(t, f2, f2 + 0.4)}>
                5.36
              </text>
            </g>
            <g opacity={pr(t, g2 - 0.2, g2 + 0.1)}>
              <text x={-250} y={150} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#8a5a1a">
                oxide
              </text>
              <Formula x={250} y={160} s={86} f="GeO2" anchor="end" />
            </g>
          </BigCard>
          <Glints t={t} a={wd(10, 'six')} x={1500} y={560} r={160} />
          <Glints t={t} a={wd(10, 'two', 2) + 0.1} x={1500} y={720} r={160} />
          {t > nob - 0.15 && (
            <g>
              <Place id="quay" v={fly(t, [[nob - 0.2, 1000, 600, 1.2], [LE(10) + 0.7, 960, 560, 1.08]])} d={0.6} />
              <Motes t={t} n={40} c="#ffffff" r={4} o={0.7} vx={-10} vy={30} />
            </g>
          )}
          {/* the polite hats are back, and fly */}
          {t > nob - 0.15 &&
            [0, 1, 2].map((i) => {
              const d = t - nob - 0.2 - i * 0.15,
                q = cl(d / 1.3),
                gx = 520 + i * 440,
                gy = 560 + (i === 1 ? -30 : 0) + Math.abs(sn(t, 0.45, i * 0.2)) * -14;
              const y = gy - Math.sin(q * Math.PI * 0.85) * (420 + i * 60) - q * 80,
                x = gx + q * (i - 1) * 160;
              return (
                <g key={i} opacity={pr(t, nob - 0.15, nob + 0.1)}>
                  <Gent t={t} x={gx} y={gy} s={1.3} hat={false} grin={t > nob + 0.2 ? 1 : 0} seed={i} />
                  <g transform={`rotate(${q * 340 * (i % 2 ? -1 : 1)} ${x} ${y - 80})`}>
                    <TopHat x={x} y={d < 0 ? gy : y} s={1.3} c={['#2a2438', '#3a3050', '#4a2a40'][i]} />
                  </g>
                </g>
              );
            })}
          <Confetti t={t} a={nob + 0.1} x={960} y={420} n={80} v={1500} life={2.5} />
          <Pop t={t} a={nob + 0.2} b={LE(10) + 0.6} x={960} y={170} s={90} c={GOLD}>
            no more polite smiles
          </Pop>
        </g>
      )}
    </g>
  );
};


/* a heart that cracks: not how to make friends */
const Heart: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.3, back),
    c = pr(t, a + 0.6, a + 1.0, back);
  const half = (d: number) => (
    <g transform={`translate(${d * c * 26} ${c * 10}) rotate(${d * c * 12})`}>
      <path d={d < 0 ? 'M0 -40Q-30 -80 -60 -60Q-96 -30 -60 10Q-30 40 0 70L-12 30L8 0L-10 -20Z' : 'M0 -40Q30 -80 60 -60Q96 -30 60 10Q30 40 0 70L-12 30L8 0L-10 -20Z'} fill="#e8384a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + sn(t, 2) * 5}) scale(${p})`}>
      {half(-1)}
      {half(1)}
    </g>
  );
};

/* 11  Then came a guest nobody planned for. Argon ... Its whole quiet family needed a new column. */
const NOBLE = ['He', 'Ne', 'Ar', 'Kr', 'Xe'];
const S11: React.FC<T> = ({t}) => {
  const ar = wd(11, 'Argon'),
    reacts = wd(11, 'reacts'),
    room = wd(11, 'room'),
    pct = wd(11, 'percent'),
    fam = wd(11, 'family'),
    col = wd(11, 'column');
  const A = t < room - 0.4;
  const v = fly(t, [[L(11) - 0.4, 960, 560, 1.05], [ar, 1100, 520, 1.2], [reacts + 0.3, 1000, 560, 1.15], [room - 0.4, 1150, 480, 1.35], [pct, 1200, 460, 1.4], [fam - 0.4, 1250, 630, 1.0], [LE(11) + 0.7, 1260, 640, 1.02]]);
  const home = pr(t, room - 0.5, room, eio),
    toSeat = pr(t, col - 0.2, col + 0.6, eio);
  // the quiet family's chairs: a new column running back into the room, Xe nearest, He furthest
  const nobleSeat = (i: number): [number, number, number] => {
    const q = i / 4;
    return [mix(1290, 1730, q), mix(670, 1060, q), mix(0.42, 0.86, q)];
  };
  const [arX, arY, arS] = nobleSeat(2);
  const ax = mix(mix(mix(2100, 1080, pr(t, L(11) + 0.2, ar, eo)) + sn(t, 3.2) * 30, 1264, home), arX, toSeat),
    ay = mix(mix(520 + sn(t, 2.6, 0.2) * 24, 426, home), arY - 400 * arS - 40, toSeat);
  const grid = pr(t, room - 0.3, room + 0.4) * (1 - pr(t, fam - 0.5, fam - 0.1));
  return (
    <g>
      <Paint />
      <Place id="salon" v={v} d={0.55}>
        <Beams t={t} x={1350} y={120} n={5} a={118} o={0.22} len={1200} w={90} />
      </Place>
      <Motes t={t} n={60} c="#fff6d8" r={3.6} o={0.7} vx={8} vy={-6} />
      <Layer v={v}>
        {A && (
          <g>
            {['Na', 'Cl'].map((sym, i) => {
              const q = pr(t, reacts - 0.4 + i * 0.25, reacts + 0.2 + i * 0.25, back);
              return <TentCard key={sym} t={t} x={mix(-200, 700 + i * 200, q)} y={870 - Math.abs(sn(t, 0.5, i * 0.3)) * 40} s={1.1} sym={sym} feel={t > wd(11, 'nobody', 2) ? 'worry' : 'happy'} look={1} seed={i} />;
            })}
          </g>
        )}
        {/* one in every hundred bits of air is argon */}
        {grid > 0 && (
          <g opacity={grid}>
            {[...Array(100)].map((_, i) => {
              const gx = 880 + (i % 10) * 64 + sn(t, 2 + rnd(i), rnd(i * 3)) * 6,
                gy = 170 + Math.floor(i / 10) * 64 + sn(t, 2.4 + rnd(i * 2), rnd(i)) * 6;
              if (i === 46) return null;
              return <circle key={i} cx={gx} cy={gy} r={16} fill={i % 5 === 1 ? '#ffd0d8' : '#cfe6ff'} stroke="#6a8ab8" strokeWidth={3} />;
            })}
          </g>
        )}
        {/* the quiet family takes a new column */}
        <path d="M1240 520L1430 520L1900 1100L1520 1100Z" fill="#fff6c8" fillOpacity={0.25 * pr(t, col - 0.3, col)} stroke={GOLD} strokeWidth={7} strokeDasharray="22 14" strokeLinejoin="round" opacity={pr(t, col - 0.3, col)} />
        {NOBLE.map((sym, i) => {
          // chairs slide in one after another, from the back of the room to the front
          const q = pr(t, fam - 0.3 + i * 0.22, fam + 0.3 + i * 0.22, back),
            [x, y, k] = nobleSeat(i);
          return (
            <g key={sym} opacity={cl(q * 2)} transform={`translate(${(1 - q) * 500} 0)`}>
              <Chair x={x} y={y} s={k} />
              <TentCard t={t} x={x} y={y - 150 * k} s={k * 1.35} sym={sym} feel="sleep" seed={i} />
            </g>
          );
        })}
        <Argon t={t} x={ax} y={ay} r={A ? 96 : mix(30, 40, toSeat)} look={A && t > reacts ? 1 : -0.3} mood={A && t > reacts ? 'sly' : t > col + 0.4 ? 'happy' : 'calm'} label={A} />
      </Layer>
      <Pop t={t} a={ar} b={room - 0.4} x={760} y={200} s={110} c="#fff" edge="#6a4cc0">
        argon
      </Pop>
      <Pop t={t} a={pct - 0.3} b={fam - 0.4} x={700} y={900} s={76} c="#fff" edge="#6a4cc0">
        almost 1 in 100
      </Pop>
      <Pop t={t} a={col} b={LE(11) + 0.6} x={760} y={180} s={96} c={GOLD}>
        a new column
      </Pop>
    </g>
  );
};

/* 12  Even his mistakes were brave. Tellurium is heavier than iodine ... They were not. */
const S12: React.FC<T> = ({t}) => {
  const te = wd(12, 'Tellurium'),
    heav = wd(12, 'heavier'),
    io2 = wd(12, 'iodine', 2),
    chl = wd(12, 'chlorine'),
    seat = wd(12, 'seated'),
    any = wd(12, 'anyway'),
    sc = wd(12, 'scales'),
    they = wd(12, 'They'),
    not = wd(12, 'not');
  const v = fly(t, [[L(12) - 0.4, 880, 620, 1.12], [heav, 930, 620, 1.2], [chl, 960, 590, 1.22], [seat - 0.3, 880, 640, 1.12], [any + 0.3, 880, 660, 1.18], [they, 950, 640, 1.24], [LE(12) + 0.7, 960, 640, 1.28]]);
  const tilt = pr(t, heav - 0.2, heav + 0.6, back);
  const hopI = pr(t, seat + 0.1, seat + 0.7, eio),
    hopT = pr(t, wd(12, 'after') - 0.2, wd(12, 'after') + 0.4, eio);
  const g = (tilt * (1 + 0.5 * hopI) * (1 - hopT) * 12 * Math.PI) / 180,
    BX = 1320,
    BY = 980,
    S = 1.05,
    panL: [number, number] = [BX - Math.cos(g) * 230 * S, BY + (Math.sin(g) * 230 - 330 + 150) * S],
    panR: [number, number] = [BX + Math.cos(g) * 230 * S, BY + (-Math.sin(g) * 230 - 330 + 150) * S];
  const chairT: [number, number] = [560, 905],
    chairI: [number, number] = [820, 905];
  const point = t > seat - 0.2 && t < sc - 0.1;
  return (
    <g>
      <Paint />
      <Place id="hall" v={{...v, cx: v.cx + 200}} d={0.45} />
      <Layer v={v}>
        {[chairT, chairI].map((c, i) => (
          <g key={i} opacity={pr(t, seat - 0.4, seat)}>
            <Chair x={c[0]} y={1040} s={0.9} />
            <g transform={`translate(${c[0]} ${1040 - 290})`}>
              <rect x={-44} y={-26} width={88} height={52} rx={10} fill="url(#eGold)" stroke={INK} strokeWidth={3} />
              <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={NAVY}>
                {i ? 'Cl' : 'S'}
              </text>
            </g>
          </g>
        ))}
        <Balance t={t} x={BX} y={BY} s={S} tilt={tilt * (1 + 0.5 * hopI) * (1 - hopT)} mood={t > they ? 'sly' : t > sc ? 'sour' : t > heav ? 'happy' : 'calm'} lx={t > they ? -0.6 : 0} />
        <TentCard t={t} x={mix(panL[0], chairT[0], hopT)} y={mix(panL[1], chairT[1] - 20, hopT) - Math.sin(hopT * Math.PI) * 200} s={0.95} text="Te" sub="127.6" seed={1} feel={hopT > 0 && hopT < 1 ? 'shock' : 'none'} />
        <TentCard t={t} x={mix(panR[0], chairI[0], hopI)} y={mix(panR[1], chairI[1] - 20, hopI) - Math.sin(hopI * Math.PI) * 260} s={0.95} text="I" sub="126.9" seed={2} feel={hopI > 0 && hopI < 1 ? 'shock' : t > chl - 0.3 && t < seat ? 'happy' : 'none'} />
        {t > chl - 0.4 && t < seat + 0.3 && (
          <g opacity={pr(t, chl - 0.4, chl) * (1 - pr(t, seat - 0.1, seat + 0.3))}>
            <TentCard t={t} x={panR[0] + 60} y={panR[1] - 260} s={0.6} sym="Cl" feel="happy" seed={5} />
            <Thread t={t} a={[panR[0] + 60, panR[1] - 300]} b={[panR[0], panR[1] - 120]} p={pr(t, chl - 0.2, chl + 0.3)} c="#9ccc40" />
          </g>
        )}
      </Layer>
      <Layer v={v} d={1.1}>
        {point ? (
          <Man t={t} id="dmitri_point" x={300} y={1120} gh={760} mood="sly" lx={0.8} />
        ) : (
          <Man t={t} id="dmitri_doubt" x={400} y={1120} gh={760} mood={t > not ? 'worry' : t > sc ? 'sly' : 'calm'} lx={t > sc ? 0.7 : 0.3} />
        )}
      </Layer>
      <Pop t={t} a={L(12) + 0.2} b={te - 0.1} x={960} y={150} s={84} c="#fff" edge={PLUM}>
        brave mistakes
      </Pop>
      <Pop t={t} a={heav} b={seat - 0.3} x={1320} y={150} s={76} c={GOLD}>
        Te is heavier
      </Pop>
      <Pop t={t} a={any} b={they - 0.1} x={640} y={170} s={80} c="#fff" edge={PLUM}>
        Te, then I
      </Pop>
      <Pop t={t} a={they} b={LE(12) + 0.6} x={1250} y={160} s={80} c="#fff" edge="#d8283a">
        127.6 is more
      </Pop>
    </g>
  );
};

/* 13  The answer came in 1913. Henry Moseley showed ... atomic number ... That is the modern periodic law. */
const S13: React.FC<T> = ({t}) => {
  const y13 = wd(13, 'thirteen'),
    hen = wd(13, 'Henry'),
    num = wd(13, 'number'),
    at = wd(13, 'atomic'),
    io = wd(13, 'iodine'),
    falls = wd(13, 'falls'),
    mod = wd(13, 'modern');
  const v = fly(t, [[L(13) - 0.4, 760, 420, 1.3], [hen, 900, 500, 1.15], [num - 0.2, 960, 560, 1.02], [at + 0.5, 1150, 800, 1.35], [io - 0.3, 1430, 890, 1.62], [falls + 0.8, 1440, 880, 1.66], [mod - 0.3, 960, 610, 1.0], [LE(13) + 0.7, 960, 600, 1.02]]);
  const wave = (s: string) => {
    const z = EL[s][1];
    return pr(t, num - 0.2 + z * 0.03, num + 0.2 + z * 0.03, lin);
  };
  const [tx, ty] = gridXY('Te'),
    [ix, iy] = gridXY('I');
  return (
    <g>
      <Paint />
      <Cloth t={t} v={v}>
        {/* Moseley's X-rays read every guest, row by row */}
        {t > hen - 0.3 && t < num + 0.6 && (
          <g opacity={pr(t, hen - 0.3, hen) * (1 - pr(t, num + 0.1, num + 0.6))} style={{mixBlendMode: 'screen'}}>
            <rect x={200} y={mix(80, 1000, pr(t, hen, num, lin)) - 50} width={1500} height={100} rx={50} fill="#bfe8ff" opacity={0.7} />
            <rect x={200} y={mix(80, 1000, pr(t, hen, num, lin)) - 8} width={1500} height={16} rx={8} fill="#ffffff" />
          </g>
        )}
        <Plan t={t} filled={() => 1} num={wave} weight={t < at + 0.6} glow={(s) => (s === 'Te' || s === 'I' ? 0.6 * pr(t, io - 0.3, io) : 0)} feel={(s) => (s === 'I' && t > falls ? 'happy' : 'none')} />
        <g opacity={pr(t, falls - 0.2, falls + 0.3) * (1 - pr(t, mod - 0.5, mod - 0.1))}>
          <path d={`M${tx} ${ty + 70}Q${(tx + ix) / 2} ${ty + 140} ${ix - 10} ${iy + 74}`} stroke={ROSE} strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d={`M${ix - 40} ${iy + 92}l28 -16l4 30`} stroke={ROSE} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={(tx + ix) / 2} y={ty + 190} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={50} fill={ROSE} stroke="#fff" strokeWidth={10} paintOrder="stroke">
            52, then 53
          </text>
        </g>
        <Glints t={t} a={falls + 0.2} x={ix} y={iy} r={140} />
      </Cloth>
      <Pop t={t} a={y13 - 0.3} b={hen - 0.15} x={960} y={130} s={110} c={GOLD}>
        1913
      </Pop>
      <Ribbon t={t} a={hen + 0.05} b={num - 0.2} x={960} y={130} s={46}>
        Henry Moseley
      </Ribbon>
      <Pop t={t} a={at} b={io - 0.4} x={960} y={1000} s={92} c="#fff" edge={ROSE}>
        atomic number
      </Pop>
      <g opacity={pr(t, mod - 0.05, mod + 0.2)}>
        <rect x={420} y={968} width={1080} height={96} rx={48} fill="#fffaf0" stroke={GOLD} strokeWidth={6} opacity={0.92} />
      </g>
      <Pop t={t} a={mod} b={LE(13) + 0.6} x={960} y={1016} s={66} c={NAVY} edge="#fffaf0">
        modern periodic law
      </Pop>
    </g>
  );
};

/* 14  Today there are a hundred and eighteen chairs ... Element one hundred and one is called mendelevium. */
const S14: React.FC<T> = ({t}) => {
  const hund = wd(14, 'hundred'),
    every = wd(14, 'every'),
    nine = wd(14, 'nineteen'),
    saved = wd(14, 'saved'),
    el = wd(14, 'Element'),
    md = wd(14, 'mendelevium');
  const CELL = 60,
    X0 = 410,
    Y0 = 150;
  const mdXY: [number, number] = [X0 + 15 * CELL + CELL / 2, Y0 + (9 - 0.6) * CELL * 1.18 + CELL / 2];
  const v = fly(t, [[L(14) - 0.4, 700, 400, 1.55], [hund, 760, 420, 1.45], [every - 0.2, 960, 520, 1.12], [nine - 0.3, 960, 540, 1.08], [saved - 0.3, mdXY[0], mdXY[1], 1.9], [el + 0.4, mdXY[0], mdXY[1] + 20, 2.0], [md - 0.6, 1180, 640, 1.22], [LE(14) + 2, 1150, 620, 1.16], [LE(14) + 7, 1130, 610, 1.2]]);
  const taken = (z: number) => pr(t, hund - 0.6 + z * 0.019, hund - 0.3 + z * 0.019);
  const ghost = pr(t, md - 0.4, md + 0.8);
  return (
    <g>
      <Paint />
      <Place id="school" v={v} d={0.5}>
        <Beams t={t} x={160} y={200} n={3} a={40} o={0.16} len={900} w={80} />
      </Place>
      <Layer v={v}>
        <rect x={X0 - 40} y={Y0 - 40} width={18 * CELL + 80} height={CELL * 1.18 * 9.6 + 60} rx={24} fill="#fffaf0" stroke="#d9a93c" strokeWidth={6} opacity={0.85} />
        <WallTable t={t} x={X0} y={Y0} cell={CELL} taken={taken} hi={t > saved - 0.3 ? 101 : 0} hiGlow={pr(t, saved, saved + 0.4)} />
        <Glints t={t} a={saved + 0.2} x={mdXY[0]} y={mdXY[1]} r={90} />
        <g opacity={pr(t, el, el + 0.4)}>
          <TopCard t={t} x={mdXY[0] + 10} y={mdXY[1] - 140} s={0.85} sym="Md" weight={false} top="101" glow={0.5 + 0.2 * sn(t, 0.9)} />
          <path d={`M${mdXY[0]} ${mdXY[1] - 86}V${mdXY[1] - 30}`} stroke={GOLD} strokeWidth={6} />
        </g>
        {ghost > 0 && (
          <g>
            <Glow x={1730} y={760} r={420} c="#fff3c0" o={ghost * 0.9} />
            <Man t={t} id="dmitri_host" x={1730} y={1075} gh={640} o={ghost} mood="happy2" lx={-0.5} ly={-0.4} a={sn(t, 3) * 1} />
          </g>
        )}
      </Layer>
      <Motes t={t} n={30} c="#fff6d8" r={3.4} o={0.6} />
      <Pop t={t} a={hund + 0.2} b={every - 0.1} x={960} y={1000} s={100} c={GOLD}>
        118 chairs
      </Pop>
      <Pop t={t} a={every} b={nine - 0.2} x={960} y={1000} s={100} c={GOLD}>
        every one taken
      </Pop>
      <Pop t={t} a={nine} b={el - 0.1} x={960} y={990} s={110} c={GOLD}>
        1955
      </Pop>
      <Pop t={t} a={md} b={LE(14) + 2} x={720} y={960} s={96} c="#fff" edge={PLUM}>
        mendelevium
      </Pop>
      <Confetti t={t} a={md + 0.2} x={1300} y={420} n={90} v={1600} life={3} />
      <Recap
        t={t}
        a={LE(14) + 2.1}
        rows={['1869: seated by atomic weight', 'Alike elements share a column: periodic', 'Gaps predicted gallium and germanium', 'Modern periodic law: by atomic number']}
      />
    </g>
  );
};

void [Hall, back, cl, ei, eo, kf, knock, mix, proj, rnd, lin, Glints];

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fff2c0', 960, 540]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#e0607e', 960, 540]},
  {C: S4, k: 'zoom'},
  {C: S5, from: ['#fff2c0', 960, 540]},
  {C: S6, from: ['#ffd23a', 1300, 470]},
  {C: S7, from: ['#fff6e0', 1240, 560]},
  {C: S8, from: ['#3c7fb8', 960, 540]},
  {C: S9, k: 'zoom'},
  {C: S10, from: ['#ffd23a', 1300, 400]},
  {C: S11, from: ['#d6c4ff', 1180, 460]},
  {C: S12, from: ['#fff2c0', 1300, 640]},
  {C: S13, from: ['#e0607e', 960, 540]},
  {C: S14, from: ['#ffd23a', 960, 540]},
];
