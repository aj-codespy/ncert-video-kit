// "Why Throw Salt on the Ice?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Layer, Motes, Place, Point, Poof, Pop, Rays, Recap, Spark, Sparks, Streaks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, fontFamily, type Scene, type View} from '@kit';
import {
  Book, Bulbs, Car, Clock, Mug, Crystal, Cube, Freezer, Frost, Grain, Hat, HeatCoin, INK, Iris, Jar, Jug, Kulfi, Lens, Match, Mol, Motor, Mould, Paint, Person, Petals, Plug, Radiator, Sack, SaltArc, Shafts, Spoon, Stand,
  SugarCube, Thermo, Truck, Tub, Turnstile, WARM, Weather, at, lin, popIn, tY, wrap, type Feel, type Flavour, type Kind,
} from './cast';

type T = {t: number};
/** a whip between two shots: white streaks for a moment around c */
const Whip: React.FC<{t: number; c: number; o?: number}> = ({t, c, o = 0.8}) => {
  const k = 1 - cl(Math.abs(t - c) / 0.16);
  return k <= 0 ? null : (
    <g>
      <rect width={1920} height={1080} fill="#ffffff" opacity={k * 0.35 * o} />
      <Streaks t={t} n={30} v={5000} o={k * o} h={14} />
    </g>
  );
};
/** a falling musical note */
const Note: React.FC<{x: number; y: number; s: number; o?: number; a?: number}> = ({x, y, s, o = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`} opacity={o}>
    <ellipse cx={-14} cy={30} rx={22} ry={16} fill={INK} transform="rotate(-20 -14 30)" />
    <path d="M4 26V-60Q30 -50 34 -26" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);
/** a question mark that pops and floats */
const Ask: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string}> = ({t, a, x, y, s = 110, c = '#e0405a'}) => {
  const p = popIn(t, a, 0.4);
  return p <= 0 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 1.6, x * 0.01) * 10}) rotate(${sn(t, 2.2, x * 0.01) * 10}) scale(${p})`}>
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke="#fff" strokeWidth={s * 0.14} paintOrder="stroke">
        ?
      </text>
    </g>
  );
};

/* ---------- the garden party ---------- */
const QUEUE = [...Array(28)].map((_, i) => {
  const q = i / 27;
  return {x: mix(1700, 760, Math.pow(q, 0.75)), y: mix(1075, 800, Math.pow(q, 0.6)), s: mix(330, 62, Math.pow(q, 0.5))};
});
const Party: React.FC<{t: number; v: View; lights: number; sad?: number; look?: number; up?: number; cheer?: number; stand?: number; children?: any}> = ({t, v, lights, sad = 0, look = 0, up = 0, cheer = 0, stand, children}) => (
  <g>
    <Place id="party" v={v} d={0.55}>
      <Bulbs t={t} a={[150, 360]} b={[880, 400]} on={lights} sag={50} />
      <Bulbs t={t} a={[880, 400]} b={[1620, 380]} on={cl(lights * 2 - 1)} sag={56} />
      {stand !== undefined && <Stand t={t} x={470} y={650} s={150} full={stand} />}
    </Place>
    <Layer v={v} d={0.75}>
      {[...QUEUE].reverse().map((p, k) => {
        const i = QUEUE.length - 1 - k,
          hop = cheer > 0 ? Math.abs(sn(t, 0.5, i * 0.13)) * 30 * cheer : Math.abs(sn(t, 0.9, i * 0.21)) * 6 * (1 - sad);
        return <Spoon key={i} t={t} x={p.x} y={p.y - hop * (p.s / 200)} s={p.s} feel={cheer > 0.5 ? 'joy' : sad > 0.5 ? 'sad' : up > 0.5 ? 'shock' : 'happy'} seed={i} look={look} a={sn(t, 1.7, i * 0.3) * 4 - sad * 8} />;
      })}
    </Layer>
    {children}
    <Motes t={t} n={24} c="#fff3c0" o={0.5} r={3.4} />
  </g>
);

/* ---------- 0  Two hundred guests ... So, now what? ---------- */
const S0: React.FC<T> = ({t}) => {
  const hu = wd(0, 'Two'),
    el = wd(0, 'electricity'),
    de = wd(0, 'dessert'),
    fr = wd(0, 'freezer'),
    di = wd(0, 'died'),
    fo = wd(0, 'four'),
    ku = wd(0, 'kulfi'),
    so = wd(0, 'soup'),
    sw = wd(0, 'So'),
    now = wd(0, 'now'),
    wh = wd(0, 'what');
  const c1 = fr - 0.28,
    c2 = sw - 0.1;
  let body;
  if (t < c1) {
    const v = fly(t, [[0, 1250, 800, 1.5], [hu + 0.9, 1130, 720, 1.3], [el, 960, 560, 1.06], [el + 0.8, 900, 560, 1.04], [de - 0.15, 620, 620, 1.22], [c1, 560, 640, 1.34]]);
    const off = pr(t, el + 0.15, el + 0.9, lin);
    body = (
      <Party t={t} v={v} lights={1 - off} up={t > el && t < de ? 1 : 0} sad={pr(t, de + 0.2, de + 0.5)} look={t > de ? -1 : 0} stand={0}>
        {t > el + 0.1 && t < el + 1.2 && <Poof t={t} a={el + 0.85} x={proj(v, 300, 400)[0]} y={proj(v, 300, 400)[1]} r={70} c="#d8dce8" />}
        <Pop t={t} a={hu + 0.15} b={el - 0.1} x={960} y={250} s={170} c={GOLD} r={-4}>
          200
        </Pop>
        {(() => {
          const [sx, sy] = proj({...v, z: 1 + (v.z - 1) * 0.55, cx: 960 + (v.cx - 960) * 0.55, cy: 540 + (v.cy - 540) * 0.55}, 470, 520);
          return <Cross t={t} a={de + 0.1} x={sx} y={sy} s={60} />;
        })()}
      </Party>
    );
  } else if (t < c2) {
    const v = knock(fly(t, [[c1, 1150, 640, 1.12], [di + 0.3, 1260, 600, 1.22], [fo - 0.1, 1290, 420, 1.3], [fo + 0.9, 1290, 430, 1.3], [ku - 0.15, 1320, 680, 1.25], [ku + 0.4, 1310, 660, 1.62], [so + 0.2, 1320, 700, 1.66], [c2, 1320, 700, 1.68]]), t, di + 0.15, 18);
    const life = 1 - pr(t, fr, di + 0.3),
      open = pr(t, ku - 0.25, ku + 0.25, back),
      spill = pr(t, so, so + 0.5, eo);
    body = (
      <g>
        <Place id="kitchen" v={v} d={0.45}>
          <Clock x={1270} y={262} r={62} h={4 + sn(t, 6) * 0.002} />
          {t > fo && t < fo + 1.3 && <Glow x={1270} y={262} r={140} c="#fff3b0" o={1 - pr(t, fo + 0.6, fo + 1.3)} />}
        </Place>
        <Layer v={v}>
          <Freezer t={t} x={1330} y={1030} s={560} life={life} cough={t > fr - 0.1 && t < di + 0.5 ? 1 : 0} open={open} />
          {open > 0.3 &&
            [0, 1, 2, 3, 4, 5].map((i) => {
              const row = Math.floor(i / 3),
                tip = i === 4 ? spill * 24 : 0;
              return <Mould key={i} t={t} x={1215 + (i % 3) * 92} y={row ? 712 : 560} w={66} lid={1} fill={0.95} hard={0} slosh={1} seed={i} a={tip} feel={i === 4 ? (spill > 0.3 ? 'sad' : 'calm') : undefined} />;
            })}
          {spill > 0 && [0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${1340 + i * 12} ${730 + spill * (60 + i * 40)}) scale(${9 - i})`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#fff6dc" stroke="#d8b870" strokeWidth={0.12} opacity={1 - spill * 0.5} />)}
          {t > di && <Note x={1520 + (t - di) * 60} y={520 + (t - di) * 150} s={70} a={(t - di) * 40} o={1 - pr(t, di + 1.2, di + 1.7)} />}
        </Layer>
        <Pop t={t} a={so - 0.05} b={c2 + 0.3} x={760} y={240} s={130} c="#fff6dc" edge="#7a5a20" r={3}>
          SOUP
        </Pop>
      </g>
    );
  } else {
    const v = fly(t, [[c2, 980, 620, 1.12], [wh, 880, 560, 1.28], [9.4, 860, 550, 1.32]]);
    const slide = pr(t, c2, c2 + 0.45, eo);
    body = (
      <g>
        <Place id="kitchen" v={v} d={0.45}>
          <Clock x={1270} y={262} r={62} h={4} />
        </Place>
        <Layer v={v}>
          <Freezer t={t} x={1330} y={1030} s={560} life={0} open={0} feel="dead" />
          <Person t={t} id="anaya_despair" x={mix(400, 800, slide)} y={1035} gh={610} mood="worry" look={0.6} />
        </Layer>
        <Ask t={t} a={now} x={proj(v, 600, 380)[0]} y={proj(v, 600, 380)[1]} />
        <Ask t={t} a={wh} x={proj(v, 1000, 330)[0]} y={proj(v, 1000, 330)[1]} s={140} />
        <Ask t={t} a={wh + 0.25} x={proj(v, 820, 250)[0]} y={proj(v, 820, 250)[1]} s={90} c="#2f7fc0" />
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {body}
      <Whip t={t} c={c1} />
      <Whip t={t} c={c2} o={0.5} />
    </g>
  );
};

/* ---------- the ice in its bucket, seen from above ---------- */
/** where the moulds stand in the painted bucket */
const SPOTS: [number, number][] = [[760, 420], [1010, 360], [1250, 430], [700, 660], [960, 620], [1220, 680], [960, 860]];
const IceMountain: React.FC<{t: number; x: number; y: number; s: number; grow?: number}> = ({t, x, y, s, grow = 1}) => {
  const blocks: [number, number, number][] = [];
  for (let lv = 0; lv < 8; lv++) for (let k = 0; k < 8 - lv; k++) blocks.push([(k - (7 - lv) / 2) * 112 + (rnd(lv * 9 + k) - 0.5) * 24, -60 - lv * 92, lv * 9 + k]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s / 100})`}>
      <ellipse cy={6} rx={480} ry={30} fill="#7aa8c8" opacity=".3" />
      {blocks.map(([cx, cy, i], n) => {
        const sz = 118 - (rnd(i * 5) * 14),
          q = cl(grow * 1.25 - (n / blocks.length) * 1.0),
          dropY = (1 - pr(q, 0, 1, back)) * -300;
        if (q <= 0) return null;
        return (
          <g key={i} transform={`translate(${cx} ${cy + dropY}) rotate(${(rnd(i * 3) - 0.5) * 24})`} opacity={cl(q * 4)}>
            <rect x={-sz / 2} y={-sz / 2} width={sz} height={sz} rx={16} fill="url(#pIce)" stroke="#4a88b8" strokeWidth={4} />
            <path d={`M${-sz * 0.3} ${-sz * 0.25}L${-sz * 0.25} ${sz * 0.2}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity=".85" />
            <Spark x={sz * 0.2} y={-sz * 0.2} r={20 * Math.max(0, sn(t, 1.7 + rnd(i), rnd(i * 5)))} c="#fff" />
          </g>
        );
      })}
    </g>
  );
};
/** a mould pushed into the ice, seen from above: only its lid shows */
const LidTop: React.FC<{t: number; x: number; y: number; r: number; seed?: number}> = ({t, x, y, r, seed = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.25} fill="#9fc8e0" opacity=".5" />
    <circle r={r} fill="url(#pSteel)" stroke={INK} strokeWidth={r * 0.08} />
    <circle r={r * 0.62} fill="url(#pSteelV)" stroke={INK} strokeWidth={r * 0.04} />
    <circle r={r * 0.18} fill="#e9f0f5" stroke={INK} strokeWidth={r * 0.04} />
    <path d={`M${-r * 0.6} ${-r * 0.4}A${r * 0.75} ${r * 0.75} 0 0 1 ${-r * 0.1} ${-r * 0.72}`} stroke="#fff" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
    <Spark x={r * 0.4} y={-r * 0.5} r={r * 0.3 * Math.max(0, sn(t, 1.5, seed * 0.3))} c="#fff" />
  </g>
);

/* ---------- 1  Chef Anaya does have a mountain of ice ... extremely cold soup. ---------- */
const S1: React.FC<T> = ({t}) => {
  const an = wd(1, 'Anaya'),
    mo = wd(1, 'mountain'),
    ic = wd(1, 'ice'),
    pu = wd(1, 'pushes'),
    de = wd(1, 'deep'),
    wa = wd(1, 'waits'),
    ho = wd(1, 'hour'),
    th = wd(1, 'Then'),
    op = wd(1, 'opens'),
    it = wd(1, 'It'),
    ex = wd(1, 'extremely'),
    co = wd(1, 'cold');
  const c1 = wd(1, 'So') - 0.1,
    c2 = th - 0.15;
  let body;
  if (t < c1) {
    const v = fly(t, [[L(1) - 0.4, 760, 640, 1.12], [an + 0.4, 820, 620, 1.16], [mo - 0.1, 1100, 620, 1.1], [ic, 1380, 330, 1.22], [c1, 1400, 260, 1.3]]);
    const climb = pr(t, mo, ic + 0.4, eo);
    body = (
      <g>
        <Place id="kitchen" v={v} d={0.45}>
          <Clock x={1270} y={262} r={62} h={4.2} />
        </Place>
        <Layer v={v}>
          <IceMountain t={t} x={1420} y={1050} s={100} grow={pr(t, mo - 0.5, ic + 0.2, lin)} />
          <g transform={`translate(1420 ${1050 - 704 - 60 + (1 - popIn(t, ic + 0.2)) * -400})`} opacity={t > ic + 0.2 ? 1 : 0}>
            <path d="M0 0V-120" stroke={WARM} strokeWidth={8} />
            <path d={`M0 -120L${90 + sn(t, 0.5) * 8} -95L0 -70Z`} fill="#e0405a" stroke={WARM} strokeWidth={4} />
          </g>
          <Person t={t} id="anaya_order" x={560} y={1035} gh={620} mood={t > mo ? 'fierce' : 'calm'} look={0.8} />
        </Layer>
        <Point t={t} a={an - 0.05} b={mo - 0.2} x={proj(v, 560, 330)[0]} y={proj(v, 560, 330)[1]} dx={-150} dy={-110} s={44}>
          Chef Anaya
        </Point>
      </g>
    );
  } else if (t < c2) {
    const v = knock(fly(t, [[c1, 980, 560, 1.02], [de, 980, 600, 1.14], [wa, 980, 580, 1.08], [c2, 960, 560, 1.12]]), t, de + 0.1, 12);
    const shadow = pr(t, wa - 0.1, th - 0.2, lin);
    body = (
      <g>
        <Place id="bucket" v={v} d={0.8}>
          {SPOTS.map(([x, y], i) => {
            const a = pu - 0.35 + i * 0.16,
              q = pr(t, a, a + 0.55, lin),
              sink = pr(t, de - 0.05 + i * 0.03, de + 0.35 + i * 0.03, back);
            if (q <= 0) return null;
            const fx = mix(-200 + i * 80, x, q),
              fy = mix(-200, y, q) - Math.sin(q * Math.PI) * 260;
            return (
              <g key={i}>
                {q >= 1 && <Poof t={t} a={a + 0.55} x={x} y={y} r={90} n={10} c="#ffffff" seed={i} />}
                {q < 1 ? (
                  <g transform={`translate(${fx} ${fy}) rotate(${(1 - q) * 40 - 10})`}>
                    <Mould t={t} x={0} y={-80} w={115} lid={0} feel="joy" seed={i} />
                  </g>
                ) : (
                  <g transform={`translate(${x} ${y + sink * 8}) scale(${1.2 - sink * 0.35})`}>
                    <LidTop t={t} x={0} y={0} r={68} seed={i} />
                  </g>
                )}
                {q >= 1 && [...Array(9)].map((_, k) => {
                  const g = (k / 9) * Math.PI * 2 + i,
                    R = 70 + rnd(k + i * 9) * 20;
                  return <circle key={k} cx={x + Math.cos(g) * R} cy={y + Math.sin(g) * R * 0.8} r={5 + rnd(k * 3 + i) * 6} fill="#ffffff" opacity={0.85 * sink} />;
                })}
              </g>
            );
          })}
          {shadow > 0 && <rect x={-400} y={-200} width={900} height={1600} fill="#5a7aa8" opacity={0.18 * Math.sin(shadow * Math.PI)} transform={`translate(${mix(-500, 2300, shadow)} 0) rotate(18)`} />}
        </Place>
        {t > wa - 0.2 && (
          <g transform={`translate(1640 230) scale(${popIn(t, wa - 0.2) * (1 - pr(t, c2 - 0.25, c2))})`}>
            <Clock x={0} y={0} r={130} h={4.3 + pr(t, wa, th - 0.2, eio)} spin={1} />
          </g>
        )}
        <Pop t={t} a={ho - 0.05} b={c2} x={1640} y={440} s={84} c="#ffffff">
          1 hour
        </Pop>
      </g>
    );
  } else {
    const v = fly(t, [[c2, 1040, 640, 1.08], [op + 0.3, 1060, 640, 1.12], [it, 920, 620, 1.2], [co, 880, 590, 1.26], [LE(1) + 0.5, 870, 585, 1.28]]);
    const lid = pr(t, op - 0.1, op + 0.35, eo),
      shiver = t > ex && t < co + 0.6 ? Math.sin(t * 70) * 5 : 0,
      [sx, sy] = at('anaya_taste', 760, 1035, 620, 420, 248);
    body = (
      <g>
        <Place id="kitchen" v={v} d={0.45}>
          <Clock x={1270} y={262} r={62} h={5.3} />
        </Place>
        <Layer v={v}>
          <Tub t={t} x={1500} y={1040} w={520} lids={3} />
          <Mould t={t} x={1080} y={840} w={90} lid={lid} fill={0.9} hard={0} slosh={0.6} feel={t > co ? 'sad' : undefined} seed={2} />
          <g transform={`translate(${shiver} 0)`}>
            <Person t={t} id="anaya_taste" x={760} y={1035} gh={620} mood={t > co ? 'sour' : t > ex ? 'shock' : 'calm'} shut={t > it && t < ex ? 1 : 0} />
          </g>
          {t > ex &&
            [0, 1, 2].map((i) => {
              const p = ((t - ex) * 1.1 + i * 0.33) % 1;
              return <path key={i} transform={`translate(${sx + shiver} ${sy + p * 160}) scale(9)`} opacity={1 - p} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#ffd07a" stroke="#c08020" strokeWidth={0.12} />;
            })}
          {t > ex && [0, 1, 2, 3, 4].map((i) => <Spark key={i} x={700 + rnd(i) * 160} y={360 + rnd(i * 3) * 160} r={14 * Math.abs(sn(t, 0.6, rnd(i * 7)))} c="#cfefff" />)}
        </Layer>
        <Pop t={t} a={co} b={LE(1) + 1} x={1250} y={300} s={110} c="#bfe6ff" edge="#1f4a7a" r={-3}>
          COLD SOUP
        </Pop>
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {body}
      <Whip t={t} c={c1} />
      <Whip t={t} c={c2} />
    </g>
  );
};

/* ---------- the cave of temperature: a giant thermometer standing in an ice cave ---------- */
const TX = 760,
  TB = 1010,
  TL = 3000; // the thermometer is taller than the screen: the camera travels along it
const Cave: React.FC<{t: number; v: View; T: number; floor: number; children?: any; door?: number; front?: any; marks?: number[]}> = ({t, v, T, floor, children, door = 1, front, marks = [10, 0, -10, -20]}) => {
  const fy = TB + tY(floor, TL),
    dy = TB + tY(-12, TL);
  return (
    <g>
      <Place id="icecave" v={v} d={0.35} />
      <Shafts t={t} o={0.8} />
      <Layer v={v}>
        <Thermo t={t} x={TX} y={TB} L={TL} T={T} marks={marks} w={90} />
        {door > 0 && (
          <g transform={`translate(${TX + 230} ${dy})`} opacity={door}>
            <rect x={-20} y={0} width={300} height={40} rx={12} fill="url(#pIce)" stroke="#3a78a8" strokeWidth={5} />
            <rect x={60} y={-190} width={140} height={190} rx={16} fill="url(#pWood)" stroke={WARM} strokeWidth={6} />
            <rect x={78} y={-170} width={104} height={70} rx={8} fill="#c98a4a" opacity=".5" />
            <circle cx={180} cy={-90} r={10} fill="url(#pCopper)" stroke={WARM} strokeWidth={3} />
            <g transform="translate(130 -250)">
              <rect x={-150} y={-36} width={300} height={66} rx={16} fill="#fffaf0" stroke={WARM} strokeWidth={5} />
              <text x={0} y={10} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={WARM}>
                KULFI FREEZES
              </text>
            </g>
          </g>
        )}
        {children}
        {/* the floor at the freezing point: an ice ledge with a red edge */}
        <g transform={`translate(${TX} ${fy})`}>
          <path d="M-360 0H1300L1260 70Q400 110 -330 64Z" fill="url(#pIce)" stroke="#3a78a8" strokeWidth={6} />
          <rect x={-370} y={-8} width={1680} height={22} rx={10} fill="#ff6a7a" stroke={INK} strokeWidth={5} />
          <text x={560} y={66} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#c8203a" stroke="#fff" strokeWidth={10} paintOrder="stroke">
            FREEZING POINT
          </text>
        </g>
        {front}
      </Layer>
      <Motes t={t} n={34} c="#ffffff" o={0.7} r={3.6} vy={-8} />
    </g>
  );
};

/* ---------- 2  Here is her problem ... using only ice? ---------- */
const S2: React.FC<T> = ({t}) => {
  const pb = wd(2, 'problem'),
    me = wd(2, 'Melting'),
    ze = wd(2, 'zero'),
    wi = wd(2, 'will'),
    lo = wd(2, 'lower'),
    bu = wd(2, 'But'),
    su = wd(2, 'sugar'),
    mi = wd(2, 'milk'),
    ne = wd(2, 'needs'),
    fz = wd(2, 'freeze'),
    ho = wd(2, 'How'),
    cd = wd(2, 'colder', 2),
    on = wd(2, 'only');
  const fy = TB + tY(0, TL),
    dy = TB + tY(-12, TL);
  // the line falls to 0 and stops on the floor; it tries to go lower and bounces back
  const T = kf(t, [[L(2), 9], [ze - 0.05, 0.2], [ze + 0.1, -0.4], [ze + 0.3, 0], [wi, 0], [wi + 0.3, -0.9], [wi + 0.55, 0.1], [lo, 0], [lo + 0.25, -0.7], [lo + 0.5, 0]], eio);
  const v = knock(
    knock(
      fly(t, [[L(2) - 0.4, 960, TB + tY(9, TL), 1.1], [me, 960, TB + tY(5, TL), 1.08], [ze, 1000, fy + 60, 1.12], [lo + 0.5, 1040, fy + 80, 1.15], [bu + 0.2, 1120, fy + 60, 1.12], [mi + 0.5, 1120, fy + 40, 1.14], [ne + 0.3, 1060, dy - 80, 1.05], [fz + 0.3, 1060, dy - 60, 1.1], [ho - 0.2, 1040, fy + 150, 0.82], [LE(2) + 0.5, 1000, fy + 160, 0.8]]),
      t, ze + 0.05, 18),
    t, wi + 0.3, 12);
  const v2 = knock(v, t, lo + 0.25, 12);
  const hits = [ze + 0.05, wi + 0.3, lo + 0.25];
  const mx = TX + 330,
    mouldIn = popIn(t, bu - 0.1, 0.5),
    sug = pr(t, su - 0.1, su + 0.5, lin),
    mil = pr(t, mi - 0.1, mi + 0.5, lin),
    look = t > ne ? 1 : 0;
  return (
    <g>
      <Paint />
      <Cave t={t} v={v2} T={T} floor={0} door={pr(t, ne - 0.3, ne + 0.2)} marks={[10, -10, -20]}>
        {/* the 0 stands on the floor, which would hide it at its own height */}
        <text x={TX - 68} y={fy - 24} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={72} fill="#e0405a">
          0
        </text>
        {t > ne && t < ho + 0.4 && (
          <g opacity={1 - pr(t, ho, ho + 0.4)}>
            <path d={`M${mx + 40} ${fy + 120}V${dy - 300}`} stroke="#ffffff" strokeWidth={10} strokeDasharray="10 26" strokeLinecap="round" />
            <path d={`M${mx + 10} ${dy - 336}L${mx + 40} ${dy - 290}L${mx + 70} ${dy - 336}`} stroke="#ffffff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {/* each time the line tries to go lower it bumps into the floor */}
        {hits.map((h, i) => t > h && t < h + 0.6 && <Sparks key={i} t={t} n={8} x={TX - 120} y={fy - 140} w={240} h={160} r={30} c="#ffffff" seed={i} />)}
        {hits.slice(1).map((h, i) => (
          <g key={i} opacity={t > h && t < h + 0.9 ? 1 - pr(t, h + 0.5, h + 0.9) : 0} transform={`translate(${TX + 150} ${fy + 120}) scale(${popIn(t, h)})`}>
            <circle r={44} fill="#e5484d" stroke="#fff" strokeWidth={8} />
            <path d="M-18 -18L18 18M18 -18L-18 18" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
          </g>
        ))}
        {/* melt water from the cube: it melts, but stays at zero */}
        <ellipse cx={TX - 230} cy={fy + 2} rx={60 + 50 * pr(t, me, wi, lin)} ry={10} fill="#8fd0f0" opacity={0.7} />
        {/* a melting ice cube sits on the freezing-point floor */}
        <Cube t={t} x={TX - 230} y={fy} s={150} melt={0.25} feel={t > wi && t < lo + 0.7 ? 'sly' : 'happy'} look={1} a={t > wi && t < lo + 0.8 ? sn(t, 0.5) * 8 : 0} />
        {mouldIn > 0 && (
          <g transform={`translate(${mx + (1 - pr(t, bu - 0.1, bu + 0.5, eo)) * 700} ${fy - 218}) rotate(${(1 - pr(t, bu - 0.1, bu + 0.6, back)) * 12}) scale(${mouldIn})`}>
            <Mould t={t} x={0} y={0} w={130} lid={1} fill={0.95} hard={0} slosh={0.5} feel={t > fz ? 'sad' : look ? 'shock' : 'calm'} look={look ? 0 : -1} seed={3} />
          </g>
        )}
        {sug > 0 && sug < 1 && <g transform={`translate(${mix(mx + 300, mx, sug)} ${fy - 200 - Math.sin(sug * Math.PI) * 160 - 30})`}><SugarCube t={t} x={0} y={0} s={90} a={sug * 300} /></g>}
        {mil > 0 && mil < 1 && <path transform={`translate(${mix(mx + 300, mx, mil)} ${fy - 200 - Math.sin(mil * Math.PI) * 180 - 20}) scale(44)`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#fffdf6" stroke={INK} strokeWidth={0.08} />}
        <Person t={t} id="anaya_despair" x={1560} y={fy + 30} gh={480} o={pr(t, ho - 0.3, ho + 0.1)} mood="worry" look={-0.8} lookY={-0.3} />
      </Cave>
      <Point t={t} a={su} b={ne - 0.1} x={proj(v2, mx + 30, fy - 230)[0]} y={proj(v2, mx + 30, fy - 210)[1]} dx={360} dy={130} s={40}>
        sugar + milk
      </Point>
      <Pop t={t} a={cd - 0.05} x={1460} y={740} s={88} c="#bfe6ff" edge="#1f4a7a" r={-3}>
        colder than ice?
      </Pop>
      <Ask t={t} a={on} x={proj(v2, 1790, fy - 400)[0]} y={proj(v2, 1790, fy - 400)[1]} s={100} />
    </g>
  );
};

/* ---------- 3  An old kulfi maker called Rahmat ... throws it all over the ice. ---------- */
const S3: React.FC<T> = ({t}) => {
  const ra = wd(3, 'Rahmat'),
    wa = wd(3, 'watching'),
    pi = wd(3, 'picks'),
    sa = wd(3, 'sack'),
    th = wd(3, 'throws'),
    ic = wd(3, 'ice');
  const c1 = pi - 0.12;
  const TUBX = 1080,
    TUBY = 1000,
    TUBW = 430;
  const throwAt = th - 0.1,
    flight = pr(t, throwAt, ic + 0.25, (x) => mix(x, eo(x), 0.5)); // slow motion arc
  let v: View;
  if (t < c1) v = fly(t, [[L(3) - 0.4, 1500, 640, 1.2], [ra - 0.3, 700, 620, 1.18], [wa, 560, 560, 1.28], [c1, 560, 560, 1.3]]);
  else v = knock(fly(t, [[c1, 700, 640, 1.12], [sa + 0.2, 720, 620, 1.15], [th, 860, 560, 1.06], [ic, 980, 560, 1.06], [LE(3) + 0.4, 1060, 700, 1.25]]), t, sa + 0.05, 10);
  const pose = t < c1 ? 'rahmat_stand' : t < throwAt ? 'rahmat_turn' : 'rahmat_throw';
  const RX = 520,
    RY = 1010,
    RG = 600;
  const lift = pr(t, pi, sa + 0.1, back);
  const hand = at('rahmat_throw', RX, RY, RG, 735, 175);
  return (
    <g>
      <Paint />
      <Place id="yard" v={v} d={0.5} />
      <Layer v={v} d={0.5}>
        {[0, 1, 2].map((i) => {
          const q = wrap(t * 0.12 + i * 0.33, 1);
          return <ellipse key={i} cx={300 + i * 320 + sn(t, 2, i * 0.3) * 60} cy={-40 + q * 1100} rx={18} ry={9} fill="#7ab04a" stroke="#3a6a2a" strokeWidth={2} transform={`rotate(${t * 90 + i * 60} ${300 + i * 320} ${-40 + q * 1100})`} opacity={Math.sin(q * Math.PI)} />;
        })}
      </Layer>
      <Layer v={v}>
        <Tub t={t} x={TUBX} y={TUBY} w={TUBW} lids={3} salt={pr(t, ic - 0.3, ic + 0.4)} />
        {t < throwAt && <Person t={t} id={pose} x={RX} y={RY} gh={RG} wink={t < c1 ? pr(t, wa - 0.1, wa + 0.2) : 0} look={1} />}
        {t >= throwAt && <Person t={t} id="rahmat_throw" x={RX} y={RY} gh={RG} a={-4 + pr(t, throwAt, throwAt + 0.4, back) * 4} wink={1} look={1} />}
        {t >= c1 && t < throwAt && (
          <g transform={`translate(0 ${-lift * 40})`}>
            <Sack t={t} x={at('rahmat_turn', RX, RY, RG, 545, 640)[0]} y={at('rahmat_turn', RX, RY, RG, 545, 640)[1]} s={190} />
          </g>
        )}
        {t >= throwAt && <Sack t={t} x={RX + 230} y={RY + 4} s={150} a={pr(t, throwAt, throwAt + 0.4, back) * 70} open={1} />}
        {t >= throwAt && (
          <g>
            <Glow x={hand[0] + 160} y={hand[1] - 80} r={260} c="#fff3b0" o={0.8 * (1 - pr(t, ic, ic + 0.8))} />
            {[0, 1, 2].map((i) => {
              const q = cl(flight * 1.3 - i * 0.12);
              return <Spark key={i} x={mix(hand[0], TUBX, q)} y={mix(hand[1], TUBY - TUBW * 0.7, q) - Math.sin(q * Math.PI) * 330} r={(38 - i * 8) * (q > 0 && q < 1 ? 1 : 0)} c="#fff8d8" />;
            })}
            <SaltArc t={t} a={hand} b={[TUBX, TUBY - TUBW * 0.7]} p={flight * 1.45} up={330} r={15} n={170} />
          </g>
        )}
        <Person t={t} id="anaya_wow" x={1620} y={1010} gh={590} o={pr(t, th - 0.3, th)} mood="shock" look={-1} a={-3} />
      </Layer>
      {t > ic && <Rays x={proj(v, TUBX, TUBY - 330)[0]} y={proj(v, TUBX, TUBY - 330)[1]} c="#fffbe8" o={0.25 * (1 - pr(t, ic, ic + 1))} n={16} r={700} a={t * 10} />}
      <Point t={t} a={ra - 0.05} b={pi - 0.2} x={proj(v, RX, RY - 640)[0]} y={proj(v, RX, RY - 640)[1]} dx={180} dy={-90} s={44}>
        Rahmat
      </Point>
      <Pop t={t} a={wd(3, 'all') + 0.05} b={LE(3) + 0.4} x={1500} y={300} s={110} c="#ffffff" edge="#e0405a" r={4}>
        Nooo!
      </Pop>
      <Whip t={t} c={c1} o={0.5} />
    </g>
  );
};

/* ======================================================================
   The ice surface, magnified: a lattice of water molecules (left) and liquid water (right).
   Molecules leave the surface (L), lock back in (A), or bump into a salt particle and fail (B).
   ====================================================================== */
const SX = 1000,
  DX = 92,
  DY = 104;
const site = (c: number, r: number): [number, number] => [SX - c * DX, 96 + r * DY + (c % 2) * 52];
const ROWS = 9,
  COLS = 13;
/** the two outer columns are the surface: these sites can leave and be filled again */
const SURF: [number, number][] = [];
for (let c = 0; c < 2; c++) for (let r = 0; r < ROWS; r++) SURF.push(site(c, r));
const PRI = [4, 1, 7, 2, 6, 0, 5, 3, 8, 13, 10, 16, 11, 15, 9, 14, 12, 17];
type Ev = {t: number; k: 'L' | 'A' | 'B'; coin?: boolean};
type Anim = {k: 'L' | 'A' | 'B'; slot: number; t: number; seed: number; coin?: boolean};
type Sim = {iv: [number, number][][]; an: Anim[]};
const runSim = (evs: Ev[], empty: number[]): Sim => {
  const iv: [number, number][][] = SURF.map((_, j) => (empty.includes(j) ? [] : [[-1e9, 1e9]]));
  const since: number[] = SURF.map(() => -1e9),
    gone: number[] = SURF.map(() => -1e9);
  const q: number[] = [...empty];
  const an: Anim[] = [];
  evs.forEach((e, n) => {
    if (e.k === 'L') {
      const j = PRI.find((s) => !q.includes(s) && e.t - since[s] > 1.2);
      if (j === undefined) return;
      const last = iv[j][iv[j].length - 1];
      last[1] = e.t;
      q.push(j);
      gone[j] = e.t;
      an.push({k: 'L', slot: j, t: e.t, seed: n, coin: e.coin});
    } else {
      const i = q.findIndex((s) => e.t - gone[s] > 0.9);
      if (i < 0) return;
      const j = q[i];
      if (e.k === 'A') {
        q.splice(i, 1);
        iv[j].push([e.t, 1e9]);
        since[j] = e.t;
      }
      an.push({k: e.k, slot: j, t: e.t, seed: n});
    }
  });
  return {iv, an};
};
const every = (a: number, b: number, step: number, k: 'L' | 'A' | 'B', off = 0): Ev[] => {
  const out: Ev[] = [];
  for (let t = a + off; t < b; t += step) out.push({t, k});
  return out;
};
const filledAt = (sim: Sim, j: number, t: number) => sim.iv[j].some(([a, b]) => t >= a && t < b);
const count = (sim: Sim, k: string, from: number, t: number) => sim.an.filter((x) => x.k === k && x.t >= from && x.t <= t).length;

/** where an ion of the salt parks in front of the surface */
const PARK: [number, number][] = [[SX + 88, 200], [SX + 96, 420], [SX + 84, 610], [SX + 98, 820], [SX + 170, 300], [SX + 176, 720], [SX + 190, 520], [SX + 230, 140], [SX + 240, 900]];
const IceWorld: React.FC<{
  t: number;
  v: View;
  sim: Sim;
  form?: [number, number]; // molecules fly into the lattice between these moments
  hero?: number; // a surface slot to light up
  ions?: (t: number) => {x: number; y: number; kind: Kind; cam?: number; feel?: Feel}[];
  bounceTo?: (a: Anim) => [number, number];
  coins?: number; // leaving molecules carry a coin of heat
  chill?: number; // the ice turns colder: bluer
  children?: any;
}> = ({t, v, sim, form, hero = -1, ions, bounceTo, coins = 0, chill = 0, children}) => {
  const bulk: {x: number; y: number; i: number; c: number; r: number}[] = [];
  for (let c = 2; c < COLS; c++) for (let r = 0; r < ROWS; r++) bulk.push({x: site(c, r)[0], y: site(c, r)[1], i: c * 20 + r, c, r});
  const flyIn = (i: number, x: number, y: number): [number, number, number] => {
    if (!form) return [x, y, 1];
    const ta = mix(form[0], form[1], rnd(i * 3.7)),
      p = pr(t, ta - 0.6, ta, eio),
      ox = (rnd(i * 5) - 0.5) * 700,
      oy = (rnd(i * 7) - 0.5) * 500;
    return [x + ox * (1 - p) + sn(t, 2, rnd(i)) * 30 * (1 - p), y + oy * (1 - p), p];
  };
  const jig = (i: number, k = 1) => [sn(t, 0.42 + rnd(i) * 0.2, rnd(i * 3)) * 3 * k, sn(t, 0.5 + rnd(i * 2) * 0.2, rnd(i * 5)) * 3 * k];
  return (
    <g>
      <Place id="iceface" v={v} d={0.35} />
      <Layer v={v} d={0.35}>
        <radialGradient id="glowwater">
          <stop offset="0" stopColor="#c8f4f0" stopOpacity={0.55} />
          <stop offset="0.55" stopColor="#c8f4f0" stopOpacity={0.38} />
          <stop offset="1" stopColor="#c8f4f0" stopOpacity={0} />
        </radialGradient>
        <ellipse cx={1680} cy={260} rx={1000} ry={820} fill="url(#glowwater)" />
      </Layer>
      <Shafts t={t} x={400} o={0.7} c="#e8fff8" />
      <Layer v={v}>
        {/* a pale glass behind the lattice, so that the molecules read on the painted wall */}
        <path d={`M-600 -200H${SX + 40}V1300H-600Z`} fill="#eafaff" opacity={0.42 + chill * 0.15} />
        <path d={`M${SX + 40} -200H2600V1300H${SX + 40}Z`} fill="#3fc8c0" opacity={0.12} />
        <path d={`M${SX + 40} -200V1300`} stroke="#ffffff" strokeWidth={8} opacity={0.5} strokeDasharray="30 22" />
        {/* hydrogen bonds between neighbours */}
        <g stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={form ? pr(t, form[1] - 0.4, form[1] + 0.3) * 0.8 : 0.8}>
          {bulk.map((b) => {
            const [x2, y2] = site(b.c - 1, b.c % 2 ? b.r : b.r);
            const [x3, y3] = site(b.c, b.r + 1);
            return (
              <g key={b.i}>
                {b.r < ROWS - 1 && <path d={`M${b.x} ${b.y + 34}L${x3} ${y3 - 34}`} strokeDasharray="6 9" />}
                <path d={`M${b.x + 34} ${b.y}L${x2 - 34} ${y2}`} strokeDasharray="6 9" />
              </g>
            );
          })}
        </g>
        {bulk.map((b) => {
          const [x, y, p] = flyIn(b.i, b.x, b.y),
            [jx, jy] = jig(b.i);
          return (
            <g key={b.i} opacity={p < 1 ? 1 : 0.72 - Math.min(0.3, (b.c - 2) * 0.05)}>
              <Mol t={t} x={x + jx} y={y + jy} r={30} feel={chill > 0.5 ? 'strain' : p < 1 ? 'joy' : 'calm'} seed={b.i} a={(rnd(b.i) - 0.5) * 60 + (b.c % 2) * 180} />
              {form && p >= 1 && t < mix(form[0], form[1], rnd(b.i * 3.7)) + 0.35 && <Spark x={x + 30} y={y - 30} r={22} c="#ffffff" />}
            </g>
          );
        })}
        {/* the surface sites */}
        {SURF.map(([x, y], j) => {
          if (!filledAt(sim, j, t))
            return (
              <g key={j}>
                <circle cx={x} cy={y} r={30} fill="#ffffff" opacity={0.25} />
                <circle cx={x} cy={y} r={30} fill="none" stroke="#ffffff" strokeWidth={5} strokeDasharray="7 9" transform={`rotate(${t * 40} ${x} ${y})`} />
              </g>
            );
          const [jx, jy] = jig(j + 300, 1.6),
            [fx, fy, p] = flyIn(j + 300, x, y);
          return (
            <g key={j}>
              {j === hero && <Glow x={x} y={y} r={110} c="#fff6b0" o={0.8} />}
              <Mol t={t} x={fx + jx} y={fy + jy} r={30} feel={j === hero ? 'strain' : p < 1 ? 'joy' : 'happy'} seed={j + 9} a={(rnd(j) - 0.5) * 50 + 90} />
            </g>
          );
        })}
        {/* molecules on the move */}
        {sim.an.map((a, n) => {
          const [x, y] = SURF[a.slot];
          if (a.k === 'L') {
            const d = t - a.t;
            if (d < 0 || d > 3) return null;
            const e = eo(cl(d / 1.4)),
              tx = x + 260 + rnd(a.seed) * 260,
              ty = y + (rnd(a.seed * 3) - 0.5) * 260;
            return (
              <g key={n}>
                {d < 0.4 && <Spark x={x + 30} y={y - 20} r={34 * (1 - d / 0.4)} c="#fff6c8" />}
                {d < 1.4 && <Glow x={mix(x, tx, e) + d * 20} y={mix(y, ty, e) - Math.sin(e * Math.PI) * 40} r={80} c="#ffb860" o={0.7 * (1 - d / 1.4)} />}
                {d < 1.2 && <path d={`M${x} ${y}Q${mix(x, tx, e * 0.5)} ${mix(y, ty, e * 0.5) - 40 * e} ${mix(x, tx, e) + d * 20} ${mix(y, ty, e) - Math.sin(e * Math.PI) * 40}`} stroke="#ffb860" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7 * (1 - d / 1.2)} strokeDasharray="4 14" />}
                <Mol t={t} x={mix(x, tx, e) + d * 20} y={mix(y, ty, e) - Math.sin(e * Math.PI) * 40} r={30} feel="joy" seed={a.seed} a={d * 120} o={1 - pr(d, 2.3, 3)} coin={a.coin ? 1 - pr(d, 0.9, 1.3) : 0} />
              </g>
            );
          }
          const d = a.t - t;
          if (a.k === 'A') {
            if (d < 0 || d > 1.1) return d < 0 && d > -0.3 ? <Spark key={n} x={x - 26} y={y - 30} r={26} c="#ffffff" /> : null;
            const e = eio(1 - d / 1.1),
              sx = x + 330 + rnd(a.seed) * 200,
              sy = y + (rnd(a.seed * 5) - 0.5) * 300;
            return (
              <g key={n}>
                <Glow x={mix(sx, x, e)} y={mix(sy, y, e)} r={80} c="#8fd0ff" o={0.8} />
                <Mol t={t} x={mix(sx, x, e)} y={mix(sy, y, e)} r={30} feel="happy" seed={a.seed} a={(1 - e) * 200} o={cl((1 - d / 1.1) * 4)} />
              </g>
            );
          }
          // a bounce: it swims at a salt particle in the doorway and is knocked back
          if (d > 1.0 || d < -1.2) return null;
          const [bx, by] = bounceTo ? bounceTo(a) : [x + 80, y],
            sx = bx + 330,
            sy = by + (rnd(a.seed * 5) - 0.5) * 200,
            go = d > 0 ? eio(1 - d) : 1 - eo(cl(-d / 1.2)),
            X = mix(sx, bx + 70, go),
            Y = mix(sy, by, go);
          return (
            <g key={n}>
              <Mol t={t} x={X} y={Y} r={30} feel={d < 0 ? 'shock' : 'happy'} seed={a.seed} a={d < 0 ? -d * 300 : 0} o={1 - pr(-d, 0.9, 1.2)} />
              {d < 0 && d > -0.3 && <Spark x={bx + 40} y={by - 20} r={30} c="#fff6b0" />}
            </g>
          );
        })}
        {/* liquid water: molecules that wander, never still */}
        {[...Array(9)].map((_, i) => {
          const x = SX + 240 + rnd(i * 3.3) * 860 + sn(t, 5 + rnd(i) * 4, rnd(i * 2)) * 90,
            y = 80 + rnd(i * 7.1) * 900 + sn(t, 6 + rnd(i * 4) * 4, rnd(i * 5)) * 80;
          return <Mol key={i} t={t} x={x} y={y} r={30} feel={i % 4 ? 'happy' : 'calm'} seed={i + 50} a={t * 30 * (rnd(i) - 0.5) + i * 40} />;
        })}
        {ions &&
          ions(t).map((o, i) => (
            <g key={i}>
              <Glow x={o.x} y={o.y} r={95} c={o.kind === 'na' ? '#ff9fbd' : '#8ff0c0'} o={0.75} />
              <Mol t={t} kind={o.kind} x={o.x} y={o.y} r={44} feel={o.feel ?? 'sly'} cam={o.cam ?? 0} seed={i + 80} look={-1} />
            </g>
          ))}
        {children}
      </Layer>
      <Motes t={t} n={30} c="#ffffff" o={0.6} r={4} vy={-20} />
    </g>
  );
};
/** a counter of how many leave and how many lock in */
const Tally: React.FC<{t: number; a: number; x: number; y: number; n: number; out: boolean; down?: number}> = ({t, a, x, y, n, out, down = 0}) => {
  const p = popIn(t, a, 0.4);
  if (p <= 0) return null;
  const c = out ? '#f2741f' : '#2f8fd8';
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-150} y={-70} width={300} height={140} rx={30} fill="#ffffff" stroke={INK} strokeWidth={6} />
      <rect x={-150} y={-70} width={300} height={44} rx={22} fill={c} />
      <rect x={-150} y={-44} width={300} height={18} fill={c} />
      <text x={0} y={-36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#fff">
        {out ? 'BREAK FREE' : 'LOCK IN'}
      </text>
      <path d={out ? 'M-110 30H-50M-70 12L-50 30L-70 48' : 'M-50 30H-110M-90 12L-110 30L-90 48'} stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x={40} y={50} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={80} fill={INK}>
        {n}
      </text>
      {down > 0 && <path d="M124 4V50M106 34L124 54L142 34" stroke="#e0405a" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={down} />}
    </g>
  );
};

/* ---------- 4  Look very closely at a piece of ice ... That is equilibrium. ---------- */
const S4L = wd(4, 'breaking') - 0.15;
const SIM4 = runSim([...every(S4L, LE(4) + 1, 0.6, 'L'), ...every(S4L, LE(4) + 1, 0.6, 'A', 0.3)].sort((a, b) => a.t - b.t), [3, 12]);
const S4: React.FC<T> = ({t}) => {
  const cl0 = wd(4, 'closely'),
    ic = wd(4, 'ice'),
    mo = wd(4, 'Molecules'),
    pl = wd(4, 'place'),
    su = wd(4, 'surface'),
    al = wd(4, 'always'),
    so2 = wd(4, 'some', 2),
    lk = wd(4, 'locking'),
    ze = wd(4, 'zero'),
    tw = wd(4, 'two'),
    eq = wd(4, 'equal'),
    eqm = wd(4, 'equilibrium');
  const dive = ic - 0.1,
    open = pr(t, dive, dive + 0.6, ei);
  const bv = fly(t, [[L(4) - 0.4, 960, 560, 1.0], [cl0 + 0.3, 1010, 560, 1.25], [dive, 1020, 560, 1.4]]);
  const lens = pr(t, cl0 - 0.2, cl0 + 0.4, eo);
  const v = fly(t, [[dive, 420, 560, 1.5], [mo, 420, 560, 1.32], [pl, 700, 540, 1.24], [su, 1010, 560, 1.45], [al + 0.4, 1040, 520, 1.62], [lk, 1080, 560, 1.6], [ze, 1060, 520, 1.2], [eq, 1080, 520, 1.1], [LE(4) + 0.5, 1060, 540, 1.04]]);
  // after "equal" the two counters hold the equal values they had at that moment
  const both = count(SIM4, 'A', 0, Math.min(t, eq)),
    outs = count(SIM4, 'L', 0, Math.min(t, eq));
  const level = pr(t, eq - 0.1, eq + 0.4, back);
  return (
    <g>
      <Paint />
      {open < 1 && (
        <g>
          <Place id="bucket" v={bv} d={0.8} />
          {lens > 0 && (
            <Lens x={mix(1500, 990, lens)} y={mix(900, 520, lens)} r={230 * (1 + open * 6)} id="lens4">
              <g transform={`translate(${mix(1500, 990, lens) - 960} ${mix(900, 520, lens) - 540})`}>
                <IceWorld t={t} v={{cx: 700, cy: 540, z: 0.9}} sim={SIM4} />
              </g>
            </Lens>
          )}
        </g>
      )}
      <Iris id="i4" x={990} y={520} p={open} c="#ffffff">
        <IceWorld t={t} v={v} sim={SIM4} form={[mo - 0.1, pl + 0.2]} hero={t > su && t < al ? 4 : -1} />
      </Iris>
      {t > dive + 0.3 && (
        <g>
          <Pop t={t} a={pl - 0.1} b={su - 0.1} x={560} y={960} s={76} c="#ffffff" edge="#1f4a7a">
            locked in place
          </Pop>
          <Point t={t} a={su} b={al + 0.6} x={proj(v, SX + 40, 620)[0]} y={proj(v, SX + 40, 620)[1]} dx={200} dy={70} s={42}>
            surface
          </Point>
          <g transform={`translate(${mix(0, 160, level)} ${-level * 20})`}>
            <Tally t={t} a={al} x={1320 - 80} y={150} n={outs} out />
          </g>
          <g transform={`translate(${mix(0, -160, level)} ${-level * 20})`}>
            <Tally t={t} a={so2} x={600 + 80} y={150} n={both} out={false} />
          </g>
          {level > 0 && <Txt x={960} y={160} s={110 * level} c={INK}>=</Txt>}
          {t > ze - 0.2 && (
            <g transform={`translate(1760 ${700}) scale(${popIn(t, ze - 0.2) * (1 - pr(t, eqm - 0.3, eqm))})`}>
              <Thermo t={t} x={0} y={260} L={460} T={0} marks={[0, -10, -20]} w={42} feel="calm" />
            </g>
          )}
          <Pop t={t} a={eqm - 0.05} x={960} y={950} s={118} c={GOLD}>
            EQUILIBRIUM
          </Pop>
        </g>
      )}
    </g>
  );
};

/* ---------- 5  Now the salt arrives ... just as many are still breaking free. ---------- */
const S5R = wd(5, 'particles');
const SIM5 = runSim(
  [
    ...every(L(5) - 0.3, S5R, 0.6, 'L'),
    ...every(L(5) - 0.3, S5R, 0.6, 'A', 0.3),
    ...every(S5R, LE(5) + 1, 0.6, 'L', 0.05),
    ...every(S5R, LE(5) + 1, 0.6, 'A', 0.35).map((e, i) => ({...e, k: (i % 3 === 1 ? 'A' : 'B') as Ev['k']})),
  ].sort((a, b) => a.t - b.t),
  [3, 12],
);
const S5: React.FC<T> = ({t}) => {
  const sa = wd(5, 'salt'),
    ar = wd(5, 'arrives'),
    di = wd(5, 'dissolves'),
    th = wd(5, 'thin'),
    gw = wd(5, 'get'),
    fe = wd(5, 'Fewer'),
    lk = wd(5, 'lock'),
    bu = wd(5, 'But'),
    br = wd(5, 'breaking');
  const fall = pr(t, sa - 0.4, ar, ei),
    cx = SX + 330,
    cy = mix(-260, 470, fall),
    apart = pr(t, di, di + 0.9, eo);
  const v = knock(fly(t, [[L(5) - 0.4, 1060, 540, 1.04], [ar, 1150, 520, 1.12], [di + 0.6, 1180, 540, 1.1], [gw, 1110, 520, 1.5], [fe, 1100, 540, 1.6], [lk + 0.5, 1090, 520, 1.52], [bu, 1050, 520, 1.12], [LE(5) + 0.5, 1040, 540, 1.08]]), t, ar, 22);
  const ions = (tt: number) =>
    apart <= 0
      ? []
      : [...Array(9)].map((_, i) => {
          const na = i % 2 === 0,
            g0 = rnd(i * 3 + 7) * Math.PI * 2,
            sx = cx + ((i % 3) - 1) * 76,
            sy = cy + (Math.floor(i / 3) - 1) * 76,
            wx = cx + Math.cos(g0) * (180 + rnd(i) * 180) + sn(tt, 3 + rnd(i), rnd(i * 2)) * 40,
            wy = 540 + Math.sin(g0) * 320 + sn(tt, 4 + rnd(i), rnd(i * 4)) * 40,
            park = pr(tt, gw - 0.4 + i * 0.06, gw + 0.4 + i * 0.06, eio),
            [px, py] = PARK[i];
          const x = mix(mix(sx, wx, apart), px + sn(tt, 1.3, i * 0.2) * 6, park),
            y = mix(mix(sy, wy, apart), py + sn(tt, 1.7, i * 0.3) * 6, park);
          const flash = tt > th - 0.2 && tt < gw - 0.3 && Math.floor((tt - th) * 4 + i * 1.7) % 5 === 0 ? 2 : 1;
          return {x, y, kind: (na ? 'na' : 'cl') as Kind, cam: park < 0.5 ? flash : 0, feel: (park > 0.5 ? 'sly' : 'joy') as Feel};
        });
  const outs = count(SIM5, 'L', S5R, t),
    ins = count(SIM5, 'A', S5R, t);
  return (
    <g>
      <Paint />
      <IceWorld t={t} v={v} sim={SIM5} ions={ions} bounceTo={(a) => PARK[a.seed % 4]}>
        {apart < 1 && (
          <g opacity={1 - apart}>
            <Streaks t={t} n={0} />
            {fall < 1 && [0, 1, 2, 3].map((i) => <rect key={i} x={cx - 80 + i * 50} y={cy - 300} width={8} height={200} rx={4} fill="#ffffff" opacity={0.6} />)}
            <Crystal t={t} x={cx} y={cy} r={40} n={3} />
          </g>
        )}
        {t > ar && t < ar + 1.2 && (
          <g opacity={1 - pr(t, ar, ar + 1.2)}>
            {[0, 1, 2].map((i) => <ellipse key={i} cx={cx} cy={cy + 40} rx={(t - ar) * (500 - i * 120) + 40} ry={((t - ar) * (500 - i * 120) + 40) * 0.5} fill="none" stroke="#ffffff" strokeWidth={10 - i * 2} />)}
            <Sparks t={t} n={14} x={cx - 260} y={cy - 200} w={520} h={400} r={26} />
          </g>
        )}
        {/* the thin film of water on the ice */}
        <rect x={SX + 40} y={-200} width={300} height={1500} fill="#9ff0e8" opacity={0.18 * pr(t, th - 0.2, th + 0.3) * (1 - pr(t, gw + 1, gw + 2))} />
      </IceWorld>
      <Point t={t} a={th} b={gw - 0.2} x={proj(v, SX + 180, 980)[0]} y={proj(v, SX + 180, 980)[1]} dx={180} dy={-80} s={40}>
        film of water
      </Point>
      <Tally t={t} a={fe - 0.3} x={680} y={150} n={ins} out={false} down={pr(t, fe, fe + 0.4)} />
      <Tally t={t} a={fe - 0.3} x={1240} y={150} n={outs} out />
      {t > bu && <Glow x={1240} y={150} r={240} c="#ffd0a0" o={0.6 * Math.abs(sn(t, 1))} />}
    </g>
  );
};

/* ---------- 6  So the ice goes on melting ... It only means lower. ---------- */
const S6: React.FC<T> = ({t}) => {
  const me = wd(6, 'melting'),
    te = wd(6, 'temperature'),
    fz = wd(6, 'frozen'),
    sa = wd(6, 'salt'),
    lw = wd(6, 'lowered'),
    yo = wd(6, 'Your'),
    dp = wd(6, 'depression'),
    sd = wd(6, 'sad'),
    on = wd(6, 'only'),
    lo = wd(6, 'lower');
  const c1 = sa - 0.35,
    c2 = yo - 0.15;
  let body;
  if (t < c1) {
    // the bucket: the ice keeps melting although the thermometer is below zero
    const v = fly(t, [[L(6) - 0.4, 820, 600, 1.12], [me, 900, 620, 1.2], [te, 1060, 520, 1.28], [fz, 1100, 500, 1.36], [c1, 1110, 500, 1.4]]);
    const melt = pr(t, L(6), c1, lin);
    body = (
      <g>
        <Place id="bucket" v={v} d={0.75} />
        <Layer v={v} d={0.75}>
          {[[640, 560, 0], [860, 760, 1], [1360, 720, 2]].map(([x, y, i]) => (
            <g key={i}>
              <ellipse cx={x} cy={y + 6} rx={120 + melt * 80} ry={30 + melt * 16} fill="#7fd0f0" opacity={0.25 + melt * 0.35} />
              <Shine t={t} x={x} y={y} />
              <Cube t={t} x={x} y={y} s={170} melt={0.2 + melt * 0.6} feel={i === 1 ? 'joy' : 'happy'} seed={i} look={1} />
            </g>
          ))}
          {[...Array(30)].map((_, i) => <rect key={i} x={500 + rnd(i * 3) * 1000} y={380 + rnd(i * 7) * 500} width={12} height={12} fill="#fff" stroke="#8fb6d6" strokeWidth={1.4} transform={`rotate(${rnd(i) * 90} ${500 + rnd(i * 3) * 1000} ${380 + rnd(i * 7) * 500})`} />)}
          <Thermo t={t} x={1130} y={800} L={560} T={mix(0, -4, pr(t, me, te, eio))} marks={[0, -10, -20]} w={50} feel={t > fz ? 'shock' : 'calm'} a={6} />
        </Layer>
        <Point t={t} a={te} b={c1 + 0.2} x={proj(v, 1237, 800 + tY(-4, 560))[0]} y={proj(v, 1237, 800 + tY(-4, 560))[1]} dx={350} dy={-80} s={42}>
          below 0, still melting
        </Point>
      </g>
    );
  } else if (t < c2) {
    // back in the cave of temperature: the freezing-point floor drops
    const fl = kf(t, [[c1, 0], [lw - 0.1, 0], [lw + 0.6, -5]], (x) => back(x));
    const fy = TB + tY(fl, TL);
    const v = knock(fly(t, [[c1, 1080, TB + tY(0, TL) - 40, 0.95], [lw, 1080, TB + tY(0, TL) - 20, 0.98], [lw + 0.8, 1060, TB + tY(-5, TL) - 40, 1.02], [c2, 1040, TB + tY(-5, TL) - 60, 1.06]]), t, lw + 0.6, 14);
    body = (
      <Cave t={t} v={v} T={Math.min(fl, kf(t, [[c1, 0], [lw + 0.4, 0], [lw + 0.9, -5]]))} floor={fl}>
        <Cube t={t} x={TX - 230} y={fy} s={150} melt={0.1} feel={t > lw ? 'joy' : 'happy'} a={t > lw && t < lw + 0.8 ? sn(t, 0.3) * 10 : 0} />
        {t > lw && t < lw + 0.6 && <Streaks t={t} n={12} y0={fy - 300} y1={fy} o={0.6} />}
        <Grain t={t} x={TX - 90} y={fy - 4} s={90} feel="proud" salute={pr(t, lw + 0.6, lw + 1)} />
        {t > lw && (
          <g opacity={pr(t, lw, lw + 0.4)}>
            <path d={`M${TX - 360} ${TB + tY(0, TL)}H${TX + 1300}`} stroke="#ff6a7a" strokeWidth={8} strokeDasharray="20 18" />
            <text x={TX + 640} y={TB + tY(0, TL) - 16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill="#c8203a" stroke="#fff" strokeWidth={9} paintOrder="stroke">
              was here
            </text>
            <path d={`M${TX + 480} ${TB + tY(0, TL) + 20}V${fy - 30}M${TX + 460} ${fy - 54}L${TX + 480} ${fy - 30}L${TX + 500} ${fy - 54}`} stroke="#c8203a" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </Cave>
    );
  } else {
    // the textbook on the kitchen marble
    const v = fly(t, [[c2, 960, 760, 1.18], [dp, 960, 700, 1.25], [sd, 960, 640, 1.2], [lo, 960, 680, 1.24], [LE(6) + 0.5, 960, 690, 1.27]]);
    const open = pr(t, c2, c2 + 0.5, eo),
      sun = pr(t, on - 0.1, on + 0.4, eo),
      sag = pr(t, dp, dp + 0.6) * (1 - sun);
    body = (
      <g>
        <Place id="kitchen" v={v} d={0.4} />
        <Layer v={v}>
          <Book x={960} y={870} s={210} open={open}>
            <g transform={`translate(0 ${-74 + sag * 10}) rotate(${sag * 3})`} opacity={popIn(t, dp - 0.1)}>
              <text textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={mixc('#2a4a7a', '#7a8aa0', sag)}>
                DEPRESSION
              </text>
            </g>
            <text y={-20} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={28} fill="#2a4a7a" opacity={popIn(t, wd(6, 'freezing', 2) - 0.1)}>
              of freezing point
            </text>
          </Book>
          <Weather t={t} x={960} y={mix(470, 400, sun)} s={190} sun={sun} />
          <Cube t={t} x={1500} y={1010} s={160} feel={sun > 0.5 ? 'joy' : 'sad'} glasses={pr(t, lo - 0.2, lo)} melt={0.15} />
        </Layer>
        {sun > 0 && (
          <g transform={`translate(${proj(v, 960, 980)[0]} ${proj(v, 960, 980)[1]})`}>
            <Pop t={t} a={lo - 0.1} x={0} y={0} s={96} c={GOLD}>
              = LOWER
            </Pop>
          </g>
        )}
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {body}
      <Whip t={t} c={c1} />
      <Whip t={t} c={c2} />
    </g>
  );
};
/** a wet shine moving on melting ice */
const Shine: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g opacity={0.8}>
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={x - 80 + i * 80 + sn(t, 2, i * 0.3) * 20} cy={y + 10} rx={30} ry={5} fill="#ffffff" opacity={Math.abs(sn(t, 1.6, i * 0.3))} />
    ))}
  </g>
);

/* ---------- a tub with its front cut away, so that we can see inside ---------- */
const TubCut: React.FC<{t: number; x: number; y: number; w: number; heat: (src: 'ice' | 'water' | 'kulfi') => number; hard: number; chill: number; T: number}> = ({t, x, y, w, heat, hard, chill, T}) => {
  const h = w * 0.62,
    tw = w * 0.5,
    bw = w * 0.42;
  const blocks: [number, number, number][] = [];
  for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) if (Math.abs(k - 3) > 0 || r > 2) blocks.push([(k - 3) * w * 0.12 + (r % 2) * w * 0.05, -w * 0.12 - r * w * 0.11, r * 7 + k]);
  const water = -w * 0.08;
  // coins of heat: from the ice, the water and the kulfi to the melting surfaces where the salt is
  const flows: {src: 'ice' | 'water' | 'kulfi'; from: [number, number]; to: [number, number]}[] = [];
  blocks.forEach(([bx, by, i]) => i % 3 === 0 && flows.push({src: 'ice', from: [bx, by], to: [bx + w * 0.05, by - w * 0.06]}));
  [-0.3, -0.12, 0.14, 0.32].forEach((q, i) => flows.push({src: 'water', from: [q * w, water + w * 0.03], to: [q * w + w * 0.04, -w * 0.22 - i * w * 0.04]}));
  [-1, 1, 0].forEach((d, i) => flows.push({src: 'kulfi', from: [d * w * 0.02, -h * 0.55 + i * w * 0.05], to: [d * w * 0.16 + (d === 0 ? w * 0.15 : 0), -h * 0.62 - i * w * 0.05]}));
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={6} rx={w * 0.56} ry={w * 0.06} fill="#3a4a70" opacity=".25" />
      {/* inside back wall */}
      <path d={`M${-tw} ${-h}L${-bw} 0H${bw}L${tw} ${-h}Z`} fill="#8a5a30" stroke={WARM} strokeWidth={w * 0.008} />
      {[...Array(7)].map((_, i) => <path key={i} d={`M${((i + 1) / 8 - 0.5) * 2 * tw} ${-h}L${((i + 1) / 8 - 0.5) * 2 * bw} 0`} stroke="#5a3418" strokeWidth={w * 0.004} opacity={0.5} />)}
      {/* melt water at the bottom */}
      <path d={`M${-bw - w * 0.01} ${water}H${bw + w * 0.01}L${bw} 0H${-bw}Z`} fill={mixc('#7fd8f0', '#4fa0e8', chill)} opacity={0.85} />
      <Shimmer2 t={t} x0={-bw} x1={bw} y={water + w * 0.015} />
      {blocks.map(([bx, by, i]) => (
        <g key={i} transform={`translate(${bx} ${by}) rotate(${(rnd(i * 3) - 0.5) * 30})`}>
          <rect x={-w * 0.055} y={-w * 0.055} width={w * 0.11} height={w * 0.11} rx={w * 0.016} fill="url(#pIce)" stroke="#4a88b8" strokeWidth={w * 0.004} />
          <path d={`M${-w * 0.03} ${-w * 0.03}L${-w * 0.025} ${w * 0.02}`} stroke="#fff" strokeWidth={w * 0.01} strokeLinecap="round" opacity=".8" />
          {[0, 1, 2].map((k) => <rect key={k} x={(rnd(i + k) - 0.5) * w * 0.08} y={-w * 0.06 - rnd(i * 2 + k) * w * 0.01} width={w * 0.012} height={w * 0.012} fill="#fff" stroke="#8fb6d6" strokeWidth={w * 0.002} />)}
        </g>
      ))}
      {/* the mould in the middle, its steel cut open to show the kulfi */}
      <g transform={`translate(0 ${-h - w * 0.02})`}>
        <Mould t={t} x={0} y={0} w={w * 0.2} lid={0} fill={0.95} hard={hard} frost={chill} feel={undefined} />
        <g transform={`translate(0 ${w * 0.17})`} opacity={0.95}>
          <path d={`M${-w * 0.075} ${-w * 0.1}L${-w * 0.02} ${w * 0.12}H${w * 0.02}L${w * 0.075} ${-w * 0.1}Z`} fill={mixc('#fff3d6', '#d9f2a8', hard)} stroke={INK} strokeWidth={w * 0.004} />
          <g transform={`translate(0 ${-w * 0.02})`}>
            <Mug t={t} r={w * 0.035} feel={heat('kulfi') > 0 && heat('kulfi') < 1 ? 'shock' : hard > 0.5 ? 'proud' : 'calm'} seed={4} />
          </g>
        </g>
      </g>
      {/* the coins of heat */}
      {flows.map((f, i) => {
        const p = cl(heat(f.src) * 1.4 - (i % 5) * 0.08);
        if (p <= 0 || p >= 1) return null;
        const X = mix(f.from[0], f.to[0], eo(p)),
          Y = mix(f.from[1], f.to[1], eo(p)) - Math.sin(p * Math.PI) * w * 0.04;
        return <HeatCoin key={i} t={t} x={X} y={Y} r={w * 0.03} o={p < 0.85 ? 1 : (1 - p) / 0.15} />;
      })}
      {/* the front rim and the cut edge */}
      <path d={`M${-tw} ${-h}L${-bw} 0`} stroke="url(#pWood)" strokeWidth={w * 0.03} />
      <path d={`M${tw} ${-h}L${bw} 0`} stroke="url(#pWood)" strokeWidth={w * 0.03} />
      <path d={`M${-bw} 0H${bw}`} stroke="url(#pWood)" strokeWidth={w * 0.03} />
      <ellipse cy={-h} rx={tw} ry={w * 0.05} fill="none" stroke="url(#pCopper)" strokeWidth={w * 0.016} />
      <g transform={`translate(${tw * 1.12} ${-h * 0.05})`}>
        <Thermo t={t} x={0} y={0} L={w * 0.5} T={T} marks={[0, -10, -20]} w={w * 0.026} a={6} />
      </g>
    </g>
  );
};
const Shimmer2: React.FC<{t: number; x0: number; x1: number; y: number}> = ({t, x0, x1, y}) => (
  <g>
    {[...Array(8)].map((_, i) => (
      <rect key={i} x={mix(x0, x1, rnd(i * 3)) + sn(t, 3, rnd(i)) * 20} y={y + rnd(i * 5) * 20} width={40 + rnd(i) * 50} height={4} rx={2} fill="#ffffff" opacity={0.6 * Math.abs(sn(t, 2, rnd(i * 2)))} />
    ))}
  </g>
);

/* ---------- 7  And melting is hungry work ... And everything gets colder. ---------- */
const S7A = wd(7, 'free') - 0.1;
const SIM7 = runSim([...every(S7A, wd(7, 'There'), 0.45, 'L').map((e) => ({...e, coin: true}))], [3, 12]);
const S7: React.FC<T> = ({t}) => {
  const hu = wd(7, 'hungry'),
    br = wd(7, 'break'),
    fr = wd(7, 'free'),
    ht = wd(7, 'heat'),
    th = wd(7, 'There'),
    fl = wd(7, 'flame'),
    so = wd(7, 'So'),
    ic = wd(7, 'ice'),
    wa = wd(7, 'water'),
    ku = wd(7, 'kulfi'),
    ev = wd(7, 'everything'),
    co = wd(7, 'colder');
  const c1 = th - 0.15,
    c2 = so - 0.15;
  let body;
  if (t < c1) {
    const v = fly(t, [[L(7) - 0.4, 1010, 500, 1.7], [hu, 1000, 500, 1.85], [fr, 1050, 500, 1.6], [wd(7, 'every'), 1080, 520, 1.3], [c1, 1070, 520, 1.22]]);
    const [hx, hy] = SURF[4];
    const tug = t < fr ? sn(t, 0.25) * 10 * pr(t, hu - 0.3, hu) : 0;
    const grab = pr(t, br - 0.6, br, eio);
    body = (
      <g>
        <IceWorld t={t} v={v} sim={SIM7} hero={t < fr - 0.1 ? 4 : -1}>
          {t < fr + 0.05 && (
            <g>
              {/* the hero molecule strains at its bonds; a coin of heat swims to it from inside the ice */}
              <path d={`M${hx - 60} ${hy}L${hx - 20 + tug} ${hy}`} stroke="#ffffff" strokeWidth={7} strokeDasharray="6 6" />
              <Mol t={t} x={hx + tug} y={hy} r={34} feel={grab > 0.9 ? 'joy' : 'strain'} seed={4} a={90} coin={grab >= 1 ? 1 : 0} />
              {t > hu && t < br && [0, 1].map((i) => <path key={i} d={`M${hx + 48 + i * 14} ${hy - 20}q8 10 0 20q-8 10 0 20`} stroke={INK} strokeWidth={4} fill="none" opacity={Math.abs(sn(t, 0.4, i * 0.3))} />)}
              {grab > 0 && grab < 1 && <HeatCoin t={t} x={mix(hx - 300, hx + 30, grab)} y={mix(hy + 200, hy + 18, grab)} r={24} />}
            </g>
          )}
          {/* every leaving molecule takes its coin from the ice behind it */}
          {SIM7.an.map((a, n) => {
            const d = a.t - t;
            if (d < 0 || d > 0.6) return null;
            const [x, y] = SURF[a.slot],
              e = eio(1 - d / 0.6);
            return <HeatCoin key={n} t={t} x={mix(x - 260, x + 20, e)} y={mix(y + 120, y + 16, e)} r={20} />;
          })}
        </IceWorld>
        <Point t={t} a={ht - 0.05} b={c1} x={960} y={720} dx={-120} dy={140} s={46}>
          heat
        </Point>
      </g>
    );
  } else if (t < c2) {
    const v = fly(t, [[c1, 1180, 820, 1.4], [c2, 1220, 820, 1.48]]);
    const lit = pr(t, th + 0.1, th + 0.4, back),
      fz = pr(t, fl - 0.1, fl + 0.5);
    body = (
      <g>
        <Place id="yard" v={v} d={0.6} />
        <Layer v={v}>
          <Tub t={t} x={1000} y={1000} w={500} lids={3} salt={1} />
          <Match t={t} x={1400} y={1000} s={300} lit={lit} fizzle={fz} a={sn(t, 0.7) * 3} />
        </Layer>
        <Cross t={t} a={fl + 0.1} x={proj(v, 1400, 600)[0]} y={proj(v, 1400, 600)[1]} s={70} />
      </g>
    );
  } else {
    const v = fly(t, [[c2, 960, 640, 1.0], [ic, 900, 700, 1.12], [wa, 960, 760, 1.15], [ku, 960, 560, 1.25], [ev, 960, 600, 1.08], [LE(7) + 0.5, 960, 620, 1.02]]);
    const heat = (src: 'ice' | 'water' | 'kulfi') => {
      const a = src === 'ice' ? ic - 0.3 : src === 'water' ? wa - 0.3 : ku - 0.3;
      return pr(t, a, a + 1.4, lin) + (t > a + 1.4 ? ((t - a - 1.4) % 1.6) / 1.6 : 0) * (t < ev + 0.8 ? 1 : 0);
    };
    const chill = pr(t, ev - 0.2, co + 0.5);
    body = (
      <g>
        <Place id="yard" v={v} d={0.4} />
        <rect width={1920} height={1080} fill="#ffffff" opacity={0.35} />
        <Layer v={v}>
          <TubCut t={t} x={900} y={1040} w={960} heat={heat} hard={pr(t, ev, co + 0.4)} chill={chill} T={mix(-3, -8, chill)} />
        </Layer>
        <Point t={t} a={ic} b={wa - 0.1} x={proj(v, 660, 820)[0]} y={proj(v, 660, 820)[1]} dx={-160} dy={-120} s={44}>
          ice
        </Point>
        <Point t={t} a={wa} b={ku - 0.1} x={proj(v, 760, 990)[0]} y={proj(v, 990, 990)[1]} dx={-170} dy={-40} s={44}>
          water
        </Point>
        <Point t={t} a={ku} b={ev} x={proj(v, 980, 520)[0]} y={proj(v, 980, 520)[1]} dx={240} dy={-160} s={44}>
          kulfi
        </Point>
        <Frost t={t} k={chill} />
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {body}
      <Whip t={t} c={c1} />
      <Whip t={t} c={c2} />
    </g>
  );
};

/* ---------- 8  Minus five. Minus ten ... Only ice, and salt. ---------- */
const S8: React.FC<T> = ({t}) => {
  const fi = wd(8, 'five'),
    te = wd(8, 'ten'),
    en = wd(8, 'enough'),
    re = wd(8, 'reach'),
    tw = wd(8, 'twentyone'),
    pl = wd(8, 'plug'),
    mo = wd(8, 'motor'),
    on = wd(8, 'Only'),
    sa = wd(8, 'salt', 2);
  const TBX = 1060,
    TBY = 1010,
    TW = 560;
  const T = kf(t, [[L(8) - 0.3, -3], [fi, -5], [te, -10], [en, -11], [tw, -21]], eio);
  const c1 = wd(8, 'No') - 0.1;
  const thx = TBX + 40,
    thy = TBY - 260;
  const v =
    t < c1
      ? knock(knock(fly(t, [[L(8) - 0.4, thx, thy - 330, 1.6], [fi, thx, thy - 300, 1.62], [te, thx, thy - 250, 1.6], [en, thx - 40, thy - 220, 1.45], [tw, thx, thy - 110, 1.5], [c1, thx, thy - 120, 1.52]]), t, fi, 10), t, te, 12)
      : fly(t, [[c1, 980, 700, 1.0], [pl, 760, 820, 1.3], [pl + 0.3, 760, 820, 1.3], [mo, 1200, 800, 1.25], [on, 1040, 640, 1.08], [LE(8) + 0.5, 1050, 640, 1.12]]);
  const frost = pr(t, L(8), tw, lin);
  const hop = pr(t, on, on + 0.5, eo),
    five = pr(t, sa - 0.15, sa, ei);
  return (
    <g>
      <Paint />
      <Place id="yard" v={v} d={0.5} />
      <Layer v={v}>
        <Person t={t} id="rahmat_stand" x={t < c1 ? 330 : 520} y={1010} gh={600} wink={t > on ? 1 : 0} look={1} />
        <Tub t={t} x={TBX} y={TBY} w={TW} lids={3} salt={1} frost={frost * 0.6} />
        {/* icicles grow under the rim */}
        {[...Array(9)].map((_, i) => {
          const x = TBX - TW * 0.46 + (i / 8) * TW * 0.92,
            L0 = (20 + rnd(i) * 40) * pr(t, te + rnd(i) * 1.5, tw + 0.3);
          return <path key={i} d={`M${x - 9} ${TBY - TW * 0.62}L${x} ${TBY - TW * 0.62 + L0}L${x + 9} ${TBY - TW * 0.62}Z`} fill="#eaf8ff" stroke="#6ab0d8" strokeWidth={2} />;
        })}
        <Thermo t={t} x={thx} y={thy} L={520} T={T} marks={[0, -10, -20]} w={40} feel={t > tw ? 'shock' : 'calm'} cold={cl(-T / 15)} />
        {t > tw && <Glow x={thx} y={thy - 38} r={110} c="#9fd4ff" o={0.8} />}
        <Plug t={t} x={720} y={1040} s={170} blush={pr(t, pl - 0.1, pl + 0.3)} a={-4} />
        <Motor t={t} x={1450} y={1030} s={180} />
        <Person t={t} id="anaya_wow" x={1700} y={1010} gh={590} mood={t > on ? 'joy' : 'shock'} look={-1} />
        {/* ice and salt hop up on the rim and slap hands */}
        {hop > 0 && (
          <g>
            <Cube t={t} x={mix(TBX - 400, TBX - 175, hop) + five * 30} y={TBY - TW * 0.66 - Math.sin(hop * Math.PI) * 120} s={130} feel="joy" look={1} a={five * 10} />
            <Grain t={t} x={mix(TBX + 400, TBX + 190, hop) - five * 30} y={TBY - TW * 0.66 - 30 - Math.sin(hop * Math.PI) * 120} s={110} feel="joy" a={-five * 10} salute={five} />
            {t > sa && t < sa + 0.6 && <Sparks t={t} n={10} x={TBX - 120} y={TBY - TW * 0.66 - 200} w={240} h={200} r={30} c="#fff6b0" />}
          </g>
        )}
      </Layer>
      <Pop t={t} a={fi - 0.05} b={te - 0.05} x={380} y={300} s={180} c="#bfe6ff" edge="#1f4a7a" r={-4}>
        −5
      </Pop>
      <Pop t={t} a={te - 0.05} b={en + 0.3} x={370} y={300} s={210} c="#bfe6ff" edge="#1f4a7a" r={3}>
        −10
      </Pop>
      <Pop t={t} a={tw - 0.05} b={c1 + 0.1} x={440} y={330} s={230} c="#ffffff" edge="#1f5ab0" r={-3}>
        −21
      </Pop>
      <Cross t={t} a={mo} x={proj(v, 1450, 860)[0]} y={proj(v, 1450, 860)[1]} s={60} />
      <Cross t={t} a={pl + 0.1} x={proj(v, 720, 900)[0]} y={proj(v, 720, 900)[1]} s={50} />
      <Pop t={t} a={on + 0.1} x={1480} y={200} s={100} c={GOLD}>
        ice + salt
      </Pop>
      <Frost t={t} k={pr(t, re, tw + 0.5) * (1 - pr(t, c1, c1 + 0.5)) * 0.8} />
      <Whip t={t} c={c1} o={0.5} />
    </g>
  );
};

/* ---------- 9  And here is the strange part ... called colligative. ---------- */
const CROWD: {kind: Kind; at: string; n?: number}[] = [
  {kind: 'na', at: 'how'},
  {kind: 'sugar', at: 'many'},
  {kind: 'cl', at: 'particles'},
  {kind: 'glycol', at: 'dissolve'},
  {kind: 'sugar', at: 'kind'},
  {kind: 'na', at: 'are'},
  {kind: 'cl', at: 'property'},
  {kind: 'glycol', at: 'called'},
];
const S9: React.FC<T> = ({t}) => {
  const st = wd(9, 'strange'),
    nt = wd(9, 'not'),
    sa = wd(9, 'salt'),
    al = wd(9, 'all'),
    wh = wd(9, 'What'),
    co = wd(9, 'colligative'),
    pp = wd(9, 'property');
  const GX = 1000,
    GY = 1000;
  const times = CROWD.map((c) => wd(9, c.at));
  const n = times.filter((x) => x <= t).length;
  const turn = times.reduce((a, x) => a + pr(t, x - 0.1, x + 0.25, back), 0);
  const v = fly(t, [[L(9) - 0.4, 760, 760, 1.45], [st, 700, 760, 1.55], [al + 0.2, 760, 740, 1.4], [wh, 1000, 700, 1.25], [wd(9, 'many'), 1000, 640, 1.45], [wd(9, 'dissolve'), 1060, 680, 1.2], [pp, 1080, 640, 1.08], [co + 0.3, 1060, 600, 1.2], [LE(9) + 0.5, 1050, 600, 1.22]]);
  const crown = pr(t, al - 0.05, al + 0.6, lin),
    spot = 1 - pr(t, al, al + 0.5);
  const gx = mix(560, 420, pr(t, al, al + 1));
  return (
    <g>
      <Paint />
      <Place id="icecave" v={v} d={0.4} />
      <Shafts t={t} x={200} o={0.9} />
      <Layer v={v}>
        <rect x={GX - 340} y={GY - 6} width={680} height={20} rx={8} fill="#e0405a" opacity={0.85} />
        {/* the salt grain that thinks it is the star */}
        {t < wh + 1 && (
          <g opacity={1 - pr(t, wh + 0.4, wh + 1)}>
            {spot > 0 && <polygon points={`${gx - 30},-200 ${gx + 30},-200 ${gx + 190},${GY} ${gx - 190},${GY}`} fill="#fff6c8" opacity={0.45 * spot * pr(t, st - 0.4, st)} />}
            <Grain t={t} x={gx} y={GY - 50 - Math.abs(sn(t, 0.6)) * 14 * (t < al ? 1 : 0)} s={150} feel={t > al ? 'shock' : 'proud'} a={t > al ? -8 : sn(t, 1.2) * 5} />
            <g transform={`translate(${gx - 10 + crown * 160} ${GY - 150 - Math.sin(crown * Math.PI) * 160 + crown * 140}) rotate(${crown * 260})`}>
              <path d="M-40 10L-46 -30L-22 -8L0 -40L22 -8L46 -30L40 10Z" fill="#ffd84a" stroke={WARM} strokeWidth={5} />
              <circle cy={-40} r={7} fill="#e0405a" />
            </g>
          </g>
        )}
        {/* particles of every kind go through, and each one is one click */}
        {CROWD.map((c, i) => {
          const x = GX + (t - times[i]) * 430;
          if (x < 140 || x > 2100) return null;
          const hop = Math.abs(sn(t, 0.5, i * 0.2)) * 26;
          return <Mol key={i} t={t} kind={c.kind} x={x} y={GY - (c.kind === 'sugar' ? 110 : c.kind === 'cl' ? 80 : 60) - hop} r={56} feel={Math.abs(x - GX) < 120 ? 'shock' : 'joy'} seed={i} a={sn(t, 0.5, i * 0.2) * 8} />;
        })}
        {[-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${GX + d * 110} ${GY - 150}Q${GX + d * 230} ${GY - 90} ${GX + d * 350} ${GY - 150}`} stroke="#c8203a" strokeWidth={16} fill="none" strokeLinecap="round" />
            {[110, 350].map((q) => (
              <g key={q}>
                <rect x={GX + d * q - 12} y={GY - 170} width={24} height={170} rx={8} fill="url(#pCopper)" stroke={WARM} strokeWidth={4} />
                <circle cx={GX + d * q} cy={GY - 176} r={20} fill="url(#pCopper)" stroke={WARM} strokeWidth={4} />
              </g>
            ))}
          </g>
        ))}
        <Turnstile t={t} x={GX} y={GY} s={230} n={n} turn={turn} badge={popIn(t, co - 0.1)} />
        {times.map((x, i) => t > x && t < x + 0.6 && <Sparks key={i} t={t} n={6} x={GX - 120} y={GY - 560} w={240} h={140} r={26} c="#7df0b0" seed={i} />)}
        <Person t={t} id="rahmat_stand" x={1430} y={GY + 6} gh={610} wink={t > co ? 1 : 0} look={-1} />
      </Layer>
      <Pop t={t} a={pp} b={co - 0.1} x={960} y={150} s={84} c="#ffffff" edge="#1f4a7a">
        how many, not which
      </Pop>
      <Pop t={t} a={co} x={960} y={290} s={120} c={GOLD}>
        COLLIGATIVE
      </Pop>
    </g>
  );
};

/* ---------- 10  Sugar would work too ... saves the sugar for the kulfi. ---------- */
const S10: React.FC<T> = ({t}) => {
  const su = wd(10, 'Sugar'),
    di = wd(10, 'dissolves'),
    wh = wd(10, 'whole'),
    ev = wd(10, 'Every'),
    sp = wd(10, 'splits'),
    so = wd(10, 'sodium'),
    ch = wd(10, 'chloride'),
    tw = wd(10, 'Twice'),
    alm = wd(10, 'Almost'),
    ef = wd(10, 'effect'),
    S = wd(10, 'So'),
    th = wd(10, 'throws'),
    sv = wd(10, 'saves'),
    ku = wd(10, 'kulfi');
  const c1 = S - 0.12;
  if (t >= c1) {
    const v = fly(t, [[c1, 820, 600, 1.12], [th + 0.4, 900, 580, 1.15], [sv, 840, 560, 1.2], [ku, 940, 560, 1.28], [LE(10) + 0.5, 950, 560, 1.3]]);
    const RX = 560,
      RY = 1035,
      RG = 600;
    const hand = at('rahmat_throw', RX, RY, RG, 735, 175),
      tray = at('rahmat_turn', RX, RY, RG, 540, 528);
    const fl = pr(t, th - 0.1, th + 1.0, lin),
      pour = pr(t, ku - 0.6, ku + 0.2);
    return (
      <g>
        <Paint />
        <Place id="kitchen" v={v} d={0.45} />
        <Layer v={v}>
          <Tub t={t} x={1420} y={1040} w={480} lids={3} salt={pr(t, th + 0.4, th + 1)} />
          <Mould t={t} x={1030} y={850} w={110} lid={1} fill={0.9} hard={0} feel={t > ku ? 'joy' : 'calm'} seed={5} look={-1} />
          {t < sv - 0.05 ? (
            <g>
              <Person t={t} id="rahmat_throw" x={RX} y={RY} gh={RG} wink={1} look={1} />
              <SaltArc t={t} a={hand} b={[1420, 700]} p={fl * 1.4} up={180} r={12} n={110} />
            </g>
          ) : (
            <g>
              <Person t={t} id="rahmat_turn" x={RX} y={RY} gh={RG} wink={pr(t, sv, sv + 0.3)} look={1} />
              <g transform={`translate(${tray[0]} ${tray[1] - 4})`}>
                <Jar x={0} y={0} s={110} a={pour * 60} />
              </g>
              {pour > 0.3 && (
                <g>
                  {[...Array(24)].map((_, i) => {
                    const q = wrap(t * 1.6 + rnd(i), 1);
                    return <rect key={i} x={mix(tray[0] + 70, 1030, q) + (rnd(i * 3) - 0.5) * 20} y={mix(tray[1] - 80, 860, q) - Math.sin(q * Math.PI) * 80} width={8} height={8} fill="#fffaf0" stroke="#c8a870" strokeWidth={1} />;
                  })}
                </g>
              )}
            </g>
          )}
        </Layer>
        <Point t={t} a={sv + 0.1} x={proj(v, 1030, 800)[0]} y={proj(v, 1030, 800)[1]} dx={170} dy={-190} s={42}>
          for the kulfi
        </Point>
      </g>
    );
  }
  const v = knock(fly(t, [[L(10) - 0.4, 560, 600, 1.3], [wh, 600, 560, 1.32], [ev - 0.2, 900, 540, 1.1], [sp, 1300, 560, 1.3], [ch + 0.3, 1300, 560, 1.32], [tw - 0.1, 960, 560, 1.0], [c1, 960, 560, 1.04]]), t, sp, 14);
  const drop = pr(t, su - 0.2, su + 0.4, back),
    melt = pr(t, di, wh + 0.2, eo);
  const sugarAt = (i: number): [number, number] => [mix(560, 380 + i * 180, melt), mix(760, 560, melt) + sn(t, 2, i * 0.3) * 10];
  const split = pr(t, sp - 0.1, sp + 0.4, back);
  const counts = popIn(t, tw - 0.1);
  const big = pr(t, tw, tw + 0.4, back);
  const eff = pr(t, alm, ef + 0.3, eio);
  return (
    <g>
      <Paint />
      <Place id="sweetshelf" v={v} d={0.5} />
      <Petals t={t} n={10} o={0.7} />
      <Layer v={v}>
        {melt < 1 && <SugarCube t={t} x={560} y={mix(200, 800, drop)} s={220 * (1 - melt * 0.6)} o={1 - melt} feel="happy" a={sn(t, 1.5) * 4} />}
        {melt > 0 &&
          [0, 1, 2].map((i) => {
            const [x, y] = sugarAt(i);
            return (
              <g key={i} opacity={melt}>
                {t > wh && <circle cx={x} cy={y} r={92} fill="none" stroke="#ffd84a" strokeWidth={6} strokeDasharray="10 10" transform={`rotate(${t * 30} ${x} ${y})`} />}
                <Mol t={t} kind="sugar" x={x} y={y} r={44} feel="happy" seed={i} />
              </g>
            );
          })}
        {t > ev - 0.3 &&
          [0, 1, 2].map((i) => {
            const x = 1180 + i * 190,
              y = 560 + sn(t, 2.2, i * 0.3) * 8,
              p = popIn(t, ev - 0.3 + i * 0.12);
            const hiN = t > so && t < so + 0.8 ? Math.abs(sn(t, 0.4)) * 30 : 0,
              hiC = t > ch && t < ch + 0.8 ? Math.abs(sn(t, 0.4)) * 30 : 0;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${p}) translate(${-x} ${-y})`}>
                {split < 0.3 && <path d={`M${x - 20} ${y - 22}L${x + 20} ${y + 22}`} stroke={INK} strokeWidth={22} strokeLinecap="round" opacity={1 - split * 3} />}
                {split < 0.3 && <path d={`M${x - 20} ${y - 22}L${x + 20} ${y + 22}`} stroke="#ffffff" strokeWidth={12} strokeLinecap="round" opacity={1 - split * 3} />}
                <Mol t={t} kind="na" x={x - 22 - split * 24} y={y - 26 - split * 70 - hiN} r={44} feel={split > 0.5 ? 'joy' : 'calm'} seed={i} />
                <Mol t={t} kind="cl" x={x + 22 + split * 24} y={y + 26 + split * 70 - hiC} r={44} feel={split > 0.5 ? 'joy' : 'calm'} seed={i + 5} />
                {t > sp && t < sp + 0.5 && <Spark x={x} y={y} r={50 * (1 - pr(t, sp, sp + 0.5))} c="#fff6b0" />}
              </g>
            );
          })}
        {counts > 0 && (
          <g>
            <g transform={`translate(560 860) scale(${counts})`}>
              <circle r={70} fill="#ffd84a" stroke={WARM} strokeWidth={6} />
              <Txt x={0} y={30} s={84} c={WARM}>3</Txt>
            </g>
            <g transform={`translate(1370 860) scale(${counts * (1 + big * 0.35)})`}>
              <circle r={70} fill="#ff9fbd" stroke={WARM} strokeWidth={6} />
              <Txt x={0} y={30} s={84} c={WARM}>6</Txt>
            </g>
          </g>
        )}
        {eff > 0 && (
          <g opacity={pr(t, alm - 0.2, alm + 0.2)}>
            <Thermo t={t} x={330} y={1060} L={380} T={mix(0, -4, eff)} marks={[0, -10]} w={32} />
            <Thermo t={t} x={1720} y={1060} L={380} T={mix(0, -7.5, eff)} marks={[0, -10]} w={32} />
          </g>
        )}
      </Layer>
      <Pop t={t} a={tw} b={alm - 0.1} x={960} y={160} s={110} c={GOLD}>
        twice the particles
      </Pop>
      <Pop t={t} a={alm + 0.1} x={960} y={160} s={100} c="#bfe6ff" edge="#1f4a7a">
        almost twice the effect
      </Pop>
    </g>
  );
};

/* ---------- 11  So the same trick clears snow ... never turns to ice. ---------- */
const S11: React.FC<T> = ({t}) => {
  const cle = wd(11, 'clears'),
    sn0 = wd(11, 'snow'),
    ro = wd(11, 'roads'),
    an = wd(11, 'And'),
    li = wd(11, 'liquid'),
    gl = wd(11, 'glycol'),
    go = wd(11, 'goes'),
    ra = wd(11, 'radiator'),
    ne = wd(11, 'never'),
    ic = wd(11, 'ice');
  const c1 = ra - 0.05;
  if (t < c1) {
    const tx = mix(560, 1700, pr(t, L(11) - 0.3, an, lin)) + Math.max(0, t - an) * 900;
    const cx = t < an ? mix(2200, 1180, pr(t, an - 0.2, li, eo)) : mix(2200, 1180, pr(t, an - 0.2, li, eo));
    const v = fly(t, [[L(11) - 0.4, 760, 760, 1.25], [ro, 1260, 760, 1.25], [an + 0.2, 1200, 720, 1.12], [li, 1000, 760, 1.15], [gl + 0.3, 900, 780, 1.25], [c1, 760, 900, 1.6]]);
    const tip = pr(t, gl - 0.3, gl + 0.2, eo) * (1 - pr(t, go + 0.4, go + 0.8));
    return (
      <g>
        <Paint />
        <Place id="snowroad" v={v} d={0.45}>
          {/* snow over the road, cleared behind the truck */}
          {[...Array(34)].map((_, i) => {
            const q = i / 33,
              x = mix(600, 1640, q) + (rnd(i) - 0.5) * 60,
              y = mix(1050, 880, Math.pow(q, 0.8)) + (rnd(i * 3) - 0.5) * 70 + 40,
              gone = pr(tx - 140 - x, 0, 160, lin);
            return <ellipse key={i} cx={x} cy={y} rx={(110 + rnd(i * 5) * 60) * (1 - gone * 0.6)} ry={(26 + rnd(i * 7) * 14) * (1 - gone * 0.6)} fill={i % 3 ? '#f4fbff' : '#e2f0fa'} opacity={1 - gone} />;
          })}
        </Place>
        <Layer v={v}>
          <Truck t={t} x={tx} y={1000} s={240} spin={t * 2} />
          {[...Array(26)].map((_, i) => {
            const q = wrap(t * 2.2 + rnd(i), 1),
              a = (rnd(i * 3) - 0.5) * 2.2;
            return <rect key={i} x={tx - 350 - Math.cos(a) * q * 260} y={970 + Math.sin(a) * q * 90 + q * q * 40} width={10} height={10} fill="#fff" stroke="#8fb6d6" strokeWidth={1.5} opacity={1 - q} />;
          })}
          {t > an - 0.3 && (
            <g transform={`translate(${cx} 1030) scale(-1 1)`}>
              <Car t={t} x={0} y={0} s={260} spin={-t * 1.5 * (t < li ? 1 : 0)} />
            </g>
          )}
          {tip > 0 && (
            <g transform={`translate(${cx - 300} ${800 - tip * 60}) scale(${popIn(t, li)})`}>
              <Jug t={t} x={0} y={0} s={200} tip={tip} />
            </g>
          )}
          {t > gl && t < c1 && [0, 1, 2].map((i) => <Mol key={i} t={t} kind="glycol" x={cx - 420 + i * 60 + sn(t, 1, i * 0.3) * 20} y={760 - ((t - gl) * 80 + i * 30)} r={24} feel="joy" seed={i} o={1 - pr(t, go, go + 0.6)} />)}
        </Layer>
        <Point t={t} a={gl} b={c1} x={proj(v, cx - 440, 920)[0]} y={proj(v, cx - 440, 920)[1]} dx={-210} dy={-200} s={44}>
          glycol
        </Point>
      </g>
    );
  }
  // inside the radiator: water and glycol; outside, the frost
  const v = fly(t, [[c1, 960, 560, 1.3], [ne, 960, 540, 1.12], [LE(11) + 0.5, 960, 540, 1.06]]);
  const k = pr(t, c1, c1 + 0.6, eo);
  const cosy = pr(t, ne - 0.2, ne + 0.4);
  const mols = [...Array(22)].map((_, i) => {
    const gly = i % 3 === 0;
    const X = 960 + (rnd(i * 3) - 0.5) * 680 + sn(t, 3 + rnd(i) * 2, rnd(i * 5)) * 60,
      Y = 560 + (rnd(i * 7) - 0.5) * 520 + sn(t, 3.5 + rnd(i * 2) * 2, rnd(i * 9)) * 50;
    return {X, Y, gly, i};
  });
  return (
    <g>
      <Paint />
      <Place id="snowroad" v={{...v, z: v.z * 1.15}} d={0.6} />
      <rect width={1920} height={1080} fill="#ffffff" opacity={0.35} />
      <Layer v={v}>
        <g transform={`translate(960 600) scale(${mix(0.4, 1, k)}) translate(-960 -600)`}>
          <Radiator t={t} x={960} y={600} s={640} cosy={cosy} feel={cosy > 0.5 ? 'joy' : 'calm'} />
          <clipPath id="rad11">
            <rect x={960 - 420} y={600 - 360} width={840} height={720} rx={60} />
          </clipPath>
          <g clipPath="url(#rad11)">
            <rect x={540} y={240} width={840} height={720} fill="#bfefff" opacity={0.55} />
            {mols.map((m) =>
              m.gly ? (
                <Mol key={m.i} t={t} kind="glycol" x={m.X} y={m.Y} r={32} feel="sly" seed={m.i} a={sn(t, 2, m.i * 0.1) * 20} />
              ) : (
                <Mol key={m.i} t={t} x={m.X} y={m.Y} r={30} feel={t > ne && m.i % 4 === 1 ? 'shock' : 'happy'} seed={m.i} a={t * 40 * (rnd(m.i) - 0.5)} />
              ),
            )}
          </g>
        </g>
        <Thermo t={t} x={1640} y={980} L={520} T={-15} marks={[0, -10, -20]} w={40} feel="shock" />
      </Layer>
      <Frost t={t} k={0.55} />
      <Pop t={t} a={ne + 0.1} x={960} y={92} s={78} c="#bfe6ff" edge="#1f4a7a">
        no ice in here
      </Pop>
    </g>
  );
};

/* ---------- 12  But one warning ... nobody ever thanks it. ---------- */
const S12: React.FC<T> = ({t}) => {
  const wa = wd(12, 'warning'),
    ou = wd(12, 'outside'),
    mo = wd(12, 'mould'),
    ne = wd(12, 'never'),
    to = wd(12, 'touches'),
    It = wd(12, 'It', 2),
    wk = wd(12, 'work'),
    no = wd(12, 'nobody'),
    th = wd(12, 'thanks');
  const c1 = It - 0.15;
  if (t < c1) {
    const v = knock(fly(t, [[L(12) - 0.4, 960, 560, 1.05], [ou, 960, 560, 1.15], [ne, 980, 520, 1.3], [c1, 980, 500, 1.38]]), t, to + 0.1, 12);
    const ring = pr(t, ou - 0.1, ou + 0.4, back);
    const climb = pr(t, ne - 0.2, to, eio),
      off = pr(t, to, to + 0.6, eo);
    return (
      <g>
        <Paint />
        <Place id="bucket" v={v} d={0.75}>
          <LidTop t={t} x={960} y={560} r={130} />
          {ring > 0 && <circle cx={960} cy={560} r={210 * ring} fill="none" stroke="#e0405a" strokeWidth={10} strokeDasharray="26 18" transform={`rotate(${t * 20} 960 560)`} opacity={0.9} />}
          {[...Array(10)].map((_, i) => {
            const g = (i / 10) * Math.PI * 2 + 0.3,
              R = 290 + rnd(i) * 60;
            return <Grain key={i} t={t} x={960 + Math.cos(g) * R} y={560 + Math.sin(g) * R * 0.85} s={80} feel={i % 3 ? 'happy' : 'proud'} seed={i} a={sn(t, 1.4, i * 0.1) * 6} />;
          })}
          {/* one grain tries the lid and slides off */}
          {t > ne - 0.4 && (
            <Grain t={t} x={mix(1220, 980, climb) + off * 300} y={mix(720, 520, climb) - Math.sin(climb * Math.PI) * 60 + off * 200 - Math.sin(off * Math.PI) * 120} s={90} feel={off > 0 ? 'shock' : 'sly'} a={off * 200} seed={7} />
          )}
        </Place>
        <g transform={`translate(${proj(v, 960, 560)[0] - 520} 230) scale(${popIn(t, wa - 0.1)}) rotate(${sn(t, 1.2) * 4})`}>
          <path d="M0 -100L95 70H-95Z" fill="#ffd84a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <Txt x={0} y={52} s={110} c={INK}>!</Txt>
        </g>
        <Point t={t} a={ou} b={c1} x={proj(v, 1170, 470)[0]} y={proj(v, 1170, 470)[1]} dx={240} dy={-150} s={44}>
          salt stays out here
        </Point>
        <Cross t={t} a={to + 0.05} b={c1} x={proj(v, 960, 400)[0]} y={proj(v, 960, 400)[1]} s={50} />
      </g>
    );
  }
  // the salt does all the work: grains haul coins of heat out of the mould; inside, the kulfi sleeps
  const v = fly(t, [[c1, 900, 560, 1.0], [wk, 940, 560, 1.06], [no, 1020, 520, 1.12], [LE(12) + 0.5, 1040, 510, 1.16]]);
  return (
    <g>
      <Paint />
      <Place id="yard" v={v} d={0.4} />
      <rect width={1920} height={1080} fill="#ffffff" opacity={0.25} />
      <Layer v={v}>
        <Tub t={t} x={960} y={1090} w={880} lids={0} salt={1} />
        <Mould t={t} x={960} y={420} w={210} lid={0} feel="sleep" seed={3} frost={0.7} />
        {[...Array(7)].map((_, i) => {
          const side = i % 2 ? 1 : -1,
            q = wrap(t * 0.45 + i * 0.27, 1),
            x = 960 + side * (140 + q * 300),
            y = 520 + (i % 3) * 24 - Math.sin(q * Math.PI) * 30,
            walk = Math.abs(sn(t, 0.35, i * 0.2)) * 10;
          return (
            <g key={i}>
              <HeatCoin t={t} x={x + side * 30} y={y - 66 - walk} r={22} o={1 - pr(q, 0.85, 1)} />
              <Grain t={t} x={x} y={y - walk} s={92} feel="strain" sweat={1} seed={i} a={side * 6} />
            </g>
          );
        })}
        <Grain t={t} x={1470} y={560} s={120} feel={t > th ? 'sad' : 'proud'} salute={pr(t, no - 0.2, no + 0.3)} sweat={t > th ? 1 : 0} seed={9} />
        {t > th && <path transform={`translate(1505 ${520 + wrap((t - th) * 40, 50)}) scale(6)`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#bfe6ff" stroke={INK} strokeWidth={0.12} />}
        {[0, 1, 2].map((i) => {
          const q = wrap(t * 0.5 + i * 0.33, 1);
          return (
            <Txt key={i} x={1040 + q * 40} y={330 - q * 70} s={30 + q * 20} c={INK} o={Math.sin(q * Math.PI) * 0.8}>
              z
            </Txt>
          );
        })}
      </Layer>
    </g>
  );
};

/* ---------- 13  By nine o'clock ... The minister asked for three. ---------- */
const FLAV: Flavour[] = ['pista', 'saffron', 'rose'];
const S13: React.FC<T> = ({t}) => {
  const ni = wd(13, 'nine'),
    ku = wd(13, 'kulfis'),
    bu = wd(13, 'bucket'),
    pi = wd(13, 'Pistachio'),
    sa = wd(13, 'Saffron'),
    ro = wd(13, 'Rose'),
    ha = wd(13, 'hard'),
    ma = wd(13, 'marble'),
    mi = wd(13, 'minister'),
    th = wd(13, 'three');
  const c1 = pi - 0.12,
    c2 = wd(13, 'As') - 0.12,
    c3 = wd(13, 'The') - 0.12;
  let body;
  if (t < c1) {
    const v = fly(t, [[L(13) - 0.4, 1260, 300, 1.35], [ni + 0.4, 1260, 320, 1.35], [ku - 0.3, 1000, 760, 1.12], [c1, 960, 800, 1.2]]);
    const n = Math.round(200 * pr(t, ku - 0.3, bu + 0.2, lin));
    body = (
      <g>
        <Place id="kitchen" v={v} d={0.45}>
          <Clock x={1270} y={262} r={62} h={mix(5.4, 9, pr(t, L(13) - 0.3, ni + 0.2, eio))} spin={1 - pr(t, ni, ni + 0.5)} />
        </Place>
        <rect width={1920} height={1080} fill="#ffcf80" opacity={0.12} style={{mixBlendMode: 'multiply'}} />
        <Layer v={v}>
          <Tub t={t} x={1620} y={1060} w={420} lids={Math.max(0, 3 - Math.floor(pr(t, L(13), ku, lin) * 4))} />
          {[0, 1, 2].map((i) => {
            const a = L(13) - 0.1 + i * 0.45,
              q = pr(t, a, a + 0.6, lin);
            return q > 0 && q < 1 ? <Kulfi key={i} t={t} x={mix(1620, 900 - i * 200, q)} y={mix(700, 900, q) - Math.sin(q * Math.PI) * 260} h={110} fl={FLAV[i]} a={q * 360} seed={i} /> : null;
          })}
          {[...Array(4)].map((_, r) =>
            [...Array(14)].map((_, k) => {
              const i = r * 14 + k,
                a = ku - 0.4 + (i / 56) * 1.6,
                p = popIn(t, a, 0.3);
              if (p <= 0) return null;
              return <Kulfi key={i} t={t} x={300 + k * 100 + (r % 2) * 50} y={880 + r * 52} h={110 * p} fl={FLAV[i % 3]} seed={i} frost={0.4} />;
            }),
          )}
          {t > ku - 0.4 && t < bu + 0.6 && <Sparks t={t} n={12} x={260} y={700} w={1400} h={300} r={20} />}
        </Layer>
        {n > 0 && (
          <Pop t={t} a={ku - 0.3} b={c1 + 0.2} x={960} y={250} s={150} c={GOLD}>
            {String(n)}
          </Pop>
        )}
      </g>
    );
  } else if (t < c2) {
    const v = fly(t, [[c1, 960, 600, 1.05], [sa, 980, 560, 1.12], [ro + 0.3, 1000, 560, 1.18], [c2, 1000, 560, 1.2]]);
    const heroes = [pi, sa, ro];
    body = (
      <g>
        <Place id="sweetshelf" v={v} d={0.5} />
        <Petals t={t} n={Math.round(pr(t, ro - 0.2, ro + 0.3) * 30)} v={1.5} />
        <Layer v={v}>
          {heroes.map((a, i) => {
            const p = pr(t, a - 0.15, a + 0.35, back),
              x = 600 + i * 380,
              y = 880 - p * 80 + sn(t, 2.4, i * 0.3) * 8;
            if (p <= 0) return null;
            return (
              <g key={i}>
                <Glow x={x} y={y - 220} r={300} c={['#d6f0a0', '#ffe08a', '#ffd0de'][i]} o={0.9} />
                <Kulfi t={t} x={x} y={y} h={380 * p} fl={FLAV[i]} feel="joy" seed={i} a={sn(t, 3, i * 0.2) * 3} />
                {[...Array(8)].map((_, k) => {
                  const g = (k / 8) * Math.PI * 2 + t * 0.6;
                  return i === 1 ? (
                    <path key={k} d={`M${x + Math.cos(g) * 240} ${y - 200 + Math.sin(g) * 160}q20 -10 40 4`} stroke="#e8401a" strokeWidth={6} fill="none" strokeLinecap="round" opacity={p} />
                  ) : (
                    <ellipse key={k} cx={x + Math.cos(g) * 240} cy={y - 200 + Math.sin(g) * 160} rx={14} ry={10} fill={i === 0 ? '#8cc84a' : '#ff9fbd'} stroke={i === 0 ? '#4f7a2a' : '#c0607a'} strokeWidth={2} opacity={p} />
                  );
                })}
              </g>
            );
          })}
        </Layer>
      </g>
    );
  } else if (t < c3) {
    const tap = ma - 0.05;
    const v = knock(fly(t, [[c2, 960, 760, 1.3], [tap, 980, 760, 1.42], [c3, 990, 760, 1.46]]), t, tap, 12);
    const sw = kf(t, [[c2, 0], [tap - 0.4, -30], [tap, 10], [tap + 0.3, -16], [tap + 0.8, -10]]);
    body = (
      <g>
        <Place id="kitchen" v={v} d={0.45} />
        <Layer v={v}>
          <g transform="rotate(-90 960 860)">
            <Kulfi t={t} x={760} y={860} h={300} fl="pista" seed={2} feel={t > tap ? 'proud' : 'calm'} />
          </g>
          {(() => {
            const bx = kf(t, [[c2, 1250], [tap - 0.35, 1080], [tap, 800], [tap + 0.35, 980], [tap + 1.2, 1020]]),
              by = kf(t, [[c2, 700], [tap - 0.35, 640], [tap, 985], [tap + 0.35, 820], [tap + 1.2, 840]]),
              a = kf(t, [[c2, 30], [tap - 0.35, 10], [tap, 40], [tap + 0.35, 20]]);
            return (
              <g transform={`translate(${bx} ${by}) rotate(${a})`}>
                <rect x={-14} y={-360} width={28} height={300} rx={12} fill="url(#pSteel)" stroke={INK} strokeWidth={4} transform="rotate(180 0 -60)" />
                <ellipse cy={0} rx={48} ry={66} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
                <ellipse cx={-14} cy={-14} rx={12} ry={24} fill="#fff" opacity={0.8} />
              </g>
            );
          })()}
          {t > tap && t < tap + 0.7 && <Sparks t={t} n={10} x={700} y={920} w={220} h={160} r={34} c="#fff6b0" />}
        </Layer>
        <Pop t={t} a={tap} b={c3} x={960} y={300} s={140} c="#ffffff" edge="#2a4a7a" r={-5}>
          TINK!
        </Pop>
      </g>
    );
  } else {
    const v = fly(t, [[c3, 860, 600, 1.12], [mi, 1000, 600, 1.18], [th, 1080, 580, 1.25], [LE(13) + 0.5, 1090, 580, 1.27]]);
    const walk = pr(t, c3, th, eio);
    const RX = mix(500, 820, walk),
      tray = at('rahmat_turn', RX, 1040, 600, 535, 525);
    body = (
      <Party t={t} v={v} lights={1} cheer={1} stand={1}>
        <Layer v={v}>
          <Hat x={1330} y={608} s={115} a={sn(t, 1.5) * 3} />
          <Person t={t} id="rahmat_turn" x={RX} y={1040} gh={600} a={sn(t, 0.5) * 2} wink={1} look={1} />
          {[0, 1, 2].map((i) => (
            <Kulfi key={i} t={t} x={tray[0] - 28 + i * 52} y={tray[1] - 8} h={92} fl={FLAV[i]} seed={i} a={(i - 1) * 10} />
          ))}
        </Layer>
        <Pop t={t} a={th} x={proj(v, 1350, 420)[0]} y={proj(v, 1350, 420)[1]} s={130} c={GOLD}>
          ×3
        </Pop>
      </Party>
    );
  }
  return (
    <g>
      <Paint />
      {body}
      <Whip t={t} c={c1} />
      <Whip t={t} c={c2} />
      <Whip t={t} c={c3} />
    </g>
  );
};

/* ---------- 14  Anaya took one bite ... It is what I did not put in, he said. ---------- */
const S14: React.FC<T> = ({t}) => {
  const bi = wd(14, 'bite'),
    cl0 = wd(14, 'closed'),
    wh = wd(14, 'What'),
    sh = wd(14, 'she'),
    ra = wd(14, 'Rahmat'),
    sm = wd(14, 'smiled'),
    no = wd(14, 'not'),
    inn = wd(14, 'in', 2),
    end = LE(14);
  const c1 = wh - 0.15;
  const dream = pr(t, cl0 - 0.3, cl0 + 0.5) * (1 - pr(t, wh, wh + 0.8));
  const v =
    t < c1
      ? fly(t, [[L(14) - 0.4, 820, 560, 1.15], [bi, 800, 500, 1.28], [cl0 + 0.5, 790, 480, 1.36], [c1, 790, 480, 1.38]])
      : fly(t, [[c1, 960, 600, 1.12], [ra, 820, 560, 1.22], [sm + 0.4, 700, 520, 1.32], [no, 680, 500, 1.36], [end + 0.6, 960, 600, 1.05], [end + 8, 980, 600, 1.0]]);
  const AX = t < c1 ? 860 : 1260,
    RX = 560;
  const [gx, gy] = at('rahmat_offer', RX, 1040, 610, 430, 470);
  const bow = pr(t, inn - 0.1, inn + 0.4) * (1 - pr(t, inn + 1.2, inn + 1.6));
  return (
    <g>
      <Paint />
      <Party t={t} v={v} lights={1} cheer={t > end ? 1 : 0.3} stand={1}>
        {dream > 0 && (
          <g opacity={dream}>
            <Place id="sweetshelf" v={v} d={0.4} />
            <Petals t={t} n={34} v={1.4} seed={3} />
          </g>
        )}
        <Layer v={v}>
          {t >= c1 && <Person t={t} id="rahmat_offer" x={RX} y={1040} gh={610} wink={pr(t, sm - 0.1, sm + 0.3)} look={0.6} />}
          {t >= c1 && (
            <g>
              <Glow x={at('rahmat_offer', RX, 1040, 610, 100, 460)[0]} y={at('rahmat_offer', RX, 1040, 610, 100, 460)[1]} r={70} c="#ffffff" o={pr(t, no - 0.3, no) * (0.7 + 0.3 * sn(t, 0.6))} />
              <Grain t={t} x={gx} y={gy} s={44} feel="proud" bow={bow} />
            </g>
          )}
          {t < c1 ? (
            <Person t={t} id="anaya_taste" x={AX} y={1040} gh={620} mood={t > cl0 ? 'bliss' : t > bi ? 'happy' : 'calm'} shut={t > bi && t < cl0 ? 1 : 0} />
          ) : (
            <Person t={t} id="anaya_wow" x={AX} y={1040} gh={610} mood={t < sh + 0.3 ? 'shock' : 'joy'} look={-1} />
          )}
          {t > bi && t < c1 && [0, 1, 2, 3, 4].map((i) => <Spark key={i} x={940 + rnd(i) * 200} y={320 + rnd(i * 3) * 200} r={20 * Math.abs(sn(t, 0.7, rnd(i * 5)))} c="#fff6b0" />)}
        </Layer>
        <Petals t={t} n={t > end ? 20 : 6} o={0.9} seed={9} />
        <Confetti t={t} a={end + 0.3} x={960} y={300} n={70} v={1300} life={3.2} />
      </Party>
      <Recap
        t={t}
        a={end + 1.4}
        rows={['Melting ice: break free = lock in, at 0 °C.', 'Dissolved salt gets in the way of locking in.', 'So the freezing point drops: depression.', 'Melting takes heat, so it all gets colder.', 'Colligative: the number of particles counts.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffffff', 900, 400]},
  {C: S2, k: 'zoom'},
  {C: S3, from: ['#fff3b0', 960, 540]},
  {C: S4, k: 'zoom'},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#ffffff', 960, 540]},
  {C: S7, k: 'dis'},
  {C: S8, from: ['#bfe6ff', 960, 540]},
  {C: S9, k: 'zoom'},
  {C: S10, from: ['#ffd84a', 960, 540]},
  {C: S11, from: ['#ffffff', 960, 540]},
  {C: S12, from: ['#ffd84a', 960, 540]},
  {C: S13, from: ['#ffcf80', 1270, 262]},
  {C: S14, k: 'dis'},
];
