// "Eight Feet Long. But Whose Feet?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, CoinBurst, Confetti, Cross, Face, L, LE, Layer, Motes, Place, Point, Pop, Rays, Roll, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene} from '@kit';
import {Ape, BLUE, Bed, Bubble, Card, Cloth, Dino, Hand, Pile, Ruler, ShoePatch, Curtains, Dim, Dust, Feathers, HIS, INK, Lying, Metre, NAVY, Paint, Pencil, Person, Petals, Plane, Print, Prints, RED, SHORT, Saw, Set, Space, Sparrow, Sun, TOP, TORN, Tape, TapeCase, Tick, Unit, WANTED, Walker, YOURS, Zzz, gait, lin, pin, popIn} from './cast';

type T = {t: number};
/* the bedroom: the space for the bed runs from X0 to X1, 200 cm at U pixels each */
const U = 4.6,
  X0 = 640,
  X1 = X0 + WANTED * U,
  FL = 1010, // where the bed stands
  SPY = 936, // the chalked space: its far edge, and how deep it is
  SPH = 112,
  HEAD = 7, // his head is 7 cm from the end of the bed
  LIEY = FL - (TOP + 2) * U;
const Window: React.FC<T> = ({t}) => (
  <g>
    <Petals t={t} n={9} x0={800} x1={1130} y0={190} y1={650} s={0.7} />
    <Curtains t={t} />
  </g>
);
/* a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 1900} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 1900} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 6} />
    </g>
  );
const Eight: React.FC<{c: string; s?: number}> = ({c, s = 130}) => (
  <Txt x={0} y={s * 0.36} s={s} c={c}>
    8
  </Txt>
);

/* 0  This new bed is exactly eight feet long ... why are his feet sticking out of the end? */
const S0: React.FC<T> = ({t}) => {
  const stop = wd(0, 'bed') + 0.1,
    dream = wd(0, 'Grandfather') - 0.2,
    you = wd(0, 'You') - 0.2,
    flop = wd(0, 'So') + 0.05,
    stick = wd(0, 'sticking'),
    end = wd(0, 'end');
  const bx = kf(t, [[0, 1330], [stop, 585], [stop + 0.22, 655], [stop + 0.4, 640]], (p) => p * (2 - p)),
    drop = pr(t, flop - 0.6, flop - 0.4, ei),
    late = t > flop - 0.55;
  const v = pin(
    knock(
      knock(
        knock(
          fly(t, late
            ? [[flop - 0.55, 1010, 560, 1.06], [flop + 0.2, 1010, 580, 1.1], [stick - 0.1, 1400, 690, 1.95], [LE(0) + 0.7, 1430, 670, 2.05]]
            : [[0, 1240, 800, 1.5], [stop, 1010, 780, 1.4], [wd(0, 'eight'), 1010, 640, 1.12], [dream + 0.6, 1010, 620, 1.18], [you + 0.01, 1010, 640, 1.15], [flop - 0.8, 1010, 600, 1.08]]),
          t, stop + 0.05, 14),
        t, flop - 0.4, 18),
      t, flop, 22),
  );
  const dv = pin(fly(t, [[dream, 960, 420, 1.35], [dream + 1.7, 960, 560, 1.08]]));
  const p = pr(t, dream - 0.1, dream + 0.45, ei),
    back1 = pr(t, you - 0.1, you + 0.4, ei),
    bounce = Math.abs(Math.sin(((t - dream) / 0.72) * Math.PI)),
    fall = pr(t, flop - 0.28, flop, ei),
    jolt = t > flop ? Math.exp(-(t - flop) * 6) * Math.sin((t - flop) * 26) : 0;
  const [bfx, bfy] = proj(v, bx + 400, 800);
  const land = end - 0.05,
    sp = pr(t, land - 0.75, land, eo);
  return (
    <g>
      <Paint />
      {(p < 1 || back1 > 0) && (
        <Set id="bedroom" v={v} soft={late ? cl((v.z - 1.35) * 3) : 0} under={<Window t={t} />}>
          <Sun t={t} />
          {t < you ? (
            <g>
              <Bed t={t} x={bx} y={FL - (t < stop ? Math.abs(Math.sin(t * 14)) * 12 : 0)} u={U} len={SHORT} bow walk={t < stop ? 1 : 0} a={t < stop ? -2.5 : -3 * Math.exp(-(t - stop) * 7) * Math.cos((t - stop) * 22)} mood={t < stop + 0.1 ? 'laugh' : 'happy2'} lx={sn(t, 3)} ly={-0.3} />
              {[0, 1, 2, 3].map((i) => (
                <Dust key={i} t={t} a={0.05 + i * 0.2} x={2000 - i * 150} y={FL} r={90} seed={i} />
              ))}
              <Dust t={t} a={stop + 0.05} x={610} y={FL} r={190} />
              <Confetti t={t} a={stop + 0.1} x={X0 + 370} y={560} n={44} v={1000} life={2.4} />
              <Dim t={t} a={wd(0, 'eight') - 0.1} b={dream + 0.5} x0={X0} x1={X0 + SHORT * U} y={530} c={RED} s={70}>
                8 feet
              </Dim>
            </g>
          ) : (
            <g>
              <Space x={X0} y={SPY} u={U} len={SHORT} h={SPH} draw={pr(t, you + 0.3, wd(0, 'eight', 3) + 0.05)} />
              {late && (
                <g>
                  <Bed t={t} x={X0} y={mix(-260, FL, drop)} u={U} len={SHORT} sq={1 - 0.06 * jolt - (t > flop - 0.4 ? 0.12 * Math.exp(-(t - flop + 0.45) * 9) : 0)} press={pr(t, flop, flop + 0.08) * 3} mood={t > flop ? (t > stick ? 'worry' : 'shock') : 'happy2'} lx={t > flop + 0.3 ? 0.9 : 0} ly={-0.7} />
                  <Lying t={t} x={X0 + HEAD * U} y={mix(-330, LIEY + 12 + jolt * 14, fall)} u={U} mood={t > stick + 0.2 ? 'shock' : 'calm'} look={t > stick ? 1 : 0.2} shut={t < flop + 0.5} wave={t > stick - 0.1 && t < land ? 1 : 0} />
                  <Dust t={t} a={flop - 0.4} x={X0 + 370} y={FL + 4} r={430} n={15} up={0.12} />
                  <Feathers t={t} a={flop} x={X0 + 130} y={LIEY - 40} />
                </g>
              )}
              {!late ? (
                <Person t={t} id="spread" x={X0 + (SHORT * U) / 2} y={FL + 14} u={U} mood="happy2" ly={-0.2} sq={1 + 0.06 * Math.exp(-(t - you) * 4) * Math.sin((t - you) * 20)} />
              ) : (
                <Person t={t} id="gasp" x={mix(1010, 1690, pr(t, flop - 0.75, flop - 0.4, eo)) + 125 * pr(t, flop + 0.2, stick)} y={FL + 14 - Math.sin(pr(t, flop - 0.75, flop - 0.4, lin) * Math.PI) * 130 - (t > flop ? 60 * Math.exp(-(t - flop) * 5) * Math.abs(Math.sin((t - flop) * 12)) : 0)} u={U} mood="shock" lx={-0.8} />
              )}
              {/* both orders, side by side */}
              {!late &&
                [
                  {x: 470, a: you + 0.12, c: RED, tick: you + 0.4, who: 'his order'},
                  {x: 1550, a: wd(0, 'marked') - 0.05, c: BLUE, tick: wd(0, 'eight', 3) + 0.25, who: 'your chalk'},
                ].map((q) => (
                  <g key={q.x} transform={`translate(${q.x} 400) rotate(${sn(t, 2.6, q.x) * 2 + (q.x < 900 ? -4 : 4)}) scale(${popIn(t, q.a)})`}>
                    <rect x={-150} y={-160} width={300} height={320} rx={30} fill="#fffdf6" stroke={q.c} strokeWidth={12} />
                    <g transform="translate(-46 -6)">
                      {t > q.tick - 0.25 && <Eight c={q.c} s={210 * popIn(t, q.tick - 0.25, 0.2)} />}
                    </g>
                    <Tick x={80} y={-10} s={62} p={pr(t, q.tick, q.tick + 0.25)} />
                    <Txt x={0} y={132} s={38} c={NAVY}>
                      {q.who}
                    </Txt>
                  </g>
                ))}
              {t > land - 0.8 && <Sparrow t={t} x={mix(1900, X0 + (HEAD + 174) * U, sp)} y={mix(300, LIEY - 104, sp) - Math.sin(sp * Math.PI) * 60} s={0.92} flip fly={t < land ? 1 : 0} look={0.6} mood={t > land + 0.3 ? 'wow' : 'calm'} />}
            </g>
          )}
        </Set>
      )}
      {p > 0 && back1 < 1 && (
        <Iris id="i0" x={bfx} y={bfy} p={p}>
          <Set id="blanketland" v={dv}>
            <Rays x={960} y={480} c="#fff3c0" o={0.35} a={t * 8} />
            <Person t={t} id="content" x={820} y={960 - bounce * 120} u={3.9} mood="laugh" a={sn(t, 1.44) * 5} sq={1 + 0.1 * (bounce - 0.4)} shade={false} />
            <ellipse cx={820} cy={972} rx={190 - bounce * 70} ry={20 - bounce * 6} fill="#c9a06a" opacity={0.35} />
            <Bubble t={t} a={wd(0, 'asked') - 0.05} x={1450} y={330} w={560} h={220} tip={[-345, 10]}>
              {t > wd(0, 'eight', 2) - 0.05 ? (
                <g transform={`scale(${popIn(t, wd(0, 'eight', 2) - 0.05)})`}>
                  <Txt x={0} y={42} s={120} c={RED}>
                    8 feet!
                  </Txt>
                </g>
              ) : (
                [0, 1, 2].map((i) => <circle key={i} cx={-80 + i * 80} cy={sn(t, 0.7, -i * 0.2) * 16} r={20} fill={RED} />)
              )}
            </Bubble>
          </Set>
          <Motes t={t} n={34} c="#ffffff" r={7} o={0.9} vy={16} />
        </Iris>
      )}
      <Pop t={t} a={stick} x={620} y={190} s={118} c={RED} edge="#ffffff" r={-4}>
        sticking out!
      </Pop>
    </g>
  );
};

/* 1  He measures the space again, heel to toe. Eight. You measure the same space. Ten. */
const hisSteps = (t0: number, t1: number) => [...Array(8)].map((_, i) => mix(t0, t1, i / 7));
const herSteps = (t0: number, t1: number) => [...Array(10)].map((_, i) => mix(t0, t1, i / 9));
const RY = 968,
  BY = 1018; // the two lanes of prints on the floor
const S1: React.FC<T> = ({t}) => {
  const lift = wd(1, 'counted') - 0.1,
    his = hisSteps(wd(1, 'measures') + 0.25, wd(1, 'Eight') + 0.03),
    hers = herSteps(wd(1, 'measure') - 0.1, wd(1, 'Ten') + 0.03),
    turn = wd(1, 'he') - 0.12,
    whip = wd(1, 'You') - 0.32;
  const gx = X0 + gait(t, his, HIS).body * U,
    kx = X0 + gait(t, hers, YOURS).body * U;
  const follow = pr(t, whip, whip + 0.4),
    fx = mix(gx, kx, follow);
  const zz = kf(t, [[L(1) - 0.4, 1.12], [lift + 0.4, 1.06], [turn + 0.3, 1.12], [his[0] + 0.5, 1.5], [his[7], 1.55], [whip + 0.1, 1.55], [whip + 0.5, 1.35], [hers[7], 1.4], [hers[9] + 0.55, 1.08]]);
  const v = pin(
    knock(
      {
        cx: mix(kf(t, [[L(1), 1000], [turn, 900]]), fx + 60, pr(t, turn, his[0] + 0.3) * (1 - pr(t, hers[8], hers[9] + 0.5))) + sn(t, 6) * 6,
        cy: kf(t, [[L(1), 600], [turn, 600], [his[0] + 0.4, 800], [hers[9], 740], [hers[9] + 0.5, 600]]),
        z: zz,
      },
      t, lift + 0.05, 10),
  );
  const up = pr(t, lift, lift + 1.15, ei),
    n = his.filter((q) => t >= q).length,
    m = hers.filter((q) => t >= q).length,
    seen = pr(t, turn, turn + 0.25);
  const bedX = X0 + sn(t, 0.5) * 8 * up,
    bedY = FL - up * 1150 - pr(t, lift - 0.25, lift) * 14,
    after = t > hers[9] + 0.22;
  const num = (k: number, x: number, y: number, c: string) => (
    <g transform={`translate(${x} ${y})`}>
      <g key={k} transform={`scale(${1 + 0.35 * cl(1 - (c === RED ? t - his[k - 1] : t - hers[k - 1]) / 0.2)})`}>
        <circle r={62} fill="#fffdf6" stroke={c} strokeWidth={11} />
        <Txt x={0} y={27} s={k > 9 ? 70 : 80} c={c}>
          {String(k)}
        </Txt>
      </g>
    </g>
  );
  return (
    <g>
      <Paint />
      <Set id="bedroom" v={v} under={<Window t={t} />}>
        <Sun t={t} />
        <Space x={X0} y={SPY} u={U} h={SPH} o={pr(t, lift, lift + 0.4)} start={Math.max(cl(1 - Math.abs(t - his[0]) / 0.5), cl(1 - Math.abs(t - hers[0]) / 0.4))} end={Math.max(pr(t, his[7], his[7] + 0.12) * (1 - pr(t, whip, whip + 0.2)), pr(t, hers[9], hers[9] + 0.12))} />
        <Prints t={t} n={8} len={HIS} x={X0} y={RY} u={U} c="red" when={(i) => his[i]} />
        <Prints t={t} n={10} len={YOURS} x={X0} y={BY} u={U} c="blue" when={(i) => hers[i]} />
        {/* the sparrow carries the bed away by its bow */}
        {up < 1 && (
          <g>
            <Bed t={t} x={bedX} y={bedY} u={U} len={SHORT} bow mood={t > lift ? 'shock' : 'worry'} lx={sn(t, 1.2)} ly={t > lift ? -1 : 0} a={sn(t, 0.7) * 2.4 * up - up * 4} shade={up < 0.02} />
            <Sparrow t={t} x={bedX + SHORT * 0.2 * U + 6} y={bedY - 296 + (t < lift ? 0 : sn(t, 0.3) * 6)} s={0.9} fly={t > lift - 0.35 ? 1 : 0} look={0.4} />
            {[...Array(5)].map((_, i) => (
              <Dust key={i} t={t} a={lift + i * 0.05} x={X0 + 60 + i * 160} y={FL} r={90} seed={i} />
            ))}
          </g>
        )}
        {seen < 0.5 ? (
          <Person t={t} id="puzzled" x={440} y={FL + 6} u={U} mood="worry" lx={0.9} ly={t > lift ? -0.8 : 0.3} />
        ) : t > whip + 0.12 ? (
          <Person t={t} id="puzzled" x={1745} y={FL + 6} u={U} mood={after ? 'shock' : 'worry'} lx={-0.9} ly={0.3} />
        ) : (
          <Walker t={t} id="pace" x={X0} y={RY + 22} u={U} times={his} ly={t > whip ? 0 : 0.8} mood={t > his[7] ? (after ? 'shock' : 'happy2') : 'calm'} lean={Math.sin(Math.min(n, 8) * Math.PI) * 2} />
        )}
        <Dust t={t} a={turn} x={460} y={FL} r={210} n={12} />
        {t < whip - 0.1 ? (
          <Person t={t} id="gasp" x={mix(1700, 2260, pr(t, turn + 0.1, turn + 0.7, ei))} y={FL + 26} u={U} mood={t > his[7] ? 'happy2' : t > lift && t < turn + 0.4 ? 'shock' : 'calm'} lx={-0.8} ly={t > lift && t < turn ? -0.7 : 0.4} />
        ) : after ? (
          <Person t={t} id="tiptoe" x={X0 + gait(t, hers, YOURS).body * U} y={BY + 22} u={U} flip mood="shock" ly={0.8} a={-3} />
        ) : (
          <Walker t={t} id="tiptoe" x={X0} y={BY + 22} u={U} times={hers} mood="calm" ly={0.8} />
        )}
      </Set>
      {n > 0 && t < whip + 0.15 && num(n, proj(v, gx + 26, 0)[0] - 370, 190, RED)}
      {m > 0 && num(m, proj(v, kx, 0)[0] - 205, 190, BLUE)}
      <Card x={450} y={170} s={70 * popIn(t, hers[9] + 0.12)} c={RED} a={-3}>
        8 of his
      </Card>
      <Pop t={t} a={L(1)} b={turn} x={1090} y={140} s={92} c={RED} edge="#ffffff">
        counted wrong?
      </Pop>
    </g>
  );
};

/* 2  Same space. Careful counting. Nobody cheated. So who is wrong? */
const S2: React.FC<T> = ({t}) => {
  const u = 4.4,
    x0 = 545,
    x1 = x0 + WANTED * u,
    y = 912,
    care = wd(2, 'Careful'),
    nob = wd(2, 'Nobody'),
    who = wd(2, 'who');
  const v = pin(
    fly(t, [[L(2) - 0.4, x0 + 260, 900, 1.6], [wd(2, 'space'), x0 + 260, 900, 1.58], [care - 0.1, x1 - 260, 900, 1.58], [care + 0.2, x1 - 280, 900, 1.5], [nob, 985, 560, 1.03], [LE(2) + 0.9, 985, 560, 1.07]]),
  );
  const cnt = pr(t, care - 0.05, care + 0.75, lin);
  // the arrows of blame: him, her, him, and then the sparrow
  const ang = kf(t, [[who - 0.45, -62], [who - 0.15, 62], [who + 0.15, -62], [who + 0.42, 0]], back);
  const guilty = t > who + 0.4;
  return (
    <g>
      <Paint />
      <Set id="hall" v={v} under={<Petals t={t} n={12} x0={20} x1={1150} y0={60} y1={800} />}>
        <Space x={x0} y={y} u={u} h={132} start={cl(1 - Math.abs(t - wd(2, 'Same') - 0.2) / 0.5)} end={cl(1 - Math.abs(t - care + 0.15) / 0.5)} />
        <Prints t={t} n={8} len={HIS} x={x0} y={y + 36} u={u} c="red" when={() => 0} hop={(i) => Math.max(0, 1 - Math.abs(cnt * 11 - 1 - i) / 0.9) * 16} />
        <Prints t={t} n={10} len={YOURS} x={x0} y={y + 96} u={u} c="blue" when={() => 0} hop={(i) => Math.max(0, 1 - Math.abs(cnt * 11 - 1 - i) / 0.9) * 16} />
        {[...Array(8)].map((_, i) => (
          <Txt key={i} x={x0 + (i + 0.47) * HIS * u} y={y + 49} s={38 * popIn(t, care + (i / 8) * 0.75, 0.2)}>
            {String(i + 1)}
          </Txt>
        ))}
        {[...Array(10)].map((_, i) => (
          <Txt key={i} x={x0 + (i + 0.47) * YOURS * u} y={y + 107} s={32 * popIn(t, care + (i / 10) * 0.75, 0.2)}>
            {String(i + 1)}
          </Txt>
        ))}
        <Person t={t} id="puzzled" x={390} y={1015} u={3.9} mood={guilty ? 'calm' : ang < 0 && t > who - 0.45 ? 'shock' : 'worry'} lx={0.9} ly={0.1} a={sn(t, 2.1) * 1.4} />
        <Person t={t} id="gasp" x={1560} y={1025 - Math.abs(sn(t, 1.1)) * 10} u={3.9} mood={guilty ? 'happy2' : ang > 0 ? 'shock' : 'worry'} lx={-0.9} ly={0.1} />
        {t > nob - 0.1 && (
          <g>
            <Sparrow t={t} x={mix(1500, 978, pr(t, nob - 0.1, nob + 0.55, eo))} y={mix(120, y - 2, pr(t, nob - 0.1, nob + 0.55, eo))} s={1.15} fly={t < nob + 0.55 ? 1 : 0} mood={guilty ? 'wow' : 'calm'} look={guilty ? 0 : sn(t, 1.2)} />
            <g transform={`translate(978 ${440 - 14 * Math.abs(sn(t, 0.9))}) scale(${popIn(t, nob + 0.35)}) rotate(${ang})`}>
              <path d="M-34 -150H34V60H92L0 180L-92 60H-34Z" fill="url(#wGold)" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
              <g transform={`translate(0 -30) rotate(${-ang})`}>
                <Txt x={0} y={40} s={110} c={RED}>
                  ?
                </Txt>
              </g>
            </g>
          </g>
        )}
      </Set>
      <Point t={t} a={wd(2, 'Same') + 0.1} b={care - 0.45} x={proj(v, x0, y)[0]} y={proj(v, x0, y)[1] - 20} dx={330} dy={-300} s={62}>
        same start
      </Point>
      <Point t={t} a={care - 0.35} b={nob - 0.05} x={proj(v, x1, y)[0]} y={proj(v, x1, y)[1] - 20} dx={-330} dy={-300} s={62}>
        same end
      </Point>
      <Pop t={t} a={who} x={978} y={128} s={118} c={RED} edge="#ffffff">
        who is wrong?
      </Pop>
    </g>
  );
};

/* 3  His foot is twenty-five centimetres long. Yours is twenty ... The bed is forty centimetres short. */
const S3: React.FC<T> = ({t}) => {
  const his = wd(3, 'foot') - 0.02,
    yours = wd(3, 'Yours'),
    row = wd(3, 'Eight') + 0.02,
    his8 = (i: number) => (i ? mix(wd(3, 'of'), wd(3, 'two'), i / 7) : 0),
    your8 = (i: number) => (i ? mix(wd(3, 'of', 2), wd(3, 'make', 2) + 0.2, i / 7) : 0),
    bed = wd(3, 'bed') + 0.02,
    gap = wd(3, 'forty');
  // big first (22 pixels to a centimetre), then small enough for eight in a row (6): always the same shapes
  const q = pr(t, row, row + 0.5),
    u = mix(22, 6, q),
    x0 = mix(640, 360, q),
    ry = mix(566, 868, q),
    by = mix(884, 968, q),
    shelf = 688 + q * 700;
  const v = pin(
    knock(
      knock(
        knock(fly(t, [[L(3) - 0.4, 1000, 130, 1.3], [wd(3, 'down'), 1000, 180, 1.35], [his - 0.1, 1020, 690, 1.22], [yours, 1000, 730, 1.2], [row, 1000, 720, 1.16], [row + 0.6, 900, 640, 1.2], [wd(3, 'hundred') + 0.2, 1000, 640, 1.2], [your8(1), 930, 640, 1.2], [bed - 0.4, 980, 640, 1.18], [bed + 0.4, 960, 580, 1.05], [gap - 0.1, 1190, 625, 1.2], [LE(3) + 0.7, 1230, 640, 1.27]]), t, his + 0.1, 16),
        t, yours + 0.12, 10),
      t, bed + 0.1, 22),
  );
  const fall = (a: number) => pr(t, a - 0.22, a + 0.1, ei),
    squash = (a: number) => (t > a + 0.1 ? 1 - 0.2 * Math.exp(-(t - a - 0.1) * 9) * Math.cos((t - a) * 24) : 1);
  const end = (n: number) => x0 + n * u,
    glow = pr(t, gap - 0.1, gap + 0.15) * (0.8 + 0.2 * sn(t, 0.7));
  const big = 1 - pr(t, row - 0.15, row + 0.1);
  // the sparrow hops from print to print and counts them: which one it is on, and how far into the hop
  const turn2 = t > your8(1) - 0.3,
    at8 = turn2 ? your8 : his8,
    on = [1, 2, 3, 4, 5, 6, 7].reduce((n, i) => n + pr(t, at8(i) - 0.12, at8(i) + 0.02, lin), 0),
    flit = pr(t, your8(1) - 0.3, your8(1) - 0.12),
    birdX = mix(end((turn2 ? 0 : on + 0.5) * HIS), end((on + 0.5) * YOURS), turn2 ? 1 : 0),
    lastX = end(7.5 * HIS);
  return (
    <g>
      <Paint />
      <Set id="shoeworld" v={v} under={<ShoePatch />}>
        <Petals t={t} n={8} y1={900} s={0.8} />
        {/* the shelf is a ruler that starts at zero */}
        {q < 1 && (
          <g>
            {[700, 1160].map((X) => (
              <rect key={X} x={X} y={shelf + 60} width={30} height={330} fill="url(#wWoodH)" stroke={INK} strokeWidth={5} />
            ))}
            <Ruler x={x0} y={shelf} u={22} len={26} />
          </g>
        )}
        {/* eight of each, on a pale strip exactly as long as they are */}
        <rect x={x0} y={ry - 38} width={WANTED * u * pr(t, his8(1) - 0.1, his8(7))} height={76} rx={8} fill="#fff" stroke="#8f1c1a" strokeWidth={4} opacity={0.85 * q} />
        <rect x={x0} y={by - 33} width={SHORT * u * pr(t, your8(1) - 0.1, your8(7))} height={66} rx={8} fill="#fff" stroke="#17508a" strokeWidth={4} opacity={0.85 * q} />
        {glow > 0 && (
          <g opacity={cl(glow)}>
            <rect x={end(SHORT)} y={bed ? 430 : 0} width={40 * u} height={by + 33 - 430} fill="#ffd23a" opacity={0.42} />
            {[SHORT, WANTED].map((k) => (
              <path key={k} d={`M${end(k)} 430V${by + 33}`} stroke={RED} strokeWidth={6} strokeDasharray="16 11" />
            ))}
          </g>
        )}
        {t > his - 0.25 && (
          <g transform={`translate(0 ${-(1 - fall(his)) * 800 + (ry + 120) * (1 - squash(his)) * (1 - q)}) scale(1 ${mix(squash(his), 1, q)})`}>
            {[...Array(8)].map((_, i) => (
              <Print key={i} len={HIS * u} x={x0 + i * HIS * u} y={ry} c="red" left={i % 2 === 1} s={i ? popIn(t, his8(i), 0.2) : 1} line={mix(1.4, 2.6, q)}>
                {i === 0 && big > 0 && (
                  <g transform="translate(62 1)" opacity={big}>
                    <Face t={t} r={34} mood={t > yours ? 'sly' : 'happy2'} lx={0.4} ly={t > yours ? 0.8 : -0.2} skin="#ec4437" ink="#5e0f10" gap={0.3} />
                  </g>
                )}
              </Print>
            ))}
          </g>
        )}
        {t > yours - 0.25 && (
          <g transform={`translate(${(1 - pr(t, yours - 0.25, yours + 0.12, eo)) * 1500} 0)`}>
            {[...Array(8)].map((_, i) => (
              <Print key={i} len={YOURS * u} x={x0 + i * YOURS * u} y={by} c="blue" left={i % 2 === 1} s={i ? popIn(t, your8(i), 0.2) : 1} line={mix(1.6, 2.8, q)}>
                {i === 0 && big > 0 && (
                  <g transform="translate(62 1)" opacity={big}>
                    <Face t={t} r={34} mood={t > wd(3, 'twenty') ? 'happy2' : 'calm'} lx={0.4} ly={-0.8} skin="#3f9ce4" ink="#0e2f55" gap={0.3} seed={2} />
                  </g>
                )}
              </Print>
            ))}
          </g>
        )}
        {q > 0.5 && t < bed + 0.7 && (
          <g transform={`translate(${turn2 ? mix(lastX, birdX, flit) : birdX} ${(turn2 ? mix(ry, by, flit) : ry) - 34 - Math.sin((on % 1) * Math.PI) * 44 - Math.sin(flit * Math.PI) * 130 * (turn2 ? 1 : 0) - pr(t, bed - 0.35, bed + 0.3, ei) * 900})`}>
            <Sparrow t={t} x={0} y={0} s={0.8} flip={turn2 && flit < 1} fly={t > bed - 0.4 || (turn2 && flit < 1) ? 1 : 0} mood={t > bed - 0.4 ? 'wow' : 'calm'} />
            {t < bed - 0.3 && (
              <g transform="translate(0 -138)">
                <circle r={44} fill="#fffdf6" stroke={turn2 ? BLUE : RED} strokeWidth={8} />
                <Txt x={0} y={21} s={60} c={turn2 ? BLUE : RED}>
                  {String(Math.round(on) + 1)}
                </Txt>
              </g>
            )}
          </g>
        )}
        {/* straight up and down from the toes to the ruler */}
        {q === 0 && t > wd(3, 'twenty-five') - 0.05 && (
          <g>
            <path d={`M${end(HIS)} ${ry - 130}V${shelf + 26}`} stroke={RED} strokeWidth={7} strokeDasharray="16 11" />
            <circle cx={end(HIS)} cy={shelf + 60} r={36 * popIn(t, wd(3, 'twenty-five'))} fill="none" stroke={RED} strokeWidth={8} />
          </g>
        )}
        {q === 0 && t > wd(3, 'twenty') - 0.05 && (
          <g>
            <path d={`M${end(YOURS)} ${by + 100}V${shelf + 92}`} stroke={BLUE} strokeWidth={7} strokeDasharray="16 11" />
            <circle cx={end(YOURS)} cy={shelf + 60} r={36 * popIn(t, wd(3, 'twenty'))} fill="none" stroke={BLUE} strokeWidth={8} />
          </g>
        )}
        {big > 0 && (
          <g>
            <Card x={1420} y={530} s={46 * popIn(t, his + 0.25) * big} c={RED}>
              his foot
            </Card>
            <Card x={1420} y={630} s={64 * popIn(t, wd(3, 'twenty-five')) * big} c={RED}>
              25 cm
            </Card>
            <Card x={1420} y={844} s={46 * popIn(t, yours + 0.2) * big} c={BLUE}>
              your foot
            </Card>
            <Card x={1420} y={944} s={64 * popIn(t, wd(3, 'twenty')) * big} c={BLUE}>
              20 cm
            </Card>
          </g>
        )}
        {t > bed - 0.35 && (
          <g>
            <Bed t={t} x={x0} y={mix(-300, 812, pr(t, bed - 0.35, bed + 0.05, ei))} u={6} len={SHORT} shade={t > bed} sq={t > bed + 0.05 ? 1 - 0.12 * Math.exp(-(t - bed) * 8) * Math.cos((t - bed) * 22) : 1} mood={t > gap ? 'worry' : t > bed ? 'shock' : 'calm'} lx={t > gap - 0.2 ? 1 : 0} ly={0.2} press={2} />
            <Lying t={t} x={x0 + HEAD * 6} y={mix(-660, 812 - (TOP + 1) * 6, pr(t, bed - 0.28, bed + 0.08, ei))} u={6} mood={t > gap ? 'worry' : 'calm'} look={1} wave={t > gap + 0.5 ? 1 : 0} />
            <Dust t={t} a={bed + 0.04} x={x0 + 480} y={812} r={560} n={17} up={0.1} />
          </g>
        )}
        <Dust t={t} a={his + 0.1} x={900} y={692} r={330} n={12} up={0.15} />
        <Dim t={t} a={gap - 0.05} x0={end(SHORT)} x1={end(WANTED)} y={by} c={RED}>
          {''}
        </Dim>
      </Set>
      <Card x={960} y={130} s={84 * popIn(t, wd(3, 'two') - 0.05) * (1 - pr(t, bed - 0.5, bed - 0.3))} c={RED}>
        8 × 25 cm = 200 cm
      </Card>
      <Card x={960} y={290} s={84 * popIn(t, wd(3, 'hundred', 2) - 0.05) * (1 - pr(t, bed - 0.45, bed - 0.25))} c={BLUE}>
        8 × 20 cm = 160 cm
      </Card>
      <Pop t={t} a={gap} x={1660} y={190} s={118} c={RED} edge="#ffffff" r={3}>
        40 cm
      </Pop>
      <Pop t={t} a={wd(3, 'short') - 0.05} x={1660} y={315} s={118} c={RED} edge="#ffffff" r={3}>
        short!
      </Pop>
    </g>
  );
};

/* 4  Every measurement has two parts: a number, and a unit ... The unit was a foot. But whose? */
const Stamp: React.FC<{x: number; y: number; a?: number}> = ({x, y, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M-26 -70Q-20 -130 -40 -160Q-46 -206 0 -210Q46 -206 40 -160Q20 -130 26 -70Z" fill="url(#wWoodH)" />
    <rect x={-104} y={-74} width={208} height={46} rx={12} fill="url(#wGold)" />
    <rect x={-96} y={-30} width={192} height={30} rx={5} fill="#2fa84f" />
  </g>
);
const S4: React.FC<T> = ({t}) => {
  const inn = L(4) - 0.1,
    two = wd(4, 'two'),
    num = wd(4, 'number'),
    uni = wd(4, 'unit'),
    num2 = wd(4, 'number', 2),
    same = wd(4, 'eight'),
    uni2 = wd(4, 'unit', 2),
    foot = wd(4, 'foot'),
    whose = wd(4, 'whose');
  const slide = pr(t, inn - 0.2, inn + 0.75, eo),
    up = popIn(t, inn + 0.55, 0.45),
    split = pr(t, two, two + 0.35, back) * 58;
  const v = pin(
    knock(fly(t, [[L(4) - 0.4, 960, 760, 1.4], [inn + 0.9, 960, 590, 1.12], [two, 960, 570, 1.1], [num, 780, 540, 1.24], [uni - 0.1, 1130, 540, 1.24], [num2 - 0.1, 780, 540, 1.2], [same + 0.35, 760, 540, 1.26], [uni2 + 0.1, 1200, 540, 1.3], [foot + 0.45, 1290, 520, 1.6]]), t, same + 0.02, 18),
  );
  const [ix, iy] = proj(v, 1300, 500),
    p = pr(t, foot + 0.2, foot + 0.72, ei);
  const lit = (a: number, b: number) => pr(t, a - 0.05, a + 0.15) * (1 - pr(t, b, b + 0.3)),
    on1 = Math.max(lit(num, uni - 0.1), lit(num2, uni2 - 0.1)),
    on2 = Math.max(lit(uni, num2 - 0.2), lit(uni2, 999));
  const pair = pr(t, num2 + 0.05, num2 + 0.45, back);
  const half = (x: number, on: number, a: number, label: string, c: string, children: any) => (
    <g transform={`translate(${x} ${500 - Math.abs(sn(t, 0.8)) * 14 * on}) rotate(${sn(t, 3, x) * 1.2}) scale(${1 + on * 0.06})`}>
      <rect x={-270} y={-196} width={540} height={400} rx={34} fill="#7a4a20" opacity={0.2} transform="translate(8 14)" />
      <rect x={-270} y={-200} width={540} height={400} rx={34} fill="url(#wPaper)" stroke={c} strokeWidth={14} />
      {children}
      <Card x={0} y={200} s={62 * popIn(t, a)} c={c}>
        {label}
      </Card>
    </g>
  );
  const kick = t > same && t < foot;
  const sx = kf(t, [[same - 0.5, 1050], [same - 0.05, 620], [same + 0.25, 620], [uni2, 1300], [foot, 1300], [foot + 0.4, 1700]]),
    sy = kf(t, [[same - 0.5, -120], [same - 0.12, 270], [same, 560], [same + 0.12, 560], [same + 0.35, 250], [uni2, 330], [foot - 0.35, 380], [foot, 330], [foot + 0.4, -160]]);
  // whose? his and yours change places, faster and faster
  const f = Math.max(0, t - whose),
    flips = Math.floor(3 * f + 3.4 * f * f),
    his = flips % 2 === 0,
    hv = pin(fly(t, [[foot, 985, 700, 1.5], [whose, 985, 640, 1.16], [LE(4) + 0.9, 985, 620, 1.1]]));
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="clothshop" v={v}>
          <Sun t={t} o={0.7} />
          {on1 > 0 && <Rays x={690 - split} y={500} c="#ffd23a" o={0.6 * on1} r={620} n={12} a={t * 14} />}
          {on2 > 0 && <Rays x={1230 + split} y={500} c="#ffd23a" o={0.6 * on2} r={620} n={12} a={t * 14} />}
          {/* a parcel on the counter, with its ticket */}
          <g transform={`translate(${mix(-1300, 0, slide)} 0) rotate(${(1 - slide) * -4} 960 940)`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <ellipse cx={960} cy={1012} rx={560} ry={20} fill="#7a4a20" opacity={0.2} stroke="none" />
            <rect x={440} y={790} width={1040} height={220} rx={18} fill="#e9b77a" />
            <rect x={440} y={790} width={1040} height={52} rx={18} fill="#f6d09a" />
            <rect x={690} y={790} width={44} height={220} fill="url(#wRed)" />
            <rect x={1190} y={790} width={44} height={220} fill="url(#wRed)" />
            <path d="M960 790Q900 730 880 776Q890 800 960 790Q1030 800 1040 776Q1020 730 960 790Z" fill="url(#wRed)" />
          </g>
          <g transform={`translate(960 ${mix(820, 500, up)}) scale(${0.3 + 0.7 * up}) translate(-960 -500)`} opacity={up > 0 ? 1 : 0}>
            {half(690 - split, on1, num, 'number', RED, (
              <g>
                {pair > 0 && (
                  <g>
                    <Txt x={-150 * pair} y={78} s={mix(280, 230, pair)} c={RED}>
                      8
                    </Txt>
                    <Txt x={0} y={52} s={130 * popIn(t, wd(4, 'same') - 0.05)} c={NAVY}>
                      =
                    </Txt>
                    <Txt x={150 * pair} y={78} s={mix(280, 230, pair)} c={BLUE}>
                      8
                    </Txt>
                  </g>
                )}
                {pair === 0 && (
                  <Txt x={0} y={90} s={290} c={RED}>
                    8
                  </Txt>
                )}
                {t > same && (
                  <g transform="translate(0 -128) rotate(-9)" opacity={0.95}>
                    <rect x={-150} y={-44} width={300} height={88} rx={14} fill="#eafbe9" stroke="#2fa84f" strokeWidth={9} />
                    <Txt x={-34} y={21} s={58} c="#2fa84f">
                      SAME
                    </Txt>
                    <Tick x={104} y={-2} s={34} p={1} />
                  </g>
                )}
              </g>
            ))}
            {half(1230 + split, on2, uni, 'unit', BLUE, (
              <g transform={t > uni2 ? `rotate(${sn(t, 0.32) * 4})` : undefined}>
                <Print len={400} x={-205} y={-20} c="#ffc83c" line={2.4} />
              </g>
            ))}
          </g>
          {t > same - 0.5 && <Stamp x={sx} y={sy} a={kick && t > uni2 ? sn(t, 0.22) * 7 : 0} />}
        </Set>
      )}
      {p > 0 && (
        <Iris id="i4" x={ix} y={iy} p={p} c="#ffc83c">
          <Set id="hall" v={hv} under={<Petals t={t} n={12} x0={20} x1={1150} y0={60} y1={800} />}>
            <ellipse cx={985} cy={985} rx={330} ry={62} fill="#fff" opacity={0.75} />
            <ellipse cx={985} cy={985} rx={330} ry={62} fill="none" stroke="#6b8fb0" strokeWidth={6} strokeDasharray="22 12" />
            <g transform="translate(985 985) scale(1 .62)">
              {/* both prints at one scale: 18 pixels to a centimetre */}
              <Print len={(t < whose ? 22.5 : his ? HIS : YOURS) * 18} x={-(t < whose ? 22.5 : his ? HIS : YOURS) * 9} y={0} c={t < whose ? '#ffc83c' : his ? 'red' : 'blue'} />
            </g>
            <Person t={t} id="puzzled" x={480} y={1030} u={4.2} mood={t > whose && his ? 'happy2' : 'worry'} lx={0.8} ly={0.6} a={t > whose && his ? 4 : 0} sq={t > whose && his ? 1.03 : 1} />
            <Person t={t} id="spread" x={1510} y={1035 - (t > whose && !his ? 26 : 0)} u={4.2} mood={t > whose && !his ? 'laugh' : 'worry'} lx={-0.8} ly={0.6} />
          </Set>
          <Pop t={t} a={whose - 0.05} x={960} y={190} s={190} c={his ? RED : BLUE} edge="#ffffff">
            whose?
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 5  A handspan changes from person to person ... the shopkeeper with the shortest arms would get rich. */
/** a hand that has walked q spans of w: first the little finger reaches out, then the thumb follows */
const crawl = (q: number, w: number) => {
  const i = Math.floor(q),
    f = q - i,
    a = eio(cl(f * 2)),
    b = eio(cl(f * 2 - 1)),
    thumb = i + b,
    tip = f < 0.5 ? i + mix(0.45, 1, a) : i + 1 + 0.45 * b;
  return {x: thumb * w, open: tip - thumb, lift: Math.sin(b * Math.PI) * 26};
};
const Beam: React.FC<{y: number; x: number; w: number}> = ({y, x, w}) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {[0.1, 0.9].map((q) => (
      <rect key={q} x={x + w * q - 14} y={y + 20} width={28} height={440} fill="url(#wWoodH)" />
    ))}
    <rect x={x} y={y} width={w} height={40} rx={7} fill="url(#wWood)" />
    <path d={`M${x + 14} ${y + 8}H${x + w - 14}`} stroke="#fff" strokeWidth={4} opacity={0.5} />
  </g>
);
const S5: React.FC<T> = ({t}) => {
  const a = wd(5, 'Hands'),
    span = wd(5, 'handspan'),
    walk = wd(5, 'changes'),
    stop = wd(5, 'person', 2) + 0.35,
    shop = wd(5, 'If') - 0.05,
    arm = wd(5, 'arm'),
    din = wd(5, 'shopkeeper') - 0.05,
    small = wd(5, 'shortest'),
    rich = wd(5, 'rich') - 0.1;
  const HU = 13,
    W1 = 22 * HU,
    W2 = 16 * HU,
    bx = 120,
    len = 4 * W1; // four of the big hand; five and a half of the small one
  const v = pin(fly(t, [[L(5) - 0.4, 760, 640, 1.35], [a + 0.5, 800, 600, 1.12], [span, 700, 620, 1.12], [walk, 860, 580, 1.08], [stop, 960, 560, 1.03], [shop + 0.4, 960, 560, 1.03]]));
  const go = pr(t, walk, stop, lin),
    c1 = crawl(Math.min(go * 4, 3.499), W1),
    c2 = crawl(Math.min(go * 5.5, 5.499), W2),
    drop = (d: number) => (1 - pr(t, a - 0.2 + d, a + 0.12 + d, ei)) * 900,
    p = pr(t, shop - 0.15, shop + 0.4, ei);
  const open = popIn(t, a + 0.3, 0.4);
  const sv = pin(
    knock(fly(t, [[shop, 720, 620, 1.25], [arm + 0.2, 700, 620, 1.2], [din + 0.1, 1010, 590, 1.05], [small - 0.1, 1330, 715, 1.42], [small + 0.4, 1330, 715, 1.42], [rich, 1040, 575, 1.05], [LE(5) + 0.9, 1010, 585, 1.03]]), t, rich + 0.1, 12),
  );
  const ARM1 = 620,
    ARM2 = 96,
    CT = 936, // the counter
    roll = pr(t, wd(5, 'sold'), arm + 0.1),
    rise = pr(t, din - 0.1, din + 0.35, back);
  const marks = (w: number, y: number, q: number, c: string) =>
    [...Array(6)].map((_, i) =>
      q > i + 0.5 && (i + 1) * w <= len + 1 ? (
        <g key={i} opacity={cl((q - i - 0.5) * 3)}>
          <path d={`M${bx + i * w + 6} ${y + 64}V${y + 82}H${bx + (i + 1) * w - 6}V${y + 64}`} fill="none" stroke="#fff" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
          <path d={`M${bx + i * w + 6} ${y + 64}V${y + 82}H${bx + (i + 1) * w - 6}V${y + 64}`} fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
          <Card x={bx + (i + 0.5) * w} y={y + 84} s={36} c={c}>
            {String(i + 1)}
          </Card>
        </g>
      ) : null,
    );
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="hall" v={v} under={<Petals t={t} n={12} x0={20} x1={1150} y0={60} y1={800} />}>
          <Person t={t} id="spread" x={1590} y={1030} u={4.6} mood={t > stop ? 'shock' : 'happy2'} lx={-0.9} ly={t > walk ? 0.4 : 0} a={sn(t, 1.6) * 1.6} />
          <Beam x={bx} y={440} w={len} />
          <Beam x={bx} y={890} w={len} />
          {marks(W1, 440, go * 4 + (go >= 1 ? 1 : 0), RED)}
          {marks(W2, 890, go * 5.5, BLUE)}
          <Hand t={t} x={bx + c1.x} y={440} w={W1} open={go > 0 ? c1.open : mix(0.4, 1, open)} c="red" lift={c1.lift + drop(0)} mood={go >= 1 ? 'happy2' : t > span ? 'sly' : 'calm'} />
          <Hand t={t} x={bx + c2.x} y={890} w={W2} open={go > 0 ? c2.open : mix(0.4, 1, open)} c="blue" lift={c2.lift + drop(0.14)} mood={go >= 1 ? 'shock' : 'happy2'} />
          <Dust t={t} a={a + 0.1} x={bx + W1 / 2} y={440} r={190} />
          <Dust t={t} a={a + 0.24} x={bx + W2 / 2} y={890} r={150} seed={3} />
          <Dim t={t} a={span - 0.05} b={walk + 0.1} x0={bx} x1={bx + W1} y={526} c={RED}>
            {''}
          </Dim>
          <Card x={bx + W1 + 180} y={340} s={46 * popIn(t, span) * (1 - pr(t, walk, walk + 0.2))} c={RED}>
            his handspan
          </Card>
          <Dim t={t} a={span + 0.1} b={walk + 0.1} x0={bx} x1={bx + W2} y={972} c={BLUE}>
            {''}
          </Dim>
          <Card x={bx + W2 + 200} y={790} s={46 * popIn(t, span + 0.15) * (1 - pr(t, walk, walk + 0.2))} c={BLUE}>
            your handspan
          </Card>
        </Set>
      )}
      {p > 0 && (
        <Iris id="i5" x={620} y={640} p={p} c="#ff9d8a">
          <Set id="clothshop" v={sv}>
            <Sun t={t} o={0.7} />
            <Cloth t={t} x={400} y={CT - 220} w={Math.max(20, ARM1 * roll)} h={150} />
            <Ape t={t} x={330} y={CT} arm={ARM1} mood={t > rich - 0.4 ? 'shock' : t > small ? 'worry' : 'happy2'} lx={0.8} />
            {rise > 0 && (
              <g transform={`translate(0 ${(1 - rise) * 640})`}>
                <Dino t={t} x={1500} y={CT} arm={ARM2} mood={t > rich - 0.3 ? 'laugh' : 'happy2'} rich={pr(t, rich, rich + 0.35, back)} jaw={t > rich - 0.3 ? 0.6 + 0.4 * sn(t, 0.36) : t > small && t < small + 0.5 ? 0.4 : 0} />
                <Cloth t={t} x={1500 - 62 - ARM2} y={CT - 186} w={ARM2} h={104} />
              </g>
            )}
            {/* the painted counter again, in front of them */}
            <rect x={-100} y={CT + 2} width={2120} height={170} fill="#f6e6cb" />
            <rect x={-100} y={CT - 8} width={2120} height={16} rx={6} fill="#fffaf0" stroke={INK} strokeWidth={4} />
            <Dim t={t} a={arm} x0={400} x1={400 + ARM1} y={CT + 46} c={RED} s={48}>
              1 arm
            </Dim>
            <Dim t={t} a={small - 0.15} x0={1500 - 62 - ARM2} x1={1500 - 62} y={CT + 32} c={RED} s={48} dy={58}>
              1 arm
            </Dim>
            <Pile t={t} a={arm + 0.25} n={1} x={270} y={CT - 24} r={44} />
            <Pile t={t} a={small + 0.35} n={30} x={1170} y={CT - 22} r={40} every={0.045} />
            <CoinBurst t={t} a={rich} x={1500} y={300} n={26} v={760} r={36} />
          </Set>
          <Pop t={t} a={rich} x={860} y={140} s={128} c="#ffc83c" edge={NAVY}>
            rich!
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 6  So countries agreed on standard units ... Cut one metre into a hundred equal parts, and each part is a centimetre. */
const CROWD: {x: number; h: number; kind: 'foot' | 'hand'; c: string; flag: string; from: number}[] = [
  {x: 310, h: 190, kind: 'foot', c: '#ffc04d', flag: '#7cc4f7', from: -1},
  {x: 570, h: 300, kind: 'hand', c: '#8ccf72', flag: '#ffd86b', from: -1},
  {x: 830, h: 240, kind: 'foot', c: '#79bdf2', flag: '#ff9d8a', from: -1},
  {x: 1090, h: 170, kind: 'hand', c: '#f7a1c0', flag: '#9ee0c4', from: 1},
  {x: 1352, h: 330, kind: 'foot', c: '#c5a4ee', flag: '#ffffff', from: 1},
  {x: 1612, h: 215, kind: 'hand', c: '#ff9d6e', flag: '#b9d4ff', from: 1},
];
const BARH = 290;
const S6: React.FC<T> = ({t}) => {
  const std = wd(6, 'standard'),
    agr = wd(6, 'agreed'),
    same = wd(6, 'same'),
    all = wd(6, 'everybody'),
    hill = wd(6, 'The', 2) - 0.12,
    metre = wd(6, 'metre'),
    cut = wd(6, 'one'),
    cutEnd = wd(6, 'parts') + 0.1,
    each = wd(6, 'each') - 0.25,
    cm = wd(6, 'centimetre');
  const v = pin(fly(t, [[L(6) - 0.4, 960, 760, 1.45], [agr, 960, 690, 1.2], [std + 0.6, 960, 660, 1.14], [same + 0.1, 1180, 760, 1.4], [all + 0.2, 1080, 720, 1.24], [hill + 0.4, 960, 660, 1.1]]));
  const p = pr(t, hill - 0.12, hill + 0.4, ei),
    turn = (i: number) => std + i * 0.07,
    late = popIn(t, all + 0.02, 0.35),
    walkIn = pr(t, std + 0.5, same - 0.15, lin);
  // the metre lies on the ribbon: 12 pixels to a centimetre
  const MU = 12,
    mx = 360,
    my = 1000,
    pick = 71, // the slice that is lifted out
    lift = pr(t, each + 0.45, each + 0.95, back),
    sxx = mx + (pick - 0.5) * MU;
  const hv = knock(fly(t, [[hill, 700, 700, 1.2], [metre, 960, 640, 1.06], [cut, 960, 660, 1.05], [each - 0.05, 960, 660, 1.05], [each + 0.6, sxx - 24, 925, 4.6], [LE(6) + 0.8, sxx - 24, 922, 4.9]]), t, metre - 0.1, 14);
  const n = Math.round(100 * pr(t, cut, cutEnd, lin)),
    slide = pr(t, hill + 0.1, metre - 0.1, eo),
    kx = mx + n * MU;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="evenland" v={v}>
          <Petals t={t} n={8} y1={900} s={0.7} />
          {CROWD.map((q, i) => {
            const a = turn(i),
              come = pr(t, L(6) - 0.35 + i * 0.05, wd(6, 'countries') + 0.35 + i * 0.04, eo),
              x = q.x + (1 - come) * q.from * 900,
              nod = t > agr ? Math.abs(Math.sin((t - agr) * 9 + i)) * 26 * (1 - pr(t, std - 0.1, std)) : 0,
              hop = Math.max(0, 1 - Math.abs(t - wd(6, 'units') - i * 0.05) / 0.18) * 40;
            return t < a ? (
              <Unit key={i} t={t} x={x} y={1000 - nod} h={q.h} kind={q.kind} c={q.c} flag={q.flag} seed={i + 1} go={come < 0.96 ? 1 : 0} mood={t > agr ? 'happy2' : i % 2 ? 'sly' : 'worry'} />
            ) : (
              <g key={i}>
                <Unit t={t} x={x} y={1000 - hop} h={mix(q.h, BARH, popIn(t, a, 0.3))} w={64} kind="bar" c="red" seed={i + 1} mood="happy2" />
                <Dust t={t} a={a} x={x} y={1000} r={120} seed={i} up={0.8} />
              </g>
            );
          })}
          {/* one little foot is late, and too short for the line */}
          {t > std + 0.5 && (
            <g>
              {late > 0 ? <Unit t={t} x={1221} y={1000} h={mix(150, BARH, late)} w={64} kind="bar" c="red" seed={9} mood="laugh" /> : <Unit t={t} x={mix(1900, 1221, walkIn)} y={1000 - (t > same ? Math.abs(Math.sin((t - same) * 12)) * 60 : 0)} h={150} kind="foot" c="#ffd86b" seed={9} go={walkIn < 1 ? 1 : 0} mood="worry" />}
              <Dust t={t} a={all + 0.02} x={1221} y={1000} r={130} up={0.9} />
            </g>
          )}
          <path d={`M170 ${1000 - 26 - BARH - 12}H${mix(170, 1752, pr(t, wd(6, 'the') - 0.1, same + 0.1))}`} stroke={NAVY} strokeWidth={8} strokeDasharray="24 15" strokeLinecap="round" opacity={t > wd(6, 'the') - 0.1 ? 1 : 0} />
        </Set>
      )}
      <Pop t={t} a={std} b={hill + 0.1} x={960} y={150} s={118} c={RED} edge="#ffffff">
        standard units
      </Pop>
      {p > 0 && (
        <Iris id="i6" x={960} y={620} p={p} c="#ff9d8a">
          <Place id="tapehill" v={hv} d={0.15} />
          <Layer v={hv} d={0.2}>
            <Clouds t={t} y={110} n={4} c="#ffffff" o={0.7} v={22} />
          </Layer>
          <Layer v={hv}>
            <g transform={`translate(${(1 - slide) * 1900} 0)`}>
              {each + 0.4 < t ? (
                <g>
                  <Metre t={t} x={mx} y={my} u={MU} h={104} cut={n} mood="happy2" lx={0.8} ly={-0.4} />
                  <rect x={mx + (pick - 1) * MU + 0.5} y={my - 105} width={MU - 1} height={106} fill="#fff" opacity={0.9} />
                  <g transform={`translate(${mx + (pick - 1) * MU} ${my - lift * 58}) rotate(${sn(t, 1.6) * 3 * lift} ${MU / 2} 0)`}>
                    <rect y={-104} width={MU} height={104} rx={1.6} fill="url(#wRed)" stroke="#8f1c1a" strokeWidth={1.2} />
                    <rect x={2} y={-101} width={1.8} height={98} rx={0.9} fill="#fff" opacity={0.5} />
                    <g transform="translate(6 -70)">
                      <Face t={t} r={11.5} mood={t > cm ? 'laugh' : 'shock'} skin="#ec4437" ink="#5e0f10" gap={0.24} />
                    </g>
                    {[-1, 1].map((d) => (
                      <path key={d} d={`M${d < 0 ? 0 : MU} -48q${d * 5} ${-4 + sn(t, 0.6) * 2} ${d * 8} ${-11 + sn(t, 0.6) * 3}`} stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
                    ))}
                  </g>
                </g>
              ) : (
                <Metre t={t} x={mx} y={my - Math.abs(Math.sin(slide * 9)) * 60 * (1 - slide)} u={MU} h={104} cut={n} mood={t > cut && t < cutEnd ? 'shock' : t > metre ? 'laugh' : 'happy2'} lx={t > cut && t < cutEnd ? mix(-1, 1, n / 100) : 0.2} arms={t < cut ? pr(t, metre, metre + 0.3, back) : 0} />
              )}
              <Dust t={t} a={metre - 0.1} x={960} y={my} r={640} n={17} up={0.08} />
            </g>
            <Dim t={t} a={metre - 0.02} b={cut} x0={mx} x1={mx + 100 * MU} y={705} c={RED} s={72}>
              1 metre = 1 m
            </Dim>
            {t > cut - 0.3 && t < each && (
              <g>
                {/* the cutter counts as it goes */}
                <g transform={`translate(${kx} ${my - 108 + (n < 100 ? Math.sin(t * 70) * 14 : -40 * pr(t, cutEnd, cutEnd + 0.3))}) scale(${popIn(t, cut - 0.3, 0.25)})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                  <path d="M0 26L-34 -34V-96H34V-34Z" fill="url(#wSteel)" />
                  <rect x={-15} y={-196} width={30} height={104} rx={13} fill="url(#wGold)" />
                </g>
                <Card x={kx} y={my - 370} s={86} c={RED}>
                  {String(n)}
                </Card>
              </g>
            )}
          </Layer>
          <Motes t={t} n={24} c="#ffffff" r={5} o={0.7} />
          <Pop t={t} a={wd(6, 'SI') - 0.05} b={cut} x={960} y={150} s={100} c={NAVY} edge="#ffffff">
            SI unit of length
          </Pop>
          <Pop t={t} a={wd(6, 'hundred') - 0.05} b={each + 0.15} x={960} y={150} s={100} c={NAVY} edge="#ffffff">
            100 equal parts
          </Pop>
          <Card x={1470} y={330} s={66 * popIn(t, cm - 0.05)} c={RED}>
            1 centimetre = 1 cm
          </Card>
        </Iris>
      )}
    </g>
  );
};

/* 7  This time, you bring a measuring tape ... Strange. It was two hundred a minute ago. */
const TY = 1000, // the tape on the floor: its top edge, and how wide it is
  TH = 42,
  LEAD = 7; // the case stops a little past the end of the space, so that the mark can be read
const Note: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => {
  const q = (t * 0.7 + x * 0.01) % 1;
  return (
    <g transform={`translate(${x + sn(t, 1.3) * 12} ${y - q * 150}) scale(${s}) rotate(${sn(t, 1.1) * 14})`} opacity={Math.sin(q * Math.PI)}>
      <path d="M0 0V-62L40 -72V-12" stroke={NAVY} strokeWidth={9} fill="none" strokeLinejoin="round" />
      <ellipse cx={-11} cy={2} rx={15} ry={11} fill={NAVY} />
      <ellipse cx={29} cy={-10} rx={15} ry={11} fill={NAVY} />
    </g>
  );
};
const S7: React.FC<T> = ({t}) => {
  const drop = L(7) + 0.12,
    go = wd(7, 'measuring') - 0.12,
    end = wd(7, 'two') - 0.12,
    read = wd(7, 'ten') + 0.05,
    odd = wd(7, 'Strange') - 0.14,
    old = wd(7, 'two', 2) - 0.1;
  const k = pr(t, go, end),
    cx = X0 + k * WANTED * U,
    mark = 10 + (cx - X0) / U,
    fall = pr(t, drop - 0.3, drop, ei);
  const steps = [...Array(8)].map((_, i) => go + 0.15 + ((end - go) * i) / 7.4);
  const v = pin(
    knock(knock(fly(t, [[L(7) - 0.4, 800, 760, 1.45], [go, 830, 760, 1.38], [mix(go, end, 0.5), cx + 60, 760, 1.3], [end, X1 - 40, 850, 1.45], [read, X1 - 60, 950, 2.25], [odd, X1 - 60, 950, 2.4]]), t, drop, 12), t, end, 14),
  );
  const shock = t > odd,
    j = Math.max(0, Math.sin(cl((t - odd) / 0.5) * Math.PI)),
    gv = pin(fly(t, [[odd, 960, 470, 1.45], [odd + 0.35, 960, 520, 1.15], [LE(7) + 1.2, 960, 520, 1.12]]));
  const card = (x: number, a: number, c: string, txt: string, d: number, pic: any) => {
    const q = popIn(t, a),
      face = pr(t, a + 0.4, a + 0.7);
    return (
      <g transform={`translate(${x + d * Math.abs(sn(t, 0.9)) * 26 * face} 420) rotate(${d * (3 + 5 * face)}) scale(${q})`}>
        <rect x={-250} y={-190} width={500} height={390} rx={34} fill="#7a4a20" opacity={0.2} transform="translate(8 14)" />
        <rect x={-250} y={-190} width={500} height={390} rx={34} fill="#fffdf6" stroke={c} strokeWidth={14} />
        <g transform="translate(0 -92)">
          <circle r={92} fill={c} />
          <Face t={t} r={138} mood="sly" lx={d} skin={c} ink={INK} seed={d + 2} gap={0.27} />
        </g>
        <Txt x={0} y={88} s={100} c={c}>
          {txt}
        </Txt>
        {pic}
      </g>
    );
  };
  return (
    <g>
      <Paint />
      {!shock ? (
        <Set id="bedroom" v={v} soft={cl((v.z - 1.5) * 2.5)} under={<Window t={t} />}>
          <Sun t={t} />
          <Space x={X0} y={SPY} u={U} h={SPH} end={pr(t, end, end + 0.15)} />
          <Prints t={t} n={8} len={HIS} x={X0} y={RY - 4} u={U} c="red" when={() => 0} />
          {t < go + 0.1 ? <Person t={t} id="tiptoe" x={X0 - 215} y={FL + 26} u={U} mood="happy2" ly={0.6} /> : <Walker t={t} id="tiptoe" x={X0 - 250} y={FL + 26} u={U} times={steps} stride={24} mood="happy" lean={7} />}
          {/* the tape: its first mark lies exactly on the start of the space */}
          {t > go && <Tape x0={X0 - 10 * U} y={TY} u={U} from={TORN} to={mark + LEAD} h={TH} torn />}
          <TapeCase t={t} x={cx + LEAD * U} y={mix(-300, TY + TH, fall) - Math.abs(Math.sin(k * 20)) * 5} s={0.92} mood={t > end ? 'laugh' : t > go ? 'happy2' : 'calm'} lx={0.8} roll={((cx - X0) / 12) * 57.3} a={k > 0 && k < 1 ? -6 : 0} />
          <Dust t={t} a={drop} x={X0 + 60} y={TY + TH} r={150} />
          <Dust t={t} a={go + 0.05} x={X0 - 10} y={TY + TH} r={140} seed={4} />
          {t > read - 0.2 && <circle cx={X1} cy={TY + 27} r={34 * popIn(t, read - 0.1)} fill="none" stroke="#ffc83c" strokeWidth={8} />}
        </Set>
      ) : (
        <Set id="bedroom" v={gv} soft={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#fffbe8" opacity={0.5} />
          <Rays x={960} y={560} c="#ffe27a" o={0.4} a={t * 10} n={16} />
          <Person t={t} id="gasp" x={960} y={1090 - j * 90} u={5.6} mood="shock" lx={t < old ? 0 : sn(t, 1.1) > 0 ? 0.9 : -0.9} a={sn(t, 0.24) * 1.4 * cl(1.5 - (t - odd))} sq={1 + j * 0.07} />
          {card(420, old, RED, '200 cm', 1, (
            <Print len={180} x={-90} y={143} c="red" />
          ))}
          {card(1500, odd + 0.25, '#d98a00', '210 cm', -1, (
            <Tape x0={-1400} y={116} u={7} from={183} to={217} h={62} />
          ))}
          <TapeCase t={t} x={1580} y={1050} s={1.35} mood="calm" lx={-1} ly={-0.9} a={sn(t, 1.3) * 3} />
          <Note t={t} x={1560} y={850} s={0.9} />
          <Note t={t + 0.6} x={1500} y={880} s={0.7} />
        </Set>
      )}
      {!shock && (
        <circle cx={868} cy={258} r={9} fill="#fff" opacity={pr(t, read + 0.3, read + 0.4)} />
      )}
      {!shock && (
        <Pop t={t} a={read} x={1130} y={250} s={210} c={RED} edge="#ffffff">
          210 cm
        </Pop>
      )}
    </g>
  );
};

/* 8  Look at the tape. Its end is torn, so it starts at ten, not at zero ... Always check where you start. */
const Nest: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <Sparrow t={t} x={0} y={-16} s={0.78} look={-0.4} mood={sn(t, 5) > 0.6 ? 'nap' : 'calm'} />
    <g stroke="#7d4a20" strokeWidth={6} strokeLinecap="round" fill="none">
      <path d="M-62 -26Q-50 12 0 12Q50 12 62 -26Q30 -10 0 -10Q-30 -10 -62 -26Z" fill="#c98f4e" />
      <path d="M-56 -12L-10 -2M-40 2L20 -6M0 4L48 -12M-66 -30L-40 -14M66 -32L40 -14" stroke="#e8b877" strokeWidth={4} />
    </g>
    {/* the missing scrap: 0 to 10, at the same scale as the tape on the floor */}
    <g transform="rotate(-7)">
      <Tape x0={-23} y={-16} u={U} from={0} to={10} h={32} />
    </g>
  </g>
);
const S8: React.FC<T> = ({t}) => {
  const torn = wd(8, 'torn'),
    ten = wd(8, 'ten'),
    zero = wd(8, 'zero'),
    sum = zero + 0.62,
    take = wd(8, 'away') - 0.08,
    is = wd(8, 'two', 2) - 0.05,
    home = wd(8, 'Always') - 0.12,
    nest = wd(8, 'where') + 0.1;
  const h = kf(t, [[L(8) - 0.3, 58], [torn - 0.25, 10]]),
    q = pr(t, sum, sum + 0.55),
    u = mix(16, 6, q),
    X = (m: number) => mix(880 + (m - h) * 16, 330 + m * 6, q),
    ty = mix(896, 866, q),
    th = mix(124, 92, q);
  const v = knock(fly(t, [[L(8) - 0.4, 960, 640, 1.03], [torn - 0.3, 960, 640, 1.05], [torn + 0.2, 960, 740, 1.3], [sum - 0.1, 960, 740, 1.32], [sum + 0.5, 960, 600, 1.03], [home + 0.4, 960, 590, 1.05]], 0.5), t, torn, 14),
    vv = {...v, cx: 960, r: 0};
  const gx = mix(1195, 205, q),
    shuffle = h > 10.2 ? Math.abs(Math.sin(t * 11)) * 16 : 0,
    rip = pr(t, take, take + 0.95, ei),
    p = pr(t, home - 0.1, home + 0.4, ei);
  const ghost = pr(t, zero - 0.55, zero - 0.2);
  const lens = (
    <g opacity={1 - pr(t, zero - 0.35, zero - 0.1)}>
      <path d={`M${gx - 232} 764L${gx - 282} 850`} stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d={`M${gx - 232} 764L${gx - 282} 850`} stroke="#e6a75f" strokeWidth={15} strokeLinecap="round" />
      <clipPath id="lens">
        <circle cx={gx - 322} cy={930} r={112} />
      </clipPath>
      <circle cx={gx - 322} cy={930} r={112} fill="#f3806c" stroke={INK} strokeWidth={24} />
      <g clipPath="url(#lens)">
        <g transform={`translate(${gx - 322} 930) scale(1.3) translate(${-(gx - 322 + 36 * pr(t, torn - 0.5, torn - 0.1))} -960)`}>
          <Tape x0={X(0)} y={ty} u={u} from={TORN} to={Math.min(210, Math.max(24, h + 16))} h={th} torn hot={10} glow={pr(t, ten, ten + 0.2)} />
        </g>
        <circle cx={gx - 322} cy={930} r={112} fill="#fff" opacity={0.14} />
      </g>
      <circle cx={gx - 322} cy={930} r={112} fill="none" stroke="#ffc83c" strokeWidth={13} />
      <path d={`M${gx - 398} 890Q${gx - 372} 850 ${gx - 332} 842`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" />
    </g>
  );
  const hv = pin(fly(t, [[home, X0 + 90, 930, 1.6], [nest - 0.2, X0 + 130, 910, 1.55], [nest + 0.45, 960, 690, 1.42], [LE(8) + 0.8, 960, 700, 1.5]]));
  const missing = (dx: number, dy: number, a: number, o: number) => (
    <g opacity={o} transform={`translate(${dx} ${dy}) rotate(${a} ${X(5)} ${ty + th / 2})`}>
      <path d={`M${X(0)} ${ty}H${X(10) - 4}V${ty + th}H${X(0)}Z`} fill="#fff" fillOpacity={0.75} stroke={RED} strokeWidth={6} strokeDasharray="15 10" />
      {[...Array(10)].map((_, i) => (
        <rect key={i} x={X(i) - 2} y={ty + 3} width={4} height={th * (i % 5 ? 0.2 : 0.36)} fill={RED} opacity={0.7} />
      ))}
      <Txt x={X(0) + th * 0.27} y={ty + th * 0.87} s={th * 0.44} c={RED}>
        0
      </Txt>
    </g>
  );
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Roll id="tapehill" x={h * 9} v={vv} d={1} />
          <Layer v={vv}>
            <Clouds t={t} y={110} n={4} c="#ffffff" o={0.65} v={22} />
            <Petals t={t} n={8} y1={850} s={0.8} />
            <Tape x0={X(0)} y={ty} u={u} from={TORN} to={217} h={th} torn hot={t < sum ? 10 : 210} glow={t < sum ? pr(t, ten, ten + 0.2) : pr(t, sum + 0.4, sum + 0.6)} />
            <Person t={t} id="kneel" x={gx} y={mix(894, 864, q) - shuffle} u={mix(6, 4.7, q)} flip={q < 0.5} mood={t > torn && t < zero ? 'shock' : t > is ? 'happy' : 'calm'} ly={0.9} sq={Math.max(0.2, Math.abs(1 - 2 * q)) > 0.4 ? 1 : 0.94} />
            {q < 0.1 && lens}
            {t > torn - 0.05 && q === 0 && (
              <g stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={1 - pr(t, torn + 0.3, torn + 0.6)}>
                {[-60, -30, 0, 30, 60].map((g) => (
                  <path key={g} d={`M0 -80V${-80 - 60 * pr(t, torn - 0.05, torn + 0.25, eo)}`} transform={`translate(${X(10)} 960) rotate(${g - 60})`} />
                ))}
              </g>
            )}
            <Cross t={t} a={zero} b={sum + 0.1} x={X(0) - 14} y={ty - 40} s={42} />
            <Dim t={t} a={sum + 0.42} b={take + 0.15} x0={X(0)} x1={X(210)} y={760} c="#d98a00" s={64}>
              210 cm
            </Dim>
            <Dim t={t} a={is} x0={X(10)} x1={X(210)} y={760} c={RED} s={76}>
              200 cm
            </Dim>
            {ghost > 0 && rip < 1 && missing(rip * 1900, -Math.sin(rip * 1.5) * 300, rip * 16, ghost)}
            {t > take - 0.6 && <Sparrow t={t} x={mix(-160, X(5), pr(t, take - 0.6, take, eo)) + rip * 1900} y={mix(260, ty + 4, pr(t, take - 0.6, take, eo)) - Math.sin(rip * 1.5) * 300} s={1.05} fly={1} />}
          </Layer>
          <Pop t={t} a={wd(8, 'starts') - 0.05} b={sum - 0.05} x={430} y={200} s={104} c={RED} edge="#ffffff">
            starts at
          </Pop>
          <Pop t={t} a={ten - 0.05} b={sum - 0.05} x={430} y={370} s={210} c={RED} edge="#ffffff">
            10
          </Pop>
          {[
            {a: sum + 0.35, x: 440, c: '#d98a00', s: '210'},
            {a: take, x: 715, c: NAVY, s: '–'},
            {a: take + 0.16, x: 930, c: NAVY, s: '10'},
            {a: is - 0.15, x: 1125, c: NAVY, s: '='},
            {a: is, x: 1405, c: RED, s: '200'},
          ].map((w) => (
            <Pop key={w.x} t={t} a={w.a} x={w.x} y={200} s={170} c={w.c} edge="#ffffff">
              {w.s}
            </Pop>
          ))}
        </g>
      )}
      {p > 0 && (
        <Iris id="i8" x={960} y={700} p={p} c="#ffc83c">
          <Set id="bedroom" v={hv} under={<Window t={t} />}>
            <Sun t={t} />
            <Space x={X0} y={SPY} u={U} h={SPH} start={pr(t, home + 0.3, home + 0.5) * (0.8 + 0.2 * sn(t, 0.6))} end={pr(t, home + 0.3, home + 0.5) * 0.7} />
            <Prints t={t} n={8} len={HIS} x={X0} y={RY - 4} u={U} c="red" when={() => 0} />
            <Tape x0={X0 - 10 * U} y={TY} u={U} from={TORN} to={210 + LEAD} h={TH} torn />
            <TapeCase t={t} x={X1 + LEAD * U} y={TY + TH} s={0.92} mood="worry" lx={-1} />
            <Person t={t} id="kneel" x={X0 - 186} y={FL + 50} u={U} mood="happy" />
            <Nest t={t} x={958} y={722} />
          </Set>
          <Pop t={t} a={wd(8, 'check') - 0.05} x={960} y={150} s={104} c={RED} edge="#ffffff">
            check the start!
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 9  Two hundred centimetres is two metres. You send that to the carpenter ... she does not need to. */
const Postcard: React.FC<{t: number; x: number; y: number; a: number; turn: number}> = ({t, x, y, a, turn}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${Math.max(0.04, Math.abs(Math.cos(turn * Math.PI)))} 1)`}>
    <rect x={-150} y={-112} width={300} height={224} rx={12} fill={turn > 0.5 ? '#fbe6c2' : '#fffdf6'} stroke={INK} strokeWidth={7} />
    {turn > 0.5 ? (
      <g stroke="#c9a672" strokeWidth={5}>
        <path d="M0 -80V80M24 -20H120M24 14H120M24 48H96" />
        <rect x={76} y={-86} width={48} height={48} fill="#ff9d8a" stroke={INK} strokeWidth={4} />
      </g>
    ) : (
      <g>
        <rect x={-132} y={-94} width={264} height={150} rx={6} fill="#bfe3f7" />
        {/* a proud portrait, soles first, signed by the feet */}
        {[-1, 1].map((d) => (
          <Print key={d} len={118} x={d * 36} y={46} a={-90 + d * 9} left={d > 0} c="#dda172" line={3.4} />
        ))}
        <path d={`M-60 84q14 -24 22 -4t20 -4t18 2t24 -8t26 4${sn(t, 9) > 2 ? 'h1' : ''}`} fill="none" stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
      </g>
    )}
  </g>
);
const S9: React.FC<T> = ({t}) => {
  const two = wd(9, 'two', 2),
    send = wd(9, 'send') - 0.1,
    land = wd(9, 'carpenter') + 0.2,
    shop = send + 0.62,
    never = wd(9, 'never'),
    post = wd(9, "Grandfather's") + 0.1,
    flip = wd(9, 'feet') + 0.12,
    std = wd(9, 'standard') - 0.1,
    unit = wd(9, 'unit'),
    make = wd(9, 'she', 2) - 0.02,
    done = wd(9, 'need');
  const v = pin(fly(t, [[L(9) - 0.4, 700, 760, 1.4], [wd(9, 'centimetres'), 960, 760, 1.38], [two, 960, 760, 1.42], [send - 0.35, 960, 760, 1.4], [send, 900, 680, 1.15], [shop + 0.3, 1200, 600, 1.25]]));
  const inA = (a: number) => pr(t, a - 0.32, a, ei),
    p = pr(t, shop, shop + 0.42, ei);
  const M = 6; // two metres on the floor, 6 pixels to a centimetre
  const w = pin(
    knock(fly(t, [[shop, 760, 700, 1.3], [land + 0.3, 760, 760, 1.32], [never, 900, 740, 1.2], [post, 1130, 760, 1.38], [flip + 0.35, 1130, 760, 1.4], [std, 960, 720, 1.1], [unit, 960, 720, 1.12], [make, 960, 640, 1.04], [LE(9) + 0.8, 960, 640, 1.1]]), t, done, 14),
  );
  // the paper plane: from her hand, out of one place and into the next
  const f1 = pr(t, send, shop + 0.45, ei),
    f2 = pr(t, shop - 0.05, land, (q) => q * (2 - q)),
    fold = popIn(t, land + 0.08, 0.35);
  // on the bench: 5 pixels to a centimetre
  const B = 5,
    px = 460,
    BY9 = 1000,
    align = pr(t, std - 0.05, std + 0.35, back),
    mark = pr(t, std + 0.4, unit + 0.2),
    built = pr(t, make, done, back);
  const plank = pr(t, flip + 0.35, flip + 0.75, eo),
    cutK = pr(t, unit + 0.12, make, lin);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="evenland" v={v}>
          <Petals t={t} n={8} y1={900} s={0.7} />
          <Metre t={t} x={360} y={1000 - (1 - inA(L(9) + 0.1)) * 900} u={M} h={78} mood="happy2" lx={0.9} cut={100} />
          <Metre t={t} x={960 + (1 - pr(t, wd(9, 'hundred') - 0.3, wd(9, 'hundred') + 0.1, eo)) * 1300} y={1000} u={M} h={78} mood={t > two ? 'laugh' : 'happy2'} lx={-0.9} cut={100} />
          <Dust t={t} a={L(9) + 0.1} x={660} y={1000} r={330} n={12} up={0.12} />
          <Dust t={t} a={wd(9, 'hundred') + 0.08} x={960} y={1000} r={150} seed={3} />
          <Dim t={t} a={wd(9, 'centimetres') - 0.1} b={two - 0.02} x0={360} x1={1560} y={800} c={NAVY} s={82}>
            200 cm
          </Dim>
          {t < send + 0.1 && (
            <Dim t={t} a={two - 0.02} x0={360} x1={1560} y={800} c={RED} s={96}>
              2 m
            </Dim>
          )}
          <Confetti t={t} a={two} x={960} y={760} n={30} v={800} life={2} />
          {t > send - 0.35 && (
            <g>
              <Person t={t} id="tiptoe" x={mix(-260, 330, pr(t, send - 0.55, send - 0.12, eo))} y={1035} u={4.7} mood="happy2" ly={-0.4} a={kf(t, [[send - 0.2, -9], [send + 0.1, 7], [send + 0.5, 0]])} />
              <Plane x={mix(514, 2300, f1)} y={mix(735, 300, f1) - Math.sin(f1 * Math.PI) * 60} a={mix(-10, -16, f1)} s={popIn(t, send - 0.3, 0.25)} text="2 m" />
            </g>
          )}
        </Set>
      )}
      {p > 0 && (
        <Iris id="i9" x={1500} y={330} p={p}>
          <Set id="workshop" v={w}>
            <Motes t={t} n={34} c="#fff0c0" o={0.8} r={4} vy={9} />
            {/* the message */}
            {t < land + 0.12 && <Plane x={mix(-150, 640, f2)} y={mix(330, 880, f2) - Math.sin(f2 * Math.PI) * 130} a={mix(-14, 26, f2)} text="2 m" />}
            <Dust t={t} a={land} x={650} y={960} r={170} />
            {fold > 0 && t < make + 0.2 && (
              <g transform={`translate(${mix(640, 330, plank)} ${mix(860, 830, plank)}) rotate(${sn(t, 2.4) * 2 - 4}) scale(${fold * mix(1, 0.8, plank)})`}>
                <path d="M-170 -130L-60 -118L60 -134L170 -120V122L60 110L-60 126L-170 112Z" fill="url(#wPaper)" stroke={NAVY} strokeWidth={7} strokeLinejoin="round" />
                <path d="M-60 -118V126M60 -134V110" stroke="#d9c6a8" strokeWidth={4} />
                <Txt x={0} y={44} s={134} c={RED}>
                  2 m
                </Txt>
              </g>
            )}
            {/* the carpenter is never seen: her pencil, her saw, her own metre */}
            {t < std + 0.1 && t > land - 0.1 && (
              <Pencil
                x={kf(t, [[land, 900], [never, 905], [flip - 0.3, 1000], [flip, 1010], [flip + 0.3, 1190], [std, 1300]])}
                y={kf(t, [[land, 560], [land + 0.35, 930], [never, 925], [flip - 0.3, 860], [flip, 930], [flip + 0.3, 830], [std, 500]]) - Math.abs(sn(t, 0.9)) * 22}
                a={kf(t, [[land, 30], [land + 0.35, 14], [never, 16], [flip - 0.05, 40], [flip + 0.25, -20], [std, 10]])}
                s={0.95}
              />
            )}
            {t > post - 0.75 && (
              <g>
                <Postcard t={t} x={mix(1900, 1180, pr(t, post - 0.75, post, eo)) + pr(t, std - 0.3, std + 0.1, ei) * 1000} y={mix(200, 880, pr(t, post - 0.75, post, eo)) - Math.sin(pr(t, flip, flip + 0.35, lin) * Math.PI) * 90} a={t < post ? 8 : 4} turn={pr(t, flip, flip + 0.35)} />
                {t < flip + 0.9 && <Sparrow t={t} x={mix(1900, 1180, pr(t, post - 0.75, post, eo)) + pr(t, post + 0.2, post + 0.9, eo) * 180} y={mix(100, 764, pr(t, post - 0.75, post, eo)) - pr(t, post + 0.2, post + 0.7, eo) * 330} s={1.05} fly={1} flip mood="wow" />}
                <Dust t={t} a={post} x={1180} y={985} r={170} seed={2} />
              </g>
            )}
            {/* your metre and hers are the same */}
            {plank > 0 && built < 1 && (
              <g opacity={1 - pr(t, make, make + 0.2)}>
                <g transform={`translate(${(1 - plank) * 1700} 0)`}>
                  <rect x={px} y={BY9 - 40} width={(WANTED + 34 * (1 - cutK)) * B} height={56} rx={5} fill="url(#wWood)" stroke={INK} strokeWidth={6} />
                  <path d={`M${px + 30} ${BY9 - 22}H${px + 420}M${px + 520} ${BY9 - 6}H${px + 900}`} stroke="#b87434" strokeWidth={4} opacity={0.7} />
                </g>
                <Metre t={t} x={px + (1 - align) * -900} y={BY9 - 44} u={B} h={66} c="red" mood="happy2" lx={0.9} cut={100} />
                <Metre t={t} x={px + 100 * B + (1 - align) * 1300} y={BY9 - 44} u={B} h={66} c="blue" mood="happy2" lx={-0.9} cut={100} />
                {align > 0.9 && (
                  <g>
                    <Card x={px + 50 * B} y={830} s={50 * popIn(t, std + 0.3)} c={RED}>
                      your 1 m
                    </Card>
                    <Card x={px + 150 * B} y={830} s={50 * popIn(t, std + 0.42)} c={BLUE}>
                      her 1 m
                    </Card>
                  </g>
                )}
                {mark > 0 && <path d={`M${px + WANTED * B} ${BY9 - 48}V${BY9 - 48 + 66 * mark}`} stroke={RED} strokeWidth={8} strokeLinecap="round" />}
                {cutK > 0 && <Saw x={px + WANTED * B - 14 + Math.sin(t * 30) * 46} y={BY9 - 40 + cutK * 34} a={-24} />}
                {cutK > 0 &&
                  [...Array(16)].map((_, i) => {
                    const q = (t * 2.6 + rnd(i)) % 1;
                    return <rect key={i} x={px + WANTED * B + (rnd(i * 3) - 0.5) * 240 * q} y={BY9 - 10 - Math.sin(q * Math.PI) * 90 * rnd(i * 5) + q * 40} width={11} height={7} fill="#f5cf93" stroke="#b87434" strokeWidth={2} transform={`rotate(${q * 300} ${px + WANTED * B} ${BY9})`} opacity={1 - q} />;
                  })}
              </g>
            )}
            {/* the parts jump together */}
            {t > make && (
              <g>
                {built < 1 &&
                  [...Array(9)].map((_, i) => {
                    const g = (i / 9) * Math.PI * 2 + 0.3,
                      d = (1 - built) * (420 + 200 * rnd(i));
                    return <rect key={i} x={-90} y={-15} width={180} height={30} rx={6} fill={i % 3 === 2 ? 'url(#wRed)' : 'url(#wWood)'} stroke={INK} strokeWidth={5} transform={`translate(${960 + Math.cos(g) * d * 1.5} ${760 + Math.sin(g) * d * 0.7}) rotate(${g * 57 + (1 - built) * 260})`} />;
                  })}
                <g transform={`translate(960 ${BY9}) scale(${built}) translate(-960 ${-BY9})`} opacity={cl(built * 2)}>
                  <Bed t={t} x={px} y={BY9} u={B} len={WANTED} mood={t > done ? 'laugh' : 'happy2'} sq={t > done ? 1 - 0.1 * Math.exp(-(t - done) * 7) * Math.cos((t - done) * 20) : 1} />
                </g>
                <Dust t={t} a={done - 0.08} x={960} y={BY9} r={560} n={17} up={0.12} />
                <Confetti t={t} a={done - 0.05} x={960} y={640} n={36} v={900} life={2} />
              </g>
            )}
          </Set>
          <Pop t={t} a={never - 0.05} b={post + 0.35} x={960} y={150} s={100} c={NAVY} edge="#ffffff">
            never seen them!
          </Pop>
          <Pop t={t} a={std} b={make + 0.05} x={960} y={150} s={110} c={RED} edge="#ffffff">
            standard unit
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 10  The new bed arrives. Grandfather lies down, and all of him fits ... And nobody has to ask: whose metre? */
const S10: React.FC<T> = ({t}) => {
  const stop = wd(10, 'arrives') + 0.05,
    flop = wd(10, 'down') + 0.12,
    all = wd(10, 'all'),
    fits = wd(10, 'fits'),
    two = wd(10, 'two'),
    dream = wd(10, 'nobody') - 0.2,
    whose = wd(10, 'whose') - 0.05,
    every = LE(10) + 0.25,
    rest = LE(10) + 1.6;
  const bx = kf(t, [[L(10) - 0.4, 1250], [stop - 0.1, 600], [stop + 0.1, 652], [stop + 0.25, 640]], (q) => q * (2 - q)),
    fall = pr(t, flop - 0.28, flop, ei),
    jolt = t > flop ? Math.exp(-(t - flop) * 6) * Math.sin((t - flop) * 26) : 0,
    back1 = pr(t, rest, rest + 0.5, ei),
    late = t > rest;
  const v = pin(
    knock(
      knock(
        fly(t, late
          ? [[rest, 1010, 760, 1.3], [rest + 1.4, 960, 560, 1.03], [rest + 9, 980, 570, 1.05]]
          : [[L(10) - 0.4, 1180, 800, 1.4], [stop + 0.1, 1050, 740, 1.2], [flop - 0.3, 1050, 620, 1.08], [all - 0.05, 960, 690, 1.3], [fits + 0.05, 1440, 690, 1.95], [fits + 0.55, 1440, 700, 1.95], [two, 1090, 700, 1.12], [dream + 0.5, 1090, 700, 1.15]]),
        t, stop, 14),
      t, flop, 20),
  );
  const p = pr(t, dream - 0.08, dream + 0.42, ei),
    dv = pin(knock(fly(t, [[dream, 960, 640, 1.25], [dream + 0.8, 960, 580, 1.06], [rest + 0.6, 960, 570, 1.1]]), t, every, 12));
  const hopIn = pr(t, all + 0.1, fits - 0.1, eo),
    miss = pr(t, fits + 0.05, fits + 0.6);
  const spx = mix(mix(1950, X0 + 186 * U, hopIn), X1 - 14, miss),
    spy = mix(mix(280, LIEY - 90, hopIn), LIEY + 6, miss) - Math.sin(miss * Math.PI) * 40;
  const bed = (
    <g>
      <Space x={X0} y={SPY} u={U} h={SPH} start={cl(1 - Math.abs(t - stop - 0.4) / 0.6)} end={cl(1 - Math.abs(t - stop - 0.4) / 0.6)} />
      <Bed t={t} x={late ? X0 : bx} y={FL - (t < stop ? Math.abs(Math.sin(t * 14)) * 12 : 0)} u={U} len={WANTED} bow={t < flop - 0.3} walk={t < stop ? 1 : 0} a={t < stop ? -2.2 : 0} sq={1 - 0.05 * jolt} press={pr(t, flop, flop + 0.08) * 3} mood={late ? 'happy' : t > fits - 0.2 ? 'laugh' : t > flop - 0.5 && t < flop ? 'shock' : 'happy2'} lx={t > flop ? 0.7 : 0} ly={-0.4} />
      {t > flop - 0.3 && <Lying t={t} x={X0 + HEAD * U} y={mix(-330, LIEY + 12 + jolt * 14, fall)} u={U} mood="happy2" shut={late || t > flop + 0.2} breathe={late ? 2.2 : 1} wave={t > fits - 0.1 && t < fits + 0.9 ? 1 : 0} />}
      <Feathers t={t} a={flop} x={X0 + 130} y={LIEY - 40} n={14} />
    </g>
  );
  const near = popIn(t, every, 0.4);
  // one metre, held up by each of them: 100 cm at the same scale as the two people
  const H = 4.15,
    gy = 1015 + (t > every ? -Math.abs(sn(t, 0.9)) * 34 : 0),
    ky = 1015 + (t > every ? -Math.abs(sn(t, 0.9, 0.25)) * 34 : 0);
  const rows = [
    {x: 336, a: rest + 0.9, c: RED, t: 'number + unit'},
    {x: 960, a: rest + 1.6, c: BLUE, t: '1 m = 100 cm'},
    {x: 1584, a: rest + 2.3, c: '#d98a00', t: 'check the start'},
  ];
  return (
    <g>
      <Paint />
      {(p < 1 || late) && (
        <Set id="bedroom" v={v} soft={late ? 0 : cl((v.z - 1.35) * 3)} under={<Window t={t} />}>
          <Sun t={t} />
          {bed}
          {[0, 1, 2, 3].map((i) => (
            <Dust key={i} t={t} a={L(10) - 0.2 + i * 0.2} x={1950 - i * 150} y={FL} r={90} seed={i} />
          ))}
          <Dust t={t} a={stop} x={X0} y={FL} r={190} />
          <Confetti t={t} a={stop + 0.05} x={X0 + 460} y={520} n={40} v={1000} life={2.2} />
          {!late && t < all + 0.4 && <Person t={t} id="spread" x={1745} y={FL + 24 - (t > stop ? Math.abs(sn(t, 0.8)) * 26 : 0)} u={U} mood="laugh" />}
          {t > all && !late && <Sparrow t={t} x={spx} y={spy} s={0.92} flip fly={miss < 0.98 ? 1 : 0} mood={t > fits && t < two ? 'wow' : 'calm'} look={0.5} />}
          {/* a little room to spare, and never a toe outside */}
          {t > fits - 0.1 && !late && <path d={`M${X1} ${FL - 20}V${LIEY - 170}`} stroke={RED} strokeWidth={6} strokeDasharray="16 11" opacity={pr(t, fits - 0.1, fits + 0.1) * (1 - pr(t, two + 0.6, two + 0.8))} />}
          {t > two - 0.5 && !late && (
            <g>
              <Metre t={t} x={mix(-500, X0, pr(t, two - 0.5, two - 0.05, eo))} y={1062} u={U} h={52} c="red" lx={0.8} />
              <Metre t={t} x={mix(2100, X0 + 100 * U, pr(t, two - 0.4, two + 0.05, eo))} y={1062} u={U} h={52} c="blue" lx={-0.8} />
              <Dim t={t} a={two} x0={X0} x1={X1} y={480} c={RED} s={96}>
                2 m
              </Dim>
            </g>
          )}
          {late && (
            <g>
              <Zzz t={t} x={X0 + 90} y={LIEY - 100} s={0.85} />
              <Sparrow t={t} x={X1 - 14} y={LIEY + 6} s={0.92} flip mood="nap" />
              <Metre t={t} x={X0} y={1062} u={U} h={52} c="red" mood="happy" />
              <Metre t={t} x={X0 + 100 * U} y={1062} u={U} h={52} c="blue" mood="happy" />
              <Walker t={t} id="tiptoe" x={-190} y={FL + 44} u={3.9} times={[...Array(8)].map((_, i) => rest + 0.3 + i * 0.44)} mood={t > rest + 3.9 ? 'happy2' : 'calm'} ly={0.1} />
            </g>
          )}
        </Set>
      )}
      {p > 0 && back1 < 1 && (
        <g>
          <Iris id="i10" x={late ? 960 : 820} y={late ? 700 : 520} p={late ? 1 - back1 : p}>
            <Set id="blanketland" v={dv}>
              <Rays x={960} y={480} c="#fff3c0" o={0.35} a={t * 8} />
              <Clouds t={t} y={120} n={4} c="#ffffff" o={0.8} v={24} />
              <Metre t={t} x={560 - 50 * H} y={gy - 975 * 0.16 * H} u={H} h={58} c="red" mood={t > every ? 'laugh' : 'happy2'} lx={0.8} />
              <Person t={t} id="content" x={560} y={gy} u={H} mood={t > every ? 'laugh' : 'happy2'} lx={0.8} a={sn(t, 2.4) * 1.5} />
              <Metre t={t} x={1400 - 50 * H} y={ky - 505 * 0.16 * H} u={H} h={58} c="blue" mood={t > every ? 'laugh' : 'happy2'} lx={-0.8} />
              <Person t={t} id="spread" x={1400} y={ky} u={H} mood={t > every ? 'laugh' : 'happy2'} lx={-0.8} a={sn(t, 2.4, 0.3) * 1.5} />
              <Feathers t={t} a={dream} x={960} y={700} n={16} />
              <Confetti t={t} a={every} x={960} y={420} n={46} v={1000} life={2.4} />
            </Set>
            <Pop t={t} a={whose} b={every} x={1190} y={175} s={120} c={NAVY} edge="#ffffff">
              whose metre?
            </Pop>
            {near > 0 && (
              <Pop t={t} a={every} x={1190} y={175} s={132} c={RED} edge="#ffffff">
                {"everybody's!"}
              </Pop>
            )}
          </Iris>
        </g>
      )}
      {late &&
        rows.map((q, i) => {
          const k = popIn(t, q.a, 0.45),
            hop = t > rest + 3.6 ? Math.max(0, sn(t - rest - 3.6 - i * 0.22, 2.2)) ** 6 : 0;
          return k <= 0 ? null : (
            <g key={q.x} transform={`translate(${q.x} ${232 + sn(t, 3.4, i * 0.3) * 5 - hop * 22}) rotate(${sn(t, 4.1, i * 0.25) * 1}) scale(${k * 0.9 + hop * 0.04})`}>
              <rect x={-292} y={-188} width={584} height={388} rx={36} fill="#7a4a20" opacity={0.2} transform="translate(6 14)" />
              <rect x={-292} y={-192} width={584} height={388} rx={36} fill="#fffdf6" stroke={q.c} strokeWidth={13} />
              <rect x={-292} y={96} width={584} height={100} rx={36} fill={q.c} />
              <rect x={-292} y={96} width={584} height={46} fill={q.c} />
              <Txt x={0} y={166} s={58}>
                {q.t}
              </Txt>
              {i === 0 ? (
                <g>
                  <Txt x={-130} y={44} s={230} c={RED}>
                    2
                  </Txt>
                  <Txt x={100} y={44} s={230} c={BLUE}>
                    m
                  </Txt>
                </g>
              ) : i === 1 ? (
                <Metre t={t} x={-240} y={18} u={4.8} h={92} cut={100 * pr(t, q.a + 0.4, q.a + 1.5, lin)} mood="laugh" />
              ) : (
                <g>
                  <Tape x0={-236} y={-92} u={20} from={0} to={24} h={100} hot={0} glow={1} />
                  <circle cx={-228} cy={-24} r={44 * popIn(t, q.a + 0.6)} fill="none" stroke="#ffc83c" strokeWidth={10} />
                  <Tick x={-226} y={52} s={44} p={pr(t, q.a + 0.9, q.a + 1.2)} />
                </g>
              )}
            </g>
          );
        })}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ff9d8a', 1300, 600]},
  {C: S2, from: ['#a9d8f7', 1500, 850]},
  {C: S3, from: ['#bfe6f5', 960, 300]},
  {C: S4, from: ['#ffd98f', 960, 700]},
  {C: S5, from: ['#ff9d8a', 500, 500]},
  {C: S6, from: ['#ffe08a', 960, 600]},
  {C: S7, from: ['#ff9d8a', 700, 700]},
  {C: S8, from: ['#bfe6f5', 960, 700]},
  {C: S9, from: ['#ffe08a', 960, 600]},
  {C: S10, from: ['#ff9d8a', 960, 760]},
];
