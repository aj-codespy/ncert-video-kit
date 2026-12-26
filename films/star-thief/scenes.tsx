// "Who Is Stealing the Stars?"  One scene per line of script.txt. A night detective story; it ends in light.
//
// Shot plan (scene = script line; the word that starts each shot)
//  0  sky over the roof full of stars; black gloves pluck one on "stars", another on "night"; the amber glow creeps up |
//     "city": camera drops to the roof, the detective strides in | "police": magnifier up, a glowing fingerprint on the sky
//  1  "roof": torch beam, each star pinged as he counts to 12 | "Now": whip pan to Nubra, he stands under the sky; it bursts on
//     "Thousands" | "where": whip back; chalk outlines of missing stars all over his sky
//  2  identity parade of three stars with cards; he inspects through the glass; they sweat on "burn out", blaze on "No" |
//     "Stars": close on one star making its own light | "still": released, they float back up, still shining
//  3  "follow": he walks the wet street, light beads leak from lamps and signs | "offices": a tower lit at 3 AM, light pouring up |
//     "Look": the magnifier shows the beads going up | "leaks": high over the city, streams of light rising into the haze
import React from 'react';
import {Glow, Inset, L, LE, Layer, Lit, Motes, Place, Point, Pop, Streaks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Bead, BigEye, Camel, CMA, CYAN, Creeper, Det, DIPPER, Dome, DownCone, Field, Glove, HAND, Hood, Leak, Link, MilkyWay, NAVY, ORION,
  Paint, Print, SkyGlow, StarCot, StarGuy, StarPt, Switch, Thief, at, magB, polar, popIn, radec,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* the dozen stars that are still left over the roof, in the roof painting's own pixels */
const ROOF12: [number, number][] = [[620, 120], [730, 250], [840, 70], [965, 190], [1080, 105], [1210, 250], [1265, 55], [1585, 120], [1700, 245], [1805, 85], [300, 150], [160, 255]];
/* red warning lights on the tops of the towers, and the lit windows that twinkle */
const BEACONS: [number, number][] = [[481, 38], [1384, 84], [1474, 200], [1847, 306], [758, 360], [1163, 360]];

/** the roof at night. glow = how much the city lights up the sky (0 clear, 1 thick amber) */
const Roof: React.FC<{t: number; v: View; glow: number; stars?: number; extra?: number; children?: any; dim?: number}> = ({t, v, glow, stars = 1, extra = 0, children, dim = 0}) => (
  <g>
    <Place id="roof" v={v} d={0.4}>
      <rect x={-100} y={-60} width={2120} height={520} fill="url(#sNightTop)" opacity={1 - glow * 0.7} />
      {extra > 0 && <Field t={t} n={160} x0={0} y0={-40} w={1920} h={380} seed={11} o={extra} glow={glow * 0.6} />}
      {ROOF12.map(([x, y], i) => (
        <StarPt key={i} x={x} y={y} b={0.62 + 0.3 * rnd(i * 3)} t={t} seed={i} o={stars} />
      ))}
      {BEACONS.map(([x, y], i) => (
        <g key={i} opacity={0.25 + 0.75 * cl(Math.sin((t / 1.6 + i * 0.37) * Math.PI * 2) * 3)}>
          <circle cx={x} cy={y} r={14} fill="#ff4a3a" opacity={0.3} />
          <circle cx={x} cy={y} r={5} fill="#ffb0a0" />
        </g>
      ))}
      {children}
    </Place>
    <SkyGlow o={glow * 0.55} top={200} />
    <rect width={1920} height={1080} fill="#050818" opacity={dim} />
  </g>
);
/** a whip pan: the old picture slides off one side, the new one comes in from the other, with streaks */
const Whip: React.FC<{t: number; a: number; d?: number; dir?: number; from: any; to: any}> = ({t, a, d = 0.36, dir = 1, from, to}) => {
  const p = pr(t, a, a + d, eio);
  if (p <= 0) return from;
  if (p >= 1) return to;
  return (
    <g>
      <g transform={`translate(${-p * 1920 * dir} 0)`}>{from}</g>
      <g transform={`translate(${(1 - p) * 1920 * dir} 0)`}>{to}</g>
      <Streaks t={t} n={30} v={9000} o={Math.sin(p * Math.PI) * 0.6} c="#dfe8ff" h={5} />
    </g>
  );
};
/** the beam of a torch: from (x, y) at angle g (degrees), full of slow dust */
const Beam: React.FC<{t: number; x: number; y: number; g: number; o: number; len?: number; id: string}> = ({t, x, y, g, o, len = 1500, id}) => {
  if (o <= 0) return null;
  const a = (g * Math.PI) / 180,
    end = (k: number): [number, number] => [x + Math.cos(a + k) * len, y + Math.sin(a + k) * len];
  const [ax, ay] = end(-0.13),
    [cx, cy] = end(0.13);
  return (
    <g opacity={o} style={{mixBlendMode: 'screen'}}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x} y1={y} x2={x + Math.cos(a) * len} y2={y + Math.sin(a) * len}>
          <stop offset="0" stopColor="#fff3c8" stopOpacity=".85" />
          <stop offset=".5" stopColor="#ffe08a" stopOpacity=".3" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M${x} ${y - 14}L${ax} ${ay}L${cx} ${cy}L${x} ${y + 14}Z`} fill={`url(#${id})`} />
      <Glow x={x} y={y} r={110 + 6 * sn(t, 0.7)} c="#fff0c0" />
      {[...Array(26)].map((_, i) => {
        const q = 0.06 + ((rnd(i) + t * 0.03 * (0.5 + rnd(i * 2))) % 1) * 0.8,
          w = (rnd(i * 3) - 0.5) * 0.22;
        return <circle key={i} cx={x + Math.cos(a + w) * len * q} cy={y + Math.sin(a + w) * len * q + sn(t, 4, rnd(i)) * 6} r={1.6 + 2.6 * rnd(i * 5)} fill="#fff" opacity={(0.25 + 0.55 * Math.abs(sn(t, 2, rnd(i * 7)))) * (1 - q)} />;
      })}
    </g>
  );
};
/** the detective walking: the stride pose carried along with a step bounce */
const Walk: React.FC<{t: number; x: number; y: number; gh: number; go: number; mood?: any; lx?: number; ly?: number; rim?: any}> = ({t, x, y, gh, go, mood, lx, ly, rim}) => {
  const ph = t * 2 * Math.PI * 1.1;
  return <Det t={t} pose="sneak" x={x} y={y - Math.abs(Math.sin(ph)) * 12 * go} gh={gh} a={Math.sin(ph) * 1.5 * go} mood={mood} lx={lx} ly={ly} rim={rim} />;
};

/* 0  Somebody is stealing the stars. Every night. Right above your city. And nobody has called the police. */
const S0: React.FC<T> = ({t}) => {
  const g1 = wd(0, 'stars') - 0.05,
    g2 = wd(0, 'night') + 0.05,
    drop = wd(0, 'Right') - 0.1,
    arrive = wd(0, 'nobody') + 0.2,
    pol = wd(0, 'called');
  const v = fly(t, [[0, 960, 170, 1.6], [g2 + 0.3, 960, 190, 1.5], [drop, 980, 220, 1.45], [drop + 1.3, 960, 560, 1.0], [pol, 980, 560, 1.04], [LE(0) + 1.2, 1060, 520, 1.12]]);
  const glow = pr(t, wd(0, 'Every'), drop + 1, eio) * 0.8;
  const gl = (a: number) => {
    const down = pr(t, a - 0.75, a, eo),
      grab = pr(t, a, a + 0.22, eio),
      up = pr(t, a + 0.35, a + 1.1, ei);
    return {down, grab, up};
  };
  const A: [number, number] = [1060, 250],
    B: [number, number] = [650, 205];
  const G1 = gl(g1),
    G2 = gl(g2);
  const gloveY = (s: [number, number], G: {down: number; up: number}) => s[1] - 205 - (1 - G.down) * 800 - G.up * 1000;
  const wx = mix(-260, 760, pr(t, drop + 0.4, arrive, (x) => x)),
    walking = t > drop + 0.4 && t < arrive;
  const lens = t > pol;
  const [gx, gy] = at('lens', 700, 1060, 660, HAND.glass[0], HAND.glass[1]);
  return (
    <g>
      <Paint />
      <Roof t={t} v={v} glow={glow} extra={1 - pr(t, wd(0, 'Every'), drop + 0.8)}>
        {/* the two stars that get taken */}
        {[{s: A, G: G1}, {s: B, G: G2}].map(({s, G}, i) => {
          const held = G.grab > 0.5,
            y = held ? gloveY(s, G) + 205 : s[1];
          return (
            <g key={i}>
              <StarPt x={s[0]} y={y} b={0.95} t={t} seed={40 + i} s={1.4} o={held ? 1 - G.grab * 0.6 : 1} />
              <Glove x={s[0]} y={gloveY(s, G)} s={1.5} grab={G.grab} a={i ? 8 : -6} />
            </g>
          );
        })}
        <Print x={1250} y={200} r={95} p={pr(t, pol + 0.1, pol + 0.7) * (0.8 + 0.2 * sn(t, 1.2))} />
      </Roof>
      <Layer v={v}>
        {t > drop && (walking || t <= arrive) && <Walk t={t} x={wx} y={1060} gh={660} go={walking ? 1 : 0} mood="calm" lx={0.8} />}
        {t > arrive && !lens && <Det t={t} pose="sneak" x={760} y={1060} gh={660} mood="sly" lx={0.9} ly={-0.4} />}
        {lens && <Det t={t} pose="lens" x={700} y={1060} gh={660} mood="sly" lx={1} ly={-0.8} />}
        {lens && <circle cx={gx} cy={gy} r={HAND.glassR * 0.33} fill="#bff7ff" opacity={0.25 + 0.1 * sn(t, 1)} />}
      </Layer>
      <Motes t={t} n={30} c="#ffcf9a" o={0.35} r={3} />
    </g>
  );
};

/* 1  Stand on this roof and count. A dozen, perhaps. Now stand in Nubra, in Ladakh, under the very same sky. Thousands. So where did all of yours go? */
const S1: React.FC<T> = ({t}) => {
  const count = wd(1, 'count'),
    now = wd(1, 'Now') - 0.15,
    th = wd(1, 'Thousands'),
    back2 = wd(1, 'So') - 0.2,
    yours = wd(1, 'yours');
  const vA = fly(t, [[L(1) - 0.4, 1000, 560, 1.06], [count, 980, 420, 1.0], [now, 1040, 380, 1.08]]);
  const vB = fly(t, [[now, 960, 560, 1.0], [wd(1, 'Ladakh'), 980, 520, 1.03], [th, 960, 420, 1.12], [back2 + 0.4, 960, 400, 1.18]]);
  const vC = fly(t, [[back2, 960, 380, 1.2], [yours, 980, 420, 1.06], [LE(1) + 1, 1000, 440, 1.02]]);
  const n = Math.min(12, Math.floor(cl((t - count + 0.1) / 1.25) * 12.99));
  const [lx, ly] = at('torch', 600, 1060, 660, HAND.torchLens[0], HAND.torchLens[1]);
  const roofA = (
    <g>
      <Roof t={t} v={vA} glow={0.8}>
        {ROOF12.map(([x, y], i) => {
          const hit = count - 0.1 + (i / 12) * 1.25;
          const p = pr(t, hit, hit + 0.5);
          return t > hit ? <circle key={i} cx={x} cy={y} r={20 + p * 40} fill="none" stroke="#ffe7a0" strokeWidth={5 * (1 - p)} opacity={1 - p} /> : null;
        })}
      </Roof>
      <Layer v={vA}>
        <Det t={t} pose="torch" x={600} y={1060} gh={660} mood={t > wd(1, 'dozen') ? 'sour' : 'calm'} lx={0.6} ly={-0.7} />
        <Beam t={t} x={lx} y={ly} g={HAND.torchAng} o={pr(t, L(1) - 0.2, L(1) + 0.3)} id="bm1" />
      </Layer>
      {t > count - 0.1 && (
        <g transform={`translate(1500 820) scale(${popIn(t, count - 0.1)})`}>
          <Txt x={0} y={60} s={200} c="#ffe7a0">
            {String(n)}
          </Txt>
        </g>
      )}
    </g>
  );
  const show = 0.35 + 0.65 * pr(t, th - 0.5, th + 0.25, eo);
  const nubra = (
    <g>
      <Place id="nubra" v={vB} d={0.4}>
        <MilkyWay t={t} a={[-100, 640]} b={[2000, -120]} w={300} o={0.35 + 0.65 * pr(t, th - 0.4, th + 0.6)} />
        <MilkyWay t={t} a={[-100, 660]} b={[2000, -100]} w={200} seed={8} o={pr(t, th - 0.3, th + 0.6)} />
        <Field t={t} n={1300} x0={-100} y0={-60} w={2120} h={640} seed={5} rot={(t - now) * 0.9} cx={960} cy={900} show={show} />
      </Place>
      <Layer v={vB}>
        <Det t={t} pose="gaze" x={520} y={1068} gh={430} rim="C" rx={-5} />
      </Layer>
      <Point t={t} a={wd(1, 'Nubra')} b={th - 0.3} x={proj(vB, 1150, 470)[0]} y={proj(vB, 1150, 470)[1]} dx={180} dy={-150} s={40}>
        Nubra, Ladakh
      </Point>
      <Pop t={t} a={th} b={back2 + 0.6} x={960} y={190} s={120} c="#fff3c8" edge="#0a1236">
        THOUSANDS
      </Pop>
    </g>
  );
  const chalk = pr(t, yours - 0.3, yours + 0.6);
  const roofC = (
    <g>
      <Roof t={t} v={vC} glow={0.8}>
        {/* chalk outlines where the missing stars should be */}
        {chalk > 0 &&
          [...Array(70)].map((_, i) => {
            const x = rnd(i * 4.1 + 9) * 1900,
              y = rnd(i * 2.3 + 9) * 380 - 20,
              k = cl(chalk * 1.6 - rnd(i) * 0.6);
            const r = 12 + rnd(i * 3) * 12;
            return k > 0 ? (
              <polygon key={i} points={[...Array(10)].map((_, j) => `${x + Math.cos((j * Math.PI) / 5 - Math.PI / 2) * r * (j % 2 ? 0.45 : 1)},${y + Math.sin((j * Math.PI) / 5 - Math.PI / 2) * r * (j % 2 ? 0.45 : 1)}`).join(' ')} fill="none" stroke="#e9f2ff" strokeWidth={2.4} strokeDasharray="5 5" strokeLinejoin="round" opacity={k * 0.8} transform={`rotate(${rnd(i * 7) * 40 - 20} ${x} ${y})`} />
            ) : null;
          })}
      </Roof>
      <Layer v={vC}>
        <Det t={t} pose="lens" x={640} y={1060} gh={660} mood={t > yours ? 'shock' : 'worry'} lx={1} ly={-0.8} />
      </Layer>
    </g>
  );
  return (
    <g>
      <Paint />
      <Whip t={t} a={now} from={roofA} to={<Whip t={t} a={back2} dir={-1} from={nubra} to={roofC} />} />
    </g>
  );
};

/* 2  First suspect: the stars themselves. Did they burn out? No. Stars shine with their own light, and they are still up there, shining as hard as ever. */
const S2: React.FC<T> = ({t}) => {
  const sus = wd(2, 'suspect'),
    burn = wd(2, 'burn'),
    no = wd(2, 'No'),
    dive = wd(2, 'Stars', 2) - 0.25,
    still = wd(2, 'still') - 0.2,
    ever = wd(2, 'ever');
  const v = knock(fly(t, [[L(2) - 0.4, 960, 560, 1.0], [sus, 820, 560, 1.12], [wd(2, 'themselves'), 1100, 560, 1.15], [burn, 960, 540, 1.06], [no, 960, 520, 1.1], [dive, 960, 500, 1.3]]), t, no, 14);
  const hot = pr(t, no, no + 0.3, back);
  const worry = t > burn - 0.3 && t < no;
  const xs = [760, 1060, 1360];
  const lineup = (
    <g>
      <Roof t={t} v={v} glow={0.7} dim={0.25} />
      <Layer v={v} d={0.8}>
        {/* the parade wall, drawn in light */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <path d={`M520 ${360 + i * 100}H1600`} stroke={CYAN} strokeWidth={3} opacity={0.35} />
            <Txt x={1640} y={370 + i * 100} s={30} c={CYAN} o={0.6}>
              {`${7 - i}`}
            </Txt>
          </g>
        ))}
      </Layer>
      <Layer v={v}>
        {xs.map((x, i) => {
          const flick = worry && i === 1 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 23)) : 1;
          return (
            <g key={i} opacity={flick}>
              <StarGuy t={t} x={x} y={560} r={92} seed={i + 1} card={String(i + 1)} mood={t > no ? 'happy2' : worry ? 'worry' : i === 1 ? 'sly' : 'calm'} lx={-0.8} hot={hot} sweat={worry ? 1 : 0} />
            </g>
          );
        })}
        <Det t={t} pose="lens" x={mix(300, 380, pr(t, sus, wd(2, 'themselves')))} y={1070} gh={700} mood={t > no ? 'happy' : 'sly'} lx={1} ly={-0.3} />
      </Layer>
    </g>
  );
  const p = pr(t, dive, dive + 0.5, eio);
  const cv = fly(t, [[dive, 960, 540, 1.6], [dive + 1.2, 960, 540, 1.0], [still, 960, 540, 0.95]]);
  const rise = pr(t, still, ever + 0.3, eio);
  const close = (
    <g>
      <Roof t={t} v={{cx: 960, cy: mix(300, 420, rise), z: 1.3 - rise * 0.3}} glow={0.3 + rise * 0.4} />
      <rect width={1920} height={1080} fill="#060a22" opacity={0.7 * (1 - rise)} />
      <Layer v={cv}>
        {(() => {
          const sx = mix(960, 1060, rise),
            sy = mix(540, 260, rise),
            r = mix(240, 60, rise);
          return (
            <g>
              {/* its own light, pouring out every way */}
              {[...Array(16)].map((_, i) => {
                const a = (i / 16) * Math.PI * 2 + t * 0.1;
                return [0, 1, 2].map((k) => {
                  const q = (t * 0.6 + k / 3 + rnd(i)) % 1;
                  return <Bead key={i + '-' + k} a={[sx + Math.cos(a) * r * 1.1, sy + Math.sin(a) * r * 1.1]} b={[sx + Math.cos(a) * r * 5, sy + Math.sin(a) * r * 5]} q={q} r={r * 0.04} c="#fff1b8" o={1 - rise * 0.6} />;
                });
              })}
              <StarGuy t={t} x={sx} y={sy} r={r} seed={2} mood={rise > 0.5 ? 'happy2' : 'happy'} hot={1} />
              {[0, 2].map((k) => (
                <StarGuy key={k} t={t} x={mix(k ? 1500 : 420, k ? 1380 : 740, rise)} y={mix(1300, 220, rise)} r={60} seed={k + 1} mood="happy2" hot={1} />
              ))}
            </g>
          );
        })()}
      </Layer>
      <Pop t={t} a={wd(2, 'own')} b={still + 0.2} x={960} y={930} s={92} c="#fff3c8" edge="#3a1a08">
        its own light
      </Pop>
      {t > still && <Det t={t} pose="gaze" x={560} y={1090} gh={560} rim="A" o={pr(t, still, still + 0.4)} />}
    </g>
  );
  return (
    <g>
      <Paint />
      {p < 1 && lineup}
      {p > 0 && (
        <g>
          <clipPath id="c2">
            <circle cx={1060} cy={560} r={p * 1300} />
          </clipPath>
          <g clipPath="url(#c2)">{close}</g>
        </g>
      )}
    </g>
  );
};

/* lamps on the street painting: [x, y of the globe, r] */
const LAMPS: [number, number, number][] = [[933, 435, 38], [1218, 555, 26], [1357, 603, 17], [1440, 633, 12], [1585, 372, 50]];
/** the wet street at night. hood = hoods on the lamps (0..1), leak = light going up (0..1) */
const Street: React.FC<{t: number; v: View; leak?: number; hood?: number; children?: any; signs?: number}> = ({t, v, leak = 1, hood = 0, children, signs = 1}) => (
  <g>
    <Place id="street" v={v} d={1}>
      {LAMPS.map(([x, y, r], i) => (
        <g key={i}>
          <Glow x={x} y={y} r={r * 6} c="#ffd890" o={0.6 * (1 - hood * 0.5)} />
          <Leak t={t} x={x} y={y} n={Math.round(8 + r * 0.6)} up={0.62} len={r * 18} seed={i * 7} o={leak * (1 - hood)} r={r * 0.22 + 2} />
          <DownCone x={x} y={y + r * 0.6} w={r * 4} h={880 - y} o={hood} id={'dc' + i} />
          <Hood x={x} y={y} r={r} p={hood} />
        </g>
      ))}
      {/* the neon signs flicker and leak too */}
      <g opacity={signs * (0.6 + 0.4 * cl(Math.sin(t * 13) * 4 + 3))}>
        <Glow x={1102} y={472} r={110} c="#ff6a9a" o={0.5} />
        <Glow x={982} y={562} r={90} c="#ff7a6b" o={0.45} />
        <Glow x={1780} y={620} r={60} c="#7fe8ff" o={0.4} />
      </g>
      <Leak t={t} x={1102} y={450} n={8} up={0.7} len={450} seed={31} o={leak * signs} r={5} />
      {children}
    </Place>
  </g>
);

/* 3  So follow the light instead. Street lamps. Shop signs. Empty offices, lit all night. Look closely. A lot of it never touches the ground. It leaks upwards. */
const S3: React.FC<T> = ({t}) => {
  const lamps = wd(3, 'lamps'),
    signs = wd(3, 'Shop'),
    off = wd(3, 'Empty') - 0.15,
    look = wd(3, 'Look') - 0.15,
    leaks = wd(3, 'leaks') - 0.4;
  const wx = mix(380, 1230, pr(t, L(3) - 0.3, off, lin));
  const v = fly(t, [[L(3) - 0.4, 760, 600, 1.3], [lamps, 820, 560, 1.32], [signs, 900, 560, 1.32], [off, 1000, 580, 1.3]]);
  const ring = (a: number, x: number, y: number) => {
    const p = pr(t, a, a + 0.6);
    return t > a && p < 1 ? <circle cx={x} cy={y} r={40 + p * 120} fill="none" stroke="#ffe7a0" strokeWidth={8 * (1 - p)} /> : null;
  };
  const street = (
    <g>
      <Street t={t} v={v}>
        {ring(lamps, 933, 435)}
        {ring(lamps + 0.15, 1585, 372)}
        {ring(signs, 1102, 472)}
      </Street>
      <Layer v={v}>
        <Walk t={t} x={wx} y={1010} gh={560} go={1} mood="calm" lx={0.8} ly={-0.3} rim="A" />
      </Layer>
    </g>
  );
  // the offices: a tower of the roof painting, very close
  const vo = fly(t, [[off, 1400, 420, 1.75], [look, 1380, 330, 1.6]]);
  const offices = (
    <g>
      <Place id="roof" v={vo} d={1}>
        {[...Array(30)].map((_, i) => {
          const tw = i % 3,
            x = [1375, 1180, 790][tw] + rnd(i * 3) * [110, 60, 70][tw],
            y = [200, 300, 300][tw] + rnd(i * 5) * 260;
          return <Leak key={i} t={t} x={x} y={y} n={3} up={0.85} len={320} seed={i * 3} r={4} />;
        })}
      </Place>
      <g transform={`translate(1560 860) scale(${popIn(t, wd(3, 'lit'))})`}>
        <circle r={96} fill="#0b1030" stroke="#ffe7a0" strokeWidth={8} />
        <path d={`M0 0V-62`} stroke="#ffe7a0" strokeWidth={10} strokeLinecap="round" transform={`rotate(${90 + (t - off) * 30})`} />
        <path d="M0 0V-44" stroke="#ffe7a0" strokeWidth={12} strokeLinecap="round" transform="rotate(90)" />
        <Txt x={0} y={160} s={56} c="#ffe7a0">
          3 AM
        </Txt>
      </g>
    </g>
  );
  // look closely: the magnifier over a lamp
  const vl = fly(t, [[look, 760, 560, 1.5], [leaks, 720, 500, 1.6]]);
  const [gx, gy] = at('lens', 470, 1080, 820, HAND.glass[0], HAND.glass[1]);
  const lookShot = (
    <g>
      <Street t={t} v={vl} />
      <Layer v={vl}>
        <Det t={t} pose="lens" x={470} y={1080} gh={820} mood="shock" lx={1} ly={-0.4} rim="A" />
      </Layer>
      {(() => {
        const [sx, sy] = proj(vl, gx, gy),
          R = 230 * popIn(t, look + 0.15);
        const lp = proj(vl, 933, 435);
        return R > 0 ? (
          <g>
            <path d={`M${sx} ${sy}L${(sx + lp[0]) / 2 + 160} ${lp[1] + 40}`} stroke="#fff" strokeWidth={3} strokeDasharray="6 8" opacity={0.4} />
            <g transform={`translate(${(sx + lp[0]) / 2 + 300} ${lp[1] + 40})`}>
              <clipPath id="mag3">
                <circle r={R} />
              </clipPath>
              <g clipPath="url(#mag3)">
                <rect x={-300} y={-300} width={600} height={600} fill="#0a0e2a" />
                <Glow x={0} y={40} r={140} c="#ffd890" />
                <circle cx={0} cy={40} r={34} fill="#fff4cf" />
                <Leak t={t} x={0} y={40} n={22} up={0.7} len={300} seed={77} r={7} />
                <path d="M-300 210H300" stroke="#3a3a5a" strokeWidth={8} />
              </g>
              <circle r={R} fill="none" stroke="#c9d3e8" strokeWidth={18} />
              <circle r={R + 9} fill="none" stroke={NAVY} strokeWidth={4} />
              {t > wd(3, 'never') && (
                <g opacity={pr(t, wd(3, 'never'), wd(3, 'never') + 0.4)}>
                  <path d="M150 140V-140M118 -100L150 -150L182 -100" stroke="#ffe7a0" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
            </g>
          </g>
        ) : null;
      })()}
    </g>
  );
  // it leaks upwards: high above the city
  const vc = fly(t, [[leaks, 960, 640, 1.15], [LE(3) + 0.6, 960, 380, 1.12]]);
  const city = (
    <g>
      <Place id="cityair" v={vc} d={0.6}>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#3a2a80" opacity={0.45} style={{mixBlendMode: 'multiply'}} />
        <rect x={-100} y={-60} width={2120} height={700} fill="url(#sNightTop)" opacity={0.6} />
        {[...Array(26)].map((_, i) => {
          const x = 60 + rnd(i * 3.3) * 1800,
            y = 360 + rnd(i * 5.1) * 600;
          return [0, 1, 2, 3].map((k) => {
            const q = (t * (0.35 + rnd(i) * 0.25) + k / 4 + rnd(i * 2)) % 1;
            return <Bead key={i + '-' + k} a={[x, y]} b={[x + (rnd(i * 7) - 0.5) * 200, y - 700]} q={q} r={5} />;
          });
        })}
      </Place>
      <SkyGlow o={0.6 + 0.3 * pr(t, leaks, LE(3))} top={0} />
    </g>
  );
  return (
    <g>
      <Paint />
      {t < off ? street : t < look ? offices : t < leaks ? lookShot : city}
      {t > off - 0.1 && t < off + 0.25 && <rect width={1920} height={1080} fill="#ffcf8a" opacity={0.3 * (1 - pr(t, off - 0.1, off + 0.3))} />}
      {t > look - 0.1 && t < look + 0.25 && <rect width={1920} height={1080} fill="#ffcf8a" opacity={0.25 * (1 - pr(t, look - 0.1, look + 0.3))} />}
      {t > leaks - 0.1 && t < leaks + 0.25 && <rect width={1920} height={1080} fill="#ffcf8a" opacity={0.25 * (1 - pr(t, leaks - 0.1, leaks + 0.3))} />}
    </g>
  );
};

/* 4  Up there it hits dust and smoke, and scatters. The whole sky begins to glow. And a faint star against a glowing sky simply disappears. The stars were never taken. They were drowned. */
const GRAINS: [number, number, number][] = [...Array(34)].map((_, i) => [80 + rnd(i * 3.7 + 2) * 1760, 180 + rnd(i * 5.9 + 2) * 640, 8 + rnd(i * 2.2) * 8]);
const MID = GRAINS.findIndex(([x, y]) => x > 800 && x < 1100 && y > 350 && y < 650);
const S4: React.FC<T> = ({t}) => {
  const hits = wd(4, 'hits'),
    whole = wd(4, 'whole') - 0.2,
    faint = wd(4, 'faint') - 0.4,
    gone = wd(4, 'disappears'),
    never = wd(4, 'stars') - 0.3,
    drown = wd(4, 'drowned');
  const v = fly(t, [[L(4) - 0.4, 960, 760, 1.35], [hits, 940, 620, 1.3], [wd(4, 'scatters'), 980, 560, 1.22], [whole, 960, 540, 1.1], [faint, 960, 520, 0.98]]);
  const sky = pr(t, whole, faint - 0.2, eio);
  const haze = (
    <g>
      <Place id="haze" v={v} d={0.5} />
      <Layer v={v}>
        {GRAINS.map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x + sn(t, 7, i * 0.1) * 20} ${y + sn(t, 5, i * 0.2) * 12})`}>
            <path d={`M${-r} 0Q${-r} ${-r} 0 ${-r * 1.1}Q${r * 1.2} ${-r * 0.8} ${r} ${r * 0.2}Q${r * 0.5} ${r * 1.1} ${-r * 0.4} ${r * 0.9}Q${-r * 1.2} ${r * 0.6} ${-r} 0Z`} fill="#a07a62" stroke="#2a1420" strokeWidth={2.5} />
            <circle cx={-r * 0.35} cy={-r * 0.4} r={r * 0.28} fill="#ffcf9a" opacity={0.7} />
          </g>
        ))}
        {/* beads of light come up from the city, hit a grain and fly off in a new direction */}
        {[...Array(60)].map((_, i) => {
          const g = GRAINS[i % GRAINS.length],
            gx = g[0] + sn(t, 7, (i % GRAINS.length) * 0.1) * 20,
            gy = g[1] + sn(t, 5, (i % GRAINS.length) * 0.2) * 12,
            per = 1.6 + rnd(i * 2.3) * 1.2,
            q = (t / per + rnd(i * 4.1)) % 1,
            x0 = gx + (rnd(i * 6.1) - 0.5) * 300,
            a = rnd(i * 7.7 + Math.floor(t / per + rnd(i * 4.1))) * Math.PI * 2;
          const out: [number, number] = [gx + Math.cos(a) * 420, gy + Math.sin(a) * 420];
          return q < 0.5 ? <Bead key={i} a={[x0, 1150]} b={[gx, gy]} q={0.02 + q * 1.9} r={6} /> : (
            <g key={i}>
              {q < 0.58 && <circle cx={gx} cy={gy} r={30 * (1 - (q - 0.5) / 0.08)} fill="none" stroke="#fff1c0" strokeWidth={4} opacity={0.8} />}
              <Bead a={[gx, gy]} b={out} q={(q - 0.5) * 1.9 + 0.02} r={6} c="#ffb070" />
            </g>
          );
        })}
      </Layer>
      <rect width={1920} height={1080} fill="url(#sSkyGlow)" opacity={0.25 + sky * 0.75} style={{mixBlendMode: 'screen'}} transform={`translate(0 ${(1 - sky) * 500})`} />
      <Point t={t} a={wd(4, 'dust')} b={whole} x={proj(v, GRAINS[Math.max(0, MID)][0], GRAINS[Math.max(0, MID)][1])[0]} y={proj(v, GRAINS[Math.max(0, MID)][0], GRAINS[Math.max(0, MID)][1])[1]} dx={-140} dy={-120}>
        dust
      </Point>
      <Point t={t} a={wd(4, 'smoke')} b={whole} x={proj(v, 1500, 640)[0]} y={proj(v, 1500, 640)[1]} dx={120} dy={-140}>
        smoke
      </Point>
    </g>
  );
  // the faint star, and the glow rising round it like water
  const lvl = mix(1250, 330, pr(t, faint + 0.4, gone + 0.2, eio)),
    under = cl((lvl > 560 ? 0 : (560 - lvl) / 200)),
    cv = fly(t, [[faint, 960, 560, 1.25], [gone, 960, 520, 1.12], [never, 960, 500, 1.06]]);
  const star = (
    <g>
      <Place id="haze" v={{cx: 960, cy: 200, z: 1.5}} d={1} />
      <rect width={1920} height={1080} fill="#070a24" opacity={0.55} />
      <Layer v={cv}>
        <Field t={t} n={140} seed={21} glow={0.15 + 0.6 * cl((1100 - lvl) / 700)} />
        {/* a bright star: it stays */}
        <StarGuy t={t} x={1380} y={300} r={70} seed={7} mood={under > 0.5 ? 'worry' : 'calm'} lx={-1} hot={0.6} />
        {/* the faint star: it drowns */}
        <g opacity={1 - under * 0.94}>
          <StarGuy t={t} x={800} y={560 + under * 40} r={66} seed={4} mood={t > wd(4, 'simply') ? 'shock' : 'worry'} lx={0.3} ly={0.6} />
          {t > wd(4, 'against') && (
            <g transform={`translate(${848} ${515 + under * 40}) scale(${1.25 * popIn(t, wd(4, 'against'))})`}>
              <path d="M0 0V-70Q0 -84 14 -84" stroke="#ffcf5a" strokeWidth={10} fill="none" strokeLinecap="round" />
              <rect x={-38} y={-22} width={60} height={34} rx={14} fill="#7fe8ff" fillOpacity={0.35} stroke="#26305e" strokeWidth={5} />
            </g>
          )}
        </g>
        {under > 0.1 &&
          [...Array(8)].map((_, i) => {
            const q = (t * 0.7 + i / 8) % 1;
            return <circle key={i} cx={800 + sn(t, 1.2, i * 0.3) * 20 + (rnd(i) - 0.5) * 40} cy={560 - q * 260} r={6 + rnd(i * 3) * 8} fill="none" stroke="#fff1c0" strokeWidth={3} opacity={(1 - q) * under} />;
          })}
      </Layer>
      {/* the rising glow: soft, with drifting smoke on its surface */}
      <g style={{mixBlendMode: 'screen'}}>
        <defs>
          <linearGradient id="sea4" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ff9a4a" stopOpacity="0" />
            <stop offset=".35" stopColor="#ff9a4a" stopOpacity=".5" />
            <stop offset="1" stopColor="#ffb860" stopOpacity=".8" />
          </linearGradient>
        </defs>
        <rect x={-50} y={lvl - 260} width={2020} height={1400} fill="url(#sea4)" />
        {[...Array(9)].map((_, i) => (
          <path key={i} d={`M${((i * 260 + t * (20 + i * 4)) % 2300) - 300} ${lvl + sn(t, 3, i * 0.2) * 14}q60 -18 120 0t120 0`} stroke="#ffe2b0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.35} />
        ))}
      </g>
    </g>
  );
  const pv = fly(t, [[never, 960, 420, 1.15], [drown + 0.2, 960, 300, 1.05], [LE(4) + 1.2, 960, 260, 1.02]]);
  const ripple = pr(t, drown - 0.1, drown + 0.8);
  const city = (
    <g>
      <Place id="cityair" v={pv} d={0.6}>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#3a2a80" opacity={0.45} style={{mixBlendMode: 'multiply'}} />
        <rect x={-100} y={-60} width={2120} height={1200} fill="url(#sSkyGlow)" opacity={0.85} style={{mixBlendMode: 'screen'}} />
        {/* the stars are still there, under the glow */}
        <Field t={t} n={120} x0={-100} y0={-60} w={2120} h={330} seed={31} o={0.95} />
        <g opacity={0.3 + 0.1 * sn(t, 1.6)} transform={`translate(${sn(t, 2.3) * 6} 0)`}>
          <Field t={t} n={200} x0={-100} y0={160} w={2120} h={320} seed={32} />
        </g>
        {ripple > 0 &&
          [0, 1, 2].map((k) => {
            const q = cl(ripple * 1.4 - k * 0.2);
            return <ellipse key={k} cx={960} cy={250} rx={200 + q * 900} ry={30 + q * 120} fill="none" stroke="#fff1c0" strokeWidth={4 * (1 - q)} opacity={(1 - q) * 0.45} />;
          })}
      </Place>
      <Pop t={t} a={drown} x={960} y={880} s={110} c="#fff1c0" edge="#3a1430">
        DROWNED
      </Pop>
    </g>
  );
  return (
    <g>
      <Paint />
      {t < faint ? haze : t < never ? star : city}
      {[faint, never].map((a, i) => (t > a - 0.1 && t < a + 0.3 ? <rect key={i} width={1920} height={1080} fill="#ffd8a0" opacity={0.3 * (1 - pr(t, a - 0.1, a + 0.3))} /> : null))}
    </g>
  );
};

/* 5  The thief has a name. Light pollution: too much artificial light at night. And look what it walked off with. */
const S5: React.FC<T> = ({t}) => {
  const name = wd(5, 'name'),
    lp = wd(5, 'Light') - 0.1,
    art = wd(5, 'artificial'),
    look = wd(5, 'look') - 0.2,
    walk = wd(5, 'walked');
  const v = fly(t, [[L(5) - 0.4, 900, 560, 1.05], [name, 980, 520, 1.0], [lp, 1330, 380, 1.4], [art, 1350, 360, 1.48], [look, 1360, 400, 1.32], [walk, 1460, 420, 1.35], [LE(5) + 0.6, 1640, 300, 1.9]]);
  const rise = pr(t, L(5) - 0.2, name + 0.3, eo),
    tx = mix(1330, 1560, pr(t, walk - 0.2, LE(5) + 0.6, lin)),
    tip = t > walk - 0.2 ? Math.abs(Math.sin((t - walk) * 6)) * 14 : 0;
  return (
    <g>
      <Paint />
      <Roof t={t} v={v} glow={0.85} stars={0.6} />
      <Layer v={v} d={0.85}>
        <Thief t={t} x={tx} y={1000 + (1 - rise) * 700 - tip} s={0.72} lean={t > walk - 0.2 ? 8 + sn(t, 0.5) * 3 : sn(t, 3) * 2} sack={pr(t, look, walk + 0.3)} o={rise} grin={t > lp ? 1 : 0.4} look={-0.6} shh={pr(t, name - 0.3, name + 0.1) * (1 - pr(t, lp + 0.6, lp + 1))} step={t > walk - 0.2 ? (t - walk) * 6 : 0} />
        {t > art &&
          [...Array(6)].map((_, i) => {
            const a = t * 1.2 + (i * Math.PI) / 3,
              x = tx + Math.cos(a) * 300,
              y = 540 + Math.sin(a) * 90;
            return (
              <g key={i} opacity={pr(t, art, art + 0.5)} transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * Math.sin(a)})`}>
                <Glow x={0} y={-6} r={50} c="#ffd27a" o={0.8} />
                <path d="M-14 6Q-24 -10 -16 -24Q0 -40 16 -24Q24 -10 14 6Z" fill="#fff3c0" stroke="#7a4a10" strokeWidth={3} />
                <rect x={-10} y={6} width={20} height={14} rx={3} fill="#8a96b0" stroke="#3a3a5a" strokeWidth={3} />
              </g>
            );
          })}
      </Layer>
      <Layer v={v}>
        <Det t={t} pose="accuse" x={460} y={1080} gh={720} mood={t > lp ? 'sly' : 'shock'} lx={1} ly={-0.3} rim="A" o={1} />
      </Layer>
      <Pop t={t} a={lp} b={look} x={960} y={170} s={116} c="#ffe2a0" edge="#5a1a2a" r={-3}>
        LIGHT POLLUTION
      </Pop>
      <Pop t={t} a={art} b={look} x={960} y={300} s={56} c="#ffffff" edge="#2a0f2e">
        too much light at night
      </Pop>
    </g>
  );
};

/* Orion's patch of sky, pinned to the caravan painting: pixels per degree and the centre */
const OS = 15,
  ORA = 5.6,
  ODE = -0.5,
  OX = 1250,
  OY = 320;
const op = (d: (typeof ORION)[number]) => radec(d, ORA, ODE, OS, OX, OY);
/** where a point pinned to a painting (Place at depth d) lands on the screen */
const pin = (v: View, d: number, p: P2): P2 => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z,
    cx = 960 + cl((v.cx - 960) * d, -X, X),
    cy = 540 + cl((v.cy - 540) * d, -Y, Y);
  return [960 + (p[0] - cx) * z, 540 + (p[1] - cy) * z];
};
/* 6  Orion, the hunter, a constellation with three stars for a belt. Behind him comes his dog, carrying Sirius, the brightest star in the night sky. */
const S6: React.FC<T> = ({t}) => {
  const a0 = L(6) - 0.3,
    hunter = wd(6, 'hunter'),
    con = wd(6, 'constellation'),
    three = wd(6, 'three'),
    belt = wd(6, 'belt'),
    behind = wd(6, 'Behind') - 0.2,
    dog = wd(6, 'dog'),
    sir = wd(6, 'Sirius'),
    bright = wd(6, 'brightest');
  const v = knock(fly(t, [[a0, 1540, 560, 1.35], [hunter, 1540, 540, 1.5], [three - 0.3, 1540, 450, 1.95], [belt + 0.3, 1540, 460, 2.0], [behind, 1400, 560, 1.6], [dog + 0.4, 900, 760, 1.4], [sir, 880, 770, 1.45], [LE(6) + 0.6, 900, 740, 1.5]]), t, bright, 12);
  const P = ORION.map(op);
  const [bet, bel, ak, , mi, sa, ri, me] = P;
  // each star flies out of the sack (bottom right) to its true place, one after another
  const fly1 = (i: number): [number, number, number] => {
    const s0 = a0 + i * 0.14,
      q = pr(t, s0, s0 + 0.7, eo),
      sx = 1750,
      sy = 900;
    return [mix(sx, P[i][0], q), mix(sy, P[i][1], q) - Math.sin(q * Math.PI) * 180, q];
  };
  const L1 = (a: P2, b: P2, s0: number, c?: string) => <Link a={a} b={b} p={pr(t, s0, s0 + 0.5)} c={c} w={3} />;
  const C = CMA.map((d) => radec(d, ORA, ODE, OS, OX, OY));
  const [sirius, mirzam, muli, adhara, wezen, aludra, furud] = C;
  const dp = pr(t, behind, dog + 0.2, eo);
  const run = sn(t, 0.45) * 5 * (1 - pr(t, sir, sir + 0.3));
  const club = pr(t, con - 0.3, con + 0.3);
  return (
    <g>
      <Paint />
      <Place id="caravan" v={v} d={0.5}>
        <Field t={t} n={420} x0={-100} y0={-60} w={2120} h={820} seed={61} o={0.55} glow={0.3} />
        <MilkyWay t={t} a={[420, 820]} b={[860, -100]} w={200} o={0.45} />
        {/* the hunter, drawn in starlight round the true star positions */}
        <g opacity={pr(t, hunter - 0.3, hunter + 0.6) * 0.9}>
          {L1(bet, bel, hunter - 0.3)}
          {L1(bet, ak, hunter - 0.1)}
          {L1(bel, mi, hunter - 0.1)}
          {L1(ak, sa, hunter + 0.1)}
          {L1(mi, ri, hunter + 0.1)}
          {L1(bet, me, hunter + 0.2)}
          {L1(bel, me, hunter + 0.2)}
          {/* raised club and shield */}
          <path d={`M${bet[0]} ${bet[1]}Q${bet[0] - 30} ${bet[1] - 90} ${bet[0] + 6} ${bet[1] - 150 + sn(t, 1.6) * 5}`} stroke="#ffd27a" strokeWidth={3} fill="none" strokeDasharray="3 8" strokeLinecap="round" opacity={club} />
          <path d={`M${bel[0] + 55} ${bel[1] - 80}Q${bel[0] + 115} ${bel[1] + 10} ${bel[0] + 70} ${bel[1] + 95}`} stroke="#ffd27a" strokeWidth={3} fill="none" strokeDasharray="3 8" strokeLinecap="round" opacity={club} />
        </g>
        {t > belt - 0.1 && <Link a={[ak[0] - 14, ak[1] + 6]} b={[mi[0] + 14, mi[1] - 6]} p={pr(t, belt - 0.1, belt + 0.3)} c="#ffd27a" w={7} />}
        {P.map(([x, y], i) => {
          const [fx, fy, q] = fly1(i),
            d = ORION[i],
            k = [2, 3, 4].indexOf(i),
            flash = k >= 0 ? Math.max(0, 1 - Math.abs(t - (three + k * 0.22)) * 3) : 0;
          return (
            <g key={i}>
              {q < 1 && q > 0 && <path d={`M${fx} ${fy}l${(1750 - fx) * 0.06} ${(900 - fy) * 0.06}`} stroke="#fff1c0" strokeWidth={3} opacity={0.6} strokeLinecap="round" />}
              <StarPt x={q < 1 ? fx : x} y={q < 1 ? fy : y} b={magB(d.m)} c={d.c} t={t} seed={i} s={1.5 + flash * 1.2} o={q > 0 ? 1 : 0} />
              {k >= 0 && t > three + k * 0.22 && (
                <Txt x={x + (k - 1) * 10} y={y + (k === 1 ? 58 : -30)} s={38} c="#ffe2a0" o={pr(t, three + k * 0.22, three + k * 0.22 + 0.2) * (1 - pr(t, behind, behind + 0.4))}>
                  {String(k + 1)}
                </Txt>
              )}
            </g>
          );
        })}
        {/* the dog, Canis Major, bounding in behind him with Sirius on its chest */}
        <g opacity={dp} transform={`translate(${(1 - dp) * -240} ${run})`}>
          {[
            [sirius, muli],
            [sirius, mirzam],
            [sirius, wezen],
            [wezen, adhara],
            [wezen, aludra],
            [adhara, furud],
          ].map(([a, b], i) => (
            <Link key={i} a={a} b={b} p={pr(t, behind + i * 0.1, behind + i * 0.1 + 0.5)} c="#9fdcff" w={3} />
          ))}
          {/* a dog's head in profile, looking towards the hunter, with a floppy ear */}
          <g transform={`translate(${muli[0] + 4} ${muli[1] - 26}) scale(.7)`} stroke="#9fdcff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.9}>
            <path d="M-50 44C-56 10 -44 -24 -24 -34C-4 -44 22 -42 40 -30L84 -22C100 -18 102 -2 88 4L38 14C24 30 6 44 -8 50" />
            <path d={`M-22 -32C-44 -36 -66 -10 -60 ${16 + sn(t, 0.9) * 5}C-50 22 -36 6 -30 -14`} />
            <circle cx={20} cy={-16} r={5} fill="#9fdcff" />
            <circle cx={94} cy={-12} r={7} fill="#9fdcff" />
          </g>
          <path d={`M${aludra[0]} ${aludra[1]}q-40 ${-30 + sn(t, 0.35) * 24} -64 ${-70}`} stroke="#9fdcff" strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.85} />
          {C.map(([x, y], i) => (
            <StarPt key={i} x={x} y={y} b={i === 0 ? 1 : magB(CMA[i].m)} c={CMA[i].c} t={t} seed={20 + i} s={i === 0 ? 2.2 + pr(t, bright, bright + 0.3, back) * 1.2 : 1.4} />
          ))}
        </g>
      </Place>
      <Pop t={t} a={wd(6, 'Orion')} b={con - 0.1} x={960} y={960} s={96} c="#ffe2a0" edge="#0a1236">
        ORION
      </Pop>
      <Pop t={t} a={con} b={behind} x={960} y={960} s={80} c="#ffffff" edge="#0a1236">
        a constellation
      </Pop>
      <Point t={t} a={sir} b={LE(6) + 1} x={pin(v, 0.5, sirius)[0]} y={pin(v, 0.5, sirius)[1]} dx={-240} dy={-90} s={44}>
        Sirius
      </Point>
      <Pop t={t} a={bright} x={960} y={980} s={64} c="#ffffff" edge="#0a1236">
        the brightest star
      </Pop>
    </g>
  );
};
type P2 = [number, number];

/* the Big Dipper over the village, facing north: the true pattern round the pole at sidereal time 12.4 h */
const DS = 17,
  DPX = 1010,
  DPY = 700;
const dpos = (lst: number) => DIPPER.map((d) => polar(d, lst, DS, DPX, DPY));
/* 7  The Big Dipper, or Saptarishi. In one story from central India, four of its stars are a grandmother's cot, and the other three are thieves, creeping away with it. */
const S7: React.FC<T> = ({t}) => {
  const big = wd(7, 'Big'),
    sapt = wd(7, 'Saptarishi'),
    story = wd(7, 'story'),
    four = wd(7, 'four'),
    cot = wd(7, 'cot'),
    three = wd(7, 'three'),
    creep = wd(7, 'creeping');
  const v = fly(t, [[L(7) - 0.4, 1150, 900, 1.35], [big, 1100, 600, 1.2], [sapt, 1090, 420, 1.2], [story, 1090, 200, 1.45], [four, 1060, 100, 1.85], [three, 1120, 100, 1.9], [creep + 0.4, 1200, 120, 1.8], [LE(7) + 0.6, 1160, 200, 1.5]]);
  const D = dpos(12.4);
  const away = pr(t, creep - 0.1, LE(7) + 0.2, eio) * 110 * (1 - pr(t, LE(7) + 0.4, LE(7) + 1.2, eio)),
    sh = (p: [number, number], k = 1): [number, number] => [p[0] + away * k, p[1] - away * 0.12 * k];
  const lines = pr(t, big, big + 0.8),
    story1 = pr(t, four - 0.1, cot, eo) * (1 - pr(t, LE(7) + 0.4, LE(7) + 1.2)),
    thieves = pr(t, three - 0.2, three + 0.3) * (1 - pr(t, LE(7) + 0.4, LE(7) + 1.2));
  const ladle = pr(t, big + 0.1, sapt - 0.2) * (1 - pr(t, sapt, sapt + 0.6));
  const [du, me, ph, mg, al, mz, ak] = D;
  return (
    <g>
      <Paint />
      <Place id="cotnight" v={v} d={0.55}>
        <rect x={-100} y={-60} width={2120} height={520} fill="url(#sNightTop)" opacity={0.55} />
        <Field t={t} n={220} x0={800} y0={-60} w={1220} h={330} seed={71} o={0.6} glow={0.25} />
        {/* the lamp in the doorway breathes; the real cot below glows when the story starts */}
        <Glow x={1532} y={612} r={110 + 8 * sn(t, 0.7)} c="#ffc060" o={0.7} />
        <Glow x={890} y={600} r={260} c="#ffd890" o={0.35 * story1} />
        {/* a ladle drawn round the seven stars, first */}
        <g opacity={ladle * 0.8} fill="none" stroke="#ffd27a" strokeWidth={5} strokeLinecap="round" strokeDasharray="2 10">
          <path d={`M${me[0] - 20} ${me[1] - 10}Q${(me[0] + ph[0]) / 2} ${ph[1] + 70} ${ph[0] + 20} ${ph[1] - 10}L${mg[0] + 10} ${mg[1] + 10}L${du[0] - 10} ${du[1] + 10}Z`} />
          <path d={`M${mg[0]} ${mg[1]}L${al[0]} ${al[1]}L${mz[0]} ${mz[1]}L${ak[0] + 20} ${ak[1]}`} strokeWidth={14} strokeDasharray="none" opacity={0.4} />
        </g>
        {/* the pattern */}
        <g opacity={lines * (1 - story1 * 0.7)}>
          {[[du, me], [me, ph], [ph, mg], [mg, du], [mg, al], [al, mz], [mz, ak]].map(([a, b], i) => (
            <Link key={i} a={i < 4 ? a : sh(a, i === 4 ? 0 : 1)} b={i < 4 ? b : sh(b)} p={pr(t, big + i * 0.1, big + i * 0.1 + 0.4)} w={3} />
          ))}
        </g>
        <StarCot t={t} c={[me, ph, mg, du]} o={story1} p={pr(t, cot - 0.2, cot + 0.4)} />
        {D.map((p, i) => {
          const isThief = i >= 4;
          const q = isThief ? sh(p) : p;
          return isThief && thieves > 0.05 ? (
            <Creeper key={i} t={t} x={q[0]} y={q[1]} r={30} o={thieves} go={t > creep - 0.1 && t < LE(7) + 0.3 ? 1 : 0.2} seed={i} look={1} />
          ) : (
            <StarPt key={i} x={p[0]} y={p[1]} b={magB(DIPPER[i].m) + 0.1} t={t} seed={70 + i} s={1.5} o={isThief ? 1 - thieves : 1} />
          );
        })}
        {/* the creep: little footprints of light behind the thieves */}
        {away > 5 &&
          [0, 1, 2, 3, 4].map((k) => <circle key={k} cx={ak[0] + away - k * 22} cy={ak[1] + 30 - away * 0.12 + (k % 2) * 8} r={3} fill="#ffe2a8" opacity={0.5 * (1 - k / 5)} />)}
      </Place>
      <Pop t={t} a={big} b={sapt - 0.05} x={960} y={950} s={90} c="#ffe2a0" edge="#0a1236">
        BIG DIPPER
      </Pop>
      <Pop t={t} a={sapt} b={story + 0.8} x={960} y={950} s={90} c="#ffffff" edge="#0a1236">
        SAPTARISHI
      </Pop>
      <Point t={t} a={story + 0.2} b={four - 0.2} x={1500} y={760} dx={-60} dy={-160} s={38}>
        central India
      </Point>
    </g>
  );
};

/* the north sky over the dunes: Polaris pinned to the caravan painting */
const PX = 1000,
  PY = 250,
  PS = 19;
/** star trails round the pole: n stars, each drawn as an arc from where it was to where it is now (dH degrees later) */
const Trails: React.FC<{t: number; n: number; dH: number; H0: number; seed?: number; o?: number}> = ({t, n, dH, H0, seed = 0, o = 1}) => (
  <g opacity={o} fill="none" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const r = 60 + Math.pow(rnd(i * 2.1 + seed), 0.8) * 1100,
        a0 = rnd(i * 3.7 + seed) * 360 + H0,
        b = Math.pow(rnd(i * 5.3 + seed), 2.6),
        g0 = (a0 * Math.PI) / 180,
        g1 = ((a0 + dH) * Math.PI) / 180,
        x0 = PX - r * Math.sin(g0),
        y0 = PY - r * Math.cos(g0),
        x1 = PX - r * Math.sin(g1),
        y1 = PY - r * Math.cos(g1);
      if (y1 > 900 && y0 > 900) return null;
      const col = rnd(i * 7.1) < 0.15 ? '#ffd9b0' : rnd(i * 8.3) < 0.2 ? '#bcd4ff' : '#eef4ff';
      return (
        <g key={i}>
          {dH > 0.5 && <path d={`M${x0} ${y0}A${r} ${r} 0 ${dH > 180 ? 1 : 0} 0 ${x1} ${y1}`} stroke={col} strokeWidth={0.8 + b * 2.6} opacity={0.25 + b * 0.5} />}
          <circle cx={x1} cy={y1} r={1 + b * 3.4} fill={col} opacity={0.5 + b * 0.5} />
        </g>
      );
    })}
  </g>
);
/* 8  And the Pole Star, Dhruva Tara, which hardly seems to move at all. It marks the north. Long ago, sailors and caravans crossed the dark by it. */
const S8: React.FC<T> = ({t}) => {
  const pole = wd(8, 'Pole'),
    dh = wd(8, 'Dhruva'),
    move = wd(8, 'move'),
    marks = wd(8, 'marks'),
    north = wd(8, 'north'),
    long = wd(8, 'Long') - 0.2,
    sail = wd(8, 'sailors'),
    car = wd(8, 'caravans');
  const a = L(8) - 0.32;
  // a time-lapse: the sky turns faster and faster, then holds
  const spin = kf(t, [[a, 0], [dh, 20], [move + 0.6, 120], [long, 170], [LE(8) + 1, 200]], lin);
  const v = fly(t, [[a, 1000, 360, 1.25], [dh, 1000, 330, 1.35], [move, 1000, 400, 1.1], [north, 1000, 520, 1.05], [long, 1000, 640, 1.2], [car, 1100, 700, 1.3], [LE(8) + 0.6, 1160, 700, 1.32]]);
  const lst = 13 + spin / 15;
  const D = DIPPER.map((d) => polar(d, lst, PS, PX, PY));
  const camX = mix(-300, 2300, pr(t, long - 0.4, LE(8) + 1.2, lin));
  return (
    <g>
      <Paint />
      <Place id="caravan" v={v} d={0.5}>
        <rect x={-100} y={-60} width={2120} height={800} fill="#020414" opacity={0.25} />
        <clipPath id="sky8">
          <path d="M-100 -60H2020V770C1700 760 1600 690 1450 720C1200 770 900 760 700 720C500 690 400 780 -100 800Z" />
        </clipPath>
        <g clipPath="url(#sky8)">
          <Trails t={t} n={420} dH={spin} H0={0} seed={81} />
          {/* the Big Dipper turning round it, the pointers always aimed at the Pole Star */}
          <Link a={D[1]} b={[mix(D[1][0], PX, 0.92), mix(D[1][1], PY, 0.92)]} p={pr(t, pole, pole + 0.6) * (1 - pr(t, long - 0.4, long))} c="#ffd27a" w={3} o={0.6} />
          {[[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]].map(([i, j], k) => (
            <Link key={k} a={D[i]} b={D[j]} p={1} w={2.5} o={0.55} />
          ))}
          {D.map((p, i) => (
            <StarPt key={i} x={p[0]} y={p[1]} b={0.8} t={t} seed={80 + i} s={1.3} />
          ))}
        </g>
        {/* the Pole Star itself: it stays */}
        <Glow x={PX} y={PY} r={120 + 10 * sn(t, 1.1)} c="#e6f0ff" o={0.8} />
        <StarPt x={PX} y={PY} b={1} t={t} seed={88} s={2.4} />
        {/* north: a line of light from it straight down to the horizon */}
        {t > marks - 0.1 && (
          <g opacity={pr(t, marks - 0.1, marks + 0.3) * (1 - pr(t, long + 0.4, long + 1))}>
            <Link a={[PX, PY + 40]} b={[PX, 740]} p={pr(t, marks - 0.1, north)} c="#fff1c0" w={6} />
            <g transform={`translate(${PX} 760) scale(${popIn(t, north)})`}>
              <circle r={46} fill="#0a1236" stroke="#fff1c0" strokeWidth={6} />
              <Txt x={0} y={18} s={52} c="#fff1c0">
                N
              </Txt>
            </g>
          </g>
        )}
        {/* the caravan crossing the dark by it */}
        <g opacity={pr(t, long - 0.6, long)}>
          {[0, 1, 2, 3].map((i) => (
            <Camel key={i} t={t} x={camX - i * 190} y={830 + i * 6} s={0.62} ph={i * 0.9} lamp={i === 0} />
          ))}
        </g>
      </Place>
      <Point t={t} a={pole} b={dh - 0.05} x={pin(v, 0.5, [PX, PY])[0]} y={pin(v, 0.5, [PX, PY])[1]} dx={260} dy={-30} s={44}>
        Pole Star
      </Point>
      <Point t={t} a={dh} b={long} x={pin(v, 0.5, [PX, PY])[0]} y={pin(v, 0.5, [PX, PY])[1]} dx={290} dy={-30} s={44}>
        Dhruva Tara
      </Point>
      {/* sailors: a small window onto the sea, under the same star */}
      <Inset t={t} a={sail - 0.1} b={car + 0.3} x={330} y={300} r={170} id="sea8" bg="#081230">
        <StarPt x={0} y={-110} b={1} t={t} seed={3} s={1.6} />
        <Link a={[0, -90]} b={[0, 40]} p={1} c="#fff1c0" w={3} o={0.5} />
        <Shimmer8 t={t} />
        <g transform={`translate(${sn(t, 3) * 20} ${40 + sn(t, 1.4) * 5}) rotate(${sn(t, 1.7) * 4})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
          <path d="M-70 0H70L50 30H-50Z" fill="#7a4a2a" />
          <path d="M0 -4V-110L60 -10Z" fill="#f2e6cc" />
          <path d="M-4 -4V-90L-50 -10Z" fill="#e8d8b8" />
        </g>
      </Inset>
    </g>
  );
};
const Shimmer8: React.FC<T> = ({t}) => (
  <g>
    <rect x={-200} y={50} width={400} height={200} fill="#0c2048" />
    {[...Array(10)].map((_, i) => (
      <path key={i} d={`M${-180 + ((i * 47 + t * 30) % 360)} ${70 + (i % 4) * 22}h40`} stroke="#9fc4ff" strokeWidth={3} opacity={0.5} strokeLinecap="round" />
    ))}
  </g>
);

/* 9  But this is the one robbery you can undo with a switch. Point the lamps down. Put out the ones nobody needs. In Ladakh, at Hanle, a whole dark sky reserve does exactly that. */
const SW: [number, number] = [556, 600]; // the switch, on the stone pillar of the street painting
const S9: React.FC<T> = ({t}) => {
  const press = wd(9, 'switch'),
    point = wd(9, 'Point') - 0.1,
    out = wd(9, 'Put') - 0.25,
    ladakh = wd(9, 'Ladakh') - 0.35,
    reserve = wd(9, 'reserve');
  // put the fingertip of the switch pose exactly on the switch
  const gh = 600,
    [fx] = at('switch', 0, 0, gh, HAND.press[0], HAND.press[1]),
    [, fy0] = at('switch', 0, 0, gh, HAND.press[0], HAND.press[1]);
  const reach = pr(t, press - 0.5, press - 0.05, eio) * (1 - pr(t, press + 0.4, press + 0.8));
  const dx = SW[0] - fx - 40 * (1 - reach),
    dy = SW[1] - fy0 + 40 * (1 - reach);
  const on = t > press ? 0 : 1;
  const hood = pr(t, point, point + 0.7, back);
  const v = knock(fly(t, [[L(9) - 0.4, 560, 560, 1.4], [press - 0.3, 480, 600, 1.55], [press + 0.4, 520, 580, 1.5], [point, 800, 420, 1.3], [out, 900, 400, 1.3]]), t, press, 8);
  const street = (
    <g>
      <Street t={t} v={v} hood={hood} leak={1}>
        <Switch x={SW[0]} y={SW[1]} s={0.62} on={on} />
        {t > press && t < press + 0.6 && <circle cx={SW[0]} cy={SW[1]} r={20 + pr(t, press, press + 0.6) * 90} fill="none" stroke="#fff1c0" strokeWidth={6 * (1 - pr(t, press, press + 0.6))} />}
        <Det t={t} pose="switch" x={dx} y={dy} gh={gh} mood={t > press ? 'happy' : 'calm'} rim="A" />
      </Street>
    </g>
  );
  // the lights that nobody needs go out, floor by floor; the glow sinks and the stars come out
  const off = pr(t, out, ladakh - 0.2, lin);
  const vr = fly(t, [[out, 1000, 600, 1.12], [ladakh, 980, 460, 1.04]]);
  const roof = (
    <g>
      <Roof t={t} v={vr} glow={0.8 * (1 - off)} extra={off}>
        <defs>
          <linearGradient id="curtain9" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#050818" stopOpacity="0" />
            <stop offset=".12" stopColor="#050818" stopOpacity=".55" />
            <stop offset=".6" stopColor="#050818" stopOpacity=".55" />
            <stop offset="1" stopColor="#050818" stopOpacity="0" />
          </linearGradient>
        </defs>
        {off > 0 && <rect x={-100} y={0} width={2120} height={120 + off * 1000} fill="url(#curtain9)" />}
      </Roof>
      <Det t={t} pose="gaze" x={1460} y={1090} gh={560} rim="C" o={1} />
    </g>
  );
  const vh = fly(t, [[ladakh, 1100, 420, 1.2], [reserve, 1150, 380, 1.12], [LE(9) + 0.6, 1180, 360, 1.08]]);
  const hanle = (
    <g>
      <Place id="nubra" v={vh} d={0.45}>
        <MilkyWay t={t} a={[200, 700]} b={[1700, -150]} w={330} o={0.95} />
        <Field t={t} n={1200} x0={-100} y0={-60} w={2120} h={560} seed={91} rot={(t - ladakh) * 0.6} cx={960} cy={900} />
        {[[1640, 612, 0.7], [1765, 598, 0.55], [1540, 640, 0.45]].map(([x, y, k], i) => (
          <Dome key={i} x={x} y={y} s={k} slit={pr(t, ladakh + 0.5 + i * 0.3, ladakh + 1 + i * 0.3)} />
        ))}
        {/* a soft red torch: the only light allowed */}
        <Glow x={1700} y={640} r={30 + 4 * sn(t, 0.8)} c="#ff4a3a" o={0.6} />
      </Place>
      <Point t={t} a={wd(9, 'Hanle')} b={LE(9) + 1} x={pin(vh, 0.45, [1660, 560])[0]} y={pin(vh, 0.45, [1660, 560])[1]} dx={-260} dy={-120} s={42}>
        Hanle, Ladakh
      </Point>
      <Pop t={t} a={reserve - 0.2} x={760} y={930} s={96} c="#ffffff" edge="#0a1236">
        DARK SKY RESERVE
      </Pop>
    </g>
  );
  return (
    <g>
      <Paint />
      {t < out ? street : t < ladakh ? roof : hanle}
      {t > out - 0.1 && t < out + 0.25 && <rect width={1920} height={1080} fill="#050818" opacity={1 - pr(t, out - 0.1, out + 0.25)} />}
      {t > ladakh - 0.1 && t < ladakh + 0.3 && <rect width={1920} height={1080} fill="#050818" opacity={1 - pr(t, ladakh - 0.1, ladakh + 0.3)} />}
    </g>
  );
};

/* 10  So tonight, turn off one light. Give your eyes a little time. And watch the thief give back your stars. One. By one. By one. */
const WIN = {x: 236, y: 24, w: 436, h: 660}; // the glass of the study window, in the painting's pixels
const S10: React.FC<T> = ({t}) => {
  const off = wd(10, 'off'),
    give = wd(10, 'Give') - 0.2,
    watch = wd(10, 'watch') - 0.3,
    thief = wd(10, 'thief'),
    back2 = wd(10, 'back'),
    ones = [wd(10, 'one', 2), wd(10, 'one', 3), wd(10, 'one', 4)],
    fin = LE(10) + 0.9;
  const lit = 1 - pr(t, off, off + 0.35);
  const v = fly(t, [[L(10) - 0.4, 1100, 600, 1.3], [off, 1150, 580, 1.4], [off + 0.6, 1050, 560, 1.25], [watch, 600, 420, 1.3], [ones[0], 540, 380, 1.45], [fin, 470, 330, 1.75]]);
  const SWX = 1330,
    SWY = 560,
    gh = 760,
    [fx, fy] = at('switch', 0, 0, gh, HAND.press[0], HAND.press[1]);
  const room = (
    <g>
      <Place id="study" v={v} d={1}>
        <Switch x={SWX} y={SWY} s={0.5} on={t < off ? 1 : 0} />
        {/* the window: the thief outside gives back the stars, one by one */}
        <clipPath id="win10">
          <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} />
        </clipPath>
        <g clipPath="url(#win10)">
          <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="#02040e" opacity={0.35 * (1 - lit)} />
          <Thief t={t} x={420 + pr(t, back2 + 0.6, fin, eio) * 260} y={700} s={0.34} sack={pr(t, thief, back2 + 0.4)} o={pr(t, watch, thief) * (1 - pr(t, ones[2] + 0.3, fin))} grin={0.2} look={0.4} lean={-6} seed={2} />
          <Field t={t} n={90} x0={WIN.x} y0={WIN.y} w={WIN.w} h={360} seed={101} show={pr(t, ones[2] + 0.4, fin + 1.5)} />
          {[[330, 150], [480, 90], [590, 230]].map(([x, y], i) => (
            <g key={i}>
              {t > ones[i] - 0.4 && t < ones[i] && <Bead a={[500, 380]} b={[x, y]} q={pr(t, ones[i] - 0.4, ones[i], eo)} r={5} c="#fff1c0" />}
              {t > ones[i] && <StarPt x={x} y={y} b={1} t={t} seed={i} s={1.6 * popIn(t, ones[i], 0.4)} />}
              {t > ones[i] && t < ones[i] + 0.6 && <circle cx={x} cy={y} r={10 + pr(t, ones[i], ones[i] + 0.6) * 50} fill="none" stroke="#fff1c0" strokeWidth={4 * (1 - pr(t, ones[i], ones[i] + 0.6))} />}
            </g>
          ))}
        </g>
      </Place>
      {/* the room light goes off */}
      <Lit id="study" v={v} d={1} x={proj(v, 1100, 500)[0]} y={proj(v, 1100, 500)[1]} r={1800} on={lit} />
      <rect width={1920} height={1080} fill="#040616" opacity={0.42 * (1 - lit)} />
      <Layer v={v}>
        {t < give + 0.3 && <Det t={t} pose="switch" x={SWX - fx - 10} y={SWY - fy + 8} gh={gh} mood={t > off ? 'happy' : 'calm'} rim={t > off ? 'C' : 'W'} grade={t > off ? 'gNight' : 'gWarm'} />}
        {t > watch - 0.2 && <Det t={t} pose="gaze" x={800} y={1090} gh={720} rim="C" o={pr(t, watch - 0.2, watch + 0.3)} />}
      </Layer>
    </g>
  );
  const adapt = pr(t, give + 0.4, watch - 0.4, eio);
  const eyes = (
    <g>
      <rect width={1920} height={1080} fill="#03040e" />
      <Field t={t} n={80} seed={111} o={adapt * 0.7} glow={0.6 - adapt * 0.5} />
      <BigEye t={t} x={720} y={540} r={150} open={adapt} lx={0.2} />
      <BigEye t={t} x={1200} y={540} r={150} open={adapt} lx={0.2} />
    </g>
  );
  // the end: back on the roof, the city dimmed, and all the stars returned
  const vf = fly(t, [[fin, 960, 620, 1.12], [fin + 3, 960, 420, 1.02], [131, 960, 360, 1.0]]);
  const ending = (
    <g>
      <defs>
        <radialGradient id="recapBg">
          <stop offset="0" stopColor="#050818" stopOpacity=".7" />
          <stop offset="1" stopColor="#050818" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="endDim" x1="0" x2="0" y1="0" y2="1">
          <stop offset=".3" stopColor="#050818" stopOpacity="0" />
          <stop offset=".75" stopColor="#050818" stopOpacity=".4" />
        </linearGradient>
      </defs>
      <Roof t={t} v={vf} glow={0.1} extra={1} dim={0}>
        <MilkyWay t={t} a={[100, 520]} b={[1850, -120]} w={300} o={pr(t, fin + 0.5, fin + 3.5)} />
        <Field t={t} n={700} x0={-100} y0={-60} w={2120} h={460} seed={121} show={pr(t, fin, fin + 3)} />
      </Roof>
      <rect width={1920} height={1080} fill="url(#endDim)" />
      <Layer v={vf}>
        <Det t={t} pose="gaze" x={760} y={1080} gh={640} rim="C" />
      </Layer>
      <ellipse cx={1500} cy={690} rx={420} ry={150} fill="url(#recapBg)" opacity={pr(t, fin + 2.3, fin + 3)} />
      {[['The stars never left.', 0], ['City light drowns them.', 1], ['Switch off. Look up.', 2]].map(([r, i]) => (
        <Txt key={i as number} x={1500} y={620 + (i as number) * 70} s={48} c="#fff3d6" o={pr(t, fin + 2.5 + (i as number) * 0.6, fin + 3.1 + (i as number) * 0.6)}>
          {r as string}
        </Txt>
      ))}
    </g>
  );
  const dark = t > give - 0.15 && t < give + 0.2;
  return (
    <g>
      <Paint />
      {t < give || t > watch ? (t < fin ? room : ending) : eyes}
      {dark && <rect width={1920} height={1080} fill="#03040e" opacity={1 - Math.abs(t - give - 0.02) / 0.18} />}
      {t > watch - 0.15 && t < watch + 0.25 && <rect width={1920} height={1080} fill="#03040e" opacity={1 - pr(t, watch - 0.15, watch + 0.25)} />}
      {t > fin - 0.2 && t < fin + 0.5 && <rect width={1920} height={1080} fill="#fff6dc" opacity={0.55 * (1 - pr(t, fin - 0.2, fin + 0.5))} />}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, k: 'dis'},
  {C: S3, k: 'zoom'},
  {C: S4, k: 'zoom'},
  {C: S5, k: 'dis'},
  {C: S6, k: 'zoom'},
  {C: S7, k: 'zoom'},
  {C: S8, k: 'dis'},
  {C: S9, k: 'zoom'},
  {C: S10, from: ['#0a1236', 960, 540]},
];
