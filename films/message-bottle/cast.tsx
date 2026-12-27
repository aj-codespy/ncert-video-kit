// The cast, the sea and the Earth of this film. People and places are painted (pictures.json); the bottle, the water, the animals and the globe are drawn here.
import React from 'react';
import {Eye, Laugh, Pic, Txt, back, blink, cl, eio, fontFamily, mix, mixc, pr, rnd, sc, sn, type P} from '@kit';
import {AFRICA, GREENLAND, LAND} from './land';

export const INK = '#123f52';
const TAU = Math.PI * 2;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {SEA.map((r, i) => (
      <linearGradient key={i} id={'sea' + i} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={r.c[0]} />
        <stop offset=".2" stopColor={r.c[1]} />
        <stop offset="1" stopColor={r.c[2]} />
      </linearGradient>
    ))}
    <linearGradient id="gBody" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#2f9fa8" stopOpacity=".78" />
      <stop offset=".13" stopColor="#a9f0ea" stopOpacity=".5" />
      <stop offset=".5" stopColor="#e6fffb" stopOpacity=".26" />
      <stop offset=".84" stopColor="#8fe6e2" stopOpacity=".46" />
      <stop offset="1" stopColor="#21808f" stopOpacity=".82" />
    </linearGradient>
    <linearGradient id="gRefr" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c9fff4" stopOpacity=".85" />
      <stop offset="1" stopColor="#2fb0c2" stopOpacity=".55" />
    </linearGradient>
    <linearGradient id="gRoll" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#d9b87a" />
      <stop offset=".22" stopColor="#fdeec6" />
      <stop offset=".62" stopColor="#fff8e4" />
      <stop offset="1" stopColor="#dcb978" />
    </linearGradient>
    <linearGradient id="gCork" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#a86c34" />
      <stop offset=".35" stopColor="#e9b678" />
      <stop offset="1" stopColor="#a4652d" />
    </linearGradient>
    <linearGradient id="gRib" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#e0a312" />
      <stop offset=".4" stopColor="#ffe25c" />
      <stop offset="1" stopColor="#dd9d10" />
    </linearGradient>
    <radialGradient id="gOcean" cx=".36" cy=".28" r=".85">
      <stop offset="0" stopColor="#b6f6f0" />
      <stop offset=".45" stopColor="#4fcbd8" />
      <stop offset="1" stopColor="#1f94bd" />
    </radialGradient>
    <linearGradient id="gAir" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#cdf1ef" />
      <stop offset=".12" stopColor="#8fdfe2" />
      <stop offset=".7" stopColor="#3cb4cc" />
    </linearGradient>
    <linearGradient id="gWhale" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7fb4d6" />
      <stop offset=".5" stopColor="#4d86b3" />
      <stop offset="1" stopColor="#3a6d9b" />
    </linearGradient>
    <linearGradient id="gBelly" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#bcdce8" />
    </linearGradient>
    <linearGradient id="gIce" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#d9f3f6" />
      <stop offset="1" stopColor="#84cddb" />
    </linearGradient>
    <linearGradient id="gPeng" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#2b4560" />
      <stop offset=".5" stopColor="#4a6b8c" />
      <stop offset="1" stopColor="#223a52" />
    </linearGradient>
    <radialGradient id="gShell" cx=".4" cy=".25" r=".9">
      <stop offset="0" stopColor="#ffd98a" />
      <stop offset=".55" stopColor="#e79a4a" />
      <stop offset="1" stopColor="#a75f2c" />
    </radialGradient>
    <radialGradient id="gTurt" cx=".4" cy=".25" r=".9">
      <stop offset="0" stopColor="#d9f2a8" />
      <stop offset="1" stopColor="#6fae62" />
    </radialGradient>
    <linearGradient id="gBag" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
      <stop offset=".6" stopColor="#e9f4f7" stopOpacity=".78" />
      <stop offset="1" stopColor="#b9d3dc" stopOpacity=".85" />
    </linearGradient>
    <linearGradient id="gWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f0c98f" />
      <stop offset="1" stopColor="#b97c3e" />
    </linearGradient>
    <linearGradient id="gCloud" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f2fbfd" />
      <stop offset="1" stopColor="#b5dbe8" />
    </linearGradient>
    <linearGradient id="gSand" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffeab8" />
      <stop offset="1" stopColor="#dfae66" />
    </linearGradient>
    <linearGradient id="gBin" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffa184" />
      <stop offset=".3" stopColor="#ff7f5c" />
      <stop offset="1" stopColor="#d9543a" />
    </linearGradient>
    <linearGradient id="gCurl" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c8fff1" />
      <stop offset=".35" stopColor="#54dccf" />
      <stop offset="1" stopColor="#1fa3bd" />
    </linearGradient>
  </defs>
);

/* ---- people: painted, with faces drawn here because most of them are seen from the side ---- */
export type Feel = 'calm' | 'smile' | 'wow' | 'joy' | 'worry' | 'sly';
type PoseSpec = {foot: P; eyes: [number, number, number][]; tilt: number; mouth?: [number, number, number]; cheek?: P};
const SKIN = '#d59367';
const POSES = {
  throw: {foot: [365, 944], eyes: [[441, 128, 13]], tilt: 0, mouth: [457, 182, 30], cheek: [418, 168]},
  write: {foot: [440, 420], eyes: [[727, 172, 13]], tilt: 30, mouth: [716, 226, 28], cheek: [690, 200]},
  wave: {foot: [300, 1004], eyes: [], tilt: 0},
  shrug: {foot: [306, 1004], eyes: [[270, 152, 17], [341, 152, 17]], tilt: 0, mouth: [306, 201, 34], cheek: [306, 186]},
  stroll: {foot: [345, 1322], eyes: [[350, 133, 12.5]], tilt: 0, mouth: [355, 190, 28], cheek: [322, 172]},
  pick: {foot: [330, 1082], eyes: [[584, 160, 12.5]], tilt: 30, mouth: [562, 213, 28], cheek: [540, 185]},
  read: {foot: [215, 1320], eyes: [[209, 152, 12], [267, 144, 10.5]], tilt: -6, mouth: [238, 212, 28], cheek: [196, 184]},
  laugh: {foot: [385, 1318], eyes: [[374, 99, 14], [436, 104, 14]], tilt: 8},
} satisfies Record<string, PoseSpec>;
export type Pose = keyof typeof POSES;
/** k = size: the same k keeps the child and the woman in true proportion. x, y = the ground under the feet */
export const Actor: React.FC<{t: number; id: Pose; x: number; y: number; k: number; feel?: Feel; lx?: number; ly?: number; a?: number; up?: number; sx?: number; sy?: number; o?: number; flip?: boolean; shade?: boolean; seed?: number}> = ({
  t, id, x, y, k, feel = 'calm', lx = 0.7, ly = 0, a = 0, up = 0, sx = 1, sy = 1, o = 1, flip, shade = true, seed = 0.4,
}) => {
  if (o <= 0) return null;
  const s: PoseSpec = POSES[id],
    W = 1 / sc(id, 1),
    joy = feel === 'joy' || id === 'laugh',
    wide = feel === 'wow' ? 1.22 : 1,
    side = s.eyes.length < 2;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      {shade && <ellipse cy={2} rx={(id === 'write' ? 430 : 190) * k * (1 - cl(up / 900))} ry={24 * k} fill="#5a6fa0" opacity={0.28 * (1 - cl(up / 500))} />}
      <g transform={`translate(0 ${-up}) rotate(${a}) scale(${(flip ? -k : k) * sx} ${k * sy * (1 + sn(t, 2.8, seed) * 0.004)}) translate(${-s.foot[0]} ${-s.foot[1]})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {s.cheek && [side ? 0 : -48, ...(side ? [] : [id === 'read' ? 70 : 48])].map((d) => <ellipse key={d} cx={s.cheek![0] + d} cy={s.cheek![1]} rx={13} ry={8} fill="#f0644a" opacity=".32" />)}
        {s.eyes.map(([ex, ey, r], i) => (
          <g key={i} transform={`translate(${ex} ${ey}) rotate(${s.tilt})`}>
            <Eye
              x={0}
              y={0}
              r={r * (side ? 0.92 : 1) * wide}
              ry={r * 1.32 * wide}
              lx={lx}
              ly={ly}
              p={feel === 'wow' ? 0.5 : 0.66}
              skin={SKIN}
              closed={joy ? 1 : blink(t, seed)}
              happy={joy}
              lid={feel === 'sly' ? 0.4 : 0}
              brow={id === 'laugh' ? null : [feel === 'wow' ? 0.85 : 0.5, (feel === 'worry' ? (i || side ? 16 : -16) : feel === 'sly' ? (i || side ? -12 : 12) : (i || side ? 5 : -5)), 0]}
              bc="#1f1c22"
              pc="#2a1a14"
              line="#1f1c22"
            />
          </g>
        ))}
        {s.mouth && (
          <g transform={`translate(${s.mouth[0]} ${s.mouth[1]}) rotate(${s.tilt})`}>
            {feel === 'wow' ? (
              <ellipse rx={8} ry={11} fill="#7a2630" />
            ) : feel === 'joy' ? (
              <Laugh x={0} y={-8} w={s.mouth[2] * 1.3} h={22} />
            ) : (
              <path d={`M${-s.mouth[2] / 2} ${feel === 'worry' ? 5 : 0}Q0 ${feel === 'worry' ? -7 : feel === 'calm' ? 7 : 15} ${s.mouth[2] / 2} ${feel === 'worry' ? 5 : -2}`} stroke="#8a3130" strokeWidth={5} fill="none" strokeLinecap="round" />
            )}
          </g>
        )}
      </g>
    </g>
  );
};
/** where a pixel of a pose lands on screen */
export const handOf = (id: Pose, x: number, y: number, k: number, px: number, py: number): P => [x + (px - POSES[id].foot[0]) * k, y + (py - POSES[id].foot[1]) * k];

/* ---- the sea: five rows of real swell. X = how far we have travelled to the right ---- */
export const SEA: {y: number; A: number; W: number; d: number; c: [string, string, string]}[] = [
  {y: 778, A: 6, W: 330, d: 0.2, c: ['#8fe2e6', '#46b6d2', '#2f9fc4']},
  {y: 804, A: 11, W: 500, d: 0.36, c: ['#84e6df', '#33aecb', '#1f93bb']},
  {y: 844, A: 18, W: 740, d: 0.62, c: ['#78e8da', '#25a6c5', '#1488b3']},
  {y: 908, A: 28, W: 1040, d: 1, c: ['#70ead8', '#1da0c0', '#0d7dab']},
  {y: 1004, A: 36, W: 1420, d: 1.5, c: ['#68e8d4', '#199bbd', '#0a76a6']},
];
const peak = (s: number) => (Math.exp(1.25 * s) - 0.2865) / 3.2038;
/** the height of row i above screen point x, and how close to a crest it is (0..1) */
export const water = (i: number, x: number, t: number, X = 0, amp = 1): [number, number] => {
  const r = SEA[i],
    w = x + X * r.d,
    per = 0.115 * Math.sqrt(r.W),
    c = peak(Math.sin(TAU * (w / r.W - t / per) + i * 2.1));
  return [r.y - amp * r.A * (2 * c - 0.8 + 0.26 * Math.sin(TAU * (w / (r.W * 0.41) - t / (per * 0.72)) + i)), c];
};
const curve = (pts: P[]) => {
  let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) d += `Q${pts[i][0]} ${pts[i][1].toFixed(1)} ${(pts[i][0] + pts[i + 1][0]) / 2} ${((pts[i][1] + pts[i + 1][1]) / 2).toFixed(1)}`;
  const e = pts[pts.length - 1];
  return d + `L${e[0]} ${e[1].toFixed(1)}`;
};
const STEP = 44,
  XS = [...Array(63)].map((_, k) => -400 + k * STEP);
export const Row: React.FC<{i: number; t: number; X?: number; amp?: number; dy?: number; o?: number; plain?: boolean}> = ({i, t, X = 0, amp = 1, dy = 0, o = 1, plain}) => {
  const r = SEA[i],
    H = XS.map((x) => water(i, x, t, X, amp)),
    top = XS.map((x, k) => [x, H[k][0] + dy] as P),
    line = curve(top),
    band = (a: number, b: number) => line + 'L' + curve(XS.map((x, k) => [x, H[k][0] + dy + a + b * H[k][1] ** 1.6] as P).reverse()).slice(1) + 'Z',
    inner = (q: number, f: number) => curve(XS.map((x, k) => [x, r.y + dy + (H[k][0] - r.y) * f + q] as P)),
    sz = 0.35 + i * 0.22;
  return (
    <g opacity={o}>
      <path d={line + `V1500H${XS[0]}Z`} fill={`url(#sea${i})`} />
      {!plain && (
        <>
          <path d={band(8 * sz, 74 * sz)} fill="#b9fff0" opacity=".34" />
          <path d={band(2, 11 * sz)} fill="#ffffff" opacity=".85" />
          {[0, 1, 2, 3].map((q) => (
            <path
              key={q}
              d={inner((30 + q * 34) * sz, 0.85 - q * 0.17)}
              fill="none"
              stroke={q % 2 ? '#0f7fa3' : '#e9fffb'}
              strokeWidth={(q % 2 ? 6 : 5) * sz}
              strokeLinecap="round"
              strokeDasharray={[`${70 * sz} ${190 * sz} ${130 * sz} ${260 * sz}`, `${160 * sz} ${240 * sz} ${60 * sz} ${170 * sz}`, `${40 * sz} ${210 * sz} ${100 * sz} ${330 * sz}`, `${190 * sz} ${380 * sz}`][q]}
              strokeDashoffset={X * r.d + q * 97 - t * 26}
              opacity={q % 2 ? 0.2 : 0.55 - q * 0.12}
            />
          ))}
        </>
      )}
    </g>
  );
};
export const Sea: React.FC<{t: number; X?: number; amp?: number; from?: number; to?: number}> = ({t, X = 0, amp = 1, from = 0, to = 4}) => (
  <g>
    {SEA.map((_, i) => (i < from || i > to ? null : <Row key={i} i={i} t={t} X={X} amp={amp} />))}
  </g>
);

/* ---- the hero: a glass bottle with a letter inside. The letter has the face, the cork is the hat ---- */
export type BMood = 'hope' | 'happy' | 'joy' | 'wow' | 'sad' | 'brace' | 'peek' | 'flat';
const BODY = 'M-78 -58C-78 -112 -31 -118 -29 -158V-204H29V-158C31 -118 78 -112 78 -58V104Q78 134 46 134H-46Q-78 134 -78 104Z';
export const LetterFace: React.FC<{t: number; mood: BMood; lx?: number; ly?: number; seed?: number}> = ({t, mood, lx = 0, ly = 0, seed = 0}) => {
  const e = mood === 'wow' ? 1.25 : 1,
    joy = mood === 'joy';
  return (
    <g>
      {[-1, 1].map((d) => (
        <g key={d}>
          <ellipse cx={d * 34} cy={24} rx={9} ry={6} fill="#ff7d5e" opacity={mood === 'brace' ? 0.75 : 0.45} />
          {mood === 'brace' || (mood === 'peek' && d < 0) ? (
            <path d={`M${d * 21 - 11 * d} -8L${d * 21 + 7 * d} 0L${d * 21 - 11 * d} 8`} transform="translate(0 0)" stroke="#3a2410" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <Eye x={d * 21} y={0} r={15.5 * e} ry={20 * e} lx={lx} ly={ly} p={mood === 'wow' ? 0.5 : 0.7} skin="#fdeec6" pc="#35200e" w="#ffffff" closed={joy ? 1 : blink(t, seed)} happy={joy} lid={mood === 'flat' ? 0.45 : 0} line="#3a2410" />
          )}
          <path
            d={mood === 'sad' ? `M${d * 10} -34L${d * 32} -27` : mood === 'brace' ? `M${d * 9} -19L${d * 32} -29` : mood === 'flat' ? `M${d * 9} -28H${d * 32}` : `M${d * 11} ${-31 * e}Q${d * 22} ${-39 * e} ${d * 33} ${-30 * e}`}
            stroke="#3a2410"
            strokeWidth={4.6}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      ))}
      {joy ? (
        <Laugh x={0} y={23} w={34} h={19} />
      ) : mood === 'wow' ? (
        <ellipse cy={35} rx={7} ry={9} fill="#7c2f1a" />
      ) : mood === 'brace' ? (
        <path d="M-13 33l6 -5l6 5l6 -5l6 5" stroke="#3a2410" strokeWidth={4.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d={mood === 'sad' ? 'M-10 37Q0 28 10 37' : mood === 'flat' || mood === 'peek' ? 'M-9 33H9' : mood === 'happy' ? 'M-14 28Q0 45 14 28' : 'M-10 30Q0 39 10 30'} stroke="#3a2410" strokeWidth={4.8} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
/** the rolled letter itself, tied with the yellow ribbon */
export const Letter: React.FC<{t: number; mood: BMood; lx?: number; ly?: number}> = ({t, mood, lx = 0.4, ly = 0}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M-47 -66Q0 -80 47 -66V114Q0 128 -47 114Z" fill="url(#gRoll)" stroke="#8a5a26" strokeWidth={4} />
      <ellipse cy={-66} rx={47} ry={13} fill="#fff6dc" stroke="#8a5a26" strokeWidth={4} />
      <path d="M-30 -66Q-26 -74 0 -74Q28 -73 27 -65Q22 -58 0 -59Q-14 -60 -13 -65Q-8 -70 4 -68" stroke="#b78a4e" strokeWidth={3.4} fill="none" />
      <path d="M34 -60Q40 20 34 112" stroke="#c79f60" strokeWidth={3} fill="none" opacity=".7" />
      <path d="M-47.5 66Q0 80 47.5 66V86Q0 100 -47.5 86Z" fill="url(#gRib)" stroke="#8a5a26" strokeWidth={3} />
      <g transform="translate(0 84)" fill="#ffdf52" stroke="#8a5a26" strokeWidth={3}>
        <path d="M0 0Q-26 -20 -30 -2Q-28 12 0 0ZM0 0Q26 -20 30 -2Q28 12 0 0Z" />
        <circle r={6} />
      </g>
      <g transform="translate(0 -6)">
        <LetterFace t={t} mood={mood} lx={lx} ly={ly} />
      </g>
  </g>
);
/** x, y = the point of the bottle that sits at the water line. a = lean. level = the slope of the water seen through the glass */
export const Bottle: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: BMood; lx?: number; ly?: number; cork?: number; hat?: number; sx?: number; sy?: number; sea?: boolean; empty?: boolean; o?: number; flower?: number; open?: boolean; wet?: number; top?: any}> = ({
  t, x, y, s = 1, a = 0, mood = 'hope', lx = 0.4, ly = 0, cork = 0, hat = 0, sx = 1, sy = 1, sea = true, empty, o = 1, flower = 0, open, wet = 26, top,
}) => {
  if (o <= 0 || s <= 0) return null;
  const w = wet + sn(t, 1.7) * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * sx} ${s * sy})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      <clipPath id="cpB">
        <path d={BODY} />
      </clipPath>
      <path d={BODY} fill="url(#gBody)" />
      <g clipPath="url(#cpB)">
        {/* what the round glass does to the view behind it: the sea stands higher, tilts the other way and is brighter */}
        {sea && (
          <g transform={`rotate(${-a * 1.7})`}>
            <path d={`M-220 ${w}Q-60 ${w - 20} 0 ${w - 8}T220 ${w - 4}V260H-220Z`} fill="url(#gRefr)" />
            <path d={`M-220 ${w}Q-60 ${w - 20} 0 ${w - 8}T220 ${w - 4}`} stroke="#fff" strokeWidth={5} fill="none" opacity=".9" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${-70 + i * 34 + sn(t, 2.3, i * 0.3) * 8} ${66 + i * 16}q22 ${-10 + sn(t, 1.4, i * 0.2) * 6} 46 0`} stroke="#eafffa" strokeWidth={5} fill="none" opacity=".7" />
            ))}
          </g>
        )}
        <path d="M-90 20Q-40 60 0 140H-90Z" fill="#ffd9f0" opacity=".25" />
        <path d="M90 -30Q48 30 60 140H90Z" fill="#fff3a0" opacity=".28" />
      </g>
      {!empty && (
        <g transform={`rotate(${sn(t, 2.1) * 1.4}) translate(0 ${sn(t, 1.7, 0.2) * 1.5})`}>
          <Letter t={t} mood={mood} lx={lx} ly={ly} />
        </g>
      )}
      {flower > 0 && (
        <g transform={`translate(0 120) scale(${flower}) rotate(${sn(t, 3.2) * 2})`}>
          <path d="M0 0Q-14 -150 6 -330" stroke="#4d9a4f" strokeWidth={10} fill="none" />
          <path d="M-4 -110Q-58 -130 -66 -180Q-14 -170 -4 -110Z" fill="#7cc46a" stroke="#2f6b3a" strokeWidth={4} />
          <g transform="translate(6 -352)">
            {[...Array(9)].map((_, i) => (
              <ellipse key={i} cx={0} cy={-38} rx={17} ry={34} transform={`rotate(${i * 40 + sn(t, 4) * 3})`} fill={i % 2 ? '#ffd838' : '#ffe76e'} stroke="#b87d08" strokeWidth={3.4} />
            ))}
            <circle r={21} fill="#f08a3c" stroke="#a4551a" strokeWidth={4} />
          </g>
        </g>
      )}
      {/* the front of the glass */}
      <g fill="none" clipPath="url(#cpB)">
        <path d="M-60 -46Q-62 -88 -34 -106" stroke="#fff" strokeWidth={11} opacity=".95" />
        <path d="M-61 -26V72" stroke="#fff" strokeWidth={11} opacity=".9" />
        <path d="M-61 92V100" stroke="#fff" strokeWidth={10} opacity=".9" />
        <path d="M-43 -30V40" stroke="#fff" strokeWidth={4} opacity=".45" />
        <path d="M62 -40Q67 30 60 96Q50 118 22 120" stroke="#d8fff9" strokeWidth={7} opacity=".85" />
        <path d="M-17 -196V-150" stroke="#fff" strokeWidth={8} opacity=".9" />
        <path d="M18 -190V-160" stroke="#d8fff9" strokeWidth={5} opacity=".7" />
        <path d="M-70 122Q0 104 70 122" stroke="#17798a" strokeWidth={5} opacity=".5" />
        <path d="M-40 128Q0 119 40 128" stroke="#eafffb" strokeWidth={5} opacity=".85" />
        <path d="M70 -20Q74 30 69 80" stroke="#ffb3d1" strokeWidth={4} opacity=".55" />
        <path d="M-72 -20Q-75 30 -71 80" stroke="#fff08a" strokeWidth={4} opacity=".55" />
      </g>
      <path d={BODY} fill="none" stroke="#125a6b" strokeWidth={6.5} />
      {!open && (
        <g transform={`translate(0 ${-206 - cork}) rotate(${cork ? sn(t, 0.5) * 8 : 0})`}>
          <path d="M-21 14L-27 -42Q0 -51 27 -42L21 14Z" fill="url(#gCork)" stroke="#6b3d14" strokeWidth={5} />
          <ellipse cy={-42} rx={27} ry={7.5} fill="#f3cb92" stroke="#6b3d14" strokeWidth={4.5} />
          {[[-9, -22, 3.5], [9, -12, 3], [12, -30, 2.6], [-13, -4, 2.6]].map(([cx, cy, r]) => (
            <ellipse key={cx} cx={cx} cy={cy} rx={r * 1.3} ry={r} fill="#8a5322" />
          ))}
          {hat > 0 && (
            <g transform={`translate(0 -42) scale(${hat})`}>
              <path d="M-42 8Q-52 -14 -30 -20Q-24 -46 2 -44Q28 -46 32 -20Q52 -14 42 8Q34 18 22 9Q10 20 -2 10Q-14 20 -24 9Q-36 18 -42 8Z" fill="#ffffff" stroke="#6fb2c8" strokeWidth={4} />
              <path d="M-20 -24Q-14 -36 0 -36" stroke="#cfeaf2" strokeWidth={5} fill="none" />
            </g>
          )}
        </g>
      )}
      <path d="M-35 -206H35Q40 -206 40 -199V-190Q40 -183 35 -183H-35Q-40 -183 -40 -190V-199Q-40 -206 -35 -206Z" fill="#8fe3df" fillOpacity=".75" stroke="#125a6b" strokeWidth={5.5} />
      <path d="M-28 -198H-6" stroke="#fff" strokeWidth={5} />
      {top && <g transform={`translate(0 -250) rotate(${-a})`}>{top}</g>}
    </g>
  );
};
/** the bottle on the swell of row 3, with the near water in front of its foot */
export const Afloat: React.FC<{t: number; X?: number; x: number; amp?: number; s?: number; lean?: number; mood?: BMood; lx?: number; ly?: number; cork?: number; hat?: number; dy?: number; sx?: number; sy?: number; wake?: number; over?: boolean; o?: number; still?: number; top?: any}> = ({
  t, X = 0, x, amp = 1, s = 1, lean = 12, dy = 0, wake = 1, over = true, still = 0, ...b
}) => {
  const y = water(3, x, t, X, amp)[0],
    g = (Math.atan2(water(3, x + 60, t, X, amp)[0] - water(3, x - 60, t, X, amp)[0], 120) * 180) / Math.PI,
    a = lean + (g * 0.9 + sn(t, 2.3) * 5) * (1 - still);
  return (
    <g>
      <Bottle t={t} x={x} y={y - 48 * s + dy} s={s} a={a} {...b} />
      {over && (
        <>
          <Row i={3} t={t} X={X} amp={amp} dy={24 * s} o={0.62} />
          <g fill="none" stroke="#fff" strokeLinecap="round">
            {[0, 1, 2].map((i) => {
              const q = (t * 0.55 + i / 3) % 1;
              return <ellipse key={i} cx={x} cy={y + 34 * s} rx={(88 + q * 120) * s} ry={(15 + q * 22) * s} strokeWidth={7 * s * (1 - q)} opacity={(1 - q) * 0.9} />;
            })}
            {wake > 0 &&
              [0, 1, 2].map((i) => (
                <path key={'w' + i} d={curve([...Array(9)].map((_, k) => [x - (110 + k * 58) * s, water(3, x - (110 + k * 58) * s, t, X, amp)[0] + (26 + i * 24 + k * i * 5) * s] as P))} strokeWidth={(8 - i * 2) * s} opacity={(0.75 - i * 0.2) * wake} strokeDasharray={`${70 * s} ${26 * s} ${30 * s} ${40 * s}`} strokeDashoffset={-t * 170} />
              ))}
          </g>
        </>
      )}
    </g>
  );
};
/** a name that floats on the water, letter by letter. to + flip: the letters turn over into another name */
export const SeaWord: React.FC<{t: number; X?: number; x: number; word: string; to?: string; flip?: number; s?: number; amp?: number; row?: number; o?: number; rise?: number; dy?: number}> = ({
  t, X = 0, x, word, to, flip = 0, s = 170, amp = 1, row = 2, o = 1, rise = 1, dy = 0,
}) => {
  const n = Math.max(word.length, (to || '').length),
    pad = (q: string) => ' '.repeat(Math.floor((n - q.length) / 2)) + q + ' '.repeat(Math.ceil((n - q.length) / 2)),
    A = pad(word),
    B = pad(to || word),
    sp = s * 0.86;
  if (x + (n * sp) / 2 < -500 || x - (n * sp) / 2 > 2400 || o <= 0) return null;
  return (
    <g opacity={o}>
      {[...A].map((_, i) => {
        const lx = x + (i - (n - 1) / 2) * sp,
          f = cl(flip * (1 + n * 0.12) - i * 0.12),
          ch = f < 0.5 ? A[i] : B[i],
          y = water(row, lx, t, X, amp)[0],
          g = (Math.atan2(water(row, lx + 40, t, X, amp)[0] - water(row, lx - 40, t, X, amp)[0], 80) * 180) / Math.PI,
          up = popIn(rise * 1.6 - i * 0.06, 0, 0.5);
        if (ch === ' ') return null;
        return (
          <g key={i} transform={`translate(${lx} ${y + dy + (1 - up) * s * 1.1}) rotate(${g * 0.8 + sn(t, 2.7, i * 0.17) * 3}) scale(${Math.min(1, up * 1.4)} ${Math.min(1, up * 1.4)}) scale(1 ${Math.abs(Math.cos(f * Math.PI)) * 0.98 + 0.02})`}>
            <text textAnchor="middle" y={s * 0.2} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#1a86a6" stroke="#1a86a6" strokeWidth={s * 0.12} strokeLinejoin="round" transform={`translate(${s * 0.03} ${s * 0.06})`}>
              {ch}
            </text>
            <text textAnchor="middle" y={s * 0.2} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={f < 0.5 && to ? '#ffffff' : to ? '#fff2a8' : '#ffffff'} stroke="#0e5c78" strokeWidth={s * 0.09} strokeLinejoin="round" paintOrder="stroke">
              {ch}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/* ---- the Earth: a globe that can unroll into an equal-area map. Coastlines only ---- */
const rad = Math.PI / 180,
  M3 = Math.sqrt(3) / 2;
/** Equal Earth projection, centred on 162 E, in Earth radii */
export const flat = (lon: number, lat: number): P => {
  const l = (lon - 162) * rad,
    q = Math.asin(M3 * Math.sin(lat * rad)),
    q2 = q * q,
    q6 = q2 * q2 * q2;
  return [(l * Math.cos(q)) / (M3 * (1.340264 + 3 * -0.081106 * q2 + q6 * (7 * 0.000893 + 9 * 0.003796 * q2))), -q * (1.340264 + -0.081106 * q2 + q6 * (0.000893 + 0.003796 * q2))];
};
/** the globe as seen from above lon0, lat0. The third number is how far the point faces us */
export const ball = (lon: number, lat: number, lon0: number, lat0: number): [number, number, number] => {
  const c = Math.cos(lat * rad),
    s = Math.sin(lat * rad),
    d = (lon - lon0) * rad,
    c0 = Math.cos(lat0 * rad),
    s0 = Math.sin(lat0 * rad);
  return [c * Math.sin(d), -(c0 * s - s0 * c * Math.cos(d)), s0 * s + c0 * c * Math.cos(d)];
};
const RIM: P[] = [...Array(46)].map((_, i): P => [342, 90 - i * 4]).concat([...Array(46)].map((_, i): P => [-18, -90 + i * 4]));
export const LANDC: Record<string, string> = {africa: '#ffc94d', europe: '#c3a6f0', asia: '#ff9a72', northamerica: '#7ed08a', southamerica: '#43c2a2', oceania: '#ff8aa6', antarctica: '#ffffff', greenland: '#7ed08a'};
export type Earthy = {x: number; y: number; r: number; lon?: number; lat?: number; u?: number; fr?: number};
/** where a place on Earth lands on the screen, and whether it is on the near side */
export const spot = (e: Earthy, lon: number, lat: number): [number, number, number] => {
  const u = e.u ?? 0,
    [fx, fy] = flat(lon, lat),
    fr = e.fr ?? e.r * 0.62;
  if (u > 0) {
    // it opens round the line 162 E: the hidden side comes out from behind the rim
    const open = Math.max(0.02, 1 - u),
      l = cl((lon - 162) * rad * open, -Math.PI / 2, Math.PI / 2),
      px = (Math.cos(lat * rad) * Math.sin(l)) / Math.max(open, 0.45),
      py = -Math.sin(lat * rad);
    return [e.x + mix(px * e.r, fx * fr, u), e.y + mix(py * e.r, fy * fr, u), Math.abs(l) >= Math.PI / 2 - 0.001 ? 0 : 1];
  }
  const [bx, by, bz] = ball(lon, lat, e.lon ?? 160, e.lat ?? 0),
    k = bz < 0 ? 1 / Math.max(0.001, Math.hypot(bx, by)) : 1;
  return [e.x + bx * k * e.r, e.y + by * k * e.r, bz];
};
export const Earth: React.FC<Earthy & {t: number; tint?: (k: string) => number; land?: number; children?: any; flatSea?: string; halo?: boolean; shrink?: number}> = ({t, tint, land = 1, children, flatSea = '#6fd6de', halo = true, shrink, ...e}) => {
  const u = e.u ?? 0;
  const sea =
    'M' +
    RIM.map(([lo, la]) => {
      const [x, y] = spot({...e, u: Math.max(u, 0.001)}, lo, la);
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join('L') +
    'Z';
  const paths = Object.entries(LAND).map(([k, rings]) => {
    let d = '';
    for (const r of rings) {
      let near = u > 0,
        q = '';
      for (let i = 0; i < r.length; i += 2) {
        const p = spot(e, r[i], r[i + 1]);
        if (p[2] > 0) near = true;
        q += (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
      }
      if (near) d += q + 'Z';
    }
    return [k, d] as const;
  });
  const b = e.r / 400,
    cid = `cpE${Math.round(e.x)}_${Math.round(e.y)}_${tint ? 1 : 0}`;
  return (
    <g>
      {u < 1 && halo && <circle cx={e.x} cy={e.y} r={e.r * 1.07} fill="#e9fffd" opacity={0.55 * (1 - u)} />}
      {u <= 0 ? <circle cx={e.x} cy={e.y} r={e.r} fill="url(#gOcean)" stroke={INK} strokeWidth={Math.max(3, 7 * b)} /> : <path d={sea} fill={mixc('#4fcbd8', flatSea, u)} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      <clipPath id={cid}>
        <circle cx={e.x} cy={e.y} r={e.r} />
      </clipPath>
      <g clipPath={u > 0 ? undefined : `url(#${cid})`} opacity={land}>
        <path d={paths.map((p) => p[1]).join('')} fill="none" stroke="#d6fffa" strokeWidth={Math.max(5, 20 * b)} strokeLinejoin="round" opacity=".6" />
        <path d={paths.map((p) => p[1]).join('')} fill="none" stroke="#b98f4d" strokeWidth={Math.max(3, 7 * b)} strokeLinejoin="round" />
        {paths.map(([k, d]) => {
          const g = tint ? tint(k) : 0,
            c = k === 'antarctica' || k === 'greenland' ? mixc('#fdfefe', LANDC[k], g) : mixc('#fbe6b4', LANDC[k], g);
          return <path key={k} d={d} fill={c} stroke={mixc(c, INK, g)} strokeWidth={0.8 + g * Math.max(1.6, 3.4 * b)} strokeLinejoin="round" />;
        })}
      </g>
      {children}
      {u < 1 && (
        <g opacity={1 - u}>
          <path d={`M${e.x - e.r * 0.72} ${e.y - e.r * 0.42}A${e.r * 0.85} ${e.r * 0.85} 0 0 1 ${e.x - e.r * 0.2} ${e.y - e.r * 0.83}`} stroke="#fff" strokeWidth={e.r * 0.055} fill="none" strokeLinecap="round" opacity=".75" />
          <path d={`M${e.x + e.r * 0.2} ${e.y - e.r * 0.98}A${e.r} ${e.r} 0 0 1 ${e.x + e.r * 0.2} ${e.y + e.r * 0.98}A${e.r * 1.35} ${e.r * 1.35} 0 0 0 ${e.x + e.r * 0.2} ${e.y - e.r * 0.98}Z`} fill="#155d8a" opacity=".16" />
        </g>
      )}
    </g>
  );
};
/* the voyage: one loop, always with the real currents. Longitudes run on, so that the line never jumps */
const WAY: [number, number][] = [[74, 9], [80, -14], [88, -38], [112, -54], [150, -59], [185, -58], [214, -44], [222, -18], [205, 12], [187, 38], [182, 55], [190.6, 65.8], [192, 74], [215, 84], [345, 83], [352, 77], [340, 70], [329, 65], [318, 57], [322, 40], [328, 14], [331, -12], [345, -34], [378, -40], [402, -34], [420, -14], [432, 6]];
const vec = ([lo, la]: [number, number]) => [Math.cos(la * rad) * Math.cos(lo * rad), Math.cos(la * rad) * Math.sin(lo * rad), Math.sin(la * rad)];
export const ROUTE: [number, number][] = (() => {
  const V = WAY.map(vec),
    o: [number, number][] = [];
  for (let i = 0; i < V.length - 1; i++)
    for (let k = 0; k < 12; k++) {
      const q = k / 12,
        p = [V[Math.max(0, i - 1)], V[i], V[i + 1], V[Math.min(V.length - 1, i + 2)]],
        v = [0, 1, 2].map((c) => 0.5 * (2 * p[1][c] + (p[2][c] - p[0][c]) * q + (2 * p[0][c] - 5 * p[1][c] + 4 * p[2][c] - p[3][c]) * q * q + (3 * p[1][c] - p[0][c] - 3 * p[2][c] + p[3][c]) * q * q * q)),
        lo = Math.atan2(v[1], v[0]) / rad;
      o.push([lo < -18 ? lo + 360 : lo, Math.atan2(v[2], Math.hypot(v[0], v[1])) / rad]);
    }
  o.push([72, 6]);
  return o;
})();
/** a point of the voyage: leg = the number of the stop in WAY, with decimals */
export const legAt = (leg: number): [number, number] => {
  const q = cl(leg / (WAY.length - 1)) * (ROUTE.length - 1),
    i = Math.min(ROUTE.length - 2, Math.floor(q)),
    f = q - i,
    [a, b] = [ROUTE[i], ROUTE[i + 1]];
  let d = b[0] - a[0];
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return [a[0] + d * f, mix(a[1], b[1], f)];
};
export const Trail: React.FC<{e: Earthy; leg: number; w?: number; c?: string; from?: number}> = ({e, leg, w = 8, c = '#ff6b4a', from = 0}) => {
  const n = WAY.length - 1,
    N = Math.floor((leg / n) * (ROUTE.length - 1)),
    dots = [];
  for (let i = Math.floor((from / n) * (ROUTE.length - 1)); i <= N; i += 2) {
    const [x, y, z] = spot(e, ROUTE[i][0], ROUTE[i][1]);
    // on the flat map the very top is stretched wide: leave those few steps out
    if (e.u === 1 && ROUTE[i][1] > 78) continue;
    if (z > 0.03) dots.push(<circle key={i} cx={x} cy={y} r={w} fill={c} stroke="#fff" strokeWidth={w * 0.4} />);
  }
  return <g>{dots}</g>;
};
export const EName: React.FC<{e: Earthy; lon: number; lat: number; s: number; o?: number; children: string}> = ({e, lon, lat, s, o = 1, children}) => {
  const [x, y, z] = spot(e, lon, lat);
  return z < 0.25 || o <= 0 ? null : (
    <g opacity={o * cl((z - 0.25) * 6)}>
      {children.split('|').map((w, i, a) => (
        <text key={i} x={x} y={y + (i - (a.length - 1) / 2) * s * 1.05 + s * 0.34} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#ffffff" stroke="#0e5c78" strokeWidth={s * 0.2} strokeLinejoin="round" paintOrder="stroke">
          {w}
        </text>
      ))}
    </g>
  );
};
/** a small globe in the corner: where the bottle is now */
export const Where: React.FC<{t: number; a: number; b: number; leg: number; x?: number; y?: number; r?: number}> = ({t, a, b, leg, x = 1722, y = 196, r = 118}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.45) * (1 - pr(t, b - 0.25, b)),
    [lon, lat] = legAt(leg),
    e = {x: 0, y: 0, r, lon, lat: lat * 0.75},
    [bx, by] = spot(e, lon, lat);
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.4) * 5}) scale(${p})`}>
      <circle r={r + 15} fill="#fff" stroke={INK} strokeWidth={5} />
      <Earth t={t} {...e} halo={false}>
        <Trail e={e} leg={leg} w={4} />
      </Earth>
      <circle cx={bx} cy={by} r={13 + 9 * Math.abs(sn(t, 1.4))} fill="#ff6b4a" opacity=".35" />
      <g transform={`translate(${bx} ${by}) rotate(18) scale(.17)`}>
        <path d={BODY} fill="#eafffb" stroke="#0e4b5c" strokeWidth={22} />
        <rect x={-30} y={-262} width={60} height={64} rx={10} fill="#d99a55" stroke="#0e4b5c" strokeWidth={18} />
        <rect x={-42} y={-60} width={84} height={160} rx={10} fill="#ffd94f" />
      </g>
    </g>
  );
};

/* ---- one piece of land, seen from the air and standing in the water ---- */
const seen = (ring: number[], lon0: number, lat0: number): P[] => {
  const o: P[] = [];
  for (let i = 0; i < ring.length; i += 2) {
    const [x, y] = ball(ring[i], ring[i + 1], lon0, lat0);
    o.push([x, y]);
  }
  return o;
};
const GL = seen(GREENLAND, -41, 72),
  AF = seen(AFRICA, 20, -20);
/** a smooth line that goes right round Greenland, a little way out at sea */
export const GRING: P[] = (() => {
  const N = 72,
    m = [...Array(N)].map((_, i) => {
      const a = (i / N) * TAU;
      let q = 0;
      for (const [x, y] of GL) {
        const d = Math.atan2(y, x) - a,
          c = Math.cos(d);
        if (c > 0.93) q = Math.max(q, Math.hypot(x, y));
      }
      return q + 0.045;
    });
  return [...Array(N + 1)].map((_, i) => {
    const a = (i / N) * TAU,
      r = [-3, -2, -1, 0, 1, 2, 3].reduce((s, k) => s + m[(i + k + N * 2) % N], 0) / 7;
    return [Math.cos(a) * r, Math.sin(a) * r] as P;
  });
})();
export const Isle: React.FC<{which: 'greenland' | 'africa'; x: number; y: number; k: number; tilt?: number; h?: number; rise?: number}> = ({which, x, y, k, tilt = 0.6, h = 40, rise = 1}) => {
  const pts = which === 'greenland' ? GL : AF,
    d = (f = 1) => 'M' + pts.map(([a, b]) => `${(a * k * f).toFixed(1)} ${(b * k * f * tilt).toFixed(1)}`).join('L') + 'Z',
    H = h * rise,
    ice = which === 'greenland';
  const D = d();
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <path d={D} fill="none" stroke="#d8fffa" strokeWidth={70} opacity=".4" />
      <path d={D} fill="none" stroke="#eafffc" strokeWidth={34} opacity=".7" />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={D} transform={`translate(0 ${-H * (i / 9)})`} fill={ice ? mixc('#6fa9b8', '#c9ecf2', i / 8) : mixc('#b9803e', '#e6b45e', i / 8)} stroke={i ? 'none' : INK} strokeWidth={7} />
      ))}
      <g transform={`translate(0 ${-H})`}>
        <path d={D} fill={ice ? '#a9d08a' : '#f6d488'} stroke={INK} strokeWidth={5} />
        <clipPath id={'cp' + which}>
          <path d={D} />
        </clipPath>
        <g clipPath={`url(#cp${which})`}>
          {ice ? (
            <>
              <path d={d(0.86)} fill="#dff4f8" transform={`translate(0 ${-H * 0.1})`} />
              <path d={d(0.78)} fill="#ffffff" transform={`translate(0 ${-H * 0.35})`} />
              {[...Array(9)].map((_, i) => (
                <path key={i} d={`M${-0.12 * k + i * 0.026 * k} ${(-0.2 + rnd(i) * 0.32) * k * tilt}q${0.03 * k} ${-0.012 * k} ${0.06 * k} ${0.004 * k}`} stroke="#b7e0ea" strokeWidth={6} fill="none" strokeLinecap="round" />
              ))}
            </>
          ) : (
            <>
              <path d={d(0.9)} fill="#c9d977" opacity=".7" />
              {[...Array(26)].map((_, i) => (
                <g key={i} transform={`translate(${(rnd(i) - 0.5) * 0.5 * k} ${(rnd(i * 3) * 0.7 - 0.45) * k * tilt})`}>
                  <ellipse rx={16} ry={11} fill="#6cb265" stroke="#3d7f4c" strokeWidth={3} />
                  <ellipse cx={14} cy={5} rx={11} ry={8} fill="#86c777" stroke="#3d7f4c" strokeWidth={3} />
                </g>
              ))}
            </>
          )}
        </g>
      </g>
    </g>
  );
};

/* ---- animals ---- */
/** deadpan. It faces left; origin = its eye. aim = where the tail points, in degrees */
export const Whale: React.FC<{t: number; x: number; y: number; s?: number; look?: number; ly?: number; lid?: number; swim?: number; aim?: number; flip?: boolean; up?: boolean}> = ({t, x, y, s = 1, look = 0, ly = 0, lid = 0.44, swim = 1, aim, flip, up}) => {
  const w = sn(t, 2.8) * 5 * swim,
    tail = aim ?? w * 1.8;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${w * 0.16})`} strokeLinejoin="round" strokeLinecap="round" stroke="#1d4766" strokeWidth={7}>
      {/* tail; up = it stands out of the water instead, see Fluke */}
      <g transform={`translate(640 -20) rotate(${tail * 0.55})`} display={up ? 'none' : undefined}>
        <path d="M-60 -92Q90 -66 190 -20L190 14Q60 40 -60 78Z" fill="url(#gWhale)" />
        <g transform={`translate(186 -4) rotate(${tail * 0.6})`}>
          <path d="M-14 -18Q30 -40 60 -110Q130 -170 214 -160Q176 -104 128 -64Q92 -30 78 0Q96 30 134 62Q180 100 214 150Q128 158 62 100Q30 40 -14 18Z" fill="url(#gWhale)" />
          <path d="M70 -96Q120 -136 176 -142M70 88Q122 126 176 132" fill="none" stroke="#8fc0dc" strokeWidth={6} opacity=".8" />
        </g>
      </g>
      {/* far fin */}
      <g transform={`translate(96 92) rotate(${-24 + w})`}>
        <path d="M-40 0Q-60 90 20 210Q40 226 48 200Q52 90 46 0Z" fill="#a9cbdc" />
      </g>
      <path d="M-236 34Q-250 -44 -150 -92Q40 -196 300 -168Q520 -148 700 -84Q720 20 660 52Q470 172 210 184Q-40 190 -150 126Q-226 84 -236 34Z" fill="url(#gWhale)" />
      <path d="M-236 34Q-150 74 -34 64Q80 60 150 96Q300 150 470 124Q360 182 210 184Q-40 190 -150 126Q-226 84 -236 34Z" fill="url(#gBelly)" strokeWidth={5} />
      <g fill="none" stroke="#8db9cd" strokeWidth={5}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${-206 + i * 26} ${66 + i * 19}Q${-60 + i * 20} ${98 + i * 17} ${110 + i * 34} ${104 + i * 14}`} />
        ))}
      </g>
      <path d="M-236 34Q-150 74 -34 64Q0 60 16 44" fill="none" strokeWidth={7} />
      <path d="M430 -160Q470 -216 526 -214Q508 -176 540 -138Z" fill="#5b93bd" />
      <path d="M-120 -88Q60 -176 300 -148" fill="none" stroke="#b5dcef" strokeWidth={12} opacity=".8" />
      {[[-196, -20], [-170, -48], [-136, -66], [-150, -22], [-110, -46], [-92, -78], [-66, -56]].map(([a, b], i) => (
        <g key={i}>
          <circle cx={a} cy={b} r={9} fill="#7fb0cf" strokeWidth={4} />
          <circle cx={a - 2} cy={b - 3} r={3} fill="#d5edf7" stroke="none" />
        </g>
      ))}
      {/* the eye that has seen everything */}
      <ellipse rx={35} ry={33} fill="#6ba0c6" strokeWidth={5} />
      <g>
        <clipPath id="cpW">
          <ellipse rx={27} ry={25} />
        </clipPath>
        <g clipPath="url(#cpW)" stroke="none">
          <rect x={-30} y={-30} width={60} height={60} fill="#fff" />
          <circle cx={look * 13} cy={4 + ly * 8} r={14} fill="#1b2f45" />
          <circle cx={look * 13 + 5} cy={-1 + ly * 8} r={4.5} fill="#fff" />
          <rect x={-32} y={-60} width={64} height={35 + 50 * Math.max(lid, blink(t, 0.7))} fill="#6ba0c6" />
        </g>
        <path d={`M-29 ${-25 + 50 * Math.max(lid, blink(t, 0.7))}H29`} strokeWidth={6} />
        <ellipse rx={27} ry={25} fill="none" strokeWidth={5} />
      </g>
      <path d="M-34 -50H32" strokeWidth={8} />
      {/* near fin, long and pale */}
      <g transform={`translate(160 96) rotate(${10 + w * 1.6})`}>
        <path d="M-46 -8Q-70 110 -8 250Q18 304 46 292Q62 270 56 210Q66 90 58 -6Z" fill="url(#gBelly)" />
        <path d="M-40 60q-14 6 -10 22M-34 120q-14 8 -8 24M-18 180q-12 10 -4 24" fill="none" stroke="#8db9cd" strokeWidth={5} />
      </g>
    </g>
  );
};
export const Penguin: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; walk?: number; foot?: number; up?: number; flip?: boolean; lx?: number; joy?: boolean}> = ({t, x, y, s = 1, seed = 0, walk = 0, foot = 0, up = 0, flip, lx = -0.6, joy}) => {
  const w = Math.sin(t * 9 + seed * 5) * walk;
  return (
    <g transform={`translate(${x} ${y - up}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round" stroke="#16293c" strokeWidth={5}>
      <ellipse cy={up / s + 2} rx={48} ry={8} fill="#5f9fb8" opacity=".35" stroke="none" />
      <g transform={`rotate(${w * 7 + sn(t, 3, seed) * 1.5})`}>
        <path d={`M-30 -6l-10 ${8 - Math.max(0, w) * 10}h30z`} fill="#ff9d3c" />
        <g transform={`translate(16 -26) rotate(${foot * 62})`}>
          <path d="M0 0V18" stroke="#16293c" strokeWidth={18} />
          <path d="M0 0V18" stroke="#ff9d3c" strokeWidth={9} />
          <path d="M-4 18l-14 10h38l-10 -10z" fill="#ff9d3c" />
        </g>
        <path d="M-52 -58Q-52 -168 0 -172Q52 -168 52 -58Q52 -2 0 -2Q-52 -2 -52 -58Z" fill="url(#gPeng)" />
        <path d="M-38 -56Q-40 -112 -6 -122Q32 -112 32 -56Q32 -12 -4 -12Q-38 -12 -38 -56Z" fill="#fff" stroke="none" />
        <path d={`M-50 -96Q-82 ${-70 - (joy ? 60 : 0)} -76 ${-36 - (joy ? 96 : 0) + w * 6}Q-60 -40 -46 -62Z`} fill="url(#gPeng)" />
        <path d={`M50 -96Q82 ${-70 - (joy ? 60 : 0)} 76 ${-36 - (joy ? 96 : 0) - w * 6}Q60 -40 46 -62Z`} fill="url(#gPeng)" />
        {[-20, 14].map((d, i) => (
          <g key={d}>
            <circle cx={d} cy={-140} r={11} fill="#fff" strokeWidth={3} />
            {blink(t, seed) > 0.6 ? <path d={`M${d - 7} -140h14`} strokeWidth={4} /> : <circle cx={d + lx * 4} cy={-139} r={5.5} fill="#16293c" stroke="none" />}
          </g>
        ))}
        <path d="M-12 -128L-34 -118L-6 -112Z" fill="#ff9d3c" strokeWidth={4} />
      </g>
    </g>
  );
};
/** aim = where its wings point: -1 left, 1 right, 0 both ways */
export const Gull: React.FC<{t: number; x: number; y: number; s?: number; fly?: number; point?: number; look?: number; flip?: boolean}> = ({t, x, y, s = 1, fly = 0, point = 0, look = 0.5, flip}) => {
  const f = Math.sin(t * 13) * 34 * fly,
    wing = (d: number) => {
      const spread = Math.max(fly, point),
        k = d < 0 ? point : point,
        tipY = mix(-14, mix(-52 - f, -44, k), spread),
        tipX = mix(40, 118, spread);
      return <path d={`M${d * 18} -44Q${d * mix(46, 66, spread)} ${mix(-44, -84 - f * 0.5, spread * (1 - k * 0.4))} ${d * tipX} ${tipY}Q${d * mix(44, 74, spread)} ${mix(-2, -26 - f * 0.4, spread)} ${d * 20} -18Z`} fill="#dfe9ef" />;
    };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke="#23465a" strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-8 -10V4M8 -10V4" stroke="#ff9d3c" strokeWidth={6} />
      {wing(-1)}
      {wing(1)}
      <path d="M-32 -34Q-30 -70 0 -84Q30 -70 32 -34Q26 -4 0 -4Q-26 -4 -32 -34Z" fill="#fff" />
      <g transform={`translate(0 -92) rotate(${look * 8})`}>
        <circle r={27} fill="#fff" />
        <path d={`M${look * 10 - 6} 2L${look * 48} 8L${look * 10 - 2} 16Z`} fill="#ffb03a" />
        {[-10, 11].map((d) => (
          <g key={d}>
            <circle cx={d + look * 4} cy={-5} r={7.5} fill="#fff" strokeWidth={3} />
            <circle cx={d + look * 7} cy={-5} r={3.6} fill="#23465a" stroke="none" />
          </g>
        ))}
      </g>
    </g>
  );
};
export const Turtle: React.FC<{t: number; x: number; y: number; s?: number; a?: number; look?: number; wow?: number}> = ({t, x, y, s = 1, a = 0, look = 0.5, wow = 0}) => {
  const f = sn(t, 1.9) * 20;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#355a3a" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-60 30Q-130 ${52 + f} -150 ${26 + f}Q-112 6 -58 8Z`} fill="url(#gTurt)" />
      <g transform="translate(128 -4)">
        <path d="M-46 -20Q-6 -50 34 -36Q66 -22 60 6Q50 34 6 32Q-26 32 -46 22Z" fill="url(#gTurt)" />
        <ellipse cx={26} cy={-10} rx={13 + wow * 3} ry={15 + wow * 4} fill="#fff" strokeWidth={4} />
        <circle cx={26 + look * 6} cy={-8} r={7} fill="#22382a" stroke="none" />
        <circle cx={29 + look * 6} cy={-11} r={2.4} fill="#fff" stroke="none" />
        <path d={wow > 0.5 ? 'M46 14q6 6 0 10' : 'M34 16Q48 20 56 8'} fill="none" strokeWidth={4.5} />
        <path d="M12 -34Q26 -44 40 -34" fill="none" strokeWidth={5} />
      </g>
      <path d="M-104 20Q-96 -84 16 -88Q104 -80 112 14Q60 44 0 42Q-66 42 -104 20Z" fill="url(#gShell)" stroke="#6f3f1c" />
      <g fill="none" stroke="#8d4f22" strokeWidth={5} opacity=".85">
        <path d="M-40 -66L-22 -30L26 -32L46 -72M-22 -30L-38 18L-90 0M-38 18L-10 38M26 -32L50 12L106 -8M50 12L34 38M-22 -30L-88 -28M26 -32L92 -44" />
      </g>
      <path d="M-66 -44Q-34 -74 8 -76" stroke="#fff0c0" strokeWidth={9} fill="none" opacity=".75" />
      <g transform={`translate(58 24) rotate(${f * 1.5})`}>
        <path d="M-24 0Q-50 74 -112 112Q-130 112 -122 92Q-84 40 -14 -14Q28 -20 22 6Z" fill="url(#gTurt)" />
              </g>
    </g>
  );
};
export const Fish: React.FC<{t: number; x: number; y: number; s?: number; c?: string; seed?: number; flip?: boolean; still?: number}> = ({t, x, y, s = 1, c = '#ff9a5c', seed = 0, flip, still = 0}) => {
  const w = Math.sin(t * 9 + seed * 7) * 9 * (1 - still);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d={`M-26 0L-54 ${-20 + w}Q-46 ${w} -54 ${20 + w}Z`} fill={mixc(c, '#ffffff', 0.25)} />
      <path d="M-4 -22Q-10 -40 -22 -38Q-16 -28 -18 -18Z" fill={mixc(c, '#ffffff', 0.25)} />
      <path d="M-32 0Q-14 -28 16 -23Q40 -14 42 2Q36 22 12 24Q-16 26 -32 0Z" fill={c} />
      <path d="M-6 -23Q4 0 -4 25M8 -24Q18 0 10 24" stroke="#fff" strokeWidth={6} fill="none" opacity=".8" />
      <circle cx={26} cy={-5} r={7.5} fill="#fff" strokeWidth={3} />
      <circle cx={28} cy={-5} r={3.4} fill={INK} stroke="none" />
    </g>
  );
};

/* ---- things ---- */
/** the small, neat, cheeky wave. It rolls in from the right; origin = the middle of its foot */
export const Wavey: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'sly' | 'polite' | 'sad' | 'happy'; lx?: number; grab?: number}> = ({t, x, y, s = 1, mood = 'sly', lx = -0.7, grab = 0}) => {
  const b = sn(t, 0.9) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-230 6Q-120 0 -96 -40Q-70 ${-150 + b} 30 ${-176 + b}Q130 -170 160 -70Q180 -10 300 6Z`} fill="url(#gCurl)" stroke={INK} strokeWidth={6} />
      <path d={`M30 ${-176 + b}Q-66 ${-196 + b} ${-112 - grab * 26} ${-118 + b + grab * 30}Q${-118 - grab * 26} ${-92 + b + grab * 34} ${-92 - grab * 20} ${-98 + b + grab * 34}Q${-60 - grab * 10} ${-126 + b} -20 ${-112 + b}`} fill="#7deadb" stroke={INK} strokeWidth={6} />
      <g fill="#fff" stroke={INK} strokeWidth={4}>
        {[[-108, -106, 17], [-84, -138, 20], [-48, -164, 23], [-4, -180, 25], [44, -178, 22], [84, -156, 17]].map(([a, c, r], i) => (
          <circle key={i} cx={a - (i < 2 ? grab * 22 : 0)} cy={c + b + (i < 2 ? grab * 30 : 0) + sn(t, 0.8, i * 0.2) * 3} r={r} />
        ))}
      </g>
      <g fill="#fff">
        {[[-104, -104, 14], [-82, -136, 17], [-46, -161, 21], [-2, -177, 23], [44, -175, 20]].map(([a, c, r], i) => (
          <circle key={i} cx={a - (i < 2 ? grab * 22 : 0)} cy={c + b + (i < 2 ? grab * 30 : 0) + sn(t, 0.8, i * 0.2) * 3 + 2} r={r} />
        ))}
      </g>
      <path d="M120 -110Q142 -60 190 -20M88 -60Q106 -26 150 -8" stroke="#eafffb" strokeWidth={8} fill="none" opacity=".8" />
      <g transform={`translate(40 ${-78 + b * 0.6})`}>
        {[-24, 24].map((d) => (
          <Eye key={d} x={d} y={0} r={16} ry={20} lx={lx} p={0.6} skin="#57dccf" pc="#0f3c4c" w="#fff" lid={mood === 'sly' ? 0.4 : 0} la={mood === 'sly' ? (d < 0 ? 12 : -12) : 0} closed={mood === 'happy' ? 1 : blink(t, 0.9)} happy={mood === 'happy'} brow={[0.45, mood === 'sad' ? d * 0.7 : mood === 'sly' ? -d * 0.6 : 0, 0]} bc={INK} line={INK} />
        ))}
        <path d={mood === 'sad' ? 'M-14 40Q0 28 14 40' : mood === 'polite' ? 'M-10 34Q0 40 10 34' : 'M-18 30Q2 50 22 28'} stroke={INK} strokeWidth={5.5} fill="none" />
      </g>
      <g fill="#fff" opacity=".9">
        {[-190, -140, 210, 260, 170].map((q, i) => (
          <ellipse key={i} cx={q + sn(t, 1.3, i * 0.2) * 8} cy={2} rx={26} ry={6} />
        ))}
      </g>
    </g>
  );
};
/** the plain plastic bag */
export const Bag: React.FC<{t: number; x: number; y: number; s?: number; a?: number; o?: number}> = ({t, x, y, s = 1, a = 0, o = 1}) => {
  const p = sn(t, 2.6) * 10,
    q = sn(t, 1.9, 0.3) * 8;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.1) * 7}) scale(${s})`} opacity={o} stroke="#6d8b98" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-56 -52Q-64 ${-128 + p} -34 ${-126 + p}Q-14 ${-122 + p} -18 -56M56 -52Q66 ${-124 - p} 36 ${-124 - p}Q14 ${-120 - p} 18 -56`} fill="none" stroke="#dbeaf0" strokeWidth={17} />
      <path d={`M-56 -52Q-64 ${-128 + p} -34 ${-126 + p}Q-14 ${-122 + p} -18 -56M56 -52Q66 ${-124 - p} 36 ${-124 - p}Q14 ${-120 - p} 18 -56`} fill="none" stroke="#7f9ca8" strokeWidth={3} opacity=".6" />
      <path d={`M-70 -58Q-30 ${-44 + q} 0 -56Q34 ${-46 - q} 70 -58Q${92 + p} 10 ${76 - q} 78Q40 ${96 + q} 4 ${84 - p}Q-40 ${98 - q} ${-74 + q} 80Q${-94 - p} 6 -70 -58Z`} fill="url(#gBag)" />
      <path d={`M-40 -36Q-52 10 -42 62M-6 -34Q${4 + q} 14 -6 60M36 -36Q${50 + q} 6 40 58`} fill="none" stroke="#9db7c2" strokeWidth={4} opacity=".8" />
      <path d="M-56 -30Q-66 6 -58 40" fill="none" stroke="#fff" strokeWidth={8} />
    </g>
  );
};
/** a wooden signpost with nothing on it */
export const Signpost: React.FC<{t: number; x: number; y: number; s?: number; turn?: number; a?: number}> = ({t, x, y, s = 1, turn = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.2) * 3}) scale(${s})`} stroke="#6b3d14" strokeWidth={6} strokeLinejoin="round">
    <rect x={-15} y={-330} width={30} height={430} rx={8} fill="url(#gWood)" />
    <g transform={`translate(0 -300) scale(${turn} 1)`}>
      <path d="M-170 -58H128L186 0L128 58H-170L-150 20L-166 -14Z" fill="url(#gWood)" />
      <path d="M-140 -30Q-40 -22 110 -34M-130 30Q0 38 118 24M-30 2Q20 -6 70 4" stroke="#c08a4c" strokeWidth={5} fill="none" strokeLinecap="round" />
      <circle cx={-6} cy={-36} r={6} fill="#7a4c20" stroke="none" />
      <circle cx={-6} cy={36} r={6} fill="#7a4c20" stroke="none" />
    </g>
  </g>
);
export const Berg: React.FC<{x: number; y: number; s?: number; flip?: boolean; a?: number; kind?: number}> = ({x, y, s = 1, flip, a = 0, kind = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke="#3f8fa8" strokeWidth={6} strokeLinejoin="round">
    {kind === 0 ? (
      <>
        <path d="M0 60L-14 -150L-70 -300L-190 -430L-330 -380L-440 -240L-560 -170L-620 60Z" fill="url(#gIce)" />
        <path d="M-190 -430L-160 -250L-14 -150M-160 -250L-250 -60L-220 60M-330 -380L-370 -200L-440 60M-370 -200L-560 -170" fill="none" stroke="#a8dbe6" strokeWidth={8} />
        <path d="M-330 -380L-190 -430L-160 -250L-250 -230Z" fill="#fff" stroke="none" opacity=".9" />
      </>
    ) : (
      <>
        <path d="M-150 20L-130 -34L-60 -58L40 -48L130 -30L150 20Q70 38 0 36Q-90 40 -150 20Z" fill="url(#gIce)" />
        <path d="M-130 -34L-60 -58L40 -48L130 -30L60 -12L-60 -10Z" fill="#fff" strokeWidth={4} />
      </>
    )}
  </g>
);
/** the address label that hangs on the letter */
export const Tagged: React.FC<{t: number; x: number; y: number; s?: number; a?: number; children?: any}> = ({t, x, y, s = 1, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3.1) * 1.3}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-290 -150H290Q312 -150 312 -128V128Q312 150 290 150H-290L-352 92V-92Z" fill="#7a9fb0" opacity=".28" transform="translate(12 18)" />
    <path d="M-290 -150H290Q312 -150 312 -128V128Q312 150 290 150H-290L-352 92V-92Z" fill="#fff6dd" stroke="#8a5a26" strokeWidth={7} />
    <path d="M-268 -128H290V128H-268" fill="none" stroke="#ff8a5c" strokeWidth={5} strokeDasharray="22 14" opacity=".8" />
    <circle cx={-308} r={20} fill="#8fdcdc" stroke="#8a5a26" strokeWidth={7} />
    {children}
  </g>
);
/** a child's careful handwriting: every letter leans its own way */
export const Hand: React.FC<{x: number; y: number; s: number; c?: string; show?: number; children: string}> = ({x, y, s, c = '#1f5f86', show = 1, children}) => {
  const w = [...children].map((ch) => (ch === ' ' ? 0.36 : /[iltj]/.test(ch) ? 0.4 : /[mwMW]/.test(ch) ? 0.92 : /[A-Z]/.test(ch) ? 0.74 : 0.62) * s),
    all = w.reduce((a, b) => a + b, 0);
  let X = x - all / 2;
  return (
    <g>
      {[...children].map((ch, i) => {
        const cx = X + w[i] / 2;
        X += w[i];
        return i / children.length > show ? null : (
          <text key={i} textAnchor="middle" transform={`translate(${cx} ${y + (rnd(i * 3 + s) - 0.5) * s * 0.14}) rotate(${(rnd(i * 7 + 2) - 0.5) * 14})`} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
            {ch}
          </text>
        );
      })}
    </g>
  );
};
/** a rubber stamp that thumps down at moment a */
export const Stamp: React.FC<{t: number; a: number; x: number; y: number; r?: number; s?: number; c?: string; o?: number; children: string}> = ({t, a, x, y, r = -12, s = 1, c = '#e0483a', o = 0.35, children}) => {
  if (t < a - 0.14) return null;
  const p = pr(t, a - 0.14, a, lin),
    w = children.length * 40 + 54;
  return (
    <g transform={`translate(${x} ${y - (1 - p) * 90}) rotate(${r}) scale(${s * mix(1.9, 1, p)})`} opacity={cl(p * 1.4) * 0.92}>
      <rect x={-w / 2} y={-46} width={w} height={92} rx={16} fill="#ffffff" fillOpacity={o} stroke={c} strokeWidth={9} />
      <rect x={-w / 2 + 12} y={-34} width={w - 24} height={68} rx={9} fill="none" stroke={c} strokeWidth={3} />
      <Txt x={0} y={20} s={56} c={c}>
        {children}
      </Txt>
    </g>
  );
};
/** one of the tiny plants of the sea, enlarged: a glass jewel */
export const Alga: React.FC<{t: number; x: number; y: number; r: number; seed: number; face?: boolean; o?: number}> = ({t, x, y, r, seed, face, o = 1}) => {
  const k = Math.floor(rnd(seed * 3.7) * 6),
    c = ['#8fdc6a', '#5fcf8f', '#c4e35a', '#4fc7a4', '#a8e07a'][Math.floor(rnd(seed * 9.1) * 5)],
    d = mixc(c, '#0f6b4a', 0.55),
    n = 6 + Math.floor(rnd(seed) * 5);
  return (
    <g transform={`translate(${x} ${y}) rotate(${face ? sn(t, 4, seed) * 8 : seed * 60 + t * (8 + rnd(seed * 2) * 14) * (rnd(seed * 5) > 0.5 ? 1 : -1)}) scale(${r / 60})`} stroke={d} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round" opacity={o}>
      {(k === 0 || face) && (
        <>
          <circle r={58} fill={c} />
          {[...Array(n * 2)].map((_, i) => (
            <path key={i} d="M0 -44V-54" transform={`rotate(${(i * 180) / n})`} strokeWidth={5} />
          ))}
          <circle r={40} fill={mixc(c, '#ffffff', 0.45)} strokeWidth={3} />
        </>
      )}
      {!face && k === 1 && (
        <>
          <path d="M-78 0Q0 -52 78 0Q0 52 -78 0Z" fill={c} />
          <path d="M-64 0H64" />
          {[-44, -28, -12, 12, 28, 44].map((q) => (
            <path key={q} d={`M${q} ${-(24 - Math.abs(q) * 0.36)}V${24 - Math.abs(q) * 0.36}`} strokeWidth={3} />
          ))}
        </>
      )}
      {!face && k === 2 && (
        <>
          <path d="M0 -62Q14 -14 58 34Q0 24 -58 34Q-14 -14 0 -62Z" fill={c} />
          <circle cy={4} r={15} fill={mixc(c, '#ffffff', 0.5)} strokeWidth={3} />
        </>
      )}
      {!face && k === 3 && (
        <>
          {[...Array(n)].map((_, i) => (
            <path key={i} d="M0 -20Q12 -44 0 -72Q-12 -44 0 -20Z" fill={c} transform={`rotate(${(i * 360) / n})`} strokeWidth={3.5} />
          ))}
          <circle r={24} fill={mixc(c, '#ffffff', 0.4)} />
        </>
      )}
      {!face && k === 4 &&
        [-52, -17, 18, 53].map((q) => (
          <g key={q}>
            <rect x={q - 16} y={-24} width={32} height={48} rx={9} fill={c} />
            <circle cx={q} r={8} fill={mixc(c, '#ffffff', 0.55)} strokeWidth={2.5} />
          </g>
        ))}
      {!face && k === 5 && (
        <>
          <path d="M-52 -34Q0 -66 52 -34Q22 -18 22 8Q24 34 48 44Q0 70 -48 44Q-24 34 -22 8Q-22 -18 -52 -34Z" fill={c} />
          <path d="M0 -44V50" strokeWidth={3} />
        </>
      )}
      <path d={face || k === 0 ? 'M-40 -22Q-32 -40 -14 -46' : 'M-30 -12Q-18 -20 -4 -20'} stroke="#fff" strokeWidth={7} fill="none" opacity=".85" />
      {face && (
        <g stroke="none">
          {[-15, 15].map((q) => (
            <g key={q}>
              <ellipse cx={q} cy={-4} rx={9} ry={11} fill="#fff" />
              <circle cx={q + sn(t, 3, seed) * 3} cy={-3} r={5.5} fill="#12402f" />
            </g>
          ))}
          <path d="M-9 14Q0 23 9 14" stroke="#12402f" strokeWidth={4.5} fill="none" />
        </g>
      )}
    </g>
  );
};
export const Bubble: React.FC<{x: number; y: number; r: number; o?: number; c?: string}> = ({x, y, r, o = 1, c = '#eafffb'}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <circle r={r} fill={c} fillOpacity=".34" stroke="#ffffff" strokeWidth={Math.max(2, r * 0.09)} />
    <path d={`M${-r * 0.62} ${-r * 0.2}A${r * 0.66} ${r * 0.66} 0 0 1 ${-r * 0.1} ${-r * 0.64}`} stroke="#fff" strokeWidth={Math.max(2, r * 0.13)} fill="none" strokeLinecap="round" />
    <circle cx={r * 0.4} cy={r * 0.42} r={r * 0.1} fill="#fff" />
  </g>
);
/** a cloud with a face; bag = it carries a school bag; rain is drawn by the scene */
export const Cloudy: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'calm' | 'happy' | 'puff'; lx?: number; ly?: number; bag?: number; o?: number}> = ({t, x, y, s = 1, mood = 'calm', lx = 0.6, ly = 0, bag = 0, o = 1}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.9) * 7}) scale(${s * (1 + sn(t, 1.9) * 0.012)} ${s * (1 - sn(t, 1.9) * 0.02)})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-176 62Q-232 56 -226 6Q-220 -36 -172 -36Q-172 -98 -108 -106Q-74 -172 4 -164Q78 -160 100 -100Q164 -108 178 -48Q234 -42 232 12Q228 60 176 62Q90 78 0 72Q-90 78 -176 62Z" fill="url(#gCloud)" stroke="#4d92ad" strokeWidth={6} />
    <path d="M-150 -40Q-140 -80 -100 -84M-66 -118Q-40 -142 4 -140" stroke="#d3eef5" strokeWidth={11} fill="none" />
    {bag > 0 && (
      <g transform={`translate(-182 -22) scale(${bag}) rotate(-8)`} stroke="#7a2c1a" strokeWidth={5}>
        <path d="M20 -44Q74 -40 70 26" fill="none" stroke="#ff6b4a" strokeWidth={12} />
        <rect x={-54} y={-48} width={88} height={98} rx={20} fill="#ff7a55" />
        <rect x={-44} y={2} width={66} height={38} rx={10} fill="#ffa184" />
        <path d="M-54 -14H34" />
        <rect x={-18} y={-22} width={16} height={18} rx={4} fill="#ffe15c" />
      </g>
    )}
    <g transform="translate(20 -26)">
      {[-1, 1].map((d) => (
        <g key={d}>
          <ellipse cx={d * 74} cy={32} rx={18} ry={11} fill="#ff9a8a" opacity=".5" />
          <Eye x={d * 40} y={0} r={18} ry={23} lx={lx} ly={ly} p={0.68} skin="#f7fdfe" pc="#1d4054" w="#fff" closed={mood === 'happy' ? 1 : blink(t, 0.3)} happy={mood === 'happy'} line="#1d4054" brow={[0.4, 0, 0]} bc="#4d92ad" />
        </g>
      ))}
      {mood === 'puff' ? <ellipse cy={38} rx={9} ry={11} fill="#1d4054" /> : <path d="M-18 32Q0 50 18 32" stroke="#1d4054" strokeWidth={6} fill="none" />}
    </g>
  </g>
);
export const Splash: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; seed?: number}> = ({t, a, x, y, r = 200, n = 18, seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > 1.1) return null;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r * (0.4 + d * 1.1)} ry={r * (0.08 + d * 0.2)} fill="none" stroke="#fff" strokeWidth={12 * (1 - d / 1.1)} opacity={1 - d / 1.1} />
      {[...Array(n)].map((_, i) => {
        const g = -Math.PI / 2 + (rnd(i + seed) - 0.5) * 2.1,
          v = r * (2.2 + rnd(i * 3 + seed) * 2.6),
          q = r * (0.05 + 0.08 * rnd(i * 5 + seed)) * (1 - d / 1.2);
        return <circle key={i} cx={x + Math.cos(g) * v * d} cy={y + Math.sin(g) * v * d + r * 4.6 * d * d} r={Math.max(0, q)} fill={i % 3 ? '#eafffb' : '#8fe9e0'} stroke="#3fb0c4" strokeWidth={2.5} />;
      })}
    </g>
  );
};
export const Snow: React.FC<{t: number; n?: number; o?: number}> = ({t, n = 60, o = 1}) => (
  <g fill="#fff" opacity={o}>
    {[...Array(n)].map((_, i) => {
      const v = 60 + rnd(i * 3) * 90;
      return <circle key={i} cx={(((rnd(i) * 2100 + t * 34 * (0.5 + rnd(i * 5)) + sn(t, 4, rnd(i)) * 30) % 2100) + 2100) % 2100 - 90} cy={((rnd(i * 7) * 1140 + t * v) % 1140) - 30} r={3 + rnd(i * 9) * 7} stroke="#b9dfe9" strokeWidth={1.5} />;
    })}
  </g>
);
/** a speech bubble; the tail points to tx, ty */
export const Say: React.FC<{t: number; a: number; b?: number; x: number; y: number; w: number; h: number; tx: number; ty: number; children: any}> = ({t, a, b = 1e9, x, y, w, h, tx, ty, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.18, b, eio)),
    g = Math.atan2(ty, tx),
    q = Math.min(w, h) * 0.2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.9) * 4}) scale(${Math.max(p, 0)})`} strokeLinejoin="round">
      <path d={`M${-Math.sin(g) * q} ${Math.cos(g) * q}L${tx} ${ty}L${Math.sin(g) * q} ${-Math.cos(g) * q}Z`} fill="#fff" stroke={INK} strokeWidth={6} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.42} fill="#fff" stroke={INK} strokeWidth={6} />
      <path d={`M${-Math.sin(g) * q * 0.8} ${Math.cos(g) * q * 0.8}L${tx * 0.88} ${ty * 0.88}L${Math.sin(g) * q * 0.8} ${-Math.cos(g) * q * 0.8}Z`} fill="#fff" />
      {children}
    </g>
  );
};
/** a paper card with a pin, for the wall map */
export const Card: React.FC<{t: number; a: number; x: number; y: number; s: number; r?: number; children: string; c?: string}> = ({t, a, x, y, s, r = 0, children, c = '#ff6b4a'}) => {
  if (t < a - 0.18) return null;
  const p = pr(t, a - 0.18, a, lin),
    w = children.length * s * 0.74 + s * 0.9;
  return (
    <g transform={`translate(${x} ${y - s * 0.8 - (1 - p) * 60}) scale(${mix(1.7, 1, p)}) rotate(${r + sn(t, 2.6, x) * 1.4})`} opacity={cl(p * 2)}>
      <rect x={-w / 2 + 5} y={8} width={w} height={s * 1.62} rx={s * 0.16} fill="#3b6f80" opacity=".28" />
      <rect x={-w / 2} y={0} width={w} height={s * 1.62} rx={s * 0.16} fill="#fffaf0" stroke={INK} strokeWidth={s * 0.08} />
      <rect x={-w / 2} y={s * 1.34} width={w} height={s * 0.28} rx={s * 0.12} fill={c} />
      <Txt x={0} y={s * 1.06} s={s} c="#12465c">
        {children}
      </Txt>
      <circle cy={s * 0.02} r={s * 0.19} fill={c} stroke={INK} strokeWidth={s * 0.06} />
      <circle cx={-s * 0.06} cy={-s * 0.04} r={s * 0.05} fill="#fff" />
    </g>
  );
};

/** the bottle on flat, calm, painted water: it stands on its own mirror image. y = the water line */
export const Dip: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: BMood; lx?: number; ly?: number; hat?: number; sx?: number; sy?: number; cork?: number; wake?: number; o?: number; mirror?: number}> = ({t, x, y, s = 1, a = 8, wake = 1, o = 1, mirror = 1, ...b}) => {
  const bob = sn(t, 2.6) * 6 * s,
    lean = a + sn(t, 3.1) * 4,
    id = `dip${Math.round(s * 100)}`;
  return (
    <g opacity={o}>
      <clipPath id={id}>
        <rect x={-3000} y={-3000} width={8000} height={3000 + y + 6} />
      </clipPath>
      <clipPath id={id + 'r'}>
        <rect x={-3000} y={y + 6} width={8000} height={3000} />
      </clipPath>
      <g clipPath={`url(#${id}r)`} opacity={0.34 * mirror}>
        <g transform={`translate(0 ${2 * y}) scale(1 -1)`}>
          <Bottle t={t} x={x} y={y - 72 * s + bob} s={s} a={lean} {...b} />
        </g>
      </g>
      <g clipPath={`url(#${id})`}>
        <Bottle t={t} x={x} y={y - 72 * s + bob} s={s} a={lean} {...b} />
      </g>
      <g fill="none" stroke="#fff" strokeLinecap="round">
        {[0, 1, 2].map((i) => {
          const q = (t * 0.45 + i / 3) % 1;
          return <ellipse key={i} cx={x - q * 40 * wake * s} cy={y + 6} rx={(84 + q * 190) * s} ry={(13 + q * 30) * s} strokeWidth={6 * s * (1 - q) + 0.5} opacity={(1 - q) * 0.9} />;
        })}
        {wake > 0 && [0, 1, 2].map((i) => <path key={'w' + i} d={`M${x - 100 * s} ${y + (8 + i * 9) * s}Q${x - (240 + i * 40) * s} ${y + (10 + i * 20) * s} ${x - (420 + i * 30) * s} ${y + (4 + i * 34) * s}`} strokeWidth={(6 - i) * s} strokeDasharray={`${60 * s} ${22 * s}`} strokeDashoffset={-t * 90} opacity={0.6 * wake} />)}
      </g>
    </g>
  );
};
/** a name hanging in the water below the surface */
export const DeepWord: React.FC<{t: number; x: number; y: number; s?: number; o?: number; children: string}> = ({t, x, y, s = 190, o = 1, children}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      {[...children].map((ch, i) => {
        const lx = x + (i - (children.length - 1) / 2) * s * 0.84;
        return (
          <g key={i} transform={`translate(${lx} ${y + sn(t, 3.6, i * 0.11) * 14}) rotate(${sn(t, 4.2, i * 0.13) * 4})`} fontFamily={fontFamily} fontWeight={800} fontSize={s}>
            <text textAnchor="middle" y={s * 0.35} fill="#ffffff" fillOpacity=".9" stroke="#1a86a6" strokeWidth={s * 0.07} strokeLinejoin="round" paintOrder="stroke">
              {ch}
            </text>
          </g>
        );
      })}
    </g>
  );
/** the tail of the whale, standing up out of the water like a signpost. a = where it points */
export const Fluke: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#1d4766" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M-84 450Q-50 90 ${a * 0.9 - 26} -60L${a * 0.9 + 26} -52Q50 90 116 450Z`} fill="url(#gWhale)" />
    <g transform={`translate(${a * 0.9} -60) rotate(${a})`}>
      <path d="M-26 18Q-40 -30 -104 -58Q-176 -96 -190 -170Q-120 -166 -62 -128Q-20 -100 0 -84Q20 -100 62 -128Q120 -166 190 -170Q176 -96 104 -58Q40 -30 26 18Z" fill="url(#gWhale)" />
      <path d="M-150 -134Q-100 -110 -70 -84M150 -134Q100 -110 70 -84" fill="none" stroke="#a9d3ea" strokeWidth={7} />
    </g>
  </g>
);
/** a winter hat made of ice. Origin = the middle of its rim */
export const IceHat: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#4a9db8" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-168 -6Q-160 -150 0 -168Q160 -150 168 -6Z" fill="url(#gIce)" />
    <path d="M-104 -104L-70 -30M-30 -150L-22 -40M40 -150L28 -44M108 -100L78 -30" stroke="#a5dbe7" fill="none" strokeWidth={8} />
    <path d="M-120 -60Q-110 -110 -66 -132" stroke="#fff" strokeWidth={14} fill="none" />
    <circle cy={-188} r={36} fill="#fff" />
    <path d="M-186 -34Q0 -78 186 -34Q202 -12 186 20L166 26L152 62L138 24L98 14L82 44L68 8L10 2L-8 40L-26 4L-78 10L-94 52L-110 16L-148 24L-164 56L-180 24Q-204 -8 -186 -34Z" fill="#fff" />
    <path d="M-160 -14Q0 -52 160 -14" stroke="#c4eaf2" strokeWidth={8} fill="none" />
  </g>
);
export const Castle: React.FC<{x: number; y: number; s?: number; up?: number}> = ({x, y, s = 1, up = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#a3743a" strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={2} rx={150} ry={16} fill="#5a6fa0" opacity=".25" stroke="none" />
    <path d="M-130 0L-116 -80H-100V-96H-80V-80H-60V-96H-40V-80H40V-96H60V-80H80V-96H100V-80H116L130 0Z" fill="url(#gSand)" />
    <path d="M-52 -80L-42 -170H-26V-186H-10V-170H10V-186H26V-170H42L52 -80Z" fill="url(#gSand)" />
    <path d="M-20 0V-30Q0 -56 20 -30V0Z" fill="#b98748" />
    {[[-90, -40], [88, -44], [0, -128]].map(([a, b]) => (
      <path key={a} d={`M${a - 9} ${b}q9 -16 18 0v14h-18z`} fill="#b98748" strokeWidth={3} />
    ))}
    {up > 0 && (
      <g transform={`translate(0 -180) scale(${up})`}>
        <path d="M0 6V-96" stroke="#8a5a26" strokeWidth={7} strokeLinecap="round" />
        <path d="M4 -96H92L74 -62L92 -28H4Z" fill="#ff6b4a" stroke={INK} />
        <g stroke="none">
          <Txt x={42} y={-42} s={56} c="#fff">
            8
          </Txt>
        </g>
      </g>
    )}
  </g>
);
export const School: React.FC<{t: number; x: number; y: number; s?: number; umb?: number}> = ({t, x, y, s = 1, umb = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-150 0V-120H150V0Z" fill="#fff6e4" />
    <path d="M-176 -112L-134 -172H134L176 -112Z" fill="#ff8462" />
    <path d="M-56 0V-190L0 -238L56 -190V0Z" fill="#fffaf0" />
    <path d="M-74 -180L0 -246L74 -180" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d="M-74 -180L0 -246L74 -180" fill="none" stroke="#ff8462" strokeWidth={9} strokeLinecap="round" />
    <circle cy={-160} r={22} fill="#fff" />
    <path d={`M0 -160V-175M0 -160L${10} -154`} strokeWidth={4} strokeLinecap="round" />
    <path d="M-24 0V-54Q0 -78 24 -54V0Z" fill="#4cb8c4" />
    <rect x={-54} y={-116} width={108} height={32} rx={6} fill="#ffe15c" strokeWidth={4} />
    <g stroke="none">
      <Txt x={0} y={-92} s={22} c={INK}>
        SCHOOL
      </Txt>
    </g>
    {[-124, -88, 72, 108].map((q) => (
      <rect key={q} x={q - 4} y={-86} width={26} height={40} rx={5} fill="#a8e8ee" strokeWidth={4} />
    ))}
    {[-210, -100, 96, 200].map((q, i) => {
      const p = cl(umb * 1.8 - i * 0.2);
      return p <= 0 ? null : (
        <g key={q} transform={`translate(${q} ${12 + (i % 2) * 14 - Math.abs(sn(t, 0.7, i * 0.3)) * 6})`}>
          <path d="M-13 0V-30Q0 -42 13 -30V0Z" fill={['#ff8aa6', '#6bbf7a', '#8a9be8', '#ff9a5c'][i]} strokeWidth={4} />
          <circle cy={-44} r={12} fill="#c98a5c" strokeWidth={4} />
          <g transform={`translate(0 -52) scale(${p})`}>
            <path d="M0 0V-30" strokeWidth={5} />
            <path d="M-46 -26Q-40 -66 0 -68Q40 -66 46 -26Q30 -38 16 -26Q0 -38 -16 -26Q-30 -38 -46 -26Z" fill={['#ffd838', '#ff6b4a', '#ffd838', '#4cc3cf'][i]} strokeWidth={4} />
          </g>
        </g>
      );
    })}
  </g>
);
/** the bin called AWAY. It has no bottom. back = only the part behind what falls through it */
export const Bin: React.FC<{x: number; y: number; s?: number; lid?: number; part: 'back' | 'front'}> = ({x, y, s = 1, lid = 0, part}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {part === 'back' ? (
      <>
        <path d="M-104 170V262M104 170V262" strokeWidth={20} />
        <path d="M-104 170V262M104 170V262" stroke="#ffc94d" strokeWidth={9} />
        <ellipse cy={-150} rx={136} ry={34} fill="#59c9d6" />
        <path d="M-90 -146q30 -12 60 0t60 0t54 0" stroke="#dffffb" strokeWidth={6} fill="none" />
        <g transform={`translate(-136 -154) rotate(${-lid * 104})`}>
          <path d="M-8 0Q0 -44 136 -46Q272 -44 280 0Z" fill="#ff8462" />
          <path d="M112 -46q24 -30 48 0" fill="none" />
        </g>
      </>
    ) : (
      <>
        <path d="M-136 -150L-112 176H112L136 -150Q0 -96 -136 -150Z" fill="url(#gBin)" />
        <path d="M-88 -70L-76 150M88 -70L76 150" stroke="#ffd2c0" strokeWidth={7} opacity=".7" fill="none" />
        <g transform="translate(0 30)">
          <rect x={-104} y={-44} width={208} height={88} rx={16} fill="#fffaf0" />
          <g stroke="none">
            <Txt x={0} y={21} s={58} c={INK}>
              AWAY
            </Txt>
          </g>
        </g>
      </>
    )}
  </g>
);
export const Lens: React.FC<{x: number; y: number; r: number; id: string; children: any; handle?: boolean}> = ({x, y, r, id, children, handle = true}) =>
  r <= 0 ? null : (
    <g>
      {handle && (
        <g transform={`translate(${x} ${y}) rotate(38)`}>
          <rect x={-r * 0.09} y={r * 0.98} width={r * 0.18} height={r * 0.95} rx={r * 0.08} fill="url(#gWood)" stroke={INK} strokeWidth={6} />
        </g>
      )}
      <clipPath id={id}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={r * 0.13 + 6} />
      <circle cx={x} cy={y} r={r} fill="none" stroke="#ffcf5a" strokeWidth={r * 0.13 - 4} />
      <path d={`M${x - r * 0.72} ${y - r * 0.36}A${r * 0.8} ${r * 0.8} 0 0 1 ${x - r * 0.2} ${y - r * 0.78}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" opacity=".85" />
    </g>
  );
