// "Who Invited the Monsoon?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Glow, L, LE, Layer, Motes, Pic, Place, Poof, Pop, Rays, Recap, Roll, Shimmer, Sparks, Streaks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Basket, Bag, Bird, Card, Cart, Chair, Dash, Drop, Duck, Fat, Ground, Guest, Hat, Heat, HoldUp, Ice, INKY, Kid, Leaf, LittleCloud, Neighbour, Paint, PaperLamp, PINK, Post, Pot, Puddle, Puff, Rice, Shade, Shots, Shower, Soil, Stroll, Sun, Thermo, Umbrella, at, hop, popIn, type Path, type Shot} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* ---- things several scenes share ---- */
/** a neighbour who comes up from behind a wall or a railing */
const Peek: React.FC<{t: number; a: number; x: number; y: number; s?: number; k: number; lx?: number; up?: number; wave?: number; mood?: any}> = ({t, a, x, y, s = 1, k, lx = 0, up = 1, wave = 0, mood = 'happy2'}) => {
  const p = pr(t, a, a + 0.4, back);
  if (t < a) return null;
  const id = `pk${Math.round(x)}_${Math.round(y)}`;
  return (
    <g>
      <clipPath id={id}>
        <rect x={x - 170 * s} y={y - 340 * s} width={340 * s} height={340 * s} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Neighbour t={t} x={x} y={y + (1 - p) * 170 * s - Math.abs(sn(t, 1.1, rnd(k + x))) * 5 * wave} s={s} k={k} lx={lx} up={up} wave={wave} mood={mood} />
      </g>
    </g>
  );
};
/* where people can look out of the painted street: [x, y of the edge they stand behind, size, who] */
const SILLS: [number, number, number, number][] = [
  [272, 497, 0.72, 0], [384, 497, 0.72, 4], [888, 466, 0.72, 2], [972, 466, 0.72, 1], [1330, 482, 0.76, 3], [1210, 482, 0.76, 6], [470, 266, 0.6, 5],
  [1240, 257, 0.62, 7], [1390, 257, 0.62, 1], [130, 768, 0.95, 3], [700, 740, 0.9, 5], [1130, 762, 0.95, 0], [1820, 772, 0.95, 2],
];
const Neighbours: React.FC<{t: number; a: number; gap?: number; lx?: (x: number) => number; up?: number; wave?: number; mood?: any; skip?: number[]}> = ({t, a, gap = 0.08, lx = () => 0, up = 1, wave = 0, mood, skip = []}) => (
  <g>{SILLS.map(([x, y, s, k], i) => (skip.includes(i) ? null : <Peek key={i} t={t} a={a + ((i * 5) % 13) * gap} x={x} y={y} s={s} k={k} lx={lx(x)} up={up} wave={wave && i % 2 ? wave : 0} mood={mood} />))}</g>
);
/** drawn waves in front of what floats */
const Waves: React.FC<{t: number; y: number; v?: number; o?: number; h?: number}> = ({t, y, v = 60, o = 1, h = 26}) => (
  <g opacity={o}>
    {[0, 1, 2].map((r) => {
      const Y = y + r * 58,
        w = 330 + r * 60,
        off = (((t * v * (0.7 + r * 0.35) + r * 140) % w) + w) % w;
      let d = `M${-w + off - w} 1300V${Y}`;
      for (let i = -2; i < 9; i++) d += `Q${i * w + off + w * 0.32} ${Y - h - r * 7} ${i * w + off + w * 0.6} ${Y}T${(i + 1) * w + off} ${Y}`;
      return (
        <g key={r}>
          <path d={d + 'V1300Z'} fill={['#58bfd8', '#3aa3c9', '#2a8bbb'][r]} opacity={0.93} />
          <path d={d} fill="none" stroke={r === 1 ? '#ffc6e0' : '#ffffff'} strokeWidth={7 - r} strokeLinecap="round" opacity=".85" />
        </g>
      );
    })}
  </g>
);
/** HIGH is heavy and drops; LOW is light and will not stay down */
const Word: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; text: string; heavy?: boolean; c: string; pulse?: number}> = ({t, a, b = 1e9, x, y, s = 150, text, heavy, c, pulse = -9}) => {
  if (t < a - 0.3 || t > b) return null;
  const out = 1 - pr(t, b - 0.25, b, ei),
    d = t - a,
    drop = heavy ? pr(t, a - 0.3, a, ei) : pr(t, a - 0.3, a + 0.6, eo),
    sq = heavy && d > 0 ? Math.exp(-d * 6) * Math.cos(d * 18) * 0.28 : 0,
    pu = 1 + 0.16 * hop(t, pulse, 1, 0.5),
    Y = heavy ? mix(y - 620, y, drop) : mix(y + 260, y, drop) + sn(t, 2.6) * 14;
  const ls = [...text];
  return (
    <g transform={`translate(${x} ${Y}) scale(${out * pu * (1 + sq)} ${out * pu * (1 - sq)})`} opacity={heavy ? 1 : cl(drop * 3)} fontFamily={fontFamily} fontWeight={800} textAnchor="middle" strokeLinejoin="round">
      {ls.map((ch, i) => (
        <g key={i} transform={`translate(${(i - (ls.length - 1) / 2) * s * 0.86} ${heavy ? 0 : sn(t, 1.9, i * 0.22) * 16}) rotate(${heavy ? 0 : sn(t, 2.3, i * 0.3) * 7})`}>
          <text fontSize={s} fill={c} stroke="#ffffff" strokeWidth={s * 0.3} paintOrder="stroke">
            {ch}
          </text>
          <text fontSize={s} fill={c} stroke={INKY} strokeWidth={s * 0.12} paintOrder="stroke">
            {ch}
          </text>
        </g>
      ))}
      <text y={s * 0.5} fontSize={s * 0.4} fill={INKY} stroke="#ffffff" strokeWidth={s * 0.14} paintOrder="stroke">
        pressure
      </text>
    </g>
  );
};
/** warm air over hot ground: few parcels, wide apart, rising. n of them between x0 and x1, from y1 up to y0 */
const Rising: React.FC<{t: number; a: number; x0: number; x1: number; y0?: number; y1: number; n?: number; warm?: number}> = ({t, a, x0, x1, y0 = -120, y1, n = 11, warm = 1}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const T0 = 3.4,
        q0 = (t - a) / T0 - i / n;
      if (q0 < 0) return null;
      const q = q0 % 1,
        x = mix(x0, x1, (i * 0.618) % 1);
      return <Puff key={i} t={t} x={x + sn(t, 2.6, i * 0.3) * 26 + (x - (x0 + x1) / 2) * q * 0.4} y={mix(y1, y0, q)} r={mix(26, 47, q) * cl(q * 9)} warm={warm} mood={i % 3 ? 'happy2' : 'laugh'} seed={i} />;
    })}
  </g>
);
/** cool air over cool ground: many parcels, packed tight, pressing down */
const Packed: React.FC<{t: number; a: number; x0: number; y1: number; cols?: number; rows?: number; press?: number; gap?: number}> = ({t, a, x0, y1, cols = 9, rows = 5, press = 0, gap = 76}) => (
  <g>
    {[...Array(rows)].map((_, r) =>
      [...Array(cols - (r % 2))].map((_, c) => {
        const s = a + r * 0.26 + rnd(c * 3 + r) * 0.22,
          p = pr(t, s, s + 0.45, (x) => x * x);
        if (t < s) return null;
        const Y = y1 - r * gap * 0.8 * (1 - press * 0.1);
        return <Puff key={r + '_' + c} t={t} x={x0 + c * gap + (r % 2) * gap * 0.5 + sn(t, 0.9, rnd(c + r * 9)) * 2.5} y={mix(-160, Y, p) + sn(t, 1.3, c * 0.2) * 2} r={43} sq={0.4 + press * 0.7 + (t < s + 0.65 ? hop(t, s + 0.42, 0.6, 0.23) : 0)} mood={press > 0.5 ? ((c + r) % 3 ? 'worry' : 'sly') : 'calm'} seed={c * 2 + r * 11} dir={c < cols / 2 ? 1 : -1} />;
      }),
    )}
  </g>
);

/* 0  Every summer, you and more than a billion others wait ... the guest is late. */
const S0: React.FC<T> = ({t}) => {
  const many = wd(0, 'more') + 0.1,
    phone = wd(0, 'Nobody') - 0.35,
    late = wd(0, 'late'),
    chair = wd(0, 'And', 2) - 0.1;
  const shots: Shot[] = [
    {
      a: 0,
      C: () => {
        const v = fly(t, [[0, 800, 440, 1.6], [1.5, 800, 460, 1.42], [many + 0.7, 960, 545, 1.03], [phone, 960, 520, 1.1]]);
        const cx = kf(t, [[wd(0, 'others') + 0.2, -220], [wd(0, 'guest') + 0.1, 1080], [wd(0, 'guest') + 0.35, 1120], [phone + 0.5, 1900]], lin),
          look = (x: number) => (t > wd(0, 'others') + 0.3 ? cl((cx - x) / 420, -1, 1) : 0.4),
          shy = t > wd(0, 'guest'),
          uh = at('lookup', 740, 1002, 640, 45, 840);
        return (
          <g>
            <Place id="street" v={v} d={1}>
              <Neighbours t={t} a={many} gap={0.09} lx={look} skip={[9, 10]} />
              <Sun t={t} x={655} y={176} r={48} ly={0.8} lx={0.4} />
              <Heat t={t} y={985} n={9} o={0.45} h={150} />
              <Ground x={740} y={1000} w={140} />
              <Umbrella t={t} x={uh[0]} y={uh[1]} s={0.72} a={-9 + sn(t, 2.2) * 2} mood={shy ? 'worry' : 'happy2'} lx={look(740)} ly={-0.9} />
              <Kid t={t} id="lookup" x={740} y={1002} gh={640} mood={shy ? 'happy2' : t > 1.35 && t < 1.9 ? 'shock' : 'calm'} lx={t < many ? 0.5 + sn(t, 3) * 0.4 : look(740)} ly={-0.9} />
              <Bird t={t} x={mix(180, 712, pr(t, 0.35, 1.35, eo))} y={mix(130, 350, pr(t, 0.35, 1.35, lin)) - Math.sin(pr(t, 0.35, 1.35, lin) * Math.PI) * 60 - hop(t, 1.35, 16, 0.25)} s={0.62} fly={t < 1.35 ? 1 : 0} mood={t > 2 ? 'happy2' : 'calm'} />
              {t > wd(0, 'others') && <LittleCloud t={t} x={cx} y={205 + sn(t, 1.5) * 12} s={1.05} mood={shy ? 'worry' : 'happy2'} blush={shy} lx={shy ? 0 : 0.8} ly={0.8} />}
            </Place>
            <Pop t={t} a={many} b={wd(0, 'wait') + 0.35} x={1250} y={128} s={100} c={PINK} edge="#ffffff">
              1,000,000,000 +
            </Pop>
          </g>
        );
      },
    },
    {
      a: phone,
      C: () => {
        const n = wd(0, 'number'),
          sh = t > n && t < n + 0.45 ? Math.sin(t * 70) * 13 : 0,
          ring = t < n ? sn(t, 0.16) * 2.5 : 0;
        return (
          <g>
            <Pic id="street_blur" x={-240 - (t - phone) * 60} y={-130} w={2450} />
            <Motes t={t} n={24} c="#ffffff" />
            <Kid t={t} id="lookup" x={470} y={1960} gh={1640} mood={t > n ? 'shock' : 'calm'} lx={0.95} ly={0.5} a={sn(t, 2.4) * 1 + 3} />
            <g transform={`translate(${1330 + sh} ${560 + (1 - pr(t, phone, phone + 0.5, back)) * 900}) rotate(${7 + ring}) scale(1.12)`} strokeLinejoin="round">
              {t < n && [1, 2, 3].map((i) => {
                const q = (t * 1.4 + i / 3) % 1;
                return <path key={i} d={`M${-250 - q * 130} -150Q${-300 - q * 150} 0 ${-250 - q * 130} 150M${250 + q * 130} -150Q${300 + q * 150} 0 ${250 + q * 130} 150`} stroke="#ffffff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={1 - q} />;
              })}
              <rect x={-215} y={-400} width={430} height={800} rx={62} fill={INKY} />
              <rect x={-190} y={-374} width={380} height={748} rx={42} fill="url(#pIce)" />
              <rect x={-60} y={-356} width={120} height={22} rx={11} fill={INKY} />
              <circle cy={-160} r={112} fill="#ffffff" stroke={PINK} strokeWidth={10} />
              <g transform="translate(0 -146)">
                <Hat t={t} s={0.52} y={-14} />
                <Txt x={0} y={72} s={78} c={INKY}>
                  ?
                </Txt>
              </g>
              <Txt x={0} y={32} s={54} c={INKY}>
                The Guest
              </Txt>
              <g transform={`translate(0 100) scale(${t > n ? 1 + 0.25 * hop(t, n, 1, 0.35) : 1})`}>
                <Txt x={0} y={0} s={t > n ? 48 : 60} c={t > n ? '#e0245e' : '#6b78ae'}>
                  {t > n ? 'no number' : 'calling' + '...'.slice(0, 1 + (Math.floor(t * 5) % 3))}
                </Txt>
              </g>
              <circle cy={250} r={62} fill={t > n ? '#ff4d5a' : '#36c26b'} stroke={INKY} strokeWidth={8} />
              <path d="M-26 246Q-30 226 -14 228L-6 244L-14 252Q-4 268 12 272L18 262L32 272Q30 288 14 284Q-20 276 -26 246Z" transform={t > n ? 'rotate(135 0 252)' : undefined} fill="#fff" />
            </g>
          </g>
        );
      },
    },
    {
      a: chair,
      C: () => {
        const v = fly(t, [[chair, 960, 560, 1.03], [late - 0.7, 990, 590, 1.12], [late + 0.4, 1000, 650, 1.28], [LE(0) + 0.8, 1000, 650, 1.3]]),
          q = pr(t, chair, LE(0) + 0.8, lin),
          sx = mix(170, 1780, q),
          land = late - 0.12,
          bx = mix(1750, 905, pr(t, land - 0.7, land, eo)),
          by = mix(150, 765, pr(t, land - 0.7, land, lin)) - hop(t, land, 26, 0.3);
        return (
          <g>
            <Place id="fields" v={v} d={1}>
              <Sun t={t} x={sx} y={470 - Math.sin(q * Math.PI) * 90} r={88} lx={-0.4} ly={0.8} />
              <Heat t={t} y={960} n={12} />
              {/* a banner between two poles */}
              {[560, 1400].map((x) => (
                <rect key={x} x={x - 9} y={262} width={18} height={708} rx={8} fill="url(#pWood)" stroke={INKY} strokeWidth={6} />
              ))}
              <path d={`M560 282Q980 ${352 + sn(t, 2) * 8} 1400 282V402Q980 ${472 + sn(t, 2, 0.1) * 8} 560 402Z`} fill="url(#pPink)" stroke={INKY} strokeWidth={8} strokeLinejoin="round" />
              {[...'WELCOME'].map((ch, i) => {
                const u = (i - 3) / 3;
                return (
                  <Txt key={i} x={980 + u * 285} y={404 - u * u * 28 + sn(t, 2, 0.05) * 4} s={84}>
                    {ch}
                  </Txt>
                );
              })}
              <ellipse cx={905 - (q - 0.5) * 130} cy={968} rx={190} ry={20} fill="#6b4a86" opacity=".22" />
              <Chair t={t} x={905} y={968} s={0.92} cushion={pr(t, wd(0, 'some') - 0.1, wd(0, 'years') + 0.1, ei)} />
              <Bird t={t} x={bx} y={by - 12} s={0.95} fly={t < land ? 1 : 0} flip={t < land} mood={t > land + 0.2 ? 'sly' : 'calm'} />
              <Ground x={1185} y={985} w={130} />
              <Kid t={t} id="wait" x={1185} y={990} gh={560} mood={t > land ? 'sly' : 'worry'} lx={t > land - 0.5 ? -1 : 0.2} ly={t > land - 0.5 ? -0.1 : -0.3} a={sn(t, 2.6) * 1.5} />
              <Umbrella t={t} x={1392} y={905} s={0.62} a={14 + sn(t, 3) * 1.5} mood="worry" lx={-0.6} />
            </Place>
          </g>
        );
      },
    },
  ];
  return (
    <g>
      <Paint />
      <Shots t={t} list={shots} />
    </g>
  );
};

/* 1  One boy in Delhi has carried his umbrella for three weeks. He opened it once, indoors, to check. */
const S1: React.FC<T> = ({t}) => {
  const cut = wd(1, 'He') - 0.3,
    snap = wd(1, 'indoors') + 0.12;
  const wk = [wd(1, 'carried') - 0.1, wd(1, 'for') - 0.1, wd(1, 'three')];
  const shots: Shot[] = [
    {
      a: 0,
      C: () => {
        const X = (t - L(1)) * 330,
          v = fly(t, [[L(1) - 0.4, 960, 600, 1.12], [wk[0], 960, 560, 1.03], [cut + 0.5, 960, 550, 1.05]]),
          week = wk.filter((w) => t >= w).length;
        return (
          <g>
            <Roll id="street_blur" x={X} v={v} d={0.5} />
            <Layer v={v}>
              <Sun t={t} x={1920 - ((X * 3.1 + 200) % 2300)} y={270 - 60 * Math.sin((((X * 3.1 + 200) % 2300) / 2300) * Math.PI)} r={70} ly={0.7} />
              <rect x={-200} y={1012} width={2400} height={90} fill="#f6e4cd" opacity=".55" />
              <Post x={1560 - X} y={960} text="DELHI" s={1.05} />
              {[0, 1, 2, 3].map((i) => (
                <Pot key={i} t={t} x={2050 + i * 560 - X * 1.05} y={985} s={0.95} seed={i} droop={cl(i * 0.4)} mood={i > 1 ? 'worry' : 'calm'} lx={cl((820 - (2050 + i * 560 - X * 1.05)) / 200, -1, 1)} ly={-0.6} />
              ))}
              {t < wk[0] - 0.1 ? (
                <Dash t={t} x={760} y={1022} gh={770} />
              ) : (
              <Stroll t={t} x={760} y={1022} gh={770} mood={week > 2 ? 'worry' : 'happy2'} tired={cl((t - wk[1]) * 0.5)} umbMood={week > 2 ? 'worry' : 'happy2'} />
              )}
              {t > wk[1] && <Bird t={t} x={mix(1500, 985, pr(t, wk[1], wk[1] + 0.6, eo))} y={mix(80, 588, pr(t, wk[1], wk[1] + 0.6, lin)) - Math.abs(Math.sin((t / 0.62) * Math.PI)) * 18} s={0.6} fly={t < wk[1] + 0.6 ? 1 : 0} flip mood="calm" />}
            </Layer>
            {[0, 1, 2].map((i) => {
              if (t < wk[i]) return null;
              const off = i < 2 ? pr(t, wk[i + 1], wk[i + 1] + 0.6, ei) : 0;
              return <Leaf key={i} x={1520 - off * 900} y={330 - off * 560 + (1 - popIn(t, wk[i], 0.4)) * 60} s={1.45 * popIn(t, wk[i], 0.4) * (1 - off * 0.4)} a={-off * 160 + sn(t, 2) * 3} top="WEEK" big={`${i + 1}`} o={1 - off * 0.7} />;
            })}
          </g>
        );
      },
    },
    {
      a: cut,
      C: () => {
        const v = knock(fly(t, [[cut, 900, 560, 1.22], [snap - 0.25, 930, 480, 1.42], [snap + 0.25, 960, 540, 1.04], [LE(1), 960, 500, 1.12], [LE(1) + 0.8, 960, 500, 1.14]]), t, snap, 22);
        const open = pr(t, snap - 0.06, snap + 0.22, back) - 0.05 * hop(t, snap + 0.22, 1, 0.3),
          land = wd(1, 'check') + 0.1,
          q = pr(t, snap + 0.05, land, lin),
          sx = mix(1090, 922, q),
          sy = mix(262, 126, q) - Math.sin(q * Math.PI) * 190;
        const hit = t > snap;
        return (
          <g>
            <Place id="terrace" v={v} d={1}>
              <Heat t={t} y={800} n={7} o={0.35} h={160} />
              <Pot t={t} x={1370} y={985} s={1.05} mood={hit ? 'shock' : 'calm'} lx={-0.9} ly={-0.7} seed={3} />
              <PaperLamp t={t} x={1090} y={30} hit={snap} />
              <HoldUp t={t} x={820} y={1000} gh={560} open={open} mood={hit ? (t > land ? 'worry' : 'shock') : t > wd(1, 'opened') ? 'happy2' : 'calm'} umbMood={hit ? (t > land ? 'worry' : 'laugh') : 'happy2'} lx={hit ? 0.8 : 0.5} a={hit ? -3 * Math.exp(-(t - snap) * 4) : pr(t, snap - 0.5, snap - 0.1) * 3} s={1.42} umbA={hit ? sn(t, 0.9) * 5 * Math.exp(-(t - snap) * 1.5) : 0} umbLy={t > land ? -1 : 0} />
              {hit && <Shade x={sx} y={sy + (t > land ? sn(t, 0.7) * 3 * Math.exp(-(t - land) * 2) : 0)} a={q * 360 + (t > land ? Math.cos((t - land) * 9) * 12 * Math.exp(-(t - land) * 2) : 0)} s={0.92} />}
              {hit && t < snap + 0.45 && [...Array(12)].map((_, i) => {
                const g = (i / 12) * Math.PI * 2,
                  e = eo((t - snap) / 0.45);
                return <path key={i} d={`M${922 + Math.cos(g) * (190 + e * 130)} ${320 + Math.sin(g) * (130 + e * 100)}L${922 + Math.cos(g) * (240 + e * 170)} ${320 + Math.sin(g) * (170 + e * 130)}`} stroke={i % 2 ? PINK : '#ffffff'} strokeWidth={13 * (1 - e) + 2} strokeLinecap="round" />;
              })}
              <Poof t={t} a={snap} x={1090} y={280} r={150} c="#ffffff" />
            </Place>
            <Motes t={t} n={hit ? 50 : 22} c="#ffffff" o={0.8} vx={hit ? 60 : 12} />
          </g>
        );
      },
    },
  ];
  return (
    <g>
      <Paint />
      <Shots t={t} list={shots} />
    </g>
  );
};

/* 2  The guest is the monsoon. Most people mean the rain. Really, it is a wind that turns round with the seasons. */
const S2: React.FC<T> = ({t}) => {
  const most = wd(2, 'Most') - 0.25,
    rain = wd(2, 'rain'),
    gust = wd(2, 'Really') - 0.05,
    wind = wd(2, 'wind'),
    cut = wd(2, 'turns') - 0.12,
    turn = wd(2, 'turns');
  const shots: Shot[] = [
    {
      a: 0,
      C: () => {
        const v = knock(fly(t, [[L(2) - 0.4, 960, 640, 1.3], [wd(2, 'monsoon'), 960, 690, 1.5], [most + 0.4, 960, 640, 1.42], [rain, 960, 640, 1.45], [gust + 0.5, 960, 540, 1.04], [cut + 0.5, 960, 540, 1.0]]), t, gust + 0.25, 14);
        const bob = sn(t, 1.7) * 14,
          tx = mix(160, 960, pr(t, L(2) - 0.5, wd(2, 'monsoon') + 0.1, eo)),
          sit = pr(t, most, most + 0.55, ei),
          blown = Math.max(0, t - gust - 0.12),
          gx = mix(-620, 900, pr(t, gust, wind - 0.1, eo)),
          caught = t > wind;
        const hq = pr(t, gust, wind, lin),
          hatOn: P = [mix(960, 900, hq), mix(608 + bob, 340, hq) - Math.sin(hq * Math.PI) * 330];
        const hx = tx;
        const lift = pr(t, most + 0.3, most + 0.75, back);
        return (
          <g>
            <Place id="ocean" v={v} d={1}>
              <Clouds t={t} c="#ffffff" o={0.5} y={150} n={3} v={24} s={0.7} />
              <Rays x={960} y={720} c="#fff6c8" o={0.4 * (1 - pr(t, gust, gust + 0.4))} a={t * 8} n={12} r={760} />
              <Bag t={t} x={tx} y={712 + bob} s={1.15} kind="trunk" fill={0.25} a={sn(t, 1.7, 0.2) * 7} tag="MONSOON" />
              {t > most - 0.05 && (
                <LittleCloud t={t} x={960 + blown * blown * 1500} y={mix(-140, 640, sit) + bob - blown * 330} a={blown * 420} s={1.02 - Math.min(0.5, blown * 0.3)} rain={t > rain - 0.1 && blown <= 0 ? 1 : 0} mood={blown > 0 ? 'shock' : t > rain ? 'laugh' : 'happy2'} bag />
              )}
              {!caught && <Hat t={t} x={blown > 0 ? hatOn[0] : hx} y={blown > 0 ? hatOn[1] : mix(712 + bob, 570 + bob, lift)} a={blown > 0 ? -hq * 360 : -6 + sn(t, 1.7, 0.1) * 8} s={mix(0.95, 1.1, hq)} />}
              {t > gust - 0.05 && <Guest t={t} p={(q) => [mix(-620, 900, pr(q, gust, wind - 0.1, eo)) + Math.max(0, q - wind) * 30, 470 + sn(q, 2.4) * 16 - Math.sin(pr(q, gust, wind, lin) * Math.PI) * 90]} s={1.1} look={caught ? 'laugh' : 'happy'} hat={caught ? {a: hop(t, wind, -9, 0.4)} : null} hl={[-190, 90]} hr={caught ? [150, -92 + hop(t, wind, 20, 0.3)] : [190, 10]} ar={-50} al={150} lx={0.5} ly={caught ? 0 : -0.8} />}
              <Waves t={t} y={890} />
              {t > gust && <Streaks t={t} n={16} v={-2600} c="#ffffff" o={0.8 * (1 - pr(t, wind, wind + 0.5))} y0={150} y1={820} />}
            </Place>
            <Pop t={t} a={wd(2, 'mean')} b={gust + 0.05} x={960} y={985} s={96} c="#ffffff">
              only the rain?
            </Pop>
            <Pop t={t} a={wind - 0.45} x={1440} y={210} s={140} c={PINK} edge="#ffffff" r={-4}>
              a wind!
            </Pop>
            {gx > 9999 && <g />}
          </g>
        );
      },
    },
    {
      a: cut,
      C: () => {
        const v = fly(t, [[cut, 820, 620, 1.18], [turn + 0.5, 1080, 540, 1.05], [LE(2) + 0.8, 900, 520, 1.06]]);
        // out along the lower road, round the bend, and home along the upper one
        const p: Path = (q) => {
          const a = turn + 0.5,
            b = turn + 1.25;
          if (q < a) return [mix(420, 1330, 1 - Math.pow(1 - cl((q - cut) / (a - cut)), 1.3)), 690];
          if (q < b) {
            const g = ((q - a) / (b - a)) * Math.PI;
            return [1330 + Math.sin(g) * 200, 490 + Math.cos(g) * 200];
          }
          return [1330 - (q - b) * 420, 290 + Math.sin((q - b) * 2) * 14];
        };
        const dir = (q: number) => Math.cos(cl((q - turn - 0.55) / 0.65) * Math.PI),
          flip = t > turn + 0.87 && t < turn + 1.5 ? -1 : 1;
        return (
          <g>
            <Place id="skyroad" v={v} d={1}>
              <Sun t={t} x={300} y={890} r={92} lx={0.8} mood="laugh" />
              <Post x={660} y={1000} text="summer" arrow={1} s={popIn(t, cut + 0.25) * 1.05} c="#ffe27a" />
              <Sun t={t} x={270} y={225} r={66} winter mood="calm" lx={0.8} />
              <Post x={570} y={370} text="winter" arrow={-1} h={120} s={popIn(t, turn + 1.0) * 1.05} c="#d8f1ff" />
              <Guest t={t} p={p} dir={dir} s={0.82} look={t > turn + 0.5 && t < turn + 1.2 ? 'shock' : 'happy'} hat={{flip, a: flip < 0 ? 12 : hop(t, turn + 1.5, -16, 0.4)}} hl={[-170, 120]} hr={[190, 60]} len={0.85} />
            </Place>
            <Motes t={t} n={40} c="#ffffff" vx={40} />
          </g>
        );
      },
    },
  ];
  return (
    <g>
      <Paint />
      <Shots t={t} list={shots} />
    </g>
  );
};

/* 3  So where is it? Everybody blames the heat ... Who would visit us in this? */
const S3: React.FC<T> = ({t}) => {
  const every = wd(3, 'Everybody'),
    heat = wd(3, 'heat'),
    cutB = wd(3, 'It', 2) + 0.12,
    dry = wd(3, 'dried'),
    cutC = wd(3, 'Who') - 0.3;
  const shots: Shot[] = [
    {
      a: 0,
      C: () => {
        const v = fly(t, [[L(3) - 0.4, 860, 700, 1.4], [every - 0.1, 920, 600, 1.18], [heat, 940, 560, 1.16], [cutB + 0.5, 950, 500, 1.3]]),
          bl = pr(t, every, every + 0.5),
          me = t > heat + 0.05;
        return (
          <g>
            <Place id="terrace" v={v} d={1}>
              <clipPath id="door3">
                <path d="M660 185H1262V645H660Z" />
              </clipPath>
              <g clipPath="url(#door3)">
                <Sun t={t} x={960} y={mix(330, 345, bl)} r={128} mood={me ? 'worry' : t > every ? 'shock' : 'laugh'} lx={me ? sn(t, 0.8) : 0} ly={0.6} />
              </g>
              <Heat t={t} y={860} n={11} o={0.5} />
              <Pot t={t} x={520} y={985} s={0.95} mood={bl > 0.5 ? 'sly' : 'calm'} lx={bl * 0.9} ly={-bl} droop={0.5} seed={1} />
              <Pot t={t} x={1290} y={975} s={1.1} mood={t > every + 0.15 ? 'sly' : 'calm'} lx={-pr(t, every + 0.15, every + 0.6) * 0.9} ly={-bl} droop={0.7} seed={2} />
              <Pot t={t} x={1500} y={1000} s={0.85} mood={t > every + 0.3 ? 'sly' : 'calm'} lx={-pr(t, every + 0.3, every + 0.7) * 0.9} ly={-bl} droop={0.4} seed={3} />
              <Umbrella t={t} x={378} y={895} s={0.78} a={-8} mood={bl > 0.5 ? 'sly' : 'calm'} lx={bl} ly={-bl} />
              <Ground x={760} y={1000} w={130} />
              {t < every ? (
                <Kid t={t} id="wait" x={760} y={1005} gh={600} mood="calm" lx={sn(t, 1.6)} ly={0} />
              ) : (
                <Kid t={t} id="hot" x={760} y={1005 - hop(t, every, 26, 0.25)} gh={600} mood={me ? 'worry' : 'sour'} lx={0.7} ly={-0.9} a={sn(t, 1.4) * 1.5} />
              )}
            </Place>
          </g>
        );
      },
    },
    {
      a: cutB,
      C: () => {
        const v = fly(t, [[cutB, 1330, 700, 1.4], [dry - 0.1, 820, 740, 1.42], [dry + 0.7, 480, 800, 1.55], [cutC + 0.5, 430, 810, 1.6]]),
          k = pr(t, dry - 0.1, wd(3, 'ponds') + 0.15, eio),
          w = mix(235, 62, k);
        return (
          <g>
            <Place id="fields" v={v} d={1}>
              <Sun t={t} x={1190} y={175} r={105} mood="happy2" lx={-0.6} ly={0.9} />
              {/* the soil cracks as the camera passes */}
              {[...Array(9)].map((_, i) => {
                const p = pr(t, wd(3, 'baked') + i * 0.09, wd(3, 'baked') + i * 0.09 + 0.45, eo),
                  x = 1420 - i * 128 + rnd(i) * 50;
                return <path key={i} transform={`translate(${x} ${1046 + rnd(i * 3) * 18}) rotate(${rnd(i * 5) * 50 - 25}) scale(${i % 2 ? -1.2 : 1.5} ${0.6 + rnd(i * 2) * 0.35})`} d="M0 0l22 -24l-8 -22l30 -26M14 -46l-34 -8l-10 -22M22 -24l36 4l18 -20l26 6" pathLength={1} strokeDasharray={`${p} 2`} stroke="#96663c" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={p > 0 ? 0.8 : 0} />;
              })}
              <Heat t={t} y={990} n={16} o={0.75} />
              <path d={`M${300 - 260} 872Q300 ${790} ${300 + 230} 868Q${300} ${960} ${300 - 260} 872Z`} fill="#e9d2a6" opacity={k * 0.7} />
              {/* the bird finds the ground too hot to walk on */}
              <Bird t={t} x={mix(1560, 820, pr(t, cutB, dry + 0.2, lin))} y={985 - Math.abs(Math.sin((t - cutB) * 11)) * 74} s={0.95} flip mood="shock" fly={(t * 3.5) % 1 > 0.6 ? 1 : 0} />
              {[0, 1, 2, 3, 4, 5].map((i) => <Poof key={i} t={t} a={cutB + 0.28 + i * 0.286} x={mix(1560, 820, pr(cutB + 0.28 + i * 0.286, cutB, dry + 0.2, lin))} y={990} r={44} n={6} c="#fff3dc" />)}
              <Puddle t={t} x={300} y={880} w={w} />
              <Duck t={t} x={300} y={880 - hop(t, wd(3, 'ponds') + 0.2, 24, 0.3)} s={mix(0.8, 0.95, k)} mood={t > wd(3, 'ponds') + 0.1 ? 'worry' : t > dry ? 'shock' : 'calm'} lx={t > wd(3, 'ponds') + 0.2 ? -0.6 : 0.2} ly={t > dry ? 0.8 : 0} />
              {k > 0 && k < 1 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${190 + i * 70} ${840 - ((t * 160 + i * 50) % 160)}q14 -16 0 -34t0 -30`} stroke="#ffffff" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".8" />)}
            </Place>
          </g>
        );
      },
    },
    {
      a: cutC,
      C: () => {
        const v = fly(t, [[cutC, 980, 620, 1.22], [LE(3) + 1.2, 940, 640, 1.32]]),
          stop = wd(3, 'visit') + 0.05,
          run = wd(3, 'in') + 0.2,
          x = t < run ? mix(260, 760, pr(t, cutC, stop, (q) => q)) : mix(760, -300, pr(t, run + 0.05, run + 1.1, (z) => z * z)),
          droop = pr(t, wd(3, 'us'), wd(3, 'this') + 0.2, back);
        return (
          <g>
            <Place id="fields" v={v} d={1}>
              <Sun t={t} x={810} y={375} r={84} mood="worry" lx={0.2} ly={1} />
              <Heat t={t} y={960} n={12} o={0.7} />
              <Ground x={1110} y={985} w={130} />
              <Post x={1420} y={985} text="Welcome" s={0.95} h={mix(330, 250, droop)} a={0} c="#ffffff" />
              <Kid t={t} id="wait" x={1110} y={990} gh={560} mood={t > run ? 'shock' : 'worry'} lx={cl((x - 1110) / 200, -1, 1)} ly={0.1} />
              <Ice t={t} x={x} y={985} s={1.15} flip={t < run} go={t < stop || t > run ? 1 : 0} mood={t > stop + 0.25 ? 'shock' : 'happy2'} melt={pr(t, stop, run + 0.5)} lx={t > stop && t < run ? sn(t, 0.7) : t > run ? -1 : 1} />
              {t > stop && [0, 1].map((i) => {
                const q = (t * 1.5 + i * 0.5) % 1;
                return <Drop key={i} t={t} x={x - 40 + i * 84} y={880 + q * 90} r={11 * (1 - q * 0.4)} face={false} />;
              })}
            </Place>
          </g>
        );
      },
    },
  ];
  return (
    <g>
      <Paint />
      <Shots t={t} list={shots} />
    </g>
  );
};

/* the model of land beside sea, used in summer (4, 5) and in winter (9): sea on the left, land on the right */
const SEA: P = [330, 812],
  LAND: P = [1290, 800];
const Buoy: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={INKY} strokeWidth={7}>
    <ellipse rx={104} ry={26} fill={PINK} />
    <ellipse rx={62} ry={12} fill="#fff" />
    <path d={`M-150 ${20 + sn(t, 1.4) * 3}q30 -16 60 0t60 0t60 0t60 0t60 0`} fill="none" stroke="#ffffff" strokeLinecap="round" />
  </g>
);
const Model: React.FC<{t: number; v: View; land: number; sea: number; winter?: boolean; sun?: number; landMood?: any; seaMood?: any; hatted?: number; back?: any; children?: any; sx?: number; sunMood?: any}> = ({t, v, land, sea, winter, landMood = 'calm', seaMood = 'calm', hatted = 0, back: behind, children, sx = 960, sunMood}) => (
  <g>
    <Place id="pressure" v={v} d={1}>
      <Clouds t={t} c="#ffffff" o={0.55} y={200} n={3} v={16} s={0.6} />
      <Sun t={t} x={sx} y={Math.max(150, v.cy - 540 / v.z + 140)} r={winter ? 78 : 100} winter={winter} mood={sunMood || (winter ? 'calm' : 'happy2')} ly={0.7} lx={sn(t, 3) * 0.6} />
      <Shimmer t={t} y0={700} y1={870} x0={130} x1={900} n={26} c="#ffffff" o={0.7} />
      {behind}
      <Buoy t={t} x={SEA[0]} y={SEA[1] + 4 + sn(t, 2.2) * 5} />
      <Thermo t={t} x={SEA[0]} y={SEA[1] + sn(t, 2.2) * 5} v={sea} c="#3f9df0" shades={!winter} mood={seaMood} s={0.86} name="sea" />
      <Thermo t={t} x={LAND[0] + (landMood === 'shock' || hatted > 0.9 ? Math.sin(t * 50) * 2 : 0)} y={LAND[1]} v={land} mood={landMood} hatted={hatted} s={0.86} name="land" lx={-0.5} />
      {children}
    </Place>
  </g>
);

/* 4  Land heats up faster than the sea ... low pressure above it ... the pressure is high. */
const S4: React.FC<T> = ({t}) => {
  const heats = wd(4, 'heats'),
    sea = wd(4, 'sea'),
    june = wd(4, 'By'),
    hot = wd(4, 'hot') - 0.2,
    low = wd(4, 'low'),
    over = wd(4, 'Over') - 0.2,
    high = wd(4, 'high') + 0.05;
  const v = knock(fly(t, [[L(4) - 0.4, 960, 620, 1.12], [heats, 1180, 610, 1.34], [wd(4, 'faster') + 0.25, 1180, 600, 1.38], [sea + 0.1, 520, 640, 1.38], [june + 0.4, 960, 540, 1.03], [hot, 1200, 520, 1.12], [low + 0.2, 1330, 470, 1.3], [over, 1330, 460, 1.3], [over + 0.9, 560, 470, 1.24], [high - 0.35, 560, 460, 1.28], [high + 0.35, 900, 530, 1.04], [LE(4) + 0.8, 960, 530, 1.02]]), t, high, 24);
  const press = pr(t, high - 0.05, high + 0.12, back);
  return (
    <g>
      <Paint />
      <Model
        t={t}
        v={v}
        land={kf(t, [[heats, 0.16], [heats + 1.2, 0.78], [hot, 0.82], [hot + 0.6, 0.97]])}
        sea={kf(t, [[heats, 0.16], [sea + 0.6, 0.34], [over, 0.4]])}
        landMood={t > heats + 0.5 ? 'shock' : 'calm'}
        seaMood="happy2"
        back={
          <g>
            {t > hot && <Rising t={t} a={hot} x0={1130} x1={1800} y1={690} />}
            {t > over && <Packed t={t} a={over} x0={150} y1={640} press={press} cols={9} rows={4} />}
          </g>
        }
      >
        <Kid t={t} id="hot" x={1600} y={558} gh={205} mood="worry" a={sn(t, 1.6) * 3} />
        {t > heats && [0, 1, 2, 3, 4].map((i) => {
          const q = (t * 0.7 + i * 0.2) % 1;
          return <path key={i} d={`M${1110 + i * 150} ${720 - q * 130}q22 -20 0 -42t0 -42`} stroke="#ff9a5a" strokeWidth={10} strokeLinecap="round" fill="none" opacity={Math.sin(q * Math.PI) * 0.85} />;
        })}
        <Word t={t} a={low} x={1430} y={215} text="LOW" c="#ff6a4d" />
        <Word t={t} a={high} x={490} y={330} text="HIGH" heavy c="#2f7fe0" />
        {t > high && t < high + 0.6 && [-1, 1].map((d) => <Poof key={d} t={t} a={high} x={490 + d * 270} y={400} r={110} n={8} c="#ffffff" />)}
      </Model>
      <Pop t={t} a={wd(4, 'faster') - 0.1} b={june} x={960} y={985} s={92} c="#ffffff">
        land heats up faster
      </Pop>
      <Pop t={t} a={wd(4, 'June')} b={hot + 0.3} x={960} y={985} s={92} c="#ffd23a">
        June
      </Pop>
    </g>
  );
};

/* 5  Air flows from high pressure to low pressure ... The heat was the invitation. */
const Stream: React.FC<{t: number; a: number; n?: number; dir?: 1 | -1; from: P; to: P}> = ({t, a, n = 12, dir = 1, from, to}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q0 = (t - a) / 2.1 - i / n;
      if (q0 < 0) return null;
      const q = q0 % 1,
        run = pr(q, 0.08, 0.72, eio),
        up = pr(q, 0.7, 1, ei),
        lane = (i * 0.618) % 1;
      return <Puff key={i} t={t} x={mix(from[0], to[0], run) + (lane - 0.5) * 120 * dir} y={mix(from[1], to[1], run) + (lane - 0.5) * 170 - up * 520 - Math.abs(sn(t, 0.42, i * 0.3)) * 16 * (1 - up)} r={43 * cl(q * 12) * (1 + up * 0.2)} warm={up > 0.12 ? 1 : 0} run={(1 - up) * pr(q, 0.08, 0.2)} dir={dir} mood={up > 0 ? 'laugh' : 'happy2'} seed={i} />;
    })}
  </g>
);
const S5: React.FC<T> = ({t}) => {
  const flows = wd(5, 'flows'),
    hi = wd(5, 'high'),
    lo = wd(5, 'low'),
    cutB = wd(5, 'far') - 0.35,
    sets = wd(5, 'sets'),
    cutC = sets + 0.12,
    cutD = wd(5, 'The', 2) - 0.12,
    not = wd(5, 'not'),
    cutE = wd(5, 'The', 4) - 0.12,
    inv = wd(5, 'invitation');
  const shots: Shot[] = [
    {
      a: 0,
      C: () => {
        const v = fly(t, [[L(5) - 0.4, 960, 530, 1.02], [hi, 640, 540, 1.24], [wd(5, 'to'), 900, 540, 1.24], [lo + 0.2, 1270, 520, 1.24], [cutB + 0.5, 960, 540, 1.02]]);
        return (
          <Model t={t} v={v} land={0.97} sea={0.4} landMood="shock" seaMood="happy2" back={<g><Rising t={t} a={L(5) - 6} x0={1130} x1={1800} y1={690} n={7} /><Packed t={t} a={L(5) - 9} x0={150} y1={640} press={0.6 * (1 - pr(t, flows, flows + 1))} cols={7} rows={4} /></g>}>
            <Kid t={t} id="hot" x={1600} y={558} gh={205} mood={t > lo ? 'happy2' : 'worry'} a={sn(t, 1.6) * 3} lx={-0.8} />
            <Stream t={t} a={flows - 0.15} n={13} from={[610, 610]} to={[1370, 610]} />
            <Word t={t} a={-5} x={490} y={330} text="HIGH" heavy c="#2f7fe0" pulse={hi - 0.05} />
            <Word t={t} a={-5} x={1430} y={250} text="LOW" c="#ff6a4d" pulse={lo - 0.05} />
            <g transform={`translate(${sn(t, 0.9) * 12} 0)`}>
              <Fat d={1} x={818} y={400} w={400} h={120} c="#ffd23a" p={pr(t, flows + 0.2, wd(5, 'to') + 0.3, eo)} />
              {t > hi + 0.4 && (
                <Txt x={990} y={415} s={44} c={INKY}>
                  air flows
                </Txt>
              )}
            </g>
          </Model>
        );
      },
    },
    {
      a: cutB,
      C: () => {
        const wake = wd(5, 'sea'),
          v = fly(t, [[cutB, 980, 560, 1.06], [wake + 0.3, 960, 560, 1.3], [sets, 1000, 560, 1.18], [cutC + 0.5, 1100, 560, 1.1]]),
          hatP = pr(t, wake + 0.35, wake + 0.7, eio),
          up = t > wake;
        const p: Path = (q) => [900 - pr(q, sets - 0.35, sets - 0.02) * 90 + Math.pow(Math.max(0, q - sets + 0.02), 2) * 5200, 560 + sn(q, 2.2) * 12 - hop(q, wake, 60, 0.35)];
        return (
          <g>
            <Place id="ocean" v={v} d={1}>
              <Clouds t={t} c="#ffffff" o={0.5} y={160} n={3} v={60} s={0.7} />
              {/* a small pull in the air, towards the land */}
              {[...Array(7)].map((_, i) => {
                const q = (t * 0.75 + rnd(i)) % 1;
                return <path key={i} d={`M${-200 + q * 2300} ${230 + i * 72}q70 -26 140 0t140 0`} stroke="#ffffff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85 * Math.sin(q * Math.PI)} />;
              })}
              <Post x={1660} y={900} text="India" arrow={1} s={1.1} h={250} c="#ffe27a" />
              <Guest t={t} p={p} s={1.05} look={up ? (t < wake + 0.45 ? 'shock' : 'happy') : 'tired'} lean={up ? (t > sets - 0.35 ? 9 : 0) : -7} lx={up ? 1 : 0} ly={up ? -0.1 : 0.8} hat={{x: mix(-10, 0, hatP), y: mix(74, 0, hatP) - Math.sin(hatP * Math.PI) * 130, a: mix(-14, 0, hatP) + Math.sin(hatP * Math.PI) * 60}} hl={up ? [-150, 170] : [-120, 190]} hr={t > wake + 0.45 ? [170, 170] : up ? [150, 20] : [110, 190]} bagR={t > wake + 0.45 ? {kind: 'case', fill: 0} : undefined} />
              {t < wake + 0.45 && <Bag t={t} x={1170} y={780 + sn(t, 2.2, 0.2) * 10} fill={0} a={sn(t, 2) * 5} />}
              <Waves t={t} y={880} />
              {!up && [0, 1, 2].map((i) => {
                const q = (t * 0.6 + i / 3) % 1;
                return (
                  <Txt key={i} x={1060 + q * 90} y={430 - q * 130} s={40 + q * 34} c="#ffffff" o={Math.sin(q * Math.PI)}>
                    z
                  </Txt>
                );
              })}
            </Place>
          </g>
        );
      },
    },
    {
      a: cutC,
      C: () => {
        const d = t - cutC,
          X = d * 1500,
          v = fly(t, [[cutC, 960, 560, 1.1], [cutD + 0.5, 960, 540, 1.04]]);
        return (
          <g>
            <Roll id="skyroad" x={X} v={v} d={0.8} />
            <Streaks t={t} n={22} v={3600} c="#ffffff" o={0.85} y0={120} y1={980} />
            <Post x={2600 - X * 1.15} y={1000} text="India" arrow={1} s={1.35} c="#ffe27a" />
            <Guest t={t} p={(q) => [mix(260, 1010, pr(q, cutC - 0.1, cutC + 0.7, eo)), 470 + sn(q, 0.9) * 22]} s={1.12} look="laugh" lean={8} hl={[-190, 60]} hr={[170, 180]} bagR={{kind: 'case', fill: 0, a: 26 + sn(t, 0.4) * 8}} hat={{a: -12 + sn(t, 0.3) * 3}} len={1.25} />
          </g>
        );
      },
    },
    {
      a: cutD,
      C: () => {
        const v = fly(t, [[cutD, 960, 560, 1.2], [not, 960, 545, 1.06], [cutE + 0.5, 960, 540, 1.12]]),
          no = t > not - 0.05 && t < wd(5, 'guest'),
          show = pr(t, wd(5, 'guest') - 0.1, wd(5, 'away') + 0.1, back);
        return (
          <g>
            <Place id="fields" v={v} d={1}>
              <Heat t={t} y={960} n={12} />
              <g transform={`rotate(${no ? Math.sin((t - not) * 20) * 7 : 0} 960 330)`}>
                {show > 0 && (
                  <g transform={`translate(${960 + show * 290} ${330 + show * 40}) rotate(${show * 14})`}>
                    <Card t={t} x={0} y={0} s={0.62} ink={0} open={1} />
                  </g>
                )}
                <Sun t={t} x={960} y={330} r={165} mood={show > 0.4 ? 'laugh' : no ? 'worry' : 'shock'} lx={no ? Math.sin((t - not) * 20) : show > 0 ? 0.8 : 0} ly={0.5} />
              </g>
              <Pot t={t} x={480} y={985} s={1.15} mood={show > 0.4 ? 'shock' : 'sly'} lx={0.8} ly={-1} droop={0.5} seed={4} />
              <Umbrella t={t} x={1510} y={890} s={0.82} a={7} mood={show > 0.4 ? 'shock' : 'sly'} lx={-0.8} ly={-0.9} />
              <Ground x={760} y={990} w={110} />
              <Kid t={t} id={show > 0.4 ? 'lookup' : 'hot'} x={760} y={990 - hop(t, wd(5, 'guest') + 0.1, 40, 0.3)} gh={500} mood={show > 0.4 ? 'shock' : 'sour'} lx={0.6} ly={-0.9} />
              <Pot t={t} x={1230} y={985} s={1.05} mood={show > 0.4 ? 'shock' : 'sly'} lx={-0.6} ly={-1} droop={0.7} seed={5} />
            </Place>
            <Pop t={t} a={not} b={cutE + 0.1} x={400} y={250} s={104} c="#ffffff">
              not guilty!
            </Pop>
          </g>
        );
      },
    },
    {
      a: cutE,
      C: () => {
        const v = fly(t, [[cutE, 1200, 640, 1.3], [inv + 0.1, 960, 500, 1.1], [LE(5) + 0.8, 940, 480, 1.18]]),
          rise = pr(t, wd(5, 'heat', 2) - 0.1, inv - 0.1, eio),
          K: P = [1240, 850],
          [px, py] = at('polite', K[0], K[1], 520, 640, 500, true),
          cx = mix(1420, px - 175, rise),
          cy = mix(760, py - 225, rise);
        const turns = Math.cos((1 - pr(t, wd(5, 'heat', 2), inv + 0.12, eo)) * Math.PI * 4);
        return (
          <g>
            <Place id="pressure" v={v} d={1}>
              <Rays x={cx} y={cy} c="#fff3b0" o={0.75 * rise} a={t * 14} n={16} r={1200} />
              <Sun t={t} x={1610} y={210} r={104} mood="laugh" lx={-0.8} ly={0.4} />
              <Heat t={t} y={860} n={10} o={0.6} />
              <Rising t={t} a={cutE - 5} x0={1350} x1={1850} y1={700} n={5} />
              <Guest t={t} p={(q) => [mix(-420, 330, pr(q, cutE + 0.2, inv, eo)), 440 + sn(q, 2.2) * 14]} s={0.98} look={t > inv + 0.1 ? 'laugh' : 'shock'} lx={1} hr={[210, 60 + sn(t, 0.8) * 8]} hl={[-60, 190]} al={0} />
              <Ground x={K[0]} y={K[1]} w={120} />
              <Kid t={t} id="polite" x={K[0]} y={K[1]} gh={520} flip mood="happy2" lx={0.7} ly={-0.3} a={sn(t, 2.4) * 1} />
              <Card t={t} x={cx} y={cy + sn(t, 2) * 6} s={mix(0.2, 0.86, rise)} a={sn(t, 2.8) * 3} open={turns} ink={turns > 0 ? 1 : 0} />
              <Sparks t={t} n={12} x={cx - 330} y={cy - 220} w={660} h={420} r={24 * rise} c="#ffffff" />
            </Place>
          </g>
        );
      },
    },
  ];
  return (
    <g>
      <Paint />
      <Shots t={t} list={shots} />
    </g>
  );
};

/* 6  A good guest never comes with empty hands. Across the ocean, the wind collects water. */
const S6: React.FC<T> = ({t}) => {
  const never = wd(6, 'never'),
    empty = wd(6, 'empty'),
    cutB = wd(6, 'Across') - 0.3,
    cutC = wd(6, 'collects') + 0.05;
  const shots: Shot[] = [
    {
      a: 0,
      C: () => {
        const v = fly(t, [[L(6) - 0.4, 960, 600, 1.1], [never, 960, 560, 1.12], [empty + 0.2, 960, 540, 1.24], [cutB + 0.5, 960, 540, 1.2]]),
          sad = t > empty,
          open = pr(t, empty - 0.15, empty + 0.25, back);
        return (
          <g>
            <Place id="ocean" v={v} d={1}>
              <Clouds t={t} c="#ffffff" o={0.5} y={150} n={3} v={20} s={0.7} />
              <Guest t={t} p={(q) => [mix(700, 960, pr(q, L(6) - 0.4, never, eo)), 500 + sn(q, 2.3) * 14]} s={1.22} look={t > wd(6, 'hands') + 0.45 ? 'wink' : sad ? 'sad' : 'happy'} lx={sad ? sn(t, 1.1) : 0.3} ly={sad ? 0.9 : 0} lean={t > never && t < empty ? sn(t, 0.42) * 5 : 0} hl={[mix(-150, -205, open), mix(190, 60, open)]} hr={[mix(150, 215, open), mix(190, 60, open)]} al={-60 * open} ar={-60 * open} />
              {open > 0.2 && t < empty + 1 && [-1, 1].map((d) => (
                <g key={d}>
                  {[0, 1, 2].map((i) => (
                    <path key={i} d={`M${960 + d * 280 + (i - 1) * 44} ${520 - i % 2 * 22}v-34`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={1 - pr(t, empty + 0.4, empty + 1)} />
                  ))}
                </g>
              ))}
              {[0, 1, 2].map((i) => (
                <Bag key={i} t={t} x={[430, 660, 1420][i]} y={[790, 820, 800][i] + sn(t, 2.1, i * 0.3) * 12} kind={(['round', 'box', 'trunk'] as const)[i]} fill={0} a={sn(t, 2.4, i * 0.2) * 7} s={1.05} />
              ))}
              <Waves t={t} y={900} />
            </Place>
            <Pop t={t} a={empty} b={cutB + 0.1} x={960} y={985} s={96} c="#ffffff">
              nothing to give!
            </Pop>
          </g>
        );
      },
    },
    {
      a: cutB,
      C: () => {
        const X = (t - cutB) * 900,
          v = fly(t, [[cutB, 960, 530, 1.12], [cutC + 0.5, 960, 540, 1.04]]),
          f = pr(t, cutB + 0.35, cutC + 0.1, lin),
          g: P = [900, 430];
        return (
          <g>
            <Roll id="ocean" x={X} v={v} d={0.9} />
            <Layer v={v}>
              <Guest t={t} p={(q) => [mix(500, g[0], pr(q, cutB, cutB + 0.6, eo)), g[1] + sn(q, 1.1) * 18]} s={1.12} look="laugh" lean={5} hl={[-195, 175]} hr={[205, 165]} bagL={{kind: 'round', fill: f, swell: f}} bagR={{kind: 'trunk', fill: f * 0.92, swell: f * 0.8, belt: f > 0.45}} len={1.15} />
              {/* water leaves the sea as tiny drops, and gathers in the cases */}
              {[...Array(34)].map((_, i) => {
                const q = (t * 1.15 + rnd(i * 3)) % 1,
                  left = i % 2,
                  tx = left ? g[0] - 218 : g[0] + 230,
                  ty = g[1] + 250,
                  sx = 200 + rnd(i * 7 + Math.floor(t * 1.15 + rnd(i * 3))) * 1700;
                return <Drop key={i} t={t} x={mix(sx, tx, q * q)} y={mix(930, ty, q) - Math.sin(q * Math.PI) * 130} r={mix(19, 11, q) * cl(q * 8) * (i % 4 ? 0.8 : 1.5)} face={i % 4 === 0} seed={i} mood="laugh" />;
              })}
              <Waves t={t} y={905} v={-700} h={34} />
            </Layer>
            <Streaks t={t} n={10} v={2600} c="#ffffff" o={0.7} y0={120} y1={760} />
          </g>
        );
      },
    },
    {
      a: cutC,
      C: () => {
        const v = fly(t, [[cutC, 960, 600, 1.2], [LE(6), 960, 540, 1.04], [LE(6) + 0.8, 960, 540, 1.06]]),
          jump = Math.abs(Math.sin((t - cutC) * 7.5));
        return (
          <g>
            <Place id="cloudroom" v={v} d={1}>
              <Rays x={960} y={60} c="#ffffff" o={0.5} a={t * 5} n={12} />
              {[[250, 640, 'round', 1], [250, 440, 'box', 1], [470, 700, 'case', 1.2], [1660, 640, 'case', 1.25], [1650, 430, 'round', 1.05], [1440, 710, 'box', 1.25], [1640, 255, 'box', 0.9], [250, 262, 'case', 0.95]].map(([x, y, k, s], i) => (
                <Bag key={i} t={t} x={x as number} y={mix(-300, y as number, pr(t, cutC - 0.25 + ((i * 3) % 8) * 0.07, cutC + 0.15 + ((i * 3) % 8) * 0.07, ei)) + jump * -4} kind={k as any} s={(s as number) * 1.05} fill={0.95} swell={0.7} a={sn(t, 1.2, i * 0.2) * 3} seed={i} />
              ))}
              <Ground x={960} y={985} w={260} />
              <Bag t={t} x={960} y={735 + (1 - jump) * 10} kind="trunk" s={1.35} fill={0.94} swell={1 - jump * 0.25} lid={jump * 0.5} belt />
              <Guest t={t} p={[960, 500 - jump * 60]} s={1.0} look={jump < 0.25 ? 'tired' : 'laugh'} hl={[-130, 200]} hr={[130, 200]} al={60} ar={60} hat={{y: -jump * 26, a: jump * 6}} len={0.7} tail={-0.3} />
              {[...Array(10)].map((_, i) => {
                const q = (t * 0.9 + rnd(i)) % 1;
                return <Drop key={i} t={t} x={200 + i * 170} y={-20 + q * 960} r={12} face={false} />;
              })}
            </Place>
          </g>
        );
      },
    },
  ];
  return (
    <g>
      <Paint />
      <Shots t={t} list={shots} />
    </g>
  );
};

/* 7  In early June, it reaches the southern tip of India ... Then it moves north, week by week. */
const Bank: React.FC<{x: number; y: number; w: number; o?: number; t: number}> = ({x, y, w, o = 1, t}) => (
  <g opacity={o}>
    {[...Array(9)].map((_, i) => {
      const u = i / 8,
        r = (62 + 46 * Math.sin(u * Math.PI) + rnd(i) * 18) * (0.4 + 0.6 * o);
      return <circle key={i} cx={x - w / 2 + u * w} cy={y + sn(t, 2.6, i * 0.2) * 5 - Math.sin(u * Math.PI) * 26} r={r} fill="#ffffff" stroke="#8ea3d8" strokeWidth={9} />;
    })}
    {[...Array(9)].map((_, i) => {
      const u = i / 8,
        r = (62 + 46 * Math.sin(u * Math.PI) + rnd(i) * 18) * (0.4 + 0.6 * o);
      return <circle key={i} cx={x - w / 2 + u * w} cy={y + sn(t, 2.6, i * 0.2) * 5 - Math.sin(u * Math.PI) * 26} r={r} fill="#ffffff" />;
    })}
    {[1, 3, 5, 7].map((i) => <path key={i} d={`M${x - w / 2 + (i / 8) * w - 34} ${y - 40}q34 -34 68 0`} stroke="#d5def6" strokeWidth={9} strokeLinecap="round" fill="none" />)}
    <path d={`M${x - w / 2 - 30} ${y + 34}Q${x} ${y + 96} ${x + w / 2 + 30} ${y + 34}`} stroke="#c3cff0" strokeWidth={22} strokeLinecap="round" fill="none" />
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const june = wd(7, 'June'),
    reach = wd(7, 'reaches'),
    tip = wd(7, 'southern'),
    cutB = wd(7, 'At') - 0.3,
    climb = wd(7, 'climb'),
    cool = wd(7, 'cools'),
    cutC = wd(7, 'It', 3) - 0.18,
    rain = wd(7, 'down'),
    cutD = rain - 0.3,
    cutE = wd(7, 'Then') - 0.3;
  const shots: Shot[] = [
    {
      a: 0,
      C: () => {
        const v = fly(t, [[L(7) - 0.4, 700, 500, 1.38], [reach, 760, 490, 1.26], [tip + 0.3, 740, 520, 1.36], [cutB + 0.5, 760, 520, 1.32]]),
          leak = pr(t, tip + 0.1, tip + 0.6);
        return (
          <g>
            <Place id="ghats" v={v} d={1}>
              <Clouds t={t} c="#ffffff" o={0.5} y={180} n={3} v={26} s={0.6} />
              <Shimmer t={t} y0={760} y1={980} x0={0} x1={800} n={30} c="#ffffff" o={0.7} />
              <Post x={575} y={822} text="southern tip" s={0.72 * popIn(t, tip - 0.1)} c="#ffe27a" h={120} />
              {[0, 1, 2, 3].map((i) => (
                <g key={i} transform={`translate(0 ${-hop(t, tip + 0.4 + i * 0.12, 26, 0.35) - hop(t, tip + 1.0 + i * 0.1, 22, 0.35)})`}>
                  {t > reach - 0.6 + i * 0.12 && <Neighbour t={t} x={[232, 318, 830, 915][i]} y={[786, 792, 806, 800][i]} s={0.6 * popIn(t, reach - 0.6 + i * 0.12)} k={[3, 1, 4, 2][i]} up={1} lx={i < 2 ? 0.4 : -0.6} wave={1} mood="laugh" />}
                </g>
              ))}
              {leak > 0 && <Shower t={t} on={leak} n={46} x0={260} x1={900} y0={440} y1={760} ground={70} s={0.9} />}
              <Guest t={t} p={(q) => [mix(-380, 610, pr(q, L(7) - 0.5, reach + 0.4, eo)) + Math.max(0, q - reach) * 14, 360 + sn(q, 2.4) * 14]} s={0.74} look={t > tip ? 'laugh' : 'happy'} hl={[-190, 185]} hr={[190, 180]} bagL={{kind: 'round', fill: 0.95, swell: 1}} bagR={{kind: 'trunk', fill: 0.92, swell: 0.9, belt: true}} />
            </Place>
            {t > june - 0.1 && <Leaf x={1600} y={mix(-200, 230, popIn(t, june - 0.1, 0.45))} s={1.5} a={5 + sn(t, 2) * 3} top="early" big="June" />}
          </g>
        );
      },
    },
    {
      a: cutB,
      C: () => {
        const v = fly(t, [[cutB, 700, 620, 1.4], [wd(7, 'Western') - 0.1, 960, 540, 1.03], [climb, 1080, 500, 1.12], [cutC + 0.5, 1240, 440, 1.4]]);
        const p: Path = (q) => {
          const k = pr(q, wd(7, 'Western'), cutC + 0.3, (x) => x);
          return [mix(420, 1210, k), mix(560, 270, Math.pow(k, 1.25)) + Math.abs(sn(q, 0.7)) * -16];
        };
        return (
          <g>
            <Place id="ghats" v={v} d={1}>
              <Clouds t={t} c="#ffffff" o={0.45} y={130} n={3} v={26} s={0.6} />
              <Shimmer t={t} y0={760} y1={980} x0={0} x1={640} n={22} c="#ffffff" o={0.6} />
              <Guest t={t} p={p} s={0.72} look={t > climb - 0.2 ? 'tired' : t > wd(7, 'called') ? 'shock' : 'happy'} lean={t > wd(7, 'Western') ? -9 : 0} ly={-0.6} lx={0.8} tail={0.42} hl={[-190, 175]} hr={[170, 175]} bagL={{kind: 'round', fill: 0.95, swell: 1}} bagR={{kind: 'trunk', fill: 0.92, swell: 0.9, belt: true}} />
              {t > climb - 0.3 && [0, 1, 2].map((i) => {
                const q = (t * 1.3 + i / 3) % 1,
                  [gx, gy] = p(t);
                return <Drop key={i} t={t} x={gx - 70 - q * 60} y={gy - 60 - Math.sin(q * Math.PI) * 60 + q * 70} r={11 * (1 - q)} face={false} />;
              })}
            </Place>
            <Pop t={t} a={wd(7, 'Western')} b={climb - 0.15} x={960} y={985} s={112} c="#ffffff">
              Western Ghats
            </Pop>
          </g>
        );
      },
    },
    {
      a: cutC,
      C: () => {
        const v = fly(t, [[cutC, 960, 560, 1.12], [cutD + 0.5, 960, 560, 1.28]]),
          k = pr(t, cool - 0.05, cutD + 0.15, eio);
        return (
          <g>
            <Place id="cloudroom" v={v} d={1}>
              <rect x={-100} y={-60} width={2120} height={1200} fill="#cfeaff" opacity={0.45 * pr(t, cool - 0.1, cool + 0.4)} />
              <Guest t={t} p={[960, 480]} s={1.12} look="cold" hl={[-60, 175 + sn(t, 0.16) * 5]} hr={[62, 178 - sn(t, 0.16) * 5]} al={150} ar={150} hat={{a: sn(t, 0.18) * 2.5}} lean={sn(t, 0.17) * 1.4} len={0.8} />
              {[-1, 1].map((d) => {
                const q = (t * 1.4 + (d > 0 ? 0.5 : 0)) % 1;
                return <ellipse key={d} cx={990 + d * 30 + d * q * 90} cy={600 - q * 40} rx={20 + q * 50} ry={14 + q * 26} fill="#ffffff" opacity={0.9 * (1 - q)} />;
              })}
              {/* cold vapour huddles together into drops */}
              {[-1, 0, 1, 2, 3, 4].map((c) => {
                const X = [330, 560, 1370, 1600, 220, 1700][c + 1],
                  Y = [420, 720, 730, 430, 700, 720][c + 1];
                return (
                  <g key={c}>
                    {[...Array(12)].map((_, i) => {
                      const g = i * 0.52 + c,
                        R = mix(150, 6, k) * (0.6 + 0.6 * rnd(i + c * 7));
                      return <circle key={i} cx={X + Math.cos(g + t) * R} cy={Y + Math.sin(g + t) * R * 0.8} r={9} fill="#ffffff" stroke="#4fb0ec" strokeWidth={4} opacity={1 - pr(k, 0.8, 1)} />;
                    })}
                    <Drop t={t} x={X} y={Y} r={62 * pr(k, 0.55, 1, back)} mood="worry" seed={c} />
                  </g>
                );
              })}
            </Place>
          </g>
        );
      },
    },
    {
      a: cutD,
      C: () => {
        const v = knock(fly(t, [[cutD, 1080, 470, 1.24], [rain + 0.5, 940, 540, 1.06], [cutE + 0.5, 900, 530, 1.1]]), t, rain, 18),
          on = pr(t, rain - 0.05, rain + 0.3),
          green = pr(t, rain + 0.3, cutE + 0.2);
        return (
          <g>
            <Place id="ghats" v={v} d={1}>
              <filter id="soft" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation={26} />
              </filter>
              <path d="M340 770Q520 710 720 665Q960 600 1170 450L1240 440L1180 580L1100 730L900 780L700 775L560 780Z" fill="#4fd05a" opacity={green * 0.5} filter="url(#soft)" style={{mixBlendMode: 'multiply'}} />
              {/* small streams run back to the sea */}
              {['M1130 470Q1080 520 1066 560T1010 640T960 720T905 800', 'M900 612Q856 650 846 690T800 760T742 838'].map((d, i) => (
                <g key={i} fill="none" strokeLinecap="round">
                  <path d={d} pathLength={1} strokeDasharray={`${green} 2`} stroke="#3f94d4" strokeWidth={19} opacity={green > 0 ? 1 : 0} />
                  <path d={d} pathLength={1} strokeDasharray={`${green} 2`} stroke="#8fdcf6" strokeWidth={12} opacity={green > 0 ? 1 : 0} />
                  <path d={d} pathLength={1} strokeDasharray=".16 .12" strokeDashoffset={-t * 0.9} stroke="#ffffff" strokeWidth={4} opacity={pr(green, 0.6, 1)} />
                </g>
              ))}
              <Shower t={t} on={on} n={190} x0={440} x1={1200} y0={330} y1={570} ground={270} s={1.35} slant={6} />
              {on > 0 && [...Array(12)].map((_, i) => {
                const q = (t * 0.95 + rnd(i * 3)) % 1;
                return <Drop key={i} t={t} x={480 + i * 58 + q * 14} y={mix(360, 600 + rnd(i) * 160, q * q)} r={21 * cl(q * 6) * cl((1 - q) * 8)} mood="laugh" seed={i} />;
              })}
              <Bank t={t} x={790} y={310} w={700 * mix(0.4, 1, on)} o={on} />
              <Guest t={t} p={(q) => [1130 + sn(q, 3) * 6, 312 + sn(q, 2) * 10]} s={0.72} look={t > rain ? 'laugh' : 'cold'} lx={-0.4} ly={0.6} hl={[-200, 130]} hr={[190, 120]} bagL={{kind: 'round', fill: mix(0.95, 0.5, green), swell: 1 - green, a: 118 * on}} bagR={{kind: 'case', fill: mix(0.9, 0.5, green), swell: 0.8 - green * 0.6, a: 24 * on}} len={0.9} />
              {[0, 1, 2].map((i) => {
                const q = (t * 0.7 + i * 0.37) % 1;
                return on > 0 ? <path key={i} d={`M${1480 + i * 130} ${360 + q * 320}l-3 -26`} stroke="#4fb0ec" strokeWidth={7} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} /> : null;
              })}
            </Place>
            <Pop t={t} a={wd(7, 'comes')} b={cutE + 0.15} x={620} y={985} s={84} c="#ffffff">
              rain on the sea side
            </Pop>
          </g>
        );
      },
    },
    {
      a: cutE,
      C: () => {
        const go = (q: number) => kf(q, [[cutE, 0], [wd(7, 'north') + 0.05, 820], [wd(7, 'north') + 0.45, 880], [wd(7, 'week', 2) + 0.1, 2150], [LE(7) + 0.7, 2700]], lin),
          X = go(t),
          F = 1060,
          v = fly(t, [[cutE, 960, 560, 1.12], [LE(7) + 0.6, 1000, 540, 1.04]]);
        const wk: [number, string][] = [[wd(7, 'moves'), 'week 1'], [wd(7, 'north') + 0.3, 'week 2'], [wd(7, 'week'), 'week 3'], [wd(7, 'week', 2), 'week 4']];
        const boyX = 1430 + go(LE(7) + 0.35) - X;
        return (
          <g>
            <Roll id="fields" x={X} v={v} d={1} />
            {/* behind the rain line the land is already green */}
            <linearGradient id="gDown" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#000" />
              <stop offset="1" stopColor="#fff" />
            </linearGradient>
            <linearGradient id="gSide">
              <stop offset="0" stopColor="#000" stopOpacity="0" />
              <stop offset="1" stopColor="#000" />
            </linearGradient>
            <mask id="front" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
              <rect y={590} width={1920} height={60} fill="url(#gDown)" />
              <rect y={649} width={1920} height={440} fill="#fff" />
              <rect x={F - 190} y={400} width={240} height={700} fill="url(#gSide)" />
              <rect x={F + 49} y={400} width={1000} height={700} fill="#000" />
            </mask>
            <rect y={480} width={1920} height={600} fill="#62b23c" opacity=".8" mask="url(#front)" style={{mixBlendMode: 'color'}} />
            <Shower t={t} n={130} x0={-60} x1={F + 20} y0={200} y1={860} ground={190} slant={-24} s={1.25} />
            <Layer v={v}>
              {[...Array(26)].map((_, i) => {
                const x = i * 118 - 200 - (X % 118) + 0,
                  id = i + Math.floor(X / 118);
                return x < F - 20 ? <Rice key={id} t={t} x={x} y={1040 - (id % 2) * 46} s={0.85} g={cl((F - x) / 260)} seed={id} /> : null;
              })}
              <Bank t={t} x={560} y={210} w={1000} />
              {wk.map(([tw, w], i) => (
                <Post key={i} x={F + 60 + go(tw) - X} y={985} text={w} s={0.95 + 0.12 * hop(t, tw, 1, 0.3)} c={t > tw ? '#c8f5a8' : '#fffdf4'} />
              ))}
              <Post x={boyX + 260} y={985} text="DELHI" s={1.05} c="#ffe27a" h={330} />
              <Kid t={t} id="lookup" x={boyX} y={990} gh={470} mood="happy2" lx={-0.3} ly={-0.8} />
              <Umbrella t={t} x={boyX - 150} y={905} s={0.66} a={-6} mood="laugh" />
            </Layer>
            <Guest t={t} p={(q) => [F - 80 + sn(q, 2) * 20, 330 + sn(q, 1.4) * 14]} s={1.02} look="laugh" lean={5} hl={[-195, 160]} hr={[200, 130]} bagL={{kind: 'round', fill: 0.7, swell: 0.6, a: 40}} bagR={{kind: 'case', fill: 0.7, swell: 0.4, a: -20}} />
          </g>
        );
      },
    },
  ];
  return (
    <g>
      <Paint />
      <Shots t={t} list={shots} />
    </g>
  );
};

/* 8  Rivers fill. The soil drinks. Rice goes into the fields. When the monsoon brings too little ... */
const Paddy: React.FC<{t: number; a: number; dry?: number; droop?: number; g?: number}> = ({t, a, dry = 0, droop = 0, g = 1}) => (
  <g>
    <path d="M775 768H1200L1402 990H462Z" fill="#7fd3ee" opacity={0.86 * (1 - dry)} />
    <clipPath id="paddy">
      <path d="M775 768H1200L1402 990H462Z" />
    </clipPath>
    {dry < 1 && (
      <g clipPath="url(#paddy)" opacity={1 - dry}>
        <Shimmer t={t} y0={775} y1={985} x0={480} x1={1390} n={30} c="#ffffff" o={0.9} />
      </g>
    )}
    {[0, 1, 2, 3, 4].map((r) => {
      const u = r / 4,
        y = mix(792, 985, u * u * 0.4 + u * 0.6),
        half = mix(205, 450, (y - 768) / 222),
        n = 9;
      return [...Array(n)].map((_, i) => {
        const at0 = a + r * 0.13 + i * 0.045;
        return <Rice key={r + '_' + i} t={t} x={mix(985 - half, 940 + half, i / (n - 1))} y={y} s={mix(0.42, 0.98, u) * (1 - dry * 0.25)} g={g * popIn(t, at0, 0.3)} d={droop * (0.8 + 0.4 * rnd(i + r))} seed={i * 0.3 + r} />;
      });
    })}
  </g>
);
const S8: React.FC<T> = ({t}) => {
  const fill = wd(8, 'Rivers') - 0.1,
    cutB = wd(8, 'The') - 0.1,
    dr = wd(8, 'drinks'),
    cutC = wd(8, 'Rice') - 0.3,
    cutD = wd(8, 'When') - 0.3,
    suf = wd(8, 'crops') - 0.1,
    cutE = wd(8, 'and') + 0.05,
    cost = wd(8, 'costs');
  const river = 'M430 905Q560 1000 800 1010T1300 1020T2100 1000';
  const shots: Shot[] = [
    {
      a: 0,
      C: () => {
        const v = fly(t, [[L(8) - 0.4, 420, 800, 1.6], [fill + 0.6, 560, 790, 1.44], [cutB + 0.5, 900, 780, 1.36]]),
          k = pr(t, fill - 0.25, fill + 0.65, back),
          f = pr(t, fill + 0.05, cutB - 0.15),
          ride = pr(t, fill + 0.55, cutB + 0.35, (z) => z * z);
        return (
          <g>
            <Place id="fields" v={v} d={1}>
              <g fill="none" strokeLinecap="round" opacity={f > 0 ? 1 : 0}>
                <path d={river} pathLength={1} strokeDasharray={`${f} 2`} stroke="#9c7a48" strokeWidth={118} />
                <path d={river} pathLength={1} strokeDasharray={`${f} 2`} stroke="#2f86c8" strokeWidth={92} />
                <path d={river} pathLength={1} strokeDasharray={`${f} 2`} stroke="#6fcdf0" strokeWidth={78} />
                <path d={river} pathLength={1} strokeDasharray=".06 .11 .02 .07" strokeDashoffset={-t * 0.42} stroke="#ffffff" strokeWidth={4} transform="translate(0 -20)" opacity={0.9 * pr(f, 0.6, 1)} />
                <path d={river} pathLength={1} strokeDasharray=".03 .16 .08 .09" strokeDashoffset={-t * 0.36} stroke="#d8f6ff" strokeWidth={4} transform="translate(0 10)" opacity={0.9 * pr(f, 0.6, 1)} />
              </g>
              <Puddle t={t} x={300} y={880} w={mix(62, 280, k)} />
              <Duck t={t} x={mix(300, 330, k) + ride * 620} y={mix(880, 862, k) + ride * 130 - hop(t, fill + 0.5, 90, 0.4)} s={0.98} mood={t > fill ? 'laugh' : 'worry'} ly={-0.8} />
              <Shower t={t} n={120} y1={850} ground={170} s={1.3} />
            </Place>
          </g>
        );
      },
    },
    {
      a: cutB,
      C: () => {
        const v = fly(t, [[cutB, 960, 800, 1.42], [cutC + 0.5, 950, 800, 1.58]]),
          g = Math.max(hop(t, dr - 0.1, 1, 0.3), hop(t, dr + 0.22, 1, 0.3), hop(t, dr + 0.54, 1, 0.32), t < dr - 0.1 ? 0.45 : 0);
        return (
          <g>
            <Place id="fields" v={v} d={1}>
              <path d="M765 765H1205L1410 995H452Z" fill="#c98a52" stroke="#8a552c" strokeWidth={8} strokeLinejoin="round" />
              <path d="M765 765H1205L1410 995H452Z" fill="#7a4520" opacity={0.42 * pr(t, dr, cutC + 0.2)} />
              {[0.2, 0.4, 0.6, 0.8].map((q) => (
                <path key={q} d={`M${mix(765, 1205, q)} 765L${mix(452, 1410, q)} 995`} stroke="#a36a38" strokeWidth={8} opacity=".5" />
              ))}
              <Soil t={t} x={940} y={852 + hop(t, dr + 0.9, 10, 0.3)} s={0.9} gulp={g} />
              {[...Array(16)].map((_, i) => {
                const q = (t * 1.5 + rnd(i * 3)) % 1;
                return <Drop key={i} t={t} x={mix(620 + i * 44, 940, q * q)} y={mix(480, 905, q * q)} r={mix(15, 8, q)} face={false} />;
              })}
              <Shower t={t} n={90} y1={800} ground={200} s={1.2} />
              {t > dr + 0.3 && (
                <g transform={`translate(1120 ${780 - (t - dr - 0.3) * 90})`}>
                  <Txt x={0} y={0} s={56} c="#ffffff" o={1 - pr(t, dr + 0.8, dr + 1.2)}>
                    gulp!
                  </Txt>
                </g>
              )}
            </Place>
          </g>
        );
      },
    },
    {
      a: cutC,
      C: () => {
        const v = fly(t, [[cutC, 1060, 680, 1.26], [wd(8, 'fields'), 1040, 620, 1.1], [cutD + 0.5, 1000, 580, 1.05]]);
        return (
          <g>
            <Place id="fields" v={v} d={1}>
              <rect x={-100} y={700} width={2120} height={400} fill="#6fe04f" opacity=".45" style={{mixBlendMode: 'multiply'}} />
              <path d="M300 640Q960 -60 1700 640" fill="none" stroke="#ff9ac8" strokeWidth={26} opacity=".5" />
              <path d="M326 640Q960 -14 1674 640" fill="none" stroke="#ffe27a" strokeWidth={26} opacity=".5" />
              <path d="M352 640Q960 32 1648 640" fill="none" stroke="#8fe6c8" strokeWidth={26} opacity=".5" />
              <Puddle t={t} x={280} y={880} w={280} />
              <Duck t={t} x={240 + (t - cutC) * 60} y={865} s={0.8} mood="laugh" />
              <Paddy t={t} a={cutC + 0.25} />
              <Shower t={t} n={60} y1={820} ground={200} s={0.75} />
              <Ground x={1560} y={1000} w={130} />
              <Kid t={t} id="joy" x={1560} y={1000 - Math.abs(Math.sin((t - cutC) * 5.2)) * 70} gh={560} mood="laugh" a={sn(t, 1.2) * 4} />
            </Place>
          </g>
        );
      },
    },
    {
      a: cutD,
      C: () => {
        const v = fly(t, [[cutD, 960, 640, 1.12], [suf, 960, 720, 1.36], [cutE + 0.5, 960, 740, 1.42]]),
          sad = pr(t, suf, suf + 0.6),
          cx = mix(560, 940, pr(t, cutD, wd(8, 'little'), eo));
        return (
          <g>
            <Place id="fields" v={v} d={1}>
              <Heat t={t} y={930} n={12} o={0.6} />
              <Paddy t={t} a={cutD - 3} dry={1} g={0.72} droop={0.12 + sad * 0.36} />
              <LittleCloud t={t} x={cx} y={430 + sn(t, 2) * 10} s={1.15} mood={t > wd(8, 'too') ? 'worry' : 'calm'} blush={t > wd(8, 'little')} ly={0.8} lx={sn(t, 1.2) * 0.6} />
              {[0, 1, 2].map((i) => {
                const a = wd(8, 'too') + i * 0.28,
                  q = (t - a) / 0.75;
                return q > 0 && q < 1 ? <Drop key={i} t={t} x={890 + i * 52} y={510 + q * q * 360} r={22} mood="worry" seed={i} /> : null;
              })}
            </Place>
            <Pop t={t} a={wd(8, 'too')} b={cutE + 0.1} x={960} y={985} s={100} c="#ffffff">
              too little rain
            </Pop>
          </g>
        );
      },
    },
    {
      a: cutE,
      C: () => {
        const v = fly(t, [[cutE, 1000, 600, 1.08], [cost + 0.2, 1080, 620, 1.2], [wd(8, 'even'), 1160, 680, 1.4], [LE(8) + 0.8, 1130, 680, 1.36]]),
          up = pr(t, cost - 0.1, wd(8, 'more') + 0.4, back),
          x = mix(180, 760, pr(t, cutE - 0.1, cost + 0.3, eo)),
          st = t > cost + 0.35;
        return (
          <g>
            <Place id="street" v={v} d={1}>
              <Cart t={t} x={1290} y={1008} s={0.92} up={up} proud={pr(t, wd(8, 'even') - 0.2, wd(8, 'even') + 0.25, back)} />
              {st ? (
                <g>
                  <Ground x={x} y={1012} w={130} />
                  <Kid t={t} id="lookup" x={x} y={1012 - hop(t, cost + 0.35, 46, 0.35)} gh={600} mood={t > wd(8, 'even') ? 'worry' : 'shock'} lx={1} ly={-0.2 + sn(t, 0.9) * 0.4} a={sn(t, 1.8) * 1.5} />
                  <g transform={`translate(${x - 190} ${1016 - 154 - hop(t, cost + 0.5, 30, 0.3)}) scale(.72) rotate(${sn(t, 2) * 2})`}>
                    <Basket />
                  </g>
                </g>
              ) : (
                <Stroll t={t} x={x} y={1012} gh={600} umb={false} basket mood="happy2" lx={0.9} pace={0.5} />
              )}
            </Place>
          </g>
        );
      },
    },
  ];
  return (
    <g>
      <Paint />
      <Shots t={t} list={shots} />
    </g>
  );
};

/* 9  In winter, the land cools faster than the sea. So the wind turns round ... The guest goes home. */
const S9: React.FC<T> = ({t}) => {
  const cools = wd(9, 'cools'),
    cutB = wd(9, 'So') - 0.12,
    turn = wd(9, 'turns'),
    cutC = wd(9, 'and') + 0.05,
    cutD = wd(9, 'The', 4) - 0.2,
    home = wd(9, 'home');
  const shots: Shot[] = [
    {
      a: 0,
      C: () => {
        const v = knock(fly(t, [[L(9) - 0.4, 960, 560, 1.06], [cools - 0.1, 1130, 560, 1.24], [cools + 0.6, 1130, 550, 1.22], [cools + 1.15, 960, 535, 1.04], [cutB + 0.5, 960, 530, 1.02]]), t, cools + 1.0, 14),
          hi = cools + 1.0;
        return (
          <Model
            t={t}
            v={v}
            winter
            sx={890}
            land={kf(t, [[wd(9, 'land'), 0.72], [cools + 0.7, 0.12]])}
            sea={kf(t, [[wd(9, 'land'), 0.5], [cutB, 0.42]])}
            landMood={t > cools ? 'worry' : 'calm'}
            seaMood="happy2"
            hatted={pr(t, cools + 0.35, cools + 0.75, ei)}
            back={
              <g>
                {t > cools && <Rising t={t} a={cools - 1.2} x0={150} x1={780} y1={660} n={9} />}
                {t > cools - 0.4 && <Packed t={t} a={cools - 0.5} x0={1120} y1={600} cols={9} rows={4} press={pr(t, hi, hi + 0.2)} gap={72} />}
              </g>
            }
          >
            <Word t={t} a={hi} x={1400} y={300} text="HIGH" heavy c="#2f7fe0" />
            <Word t={t} a={hi + 0.15} x={400} y={270} text="LOW" c="#ff6a4d" />
          </Model>
        );
      },
    },
    {
      a: cutB,
      C: () => {
        const v = fly(t, [[cutB, 1020, 560, 1.12], [turn + 0.4, 1000, 520, 1.04], [cutC + 0.5, 900, 520, 1.08]]);
        const p: Path = (q) => {
          const a = turn - 0.05,
            b = turn + 0.7;
          if (q < a) return [mix(700, 1290, cl((q - cutB + 0.2) / (a - cutB + 0.2))), 660];
          if (q < b) {
            const g = ((q - a) / (b - a)) * Math.PI;
            return [1290 + Math.sin(g) * 170, 490 + Math.cos(g) * 170];
          }
          return [1290 - Math.pow(q - b, 1.15) * 900, 320];
        };
        const dir = (q: number) => Math.cos(cl((q - turn - 0.02) / 0.62) * Math.PI),
          flip = t > turn + 0.33 && t < turn + 0.85 ? -1 : 1;
        return (
          <g>
            <Place id="skyroad" v={v} d={1}>
              <Sun t={t} x={960} y={150} r={80} winter lx={sn(t, 2)} ly={0.8} />
              <Post x={420} y={960} text="winter" arrow={-1} s={1.2} c="#d8f1ff" />
              <Guest t={t} p={p} dir={dir} s={0.95} look={t > turn && t < turn + 0.5 ? 'shock' : 'happy'} hat={{flip, a: flip < 0 ? 14 : hop(t, turn + 0.85, -16, 0.35)}} hl={[-180, 150]} hr={[185, 150]} bagR={{kind: 'case', fill: 0}} bagL={{kind: 'round', fill: 0}} len={0.9} />
            </Place>
            <Motes t={t} n={40} c="#ffffff" vx={-90} />
          </g>
        );
      },
    },
    {
      a: cutC,
      dir: -1,
      C: () => {
        const v = fly(t, [[cutC, 1260, 480, 1.3], [wd(9, 'to'), 900, 520, 1.12], [cutD + 0.5, 640, 560, 1.22]]),
          p: Path = (q) => [mix(1900, 520, pr(q, cutC - 0.2, cutD + 0.4, (x) => x)), kf(q, [[cutC, 350], [wd(9, 'land', 2), 330], [cutD, 470]])];
        return (
          <g>
            <Place id="ghats" v={v} d={1}>
              <Shimmer t={t} y0={760} y1={980} x0={0} x1={760} n={26} c="#ffffff" o={0.7} />
              <Post x={1600} y={885} text="land" s={0.85 * popIn(t, wd(9, 'from') - 0.1)} c="#ffe27a" />
              <Post x={300} y={945} text="ocean" s={0.85 * popIn(t, wd(9, 'to') - 0.1)} c="#bfeaff" />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const q = (t * 0.55 + rnd(i * 3)) % 1;
                return <Puff key={i} t={t} x={mix(1950, -60, q)} y={mix(330, 560, q) + (rnd(i) - 0.5) * 260} r={34} run={1} dir={-1} mood="happy2" seed={i} />;
              })}
              <Guest t={t} p={p} dir={-1} s={0.86} look="laugh" lean={5} hl={[-190, 130]} hr={[195, 120]} bagR={{kind: 'case', fill: 0, a: 12}} bagL={{kind: 'round', fill: 0, a: -16}} len={1.15} />
            </Place>
            <Streaks t={t} n={10} v={-2200} c="#ffffff" o={0.6} y0={120} y1={760} />
          </g>
        );
      },
    },
    {
      a: cutD,
      dir: -1,
      C: () => {
        const v = fly(t, [[cutD, 960, 560, 1.16], [LE(9) + 0.9, 840, 580, 1.24]]),
          far = pr(t, cutD + 0.2, LE(9) + 0.9, (x) => x),
          s = mix(0.95, 0.5, far);
        return (
          <g>
            <Place id="ocean" v={v} d={1}>
              <Clouds t={t} c="#ffffff" o={0.5} y={150} n={3} v={-30} s={0.7} />
              <Sun t={t} x={420} y={600} r={90} winter mood="happy2" lx={0.6} />
              <rect x={-100} y={718} width={2120} height={34} fill="#3f9fc6" />
              <Shimmer t={t} y0={724} y1={850} x0={220} x1={640} n={26} c="#fff3c0" o={0.95} />
              <Guest t={t} p={(q) => [mix(1060, 640, pr(q, cutD, LE(9) + 0.9, (x) => x)), mix(470, 530, pr(q, cutD, LE(9) + 0.9, lin))]} dir={0.98} s={s} look={t > home ? 'wink' : 'happy'} hat={null} tail={-0.1} len={-0.9} hl={[-160, 180]} hr={[190, -100 + sn(t, 0.55) * 34]} ar={-70} bagL={{kind: 'round', fill: 0}} />
              <Hat t={t} x={mix(1060, 640, far) + s * (205 + sn(t, 0.55, 0.1) * 24)} y={mix(470, 530, far) + s * (-150 + sn(t, 0.55) * 34)} s={s * 0.95} a={18 + sn(t, 0.55, 0.1) * 18} />
              <Duck t={t} x={mix(1500, 1090, pr(t, cutD, LE(9) + 0.9, eo))} y={870 + sn(t, 1.3) * 10} s={1.05} flip mood="happy2" />
              <Bag t={t} x={mix(1620, 1210, pr(t, cutD, LE(9) + 0.9, eo))} y={800 + sn(t, 1.3, 0.2) * 10} s={0.62} fill={0.3} a={sn(t, 1.6) * 8} />
              <Waves t={t} y={905} v={-60} />
            </Place>
            <Pop t={t} a={home - 0.1} x={960} y={985} s={96} c="#ffffff">
              see you next summer!
            </Pop>
          </g>
        );
      },
    },
  ];
  return (
    <g>
      <Paint />
      <Shots t={t} list={shots} />
    </g>
  );
};

/* 10  So when summer is too hot, be polite ... He leaves the umbrella at home. */
const S10: React.FC<T> = ({t}) => {
  const pol = wd(10, 'be'),
    cutB = wd(10, 'That') - 0.12,
    wr = wd(10, 'invitation') - 0.1,
    cutC = wd(10, 'And') - 0.1,
    cutD = wd(10, 'first') + 0.25,
    fall = wd(10, 'fall'),
    cutE = wd(10, 'the', 2) + 0.05,
    meet = wd(10, 'meet'),
    guest = wd(10, 'guest'),
    cutF = wd(10, 'He') - 0.12,
    home = wd(10, 'home'),
    cutG = LE(10) + 0.75,
    end = LE(10) + 3.1;
  const Street = (party: boolean) => {
    const v = party
        ? fly(t, [[cutG, 900, 560, 1.12], [cutG + 1.2, 960, 540, 1.03], [end + 4, 960, 520, 1.1]])
        : fly(t, [[cutE, 620, 640, 1.22], [meet, 900, 600, 1.16], [guest + 0.3, 960, 540, 1.04], [cutF + 0.5, 960, 540, 1.06]]),
      run = pr(t, cutE - 0.1, meet + 0.15, (x) => x),
      x = party ? 820 : mix(-160, 800, run),
      met = party || t > guest - 0.1,
      sway = party ? sn(t, 1.24) : 0;
    const jy = 1000 - (met ? Math.abs(Math.sin((t - guest) * 5.07)) * 80 : 0);
    const given = party ? pr(t, cutG + 0.35, cutG + 0.85, eio) : 0,
      gp: P = party ? [1330 + sway * 36, 330 + sn(t, 0.62) * 16] : [mix(1900, 1300, pr(t, cutE + 0.1, guest - 0.1, eo)), mix(-160, 370, pr(t, cutE + 0.1, guest - 0.1, eo)) + sn(t, 2) * 10];
    return (
      <g>
        <Place id="street" v={v} d={1}>
          <rect x={-100} y={940} width={2120} height={200} fill="#8fd6f2" opacity=".5" />
          <Neighbours t={t} a={party ? 0 : cutE + 0.1} gap={0.05} up={0.8} wave={1} mood="laugh" lx={(q) => cl((gp[0] - q) / 400, -1, 1)} skip={[9, 11]} />
          <Rays x={gp[0]} y={gp[1]} c="#ffffff" o={0.18} a={t * 9} n={14} />
          <Puddle t={t} x={1500} y={1010} w={190} />
          <Puddle t={t} x={300} y={1022} w={150} />
          <Guest t={t} p={(q) => (party ? [1330 + sn(q, 1.24) * 36, 330 + sn(q, 0.62) * 16] : [mix(1900, 1300, pr(q, cutE + 0.1, guest - 0.1, eo)), mix(-160, 370, pr(q, cutE + 0.1, guest - 0.1, eo)) + sn(q, 2) * 10])} dir={-1} s={1.16} look={met ? 'laugh' : 'happy'} lean={sway * 6} lx={0.6} ly={0.5} hat={given > 0 ? null : {a: met && !party ? -hop(t, guest, 22, 0.6) : 0}} hr={met ? [215, 110 + sn(t, 0.62) * 26] : [190, 90]} ar={20} hl={[-180, 60 + sn(t, 0.62, 0.3) * 30]} al={150} tail={-0.25} />
          <Ground x={x} y={1003} w={met ? 110 : 130} />
          {met ? (
            <Kid t={t} id="joy" x={x + sway * 26} y={jy} gh={610} mood="laugh" a={sway * 7} />
          ) : (
            <Kid t={t} id="run" x={x} y={1000 - Math.abs(Math.sin(t * 9)) * 34} gh={610} mood="laugh" a={Math.sin(t * 9) * 3} />
          )}
          {given > 0 && (
            <Hat t={t} x={mix(gp[0], x + sway * 26 + sway * 50, given)} y={mix(gp[1] - 130, jy - 585, given) - Math.sin(given * Math.PI) * 150} a={mix(0, 360, given) + sway * 7 + 4} s={mix(1.16, 0.78, given)} />
          )}
          {!met && [0, 1, 2].map((i) => <path key={i} d={`M${x - 210 - i * 40} ${760 + i * 80}h-120`} stroke="#ffffff" strokeWidth={12} strokeLinecap="round" />)}
          {met && [...Array(8)].map((_, i) => {
            const u = ((t - guest) * 5.07) / Math.PI,
              q = u % 1;
            return q < 0.4 ? <Drop key={i} t={t} x={x + (i - 3.5) * (30 + q * 130)} y={990 - Math.sin((q / 0.4) * Math.PI) * (70 + rnd(i) * 70)} r={14} face={false} /> : null;
          })}
          {party && <Duck t={t} x={1500 + sway * 24} y={1006} s={0.9} flip mood="laugh" />}
          <Shower t={t} n={150} y1={950} ground={90} on={party ? 1 : pr(t, cutE - 0.2, cutE + 0.4)} />
        </Place>
        <Shower t={t} n={16} s={2} seed={50} y1={1080} ground={0} />
      </g>
    );
  };
  const shots: Shot[] = [
    {
      a: 0,
      C: () => {
        const v = fly(t, [[L(10) - 0.4, 900, 620, 1.3], [pol - 0.1, 900, 560, 1.2], [pol + 0.5, 930, 540, 1.28], [cutB + 0.5, 940, 530, 1.32]]),
          nice = t > pol;
        return (
          <g>
            <Place id="terrace" v={v} d={1}>
              <clipPath id="door10">
                <path d="M660 185H1262V645H660Z" />
              </clipPath>
              <g clipPath="url(#door10)">
                <Sun t={t} x={1090} y={335} r={118} mood={t > pol + 0.35 ? 'laugh' : nice ? 'shock' : 'calm'} lx={-0.8} ly={0.6} />
              </g>
              <Heat t={t} y={860} n={11} o={0.55} />
              <Umbrella t={t} x={1330} y={890} s={0.85} a={8} mood={nice ? 'happy2' : 'worry'} lx={-0.8} />
              <Pot t={t} x={1500} y={990} s={1.05} mood={nice ? 'happy2' : 'sly'} lx={-0.8} ly={-0.9} droop={nice ? 0.2 : 0.7} seed={6} />
              <Ground x={760} y={1000} w={130} />
              {nice ? (
                <Kid t={t} id="polite" x={775} y={1002} gh={620} mood="happy2" lx={0.7} ly={-0.6} a={mix(-9, 0, pr(t, pol, pol + 0.35, back)) + sn(t, 2.2)} />
              ) : (
                <Kid t={t} id="hot" x={760} y={1002} gh={620} mood="worry" lx={0.6} ly={-0.6} a={sn(t, 1.5) * 2} />
              )}
            </Place>
          </g>
        );
      },
    },
    {
      a: cutB,
      C: () => {
        const v = fly(t, [[cutB, 960, 560, 1.06], [wd(10, 'written') + 0.3, 900, 560, 1.16], [cutC + 0.5, 880, 560, 1.18]]),
          ink = pr(t, wr, wd(10, 'written') + 0.25, lin),
          S = 1.75,
          px = 760 + (-200 + 400 * ink) * S,
          py = 590 + (sn(t, 0.17) * 40 - 5) * S;
        return (
          <g>
            <Place id="skyroad" v={v} d={1}>
              <Rays x={1480} y={290} c="#fff3b0" o={0.7} a={t * 10} n={14} />
              <Card t={t} x={760} y={590 + sn(t, 2.4) * 6} s={S} ink={ink} a={-3} />
              {ink > 0 && ink < 1 && (
                <g>
                  <path d={`M1400 370L${px} ${py}`} stroke="#fff3b0" strokeWidth={34} strokeLinecap="round" opacity=".75" />
                  <path d={`M1400 370L${px} ${py}`} stroke="#ffb52e" strokeWidth={12} strokeLinecap="round" />
                  <Glow x={px} y={py} r={90} c="#fff6c8" />
                </g>
              )}
              <Sparks t={t} n={10} x={px - 90} y={py - 90} w={180} h={180} r={26} c="#ffffff" />
              <Sun t={t} x={1480} y={290} r={150} mood={ink >= 1 ? 'laugh' : 'sly'} lx={-0.8} ly={0.8} />
            </Place>
            <Motes t={t} n={40} c="#fff3b0" />
          </g>
        );
      },
    },
    {
      a: cutC,
      C: () => {
        const v = fly(t, [[cutC, 960, 520, 1.1], [cutD + 0.5, 1010, 620, 1.36]]),
          q = pr(t, wd(10, 'when', 2) + 0.1, cutD + 0.1, ei);
        return (
          <g>
            <Place id="cloudroom" v={v} d={1}>
              <Guest t={t} p={[850, 440]} s={1.12} look="wink" lx={0.8} ly={0.7} lean={6} hl={[-150, 190]} hr={[205, 110]} bagR={{kind: 'round', fill: 0.9, swell: 0.8, a: mix(0, -38, pr(t, cutC, cutC + 0.5, back))}} />
              <g transform={`translate(${mix(1290, 1330, q)} ${mix(690, 960, q) - hop(t, wd(10, 'when', 2) - 0.1, 60, 0.4)})`}>
                <path d="M-70 -86Q0 -190 70 -86Q0 -112 -70 -86Z" fill="url(#pPink)" stroke={INKY} strokeWidth={6} strokeLinejoin="round" />
                <path d="M-68 -88L-22 -30M68 -88L22 -30" stroke={INKY} strokeWidth={4} />
                <Drop t={t} x={0} y={0} r={46} mood="laugh" />
              </g>
            </Place>
          </g>
        );
      },
    },
    {
      a: cutD,
      C: () => {
        const v = fly(t, [[cutD, 960, 560, 1.12], [fall + 0.1, 960, 700, 1.4], [cutE + 0.5, 960, 660, 1.3]]),
          q = pr(t, cutD - 0.1, fall, (x) => x * x),
          d = t - fall;
        return (
          <g>
            <Place id="terrace" v={v} d={1}>
              <Kid t={t} id="lookup" x={760} y={1004 - hop(t, fall + 0.1, 50, 0.35)} gh={600} mood={d > 0 ? 'shock' : 'calm'} lx={0.9} ly={d > 0 ? 0.6 : -0.8} />
              {d < 0 && (
                <g transform={`translate(985 ${mix(120, 806, q)})`}>
                  <Drop t={t} x={0} y={0} r={40} mood="laugh" />
                  <Bag t={t} x={46} y={-4} s={0.26} fill={0.5} a={-20} />
                </g>
              )}
              {d > 0 && (
                <g>
                  <ellipse cx={985} cy={842} rx={48} ry={11} fill="#6fcdf0" stroke="#2c7fc0" strokeWidth={4} />
                  {[0, 0.18].map((k) => (
                    <ellipse key={k} cx={985} cy={842} rx={cl(d - k) * 330} ry={cl(d - k) * 74} fill="none" stroke="#ffffff" strokeWidth={Math.max(0.1, 14 * (1 - (d - k) * 1.3))} opacity={cl(1.3 - (d - k) * 1.5)} />
                  ))}
                  {[...Array(9)].map((_, i) => {
                    const g = (i / 8 - 0.5) * 2.4,
                      e = d / 0.55;
                    return e < 1 ? <Drop key={i} t={t} x={985 + Math.sin(g) * 210 * e} y={838 - Math.cos(g) * 260 * e + 300 * e * e} r={15} face={false} /> : null;
                  })}
                </g>
              )}
              <Shower t={t} on={pr(t, fall + 0.35, cutE + 0.5)} n={60} x0={760} x1={1170} y0={200} y1={790} ground={90} s={0.8} />
              <Pot t={t} x={1350} y={990} s={1.05} mood={d > 0 ? 'laugh' : 'calm'} lx={-0.8} ly={-0.4} droop={0.5 * (1 - pr(t, fall, fall + 0.5))} seed={6} />
            </Place>
          </g>
        );
      },
    },
    {a: cutE, C: () => Street(false)},
    {
      a: cutF,
      C: () => {
        const v = fly(t, [[cutF, 1060, 560, 1.1], [wd(10, 'umbrella'), 1290, 600, 1.3], [cutG + 0.5, 1330, 610, 1.36]]),
          ex = Math.abs(Math.sin((t - cutF) * 6)) * 34,
          open = 0.34 * hop(t, home + 0.15, 1, 0.6);
        return (
          <g>
            <Place id="terrace" v={v} d={1}>
              <clipPath id="panes">
                <path d="M660 185H1262V905H660ZM1316 200H1574V870H1316ZM355 200H605V870H355Z" />
              </clipPath>
              <g clipPath="url(#panes)">
                <Shower t={t} n={120} x0={300} x1={1640} y0={150} y1={790} ground={100} s={0.8} />
                {/* far below, the two of them */}
                <LittleCloud t={t} x={960} y={300 + sn(t, 1.2) * 10} s={0.9} rain={1} mood="laugh" />
              </g>
              {/* its own small breath on the glass */}
              <ellipse cx={1396} cy={470 - ex * 0.4} rx={70 + sn(t, 1.2) * 8} ry={52 + sn(t, 1.2) * 6} fill="#ffffff" opacity=".55" />
              <g>
                <path d="M1470 906h110v26h-110z" fill="url(#pWood)" stroke={INKY} strokeWidth={6} strokeLinejoin="round" />
              </g>
              <Ground x={1430} y={962} w={74 - ex * 0.6} />
              <Umbrella t={t} x={1450} y={820 - ex} s={1.28} a={-7 + sn(t, 0.9) * 3} open={open} mood={t > home ? 'laugh' : t > wd(10, 'umbrella') ? 'happy2' : 'shock'} lx={-0.9} ly={-0.2} />
              <Pot t={t} x={1130} y={1000} s={1.05} mood="laugh" lx={0.7} ly={-0.5} seed={8} />
            </Place>
          </g>
        );
      },
    },
    {a: cutG, C: () => Street(true)},
  ];
  return (
    <g>
      <Paint />
      <Shots t={t} list={shots} />
      <Recap
        t={t}
        a={end}
        rows={[
          'The monsoon is a wind that turns with the seasons.',
          'Land heats up faster than the sea.',
          'Air flows from high pressure to low pressure.',
          'At the hills it climbs, cools and rains.',
          'In winter it turns round and blows out to sea.',
        ]}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'zoom', from: ['#ffb3d9', 1185, 780]},
  {C: S2, k: 'zoom', from: ['#8fdcf6', 920, 200]},
  {C: S3, k: 'zoom', from: ['#ffe27a', 960, 330]},
  {C: S4, k: 'zoom', from: ['#ffd9a0', 300, 860]},
  {C: S5, k: 'cut'},
  {C: S6, k: 'zoom', from: ['#fff1a8', 960, 400]},
  {C: S7, k: 'zoom', from: ['#a6e6fb', 960, 760]},
  {C: S8, k: 'zoom', from: ['#bdf09a', 960, 860]},
  {C: S9, k: 'zoom', from: ['#d8f1ff', 1290, 700]},
  {C: S10, k: 'zoom', from: ['#fff3c0', 640, 600]},
];
