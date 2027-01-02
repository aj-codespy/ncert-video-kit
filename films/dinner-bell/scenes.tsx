// "Why Does a Bell Make Your Mouth Water?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Layer, Motes, Poof, Pop, Rays, Recap, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Bell, Biscuit, Bowl, Bubble, Calendar, Card, Clock, Ding, DotDog, Drool, Drop, Flute, Fountain, Go, HAND, HeldBell, INK, Medal, Meher, Meter, Metronome, NAVY, No, Note, Notebook, Paint,
  Phone, Pizza, Shafts, Signal, Stage, Toffee, Trickle, Word, dAt, dotLip, lin, mAt, mouthOf, popIn, cheekOf,
} from './cast';

type T = {t: number};
const H = 860; // Meher's height in the home shots; Toffee scales with her

/* a samosa, golden and crisp, rolling */
const Samosa: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g>
    <defs>
      <linearGradient id="pSam" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#ffd77a" />
        <stop offset=".5" stopColor="#e9a23e" />
        <stop offset="1" stopColor="#a8601c" />
      </linearGradient>
    </defs>
    <ellipse cx={x} cy={y + 2} rx={44 * s} ry={8 * s} fill="#5a2a0e" opacity={0.3} />
    <g transform={`translate(${x} ${y - 30 * s}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 -46C10 -44 34 -6 44 18C48 30 40 36 28 36C10 37 -10 37 -28 36C-40 36 -48 30 -44 18C-34 -6 -10 -44 0 -46Z" fill="url(#pSam)" />
      {/* the folded seam, crimped */}
      <path d="M0 -44C2 -20 4 8 2 36" fill="none" stroke="#9a5618" strokeWidth={3} />
      <path d="M-4 -34l6 4M-3 -20l6 4M-2 -6l6 4M-1 8l6 4M0 22l6 4" stroke="#9a5618" strokeWidth={2.6} />
      {/* blisters of the crisp pastry */}
      {[[-22, 14], [-14, -2], [20, 10], [26, 24], [-28, 26], [12, -8]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={2.8} fill="#c27a2a" stroke="none" />
      ))}
      <path d="M-10 -30C-18 -14 -24 0 -28 14" stroke="#fff3c8" strokeWidth={5} fill="none" opacity={0.8} />
    </g>
  </g>
);
/* the golden early-evening air of the house */
const Air: React.FC<{t: number; o?: number; lift?: number}> = ({t, o = 0.6, lift = 0.14}) => (
  <g>
    <rect width={1920} height={1080} fill="#fff6e0" opacity={lift} style={{mixBlendMode: 'screen'}} />
    <Motes t={t} n={34} c="#fff0b8" o={o} r={4} vx={10} vy={-8} />
  </g>
);

/* the dining room. Toffee sits at the end of the table, the bell stands on it */
const TX = 1660,
  TY = 1010,
  BX = 1160,
  BY = 630;

/* 0  Toffee is a dog of enormous dignity ... a small brass bell makes dinner. */
const S0: React.FC<T> = ({t}) => {
  const beg = wd(0, 'beg'),
    bark = wd(0, 'bark'),
    heart = wd(0, 'heart'),
    bell = wd(0, 'bell'),
    din = wd(0, 'dinner');
  const v = fly(t, [[0, BX + 100, 560, 1.6], [1.2, BX + 104, 566, 1.58], [wd(0, 'dignity') + 0.3, 1450, 700, 1.12], [beg - 0.4, 1440, 720, 1.1], [heart - 0.3, 1520, 680, 1.22], [bell - 0.2, 1440, 560, 1.36], [LE(0) + 1, 1420, 540, 1.42]]);
  const sx = mix(900, 2200, pr(t, beg - 0.5, bark + 1.0, lin)),
    [mx, my] = mouthOf('toffee_sit', TX, TY, H),
    hp = popIn(t, heart);
  const [hx, hy] = dAt('toffee_sit', TX, TY, H, 230, 640);
  const bs = mix(2.3, 0.62, pr(t, 1.0, 2.2, eio));
  return (
    <g>
      <Paint />
      <Stage id="dining" v={v}>
        {/* the opening: the bell itself, huge, rings; then the camera pulls back and it is a small bell on a big table */}
        {t < 2.2 && <Glow x={BX} y={BY - 70 * bs} r={260 * bs} c="#ffe48a" o={0.8 * (1 - pr(t, 1.2, 2.2))} />}
        <Bell t={t} x={BX} y={BY} s={bs} shadow halo={pr(t, din - 0.1, din + 0.5) * (0.85 + 0.15 * sn(t, 1.2))} ring={t < 1.5 ? 1 - t / 1.5 : 0} a={t < 1.7 ? Math.sin(t * 11) * 16 * (1 - t / 1.7) : t > din ? sn(t - din, 0.5) * 6 * cl(1 - (t - din) / 2) : 0} />
        <Ding t={t} a={0.08} x={BX} y={BY - 70 * bs} r={230} n={4} w={12} />
        <Ding t={t} a={0.7} x={BX} y={BY - 70 * bs} r={200} n={3} w={10} />
        <Toffee t={t} id="toffee_sit" x={TX} y={TY} h={H} a={t > beg - 0.3 && t < bark + 1 ? -1.5 : 0} />
        {t > wd(0, 'dignity') - 0.2 && t < beg && <Sparks t={t} n={7} x={TX - 260} y={TY - 600} w={360} h={200} />}
        {t > beg - 0.5 && t < bark + 1.2 && <Samosa x={sx} y={TY + 50} a={(sx - 900) * 0.6} s={1.6} />}
        {hp > 0 && (
          <g transform={`translate(${hx} ${hy}) scale(${hp * (1 + 0.08 * Math.abs(sn(t, 0.8)))})`} opacity={1 - pr(t, bell, bell + 0.5)}>
            <Glow x={0} y={0} r={80} c="#ffd76a" />
            <path d="M0 18C-30 -4 -26 -26 -12 -28C-4 -29 0 -22 0 -18C0 -22 4 -29 12 -28C26 -26 30 -4 0 18Z" fill="#ff6a5a" stroke="#fff" strokeWidth={4} />
          </g>
        )}
      </Stage>
      <Air t={t} />
      <Shafts t={t} x={-200} o={0.1} />
      {/* his belief, in a thought bubble: the bell makes the dinner */}
      <Bubble t={t} x={1080} y={250} r={230} p={pr(t, bell - 0.3, bell + 0.2, back)} from={[1450, 520]}>
        <Bell t={t} x={-110} y={50} s={0.7} a={sn(t, 0.4) * 14} />
        <Go a={[-50, 0]} b={[40, 0]} p={pr(t, wd(0, 'makes'), wd(0, 'makes') + 0.4, eo)} w={14} />
        <g opacity={pr(t, din, din + 0.3)}>
          <Bowl t={t} x={120} y={50} s={0.62} />
          <Sparks t={t} n={6} x={60} y={-60} w={120} h={90} />
        </g>
      </Bubble>
      <Word t={t} a={wd(0, 'dignity') - 0.1} b={bark} x={960} y={150} s={70}>
        TOFFEE
      </Word>
    </g>
  );
};

/* 1  Every evening at eight, Meher rings it ... He is busy drooling. */
const S1: React.FC<T> = ({t}) => {
  const ev = L(1),
    eight = wd(1, 'eight'),
    ring = wd(1, 'rings'),
    app = wd(1, 'appears'),
    fif = wd(1, 'fifteen'),
    hil = wd(1, 'hilarious'),
    cook = wd(1, 'cook'),
    arg = wd(1, 'argue'),
    dro = wd(1, 'drooling');
  const v = fly(t, [[ev - 0.5, 1500, 560, 1.4], [eight + 0.2, 1560, 520, 1.45], [ring - 0.6, 1300, 600, 1.08], [app + 0.6, 1300, 620, 1.06], [fif - 0.2, 1170, 600, 1.26], [hil + 1.0, 1200, 600, 1.18], [cook + 0.2, 1240, 560, 1.12], [arg + 0.5, 1300, 600, 1.14], [dro, 1380, 572, 1.3], [LE(1) + 0.6, 1400, 566, 1.34]]);
  const walk = pr(t, ev - 0.2, ev + 0.6, eo),
    mx = mix(940, 980, walk),
    bob = Math.abs(Math.sin(walk * Math.PI * 2)) * 14 * (walk < 1 ? 1 : 0),
    laughing = t > hil - 0.1 && t < cook - 0.2,
    swing = t > ring && t < ring + 1.8 ? Math.sin((t - ring) * 13) * 26 * (1 - (t - ring) / 1.8) : 0;
  const [hx, hy] = mAt('meher_ring', mx, 1040 - bob, H, HAND.ring[0], HAND.ring[1]);
  const [ox, oy] = mouthOf('toffee_sit', TX, TY, H),
    bowlIn = pr(t, app - 0.15, app + 0.35, back);
  // she lifts the bell off the table into her hand
  const lift = pr(t, ring - 0.6, ring - 0.35, eio);
  return (
    <g>
      <Paint />
      <Stage id="dining" v={knock(v, t, app, 8)}>
        <Clock x={1835} y={527} s={0.9} h={8} m={0} />
        {t < ring - 0.35 && <Bell t={t} x={mix(BX, hx, lift)} y={mix(BY, hy - 20 + 128 * 0.7, lift) - Math.sin(lift * Math.PI) * 40} s={mix(0.62, 0.7, lift)} shadow={lift < 0.1} />}
        {bowlIn > 0 && <Bowl t={t} x={ox + 10} y={TY + 18} s={0.62 * bowlIn} full={1} />}
        <Poof t={t} a={app - 0.1} x={ox} y={TY + 20} r={150} c="#fff3d0" />
        <Toffee t={t} id="toffee_sit" x={TX} y={TY} h={H} />
        {t > ring - 0.35 && !laughing && <HeldBell t={t} x={hx} y={hy - 20} s={0.7} a={swing} ring={t > ring && t < ring + 1.6 ? 1 : 0} />}
        {t > ring - 0.35 &&
          (laughing ? (
            <Meher t={t} id="meher_laugh" x={mx + 20} y={1040} h={H} mood="laugh" a={sn(t, 0.5) * 1.5} />
          ) : (
            <Meher t={t} id="meher_ring" x={mx} y={1040 - bob} h={H} mood={t > cook - 0.2 ? 'sly' : 'happy2'} lx={0.8} />
          ))}
        {t < ring - 0.35 && <Meher t={t} id="meher_ring" x={mx} y={1040 - bob} h={H} mood="happy2" lx={0.8} />}
        <Ding t={t} a={ring + 0.05} x={hx + 30} y={hy + 90} r={130} />
        <Ding t={t} a={ring + 0.6} x={hx + 30} y={hy + 90} r={115} />
        {/* drool: one drop, all the way down into the bowl */}
        <Drool t={t} a={dro - 0.5} x={ox} y={oy} r={15} fall={TY - oy - 10} />
        <Drool t={t} a={ring + 0.3} x={ox} y={oy} r={11} fall={TY - oy - 10} />
      </Stage>
      <Air t={t} />
      <Bubble t={t} x={330} y={330} r={165} p={pr(t, cook - 0.3, cook + 0.1, back) * (1 - pr(t, arg + 0.3, arg + 0.6))} from={[560, 300]}>
        <g transform="scale(.8)">
          {[-50, -15, 20, 55].map((d, i) => (
            <path key={d} d={`M${d - 12} 112q12 ${-30 - 8 * sn(t, 0.3, i / 4)} 24 0Z`} fill="#5d8cf0" stroke="#2a4ab0" strokeWidth={2} />
          ))}
          <path d="M-120 64Q-110 100 0 100Q110 100 120 64Z" fill="#3a4a56" stroke={NAVY} strokeWidth={4} />
          <rect x={110} y={58} width={110} height={18} rx={9} fill="#7a3c12" stroke={NAVY} strokeWidth={3} />
          <Bell t={t} x={0} y={70} s={0.6} />
          <No t={t} a={cook + 0.2} x={0} y={-10} s={0.9} />
        </g>
      </Bubble>
      <Word t={t} a={eight - 0.1} b={ring - 0.5} x={1500} y={240} s={64}>
        8:00 PM
      </Word>
    </g>
  );
};

/* 2  But why is he drooling already? ... How can a sound make a mouth water? */
const S2: React.FC<T> = ({t}) => {
  const why = wd(2, 'why'),
    ding = wd(2, 'ding'),
    bef = wd(2, 'before'),
    sight = wd(2, 'sight'),
    how = wd(2, 'how'),
    sound = wd(2, 'sound');
  // a replay: the moment of the ding, run again slowly
  const rw = pr(t, L(2) - 0.2, why + 0.3, eio);
  const v = fly(t, [[L(2) - 0.5, 1400, 566, 1.34], [why + 0.3, 1380, 520, 1.24], [ding - 0.3, 1360, 512, 1.28], [sight + 0.3, 1420, 520, 1.26], [how - 0.2, 1420, 520, 1.3], [LE(2) + 0.6, 1430, 525, 1.34]]);
  const [ox, oy] = mouthOf('toffee_sit', TX, TY, H);
  const [hx, hy] = mAt('meher_ring', 980, 1040, H, HAND.ring[0], HAND.ring[1]);
  const bar = {x0: 420, x1: 1500, y: 930};
  const head = mix(bar.x0, bar.x1, pr(t, ding - 0.5, LE(2), lin));
  const markA = bar.x0 + 60,
    markB = bar.x0 + 260,
    markC = bar.x1 - 60;
  return (
    <g>
      <Paint />
      <Stage id="dining" v={v}>
        <Clock x={1835} y={527} s={0.9} h={8} m={0} />
        <Toffee t={t} id="toffee_sit" x={TX} y={TY} h={H} />
        <g opacity={1 - rw}>
          <Bowl t={t} x={ox + 10 + rw * 400} y={TY + 18} s={0.62} />
        </g>
        <HeldBell t={t} x={hx} y={hy - 20} s={0.7} a={t > ding ? Math.sin((t - ding) * 9) * 22 * cl(1 - (t - ding) / 2) : -8} ring={t > ding && t < ding + 1.4 ? 1 : 0} />
        <Meher t={t} id="meher_ring" x={980} y={1040} h={H} mood={t > how ? 'worry' : 'sly'} lx={0.9} ly={0.3} />
        <Ding t={t} a={ding} x={hx + 30} y={hy + 90} r={115} n={4} />
        {/* the ding travels to his ear, then his mouth waters */}
        {t > ding && t < ding + 1.2 && (
          <g opacity={1 - pr(t, ding + 0.9, ding + 1.2)}>
            {[0, 1, 2].map((i) => {
              const q = cl((t - ding - i * 0.12) / 0.7);
              return <circle key={i} cx={mix(hx, ox + 90, q)} cy={mix(hy + 80, oy - 80, q) - Math.sin(q * Math.PI) * 40} r={14 - i * 3} fill="#ffc93a" stroke="#fff" strokeWidth={3} />;
            })}
          </g>
        )}
        <Drool t={t} a={ding + 0.55} x={ox} y={oy} r={16} fall={TY - oy - 10} />
        <Drool t={t} a={ding + 1.9} x={ox} y={oy} r={12} fall={TY - oy - 10} />
        {/* where the bowl should be: nothing yet */}
        <g opacity={pr(t, sight - 0.2, sight + 0.3)}>
          <ellipse cx={ox + 10} cy={TY + 20} rx={90} ry={22} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="4 16" strokeLinecap="round" />
        </g>
      </Stage>
      {rw > 0 && rw < 1 && (
        <g opacity={Math.sin(rw * Math.PI)}>
          <rect width={1920} height={1080} fill="#fff3d0" opacity={0.25} />
          <g transform="translate(960 300)">
            <path d="M0 -60L-90 0L0 60ZM90 -60L0 0L90 60Z" fill="#fffdf6" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
          </g>
          {[...Array(8)].map((_, i) => (
            <rect key={i} x={((i * 260 + t * 2400) % 2200) - 140} y={120 + i * 110} width={220} height={6} rx={3} fill="#fff" opacity={0.6} />
          ))}
        </g>
      )}
      {/* the timeline of one dinner: ding, drool ... bowl */}
      <g opacity={pr(t, why + 0.2, why + 0.6)} transform={`translate(0 ${(1 - pr(t, why + 0.2, why + 0.7, back)) * 80})`}>
        <rect x={bar.x0 - 70} y={bar.y - 100} width={bar.x1 - bar.x0 + 140} height={186} rx={40} fill="#fffdf6" stroke={NAVY} strokeWidth={5} opacity={0.94} />
        <rect x={bar.x0} y={bar.y - 6} width={bar.x1 - bar.x0} height={12} rx={6} fill="#d8c8a8" />
        <rect x={bar.x0} y={bar.y - 6} width={Math.max(0, head - bar.x0)} height={12} rx={6} fill="#ffb02e" />
        <circle cx={head} cy={bar.y} r={14} fill="#e8553f" stroke="#fff" strokeWidth={4} />
        <g transform={`translate(${markA} ${bar.y - 40})`}>
          <Bell t={t} x={0} y={30} s={0.56} ring={t > ding && t < ding + 1 ? 1 : 0} />
        </g>
        <g transform={`translate(${markB} ${bar.y - 44}) scale(${t > ding + 0.5 ? 1 + 0.25 * Math.exp(-(t - ding - 0.5) * 4) : 0.8})`} opacity={t > ding + 0.5 ? 1 : 0.3}>
          <Drop x={0} y={0} r={36} />
          {t > ding + 0.5 && <Glow x={0} y={0} r={60} c="#bfeaff" o={0.6} />}
        </g>
        <g transform={`translate(${markC} ${bar.y - 14})`} opacity={0.35 + 0.65 * pr(t, bef, bef + 0.4) * (0.6 + 0.4 * sn(t, 0.8))}>
          <Bowl t={t} x={0} y={4} s={0.5} steam={0} />
        </g>
        <path d={`M${markB + 40} ${bar.y + 19}H${markC - 50}`} stroke={NAVY} strokeWidth={4} strokeDasharray="8 12" opacity={pr(t, bef, bef + 0.5)} />
        <Txt x={(markB + markC) / 2} y={bar.y + 60} s={40} c={NAVY} o={pr(t, bef, bef + 0.5)}>
          still waiting for the bowl
        </Txt>
        <Txt x={bar.x1 + 30} y={bar.y + 64} s={30} c="#7a5a3a" anchor="end">
          not to scale
        </Txt>
      </g>
      <Pop t={t} a={how} x={1180} y={190} s={200} c="#ffc93a" r={-6}>
        ?
      </Pop>
      <Word t={t} a={sound} x={1190} y={340} s={56} r={-3}>
        a sound?
      </Word>
    </g>
  );
};


/* footprints of the person bringing food: a shoe, left and right */
const Step: React.FC<{x: number; y: number; o: number; left: boolean}> = ({x, y, o, left}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${left ? -4 : 4}) scale(1.7)`} opacity={o * 0.9}>
      <path d="M-12 -9Q-14 0 -12 9Q8 12 24 10Q40 9 44 0Q40 -9 24 -10Q8 -12 -12 -9Z" fill="#6a3a1a" stroke="#fff3d6" strokeWidth={1.6} />
      <path d="M-40 -8Q-44 0 -40 8Q-30 11 -22 8Q-19 0 -22 -8Q-30 -11 -40 -8Z" fill="#6a3a1a" stroke="#fff3d6" strokeWidth={1.6} />
    </g>
  );
/* a warm sepia wash that fades to colour */
const Sepia: React.FC<{o: number}> = ({o}) => (o <= 0 ? null : <rect width={1920} height={1080} fill="#c89a5a" opacity={o} style={{mixBlendMode: 'color'}} />);

/* 3  Ivan Pavlov, a Russian scientist ... At the sound of footsteps. */
const S3: React.FC<T> = ({t}) => {
  const nob = wd(3, 'nobel'),
    dig = wd(3, 'digestion'),
    dogs = wd(3, 'dogs'),
    early = wd(3, 'early'),
    bowl = wd(3, 'bowl'),
    foot = wd(3, 'footsteps');
  const v = fly(t, [[L(3) - 0.4, 1700, 420, 1.5], [L(3) + 2.2, 1300, 470, 1.22], [nob, 1100, 470, 1.12], [dig + 0.6, 1000, 520, 1.08], [dogs + 0.2, 1140, 760, 1.3], [bowl, 980, 740, 1.26], [foot, 760, 790, 1.2], [LE(3) + 0.6, 800, 790, 1.24]]);
  const DOGS = [900, 1110, 1320];
  const step = (i: number) => foot - 0.6 + i * 0.32;
  return (
    <g>
      <Paint />
      <Stage id="lab" v={v}>
        <Ding t={t} a={L(3) + 0.1} x={1850} y={400} r={140} />
        {/* the bowl on the bench catches the light */}
        <g opacity={pr(t, bowl - 0.6, bowl - 0.2)}>
          <Bowl t={t} x={620} y={628} s={0.5} />
          {t > bowl && <Glow x={620} y={590} r={120 * (1 + 0.1 * sn(t, 0.6))} c="#fff0a8" o={0.8} />}
        </g>
        {DOGS.map((x, i) => {
          const [lx, ly] = dotLip(x, 1012, 0.95, true);
          return (
            <g key={i}>
              <DotDog t={t} x={x} y={1012} s={0.95} flip o={pr(t, dogs - 0.3 + i * 0.15, dogs + 0.2 + i * 0.15)} />
              <Drool t={t} a={early - 0.2 + i * 0.18} x={lx} y={ly} r={13} fall={190} />
              <Drool t={t} a={bowl + 0.1 + i * 0.12} x={lx} y={ly} r={13} fall={190} />
              <Drool t={t} a={step(1 + i) + 0.1} x={lx} y={ly} r={14} fall={190} />
              {t > early && t < bowl && <Txt x={lx + 10} y={ly - 90 + sn(t, 0.5, i / 3) * 4} s={60} c="#e8553f" o={pr(t, early + i * 0.18, early + 0.3 + i * 0.18)}>!</Txt>}
            </g>
          );
        })}
        {[...Array(6)].map((_, i) => (
          <Step key={i} x={180 + i * 120} y={1030 + (i % 2 ? 34 : 0)} left={i % 2 === 0} o={pr(t, step(i), step(i) + 0.1) * (1 - pr(t, LE(3) + 0.2, LE(3) + 0.6))} />
        ))}
      </Stage>
      <Shafts t={t} x={500} o={0.13} />
      <Motes t={t} n={40} c="#fff3c8" o={0.7} r={4} />
      <Sepia o={0.55 * (1 - pr(t, L(3) + 0.6, L(3) + 3))} />
      <rect width={1920} height={1080} fill="#fff6e0" opacity={0.12} style={{mixBlendMode: 'screen'}} />
      <Word t={t} a={wd(3, 'pavlov') - 0.1} b={nob - 0.4} x={760} y={150} s={68}>
        Ivan Pavlov
      </Word>
      <Word t={t} a={wd(3, 'russian')} b={nob - 0.4} x={760} y={262} s={44} c="#e8553f">
        Russia
      </Word>
      <Word t={t} a={wd(3, 'century') - 0.6} b={nob - 0.3} x={1460} y={300} s={96} c="#9a6312">
        {String(Math.round(mix(2026, 1904, pr(t, wd(3, 'century') - 0.5, wd(3, 'ago') + 0.2, eio))))}
      </Word>
      <g transform={`translate(0 ${(1 - pr(t, nob - 0.4, nob + 0.2, back)) * -500})`} opacity={1 - pr(t, dogs - 0.3, dogs)}>
        <Medal x={1500} y={330} s={1.1} spin={(t - nob) * 5 * (1 - pr(t, nob, nob + 1.4))} />
        {t > nob && <Sparks t={t} n={10} x={1400} y={230} w={200} h={200} />}
        <Word t={t} a={nob + 0.2} x={1500} y={510} s={50} c="#9a6312">
          Nobel Prize 1904
        </Word>
      </g>
      <Word t={t} a={dig} b={dogs - 0.3} x={760} y={262} s={44} c="#2f9a4a">
        for digestion
      </Word>
      <Word t={t} a={early} b={bowl - 0.2} x={960} y={140} s={64} c="#e8553f">
        too early!
      </Word>
    </g>
  );
};

/* the kitchen, where Toffee learns nothing and drools anyway */
const KX = 1240,
  KY = 1040;
/* 4  So he began with what nobody has to learn ... Toffee becomes a small fountain. */
const S4: React.FC<T> = ({t}) => {
  const learn = wd(4, 'learn'),
    food = wd(4, 'food'),
    sal = wd(4, 'saliva'),
    us = wd(4, 'stimulus'),
    ur = wd(4, 'response'),
    tests = wd(4, 'tests'),
    bis = wd(4, 'biscuit'),
    fount = wd(4, 'fountain');
  const v = fly(t, [[L(4) - 0.4, 1240, 640, 1.5], [learn + 0.4, 1220, 600, 1.34], [food - 0.2, 1240, 640, 1.42], [sal + 0.3, 1230, 650, 1.44], [sal + 1.0, 900, 560, 1.05], [ur + 0.6, 920, 560, 1.04], [tests, 900, 650, 1.1], [bis + 0.8, 1000, 640, 1.14], [fount + 0.2, 1000, 600, 1.16], [LE(4) + 0.8, 1010, 600, 1.2]]);
  const [mx, my] = mouthOf('toffee_tilt', KX, KY, H * 1.2),
    [tx, ty] = dAt('toffee_tilt', KX, KY, H * 1.2, 300, 40);
  const MX = 560;
  const walkIn = pr(t, tests - 0.15, tests + 0.7, eo);
  const [hx, hy] = mAt('meher_ring', MX, 1050, H, HAND.ring[0], HAND.ring[1]);
  const fly1 = pr(t, bis + 0.3, bis + 1.1, lin),
    bx = mix(hx - 500 * (1 - walkIn), mx, fly1),
    by = mix(hy, my, fly1) - Math.sin(fly1 * Math.PI) * 260;
  const cap = pr(t, learn - 0.5, learn, ei),
    capOff = pr(t, learn + 0.15, learn + 0.65, eo);
  const fp = pr(t, fount - 0.4, fount + 0.2, back) * (1 - pr(t, LE(4) + 0.6, LE(4) + 1.2));
  const diag = pr(t, sal + 0.7, sal + 1.0) * (1 - pr(t, tests - 0.5, tests - 0.15));
  return (
    <g>
      <Paint />
      <Stage id="kitchen" v={knock(v, t, fount - 0.3, 14)}>
        <Toffee t={t} id="toffee_tilt" x={KX} y={KY} h={H * 1.2} sq={fp * Math.abs(sn(t, 0.4)) * 0.6 + (t > food && t < food + 0.5 ? 0.6 * Math.abs(Math.sin((t - food) * 19)) : 0)} a={t > bis + 1.1 && t < fount ? 3 : 0} />
        {t > tests - 0.15 && <Meher t={t} id={t > fount - 0.2 ? 'meher_laugh' : 'meher_ring'} x={MX - 500 * (1 - walkIn)} y={1050} h={H} mood={t > fount - 0.2 ? 'laugh' : 'happy2'} lx={0.8} hop={Math.abs(Math.sin(walkIn * Math.PI * 4)) * 16 * (walkIn < 1 ? 1 : 0)} />}
        {t > food - 0.25 && t < food + 0.1 && <Biscuit x={mx} y={mix(my - 420, my - 10, pr(t, food - 0.25, food + 0.1, ei))} s={1.1} a={(t - food) * 400} />}
        {t > food && t < food + 0.6 && <Sparks t={t} n={6} x={mx - 90} y={my - 120} w={180} h={100} />}
        <Drool t={t} a={sal - 0.1} x={mx} y={my} r={15} fall={KY - my - 10} />
        <Drool t={t} a={ur + 0.1} x={mx} y={my} r={13} fall={KY - my - 10} />
        {t > tests - 0.15 && fly1 < 0.86 && <Biscuit x={bx} y={by + 20} s={1.2} a={fly1 * 540 - 20} />}
        <Fountain t={t} x={mx} y={my + 10} p={fp} s={1.1} />
        {/* a graduation cap he does not need */}
        {cap > 0 && capOff < 1 && (
          <g transform={`translate(${tx + capOff * 300} ${mix(ty - 500, ty, cap) - Math.sin(capOff * Math.PI) * 200}) rotate(${-8 + capOff * 200}) scale(1.5)`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
            <path d="M-90 -20L0 -50L90 -20L0 10Z" fill="#1f2f52" />
            <path d="M-50 -6V20Q0 40 50 20V-6" fill="#1f2f52" />
            <path d="M0 -20L70 0V40" stroke="#ffd23a" strokeWidth={6} fill="none" />
            <circle cx={70} cy={46} r={8} fill="#ffd23a" />
          </g>
        )}
        <No t={t} a={learn} x={tx + 150} y={ty - 60} s={0.7 * (1 - capOff)} />
      </Stage>
      <Air t={t} lift={0.06} />
      {/* the reflex, drawn as a pair */}
      {diag > 0 && (
        <g opacity={diag}>
          <Card t={t} x={340} y={300} s={popIn(t, sal + 0.8) * (1 + 0.08 * Math.exp(-Math.max(0, t - us) * 4) * (t > us ? 1 : 0))} icon="biscuit" label="US" tone="#e8553f" />
          <Go a={[470, 300]} b={[790, 300]} p={pr(t, sal + 1.0, sal + 1.4, eo)} />
          <Card t={t} x={930} y={300} s={popIn(t, sal + 1.3) * (1 + 0.08 * Math.exp(-Math.max(0, t - ur) * 4) * (t > ur ? 1 : 0))} icon="drop" label="UR" tone="#3a7ad8" />
          <Word t={t} a={us - 0.2} x={340} y={530} s={38} c="#e8553f">
            unconditioned stimulus
          </Word>
          <Word t={t} a={ur - 0.2} x={930} y={530} s={38} c="#3a7ad8">
            unconditioned response
          </Word>
        </g>
      )}
      <Word t={t} a={learn - 0.2} b={food - 0.3} x={600} y={200} s={60}>
        no learning
      </Word>
    </g>
  );
};

/* 5  But a new sound means nothing ... That is a neutral stimulus. */
const GX = 1260,
  GY = 1030;
const S5: React.FC<T> = ({t}) => {
  const nothing = wd(5, 'nothing'),
    note = wd(5, 'note'),
    tilts = wd(5, 'tilts'),
    pol = wd(5, 'politely'),
    exp = wd(5, 'explain'),
    neu = wd(5, 'neutral');
  const v = fly(t, [[L(5) - 0.3, 600, 560, 1.12], [note, 900, 600, 1.05], [tilts, 1080, 600, 1.16], [exp, 1200, 575, 1.3], [neu, 1100, 580, 1.2], [LE(5) + 0.8, 1080, 585, 1.16]]);
  const MX = 720;
  const [fa, fb] = [mAt('meher_flute', MX, 1030, H, 470, 330), mAt('meher_flute', MX, 1030, H, 800, 250)];
  const [mx, my] = mouthOf('toffee_tilt', GX, GY, H * 1.02),
    nq = pr(t, note, tilts + 0.3, eio),
    stop = t > exp ? pr(t, exp + 0.6, neu - 0.2, ei) : 0,
    nx = mix(fb[0] + 20, GX + 230, nq) + stop * 300,
    ny = mix(fb[1] - 40, my - 260, nq) - Math.sin(nq * Math.PI) * 120 - stop * 500 + sn(t, 1.2) * 10;
  const tilt = pr(t, tilts, tilts + 0.5, back) * 6;
  return (
    <g>
      <Paint />
      <Stage id="garden" v={v}>
        <Flute a={fa} b={fb} w={18} />
        <Meher t={t} id="meher_flute" x={MX} y={1030} h={H} mood={t > exp ? 'sour' : 'calm'} shut={t < exp ? 1 : 0} lx={0.8} />
        <g transform={`rotate(${tilt + sn(t, 3) * 0.8} ${GX} ${GY - 300})`}>
          <Toffee t={t} id="toffee_tilt" x={GX} y={GY} h={H * 1.02} />
        </g>
        <g opacity={pr(t, tilts - 0.2, tilts + 0.2)}>
          <Meter t={t} x={GX + 300} y={GY} h={300} level={0.02} />
        </g>
        {t > note - 0.1 && stop < 1 && <Note t={t} x={nx} y={ny} s={1.2 * (1 - stop * 0.5)} mood={t > exp ? 'oops' : 'hi'} a={sn(t, 0.8) * 8 + stop * 40} />}
        {t > note && t < note + 1.2 && <Ding t={t} a={note} x={fb[0]} y={fb[1]} r={110} c="#5d8cf0" />}
      </Stage>
      <Motes t={t} n={30} c="#ffffff" o={0.6} r={4} vx={20} />
      <Word t={t} a={nothing - 0.2} b={note - 0.3} x={1300} y={200} s={60}>
        a new sound
      </Word>
      <g opacity={pr(t, neu - 0.2, neu + 0.2)}>
        <Card t={t} x={1600} y={210} s={popIn(t, neu - 0.1) * 0.85} icon="note" label="NS" tone="#8a96a8" a={-4} />
        <Word t={t} a={neu} x={1600} y={440} s={44} c="#5a6678">
          neutral stimulus
        </Word>
      </g>
    </g>
  );
};


/* 6  So Pavlov made a pair ... and the drool is a conditioned response. */
const S6: React.FC<T> = ({t}) => {
  const pair = wd(6, 'pair'),
    again = wd(6, 'again', 2),
    story = wd(6, 'story'),
    met = wd(6, 'metronome'),
    soon = wd(6, 'soon'),
    alone = wd(6, 'alone'),
    cs = wd(6, 'stimulus'),
    cr = wd(6, 'response');
  const v = fly(t, [[L(6) - 0.4, 900, 520, 1.2], [pair + 0.4, 960, 580, 1.06], [again, 1060, 620, 1.1], [met - 0.5, 1150, 500, 1.12], [met + 0.3, 1300, 450, 1.25], [soon - 0.3, 960, 580, 1.08], [alone + 0.4, 1330, 700, 1.36], [cs - 0.3, 1300, 680, 1.3], [cs + 0.3, 1060, 620, 1.1], [LE(6) + 0.6, 1080, 620, 1.12]]);
  const W = 230,
    SP = 290,
    NOW = 1390,
    X0 = 700,
    t0 = L(6) - 0.2;
  const u = Math.max(0, t - t0) * SP;
  const cross = (k: number) => t0 + (X0 + k * W - NOW) / SP;
  const DX = 1290,
    [lx, ly] = dotLip(DX, 1000, 1.3);
  const metOn = (k: number) => {
      const c = cross(k);
      return c > met - 0.6 && c < met + 1.6;
    },
    gone = (k: number) => cross(k) > alone - 0.4;
  const passed = Math.max(0, Math.floor((t - t0) * SP / W / 2 + (X0 - NOW) / W / 2 * -1 + 1));
  return (
    <g>
      <Paint />
      <Stage id="lab" v={v}>
        {/* the strip of pairs, running past the dog */}
        <g opacity={pr(t, L(6), L(6) + 0.5)}>
          <rect x={-200} y={300} width={2400} height={240} fill="#2a1a10" opacity={0.85} rx={10} />
          {[...Array(34)].map((_, i) => (
            <rect key={i} x={((i * 70 - u) % 2380 + 2380) % 2380 - 190} y={312} width={36} height={18} rx={5} fill="#fff3d6" opacity={0.8} />
          ))}
          {[...Array(34)].map((_, i) => (
            <rect key={i} x={((i * 70 - u) % 2380 + 2380) % 2380 - 190} y={510} width={36} height={18} rx={5} fill="#fff3d6" opacity={0.8} />
          ))}
          {[...Array(40)].map((_, k) => {
            const x = X0 + k * W - u - 800,
              kk = k - Math.round(800 / W);
            if (x < -300 || x > 2300) return null;
            const bell = kk % 2 === 0,
              c = cross(kk),
              pass = t > c && t < c + 1.2,
              yank = !bell && gone(kk) ? pr(t, Math.max(alone - 0.3, c - 2.5), Math.max(alone, c - 2.2), ei) : 0;
            return (
              <g key={k} transform={`translate(${x} 420)`}>
                <rect x={-W / 2 + 12} y={-80} width={W - 24} height={160} rx={16} fill={pass ? '#fff6c8' : '#fffdf6'} stroke={bell ? '#e0a030' : '#3a6ad8'} strokeWidth={6} />
                <g transform={`translate(0 ${-yank * 600}) rotate(${yank * 40})`} opacity={1 - yank}>
                  {bell ? metOn(kk) ? <Metronome t={t} x={0} y={66} s={0.62} /> : <Bell t={t} x={0} y={60} s={0.72} a={pass ? Math.sin((t - c) * 14) * 20 * (1 - (t - c) / 1.2) : 0} /> : <Bowl t={t} x={0} y={58} s={0.6} steam={0} />}
                </g>
                {!bell && yank > 0.9 && <Txt x={0} y={14} s={44} c="#c8b8a0">?</Txt>}
              </g>
            );
          })}
          {/* the moment marker */}
          <path d={`M${NOW} 280V560`} stroke="#e8553f" strokeWidth={8} strokeLinecap="round" />
          <path d={`M${NOW - 22} 270L${NOW + 22} 270L${NOW} 296Z`} fill="#e8553f" />
        </g>
        {[...Array(16)].map((_, k) => {
          const c = cross(k);
          const bell = k % 2 === 0;
          // before learning: drool when the food passes; once learned: drool at the sound
          const go = bell ? c > soon - 0.4 : c < soon - 0.4;
          if (!go || c > LE(6) + 1) return null;
          return (
            <g key={k}>
              <Drool t={t} a={c + 0.15} x={lx} y={ly} r={17} fall={1000 - ly - 12} />
              {bell && <Ding t={t} a={c} x={NOW} y={420} r={160} c={metOn(k) ? '#ff8a3a' : '#ffc93a'} />}
            </g>
          );
        })}
        <DotDog t={t} x={DX} y={1000} s={1.3} />
      </Stage>
      <Shafts t={t} x={400} o={0.12} />
      <rect width={1920} height={1080} fill="#fff6e0" opacity={0.12} style={{mixBlendMode: 'screen'}} />
      <Word t={t} a={wd(6, 'first') - 0.1} b={story - 0.3} x={460} y={150} s={56} c="#e0a030">
        sound, then food
      </Word>
      <Word t={t} a={again - 0.1} b={story - 0.3} x={1460} y={150} s={56} c="#e8553f">
        {`again x ${Math.max(1, Math.min(40, passed))}`}
      </Word>
      <Word t={t} a={met - 0.2} b={soon - 0.4} x={1300} y={170} s={56} c="#ff8a3a">
        a metronome too
      </Word>
      <Word t={t} a={alone - 0.2} b={cs - 0.3} x={640} y={430} s={60}>
        sound alone
      </Word>
      <g opacity={pr(t, cs - 0.3, cs)}>
        <Card t={t} x={330} y={640} s={popIn(t, cs - 0.2) * 0.8} icon="bell" label="CS" tone="#e0a030" ring={1} />
        <Go a={[440, 640]} b={[720, 640]} p={pr(t, cs + 0.2, cr - 0.3, eo)} />
        <Word t={t} a={cs} x={330} y={860} s={34} c="#b07010">
          conditioned stimulus
        </Word>
        <Card t={t} x={830} y={640} s={popIn(t, cr - 0.2) * 0.8} icon="drop" label="CR" tone="#3a7ad8" />
        <Word t={t} a={cr} x={830} y={860} s={34} c="#3a7ad8">
          conditioned response
        </Word>
      </g>
    </g>
  );
};

/* the living room of the bungalow */
const HX = 1270,
  HY = 1030,
  MXh = 700;
/* a speaker that says nothing */
const Mute: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <circle r={64} fill="#fffdf6" stroke={NAVY} strokeWidth={6} />
      <path d="M-34 -14H-16L6 -32V32L-16 14H-34Z" fill={NAVY} />
      <path d="M18 -16L42 16M42 -16L18 16" stroke="#e8553f" strokeWidth={9} />
    </g>
  );

/* 7  Meher sets out to prove the bell innocent ... That is extinction. */
const S7: React.FC<T> = ({t}) => {
  const inn = wd(7, 'innocent'),
    week = wd(7, 'week'),
    food = wd(7, 'food'),
    sil = wd(7, 'silently'),
    one = wd(7, 'one'),
    three = wd(7, 'three'),
    seven = wd(7, 'seven'),
    sig = wd(7, 'signal'),
    ext = wd(7, 'extinction');
  const v = fly(t, [[L(7) - 0.4, 900, 600, 1.08], [inn + 0.4, 820, 520, 1.22], [food, 1000, 600, 1.08], [sil + 0.5, 1150, 640, 1.14], [one - 0.3, 1250, 630, 1.16], [three + 0.6, 1280, 625, 1.2], [seven, 1250, 625, 1.16], [sig + 0.6, 1280, 615, 1.2], [LE(7) + 0.6, 1210, 620, 1.14]]);
  const day = t < one ? 1 : t < three ? 1 : t < seven ? 3 : 7,
    fl = (t > one - 0.3 && t < one + 0.3) || (t > three - 0.3 && t < three + 0.3) || (t > seven - 0.3 && t < seven + 0.3) ? 1 : 0;
  const level = t < one ? 0.2 : kf(t, [[one - 0.2, 0.2], [one + 0.4, 0.95], [three - 0.2, 0.9], [three + 0.4, 0.42], [seven - 0.2, 0.4], [seven + 0.5, 0.0]]);
  const rings = [L(7) + 0.4, week + 0.1, food + 0.2, one - 0.4, three - 0.4, seven - 0.4];
  const ringing = rings.some((r) => t > r && t < r + 1.2),
    lastR = rings.filter((r) => t > r).pop() ?? -9,
    swing = t - lastR < 1.2 ? Math.sin((t - lastR) * 13) * 24 * (1 - (t - lastR) / 1.2) : 0;
  const [hx, hy] = mAt('meher_ring', MXh, HY + 10, H, HAND.ring[0], HAND.ring[1]),
    turn = t > seven - 0.1;
  const [ox, oy] = turn ? mouthOf('toffee_turn', HX, HY, H, true) : mouthOf('toffee_sit', HX, HY, H);
  const bowlX = mix(2100, HX - 330, pr(t, sil - 0.5, sil + 0.6, eo));
  return (
    <g>
      <Paint />
      <Stage id="hall" v={v}>
        <Calendar x={905} y={640} s={0.56} day={day} flip={fl * ((t * 3) % 1)} />
        {t > sil - 0.6 && <Bowl t={t} x={bowlX} y={HY - 4} s={0.6} />}
        <HeldBell t={t} x={hx} y={hy - 20} s={0.7} a={swing} ring={ringing ? 1 : 0} />
        <Meher t={t} id="meher_ring" x={MXh} y={HY + 10} h={H} mood={t > seven ? 'happy2' : t > inn ? 'sly' : 'happy'} lx={0.8} />
        {rings.map((r, i) => (
          <Ding key={i} t={t} a={r} x={hx + 30} y={hy + 90} r={110} c={i > 3 ? '#e8c87a' : '#ffc93a'} />
        ))}
        {turn ? <Toffee t={t} id="toffee_turn" x={HX + 30} y={HY} h={H} flip sq={pr(t, seven - 0.1, seven + 0.3, back) < 1 ? 0.4 : 0} /> : <Toffee t={t} id="toffee_sit" x={HX} y={HY} h={H} />}
        <Trickle t={t} x={ox} y={oy} on={t > one - 0.2 && t < three + 0.8 ? (t < three - 0.2 ? 1.6 : 0.6) : 0} rate={t < three - 0.2 ? 3 : 0.9} fall={HY - oy - 10} />
        <Meter t={t} x={HX + 300} y={HY} h={320} level={level} />
        <Signal x={HX - 130} y={HY - 600} s={popIn(t, sig - 0.2) * 0.85} bars={0} cross={pr(t, sig + 0.2, sig + 0.5)} />
        <Bell t={t} x={hx} y={hy} s={0.0001} halo={t > inn - 0.2 && t < week ? 1 : 0} />
      </Stage>
      <Air t={t} lift={0.08} />
      <Glow x={0} y={0} r={1} c="#ffffff" o={0} />
      <Word t={t} a={inn - 0.1} b={week - 0.2} x={1420} y={190} s={64} c="#2f9a4a">
        innocent?
      </Word>
      <Word t={t} a={food - 0.2} b={sil - 0.3} x={1380} y={170} s={60} c="#e8553f">
        bell, no food
      </Word>
      <Mute x={1500} y={300} s={popIn(t, sil - 0.1) * (1 - pr(t, one - 0.6, one - 0.3))} />
      <Word t={t} a={one - 0.1} b={three - 0.2} x={1250} y={170} s={60} c="#3a7ad8">
        a flood
      </Word>
      <Word t={t} a={three - 0.1} b={seven - 0.2} x={1250} y={170} s={60} c="#3a7ad8">
        a trickle
      </Word>
      <Pop t={t} a={ext} x={1440} y={130} s={100} c="#ffc93a">
        EXTINCTION
      </Pop>
    </g>
  );
};

/* 8  Victory. Meher hides the bell ... That is spontaneous recovery. */
const S8: React.FC<T> = ({t}) => {
  const vic = wd(8, 'victory'),
    hides = wd(8, 'hides'),
    once = wd(8, 'once'),
    rg = wd(8, 'rings'),
    again = wd(8, 'again'),
    asleep = wd(8, 'asleep'),
    rec = wd(8, 'recovery');
  const v = fly(t, [[L(8) - 0.4, 760, 560, 1.18], [hides, 800, 620, 1.14], [hides + 1.4, 960, 600, 1.06], [once - 0.3, 900, 600, 1.08], [again, 1130, 600, 1.2], [asleep, 1120, 600, 1.2], [LE(8) + 0.6, 1060, 590, 1.14]]);
  const MX = 560,
    TX8 = 1230;
  const drawer = pr(t, hides + 0.2, hides + 0.6, eo) * (1 - pr(t, hides + 1.0, hides + 1.3, ei)) + pr(t, once - 0.9, once - 0.5, eo);
  const [hx, hy] = mAt('meher_ring', MX, HY + 10, H, HAND.ring[0], HAND.ring[1]);
  const into = pr(t, hides + 0.3, hides + 0.9, eio),
    out = pr(t, once - 0.6, once - 0.1, eio);
  const holding = t < hides + 0.3 || t > once - 0.1;
  const bx = holding ? hx : mix(hx, 760, t < once ? into : 1 - out),
    by = holding ? hy - 20 : mix(hy - 20, 600, t < once ? into : 1 - out) - Math.sin((t < once ? into : out) * Math.PI) * 120;
  const dayN = t < hides + 1.2 ? 1 : t < once - 1 ? Math.min(7, 1 + Math.floor((t - hides - 1.2) / ((once - 1 - hides - 1.2) / 7))) : 7;
  const level = kf(t, [[rg, 0], [again, 0.92], [LE(8) + 2, 0.86]]);
  const laugh = t < hides || (t > hides + 0.95 && t < once - 0.7);
  const sit = t > again - 0.15;
  const [ox, oy] = sit ? mouthOf('toffee_sit', TX8, HY, H) : mouthOf('toffee_tilt', TX8, HY, H * 1.02);
  const swing = t > rg && t < rg + 1.6 ? Math.sin((t - rg) * 13) * 26 * (1 - (t - rg) / 1.6) : 0;
  return (
    <g>
      <Paint />
      <Stage id="hall" v={v}>
        <Calendar x={905} y={640} s={0.56} day={dayN} flip={t > hides + 1.2 && t < once - 1 ? (t * 4) % 1 : 0} />
        {/* the coffee table drawer, where the bell spends its week */}
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <rect x={690} y={668 + drawer * 30} width={140} height={44} rx={6} fill="url(#pWood)" />
          <rect x={700} y={668 + drawer * 30} width={120} height={drawer * 14} fill="#3a1a08" stroke="none" />
          <circle cx={760} cy={690 + drawer * 30} r={7} fill="url(#pBrassV)" strokeWidth={2} />
        </g>
        {!holding && t > hides + 0.3 && (t < hides + 0.95 || t > once - 0.6) && <Bell t={t} x={bx} y={by + 128 * 0.7} s={0.7} />}
        {holding && !laugh && <HeldBell t={t} x={bx} y={by} s={0.7} a={swing} ring={t > rg && t < rg + 1.4 ? 1 : 0} />}
        {laugh ? (
          <Meher t={t} id="meher_laugh" x={MX + 20} y={HY + 10} h={H} mood="laugh" hop={Math.abs(sn(t - vic, 0.6)) * 30 * (t < hides ? 1 - pr(t, vic, hides) : 0.3)} />
        ) : (
          <Meher t={t} id="meher_ring" x={MX} y={HY + 10} h={H} mood={t > again ? 'shock' : 'sly'} lx={0.8} />
        )}
        <Ding t={t} a={rg} x={hx + 30} y={hy + 90} r={120} n={4} />
        {sit ? <Toffee t={t} id="toffee_sit" x={TX8} y={HY} h={H} sq={pr(t, again - 0.15, again + 0.2) < 1 ? 0.5 : 0} /> : <Toffee t={t} id="toffee_tilt" x={TX8} y={HY} h={H * 1.02} />}
        <Drool t={t} a={again - 0.2} x={ox} y={oy} r={16} fall={HY - oy - 10} />
        <Drool t={t} a={again + 0.9} x={ox} y={oy} r={13} fall={HY - oy - 10} />
        <Meter t={t} x={TX8 + 300} y={HY} h={320} level={level} sleepy={t < rg + 0.3 ? 1 : 0} wake={t > rg + 0.3 ? 1 : 0} />
      </Stage>
      <Confetti t={t} a={vic} x={560} y={300} n={60} v={1100} />
      <Air t={t} lift={0.08} />
      <Word t={t} a={vic - 0.05} b={hides - 0.1} x={1300} y={170} s={72} c="#2f9a4a">
        VICTORY!
      </Word>
      <Word t={t} a={once - 0.1} b={again - 0.1} x={1300} y={170} s={60} c="#e8553f">
        just once
      </Word>
      <Pop t={t} a={rec - 0.4} x={1280} y={130} s={84} c="#ffc93a">
        SPONTANEOUS
      </Pop>
      <Pop t={t} a={rec - 0.1} x={1280} y={240} s={84} c="#ffc93a">
        RECOVERY
      </Pop>
    </g>
  );
};

/* 9  But order matters too ... which is why there is no after dinner bell. */
const S9: React.FC<T> = ({t}) => {
  const order = wd(9, 'order'),
    until = wd(9, 'until'),
    lands = wd(9, 'lands'),
    best = wd(9, 'best'),
    del = wd(9, 'delayed'),
    after = wd(9, 'after'),
    hardly = wd(9, 'hardly'),
    back_ = wd(9, 'backward'),
    nod = wd(9, 'no');
  const v = fly(t, [[L(9) - 0.4, 1060, 600, 1.1], [until, 1100, 640, 1.05], [lands + 0.3, 1200, 630, 1.1], [del + 0.5, 1150, 620, 1.07], [after, 1080, 620, 1.05], [hardly + 0.8, 1140, 630, 1.08], [nod - 0.5, 1220, 600, 1.12], [LE(9) + 0.6, 1230, 600, 1.13]]);
  const MX = 560,
    [ox, oy] = mouthOf('toffee_sit', TX, TY, H),
    [hx, hy] = mAt('meher_ring', MX, 1040, H, HAND.ring[0], HAND.ring[1]);
  // first try: the bell rings all the way until the bowl lands
  const r1 = until - 0.4,
    l1 = lands;
  const bowl1 = mix(MX + 140, ox + 10, pr(t, r1, l1, eio));
  const ring1 = t > r1 && t < l1;
  // second try: dinner first, the bell after
  const l2 = after - 0.6,
    r2 = after + 0.5;
  const ring2 = t > r2 && t < r2 + 0.7;
  const swing = ring1 ? Math.sin(t * 13) * 24 : ring2 ? Math.sin((t - r2) * 9) * 8 : 0;
  const plate = pr(t, nod - 0.3, nod + 0.2, back);
  const lvl = t < after - 1 ? kf(t, [[r1, 0.1], [l1, 0.95]]) : kf(t, [[after - 1, 0.95], [after - 0.6, 0.15], [r2 + 0.5, 0.22]]);
  return (
    <g>
      <Paint />
      <Stage id="dining" v={knock(v, t, l1, 8)}>
        {/* the after-dinner plate, with the bell lying on it */}
        {plate > 0 && (
          <g transform={`translate(${BX - 60} ${BY}) scale(${plate * 1.3})`}>
            <ellipse cx={0} cy={0} rx={110} ry={22} fill="#fffdf6" stroke={INK} strokeWidth={4} />
            <ellipse cx={0} cy={-2} rx={78} ry={13} fill="#f3ead8" />
            {[-40, 40].map((d) => (
              <circle key={d} cx={d} cy={-14} r={18} fill="#9a3a1a" stroke={INK} strokeWidth={3} />
            ))}
            <g transform="rotate(-80) translate(0 0)">
              <Bell t={t} x={20} y={-10} s={0.5} sad />
            </g>
          </g>
        )}
        {t < after - 0.9 && <Bowl t={t} x={bowl1} y={TY + 18} s={0.62} />}
        {t > after - 0.9 && <Bowl t={t} x={ox + 10} y={TY + 18} s={0.62 * pr(t, after - 0.9, after - 0.6, back)} full={1 - pr(t, after - 0.3, r2 + 0.4)} />}
        <Toffee t={t} id="toffee_sit" x={TX} y={TY} h={H} sq={t > l1 && t < l1 + 0.3 ? 0.5 : 0} />
        <HeldBell t={t} x={hx} y={hy - 20} s={0.7} a={swing} ring={ring1 ? 1 : ring2 ? 0.3 : 0} />
        <Meher t={t} id="meher_ring" x={MX} y={1040} h={H} mood={t > hardly ? 'worry' : 'happy2'} lx={0.8} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (r1 + i * 0.45 < l1 ? <Ding key={i} t={t} a={r1 + i * 0.45} x={hx + 30} y={hy + 90} r={110} /> : null))}
        {ring2 && <Ding t={t} a={r2} x={hx} y={hy + 80} r={90} c="#c8b8a0" n={2} w={5} />}
        <Drool t={t} a={l1 - 0.5} x={ox} y={oy} r={16} fall={TY - oy - 10} />
        <Meter t={t} x={1270} y={TY} h={250} level={lvl} />
      </Stage>
      <Air t={t} />
      {/* the two orders, as bars: not to scale */}
      <g opacity={pr(t, order - 0.2, order + 0.3) * (1 - pr(t, nod - 0.6, nod - 0.2))} transform={`translate(0 ${(1 - pr(t, order - 0.2, order + 0.4, back)) * -60})`}>
        <rect x={826} y={46} width={1040} height={300} rx={36} fill="#7a3a10" opacity={0.2} />
        <rect x={820} y={40} width={1040} height={300} rx={36} fill="#fffdf6" stroke={NAVY} strokeWidth={5} />
        <Txt x={1826} y={322} s={30} c="#7a5a3a" anchor="end">
          not to scale
        </Txt>
        {/* the bell rings until the bowl lands */}
        <g transform="translate(0 130)">
          <Bell t={t} x={900} y={40} s={0.56} ring={ring1 ? 1 : 0} />
          <rect x={960} y={-18} width={mix(0, 500, pr(t, until - 0.4, lands, lin))} height={36} rx={18} fill="#ffc93a" stroke="#b07010" strokeWidth={3} />
          <g opacity={pr(t, lands - 0.1, lands + 0.2)}>
            <Bowl t={t} x={1530} y={40} s={0.46} steam={0} />
          </g>
          <g opacity={pr(t, best - 0.1, best + 0.2)}>
            <path d="M1576 0l18 20l38 -44" stroke="#2f9a4a" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <Txt x={1640} y={18} s={50} c="#2f9a4a" anchor="start">
              best
            </Txt>
          </g>
        </g>
        {/* dinner first, then a feeble ring */}
        <g transform="translate(0 255)" opacity={pr(t, after - 0.6, after - 0.2)}>
          <Bowl t={t} x={910} y={34} s={0.46} steam={0} />
          <Bell t={t} x={1030} y={36} s={0.5} sad />
          <rect x={1080} y={-12} width={mix(0, 160, pr(t, r2, r2 + 0.6, lin))} height={24} rx={12} fill="#d8c8a8" stroke="#9a8a70" strokeWidth={3} />
          <g opacity={pr(t, hardly - 0.1, hardly + 0.2)}>
            <path d="M1578 -18l30 30M1608 -18l-30 30" stroke="#e8553f" strokeWidth={12} strokeLinecap="round" />
            <Txt x={1640} y={14} s={50} c="#e8553f" anchor="start">
              hardly
            </Txt>
          </g>
        </g>
      </g>
      <Word t={t} a={del - 0.1} b={after - 0.6} x={880} y={420} s={52} c="#b07010">
        delayed conditioning
      </Word>
      <Word t={t} a={back_ - 0.1} b={nod - 0.6} x={880} y={420} s={52} c="#8a6a50">
        backward conditioning
      </Word>
      <g opacity={plate}>
        <Word t={t} a={nod} x={1240} y={220} s={60} c="#e8553f">
          no after-dinner bell
        </Word>
      </g>
    </g>
  );
};


/* the front of a passing bicycle: handlebar, bell and a basket of flowers */
const Cycle: React.FC<{t: number; x: number; y: number; ring: number}> = ({t, x, y, ring}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-260 -40Q-120 -70 0 -60Q120 -70 260 -40" fill="none" stroke="#1d2a3a" strokeWidth={22} />
    <path d="M-260 -40Q-120 -70 0 -60Q120 -70 260 -40" fill="none" stroke="#9fb4c2" strokeWidth={10} />
    {[-270, 270].map((d) => (
      <rect key={d} x={d - 40} y={-62} width={80} height={40} rx={18} fill="#e8553f" />
    ))}
    <path d="M0 -60V200" stroke="#1d2a3a" strokeWidth={26} />
    <path d="M-150 20H150L120 200H-120Z" fill="#c98a4a" />
    <path d="M-140 70H140M-130 120H130M-60 20L-50 200M0 20V200M60 20L50 200" fill="none" strokeWidth={4} opacity={0.5} />
    {[[-90, 0, '#ff8fa3'], [-20, -14, '#ffd23a'], [50, -4, '#ff6a5a'], [110, 6, '#fff'], [-140, 10, '#ffd23a']].map(([cx, cy, c], i) => (
      <circle key={i} cx={cx as number} cy={cy as number} r={30} fill={c as string} strokeWidth={4} />
    ))}
    <g transform={`translate(150 -66) rotate(${ring > 0 ? Math.sin(t * 40) * 6 : 0})`}>
      <path d="M-34 0A34 30 0 0 1 34 0Z" fill="url(#pBrassV)" />
      <rect x={-38} y={-4} width={76} height={10} rx={5} fill="#c9d5db" strokeWidth={3} />
      <circle cx={0} cy={-30} r={7} fill="#c9d5db" strokeWidth={3} />
    </g>
  </g>
);
/* a microwave, glowing, seen in a window */
const Micro: React.FC<{t: number; x: number; y: number; s: number; on: number}> = ({t, x, y, s, on}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <rect x={-80} y={-50} width={160} height={100} rx={12} fill="#eef2f5" />
    <rect x={-66} y={-38} width={96} height={76} rx={8} fill={on > 0 ? '#ffe9a0' : '#3a4a56'} />
    <rect x={40} y={-38} width={26} height={76} rx={4} fill="#c9d5db" strokeWidth={2} />
    <circle cx={53} cy={-20} r={6} fill="#5a6a76" strokeWidth={1.5} />
    <rect x={44} y={0} width={18} height={8} rx={2} fill={on > 0 && Math.floor(t * 4) % 2 ? '#3fe07a' : '#2a3a4a'} strokeWidth={1} />
  </g>
);

/* 10  It spreads ... That is discrimination. */
const S10: React.FC<T> = ({t}) => {
  const spr = wd(10, 'spreads'),
    tem = wd(10, 'temple'),
    mic = wd(10, 'microwave'),
    bic = wd(10, 'bicycle'),
    alike = wd(10, 'alike'),
    gen = wd(10, 'generalisation'),
    deep = wd(10, 'deep'),
    chime = wd(10, 'chime'),
    diff = wd(10, 'different'),
    noth = wd(10, 'nothing'),
    dis = wd(10, 'discrimination');
  const cut = deep - 0.6;
  const TXl = 760,
    TYl = 960,
    hl = 760;
  const [ox, oy] = mouthOf('toffee_sit', TXl, TYl, hl, true);
  const v = fly(t, [[L(10) - 0.4, 800, 640, 1.2], [spr + 0.3, 900, 600, 1.08], [tem, 1280, 420, 1.2], [tem + 0.9, 1300, 440, 1.22], [mic, 700, 560, 1.16], [mic + 0.8, 720, 580, 1.12], [bic, 860, 640, 1.08], [alike, 900, 620, 1.06], [cut, 960, 600, 1.1]]);
  const hv = fly(t, [[cut, 1450, 600, 1.08], [chime, 1540, 540, 1.2], [noth, 1420, 640, 1.16], [LE(10) + 0.6, 1400, 650, 1.14]]);
  const cyc = pr(t, bic - 0.8, bic + 1.4, lin);
  const hits = [tem + 0.05, mic + 0.05, bic + 0.05];
  const [hox, hoy] = mouthOf('toffee_tilt', 1380, 1030, H * 1.02);
  return (
    <g>
      <Paint />
      {t < cut + 0.25 ? (
        <g>
          <Stage id="lane" v={v}>
            <Ding t={t} a={tem} x={1860} y={200} r={170} />
            <Ding t={t} a={tem + 0.5} x={1860} y={200} r={150} />
            <g opacity={pr(t, mic - 0.6, mic - 0.2)}>
              {/* a kitchen window in the wall: frame, warm room light, the microwave on its counter */}
              <rect x={286} y={452} width={168} height={180} rx={8} fill="#8a4a1e" stroke={INK} strokeWidth={4} />
              <rect x={298} y={464} width={144} height={156} rx={4} fill="#fff1cf" />
              <Glow x={370} y={545} r={140} c="#fff0a8" o={t > mic ? 0.9 : 0.45} />
              <rect x={298} y={588} width={144} height={14} fill="#c98a4a" />
              <Micro t={t} x={370} y={556} s={0.62} on={t > mic ? 1 : 0} />
              <path d="M298 464Q330 520 312 620H298Z" fill="#e8553f" opacity={0.85} />
              <path d="M442 464Q410 520 428 620H442Z" fill="#e8553f" opacity={0.85} />
              <path d="M370 464V620M298 542H442" stroke="#8a4a1e" strokeWidth={5} opacity={0.5} />
              <rect x={280} y={626} width={180} height={14} rx={4} fill="#fffaf0" stroke={INK} strokeWidth={3} />
            </g>
            <Ding t={t} a={mic} x={370} y={560} r={150} c="#3fd0a0" />
            <Toffee t={t} id="toffee_sit" x={TXl} y={TYl} h={hl} flip sq={hits.some((a) => t > a + 0.3 && t < a + 0.55) ? 0.5 : 0} />
            {hits.map((a, i) => (
              <Drool key={i} t={t} a={a + 0.35} x={ox} y={oy} r={14} fall={TYl - oy - 8} />
            ))}
            <Trickle t={t} x={ox} y={oy} on={pr(t, alike, alike + 0.4) * (1 - pr(t, gen + 0.6, gen + 1))} r={12} rate={1.6} fall={TYl - oy - 8} />
          </Stage>
          <Motes t={t} n={24} c="#ffffff" o={0.5} r={3.6} vx={18} />
          {cyc > 0 && cyc < 1 && <Cycle t={t} x={mix(-500, 2400, cyc)} y={980} ring={t > bic && t < bic + 0.8 ? 1 : 0} />}
          <Ding t={t} a={bic} x={mix(-500, 2400, cyc) + 150} y={914} r={120} />
          {/* three sounds, laid side by side: they look alike */}
          <g opacity={pr(t, alike - 0.3, alike) * (1 - pr(t, cut - 0.2, cut + 0.1))}>
            {['#ffc93a', '#3fd0a0', '#ff8a3a'].map((c, i) => (
              <g key={i} transform={`translate(${1250 + i * 190} 230)`}>
                <circle r={78} fill="#fffdf6" stroke={NAVY} strokeWidth={5} />
                <path d={`M-52 0${[...Array(8)].map((_, k) => `Q${-45 + k * 13} ${(k % 2 ? 1 : -1) * 36 * (0.8 + 0.2 * sn(t, 0.4, i / 3))} ${-39 + k * 13} 0`).join('')}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />
              </g>
            ))}
            <Txt x={1440} y={370} s={48} c={NAVY}>
              they sound alike
            </Txt>
          </g>
          <Word t={t} a={tem - 0.1} b={mic - 0.2} x={1100} y={150} s={56} c="#b07010">
            temple bell
          </Word>
          <Word t={t} a={mic - 0.1} b={bic - 0.2} x={1300} y={150} s={56} c="#2f9a7a">
            microwave
          </Word>
          <Word t={t} a={bic - 0.1} b={alike - 0.3} x={960} y={150} s={56} c="#e8553f">
            bicycle
          </Word>
          <Pop t={t} a={gen - 0.1} b={cut + 0.2} x={700} y={160} s={96} c="#ffc93a">
            GENERALISATION
          </Pop>
        </g>
      ) : (
        <g>
          <Stage id="hall" v={hv}>
            <Glow x={1893} y={182} r={200} c="#bcd4ff" o={0.5 * pr(t, chime - 0.2, chime + 0.2)} />
            <Ding t={t} a={chime - 0.1} x={1893} y={182} r={170} c="#3a4a9c" n={3} deep w={7} />
            <Ding t={t} a={chime + 1.1} x={1893} y={182} r={150} c="#3a4a9c" n={2} deep w={7} />
            {/* he hears the chime and yawns: nothing to do with dinner */}
            <g transform={`rotate(${t > noth - 0.3 ? -4 * pr(t, noth - 0.3, noth + 0.2, back) : 0} 1380 730)`}>
              <Toffee t={t} id="toffee_tilt" x={1380} y={1030} h={H * 1.02} sq={t > noth - 0.3 && t < noth + 1.2 ? -0.35 * Math.sin(pr(t, noth - 0.3, noth + 1.2) * Math.PI) : 0} />
            </g>
            {t > noth && <Txt x={1520} y={560 - pr(t, noth, LE(10) + 1) * 80} s={48} c={NAVY} o={Math.sin(pr(t, noth, noth + 1.6) * Math.PI)}>z</Txt>}
            {t > noth + 0.4 && <Txt x={1560} y={520 - pr(t, noth + 0.4, LE(10) + 1) * 90} s={62} c={NAVY} o={Math.sin(pr(t, noth + 0.4, noth + 2.0) * Math.PI)}>z</Txt>}
            <Meter t={t} x={1080} y={1030} h={300} level={0.03} />
            
          </Stage>
          <Air t={t} lift={0.08} />
          {/* the bell's quick bright ring against the clock's slow deep one */}
          <g opacity={pr(t, diff - 0.3, diff) * (1 - pr(t, dis - 0.4, dis - 0.1))}>
            {[0, 1].map((i) => (
              <g key={i} transform={`translate(${440 + i * 340} 300)`}>
                <circle r={112} fill="#fffdf6" stroke={NAVY} strokeWidth={5} />
                <path
                  d={i === 0 ? `M-78 0${[...Array(10)].map((_, k) => `Q${-70 + k * 15.6} ${(k % 2 ? 1 : -1) * 46 * (0.85 + 0.15 * sn(t, 0.3))} ${-62 + k * 15.6} 0`).join('')}` : `M-80 0Q-60 ${-60 * (0.85 + 0.15 * sn(t, 1.4))} -40 0T0 0T40 0T80 0`}
                  stroke={i === 0 ? '#ffc93a' : '#3a4a9c'}
                  strokeWidth={i === 0 ? 9 : 14}
                  fill="none"
                  strokeLinecap="round"
                />
                {i === 0 ? <Bell t={t} x={0} y={-118} s={0.34} /> : <Clock x={0} y={-112} s={0.42} h={8} m={0} />}
              </g>
            ))}
            {/* a drawn 'not equal' sign */}
            <path d="M584 286h52M584 318h52M624 266L596 338" stroke="#e8553f" strokeWidth={10} strokeLinecap="round" />
          </g>
          <Word t={t} a={diff - 0.2} b={dis - 0.3} x={610} y={490} s={56} c="#3a4a9c">
            too different
          </Word>
          <Pop t={t} a={dis - 0.1} x={760} y={170} s={92} c="#8fb4ff" edge="#14284a">
            DISCRIMINATION
          </Pop>
        </g>
      )}
      {t > cut - 0.1 && t < cut + 0.5 && (
        <g opacity={Math.sin(pr(t, cut - 0.1, cut + 0.5) * Math.PI)}>
          <rect width={1920} height={1080} fill="#fffdf6" opacity={0.5} />
          {[...Array(10)].map((_, i) => (
            <rect key={i} x={0} y={60 + i * 100} width={1920} height={10 + rnd(i) * 16} fill="#fff" opacity={0.7} />
          ))}
        </g>
      )}
    </g>
  );
};

/* the study: Meher at her desk, Toffee on the floor */
const SX = 940,
  SY = 1050,
  DXs = 380,
  DYs = 1050;
/* 11  Meher is writing this down ... Toffee turns slowly and looks at her. */
const S11: React.FC<T> = ({t}) => {
  const wri = wd(11, 'writing'),
    sup = wd(11, 'superior'),
    ping = wd(11, 'ping'),
    app = wd(11, 'app'),
    piz = wd(11, 'pizza'),
    wat = wd(11, 'watering'),
    turns = wd(11, 'turns'),
    looks = wd(11, 'looks');
  const v = fly(t, [[L(11) - 0.4, 1150, 470, 1.5], [wri + 0.8, 1120, 480, 1.44], [sup - 0.1, 1000, 600, 1.12], [ping - 0.2, 960, 560, 1.16], [piz, 900, 540, 1.26], [wat + 0.3, 890, 510, 1.28], [turns - 0.2, 760, 600, 1.12], [looks + 0.3, 640, 600, 1.2], [LE(11) + 0.6, 630, 600, 1.24]]);
  const phoneOn = t > ping - 0.4;
  const rows = 5 + pr(t, sup - 0.2, sup + 0.2);
  const turned = t > turns + 0.25;
  const [lx, ly] = mAt('meher_phone', SX, SY, H, 482, 336);
  const [px, py] = mAt('meher_phone', SX, SY, H, HAND.phone[0], HAND.phone[1]);
  const [nx, ny] = mAt('meher_ring', SX, SY, H, HAND.ring[0], HAND.ring[1]);
  return (
    <g>
      <Paint />
      <Stage id="study" v={v}>
        {/* her notes, held up proudly; a tick goes on the page when she feels superior */}
        {!phoneOn && <Notebook t={t} x={nx + 10} y={ny + 70} s={0.42} a={-6} rows={rows} />}
        {!phoneOn && t > sup - 0.1 && <Sparks t={t} n={8} x={nx - 100} y={ny - 20} w={220} h={160} />}
        {phoneOn ? (
          <Meher t={t} id="meher_phone" x={SX} y={SY} h={H} mood={t > piz ? 'shock' : 'happy2'} lx={-0.6} ly={0.6} blush={pr(t, wat, wat + 0.4)} />
        ) : (
          <Meher t={t} id="meher_ring" x={SX} y={SY} h={H} mood={t > sup - 0.2 ? 'sly' : 'happy2'} lx={0.5} ly={-0.3} hop={t > sup - 0.2 ? Math.abs(sn(t, 0.7)) * 8 : 0} />
        )}
        {phoneOn && <Phone t={t} x={px + 6} y={py - 50} s={0.62} a={-12} on={pr(t, ping - 0.1, ping + 0.1)} ping={pr(t, app - 0.2, app + 0.2, back)} />}
        <Ding t={t} a={ping} x={px - 10} y={py - 60} r={80} c="#e8553f" />
        <Drool t={t} a={wat - 0.1} x={lx} y={ly} r={12} fall={140} />
        {turned ? <Toffee t={t} id="toffee_turn" x={DXs} y={DYs} h={H} sq={pr(t, turns + 0.25, turns + 0.6) < 1 ? 0.35 : 0} /> : <Toffee t={t} id="toffee_sit" x={DXs} y={DYs} h={H} a={t > turns - 0.2 ? 2 : 0} />}
      </Stage>
      <Air t={t} lift={0.1} />
      <Word t={t} a={sup - 0.1} b={ping - 0.3} x={1450} y={160} s={60} c="#2f9a4a">
        so superior
      </Word>
      <Word t={t} a={piz} b={wat - 0.2} x={1560} y={300} s={60} c="#e8553f">
        pizza: 2 min
      </Word>
    </g>
  );
};

/* 12  She has never seen a phone cook anything ... Your mouth may be doing it now. */
const S12: React.FC<T> = ({t}) => {
  const cook = wd(12, 'cook'),
    hund = wd(12, 'hundred'),
    same = wd(12, 'same'),
    learn = wd(12, 'learning'),
    your = wd(12, 'your'),
    now = wd(12, 'now');
  const v = fly(t, [[L(12) - 0.4, 760, 600, 1.12], [cook + 0.4, 820, 560, 1.08], [hund, 960, 560, 1.04], [same, 1000, 540, 1.06], [your - 0.4, 1000, 540, 1.1], [LE(12) + 1, 1040, 560, 1.22]]);
  const [px, py] = mAt('meher_phone', SX, SY, H, HAND.phone[0], HAND.phone[1]);
  const pings = pr(t, hund - 1.0, hund + 0.3, lin);
  const n = Math.round(pings * 100);
  const diag = pr(t, hund + 0.3, hund + 0.6) * (1 - pr(t, your - 0.2, your + 0.1));
  const pz = kf(t, [[your - 0.2, 0], [your + 0.5, 1], [now + 0.4, 1], [now + 1.3, 0]]);
  return (
    <g>
      <Paint />
      <Stage id="study" v={v}>
        <Meher t={t} id="meher_phone" x={SX} y={SY} h={H} mood={t > your ? 'happy2' : 'worry'} lx={-0.4} ly={0.5} blush={0.6} />
        <Phone t={t} x={px + 6} y={py - 50} s={0.62} a={-12} on={1} ping={1} />
        <Toffee t={t} id="toffee_turn" x={DXs} y={DYs} h={H} />
        {[...Array(12)].map((_, i) => {
          const a = hund - 1.0 + i * 0.15;
          return <Ding key={i} t={t} a={a} x={px - 10} y={py - 60} r={60 + rnd(i) * 30} c="#e8553f" n={1} w={6} />;
        })}
      </Stage>
      <Air t={t} lift={0.1} />
      <Bubble t={t} x={1560} y={300} r={210} p={pr(t, L(12), L(12) + 0.4, back) * (1 - pr(t, hund - 1.2, hund - 0.9))} from={[1080, 360]}>
        <g>
          <ellipse cx={-10} cy={50} rx={130} ry={34} fill="#3a4a56" stroke={NAVY} strokeWidth={5} />
          <rect x={110} y={40} width={110} height={20} rx={10} fill="#3a4a56" stroke={NAVY} strokeWidth={4} />
          <Phone t={t} x={-10} y={-40} s={0.85} a={-8} on={1} ping={1} />
          <path d="M-60 40q6 -18 0 -36M44 40q6 -18 0 -36" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
          <No t={t} a={cook} x={-10} y={10} s={0.8} />
        </g>
      </Bubble>
      {pings > 0 && t < hund + 0.4 && (
        <Word t={t} a={hund - 1.0} b={hund + 0.4} x={1420} y={260} s={80} c="#e8553f">
          {`ping x ${Math.max(1, n)}`}
        </Word>
      )}
      {/* the same pair, twice */}
      {diag > 0 && (
        <g opacity={diag}>
          <rect x={1066} y={116} width={790} height={640} rx={40} fill="#7a3a10" opacity={0.2} />
          <rect x={1060} y={110} width={790} height={640} rx={40} fill="#fffdf6" stroke={NAVY} strokeWidth={5} />
          <Card t={t} x={1225} y={258} s={0.88 * popIn(t, hund + 0.4)} icon="bell" />
          <Go a={[1330, 258]} b={[1520, 258]} p={pr(t, hund + 0.6, hund + 0.9, eo)} w={14} />
          <Card t={t} x={1675} y={258} s={0.88 * popIn(t, hund + 0.8)} icon="bowl" />
          <Card t={t} x={1225} y={592} s={0.88 * popIn(t, same - 0.1)} icon="phone" />
          <Go a={[1330, 592]} b={[1520, 592]} p={pr(t, same + 0.1, same + 0.4, eo)} w={14} />
          <Card t={t} x={1675} y={592} s={0.88 * popIn(t, same + 0.3)} icon="pizza" />
          <Txt x={1455} y={442} s={56} c="#e8553f" o={pr(t, same + 0.3, same + 0.6)}>
            same pair
          </Txt>
        </g>
      )}
      {/* and yours */}
      {pz > 0 && (
        <g transform={`translate(1340 ${1080 + 420 - pz * 700}) rotate(${sn(t, 1.6) * 3})`}>
          <Glow x={0} y={-60} r={420} c="#fff0b8" o={0.7} />
          <Pizza x={0} y={0} s={1.7} a={180} stretch={0} />
          {[0, 1, 2].map((i) => {
            const q = (t * 0.6 + i / 3) % 1;
            return <path key={i} d={`M${(i - 1) * 110} ${-280 - q * 140}q24 -30 0 -60q-24 -30 0 -60`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6 * pz * pz * Math.sin(q * Math.PI)} />;
          })}
        </g>
      )}
      <Word t={t} a={your} b={now + 1.2} x={1460} y={190} s={64} c="#e8553f">
        your mouth?
      </Word>
    </g>
  );
};

/* 13  So the bell never made dinner ... It is a body getting ready for food. */
const S13: React.FC<T> = ({t}) => {
  const never = wd(13, 'never'),
    told = wd(13, 'told'),
    right = wd(13, 'right'),
    pred = wd(13, 'predicts'),
    clas = wd(13, 'classical'),
    silly = wd(13, 'silly'),
    ready = wd(13, 'ready'),
    food = wd(13, 'food');
  const v = fly(t, [[L(13) - 0.4, 640, 500, 1.3], [told, 820, 520, 1.12], [right + 0.4, 960, 520, 1.04], [clas - 0.2, 960, 480, 1.04], [silly, 1080, 640, 1.2], [ready + 0.3, 1120, 680, 1.36], [LE(13) + 0.6, 1130, 690, 1.42]]);
  const TXt = 1180,
    TYt = 1000;
  const [cx, cy] = cheekOf('toffee_sit', TXt, TYt, H);
  const BXt = 520,
    BYt = 602;
  const arrow = pr(t, told - 0.1, told + 0.7, eio);
  const ticks = Math.floor(pr(t, told + 0.8, right + 0.3, lin) * 12);
  const title = pr(t, clas - 0.2, clas + 0.3);
  return (
    <g>
      <Paint />
      <Stage id="terrace" v={v}>
        <Bell t={t} x={BXt} y={BYt} s={0.8} shadow halo={0.5 + 0.3 * sn(t, 1.4)} a={t > never && t < never + 1 ? sn(t, 0.3) * 6 : 0} />
        {/* "It is not silly": he turns and gives us a look */}
        {t > silly - 0.25 && t < ready - 1.0 ? (
          <Toffee t={t} id="toffee_turn" x={TXt} y={TYt} h={H} sq={t < silly + 0.15 ? 0.4 : 0} />
        ) : (
          <Toffee t={t} id="toffee_sit" x={TXt} y={TYt} h={H} glow={pr(t, ready - 0.3, ready + 0.3) * (0.8 + 0.2 * sn(t, 0.7))} />
        )}
        {t > silly && <Sparks t={t} n={8} x={TXt - 300} y={TYt - 560} w={300} h={160} />}
        <Drool t={t} a={ready - 0.2} x={mouthOf('toffee_sit', TXt, TYt, H)[0]} y={mouthOf('toffee_sit', TXt, TYt, H)[1]} r={14} fall={TYt - mouthOf('toffee_sit', TXt, TYt, H)[1] - 10} />
      </Stage>
      <Motes t={t} n={40} c="#fff0c8" o={0.7} r={4} vx={8} vy={-10} />
      <rect width={1920} height={1080} fill="#fff1dc" opacity={0.08} style={{mixBlendMode: 'screen'}} />
      {/* the bell tells: a line forward in time, from the sound to the bowl */}
      <g opacity={1 - title}>
        <g transform="translate(0 0)">
          <circle cx={420} cy={300} r={96} fill="#fffdf6" stroke={NAVY} strokeWidth={5} />
          <Bell t={t} x={420} y={350} s={0.58} ring={t > told && t < told + 1 ? 1 : 0} />
          <circle cx={1500} cy={300} r={96} fill="#fffdf6" stroke={NAVY} strokeWidth={5} opacity={pr(t, told + 0.4, told + 0.7)} />
          <g opacity={pr(t, told + 0.4, told + 0.7)}>
            <Bowl t={t} x={1500} y={340} s={0.5} />
          </g>
          <Go a={[540, 300]} b={[1370, 300]} p={arrow} dash={t < pred} c={t > pred ? '#ffb02e' : '#e8553f'} w={18} />
          {arrow >= 1 && (
            <g>
              {[0, 1].map((i) => {
                const q = ((t - told) * 0.55 + i / 2) % 1;
                return <circle key={i} cx={mix(560, 1360, q)} cy={300} r={16} fill="#fff6c0" stroke="#ffb02e" strokeWidth={5} opacity={Math.sin(q * Math.PI)} />;
              })}
            </g>
          )}
          <Txt x={960} y={250} s={44} c={NAVY} o={pr(t, told + 0.2, told + 0.6)}>
            dinner is coming
          </Txt>
          {[...Array(12)].map((_, i) =>
            i < ticks ? (
              i === 7 ? (
                <path key={i} d={`M${592 + i * 66} 384l34 34M${626 + i * 66} 384l-34 34`} stroke="#e8553f" strokeWidth={11} strokeLinecap="round" />
              ) : (
                <path key={i} d={`M${590 + i * 66} 402l14 17l28 -36`} stroke="#2f9a4a" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              )
            ) : null,
          )}
          <Word t={t} a={pred - 0.1} x={960} y={490} s={54} c="#b07010">
            predicts
          </Word>
        </g>
      </g>
      {title > 0 && (
        <g opacity={title * (1 - pr(t, silly - 0.5, silly - 0.15))}>
          <Glow x={960} y={250} r={600} c="#fff3c8" o={0.6} />
          <Pop t={t} a={clas - 0.1} x={960} y={200} s={110} c="#ffc93a" edge="#7a3a10">
            CLASSICAL
          </Pop>
          <Pop t={t} a={clas + 0.2} x={960} y={330} s={110} c="#ffc93a" edge="#7a3a10">
            CONDITIONING
          </Pop>
        </g>
      )}
      <Word t={t} a={silly - 0.1} b={ready - 1.0} x={1440} y={230} s={60} c="#2f9a4a">
        not silly
      </Word>
      <Word t={t} a={ready - 0.6} x={1440} y={230} s={56} c="#e8553f">
        a body getting ready
      </Word>
    </g>
  );
};

/* 14  Eight o'clock ... and it is not the dog. */
const S14: React.FC<T> = ({t}) => {
  const rg = wd(14, 'rings'),
    two = wd(14, 'two'),
    emb = wd(14, 'embarrassed'),
    dog = wd(14, 'dog');
  const v = fly(t, [[L(14) - 0.5, BX + 100, 524, 1.6], [L(14) + 1.0, BX + 104, 528, 1.56], [rg, 1300, 620, 1.1], [two + 0.4, 1380, 600, 1.14], [emb, 1300, 600, 1.12], [dog, 1400, 600, 1.18], [LE(14) + 4, 1420, 600, 1.24]]);
  // she walks up to the table, lifts the bell and rings it, exactly as on the first evening
  const walk = pr(t, L(14) - 0.3, rg - 0.8, eo),
    MX = mix(640, 980, walk),
    bob = Math.abs(Math.sin(walk * Math.PI * 4)) * 14 * (walk < 1 ? 1 : 0);
  const lift = pr(t, rg - 0.75, rg - 0.45, eio);
  const picked = t > rg - 0.45;
  const shy = t > two + 0.6;
  const [hx, hy] = mAt('meher_ring', MX, 1040 - bob, H, HAND.ring[0], HAND.ring[1]);
  const [ox, oy] = mouthOf('toffee_sit', TX, TY, H);
  const SHX = 870; // she steps back, away from the lamp, when she goes shy
  const [lx, ly] = shy ? mAt('meher_phone', SHX, 1040, H, 482, 336) : mAt('meher_ring', MX, 1040, H, 474, 316);
  const [px, py] = mAt('meher_phone', SHX, 1040, H, HAND.phone[0], HAND.phone[1]);
  const swing = t > rg && t < rg + 1.6 ? Math.sin((t - rg) * 13) * 26 * (1 - (t - rg) / 1.6) : 0;
  return (
    <g>
      <Paint />
      <Stage id="dining" v={v}>
        <Clock x={1835} y={527} s={0.9} h={8} m={0} />
        {!picked && <Bell t={t} x={mix(BX, hx, lift)} y={mix(BY, hy - 20 + 128 * 0.7, lift) - Math.sin(lift * Math.PI) * 40} s={mix(0.62, 0.7, lift)} shadow={lift < 0.1} halo={0.6 * (1 - lift)} />}
        <Toffee t={t} id="toffee_sit" x={TX} y={TY} h={H} sq={t > dog ? -0.3 * pr(t, dog, dog + 0.4) : 0} />
        {picked && !shy && <HeldBell t={t} x={hx} y={hy - 20} s={0.7} a={swing} ring={t > rg && t < rg + 1.4 ? 1 : 0} />}
        {shy ? (
          <Meher t={t} id="meher_phone" x={SHX} y={1040} h={H} mood="worry" lx={0.6} ly={0.4} blush={pr(t, two + 0.6, emb)} />
        ) : (
          <Meher t={t} id="meher_ring" x={MX} y={1040 - bob} h={H} mood={picked ? 'sly' : 'happy2'} lx={0.8} />
        )}
        {shy && <Bell t={t} x={px + 10} y={py - 2} s={0.55} a={-20} />}
        <Ding t={t} a={rg} x={hx + 30} y={hy + 90} r={120} />
        <Drool t={t} a={two} x={ox} y={oy} r={15} fall={TY - oy - 10} />
        <Drool t={t} a={two} x={lx} y={ly} r={12} fall={160} />
        {t > dog && <Sparks t={t} n={10} x={ox - 120} y={oy - 300} w={340} h={200} />}
      </Stage>
      <Air t={t} />
      <Word t={t} a={L(14) - 0.2} b={rg - 0.4} x={1500} y={140} s={68}>
        8:00 PM
      </Word>
      <Word t={t} a={two} b={emb - 0.2} x={1520} y={200} s={64} c="#3a7ad8">
        two mouths
      </Word>
      <Recap
        t={t}
        a={LE(14) + 1.2}
        rows={['Food brings drool unlearned: US, then UR.', 'A sound paired with food: CS, then CR.', 'Sound alone, again and again: extinction.', 'Similar sounds work too: generalisation.', 'The sound predicts the food.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#ffc93a', 1374, 360]},
  {C: S4, k: 'dis'},
  {C: S5, k: 'dis'},
  {C: S6, k: 'zoom'},
  {C: S7, from: ['#ffd23a', 960, 540]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#e8553f', 960, 540]},
  {C: S10, k: 'zoom'},
  {C: S11, from: ['#ffb02e', 1020, 420]},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#ff9c84', 960, 540]},
  {C: S14, k: 'dis'},
];
