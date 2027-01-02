// "Why Did the Dinner Stay on the Table?"  One scene per line of script.txt.
import React from 'react';
import {L, LE, Layer, Motes, Place, Poof, Pop, Recap, Roll, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Actor, Bench, Burst, ChairArm, Mango, Paper, Peacock, Bubble, Bulbs, Bus, Candle, Car, Clock, Doors, Force, Glass, Glints, Glow, Jug, NAVY, PURPLE, Paint, Places, Plate, ROSE, ROYAL, Ring, Ruler, SAFFRON, Sail, SideTable, TABLE, Table, Trolley, Word, at, popIn, type PlateFace} from './cast';

type T = {t: number};
const lin = (x: number) => x;
const W = (l: number, w: string, n = 1) => wd(l, w, n);

/* ---------- the terrace and its banquet table, shared by scenes 0, 11, 12 and 14 ---------- */
const TY = 800, // front edge of the table top
  TX0 = -700,
  TX1 = 1500,
  JX = 660; // where the jug stood
const LANTERNS: [number, number][] = [
  [305, 262],
  [622, 290],
  [1293, 290],
  [1615, 255],
];
const Terrace: React.FC<{t: number; v: View; dusk?: number; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="terrace" v={v} d={0.4}>
      {LANTERNS.map(([x, y], i) => (
        <Glow key={i} x={x} y={y} r={90 + 10 * sn(t, 1.7, i * 0.3)} c="#ffd27a" o={0.8} />
      ))}
      <Bulbs t={t} a={[560, 60]} b={[1260, 60]} sag={22} n={10} />
      <rect x={720} y={560} width={480} height={20} fill="#fff4c8" opacity={0.25 + 0.1 * sn(t, 2.3)} />
    </Place>
    <Layer v={v} d={0.4}>
      <Motes t={t} n={28} c="#ffe6a8" o={0.55} r={3.4} />
    </Layer>
    {children}
  </g>
);

/* ===== 0  Nothing on Mr Bhandari's dinner table moves ... kicks over the beetroot juice. ===== */
const S0: React.FC<T> = ({t}) => {
  const then = W(0, 'Then'),
    pea = W(0, 'peacock'),
    kick = W(0, 'kicks'),
    beet = W(0, 'beetroot'),
    eight = W(0, 'eight'),
    forty = W(0, 'Forty');
  const shot = t < then - 0.05 ? 0 : t < pea - 0.15 ? 1 : t < beet + 0.15 ? 2 : 3;
  const px = mix(JX - 820, JX - 60, pr(t, pea - 0.5, kick, lin)) + Math.max(0, t - kick) * 260;
  const step = (t * 2.2) % 1,
    bob = Math.abs(Math.sin(step * Math.PI)) * 6;
  const tip = t < kick ? 0 : 95 * pr(t, kick, kick + 0.35, back);
  const stain = pr(t, kick + 0.25, kick + 2.6, eo);
  let v: View;
  if (shot === 0) v = fly(t, [[0, 330, 720, 2.5], [W(0, 'table'), 360, 712, 2.32], [W(0, 'moves') + 0.9, 760, 640, 1.3], [forty, 1150, 620, 1.28], [then, 1480, 560, 1.55]]);
  else if (shot === 1) v = fly(t, [[then, 300, 650, 2.6], [pea, 340, 640, 2.75]]);
  else if (shot === 2) v = knock(fly(t, [[pea - 0.15, px + 160, 640, 1.75], [kick, JX + 80, 650, 1.7], [beet, JX + 120, 650, 1.55]], 0.5), t, kick + 0.1, 14);
  else v = fly(t, [[beet + 0.15, 1640, 560, 1.7], [LE(0) + 0.8, 1660, 540, 2.0]]);
  const lineOk = pr(t, W(0, 'moves') - 0.1, W(0, 'moves') + 0.6) * (1 - pr(t, forty, forty + 0.5));
  const jy = TY - TABLE.TD * 0.5;
  // where the mouth of the jug is once it has fallen
  const g = (tip * Math.PI) / 180,
    mxp = JX + 27 + (-27 * Math.cos(g) + 81 * Math.sin(g)),
    myp = jy + (-27 * Math.sin(g) - 81 * Math.cos(g));
  return (
    <g>
      <Paint />
      <Terrace t={t} v={v} />
      <Layer v={v}>
        <Actor t={t} id={shot === 3 ? 'bhandari_horror' : 'bhandari_proud'} x={1700} y={1046} h={610} look={shot === 3 ? 'shock' : 'calm'} lx={shot === 3 ? -0.8 : t > forty ? sn(t, 2.2) * 0.9 : 0} still={t > forty - 1 && t < then} />
        <Table t={t} x0={TX0} x1={TX1} y={TY} st={{stain, sx: JX}}>
          <Places
            t={t}
            x0={TX0}
            x1={TX1}
            y={TY}
            candles={340}
            mid={
              <g>
                <Clock x={320} y={jy + 8} s={96} m={t < eight ? 49 : 49 + pr(t, eight, eight + 0.15, back)} shake={t > eight && t < eight + 0.3 ? sn(t, 0.08) * 4 : 0} />
                <Jug x={JX} y={jy + 6} s={90} tip={tip} />
                {tip > 30 && <ellipse cx={mxp} cy={jy + 4} rx={30 + 50 * stain} ry={10 + 6 * stain} fill="url(#cJuice)" />}
                {t > pea - 0.6 && (
                  <g transform={`translate(0 ${-bob}) rotate(${sn(t, 0.45) * 2} ${px} ${jy + 4})`}>
                    <Actor t={t} id="peacock_strut" x={px} y={jy + 6} h={610} shadow={0.18} />
                  </g>
                )}
                <Poof t={t} a={kick + 0.25} x={mxp + 20} y={myp} r={70} n={8} c="#c2337f" />
              </g>
            }
          />
        </Table>
        {/* the line he lays the plates along */}
        {lineOk > 0 && <path d={`M${TX0} ${TY - 24}H${TX0 + (TX1 - TX0) * lineOk}`} stroke="#ffcf3a" strokeWidth={4} strokeDasharray="14 12" opacity={0.9} />}
        <Glints t={t} pts={[...Array(10)].map((_, i) => [-450 + i * 190, TY - 34] as [number, number])} r={18} />
        {shot === 3 && [-1, 1].map((d) => <path key={d} d={`M${1700 + d * 150} 380l${d * 50} -40M${1700 + d * 170} 440l${d * 60} -6M${1700 + d * 150} 500l${d * 50} 30`} stroke={ROSE} strokeWidth={8} strokeLinecap="round" opacity={pr(t, beet + 0.2, beet + 0.4)} />)}
      </Layer>
    </g>
  );
};

/* ===== 1  A hundred plates ... without touching a plate? (looking down the whole table) ===== */
const S1: React.FC<T> = ({t}) => {
  const pl = W(1, 'plates'),
    gl = W(1, 'glasses'),
    tw = W(1, 'Twelve'),
    pu = W(1, 'purple'),
    ma = W(1, 'Maharani'),
    ei8 = W(1, 'eight'),
    so = W(1, 'So'),
    q = W(1, 'touching');
  const hc = kf(t, [[L(1), 0.28], [tw, 0.4], [ma, 0.55], [ma + 2.6, 0.42], [LE(1) + 1, 0.48]]),
    zc = kf(t, [[ma - 0.2, 0], [so + 0.4, 25.5], [LE(1) + 1, 26.2]]),
    cu = sn(t, 9) * 0.05,
    F = 1250,
    H0 = 600;
  const pj = (u: number, z: number, h = 0): [number, number, number] => {
    const zz = z - zc;
    return [960 + ((u - cu) * F) / zz, H0 + ((hc + h) * F) / zz, F / zz];
  };
  const v = fly(t, [[L(1), 960, 520, 1.12], [LE(1), 960, 520, 1.2]], 0.4);
  const N = 50,
    ZF = 32;
  const zMin = zc + 0.55;
  const items: {z: number; el: any}[] = [];
  for (let i = 0; i < N; i++) {
    const z = 1.3 + i * 0.6;
    if (z < zMin) continue;
    [-1, 1].forEach((d) => {
      const a = pl - 0.25 + i * 0.025,
        p = popIn(t, a, 0.3),
        [x, y, k] = pj(d * 0.36, z),
        ga = gl - 0.2 + i * 0.022,
        gp = popIn(t, ga, 0.3),
        [gx, gy, gk] = pj(d * 0.17, z + 0.2);
      if (p > 0) items.push({z, el: <Plate key={`p${i}${d}`} x={x} y={y} s={0.27 * k * p} tilt={cl(hc / (z - zc) + 0.05, 0.05, 0.9)} />});
      if (gp > 0) items.push({z: z + 0.2, el: <Glass key={`g${i}${d}`} x={gx} y={gy} s={0.2 * gk * gp} />});
    });
  }
  for (let j = 0; j < 12; j++) {
    const z = 1.9 + j * 2.5;
    if (z < zMin) continue;
    const p = popIn(t, tw + j * 0.11, 0.3),
      [x, y, k] = pj(0, z);
    if (p > 0) items.push({z, el: <Candle key={`c${j}`} t={t} x={x} y={y} s={0.34 * k * p} lit={pr(t, tw + j * 0.11 + 0.25, tw + j * 0.11 + 0.45)} seed={j} />});
  }
  items.sort((a, b) => b.z - a.z);
  // the table: cloth top and the drapes down its sides
  const z0 = Math.max(zMin - 0.3, 0.6),
    corners = [pj(-0.62, z0), pj(0.62, z0), pj(0.62, ZF), pj(-0.62, ZF)],
    drop = (u: number) => [pj(u, z0), pj(u, ZF), pj(u, ZF, 0.42), pj(u, z0, 0.42)];
  const pts = (a: [number, number, number][]) => a.map((p) => `${p[0]},${p[1]}`).join(' ');
  const rv = pr(t, pu - 0.1, pu + 1.6, eo);
  let river = '';
  if (rv > 0) {
    const zEnd = mix(z0, ZF - 0.3, rv),
      L1: string[] = [],
      L2: string[] = [];
    for (let z = z0; z <= zEnd; z += 0.25) {
      const w = 0.07 + 0.02 * Math.sin(z * 1.7),
        wob = 0.03 * Math.sin(z * 0.9);
      const a = pj(wob - w, z),
        b = pj(wob + w, z);
      L1.push(`${a[0]},${a[1]}`);
      L2.unshift(`${b[0]},${b[1]}`);
    }
    river = [...L1, ...L2].join(' ');
  }
  const [cx, cy, ck] = pj(0, ZF + 0.6);
  const glow = pr(t, ei8 - 0.2, ei8 + 0.4);
  const counter = (a: number, b: number, n: number) => (t > a && t < b ? Math.round(n * pr(t, a, a + 0.6, lin)) : null);
  const c1 = counter(pl - 0.4, gl - 0.3, 100),
    c2 = counter(gl - 0.3, tw - 0.2, 100),
    c3 = counter(tw - 0.2, pu - 0.3, 12);
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={0.6}>
        {LANTERNS.map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={90 + 10 * sn(t, 1.7, i * 0.3)} c="#ffd27a" o={0.8} />
        ))}
      </Place>
      <polygon points={pts(drop(-0.62) as any)} fill="#e7ddd0" stroke="#bfae98" strokeWidth={2} />
      <polygon points={pts(drop(0.62) as any)} fill="#efe6da" stroke="#bfae98" strokeWidth={2} />
      <polygon points={pts([pj(-0.62, ZF), pj(0.62, ZF), pj(0.62, ZF, 0.42), pj(-0.62, ZF, 0.42)])} fill="#e2d6c6" />
      <polygon points={pts(corners)} fill="url(#cClothTop)" stroke="#bfae98" strokeWidth={2} />
      {river && <polygon points={river} fill="url(#cJuice)" opacity=".92" />}
      {/* the Maharani's chair at the far end */}
      <g transform={`translate(${cx} ${cy}) scale(${ck / 900})`}>
        <Glow x={0} y={-500} r={700} c="#ffe29a" o={0.4 + 0.5 * glow} />
        <path d="M-260 0V-560Q-260 -820 0 -880Q260 -820 260 -560V0Z" fill="url(#cGold)" stroke={NAVY} strokeWidth={14} />
        <path d="M-180 -120V-540Q-180 -720 0 -760Q180 -720 180 -540V-120Z" fill={ROSE} stroke={NAVY} strokeWidth={10} />
        <path d="M-90 -880L-60 -980L0 -920L60 -980L90 -880Z" fill="url(#cGold)" stroke={NAVY} strokeWidth={10} />
      </g>
      {items.map((it) => it.el)}
      <Glints t={t} pts={[pj(-0.36, 2)[0] + 20, pj(0.36, 3.1)[0] - 10].map((x, i) => [x, pj(0, 2 + i)[1] - 20] as [number, number])} r={22} />
      {c1 !== null && <Word x={960} y={190} s={110} c={SAFFRON}>{`${c1} plate${c1 === 1 ? '' : 's'}`}</Word>}
      {c2 !== null && <Word x={960} y={190} s={110} c={ROYAL}>{`${c2} glass${c2 === 1 ? '' : 'es'}`}</Word>}
      {c3 !== null && <Word x={960} y={190} s={110} c="#7a8391">{`${c3} candlestick${c3 === 1 ? '' : 's'}`}</Word>}
      {t > ma - 0.3 && t < q + 0.2 && (
        <g transform={`translate(1600 ${270}) scale(${popIn(t, ma - 0.3) * (1 - pr(t, q - 0.1, q + 0.2))})`}>
          <circle r={165} fill="#fff8ea" stroke={NAVY} strokeWidth={6} />
          <Clock x={0} y={112} s={200} m={t < ei8 ? 49.6 : 50} shake={t > ei8 && t < ei8 + 0.3 ? sn(t, 0.08) * 5 : 0} />
        </g>
      )}
      <Pop t={t} a={q - 0.1} x={960} y={270} s={330} c="#fff" edge={PURPLE}>
        ?
      </Pop>
    </g>
  );
};

/* ===== 2  His granddaughter Tara is fourteen ... Absolutely not. (the hall) ===== */
const S2: React.FC<T> = ({t}) => {
  const four = W(2, 'fourteen'),
    pull = W(2, 'pull'),
    looks = W(2, 'looks'),
    pea = W(2, 'peacock'),
    abs = W(2, 'Absolutely');
  const close = t > looks - 0.1;
  const walk = pr(t, L(2) - 0.3, four + 0.4, eio),
    tx = mix(960, 1300, walk),
    ty = mix(830, 1035, walk),
    th = mix(330, 700, walk),
    tb = walk < 1 ? Math.abs(Math.sin(t * 7)) * 10 * (1 - walk * 0.5) : 0;
  const v = close
    ? fly(t, [[looks - 0.1, 600, 520, 1.9], [abs, 560, 470, 2.3], [LE(2) + 0.6, 560, 450, 2.4]])
    : fly(t, [[L(2) - 0.4, 960, 600, 1.05], [four, 1040, 620, 1.12], [looks, 980, 560, 1.18]]);
  const snuff = abs + 0.15,
    lit = t < snuff ? 1 : 1 - pr(t, snuff, snuff + 0.2);
  const [hx, hy] = at('tara_explain', tx, ty, th, 80, 300);
  return (
    <g>
      <Paint />
      <Place id="hall" v={v} d={0.4}>
        {[[640, 230], [440, 380], [1450, 380], [960, 60]].map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={150 + 12 * sn(t, 2.1, i * 0.4)} c="#fff0c0" o={0.6} />
        ))}
      </Place>
      <Layer v={v} d={0.4}>
        <Motes t={t} n={30} c="#fff2c4" o={0.6} r={3.2} />
      </Layer>
      <Layer v={v}>
        {/* a candle on a gold stand beside him */}
        <g>
          <path d="M790 1040L812 640H828L850 1040Z" fill="url(#cGold)" stroke="#5b3a22" strokeWidth={4} />
          <ellipse cx={820} cy={1036} rx={50} ry={10} fill="url(#cGold)" stroke="#5b3a22" strokeWidth={3} />
          <rect x={790} y={630} width={60} height={14} rx={5} fill="url(#cGold)" stroke="#5b3a22" strokeWidth={3} />
          <Candle t={t} x={820} y={632} s={110} lit={lit} smoke={pr(t, snuff, snuff + 1.6)} />
        </g>
        <Actor t={t} id={close && t < abs ? 'bhandari_horror' : 'bhandari_proud'} x={560} y={1040} h={720} look={!close ? (t > pull ? 'sour' : 'calm') : t < abs ? 'shock' : 'sour'} lx={close && t < abs ? 0.7 : 0.8} talk={t > abs - 0.05 && t < LE(2) ? 1 : 0} a={t > abs ? -1.5 * pr(t, abs, abs + 0.3) : 0} />
        <Actor t={t} id="tara_explain" x={tx} y={ty - tb} h={th} look={t > pull ? 'happy' : 'calm'} lx={-0.7} talk={t > pull - 0.1 && t < pull + 1.2 ? 1 : 0} a={sn(t, 1.3) * 1.5} />
        {!close && (
          <Bubble x={hx - 220} y={hy - 250} w={440} h={250} tx={hx - 30} ty={hy - 40} p={popIn(t, pull - 0.15) * (1 - pr(t, looks - 0.4, looks - 0.1))}>
            <g transform={`translate(${hx - 220} ${hy - 330}) scale(0.26)`}>
              <Table t={t} x0={-650} x1={650} y={300} st={{bare: t > pull + 0.4}}>
                <Places t={t} x0={-650} x1={650} y={300} step={300} s={170} />
              </Table>
              <Sail t={t} p={pr(t, pull + 0.4, pull + 1.6, lin)} x={650} y={260} w={1300} dir={1} stain={false} rise={1} far={500} />
            </g>
          </Bubble>
        )}
      </Layer>
      {close && t > pea - 0.4 && (
        <g transform={`translate(1480 330) scale(${popIn(t, pea - 0.4) * (1 - pr(t, abs - 0.3, abs))})`}>
          <clipPath id="pk2">
            <circle r={230} />
          </clipPath>
          <circle r={242} fill="#fff" stroke={NAVY} strokeWidth={6} />
          <g clipPath="url(#pk2)">
            <rect x={-260} y={-260} width={520} height={520} fill="#ffe1c2" />
            <Peacock t={t} x={-230} y={800} h={2045} glare={1} />
          </g>
          <path d="M-60 -200l-30 -40M0 -210v-46M60 -200l30 -40" stroke={PURPLE} strokeWidth={10} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/* ---------- the close-up plate on its cloth, scenes 3 and 4 ---------- */
const PX = 960,
  PY = 770,
  PS = 540;
const Haze: React.FC<{t: number; v: View}> = ({t, v}) => (
  <g>
    <Place id="terrace" v={v} d={0.25}>
      {LANTERNS.map(([x, y], i) => (
        <Glow key={i} x={x} y={y} r={120 + 10 * sn(t, 1.7, i * 0.3)} c="#ffd27a" o={0.8} />
      ))}
    </Place>
    <rect width={1920} height={1080} fill="#fff6ea" opacity={0.1} />
    <Layer v={v} d={0.25}>
      <Motes t={t} n={26} c="#fff1c8" o={0.7} r={6} vx={6} vy={-6} />
    </Layer>
  </g>
);
/** the cloth top seen at table height, with a soft row of plates far behind; cloth slides by dx */
const ClothTop: React.FC<{t: number; dx?: number; weave?: number}> = ({t, dx = 0}) => (
  <g>
    <rect x={-200} y={690} width={2400} height={130} fill="url(#cClothTop)" />
    {[...Array(9)].map((_, i) => (
      <g key={i} opacity={0.55}>
        <Glass x={-150 + i * 300 + ((dx * 0.4) % 300)} y={712} s={70} />
        <Plate x={-60 + i * 300 + ((dx * 0.4) % 300)} y={712} s={110} tilt={0.14} />
      </g>
    ))}
    <rect x={-200} y={820} width={2400} height={300} fill="url(#cCloth)" />
    {[...Array(20)].map((_, i) => (
      <path key={i} d={`M${-100 + i * 120 + (((dx % 120) + 120) % 120)} 828q-8 120 6 260`} stroke="#e2d8ca" strokeWidth={6} fill="none" />
    ))}
    <rect x={-200} y={818} width={2400} height={8} fill="#e8dccb" />
    <path d={`M-200 740${[...Array(24)].map((_, i) => `Q${-150 + i * 100 + dx * 0.4} ${i % 2 ? 728 : 752} ${-100 + i * 100 + dx * 0.4} 740`).join('')}V760${[...Array(24)].map((_, i) => `Q${2150 - i * 100 + dx * 0.4} ${i % 2 ? 750 : 772} ${2100 - i * 100 + dx * 0.4} 762`).join('')}Z`} fill="url(#cJuice)" opacity=".85" />
    <rect x={-200} y={990} width={2400} height={46} fill="url(#cGoldV)" opacity=".9" />
    {[...Array(26)].map((_, i) => (
      <g key={i} transform={`translate(${-180 + i * 90 + (((dx % 90) + 90) % 90)} 1013)`}>
        <path d="M0 -16Q16 0 0 16Q-16 0 0 -16Z" fill={ROSE} stroke="#8a5a20" strokeWidth={2} />
        <circle cx={45} r={5} fill="#fff6d8" />
      </g>
    ))}
  </g>
);
const NotScale: React.FC<{o?: number}> = ({o = 1}) => (
  <Word x={1850} y={1035} s={40} c="#6b4a30" anchor="end" o={o}>
    arrows not to scale
  </Word>
);
const Zs: React.FC<{t: number; x: number; y: number; s?: number; o?: number}> = ({t, x, y, s = 1, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.45 + i / 3) % 1;
      return (
        <Word key={i} x={x + q * 60 * s} y={y - q * 110 * s} s={(30 + q * 40) * s} c={ROYAL} o={Math.sin(q * Math.PI)}>
          z
        </Word>
      );
    })}
  </g>
);

/* ===== 3  But look at any plate ... Plates are very good at doing nothing. ===== */
const S3: React.FC<T> = ({t}) => {
  const pl = W(3, 'plate'),
    gr = W(3, 'Gravity'),
    pu = W(3, 'pushes'),
    ex = W(3, 'exactly'),
    ba = W(3, 'balanced'),
    ca = W(3, 'cancel'),
    no = W(3, 'nothing'),
    ps = W(3, 'Plates');
  const shot = t < pl + 0.5 ? 0 : t < ps - 0.1 ? 1 : 2;
  if (shot === 0) {
    const v = fly(t, [[L(3) - 0.4, 260, 640, 1.35], [pl, 120, 700, 1.5], [pl + 0.5, -60, 740, 3.2]]);
    return (
      <g>
        <Paint />
        <Terrace t={t} v={v} />
        <Layer v={v}>
          <Table t={t} x0={TX0} x1={TX1} y={TY} st={{stain: 1, sx: JX}}>
            <Places t={t} x0={TX0} x1={TX1} y={TY} candles={340} mid={<Jug x={JX} y={TY - 54} s={90} tip={95} />} />
          </Table>
          <Actor t={t} id="tara_explain" x={460} y={1052} h={640} look="happy" lx={-0.8} talk={1} a={sn(t, 1.4) * 1.2} />
          <Glow x={-25} y={TY - 24} r={120 * popIn(t, pl - 0.3)} c="#fff6c0" o={0.9} />
        </Layer>
      </g>
    );
  }
  if (shot === 2) {
    const v = fly(t, [[ps - 0.1, 400, 700, 2.2], [LE(3) + 0.8, 520, 660, 1.45]]);
    return (
      <g>
        <Paint />
        <Terrace t={t} v={v} />
        <Layer v={v}>
          <Table t={t} x0={TX0} x1={TX1} y={TY} st={{stain: 1, sx: JX}}>
            <Places t={t} x0={TX0} x1={TX1} y={TY} candles={340} face={() => 'sleep'} mid={<Jug x={JX} y={TY - 54} s={90} tip={95} />} />
          </Table>
          {[...Array(12)].map((_, i) => (
            <Zs key={i} t={t + i * 0.37} x={-520 + i * 170} y={TY - 50} s={0.5} />
          ))}
        </Layer>
      </g>
    );
  }
  const v = fly(t, [[pl + 0.5, 960, 600, 1.06], [ba, 960, 580, 1.12], [ps, 960, 620, 1.2]], 0.6);
  const g = pr(t, gr, gr + 0.6, back),
    u = pr(t, pu, pu + 0.6, back),
    fade = pr(t, ca, ca + 0.7, ei),
    o = 1 - fade,
    sl = fade * 120;
  return (
    <g>
      <Paint />
      <Haze t={t} v={v} />
      <Layer v={v}>
        <ClothTop t={t} />
        <Plate t={t} x={PX} y={PY} s={PS} tilt={0.22} face={t > no - 0.2 ? 'sleep' : t > gr ? 'calm' : null} seed={2} />
        <Force x={PX - 160} y={PY + sl} ang={90} len={260} p={g} c={ROYAL} o={o} w={40} />
        <Force x={PX + 160} y={PY - sl} ang={-90} len={260} p={u} c={SAFFRON} o={o} w={40} />
        <Word x={PX - 230} y={PY + 200} s={58} c={ROYAL} anchor="end" o={g * o}>
          gravity
        </Word>
        <Word x={PX + 230} y={PY - 190} s={58} c="#c86a00" anchor="start" o={u * o}>
          table pushes up
        </Word>
        {/* equal lengths */}
        {t > ex && t < ca + 0.3 && (
          <g opacity={pr(t, ex, ex + 0.3) * o} stroke={NAVY} strokeWidth={5} fill="none">
            <path d={`M${PX - 215} ${PY}v260M${PX - 230} ${PY}h30M${PX - 230} ${PY + 260}h30`} />
            <path d={`M${PX + 215} ${PY}v-260M${PX + 200} ${PY}h30M${PX + 200} ${PY - 260}h30`} />
          </g>
        )}
        {t > ex && t < ca && (
          <Word x={PX + 420} y={PY + 150} s={54} c={NAVY} o={pr(t, ex, ex + 0.3)}>
            same size
          </Word>
        )}
        <Zs t={t} x={PX + 140} y={PY - 70} o={pr(t, no, no + 0.4)} />
        <Poof t={t} a={ca + 0.55} x={PX} y={PY} r={90} n={7} c="#fff4d6" />
      </Layer>
      <Pop t={t} a={ba} b={no + 0.2} x={960} y={190} s={110} c="#fff" edge={NAVY}>
        balanced
      </Pop>
      <Pop t={t} a={no + 0.1} b={ps} x={960} y={190} s={90} c="#fff" edge={ROYAL}>
        no change in motion
      </Pop>
      <NotScale o={pr(t, gr, gr + 0.4)} />
    </g>
  );
};

/* ===== 4  To make it move, you need an unbalanced force ... friction, the grip of the cloth. ===== */
const TEAL = '#1fa58c';
const S4: React.FC<T> = ({t}) => {
  const un = W(4, 'unbalanced'),
    nc = W(4, 'nothing'),
    th = W(4, 'The'),
    dr = W(4, 'drag'),
    fr = W(4, 'friction'),
    gp = W(4, 'grip');
  const macro = t > th - 0.1;
  if (!macro) {
    const v = fly(t, [[L(4) - 0.4, 960, 640, 1.2], [un, 1000, 690, 1.26], [nc, 1060, 690, 1.2], [th, 1060, 690, 1.2]]);
    const push = pr(t, un + 0.1, un + 0.5, back),
      slide = pr(t, un + 0.2, un + 1.1, eo) * 160 * (1 - pr(t, nc + 0.4, th - 0.2, eio));
    return (
      <g>
        <Paint />
        <Haze t={t} v={v} />
        <Layer v={v}>
          <ClothTop t={t} />
          <Plate t={t} x={PX + slide} y={PY} s={PS} tilt={0.22} face={t > un + 0.2 && t < nc + 0.6 ? 'wow' : 'calm'} seed={2} />
          <Force x={PX - PS / 2 - 300 + slide} y={PY} ang={0} len={270} p={push} c={ROSE} w={46} o={1 - pr(t, nc + 0.3, nc + 0.6)} />
          {t > un + 0.2 && t < nc + 0.6 && [0, 1, 2].map((i) => <path key={i} d={`M${PX - PS / 2 - 40 + slide - i * 30} ${PY - 50 + i * 50}h-120`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}
          {/* nothing on the other side */}
          {t > nc - 0.1 && (
            <g opacity={pr(t, nc - 0.1, nc + 0.2) * (1 - pr(t, th - 0.5, th - 0.2))}>
              <Force x={PX + PS / 2 + 300 + slide} y={PY - 10} ang={180} len={260} c={ROSE} w={46} dash />
              <g transform={`translate(${PX + PS / 2 + 170 + slide} ${PY - 10}) scale(${popIn(t, nc)})`} strokeLinecap="round">
                <path d="M-60 -60L60 60M60 -60L-60 60" stroke="#fff" strokeWidth={40} />
                <path d="M-60 -60L60 60M60 -60L-60 60" stroke={NAVY} strokeWidth={22} />
              </g>
              <Word x={PX + PS / 2 + 170 + slide} y={PY - 110} s={50} c={NAVY}>
                nothing
              </Word>
            </g>
          )}
        </Layer>
        <Pop t={t} a={un} b={th - 0.2} x={960} y={190} s={100} c="#fff" edge={ROSE}>
          unbalanced force
        </Pop>
        <NotScale />
      </g>
    );
  }
  // inside a magnifying glass: the weave of the cloth and the foot of the plate
  const v = fly(t, [[th - 0.1, 960, 560, 1.0], [LE(4) + 0.6, 960, 560, 1.08]], 0.5);
  const cl2 = pr(t, dr, dr + 1.6, eio) * 160 + Math.max(0, t - dr - 1.6) * 16,
    pd = cl2 * 0.8,
    zoom = pr(t, th - 0.1, th + 0.5, eo);
  const px = PX - 420 + pd * 0.5,
    cx = px + 40,
    cy = PY + 50,
    MX = 1260,
    MY = 480,
    MR = 340;
  return (
    <g>
      <Paint />
      <Haze t={t} v={v} />
      <Layer v={v}>
        <ClothTop t={t} dx={cl2 * 0.6} />
        <Plate t={t} x={px} y={PY} s={PS * 0.8} tilt={0.22} face={t > fr ? 'wow' : 'calm'} seed={2} />
        <polygon points={`${cx - 10},${cy} ${MX - MR * 0.55},${MY + MR * 0.83} ${MX - MR * 0.95},${MY - MR * 0.3}`} fill="#fff8e6" opacity={0.55 * zoom} />
        <circle cx={cx} cy={cy} r={16 * zoom} fill="none" stroke={NAVY} strokeWidth={5} />
      </Layer>
      <g transform={`translate(${MX} ${MY}) scale(${zoom})`}>
        <clipPath id="mag4">
          <circle r={MR} />
        </clipPath>
        <circle r={MR + 24} fill="url(#cGold)" stroke={NAVY} strokeWidth={6} />
        <g clipPath="url(#mag4)">
          <rect x={-400} y={-400} width={800} height={800} fill="#f6ead6" />
          {/* the threads of the cloth, woven over and under, sliding right with the cloth */}
          {[0, 1, 2, 3, 4, 5].map((r) => {
            const off = (cl2 % 140) - 140,
              y0 = 66 + r * 56,
              ph = r % 2 ? 70 : 0;
            // the warp: short upright threads that the weft passes over and under
            const warp = [...Array(8)].map((_, i) => {
              const x = -420 + i * 140 + off + ph + 70;
              return <rect key={`w${i}`} x={x - 22} y={y0 - 30} width={44} height={60} rx={20} fill="#e6d3b2" stroke="#b39468" strokeWidth={4} />;
            });
            let d = `M${-560 + off + ph} ${y0}`;
            for (let i = 0; i < 9; i++) d += `q35 -16 70 0t70 0`;
            return (
              <g key={r}>
                {warp}
                <path d={d} stroke="#b39468" strokeWidth={40} fill="none" strokeLinecap="round" />
                <path d={d} stroke={r % 2 ? '#f3e6cd' : '#fffaf0'} strokeWidth={30} fill="none" strokeLinecap="round" />
                <path d={d} stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.7} transform="translate(0 -7)" />
              </g>
            );
          })}
          {/* fuzzy fibres standing up from the top row, hooking into the plate's bumps */}
          {[...Array(18)].map((_, i) => {
            const x = -420 + i * 50 + (cl2 % 50);
            return <path key={i} d={`M${x} 46q-6 -20 6 -32q10 -8 2 -20`} stroke="#a8875a" strokeWidth={5} fill="none" strokeLinecap="round" />;
          })}
          {/* the underside of the plate: smooth to the eye, bumpy up close */}
          <g transform={`translate(${pd * 0.5 - 40} 0)`}>
            <path d={`M-420 -360H420V-8${[...Array(22)].map((_, i) => `a19 19 0 0 1 -38 0`).join('')}Z`} fill="url(#cPlate)" stroke="#8a6a44" strokeWidth={6} />
            <path d="M-420 -300H420" stroke="#d9a63a" strokeWidth={14} />
            <path d="M-420 -250H420" stroke="#efe3cc" strokeWidth={6} />
          </g>
          <Force x={-130} y={-150} ang={0} len={260} p={pr(t, fr - 0.2, fr + 0.3, back)} c={TEAL} w={44} />
        </g>
        <path d={`M${MR * 0.7} ${MR * 0.7}L${MR * 1.15} ${MR * 1.15}`} stroke="url(#cGold)" strokeWidth={50} strokeLinecap="round" />
      </g>
      <Word x={MX} y={MY + MR + 110} s={84} c={TEAL} o={pr(t, fr, fr + 0.3)}>
        friction
      </Word>
      <Word x={MX} y={MY - MR - 50} s={52} c={NAVY} o={pr(t, gp, gp + 0.3)}>
        the cloth grips the plate
      </Word>
      <Force x={540} y={250} ang={0} len={200} p={pr(t, dr, dr + 0.4)} c="#ffffff" w={30} />
      <Word x={640} y={200} s={44} c={NAVY} o={pr(t, dr, dr + 0.4)}>
        cloth moves
      </Word>
    </g>
  );
};

/* ---------- the pantry with its side table, scenes 5, 6 and 13 ---------- */
const SX = 900,
  SF = 1040,
  SW = 440,
  STOP = SF - SW * 0.82;
const Pantry: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="pantry" v={v} d={0.45}>
      <Glow x={380} y={570} r={110 + 8 * sn(t, 2)} c="#fff0b8" o={0.8} />
      <Glow x={160} y={380} r={380} c="#fffbe6" o={0.45} />
    </Place>
    <Layer v={v} d={0.45}>
      <g style={{mixBlendMode: 'screen'}}>
        {[0, 1, 2].map((i) => (
          <polygon key={i} points={`${120 + i * 70},${100} ${200 + i * 70},100 ${900 + i * 160},1100 ${700 + i * 160},1100`} fill="#fff4cc" opacity={0.12 + 0.04 * sn(t, 4, i * 0.3)} />
        ))}
      </g>
      <Motes t={t} n={30} c="#fff3c8" o={0.7} r={3.6} vx={10} vy={-4} />
    </Layer>
    {children}
  </g>
);

/* ===== 5  So she tries one plate on a side table, slowly ... Not one plate, he says. ===== */
const S5: React.FC<T> = ({t}) => {
  const sl = W(5, 'slowly'),
    ov = W(5, 'over'),
    ed = W(5, 'edge'),
    ca = W(5, 'catches'),
    nt = W(5, 'Not');
  const a = sl,
    b = ov - 0.25,
    dx = 270 * pr(t, a, b, lin),
    edgeX = SX + SW / 2,
    p0 = SX + 10,
    tf = a + ((edgeX - p0 - 10) / 270) * (b - a);
  const plx = p0 + Math.min(dx, edgeX - p0 - 10);
  const fallP = pr(t, tf, ca - 0.05, (x) => x * x),
    fallen = t > tf;
  const catchX = 1188,
    catchY = 790;
  const back2 = t > W(5, 'plate', 3) - 0.1;
  const fx = fallen ? mix(plx, catchX, pr(t, tf, ca - 0.05, eo)) : plx,
    fy = fallen ? mix(STOP - 8, catchY, fallP) : STOP - 8,
    fa = fallen ? 150 * pr(t, tf, ca - 0.05) * (back2 ? 0 : 1) : 0;
  const bx = t < ed - 0.3 ? 420 : mix(420, catchX - 188, pr(t, ed - 0.3, ed + 0.3, eo)) + (t > ed + 0.3 && t < ca - 0.2 ? sn(t, 0.5) * 6 : 0);
  const pullX = edgeX + 10 + dx;
  const v = back2 ? fly(t, [[nt - 0.1, 800, 620, 1.35], [LE(5) + 0.6, 760, 600, 1.45]]) : knock(fly(t, [[L(5) - 0.4, 900, 640, 1.12], [sl, 940, 650, 1.18], [W(5, 'rides'), 960, 652, 1.22], [ed - 0.3, 1000, 660, 1.3], [ed, 1080, 680, 1.4], [ov, 1100, 700, 1.3], [ca, 1060, 700, 1.32]]), t, ca - 0.15, 12);
  const [fx2] = at('tara_pull', 0, 0, 760, 190, 510);
  const tx = pullX - fx2;
  return (
    <g>
      <Paint />
      <Pantry t={t} v={v}>
        <Layer v={v}>
          <SideTable x={SX} y={SF} w={SW} dx={back2 ? 0 : dx}>
            {(!fallen || back2) && <Plate t={t} x={back2 ? SX : plx} y={STOP - 8} s={150} tilt={0.27} face={back2 ? 'calm' : t > ed ? 'wow' : null} />}
          </SideTable>
          {!back2 && (
            <Actor t={t} id="tara_pull" x={tx} y={SF + 6} h={760} look={t > ov ? 'shock' : 'grit'} lx={-1} a={sn(t, 0.6) * 1} />
          )}
          {back2 && <Actor t={t} id="tara_explain" x={1270} y={SF + 6} h={760} look="sour" lx={-1} />}
          {fallen && !back2 && <Plate t={t} x={fx} y={fy} s={150} tilt={0.27} a={fa} face="wow" />}
          {back2 ? (
            <Actor t={t} id="bhandari_proud" x={640} y={SF + 14} h={760} look="smug" lx={0.6} talk={t > nt - 0.05 && t < W(5, 'he', 1) ? 1 : 0} />
          ) : (
            t < ed - 0.3 ? (
              <Actor t={t} id="bhandari_proud" x={420} y={SF + 14} h={760} look={t > W(5, 'rides') ? 'shock' : 'sour'} lx={0.8} a={sn(t, 1.1) * 1.2} />
            ) : (
              <Actor t={t} id="bhandari_catch" x={bx} y={SF + 20} h={760} look={t > ca - 0.1 ? 'calm' : t > ov ? 'shock' : 'sour'} lx={0.6} ly={t > ov ? -0.6 : 0} />
            )
          )}
          <Poof t={t} a={ed + 0.25} x={catchX - 300} y={SF + 10} r={110} n={9} c="#fff3dc" />
          <Poof t={t} a={ed - 0.3} x={420} y={SF + 10} r={90} n={7} c="#fff3dc" seed={4} />
          <Glints t={t} pts={t > nt ? [[SX + 60, STOP - 30], [SX - 50, STOP - 20]] : []} r={26} />
        </Layer>
      </Pantry>
      <Pop t={t} a={sl} b={ed} x={960} y={170} s={96} c="#fff" edge={NAVY}>
        slowly...
      </Pop>
    </g>
  );
};

/* ===== 6  Now the same plate, but fast ... It looks slightly offended. ===== */
const S6: React.FC<T> = ({t}) => {
  const fa = W(6, 'fast'),
    tug = W(6, 'tug'),
    pl = W(6, 'plate', 2),
    lo = W(6, 'looks'),
    of = W(6, 'offended');
  const close = t > pl - 0.15;
  const dx = t < tug ? 0 : 1600 * pr(t, tug, tug + 0.14, ei),
    gone = t > tug + 0.14;
  const wob = t > tug ? Math.sin((t - tug) * 30) * 3 * Math.exp(-(t - tug) * 3) : 0;
  const shift = t > tug ? -5 * pr(t, tug, tug + 0.1) : 0;
  const v = close
    ? fly(t, [[pl - 0.15, SX - 20, STOP + 30, 2.1], [lo, SX - 10, STOP + 10, 2.45], [LE(6) + 0.6, SX, STOP, 2.6]], 0.4)
    : knock(fly(t, [[L(6) - 0.4, 900, 700, 1.45], [fa, 880, 720, 1.6], [tug, 870, 730, 1.6], [pl, 900, 700, 1.5]]), t, tug, 18);
  const [fx2] = at('tara_pull', 0, 0, 760, 190, 510, true);
  const ldx = Math.min(dx, 700);
  return (
    <g>
      <Paint />
      <Pantry t={t} v={v}>
        <Layer v={v}>
          {!close && <Actor t={t} id={t < tug ? 'bhandari_proud' : 'bhandari_horror'} x={1330} y={SF - 110} h={520} look={t < tug ? 'sour' : 'shock'} lx={-0.8} />}
          <SideTable x={SX} y={SF} w={SW} dx={dx} gone={gone} dir={-1}>
            <Plate t={t} x={SX + shift + wob} y={STOP - 8} s={150} tilt={0.27} a={wob * 0.6} face={t > lo - 0.2 ? 'offended' : t > tug ? 'wow' : null} />
          </SideTable>
          <Actor t={t} id="tara_pull" x={SX - SW / 2 - 10 - ldx * 0.4 - fx2} y={SF + 6} h={760} flip look={t > tug ? 'happy' : 'grit'} lx={1} a={t > tug ? -6 * pr(t, tug, tug + 0.15) : 4 * pr(t, fa, tug - 0.05, eio) + sn(t, 0.7) * 0.8} />
          {t > tug && t < tug + 0.6 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${SX + 260} ${STOP - 30 + i * 32}H${SX - 380}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={1 - pr(t, tug + 0.1, tug + 0.6)} />)}
          {t > tug && t < tug + 0.5 && (
            <path d={`M${SX - SW / 2 - ldx} ${STOP - 6}h-200`} stroke="#fff" strokeWidth={50} strokeLinecap="round" opacity={1 - pr(t, tug, tug + 0.5)} />
          )}
        </Layer>
      </Pantry>
      <Pop t={t} a={fa - 0.1} b={tug} x={960} y={170} s={110} c="#fff" edge={ROSE}>
        fast!
      </Pop>
      <Word x={1160} y={380} s={64} c={NAVY} o={close ? pr(t, of, of + 0.3) : 0} a={-4}>
        hmph.
      </Word>
    </g>
  );
};

/* ===== 7  Why? Friction still pulls, but only for a split second ... called inertia. (slow-motion replay in the garden) ===== */
const S7: React.FC<T> = ({t}) => {
  const fr = W(7, 'Friction'),
    sp = W(7, 'split'),
    sh = W(7, 'short'),
    ev = W(7, 'Every'),
    re = W(7, 'resists'),
    st = W(7, 'stubbornness'),
    ine = W(7, 'inertia');
  // the replay: the cloth moves very slowly from fr to sh
  const q = pr(t, fr - 0.3, sh, lin),
    dx = q * 400,
    contact = dx < 380,
    gx = 960,
    top = 1030 - 560 * 0.82 - 10; // the plate's seat on the table top
  const two = t > ev - 0.1;
  const v = two ? fly(t, [[ev - 0.1, 1160, 600, 1.4], [st, 1250, 620, 1.3], [ine, 1150, 600, 1.12], [LE(7) + 0.6, 1100, 590, 1.1]]) : fly(t, [[L(7) - 0.4, 960, 620, 1.3], [sp, 960, 640, 1.55], [sh + 0.5, 960, 620, 1.45]]);
  const sw = 1 + 0.4 * pr(t, ev, re);
  return (
    <g>
      <Paint />
      <Place id="garden" v={v} d={0.4}>
        {[[1470, 40], [1650, 60], [1830, 30], [1340, 160], [1510, 300], [1760, 150]].map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={40 + 10 * sn(t, 1.2, i * 0.3)} c="#ffe08a" o={0.9} />
        ))}
      </Place>
      <rect width={1920} height={1080} fill="#fff1dc" opacity={0.14} />
      <Layer v={v}>
        {/* the replay stage: a round table on the lawn */}
        <ellipse cx={gx} cy={1030} rx={420} ry={40} fill="#3f6a2a" opacity=".35" />
        {!two && <Actor t={t} id="tara_pull" x={gx - 292 - dx - at('tara_pull', 0, 0, 720, 190, 510, true)[0]} y={1036} h={720} flip look="grit" lx={1} still />}
        <SideTable x={gx} y={1030} w={560} dx={dx} gone={t > sh} dir={-1}>
          <Plate t={t} x={gx - (contact ? dx * 0.012 : 3.6)} y={1030 - 560 * 0.82 - 10} s={190} tilt={0.27} face={two ? (t > re ? 'stubborn' : 'calm') : 'wow'} />
        </SideTable>
        <Sail t={t} p={pr(t, sh, sh + 4, lin) * 0.5} x={gx - 300} y={top + 20} w={560} dir={-1} stain={false} />
        {/* friction: only while the cloth is still under the plate */}
        {!two && contact && t > fr && <Force x={gx - 100} y={top + 4} ang={180} len={150} c={TEAL} w={30} o={0.6 + 0.4 * Math.abs(sn(t, 0.25))} />}
        {!two && <Ring x={gx} y={top} r={190} q={pr(t, fr - 0.3, sh, lin)} o={pr(t, fr - 0.3, fr) * (1 - pr(t, ev - 0.4, ev - 0.1))} />}
        {/* the speed the plate picked up: hardly any */}
        {!two && t > sh - 0.3 && (
          <g opacity={pr(t, sh - 0.3, sh)} transform={`translate(${gx - 520} ${top - 150})`}>
            <rect x={0} y={0} width={70} height={300} rx={20} fill="#fff" stroke={NAVY} strokeWidth={6} />
            <rect x={10} y={280} width={50} height={10} rx={5} fill={TEAL} />
            <Word x={35} y={-24} s={44} c={NAVY}>
              speed
            </Word>
          </g>
        )}
        {two && (
          <g>
            <Glow x={gx} y={top - 20} r={260 * pr(t, re, re + 0.6)} c="#ffe9a0" o={0.8} />
            <Actor t={t} id="bhandari_proud" x={1560} y={1050} h={700} look="smug" still lx={-0.6} />
            <Word x={1250} y={520} s={56} c={NAVY} o={pr(t, st, st + 0.3) * (1 - pr(t, ine - 0.3, ine))}>
              stubborn
            </Word>
          </g>
        )}
        {!two && <Word x={gx} y={1078} s={44} c="#fff" edge="#3a2a50" o={0.9}>{'slow motion'}</Word>}
      </Layer>
      <Pop t={t} a={ine - 0.05} x={960} y={190} s={130} c={GOLD2} edge={NAVY}>
        inertia
      </Pop>
      {!two && (
        <g stroke="#fff" strokeWidth={8} fill="none" opacity={0.8}>
          <path d="M80 160V80H160M1840 160V80H1760M80 920V1000H160M1840 920V1000H1760" />
        </g>
      )}
    </g>
  );
};
const GOLD2 = '#ffd23a';

/* ===== 8  Now the part nobody expects ... So what pushed them? Nothing did. (inside the palace bus) ===== */
const S8: React.FC<T> = ({t}) => {
  const br = W(8, 'brakes'),
    ti = W(8, 'tips'),
    wh = W(8, 'what'),
    pu = W(8, 'pushed'),
    no = W(8, 'Nothing');
  const moving = t < br;
  const lean = t < br ? sn(t, 1.7) * 1 : 14 * pr(t, br, br + 0.22, back) * (1 - pr(t, br + 1.4, br + 2.4, eio)) + 2 * (1 - pr(t, br + 2.4, br + 3, eio));
  const shift = t < br ? 0 : pr(t, br, br + 0.5, eo);
  const v = knock(
    t < wh - 0.1 ? fly(t, [[L(8) - 0.4, 900, 600, 1.12], [br, 980, 620, 1.22], [br + 0.6, 1010, 600, 1.25], [ti + 0.5, 1000, 600, 1.2]]) : fly(t, [[wh - 0.1, 900, 560, 1.3], [LE(8) + 0.6, 880, 560, 1.36]]),
    t,
    br,
    26,
    0.6,
  );
  const sway = moving ? sn(t, 0.9) * 3 : 0;
  return (
    <g>
      <Paint />
      <Place id="bus" v={v} d={0.5} />
      {/* window light sweeping past while the bus moves */}
      <g style={{mixBlendMode: 'screen'}} opacity={0.5}>
        {[0, 1, 2, 3].map((i) => {
          const x = ((((i * 700 - t * 520 - (t > br ? (t - br) * -520 : 0)) % 2800) + 2800) % 2800) - 500;
          return <polygon key={i} points={`${x},0 ${x + 260},0 ${x + 520},1080 ${x + 180},1080`} fill="#fff3c4" opacity={0.35} />;
        })}
      </g>
      <Layer v={v} d={0.5}>
        <Motes t={t} n={24} c="#fffbe6" o={0.6} r={3.4} vx={moving ? -60 : -4} vy={-2} />
      </Layer>
      <Layer v={v}>
        <Paper x={mix(270, 420, shift)} y={945} a={shift * 10} />
        <Mango x={mix(380, 540, shift)} y={950} r={32} spin={shift * 220} />
        <Actor t={t} id="bhandari_proud" x={790} y={1052} h={740} a={lean + sway * 0.3} look={t > br ? 'shock' : 'calm'} lx={0.8} still={t > no} />
        <Actor t={t} id="tara_explain" x={1170} y={1052} h={740} a={lean * 1.1 + sway * 0.3} look={t > br ? 'shock' : 'happy'} lx={0.8} talk={t < br - 2 && t > L(8) + 1 ? 0.8 : 0} still={t > no} />
        {t > br && t < br + 0.9 && [0, 1, 2].map((i) => <path key={i} d={`M${1450 + i * 30} ${400 + i * 120}l120 ${-10 + i * 10}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={1 - pr(t, br + 0.3, br + 0.9)} />)}
        {/* the push that was not there */}
        {t > wh - 0.1 && (
          <g opacity={pr(t, wh - 0.1, wh + 0.2)}>
            <Force x={330} y={560} ang={0} len={300} c={ROSE} w={60} dash />
            <Word x={470} y={450} s={150} c="#fff" edge={ROSE} o={1 - pr(t, no - 0.2, no)}>
              ?
            </Word>
            {t > no && (
              <g transform={`translate(470 560) scale(${popIn(t, no)})`} strokeLinecap="round">
                <path d="M-90 -90L90 90M90 -90L-90 90" stroke="#fff" strokeWidth={50} />
                <path d="M-90 -90L90 90M90 -90L-90 90" stroke={NAVY} strokeWidth={28} />
              </g>
            )}
          </g>
        )}
      </Layer>
      {t > br - 0.1 && t < wh - 0.2 && (
        <Pop t={t} a={br} b={wh - 0.2} x={960} y={160} s={96} c="#fff" edge={ROYAL}>
          brakes!
        </Pop>
      )}
      {t < br - 0.2 && <Force x={1480} y={170} ang={0} len={260} p={pr(t, L(8) + 1, L(8) + 1.5)} c="#ffffff" w={34} o={0.9} />}
      {t < br - 0.2 && (
        <Word x={1610} y={122} s={46} c={NAVY} o={pr(t, L(8) + 1, L(8) + 1.5)}>
          bus moving
        </Word>
      )}
      <Word x={480} y={300} s={70} c={NAVY} o={pr(t, no + 0.2, no + 0.5)}>
        nothing!
      </Word>
    </g>
  );
};

/* ===== 9  They were already moving with the bus ... Newton's first law of motion. (the avenue, outside) ===== */
const S9: React.FC<T> = ({t}) => {
  const st = W(9, 'stopped'),
    ru = W(9, 'rule'),
    re = W(9, 'rest'),
    mv = W(9, 'moving', 2),
    un = W(9, 'unbalanced'),
    ne = W(9, "Newton's");
  // the bus rolls until it stops on "stopped"
  const V = 760,
    stopAt = st + 0.1,
    bd = t < stopAt ? (t - L(9) + 1) * V : (stopAt - L(9) + 1) * V + V * 0.25 * (1 - (1 - pr(t, stopAt, stopAt + 0.5, lin)) ** 2);
  const bv = t < stopAt ? 1 : 1 - pr(t, stopAt, stopAt + 0.5, lin);
  const lean = t < stopAt ? 0 : 22 * pr(t, stopAt, stopAt + 0.3, back) * (1 - pr(t, stopAt + 1.2, stopAt + 2, eio));
  const pv = t < stopAt ? 1 : 1 - pr(t, stopAt + 0.6, stopAt + 1.4, eio);
  // the mango rolls on from the door at a steady speed until the kerb stops it
  const mStart = mv - 0.4,
    kerb = un + 0.1,
    mx = t < mStart ? 0 : (Math.min(t, kerb) - mStart) * 140,
    mstop = t > kerb;
  const phase = t < ru - 0.1 ? 0 : t < mv - 0.5 ? 1 : t < ne - 0.3 ? 2 : 3;
  const bx = 960;
  let v: View;
  if (phase === 0) v = fly(t, [[L(9) - 0.4, 960, 640, 1.12], [st, 960, 640, 1.18], [ru, 1000, 640, 1.22]], 0.5);
  else if (phase === 1) v = fly(t, [[ru - 0.1, 1400, 720, 1.4], [mv - 0.5, 1480, 730, 1.5]]);
  else if (phase === 2) v = fly(t, [[mv - 0.5, 1150, 760, 1.3], [kerb, 1150 + 140 * (kerb - mStart), 760, 1.3], [ne - 0.3, 1170 + 140 * (kerb - mStart), 740, 1.32]]);
  else v = fly(t, [[ne - 0.3, 1100, 520, 1.15], [LE(9) + 0.6, 1060, 480, 1.08]]);
  const roll = phase === 2 ? 0 : bd * 0.5;
  const mX = 1150 + mx,
    KX = 1150 + 140 * (kerb - mStart) + 56,
    mY = 1040;
  return (
    <g>
      <Paint />
      {phase === 2 || phase === 3 ? <Place id="avenue" v={v} d={0.5} /> : <Roll id="avenue" x={roll} v={v} d={0.5} />}
      <Layer v={v} d={0.5}>
        <Motes t={t} n={20} c="#ffffff" o={0.5} r={3} vx={-30 * bv} />
      </Layer>
      <Layer v={v}>
        {phase <= 1 && (
          <g>
            <Bus t={t} x={bx} y={1030} s={0.82} d={bd} lean={lean} pitch={t > stopAt ? 2 * pr(t, stopAt, stopAt + 0.2, back) * (1 - pr(t, stopAt + 0.3, stopAt + 0.9)) : 0} />
            {phase === 0 && (
              <g>
                <Force x={bx - 330} y={640} ang={0} len={320} p={pr(t, L(9), L(9) + 0.5) * bv} c={ROYAL} w={40} />
                <Word x={bx - 330} y={600} s={46} c={ROYAL} anchor="start" o={bv}>
                  bus
                </Word>
                <Force x={bx - 30} y={760} ang={0} len={320} p={pr(t, W(9, 'already'), W(9, 'already') + 0.5) * pv} c={ROSE} w={40} />
                <Word x={bx - 30} y={720} s={46} c={ROSE} anchor="start" o={pv * pr(t, W(9, 'already'), W(9, 'already') + 0.5)}>
                  people
                </Word>
              </g>
            )}
            {phase === 1 && (
              <g>
                <Bench x={1560} y={1050} s={0.8} />
                <Peacock t={t} x={1560} y={970} h={420} glare={0.6} shadow={0} />
                <Zs t={t} x={1640} y={760} s={0.8} />
                <Word x={1560} y={600} s={64} c={ROYAL} o={pr(t, re, re + 0.3)}>
                  at rest
                </Word>
              </g>
            )}
          </g>
        )}
        {phase >= 2 && (
          <g opacity={phase === 3 ? 1 - pr(t, ne + 0.4, ne + 1.2) : 1}>
            <path d={`M600 ${mY - 2}H${mX}`} stroke="#fff" strokeWidth={6} strokeDasharray="20 16" opacity={0.8} />
            <rect x={KX} y={mY - 92} width={120} height={96} rx={12} fill="#e7c49d" stroke="#5b3a22" strokeWidth={5} />
            <path d={`M${KX + 12} ${mY - 78}h96`} stroke="#fff1dc" strokeWidth={6} />
            <Mango x={Math.min(mX, KX - 56)} y={mY} r={56} spin={mx * 1.0} />
            {!mstop && t > mStart && <Force x={Math.min(mX, KX - 56) - 40} y={mY - 170} ang={0} len={200} c={ROYAL} w={34} />}
            {!mstop && t > mStart && (
              <Word x={Math.min(mX, KX - 56) + 60} y={mY - 230} s={50} c={ROYAL}>
                same speed
              </Word>
            )}
            {mstop && phase === 2 && <Force x={KX - 10} y={mY - 50} ang={180} len={170} p={pr(t, kerb, kerb + 0.3, back)} c={ROSE} w={34} />}
            {mstop && phase === 2 && (
              <Word x={KX - 120} y={mY - 170} s={50} c={ROSE} o={pr(t, kerb, kerb + 0.3)}>
                unbalanced force
              </Word>
            )}
            <Word x={mX - 300} y={mY + 26} s={40} c="#6b4a30" o={0.9}>
              (a perfectly smooth road)
            </Word>
          </g>
        )}
      </Layer>
      {phase === 3 && (
        <g>
          <Pop t={t} a={ne - 0.1} x={960} y={190} s={110} c={GOLD2} edge={NAVY}>
            {"Newton's first law"}
          </Pop>
          <Pop t={t} a={ne + 0.5} x={960} y={320} s={80} c="#fff" edge={NAVY}>
            of motion
          </Pop>
        </g>
      )}
      {phase === 0 && t > st && (
        <Pop t={t} a={st} x={960} y={180} s={90} c="#fff" edge={ROSE}>
          the people keep going
        </Pop>
      )}
    </g>
  );
};

/* ===== 10  Does heaviness matter? ... and another to stop. (the corridor and the trolley) ===== */
const S10: React.FC<T> = ({t}) => {
  const ma = W(10, 'mass'),
    em = W(10, 'Empty'),
    to = W(10, 'touch'),
    fu = W(10, 'Fully'),
    sh = W(10, 'shove'),
    an = W(10, 'another'),
    sp = W(10, 'stop');
  const H = 760,
    k = (H / 1409) * 0.93,
    TS = 1.35,
    hand = (330 - 960) * k; // from the hands back to the feet
  const shot = t < em - 0.1 ? 0 : t < fu - 0.1 ? 1 : 2;
  if (shot === 0) {
    const v = fly(t, [[L(10) - 0.4, 700, 640, 1.28], [ma, 760, 630, 1.2], [W(10, 'inertia'), 1180, 640, 1.26], [W(10, 'knows'), 1000, 620, 1.14], [em, 980, 630, 1.16]]);
    return (
      <g>
        <Paint />
        <Place id="corridor" v={v} d={0.45} />
        <Layer v={v} d={0.45}>
          <Motes t={t} n={26} c="#fff4cc" o={0.6} r={3.4} />
        </Layer>
        <Layer v={v}>
          <Trolley t={t} x={560} y={1040} s={TS} />
          <Trolley t={t} x={1420} y={1040} s={TS} load={1} />
          <Actor t={t} id="bhandari_proud" x={990} y={1050} h={700} look={t > W(10, 'knows') ? 'smug' : 'calm'} lx={t < W(10, 'inertia') ? -0.9 : t < W(10, 'knows') ? 0.9 : 0} a={sn(t, 1.6) * 0.8} />
          <Word x={560} y={560} s={52} c={NAVY} o={pr(t, ma, ma + 0.3)}>
            small mass
          </Word>
          <Word x={1420} y={560} s={52} c={NAVY} o={pr(t, ma, ma + 0.3)}>
            big mass
          </Word>
        </Layer>
        <Pop t={t} a={ma - 0.1} x={960} y={150} s={84} c={GOLD2} edge={NAVY}>
          more mass, more inertia
        </Pop>
      </g>
    );
  }
  if (shot === 1) {
    const v = fly(t, [[em - 0.1, 900, 640, 1.25], [to, 1000, 640, 1.2], [fu, 1100, 640, 1.15]]);
    const bx = 520,
      tx0 = bx - hand + 190 * TS,
      go = pr(t, to - 0.25, to + 1.2, (x) => x) ** 1,
      tx = tx0 + (t > to - 0.25 ? (t - (to - 0.25)) * 900 : 0);
    return (
      <g>
        <Paint />
        <Place id="corridor" v={v} d={0.45} />
        <Layer v={v}>
          <Trolley t={t} x={tx} y={1040} s={TS} d={tx - tx0} />
          <Actor t={t} id="bhandari_push" x={bx} y={1050} h={H} look={t > to ? 'smug' : 'calm'} />
          {go > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${tx - 260 - i * 40} ${760 + i * 70}h-140`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8 * (1 - go)} />)}
        </Layer>
        <Word x={1000} y={330} s={64} c={NAVY} o={pr(t, to - 0.3, to)}>
          just a touch
        </Word>
      </g>
    );
  }
  // fully loaded: strain, start, then stop it from the other side
  const strain = t < sh,
    st0 = sh,
    dist = t < st0 ? 0 : t < an ? 0.5 * 260 * (t - st0) ** 2 : 0.5 * 260 * (an - st0) ** 2 + 260 * (an - st0) * (t - an) - 0.5 * 260 * (t - an) ** 2;
  const vel = t < st0 ? 0 : t < an ? 260 * (t - st0) : Math.max(0, 260 * (an - st0) - 260 * (t - an));
  const tEnd = an + (an - st0);
  const D = t > tEnd ? 0.5 * 260 * (an - st0) ** 2 * 2 : dist;
  const bx0 = 380,
    tx = bx0 - hand + 190 * TS + D,
    shake = strain && t > fu ? sn(t, 0.07) * 4 : 0;
  const braking = t > an - 0.1;
  const v = fly(t, [[fu - 0.1, 820, 640, 1.2], [sh, 860, 650, 1.25], [an, tx - 100, 640, 1.22], [sp + 0.8, tx - 60, 640, 1.22]], 0.6);
  const fx = tx + (190 * TS + 0) + -hand * -1;
  return (
    <g>
      <Paint />
      <Place id="corridor" v={v} d={0.45} />
      <Layer v={v} d={0.45}>
        <Motes t={t} n={26} c="#fff4cc" o={0.6} r={3.4} />
      </Layer>
      <Layer v={v}>
        {t > tEnd - 0.2 && <path d={`M${tx - 40} 1046l80 0M${tx} 1026v40`} stroke={GOLD2} strokeWidth={10} strokeLinecap="round" />}
        <Trolley t={t} x={tx + shake * 0.2} y={1040} s={TS} d={D} load={1} />
        {!braking ? (
          <Actor t={t} id="bhandari_push" x={tx - 190 * TS + hand + shake} y={1050} h={H} look="grit" a={strain ? 4 + shake * 0.3 : 2} />
        ) : (
          <Actor t={t} id="bhandari_push" x={tx + 190 * TS - hand} y={1050} h={H} flip look="grit" a={-4} />
        )}
        {strain && t > fu + 0.3 && [0, 1].map((i) => <path key={i} d={`M${tx - 190 * TS + hand + 40 + i * 40} ${480 + ((t * 120 + i * 30) % 60)}q8 14 0 20q-8 -6 0 -20Z`} fill="#8fd8f5" stroke="#3a7ca0" strokeWidth={2} />)}
        {braking && vel > 10 && <Poof t={t} a={an} x={fx + 120} y={1050} r={80} n={6} c="#fff3dc" />}
        {braking && vel > 10 && <Poof t={t} a={an + 0.4} x={fx + 120} y={1050} r={60} n={5} c="#fff3dc" seed={3} />}
        {!braking && !strain && <Force x={tx - 30} y={560} ang={0} len={240} p={pr(t, sh, sh + 0.3, back)} c={ROSE} w={40} />}
        {braking && <Force x={tx + 30} y={560} ang={180} len={240} p={pr(t, an, an + 0.3, back)} c={ROSE} w={40} />}
      </Layer>
      <Pop t={t} a={sh} b={an - 0.1} x={960} y={170} s={96} c="#fff" edge={ROSE}>
        shove to start
      </Pop>
      <Pop t={t} a={an} x={960} y={170} s={96} c="#fff" edge={ROSE}>
        shove to stop
      </Pop>
    </g>
  );
};

/* ===== 11  Seven fifty six. A car is at the gate ... a few quiet words to the candlesticks. ===== */
const S11: React.FC<T> = ({t}) => {
  const ca = W(11, 'car'),
    bu = W(11, 'But'),
    no = W(11, 'no'),
    ta = W(11, 'Tara'),
    dn = W(11, 'down'),
    up = W(11, 'up'),
    li = W(11, 'lifted'),
    mr = W(11, 'Mr'),
    qu = W(11, 'quiet');
  const shot = t < bu - 0.1 ? 0 : t < ta - 0.1 ? 1 : t < mr - 0.1 ? 2 : 3;
  if (shot === 0) {
    const v = fly(t, [[L(11) - 0.4, 960, 560, 1.06], [ca, 960, 600, 1.12], [bu, 960, 620, 1.2]]);
    const cx = mix(-500, 960, pr(t, ca - 0.6, ca + 1.0, eo));
    return (
      <g>
        <Paint />
        <Place id="gate" v={v} d={0.45}>
          {[[438, 245], [438, 315], [438, 385], [438, 455], [843, 245], [843, 315], [843, 385], [843, 455]].map(([x, y], i) => (
            <Glow key={i} x={x * 1.5} y={y * 1.5} r={30 + 6 * sn(t, 0.9, i * 0.2)} c="#ffd27a" o={0.9} />
          ))}
        </Place>
        <Layer v={v}>
          <Car x={cx} y={1062} s={1.3} d={cx} lights={1} />
        </Layer>
        <g transform={`translate(260 250) scale(${popIn(t, L(11) - 0.2)})`}>
          <circle r={160} fill="#fff8ea" stroke={NAVY} strokeWidth={6} />
          <Clock x={0} y={108} s={190} m={t < W(11, 'six') ? 55 : 56} shake={t > W(11, 'six') && t < W(11, 'six') + 0.3 ? sn(t, 0.08) * 5 : 0} />
        </g>
      </g>
    );
  }
  if (shot === 1) {
    // the edge of the cloth, close: smooth, no hem
    const v = fly(t, [[bu - 0.1, 1440, 880, 2.3], [ta, 1470, 890, 2.5]], 0.5);
    return (
      <g>
        <Paint />
        <Terrace t={t} v={v} />
        <Layer v={v}>
          <Table t={t} x0={TX0} x1={TX1} y={TY} st={{stain: 1, sx: JX}}>
            <Places t={t} x0={TX0} x1={TX1} y={TY} candles={340} />
          </Table>
          {t > no - 0.3 && (
            <g opacity={pr(t, no - 0.3, no) * 0.9}>
              <rect x={1290} y={914} width={225} height={26} rx={6} fill="#f1e8da" stroke="#a08a6e" strokeWidth={3} strokeDasharray="8 6" />
              <path d="M1300 927H1505" stroke="#a08a6e" strokeWidth={2} strokeDasharray="6 6" />
              <g transform={`translate(1400 927) scale(${popIn(t, no)})`} strokeLinecap="round">
                <path d="M-36 -36L36 36M36 -36L-36 36" stroke="#fff" strokeWidth={22} />
                <path d="M-36 -36L36 36M36 -36L-36 36" stroke={ROSE} strokeWidth={12} />
              </g>
            </g>
          )}
        </Layer>
        <Word x={960} y={200} s={84} c={NAVY} o={pr(t, W(11, 'smooth'), W(11, 'smooth') + 0.3)}>
          smooth edge
        </Word>
        <Word x={960} y={300} s={60} c={ROSE} o={pr(t, no, no + 0.3)}>
          no hem
        </Word>
      </g>
    );
  }
  if (shot === 2) {
    const v = fly(t, [[ta - 0.1, 1350, 760, 1.45], [li, 1320, 740, 1.5]], 0.6);
    const [fx] = at('tara_pull', 0, 0, 640, 190, 510);
    const ghost = pr(t, up - 0.1, up + 0.4);
    return (
      <g>
        <Paint />
        <Terrace t={t} v={v} />
        <Layer v={v}>
          <Table t={t} x0={TX0} x1={TX1} y={TY} st={{stain: 1, sx: JX}}>
            <Places t={t} x0={TX0} x1={TX1} y={TY} candles={340} />
          </Table>
          {ghost > 0 && t < li + 0.4 && (
            <g opacity={0.45 * ghost}>
              {[0, 1, 2].map((i) => (
                <Plate key={i} x={1000 + i * 170} y={TY - 24 - 90 * ghost} s={84} a={-20 * ghost} />
              ))}
            </g>
          )}
          <Actor t={t} id="tara_pull" x={1508 - fx} y={1052} h={640} look="calm" lx={-1} a={sn(t, 1.5) * 1} />
          <path d={`M1500 790Q1560 940 1760 960`} stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" opacity={pr(t, dn, dn + 0.2)} strokeDasharray={`${700 * pr(t, dn, dn + 0.7)} 900`} />
          <path d={`M1500 790Q1560 940 1760 960`} stroke={TEAL} strokeWidth={16} fill="none" strokeLinecap="round" opacity={pr(t, dn, dn + 0.2)} strokeDasharray={`${700 * pr(t, dn, dn + 0.7)} 900`} />
          {t > dn + 0.5 && <path d="M1730 925L1780 962L1724 990" stroke={TEAL} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          <Word x={1630} y={1030} s={50} c={TEAL} o={pr(t, dn + 0.3, dn + 0.6)}>
            down and out
          </Word>
          {t > up - 0.1 && (
            <g opacity={pr(t, up - 0.1, up + 0.2)}>
              <Force x={1250} y={640} ang={-90} len={220} c={ROSE} w={34} dash />
              <g transform={`translate(1250 530) scale(${popIn(t, up + 0.1)})`} strokeLinecap="round">
                <path d="M-46 -46L46 46M46 -46L-46 46" stroke="#fff" strokeWidth={28} />
                <path d="M-46 -46L46 46M46 -46L-46 46" stroke={NAVY} strokeWidth={15} />
              </g>
            </g>
          )}
        </Layer>
      </g>
    );
  }
  // a few quiet words to the candlesticks
  const v = fly(t, [[mr - 0.1, 160, 458, 1.65], [qu, 200, 450, 1.7], [LE(11) + 0.6, 230, 440, 1.75]], 0.5);
  const bow = pr(t, qu - 0.4, qu, eio) * (1 - pr(t, qu + 1.0, qu + 1.6, eio));
  const lean = bow * 12;
  return (
    <g>
      <Paint />
      <Terrace t={t} v={v} />
      <Layer v={v}>
        <Actor t={t} id="bhandari_proud" x={160} y={TY - 40 + bow * 14} h={610} sy={1 - bow * 0.03} look={bow > 0.3 ? 'happy' : 'calm'} lx={0.5} />
        <Table t={t} x0={TX0} x1={TX1} y={TY} st={{stain: 1, sx: JX}}>
          <Places
            t={t}
            x0={TX0}
            x1={TX1}
            y={TY}
            candles={0}
            mid={
              <g>
                {[-190, 150, 490].map((x, i) => (
                  <Candle key={i} t={t} x={x} y={TY - 60} s={92} seed={i} a={(x < 160 ? 1 : -1) * lean * pr(t, qu, qu + 0.3) * 0.6} />
                ))}
              </g>
            }
          />
        </Table>
        <Bubble x={380} y={230} w={170} h={90} tx={250} ty={290} p={popIn(t, W(11, 'says') - 0.1) * (1 - pr(t, LE(11) + 0.1, LE(11) + 0.4))}>
          <Word x={380} y={246} s={44} c={NAVY} edge="#fff">
            {'shh...'}
          </Word>
        </Bubble>
      </Layer>
    </g>
  );
};

/* ===== 12  Tara counts to three, and goes on two ... as if they had never met a cloth. ===== */
const S12: React.FC<T> = ({t}) => {
  const co = W(12, 'counts'),
    two = W(12, 'two'),
    sa = W(12, 'sail'),
    hu = W(12, 'hundred'),
    ex = W(12, 'exactly'),
    ba = W(12, 'bare'),
    ne = W(12, 'never');
  const go = two + 0.05,
    gone = t > go;
  const [fx] = at('tara_pull', 0, 0, 640, 190, 510);
  const v = knock(fly(t, [[L(12) - 0.4, 980, 600, 1.03], [go, 980, 600, 1.03], [sa, 960, 560, 1.06], [hu, 760, 600, 1.12], [ex + 0.5, 420, 560, 1.25], [ba + 0.6, 520, 555, 1.32], [LE(12) + 0.6, 560, 560, 1.22]]), t, go, 10);
  const tug = gone ? 1 : 0;
  return (
    <g>
      <Paint />
      <Terrace t={t} v={v} />
      <Layer v={v}>
        <Actor t={t} id={gone && t < hu ? 'bhandari_horror' : 'bhandari_proud'} x={260} y={TY - 30} h={610} look={t < go ? 'happy' : t < hu ? 'shock' : 'smug'} lx={0.8} />
        <Table t={t} x0={TX0} x1={TX1} y={TY} st={{stain: 1, sx: JX, bare: gone}}>
          <Places t={t} x0={TX0} x1={TX1} y={TY} candles={340} face={(i) => (t > ne - 0.3 && i % 3 === 1 ? 'calm' : null)} />
        </Table>
        {t > ex && (
          <g opacity={pr(t, ex, ex + 0.3) * (1 - pr(t, ba + 0.4, ba + 0.8))}>
            {[...Array(12)].map((_, i) => (
              <ellipse key={i} cx={-535 + i * 170} cy={TY - 24} rx={48} ry={17} fill="none" stroke={GOLD2} strokeWidth={4} strokeDasharray="10 8" />
            ))}
          </g>
        )}
        <Glints t={t} pts={gone ? [[-300, TY - 60], [200, TY - 90], [700, TY - 50], [1100, TY - 100], [400, TY - 10]] : []} r={26} />
        <Actor t={t} id="tara_pull" x={1508 - fx + (gone ? 30 : 0)} y={1052} h={640} look={gone ? (t > hu ? 'happy' : 'grit') : 'grit'} lx={-1} a={gone ? 8 * pr(t, go, go + 0.15, back) - 3 : sn(t, 0.5) * 0.6} />
        <Sail t={t} p={pr(t, go, go + 3.2, lin)} x={1520} y={TY - 40} w={2200} dir={1} rise={1} far={700} />
        {/* the stained cloth, far away in the sky, folding itself */}
        {t > ne - 1.2 && (
          <g transform={`translate(${1500 - (t - ne) * 30} ${220 + sn(t, 2) * 10}) scale(${1 - 0.6 * pr(t, ne - 0.6, ne + 0.8)} 1) rotate(${sn(t, 1.6) * 6})`} opacity={pr(t, ne - 1.2, ne - 0.8)}>
            <rect x={-90} y={-60} width={180} height={120} rx={10} fill="url(#cCloth)" stroke="#bfae98" strokeWidth={3} />
            <path d="M-90 0Q-40 -12 0 2T90 -4" stroke="url(#cJuice)" strokeWidth={18} fill="none" />
          </g>
        )}
      </Layer>
      <Pop t={t} a={co + 0.15} b={two - 0.25} x={1350} y={220} s={150} c="#fff" edge={NAVY}>
        1
      </Pop>
      <Pop t={t} a={two - 0.2} b={sa} x={1350} y={220} s={170} c={GOLD2} edge={NAVY}>
        2!
      </Pop>
      {tug > 0 && t < go + 0.6 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${1500 - i * 60} ${700 + i * 30}h${-500 - i * 80}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={1 - pr(t, go, go + 0.6)} />)}
    </g>
  );
};

/* ---------- marble seen up close, scene 13 ---------- */
const MarbleTop: React.FC = () => (
  <g>
    <rect x={-200} y={640} width={2400} height={600} fill="url(#cMarble)" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path key={i} d={`M${-200 + i * 420} ${700 + (i % 3) * 120}q160 60 300 30t340 90t300 -20`} stroke="#d8c4ad" strokeWidth={4} fill="none" opacity=".8" />
    ))}
    <rect x={-200} y={636} width={2400} height={10} fill="#efe3d2" />
  </g>
);

/* ===== 13  But to be fair, every plate slid a tiny bit ... leave your family's dinner set out of it. ===== */
const S13: React.FC<T> = ({t}) => {
  const sl = W(13, 'slid'),
    fr = W(13, 'friction'),
    so = W(13, 'So'),
    pl = W(13, 'plastic'),
    le = W(13, 'leave'),
    di = W(13, 'dinner');
  if (t < so - 0.1) {
    const v = fly(t, [[L(13) - 0.4, 960, 600, 1.0], [sl, 1000, 640, 1.08], [so, 1060, 660, 1.14]], 0.4);
    const mm = 26,
      shift = pr(t, sl, sl + 0.25, eo) * mm;
    return (
      <g>
        <Paint />
        <Haze t={t} v={v} />
        <Layer v={v}>
          <MarbleTop />
          <ellipse cx={860} cy={700} rx={600} ry={150} fill="none" stroke={NAVY} strokeWidth={5} strokeDasharray="22 14" opacity={pr(t, sl - 0.3, sl)} />
          <Plate t={t} x={860 + shift} y={700} s={1200} tilt={0.25} face={t > fr ? 'wow' : 'calm'} />
          <Ruler x={1300} y={880} n={15} mm={mm} />
          <path d={`M${1460} 860V${740}M${1460 + mm} 860V740`} stroke={ROSE} strokeWidth={6} opacity={pr(t, sl, sl + 0.3)} />
          <Force x={1300} y={500} ang={0} len={160} p={pr(t, fr, fr + 0.3, back)} c={TEAL} w={34} o={t > fr + 1.3 ? 0.5 + 0.5 * Math.abs(sn(t, 0.3)) : 1} />
        </Layer>
        <Word x={1560} y={300} s={60} c={ROSE} o={pr(t, sl, sl + 0.3)}>
          a tiny slide
        </Word>
        <Word x={1600} y={560} s={52} c={TEAL} o={pr(t, fr, fr + 0.3)}>
          friction
        </Word>
      </g>
    );
  }
  const v = fly(t, [[so - 0.1, 980, 660, 1.12], [pl, 1000, 670, 1.15], [le, 1180, 520, 1.3], [LE(13) + 0.6, 1220, 500, 1.34]]);
  const tug = pl + 0.4,
    dx = t < tug ? 0 : 1600 * pr(t, tug, tug + 0.14, ei),
    [fx] = at('tara_pull', 0, 0, 760, 190, 510),
    hop = t > tug ? Math.abs(Math.sin((t - tug) * 9)) * 16 * Math.exp(-(t - tug) * 2.4) : 0;
  const COLS = ['#ff6b8a', '#ffc23d', '#38c6a8', '#5b8fe0', '#b77ae0'];
  return (
    <g>
      <Paint />
      <Pantry t={t} v={v}>
        <Place id="pantry" v={v} d={0.45} op={0}>
          <Doors x={1313} y={218} w={195} h={284} p={pr(t, di - 0.2, di + 0.5, back)} />
        </Place>
        <Layer v={v}>
          <SideTable x={SX} y={SF} w={SW} dx={dx} gone={t > tug + 0.14}>
            {COLS.map((c, i) => (
              <Plate key={i} t={t} x={SX + (i - 2) * 6} y={STOP - 8 - i * 10 - hop * (i / 4)} s={150} tilt={0.27} plastic={c} face={i === 4 ? (t > tug ? 'wow' : 'calm') : null} />
            ))}
          </SideTable>
          <Actor t={t} id="tara_pull" x={SX + SW / 2 + 10 + Math.min(dx, 300) * 0.3 - fx} y={SF + 6} h={760} look={t > tug ? 'happy' : 'grit'} lx={-1} a={t > tug ? 6 * pr(t, tug, tug + 0.15, back) : 0} />
          <Actor t={t} id="bhandari_proud" x={1700} y={SF + 10} h={760} look={t > di ? 'smug' : 'calm'} lx={-0.6} />
          {t > tug && t < tug + 0.6 && [0, 1, 2].map((i) => <path key={i} d={`M${SX - 200} ${STOP - 30 + i * 30}H${SX + 420}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={1 - pr(t, tug + 0.1, tug + 0.6)} />)}
        </Layer>
      </Pantry>
      <Word x={560} y={300} s={70} c={ROSE} o={pr(t, pl, pl + 0.3) * (1 - pr(t, le - 0.2, le))}>
        plastic plates
      </Word>
      <Pop t={t} a={di + 0.3} x={760} y={220} s={84} c="#fff" edge={NAVY}>
        not the good china!
      </Pop>
    </g>
  );
};

/* ===== 14  At eight, the Maharani admires the marble ... It was Newton's. ===== */
const S14: React.FC<T> = ({t}) => {
  const ad = W(14, 'admires'),
    pe = W(14, 'peacock'),
    ey = W(14, 'eyeing'),
    mr = W(14, 'Mr'),
    bl = W(14, 'blink'),
    no = W(14, 'Nothing'),
    nv = W(14, 'never'),
    ne = W(14, "Newton's");
  const close = t > mr - 0.1 && t < no - 0.1;
  // the peacock walks in along the bare table, stops at a candlestick, then backs away
  const back2 = bl + 0.5;
  const px = t < back2 ? mix(-500, 640, pr(t, pe - 0.6, ey + 0.3, eo)) : mix(640, -900, pr(t, back2, back2 + 2.4, ei));
  const walking = (t > pe - 0.6 && t < ey + 0.3) || (t > back2 && t < back2 + 2.4);
  const bob = walking ? Math.abs(Math.sin(t * 7)) * 6 : 0;
  const v = close ? fly(t, [[mr - 0.1, 1600, 520, 1.9], [bl, 1620, 470, 2.25], [no - 0.1, 1630, 460, 2.3]]) : t < mr ? fly(t, [[L(14) - 0.4, 1080, 680, 1.2], [ad, 1060, 700, 1.24], [pe, 1100, 690, 1.25], [mr, 1130, 700, 1.27]]) : fly(t, [[no - 0.1, 1060, 650, 1.2], [nv, 1040, 640, 1.15], [LE(14) + 7, 1020, 600, 1.1]]);
  const jy = TY - TABLE.TD * 0.5;
  return (
    <g>
      <Paint />
      <Terrace t={t} v={v} />
      <Layer v={v} d={0.4}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Burst key={i} t={t} a={nv - 0.4 + i * 0.5} x={600 + rnd(i * 3) * 800} y={260 + rnd(i * 7) * 200} r={200 + rnd(i) * 120} c={['#ffb000', '#ff3d8b', '#3d7bff'][i % 3]} seed={i} />
        ))}
      </Layer>
      <Layer v={v}>
        <Actor t={t} id="bhandari_proud" x={1660} y={1046} h={610} look={close ? 'stare' : t > nv ? 'smug' : 'calm'} lx={-0.8} still={close} />
        <Table t={t} x0={TX0} x1={TX1} y={TY} st={{bare: true}}>
          <Places
            t={t}
            x0={TX0}
            x1={TX1}
            y={TY}
            candles={340}
            mid={
              t > pe - 0.6 && px > -880 ? (
                <g transform={`translate(0 ${-bob})`}>
                  <Peacock t={t} x={px} y={jy + 6} h={610} flip={t > back2} glare={t > ey && t < back2 + 0.5 ? 1 : 0} />
                </g>
              ) : null
            }
          />
          {/* the table's brass nameplate */}
          <g transform={`translate(980 ${TY + 70})`}>
            <rect x={-200} y={-34} width={400} height={68} rx={12} fill="url(#cGold)" stroke="#5b3a22" strokeWidth={4} />
            <Word x={0} y={14} s={40} c="#5b3a22" edge="#fff3c0">
              {"NEWTON'S TABLE"}
            </Word>
            <Glow x={0} y={0} r={260} c="#fff3b0" o={pr(t, ne - 0.2, ne + 0.4) * (0.6 + 0.2 * sn(t, 1.2))} />
          </g>
        </Table>
        <Glints t={t} pts={[[-200, TY - 60], [250, TY - 90], [800, TY - 50], [1200, TY - 100], [520, TY - 10], [40, TY - 30]]} r={t > ad ? 28 : 12} />
      </Layer>
      {/* from the Maharani's own seat: the carved arm of her chair in the foreground */}
      {!close && (
        <Layer v={v}>
          <ChairArm x={250} y={770} s={1.2} />
        </Layer>
      )}
      {close && (
        <g transform={`translate(560 330) scale(${popIn(t, bl - 0.5)})`}>
          <clipPath id="pk14">
            <circle r={210} />
          </clipPath>
          <circle r={222} fill="#fff" stroke={NAVY} strokeWidth={6} />
          <g clipPath="url(#pk14)">
            <rect x={-260} y={-260} width={520} height={520} fill="#ffe1c2" />
            <Peacock t={t} x={-230} y={800} h={2045} glare={t < bl + 0.3 ? 1 : 0.2} />
          </g>
        </g>
      )}
      <Recap
        t={t}
        a={LE(14) + 1.3}
        rows={['Balanced forces cancel: no change in motion.', 'An unbalanced force changes motion.', 'Inertia: objects resist a change in motion.', 'First law: rest stays rest, motion stays steady.', 'More mass means more inertia.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'zoom', from: ['#fff3d6', 1100, 560]},
  {C: S2, from: ['#e0607e', 960, 640]},
  {C: S3, from: ['#fff6c0', 760, 700]},
  {C: S4, k: 'cut'},
  {C: S5, from: ['#f39a1e', 900, 640]},
  {C: S6, k: 'cut'},
  {C: S7, from: ['#ffffff', 960, 700]},
  {C: S8, from: ['#fff3c4', 960, 540]},
  {C: S9, k: 'zoom', from: ['#fff3c4', 960, 600]},
  {C: S10, from: ['#f39a1e', 960, 700]},
  {C: S11, from: ['#ffd27a', 960, 560]},
  {C: S12, k: 'cut'},
  {C: S13, from: ['#ffffff', 860, 700]},
  {C: S14, from: ['#ffd27a', 960, 600]},
];
