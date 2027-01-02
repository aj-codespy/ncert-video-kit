// "हवा कहाँ?" Meenu plays hide-and-seek with the air. The air itself is never drawn as a person: only what it moves, and a thin curl.
import React from 'react';
import {L, LE, cl, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Animal, Change, Ground, Moon, Petals, Puffs, Say, Stage, Thing, Who, Word, cutAt, ease, type Track} from '@class1';

const INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
type P3 = [number, number, number];
const G = 960; // the floor of both places
const SHEET = 1170, // where the sheet hangs
  BUCKET = 800,
  rope = (x: number) => 400 + 62 * (1 - ((x - 1000) / 566) ** 2);

// ---- the air: a curl, and a gust that takes leaves along
const Curl: React.FC<{t: number; x: number; y: number; r?: number; o?: number; c?: string}> = ({t, x, y, r = 40, o = 1, c = '#ffffff'}) => {
  const d = [...Array(34)].map((_, i) => {
    const q = i / 33, a = q * 11 + t * 3.2;
    return `${i ? 'L' : 'M'}${Math.cos(a) * r * q} ${Math.sin(a) * r * q}`;
  }).join('');
  return o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#3d9bd6" strokeWidth={r * 0.3} opacity={0.75} />
      <path d={d} stroke={c} strokeWidth={r * 0.16} />
    </g>
  );
};
/** a smooth way through [time, x, y] stops */
const along = (p: P3[], t: number): [number, number] => {
  const n = p.length, i = Math.max(0, Math.min(n - 2, p.findIndex((_, k) => k === n - 1 || t < p[k + 1][0]))),
    q = cl((t - p[i][0]) / (p[i + 1][0] - p[i][0])), A = p[Math.max(0, i - 1)], B = p[i], C = p[i + 1], D = p[Math.min(n - 1, i + 2)];
  const f = (k: 1 | 2) => 0.5 * (2 * B[k] + (C[k] - A[k]) * q + (2 * A[k] - 5 * B[k] + 4 * C[k] - D[k]) * q * q + (3 * B[k] - A[k] - 3 * C[k] + D[k]) * q ** 3);
  return [f(1), f(2)];
};
const Gust: React.FC<{t: number; way: P3[]; leaves?: number}> = ({t, way, leaves = 6}) => {
  const a = way[0][0], b = way[way.length - 1][0], o = Math.min(pr(t, a, a + 0.3), 1 - pr(t, b + 0.2, b + 0.6));
  if (t < a || t > b + 0.6) return null;
  return (
    <g opacity={o}>
      {[-1, 0, 1].map((k) => {
        const d = [...Array(18)].map((_, j) => {
          const u = t - j * 0.035 - Math.abs(k) * 0.07, [x, y] = along(way, u);
          return `${j ? 'L' : 'M'}${x} ${y + k * 30 + Math.sin(u * 9 + k) * 13}`;
        }).join('');
        return <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#3d9bd6" strokeWidth={13} opacity={0.45} /><path d={d} stroke="#fff" strokeWidth={7} /></g>;
      })}
      {[...Array(leaves)].map((_, i) => {
        const [x, y] = along(way, t - 0.06 - i * 0.075);
        return <path key={i} transform={`translate(${x + sn(t, 0.9, rnd(i)) * 26} ${y + (rnd(i * 3) - 0.5) * 130}) rotate(${t * 260 + i * 70}) scale(1.3)`} d="M-14 0Q0 -14 15 0Q0 14 -14 0Z" fill={['#6fb648', '#c8d65a', '#f2a24e'][i % 3]} stroke={INK} strokeWidth={2} />;
      })}
    </g>
  );
};

// ---- our own things
/** 0,0 = the heel end of the peg */
const Sock: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...K} strokeWidth={4}>
    <path d="M-16 0H16V46Q18 58 36 62Q54 68 48 82Q42 92 14 88Q-16 84 -16 58Z" fill="#fff" />
    <path d="M-16 13H16V25H-16ZM-16 37H16V48H-16Z" fill="#ff6f7d" strokeWidth={2} />
    <path d="M34 62Q54 68 48 82Q44 90 28 89Q40 76 34 62Z" fill="#ff6f7d" strokeWidth={2} />
  </g>
);
const Plant: React.FC<{t: number; x: number; y?: number; s?: number; wind?: number}> = ({t, x, y = G, s = 1, wind = 0.3}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...K}>
    <ellipse cy={2} rx={100} ry={14} fill="#2b2352" opacity={0.18} stroke="none" />
    {[-62, -38, -14, 10, 34, 58].map((a, i) => (
      <g key={a} transform={`translate(${a * 0.5} -150) rotate(${a + sn(t, 1.3, i * 0.17) * 9 * wind + wind * 5})`}>
        <path d={`M0 10Q-46 -90 0 ${-210 + Math.abs(a)}Q46 -90 0 10Z`} fill={['#4f9a4a', '#7cc055', '#3f8a52'][i % 3]} />
        <path d="M0 0V-130" strokeWidth={3} opacity={0.5} />
      </g>
    ))}
    <path d="M-88 -160H88L64 -4Q0 10 -64 -4Z" fill="#e5794f" />
    <rect x={-98} y={-178} width={196} height={34} rx={12} fill="#f39468" />
    <path d="M-66 -130L-52 -28" stroke="#fff" opacity={0.45} strokeWidth={9} fill="none" />
  </g>
);
/** x, y = the middle of the kite; tie = where its string is fixed */
const Kite: React.FC<{t: number; x: number; y: number; a?: number; wind: number; tie?: [number, number]}> = ({t, x, y, a = 0, wind, tie = [1560, 930]}) => {
  const tail = [...Array(13)].map((_, i) => [Math.sin(i * 0.75 - t * 7) * i * 3.2 * wind + i * (1 - wind) * -7 + i * 5 * wind, 92 + i * mix(2, 14, wind)]);
  return (
    <g fill="none" strokeLinecap="round">
      <path d={`M${x} ${y}Q${mix(x, tie[0], 0.5)} ${mix(y, tie[1], 0.5) + 30 + (1 - wind) * 50} ${tie[0]} ${tie[1]}`} stroke="#fff" strokeWidth={5} />
      <path d={`M${x} ${y}Q${mix(x, tie[0], 0.5)} ${mix(y, tie[1], 0.5) + 30 + (1 - wind) * 50} ${tie[0]} ${tie[1]}`} stroke={INK} strokeWidth={2.5} />
      <g transform={`translate(${x} ${y}) rotate(${a})`} {...K}>
        <path d={'M' + tail.map((p) => p.join(' ')).join('L')} fill="none" strokeWidth={4} />
        {[3, 6, 9, 12].map((i) => <path key={i} transform={`translate(${tail[i].join(' ')}) rotate(${sn(t, 0.7, i) * 25 * wind})`} d="M0 0L-17 -10V10ZM0 0L17 -10V10Z" fill={i % 2 ? '#4fb4ea' : '#ffd23a'} strokeWidth={3} />)}
        <path d="M0 -105L80 -18L0 92L-80 -18Z" fill="#ff7d6b" />
        <path d="M0 -105L80 -18H0ZM0 92L-80 -18H0Z" fill="#ffd34d" />
        <path d="M0 -105V92M-80 -18H80" strokeWidth={4} />
      </g>
    </g>
  );
};
/** cloth on the line. wave = how much it moves, up = how far it is thrown into the air (0 to 1) */
const Cloth: React.FC<{t: number; x: number; w: number; h: number; c: string; band: string; wave: number; up?: number}> = ({t, x, w, h, c, band, wave, up = 0}) => {
  const pt = (u: number, v: number): string => {
    let X = x + (u - 0.5) * w, Y = rope(X);
    const N = 10;
    for (let i = 0; i < N * v - 0.01; i++) {
      const a = up * (2.2 + 0.22 * sn(t, 0.8, u * 0.5 - i * 0.06));
      Y += (Math.cos(a) * h) / N;
      X += (Math.sin(a) * h * 0.45) / N;
    }
    return `${(X + Math.sin(t * 4.2 - v * 2.5 + u * 1.5) * 20 * wave * v).toFixed(1)} ${(Y + Math.sin(u * 7 + t * 5) * 9 * wave * v).toFixed(1)}`;
  };
  const S = [...Array(11)].map((_, i) => i / 10), strip = (a: number, b: number) => `M${S.map((u) => pt(u, a)).join('L')}L${S.slice().reverse().map((u) => pt(u, b)).join('L')}Z`;
  const out = `M${S.map((u) => pt(u, 0)).join('L')}L${S.map((v) => pt(1, v)).join('L')}L${S.slice().reverse().map((u) => pt(u, 1)).join('L')}L${S.slice().reverse().map((v) => pt(0, v)).join('L')}Z`;
  return (
    <g {...K}>
      <path d={out} fill={c} />
      <path d={strip(0.7, 0.8)} fill={band} stroke="none" />
      <path d={strip(0.85, 0.9)} fill={band} stroke="none" />
      {[0.25, 0.5, 0.75].map((u) => <path key={u} d={'M' + S.map((v) => pt(u, v)).join('L')} fill="none" strokeWidth={3} opacity={0.22} />)}
      {[0.06, 0.94].map((u) => <rect key={u} x={x + (u - 0.5) * w - 6} y={rope(x + (u - 0.5) * w) - 15} width={12} height={34} rx={4} fill="#ffc23d" strokeWidth={3} />)}
    </g>
  );
};

/** the curtain of the big window: full = how round its belly is, open = how far it is pulled aside */
const Curtain: React.FC<{t: number; full: number; open?: number}> = ({t, full, open = 0}) => {
  const A = mix(1480, 1790, open), N = 9,
    top = (x: number) => 190 - 0.524 * (x - 1490);
  const line = (q: number) => {
    const x = mix(A, 1960, q), b = full * (1 - q) ** 1.3 * 290 * (1 + 0.04 * sn(t, 0.9)), s = sn(t, 2.2, q * 0.6) * 7;
    return [[x, top(x)], [x - b * 0.3 + s, 340], [x - b * 1.25 + s, 440], [x - b * 1.2 + s, 640], [x - b * 1.1, 800], [x - b * 0.35 + s, 860], [x + s, 912 + q * 30 - full * 26]];
  };
  const fwd = (p: number[][]) => `${p[0]}C${p[1]} ${p[2]} ${p[3]}C${p[4]} ${p[5]} ${p[6]}`, rev = (p: number[][]) => `${p[6]}C${p[5]} ${p[4]} ${p[3]}C${p[2]} ${p[1]} ${p[0]}`;
  return (
    <g {...K}>
      {[...Array(N)].map((_, i) => <path key={i} d={`M${fwd(line(i / N))}L${rev(line((i + 1) / N))}Z`} fill={i % 2 ? '#58a95a' : '#a5d873'} strokeWidth={3} />)}
      <path d={`M${fwd(line(0))}`} fill="none" />
      {full > 0.3 && <path d={`M${1480 - full * 190} 470Q${1480 - full * 245} 570 ${1480 - full * 215} 680`} stroke="#fff" opacity={0.6 * full} strokeWidth={16} fill="none" />}
      <path d="M1470 196L1930 -45" strokeWidth={17} stroke="#8a5a2e" />
    </g>
  );
};

// ---- the terrace with everything that stands and hangs on it
type TerProps = {
  t: number; shots: [number, number, number, number][]; knocks?: number[]; wind: Track<number>; kite?: {x: number; y: number; a?: number; wind: number};
  sock?: boolean; still?: boolean; up?: number; shiver?: number; tip?: number; bucket?: boolean; behind?: React.ReactNode; children?: React.ReactNode; air?: string;
};
const KITE0 = {x: 1462, y: 858, a: 17, wind: 0};
const Ter: React.FC<TerProps> = ({t, shots, knocks, wind, kite = KITE0, sock, still, up = 0, shiver = 0, tip = 0, bucket = true, behind, children, air = 'none'}) => {
  const w = ease(wind, t);
  return (
    <Stage t={t} place="terrace" shots={shots} knocks={knocks} air={air}>
      <path d={'M' + [...Array(21)].map((_, i) => 434 + i * 56.5).map((x) => `${x} ${rope(x)}`).join('L')} fill="none" stroke={INK} strokeWidth={6} />
      <Cloth t={t} x={640} w={120} h={150} c="#ffd95a" band="#fff" wave={w} />
      <Cloth t={t} x={900} w={100} h={110} c="#8fd0f2" band="#fff" wave={w} />
      {sock && <g><Sock x={775} y={rope(775) - 2} a={sn(t, 1.4) * 14 * w} /><rect x={769} y={rope(775) - 15} width={12} height={30} rx={4} fill="#ffc23d" {...K} strokeWidth={3} /></g>}
      <Plant t={t} x={470} wind={w} />
      {behind}
      <g transform={`translate(${Math.sin(t * 46) * 7 * shiver} 0)`}><Cloth t={t} x={SHEET} w={330} h={430} c="#fffaf0" band="#ff8f7a" wave={still ? 0 : w} up={up} /></g>
      <Plant t={t} x={1575} y={950} s={0.42} wind={w} />
      <Kite t={t} {...kite} />
      {bucket && <Thing t={t} id="bucket" x={BUCKET} y={985} w={190} a={tip} />}
      {children}
    </Stage>
  );
};
/** the kite flies: a small eight in the air around a point */
const flying = (t: number, x: number, y: number, k = 1) => ({x: mix(KITE0.x, x + sn(t, 1.9) * 62, k), y: mix(KITE0.y, y + sn(t, 0.95) * 30, k), a: mix(KITE0.a, sn(t, 1.9, 0.2) * 24, k), wind: k});

const S0: React.FC<{t: number}> = ({t}) => {
  const n = [wd(0, 'आठ'), wd(0, 'नौ'), wd(0, 'दस')], eyes = wd(0, 'आँखें') + 0.1, air = wd(0, 'हवा'), no = wd(0, 'नहीं');
  const meenu = <Who t={t} name="meenu" walk={[[air + 0.1, 900], [air + 0.8, 1010]]} mood={[[0, 'proud'], [eyes, 'wow'], [no, 'think']]} look={[[0, 'me'], [eyes, 'left'], [eyes + 0.45, 'right'], [no, 'up']]} talk={[[n[0], n[0] + 0.35], [n[1], n[1] + 0.4], [n[2], n[2] + 0.5]]} shade={t < eyes ? 0 : 1} />;
  return (
    <Ter t={t} sock wind={0.12} shots={[[0, 960, 660, 1.65], [n[2], 960, 650, 1.7], [eyes, 960, 650, 1.7], [air, 1000, 590, 1.2], [L(1), 960, 580, 1.15]]}>
      {t < eyes ? <Hops t={t} at={n.map((x) => x - 0.05)} high={22} x={900}>{meenu}</Hops> : meenu}
      <Animal t={t} id={[[0, 'dog_sad'], [eyes + 0.2, 'dog_sit'], [no, 'dog_tilt']]} x={680} hop={eyes + 0.25} />
      {['आठ', 'नौ', 'दस'].map((w, i) => <Say key={w} t={t} at={[n[i], i < 2 ? n[i + 1] : eyes]} x={1170} y={520} to={[975, 640]} text={w} size={76} />)}
    </Ter>
  );
};

const S1: React.FC<{t: number}> = ({t}) => {
  const turn = wd(1, 'बारी'), air = wd(1, 'हवा'), hide = wd(1, 'छुपने', 2), fast = wd(1, 'तेज़'), gone = pr(t, hide, fast), fall = pr(t, hide, hide + 0.55, (x) => x * x);
  return (
    <Ter t={t} sock={t < hide} wind={[[0, 0.12], [hide, 0.5]]} shots={[[L(1) - 1, 960, 580, 1.15], [air, 1010, 470, 1.25], [hide, 1010, 480, 1.25], [fast, 900, 620, 1.3], [L(2), 860, 640, 1.35]]}>
      {t >= hide && <Sock x={mix(775, BUCKET, fall)} y={mix(rope(775), 850, fall)} a={fall * 50} />}
      {t >= hide && <Thing t={t} id="bucket" x={BUCKET} y={985} w={190} shake={hide + 0.55} />}
      <Who t={t} name="meenu" x={1010} pose={[[0, 'stand'], [turn, 'point'], [hide + 0.2, 'stand']]} mood={[[0, 'happy'], [hide + 0.3, 'wow'], [fast, 'sly']]} look={[[0, 'me'], [turn, [1230, 300]], [hide + 0.7, 'left'], [fast + 0.2, 'me']]} hop={hide + 0.3} />
      <Animal t={t} id={[[0, 'dog_tilt'], [air, 'dog_sit']]} x={600} hop={[air]} />
      {t > air - 0.1 && t < fast && (
        <g opacity={1 - gone} transform={`translate(${gone * 190} ${-gone * 60}) skewX(${-gone * 24})`}>
          <Word t={t} text="हवा" x={1290} y={405} size={210} c="#2f9be0" show={air} />
          <Curl t={t} x={1480} y={300} r={36} o={pr(t, air + 0.3, air + 0.6)} />
        </g>
      )}
      <Gust t={t} leaves={3} way={[[hide + 0.1, 1480, 260], [hide + 0.6, 1100, 380], [fast, 640, 430], [fast + 0.6, 380, 560]]} />
    </Ter>
  );
};

const S2: React.FC<{t: number}> = ({t}) => {
  const pot = wd(2, 'गमले'), saw = wd(2, 'झाँका'), dog = wd(2, 'पिल्ला'), sock = wd(2, 'मोज़ा'), got = wd(2, 'आया');
  return (
    <Ter t={t} bucket={false} wind={[[0, 0.3], [saw - 0.2, 1], [dog + 0.4, 0.3]]} shots={[[L(2) - 1, 820, 640, 1.35], [pot, 620, 700, 1.55], [saw + 0.4, 680, 690, 1.5], [dog, 800, 730, 1.7], [got, 810, 720, 1.85], [L(3), 830, 700, 1.7]]}
      behind={<Who t={t} name="meenu" walk={[[L(2) - 0.2, 1010], [pot + 0.25, 610]]} flip a={t > saw - 0.1 && t < dog ? -7 : 0} mood={[[0, 'sly'], [saw, 'think'], [dog + 0.2, 'wow'], [got, 'laugh']]} look={[[0, 'left'], [saw + 0.1, [470, 820]], [dog, [800, 760]]]} />}>
      <Plant t={t} x={470} wind={ease([[0, 0.3], [saw - 0.2, 1.3], [dog, 0.4]], t)} />
      <Gust t={t} leaves={4} way={[[saw - 0.3, 1160, 520], [saw + 0.2, 860, 590], [saw + 0.6, 860, 470], [saw + 1, 1260, 420]]} />
      <Animal t={t} id="dog_sit" x={BUCKET} y={832} peek={[dog + 0.1, 99]} hop={[got]} high={30} shade={0} />
      <Thing t={t} id="bucket" x={BUCKET} y={985} w={190} shake={[L(2) + 0.1, L(2) + 0.9, L(2) + 1.7, dog]} />
      {t > sock - 0.15 && <Sock x={BUCKET + 42} y={mix(900, 764, pr(t, sock - 0.15, sock + 0.15))} a={sn(t, 0.55) * 14} s={pr(t, sock - 0.15, sock + 0.1)} />}
    </Ter>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const kite = wd(3, 'पतंग'), dance = wd(3, 'नाचने'), oh = wd(3, 'अरे'), who = wd(3, 'कौन'), end = LE(3), k = pr(t, kite, dance + 0.5);
  return (
    <Ter t={t} air="leaves" wind={[[0, 0.3], [kite, 0.8]]} kite={flying(t, 1400, 520, k)} shots={[[L(3) - 1, 1330, 760, 1.7], [kite, 1380, 760, 1.75], [dance + 0.6, 1330, 620, 1.45], [oh, 1180, 620, 1.3], [who, 1180, 600, 1.3], [L(4), 1230, 580, 1.42]]}>
      <Animal t={t} id={[[0, 'dog_sit'], [kite + 0.1, 'dog_tilt'], [oh, 'dog_sit']]} x={1230} hop={[dance + 0.3, oh, end + 1]} />
      <Who t={t} name="meenu" x={960} flip={[[0, true], [oh - 0.1, false]]} pose={[[0, 'stand'], [oh + 0.3, 'point'], [who + 0.5, 'stand']]} mood={[[0, 'think'], [oh, 'wow'], [who, 'think'], [end + 1, 'sly']]} look={[[0, 'left'], [oh, [1400, 500]], [end - 0.2, 'me'], [end + 1.1, [1400, 500]]]} hop={oh} />
      <Puffs t={t} at={[end - 0.5, L(4) - 1.3]} x={1120} y={480} text="?" size={96} c="#ef4f5f" />
    </Ter>
  );
};

/** the same cloud of leaves ends one scene and opens the next */
const Leaves: React.FC<{t: number; i: number}> = ({t, i}) => <Change t={t} at={cutAt(i)} kind="leaves" />;
/** the dog runs with the sock in its mouth, then sits down with it (works out the same gallop as the kit) */
const DogSock: React.FC<{t: number; a: number; x0: number; b: number; x1: number}> = ({t, a, x0, b, x1}) => {
  const q = cl((t - a) / (b - a)), e = mix(q, q * q * (3 - 2 * q), 0.5), d = Math.sign(x1 - x0), run = t > a && t < b, H = 0.31 * 760, go = cl(Math.min((t - a) / 0.18, (b - t) / 0.18)),
    lift = run ? Math.abs(Math.sin(((Math.abs(x1 - x0) * e) / (H * 0.62)) * Math.PI)) * H * 0.16 * go : 0;
  return (
    <g>
      <Animal t={t} id="dog_sit" walk={[[a, x0], [b, x1]]} />
      <Sock x={mix(x0, x1, e) + d * (run ? 104 : 42)} y={G - (run ? 128 : 166) - lift} a={sn(t, 0.5) * (run ? 24 : 7)} />
    </g>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const tip = wd(4, 'दबे'), went = wd(4, 'गई'), but = wd(4, 'पर'), room = wd(4, 'कमरे'), k = 1 - pr(t, tip + 0.1, went);
  return (
    <g>
      <Ter t={t} wind={[[0, 0.8], [went, 0.15], [but, 1]]} kite={flying(t, 1400, 520, k)} shots={[[L(4) - 1, 1230, 580, 1.42], [tip, 1260, 660, 1.5], [went, 1280, 700, 1.55], [but, 1200, 660, 1.4], [room + 0.3, 800, 600, 1.2], [L(5), 700, 600, 1.25]]}>
        <Curl t={t} x={1400 + sn(t, 1.9) * 50} y={380} r={42} o={pr(t, L(4), L(4) + 0.2) * (1 - pr(t, tip, tip + 0.5))} />
        <Who t={t} name="meenu" walk={[[tip - 0.2, 960], [went + 0.1, 1260], [but + 0.6, 1260], [L(5) + 0.3, 420]]} mood={[[0, 'laugh'], [tip - 0.2, 'sly'], [went + 0.1, 'shock'], [but + 0.6, 'happy']]} look={[[0, [1400, 450]], [went, [1440, 860]], [but + 0.2, 'left']]} hop={[L(4) - 0.05, went + 0.15]} high={60} />
        <DogSock t={t} a={but + 0.3} x0={1080} b={L(5) + 0.1} x1={300} />
        <Gust t={t} leaves={9} way={[[but - 0.3, 1480, 700], [but + 0.2, 1240, 420], [room, 860, 520], [room + 0.6, 480, 400], [L(5) + 0.2, 60, 560]]} />
      </Ter>
      <Leaves t={t} i={5} />
    </g>
  );
};

/** what Dada has with him behind the curtain since yesterday */
const Camp: React.FC<{t: number}> = ({t}) => (
  <g>
    <Thing t={t} id="books" x={1560} y={948} w={110} still />
    <Thing t={t} id="cup" x={1560} y={885} w={56} shade={0} still />
  </g>
);
const S5: React.FC<{t: number}> = ({t}) => {
  const swell = wd(5, 'फूल') - 0.15, mel = wd(5, 'तरबूज़'), me = wd(5, 'मीनू'), pull = wd(5, 'हटाया') - 0.15;
  return (
    <g>
      <Stage t={t} place="living" shots={[[L(5) - 1, 1000, 560, 1.15], [swell, 1380, 540, 1.3], [mel, 1400, 560, 1.45], [me, 1280, 580, 1.25], [pull, 1400, 580, 1.4], [L(6), 1440, 560, 1.45]]}>
        <Who t={t} name="dada" x={1690} y={966} mood="proud" shade={0.4} />
        <Camp t={t} />
        <Curtain t={t} full={pr(t, swell, swell + 1.1) * (1 - pr(t, pull, pull + 0.35))} open={pr(t, pull, pull + 0.45)} />
        <DogSock t={t} a={L(5) + 0.2} x0={200} b={swell + 0.8} x1={790} />
        <Who t={t} name="meenu" walk={[[L(5) + 0.1, 300], [swell + 0.5, 1030], [me + 0.1, 1030], [pull - 0.15, 1330]]} pose={[[0, 'stand'], [swell + 0.6, 'point'], [mel + 0.5, 'stand'], [pull - 0.2, 'point']]} mood={[[0, 'happy'], [swell + 0.3, 'wow'], [mel + 0.5, 'laugh'], [me, 'sly'], [pull + 0.2, 'shock']]} look={[[0, 'right'], [mel + 0.6, 'me'], [me, [1500, 560]], [pull + 0.2, [1690, 320]]]} />
        <Gust t={t} leaves={8} way={[[L(5) - 0.5, 60, 420], [L(5) + 0.1, 520, 560], [swell, 1100, 420], [swell + 0.5, 1560, 560]]} />
      </Stage>
      <Leaves t={t} i={5} />
    </g>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const out = wd(6, 'दादा') - 0.2, says = wd(6, 'मैं'), air = wd(6, 'हवा'), me = wd(6, 'मैं', 2), since = wd(6, 'कल') - 0.1, end = LE(6);
  return (
    <g>
      <Stage t={t} place="living" shots={[[L(6) - 1, 1440, 560, 1.45], [out, 1400, 540, 1.35], [says, 1300, 520, 1.3], [air, 1340, 540, 1.25], [since, 1200, 500, 1.2], [L(7), 1180, 510, 1.28]]}>
        <Camp t={t} />
        <Curtain t={t} open={0.97 - 0.75 * pr(t, air - 0.1, air + 0.5)} full={0.75 * pr(t, air, air + 0.7)} />
        <Who t={t} name="dada" walk={[[out, 1690, 966], [out + 0.8, 1390, 975]]} flip pose={[[0, 'stand'], [says, 'shrug'], [me, 'stand']]} mood={[[0, 'wow'], [says, 'calm'], [me + 0.3, 'proud'], [end, 'calm']]} look={[[0, 'me'], [out, [1020, 650]], [air, [1700, 500]], [me, [1000, 650]]]} talk={[says, end]} />
        <Who t={t} name="meenu" walk={[[out, 1330], [out + 0.5, 1040]]} flip={[[0, false], [out, true], [out + 0.55, false]]} pose={[[0, 'stand'], [since + 0.7, 'laugh'], [end + 0.2, 'stand']]} mood={[[0, 'shock'], [says, 'think'], [air, 'wow'], [since + 0.7, 'laugh']]} look={[[0, [1690, 320]], [air, [1560, 560]], [me, [1390, 350]]]} />
        <Animal t={t} id={[[0, 'dog_sit'], [says, 'dog_tilt'], [since, 'dog_sit']]} x={790} hop={[air + 0.2]} />
        <Say t={t} at={[since, end + 0.45]} x={960} y={270} to={[1310, 300]} think w={210} size={50}>
          <Moon t={t} x={-22} y={70} w={124} mood="sleepy" />
          <g fill="#f6b93b">{[[70, -46], [88, 26], [-98, -40]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(${0.9 + 0.2 * sn(t, 1.2, i * 0.3)})`} d="M0 -17L5 -5L17 0L5 5L0 17L-5 5L-17 0L-5 -5Z" />)}</g>
        </Say>
      </Stage>
      <Leaves t={t} i={7} />
    </g>
  );
};

/** a few thin locks that the wind lifts out of Meenu's hair, to the left; drawn from the top of her head. k = how much wind */
const Hair: React.FC<{t: number; k: number}> = ({t, k}) => (
  <g stroke="#3f2c26" strokeLinecap="round" fill="none" opacity={cl(k * 1.6)}>
    {k > 0.01 && [[-62, 24, 36], [-72, 44, 44], [-76, 64, 50], [-78, 86, 47], [-76, 106, 42], [-68, 124, 35]].map(([x, y, l], i) => {
      const at = (q: number) => `${x - l * (0.45 + 0.55 * k) * q} ${y + k * (Math.sin(q * 2.8) * 7 - q * 8 + Math.sin(t * (4.1 + i * 0.37) - q * 2.4 + i * 1.9) * 6 * q)}`;
      return [...Array(14)].map((_, n) => <path key={i + '_' + n} d={`M${at(n / 14)}L${at((n + 1) / 14)}`} strokeWidth={mix(8.5, 1.8, n / 13)} />);
    })}
  </g>
);
/** soft little jumps, one after the other, that hardly squash her */
const Hops: React.FC<{t: number; at: number[]; high: number; x: number; children: any}> = ({t, at, high, x, children}) => {
  let up = 0, sq = 0;
  for (const a of at) {
    const q = (t - a) / 0.46;
    if (q > 0 && q < 1) up = 4 * q * (1 - q) * high;
    const d = (t - a - 0.46) / 0.14;
    if (d > 0 && d < 1) sq = Math.sin(d * Math.PI) * 0.05;
  }
  return (
    <g>
      <Ground x={x} y={G} w={160} lift={up} />
      <g transform={`translate(${x} ${G - up}) scale(${1 + sq * 0.5} ${1 - sq}) translate(${-x} ${-G})`}>{children}</g>
    </g>
  );
};

const S7: React.FC<{t: number}> = ({t}) => {
  const stop = wd(7, 'देखना'), shut = wd(7, 'बंद') - 0.15, hair = wd(7, 'बाल'), cheek = wd(7, 'गाल'), nose = wd(7, 'नाक'), tick = wd(7, 'गुदगुदी'), got = wd(7, 'हवा'), M = 900;
  const blow = Math.max(pr(t, hair - 0.1, hair + 0.5) * (1 - pr(t, hair + 1.1, hair + 1.7)), pr(t, nose - 0.6, nose) * (1 - pr(t, tick, tick + 0.6))), fly = pr(t, got - 0.1, got + 0.6), cold = pr(t, cheek, cheek + 0.3) * (1 - pr(t, nose, nose + 0.3)), lq = pr(t, nose - 0.5, nose + 0.1), off = pr(t, tick + 0.55, tick + 1);
  return (
    <g>
      <Ter t={t} bucket wind={[[0, 0.15], [hair, 0.6], [got, 1.3]]} up={0.3 * fly} kite={flying(t, 1400, 480, fly)} air={t > got ? 'petals' : 'none'}
        shots={[[L(7) - 1, 940, 600, 1.35], [stop, 920, 610, 1.5], [shut, 920, 610, 2], [got - 0.2, 920, 612, 2.1], [got + 0.6, 1020, 570, 1.2], [L(8), 1000, 590, 1.3]]}>
        <Hops t={t} at={[got, got + 0.6]} high={70} x={M}><Who t={t} name="meenu" x={M} hat={<Hair t={t} k={blow} />} mood={[[0, 'worry'], [stop + 0.3, 'think'], [shut, 'proud'], [tick, 'laugh'], [got, 'laugh']]} look={[[0, 'left'], [L(7) + 0.4, 'right'], [stop, 'up'], [stop + 0.5, 'me']]} shake={tick} shade={0} talk={[got, LE(7)]} /></Hops>
        {cold > 0.01 && <g opacity={cold}><ellipse cx={M + 27} cy={616} rx={15} ry={10} fill="#a8e2ff" opacity={0.85} /><ellipse cx={M - 27} cy={616} rx={15} ry={10} fill="#a8e2ff" opacity={0.85} /><Curl t={t} x={M - 112} y={650} r={24} /></g>}
        {t > nose - 0.5 && off < 1 && <path transform={`translate(${mix(mix(M + 330, M - 3, lq), M - 260, off)} ${mix(mix(440, 609, lq) + sn(t, 0.7) * 16 * (1 - lq), 470, off)}) rotate(${sn(t, 0.22) * 15 * lq + (1 - lq) * 200 + off * 240})`} d="M-17 0Q0 -15 18 0Q0 15 -17 0Z" fill="#7cc055" stroke={INK} strokeWidth={2.5} />}
        {t > hair - 0.3 && <Gust t={t} leaves={2} way={[[hair - 0.3, 1260, 540], [hair + 0.2, 950, 470], [hair + 0.7, 560, 560], [hair + 1.2, 300, 480]]} />}
        <Gust t={t} leaves={0} way={[[nose - 0.6, 1260, 500], [nose - 0.1, 940, 450], [nose + 0.4, 600, 530], [nose + 0.8, 330, 480]]} />
        <Animal t={t} id={[[0, 'dog_sit'], [stop, 'dog_tilt'], [got, 'dog_sit']]} x={1330} flip hop={[got + 0.1, got + 0.95]} />
        {t > got && <Sock x={mix(360, 1750, pr(t, got, got + 1.25, (x) => x))} y={330 + sn(t, 0.8) * 46} a={t * 300} />}
        <Gust t={t} way={[[got - 0.1, 400, 760], [got + 0.3, 760, 380], [got + 0.7, 1200, 330], [got + 1.1, 1600, 500]]} leaves={9} />
      </Ter>
      <Leaves t={t} i={7} />
    </g>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const palm = wd(8, 'हथेली') - 0.1, br = wd(8, 'साँस') - 0.1, warm = wd(8, 'गरम'), air = wd(8, 'हवा'), inn = wd(8, 'अंदर') - 0.1, M = 900, out = pr(t, br, br + 0.3) * (1 - pr(t, warm, warm + 0.4)), hot = pr(t, warm - 0.1, warm + 0.3) * (1 - pr(t, inn - 0.3, inn));
  const c = pr(t, inn - 0.3, inn + 0.2);
  return (
    <Ter t={t} wind={0.35} kite={flying(t, 1400, 480, 1 - pr(t, L(8), L(8) + 1.2))} shots={[[L(8) - 1, 1000, 590, 1.3], [palm, 970, 620, 1.75], [br, 970, 610, 1.95], [warm + 0.3, 985, 605, 2], [air, 1040, 700, 1.5], [inn + 0.2, 950, 720, 1.75], [L(9), 950, 700, 1.6]]}>
      <Who t={t} name="meenu" x={M} mood={[[0, 'laugh'], [palm, 'think'], [br, 'wow'], [air, 'think'], [inn, 'wow'], [LE(8) - 0.1, 'laugh']]} look={[[0, 'me'], [palm, [1031, 545]], [inn, 'down'], [LE(8), 'me']]} hop={inn + 0.5} high={34} />
      {out > 0 && [...Array(9)].map((_, i) => {
        const q = (((t - br) * 1.25 + i / 9) % 1 + 1) % 1, on = (t - br) * 1.25 > q * 0.9 ? 1 : 0;
        return <circle key={i} cx={mix(M + 12, M + 124, q)} cy={mix(626, 574, q) + sn(i, 2.7) * 9} r={5 + 13 * q} fill="#fff" stroke="#8ec8ea" strokeWidth={2} opacity={0.8 * out * on * (1 - q * 0.5)} />;
      })}
      <g opacity={hot}>
        <circle cx={M + 129} cy={562} r={46 + 5 * sn(t, 0.7)} fill="#ff9a3c" opacity={0.4} />
        {[-1, 0, 1].map((d) => <path key={d} d={`M${M + 129 + d * 24} 508q10 -12 0 -24t0 -24`} stroke="#ff7a2e" strokeWidth={6} fill="none" strokeLinecap="round" transform={`translate(0 ${sn(t, 0.9, d * 0.2) * 5})`} />)}
      </g>
      <circle cx={M} cy={750} r={50} fill="#e9f8ff" opacity={0.45 * c} />
      <Curl t={t} x={M} y={750} r={38} o={c} />
      <Animal t={t} id={[[0, 'dog_sit'], [warm + 0.2, 'dog_tilt'], [LE(8), 'dog_sit']]} x={1230} flip hop={[inn + 0.6]} />
    </Ter>
  );
};

/** two round cheeks full of air, drawn from the top of Meenu's head */
const Cheeks = <g fill="#e39d68" stroke="#a65a36" strokeWidth={2.5}>{[-1, 1].map((d) => <g key={d}><circle cx={d * 36} cy={111} r={19} /><circle cx={d * 36} cy={113} r={11} fill="#f0604a" opacity={0.5} stroke="none" /></g>)}</g>;
const Seek: React.FC<{t: number; at: number; open?: number}> = ({t, at, open = 1e3}) => (
  <g>
    <Who t={t} name="dada" walk={[[at, 200], [at + 1.3, 590]]} mood={[[0, 'happy'], [at + 1.5, 'proud'], [open, 'wow']]} look={[[0, 'right'], [open, 'right']]} />
    <Plant t={t} x={600} y={975} s={0.5} wind={0.4} />
  </g>
);

const S9: React.FC<{t: number}> = ({t}) => {
  const catch1 = wd(9, 'पकड़ने'), turn = wd(9, 'बारी'), sheet = wd(9, 'चादर'), me = wd(9, 'मीनू'), br = wd(9, 'साँस'), hold = wd(9, 'रोक'), cx = 1385;
  return (
    <Ter t={t} bucket wind={[[0, 0.4], [hold, 0.05]]} shots={[[L(9) - 1, 960, 560, 1.2], [turn, 960, 520, 1.25], [sheet - 0.2, 1060, 600, 1.3], [me + 0.2, 1320, 640, 1.75], [hold, 1320, 640, 1.85], [L(10), 1120, 640, 1.35]]}
      behind={<Who t={t} name="meenu" walk={[[sheet - 0.7, 880], [me - 0.1, cx], [hold + 0.15, cx], [LE(9) + 0.15, SHEET]]} flip={[[0, false], [me, false]]} mood={[[0, 'happy'], [sheet - 0.6, 'sly'], [me, 'wow'], [br + 0.3, 'sleepy']]} look={[[0, [760, 330]], [me, 'me'], [br, [1450, 560]]]} hat={t > br + 0.3 ? Cheeks : undefined} />}>
      <Curl t={t} x={740} y={330 + sn(t, 1.4) * 12} r={60} o={pr(t, L(9) - 0.2, catch1) * (1 - pr(t, sheet - 0.1, sheet + 0.4))} />
      <Say t={t} at={[catch1, sheet - 0.2]} x={1060} y={270} to={[810, 325]} text="एक, दो, तीन!" size={58} />
      <Curl t={t} x={mix(1500, cx + 8, pr(t, br - 0.1, br + 0.35))} y={mix(540, 624, pr(t, br - 0.1, br + 0.35))} r={mix(34, 6, pr(t, br, br + 0.35))} o={pr(t, br - 0.2, br) * (1 - pr(t, br + 0.3, br + 0.4))} />
      <Seek t={t} at={turn} />
      <Animal t={t} id={[[0, 'dog_sit'], [sheet, 'dog_tilt']]} x={1670} flip hop={turn} />
    </Ter>
  );
};

const S10: React.FC<{t: number}> = ({t}) => {
  const kite = wd(10, 'पतंग'), buck = wd(10, 'बाल्टी'), sheet = wd(10, 'चादर'), quiet = wd(10, 'चुप'), then = wd(10, 'फिर'), laugh = wd(10, 'हँसी') - 0.3, burst = wd(10, 'छूट'), out = wd(10, 'बाहर') - 0.4, found = wd(10, 'मिल') - 0.2, nose = LE(10) + 1;
  const k1 = pr(t, kite - 0.2, kite + 0.3) * (1 - pr(t, buck, buck + 0.7)), k2 = pr(t, burst + 0.2, burst + 1), over = pr(t, found - 0.5, found + 0.3), up = pr(t, burst, burst + 0.45),
    f = flying(t, 1400, 420, Math.max(k1 * 0.8, k2));
  const sq = pr(t, found, nose, (x) => x), wait = pr(t, sheet, sheet + 0.5) * (1 - pr(t, burst - 0.1, burst + 0.2)), lq = pr(t, out, out + 0.6);
  return (
    <Ter t={t} bucket={false} still={t < laugh} shiver={cl((t - laugh) / 0.3) * (1 - up)} up={up * (0.9 + 0.1 * sn(t, 1.7))} wind={[[0, 0.1], [burst, 1]]} knocks={[burst]} air={t > burst ? 'petals' : 'none'}
      kite={{...f, x: mix(f.x, SHEET - 200 + sn(t, 2.4) * 22, over), y: mix(f.y, 285 + sn(t, 1.2) * 14, over), a: mix(f.a ?? 0, -26 + sn(t, 2.4) * 5, over)}}
      shots={[[L(10) - 1, 1120, 640, 1.35], [kite, 1200, 570, 1.24], [buck, 1060, 570, 1.24], [sheet, 1120, 680, 1.55], [quiet, 1170, 720, 1.85], [then + 0.4, 1170, 740, 2], [laugh, 1170, 680, 1.8], [burst + 0.4, 1150, 590, 1.35], [found, 1100, 540, 1.22], [LE(10) + 2, 1100, 540, 1.22], [80, 1100, 560, 1.28]]}
      behind={t < burst + 0.25 ? <Who t={t} name="meenu" x={SHEET} pose={[[0, 'stand'], [laugh, 'laugh']]} /> : null}>
      <Thing t={t} id="bucket" x={BUCKET} y={985} w={190} a={12 * sn(t - buck, 0.7) * (t > buck ? Math.exp(-(t - buck) * 2.2) : 0)} />
      <Seek t={t} at={-9} open={nose + 0.9} />
      {t >= burst + 0.25 && <Hops t={t} at={[found + 0.1, found + 0.7]} high={70} x={SHEET}><Who t={t} name="meenu" x={SHEET} pose={[[0, 'laugh'], [found, 'stand'], [found + 1.3, 'laugh']]} flip={[[0, false], [found + 1.3, true]]} mood="laugh" shade={0} /></Hops>}
      <Animal t={t} id={[[0, 'dog_sit'], [quiet, 'dog_tilt'], [burst, 'dog_sit']]} walk={[[buck, 1670], [buck + 0.8, 1440]]} flip hop={[burst + 0.1, found + 0.2]} />
      {t > found && <Sock x={mix(620, 1410, sq)} y={mix(300, 778, sq * sq) - Math.sin(sq * Math.PI) * 120} a={mix(-500, -8, sq) + (sq >= 1 ? sn(t, 1.3) * 3 : 0)} />}
      <Gust t={t} leaves={4} way={[[kite - 0.5, 1700, 480], [kite + 0.1, 1420, 640], [buck - 0.3, 1100, 560], [buck + 0.2, 820, 800], [sheet - 0.2, 900, 640]]} />
      <Curl t={t} x={960 + sn(t, 2.1) * 8} y={690 + sn(t, 1.5) * 12} r={46} o={wait} />
      <Curl t={t} x={mix(SHEET - 70, SHEET - 330, lq)} y={mix(662, 560, lq) + sn(t, 1.3) * 10} r={mix(12, 58, lq)} o={pr(t, out, out + 0.15) * (1 - pr(t, found - 0.1, found + 0.3))} />
      <Gust t={t} way={[[found - 0.1, 840, 560], [found + 0.4, 1000, 330], [found + 0.9, 1400, 360], [found + 1.4, 1420, 640], [found + 1.9, 1000, 760], [found + 2.5, 700, 420], [found + 3.1, 300, 300]]} leaves={8} />
      <Petals t={t} a={found} x={SHEET} y={520} n={26} />
    </Ter>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#ffc23d', 1100, 640]},
  {C: S4, k: 'cut'},
  {C: S5, k: 'cut'},
  {C: S6, k: 'cut'},
  {C: S7, k: 'cut'},
  {C: S8, k: 'cut'},
  {C: S9, from: ['#4fb4ea', 900, 640]},
  {C: S10, k: 'cut'},
];
