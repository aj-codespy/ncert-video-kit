// The cast, props and sets of this film. The girl and the places are painted (pictures.json); everybody and everything else is drawn here so that it can act.
import React from 'react';
import {Glow, Pic, Place, Txt, back, blink, cl, eio, hOf, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';
import {LETTERS} from './letters';

export const OUT = '#1d1426'; // the dark outline of the painted girl
export const GRAPE = '#6b2f7d',
  GRAPE2 = '#4c1f5c',
  CREAM = '#fdf3dc',
  CREAM2 = '#e3d0ab',
  SUN = '#ffd23a',
  PINK = '#ff6480',
  TEAL = '#2bb3b1';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** 0 to 1 to 0: a hop that starts at `a` and lasts `d` */
export const hop = (t: number, a: number, d = 0.4) => Math.sin(Math.PI * cl((t - a) / d));
const S = {strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['gGrape', '#8d4aa3', GRAPE, GRAPE2],
        ['gCream', '#ffffff', CREAM, CREAM2],
        ['gPink', '#ff9fb0', PINK, '#d43d63'],
        ['gTeal', '#7fe0d6', TEAL, '#167f86'],
        ['gYellow', '#fff3a6', '#ffd23a', '#f0a21c'],
        ['gWood', '#f3cb8f', '#d99e58', '#a96c34'],
        ['gSteel', '#ffffff', '#c3d2de', '#8ba1b5'],
        ['gBlue', '#a8d8ff', '#58a8ee', '#2f73bd'],
        ['gRed', '#ff9d86', '#ee5b48', '#b83329'],
        ['gLeaf', '#c9ec7c', '#7cc653', '#3f9150'],
        ['gPaper', '#ffffff', '#fffaf0', '#f0e2c6'],
        ['gStone', '#fffaf0', '#efe2cd', '#cdb9a4'],
      ] as const
    ).map(([id, a, b, c]) => (
      <linearGradient key={id} id={id} x1="0" x2=".35" y1="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset=".45" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
    <radialGradient id="gShine" cx=".38" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff" stopOpacity=".95" />
      <stop offset=".5" stopColor="#fff" stopOpacity=".25" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="gBall" cx=".36" cy=".28" r=".9">
      <stop offset="0" stopColor="#fff" />
      <stop offset=".6" stopColor="#fbf0dc" />
      <stop offset="1" stopColor="#cbb79c" />
    </radialGradient>
    <radialGradient id="gMouth" cx=".7" cy=".5" r=".7">
      <stop offset="0" stopColor="#8f1f45" />
      <stop offset="1" stopColor="#d8416a" />
    </radialGradient>
  </defs>
);

export const Shade: React.FC<{x: number; y: number; rx: number; o?: number; ry?: number}> = ({x, y, rx, o = 0.28, ry}) => <ellipse cx={x} cy={y} rx={Math.max(0, rx)} ry={ry ?? Math.max(0, rx * 0.15)} fill="#2a2a66" opacity={o} />;

/* ------------------------------------------------ the painted girl ------------------------------------------------ */
const skin = {skin: '#d18d52', brow: '#120e16', size: 1.28};
const PEOPLE = {
  confused: {face: [405, 214, 50], ...skin, tilt: -2},
  sulk: {face: [362, 208, 43], ...skin},
  write: {face: [359, 252, 48], ...skin},
  speak: {face: [288, 196, 42], ...skin},
  present: {face: [386, 200, 42], ...skin},
  kick: {face: [588, 208, 41], ...skin, tilt: 3},
  goaljoy: {face: [314, 200, 44], ...skin, tilt: -3},
} satisfies Record<string, Person>;
const people = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'present');
export const at = people.at;
type Pose = keyof typeof PEOPLE;
/** x, y = between the feet (or under the seat); gh = how tall she would stand. sq squashes (over 1 = tall and thin) */
export const Girl: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; sq?: number; up?: number; shade?: number; shut?: number}> = ({
  t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, sq = 1, up = 0, shade = 0.3, shut = 0,
}) => (
  <g>
    {shade > 0 && <Shade x={x} y={y - 4} rx={gh * (id === 'sulk' || id === 'write' ? 0.29 : 0.2) * (1 - cl(up / 500) * 0.5)} o={shade * (1 - cl(up / 600) * 0.6)} />}
    <g transform={`translate(${x} ${y - up}) scale(${2 - sq} ${sq})`}>
      <people.Kid t={t} id={id} x={0} y={0} gh={gh} mood={mood} lx={lx} ly={ly} a={a} flip={flip} shut={shut} />
    </g>
  </g>
);
/** she walks: her two legs swing from the hip. ph = steps taken */
export const GirlWalk: React.FC<{t: number; x: number; y: number; gh: number; ph: number; mood?: 'calm' | 'joy'; flip?: boolean}> = ({x, y, gh, ph, t, mood = 'joy', flip}) => {
  const k = gh / 1314,
    q = ((ph % 1) + 1) % 1,
    s = q * q * (3 - 2 * q) * 0.6 + q * 0.4,
    mid = Math.sin(q * Math.PI),
    up = mid * 34,
    bl = blink(t, 0.4);
  const leg = (front: boolean) => (
    <g transform={`translate(0 ${-mid * 34}) rotate(${front ? s * 50 : -s * 50} 305 830)`}>
      <path d={front ? 'M330 800L405 930' : 'M290 800L235 930'} stroke="#c07a42" strokeWidth={78} strokeLinecap="round" />
      <g clipPath={`url(#gw${front ? 1 : 0})`}>
        <Pic id="walk" x={0} y={0} w={681} />
      </g>
    </g>
  );
  return (
    <g>
      <defs>
        <clipPath id="gw1">
          <path d="M318 934L456 886L700 880V1300H360Z" />
        </clipPath>
        <clipPath id="gw0">
          <path d="M318 934L190 898L60 960L-10 1100V1300H330Z" />
        </clipPath>
        <clipPath id="gwb">
          <path d="M0 0H681V850L462 862L460 878L310 930L184 892L178 860L0 860Z" />
        </clipPath>
      </defs>
      <Shade x={x} y={y - 4} rx={gh * 0.2} />
      <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k}) translate(-340 -1276)`}>
        {leg(false)}
        {leg(true)}
        <g transform={`translate(0 ${-up}) rotate(${Math.sin(ph * Math.PI) * 1.2} 305 830)`}>
          <g clipPath="url(#gwb)">
            <Pic id="walk" x={0} y={0} w={681} />
          </g>
          {/* seen from the side: one eye, one brow, one smile */}
          <g {...S} fill="none">
            {bl > 0.6 ? (
              <path d="M412 200q16 10 32 0" stroke={OUT} strokeWidth={6} />
            ) : (
              <g>
                <ellipse cx={430} cy={196} rx={14} ry={24} fill="#fff8e6" stroke={OUT} strokeWidth={3} />
                <ellipse cx={435} cy={198} rx={8.5} ry={15} fill="#17124a" />
                <circle cx={438} cy={191} r={4} fill="#fff" />
              </g>
            )}
            <path d="M404 156Q426 142 450 154" stroke="#120e16" strokeWidth={9} />
            <path d={mood === 'joy' ? 'M424 266Q448 284 468 262' : 'M432 270Q450 276 466 266'} stroke="#7c2f33" strokeWidth={7} />
            <ellipse cx={398} cy={244} rx={18} ry={11} fill="#f0584a" opacity=".35" />
          </g>
        </g>
      </g>
    </g>
  );
};

/* ------------------------------------------------ the two teams ------------------------------------------------ */
export type Feel = 'joy' | 'calm' | 'shock' | 'sad' | 'talk' | 'sly' | 'sleep' | 'brave';
type Who = {team: 0 | 1; skin: string; hair: string; do: number; acc?: 'glasses' | 'aid' | 'band' | 'gloves'; chair?: boolean; h: number};
const SK = ['#e6ad78', '#cf8f58', '#b87544', '#9a5c33', '#7d4726'],
  HA = ['#17121c', '#2a1a1c', '#3a2118'];
/** always the same twelve; 0 to 5 wear grape, 6 to 11 wear cream */
export const TEAM: Who[] = [
  {team: 0, skin: SK[1], hair: HA[0], do: 0, acc: 'glasses', h: 1},
  {team: 0, skin: SK[3], hair: HA[1], do: 6, h: 0.94},
  {team: 0, skin: SK[0], hair: HA[2], do: 1, chair: true, h: 1},
  {team: 0, skin: SK[4], hair: HA[0], do: 8, acc: 'band', h: 1.08},
  {team: 0, skin: SK[2], hair: HA[0], do: 5, h: 0.74},
  {team: 0, skin: SK[1], hair: HA[1], do: 3, h: 1.02},
  {team: 1, skin: SK[2], hair: HA[0], do: 4, acc: 'aid', h: 1},
  {team: 1, skin: SK[0], hair: HA[1], do: 7, h: 0.96},
  {team: 1, skin: SK[3], hair: HA[0], do: 0, acc: 'gloves', h: 1.26},
  {team: 1, skin: SK[1], hair: HA[2], do: 2, acc: 'glasses', h: 1.02},
  {team: 1, skin: SK[4], hair: HA[0], do: 1, h: 0.98},
  {team: 1, skin: SK[2], hair: HA[1], do: 5, acc: 'band', h: 0.9},
];
const Hair: React.FC<{w: Who; part: 0 | 1; t: number; sw?: number}> = ({w, part, t, sw = 0}) => {
  const s = {fill: w.hair, stroke: OUT, strokeWidth: 2.2, ...S},
    cap = 'M-26 0Q-33 -39 0 -40Q33 -39 26 0Q25 -14 13 -20Q-2 -13 -18 -17Q-25 -12 -26 0Z';
  if (part === 0)
    return (
      <g transform={`rotate(${sn(t, 1.7) * 1.5 + sw} 0 -10)`}>
        {w.do === 3 && <path d="M-29 -14Q-40 24 -33 44Q-22 50 -15 42Q-19 28 -14 16H14Q19 28 15 42Q22 50 33 44Q40 24 29 -14Z" {...s} />}
        {w.do === 5 && <path d="M-29 -16Q-37 14 -28 24Q0 30 28 24Q37 14 29 -16Z" {...s} />}
        {w.do === 4 && (
          <g transform={`rotate(${sn(t, 0.9) * 8 + sw * 1.5} 22 -22)`}>
            <path d="M18 -30Q48 -40 48 -6Q48 18 38 26Q38 4 20 -12Z" {...s} />
            <circle cx={24} cy={-24} r={5} fill={SUN} stroke={OUT} strokeWidth={2} />
          </g>
        )}
        {w.do === 6 && [-1, 1].map((d) => <circle key={d} cx={d * 30} cy={-26 + sn(t, 0.8, d * 0.2) * 1.5} r={15} {...s} />)}
        {w.do === 1 && [-28, -16, 0, 16, 28].map((x, i) => <circle key={i} cx={x} cy={-22 - Math.cos(x / 22) * 14} r={14} {...s} />)}
      </g>
    );
  return (
    <g>
      {w.do === 2 && <circle cx={0} cy={-46} r={13} {...s} />}
      {w.do === 8 ? (
        <path d="M-25 -4Q-31 -37 0 -38Q31 -37 25 -4Q23 -18 0 -22Q-23 -18 -25 -4Z" {...s} />
      ) : w.do === 7 ? (
        <path d="M-27 2Q-36 -20 -28 -28L-24 -44L-11 -36L0 -50L10 -37L24 -44L27 -28Q35 -18 27 2Q24 -14 15 -20L8 -11L0 -20L-9 -11L-16 -20Q-24 -12 -27 2Z" {...s} />
      ) : w.do === 1 ? (
        <g>
          {[-22, -11, 0, 11, 22].map((x, i) => (
            <circle key={i} cx={x} cy={-26 + Math.abs(x) * 0.22} r={9.5} fill={w.hair} />
          ))}
        </g>
      ) : w.do === 5 ? (
        <path d="M-28 6Q-34 -39 0 -40Q34 -39 28 6Q26 -8 24 -14Q0 -20 -24 -14Q-26 -8 -28 6Z" {...s} />
      ) : w.do === 3 ? (
        <path d="M-29 14Q-35 -39 0 -40Q35 -39 29 14Q26 -8 12 -22Q0 -26 0 -26Q-20 -16 -29 14Z" {...s} />
      ) : (
        <path d={cap} {...s} />
      )}
      {w.acc === 'band' && <path d="M-27 -13Q0 -25 27 -13L26 -21Q0 -33 -26 -21Z" fill={w.team ? '#7b3b8f' : CREAM} stroke={OUT} strokeWidth={2} />}
      <path d="M-18 -30Q-10 -37 4 -36" stroke="#fff" strokeWidth={3} opacity=".28" fill="none" {...S} />
    </g>
  );
};
const Head: React.FC<{w: Who; t: number; feel: Feel; dir: number; ly?: number; seed: number; sw?: number}> = ({w, t, feel, dir, ly = 0, seed, sw = 0}) => {
  const fx = dir * 6,
    shut = feel === 'sleep' ? 1 : blink(t, rnd(seed * 3.1) * 2),
    big = feel === 'shock' ? 1.3 : 1;
  return (
    <g>
      <Hair w={w} part={0} t={t} sw={sw} />
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 25} cy={3} rx={5.5} ry={7} fill={w.skin} stroke={OUT} strokeWidth={2.2} />
      ))}
      <path d="M-25 -8Q-26 27 0 28Q26 27 25 -8Q22 -30 0 -30Q-22 -30 -25 -8Z" fill={w.skin} stroke={OUT} strokeWidth={2.4} />
      <path d="M-24 2Q-22 26 0 27Q12 27 18 20Q-6 24 -17 2Z" fill="#7a2c1c" opacity=".13" />
      <Hair w={w} part={1} t={t} sw={sw} />
      {w.acc === 'aid' && (
        <g {...S}>
          <path d="M27 -5Q35 0 29 10" stroke="#ff8fb3" strokeWidth={5} fill="none" />
          <circle cx={26} cy={10} r={3.2} fill="#ff8fb3" stroke={OUT} strokeWidth={1.2} />
        </g>
      )}
      <g transform={`translate(${fx} ${ly * 3})`} {...S}>
        {[-9.5, 9.5].map((d) =>
          feel === 'joy' ? (
            <path key={d} d={`M${d - 5} 1q5 -8 10 0`} stroke={OUT} strokeWidth={3} fill="none" />
          ) : shut > 0.6 ? (
            <path key={d} d={`M${d - 5} 0q5 4 10 0`} stroke={OUT} strokeWidth={2.8} fill="none" />
          ) : (
            <g key={d}>
              <ellipse cx={d} cy={0} rx={5 * big} ry={6.4 * big} fill="#fffaf0" stroke={OUT} strokeWidth={1} />
              <circle cx={d + dir * 1.8} cy={0.6 + ly * 2} r={feel === 'shock' ? 2.4 : 3.3} fill={OUT} />
              <circle cx={d + dir * 1.8 + 1.2} cy={-0.8 + ly * 2} r={1} fill="#fff" />
            </g>
          ),
        )}
        {[-1, 1].map((d) => (
          <path key={d} d={`M${d * 9.5 - 6} ${-11 - (feel === 'shock' ? 4 : 0) + (feel === 'sad' ? d * -3 : feel === 'brave' || feel === 'sly' ? d * -2 : 0)}L${d * 9.5 + 6} ${-11 - (feel === 'shock' ? 4 : 0) + (feel === 'sad' ? d * 3 : feel === 'brave' || feel === 'sly' ? d * 2 : 0) + (feel === 'sad' ? 4 * d * 0.5 : 0)}`} stroke={w.hair} strokeWidth={2.8} />
        ))}
        {w.acc === 'glasses' && (
          <g fill="#dff4ff" fillOpacity=".25" stroke="#2f73bd" strokeWidth={2.4}>
            <circle cx={-9.5} cy={0} r={8.6} />
            <circle cx={9.5} cy={0} r={8.6} />
            <path d="M-1 -1h2" />
          </g>
        )}
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * 16} cy={9.5} rx={4} ry={2.6} fill="#f0584a" opacity=".38" />
        ))}
        {feel === 'joy' || feel === 'brave' ? (
          <path d="M-8 9Q0 12 8 9Q7 20 0 20Q-7 20 -8 9Z" fill="#7a1f33" stroke={OUT} strokeWidth={1.8} />
        ) : feel === 'shock' ? (
          <ellipse cy={14} rx={3.6} ry={5} fill="#7a1f33" stroke={OUT} strokeWidth={1.6} />
        ) : feel === 'talk' ? (
          <ellipse cy={13.5} rx={5} ry={1.6 + 3.4 * Math.abs(sn(t, 0.34, rnd(seed)))} fill="#7a1f33" stroke={OUT} strokeWidth={1.6} />
        ) : (
          <path d={feel === 'sad' ? 'M-6 16Q0 10 6 16' : feel === 'sly' ? 'M-5 13Q3 17 8 9' : feel === 'sleep' ? 'M-3 14h6' : 'M-6 12Q0 17 6 12'} stroke="#7a2c2c" strokeWidth={2.8} fill="none" />
        )}
      </g>
    </g>
  );
};
const limb = (d: string, w: number, c: string, key?: any) => (
  <g key={key} fill="none" {...S}>
    <path d={d} stroke={OUT} strokeWidth={w + 4.6} />
    <path d={d} stroke={c} strokeWidth={w} />
  </g>
);
/** the knee or elbow between two points */
const bend = (a: P, b: P, l1: number, l2: number, k: number): P => {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    d = cl(Math.hypot(dx, dy), 1, l1 + l2 - 0.5),
    q = (l1 * l1 - l2 * l2 + d * d) / (2 * d),
    h = Math.sqrt(Math.max(0, l1 * l1 - q * q)),
    m = Math.hypot(dx, dy) || 1;
  return [a[0] + (dx / m) * q - (dy / m) * h * k, a[1] + (dy / m) * q + (dx / m) * h * k];
};
export type Act = 'stand' | 'run' | 'cheer' | 'point' | 'shrug' | 'clap' | 'talk' | 'lift' | 'sit' | 'write' | 'seat' | 'shake' | 'cover' | 'pull' | 'kick' | 'hold' | 'dig' | 'lamps';
export type PlayerProps = {t: number; who?: number; x: number; y: number; s?: number; act?: Act; feel?: Feel; ph?: number; dir?: number; ly?: number; flip?: boolean; up?: number; ang?: number; a?: number; inR?: any; inL?: any; hat?: any; back?: any; shirt?: string; shorts?: string; shade?: number; sq?: number; noChair?: boolean};
/** a player, 262 units tall, standing on y. ph = steps taken (run) or how far the kick has gone. ang = where `point` points, in degrees */
export const Player: React.FC<PlayerProps> = ({t, who = 0, x, y, s = 1, act = 'stand', feel = 'calm', ph = 0, dir = 0, ly = 0, flip, up = 0, ang = -20, a = 0, inR, inL, hat, back: bk, shirt, shorts, shade = 0.28, sq = 1, noChair}) => {
  const w = TEAM[who],
    k = s * w.h,
    sd = who * 1.7 + 1,
    chair = !!w.chair && !noChair && act !== 'seat',
    run = act === 'run' && !chair,
    q = ph * Math.PI,
    sit = act === 'sit' || act === 'write',
    seat = act === 'seat' || chair,
    br = sn(t, 2.3, rnd(sd)) * 1.2;
  const top = shirt || (w.team ? CREAM : GRAPE),
    top2 = shirt ? '#00000030' : w.team ? CREAM2 : GRAPE2,
    trim = shirt ? '#ffffff' : w.team ? '#8d4aa3' : CREAM,
    low = shorts || (w.team ? '#7b3b8f' : CREAM),
    shoe = w.team ? '#ffffff' : '#7b3b8f';
  const hy = chair ? -72 : sit ? -20 : seat ? -8 : -88 - (run ? Math.abs(Math.sin(q)) * 9 : 0) + (act === 'pull' ? 8 : 0) + (act === 'dig' ? 10 : 0),
    lean = (run ? 9 : act === 'pull' ? -17 : act === 'cover' ? -7 : act === 'dig' ? 16 : act === 'kick' ? mix(8, -12, cl(ph)) : 0) + (act === 'cheer' ? sn(t, 0.7, rnd(sd)) * 4 : br * 0.5);
  /* feet, seen from the point on the ground */
  const kick = cl(ph),
    feet: P[] = run
      ? [
          [Math.sin(q) * 42, -Math.max(0, Math.cos(q)) * 34],
          [-Math.sin(q) * 42, -Math.max(0, -Math.cos(q)) * 34],
        ]
      : act === 'kick'
        ? [
            [-8, 0],
            [mix(-46, 78, kick), mix(-34, -74, kick) + Math.sin(kick * Math.PI) * 62],
          ]
        : act === 'pull'
          ? [
              [-6, 0],
              [44, 0],
            ]
          : up > 6 || act === 'cheer'
            ? [
                [-17 - up * 0.05, -Math.min(up, 60) * 0.35],
                [17 + up * 0.05, -Math.min(up, 60) * 0.1],
              ]
            : [
                [-15, 0],
                [15, 0],
              ];
  const wob = (p: number, z = 1) => sn(t, p, rnd(sd)) * z;
  /* hands, seen from the hip */
  const g = (ang * Math.PI) / 180;
  const H: P[] = ((): P[] => {
    if (run) return [[-24 - Math.sin(q) * 34, -44 - Math.cos(q) * 8], [24 + Math.sin(q) * 34, -44 + Math.cos(q) * 8]];
    switch (act) {
      case 'cheer': return [[-54 + wob(0.5, 6), -134 + wob(0.42, 6)], [54 + wob(0.46, 6), -134 - wob(0.42, 6)]];
      case 'point': return [[-38, -30], [26 + Math.cos(g) * 60, -80 + Math.sin(g) * 60 + wob(0.6, 2)]];
      case 'shrug': return [[-60, -72 + wob(1.4, 3)], [60, -72 + wob(1.4, 3)]];
      case 'clap': return [[-6 - Math.abs(sn(t, 0.36, rnd(sd))) * 18, -66], [6 + Math.abs(sn(t, 0.36, rnd(sd))) * 18, -66]];
      case 'talk': return [[-36, -34], [48 + wob(0.9, 8), -82 + wob(0.7, 10)]];
      case 'lift': return [[-34, -140], [34, -140]];
      case 'write': return [[-20, -14], [14 + sn(t, 0.32, rnd(sd)) * 6, -12]];
      case 'sit': return [[-34, -12], [34, -12]];
      case 'seat': return [[-36, 0], [36, 0]];
      case 'shake': return [[-37, -30], [64, -52 + sn(t, 0.36) * 6]];
      case 'cover': return [[-30, -134], [30, -134]];
      case 'pull': return [[56, -66], [66, -58]];
      case 'kick': return [[-50 - kick * 8, -78], [40, -40 - kick * 30]];
      case 'hold': return [[-30, -50], [30, -50]];
      case 'dig': return [[14, -22], [40, -28]];
      case 'lamps': return [[-62, -92 + wob(1.7, 2)], [62, -92 - wob(1.7, 2)]];
      default: return chair ? [[-34, -22], [34, -22]] : [[-38 + wob(2.3), -26], [38 + wob(2.3), -26]];
    }
  })();
  const Shoe: React.FC<{p: P; r?: number; d?: number}> = ({p, r = 0, d = 1}) => (
    <g transform={`translate(${p[0]} ${p[1]}) rotate(${r}) scale(${d} 1)`} {...S}>
      <path d="M-10 0V-12Q-10 -19 -2 -18Q4 -12 13 -11Q20 -9 20 0Z" fill={shoe} stroke={OUT} strokeWidth={2.4} />
      <path d="M-10 -1H20" stroke={w.team ? '#7b3b8f' : '#fff'} strokeWidth={3} />
      <path d="M1 -15l5 4" stroke={w.team ? '#7b3b8f' : '#fff'} strokeWidth={2} />
    </g>
  );
  const leg = (i: 0 | 1) => {
    const d = i ? 1 : -1,
      h: P = [d * 12, 0];
    if (chair)
      return (
        <g key={i}>
          {limb(`M${d * 9} 0L${34 + d * 5} 4`, 24, low)}
          {limb(`M${36 + d * 5} 6L${42 + d * 6} 44`, 12, w.skin)}
          {limb(`M${39 + d * 5} 26L${42 + d * 6} 44`, 13, CREAM)}
          <Shoe p={[42 + d * 6, 60]} />
        </g>
      );
    if (sit)
      return (
        <g key={i}>
          {limb(`M${d * 10} -4Q${d * 46} -10 ${d * 48} 4`, 15, w.skin)}
          {limb(`M${d * 48} 6Q${d * 30} 16 ${-d * 6} 12`, 14, w.skin)}
          {limb(`M${d * 24} 13L${-d * 6} 12`, 14, CREAM)}
          {limb(`M${d * 9} -4L${d * 30} -6`, 24, low)}
          <Shoe p={[-d * 12, 20]} d={-d} />
        </g>
      );
    if (act === 'seat') {
      const z = sn(t, 1.7, rnd(sd) + i * 0.5) * 7;
      return (
        <g key={i}>
          {limb(`M${d * 13} 8L${d * 14 + z} 58`, 13, w.skin)}
          {limb(`M${d * 14 + z * 0.6} 38L${d * 14 + z} 60`, 14, CREAM)}
          {limb(`M${d * 13} 0V12`, 25, low)}
          <Shoe p={[d * 14 + z, 78]} d={d} />
        </g>
      );
    }
    const f: P = [feet[i][0], feet[i][1] - hy - 10],
      m = bend(h, f, run || act === 'kick' || act === 'pull' ? 42 : 39.5, run || act === 'kick' || act === 'pull' ? 40 : 38.8, run || act === 'kick' || act === 'pull' ? -1 : act === 'dig' ? -1 : -d),
      foot = run ? cl(-feet[i][1] / 34) * 46 + (feet[i][0] < 0 ? 14 : -8) : act === 'kick' && i ? mix(50, -28, kick) : 0;
    const q1: P = [mix(m[0], f[0], 0.35), mix(m[1], f[1], 0.35)],
      hem: P = [mix(h[0], m[0], 0.55), mix(h[1], m[1], 0.55)];
    return (
      <g key={i}>
        {limb(`M${h}L${m}L${f}`, 13, w.skin)}
        {limb(`M${q1}L${f}`, 14, CREAM)}
        {limb(`M${h}L${hem}`, 25, low)}
        <Shoe p={[f[0], f[1] + 10]} r={foot} d={run || act === 'kick' || act === 'pull' ? 1 : d} />
      </g>
    );
  };
  const arm = (i: 0 | 1) => {
    const d = i ? 1 : -1,
      sh: P = [d * 23, -80],
      h = H[i],
      m = bend(sh, h, 32, 32, act === 'shrug' || act === 'lamps' || (act === 'talk' && i) ? d : run || act === 'pull' || act === 'dig' ? -1 : -d),
      c: P = [mix(sh[0], m[0], 0.6), mix(sh[1], m[1], 0.6)];
    return (
      <g key={i}>
        <g transform={`translate(${h[0]} ${h[1]})`}>{i ? null : inL}</g>
        {limb(`M${sh}L${m}L${h}`, 11, w.skin)}
        {limb(`M${sh}L${c}`, 19, top)}
        <path d={`M${c[0] - (c[1] - sh[1]) * 0.28} ${c[1] + (c[0] - sh[0]) * 0.28}L${c[0] + (c[1] - sh[1]) * 0.28} ${c[1] - (c[0] - sh[0]) * 0.28}`} stroke={trim} strokeWidth={4} strokeLinecap="round" />
        <g transform={`translate(${h[0]} ${h[1]})`}>{i ? inR : null}</g>
        <circle cx={h[0]} cy={h[1]} r={w.acc === 'gloves' ? 10 : 7.4} fill={w.acc === 'gloves' ? '#58a8ee' : w.skin} stroke={OUT} strokeWidth={2.3} />
      </g>
    );
  };
  const behind = act === 'cheer' || act === 'lift' || act === 'cover' || run;
  return (
    <g>
      {shade > 0 && <Shade x={x} y={y} rx={(sit ? 58 : chair ? 60 : 36) * k * (1 - cl(up / 300) * 0.5)} o={shade * (1 - cl(up / 300) * 0.5)} />}
      <g transform={`translate(${x} ${y - up * k}) rotate(${a}) scale(${(flip ? -k : k) * (2 - sq)} ${k * sq})`}>
        {chair && <Chair t={t} turn={ph * 90} part={0} />}
        <g transform={`translate(0 ${hy})`}>
          {(!seat || chair) && !sit && leg(run && Math.cos(q) > 0 ? 1 : 0)}
          <g transform={`rotate(${lean})`}>
            {bk}
            {behind && arm(0)}
          </g>
          {(!seat || chair) && !sit && leg(run && Math.cos(q) > 0 ? 0 : 1)}
          <g transform={`rotate(${lean})`}>
            {!sit && act !== 'seat' && <path d="M-26 -30L-27 -4Q0 6 27 -4L26 -30Z" fill={low} stroke={OUT} strokeWidth={2.3} />}
            <path d={`M-9 -96h18v14h-18z`} fill={w.skin} stroke={OUT} strokeWidth={2} />
            <path d={`M-31 -76Q-27 -93 -11 -94Q0 -84 11 -94Q27 -93 31 -76L27 -52L28 -20Q0 ${-12 + br * 0.4} -28 -20L-27 -52Z`} fill={top} stroke={OUT} strokeWidth={2.4} {...S} />
            <path d="M-26 -52L-27 -21Q-12 -17 -4 -17Q-18 -34 -18 -76L-28 -74Z" fill={top2} opacity={shirt ? 1 : 0.5} />
            <path d="M-12 -94Q0 -82 12 -94" stroke={trim} strokeWidth={4.4} fill="none" {...S} />
          </g>
          {(sit || act === 'seat') && [0, 1].map((i) => leg(i as 0 | 1))}
          <g transform={`rotate(${lean})`}>
            <g transform={`translate(0 ${-124 + br * 0.5}) rotate(${sn(t, 3.1, rnd(sd)) * 2 - lean * 0.6 + (feel === 'sleep' ? 14 : 0)}) scale(1.12)`}>
              <Head w={w} t={t} feel={feel} dir={dir} ly={ly} seed={sd} sw={run ? -12 : up > 6 ? sn(t, 0.5) * 6 : 0} />
              {hat}
            </g>
            {!behind && arm(0)}
            {arm(1)}
          </g>
        </g>
        {chair && <Chair t={t} turn={ph * 90} part={1} />}
      </g>
    </g>
  );
};
const Chair: React.FC<{t: number; turn: number; part: 0 | 1}> = ({turn, part}) => (
  <g {...S}>
    {part === 0 ? (
      <g>
        <path d="M-34 -150V-60H30" stroke={OUT} strokeWidth={12} fill="none" />
        <path d="M-34 -150V-60H30" stroke="#58a8ee" strokeWidth={7} fill="none" />
        <path d="M-34 -150H-48" stroke={OUT} strokeWidth={9} />
      </g>
    ) : (
      <g>
        <path d="M30 -60L42 -14H56" stroke={OUT} strokeWidth={9} fill="none" />
        <path d="M30 -60L42 -14H56" stroke="#58a8ee" strokeWidth={5} fill="none" />
        <circle cx={30} cy={-10} r={10} fill="#e6edf3" stroke={OUT} strokeWidth={5} />
        <g transform={`translate(-12 -42) rotate(${turn})`}>
          <circle r={40} fill="#ffffff" fillOpacity=".25" stroke={OUT} strokeWidth={8} />
          <circle r={35} fill="none" stroke="#c3d2de" strokeWidth={3} />
          {[0, 45, 90, 135].map((g) => (
            <path key={g} d="M-34 0H34" stroke="#9db0c0" strokeWidth={2.4} transform={`rotate(${g})`} />
          ))}
          <circle r={7} fill="#58a8ee" stroke={OUT} strokeWidth={2.4} />
        </g>
      </g>
    )}
  </g>
);

/* ------------------------------------------------ the megaphone with legs: the loudest one, so that no child is the villain ------------------------------------------------ */
export type LoudMood = 'shout' | 'proud' | 'oops' | 'soft' | 'sleep' | 'happy';
export const Loud: React.FC<{t: number; x: number; y: number; s?: number; mood?: LoudMood; go?: number; ph?: number; flip?: boolean; a?: number; look?: number; armUp?: number; sq?: number; seat?: boolean; inR?: any; hat?: any; up?: number; shade?: number}> = ({
  t, x, y, s = 1, mood = 'proud', go = 0, ph = 0, flip, a = 0, look = 0.6, armUp = 0, sq = 1, seat, inR, hat, up = 0, shade = 0.3,
}) => {
  const q = ph * Math.PI,
    loud = mood === 'shout' ? 1 : 0,
    pu = 1 + loud * Math.abs(sn(t, 0.26)) * 0.13,
    bob = go * Math.abs(Math.sin(q)) * 8 + sn(t, 1.9) * 2,
    f = (d: number): P => (seat ? [d * 20 + 10 + sn(t, 1.5, d * 0.25) * 4, 46] : [d * 20 + Math.sin(q + (d > 0 ? Math.PI : 0)) * 28 * go, -Math.max(0, Math.cos(q + (d > 0 ? Math.PI : 0))) * 18 * go]);
  return (
    <g>
      {!seat && <Shade x={x} y={y} rx={78 * s} o={shade} />}
      <g transform={`translate(${x} ${y - up}) rotate(${a}) scale(${(flip ? -s : s) * (2 - sq)} ${s * sq})`} {...S}>
        {[-1, 1].map((d) => {
          const [fx, fy] = f(d);
          return (
            <g key={d}>
              {limb(`M${d * 18} ${seat ? -14 : -70 - bob}Q${(d * 18 + fx) / 2 + 8} ${(seat ? 10 : -36) + fy / 2} ${fx} ${fy - 10}`, 9, '#8f4a62')}
              <path d={`M${fx - 13} ${fy}V${fy - 13}Q${fx - 11} ${fy - 22} ${fx} ${fy - 20}Q${fx + 24} ${fy - 16} ${fx + 25} ${fy}Z`} fill="url(#gYellow)" stroke={OUT} strokeWidth={3.4} />
            </g>
          );
        })}
        <g transform={`translate(0 ${seat ? 58 : 0}) translate(0 ${-bob}) rotate(${(mood === 'soft' ? 6 : loud * -7) + sn(t, 2.7) * 1.5} 0 -120)`}>
          {limb(`M-30 -112Q-76 ${mix(-90, -150, armUp)} ${mix(-78, -70, armUp)} ${mix(-60, -206, armUp) + sn(t, 0.7) * 3}`, 9, '#8f4a62')}
          <circle cx={mix(-78, -70, armUp)} cy={mix(-60, -206, armUp) + sn(t, 0.7) * 3} r={11} fill="#fff" stroke={OUT} strokeWidth={3.2} />
          <path d="M-30 -84L-20 -52H4L2 -92Z" fill="url(#gCream)" stroke={OUT} strokeWidth={3.6} />
          <rect x={-104} y={-158} width={38} height={66} rx={13} fill="url(#gCream)" stroke={OUT} strokeWidth={4} />
          <path d={`M-72 -156Q0 -168 ${64 * pu} ${-125 - 98 * pu}V${-125 + 90 * pu}Q0 -86 -72 -94Z`} fill="url(#gPink)" stroke={OUT} strokeWidth={4.4} />
          <path d="M-46 -160Q-30 -162 -22 -164V-90Q-34 -92 -46 -93Z" fill={CREAM} opacity=".9" stroke={OUT} strokeWidth={2.4} />
          <path d={`M-10 -156Q30 -168 ${56 * pu} -200`} stroke="#fff" strokeWidth={7} opacity=".5" fill="none" />
          <ellipse cx={64 * pu} cy={-127} rx={30} ry={94 * pu} fill="url(#gCream)" stroke={OUT} strokeWidth={4.4} />
          <ellipse cx={67 * pu} cy={-127} rx={20} ry={76 * pu} fill="url(#gMouth)" stroke={OUT} strokeWidth={3} />
          <ellipse cx={74} cy={-88} rx={12} ry={loud ? 26 : 16} fill="#ff8fa3" />
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${2 + d * 21} ${-181 - (d > 0 ? 7 : 0)})`}>
              {mood === 'sleep' || mood === 'happy' || blink(t, 0.7) > 0.6 ? (
                <g>
                  <circle r={18} fill="url(#gPink)" stroke={OUT} strokeWidth={3.4} />
                  <path d={mood === 'happy' ? 'M-9 4Q0 -9 9 4' : 'M-10 1Q0 8 10 1'} stroke={OUT} strokeWidth={4} fill="none" />
                </g>
              ) : (
                <g>
                  <circle r={mood === 'oops' ? 22 : 18} fill="#fffdf6" stroke={OUT} strokeWidth={3.4} />
                  <circle cx={look * 7} cy={mood === 'soft' ? 4 : 0} r={mood === 'oops' ? 5 : 8} fill={OUT} />
                  <circle cx={look * 7 + 3} cy={-3} r={2.6} fill="#fff" />
                </g>
              )}
              {(mood === 'shout' || mood === 'proud') && <path d={`M-16 ${d * -6 - 22}L16 ${d * 6 - 22}`} stroke={OUT} strokeWidth={6.5} />}
              {mood === 'oops' && <path d={`M-13 ${d * 5 - 32}L13 ${d * -5 - 32}`} stroke={OUT} strokeWidth={6} />}
            </g>
          ))}
          {hat}
          {limb(`M2 -104Q30 ${mix(-60, -120, armUp)} ${mix(20, 44, armUp)} ${mix(-54, -212, armUp) + sn(t, 0.8) * 3}`, 9, '#8f4a62')}
          <g transform={`translate(${mix(20, 44, armUp)} ${mix(-54, -212, armUp) + sn(t, 0.8) * 3})`}>
            {inR}
            <circle r={11} fill="#fff" stroke={OUT} strokeWidth={3.2} />
          </g>
        </g>
      </g>
    </g>
  );
};
/** rings of sound flying out of a mouth */
export const Waves: React.FC<{t: number; a: number; b?: number; x: number; y: number; r?: number; ang?: number; c?: string; n?: number; w?: number}> = ({t, a, b = 1e9, x, y, r = 900, ang = 0, c = '#fff', n = 5, w = 16}) =>
  t < a || t > b + 0.7 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${ang})`} fill="none" strokeLinecap="round">
      {[...Array(n)].map((_, i) => {
        const q = ((t - a) * 1.25 + i / n) % 1,
          born = t - q / 1.25;
        if (born < a - 0.02 || born > b) return null;
        const R = 60 + q * r;
        return (
          <g key={i} opacity={Math.sin(q * Math.PI) ** 0.7}>
            <path d={`M${R * 0.72} ${-R * 0.55}Q${R * 1.12} 0 ${R * 0.72} ${R * 0.55}`} stroke="#d43d63" strokeWidth={w * (1 + q) + 8} opacity=".55" />
            <path d={`M${R * 0.72} ${-R * 0.55}Q${R * 1.12} 0 ${R * 0.72} ${R * 0.55}`} stroke={c} strokeWidth={w * (1 + q)} />
          </g>
        );
      })}
    </g>
  );

/* ------------------------------------------------ the banana ------------------------------------------------ */
export const Banana: React.FC<{t: number; x: number; y: number; s?: number; feel?: 'joy' | 'calm' | 'sleep' | 'wow' | 'read'; bow?: number; act?: 'stand' | 'seat' | 'write'; up?: number; a?: number; flip?: boolean; shade?: number; arms?: number; ph?: number; go?: number}> = ({t, x, y, s = 1, feel = 'calm', bow = 0, act = 'stand', up = 0, a = 0, flip, shade = 0.28, arms = 0, ph = 0, go = 0}) => {
  const shut = feel === 'sleep' ? 1 : blink(t, 1.3),
    seat = act === 'seat',
    lift = seat ? 28 : 0,
    q = ph * Math.PI;
  return (
    <g>
      {shade > 0 && <Shade x={x} y={y} rx={40 * s} o={shade * (1 - cl(up / 300))} />}
      <g transform={`translate(${x} ${y - up}) rotate(${a}) scale(${flip ? -s : s} ${s})`} {...S}>
        {[-1, 1].map((d) => (
          <g key={d} transform={seat ? undefined : `rotate(${Math.sin(q + (d > 0 ? Math.PI : 0)) * 26 * go} ${d * 10} -30)`}>
            {limb(seat ? `M${d * 12} -8Q${20 + d * 10} -14 ${34 + d * 7} ${20 + sn(t, 1.6, d * 0.3) * 4}` : `M${d * 11} -32V-8`, 5, '#8d5a1c')}
            <ellipse cx={seat ? 40 + d * 7 : d * 11 + 5} cy={seat ? 24 + sn(t, 1.6, d * 0.3) * 4 : -5} rx={12} ry={6.5} fill={PINK} stroke={OUT} strokeWidth={2.6} />
          </g>
        ))}
        <g transform={`translate(0 ${lift}) rotate(${bow * 58 + sn(t, 2.1) * 2} 0 -34)`}>
          {limb(`M-20 -84Q${mix(-44, -52, arms)} ${mix(-66, -96, arms)} ${mix(-40, -50, arms)} ${mix(-46, -136, arms) + sn(t, 0.6) * 3 * arms}`, 5, '#8d5a1c')}
          <path d="M-14 -28Q-46 -92 -8 -158L-5 -178Q2 -184 9 -178L10 -158Q38 -124 32 -74Q27 -40 10 -26Q-4 -20 -14 -28Z" fill="url(#gYellow)" stroke={OUT} strokeWidth={4} />
          <path d="M-4 -34Q-28 -92 0 -152" stroke="#f0a21c" strokeWidth={5} fill="none" opacity=".75" />
          <path d="M18 -140Q30 -112 25 -78" stroke="#fffbd6" strokeWidth={6} fill="none" opacity=".9" />
          <path d="M-9 -160L-5 -178Q2 -184 9 -178L11 -160Q0 -166 -9 -160Z" fill="#8d5a1c" stroke={OUT} strokeWidth={3} />
          <g transform="translate(6 -104)">
            {[-9.5, 9.5].map((d) =>
              feel === 'joy' || feel === 'read' ? (
                <path key={d} d={`M${d - 5.5} 2q5.5 -9 11 0`} stroke={OUT} strokeWidth={3.6} fill="none" />
              ) : shut > 0.6 ? (
                <path key={d} d={`M${d - 5.5} 0q5.5 5 11 0`} stroke={OUT} strokeWidth={3.4} fill="none" />
              ) : (
                <g key={d}>
                  <ellipse cx={d} rx={feel === 'wow' ? 7.6 : 6} ry={feel === 'wow' ? 9.4 : 7.6} fill="#fff" stroke={OUT} strokeWidth={1.8} />
                  <circle cx={d + 1.6} cy={1} r={3.8} fill={OUT} />
                </g>
              ),
            )}
            {[-1, 1].map((d) => (
              <ellipse key={d} cx={d * 17} cy={11} rx={5} ry={3} fill="#ff7a5c" opacity=".55" />
            ))}
            {feel === 'wow' ? <ellipse cy={16} rx={4} ry={5.4} fill="#7a1f33" stroke={OUT} strokeWidth={2} /> : <path d={feel === 'joy' ? 'M-8 10Q0 25 8 10Z' : 'M-6 12Q0 18 6 12'} fill={feel === 'joy' ? '#7a1f33' : 'none'} stroke={OUT} strokeWidth={2.8} />}
          </g>
          {limb(`M27 -84Q${mix(46, 58, arms)} ${mix(-66, -92, arms)} ${mix(bow > 0.1 ? 8 : 42, 54, arms)} ${mix(bow > 0.1 ? -62 : -46, -134, arms) - sn(t, 0.6) * 3 * arms}`, 5, '#8d5a1c')}
        </g>
        {feel === 'sleep' && [0, 1, 2].map((i) => {
          const z = (t * 0.4 + i / 3) % 1;
          return (
            <Txt key={i} x={36 + z * 34} y={-150 + lift - z * 60} s={14 + z * 16} c="#4a63b8" o={Math.sin(z * Math.PI)}>
              z
            </Txt>
          );
        })}
      </g>
    </g>
  );
};

/* ------------------------------------------------ the goal, which is alive ------------------------------------------------ */
const mesh = (a: P, b: P, c: P, d: P, nx: number, ny: number, bulge: P = [0, 0]) => {
  const at2 = (u: number, v: number): P => {
    const k = Math.sin(u * Math.PI) * Math.sin(v * Math.PI);
    return [mix(mix(a[0], b[0], u), mix(d[0], c[0], u), v) + bulge[0] * k, mix(mix(a[1], b[1], u), mix(d[1], c[1], u), v) + bulge[1] * k];
  };
  let o = '';
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= 6; j++) o += `${j ? 'L' : 'M'}${at2(i / nx, j / 6).map((n) => n.toFixed(1))}`;
  for (let i = 0; i <= ny; i++) for (let j = 0; j <= 6; j++) o += `${j ? 'L' : 'M'}${at2(j / 6, i / ny).map((n) => n.toFixed(1))}`;
  return o;
};
/** seen from the side, open to the left. x, y = the foot of the near post. feet: how far each foot is off the ground; legs: how tall it stands on its legs */
export const Goal: React.FC<{t: number; x: number; y: number; s?: number; legs?: number; feet?: [number, number]; step?: number; a?: number; look?: [number, number]; mood?: 'post' | 'sly' | 'innocent' | 'joy' | 'shock'; bulge?: number; clap?: number; flip?: boolean; children?: any}> = ({t, x, y, s = 1, legs = 0, feet = [0, 0], step = 0, a = 0, look = [0, 0], mood = 'post', bulge = 0, clap = 0, flip, children}) => {
  const L0 = legs * 52,
    B = 'url(#gCream)',
    post = (d: string, w = 17) => (
      <g fill="none" {...S}>
        <path d={d} stroke={OUT} strokeWidth={w + 7} />
        <path d={d} stroke="#ffffff" strokeWidth={w} />
        <path d={d} stroke="#cdbfe0" strokeWidth={w * 0.32} transform="translate(4 3)" opacity=".8" />
      </g>
    ),
    shoe = (px: number, py: number, k: number, up: number) =>
      legs <= 0.02 ? null : (
        <g {...S}>
          {limb(`M${px} ${py - L0}Q${px + 12 - step} ${py - L0 / 2 - up * 0.6} ${px + step} ${py - 12 - up}`, 10 * k, '#8f4a62')}
          <g transform={`translate(${px + step} ${py - up}) scale(${k * legs}) rotate(${-up * 0.35})`}>
            <path d="M-15 0V-15Q-14 -26 -2 -24Q24 -20 27 0Z" fill="url(#gRed)" stroke={OUT} strokeWidth={4} transform="scale(-1 1)" />
            <path d="M-24 -2H14" stroke="#fff" strokeWidth={5} />
          </g>
        </g>
      ),
    open = mood !== 'post',
    b: P = [bulge * 130, -bulge * 24];
  const hand = (d: number): P => (clap ? [-34 + d * (8 + 26 * Math.abs(sn(t, 0.34))), -196] : mood === 'innocent' ? [d > 0 ? 46 : -52, -110] : [d > 0 ? 48 : -44, -120]);
  return (
    <g>
      <path d={`M${x} ${y}L${x + 122 * s * (flip ? -1 : 1)} ${y - 66 * s}L${x + 262 * s * (flip ? -1 : 1)} ${y - 60 * s}L${x + 182 * s * (flip ? -1 : 1)} ${y + 6 * s}Z`} fill="#2a2a66" opacity=".16" />
      <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
        {shoe(118, -66, 0.8, feet[1])}
        <g transform={`translate(0 ${-L0}) rotate(${a} 60 0)`}>
          <path d={mesh([80, -290], [172, 0], [252, -60], [182, -280], 7, 6, b)} stroke="#fff" strokeWidth={3} fill="none" opacity=".95" />
          <path d={mesh([118, -288], [118, -66], [252, -60], [182, -280], 6, 6)} stroke="#fff" strokeWidth={2.4} fill="none" opacity=".7" />
          <path d="M80 -290L182 -280L252 -60L172 0Z" fill="#fff" opacity=".12" />
          {post('M172 0L252 -60', 9)}
          {post('M118 -66V-288', 13)}
          {children}
          <path d={mesh([0, -300], [80, -290], [182, -280], [118, -288], 4, 4)} stroke="#fff" strokeWidth={2.6} fill="none" opacity=".9" />
          <path d={mesh([0, -300], [0, 0], [172, 0], [80, -290], 7, 6)} stroke="#fff" strokeWidth={3} fill="none" opacity=".95" />
          {post('M0 0L172 0L80 -290', 9)}
          {post('M0 -300L118 -288', 15)}
          {post('M0 0V-300')}
          {open && (
            <g {...S}>
              {[1, -1].map((d) => {
                const h = hand(d);
                return (
                  <g key={d}>
                    {limb(`M0 -178Q${h[0] * 0.8} ${clap ? -160 : -176} ${h[0]} ${h[1]}`, 8, '#8f4a62')}
                    <circle cx={h[0]} cy={h[1]} r={13} fill="#fff" stroke={OUT} strokeWidth={3.4} />
                  </g>
                );
              })}
              <g transform="translate(48 -318)">
                {[-24, 24].map((d) => (
                  <g key={d} transform={`translate(${d} ${d * 0.08})`}>
                    <circle r={mood === 'shock' ? 25 : 21} fill="#fffdf6" stroke={OUT} strokeWidth={4} />
                    {mood === 'joy' || blink(t, 1.9) > 0.6 ? (
                      <path d="M-11 4Q0 -10 11 4" stroke={OUT} strokeWidth={5} fill="none" />
                    ) : (
                      <g>
                        <circle cx={look[0] * 9} cy={look[1] * 9} r={mood === 'shock' ? 6 : 9.5} fill={OUT} />
                        <circle cx={look[0] * 9 + 3} cy={look[1] * 9 - 3} r={3} fill="#fff" />
                      </g>
                    )}
                    {mood === 'sly' && <path d={`M-20 ${d > 0 ? -16 : -26}L20 ${d > 0 ? -26 : -16}`} stroke={OUT} strokeWidth={6} />}
                  </g>
                ))}
                {mood === 'innocent' ? (
                  <ellipse cy={38} rx={7} ry={8} fill="#7a1f33" stroke={OUT} strokeWidth={3} />
                ) : mood === 'shock' ? (
                  <ellipse cy={42} rx={9} ry={12} fill="#7a1f33" stroke={OUT} strokeWidth={3} />
                ) : (
                  <path d={mood === 'joy' ? 'M-20 30Q0 62 20 30Z' : 'M-12 36Q4 46 16 32'} fill={mood === 'joy' ? '#7a1f33' : 'none'} stroke={OUT} strokeWidth={4.5} />
                )}
              </g>
            </g>
          )}
        </g>
        {shoe(0, 0, 1, feet[0])}
      </g>
    </g>
  );
};

/* ------------------------------------------------ the ball ------------------------------------------------ */
export const Football: React.FC<{x: number; y: number; r?: number; a?: number; sx?: number; sy?: number; sh?: number}> = ({x, y, r = 34, a = 0, sx = 1, sy = 1, sh}) => {
  const pent = (cx: number, cy: number, k: number, g: number) => (
    <polygon key={g + '_' + cx.toFixed(1)} points={[0, 1, 2, 3, 4].map((i) => `${cx + Math.cos((i * 72 + g) * (Math.PI / 180)) * k},${cy + Math.sin((i * 72 + g) * (Math.PI / 180)) * k}`).join(' ')} fill={GRAPE} stroke={GRAPE2} strokeWidth={2} strokeLinejoin="round" />
  );
  return (
    <g>
      {sh !== undefined && <Shade x={x} y={sh} rx={r * cl(1.1 - (sh - y) / 900, 0.4, 1.1)} o={0.3 * cl(1.2 - (sh - y) / 700)} />}
      <g transform={`translate(${x} ${y}) scale(${(r / 40) * sx} ${(r / 40) * sy})`}>
        <circle r={40} fill="url(#gBall)" stroke={OUT} strokeWidth={4.4} />
        <clipPath id="fball">
          <circle r={38} />
        </clipPath>
        <g clipPath="url(#fball)">
          <g transform={`rotate(${a})`}>
            {pent(0, 0, 14, -90)}
            {[0, 1, 2, 3, 4].map((i) => {
              const g = ((i * 72 - 90) * Math.PI) / 180;
              return (
                <g key={i}>
                  <path d={`M${Math.cos(g) * 14} ${Math.sin(g) * 14}L${Math.cos(g) * 28} ${Math.sin(g) * 28}`} stroke={GRAPE2} strokeWidth={2.4} />
                  {pent(Math.cos(g) * 40, Math.sin(g) * 40, 14, i * 72 + 90)}
                </g>
              );
            })}
          </g>
        </g>
        <ellipse cx={-14} cy={-18} rx={11} ry={7} fill="#fff" opacity=".85" transform="rotate(-34 -14 -18)" />
      </g>
    </g>
  );
};

/* ------------------------------------------------ the scoreboard ------------------------------------------------ */
const Tile: React.FC<{x: number; old: any; now: any; p: number}> = ({x, old, now, p}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-118} y={-108} width={236} height={216} rx={24} fill="url(#gPaper)" stroke={OUT} strokeWidth={5} />
    <g transform={`scale(1 ${Math.max(0.02, Math.abs(Math.cos(p * Math.PI)))})`}>
      <rect x={-108} y={-98} width={216} height={196} rx={18} fill="#ffffff" stroke="#d9c9ef" strokeWidth={4} />
      {p < 0.5 ? old : now}
    </g>
    <path d="M-116 0H116" stroke="#cbb8e2" strokeWidth={4} opacity=".8" />
  </g>
);
export const Digits: React.FC<{n: number | string; s?: number}> = ({n, s = 160}) => (
  <Txt x={0} y={s * 0.36} s={s} c={GRAPE}>
    {n}
  </Txt>
);
/** centre of the board at x, y; it stands on `ground` */
export const Board: React.FC<{t: number; x: number; y: number; s?: number; ground?: number; l: [any, any, number]; r: [any, any, number]; a?: number}> = ({t, x, y, s = 1, ground, l, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} {...S}>
    {ground !== undefined && [-210, 210].map((q) => (
      <g key={q}>
        <Shade x={q} y={(ground - y) / s} rx={46} />
        <rect x={q - 16} y={130} width={32} height={Math.max(0, (ground - y) / s - 130)} fill="url(#gWood)" stroke={OUT} strokeWidth={5} />
      </g>
    ))}
    <rect x={-330} y={-190} width={660} height={350} rx={40} fill="url(#gGrape)" stroke={OUT} strokeWidth={7} />
    <rect x={-314} y={-176} width={628} height={26} rx={13} fill="#fff" opacity=".22" />
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 150} -152)`}>
        <path d="M-30 -8L-14 -18Q0 -6 14 -18L30 -8L22 10L15 6V28H-15V6L-22 10Z" fill={d < 0 ? '#8d4aa3' : CREAM} stroke={d < 0 ? CREAM : OUT} strokeWidth={4} />
      </g>
    ))}
    <Tile x={-150} old={l[0]} now={l[1]} p={l[2]} />
    <Tile x={150} old={r[0]} now={r[1]} p={r[2]} />
    {[-24, 24].map((q) => (
      <circle key={q} cy={q} r={10 + 1.5 * sn(t, 1)} fill={SUN} stroke={OUT} strokeWidth={3} />
    ))}
  </g>
);

/* ------------------------------------------------ books and paper ------------------------------------------------ */
/** the closed rule book: cream, grape ribbon, a quiet face */
export const Book: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: 'calm' | 'happy' | 'no'; legs?: number; sq?: number; look?: number}> = ({t, x, y, s = 1, a = 0, mood = 'calm', legs = 0, sq = 1, look = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (2 - sq)} ${s * sq})`} {...S}>
    {legs > 0 && [-1, 1].map((d) => (
      <g key={d}>
        {limb(`M${d * 26} -14V${-6 + 34 * legs}`, 8, '#8f4a62')}
        <path d={`M${d * 26 - 12} ${36 * legs}q0 -16 12 -16q18 2 20 16z`} fill="url(#gGrape)" stroke={OUT} strokeWidth={3.4} />
      </g>
    ))}
    <path d="M-88 -240H92V-8H-88Z" fill="url(#gPaper)" stroke={OUT} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M86 ${-232 + i * 0.5}V-14`} stroke="#d9c7a4" strokeWidth={2} transform={`translate(${-i * 4} 0)`} />
    ))}
    <path d="M-100 -230Q-100 -248 -82 -248H70Q80 -248 80 -238V-12Q80 0 70 0H-82Q-100 0 -100 -18Z" fill="url(#gCream)" stroke={OUT} strokeWidth={5.6} />
    <path d="M-100 -230Q-100 -248 -82 -248H-70V0H-82Q-100 0 -100 -18Z" fill="url(#gGrape)" stroke={OUT} strokeWidth={4} />
    <path d="M36 -248V-150L50 -166L64 -150V-248Z" fill="url(#gGrape)" stroke={OUT} strokeWidth={3.6} />
    <rect x={-54} y={-232} width={74} height={10} rx={5} fill="#cdb78f" opacity=".7" />
    <g transform="translate(4 -112)">
      {[-24, 24].map((d) =>
        mood === 'happy' || blink(t, 2.2) > 0.6 ? (
          <path key={d} d={`M${d - 11} 3q11 -16 22 0`} stroke={OUT} strokeWidth={5.4} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d} rx={11} ry={14} fill="#fff" stroke={OUT} strokeWidth={3} />
            <circle cx={d + look * 5} cy={2} r={7} fill={OUT} />
            <circle cx={d + look * 5 + 2} cy={-1} r={2.4} fill="#fff" />
            {mood === 'no' && <path d={`M${d - 12} ${d > 0 ? -18 : -24}L${d + 12} ${d > 0 ? -24 : -18}`} stroke={OUT} strokeWidth={5} />}
          </g>
        ),
      )}
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 44} cy={20} rx={10} ry={6} fill="#ff7a8c" opacity=".5" />
      ))}
      <path d={mood === 'happy' ? 'M-14 24Q0 48 14 24Z' : mood === 'no' ? 'M-12 32H12' : 'M-12 26Q0 38 12 26'} fill={mood === 'happy' ? '#7a1f33' : 'none'} stroke={OUT} strokeWidth={4.6} />
    </g>
  </g>
);
/** an open book seen straight on; w, h = one page. l, r are drawn on the pages (0,0 = middle of that page). turn: a page going from right to left */
export const Open: React.FC<{x: number; y: number; w: number; h: number; l?: any; r?: any; turn?: number; shut?: number; kx?: number; ky?: number; a?: number; edge?: number; tl?: any; tr?: any}> = ({x, y, w, h, l, r, turn = 0, shut = 0, kx = 1, ky = 1, a = 0, edge = 10, tl, tr}) => {
  const pg = (d: number, k = 1) => `M0 ${-h / 2}Q${d * w * 0.45 * k} ${-h / 2 - h * 0.05} ${d * w * k} ${-h / 2 + h * 0.012}V${h / 2 + h * 0.012}Q${d * w * 0.45 * k} ${h / 2 - h * 0.05} 0 ${h / 2}Z`,
    fold = Math.cos(shut * Math.PI);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${kx} ${ky})`} {...S}>
      <rect x={-w - 26} y={-h / 2 - 20} width={fold > 0 ? (w + 26) * 2 : w + 40} height={h + 46} rx={22} fill="url(#gGrape)" stroke={OUT} strokeWidth={6} />
      {[2, 1].map((i) => (
        <g key={i} transform={`translate(0 ${i * edge * 0.6})`}>
          <path d={pg(-1, 1 + i * 0.008)} fill="#efe0c0" stroke="#b79d76" strokeWidth={2.4} />
          {fold > 0 && <path d={pg(1, 1 + i * 0.008)} fill="#efe0c0" stroke="#b79d76" strokeWidth={2.4} />}
        </g>
      ))}
      <path d={pg(-1)} fill="url(#gPaper)" stroke={OUT} strokeWidth={4} />
      <g transform={`translate(${-w / 2} 0)`}>{l}</g>
      <g transform={`scale(${fold} 1) skewY(${-Math.sin(shut * Math.PI) * 16})`}>
        <path d={pg(1)} fill="url(#gPaper)" stroke={OUT} strokeWidth={4} />
        {fold > 0 && <g transform={`translate(${w / 2} 0)`}>{r}</g>}
      </g>
      {turn > 0 && turn < 1 && (
        <g transform={`scale(${Math.cos(turn * Math.PI)} 1) skewY(${-Math.sin(turn * Math.PI) * 17})`}>
          <path d={pg(1)} fill="#fffdf6" stroke={OUT} strokeWidth={4} />
          {Math.cos(turn * Math.PI) > 0 ? <g transform={`translate(${w / 2} 0)`}>{tr}</g> : <g transform={`translate(${w / 2} 0) scale(-1 1)`}>{tl}</g>}
        </g>
      )}
      <path d={`M0 ${-h / 2}V${h / 2}`} stroke="#cdb78f" strokeWidth={9} opacity=".55" />
    </g>
  );
};
/** a handwritten line that grows; p = how much of it is there */
export const Ink: React.FC<{x: number; y: number; w: number; p: number; s?: number; seed?: number; c?: string}> = ({x, y, w, p, s = 1, seed = 0, c = GRAPE}) => {
  if (p <= 0) return null;
  const n = Math.max(3, Math.round(w / (26 * s))),
    gap = 4 + Math.floor(rnd(seed) * 3);
  let d = `M${x} ${y}`,
    pen = true;
  for (let i = 0; i < n * cl(p); i++) {
    const h = (6 + rnd(i * 3.7 + seed) * 11) * s,
      X = x + i * 26 * s;
    if (i % gap === gap - 1) pen = false;
    else {
      d += `${pen ? '' : `M${X} ${y}`}q${6 * s} ${-h} ${13 * s} 0t${13 * s} ${-1 * s}`;
      pen = true;
    }
  }
  return <path d={d} stroke={c} strokeWidth={5 * s} fill="none" {...S} />;
};
export const Bubble: React.FC<{x: number; y: number; w?: number; h?: number; p: number; tail?: number; c?: string; children?: any; a?: number; edge?: string}> = ({x, y, w = 190, h = 130, p, tail = -1, c = '#fffdf6', children, a = 0, edge = OUT}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${a})`} {...S}>
      <path d={`M${-w / 2 + 34} ${-h / 2}H${w / 2 - 34}Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 34}V${h / 2 - 34}Q${w / 2} ${h / 2} ${w / 2 - 34} ${h / 2}H${tail * w * 0.14 + 22}L${tail * w * 0.3} ${h / 2 + 34}L${tail * w * 0.14 - 18} ${h / 2}H${-w / 2 + 34}Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 34}V${-h / 2 + 34}Q${-w / 2} ${-h / 2} ${-w / 2 + 34} ${-h / 2}Z`} fill={c} stroke={edge} strokeWidth={5.5} />
      {children}
    </g>
  );
export const Letter: React.FC<{i: number; s?: number; c?: string}> = ({i, s = 1, c = OUT}) => <path d={LETTERS[i % LETTERS.length]} transform={`scale(${s * (i % 10 === 5 ? 1.2 : i % 10 === 8 ? 0.9 : 1)})`} fill={c} />;

/* ------------------------------------------------ the three jobs: pencil, tool box, scale ------------------------------------------------ */
const Eyes: React.FC<{t: number; g?: number; r?: number; joy?: boolean; look?: number; ly?: number; seed?: number}> = ({t, g = 13, r = 9, joy, look = 0, ly = 0, seed = 0}) => (
  <g {...S}>
    {[-g, g].map((d) =>
      joy || blink(t, seed) > 0.6 ? (
        <path key={d} d={`M${d - r} 3q${r} ${-r * 1.5} ${r * 2} 0`} stroke={OUT} strokeWidth={r * 0.46} fill="none" />
      ) : (
        <g key={d}>
          <ellipse cx={d} rx={r} ry={r * 1.2} fill="#fff" stroke={OUT} strokeWidth={r * 0.28} />
          <circle cx={d + look * r * 0.45} cy={ly * r * 0.5} r={r * 0.56} fill={OUT} />
          <circle cx={d + look * r * 0.45 + r * 0.2} cy={ly * r * 0.5 - r * 0.24} r={r * 0.2} fill="#fff" />
        </g>
      ),
    )}
    <path d={`M${-g * 0.6} ${r * 1.7}Q0 ${r * (joy ? 3.6 : 2.6)} ${g * 0.6} ${r * 1.7}${joy ? 'Z' : ''}`} stroke={OUT} strokeWidth={r * 0.42} fill={joy ? '#7a1f33' : 'none'} />
  </g>
);
/** tip at x, y; it stands up and to the right by `a` degrees */
export const Pencil: React.FC<{t: number; x: number; y: number; s?: number; a?: number; face?: boolean; joy?: boolean; c?: string}> = ({t, x, y, s = 1, a = 24, face = true, joy, c = 'url(#gYellow)'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    <path d="M0 0L-24 -62H24Z" fill="#f6d9ae" stroke={OUT} strokeWidth={4} />
    <path d="M0 0L-9 -24H9Z" fill={GRAPE2} stroke={OUT} strokeWidth={3} />
    <path d="M-24 -62Q-16 -72 -8 -62Q0 -72 8 -62Q16 -72 24 -62V-232H-24Z" fill={c} stroke={OUT} strokeWidth={4.4} />
    <path d="M-10 -70V-230" stroke="#fff" strokeWidth={6} opacity=".5" />
    <rect x={-27} y={-256} width={54} height={26} rx={4} fill="url(#gSteel)" stroke={OUT} strokeWidth={4} />
    <path d="M-23 -256V-276Q-22 -292 0 -292Q22 -292 23 -276V-256Z" fill="url(#gPink)" stroke={OUT} strokeWidth={4} />
    {face && (
      <g transform={`translate(0 -158) rotate(${-a * 0.7})`}>
        <Eyes t={t} g={11} r={9} joy={joy} seed={0.4} ly={0.8} />
      </g>
    )}
  </g>
);
export const ToolBox: React.FC<{t: number; x: number; y: number; s?: number; open?: number; joy?: boolean}> = ({t, x, y, s = 1, open = 0, joy}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <Shade x={0} y={0} rx={130} />
    <g transform={`translate(0 ${-open * 60})`} opacity={cl(open * 4)}>
      <g transform={`rotate(${-16 + sn(t, 1.3) * 5} -60 -100)`}>
        <rect x={-68} y={-190} width={17} height={110} rx={6} fill="url(#gWood)" stroke={OUT} strokeWidth={4} />
        <path d="M-96 -212H-34Q-26 -200 -34 -186H-84Q-100 -190 -104 -204Z" fill="url(#gSteel)" stroke={OUT} strokeWidth={4} />
      </g>
      <g transform={`rotate(${4 + sn(t, 1.5, 0.3) * 5} 0 -100)`}>
        <path d="M-8 -80V-170Q-24 -178 -22 -198Q-20 -212 -10 -216V-196L0 -190L10 -196V-216Q22 -210 22 -196Q22 -178 8 -170V-80Z" fill="url(#gSteel)" stroke={OUT} strokeWidth={4} />
      </g>
      <g transform={`rotate(${20 + sn(t, 1.4, 0.6) * 5} 60 -100)`}>
        <rect x={52} y={-150} width={18} height={70} rx={8} fill="url(#gRed)" stroke={OUT} strokeWidth={4} />
        <path d="M57 -150V-206H65V-150Z" fill="url(#gSteel)" stroke={OUT} strokeWidth={4} />
      </g>
    </g>
    <g transform={`translate(-112 -104) rotate(${-open * 104})`}>
      <path d="M0 0V-22Q2 -34 16 -34H208Q222 -34 224 -22V0Z" fill="url(#gRed)" stroke={OUT} strokeWidth={5} />
      <path d="M80 -34V-54Q80 -66 92 -66H132Q144 -66 144 -54V-34" stroke={OUT} strokeWidth={15} fill="none" />
      <path d="M80 -34V-54Q80 -66 92 -66H132Q144 -66 144 -54V-34" stroke="#c3d2de" strokeWidth={7} fill="none" />
    </g>
    <path d="M-118 -106H118L110 0H-110Z" fill="url(#gRed)" stroke={OUT} strokeWidth={5.4} />
    <path d="M-108 -94H108" stroke="#fff" strokeWidth={6} opacity=".4" />
    {[-84, 84].map((q) => (
      <rect key={q} x={q - 13} y={-112} width={26} height={32} rx={6} fill="url(#gYellow)" stroke={OUT} strokeWidth={4} />
    ))}
    <g transform="translate(0 -60)">
      <Eyes t={t} g={24} r={14} joy={joy} seed={0.9} />
    </g>
  </g>
);
/** a balance scale. tilt over 0: the right side goes down */
export const Scale: React.FC<{t: number; x: number; y: number; s?: number; tilt?: number; l?: any; r?: any; joy?: boolean}> = ({t, x, y, s = 1, tilt = 0, l, r, joy}) => {
  const g = (tilt * Math.PI) / 180,
    pan = (d: number): P => [Math.cos(g) * 128 * d, -262 + Math.sin(g) * 128 * d];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
      <Shade x={0} y={0} rx={104} />
      <path d="M-84 0Q-80 -24 -30 -28H30Q80 -24 84 0Z" fill="url(#gYellow)" stroke={OUT} strokeWidth={5} />
      <rect x={-11} y={-270} width={22} height={246} fill="url(#gYellow)" stroke={OUT} strokeWidth={5} />
      {[-1, 1].map((d) => {
        const [px, py] = pan(d);
        return (
          <g key={d}>
            <path d={`M${px} ${py}L${px - 56} ${py + 118}M${px} ${py}L${px + 56} ${py + 118}`} stroke={OUT} strokeWidth={4} />
            <g transform={`translate(${px} ${py + 116})`}>{d < 0 ? l : r}</g>
            <path d={`M${px - 66} ${py + 116}H${px + 66}Q${px + 50} ${py + 150} ${px} ${py + 150}Q${px - 50} ${py + 150} ${px - 66} ${py + 116}Z`} fill="url(#gTeal)" stroke={OUT} strokeWidth={5} />
          </g>
        );
      })}
      <g transform={`translate(0 -262) rotate(${tilt})`}>
        <rect x={-138} y={-9} width={276} height={18} rx={9} fill="url(#gYellow)" stroke={OUT} strokeWidth={5} />
      </g>
      <circle cy={-268} r={40} fill="url(#gYellow)" stroke={OUT} strokeWidth={5} />
      <g transform="translate(0 -274)">
        <Eyes t={t} g={14} r={10} joy={joy} seed={1.6} look={cl(tilt / 10, -1, 1)} />
      </g>
    </g>
  );
};
export const Whistle: React.FC<{t: number; x: number; y: number; s?: number; a?: number; joy?: boolean; worry?: boolean}> = ({t, x, y, s = 1, a = 0, joy, worry}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    <path d="M-34 -36Q-70 -90 -20 -120Q40 -140 40 -90" stroke={GRAPE} strokeWidth={7} fill="none" />
    <path d="M-6 -46H92V-12H52Q52 46 -4 46Q-52 44 -52 -2Q-50 -44 -6 -46Z" fill="url(#gYellow)" stroke={OUT} strokeWidth={5.6} />
    <path d="M36 -46H62V-26H36Z" fill="#8d5a1c" stroke={OUT} strokeWidth={4} />
    <path d="M-34 -18Q-26 -34 -6 -36" stroke="#fff" strokeWidth={7} opacity=".8" fill="none" />
    <g transform={`translate(-2 -2) rotate(${-a})`}>
      <Eyes t={t} g={14} r={10} joy={joy} seed={2.4} ly={worry ? -1 : 0} />
    </g>
  </g>
);
export const Card: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    <rect x={-46} y={-60} width={92} height={120} rx={12} fill="url(#gWood)" stroke={OUT} strokeWidth={5} />
    <rect x={-36} y={-42} width={72} height={92} rx={5} fill="#fffdf6" stroke={OUT} strokeWidth={3} />
    <rect x={-16} y={-70} width={32} height={20} rx={6} fill="url(#gSteel)" stroke={OUT} strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${-20 + i * 10} -26V2`} stroke={GRAPE} strokeWidth={4.4} />
    ))}
    <path d="M-26 -6L16 -20M-24 22H22M-24 36H8" stroke={GRAPE} strokeWidth={4.4} />
  </g>
);
export const Armband: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    <path d="M-52 -28L-24 -48Q0 -30 24 -48L52 -28L40 4L26 -2V48H-26V-2L-40 4Z" fill="url(#gTeal)" stroke={OUT} strokeWidth={5} />
    <Txt x={0} y={30} s={46}>
      7
    </Txt>
  </g>
);
/** a sign that falls on two chains and swings */
export const Plate: React.FC<{t: number; a: number; x: number; y: number; w: number; c?: string; s?: number; children: string; drop?: number}> = ({t, a, x, y, w, c = 'url(#gPaper)', s = 44, children, drop = 420}) => {
  if (t < a - 0.22) return null;
  const p = pr(t, a - 0.22, a + 0.02, (q) => q * q),
    d = t - a,
    b = d > 0 ? Math.abs(Math.sin(d * 11)) * 20 * Math.exp(-d * 5) : 0;
  return (
    <g transform={`translate(${x} ${y - (1 - p) * drop - b}) rotate(${d > 0 ? Math.sin(d * 7) * 5 * Math.exp(-d * 2.2) + sn(t, 3.7) * 0.6 : -4} 0 -160)`} {...S}>
      {[-1, 1].map((q) => (
        <path key={q} d={`M${q * w * 0.36} -360V-40`} stroke="#8ba1b5" strokeWidth={8} strokeDasharray="14 10" />
      ))}
      <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.9} rx={16} fill={c} stroke={OUT} strokeWidth={6} />
      <rect x={-w / 2 + 10} y={-s * 0.95 + 10} width={w - 20} height={s * 1.9 - 20} rx={9} fill="none" stroke={GRAPE} strokeWidth={3} opacity=".5" />
      <Txt x={0} y={s * 0.36} s={s} c={GRAPE}>
        {children}
      </Txt>
    </g>
  );
};

/* ------------------------------------------------ the members, as lanterns of many colours ------------------------------------------------ */
export const HUES = ['#ff8a7a', '#ffc24a', '#7fd6a0', '#6fc0f2', '#c79bf2', '#ff9fcb', '#8fe0dc', '#f4a96a'];
/** r = half its width; it stands (or hangs above a desk) with its base at y */
export const Lantern: React.FC<{t: number; x: number; y: number; r?: number; hue?: number; feel?: 'joy' | 'calm' | 'talk' | 'sleep' | 'shy'; legs?: boolean; ph?: number; go?: number; look?: number; seed?: number; on?: number; hand?: number; a?: number}> = ({t, x, y, r = 40, hue = 0, feel = 'calm', legs, ph = 0, go = 0, look = 0, seed = 0, on = 1, hand = 0, a = 0}) => {
  if (r <= 0.5) return null;
  const c = HUES[hue % HUES.length],
    q = ph * Math.PI,
    lift = legs ? 26 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 40})`} {...S}>
      {legs && <Shade x={0} y={0} rx={34} />}
      {legs && [-1, 1].map((d) => limb(`M${d * 12} -28L${d * 12 + Math.sin(q + (d > 0 ? Math.PI : 0)) * 13 * go} ${-5 - Math.max(0, Math.cos(q + (d > 0 ? Math.PI : 0))) * 10 * go}`, 7, '#8f4a62', d))}
      <g transform={`translate(0 ${-lift - Math.abs(Math.sin(q)) * 5 * go})`}>
        <circle cy={-52} r={78} fill={c} opacity={0.2 * on} />
        {hand > 0 && (
          <g>
            {limb(`M30 -50Q50 -60 ${46} ${mix(-40, -118, hand) + sn(t, 0.5) * 4}`, 7, '#8f4a62')}
            <circle cx={46} cy={mix(-40, -118, hand) + sn(t, 0.5) * 4} r={9} fill="#fff" stroke={OUT} strokeWidth={3} />
          </g>
        )}
        <path d="M-8 -104Q0 -126 8 -104" stroke={OUT} strokeWidth={5} fill="none" />
        <path d="M-20 -88L-14 -106H14L20 -88Z" fill="url(#gWood)" stroke={OUT} strokeWidth={3.6} />
        <path d="M-24 -14Q-46 -28 -42 -56Q-38 -84 -20 -90H20Q38 -84 42 -56Q46 -28 24 -14Z" fill={c} stroke={OUT} strokeWidth={4} />
        <path d="M-24 -14Q-46 -28 -42 -56Q-38 -84 -20 -90H20Q38 -84 42 -56Q46 -28 24 -14Z" fill="url(#gShine)" opacity={0.55 + 0.35 * on} />
        <rect x={-27} y={-16} width={54} height={16} rx={6} fill="url(#gWood)" stroke={OUT} strokeWidth={3.6} />
        <g transform={`translate(${look * 6} -54)`}>
          {feel === 'talk' ? (
            <g>
              {[-13, 13].map((d) => (
                <circle key={d} cx={d} r={5.4} fill={OUT} />
              ))}
              <ellipse cy={16} rx={8} ry={3 + 6 * Math.abs(sn(t, 0.36, rnd(seed)))} fill="#7a1f33" stroke={OUT} strokeWidth={2.4} />
            </g>
          ) : (
            <g>
              {[-13, 13].map((d) =>
                feel === 'joy' || feel === 'sleep' || blink(t, rnd(seed) * 3) > 0.6 ? (
                  <path key={d} d={`M${d - 7} 0q7 ${feel === 'sleep' ? 6 : -10} 14 0`} stroke={OUT} strokeWidth={4} fill="none" />
                ) : (
                  <g key={d}>
                    <circle cx={d} r={5.8} fill={OUT} />
                    <circle cx={d + 2} cy={-2} r={1.9} fill="#fff" />
                  </g>
                ),
              )}
              <path d={feel === 'joy' ? 'M-9 11Q0 27 9 11Z' : feel === 'shy' ? 'M-6 16Q0 11 6 16' : 'M-7 12Q0 19 7 12'} fill={feel === 'joy' ? '#7a1f33' : 'none'} stroke={OUT} strokeWidth={3.4} />
            </g>
          )}
          <ellipse cx={-24} cy={11} rx={6} ry={4} fill="#ff5a6a" opacity=".45" />
          <ellipse cx={24} cy={11} rx={6} ry={4} fill="#ff5a6a" opacity=".45" />
        </g>
      </g>
    </g>
  );
};
/** the seats of the painted assembly hall: x, height of the desk in front, size. The first half is on the left */
const HALF: [number, number, number][] = [
  [122, 826, 46], [280, 820, 46], [408, 814, 46], [72, 722, 38], [194, 722, 38], [308, 722, 38], [92, 632, 32], [204, 632, 32], [92, 566, 28], [26, 502, 24],
];
export const SEATS: [number, number, number][] = [...HALF, ...HALF.map(([x, y, r]) => [1918 - x, y, r] as [number, number, number])];
/** everybody in the hall. show = how much of seat i is there; the desks hide their feet */
export const Members: React.FC<{t: number; show?: (i: number) => number; hopp?: (i: number) => number; feel?: (i: number) => 'joy' | 'calm' | 'talk' | 'sleep' | 'shy'; hand?: (i: number) => number}> = ({t, show, hopp, feel, hand}) => (
  <g>
    <defs>
      {[826, 722, 632, 566, 502].map((y) => (
        <clipPath key={y} id={'desk' + y}>
          <rect x={-200} y={-300} width={2400} height={y + 300} />
        </clipPath>
      ))}
    </defs>
    {[826, 722, 632, 566, 502].reverse().map((row) => (
      <g key={row} clipPath={`url(#desk${row})`}>
        {SEATS.map(([x, y, r], i) => {
          if (y !== row && !(row === 826 && y > 800)) return null;
          const p = show ? show(i) : 1;
          return p <= 0 ? null : <Lantern key={i} t={t} x={x} y={y + 12 + (1 - p) * r * 3 - (hopp ? hopp(i) : 0) + sn(t, 1.9, rnd(i)) * 2} r={r} hue={i * 3 + (i > 9 ? 1 : 0)} feel={feel ? feel(i) : 'calm'} look={i < 10 ? 1 : -1} seed={i} hand={hand ? hand(i) : 0} />;
        })}
      </g>
    ))}
  </g>
);

/* ------------------------------------------------ smaller things ------------------------------------------------ */
export const Eraser: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'eager' | 'oops' | 'sad'; ph?: number; go?: number; a?: number; sq?: number; flip?: boolean; up?: number}> = ({t, x, y, s = 1, mood = 'eager', ph = 0, go = 0, a = 0, sq = 1, flip, up = 0}) => {
  const q = ph * Math.PI;
  return (
    <g>
      <Shade x={x} y={y} rx={96 * s} />
      <g transform={`translate(${x} ${y - up}) rotate(${a}) scale(${(flip ? -s : s) * (2 - sq)} ${s * sq})`} {...S}>
        {[-1, 1].map((d) => {
          const fx = d * 26 + Math.sin(q + (d > 0 ? Math.PI : 0)) * 26 * go,
            fy = -Math.max(0, Math.cos(q + (d > 0 ? Math.PI : 0))) * 18 * go;
          return (
            <g key={d}>
              {limb(`M${d * 26} -44L${fx} ${fy - 10}`, 9, '#8f4a62')}
              <path d={`M${fx - 12} ${fy}q0 -20 12 -20q22 2 24 20z`} fill="url(#gTeal)" stroke={OUT} strokeWidth={3.6} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-Math.abs(Math.sin(q)) * 8 * go}) rotate(${sn(t, 1.3) * 2 + go * 6})`}>
          <path d="M-84 -176L70 -196Q88 -196 90 -180L98 -60Q98 -44 82 -42L-72 -30Q-90 -30 -92 -46L-100 -158Q-100 -174 -84 -176Z" fill="url(#gBlue)" stroke={OUT} strokeWidth={5.4} />
          <path d="M10 -188L70 -196Q88 -196 90 -180L98 -60Q98 -44 82 -42L20 -37Z" fill="url(#gPink)" stroke={OUT} strokeWidth={4} />
          <path d="M-82 -160L74 -180" stroke="#fff" strokeWidth={8} opacity=".5" />
          <g transform="translate(-24 -112) scale(1.5)">
            <Eyes t={t} g={16} r={10} joy={mood === 'eager'} seed={1.1} ly={mood === 'sad' ? 1 : 0} />
            {mood !== 'eager' && [-1, 1].map((d) => <path key={d} d={`M${d * 16 - 9} ${d * 3 - 19}L${d * 16 + 9} ${-d * 3 - 19}`} stroke={OUT} strokeWidth={4.4} />)}
          </g>
        </g>
      </g>
    </g>
  );
};
export const Can: React.FC<{t: number; x: number; y: number; s?: number; a?: number; pour?: number; len?: number}> = ({t, x, y, s = 1, a = 0, pour = 0, len = 200}) => {
  const g = (a * Math.PI) / 180,
    tx = 116 * Math.cos(g) + 92 * Math.sin(g),
    ty = 116 * Math.sin(g) - 92 * Math.cos(g);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
      {pour > 0 && [...Array(16)].map((_, i) => {
        const q = (t * 1.9 + i / 16) % 1;
        return <ellipse key={i} cx={tx + 8 + q * 46 + (rnd(i * 3) - 0.5) * 44 * (0.3 + q)} cy={ty + 10 + q * q * len} rx={4.6} ry={9} fill="#5bbdf5" stroke="#fff" strokeWidth={1.6} opacity={pour * (1 - q * 0.3)} />;
      })}
      <g transform={`rotate(${a})`}>
        <path d="M-58 -30Q-122 -50 -96 -104Q-70 -140 -10 -112" stroke={OUT} strokeWidth={19} fill="none" />
        <path d="M-58 -30Q-122 -50 -96 -104Q-70 -140 -10 -112" stroke="#7fe0d6" strokeWidth={10} fill="none" />
        <path d="M46 -26L104 -86L118 -76L54 6Z" fill="url(#gTeal)" stroke={OUT} strokeWidth={5} />
        <path d="M92 -98L132 -68L124 -54L84 -84Z" fill="url(#gYellow)" stroke={OUT} strokeWidth={5} />
        <path d="M-58 -82Q0 -96 58 -82L66 34Q0 50 -66 34Z" fill="url(#gTeal)" stroke={OUT} strokeWidth={5.4} />
        <ellipse cy={-82} rx={58} ry={13} fill="#167f86" stroke={OUT} strokeWidth={5} />
        <path d="M-42 -58L-46 20" stroke="#fff" strokeWidth={8} opacity=".5" />
        <g transform={`translate(4 -20) rotate(${-a})`}>
          <Eyes t={t} g={18} r={12} joy={pour > 0} seed={0.2} />
        </g>
      </g>
    </g>
  );
};
export const Sapling: React.FC<{t: number; x: number; y: number; s?: number; big?: number; joy?: boolean; hue?: number}> = ({t, x, y, s = 1, big = 0, joy, hue = 0}) => {
  const h = mix(70, 190, big),
    r = mix(30, 88, big);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
      <ellipse rx={mix(40, 58, big)} ry={11} fill="#a9744a" stroke={OUT} strokeWidth={4} />
      <g transform={`rotate(${sn(t, 2.1, hue * 0.2) * 3})`}>
        <path d={`M-${mix(5, 11, big)} -2L-${mix(3, 7, big)} ${-h}H${mix(3, 7, big)}L${mix(5, 11, big)} -2Z`} fill="url(#gWood)" stroke={OUT} strokeWidth={4} />
        <path d={`M${-r} ${-h}Q${-r * 1.2} ${-h - r * 0.9} ${-r * 0.45} ${-h - r * 1.15}Q0 ${-h - r * 1.9} ${r * 0.5} ${-h - r * 1.15}Q${r * 1.2} ${-h - r * 0.9} ${r} ${-h}Q${r * 0.5} ${-h + r * 0.42} 0 ${-h + r * 0.24}Q${-r * 0.5} ${-h + r * 0.42} ${-r} ${-h}Z`} fill={['url(#gLeaf)', '#9ad35e', '#6fc489', '#b6db5c'][hue % 4]} stroke={OUT} strokeWidth={4.6} />
        <path d={`M${-r * 0.5} ${-h - r * 0.85}Q${-r * 0.1} ${-h - r * 1.35} ${r * 0.2} ${-h - r * 1.25}`} stroke="#fff" strokeWidth={5} opacity=".5" fill="none" />
        <g transform={`translate(0 ${-h - r * 0.5}) scale(${mix(0.62, 1.3, big)})`}>
          <Eyes t={t} g={16} r={10} joy={joy} seed={hue} ly={-0.4} />
        </g>
      </g>
    </g>
  );
};
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; c?: string; flip?: boolean; fly?: boolean; nod?: number}> = ({t, x, y, s = 1, c = 'url(#gBlue)', flip, fly, nod = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...S}>
    {!fly && <path d="M-6 -12V0M6 -12V0" stroke="#b86a10" strokeWidth={4} />}
    <path d="M-26 -30L-60 -44L-54 -22Z" fill={c} stroke={OUT} strokeWidth={3.4} />
    <ellipse cx={0} cy={-32} rx={34} ry={25} fill={c} stroke={OUT} strokeWidth={3.8} />
    <ellipse cx={8} cy={-24} rx={20} ry={14} fill="#fff" opacity=".75" />
    {fly ? <path d={`M-10 -42Q-16 ${-42 - 46 * sn(t, 0.32)} 18 ${-42 - 34 * sn(t, 0.32)}Q22 -40 8 -36Z`} fill={c} stroke={OUT} strokeWidth={3.4} /> : <path d="M-20 -38Q-10 -14 12 -24Q6 -42 -8 -42Z" fill={c} stroke={OUT} strokeWidth={3.2} />}
    <g transform={`rotate(${nod * 14} 10 -44)`}>
      <circle cx={24} cy={-56} r={20} fill={c} stroke={OUT} strokeWidth={3.8} />
      <path d="M42 -60L60 -54L42 -48Z" fill="url(#gYellow)" stroke={OUT} strokeWidth={3} />
      <circle cx={30} cy={-60} r={5} fill={OUT} />
      <circle cx={32} cy={-62} r={1.7} fill="#fff" />
    </g>
  </g>
);
/** petals and leaves in the wind */
export const Petals: React.FC<{t: number; n?: number; v?: number; c?: string[]; seed?: number; s?: number; o?: number}> = ({t, n = 16, v = 60, c = ['#ffc0d6', '#ffe08a', '#d9b8f2'], seed = 0, s = 1, o = 1}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const X = ((((rnd(i + seed) * 2200 + v * t * (0.6 + rnd(i * 2))) % 2200) + 2200) % 2200) - 140,
        Y = ((rnd(i * 5 + seed) * 1200 + t * 46 * (0.5 + rnd(i * 3))) % 1200) - 60 + sn(t, 2.6, rnd(i)) * 34;
      return <ellipse key={i} rx={12 * s} ry={(3 + 5 * Math.abs(sn(t, 1.4, rnd(i * 7)))) * s} fill={c[i % c.length]} stroke="#b0657a" strokeWidth={1.4} transform={`translate(${X} ${Y}) rotate(${t * 90 * (rnd(i * 4) - 0.4) + i * 40})`} />;
    })}
  </g>
);
export const Butterfly: React.FC<{t: number; x: number; y: number; s?: number; c?: string; seed?: number}> = ({t, x, y, s = 1, c = '#ffb84a', seed = 0}) => {
  const f = 0.25 + 0.75 * Math.abs(sn(t, 0.5, rnd(seed)));
  return (
    <g transform={`translate(${x + sn(t, 3.7, rnd(seed)) * 70} ${y + sn(t, 2.3, rnd(seed * 3)) * 36}) rotate(${sn(t, 2.9, seed) * 18}) scale(${s})`} stroke={OUT} strokeWidth={2.6} strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <path key={d} d={`M0 0Q${d * 30 * f} -34 ${d * 34 * f} -8Q${d * 30 * f} 4 0 2Q${d * 26 * f} 8 ${d * 22 * f} 24Q${d * 8 * f} 26 0 6Z`} fill={c} />
      ))}
      <path d="M0 -10V12" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
export const Heart: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = PINK}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 14C-30 -8 -16 -30 0 -14C16 -30 30 -8 0 14Z" fill={c} stroke={OUT} strokeWidth={3.4} strokeLinejoin="round" />;
export const Note: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 1, o = 1, c = GRAPE}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(10)`} opacity={o} stroke="#fff" strokeWidth={4} paintOrder="stroke">
    <path d="M-4 0V-46L26 -54V-8H18V-40L4 -36V0Z" fill={c} />
    <ellipse cx={-6} cy={2} rx={11} ry={8} fill={c} />
    <ellipse cx={16} cy={-6} rx={11} ry={8} fill={c} />
  </g>
);
/** a soft light in the hand */
export const Light: React.FC<{t: number; x: number; y: number; r?: number; c?: string; p?: number}> = ({t, x, y, r = 30, c = '#ffd23a', p = 1}) =>
  p <= 0.01 ? null : (
    <g>
      <Glow x={x} y={y} r={r * 4.2 * p} c={c} o={0.75 + 0.15 * sn(t, 1.1, x / 300)} />
      <circle cx={x} cy={y} r={r * p} fill={c} stroke={OUT} strokeWidth={r * 0.12} />
      <circle cx={x} cy={y} r={r * p} fill="url(#gShine)" />
    </g>
  );
/** the two teams running along: a loose pack */
export const pack = (n: number, f: (i: number) => any) => [...Array(n)].map((_, i) => f(i));
export {Place, eio, blink, hOf};

/* ------------------------------------------------ one-scene props ------------------------------------------------ */
export const Cup: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 26} -72Q${d * 58} -76 ${d * 50} -48Q${d * 44} -32 ${d * 20} -34`} stroke={OUT} strokeWidth={13} fill="none" />
    ))}
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 26} -72Q${d * 58} -76 ${d * 50} -48Q${d * 44} -32 ${d * 20} -34`} stroke="#f0a21c" strokeWidth={6} fill="none" />
    ))}
    <path d="M-32 -86H32Q34 -30 8 -22V-10H24V2H-24V-10H-8V-22Q-34 -30 -32 -86Z" fill="url(#gYellow)" stroke={OUT} strokeWidth={4.4} />
    <path d="M-20 -76Q-20 -48 -10 -36" stroke="#fff" strokeWidth={5} opacity=".8" fill="none" />
    <Txt x={2} y={-44} s={30} c="#8a4b00">
      1
    </Txt>
  </g>
);
/** a pocket watch: q = turns of the long hand */
export const Watch: React.FC<{x: number; y: number; s?: number; q: number}> = ({x, y, s = 1, q}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M-16 -118H16V-96H-16Z" fill="url(#gYellow)" stroke={OUT} strokeWidth={5} />
    <circle r={104} fill="url(#gYellow)" stroke={OUT} strokeWidth={6} />
    <circle r={84} fill="#fffdf6" stroke={OUT} strokeWidth={4} />
    <path d={`M0 0V-78A78 78 0 0 1 ${Math.sin(cl(q) * Math.PI / 3) * 78} ${-Math.cos(cl(q) * Math.PI / 3) * 78}Z`} fill={PINK} opacity=".55" />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-3} y={-76} width={6} height={i % 3 ? 10 : 18} rx={3} fill={GRAPE} transform={`rotate(${i * 30})`} />
    ))}
    <rect x={-5} y={-64} width={10} height={70} rx={5} fill={PINK} stroke={OUT} strokeWidth={2} transform={`rotate(${cl(q) * 60})`} />
    <circle r={9} fill={GRAPE} />
  </g>
);
export const Scroll: React.FC<{x: number; y: number; s?: number; a?: number; p?: number; torn?: number; word?: string}> = ({x, y, s = 1, a = 0, p = 1, torn = 0, word = 'LAW'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    {[0, 1].map((k) =>
      k && !torn ? null : (
        <g key={k} transform={torn ? `translate(${k ? torn * 16 : -torn * 16} ${k ? torn * 8 : 0}) rotate(${k ? torn * 12 : -torn * 12})` : undefined}>
          <path d={torn ? (k ? 'M8 -70H52V70H-6L10 34L-6 6L12 -24Z' : 'M8 -70H-52V70H-6L10 34L-6 6L12 -24Z') : 'M-52 -70H52V70H-52Z'} fill="url(#gPaper)" stroke={OUT} strokeWidth={4.6} />
        </g>
      ),
    )}
    {!torn && (
      <g>
        <Txt x={0} y={-30} s={34} c={GRAPE}>
          {word}
        </Txt>
        {[0, 1, 2].map((i) => (
          <Ink key={i} x={-38} y={2 + i * 24} w={78} s={0.62} p={p * 3 - i} seed={i + 3} />
        ))}
      </g>
    )}
  </g>
);
/** rule one: a level beam with a spirit level in it. tilt in degrees */
export const Beam: React.FC<{t: number; x: number; y: number; w: number; tilt?: number; children: string; o?: number}> = ({t, x, y, w, tilt = 0, children, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`} opacity={o} {...S}>
    <rect x={-w / 2} y={-46} width={w} height={92} rx={24} fill="url(#gGrape)" stroke={OUT} strokeWidth={7} />
    <rect x={-w / 2 + 18} y={-36} width={w - 36} height={14} rx={7} fill="#fff" opacity=".25" />
    <circle cx={-w / 2 + 78} r={52} fill="url(#gYellow)" stroke={OUT} strokeWidth={6} />
    <Txt x={-w / 2 + 78} y={24} s={68} c={GRAPE2}>
      1
    </Txt>
    <Txt x={40} y={20} s={56}>
      {children}
    </Txt>
    <g transform={`translate(${w / 2 - 110} 0)`}>
      <rect x={-68} y={-22} width={136} height={44} rx={22} fill="#c9f58a" stroke={OUT} strokeWidth={5} />
      <circle cx={cl(-tilt * 8, -42, 42) + sn(t, 1.1) * 1.5} r={15} fill="#fff" stroke="#5e9a2e" strokeWidth={4} />
      <path d="M-20 -20V20M20 -20V20" stroke={OUT} strokeWidth={3.4} />
    </g>
  </g>
);
/** a big old pen; the nib is at x, y */
export const Pen: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 32}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    <path d="M0 0Q-22 -40 -20 -78H20Q22 -40 0 0Z" fill="url(#gYellow)" stroke={OUT} strokeWidth={4.4} />
    <path d="M0 -4V-46" stroke={OUT} strokeWidth={3} />
    <circle cy={-50} r={5} fill={OUT} />
    <path d="M-24 -76H24L30 -240Q0 -262 -30 -240Z" fill="url(#gGrape)" stroke={OUT} strokeWidth={5} />
    <rect x={-29} y={-128} width={58} height={16} rx={5} fill="url(#gYellow)" stroke={OUT} strokeWidth={4} />
    <path d="M-30 -240Q-34 -400 0 -424Q34 -400 30 -240Q0 -254 -30 -240Z" fill="url(#gGrape)" stroke={OUT} strokeWidth={5} />
    <path d="M-14 -96L-18 -390" stroke="#fff" strokeWidth={7} opacity=".35" />
  </g>
);
/** the day card */
export const Calendar: React.FC<{x: number; y: number; s?: number; day: number; flip?: number; month?: number; year?: number; note?: number}> = ({x, y, s = 1, day, flip = 0, month = 1, year = 1, note = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-262} y={-272} width={540} height={580} rx={40} fill="#7a4a96" opacity=".25" />
    <rect x={-270} y={-290} width={540} height={580} rx={40} fill="url(#gPaper)" stroke={OUT} strokeWidth={8} />
    <path d="M-270 -170V-250Q-270 -290 -230 -290H230Q270 -290 270 -250V-170Z" fill="url(#gGrape)" stroke={OUT} strokeWidth={8} />
    {[-150, 150].map((q) => (
      <rect key={q} x={q - 16} y={-326} width={32} height={76} rx={16} fill="url(#gSteel)" stroke={OUT} strokeWidth={6} />
    ))}
    <g transform={`translate(0 -196) scale(${month})`}>
      <Txt x={0} y={0} s={70}>
        JANUARY
      </Txt>
    </g>
    <Txt x={0} y={82} s={270} c={GRAPE}>
      {day}
    </Txt>
    {flip > 0 && flip < 1 && (
      <g transform={`translate(0 -166) scale(1 ${Math.cos(flip * Math.PI * 0.5)}) skewX(${flip * 12})`}>
        <path d="M-262 0H262V300H-262Z" fill="#fffdf6" stroke={OUT} strokeWidth={5} />
        <Txt x={0} y={250} s={270} c={GRAPE}>
          {day - 1}
        </Txt>
      </g>
    )}
    <g transform={`translate(0 176) scale(${year})`}>
      <Txt x={0} y={0} s={104} c={PINK}>
        1950
      </Txt>
    </g>
    <g transform={`translate(0 240) scale(${note})`}>
      <rect x={-196} y={-34} width={392} height={56} rx={28} fill={SUN} stroke={OUT} strokeWidth={4} />
      <Txt x={0} y={8} s={36} c={GRAPE2}>
        came into effect
      </Txt>
    </g>
  </g>
);
/** three years as three rings; n = years gone by, from 0 to 3 */
export const Years: React.FC<{x: number; y: number; r?: number; n: number}> = ({x, y, r = 50, n}) => (
  <g transform={`translate(${x} ${y})`} {...S}>
    {[0, 1, 2].map((i) => {
      const p = cl(n - i),
        g = p * Math.PI * 2;
      return (
        <g key={i} transform={`translate(${(i - 1) * r * 2.3} 0)`}>
          <circle r={r} fill="#fffdf6" stroke={OUT} strokeWidth={5} />
          {p >= 0.999 ? <circle r={r * 0.86} fill="url(#gYellow)" /> : p > 0 ? <path d={`M0 0V${-r * 0.86}A${r * 0.86} ${r * 0.86} 0 ${p > 0.5 ? 1 : 0} 1 ${Math.sin(g) * r * 0.86} ${-Math.cos(g) * r * 0.86}Z`} fill="url(#gYellow)" /> : null}
          <Txt x={0} y={r * 0.34} s={r * 0.95} c={GRAPE}>
            {i + 1}
          </Txt>
        </g>
      );
    })}
  </g>
);
/** a strip of paper with the new line on it; p = how much of the word is written */
export const Strip: React.FC<{t: number; x: number; y: number; s?: number; open?: number; p?: number; a?: number; stitch?: number}> = ({t, x, y, s = 1, open = 1, p = 1, a = 0, stitch = 0}) => {
  const w = 760 * open;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
      <path d={`M${-w / 2} -72Q${-w / 4} ${-80 + sn(t, 1.9) * 4} 0 -72T${w / 2} -72V72Q${w / 4} ${80 + sn(t, 1.7) * 4} 0 72T${-w / 2} 72Z`} fill="url(#gPaper)" stroke={OUT} strokeWidth={6} />
      <clipPath id="stripw">
        <rect x={-380} y={-80} width={mix(24, 736, p)} height={160} />
      </clipPath>
      <g clipPath="url(#stripw)">
        <text x={0} y={34} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={96} fill={GRAPE} textLength={680} lengthAdjust="spacingAndGlyphs">
          AMENDMENT
        </text>
      </g>
      {stitch > 0 && <path d={`M${-w / 2 + 14} -58H${mix(-w / 2 + 14, w / 2 - 14, cl(stitch * 2))}`} stroke={PINK} strokeWidth={9} strokeDasharray="22 16" />}
      {stitch > 0.5 && <path d={`M${w / 2 - 14} 58H${mix(w / 2 - 14, -w / 2 + 14, cl(stitch * 2 - 1))}`} stroke={PINK} strokeWidth={9} strokeDasharray="22 16" />}
    </g>
  );
};
/** the spot on the grass where the goal belongs */
export const Mark: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round">
    <ellipse rx={36} ry={11} />
    <ellipse cx={118} cy={-66} rx={28} ry={9} strokeWidth={7} />
    <path d="M40 -8L92 -56" strokeWidth={6} strokeDasharray="12 14" />
  </g>
);
/** the football ground: the painting, moving clouds and butterflies. soft = how blurred the far part is */
export const Pitch: React.FC<{t: number; v: View; d?: number; soft?: number}> = ({t, v, d = 0.6, soft = 0}) => (
  <g>
    {soft < 1 && <Place id="ground" v={v} d={d} />}
    {soft > 0 && <Place id="ground_blur" v={v} d={d} op={soft} />}
    <Place id="ground" v={v} d={d} op={0}>
      <g opacity={0.5}>
        {[0, 1, 2].map((i) => {
          const X = ((t * (16 + i * 5) + i * 800) % 2500) - 300;
          return (
            <g key={i} transform={`translate(${X} ${120 + i * 74}) scale(${0.7 + i * 0.16})`} fill="#fff">
              <ellipse rx={130} ry={26} />
              <ellipse cx={-34} cy={-24} rx={56} ry={34} />
              <ellipse cx={40} cy={-32} rx={64} ry={44} />
            </g>
          );
        })}
      </g>
      <Butterfly t={t} x={300} y={760} s={0.8} seed={1} />
      <Butterfly t={t} x={1540} y={740} s={0.7} c="#ff9fcb" seed={2} />
    </Place>
  </g>
);
/** dust thrown up from the ground: low puffs that roll outwards */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string; seed?: number}> = ({t, a, x, y, r = 130, n = 10, c = '#fff8e6', seed = 0}) => {
  const p = (t - a) / 0.75;
  if (p < 0 || p > 1) return null;
  const e = 1 - (1 - p) ** 3;
  return (
    <g stroke="#cdbb9a" strokeWidth={3}>
      {[...Array(n)].map((_, i) => {
        const d = i % 2 ? 1 : -1,
          k = 0.35 + 0.75 * rnd(i * 3 + seed),
          R = r * 0.26 * (0.5 + 0.7 * rnd(i * 5 + seed)) * Math.sin(Math.min(1, p * 3 + 0.25) * Math.PI * 0.5) * (1 - p * 0.75);
        return <circle key={i} cx={x + d * r * (0.3 + e * 0.95) * k} cy={y - R * 0.6 - e * r * 0.3 * rnd(i * 7 + seed)} r={R} fill={c} opacity={0.92 * (1 - p * p)} />;
      })}
    </g>
  );
};
