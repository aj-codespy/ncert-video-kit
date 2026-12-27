// "Why Did the Brightest Red Light Do Nothing?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, L, LE, Motes, Pic, Poof, Pop, Point, Rays, Recap, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, mixc, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {
  BED, Ball, Beam, Calendar, Coconut, EBar, Elec, Fly, Glove, Glow, HAND, INK, Katli, LAMP_H, Lipstick, MARI, Medal, Moth, NAVY, POSTS, Paint, Photon, ROSE, RIG, Rig, StageLamp, Stamp, Torch, Trophy, Truck, VIO, VIO2, Wash, Who, arc, at, chirpPath, lampLens, popIn, rigPt, torchLens, wavePath,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* ---- a painted place with everything pinned to it; `front` repaints part of the picture over the action (a counter, a wall) ---- */
const frame = (v: View, d: number) => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl((v.cx - 960) * d, -X, X), cy: 540 + cl((v.cy - 540) * d, -Y, Y)};
};
/** where a point pinned to the painting lands on screen */
const sp = (v: View, x: number, y: number, d = 1): P => {
  const f = frame(v, d);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};
let SETN = 0;
const LIFT: Record<string, number> = {stall: 0.26, fair: 0.16, wedding: 0.1, shy: 0.12, gate: 0.05};
const Set: React.FC<{id: string; v: View; d?: number; front?: string; children?: any; over?: any; lift?: number}> = ({id, v, d = 1, front, children, over, lift = LIFT[id] || 0}) => {
  const f = frame(v, d),
    cid = 'fr' + id + SETN++ % 1;
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <Pic id={id} x={-96} y={-54} w={2112} />
      {lift > 0 && <rect x={-96} y={-54} width={2112} height={1188} fill="#ffe8c8" opacity={lift} style={{mixBlendMode: 'screen'}} />}
      {children}
      {front && (
        <g>
          <clipPath id={cid}>
            <path d={front} />
          </clipPath>
          <g clipPath={`url(#${cid})`}>
            <Pic id={id} x={-96} y={-54} w={2112} />
            {lift > 0 && <rect x={-96} y={-54} width={2112} height={1188} fill="#ffe8c8" opacity={lift} style={{mixBlendMode: 'screen'}} />}
          </g>
        </g>
      )}
      {over}
    </g>
  );
};
/** a camera that is not pinned to a painting: the action drawn at its own zoom */
const In: React.FC<{v: View; children: any}> = ({v, children}) => <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>{children}</g>;
/** a soft round of warm bokeh lights drifting in front of the camera */
const Bokeh: React.FC<{t: number; n?: number; c?: string; o?: number; seed?: number}> = ({t, n = 9, c = '#ffd27a', o = 0.35, seed = 0}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {[...Array(n)].map((_, i) => {
      const x = ((rnd(i + seed) * 2200 + t * (14 + rnd(i * 3) * 18)) % 2200) - 140,
        y = rnd(i * 7 + seed) * 1080 + sn(t, 6 + i, rnd(i)) * 30,
        r = 40 + rnd(i * 5 + seed) * 70;
      return <circle key={i} cx={x} cy={y} r={r} fill={c} opacity={o * (0.5 + 0.5 * Math.abs(sn(t, 3 + rnd(i) * 3, rnd(i * 2))))} />;
    })}
  </g>
);
/** a code-drawn length of the stall's counter, for close shots: polished wood on royal blue silk */
const Counter: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => (
  <g strokeLinejoin="round">
    <rect x={x0} y={y - 6} width={x1 - x0} height={60} fill="url(#pWood)" stroke={INK} strokeWidth={5} />
    <rect x={x0} y={y - 6} width={x1 - x0} height={12} fill="#f2c08a" opacity={0.7} />
    <rect x={x0} y={y + 54} width={x1 - x0} height={260} fill="#2340a0" stroke={INK} strokeWidth={5} />
    {[...Array(Math.ceil((x1 - x0) / 300))].map((_, i) => (
      <path key={i} d={`M${x0 + i * 300} ${y + 54}Q${x0 + i * 300 + 150} ${y + 150} ${x0 + i * 300 + 300} ${y + 54}`} fill="#3354c4" stroke="#e8c060" strokeWidth={4} />
    ))}
  </g>
);
/** a round window that opens on another shot */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = MARI}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 6} />
    </g>
  );
/** a quick white flash at a cut */
const Flash: React.FC<{t: number; a: number; c?: string}> = ({t, a, c = '#fff'}) => {
  const o = t < a ? 0 : 1 - pr(t, a, a + 0.35, eo);
  return o > 0.01 ? <rect width={1920} height={1080} fill={c} opacity={o * 0.8} /> : null;
};
/** a board with a word on it, in a brass frame */
const Card: React.FC<{x: number; y: number; w: number; h: number; children?: any; r?: number; s?: number}> = ({x, y, w, h, children, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} rx={20} fill="#3a1408" opacity={0.22} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={12} fill="#fffaf0" stroke={INK} strokeWidth={3} />
    {children}
  </g>
);
/** a small honest note in the corner */
const Note: React.FC<{children: string; o?: number}> = ({children, o = 1}) => (
  <g opacity={o}>
    <rect x={1850 - children.length * 23 - 40} y={958} width={children.length * 23 + 40} height={64} rx={20} fill="#fffaf0" opacity={0.92} stroke={INK} strokeWidth={3} />
    <Txt x={1850 - 20} y={1003} s={40} c={INK} anchor="end">
      {children}
    </Txt>
  </g>
);
/* the wedding's red bulbs, along the strings in the painting */
const BULBS: P[] = [...Array(14)].map((_, i) => [250 + i * 52, 196 + Math.sin(i * 0.45) * 26 + (i % 2) * 8] as P);

/* 0  Mr Malhotra has never lost a contest that money could win. So tonight he brings a truck ... the moths have gone home to lie down. */
const S0: React.FC<T> = ({t}) => {
  const so = wd(0, 'So') - 0.1,
    truck = wd(0, 'truck'),
    on = wd(0, 'bright') - 0.1,
    moths = wd(0, 'moths');
  if (t < so) {
    // shot 1: the man and the trophies he has bought
    const v = fly(t, [[0, 760, 560, 1.3], [so, 860, 580, 1.2]]);
    const tr = [wd(0, 'never'), wd(0, 'lost'), wd(0, 'contest')];
    return (
      <g>
        <Paint />
        <Set id="gate" v={v}>
          <Who t={t} id="malhotra_proud" x={600} y={1030} gh={800} mood={t > wd(0, 'money') ? 'sly' : 'happy2'} lx={0.2} talk={0} />
          {[[1040, 960, 0.95], [1230, 975, 0.8], [1420, 955, 1.05]].map(([x, y, s], i) => (
            <Trophy key={i} x={x} y={y} s={s * popIn(t, tr[i])} tag={t > wd(0, 'money') + i * 0.12 ? 'PAID' : undefined} />
          ))}
          <Sparks t={t} n={14} x={950} y={700} w={560} h={240} c="#fff3b8" />
        </Set>
        <Motes t={t} n={22} c="#ffe6a8" r={4} />
      </g>
    );
  }
  // shot 2: the truck rolls in; shot 3: the light goes on
  const tx = mix(-380, 860, pr(t, so - 0.2, wd(0, 'fair') + 0.3, (q) => 1 - (1 - q) * (1 - q))),
    go = 1 - pr(t, wd(0, 'fair'), wd(0, 'fair') + 0.4),
    TS = 0.78,
    lx = tx - 170 * TS,
    ly = 1020 - BED * TS,
    LS = 0.62,
    aim = mix(-8, -24, pr(t, on, on + 0.6, back)),
    lit = t < on ? 0 : t < on + 0.12 ? 0.4 : 1;
  const v = knock(
    fly(t, [[so, 400, 620, 1.2], [wd(0, 'fair'), 820, 640, 1.12], [on, 860, 600, 1.06], [moths + 0.2, 1020, 520, 1.16], [LE(0) + 1, 1150, 470, 1.24]]),
    t,
    on,
    8,
  );
  const lens = lampLens(lx, ly, LS, aim);
  const mx = (i: number) => mix(1180 + i * 120, 2300 + i * 60, pr(t, moths - 0.4 + i * 0.1, moths + 2.6 + i * 0.1, lin));
  return (
    <g>
      <Paint />
      <Set id="gate" v={v}>
        <Beam a={lens} b={[2300, -200]} w0={44} w1={520} c="#ff6d8e" o={lit} id="b0" t={t} />
        <Truck t={t} x={tx} y={1020} s={TS} roll={tx} go={go} />
        <StageLamp t={t} x={lx} y={ly} s={LS} aim={aim} on={lit} mood={t > on ? 'smug' : 'proud'} />
        <Who t={t} id="malhotra_proud" x={tx + 160 * TS} y={ly} gh={430} mood={t > on ? 'laugh' : 'happy2'} seed={0.7} shadow={0.2} />
        {/* the moths leave, one fanning itself; one has already lain down on the wall */}
        {t > moths - 0.5 &&
          [0, 1, 2, 3, 4].map((i) => (
            <Moth key={i} t={t} x={mx(i)} y={560 + (i % 3) * 80 - i * 12 + sn(t, 0.7, i * 0.2) * 20 - pr(t, moths, moths + 2, lin) * 120} s={1.2} a={10} seed={i} fan={i === 2} />
          ))}
        <g transform="translate(1560 705)">
          <rect x={-60} y={-12} width={120} height={20} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
          <rect x={-60} y={-18} width={36} height={16} rx={6} fill="#ffd0e0" stroke={INK} strokeWidth={3} />
          <Moth t={0} x={0} y={-22} s={1.1} a={-90} sleepy />
          {t > wd(0, 'lie') &&
            [0, 1].map((i) => {
              const q = (t * 0.6 + i * 0.5) % 1;
              return (
                <Txt key={i} x={20 + q * 30} y={-60 - q * 50} s={30 + q * 14} c={NAVY} o={Math.sin(q * Math.PI)}>
                  z
                </Txt>
              );
            })}
        </g>
      </Set>
      <Wash c="#ff6b9a" o={lit * 0.6} />
      <Motes t={t} n={24} c="#ffd6e2" r={4} />
      <Flash t={t} a={on} c="#ffd0dc" />
    </g>
  );
};

/* 1  At the physics stall is an airless glass tube, holding a plate of potassium. Knock electrons out ... Prize, a box of kaju katli. */
const STALL_FRONT = 'M-200 668H2200V1200H-200Z';
const S1: React.FC<T> = ({t}) => {
  const knk = wd(1, 'Knock') - 0.1,
    prize = wd(1, 'Prize') - 0.15;
  const RX = 840,
    RY = 712,
    RS = 0.9;
  const v = fly(t, [[L(1) - 0.4, 760, 560, 1.55], [wd(1, 'potassium'), 700, 600, 1.6], [knk, 980, 520, 1.08], [prize - 0.1, 1000, 520, 1.06], [prize + 0.6, 1200, 560, 1.3], [LE(1) + 1, 1230, 570, 1.36]]);
  const ghost = pr(t, wd(1, 'electrons'), wd(1, 'electrons') + 1.4, lin);
  const kx = mix(2300, 1380, pr(t, prize, prize + 0.5, eo)),
    open = pr(t, wd(1, 'kaju') - 0.1, wd(1, 'kaju') + 0.4, back);
  const [wx, wy] = rigPt(RX, RY, RS, RIG.win),
    [bx, by] = rigPt(RX, RY, RS, RIG.bell);
  return (
    <g>
      <Paint />
      <Set
        id="stall"
        v={v}
        front={STALL_FRONT}
        over={
          <g>
            <Rig t={t} x={RX} y={RY} s={RS} />
            {/* what would happen: ghost electrons leave the plate (dotted) */}
            {t > knk &&
              [0, 1, 2].map((i) => {
                const q = cl(ghost * 1.4 - i * 0.2);
                return q > 0 && q < 1 ? <circle key={i} cx={wx - 10 + q * 60} cy={wy - 30 + i * 30} r={9} fill="none" stroke="#5fd0ff" strokeWidth={4} strokeDasharray="4 4" opacity={Math.sin(q * Math.PI)} /> : null;
              })}
            {t > wd(1, 'bell') && t < prize && <path d={`M${wx} ${wy}Q${(wx + bx) / 2} ${wy - 260} ${bx + 30} ${by}`} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="6 14" strokeDashoffset={-t * 60} opacity={0.85} />}
            {t > prize - 0.3 && <Katli t={t} x={kx} y={RY + 4} s={1.05} open={open} />}
            {open > 0.5 && <Sparks t={t} n={12} x={kx - 200} y={RY - 240} w={400} h={160} c="#fff8d0" r={10} />}
          </g>
        }
      >
        <Who t={t} id="rao_explain" x={mix(2200, 1470, pr(t, knk - 0.7, knk + 0.2, eo))} y={1120} gh={920} mood={t > wd(1, 'Rao') ? 'sly' : 'happy'} lx={-0.6} talk={t > knk && t < wd(1, 'rings') + 0.3 ? 0.7 : 0} o={t > knk - 0.7 ? 1 : 0} />
      </Set>
      <Point t={t} a={wd(1, 'airless')} b={wd(1, 'plate') - 0.1} x={sp(v, wx + 40, wy - 70)[0]} y={sp(v, wx + 40, wy - 70)[1]} dx={-80} dy={-190} s={44}>
        no air inside
      </Point>
      <Point t={t} a={wd(1, 'potassium')} b={knk} x={sp(v, wx - 20, wy)[0]} y={sp(v, wx - 20, wy)[1]} dx={-230} dy={-150} s={46}>
        potassium
      </Point>
      <Point t={t} a={wd(1, 'bell')} b={prize - 0.1} x={sp(v, bx + 40, by + 20)[0]} y={sp(v, bx + 40, by + 20)[1]} dx={40} dy={-170} s={44}>
        bell
      </Point>
      <Bokeh t={t} n={7} o={0.18} />
    </g>
  );
};

/* 2  Mr Malhotra switches on. The school turns pink. And the bell? Nothing. So he adds a second light, then borrows every red bulb from the wedding next door. */
const S2: React.FC<T> = ({t}) => {
  const sw = wd(2, 'switches') + 0.2,
    pink = wd(2, 'pink') - 0.3,
    bell = wd(2, 'bell') - 0.25,
    so = wd(2, 'So') + 0.3,
    wed = wd(2, 'borrows') - 0.15;
  if (t >= bell && t < so) {
    // shot 2: a close look at the bell. Nothing.
    const v = fly(t, [[bell, 1050, 520, 2.3], [so, 1090, 500, 2.5]]);
    const fly1 = pr(t, wd(2, 'Nothing') - 0.1, wd(2, 'Nothing') + 0.5, eo);
    return (
      <g>
        <Paint />
        <Set id="stall" v={{cx: 1000, cy: 400, z: 1.5}} d={1} />
        <rect width={1920} height={1080} fill="#ffe8f0" opacity={0.35} />
        <In v={v}>
          <Counter x0={500} x1={1700} y={700} />
          <Rig t={t} x={880} y={700} s={0.9} hit={0.9} hitC="#ff5a7a" />
          <Fly t={t} x={mix(1500, 1222, fly1)} y={mix(330, 449, fly1) + (fly1 < 1 ? sn(t, 0.2) * 10 : 0)} s={0.8} />
        </In>
        <Wash c="#ff6b9a" o={0.65} />
        <Pop t={t} a={wd(2, 'Nothing')} x={700} y={250} s={110} c="#ffffff" edge={NAVY} r={-5}>
          NOTHING
        </Pop>
      </g>
    );
  }
  if (t >= wed) {
    // shot 4: the wedding next door loses its red bulbs
    const v = fly(t, [[wed, 760, 520, 1.12], [LE(2) + 0.8, 560, 470, 1.25]]);
    return (
      <g>
        <Paint />
        <Set id="wedding" v={v}>
          {BULBS.map(([x, y], i) => {
            const a = wd(2, 'every') + i * 0.09,
              q = pr(t, a, a + 1.6, ei),
              unscrew = pr(t, a - 0.3, a, lin);
            const bx = mix(x, -260 - i * 30, q),
              by = mix(y, 700 + Math.sin(i) * 60, q) - Math.sin(q * Math.PI) * 220;
            return (
              <g key={i} transform={`translate(${bx} ${by}) rotate(${unscrew * 360 + q * 200}) scale(1.7)`}>
                <Glow x={0} y={10} r={44} c="#ff5a6e" o={0.8} />
                <rect x={-7} y={-14} width={14} height={12} rx={2} fill="url(#pSteel)" stroke={INK} strokeWidth={2} />
                <path d="M-12 0Q-14 26 0 30Q14 26 12 0Z" fill="#ff3a5a" stroke={INK} strokeWidth={2.5} />
                <ellipse cx={-4} cy={10} rx={3} ry={6} fill="#fff" opacity={0.7} />
              </g>
            );
          })}
        </Set>
        <Wash c="#ff6b9a" o={0.25} />
        <Pop t={t} a={wd(2, 'wedding') - 0.1} x={1320} y={160} s={80} c="#fff4c0" edge="#8a1030" r={4}>
          sorry, sorry!
        </Pop>
      </g>
    );
  }
  // shot 1 and 3: the fair, one red light, then two
  const two = wd(2, 'second') - 0.2;
  const v = knock(fly(t, [[L(2) - 0.4, 820, 640, 1.2], [sw, 860, 620, 1.12], [pink + 0.6, 980, 560, 1.04], [bell, 1000, 560, 1.04], [so, 860, 640, 1.08], [wed, 900, 640, 1.06]]), t, two + 0.35, 12);
  const lit = t < sw ? 0 : 1,
    wash = pr(t, pink, pink + 0.7);
  const drop = pr(t, two, two + 0.35, ei);
  const l1: P = lampLens(760, 1000, 0.9, -10),
    l2: P = lampLens(360, 1010 - (1 - drop) * 900, 0.8, -14);
  return (
    <g>
      <Paint />
      <Set id="fair" v={v}>
        <Beam a={l1} b={[2300, 260]} w0={60} w1={400} c="#ff6d8e" o={lit} id="b2a" t={t} />
        {t > two && <Beam a={l2} b={[2300, 160]} w0={54} w1={400} c="#ff6d8e" o={drop >= 1 ? 1 : 0} id="b2b" t={t} />}
        <StageLamp t={t} x={760} y={1000} s={0.9} aim={-10} on={lit} mood={lit ? 'smug' : 'proud'} />
        {t > two && <StageLamp t={t} x={360} y={1010 - (1 - drop) * 900} s={0.8} aim={-14} on={drop >= 1 ? 1 : 0} mood={drop >= 1 ? 'smug' : 'shock'} seed={2} />}
        {t > two + 0.35 && t < two + 1.2 && <Poof t={t} a={two + 0.35} x={360} y={1000} r={120} c="#fff4e0" />}
        <Who t={t} id="malhotra_point" x={1320} y={1040} gh={640} mood={t > pink ? 'happy2' : 'calm'} lx={0.6} />
      </Set>
      <Wash c="#ff6b9a" o={wash * 0.75} />
      <Flash t={t} a={sw} c="#ffc0d0" />
      <Bokeh t={t} n={8} c="#ff9ab8" o={0.2 * wash} />
    </g>
  );
};

/* 3  His daughter Anya, sixteen, takes out a violet keyring torch the size of a lipstick. Ding. At once. Mr Malhotra looks at his lights. His lights look at the floor. */
const S3: React.FC<T> = ({t}) => {
  const ding = wd(3, 'Ding') - 0.05,
    looks = wd(3, 'Mr') - 0.2;
  if (t < looks) {
    const AX = 500,
      AY = 1080,
      GH = 900;
    const walk = pr(t, L(3) - 0.3, wd(3, 'Anya') + 0.3, eo);
    const ax = mix(-200, AX, walk);
    const hand = at('anya_torch', ax, AY, GH, HAND.torch[0], HAND.torch[1]);
    const tx = hand[0] + 26,
      ty = hand[1] - 2,
      ta = -6,
      show = pr(t, wd(3, 'takes'), wd(3, 'takes') + 0.4, back);
    const lens = torchLens(tx, ty, 0.95, ta);
    const RX = 1180,
      RY = 712,
      RS = 0.9,
      win = rigPt(RX, RY, RS, RIG.win);
    const lit = t > ding ? 1 : 0;
    const v = knock(fly(t, [[L(3) - 0.4, 820, 600, 1.2], [wd(3, 'torch'), 700, 520, 1.5], [wd(3, 'lipstick') + 0.3, 720, 520, 1.55], [ding, 920, 560, 1.12], [looks, 960, 560, 1.08]]), t, ding, 10);
    return (
      <g>
        <Paint />
        <Set
          id="stall"
          v={v}
          front={STALL_FRONT}
          over={
            <g>
              <Rig t={t} x={RX} y={RY} s={RS} needle={lit ? 0.82 : 0} ring={lit} hit={lit} hitC="#b47aff" flow={lit} />
              <Who t={t} id="anya_torch" x={ax} y={AY} gh={GH} mood={t > ding ? 'happy' : 'calm'} lx={0.6} />
              {lit > 0 && <Beam a={lens} b={win} w0={5} w1={60} c="#b47aff" o={1} id="b3" t={t} />}
              {show > 0 && <Torch t={t} x={tx} y={ty} s={0.95 * show} a={ta} on={lit} />}
              {t > wd(3, 'lipstick') - 0.2 && t < ding && <Lipstick x={tx} y={ty - 70} s={popIn(t, wd(3, 'lipstick') - 0.2) * 0.95} a={ta} />}
            </g>
          }
        />
        <Pop t={t} a={ding} b={looks} x={1360} y={180} s={130} c="#e9d6ff" edge="#3a0c8a" r={-4}>
          DING!
        </Pop>
        <Pop t={t} a={wd(3, 'once')} b={looks} x={1400} y={340} s={74} c="#ffffff" edge={NAVY} r={3}>
          at once
        </Pop>
        <Flash t={t} a={ding} c="#e6d4ff" />
      </g>
    );
  }
  // shot 3: the father looks at his lights; his lights look at the floor
  const fl = wd(3, 'floor') - 0.35,
    droop = pr(t, fl, fl + 0.7, back),
    turn = t > wd(3, 'looks');
  const v = fly(t, [[looks, 1080, 600, 1.15], [wd(3, 'lights', 2), 900, 560, 1.22], [LE(3) + 0.7, 760, 600, 1.3]]);
  return (
    <g>
      <Paint />
      <Set id="fair" v={v}>
        {[[420, 1000, 0.95, 0], [820, 1020, 0.85, 1.3]].map(([x, y, s, sd], i) => (
          <StageLamp key={i} t={t} x={x} y={y} s={s} aim={mix(-12, 58, droop) + sn(t, 3, i * 0.4) * 2} on={0.35} mood={droop > 0.2 ? 'shame' : 'calm'} seed={sd} />
        ))}
        <Who t={t} id={turn ? 'malhotra_slump' : 'malhotra_point'} x={1340} y={1050} gh={760} mood={turn ? 'worry' : 'shock'} lx={-0.8} ly={droop * 0.6} flip={!turn} />
      </Set>
      <Wash c="#ff6b9a" o={0.3} />
    </g>
  );
};

/* 4  Then Anya dims it to a glimmer. The needle drops, but the bell still rings, at once. Her father turns his red up to full. Silence. How does the smallest light beat the biggest? */
const S4: React.FC<T> = ({t}) => {
  const her = wd(4, 'Her') - 0.15,
    how = wd(4, 'How') - 0.2;
  if (t < her) {
    const dim = pr(t, wd(4, 'glimmer') - 0.3, wd(4, 'glimmer') + 0.3),
      nd = mix(0.82, 0.22, pr(t, wd(4, 'drops') - 0.2, wd(4, 'drops') + 0.4, back));
    const v = fly(t, [[L(4) - 0.4, 600, 500, 1.3], [wd(4, 'needle'), 1020, 460, 1.45], [wd(4, 'bell'), 1240, 420, 1.4], [her, 1200, 440, 1.36]]);
    const tl = torchLens(300, 480, 2.6, 0),
      win = rigPt(880, 700, 1.25, RIG.win);
    return (
      <g>
        <Paint />
        <Set id="stall" v={{cx: 960, cy: 420, z: 1.45}} d={1} />
        <rect width={1920} height={1080} fill="#fff4e6" opacity={0.25} />
        <In v={v}>
          <Counter x0={-200} x1={2100} y={700} />
          <Rig t={t} x={880} y={700} s={1.25} needle={nd} ring={1} hit={mix(1, 0.3, dim)} hitC="#b47aff" flow={mix(1, 0.35, dim)} />
          <Beam a={tl} b={win} w0={mix(18, 3, dim)} w1={mix(70, 14, dim)} c="#b47aff" o={mix(1, 0.4, dim)} id="b4" t={t} />
          <Torch t={t} x={300} y={480} s={2.6} on={mix(1, 0.35, dim)} />
        </In>
        <Pop t={t} a={wd(4, 'glimmer')} b={wd(4, 'needle')} x={460} y={240} s={66} c="#efe2ff" edge="#3a0c8a">
          dimmer
        </Pop>
        <Pop t={t} a={wd(4, 'drops')} b={her} x={1500} y={170} s={60} c="#ffffff" edge={NAVY}>
          fewer electrons
        </Pop>
        <Pop t={t} a={wd(4, 'once')} b={her} x={1500} y={290} s={60} c="#efe2ff" edge="#3a0c8a" r={2}>
          still at once
        </Pop>
      </g>
    );
  }
  if (t < how) {
    // the red goes up to full: silence
    const full = pr(t, wd(4, 'turns'), wd(4, 'full') + 0.2, eio);
    const v = fly(t, [[her, 820, 560, 1.06], [wd(4, 'Silence'), 900, 540, 1.14], [how, 920, 530, 1.16]]);
    const tum = pr(t, wd(4, 'Silence') - 0.1, how + 0.3, lin);
    return (
      <g>
        <Paint />
        <Set id="stall" v={{cx: 960, cy: 420, z: 1.3}} />
        <In v={v}>
          <Counter x0={-200} x1={2100} y={760} />
          <Beam a={[-100, 380]} b={[1200, 600]} w0={160} w1={420} c="#ff5a7a" o={0.4 + 0.6 * full} id="b4b" t={t} />
          <Rig t={t} x={1060} y={760} s={1} hit={0.4 + 0.6 * full} hitC="#ff4a6a" />
          {/* the dial on the red light, up to full */}
          <g transform="translate(360 560)">
            <circle r={150} fill="url(#pLacquer)" stroke={INK} strokeWidth={8} />
            {[...Array(11)].map((_, i) => {
              const g = ((-135 + i * 27) * Math.PI) / 180;
              return <path key={i} d={`M${Math.sin(g) * 118} ${-Math.cos(g) * 118}L${Math.sin(g) * 136} ${-Math.cos(g) * 136}`} stroke={i > 8 ? '#ff5a7a' : '#fff'} strokeWidth={6} strokeLinecap="round" />;
            })}
            <g transform={`rotate(${mix(-135, 135, full)})`}>
              <circle r={96} fill="url(#pLamp)" stroke={INK} strokeWidth={6} />
              <rect x={-9} y={-96} width={18} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
            </g>
            <Txt x={0} y={215} s={50} c="#fff">
              {full > 0.95 ? 'FULL' : ''}
            </Txt>
          </g>
          {/* a ball of dust rolls across the silent counter */}
          {tum > 0 && (
            <g transform={`translate(${mix(1900, 600, tum)} ${742 - Math.abs(Math.sin(tum * 18)) * 30}) rotate(${-tum * 900})`}>
              <circle r={34} fill="#e8d8c0" stroke="#a08868" strokeWidth={4} strokeDasharray="6 5" />
              <path d="M-20 -10Q0 -30 20 -6M-16 12Q4 -6 22 14" stroke="#a08868" strokeWidth={3} fill="none" />
            </g>
          )}
        </In>
        <Wash c="#ff6b9a" o={0.35 + 0.4 * full} />
        <Pop t={t} a={wd(4, 'Silence')} b={how} x={1360} y={190} s={90} c="#ffffff" edge={NAVY} r={-3}>
          silence
        </Pop>
      </g>
    );
  }
  // the question: a see-saw on the counter, and the tiny torch wins
  const tip = pr(t, wd(4, 'beat') - 0.2, wd(4, 'beat') + 0.6, back),
    ang = mix(0, 12, tip) + sn(t, 1.3) * 0.6;
  const v = fly(t, [[how, 960, 560, 1.25], [LE(4) + 0.7, 960, 540, 1.08]]);
  const g = (ang * Math.PI) / 180;
  return (
    <g>
      <Paint />
      <Set id="fair" v={{cx: v.cx, cy: v.cy, z: 1.1}} />
      <rect width={1920} height={1080} fill="#fff0e0" opacity={0.2} />
      <In v={v}>
        <path d="M900 1000L960 880L1020 1000Z" fill="url(#pBrass)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <g transform={`rotate(${ang} 960 880)`}>
          <rect x={300} y={860} width={1320} height={30} rx={12} fill="url(#pWood)" stroke={INK} strokeWidth={6} />
          <g transform="translate(470 860)">
            <StageLamp t={t} x={0} y={0} s={0.62} aim={-8 + tip * -12} on={0.7} mood={tip > 0.3 ? 'shock' : 'smug'} />
          </g>
          <Torch t={t} x={1500} y={838} s={1.4} a={-8} on={1} />
        </g>
        <Glow x={1500 + 0 * g} y={838} r={120} c="#b47aff" o={0.5} />
      </In>
      <Pop t={t} a={wd(4, 'smallest')} x={960} y={190} s={150} c="#ffffff" edge={NAVY}>
        HOW?
      </Pop>
      <Bokeh t={t} n={8} o={0.2} />
    </g>
  );
};


/* ---- pieces for the history and the idea ---- */
/** the lab's bench: a plate of metal on a brass stand; x, y = foot of the stand */
const PlateStand: React.FC<{t: number; x: number; y: number; s?: number; wob?: number}> = ({t, x, y, s = 1, wob = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={90} ry={12} fill="#3a1408" opacity={0.3} />
    <rect x={-70} y={-20} width={140} height={22} rx={8} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
    <rect x={-8} y={-150} width={16} height={134} fill="url(#pBrassH)" stroke={INK} strokeWidth={4} />
    <g transform={`rotate(${wob * Math.sin(t * 30) * 6} 0 -150)`}>
      <rect x={-22} y={-330} width={44} height={190} rx={6} fill="url(#pK)" stroke={INK} strokeWidth={5} />
      <path d="M-12 -318V-160" stroke="#fff" strokeWidth={7} opacity={0.7} />
    </g>
  </g>
);
/** an old brass lamp with a lens; x, y = foot; light leaves at x + 120 s, y - 170 s */
const OldLamp: React.FC<{t: number; x: number; y: number; s?: number; on?: number; c?: string}> = ({t, x, y, s = 1, on = 1, c = '#fff1b8'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={80} ry={10} fill="#3a1408" opacity={0.3} />
    <path d="M-60 0L-40 -40H40L60 0Z" fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
    <rect x={-10} y={-130} width={20} height={92} fill="url(#pBrassH)" stroke={INK} strokeWidth={4} />
    <rect x={-70} y={-230} width={170} height={110} rx={30} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
    <ellipse cx={104} cy={-175} rx={18} ry={52} fill={on > 0.1 ? '#fffbe8' : '#9cc6d8'} stroke={INK} strokeWidth={5} />
    <path d="M-40 -270V-232M0 -280V-232M40 -270V-232" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    {on > 0.1 && <Glow x={110} y={-175} r={110 + 6 * sn(t, 0.5)} c={c} o={on} />}
  </g>
);
/** a little clock face that reads a tiny time */
const Clock: React.FC<{t: number; x: number; y: number; s?: number; spin?: number}> = ({t, x, y, s = 1, spin = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <circle r={70} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
    <circle r={56} fill="#fffaf0" stroke={INK} strokeWidth={3} />
    {[...Array(12)].map((_, i) => (
      <path key={i} d="M0 -48V-40" stroke={INK} strokeWidth={4} transform={`rotate(${i * 30})`} />
    ))}
    <path d="M0 0V-30" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path d="M0 0V-44" stroke="#c4122e" strokeWidth={4} strokeLinecap="round" transform={`rotate(${spin})`} />
    <rect x={-14} y={-92} width={28} height={20} rx={5} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
  </g>
);
/** an old crumpled paper ball */
const Crumple: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 30, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 30})`}>
    <path d="M-28 -6L-18 -26L4 -30L24 -18L30 4L18 26L-6 30L-26 18Z" fill="#fffaf0" stroke="#8a7a5a" strokeWidth={3} strokeLinejoin="round" />
    <path d="M-16 -10L2 -2L20 -14M-10 14L4 -2L12 20" stroke="#c8b890" strokeWidth={3} fill="none" />
  </g>
);
/** the spectrum of visible light as a ribbon from red (x0) to violet (x1) */
const Spectrum: React.FC<{t: number; x0: number; x1: number; y: number; h?: number; show?: number; id: string}> = ({t, x0, x1, y, h = 150, show = 1, id}) => (
  <g strokeLinejoin="round">
    <defs>
      <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
        {['#ff2a3a', '#ff8a1a', '#ffe02a', '#3ad06a', '#2a9aff', '#3a4aff', '#8a3dff'].map((c, i) => (
          <stop key={i} offset={i / 6} stopColor={c} />
        ))}
      </linearGradient>
      <clipPath id={id + 'c'}>
        <rect x={x0} y={y - h / 2 - 20} width={(x1 - x0) * show} height={h + 40} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${id}c)`}>
      <rect x={x0 + 10} y={y - h / 2 + 14} width={x1 - x0} height={h} rx={h / 2} fill="#3a1408" opacity={0.2} />
      <rect x={x0} y={y - h / 2} width={x1 - x0} height={h} rx={h / 2} fill={`url(#${id})`} stroke={INK} strokeWidth={6} />
      <path d={chirpPath(x0 + 50, x1 - 50, y, h * 0.3, 340, 190, -t * 6)} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
      <rect x={x0 + 30} y={y - h / 2 + 12} width={x1 - x0 - 60} height={14} rx={7} fill="#fff" opacity={0.4} />
    </g>
  </g>
);

/* 5  Over a century ago, scientists hit the same wall. Light knocks electrons out of metal, the photoelectric effect. And they were sure light was a wave, like the sea. A bigger wave hits harder. */
const S5: React.FC<T> = ({t}) => {
  const light = wd(5, 'Light') - 0.2,
    and = wd(5, 'And') - 0.1,
    big = wd(5, 'bigger') - 0.1;
  const year = Math.round(mix(2026, 1887, pr(t, L(5) - 0.2, wd(5, 'ago') + 0.3, eio)));
  if (t < light) {
    // the old lab: the year runs back, and paper after paper misses the bin
    const v = fly(t, [[L(5) - 0.4, 900, 470, 1.32], [wd(5, 'scientists'), 980, 520, 1.15], [light, 1040, 540, 1.12]]);
    return (
      <g>
        <Paint />
        <Set id="lab" v={v}>
          <Calendar x={560} y={210} s={1.05} year={year} flip={t < wd(5, 'ago') + 0.3 ? (t * 6) % 1 : 0} />
          <OldLamp t={t} x={860} y={775} s={1.05} on={1} c="#ffb0c0" />
          <PlateStand t={t} x={1280} y={777} s={1.05} />
          {/* a wastepaper basket filling with failures */}
          <g transform="translate(1520 1000)">
            <path d="M-80 -150H80L60 0H-60Z" fill="url(#pWood)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = wd(5, 'scientists') + i * 0.32,
                q = pr(t, a, a + 0.55, lin);
              if (q <= 0) return null;
              const miss = i % 2 === 0;
              const [x, y] = arc([-560, -520], miss ? [120 + i * 18, -10] : [0, -150], q, 200);
              return <Crumple key={i} x={x} y={y} r={28} a={q * 400 + i * 50} />;
            })}
          </g>
        </Set>
        <Pop t={t} a={wd(5, 'wall') - 0.1} b={light} x={1250} y={200} s={84} c="#ffffff" edge={NAVY} r={-3}>
          stuck!
        </Pop>
        <Motes t={t} n={30} c="#fff4d0" r={4} />
      </g>
    );
  }
  // close on the bench: light knocks electrons out; then the light is drawn as waves of the sea
  const wav = pr(t, wd(5, 'wave') - 0.3, wd(5, 'wave') + 0.6),
    amp = mix(26, 80, pr(t, big, big + 0.5, back)),
    smack = wd(5, 'hits');
  const v = knock(fly(t, [[light, 1060, 600, 1.6], [and, 1100, 600, 1.55], [big, 1100, 610, 1.45], [LE(5) + 1, 1120, 610, 1.5]]), t, smack, 14);
  const LX = 860 + 110 * 1.05,
    LY = 775 - 175 * 1.05,
    PX = 1280;
  const pops = [0, 1, 2, 3, 4, 5];
  return (
    <g>
      <Paint />
      <Set id="lab" v={v}>
        <rect x={-100} y={-60} width={2200} height={1200} fill="#fff6e0" opacity={0.15} />
        <OldLamp t={t} x={860} y={775} s={1.05} on={1} />
        <Beam a={[LX, LY]} b={[PX - 20, LY]} w0={44} w1={90} c="#fff1b8" o={1 - wav} id="b5" t={t} />
        {wav > 0 && (
          <g opacity={wav}>
            {[0, 1, 2].map((k) => (
              <path key={k} d={wavePath(LX + 10, PX - 20, LY + 20 - k * 14, amp * (1 - k * 0.25), 120, t * 260 + k * 30)} stroke={k ? '#9fdcff' : '#2a8ad8'} strokeWidth={k ? 6 : 14} fill="none" strokeLinecap="round" opacity={k ? 0.7 : 1} />
            ))}
            {[...Array(5)].map((_, i) => {
              const q = ((t * 260) / 120 + i) % 1;
              return <circle key={i} cx={LX + 60 + i * 52} cy={LY + 20 - amp - 6} r={8 * q} fill="#fff" opacity={1 - q} />;
            })}
          </g>
        )}
        <PlateStand t={t} x={PX} y={777} s={1.05} wob={t > smack && t < smack + 0.8 ? 1 - (t - smack) / 0.8 : 0} />
        {pops.map((i) => {
          const a = wd(5, 'electrons') + i * 0.35,
            q = pr(t, a, a + 1.1, eo);
          if (q <= 0 || q >= 1 || t > and + 1) return null;
          return <Elec key={i} t={t} x={PX + 30 + q * (220 + i * 30)} y={LY + (i - 2.5) * 44 - Math.sin(q * Math.PI) * 70 + q * 90} r={26} joy />;
        })}
      </Set>
      <Pop t={t} a={wd(5, 'photoelectric') - 0.1} b={and + 0.2} x={1000} y={170} s={78} c="#ffffff" edge={NAVY} r={-2}>
        the photoelectric effect
      </Pop>
      <Note o={wav}>waves not to scale</Note>
      <Pop t={t} a={wd(5, 'sea') - 0.2} b={big} x={720} y={200} s={70} c="#d8f2ff" edge="#0e3a6c" r={-3}>
        light = a wave?
      </Pop>
      <Pop t={t} a={smack} x={1280} y={200} s={84} c="#ffffff" edge="#0e3a6c" r={4}>
        harder!
      </Pop>
      <Motes t={t} n={26} c="#fff4d0" r={4} />
    </g>
  );
};

/* 6  So any colour, bright enough, should free electrons, and dim light should just take longer. Wrong, twice. Red has the lowest frequency you can see. Violet, the highest. */
const S6: React.FC<T> = ({t}) => {
  const red = wd(6, 'Red') + 0.1;
  if (t < red) {
    const v = fly(t, [[L(6) - 0.4, 760, 560, 1.15], [wd(6, 'dim') - 0.2, 1120, 560, 1.15], [wd(6, 'Wrong') - 0.2, 960, 560, 1.06], [red, 960, 560, 1.1]]);
    const c1 = popIn(t, wd(6, 'any') - 0.1),
      c2 = popIn(t, wd(6, 'dim') - 0.1);
    const wait = pr(t, wd(6, 'dim'), wd(6, 'longer') + 0.4, lin);
    return (
      <g>
        <Paint />
        <Set id="lab" v={{cx: 960, cy: 540, z: 1.12}} />
        <rect width={1920} height={1080} fill="#fff8ea" opacity={0.35} />
        <In v={v}>
          <Card x={620} y={540} w={560} h={600} s={c1} r={-3}>
            <path d={wavePath(-210, 210, -110, 70, 170, t * 300)} stroke="#ff3a5a" strokeWidth={16} fill="none" strokeLinecap="round" />
            <path d={wavePath(-210, 210, -110, 70, 170, t * 300)} stroke="#ffd0d8" strokeWidth={5} fill="none" strokeLinecap="round" />
            {[0, 1, 2].map((i) => (
              <Elec key={i} t={t} x={-60 + i * 60} y={40 - Math.abs(sn(t, 0.5, i / 3)) * 30} r={22} joy />
            ))}
            <Txt x={0} y={170} s={56} c={INK}>
              ANY COLOUR
            </Txt>
            <Txt x={0} y={230} s={38} c="#8a5a2a">
              if bright enough
            </Txt>
          </Card>
          <Card x={1300} y={540} w={560} h={600} s={c2} r={3}>
            <path d={wavePath(-210, 210, -110, 24, 170, t * 300)} stroke="#c9a2ff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
            <Clock t={t} x={0} y={50} s={1.1} spin={wait * 1440} />
            <Txt x={0} y={190} s={56} c={INK}>
              DIM: WAIT
            </Txt>
          </Card>
          <Stamp t={t} a={wd(6, 'Wrong')} x={620} y={560} s={1.1}>
            WRONG
          </Stamp>
          <Stamp t={t} a={wd(6, 'twice')} x={1300} y={560} s={1.1} r={10}>
            WRONG
          </Stamp>
        </In>
        <Flash t={t} a={wd(6, 'Wrong')} c="#ffe0e0" />
      </g>
    );
  }
  // the colours of light, red to violet: the waves squeeze tighter
  const sh = pr(t, red - 0.3, wd(6, 'Violet') + 0.2, eio);
  const v = fly(t, [[red, 940, 580, 1.08], [wd(6, 'Violet') + 0.1, 980, 580, 1.12], [LE(6) + 0.8, 980, 570, 1.14]]);
  return (
    <g>
      <Paint />
      <Set id="lab" v={{cx: v.cx * 0.6 + 384, cy: 540, z: 1.3}} />
      <rect width={1920} height={1080} fill="#fff8ea" opacity={0.4} />
      <In v={v}>
        <Spectrum t={t} x0={200} x1={1720} y={560} h={170} show={sh} id="sp6" />
        {t > wd(6, 'lowest') - 0.2 && (
          <g transform={`translate(560 800) scale(${popIn(t, wd(6, 'lowest') - 0.2)})`}>
            <rect x={-200} y={-50} width={400} height={100} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
            <Txt x={0} y={16} s={44} c="#d4162e">
              lowest frequency
            </Txt>
          </g>
        )}
        {t > wd(6, 'highest') - 0.2 && (
          <g transform={`translate(1380 800) scale(${popIn(t, wd(6, 'highest') - 0.2)})`}>
            <rect x={-130} y={-50} width={260} height={100} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
            <Txt x={0} y={16} s={44} c={VIO}>
              highest
            </Txt>
          </g>
        )}
        <Txt x={360} y={420} s={70} c="#d4162e" o={pr(t, red - 0.3, red)}>
          RED
        </Txt>
        <Txt x={1560} y={420} s={70} c={VIO} o={pr(t, wd(6, 'Violet') - 0.2, wd(6, 'Violet') + 0.2)}>
          VIOLET
        </Txt>
      </In>
      <Motes t={t} n={22} c="#fff4d0" r={4} />
    </g>
  );
};

/* 7  Every metal has a threshold frequency. Below it, nothing comes out, however bright. Above it, they leave within a billionth of a second, however dim. Why? In nineteen oh five, Albert Einstein said light comes in packets of energy. Photons. */
const S7: React.FC<T> = ({t}) => {
  const ein = wd(7, 'In') - 0.15;
  if (t < ein) {
    const below = wd(7, 'Below') - 0.1,
      above = wd(7, 'Above') - 0.1;
    const v = fly(t, [[L(7) - 0.4, 960, 420, 1.0], [below, 620, 560, 1.2], [above - 0.3, 640, 560, 1.22], [above + 0.3, 1300, 560, 1.22], [ein, 1340, 560, 1.26]]);
    const bright = pr(t, wd(7, 'bright') - 0.4, wd(7, 'bright') + 0.2);
    const leap = wd(7, 'leave') - 0.05,
      q = pr(t, leap, leap + 0.9, eo);
    return (
      <g>
        <Paint />
        <Set id="inside" v={{cx: v.cx * 0.5 + 480, cy: v.cy * 0.3 + 380, z: 1.05 + (v.z - 1) * 0.5}} d={1} />
        <In v={v}>
          {/* the threshold: a gate across the spectrum */}
          <Spectrum t={t} x0={240} x1={1680} y={250} h={110} id="sp7" />
          <g transform="translate(1000 250)">
            <rect x={-10} y={-110} width={20} height={220} rx={8} fill="url(#pBrassH)" stroke={INK} strokeWidth={5} />
            <circle cy={-118} r={18} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
          </g>
          <g transform={`translate(1000 410) scale(${popIn(t, wd(7, 'threshold') - 0.1)})`}>
            <rect x={-240} y={-48} width={480} height={96} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
            <Txt x={0} y={16} s={42} c={INK}>
              threshold frequency
            </Txt>
          </g>
          {/* below: huge red waves, nothing comes out */}
          <g opacity={pr(t, below - 0.3, below + 0.2)}>
            {[0, 1].map((k) => (
              <path key={k} d={wavePath(100, 860, 520 + k * 26, mix(40, 110, bright) * (1 - k * 0.3), 300, t * 400 + k * 60)} stroke={k ? '#ffc0cc' : '#ff3a5a'} strokeWidth={k ? 8 : mix(16, 34, bright)} fill="none" strokeLinecap="round" />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <Elec key={i} t={t} x={320 + i * 150} y={760 + Math.sin(t * 24 + i) * 4 * bright} r={24} />
            ))}
            <Txt x={480} y={900} s={54} c="#d4162e">
              nothing
            </Txt>
          </g>
          {/* above: a faint violet wisp, and one electron leaves at once */}
          <g opacity={pr(t, above - 0.3, above + 0.2)}>
            <path d={wavePath(1080, 1700, 560, 18, 140, t * 400)} stroke="#b47aff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
            {[0, 1, 2].map((i) => (
              <Elec key={i} t={t} x={1240 + i * 150 + (i === 1 ? q * 700 : 0)} y={760 - (i === 1 ? q * 820 : 0)} r={24} joy={i === 1 && q > 0} />
            ))}
            {t > leap && <Clock t={t} x={1180} y={600} s={0.7} spin={(t - leap) * 30} />}
            {t > leap && (
              <g transform={`translate(1520 900) scale(${popIn(t, wd(7, 'billionth') - 0.1)})`}>
                <rect x={-260} y={-46} width={520} height={92} rx={24} fill="#fffaf0" stroke={INK} strokeWidth={5} />
                <Txt x={0} y={16} s={44} c={VIO}>
                  0.000000001 s
                </Txt>
              </g>
            )}
          </g>
        </In>
        <Pop t={t} a={wd(7, 'Why')} b={ein} x={960} y={540} s={140} c="#ffffff" edge={NAVY}>
          WHY?
        </Pop>
      </g>
    );
  }
  // 1905: a desk in a patent office; the lamp's light breaks into packets
  const pk = wd(7, 'packets') - 0.2;
  const v = fly(t, [[ein, 700, 560, 1.12], [wd(7, 'Einstein'), 1150, 600, 1.3], [pk, 1380, 640, 1.42], [LE(7) + 1, 1420, 650, 1.48]]);
  const LX = 1368,
    LY = 600;
  return (
    <g>
      <Paint />
      <Set id="office" v={v}>
        <Glow x={LX} y={LY - 30} r={220 + 10 * sn(t, 0.6)} c="#e8d0ff" o={0.8} />
        {/* the year, on the paper on the desk */}
        <g transform="translate(1680 770) rotate(-6)">
          <Txt x={0} y={0} s={46} c="#2a3a6a" o={pr(t, wd(7, 'nineteen'), wd(7, 'five') + 0.3)}>
            1905
          </Txt>
        </g>
        {/* the light leaves the lamp as a stream of separate packets */}
        {t > pk &&
          [...Array(9)].map((_, i) => {
            const q = ((t - pk) * 0.7 + i / 9) % 1,
              born = pk + i * 0.12;
            if (t < born) return null;
            return <Photon key={i} t={t} x={mix(LX + 30, 1720, q)} y={mix(LY + 10, 760, q) - Math.sin(q * Math.PI) * 120} r={24} c={i % 2 ? '#b47aff' : '#ffd23a'} o={Math.min(1, Math.sin(q * Math.PI) * 3)} seed={i} />;
          })}
        {/* the inkwell rattles as the packets land */}
        <g transform={`translate(1462 752) rotate(${t > pk ? Math.sin(t * 40) * 3 : 0})`}>
          <ellipse cx={0} cy={0} rx={30} ry={10} fill="#3a1408" opacity={0} />
        </g>
      </Set>
      <Pop t={t} a={wd(7, 'nineteen')} b={pk - 0.1} x={560} y={200} s={110} c="#fff4c0" edge="#5a2a08" r={-4}>
        1905
      </Pop>
      <Pop t={t} a={wd(7, 'packets')} b={wd(7, 'Photons') - 0.1} x={760} y={220} s={74} c="#ffffff" edge={NAVY} r={-3}>
        packets of energy
      </Pop>
      <Pop t={t} a={wd(7, 'Photons')} x={760} y={220} s={120} c="#fff4c0" edge="#5a1aa8" r={-3}>
        PHOTONS
      </Pop>
      <Motes t={t} n={30} c="#fff4d0" r={4} />
    </g>
  );
};

/* ---- the coconut shy ---- */
const NUT_R = 58;
const nutY = (i: number) => POSTS[i][1] - NUT_R + 9;
/** the seven coconuts; down(i) = 0..1 how far coconut i has flown off; wob(i) = how hard it wobbles */
const Nuts: React.FC<{t: number; show?: (i: number) => number; tag?: (i: number) => number; down?: (i: number) => number; wob?: (i: number) => number; feel?: (i: number) => any; grip?: number}> = ({t, show, tag, down, wob, feel, grip = 0}) => (
  <g>
    {POSTS.map(([x], i) => {
      const s = show ? show(i) : 1;
      if (s <= 0) return null;
      const d = down ? down(i) : 0,
        w = wob ? wob(i) : 0;
      const nx = x + d * (260 + i * 20),
        ny = nutY(i) - Math.sin(d * Math.PI * 0.8) * 260 + d * d * 500;
      return (
        <Coconut
          key={i}
          t={t}
          x={nx}
          y={ny - (s < 1 ? (1 - s) * 80 : 0)}
          r={NUT_R * Math.min(1, s)}
          a={w * Math.sin(t * 26 + i) * 9 + d * 540}
          feel={feel ? feel(i) : d > 0 ? 'fly' : w > 0.2 ? 'wobble' : 'calm'}
          seed={i}
          tag={tag ? tag(i) : 1}
          grip={d > 0 ? 0 : grip}
        />
      );
    })}
  </g>
);

/* 8  Picture a coconut shy. Every electron is a coconut on its stand. Each photon is one ball, for one coconut. So colour decides how hard it is thrown, and brightness only how many. */
const S8: React.FC<T> = ({t}) => {
  const so = wd(8, 'So') - 0.15;
  if (t < so) {
    const v = fly(t, [[L(8) - 0.4, 960, 560, 1.04], [wd(8, 'electron'), 860, 470, 1.3], [wd(8, 'Each') - 0.2, 900, 520, 1.12], [so, 980, 520, 1.1]]);
    const b = pr(t, wd(8, 'ball') - 0.2, wd(8, 'coconut', 3) + 0.2, lin),
      [bx, by] = arc([1700, 1000], [POSTS[3][0] + 30, nutY(3) + 10], b, 260);
    return (
      <g>
        <Paint />
        <Set id="shy" v={v}>
          <Nuts t={t} show={(i) => popIn(t, wd(8, 'coconut') + i * 0.1)} tag={(i) => popIn(t, wd(8, 'electron') + i * 0.08)} wob={(i) => (i === 3 && b >= 1 ? cl(1 - (t - wd(8, 'coconut', 3) - 0.2)) : 0)} />
          {t > wd(8, 'photon') - 0.2 && b < 1 && <Photon t={t} x={bx} y={by} r={36} c="#ffd23a" />}
          {t > wd(8, 'one') - 0.2 && (
            <g opacity={pr(t, wd(8, 'one') - 0.2, wd(8, 'one'))}>
              <path d={`M1700 1000Q1300 520 ${POSTS[3][0] + 30} ${nutY(3) + 10}`} stroke="#fff" strokeWidth={6} strokeDasharray="8 16" strokeDashoffset={-t * 50} fill="none" />
            </g>
          )}
        </Set>
        <Note o={pr(t, wd(8, 'electron'), wd(8, 'electron') + 0.4)}>a picture, not to scale</Note>
        <Pop t={t} a={wd(8, 'electron')} b={wd(8, 'Each') - 0.1} x={960} y={160} s={78} c="#e0f6ff" edge={NAVY} r={-2}>
          electron = coconut
        </Pop>
        <Pop t={t} a={wd(8, 'photon')} b={so} x={960} y={160} s={78} c="#fff4c0" edge="#7a4a08" r={2}>
          photon = one ball
        </Pop>
        <Bokeh t={t} n={7} o={0.2} />
      </g>
    );
  }
  // the two dials of the game: colour = how hard, brightness = how many
  const col = pr(t, wd(8, 'colour'), wd(8, 'hard') + 0.4),
    many = pr(t, wd(8, 'brightness'), wd(8, 'many') + 0.2);
  const v = fly(t, [[so, 960, 560, 1.12], [wd(8, 'brightness'), 1000, 560, 1.08], [LE(8) + 1, 1000, 560, 1.12]]);
  const hard = (t * mix(0.6, 1.8, col)) % 1;
  return (
    <g>
      <Paint />
      <Set id="shy" v={{cx: 960, cy: 520, z: 1.06}} />
      <rect width={1920} height={1080} fill="#fff4e0" opacity={0.35} />
      <In v={v}>
        <Card x={560} y={560} w={700} h={620} r={-2} s={popIn(t, so)}>
          <Txt x={0} y={-220} s={58} c={INK}>
            COLOUR
          </Txt>
          <Txt x={0} y={-166} s={40} c="#8a5a2a">
            how hard
          </Txt>
          {/* a ball flying, faster as the colour slides to violet */}
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M${-240 + hard * 420 - 40 - k * mix(10, 40, col)} ${-40 + k * 14 - 20}h${-mix(30, 160, col)}`} stroke={mixc('#ff6b8a', VIO, col)} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
          ))}
          <Ball x={-240 + hard * 420} y={-40} r={mix(22, 30, col)} kind={col > 0.5 ? 'cricket' : 'ping'} spin={t * 400} />
          <rect x={-260} y={140} width={520} height={34} rx={17} fill="url(#pSlide)" stroke={INK} strokeWidth={4} />
          <defs>
            <linearGradient id="pSlide" x1="0" x2="1">
              <stop offset="0" stopColor="#ff2a3a" />
              <stop offset=".5" stopColor="#3ad06a" />
              <stop offset="1" stopColor="#8a3dff" />
            </linearGradient>
          </defs>
          <circle cx={mix(-240, 240, col)} cy={157} r={30} fill="#fffaf0" stroke={INK} strokeWidth={5} />
        </Card>
        <Card x={1360} y={560} w={700} h={620} r={2} s={popIn(t, wd(8, 'brightness') - 0.2)}>
          <Txt x={0} y={-220} s={58} c={INK}>
            BRIGHTNESS
          </Txt>
          <Txt x={0} y={-166} s={40} c="#8a5a2a">
            how many
          </Txt>
          {[...Array(12)].map((_, i) => {
            const on = i < 1 + Math.round(many * 11),
              q = (t * 0.9 + rnd(i)) % 1;
            return on ? <Ball key={i} x={-250 + q * 500} y={-60 + (i % 4) * 40 - Math.sin(q * Math.PI) * 30} r={20} kind="ping" spin={t * 300} /> : null;
          })}
          <rect x={-260} y={140} width={520} height={34} rx={17} fill="#3a3848" stroke={INK} strokeWidth={4} />
          <rect x={-260} y={140} width={520 * mix(0.1, 1, many)} height={34} rx={17} fill="#ffe08a" stroke={INK} strokeWidth={4} />
        </Card>
      </In>
    </g>
  );
};

/* 9  Red throws ping pong balls. Billions a second. Every coconut is hit again and again. It wobbles, and settles. But a coconut cannot save up ping pong balls. */
const S9: React.FC<T> = ({t}) => {
  const but = wd(9, 'But') - 0.15;
  if (t < but) {
    const MX = 300,
      MY = 1090,
      GH = 860;
    const palm = at('malhotra_point', MX, MY, GH, HAND.point[0], HAND.point[1]);
    const go = wd(9, 'throws');
    const wob = (i: number) => (t < wd(9, 'hit') - 0.6 ? 0.25 : t < wd(9, 'settles') ? 1 : cl(1 - (t - wd(9, 'settles')) * 1.2));
    const v = fly(t, [[L(9) - 0.4, 820, 600, 1.12], [wd(9, 'Billions'), 900, 560, 1.06], [wd(9, 'wobbles'), 1100, 480, 1.3], [but, 1120, 470, 1.32]]);
    return (
      <g>
        <Paint />
        <Set id="shy" v={v}>
          <Nuts t={t} wob={wob} />
          {t > go &&
            [...Array(40)].map((_, i) => {
              const per = 0.7,
                q = ((t - go) / per + rnd(i)) % 1,
                k = Math.floor((t - go) / per + rnd(i)),
                target = POSTS[Math.floor(rnd(i * 3 + k) * 7)];
              const [bx, by] = q < 0.75 ? arc(palm, [target[0], target[1] - 60], q / 0.75, 140) : [target[0] + (q - 0.75) * 400 * (rnd(i) - 0.3), target[1] - 60 + (q - 0.75) * 1600];
              return <Ball key={i} x={bx} y={by} r={16} kind="ping" spin={t * 600 + i * 30} o={(t - go) * 3} />;
            })}
          <Who t={t} id="malhotra_point" x={MX} y={MY} gh={GH} mood={t > wd(9, 'settles') ? 'worry' : 'happy2'} lx={0.6} />
          <Glow x={palm[0] + 20} y={palm[1]} r={110} c="#ff7d9a" o={t > go ? 0.8 : 0} />
        </Set>
        <Wash c="#ff6b9a" o={0.3} />
        <Note>not to scale</Note>
        <Pop t={t} a={wd(9, 'Billions')} b={wd(9, 'wobbles') - 0.2} x={1200} y={170} s={84} c="#ffffff" edge="#8a1030" r={-3}>
          billions a second
        </Pop>
      </g>
    );
  }
  // close: one coconut, and nowhere to keep the balls
  const v = fly(t, [[but, 960, 520, 1.5], [LE(9) + 1, 960, 540, 1.62]]);
  return (
    <g>
      <Paint />
      <Set id="shy" v={{cx: 960, cy: 480, z: 1.5}} />
      <rect width={1920} height={1080} fill="#ffe8ee" opacity={0.25} />
      <In v={v}>
        <rect x={930} y={500} width={60} height={600} fill="url(#pWood)" stroke={INK} strokeWidth={5} />
        <rect x={880} y={480} width={160} height={34} rx={10} fill="url(#pWood)" stroke={INK} strokeWidth={5} />
        <Coconut t={t} x={960} y={420} r={64} feel={t > wd(9, 'save') ? 'shrug' : 'wobble'} a={Math.sin(t * 22) * 4} seed={3} />
        {[...Array(10)].map((_, i) => {
          const q = ((t - but) / 0.9 + rnd(i)) % 1;
          const [bx, by] = q < 0.5 ? arc([300, 600], [930, 410], q / 0.5, 80) : [930 - (q - 0.5) * 500, 410 + (q - 0.5) * (q - 0.5) * 2200];
          return <Ball key={i} x={bx} y={by} r={14} kind="ping" spin={t * 600} />;
        })}
        {/* a piggy bank with no slot */}
        <g transform={`translate(1260 470) scale(${popIn(t, wd(9, 'save') - 0.2)})`} strokeLinejoin="round">
          <ellipse cx={0} cy={0} rx={110} ry={80} fill="#ff9ab8" stroke={INK} strokeWidth={6} />
          <ellipse cx={104} cy={0} rx={26} ry={30} fill="#ffb8cc" stroke={INK} strokeWidth={5} />
          {[-50, 50].map((d) => (
            <rect key={d} x={d - 16} y={60} width={32} height={40} rx={8} fill="#ff9ab8" stroke={INK} strokeWidth={5} />
          ))}
          <circle cx={60} cy={-26} r={8} fill={INK} />
          <path d="M-30 -80h60" stroke="#ff9ab8" strokeWidth={4} />
          <Txt x={0} y={-104} s={40} c="#d4162e">
            no slot
          </Txt>
        </g>
      </In>
      <Pop t={t} a={wd(9, 'save') - 0.1} x={960} y={170} s={80} c="#ffffff" edge={NAVY} r={-2}>
        no saving up
      </Pop>
    </g>
  );
};

/* 10  Violet throws cricket balls. Far fewer, but one hit is enough. Dim the torch, and fewer coconuts fall. But each still falls the moment it is hit. */
const S10: React.FC<T> = ({t}) => {
  const dimA = wd(10, 'Dim') - 0.15;
  const AX = 1700,
    AY = 1090,
    GH = 860;
  const fist = at('anya_throw', AX, AY, GH, HAND.throw[0], HAND.throw[1], true);
  // when each ball is thrown, and which coconut it is for
  const throwsA: [number, number][] = [[wd(10, 'cricket') - 0.2, 6], [wd(10, 'one') - 0.35, 4], [wd(10, 'enough') - 0.3, 2]];
  const throwsB: [number, number][] = [[wd(10, 'fewer', 2) - 0.4, 5], [wd(10, 'falls') - 0.4, 1]];
  const all = [...throwsA, ...throwsB],
    FL = 0.4;
  const hitAt = (i: number) => {
    const k = all.find((q) => q[1] === i);
    return k ? k[0] + FL : 1e9;
  };
  const down = (i: number) => pr(t, hitAt(i), hitAt(i) + 1.1, lin);
  const v =
    t < dimA
      ? fly(t, [[L(10) - 0.4, 1100, 560, 1.12], [wd(10, 'hit'), 1000, 520, 1.16], [dimA, 960, 540, 1.1]])
      : fly(t, [[dimA, 1100, 540, 1.12], [wd(10, 'moment'), 1020, 520, 1.16], [LE(10) + 1, 1000, 520, 1.18]]);
  const slow = t > dimA;
  return (
    <g>
      <Paint />
      <Set id="shy" v={v}>
        <Nuts t={t} down={down} feel={(i) => (down(i) > 0 ? 'fly' : 'calm')} />
        {all.map(([a, i], k) => {
          const q = pr(t, a, a + FL, lin);
          if (q <= 0 || q >= 1) return null;
          const [bx, by] = arc(fist, [POSTS[i][0] + 40, nutY(i)], q, 60);
          return (
            <g key={k}>
              <path d={`M${bx + 30} ${by}h${mix(120, 60, slow ? 1 : 0)}`} stroke={VIO2} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
              <Ball x={bx} y={by} r={24} kind="cricket" spin={-t * 900} />
            </g>
          );
        })}
        {all.map(([a, i], k) => (t > a + FL && t < a + FL + 0.6 ? <Poof key={k} t={t} a={a + FL} x={POSTS[i][0]} y={nutY(i)} r={90} c="#efe2ff" /> : null))}
        <Who t={t} id={!slow || all.some(([a]) => t > a - 0.3 && t < a + 0.15) ? 'anya_throw' : 'anya_torch'} x={AX} y={AY} gh={GH} mood={t > wd(10, 'enough') ? 'happy' : 'calm'} flip lx={-0.7} />
        {slow && <Torch t={t} x={at('anya_torch', AX, AY, GH, HAND.torch[0], HAND.torch[1], true)[0] - 20} y={at('anya_torch', AX, AY, GH, HAND.torch[0], HAND.torch[1], true)[1]} s={0.8} a={186} on={0.35} />}
      </Set>
      <Note>not to scale</Note>
      <Pop t={t} a={wd(10, 'enough') - 0.1} b={dimA} x={760} y={170} s={84} c="#efe2ff" edge="#3a0c8a" r={-3}>
        one hit is enough
      </Pop>
      {slow && (
        <g transform={`translate(1000 170) scale(${popIn(t, wd(10, 'moment') - 0.1)})`}>
          <rect x={-250} y={-56} width={500} height={112} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={20} s={56} c={VIO}>
            no waiting
          </Txt>
        </g>
      )}
    </g>
  );
};

/* ---- the energy chart that lives in the world inside the metal: 1 eV = EV px, standing on GROUND ---- */
const EV = 140,
  GROUND = 900;
/** the grip of the metal: a glowing rail at height eV */
const Grip: React.FC<{t: number; x0: number; x1: number; ev: number; label?: string; o?: number}> = ({t, x0, x1, ev, label, o = 1}) => {
  const y = GROUND - ev * EV;
  return o <= 0 ? null : (
    <g opacity={o}>
      <rect x={x0} y={y - 9} width={x1 - x0} height={18} rx={9} fill="#3a3848" stroke={INK} strokeWidth={4} />
      <rect x={x0} y={y - 9} width={x1 - x0} height={18} rx={9} fill="#ffcf5a" opacity={0.4 + 0.2 * sn(t, 0.8)} />
      {[...Array(Math.floor((x1 - x0) / 70))].map((_, i) => (
        <path key={i} d={`M${x0 + 30 + i * 70} ${y + 9}v22`} stroke={INK} strokeWidth={4} opacity={0.4} />
      ))}
      {label && (
        <g>
          <rect x={x0 + 10} y={y + 22} width={label.length * 23 + 44} height={66} rx={18} fill="#fffaf0" stroke={INK} strokeWidth={4} />
          <Txt x={x0 + 32} y={y + 69} s={40} c={INK} anchor="start">
            {label}
          </Txt>
        </g>
      )}
    </g>
  );
};
/** h nu written with a drawn Greek nu and phi */
const Nu: React.FC<{x: number; y: number; s: number; c: string}> = ({x, y, s, c}) => (
  <path d={`M${x - s * 0.26} ${y - s * 0.52}L${x - s * 0.02} ${y}Q${x + s * 0.28} ${y - s * 0.22} ${x + s * 0.26} ${y - s * 0.55}`} stroke={c} strokeWidth={s * 0.13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);
const Phi: React.FC<{x: number; y: number; s: number; c: string}> = ({x, y, s, c}) => (
  <g stroke={c} strokeWidth={s * 0.12} fill="none" strokeLinecap="round">
    <ellipse cx={x} cy={y - s * 0.34} rx={s * 0.26} ry={s * 0.22} />
    <path d={`M${x} ${y - s * 0.78}V${y + s * 0.14}`} />
  </g>
);

/* 11  Now the numbers. A photon's energy is Planck's constant times its frequency. Violet brings about 3.1 eV, red only 1.8. Potassium grips even its loosest electrons with 2.3. That smallest grip is the work function, and every metal has its own. */
const Tab: React.FC<{x: number; y: number; c: string; o?: number; text: string}> = ({x, y, c, o = 1, text}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <rect x={x - text.length * 12.5 - 24} y={y - 40} width={text.length * 25 + 48} height={74} rx={22} fill="#fffaf0" stroke={c} strokeWidth={5} />
      <Txt x={x} y={y + 10} s={42} c={c}>
        {text}
      </Txt>
    </g>
  );
const S11: React.FC<T> = ({t}) => {
  const vio = wd(11, 'Violet') - 0.2;
  if (t < vio) {
    const v = fly(t, [[L(11) - 0.4, 960, 400, 1.08], [wd(11, 'energy'), 960, 420, 1.2], [vio, 960, 440, 1.26]]);
    const a1 = wd(11, 'energy') - 0.1,
      a2 = wd(11, 'constant') - 0.2,
      a3 = wd(11, 'frequency') - 0.2;
    const px = mix(-100, 2100, ((t - L(11)) / 4) % 1);
    return (
      <g>
        <Paint />
        <Set id="inside" v={{cx: 960, cy: 420 + (v.z - 1) * 60, z: 1.04 + (v.z - 1) * 0.4}} />
        <In v={v}>
          <Photon t={t} x={px} y={240 + sn(t, 1.2) * 30} r={30} c="#ffd23a" />
          <g transform={`translate(960 400) scale(${popIn(t, wd(11, 'numbers') - 0.2)})`}>
            <rect x={-420} y={-120} width={840} height={220} rx={40} fill="#3a1408" opacity={0.15} transform="translate(12 14)" />
            <rect x={-420} y={-120} width={840} height={220} rx={40} fill="#fffaf0" stroke={INK} strokeWidth={7} />
            <Txt x={-200} y={40} s={140} c={INK}>
              E
            </Txt>
            <Txt x={-50} y={40} s={140} c={INK}>
              =
            </Txt>
            <Txt x={110} y={40} s={140} c="#c4122e">
              h
            </Txt>
            <Nu x={250} y={40} s={130} c={VIO} />
          </g>
          {[[a1, -200, 'photon energy', INK], [a2, 110, "Planck's constant", '#c4122e'], [a3, 250, 'frequency', VIO]].map(([a, x, s, c], i) =>
            t > (a as number) ? (
              <g key={i} transform={`translate(${960 + (x as number)} ${560 + (i % 2) * 90}) scale(${popIn(t, a as number)})`}>
                <path d={`M0 -60V-120`} stroke={c as string} strokeWidth={6} strokeLinecap="round" />
                <rect x={-((s as string).length * 15 + 30)} y={-50} width={(s as string).length * 30 + 60} height={80} rx={22} fill="#fffaf0" stroke={c as string} strokeWidth={5} />
                <Txt x={0} y={4} s={42} c={c as string}>
                  {s as string}
                </Txt>
              </g>
            ) : null,
          )}
        </In>
        <Motes t={t} n={26} c="#ffffff" r={4} />
      </g>
    );
  }
  // the bars rise out of the silver: violet 3.1, red 1.8, and the grip of potassium at 2.3
  const vh = pr(t, wd(11, 'Violet') - 0.1, wd(11, 'one') + 0.3, back) * 3.1 * EV,
    rh = pr(t, wd(11, 'red') - 0.1, wd(11, 'eight') + 0.2, back) * 1.8 * EV,
    gOn = pr(t, wd(11, 'Potassium') - 0.2, wd(11, 'Potassium') + 0.4),
    own = wd(11, 'every') - 0.1;
  const ev = t < own ? 2.3 : kf(t, [[own, 2.3], [own + 0.5, 5.65], [own + 1.3, 5.65], [own + 1.8, 2.3]], back);
  const lab = t > own + 0.25 && t < own + 1.55 ? 'platinum 5.65' : 'potassium 2.3';
  const v = fly(t, [[vio, 860, 640, 1.12], [wd(11, 'Potassium'), 960, 640, 1.08], [wd(11, 'grip'), 960, 600, 1.04], [own, 960, 520, 1.0], [LE(11) + 1, 960, 540, 1.02]]);
  return (
    <g>
      <Paint />
      <Set id="inside" v={{cx: 960, cy: 540, z: 1.04}} />
      <In v={v}>
        <EBar x={760} y={GROUND} h={vh} c="url(#pViolet)" face="joy" t={t} />
        <EBar x={1220} y={GROUND} h={rh} c="url(#pLamp)" face="calm" t={t} />
        <Tab x={760} y={GROUND + 62} c={VIO} o={cl(vh / 50)} text="violet 3.1 eV" />
        <Tab x={1220} y={GROUND + 62} c="#c4122e" o={cl(rh / 50)} text="red 1.8 eV" />
        <Grip t={t} x0={200} x1={1700} ev={ev} o={gOn} label={gOn > 0.5 ? lab + ' eV' : undefined} />
        {/* the loosest electrons, held by little hands on the rail */}
        {gOn > 0 &&
          [1000, 1480].map((x, i) => (
            <g key={i} opacity={gOn}>
              <Elec t={t} x={x} y={GROUND - ev * EV - 30} r={22} seed={i} />
              {[-1, 1].map((d) => (
                <path key={d} d={`M${x + d * 30} ${GROUND - ev * EV - 6}Q${x + d * 34} ${GROUND - ev * EV - 30} ${x + d * 18} ${GROUND - ev * EV - 40}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
              ))}
            </g>
          ))}
      </In>
      <Pop t={t} a={wd(11, 'work') - 0.1} b={own + 0.1} x={960} y={150} s={96} c="#fff4c0" edge="#5a2a08" r={-2}>
        work function
      </Pop>
      <Pop t={t} a={own + 0.2} x={960} y={150} s={80} c="#ffffff" edge={NAVY} r={2}>
        every metal has its own
      </Pop>
      <Motes t={t} n={20} c="#ffffff" r={4} />
    </g>
  );
};

/* 12  So red can never pay. Violet pays, with 0.8 to spare, and the fastest electrons carry exactly that. Maximum kinetic energy equals photon energy minus work function. Einstein's photoelectric equation. */
const S12: React.FC<T> = ({t}) => {
  const mx = wd(12, 'Maximum') - 0.2;
  if (t < mx) {
    const g = GROUND - 2.3 * EV;
    // red jumps at the rail and falls back
    const rj = pr(t, wd(12, 'red') - 0.1, wd(12, 'pay') + 0.4, lin),
      rlift = Math.sin(rj * Math.PI) * 64;
    const sp = wd(12, 'zero') - 0.1,
      brk = pr(t, sp, sp + 0.5, eo),
      fly1 = pr(t, wd(12, 'carry') - 0.2, wd(12, 'carry') + 1.2, ei);
    const v = fly(t, [[L(12) - 0.4, 960, 540, 1.02], [wd(12, 'never'), 960, 540, 1.04], [wd(12, 'pay'), 1120, 620, 1.16], [wd(12, 'Violet'), 860, 600, 1.2], [sp + 0.5, 900, 520, 1.22], [mx, 960, 480, 1.12]]);
    return (
      <g>
        <Paint />
        <Set id="inside" v={{cx: 960, cy: 540, z: 1.04}} />
        <In v={v}>
          <EBar x={760} y={GROUND} h={2.3 * EV} c="url(#pViolet)" face="joy" t={t} />
          {/* the part of violet's energy above the grip breaks off and carries the electron away */}
          {(() => {
            const top = 0.8 * EV,
              ex = 760 + fly1 * 1400,
              ey = g - top / 2 - brk * 40 - fly1 * 500;
            return (
              <g>
                {fly1 < 0.05 && <rect x={685} y={g - top - brk * 40} width={150} height={top} rx={18} fill={brk > 0 ? '#d8b8ff' : 'url(#pViolet)'} stroke={INK} strokeWidth={6} />}
                {brk > 0 && <Elec t={t} x={ex} y={ey} r={30} joy />}
                {fly1 > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${ex - 40 - k * 30} ${ey + 20 + k * 12}l${-120 * fly1} ${50 * fly1}`} stroke={VIO2} strokeWidth={10} strokeLinecap="round" opacity={0.6} />)}
                {brk > 0.5 && (
                  <g transform={`translate(${ex + (fly1 > 0 ? 0 : 150)} ${ey - 70})`}>
                    <rect x={-100} y={-40} width={200} height={70} rx={20} fill="#fffaf0" stroke={VIO} strokeWidth={5} />
                    <Txt x={0} y={10} s={40} c={VIO}>
                      0.8 eV
                    </Txt>
                  </g>
                )}
              </g>
            );
          })()}
          <EBar x={1220} y={GROUND} h={1.8 * EV + rlift} c="url(#pLamp)" face={rj > 0.3 ? 'sad' : 'calm'} t={t} />
          <Grip t={t} x0={200} x1={1700} ev={2.3} label="potassium 2.3 eV" />
          {rj > 0.4 && rj < 1 && <Poof t={t} a={wd(12, 'pay') - 0.2} x={1220} y={GROUND - 1.8 * EV - 40} r={70} c="#ffd0d8" />}
        </In>
        <Pop t={t} a={wd(12, 'never') - 0.1} b={wd(12, 'Violet')} x={1300} y={170} s={84} c="#ffffff" edge="#8a1030" r={3}>
          can never pay
        </Pop>
        <Pop t={t} a={wd(12, 'fastest') - 0.1} b={mx} x={1260} y={150} s={64} c="#efe2ff" edge="#3a0c8a" r={-2}>
          the fastest electrons
        </Pop>
      </g>
    );
  }
  // the equation, built from the pieces we have seen
  const v = fly(t, [[mx, 960, 520, 1.12], [LE(12) + 1, 960, 540, 1.0]]);
  const a = [wd(12, 'Maximum') - 0.1, wd(12, 'photon') - 0.1, wd(12, 'minus') - 0.1, wd(12, 'work') - 0.1];
  return (
    <g>
      <Paint />
      <Set id="inside" v={{cx: 960, cy: 480, z: 1.08}} />
      <rect width={1920} height={1080} fill="#fff8f0" opacity={0.3} />
      <In v={v}>
        <g transform={`translate(960 470) scale(${popIn(t, mx)})`}>
          <rect x={-760} y={-170} width={1520} height={300} rx={50} fill="#3a1408" opacity={0.15} transform="translate(14 16)" />
          <rect x={-760} y={-170} width={1520} height={300} rx={50} fill="#fffaf0" stroke={INK} strokeWidth={8} />
          <g opacity={pr(t, a[0], a[0] + 0.3)}>
            <Txt x={-560} y={40} s={130} c="#0e6a8a">
              K
            </Txt>
            <Txt x={-450} y={76} s={52} c="#0e6a8a">
              max
            </Txt>
          </g>
          <Txt x={-270} y={40} s={130} c={INK} o={pr(t, a[1] - 0.3, a[1])}>
            =
          </Txt>
          <g opacity={pr(t, a[1], a[1] + 0.3)}>
            <Txt x={-110} y={40} s={130} c="#c4122e">
              h
            </Txt>
            <Nu x={20} y={40} s={120} c={VIO} />
          </g>
          <Txt x={200} y={34} s={130} c={INK} o={pr(t, a[2], a[2] + 0.3)}>
            –
          </Txt>
          <g opacity={pr(t, a[3], a[3] + 0.3)}>
            <Phi x={390} y={40} s={130} c="#9a5e12" />
            <Txt x={470} y={76} s={56} c="#9a5e12">
              0
            </Txt>
          </g>
        </g>
        {[[a[0], -540, 'max kinetic energy', '#0e6a8a'], [a[1], -20, 'photon energy', VIO], [a[3], 440, 'work function', '#9a5e12']].map(([q, x, s, c], i) =>
          t > (q as number) ? (
            <g key={i} transform={`translate(${960 + (x as number)} ${720}) scale(${popIn(t, q as number)})`}>
              <rect x={-((s as string).length * 14 + 26)} y={-44} width={(s as string).length * 28 + 52} height={78} rx={22} fill="#fffaf0" stroke={c as string} strokeWidth={5} />
              <Txt x={0} y={8} s={40} c={c as string}>
                {s as string}
              </Txt>
            </g>
          ) : null,
        )}
      </In>
      <Pop t={t} a={wd(12, 'Einsteins') - 0.1} x={960} y={150} s={70} c="#fff4c0" edge="#5a2a08" r={-2}>
        Einstein's photoelectric equation
      </Pop>
      <Sparks t={t} n={16} x={200} y={260} w={1520} h={500} c="#fff8d0" r={10} />
    </g>
  );
};

/* 13  But Robert Millikan expected it to fail, and spent ten years testing it. It never did. Einstein's Nobel Prize was for this, not relativity. Light still travels as a wave. It just pays electrons in packets. */
const S13: React.FC<T> = ({t}) => {
  const nob = wd(13, 'Einsteins') - 0.2,
    lt = wd(13, 'Light') - 0.2;
  if (t < nob) {
    const yr = Math.round(mix(1906, 1916, pr(t, wd(13, 'ten') - 0.2, wd(13, 'testing') + 0.6, lin)));
    const dots = pr(t, wd(13, 'testing') - 0.4, wd(13, 'it', 2) + 0.2, lin),
      line = pr(t, wd(13, 'never') - 0.1, wd(13, 'did') + 0.5, eio);
    const v = fly(t, [[L(13) - 0.4, 820, 540, 1.24], [wd(13, 'testing'), 900, 560, 1.18], [wd(13, 'never'), 1080, 590, 1.36], [nob, 1100, 590, 1.4]]);
    // the graph: K max against frequency, a straight line
    const G0: P = [840, 800],
      GW = 560,
      GH = 400;
    const pts = [0.22, 0.36, 0.5, 0.64, 0.78, 0.92].map((x) => [G0[0] + x * GW, G0[1] - (x - 0.15) * GH * 1.05] as P);
    return (
      <g>
        <Paint />
        <Set id="lab" v={v}>
          <rect x={-100} y={-60} width={2200} height={1200} fill="#ffb05a" opacity={0.12} style={{mixBlendMode: 'multiply'}} />
          <Calendar x={420} y={240} s={0.95} year={yr} flip={t > wd(13, 'ten') - 0.2 && t < wd(13, 'testing') + 0.6 ? (t * 5) % 1 : 0} />
          {/* graph paper on an easel */}
          <g strokeLinejoin="round">
            <path d={`M${G0[0] + 60} ${G0[1] + 30}L${G0[0] + 20} ${G0[1] + 260}M${G0[0] + GW - 60} ${G0[1] + 30}L${G0[0] + GW - 20} ${G0[1] + 260}`} stroke={INK} strokeWidth={14} />
            <rect x={G0[0] - 60} y={G0[1] - GH - 60} width={GW + 120} height={GH + 120} rx={10} fill="#fffdf4" stroke={INK} strokeWidth={6} />
            {[...Array(12)].map((_, i) => (
              <path key={i} d={`M${G0[0] + i * 50} ${G0[1] - GH}V${G0[1]}M${G0[0]} ${G0[1] - i * 40}H${G0[0] + GW}`} stroke="#bfe0d8" strokeWidth={2} />
            ))}
            <path d={`M${G0[0]} ${G0[1] - GH}V${G0[1]}H${G0[0] + GW}`} stroke={INK} strokeWidth={5} fill="none" />
            <Txt x={G0[0] + GW / 2} y={G0[1] + 48} s={30} c={INK}>
              frequency
            </Txt>
            <Txt x={G0[0] + 40} y={G0[1] - GH - 18} s={30} c={INK} anchor="start">
              K max
            </Txt>
            {pts.map(([x, y], i) => (dots * 6 > i ? <circle key={i} cx={x} cy={y} r={11} fill="#c4122e" stroke={INK} strokeWidth={3} /> : null))}
            {line > 0 && <path d={`M${G0[0] + 0.15 * GW} ${G0[1]}L${mix(G0[0] + 0.15 * GW, G0[0] + GW, line)} ${mix(G0[1], G0[1] - 0.85 * GH * 1.05, line)}`} stroke={VIO} strokeWidth={8} strokeLinecap="round" />}
          </g>
        </Set>
        <Pop t={t} a={wd(13, 'fail') - 0.2} b={wd(13, 'ten') - 0.1} x={1240} y={170} s={80} c="#ffffff" edge={NAVY} r={-3}>
          it will fail...
        </Pop>
        <Pop t={t} a={wd(13, 'never') - 0.1} x={760} y={170} s={84} c="#efe2ff" edge="#3a0c8a" r={3}>
          it never did
        </Pop>
        <Motes t={t} n={30} c="#fff4d0" r={4} />
      </g>
    );
  }
  if (t < lt) {
    const v = fly(t, [[nob, 960, 520, 1.2], [lt, 960, 540, 1.32]]);
    return (
      <g>
        <Paint />
        <Set id="office" v={{cx: 1100, cy: 520, z: 1.25}} />
        <rect width={1920} height={1080} fill="#fff6e0" opacity={0.45} />
        <Rays x={960} y={540} n={16} c="#fff8dc" o={0.3} a={t * 6} />
        <In v={v}>
          <Medal t={t} x={960} y={540} s={1.6} turn={pr(t, nob, nob + 1.6, eio)} />
        </In>
        <Pop t={t} a={wd(13, 'this') - 0.1} x={960} y={930} s={70} c="#ffffff" edge={NAVY}>
          for the photoelectric effect
        </Pop>
        <Pop t={t} a={wd(13, 'Nobel') - 0.1} x={960} y={140} s={90} c="#fff4c0" edge="#5a2a08" r={-2}>
          Nobel Prize
        </Pop>
      </g>
    );
  }
  // back at the fair: light travels as a wave, and pays in packets
  const brk = pr(t, wd(13, 'packets') - 0.4, wd(13, 'packets') + 0.5);
  const v = fly(t, [[lt, 960, 500, 1.15], [LE(13) + 1, 960, 520, 1.05]]);
  const wx = mix(-300, 2200, ((t - lt) / 3.2) % 1);
  return (
    <g>
      <Paint />
      <Set id="fair" v={v}>
        {brk < 1 && <path d={wavePath(-100, 2100, 480, 110, 320, t * 300)} stroke="#b47aff" strokeWidth={22} fill="none" strokeLinecap="round" opacity={1 - brk} />}
        {brk < 1 && <path d={wavePath(-100, 2100, 480, 110, 320, t * 300)} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={1 - brk} />}
        {brk > 0 &&
          [...Array(12)].map((_, i) => {
            const x = -40 + i * 180 + ((t * 120) % 180);
            return <Photon key={i} t={t} x={x} y={480 + Math.sin(((x - t * 300) / 320) * Math.PI * 2) * 110 * (1 - brk)} r={30 * brk} c={i % 2 ? '#b47aff' : '#ffd23a'} seed={i} />;
          })}
        <Glow x={wx} y={480} r={160} c="#ffffff" o={0.3 * (1 - brk)} />
      </Set>
      <Pop t={t} a={wd(13, 'wave') - 0.1} b={wd(13, 'packets') - 0.3} x={960} y={140} s={84} c="#efe2ff" edge="#3a0c8a">
        travels as a wave
      </Pop>
      <Pop t={t} a={wd(13, 'packets')} x={960} y={140} s={84} c="#fff4c0" edge="#5a2a08">
        pays in packets
      </Pop>
      <Bokeh t={t} n={9} o={0.22} />
    </g>
  );
};

/* 14  Next Diwali, Mr Malhotra arrives with four men and a truck. In it, on a velvet cushion, lies one violet torch. Ms Rao smiles. This year, the plate is platinum. It grips more than twice as hard. */
const S14: React.FC<T> = ({t}) => {
  const ms = wd(14, 'Ms') - 0.2;
  if (t < ms) {
    const tx = mix(-900, 900, pr(t, L(14) - 0.3, wd(14, 'truck') + 0.3, (q) => 1 - (1 - q) * (1 - q))),
      go = 1 - pr(t, wd(14, 'truck'), wd(14, 'truck') + 0.5),
      TS = 0.78,
      bedY = 1020 - BED * TS;
    const cx = tx - 120 * TS;
    const v = fly(t, [[L(14) - 0.4, 960, 420, 1.02], [wd(14, 'truck'), 860, 560, 1.06], [wd(14, 'velvet') - 0.2, cx + 10, bedY - 120, 1.5], [wd(14, 'torch'), cx + 10, bedY - 130, 1.58], [ms, cx + 10, bedY - 130, 1.6]]);
    return (
      <g>
        <Paint />
        <Set id="gate" v={v} lift={0.12}>
          <Truck t={t} x={tx} y={1020} s={TS} roll={tx} go={go} />
          {/* a velvet cushion on a little stand, carried by four pairs of white gloves */}
          <g transform={`translate(${cx} ${bedY})`}>
            <rect x={-20} y={-90} width={40} height={90} fill="url(#pBrassH)" stroke={INK} strokeWidth={4} />
            <path d="M-150 -96Q-160 -150 -100 -150H100Q160 -150 150 -96Q140 -80 100 -84H-100Q-140 -80 -150 -96Z" fill="url(#pVelvet)" stroke={INK} strokeWidth={5} />
            {[-150, 150].map((d) => (
              <path key={d} d={`M${d} -100l${d > 0 ? 18 : -18} 30`} stroke={MARI} strokeWidth={8} strokeLinecap="round" />
            ))}
            <Torch t={t} x={0} y={-168} s={1.25} a={0} on={0} />
            <Glow x={0} y={-160} r={70} c="#c9a2ff" o={0.5 + 0.2 * sn(t, 0.7)} />
            {[[-190, -60, 0, true], [-230, -110, 10, true], [190, -60, 0, false], [230, -110, -10, false]].map(([x, y, a, f], i) => (
              <Glove key={i} x={x as number} y={(y as number) + sn(t, 0.9, i * 0.25) * 4} s={0.9} a={a as number} flip={f as boolean} />
            ))}
          </g>
          <Who t={t} id="malhotra_proud" x={tx + 190 * TS} y={bedY} gh={430} mood="happy2" seed={0.7} shadow={0.2} />
          {t > wd(14, 'four') - 0.1 && (
            <g transform={`translate(${cx} ${bedY - 330}) scale(${popIn(t, wd(14, 'four') - 0.1) * (1 - pr(t, wd(14, 'In'), wd(14, 'In') + 0.2))})`}>
              <rect x={-130} y={-46} width={260} height={92} rx={24} fill="#fffaf0" stroke={INK} strokeWidth={5} />
              <Txt x={0} y={16} s={46} c={INK}>
                4 men
              </Txt>
            </g>
          )}
        </Set>
        <Sparks t={t} n={10} x={cx - 600} y={bedY - 500} w={1200} h={400} c="#fff4d0" r={9} />
      </g>
    );
  }
  // the stall, a year on: platinum. The grip rises above the violet bar. The torch does nothing.
  const pt = wd(14, 'platinum') - 0.2,
    gr = wd(14, 'grips') - 0.1,
    end = LE(14);
  const metal = t > pt + 0.25 ? 'Pt' : 'K';
  const swap = pr(t, pt - 0.2, pt + 0.5);
  const ev = mix(2.3, 5.65, pr(t, gr, wd(14, 'hard'), back));
  const fire = end + 0.6,
    slump = end + 3.2;
  const v = fly(t, [[ms, 1180, 520, 1.3], [pt, 900, 580, 1.4], [gr, 820, 560, 1.12], [end, 760, 560, 1.06], [end + 6.5, 800, 560, 1.1]]);
  const RX = 820,
    RY = 712,
    RS = 0.85,
    win = rigPt(RX, RY, RS, RIG.win);
  const MX = 300,
    MY = 1100,
    GH = 860,
    palm = at('malhotra_point', MX, MY, GH, HAND.point[0], HAND.point[1]);
  const lit = t > fire && t < slump ? 1 : 0;
  // the chart, in a card on the right of the screen: 1 eV = K px
  const K = 100,
    CB = 900,
    cOn = pr(t, gr - 0.6, gr - 0.1);
  return (
    <g>
      <Paint />
      <Set
        id="stall"
        v={v}
        front={STALL_FRONT}
        over={
          <g>
            <Rig t={t} x={RX} y={RY} s={RS} metal={metal as any} needle={0} ring={0} hit={lit * 0.9} hitC="#b47aff" />
            {swap > 0 && swap < 1 && <Poof t={t} a={pt} x={win[0]} y={win[1]} r={90} c="#ffffff" />}
            {lit > 0 && <Beam a={[palm[0] + 40, palm[1] - 10]} b={win} w0={5} w1={60} c="#b47aff" o={1} id="b14" t={t} />}
            {t > end - 0.4 && <Who t={t} id={t > slump ? 'malhotra_slump' : 'malhotra_point'} x={t > slump ? MX + 60 : MX} y={MY} gh={GH} mood={t > slump ? 'worry' : t > fire + 0.8 ? 'shock' : 'happy2'} lx={t > slump ? 0.8 : 0.6} o={pr(t, end - 0.4, end)} />}
            {t > end - 0.4 && t < slump && <Torch t={t} x={palm[0] + 4} y={palm[1] - 22} s={0.8} a={-4} on={lit} ring={false} />}
            {t > slump && <Torch t={t} x={RX - 300} y={RY - 16} s={0.8} a={0} on={0} />}
          </g>
        }
      >
        <Who t={t} id="rao_smile" x={1180} y={1130} gh={920} mood={t > slump ? 'happy2' : t > wd(14, 'smiles') ? 'sly' : 'calm'} lx={-0.4} />
      </Set>
      {cOn > 0 && (
        <g opacity={cOn} transform={`translate(${mix(80, 0, cOn)} 0)`}>
          <rect x={1540} y={CB - 5.65 * K - 150} width={320} height={5.65 * K + 250} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          <EBar x={1620} y={CB} w={100} h={3.1 * K} c="url(#pViolet)" face={ev > 3.2 ? 'sad' : 'joy'} t={t} />
          <Txt x={1620} y={CB + 62} s={40} c={VIO}>
            3.1
          </Txt>
          <rect x={1550} y={CB - ev * K - 9} width={280} height={18} rx={9} fill="#3a3848" stroke={INK} strokeWidth={4} />
          <rect x={1550} y={CB - ev * K - 9} width={280} height={18} rx={9} fill="#ffcf5a" opacity={0.5} />
          <Txt x={1760} y={CB - ev * K - 26} s={42} c={INK}>
            {ev > 5.6 ? '5.65' : ev.toFixed(1)}
          </Txt>
          <Txt x={1760} y={CB + 62} s={34} c={INK}>
            grip
          </Txt>
        </g>
      )}
      <Pop t={t} a={wd(14, 'platinum') - 0.05} b={gr} x={760} y={170} s={90} c="#ffffff" edge={NAVY} r={-3}>
        platinum
      </Pop>
      <Pop t={t} a={wd(14, 'twice') - 0.1} b={fire} x={760} y={170} s={84} c="#fff4c0" edge="#5a2a08" r={2}>
        twice as hard
      </Pop>
      <Pop t={t} a={fire + 0.7} x={860} y={190} s={90} c="#efe2ff" edge="#3a0c8a" r={-3}>
        not even violet
      </Pop>
      <Bokeh t={t} n={8} o={0.2} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [MARI, 960, 540]},
  {C: S2, from: ['#ff6b9a', 700, 600]},
  {C: S3, from: [VIO2, 500, 700]},
  {C: S4, from: [VIO, 500, 520]},
  {C: S5, from: ['#fff4c0', 960, 540]},
  {C: S6, from: ['#ffd23a', 1260, 560]},
  {C: S7, from: ['#ffffff', 1000, 190]},
  {C: S8, from: [MARI, 960, 400]},
  {C: S9, from: ['#ff9ab8', 400, 700]},
  {C: S10, from: [VIO2, 1500, 400]},
  {C: S11, from: ['#ffffff', 960, 400]},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#fff4c0', 960, 540]},
  {C: S14, from: [MARI, 960, 540]},
];
