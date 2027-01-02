// "Who Moved Your Hand?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, Inset, L, LE, Layer, Motes, Pic, Place, Point, Poof, Pop, Rays, Recap, Spark, Sparks, Streaks, Tag, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {
  BLUE, BUTTER, Bat, Bean, Boat, Bolt, Brain, Bubble, CORAL, Card, CricketBall, DESK, Front, HAND, Hammer, Heat, Hob, INK, ISLAND, Kid, Lever, MINT, Memo, Muscle, Pan, Paint, Paratha, Plate, SCREEN, SCREEN2, SCREEN3, Screen, Shadow, Stamp, Stopwatch, Tongs, Zing, at, beanHand, brainHand, lin, popIn, type Pose,
} from './cast';

type T = {t: number};

/* ---------- camera helpers ---------- */
/** where a point pinned to a painting (Place, depth d) lands on screen */
const frameOf = (v: View, d = 1) => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl((v.cx - 960) * d, -X, X), cy: 540 + cl((v.cy - 540) * d, -Y, Y)};
};
const pin = (v: View, x: number, y: number, d = 1): P => {
  const f = frameOf(v, d);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
/** a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />}
    </g>
  );
/** pause / play / rewind sign in the corner: the film is playing with time */
const TimeSign: React.FC<{t: number; a: number; b: number; k: 'pause' | 'rew' | 'play' | 'slow'}> = ({t, a, b, k}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b));
  return (
    <g transform={`translate(150 130) scale(${p})`} strokeLinejoin="round">
      <rect x={-64} y={-54} width={128} height={108} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={7} opacity={0.94} />
      {k === 'pause' && [-18, 18].map((x) => <rect key={x} x={x - 10} y={-30} width={20} height={60} rx={6} fill={BLUE} />)}
      {k === 'rew' && [-2, 30].map((x) => <path key={x} d={`M${x} -30L${x - 34} 0L${x} 30Z`} fill={BLUE} transform={`translate(${-6 + sn(t, 0.3) * 3} 0)`} />)}
      {k === 'play' && <path d="M-16 -30L28 0L-16 30Z" fill="#2fb88c" />}
      {k === 'slow' && (
        <g>
          <path d="M-30 -26L4 0L-30 26Z" fill={BLUE} />
          <rect x={10} y={-26} width={16} height={52} rx={5} fill={BLUE} opacity={0.5 + 0.5 * Math.abs(sn(t, 1.4))} />
        </g>
      )}
    </g>
  );
};
/** a question mark that pops and bobs */
const Q: React.FC<{t: number; a: number; x: number; y: number; s?: number; r?: number}> = ({t, a, x, y, s = 110, r = 0}) =>
  t < a ? null : (
    <g transform={`translate(${x} ${y + sn(t, 1.3, x * 0.01) * 8}) rotate(${r + sn(t, 2.1, x * 0.02) * 8}) scale(${popIn(t, a)})`}>
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={CORAL} stroke="#fff" strokeWidth={s * 0.14} paintOrder="stroke" strokeLinejoin="round">
        ?
      </text>
    </g>
  );
/** Z z z of a sleeper */
const Zzz: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.45 + i / 3) % 1;
      return (
        <text key={i} x={x + q * 90 * s + sn(t, 1.5, i * 0.3) * 10} y={y - q * 160 * s} fontFamily={fontFamily} fontWeight={800} fontSize={(30 + 30 * q) * s} fill="#fffaf0" stroke={BLUE} strokeWidth={6 * s} paintOrder="stroke" opacity={Math.sin(q * Math.PI)}>
          z
        </text>
      );
    })}
  </g>
);
/** a comic burst with a word in it */
const Burst: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 1, c = BUTTER, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.3) * (1 - pr(t, b - 0.2, b));
  const pts = [...Array(24)].map((_, i) => {
    const g = (i / 24) * Math.PI * 2,
      r = i % 2 ? 120 : 175 + 10 * sn(t, 0.25, i * 0.1);
    return `${Math.cos(g) * r * 1.3},${Math.sin(g) * r}`;
  });
  return (
    <g transform={`translate(${x} ${y}) rotate(${-6 + sn(t, 0.5) * 3}) scale(${p * s})`}>
      <polygon points={pts.join(' ')} fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <text textAnchor="middle" y={30} fontFamily={fontFamily} fontWeight={800} fontSize={92} fill={CORAL} stroke={INK} strokeWidth={8} paintOrder="stroke" strokeLinejoin="round">
        {children}
      </text>
    </g>
  );
};
/** a pinned person, drawn a second time only inside a circle (so a hand can sit in front of a pan) */
const KidPart: React.FC<{id: string; cx: number; cy: number; r: number; children: any}> = ({id, cx, cy, r, children}) => (
  <g>
    <defs>
      <clipPath id={id}>
        <circle cx={cx} cy={cy} r={r} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

/* ---------- the kitchen: Arjun behind the island, the hob and the tawa on it ---------- */
const KG = 975; // how tall Arjun stands in the kitchen
const AX = 776,
  AY = 1510; // Arjun in the reach pose, fingertips on the rim of the pan
const PAN: P = [1171, 975],
  PS = 0.75;
const ON_PAN: P = [1171, 956]; // where a paratha lies on the pan
const kat = (id: Pose, x: number, y: number, px: number, py: number, gh = KG) => at(id, x, y, gh, px, py);
/** with reach: only his reaching arm comes over the top of the island (the part of the picture inside this shape is the arm and nothing else) */
const ARM_ON_TOP = 'M825 930L1300 930L1300 1068L810 1068L807.5 1004L801.5 992L809.5 967Z';
const Kitchen: React.FC<{t: number; v: View; heat?: number; children?: any; front?: any; flame?: number; reach?: boolean}> = ({t, v, heat = 1, children, front, flame = 1, reach}) => (
  <g>
    <Place id="kitchen" v={v} d={1}>
      {/* leaves in the window move in the breeze, sun on the wall */}
      {[...Array(6)].map((_, i) => (
        <ellipse key={i} cx={720 + i * 110} cy={300 + rnd(i) * 220} rx={40} ry={16} fill="#9fe08a" opacity={0.35} transform={`rotate(${sn(t, 2.5, i * 0.2) * 14} ${720 + i * 110} ${300 + rnd(i) * 220})`} />
      ))}
      <polygon points="1380,0 1700,0 1300,900 980,900" fill="#fff6d0" opacity={0.18 + 0.04 * sn(t, 4)} />
      {children}
    </Place>
    <Front id="kitchen" v={v} d={1} clip={ISLAND} cid="isl" />
    <Place id="kitchen" v={v} d={1} op={0}>
      {reach && (
        <g>
          <Shadow x={945} y={1046} w={250} o={0.16} />
          <clipPath id="armtop">
            <path d={ARM_ON_TOP} />
          </clipPath>
          <g clipPath="url(#armtop)">
            <Kid t={t} id="reach" x={AX} y={AY} gh={KG} mood="sly" lx={0.9} ly={0.7} />
          </g>
        </g>
      )}
      <Shadow x={1265} y={1004} w={230} o={0.18} />
      <Hob t={t} x={1265} y={1000} s={0.85} flame={flame} />
      <Pan t={t} x={PAN[0]} y={PAN[1]} s={PS} heat={heat} />
      {front}
    </Place>
    <Motes t={t} n={26} c="#fff3c4" o={0.55} r={3.4} />
  </g>
);
/* the stove close up: the same tawa on the painted cooker */
const SPAN: P = [960, 905],
  SPS = 1.4;
const StoveFlame: React.FC<{t: number; x: number; y: number; on?: number}> = ({t, x, y, on = 1}) => (
  <g opacity={on}>
    {[...Array(12)].map((_, i) => {
      const dx = (i - 5.5) * 30;
      return <path key={i} d={`M${x + dx - 10} ${y}q2 -26 10 ${-34 - 10 * Math.abs(sn(t, 0.27, i * 0.17))}q8 12 10 34z`} fill={i % 2 ? '#5ab8ff' : '#8fd0ff'} opacity={0.85} />;
    })}
  </g>
);

/* ---------- the office above the clouds ---------- */
const BR: P = [590, 812],
  BS = 1.0; // the Brain in its chair
const Office: React.FC<{t: number; v: View; children?: any; front?: any; d?: number}> = ({t, v, children, front, d = 1}) => (
  <g>
    <Place id="office" v={v} d={d}>
      {/* clouds drifting past the windows */}
      <clipPath id="owin">
        <rect x={830} y={100} width={1300} height={700} />
      </clipPath>
      <g opacity={0.5} clipPath="url(#owin)">
        {[...Array(5)].map((_, i) => {
          const x = ((i * 520 + t * 22) % 2600) - 300;
          return (
            <g key={i} transform={`translate(${x} ${520 + rnd(i) * 120})`} fill="#fff4ea">
              <ellipse rx={150} ry={34} />
              <ellipse cx={-50} cy={-24} rx={70} ry={36} />
              <ellipse cx={40} cy={-34} rx={80} ry={44} />
            </g>
          );
        })}
      </g>
      {children}
    </Place>
    <Front id="office" v={v} d={d} clip={DESK} cid="desk" />
    <Place id="office" v={v} d={d} op={0}>
      {front}
    </Place>
    <Motes t={t} n={22} c="#fff6dc" o={0.5} r={3} />
  </g>
);
/** the nameplate and the big red button on the desk (the button nobody has pressed) */
const NamePlate: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g opacity={o} transform="translate(430 800)" strokeLinejoin="round">
    <path d="M-110 0L-96 -50H96L110 0Z" fill="url(#pWood)" stroke={INK} strokeWidth={5} />
    <rect x={-88} y={-46} width={176} height={38} rx={6} fill={BUTTER} stroke={INK} strokeWidth={4} />
    <text textAnchor="middle" y={-18} fontFamily={fontFamily} fontWeight={800} fontSize={24} fill={INK}>
      THE BRAIN
    </text>
    <Spark x={70 + sn(t, 3) * 4} y={-50} r={12 * Math.abs(sn(t, 1.6))} c="#fff" />
  </g>
);
const BigButton: React.FC<{t: number; press?: number; web?: number}> = ({t, press = 0, web = 1}) => (
  <g transform="translate(860 772)" strokeLinejoin="round">
    {web > 0 && (
      <g opacity={web} stroke="#ffffff" strokeWidth={2.4} fill="none">
        <path d="M0 -40L-60 -150M0 -40L40 -160M0 -40L80 -100M-30 -95Q10 -108 34 -100M-44 -122Q14 -140 58 -128" />
        <path d={`M40 -160V${-110 + sn(t, 1.8) * 10}`} />
        <circle cx={40} cy={-104 + sn(t, 1.8) * 10} r={7} fill={INK} stroke="none" />
      </g>
    )}
    <ellipse cx={0} cy={0} rx={60} ry={16} fill="#3a3f6b" stroke={INK} strokeWidth={5} />
    <path d={`M-44 ${-4 + press * 12}Q-44 ${-46 + press * 20} 0 ${-48 + press * 20}Q44 ${-46 + press * 20} 44 ${-4 + press * 12}Z`} fill="#ff4a4a" stroke={INK} strokeWidth={5} />
    <ellipse cx={-14} cy={-34 + press * 18} rx={12} ry={6} fill="#fff" opacity={0.7} />
    <rect x={-46} y={10} width={92} height={28} rx={6} fill="#fffaf0" stroke={INK} strokeWidth={4} />
    <text textAnchor="middle" y={32} fontFamily={fontFamily} fontWeight={800} fontSize={20} fill={INK}>
      MOVE
    </text>
  </g>
);
/** the newspaper the Brain naps under, worn like a tent */
const Newspaper: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <g key={d} transform={`scale(${d} 1)`}>
        <path d="M0 -96L168 -14L168 40L0 -44Z" fill="#fbf9f3" stroke={INK} strokeWidth={5} />
        <path d="M14 -80L150 -14L150 2L14 -64Z" fill="#2b3a6b" />
        <path d="M18 -52L70 -27L70 4L18 -21Z" fill="#9fc3e8" stroke={INK} strokeWidth={2.5} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M84 ${-18 + i * 14}L152 ${15 + i * 14}`} stroke="#a7afc0" strokeWidth={5} />
        ))}
        {[0, 1].map((i) => (
          <path key={i} d={`M18 ${-8 + i * 14}L70 ${17 + i * 14}`} stroke="#a7afc0" strokeWidth={5} />
        ))}
      </g>
    ))}
  </g>
);
/** the pneumatic post tube that brings reports up to the office */
const TubeEnd: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <path d="M-34 0V-240Q-34 -300 30 -300H200" fill="none" stroke={INK} strokeWidth={60} />
    <path d="M-34 0V-240Q-34 -300 30 -300H200" fill="none" stroke="#e8c48a" strokeWidth={48} />
    <path d="M-44 0V-240Q-44 -306 30 -306H200" fill="none" stroke="#fff4d8" strokeWidth={8} opacity={0.7} />
    <rect x={-62} y={-14} width={56} height={22} rx={6} fill="#c98a3a" stroke={INK} strokeWidth={4} />
  </g>
);
const Capsule: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-20} y={-44} width={40} height={88} rx={20} fill="url(#pGlass)" stroke={INK} strokeWidth={4} />
    <rect x={-12} y={-30} width={24} height={50} rx={4} fill="#fffaf0" stroke={INK} strokeWidth={2.5} />
    <rect x={-22} y={-8} width={44} height={14} rx={5} fill={CORAL} stroke={INK} strokeWidth={3} />
  </g>
);

/* ---------- the spinal cord tower ---------- */
const GD: P = [960, 862],
  GS = 0.78; // the Guard behind his round desk
const DESK2 = 'M770 826Q960 866 1150 826L1150 1300L770 1300Z';
const Spine: React.FC<{t: number; v: View; children?: any; front?: any; d?: number}> = ({t, v, children, front, d = 1}) => (
  <g>
    <Place id="spine" v={v} d={d}>
      {/* light running along the cables, all the time */}
      {[150, 440, 640, 850, 1220, 1690, 1780].map((x, i) => {
        const q = (t * 0.9 + rnd(i)) % 1;
        return <Glow key={i} x={x + (i % 2 ? 20 : -10)} y={mix(900, 200, q) - (i > 4 ? 80 : 0)} r={34} c="#9fe0ff" o={0.7 * Math.sin(q * Math.PI)} />;
      })}
      {children}
    </Place>
    <Front id="spine" v={v} d={d} clip={DESK2} cid="gdesk" />
    <Place id="spine" v={v} d={d} op={0}>
      {front}
    </Place>
    <Front id="spine" v={v} d={d} clip="M600 842L1320 842L1320 952L600 952Z" cid="grail" op={0.38} />
    <Motes t={t} n={22} c="#e8f6ff" o={0.5} r={3} />
  </g>
);

/* =================================================================== */
/* 0  Arjun's hand is already in the air before he knows why ... He never decided to move. */
const S0: React.FC<T> = ({t}) => {
  const go = wd(0, 'paratha') - 0.05,
    land = go + 0.75,
    hot = wd(0, 'pan') - 0.18,
    back2 = wd(0, 'here') - 0.42,
    never = wd(0, 'never');
  const shot = t < hot ? 0 : t < back2 ? 1 : 2;
  if (shot === 1) {
    const v = fly(t, [[hot, 960, 800, 1.12], [back2, 960, 830, 1.36]]);
    return (
      <g>
        <Paint />
        <Place id="stove" v={v} d={1}>
          <StoveFlame t={t} x={SPAN[0]} y={SPAN[1] + 6} />
          <Pan t={t} x={SPAN[0]} y={SPAN[1]} s={SPS} heat={1} />
          <Heat t={t} x={SPAN[0]} y={SPAN[1] - 60} w={360} n={6} o={0.75} />
          {[0, 1, 2, 3, 4].map((i) => {
            const q = (t * 2.2 + rnd(i)) % 1;
            return <circle key={i} cx={SPAN[0] - 120 + rnd(i * 3) * 240} cy={SPAN[1] - 24 - q * 26} r={5 + 6 * q} fill="#fff7d8" opacity={1 - q} />;
          })}
        </Place>
        <Glow x={960} y={860} r={520} c="#ff8a4a" o={0.28 + 0.06 * sn(t, 0.5)} />
        <Motes t={t} n={20} c="#fff0c0" o={0.6} />
      </g>
    );
  }
  if (shot === 2) {
    const v = fly(t, [[back2, 960, 720, 1.12], [wd(0, 'strange'), 900, 740, 1.3], [never, 820, 770, 1.5], [LE(0) + 0.2, 800, 760, 1.5], [LE(0) + 1.0, 980, 420, 1.3]]);
    const [hx, hy] = kat('puzzled', 800, 1530, ...HAND.puzzled);
    return (
      <g>
        <Paint />
        <Kitchen t={t} v={v}>
          <Kid t={t} id="puzzled" x={800} y={1530} gh={KG} mood={t > never ? 'shock' : 'worry'} lx={-0.7} ly={0.75} a={sn(t, 3) * 1} />
          {/* the hand trembles a little: a few lines beside it */}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${hx - 70 - i * 12} ${hy - 40 + i * 30}q-14 6 -28 0`} stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.5 + 0.5 * Math.abs(sn(t, 0.3, i * 0.2))} />
          ))}
          <Q t={t} a={never} x={700} y={560} s={110} r={-14} />
          <Q t={t} a={never + 0.25} x={960} y={520} s={130} r={10} />
          <Q t={t} a={never + 0.5} x={850} y={440} s={90} r={-4} />
        </Kitchen>
      </g>
    );
  }
  /* the frozen moment, then time runs again */
  const v = knock(fly(t, [[0, 990, 640, 1.58], [1.9, 1010, 680, 1.42], [go - 0.1, 1020, 700, 1.18], [hot, 1060, 760, 1.12]]), t, land, 14);
  const frozen = t < go;
  const q = pr(t, go, land, lin);
  const px = frozen ? 1250 : mix(1250, 1620, q),
    py = frozen ? 690 : kf(t, [[go, 690], [go + 0.28, 610], [land, 1250]], (x) => x),
    pa = frozen ? 24 + t * 2 : 24 + (t - go) * 520;
  return (
    <g>
      <Paint />
      <Kitchen
        t={t}
        v={v}
        front={
          <g>
            <Paratha x={px} y={py} r={90 + q * 70} tilt={0.42 + 0.3 * Math.sin(pa * 0.03)} a={pa} />
            {frozen && <path d="M1290 760C1296 772 1300 780 1300 786A10 10 0 0 1 1280 786C1280 780 1284 772 1290 760Z" fill="#ffe38a" stroke={INK} strokeWidth={3} />}
            {frozen && [0, 1, 2].map((i) => <path key={i} d={`M${1150 - i * 40} ${700 + i * 30}l-70 20`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />)}
          </g>
        }
      >
        <Kid t={t} id="jerk" x={740} y={1450} gh={KG} mood="shock" lx={t > wd(0, 'knows') ? 0.6 : 0.2} ly={t > wd(0, 'knows') ? -0.8 : 0} a={frozen ? 0 : sn(t, 0.8) * 1.5} />
      </Kitchen>
      <Poof t={t} a={land} x={1540} y={1090} r={220} n={14} c="#fff3dc" />
      <Poof t={t} a={land + 0.05} x={1380} y={1100} r={150} n={9} c="#ffe9c8" seed={3} />
      <TimeSign t={t} a={0.1} b={go} k="pause" />
      <TimeSign t={t} a={go} b={go + 0.7} k="play" />
    </g>
  );
};

/* 1  So who did? On the top floor, in the brain ... They have not even heard the news yet. */
const S1: React.FC<T> = ({t}) => {
  const top = wd(1, 'top'),
    brain = wd(1, 'brain'),
    imp = wd(1, 'important'),
    nobody = wd(1, 'nobody'),
    order = wd(1, 'order'),
    news = wd(1, 'heard') - 0.5;
  const v = fly(t, [[L(1) - 0.4, 1450, 330, 1.5], [top, 1400, 380, 1.45], [brain + 0.2, 760, 620, 1.28], [imp + 0.6, 700, 640, 1.22], [nobody, 680, 690, 1.5], [order + 0.3, 740, 700, 1.55], [news, 560, 600, 1.4], [news + 0.7, 330, 420, 1.42], [LE(1) + 0.8, 360, 420, 1.45]]);
  const rise = 1 - pr(t, top - 0.2, top + 0.4);
  const floor = Math.min(99, Math.floor(1 + 98 * pr(t, L(1) - 0.3, top, (x) => x * x)));
  const shake = (t > order - 0.2 && t < order + 0.6 ? Math.sin(t * 60) * 3 : 0);
  return (
    <g>
      <Paint />
      <Office
        t={t}
        v={v}
        children={
          <g>
            <Screen id="sc1" clip={SCREEN} on={pr(t, news - 0.4, news)}>
              <Pic id="kitchen" x={40} y={210} w={660} />
              <g transform="translate(-20 30)">
                <Kid t={t} id="jerk" x={300} y={600} gh={300} mood="shock" ly={-0.8} lx={0.6} />
              </g>
              <Paratha x={460 + ((t * 120) % 80)} y={440 + ((t * 300) % 140)} r={30} tilt={0.4} a={t * 300} />
              <circle cx={110} cy={250} r={12} fill="#ff3a3a" opacity={0.6 + 0.4 * Math.abs(sn(t, 1))} />
              <text x={130} y={260} fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#ff3a3a">
                LIVE
              </text>
            </Screen>
            <Brain t={t} x={BR[0]} y={BR[1]} s={BS} mood="sleep" la={95} ra={95} a={-6 + sn(t, 3.2) * 1.5} />
            <Newspaper x={BR[0] - 6} y={BR[1] - 262 * BS + sn(t, 3.2) * 3} s={BS * 0.95} a={-6} />
            {t > top && <Zzz t={t} x={BR[0] + 110} y={BR[1] - 250} s={1.3} />}
          </g>
        }
        front={
          <g>
            <NamePlate t={t} o={popIn(t, imp - 0.2)} />
            <g transform={`translate(${shake} 0)`}>
              <BigButton t={t} />
            </g>
            <g transform="translate(1040 732)" strokeLinejoin="round">
              <path d="M-30 0H30L26 -60H-26Z" fill="#fffaf0" stroke={INK} strokeWidth={5} />
              <path d="M26 -46q24 0 22 18t-24 14" fill="none" stroke={INK} strokeWidth={5} />
              <rect x={-22} y={-44} width={44} height={10} fill={CORAL} />
              {[0, 1].map((i) => {
                const q = (t * 0.5 + i * 0.5) % 1;
                return <path key={i} d={`M${-8 + i * 14} ${-66 - q * 60}q10 -14 0 -28`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.8} />;
              })}
            </g>
          </g>
        }
      />
      {/* rushing up through the clouds */}
      {rise > 0 && (
        <g opacity={rise}>
          {[...Array(14)].map((_, i) => {
            const y = ((rnd(i) * 1500 + t * (1600 + rnd(i * 3) * 900)) % 1500) - 300;
            return (
              <g key={i} transform={`translate(${rnd(i * 5) * 1920} ${y}) scale(${0.7 + rnd(i * 7)})`} fill="#ffffff" opacity={0.75}>
                <ellipse rx={170} ry={44} />
                <ellipse cx={-60} cy={-30} rx={80} ry={44} />
                <ellipse cx={50} cy={-40} rx={90} ry={52} />
              </g>
            );
          })}
        </g>
      )}
      <Card t={t} a={L(1) - 0.2} b={top + 0.9} x={960} y={170} s={60} c={top < t ? BUTTER : '#fffaf0'}>
        {t < top ? `FLOOR ${floor}` : 'TOP FLOOR'}
      </Card>
      <Point t={t} a={brain + 0.25} b={imp + 0.9} x={pin(v, BR[0], BR[1] - 290 * BS)[0]} y={pin(v, BR[0], BR[1] - 290 * BS)[1]} dx={160} dy={-120} s={44}>
        the brain
      </Point>
    </g>
  );
};

/* 2  Go back half a second. The skin of his fingertip is full of receptors ... turns it into an electrical signal. */
const TIP: P = [726, 893]; // the fingertip on the rim, close up at the stove
const S2: React.FC<T> = ({t}) => {
  const rewEnd = wd(2, 'The') - 0.05,
    tip = wd(2, 'fingertip'),
    rec = wd(2, 'receptors'),
    alarms = wd(2, 'Tiny'),
    feel = wd(2, 'feels'),
    turn = wd(2, 'turns'),
    sig = wd(2, 'electrical');
  if (t < rewEnd) {
    /* the replay runs backwards */
    const q = pr(t, L(2) - 0.3, rewEnd - 0.15, eio);
    const v = fly(t, [[L(2) - 0.4, 1060, 760, 1.12], [rewEnd, 1060, 780, 1.2]], 0);
    const px = mix(1620, ON_PAN[0], q),
      py = kf(q, [[0, 1250], [0.6, 610], [1, ON_PAN[1]]], (x) => x);
    return (
      <g>
        <Paint />
        <Kitchen
          t={t}
          v={v}
          reach={q >= 0.7}
          front={<Paratha x={px} y={py} r={mix(160, 95, q)} tilt={mix(0.5, 0.2, q)} a={mix(500, 0, q)} />}
        >
          {q < 0.7 ? <Kid t={t} id="jerk" x={740} y={1450} gh={KG} mood="shock" /> : <Kid t={t} id="reach" x={AX} y={AY} gh={KG} mood="sly" lx={0.9} ly={0.6} />}
        </Kitchen>
        <g opacity={0.25}>
          {[...Array(30)].map((_, i) => (
            <rect key={i} x={0} y={((i * 36 + t * 400) % 1080)} width={1920} height={4} fill="#ffffff" />
          ))}
        </g>
        <rect width={1920} height={1080} fill="#bfe4ff" opacity={0.16} />
        <TimeSign t={t} a={L(2) - 0.3} b={rewEnd} k="rew" />
      </g>
    );
  }
  const dive = tip + 0.25;
  if (t < dive + 0.5) {
    const v = fly(t, [[rewEnd, 760, 760, 1.15], [tip - 0.3, 740, 820, 1.3], [dive + 0.5, TIP[0], TIP[1], 1.6]], 0.6);
    const [ix, iy] = pin(v, TIP[0], TIP[1]);
    const kid = <Kid t={t} id="reach" x={371 - 64} y={1616 - 23} gh={1301} mood="sly" lx={0.9} ly={0.7} />;
    return (
      <g>
        <Paint />
        <Place id="stove" v={v} d={1}>
          {kid}
        </Place>
        <Front id="stove" v={v} d={1} clip="M-200 852L560 852L560 990L790 990L790 852L2100 852L2100 1300L-200 1300Z" cid="stv" />
        <Place id="stove" v={v} d={1} op={0}>
          <StoveFlame t={t} x={SPAN[0]} y={SPAN[1] + 6} />
          <Pan t={t} x={SPAN[0]} y={SPAN[1]} s={SPS} heat={1} />
          <Paratha x={SPAN[0]} y={SPAN[1] - 34} r={170} tilt={0.17} />
          <KidPart id="kp2" cx={TIP[0] - 20} cy={TIP[1] - 8} r={70}>
            {kid}
          </KidPart>
          <Glow x={TIP[0]} y={TIP[1]} r={90 * pr(t, tip - 0.4, tip)} c="#ff6a3a" />
        </Place>
        <Iris id="i2" x={ix} y={iy} p={pr(t, dive, dive + 0.5, ei)}>
          <Skin t={t} v={fly(t, [[dive, 1100, 740, 1.5], [rec, 960, 600, 1.06]])} hot={0} alarm={0} />
        </Iris>
      </g>
    );
  }
  const v = fly(t, [[dive, 1100, 740, 1.5], [rec, 960, 600, 1.06], [alarms + 0.6, 1000, 620, 1.1], [feel, 1400, 700, 1.35], [turn, 1560, 720, 1.5], [sig + 0.4, 1400, 760, 1.35], [LE(2) + 0.8, 1100, 800, 1.3]]);
  return (
    <g>
      <Paint />
      <Skin t={t} v={v} hot={pr(t, feel - 0.3, feel + 0.4)} alarm={popIn(t, alarms)} ring={t > feel + 0.1 ? 1 : 0} born={turn + 0.5} sig={sig} />
      <Card t={t} a={rec} b={alarms + 1.3} x={960} y={150} s={66}>
        receptors
      </Card>
      {t > rec && t < alarms + 1.3 && (
        <g>
          {BUDS.map(([x, y], i) => {
            const [sx, sy] = pin(v, x, y);
            const q = ((t - rec) * 1.2 + i * 0.2) % 1;
            return <circle key={i} cx={sx} cy={sy} r={40 + 120 * q} fill="none" stroke="#fff6c0" strokeWidth={8} opacity={(1 - q) * popIn(t, rec + i * 0.1)} />;
          })}
        </g>
      )}
      <Point t={t} a={sig} b={LE(2) + 1} x={pin(v, 1690, 860)[0]} y={pin(v, 1690, 860)[1]} dx={-360} dy={-120} s={44} c="#d6ecff">
        electrical signal
      </Point>
    </g>
  );
};
/* inside the fingertip: the painted buds are the receptors */
const BUDS: P[] = [[226, 868], [1730, 730], [655, 868], [1495, 820], [912, 925]];
const Skin: React.FC<{t: number; v: View; hot: number; alarm: number; ring?: number; born?: number; sig?: number}> = ({t, v, hot, alarm, ring = 0, born = 1e9, sig = 1e9}) => {
  const zx = t > born ? mix(1730, 860, pr(t, born + 0.3, born + 2.6, ei)) : 1730,
    zy = t > born ? kf(t, [[born, 780], [born + 0.3, 900], [born + 2.6, 1010]]) : 780;
  return (
    <g>
      <Place id="skinland" v={v} d={1}>
        {/* the heat comes down from the pan at the top */}
        <rect x={-100} y={-60} width={2120} height={260} fill="url(#pHot)" opacity={hot * 0.9} />
        {hot > 0 && <Heat t={t} x={1500} y={260} w={800} n={7} o={hot * 0.8} h={-260} />}
        {BUDS.map(([x, y], i) => {
          const me = i === 1;
          const wob = me && ring ? Math.sin(t * 40) * 9 : sn(t, 1.4, i * 0.3) * 3;
          const k = alarm * (i < 2 ? 1 : 0.7);
          return (
            <g key={i}>
              <Glow x={x} y={y} r={me ? 160 : 110} c={me && hot > 0.3 ? '#ff5a3a' : '#ffe08a'} o={me ? 0.5 + hot * 0.5 : 0.5 + 0.2 * sn(t, 1.7, i * 0.2)} />
              {k > 0 && (
                <g transform={`translate(${x + wob} ${y - (i < 2 ? 160 : 84)}) scale(${k * (i < 2 ? 1 : 0.8)}) rotate(${wob * 1.5})`} strokeLinejoin="round">
                  <path d="M-40 20Q-44 -40 0 -44Q44 -40 40 20L50 30H-50Z" fill={me && ring ? '#ff5a3a' : BUTTER} stroke={INK} strokeWidth={6} />
                  <circle cx={0} cy={38} r={10} fill={CORAL} stroke={INK} strokeWidth={4} />
                  <circle cx={0} cy={-50} r={8} fill={CORAL} stroke={INK} strokeWidth={4} />
                  {[-1, 1].map((d) => (
                    <g key={d} transform={`translate(${d * 16} -8)`}>
                      <circle r={7} fill="#fff" stroke={INK} strokeWidth={3} />
                      <circle r={3.4} cx={me && ring ? 0 : 1.5} cy={me && ring ? -1 : 1} fill={INK} />
                    </g>
                  ))}
                  {me && ring > 0 && [-1, 1].map((d) => [0, 1].map((j) => <path key={d + '' + j} d={`M${d * (66 + j * 22)} -40q${d * 16} 20 0 46`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.abs(Math.sin(t * 14 + j))} />))}
                </g>
              )}
            </g>
          );
        })}
        {t > born && t < born + 0.5 && <Glow x={1730} y={780} r={340 * (1 - (t - born) * 2)} c="#bfe8ff" />}
        {t > born && <Bolt t={t} a={[1730, 760]} b={[zx, zy]} w={5} o={t < born + 0.6 ? 1 : 0} />}
        {t > born && (
          <Zing t={t} x={zx} y={zy - 40} r={56 * popIn(t, born, 0.4)} run={t > born + 0.3 ? 1 : 0} dir={-1} mood={t < born + 0.3 ? 'shock' : 'go'} trail={t > born + 0.3 ? 1 : 0} />
        )}
      </Place>
      <Motes t={t} n={30} c="#fff0d8" o={0.55} r={3.6} vy={-8} />
    </g>
  );
};

/* 3  The signal races along a nerve cell, a neuron ... it becomes electricity again. */
const LT = 'M-700 486L560 486C650 486 640 430 722 430A170 170 0 0 1 722 770C640 770 650 714 560 714L-700 714Z';
const RT = 'M2700 486L1440 486C1350 486 1360 430 1278 430A170 170 0 0 0 1278 770C1360 770 1350 714 1440 714L2700 714Z';
const S3: React.FC<T> = ({t}) => {
  const gap = wd(3, 'gap'),
    syn = wd(3, 'synapse'),
    jump = wd(3, 'jump'),
    chem = wd(3, 'chemicals'),
    over = wd(3, 'over'),
    other = wd(3, 'other'),
    born = wd(3, 'becomes') + 0.2;
  const cut = wd(3, 'At') - 0.15;
  if (t < cut) {
    const q = pr(t, L(3) - 0.2, cut, (x) => x * x * x);
    const v = fly(t, [[L(3) - 0.4, 1340, 600, 1.12], [cut, 1200, 700, 1.3]]);
    const [gx, gy] = [mix(1572, 640, q), mix(578, 1150, q)];
    return (
      <g>
        <Paint />
        <Place id="nerve" v={v} d={1}>
          {[...Array(16)].map((_, i) => {
            const k = (t * 0.8 + rnd(i)) % 1,
              g = rnd(i * 3) * Math.PI * 2,
              r = 60 + k * k * 1300;
            return <circle key={i} cx={1575 + Math.cos(g) * r * 1.3} cy={570 + Math.sin(g) * r * 0.8} r={3 + k * 9} fill="#dff6ff" opacity={k * 0.8} />;
          })}
          <Zing t={t} x={gx} y={gy - mix(6, 300, q)} r={mix(6, 300, q)} run={1.2} dir={-1} trail={1} />
        </Place>
        <Point t={t} a={wd(3, 'neuron') - 0.3} b={cut} x={pin(v, 1430, 860)[0]} y={pin(v, 1430, 860)[1]} dx={120} dy={-300} s={52} c="#d6ecff">
          a neuron
        </Point>
      </g>
    );
  }
  const v = fly(t, [[cut, 560, 600, 1.35], [gap, 780, 600, 1.4], [syn, 960, 600, 1.18], [chem - 0.3, 900, 600, 1.12], [chem + 0.6, 860, 600, 1.4], [over, 1000, 600, 1.3], [other, 1150, 600, 1.3], [born + 0.4, 1260, 600, 1.25], [LE(3) + 0.8, 1420, 600, 1.3]]);
  /* the first spark: runs, skids at the edge, tries to jump, bounces back */
  const z1x = kf(t, [[cut, 40], [gap - 0.1, 790], [jump - 0.25, 790], [jump + 0.15, 870], [jump + 0.45, 760], [chem - 0.3, 600], [LE(3) + 2, 600]]);
  const z1y = 600 - (t > jump - 0.25 && t < jump + 0.45 ? Math.sin(((t - jump + 0.25) / 0.7) * Math.PI) * 110 : 0);
  const squash = t > jump + 0.45 && t < jump + 0.8 ? 1 - (t - jump - 0.45) / 0.35 : 0;
  const z1mood = t < gap - 0.2 ? 'go' : t < jump + 0.5 ? 'shock' : t > born ? 'happy' : 'push';
  const boats = [0, 1, 2].map((i) => {
    const a0 = chem + i * 0.15,
      x = kf(t, [[a0, 830], [a0 + 0.5, 900], [other + 0.1 + i * 0.12, 1090]]),
      y = [520, 610, 690][i] + sn(t, 1.2, i * 0.3) * 6;
    return {x, y, show: popIn(t, a0)};
  });
  const docked = pr(t, other, other + 0.3);
  return (
    <g>
      <Paint />
      <Place id="nerve" v={fly(t, [[cut, 700, 500, 1.1], [LE(3), 1100, 520, 1.15]])} d={0.5} />
      <rect width={1920} height={1080} fill="#fff4f6" opacity={0.42} />
      <Layer v={v}>
        {/* the fluid in the gap */}
        <ellipse cx={1000} cy={600} rx={190} ry={190} fill="#f3e4ff" opacity={0.85} />
        {[...Array(10)].map((_, i) => (
          <circle key={i} cx={890 + rnd(i) * 220} cy={460 + ((rnd(i * 3) * 300 + t * 30) % 300)} r={4 + rnd(i * 5) * 5} fill="#ffffff" opacity={0.6} />
        ))}
        <defs>
          <linearGradient id="tubeG" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".45" stopColor="#d9efff" />
            <stop offset="1" stopColor="#a9d2f5" />
          </linearGradient>
        </defs>
        <path d={LT} fill="url(#tubeG)" stroke="#4f7fb8" strokeWidth={8} />
        <path d={RT} fill="url(#tubeG)" stroke="#4f7fb8" strokeWidth={8} />
        <Glow x={600} y={600} r={260} c="#bfe8ff" o={0.5 + 0.2 * sn(t, 0.6)} />
        {/* receptor cups on the far side */}
        {[520, 600, 680].map((y, i) => (
          <path key={i} d={`M${1118 + Math.abs(y - 600) * 0.25} ${y - 26}q-26 26 0 52`} stroke={docked > 0 && t < born + 0.6 ? '#ffd23a' : '#4f7fb8'} strokeWidth={12} fill="none" strokeLinecap="round" />
        ))}
        {/* waiting chemicals inside the knob */}
        {t < chem &&
          [0, 1, 2].map((i) => (
            <circle key={i} cx={[690, 780, 720][i]} cy={[472, 468, 730][i]} r={20} fill="url(#pVesicle)" stroke={INK} strokeWidth={3} opacity={0.9} />
          ))}
        <Zing t={t} x={z1x} y={z1y} r={66 * (1 + squash * 0.25)} run={t < gap - 0.1 ? 1.3 : t > jump - 0.25 && t < jump + 0.45 ? 0.6 : 0} mood={z1mood as any} lean={t > gap - 0.35 && t < gap + 0.3 ? -22 : 0} trail={t < gap - 0.1 ? 1 : 0} />
        {t > gap - 0.3 && t < gap + 0.5 && [0, 1, 2, 3].map((i) => <Spark key={i} x={z1x + 40 + rnd(i + Math.floor(t * 20)) * 50} y={650 + rnd(i * 3 + Math.floor(t * 20)) * 30} r={14} c="#bfe8ff" />)}
        {t > jump + 0.05 && t < jump + 0.35 && <Bolt t={t} a={[z1x + 50, z1y]} b={[920, z1y - 30]} w={5} />}
        {t > jump + 0.4 && t < jump + 1.2 && [0, 1, 2].map((i) => <Spark key={i} x={z1x + Math.cos(t * 6 + i * 2.1) * 70} y={z1y - 90 + Math.sin(t * 6 + i * 2.1) * 16} r={13} c={BUTTER} />)}
        {boats.map((b, i) => (b.show > 0 ? <Boat key={i} t={t} x={b.x} y={b.y} s={0.85 * b.show} seed={i} row={b.x < 1085 ? 1 : 0} cargo={i === 1 ? 'm' : undefined} /> : null))}
        {/* the new spark is born on the other side */}
        {t > born - 0.1 && t < born + 0.4 && <Glow x={1290} y={600} r={360 * (1 - (t - born + 0.1) * 2)} c="#bfe8ff" />}
        {t > born && <Zing t={t} x={mix(1290, 2200, pr(t, born + 0.35, LE(3) + 0.9, ei))} y={600} r={66 * popIn(t, born, 0.4)} run={t > born + 0.35 ? 1.3 : 0} mood={t < born + 0.35 ? 'shock' : 'go'} trail={t > born + 0.4 ? 1 : 0} />}
        {/* glass on top */}
        <path d="M-700 506L560 506C640 506 650 452 722 452" stroke="#ffffff" strokeWidth={12} fill="none" opacity={0.75} strokeLinecap="round" />
        <path d="M2700 506L1440 506C1360 506 1350 452 1278 452" stroke="#ffffff" strokeWidth={12} fill="none" opacity={0.75} strokeLinecap="round" />
      </Layer>
      <Point t={t} a={syn - 0.1} b={jump + 1.0} x={pin(v, 1000, 450, 1)[0] * 0 + (960 + (1000 - v.cx) * v.z)} y={540 + (440 - v.cy) * v.z} dx={0} dy={-170} s={56} c="#fff1c4">
        synapse
      </Point>
      <Card t={t} a={chem} b={other + 0.4} x={960} y={150} s={56} c="#ffe4f4">
        chemicals
      </Card>
    </g>
  );
};

/* 4  Up the arm it goes, to the spinal cord ... Whose paratha is it? */
const ARM_PX: P[] = [[878, 440], [752, 472], [640, 428], [540, 366], [460, 330], [392, 326]];
const kpt = (px: number, py: number): P => kat('reach', AX, AY, px, py);
const SPINE_PT = kpt(392, 326);
const S4: React.FC<T> = ({t}) => {
  const cord = wd(4, 'spinal'),
    polite = wd(4, 'polite'),
    wait = wd(4, 'wait'),
    meet = wd(4, 'meeting') - 0.6,
    hot1 = wd(4, 'Is'),
    hot2 = wd(4, 'How'),
    whose = wd(4, 'Whose');
  const dive = cord - 0.05;
  if (t < dive + 0.5) {
    const v = fly(t, [[L(4) - 0.4, 1080, 940, 1.6], [L(4) + 0.6, 940, 900, 1.55], [dive - 0.1, SPINE_PT[0] + 20, SPINE_PT[1], 1.55], [dive + 0.5, SPINE_PT[0], SPINE_PT[1], 1.6]], 0.4);
    const q = pr(t, L(4) - 0.2, dive - 0.1, eio);
    const pts = ARM_PX.map(([x, y]) => kpt(x, y));
    const n = (pts.length - 1) * q,
      k = Math.min(pts.length - 2, Math.floor(n)),
      f = n - k;
    const dot: P = [mix(pts[k][0], pts[k + 1][0], f), mix(pts[k][1], pts[k + 1][1], f)];
    const [ix, iy] = pin(v, SPINE_PT[0], SPINE_PT[1]);
    return (
      <g>
        <Paint />
        <Kitchen
          t={t}
          v={v}
          reach
          front={
            <g>
              <Paratha x={ON_PAN[0]} y={ON_PAN[1]} r={95} tilt={0.2} />
              <path d={'M' + pts.slice(0, k + 1).map((p) => p.join(',')).join('L') + `L${dot[0]},${dot[1]}`} stroke="#7cc4ff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
              {/* the backbone, seen through the hoodie */}
              {[0, 1, 2, 3, 4].map((i) => {
                const [x, y] = kpt(420 - i * 18, 250 + i * 34);
                return <rect key={i} x={x - 10} y={y - 6} width={20} height={12} rx={5} fill="#fffaf0" stroke="#4f7fb8" strokeWidth={3} opacity={pr(t, L(4) + 0.4, L(4) + 0.9)} />;
              })}
              <Zing t={t} x={dot[0]} y={dot[1] - 10} r={20} run={1.2} dir={-1} trail={1} />
            </g>
          }
        >
          <Kid t={t} id="reach" x={AX} y={AY} gh={KG} mood="sly" lx={0.9} ly={0.7} />
        </Kitchen>
        <TimeSign t={t} a={L(4) - 0.3} b={dive + 0.4} k="pause" />
        <Point t={t} a={cord - 0.7} b={dive + 0.1} x={pin(v, SPINE_PT[0], SPINE_PT[1])[0]} y={pin(v, SPINE_PT[0], SPINE_PT[1])[1]} dx={-120} dy={-230} s={50}>
          spinal cord
        </Point>
        <Iris id="i4" x={ix} y={iy} p={pr(t, dive, dive + 0.5, ei)}>
          <SpineDesk t={t} v={fly(t, [[dive, 900, 820, 1.6], [dive + 0.8, 960, 760, 1.35]])} zx={-100} zmood="go" />
        </Iris>
      </g>
    );
  }
  /* the tower: the polite way up to the brain is a very slow lift */
  const v = fly(t, [[dive + 0.5, 900, 760, 1.38], [polite, 860, 780, 1.48], [polite + 1.0, 780, 760, 1.5], [wait + 0.3, 790, 740, 1.45], [meet + 0.2, 1000, 560, 1.02], [LE(4) + 0.8, 1000, 560, 1.04]]);
  const zx = kf(t, [[dive + 0.5, 600], [polite - 0.2, 860], [polite + 0.7, 790], [LE(4) + 2, 790]]);
  const floorN = 1 + Math.floor(pr(t, polite + 1.1, LE(4) + 1, lin) * 3);
  const bub = pr(t, meet, meet + 0.45);
  const [bx, by] = pin(v, zx, 840);
  return (
    <g>
      <Paint />
      <SpineDesk
        t={t}
        v={v}
        zx={zx}
        zmood={t > wait ? 'push' : 'go'}
        tap={t > wait}
        extra={
          <g>
            <LiftShaft t={t} floor={floorN} light={t > polite + 0.7 ? 1 : 0} />
            {/* a cobweb grows on the lift while it waits */}
            <g opacity={pr(t, wait, wait + 1.4)} stroke="#ffffff" strokeWidth={2.4} fill="none">
              <path d="M654 700L720 760M654 700L690 790M654 700L740 720M668 736Q690 726 708 732M676 766Q706 748 724 752" />
            </g>
          </g>
        }
      />
      <Card t={t} a={polite + 0.6} b={meet} x={pin(v, LIFT_X, 520)[0]} y={pin(v, LIFT_X, 520)[1]} s={44} c="#e9fff6">
        up to the brain
      </Card>
      {/* the meeting it would have to wait for */}
      <Bubble t={t} x={760} y={430} w={1180} h={700} p={bub * (1 - pr(t, LE(4) + 0.5, LE(4) + 0.75))} from={[bx - 30, by - 120]} id="bub4">
        <Meeting t={t} hot1={hot1} hot2={hot2} whose={whose} />
      </Bubble>
    </g>
  );
};
/* the Guard at his desk in the tower, and the spark that has arrived */
const SpineDesk: React.FC<{t: number; v: View; zx: number; zmood?: any; tap?: boolean; extra?: any; guard?: any; lever?: number}> = ({t, v, zx, zmood = 'go', tap, extra, guard, lever}) => (
  <Spine
    t={t}
    v={v}
    children={
      <g>
        {extra}
        {guard ?? <Bean t={t} x={GD[0]} y={GD[1]} s={GS} mood="alert" lx={zx < GD[0] ? -0.6 : 0.6} ly={0.3} ra={60} la={80} />}
        <Shadow x={zx} y={902} w={44} o={0.2} />
      </g>
    }
    front={
      <g>
        {lever !== undefined && <Lever x={1080} y={834} s={0.5} on={lever} />}
        <Zing t={t} x={zx} y={872} r={30} run={tap ? 0 : zx > 1430 || zx < 0 ? 0 : 1.2} mood={zmood} lean={tap ? Math.sin(t * 12) * 5 : 0} />
        {tap && <ellipse cx={zx + 18} cy={903} rx={10} ry={4} fill={INK} opacity={0.3 * Math.abs(Math.sin(t * 12))} />}
      </g>
    }
  />
);
/* inside the thought bubble: the brain would hold a meeting */
const Meeting: React.FC<{t: number; hot1: number; hot2: number; whose: number}> = ({t, hot1, hot2, whose}) => (
  <g>
    <Pic id="office" x={130} y={60} w={1260} />
    <rect x={130} y={60} width={1260} height={760} fill="#fff8ec" opacity={0.25} />
    {/* an easel with charts */}
    <g transform="translate(560 470)" strokeLinejoin="round">
      <path d="M-120 230L-60 -40M120 230L60 -40M0 240V-40" stroke="#a8683a" strokeWidth={12} strokeLinecap="round" />
      <rect x={-200} y={-250} width={400} height={300} rx={12} fill="#fffaf0" stroke={INK} strokeWidth={7} />
      {t > hot1 && t < hot2 && (
        <g transform={`scale(${popIn(t, hot1)})`}>
          <rect x={-22} y={-220} width={44} height={200} rx={22} fill="#fff" stroke={INK} strokeWidth={6} />
          <rect x={-12} y={-210 + 180 * (1 - pr(t, hot1, hot1 + 0.6))} width={24} height={180 * pr(t, hot1, hot1 + 0.6)} rx={10} fill="#ff5a3a" />
          <circle cx={0} cy={-10} r={36} fill="#ff5a3a" stroke={INK} strokeWidth={6} />
          <Txt x={110} y={-90} s={80} c={CORAL}>
            ?
          </Txt>
        </g>
      )}
      {t > hot2 && t < whose && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={-150 + i * 80} y={20 - 50 * (i + 1) * pr(t, hot2 + i * 0.1, hot2 + i * 0.1 + 0.3, back)} width={56} height={50 * (i + 1) * pr(t, hot2 + i * 0.1, hot2 + i * 0.1 + 0.3, back)} fill={[MINT, BUTTER, CORAL, '#ff5a3a'][i]} stroke={INK} strokeWidth={5} />
          ))}
        </g>
      )}
      {t > whose && (
        <g transform={`scale(${popIn(t, whose)})`}>
          <Paratha x={-40} y={-100} r={110} tilt={0.9} />
          <Txt x={120} y={-50} s={140} c={CORAL}>
            ?
          </Txt>
        </g>
      )}
    </g>
    {/* the board around the table */}
    <Brain t={t} x={1030} y={790} s={1.05} mood={t > whose ? 'think' : 'calm'} la={t > whose ? -60 : -10} ra={t > whose ? -70 : 80} lx={-0.7} ly={-0.2} holdL={<path d="M0 0L-170 -50" stroke="#a8683a" strokeWidth={10} strokeLinecap="round" />} />
    <Sparks t={t} n={5} x={300} y={150} w={900} h={300} c="#fff6c8" r={12} />
  </g>
);

/* 5  But thinking takes time, and skin is burning ... and comes straight back down. */
const S5: React.FC<T> = ({t}) => {
  const burn = wd(5, 'skin'),
    noWait = wd(5, 'not') - 0.3,
    slam = wd(5, 'Right'),
    cross = wd(5, 'crosses'),
    relay = wd(5, 'relay'),
    down = wd(5, 'comes');
  const wide = slam + 0.75;
  if (t < wide) {
    const v = knock(fly(t, [[L(5) - 0.4, 940, 720, 2.1], [burn, 920, 720, 2.2], [noWait, 960, 700, 2.7], [slam - 0.05, 990, 720, 2.8], [slam + 0.2, 1000, 740, 2.1], [wide, 1000, 740, 2.05]]), t, slam, 30, 0.6);
    const red = pr(t, L(5) - 0.3, slam, lin) * 0.85;
    const lev = pr(t, slam - 0.12, slam, ei);
    return (
      <g>
        <Paint />
        <GuardClose
          t={t}
          v={v}
          lever={lev}
          mood={t > noWait ? 'alert' : 'calm'}
          lx={t > noWait ? 0.8 : -0.3}
          ly={t > noWait ? 0.3 : -0.5}
          ra={kf(t, [[noWait, 70], [slam - 0.15, -30], [slam, 30]])}
          la={t < slam ? -40 : 70}
          holdL={t < slam ? <g transform="rotate(-8)"><Stopwatch t={t} x={-30} y={-110} r={95} p={red} red={red} /></g> : null}
        >
          <Poof t={t} a={slam} x={1260} y={960} r={190} n={12} c="#ffffff" />
          {[0, 1, 2].map((i) => {
            const d = t - slam;
            if (d < 0 || d > 1.2) return null;
            return <Memo key={i} x={1160 + i * 60 + d * (150 + i * 80) * (i % 2 ? 1 : -1)} y={840 - d * 400 + d * d * 500} s={0.5} a={d * 300 * (i - 1)} />;
          })}
        </GuardClose>
        <Inset t={t} a={burn - 0.1} b={slam - 0.1} x={1520} y={330} r={190} id="in5">
          <Pic id="skinland" x={-1383} y={-586} w={1600} />
          <Glow x={-4} y={-10} r={200} c="#ff5a3a" o={0.7 + 0.25 * sn(t, 0.3)} />
          <Heat t={t} x={0} y={-60} w={260} n={4} o={0.9} h={-120} />
        </Inset>
        {t > slam && <Burst t={t} a={slam} b={wide} x={1500} y={260} s={0.7} c="#e9fff6">CLUNK</Burst>}
      </g>
    );
  }
  /* the relay bridge comes down; the signal crosses and goes straight back down */
  const v = fly(t, [[wide, 820, 620, 1.12], [cross, 900, 640, 1.08], [relay + 0.3, 1100, 660, 1.1], [down, 1300, 680, 1.18], [LE(5) + 0.8, 1450, 900, 1.35]]);
  const br = pr(t, wide - 0.1, cross - 0.1, back);
  const zx = kf(t, [[wide, 470], [cross, 560], [down - 0.15, 1530], [LE(5) + 2, 1530]]);
  const zy = t < down - 0.15 ? 712 : kf(t, [[down - 0.15, 712], [down + 0.1, 660], [down + 0.8, 1300]], ei);
  return (
    <g>
      <Paint />
      <Place id="spine" v={v} d={0.5} />
      <Layer v={v}>
        {/* the way in (sensory) and the way out (motor) */}
        <path d="M-200 200C200 220 300 520 360 760" stroke="#4f7fb8" strokeWidth={96} fill="none" strokeLinecap="round" />
        <path d="M-200 200C200 220 300 520 360 760" stroke="#dff3ff" strokeWidth={80} fill="none" strokeLinecap="round" />
        <path d="M1580 760V1500" stroke="#4f7fb8" strokeWidth={110} />
        <path d="M1580 760V1500" stroke="#ffe0d6" strokeWidth={92} />
        {[180, 1280].map((x, i) => (
          <g key={i}>
            <path d={`M${x + 150} 820V1300H${x + 310}V820Z`} fill="#efe4cf" stroke={INK} strokeWidth={6} />
            <path d={`M${x + 200} 830V1300`} stroke="#fffaf0" strokeWidth={14} />
            <path d={`M${x + 270} 830V1300`} stroke="#7cc4ff" strokeWidth={10} opacity={0.6} />
            <path d={`M${x} 760H${x + 460}L${x + 420} 830H${x + 40}Z`} fill="#efe4cf" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <rect x={x} y={744} width={460} height={24} rx={12} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          </g>
        ))}
        <path d="M1530 760a50 22 0 0 1 100 0" fill="#ffb3a6" stroke={INK} strokeWidth={5} />
        {/* the relay neuron: a bridge that swings down */}
        <g transform={`translate(640 756) rotate(${mix(-90, 0, br)})`}>
          <rect x={0} y={-18} width={640} height={36} rx={18} fill="#fff1c4" stroke={INK} strokeWidth={6} />
          <rect x={10} y={-10} width={620} height={10} rx={5} fill="#fff" opacity={0.8} />
          {t > cross &&
            [0, 1, 2, 3, 4].map((i) => {
              const q = ((t - cross) * 1.4 + i / 5) % 1;
              return <circle key={i} cx={q * 640} cy={0} r={8} fill="#7cc4ff" opacity={Math.sin(q * Math.PI)} />;
            })}
        </g>
        <Poof t={t} a={cross - 0.1} x={1280} y={760} r={120} n={8} c="#ffffff" />
        <Zing t={t} x={zx} y={zy} r={54} run={t > cross && t < down - 0.15 ? 1.4 : 0.15} mood={t > down ? 'happy' : 'go'} trail={t > cross ? 1 : 0} />
        {t > down && <path d="M1580 760V1500" stroke="#fff" strokeWidth={12} opacity={0.6} transform="translate(-30 0)" />}
      </Layer>
      <Point t={t} a={relay - 0.15} b={down + 0.3} x={960 + (960 - v.cx) * v.z} y={540 + (746 - v.cy) * v.z} dx={-40} dy={-230} s={52} c="#fff1c4">
        relay neuron
      </Point>
    </g>
  );
};

/* 6  A motor neuron delivers one word to the muscle. Pull ... That short cut is called a reflex arc. */
const S6: React.FC<T> = ({t}) => {
  const motor = wd(6, 'motor'),
    deliver = wd(6, 'delivers'),
    pull = wd(6, 'Pull'),
    armPull = wd(6, 'arm') + 0.05,
    rec = wd(6, 'Receptor'),
    sens = wd(6, 'Sensory'),
    cord = wd(6, 'Spinal'),
    mot2 = wd(6, 'motor', 2),
    mus = wd(6, 'muscle', 2),
    arc = wd(6, 'reflex');
  const cut1 = armPull - 0.35,
    cut2 = rec - 0.4;
  if (t < cut1) {
    const v = knock(fly(t, [[L(6) - 0.4, 640, 420, 1.3], [deliver, 760, 520, 1.3], [pull - 0.3, 960, 600, 1.15], [cut1, 960, 610, 1.18]]), t, pull, 26);
    const c = pr(t, pull, pull + 0.3, back);
    const zq = pr(t, L(6) - 0.3, L(6) + 0.5, ei);
    const zx = mix(300, 700, zq),
      zy = mix(-60, 400, zq);
    return (
      <g>
        <Paint />
        <Place id="skinland" v={fly(t, [[L(6) - 0.4, 900, 860, 1.4], [cut1, 1000, 880, 1.45]])} d={0.6} />
        <rect width={1920} height={1080} fill="#ffe6e0" opacity={0.25} />
        <Layer v={v}>
          {/* the motor neuron comes down from the spinal cord and ends on the muscle */}
          <path d="M120 -300C200 100 500 260 700 440" stroke="#4f7fb8" strokeWidth={96} fill="none" strokeLinecap="round" />
          <path d="M120 -300C200 100 500 260 700 440" stroke="#ffe0d6" strokeWidth={80} fill="none" strokeLinecap="round" />
          <Muscle t={t} x={1000} y={640} w={1000} c={c} face={t > pull ? 'laugh' : t > deliver ? 'sly' : 'calm'} />
          <Zing t={t} x={zx} y={zy} r={50} run={t < L(6) + 0.5 ? 1 : 0.2} mood={t > pull ? 'happy' : 'go'} />
          {t > deliver && t < pull && (
            <g transform={`translate(${mix(zx + 70, 900, pr(t, deliver + 0.5, pull - 0.1))} ${mix(zy - 40, 520, pr(t, deliver + 0.5, pull - 0.1))}) rotate(${sn(t, 1) * 6}) scale(${popIn(t, deliver)})`}>
              <rect x={-80} y={-44} width={160} height={88} rx={12} fill="#fffaf0" stroke={INK} strokeWidth={6} />
              <text textAnchor="middle" y={18} fontFamily={fontFamily} fontWeight={800} fontSize={52} fill={CORAL}>
                PULL
              </text>
            </g>
          )}
          {t > pull && [0, 1, 2, 3].map((i) => <path key={i} d={`M${1000 + (i < 2 ? -1 : 1) * (430 + (i % 2) * 40)} ${600 + (i % 2) * 70}l${(i < 2 ? -1 : 1) * 60} 0`} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={1 - pr(t, pull + 0.4, pull + 1)} />)}
        </Layer>
        <Point t={t} a={motor} b={pull - 0.2} x={960 + (440 - v.cx) * v.z} y={540 + (300 - v.cy) * v.z} dx={330} dy={-40} s={48} c="#ffe0d6">
          motor neuron
        </Point>
        <Pop t={t} a={pull} b={cut1} x={960} y={200} s={150} c={CORAL} edge="#fff">
          PULL!
        </Pop>
      </g>
    );
  }
  if (t < cut2) {
    /* and the arm pulls: the moment from the start of the film */
    const v = knock(fly(t, [[cut1, 1010, 770, 1.22], [cut2, 1000, 740, 1.12]]), t, armPull, 22);
    const up = t > armPull;
    const q = pr(t, armPull, armPull + 0.7, lin);
    return (
      <g>
        <Paint />
        <Kitchen t={t} v={v} reach={!up} front={<Paratha x={up ? mix(ON_PAN[0], 1250, q) : ON_PAN[0]} y={up ? kf(q, [[0, ON_PAN[1]], [1, 690]], eo) : ON_PAN[1]} r={95} tilt={up ? 0.2 + q * 0.25 : 0.2} a={up ? q * 24 : 0} />}>
          {up ? <Kid t={t} id="jerk" x={740} y={1450} gh={KG} mood="shock" /> : <Kid t={t} id="reach" x={AX} y={AY} gh={KG} mood="sly" lx={0.9} ly={0.7} />}
          {up && [0, 1, 2].map((i) => <path key={i} d={`M${1000 + i * 40} ${720 + i * 50}l40 80`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={1 - q} />)}
        </Kitchen>
        <TimeSign t={t} a={cut1} b={cut2} k="play" />
      </g>
    );
  }
  /* the whole loop, drawn on him */
  /* close on the arm, so that the whole arc can be read */
  const [hx, hy] = kpt(770, 400),
    [ax6, ay6] = kpt(520, 330),
    [mx6, my6] = kpt(600, 360),
    [ox, oy] = kpt(620, 330);
  const v = fly(t, [[cut2, hx, hy, 2.1], [sens, hx, hy - 30, 2.3], [cord, ax6, ay6 - 30, 2.3], [mot2, mx6, my6 - 30, 2.3], [mus, mx6, my6 - 30, 2.3], [mus + 0.5, mx6, my6 - 30, 2.3], [arc - 0.3, ox, oy, 2.1], [LE(6) + 0.8, ox, oy, 2.16]]);
  const P2 = (px: number, py: number) => pin(v, ...kpt(px, py));
  return (
    <g>
      <Paint />
      <Kitchen t={t} v={v} reach front={<Paratha x={ON_PAN[0]} y={ON_PAN[1]} r={95} tilt={0.2} />}>
        <g opacity={0.8}>
          <Kid t={t} id="reach" x={AX} y={AY} gh={KG} mood="calm" lx={0.9} ly={0.7} />
        </g>
      </Kitchen>
      <rect width={1920} height={1080} fill="#e6f4ff" opacity={0.3} />
      <Arc t={t} v={v} rec={rec} sens={sens} cord={cord} mot2={mot2} mus={mus} arc={arc} />
      <TimeSign t={t} a={cut2} b={LE(6) + 1} k="pause" />
      <Point t={t} a={rec} b={sens} x={P2(878, 440)[0]} y={P2(878, 440)[1]} dx={-40} dy={-200} s={50} c="#fff1c4">
        receptor
      </Point>
      <Point t={t} a={sens} b={cord} x={P2(640, 418)[0]} y={P2(640, 418)[1]} dx={340} dy={-190} s={50} c="#d6ecff">
        sensory neuron
      </Point>
      <Point t={t} a={cord} b={mot2} x={P2(392, 326)[0]} y={P2(392, 326)[1]} dx={-60} dy={-230} s={50} c="#e9fff6">
        spinal cord
      </Point>
      <Point t={t} a={mot2} b={mus} x={P2(500, 380)[0]} y={P2(500, 380)[1]} dx={-260} dy={270} s={50} c="#ffe0d6">
        motor neuron
      </Point>
      <Point t={t} a={mus} b={arc - 0.3} x={P2(596, 412)[0]} y={P2(596, 412)[1]} dx={320} dy={-210} s={50} c="#ffd0c8">
        muscle
      </Point>
      <Pop t={t} a={arc} x={960} y={190} s={124} c={GOLD}>
        REFLEX ARC
      </Pop>
    </g>
  );
};
/** the reflex arc as a correct diagram, pinned to Arjun's arm in the kitchen */
const Arc: React.FC<{t: number; v: View; rec: number; sens: number; cord: number; mot2: number; mus: number; arc: number}> = ({t, v, rec, sens, cord, mot2, mus, arc}) => {
  const S = (px: number, py: number) => pin(v, ...kpt(px, py));
  const sensP = [[878, 440], [752, 468], [640, 418], [540, 356], [460, 322], [404, 318]].map(([x, y]) => S(x, y));
  const motP = [[404, 344], [470, 372], [530, 400], [596, 424]].map(([x, y]) => S(x, y));
  const upP = [[392, 312], [420, 250], [470, 200], [540, 160]].map(([x, y]) => S(x, y));
  const d = (pts: P[]) => 'M' + pts.map((p) => p.join(',')).join('L');
  const lenOf = (pts: P[]) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  const sl = lenOf(sensP),
    ml = lenOf(motP),
    ul = lenOf(upP);
  const sp = pr(t, sens - 0.2, sens + 0.6),
    mp = pr(t, mot2 - 0.2, mot2 + 0.6),
    up = pr(t, arc + 0.2, LE(6) + 1.2, lin);
  const gold = pr(t, arc - 0.1, arc + 0.3);
  const [cx, cy] = S(396, 326);
  const z = frameOf(v).z;
  const [mx, my] = S(596, 412);
  const along = (pts: P[], q: number): P => {
    let L0 = lenOf(pts) * q;
    for (let i = 1; i < pts.length; i++) {
      const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (L0 <= l) return [mix(pts[i - 1][0], pts[i][0], L0 / l), mix(pts[i - 1][1], pts[i][1], L0 / l)];
      L0 -= l;
    }
    return pts[pts.length - 1];
  };
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      {/* receptor */}
      {t > rec && <Glow x={sensP[0][0]} y={sensP[0][1]} r={60 * z * popIn(t, rec)} c="#ffd23a" />}
      {/* the message also goes on to the brain, a little later */}
      {up > 0 && <path d={d(upP)} stroke="#ff9cc0" strokeWidth={4 * z} strokeDasharray={`${8 * z} ${8 * z}`} strokeDashoffset={ul * (1 - up)} pathLength={ul} style={{}} opacity={0.95} />}
      {up > 0 && up < 1 && <circle cx={along(upP, up)[0]} cy={along(upP, up)[1]} r={6 * z} fill="#ff9cc0" stroke="none" />}
      <path d={d(sensP)} stroke={gold ? GOLD : '#2f8cff'} strokeWidth={9 * z} strokeDasharray={`${sl} ${sl}`} strokeDashoffset={sl * (1 - sp)} />
      <path d={d(motP)} stroke={gold ? GOLD : '#ff5a3a'} strokeWidth={9 * z} strokeDasharray={`${ml} ${ml}`} strokeDashoffset={ml * (1 - mp)} />
      {/* spinal cord, cut across: grey matter inside, the relay neuron joins in to out */}
      {t > cord - 0.1 && (
        <g transform={`translate(${cx} ${cy}) scale(${z * popIn(t, cord - 0.1)})`}>
          <circle r={20} fill="#fffaf0" stroke="#4f7fb8" strokeWidth={3} />
          <path d="M-12 -8Q0 -2 12 -8Q6 0 12 8Q0 2 -12 8Q-6 0 -12 -8Z" fill="#c9c3d8" stroke="none" />
          <path d="M-9 -6Q0 2 9 6" stroke={gold ? GOLD : '#2fb88c'} strokeWidth={3.2} />
        </g>
      )}
      {/* muscle */}
      {t > mus - 0.1 && <ellipse cx={mx} cy={my} rx={26 * z} ry={12 * z} fill="#ff7a5c" stroke={INK} strokeWidth={2 * z} transform={`rotate(28 ${mx} ${my})`} opacity={popIn(t, mus - 0.1)} />}
      {/* the signal running round the loop */}
      {gold > 0 &&
        [0, 1, 2].map((i) => {
          const q = ((t - arc) * 0.8 + i / 3) % 1;
          const p = q < 0.62 ? along(sensP, q / 0.62) : along(motP, (q - 0.62) / 0.38);
          return <circle key={i} cx={p[0]} cy={p[1]} r={7 * z} fill="#fff" stroke={GOLD} strokeWidth={3} />;
        })}
    </g>
  );
};

/* the Guard close up at his own desk, in front of the tower */
const GuardClose: React.FC<{t: number; v: View; children?: any; lever?: number; mood?: any; la?: number; ra?: number; holdL?: any; holdR?: any; lx?: number; ly?: number; badge?: number}> = ({t, v, children, lever = 0, mood = 'alert', la = 80, ra = 80, holdL, holdR, lx = 0.3, ly = 0, badge = 0}) => (
  <g>
    <Place id="spine" v={v} d={0.35} />
    <rect width={1920} height={1080} fill="#fffaf0" opacity={0.16} />
    <Layer v={v} d={0.45}>
      <Bean t={t} x={880} y={900} s={1.45} mood={mood} lx={lx} ly={ly} la={la} ra={ra} holdL={holdL} holdR={holdR} watch={false} />
      {badge > 0 && (
        <g transform={`translate(880 800) scale(${popIn(t, 0) * badge})`}>
          <path d="M-20 0L-34 70L0 50L34 70L20 0Z" fill={CORAL} stroke={INK} strokeWidth={5} />
          <circle r={40} fill={GOLD} stroke={INK} strokeWidth={6} />
          <Txt x={0} y={16} s={44} c={INK}>
            1
          </Txt>
        </g>
      )}
      <ellipse cx={960} cy={960} rx={560} ry={74} fill="#fffaf0" stroke={INK} strokeWidth={6} />
      <path d="M400 960Q410 1100 480 1240H1440Q1510 1100 1520 960Q960 1052 400 960Z" fill="#efe4cf" stroke={INK} strokeWidth={6} />
      <path d="M480 972Q960 1036 1440 972" stroke="#7cc4ff" strokeWidth={8} fill="none" opacity={0.7} />
      <Lever x={1240} y={968} s={1.2} on={lever} />
      {children}
    </Layer>
  </g>
);
/* the glass lift shaft that goes up from the Guard's platform to the brain */
const LIFT_X = 700;
const LiftShaft: React.FC<{t: number; floor?: number; light?: number}> = ({t, floor = 1, light = 0}) => (
  <g strokeLinejoin="round">
    <rect x={LIFT_X - 46} y={-200} width={92} height={1104} rx={20} fill="#dff3ff" opacity={0.45} stroke="#4f7fb8" strokeWidth={5} />
    <rect x={LIFT_X - 34} y={-200} width={12} height={1100} fill="#fff" opacity={0.7} />
    <g transform={`translate(${LIFT_X} 640)`}>
      <rect x={-76} y={-34} width={180} height={58} rx={12} fill="#1f2a4a" stroke={INK} strokeWidth={5} />
      <path d="M-46 8L-32 -18L-18 8Z" fill={MINT} />
      <text x={22} y={10} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={MINT}>
        {`${floor}`}
      </text>
      <text x={46} y={10} fontFamily={fontFamily} fontWeight={800} fontSize={24} fill="#9fb3d8">
        /99
      </text>
    </g>
    <circle cx={LIFT_X + 62} cy={846} r={11} fill={light ? BUTTER : '#fffaf0'} stroke={INK} strokeWidth={4} />
  </g>
);

/* 7  But all of this is over in a fraction of a second ... And then it says, I meant to do that. */
const S7: React.FC<T> = ({t}) => {
  const frac = wd(7, 'fraction'),
    now = wd(7, 'Only'),
    arrive = wd(7, 'arrive'),
    reads = wd(7, 'reads'),
    ouch = wd(7, 'ouch'),
    meant = wd(7, 'meant'),
    stampAt = wd(7, 'do') + 0.05;
  const up = now + 0.4,
    office = arrive - 0.12;
  if (t < up) {
    const v = fly(t, [[L(7) - 0.4, 960, 760, 2.3], [frac, 900, 740, 2.5], [now, 940, 760, 2.3], [up, 980, 700, 2.4]]);
    const red = pr(t, L(7), frac + 0.4) * 0.06;
    const toss = pr(t, now, up, ei);
    return (
      <g>
        <Paint />
        <GuardClose
          t={t}
          v={v}
          mood={t > now ? 'proud' : 'wink'}
          lx={-0.2}
          ly={-0.4}
          la={-50}
          holdL={<g transform="rotate(10)"><Stopwatch t={t} x={-40} y={-120} r={100} p={red} red={red} /></g>}
          ra={t > now ? kf(t, [[now, 40], [up, -80]]) : 40}
          holdR={t > now - 0.6 ? <g transform={`translate(0 ${-toss * 900})`}><Capsule x={0} y={-30} s={1.6} a={toss * 200} /></g> : null}
        />
        <Card t={t} a={frac + 0.3} b={up} x={1380} y={240} s={60} c="#e9fff6">
          under half a second
        </Card>
      </g>
    );
  }
  if (t < office) {
    /* the report rides up the shaft, floor after floor */
    const v = fly(t, [[up, 960, 860, 1.35], [office, 960, 240, 1.35]], 0);
    return (
      <g>
        <Paint />
        <Place id="spine" v={v} d={1} />
        <Layer v={{cx: 960, cy: 540, z: 1}}>
          <rect x={900} y={-100} width={120} height={1300} rx={30} fill="#dff3ff" opacity={0.55} stroke="#4f7fb8" strokeWidth={6} />
          <Capsule x={960} y={560} s={2.2} />
          <Streaks t={t} n={14} v={5000} c="#ffffff" o={0.6} />
        </Layer>
      </g>
    );
  }
  const v = knock(knock(fly(t, [[office, 820, 640, 1.3], [reads - 0.2, 700, 660, 1.45], [ouch, 640, 640, 1.42], [meant - 0.3, 700, 680, 1.5], [stampAt + 0.4, 720, 690, 1.45], [LE(7) + 0.8, 720, 690, 1.5]]), t, ouch, 22), t, stampAt, 26);
  const awake = t > arrive + 0.25;
  const capQ = pr(t, arrive - 0.05, arrive + 0.45, lin);
  const hop = t > ouch && t < ouch + 0.8 ? Math.sin(((t - ouch) / 0.8) * Math.PI) * 70 : 0;
  const mood = !awake ? 'sleep' : t < reads ? 'shock' : t < ouch ? 'read' : t < wd(7, 'then') ? 'ouch' : t < meant ? 'calm' : 'proud';
  const holding = awake && t < stampAt - 0.6;
  const stampUp = t > wd(7, 'then') && t < stampAt;
  const ra = holding ? 20 : stampUp ? kf(t, [[wd(7, 'then'), 20], [meant, -60], [stampAt - 0.1, -60], [stampAt, 62]]) : t > stampAt ? 62 : 95;
  return (
    <g>
      <Paint />
      <Office
        t={t}
        v={v}
        children={
          <g>
            {t < arrive + 0.9 && <Newspaper x={BR[0] - 4 + (awake ? (t - arrive - 0.25) * 600 : 0)} y={BR[1] - 262 * BS - (awake ? (t - arrive - 0.25) * 900 : 0)} s={BS} a={-6 + (awake ? (t - arrive) * 500 : 0)} />}
            <Brain
              t={t}
              x={BR[0]}
              y={BR[1] - hop}
              s={BS}
              mood={mood as any}
              squash={t > ouch && t < ouch + 0.15 ? 1 : 0}
              la={t > ouch && t < wd(7, 'then') ? -60 : 95}
              ra={ra}
              lx={0.4}
              ly={0.3}
              holdR={holding ? <Memo x={30} y={-40} s={0.55} a={-8} /> : stampUp || t > stampAt ? <g transform={`rotate(${-ra * 0.3})`}><Stamp s={0.8} /></g> : null}
            />
          </g>
        }
        front={
          <g>
            <TubeEnd t={t} x={1000} y={742} />
            {capQ > 0 && capQ < 1 && <Capsule x={mix(1000, 840, capQ)} y={742 - Math.sin(capQ * Math.PI) * 120 + 30} a={capQ * 300} />}
            {t > arrive + 0.45 && t < stampAt + 3 && <Capsule x={880} y={768} a={90} />}
            {t > stampAt - 0.6 && <Memo x={728} y={776} s={0.6} a={-6} stamp={pr(t, stampAt, stampAt + 0.25)} />}
            <BigButton t={t} />
            <NamePlate t={t} />
          </g>
        }
      />
      <Burst t={t} a={ouch} b={wd(7, 'then') + 0.1} x={1240} y={300} s={1.0}>
        OUCH!
      </Burst>
      {t > stampAt && <Sparks t={t} n={6} x={600} y={500} w={400} h={200} c="#fff6c8" r={16} />}
    </g>
  );
};

/* 8  So that is why the pain comes just after your hand has moved ... The boss gets a report. */
const S8: React.FC<T> = ({t}) => {
  const move = wd(8, 'just') - 0.1,
    felt = wd(8, 'moved') + 0.1,
    guard = wd(8, 'guard') - 0.25,
    boss = wd(8, 'boss') - 0.25;
  if (t < guard) {
    const v = fly(t, [[L(8) - 0.4, 980, 700, 1.15], [move, 960, 720, 1.2], [felt, 940, 700, 1.22], [guard, 940, 700, 1.24]]);
    const jerk = t > move;
    const path = [[878, 440], [752, 470], [640, 425], [520, 350], [430, 310], [440, 250], [520, 170]].map(([x, y]) => kpt(x, y));
    const q = pr(t, move, felt, lin);
    const n = (path.length - 1) * q,
      k = Math.min(path.length - 2, Math.floor(n)),
      f = n - k;
    const dot: P = [mix(path[k][0], path[k + 1][0], f), mix(path[k][1], path[k + 1][1], f)];
    const clock = (x: number, stop: number, c: string, label: string) => {
      const p = (Math.min(t, stop) - (L(8) - 0.2)) * 0.25;
      const done = t > stop;
      return (
        <g transform={`translate(${x} 250) scale(${popIn(t, L(8) - 0.2)})`}>
          {done && <circle r={150 + 20 * Math.max(0, 1 - (t - stop) * 3)} fill={c} opacity={0.35} />}
          <Stopwatch t={t} x={0} y={0} r={110} p={p} red={done ? p : 0} />
          <Tag t={t} a={L(8)} x={0} y={175} s={40} c={done ? c : '#3a3f6b'}>
            {label}
          </Tag>
        </g>
      );
    };
    return (
      <g>
        <Paint />
        <Kitchen t={t} v={v} reach={!jerk} front={<Paratha x={jerk ? 1250 : ON_PAN[0]} y={jerk ? mix(ON_PAN[1], 700, pr(t, move, guard)) : ON_PAN[1]} r={95} tilt={0.25} a={jerk ? (t - move) * 30 : 0} />}>
          {t > felt - 0.25 ? <Kid t={t} id="shake" x={800} y={1420} gh={KG} mood="worry" a={sn(t, 0.3) * 3} /> : jerk ? <Kid t={t} id="jerk" x={740} y={1450 - 10 * pr(t, move, move + 1)} gh={KG} mood="shock" lx={0.5} ly={-0.6} /> : <Kid t={t} id="reach" x={AX} y={AY} gh={KG} mood="sly" lx={0.9} ly={0.7} />}
          {jerk && t < felt + 0.2 && <circle cx={dot[0]} cy={dot[1]} r={14} fill="#ff5a3a" stroke="#fff" strokeWidth={4} />}
          {t > felt && [0, 1, 2].map((i) => <Spark key={i} x={620 + Math.cos(t * 5 + i * 2.1) * 60} y={640 + Math.sin(t * 5 + i * 2.1) * 30} r={16} c="#ff8a6a" />)}
        </Kitchen>
        <rect width={1920} height={1080} fill="#cfe9ff" opacity={0.14} />
        {clock(330, move + 0.05, MINT, 'hand moves')}
        {clock(1590, felt, CORAL, 'pain felt')}
        <TimeSign t={t} a={L(8) - 0.3} b={guard} k="slow" />
      </g>
    );
  }
  if (t < boss) {
    const v = knock(fly(t, [[guard, 960, 790, 1.45], [boss, 980, 780, 1.55]]), t, guard + 0.3, 16);
    return (
      <g>
        <Paint />
        <SpineDesk
          t={t}
          v={v}
          zx={-200}
          lever={pr(t, guard + 0.18, guard + 0.3, ei)}
          guard={
            <g>
              <Bean t={t} x={GD[0]} y={GD[1]} s={GS} mood="proud" lx={0.4} ly={-0.2} ra={kf(t, [[guard, -40], [guard + 0.3, 40]])} la={-50} />
              <g transform={`translate(${GD[0] + 70} ${GD[1] - 250}) scale(${popIn(t, guard + 0.4) * 0.8})`}>
                <circle r={40} fill={GOLD} stroke={INK} strokeWidth={6} />
                <Txt x={0} y={16} s={44} c={INK}>
                  1
                </Txt>
              </g>
            </g>
          }
        />
        <Poof t={t} a={guard + 0.3} x={1080 * 1 + 0} y={700} r={90} n={8} c="#ffffff" />
      </g>
    );
  }
  const v = fly(t, [[boss, 760, 640, 1.35], [LE(8) + 0.8, 700, 660, 1.45]]);
  const arr = boss + 0.35;
  const q = pr(t, arr, arr + 0.5, lin);
  return (
    <g>
      <Paint />
      <Office
        t={t}
        v={v}
        children={<Brain t={t} x={BR[0]} y={BR[1]} s={BS} mood={t > arr + 0.5 ? 'read' : 'calm'} la={95} ra={t > arr + 0.5 ? 20 : 95} lx={0.6} ly={0.2} holdR={t > arr + 0.5 ? <Memo x={30} y={-40} s={0.55} a={-8} title="REPORT" /> : null} />}
        front={
          <g>
            <TubeEnd t={t} x={1000} y={742} />
            {q > 0 && q < 1 && <Capsule x={mix(1000, 820, q)} y={742 - Math.sin(q * Math.PI) * 140 + 20} a={q * 280} />}
            <BigButton t={t} />
            <NamePlate t={t} />
            <g transform={`translate(370 640) scale(${popIn(t, arr + 0.7) * 0.8})`}>
              <circle r={40} fill="#dfe6f0" stroke={INK} strokeWidth={6} />
              <Txt x={0} y={16} s={44} c={INK}>
                2
              </Txt>
            </g>
          </g>
        }
      />
    </g>
  );
};

/* a fly that buzzes about */
const Fly: React.FC<{t: number; x: number; y: number; s?: number; dizzy?: boolean; a?: number}> = ({t, x, y, s = 1, dizzy, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <ellipse key={d} cx={d * 14} cy={-22} rx={16} ry={26 * Math.abs(Math.sin(t * 40 + d))} fill="#eaf6ff" opacity={0.8} stroke={INK} strokeWidth={2.5} transform={`rotate(${d * 30} ${d * 14} -22)`} />
    ))}
    <ellipse cx={0} cy={0} rx={22} ry={17} fill="#3a3f6b" stroke={INK} strokeWidth={4} />
    {[-1, 1].map((d) => (
      <g key={d}>
        <circle cx={d * 9} cy={-4} r={8} fill="#fff" stroke={INK} strokeWidth={2.5} />
        {dizzy ? <path d={`M${d * 9 - 4} -8l8 8M${d * 9 + 4} -8l-8 8`} stroke={INK} strokeWidth={2.5} /> : <circle cx={d * 9 + 2} cy={-3} r={3.6} fill={INK} />}
      </g>
    ))}
    {dizzy && [0, 1, 2].map((i) => <Spark key={i} x={Math.cos(t * 7 + i * 2.1) * 40} y={-46 + Math.sin(t * 7 + i * 2.1) * 10} r={9} c={BUTTER} />)}
  </g>
);

/* 9  You are full of these short cuts. Something flies at your eye? You blink ... Nobody asks you. */
const CABLES: P[] = [[150, 260], [430, 300], [640, 230], [850, 300], [1130, 220], [1250, 300], [1690, 240], [170, 520], [1210, 560], [1750, 520], [480, 560], [860, 560]];
const S9: React.FC<T> = ({t}) => {
  const flies = wd(9, 'Something'),
    blinkAt = wd(9, 'blink'),
    doctor = wd(9, 'doctor'),
    taps = wd(9, 'taps'),
    kicks = wd(9, 'kicks'),
    nobody = wd(9, 'Nobody');
  if (t < flies - 0.2) {
    const v = fly(t, [[L(9) - 0.4, 960, 560, 1.02], [flies, 960, 540, 1.12]]);
    return (
      <g>
        <Paint />
        <Spine
          t={t}
          v={v}
          children={
            <g>
              <Bean t={t} x={GD[0]} y={GD[1]} s={GS} mood="happy" ra={-60} la={-60} />
              {CABLES.map(([x, y], i) => {
                const a0 = L(9) - 0.3 + i * 0.13;
                const q = ((t - a0) * 0.9) % 1;
                if (t < a0) return null;
                const [x2, y2] = CABLES[(i + 1) % CABLES.length];
                const mx = (x + (x + 140)) / 2,
                  bx = x + 140;
                const path = `M${x} ${y - 60}Q${x + 20} ${y + 120} ${mx} ${y + 120}Q${bx - 20} ${y + 120} ${bx} ${y - 60}`;
                const tq = Math.min(1, q * 1.5);
                const px = q < 0.5 ? mix(x, mx, q * 2) : mix(mx, bx, q * 2 - 1),
                  py = q < 0.5 ? mix(y - 60, y + 120, Math.sin(q * Math.PI)) : mix(y + 120, y - 60, (q - 0.5) * 2);
                return (
                  <g key={i}>
                    <path d={path} stroke="#ffffff" strokeWidth={18} fill="none" opacity={0.55} strokeLinecap="round" />
                    <path d={path} stroke="#7cc4ff" strokeWidth={10} fill="none" opacity={0.8} strokeLinecap="round" />
                    <Glow x={px} y={py} r={70} c="#9fe0ff" o={1} />
                    <circle cx={px} cy={py} r={14} fill="#ffffff" stroke="#2f8cff" strokeWidth={5} />
                  </g>
                );
              })}
            </g>
          }
        />
        <Card t={t} a={wd(9, 'short') - 0.2} b={flies} x={960} y={150} s={58} c="#e9fff6">
          short cuts everywhere
        </Card>
      </g>
    );
  }
  if (t < doctor - 0.1) {
    /* close on his face: the fly, the blink */
    const v = fly(t, [[flies - 0.2, 800, 600, 1.3], [blinkAt, 760, 610, 1.45], [doctor, 780, 600, 1.42]]);
    const shut = t > blinkAt - 0.06 && t < blinkAt + 0.25 ? 1 : 0;
    const hit = blinkAt + 0.02;
    const fx = t < hit ? kf(t, [[flies - 0.2, 1700], [flies + 0.5, 1300], [hit, 770]]) : mix(770, 1180, pr(t, hit, doctor, eo)),
      fy = t < hit ? kf(t, [[flies - 0.2, 300], [flies + 0.5, 520], [flies + 0.8, 420], [hit, 636]]) + (t < hit - 0.3 ? sn(t, 0.25) * 20 : 0) : mix(636, 900, pr(t, hit, doctor, ei));
    return (
      <g>
        <Paint />
        <Place id="basin" v={v} d={1}>
          <Kid t={t} id="puzzled" x={700} y={1700} gh={1301} mood={t > hit ? 'shock' : 'calm'} lx={t < hit ? 0.8 : 0.5} ly={t < hit ? -0.1 : 0.4} shut={shut} a={t > hit && t < hit + 0.3 ? -2 : 0} />
          <Fly t={t} x={fx} y={fy} s={1.2} dizzy={t > hit} a={t > hit ? (t - hit) * 400 : 0} />
          {t > hit && t < hit + 0.4 && <Poof t={t} a={hit} x={780} y={630} r={60} n={6} c="#ffffff" />}
        </Place>
      </g>
    );
  }
  /* the knee */
  const v = knock(fly(t, [[doctor - 0.1, 820, 670, 1.12], [taps, 800, 655, 1.15], [kicks, 800, 690, 1.15], [nobody, 980, 720, 1.08], [LE(9) + 0.8, 1060, 720, 1.1]]), t, kicks, 20);
  const kicked = t > kicks;
  const hq = pr(t, kicks, kicks + 1.2, lin);
  const hx = kicked ? mix(640, -120, hq) : kf(t, [[doctor - 0.1, 160], [taps - 0.25, 640], [taps, 690]]),
    hy = kicked ? 850 - Math.sin(hq * Math.PI) * 600 - hq * 200 : 860 - Math.abs(Math.sin((t - doctor) * 9)) * (t < taps - 0.25 ? 60 : 0);
  const swing = !kicked && t > taps - 0.15 ? kf(t, [[taps - 0.15, -30], [taps, 40], [taps + 0.2, -10], [kicks - 0.1, -10], [kicks, 30]]) : kicked ? (t - kicks) * 900 : 0;
  const peek = pr(t, nobody - 0.3, nobody + 0.2, back);
  return (
    <g>
      <Paint />
      <Place id="basin" v={v} d={1}>
        {kicked ? <Kid t={t} id="shake" x={802} y={1110} gh={900} mood="laugh" a={sn(t, 0.6) * 2} /> : <Kid t={t} id="puzzled" x={700} y={1110} gh={900} mood={t > taps ? 'shock' : 'calm'} lx={-0.5} ly={0.8} />}
        <Hammer t={t} x={hx} y={hy} a={swing} s={0.75} dizzy={kicked ? 1 : 0} />
        {kicked && t < kicks + 0.4 && <Poof t={t} a={kicks} x={600} y={900} r={90} n={8} c="#ffffff" />}
        {!kicked && t > taps && t < taps + 0.3 && [0, 1, 2].map((i) => <path key={i} d={`M${700 + Math.cos(i * 1.2 - 2) * 40} ${870 + Math.sin(i * 1.2 - 2) * 40}l${Math.cos(i * 1.2 - 2) * 30} ${Math.sin(i * 1.2 - 2) * 30}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
        <g transform={`translate(${1500} ${mix(1500, 1170, peek)})`}>
          <Brain t={t} x={0} y={0} s={0.95} mood="sweat" la={95} ra={-70} lx={-0.8} ly={0} legs={false} />
        </g>
      </Place>
      <Pop t={t} a={kicks + 0.05} b={nobody} x={1280} y={260} s={96} c={MINT}>
        kick!
      </Pop>
    </g>
  );
};

/* 10  But not everything fast is a reflex. A batter facing a quick ball looks, judges, and chooses ... years of practice. */
const BX = 1220,
  BY = 1075,
  BG = 560; // Arjun at the crease
const S10: React.FC<T> = ({t}) => {
  const reflex = wd(10, 'reflex'),
    quick = wd(10, 'quick'),
    looks = wd(10, 'looks'),
    judges = wd(10, 'judges'),
    chooses = wd(10, 'chooses'),
    fore = wd(10, 'forebrain'),
    years = wd(10, 'years');
  const hit = chooses + 0.45;
  const toOffice = fore - 0.55;
  if (t < toOffice) {
    const v = knock(fly(t, [[L(10) - 0.4, 960, 560, 1.04], [reflex + 0.4, 1000, 640, 1.12], [quick, 1060, 760, 1.32], [looks, 1050, 820, 1.5], [hit, 1060, 840, 1.55], [toOffice, 900, 640, 1.15]]), t, hit, 16);
    const bq = t < quick - 0.2 ? -1 : kf(t, [[quick - 0.2, 0], [looks, 0.33], [chooses + 0.15, 0.5], [hit, 1]], lin);
    const pre = (q: number): P => (q < 0.7 ? [mix(960, 1010, q / 0.7), mix(690, 905, (q / 0.7) ** 1.6)] : [mix(1010, 1062, (q - 0.7) / 0.3), mix(905, 862, (q - 0.7) / 0.3)]);
    const fq = pr(t, hit, toOffice, eo);
    const ball: P = t < hit ? pre(Math.max(0, bq)) : [mix(1062, 260, fq), mix(862, 180, fq) - Math.sin(fq * Math.PI) * 180];
    const br = t < hit ? mix(5, 15, Math.max(0, bq)) : mix(15, 9, fq);
    const slow = pr(t, looks - 0.2, looks + 0.2) * (1 - pr(t, chooses + 0.2, hit));
    const fists = at('bat', BX, BY, BG, ...HAND.bat);
    const batA = t < hit - 0.15 ? 12 + sn(t, 1.2) * 2 : kf(t, [[hit - 0.15, 12], [hit, 70], [hit + 0.3, 110]]);
    const opts: [P, string][] = [[[820, 560], CORAL], [[760, 930], MINT], [[1030, 1040], BUTTER]];
    return (
      <g>
        <Paint />
        <Place id="cricket" v={v} d={1}>
          <Clouds2 t={t} />
          <ellipse cx={BX - 20} cy={BY} rx={120} ry={16} fill="#3a6a2a" opacity={0.25} />
          <Kid t={t} id="bat" x={BX} y={BY} gh={BG} mood={t > hit ? 'happy2' : slow > 0.3 ? 'calm' : 'sly'} lx={-0.8} ly={-0.1} />
          <g transform={`translate(${fists[0]} ${fists[1]})`}>
            <Bat a={batA} s={0.5} />
          </g>
          {t > judges && t < hit && (
            <g opacity={pr(t, judges, judges + 0.3)}>
              <path d={'M' + [...Array(21)].map((_, i) => pre(Math.max(bq, 0) + (1 - Math.max(bq, 0)) * (i / 20)).join(',')).join('L')} stroke="#fff" strokeWidth={4} strokeDasharray="6 10" fill="none" />
              <path d="M996 895l28 20M1024 895l-28 20" stroke={CORAL} strokeWidth={5} strokeLinecap="round" />
            </g>
          )}
          {t > chooses - 0.3 && t < hit + 0.6 &&
            opts.map(([[ox, oy], c], i) => {
              const a0 = chooses - 0.3 + i * 0.12;
              const chosen = i === 1;
              const fade = t > chooses + 0.2 && !chosen ? 0.25 : 1;
              const p = pr(t, a0, a0 + 0.25, back);
              return (
                <g key={i} opacity={fade * (1 - pr(t, hit + 0.3, hit + 0.6))}>
                  <path d={`M1062 862L${mix(1062, ox, p)} ${mix(862, oy, p)}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
                  <path d={`M1062 862L${mix(1062, ox, p)} ${mix(862, oy, p)}`} stroke={c} strokeWidth={8} strokeLinecap="round" />
                  <circle cx={mix(1062, ox, p)} cy={mix(862, oy, p)} r={14 * p} fill={c} stroke={INK} strokeWidth={4} />
                  {chosen && t > chooses + 0.2 && <circle cx={ox} cy={oy} r={26 + 6 * sn(t, 0.4)} fill="none" stroke="#fff" strokeWidth={5} />}
                </g>
              );
            })}
          {bq >= 0 && <CricketBall x={ball[0]} y={ball[1]} r={br} a={t * 900} />}
          {bq >= 0 && t < hit && <ellipse cx={ball[0]} cy={pre(Math.max(0, bq))[1] + (bq < 0.7 ? 10 : 30)} rx={br} ry={br * 0.3} fill="#3a6a2a" opacity={0.25} />}
        </Place>
        {/* time stretches: a soft blue hush and rings round his eyes */}
        {slow > 0 && (
          <g opacity={slow}>
            <rect width={1920} height={1080} fill="#d6ecff" opacity={0.28} />
            {[0, 1, 2].map((i) => {
              const [fx, fy] = pin(v, ...at('bat', BX, BY, BG, 272, 226));
              const q = ((t - looks) * 0.7 + i / 3) % 1;
              return <circle key={i} cx={fx} cy={fy} r={60 + q * 260} fill="none" stroke="#ffffff" strokeWidth={6} opacity={(1 - q) * 0.8} />;
            })}
          </g>
        )}
        {t > hit && t < hit + 0.3 && <Glow x={pin(v, 1062, 862)[0]} y={pin(v, 1062, 862)[1]} r={260} c="#fff6c8" />}
        <Card t={t} a={reflex - 0.3} b={quick - 0.1} x={960} y={160} s={64}>
          reflex?
        </Card>
        <Cross t={t} a={reflex + 0.2} b={quick - 0.1} x={1160} y={150} s={52} />
        <Pop t={t} a={looks} b={judges - 0.05} x={420} y={180} s={84} c="#ffffff">
          looks
        </Pop>
        <Pop t={t} a={judges} b={chooses - 0.05} x={420} y={180} s={84} c="#ffffff">
          judges
        </Pop>
        <Pop t={t} a={chooses} b={toOffice} x={420} y={180} s={84} c={MINT}>
          chooses
        </Pop>
      </g>
    );
  }
  /* upstairs: the thinking part is sweating with pride */
  const v = fly(t, [[toOffice, 520, 560, 1.4], [fore + 0.6, 560, 600, 1.45], [years - 0.6, 700, 600, 1.35], [LE(10) + 0.8, 760, 620, 1.3]]);
  const balls = Math.floor(pr(t, years - 0.2, LE(10) + 0.8, lin) * 9);
  const yr = 1 + Math.floor(pr(t, years - 0.3, LE(10) + 0.4, lin) * 6);
  return (
    <g>
      <Paint />
      <Office
        t={t}
        v={v}
        children={
          <g>
            <Screen id="sc10" clip={SCREEN} on={1}>
              <Pic id="cricket" x={60} y={214} w={520} />
              <path d="M318 395Q330 470 340 470L360 455" stroke="#fff" strokeWidth={4} strokeDasharray="5 8" fill="none" />
              {[[250, 360, CORAL], [240, 470, MINT], [330, 540, BUTTER]].map(([x, y, c]: any, i) => (
                <path key={i} d={`M360 455L${x} ${y}`} stroke={c} strokeWidth={i === 1 ? 9 : 5} strokeLinecap="round" opacity={i === 1 ? 1 : 0.4} />
              ))}
              <circle cx={240} cy={470} r={14 + 3 * sn(t, 0.4)} fill="none" stroke="#fff" strokeWidth={4} />
            </Screen>
            <Screen id="sc10b" clip={SCREEN2} on={pr(t, years - 0.4, years)} tint="#fffaf0">
              <rect x={640} y={292} width={140} height={108} rx={10} fill="#fff" stroke={INK} strokeWidth={4} />
              <rect x={640} y={292} width={140} height={30} rx={10} fill={CORAL} />
              <text x={710} y={378} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={INK}>
                {`year ${yr}`}
              </text>
            </Screen>
            <Brain t={t} x={BR[0]} y={BR[1]} s={BS} mood={t > wd(10, 'only') ? 'proud' : 'sweat'} la={-40} ra={95} lx={-0.6} ly={-0.3} holdL={<g transform="rotate(-30)"><Bat s={0.22} a={160} /></g>} />
          </g>
        }
        front={
          <g>
            <BigButton t={t} />
            {[...Array(balls)].map((_, i) => {
              const a0 = years - 0.2 + (i / 9) * (LE(10) + 1 - years);
              const d = cl((t - a0) / 0.35);
              const x = 980 + (i % 3) * 34 - Math.floor(i / 3) * 0 + (Math.floor(i / 3) % 2) * 17,
                y = 742 - Math.floor(i / 3) * 28;
              return <CricketBall key={i} x={x} y={mix(400, y, d * d)} r={17} a={i * 40} />;
            })}
          </g>
        }
      />
      <Point t={t} a={fore - 0.1} b={years - 0.5} x={pin(v, BR[0] - 40, BR[1] - 300 * BS)[0]} y={pin(v, BR[0] - 40, BR[1] - 300 * BS)[1]} dx={160} dy={-110} s={50} c="#ffe4f4">
        fore-brain
      </Point>
      <Card t={t} a={wd(10, 'thinking')} b={years - 0.5} x={1460} y={470} s={56} c="#ffe4f4">
        thinking
      </Card>
    </g>
  );
};
/* clouds sailing over the cricket ground */
const Clouds2: React.FC<{t: number}> = ({t}) => (
  <g opacity={0.55}>
    {[0, 1, 2].map((i) => {
      const x = ((i * 800 + t * 18) % 2400) - 300;
      return (
        <g key={i} transform={`translate(${x} ${90 + i * 60})`} fill="#ffffff">
          <ellipse rx={130} ry={30} />
          <ellipse cx={-40} cy={-22} rx={60} ry={32} />
          <ellipse cx={40} cy={-30} rx={70} ry={40} />
        </g>
      );
    })}
  </g>
);

/* 11  And some parts of the brain work without ever asking you ... with a full plate. */
const S11: React.FC<T> = ({t}) => {
  const med = wd(11, 'medulla'),
    bp = wd(11, 'blood'),
    cer = wd(11, 'cerebellum'),
    walk = wd(11, 'walk'),
    straight = wd(11, 'straight'),
    plate = wd(11, 'plate');
  const c1 = med - 0.45,
    c2 = cer - 0.4;
  if (t < c1) {
    const v = fly(t, [[L(11) - 0.4, 960, 330, 1.45], [c1, 860, 360, 1.5]]);
    return (
      <g>
        <Paint />
        <Spine
          t={t}
          v={v}
          children={
            <g>
              {/* the back rooms at the top of the tower */}
              <path d="M330 262Q960 330 1600 262" stroke={INK} strokeWidth={5} fill="none" />
              <Bean t={t} x={960 + sn(t, 2.4) * 30} y={294} s={0.5} kind="cerebellum" mood="calm" la={0} ra={0} holdL={<path d="M0 0L-130 10" stroke="#a8683a" strokeWidth={8} strokeLinecap="round" />} holdR={<path d="M0 0L130 10" stroke="#a8683a" strokeWidth={8} strokeLinecap="round" />} a={sn(t, 1.2) * 8} lx={0} />
              <Bean t={t} x={760} y={546} s={0.55} kind="medulla" mood="calm" la={60} ra={20} lx={0.6} ly={0.2} />
              <g transform="translate(860 470)">
                <circle r={36} fill="#fffaf0" stroke={INK} strokeWidth={5} />
                <path d={`M0 0L${Math.cos(-2.2 + sn(t, 1.1) * 0.15) * 28} ${Math.sin(-2.2 + sn(t, 1.1) * 0.15) * 28}`} stroke="#e0362f" strokeWidth={5} strokeLinecap="round" />
                <path d="M-26 -14A30 30 0 0 1 -8 -28" stroke={MINT} strokeWidth={8} fill="none" />
              </g>
            </g>
          }
        />
        <Card t={t} a={L(11) + 0.3} b={c1} x={960} y={150} s={56} c="#ede4ff">
          staff only
        </Card>
      </g>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 760, 520, 2.0], [bp, 860, 520, 2.2], [c2, 900, 520, 2.25]]);
    const needle = -2.4 + 0.9 + sn(t, 0.9) * 0.18;
    const beat = 1 + 0.12 * Math.max(0, Math.sin(t * 7));
    return (
      <g>
        <Paint />
        <Place id="spine" v={v} d={0.35} />
        <rect width={1920} height={1080} fill="#f4f0ff" opacity={0.2} />
        <Layer v={v} d={0.45}>
          {/* the console */}
          <path d="M980 1200L1040 760H1640L1700 1200Z" fill="#efe4cf" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <rect x={1020} y={720} width={640} height={60} rx={20} fill="#fffaf0" stroke={INK} strokeWidth={7} />
          <g transform="translate(1340 500)">
            <circle r={200} fill="url(#pSteel)" stroke={INK} strokeWidth={8} />
            <circle r={170} fill="#ffffff" stroke={INK} strokeWidth={4} />
            <path d="M-147 -85A170 170 0 0 1 -60 -159" stroke="#ffd0c0" strokeWidth={34} fill="none" />
            <path d="M-60 -159A170 170 0 0 1 90 -144" stroke="#9ff0d0" strokeWidth={34} fill="none" />
            <path d="M90 -144A170 170 0 0 1 160 -58" stroke="#ffd0c0" strokeWidth={34} fill="none" />
            <path d={`M0 0L${Math.cos(needle) * 150} ${Math.sin(needle) * 150}`} stroke="#e0362f" strokeWidth={12} strokeLinecap="round" />
            <circle r={18} fill={INK} />
            <path transform={`translate(0 90) scale(${beat * 1.4})`} d="M0 12C-30 -8 -20 -30 0 -18C20 -30 30 -8 0 12Z" fill="#ff5a6a" stroke={INK} strokeWidth={3} />
          </g>
          <Bean t={t} x={800} y={950} s={1.6} kind="medulla" mood="calm" lx={0.7} ly={-0.2} la={70} ra={20} holdR={<g transform="translate(18 -10)"><path d="M-22 -30H22L18 20H-18Z" fill="#fffaf0" stroke={INK} strokeWidth={4} /><rect x={-20} y={-20} width={40} height={10} fill={CORAL} /></g>} />
          {[0, 1].map((i) => {
            const q = (t * 0.5 + i * 0.5) % 1;
            return <path key={i} d={`M${940 + i * 14} ${710 - q * 80}q10 -14 0 -28`} stroke="#fff" strokeWidth={6} fill="none" opacity={Math.sin(q * Math.PI)} strokeLinecap="round" />;
          })}
        </Layer>
        <Point t={t} a={med} b={c2} x={pin(v, 760, 700, 0.45)[0]} y={pin(v, 760, 700, 0.45)[1]} dx={-330} dy={-60} s={52} c="#ede4ff">
          medulla
        </Point>
        <Tag t={t} a={bp} b={c2} x={pin(v, 1340, 760, 0.45)[0]} y={pin(v, 1340, 760, 0.45)[1] + 40} s={42} c="#e0362f">
          blood pressure
        </Tag>
      </g>
    );
  }
  /* he walks in a straight line with a full plate: the cerebellum balances him */
  const wx = mix(330, 1160, pr(t, c2, LE(11) + 0.8, lin));
  const v = fly(t, [[c2, 620, 700, 1.25], [LE(11) + 0.8, 1180, 700, 1.25]]);
  const bob = Math.abs(Math.sin((t - c2) * 4.2)) * 10;
  const tip = sn(t, 1.4) * 3;
  const WY = 1535;
  const palm = kat('walk', wx, WY - bob, ...HAND.walk);
  const head = kat('walk', wx, WY - bob, 240, 150);
  const n = t > plate - 0.3 ? 5 : 3;
  return (
    <g>
      <Paint />
      <Kitchen
        t={t}
        v={v}
        children={
          <g>
            {t > straight - 0.2 && (
              <g opacity={pr(t, straight - 0.2, straight + 0.2)}>
                <path d={`M${330 + 208} ${palm[1] - 6}H${palm[0]}`} stroke={INK} strokeWidth={12} strokeDasharray="22 16" strokeLinecap="round" />
                <path d={`M${330 + 208} ${palm[1] - 6}H${palm[0]}`} stroke="#fff" strokeWidth={6} strokeDasharray="22 16" strokeLinecap="round" />
              </g>
            )}
            <Kid t={t} id="walk" x={wx} y={WY - bob} gh={KG} mood="happy2" lx={0.7} ly={-0.3} a={tip * 0.3} />
            <g transform={`rotate(${tip} ${palm[0]} ${palm[1]})`}>
              <Plate x={palm[0]} y={palm[1] + 4} s={0.6} n={n} />
            </g>
            {/* a window into the back of his head */}
            <g transform={`translate(${head[0] - 60} ${head[1]})`}>
              <circle r={70} fill="#fff4f8" stroke={INK} strokeWidth={5} />
              <clipPath id="cer11">
                <circle r={66} />
              </clipPath>
              <g clipPath="url(#cer11)">
                <path d={`M-90 30L90 ${30 + tip * 4}`} stroke="#a8683a" strokeWidth={5} />
                <Bean t={t} x={0} y={30 + tip * 2} s={0.4} kind="cerebellum" mood="calm" a={-tip * 4} la={0} ra={0} lx={0} holdL={<path d="M0 0L-120 0" stroke="#a8683a" strokeWidth={10} strokeLinecap="round" />} holdR={<path d="M0 0L120 0" stroke="#a8683a" strokeWidth={10} strokeLinecap="round" />} />
              </g>
            </g>
          </g>
        }
      />
      <Point t={t} a={cer} b={LE(11) + 1} x={pin(v, head[0] - 60, head[1] - 70)[0]} y={pin(v, head[0] - 60, head[1] - 70)[1]} dx={-60} dy={-150} s={50} c="#ffe4f4">
        cerebellum
      </Point>
    </g>
  );
};

/* 12  So your body has two kinds of boss ... and is always on time. */
const S12: React.FC<T> = ({t}) => {
  const two = wd(12, 'two'),
    thinks = wd(12, 'thinks') - 0.2,
    right = wd(12, 'right'),
    not = wd(12, 'does') - 0.2,
    always = wd(12, 'always'),
    shake = wd(12, 'time') - 0.1;
  const meet = shake - 0.55;
  const dx = kf(t, [[two, 960], [thinks, 960], [thinks + 0.5, 1260], [not, 1260], [not + 0.5, 660], [meet, 660], [meet + 0.4, 960]]);
  const tilt = 0.25;
  const left = `M-20 -20L${dx + 560 * tilt} -20L${dx - 560 * tilt} 1100L-20 1100Z`;
  const rightC = `M1940 -20L${dx + 560 * tilt} -20L${dx - 560 * tilt} 1100L1940 1100Z`;
  const vl = fly(t, [[L(12) - 0.4, 640, 560, 1.15], [LE(12) + 0.8, 700, 580, 1.2]]);
  const vr = fly(t, [[L(12) - 0.4, 1200, 640, 1.2], [LE(12) + 0.8, 1100, 620, 1.15]]);
  const go = pr(t, meet, meet + 0.4);
  const bx = mix(dx - 360, 760, go),
    gx = mix(dx + 330, 1180, go);
  const hand = t > meet + 0.2;
  const pump = hand ? Math.sin((t - shake) * 14) * 6 * (t > shake ? 1 : 0) : 0;
  return (
    <g>
      <Paint />
      <clipPath id="l12">
        <path d={left} />
      </clipPath>
      <clipPath id="r12">
        <path d={rightC} />
      </clipPath>
      <g clipPath="url(#l12)">
        <Place id="office" v={vl} d={0.5} />
        <rect width={1920} height={1080} fill="#ffeef6" opacity={0.2} />
        {/* a pile of books */}
        <g transform={`translate(${bx - 200} 1040)`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={-90 + (i % 2) * 14} y={-50 - i * 44} width={190} height={42} rx={8} fill={[BLUE, CORAL, MINT, BUTTER, '#b48aff'][i]} stroke={INK} strokeWidth={5} />
          ))}
        </g>
        {t > right && t < not + 0.3 && (
          <g transform={`translate(${bx + 200} 360) scale(${popIn(t, right)}) rotate(${sn(t, 0.9) * 10})`}>
            <path d="M-60 0L-20 40L70 -60" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M-60 0L-20 40L70 -60" stroke="#2fd08c" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <Txt x={90} y={-40} s={50} c={CORAL}>
              ?
            </Txt>
          </g>
        )}
      </g>
      <g clipPath="url(#r12)">
        <Place id="spine" v={vr} d={0.5} />
        <rect width={1920} height={1080} fill="#eafff6" opacity={0.18} />
        {t > always && t < meet + 0.3 && [0, 1, 2].map((i) => {
          const q = cl((t - always) * 2 - i * 0.3);
          return <circle key={i} cx={gx + 128 + 64} cy={1060 - 208 - 140} r={60 + q * 120} fill="none" stroke={BUTTER} strokeWidth={8} opacity={1 - q} />;
        })}
      </g>
      {/* the line between the two bosses */}
      <path d={`M${dx + 560 * tilt} -20L${dx - 560 * tilt} 1100`} stroke="#ffffff" strokeWidth={16} />
      <path d={`M${dx + 560 * tilt} -20L${dx - 560 * tilt} 1100`} stroke={INK} strokeWidth={5} />
        <Brain t={t} x={bx} y={1090} s={1.45} mood={t > thinks && t < not ? 'think' : 'calm'} la={95} ra={hand ? -65 + pump : 95} lx={hand ? 0.8 : 0.3} ly={0} />
        <Bean t={t} x={gx} y={1060} s={2.0} mood={t > always && t < meet ? 'proud' : 'alert'} lx={hand ? -0.8 : 0} la={hand ? -59 - pump : 75} ra={t > not && !hand ? -70 : 75} holdR={t > not && !hand ? <Stopwatch t={t} x={0} y={-60} r={60} p={t > always ? 0 : (t * 0.6) % 1} /> : null} />
      {t > shake && t < shake + 0.6 && <Glow x={985} y={745} r={220} c="#fff6c8" />}
      {t > shake && <Sparks t={t} n={5} x={860} y={600} w={260} h={220} c="#fff6c8" r={16} />}
      <Card t={t} a={two} b={thinks + 0.4} x={960} y={160} s={64}>
        two kinds of boss
      </Card>
      <Tag t={t} a={thinks} b={meet} x={Math.max(330, dx / 2)} y={120} s={44} c={CORAL}>
        thinks
      </Tag>
      <Tag t={t} a={not} b={meet} x={Math.min(1600, (dx + 1920) / 2)} y={120} s={44} c="#2fb88c">
        on time
      </Tag>
    </g>
  );
};

/* 13  Arjun cools his finger under the tap. He looks at the pan. He looks at the last paratha. */
const S13: React.FC<T> = ({t}) => {
  const tap = wd(13, 'cools'),
    pan = wd(13, 'looks', 2) - 0.15,
    last = wd(13, 'last') - 0.3;
  if (t < pan) {
    const v = fly(t, [[L(13) - 0.4, 1300, 600, 1.3], [tap + 0.6, 1290, 580, 1.42], [pan - 0.3, 1240, 560, 1.45], [pan, 1100, 560, 1.4]]);
    const cool = pr(t, tap, tap + 1.4);
    const [hx, hy] = at('cool', 1245, 1488, 1301, ...HAND.cool);
    return (
      <g>
        <Paint />
        <Place id="basin" v={v} d={1}>
          {t < tap - 0.2 ? <Kid t={t} id="shake" x={1120} y={1480} gh={1301} mood="worry" a={sn(t, 0.25) * 4} /> : <Kid t={t} id="cool" x={1245} y={1488} gh={1301} mood={t > wd(13, 'looks') - 0.1 ? 'happy2' : cool > 0.6 ? 'happy' : 'worry'} lx={t > wd(13, 'looks') - 0.1 ? -0.9 : 0.6} ly={t > wd(13, 'looks') - 0.1 ? 0 : 0.6} />}
        </Place>
        <Front id="basin" v={v} d={1} clip="M830 936L1940 900L1940 1300L830 1300Z" cid="sink" />
        <Place id="basin" v={v} d={1} op={0}>
          {/* water from the tap */}
          <path d={`M1452 568Q${1456 + sn(t, 0.2) * 3} 680 1458 ${hy - 20}L1478 ${hy - 20}Q${1476 + sn(t, 0.23) * 3} 680 1474 568Z`} fill="#bfe6ff" opacity={0.85} stroke="#7cc4ff" strokeWidth={3} />
          <path d={`M1458 ${hy + 30}Q1462 880 1464 960L1474 960Q1472 880 1470 ${hy + 30}Z`} fill="#bfe6ff" opacity={0.7} />
          <path d="M1458 580V760" stroke="#fff" strokeWidth={4} opacity={0.8} />
          {[...Array(8)].map((_, i) => {
            const q = (t * 2.4 + rnd(i)) % 1;
            const g = -Math.PI / 2 + (rnd(i * 3) - 0.5) * 2.6;
            return <circle key={i} cx={1464 + Math.cos(g) * q * 90} cy={hy - 10 + Math.sin(g) * q * 60 + q * q * 80} r={5 * (1 - q) + 2} fill="#dff3ff" stroke="#7cc4ff" strokeWidth={1.5} />;
          })}
          <Glow x={hx} y={hy} r={70} c="#ff6a3a" o={1 - cool} />
          {[0, 1].map((i) => {
            const q = (t * 0.6 + i * 0.5) % 1;
            return <path key={i} d={`M${hx - 40 - i * 30} ${hy - 30 - q * 120}q14 -18 0 -36`} stroke="#fff" strokeWidth={7} fill="none" opacity={Math.sin(q * Math.PI) * (1 - cool * 0.7)} strokeLinecap="round" />;
          })}
        </Place>
        <Motes t={t} n={24} c="#fff3c4" o={0.5} r={3.4} />
      </g>
    );
  }
  const v = fly(t, [[pan, 920, 800, 1.2], [LE(13) + 0.9, 960, 840, 1.5]]);
  const shine = pr(t, last, last + 0.6);
  return (
    <g>
      <Paint />
      <Place id="stove" v={v} d={1}>
        <Rays x={SPAN[0]} y={SPAN[1] - 60} c="#ffe48a" o={0.4 * shine} a={t * 8} n={16} />
        <Pan t={t} x={SPAN[0]} y={SPAN[1]} s={SPS} heat={0.25} />
        <Paratha x={SPAN[0]} y={SPAN[1] - 34} r={170} tilt={0.17} glow={shine * (0.8 + 0.2 * sn(t, 0.7))} />
        {shine > 0 && <Sparks t={t} n={8} x={SPAN[0] - 260} y={SPAN[1] - 260} w={520} h={240} c="#fff6c8" r={18} />}
      </Place>
      <Motes t={t} n={24} c="#fff3c4" o={0.55} r={3.4} />
    </g>
  );
};

/* 14  This time, the brain holds its meeting. It considers all the facts. And after careful thought, the brain picks up the tongs. */
const S14: React.FC<T> = ({t}) => {
  const meet = wd(14, 'meeting'),
    facts = wd(14, 'considers'),
    careful = wd(14, 'careful'),
    thought = wd(14, 'thought'),
    picks = wd(14, 'picks'),
    tongs = wd(14, 'tongs');
  const press = thought + 0.25,
    kit = picks - 0.45;
  if (t < kit) {
    const close = t > careful - 0.5;
    const v = close
      ? knock(fly(t, [[careful - 0.5, 700, 640, 1.5], [press, 720, 660, 1.55], [kit, 760, 660, 1.5]]), t, press, 18)
      : fly(t, [[L(14) - 0.4, 960, 620, 1.05], [facts, 900, 640, 1.12], [careful - 0.5, 860, 650, 1.18]]);
    const flip = Math.floor(pr(t, facts, facts + 1.4, lin) * 4);
    const vote = t > wd(14, 'facts');
    const idea = popIn(t, thought - 0.2);
    return (
      <g>
        <Paint />
        <Office
          t={t}
          v={v}
          children={
            <g>
              <Screen id="sc14" clip={SCREEN} on={popIn(t, L(14))}>
                <rect x={150} y={300} width={50} height={230} rx={25} fill="#fff" stroke={INK} strokeWidth={5} />
                <rect x={160} y={380} width={30} height={140} rx={12} fill="#ff5a3a" />
                <circle cx={175} cy={530} r={36} fill="#ff5a3a" stroke={INK} strokeWidth={5} />
                <Paratha x={380} y={420} r={110} tilt={0.85} />
                {flip > 1 && <path d="M300 300l40 40l70 -70" stroke="#2fd08c" strokeWidth={18} fill="none" strokeLinecap="round" />}
              </Screen>
              <Screen id="sc14b" clip={SCREEN2} on={popIn(t, L(14) + 0.3)} tint="#fffaf0">
                <g transform="translate(640 350)">
                  <Tongs open={0.4} s={0.55} a={0} />
                </g>
              </Screen>
              <Screen id="sc14c" clip={SCREEN3} on={popIn(t, L(14) + 0.6)} tint="#fffaf0">
                {[0, 1, 2].map((i) => (
                  <g key={i} opacity={flip > i ? 1 : 0.25}>
                    <rect x={630} y={466 + i * 34} width={22} height={22} rx={5} fill="#fff" stroke={INK} strokeWidth={3} />
                    {flip > i && <path d={`M634 ${476 + i * 34}l6 6l10 -12`} stroke="#2fd08c" strokeWidth={5} fill="none" />}
                    <rect x={664} y={472 + i * 34} width={120} height={10} rx={5} fill="#b9c4d6" />
                  </g>
                ))}
              </Screen>
              <Brain t={t} x={BR[0]} y={BR[1]} s={BS} mood={t > thought ? 'happy' : close ? 'think' : 'read'} la={close && t < thought ? -100 : 95} ra={t > thought ? kf(t, [[thought, -50], [press - 0.05, -50], [press, 30]]) : 20} lx={0.4} ly={0.3} holdR={!close ? <Memo x={30} y={-40} s={0.55} a={-8 + flip * 4} title="FACTS" /> : null} />
              {idea > 0 && (
                <g transform={`translate(${BR[0] + 150} ${BR[1] - 330}) scale(${idea})`}>
                  <Glow x={0} y={0} r={120} c="#fff1a8" />
                  <circle r={56} fill="#fffaf0" stroke={INK} strokeWidth={6} />
                  <g transform="translate(-40 6) rotate(-20)">
                    <Tongs open={0.3} s={0.3} />
                  </g>
                </g>
              )}
            </g>
          }
          front={
            <g>
              <BigButton t={t} press={pr(t, press - 0.05, press)} web={1 - pr(t, press, press + 0.3)} />
              <NamePlate t={t} />
              {/* the whole board is here this time */}
              {[
                ['guard', 1170, 0.82],
                ['medulla', 1380, 0.78],
                ['cerebellum', 1590, 0.78],
              ].map(([k, x, s]: any, i) => (
                <g key={k}>
                  <Shadow x={x} y={1012} w={60} />
                  <Bean t={t} x={x} y={1010} s={s} kind={k} mood={vote ? 'happy' : 'calm'} lx={-0.8} ly={-0.2} ra={vote ? kf(t, [[wd(14, 'facts') + i * 0.1, 75], [wd(14, 'facts') + i * 0.1 + 0.3, -70]]) : 75} la={75} />
                </g>
              ))}
            </g>
          }
        />
        <Card t={t} a={meet - 0.2} b={facts + 0.6} x={1400} y={170} s={56}>
          meeting in session
        </Card>
        {t > press && t < press + 0.4 && <Glow x={pin(v, 860, 740)[0]} y={pin(v, 860, 740)[1]} r={260} c="#fff1a8" />}
      </g>
    );
  }
  /* the kitchen: careful, with tongs */
  const v = fly(t, [[kit, 1010, 830, 1.5], [tongs + 0.5, 1020, 800, 1.42], [LE(14) + 3, 1030, 780, 1.36], [LE(14) + 9, 1040, 770, 1.32]]);
  const TX = 864,
    TY = 1500;
  const fist = kat('tongs', TX, TY, ...HAND.tongs);
  const lift = pr(t, picks + 0.1, tongs + 0.4, back);
  const ang = mix(6, -26, lift);
  const g = (ang * Math.PI) / 180,
    L2 = 270 * 0.52;
  const tip: P = [fist[0] + Math.cos(g) * L2, fist[1] + Math.sin(g) * L2];
  const grab = pr(t, kit + 0.2, picks + 0.1);
  const par: P = lift > 0 ? [tip[0] + 40, tip[1] + 4] : [ON_PAN[0], ON_PAN[1]];
  return (
    <g>
      <Paint />
      <Kitchen
        t={t}
        v={v}
        heat={0.2}
        flame={0}
        front={
          <g>
            <Paratha x={par[0]} y={par[1]} r={95} tilt={0.2 + lift * 0.1} a={ang * 0.5} glow={0.5 + 0.2 * sn(t, 0.8)} />
            <g transform={`translate(${fist[0]} ${fist[1]})`}>
              <Tongs open={0.45 - grab * 0.35} s={0.52} a={ang} />
            </g>
          </g>
        }
      >
        <Kid t={t} id="tongs" x={TX} y={TY} gh={KG} mood={t > tongs + 0.3 ? 'happy2' : 'calm'} lx={0.8} ly={0.6} />
      </Kitchen>
      {t > tongs && <Confetti t={t} a={tongs + 0.1} x={1100} y={520} n={70} v={1300} life={3.2} />}
      <Inset t={t} a={tongs + 0.8} b={LE(14) + 3} x={1620} y={300} r={170} id="in14" bg="#fffaf0" title="meanwhile">
        <Pic id="spine" x={-820} y={-560} w={1500} />
        <Bean t={t} x={-40} y={140} s={0.9} mood="wink" la={75} ra={30} lx={0.5} watch={false} />
        <Lever x={108} y={150} s={0.6} on={0} />
      </Inset>
      <Recap
        t={t}
        a={LE(14) + 3.2}
        rows={['Receptors turn heat into an electrical signal.', 'Neurons carry it; chemicals cross the synapse.', 'Reflex arc: the spinal cord answers at once.', 'The brain hears about it a moment later.', 'The brain thinks; medulla and cerebellum run you.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, k: 'zoom'},
  {C: S3, from: ['#bfe8ff', 1100, 800]},
  {C: S4, from: ['#7cc4ff', 960, 600]},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#ffe0d6', 1580, 900]},
  {C: S7, k: 'dis'},
  {C: S8, k: 'zoom'},
  {C: S9, k: 'dis'},
  {C: S10, from: ['#e9fff6', 640, 880]},
  {C: S11, k: 'dis'},
  {C: S12, k: 'zoom'},
  {C: S13, k: 'dis'},
  {C: S14, from: ['#fff1a8', 960, 840]},
];
