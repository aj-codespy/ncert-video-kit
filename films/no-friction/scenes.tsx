// "What If Friction Took the Morning Off?"  One scene per line of script.txt; each scene is cut into shots that change on a spoken word.
import React from 'react';
import {fontFamily, Clouds, Confetti, Cross, Glow, L, LE, Layer, Motes, Pic, Place, Point, Poof, Pop, Rays, Recap, Roll, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Mood, type P, type Scene, type View} from '@kit';
import {BigLeg, Bike, Boy, Brush, Bump, Bus, C, Clack, Clock, Crate, Day, Force, Fric, HALF, Hand, Hedge, INK, KNOB, Kid, Knob, Lemon, Lens, Magnet, Paint, Paste, Pillow, Plane, Racer, Road, RoomDoor, STRIDE, Slipper, StopRed, StopSign, Suitcase, Wind, World, at, inside, popIn, walkArms, walkFeet, type Foot} from './cast';

type T = {t: number};
const lin = (x: number) => x,
  smooth = (x: number) => x * x * (3 - 2 * x);
/** big words for a bright picture: strong colour, white edge */
const Say: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = (p) => <Pop {...p} c={p.c || INK} edge="#ffffff" />;
/** a rolling painting; the copy underneath hides the hairline where two of them meet */
const Band: typeof Roll = (p) => (
  <g>
    <Roll {...p} x={p.x + 4} />
    <Roll {...p} />
  </g>
);
/** a still frame of a painting, used behind a close-up; it drifts a little */
const still = (t: number, cx: number, cy: number, z: number): View => inside({cx: cx + sn(t, 7) * 8, cy: cy + sn(t, 5.3) * 5, z: z * (1 + sn(t, 9) * 0.006), r: 0});

/** the boy walking, with Friction running from foot to foot. d = how far they have come. Friction holds the planted shoe by the heel and pushes it forwards */
const Walkers: React.FC<{t: number; x: number; y: number; gh: number; d: number; fs?: number; fm?: Mood; mood?: Mood; ly?: number; lean?: number; back?: number; fwd?: number; o?: number; hat?: 'cap' | 'sun' | null; sweat?: boolean; lx?: number}> = ({
  t, x, y, gh, d, fs = 0.5, fm = 'calm', mood = 'happy2', ly = 0, lean = 0, back: pushBack = 0, fwd = 0, o = 1, hat = 'cap', sweat, lx,
}) => {
  const k = gh / 1480,
    ph = (d / (STRIDE * k)) * 2,
    f = ph - Math.floor(ph),
    q = smooth(cl(f / 0.2)),
    here = mix(HALF, -HALF, f) * k,
    foot = mix(-HALF * k, here, q),
    fx = x + foot - 46 * k - 66 * fs,
    hop = Math.sin(q * Math.PI) * 46 * fs,
    hold = q > 0.95,
    swing = walkArms(d, gh);
  return (
    <g>
      <ellipse cx={x} cy={y + 3} rx={gh * 0.2} ry={gh * 0.014} fill="#33507d" opacity={0.26} />
      {pushBack > 0 && <Force t={t} x={x + here - 10 * k} y={y + 46 * k + 20} a={180} l={330 * k + 60} w={Math.max(26, 44 * k)} c={C.foot} p={pushBack} />}
      <Boy t={t} x={x} y={y} gh={gh} feet={walkFeet(d, gh)} armL={swing * 17} armR={-swing * 17} mood={mood} ly={ly} lx={lx} lean={lean} />
      {o > 0 && (
        <Fric t={t} x={fx} y={y + 4 - hop} s={fs} o={o} mood={fm} hat={hat} lean={hold ? 9 : -6} go={hold ? 0 : 1} pace={4} lx={0.9} ly={-0.3} sweat={sweat}
          L={hold ? [66, -92] : [-70, -110]} R={hold ? [86, -44] : [80, -110]} aL={hold ? 80 : -40} aR={hold ? 92 : 40} gL={hold ? 'grip' : 'open'} gR={hold ? 'grip' : 'open'} />
      )}
      {fwd > 0 && <Force t={t} x={x + here + 176 * k} y={y - 34 * k} a={0} l={330 * k + 60} w={Math.max(26, 44 * k)} c={C.fric} p={fwd * cl(f / 0.2) * cl((1 - f) / 0.12)} />}
    </g>
  );
};
/** the boy asleep in the painted bed */
const Sleeper: React.FC<T> = ({t}) => {
  const b = sn(t, 3.2) * 4;
  return (
    <g>
      <clipPath id="head">
        <path d="M230 -20H640V405H530L500 440H350L320 405H230Z" />
      </clipPath>
      <g transform="translate(232 688) rotate(-78) scale(.4) translate(-425 -240)">
        <g clipPath="url(#head)">
          <Kid t={t} id="wave" x={359} y={1492} gh={1480} mood="calm" shut={1} />
        </g>
      </g>
      <path d={`M286 790Q276 700 330 ${676 + b}Q430 ${640 + b * 1.6} 560 ${678 + b}Q690 ${690 + b} 742 ${668 + b}Q800 ${676 + b} 806 760Q700 800 560 792Q400 806 286 790Z`} fill="#f9e39a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M286 790Q276 700 330 ${676 + b}Q372 ${658 + b} 396 ${656 + b}Q358 720 372 797Q320 798 286 790Z`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M470 ${690 + b}Q520 740 500 780M640 ${706 + b}Q660 744 650 782`} stroke="#dcbf66" strokeWidth={5} fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((i) => {
        const q = (t * 0.42 + i / 3) % 1;
        return (
          <g key={i} opacity={Math.sin(q * Math.PI)} transform={`translate(${250 + q * 70 + i * 12} ${600 - q * 130}) rotate(${sn(t, 2, i) * 12})`}>
            <text fontSize={34 + q * 30} fontWeight={800} fill="#2b62b4" stroke="#fff" strokeWidth={9} paintOrder="stroke" fontFamily={fontFamily}>z</text>
          </g>
        );
      })}
    </g>
  );
};
const Note: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-92 -56H92V44L70 62H-92Z" fill="#fff3a8" />
    <path d="M92 44H70V62Z" fill="#e6cf62" />
    <g stroke="none">
      <text x={0} y={-8} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#2b62b4">BACK</text>
      <text x={0} y={36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#ff5a4d">AT 8</text>
    </g>
  </g>
);
/** a floor so smooth that it glints */
const Gleam: React.FC<{t: number; y0: number; y1: number; n?: number; o?: number}> = ({t, y0, y1, n = 9, o = 1}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.5 + rnd(i * 3.1)) % 1,
        j = Math.floor(t * 0.5 + rnd(i * 3.1));
      return <Spark key={i} x={rnd(i * 5 + j * 7) * 1900} y={mix(y0, y1, rnd(i * 2 + j * 3))} r={34 * Math.sin(q * Math.PI)} c="#ffffff" />;
    })}
  </g>
);

/* 0  Something grabs your foot at every step you take ... Today, it has taken the morning off. */
const S0: React.FC<T> = ({t}) => {
  const hit = 1.02,
    w = wd(0, 'take.') - 0.35,
    ages = wd(0, 'It') - 0.05,
    age2 = wd(0, 'this') - 0.03,
    age3 = wd(0, 'your', 2) - 0.03,
    room = wd(0, 'Today,') - 0.1,
    off = wd(0, 'off.') + 0.12;
  if (t < w) {
    // low on the pavement: 1500 tall, so only his legs are in the picture. A foot lands every 0.98 s
    const gh = 1420,
      k = gh / 1480,
      d = ((t - hit + 0.1) / 0.98) * STRIDE * k * 0.5 + STRIDE * k * 4,
      v = knock(knock(knock(still(t, 1300, 860, 1.55), t, hit, 12), t, hit + 0.98, 10), t, hit + 1.96, 10);
    return (
      <g>
        <Paint />
        <Band id="school" x={d * 0.35} v={{...v, cy: 720}} d={1} />
        <g>
          <Road x={d} top={842} kerb={1240} road={1300} />
          {[0, 1, 2].map((i) => (
            <Clack key={i} t={t} a={hit + i * 0.98} x={1000} y={930} r={210} c="#ffe14a" n={12} />
          ))}
          <Walkers t={t} x={900} y={960} gh={gh} d={d} fs={1.55} fm={t < hit ? 'calm' : 'worry'} sweat={t > hit + 1} />
        </g>
        <Say t={t} a={wd(0, 'grabs')} b={wd(0, 'at') - 0.05} x={1440} y={330} s={170} c={C.fric} r={-6}>GRAB!</Say>
        <Say t={t} a={wd(0, 'every') + 0.05} x={1440} y={330} s={170} c={C.mag} r={5}>GRAB!</Say>
      </g>
    );
  }
  if (t < ages) {
    const gh = 640,
      d = (t - w) * 330;
    return (
      <g>
        <Paint />
        <Band id="school" x={300 + d * 0.5} v={still(t, 960, 540, 1.04)} d={1} />
        <Road x={d} top={880} kerb={1000} road={1010} />
        <Walkers t={t} x={mix(820, 980, pr(t, w, ages, lin))} y={972} gh={gh} d={d} fs={0.62} fm="worry" sweat />
      </g>
    );
  }
  if (t < room) {
    // the same grip at one, at six and now
    const i = t < age2 ? 0 : t < age3 ? 1 : 2,
      a = [ages, age2, age3][i],
      land = a + 0.17,
      p = pr(t, a - 0.02, land, ei),
      v = knock([still(t, 1150, 900, 1.5), still(t, 1000, 900, 1.5), still(t, 1300, 900, 1.5)][i], t, land, 16),
      s = [1.25, 1.75, 2.25][i],
      fs = [0.95, 1.2, 1.5][i];
    const holdX = 930 - 50 * s - 64 * fs;
    return (
      <g>
        <Paint />
        <World id={['kitchen', 'bedroom', 'school'][i]} v={v} />
        {i === 2 && <Road x={0} top={850} kerb={1240} road={1300} />}
        <Clack t={t} a={land} x={960} y={940} r={230} c="#ffe14a" n={12} />
        <BigLeg x={930} y={958} s={s} lift={(1 - p) * 260} a={(1 - p) * -16} kind={(['bootie', 'sandal', 'sneaker'] as const)[i]} bare={i < 2 ? '#d6955f' : undefined} t={t} />
        <Fric t={t} x={holdX} y={962} s={fs} mood={t > land ? (['happy', 'calm', 'worry'] as Mood[])[i] : 'calm'} lx={0.9} lean={t > land ? 9 : 0} sweat={i === 2} L={t > land ? [66, -92] : [40, -150]} R={t > land ? [88, -42] : [92, -130]} aL={80} aR={92} gL="grip" gR="grip" squash={0.12 * Math.max(0, 1 - Math.abs(t - land - 0.05) / 0.12)} />
        <Say t={t} a={a + 0.08} x={1440} y={300} s={150} c={[C.mag, C.foot, C.fric][i]}>{['Age one', 'Age six', 'Now'][i]}</Say>
      </g>
    );
  }
  // the bedroom at seven: he leaves with his suitcase
  const go = t - room,
    turn = wd(0, 'taken'),
    fx = kf(t, [[room - 0.2, 760], [turn, 1090], [turn + 0.55, 1110], [off - 0.02, 1330], [off + 0.5, 1990]], lin),
    out = pr(t, off - 0.05, off + 0.5, lin),
    shut = pr(t, off + 0.45, off + 0.62, ei),
    wob = t > off + 0.6 ? Math.sin((t - off - 0.6) * 26) * Math.exp(-(t - off - 0.6) * 2.4) : 0,
    v = knock(fly(t, [[room - 0.2, 980, 700, 1.45], [turn, 1060, 660, 1.3], [off, 1000, 580, 1.1], [off + 0.7, 960, 540, 1.04]]), t, off + 0.6, 22);
  const nt = Math.max(0, t - off - 0.72); // the note has nothing to hold it now
  const him = (
    <g transform={`translate(0 ${-Math.abs(Math.sin(out * Math.PI * 2)) * 46})`}>
      <Fric t={t} x={fx} y={1012 - out * 24} s={1.32 * (1 - out * 0.2)} hat="sun" shades bag mood={t > turn ? 'happy2' : 'sly'} go={t > turn && t < turn + 0.55 ? 0 : 1} pace={2.4}
        L={t > turn && t < off ? [-84, -178 + sn(t, 0.3) * 10] : [-78, -70]} aL={t > turn && t < off ? -20 + sn(t, 0.3) * 26 : -150} />
    </g>
  );
  return (
    <g>
      <Paint />
      <World id="bedroom" v={v}>
        <Clock t={t} x={620} y={118} r={66} h={7} m={go * 0.4} mood={t > off + 0.6 ? 'shock' : 'calm'} a={wob * 14} />
        <Sleeper t={t} />
        <RoomDoor open={0.96 * (1 - shut)} hall={t > off ? him : null}>
          <Knob t={t} x={KNOB[0]} y={KNOB[1]} />
          <Note x={1645} y={196 + 900 * nt * nt} a={-4 + nt * 9} s={1.5} />
        </RoomDoor>
        {t <= off && him}
        {t > off + 0.6 && <Gleam t={t} y0={900} y1={1060} />}
      </World>
      <Motes t={t} n={18} c="#fff6cf" o={0.6} />
      <Say t={t} a={wd(0, 'morning')} x={690} y={300} s={104} c={C.foot} r={-3}>Morning off!</Say>
    </g>
  );
};

/* 1  It is called friction ... So, a morning without it? You will be so fast. */
const S1: React.FC<T> = ({t}) => {
  const name = wd(1, 'friction:'),
    box = wd(1, 'the') - 0.1,
    bike = wd(1, 'It', 2) - 0.08,
    shoe = wd(1, 'It', 3) - 0.08,
    dream = wd(1, 'So,') - 0.1,
    fast = wd(1, 'You') - 0.08;
  if (t < box) {
    const x = kf(t, [[L(1) - 0.5, 300], [name - 0.05, 640], [name + 5, 700]], lin),
      v = fly(t, [[L(1) - 0.5, 560, 740, 1.3], [name, 640, 800, 1.6], [box, 650, 800, 1.66]]);
    return (
      <g>
        <Paint />
        <World id="drive" v={v}>
          <Fric t={t} x={x} y={984} s={1.42} hat={t > name ? null : 'sun'} shades={t < name} bag go={t < name - 0.05 ? 1 : 0} mood={t > name ? 'happy2' : 'sly'} L={t > name ? [-96, -196 + sn(t, 0.6) * 5] : [-78, -70]} aL={t > name ? -14 : -150} lx={0.1} />
          {t > name && (
            <g transform={`translate(${x - 142} ${984 - 330 + sn(t, 0.6) * 7}) rotate(-22) scale(1.3)`} stroke={INK} strokeWidth={5}>
              <ellipse rx={96} ry={18} fill="#ffe9b0" />
              <path d="M-46 -4Q-44 -54 0 -54Q44 -54 46 -4Q0 10 -46 -4Z" fill="#fff3cf" />
              <path d="M-46 -8Q0 8 46 -8L45 -20Q0 -6 -45 -20Z" fill="#ff705c" />
            </g>
          )}
        </World>
        <Say t={t} a={name} x={1330} y={330} s={190} c={C.fric} r={-4}>FRICTION</Say>
        {t > name && t < name + 0.8 && <Sparks t={t} n={10} x={900} y={180} w={860} h={260} r={34} c="#fff" />}
      </g>
    );
  }
  if (t < bike) {
    // a heavy box: he pushes, Friction pushes back; then it stands still and he still cannot move it
    const p0 = box + 0.35,
      let0 = wd(1, 'another,') - 0.15,
      again = wd(1, 'tries') - 0.12,
      move = (q: number) => 104 * (cl(q, 0, let0 - p0) + (1 - Math.exp(-Math.max(0, q - let0 + p0) * 5)) / 5),
      cx = 1010 + move(t - p0),
      bx = cx - 190 - 244,
      push = t < let0 ? 1 : 1 - pr(t, let0, let0 + 0.2) + pr(t, again, again + 0.2),
      hold = t > again,
      shake = hold ? Math.sin(t * 50) * 2.2 : 0,
      ph = move(t - p0),
      len = 1 - pr(t, let0 + 0.2, let0 + 0.5) + pr(t, again + 0.1, again + 0.4);
    const v = fly(t, [[box, 1020, 700, 1.3], [wd(1, 'one'), 1080, 740, 1.42], [let0, 1130, 740, 1.42], [again, 1120, 700, 1.3], [bike, 1120, 700, 1.34]]);
    const ln = pr(t, wd(1, 'surface') - 0.1, wd(1, 'surface') + 0.25, back) * (1 - pr(t, again - 0.35, again - 0.1));
    return (
      <g>
        <Paint />
        <World id="kitchen" v={v}>
          <Boy t={t} x={bx} y={1020} gh={690} feet={walkFeet(ph + 40, 690)} lean={11 * push} armR={-60} armL={-112} mood={hold ? 'worry' : 'calm'} lx={0.9} />
          <Crate x={cx + shake} y={1022} w={380} h={360} a={hold ? 0.6 + Math.sin(t * 40) * 0.25 : 0} />
          <Fric t={t} x={cx + 190 + 84} y={1026} s={1.2} flip mood={hold ? 'sly' : 'sour'} lean={hold ? 2 : 12} lx={0.8} L={[82, -128]} R={hold ? [-52, -118 + sn(t, 1.2) * 6] : [84, -62]} aL={88} aR={hold ? -60 : 92} gL="grip" gR={hold ? 'fist' : 'grip'} sweat={!hold && t < let0} />
          {hold && (
            <g transform={`translate(${cx + 190 + 84 + 82} ${1026 - 142 - sn(t, 1.2) * 7}) scale(1.5)`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
              <path d="M20 -12q18 2 14 14q-4 10 -16 8" fill="none" strokeWidth={5} />
              <path d="M-22 -18H22Q22 18 8 20H-8Q-22 18 -22 -18Z" fill="#fff" />
              <ellipse cy={-18} rx={22} ry={5} fill="#b5763c" />
              <path d={`M-6 -28q${sn(t, 1) * 6} -12 0 -22M8 -28q${sn(t, 1, 0.3) * 6} -12 0 -24`} stroke="#fff" fill="none" strokeWidth={5} strokeLinecap="round" />
            </g>
          )}
          {/* the two surfaces that rub, and the push back between them */}
          <g opacity={cl(ln)}>
            <rect x={cx - 190} y={1006} width={380} height={12} rx={6} fill={C.mag} stroke="#fff" strokeWidth={4} />
            <rect x={760} y={1024} width={860} height={12} rx={6} fill="#28b5c4" stroke="#fff" strokeWidth={4} />
          </g>
          <Force t={t} x={cx + 150} y={972} a={180} l={260} c={C.fric} p={pr(t, wd(1, 'pushes') - 0.1, wd(1, 'pushes') + 0.35, back) * len} />
          <Force t={t} x={cx - 40} y={760} a={0} l={200} w={38} c={C.foot} p={pr(t, box + 0.4, box + 0.7, back) * push} />
          {t < let0 && [0, 1, 2].map((i) => <Poof key={i} t={t} a={p0 + 0.4 + i * 0.75} x={cx + 200} y={1018} r={60} n={6} c="#ffffff" />)}
        </World>
        <Say t={t} a={wd(1, 'pushes')} b={wd(1, 'one') - 0.1} x={1350} y={190} s={120} c={C.fric} r={-3}>pushes back</Say>
        <Say t={t} a={again} x={1420} y={170} s={120} c={C.mag} r={2}>won't budge!</Say>
      </g>
    );
  }
  if (t < shoe) {
    const stop = shoe - 0.32,
      T0 = stop - bike + 0.3,
      q = cl(t - bike + 0.3, 0, T0),
      d = 760 * (q - (q * q) / (2 * T0)),
      slow = 1 - q / T0,
      bs = 0.8,
      X = 1000,
      gh = 880,
      k = gh / 1480,
      hipx = X - 100 * bs,
      wheelX = X - 250 * bs;
    const feet: [Foot, Foot] = slow > 0 ? [{x: (X + 48 * bs - hipx) / k - 40, up: (134 * bs) / k, a: 0}, {x: (X - 64 * bs - hipx) / k - 40, up: (222 * bs) / k, a: 0}] : [{x: (X + 48 * bs - hipx) / k - 40, up: (134 * bs) / k, a: 0}, {x: -30, up: 0, a: 6}];
    const y = 948;
    return (
      <g>
        <Paint />
        <Band id="school" x={800 + d * 0.5} v={still(t, 960, 700, 1.22)} d={1} />
        <Road x={d} top={850} kerb={1010} road={1020} />
        <g transform={`rotate(${slow > 0.02 ? 0 : 2.5 * sn(t, 0.5)} ${X} ${y})`}>
          <Bike t={t} x={X} y={y} s={bs} d={d} />
          <Boy t={t} x={hipx} y={y} gh={gh} feet={feet} drop={850 - 850 + (gh * 0.5676 - 0) * 0 + (1480 - 850) - (480 * bs) / k - 24} armR={-30} armL={-112} mood={slow > 0.45 ? 'happy2' : 'worry'} lx={slow > 0.45 ? 0.7 : -0.9} ly={slow > 0.45 ? 0 : 0.7} lean={4} />
          <Bike t={t} x={X} y={y} s={bs} d={d} front />
        </g>
        <Fric t={t} x={wheelX - 175 * bs - 66} y={y + 4} s={1.22} mood="sour" lean={-20} lx={0.9} sweat L={[70, -110]} R={[84, -52]} aL={82} aR={95} gL="grip" gR="grip" />
        {[0, 1, 2, 3].map((i) => <Poof key={i} t={t} a={bike + 0.1 + i * 0.3} x={wheelX - 250} y={y} r={86 * cl(slow + 0.3)} n={7} c="#ffffff" />)}
        <Force t={t} x={wheelX + 40} y={y + 62} a={180} l={300} c={C.fric} p={pr(t, bike + 0.15, bike + 0.45, back)} />
        <Wind t={t} n={9} o={slow * 0.8} y1={760} />
      </g>
    );
  }
  if (t < dream) {
    const rub = t - shoe,
      worn = pr(t, shoe + 0.15, wd(1, 'shoes.') + 0.1, lin),
      x = 980 + Math.sin(rub * 15) * 120 * (worn < 1 ? 1 : Math.exp(-(t - wd(1, 'shoes.') - 0.1) * 9));
    return (
      <g>
        <Paint />
        <World id="school" v={still(t, 1500, 860, 1.55)} />
        <Road x={120} top={846} kerb={1240} road={1300} />
        <path d={`M${1180 - worn * 90} 968Q1270 ${968 - worn * 74} ${1370 + worn * 80} 968Z`} fill="#ff9e88" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <BigLeg x={x} y={960} s={2.5} worn={worn} t={t} lift={worn >= 1 ? 26 : 0} a={worn >= 1 ? -9 : 0} tread={worn < 0.5} />
        {worn < 1 && [...Array(16)].map((_, i) => {
          const q = (t * 2.4 + rnd(i)) % 1,
            j = Math.floor(t * 2.4 + rnd(i));
          return <rect key={i} x={1160 + q * (90 + rnd(i * 3 + j) * 240)} y={940 - Math.sin(q * Math.PI) * (50 + rnd(i * 5 + j) * 130)} width={17} height={12} rx={4} fill="#ff7d66" stroke={INK} strokeWidth={3} transform={`rotate(${q * 200} ${1200} 900)`} opacity={0} />;
        })}
        {worn < 1 && [...Array(14)].map((_, i) => {
          const q = (t * 2.2 + i / 14) % 1,
            j = Math.floor(t * 2.2 + i / 14) * 3 + i;
          return <circle key={i} cx={1230 + (rnd(j) - 0.35) * 330 * q} cy={946 - Math.sin(q * Math.PI) * (60 + rnd(j * 3) * 150)} r={5 + rnd(j * 5) * 9} fill="#ff7d66" stroke={INK} strokeWidth={3} />;
        })}
        <Fric t={t} x={600 + Math.sin(rub * 15) * 34 * (worn < 1 ? 1 : 0)} y={966} s={1.5} mood={worn < 1 ? 'happy2' : 'worry'} lx={0.9} lean={worn < 1 ? 14 : 0} L={worn < 1 ? [70, -84] : [-92, -150]} R={worn < 1 ? [96, -34] : [92, -150]} aL={worn < 1 ? 80 : -24} aR={worn < 1 ? 94 : 24} gL={worn < 1 ? 'grip' : 'open'} gR={worn < 1 ? 'grip' : 'open'} />
        <Say t={t} a={wd(1, 'shoes.') + 0.15} x={500} y={280} s={140} c={C.mag} r={-4}>Oops!</Say>
      </g>
    );
  }
  // what he imagines
  const flying = t > fast,
    d = flying ? 1500 * (t - fast) + 200 * (fast - dream) : 200 * (t - dream),
    pass = wd(1, 'so', 2) - 0.1,
    planeX = kf(t, [[fast, 1500], [pass, 1380], [LE(1) + 0.5, 300]], lin),
    boyX = kf(t, [[fast - 0.1, 420], [pass, 760], [wd(1, 'fast.') + 0.2, 1210], [LE(1) + 0.6, 1250]]),
    boyY = 850 + sn(t, 1.3) * 16,
    glX = mix(420, 980, pr(t, dream - 0.3, fast, lin));
  const gv: View = flying ? fly(t, [[fast, 960, 560, 1.12], [LE(1) + 0.5, 960, 520, 1.05]]) : fly(t, [[dream, 900, 660, 1.35], [fast, 960, 600, 1.25]]);
  const gh = 740,
    k = gh / 1480;
  return (
    <g>
      <Paint />
      <Band id="glass" x={d * 0.6} v={gv} d={1} />
      {!flying ? (
        <g>
          <g opacity={0.25} transform="translate(0 1960) scale(1 -1)">
            <Kid t={t} id="glide" x={glX} y={985} gh={760} mood="sly" />
          </g>
          <Kid t={t} id="glide" x={glX} y={975} gh={760} mood="sly" lx={0.8} a={sn(t, 2) * 2} />
          <Gleam t={t} y0={840} y1={1040} />
        </g>
      ) : (
        <g>
          <Wind t={t} n={26} v={1.6} y0={60} y1={1020} />
          <Plane t={t} x={planeX} y={360} s={1.15} mood={boyX > planeX - 60 ? 'shock' : 'calm'} />
          <g opacity={0.2} transform={`translate(0 ${2 * 985}) scale(1 -1)`}>
            <Kid t={t} id="leap" x={boyX} y={boyY - 60} gh={gh} a={16} mood="happy2" />
          </g>
          <g transform={`rotate(16 ${boyX} ${boyY - 60})`}>
            <path d={`M${boyX - 40} ${boyY - 60 - 1015 * k}Q${boyX - 260} ${boyY - 520 + sn(t, 0.4) * 30} ${boyX - 520} ${boyY - 420 + sn(t, 0.35) * 40}Q${boyX - 470} ${boyY - 330} ${boyX - 540} ${boyY - 230 + sn(t, 0.35, 0.3) * 40}Q${boyX - 260} ${boyY - 260 + sn(t, 0.4, 0.3) * 30} ${boyX - 60} ${boyY - 400}Z`} fill="url(#qCase)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <Kid t={t} id="leap" x={boyX} y={boyY - 60} gh={gh} mood={t > wd(1, 'fast.') ? 'laugh' : 'happy2'} lx={0.8} />
            {(() => {
              const [mx, my] = at('leap', boyX, boyY - 60, gh, 372, 600);
              return (
                <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
                  <path d={`M${mx - 34} ${my - 88}L${mx} ${my}L${mx + 26} ${my - 88}`} fill="none" stroke={INK} strokeWidth={16} />
                  <path d={`M${mx - 34} ${my - 88}L${mx} ${my}L${mx + 26} ${my - 88}`} fill="none" stroke="#2f6fd0" strokeWidth={9} />
                  <circle cx={mx} cy={my + 14} r={27} fill="url(#qBrass)" />
                  <path d={`M${mx - 6} ${my + 6}l8 -6v28`} fill="none" />
                </g>
              );
            })()}
          </g>
          <Confetti t={t} a={wd(1, 'fast.')} x={1250} y={300} n={40} />
          <Say t={t} a={wd(1, 'so', 2)} x={620} y={930} s={150} c={C.foot} r={-3}>SO FAST!</Say>
        </g>
      )}
      {!flying && <Say t={t} a={wd(1, 'without')} x={1340} y={260} s={96} c={C.foot} r={3}>no friction?</Say>}
    </g>
  );
};

/* a round mat that has nothing to hold it to the floor */
const Mat: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5}>
    <ellipse rx={210} ry={34} cy={5} fill="#d94836" />
    <ellipse rx={210} ry={34} fill="#ff8a78" />
    <ellipse rx={168} ry={25} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="24 16" />
    <Slipper x={-60} y={-26} s={0.62} a={sn(t, 2) * 2} />
  </g>
);

/* 2  You get out of bed. Your foot goes backwards. The rest of you goes down. */
const S2: React.FC<T> = ({t}) => {
  const low = wd(2, 'Your') - 0.12,
    shoot = wd(2, 'backwards.') + 0.02,
    fall = wd(2, 'The') - 0.1,
    drop = wd(2, 'goes', 2) - 0.02,
    land = wd(2, 'down.') + 0.05;
  if (t < low) {
    const up = wd(2, 'out') + 0.12,
      sit = t < up,
      v = fly(t, [[L(2) - 0.5, 760, 640, 1.32], [low, 860, 640, 1.24]]);
    return (
      <g>
        <Paint />
        <World id="bedroom" v={v}>
          <Clock t={t} x={620} y={118} r={66} h={7} m={2} mood="calm" />
          <Mat t={t} x={950} y={1010} />
          {sit ? (
            <Kid t={t} id="sit" flip x={790} y={815} gh={640} mood={t < up - 0.35 ? 'laugh' : 'happy2'} lx={0.4} shut={t < up - 0.4 ? 1 : 0} a={-pr(t, up - 0.2, up) * 7} />
          ) : (
            <Boy t={t} x={mix(870, 940, pr(t, up, up + 0.25, eo))} y={1006} gh={660} drop={(1 - pr(t, up, up + 0.35, back)) * 150} lean={(1 - pr(t, up, up + 0.4)) * 16} armR={-150 * pr(t, up + 0.1, up + 0.4) * (1 - pr(t, low - 0.12, low))} armL={150 * pr(t, up + 0.1, up + 0.4) * (1 - pr(t, low - 0.12, low))} mood="happy" />
          )}
          <Gleam t={t} y0={900} y1={1060} n={6} />
        </World>
        <Say t={t} a={L(2) - 0.1} b={low} x={1430} y={170} s={92} c={C.foot} r={2}>Good morning!</Say>
      </g>
    );
  }
  if (t < fall) {
    // close: the push-off that finds nothing to push on
    const q = Math.max(0, t - shoot),
      sl = -1500 * q,
      gh = 1500,
      k = gh / 1480,
      bodyX = 980 + Math.max(0, t - shoot) * 26,
      step = pr(t, low, shoot - 0.1);
    return (
      <g>
        <Paint />
        <World id="bedroom" v={knock(still(t, 1400, 800, 1.55), t, shoot, 10)} />
        <Gleam t={t} y0={860} y1={1040} n={8} />
        <Mat t={t} x={760 - q * 190} y={985} s={1.7} />
        {t < shoot + 1 && <Fric t={t} x={bodyX - 330 * k * 0.5 - 160} y={985} s={1.5} ghost L={[66, -92]} R={[90, -44]} o={pr(t, low + 0.1, low + 0.4) * (0.75 + 0.2 * sn(t, 0.6))} />}
        <Boy t={t} x={bodyX} y={968} gh={gh} feet={[{x: 90 * step, up: 0, a: 0}, {x: mix(-20, -150, step) + sl / k, up: Math.min(260, q * 190), a: q > 0 ? 24 : 18 * step}]} drop={q * 150} mood="shock" />
        <Wind t={t} n={8} o={q > 0 && q < 0.5 ? 1 : 0} y0={840} y1={980} v={-2.6} />
        <Force t={t} x={690} y={1030} a={180} l={330} c={C.foot} p={pr(t, shoot - 0.1, shoot + 0.25, back)} />
        <Say t={t} a={shoot} x={430} y={250} s={140} c={C.foot} r={-5}>whoosh!</Say>
      </g>
    );
  }
  // nothing sideways acts on him any more, so all of him drifts to the right at one steady speed
  const X = 860 + (t - fall) * 120,
    air = t < land,
    h = mix(112, 90, (t - fall) / (drop - fall)),
    fy = t < drop ? h : Math.max(0, 90 - 0.5 * 2600 * Math.max(0, t - drop) ** 2),
    v = knock(fly(t, [[fall, 900, 640, 1.24], [land, 980, 640, 1.2], [LE(2) + 0.6, 1060, 620, 1.12]]), t, land, 34, 0.55),
    sq = t > land ? Math.exp(-(t - land) * 9) * Math.cos((t - land) * 26) * 0.16 : 0;
  return (
    <g>
      <Paint />
      <World id="bedroom" v={v}>
        <Clock t={t} x={620} y={118} r={66} h={7} m={3} mood="shock" />
        <Mat t={t} x={760 - (t - fall) * 130} y={1010} />
        <ellipse cx={X} cy={1012} rx={air ? 120 : 210} ry={14} fill="#33507d" opacity={0.25} />
        <Clack t={t} a={land} x={X + 20} y={880} r={290} c="#ffe14a" n={12} />
        {air ? (
          <Kid t={t} id="slip" x={X} y={1000 - fy} gh={680} mood="shock" a={mix(-14, 12, pr(t, fall, land, lin)) + sn(t, 0.4) * 3} lx={0.4} ly={0.8} />
        ) : (
          <g transform={`translate(${X} 1016) scale(${1 + sq} ${1 - sq})`}>
            <Kid t={t} id="sit" x={0} y={0} gh={680} mood={t < land + 0.45 ? 'shock' : 'worry'} lx={-0.5} ly={0.3} a={sn(t, 1.4) * 2} />
          </g>
        )}
        <Poof t={t} a={land} x={X - 20} y={1020} r={130} n={11} c="#ffffff" />
        <Gleam t={t} y0={900} y1={1060} n={6} />
      </World>
      <Say t={t} a={land} x={1390} y={260} s={170} c={C.mag} r={5}>BUMP!</Say>
    </g>
  );
};

/* 3  To walk, your foot pushes back on the floor. Friction ... sends you forward. No grip, no step. */
const S3: React.FC<T> = ({t}) => {
  const near = wd(3, 'Friction') - 0.12,
    zip = wd(3, 'sends') - 0.05,
    today = wd(3, 'No') - 0.1,
    slipT = wd(3, 'no', 2) + 0.1,
    land = wd(3, 'step.') + 0.12;
  if (t < near) {
    const gh = 860,
      k = gh / 1480,
      push = wd(3, 'pushes') - 0.1,
      // a step lands just before "pushes" and stays under the camera
      d = STRIDE * k * (2 + 0.5 * kf(t, [[L(3) - 0.5, -2], [push - 0.1, 0.02], [near, 0.78]], lin)),
      v = fly(t, [[L(3) - 0.5, 960, 600, 1.05], [wd(3, 'your') - 0.1, 960, 620, 1.1], [push + 0.2, 940, 800, 1.75], [near, 930, 800, 1.85]]);
    return (
      <g>
        <Paint />
        <Band id="school" x={1500 + d * 0.5} v={{...v, z: 1 + (v.z - 1) * 0.6, cy: v.cy - 60}} d={1} />
        <Layer v={v}>
          <Road x={d} top={880} kerb={1120} road={1140} />
          <Walkers t={t} x={960} y={968} gh={gh} d={d} fs={0.74} back={pr(t, push, push + 0.4, back)} mood="happy2" />
        </Layer>
        <Day t={t} a={L(3) - 0.2} x={300} />
        <Say t={t} a={push} b={near} x={1450} y={960} s={82} c={C.foot} r={-2}>foot pushes back</Say>
      </g>
    );
  }
  if (t < today) {
    const d0 = pr(t, near, zip, lin) * 0.34,
      gh = mix(1500, 820, pr(t, zip, zip + 0.6)),
      k = gh / 1480,
      turns = 3.08 + d0 * 0.5 + (t > zip ? 1.25 * (t - zip) + 0.35 * Math.min(0.6, t - zip) : 0),
      d = STRIDE * k * turns,
      ground = turns * 700,
      y = mix(960, 980, pr(t, zip, zip + 0.6));
    return (
      <g>
        <Paint />
        <Band id="school" x={1200 + ground * 0.45} v={still(t, 960, mix(760, 600, pr(t, zip, zip + 0.6)), mix(1.55, 1.1, pr(t, zip, zip + 0.6)))} d={1} />
        <Road x={ground} top={856} kerb={1240} road={1300} />
        <Wind t={t} n={14} o={pr(t, zip + 0.1, zip + 0.5)} y1={820} />
        <Walkers t={t} x={mix(860, 900, pr(t, zip, today))} y={y} gh={gh} d={d} fs={1.62 * (gh / 1500)} fm={t > zip ? 'happy2' : 'sly'} fwd={pr(t, wd(3, 'stops') - 0.1, wd(3, 'stops') + 0.3, back)} back={t < zip ? 1 : 0} mood="happy" lean={t > zip ? 5 : 0} />
        <Say t={t} a={near + 0.05} b={zip} x={1520} y={110} s={92} c={C.fric} r={-2}>friction grips</Say>
        <Say t={t} a={wd(3, 'forward.') - 0.05} x={1480} y={220} s={135} c={C.fric} r={-3}>FORWARD!</Say>
        <Day t={t} a={L(3) - 0.2} x={300} />
      </g>
    );
  }
  // today: running like mad, going nowhere
  const run = (t - today) * 3.1,
    feet: [Foot, Foot] = [0, 0.5].map((o) => {
      const g = (run + o) * Math.PI * 2;
      return {x: Math.cos(g) * 175, up: Math.max(0, -Math.sin(g)) * 120, a: 18 + Math.cos(g) * -24};
    }) as [Foot, Foot],
    v = knock(fly(t, [[today, 960, 640, 1.22], [land, 980, 650, 1.26], [LE(3) + 0.6, 1000, 660, 1.3]]), t, land, 30);
  return (
    <g>
      <Paint />
      <World id="bedroom" v={v}>
        <Clock t={t} x={620} y={118} r={66} h={7} m={4 + (t - today) * 2} mood={t > slipT ? 'laugh' : 'sly'} />
        <Mat t={t} x={330 - (t - today) * 22} y={1018} />
        <Fric t={t} x={800} y={1010} s={0.95} ghost L={[66, -92]} R={[86, -44]} o={t < slipT ? 0.9 : 0} />
        <Clack t={t} a={land} x={1010} y={880} r={290} c="#ffe14a" n={12} />
        {t < slipT ? (
          <g>
            <Boy t={t} x={960} y={1004} gh={700} feet={feet} lean={8 + sn(t, 0.32) * 3} armL={Math.sin(run * Math.PI * 2) * 44} armR={-Math.sin(run * Math.PI * 2) * 44} mood="worry" lx={0.8} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${840 - i * 26} ${930 + i * 22}a${120 + i * 26} ${70 + i * 10} 0 0 1 ${240 + i * 52} 0`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeDasharray="60 90" strokeDashoffset={-t * 900 - i * 40} opacity={0.9} />
            ))}
          </g>
        ) : t < land ? (
          <Kid t={t} id="slip" x={990} y={1000 - Math.max(0, 80 - 0.5 * 3400 * (t - slipT) ** 2 * 0.6)} gh={690} mood="shock" a={6} />
        ) : (
          <Kid t={t} id="sit" x={1000} y={1018} gh={690} mood="sour" lx={-0.8} ly={0.2} a={sn(t, 1.6) * 1.6} />
        )}
        <Poof t={t} a={land} x={980} y={1022} r={125} n={11} c="#ffffff" />
      </World>
      <Day t={t} a={today} x={300} today />
      <Say t={t} a={wd(3, 'grip,') - 0.05} b={slipT} x={1500} y={230} s={140} c={C.foot} r={-3}>no grip</Say>
      <Say t={t} a={wd(3, 'step.')} x={1400} y={250} s={150} c={C.mag} r={4}>no step</Say>
    </g>
  );
};

/* ---- the world of tiny bumps: a row of floor hills, and the sole of a shoe coming down on them ---- */
const BR = 128,
  GAP = BR * 2.04,
  FLOOR = 884,
  LOCK = FLOOR + BR * 0.3, // where the hills of the shoe fill the valleys of the floor
  CLEAR = FLOOR - BR * 0.6 - 5; // where the tips just miss each other
const Hills: React.FC<{t: number; up?: (i: number) => number; mood?: Mood | ((i: number) => Mood); lx?: number | ((x: number) => number); hat?: number; tip?: (x: number) => number; x?: number}> = ({t, up = () => 1, mood = 'calm', lx = 0, hat = 0, tip, x = 0}) => (
  <g>
    {[...Array(11)].map((_, i) => {
      const X = (i - 1) * GAP + 46 + x;
      return (
        <g key={i} transform={`translate(0 ${(1 - up(i)) * 200})`}>
          <Bump t={t} x={X} y={FLOOR} r={BR} mood={typeof mood === 'function' ? mood(i) : mood} lx={typeof lx === 'function' ? lx(X) : lx} seed={i} hat={hat} tip={tip ? tip(X) : 0} />
        </g>
      );
    })}
    <rect x={-300} y={FLOOR + BR - 6} width={2600} height={400} fill="#8fd6d2" />
    <path d={`M-300 ${FLOOR + BR - 4}H2300`} stroke={INK} strokeWidth={6} />
    <path d={`M-300 ${FLOOR + BR + 22}H2300`} stroke="#d9fbf6" strokeWidth={10} opacity=".8" />
  </g>
);
const Sole: React.FC<{t: number; x: number; y: number; mood?: Mood; lx?: number | ((x: number) => number); hat?: number; tip?: (x: number) => number; thick?: number}> = ({t, x, y, mood = 'calm', lx = 0, hat = 0, tip, thick = 300}) => {
  const off = ((x % GAP) + GAP) % GAP,
    top = y - BR;
  return (
    <g>
      {[...Array(11)].map((_, i) => {
        const X = (i - 2) * GAP + 46 + off,
          id = Math.round((X - x) / GAP);
        return <Bump key={id} t={t} x={X} y={y} r={BR} sole mood={mood} lx={typeof lx === 'function' ? lx(X) : lx} seed={id * 3 + 50} hat={hat} tip={tip ? tip(X) : 0} />;
      })}
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
        <rect x={-300} y={top - thick * 0.62} width={2600} height={thick * 0.62 + 6} fill="#ff8f7a" />
        <rect x={-300} y={top - thick} width={2600} height={thick * 0.4} fill="#f8fbff" />
        <path d={`M-300 ${top - thick * 0.6 + 26}H2300`} stroke="#ffc9bd" strokeWidth={12} opacity=".9" />
        <path d={`M-300 ${top - thick * 0.8}H2300`} stroke="#2b62b4" strokeWidth={13} strokeDasharray="60 34" strokeDashoffset={-x} />
        <path d={`M-300 ${top + 3}H2300`} stroke="#ff8f7a" strokeWidth={14} />
      </g>
    </g>
  );
};
const nearest = (a: number, x: number) => {
  const q = ((((a - x) % GAP) + GAP * 1.5) % GAP) - GAP / 2;
  return q;
};

/* 4  Even a shiny floor is covered in tiny bumps ... like strangers in a lift. */
const S4: React.FC<T> = ({t}) => {
  const dive = wd(4, 'covered') + 0.05,
    in1 = wd(4, 'tiny') - 0.02,
    sole = wd(4, 'So') - 0.1,
    lock = wd(4, 'lock') + 0.1,
    today = wd(4, 'Today,') - 0.1,
    lift = wd(4, 'like') + 0.12;
  if (t < today) {
    const p = pr(t, dive, in1 + 0.05, ei),
      lx0 = kf(t, [[L(4) - 0.4, 1420], [wd(4, 'shiny'), 1240], [dive, 1120]]),
      ly0 = 800 + sn(t, 2.2) * 12,
      r0 = 190,
      R = r0 + p * 1500,
      cx = mix(lx0, 960, p),
      cy = mix(ly0, 640, p),
      q = mix(0.33, 1, pr(t, dive, in1 + 0.05));
    const y = kf(t, [[sole, -180], [sole + 0.55, 470], [wd(4, 'Normally,'), 500], [lock - 0.22, 540], [lock, LOCK], [today, LOCK]], (z) => z * z * (3 - 2 * z)),
      tight = t > lock,
      sx = GAP / 2 + (t < lock ? (1 - pr(t, sole, lock - 0.1)) * -130 : t > lock + 0.35 ? Math.sin(t * 44) * 3 : 0),
      v = knock(fly(t, [[in1, 960, 600, 1.1], [wd(4, 'foot.'), 960, 560, 1.03], [lock + 0.2, 960, 660, 1.22], [today, 960, 660, 1.26]]), t, lock, 26);
    const grow = (i: number) => popIn(t, in1 - 0.35 + Math.abs(i - 4.6) * 0.09, 0.45);
    const deep = (
      <g>
        <Place id="bumps" v={v} d={0.5} />
        <Motes t={t} n={24} c="#ffffff" o={0.9} r={5} />
        <Layer v={v}>
          {t > sole - 0.1 && <Sole t={t} x={sx} y={y} mood={tight ? 'happy' : t > lock - 0.4 ? 'shock' : 'happy2'} />}
          {tight && t < lock + 0.7 && [0, 1, 2, 3, 4, 5].map((i) => <Clack key={i} t={t} a={lock + 0.02 + i * 0.03} x={170 + i * GAP + 5} y={FLOOR - 30} r={150} c="#ffe14a" n={9} />)}
          <Hills t={t} up={grow} mood={tight ? 'laugh' : t > sole + 0.2 ? 'shock' : (i) => (i % 3 ? 'happy2' : 'calm')} lx={0.1} />
          <Force t={t} x={1130} y={LOCK - BR - 90} a={0} l={330} c={C.foot} p={pr(t, lock + 0.35, lock + 0.6, back)} />
          <Force t={t} x={790} y={LOCK - BR - 90} a={180} l={330} c={C.fric} p={pr(t, lock + 0.5, lock + 0.75, back)} />
        </Layer>
      </g>
    );
    return (
      <g>
        <Paint />
        {p < 1 && (
          <g>
            <World id="bedroom" v={fly(t, [[L(4) - 0.5, 1010, 680, 1.36], [dive, 1080, 760, 1.55]])}>
              <Kid t={t} id="sit" x={690} y={1016} gh={660} mood={t < wd(4, 'shiny') ? 'sour' : 'shock'} lx={0.9} ly={0.6} />
              <Gleam t={t} y0={880} y1={1060} n={12} />
            </World>
          </g>
        )}
        {p < 1 ? (
          <g>
            <Lens id="glass" x={cx} y={cy} r={R} handle>
              <g transform={`translate(${cx} ${cy}) scale(${q}) translate(-960 -760)`}>{deep}</g>
            </Lens>
            {p < 0.5 && <Hand x={cx + Math.cos(0.733) * R * 1.62} y={cy + Math.sin(0.733) * R * 1.5} s={1.1} a={-46} shape="claw" band />}
          </g>
        ) : (
          deep
        )}
        <Say t={t} a={in1 + 0.25} b={sole - 0.05} x={960} y={220} s={124} c="#1c97a5">tiny bumps!</Say>
        {t > in1 + 0.1 && t < sole + 0.4 && (
          <g transform={`translate(1560 ${490 + sn(t, 3) * 6}) scale(${popIn(t, in1 + 0.3) * (1 - pr(t, sole + 0.2, sole + 0.4, ei))}) rotate(4)`}>
            <rect x={-250} y={-44} width={500} height={88} rx={44} fill="#fff" stroke={INK} strokeWidth={6} />
            <text textAnchor="middle" y={14} fontFamily={fontFamily} fontWeight={800} fontSize={39} fill={INK}>HUGELY MAGNIFIED</text>
          </g>
        )}
        {t > wd(4, 'your') - 0.1 && t < lock + 0.4 && (
          <g transform={`translate(960 ${Math.max(84, proj(v, 0, y - BR - 92)[1])}) scale(${popIn(t, wd(4, 'your') - 0.05) * (1 - pr(t, lock + 0.1, lock + 0.35, ei))})`}>
            <rect x={-330} y={-52} width={660} height={104} rx={52} fill="#fff" stroke={INK} strokeWidth={6} />
            <text textAnchor="middle" y={17} fontFamily={fontFamily} fontWeight={800} fontSize={50} fill={INK}>THE SOLE OF A SHOE</text>
          </g>
        )}
        <Say t={t} a={lock} x={960} y={190} s={160} c={C.fric}>LOCKED!</Say>
      </g>
    );
  }
  if (t < lift) {
    const x = GAP * 0.62 + (t - today) * 330,
      y = mix(LOCK, CLEAR, pr(t, today - 0.4, today + 0.02)),
      v = fly(t, [[today, 960, 680, 1.24], [lift, 960, 650, 1.12]]),
      tipF = (X: number) => cl(1 - Math.abs(nearest(x + 46, X)) / 90);
    return (
      <g>
        <Paint />
        <Place id="glass" v={v} d={0.6} />
        <Layer v={v}>
          <Sole t={t} x={x} y={y - 78} mood="calm" lx={(X) => cl(nearest(46, X) / 90, -1, 1)} hat={0} thick={230} />
          <Hills t={t} mood="calm" lx={(X) => cl(nearest(x + 46, X) / 90, -1, 1)} hat={0.78} tip={tipF} />

        </Layer>
        <Wind t={t} n={8} o={0.7} y0={520} y1={760} v={-0.5} />
        <Day t={t} a={today} x={300} today />
        <Say t={t} a={wd(4, 'pass')} x={1230} y={170} s={112} c={C.foot} r={-2}>excuse me!</Say>
      </g>
    );
  }
  // the glass lift
  const up = t - lift,
    open = pr(t, lift - 0.05, lift + 0.4),
    v: View = {cx: 960, cy: 730 - up * 170, z: 1.5, r: 0},
    look = kf(t, [[lift + 0.6, 0], [lift + 0.8, 1], [lift + 1.15, 1], [lift + 1.3, -0.6], [lift + 1.9, -0.6]]);
  return (
    <g>
      <Paint />
      <World id="skywell" v={v} />
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
        <rect x={330} y={130} width={1260} height={810} fill="#eafaff" opacity=".28" stroke="none" />
        <path d="M750 130V940M1170 130V940" stroke="#fff" strokeWidth={18} />
        <path d="M430 210L330 420M480 210L330 540M1290 220L1190 420" stroke="#fff" strokeWidth={20} opacity=".6" strokeLinecap="round" />
        <rect x={330} y={600} width={1260} height={26} rx={13} fill="url(#qBrass)" />
        <path d="M200 -40H1720V146H200Z" fill="url(#qSteel)" />
        <rect x={810} y={14} width={300} height={104} rx={20} fill="#fff" />
        <path d="M200 936H1720V1140H200Z" fill="url(#qSteel)" />
        <path d="M330 962H1590" stroke="#fff" strokeWidth={10} />
      </g>
      <path d={`M860 ${88 - ((up * 60) % 26)}l28 -34l28 34`} fill="none" stroke={C.mag} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <text x={1010} y={94} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={84} fill={INK}>{3 + Math.floor(up * 1.1)}</text>
      <Bump t={t} x={690} y={824} r={190} mood={look > 0.5 ? 'shock' : 'calm'} lx={look > 0.5 ? 1 : look < 0 ? -1 : 0} hat={0.8} seed={1} />
      <Bump t={t} x={1230} y={824} r={190} pink mood={look > 0.5 ? 'shock' : 'calm'} lx={look > 0.5 ? -1 : look < 0 ? 1 : 0} hat={0.8} seed={4} />
      <Suitcase x={452} y={862} s={0.95} />
      <Suitcase x={1470} y={862} s={0.95} />
      <g stroke={INK} strokeWidth={6}>
        <rect x={-460 - open * 640} y={-30} width={1420} height={1140} fill="url(#qSteel)" />
        <rect x={960 + open * 640} y={-30} width={1420} height={1140} fill="url(#qSteel)" />

      </g>
      <Say t={t} a={wd(4, 'strangers')} x={960} y={330} s={120} c={C.foot}>awkward...</Say>
    </g>
  );
};

/** a big shoelace bow. q = 1 tied, 0 fallen open */
const Bow: React.FC<{t: number; x: number; y: number; s: number; q: number}> = ({t, x, y, s, q}) => {
  const w = sn(t, 0.9) * 6 * (1 - q),
    loop = (d: number) =>
      `M0 0C${d * mix(40, 34, q)} ${mix(30, -70, q)} ${d * mix(120, 112, q)} ${mix(20, -72, q)} ${d * mix(150, 108, q)} ${mix(70, -8, q) + w}` + (q > 0.02 ? `C${d * mix(170, 104, q)} ${mix(90, 34, q)} ${d * mix(190, 40, q)} ${mix(100, 22, q)} ${d * mix(214, 0, q)} ${mix(108, 0, q)}` : `C${d * 170} 90 ${d * 190} 100 ${d * 214} 108`),
    tail = (d: number) => `M0 0Q${d * 30} 40 ${d * mix(74, 52, q)} ${mix(96, 84, q) - w}`;
  const line = (p: string) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={p} stroke={INK} strokeWidth={26} />
      <path d={p} stroke="#fff" strokeWidth={15} />
      <path d={p} stroke="#cfdbe8" strokeWidth={4} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {line(tail(-1))}
      {line(tail(1))}
      {line(loop(-1))}
      {line(loop(1))}
      <ellipse rx={20} ry={17} fill="#fff" stroke={INK} strokeWidth={6} opacity={cl(q * 4)} />
    </g>
  );
};

/* 5  You turn the door knob. Only your hand turns ... You reach for your toothbrush. It leaves. */
const S5: React.FC<T> = ({t}) => {
  const near = wd(5, 'knob.') + 0.12,
    twist = wd(5, 'hand') - 0.05,
    lace = wd(5, 'tie') - 0.22,
    un = wd(5, 'untie') - 0.02,
    brush = wd(5, 'reach') - 0.22,
    grab = wd(5, 'toothbrush.') + 0.1,
    go = wd(5, 'leaves.') + 0.02;
  if (t < lace) {
    const close = t > near,
      turn = t < twist ? sn(t, 0.7) * 5 : 44 * Math.sin((t - twist) * 5.2),
      v = close ? fly(t, [[near, 1330, 560, 2.3], [lace, 1350, 560, 2.55]]) : fly(t, [[L(5) - 0.5, 1130, 640, 1.2], [near, 1240, 600, 1.42]]);
    const gh = 621;
    return (
      <g>
        <Paint />
        {close ? (
          <g>
            <World id="bedroom" v={still(t, 1000, 520, 1.55)} />
            <Layer v={v}>
              <RoomDoor>
                <Knob t={t} x={KNOB[0]} y={KNOB[1]} r={66} mood={t > twist + 0.7 ? 'laugh' : 'sly'} />
              </RoomDoor>
              <Hand x={KNOB[0]} y={KNOB[1]} s={1.0} a={-38 + turn} shape="claw" band arm={600} />
              {t > twist && [-1, 1].map((d) => (
                <path key={d} d="M-128 -60A142 142 0 0 1 -60 -128" fill="none" stroke={C.foot} strokeWidth={13} strokeLinecap="round" transform={`translate(${KNOB[0]} ${KNOB[1]}) rotate(${turn + (d > 0 ? 90 : 0)})`} opacity={0.9} />
              ))}
            </Layer>
            <Say t={t} a={wd(5, 'Only')} x={400} y={150} s={88} c={C.foot} r={-3}>only the hand!</Say>
          </g>
        ) : (
          <World id="bedroom" v={v}>
            <Clock t={t} x={620} y={118} r={66} h={7} m={10} mood="calm" />
            <Mat t={t} x={260 - (t - L(5)) * 24} y={1024} />
            <RoomDoor>
              <Knob t={t} x={KNOB[0]} y={KNOB[1]} />
              <Note x={1645} y={1010} a={-86} s={1.2} />
            </RoomDoor>
            <Kid t={t} id="reach" x={mix(1120, 1216, pr(t, L(5) - 0.3, wd(5, 'turn'), eo))} y={1010} gh={gh} mood="calm" lx={0.9} ly={0.2} />
          </World>
        )}
      </g>
    );
  }
  if (t < brush) {
    // tie, admire, tug, watch it fall open; and again, faster
    const tie1 = pr(t, lace + 0.15, wd(5, 'laces.') + 0.15, eo),
      open1 = pr(t, un, un + 0.5, back),
      again = un + 0.72,
      tie2 = pr(t, again, again + 0.25, eo),
      open2 = pr(t, again + 0.32, again + 0.62, back),
      q = cl(t < un ? tie1 : t < again ? 1 - open1 : t < again + 0.32 ? tie2 : 1 - open2),
      spread = 128 + 60 * (1 - q) + 40 * pr(t, un - 0.2, un) * (1 - pr(t, un, un + 0.3)),
      v = fly(t, [[lace, 960, 600, 1.12], [un, 960, 560, 1.28], [brush, 960, 580, 1.2]]),
      bx = 1010,
      by = 640;
    const s = 2.7;
    return (
      <g>
        <Paint />
        <World id="bedroom" v={still(t, 1450, 800, 1.55)} />
        <Layer v={v}>
          <BigLeg x={860} y={966} s={s} t={t} />
          <Gleam t={t} y0={930} y1={1040} n={6} />
          <Bow t={t} x={bx} y={by} s={1.5} q={q} />
          {[-1, 1].map((d) => (
            <Hand key={d} x={bx + d * (spread + 60)} y={by + mix(40, -22, q)} s={1.35} a={d * -30 + sn(t, 0.5, d * 0.2) * 5} flip={d < 0} shape="pinch" />
          ))}
          {t > un && t < un + 0.5 && <Sparks t={t} n={7} x={bx - 180} y={by - 170} w={360} h={240} r={32} c="#fff" />}
        </Layer>
        <Say t={t} a={un} x={1480} y={190} s={130} c={C.mag} r={4}>untied!</Say>
      </g>
    );
  }
  // the toothbrush squirts out of his fingers like wet soap and goes through the open window
  const gh = 700,
    bx = 850,
    y0 = 1036,
    [hx, hy] = at('reach', bx, y0, gh, 895, 420),
    f = t - go,
    path = (q: number): [number, number, number, number] => [hx + 40 + 250 * q, hy - 330 * q + 130 * q * q, -24 + 360 * q, 1 / (1 + q * 1.3)],
    held = t > grab,
    [px, py, pa, ps] = f > 0 ? path(f) : [mix(1210, hx + 34, pr(t, grab - 0.1, grab + 0.25)), mix(500, hy - 6, pr(t, grab - 0.1, grab + 0.25)), mix(-78, -24, pr(t, grab - 0.1, grab + 0.25)), 1],
    f2 = f - 0.42,
    v = fly(t, [[brush, 1040, 600, 1.3], [grab, 1080, 560, 1.44], [go, 1100, 540, 1.42], [go + 0.5, 1080, 560, 1.14], [LE(5) + 0.6, 1090, 560, 1.16]]);
  const Sash = (
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <path d="M1062 122H1346V618H1062Z" fill="none" stroke="#fff" strokeWidth={16} />
      <path d="M1066 120L1010 60V690L1066 620Z" fill="#e6f7ff" fillOpacity=".65" />
      <path d="M1066 120L1010 60V690L1066 620Z" fill="none" stroke="#fff" strokeWidth={12} />
      <path d="M1074 112L1002 44V706L1074 628Z" fill="none" />
    </g>
  );
  return (
    <g>
      <Paint />
      <World id="bedroom" v={v}>
        <Clock t={t} x={620} y={118} r={66} h={7} m={14} mood={f > 0 ? 'shock' : 'calm'} />
        {f > 0.55 && <Brush t={t} x={px} y={py} a={pa} s={ps * 0.72} mood="happy2" />}
        {f2 > 0.55 && <Paste t={t} x={hx + 60 + 230 * f2} y={path(f2)[1] + 20} a={f2 * -250} s={0.7 / (1 + f2 * 1.3)} />}
        {Sash}
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          {f2 < 0 && <Paste t={t} x={1258} y={574} a={-94} s={0.62} />}
          {t < grab - 0.1 && <Brush t={t} x={1210} y={500} a={-78} s={0.72} mood="worry" />}
          <path d="M1176 566H1290L1280 650H1186Z" fill="url(#qPillow)" />
          <path d="M1290 586q34 2 26 28q-6 20 -32 18" fill="none" strokeWidth={9} />
          <path d="M1190 590H1276" stroke="#fff" strokeWidth={7} />
        </g>
        <Kid t={t} id={f > 0.62 ? 'slip' : 'reach'} x={f > 0.62 ? bx - 40 : bx} y={f > 0.62 ? y0 - 14 - Math.max(0, 60 - (f - 0.62) ** 2 * 700) : y0} gh={gh} mood={f > 0 ? 'shock' : held ? 'happy2' : 'calm'} lx={0.9} ly={f > 0 ? -0.6 : 0} a={f > 0 && f <= 0.62 ? -f * 9 : 0} />
        {t >= grab - 0.1 && f <= 0.55 && <Brush t={t} x={px} y={py} a={pa} s={ps * 0.72} mood={f > 0 ? 'happy2' : 'shock'} />}
        {f2 > 0 && f2 <= 0.55 && <Paste t={t} x={hx + 60 + 230 * f2} y={path(f2)[1] + 20} a={f2 * -250} s={0.7 / (1 + f2 * 1.3)} />}
        <Clack t={t} a={go} x={hx + 40} y={hy} r={110} c="#ffe14a" />
      </World>
      <Say t={t} a={go} x={1560} y={250} s={150} c={C.foot} r={4}>Bye!</Say>
    </g>
  );
};

/* 6  But your pillow still falls. Gravity ... pulls without touching. Friction ... needs two touching surfaces. */
const S6: React.FC<T> = ({t}) => {
  const falls = wd(6, 'falls.') - 0.02,
    slow = wd(6, 'Gravity') - 0.12,
    con = wd(6, 'Friction') - 0.12,
    touch = wd(6, 'touching', 2) + 0.05;
  if (t < slow) {
    const y0 = 232,
      g = 2900,
      down = (o: number) => Math.min(o, y0 + 0.5 * g * Math.max(0, t - falls) ** 2),
      hit = falls + Math.sqrt((2 * (940 - y0)) / g),
      sq = t > hit ? Math.exp(-(t - hit) * 7) * Math.cos((t - hit) * 24) * 0.34 : 0,
      open = pr(t, falls - 0.03, falls + 0.14, eo),
      v = knock(fly(t, [[L(6) - 0.5, 960, 420, 1.26], [falls - 0.1, 960, 400, 1.3], [hit, 960, 660, 1.16], [slow, 960, 640, 1.12]]), t, hit, 22);
    return (
      <g>
        <Paint />
        <World id="skywell" v={v}>
          <Kid t={t} id="sit" x={420} y={1040} gh={560} mood={t > falls ? 'shock' : 'calm'} lx={0.8} ly={t < hit ? -0.9 : 0.5} />
          {/* a shelf with a trapdoor */}
          <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <path d="M640 -80V300M1290 -80V300" stroke="#fff" strokeWidth={15} />
            <path d="M632 -80V300M648 -80V300M1282 -80V300M1298 -80V300" strokeWidth={5} />
            <rect x={616} y={298} width={326} height={24} rx={8} fill="url(#qCrate)" transform={`rotate(${open * 88} 630 310)`} />
            <rect x={988} y={298} width={326} height={24} rx={8} fill="url(#qCrate)" transform={`rotate(${open * -88} 1300 310)`} />
          </g>
          {[760, 985, 1180].map((x) => <Poof key={x} t={t} a={hit} x={x} y={1022} r={70} n={8} c="#fff" />)}
          <Pillow t={t} x={760} y={down(948)} s={0.95} sq={t > hit ? sq : 0} mood={t > falls ? 'shock' : 'calm'} />
          <Slipper x={985} y={down(990) + (t < falls ? 24 : cl((t - falls) / 0.2) * 0 + 24)} s={0.92} />
          <Lemon x={1180} y={down(978) + 10} s={0.88} />
        </World>
        <Wind t={t} n={10} a={90} o={t > falls && t < hit + 0.1 ? 0.8 : 0} v={2} />
        <Say t={t} a={hit} x={960} y={250} s={160} c={C.grav} r={-3}>still falls!</Say>
      </g>
    );
  }
  if (t < con) {
    const k = pr(t, slow - 0.2, con, (x) => x * (0.55 + 0.45 * x)),
      cy = mix(330, 700, k),
      Y = mix(300, 640, k),
      arrows = (i: number) => pr(t, wd(6, 'Gravity') + 0.1 + i * 0.14, wd(6, 'Gravity') + 0.5 + i * 0.14, back),
      v = fly(t, [[slow, 960, 330, 1.45], [con, 960, 700, 1.4]]);
    const ph = pr(t, wd(6, 'without'), wd(6, 'without') + 0.4);
    return (
      <g>
        <Paint />
        <World id="skywell" v={{...v, cy}}>
          <Kid t={t} id="sit" flip x={1450} y={1046} gh={560} mood="shock" lx={0.7} ly={-0.9} />
          {[0, 1, 2].map((i) => {
            const x = [700, 960, 1190][i];
            return (
              <g key={i}>
                {[0, 1, 2].map((j) => <path key={j} d={`M${x - 46 + j * 46} ${Y - 130 - j * 14}v-${40 + 24 * (j % 2)}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity=".85" />)}
                <Force t={t} x={x} y={Y + [70, 48, 58][i]} a={90} l={[210, 150, 120][i]} w={36} c={C.grav} p={arrows(i)} />
              </g>
            );
          })}
          <Pillow t={t} x={700} y={Y} s={0.95} a={sn(t, 3) * 3} mood="happy2" />
          <Slipper x={960} y={Y + 8} s={0.95} a={sn(t, 3.4, 0.2) * 4} />
          <Lemon x={1190} y={Y} s={0.9} a={sn(t, 2.8, 0.5) * 5} />
          {ph > 0 && (
            <g opacity={ph}>
              <path d={`M960 ${Y + 250}V1000`} stroke="#fff" strokeWidth={22} />
              <path d={`M900 ${Y + 246}H1020M900 1004H1020M960 ${Y + 250}V1000`} stroke={C.mag} strokeWidth={9} strokeDasharray="none" strokeLinecap="round" />
            </g>
          )}
        </World>
        <Say t={t} a={wd(6, 'non-contact')} x={960} y={165} s={112} c={C.grav}>non-contact force</Say>
        {t > slow + 0.1 && t < wd(6, 'non-contact') && (
          <g transform={`translate(330 170) scale(${popIn(t, slow + 0.1)}) rotate(-4)`}>
            <rect x={-190} y={-42} width={380} height={84} rx={42} fill="#fff" stroke={INK} strokeWidth={6} />
            <text textAnchor="middle" y={14} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={INK}>SLOW MOTION</text>
          </g>
        )}
        <Point t={t} a={wd(6, 'without') + 0.1} x={960} y={proj({...v, cy}, 0, (Y + 1250) / 2)[1]} dx={-300} dy={96} s={48}>
          nothing touching
        </Point>
      </g>
    );
  }
  // a normal day on the shiny floor: with a gap he can do nothing, with contact he grips
  const lower = pr(t, wd(6, 'two') - 0.1, touch, ei),
    fy = 960,
    cy = mix(720, fy - 4, lower) + (lower < 1 ? sn(t, 1.7) * 8 : 0),
    grip = t > touch,
    boyIn = pr(t, touch - 0.1, touch + 0.4, eo),
    shove = grip ? Math.sin(t * 46) * 2 : 0,
    v = knock(fly(t, [[con, 960, 620, 1.16], [touch, 960, 660, 1.2], [LE(6) + 0.6, 960, 690, 1.3]]), t, touch, 20),
    cx = 940;
  return (
    <g>
      <Paint />
      <World id="glass" v={v}>
        <g opacity=".22" transform={`translate(0 ${2 * fy + 6}) scale(1 -1)`}>
          <Crate x={cx} y={cy} w={360} h={420} text="LUNCH" />
        </g>
        {/* the rope that holds the box up */}
        {[-1, 1].map((d) => <path key={d} d={`M${cx + d * 130} ${cy - 418}L${cx} ${cy - 540}V-100`} stroke={INK} strokeWidth={9} fill="none" opacity={grip ? 1 - pr(t, touch, touch + 0.25) : 1} />)}
        <Crate x={cx + shove} y={cy} w={360} h={420} text="LUNCH" />
        <path d={`M${cx - 330} ${fy + 4}H${cx + 520}`} stroke="#28b5c4" strokeWidth={14} strokeLinecap="round" opacity={pr(t, wd(6, 'two') - 0.1, wd(6, 'two') + 0.2)} />
        <path d={`M${cx - 174 + shove} ${cy - 2}H${cx + 174 + shove}`} stroke={C.mag} strokeWidth={14} strokeLinecap="round" opacity={pr(t, wd(6, 'two') - 0.1, wd(6, 'two') + 0.2)} />
        {grip && <Kid t={t} id="reach" x={cx - 180 - (at('reach', 0, 0, 560, 895, 420)[0] + 22) - (1 - boyIn) * 500} y={fy + 8} gh={560} mood="worry" lx={0.9} ly={0.4} a={5} />}
        <Fric t={t} x={cx + (grip ? 180 + 86 : 70)} y={fy + 6 - (lower > 0 ? 0 : Math.abs(Math.sin((t - con) * 7)) * 34)} s={1.15} flip={grip} mood={grip ? 'happy2' : t < wd(6, 'needs') ? 'worry' : 'calm'} ly={grip ? 0 : -0.9} lx={grip ? 0.8 : 0}
          hat={grip ? 'cap' : 'cap'} go={0} lean={grip ? 9 : 0} L={grip ? [84, -112] : [-88, -150 + sn(t, 0.5) * 10]} R={grip ? [84, -46] : [88, -150 - sn(t, 0.5) * 10]} aL={grip ? 88 : -16} aR={grip ? 92 : 16} gL={grip ? 'grip' : 'open'} gR={grip ? 'grip' : 'open'} squash={lower > 0.86 && !grip ? 0.25 : 0} />
        <Force t={t} x={cx - 130} y={cy - 345} a={0} l={250} w={38} c={C.foot} p={pr(t, touch + 0.2, touch + 0.5, back)} />
        <Force t={t} x={cx + 130} y={cy - 52} a={180} l={250} w={38} c={C.fric} p={pr(t, touch + 0.35, touch + 0.65, back)} />
        <Clack t={t} a={touch} x={cx} y={fy} r={260} c="#ffe14a" n={14} />
      </World>
      <Day t={t} a={con} x={300} />
      <Say t={t} a={wd(6, 'contact')} b={touch - 0.1} x={1490} y={185} s={88} c={C.fric}>contact force</Say>
      <Say t={t} a={touch} x={1440} y={185} s={130} c={C.fric}>touching!</Say>
    </g>
  );
};

/* 7  The fridge magnet uses a non-contact force, too ... Down it slides, with your timetable. */
const S7: React.FC<T> = ({t}) => {
  const snap = wd(7, 'force,') - 0.02,
    cliff = wd(7, 'It') - 0.12,
    but = wd(7, 'But') - 0.1,
    leave = wd(7, 'up.') + 0.2,
    slide = wd(7, 'Down') - 0.02,
    wide = wd(7, 'with') - 0.18;
  const bowl = (
    <g transform={`translate(${150 + (t - 69.5) * 42} 690)`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <circle cx={-26} cy={-62} r={30} fill="url(#qLemon)" />
      <circle cx={24} cy={-66} r={32} fill="url(#qPad)" />
      <path d="M-70 -52H70Q62 0 26 0H-26Q-62 0 -70 -52Z" fill="url(#qPillow)" />
      <path d="M-56 -36Q0 -24 56 -36" stroke="#fff" strokeWidth={6} fill="none" />
    </g>
  );
  if (t < cliff) {
    const gh = 700,
      bx = 850,
      by = 1040,
      [hx, hy] = at('reach', bx, by, gh, 890, 425),
      door: P = [1350, 420],
      p = pr(t, snap - 0.04, snap + 0.1, ei),
      tug = pr(t, wd(7, 'uses'), snap) * 16,
      mx = mix(hx + 26 + tug + Math.sin(t * 40) * tug * 0.12, door[0], p),
      my = mix(hy - 4, door[1], p),
      s = mix(0.95, 0.78, p),
      arr = pr(t, wd(7, 'non-contact') - 0.1, wd(7, 'non-contact') + 0.3, back) * (1 - p),
      v = knock(fly(t, [[L(7) - 0.5, 1040, 580, 1.22], [snap - 0.2, 1200, 520, 1.5], [cliff, 1240, 520, 1.52]]), t, snap + 0.1, 16);
    return (
      <g>
        <Paint />
        <World id="kitchen" v={v}>
          <Clock t={t} x={860} y={70} r={52} h={7} m={30} mood="calm" />
          {bowl}
          <Kid t={t} id="reach" x={bx} y={by} gh={gh} mood={t > snap ? 'shock' : 'happy2'} lx={0.9} a={p < 1 ? tug * 0.16 : -2} />
          <Magnet t={t} x={mx} y={my} s={s} mood={p < 1 ? 'happy2' : 'calm'} a={p < 1 ? sn(t, 0.7) * 3 : 0} />
          {[-1, 0, 1].map((d) => <Force key={d} t={t} x={mx + 74} y={my - 66 + d * 58} a={d * 7 - 6} l={118} w={24} c={C.mag} p={arr} />)}
          <Clack t={t} a={snap + 0.1} x={door[0]} y={door[1] - 40} r={150} c="#ffe14a" />
        </World>
        <Say t={t} a={wd(7, 'uses')} b={snap - 0.05} x={960} y={130} s={92} c={C.mag} r={-2}>pulls across the gap</Say>
        <Say t={t} a={snap + 0.1} x={1500} y={230} s={150} c={C.mag} r={4}>CLACK!</Say>
      </g>
    );
  }
  if (t < wide) {
    const f = Math.max(0, t - slide),
      y = 330 + 0.5 * 2300 * f * f * (f < 0.25 ? 0.6 : 1),
      hold = pr(t, wd(7, 'friction,') - 0.15, wd(7, 'friction,') + 0.15, back),
      bye = pr(t, leave, slide + 0.02),
      v = t < but ? fly(t, [[cliff, 1000, 560, 1.06], [but, 1080, 500, 1.2]]) : fly(t, [[but, 1200, 520, 1.3], [slide, 1220, 540, 1.38], [wide, 1200, 600, 1.2]]);
    return (
      <g>
        <Paint />
        <World id="fridgeworld" v={v}>
          {t < but && <Kid t={t} id="reach" x={210} y={1700} gh={1240} mood="happy2" lx={0.9} ly={-0.3} />}
          {/* the pull goes straight into the door, so it is shown as rings, not as arrows from the sides */}
          {t < but &&
            [0, 1].map((i) => {
              const q = pr(t, wd(7, 'clings') - 0.1 + i * 0.28, wd(7, 'clings') + 0.6 + i * 0.28);
              return q > 0 && q < 1 ? <circle key={i} cx={1210} cy={270} r={330 - 210 * q} fill="none" stroke={C.mag} strokeWidth={12} opacity={0.85 * Math.sin(q * Math.PI)} /> : null;
            })}
          {f > 0 && <Fric t={t} x={1210} y={330 + 408 + 196 * 1.05} s={1.05} ghost L={[-62, -200]} R={[62, -200]} />}
          <Magnet t={t} x={1210} y={y} s={1.5} mood={f > 0 ? 'shock' : bye > 0.2 ? 'worry' : 'happy2'} ly={f > 0 ? 0.8 : bye > 0.2 ? 0.9 : 0} flap={f > 0 ? 1 : 0.06} />
          {t > but && (
            <g>
              <Force t={t} x={1010} y={y + 60} a={90} l={220} c={C.grav} p={pr(t, but + 0.2, but + 0.55, back)} />
              {hold > 0 && f <= 0 && bye < 0.6 && <Force t={t} x={1410} y={y + 290} a={-90} l={220} c={C.fric} p={hold * (1 - bye)} />}
              {hold > 0 && f <= 0 && (
                <g transform={`translate(${bye * 240} ${bye * 420 + (1 - hold) * 420})`}>
                  <Fric t={t} x={1210} y={y + 408 + 196 * 1.05} s={1.05} mood={bye > 0 ? 'happy2' : 'sour'} L={[-62, bye > 0.05 ? -70 : -200]} R={[62, bye > 0.05 ? -70 : -200]} aL={bye > 0.05 ? -150 : 4} aR={bye > 0.05 ? 150 : -4} gL="grip" gR="grip" ly={-0.5} lx={0} sweat={bye <= 0} hat={bye > 0 ? 'sun' : 'cap'} />
                </g>
              )}

            </g>
          )}
        </World>
        <Wind t={t} n={10} a={-90} o={f > 0.1 ? 0.9 : 0} v={2} />
        <Say t={t} a={wd(7, 'clings') - 0.05} b={but - 0.05} x={1590} y={110} s={84} c={C.mag} r={2}>still clings!</Say>
        <Point t={t} a={but + 0.45} b={slide} x={proj(v, 985, y + 170)[0]} y={proj(v, 985, y + 170)[1]} dx={-230} dy={70} s={46}>gravity</Point>
        <Point t={t} a={wd(7, 'friction,') + 0.1} b={leave} x={proj(v, 1435, y + 170)[0]} y={proj(v, 1435, y + 170)[1]} dx={230} dy={70} s={46}>friction</Point>
        <Say t={t} a={wd(7, 'contact', 1)} b={leave + 0.1} x={420} y={160} s={90} c={C.fric} r={-2}>contact force</Say>
        <Say t={t} a={leave + 0.15} x={400} y={170} s={120} c={C.mag} r={3}>uh-oh...</Say>
      </g>
    );
  }
  const f = t - wide + 0.12,
    end = 826,
    y = Math.min(end, 360 + 0.5 * 1700 * f * f),
    hit = wide - 0.12 + Math.sqrt((2 * (end - 360)) / 1700),
    sq = t > hit ? Math.exp(-(t - hit) * 8) * Math.cos((t - hit) * 24) * 0.12 : 0,
    v = knock(fly(t, [[wide, 1130, 560, 1.2], [hit, 1180, 660, 1.35], [LE(7) + 0.6, 1160, 680, 1.3]]), t, hit, 16);
  return (
    <g>
      <Paint />
      <World id="kitchen" v={v}>
        <Clock t={t} x={860} y={70} r={52} h={7} m={35} mood="shock" />
        {bowl}
        <Kid t={t} id={t > hit + 0.1 ? 'wave' : 'reach'} x={t > hit + 0.1 ? 960 : 930} y={1044} gh={700} mood={t > hit + 0.1 ? 'worry' : 'shock'} lx={0.8} ly={cl((y - 500) / 300, -0.3, 0.9)} />
        <Poof t={t} a={hit} x={1350} y={1030} r={110} n={10} c="#fff" />
        <g transform={`translate(1350 ${y}) scale(${1 + sq} ${1 - sq})`}>
          <Magnet t={t} x={0} y={0} s={0.72} mood={t > hit ? 'worry' : 'shock'} flap={t < hit ? 1.4 : 0.05} ly={t < hit ? 0.8 : -0.4} />
        </g>

      </World>
      <Wind t={t} n={6} a={-90} o={t < hit ? 0.6 : 0} v={2} />
      <Say t={t} a={wide} x={1430} y={120} s={82} c={C.mag} r={2}>there goes Sports!</Say>
    </g>
  );
};

/** how far something has come that speeds up for U seconds and then keeps the speed it has */
const run = (u: number, v0: number, a: number, U: number) => (u < U ? v0 * u + (a * u * u) / 2 : v0 * U + (a * U * U) / 2 + (v0 + a * U) * (u - U));
/** a speed dial; q = 0 to 1 */
const Dial: React.FC<{t: number; x: number; y: number; q: number; stuck?: boolean}> = ({t, x, y, q, stuck}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M-150 30A150 150 0 1 1 150 30Z" fill="#fff" />
    {['#7fd08a', '#ffcb2e', '#ff8f4d', '#ff5a4d'].map((c, i) => {
      const g = (k: number, r: number) => `${Math.cos(Math.PI * (1 + k)) * r} ${Math.sin(Math.PI * (1 + k)) * r}`;
      return <path key={c} d={`M${g(i / 4, 126)}A126 126 0 0 1 ${g((i + 1) / 4, 126)}L${g((i + 1) / 4, 88)}A88 88 0 0 0 ${g(i / 4, 88)}Z`} fill={c} strokeWidth={4} />;
    })}
    <path d="M-9 0L0 -112L9 0Z" fill={INK} strokeWidth={3} transform={`rotate(${-86 + q * 172 + (stuck ? 0 : sn(t, 0.18) * 2)})`} />
    <circle r={17} fill="#ffcb2e" />
    <rect x={-104} y={36} width={208} height={64} rx={32} fill="#fff" />
    <text y={82} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={INK} stroke="none">SPEED</text>
  </g>
);

/* 8  You push off the wall, and gravity takes you down the drive ... You also cannot stop. */
const S8: React.FC<T> = ({t}) => {
  const push = wd(8, 'push') + 0.12,
    down = wd(8, 'gravity') - 0.1,
    fast = wd(8, 'You', 3) - 0.12,
    level = wd(8, 'Now') + 0.2,
    very = wd(8, 'very') - 0.05,
    heel = wd(8, 'You', 5) - 0.12,
    stop = wd(8, 'cannot') - 0.05;
  if (t < down) {
    const gh = 700,
      wall = 330,
      off = at('reach', 0, 0, gh, 895, 420)[0],
      x0 = wall + off + 26,
      lean = pr(t, L(8) - 0.3, push - 0.05),
      f = Math.max(0, t - push),
      x = x0 - lean * 22 + f * 760,
      v = fly(t, [[L(8) - 0.5, 700, 660, 1.26], [push, 720, 660, 1.34], [down, 1320, 650, 1.2]]);
    return (
      <g>
        <Paint />
        <World id="kitchen" v={v}>
          <g stroke={INK} strokeWidth={6}>
            <rect x={-300} y={-100} width={300 + wall} height={1300} fill="#f4f8ff" />
            <path d={`M-300 960H${wall}`} stroke="#c9d6e8" strokeWidth={5} />
            <rect x={-300} y={966} width={300 + wall} height={40} fill="#dfe8f5" strokeWidth={4} />
            <path d={`M${wall - 26} -100V960`} stroke="#d6e1f0" strokeWidth={12} />
            <rect x={40} y={260} width={200} height={250} rx={8} fill="url(#qCrate)" />
            <rect x={64} y={284} width={152} height={202} fill="#dff5ff" strokeWidth={4} />
          </g>
          <g transform="translate(140 400) scale(.42)"><Bump t={t} x={0} y={60} r={130} mood="calm" hat={0.8} /></g>
          <Magnet t={t} x={1350} y={826} s={0.72} mood="worry" />
          {f > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${x - 250 - i * 26} ${620 + i * 120}h-${Math.min(260, f * 500)}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.9} />)}
          {f <= 0 ? <Kid t={t} id="reach" flip x={x} y={1030} gh={gh} mood="sly" lx={0.9} a={lean * 3} /> : <Kid t={t} id="glide" x={x + 40} y={1030} gh={gh * 0.86} mood="happy2" lx={0.8} />}
          <Clack t={t} a={push} x={wall + 10} y={1030 - gh * 0.72} r={150} c="#ffe14a" />
          <Force t={t} x={wall - 14} y={1030 - gh * 0.72} a={180} l={230} c={C.foot} p={pr(t, push - 0.15, push + 0.1, back) * (1 - pr(t, push + 0.5, push + 0.7))} />
        </World>
        <Say t={t} a={push} x={1180} y={200} s={150} c={C.foot} r={-3}>wheee!</Say>
      </g>
    );
  }
  if (t < fast) {
    const u = t - down,
      U = fast - down,
      q = run(u, 0.25, 0.3, 9) / run(U, 0.25, 0.3, 9),
      P: [number, number, number][] = [[0, 190, 812], [0.2, 420, 872], [0.42, 800, 930], [0.62, 1180, 934], [0.82, 1560, 968], [1, 1900, 1030]],
      X = kf(q, P.map(([a, b]) => [a, b]), lin),
      Y = kf(q, P.map(([a, , b]) => [a, b]), smooth),
      gh = mix(300, 520, q),
      v = fly(t, [[down, 560, 640, 1.42], [fast, 1420, 700, 1.25]]);
    return (
      <g>
        <Paint />
        <World id="drive" v={v}>
          <ellipse cx={X} cy={Y + 2} rx={gh * 0.28} ry={gh * 0.03} fill="#33507d" opacity=".28" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${X - gh * 0.42 - i * 16} ${Y - gh * (0.25 + i * 0.22)}l-${60 + q * 170} -${8 + q * 14}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity=".9" />)}
          <Kid t={t} id="glide" x={X} y={Y} gh={gh} mood="happy2" lx={0.8} a={mix(8, 4, q)} />
          <Force t={t} x={X + gh * 0.1} y={Y - gh * 0.98 - 210} a={90} l={190} w={34} c={C.grav} p={pr(t, wd(8, 'gravity'), wd(8, 'gravity') + 0.35, back)} />
        </World>
        <Say t={t} a={wd(8, 'gravity')} b={wd(8, 'drive.') + 0.1} x={1420} y={180} s={130} c={C.grav} r={3}>gravity!</Say>
      </g>
    );
  }
  const u = t - fast,
    U = level - fast,
    d = run(u, 900, 900, U),
    sp = Math.min(1, (900 + 900 * Math.min(u, U)) / (900 + 900 * U)),
    tilt = 7 * (1 - pr(t, level - 0.35, level + 0.25, smooth));
  if (t < heel) {
    const shock = t > very,
      v = fly(t, [[fast, 960, 560, 1.02], [level, 980, 600, 1.1], [very, 1000, 520, 1.3], [heel, 1000, 510, 1.34]]);
    const pass = (t - wd(8, 'to') + 0.1) * 1050;
    return (
      <g>
        <Paint />
        <g transform={`rotate(${tilt} 960 620) translate(960 540) scale(1.16) translate(-960 -540)`}>
          <Band id="drive_blur" x={900 + d * 0.5} v={{...v, z: 1 + (v.z - 1) * 0.5}} d={1} />
          <Layer v={v}>
            <Road x={d} top={858} kerb={1080} road={1090} />
            {pass > -200 && pass < 2600 && <Racer t={t} x={1750 - pass} y={900} s={0.8} />}
            <ellipse cx={960} cy={998} rx={200} ry={18} fill="#33507d" opacity=".28" />
            <Kid t={t} id="glide" x={960} y={994 + sn(t, 0.9) * 2} gh={720} mood={shock ? 'shock' : t > wd(8, 'fast.') ? 'laugh' : 'happy2'} lx={0.9} a={shock ? -4 : 2} />
          </Layer>
        </g>
        <Wind t={t} n={22} o={0.5 + sp * 0.5} a={tilt} y0={60} y1={820} v={-(1 + sp * 1.6)} />
        <Dial t={t} x={250} y={230} q={sp * 0.94} stuck={t > level} />
        <Say t={t} a={wd(8, 'fast.') - 0.05} b={level - 0.1} x={1480} y={190} s={150} c={C.foot} r={-4}>FAST!</Say>
        <Say t={t} a={very} x={1420} y={180} s={128} c={C.mag} r={4}>VERY fast!</Say>
      </g>
    );
  }
  // level street, same speed: heels do nothing, and neither does lying down
  const brake = t < stop,
    v = brake ? fly(t, [[heel, 960, 630, 1.14], [stop, 960, 640, 1.2]]) : fly(t, [[stop, 960, 600, 1.0], [LE(8) + 0.6, 960, 610, 1.08]]),
    sign = wd(8, 'stop.') + 0.1,
    sx = 960 + (sign - t) * 1700,
    f = Math.sin((t - heel) * 9);
  return (
    <g>
      <Paint />
      <Band id="drive_blur" x={900 + d * 0.5} v={{...v, z: 1 + (v.z - 1) * 0.5}} d={1} />
      <Layer v={v}>
        <Road x={d} top={858} kerb={1080} road={1090} />
        {!brake && <ellipse cx={990} cy={1016} rx={230} ry={15} fill="#33507d" opacity=".26" />}
        {!brake && <StopRed t={t} x={sx} y={890} s={1.15} look={cl((960 - sx) / 260, -1, 1)} mood="shock" />}
        {brake ? (
          <Boy t={t} x={940} y={994} gh={720} feet={[{x: 230, up: 0, a: -24}, {x: 90, up: 0, a: -20}]} lean={-13} armL={60 + f * 34} armR={-70 + f * 30} mood="worry" ly={0.6} />
        ) : (
          <Kid t={t} id="slip" x={960} y={1000} gh={640} mood="shock" lx={0.9} a={6 + sn(t, 0.7) * 5} />
        )}
        {brake && [0, 1, 2, 3].map((i) => <Spark key={i} x={1100 + i * 44} y={976 - (i % 2) * 22} r={26 * (0.6 + 0.4 * Math.sin(t * 12 + i))} c="#fff" />)}
      </Layer>
      <Wind t={t} n={20} o={0.95} y0={60} y1={820} v={-2.6} />
      <Dial t={t} x={250} y={230} q={0.94} stuck />
      <Say t={t} a={heel + 0.05} b={stop} x={1470} y={130} s={76} c={C.fric} r={-2}>no grip, no brakes</Say>
      <Say t={t} a={stop} x={1420} y={190} s={130} c={C.mag} r={3}>can't stop!</Say>
    </g>
  );
};

/* 9  Neither can the school bus. The driver presses the brake ... The driver waves. */
const S9: React.FC<T> = ({t}) => {
  const cab = wd(9, 'The', 2) - 0.12,
    pass = wd(9, 'The', 4) - 0.1,
    you = wd(9, 'you,') + 0.05,
    stopT = wd(9, 'past', 2) - 0.1,
    sign = wd(9, 'stop,'),
    school = wd(9, 'past', 3) - 0.1,
    wav = wd(9, 'The', 6) - 0.12,
    t0 = L(9) - 0.5,
    boyV = 900, // both keep the speed they have, all the way through
    busV = 1400,
    dBoy = (t - t0) * boyV,
    dBus = (t - t0) * busV;
  if (t < cab || (t >= pass && t < stopT)) {
    const first = t < cab,
      bx = first ? mix(-240, 600, pr(t, L(9) - 0.2, cab, lin)) : 1010 + (t - you) * 620,
      px = 1010,
      v = first ? fly(t, [[t0, 1000, 640, 1.18], [cab, 900, 640, 1.06]]) : fly(t, [[pass, 940, 640, 1.08], [you, 1000, 620, 1.16], [stopT, 1040, 620, 1.2]]),
      side = cl((bx + 300 - px) / 200, -1, 1);
    return (
      <g>
        <Paint />
        <Band id="school" x={300 + dBoy * 0.4} v={{...v, z: 1 + (v.z - 1) * 0.5, cy: 600}} d={1} />
        <Layer v={v}>
          <Road x={dBoy} top={852} kerb={960} road={970} />
          <ellipse cx={px} cy={940} rx={160} ry={14} fill="#33507d" opacity=".28" />
          <Kid t={t} id="glide" x={px} y={936} gh={600} mood={first && t < wd(9, 'school') ? 'worry' : 'shock'} lx={side} a={sn(t, 1.1) * 2} />
          <Bus t={t} x={bx} y={1075} s={0.92} d={dBus} mood={first ? 'calm' : 'worry'} lx={first ? 0.8 : -side} brake={first ? 0 : 1} bob={0} />
        </Layer>
        <Wind t={t} n={16} o={0.8} y0={60} y1={800} v={-1.8} />
        <Say t={t} a={wd(9, 'Neither')} b={cab - 0.02} x={1430} y={170} s={120} c={C.mag} r={-3}>beep beep!</Say>
        <Say t={t} a={you - 0.15} x={480} y={170} s={120} c={C.foot} r={-3}>hello!</Say>
      </g>
    );
  }
  if (t < pass) {
    const hs = [wd(9, 'presses'), wd(9, 'presses') + 0.38, wd(9, 'brake.')],
      stomp = Math.max(...hs.map((h, i) => pr(t, h - 0.06, h + 0.02) * (i < 2 ? 1 - pr(t, h + 0.14, h + 0.28) : 1))),
      last = Math.max(...hs.filter((h) => h <= t), -9),
      v = knock(fly(t, [[cab, 960, 540, 1.04], [wd(9, 'presses'), 1010, 560, 1.14], [pass, 1040, 580, 1.2]]), t, last, 14);
    return (
      <g>
        <Paint />
        <Band id="school" x={1950 + dBus * 0.4} v={{...v, z: 1.1, cy: 600}} d={1} />
        <Layer v={v}>
          <Road x={dBus} top={900} kerb={990} road={1000} />
          <Bus t={t} x={100} y={1075} s={2.3} d={dBus} cut={1} stomp={stomp} brake={stomp > 0.5 ? 1 : 0} mood={t > hs[1] ? 'shock' : 'calm'} lx={0.8} />
          {hs.map((h) => <Clack key={h} t={t} a={h} x={1070} y={850} r={120} c="#ffe14a" n={8} />)}
        </Layer>
        <Wind t={t} n={14} o={0.8} y0={60} y1={420} v={-2} />
        <Point t={t} a={wd(9, 'presses')} x={proj(v, 1128, 842)[0]} y={proj(v, 1128, 842)[1]} dx={330} dy={-170} s={58}>brake</Point>
        <Say t={t} a={wd(9, 'brake.')} x={1500} y={190} s={120} c={C.mag} r={3}>no grip!</Say>

      </g>
    );
  }
  if (t < school) {
    // the camera waits by the bus stop: the bus goes past, then the boy
    const bx = 960 + (t - sign) * busV - 120,
      kx = 960 + (t - sign - 0.72) * boyV * 1.3,
      v = fly(t, [[stopT, 900, 620, 1.12], [school, 1000, 620, 1.18]]);
    return (
      <g>
        <Paint />
        <World id="school" v={{...v, cy: 600}} />
        <Layer v={v}>
          <Road x={90} top={852} kerb={960} road={970} />
          <StopSign t={t} x={900} y={906} s={1.4} look={cl((bx + 260 - 900) / 300, -1, 1)} mood="shock" />
          <Racer t={t} x={1230} y={930} s={0.75} />
          {kx > -200 && <Kid t={t} id="glide" x={kx} y={944} gh={600} mood="worry" lx={0.9} />}
          <Bus t={t} x={bx} y={1090} s={0.8} d={dBus} mood="worry" brake={1} />
        </Layer>
      </g>
    );
  }
  if (t < wav) {
    const bx = 1080 + (t - school - 0.4) * 760,
      kx = 330 + (t - school - 0.4) * 480,
      v = fly(t, [[school, 960, 560, 1.0], [wav, 1010, 560, 1.06]]);
    return (
      <g>
        <Paint />
        <World id="school" v={{...v, cy: 470}} />
        <Layer v={v}>
          <Road x={400} top={890} kerb={970} road={980} />
          <ellipse cx={kx} cy={952} rx={90} ry={9} fill="#33507d" opacity=".28" />
          <Kid t={t} id="glide" x={kx} y={950} gh={330} mood="shock" lx={0.6} />
          <Bus t={t} x={bx} y={1040} s={0.62} d={dBus} mood="worry" brake={1} />
          <Clock t={t} x={556} y={300} r={70} h={7} m={55} mood="shock" />
        </Layer>
        <Say t={t} a={wd(9, 'school.') - 0.1} x={1370} y={180} s={88} c={C.foot} r={3}>that was school!</Say>
      </g>
    );
  }
  const v = fly(t, [[wav, 1000, 620, 1.12], [LE(9) + 0.7, 1050, 600, 1.2]]),
    sep = (t - wav) * 70;
  return (
    <g>
      <Paint />
      <Band id="school" x={2300 + dBoy * 0.4} v={{...v, z: 1.05, cy: 600}} d={1} />
      <Layer v={v}>
        <Road x={dBoy} top={852} kerb={960} road={970} />
        <ellipse cx={500 - sep} cy={950} rx={110} ry={12} fill="#33507d" opacity=".28" />
        <Kid t={t} id="wave" x={500 - sep} y={946} gh={620} mood="calm" lx={0.9} a={sn(t, 0.8) * 3} />
        <Bus t={t} x={1260 + sep * 0.5} y={1075} s={1.0} d={dBus} mood="happy2" lx={-0.9} wave={pr(t, wd(9, 'driver', 2), wd(9, 'waves.') - 0.1, back)} brake={1} />
      </Layer>
      <Wind t={t} n={14} o={0.7} y0={60} y1={560} v={-1.8} />
      <Say t={t} a={wd(9, 'waves.')} x={1500} y={190} s={130} c={C.fric} r={3}>sorry!</Say>
    </g>
  );
};

/* 10  At eight o'clock, friction comes back to work ... It is sending you forward. */
const S10: React.FC<T> = ({t}) => {
  const eight = wd(10, 'eight'),
    ret = wd(10, 'friction') - 0.15,
    work = wd(10, 'work.') + 0.04,
    foot = wd(10, 'You') - 0.1,
    down = wd(10, 'down,') + 0.06,
    macro = wd(10, 'and') - 0.05,
    grab = wd(10, 'grabs') + 0.03,
    let1 = wd(10, 'Let') - 0.15,
    not = wd(10, 'not') - 0.05,
    send = wd(10, 'It', 4) - 0.1,
    fwd = wd(10, 'forward.') - 0.05,
    card = LE(10) + 1.6;
  if (t < ret) {
    const ring = t > eight ? 1 : 0,
      v = fly(t, [[L(10) - 0.5, 620, 380, 1.3], [eight, 580, 330, 1.56], [ret, 590, 340, 1.6]]);
    return (
      <g>
        <Paint />
        <World id="school" v={v}>
          <Clock t={t} x={556} y={310} r={120} h={t > eight ? 8 : 7} m={t > eight ? 0 : 59} mood={ring ? 'happy' : 'calm'} bells ring={ring} />
          <Plane t={t} x={1150 - (t - L(10)) * 30} y={210 + sn(t, 2.4) * 10} s={0.6} mood="calm" />
        </World>
        <Say t={t} a={wd(10, "o'clock,") - 0.1} x={1370} y={820} s={150} c={C.foot} r={-3}>8 o'clock!</Say>
      </g>
    );
  }
  if (t < foot) {
    const at1 = t > work - 0.42,
      x = kf(t, [[ret - 0.3, 130], [work - 0.45, 800], [foot, 800]], lin),
      wave = t - work,
      v = knock(fly(t, [[ret, 700, 700, 1.35], [work - 0.3, 900, 720, 1.42], [foot, 980, 700, 1.3]]), t, work, 22);
    return (
      <g>
        <Paint />
        <World id="school" v={v}>
          <g transform="rotate(-5 1660 840)"><Bus t={t} x={1700} y={850} s={0.5} d={0} mood="worry" lx={-0.8} /></g>
          <Hedge t={t} x={1700} y={880} w={760} h={120} seed={4} />
          <Road x={120} top={856} kerb={1030} road={1040} />
          <Hedge t={t} x={1340} y={990} w={340} h={250} seed={1} dent={-1} />
          <Clack t={t} a={work} x={880} y={985} r={240} c="#ffe14a" n={14} />
          <Kid t={t} id="sit" x={1130} y={996} gh={560} mood={t > work ? 'happy2' : 'shock'} flip lx={0.9} />
          {wave > 0 && [0, 1, 2].map((i) => {
            const q = cl((wave - i * 0.1) / 0.7);
            return q > 0 && q < 1 ? <ellipse key={i} cx={870} cy={994} rx={q * 1100} ry={q * 70} fill="none" stroke={C.fric} strokeWidth={16 * (1 - q)} opacity={1 - q} /> : null;
          })}
          <Fric t={t} x={x} y={992} s={1.25} go={at1 ? 0 : 1} pace={2.6} mood={at1 ? 'happy' : 'happy2'} hat={at1 ? 'cap' : 'sun'} shades={!at1} tan={1} bag={!at1} lean={at1 ? (wave < 0 ? -10 : 14) : 3}
            L={at1 ? (wave < 0 ? [-50, -230] : [40, -8]) : undefined} R={at1 ? (wave < 0 ? [60, -236] : [104, -10]) : undefined} aL={at1 && wave > 0 ? 160 : -10} aR={at1 && wave > 0 ? 160 : 10} squash={wave > 0 ? 0.16 * Math.exp(-wave * 5) : 0} />
          {at1 && <Suitcase x={650} y={990} s={1.05} />}

        </World>
        <Say t={t} a={work} x={540} y={200} s={150} c={C.fric} r={-4}>I'm back!</Say>
      </g>
    );
  }
  if (t < macro) {
    // the same low camera as the very first shot
    const gh = 1420,
      k = gh / 1480,
      q = pr(t, foot, down, (z) => z * z * z),
      v = knock(still(t, 1300, 860, 1.55), t, down, 14);
    const feet: [Foot, Foot] = [{x: mix(120, HALF, q), up: (1 - q) * 210 + (q < 1 ? sn(t, 0.5) * 10 : 0), a: mix(-14, 0, q)}, {x: -HALF * 0.7, up: 0, a: 14}];
    return (
      <g>
        <Paint />
        <Band id="school" x={300} v={{...v, cy: 720}} d={1} />
        <Road x={200} top={842} kerb={1240} road={1300} />
        <Clack t={t} a={down} x={900 + HALF * k} y={940} r={260} c="#ffe14a" n={14} />
        <Fric t={t} x={mix(1500, 1388, pr(t, down + 0.05, down + 0.35, eo))} y={962} s={1.55} flip mood={t > down ? 'happy' : 'happy2'} lx={0.9} ly={t > down ? -0.6 : 0} go={t > down && t < down + 0.35 ? 1 : 0} pace={5} lean={8 * pr(t, down + 0.2, down + 0.4)}
          L={t > down + 0.2 ? [70, -66] : [-70, -150]} R={t > down + 0.2 ? [94, -34] : [92, -120 + sn(t, 0.4) * 12]} aL={t > down + 0.2 ? 80 : -20} aR={t > down + 0.2 ? 92 : 40} gL={t > down + 0.2 ? 'grip' : 'open'} gR={t > down + 0.2 ? 'grip' : 'open'} />
        <Boy t={t} x={900} y={960} gh={gh} feet={feet} mood="worry" />
      </g>
    );
  }
  if (t < let1) {
    const lock = grab,
      y = kf(t, [[macro - 0.1, 330], [lock, LOCK], [let1, LOCK]], (z) => z * z),
      tight = t > lock,
      v = knock(fly(t, [[macro, 960, 600, 1.1], [lock, 960, 660, 1.22], [let1, 960, 660, 1.27]]), t, lock, 26);
    return (
      <g>
        <Paint />
        <Place id="bumps" v={v} d={0.5} />
        <Motes t={t} n={24} c="#ffffff" o={0.9} r={5} />
        <Layer v={v}>
          <Sole t={t} x={GAP / 2} y={y} mood="happy" />
          {tight && [0, 1, 2, 3, 4, 5].map((i) => <Clack key={i} t={t} a={lock + 0.02 + i * 0.03} x={170 + i * GAP + 5} y={FLOOR - 30} r={150} c="#ffe14a" n={9} />)}
          <Hills t={t} mood={tight ? 'laugh' : 'happy'} up={(i) => 0.9 + 0.1 * popIn(t, macro + i * 0.03)} />
        </Layer>
        <Say t={t} a={lock} x={960} y={180} s={190} c={C.fric} r={-4}>GRAB!</Say>
      </g>
    );
  }
  if (t < send) {
    // Friction holds the shoe. Not to stop him: look which way it pushes
    const gh = 800,
      k = gh / 1480,
      d = STRIDE * k * (2 + 0.5 * kf(t, [[let1 - 0.2, 0.22], [not, 0.3], [send, 0.72]], lin)),
      v = fly(t, [[let1, 940, 740, 1.5], [not + 0.1, 940, 600, 1.08], [send, 960, 610, 1.12]]),
      no = pr(t, not, not + 0.3, back);
    return (
      <g>
        <Paint />
        <Band id="school" x={1500 + d * 0.5} v={{...v, z: 1 + (v.z - 1) * 0.6, cy: v.cy - 60}} d={1} />
        <Layer v={v}>
          <Road x={d} top={880} kerb={1120} road={1140} />
          <Walkers t={t} x={960} y={968} gh={gh} d={d} fs={0.86} fm={t < wd(10, 'it.', 2) ? 'worry' : 'happy2'} mood={t < wd(10, 'it.', 2) ? 'worry' : 'happy2'} ly={0.6} lx={-0.2} />
          <Force t={t} x={650} y={760} a={180} l={300} c={INK} p={no} dash />
          <Cross t={t} a={wd(10, 'back.', 2) - 0.1} x={500} y={760} s={64} />
        </Layer>
        <Say t={t} a={not} x={420} y={170} s={78} c={INK} r={-2}>holding you back?</Say>
        <Say t={t} a={let1 + 0.1} b={not - 0.05} x={390} y={250} s={150} c={C.fric} r={-3}>let it!</Say>
      </g>
    );
  }
  const end = t > card,
    gh = 760,
    k = gh / 1480,
    u = Math.max(0, t - fwd),
    steps = 0.36 + Math.max(0, Math.min(t, fwd) - send) * 0.62,
    d = STRIDE * k * (2 + steps),
    ground = d + u * 620,
    hopT = 0.95,
    q = (u / hopT) % 1,
    jump = Math.sin(q * Math.PI) * 120,
    n = Math.floor(u / hopT),
    v = fly(t, [[send, 960, 660, 1.12], [fwd, 960, 640, 1.08], [fwd + 0.8, 960, 580, 1.02], [card + 9, 960, 580, 1.02]]);
  return (
    <g>
      <Paint />
      <Band id="school" x={1500 + ground * 0.5} v={{...v, z: 1.02, cy: 580}} d={1} />
      <Layer v={v}>
        <Road x={ground} top={866} kerb={1050} road={1060} />
        {t < fwd ? (
          <Walkers t={t} x={960} y={968} gh={gh} d={d} fs={0.8} fm="happy2" fwd={1} mood="happy2" lean={4} />
        ) : (
          !end && (
            <g>
              <ellipse cx={1010} cy={980} rx={mix(190, 110, jump / 120)} ry={14} fill="#33507d" opacity=".28" />
              <Kid t={t} id="leap" x={1010} y={968 - jump} gh={620} mood="happy2" lx={0.7} ly={-0.2} a={mix(-5, 6, q)} />
              <Fric t={t} x={690} y={980 - Math.abs(Math.sin(q * Math.PI * 2)) * 40} s={1.05} go={1} pace={3} mood="happy" hat="cap" tan={0.6} lx={0.9} ly={-0.5} L={[-80, -200]} R={[88, -210]} aL={-20} aR={20} />
              {[...Array(n + 1)].map((_, i) => (
                <g key={i} transform={`translate(${-(u - i * hopT) * 620} 0)`}>
                  <Clack t={t} a={fwd + i * hopT} x={960} y={975} r={170} c="#ffe14a" n={10} />
                </g>
              ))}
              <Force t={t} x={1260} y={900} a={0} l={420} w={60} c={C.fric} p={pr(t, fwd, fwd + 0.35, back)} />
            </g>
          )
        )}
      </Layer>
      <Wind t={t} n={12} o={u > 0 && !end ? 0.7 : 0} y1={760} v={-1} />
      <Say t={t} a={fwd} b={card - 0.1} x={960} y={135} s={150} c={C.fric} r={-2}>FORWARD!</Say>
      {t > fwd && !end && <Confetti t={t} a={fwd + 0.05} x={960} y={420} n={60} />}
      <Recap t={t} a={card} rows={['Friction opposes sliding between surfaces', 'Friction lets you walk, grip and stop', 'It is a contact force: surfaces must touch', 'Gravity and magnets pull without touching']} />
      {end && (
        <g>
          <Racer t={t} x={380 + (t - card - 1.6) * 150} y={920} s={1.05 * popIn(t, card + 1.6)} />
          <Kid t={t} id="wave" x={1775} y={1068 + (1 - pr(t, card + 0.2, card + 0.7, back)) * 760} gh={650} mood="happy2" lx={-0.4} a={sn(t, 1.3) * 2.5} />
          <Fric t={t} x={420} y={134 + (1 - pr(t, card + 0.5, card + 0.9, back)) * -420} s={0.52} mood="happy2" hat="cap" lx={0.6} L={[-84, -80]} R={[84, -190 + sn(t, 0.7) * 16]} aL={-150} aR={16 + sn(t, 0.7) * 16} />
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffe14a', 960, 600]},
  {C: S2, from: ['#a9ccff', 700, 640]},
  {C: S3, from: ['#ffffff', 960, 700]},
  {C: S4, from: ['#a9e6de', 1150, 800]},
  {C: S5, from: ['#ffe14a', 1300, 560]},
  {C: S6, from: ['#a9ccff', 960, 400]},
  {C: S7, from: ['#ffb3a2', 1200, 480]},
  {C: S8, from: ['#ffe14a', 500, 600]},
  {C: S9, from: ['#a9ccff', 960, 640]},
  {C: S10, from: ['#ffe14a', 1000, 500]},
];
