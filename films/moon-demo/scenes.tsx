// A five-line film drawn entirely in code. It needs no pictures, no keys and no money, so it is the place to learn how
// scenes work: every number comes from t (seconds), and every moment comes from a spoken word, through wd(line, word).
import React from 'react';
import {Bg, Cam, Face, Glow, GOLD, L, LE, Label, Stars, Tag, Txt, back, cl, eio, mix, pr, rnd, sn, wd, type Mood, type Scene} from '@kit';

type T = {t: number};

/* ---- the cast ---- */
const Moon: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood; lx?: number; ly?: number}> = ({
  t,
  x,
  y,
  r,
  mood = 'calm',
  lx = 0,
  ly = 0,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <Glow x={0} y={0} r={r * 2.8} c="#cfe4ff" o={0.55} />
    <circle r={r} fill="#f4f0e1" />
    <circle cx={-r * 0.62} cy={-r * 0.42} r={r * 0.15} fill="#ddd6c0" />
    <circle cx={r * 0.6} cy={r * 0.5} r={r * 0.18} fill="#ddd6c0" />
    <circle cx={r * 0.2} cy={-r * 0.72} r={r * 0.1} fill="#ddd6c0" />
    <Face t={t} r={r} mood={mood} lx={lx} ly={ly} skin="#f4f0e1" ink="#3a3550" seed={1} />
  </g>
);

const Tree: React.FC<{x: number; h: number}> = ({x, h}) => (
  <g transform={`translate(${x} 860)`}>
    <rect x={-h * 0.04} y={-h * 0.5} width={h * 0.08} height={h * 0.5} fill="#5a3b2a" />
    <ellipse cy={-h * 0.62} rx={h * 0.24} ry={h * 0.36} fill="#1f7a5c" />
    <ellipse cx={-h * 0.07} cy={-h * 0.7} rx={h * 0.12} ry={h * 0.2} fill="#2f9a74" />
  </g>
);

const House: React.FC<{x: number; i: number}> = ({x, i}) => {
  const w = 210,
    h = 190 + rnd(i) * 90;
  return (
    <g transform={`translate(${x} 800)`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={['#2b4d74', '#35608a', '#2a5668'][i % 3]} />
      <path d={`M${-w / 2 - 18} ${-h}L0 ${-h - 80}L${w / 2 + 18} ${-h}Z`} fill="#1d3552" />
      {[-50, 50].map((q) => (
        <rect key={q} x={q - 24} y={-h + 50} width={48} height={56} rx={6} fill={GOLD} opacity={0.85} />
      ))}
    </g>
  );
};

/** The walker: two legs that really swing, on the same clock as the ground. */
const Walker: React.FC<{t: number; x: number; y: number; s: number; go?: number}> = ({t, x, y, s, go = 1}) => {
  const a = sn(t, 0.9) * 26 * go;
  return (
    <g transform={`translate(${x} ${y - Math.abs(sn(t, 0.9)) * 6 * go}) scale(${s})`}>
      {[a, -a].map((q, i) => (
        <g key={i} transform={`translate(0 -92) rotate(${q})`}>
          <rect x={-11} width={22} height={86} rx={11} fill={i ? '#22335c' : '#2d437a'} />
          <rect x={-12} y={76} width={40} height={18} rx={9} fill="#fff" />
        </g>
      ))}
      <rect x={-34} y={-196} width={68} height={118} rx={30} fill="#f2a23a" />
      <g transform={`translate(0 -176) rotate(${-a * 0.8})`}>
        <rect x={-10} width={20} height={74} rx={10} fill="#d9822a" />
      </g>
      <circle cy={-236} r={46} fill="#ce8b5d" />
      <path d="M-47 -236A47 47 0 0 1 36 -268Q10 -250 -20 -250Q-26 -226 -34 -214Q-46 -222 -47 -236Z" fill="#1c1c33" />
      <circle cx={24} cy={-236} r={5} fill="#1c1c33" />
      <path d="M22 -214Q30 -208 36 -214" stroke="#7c2f33" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Near things move a lot, far things a little: the whole lesson is these two speeds. */
const Street: React.FC<{t: number; walked: number}> = ({t, walked}) => {
  const wrap = (x: number, w: number) => (((x % w) + w) % w) - 260;
  return (
    <g>
      <Bg id="night" a="#1b3a6b" b="#0a1430" cy={0.2} />
      <Stars t={t} n={50} c="#9fb6ff" />
      <rect y={780} width={1920} height={300} fill="#16304a" />
      {[...Array(7)].map((_, i) => (
        <House key={i} i={i} x={wrap(i * 350 - walked * 0.35, 2450)} />
      ))}
      <rect y={850} width={1920} height={230} fill="#22456a" />
      <rect y={925} width={1920} height={90} fill="#2f5a85" />
      {[...Array(5)].map((_, i) => (
        <Tree key={i} x={wrap(i * 490 - walked, 2450)} h={420 + rnd(i * 7) * 120} />
      ))}
    </g>
  );
};

/* ---- one scene per line ---- */
const S0: React.FC<T> = ({t}) => (
  <Cam s={mix(1.12, 1, pr(t, 0, 4))}>
    <Street t={t} walked={t * 260} />
    <Moon t={t} x={1340} y={260} r={110} mood="happy2" lx={-0.8} ly={0.6} />
    <Walker t={t} x={760} y={990} s={1.15} />
  </Cam>
);

const S1: React.FC<T> = ({t}) => {
  const no = wd(1, 'refuses');
  return (
    <g>
      <Street t={t} walked={t * 420} />
      <Moon t={t} x={1340 + (t > no && t < no + 0.35 ? Math.sin(t * 60) * 7 : 0)} y={260} r={110} mood={t > no ? 'sly' : 'calm'} lx={-0.8} ly={0.6} />
      <Walker t={t} x={760} y={990} s={1.15} />
      <Label t={t} a={wd(1, 'trees')} b={wd(1, 'houses') - 0.05} x={430} y={330} c="#1f7a5c">
        TREES
      </Label>
      <Label t={t} a={wd(1, 'houses')} b={no - 0.05} x={430} y={330} c="#35608a">
        HOUSES
      </Label>
      <Label t={t} a={no} b={99} x={1340} y={450} c="#e0562f">
        MOVED: 0
      </Label>
    </g>
  );
};

/** Seen from above: the same step turns the line to the near thing far more than the line to the far thing. */
const S2: React.FC<T> = ({t}) => {
  const near = wd(2, 'near'),
    far = wd(2, 'far');
  const x = mix(700, 1220, pr(t, wd(2, 'move'), wd(2, 'hardly'), eio));
  const Sight: React.FC<{to: [number, number]; at: number; c: string}> = ({to, at, c}) => {
    const p = pr(t, at - 0.1, at + 0.4);
    return (
      <line x1={x} y1={840} x2={mix(x, to[0], p)} y2={mix(840, to[1], p)} stroke={c} strokeWidth={9} strokeDasharray="22 18" strokeLinecap="round" />
    );
  };
  return (
    <g>
      <Bg id="above" a="#1d4a5e" b="#0a2230" />
      <path d="M560 840H1360" stroke="#fff" strokeWidth={6} opacity={0.25} strokeLinecap="round" />
      <Sight to={[960, 610]} at={near} c="#6fe0b0" />
      <Sight to={[960, -2600]} at={far} c="#cfe4ff" />
      <circle cx={960} cy={610} r={54 * pr(t, near - 0.2, near + 0.2, back)} fill="#2f9a74" />
      <circle cx={x} cy={840} r={34} fill="#f2a23a" />
      <Tag t={t} a={near} x={960} y={500} s={34}>
        near tree
      </Tag>
      <Tag t={t} a={far} x={1230} y={120} s={34}>
        to the Moon, far away
      </Tag>
      <Tag t={t} a={L(2) + 0.4} x={x} y={930} s={32} c="#7a4a12">
        you
      </Tag>
      <Label t={t} a={wd(2, 'quickly')} b={wd(2, 'far')} x={1540} y={610} c="#1f7a5c">
        SWINGS A LOT
      </Label>
      <Label t={t} a={wd(2, 'hardly')} b={99} x={1590} y={330} c="#3f6fb0">
        HARDLY MOVES
      </Label>
    </g>
  );
};

const S3: React.FC<T> = ({t}) => {
  const km = wd(3, 'three'),
    steps = wd(3, 'ten');
  const p = pr(t, km, wd(3, 'away'), eio);
  return (
    <g>
      <Bg id="space" a="#13224d" b="#050a1c" />
      <Stars t={t} n={80} seed={4} />
      <circle cx={230} cy={560} r={92} fill="#2f8fe0" />
      <path d="M170 520q40 -40 90 -14q10 40 -20 66q-50 10 -70 -52Z" fill="#4fc26b" />
      <line x1={340} y1={560} x2={mix(340, 1560, p)} y2={560} stroke={GOLD} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" />
      <Moon t={t} x={1690} y={560} r={54} mood={t > steps ? 'laugh' : 'calm'} lx={-0.8} />
      <Txt x={950} y={470} s={92} o={pr(t, km, km + 0.4)}>{`${(Math.round((p * 380) / 5) * 5 * 1000).toLocaleString('en-IN')} km`}</Txt>
      <Label t={t} a={steps} b={99} x={950} y={780} c="#e0562f" s={54}>
        YOU WALKED: 7 METRES
      </Label>
      <Txt x={1890} y={1050} s={26} o={0.5} anchor="end">
        not to scale
      </Txt>
    </g>
  );
};

const S4: React.FC<T> = ({t}) => {
  const gone = wd(4, 'left');
  return (
    <g>
      <Street t={t} walked={2300 + Math.min(t, gone) * 200} />
      <Moon t={t} x={1340} y={300} r={130} mood={t > gone ? 'shock' : 'calm'} lx={t > gone ? -0.9 : 0.5} ly={t > gone ? 0.8 : -0.2} />
      <Walker t={t} x={mix(760, -200, cl((t - L(4)) / (LE(4) + 1.5 - L(4))))} y={990} s={1.15} />
      <Tag t={t} a={LE(4) + 1} x={960} y={540} s={46}>
        near things swing past, far things stay
      </Tag>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#6fe0b0', 960, 610]},
  {C: S3, from: ['#cfe4ff', 1340, 260]},
  {C: S4, from: ['#ffd23a', 1690, 560]},
];
