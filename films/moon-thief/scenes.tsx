// "Who Keeps Eating the Moon?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Cross, GOLD, Glow, L, LE, Layer, Motes, Pic, Point, Poof, Pop, Rays, Recap, Roll, Shimmer, Sparks, Tag, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, sweat, wd, type Mood, type Scene, type View} from '@kit';
import {
  Boat, Calendar, Crumbs, Dome, Earth, Finger, Holder, INKY, Kid, Leaves, Moon, Orange, Owl, Paint, Phone, Pov, REACH, Reel, Stage, Stamp, Sun, SunLamp, Thief, TopFloor, TopGirl, TopLamp, Visitor, at, holderEye, holderOrange, popIn, spot, topOrange, useKey,
} from './cast';

type T = {t: number};
const lin = (x: number) => x,
  smooth = (x: number) => x * x * (3 - 2 * x),
  deg = (a: number) => (a * Math.PI) / 180,
  aim = (x0: number, y0: number, x1: number, y1: number) => (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
/** a bump of size 1 at the moment a, w seconds long on each side */
const bump = (t: number, a: number, w = 0.2) => Math.max(0, 1 - Math.abs(t - a) / w);
/** a hop: 0, up, 0 */
const hop = (t: number, a: number, d = 0.45, h = 60) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI) * h);
/** she walks: small steps while `go` is 1 */
const step = (t: number, go: number, h = 16) => Math.abs(Math.sin(t * 9)) * h * go;
const FAIRY = [[318, 790], [350, 812], [388, 830], [442, 845], [494, 848], [548, 842], [606, 822], [652, 796], [794, 770], [818, 800], [848, 820], [880, 842], [924, 852], [966, 850], [1002, 834], [1034, 820], [1064, 800], [1102, 770], [1130, 812], [1180, 840], [1240, 852], [1276, 850], [1314, 836], [1360, 800], [1384, 772], [1758, 536], [1792, 554], [1842, 574], [1900, 584]];
/* the rooftop at night, with things in its sky (sky) and on its floor (children) */
const Roof: React.FC<{t: number; v: View; sky?: any; children?: any; dark?: number}> = ({t, v, sky, children, dark}) => (
  <g>
    <Stage id="rooftop" v={v} dark={dark}>
      {FAIRY.map(([x, y], i) => (
        <Glow key={i} x={x} y={y} r={30 + 8 * sn(t, 1.5, i * 0.21)} c="#ffd98a" o={0.7} />
      ))}
      {sky}
      {children}
    </Stage>
    <Clouds t={t} y={250} n={4} c="#86a8d8" o={0.09} />
    <Motes t={t} n={22} c="#ffe9a8" o={0.45} r={3} />
    <Layer v={v} d={1.5}>
      <Leaves t={t} x={60} y={1230} s={0.9} />
      <Leaves t={t} x={1880} y={1240} s={0.85} flip />
    </Layer>
  </g>
);
/* a round window that opens on another place */
const Iris: React.FC<{x: number; y: number; p: number; children: any; c?: string}> = ({x, y, p, children, c = GOLD}) => {
  const id = useKey();
  return p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={p < 1 ? `url(#${id})` : undefined}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );
};
const NotToScale: React.FC<{t: number; a: number; b?: number; x?: number; y?: number}> = ({t, a, b, x = 1700, y = 985}) => (
  <Tag t={t} a={a} b={b} x={x} y={y} s={34} c="#0b1f33">
    not to scale
  </Tag>
);

/* 0  Every month, something takes a bite out of the Moon ... So who is doing it? */
const S0: React.FC<T> = ({t}) => {
  const b1 = wd(0, 'bite'),
    b2 = wd(0, 'bite', 2),
    in0 = wd(0, 'something'),
    c1 = wd(0, 'weeks') + 0.1,
    gone = wd(0, 'gone') + 0.05,
    nob = wd(0, 'nobody') - 0.3,
    so = wd(0, 'So') - 0.1,
    st = (gone - c1) / 3,
    c2 = c1 + st,
    c3 = c2 + st;
  const MX = 860,
    MY = 330,
    R = 220,
    bites = [b1, b2, c1, c2, c3, gone],
    ph = [0.5, 0.62, 0.75, 0.82, 0.88, 0.94, 1];
  // each bite moves the edge of the light to the next real waning phase: lit on the left, dark coming in from the right
  const p = bites.reduce((q, a, i) => (t < a ? q : mix(ph[i], ph[i + 1], pr(t, a, a + 0.12, eo))), 0.5),
    edge = (q: number) => -Math.cos(q * 2 * Math.PI) * R,
    away = MX + R + 230;
  const tx = kf(t, [[wd(0, 'month') - 0.6, MX + 1150], [in0 + 0.2, away + 20], [b1 - 0.5, away], [b1 - 0.24, away + 70], [b1, MX + edge(0.62) + 185], [b1 + 0.5, away], [b2 - 0.5, away], [b2 - 0.24, away + 60], [b2, MX + 190], [b2 + 0.45, MX + 330], [c1 - 0.2, MX + 330], [c1, MX + edge(0.82) + 200], [c2 - st * 0.45, MX + 230], [c2, MX + edge(0.88) + 200], [c3 - st * 0.45, MX + 200], [c3, MX + edge(0.94) + 190], [gone - st * 0.45, MX + 180], [gone, MX - 20], [gone + 0.5, away + 10], [nob + 0.6, away + 60]]);
  const open = bites.reduce((q, a) => Math.max(q, t < a ? pr(t, a - 0.32, a - 0.12) : 1 - pr(t, a, a + 0.1)), 0) * (t > b1 - 0.4 ? 1 : 0),
    chew = t > b1 + 0.1 && t < gone + 0.2 ? 0.28 * Math.abs(sn(t, 0.42)) : 0,
    burp = bump(t, gone + 0.62, 0.22),
    shake = bites.reduce((q, a) => q + bump(t, a + 0.1, 0.22), 0) * Math.sin(t * 70) * 9;
  let v = fly(t, [[L(0) - 0.5, MX - 30, 340, 1.75], [in0 + 0.3, MX + 90, 330, 1.42], [b1, MX + 130, 330, 1.5], [b2, MX + 90, 330, 1.36], [c1, MX + 60, 380, 1.18], [gone, MX + 60, 400, 1.12], [nob, MX + 90, 400, 1.12], [nob + 0.6, 1590, 700, 2.1], [so - 0.05, 1600, 720, 2.2], [so + 0.45, 760, 640, 1.55], [LE(0) + 0.5, 740, 640, 1.68]]);
  bites.forEach((a, i) => (v = knock(v, t, a, i < 2 ? 20 : 13)));
  const day = 1 + (p - 0.5) * 26,
    X = 780,
    peek = pr(t, so + 0.35, so + 0.75, back);
  const [cx, cy] = [230, 262];
  return (
    <g>
      <Paint />
      <Roof
        t={t}
        v={v}
        sky={
          <g>
            <Moon t={t} x={MX + shake} y={MY} r={R} p={p} mood={t < in0 ? 'happy2' : t < b1 ? 'calm' : t < b1 + 1.1 ? 'shock' : t < b2 ? 'worry' : t < b2 + 0.9 ? 'shock' : 'worry'} lx={t < in0 ? 0 : 1} ly={0.1} />
            {t < so && <Thief t={t} x={tx} y={MY + 10 + Math.sin(t * 5) * 6 - 700 * pr(t, nob - 0.1, nob + 0.5, ei)} s={1.55 + burp * 0.12} open={Math.max(open, chew, burp)} look={t < b1 ? -1 : t > gone + 0.3 ? -0.2 : -0.9} mood={t > gone + 0.2 ? 'full' : 'sly'} fat={cl((p - 0.6) / 0.4)} a={-open * 8} />}
            {bites.map((a, i) => (
              <Crumbs key={i} t={t} a={a} x={MX + edge(ph[i + 1]) + 50} y={MY + 20} n={i < 2 ? 20 : 11} seed={i * 11} />
            ))}
          </g>
        }
      >
        <g>
          <Phone t={t} x={1700} y={824} s={0.72} />
          <Owl t={t} x={1522} y={758} s={0.86} />
        </g>
        {t < so ? (
          <Kid t={t} id="lookup" x={250} y={1016} gh={520} mood={t > b1 ? 'shock' : 'happy2'} lx={0.8} ly={-0.8} />
        ) : (
          <g>
            {/* he is behind you */}
            <Thief t={t} x={X - 268} y={mix(-260, 520, peek)} s={1.15} open={0} look={0.9} ly={0.4} fat={1} mood="sly" />
            <ellipse cx={X} cy={1012} rx={120} ry={13} fill="#050818" opacity={0.5} />
            <Kid t={t} id="magnify" x={X + sn(t, 2.3) * 16} y={1016 - step(t, 1 - pr(t, so + 0.4, so + 0.7), 10)} gh={620} mood="sly" lx={0.9} a={sn(t, 2.3) * 2.4} />
          </g>
        )}
      </Roof>
      {t > c1 - 0.9 && t < nob + 0.3 && <Calendar t={t} x={cx} y={cy} s={1.25 * popIn(t, wd(0, 'two') - 0.15) * (1 - pr(t, nob - 0.1, nob + 0.2))} day={day} head="NIGHT" />}
      {burp > 0.1 && (
        <Txt x={spot(v, tx - 215, 0)[0]} y={spot(v, 0, MY - 215)[1]} s={96 * burp} c={GOLD}>
          burp!
        </Txt>
      )}
    </g>
  );
};

/* 1  Most people blame the Earth ... It sounds clever. It is wrong. */
const S1: React.FC<T> = ({t}) => {
  const bl = wd(1, 'blame') - 0.15,
    they = wd(1, 'They') - 0.25,
    sh = wd(1, 'shadow'),
    hit = wd(1, 'Moon'),
    cle = wd(1, 'clever'),
    wrong = wd(1, 'wrong') + 0.02,
    up = wrong + 0.62;
  const roll = pr(t, they, they + 0.5, back) * (1 - pr(t, up, up + 0.2, ei)),
    CX = 1010,
    CW = 1060,
    TOP = 128,
    CH = 560 * roll;
  let v = fly(t, [[L(1) - 0.4, 960, 440, 1.7], [bl + 0.2, 960, 420, 1.55], [they - 0.1, 960, 440, 1.3], [they + 0.5, 1000, 440, 1.3], [cle, 1000, 420, 1.42], [wrong, 1000, 430, 1.34], [LE(1) + 0.6, 960, 480, 1.18]]);
  v = knock(knock(v, t, wrong + 0.13, 34, 0.55), t, they + 0.42, 9);
  const clip = useKey(),
    grad = useKey(),
    cone = pr(t, sh, hit, eio);
  const EX = CX - 20,
    EY = TOP + 292,
    fears: Mood = t > up ? 'laugh' : t > bl ? 'worry' : 'calm';
  const prints: [number, number, number, number][] = [[700, 300, 200, 0], [1220, 320, -24, 0.12], [730, 520, 160, 0.24], [1200, 520, 22, 0.36]];
  return (
    <g>
      <Paint />
      <Stage id="office" v={v}>
        <Glow x={970} y={90} r={620} c="#ffd98a" o={0.34 + 0.05 * sn(t, 2.2)} />
        {/* the wanted photograph */}
        <g transform={`translate(960 392) rotate(${-2 + sn(t, 2.6) * 1.1 + (t > bl && t < they ? Math.sin(t * 34) * 0.7 : 0)}) scale(${popIn(t, L(1) - 0.35, 0.4)})`} strokeLinejoin="round">
          <rect x={-206} y={-196} width={420} height={400} fill="#000" opacity=".35" />
          <rect x={-212} y={-206} width={420} height={400} fill="#fff7e6" stroke={INKY} strokeWidth={6} />
          <rect x={-190} y={-184} width={376} height={300} fill="#8fb6bd" stroke={INKY} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M-190 ${-150 + i * 56}H186`} stroke="#5f8b94" strokeWidth={4} />
          ))}
          <Earth t={t} x={-2} y={-36} r={108} mood={fears} lx={t > bl ? sn(t, 0.9) : 0} ly={0.1} night={0.3} />
          {t > bl && t < up && [0, 1, 2].map((i) => sweat(t, -96 + i * 96, -120 + (i % 2) * 20, 12, i))}
          <rect x={-150} y={62} width={300} height={62} rx={6} fill="#22314a" stroke={INKY} strokeWidth={5} />
          <Txt x={0} y={106} s={40}>
            SUSPECT 1
          </Txt>
          <Txt x={0} y={176} s={42} c="#24344f">
            The Earth
          </Txt>
          <circle cy={-204} r={13} fill="#e0452f" stroke={INKY} strokeWidth={4} />
        </g>
        {t < they + 0.4 &&
          prints.map(([x, y, a, d], i) => {
            const q = pr(t, bl + d, bl + d + 0.24, back) * (1 - pr(t, they, they + 0.25)),
              far = (1 - q) * 900,
              jab = Math.abs(sn(t, 0.5, i * 0.17)) * 15;
            return <Finger key={i} x={x + Math.cos(deg(a)) * (far + jab)} y={y + Math.sin(deg(a)) * (far + jab)} a={a} s={0.95} c={['#2f7f86', '#c8502c', '#e0a030', '#35528f', '#8c4a68', '#4f8a4a'][i]} skin={['#c98757', '#8f5a36', '#e2ad80', '#a86b42', '#d69c6e', '#7b4a2c'][i]} />;
          })}
        {/* a school wall chart comes down over it */}
        {roll > 0.01 && (
          <g strokeLinejoin="round">
            <defs>
              <clipPath id={clip}>
                <rect x={CX - CW / 2} y={TOP} width={CW} height={CH} />
              </clipPath>
              <linearGradient id={grad} x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#05060f" stopOpacity=".92" />
                <stop offset="1" stopColor="#05060f" stopOpacity=".7" />
              </linearGradient>
            </defs>
            <rect x={CX - CW / 2 + 12} y={TOP + 14} width={CW} height={CH} fill="#000" opacity=".4" />
            <g clipPath={`url(#${clip})`}>
              <g transform={`translate(${CX - 1920 * 0.29} ${TOP - 8}) scale(.58)`}>
                <Stage id="space" v={{cx: 960, cy: 540, z: 1}} />
              </g>
              <Rays x={CX - 410} y={EY} c="#ffd76a" o={0.12} r={900} a={t * 4} />
              <path d={`M${EX} ${EY - 88}L${EX + 480 * cone} ${EY - 88 + 14 * cone}V${EY + 88 - 14 * cone}L${EX} ${EY + 88}Z`} fill={`url(#${grad})`} />
              <Sun t={t} x={CX - 400} y={EY} r={78} mood={t > cle ? 'laugh' : 'happy2'} lx={0.8} />
              <Moon t={t} x={EX + 330} y={EY} r={50} p={0.25} rot={180} mood={t > hit ? 'worry' : 'calm'} lx={-0.8} glow={1 - cone}>
                <rect x={-110} y={-110} width={220} height={220} fill="#0a0f22" opacity={0.86 * pr(t, hit - 0.2, hit + 0.12)} />
              </Moon>
              <Earth t={t} x={EX} y={EY} r={88} mood={t > wrong ? 'shock' : t > cle - 0.2 ? 'sly' : 'worry'} lx={t > hit ? 0.8 : -0.4} night={0.55} />
              {/* it sounds clever */}
              <g transform={`translate(${EX} ${EY - 84 - 340 * (1 - pr(t, cle - 0.35, cle + 0.1, back))}) rotate(-7)`} stroke="#0a0a18" strokeWidth={5} opacity={t > cle - 0.35 ? 1 : 0}>
                <path d="M-46 -14Q0 8 46 -14V16Q0 36 -46 16Z" fill="#22243f" />
                <path d="M-88 -26L0 -58L88 -26L0 6Z" fill="#33365c" />
                <path d={`M0 -26Q52 -18 66 -10L${68 + sn(t, 0.9) * 6} 34`} stroke={GOLD} strokeWidth={5} fill="none" />
                <circle cx={68 + sn(t, 0.9) * 6} cy={38} r={8} fill={GOLD} strokeWidth={3} />
              </g>
              {t > cle && (
                <g fill="none" stroke="#0a0a18" strokeWidth={5} opacity={cl((t - cle) * 8)}>
                  <circle cx={EX - 33} cy={EY - 1} r={24} />
                  <circle cx={EX + 33} cy={EY - 1} r={24} />
                  <path d={`M${EX - 9} ${EY - 4}q9 -7 18 0`} />
                </g>
              )}
              <Txt x={CX + 410} y={TOP + 530} s={30} c="#cfe0ff">
                not to scale
              </Txt>
              <Stamp t={t} a={wrong} x={CX} y={TOP + 290} s={170}>
                WRONG
              </Stamp>
            </g>
            <rect x={CX - CW / 2} y={TOP} width={CW} height={CH} fill="none" stroke={INKY} strokeWidth={6} />
            {[TOP - 10, TOP + CH].map((y, i) => (
              <g key={i}>
                <rect x={CX - CW / 2 - 26} y={y - 13} width={CW + 52} height={30} rx={15} fill="url(#mWood)" stroke={INKY} strokeWidth={5} />
                <circle cx={CX - CW / 2 - 26} cy={y + 2} r={17} fill="#e0a030" stroke={INKY} strokeWidth={5} />
                <circle cx={CX + CW / 2 + 26} cy={y + 2} r={17} fill="#e0a030" stroke={INKY} strokeWidth={5} />
              </g>
            ))}
            <path d={`M${CX + 380} ${TOP + CH + 14}v44`} stroke="#fff1cf" strokeWidth={5} />
            <circle cx={CX + 380} cy={TOP + CH + 64} r={11} fill="none" stroke="#fff1cf" strokeWidth={6} />
          </g>
        )}
        <ellipse cx={350} cy={1014} rx={120} ry={13} fill="#050818" opacity={0.5} />
        <Kid t={t} id={t < they ? 'accuse' : t < wrong ? 'magnify' : 'shrug'} x={350 + (t < bl ? (1 - pr(t, L(1) - 0.3, bl, eo)) * -240 : 0)} y={1018 - hop(t, wrong, 0.4, 44)} gh={680} mood={t < they ? 'sly' : t < cle ? 'calm' : t < wrong ? 'happy2' : 'sly'} lx={0.9} ly={-0.4} />
        {[-1, 1].map((d) => (
          <Crumbs key={d} t={t} a={wrong + 0.12} x={CX + d * 470} y={TOP + 330 - d * 90} n={12} seed={d * 7 + 9} v={620} c="#fff1cf" />
        ))}
      </Stage>
      <Motes t={t} n={34} c="#ffe2a6" o={0.55} r={3.4} />
      <Pop t={t} a={hit + 0.05} b={wrong - 0.05} x={960} y={984} s={72} c="#ffe9b8">
        the shadow idea
      </Pop>
    </g>
  );
};

/* 2  Here is the proof. A half Moon and the Sun in the sky together. You are standing on it. */
const LEDGE = 984;
const S2: React.FC<T> = ({t}) => {
  const half = wd(2, 'half') - 0.1,
    sun = wd(2, 'Sun') - 0.1,
    tog = wd(2, 'together'),
    out = wd(2, 'Earth') - 0.5,
    no = wd(2, 'not'),
    you = wd(2, 'You', 2) - 0.2,
    stand = wd(2, 'standing');
  const [mx, my, sx, sy] = [440, 250, 1500, 520 + (t - L(2)) * 3],
    rot = aim(mx, my, sx, sy);
  const v = fly(t, [[L(2) - 0.4, 700, 640, 1.5], [wd(2, 'evenings'), 960, 540, 1.05], [half, 800, 480, 1.16], [sun, 1010, 520, 1.1], [tog, 960, 540, 1.04], [out + 0.5, 960, 640, 1.5]]);
  const p = pr(t, out, out + 0.6, ei),
    X = kf(t, [[L(2) - 0.4, 420], [wd(2, 'proof') + 0.35, 930], [half, 960]], eo),
    walk = 1 - pr(t, wd(2, 'proof') + 0.1, wd(2, 'proof') + 0.4);
  // the second shot: a small Earth with her on top. The Sun is level with her feet (sunset), the Moon is over her head
  const E = [900, 800, 230],
    M = [900, 158, 78],
    S = [1650, 570, 104],
    wv = fly(t, [[out, 900, 560, 2.6], [out + 0.9, 960, 540, 1.0], [you, 960, 540, 1.03], [stand, 900, 628, 1.66], [LE(2) + 0.6, 900, 632, 1.74]]),
    sq = bump(t, stand + 0.1, 0.16) + bump(t, wd(2, 'it') + 0.05, 0.16),
    k = knock(knock(wv, t, stand + 0.1, 12), t, wd(2, 'it') + 0.05, 10),
    er = aim(E[0], E[1], S[0], S[1]),
    away = deg(er + 180),
    g = useKey();
  const path = pr(t, no - 0.35, no + 0.35);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Stage id="evening" v={v} flip>
            <Glow x={sx} y={sy} r={700} c="#ffd98a" o={0.75} />
            <Clouds t={t} y={330} n={4} c="#ffd2b0" o={0.2} v={18} />
            <Sun t={t} x={sx} y={sy} r={62} mood={t > sun ? 'laugh' : 'happy2'} lx={-0.8} ly={-0.3} glow={0.8} />
            <Moon t={t} x={mx} y={my} r={116} p={0.25} rot={rot} mood={t > half ? 'happy2' : 'calm'} lx={0.8} ly={0.4} nightC="#7d6690" ringC="#a58bb0" night={0.9} glow={0.8} />
            {[0, 1, 2, 3, 4].map((i) => {
              const q = ((t * 0.045 + i * 0.07) % 1) * 2300 - 180,
                f = Math.sin(t * 9 + i) * 11;
              return <path key={i} d={`M${2000 - q} ${360 + (i % 3) * 34 + sn(t, 3, i * 0.2) * 12}q-15 ${-14 - f} -28 0q-13 ${-14 - f} -28 0`} stroke="#4a2a44" strokeWidth={5} fill="none" strokeLinecap="round" />;
            })}
            {/* a kite, because it is that sort of evening */}
            {(() => {
              const kx = 1030 + (t - L(2)) * 9 + sn(t, 3.4) * 46,
                ky = 226 - (t - L(2)) * 5 + sn(t, 2.3) * 30;
              return (
                <g strokeLinejoin="round" strokeLinecap="round">
                  <path d={`M${kx} ${ky + 20}Q${kx + 60} ${ky + 380} 1290 880`} stroke="#5a3048" strokeWidth={2.5} fill="none" opacity=".7" />
                  <g transform={`translate(${kx} ${ky}) rotate(${sn(t, 3.4, 0.25) * 20 + 8})`} stroke={INKY} strokeWidth={4}>
                    <path d={`M0 46q${18 + sn(t, 0.7) * 10} 26 0 48t${sn(t, 0.7, 0.3) * 14} 44`} fill="none" stroke="#e0a030" strokeWidth={6} />
                    <path d="M0 -50L42 0L0 50L-42 0Z" fill="#c8325a" />
                    <path d="M0 -50L42 0H-42Z" fill="#ffd23a" />
                    <path d="M0 -50V50M-42 0Q0 -24 42 0" fill="none" strokeWidth={3} />
                  </g>
                </g>
              );
            })()}
            {/* sunlight goes straight to the Moon */}
            {t > tog - 0.15 &&
              [...Array(15)].map((_, i) => {
                const q = (i / 15 + t * 0.22) % 1,
                  a = cl((t - tog + 0.15) * 3) * Math.sin(q * Math.PI);
                return <circle key={i} cx={mix(sx - 100, mx + 140, q)} cy={mix(sy - 28, my + 40, q)} r={8} fill="#fff6c8" stroke="#c8702c" strokeWidth={3} opacity={a} />;
              })}
            {/* the wall of her terrace */}
            <g stroke={INKY} strokeWidth={5}>
              <rect x={-120} y={LEDGE} width={2160} height={34} fill="#d98a62" />
              <rect x={-120} y={LEDGE + 34} width={2160} height={110} fill="#a5583f" />
              {[...Array(22)].map((_, i) => (
                <path key={i} d={`M${-90 + i * 100} ${LEDGE + 38}v28h50v-28M${-40 + i * 100} ${LEDGE + 74}v30h50v-30`} stroke="#7d3d2c" strokeWidth={4} fill="none" />
              ))}
            </g>
            <ellipse cx={X - 30} cy={LEDGE + 14} rx={130} ry={9} fill="#3a1520" opacity={0.45} />
            <Kid
              t={t}
              id={t < half ? 'magnify' : t < tog - 0.1 ? 'accuse' : 'cheer'}
              x={X}
              y={LEDGE + 14 - step(t, walk) - (t > tog - 0.1 ? 34 + Math.abs(sn(t, 0.9)) * 40 : 0)}
              gh={600}
              flip={t >= half && t < sun}
              a={t >= half && t < sun ? 13 : t >= sun && t < tog - 0.1 ? 2 : 0}
              mood={t < half ? 'happy2' : t > tog - 0.1 ? 'laugh' : 'happy2'}
              lx={0.8}
              ly={t > half ? -0.4 : 0}
            />
          </Stage>
          <Motes t={t} n={26} c="#fff0c8" o={0.5} r={3.4} />
          <Point t={t} a={half} b={out + 0.1} x={spot(v, mx + 76, my + 96)[0]} y={spot(v, mx + 76, my + 96)[1]} dx={-90} dy={170} s={54}>
            half Moon
          </Point>
          <Point t={t} a={sun} b={out + 0.1} x={spot(v, sx - 52, sy - 56)[0]} y={spot(v, sx - 52, sy - 56)[1]} dx={-70} dy={-190} s={54} c="#ffe9a0">
            the Sun
          </Point>
        </g>
      )}
      {p > 0 && (
        <g opacity={p}>
          <Stage id="space" v={k} d={0.6} />
          <Motes t={t} n={24} c="#cfe0ff" o={0.4} r={3} vx={-6} vy={4} />
          <Layer v={k}>
            <defs>
              <linearGradient id={g} gradientUnits="userSpaceOnUse" x1={E[0]} y1={E[1]} x2={E[0] + Math.cos(away) * 900} y2={E[1] + Math.sin(away) * 900}>
                <stop offset="0" stopColor="#02030a" stopOpacity=".95" />
                <stop offset="1" stopColor="#02030a" stopOpacity=".35" />
              </linearGradient>
            </defs>
            <g transform={`translate(${E[0]} ${E[1]}) rotate(${er + 180})`}>
              <path d={`M0 ${-E[2]}L1100 ${-E[2] * 0.55}V${E[2] * 0.55}L0 ${E[2]}Z`} fill={`url(#${g})`} />
              <path d={`M0 ${-E[2]}L1100 ${-E[2] * 0.55}M0 ${E[2]}L1100 ${E[2] * 0.55}`} stroke="#8fa4d4" strokeWidth={4} strokeDasharray="4 18" strokeLinecap="round" opacity=".7" />
            </g>
            {/* the way from the Sun to the Moon is clear */}
            <g opacity={path}>
              <path d={`M${S[0]} ${S[1] - 60}L${M[0] + 20} ${M[1] - 74}L${M[0] - 10} ${M[1] + 74}L${S[0] - 40} ${S[1] + 60}Z`} fill="#ffe48a" opacity=".2" />
              {[...Array(16)].map((_, i) => {
                const q = (i / 16 + t * 0.3) % 1,
                  o = (i % 3) - 1;
                return <circle key={i} cx={mix(S[0] - 80, M[0] + 80, q) + o * 12} cy={mix(S[1] - 40, M[1] + 30, q) + o * 34} r={7} fill="#fff6c8" opacity={Math.sin(q * Math.PI)} />;
              })}
            </g>
            <Sun t={t} x={S[0]} y={S[1]} r={S[2]} mood="happy2" lx={-0.8} ly={-0.2} />
            <Moon t={t} x={M[0]} y={M[1]} r={M[2]} p={0.25} rot={aim(M[0], M[1], S[0], S[1])} mood="happy2" lx={0.2} ly={0.8} />
            <g transform={`translate(${E[0]} ${E[1] + E[2]}) scale(${1 + sq * 0.05} ${1 - sq * 0.07}) translate(${-E[0]} ${-E[1] - E[2]})`}>
              {/* a few houses and trees, so that it is plainly a place */}
              {[-64, -46, -27, 24, 43, 62].map((a, i) => (
                <g key={i} transform={`translate(${E[0]} ${E[1]}) rotate(${a}) translate(0 ${-E[2] + 4})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
                  {i % 2 ? (
                    <g>
                      <rect x={-5} y={-24} width={10} height={26} fill="#7a4526" />
                      <circle cy={-40} r={23} fill="#4f9a3a" />
                    </g>
                  ) : (
                    <g>
                      <rect x={-22} y={-40} width={44} height={42} fill={['#e8a070', '#f0d9ae', '#e8a070'][i / 2]} />
                      <path d="M-30 -38L0 -66L30 -38Z" fill="#c8502c" />
                      <rect x={-7} y={-22} width={14} height={22} fill="#ffe48a" />
                    </g>
                  )}
                </g>
              ))}
              <Earth t={t} x={E[0]} y={E[1]} r={E[2]} rot={er} mood={t > stand ? 'shock' : t > you ? 'calm' : 'happy2'} lx={t > you ? 0 : 0.7} ly={t > you ? -1 : 0} night={0.6} />
            </g>
            <Kid t={t} id={t < no ? 'accuse' : 'shrug'} x={E[0]} y={E[1] - E[2] + 6 + sq * 22 - hop(t, stand - 0.32, 0.42, 60) - hop(t, wd(2, 'it') - 0.32, 0.38, 46)} gh={236} mood={t > you ? 'laugh' : t > no ? 'sly' : 'happy2'} lx={t > you ? 0 : 0.8} ly={t > you ? 0.9 : -0.2} />
          </Layer>
          <Point t={t} a={no} b={you + 0.1} x={proj(k, 420, 942)[0]} y={proj(k, 420, 942)[1]} dx={-60} dy={-190} s={46} c="#cfd8f0">
            Earth's shadow
          </Point>
          <Point t={t} a={no + 0.3} b={you + 0.1} x={proj(k, 1290, 372)[0]} y={proj(k, 1290, 372)[1]} dx={130} dy={-150} s={46} c="#ffe9a0">
            clear path
          </Point>
          <NotToScale t={t} a={out + 0.5} />
        </g>
      )}
    </g>
  );
};
/* a face in a glass helmet: put it on after the Kid with the same numbers */
const HEAD = {magnify: [545, 235], lookup: [235, 200], accuse: [505, 220], cheer: [360, 270], shrug: [497, 215]} as const;
const Astro: React.FC<{t: number; id: keyof typeof HEAD; x: number; y: number; gh: number; mood: Mood; lx?: number; ly?: number; a?: number; dim?: number}> = ({t, id, x, y, gh, mood, lx = 0.5, ly = 0, a = 0, dim = 0}) => {
  const [hx, hy] = at(id, 0, 0, gh, HEAD[id][0], HEAD[id][1]);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a} 0 ${-gh * 0.5})`} style={dim > 0 ? {filter: `brightness(${1 - dim * 0.52})`} : undefined}>
      <Kid t={t} id={id} x={0} y={0} gh={gh} mood={mood} lx={lx} ly={ly} />
      <Dome x={hx} y={hy} r={gh * 0.175} />
    </g>
  );
};

/* 3  The Moon has no light of its own. The Sun lights up the half that faces it, and leaves the other half dark. */
const S3: React.FC<T> = ({t}) => {
  const again = wd(3, 'start'),
    pulls = [wd(3, 'no') - 0.05, wd(3, 'light') - 0.02, wd(3, 'own') - 0.02],
    pop = pulls[2] + 0.12,
    sun = wd(3, 'Sun') - 0.28,
    hit = wd(3, 'lights') + 0.1,
    face = wd(3, 'faces'),
    dive = wd(3, 'and') - 0.12,
    dark = wd(3, 'dark');
  const MX = 1120,
    MY = 540,
    R = 215;
  const yank = pulls.reduce((q, a) => Math.max(q, bump(t, a + 0.08, 0.17)), 0),
    fl = t > pulls[1] && t < pop ? bump(t, pulls[1] + 0.16, 0.05) + bump(t, pulls[1] + 0.3, 0.04) : 0;
  let v = fly(t, [[L(3) - 0.4, 830, 540, 1.2], [wd(3, 'Moon'), 1040, 500, 1.15], [pulls[2], 1060, 460, 1.35], [sun, 1040, 500, 1.2], [hit + 0.4, 900, 540, 1.0], [dive - 0.1, 960, 540, 1.06], [dive + 0.55, MX, MY, 6]]);
  v = knock(knock(v, t, pop, 10), t, hit, 12);
  const come = pr(t, sun, sun + 0.5, eo),
    lit = pr(t, sun + 0.02, sun + 0.24),
    p = pr(t, dive + 0.1, dive + 0.62, ei);
  // the surface: the camera flies from the bright half into the dark half
  const cam = kf(t, [[dive, 0], [LE(3) + 0.9, 1750]], (x) => 1 - Math.pow(1 - x, 1.6)),
    EDGE = 1500,
    g = useKey(),
    gx = 760,
    dim = cl((gx + cam - EDGE + 220) / 440),
    air = Math.abs(Math.sin((t - dive) * 2.9)) * 95,
    wv: View = {cx: 960, cy: 560, z: 1.06},
    eyes = pr(t, dark - 0.32, dark - 0.05, back);
  const [mx, my] = proj(v, MX, MY);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Stage id="space" v={v} d={0.5} dark={0.25 * (1 - lit)} />
          {come > 0 && (
            <g transform={`translate(${(1 - come) * -1500} 0)`} opacity={cl(come * 1.4)}>
              <defs>
                <linearGradient id={g + 's'} x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#ffd76a" stopOpacity=".9" />
                  <stop offset=".45" stopColor="#ff9f3a" stopOpacity=".3" />
                  <stop offset="1" stopColor="#ff9f3a" stopOpacity="0" />
                </linearGradient>
              </defs>
              <rect width={1500} height={1080} fill={`url(#${g}s)`} />
            </g>
          )}
          <Motes t={t} n={30} c="#cfe0ff" o={0.4} r={3} vx={-8} vy={5} />
          <Layer v={v}>
            {/* sunlight, travelling left to right */}
            {t > sun + 0.2 &&
              [...Array(26)].map((_, i) => {
                const y = 150 + ((i * 61) % 780),
                  off = Math.abs(y - MY),
                  stop = off < R ? MX - Math.sqrt(R * R - off * off) - 10 : 2100,
                  x = 330 + (((t - sun) * 1500 + rnd(i) * 1900) % 1900);
                return x > stop ? null : <rect key={i} x={x} y={y} width={Math.min(120, stop - x)} height={8} rx={4} fill="#fff0a8" opacity={0.75 * come} />;
              })}
            <Sun t={t} x={mix(-700, 130, come)} y={MY} r={235} mood="laugh" lx={0.8} />
            <Moon t={t} x={MX} y={MY + yank * 9} r={R} p={0} mood={t < pulls[0] ? 'calm' : t < pop ? 'happy2' : t < hit ? 'worry' : 'shock'} lx={t < sun ? 0.3 : -0.8} ly={t < sun ? -0.8 : 0} />
            {lit > 0 && (
              <g opacity={lit}>
                <Moon t={t} x={MX} y={MY} r={R} p={0.25} rot={180} mood={t < hit ? 'shock' : 'laugh'} lx={-0.8} />
              </g>
            )}
            <Sparks t={t} n={10} x={MX - R - 60} y={MY - R} w={R} h={R * 2} r={26 * bump(t, hit + 0.3, 0.4)} />
            {/* the lamp it wishes it had */}
            <g transform={`translate(${MX} ${MY - R + 8 + yank * 9}) rotate(${sn(t, 2) * 2}) scale(${popIn(t, wd(3, 'Moon') - 0.2) * (1 - pr(t, sun + 0.1, sun + 0.4, ei))})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
              <path d="M-52 6Q-46 -30 -26 -34H26Q46 -30 52 6Q0 22 -52 6Z" fill="url(#mBrass)" />
              {t < pop ? (
                <g>
                  {fl > 0 && <Glow x={0} y={-84} r={210} c="#ffd76a" o={fl} />}
                  <path d="M-22 -34Q-24 -52 -40 -68A46 46 0 1 1 40 -68Q24 -52 22 -34Z" fill={fl > 0.2 ? '#ffe37a' : '#8fa9b5'} />
                  <path d="M-12 -36L-16 -84l8 -10l8 10l8 -10l8 10L12 -36" stroke="#40545e" strokeWidth={4} fill="none" />
                  <ellipse cx={-20} cy={-104} rx={7} ry={14} fill="#fff" stroke="none" opacity=".7" transform="rotate(26 -20 -104)" />
                </g>
              ) : (
                <path d="M-22 -34L-30 -58L-14 -48L-4 -70L8 -48L24 -62L22 -34Z" fill="#8fa9b5" />
              )}
              <path d={`M44 -10Q150 -30 226 ${70 + yank * 46}`} stroke="#ffe9a0" strokeWidth={6} strokeDasharray="2 12" fill="none" />
              <g transform={`translate(236 ${98 + yank * 50})`}>
                <circle r={27} fill="#fffdf0" />
                <path d="M-16 -9H16M-16 6H14" strokeWidth={4} />
                <path d="M10 26Q6 80 -36 116" stroke="#0f1c3a" strokeWidth={20} />
              </g>
            </g>
            <Poof t={t} a={pop} x={MX} y={MY - R - 70} r={110} n={9} c="#cfd8e4" />
            <Crumbs t={t} a={pop} x={MX} y={MY - R - 80} n={9} v={420} c="#dff0f8" />
            <Astro t={t} id={t < sun ? 'accuse' : 'lookup'} x={mix(300, 640, pr(t, again, wd(3, 'Moon'), eio)) + (t > sun ? 40 * come : 0)} y={(t > sun ? 960 : 840) + sn(t, 3.2) * 16} gh={430} a={(t < again + 1.2 ? pr(t, again - 0.1, again + 1) * -360 : 0) - 6 + sn(t, 4) * 5} mood={t < pop ? 'sly' : t < hit ? 'worry' : 'shock'} lx={0.8} ly={-0.3} />
          </Layer>
          <Pop t={t} a={wd(3, 'light') - 0.1} b={sun + 0.05} x={1130} y={965} s={86}>
            no light of its own
          </Pop>
          <Point t={t} a={face - 0.45} b={dive + 0.15} x={proj(v, MX - 150, MY - 100)[0]} y={proj(v, MX - 150, MY - 100)[1]} dx={-120} dy={-230} s={54} c="#ffe9a0">
            this half is lit
          </Point>
          <NotToScale t={t} a={hit + 0.4} b={dive + 0.2} />
        </g>
      )}
      <Iris x={mx} y={my} p={p} c="#f6e9c0">
        <g>
          <g transform={`translate(${-cam} 0)`}>
            <g transform="translate(960 540) scale(1.06) translate(-960 -560)">
              {[0, 1].map((i) => (
                <g key={i} transform={i ? `translate(${2 * (-96 + 2111) + 2111} 0) scale(-1 1)` : undefined}>
                  <Kidless id="moonland_lit" x={i ? -96 + 2111 : -96} />
                </g>
              ))}
            </g>
          </g>
          <Sun t={t} x={120 - cam * 0.5} y={520} r={92} mood="laugh" lx={0.9} />
          <defs>
            <linearGradient id={g} gradientUnits="userSpaceOnUse" x1={EDGE - cam - 330} x2={EDGE - cam + 330} y1={0} y2={0}>
              <stop offset="0" stopColor="#040816" stopOpacity="0" />
              <stop offset=".5" stopColor="#040816" stopOpacity=".6" />
              <stop offset="1" stopColor="#040816" stopOpacity=".88" />
            </linearGradient>
          </defs>
          <rect width={1920} height={1080} fill={`url(#${g})`} />
          {[...Array(40)].map((_, i) => (
            <circle key={i} cx={(((rnd(i) * 2400 - cam * 0.12) % 2000) + 2000) % 2000} cy={rnd(i * 3) * 600} r={1.5 + 3 * rnd(i * 7)} fill="#dfe9ff" opacity={0.35 + 0.5 * Math.abs(sn(t, 2, rnd(i * 5)))} />
          ))}
          {/* something is hiding in the dark half */}
          {eyes > 0 && (
            <g style={{filter: 'brightness(.72)'}}>
              <Thief t={t} x={1390} y={mix(1150, 700, eyes)} s={1.5} look={-1} mood="shock" hat fork={false} />
            </g>
          )}
          <ellipse cx={gx + 20 + 90 * (1 - dim)} cy={962} rx={130 - air * 0.4} ry={13} fill="#0a0a18" opacity={0.5} />
          <Astro t={t} id="accuse" x={gx} y={964 - air} gh={520} mood={dim > 0.6 ? 'shock' : 'happy2'} lx={0.9} a={sn(t, 2.17) * 5} dim={dim} />
          <Motes t={t} n={24} c="#fff3cf" o={0.4 * (1 - dim)} r={3} vx={-60} vy={-4} />
          <Pop t={t} a={wd(3, 'other') + 0.2} x={1240} y={190} s={86} c="#a9bdf0">
            dark half
          </Pop>
        </g>
      </Iris>
    </g>
  );
};
const Kidless: React.FC<{id: string; x: number}> = ({id, x}) => <Pic id={id} x={x} y={-54} w={2112} />;

/* the Moon out for a run round the Earth */
const Runner: React.FC<{t: number; x: number; y: number; r: number; mood: Mood; lx: number; ly?: number; go?: number}> = ({t, x, y, r, mood, lx, ly = 0, go = 1}) => {
  const ph = t * 13,
    s = r / 100,
    bob = Math.abs(Math.sin(ph)) * 10 * go;
  const f = lx >= 0 ? 1 : -1;
  return (
    <g>
      <g transform={`translate(${x} ${y - bob * s}) scale(${s * f} ${s})`} stroke={INKY} strokeLinecap="round" strokeLinejoin="round">
        {[-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * 22 + Math.sin(q) * 46 * go,
            fy = 172 - Math.max(0, Math.cos(q)) * 34 * go;
          return (
            <g key={d}>
              <path d={`M${d * 28} 90Q${(d * 28 + fx) / 2 + 24} ${(90 + fy) / 2 - 6} ${fx} ${fy}`} stroke={INKY} strokeWidth={20} fill="none" />
              <path d={`M${d * 28} 90Q${(d * 28 + fx) / 2 + 24} ${(90 + fy) / 2 - 6} ${fx} ${fy}`} stroke="#f0dfae" strokeWidth={10} fill="none" />
              <path d={`M${fx - 18} ${fy + 14}V${fy - 14}Q${fx + 10} ${fy - 14} ${fx + 40} ${fy + 14}Z`} fill="#ef6a55" strokeWidth={6} />
            </g>
          );
        })}
      </g>
      <Moon t={t} x={x} y={y - bob * s} r={r} p={0.25} rot={180} mood={mood} lx={lx} ly={ly} />
      <g transform={`translate(${x} ${y - bob * s}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
        <path d="M-90 -44Q0 -84 90 -44L82 -62Q0 -104 -82 -62Z" fill="#ef6a55" />
        <path d="M-86 -52Q0 -92 86 -52" stroke="#fff" strokeWidth={4} fill="none" opacity=".8" />
      </g>
    </g>
  );
};
/* the orbit: seen from above the north side, the Moon goes left (new), bottom, right (full), top */
const OE = [1000, 560],
  ORX = 520,
  ORY = 330;
const orb = (e: number): [number, number] => [OE[0] - Math.cos(deg(e)) * ORX, OE[1] + Math.sin(deg(e)) * ORY];

/* 4  But the Moon travels around the Earth, about once a month. So we keep seeing that bright half from a different side. */
const S4: React.FC<T> = ({t}) => {
  const go = wd(4, 'travels') - 0.35,
    month = wd(4, 'month') + 0.15,
    so = wd(4, 'So'),
    keep = wd(4, 'keep');
  const run = pr(t, go, month, (x) => mix(x, smooth(x), 0.5)),
    e = t < month + 0.05 ? -78 + (t - L(4)) * 6 * (t < go ? 1 : 0) + (t >= go ? (go - L(4)) * 6 * (1 - run) + run * 78 + run * 360 * 0 : 0) + (t >= go ? run * 360 : 0) : 360 + pr(t, keep - 0.1, LE(4) + 0.3, lin) * 180;
  const [x, y] = orb(e),
    size = 62 * (1 + 0.14 * Math.sin(deg(e))),
    [x0, y0] = orb(-78);
  const v = fly(t, [[L(4) - 0.4, x0 + 40, y0 + 90, 2.3], [go + 0.1, x0 + 60, y0 + 100, 2.1], [go + 1.0, 960, 550, 1.0], [month, 960, 540, 1.02], [so + 0.5, 1210, 550, 1.0], [LE(4) + 0.6, 1210, 550, 1.05]]),
    win = popIn(t, so + 0.1, 0.45),
    [ex, ey] = OE,
    a = Math.atan2(y - ey, x - ex),
    clip = useKey(),
    WX = 1615,
    WY = 420,
    WR = 238;
  const day = 1 + cl(e / 360) * 28.4; // day 1 is the new Moon
  return (
    <g>
      <Paint />
      <Stage id="sunny" v={v} d={0.5} />
      <Motes t={t} n={40} c="#ffe48a" o={0.6} r={3.4} vx={90} vy={-3} />
      <Layer v={v}>
        <Glow x={40} y={OE[1]} r={760} c="#ffcf5a" o={0.75} />
        <Sun t={t} x={60} y={OE[1]} r={190} mood="happy2" lx={0.8} />
        {[...Array(20)].map((_, i) => {
          const q = (t * 0.32 + rnd(i * 3)) % 1;
          return <rect key={i} x={300 + q * 1700} y={150 + ((i * 97) % 820)} width={80} height={6} rx={3} fill="#fff0a8" opacity={0.5 * Math.sin(q * Math.PI)} />;
        })}
        <ellipse cx={ex} cy={ey} rx={ORX} ry={ORY} fill="none" stroke="#0b1f33" strokeWidth={15} opacity=".55" />
        <ellipse cx={ex} cy={ey} rx={ORX} ry={ORY} fill="none" stroke="#bfe0ff" strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" strokeDashoffset={t * 26} />
        {/* the way we look at it */}
        {t > so && (
          <g opacity={cl((t - so) * 3)}>
            <path d={`M${ex + Math.cos(a) * 96} ${ey + Math.sin(a) * 96}L${x - Math.sin(a) * size} ${y + Math.cos(a) * size}L${x + Math.sin(a) * size} ${y - Math.cos(a) * size}Z`} fill="#7fe3ff" opacity=".3" />
            <path d={`M${ex + Math.cos(a) * 100} ${ey + Math.sin(a) * 100}L${x - Math.cos(a) * size} ${y - Math.sin(a) * size}`} stroke="#c9f4ff" strokeWidth={6} strokeDasharray="16 14" strokeDashoffset={-t * 70} strokeLinecap="round" />
          </g>
        )}
        <Earth t={t} x={ex} y={ey} r={108} mood={t > so ? 'happy2' : 'calm'} lx={Math.cos(a)} ly={Math.sin(a)} />
        {[1, 2, 3].map((i) => {
          const [px, py] = orb(e - i * 7);
          return t > go && (t < month || t > keep) ? <circle key={i} cx={px} cy={py + 50} r={15 - i * 3} fill="#fff7e2" opacity={0.35 - i * 0.08} /> : null;
        })}
        <Runner t={t} x={x} y={y} r={size} mood={t < month ? (run > 0.55 ? 'worry' : 'happy2') : 'happy2'} lx={Math.sin(deg(e)) > 0 ? 0.9 : -0.9} go={t < go || (t > month && t < keep) ? 0.25 : 1} />
        {run > 0.5 && t < month + 0.3 && [0, 1].map((i) => sweat(t, x - 40 + i * 90, y - size - 14, 9, i))}
      </Layer>
      <Calendar t={t} x={1690} y={230} s={1.25 * popIn(t, go + 0.3) * (1 - pr(t, so - 0.15, so + 0.1))} day={day} />
      {win > 0 && (
        <g transform={`translate(${WX} ${WY}) scale(${win})`}>
          <path d={`M-${WR - 40} 120L${ex - v.cx + 960 - WX + 110} ${ey - v.cy + 540 - WY - 40}L-${WR - 90} 170Z`} fill="#c9f4ff" opacity=".25" />
          <circle r={WR + 17} fill="#0b1f33" />
          <circle r={WR + 10} fill="#fff7e2" />
          <clipPath id={clip}>
            <circle r={WR} />
          </clipPath>
          <g clipPath={`url(#${clip})`}>
            <g transform="translate(-960 -480)">
              <Stage id="rooftop" v={{cx: 960, cy: 470, z: 1}} />
            </g>
            <Moon t={t} x={0} y={-34} r={142} p={e / 360} />
          </g>
        </g>
      )}
      <Pop t={t} a={month - 0.1} b={so + 0.15} x={960} y={110} s={92} c={GOLD}>
        about a month
      </Pop>
      <Pop t={t} a={so + 0.3} x={WX} y={WY + WR + 74} s={58} c="#c9f4ff">
        what we see
      </Pop>
      <NotToScale t={t} a={go + 0.9} x={1690} />
    </g>
  );
};
/* the room in the evening; the lamp on its books is the Sun of this experiment, on the left as in space */
const TABLE = [520, 745],
  LAMPY = 745 - 418,
  HX = 1010,
  HY = 1004,
  HGH = 600;
const Room: React.FC<{t: number; v: View; on: number; children?: any; crown?: number; mood?: Mood; lx?: number; ly?: number; dim?: number}> = ({t, v, on, children, crown = 1, mood = 'happy2', lx = 0.8, ly = 0.2, dim = 0.5}) => (
  <g>
    <Stage id="room" v={v} flip lit={0.75 * on} dark={dim * (1 - on)}>
      {on > 0 && <Glow x={TABLE[0]} y={LAMPY} r={900} c="#ffc860" o={0.42 * on} />}
      <SunLamp t={t} x={TABLE[0]} y={TABLE[1]} on={on} crown={crown} mood={mood} lx={lx} ly={ly} />
      {children}
    </Stage>
    <Motes t={t} n={34} c="#ffe2a6" o={0.25 + 0.4 * on} r={3.4} />
  </g>
);
/* dashes of light from the lamp to a ball at x, y */
const Beam: React.FC<{t: number; x: number; y: number; r: number; o?: number; n?: number}> = ({t, x, y, r, o = 1, n = 12}) => (
  <g opacity={o}>
    <path d={`M${TABLE[0] + 20} ${LAMPY - 70}L${x} ${y - r}V${y + r}L${TABLE[0] + 20} ${LAMPY + 70}Z`} fill="#fff0a8" opacity=".26" />
    {[...Array(n)].map((_, i) => {
      const q = (i / n + t * 0.55) % 1,
        k = ((i % 3) - 1) * mix(46, r * 0.7, q);
      return <circle key={i} cx={mix(TABLE[0] + 84, x - r, q)} cy={mix(LAMPY, y, q) + k} r={5} fill="#fffbe0" stroke="#e08a1a" strokeWidth={1.5} opacity={Math.sin(q * Math.PI)} />;
    })}
  </g>
);
/* the room from above */
const Above: React.FC<{t: number; e: number; earth?: number; look?: number; oface?: Mood; track?: number}> = ({t, e, earth = 0, look = 0, oface, track = 0}) => {
  const [ox, oy] = topOrange(e),
    a = Math.atan2(oy, ox);
  return (
    <g>
      <TopFloor t={t} />
      <TopLamp t={t} />
      {track > 0 && (
        <g>
          <circle r={REACH} fill="none" stroke="#1a1330" strokeWidth={13} opacity={0.4 * track} />
          <circle r={REACH} fill="none" stroke="#fff1cf" strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" opacity={track} />
        </g>
      )}
      {look > 0 && <path d={`M${Math.cos(a) * 70} ${Math.sin(a) * 70}L${ox - Math.sin(a) * 52} ${oy + Math.cos(a) * 52}L${ox + Math.sin(a) * 52} ${oy - Math.cos(a) * 52}Z`} fill="#7fe3ff" opacity={0.45 * look} />}
      <TopGirl t={t} e={e} earth={earth} oface={oface} />
    </g>
  );
};

/* 5  Try it tonight. A lamp is the Sun. An orange is the Moon. Your head is the Earth. Hold it up high, and turn slowly on the spot. */
const S5: React.FC<T> = ({t}) => {
  const click = wd(5, 'lamp') - 0.05,
    sun = wd(5, 'Sun') - 0.12,
    or = wd(5, 'orange') - 0.05,
    moon = wd(5, 'Moon') - 0.12,
    head = wd(5, 'head') - 0.1,
    earth = wd(5, 'Earth') - 0.15,
    hold = wd(5, 'Hold'),
    high = wd(5, 'high'),
    turn = wd(5, 'turn') - 0.3,
    slow = wd(5, 'slowly') - 0.15;
  const on = t > click ? 1 : 0,
    fetch = pr(t, L(5) - 0.2, click - 0.25, eio),
    gx = mix(1560, HX, fetch),
    arm = 14 + 46 * pr(t, hold + 0.1, high + 0.15, back) + (t > or && t < or + 0.3 ? -bump(t, or + 0.1, 0.2) * 16 : 0),
    [ox, oy] = holderOrange(HX, HY, HGH, arm, true),
    toss = pr(t, or - 0.62, or + 0.02, lin),
    gl = pr(t, earth - 0.35, earth, back) * (1 - pr(t, hold - 0.1, hold + 0.2, ei));
  const v = knock(
      fly(t, [[L(5) - 0.4, 1180, 560, 1.32], [click, 760, 520, 1.36], [sun + 0.2, 700, 460, 1.6], [or - 0.45, 760, 480, 1.4], [or + 0.2, 880, 500, 1.68], [moon + 0.3, 860, 490, 1.74], [head, 900, 490, 1.62], [earth + 0.2, 930, 486, 1.72], [hold, 940, 500, 1.6], [high + 0.2, 830, 480, 1.36], [turn + 0.4, 900, 420, 2.6]]),
      t, click, 9),
    p = pr(t, turn, turn + 0.6, ei),
    e = 360 * pr(t, slow, LE(5) + 0.35, (x) => mix(x, smooth(x), 0.6)),
    tv = fly(t, [[turn, 960, 540, 1.7], [turn + 0.8, 960, 540, 1.16], [LE(5) + 0.4, 960, 540, 1.05]]),
    P = (x: number, y: number) => spot(v, x, y),
    hx = HX + 0.06 * HGH,
    hy = HY - 0.86 * HGH;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Room t={t} v={v} on={on} crown={popIn(t, sun)} mood={t > sun ? 'laugh' : 'happy2'} dim={0.55}>
            {t > high - 0.2 && <Beam t={t} x={ox} y={oy} r={26} o={pr(t, high - 0.2, high + 0.2)} />}
            {t < or - 0.2 ? (
              <g>
                <ellipse cx={gx} cy={HY - 4} rx={115} ry={12} fill="#0a0512" opacity={0.45} />
                <Kid t={t} id={t < click - 0.2 ? 'magnify' : t < sun ? 'accuse' : 'accuse'} x={gx} y={HY - step(t, fetch > 0 && fetch < 1 ? 1 : 0, 14)} gh={HGH} flip mood={t > click ? 'happy2' : 'calm'} lx={0.8} ly={-0.2} a={t < click + 0.15 && t > click - 0.2 ? -4 : 0} />
              </g>
            ) : (
              <Holder t={t} x={HX} y={HY} gh={HGH} arm={arm} flip p={0.25} rot={180} orange={t > or ? 1 : 0} mood={t > high ? 'happy2' : t < or + 0.4 ? 'shock' : 'laugh'} ly={-0.5} face={t > moon ? 'happy2' : undefined} glow={t > moon && t < head ? 0.6 : 0} />
            )}
            {/* the orange is thrown to her */}
            {t > or - 0.62 && t <= or && <Orange t={t} x={mix(1500, ox, toss)} y={mix(620, oy, toss) - Math.sin(toss * Math.PI) * 260} r={25} p={0.25} rot={180} />}
            {gl > 0 && (
              <g transform={`translate(${hx} ${hy}) scale(${gl}) rotate(${sn(t, 1.4) * 5})`}>
                <Earth t={t} x={0} y={0} r={92} rot={180} mood="laugh" night={0.6} />
              </g>
            )}
            <Poof t={t} a={earth - 0.3} x={hx} y={hy} r={150} n={11} c="#dff3ff" />
          </Room>
          <Pop t={t} a={sun} b={or - 0.4} x={P(TABLE[0], 0)[0] + 430} y={P(0, LAMPY)[1] - 40} s={110} c={GOLD}>
            the Sun
          </Pop>
          <Point t={t} a={moon} b={head - 0.05} x={P(ox - 14, oy - 20)[0]} y={P(0, oy - 20)[1]} dx={-60} dy={-230} s={64} c="#fff7e2">
            the Moon
          </Point>
          <Point t={t} a={earth} b={hold - 0.1} x={P(hx + 70, 0)[0]} y={P(0, hy)[1]} dx={330} dy={-60} s={64} c="#cfeeff">
            the Earth
          </Point>
        </g>
      )}
      <Iris x={P(hx, hy)[0]} y={P(hx, hy)[1]} p={p} c="#e3aa3c">
        <Layer v={tv}>
          <g transform="translate(960 540) scale(1.12)">
            <Above t={t} e={e} track={pr(t, slow, slow + 0.4)} oface="happy2" />
            {/* which way she turns */}
            {t > slow &&
              [0, 1, 2].map((i) => {
                const q = e + 26 + i * 15,
                  [ax, ay] = topOrange(q, REACH);
                return <path key={i} d="M-14 -20L12 0L-14 20" transform={`translate(${ax} ${ay}) rotate(${90 - q + 0})`} stroke="#fff6d0" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={(0.9 - i * 0.24) * cl((360 - e) / 40)} />;
              })}
          </g>
        </Layer>
        <Motes t={t} n={24} c="#ffe2a6" o={0.4} r={4} />
      </Iris>
    </g>
  );
};

/* 6  Face the lamp ... a new Moon. Turn a quarter ... half. Turn again, with the lamp behind you ... A full Moon. */
const S6: React.FC<T> = ({t}) => {
  const bright = wd(6, 'bright') - 0.15,
    away = wd(6, 'away'),
    split = wd(6, 'That') - 0.3,
    nm = wd(6, 'new'),
    q1 = wd(6, 'Turn'),
    hf = wd(6, 'half') - 0.1,
    q2 = wd(6, 'Turn', 2),
    behind = wd(6, 'with') - 0.15,
    whole = wd(6, 'and') - 0.1,
    full = wd(6, 'full') - 0.25;
  const e = 90 * pr(t, q1, q1 + 0.95, eio) + 90 * pr(t, q2, q2 + 0.95, eio);
  const ARMUP = 60,
    [ox, oy] = holderOrange(HX, HY, HGH, ARMUP, true),
    [ex, ey] = holderEye(HX, HY, HGH, true),
    v = fly(t, [[L(6) - 0.4, 780, 520, 1.35], [L(6) + 0.6, 760, 470, 1.6], [bright + 0.4, 880, 430, 3.0], [split + 0.2, 885, 430, 3.2]]),
    P = (x: number, y: number) => spot(v, x, y);
  const sp = pr(t, split, split + 0.45, eo),
    // facing away from the lamp
    BX = 930,
    [bx, by] = holderOrange(BX, HY, HGH, 63),
    bv = fly(t, [[behind, 700, 480, 1.7], [whole, 860, 440, 1.95], [whole + 0.4, 960, 430, 2.3]]),
    B = (x: number, y: number) => spot(bv, x, y),
    back2 = pr(t, behind, behind + 0.45, ei),
    big = pr(t, whole, whole + 0.5, ei),
    morph = pr(t, full, full + 0.5, eio),
    fv = fly(t, [[whole, 960, 400, 1.35], [full, 960, 390, 1.6], [LE(6) + 0.6, 960, 390, 1.72]]);
  const [bix, biy] = B(bx, by);
  const lab = (a: number, b: number, s: string, c = '#ffffff') => (
    <Pop t={t} a={a} b={b} x={1440} y={960} s={104} c={c}>
      {s}
    </Pop>
  );
  return (
    <g>
      <Paint />
      {sp < 1 && (
        <g>
          <Room t={t} v={v} on={1} mood="happy2">
            <Beam t={t} x={ox} y={oy} r={26} n={16} />
            {/* what her eye can see: only the dark side */}
            <g opacity={pr(t, bright + 0.2, bright + 0.6)}>
              <path d={`M${ex} ${ey}L${ox + 6} ${oy + 28}L${ox + 26} ${oy - 10}Z`} fill="#7fe3ff" opacity=".5" />
            </g>
            <Holder t={t} x={HX} y={HY} gh={HGH} arm={ARMUP} flip p={0.25} rot={180} mood={t > away ? 'shock' : 'happy2'} ly={-0.8} />
          </Room>
          <Point t={t} a={bright} b={split + 0.1} x={P(ox - 18, 0)[0]} y={P(0, oy - 6)[1]} dx={-250} dy={-150} s={52} c="#ffe9a0">
            bright side
          </Point>
          <Point t={t} a={away + 0.05} b={split + 0.1} x={P(ox + 13, 0)[0]} y={P(0, oy - 4)[1]} dx={330} dy={-170} s={52} c="#d8cfe8">
            she sees dark
          </Point>
        </g>
      )}
      {sp > 0 && back2 < 1 && (
        <g>
          <clipPath id="s6l">
            <path d="M0 0H985L935 1080H0Z" />
          </clipPath>
          <clipPath id="s6r">
            <path d="M985 0H1920V1080H935Z" />
          </clipPath>
          <g transform={`translate(${(1 - sp) * -1000} 0)`}>
            <g clipPath="url(#s6l)">
              <g transform={`translate(530 540) scale(${0.94 + 0.02 * sn(t, 6)})`}>
                <Above t={t} e={e} look={1} track={1} />
              </g>
            </g>
          </g>
          <g transform={`translate(${(1 - sp) * 1000} 0)`}>
            <g clipPath="url(#s6r)">
              <g transform={`translate(484 0)`}>
                <Pov t={t} e={e} r={178} oy={330 + sn(t, 3) * 5} />
              </g>
            </g>
          </g>
          <path d="M985 -10L935 1090" stroke={INKY} strokeWidth={30} opacity={sp} />
          <path d="M985 -10L935 1090" stroke="#fff1cf" strokeWidth={16} opacity={sp} />
          <Tag t={t} a={split + 0.35} b={behind + 0.3} x={250} y={96} s={36} c="#0b1f33">
            from above
          </Tag>
          <Tag t={t} a={split + 0.35} b={behind + 0.3} x={1195} y={96} s={36} c="#0b1f33">
            what she sees
          </Tag>
          {lab(nm - 0.1, q1 + 0.1, 'new Moon', '#a9bdf0')}
          {lab(hf + 0.4, q2 + 0.1, 'half Moon', GOLD)}
        </g>
      )}
      {back2 > 0 && big < 1 && (
        <Iris x={1010} y={520} p={back2} c="#e3aa3c">
          <Room t={t} v={bv} on={1} mood="laugh" lx={0.9}>
            {/* her head throws a shadow; the orange is held above it */}
            <path d={`M${BX - 40} ${HY - 575}L1500 ${HY - 575 + 0.27 * 610}V${HY - 60}L${BX - 20} ${HY - 300}Z`} fill="#0a0618" opacity=".36" />
            <Beam t={t} x={bx} y={by} r={26} n={20} />
            <Holder t={t} x={BX} y={HY} gh={HGH} arm={63} p={0.25} rot={180} mood="happy2" ly={-0.8} glow={0.5} />
          </Room>
          <Point t={t} a={wd(6, 'lamp', 2)} b={whole + 0.3} x={B(TABLE[0] + 60, 0)[0]} y={B(0, LAMPY + 70)[1]} dx={-40} dy={260} s={54} c="#ffe9a0">
            lamp behind her
          </Point>
          <Point t={t} a={behind + 0.5} b={whole + 0.2} x={B(1090, 0)[0]} y={B(0, 600)[1]} dx={190} dy={70} s={46} c="#d8cfe8">
            her shadow
          </Point>
        </Iris>
      )}
      {big > 0 && (
        <Iris x={bix} y={biy} p={big} c="#ffb648">
          <Layer v={fv}>
            <Pov t={t} e={180} r={186} oy={400} face={t > whole + 0.6 ? 'laugh' : 'happy2'} />
          </Layer>
          {morph > 0 && (
            <g opacity={morph}>
              <Stage id="rooftop" v={{...fv, cy: 470, z: fv.z * 0.8}} />
              <Rays x={960} y={556} c="#fff0b8" o={0.12} a={t * 5} />
              <Moon t={t} x={960} y={556 - 0} r={186 * fv.z * 1.02} p={0.5} mood="laugh" />
              <Sparks t={t} n={14} x={480} y={160} w={960} h={760} r={24} />
            </g>
          )}
          <Pop t={t} a={full + 0.15} x={960} y={960} s={140} c={GOLD}>
            full Moon!
          </Pop>
        </Iris>
      )}
    </g>
  );
};
/* a fish that jumps to have a look */
const Fish: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => {
  const q = (t - a) / 1.1;
  if (q < 0 || q > 1) return null;
  return (
    <g>
      <g transform={`translate(${x + q * 240} ${y - Math.sin(q * Math.PI) * 190}) rotate(${-58 + q * 116})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
        <path d="M-34 0L-66 -22Q-58 0 -66 22Z" fill="#ef8a4a" />
        <path d="M-42 0Q0 -40 46 0Q0 36 -42 0Z" fill="#ffb04a" />
        <circle cx={24} cy={-5} r={7} fill="#fff" />
        <circle cx={26} cy={-6} r={3} fill={INKY} />
        <path d="M-10 -15Q0 -34 14 -16Z" fill="#ef8a4a" />
      </g>
      {[a, a + 1.0].map((b, i) => (
        <Crumbs key={i} t={t} a={b} x={x + i * 240} y={y} n={9} v={260} seed={i * 5} c="#ffe3a8" />
      ))}
    </g>
  );
};
/* the river of lamps, rolling past */
const River: React.FC<{t: number; v: View; x: number; dark?: number; children?: any}> = ({t, v, x, dark = 0, children}) => (
  <g>
    <Roll id="festival" x={x} v={v} d={1} />
    {dark > 0 && <rect width={1920} height={1080} fill="#050a1e" opacity={dark} />}
    <Shimmer t={t} y0={880} y1={1070} n={70} c="#ffd38a" o={0.5} />
    {[...Array(9)].map((_, i) => {
      const k = 0.9 + (i % 3) * 0.18,
        X = ((((i * 263 - x * k) % 2200) + 2200) % 2200) - 120,
        Y = 890 + (i % 3) * 62 + sn(t, 2.6, i * 0.2) * 4,
        s = 0.6 + (i % 3) * 0.28;
      return (
        <g key={i} transform={`translate(${X} ${Y}) scale(${s})`}>
          <Glow x={0} y={-24} r={100} c="#ffc860" o={0.75 + dark * 0.6 + 0.1 * sn(t, 0.8, i * 0.3)} />
          <path d="M-32 -4Q0 30 32 -4Q0 -16 -32 -4Z" fill="#c8693a" stroke={INKY} strokeWidth={5} />
          <path d={`M0 -52Q${14 + sn(t, 0.6, i * 0.2) * 3} -24 0 -8Q-13 -24 0 -52Z`} fill="#fff3b8" stroke="#ff9a2a" strokeWidth={5} />
        </g>
      );
    })}
    {children}
  </g>
);

/* 7  From new to full, the bright part grows. It is waxing: Shukla Paksha. From full to new, it shrinks. It is waning: Krishna Paksha. */
const S7: React.FC<T> = ({t}) => {
  const grow = wd(7, 'new') - 0.1,
    grows = wd(7, 'grows') + 0.35,
    wax = wd(7, 'waxing') - 0.05,
    shu = wd(7, 'Shukla') - 0.05,
    cut = wd(7, 'From', 2) - 0.15,
    shrink = wd(7, 'full', 2) + 0.25,
    done = wd(7, 'shrinks') + 0.75,
    wan = wd(7, 'waning') - 0.05,
    kri = wd(7, 'Krishna') - 0.05;
  const p1 = 0.5 * pr(t, grow, grows, (x) => mix(x, smooth(x), 0.4)),
    p2 = 0.5 + 0.5 * pr(t, shrink, done, (x) => mix(x, smooth(x), 0.4)),
    H = 252,
    W = H * 1.08,
    x = 200 + (t - L(7)) * 74,
    v = fly(t, [[L(7) - 0.4, 960, 540, 1.16], [grow + 0.6, 960, 540, 1.04], [cut, 960, 500, 1.09]], 0.7),
    v2 = fly(t, [[cut, 960, 560, 1.18], [LE(7) + 0.6, 960, 560, 1.1]], 0.7),
    iris = pr(t, cut, cut + 0.6, ei);
  const roll = (q: number, w: number) => q * 8 * w + w / 2 - 960;
  const bx = mix(760, 1440, cl((t - L(7) + 0.3) / 6)),
    dk = 0.42 * cl((p2 - 0.5) * 2);
  return (
    <g>
      <Paint />
      {iris < 1 && (
        <River t={t} v={v} x={x}>
          <Reel t={t} x={roll(p1, W)} y={212} h={H} now={p1} />
          <Fish t={t} a={wd(7, 'part')} x={bx - 640} y={970} />
          <Boat t={t} x={bx} y={968} s={0.86}>
            <Kid t={t} id={t > wax && t < cut ? 'cheer' : 'lookup'} x={-30} y={-14 - (t > wax ? 30 + Math.abs(sn(t, 1)) * 34 : 0)} gh={400} mood={t > wax ? 'laugh' : 'happy2'} lx={0.6} ly={-0.8} />
          </Boat>
          <Pop t={t} a={wax} b={cut + 0.2} x={600} y={490} s={150} c={GOLD}>
            waxing
          </Pop>
          <Pop t={t} a={shu} b={cut + 0.2} x={600} y={634} s={96} c="#fff7e2">
            Shukla Paksha
          </Pop>
          <Point t={t} a={wd(7, 'grows') - 0.1} b={wax + 0.05} x={960} y={330} dx={0} dy={150} s={58} c="#ffe9a0">
            the bright part grows
          </Point>
        </River>
      )}
      <Iris x={960} y={212} p={iris} c="#fff0b8">
        <River t={t} v={v2} x={x + 900} dark={dk}>
          <Moon t={t} x={1330} y={440} r={205} p={p2} mood={t < done ? 'happy2' : 'calm'} lx={-0.6} ly={0.4} shut={pr(t, done, done + 0.3)} glow={1.1} />
          <Reel t={t} x={roll(p2, 122)} y={92} h={113} now={p2} />
          <Boat t={t} x={600} y={1000} s={1.02}>
            <Thief t={t} x={190} y={-120} s={0.82} fork={false} look={0.7} ly={-0.8} mood={t > shrink ? 'shock' : 'sly'} fat={0} />
            <Kid t={t} id={t > wan ? 'accuse' : 'lookup'} x={-90} y={-14} gh={420} mood={t > wan ? 'laugh' : 'happy2'} lx={0.8} ly={-0.6} />
          </Boat>
          <Pop t={t} a={wan} x={560} y={290} s={150} c="#a9bdf0">
            waning
          </Pop>
          <Pop t={t} a={kri} x={560} y={430} s={92} c="#fff7e2">
            Krishna Paksha
          </Pop>
        </River>
      </Iris>
    </g>
  );
};

/* 8  And the shadow of the Earth? It does touch the Moon, once in a while ... a lunar eclipse. A rare visitor. Not the monthly thief. */
const Clock: React.FC<{t: number; x: number; y: number; s: number; h: number}> = ({x, y, s, h}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={7}>
      <circle r={100} fill="#fff7e2" />
      <path d={`M0 0L0 -78A78 78 0 0 1 ${Math.sin(deg(h * 30)) * 78} ${-Math.cos(deg(h * 30)) * 78}Z`} fill="#ef8a5a" stroke="none" />
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-4} y={-88} width={8} height={i % 3 ? 11 : 20} rx={3} fill="#24344f" stroke="none" transform={`rotate(${i * 30})`} />
      ))}
      <path d={`M0 0L${Math.sin(deg(h * 360)) * 70} ${-Math.cos(deg(h * 360)) * 70}`} stroke="#24344f" strokeWidth={8} strokeLinecap="round" />
      <path d={`M0 0L${Math.sin(deg(h * 30)) * 48} ${-Math.cos(deg(h * 30)) * 48}`} stroke="#c8502c" strokeWidth={12} strokeLinecap="round" />
      <circle r={9} fill="#24344f" stroke="none" />
    </g>
  );
const S8: React.FC<T> = ({t}) => {
  const sh = wd(8, 'shadow') - 0.1,
    does = wd(8, 'does'),
    touch = wd(8, 'touch') - 0.05,
    inn = wd(8, 'Moon') + 0.05,
    few = wd(8, 'few') - 0.35,
    ecl = wd(8, 'That') - 0.2,
    name = wd(8, 'lunar') - 0.05,
    rare = wd(8, 'rare') - 0.1,
    not = wd(8, 'Not') - 0.15,
    thief = wd(8, 'monthly') - 0.1;
  const EX = 700,
    EY = 560,
    ER = 128,
    MX = 1370,
    cone = pr(t, sh, sh + 0.7, eio),
    half = (x: number) => ER - ((x - EX) / 1500) * ER,
    v = fly(t, [[L(8) - 0.4, 660, 560, 1.75], [sh + 0.6, 1000, 555, 1.12], [does, 1020, 555, 1.1], [inn, 1180, 555, 1.35], [few + 0.4, 1200, 540, 1.5], [ecl + 0.5, 1370, 560, 4]]),
    leave = pr(t, ecl, ecl + 0.6, ei),
    g = useKey();
  // two ordinary months: the full Moon goes past above the shadow, then below it. Then the rare one
  const m1 = pr(t, sh - 0.2, sh + 0.35, eo),
    m1b = pr(t, wd(8, 'Earth') + 0.1, wd(8, 'Earth') + 0.5, ei),
    m2 = pr(t, wd(8, 'Earth') + 0.15, wd(8, 'Earth') + 0.55, eo),
    m2b = pr(t, does + 0.05, does + 0.4, ei),
    my = kf(t, [[touch - 0.25, -160], [inn, EY], [ecl, EY + 14]], eo),
    dip = cl((half(MX) + 46 - Math.abs(my - EY)) / 92);
  // on the rooftop: the round shadow comes in from the left (the Moon moves into it), and goes away to the right
  const RX = 1060,
    RY = 462,
    R = 105,
    vx = kf(t, [[ecl + 0.1, RX - 760], [name + 0.75, RX - 142], [not + 0.1, RX - 126], [LE(8) + 0.7, RX + 560]], (x) => smooth(x)),
    vy = RY - 80,
    dx = ((vx - RX) / R) * 100,
    dy = ((vy - RY) / R) * 100,
    total = cl(((270 - 100 - Math.hypot(dx, dy)) / 30) * 1),
    rv = fly(t, [[ecl, 1010, 500, 1.35], [name + 0.5, 980, 540, 1.03], [not, 980, 540, 1.04], [LE(8) + 0.6, 1010, 540, 1.08]]);
  return (
    <g>
      <Paint />
      {leave < 1 && (
        <g>
          <Stage id="space" v={v} d={0.5} />
          <Motes t={t} n={26} c="#cfe0ff" o={0.4} r={3} vx={10} vy={3} />
          <Layer v={v}>
            <Sun t={t} x={60} y={EY} r={200} mood="happy2" lx={0.9} />
            {[...Array(22)].map((_, i) => {
              const y = 130 + i * 42,
                q = (t * 0.4 + rnd(i * 3)) % 1,
                x = 330 + q * 1900;
              return Math.abs(y - EY) < ER + 6 && x > EX - 90 ? null : <rect key={i} x={x} y={y} width={90} height={6} rx={3} fill="#fff0a8" opacity={0.55 * Math.sin(q * Math.PI)} />;
            })}
            <defs>
              <linearGradient id={g} gradientUnits="userSpaceOnUse" x1={EX} x2={EX + 1500} y1={0} y2={0}>
                <stop offset="0" stopColor="#03040c" stopOpacity=".95" />
                <stop offset="1" stopColor="#1c0c18" stopOpacity=".72" />
              </linearGradient>
            </defs>
            <path d={`M${EX} ${EY - ER}L${EX + 1500 * cone} ${EY - ER * (1 - cone)}V${EY + ER * (1 - cone)}L${EX} ${EY + ER}Z`} fill={`url(#${g})`} stroke="#d9a0b8" strokeWidth={4} strokeDasharray="4 16" strokeLinecap="round" />
            {m1b < 1 && <Moon t={t} x={MX + m1b * 200} y={mix(-160, 290, m1) - m1b * 560} r={44} p={0.25} rot={180} mood="laugh" lx={-0.5} />}
            {m2 > 0 && m2b < 1 && <Moon t={t} x={MX + m2b * 200} y={mix(1260, 850, m2) + m2b * 560} r={44} p={0.25} rot={180} mood="laugh" lx={-0.5} />}
            {t > touch - 0.25 && (
              <Moon t={t} x={MX} y={my} r={46} p={0.25} rot={180} mood={dip > 0.5 ? 'shock' : 'happy2'} lx={-0.5} glow={1 - dip}>
                <rect x={-110} y={-110} width={220} height={220} fill="#8a3414" opacity={0.92 * dip} />
              </Moon>
            )}
            <Earth t={t} x={EX} y={EY} r={ER} mood={t > touch ? 'shock' : t > sh ? 'worry' : 'calm'} lx={t > sh ? 0.9 : 0} />
          </Layer>
          <Point t={t} a={sh} b={does + 0.05} x={proj(v, 1000, EY)[0]} y={proj(v, 1000, EY)[1]} dx={-20} dy={-250} s={52} c="#f0d9e4">
            Earth's shadow
          </Point>
          {(
            [
              [sh + 0.3, wd(8, 'Earth') + 0.3, 290],
              [wd(8, 'Earth') + 0.5, does + 0.25, 850],
            ] as [number, number, number][]
          ).map(([a, b, y], i) => (
            <Pop key={i} t={t} a={a} b={b} x={proj(v, MX + 210, y)[0]} y={proj(v, MX + 210, y)[1]} s={62} c="#9ff5c8">
              missed!
            </Pop>
          ))}
          <Clock t={t} x={1600} y={250} s={1.15 * popIn(t, few) * (1 - leave)} h={3.2 * pr(t, few, ecl + 0.35, lin)} />
          <Pop t={t} a={few} b={ecl + 0.3} x={1180} y={250} s={88} c={GOLD}>
            a few hours
          </Pop>
          <NotToScale t={t} a={sh + 0.4} b={ecl + 0.2} x={260} />
        </g>
      )}
      <Iris x={proj(v, MX, EY)[0]} y={proj(v, MX, EY)[1]} p={leave} c="#c8502c">
        <Roof
          t={t}
          v={rv}
          dark={0.16 * total}
          sky={
            <g>
              <Visitor t={t} x={vx} y={vy} R={R * 2.7} lx={t > not ? 0.9 : 0.6} tip={Math.max(bump(t, rare + 0.45, 0.45), pr(t, not, not + 0.3) * (1 - pr(t, not + 0.9, not + 1.3)))} />
              <Moon t={t} x={RX} y={RY} r={R} p={0.5} mood={total > 0.5 ? 'calm' : 'happy2'} lx={-0.7} ly={-0.5} glow={1 - 0.9 * total}>
                <g opacity={1}>
                  <circle cx={dx} cy={dy} r={284} fill="#2a0f18" opacity={0.35} />
                  <circle cx={dx} cy={dy} r={277} fill="#2a0f18" opacity={0.4} />
                  <circle cx={dx} cy={dy} r={270} fill="#2a0f18" opacity={0.72 * (1 - total * 0.9)} />
                  <circle r={104} fill="#c8481a" opacity={0.62 * total} style={{mixBlendMode: 'screen'}} />
                  <circle r={104} fill="#b8441c" opacity={0.42 * total} />
                </g>
              </Moon>
              {total > 0 && <Glow x={RX} y={RY} r={R * 2.2} c="#ff7a3a" o={0.3 * total} />}
            </g>
          }
        >
          <Phone t={t} x={1700} y={824} s={0.72} />
          <Owl t={t} x={1522} y={758} s={0.86} awake={t > name ? 1 : 0} look={-0.8} />
          {/* the usual suspect wants to be in the picture too */}
          {t > thief && <Thief t={t} x={850} y={mix(1400, 790, pr(t, thief, thief + 0.45, back))} s={1.15} look={-0.9} mood={t > wd(8, 'thief') + 0.05 ? 'shock' : 'sly'} />}
          <ellipse cx={430} cy={1012} rx={120} ry={13} fill="#050818" opacity={0.5} />
          <Kid t={t} id={t > not ? 'accuse' : t > rare ? 'cheer' : 'lookup'} x={430} y={1016 - (t > rare && t <= not ? 30 + Math.abs(sn(t, 0.9)) * 36 : 0)} gh={560} mood={t > not ? 'sly' : t > rare ? 'laugh' : t > name ? 'shock' : 'happy2'} lx={0.8} ly={-0.7} />
        </Roof>
        <Pop t={t} a={name} b={rare + 0.05} x={960} y={930} s={130} c="#ffb08a">
          lunar eclipse
        </Pop>
        <Pop t={t} a={rare} b={not + 0.1} x={960} y={930} s={120} c="#f0d9e4">
          a rare visitor
        </Pop>
        <Point t={t} a={thief + 0.3} x={spot(rv, 935, 0)[0]} y={spot(rv, 0, 800)[1]} dx={330} dy={150} s={56} c="#cfc6ff">
          the monthly thief
        </Point>
        <Cross t={t} a={wd(8, 'thief') + 0.05} x={spot(rv, 700, 0)[0]} y={spot(rv, 0, 880)[1]} s={58} />
      </Iris>
    </g>
  );
};

/* 9  So nobody is eating the Moon. It is still up there, still whole. The only thing that changed is the side you could see. */
const S9: React.FC<T> = ({t}) => {
  const nob = wd(9, 'nobody') - 0.1,
    gone = wd(9, 'eating') - 0.05,
    up = wd(9, 'still') - 0.35,
    whole = wd(9, 'still', 2) - 0.45,
    only = wd(9, 'only') - 0.4,
    ch = wd(9, 'only'),
    end = LE(9) + 0.25,
    close = end + 0.65,
    recap = LE(9) + 2.3;
  const MX = 1180,
    MY = 300,
    R = 170,
    P0 = 0.13;
  let v = fly(t, [[L(9) - 0.4, 920, 580, 1.12], [nob, 960, 566, 1.15], [gone + 0.3, 960, 568, 1.17], [up, 990, 566, 1.18], [up + 0.6, MX, 330, 1.95], [only, MX, 330, 2.1]]);
  v = knock(v, t, gone + 0.05, 14);
  const TX = 1120,
    TY = 700,
    fall = pr(t, gone + 0.05, gone + 0.75, (x) => (x < 0.7 ? (x / 0.7) ** 2 : 1 - Math.sin(((x - 0.7) / 0.3) * Math.PI) * 0.08)),
    lx = mix(MX - 700, MX - 34, pr(t, whole - 0.35, whole + 0.35, eo)) + sn(t, 3) * 5,
    ly = mix(MY + 520, MY + 6, pr(t, whole - 0.35, whole + 0.35, eo)) + sn(t, 2.6) * 4,
    clip = useKey();
  // the whole month at once
  const p = pr(t, only, only + 0.6, ei),
    sv = fly(t, [[only, 960, 540, 1.9], [ch + 0.5, 960, 540, 1.0], [end, 960, 540, 1.03]]),
    slot = 8 * pr(t, ch, LE(9) + 0.1, lin),
    e = 45 * (Math.floor(slot) + smooth(cl(((slot % 1) - 0.5) / 0.5))), // the look rests on each Moon, then moves on
    A = 330,
    B = 212;
  // home again
  const q = pr(t, end, end + 0.55, ei),
    hv = knock(fly(t, [[end, 820, 520, 1.35], [close, 860, 520, 1.12], [recap + 0.5, 960, 540, 1.02]]), t, close + 0.13, 20);
  const list = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Roof
          t={t}
          v={v}
          sky={
            <g>
              <Moon t={t} x={MX} y={MY} r={R} p={P0} mood={t > gone ? 'laugh' : 'calm'} lx={-0.5} ly={0.5} night={0.95} />
              {/* her magnifying glass finds the rest of it */}
              {t > whole - 0.4 && (
                <g>
                  <clipPath id={clip}>
                    <circle cx={lx} cy={ly} r={R * 0.98} />
                  </clipPath>
                  <g clipPath={`url(#${clip})`}>
                    <circle cx={lx} cy={ly} r={R} fill="#16305a" />
                    <Moon t={t} x={MX} y={MY} r={R * 1.04} p={P0} mood="laugh" night={0.52} nightC="#2c4a80" ringC="#9fc4ff" />
                    <circle cx={MX} cy={MY} r={R * 1.04} fill="none" stroke="#cfe6ff" strokeWidth={5} strokeDasharray="3 13" strokeLinecap="round" />
                    <path d={`M${lx - 130} ${ly - 60}A146 146 0 0 1 ${lx - 60} ${ly - 130}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity=".6" />
                  </g>
                  <g transform={`translate(${lx} ${ly})`} stroke={INKY} strokeLinejoin="round">
                    <circle r={R * 0.98 + 9} fill="none" strokeWidth={30} />
                    <circle r={R * 0.98 + 9} fill="none" stroke="#a9b9c2" strokeWidth={19} />
                    <path d={`M${-R * 0.85} ${-R * 0.6}A${R} ${R} 0 0 1 ${-R * 0.2} ${-R * 1.03}`} fill="none" stroke="#f3f8fa" strokeWidth={7} strokeLinecap="round" />
                    <g transform="rotate(128)">
                      <rect x={R + 16} y={-20} width={250} height={40} rx={18} fill="#3a4654" strokeWidth={6} />
                      <rect x={R + 10} y={-15} width={34} height={30} fill="#a9b9c2" strokeWidth={5} />
                    </g>
                  </g>
                </g>
              )}
            </g>
          }
        >
          <Phone t={t} x={1700} y={824} s={0.72} />
          <Owl t={t} x={1522} y={758} s={0.86} awake={t > gone ? 1 : 0} look={-0.8} />
          {t < gone + 0.06 && <Thief t={t} x={TX} y={TY} s={1.25 * (1 - pr(t, gone - 0.12, gone + 0.06, ei) * 0.4)} mood={t > nob + 0.2 ? 'shock' : 'sly'} look={-1} open={t < nob ? 0.5 * Math.abs(sn(t, 0.5)) : 0} />}
          <Poof t={t} a={gone} x={TX} y={TY} r={175} n={18} c="#7d72d0" />
          {/* there was nobody inside: only a hat and a napkin */}
          {t > gone && (
            <g stroke="#0c0a24" strokeWidth={6} strokeLinejoin="round">
              <g transform={`translate(${TX + 70 + sn(t, 1.4) * 40 * (1 - fall)} ${mix(TY + 40, 968, pr(t, gone + 0.05, gone + 1.3, smooth))}) rotate(${20 + sn(t, 1.2) * 20 * (1 - fall)})`}>
                <path d="M-58 0Q0 -22 58 0Q36 34 2 50Q-34 34 -58 0Z" fill="#fff7e2" strokeWidth={4.5} />
                <path d="M-32 4L14 36M-6 0L26 26M34 2L-14 36M8 0L-28 24" stroke="#ef6a55" strokeWidth={5} opacity=".8" />
              </g>
              <g transform={`translate(${TX - 40} ${mix(TY - 122, 980, fall)}) rotate(${mix(-7, 6, fall)}) scale(1.25)`}>
                <path d="M-50 -2Q-52 -74 -26 -80Q-4 -64 24 -80Q52 -74 52 -2Z" fill="url(#mHat)" />
                <path d="M-51 -22Q0 -8 52 -22V-2Q0 12 -50 -2Z" fill="#ef6a55" strokeWidth={4} />
                <path d="M-98 4Q-60 -14 0 -4Q60 -14 100 4Q60 26 0 22Q-60 26 -98 4Z" fill="url(#mHat)" />
              </g>
            </g>
          )}
          <ellipse cx={700} cy={1012} rx={120} ry={13} fill="#050818" opacity={0.5} />
          <Kid t={t} id={t < gone + 0.45 ? 'accuse' : t < up + 0.1 ? 'shrug' : 'lookup'} x={mix(560, 700, pr(t, L(9) - 0.3, nob + 0.1, eo))} y={1016 - step(t, 1 - pr(t, nob - 0.1, nob + 0.2))} gh={580} mood={t < gone + 0.1 ? 'sly' : t < up ? 'shock' : 'happy2'} lx={0.9} ly={t > up ? -0.8 : 0} />
        </Roof>
      )}
      <Pop t={t} a={nob} b={up} x={640} y={170} s={130} c={GOLD}>
        nobody!
      </Pop>
      <Pop t={t} a={whole + 0.15} b={only + 0.15} x={620} y={920} s={130} c={GOLD}>
        still whole
      </Pop>
      <Iris x={spot(v, MX, MY)[0]} y={spot(v, MX, MY)[1]} p={p} c="#fff0b8">
        {q < 1 && (
          <g>
            <Stage id="sunny" v={sv} d={0.4} />
            <Layer v={sv}>
              <Glow x={-40} y={540} r={620} c="#ffcf5a" o={0.7} />
              <Sun t={t} x={-10} y={540} r={170} mood="laugh" lx={0.9} />
              <ellipse cx={960} cy={540} rx={A} ry={B} fill="none" stroke="#bfe0ff" strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round" />
              {(() => {
                const mx = 960 - Math.cos(deg(e)) * A,
                  my = 540 + Math.sin(deg(e)) * B,
                  a = Math.atan2(my - 540, mx - 960);
                return <path d={`M${960 + Math.cos(a) * 80} ${540 + Math.sin(a) * 80}L${mx - Math.sin(a) * 46} ${my + Math.cos(a) * 46}L${mx + Math.sin(a) * 46} ${my - Math.cos(a) * 46}Z`} fill="#7fe3ff" opacity=".45" />;
              })()}
              <Earth t={t} x={960} y={540} r={92} mood="happy2" lx={-Math.cos(deg(e))} ly={Math.sin(deg(e))} />
              {list.map((i) => {
                const g = deg(i * 45),
                  on = Math.max(0, 1 - Math.abs(((e - i * 45 + 540) % 360) - 180) / 40),
                  seen = e >= i * 45 - 14,
                  ax = 960 - Math.cos(g) * A,
                  ay = 540 + Math.sin(g) * B,
                  bx = 960 - Math.cos(g) * (i % 4 === 0 ? 560 : 610),
                  by = 540 + Math.sin(g) * 368;
                return (
                  <g key={i}>
                    <Moon t={t} x={ax} y={ay} r={38 + on * 9} p={0.25} rot={180} glow={0.4} />
                    <g transform={`translate(${bx} ${by}) scale(${seen ? popIn(t, ch + ((LE(9) + 0.1 - ch) * Math.max(0, i * 45 - 14)) / 360, 0.3) * (1 + on * 0.16) : 0})`}>
                      <circle r={72} fill="#0f2244" stroke={on > 0.2 ? GOLD : '#fff7e2'} strokeWidth={on > 0.2 ? 11 : 7} />
                      <Moon t={t} x={0} y={0} r={53} p={i / 8} glow={0.3} />
                    </g>
                  </g>
                );
              })}
            </Layer>
            <Pop t={t} a={wd(9, 'side') - 0.1} b={end + 0.4} x={1530} y={96} s={76} c={GOLD}>
              the side we see
            </Pop>
            <NotToScale t={t} a={ch + 0.3} b={end + 0.4} x={250} y={985} />
          </g>
        )}
        <Iris x={960} y={540} p={q} c={GOLD}>
          <Roof
            t={t}
            v={hv}
            sky={
              <g>
                <Rays x={1240} y={300} c="#fff0b8" o={0.13} a={t * 5} />
                <Moon t={t} x={1240} y={300} r={185} p={mix(0.13, 0.5, pr(t, end + 0.2, recap, eio))} mood="laugh" />
              </g>
            }
          >
            <Phone t={t} x={1700} y={824} s={0.72} />
            <Owl t={t} x={1522} y={758} s={0.86} awake={1} look={-0.8} />
            <Kid t={t} id="cheer" x={560} y={985 - Math.abs(Math.sin((t - end) * 5)) * 70} gh={600} mood="laugh" a={sn(t, 1.25) * 4} />
            <ellipse cx={560} cy={1014} rx={110} ry={12} fill="#050818" opacity={0.45} />
          </Roof>
          <Confetti t={t} a={close + 0.12} x={960} y={560} n={80} v={1500} life={3.2} />
          <Stamp t={t} a={close} x={1130} y={760} s={128} c="#2f8a5a" r={-7}>
            CASE CLOSED
          </Stamp>
        </Iris>
      </Iris>
      <Recap
        t={t}
        a={recap}
        rows={[
          'The Sun lights the half of the Moon that faces it',
          'The Moon goes round us, so we see that half change',
          'Waxing: the bright part grows (Shukla Paksha)',
          'Waning: the bright part shrinks (Krishna Paksha)',
          "Earth's shadow makes only a rare lunar eclipse",
        ]}
      />
      {t > recap + 0.4 &&
        list.map((i) => {
          const on = Math.floor((t - recap) * 2.2) % 8 === i ? 1 : 0;
          return <Moon key={i} t={t} x={540 + i * 120} y={985} r={(26 + on * 6) * popIn(t, recap + 0.4 + i * 0.09)} p={i / 8} glow={0.4 + on} />;
        })}
    </g>
  );
};
export const SCENES: Scene[] = [{C: S0}, {C: S1, from: ['#ffd98a', 960, 500]}, {C: S2, from: ['#ffb45a', 1100, 500]}, {C: S3, from: ['#7a68d8', 1100, 540]}, {C: S4, from: ['#ffc24a', 960, 500]}, {C: S5, from: ['#e8963c', 620, 1000]}, {C: S6, from: ['#e3aa3c', 960, 540]}, {C: S7, from: ['#fff0b8', 960, 500]}, {C: S8, from: ['#c8502c', 960, 420]}, {C: S9, from: ['#fff0b8', 960, 400]}];
