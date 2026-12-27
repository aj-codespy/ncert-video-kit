// "How Did a Seashell Climb Mount Everest?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Glow, L, LE, Layer, Motes, Pic, Place, Point, Poof, Pop, Rain, Rays, Recap, Roll, Shimmer, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Bubbles, Cabin, Cart, CloudWipe, Cow, Crumb, Cushion, Dial, Doors, Drift, Icon, Snowbank, Fold, Force, Fossil, Girl, Ice, Iris, Level, OUT, Paint, Peak, RED, Rickshaw, Ruler, SEA5, SNOW, Seedling, Shell, Slab, Snail, Txt, at, foldPt, hop, jelly, lin, popIn, type Feel, type FoldSpec} from './cast';

type T = {t: number};
const J = {stroke: OUT, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
/** words in a strong colour with a white edge */
const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({c = RED, ...p}) => <Pop {...p} c={c} edge="#ffffff" />;
const Ladder: React.FC<{x0: number; y0: number; x1: number; y1: number; n?: number}> = ({x0, y0, x1, y1, n = 6}) => {
  const l = Math.hypot(x1 - x0, y1 - y0),
    a = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  return (
    <g transform={`translate(${x0} ${y0}) rotate(${a})`} {...J} strokeWidth={5}>
      {[...Array(n)].map((_, i) => (
        <rect key={i} x={(l * (i + 0.7)) / n - 8} y={-46} width={16} height={92} fill="#ffd98a" />
      ))}
      {[-52, 38].map((d) => (
        <rect key={d} x={-6} y={d} width={l + 12} height={16} rx={6} fill="url(#gWood)" />
      ))}
    </g>
  );
};
const Axe: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...J} strokeWidth={5}>
    <rect x={-6} y={-60} width={12} height={92} rx={5} fill="url(#gWood)" />
    <path d="M-52 -46Q-20 -72 6 -70L34 -72V-54L6 -52Q-20 -56 -52 -46Z" fill="#dfe6f5" />
  </g>
);
const Mud: React.FC<{t: number; x: number; y: number; w: number; h: number; k?: number}> = ({t, x, y, w, h, k = 0}) => {
  const b = k * 26 + sn(t, 2.4) * 3;
  return (
    <g transform={`translate(${x} ${y})`} {...J} strokeWidth={6}>
      <path d={`M${-w} 30Q${-w * 0.8} ${-h * 0.4 + b} ${-w * 0.5} ${-h * 0.62 - b}T0 ${-h * 0.66 + b}T${w * 0.5} ${-h * 0.62 - b}Q${w * 0.8} ${-h * 0.4 + b} ${w} 30`} fill="#e9c08f" />
      <path d={`M${-w * 1.05} 22Q0 46 ${w * 1.05} 22L${w * 1.1} 48Q0 62 ${-w * 1.1} 48Z`} fill="#f3e2c0" stroke="none" />
      <path d={`M${-w * 0.8} 14Q${-w * 0.4} ${-h * 0.5} 0 ${-h * 0.4 + b}T${w * 0.75} 6`} stroke="#fff0d2" strokeWidth={12} fill="none" opacity=".8" />
      <path d={`M${-w * 0.5} 22Q${-w * 0.1} ${-h * 0.2} ${w * 0.5} 20`} stroke="#c8935e" strokeWidth={7} fill="none" opacity=".6" />
    </g>
  );
};
/* the piece of sea floor under the lift: layers of sand and mud, with coral still on top and water running off */
const SeaChunk: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`} {...J} strokeWidth={6}>
    {[0, 1, 2, 3].map((k) => (
      <path key={k} d={`M${-520 + k * 70} ${k * 62}Q-200 ${k * 62 + 16} 0 ${k * 62}T${520 - k * 70} ${k * 62}L${450 - k * 70} ${k * 62 + 62}Q200 ${k * 62 + 78} 0 ${k * 62 + 62}T${-450 + k * 70} ${k * 62 + 62}Z`} fill={SEA5[k]} />
    ))}
    {[[-430, '#ff8f7a'], [-370, '#b79cf0'], [400, '#ffc94a'], [452, '#ff8f7a']].map(([cx, c], i) => (
      <g key={i} transform={`translate(${cx} 4) scale(${i % 2 ? 0.8 : 1.1})`} fill="none">
        <path d="M0 0V-70M0 -30L-26 -62M0 -22L28 -58M28 -40V-84" stroke={OUT} strokeWidth={24} />
        <path d="M0 0V-70M0 -30L-26 -62M0 -22L28 -58M28 -40V-84" stroke={c as string} strokeWidth={13} />
      </g>
    ))}
    {[...Array(9)].map((_, i) => {
      const q = (t * 1.3 + rnd(i)) % 1;
      return <path key={i} d="M0 -26Q16 4 0 12Q-16 4 0 -26Z" transform={`translate(${-430 + i * 108} ${90 + q * q * 620}) scale(${1.1 - q * 0.3})`} fill="#6fd6ec" strokeWidth={4} />;
    })}
  </g>
);
const Notes: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const q = (t * 0.32 + i / 4) % 1;
      return (
        <g key={i} transform={`translate(${x + (i % 2 ? 1 : -1) * (30 + q * 130)} ${y - q * 170 + sn(t, 1.1, i * 0.3) * 12}) rotate(${sn(t, 1.3, i * 0.2) * 16}) scale(${Math.sin(q * Math.PI) ** 0.5 * 1.25})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
          <path d={i % 2 ? 'M0 0V-52L38 -60V-8' : 'M0 0V-52Q20 -40 22 -22'} fill="none" strokeWidth={7} />
          <ellipse cx={-9} cy={2} rx={13} ry={10} fill={['#ff7a66', '#ffc94a', '#4fc3c9', '#b79cf0'][i]} />
          {i % 2 === 1 && <ellipse cx={29} cy={-6} rx={13} ry={10} fill="#4fc3c9" />}
        </g>
      );
    })}
  </g>
);
const Gear: React.FC<{x: number; y: number; r: number; a: number; c?: string}> = ({x, y, r, a, c = 'url(#gBrass)'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} {...J} strokeWidth={6}>
    {[...Array(10)].map((_, i) => (
      <rect key={i} x={-r * 0.14} y={-r * 1.2} width={r * 0.28} height={r * 0.4} rx={5} fill={c} transform={`rotate(${i * 36})`} />
    ))}
    <circle r={r} fill={c} />
    <circle r={r * 0.62} fill="#fff6dc" strokeWidth={5} />
    {[0, 60, 120].map((g) => (
      <path key={g} d={`M0 ${-r * 0.6}V${r * 0.6}`} strokeWidth={10} stroke="#e0a030" transform={`rotate(${g})`} />
    ))}
    <circle r={r * 0.2} fill={RED} strokeWidth={5} />
  </g>
);

/* the ledge beside the summit: she stands by the stone with the shell in it */
const Ledge: React.FC<{t: number; v: View; id: 'shock' | 'shrug'; feel: Feel; lx?: number; a?: number; ly?: number; mood?: any; sq?: number}> = ({t, v, id, feel, lx, ly, mood, sq = 0}) => (
  <g>
    <Peak t={t} v={v} d={0.4} />
    <Layer v={v}>
      <Fossil t={t} x={1290} y={1016} s={1.25} feel={feel} lx={lx} ly={ly} snow={1} sq={sq} />
      <Girl t={t} id={id} x={690} y={1040} gh={760} mood={mood} lx={0.7} ly={0.25} />
    </Layer>
    <Drift t={t} n={26} />
  </g>
);

/* 0  At the top of Mount Everest, inside the stone, there are tiny bits of seashell ... who took them up? */
const S0: React.FC<T> = ({t}) => {
  const ins = wd(0, 'inside'),
    bit = wd(0, 'tiny'),
    see = wd(0, 'seashell'),
    down = wd(0, 'sea') - 0.3,
    hop1 = wd(0, 'shells') - 0.1,
    r1 = wd(0, 'terrible') - 0.15,
    r2 = wd(0, 'at', 2) - 0.1,
    slip = wd(0, 'climbing') + 0.05,
    who = wd(0, 'So') - 0.15;
  const sea = t > down + 0.42;
  const v = fly(t, [[0, 1180, 330, 1.5], [1.7, 960, 560, 1.04], [ins, 980, 580, 1.1], [ins + 0.95, 1190, 830, 2.75], [see + 0.6, 1190, 838, 3.0]]);
  const w = fly(t, [[down, 900, 260, 1.4], [hop1 - 0.4, 960, 620, 1.12], [r1, 1130, 690, 1.3], [slip, 1160, 690, 1.34], [slip + 0.6, 1060, 760, 1.42]]);
  // the shell: three small jumps, two rungs, one slide
  const LX = [1230, 1010],
    LT = [1450, 560],
    rung = (k: number) => [mix(LX[0], LT[0], k) - 40, mix(LX[1], LT[1], k) - 26];
  const p1 = pr(t, hop1, hop1 + 0.45, lin),
    p2 = pr(t, r1, r1 + 0.32, lin),
    p3 = pr(t, r2, r2 + 0.26, lin),
    p4 = pr(t, slip, slip + 0.42, ei);
  const A = [880, 1004],
    B = [1100, 1006],
    C = rung(0.28),
    D = rung(0.46),
    E = [1010, 1010];
  let sx = mix(mix(mix(A[0], B[0], p1), C[0], p2), D[0], p3),
    sy = mix(mix(mix(A[1], B[1], p1), C[1], p2), D[1], p3) - hop(t, hop1, 0.45) * 90 - hop(t, r1, 0.32) * 60 - hop(t, r2, 0.26) * 40;
  sx = mix(sx, E[0], p4);
  sy = mix(sy, E[1], p4);
  const feel: Feel = t > slip + 0.55 ? 'grump' : t > r2 + 0.2 ? 'alarm' : 'calm';
  const g = knock(fly(t, [[who, 1000, 620, 1.24], [LE(0) + 0.8, 985, 600, 1.12]]), t, who + 0.3, 6);
  const open = t > see - 0.1;
  return (
    <g>
      <Paint />
      {!sea && (
        <g>
          <Peak t={t} v={v} d={0.34} wind={1.2} />
          <Layer v={v}>
            <Girl t={t} id="summit" x={740} y={1010} gh={590} mood={t > 1.6 ? 'happy2' : 'laugh'} lx={0.4} a={sn(t, 1.9) * 1.6} />
            <Fossil t={t} x={1190} y={1000} s={1.02} snow={1} bits={t < bit ? 0.55 : 0.55 + 0.6 * popIn(t, bit, 0.4)} feel={open ? 'calm' : 'sleep'} lx={open ? kf(t, [[see, -0.8], [see + 0.45, 0.8], [see + 0.8, 0]]) : 0} />
          </Layer>
          <Drift t={t} />
          <Point t={t} a={see} b={down + 0.4} x={1240} y={300} dx={330} dy={-110} s={52}>
            a real shell!
          </Point>
          <CloudWipe p={0.6 + t * 0.55} dir={1} />
        </g>
      )}
      {sea && t < who + 0.7 && (
        <g>
          <Place id="sea" v={w} d={0.8} />
          <Bubbles t={t} n={16} />
          <Layer v={w}>
            <g transform="translate(640 1000) scale(.86)" {...J} strokeWidth={6}>
              <rect x={-11} y={-250} width={22} height={256} rx={6} fill="url(#gWood)" />
              <g transform={`rotate(${-5 + sn(t, 3) * 1.5} 0 -250)`}>
                <path d="M-190 -350H150L206 -290L150 -230H-190Z" fill="#fff3d8" />
                <Txt x={-24} y={-270} s={56} c={OUT}>
                  EVEREST
                </Txt>
                <path d="M172 -318L188 -346L204 -318M188 -346V-262" strokeWidth={0} fill="none" />
              </g>
              <g transform={`translate(0 ${-392 + sn(t, 0.9) * 8})`}>
                <path d="M-16 44V4H-42L0 -44L42 4H16V44Z" fill={RED} />
              </g>
            </g>
            <Ladder x0={LX[0]} y0={LX[1]} x1={LT[0]} y1={LT[1]} />
            <ellipse cx={sx} cy={1010} rx={92} ry={13} fill="#6a7fb0" opacity={0.3} />
            <Poof t={t} a={slip + 0.4} x={1010} y={1010} r={130} c="#fff0cf" />
            <Shell t={t} x={sx} y={sy} s={0.72} feel={feel} lx={t < hop1 ? kf(t, [[down, -0.6], [down + 0.9, 0.9]]) : 0.8} ly={t < slip ? -0.8 : 0.2} a={mix(0, -34, cl(p3)) * (1 - p4) - p4 * (1 - pr(t, slip + 0.42, slip + 0.7)) * 40} sq={jelly(t, slip + 0.42, 0.16) + jelly(t, hop1 + 0.45, 0.1)}>
              <Axe x={150} y={40 + (t > slip ? 30 : 0)} a={t > slip ? 80 : 14 + sn(t, 0.8) * 4} s={0.95} />
            </Shell>
          </Layer>
          <Motes t={t} n={24} c="#ffffff" o={0.5} r={3} vy={8} />
        </g>
      )}
      <CloudWipe p={pr(t, down, down + 0.85, lin)} />
      <Iris id="i0" x={1100} y={640} p={pr(t, who, who + 0.5, ei)}>
        <Ledge t={t} v={g} id="shock" mood="shock" feel={t > wd(0, 'took') ? 'alarm' : 'calm'} lx={t > wd(0, 'took') ? 0 : -0.9} ly={-0.2} />
        <Big t={t} a={wd(0, 'who')} x={960} y={175} s={170}>
          WHO?
        </Big>
      </Iris>
    </g>
  );
};

/* 1  Nobody. Long ago, this stone was soft mud ... the slowest lift in the world. */
const S1: React.FC<T> = ({t}) => {
  const long = wd(1, 'Long') + 0.15,
    soft = wd(1, 'soft'),
    then = wd(1, 'Then') - 0.15,
    go = wd(1, 'went'),
    slow = wd(1, 'in') - 0.1;
  const g = fly(t, [[L(1) - 0.4, 985, 600, 1.12], [long - 0.1, 1010, 610, 1.2], [long + 0.75, 1290, 800, 2.3]]);
  const [ix, iy] = proj(g, 1290, 830);
  const inSea = pr(t, long + 0.35, long + 1.0, ei);
  const v = fly(t, [[long + 0.3, 960, 770, 1.62], [soft, 960, 740, 1.4], [then - 0.3, 960, 700, 1.3], [then + 0.5, 960, 560, 0.98], [go, 960, 560, 0.98], [slow + 0.2, 960, 690, 0.78]]);
  const rise = pr(t, go, slow + 0.35, (x) => x * x * (3 - 2 * x)),
    off = rise * 1700,
    hard = pr(t, wd(1, 'shells') - 0.1, wd(1, 'shells') + 0.35);
  const plop = jelly(t, soft, 0.2) + jelly(t, wd(1, 'mud'), 0.13);
  const cab = pr(t, then, then + 0.45, back),
    shut = 1 - pr(t, then + 0.45, go + 0.1);
  const u = fly(t, [[slow, 960, 560, 1.02], [LE(1) + 0.8, 960, 500, 1.2]]),
    late = pr(t, slow, slow + 0.45, ei);
  const creep = (t - slow) * 16;
  return (
    <g>
      <Paint />
      {inSea < 1 && (
        <g>
          <Ledge t={t} v={g} id="shrug" mood={t < long ? 'sly' : 'calm'} feel={t < long ? 'calm' : 'sleep'} lx={-0.8} />
          <Big t={t} a={wd(1, 'Nobody')} b={long - 0.05} x={960} y={175} s={150}>
            Nobody!
          </Big>
        </g>
      )}
      <Iris id="i1" x={ix} y={iy} p={inSea}>
        {/* the sky we rise into, then the sea on top of it, sinking away */}
        <Place id="plains" v={{cx: 960, cy: mix(560, 200, rise), z: 1.5}} d={1} />
        <Clouds t={t} y={200 + off * 0.35} n={5} c="#ffffff" o={0.8} v={30} s={1.3} />
        <g transform={`translate(0 ${off})`}>
          <Place id="sea" v={v} d={0.55} />
          {off > 10 && (
            <g>
              <path d={`M-20 40V${-26}` + [...Array(13)].map((_, i) => `Q${i * 160 + 60} ${-60 + sn(t, 1.4, i * 0.3) * 16} ${i * 160 + 140} ${-26 + sn(t, 1.7, i * 0.21) * 8}`).join('') + 'V40Z'} fill="#8fe9ee" />
              <path d={`M-20 ${-26}` + [...Array(13)].map((_, i) => `Q${i * 160 + 60} ${-60 + sn(t, 1.4, i * 0.3) * 16} ${i * 160 + 140} ${-26 + sn(t, 1.7, i * 0.21) * 8}`).join('')} stroke="#fff" strokeWidth={16} fill="none" />
            </g>
          )}
          <Bubbles t={t} n={20} />
        </g>
        <Layer v={v}>
          {cab > 0 && t < slow + 0.6 && (
            <g transform={`translate(0 ${(1 - cab) * -1100})`}>
              {rise > 0 && <SeaChunk t={t} x={960} y={1010 + 400 * (1 - pr(t, go, go + 0.5))} />}
              <Cabin t={t} x={960} y={985} s={1.02} f={0.2 + rise * 0.5} open={shut} cable={900} />
            </g>
          )}
          <Cushion x={960} y={960} s={1.1} sq={plop * 0.8} />
          <g opacity={1 - hard}>
            <Shell t={t} x={960} y={926 + plop * 60} s={0.98} feel={t > then ? 'alarm' : t > soft + 0.5 ? 'sleep' : 'smug'} sq={plop} lx={sn(t, 0.7)} />
            {t > soft + 0.6 && t < then &&
              [0, 1, 2].map((i) => {
                const q = (t * 0.6 + i / 3) % 1;
                return (
                  <Txt key={i} x={1070 + q * 60} y={800 - q * 120} s={30 + q * 30} o={Math.sin(q * Math.PI)}>
                    z
                  </Txt>
                );
              })}
            <Mud t={t} x={960} y={990} w={258} h={96} k={plop * 6} />
          </g>
          {hard > 0 && (
            <g opacity={hard}>
              <Fossil t={t} x={960} y={976} s={1} feel="alarm" ly={-0.5} lx={sn(t, 0.7)} shadow={0} />
            </g>
          )}
        </Layer>
        {rise > 0.05 && rise < 0.98 &&
          [...Array(14)].map((_, i) => {
            const q = (t * 1.6 + rnd(i)) % 1;
            return <rect key={i} x={rnd(i * 3) * 1900} y={-200 + q * 1400} width={7} height={150} rx={4} fill="#fff" opacity={0.55 * Math.sin(q * Math.PI) * Math.sin(rise * Math.PI)} />;
          })}
        <Big t={t} a={long + 0.6} b={wd(1, 'mud') + 0.35} x={960} y={170} s={92} c="#17608f">
          450 million years ago
        </Big>
      </Iris>
      {/* waiting for the top floor */}
      <Iris id="i1b" x={960} y={560} p={late}>
        <Peak t={t} v={{cx: 760, cy: 640 - creep, z: 1.3}} d={0.8} />
        <Clouds t={t} y={300 + creep * 5} n={4} c="#ffffff" o={0.75} v={24} s={1.3} seed={5} />
        <Layer v={u}>
          <Cabin t={t} x={960} y={1010} s={1.3} f={0.7} open={0.62} cable={700}
            front={
              <g transform="translate(196 -470) rotate(3)" {...J} strokeWidth={5}>
                <path d="M-30 -70V-120M30 -70V-120" />
                <rect x={-150} y={-72} width={300} height={150} rx={14} fill="#fffaf0" />
                <Txt x={0} y={-18} s={40} c={OUT}>
                  Next floor:
                </Txt>
                <Txt x={0} y={26} s={36} c={RED}>
                  50 million
                </Txt>
                <Txt x={0} y={62} s={36} c={RED}>
                  years
                </Txt>
              </g>
            }>
            <Fossil t={t} x={0} y={-4} s={0.92} feel={t > wd(1, 'lift') + 0.1 ? 'grump' : 'calm'} lx={kf(t, [[slow + 0.6, 0.8], [slow + 1.1, -0.8], [slow + 1.6, 0]])} ly={-0.95} shadow={0} />
            <Notes t={t} x={-110} y={-330} />
          </Cabin>
          {/* even a snail on the cable is quicker */}
          <g transform={`translate(580 ${mix(1150, 60, pr(t, slow + 0.3, LE(1) + 0.9, lin))}) rotate(-90)`}>
            <Snail t={t} x={0} y={0} s={0.85} />
          </g>
        </Layer>
      </Iris>
    </g>
  );
};

/* 2  Here is its engine. India sits on a giant slab ... Your fingernails grow almost as fast. */
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const Calendar: React.FC<{t: number; x: number; y: number; s?: number; p: number}> = ({t, x, y, s = 1, p}) => {
  const m = Math.min(11, Math.floor(p * 12)),
    q = (p * 12) % 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.6) * 2}) scale(${s})`} {...J} strokeWidth={6}>
      <rect x={-120} y={-96} width={240} height={210} rx={20} fill="#fff" />
      <path d="M-120 -40V-76A20 20 0 0 1 -100 -96H100A20 20 0 0 1 120 -76V-40Z" fill="url(#gCoral)" />
      {[-60, 60].map((d) => (
        <rect key={d} x={d - 8} y={-122} width={16} height={48} rx={8} fill="#dfe6f5" />
      ))}
      <Txt x={0} y={62} s={92} c={OUT}>
        {MONTHS[m]}
      </Txt>
      {p > 0 && p < 1 && (
        <g transform={`translate(${q * 90} ${-q * 60}) rotate(${q * 30})`} opacity={1 - q}>
          <rect x={-112} y={-36} width={224} height={142} rx={12} fill="#fffaf0" strokeWidth={5} />
        </g>
      )}
    </g>
  );
};
const S2: React.FC<T> = ({t}) => {
  const drop = L(2) - 0.12,
    ind = wd(2, 'India') - 0.25,
    cr = wd(2, 'which') + 0.05,
    five = wd(2, 'five'),
    nail = wd(2, 'Your') - 0.2;
  const d = pr(t, drop, drop + 0.62, eio);
  const a = knock(fly(t, [[drop, 960, 560, 1.02], [drop + 0.7, 1010, 640, 1.12], [ind, 1100, 690, 1.3]]), t, drop + 0.7, 14);
  const b = fly(t, [[ind, 960, 700, 1.12], [ind + 1.0, 960, 1010, 1.06], [cr + 0.4, 1010, 1080, 1.0]]);
  const y1 = pr(t, wd(2, 'north') - 0.1, wd(2, 'year') + 0.15, lin);
  const c = fly(t, [[cr, 760, 700, 1.3], [five, 1060, 640, 1.03], [nail + 0.4, 1090, 635, 1.05]]);
  const y2 = pr(t, wd(2, 'fingernails') + 0.1, wd(2, 'fast') + 0.25, lin),
    n = fly(t, [[nail, 960, 560, 1.0], [LE(2) + 0.6, 1040, 560, 1.1]]);
  const wx = mix(2140, 1650, pr(t, nail - 0.1, nail + 0.85, lin)),
    stopd = t > nail + 0.85;
  const creep = (t - ind) * 16;
  return (
    <g>
      <Paint />
      {t < ind + 0.6 && (
        <g>
          {d < 1 && (
            <g transform={`translate(0 ${-1080 * d})`}>
              <Peak t={t} v={{cx: 760, cy: 600, z: 1.3}} d={0.8} />
              <Cabin t={t} x={960} y={1010} s={1.3} f={0.7} open={0.62} cable={700}>
                <Fossil t={t} x={0} y={-4} s={0.92} feel="alarm" ly={0.8} shadow={0} />
              </Cabin>
            </g>
          )}
          <g transform={`translate(0 ${1080 * (1 - d)})`}>
            <Place id="deep" v={a} d={0.6} />
            <Layer v={a}>
              {[-90, 90].map((k) => (
                <g key={k}>
                  <rect x={730 + k - 10} y={-700} width={20} height={1250} fill="#8a96b8" {...J} strokeWidth={5} />
                  {[...Array(20)].map((_, i) => (
                    <path key={i} d={`M${730 + k - 7} ${((i * 60 + t * 60 * (k > 0 ? 1 : -1) + 1200) % 1200) - 640}l14 -16`} stroke="#fff" strokeWidth={5} />
                  ))}
                </g>
              ))}
              <Slab t={t} id="2a" x={1420 + (t - drop) * 18} y={520} w={2600} h={430} mood="push" plate="ENGINE" sweat={0.8} />
              <Gear x={730} y={505} r={100} a={t * 70} />
              <Gear x={910} y={545} r={66} a={-t * 106 + 14} c="url(#gCoral)" />
              {[0, 1, 2].map((i) => {
                const q = (t * 1.1 + i / 3) % 1;
                return <circle key={i} cx={1450 + q * 120 + (t - drop) * 18} cy={930 - q * 60 - i * 20} r={14 + q * 34} fill="#fff" opacity={0.75 * (1 - q)} />;
              })}
            </Layer>
            <path d={`M-20 -10H1940V40` + [...Array(17)].map((_, i) => `Q${1910 - i * 120 - 30} ${70 + rnd(i) * 40} ${1840 - i * 120 - 30} 36`).join('') + 'Z'} fill="#eef3ff" {...J} strokeWidth={6} />
          </g>
          <Motes t={t} n={26} c="#fff4d0" o={0.8} />
        </g>
      )}
      <Iris id="i2" x={960} y={620} p={pr(t, ind, ind + 0.5, ei)}>
        <Layer v={b}>
          <rect x={-900} y={1500} width={3800} height={700} fill="#f6dcae" />
          <path d={'M-900 1590' + [...Array(30)].map((_, i) => `Q${-900 + i * 130 + 60} ${1560 + rnd(i) * 50} ${-900 + i * 130 + 130} 1590`).join('') + 'V2200H-900Z'} fill="#ffe9c6" {...J} strokeWidth={6} />
          <g transform={`translate(${creep} 0)`}>
            <Pic id="plains" x={-96 - 40} y={-54} w={2112} />
            <Clouds t={t} y={170} n={3} c="#ffffff" o={0.6} v={26} />
            <Slab t={t} id="2b" x={2500} y={1040} w={3300} h={520} mood="proud" plate="INDIA" fx={-990} look={sn(t, 3) * 0.8} />
            <Cow t={t} x={520} y={1062} s={1.15} />
            <Cow t={t + 2} x={330} y={1056} s={0.8} flip />
            <Rickshaw t={t} x={mix(900, 1330, pr(t, ind, cr + 0.6, lin))} y={1064} s={1.05} />
          </g>
        </Layer>
      </Iris>
      <Iris id="i2c" x={1500} y={800} p={pr(t, cr, cr + 0.45, ei)}>
        <Place id="deep" v={c} d={0.55} />
        <Layer v={c}>
          <Ruler x={760} y={930} n={5} u={150} h={104} />
          <g transform="translate(1840 930)" {...J} strokeWidth={6}>
            <rect x={-10} y={-300} width={20} height={300} rx={6} fill="url(#gWood)" />
            <path d="M-130 -340H90L150 -280L90 -220H-130Z" fill="#fff3d8" />
            <Txt x={-18} y={-260} s={60} c={OUT}>
              north
            </Txt>
          </g>
          <Slab t={t} id="2c" x={760 + 750 * y1} y={380} w={2600} h={546} mood="push" sweat={1} />
          {[0, 1, 2, 3].map((i) => {
            const q = (t * 0.9 + i / 4) % 1;
            return <circle key={i} cx={770 + 750 * y1 + q * 90} cy={915 - q * 50} r={(10 + q * 30) * (y1 > 0 && y1 < 1 ? 1 : 0)} fill="#fff" opacity={0.8 * (1 - q)} />;
          })}
          <Snail t={t} x={mix(-100, 2100, pr(t, cr + 0.2, five + 0.9, lin))} y={1046} s={1.0} />
          <Shell t={t} x={1640 + 40 * pr(t, five, nail)} y={940 - hop(t, five + 0.1, 0.3) * 50} s={0.62} feel={t > five - 0.3 ? 'alarm' : 'calm'} lx={-0.9} />
        </Layer>
        <Calendar t={t} x={1590} y={190} s={0.95} p={y1} />
        <Big t={t} a={five} b={nail + 0.1} x={620} y={175} s={118}>
          5 cm a year
        </Big>
      </Iris>
      <Iris id="i2n" x={1400} y={560} p={pr(t, nail, nail + 0.45, ei)}>
        <Place id="lodge" v={n} d={0.7} />
        <Layer v={n}>
          <Girl t={t} id={stopd ? 'shock' : 'walk'} x={stopd ? 1690 : wx} y={1010 - (stopd ? 0 : Math.abs(sn(t, 0.5)) * 10)} gh={690} flip mood={stopd ? 'shock' : 'happy2'} lx={stopd ? -0.9 : 0.5} ly={stopd ? 0.1 : 0} />
          <Slab t={t} id="2n" x={760 + 600 * y2} y={210} w={1800} h={250} mood="push" />
          <Ruler x={760} y={490} n={5} u={120} h={88} />
          <Finger t={t} x={760} y={730} grow={480 * y2} />
          <Snail t={t} x={mix(-260, 1440, pr(t, wd(2, 'grow') - 0.6, wd(2, 'as') + 0.2, lin))} y={488} s={0.62} />
        </Layer>
        <Calendar t={t} x={1690} y={170} s={0.72} p={y2} />
      </Iris>
    </g>
  );
};
/** a huge fingertip that comes in from the left; the nail starts at x and grows `grow` pixels past it */
const Finger: React.FC<{t: number; x: number; y: number; grow: number}> = ({t, x, y, grow}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.4) * 3})`} {...J} strokeWidth={8}>
    <path d="M-1100 -98H-90Q14 -92 16 6Q14 104 -90 108H-1100Z" fill="#d7925e" />
    <path d="M-1100 76H-100Q-20 70 6 34Q0 100 -90 104H-1100Z" fill="#b8703f" opacity=".45" stroke="none" />
    <path d="M-520 -80Q-500 -30 -524 10M-490 -82Q-466 -30 -492 14" stroke="#a5633a" strokeWidth={6} fill="none" />
    <path d={`M-150 -72Q-190 -20 -150 36Q-80 52 ${0 + grow} ${48}Q${40 + grow} -14 ${0 + grow} -80Q-80 -86 -150 -72Z`} fill="#ffc9c4" />
    <path d={`M0 -80Q34 -14 0 48L${grow} 48Q${40 + grow} -14 ${grow} -80Z`} fill="#fffaf2" strokeWidth={6} />
    <path d={`M-140 -50Q-60 -64 ${grow - 10} -60`} stroke="#fff" strokeWidth={12} fill="none" opacity=".9" />
  </g>
);


/* the wall the carpet runs into: a thick white end wall, standing nearer to us than the painted room */
const Wall: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} {...J} strokeWidth={7}>
    <rect x={0} y={-1300} width={1100} height={1340} fill="url(#gCream)" />
    <rect x={0} y={-1300} width={46} height={1340} fill="#e3d9f6" />
    <rect x={0} y={-60} width={1100} height={100} fill="#fff" />
    <rect x={150} y={-560} width={290} height={170} rx={16} fill="url(#gWood)" />
    <rect x={170} y={-540} width={250} height={130} rx={8} fill="#e9e0fd" strokeWidth={5} />
    <Txt x={295} y={-452} s={70} c="#7a5fc4">
      ASIA
    </Txt>
  </g>
);
const Crate: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g transform={`translate(${x} ${y})`} {...J} strokeWidth={7}>
    <rect x={0} y={-h} width={w} height={h} rx={10} fill="#ffb796" />
    {[0.25, 0.5, 0.75].map((q, i) => (
      <rect key={q} x={4} y={-h * q - 2} width={w - 8} height={h * 0.13} fill={['#ff9478', '#ffd9b8', '#f77c62'][i]} stroke="none" />
    ))}
    <path d={`M22 -8V${-h + 8}M${w - 22} -8V${-h + 8}`} stroke="#d9503c" strokeWidth={14} />
    <rect x={0} y={-h} width={w} height={h} rx={10} fill="none" />
    <rect x={26} y={-h * 0.64} width={w - 52} height={84} rx={12} fill="#fff6dc" strokeWidth={5} />
    <Txt x={w / 2} y={-h * 0.64 + 60} s={54} c={RED}>
      INDIA
    </Txt>
  </g>
);
/* two slabs with the layers of the old sea floor caught between them */
const Squeeze: React.FC<{t: number; id: string; o: FoldSpec; snow?: number; a?: any; b?: any; sweat?: number; plate?: boolean; h?: number; lift?: number; grey?: number; face?: number; children?: any}> = ({t, id, o, snow = 0, a = 'push', b = 'grr', sweat = 1, plate, h = 510, lift = 120, grey, face, children}) => (
  <g>
    <Fold o={o} snow={snow} grey={grey} />
    {children}
    <Slab t={t} id={id + 'a'} x={o.xl + 14} y={o.y - lift} w={2200} h={h} mood={a} sweat={sweat} plate={plate ? 'INDIA' : undefined} low face={face} />
    <Slab t={t + 1} id={id + 'b'} x={o.xr - 14} y={o.y - lift} w={2200} h={h} dir={-1} kind="asia" mood={b} sweat={sweat} plate={plate ? 'ASIA' : undefined} low face={face} />
  </g>
);

/* 3  About fifty million years ago, it met Asia ... Push a carpet against a wall, and see what happened next. */
const S3: React.FC<T> = ({t}) => {
  const met = wd(3, 'Asia') - 0.05,
    nei = wd(3, 'neither'),
    stop = wd(3, 'stopped'),
    car = wd(3, 'Push') - 0.25,
    wall = wd(3, 'wall'),
    see = wd(3, 'see') + 0.12,
    shut = L(4) - 0.72;
  const k = pr(t, L(3) - 0.3, met, (x) => x * x),
    k2 = pr(t, nei + 0.1, car + 0.2, eo);
  const v = knock(knock(fly(t, [[L(3) - 0.4, 960, 560, 1.0], [met, 980, 620, 1.12], [nei, 980, 620, 1.14], [car + 0.3, 980, 590, 1.3]]), t, met, 24, 0.6), t, stop, 12);
  const o: FoldSpec = {xl: mix(430, 800, k) + 50 * k2, xr: mix(1530, 1160, k) - 50 * k2, y: 620, th: 66, n: 5, amp: 330, s: 0.06 + 0.24 * pr(t, met - 0.35, met + 0.15) + 0.42 * k2, waves: 1};
  const [px, py] = foldPt(o, 0.5, 0),
    wet = 1 - pr(t, met - 0.5, met + 0.1);
  // the carpet
  const p = pr(t, wd(3, 'Push'), wall + 0.55, (x) => mix(x, eio(x), 0.6)),
    fl = 1008,
    c: FoldSpec = {xl: mix(520, 1006, p), xr: 1420, y: fl - 60, th: 15, n: 4, amp: 330, s: pr(p, 0.12, 1, lin) ** 0.8, waves: 3, round: true, keep: 0.72, lean: 0.16},
    [cx, cy] = foldPt(c, 0.5, 0),
    gh = 640,
    v2 = knock(fly(t, [[car, 880, 610, 1.02], [wall, 960, 640, 1.12], [see - 0.35, 1080, 690, 1.35], [see, 1212, 790, 1.9]]), t, wall + 0.5, 8);
  // the rock
  const up = pr(t, see - 0.05, LE(3) + 0.3, eo),
    r: FoldSpec = {xl: mix(470, 530, up), xr: mix(1450, 1390, up), y: mix(844, 830, up), th: mix(36, 66, up), n: 5, amp: mix(520, 690, up), s: 1, waves: 3, rough: 26, keep: 0.4, lean: 0.06, under: 500},
    v3 = knock(fly(t, [[see, 960, 540, 1.0], [LE(3) + 0.5, 960, 520, 1.04]]), t, see + 0.1, 16, 0.7),
    [rx, ry] = foldPt(r, 0.5, 0),
    snow = pr(t, wd(3, 'happened'), wd(3, 'next') + 0.35);
  return (
    <g>
      <Paint />
      {t < car + 0.6 && (
        <g>
          <Place id="deep" v={v} d={0.55} />
          <Layer v={v}>
            <g opacity={wet}>
              <path d={`M${o.xl - 30} 760V${545}` + [...Array(9)].map((_, i) => `q${(o.xr - o.xl + 60) / 36} ${-16 + sn(t, 1.2, i * 0.3) * 8} ${(o.xr - o.xl + 60) / 18} 0t${(o.xr - o.xl + 60) / 18} 0`).join('') + 'V760Z'} fill="url(#gWater)" opacity={0.85} stroke="#fff" strokeWidth={7} />
            </g>
            {[0, 1].map((i) => (
              <Poof key={i} t={t} a={met + i * 0.08} x={i ? 1130 : 830} y={500} r={170} n={18} c="#fff8ea" seed={i * 5} />
            ))}
            <Squeeze t={t} id="3a" o={o} a={t > nei - 0.1 ? 'grr' : t > met - 0.1 ? 'hey' : 'push'} b={t > nei - 0.1 ? 'grr' : t > met - 0.1 ? 'hey' : 'calm'} plate sweat={t > nei ? 1 : 0}>
              <Shell t={t} x={px} y={py + 8 - hop(t, met, 0.4) * 120} s={0.62} feel={t > L(3) + 0.9 ? 'alarm' : 'calm'} lx={sn(t, 0.8)} a={sn(t, 0.3) * 5 * k2} sq={-0.18 * k2 + jelly(t, met + 0.4, 0.15)} />
            </Squeeze>
            {t > nei &&
              [...Array(8)].map((_, i) => {
                const q = (t * 1.2 + i / 8) % 1;
                return <circle key={i} cx={(i % 2 ? o.xr + 10 : o.xl - 10) + (i % 2 ? 1 : -1) * q * 90} cy={505 - q * 60 - (i % 3) * 14} r={8 + q * 26} fill="#fff" opacity={0.75 * (1 - q)} />;
              })}
            <Force t={t} a={nei} x={330} y={400} l={330} w={52} />
            <Force t={t} a={nei + 0.12} x={1630} y={400} l={330} r={180} w={52} c="#8f73dc" />
          </Layer>
          <Big t={t} a={wd(3, 'fifty')} b={met - 0.1} x={960} y={160} s={96} c="#17608f">
            50 million years ago
          </Big>
        </g>
      )}
      <Iris id="i3" x={960} y={620} p={pr(t, car, car + 0.45, ei)}>
        {t < see + 0.3 && (
          <g>
            <Place id="lodge" v={v2} d={0.62} />
            <Layer v={v2}>
              <ellipse cx={(c.xl + 1420) / 2} cy={fl + 4} rx={(1420 - c.xl) / 2 + 30} ry={12} fill="#8a5a38" opacity={0.3} />
              <Fold o={c} pal={['#fb6a55', '#fff0cf', '#7fd6cf', '#c9b6f0']} line={4} />
              <g transform={`translate(${cx} ${cy + 6}) rotate(${sn(t, 0.5) * 5 * p * (1 - pr(t, wall + 0.5, wall + 1))})`}>
                <Cushion x={0} y={0} s={0.62} />
                <Shell t={t} x={0} y={-24 - hop(t, wall + 0.1, 0.4) * 50} s={0.52} feel={p > 0.1 ? 'alarm' : 'smug'} lx={sn(t, 0.9)} sq={jelly(t, wall + 0.5, 0.15)} />
              </g>
              <Wall x={1420} y={fl} />
              <Crate x={c.xl - 236} y={fl} w={240} h={498} />
              <Girl t={t} id="push" x={c.xl - 240 - 246 * (gh / 620)} y={fl + 4 - Math.abs(sn(t, 0.36)) * 5 * (p < 1 ? 1 : 0)} gh={gh} mood="effort" lx={0.8} />
              <Poof t={t} a={wall + 0.4} x={1400} y={fl - 30} r={130} c="#fff3e0" />
            </Layer>
          </g>
        )}
      </Iris>
      {t > see - 0.05 && (
        <g>
          <Peak t={t} v={{cx: 470, cy: 330, z: 1.5}} d={1} />
          <Layer v={v3}>
            <Squeeze t={t} id="3c" o={r} snow={snow} lift={40} h={520} plate={false} grey={0.12}>
              <Shell t={t} x={rx} y={ry + 178} s={0.52} stone={0.5} feel="alarm" ly={snow > 0.3 ? -0.9 : 0.6} />
            </Squeeze>
            {[...Array(12)].map((_, i) => {
              const q = pr(t, see + rnd(i) * 0.3, see + 0.9 + rnd(i) * 0.4, lin);
              return q > 0 && q < 1 ? <circle key={i} cx={960 + (rnd(i * 3) - 0.5) * 900} cy={760 - q * 240} r={20 + q * 70} fill="#fff" opacity={0.6 * (1 - q)} /> : null;
            })}
          </Layer>
          {snow > 0 && <Drift t={t} n={60} v={160} />}
        </g>
      )}
      <Doors t={t} p={1 - pr(t, shut, shut + 0.36, eo)} f={0.7} />
    </g>
  );
};

/* 4  Top floor: mountains. Everest is 8,848 metres high. Lower down ... terrace farming. */
const STEPS = 6,
  SX = 250,
  SW = 246,
  SY = 990,
  SH = 104;
const Spade: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} {...J} strokeWidth={6}>
    <rect x={-8} y={-250} width={16} height={180} rx={6} fill="url(#gWood)" />
    <path d="M-34 -262H34V-244H-34Z" fill="url(#gCoral)" />
    <path d="M-42 -80H42V-28Q20 6 0 12Q-20 6 -42 -28Z" fill="#dfe6f5" />
    <path d="M-24 -66V-30" stroke="#fff" strokeWidth={9} />
  </g>
);
const S4: React.FC<T> = ({t}) => {
  const ding = wd(4, 'Top') + 0.1,
    m = wd(4, 'mountains'),
    n0 = wd(4, 'eight'),
    n1 = wd(4, 'metres') + 0.1,
    low = wd(4, 'Lower') - 0.3,
    cut = wd(4, 'cut') - 0.1,
    flat = wd(4, 'flat'),
    ter = wd(4, 'terrace'),
    shut = L(5) - 0.7;
  const q = pr(t, n0, n1, (x) => mix(x, eo(x), 0.4)),
    v = fly(t, [[ding, 1080, 560, 1.03], [m + 0.6, 1080, 540, 1.1], [n0, 960, 540, 1.02], [low + 0.5, 1040, 480, 1.14]]);
  const top = mix(1000, 108, q);
  const valley = t > low + 0.42;
  const w = fly(t, [[low, 960, 380, 1.12], [cut, 860, 640, 1.16], [flat, 960, 590, 1.04], [LE(4) + 0.5, 1010, 600, 1.12]]);
  const at4 = (i: number) => cut + 0.1 + i * 0.3,
    c = (i: number) => pr(t, at4(i), at4(i) + 0.26, back);
  const tread = (i: number) => SY - (i + 0.5) * SH;
  const pts: string[] = [`-500,${SY + 6}`, `${SX},${SY}`];
  for (let i = 0; i < STEPS; i++) {
    const a = SX + i * SW,
      p = c(i);
    pts.push(`${a},${mix(SY - i * SH, tread(i), p)}`, `${a + SW},${mix(SY - (i + 1) * SH, tread(i), p)}`);
  }
  const TY = SY - STEPS * SH;
  pts.push(`${SX + STEPS * SW},${TY}`, `2500,${TY - 40}`);
  const act = Math.min(STEPS - 1, Math.max(0, Math.floor((t - at4(0)) / 0.3))),
    chop = ((t - at4(0)) / 0.3) % 1,
    wat = pr(t, flat - 0.1, flat + 1.5, lin) * STEPS;
  // she climbs two steps; the shell takes three, one a day
  const g1 = pr(t, cut + 0.75, cut + 1.1, lin),
    g2 = pr(t, cut + 1.4, cut + 1.75, lin),
    gk = g1 + g2,
    gx = SX - 210 + SW * gk + 30,
    gy = kf(t, [[cut + 0.75, SY + 4], [cut + 1.1, tread(0)], [cut + 1.4, tread(0)], [cut + 1.75, tread(1)]]) - hop(t, cut + 0.75, 0.35) * 40 - hop(t, cut + 1.4, 0.35) * 40;
  const days = [flat + 0.25, flat + 0.95, ter + 0.05],
    dn = days.reduce((s, a) => s + pr(t, a, a + 0.34, lin), 0),
    fx = SX + SW * (5.5 - dn),
    k = Math.floor(dn),
    fy = mix(tread(5 - k), tread(Math.max(5 - k - 1, 0)), dn - k) - days.reduce((s, a) => s + hop(t, a, 0.34) * 70, 0);
  return (
    <g>
      <Paint />
      {!valley ? (
        <g>
          <Peak t={t} v={v} d={1}>
            {q > 0 && (
              <g>
                <path d={`M1010 ${top}H1572`} stroke="#fff" strokeWidth={12} strokeDasharray="4 26" strokeLinecap="round" />
                <path d={`M1010 ${top}H1572`} stroke={RED} strokeWidth={7} strokeDasharray="4 26" strokeLinecap="round" />
                <g {...J} strokeWidth={6}>
                  <rect x={962} y={top} width={76} height={1200 - top} fill="#ffe27a" />
                  {[...Array(40)].map((_, i) => {
                    const y = 1100 - i * 26 - ((q * 900) % 26);
                    return y > top + 10 ? <path key={i} d={`M966 ${y}h${i % 4 ? 20 : 38}`} strokeWidth={4} /> : null;
                  })}
                  <path d={`M948 ${top}H1052V${top - 20}H948Z`} fill="url(#gCoral)" />
                </g>
              </g>
            )}
            <Fossil t={t} x={420} y={1010} s={0.98} snow={1} feel={t > n1 ? 'smug' : 'calm'} lx={0.8} ly={mix(0.3, -0.95, q)} />
            <Snail t={t} x={mix(-140, 260, pr(t, ding, low, lin))} y={1050} s={0.5} />
          </Peak>
          <Drift t={t} n={30} />
          <Big t={t} a={m} b={n0 - 0.05} x={560} y={210} s={132}>
            mountains
          </Big>
          {t > n0 && (
            <Big t={t} a={n0} x={430} y={270} s={146}>
              {`${Math.round(q * 8848).toLocaleString('en-US')} m`}
            </Big>
          )}
        </g>
      ) : (
        <g>
          <Place id="terraces" v={w} d={0.55} />
          <Clouds t={t} y={90} n={3} c="#ffffff" o={0.7} v={26} />
          <Layer v={w}>
            <g {...J} strokeWidth={8}>
              <polygon points={`${pts.join(' ')} 2500,1700 -500,1700`} fill="#eec093" />
              <clipPath id="soil4">
                <polygon points={`${pts.join(' ')} 2500,1700 -500,1700`} />
              </clipPath>
              <g clipPath="url(#soil4)" stroke="none">
                {/* the same bent layers as in the mountain, a little below the soil */}
                {[0, 1, 2, 3, 4].map((k) => (
                  <path key={k} d={`M-600 ${1560 + k * 92}` + [...Array(32)].map((_, i) => `L${-600 + i * 100} ${1560 + k * 92 - i * 42.3 + Math.sin(i * 0.8 + k * 0.5) * 24}`).join('') + 'V2600H-600Z'} fill={mixc(SEA5[k], '#fff4e2', 0.35)} stroke={OUT} strokeOpacity={0.35} strokeWidth={5} />
                ))}
                {[...Array(90)].map((_, i) => {
                  const x = -100 + rnd(i) * 2200,
                    y = 1060 - (x - 100) * 0.423 + rnd(i * 3) * 150,
                    z = 12 + rnd(i * 5) * 24;
                  return <ellipse key={i} cx={x} cy={y} rx={z * 1.3} ry={z * 0.8} fill={['#ffdcb8', '#dca273', '#fbe9d3'][i % 3]} />;
                })}
                <polyline points={pts.join(' ')} fill="none" stroke="#7ccf5c" strokeWidth={58} />
                <polyline points={pts.join(' ')} fill="none" stroke="#b5ea85" strokeWidth={26} />
              </g>
              <polyline points={pts.join(' ')} fill="none" />
            </g>
            {[...Array(STEPS)].map((_, i) => {
              const a = SX + i * SW,
                p = cl(c(i)),
                y = tread(i),
                on = cl(wat - (STEPS - 1 - i));
              return (
                <g key={i}>
                  {/* the stone wall that holds each field */}
                  {p > 0.05 && (
                    <g {...J} strokeWidth={5} opacity={p}>
                      {[0, 1, 2].map((r) => (
                        <rect key={r} x={a - 8 - (r % 2) * 4} y={y + 6 + r * (SH / 3) - (i === 0 ? 0 : 0)} width={44 + (r % 2) * 12} height={Math.min(SH / 3 - 2, i === 0 && r > 0 ? 26 : 40)} rx={9} fill={['#e4def2', '#cfc7e6', '#f0ecf8'][r]} opacity={i === 0 && r > 1 ? 0 : 1} />
                      ))}
                    </g>
                  )}
                  {on > 0 && (
                    <g>
                      <path d={`M${a + SW} ${y - 7}H${a + SW * (1 - on)}`} stroke="#4cc9e2" strokeWidth={20} />
                      <path d={`M${a + SW} ${y - 12}H${a + SW * (1 - on)}`} stroke="#d9fbff" strokeWidth={6} strokeDasharray="30 22" strokeDashoffset={t * 90} />
                      {on >= 1 && i > 0 && (
                        <g>
                          <path d={`M${a - 10} ${y - 8}V${y + SH - 12}`} stroke="#4cc9e2" strokeWidth={20} strokeLinecap="round" />
                          <path d={`M${a - 10} ${y - 6}V${y + SH - 16}`} stroke="#fff" strokeWidth={6} strokeDasharray="18 20" strokeDashoffset={-t * 150} />
                          {[0, 1, 2].map((j) => {
                            const z = (t * 1.6 + j / 3) % 1;
                            return <circle key={j} cx={a - 14 - z * 26} cy={y + SH - 14 - Math.sin(z * Math.PI) * 22} r={5} fill="#fff" opacity={1 - z} />;
                          })}
                        </g>
                      )}
                    </g>
                  )}
                  {[0, 1, 2, 3, 4].map((j) => (
                    <Seedling key={j} t={t} x={a + 36 + j * 44} y={y - 4} p={popIn(t, flat + 0.15 + (STEPS - i) * 0.16 + j * 0.05)} s={0.78} gold={cl((t - ter) * 1.2 - (5 - i) * 0.12)} seed={i * 5 + j} />
                  ))}
                </g>
              );
            })}
            {t > cut - 0.3 && t < at4(STEPS - 1) + 0.6 && <Spade x={SX + (act + 0.55 + (t > at4(STEPS - 1) + 0.28 ? 0.6 : 0)) * SW} y={tread(act) - 10 - Math.abs(Math.cos(cl(chop) * Math.PI)) * 60} a={18 - Math.sin(cl(chop) * Math.PI) * 34} />}
            {[...Array(STEPS)].map((_, i) => (
              <Poof key={i} t={t} a={at4(i) + 0.12} x={SX + (i + 0.4) * SW} y={tread(i)} r={90} n={8} c="#ffe3bd" seed={i} />
            ))}
            <Girl t={t} id="climb" x={gx} y={gy} gh={462} mood={t > flat ? 'laugh' : 'happy2'} lx={0.6} ly={-0.4} shadow="#5a4a2a" />
            <Fossil t={t} x={fx} y={fy - 6} s={0.42} feel={dn % 1 > 0.02 ? 'alarm' : 'grump'} lx={-0.7} ly={0.4} sq={days.reduce((s, a) => s + jelly(t, a + 0.34, 0.12), 0)} shadow={dn % 1 > 0.02 ? 0 : 1} />
            {['Monday', 'Tuesday', 'Wednesday'].map((d, i) => (
              <Point key={d} t={t} a={days[i] + 0.12} b={i < 2 ? days[i + 1] + 0.1 : 1e9} x={fx} y={fy - 150} dx={0} dy={-92} s={40}>
                {d}
              </Point>
            ))}
          </Layer>
          <Big t={t} a={ter} b={shut + 0.3} x={620} y={190} s={112} c="#2c8a3c">
            terrace farming
          </Big>
        </g>
      )}
      <CloudWipe p={pr(t, low, low + 0.85, lin)} />
      <Doors t={t} p={t < shut ? pr(t, ding + 0.1, ding + 0.75, eio) : 1 - pr(t, shut, shut + 0.36, eo)} f={t < shut ? mix(0.7, 2, pr(t, L(4) - 0.3, ding, eio)) : 2} />
    </g>
  );
};

/* 5  Next floor down: a plateau. High, but flat ... iron or coal, so people dig mines. */
const Unfinished: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => (
  <g>
    <g transform={`translate(${x} ${y}) scale(${popIn(t, a, 0.4)})`} {...J} strokeWidth={7}>
      <ellipse cy={4} rx={200} ry={16} fill="#6b7a2e" opacity=".25" stroke="none" />
      <path d="M-120 0L-26 -380M120 0L26 -380" stroke={OUT} strokeWidth={34} />
      <path d="M-120 0L-26 -380M120 0L26 -380" stroke="#f0b878" strokeWidth={20} />
      {[0.18, 0.38, 0.58, 0.78].map((q) => (
        <path key={q} d={`M${-120 + 94 * q} ${-380 * q}H${120 - 94 * q}`} stroke={OUT} strokeWidth={22} />
      ))}
      {[0.18, 0.38, 0.58, 0.78].map((q) => (
        <path key={q} d={`M${-118 + 94 * q} ${-380 * q}H${118 - 94 * q}`} stroke="#ffd98a" strokeWidth={10} />
      ))}
      <rect x={-64} y={-396} width={128} height={20} rx={8} fill="url(#gWood)" />
    </g>
    <g transform={`translate(${x} ${y - 396}) scale(${popIn(t, a + 0.15)})`} {...J} strokeWidth={6}>
      <path d="M-42 -76Q0 -130 42 -76" fill="none" />
      <path d="M-48 -80H48L38 0H-38Z" fill="#9fdcff" />
      <path d="M-52 -84H52V-66Q40 -40 28 -62Q14 -30 2 -60Q-14 -44 -26 -62Q-42 -40 -52 -64Z" fill="#fff" />
    </g>
    <g transform={`translate(${x + 190} ${y}) rotate(${mix(80, 16, popIn(t, a + 0.28))}) scale(${popIn(t, a + 0.28)})`} {...J} strokeWidth={6}>
      <rect x={-14} y={-330} width={28} height={210} rx={13} fill="url(#gCoral)" />
      <rect x={-36} y={-126} width={72} height={44} rx={8} fill="url(#gBrass)" />
      <path d="M-36 -84H36Q40 -30 14 -2Q0 -16 -10 0Q-40 -30 -36 -84Z" fill="#fff" />
    </g>
    <g transform={`translate(${x - 4} ${y - 210}) rotate(${-8 + sn(t, 1.7) * 3}) scale(${popIn(t, a + 0.45)})`} {...J} strokeWidth={6}>
      <path d="M-78 -74H78V56L52 82H-78Z" fill="#fff3a0" />
      <path d="M78 56H52V82" fill="#ffd95a" />
      <circle cy={-66} r={10} fill={RED} strokeWidth={4} />
      <Txt x={-2} y={50} s={132} c={OUT}>
        ?
      </Txt>
    </g>
  </g>
);
const Lump: React.FC<{x: number; y: number; r: number; k: 'iron' | 'coal'; t: number; seed: number; up: number}> = ({x, y, r, k, t, seed, up}) => (
  <g transform={`translate(${x} ${y - up * 14}) rotate(${rnd(seed) * 60 + up * 8}) scale(${1 + up * 0.18})`} {...J} strokeWidth={5}>
    <path d={`M${-r} ${r * 0.1}L${-r * 0.55} ${-r * 0.8}L${r * 0.4} ${-r * 0.75}L${r} ${-r * 0.05}L${r * 0.6} ${r * 0.8}H${-r * 0.55}Z`} fill={k === 'iron' ? 'url(#gIron)' : 'url(#gCoal)'} />
    <path d={`M${-r * 0.55} ${-r * 0.8}L${-r * 0.1} ${-r * 0.1}L${r * 0.4} ${-r * 0.75}M${-r * 0.1} ${-r * 0.1}L${-r * 0.55} ${r * 0.8}`} strokeWidth={3} fill="none" opacity=".5" />
    <circle cx={r * 0.2} cy={-r * 0.35} r={r * 0.16 * (0.4 + Math.abs(sn(t, 1.6, rnd(seed * 3))))} fill="#fff" stroke="none" />
  </g>
);
const S5: React.FC<T> = ({t}) => {
  const ding = wd(5, 'floor') + 0.05,
    pla = wd(5, 'plateau'),
    high = wd(5, 'High'),
    flat = wd(5, 'flat'),
    forg = wd(5, 'somebody'),
    many = wd(5, 'Many') - 0.15,
    iron = wd(5, 'iron'),
    coal = wd(5, 'coal'),
    dig = wd(5, 'so') - 0.05,
    shut = L(6) - 0.68;
  const v = fly(t, [[ding, 900, 560, 1.03], [pla + 0.4, 1010, 560, 1.1], [high + 0.2, 1190, 590, 1.24], [flat - 0.1, 1190, 590, 1.24], [flat + 0.45, 690, 655, 1.32], [forg - 0.1, 700, 650, 1.34], [forg + 0.6, 800, 610, 1.26], [many, 820, 610, 1.29], [iron - 0.2, 880, 1420, 1.12], [dig, 960, 1430, 1.1], [dig + 0.75, 860, 1740, 1.36], [LE(5) + 0.5, 1080, 1750, 1.46]]);
  const wx = mix(120, 740, pr(t, ding - 0.2, flat + 0.2, lin)),
    seen = t > flat + 0.2;
  const lv = t < flat ? 0 : Math.exp(-(t - flat) * 2.6) * Math.cos((t - flat) * 9),
    lp = popIn(t, flat - 0.12, 0.3);
  const tun = pr(t, dig, dig + 0.75, eio),
    cart = mix(-200, 1500, pr(t, wd(5, 'people') - 0.1, LE(5) + 0.9, (x) => mix(x, eo(x), 0.5)));
  const X = [...Array(34)].map((_, i) => -200 + i * 70);
  const band = (y: number, k: number) => X.map((x) => `L${x} ${y + Math.sin(x / 190 + k) * 22 + Math.sin(x / 71 + k * 3) * 7}`).join('');
  return (
    <g>
      <Paint />
      <Layer v={v}>
        <Pic id="plateau" x={-96} y={-54} w={2112} />
        {/* the waterfall and the lake never stand still */}
        {[...Array(16)].map((_, i) => {
          const q = (t * 0.9 + rnd(i)) % 1;
          return <rect key={i} x={1846 + rnd(i * 3) * 70 - q * 14} y={690 + q * 380} width={5} height={60} rx={3} fill="#fff" opacity={0.8 * Math.sin(q * Math.PI)} />;
        })}
        <Shimmer t={t} x0={330} x1={940} y0={650} y1={745} n={22} c="#ffffff" o={0.7} />
        <Clouds t={t} y={210} n={4} c="#ffffff" o={0.75} v={34} s={0.9} />
        {/* what lies under the grass: out of the picture until the camera goes down to it */}
        <g {...J} strokeWidth={7} transform={`translate(0 ${70 * (1 - pr(t, many - 0.1, many + 0.3))})`}>
          {([[1092, '#c98f5c'], [1160, '#ffd9b0'], [1290, '#ffe9c9'], [1440, '#ffc59f'], [1600, '#ffe2bd'], [1900, '#f7b48c'], [2060, '#ffd9b0']] as [number, string][]).map(([y, c], k) => (
            <path key={k} d={`M-300 2500V${y}` + band(y, k * 1.7) + 'V2500Z'} fill={c} strokeOpacity={k ? 0.5 : 1} />
          ))}
          <path d={'M-300 1078' + X.map((x) => `L${x} ${1080 + Math.sin(x / 190) * 6}`).join('') + X.slice().reverse().map((x, i) => `L${x} ${1106 + (i % 2) * 24}`).join('') + 'Z'} fill="#8ed36a" />
        </g>
        <g {...J} strokeWidth={6}>
          <path d="M70 1440Q90 1340 260 1350Q420 1310 560 1345Q800 1330 830 1430Q850 1560 660 1565Q480 1600 300 1570Q60 1570 70 1440Z" fill="#f29a78" />
          <path d={'M960 1392' + [...Array(12)].map((_, i) => `L${1000 + i * 110} ${1350 + Math.sin(i * 1.1) * 14}`).join('') + [...Array(12)].map((_, i) => `L${2210 - i * 110} ${1548 + Math.sin(i * 0.9) * 14}`).join('') + 'L960 1500Z'} fill="#6874b8" />
        </g>
        {[...Array(24)].map((_, i) => (
          <Lump key={i} t={t} k="iron" x={165 + (i % 6) * 108 + (Math.floor(i / 6) % 2) * 54 + (rnd(i) - 0.5) * 46} y={1395 + Math.floor(i / 6) * 45 + (rnd(i * 3) - 0.5) * 24} r={27 + rnd(i * 7) * 26} seed={i} up={hop(t, iron + (i % 6) * 0.05, 0.4)} />
        ))}
        {[...Array(39)].map((_, i) => (
          <Lump key={i} t={t} k="coal" x={1010 + (i % 13) * 86 + (Math.floor(i / 13) % 2) * 43 + (rnd(i) - 0.5) * 26} y={1392 + Math.floor(i / 13) * 58 + (rnd(i * 3) - 0.5) * 18} r={36 + rnd(i * 7) * 20} seed={i + 40} up={hop(t, coal + (i % 13) * 0.04, 0.4)} />
        ))}
        {[[260, 1250], [700, 1215], [1180, 1240], [1660, 1225], [900, 1290]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40}) scale(${0.8 + rnd(i) * 0.5})`} {...J} strokeWidth={5}>
            <path d="M-20 0L-6 -34L16 -26L22 6L2 26Z" fill={['#d9c8fb', '#bdeffa', '#ffd0c4'][i % 3]} />
            <path d="M-6 -34L2 26M16 -26L2 26" strokeWidth={3} opacity=".5" />
          </g>
        ))}
        {tun > 0 && (
          <g>
            <clipPath id="tun5">
              <rect x={-300} y={1500} width={2500 * tun} height={500} />
            </clipPath>
            <g clipPath="url(#tun5)">
              <path d={`M-300 1622Q300 1590 900 1612T2200 1600V1960H-300Z`} fill="#fff1cf" {...J} strokeWidth={8} />
              <path d="M-300 1622Q300 1590 900 1612T2200 1600V1660Q1500 1640 900 1660T-300 1680Z" fill="#f2c691" opacity=".6" />
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i} transform={`translate(${130 + i * 440} 1940)`} {...J} strokeWidth={6}>
                  <rect x={-16} y={-336} width={32} height={336} fill="url(#gWood)" />
                  <rect x={-110} y={-350} width={220} height={34} rx={8} fill="url(#gWood)" />
                  <g stroke="none">
                    <Glow x={0} y={-272} r={150} c="#ffe48a" o={0.8} />
                  </g>
                  <path d="M-18 -310L18 -310L26 -268H-26Z" fill="url(#gCoral)" />
                  <ellipse cy={-264} rx={18} ry={9} fill="#fffbe0" strokeWidth={4} />
                </g>
              ))}
              {[...Array(44)].map((_, i) => (
                <rect key={i} x={-300 + i * 58} y={1930} width={36} height={18} rx={4} fill="url(#gWood)" {...J} strokeWidth={4} />
              ))}
              <path d="M-300 1926H2200" stroke={OUT} strokeWidth={16} />
              <path d="M-300 1924H2200" stroke="#cfd8ee" strokeWidth={8} />
            </g>
            {tun < 1 && (
              <g transform={`translate(${-250 + 2500 * tun} 1800) rotate(${-40 + 70 * Math.abs(sn(t, 0.3))})`} {...J} strokeWidth={7}>
                <rect x={-190} y={-10} width={200} height={20} rx={8} fill="url(#gWood)" />
                <path d="M-4 -96Q34 -40 34 0Q34 40 -4 96Q12 40 12 0Q12 -40 -4 -96Z" fill="#dfe6f5" />
              </g>
            )}
            {tun < 1 && [0, 1, 2, 3].map((i) => <circle key={i} cx={-300 + 2500 * tun + rnd(i) * 40} cy={1640 + i * 80} r={70 + 30 * rnd(i * 3)} fill="#fff3dd" opacity={0.9} />)}
          </g>
        )}
        {t < many + 0.9 && (
          <g>
            <Girl t={t} id="walk" x={wx} y={850 - (seen ? 0 : Math.abs(sn(t, 0.52)) * 9)} gh={420} mood={seen ? 'laugh' : 'happy2'} lx={0.7} ly={seen ? 0.4 : 0} shadow="#6b7a2e" />
            <Unfinished t={t} a={forg} x={950} y={862} />
            <Fossil t={t} x={360} y={960 - hop(t, ding + 0.9, 0.35) * 40} s={0.72} feel={t > forg + 0.2 ? 'grump' : t > flat + 0.7 ? 'smug' : 'calm'} lx={0.85} ly={t > forg ? -0.3 : 0.4} a={t > flat + 0.75 && t < forg ? sn(t - flat - 0.75, 0.42) * 4 : 0} />
            {lp > 0 && <Level x={770} y={972 + (1 - lp) * -160} s={0.92} off={lv} a={lv * 3} />}
          </g>
        )}
        {tun > 0.3 && (
          <g>
            <Girl t={t} id="point" x={470} y={1944} gh={290} mood="laugh" lx={0.7} />
            <Cart t={t} x={cart + 60} y={1922} s={0.78} go={1} />
            <Fossil t={t} x={cart + 60} y={1770} s={0.36} feel="alarm" lx={0.8} a={sn(t, 0.36) * 5} shadow={0}>
              <g transform="translate(0 -300)" {...J} strokeWidth={8}>
                <path d="M-130 14Q-120 -96 0 -100Q120 -96 130 14Z" fill="#ffd23a" />
                <rect x={-150} y={6} width={300} height={24} rx={12} fill="#ffb52e" />
                <circle cy={-44} r={34} fill="#fffbe0" />
              </g>
            </Fossil>
          </g>
        )}
      </Layer>
      {t > high - 0.2 && t < flat && (
        <g>
          <Force t={t} a={high - 0.1} b={flat - 0.02} x={proj(v, 1735, 1010)[0]} y={proj(v, 1735, 1010)[1]} l={470} r={-90} w={64} />
        </g>
      )}
      <Big t={t} a={pla} b={high - 0.05} x={800} y={190} s={150} c="#2c8a3c">
        plateau
      </Big>
      <Big t={t} a={high} b={flat - 0.05} x={1130} y={190} s={150}>
        high
      </Big>
      <Big t={t} a={flat} b={forg - 0.02} x={1330} y={210} s={150} c="#2c8a3c">
        flat
      </Big>
      <Point t={t} a={iron} b={dig + 0.1} x={proj(v, 420, 1380)[0]} y={proj(v, 420, 1380)[1]} dx={0} dy={-170} s={72} c="#ffd9cf">
        iron
      </Point>
      <Point t={t} a={coal} b={dig + 0.1} x={proj(v, 1390, 1380)[0]} y={proj(v, 1390, 1380)[1]} dx={0} dy={-170} s={72} c="#dfe4ff">
        coal
      </Point>
      <Big t={t} a={wd(5, 'mines')} b={shut + 0.2} x={960} y={170} s={130}>
        mines
      </Big>
      <Doors t={t} p={t < shut ? pr(t, ding + 0.12, ding + 0.75, eio) : 1 - pr(t, shut, shut + 0.36, eo)} f={t < shut ? mix(2, 1, pr(t, L(5) - 0.3, ding, eio)) : 1} />
    </g>
  );
};


/* 6  But rain, ice and rivers break the mountains, crumb by crumb. That is erosion. So Everest must be shrinking, right? */
const splash = (t: number, a: number, x: number, y: number, s = 1) => {
  const d = t - a;
  return d < 0 || d > 0.7 ? null : (
    <g>
      {[...Array(12)].map((_, i) => {
        const g = -Math.PI * (0.12 + 0.76 * (i / 11)),
          v = (300 + 260 * rnd(i)) * s;
        return <circle key={i} cx={x + Math.cos(g) * v * d} cy={y + Math.sin(g) * v * d + 760 * s * d * d} r={(9 + 9 * rnd(i * 3)) * s * (1 - d)} fill="#fff" stroke="#4cc9e2" strokeWidth={3} />;
      })}
    </g>
  );
};
const Crinoids: React.FC<{dx?: number}> = ({dx = 0}) => (
  <g {...J} strokeWidth={4.5}>
    {[[450, 860, 24], [780, 660, 18], [500, 540, 20], [700, 1000, 26], [830, 1080, 16], [360, 1080, 18]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x + dx} ${y + (dx ? 50 : 0)}) rotate(${i * 23})`}>
        <circle r={r} fill="#ffe7d8" />
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={k} d={`M0 0V${-r * 0.74}`} transform={`rotate(${k * 72})`} />
        ))}
      </g>
    ))}
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const rain = wd(6, 'rain'),
    ice = wd(6, 'ice') - 0.08,
    riv = wd(6, 'rivers') - 0.12,
    hops = [wd(6, 'crumb'), wd(6, 'by'), wd(6, 'crumb', 2)],
    ero = wd(6, 'erosion'),
    so = wd(6, 'So') - 0.12,
    shr = wd(6, 'shrinking');
  const v = knock(fly(t, [[L(6) - 0.4, 960, 560, 1.0], [rain, 960, 560, 1.06], [ice + 0.35, 960, 600, 1.2]]), t, ice + 0.22, 16);
  const fill = pr(t, rain, ice),
    g = 5 * popIn(t, ice + 0.1, 0.4),
    iw = mix(40, 190, popIn(t, ice, 0.45)) * 1.15;
  const w = fly(t, [[riv, 860, 700, 1.32], [hops[0], 1080, 720, 1.24], [ero, 960, 640, 1.08], [so + 0.4, 960, 610, 1.03]]);
  const sink = pr(t, so + 0.5, LE(6) + 0.1, eio),
    pv: View = {cx: 1230 + sn(t, 7) * 5, cy: mix(440, 358, sink), z: 1.36},
    lineY = (108 - 440) * 1.36 + 540,
    tipX = (1572 - pv.cx) * 1.36 + 960,
    tipY = (108 - pv.cy) * 1.36 + 540,
    f = fly(t, [[so, 960, 540, 1.0], [LE(6) + 0.6, 930, 530, 1.08]]);
  const spots = [[1392, 862], [1272, 836], [1160, 868]];
  return (
    <g>
      <Paint />
      {t < riv + 0.6 && (
        <g>
          <Peak t={t} v={v} d={0.5} wind={0.5} />
          <Layer v={v}>
            <g {...J} strokeWidth={9}>
              {/* the crack is behind, the two halves lean apart */}
              <path d="M860 330H1060L990 1200H920Z" fill="#8a86b4" />
              <path d={`M${892 - g * 3} ${mix(900, 420, fill)}H${1034 + g * 3}L972 960H948Z`} fill="url(#gWater)" strokeWidth={5} />
              {t > ice && <Ice t={t} x={962} y={960} w={iw} h={mix(430, 600, popIn(t, ice, 0.45))} face={popIn(t, ice + 0.08)} />}
              <g transform={`rotate(${-g} 640 1200)`}>
                <path d="M210 1240L270 900L236 760L340 610L330 480L470 400L560 300L720 270L884 330L868 440L908 540L886 650L930 760L916 880L952 1010L940 1240Z" fill="url(#gStone)" />
                <path d="M210 1240L270 900L236 760L340 610L400 700L350 860L400 1010L340 1240Z" fill="#fff" opacity=".4" stroke="none" />
                <g stroke="none">
                  <path d="M560 300L720 270L700 420L600 470ZM868 440L908 540L820 600L780 500ZM400 1010L560 960L640 1080L520 1240H340Z" fill="#fff" opacity=".35" />
                  <path d="M884 330L868 440L780 500L700 420ZM886 650L930 760L840 860L800 740ZM916 880L952 1010L940 1240H780L820 1010Z" fill="#8f8ab8" opacity=".28" />
                  <path d="M340 610L330 480L450 560L420 690Z" fill="#8f8ab8" opacity=".2" />
                </g>
                <Crinoids />
                <path d="M300 760Q520 720 700 760T908 740M280 920Q500 890 700 930T930 900" fill="none" stroke="#8d88b4" strokeWidth={7} />
                <path d="M450 420L560 300L720 270L884 330Q880 390 840 356Q800 420 752 350Q700 400 660 344Q600 400 570 360Q520 440 450 420Z" fill={SNOW} />
                <Shell t={t} x={622} y={760} s={1.18} stone={0.62} feel={t > rain + 0.15 ? 'alarm' : 'calm'} lx={0.8} ly={t < ice ? -0.9 : 0} />
              </g>
              <g transform={`rotate(${g} 1300 1200)`}>
                <path d="M1660 1240L1620 960L1664 800L1580 660L1600 540L1470 440L1380 330L1200 280L1040 336L1058 440L1016 540L1040 650L994 760L1010 880L968 1010L984 1240Z" fill="url(#gStone)" />
                <path d="M1660 1240L1620 960L1664 800L1580 660L1600 540L1470 440L1440 620L1500 780L1440 940L1500 1240Z" fill="#8f8ab8" opacity=".32" stroke="none" />
                <g stroke="none">
                  <path d="M1058 440L1016 540L1130 600L1180 470ZM994 760L1010 880L1120 930L1140 790ZM1200 280L1040 336L1058 440L1230 420Z" fill="#fff" opacity=".38" />
                  <path d="M1230 420L1380 330L1470 440L1360 560ZM1140 790L1290 700L1400 820L1300 960L1120 930ZM968 1010L1120 1040L1200 1240H984Z" fill="#8f8ab8" opacity=".25" />
                </g>
                <Crinoids dx={740} />
                <path d="M1016 740Q1240 700 1400 750T1640 720M1000 910Q1200 870 1420 930T1630 890" fill="none" stroke="#8d88b4" strokeWidth={7} />
                <path d="M1470 440L1380 330L1200 280L1040 336Q1050 400 1096 360Q1130 420 1180 350Q1230 410 1270 352Q1320 420 1360 380Q1420 450 1470 440Z" fill={SNOW} />
              </g>
            </g>
            {t > rain - 0.1 &&
              [...Array(34)].map((_, i) => {
                const q = (t * 1.7 + rnd(i)) % 1,
                  x = 120 + rnd(i * 3) * 1700;
                return <path key={i} d="M0 -34Q17 2 0 12Q-17 2 0 -34Z" transform={`translate(${x - q * 60} ${-120 + q * (420 + rnd(i * 5) * 700)}) rotate(6) scale(${1.1 + rnd(i) * 0.5})`} fill="#7fdcff" {...J} strokeWidth={4} opacity={cl((t - rain) * 5 + 0.3)} />;
              })}
            {[0, 1, 2, 3, 4].map((i) => {
              const d = t - ice - 0.14 - i * 0.03;
              return d > 0 ? <Crumb key={i} t={t} x={960 + (i - 2) * 380 * d} y={440 - 700 * d + 1300 * d * d} r={34} a={d * 260 * (i % 2 ? 1 : -1)} feel="shock" seed={i} /> : null;
            })}
          </Layer>
          <Rain t={t} n={50} o={0.7 * pr(t, rain - 0.2, rain + 0.1)} />
        </g>
      )}
      <Iris id="i6" x={960} y={760} p={t < so + 0.6 ? pr(t, riv, riv + 0.42, ei) : 0} c="#bff3fa">
        <Place id="river" v={w} d={1}>
          {/* the water that never rests */}
          {[...Array(26)].map((_, i) => {
            const q = (t * (0.8 + rnd(i) * 0.5) + rnd(i * 3)) % 1,
              x0 = 520 + rnd(i * 7) * 480;
            return <path key={i} d="M0 0q-22 6 -40 26" transform={`translate(${x0 - q * 260} ${800 + q * 220}) scale(${1 + q})`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85 * Math.sin(q * Math.PI)} />;
          })}
          <Shimmer t={t} x0={740} x1={1420} y0={640} y1={780} n={26} c="#ffffff" o={0.8} />
          {[...Array(12)].map((_, i) => {
            const a = riv + 0.1 + i * 0.42;
            return <g key={i}>{splash(t, a, 1050 + (i % 3) * 14, 930, 0.7)}</g>;
          })}
          <Fossil t={t} x={392} y={702} s={0.62} feel={t > hops[0] ? 'alarm' : 'calm'} lx={0.85} ly={0.3} />
          {spots.map(([x, y], i) => {
            const a = hops[i],
              q = pr(t, a, a + 0.5, lin),
              fl = Math.max(0, t - a - 0.5);
            const X = mix(x, 960 - i * 24, q) - fl * (150 + (2 - i) * 40) - (2 - i) * 30 * Math.min(fl, 1),
              Y = mix(y, 800, q) - Math.sin(q * Math.PI) * 190 + (fl > 0 ? Math.min(fl * 190, 210) + sn(t, 0.5, i * 0.3) * 10 : 0);
            return (
              <g key={i}>
                <Crumb t={t} x={X} y={Y - (q === 0 ? Math.abs(sn(t, 0.6, i * 0.3)) * 8 : 0)} r={46} seed={i * 4 + 1} bag wave={q < 1} ring={fl > 0} legs={fl <= 0} feel={q > 0 && q < 1 ? 'shock' : 'joy'} a={q > 0 && q < 1 ? -q * 360 : sn(t, 0.7, i * 0.2) * 5} look={-0.8} />
                {splash(t, a + 0.48, 950 - i * 24, 880, 0.75)}
              </g>
            );
          })}
        </Place>
        <Big t={t} a={ero} b={so + 0.2} x={960} y={200} s={170}>
          erosion
        </Big>
      </Iris>
      {t > so + 0.0 && (
        <Iris id="i6c" x={1400} y={300} p={pr(t, so, so + 0.45, ei)}>
          <Peak t={t} v={pv} d={1} />
          <g>
            <path d={`M860 ${lineY}H1840`} stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeDasharray="34 24" />
            <path d={`M860 ${lineY}H1840`} stroke={RED} strokeWidth={8} strokeLinecap="round" strokeDasharray="34 24" />
            {/* a tailor's tape hangs from where the top used to be */}
            <g transform={`translate(${tipX + 310} ${lineY}) rotate(${sn(t, 1.9) * 2})`} {...J} strokeWidth={5}>
              <rect x={-34} y={0} width={68} height={330} rx={6} fill="#ffe27a" />
              {[...Array(15)].map((_, i) => (
                <path key={i} d={`M-32 ${14 + i * 21}h${i % 5 ? 20 : 38}`} strokeWidth={4} />
              ))}
              <circle r={15} fill={RED} />
            </g>
            <path d={`M${tipX} ${lineY + 12}V${tipY - 8}`} stroke={RED} strokeWidth={9} opacity={cl(sink * 6)} />
            <path d={`M${tipX - 20} ${tipY - 30}L${tipX} ${tipY - 6}L${tipX + 20} ${tipY - 30}`} stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={cl(sink * 3 - 0.6)} />
            {[...Array(9)].map((_, i) => {
              const q = (t * 0.55 + i / 9) % 1,
                s = i % 2 ? 1 : -1;
              return <Crumb key={i} t={t} x={tipX + s * (24 + q * 330)} y={tipY + 16 + q * 480 - Math.abs(Math.sin(q * 15)) * 46} r={19 + q * 14} a={s * q * 700} feel="joy" seed={i} legs={false} />;
            })}
          </g>
          <Layer v={f}>
            <Girl t={t} id="shock" x={470} y={1062} gh={740} mood={t > shr - 0.3 ? 'shock' : 'worry'} lx={0.8} ly={-0.6} a={-2 + sn(t, 0.2) * 0.4} />
            <Fossil t={t} x={900} y={1066 + sink * 46} s={0.82} feel="alarm" lx={0.7} ly={-0.9} snow={1} />
            <Snowbank y={1046} />
          </Layer>
          <Drift t={t} n={26} />
          <Big t={t} a={shr} x={560} y={170} s={118}>
            shrinking?
          </Big>
        </Iris>
      )}
    </g>
  );
};

/* 7  First, follow the crumbs. Rivers carry them down to the ground floor ... Your rice may be growing in a bit of mountain. */
const Raft: React.FC<{t: number; x: number; y: number; s?: number; a?: number; feel?: 'joy' | 'shock' | 'go'; flip?: boolean}> = ({t, x, y, s = 1, a = 0, feel = 'joy', flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`}>
    {[0, 1, 2].map((i) => (
      <Crumb key={i} t={t} x={-190 + i * 108} y={-62 - Math.abs(sn(t, 0.5, i * 0.22)) * 12} r={[48, 58, 50][i]} seed={i * 4 + 1} vest feel={feel} wave={i === 1} bag={i === 0} look={0.8} a={sn(t, 0.7, i * 0.2) * 5} />
    ))}
    <g {...J} strokeWidth={6}>
      <path d="M196 -40V-250" stroke={OUT} strokeWidth={16} />
      <path d="M196 -40V-250" stroke="#f0b878" strokeWidth={8} />
      <path d={`M200 -250Q${240 + sn(t, 0.5) * 10} ${-268} 280 -246L262 -214L282 -184Q240 -204 200 -186Z`} fill={RED} />
    </g>
    <Crumb t={t} x={152} y={-52 - Math.abs(sn(t, 0.4)) * 14} r={34} seed={9} hat vest feel={feel === 'shock' ? 'shock' : 'joy'} wave look={0.9} />
    <g {...J} strokeWidth={6}>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={-262 + i * 104} y={-34} width={108} height={44} rx={22} fill="url(#gWood)" />
          <circle cx={-262 + i * 104 + 86} cy={-12} r={12} fill="#ffe0b0" strokeWidth={4} />
        </g>
      ))}
      <path d="M-226 -36Q-218 -12 -226 12M222 -36Q230 -12 222 12" stroke="#fff3d8" strokeWidth={12} fill="none" />
    </g>
  </g>
);
const Bowl: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J} strokeWidth={6}>
    <path d="M-104 -52Q-96 -112 -40 -116Q0 -146 44 -114Q98 -108 104 -52Z" fill="#fffdf4" />
    {[...Array(18)].map((_, i) => (
      <ellipse key={i} cx={-78 + rnd(i) * 156} cy={-66 - rnd(i * 3) * 38} rx={12} ry={5} transform={`rotate(${rnd(i * 5) * 120 - 60} ${-78 + rnd(i) * 156} ${-66 - rnd(i * 3) * 38})`} fill="#fff" stroke="#d9cfae" strokeWidth={3} />
    ))}
    <path d="M-120 -58H120Q112 44 38 50H-38Q-112 44 -120 -58Z" fill="url(#gCoral)" />
    <path d="M-104 -30Q0 -6 104 -30" stroke="#ffe0b0" strokeWidth={9} fill="none" />
    {[-46, 46].map((d, i) => (
      <path key={d} d={`M${d * 3.1} -76q${14 * sn(t, 1.6, i * 0.3)} -24 0 -46t0 -40`} stroke="#fff" strokeWidth={11} fill="none" opacity={0.75} />
    ))}
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const fall = wd(7, 'down') - 0.32,
    ground = wd(7, 'ground') + 0.0,
    these = wd(7, 'These') - 0.1,
    sed = wd(7, 'sediments'),
    rich = wd(7, 'rich'),
    rice = wd(7, 'Your') - 0.2,
    grow = wd(7, 'growing'),
    bow = wd(7, 'bit') - 0.05;
  const x = (t - L(7) + 0.4) * 620,
    bob = (k: number) => Math.sin(x / 210 + k) * 17;
  const rv: View = {cx: 960, cy: 560, z: 1.04};
  const fv: View = knock({cx: 1394, cy: 720 + pr(t, fall, ground) * 60, z: 1.56}, t, fall + 0.45, 10),
    fq = cl((t - fall - 0.05) / 0.62);
  const v = fly(t, [[ground, 960, 540, 1.02], [wd(7, 'wide'), 960, 550, 1.06], [these, 900, 590, 1.12], [sed - 0.05, 960, 1040, 0.95], [rich, 940, 1070, 0.97], [rice + 0.4, 820, 1150, 1.12]]);
  const path = pr(t, ground + 0.1, sed, lin),
    rx = kf(path, [[0, 1010], [0.25, 760], [0.55, 800], [1, 260]], lin),
    ry = kf(path, [[0, 528], [0.25, 590], [0.55, 700], [1, 930]], lin),
    rs = kf(path, [[0, 0.1], [0.25, 0.22], [0.55, 0.4], [1, 0.72]], lin);
  const X = [...Array(40)].map((_, i) => -300 + i * 64);
  const lay = (y: number, k: number) => X.map((q) => `L${q} ${y + Math.sin(q / 230 + k) * 12 + (k === 0 ? 0 : cl((q - 760) / 420) * -150)}`).join('');
  const gv = fly(t, [[rice, 960, 610, 1.18], [grow, 980, 560, 1.04], [LE(7) + 0.6, 980, 580, 1.12]]),
    KG = 900,
    [bx, by] = at('sit', 960, 905, KG, 333, 512),
    b = pr(t, bow, bow + 0.3) * (1 - 0.6 * pr(t, bow + 0.45, bow + 0.7));
  return (
    <g>
      <Paint />
      {t < fall + 0.3 && (
        <g>
          <Roll id="river" x={x * 0.55} v={rv} d={1} />
          {/* our own stretch of river, with the raft on it */}
          {[0, 1, 2].map((k) => {
            const y = 800 + k * 84,
              sh = -(x * (0.8 + k * 0.25)) % 240;
            return (
              <g key={k}>
                {k === 1 && <Raft t={t} x={900 + sn(t, 3.1) * 60} y={874 + bob(0)} s={1.18} a={Math.cos(x / 210) * 6} />}
                <path d={`M${sh - 240} 1200V${y}` + [...Array(11)].map((_, i) => `q60 ${-42 + sn(t, 0.9, i * 0.2 + k) * 8} 120 0t120 0`).join('') + 'V1200Z'} fill={['#6fe0e4', '#45c8dc', '#2fb2d2'][k]} stroke="#fff" strokeWidth={9} opacity={0.95} />
                {[...Array(7)].map((_, i) => {
                  const q = (((rnd(i + k * 9) * 2400 - x * (0.8 + k * 0.25)) % 2400) + 2400) % 2400;
                  return <path key={i} d={`M${q - 200} ${y + 40 + rnd(i * 3) * 30}q30 -14 60 0t60 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity=".8" />;
                })}
              </g>
            );
          })}
          {[0, 1].map((i) => {
            const q = (((i * 1500 + 1700 - x * 1.35) % 3000) + 3000) % 3000 - 300;
            return (
              <g key={i} transform={`translate(${q} 1090)`} {...J} strokeWidth={8}>
                <path d="M-250 60L-262 -30L-196 -96L-150 -160L-40 -186L70 -170L150 -110L214 -70L250 10L244 60Z" fill="#ffe3c4" />
                <path d="M70 -170L150 -110L214 -70L250 10L244 60H90L130 -40L60 -110Z" fill="#a08ab8" opacity=".34" stroke="none" />
                <path d="M-196 -96L-150 -160L-40 -186L-80 -120L-150 -60Z" fill="#fff" opacity=".55" stroke="none" />
                <path d="M-80 -120L-20 -60L-40 40M-20 -60L60 -110" fill="none" stroke="#c79a78" strokeWidth={5} />
              </g>
            );
          })}
          {[...Array(5)].map((_, i) => (
            <g key={i}>{splash(t, L(7) - 0.2 + i * 0.62, 1210, 880 + bob(0), 1)}</g>
          ))}
        </g>
      )}
      {t > fall && t < ground + 0.5 && (
        <Iris id="i7f" x={960} y={760} p={pr(t, fall, fall + 0.26, ei)}>
          <Place id="plateau" v={fv} d={1}>
            {[...Array(40)].map((_, i) => {
              const q = (t * 1.6 + rnd(i)) % 1;
              return <rect key={i} x={1862 + rnd(i * 3) * 66 - q * 8} y={680 + q * 420} width={9} height={90} rx={5} fill="#fff" opacity={0.85 * Math.sin(q * Math.PI)} />;
            })}
            {[0, 1, 2, 3].map((i) => (
              <Glow key={i} x={1800 + i * 44} y={1080 + sn(t, 1.1, i * 0.25) * 14} r={110 + sn(t, 0.8, i * 0.3) * 14} c="#ffffff" />
            ))}
            <Raft t={t} x={1908 - fq * 24} y={690 - Math.sin(Math.min(1, fq * 2.4) * Math.PI) * 60 + fq * fq * 480} s={0.58} a={-10 - fq * 66} feel="shock" flip />
          </Place>
          <Big t={t} a={wd(7, 'down') - 0.1} x={700} y={240} s={170}>
            whee!
          </Big>
        </Iris>
      )}
      {t > ground - 0.1 && t < rice + 0.6 && (
        <Iris id="i7g" x={1010} y={560} p={pr(t, ground - 0.1, ground + 0.32, ei)}>
          <Layer v={v}>
            <Pic id="plains" x={-96} y={-54} w={2112} />
            <Clouds t={t} y={150} n={3} c="#ffffff" o={0.75} v={26} />
            <Shimmer t={t} x0={60} x1={700} y0={740} y1={1000} n={30} c="#ffffff" o={0.75} />
            {/* under the river: this is where they find their seats */}
            <g {...J} strokeWidth={7} transform={`translate(0 ${70 * (1 - pr(t, these, these + 0.3))})`}>
              <path d={'M-300 2300V1062' + lay(1072, 0) + 'V2300Z'} fill="#5fd3e4" />
              <path d="M668 1064H2300V1700H800Z" fill="#e2b384" stroke="none" />
              {(['#ffe6b0', '#f7c98a', '#eab07a', '#f9d9a8', '#dca06c'] as string[]).map((c, k) => (
                <path key={k} d={`M-300 2300V${1310 + k * 78}` + lay(1310 + k * 78, k + 1) + 'V2300Z'} fill={mixc(c, ['#c98a52', '#b97844', '#a96a3c', '#b97844', '#9c6238'][k], 0.55 * pr(t, rich, rich + 0.6))} strokeOpacity={k ? 0.45 : 1} />
              ))}
              <path d={'M640 1064H2300V1160' + X.filter((q) => q > 700).reverse().map((q, i) => `L${q} ${1150 + (i % 2) * 26}`).join('') + 'Z'} fill="#8ed36a" />
            </g>
            {[...Array(12)].map((_, i) => (
              <path key={i} d={`M${880 + i * 96} 1186q${-14 + rnd(i) * 28} 50 0 ${90 + rnd(i * 3) * 60}m0 -60l${i % 2 ? 22 : -22} 40`} stroke="#fff3d8" strokeWidth={7} fill="none" strokeLinecap="round" opacity=".9" />
            ))}
            <Bubbles t={t} n={14} x0={0} x1={760} y0={1290} y1={1080} r={9} seed={4} />
            <path transform={`translate(0 ${70 * (1 - pr(t, these, these + 0.3))})`} d={'M-300 1066' + X.filter((q) => q < 720).map((q) => `L${q} ${1068 + sn(t, 1.3, q / 400) * 7}`).join('')} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" />
            {[...Array(27)].map((_, i) => {
              const row = 2 - Math.floor(i / 9),
                col = i % 9,
                a = these + 0.35 + Math.floor(i / 9) * 0.5 + rnd(i) * 0.3,
                q = pr(t, a, a + 0.75, (z) => z * z * (3 - 2 * z)),
                X1 = 20 + col * 94 + (row % 2) * 40,
                Y1 = 1290 + row * 78 - cl((X1 - 760) / 420) * 150;
              return q <= 0 ? null : <Crumb key={i} t={t} x={mix(X1 - 160, X1, q) + Math.sin(q * 9) * 26 * (1 - q)} y={mix(1060, Y1, q)} r={43} seed={i} legs={false} bag={col % 4 === 1 && q < 1} vest={false} feel={t > rich + 0.2 ? (i % 3 ? 'sleep' : 'joy') : q < 1 ? 'shock' : 'joy'} a={(1 - q) * 160 * (i % 2 ? 1 : -1)} />;
            })}
            {t < sed + 0.3 && <Raft t={t} x={rx} y={ry + sn(t, 0.9) * 5 * rs} s={rs} a={sn(t, 1.1) * 3} flip />}
            <Girl t={t} id="point" x={1270} y={1046} gh={500} flip mood="laugh" lx={0.6} ly={0.2} shadow="#3f6b2e" />
            <Worm t={t} x={mix(1500, 1120, pr(t, sed, rice + 0.5, lin))} y={1330} />
            <Sparks t={t} n={t > rich ? 14 : 0} x={0} y={1270} w={1600} h={260} c="#fff6c0" r={26} />
          </Layer>
          <Dialled t={t} a={ground - 0.02} b={these - 0.2} f={mix(1, 0, pr(t, ground + 0.05, wd(7, 'floor') + 0.1, back))} />
          <Big t={t} a={wd(7, 'plains') - 0.05} b={these + 0.22} x={960} y={880} s={170} c="#2c8a3c">
            plains
          </Big>
          <Big t={t} a={sed} b={rice + 0.1} x={760} y={150} s={132} c="#a5501f">
            sediments
          </Big>
        </Iris>
      )}
      {t > rice && (
        <Iris id="i7r" x={960} y={900} p={pr(t, rice, rice + 0.42, ei)} c="#fff3b0">
          <Place id="plains" v={gv} d={0.6} />
          <g opacity={pr(t, rice + 0.1, rice + 0.9)}>
            <Place id="plains_lit" v={gv} d={0.6} />
          </g>
          <Layer v={gv}>
            {[...Array(21)].map((_, i) => (
              <Seedling key={i} t={t} x={-120 + i * 108} y={905} p={popIn(t, rice + 0.15 + Math.abs(i - 10) * 0.05, 0.5)} s={1.7} gold={0.25 * rnd(i)} seed={i} />
            ))}
            <Fossil t={t} x={385} y={950} s={0.82} feel={t > grow ? 'smug' : 'calm'} lx={0.9} ly={-0.2} />
            <Girl t={t} id="sit" x={960} y={926} gh={KG} mood={t > bow ? 'laugh' : 'happy2'} lx={sn(t, 3) * 0.2} ly={0.75} shadow="#3f6b2e" />
            <Bowl t={t} x={bx} y={by + 6 + sn(t, 2.8) * 2} s={0.8} />
            <g transform={`translate(${bx + 20 + pr(t, wd(7, 'rice') + 0.05, grow, eo) * 270} ${by - 110 - pr(t, wd(7, 'rice') + 0.05, grow, eo) * 190 + sn(t, 1.4) * 8}) rotate(${sn(t, 1.8) * 14 - 20}) scale(${1.5 * popIn(t, wd(7, 'rice') + 0.05)})`} {...J} strokeWidth={5}>
              <ellipse rx={36} ry={15} fill="#fff" />
              <path d="M-20 -5Q0 -12 18 -6" stroke="#ffe9a8" strokeWidth={5} fill="none" />
              <circle cx={-6} cy={0} r={3} fill={OUT} stroke="none" />
              <circle cx={10} cy={0} r={3} fill={OUT} stroke="none" />
            </g>
            <g {...J} strokeWidth={8}>
              <path d={'M-300 1500V930' + [...Array(18)].map((_, i) => `Q${-300 + i * 140 + 70} ${905 + (i % 2) * 24} ${-300 + i * 140 + 140} 930`).join('') + 'V1500Z'} fill="#b9743f" />
              <path d={'M-300 930' + [...Array(18)].map((_, i) => `Q${-300 + i * 140 + 70} ${905 + (i % 2) * 24} ${-300 + i * 140 + 140} 930`).join('')} stroke="#8a5028" strokeWidth={8} fill="none" />
            </g>
            {[...Array(30)].map((_, i) => (
              <ellipse key={i} cx={rnd(i) * 1920} cy={965 + rnd(i * 3) * 130} rx={10 + rnd(i * 5) * 14} ry={7} fill={i % 2 ? '#d9955c' : '#9c5c30'} />
            ))}
            {[170, 420, 690, 960, 1240, 1500, 1760].map((q, i) => (
              <Crumb key={i} t={t} x={q} y={990 + (i % 2) * 16 + (i === 3 ? b * 14 : 0)} r={i === 3 ? 58 : 44} seed={i * 4 + 1} legs={false} hat={i === 3} feel={i === 3 && b > 0.1 ? 'bow' : 'joy'} a={i === 3 ? b * 26 : sn(t, 1.6, i * 0.2) * 5} />
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Seedling key={i} t={t} x={[1300, 1410, 1520, 1630, 1740, 1850][i]} y={936} p={popIn(t, grow - 0.4 + i * 0.07, 0.5)} s={2.1 + 0.4 * rnd(i)} gold={0.55 * pr(t, grow, LE(7) + 0.4)} seed={i + 30} />
            ))}
          </Layer>
          <Motes t={t} n={34} c="#fff3b0" o={0.9} r={5} />
        </Iris>
      )}
    </g>
  );
};
const Worm: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`} {...J}>
    {[OUT, '#ff9db0'].map((c, i) => (
      <path key={c} d={`M150 0Q120 ${-24 + sn(t, 0.8) * 16} 90 0T30 0T-20 ${-10}`} stroke={c} strokeWidth={i ? 28 : 40} fill="none" />
    ))}
    <circle cx={-26} cy={-18} r={9} fill="#fff" strokeWidth={3} />
    <circle cx={-6} cy={-20} r={9} fill="#fff" strokeWidth={3} />
    <circle cx={-29} cy={-17} r={4} fill={OUT} stroke="none" />
    <circle cx={-9} cy={-19} r={4} fill={OUT} stroke="none" />
    <path d="M-28 -2Q-18 6 -8 -2" strokeWidth={4} fill="none" />
  </g>
);
/* the arrow over the lift door, dropping in for a moment */
const Dialled: React.FC<{t: number; a: number; b: number; f: number; broken?: number}> = ({t, a, b, f, broken}) =>
  t < a || t > b ? null : (
    <g transform={`translate(0 ${-300 * (1 - pr(t, a, a + 0.3, back) + pr(t, b - 0.25, b, ei))})`}>
      <Dial t={t} x={960} y={222} s={1.15} f={f} broken={broken} />
    </g>
  );

/* 8  And at the top? The engine never stopped. Erosion takes away, but the push gives back ... still rising. */
const S8: React.FC<T> = ({t}) => {
  const eng = wd(8, 'The') - 0.12,
    take = wd(8, 'Erosion') - 0.15,
    push = wd(8, 'push'),
    give = wd(8, 'gives'),
    him = wd(8, 'So') - 0.12,
    few = wd(8, 'few');
  const v = fly(t, [[L(8) - 0.4, 1000, 640, 1.5], [eng, 960, 560, 1.08]]);
  const e = knock(fly(t, [[eng, 700, 640, 1.4], [take + 0.4, 900, 620, 1.12]]), t, wd(8, 'stopped'), 10);
  const c = knock(fly(t, [[take, 960, 470, 1.12], [push, 960, 540, 1.0], [him, 960, 540, 1.03]]), t, give, 14, 0.8);
  const lose = pr(t, take + 0.45, push, eio),
    gain = pr(t, push, give + 0.75, back),
    amp = 640 - 62 * lose + 100 * gain,
    o: FoldSpec = {xl: 440 + 34 * gain, xr: 1480 - 34 * gain, y: 830, th: 66, n: 5, amp, s: 1, waves: 3, rough: 26, keep: 0.4, lean: 0.06, under: 520},
    [px, py] = foldPt(o, 0.5, 0),
    line = foldPt({...o, amp: 640}, 0.5, 0)[1];
  const ticks = [few - 0.02, wd(8, 'millimetres') + 0.1, wd(8, 'time') - 0.05],
    up = ticks.reduce((q, a) => q + pr(t, a, a + 0.22, back), 0),
    h = fly(t, [[him, 900, 520, 1.18], [him + 1.2, 960, 540, 1.02], [LE(8) + 0.6, 980, 530, 1.06]]),
    U = up * 7,
    KS = 640,
    [wx, wy] = at('sit', 560, 606 - U, KS, 333, 512);
  return (
    <g>
      <Paint />
      {t < eng + 0.6 && (
        <g>
          <Peak t={t} v={v} d={0.5} />
          <Layer v={v}>
            <Fossil t={t} x={1000} y={1000} s={1.25} feel="sad" lx={sn(t, 1.9)} ly={0.35} snow={1} />
            {[0, 1, 2, 3].map((i) => {
              const q = t - L(8) + 0.6 - i * 0.42;
              return <Crumb key={i} t={t} x={1180 - q * 420} y={1012 - Math.abs(Math.sin(q * 7)) * 56} r={38} seed={i * 4 + 1} bag wave feel="joy" look={-0.8} />;
            })}
          </Layer>
          <Drift t={t} n={34} />
        </g>
      )}
      <Iris id="i8" x={960} y={700} p={t < take + 0.6 ? pr(t, eng, eng + 0.42, ei) : 0}>
        <Place id="deep" v={e} d={0.55} />
        <Layer v={e}>
          <Slab t={t} id="8b" x={1180 + (t - eng) * 10} y={440} w={2200} h={500} dir={-1} kind="asia" mood="grr" sweat={1} />
          <Slab t={t} id="8a" x={1196 + (t - eng) * 10} y={440} w={2600} h={500} mood="push" sweat={1.4} plate="ENGINE" />
          <Gear x={330} y={425} r={100} a={t * 80} />
          <Gear x={508} y={465} r={66} a={-t * 121 + 14} c="url(#gCoral)" />
          {[...Array(8)].map((_, i) => {
            const q = (t * 1.3 + i / 8) % 1;
            return <circle key={i} cx={1186 + (t - eng) * 10 + (i % 2 ? 1 : -1) * q * 100} cy={432 - q * 90} r={10 + q * 30} fill="#fff" opacity={0.85 * (1 - q)} />;
          })}
          <Snail t={t} x={mix(100, 1700, pr(t, eng, take + 0.6, lin))} y={1010} s={0.95} />
        </Layer>
      </Iris>
      {t > take && t < him + 0.6 && (
        <Iris id="i8c" x={960} y={300} p={pr(t, take, take + 0.42, ei)}>
          <Peak t={t} v={{cx: 470, cy: 330, z: 1.5}} d={1} />
          <Layer v={c}>
            <Squeeze t={t} id="8c" o={o} snow={1} lift={40} h={600} a={t > push - 0.1 ? 'grr' : 'push'} grey={0.12}>
              <Shell t={t} x={px} y={py + 182} s={0.54} stone={0.5} feel={t > give ? 'smug' : 'alarm'} ly={t > push ? 0.7 : -0.8} />
            </Squeeze>
            <path d={`M${px - 420} ${line}H${px + 420}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeDasharray="30 24" />
            <path d={`M${px - 420} ${line}H${px + 420}`} stroke={OUT} strokeWidth={6} strokeLinecap="round" strokeDasharray="30 24" />
            {/* what the weather takes: it never stops, not even while the push gives */}
            {[...Array(16)].map((_, i) => {
              const s = i % 2 ? 1 : -1,
                q = (t * 0.42 + i / 16) % 1,
                u = 0.5 + s * (0.02 + q * 0.44),
                [qx, qy] = foldPt(o, u, 0);
              return <Crumb key={i} t={t} x={qx + s * 12} y={qy - 26 - Math.abs(Math.sin(q * 26)) * 34} r={27} seed={i} bag={i % 3 === 0} feel="joy" legs={false} a={s * q * 720} />;
            })}
            {[-1, 1].map((s) => (
              <g key={s} transform={`translate(${px + s * 520 + sn(t, 4, s * 0.2) * 24} ${230})`}>
                <g {...J} strokeWidth={7}>
                  <path d="M-150 40Q-196 34 -186 -8Q-176 -46 -130 -38Q-116 -96 -48 -90Q-10 -130 46 -98Q104 -104 118 -46Q176 -50 180 0Q180 40 140 40Z" fill="#eaf0ff" />
                </g>
                {[...Array(9)].map((_, i) => {
                  const q = (t * 1.5 + rnd(i + s)) % 1;
                  return <path key={i} d="M0 -22Q12 2 0 8Q-12 2 0 -22Z" transform={`translate(${-140 + i * 34 - q * 20} ${60 + q * 230}) scale(1.2)`} fill="#7fdcff" {...J} strokeWidth={3} opacity={1 - q * 0.6} />;
                })}
              </g>
            ))}
            <Force t={t} a={push} x={60} y={700} l={330} w={56} />
            <Force t={t} a={push + 0.08} x={1860} y={700} l={330} r={180} w={56} c="#8f73dc" />
            <Force t={t} a={give} x={960} y={920} l={330} r={-90} w={76} c="#2fae5a" />
          </Layer>
          <Big t={t} a={wd(8, 'takes')} b={push - 0.05} x={960} y={960} s={118}>
            takes away
          </Big>
          <Big t={t} a={give} b={him + 0.15} x={960} y={990} s={118} c="#1f9147">
            gives back
          </Big>
        </Iris>
      )}
      {t > him && (
        <Iris id="i8h" x={960} y={460} p={pr(t, him, him + 0.42, ei)}>
          <Peak t={t} v={h} d={0.45} />
          <Layer v={h}>
            <g transform={`translate(0 ${-U})`}>
              <Fossil t={t} x={560} y={1040} s={1.36} feel={up > 0.2 ? 'alarm' : 'grump'} ly={-0.9} snow={1} sq={ticks.reduce((q, a) => q + jelly(t, a + 0.1, 0.03), 0)} />
              <path d="M860 850H985" stroke={OUT} strokeWidth={20} strokeLinecap="round" />
              <path d="M860 850H980" stroke={RED} strokeWidth={11} strokeLinecap="round" />
            </g>
            <Snowbank y={1034} seed={4} />
            <Girl t={t} id="sit" x={560} y={618 - U} gh={KS} mood={up > 0.5 ? 'happy2' : 'calm'} lx={up > 0.1 ? 0.7 : 0} ly={0.8} />
            <Watch t={t} x={wx} y={wy - 4} />
            {/* the measuring stick stands in the snow and does not move */}
            <g transform="translate(990 1060)" {...J} strokeWidth={6}>
              <rect x={0} y={-860} width={74} height={880} rx={10} fill="#ffe27a" />
              {[...Array(120)].map((_, i) => (
                <path key={i} d={`M3 ${-14 - i * 7}h${i % 10 ? (i % 5 ? 18 : 28) : 44}`} strokeWidth={i % 10 ? 2.4 : 4.5} strokeLinecap="butt" />
              ))}
            </g>
            <Force t={t} a={wd(8, 'rising') - 0.1} x={170} y={960} l={330} r={-90} w={62} c="#2fae5a" />
          </Layer>
          <Lens t={t} a={wd(8, 'rising') + 0.35} x={1480} y={620} up={up} />
          <Drift t={t} n={26} />
          <Big t={t} a={wd(8, 'still')} b={few - 0.1} x={1440} y={170} s={118} c="#1f9147">
            still rising
          </Big>
        </Iris>
      )}
    </g>
  );
};
/* a pocket watch, for a very long wait */
const Watch: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`} {...J} strokeWidth={5}>
    <rect x={-9} y={-66} width={18} height={18} rx={4} fill="url(#gBrass)" />
    <circle r={50} fill="url(#gBrass)" />
    <circle r={38} fill="#fffdf4" strokeWidth={4} />
    {[0, 90, 180, 270].map((g) => (
      <path key={g} d="M0 -33V-26" transform={`rotate(${g})`} strokeWidth={4} />
    ))}
    <path d="M0 6V-27" stroke={RED} strokeWidth={5} transform={`rotate(${t * 200})`} />
    <path d="M0 4V-18" strokeWidth={6} transform={`rotate(${t * 16})`} />
  </g>
);
/* the same pointer and stick, seen through a big glass */
const Lens: React.FC<{t: number; a: number; x: number; y: number; up: number}> = ({t, a, x, y, up}) => {
  const p = popIn(t, a, 0.45);
  return p <= 0 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 3.4) * 5}) scale(${p})`} {...J}>
      <path d="M190 190L330 330" strokeWidth={74} />
      <path d="M190 190L330 330" stroke="#fb6a55" strokeWidth={54} />
      <circle r={286} fill="url(#gBrass)" strokeWidth={8} />
      <clipPath id="lens8">
        <circle r={250} />
      </clipPath>
      <g clipPath="url(#lens8)">
        <rect x={-260} y={-260} width={520} height={520} fill="#bfe8fb" />
        <rect x={20} y={-300} width={260} height={600} fill="#ffe27a" strokeWidth={7} />
        {[...Array(9)].map((_, i) => (
          <path key={i} d={`M24 ${240 - i * 74}h${i % 5 ? 58 : 58}`} strokeWidth={8} strokeLinecap="butt" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <Txt key={i} x={i === 3 ? 148 : 128} y={104 - i * 74} s={i === 3 ? 34 : 42} c={OUT}>
            {i === 3 ? '3 mm' : i}
          </Txt>
        ))}
        <path d={`M-150 ${-20 + sn(t, 0.8) * 8}V-150M-190 ${-112}L-150 -156L-110 -112`} stroke="#2fae5a" strokeWidth={22} fill="none" />
        <g transform={`translate(0 ${92 - up * 74})`}>
          <path d="M-280 -34H-70L10 0L-70 34H-280Z" fill={RED} strokeWidth={7} />
          <path d="M-260 -18H-80" stroke="#ffb0a2" strokeWidth={9} />
        </g>
      </g>
      <circle r={250} fill="none" strokeWidth={8} />
      <path d="M-180 -120A216 216 0 0 1 -60 -206" stroke="#fff" strokeWidth={20} fill="none" />
    </g>
  );
};

/* 9  Think of that little shell. All it wanted was a quiet life ... And it is still going up. */
const Duck: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y + sn(t, 1.4) * 4}) rotate(${sn(t, 1.7) * 7}) scale(${s})`} {...J} strokeWidth={5}>
    <path d="M-46 -8Q-56 -38 -30 -30Q-6 -26 0 -40Q-14 -78 18 -84Q50 -84 48 -54Q48 -42 40 -36Q58 -16 36 0H-26Q-42 0 -46 -8Z" fill="#ffd23a" />
    <path d="M44 -64L70 -58L46 -48Z" fill="#ff8a3a" />
    <circle cx={26} cy={-64} r={5} fill={OUT} stroke="none" />
  </g>
);
const S9: React.FC<T> = ({t}) => {
  const all = wd(9, 'All') - 0.2,
    today = wd(9, 'Today') - 0.2,
    best = wd(9, 'best'),
    still = wd(9, 'And') - 0.1,
    up = wd(9, 'up') - 0.02,
    recap = LE(9) + 2.1;
  const a = fly(t, [[L(9) - 0.4, 960, 740, 1.5], [all + 0.3, 960, 800, 2.1]]);
  const s = fly(t, [[all, 960, 760, 1.9], [wd(9, 'life'), 960, 730, 1.55], [today + 0.3, 960, 720, 1.42]]);
  const g = fly(t, [[today, 1160, 800, 2.1], [today + 0.35, 1160, 790, 2.0], [best + 0.2, 960, 560, 1.06], [still + 0.4, 940, 550, 1.02], [recap, 960, 540, 1.06]]);
  const lift = pr(t, still + 0.2, recap + 7, lin) * 150 + 46 * pr(t, up, up + 0.4, back),
    snap = popIn(t, up + 0.05, 0.4),
    cab = pr(t, still, still + 0.42, back);
  return (
    <g>
      <Paint />
      {t < all + 0.6 && (
        <g>
          <Peak t={t} v={a} d={0.36} />
          <Layer v={a}>
            <Fossil t={t} x={960} y={1010} s={1.2} snow={1} feel="sad" lx={kf(t, [[L(9), 0], [L(9) + 0.7, -0.7], [all, 0.2]])} ly={-0.5} />
          </Layer>
          <Drift t={t} n={40} />
        </g>
      )}
      <Iris id="i9" x={960} y={620} p={t < today + 0.6 ? pr(t, all, all + 0.5, ei) : 0} c="#d8fbff">
        <Place id="sea" v={s} d={0.6} />
        <Bubbles t={t} n={26} />
        <Layer v={s}>
          <ellipse cx={960} cy={1012} rx={330} ry={26} fill="#6a7fb0" opacity=".3" />
          <Shell t={t} x={960} y={796 + sn(t, 2.6) * 5} s={1.12} feel={t > wd(9, 'quiet') ? 'smug' : 'sleep'} a={sn(t, 2.6) * 2.4}>
            <g {...J} strokeWidth={6}>
              <path d="M-104 -72Q-60 -140 0 -140Q70 -140 104 -66Q0 -108 -104 -72Z" fill="#9fdcff" />
              {[-56, -18, 22, 60].map((q, i) => (
                <circle key={i} cx={q} cy={-104 - (i % 2) * 14} r={9} fill="#fff" strokeWidth={4} />
              ))}
            </g>
          </Shell>
          <g {...J} strokeWidth={8}>
            <path d="M-300 -150H300Q290 0 190 14H-190Q-290 0 -300 -150Z" transform="translate(960 994)" fill="url(#gCream)" />
            <rect x={640} y={824} width={640} height={36} rx={18} fill="url(#gBrass)" />
            <path d="M770 1008L748 1034M1150 1008L1172 1034" stroke="#e0a030" strokeWidth={18} />
          </g>
          {[...Array(15)].map((_, i) => (
            <circle key={i} cx={660 + i * 43} cy={818 - rnd(i) * 26 + sn(t, 1.8, rnd(i)) * 5} r={26 + rnd(i * 3) * 22} fill="#fff" stroke="#a9dff0" strokeWidth={5} />
          ))}
          <Duck t={t} x={1200} y={792} s={1.05} />
          {[...Array(7)].map((_, i) => {
            const q = (t * 0.28 + i / 7) % 1;
            return <circle key={i} cx={760 + i * 66 + sn(t, 2, i * 0.2) * 24} cy={790 - q * 420} r={14 + rnd(i) * 20} fill="#fff" fillOpacity=".3" stroke="#fff" strokeWidth={4} opacity={1 - q} />;
          })}
          <g transform={`translate(560 980) rotate(${sn(t, 3) * 1.5})`} {...J} strokeWidth={6}>
            <rect x={-9} y={-190} width={18} height={196} rx={6} fill="url(#gWood)" />
            <rect x={-116} y={-280} width={232} height={104} rx={14} fill="#fff3d8" />
            <Txt x={0} y={-208} s={62} c={OUT}>
              quiet!
            </Txt>
          </g>
        </Layer>
        <Motes t={t} n={26} c="#ffffff" o={0.6} />
      </Iris>
      {t > today && (
        <Iris id="i9t" x={960} y={560} p={pr(t, today, today + 0.42, ei)} c="#ffe9a8">
          <Peak t={t} v={g} d={0.42} gold={1} wind={1.1} />
          <Rays x={250} y={150} c="#fff0b0" o={0.2} a={t * 4} n={16} />
          <Glow x={250} y={150} r={420 + 14 * sn(t, 2)} c="#fff3b8" />
          <Layer v={g}>
            <Girl t={t} id="summit" x={560} y={1030 - Math.abs(sn(t, 1.1)) * 16} gh={610} mood="laugh" a={sn(t, 2.2) * 2} />
            <g transform={`translate(0 ${-lift})`}>
              {cab > 0 && (
                <g transform={`translate(0 ${(1 - cab) * -1200})`}>
                  <Cabin t={t} x={1160} y={1010} s={0.94} f={2 + 0.86 * pr(t, up - 0.15, up + 0.12, back)} open={0.86} cable={900} broken={snap} />
                </g>
              )}
              <Fossil t={t} x={1160} y={1006} s={0.98} snow={1} feel={t > up + 1 ? 'smug' : t > up - 0.1 ? 'alarm' : t > still ? 'calm' : t > best - 0.1 ? 'joy' : 'calm'} lx={t > still ? 0 : -0.8} ly={t > still ? -0.7 : 0} />
            </g>
            <Snowbank y={1034} seed={2} />
          </Layer>
          <Drift t={t} n={40} />
          <Confetti t={t} a={up + 0.05} x={1160} y={330} n={80} v={1500} life={3.4} />
        </Iris>
      )}
      <Recap
        t={t}
        a={recap}
        rows={[
          'Mountains: high, with steep slopes.',
          'Plateaus: high, but flat. Many hold minerals.',
          'Plains: low, wide, flat. Rivers bring sediments.',
          'Erosion wears mountains down, crumb by crumb.',
          'Slabs still push, so the Himalayas still rise.',
        ]}
      />
      {t > recap && (
        <g>
          {[2, 1, 0].map((k, i) => (
            <g key={k} transform={`translate(128 ${352 + i * 118}) scale(${1.45 * popIn(t, recap + 0.5 + i * 0.4)})`} {...J} strokeWidth={4}>
              <circle r={35} fill={['#a9e58a', '#ffd76a', '#9fdcff'][k]} />
              <Icon k={k} />
            </g>
          ))}
          <g transform={`translate(1786 ${1000 - (t - recap) * 34 - Math.floor((t - recap) / 1.2) * 6})`} opacity={pr(t, recap + 0.1, recap + 0.4)}>
            <Cabin t={t} x={0} y={0} s={0.29} open={0.86} cable={2600} f={2} dial={false}>
              <Fossil t={t} x={0} y={-4} s={0.95} feel={(t - recap) % 3.4 < 1.7 ? 'grump' : 'smug'} ly={-0.8} shadow={0} />
            </Cabin>
          </g>
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#ffe2b0', 960, 620]},
  {C: S4, k: 'cut'},
  {C: S5, k: 'cut'},
  {C: S6, k: 'cut'},
  {C: S7, from: ['#7fe3ea', 960, 700]},
  {C: S8, from: ['#ffffff', 960, 620]},
  {C: S9, k: 'dis'},
];
