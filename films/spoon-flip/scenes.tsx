// "Who Turned You Upside Down in a Spoon?"  One scene per line of script.txt.
import React from 'react';
import {Cross, Glow, L, LE, Layer, Lit, Motes, Pic, Place, Poof, Rays, Spark, Sparks, Stars, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Angles, Beam, Burst, Card, CORAL, FIST, Ghost, Girl, Glints, GOLDR, INK, Kid, MirrorSide, Paint, RAYC, Reflection, Spoon, SpoonPal, TURQ, Tooth, Truck, at, atX, hit, meet, popIn, surfX, trace, type Mir, type Pose} from './cast';

type T = {t: number};
const lin = (x: number) => x;
const R2D = 180 / Math.PI;

/** streaks across the screen for a fast camera move */
const Whip: React.FC<{t: number; a: number; d?: number; dir?: number}> = ({t, a, d = 0.35, dir = 1}) => {
  const p = (t - a) / d;
  if (p < 0 || p > 1) return null;
  return (
    <g opacity={Math.sin(p * Math.PI)}>
      <rect width={1920} height={1080} fill="#fff6e6" opacity=".35" />
      {[...Array(16)].map((_, i) => (
        <rect key={i} x={dir > 0 ? mix(-900, 2100, p) - rnd(i) * 600 : mix(2100, -900, p) + rnd(i) * 600} y={rnd(i * 3) * 1080} width={700 + rnd(i * 5) * 600} height={8 + rnd(i * 7) * 22} rx={10} fill="#fff" opacity={0.7} />
      ))}
    </g>
  );
};
/** the ray drawings are diagrams, not to scale: they say so */
const NotToScale: React.FC<{o?: number}> = ({o = 1}) => (
  <g opacity={o * 0.85}>
    <rect x={1612} y={1000} width={236} height={44} rx={22} fill="#fff7ea" opacity=".8" />
    <Txt x={1730} y={1031} s={26} c="#6a4a36">
      not to scale
    </Txt>
  </g>
);
/** a soft cream veil that calms a painting so that a drawing on it reads */
const Veil: React.FC<{o: number}> = ({o}) => (o > 0 ? <rect x={-50} y={-50} width={2020} height={1180} fill="#fff7ea" opacity={o} /> : null);
/** a dinner plate on the cloth, in perspective */
const Plate: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cy={r * 0.12} rx={r * 1.04} ry={r * 0.34} fill="#6b3b20" opacity=".18" />
    <ellipse rx={r} ry={r * 0.3} fill="#fffdf8" stroke={INK} strokeWidth={4} />
    <ellipse rx={r * 0.93} ry={r * 0.27} fill="none" stroke="url(#mGold)" strokeWidth={6} />
    <ellipse cy={r * 0.02} rx={r * 0.6} ry={r * 0.17} fill="#f3ece2" />
    <path d={`M${-r * 0.75} ${-r * 0.12}Q${-r * 0.3} ${-r * 0.27} ${r * 0.2} ${-r * 0.24}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
/** the front edge of a white tablecloth, hiding everything below it */
const Cloth: React.FC<{y: number; x0?: number; x1?: number}> = ({y, x0 = -200, x1 = 2120}) => (
  <g>
    <path d={`M${x0} ${y}H${x1}V${y + 600}H${x0}Z`} fill="#f7f0e4" />
    <path d={`M${x0} ${y}H${x1}V${y + 18}H${x0}Z`} fill="#fffdf8" />
    {[...Array(14)].map((_, i) => (
      <path key={i} d={`M${x0 + i * 180 + 60} ${y + 40}Q${x0 + i * 180 + 80} ${y + 200} ${x0 + i * 180 + 50} ${y + 600}`} stroke="#e4d6c2" strokeWidth={10} fill="none" opacity=".7" />
    ))}
    <path d={`M${x0} ${y + 2}H${x1}`} stroke="#c9b79e" strokeWidth={4} />
  </g>
);
/** a lying spoon on a table: drawn upright, then laid flat by squashing it */
const Lying: React.FC<{t: number; id: string; x: number; y: number; s: number; a?: number; glint?: number; place: string; turn?: number}> = ({t, id, x, y, s, a = -80, glint, place, turn = 0}) => (
  <g>
    <ellipse cx={x + s * 1.1} cy={y + s * 0.2} rx={s * 2.2} ry={s * 0.25} fill="#6b3b20" opacity=".16" />
    <g transform={`translate(${x} ${y}) scale(1 .5) translate(${-x} ${-y})`}>
      <Spoon t={t} id={id} x={x} y={y} s={s} a={a} glint={glint} turn={turn} view={(side) => <Reflection t={t} s={s} place={place} inv={side === 'in'} k={0} />} />
    </g>
  </g>
);

/* 0  The most expensive spoon in the city ... And you are upside down. */
const S0: React.FC<T> = ({t}) => {
  const exp = wd(0, 'expensive'),
    plate = wd(0, 'plate'),
    pick = wd(0, 'pick'),
    adm = wd(0, 'admire'),
    and = wd(0, 'And'),
    up = wd(0, 'upside'),
    down = wd(0, 'down');
  const cutB = pick - 0.3,
    cutC = and + 0.05,
    cutD = down + 0.1;
  if (t < cutB) {
    // the spoon on the cloth, a slow rack in
    const v = fly(t, [[0, 960, 600, 1.02], [exp, 900, 700, 1.2], [plate, 980, 780, 1.42], [cutB, 940, 820, 1.6]]);
    const g = pr(t, exp - 0.1, exp + 0.9, lin);
    const tag = sn(t, 2.2) * 6;
    return (
      <g>
        <Paint />
        <Place id="table" v={v} d={1} />
        <Layer v={v}>
          <Plate x={1520} y={915} r={240} />
          <Lying t={t} id="s0a" x={760} y={895} s={130} glint={g * 1.3} place="table" />
          {/* a gold price tag on a ribbon: it is that kind of spoon */}
          <g transform={`translate(1176 932) rotate(${16 + tag})`}>
            <path d="M0 0Q20 30 10 62" stroke="#c0392b" strokeWidth={4} fill="none" />
            <g transform="translate(10 62) rotate(-8)">
              <rect x={-58} y={0} width={116} height={52} rx={10} fill="url(#mGold)" stroke={INK} strokeWidth={4} />
              <circle cx={-44} cy={14} r={5} fill={INK} />
              <Txt x={8} y={37} s={30} c="#5a3a08">
                ₹₹₹₹
              </Txt>
            </g>
          </g>
          <Glints t={t} pts={[[150, 610], [258, 640], [338, 700], [1640, 600], [1800, 640], [1270, 870]]} r={20} />
        </Layer>
        <Motes t={t} n={30} c="#ffe8b8" o={0.55} r={4} />
        <Rays x={2100} y={-100} n={9} c="#ffd9a0" o={0.12} a={sn(t, 20) * 3} />
      </g>
    );
  }
  // the rooftop: she leans over, then picks it up
  const X = 700,
    Y = 1500,
    GH = 1100;
  const [fx, fy] = at('hold', X, Y, GH, FIST[0], FIST[1]);
  const held = t > pick;
  if (t < cutC) {
    const bx = fx,
      by = fy - 64 * 2.25;
    const v = fly(t, [[cutB, 930, 600, 1.02], [adm, 900, 590, 1.1], [cutC, bx, by, 2.7]]);
    return (
      <g>
        <Paint />
        <Place id="rooftop" v={v} d={0.5} />
        <Layer v={v} d={0.5}>
          <Glints t={t} pts={[[210, 60], [440, 175], [860, 160], [1200, 130], [1660, 30]]} r={22} />
        </Layer>
        <Layer v={v}>
          <Girl t={t} id={held ? 'hold' : 'lean'} x={X} y={Y} gh={GH} mood={held ? 'happy2' : 'calm'} lx={held ? 0.7 : 0.6} ly={held ? 0 : 0.7} />
          <Cloth y={905} />
          {!held && <Lying t={t} id="s0b" x={980} y={975} s={46} place="rooftop" />}
          {held && <Spoon t={t} id="s0c" x={bx} y={by} s={64} a={-8} glint={pr(t, adm, adm + 0.7, lin)} view={(side) => <Reflection t={t} s={64} place="rooftop" inv={side === 'in'} k={0.55} />} />}
          <Poof t={t} a={pick} x={fx} y={fy - 20} r={70} n={7} c="#fff4d8" />
        </Layer>
        <Motes t={t} n={24} c="#ffe8b8" o={0.5} />
      </g>
    );
  }
  if (t < cutD) {
    // close on the hollow of the bowl: there she is, upside down
    const z = mix(1, 1.08, pr(t, cutC, cutD, lin)),
      sw = sn(t, 2.4) * 1.5,
      shock = t > up;
    const v = fly(t, [[cutC, fx, fy - 144, 2.7], [cutD, fx, fy - 150, 2.9]]);
    return (
      <g>
        <Paint />
        <Place id="rooftop" v={v} d={0.5} />
        <Veil o={0.25} />
        <g transform={`translate(960 560) scale(${z}) rotate(${sw}) translate(-960 -560)`}>
          <Spoon
            t={t}
            id="s0d"
            x={960}
            y={560}
            s={450}
            a={-4}
            glint={pr(t, up - 0.2, up + 0.6, lin)}
            view={() => <Reflection t={t} s={450} place="rooftop" inv pose={shock ? 'shock' : 'front'} mood={shock ? 'shock' : 'happy2'} k={1.25} dy={-0.15} />}
          />
        </g>
        <Sparks t={t} n={6} x={500} y={150} w={900} h={700} r={22} />
        {shock && (
          <g transform={`translate(1500 260) scale(${popIn(t, up)}) rotate(${sn(t, 0.5) * 6})`}>
            <Txt x={0} y={40} s={170} c={CORAL}>
              ?!
            </Txt>
          </g>
        )}
      </g>
    );
  }
  // she gasps, and the spoon flies out of her hand
  const v = knock(fly(t, [[cutD, 900, 540, 1.25], [LE(0) + 1, 920, 520, 1.35]]), t, cutD, 12);
  const q = pr(t, cutD, cutD + 1.1, lin);
  return (
    <g>
      <Paint />
      <Place id="rooftop" v={v} d={0.5} />
      <Layer v={v}>
        <Girl t={t} id="shock" x={X} y={Y} gh={GH} mood="shock" hop={Math.sin(cl((t - cutD) / 0.4) * Math.PI) * 30} />
        <Cloth y={905} />
        <Spoon t={t} id="s0e" x={fx + q * 700} y={fy - 150 - q * 520 + q * q * 200} s={64} a={-8 + q * 400} turn={q * 1.5} view={(side) => <Reflection t={t} s={64} place="rooftop" inv={side === 'in'} k={0} />} />
      </Layer>
      <Motes t={t} n={24} c="#ffe8b8" o={0.5} />
    </g>
  );
};

/* 1  Turn the spoon over. Now you are the right way up, but tiny. Same spoon. Same face. So who keeps flipping you? */
const S1: React.FC<T> = ({t}) => {
  const over = wd(1, 'over'),
    now = wd(1, 'Now'),
    tiny = wd(1, 'tiny'),
    same1 = wd(1, 'Same'),
    same2 = wd(1, 'Same', 2),
    so = wd(1, 'So'),
    flip = wd(1, 'flipping');
  if (t < so - 0.15) {
    // the spoon turns in the air, then flicks back and forth
    const turn = kf(t, [[L(1) - 0.4, -0.15], [over - 0.1, 0], [over + 0.55, 1], [same1 - 0.05, 1], [same1 + 0.35, 0], [same2 - 0.05, 0], [same2 + 0.35, 1]], eio);
    const v = fly(t, [[L(1) - 0.4, 960, 560, 1.0], [now, 960, 540, 1.05], [tiny - 0.2, 960, 560, 1.12], [tiny + 0.3, 960, 610, 1.9], [same1 - 0.2, 960, 600, 1.7], [same1, 960, 560, 1.05], [so, 960, 560, 1.1]]);
    const out = turn > 0.5,
      bob = sn(t, 2.2) * 10;
    return (
      <g>
        <Paint />
        <Place id="table" v={fly(t, [[L(1), 960, 560, 1.3], [so, 1000, 540, 1.38]])} d={1} />
        <Veil o={0.2} />
        <Layer v={v}>
          <Spoon
            t={t}
            id="s1a"
            x={960}
            y={480 + bob}
            s={340}
            a={sn(t, 3.1) * 3 + (1 - pr(t, L(1) - 0.4, over + 0.6)) * -30}
            turn={turn}
            glint={pr(t, now, now + 0.8, lin)}
            view={(side) =>
              side === 'in' ? (
                <Reflection t={t} s={340} place="rooftop" inv pose="shock" mood="worry" k={1.2} dy={-0.15} />
              ) : (
                <Reflection t={t} s={340} place="rooftop" inv={false} pose={t > tiny ? 'point' : 'front'} mood={t > tiny ? 'happy2' : 'calm'} k={0.36} room={0.75} dy={0.45} />
              )
            }
          />
          {/* a sparkle that is bigger than the tiny girl */}
          {out && t > tiny && t < same1 && <Spark x={1110} y={430} r={60 * popIn(t, tiny) * (0.8 + 0.2 * sn(t, 0.5))} c="#fffbe6" />}
        </Layer>
        <Motes t={t} n={26} c="#fff1c8" o={0.6} />
        <Whip t={t} a={over - 0.05} d={0.5} />
      </g>
    );
  }
  // so who did it? she suspects the spoon; the spoon whistles and looks away
  const v = fly(t, [[so - 0.15, 1000, 600, 1.15], [flip, 1060, 580, 1.25], [LE(1) + 0.8, 1080, 570, 1.32]]);
  const spin = pr(t, flip, flip + 0.55, eio);
  return (
    <g>
      <Paint />
      <Place id="rooftop" v={v} d={0.5} />
      <Layer v={v}>
        <Girl t={t} id="think" x={1500} y={1560} gh={1150} mood="sly" lx={-0.8} />
        <Cloth y={905} />
        <SpoonPal t={t} id="s1b" x={760} y={600 - Math.abs(sn(t, 0.9)) * 10} s={95} mood={t > flip ? 'shock' : 'sly'} lx={t > flip ? 0.6 : -0.7} arms={t > flip ? 'up' : 'down'} turn={spin * 2} />
        {t < flip &&
          [0, 1].map((i) => {
            const q = ((t * 0.8 + i * 0.5) % 1);
            return (
              <Txt key={i} x={640 - q * 60} y={560 - q * 120} s={40 + q * 20} c={INK} o={Math.sin(q * Math.PI)}>
                ♪
              </Txt>
            );
          })}
      </Layer>
      <Card t={t} a={wd(1, 'who')} x={1060} y={210} s={110} c={CORAL} r={-3}>
        WHO?
      </Card>
      <Motes t={t} n={24} c="#ffe8b8" o={0.5} />
    </g>
  );
};

/* 2  Start with a flat mirror. Light leaves your face, hits the glass and bounces off ... upright, and just your size. */
// the side view of the dressing room: she stands on the left, the mirror stands in the middle, her image stands behind it
const MX = 1080,
  FLOOR = 1010,
  GX = 560,
  GH2 = 760;
const S2: React.FC<T> = ({t}) => {
  const flat = wd(2, 'flat'),
    light = wd(2, 'Light'),
    leaves = wd(2, 'leaves'),
    hits = wd(2, 'hits'),
    bounces = wd(2, 'bounces'),
    exactly = wd(2, 'exactly'),
    every = wd(2, 'Every'),
    image = wd(2, 'image'),
    upright = wd(2, 'upright'),
    size = wd(2, 'size'),
    just = wd(2, 'just');
  if (t < light - 0.2) {
    // the dressing room: a real flat mirror on the wall, and a flash across its glass
    const v = fly(t, [[L(2) - 0.4, 640, 560, 1.15], [flat, 900, 520, 1.12], [light - 0.2, 980, 500, 1.3]]);
    const g = pr(t, flat - 0.1, flat + 0.7, lin);
    return (
      <g>
        <Paint />
        <Place id="dressing" v={v} d={1}>
          <clipPath id="glass2">
            <rect x={742} y={170} width={446} height={650} />
          </clipPath>
          <g clipPath="url(#glass2)">
            <rect x={mix(500, 1300, g)} y={100} width={120} height={800} fill="#fff" opacity={0.75 * Math.sin(g * Math.PI)} transform="skewX(-20)" />
          </g>
        </Place>
        <Layer v={v}>
          <Girl t={t} id="think" x={1480} y={1080} gh={900} mood="happy2" lx={-0.8} />
        </Layer>
        <Motes t={t} n={30} c="#fff1c8" o={0.6} />
      </g>
    );
  }
  // side view
  const M: Mir = {vx: MX, ay: 0, k: 0, h: 0};
  const E = at('lean', GX, FLOOR, GH2, 548, 352); // between her eyes
  const top = at('lean', GX, FLOOR, GH2, 440, 30),
    foot = at('lean', GX, FLOOR, GH2, 470, 2060);
  const img = (p: P): P => [2 * MX - p[0], p[1]];
  const mTop = (top[1] + E[1]) / 2 - 150,
    mBot = (foot[1] + E[1]) / 2 + 70;
  const MM: Mir = {...M, ay: (mTop + mBot) / 2, h: (mBot - mTop) / 2};
  // three rays leave her face for three spots on the glass
  const aims = [-125, 70, 215].map((dy) => [MX, E[1] + dy] as P);
  const rays = aims.map((a) => trace(MM, E, [a[0] - E[0], a[1] - E[1]], 560));
  const q = (i: number) => pr(t, leaves + i * 0.15, bounces + 0.5 + i * 0.15, lin);
  const twin = pr(t, image - 0.1, upright, eo);
  const v = fly(t, [
    [light - 0.2, 1000, 560, 1.0],
    [hits, 920, 520, 1.08],
    [exactly - 0.2, 980, rays[0].pts[1][1], 1.15],
    [exactly + 0.4, MX - 60, rays[0].pts[1][1], 2.3],
    [every, MX - 60, rays[0].pts[1][1] + 30, 2.2],
    [every + 0.7, 1080, 560, 1.0],
    [just - 0.3, 1080, 560, 0.96],
    [LE(2) + 0.7, 1080, 560, 1.0],
  ]);
  const rule = pr(t, every, every + 0.5, back);
  const eq = pr(t, just - 0.2, size + 0.2, eio);
  return (
    <g>
      <Paint />
      <Place id="dressing" v={{cx: 1480 + (v.cx - 1000) * 0.3, cy: 560, z: 1.3 + (v.z - 1) * 0.3}} d={1} />
      <Veil o={0.45} />
      <Layer v={v}>
        {/* the floor line, and the mirror on its stand */}
        <ellipse cx={MX + 13} cy={FLOOR + 4} rx={150} ry={16} fill="#6b3b20" opacity=".2" />
        <path d={`M${MX + 13} ${mBot + 20}V${FLOOR - 20}M${MX - 90} ${FLOOR}L${MX + 13} ${FLOOR - 40}L${MX + 116} ${FLOOR}`} stroke="#8a5a2a" strokeWidth={18} strokeLinecap="round" fill="none" />
        <path d={`M${MX + 13} ${mBot + 20}V${FLOOR - 20}`} stroke="#d9a35a" strokeWidth={6} />
        {/* her image behind the glass */}
        <g opacity={0.25 + 0.75 * twin}>
          <Girl t={t} id="lean" x={2 * MX - GX} y={FLOOR} gh={GH2} flip mood={t > upright ? 'happy2' : 'calm'} lx={0.7} shadow={0.15 * twin} o={cl(twin * 1.2)} />
        </g>
        <Girl t={t} id="lean" x={GX} y={FLOOR} gh={GH2} mood={t > upright ? 'happy2' : 'calm'} lx={0.7} />
        {rays.map((r, i) => (
          <Beam key={i} t={t} pts={r.pts} q={q(i)} c={RAYC[i * 3]} w={9} />
        ))}
        {rays.map((r, i) => (
          <Ghost key={i} t={t} a={r.pts[1]} b={img(E)} c={RAYC[i * 3]} q={pr(t, image - 0.4 + i * 0.1, image + 0.4 + i * 0.1)} w={5} />
        ))}
        <Angles p={rays[0].pts[1]} n={rays[0].n} din={[rays[0].pts[1][0] - E[0], rays[0].pts[1][1] - E[1]]} dout={rays[0].r} q={pr(t, exactly - 0.1, wd(2, 'came'), eio) * (1 - pr(t, upright, upright + 0.4))} r={120} />
        <MirrorSide m={MM} w={24} frame t={t} />
        <Burst t={t} x={img(E)[0]} y={img(E)[1]} p={pr(t, image, image + 0.5) * (1 - pr(t, upright + 0.2, upright + 0.8))} r={50} />
        {/* the same height: level lines from her head and her shoes to the image's */}
        {eq > 0 && (
          <g>
            {[top[1] + 8, foot[1] - 4].map((y, i) => (
              <path key={i} d={`M${GX - 120} ${y}H${mix(GX - 120, 2 * MX - GX + 120, eq)}`} stroke={TURQ} strokeWidth={6} strokeDasharray="20 14" strokeLinecap="round" />
            ))}
            {[GX - 210, 2 * MX - GX + 210].map((x, i) => (
              <g key={i} opacity={cl(eq * 2)}>
                <path d={`M${x} ${top[1] + 14}V${foot[1] - 10}`} stroke={TURQ} strokeWidth={10} strokeLinecap="round" />
                <path d={`M${x - 26} ${top[1] + 40}L${x} ${top[1] + 10}L${x + 26} ${top[1] + 40}M${x - 26} ${foot[1] - 36}L${x} ${foot[1] - 6}L${x + 26} ${foot[1] - 36}`} stroke={TURQ} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </g>
            ))}
          </g>
        )}
      </Layer>
      {/* the one rule, on a card */}
      {rule > 0 && t < image + 0.1 && (
        <g transform={`translate(1500 170) scale(${rule * (1 - pr(t, image - 0.25, image + 0.05))}) rotate(${sn(t, 4) * 1})`}>
          <rect x={-250} y={-90} width={500} height={180} rx={40} fill="url(#mCream)" stroke={CORAL} strokeWidth={8} />
          <path d="M-190 40H-30" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <path d="M-110 40L-170 -50M-110 40L-50 -50" stroke={GOLDR} strokeWidth={12} strokeLinecap="round" />
          <path d="M-110 40V-60" stroke={INK} strokeWidth={5} strokeDasharray="10 8" />
          <Txt x={110} y={22} s={64} c="#3a2418">
            in = out
          </Txt>
        </g>
      )}
      <Card t={t} a={size - 0.1} x={960} y={160} s={76} c={TURQ}>
        same size
      </Card>
      <Motes t={t} n={26} c="#fff1c8" o={0.5} />
      <Whip t={t} a={light - 0.35} d={0.4} />
    </g>
  );
};

/* 3  Now bend the mirror. The rule stays the same. But every ray lands on a slightly different slope ... a slightly different direction. */
const S3: React.FC<T> = ({t}) => {
  const bend = wd(3, 'bend'),
    rule = wd(3, 'rule'),
    every = wd(3, 'every'),
    lands = wd(3, 'lands'),
    slope = wd(3, 'slope'),
    every2 = wd(3, 'every', 2),
    bounces = wd(3, 'bounces'),
    dir = wd(3, 'direction');
  const K = 1 / 900,
    b = pr(t, bend - 0.05, bend + 0.75, back),
    wob = t > bend ? Math.sin((t - bend) * 16) * Math.exp(-(t - bend) * 3.2) * 0.25 : 0;
  const M: Mir = {vx: MX, ay: 520, k: K * (b + wob * b), h: 330};
  const hs = [-0.78, -0.52, -0.26, 0, 0.26, 0.52, 0.78].map((f) => M.ay + f * M.h);
  const rays = hs.map((y) => trace(M, [-120, y], [1, 0], 1500));
  const F: P = [MX - 450, M.ay];
  const pick = [0, 1, 2]; // the three rays whose slopes we look at
  const zoomA = every - 0.2,
    zoomB = every2 - 0.1;
  const v = fly(t, [
    [L(3) - 0.4, 1080, 560, 1.0],
    [bend + 0.6, 1000, 540, 1.04],
    [zoomA, 1000, 520, 1.06],
    [lands + 0.3, MX - 80, hs[1], 2.0],
    [slope + 0.6, MX - 80, hs[1] + 40, 2.1],
    [every2 + 0.4, 900, 540, 1.02],
    [dir, 820, 530, 1.1],
    [LE(3) + 0.7, F[0] + 40, F[1], 1.9],
  ]);
  const tq = (i: number) => pr(t, lands + 0.2 + i * 0.35, lands + 0.7 + i * 0.35, eo) * (1 - pr(t, zoomB + 0.4, zoomB + 0.9));
  const out = (i: number) => (t < zoomB ? 1 : 0.35 + 0.65 * pr(t, bounces + i * 0.12, bounces + 0.4 + i * 0.12));
  return (
    <g>
      <Paint />
      <Place id="dressing" v={{cx: 1480 + (v.cx - 1000) * 0.3, cy: 560, z: 1.3 + (v.z - 1) * 0.3}} d={1} />
      <Veil o={0.45} />
      <Layer v={v}>
        {/* morning sun from the window, as parallel rays */}
        <Glow x={-80} y={M.ay} r={520} c="#fff1b0" o={0.8} />
        <ellipse cx={MX + 13} cy={FLOOR + 4} rx={150} ry={16} fill="#6b3b20" opacity=".2" />
        <path d={`M${MX + 13} ${M.ay + M.h + 20}V${FLOOR - 20}M${MX - 90} ${FLOOR}L${MX + 13} ${FLOOR - 40}L${MX + 116} ${FLOOR}`} stroke="#8a5a2a" strokeWidth={18} strokeLinecap="round" fill="none" />
        <Girl t={t} id="think" x={1560} y={FLOOR} gh={700} mood={t > dir ? 'happy2' : t > bend ? 'shock' : 'calm'} lx={-0.8} ly={-0.2} />
        {rays.map((r, i) => (
          <Beam key={i} t={t} pts={r.pts} q={pr(t, L(3) - 0.3 + i * 0.05, L(3) + 0.8 + i * 0.05, lin)} c={RAYC[i]} w={8} o={out(i)} />
        ))}
        <MirrorSide m={M} w={24} frame t={t} />
        {pick.map((i) => {
          const r = rays[i],
            p = r.pts[1],
            q = tq(i),
            tg: P = [-r.n[1], r.n[0]];
          return q > 0 ? (
            <g key={i}>
              <path d={`M${p[0] - tg[0] * 90 * q} ${p[1] - tg[1] * 90 * q}L${p[0] + tg[0] * 90 * q} ${p[1] + tg[1] * 90 * q}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" />
              <path d={`M${p[0] - tg[0] * 90 * q} ${p[1] - tg[1] * 90 * q}L${p[0] + tg[0] * 90 * q} ${p[1] + tg[1] * 90 * q}`} stroke={TURQ} strokeWidth={7} strokeLinecap="round" />
              <Angles p={p} n={r.n} din={[1, 0]} dout={r.r} q={q} r={52} w={3.5} />
            </g>
          ) : null;
        })}
        <Burst t={t} x={F[0]} y={F[1]} p={pr(t, dir, dir + 0.6) * 0.6} r={60} />
      </Layer>
      <Card t={t} a={rule} b={every - 0.1} x={1480} y={170} s={64} c={GOLDR}>
        in = out
      </Card>
      <NotToScale />
      <Card t={t} a={slope - 0.2} b={every2 + 0.2} x={960} y={150} s={64} c={TURQ}>
        a different slope
      </Card>
      <Motes t={t} n={26} c="#fff1c8" o={0.5} />
    </g>
  );
};

/* 4  The inside of a spoon curves inwards, like a cave. That makes it a concave mirror. It tips the rays towards each other, until they meet. And then they cross. */
const CAVE: Mir = {vx: 1560, ay: 520, k: 1 / 800, h: 380};
const S4: React.FC<T> = ({t}) => {
  const inside = wd(4, 'inside'),
    curves = wd(4, 'curves'),
    cave = wd(4, 'cave'),
    concave = wd(4, 'concave'),
    tips = wd(4, 'tips'),
    meetT = wd(4, 'meet'),
    cross = wd(4, 'cross');
  const X = 700,
    Y = 1500,
    GH = 1100;
  const [fx, fy] = at('hold', X, Y, GH, FIST[0], FIST[1]),
    bx = fx,
    by = fy - 64 * 2.25;
  if (t < cave - 0.1) {
    // her spoon, side on: the hollow side curves in
    const turn = kf(t, [[inside, 0], [curves, 0.5], [curves + 0.9, 0.5], [cave - 0.5, 0]]);
    const v = fly(t, [[L(4) - 0.4, 900, 560, 1.1], [inside, bx, by + 40, 2.2], [curves + 0.3, bx, by, 3.0], [cave - 0.6, bx, by, 3.2], [cave - 0.1, bx, by, 9]]);
    const arrow = pr(t, curves - 0.2, curves + 0.3) * (1 - pr(t, cave - 0.6, cave - 0.4));
    return (
      <g>
        <Paint />
        <Place id="rooftop" v={v} d={0.5} />
        <Layer v={v}>
          <Girl t={t} id="hold" x={X} y={Y} gh={GH} mood="happy2" lx={0.8} />
          <Cloth y={905} />
          <Spoon t={t} id="s4a" x={bx} y={by} s={64} a={-8} turn={turn} view={(side) => <Reflection t={t} s={64} place="rooftop" inv={side === 'in'} pose="front" mood="calm" k={0.55} />} />
          {arrow > 0 && (
            <g transform={`translate(${bx} ${by}) rotate(-8)`}>
              <path d={`M${-34} ${-56}Q${-6} 0 ${-34} ${56}`} stroke={CORAL} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={`${arrow * 140} 200`} />
              <path d={`M${-34} ${56}l-14 -4M${-34} ${56}l4 -14`} stroke={CORAL} strokeWidth={7} strokeLinecap="round" opacity={arrow > 0.9 ? 1 : 0} />
            </g>
          )}
        </Layer>
        <Motes t={t} n={24} c="#ffe8b8" o={0.5} />
      </g>
    );
  }
  // inside the spoon: a silver cave
  const sec = tips - 0.3;
  const v = fly(t, [[cave - 0.1, 960, 700, 1.6], [cave + 0.6, 960, 640, 1.15], [concave + 0.4, 960, 600, 1.05], [sec, 1100, 560, 1.0], [meetT - 0.2, 1160, 540, 1.05], [meetT + 0.3, 1180, 530, 1.5], [cross, 1000, 530, 1.15], [LE(4) + 0.6, 980, 540, 1.1]]);
  const F: P = [CAVE.vx - 400, CAVE.ay];
  const hs = [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6].map((f) => CAVE.ay + f * CAVE.h);
  const rays = hs.map((y) => trace(CAVE, [-160, y], [1, 0], 1500));
  const show = pr(t, sec, sec + 0.4);
  const gx = t < sec ? 960 : mix(960, 1250, pr(t, sec, sec + 0.6)),
    gh = t < sec ? 360 : mix(360, 240, pr(t, sec, sec + 0.6));
  return (
    <g>
      <Paint />
      <Place id="cave" v={v} d={0.6} />
      <Layer v={v} d={0.6}>
        <Sparks t={t} n={10} x={100} y={80} w={1700} h={700} r={20} />
      </Layer>
      <Layer v={v}>
        {show > 0 && (
          <g opacity={show}>
            <path d={`M-200 ${CAVE.ay}H${CAVE.vx}`} stroke="#ffffff" strokeWidth={4} strokeDasharray="14 14" opacity=".6" />
            {rays.map((r, i) => {
              const seg1 = pr(t, tips - 0.2 + i * 0.04, meetT, lin);
              const L0 = Math.hypot(r.pts[1][0] - r.pts[0][0], 0),
                L1 = Math.hypot(F[0] - r.pts[1][0], F[1] - r.pts[1][1]);
              const tot = L0 + 1500,
                q = t < meetT ? (seg1 * (L0 + L1)) / tot : mix((L0 + L1) / tot, 1, pr(t, meetT + 0.3, cross + 0.6, lin));
              return <Beam key={i} t={t} pts={r.pts} q={q} c={RAYC[i]} w={9} />;
            })}
            <MirrorSide m={CAVE} w={30} t={t} />
          </g>
        )}
        <Poof t={t} a={cave + 0.35} x={gx} y={1012} r={120} n={9} c="#ffffff" />
        <Girl t={t} id="front" x={gx} y={1012} hop={(1 - pr(t, cave - 0.1, cave + 0.35, (x) => x * x)) * 900} gh={gh} mood={t > meetT ? 'happy2' : t > cave + 0.4 ? 'shock' : 'calm'} lx={Math.max(-0.8, Math.min(0.8, sn(t, 2.4) * 0.8))} />
        <Burst t={t} x={F[0]} y={F[1]} p={pr(t, meetT - 0.05, meetT + 0.5)} r={90} />
      </Layer>
      <NotToScale o={pr(t, sec, sec + 0.4)} />
      {t > concave - 0.1 && t < tips && (
        <g transform={`translate(960 210) scale(${popIn(t, concave - 0.1)}) rotate(${sn(t, 4) * 1})`}>
          <rect x={-330} y={-80} width={660} height={160} rx={40} fill="url(#mCream)" stroke={CORAL} strokeWidth={9} />
          <text x={0} y={36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={104} fill="#3a2418">
            con<tspan fill={CORAL}>cave</tspan>
          </text>
        </g>
      )}
      <Motes t={t} n={30} c="#ffffff" o={0.55} />
    </g>
  );
};

/* 5  That crossing is the whole trick. Light from your forehead lands at the bottom ... the image came out inverted. */
const SEC: Mir = {vx: 1640, ay: 620, k: 1 / 1000, h: 370};
const OX = 300,
  OY = 1000,
  OGH = 640;
const sec5 = () => {
  const f0 = at('front', OX, OY, OGH, 354, 262),
    c0 = at('front', OX, OY, OGH, 354, 470),
    fore: P = [f0[0] + 70, f0[1]],
    chin: P = [c0[0] + 60, c0[1]];
  const u = SEC.vx - OX,
    f = 500,
    vI = (u * f) / (u - f),
    ix = SEC.vx - vI;
  const g = trace(SEC, fore, [1, 0], 1400),
    c = trace(SEC, chin, [1, 0], 1400);
  const gL = atX(g, ix),
    cL = atX(c, ix);
  const F: P = [SEC.vx - f, SEC.ay];
  // the second ray from each point goes through the focus and comes back level
  const g2 = trace(SEC, fore, [F[0] - fore[0], F[1] - fore[1]], 1400),
    c2 = trace(SEC, chin, [F[0] - chin[0], F[1] - chin[1]], 1400);
  const mm = (gL[1] - cL[1]) / (chin[1] - fore[1]);
  return {fore, chin, ix, g, c, g2, c2, gL, cL, F, mm};
};
const cutAt = (h: {pts: P[]}, x: number): P[] => {
  const [a, b, e] = h.pts,
    k = (x - b[0]) / (e[0] - b[0]);
  return [a, b, [mix(b[0], e[0], k), mix(b[1], e[1], k)]];
};
const S5: React.FC<T> = ({t}) => {
  const trick = wd(5, 'trick'),
    light1 = wd(5, 'Light'),
    bottom = wd(5, 'bottom'),
    light2 = wd(5, 'Light', 2),
    top = wd(5, 'top'),
    nobody = wd(5, 'Nobody'),
    swapped = wd(5, 'swapped'),
    image = wd(5, 'image'),
    inverted = wd(5, 'inverted');
  const S = sec5();
  const gp = cutAt(S.g, S.ix),
    cp = cutAt(S.c, S.ix);
  const qg = pr(t, light1 + 0.2, bottom, lin),
    qc = pr(t, light2 + 0.1, top, lin);
  const ride = (pts: P[], q: number): P => {
    const pp = pts.slice();
    const lens = [Math.hypot(pp[1][0] - pp[0][0], pp[1][1] - pp[0][1]), Math.hypot(pp[2][0] - pp[1][0], pp[2][1] - pp[1][1])];
    let d = q * (lens[0] + lens[1]);
    if (d < lens[0]) return [mix(pp[0][0], pp[1][0], d / lens[0]), mix(pp[0][1], pp[1][1], d / lens[0])];
    d -= lens[0];
    return [mix(pp[1][0], pp[2][0], d / lens[1]), mix(pp[1][1], pp[2][1], d / lens[1])];
  };
  const [gx, gy] = ride(gp, qg),
    [cx, cy] = ride(cp, qc);
  const v = fly(t, [
    [L(5) - 0.4, S.F[0], S.F[1], 1.9],
    [trick, S.F[0] - 40, S.F[1], 1.8],
    [light1, 960, 600, 1.0],
    [wd(5, 'forehead'), 900, 600, 1.02],
    [bottom - 0.1, 1150, 640, 1.25],
    [light2, 900, 600, 1.05],
    [top - 0.1, 1150, 600, 1.3],
    [nobody, 1000, 580, 1.02],
    [swapped + 0.3, S.ix + 60, 600, 1.35],
    [LE(5) + 0.7, S.ix - 40, 600, 1.15],
  ]);
  const imgO = pr(t, swapped - 0.2, image, eo);
  const faint = 0.35 + 0.65 * pr(t, light1 - 0.4, light1);
  return (
    <g>
      <Paint />
      <Place id="cave" v={v} d={0.6} />
      <Veil o={0.12} />
      <Layer v={v}>
        <path d={`M-300 ${SEC.ay}H${SEC.vx}`} stroke="#ffffff" strokeWidth={4} strokeDasharray="14 14" opacity=".6" />
        <Girl t={t} id="front" x={OX} y={OY} gh={OGH} mood={t > swapped ? 'happy2' : t > nobody ? 'happy' : 'calm'} lx={0.6} shadow={0.25} />
        {/* the inverted image, painted by the landing light */}
        {imgO > 0 && (
          <g opacity={imgO}>
            <Glow x={S.ix} y={(S.gL[1] + 420) / 2 + 40} r={300} c="#fff3c0" o={0.6 * imgO} />
            <g transform={`translate(${S.ix} ${S.gL[1]}) scale(${S.mm} ${-S.mm}) translate(${-OX} ${-S.fore[1]})`}>
              <Kid t={t} id="front" x={OX} y={OY} gh={OGH} mood={t > swapped ? 'happy2' : 'happy'} lx={0.6} />
            </g>
          </g>
        )}
        <Beam t={t} pts={gp} q={t < light1 ? 1 : Math.max(qg, 0.001)} c={GOLDR} w={10} o={t < light1 ? faint : 1} />
        <Beam t={t} pts={cp} q={t < light1 ? 1 : t < light2 ? 0 : Math.max(qc, 0.001)} c={CORAL} w={10} o={t < light1 ? faint : 1} />
        {/* second rays through the focus, once the image forms */}
        <Beam t={t} pts={cutAt(S.g2, S.ix)} q={pr(t, swapped - 0.3, image, lin)} c={GOLDR} w={6} o={0.8} beads={false} />
        <Beam t={t} pts={cutAt(S.c2, S.ix)} q={pr(t, swapped - 0.2, image + 0.1, lin)} c={CORAL} w={6} o={0.8} beads={false} />
        <MirrorSide m={SEC} w={30} t={t} />
        <Burst t={t} x={S.F[0]} y={S.F[1]} p={1 - pr(t, light1, light1 + 0.5)} r={70} />
        <Spark x={S.F[0]} y={S.F[1]} r={26 + 4 * sn(t, 0.6)} c="#fffbe6" />
        {qg > 0 && <Burst t={t} x={S.gL[0]} y={S.gL[1]} p={pr(t, bottom - 0.05, bottom + 0.4) * (1 - pr(t, swapped, swapped + 0.4))} r={44} c="#ffe08a" />}
        {qc > 0 && <Burst t={t} x={S.cL[0]} y={S.cL[1]} p={pr(t, top - 0.05, top + 0.4) * (1 - pr(t, swapped, swapped + 0.4))} r={44} c="#ffb8a8" />}
        {qg > 0 && qg < 1 && <Glow x={gx} y={gy} r={60} c="#fff3b0" />}
        {qc > 0 && qc < 1 && <Glow x={cx} y={cy} r={60} c="#ffd0c0" />}
      </Layer>
      <NotToScale />
      {/* the spoon: not me! */}
      {t > nobody - 0.1 && t < swapped + 0.6 && (
        <g transform={`translate(1240 ${190 + (1 - popIn(t, nobody - 0.1)) * 500 + pr(t, swapped, swapped + 0.6, ei) * 700})`}>
          <SpoonPal t={t} id="s5p" x={0} y={0} s={70} mood="worry" lx={sn(t, 0.5) * 0.8} arms="up" a={sn(t, 0.5) * 8} />
        </g>
      )}
      <Cross t={t} a={nobody + 0.3} b={swapped} x={1400} y={120} s={42} />
      <Card t={t} a={inverted - 0.1} x={760} y={170} s={84} c={CORAL} r={-2}>
        INVERTED
      </Card>
      <Motes t={t} n={26} c="#ffffff" o={0.5} />
    </g>
  );
};

/* 6  Now bring a concave mirror very, very close ... That is how a dentist gets such a good look at your teeth. */
const TH = 160;
/** the tooth on the axis at x: where its image is, by the two rays from its top */
const toothImage = (tx: number) => {
  const T: P = [tx, SEC.ay - TH],
    F: P = [SEC.vx - 500, SEC.ay];
  const d2: P = [SEC.vx - T[0], SEC.ay - T[1]]; // the ray to the middle of the mirror comes back mirrored about the axis
  const h1 = hit(SEC, T, [1, 0])!,
    h2 = hit(SEC, T, d2)!;
  const I = meet(h1.p, h1.r, h2.p, h2.r);
  return {T, F, h1, h2, I, m: (SEC.ay - I[1]) / TH, real: I[0] < SEC.vx};
};
const S6: React.FC<T> = ({t}) => {
  const bring = wd(6, 'bring'),
    close = wd(6, 'close'),
    closer = wd(6, 'Closer'),
    meetT = wd(6, 'meet'),
    flips = wd(6, 'flips'),
    upright = wd(6, 'upright'),
    enorm = wd(6, 'enormous'),
    that = wd(6, 'That'),
    dentist = wd(6, 'dentist'),
    teeth = wd(6, 'teeth');
  if (t < that - 0.25) {
    const tx = kf(t, [[L(6) - 0.3, 560], [bring, 600], [close, 1000], [closer, 1050], [meetT, 1180], [flips, 1262], [enorm, 1350], [that, 1360]]);
    const S = toothImage(tx);
    const show = Math.abs(S.m) < 4.2 && S.I[0] > -600 ? cl((4.2 - Math.abs(S.m)) / 0.8) : 0;
    const v = fly(t, [[L(6) - 0.4, 1000, 560, 1.0], [close, 900, 560, 0.92], [closer, 1150, 560, 1.15], [meetT + 0.2, 1200, 560, 1.25], [flips - 0.2, 1500, 520, 0.8], [enorm + 0.4, 1580, 500, 0.74], [that, 1600, 500, 0.76]]);
    const r1: P[] = [S.T, S.h1.p, S.real ? S.I : [S.h1.p[0] + S.h1.r[0] * 700, S.h1.p[1] + S.h1.r[1] * 700]],
      r2: P[] = [S.T, S.h2.p, S.real ? S.I : [S.h2.p[0] + S.h2.r[0] * 700, S.h2.p[1] + S.h2.r[1] * 700]];
    const rq = pr(t, bring, bring + 0.8, lin);
    return (
      <g>
        <Paint />
        <Place id="cave" v={v} d={0.6} />
        <Veil o={0.12} />
        <Layer v={v}>
          <path d={`M-600 ${SEC.ay}H2800`} stroke="#ffffff" strokeWidth={4} strokeDasharray="14 14" opacity=".6" />
          {/* where the rays meet: a star on the axis */}
          <Glow x={S.F[0]} y={S.F[1]} r={110} c="#fff3b0" o={0.7} />
          <Spark x={S.F[0]} y={S.F[1]} r={34 + 5 * sn(t, 0.6)} c="#fffbe6" />
          <Card t={t} a={closer - 0.1} b={flips} x={S.F[0]} y={S.F[1] + 150} s={44} c={GOLDR}>
            rays meet here
          </Card>
          {show > 0 && (
            <g opacity={show * (S.real ? 1 : 0.85)}>
              <Glow x={S.I[0]} y={(S.I[1] + SEC.ay) / 2} r={Math.abs(S.m) * 120 + 60} c={S.real ? '#fff3c0' : '#d8f3ff'} o={0.5} />
              <Tooth t={t} x={S.I[0]} y={SEC.ay} h={Math.abs(S.m) * TH} inv={S.m < 0} mood={S.m > 0 ? 'laugh' : 'worry'} />
            </g>
          )}
          <Beam t={t} pts={r1} q={rq} c={GOLDR} w={8} />
          <Beam t={t} pts={r2} q={rq} c={TURQ} w={8} />
          {!S.real && show > 0 && (
            <g>
              <Ghost t={t} a={S.h1.p} b={S.I} c={GOLDR} q={show} w={5} />
              <Ghost t={t} a={S.h2.p} b={S.I} c={TURQ} q={show} w={5} />
            </g>
          )}
          <Tooth t={t} x={tx} y={SEC.ay} h={TH} mood={t > flips ? 'happy2' : t > closer ? 'sly' : 'calm'} lx={0.8} />
          <MirrorSide m={SEC} w={30} t={t} />
        </Layer>
        <NotToScale />
        <Card t={t} a={upright - 0.1} b={that - 0.3} x={960} y={150} s={70} c={TURQ}>
          upright and BIG
        </Card>
        <Motes t={t} n={26} c="#ffffff" o={0.5} />
        <Whip t={t} a={flips - 0.35} d={0.45} />
      </g>
    );
  }
  // the clinic: a little round concave mirror, and one enormous clean tooth in it
  const v = fly(t, [[that - 0.25, 900, 560, 1.0], [dentist, 960, 540, 1.06], [teeth, 1000, 520, 1.14], [LE(6) + 0.7, 1010, 520, 1.16]]);
  const p = pr(t, that - 0.2, dentist + 0.3, eo),
    mx = mix(1700, 1180, p),
    my = mix(1000, 470, p),
    mr = mix(90, 300, p);
  return (
    <g>
      <Paint />
      <Place id="clinic" v={v} d={0.5} />
      <Layer v={v} d={0.5}>
        <Rays x={700} y={-100} n={7} c="#fff4cc" o={0.16} a={sn(t, 12) * 2} />
      </Layer>
      <Layer v={v}>
        <Girl t={t} id="point" x={430} y={1060} gh={760} mood="laugh" />
        {/* the dental mirror on its steel handle */}
        <g transform={`rotate(${-28 + sn(t, 2.6) * 2} ${mx} ${my})`}>
          <path d={`M${mx} ${my + mr}L${mx + mr * 0.12} ${my + mr * 4}`} stroke={INK} strokeWidth={mr * 0.17} strokeLinecap="round" />
          <path d={`M${mx} ${my + mr}L${mx + mr * 0.12} ${my + mr * 4}`} stroke="url(#mBar)" strokeWidth={mr * 0.12} strokeLinecap="round" />
          <circle cx={mx} cy={my} r={mr * 1.09} fill="url(#mBar)" stroke={INK} strokeWidth={6} />
          <clipPath id="dent6">
            <circle cx={mx} cy={my} r={mr} />
          </clipPath>
          <g clipPath="url(#dent6)">
            <g transform={`rotate(${28 - sn(t, 2.6) * 2} ${mx} ${my})`}>
            <rect x={mx - mr} y={my - mr} width={mr * 2} height={mr * 2} fill="#ffe1e6" />
            <ellipse cx={mx} cy={my + mr * 0.95} rx={mr * 1.2} ry={mr * 0.45} fill="#e8798c" />
            <Tooth t={t} x={mx} y={my + mr * 0.9} h={mr * 1.45} mood={t > teeth - 0.2 ? 'laugh' : 'happy2'} shine={pr(t, teeth - 0.3, teeth + 0.2)} />
            </g>
            <circle cx={mx} cy={my} r={mr} fill="url(#mVig)" />
            <path d={`M${mx - mr * 0.7} ${my - mr * 0.4}A${mr * 0.8} ${mr * 0.8} 0 0 1 ${mx - mr * 0.2} ${my - mr * 0.78}`} stroke="#fff" strokeWidth={mr * 0.07} fill="none" strokeLinecap="round" opacity=".8" />
          </g>
        </g>
      </Layer>
      <Sparks t={t} n={6} x={mx - 300} y={my - 300} w={600} h={600} r={24} />
      <Motes t={t} n={24} c="#fff6d8" o={0.55} />
    </g>
  );
};

/* 7  The back of the spoon bulges outwards. That is a convex mirror ... squeeze in more of the room. */
const CVX: Mir = {vx: 1250, ay: 560, k: -1 / 700, h: 330};
const S7: React.FC<T> = ({t}) => {
  const back7 = wd(7, 'back'),
    bulges = wd(7, 'bulges'),
    convex = wd(7, 'convex'),
    spreads = wd(7, 'spreads'),
    never = wd(7, 'never'),
    cannot = wd(7, 'cannot'),
    shrink = wd(7, 'shrink'),
    squeeze = wd(7, 'squeeze'),
    room = wd(7, 'room');
  const X = 720,
    Y = 1500,
    GH = 1100;
  const [fx, fy] = at('hold', X, Y, GH, FIST[0], FIST[1]),
    bx = fx,
    by = fy - 64 * 2.25;
  if (t < spreads - 0.3) {
    const turn = pr(t, back7 - 0.1, back7 + 0.6, eio);
    const close = t > bulges - 0.1;
    if (!close) {
      const v = fly(t, [[L(7) - 0.4, 900, 560, 1.05], [bulges - 0.1, bx, by, 2.4]]);
      return (
        <g>
          <Paint />
          <Place id="lobby" v={v} d={0.5} />
          <Layer v={v}>
            <Girl t={t} id="hold" x={X} y={Y} gh={GH} mood="happy2" lx={0.8} />
            <Spoon t={t} id="s7a" x={bx} y={by} s={64} a={-8} turn={turn} view={(side) => <Reflection t={t} s={64} place="lobby" inv={side === 'in'} pose="front" k={side === 'in' ? 0.55 : 0.3} room={side === 'in' ? 1 : 0.6} />} />
          </Layer>
          <Motes t={t} n={24} c="#fff6d8" o={0.55} />
        </g>
      );
    }
    const v = fly(t, [[bulges - 0.1, bx, by - 40, 2.6], [convex, bx, by - 40, 2.8], [spreads, bx, by - 40, 2.9]]);
    const bulge = pr(t, bulges, bulges + 0.5) * (1 - pr(t, convex - 0.4, convex));
    return (
      <g>
        <Paint />
        <Place id="lobby" v={v} d={0.5} />
        <Veil o={0.2} />
        <g transform={`translate(960 540) scale(${1 + 0.06 * bulge}) translate(-960 -540)`}>
          <Spoon t={t} id="s7b" x={960} y={540} s={420} a={-4} turn={1} view={() => <Reflection t={t} s={420} place="lobby" inv={false} pose="front" mood="happy" k={0.42} room={0.62} dy={0.38} />} />
        </g>
        {bulge > 0 &&
          [-1, 1].map((d) => (
            <path key={d} d={`M${960 + d * 330} 300Q${960 + d * 420} 540 ${960 + d * 330} 780`} stroke={TURQ} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray={`${bulge * 520} 900`} />
          ))}
        <Card t={t} a={convex - 0.1} x={1500} y={190} s={84} c={TURQ} r={3}>
          convex
        </Card>
        <Motes t={t} n={24} c="#fff6d8" o={0.55} />
      </g>
    );
  }
  if (t < cannot - 0.3) {
    // the rays spread like a fountain and never meet
    const hs = [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6].map((f) => CVX.ay + f * CVX.h);
    const rays = hs.map((y) => trace(CVX, [-160, y], [1, 0], 1200));
    const FB = CVX.vx + 350;
    const v = fly(t, [[spreads - 0.3, 1000, 560, 1.05], [never, 980, 560, 1.0], [cannot, 1060, 560, 1.06]]);
    return (
      <g>
        <Paint />
        <Place id="lobby" v={v} d={0.6} />
        <Veil o={0.25} />
        <Layer v={v}>
          <path d={`M-200 ${CVX.ay}H2100`} stroke={INK} strokeWidth={3} strokeDasharray="14 14" opacity=".35" />
          {rays.map((r, i) => (
            <g key={i}>
              <Beam t={t} pts={r.pts} q={pr(t, spreads - 0.2 + i * 0.05, never + 0.2 + i * 0.05, lin)} c={RAYC[i]} w={9} />
              <Ghost t={t} a={r.pts[1]} b={[FB, r.pts[1][1] - (r.r[1] / r.r[0]) * (FB - r.pts[1][0])]} c={RAYC[i]} q={pr(t, never + 0.3, never + 1.0)} w={4} />
            </g>
          ))}
          <MirrorSide m={{...CVX}} w={30} t={t} />
          <Girl t={t} id="point" x={1650} y={1012} gh={420} mood={t > never ? 'happy2' : 'calm'} />
        </Layer>
        <NotToScale />
        <Cross t={t} a={never + 0.1} x={560} y={560} s={60} />
        <Motes t={t} n={24} c="#fff6d8" o={0.5} />
        <Whip t={t} a={spreads - 0.45} d={0.4} />
      </g>
    );
  }
  // back to the bulging spoon: she shrinks, and the room pours in
  const k = mix(0.62, 0.2, pr(t, shrink - 0.1, shrink + 0.7, back)),
    rm = mix(0.9, 0.36, pr(t, squeeze - 0.2, room + 0.4));
  const v = fly(t, [[cannot - 0.3, 960, 540, 1.1], [shrink, 960, 600, 1.25], [squeeze, 960, 540, 1.0], [LE(7) + 0.7, 960, 540, 0.92]]);
  return (
    <g>
      <Paint />
      <Place id="lobby" v={fly(t, [[cannot, 960, 560, 1.4], [LE(7), 980, 560, 1.46]])} d={1} />
      <Veil o={0.2} />
      <Layer v={v}>
        <Spoon
          t={t}
          id="s7c"
          x={960}
          y={540}
          s={420}
          a={sn(t, 3) * 4}
          turn={1}
          glint={pr(t, cannot - 0.2, cannot + 0.6, lin)}
          view={() => <Reflection t={t} s={420} place="lobby" inv={false} pose={t > shrink ? 'shock' : 'proud'} mood={t > shrink ? 'shock' : 'sly'} k={k} room={rm} dy={0.5} />}
        />
      </Layer>
      <Motes t={t} n={24} c="#fff6d8" o={0.55} />
    </g>
  );
};

/* 8  So cars wear convex mirrors on their sides ... it seems farther away than it really is. Careful. */
const VP: P = [865, 662];
const RoadFx: React.FC<{t: number; speed?: number}> = ({t, speed = 1}) => (
  <g>
    {/* centre-line dashes rushing towards us */}
    {[...Array(7)].map((_, i) => {
      const q = (i / 7 + t * 0.55 * speed) % 1,
        z = q * q,
        y1 = VP[1] + z * 460,
        y2 = VP[1] + Math.min(1, (q + 0.06) ** 2) * 460;
      return <path key={i} d={`M${VP[0] + (y1 - VP[1]) * 0.19} ${y1}L${VP[0] + (y2 - VP[1]) * 0.19} ${y2}`} stroke="#fffdf2" strokeWidth={4 + z * 26} strokeLinecap="round" opacity={0.9} />;
    })}
    {[...Array(10)].map((_, i) => {
      const q = (t * (1.4 + rnd(i)) * speed + rnd(i * 3)) % 1;
      const side = i % 2 ? 1 : -1;
      return <rect key={i} x={VP[0] + side * (120 + q * q * 1200) - 60} y={VP[1] - 40 + rnd(i * 5) * 300 + q * 120} width={120 + q * 300} height={4} rx={2} fill="#fff" opacity={0.5 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);
/** the car's side mirror: a coral housing and a bulging glass that shows the road behind */
const SideMirror: React.FC<{t: number; x: number; y: number; s: number; truck: number; flat?: number}> = ({t, x, y, s, truck, flat = 0}) => {
  const w = 1.6 * s,
    h = s;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-w * 0.2} ${h * 0.3}L${-w * 0.9} ${h * 0.9}`} stroke={INK} strokeWidth={s * 0.2} strokeLinecap="round" />
      <path d={`M${-w * 0.2} ${h * 0.3}L${-w * 0.9} ${h * 0.9}`} stroke="#d8584a" strokeWidth={s * 0.13} strokeLinecap="round" />
      <rect x={-w / 2 - s * 0.1} y={-h / 2 - s * 0.1} width={w + s * 0.2} height={h + s * 0.2} rx={s * 0.34} fill="url(#mCoral)" stroke={INK} strokeWidth={s * 0.03} />
      <clipPath id="side8">
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={s * 0.24} />
      </clipPath>
      <g clipPath="url(#side8)">
        {/* the road behind: the same coast, seen backwards, squeezed small */}
        <g transform={`translate(0 ${-h * 0.05}) scale(-1 1)`}>
          <Pic id="road" x={-w * 0.75} y={-h * 0.56} w={w * 1.5} />
        </g>
        <Truck t={t} x={w * 0.08} y={h * 0.18} s={s * 0.2 * truck} mood="happy" />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#mVig)" />
        <ellipse cx={-w * 0.22} cy={-h * 0.28} rx={w * 0.2} ry={h * 0.08} fill="#fff" opacity=".55" transform={`rotate(-12 ${-w * 0.22} ${-h * 0.28})`} />
        {flat > 0 && (
          <g opacity={flat}>
            <rect x={-w * 0.2} y={-h * 0.2} width={w * 0.4} height={h * 0.42} rx={10} fill="none" stroke="#fff" strokeWidth={s * 0.03} strokeDasharray={`${s * 0.06} ${s * 0.04}`} />
            <text x={0} y={-h * 0.25} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s * 0.085} fill="#fff" stroke="#1d3a4a" strokeWidth={s * 0.022} paintOrder="stroke">
              flat mirror
            </text>
          </g>
        )}
        <Txt x={0} y={h * 0.44} s={s * 0.04} c="#ffffff" o={0.85}>
          OBJECTS IN MIRROR ARE CLOSER THAN THEY APPEAR
        </Txt>
      </g>
    </g>
  );
};
const S8: React.FC<T> = ({t}) => {
  const cars = wd(8, 'cars'),
    sides = wd(8, 'sides'),
    far = wd(8, 'far'),
    behind = wd(8, 'behind'),
    smaller = wd(8, 'smaller'),
    seems = wd(8, 'seems'),
    farther = wd(8, 'farther'),
    really = wd(8, 'really'),
    careful = wd(8, 'Careful');
  const turnT = seems - 0.1;
  const shake = sn(t, 0.09) * 2 + sn(t, 0.13, 0.3) * 1.5;
  if (t < turnT) {
    const v = fly(t, [[L(8) - 0.4, 960, 560, 1.0], [sides, 900, 560, 1.03], [far - 0.2, 600, 620, 1.9], [smaller, 560, 640, 2.2], [turnT, 540, 640, 2.4]]);
    return (
      <g>
        <Paint />
        <Place id="road" v={v} d={0.35} />
        <Layer v={v} d={0.35}>
          <RoadFx t={t} />
        </Layer>
        <Layer v={v}>
          <g transform={`translate(0 ${shake})`}>
            {/* the car door and window frame, along the left edge */}
            <path d="M-200 1180L-200 300Q60 250 140 470L250 1180Z" fill="url(#mCoral)" stroke={INK} strokeWidth={8} />
            <path d="M-200 1000Q200 960 420 1180" stroke="#ffd0c2" strokeWidth={14} fill="none" opacity=".6" />
            <SideMirror t={t} x={560} y={640} s={230} truck={1} flat={pr(t, far, far + 0.4) * (1 - pr(t, smaller - 0.3, smaller))} />
          </g>
        </Layer>
        <Card t={t} a={cars} b={far - 0.3} x={1300} y={180} s={70} c={TURQ}>
          convex
        </Card>
        <Motes t={t} n={18} c="#ffffff" o={0.4} />
      </g>
    );
  }
  // turn round: the truck is big, and close
  const v = knock(fly(t, [[turnT, 960, 560, 1.0], [really, 980, 560, 1.06], [careful, 980, 560, 1.12], [LE(8) + 0.7, 980, 560, 1.15]]), t, careful, 14);
  const near = pr(t, turnT, really, eo);
  return (
    <g>
      <Paint />
      <g transform="translate(1920 0) scale(-1 1)">
        <Place id="road" v={{...v, cx: 1920 - v.cx}} d={0.35} />
        <Layer v={{...v, cx: 1920 - v.cx}} d={0.35}>
          <RoadFx t={t} speed={0.4} />
        </Layer>
      </g>
      <Layer v={v}>
        <Truck t={t} x={1000} y={mix(860, 1180, near)} s={mix(220, 760, near)} mood={t > careful ? 'laugh' : 'happy'} />
        <Poof t={t} a={careful} x={560} y={330} r={130} n={9} c="#fff6e0" />
        {t > careful && t < careful + 0.8 && [0, 1, 2].map((i) => <path key={i} d={`M${620 - i * 40} ${400 - i * 30}q-40 -40 0 -80`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={1 - pr(t, careful, careful + 0.8)} transform={`translate(${-pr(t, careful, careful + 0.8) * 60} 0)`} />)}
      </Layer>
      <Card t={t} a={farther} x={960} y={150} s={70} c={CORAL} r={-2}>
        closer than it looks!
      </Card>
      <Whip t={t} a={turnT - 0.15} d={0.45} dir={-1} />
    </g>
  );
};

/* 9  And the grandest spoon of all sits in a telescope, on a mountain top: one giant concave mirror, gathering starlight. */
const S9: React.FC<T> = ({t}) => {
  const grand = wd(9, 'grandest'),
    tele = wd(9, 'telescope'),
    mount = wd(9, 'mountain'),
    one = wd(9, 'one'),
    concave = wd(9, 'concave'),
    gather = wd(9, 'gathering'),
    star = wd(9, 'starlight');
  if (t < one - 0.2) {
    const v = fly(t, [[L(9) - 0.4, 960, 760, 1.25], [tele, 900, 560, 1.12], [mount, 940, 520, 1.04], [one - 0.2, 940, 440, 1.5]]);
    return (
      <g>
        <Paint />
        <Place id="observatory" v={v} d={0.6} />
        <Lit id="observatory" v={v} d={0.6} x={940} y={440} r={1100} on={pr(t, tele - 0.3, tele + 0.6)} />
        <Layer v={v} d={0.6}>
          <Stars t={t} n={50} c="#fff6d0" />
          <Glow x={930} y={420} r={260} c="#ffe9a8" o={0.5 * pr(t, tele - 0.3, tele + 0.4)} />
          {(() => {
            const q = ((t - L(9)) % 3.2) / 0.8;
            return q < 1 ? <path d={`M${1500 - q * 500} ${60 + q * 130}l110 -28`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} /> : null;
          })()}
        </Layer>
        <Layer v={v}>
          <Girl t={t} id="point" x={360} y={1110} gh={560} mood="happy2" />
        </Layer>
        <Motes t={t} n={20} c="#fff1c8" o={0.4} />
      </g>
    );
  }
  // inside the dome: the giant mirror faces up, and starlight falls in
  const PX = 960,
    PY = 1010;
  const M: Mir = {vx: 0, ay: 0, k: 1 / 1400, h: 560};
  const xs = [-0.82, -0.6, -0.38, -0.16, 0.16, 0.38, 0.6, 0.82].map((f) => f * M.h);
  const rays = xs.map((y) => trace(M, [-1300, y], [1, 0], 720));
  const v = fly(t, [[one - 0.2, 960, 600, 1.0], [concave, 960, 560, 1.02], [gather, 960, 440, 1.08], [LE(9) + 0.7, 960, 420, 1.2]]);
  return (
    <g>
      <Paint />
      <Place id="observatory_lit" v={{cx: 930, cy: 430, z: 2.6}} d={1} />
      <rect width={1920} height={1080} fill="#0d1640" opacity=".45" />
      <Layer v={v} d={0.4}>
        <Stars t={t} n={70} c="#fff6d0" seed={3} />
      </Layer>
      <Layer v={v}>
        <g transform={`matrix(0 1 1 0 ${PX - M.ay} ${PY - M.vx})`}>
          {rays.map((r, i) => (
            <Beam key={i} t={t} pts={r.pts} q={pr(t, one + i * 0.06, gather + 0.3 + i * 0.04, lin)} c={i % 2 ? '#fff3b0' : '#bfe6ff'} w={5} />
          ))}
          <MirrorSide m={M} w={56} t={t} />
        </g>
        <rect x={PX - 640} y={PY + 40} width={1280} height={120} rx={30} fill="#3a4466" stroke="#1c2340" strokeWidth={6} />
        <Burst t={t} x={PX} y={PY - 700} p={pr(t, gather, star + 0.3)} r={110} />
      </Layer>
      <NotToScale />
      <Card t={t} a={concave - 0.1} x={1620} y={250} s={52} c={GOLDR}>
        giant concave mirror
      </Card>
      <Motes t={t} n={20} c="#dfe9ff" o={0.45} />
    </g>
  );
};

/* 10  So next time dinner is slow, pick up your spoon ... the only one at the table who knows why. */
const Emblem: React.FC<{t: number; x: number; y: number; k: number; p: number}> = ({t, x, y, k, p}) => {
  if (p <= 0) return null;
  const M: Mir = {vx: 120, ay: 0, k: k, h: 120};
  const rays = [-0.7, 0, 0.7].map((f) => trace(M, [-170, f * M.h], [1, 0], k > 0 ? 260 : 170));
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.2) * 6}) scale(${back(cl(p))})`}>
      <rect x={-210} y={-190} width={420} height={380} rx={50} fill="url(#mCream)" stroke={k > 0 ? GOLDR : TURQ} strokeWidth={10} />
      <clipPath id={'em' + (k > 0 ? 'a' : 'b')}>
        <rect x={-200} y={-180} width={400} height={300} rx={40} />
      </clipPath>
      <g transform="translate(-20 -10)" clipPath={`url(#em${k > 0 ? 'a' : 'b'})`}>
        {rays.map((r, i) => (
          <Beam key={i} t={t} pts={r.pts} q={cl(p * 1.6 - 0.3)} c={RAYC[i * 3]} w={6} />
        ))}
        <MirrorSide m={M} w={18} t={t} />
      </g>
      <Txt x={0} y={160} s={46} c="#3a2418">
        {k > 0 ? 'concave' : 'convex'}
      </Txt>
    </g>
  );
};
const LAMPS: P[] = [[413, 220], [518, 125], [1565, 125], [1660, 40], [300, 470], [1880, 480]];
const S10: React.FC<T> = ({t}) => {
  const pick = wd(10, 'pick'),
    inside = wd(10, 'Inside'),
    outside = wd(10, 'Outside'),
    one = wd(10, 'One'),
    two = wd(10, 'two'),
    and = wd(10, 'And'),
    knows = wd(10, 'knows');
  const X = 700,
    Y = 1500,
    GH = 1100;
  const [fx, fy] = at('hold', X, Y, GH, FIST[0], FIST[1]),
    bx = fx,
    by = fy - 64 * 2.25;
  const dusk = pr(t, L(10) - 0.3, L(10) + 3);
  const Set: React.FC<{v: View; children?: any}> = ({v, children}) => (
    <g>
      <Place id="rooftop" v={v} d={0.5} />
      <Lit id="rooftop" v={v} d={0.5} x={960} y={300} r={1500} on={dusk * 0.55} />
      <Layer v={v} d={0.5}>
        {LAMPS.map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={70 + 10 * sn(t, 1.6, i * 0.3)} c="#ffd98a" o={0.75 * dusk} />
        ))}
        <Glints t={t} pts={[[210, 60], [440, 175], [860, 160], [1200, 130], [1660, 30], [700, 60]]} r={20} />
      </Layer>
      {children}
    </g>
  );
  if (t < inside - 0.2) {
    const held = t > pick;
    const v = fly(t, [[L(10) - 0.4, 960, 560, 1.0], [pick, 900, 580, 1.08], [inside - 0.2, bx, by, 2.2]]);
    return (
      <g>
        <Paint />
        <Set v={v}>
          <Layer v={v}>
            <Girl t={t} id={held ? 'hold' : 'lean'} x={X} y={Y} gh={GH} mood={held ? 'happy2' : 'calm'} lx={0.7} ly={held ? 0 : 0.7} />
            <Cloth y={905} />
            {!held && <Lying t={t} id="s10a" x={980} y={975} s={46} place="rooftop" />}
            {held && <Spoon t={t} id="s10b" x={bx} y={by} s={64} a={-8} view={(side) => <Reflection t={t} s={64} place="rooftop" inv={side === 'in'} k={0.55} />} />}
            <Poof t={t} a={pick} x={fx} y={fy - 20} r={70} n={7} c="#fff4d8" />
          </Layer>
        </Set>
        <Motes t={t} n={24} c="#ffe8b8" o={0.5} />
      </g>
    );
  }
  if (t < one - 0.2) {
    const turn = pr(t, outside - 0.15, outside + 0.35, eio);
    const v = fly(t, [[inside - 0.2, 960, 540, 1.0], [one, 960, 540, 1.06]]);
    return (
      <g>
        <Paint />
        <Set v={fly(t, [[inside, bx, by, 2.4], [one, bx, by, 2.5]])} />
        <Veil o={0.2} />
        <Layer v={v}>
          <Spoon
            t={t}
            id="s10c"
            x={960}
            y={520}
            s={400}
            a={sn(t, 3) * 2}
            turn={turn}
            view={(side) => (side === 'in' ? <Reflection t={t} s={400} place="rooftop_lit" inv pose="front" mood="happy2" k={1.2} dy={-0.15} /> : <Reflection t={t} s={400} place="rooftop_lit" inv={false} pose="front" mood="happy2" k={0.32} room={0.62} dy={0.45} />)}
          />
        </Layer>
        <Card t={t} a={inside} b={outside - 0.1} x={1500} y={760} s={60} c={GOLDR}>
          concave
        </Card>
        <Card t={t} a={outside + 0.3} x={1500} y={760} s={60} c={TURQ}>
          convex
        </Card>
        <Whip t={t} a={outside - 0.2} d={0.4} />
      </g>
    );
  }
  // she knows why: proud, at the table, as the lights come on
  const v = fly(t, [[one - 0.2, 960, 520, 1.12], [and, 900, 540, 1.06], [knows, 760, 600, 1.22], [LE(10) + 0.9, 800, 590, 1.12], [LE(10) + 3, 940, 560, 0.99], [141, 960, 560, 0.97]]);
  const rec = LE(10) + 0.9;
  const em = pr(t, one - 0.1, one + 0.6) * (1 - pr(t, and - 0.3, and + 0.2));
  return (
    <g>
      <Paint />
      <Set v={v}>
        <Layer v={v}>
          <Girl t={t} id={t > and ? 'proud' : 'front'} x={560} y={1460} gh={1060} mood={t > knows ? 'happy' : 'happy2'} hop={t > and ? Math.max(0, Math.sin(cl((t - and) / 0.5) * Math.PI)) * 24 : 0} />
          <Cloth y={905} />
          {(() => {
            const h = LE(10) + 3.4,
              q = pr(t, h, h + 0.8, lin);
            return (
              <g transform={`translate(0 ${-Math.sin(q * Math.PI) * 90})`}>
                <Lying t={t} id="s10d" x={1060} y={975} s={60} place="rooftop_lit" glint={pr(t, knows - 0.2, knows + 0.8, lin) * 1.3 + (t > h + 0.8 ? pr(t, h + 0.8, h + 1.6, lin) * 1.3 : 0)} turn={q * 2} />
              </g>
            );
          })()}
          <Plate x={1420} y={985} r={170} />
        </Layer>
      </Set>
      <Emblem t={t} x={1150} y={400} k={1 / 160} p={em * 1.4} />
      <Emblem t={t} x={1620} y={400} k={-1 / 160} p={pr(t, two - 0.1, two + 0.5) * (1 - pr(t, and - 0.3, and + 0.2)) * 1.4} />
      <Sparks t={t} n={7} x={900} y={860} w={360} h={160} r={18} />
      <Layer v={v} d={0.5}>
        <Sparks t={t} n={16} x={560} y={300} w={900} h={260} r={12} c="#fff1c0" seed={4} />
        {[...Array(14)].map((_, i) => (
          <circle key={i} cx={120 + i * 130} cy={52 + Math.sin(i * 0.9) * 14 + sn(t, 3.3, i * 0.1) * 3} r={9} fill="#fff3c0" opacity={0.5 + 0.5 * Math.abs(sn(t, 1.4 + rnd(i), rnd(i * 3)))} />
        ))}
      </Layer>
      {/* what to remember, on a cream card beside her */}
      {t > rec && (
        <g transform={`translate(${mix(2300, 1390, pr(t, rec, rec + 0.7, eo))} 470) rotate(${sn(t, 5) * 0.6})`}>
          <rect x={-450} y={-300} width={900} height={600} rx={44} fill="#5a2a12" opacity=".2" transform="translate(12 16)" />
          <rect x={-450} y={-300} width={900} height={600} rx={44} fill="url(#mCream)" stroke={CORAL} strokeWidth={10} />
          {[
            ['Inside: concave', 'rays cross, you are upside down', GOLDR],
            ['Very close: concave', 'upright and enormous', '#ff8a4c'],
            ['Outside: convex', 'rays spread, upright and small', TURQ],
          ].map(([a, b, c], i) => {
            const q = pr(t, rec + 0.6 + i * 0.5, rec + 1.1 + i * 0.5, eo);
            return (
              <g key={i} opacity={q} transform={`translate(${(1 - q) * 40} ${-170 + i * 175})`}>
                <circle cx={-370} cy={0} r={30} fill={c} />
                <Txt x={-320} y={-8} s={50} c="#3a2418" anchor="start">
                  {a}
                </Txt>
                <Txt x={-320} y={50} s={38} c="#7a5a44" anchor="start">
                  {b}
                </Txt>
              </g>
            );
          })}
        </g>
      )}
      <Motes t={t} n={34} c="#ffe8b8" o={0.6} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#fff1d8', 960, 480]},
  {C: S3, k: 'dis'},
  {C: S4, k: 'zoom'},
  {C: S5, k: 'dis'},
  {C: S6, k: 'dis'},
  {C: S7, from: ['#fff6e6', 960, 540]},
  {C: S8, from: ['#bfe8f2', 960, 540]},
  {C: S9, from: ['#2a3a78', 940, 440]},
  {C: S10, from: ['#ffd9a0', 960, 540]},
];
