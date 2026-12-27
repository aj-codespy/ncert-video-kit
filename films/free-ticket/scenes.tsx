// "What Does a Free Ticket Cost?": 17 scenes, one per spoken line. Every moment comes from wd(line, 'word').
import React from 'react';
import {Clouds, Coin, Confetti, Glow, L, LE, Layer, Motes, Pic, Place, Poof, Rays, Roll, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {at, Beams, Boots, Bowl, Buns, COUNTER, CORAL, Cake, Car, Clock, Door, Flame, Hands, Hat, INK, Iris, Key, KeyBit, LEMON, LILAC, Loaf, Mixer, Notes, Over, Paint, Phone, PriceTag, Receipt, SKYB, STAGE, Shoe, SpoonO, SpoonU, Stamp, TABLE, Ticket, Tower, Txt, Whip, Who, Word, during, lin, popIn, type Kind, type T} from './cast';

const line = {stroke: INK, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
/** a painted place; everything inside stands on it */
const Room: React.FC<{id: string; v: View; children?: any}> = ({id, v, children}) => (
  <Place id={id} v={v} d={1}>
    {children}
  </Place>
);
const Sun: React.FC<T> = ({t}) => <Motes t={t} n={26} c="#fff3c4" o={0.7} r={4} />;
const hop = (p: number, h: number) => -Math.sin(cl(p) * Math.PI) * h;
const BED = 'M-96 640L40 668L150 690L250 800L430 806L560 808L700 822L790 880L798 925L742 960L716 1140H-96Z';
const card = (w: number, h: number) => <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.28} fill="#fff" stroke={INK} strokeWidth={6} />;
/** a small spoken card with its tail pointing down */
const Say: React.FC<{t: number; a: number; b: number; x: number; y: number; s?: number; children: string}> = ({t, a, b, x, y, s = 44, children}) => {
  const p = popIn(t, a, 0.28) * (1 - pr(t, b - 0.15, b, ei)),
    w = children.length * s * 0.6 + s * 1.2;
  return p <= 0 || t > b ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <path d={`M-16 ${s * 0.7}L4 ${s * 1.35}L20 ${s * 0.7}Z`} fill="#fff" {...line} strokeWidth={6} />
      {card(w, s * 1.7)}
      <path d={`M-13 ${s * 0.72}H17`} stroke="#fff" strokeWidth={9} />
      <Txt x={0} y={s * 0.35} s={s} c={INK}>
        {children}
      </Txt>
    </g>
  );
};

/* 0  The ticket says free. It is the most expensive thing she will touch all week. How can both be true? */
const S0: React.FC<T> = ({t}) => {
  const free = wd(0, 'free'),
    inn = wd(0, 'most') - 0.12,
    heavy = wd(0, 'expensive') + 0.12,
    feather = wd(0, 'touch') - 0.3,
    land = wd(0, 'week'),
    turn = wd(0, 'both') - 0.1;
  const v0 = fly(t, [[0, 900, 420, 1.5], [free, 980, 520, 1.12], [inn + 0.4, 960, 600, 1.35]]);
  const loop = pr(t, free - 0.15, free + 0.85, eio);
  const fx = kf(t, [[-0.3, 560], [free - 0.15, 900], [free + 0.85, 1010], [inn + 0.35, 960]]),
    fy = kf(t, [[-0.3, 330], [free - 0.15, 560], [free + 0.85, 470], [inn + 0.35, 540]]) + sn(t, 1.9) * 16;
  // the bedroom: the girl catches it and it weighs as much as a safe
  const k = 0.95,
    drop = 250 * pr(t, heavy, heavy + 0.28, ei) - 26 * during(t, heavy + 0.28, heavy + 0.75, 0.2) + 62 * pr(t, land, land + 0.18, ei),
    gx = 640,
    gy = 1500 + drop,
    [hx, hy] = at('girlticket', gx, gy, k, 658, 71),
    v1 = knock(knock(fly(t, [[inn, 980, 470, 1.12], [heavy, 960, 460, 1.16], [heavy + 0.4, 960, 560, 1.24], [turn + 0.4, 1000, 560, 1.34]]), t, heavy + 0.25, 34, 0.7), t, land + 0.16, 16, 0.4);
  const fly1 = pr(t, inn, inn + 0.62, eo),
    out = pr(t, turn - 0.35, turn + 0.25, eio);
  const tx = mix(mix(2150, hx + 118, fly1), 960, out),
    ty = mix(mix(120, hy - 46, fly1), 540, out),
    [bx, by] = [hx + 150, hy - 126];
  const fq = pr(t, feather - 0.9, land, lin);
  const ticket = <Ticket t={t} x={tx} y={ty} s={mix(0.95, 4.1, out)} a={mix(mix(-40, t > heavy ? 9 : -6, fly1), -3 + sn(t, 4) * 1.5, out)} turn={pr(t, turn + 0.12, turn + 0.62, eio)} />;
  return (
    <g>
      <Paint />
      <Room id="overview" v={v0}>
        <Clouds t={t * 6} y={150} n={5} c="#ffffff" o={0.75} s={0.9} />
      </Room>
      <Clouds t={t * 40} y={930} n={4} c="#ffffff" o={0.55} s={1.7} seed={3} />
      <g stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${fx - 330 - i * 34} ${fy - 60 + i * 44}h${-120 - 60 * rnd(i + Math.floor(t * 12))}`} opacity={1 - loop * (1 - loop) * 4} />
        ))}
      </g>
      <Ticket t={t} x={fx} y={fy} s={mix(1.25, 1.75, pr(t, free, inn))} a={-14 + sn(t, 2.3) * 5 - 360 * loop} free={popIn(t, free - 0.08, 0.3)} />
      {t > free && <Sparks t={t} n={7} x={fx - 330} y={fy - 200} w={660} h={400} c="#ffffff" r={30} />}
      <Iris id="i0" x={1000} y={500} p={pr(t, inn - 0.1, inn + 0.5, ei)}>
        <Place id="bedroom_blur" v={v1} d={0.6} />
        <Sun t={t} />
        <Layer v={v1}>
          {out <= 0 && ticket}
          <Who t={t} id="girlticket" x={gx} y={gy} k={k} mood={t > land ? 'worry' : t > heavy ? 'shock' : 'happy'} lx={0.6} ly={t > heavy ? -0.5 : -0.8} sway={0} a={t > heavy ? 5 * pr(t, heavy, heavy + 0.25) : 0} />
        </Layer>
        <g transform={`translate(${mix(0, 0, out)} 0)`}>
          <Layer v={{...v1, z: mix(v1.z, 1, out), cx: mix(v1.cx, 960, out), cy: mix(v1.cy, 540, out)}}>
            {out > 0 && ticket}
            {t > heavy + 0.2 && t < heavy + 0.95 && (
              <g stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={1 - pr(t, heavy + 0.2, heavy + 0.95)}>
                {[-1, 0, 1, 2].map((i) => (
                  <path key={i} d={`M${bx - 160 + i * 110} ${by - 90 - pr(t, heavy + 0.2, heavy + 0.9, eo) * 90}v-70`} />
                ))}
              </g>
            )}
            {t > feather - 0.9 && out < 1 && (
              <g transform={`translate(${bx + sn(fq, 0.5) * 120 * (1 - fq) - 40} ${mix(-160, by + 30, fq)}) rotate(${sn(fq, 0.5, 0.25) * 34 * (1 - fq) - 12})`} opacity={1 - out} {...line}>
                <path d="M-64 14Q-20 -40 66 -26Q30 24 -40 18Z" fill="#fff" strokeWidth={5} />
                <path d="M-84 24Q-20 0 46 -20M-10 -4l6 -18M10 -10l8 -14" fill="none" strokeWidth={4} />
              </g>
            )}
          </Layer>
        </g>
      </Iris>
    </g>
  );
};

/* 1  Saturday, five o'clock. She has one free ticket for the biggest concert ... front row, six to nine. She is eighteen. She has already chosen the shoes. */
const Bedroom: React.FC<{t: number; v: View; h: number; arc?: number; ring?: number; mood?: any; children?: any; behindBed?: any; cy?: number}> = ({t, v, h, arc = 0, ring = 0, mood = 'calm', children, behindBed}) => (
  <Room id="bedroom" v={v}>
    <path d="M1010 560L1290 236L1500 236L1420 560Z" fill="#fff6d0" opacity={0.18 + 0.05 * sn(t, 5)} />
    <Clock t={t} x={860} y={330} s={1.12} h={h} arc={arc} ring={ring} mood={mood} />
    {behindBed}
    {behindBed && <Over id="bedroom" d={BED} name="bed" />}
    {children}
  </Room>
);
const S1: React.FC<T> = ({t}) => {
  const five = wd(1, 'five'),
    tick = wd(1, 'ticket'),
    dive = wd(1, 'concert') - 0.15,
    front = wd(1, 'front'),
    six = wd(1, 'six'),
    nine = wd(1, 'nine'),
    floor = wd(1, 'eighteen') - 0.25,
    shoes = wd(1, 'shoes');
  const v = fly(t, [[L(1) - 0.4, 980, 440, 1.5], [five + 0.3, 1000, 480, 1.36], [tick, 1100, 540, 1.22], [dive - 0.2, 1240, 480, 1.4], [dive + 0.4, 1420, 420, 2]]);
  const jump = Math.abs(Math.sin(((t - tick) / 0.52) * Math.PI)) * 66 * during(t, tick - 0.1, dive - 0.1, 0.1),
    gx = 1180,
    k = 0.58,
    [hx, hy] = at('girlticket', gx, 1010 - jump, k, 658, 71);
  const hv = fly(t, [[dive, 960, 430, 1.3], [front - 0.3, 960, 540, 1.04], [front + 0.35, 960, 640, 1.3], [six, 960, 480, 1.04], [floor, 960, 470, 1.08]]);
  const sweep = pr(t, six - 0.05, nine + 0.15, lin);
  const P = (q: number): [number, number] => [mix(150, 1770, q), 300 + Math.sin(q * Math.PI) * 58];
  const fv = fly(t, [[floor, 850, 850, 1.75], [wd(1, 'already'), 1010, 850, 1.72], [shoes - 0.1, 1330, 860, 1.72], [shoes + 0.2, 1330, 850, 1.7], [shoes + 0.75, 960, 570, 1.03]]);
  const lean = popIn(t, shoes + 0.05, 0.5);
  const seen = t > shoes + 0.3;
  return (
    <g>
      <Paint />
      {t < dive + 0.6 && (
        <Bedroom t={t} v={v} h={t < five ? 16 + 0.98 * pr(t, L(1) - 0.3, five, lin) : 17} ring={during(t, five, five + 0.7, 0.05)} mood={t > five ? 'happy' : 'calm'}>
          <Who t={t} id="girlticket" x={gx} y={1010 - jump} k={k} mood={t > tick ? 'laugh' : 'happy'} lx={0.7} ly={-0.7} shadow sway={1} under={<Ticket t={t} x={760} y={20} s={0.95} a={-8} />} />
          <Spark x={gx + 40} y={960 - jump} r={30 * Math.abs(sn(t, 1.4))} c="#ffffff" />
          <Spark x={gx - 60} y={985 - jump} r={22 * Math.abs(sn(t, 1.1, 0.3))} c="#ffffff" />
          <Sun t={t} />
        </Bedroom>
      )}
      <Iris id="i1" x={985} y={215} p={t < floor + 0.4 ? pr(t, dive, dive + 0.55, ei) : 0} c={LILAC}>
        <Room id="hall" v={hv}>
          <Glow x={960} y={920} r={330} c="#fff2a0" o={pr(t, front - 0.05, front + 0.3) * 0.95} />
          {t > front - 0.05 && (
            <g>
              <path d="M902 812Q960 792 1018 812L1024 930H896Z" fill="#fff6c0" opacity={0.55} />
              <g transform={`translate(960 ${724 + sn(t, 1.2) * 8}) scale(${popIn(t, front)})`}>
                <path d="M0 74L-24 40H24Z" fill="#fff" {...line} strokeWidth={6} />
                {card(300, 88)}
                <path d="M-14 41H14" stroke="#fff" strokeWidth={9} />
                <Txt x={0} y={18} s={50} c="#7a4fc0">
                  HER SEAT
                </Txt>
              </g>
            </g>
          )}
          {sweep > 0 && (
            <g {...line}>
              {[INK, '#f3f6fc'].map((c, j) => (
                <path key={c} d={'M' + [...Array(41)].map((_, i) => P((i / 40) * sweep).join(' ')).join('L')} fill="none" stroke={c} strokeWidth={j ? 20 : 34} />
              ))}
              {[6, 7, 8, 9].map((h, i) => {
                const [x, y] = P(0.06 + (i / 3) * 0.88),
                  p = popIn(sweep, 0.06 + (i / 3) * 0.86, 0.1);
                return (
                  <g key={h} transform={`translate(${x} ${y}) scale(${p})`}>
                    <circle r={i % 3 ? 52 : 74} fill={i % 3 ? '#fff' : LEMON} strokeWidth={8} />
                    <Txt x={0} y={i % 3 ? 20 : 30} s={i % 3 ? 56 : 84} c={INK}>
                      {String(h)}
                    </Txt>
                  </g>
                );
              })}
            </g>
          )}
        </Room>
        <Beams t={t} />
        <Hands t={t} y={1080} n={13} skip={[800, 1120]} />
      </Iris>
      {t > floor - 0.25 && (
        <g transform={`translate(0 ${(1 - pr(t, floor - 0.25, floor + 0.2, eio)) * 1080})`}>
          <Bedroom t={t} v={fv} h={17 + 5 / 60} behindBed={<Who t={t} id="grandask" x={mix(420, 520, lean)} y={mix(1700, 960, lean)} k={0.58} flip lx={-0.9} ly={0.9} a={-3 * lean} />}>
            {[...Array(9)].map((_, i) => {
              const x = 800 + i * 66,
                near = Math.max(0, 1 - Math.abs(fv.cx - x) / 90);
              return (
                <g key={i}>
                  <Shoe k={i * 2} x={x} y={942 + (i % 2) * 8} s={0.4} />
                  <Shoe k={i * 3 + 1} x={x - 30} y={1024 + (i % 2) * 10 - near * 26} s={0.52} a={near * -9} flip={i % 3 === 0} />
                </g>
              );
            })}
            <Who t={t} id="girlticket" x={1520} y={1030} k={0.64} mood="happy" lx={seen ? -0.6 : 0.4} ly={seen ? 0.6 : -0.5} shadow under={<Ticket t={t} x={760} y={20} s={0.95} a={-8} />} />
            {t > shoes - 0.3 && <Sparks t={t * 1.4} n={6} x={1420} y={930} w={220} h={90} c="#ffffff" r={26} />}
          </Bedroom>
        </g>
      )}
    </g>
  );
};

/* 2  Then the phone rings. It is her best friend. Birthday dinner, at six. Then it rings again. Her aunt's bakery has a huge order. Six to nine, nine hundred rupees, please come. */
const Desk: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} {...line}>
    <ellipse cy={262} rx={120} ry={14} fill="#4a3a78" opacity=".2" stroke="none" />
    <path d="M-14 20V240M14 20V240" strokeWidth={7} />
    <rect x={-15} y={10} width={30} height={236} fill="#f4ecff" strokeWidth={6} />
    <path d="M-92 262Q0 212 92 262Z" fill="#f4ecff" strokeWidth={6} />
    <ellipse rx={176} ry={26} fill="#fff" strokeWidth={7} />
    <path d="M-176 0V14Q0 64 176 14V0Q0 52 -176 0Z" fill="#d9c9f4" strokeWidth={6} />
  </g>
);
const S2: React.FC<T> = ({t}) => {
  const ring = wd(2, 'phone'),
    fr = wd(2, 'friend') - 0.35,
    bd = wd(2, 'Birthday'),
    din = wd(2, 'dinner'),
    r2 = wd(2, 'rings', 2),
    aunt = wd(2, "aunt's") - 0.1,
    huge = wd(2, 'huge'),
    back2 = wd(2, 'order') + 0.45,
    badge = wd(2, 'nine', 2),
    pls = wd(2, 'please');
  const v = fly(t, [[L(2) - 0.4, 1180, 600, 1.5], [ring + 0.5, 1180, 560, 1.7], [fr + 0.5, 1180, 500, 2.1], [din - 0.1, 1160, 520, 2], [din + 0.7, 1040, 620, 1.4], [r2, 1060, 600, 1.4], [aunt, 1100, 560, 1.7]]);
  const ringing = Math.max(during(t, ring - 0.15, fr + 0.1, 0.1), during(t, r2 - 0.1, aunt + 0.2, 0.1));
  const out = pr(t, din - 0.12, din + 0.62, eo);
  const dx = mix(1180, 850, out),
    ds = mix(0.12, 1.12, out),
    dy = mix(560, 1020, out) + hop(out, 170);
  const bow = during(t, din + 0.75, din + 1.5, 0.22);
  const bv = fly(t, [[aunt, 700, 560, 1.12], [huge, 640, 580, 1.18], [back2, 820, 560, 1.06]]);
  const roll = pr(t, wd(2, 'bakery'), back2 + 0.1, lin);
  const wv = fly(t, [[back2 - 0.2, 1080, 620, 1.18], [badge, 1080, 640, 1.2], [pls, 1080, 620, 1.1], [LE(2) + 0.7, 1080, 620, 1.13]]);
  const D = (x: number, a: number, kind: Kind, i: number, more?: any) => {
    const p = pr(t, a, a + 0.4, ei),
      sq = during(t, a + 0.38, a + 0.62, 0.1),
      say = popIn(t, pls - 0.25, 0.3);
    return <Door t={t} x={x} y={1020 - (1 - p) * 900} s={1.08} kind={kind} mood="happy" lx={t > pls ? [0.9, sn(t, 0.7) > 0 ? 0.9 : -0.9, -0.9][i] : 0.3} arms="down" to="after" p={say} sx={1 + sq * 0.12} sy={1 - sq * 0.14} {...more} />;
  };
  return (
    <g>
      <Paint />
      {t < aunt + 0.4 && (
        <Bedroom t={t} v={v} h={17.12}>
          <Desk x={1180} y={760} />
          <Glow x={1180} y={560} r={420} c="#fff3c0" o={0.5 * pr(t, fr, fr + 0.4)} />
          <Phone t={t} x={1180} y={762} s={0.88} ring={ringing} id="ph2">
            <Pic id="garden_blur" x={-330} y={-450} w={860} />
            <g opacity={pr(t, fr, fr + 0.25)}>
              <Who t={t} id="friendwave" x={-6} y={-12 + 200} k={0.38} mood={t > bd ? 'laugh' : 'happy'} a={sn(t, 0.7) * 4} />
            </g>
            <g opacity={1 - pr(t, fr, fr + 0.25)}>
              <rect x={-100} y={-420} width={200} height={410} fill={LEMON} />
              <circle cy={-250} r={62} fill="#fff" />
              <path d="M-26 -276q-8 34 20 58q30 24 46 6l-22 -20l-12 8q-18 -14 -20 -30l12 -8l-10 -22z" fill="#4fae6e" stroke={INK} strokeWidth={5} transform="translate(-4 2)" />
              <circle cy={-250} r={72 + 60 * ((t * 1.6) % 1)} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - ((t * 1.6) % 1)} />
            </g>
          </Phone>
          <Confetti t={t} a={bd} x={1180} y={560} n={40} v={620} />
          {t > din - 0.12 && (
            <Door t={t} x={dx} y={dy} s={ds} kind="dinner" mood={t > r2 ? 'shock' : 'happy2'} lx={t > r2 ? 0.9 : 0.2} sx={mix(0.4, 1, cl(out * 1.5))} a={bow * 15} arms="down" to="hold" p={bow} />
          )}
          {t > bd - 0.1 && <Word t={t} a={wd(2, 'six') - 0.1} b={r2 + 0.3} x={665} y={528} s={48} c="#a8760a">BIRTHDAY, 6:00</Word>}
        </Bedroom>
      )}
      {t > aunt - 0.25 && t < back2 + 0.4 && (
        <g transform={`translate(${(1 - pr(t, aunt - 0.22, aunt + 0.22, eio)) * 1920} 0)`}>
          <Room id="bakery" v={bv}>
            <Who t={t} id="auntbusy" x={990} y={1100} k={0.68} mood={t > huge ? 'shock' : 'worry'} lx={-0.5} ly={0.5} />
            <Over id="bakery" d={COUNTER} name="ct2" />
            {(() => {
              // the order: it starts in her hands and runs along the counter, out of the picture
              const x0 = 850,
                len = 80 + 1150 * roll,
                X = x0 - len;
              return (
                <g {...line}>
                  <path d={`M${x0 - 92} 520Q${x0 - 40} 962 ${x0 - 150} 966H${X}V1056H${x0 - 110}Q${x0 + 60} 1050 ${x0 + 62} 634Z`} fill="url(#g-paper)" strokeWidth={7} />
                  {[0, 1, 2, 3].map((i) => (
                    <path key={i} d={`M${x0 - 44 + i * 2} ${640 + i * 62}l${76 - i * 4} ${46 - i * 10}`} stroke={i ? '#cbb9ea' : CORAL} strokeWidth={12} />
                  ))}
                  {[...Array(12)].map((_, i) => {
                    const lx = x0 - 190 - i * 96;
                    return lx < X + 40 ? null : (
                      <g key={i}>
                        <path d={`M${lx} 988V1036`} stroke={i % 3 ? '#cbb9ea' : CORAL} strokeWidth={12} />
                        <path d={`M${lx - 34} 988V${1012 + (i % 3) * 10}`} stroke="#cbb9ea" strokeWidth={12} />
                      </g>
                    );
                  })}
                  <ellipse cx={X} cy={1010} rx={26} ry={48} fill="#fff" strokeWidth={7} />
                  <ellipse cx={X} cy={1010} rx={11} ry={24} fill="#efe6d6" strokeWidth={5} />
                </g>
              );
            })()}
            <Motes t={t} n={24} c="#ffffff" o={0.8} vy={-20} />
          </Room>
          <Word t={t} a={huge - 0.1} b={back2 + 0.3} x={600} y={215} s={92} c="#c9473c">HUGE ORDER</Word>
        </g>
      )}
      {t > back2 - 0.2 && (
        <g transform={`translate(${(1 - pr(t, back2 - 0.2, back2 + 0.24, eio)) * 1920} 0)`}>
          <Bedroom t={t} v={wv} h={17.25}>
            <Who t={t} id="girlthink" x={1640} y={1036} k={0.6} flip mood={t > pls ? 'worry' : 'think'} lx={t < badge ? -0.6 : t < pls ? -0.2 : sn(t, 1.1) * 0.9} ly={0.2} shadow />
            {D(690, back2 - 0.5, 'dinner', 0)}
            {D(1310, wd(2, 'Six', 2) - 0.2, 'bakery', 2, {badge: popIn(t, badge - 0.05)})}
            {D(1000, wd(2, 'hundred') - 0.4, 'concert', 1)}
            {[690, 1000, 1310].map((x, i) => (
              <Say key={x} t={t} a={pls - 0.2 + i * 0.03} b={99} x={x} y={i === 2 ? 440 : 535} s={38}>
                After you!
              </Say>
            ))}
          </Bedroom>
        </g>
      )}
    </g>
  );
};

/* 3  Three good things, one evening ... It is called scarcity. What you want has no limit. What you have does. Time, money, ovens, you. */
const Oven: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
    <path d="M-80 0V-104Q-80 -128 -56 -128H56Q80 -128 80 -104V0Z" fill="url(#g-white)" strokeWidth={6} />
    <path d="M26 -128V-162H50V-128" fill="url(#g-steel)" strokeWidth={5} />
    <path d="M-54 -14V-52Q-54 -88 0 -88Q54 -88 54 -52V-14Z" fill="#ffb04a" strokeWidth={6} />
    <path d="M-34 -14Q-20 -56 -8 -30Q4 -66 16 -30Q30 -50 36 -14Z" fill="url(#g-flame)" strokeWidth={3} />
    <circle cx={-46} cy={-108} r={7} fill={CORAL} strokeWidth={4} />
    <circle cx={-20} cy={-108} r={7} fill={LEMON} strokeWidth={4} />
  </g>
);
const MORE: [Kind, number, number, number][] = [
  ['beach', 130, 905, 0.5], ['pony', 545, 905, 0.46], ['pudding', 780, 905, 0.48], ['beach', 1140, 905, 0.46], ['pony', 1360, 905, 0.48], ['pudding', 1760, 905, 0.5],
  ['pony', 60, 1010, 0.66], ['nap', 1190, 1020, 0.62], ['beach', 1810, 1030, 0.72], ['pudding', 560, 1000, 0.62], ['pony', 1380, 1015, 0.6], ['pudding', 760, 1015, 0.6],
];
const S3: React.FC<T> = ({t}) => {
  const three = wd(3, 'Three'),
    one = wd(3, 'one'),
    bad = wd(3, 'bad'),
    sca = wd(3, 'scarcity'),
    want = wd(3, 'want'),
    lim = wd(3, 'limit'),
    have = wd(3, 'have'),
    tm = wd(3, 'Time'),
    mo = wd(3, 'money'),
    ov = wd(3, 'ovens'),
    you = wd(3, 'you', 3);
  const v = fly(t, [[L(3) - 0.4, 960, 640, 1.3], [one, 960, 560, 1.12], [bad, 960, 480, 1.2], [sca + 0.3, 960, 470, 1.12], [want, 960, 560, 1.03], [have - 0.1, 960, 560, 1.03], [tm - 0.05, 780, 640, 1.95], [ov + 0.25, 790, 620, 1.95], [you + 0.15, 900, 560, 1.05]]);
  const down = pr(t, one - 0.35, one + 0.45, back),
    ky = mix(-420, 385, down),
    gx = 640,
    k = 0.52;
  const lean = (x: number) => (t > one && t < want ? cl((960 - x) / 100, -1, 1) * 5 * pr(t, one, one + 0.5) : 0);
  const stop = t > you - 0.05;
  const full = pr(t, tm - 0.1, tm + 0.1);
  const inn = (a: number) => popIn(t, a, 0.3);
  return (
    <g>
      <Paint />
      <Room id="arches" v={v}>
        <Clouds t={t} y={420} n={3} c="#ffffff" o={0.5} v={26} />
        <g opacity={1}>
          {MORE.map(([kind, x, y, s], i) => {
            const a = want - 0.25 + i * 0.15,
              p = pr(t, a, a + 0.45, eo);
            return p <= 0 ? null : <Door key={i} t={t} x={x} y={y + (1 - p) * (y < 950 ? 330 : 0) + hop(p, 120)} s={s * (y < 950 ? 1 : p)} kind={kind} shut={kind === 'nap' ? 1 : 0} mood={stop ? 'calm' : 'happy'} arms="up" to="down" p={stop ? 1 : 0} seed={rnd(i)} lx={cl((gx - x) / 400, -1, 1) * full} />;
          })}
        </g>
        {([['dinner', 330], ['concert', 960], ['bakery', 1560]] as [Kind, number][]).map(([kind, x], i) => {
          const p = pr(t, three - 0.3 + i * 0.16, three + 0.12 + i * 0.16, ei);
          return <Door key={kind} t={t} x={x} y={1040 - (1 - p) * 800} s={1.12} kind={kind} mood={t > want ? 'worry' : 'happy'} a={lean(x)} lx={t > tm ? cl(gx - x, -1, 1) : cl(960 - x, -1, 1)} ly={t > one && t < want ? -1 : 0} keyhole={during(t, one, want, 0.3) * (0.6 + 0.4 * sn(t, 0.9))} arms="down" to="up" p={during(t, one + 0.1, bad, 0.3)} />;
        })}
        {t > one - 0.4 && (
          <g opacity={1 - pr(t, have - 0.3, have)}>
            <Glow x={960} y={ky + 60} r={260} c="#ffffff" o={0.85} />
            <path d={`M956 ${ky - 700}Q${960 + sn(t, 2) * 10} ${ky - 260} 960 ${ky - 74}`} stroke="#a97fe0" strokeWidth={16} fill="none" />
            <Key t={t} x={960} y={ky} s={0.98} a={sn(t, 2.2) * 5} />
          </g>
        )}
        {/* a second pudding pushes in, twice */}
        {t > lim - 0.2 && t < tm + 0.3 && <Door t={t} x={1960 - 210 * Math.abs(Math.sin(((t - lim + 0.2) / 1.5) * Math.PI))} y={1062} s={0.8} kind="pudding" mood="sly" lx={-0.9} go={1} arms="after" seed={0.8} />}
        <Who
          t={t} id="girlthink" x={gx} y={1062} k={k} shadow mood={t > ov ? 'worry' : t > want ? 'shock' : 'think'} lx={t > tm ? 0.5 : 0.7} ly={t > tm ? -0.1 : t > one ? -0.6 : 0}
          over={
            t > tm - 0.2 && (
              <g transform={`translate(536 276) rotate(${sn(t, 0.9) * 4 * full})`}>
                {t > mo - 0.1 && t < ov - 0.05 && <g transform={`translate(0 ${-186 + hop(inn(mo - 0.1), 60)}) scale(${Math.max(0, inn(mo - 0.1))})`}><Coin x={-30} y={-26} r={44} /><Coin x={34} y={-36} r={44} /></g>}
                {t >= ov - 0.05 && <g><Coin x={-30} y={-212} r={44} /><Coin x={34} y={-222} r={44} /><Oven t={t} x={4} y={-240 + hop(pr(t, ov - 0.05, ov + 0.25), 70)} s={0.95} /></g>}
                <g transform={`translate(0 -92) scale(${inn(tm - 0.12)})`}>
                  <Clock t={t} x={0} y={0} s={0.76} h={17.4} mood="worry" />
                </g>
              </g>
            )
          }
        />
        {stop && <Glow x={gx + 20} y={700} r={420} c="#fff6c8" o={0.55 * pr(t, you, you + 0.3)} />}
        {stop && <Who t={t} id="girlthink" x={gx} y={1062} k={k} mood="shock" lx={sn(t, 0.8) * 0.9} />}
      </Room>
      {t > bad - 0.25 && t < sca - 0.1 && (
        <g>
          <Word t={t} a={bad - 0.2} b={sca - 0.1} x={960} y={130} s={92} c="#8a8399">BAD LUCK</Word>
          <path d={`M${660} 150L${mix(660, 1260, pr(t, wd(3, 'luck') + 0.1, wd(3, 'luck') + 0.4))} 112`} stroke="#e0463c" strokeWidth={20} strokeLinecap="round" opacity={t > wd(3, 'luck') + 0.1 ? 1 : 0} />
        </g>
      )}
      <Word t={t} a={sca - 0.08} b={tm - 0.35} x={960} y={130} s={128} c="#7a3fc0">SCARCITY</Word>
    </g>
  );
};

/* 4  Can she do all three? She tries ... By nine, she has had three halves of nothing. Rewind. */
const Shots4: React.FC<T> = ({t}) => {
  const tries = wd(4, 'tries'),
    a1 = wd(4, 'songs') - 0.45,
    a2 = wd(4, 'taxi') - 0.25,
    a3 = wd(4, 'Half') - 0.15,
    a4 = wd(4, 'taxi', 2) - 0.3,
    a5 = wd(4, 'bakery') - 0.45,
    cand = wd(4, 'candles'),
    a6 = wd(4, 'nine') - 0.35,
    half = wd(4, 'halves'),
    no = wd(4, 'nothing');
  const shot = [a1, a2, a3, a4, a5, a6].filter((q) => t >= q).length;
  if (shot === 0) {
    const v = knock(fly(t, [[L(4) - 0.4, 960, 560, 1.06], [tries, 960, 560, 1.24], [a1, 960, 600, 1.12]]), t, tries, 14),
      p = pr(t, tries, tries + 0.55, eio),
      X = [330, 960, 1560];
    return (
      <Room id="arches" v={v}>
        {(['dinner', 'concert', 'bakery'] as Kind[]).map((k, i) => (
          <Door key={k} t={t} x={X[i]} y={1040} s={1.12} kind={k} open={0.32 * pr(t, tries + 0.5, tries + 0.75, back)} mood={t > tries + 0.4 ? 'shock' : 'happy'} lx={cl(700 - X[i], -1, 1)} arms="up" />
        ))}
        <Who t={t} id="girlthink" x={650} y={1062} k={0.52} mood={t > tries ? 'sly' : 'think'} lx={0.6} ly={-0.5} shadow />
        <Glow x={960} y={400} r={330} c="#ffffff" o={0.8 * (1 - p)} />
        {t < tries ? (
          <Key t={t} x={960} y={300} s={1.25} a={sn(t, 0.16) * 5 * pr(t, tries - 0.6, tries)} />
        ) : (
          [0, 1, 2].map((n) => <KeyBit key={n} n={n} x={mix(960, X[[1, 0, 2][n]] + 80, p)} y={mix(300 + n * 88, 850, p) + hop(p, 150)} s={mix(1.25, 0.4, p)} a={p * [360, -400, 300][n]} />)
        )}
        {t > tries && t < tries + 0.4 && <Sparks t={t * 3} n={12} x={760} y={200} w={400} h={400} c="#ffffff" r={50} />}
      </Room>
    );
  }
  if (shot === 1) {
    const off = pr(t, a2 - 0.22, a2 - 0.08);
    return (
      <g>
        <Room id="hall" v={fly(t, [[a1, 960, 545, 1.24], [a2, 960, 560, 1.08]])}>
          <Who t={t} id="girlcheer" x={930} y={1090 - Math.abs(sn(t, 0.9)) * 46} k={0.7} mood={off > 0.5 ? 'shock' : 'laugh'} a={sn(t, 0.9) * 4} />
          <Over id="hall" d={STAGE} name="st4" />
        </Room>
        <Beams t={t} o={1 - off} />
        <Notes t={t * 1.6} x={960} y={900} n={10} w={1500} o={1 - off} />
        <Hands t={t} n={11} skip={[600, 1320]} y={1110} />
        <rect width={1920} height={1080} fill="#2f2560" opacity={0.6 * off} />
      </g>
    );
  }
  if (shot === 2) {
    const p = pr(t, a2, a3 + 0.1, lin);
    return (
      <Room id="avenue" v={fly(t, [[a2, 900, 700, 1.3], [a3, 1080, 720, 1.42]])}>
        <Car t={t} x={1420} y={1064} s={0.95} taxi doorOpen={1} mood="happy" lx={-0.8} />
        <Who t={t} id="girlrun" x={mix(420, 1060, p)} y={1052 - Math.abs(Math.sin(t * 12)) * 26} k={0.6} mood="worry" lx={0.5} a={sn(t, 0.5) * 2} shadow />
        <g stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".85">{[0, 1, 2].map((i) => <path key={i} d={`M${mix(420, 1060, p) - 330 - i * 26} ${640 + i * 90}h-${110 + 60 * rnd(i + Math.floor(t * 14))}`} />)}</g>
      </Room>
    );
  }
  if (shot === 3)
    return (
      <Room id="garden" v={fly(t, [[a3, 1040, 640, 1.35], [a4, 960, 660, 1.5]])}>
        <Who t={t} id="friendwave" x={640} y={1160} k={0.6} mood="happy" lx={0.9} a={sn(t, 0.9) * 2} />
        <Who t={t} id="girlsit" x={1130} y={1100} k={0.62} mood={t > a4 - 0.4 ? 'shock' : 'happy'} lx={t > a4 - 0.4 ? 0.9 : -0.7} ly={0.3} under={<SpoonU />} over={<SpoonO />} />
        <Over id="garden" d={TABLE} name="tb4" />
        <Bowl t={t} x={960} y={962} s={0.74} level={mix(1, 0.45, pr(t, a3, a4 - 0.3, lin))} />
      </Room>
    );
  if (shot === 4) {
    const p = pr(t, a4, a5, lin);
    return (
      <g>
        <Roll id="avenue" x={1500 + t * 1500} v={fly(t, [[a4, 960, 640, 1.25], [a5, 960, 660, 1.3]])} d={1} />
        <Car t={t} x={mix(840, 1080, p)} y={1010} s={1.75} taxi go={1} mood="shock" lx={0.9} inside={<Who t={t} id="girlsit" x={78} y={102} k={0.36} mood="shock" lx={0.2} ly={0.6} under={<SpoonU />} over={<SpoonO />} />} />
        <g stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity=".8">{[...Array(6)].map((_, i) => <path key={i} d={`M${((rnd(i) * 2200 - t * 2600) % 2200) + 2100} ${180 + i * 140}h200`} />)}</g>
      </g>
    );
  }
  if (shot === 5) {
    const n = Math.round(18 * pr(t, cand - 0.15, wd(4, 'bread') + 0.25, lin));
    return (
      <Room id="bakery" v={fly(t, [[a5, 1000, 620, 1.12], [cand, 1000, 680, 1.3], [a6, 1080, 640, 1.45]])}>
        <Who t={t} id="auntweigh" x={1330} y={1120} k={0.62} mood={t > wd(4, 'loaf') ? 'think' : 'calm'} lx={t > wd(4, 'loaf') + 0.4 ? sn(t, 1.6) * 0.9 : -0.9} ly={t > wd(4, 'loaf') + 0.4 ? -0.3 : 0.6} />
        <Who t={t} id="girlread" x={740} y={1130} k={0.64} mood={t > wd(4, 'bread') ? 'happy' : 'think'} lx={0.8} ly={0.6} over={<g transform={`translate(519 ${300 + (t > cand && n < 18 ? Math.abs(Math.sin(t * 14)) * 30 : 0)})`} {...line}>{n < 18 && <rect x={-7} y={-78} width={14} height={70} rx={4} fill="#ff9fb0" strokeWidth={4} />}</g>} />
        <Over id="bakery" d={COUNTER} name="ct4" />
        <Loaf t={t} x={1040} y={1010} s={0.95} n={n} mood={t > wd(4, 'loaf') ? 'shock' : 'calm'} />
        <Motes t={t} n={20} c="#ffffff" o={0.8} vy={-20} />
      </Room>
    );
  }
  const X = [560, 960, 1360];
  return (
    <Room id="avenue" v={knock(knock(knock(fly(t, [[a6, 960, 620, 1.12], [half, 980, 640, 1.2], [LE(4) + 0.5, 980, 640, 1.26]]), t, a6 + 0.3, 14, 0.16), t, a6 + 0.52, 14, 0.16), t, a6 + 0.74, 22, 0.3)}>
      <Clock t={t} x={1060} y={250} s={1.05} h={21} arc={1} mood="worry" ring={during(t, a6 + 0.2, a6 + 1.2, 0.1)} />
      {(['dinner', 'concert', 'bakery'] as Kind[]).map((k, i) => (
        <Door key={k} t={t} x={X[i]} y={1030} s={1.02} kind={k} open={0.4 * (1 - pr(t, a6 + 0.2 + i * 0.22, a6 + 0.3 + i * 0.22, ei))} mood={t > a6 + 0.3 + i * 0.22 ? 'sour' : 'calm'} arms="down" />
      ))}
      <Who t={t} id="girlthink" x={1690} y={1056} k={0.6} flip mood={t > no ? 'tired' : 'worry'} lx={-0.8} ly={0.3} shadow />
      {[0, 1, 2].map((n) => {
        const p = pr(t, a6 + 0.36 + n * 0.22, a6 + 0.82 + n * 0.22, ei);
        return p <= 0 ? null : <KeyBit key={n} n={n} x={X[n] + 60} y={mix(780, 1040, p)} s={0.6} a={p * [80, -100, 74][n]} />;
      })}
      {/* half of everything */}
      {t > wd(4, 'three', 2) - 0.2 && t < no + 0.12 && (
        <g>
          <clipPath id="h4">{X.map((x) => <rect key={x} x={x - 220} y={300} width={220} height={320} />)}</clipPath>
          <g clipPath="url(#h4)">
            {[<Bowl key="0" t={t} x={X[0]} y={590} s={0.85} level={0.8} steam={0} />, <Ticket key="1" t={t} x={X[1]} y={530} s={0.72} />, <Loaf key="2" t={t} x={X[2]} y={590} s={0.75} n={0} />].map((q, i) => (
              <g key={i} transform={`translate(${X[i]} 590) scale(${popIn(t, wd(4, 'three', 2) - 0.2 + i * 0.16)}) translate(${-X[i]} -590)`}>{q}</g>
            ))}
          </g>
          {X.map((x) => <path key={x} d={`M${x} 420v190`} stroke="#fff" strokeWidth={9} strokeDasharray="4 20" strokeLinecap="round" />)}
        </g>
      )}
      {X.map((x, i) => <Poof key={i} t={t} a={no - 0.04 + i * 0.06} x={x - 50} y={530} />)}
    </Room>
  );
};
const S4: React.FC<T> = ({t}) => {
  const rw = wd(4, 'Rewind') - 0.05,
    q = cl((t - rw) / 1.65),
    tt = t < rw ? t : mix(rw, L(4) - 0.2, q * (0.55 + 0.45 * q));
  return (
    <g>
      <Paint />
      <Shots4 t={tt} />
      {t > rw && (
        <g>
          {[...Array(7)].map((_, i) => (
            <rect key={i} x={-10} y={((i * 170 + t * 1900) % 1190) - 60} width={1940} height={10 + 20 * rnd(i + Math.floor(t * 20))} fill="#fff" opacity={0.42} />
          ))}
          <g transform={`translate(960 540) scale(${popIn(t, rw, 0.25)})`} {...line}>
            <circle r={150} fill="#fff" strokeWidth={12} opacity={0.94} />
            {[-34, 50].map((x) => (
              <path key={x} d={`M${x - 60 + sn(t, 0.24) * 8} 0l84 -64v128Z`} fill="#7a4fc0" strokeWidth={9} />
            ))}
          </g>
        </g>
      )}
    </g>
  );
};

/* 5  Five o'clock again. She has to choose. And this time, she asks a better question. Not, what is the price? But, what do I give up? */
const S5: React.FC<T> = ({t}) => {
  const five = wd(5, 'Five'),
    ch = wd(5, 'choose'),
    bet = wd(5, 'better'),
    not = wd(5, 'Not'),
    price = wd(5, 'price'),
    but = wd(5, 'But'),
    give = wd(5, 'give');
  const v = fly(t, [[L(5) - 0.4, 860, 360, 2.05], [five + 0.45, 900, 380, 1.85], [ch, 1090, 560, 1.5], [ch + 0.8, 1110, 580, 1.45], [bet - 0.7, 900, 600, 1.12], [bet + 0.2, 960, 600, 1.12], [not + 0.2, 1330, 610, 1.34], [but, 1330, 615, 1.37], [give, 1240, 610, 1.1], [LE(5) + 0.8, 1250, 610, 1.12]]);
  const fall = pr(t, ch - 0.55, ch, ei),
    k = 0.6,
    gx = 1040,
    [px, py] = at('girlthink', gx, 1030, k, 530, 262);
  const swing = pr(t, but + 0.1, give, eio),
    dx = mix(1460, 1330, swing);
  const gr = during(t, wd(5, 'time') - 0.1, not + 0.3, 0.3);
  return (
    <g>
      <Paint />
      <Bedroom t={t} v={v} h={t < five ? 21 - 4 * pr(t, L(5) - 0.4, five, eo) : 17} arc={t < five ? 1 - pr(t, L(5) - 0.4, five, eo) : 0} ring={during(t, five, five + 0.6, 0.06)} mood={t < five ? 'shock' : 'happy'} behindBed={<Who t={t} id="grandask" x={mix(430, 480, gr)} y={mix(1750, 960, gr)} k={0.58} flip lx={-0.8} ly={0.9} />}>
        {swing > 0 &&
          ([['nap', 0.8], ['bakery', 1.1], ['dinner', 1.12]] as [Kind, number][]).map(([kind, s], i) => (
            <Door key={kind} t={t} x={mix(1460, [1870, 1690, 1490][i], swing)} y={1010 + i * 12} s={s * mix(0.8, 1, swing)} kind={kind} shut={kind === 'nap' ? 1 : 0} mood="happy" lx={-0.7} arms="down" to="wave" p={pr(t, give, give + 0.3) * (kind === 'nap' ? 0 : 1)} />
          ))}
        <Door t={t} x={dx} y={1040} s={1.4 - 0.22 * swing} kind="concert" mood={swing > 0.5 ? 'shock' : 'sly'} lx={swing > 0.5 ? 0.9 : -0.6} sx={mix(1, 0.5, swing)} arms={swing > 0.3 ? 'down' : 'hold'} />
        {t > not - 0.3 && swing < 0.6 && (
          <g transform={`translate(${dx} 832)`} opacity={1 - pr(swing, 0.2, 0.6)}>
            <Ticket t={t} x={0} y={0} s={0.74 * popIn(t, not - 0.25)} a={-4} />
            {t > price && <Sparks t={t * 1.4} n={6} x={-180} y={-90} w={360} h={180} c="#ffffff" r={28} />}
          </g>
        )}
        <Who t={t} id="girlthink" x={gx} y={1030} k={k} mood={t > give ? 'shock' : t > bet ? 'sly' : t > ch ? 'happy' : 'think'} lx={t > ch - 0.6 ? 0.8 : -0.5} ly={t < five + 0.5 ? -0.8 : 0.2} shadow over={t >= ch ? <Key t={t} x={536} y={214} s={0.72} a={78 + sn(t, 2) * 3} /> : null} />
        {t > ch - 0.55 && t < ch && <Key t={t} x={px + 4} y={mix(-200, py - 29, fall)} s={0.72 * k} a={mix(-280, 78, fall)} />}
        {t > ch && t < ch + 0.5 && <Sparks t={t * 2.4} n={8} x={px - 90} y={py - 120} w={200} h={160} c="#ffffff" r={34} />}
        <Say t={t} a={wd(5, 'asks') - 0.1} b={not - 0.05} x={480} y={190} s={42}>Ahem. Boots.</Say>
      </Bedroom>
      <Word t={t} a={wd(5, 'what') - 0.05} b={but + 0.05} x={1290} y={128} s={74} c="#6f6885">WHAT IS THE PRICE?</Word>
      <Word t={t} a={wd(5, 'what', 2) - 0.05} x={1365} y={140} s={82} c="#7a3fc0">WHAT DO I GIVE UP?</Word>
    </g>
  );
};

/* 6  Say she takes the concert. Then what would she have done instead? Not everything on the list. Just the next best thing. For her, that is the birthday dinner. */
const inHall = (t: number, k = 0.24) => (
  <g>
    <Pic id="hall" x={-330} y={-420} w={660} />
    <Who t={t} id="girlcheer" x={-4} y={-52 - Math.abs(sn(t, 0.9)) * 12} k={k} mood="laugh" a={sn(t, 0.9) * 4} />
    <Sparks t={t * 1.3} n={5} x={-90} y={-370} w={180} h={200} c="#fff3b0" r={16} />
  </g>
);
const DINNER_TAG = ['ONE', 'BIRTHDAY'];
const S6: React.FC<T> = ({t}) => {
  const takes = wd(6, 'takes'),
    con = wd(6, 'concert'),
    ins = wd(6, 'instead'),
    ev = wd(6, 'everything'),
    list = wd(6, 'list'),
    nx = wd(6, 'next'),
    her = wd(6, 'her'),
    bd = wd(6, 'birthday'),
    tie = wd(6, 'dinner') - 0.1;
  const X = {dinner: 400, concert: 830, bakery: 1260, nap: 1620};
  const v = fly(t, [[L(6) - 0.4, 830, 640, 1.5], [con, 830, 640, 1.55], [ins, 960, 590, 1.08], [list, 1010, 590, 1.05], [nx, 1000, 590, 1.08], [tie - 0.4, 560, 660, 1.5], [LE(6) + 0.8, 540, 680, 1.62]]);
  const g = pr(t, ins - 0.15, ins + 0.5),
    turn = pr(t, takes, con - 0.1),
    kx = X.concert + 88,
    ky = mix(-300, 852, pr(t, takes - 0.75, takes, eio));
  const hands = popIn(t, ev - 0.1, 0.3) * (1 - pr(t, nx - 0.5, nx - 0.1)),
    clap = pr(t, tie + 0.1, tie + 0.3);
  // the one tag passes every ghost and ties itself to one
  const tx = kf(t, [[list, 1760], [nx - 0.1, X.nap + 50], [nx + 0.3, X.nap + 50], [nx + 0.75, X.bakery + 88], [her - 0.35, X.bakery + 88], [bd - 0.05, X.dinner + 230], [tie, X.dinner + 85]]),
    ty = kf(t, [[list, -300], [nx - 0.1, 560], [nx + 0.3, 600], [nx + 0.75, 690], [her - 0.35, 700], [bd - 0.05, 560], [tie, 800]]);
  const who = (k: keyof typeof X) => cl((tx - X[k]) / 300, -1, 1);
  return (
    <g>
      <Paint />
      <Room id="arches" v={v}>
        <Clouds t={t} y={420} n={3} c="#ffffff" o={0.5} v={26} />
        {t > con && <Rays x={X.concert} y={800} c="#fff3b0" o={0.6 * during(t, con, ins, 0.3)} n={16} r={900} a={t * 14} />}
        <Door t={t} x={X.nap} y={1035} s={0.82} kind="nap" ghost={g} shut={1} mood="calm" />
        <Door t={t} x={X.bakery} y={1040} s={1.14} kind="bakery" ghost={g} mood={t > nx ? (t > her - 0.3 ? 'calm' : 'happy2') : 'happy'} lx={t > list ? who('bakery') : -0.8} ly={t > nx ? -0.3 : 0} arms={t > tie ? 'down' : 'down'} to={t > tie ? 'clap' : 'up'} p={t > tie ? clap : hands} />
        <Door t={t} x={X.dinner} y={1040} s={1.14} kind="dinner" ghost={g} mood={t > tie ? 'shock' : 'happy'} lx={t > list ? who('dinner') : 0.8} ly={t > tie ? 0.7 : t > nx ? -0.3 : 0} to="up" p={hands} tag={t >= tie ? <PriceTag t={t} s={0.8} text={DINNER_TAG} /> : null} />
        <Door t={t} x={X.concert} y={1040} s={1.14} kind="concert" open={pr(t, con, con + 0.5, back) * 0.92} mood="happy" lx={0.4} to="up" p={during(t, con, ins + 0.6, 0.2)}>
          {inHall(t)}
        </Door>
        {t < con + 0.3 && (
          <g opacity={1 - pr(t, con, con + 0.3)}>
            <Glow x={kx} y={ky} r={150} c="#ffffff" o={0.9} />
            <Key t={t} x={kx} y={ky} s={0.62} a={-90 * turn} />
          </g>
        )}
        <Confetti t={t} a={con + 0.1} x={X.concert} y={560} n={26} v={900} />
        {t > list && t < tie && (
          <g>
            <path d={`M${tx} ${ty}Q${tx + 40} ${ty - 400} ${tx + 120} -200`} stroke="#c9473c" strokeWidth={7} fill="none" opacity={1 - pr(t, tie - 0.3, tie)} />
            <g transform={`translate(${tx} ${ty})`}>
              <PriceTag t={t} s={0.92} a={sn(t, 0.9) * 6} text={['?']} />
            </g>
          </g>
        )}
        {t > tie && <Sparks t={t * 1.6} n={7} x={X.dinner - 40} y={780} w={280} h={230} c="#ffffff" r={32} />}
      </Room>
      <Word t={t} a={nx - 0.15} b={LE(6) + 0.35} x={960} y={118} s={96} c="#7a3fc0">THE NEXT BEST THING</Word>
    </g>
  );
};

/* 7  That is the opportunity cost ... The price of the ticket is zero. The cost is one best friend, blowing out candles without her. */
const Slice: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
    <ellipse cy={4} rx={120} ry={18} fill="#fff" strokeWidth={6} />
    <path d="M-74 -8V-78L62 -58V2Q-10 12 -74 -8Z" fill="#fff1c9" strokeWidth={6} />
    <path d="M-74 -44L62 -28V-16L-74 -30Z" fill="#ff9fb0" strokeWidth={3} />
    <path d="M-78 -76Q-10 -112 66 -58Q56 -42 44 -56Q28 -40 14 -58Q-4 -46 -20 -64Q-40 -52 -56 -68Q-68 -58 -78 -76Z" fill="#fff" strokeWidth={5} />
    <circle cx={-20} cy={-94} r={13} fill="#ff5a6a" strokeWidth={4} />
    <path d="M-96 8L-30 -14L62 6L20 34L-60 32Z" fill={LILAC} strokeWidth={5} />
    <path d="M-60 32L-30 -14M20 34L24 -2" strokeWidth={3} opacity=".5" />
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const opp = wd(7, 'opportunity'),
    val = wd(7, 'value'),
    give = wd(7, 'give'),
    els = wd(7, 'else'),
    price = wd(7, 'price') - 0.15,
    zero = wd(7, 'zero'),
    cost = wd(7, 'cost', 2),
    fr = wd(7, 'best', 2),
    blow = wd(7, 'candles'),
    wo = wd(7, 'without'),
    her = wd(7, 'her');
  const gx = 1290;
  const v = fly(t, [[L(7) - 0.4, 980, 600, 1.02], [val - 0.15, 1000, 600, 1.1], [val + 0.35, 1370, 780, 1.64], [els - 0.1, 1380, 790, 1.7], [els + 0.5, 1180, 637, 1.22], [cost, 1185, 637, 1.23], [fr - 0.25, gx, 760, 1.5]]);
  const open = 0.36 * pr(t, cost - 0.05, cost + 0.35, back) + 0.6 * pr(t, fr - 0.45, fr);
  const gv = fly(t, [[fr - 0.2, 900, 650, 1.32], [blow, 900, 660, 1.4], [wo - 0.1, 1130, 670, 1.32], [LE(7) + 0.8, 1210, 680, 1.4]]);
  const out = (i: number) => (t > blow - 0.2 + (i / 17) * (wo + 0.4 - blow) ? 0.001 : 1);
  return (
    <g>
      <Paint />
      <Room id="hall" v={v}>
        <Glow x={760} y={700} r={560} c="#fff2b0" o={0.6} />
        <Who t={t} id="girlcheer" x={600} y={1070 - Math.abs(sn(t, 0.98)) * 40} k={0.62} mood="laugh" a={sn(t, 0.98) * 4} />
        <Over id="hall" d={STAGE} name="st7" />
        <Door t={t} x={gx} y={1052} s={1.24} kind="dinner" ghost={1} mood={t > cost ? 'worry' : 'happy'} lx={t > price ? -0.7 : -0.5} ly={t > val && t < price ? 0.6 : 0} arms="hold" to="down" p={pr(t, price, price + 0.3)} open={open} tag={<PriceTag t={t} s={1.02} text={DINNER_TAG} />}>
          <Pic id="garden_blur" x={-300} y={-400} w={640} />
          <Cake t={t} x={16} y={-96} s={0.4} />
        </Door>
        {t > val - 0.2 && t < price && <Sparks t={t * 1.5} n={8} x={gx - 40} y={800} w={330} h={260} c="#ffffff" r={24} />}
      </Room>
      <Beams t={t} o={t > val && t < els ? 0.4 : 0.9} />
      <Notes t={t} x={250} y={900} n={5} w={360} o={0.9} />
      <Word t={t} a={opp - 0.1} b={give} x={mix(1240, 960, pr(t, val - 0.15, val + 0.35, eio))} y={104} s={100} c="#7a3fc0">OPPORTUNITY COST</Word>
      <Word t={t} a={give} b={els} x={960} y={90} s={76} c="#7a3fc0">NEXT BEST THING, GIVEN UP</Word>
      {t > price && (
        <g transform={`translate(${mix(2400, 1610, popIn(t, price, 0.45))} 300) rotate(${4 + sn(t, 3.4)})`}>
          <Ticket t={t} x={0} y={0} s={1.18} />
          <g transform="translate(0 196)">
            <Word t={t} a={wd(7, 'price') + 0.1} x={0} y={0} s={80} c={INK}>{t > zero - 0.05 ? 'PRICE ₹0' : 'PRICE ...'}</Word>
          </g>
        </g>
      )}
      <Word t={t} a={cost - 0.1} x={1100} y={250} s={96} c="#c9372c">COST</Word>
      <Iris id="i7" x={1010} y={560} p={pr(t, fr - 0.3, fr + 0.3, ei)} c={LEMON}>
        <Room id="garden" v={gv}>
          <Who t={t} id="friendblow" x={760} y={1150} k={0.66} mood="blow" lx={0.5} a={2 + 4 * during(t, blow - 0.3, wo + 0.5, 0.3)} sway={0.6} />
          <Over id="garden" d={TABLE} name="tb7" />
          <Cake t={t} x={1010} y={950} s={0.86} lit={out} lean={t > blow - 0.3 && t < wo + 0.5 ? 26 : 0} />
          {t > blow - 0.3 && t < wo + 0.5 && (
            <g stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity=".9">
              {[0, 1, 2].map((i) => {
                const q = (t * 2.4 + i / 3) % 1;
                return <path key={i} d={`M${830 + q * 90} ${724 + i * 14 + q * 26}q16 -8 30 2`} />;
              })}
            </g>
          )}
          {/* the empty chair, with a slice put there for her */}
          <Glow x={1430} y={840} r={230} c="#fff6c8" o={0.8 * pr(t, wo - 0.2, wo + 0.3)} />
          <Slice t={t} x={1410} y={948} s={0.95} />
          <g opacity={pr(t, wo - 0.1, wo + 0.2)} stroke="#fff" strokeWidth={7} strokeDasharray="2 17" strokeLinecap="round" fill="#ffffff" fillOpacity={0.22 + 0.08 * sn(t, 1.4)}>
            <path d="M1300 860Q1296 700 1376 668Q1340 640 1346 580Q1352 506 1430 504Q1508 506 1514 580Q1520 640 1484 668Q1564 700 1560 860" />
          </g>
          {t > her - 0.3 && <Spark x={1430} y={470} r={26 * Math.abs(sn(t, 1.3))} c="#ffffff" />}
        </Room>
        <Motes t={t} n={24} c="#fff3c4" o={0.8} />
      </Iris>
    </g>
  );
};

/* 8  But be careful. The cost is not the dinner, plus the bakery, plus a nap ... You count the best one she gave up, and you count it once. */
const S8: React.FC<T> = ({t}) => {
  const din = wd(8, 'dinner'),
    bak = wd(8, 'bakery'),
    nap = wd(8, 'nap'),
    only = wd(8, 'only'),
    ev = wd(8, 'evening'),
    lose = wd(8, 'lose'),
    ev2 = wd(8, 'evening', 2),
    cnt = wd(8, 'count'),
    best = wd(8, 'best'),
    gave = wd(8, 'gave'),
    once = wd(8, 'once');
  const D = 520,
    B = 1130,
    N0 = 1560;
  const v = fly(t, [[L(8) - 0.4, 900, 600, 1.05], [din, 560, 690, 1.5], [bak - 0.3, 700, 680, 1.4], [bak + 0.2, B, 690, 1.5], [nap - 0.2, 1240, 670, 1.32], [only, 940, 600, 1.06], [ev + 0.4, 900, 560, 1.06], [lose, 860, 600, 1.12], [cnt, 760, 640, 1.2], [best + 0.3, 700, 700, 1.4], [gave + 0.3, 800, 660, 1.22], [once, 720, 720, 1.4], [LE(8) + 0.7, 760, 710, 1.36]]);
  const napx = kf(t, [[nap - 0.5, N0], [only + 1.2, 1480]], lin),
    show = popIn(t, ev - 0.7, 0.4),
    gl = pr(t, lose - 0.15, lose + 0.45, eio),
    tw = pr(t, lose + 0.45, ev2 + 0.1, eio),
    gone = pr(t, ev2 + 0.1, ev2 + 0.5);
  const kx = mix(900, D + 84, gl),
    ky = mix(360, 806, gl) + hop(gl, 90);
  const lift = pr(t, gave - 0.15, gave + 0.2),
    go = pr(t, gave + 0.25, once + 0.1, eio),
    ret = pr(t, once + 0.15, once + 0.75, eio);
  const no = during(t, bak + 0.35, nap + 0.2, 0.25);
  return (
    <g>
      <Paint />
      <Room id="arches" v={v}>
        <Clouds t={t} y={420} n={3} c="#ffffff" o={0.5} v={26} />
        <Door t={t} x={150} y={1000} s={0.8} kind="concert" open={0.85} mood="happy">
          {inHall(t)}
        </Door>
        {/* the two without a tag; later they stroll off into the landscape */}
        <g opacity={1 - pr(go, 0.75, 1)}>
          <Door t={t} x={mix(napx, 1560, go)} y={mix(1035, 900, go)} s={0.84 * mix(1, 0.4, go)} kind="nap" ghost={1} shut={1} mood="calm" hat={0} />
        </g>
        <g opacity={1 - pr(go, 0.8, 1) * (1 - ret)}>
          <Door
            t={t} x={mix(mix(B, 1330, go), 1240, ret)} y={mix(mix(1040, 900, go), 1040, ret)} s={1.14 * mix(mix(1, 0.4, go), 0.95, ret)} kind="bakery" ghost={1} seed={0.71}
            mood={ret > 0.3 ? 'happy2' : no > 0.5 ? 'shock' : t > only ? 'happy' : 'calm'} lx={ret > 0 ? -0.9 : t > ev - 0.6 && t < ev2 + 0.6 ? cl((kx - B) / 200, -1, 1) : 0.4} ly={t > bak - 0.1 && t < nap ? 0.8 : 0}
            arms={t > gave - 0.3 ? 'down' : 'down'} to={t > gave - 0.3 ? 'hat' : 'feel'} p={t > gave - 0.3 ? lift * (1 - pr(go, 0, 0.2)) : during(t, bak - 0.1, nap, 0.25)} hat={t < gave - 0.3 ? 1 : ret > 0.4 ? 1 : go > 0.15 ? 0 : 1 + lift} keyhole={0}
          />
        </g>
        {go > 0.15 && ret <= 0.4 && (
          <g transform={`translate(1235 ${mix(620, 1052, pr(go, 0.15, 0.5, ei))}) rotate(${-10 * pr(go, 0.15, 0.5)})`} {...line}>
            <path d="M-46 2V-44Q0 -58 46 -44V2Z" fill="#fff" strokeWidth={6} />
            <path d="M-46 -8Q0 4 46 -8V4H-46Z" fill={CORAL} strokeWidth={5} />
            <ellipse cy={5} rx={78} ry={13} fill="#fff" strokeWidth={6} />
          </g>
        )}
        {t > bak - 0.1 && t < nap && <Word t={t} a={bak + 0.35} b={nap - 0.05} x={B + 10} y={450} s={62} c="#6f6885">NO TAG</Word>}
        <Door t={t} x={D} y={1040} s={1.2} kind="dinner" ghost={1} mood={t > lose + 0.4 && t < cnt ? 'shock' : 'happy'} lx={t > ev - 0.6 && t < lose + 0.5 ? cl((kx - D) / 200, -1, 1) : 0.4} ly={t > best ? 0.4 : t > ev && t < lose + 0.4 ? -0.6 : 0} keyhole={during(t, lose, ev2 + 0.6, 0.25)} />
        {/* the tag is above everything, so that it can be read */}
        <g transform={`translate(${D + 84} ${804 + sn(t, 3.1, 0.45) * 9})`}>
          <Glow x={20} y={130} r={300} c="#fff3a0" o={Math.max(during(t, din - 0.1, bak - 0.2, 0.2), pr(t, best - 0.1, best + 0.2)) * 0.9} />
          <PriceTag t={t} s={0.95 + 0.14 * during(t, din - 0.1, din + 0.5, 0.2) + 0.2 * pr(t, best - 0.1, best + 0.3, back)} text={DINNER_TAG} />
          <g transform="translate(205 34)">
            <Stamp t={t} a={once - 0.1} x={0} y={0} s={56}>ONCE</Stamp>
          </g>
        </g>
        {t > best && <Sparks t={t * 1.5} n={8} x={D - 40} y={790} w={330} h={260} c="#ffffff" r={28} />}
        {show > 0 && gone < 1 && (
          <g opacity={1 - gone}>
            <Glow x={kx} y={ky + 50} r={240} c="#ffffff" o={0.85 * (1 - gl)} />
            <Key t={t} x={kx} y={ky - 40 * gone} s={mix(1.12, 0.62, gl) * show} ghost={1} a={-90 * tw + sn(t, 2.4) * 4 * (1 - gl)} />
          </g>
        )}
      </Room>
      <Word t={t} a={wd(8, 'one') - 0.1} b={lose + 0.2} x={960} y={118} s={96} c="#5b3fa0">ONLY ONE EVENING</Word>
      <Word t={t} a={best - 0.1} b={LE(8) + 0.5} x={960} y={118} s={96} c="#7a3fc0">{t > once - 0.1 ? 'COUNT THE BEST ONE, ONCE' : 'COUNT THE BEST ONE'}</Word>
    </g>
  );
};

/* 9  A small receipt comes out of the air. Concert. Price, zero. Cost, one birthday. It is the most honest receipt she has ever seen. */
const Slip: React.FC<{t: number; x: number; y: number; s?: number; a?: number; p?: number; w?: number}> = ({t, x, y, s = 1, a = 0, p = 1}) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.9, rnd(x)) * 3}) scale(${s})`} {...line}>
      <path d={`M-44 0H44V${120 * p}l-11 10l-11 -10l-11 10l-11 -10l-11 10l-11 -10l-11 10l-11 -10Z`} fill="url(#g-paper)" strokeWidth={5} />
      {p > 0.5 && <path d="M-28 34H4M16 34H28" stroke="#7a4fc0" strokeWidth={8} />}
      {p > 0.75 && <path d="M-28 62H0" stroke={INK} strokeWidth={8} />}
      {p > 0.95 && <path d="M-28 90H-8M4 90H28" stroke="#c9372c" strokeWidth={8} />}
    </g>
  );
const S9: React.FC<T> = ({t}) => {
  const rec = wd(9, 'receipt'),
    con = wd(9, 'Concert'),
    price = wd(9, 'Price'),
    zero = wd(9, 'zero'),
    cost = wd(9, 'Cost'),
    one = wd(9, 'one'),
    walk = wd(9, 'most') - 0.25,
    hon = wd(9, 'honest');
  const v = fly(t, [[L(9) - 0.4, 960, 560, 1.12], [con, 1000, 540, 1.2], [walk + 0.3, 1010, 560, 1.26]]);
  const shy = pr(t, hon + 0.35, hon + 1.3, eio);
  const step = Math.abs(Math.sin(t * 4.6));
  return (
    <g>
      <Paint />
      <Whip
        t={t} at={walk}
        a={
          <g>
            <Room id="hall" v={v}>
              <Who t={t} id="girlcheer" x={530} y={1240 - Math.abs(sn(t, 0.98)) * (t > con ? 6 : 30)} k={0.82} mood={t > one ? 'shock' : t > rec ? 'happy' : 'laugh'} lx={0.9} ly={t > con ? 0.2 : -0.1} />
            </Room>
            <Beams t={t} o={0.6} />
            <Glow x={1290} y={420} r={620} c="#ffffff" o={0.75 * pr(t, rec - 0.6, rec)} />
            <g transform={`translate(1290 150) scale(${popIn(t, wd(9, 'small') - 0.1, 0.4)})`}>
              <Receipt t={t} x={0} y={0} s={1.32} w={700} slot={1} face={t > one ? 'worry' : 'happy'} lx={-0.8} rows={[['Concert', undefined, con], ['PRICE', t > zero - 0.05 ? '₹0' : '', price], ['COST', t > one - 0.05 ? 'one birthday' : '', cost]]} />
            </g>
            {t > one && <Sparks t={t * 1.4} n={7} x={900} y={560} w={800} h={300} c="#ffffff" r={30} />}
          </g>
        }
        b={
          <g>
            <Roll id="avenue" x={700 + (t - walk) * 150} v={fly(t, [[walk, 960, 700, 1.4], [LE(9) + 0.7, 960, 690, 1.48]])} d={1} />
            <Door t={t} x={330 - (t - walk) * 40} y={960} s={0.86} kind="bakery" ghost={1} mood="happy" lx={0.8} hat={1} />
            <Door t={t} x={130 - (t - walk) * 36} y={945} s={0.62} kind="nap" ghost={1} shut={1} mood="calm" />
            <Who
              t={t} id="girlread" x={930} y={1330 - step * 16} k={1.0} mood={t > hon ? 'happy' : 'calm'} lx={0.4} ly={0.75} a={sn(t, 1.37) * 0.8}
              under={<Receipt t={t} x={566} y={76} s={0.6} a={4} w={540} rows={[['Concert'], ['PRICE', '₹0'], ['COST', '1 birthday'], ['']]} />}
              over={
                <g>
                  <clipPath id="pk">
                    <path d="M96 300H330V652H96Z" />
                  </clipPath>
                  <g clipPath="url(#pk)" transform="translate(0 0)">
                    {[0, 1, 2].map((i) => (
                      <g key={i} transform={`translate(${142 + i * 60} ${mix(560, 760, pr(shy, i * 0.22, 0.56 + i * 0.22)) - (i % 2) * 22 + sn(t, 1.2, i / 3) * 4}) rotate(${(i - 1) * 10}) scale(1.5)`} {...line}>
                        <path d="M-30 130V-34l10 -9l10 9l10 -9l10 9l10 -9l10 9V130Z" fill="#fff" strokeWidth={4.5} />
                        <circle cx={-8} cy={-4} r={4.4} fill={INK} stroke="none" />
                        <circle cx={14} cy={-4} r={4.4} fill={INK} stroke="none" />
                        <path d="M-5 12Q3 6 11 12" strokeWidth={4} fill="none" />
                      </g>
                    ))}
                  </g>
                  <path d="M112 652Q196 670 292 650L286 716Q200 730 122 716Z" fill="#fff" stroke="#c9c3dc" strokeWidth={5} strokeLinejoin="round" />
                </g>
              }
            />
            <Motes t={t} n={24} c="#fff3c4" o={0.8} vx={-60} />
          </g>
        }
      />
    </g>
  );
};

/* 10  And once you have seen that receipt, you see it everywhere. Her aunt has one oven ... Three hundred buns for a hospital, or one wedding cake, eight floors high? What to produce? */
const OVEN = 'M-96 440H200V480Q290 500 330 560L352 760L346 838H-96Z';
const Dog: React.FC<T & {x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
    <ellipse cy={2} rx={120} ry={11} fill="#4a3a78" opacity=".2" stroke="none" />
    <path d={`M-92 -84Q${-140 + sn(t, 0.3) * 16} -130 ${-128 + sn(t, 0.3) * 22} -156`} strokeWidth={17} fill="none" stroke="#c98a4e" />
    <path d="M-86 0V-60M-52 0V-60M36 0V-60M66 0V-60" strokeWidth={24} />
    <path d="M-86 0V-60M-52 0V-60M36 0V-60M66 0V-60" strokeWidth={13} stroke="#e0a566" />
    <path d="M-104 -72Q-104 -118 -50 -118H50Q92 -118 92 -78Q92 -44 40 -44H-60Q-104 -44 -104 -72Z" fill="#e0a566" strokeWidth={6} />
    <path d="M44 -112Q40 -196 100 -196Q160 -196 166 -150Q168 -112 118 -106Q80 -92 44 -112Z" fill="#e0a566" strokeWidth={6} />
    <path d="M62 -186Q28 -184 36 -126Q62 -118 76 -158Z" fill="#a8652a" strokeWidth={6} />
    <circle cx={112} cy={-160} r={6} fill={INK} stroke="none" />
    <ellipse cx={166} cy={-150} rx={10} ry={8} fill={INK} stroke="none" />
    <path d="M118 -124Q140 -112 160 -124" fill="none" strokeWidth={5} />
    <path d="M56 -108L84 -98" stroke="#c9473c" strokeWidth={12} />
  </g>
);
const S10: React.FC<T> = ({t}) => {
  const once = wd(10, 'once'),
    see = wd(10, 'see'),
    all = wd(10, 'everywhere'),
    aunt = wd(10, 'aunt') - 0.2,
    ov = wd(10, 'oven'),
    ev = wd(10, 'evening'),
    bun = wd(10, 'buns'),
    hos = wd(10, 'hospital'),
    wed = wd(10, 'wedding'),
    cake = wd(10, 'cake'),
    fl = wd(10, 'floors'),
    high = wd(10, 'high'),
    q = wd(10, 'question'),
    what = wd(10, 'What');
  const cx = kf(t, [[L(10) - 0.4, 420], [aunt + 0.2, 900]], lin),
    v = fly(t, [[L(10) - 0.4, 700, 700, 1.42], [see, 860, 650, 1.24], [aunt, 1010, 610, 1.1]]);
  const jump = Math.abs(Math.sin(((t - ov) / 0.4) * Math.PI)) * 34 * during(t, ov - 0.05, ov + 0.8, 0.05);
  const bv = fly(t, [[aunt - 0.2, 760, 640, 1.2], [ov - 0.1, 690, 640, 1.36], [ov + 0.7, 690, 640, 1.38], [wd(10, 'too'), 760, 620, 1.12], [bun, 900, 600, 1.18], [wed, 1000, 590, 1.16], [high - 0.15, 1080, 440, 1.3], [high + 0.7, 1190, 300, 1.8], [wd(10, 'first'), 1190, 330, 1.75], [q + 0.3, 960, 560, 1.02], [LE(10) + 0.7, 960, 560, 1.06]]);
  const ax = 960,
    ay = 1140,
    k = 0.66,
    [lx, ly] = at('auntweigh', ax, ay, k, 62, 262),
    [rx, ry] = at('auntweigh', ax, ay, k, 782, 262);
  const grown = 8 * pr(t, cake - 0.1, fl + 0.5, lin),
    wob = sn(t, 1.7) * 1.4;
  const heavy = pr(t, bun - 0.1, bun + 0.8);
  return (
    <g>
      <Paint />
      <Whip
        t={t} at={aunt}
        a={
          <Room id="avenue" v={v}>
            <Slip t={t} x={210} y={392} s={0.8} p={pr(t, see + 0.1, see + 0.5, eo)} />
            <Slip t={t} x={1640} y={432} s={0.7} p={pr(t, all - 0.25, all + 0.15, eo)} />
            <Slip t={t} x={600} y={500} s={0.7} p={pr(t, all - 0.05, all + 0.35, eo)} />
            <Slip t={t} x={1700} y={660} s={0.66} p={pr(t, all + 0.1, all + 0.5, eo)} />
            <Door t={t} x={1190 + (t - once) * 12} y={962} s={0.56} kind="bakery" ghost={1} mood="happy" hat={1} />
            <Door t={t} x={1070 + (t - once) * 12} y={957} s={0.42} kind="nap" ghost={1} shut={1} mood="calm" />
            {/* a letter box */}
            <g transform="translate(560 1010)" {...line}>
              <path d="M-52 0V-190Q-52 -232 0 -232Q52 -232 52 -190V0Z" fill="#ff7f6e" strokeWidth={7} />
              <path d="M-62 0H62V-22H-62Z" fill="#dc6257" strokeWidth={6} />
              <rect x={-34} y={-184} width={68} height={16} rx={8} fill={INK} stroke="none" />
              <path d="M-36 -198Q-32 -216 0 -216" stroke="#fff" strokeWidth={7} fill="none" />
              <Slip t={t} x={0} y={-178} s={0.68} p={pr(t, see - 0.25, see + 0.25, eo)} />
            </g>
            {/* a dog with two sticks and one mouth */}
            <Dog t={t} x={1530} y={1008} s={1.05} />
            <g {...line} stroke="#5d3a1c" transform="translate(110 0)">
              <path d="M1560 890L1650 866" strokeWidth={17} />
              <path d={`M1560 ${1004}L1660 1012M1620 1008l14 -22`} strokeWidth={17} />
              <path d="M1560 890L1650 866M1560 1004L1660 1012" stroke="#b98056" strokeWidth={8} />
            </g>
            <Slip t={t} x={1500} y={908} s={0.62} p={pr(t, all + 0.2, all + 0.6, eo)} />
            <Car t={t} x={cx} y={1072} s={1.1} taxi go={1} mood="happy" lx={0.7} inside={<g><Slip t={t} x={112} y={-262} s={0.62} a={8} /><Who t={t} id="girlread" x={62} y={172} k={0.38} mood={t > see ? 'shock' : 'calm'} lx={t > see ? 0.9 : 0.4} ly={t > see ? -0.4 : 0.7} /></g>} />
          </Room>
        }
        b={
          <g>
            <Room id="bakery" v={bv}>
              {/* the oven sits up when it is mentioned */}
              <g transform={`translate(0 838) scale(1 ${1 + jump / 420}) translate(0 -838)`}>
                <Over id="bakery" d={OVEN} name="ov10" />
              </g>
              <g transform={`translate(150 ${668 - jump * 0.4})`} opacity={pr(t, ov - 0.5, ov - 0.2)} {...line}>
                {[-46, 40].map((x) => (
                  <g key={x}>
                    <ellipse cx={x} rx={17} ry={22 * (t % 2.7 < 0.12 ? 0.1 : 1)} fill="#fff" strokeWidth={5} />
                    <circle cx={x + 5} cy={-2} r={8.5} fill={INK} stroke="none" />
                    <path d={`M${x - 20} ${-40 - jump * 0.3}q20 -14 40 0`} fill="none" strokeWidth={7} />
                  </g>
                ))}
                <path d="M-24 40Q-2 62 22 40" fill="none" strokeWidth={8} />
              </g>
              {t > wd(10, 'one') + 0.5 && t < bun && (
                <g transform={`scale(${1})`}>
                  <Clock t={t} x={650} y={350} s={0.95 * popIn(t, ev - 0.35) * (1 - pr(t, bun - 0.35, bun - 0.05))} h={18} arc={pr(t, ev, ev + 0.6)} mood="calm" />
                </g>
              )}
              <Who t={t} id="auntweigh" x={ax} y={ay} k={k} mood={t > what ? 'think' : t > high - 0.2 ? 'shock' : t > ov ? 'happy' : 'calm'} lx={t < bun ? -0.8 : t < wed ? -0.8 : t < q ? 0.8 : sn(t, 1.9) * 0.8} ly={t > cake && t < q ? -0.7 : 0} a={-1.6 * heavy + 2.6 * pr(t, cake, fl)} sway={0} />
              <g transform={`rotate(${wob * 0.4} ${lx} ${ly})`}>
                <Buns x={lx} y={ly + 6} s={0.62} rows={6} p={pr(t, wd(10, 'hundred') - 0.2, bun + 0.5, lin)} />
              </g>
              <g transform={`rotate(${wob} ${rx} ${ry})`}>
                {t > cake - 0.1 && <Tower t={t} x={rx} y={ry + 8} s={0.6} grown={grown} lift={0.06 + 0.86 * pr(t, high - 0.2, q + 0.6, lin)} mood="happy" />}
              </g>
              <Over id="bakery" d={COUNTER} name="ct10" />
              <Tent t={t} a={hos - 0.15} b={what - 0.1} x={lx + 10} c="#5a9fd2">HOSPITAL</Tent>
              <Tent t={t} a={wed - 0.15} b={what - 0.1} x={rx} c="#d9568c">WEDDING</Tent>
              <Motes t={t} n={24} c="#ffffff" o={0.8} vy={-20} />
            </Room>
            <Word t={t} a={what - 0.15} x={960} y={985} s={104} c="#c9473c">WHAT TO PRODUCE?</Word>
          </g>
        }
      />
    </g>
  );
};
/** a folded card on the counter */
const Tent: React.FC<{t: number; a: number; b: number; x: number; c: string; children: string}> = ({t, a, b, x, c, children}) => {
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b, ei)),
    w = children.length * 33 + 60;
  return p <= 0 ? null : (
    <g transform={`translate(${x} 968) scale(${p})`} {...line}>
      <path d={`M${-w / 2 + 14} -86H${w / 2 - 14}L${w / 2} 0H${-w / 2}Z`} fill="#fff" strokeWidth={6} />
      <path d={`M${-w / 2 + 14} -86H${w / 2 - 14}L${w / 2 - 11} -70H${-w / 2 + 11}Z`} fill={c} strokeWidth={5} />
      <Txt x={0} y={-20} s={43} c={c}>
        {children}
      </Txt>
    </g>
  );
};

/* 11  With six helpers, or with two helpers and a very expensive mixer? How to produce? And who will eat it: the patients, or the wedding guests? For whom to produce? */
const Doorway: React.FC<T & {x: number; y: number; s?: number; c: string; open: number; children?: any; top?: any}> = ({t, x, y, s = 1, c, open, children, top}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
    <ellipse cy={4} rx={190} ry={18} fill="#4a3a78" opacity=".2" stroke="none" />
    <path d="M-170 0V-420Q-170 -560 0 -560Q170 -560 170 -420V0Z" fill={c} strokeWidth={9} />
    <path d="M-132 0V-416Q-132 -522 0 -522Q132 -522 132 -416V0Z" fill="url(#g-light)" strokeWidth={7} />
    <g transform={`translate(-132 0) scale(${mix(1, 0.3, open)} 1) skewY(${-open * 7})`}>
      <path d="M0 0V-416Q0 -522 132 -522Q264 -522 264 -416V0Z" fill="#fffdf8" strokeWidth={7} />
      <path d="M40 -40V-230H224V-40ZM40 -270V-406Q46 -476 132 -478Q218 -476 224 -406V-270Z" fill={c} fillOpacity=".28" strokeWidth={5} />
      <circle cx={232} cy={-250} r={12} fill="url(#g-brass)" strokeWidth={5} />
    </g>
    {top}
    {children}
  </g>
);
/** an arm that reaches out of a door: skin, sleeve and what it holds */
const Arm: React.FC<{x: number; y: number; len: number; skin: string; sleeve: string; band?: string; glove?: boolean; children?: any}> = ({x, y, len, skin, sleeve, band, glove, children}) => (
  <g transform={`translate(${x} ${y})`} {...line}>
    <path d={`M${-len} -24H-66V24H${-len}Z`} fill={sleeve} strokeWidth={6} />
    <path d="M-70 -17H-6V17H-70Z" fill={glove ? '#fff' : skin} strokeWidth={5} />
    {band && <rect x={-52} y={-19} width={20} height={38} rx={5} fill={band} strokeWidth={4} />}
    {glove && <path d="M-66 -20q8 8 0 13q8 7 0 13q8 7 0 13" fill="none" strokeWidth={4} />}
    {children}
    <path d="M-10 -20Q30 -26 40 -8Q46 16 20 22Q-6 24 -10 18Z" fill={glove ? '#fff' : skin} strokeWidth={5} />
    <path d="M14 -20Q26 -4 14 8M28 -16Q38 -2 28 12" fill="none" strokeWidth={4} />
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const six = wd(11, 'six'),
    two = wd(11, 'two'),
    mx = wd(11, 'mixer'),
    how = wd(11, 'How'),
    who = wd(11, 'who') - 0.35,
    pat = wd(11, 'patients'),
    gue = wd(11, 'guests'),
    wed = wd(11, 'wedding'),
    third = wd(11, 'third'),
    whom = wd(11, 'whom');
  const v = fly(t, [[L(11) - 0.4, 900, 640, 1.2], [six + 0.6, 960, 660, 1.16], [two + 0.4, 980, 680, 1.26], [mx, 1050, 680, 1.22], [how, 960, 600, 1.04], [who, 960, 600, 1.08]]);
  const roll = pr(t, wd(11, 'expensive') - 0.2, mx + 0.35, eo),
    on = pr(t, mx + 0.4, mx + 0.8);
  const av = fly(t, [[who - 0.1, 960, 620, 1.16], [pat - 0.1, 560, 660, 1.4], [pat + 0.55, 560, 660, 1.42], [gue + 0.1, 1360, 660, 1.42], [third - 0.1, 1360, 660, 1.44], [whom - 0.1, 960, 590, 1.04], [LE(11) + 1, 960, 590, 1.08]]);
  const out1 = pr(t, pat - 0.35, pat + 0.1, back),
    out2 = pr(t, wed - 0.35, wed + 0.15, back);
  return (
    <g>
      <Paint />
      <Whip
        t={t} at={who}
        a={
          <g>
            <Room id="bakery" v={v}>
              <Who t={t} id="auntbusy" x={890} y={1140} k={0.66} mood={t > mx ? 'happy' : 'think'} lx={-0.8} ly={0.3} />
              {[...Array(6)].map((_, i) => {
                const a = six - 0.35 + i * 0.09,
                  stay = i === 1 || i === 2,
                  up = popIn(t, a, 0.35) * (stay ? 1 : 1 - pr(t, two - 0.2 + i * 0.05, two + 0.15 + i * 0.05, ei));
                return up <= 0.01 ? null : <Hat key={i} t={t} x={260 + i * 215} y={mix(1200, 935, up)} s={1.12} seed={0} knead={1} glove={0} />;
              })}
              <Over id="bakery" d={COUNTER} name="ct11" />
              {/* dough and gloves on the counter, all in time */}
              {[...Array(6)].map((_, i) => {
                const stay = i === 1 || i === 2,
                  up = popIn(t, six - 0.3 + i * 0.09, 0.35) * (stay ? 1 : 1 - pr(t, two - 0.2 + i * 0.05, two + 0.1 + i * 0.05)),
                  x = 260 + i * 215,
                  b = Math.sin(t * 6);
                return up <= 0.01 ? null : (
                  <g key={i} opacity={cl(up)} {...line}>
                    {[-1, 1].map((d) => (
                      <g key={d}>
                        <path d={`M${x + d * 104} 934L${x + d * 72} ${976 + Math.max(0, d * b) * -26}`} strokeWidth={46} />
                        <path d={`M${x + d * 104} 934L${x + d * 72} ${976 + Math.max(0, d * b) * -26}`} stroke="#fff" strokeWidth={34} />
                      </g>
                    ))}
                    <ellipse cx={x} cy={1006} rx={72 + b * 9} ry={25 - b * 5} fill="#fff1cf" strokeWidth={6} />
                    {[-1, 1].map((d) => (
                      <g key={d} transform={`translate(${x + d * 58} ${984 + Math.max(0, d * b) * -26}) scale(${-d} 1)`}>
                        <path d="M-24 14Q-32 -20 0 -22Q30 -20 24 14Z" fill="#fff" strokeWidth={6} />
                        <path d="M-7 -8v16M7 -8v16" strokeWidth={4} />
                      </g>
                    ))}
                  </g>
                );
              })}
              {roll > 0.01 && (
                <g>
                  <path d={`M${mix(2050, 900, cl(roll * 1.2))} 1052H2050V1000H${mix(2050, 940, cl(roll * 1.2))}Z`} fill="#e0564a" {...line} strokeWidth={7} />
                  <path d={`M${mix(2050, 930, cl(roll * 1.2))} 1041H2050M${mix(2050, 956, cl(roll * 1.2))} 1011H2050`} stroke="#ffd84a" strokeWidth={5} />
                  <Mixer t={t} x={mix(2250, 1200, roll)} y={1026} s={0.98} on={on} mood={t > how ? 'happy2' : 'sly'} />
                  {t > mx && <Sparks t={t * 1.4} n={6} x={1010} y={620} w={420} h={300} c="#ffffff" r={36} />}
                </g>
              )}
              <Motes t={t} n={24} c="#ffffff" o={0.8} vy={-20} />
            </Room>
            <Word t={t} a={how - 0.15} b={who + 0.2} x={960} y={130} s={104} c="#c9473c">HOW TO PRODUCE?</Word>
          </g>
        }
        b={
          <g>
            <Room id="arches" v={av}>
              <Clouds t={t} y={420} n={3} c="#ffffff" o={0.5} v={26} />
              <Doorway t={t} x={390} y={1030} s={1.02} c="#a9d8f2" open={out1}>
                <clipPath id="dw1"><rect x={-128} y={-560} width={700} height={620} /></clipPath>
                <g clipPath="url(#dw1)"><g transform={`translate(${mix(-440, 0, out1)} 0)`}>
                  <Arm x={150} y={-250 + sn(t, 1.4) * 6} len={300} skin="#c98a5e" sleeve="#dff1fb" band="#8ecff4" />
                  <Arm x={170} y={-160 + sn(t, 1.4) * 6} len={320} skin="#a86a45" sleeve="#dff1fb" band="#ff9fb0" />
                  <g transform={`translate(218 ${-208 + sn(t, 1.4) * 6})`} {...line}>
                    <path d="M-60 -52L70 -70V26L-60 60Z" fill="#fff" strokeWidth={7} />
                    <path d="M-42 -36L52 -50V14L-42 40Z" fill="#dff1fb" strokeWidth={4} />
                  </g>
                </g></g>
              </Doorway>
              <g transform="translate(3060 0) scale(-1 1)">
                <Doorway
                  t={t} x={1530} y={1030} s={1.02} c="#f7b3cc" open={out2}
                  top={
                    <g transform="translate(0 -556)" {...line}>
                      <path d="M0 0Q-84 -66 -92 -4Q-84 48 0 0Q84 -66 92 -4Q84 48 0 0Z" fill="#ff7fa8" strokeWidth={7} />
                      <path d="M-8 8L-46 90L-26 84L-14 100L4 12L20 100L32 84L52 90L10 8Z" fill="#ff7fa8" strokeWidth={6} />
                      <circle r={17} fill="#ffb3cc" strokeWidth={6} />
                    </g>
                  }
                >
                  <clipPath id="dw2"><rect x={-128} y={-560} width={700} height={620} /></clipPath>
                  <g clipPath="url(#dw2)"><g transform={`translate(${mix(-440, 0, out2)} 0)`}>
                    {[-290, -200, -110].map((y, i) => (
                      <Arm key={y} x={130 + (i % 2) * 40} y={y + sn(t, 0.8, i / 3) * 9} len={300} skin="#fff" sleeve={['#cbb0f2', '#ffd84a', '#8fd6c0'][i]} glove>
                        <g transform={`rotate(${sn(t, 0.8, i / 3) * 6})`}>
                          <path d="M14 16V-62M2 -62V-88M14 -62V-92M26 -62V-88M2 -64Q14 -48 26 -64" fill="none" strokeWidth={13} />
                          <path d="M14 16V-62M2 -62V-88M14 -62V-92M26 -62V-88M2 -64Q14 -48 26 -64" fill="none" stroke="#dfe5ee" strokeWidth={6} />
                        </g>
                      </Arm>
                    ))}
                  </g></g>
                </Doorway>
              </g>
              {/* what the oven can make, between the two */}
              <g transform="translate(960 1040)" {...line}>
                <ellipse cy={6} rx={270} ry={20} fill="#4a3a78" opacity=".2" stroke="none" />
                <path d="M-250 -170H250V-140H-250Z" fill="#fff" strokeWidth={7} />
                <path d="M-214 -140V-20M214 -140V-20" strokeWidth={12} />
                <path d="M-222 -72H222" strokeWidth={9} />
                <circle cx={-214} r={18} fill="#8792a8" strokeWidth={6} />
                <circle cx={214} r={18} fill="#8792a8" strokeWidth={6} />
              </g>
              <Buns x={830} y={870} s={0.56} rows={6} />
              <Tower t={t} x={1080} y={868} s={0.52} grown={8} lift={0.5 + 0.45 * sn(t, 7)} mood={t > gue ? 'happy2' : 'calm'} />
              {t > third + 0.6 && [-1, 1].map((d) => (
                <g key={d} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${d * 10 * sn(t, 0.9)} 0)`}>
                  <path d={`M${960 + d * 60} 372q${d * 90} -60 ${d * 210} 40l${d * 6} -44m${d * -6} 44l${d * -46} -4`} stroke="#fff" strokeWidth={34} />
                  <path d={`M${960 + d * 60} 372q${d * 90} -60 ${d * 210} 40l${d * 6} -44m${d * -6} 44l${d * -46} -4`} stroke="#c9473c" strokeWidth={17} />
                </g>
              ))}
            </Room>
            <Tent2 t={t} a={pat - 0.05} b={gue - 0.2} x={1260} y={150}>PATIENTS</Tent2>
            <Tent2 t={t} a={gue - 0.1} b={third + 0.35} x={600} y={150}>GUESTS</Tent2>
            <Word t={t} a={wd(11, 'For') - 0.1} x={960} y={130} s={104} c="#c9473c">FOR WHOM TO PRODUCE?</Word>
          </g>
        }
      />
    </g>
  );
};
const Tent2: React.FC<{t: number; a: number; b: number; x: number; y: number; children: string}> = ({t, a, b, x, y, children}) => (
  <Word t={t} a={a} b={b} x={x} y={y} s={84} c={children === 'PATIENTS' ? '#3f7fb5' : '#c9477c'}>
    {children}
  </Word>
);

/* 12  Every business and every country must answer those three questions ... The land that becomes a car park is not a playground any more. That is called a trade-off. */
const Kite: React.FC<{t: number; x: number; y: number; s: number; c: string; to: [number, number]; seed: number; children: string}> = ({t, x, y, s, c, to, seed, children}) => {
  if (s <= 0.01) return null;
  const X = x + sn(t, 3.7, seed) * 22,
    Y = y + sn(t, 2.9, seed) * 18;
  return (
    <g {...line}>
      <path d={`M${X} ${Y + 170 * s}Q${mix(X, to[0], 0.3) + 60} ${mix(Y, to[1], 0.75)} ${to[0]} ${to[1]}`} fill="none" stroke="#fff" strokeWidth={6} />
      <g transform={`translate(${X} ${Y}) rotate(${sn(t, 3.1, seed) * 5}) scale(${s})`}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${sn(t, 1.2, seed - i * 0.14) * 20} ${206 + i * 42}l-24 -13v26l48 -26v26z`} fill={i % 2 ? '#fff' : c} strokeWidth={5} />
        ))}
        <path d="M0 -170L230 0L0 180L-230 0Z" fill={c} strokeWidth={9} />
        <path d="M0 -170V180M-230 0H230" strokeWidth={5} opacity=".35" />
        <path d="M-30 -132L-186 -12" stroke="#fff" strokeWidth={12} opacity=".6" />
        {children.split('|').map((q, i, z) => (
          <Txt key={q} x={0} y={(z.length > 1 ? -4 : 30) + i * 68} s={z.length > 1 ? 66 : 80} c={INK}>
            {q}
          </Txt>
        ))}
      </g>
    </g>
  );
};
const PALE = {stroke: '#7d72b8', strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
const Swing: React.FC<T & {tag?: any}> = ({t, tag}) => {
  const g = sn(t, 2.2) * 20;
  return (
    <g {...PALE} fill="#fff" fillOpacity={0.85}>
      <path d="M-190 0L-130 -360M-70 0L-130 -360M190 0L130 -360M70 0L130 -360" strokeWidth={26} />
      <path d="M-190 0L-130 -360M-70 0L-130 -360M190 0L130 -360M70 0L130 -360" stroke="#fff" strokeWidth={13} />
      <path d="M-160 -360H160" strokeWidth={30} />
      <path d="M-160 -360H160" stroke="#fff" strokeWidth={16} />
      <g transform={`translate(0 -360) rotate(${g})`}>
        <path d="M-46 0V250M46 0V250" strokeWidth={8} fill="none" />
        <rect x={-64} y={244} width={128} height={24} rx={10} strokeWidth={8} />
        {tag && <g transform="translate(46 150)" fillOpacity={1}>{tag}</g>}
      </g>
    </g>
  );
};
const Slide: React.FC = () => (
  <g {...PALE} fill="#fff" fillOpacity={0.85}>
    <path d="M150 0V-300M210 0V-300" strokeWidth={15} fill="none" />
    {[1, 2, 3, 4, 5].map((i) => <path key={i} d={`M150 ${-i * 50}H210`} strokeWidth={10} />)}
    <path d="M130 -300H226V-280H130Z" strokeWidth={8} />
    <path d="M140 -300Q-20 -260 -80 -80Q-104 -24 -190 -22V-52Q-130 -54 -110 -100Q-50 -300 140 -340Z" strokeWidth={9} />
    <path d="M140 -340V-390H222V-300" strokeWidth={10} fill="none" />
  </g>
);
const S12: React.FC<T> = ({t}) => {
  const cou = wd(12, 'country') - 0.3,
    three = wd(12, 'three') - 0.15,
    pri = wd(12, 'prints'),
    land = wd(12, 'land') - 0.3,
    car = wd(12, 'car') - 0.15,
    park = wd(12, 'park'),
    play = wd(12, 'playground') - 0.45,
    tr = wd(12, 'called') - 0.35,
    off = wd(12, 'trade-off');
  const [lx, ly] = at('auntweigh', 960, 1140, 0.66, 62, 262),
    [rx, ry] = at('auntweigh', 960, 1140, 0.66, 782, 262),
    gh = pr(t, L(12), L(12) + 0.5);
  const v = fly(t, [[cou - 0.1, 760, 700, 1.7], [three - 0.1, 940, 560, 1.12], [pri - 0.2, 960, 560, 1.05], [land, 960, 560, 1.12]]);
  const pave = pr(t, car - 0.2, park + 0.35, eio),
    px = mix(-140, 2080, pave),
    up = pr(t, play, play + 0.9, eo);
  const pv = fly(t, [[land - 0.1, 960, 700, 1.42], [car, 960, 640, 1.08], [play + 0.5, 960, 610, 1.1], [play + 1.6, 900, 630, 1.24], [tr, 900, 640, 1.26]]);
  const sv = fly(t, [[tr - 0.1, 960, 760, 1.3], [off, 960, 740, 1.42], [LE(12) + 0.7, 960, 740, 1.5]]);
  const tip = mix(-12, 13, pr(t, off - 0.25, off + 0.25, back)) + sn(t, 1.9) * 1.2;
  const bits = (
    <g>
      <path d={`M-140 1140L-140 842Q900 812 ${px} 838L${px - 40} 1140Z`} fill="#c9cddb" {...line} strokeWidth={6} />
      <path d={`M-140 1140L-140 860Q900 830 ${px - 30} 856L${px - 60} 1140Z`} fill="#d9dce7" />
      {[240, 620, 1000, 1380, 1760].map((x) => (x < px - 60 ? <path key={x} d={`M${x + 40} 850L${x} 1090`} stroke="#fff" strokeWidth={14} strokeLinecap="round" /> : null))}
    </g>
  );
  return (
    <g>
      <Paint />
      {t < cou + 0.6 && (
        <Room id="bakery" v={fly(t, [[L(12) - 0.4, 1010, 500, 1.1], [cou + 0.3, 1060, 440, 1.2]])}>
          <Who t={t} id="auntweigh" x={960} y={1140} k={0.66} mood={t > L(12) + 0.4 ? 'happy' : 'think'} lx={t > L(12) + 0.3 ? -0.8 : 0.8} ly={-0.1} sway={0} />
          <Buns x={lx} y={ly + 6} s={0.62} rows={6} />
          <Tower t={t} x={rx + 60 * gh} y={ry + 8 - 40 * gh} s={0.6} grown={8} ghost={gh} mood="calm" squash={1 - 0.12 * pr(t, L(12) + 0.3, L(12) + 0.6)} tag={gh > 0.5 ? <PriceTag t={t} s={1.15} text={['ONE', 'CAKE']} /> : null} />
          <Over id="bakery" d={COUNTER} name="ct12" />
          <Motes t={t} n={20} c="#ffffff" o={0.8} vy={-20} />
        </Room>
      )}
      <Iris id="i12" x={960} y={620} p={t < land + 0.6 ? pr(t, cou - 0.1, cou + 0.5, ei) : 0} c="#fff">
        <Room id="overview" v={v}>
          <Clouds t={t * 3} y={150} n={5} c="#ffffff" o={0.75} s={0.9} />
          {[...Array(16)].map((_, i) => (
            <Glow key={i} x={[250, 470, 700, 620, 330, 830, 1010, 1130, 130, 560, 900, 760, 1240, 1000, 1790, 420][i]} y={[790, 690, 700, 560, 560, 690, 660, 630, 860, 640, 600, 480, 610, 560, 560, 830][i]} r={50} c="#fff3a0" o={popIn(t, cou + 0.15 + i * 0.05) * (0.6 + 0.3 * sn(t, 1.5, rnd(i)))} />
          ))}
          {[[1788, 440], [560, 490], [300, 560], [760, 640], [1010, 600], [1245, 560], [150, 760], [905, 520]].map(([x, y], i) => {
            const q = ((t - pri + 0.7) * 0.42 - i * 0.11) % 1.0;
            return t < pri - 0.7 + i * 0.26 || q < 0 ? null : <Slip key={i} t={t} x={x + sn(q, 0.7, rnd(i)) * 26} y={y - 80 - q * 300} s={0.62 + 0.45 * q} p={cl(q * 7)} a={sn(q, 0.8, rnd(i * 3)) * 14} />;
          })}
          <Kite t={t} x={390} y={260} s={0.82 * popIn(t, three, 0.5)} c={CORAL} to={[430, 700]} seed={0.1}>WHAT?</Kite>
          <Kite t={t} x={960} y={230} s={0.82 * popIn(t, wd(12, 'questions') - 0.1, 0.5)} c={LEMON} to={[900, 620]} seed={0.5}>HOW?</Kite>
          <Kite t={t} x={1500} y={270} s={0.82 * popIn(t, wd(12, 'questions') + 0.2, 0.5)} c={SKYB} to={[1330, 620]} seed={0.8}>FOR|WHOM?</Kite>
        </Room>
      </Iris>
      {t > land - 0.25 && t < tr + 0.3 && (
        <g transform={`translate(${(1 - pr(t, land - 0.22, land + 0.22, eio)) * 1920} 0)`}>
          <Room id="plot" v={pv}>
            {[0, 1, 2].map((i) => {
              const f = Math.abs(Math.sin(t * 13 + i));
              return (
                <g key={i} transform={`translate(${700 + i * 260 + sn(t, 2.3, i / 3) * 80} ${800 + sn(t, 1.6, i / 3) * 50 - pave * 260}) rotate(${sn(t, 1.2, i / 3) * 18})`} {...line} strokeWidth={4} opacity={1 - pr(pave, 0.6, 1)}>
                  <ellipse cx={-14} rx={18 * f + 3} ry={22} fill={[CORAL, LILAC, LEMON][i]} />
                  <ellipse cx={14} rx={18 * f + 3} ry={22} fill={[CORAL, LILAC, LEMON][i]} />
                  <path d="M0 -14V16" strokeWidth={6} />
                </g>
              );
            })}
            {pave > 0.01 && bits}
            {/* what the land is not, any more */}
            {up > 0.01 && (
              <g opacity={0.9 * up}>
                <g transform={`translate(640 ${mix(1240, 872, up) + sn(t, 3) * 6})`}>
                  <Swing t={t} tag={<PriceTag t={t} s={1.0} text={['ONE', 'PLAYGROUND']} />} />
                </g>
                <g transform={`translate(1330 ${mix(1240, 884, up) + sn(t, 3, 0.4) * 6})`}>
                  <Slide />
                </g>
              </g>
            )}
            {pave > 0.01 && pave < 1 && (
              <g {...line}>
                <path d={`M${px} 822V1100`} strokeWidth={90} />
                <path d={`M${px} 822V1100`} stroke="#b4b9ca" strokeWidth={76} />
                <path d={`M${px - 16} 830V1100`} stroke="#e4e7f0" strokeWidth={12} />
              </g>
            )}
            {([[320, CORAL], [735, LILAC], [1150, SKYB], [1565, LEMON]] as [number, string][]).map(([x, c], i) => {
              const a = car + 0.42 + i * 0.13,
                p = pr(t, a, a + 0.3, ei),
                slid = i === 2 && t > play + 1.45;
              return t < a ? null : <Car key={x} t={t} x={x} y={1050 - (1 - p) * 900} s={0.52} c={c} mood={slid ? 'shock' : 'calm'} lx={-0.4} a={during(t, a + 0.3, a + 0.5, 0.08) * 3} />;
            })}
            {t > play + 0.8 && (() => {
              const q = pr(t, play + 0.85, play + 1.45, ei),
                z = pr(t, play + 1.45, play + 1.75);
              return (
                <g transform={`translate(${mix(mix(1440, 1230, q), 1150, z)} ${mix(mix(540, 806, q ** 0.7), 872, z) + hop(z, 60)}) rotate(${-q * 500})`} {...PALE}>
                  <circle r={30} fill="#fff" fillOpacity={0.9} strokeWidth={7} />
                  <path d="M-28 -8Q0 10 28 -8M-20 -22Q0 -8 20 -22" fill="none" strokeWidth={5} />
                </g>
              );
            })()}
          </Room>
        </g>
      )}
      {t > tr - 0.25 && (
        <g transform={`translate(0 ${(1 - pr(t, tr - 0.22, tr + 0.22, eio)) * 1080})`}>
          <Room id="plot" v={sv}>
            {bits}
            <ellipse cx={960} cy={1010} rx={420} ry={26} fill="#4a3a78" opacity=".18" />
            <path d="M900 1010L960 880L1020 1010Z" fill="#fff" {...PALE} strokeWidth={10} />
            <g transform={`translate(960 876) rotate(${-tip})`}>
              <rect x={-470} y={-16} width={940} height={30} rx={14} fill="#fff" {...PALE} strokeWidth={10} />
              <g transform="translate(-330 -16)">
                <Car t={t} x={0} y={0} s={0.62} c={CORAL} mood={t > off ? 'happy2' : 'worry'} lx={0.6} />
              </g>
              <g transform="translate(350 -16) scale(.72)" opacity={0.92}>
                <Slide />
              </g>
            </g>
          </Room>
          <Word t={t} a={off - 0.12} x={960} y={150} s={132} c="#7a3fc0">TRADE-OFF</Word>
        </g>
      )}
    </g>
  );
};

/* 13  So is choosing always sad? No. The receipt is not there to make you feel bad. It is there so that you never pay without looking. */
const Glass: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} {...line}>
    <path d={`M0 ${r + 14}V${r + 210}`} strokeWidth={56} />
    <path d={`M0 ${r + 14}V${r + 210}`} stroke="#a97fe0" strokeWidth={42} />
    <path d={`M-9 ${r + 30}V${r + 190}`} stroke="#d9c6f7" strokeWidth={9} />
    <circle r={r + 14} fill="none" strokeWidth={42} />
    <circle r={r + 14} fill="none" stroke="#eab94a" strokeWidth={28} />
    <path d={`M${-r * 0.72} ${-r * 0.3}A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.1} ${-r * 0.78}`} stroke="#fff" strokeWidth={14} fill="none" opacity=".9" />
  </g>
);
const S13: React.FC<T> = ({t}) => {
  const sad = wd(13, 'sad'),
    no = wd(13, 'No'),
    rec = wd(13, 'receipt') - 0.35,
    bad = wd(13, 'bad'),
    nev = wd(13, 'never') - 0.3,
    look = wd(13, 'looking');
  const dr = pr(t, sad - 0.3, sad + 0.05) * (1 - pr(t, no, no + 0.25, back)),
    fold = pr(t, no, no + 0.3, ei);
  const v = fly(t, [[L(13) - 0.4, 960, 600, 1.06], [sad, 960, 620, 1.2], [no, 960, 620, 1.22], [rec + 0.3, 960, 600, 1.12]]);
  const v2 = fly(t, [[rec - 0.1, 900, 540, 1.04], [bad, 940, 560, 1.16], [nev + 0.4, 960, 540, 1.02], [LE(13) + 0.8, 990, 540, 1.06]]);
  const pat = during(t, bad - 0.45, bad + 0.9, 0.3),
    tap = Math.abs(Math.sin((t - bad) * 7)) * 22 * pat;
  const gx = 470,
    gy = 1310,
    k = 1.0,
    [fx, fy] = at('girlread', gx, gy, k, 500, 300);
  const go = pr(t, nev, nev + 0.6, back),
    L0: [number, number] = [mix(mix(1240, 1130, go), 1500, pr(t, nev + 0.6, look - 0.1)), mix(mix(1400, 560, go), 500, pr(t, nev + 0.6, look - 0.1))],
    see = pr(t, look - 0.3, look + 0.1);
  const drop = (kind: Kind, x: number, s: number, more: any = {}) => (
    <Door t={t} x={x} y={1040} s={s} kind={kind} ghost={1} sy={1 - 0.13 * dr} mood={dr > 0.4 ? 'worry' : t > no ? 'laugh' : 'calm'} ly={dr > 0.4 ? 0.8 : 0} arms="down" to="wave" p={pr(t, no + 0.15, no + 0.45, back)} {...more} />
  );
  return (
    <g>
      <Paint />
      <Whip
        t={t} at={rec}
        a={
          <Room id="arches" v={v}>
            <Clouds t={t} y={420} n={3} c="#ffffff" o={0.5} v={26} />
            {drop('nap', 1440, 0.84, {shut: during(t, L(13) + 0.35, sad - 0.35, 0.12) > 0.5 ? 0 : 1, mood: 'calm', p: 0})}
            {drop('bakery', 960, 1.12, {hat: 1})}
            {drop('dinner', 470, 1.16, {tag: <PriceTag t={t} s={0.85} text={DINNER_TAG} />})}
            {t > sad - 0.35 && fold < 1 && (
              <g>
                <g opacity={dr}>
                  {[...Array(26)].map((_, i) => {
                    const q = (t * 1.5 + rnd(i)) % 1;
                    return <path key={i} d={`M${540 + rnd(i * 3) * 760} ${440 + q * 560}l-7 40`} stroke="#6fa3e0" strokeWidth={9} strokeLinecap="round" opacity={1 - q * 0.4} />;
                  })}
                </g>
                <g transform={`translate(920 ${392 - 330 * fold}) rotate(${fold * 80}) scale(${popIn(t, sad - 0.35) * (1 - 0.86 * fold)} ${popIn(t, sad - 0.35)})`} {...line}>
                  <path d="M-330 60Q-420 40 -390 -40Q-360 -100 -280 -84Q-250 -180 -130 -160Q-60 -230 50 -180Q160 -210 200 -120Q320 -130 340 -40Q380 50 290 62Z" fill="#c3cbe2" strokeWidth={9} />
                  <path d="M-300 -30Q-290 -60 -250 -56M-150 -112Q-110 -140 -70 -124" stroke="#fff" strokeWidth={13} fill="none" />
                  <path d="M-80 -30q20 16 40 0M40 -30q20 16 40 0M-26 26Q0 6 26 26" fill="none" strokeWidth={9} />
                </g>
              </g>
            )}
            {t > no && <Rays x={960} y={300} c="#fff3b0" o={0.4 * pr(t, no, no + 0.3)} n={16} r={1000} a={t * 12} />}
          </Room>
        }
        b={
          <g>
            <Place id="bedroom_blur" v={v2} d={0.6} />
            <Sun t={t} />
            <Layer v={v2}>
              <Who t={t} id="girlread" x={gx} y={gy} k={k} mood={t > look ? 'shock' : t > bad ? 'happy' : 'worry'} lx={0.8} ly={t > look ? 0.1 : 0.3} />
              {/* the receipt has manners and two small gloves */}
              <g transform={`translate(${mix(1090, 965, go)} ${150 + 0 * go})`}>
                <Receipt t={t} x={0} y={0} s={mix(1.12, 0.8, go)} w={600} face={t > bad - 0.4 ? 'happy2' : 'calm'} lx={t > nev ? 0.9 : -0.8} rows={[['Concert'], ['PRICE', '₹0'], ['COST', 'one birthday']]} />
              </g>
              <g {...line} opacity={1 - go}>
                <path d={`M770 430Q${710} ${520} ${mix(740, fx + 20, pat)} ${mix(610, fy - 42 - tap, pat)}`} strokeWidth={13} fill="none" />
                <circle cx={mix(740, fx + 20, pat)} cy={mix(610, fy - 42 - tap, pat)} r={30} fill="#fff" strokeWidth={7} />
                <path d={`M${mix(740, fx + 20, pat) - 9} ${mix(610, fy - 42 - tap, pat) - 6}v14m17 -16v14`} strokeWidth={5} />
              </g>
              {go > 0 && (
                <g>
                  <g transform={`translate(${mix(2300, 1490, eo(go))} 0)`}>
                    <Ticket t={t} x={0} y={500} s={1.12} a={-5} />
                  </g>
                  <clipPath id="gl13">
                    <circle cx={L0[0]} cy={L0[1]} r={236} />
                  </clipPath>
                  <g clipPath="url(#gl13)">
                    <rect x={L0[0] - 250} y={L0[1] - 250} width={500} height={500} fill="#f3ecff" opacity={0.35 + 0.65 * see} />
                    <g opacity={see}>
                      <g opacity={0.25}>
                        <Ticket t={t} x={1490} y={500} s={2.2} a={-5} />
                      </g>
                      <Door t={t} x={1475} y={738} s={1.02} kind="dinner" ghost={1} mood="happy2" lx={-0.6} arms="down" to="wave" p={1} tag={<PriceTag t={t} s={0.84} text={DINNER_TAG} />} />
                    </g>
                  </g>
                  <Glass x={L0[0]} y={L0[1]} r={236} a={-24} />
                </g>
              )}
            </Layer>
          </g>
        }
      />
      <Word t={t} a={no - 0.05} b={rec + 0.1} x={960} y={140} s={130} c="#2f9e6e">NO!</Word>
      <Word t={t} a={nev - 0.05} x={960} y={975} s={90} c="#7a3fc0">NEVER PAY WITHOUT LOOKING</Word>
    </g>
  );
};

/* 14  Half past five. She looks at the ticket, and then at the next best thing, and she sees that she has put them in the wrong order. */
const CONCERT_TAG = ['ONE', 'CONCERT'];
const S14: React.FC<T> = ({t}) => {
  const half = wd(14, 'Half'),
    looks = wd(14, 'looks'),
    tick = wd(14, 'ticket'),
    nx = wd(14, 'next'),
    sees = wd(14, 'sees'),
    wrong = wd(14, 'wrong') - 0.35,
    ord = wd(14, 'order');
  const A = 800,
    B = 1560,
    gx = 1190;
  const v = fly(t, [[L(14) - 0.4, 900, 420, 1.55], [half + 0.5, 960, 460, 1.4], [looks, 1130, 590, 1.12], [tick, 1020, 620, 1.26], [nx - 0.1, 1310, 620, 1.26], [sees, 1190, 610, 1.22], [wrong + 0.1, 1180, 600, 1.1], [LE(14) + 0.9, 1180, 600, 1.13]]);
  const sw = pr(t, wrong, wrong + 0.7, eio),
    cx = mix(A, B, sw),
    dx = mix(B, A, sw),
    g = pr(t, wrong + 0.3, wrong + 0.7),
    fl = pr(t, ord + 0.05, ord + 0.55, eio);
  const S = 1.14,
    from: [number, number] = [dx + 74 * S, 1030 - 170 * S - 30 * (1 - g)],
    to: [number, number] = [cx + 74 * S, 1030 - 170 * S - 34],
    tx = mix(from[0], to[0], fl),
    ty = mix(from[1], to[1], fl) + hop(fl, 420);
  const rank = popIn(t, looks - 0.1);
  return (
    <g>
      <Paint />
      <Bedroom t={t} v={v} h={17.5} ring={during(t, half, half + 0.6, 0.06)} mood={t < looks ? 'happy' : 'calm'}>
        <Door t={t} x={dx} y={1010 - hop(sw, -20)} s={S} kind="dinner" ghost={1 - g} mood={t > ord ? 'happy2' : 'happy'} lx={t > ord ? 0.8 : -0.6} badge={rank} badgeText={sw > 0.5 ? '1st' : '2nd'} arms="down" to="up" p={during(t, nx - 0.1, sees, 0.2) + pr(t, ord + 0.5, ord + 0.8)} />
        <Door t={t} x={cx} y={1030} s={S} kind="concert" ghost={g} mood={t > ord + 0.4 ? 'calm' : t > wrong ? 'shock' : 'happy'} lx={t > ord ? -0.8 : 0.6} badge={rank} badgeText={sw > 0.5 ? '2nd' : '1st'} arms="down" to="up" p={during(t, tick - 0.3, nx - 0.2, 0.2)} />
        <Who
          t={t} id="girlthink" x={gx} y={1030} k={0.58} shadow mood={t > ord + 0.3 ? 'happy' : t > wrong ? 'shock' : t > sees ? 'worry' : 'think'}
          lx={t < looks ? -0.6 : t < nx - 0.3 ? -1 : t < sees ? 1 : t < wrong ? 0 : cl(((t > ord ? tx : dx) - gx) / 200, -1, 1)} ly={t < looks ? -0.7 : t > ord && t < ord + 0.4 ? -0.7 : 0.3}
          over={<Ticket t={t} x={540} y={226} s={0.52} a={-10} />}
        />
        <g transform={`translate(${tx} ${ty}) rotate(${fl * 360})`}>
          <PriceTag t={t} s={0.92} text={fl > 0.5 ? CONCERT_TAG : DINNER_TAG} />
        </g>
        {t > nx - 0.1 && t < sees && <Sparks t={t * 1.5} n={6} x={B + 10} y={800} w={250} h={230} c="#ffffff" r={28} />}
        {t > ord + 0.5 && <Sparks t={t * 1.5} n={8} x={B + 10} y={780} w={260} h={250} c="#ffffff" r={32} />}
        <Sun t={t} />
      </Bedroom>
    </g>
  );
};

/* 15  Six o'clock. Birthday dinner. The soup is excellent ... On her phone, there is a picture of the front row, with her grandfather in the middle of it. He is wearing her shoes. */
const DANCE = (t: number, k = 0.24) => (
  <g>
    <Pic id="hall" x={-440} y={-488} w={880} />
    <Glow x={0} y={-200} r={220} c="#fff2a0" o={0.9} />
    <Who t={t} id="granddance" x={0} y={-24 - Math.abs(sn(t, 0.86)) * 10} k={k} a={sn(t, 0.86) * 5} />
  </g>
);
const S15: React.FC<T> = ({t}) => {
  const six = wd(15, 'Six'),
    inn = wd(15, 'Birthday') - 0.25,
    din = wd(15, 'dinner'),
    soup = wd(15, 'soup'),
    exc = wd(15, 'excellent'),
    clo = wd(15, 'this') - 0.15,
    who = wd(15, 'whole'),
    bowl = wd(15, 'bowl'),
    ph = wd(15, 'phone') - 0.35,
    pic = wd(15, 'picture'),
    front = wd(15, 'front'),
    gra = wd(15, 'grandfather'),
    mid = wd(15, 'middle'),
    wear = wd(15, 'wearing'),
    shoes = wd(15, 'shoes');
  // the hand-over in the bedroom
  const gk = 1.0,
    ggx = 1090,
    ggy = 1400,
    [px, py] = at('grandask', ggx, ggy, gk, 78, 520);
  const hand = pr(t, L(15) - 0.3, six + 0.15, eo),
    horn = popIn(t, six + 0.2, 0.3);
  // the garden
  const v = fly(t, [[inn - 0.2, 860, 640, 1.3], [din, 880, 640, 1.24], [soup, 1010, 640, 1.16], [exc, 1040, 660, 1.26], [clo + 0.3, 1040, 660, 1.3]]);
  const op = pr(t, inn + 0.1, inn + 0.45, back),
    run = pr(t, inn + 0.3, soup + 0.15, eio),
    rx = mix(640, 990, run);
  const lvl = 1 - pr(t, clo + 0.5, ph + 0.05, lin),
    dip = (t * 1.35) % 1;
  const cv = fly(t, [[clo - 0.1, 900, 560, 1.03], [who, 940, 600, 1.12], [bowl + 0.3, 960, 640, 1.2], [ph + 0.3, 1100, 560, 1.12], [pic + 0.1, 1400, 480, 1.7]]);
  const rise = popIn(t, ph, 0.45);
  const hv = fly(t, [[pic, 960, 520, 1.5], [front, 960, 540, 1.04], [gra - 0.3, 960, 540, 1.06], [gra + 0.3, 960, 330, 1.75], [mid + 0.4, 960, 520, 1.12], [wear - 0.15, 960, 380, 1.7], [shoes - 0.1, 960, 940, 1.95], [LE(15) + 0.9, 960, 950, 2.05]]);
  const beat = Math.abs(sn(t, 0.98)) * 30 * (1 - pr(t, wear - 0.2, wear + 0.2));
  return (
    <g>
      <Paint />
      {t < inn + 0.4 && (
        <g>
          <Place id="bedroom_blur" v={fly(t, [[L(15) - 0.4, 900, 540, 1.02], [inn, 940, 520, 1.12]])} d={0.6} />
          <Layer v={fly(t, [[L(15) - 0.4, 900, 540, 1.0], [inn, 930, 540, 1.08]])}>
            <Who t={t} id="grandask" x={ggx} y={ggy} k={gk} lx={hand > 0.6 ? -0.9 : -0.6} ly={hand > 0.6 ? 0.9 : 0.4} sway={0} under={
              <g transform={`translate(560 ${mix(620, 330, horn)}) rotate(14)`} {...line}>
                <path d="M-24 -190Q0 -220 24 -190L18 40Q16 120 0 130Q-16 120 -18 40Z" fill="url(#g-brass)" strokeWidth={8} />
                <circle cy={-176} r={8} fill={INK} stroke="none" />
              </g>
            } />
            <Boots t={t} x={mix(-260, px + 4, hand)} y={py + 4 + hop(hand, 180)} s={1.18} a={-14 * (1 - hand)} />
            <Ticket t={t} x={mix(-320, px + 40, pr(t, L(15) - 0.2, six + 0.3, eo))} y={py - 190 + hop(hand, 150)} s={0.62} a={-12} />
          </Layer>
          <Say t={t} a={six + 0.2} b={inn + 0.1} x={1360} y={190} s={56}>At last!</Say>
        </g>
      )}
      <Iris id="i15" x={760} y={560} p={t < clo + 0.4 ? pr(t, inn - 0.12, inn + 0.4, ei) : 0} c={LEMON}>
        <Room id="garden" v={v}>
          <Door t={t} x={640} y={990} s={1.45} kind="dinner" open={op * 0.9} mood="laugh" lx={0.8} arms="up">
            <rect x={-110} y={-400} width={220} height={360} fill="#e9ddfb" />
          </Door>
          {t < inn + 0.35 && <Key t={t} x={748} y={793} s={0.72} a={-90 * pr(t, inn - 0.1, inn + 0.15)} />}
          <Who t={t} id="friendwave" x={1370} y={1160} k={0.6} mood={t > exc ? 'happy' : 'laugh'} lx={-0.9} a={sn(t, 0.7) * 3} />
          <Confetti t={t} a={inn + 0.25} x={640} y={600} n={44} v={900} />
          {t < soup + 0.2 ? (
            <Who t={t} id="girlrun" x={rx} y={1150 - Math.abs(Math.sin(t * 11)) * 24} k={0.62} mood="happy" lx={0.7} />
          ) : (
            <Who t={t} id="girlsit" x={1010} y={1130} k={0.64} mood={t > exc ? 'laugh' : 'happy'} lx={-0.6} ly={0.4} under={<SpoonU />} over={<SpoonO fill={t > exc ? 0 : 1} />} />
          )}
          <Over id="garden" d={TABLE} name="tb15" />
          <Bowl t={t} x={mix(1900, 850, pr(t, soup - 0.45, soup + 0.05, eo))} y={972} s={0.86} level={0.96} />
          {/* the pink ghost likes to be useful */}
          <Door t={t} x={mix(2100, 1640, pr(t, soup - 0.1, soup + 0.7, eo))} y={1068} s={1.02} kind="bakery" ghost={1} hat={1} mood="happy2" lx={-0.8} arms="hold" />
          <g transform={`translate(${mix(2100, 1640, pr(t, soup - 0.1, soup + 0.7, eo))} ${908 + sn(t, 3.1, 0.7) * 9})`}>
            <Loaf t={t} x={0} y={0} s={0.52} n={0} mood="happy" />
          </g>
        </Room>
        <Motes t={t} n={24} c="#fff3c4" o={0.8} />
      </Iris>
      {t > clo - 0.25 && t < pic + 0.8 && (
        <g transform={`translate(${(1 - pr(t, clo - 0.22, clo + 0.22, eio)) * -1920} 0)`}>
          <Place id="garden_blur" v={cv} d={0.6} />
          <Motes t={t} n={24} c="#fff3c4" o={0.8} />
          <Layer v={cv}>
            <Who t={t} id="girlsit" x={930} y={1290} k={0.98} mood={t > ph ? 'shock' : t > bowl ? 'laugh' : 'happy'} lx={t > ph ? 0.9 : -0.7} ly={t > ph ? 0.1 : 0.6} a={-1.5 + sn(t, 0.74) * 1.4} under={<SpoonU />} over={<SpoonO fill={t > ph ? 0 : dip > 0.45 ? 1 : 0} />} />
            <path d="M-300 1240V872Q900 836 2220 872V1240Z" fill="#fbf8ff" {...line} strokeWidth={8} />
            <path d="M-300 968Q900 930 2220 968" stroke="#ded3f0" strokeWidth={10} fill="none" />
            <Bowl t={t} x={690} y={960} s={1.3} level={lvl} steam={lvl > 0.1 ? 1 : 0} />
            {t > ph && <Sparks t={t * 1.6} n={6} x={560} y={760} w={260} h={160} c="#ffffff" r={36} />}
            <Phone t={t} x={1400} y={mix(1900, 940, rise)} s={1.45} a={7} ring={during(t, ph + 0.4, pic - 0.1, 0.1) * 0.35} id="ph15">
              {t < pic - 0.12 ? (
                <g>
                  <rect x={-100} y={-420} width={200} height={410} fill={LILAC} />
                  <circle cy={-240} r={58} fill="#fff" />
                  <path d="M-30 -268H30V-216H-30ZM-30 -268L0 -238L30 -268" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                  <circle cx={44} cy={-282} r={20} fill="#ff5a5a" />
                  <Txt x={44} y={-273} s={26} c="#fff">1</Txt>
                </g>
              ) : (
                DANCE(t)
              )}
            </Phone>
          </Layer>
        </g>
      )}
      <Iris id="i15b" x={960} y={560} p={pr(t, pic + 0.05, pic + 0.6, ei)} c="#fff">
        <Room id="hall" v={hv}>
          <Glow x={960} y={620} r={620} c="#fff2a0" o={0.8} />
          <ellipse cx={960} cy={1052} rx={230} ry={24} fill="#4a3a78" opacity=".25" />
          <Who t={t} id="granddance" x={960} y={1056 - beat} k={0.72} a={sn(t, 0.98) * 3 * (1 - pr(t, wear - 0.2, wear + 0.2))} />
          {t > shoes - 0.25 && <Sparks t={t * 1.6} n={10} x={760} y={880} w={420} h={190} c="#ffffff" r={34} />}
        </Room>
        <Beams t={t} o={0.85} />
        <Notes t={t} x={960} y={900} n={8} w={1800} o={0.9 * (1 - pr(t, wear - 0.3, wear))} />
        <g opacity={1 - pr(t, wear - 0.3, wear)}>
          <Hands t={t} y={1050} n={13} skip={[560, 1360]} />
        </g>
      </Iris>
    </g>
  );
};

/* 16  The ticket said free. It was never free, not even for one minute. Tonight cost her one concert. She checked the receipt. Worth it. */
const S16: React.FC<T> = ({t}) => {
  const free = wd(16, 'free'),
    nev = wd(16, 'never'),
    min = wd(16, 'minute'),
    cost = wd(16, 'cost'),
    con = wd(16, 'concert'),
    chk = wd(16, 'checked') - 0.45,
    worth = wd(16, 'Worth'),
    end = LE(16) + 0.5,
    print = LE(16) + 3.2;
  const gx = 1540,
    gy = 1070,
    S = 1.24,
    hx = gx + 74 * S,
    hy = gy - 170 * S - 30;
  const v = fly(t, [[L(16) - 0.4, 960, 600, 1.12], [free, 980, 560, 1.08], [nev + 0.3, 1040, 560, 1.12], [min, 1130, 600, 1.14], [cost, 1330, 720, 1.4], [con - 0.1, 1500, 800, 1.8], [chk, 1500, 800, 1.86]]);
  const turn = pr(t, nev - 0.1, nev + 0.4, eio),
    str = pr(t, wd(16, 'free', 2), cost, eio),
    tk: [number, number] = [980, 300],
    hole: [number, number] = [980 - 154 * 1.25 * -1, 300];
  const cv = fly(t, [[chk - 0.1, 960, 540, 1.02], [end, 1000, 540, 1.1]]);
  const ev = fly(t, [[end - 0.2, 960, 620, 1.14], [end + 0.7, 960, 640, 1.1], [end + 1.15, 1060, 740, 1.56], [end + 2.1, 1070, 740, 1.6], [print - 0.1, 960, 620, 1.04], [print + 6, 960, 640, 1.08]]);
  const recap = popIn(t, print - 0.2, 0.4);
  const puff = during(t, end + 1.4, end + 2.3, 0.25);
  return (
    <g>
      <Paint />
      {t < chk + 0.4 && (
        <Room id="garden" v={v}>
          <Who t={t} id="friendwave" x={440} y={1160} k={0.6} mood="laugh" lx={0.8} a={sn(t, 0.9) * 2} />
          <Who t={t} id="girlsit" x={800} y={1130} k={0.62} mood="happy" lx={t > nev ? 0.8 : -0.6} ly={t > nev ? -0.4 : 0.3} under={<SpoonU />} over={<SpoonO fill={0} />} />
          <Over id="garden" d={TABLE} name="tb16" />
          <Bowl t={t} x={660} y={968} s={0.7} level={0.02} steam={0} />
          <Cake t={t} x={1010} y={960} s={0.68} lit={() => 0.001} />
          {/* the concert, not taken: it taps one foot to music far away */}
          <Notes t={t * 0.8} x={gx + 60} y={620} n={4} w={360} h={330} o={0.7} />
          <Door t={t} x={gx} y={gy} s={S} kind="concert" ghost={1} mood="happy" lx={-0.5} ly={t > cost ? 0.6 : 0} a={sn(t, 0.98) * 2} arms="hold" />
          <Glow x={hx} y={hy + 130} r={330} c="#fff3a0" o={0.9 * pr(t, cost - 0.2, con)} />
          {str > 0 && (
            <path d={`M${hole[0]} ${hole[1]}Q${mix(hole[0], hx, 0.5) + 60} ${hole[1] - 40} ${hx} ${hy}`} pathLength={1} strokeDasharray={`${str} 2`} fill="none" stroke="#c9473c" strokeWidth={9} strokeLinecap="round" />
          )}
          <g transform={`translate(${hx} ${hy + sn(t, 3.1, 0.1) * 9})`}>
            <PriceTag t={t} s={1.06} text={CONCERT_TAG} />
          </g>
          {t > con - 0.2 && <Sparks t={t * 1.5} n={7} x={hx - 130} y={hy} w={260} h={240} c="#ffffff" r={22} />}
          <Ticket t={t} x={tk[0]} y={tk[1]} s={1.25 * popIn(t, wd(16, 'ticket') - 0.2)} a={sn(t, 2.6) * 2.5 * (1 - str)} turn={turn} string={1 - str} />
          <Sun t={t} />
        </Room>
      )}
      {t > chk - 0.25 && t < end + 0.4 && (
        <g transform={`translate(${(1 - pr(t, chk - 0.22, chk + 0.22, eio)) * 1920} 0)`}>
          <Place id="garden_blur" v={cv} d={0.6} />
          <Motes t={t} n={24} c="#fff3c4" o={0.8} />
          {t > worth && <Confetti t={t} a={worth} x={1240} y={560} n={60} v={1300} />}
          <Layer v={cv}>
            <Receipt t={t} x={1240} y={140} s={1.36} w={700} face={t > worth ? 'laugh' : 'happy'} lx={-0.8} rows={[['Birthday dinner', undefined, chk + 0.1], ['PRICE', '₹0', chk + 0.45], ['COST', 'one concert', chk + 0.85]]} stamp={<Stamp t={t} a={worth - 0.08} x={120} y={478} s={92} r={-8}>WORTH IT</Stamp>} />
            <Who t={t} id="girlread" x={560} y={1330} k={1.04} mood={t > worth ? 'laugh' : 'happy'} lx={0.9} ly={0.3} />
          </Layer>
        </g>
      )}
      <Iris id="i16" x={960} y={620} p={pr(t, end - 0.15, end + 0.4, ei)} c={LEMON}>
        <Room id="garden" v={ev}>
          <Who t={t} id="friendblow" x={610} y={1165} k={0.64} mood="blow" lx={0.6} a={9 + 4 * puff} />
          <Who t={t} id="girlsit" x={1130} y={1130} k={0.64} mood="laugh" lx={-0.8} ly={0.3} under={<SpoonU />} over={<SpoonO fill={0} />} a={sn(t, 2.4) * 1.2} />
          <Over id="garden" d={TABLE} name="tb16b" />
          {/* one candle for the two of them */}
          <g transform="translate(925 842)" {...line}>
            <ellipse cy={114} rx={84} ry={12} fill="#4a3a78" opacity=".2" stroke="none" />
            <path d="M-14 8H14L20 84Q60 92 62 108H-62Q-60 92 -20 84Z" fill="#fff" strokeWidth={6} />
            <path d="M-98 0H98Q92 18 0 18Q-92 18 -98 0Z" fill="#e9ddfb" strokeWidth={6} />
            <path d="M-48 -62H48L34 4H-34Z" fill={LILAC} strokeWidth={6} />
            <path d="M-20 -60l5 62M20 -60l-5 62" strokeWidth={4} />
            <path d="M-60 -58Q-66 -100 -26 -100Q0 -132 28 -100Q66 -100 60 -58Q0 -44 -60 -58Z" fill="#fff" strokeWidth={6} />
            <rect x={-6} y={-166} width={12} height={54} rx={4} fill={CORAL} strokeWidth={4} />
            <Flame t={t} x={0} y={-170} s={1.25} lean={26 * puff} />
          </g>
          <Phone t={t} x={1490} y={950} s={0.62} a={-7} id="ph16">
            {DANCE(t)}
          </Phone>
          {/* her feet: his brown loafers, much too big */}
          <g {...line}>
            {/* the cloth, lifted a little */}
            <path d="M850 1150V1000Q856 966 900 962Q1140 950 1380 962Q1424 966 1430 1000V1150Z" fill="#8d7dbb" strokeWidth={6} />
            {[1010, 1230].map((x, i) => (
              <g key={x} transform={`translate(${x} 1062) rotate(${sn(t, 0.98, i / 2) * 5 - 4} -80 0)`}>
                <path d="M-62 -100V-34" strokeWidth={40} />
                <path d="M-62 -100V-30" stroke="#dfa176" strokeWidth={28} />
                <path d="M-98 2C-104 -34 -100 -56 -92 -58Q-62 -44 -26 -50Q26 -46 70 -30Q108 -18 106 2Z" fill="url(#g-brown)" strokeWidth={7} />
                <path d="M-14 -50Q4 -18 30 -4M18 -46Q36 -20 62 -8" fill="none" strokeWidth={5} />
                <path d="M-6 -47Q16 -20 44 -6" stroke="#e9c39a" strokeWidth={11} fill="none" />
                <path d="M70 -20Q86 -14 92 -6" stroke="#fff" strokeWidth={6} fill="none" opacity=".7" />
                <path d="M-98 2H108V15H40L34 10H-34L-40 18H-98Z" fill="#3d2416" strokeWidth={5} />
              </g>
            ))}
            <path d="M836 1006Q846 950 900 948Q1140 936 1380 948Q1434 950 1444 1006Q1410 980 1372 986Q1330 1000 1294 984Q1250 966 1214 984Q1176 1000 1140 984Q1100 966 1064 984Q1026 1000 986 984Q946 968 908 986Q868 982 836 1006Z" fill="#f4f0ff" strokeWidth={6} />
          </g>
        </Room>
        <Motes t={t} n={24} c="#fff3c4" o={0.8} />
        {recap > 0 && (
          <g>
            <rect width={1920} height={1080} fill="#fff6e4" opacity={0.42 * cl(recap)} />
            <g transform={`translate(960 ${mix(-300, 74, recap)})`}>
              <Receipt
                t={t} x={0} y={0} s={1.42} w={1130} slot={1} face="happy2" lx={sn(t, 3) * 0.6} ly={0.5}
                rows={[
                  ['SCARCITY', 'so we choose', print + 0.35],
                  ['OPPORTUNITY COST', 'the next best thing', print + 0.95],
                  ['3 QUESTIONS', 'what? how? for whom?', print + 1.55],
                  ['EVERY ANSWER', 'a trade-off', print + 2.15],
                ]}
                stamp={<Stamp t={t} a={print + 2.9} x={330} y={66} s={44} r={7}>COUNT IT ONCE</Stamp>}
              />
            </g>
          </g>
        )}
      </Iris>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#e6d8ff', 960, 540]},
  {C: S2, from: ['#ffe98a', 1180, 560]},
  {C: S3, from: ['#bfe3f6', 960, 600]},
  {C: S4, k: 'cut'},
  {C: S5, from: ['#ffffff', 880, 300]},
  {C: S6, from: ['#d9c6f7', 830, 640]},
  {C: S7, k: 'dis'},
  {C: S8, from: ['#fff3ab', 960, 600]},
  {C: S9, from: ['#e6d8ff', 1290, 300]},
  {C: S10, k: 'dis'},
  {C: S11, k: 'dis'},
  {C: S12, from: ['#ffd9cf', 960, 540]},
  {C: S13, from: ['#e4dcff', 960, 600]},
  {C: S14, from: ['#fff3ab', 860, 330]},
  {C: S15, from: ['#d9c6f7', 800, 540]},
  {C: S16, from: ['#ffe98a', 960, 540]},
];
