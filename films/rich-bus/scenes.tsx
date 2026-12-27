// The scenes, one per line of script.txt. Cast and props are in cast.tsx, numbers in section 8 of brief.md.
import React from 'react';
import {Confetti, GOLD, Glow, LE, Layer, Pic, Place, Poof, Pop, Recap, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  BLUE, Badge, Bit, Bundle, Bus, Button, COL, Card, Clock, Coach, Cup, Eraser, Flag, Fly, GlassPot, GoatHead, Gold, HATS, HONEY, Hubcap, INK, Kettle, LongCar, LongStairs, Marble, Milestone, Mitten, Moth, NINE, Note, Packet, Paint, Pencil, Person, Plate, PriceSign, RED, RICH, RICHSEAT, Room, SEAT, SPOTS, ST, Samosa, Sh, Small, Snail, Stairs, Steam, Thread, TourFlag, Txt, Arm, BigPot, Case, Glass, HighSteps, Lens, Magnifier, Stack, climb, during, hand, inr, lin, popIn, tread,
  type FlagName, type Sitter, type T, type XY,
} from './cast';

/** a shot: there from a to b, then a clean cut */
const Shot: React.FC<{t: number; a?: number; b?: number; children: any}> = ({t, a = -1, b = 1e9, children}) => (t >= a && t < b ? <g>{typeof children === 'function' ? children() : children}</g> : null);
/** a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );
/** a jump from one point to another, h high */
const hop = (t: number, a: number, d: number, p: XY, q: XY, h = 120): XY => {
  const k = pr(t, a, a + d, eio),
    l = pr(t, a, a + d, lin);
  return [mix(p[0], q[0], k), mix(p[1], q[1], k) - Math.sin(l * Math.PI) * h];
};
const RICHSLIP = '10,00,00,000';
/** the soft tea room, filling the picture, for close shots */
const Soft: React.FC<{v: View; d?: number; y?: number}> = ({v, d = 0.5}) => <Place id="tearoom_blur" v={v} d={d} />;
/** the nine passengers. The seven hats, the lady and the young man */
const hats = (f: (i: number) => Partial<Sitter>): Sitter[] => HATS.map((q) => ({...q, ...f(q.i || 0)}));

/* 0  A billionaire gets on a bus. Suddenly, the average passenger earns more than a crore a month, and nobody on board can pay for a cup of tea. How can that be? */
const S0: React.FC<T> = ({t}) => {
  const on = wd(0, 'on'),
    bus = wd(0, 'bus'),
    sud = wd(0, 'suddenly') - 0.25,
    avg = wd(0, 'average'),
    cr = wd(0, 'crore'),
    nob = wd(0, 'nobody') - 0.15,
    tea = wd(0, 'tea') - 0.45,
    how = wd(0, 'how') - 0.1;
  const bx = 830,
    s = 1.42,
    door: XY = [bx + 300 * s, 1052];
  const v = knock(fly(t, [[0, 1560, 860, 1.6], [0.9, 1440, 800, 1.45], [on + 0.2, 1200, 640, 1.12], [sud, 1060, 600, 1.06]]), t, bus + 0.1, 9);
  const w = pr(t, 0, on - 0.05, lin),
    [rx, ry] = t < on - 0.05 ? [mix(1790, door[0] + 130, w), 1056 - Math.abs(Math.sin(t * 7)) * 12] : hop(t, on - 0.05, 0.42, [door[0] + 130, 1056], [door[0] + 6, 960], 46);
  const inn = pr(t, bus + 0.02, bus + 0.24);
  const cv = fly(t, [[sud, 1020, 640, 1.3], [sud + 1.3, 960, 560, 1.03], [cr, 960, 545, 1.02], [nob, 960, 560, 1.06]]);
  const mv = fly(t, [[nob, 960, 540, 1], [tea, 960, 535, 1.05], [how, 960, 550, 1.12], [how + 0.55, 960, 562, 7]]);
  const open = pr(t, tea, tea + 0.45, back),
    p = pr(t, how + 0.08, how + 0.62, ei);
  return (
    <g>
      <Paint />
      <Shot t={t} b={sud}>
        <Place id="hilltop" v={v} d={1}>
          <Bus t={t} x={bx} y={1052} s={s} door={1 - pr(t, bus + 0.1, bus + 0.4)} mood={t > bus - 0.1 && t < bus + 0.75 ? 'shock' : 'happy2'} lx={t < bus ? 0.9 : 0.2} ly={t < bus ? 0.2 : -0.4} sink={kf(t, [[bus - 0.05, 0], [bus + 0.12, 1.5], [bus + 0.4, 0.6], [sud, -0.2]])} look={0.9} />
          <Sh x={rx} y={1058} w={92} o={0.2 * (1 - inn)} />
          <Person t={t} id="richhail" x={rx} y={ry} gh={mix(452, 404, pr(t, on, bus))} o={1 - inn} mood="happy" lx={-0.8} />
          <Poof t={t} a={bus + 0.12} x={bx - 460} y={1040} r={70} n={7} c="#fff" />
          <Poof t={t} a={bus + 0.12} x={bx + 230} y={1040} r={70} n={7} c="#fff" />
        </Place>
      </Shot>
      <Shot t={t} a={sud} b={nob}>
        <Coach
          t={t}
          v={cv}
          who={[
            ...hats((i) => {
              const st = HATS.find((q) => q.i === i)!,
                left = st.seat > RICHSEAT;
              return {lx: t < avg ? (left ? -1 : 1) : 0.2 * sn(t, 1.3, i * 0.3), ly: t > cr ? -1 : 0, mood: t > cr ? 'happy' : 'calm'};
            }),
            {seat: RICHSEAT, rich: true, mood: 'happy', lx: 0.5 * sn(t, 2.2)},
          ]}
        >
          {/* a golden wave runs along the seats: suddenly everybody is rich, on average */}
          {t > avg - 0.1 && <Glow x={mix(-200, 2300, pr(t, avg - 0.1, cr, lin))} y={620} r={420} c="#ffdf70" o={0.75} />}
          {[...HATS, {seat: RICHSEAT, rich: true} as Sitter].map((q, k) => {
            const x = SEAT[q.seat] + (q.far ? 128 : 0),
              y = q.far ? 268 : q.rich ? 356 : 372;
            return (
              <g key={k}>
                <Card t={t} a={cr + 0.05 * ((q.seat * 2 + (q.far ? 1 : 0)) % 9)} x={cl(x, 190, 1730)} y={y} s={34} c="#fff7d6" fg="#7a4a08" r={k % 2 ? 1.5 : -1.5}>
                  ₹1,00,36,000
                </Card>
              </g>
            );
          })}
        </Coach>
      </Shot>
      <Shot t={t} a={nob} b={how + 0.62}>
        <Place id="coach" v={{cx: 960, cy: 480, z: 1.5 * mix(1, 2.4, pr(t, how, how + 0.6, ei))}} d={1} />
        <rect width={1920} height={1080} fill="#fff6e6" opacity={0.34} />
        <Layer v={mv}>
          <Bundle t={t} i={0} x={330} y={1130} s={1.5} lx={0.9} ly={0.8} mood={t > tea ? 'sad' : 'calm'} />
          <Bundle t={t} i={3} x={1600} y={1130} s={1.5} lx={-0.9} ly={0.8} mood={t > tea ? 'sad' : 'calm'} />
          <Mitten t={t} x={960} y={540} s={1.25} open={open}>
            <g transform={`translate(0 ${16 - 40 * Math.sin(cl(open) * Math.PI)})`} opacity={cl(open * 3)}>
              <Gold x={-88} y={0} r={68} face="5" />
              <Gold x={88} y={-6} r={68} face="2" />
            </g>
          </Mitten>
        </Layer>
      </Shot>
      <Iris id="i0" x={960} y={546} p={p} c={GOLD}>
        <Earlier t={t} a={how} />
      </Iris>
    </g>
  );
};
/** the clock runs backwards, half an hour */
const Earlier: React.FC<{t: number; a: number}> = ({t, a}) => {
  const p = pr(t, a + 0.2, a + 1.9, eio),
    v = fly(t, [[a, 960, 480, 1.5], [a + 2, 960, 500, 1.12]]);
  return (
    <g>
      <Place id="mountain" v={v} d={0.8} />
      <g transform="translate(960 520)" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85}>
        {[...Array(12)].map((_, i) => (
          <path key={i} d="M0 -400A400 400 0 0 0 -100 -387" transform={`rotate(${i * 30 - p * 420}) scale(${1 + 0.12 * (i % 3)})`} />
        ))}
      </g>
      <Clock t={t} x={960} y={520} s={2.1} left={mix(20, 50, p) + p * 0} hour={mix(1.35, 1.09, p)} a={sn(t, 0.3) * 2 * (1 - p)} />
    </g>
  );
};

/* 1  Half an hour earlier: a normal bus on a cold hill. Zoya, the guide, has promised nine passengers hot tea. They stop for fifteen minutes. Not sixteen. */
const S1: React.FC<T> = ({t}) => {
  const zo = wd(1, 'zoya') - 0.3,
    nine = wd(1, 'nine'),
    stop = wd(1, 'they') - 0.2,
    fif = wd(1, 'fifteen'),
    not = wd(1, 'sixteen');
  const v = fly(t, [[12, 760, 860, 1.5], [zo, 960, 600, 1.04]]),
    drive = mix(560, 1010, pr(t, 12, zo + 0.4, lin));
  const w = fly(t, [[zo, 640, 700, 1.4], [zo + 1.1, 900, 640, 1.1], [stop, 1010, 640, 1.06]]);
  const u = knock(fly(t, [[stop, 1010, 560, 1.18], [fif, 1010, 520, 1.3], [not + 0.6, 1060, 560, 1.36], [LE(1) + 0.8, 1060, 560, 1.4]]), t, fif + 0.34, 12);
  const drop = pr(t, fif - 0.05, fif + 0.34, ei),
    sq = kf(t, [[fif + 0.34, 0], [fif + 0.42, 0.22], [fif + 0.62, -0.06], [fif + 0.8, 0]]),
    honk = during(t, not, not + 0.55, 0.06);
  const who = ['L', 'M', 0, 1, 2, 3, 4, 5, 6] as const;
  return (
    <g>
      <Paint />
      <Shot t={t} b={zo}>
        <Place id="mountain" v={v} d={1}>
          <path d="M380 1062Q700 1010 1000 1030T1990 1050" stroke="#c9b28c" strokeWidth={46} fill="none" />
          <path d="M380 1062Q700 1010 1000 1030T1990 1050" stroke="#f0e0bd" strokeWidth={34} fill="none" />
          <Bus t={t} x={drive} y={1036 + sn(t, 0.4) * 2} s={0.27} roll={t * 260} />
          {[...Array(7)].map((_, i) => {
            const q = (t * 0.55 + i / 7) % 1;
            return <circle key={i} cx={drive - 160 - q * 150} cy={1002 - q * 130 - rnd(i) * 26} r={9 + q * 30} fill="#fff" opacity={0.95 * (1 - q)} />;
          })}
          {/* its own breath: it is cold up here */}
          {[0, 1, 2].map((i) => {
            const q = (t * 0.7 + i / 3) % 1;
            return <circle key={i} cx={drive + 158 + q * 60} cy={1002 - q * 22} r={5 + q * 14} fill="#fff" opacity={0.9 * (1 - q)} />;
          })}
        </Place>
        {[...Array(46)].map((_, i) => (
          <circle key={i} cx={((rnd(i) * 2100 - t * (50 + 60 * rnd(i * 3))) % 2000 + 2000) % 2000} cy={(rnd(i * 7) * 1100 + t * (60 + 60 * rnd(i * 5))) % 1100} r={3 + 4 * rnd(i * 9)} fill="#fff" opacity={0.9} />
        ))}
      </Shot>
      <Shot t={t} a={zo} b={stop}>
        <Place id="hilltop" v={w} d={1}>
          <Bus t={t} x={300} y={1040} s={1.32} door={1} riders={[]} mood="happy2" lx={0.9} ly={0} />
          {who.map((q, i) => {
            const a = zo + 0.45 + i * 0.16,
              x1 = 890 + i * 114,
              y1 = i % 2 ? 1036 : 990,
              k = pr(t, a, a + 0.9 + i * 0.02, eo),
              x = mix(700, x1, k),
              go = k > 0 && k < 0.97 ? 1 : 0;
            if (k <= 0) return null;
            return (
              <g key={i}>
                <Sh x={x} y={y1 + 2} w={62} />
                {q === 'L' ? (
                  <Person t={t} id="ladypurse" x={x} y={y1 - Math.abs(Math.sin(t * 9)) * 9 * go} gh={372} mood="calm" />
                ) : q === 'M' ? (
                  <Person t={t} id="mancheer" x={x} y={y1 - 14 - Math.abs(Math.sin(t * 5.2)) * 46} gh={372} mood="laugh" />
                ) : (
                  <Bundle t={t} i={q} x={x} y={y1} s={0.68} go={go} lx={0.7} mood={t > nine + 0.5 ? 'happy' : 'calm'} />
                )}
                {t > nine - 0.1 && (
                  <g transform={`translate(${x} ${y1 - 372 - (q === 'M' ? 100 : 0)}) scale(${popIn(t, nine - 0.1 + i * 0.07)})`}>
                    <circle r={27} fill="#fff" stroke={INK} strokeWidth={4} />
                    <Txt x={0} y={13} s={36} c={RED}>
                      {String(i + 1)}
                    </Txt>
                  </g>
                )}
              </g>
            );
          })}
          {(() => {
            const [x, y] = hop(t, zo, 0.5, [690, 960], [520, 1062], 120);
            return (
              <g>
                <Sh x={x} y={1064} w={84} />
                <Person t={t} id="zoyaguide" x={x} y={y} gh={470} mood="happy" lx={0.8}>
                  <TourFlag t={t} />
                </Person>
              </g>
            );
          })()}
        </Place>
      </Shot>
      <Shot t={t} a={stop}>
        <Place id="hilltop" v={u} d={1}>
          <g transform={`translate(860 1050) scale(${1 + sq * 0.2} ${1 - sq * 0.35})`}>
            <Bus t={t} x={0} y={0} s={1.5} riders={[]} mood={honk > 0 ? 'shock' : 'happy2'} lx={honk ? 0 : -0.5} ly={t > fif - 0.4 && t < not ? -1 : 0} sink={sq * 3} />
          </g>
          {t > fif - 0.05 && <Clock t={t} x={1000} y={mix(-260, 302, drop) + sq * 60} s={1.12} left={15} a={sq * 40} />}
          <Bundle t={t} i={3} x={300} y={1062} s={0.8} lx={0.8} ly={-0.5} mood={honk ? 'shock' : 'calm'} up={honk} />
          <Bundle t={t} i={5} x={510} y={1066} s={0.8} lx={0.7} ly={-0.6} mood={honk ? 'shock' : 'calm'} />
          {honk > 0 &&
            [0, 1, 2].map((i) => <path key={i} d={`M${1700 + i * 44} ${840 - i * 26}Q${1736 + i * 50} 890 ${1700 + i * 44} ${940 + i * 26}`} stroke={RED} strokeWidth={12} fill="none" strokeLinecap="round" opacity={honk} />)}
        </Place>
        <Pop t={t} a={fif + 0.4} b={not - 0.1} x={1420} y={200} s={110} c={GOLD}>
          15 min
        </Pop>
        <Pop t={t} a={not} x={1420} y={200} s={110} c="#fff" r={-3}>
          Not 16.
        </Pop>
      </Shot>
    </g>
  );
};

/* 2  Mrs Pinto runs the fairest tea house in the hills. You write down what you earn in a month. No names. Then tea costs one rupee for every thousand the average passenger earns. */
/** Mrs Pinto with both hands on the sign */
const AtSign: React.FC<{t: number; mood?: any; lx?: number; ly?: number; x?: number}> = ({t, mood = 'happy', lx = 0.8, ly = 0, x = 548}) => <Person t={t} id="pintosign" x={x} y={1062} gh={800} mood={mood} lx={lx} ly={ly} />;
const S2: React.FC<T> = ({t}) => {
  const fair = wd(2, 'fairest'),
    wr = wd(2, 'you') - 0.3,
    nam = wd(2, 'no') - 0.1,
    nm = wd(2, 'names'),
    th = wd(2, 'then') - 0.2,
    one = wd(2, 'one'),
    tho = wd(2, 'thousand'),
    avg = wd(2, 'average');
  const v = fly(t, [[22.7, 960, 560, 1.42], [fair, 900, 500, 1.12], [wr, 840, 470, 1.22]]),
    u = fly(t, [[wr, 860, 600, 1.12], [nam, 960, 600, 1.02], [th, 1000, 600, 1.06]]),
    w = fly(t, [[th, 800, 560, 1.16], [avg - 0.3, 960, 540, 1.05], [LE(2) + 0.7, 1080, 560, 1.16]]);
  const COLS = ['honey', 'blue', 'red', 'plum', 'coral', 'sky', 'pink', 'lemon', 'lilac'];
  const fix = pr(t, fair, fair + 0.25, eio);
  return (
    <g>
      <Paint />
      <Shot t={t} b={wr}>
        <Room
          v={v}
          behind={
            <g>
              <PriceSign t={0} x={960} y={380} swing={mix(-2.6, 0, fix)} />
              <AtSign t={t} ly={fix > 0.9 ? 0 : 0.2} />
              <Person t={t} id="zoyathink" x={1480} y={1070} gh={760} mood="think" lx={-0.9} />
            </g>
          }
        >
          {[0, 1, 2, 3].map((i) => (
            <Cup key={i} t={t} x={840 + i * 122} y={812} s={0.92} sit={1} seed={i} mood="happy2" lx={-0.6} ly={-0.6} />
          ))}
          <Kettle t={t} x={330} y={816} s={0.86} />
        </Room>
        {t > fair + 0.2 && t < fair + 0.9 && (
          <g opacity={during(t, fair + 0.2, fair + 0.9, 0.12)} stroke={GOLD} strokeWidth={9} strokeLinecap="round">
            {[0, 1, 2, 3, 4].map((i) => {
              const [x, y] = proj(v, 1210, 250),
                g = -1.9 + i * 0.5;
              return <path key={i} d={`M${x + Math.cos(g) * 34} ${y + Math.sin(g) * 34}L${x + Math.cos(g) * 66} ${y + Math.sin(g) * 66}`} />;
            })}
          </g>
        )}
      </Shot>
      <Shot t={t} a={wr} b={th}>
        <Soft v={u} />
        <Layer v={u}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <Bundle key={i} t={t} i={i} x={130 + i * 275} y={880} s={1.08} ly={t < nam ? 1 : 0.2} lx={t < nam ? sn(t, 1.1, i * 0.27) * 0.6 : cl((960 - i * 275) / 500, -1, 1)} mood={t > nm + 0.4 ? 'happy' : 'calm'} />
          ))}
          <Marble y={760} />
          {[...Array(9)].map((_, i) => {
            const k = pr(t, nm + 0.42 + i * 0.05, nm + 0.85 + i * 0.05, eio),
              x = 150 + i * 202,
              y = 842 + (i % 2) * 26,
              X = mix(x, 960, k),
              Y = mix(y, 560, k) - Math.sin(k * Math.PI) * 230;
            return (
              <g key={i}>
                {k < 1 && (
                  <g transform={`translate(${X} ${Y}) scale(${1 - 0.7 * k}) rotate(${(i % 2 ? 4 : -4) + k * 300})`}>
                    <rect x={-74} y={-46} width={148} height={92} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
                    <path d={`M-50 0q12 -22 24 0t24 0t24 0t24 0`} stroke={BLUE} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="190" strokeDashoffset={190 * (1 - pr(t, wr + 0.3, nam + 0.2, lin))} />
                  </g>
                )}
                {t < nm + 0.4 && <Pencil x={x - 40 + 90 * pr(t, wr + 0.3, nam + 0.2, lin) + sn(t, 0.24, i * 0.3) * 7 * (t < nam ? 1 : 0)} y={y + sn(t, 0.17, i * 0.2) * 6 * (t < nam ? 1 : 0)} s={1} a={24 + (i % 3) * 5} c={COLS[i]} />}
              </g>
            );
          })}
          {t > nam && (
            <g transform={`translate(960 ${mix(620, 430, popIn(t, nam)) + 130 * pr(t, nm + 0.42, nm + 0.7)}) scale(${popIn(t, nam) * (1 - pr(t, nm + 0.42, nm + 0.7))})`}>
              <rect x={-330} y={-160} width={660} height={300} rx={18} fill="#fffdf6" stroke={INK} strokeWidth={7} />
              <path d="M-280 -20H280M-280 90H280" stroke="#c9d6ea" strokeWidth={5} />
              <g opacity={1 - pr(t, nm - 0.05, nm + 0.38)}>
                <Txt x={-60} y={-40} s={74} c={BLUE}>
                  NAME: ...
                </Txt>
              </g>
              <Txt x={0} y={78} s={58} c={INK}>
                a month: ₹ ?
              </Txt>
              <Eraser t={t} x={kf(t, [[nam, 440], [nm - 0.05, -250], [nm + 0.4, 270]])} y={-70 + sn(t, 0.16) * 16 * during(t, nm - 0.1, nm + 0.42)} s={0.95} a={-12} />
            </g>
          )}
          {t > nm + 0.3 && <GlassPot t={t} x={960} y={812} s={1.35 * popIn(t, nm + 0.3)} level={0} lid={during(t, nm + 0.45, nm + 1.3)} mood="happy" />}
        </Layer>
      </Shot>
      <Shot t={t} a={th}>
        <Room v={w} behind={<Person t={t} id="zoyathink" x={1560} y={1080} gh={860} mood="think" lx={-0.8} ly={t > avg ? -0.5 : 0.4} />}>
          {/* one rupee of tea for each thousand of income */}
          <Cup t={t} x={470} y={818} s={2} sit={1} mood="happy2" lx={0.5} level={1} />
          <Steam t={t} x={470} y={640} s={1.4} />
          {t > one && <g transform={`translate(470 ${mix(200, 420, pr(t, one, one + 0.35, back))})`}><Gold x={0} y={0} r={92} face="₹1" /></g>}
          {[...Array(6)].map((_, i) => {
            const k = pr(t, tho - 0.4 + i * 0.07, tho + i * 0.07, back);
            return t > tho - 0.4 + i * 0.07 ? <Note key={i} t={t} x={1010} y={mix(200, 780 - i * 26, k)} s={0.95} a={(rnd(i) - 0.5) * 7} n="" c="pink" mood="happy2" /> : null;
          })}
          {t > tho && <Card t={t} a={tho} x={1010} y={500} s={64} c="#fff" fg="#b0446f">₹1,000</Card>}
          {t > wd(2, 'for') && <Card t={t} a={wd(2, 'for')} x={706} y={420} s={38} c={HONEY}>for every</Card>}
        </Room>
        {t > avg && (
          <g transform={`translate(1320 250) scale(${popIn(t, avg)}) rotate(${sn(t, 2.3) * 3})`} stroke={INK} strokeWidth={6}>
            <path d="M120 96L170 170L176 90Z" fill="#fff" />
            <ellipse rx={196} ry={122} fill="#fff" />
            <path d="M-120 0H-108" />
            <g transform="translate(-74 118) scale(.34)">
              <Bundle t={t} i={4} x={0} y={0} s={1.2} bust />
            </g>
            <Txt x={70} y={48} s={140} c={RED}>
              ?
            </Txt>
          </g>
        )}
      </Shot>
    </g>
  );
};

/* 3  Nine slips stand on her staircase, ten thousand rupees a step. One on step two, two on three, three on four, two on five, one on six. */
const CS = 0.72;
const mast = (i: number) => [26, 92, 26, 20, 106, 20, 26, 92, 26][i];
/** the nine cups on their own steps */
const Nine: React.FC<{t: number; at?: (i: number, p: XY) => XY; mood?: (i: number) => any; lx?: (i: number) => number; ly?: (i: number) => number; slip?: (i: number) => string; open?: (i: number) => number; go?: (i: number) => number; s?: number; flat?: boolean}> = ({t, at = (_, p) => p, mood = () => 'happy2', lx = () => 0, ly = () => 0, slip = (i) => inr(NINE[i]), open = () => 1, go = () => 0, s = CS, flat}) => (
  <g>
    {[5, 4, 3, 2, 1, 0, 7, 6, 8].map((i) => {
      const [x, y] = at(i, tread(...SPOTS[i]));
      return <Cup key={i} t={t} x={x} y={y} s={s} slip={slip(i)} open={open(i)} mast={flat ? 26 : mast(i)} fs={42} seed={i} mood={mood(i)} lx={lx(i)} ly={ly(i)} go={go(i)} />;
    })}
  </g>
);
const S3: React.FC<T> = ({t}) => {
  const st = wd(3, 'stand') - 0.1,
    ten = wd(3, 'ten'),
    A = [wd(3, 'two'), wd(3, 'three'), wd(3, 'three') + 0.16, wd(3, 'four'), wd(3, 'four') + 0.13, wd(3, 'four') + 0.26, wd(3, 'five'), wd(3, 'five') + 0.16, wd(3, 'six')].map((x) => x - 0.36);
  const v = fly(t, [[35.2, 900, 640, 1.12], [ten, 700, 700, 1.24], [A[0] - 0.2, 620, 700, 1.3], [A[3], 900, 590, 1.4], [A[6], 1120, 530, 1.34], [A[8] + 0.3, 1230, 500, 1.3], [A[8] + 1.4, 1010, 560, 1.05]]);
  return (
    <g>
      <Paint />
      <Place id="slope" v={v} d={1}>
        <Stairs rise={(i) => pr(t, st + i * 0.1, st + 0.5 + i * 0.1, back)} />
        {t > ten - 0.1 && (
          <g opacity={during(t, ten - 0.1, A[2])}>
            <path d={`M${ST.x - 46} ${ST.y}V${ST.y - ST.h}M${ST.x - 66} ${ST.y}h40M${ST.x - 66} ${ST.y - ST.h}h40`} stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
        )}
        <Nine
          t={t}
          at={(i, p) => {
            const g: XY = [mix(-520 + i * 118, 600 + i * 108, pr(t, 35.2, A[0] - 0.1, lin)), 1050];
            return hop(t, A[i], 0.4, g, p, 190);
          }}
          go={(i) => (t < A[0] - 0.1 ? 1 : 0)}
          mood={(i) => (t > A[i] && t < A[i] + 0.4 ? 'happy' : i === 8 && t > A[8] + 0.9 ? 'shock' : 'happy2')}
          lx={(i) => (i === 8 && t > A[8] + 0.7 ? 1 : 0.4)}
          ly={(i) => (i === 8 && t > A[8] + 0.7 ? -1 : 0)}
        />
        {A.map((a, i) => {
          const [x, y] = tread(...SPOTS[i]);
          return <Poof key={i} t={t} a={a + 0.36} x={x} y={y} r={50} n={6} c="#fff6e0" seed={i} />;
        })}
        <Card t={t} a={ten} b={A[2]} x={ST.x + 30} y={ST.y - ST.h - 74} s={46} c="#fff" fg={RED}>
          ₹10,000
        </Card>
      </Place>
      <Small t={t} a={st + 0.6} x={1740} y={70}>
        INVENTED FIGURES
      </Small>
    </g>
  );
};

/* 4  She adds them up, and shares the total equally between nine. Forty thousand each. That is the arithmetic mean: step four. So tea costs forty rupees, and the kettle goes on. */
const STEP4 = ST.y - 4 * ST.h;
const S4: React.FC<T> = ({t}) => {
  const add = wd(4, 'adds'),
    tot = wd(4, 'total'),
    eq = wd(4, 'equally') - 0.1,
    forty = wd(4, 'forty'),
    that = wd(4, 'that') - 0.1,
    mean = wd(4, 'mean') - 0.25,
    step = wd(4, 'step'),
    so = wd(4, 'so') - 0.2,
    f2 = wd(4, 'forty', 2),
    ket = wd(4, 'kettle');
  const v = fly(t, [[46, 1010, 560, 1.05], [eq, 960, 560, 1.03], [that, 960, 560, 1.05], [mean + 0.3, 960, 560, 1.12], [so, 960, 570, 1.16]]);
  const w = fly(t, [[so, 960, 500, 1.04], [f2 + 0.3, 930, 480, 1.14], [LE(4) + 0.6, 1000, 560, 1.1]]);
  const pot: XY = [470, 520],
    lev = pr(t, add + 0.35, tot + 0.1, eio) * (1 - pr(t, eq + 0.1, eq + 0.9, eio));
  const even: (i: number) => XY = (i) => [250 + i * 178, STEP4 + 6];
  const up = pr(t, eq + 0.25, forty + 0.15, eio) * (1 - pr(t, that, that + 0.6, eio));
  const at = (i: number, p: XY): XY => [mix(p[0], even(i)[0], up), mix(p[1], even(i)[1], up) - Math.sin(up * Math.PI) * 60 + (up > 0.9 ? sn(t, 1.9, i * 0.11) * 5 : 0)];
  const fx = tread(4, 1, 3)[0];
  const plant = pr(t, mean, mean + 0.35, back);
  return (
    <g>
      <Paint />
      <Shot t={t} b={so}>
        <Place id="slope" v={v} d={1}>
          <Stairs hot={t > mean ? 4 : undefined} />
          {up > 0.02 && <path d={`M150 ${STEP4 + 8}H1790`} stroke={RED} strokeWidth={6} strokeDasharray="22 16" opacity={up} />}
          {t > mean && (
            <g>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
                const [x, y] = tread(...SPOTS[i]);
                return <Thread key={i} a={[fx, STEP4 - 340]} b={[mix(fx, x, pr(t, mean + 0.2, mean + 0.75, eo)), mix(STEP4 - 340, y - 70, pr(t, mean + 0.2, mean + 0.75, eo))]} pull={0.6} w={4.5} />;
              })}
            </g>
          )}
          <Nine
            t={t}
            at={at}
            flat={up > 0.5}
            slip={(i) => (up > 0.5 ? '40,000' : inr(NINE[i]))}
            open={() => 1 - during(t, forty - 0.35, forty - 0.05, 0.14) * 0.96}
            mood={(i) => (t > add && t < tot + 0.3 ? 'shock' : 'happy2')}
            lx={() => (t < eq ? -0.7 : 0)}
            ly={() => (t > mean ? -0.6 : t < eq ? -0.6 : 0)}
          />
          {/* each slip pours its amount into the pot; then nine equal parts come back */}
          {t > add - 0.2 &&
            t < forty &&
            [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
              const [x, y] = tread(...SPOTS[i]),
                n = NINE[i] / 10000;
              return (
                <g key={i}>
                  {[...Array(n)].map((_, k) => {
                    const p = pr(t, add - 0.1 + i * 0.05 + k * 0.07, add + 0.5 + i * 0.05 + k * 0.07, eio);
                    return p > 0 && p < 1 ? <circle key={k} cx={mix(x, pot[0], p)} cy={mix(y - 70, pot[1] - 200, p) - Math.sin(p * Math.PI) * 190} r={13} fill={HONEY} stroke={INK} strokeWidth={4} /> : null;
                  })}
                  {[0, 1, 2, 3].map((k) => {
                    const p = pr(t, eq + 0.1 + k * 0.1, eq + 0.8 + k * 0.1, eio),
                      e = even(i);
                    return p > 0 && p < 1 ? <circle key={'b' + k} cx={mix(pot[0], e[0], p)} cy={mix(pot[1] - 190, e[1] - 70, p) - Math.sin(p * Math.PI) * 170} r={13} fill={HONEY} stroke={INK} strokeWidth={4} /> : null;
                  })}
                </g>
              );
            })}
          {t < that + 0.4 && (
            <g opacity={1 - pr(t, forty - 0.35, forty - 0.1)}>
              <GlassPot t={t} x={pot[0]} y={pot[1]} s={1.2 * popIn(t, 46.05)} level={lev} lid={during(t, add, tot)} mood={t > tot ? 'happy' : 'happy2'} />
              <Card t={t} a={tot} b={eq + 0.7} x={pot[0]} y={pot[1] - 330} s={60} fg={RED}>
                ₹3,60,000
              </Card>
            </g>
          )}
          {t > step - 0.05 && t < so && (
            <g>
              <Flag t={t} n="MEDIAN" x={fx - 168} y={STEP4 - 268 + 60 * (1 - pr(t, step - 0.05, step + 0.25, back))} s={0.72} a={-8} lx={0.9} o={during(t, step - 0.05, so - 0.05)} />
              <Flag t={t} n="MODE" x={fx + 168} y={STEP4 - 268 + 60 * (1 - pr(t, step + 0.08, step + 0.38, back))} s={0.72} a={8} lx={-0.9} o={during(t, step + 0.08, so - 0.05)} />
            </g>
          )}
          {t > mean && <Flag t={t} n="MEAN" x={fx} y={mix(STEP4 - 560, STEP4, plant)} s={1.02} pole={280} mood={t > step ? 'happy' : 'calm'} />}
        </Place>
        <Pop t={t} a={forty} b={that + 0.1} x={900} y={250} s={110} c={GOLD}>
          ₹40,000 each
        </Pop>
        <Small t={t} a={0} b={so} x={1740} y={70}>
          INVENTED FIGURES
        </Small>
      </Shot>
      <Shot t={t} a={so}>
        <Room
          v={w}
          behind={
            <g>
              <PriceSign t={t} x={960} y={380} rear="₹40" turn={pr(t, f2 - 0.15, f2 + 0.35, eio)} />
              <AtSign t={t} mood="happy" />
            </g>
          }
        >
          <Kettle t={t} x={330} y={816} s={1} sing={pr(t, ket, ket + 0.4)} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Cup key={i} t={t} x={560 + i * 124} y={814} s={0.86} sit={1} seed={i} mood={t > f2 ? 'happy' : 'happy2'} lx={-0.5} ly={-0.7} />
          ))}
        </Room>
        <Layer v={w}>
          {[4, 0, 2, 5].map((i, k) => (
            <Bundle key={i} t={t} i={i} x={1180 + k * 210} y={1300} s={1.05} rear up={t > f2 + 0.2 ? pr(t, f2 + 0.2 + k * 0.06, f2 + 0.5 + k * 0.06, back) * 0.9 : 0} />
          ))}
        </Layer>
      </Shot>
    </g>
  );
};

/* 5  Then a very long car gives a very small cough, and dies. Its owner needs a lift. He makes buttons. You are probably wearing some of him. */
const S5: React.FC<T> = ({t}) => {
  const long = wd(5, 'long'),
    cough = wd(5, 'cough'),
    dies = wd(5, 'dies'),
    its = wd(5, 'its') - 0.2,
    but = wd(5, 'buttons'),
    you = wd(5, 'you') - 0.1,
    wear = wd(5, 'wearing');
  const x = mix(-260, 1640, pr(t, 57.8, dies - 0.1, (q) => 1 - (1 - q) ** 1.7)),
    sag = kf(t, [[dies, 0], [dies + 0.2, 1.25], [dies + 0.45, 0.9]]);
  const v = knock(fly(t, [[57.9, 820, 620, 1.22], [long + 0.4, 960, 600, 1.05], [its, 1000, 620, 1.08]]), t, dies, 10);
  const u = fly(t, [[its, 1000, 620, 1.2], [but - 0.1, 1130, 640, 1.42], [but + 0.5, 1130, 640, 1.5]]);
  const RX = 1290,
    RY = 1062,
    RH = 760,
    [bx, by] = proj(u, ...hand('richhail', RX, RY, RH, 372, 470));
  const w = fly(t, [[but, 960, 560, 1.25], [you, 960, 560, 1.06], [LE(5) + 0.6, 960, 580, 1.02]]);
  const hub = pr(t, dies + 0.15, its + 0.1, lin);
  return (
    <g>
      <Paint />
      <Shot t={t} b={its}>
        <Place id="hilltop" v={v} d={1}>
          <LongCar t={t} x={x} y={1052} s={1.2} len={4300} roll={x} sag={sag} asleep={t > dies ? 1 : 0} mood={t > cough - 0.5 ? 'ill' : 'calm'} capOff={t > dies + 0.15} />
          {t > dies + 0.15 && <Hubcap x={mix(1316, 1870, hub)} y={1010 - Math.abs(Math.sin(hub * 9)) * 60 * (1 - hub)} turn={hub * 900} />}
          <Poof t={t} a={cough} x={x - 60} y={840} r={86} n={8} c="#7b7688" />
          <Poof t={t} a={dies + 0.1} x={1310} y={1040} r={110} n={10} c="#fff" />
          <Poof t={t} a={dies + 0.1} x={600} y={1040} r={110} n={10} c="#fff" seed={3} />
        </Place>
      </Shot>
      <Shot t={t} a={its} b={you}>
        <Place id="hilltop" v={u} d={1}>
          <LongCar t={t} x={1840} y={1010} s={1} len={4000} sag={0.9} asleep={1} mood="ill" capOff />
          <Sh x={RX} y={RY + 2} w={130} />
          <Person t={t} id="richhail" x={RX} y={RY} gh={RH} mood={t > but - 0.3 ? 'happy' : 'calm'} lx={-0.8} />
          <Sh x={690} y={RY + 2} w={130} />
          <Person t={t} id="zoyaguide" x={690} y={RY} gh={700} mood="happy" lx={0.9} ly={-0.1}>
            <TourFlag t={t} />
          </Person>
        </Place>
      </Shot>
      <Iris id="i5" x={bx} y={by} p={pr(t, but + 0.1, but + 0.62, ei)} c="#fff">
        <Soft v={w} />
        <Layer v={w}>
          {[4, 0, 1, 3, 5].map((i, k) => (
            <g key={i}>
              <Bundle t={t} i={i} x={200 + k * 380} y={1130} s={1.75} ly={t > wear - 0.1 && t < wear + 0.75 ? 1 : 0} lx={t > wear + 0.75 ? (k % 2 ? 1 : -1) : 0} mood={t > wear + 0.75 ? 'shock' : 'calm'} />
              {[0, 1, 2].map((n) => (
                <Button key={n} x={200 + k * 380 + 2} y={742 + n * 112} r={34 * popIn(t, wear - 0.15 + k * 0.07 + n * 0.05)} a={n * 20} />
              ))}
            </g>
          ))}
          {/* the one button that we came through */}
          <Button x={960} y={560} r={mix(900, 0, pr(t, but + 0.35, you + 0.25, eio))} a={-t * 30} />
        </Layer>
      </Iris>
    </g>
  );
};

/* 6  So, a tenth slip: ten crore a month. Mrs Pinto adds again, divides by ten, and turns her sign around. One tea: ten thousand and thirty-six rupees. */
/** passengers seen from behind, at the counter */
const Backs: React.FC<{t: number; v: View; who?: number[]; x0?: number; dx?: number; y?: number; up?: (k: number) => number; s?: number; a?: (k: number) => number}> = ({t, v, who = [4, 0, 2, 5], x0 = 1180, dx = 210, y = 1300, up = () => 0, s = 1.05, a = () => 0}) => (
  <Layer v={v}>
    {who.map((i, k) => (
      <Bundle key={i} t={t} i={i} x={x0 + k * dx} y={y} s={s} rear up={up(k)} a={a(k)} />
    ))}
  </Layer>
);
const S6: React.FC<T> = ({t}) => {
  const tenth = wd(6, 'tenth'),
    ten = wd(6, 'ten') - 0.15,
    cr = wd(6, 'crore'),
    mrs = wd(6, 'mrs') - 0.2,
    add = wd(6, 'adds'),
    div = wd(6, 'divides'),
    dt = wd(6, 'ten', 2),
    turns = wd(6, 'turns') - 0.15,
    ten3 = wd(6, 'ten', 3),
    and = wd(6, 'and', 2);
  const v = fly(t, [[67.8, 880, 560, 1.16], [tenth, 860, 560, 1.1], [ten, 760, 540, 1.16], [cr + 0.4, 960, 540, 1.02]]);
  const cx = mix(-260, 620, pr(t, 67.8, tenth + 0.35, (q) => q)),
    un = kf(t, [[ten - 0.15, 0.1], [ten + 0.05, 0.36], [cr + 0.02, 0.4], [cr + 0.16, 0.68], [cr + 0.3, 0.7], [cr + 0.46, 1.04], [cr + 0.6, 1]]);
  const u = fly(t, [[mrs, 960, 560, 1.12], [div - 0.1, 960, 550, 1.06], [dt + 0.2, 960, 540, 1.0]]);
  const w = knock(fly(t, [[turns, 940, 470, 1.24], [ten3, 930, 450, 1.3], [LE(6) + 1, 940, 430, 1.42]]), t, ten3 + 0.05, 9);
  const fill = pr(t, add - 0.1, div - 0.1, eio),
    share = pr(t, div, dt + 0.15, eio);
  return (
    <g>
      <Paint />
      <Shot t={t} b={mrs}>
        <Soft v={v} />
        <Layer v={v}>
          <Marble y={800} />
          {[...Array(9)].map((_, i) => {
            const back2 = pr(t, cr, cr + 0.35, eo) * 60;
            return <Cup key={i} t={t} x={1040 + (i % 5) * 178 + (i > 4 ? 84 : 0) + back2} y={i > 4 ? 848 : 920} s={1.12} seed={i} lx={-1} mood={t > cr ? 'shock' : 'happy2'} />;
          }).reverse()}
          <Cup t={t} x={cx} y={930} s={1.6} slip={RICHSLIP} roll={un} mast={90} fs={50} go={t < tenth + 0.35 ? 1 : 0} mood="happy2" lx={0.6} seed={9} scarf />
        </Layer>
        <Pop t={t} a={cr + 0.3} x={620} y={230} s={120} c={GOLD}>
          ₹10 crore
        </Pop>
      </Shot>
      <Shot t={t} a={mrs} b={turns}>
        <Soft v={u} />
        <Layer v={u}>
          <Marble y={860} />
          <g transform={`translate(${mix(960, 960, share)} 0)`} opacity={1 - pr(t, div + 0.1, div + 0.35)}>
            <GlassPot t={t} x={0} y={930} s={2.5 * (1 - 0.3 * share)} level={0.2 + fill * 0.86} lid={fill} mood={fill > 0.6 ? 'shock' : 'happy2'} />
          </g>
          {t > add - 0.1 &&
            t < div &&
            [...Array(26)].map((_, i) => {
              const p = pr(t, add - 0.1 + i * 0.03, add + 0.35 + i * 0.03, lin);
              return p > 0 && p < 1 ? <Gold key={i} x={mix(200 + rnd(i) * 1500, 960 + (rnd(i * 3) - 0.5) * 120, p)} y={mix(-120, 470, p * p)} r={30} /> : null;
            })}
          {t > div - 0.02 &&
            [...Array(10)].map((_, i) => (
              <Glass key={i} t={t} n={i} x={177 + i * 174} y={mix(1500, 934, pr(t, div - 0.02 + i * 0.03, div + 0.3 + i * 0.03, back))} w={132} h={560} level={0.9 * pr(t, div + 0.3, dt + 0.15, eio)} />
            ))}
          {t > div - 0.02 &&
            [...Array(10)].map((_, i) => (
              <g key={i} opacity={pr(t, dt, dt + 0.2)}>
                <Txt x={177 + i * 174} y={885} s={50}>
                  {String(i + 1)}
                </Txt>
              </g>
            ))}
        </Layer>
        <Card t={t} a={div - 0.35} b={div + 0.1} x={960} y={200} s={72} fg={RED}>
          ₹10,03,60,000
        </Card>
        <Pop t={t} a={dt} x={960} y={190} s={118} c={GOLD}>
          ₹1,00,36,000 each
        </Pop>
      </Shot>
      <Shot t={t} a={turns}>
        <Room
          v={w}
          behind={
            <g>
              <PriceSign t={t} x={960} y={380} front="₹40" rear="₹10,036" turn={3 * pr(t, turns + 0.1, ten3 + 0.1, (q) => 1 - (1 - q) ** 2.4)} swing={sn(t, 0.5) * 3 * during(t, turns, ten3 + 0.5, 0.4)} />
              <AtSign t={t} mood={t > ten3 ? 'calm' : 'happy'} />
              {t > and + 0.5 && (
                <g transform={`translate(${898 + sn(t, 0.36) * 9} ${448 + sn(t, 0.18) * 4}) scale(${popIn(t, and + 0.5)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                  <path d="M-34 -14Q-20 -34 4 -26Q36 -34 40 -4Q48 26 14 28Q-22 40 -36 18Q-48 4 -34 -14Z" fill="url(#g-honey)" />
                  <path d="M-16 -8q14 10 34 2" fill="none" strokeWidth={3} />
                </g>
              )}
            </g>
          }
        >
          <Kettle t={t} x={330} y={816} s={1} sing={1 - pr(t, ten3, ten3 + 0.15)} />
          {[...Array(10)].map((_, i) => (
            <Cup key={i} t={t} x={540 + i * 118} y={814} s={0.84} sit={1} seed={i} mood={t > ten3 ? 'shock' : 'happy2'} lx={-0.2} ly={-1} scarf={i === 9} />
          ))}
        </Room>
        <Backs t={t} v={w} a={(k) => (t > ten3 + 0.2 ? (k % 2 ? 5 : -5) * pr(t, ten3 + 0.2, ten3 + 0.5) : 0)} up={() => 0} />
      </Shot>
    </g>
  );
};

/* 7  But the average passenger is rich now! Everybody feels wonderful, until they open their purses. It is cash only here, and the cash has not heard the news. */
const S7: React.FC<T> = ({t}) => {
  const avg = wd(7, 'average'),
    rich = wd(7, 'rich'),
    unt = wd(7, 'until') - 0.1,
    pur = wd(7, 'purses'),
    it = wd(7, 'it') - 0.2,
    cash = wd(7, 'cash'),
    heard = wd(7, 'heard'),
    news = wd(7, 'news');
  const v = fly(t, [[79, 960, 520, 1.3], [rich, 960, 540, 1.05], [unt, 990, 540, 1.1]]);
  const u = fly(t, [[unt, 1000, 560, 1], [pur, 960, 580, 1.08], [it, 950, 620, 1.3]]);
  const w = fly(t, [[it, 960, 560, 1.1], [heard, 960, 560, 1.03], [LE(7) + 0.8, 960, 560, 1.06]]);
  const jump = Math.abs(Math.sin((t - rich) * 4.4)) * (t > rich - 0.1 ? 1 : 0.15);
  const LADY: [number, number, number] = [900, 1690, 1330];
  return (
    <g>
      <Paint />
      <Shot t={t} b={unt}>
        <Room v={v} />
        <Glow x={960} y={400} r={1250} c="#ffe48a" o={0.4 * pr(t, avg, rich)} />
        <Layer v={v}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const x = [150, 380, 1660, 1440, 1860, 1220, 30][i],
              y = [1290, 1240, 1290, 1240, 1240, 1300, 1250][i],
              j = Math.abs(Math.sin((t - rich) * 4.4 + i * 0.8)) * (t > rich ? 34 : 4);
            return <Bundle key={i} t={t} i={i} x={x} y={y - j} s={1.08} mood="happy" up={t > rich ? 0.9 : 0} upR={t > rich + 0.1 ? 0.9 : 0} crown={popIn(t, rich - 0.1 + i * 0.05)} />;
          })}
          <Person t={t} id="ladypurse" x={990} y={1330 - jump * 16} gh={960} mood="happy" lx={-0.4} ly={-0.5} />
          <Person t={t} id="mancheer" x={690} y={1330 - jump * 110} gh={960} mood="laugh" a={sn(t, 0.7) * 2} />
        </Layer>
        <Confetti t={t} a={rich} x={960} y={200} n={110} v={1700} g={500} life={5} />
        <Card t={t} a={avg} x={960} y={200} s={74} c="#fff7d6" fg="#7a4a08">
          average: ₹1,00,36,000
        </Card>
      </Shot>
      <Shot t={t} a={unt} b={it}>
        <Soft v={u} />
        <Layer v={u}>
          {/* everything stops in the air; the crowns come down very slowly */}
          <Confetti t={rich + 1.1 + (t - unt) * 0.06} a={rich} x={960} y={260} n={90} v={1500} g={500} life={5} />
          <Bundle t={t} i={5} x={330} y={1240} s={1.3} lx={0.8} ly={0.4} mood={t > pur ? 'sad' : 'calm'} />
          <Bundle t={t} i={2} x={1560} y={1240} s={1.3} lx={-0.8} ly={0.4} mood={t > pur ? 'sad' : 'calm'} />
          {[[330, 540], [1560, 520], [1240, 200], [620, 160]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x + sn(t, 2.4, i * 0.3) * 24} ${y + (t - unt) * 34 + (i > 1 ? 60 : 0)}) rotate(${sn(t, 2.4, i * 0.3 + 0.2) * 24})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
              <path d="M-52 0L-60 -57L-26 -29L0 -73L26 -29L60 -57L52 0Z" fill="url(#g-gold)" />
            </g>
          ))}
          <Person t={t} id="ladypurse" x={LADY[0]} y={LADY[1]} gh={LADY[2]} mood={t > pur ? 'worry' : 'calm'} lx={0.6} ly={0.9} />
        </Layer>
      </Shot>
      <Shot t={t} a={it}>
        <Layer v={w}>
          {/* inside the purse, looking at the back lining */}
          <rect x={-200} y={-200} width={2320} height={1500} fill="#f4c9a4" />
          {[...Array(13)].map((_, i) => (
            <path key={i} d={`M${-100 + i * 180} 120Q${-150 + i * 180} 640 ${-90 + i * 180} 1200`} stroke="#e3ab80" strokeWidth={12} fill="none" />
          ))}
          <path d="M-200 -200H2120V120Q960 270 -200 120Z" fill="#fff8ea" />
          <path d="M-200 96Q960 250 2120 96" stroke={INK} strokeWidth={66} fill="none" />
          <path d="M-200 96Q960 250 2120 96" stroke="#e3b04c" strokeWidth={48} fill="none" />
          <path d="M-200 84Q960 238 2120 84" stroke="#fff0b8" strokeWidth={10} fill="none" />
          <path d="M-200 960Q960 1060 2120 960V1300H-200Z" fill="#e6b083" stroke={INK} strokeWidth={6} />
          <Note t={t} x={1410} y={820} s={1.35} a={10} n="20" c="pink" shut={1} />
          <Button x={420} y={930} r={78} a={14} />
          <Note t={t} x={900} y={700 + sn(t, 2.6) * 6 - 22 * during(t, news - 0.1, news + 0.35)} s={2.3} a={kf(t, [[it, -5], [news - 0.1, -5], [news + 0.15, 4], [news + 0.5, -14]])} n="50" shut={t > heard && t < news + 0.35 ? 0 : 1} lx={t < news ? 0.9 : -0.6} />
          {t < heard && [0, 1, 2].map((i) => {
            const q = (t * 0.5 + i / 3) % 1;
            return (
              <g key={i} opacity={Math.sin(q * Math.PI)}>
                <Txt x={1190 + q * 90} y={520 - q * 190} s={44 + q * 50} c="#fff">
                  z
                </Txt>
              </g>
            );
          })}
          {/* the news drops in */}
          <g transform={`translate(${mix(1900, 1440, pr(t, heard - 0.1, news, eo))} ${mix(-260, 410, pr(t, heard - 0.1, news, eo))}) rotate(${mix(40, 7, pr(t, heard - 0.1, news, eo)) + sn(t, 2) * 1.5}) scale(1.15)`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <path d="M-270 -150H270V160H-270Z" fill="#fff" />
            <path d="M0 -150V160" strokeWidth={3} opacity={0.4} />
            <rect x={-246} y={-130} width={492} height={66} fill={RED} strokeWidth={3} />
            <Txt x={0} y={-80} s={50}>
              NEWS
            </Txt>
            <Txt x={0} y={-6} s={46} c={INK}>
              YOU ARE RICH!
            </Txt>
            <Txt x={0} y={52} s={40} c={RED}>
              (on average)
            </Txt>
            <path d="M-230 92H-30M-230 122H-60M30 92H230M30 122H200" strokeWidth={6} stroke="#b9c2d0" />
          </g>
        </Layer>
        <Card t={t} a={cash} b={heard + 0.1} x={520} y={330} s={84} fg={RED} r={-4}>
          CASH ONLY
        </Card>
      </Shot>
    </g>
  );
};

/* 8  The billionaire never carries money. He has people for that. They are in the other car. */
const S8: React.FC<T> = ({t}) => {
  const nev = wd(8, 'never'),
    mon = wd(8, 'money') - 0.1,
    ppl = wd(8, 'people'),
    they = wd(8, 'they') - 0.2,
    oth = wd(8, 'other');
  const v = fly(t, [[89.6, 960, 560, 1.25], [nev, 960, 560, 1.08], [mon + 0.4, 960, 600, 1.16], [they, 960, 560, 1.12]]);
  const u = fly(t, [[they, 1000, 600, 1.12], [LE(8) + 0.8, 900, 600, 1.06]]);
  const out = pr(t, mon, mon + 0.35, back);
  const m = pr(t, mon + 0.15, they, lin);
  const pocket = (x: number, d: number) => (
    <g transform={`translate(${x} 596) scale(${d} ${out})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <path d={`M-44 0Q-56 70 -30 ${112 + sn(t, 1.4) * 5}Q4 134 34 ${110 + sn(t, 1.4) * 5}Q54 66 44 0Z`} fill="#fff8ea" />
      <path d="M-22 14Q-28 60 -14 92M14 12Q20 54 10 92" fill="none" strokeWidth={3} opacity={0.45} />
    </g>
  );
  return (
    <g>
      <Paint />
      <Shot t={t} b={they}>
        <Soft v={v} />
        <Layer v={v}>
          <Bundle t={t} i={1} x={300} y={1240} s={1.25} lx={0.9} />
          <Bundle t={t} i={6} x={1640} y={1240} s={1.25} lx={-0.9} />
          <Person t={t} id="richsorry" x={960} y={1530} gh={1290} mood="worry" lx={0.5 * sn(t, 2.6)}>
            {out > 0.02 && pocket(318, 1)}
            {out > 0.02 && pocket(532, -1)}
          </Person>
          {t > mon + 0.15 && <Moth t={t} x={mix(850, 540, m) + sn(t, 0.9) * 46} y={mix(860, 210, m) + sn(t, 0.7) * 34} s={1.7} />}
          {t > mon + 0.2 && <Button x={mix(1080, 1330, pr(t, mon + 0.2, ppl + 0.3, lin))} y={kf(t, [[mon + 0.2, 850], [mon + 0.4, 800], [mon + 0.75, 1010], [mon + 0.95, 930], [ppl + 0.3, 1230]])} r={44} a={t * 200} />}
        </Layer>
      </Shot>
      <Shot t={t} a={they}>
        <Place id="hilltop" v={u} d={1}>
          <Bus t={t} x={760} y={1000} s={0.95} riders={[]} lx={t < oth + 0.3 ? 0.9 : -0.9} ly={0.2} />
          <Person t={t} id="zoyawalk" x={1500} y={1010} gh={430} mood="calm" lx={0.9} />
          <LongCar t={t} x={mix(1500, -2100, pr(t, they, LE(8) + 0.9, lin))} y={1066} s={1.02} len={2500} flip hands roll={t * 700} />
          {[0, 1, 2, 3].map((i) => {
            const x = mix(1500, -2100, pr(t, they, LE(8) + 0.9, lin)) + 2600 + i * 70,
              q = (t * 1.5 + i / 4) % 1;
            return <circle key={i} cx={x + q * 80} cy={1030 - q * 60} r={14 + q * 34} fill="#fff" opacity={0.8 * (1 - q)} />;
          })}
        </Place>
      </Shot>
    </g>
  );
};

/* 9  Is the sum wrong? No, it is perfect. The mean is what each person would get if all the money were shared equally. But look around. Nobody is sharing. */
const S9: React.FC<T> = ({t}) => {
  const sum = wd(9, 'sum'),
    wrong = wd(9, 'wrong'),
    perf = wd(9, 'perfect'),
    the = wd(9, 'the', 2) - 0.2,
    each = wd(9, 'each'),
    all = wd(9, 'all'),
    sh = wd(9, 'shared'),
    eq = wd(9, 'equally'),
    but = wd(9, 'but'),
    nob = wd(9, 'nobody'),
    shg = wd(9, 'sharing');
  const v = knock(fly(t, [[96, 960, 500, 1.1], [wrong, 900, 430, 1.32], [perf, 960, 440, 1.26], [the, 960, 470, 1.2]]), t, perf + 0.05, 10);
  const u = fly(t, [[the, 960, 560, 1.12], [all, 960, 560, 1.03], [but, 960, 560, 1.0], [nob - 0.2, 960, 560, 1.0], [shg - 0.1, 1140, 520, 1.1], [LE(9) + 0.7, 1220, 500, 1.2]]);
  const st = perf - 0.05,
    stamp = pr(t, st - 0.12, st + 0.06, ei);
  const cup = (i: number) => 150 + i * 180;
  const gone = (i: number) => shg - 0.25 + i * 0.05;
  return (
    <g>
      <Paint />
      <Shot t={t} b={the}>
        <Room
          v={v}
          behind={
            <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
              {[-1, 1].map((d) => (
                <path key={d} d={`M${900 + d * 260} 230V-60`} stroke="#c98f2f" strokeWidth={9} />
              ))}
              <rect x={540} y={222} width={720} height={330} rx={28} fill="url(#g-brass)" />
              <rect x={560} y={242} width={680} height={290} rx={18} fill="#fffdf6" />
              <Txt x={900} y={322} s={70} c={INK}>
                ₹10,03,60,000
              </Txt>
              <Txt x={900} y={404} s={62} c={BLUE}>
                ÷ 10 people
              </Txt>
              <path d="M620 426H1180" />
              <Txt x={900} y={508} s={74} c={RED}>
                ₹1,00,36,000
              </Txt>
              <Person t={t} id="zoyathink" x={1500} y={1070} gh={800} mood={t > perf ? 'happy' : 'think'} lx={-0.9} ly={-0.2} />
              <Person t={t} id="pintotray" x={330} y={1062} gh={800} flip mood={t > perf - 0.2 ? 'happy' : 'sly'} lx={0.9} />
            </g>
          }
        >
          {t < perf - 0.1 && <Magnifier x={kf(t, [[96, 1300], [sum, 1060], [wrong, 800], [wrong + 0.7, 900], [perf - 0.15, 1010]])} y={kf(t, [[96, 300], [sum, 300], [wrong, 380], [wrong + 0.7, 480], [perf - 0.15, 480]])} />}
          {t > st - 0.12 && (
            <g transform={`translate(1225 260) scale(${mix(3.4, 1.15, stamp)}) rotate(-8)`} opacity={cl(stamp * 3)} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
              <circle r={84} fill="url(#g-gold)" />
              <circle r={68} fill="none" stroke="#c98a1a" strokeWidth={5} />
              <path d="M-36 4L-10 32L40 -28" fill="none" strokeWidth={18} stroke="#2f8f4e" />
            </g>
          )}
        </Room>
        <Pop t={t} a={perf + 0.1} x={960} y={930} s={100} c={GOLD}>
          The sum is right.
        </Pop>
      </Shot>
      <Shot t={t} a={the}>
        <Soft v={u} />
        <Layer v={u}>
          <Marble y={850} />
          {[...Array(10)].map((_, i) => {
            const last = i === 9,
              g = gone(i),
              n = last && t > nob ? mix(20, 44, pr(t, shg - 0.2, shg + 0.5, eio)) : 20 * pr(t, each + 0.1 + i * 0.05, eq - 0.4 + i * 0.05, lin);
            if (!last && t > g) return <Poof key={i} t={t} a={g} x={cup(i)} y={620} r={110} n={9} c="#ffe48a" seed={i} />;
            return <Stack key={i} x={cup(i)} y={824} n={n} w={62} o={last && t > shg - 0.2 ? 1 : 0.6} />;
          })}
          {[...Array(10)].map((_, i) => (
            <Cup key={i} t={t} x={cup(i)} y={948} s={1.18} seed={i} scarf={i === 9} arms={t > each && (t < gone(i) || (i === 3 && t < LE(9) + 0.45)) ? pr(t, each + i * 0.04, each + 0.3 + i * 0.04, back) : 0} mood={i === 9 && t > nob ? 'calm' : t > gone(i) && i !== 3 ? 'calm' : t > each ? 'happy' : 'happy2'} lx={t > nob ? cl((9 - i) / 3, 0, 1) * (i === 9 ? 0 : 1) - (i === 9 ? 0.8 : 0) : 0} ly={t > each && t < nob ? -1 : 0} />
          ))}
        </Layer>
        <Pop t={t} a={eq} b={nob + 0.2} x={960} y={190} s={104} c={GOLD}>
          ₹1,00,36,000 each
        </Pop>
        <Card t={t} a={sh - 0.1} b={nob + 0.2} x={960} y={320} s={46} fg={RED}>
          IF it were shared equally
        </Card>
      </Shot>
    </g>
  );
};

/* 10  His slip is on step ten thousand, above the clouds. The mean uses every number, so one extreme value can drag it along, past step one thousand. */
const FOOT = climb(0.0004),
  TOP = climb(1);
/** the bottom of the staircase through a lens: the same nine cups */
const FootLens: React.FC<{t: number; x: number; y: number; r: number; p: number; v: View}> = ({t, x, y, r, p, v}) => (
  <Lens x={x} y={y} r={r} id="foot" tail={proj(v, FOOT[0] + 4, FOOT[1] - 6)} p={p}>
    <g transform={`scale(${(r * 2) / 1140}) translate(-960 -565)`}>
      <Pic id="slope" x={-96} y={-54} w={2112} />
      <Stairs />
      <Nine t={t} lx={() => 0.8} ly={() => -0.8} />
    </g>
  </Lens>
);
const S10: React.FC<T> = ({t}) => {
  const step = wd(10, 'step'),
    ten = wd(10, 'ten'),
    tho = wd(10, 'thousand'),
    abv = wd(10, 'thousand') + 0.05,
    the = wd(10, 'the', 2) - 0.15,
    every = wd(10, 'every'),
    ext = wd(10, 'extreme'),
    drag = wd(10, 'drag'),
    past = wd(10, 'past') + 0.1,
    tho2 = wd(10, 'thousand', 2);
  const v = fly(t, [[107.6, 800, 740, 1.36], [step, 840, 680, 1.2], [ten + 0.2, 960, 545, 1.03]]);
  const s = fly(t, [[abv, 960, 700, 1.5], [abv + 1.2, 960, 560, 1.1], [the, 960, 540, 1.06]]);
  const u = knock(fly(t, [[the, 960, 540, 1.0], [every, 960, 540, 1.03], [ext + 0.3, 800, 640, 1.2], [drag, 640, 800, 1.5]]), t, drag, 9);
  const m = knock(fly(t, [[past, 900, 640, 1.12], [LE(10) + 0.6, 1010, 600, 1.12]]), t, tho2 + 0.05, 10);
  const show = pr(t, 107.7, ten + 0.3, lin);
  const pull = 0.10036 * pr(t, drag, past + 0.4, eio),
    [mx, my] = climb(0.0004 + pull);
  const tight = pr(t, ext, drag, eio);
  /* the flag on the high steps: it comes to rest between 1,003 and 1,004 */
  const q = pr(t, past, tho2, eo),
    fx = mix(-120, 1310, q),
    fy = Math.min(1040, 1006 - (74 * (fx - 470)) / 210);
  return (
    <g>
      <Paint />
      <Shot t={t} b={abv}>
        <Place id="mountain" v={v} d={1}>
          <LongStairs show={show} />
          {t > ten && (
            <g transform={`translate(${TOP[0]} ${TOP[1]})`}>
              <Cup t={t} x={0} y={-2} s={0.62} scarf lx={-0.6} ly={0.5} />
            </g>
          )}
          <Card t={t} a={tho - 0.35} x={1290} y={150} s={52} fg={RED}>
            step 10,000
          </Card>
        </Place>
        <FootLens t={t} v={v} x={430} y={370} r={270} p={popIn(t, 107.95)} />
        <Card t={t} a={108.3} x={430} y={690} s={42}>
          the other nine
        </Card>
      </Shot>
      <Shot t={t} a={abv} b={the}>
        <Place id="summit" v={s} d={1}>
          <HighSteps x={860} y={1034} from={10000} n={1} w={260} h={96} />
          <Cup t={t} x={990} y={940} s={2} scarf lx={sn(t, 1.9) * 0.8} ly={0.3} mood="happy2" slip={RICHSLIP} fs={38} mast={46} />
        </Place>
        {/* up through the white */}
        {[...Array(9)].map((_, i) => {
          const y = 300 + i * 90 + pr(t, abv, abv + 1.3, eo) * 1500 - rnd(i) * 300;
          return (
            <g key={i} fill="#fff" opacity={0.94}>
              <ellipse cx={(i * 260) % 2100} cy={y} rx={420} ry={140} />
              <ellipse cx={((i * 260) % 2100) + 240} cy={y - 70} rx={260} ry={150} />
            </g>
          );
        })}
      </Shot>
      <Shot t={t} a={the} b={past}>
        <Place id="mountain" v={u} d={1}>
          <LongStairs />
          {/* one thread for each slip: nine short ones, and one very long one */}
          {[...Array(9)].map((_, i) => (
            <Thread key={i} a={[mx + 78 * (1 - pull / 0.10036), my - 86]} b={[FOOT[0] - 40 + i * 11, FOOT[1] - 6]} pull={0.3 + tight * 0.7} w={3} glow={during(t, every, ext)} />
          ))}
          <Thread a={[mx + 78 * (1 - pull / 0.10036), my - 86]} b={[TOP[0], TOP[1] - 34]} pull={tight} w={5 + tight * 2} glow={during(t, every, drag + 0.3)} />
          <Cup t={t} x={TOP[0]} y={TOP[1] - 2} s={0.6} scarf lx={-0.8} ly={0.8} />
          {[...Array(9)].map((_, i) => (
            <circle key={i} cx={FOOT[0] - 40 + i * 11} cy={FOOT[1] - 4} r={6} fill="#fff" stroke={INK} strokeWidth={3} />
          ))}
          <Flag t={t} n="MODE" x={FOOT[0] - 118} y={FOOT[1] + 6} s={0.4} pole={60} lx={0.9} ly={-0.8} mood={t > drag ? 'shock' : 'calm'} />
          <Flag t={t} n="MEDIAN" x={FOOT[0] - 14} y={FOOT[1] + 6} s={0.4} pole={60} lx={0.6} ly={-0.8} mood={t > drag ? 'shock' : 'calm'} />
          <Flag t={t} n="MEAN" x={mx + 78 * (1 - pull / 0.10036)} y={my + 6} s={0.46} pole={150} hat a={t > drag ? -20 + sn(t, 0.25) * 5 : 0} mood={t > drag - 0.1 ? 'shock' : 'calm'} lx={0.8} ly={-0.8} />
        </Place>
        <Small t={t} a={every} y={990} x={1600}>
          STAIRS DRAWN TO SCALE
        </Small>
        <Pop t={t} a={every} b={ext - 0.1} x={620} y={260} s={96} c={GOLD}>
          every number pulls
        </Pop>
      </Shot>
      <Shot t={t} a={past}>
        <Place id="meadow" v={m} d={1}>
          <HighSteps x={470} y={1050} from={1000} n={6} />
          <Milestone x={300} y={1052} s={1.25}>
            1,000
          </Milestone>
          <path d="M1180 710H1330" stroke={RED} strokeWidth={7} strokeDasharray="18 12" opacity={pr(t, tho2, tho2 + 0.2)} />
          <Thread a={[fx, fy - 300]} b={[2100, -260]} pull={1 - 0.3 * pr(t, tho2, tho2 + 0.5)} w={8} />
          <Flag t={t} n="MEAN" x={fx} y={fy} s={1.35} pole={150} hat a={mix(24, 3, pr(t, tho2 - 0.2, tho2 + 0.3, back))} mood="shock" lx={0.9} ly={-0.7} />
          <Poof t={t} a={tho2} x={1310} y={710} r={120} n={10} c="#fff6e0" />
        </Place>
        <Pop t={t} a={tho2 - 0.2} x={620} y={220} s={112} c={GOLD}>
          step 1,003.6
        </Pop>
      </Shot>
    </g>
  );
};

/* 11  So the average passenger lives up there. Let us go and say hello. Nobody. Just a goat. */
const S11: React.FC<T> = ({t}) => {
  const up = wd(11, 'up'),
    hel = wd(11, 'hello') - 0.25,
    nob = wd(11, 'nobody'),
    goat = wd(11, 'just') - 0.05,
    g2 = wd(11, 'goat');
  const v = fly(t, [[118.4, 800, 760, 1.3], [up, 640, 850, 1.55], [hel, 700, 800, 1.58]]);
  const p = mix(0.0, 0.036, pr(t, 118.5, hel + 0.1, lin)),
    [zx, zy] = climb(p),
    [mx, my] = climb(0.1004);
  const w = fly(t, [[hel, 930, 560, 1.07], [nob, 960, 545, 1.03], [goat, 960, 540, 1.02]]);
  const u = fly(t, [[goat, 960, 540, 1.04], [LE(11) + 0.7, 960, 540, 1.12]]);
  const gy = mix(1500, 560, pr(t, g2 - 0.22, g2 + 0.2, back));
  return (
    <g>
      <Paint />
      <Shot t={t} b={hel}>
        <Place id="mountain" v={v} d={1}>
          <LongStairs />
          <Flag t={t} n="MEAN" x={mx} y={my + 4} s={0.42} pole={150} hat lx={-0.6} ly={0.6} />
          <Person t={t} id="zoyawalk" x={zx} y={zy + 6 - Math.abs(Math.sin(t * 8)) * 7} gh={176} a={4} mood="worry" lx={0.6} />
          {[0, 1].map((i) => {
            const q = (t * 1.3 + i / 2) % 1;
            return <circle key={i} cx={zx + 34 + q * 34} cy={zy - 150 - q * 14} r={5 + q * 12} fill="#fff" opacity={1 - q} />;
          })}
        </Place>
        <Card t={t} a={wd(11, 'average') - 0.1} b={hel} x={620} y={220} s={54}>
          the average passenger?
        </Card>
      </Shot>
      <Shot t={t} a={hel} b={goat + 0.15}>
        <Place id="meadow" v={w} d={1}>
          <HighSteps x={800} y={1050} from={1000} n={6} />
          <Flag t={t} n="MEAN" x={1640} y={710} s={1.05} pole={150} hat mood="calm" lx={-0.8} ly={0.2} />
          <Sh x={480} y={1046} w={110} />
          <Person t={t} id="zoyaguide" x={480} y={1046} gh={620} mood={t > nob ? 'think' : 'happy'} lx={t > nob ? sn(t, 1.4) : 0.8}>
            <TourFlag t={t} />
          </Person>
          {/* wind, and grass going by */}
          {[...Array(7)].map((_, i) => {
            const q = (t * 0.32 + rnd(i)) % 1;
            return <path key={i} d={`M${q * 2400 - 240} ${420 + rnd(i * 5) * 460}q60 -24 120 0t120 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8 * Math.sin(q * Math.PI)} />;
          })}
          {[...Array(9)].map((_, i) => {
            const q = (t * 0.27 + rnd(i * 3)) % 1;
            return <path key={'l' + i} d="M0 0q14 -12 26 0q-12 12 -26 0Z" fill="#7dbb4a" stroke={INK} strokeWidth={2.5} transform={`translate(${q * 2300 - 200} ${520 + rnd(i * 7) * 420 + sn(t, 1.2, i) * 30}) rotate(${t * 220 + i * 50})`} />;
          })}
        </Place>
        <Card t={t} a={hel + 0.2} b={nob + 0.1} x={1010} y={210} s={70}>
          Hello?
        </Card>
      </Shot>
      <Shot t={t} a={goat + 0.15}>
        <Place id="meadow" v={u} d={0.9} />
        <Layer v={u}>
          <path d={`M866 ${gy + 60}Q850 ${gy + 220} 720 ${gy + 330}Q640 ${gy + 440} 620 1600H1300Q1280 ${gy + 440} 1200 ${gy + 330}Q1070 ${gy + 220} 1054 ${gy + 60}Z`} fill="url(#g-goat)" stroke={INK} strokeWidth={8} />
          <GoatHead t={t} x={960} y={gy - 60} s={2.2} flower lx={0} ly={0.1} />
          <Badge x={960} y={gy + 330} s={1.9} a={-3 + sn(t, 2) * 2} />
        </Layer>
      </Shot>
    </g>
  );
};

/* 12  Leave him out, says Zoya. Mrs Pinto is shocked. He is cold, he is polite, and he is on the bus. You cannot delete a person because he spoils your sum. */
const S12: React.FC<T> = ({t}) => {
  const out = wd(12, 'out'),
    mrs = wd(12, 'mrs'),
    shk = wd(12, 'shocked'),
    he = wd(12, 'he') - 0.15,
    pol = wd(12, 'he', 2) - 0.1,
    bus = wd(12, 'and') - 0.05,
    you = wd(12, 'you') - 0.1,
    del = wd(12, 'delete'),
    per = wd(12, 'person'),
    sum = wd(12, 'sum');
  const v = knock(fly(t, [[125.8, 760, 560, 1.12], [out, 860, 600, 1.2], [mrs + 0.2, 1160, 560, 1.22], [he, 1200, 520, 1.3]]), t, shk - 0.25, 9);
  const stop = shk - 0.3,
    push = pr(t, out - 0.25, stop, (q) => 1 - (1 - q) ** 1.6),
    cx = mix(1010, 1440, push),
    zx = Math.min(cx, 1230) - 226;
  const c = t < pol ? fly(t, [[he, 900, 560, 1.18], [pol, 900, 545, 1.24]]) : t < bus ? fly(t, [[pol, 930, 500, 1.32], [bus, 940, 490, 1.38]]) : fly(t, [[bus, 890, 500, 1.5], [you, 890, 490, 1.58]]);
  const w = knock(fly(t, [[you, 960, 520, 1.08], [del, 960, 500, 1.16], [per, 960, 520, 1.12], [LE(12) + 0.7, 940, 540, 1.08]]), t, per, 9);
  const er = kf(t, [[you, 1900], [del, 1330], [per - 0.05, 1130], [per + 0.12, 1150], [sum + 0.1, 1560], [sum + 1, 1640]]);
  return (
    <g>
      <Paint />
      <Shot t={t} b={he}>
        <Room
          v={v}
          behind={
            <g>
              <Person t={t} id="pintoshock" x={mix(1960, 1640, pr(t, mrs - 0.2, shk - 0.2, eo))} y={1062} gh={800} flip mood="shock" lx={-0.8} ly={0.5} />
            </g>
          }
        >
          {[...Array(9)].map((_, i) => (
            <Cup key={i} t={t} x={215 + i * 84} y={808 + (i % 2) * 8} s={0.7} seed={i} lx={0.9} mood={t > out ? 'shock' : 'happy2'} />
          ))}
          <Cup t={t} x={cx} y={816} s={1.12} scarf lx={t > shk - 0.2 ? 0.8 : -0.8} ly={t > shk - 0.2 ? -0.6 : 0} mood={t > stop ? 'shock' : 'happy2'} a={t > out && t < stop ? -7 : 0} slip={RICHSLIP} mast={60} fs={38} />
          <Poof t={t} a={stop} x={1500} y={806} r={70} n={7} c="#fff" />
        </Room>
        <Layer v={v}>
          <Person t={t} id="zoyawalk" x={zx} y={1062 + 34} gh={790} mood={t > shk - 0.2 ? 'shock' : 'calm'} lx={0.8} />
        </Layer>
        <Pop t={t} a={shk - 0.25} x={1010} y={250} s={150} c="#fff" edge={RED} r={-5}>
          NO!
        </Pop>
      </Shot>
      <Shot t={t} a={he} b={you}>
        <Coach
          t={t}
          v={c}
          who={[
            {seat: 0, i: 0, lx: 1},
            {seat: 1, i: 1, lx: 1},
            {seat: 3, i: 2, lx: -1},
            {seat: 4, i: 3, lx: -1},
            {
              seat: RICHSEAT,
              rich: true,
              mood: t < pol ? 'worry' : t < bus ? 'calm' : 'laugh',
              lx: t < pol ? 0 : t < bus ? 0.9 : 0,
              ly: t < bus ? 0.2 : 0,
              kids: t < pol && (
                <g>
                  <ellipse cx={341} cy={184} rx={12} ry={11} fill="#6fa4f2" opacity={0.85} />
                  {[0, 1].map((i) => {
                    const q = (t * 0.9 + i / 2) % 1;
                    return <circle key={i} cx={318 - q * 90} cy={214 - q * 18} r={8 + q * 26} fill="#fff" opacity={0.95 * (1 - q)} />;
                  })}
                </g>
              ),
            },
          ]}
        >
          {t > pol && t < bus && (
            <g>
              <Fly t={t} x={mix(1180, 1075, pr(t, pol, pol + 0.4, eo)) + sn(t, 0.7) * 5} y={mix(330, 452, pr(t, pol, pol + 0.4, eo)) + sn(t, 0.5) * 5} s={1.5} />
              <Card t={t} a={pol + 0.35} x={1090} y={330} s={34}>
                After you.
              </Card>
            </g>
          )}
          {t > bus &&
            [...Array(6)].map((_, i) => {
              const q = (t * 0.9 + i / 6) % 1,
                g = i * 1.05 + 0.4;
              return <path key={i} d="M0 -16L5 -5L16 0L5 5L0 16L-5 5L-16 0L-5 -5Z" fill="#ffd34a" stroke={INK} strokeWidth={3} transform={`translate(${880 + Math.cos(g) * (120 + q * 90)} ${470 - Math.abs(Math.sin(g)) * (110 + q * 110)}) scale(${1.5 * Math.sin(q * Math.PI)})`} />;
            })}
        </Coach>
        <Pop t={t} a={wd(12, 'cold')} b={pol + 0.05} x={420} y={250} s={100}>
          cold
        </Pop>
        <Pop t={t} a={wd(12, 'polite')} b={bus + 0.05} x={420} y={250} s={100}>
          polite
        </Pop>
        <Pop t={t} a={wd(12, 'bus') - 0.1} b={you} x={440} y={250} s={100} c={GOLD}>
          on the bus
        </Pop>
      </Shot>
      <Shot t={t} a={you}>
        <Room
          v={w}
          behind={
            <g>
              <Person t={t} id="richsorry" x={850} y={1090} gh={830} mood={t > per ? 'calm' : 'worry'} lx={t > per ? 0.6 : 0.9} ly={-0.2} />
            </g>
          }
        >
          <Clock t={t} x={330} y={690} s={0.98} left={10} />
        </Room>
        <Layer v={w}>
          <g opacity={1}>
            <Eraser t={t} x={er} y={480 + sn(t, 0.2) * 10 * during(t, del - 0.3, per)} s={2.3} a={-10 + 18 * pr(t, per, sum)} mood={t > per ? 'shock' : 'happy2'} />
          </g>
          {t > per - 0.4 && <Person t={t} id="pintoshock" x={mix(260, 760, pr(t, per - 0.4, per, eo))} y={1230} gh={940} mood={t > sum ? 'calm' : 'shock'} lx={0.9} />}
        </Layer>
      </Shot>
    </g>
  );
};

/* The line on the counter: ten cups in order, the same distance apart. Scenes 13 to 15 look at it. */
const LX = (i: number) => 150 + i * 175,
  LY = 946,
  LMY = 846, // the edge of the marble
  MID = (LX(4) + LX(5)) / 2;
const Line: React.FC<{t: number; at?: (i: number) => XY; sit?: (i: number) => number; mood?: (i: number) => any; lx?: (i: number) => number; ly?: (i: number) => number; go?: number; nums?: number; last?: any; big?: (i: number) => number; hot?: (i: number) => number}> = ({t, at = (i) => [LX(i), LY], sit = () => 0, mood = () => 'happy2', lx = () => 0, ly = () => 0, go = 0, nums = 1, last = {}, big = () => 1, hot = () => 0}) => (
  <g>
    {[...Array(10)].map((_, i) => {
      const [x, y] = at(i),
        k = sit(i);
      return (
        <g key={i}>
          {hot(i) > 0 && <Glow x={x} y={y - 60} r={210} c="#7fb6ff" o={0.9 * hot(i)} />}
          <Cup t={t} x={x} y={y} s={1.04 * big(i)} sit={k} shut={k > 0.6 && i !== 9 ? 1 : 0} slip={i < 9 ? inr(NINE[i]) : RICHSLIP} mast={i === 9 ? 112 : 34} fs={32} seed={i} scarf={i === 9} mood={mood(i)} lx={lx(i)} ly={ly(i)} go={go} {...(i === 9 ? last : {})} />
          {nums > 0 && (
            <g transform={`translate(${LX(i)} 1008) scale(${popIn(t, nums + i * 0.04)})`}>
              <circle r={25} fill={hot(i) > 0 ? BLUE : '#fff'} stroke={INK} strokeWidth={4} />
              <Txt x={0} y={12} s={32} c={hot(i) > 0 ? '#fff' : INK}>
                {String(i + 1)}
              </Txt>
            </g>
          )}
        </g>
      );
    })}
  </g>
);
/** Zoya from the left and her mirror image from the right, one finger each, behind the counter */
const Two: React.FC<{t: number; l: number; r: number; o?: number; walk?: number; mood?: any}> = ({t, l, r, o = 1, walk = 0, mood = 'calm'}) => {
  const b = Math.abs(Math.sin(t * 8)) * 8 * walk;
  return (
    <g opacity={o}>
      <Person t={t} id="zoyawalk" x={l - 257} y={1130 - b} gh={900} mood={mood} lx={0.6} ly={0.5} />
      <g opacity={0.8}>
        <Person t={t} id="zoyawalk" x={r + 257} y={1130 - b} gh={900} mood={mood} lx={-0.6} ly={0.5} flip />
      </g>
    </g>
  );
};

/* 13  Then don't ask how much. Ask who is in the middle. Ten slips line up, smallest to biggest, and Zoya walks in from both ends. */
const S13: React.FC<T> = ({t}) => {
  const much = wd(13, 'much'),
    ask = wd(13, 'ask', 2),
    midd = wd(13, 'middle'),
    ten = wd(13, 'ten') - 0.25,
    line = wd(13, 'line'),
    zo = wd(13, 'zoya') - 0.2,
    both = wd(13, 'both');
  const v = fly(t, [[137.7, 960, 560, 1.2], [much, 960, 540, 1.08], [ten, 960, 520, 1.14]]),
    u = fly(t, [[ten, 960, 590, 1.05], [line + 0.5, 960, 560, 1], [zo, 960, 560, 1], [LE(13) + 0.6, 960, 570, 1.04]]);
  const mixed = [5, 9, 2, 7, 0, 4, 8, 1, 6, 3]; // where each cup stands at first
  const at = (i: number): XY => hop(t, line - 0.2 + (i % 5) * 0.09, 0.62, [LX(mixed[i]), LY], [LX(i), LY], i % 2 ? 150 : 60);
  const A = [zo + 0.35, both - 0.35, both + 0.1, both + 0.55],
    stepx = (k: number) => kf(t, [[zo - 0.1, -500], [A[0], LX(0)], [A[1], LX(1)], [A[2], LX(2)], [A[3], LX(3)], [A[3] + 0.5, LX(4)]]) * (k ? -1 : 1);
  const l = stepx(0),
    r = 1875 - l;
  const pop = much + 0.35;
  return (
    <g>
      <Paint />
      <Shot t={t} b={ten}>
        <Soft v={v} />
        <Glow x={960} y={340} r={620} c="#8ec5ff" o={0.75 * pr(t, midd - 0.1, midd + 0.3)} />
        <Layer v={v}>
          <Bundle t={t} i={0} x={250} y={1230} s={1.25} lx={0.8} ly={-0.4} />
          <Bundle t={t} i={6} x={1680} y={1230} s={1.25} lx={-0.8} ly={-0.4} />
          <Person t={t} id="zoyathink" x={960} y={1540} gh={1230} mood={t > ask ? 'happy' : 'think'} lx={t > ask ? 0 : 0.7} ly={-0.5} />
          <Marble y={960} />
        </Layer>
        {t < pop && <Gold x={1330} y={300 + sn(t, 2) * 9} r={120 * popIn(t, 138.3) * (1 + 0.35 * pr(t, much, pop))} />}
        <Poof t={t} a={pop} x={1330} y={300} r={210} n={14} c="#ffe48a" />
        <Pop t={t} a={much - 0.25} b={pop + 0.1} x={540} y={260} s={92}>
          how much?
        </Pop>
        <Pop t={t} a={midd - 0.55} x={1400} y={250} s={92} c="#cfe6ff">
          the middle?
        </Pop>
      </Shot>
      <Shot t={t} a={ten}>
        <Soft v={u} />
        <Layer v={u}>
          {t > zo - 0.1 && <Two t={t} l={l} r={r} walk={1} />}
          <Marble y={LMY} />
          <Line t={t} at={at} go={t > line - 0.2 && t < line + 0.8 ? 1 : 0} nums={line + 0.75} sit={(i) => { const k = Math.min(i, 9 - i); return k < 4 ? pr(t, A[k], A[k] + 0.22, eio) : 0; }} lx={(i) => (t > zo ? (i < 5 ? -0.7 : 0.7) : 0)} mood={() => 'happy2'} />
        </Layer>
        <Card t={t} a={wd(13, 'smallest') - 0.05} b={zo + 0.1} x={250} y={600} s={50} fg={BLUE}>
          smallest
        </Card>
        <Card t={t} a={wd(13, 'biggest') - 0.05} b={zo + 0.1} x={1650} y={560} s={50} fg={BLUE}>
          biggest
        </Card>
      </Shot>
    </g>
  );
};

/* 14  Two are left, the fifth and the sixth. Both say forty thousand, so halfway between them is forty thousand. That is the median. */
const S14: React.FC<T> = ({t}) => {
  const left = wd(14, 'left'),
    f5 = wd(14, 'fifth'),
    f6 = wd(14, 'sixth'),
    both = wd(14, 'both'),
    half = wd(14, 'halfway'),
    f2 = wd(14, 'forty', 2),
    that = wd(14, 'that'),
    med = wd(14, 'median');
  const u = fly(t, [[147, 960, 570, 1.05], [left, MID, 720, 1.55], [both + 0.6, MID, 760, 1.8], [half - 0.3, MID, 750, 1.76], [half + 0.7, MID, 620, 1.18], [that, 960, 560, 1.0], [LE(14) + 1, 960, 550, 1.02]]);
  const sides = pr(t, half - 0.2, half + 0.5, eio);
  const plant = pr(t, med - 0.35, med, back);
  return (
    <g>
      <Paint />
      <Soft v={u} />
      <Layer v={u}>
        {sides < 1 && <Two t={t} l={LX(4) - sides * 900} r={LX(5) + sides * 900} mood="happy" />}
        {t > med - 0.4 && <Flag t={t} n="MEDIAN" x={MID} y={mix(300, 900, plant)} s={1.5} pole={235} mood={t > med + 0.3 ? 'happy' : 'calm'} />}
        <Marble y={LMY} />
        <Line
          t={t}
          nums={1}
          sit={(i) => { const k = Math.min(i, 9 - i); return k < 4 ? 1 : 0; }}
          hot={(i) => (i === 4 ? pr(t, f5, f5 + 0.2) : i === 5 ? pr(t, f6, f6 + 0.2) : 0)}
          big={(i) => (i === 4 || i === 5 ? 1 + 0.1 * during(t, both, half, 0.3) : 1)}
          mood={(i) => ((i === 4 || i === 5) && t > f6 && t < both ? 'calm' : 'happy2')}
          lx={(i) => (i === 4 ? (t > f5 ? 1 : 0) : i === 5 ? (t > f5 ? -1 : 0) : 0)}
        />
        {/* halfway between the two */}
        {t > half && (
          <g>
            <path d={`M${mix(MID, LX(4), pr(t, half, half + 0.35))} 700H${mix(MID, LX(5), pr(t, half, half + 0.35))}M${LX(4)} 700V740M${LX(5)} 700V740`} stroke={BLUE} strokeWidth={9} strokeLinecap="round" fill="none" opacity={cl((t - half) * 6)} />
            <circle cx={MID} cy={700} r={13 * popIn(t, half + 0.3)} fill="#fff" stroke={BLUE} strokeWidth={7} />
          </g>
        )}
      </Layer>
      <Card t={t} a={f2 - 0.05} b={med - 0.3} x={960} y={330} s={84} fg={BLUE}>
        ₹40,000
      </Card>
      <Pop t={t} a={that + 0.15} x={360} y={330} s={78} c="#cfe6ff">
        5 before
      </Pop>
      <Pop t={t} a={that + 0.45} x={1560} y={330} s={78} c="#cfe6ff">
        5 after
      </Pop>
    </g>
  );
};

/* 15  And the billionaire? Pay him ten times more, and he is still just the last in line. The median does not even turn its head. */
const S15: React.FC<T> = ({t}) => {
  const bil = wd(15, 'billionaire'),
    pay = wd(15, 'pay'),
    ten = wd(15, 'ten') - 0.1,
    more = wd(15, 'times') + 0.05,
    still = wd(15, 'still') - 0.15,
    last = wd(15, 'last'),
    the = wd(15, 'the', 3) - 0.15,
    turn = wd(15, 'turn'),
    head = wd(15, 'head');
  const v = fly(t, [[156.5, 960, 550, 1.02], [bil + 0.2, 1330, 620, 1.36], [ten, 1290, 620, 1.3], [more, 1240, 620, 1.24]]),
    w = fly(t, [[more, 960, 640, 1.1], [still, 960, 420, 1.1]]),
    u = fly(t, [[still, 1300, 620, 1.3], [last + 0.1, 1130, 600, 1.12], [the, 1000, 570, 1.03]]),
    m = fly(t, [[the, 960, 520, 1.02], [LE(15) + 0.7, 960, 520, 1.14]]);
  const fl = <Flag t={t} n="MEDIAN" x={MID} y={900} s={1.5} pole={235} mood="calm" />;
  const y = mix(1250, 420, pr(t, more, still + 0.2, eo));
  return (
    <g>
      <Paint />
      <Shot t={t} b={more}>
        <Soft v={v} />
        <Layer v={v}>
          {fl}
          <Person t={t} id="richhail" x={1740} y={1265} gh={960} mood={t > ten ? 'shock' : 'happy'} lx={-0.6} ly={t > ten ? 0.8 : 0} />
          <Marble y={LMY} />
          <Line t={t} nums={1} last={t > ten - 0.05 ? {slip: inr(RICH * 10), roll: Math.min(1, 0.72 + 0.28 * pr(t, ten, ten + 0.45, eo)), mood: 'shock'} : {}} lx={(i) => (i < 9 && t > pay ? 1 : 0)} />
        </Layer>
        <Pop t={t} a={ten} x={1040} y={210} s={128} c={GOLD}>
          × 10
        </Pop>
      </Shot>
      <Shot t={t} a={more} b={still}>
        <Place id="summit" v={w} d={0.8} />
        {[...Array(12)].map((_, i) => {
          const q = (t * 2.2 + rnd(i)) % 1;
          return <path key={i} d={`M${rnd(i * 3) * 1920} ${q * 1500 - 300}v190`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />;
        })}
        <Cup t={t} x={960} y={y + 330} s={2.2} scarf mood="happy2" ly={-0.8} lx={0.7} slip={inr(RICH * 10)} fs={34} mast={40} />
        <path d={`M900 ${y + 350}Q960 ${y + 640} 1020 ${y + 350}`} fill="#fff" opacity={0.8} />
        {/* somebody up there says good morning */}
        <g transform={`translate(1500 ${mix(-260, 170, pr(t, more + 0.1, more + 0.5, back))}) rotate(${190 + sn(t, 0.6) * 14})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
          <path d="M-86 60V420H86V60Z" fill="url(#g-white)" />
          <rect x={-100} y={50} width={200} height={54} rx={20} fill="url(#g-blue)" />
          <path d="M-84 50Q-104 -40 -80 -96Q-60 -130 -40 -96Q-30 -150 -4 -110Q20 -150 38 -100Q66 -118 74 -72Q92 0 84 50Z" fill="url(#g-white)" />
          <path d="M80 20Q150 0 140 -46Q110 -74 76 -30Z" fill="url(#g-white)" />
        </g>
      </Shot>
      <Shot t={t} a={still} b={the}>
        <Soft v={u} />
        <Layer v={u}>
          {fl}
          <Marble y={LMY} />
          <Line t={t} nums={1} hot={(i) => (i === 9 ? during(t, last - 0.1, the, 0.15) : 0)} last={{slip: inr(RICH * 10)}} />
        </Layer>
        <Pop t={t} a={last - 0.05} x={1390} y={230} s={96} c="#cfe6ff">
          still number 10
        </Pop>
      </Shot>
      <Shot t={t} a={the}>
        <Soft v={m} />
        <Layer v={m}>
          <Flag t={t} n="MEDIAN" x={960} y={1120} s={4.1} pole={90} mood="calm" shut={pr(t, turn, head + 0.35, eio)} />
          {t > head + 0.2 &&
            [0, 1, 2].map((i) => {
              const q = (t * 0.6 + i / 3) % 1;
              return (
                <g key={i} opacity={Math.sin(q * Math.PI)}>
                  <Txt x={1330 + q * 130} y={330 - q * 170} s={56 + q * 60} c={BLUE}>
                    z
                  </Txt>
                </g>
              );
            })}
          <Cup t={t} x={1750 - 2.2 * 60} y={1010} s={1.5} scarf arms={0.5 + 0.5 * Math.abs(sn(t, 0.7))} mood="happy" lx={-1} ly={-0.4} />
        </Layer>
      </Shot>
    </g>
  );
};

/* 16  So to find a typical passenger, ask the median. The sign turns again. Forty rupees! Nine people cheer. One borrows forty rupees from Zoya. */
const S16: React.FC<T> = ({t}) => {
  const typ = wd(16, 'typical'),
    ask = wd(16, 'ask'),
    the = wd(16, 'the', 2) - 0.2,
    turns = wd(16, 'turns'),
    f = wd(16, 'forty'),
    nine = wd(16, 'nine') - 0.15,
    cheer = wd(16, 'cheer'),
    one = wd(16, 'one') - 0.15,
    f2 = wd(16, 'forty', 2),
    zo = wd(16, 'zoya');
  const v = fly(t, [[164.8, 960, 560, 1.06], [typ, 940, 560, 1.26], [the, 900, 540, 1.36]]),
    w = fly(t, [[the, 940, 470, 1.3], [f, 930, 460, 1.3], [nine, 960, 540, 1.02], [one, 960, 540, 1.05]]),
    u = fly(t, [[one, 960, 560, 1.06], [zo + 0.4, 1040, 520, 1.2], [LE(16) + 0.7, 1060, 520, 1.24]]);
  const fx = tread(4, 1, 3)[0];
  const j = t > cheer - 0.15 ? Math.abs(Math.sin((t - cheer) * 5)) : 0;
  return (
    <g>
      <Paint />
      <Shot t={t} b={the}>
        <Place id="slope" v={v} d={1}>
          <Stairs hot={t > typ - 0.1 ? 4 : undefined} />
          {t > typ - 0.1 && <Glow x={fx} y={STEP4 - 90} r={330} c="#8ec5ff" o={0.9 * pr(t, typ - 0.1, typ + 0.3)} />}
          <Flag t={t} n="MEDIAN" x={fx} y={STEP4} s={1.02} pole={280} mood={t > ask ? 'happy' : 'calm'} arms={t > ask ? 0.7 : 0} />
          <Nine t={t} ly={() => -0.4} mood={(i) => (i > 2 && i < 6 && t > typ ? 'happy' : 'happy2')} />
        </Place>
        <Pop t={t} a={typ} x={1520} y={215} s={96} c="#cfe6ff">
          typical
        </Pop>
      </Shot>
      <Shot t={t} a={the} b={one}>
        <Room
          v={w}
          behind={
            <g>
              <PriceSign t={t} x={960} y={380} front="₹10,036" rear="₹40" turn={pr(t, turns - 0.05, f + 0.05, eio)} tick={popIn(t, f + 0.35)} />
              <AtSign t={t} mood={t > f ? 'laugh' : 'happy'} />
            </g>
          }
        >
          <Kettle t={t} x={330} y={816} s={1} sing={pr(t, f + 0.2, f + 0.5)} />
          {[...Array(10)].map((_, i) => (
            <Cup key={i} t={t} x={540 + i * 118} y={814 - (t > f ? Math.abs(sn(t, 0.7, i * 0.13)) * 14 : 0)} s={0.84} sit={1} seed={i} mood={t > f ? 'happy' : 'calm'} lx={-0.2} ly={-1} scarf={i === 9} />
          ))}
        </Room>
        <Layer v={w}>
          {t > nine && (
            <g>
              <Person t={t} id="mancheer" x={1590} y={1370 - j * 120 + 500 * (1 - pr(t, nine, nine + 0.3, back))} gh={960} mood="laugh" />
              <Person t={t} id="ladypurse" x={1310} y={1330 - j * 26 + 500 * (1 - pr(t, nine + 0.05, nine + 0.35, back))} gh={960} mood="laugh" />
              {[0, 4, 1, 5, 2, 3, 6].map((i, k) => {
                const x = [60, 250, 440, 630, 830, 1790, 1930][k];
                return (
                  <g key={i}>
                    <Bundle t={t} i={i} x={x} y={1290 - Math.abs(Math.sin((t - cheer) * 5 + k)) * (t > cheer ? 46 : 0) + 400 * (1 - pr(t, nine + k * 0.02, nine + 0.3 + k * 0.02, back))} s={1.02} mood="happy" up={t > cheer - 0.1 ? 0.95 : 0} rear={k === 1 || k === 4} />
                  </g>
                );
              })}
            </g>
          )}
        </Layer>
        <Confetti t={t} a={cheer} x={960} y={240} n={80} v={1500} g={600} />
      </Shot>
      <Shot t={t} a={one}>
        <Soft v={u} />
        <Layer v={u}>
          <Person t={t} id="zoyaguide" x={370} y={1500} gh={1180} mood="happy" lx={0.9} ly={0.2}>
            <TourFlag t={t} />
          </Person>
          <Person t={t} id="richsorry" x={1500} y={1540} gh={1180} mood={t > zo - 0.2 ? 'happy' : 'calm'} lx={-0.9} ly={t > f2 ? 0.7 : 0.1} />
          {[0, 1, 2, 3].map((i) => {
            const a = f2 - 0.15 + i * 0.13,
              p = hand('zoyaguide', 370, 1500, 1180, 560, 610),
              q = hand('richsorry', 1500, 1540, 1180, 40, 310),
              [x, y] = hop(t, a, 0.45, [p[0], p[1] - i * 9], [q[0] - 6 + i * 13, q[1] - 26 - i * 13], 150);
            return <Note key={i} t={t} x={x} y={i === 3 ? y - 210 * pr(t, zo, zo + 0.5, back) : y} s={0.72} a={mix(-6 + i * 4, -12 + i * 7, pr(t, a, a + 0.45)) + (i === 3 ? 10 * pr(t, zo, zo + 0.5) : 0)} n="10" c="honey" mood="happy2" />;
          })}
        </Layer>
        <Pop t={t} a={f2 + 0.1} x={960} y={190} s={100} c={GOLD}>
          4 × ₹10
        </Pop>
      </Shot>
    </g>
  );
};

/* 17  Five minutes left, one big pot. Ginger, lemon or rose? You cannot add flavours up and divide by ten. Mrs Pinto tried once. It tasted like a wet garden. */
const S17: React.FC<T> = ({t}) => {
  const left = wd(17, 'left'),
    pot = wd(17, 'pot'),
    G = [wd(17, 'ginger'), wd(17, 'lemon'), wd(17, 'rose')],
    you = wd(17, 'you') - 0.2,
    add = wd(17, 'add'),
    div = wd(17, 'divide'),
    ten = wd(17, 'ten'),
    mrs = wd(17, 'mrs') - 0.2,
    it = wd(17, 'it'),
    wet = wd(17, 'wet'),
    gar = wd(17, 'garden');
  const v = knock(fly(t, [[174.6, 960, 560, 1.14], [pot, 960, 560, 1.04], [G[0], 960, 600, 1.08], [you, 960, 620, 1.12]]), t, pot, 14);
  const u = knock(fly(t, [[you, 960, 560, 1.06], [ten, 960, 560, 1.12], [mrs, 960, 560, 1.12]]), t, ten + 0.45, 10);
  const w = fly(t, [[mrs, 960, 560, 1.12], [it, 1000, 540, 1.26], [gar + 0.2, 1000, 540, 1.3], [LE(17) + 0.7, 1000, 540, 1.32]]);
  const drop = pr(t, pot - 0.3, pot, (q) => q * q),
    sq = kf(t, [[pot, 0], [pot + 0.08, 0.16], [pot + 0.25, -0.05], [pot + 0.4, 0]]);
  const K = ['ginger', 'lemon', 'rose'] as const;
  const fall = pr(t, ten, ten + 0.45, (q) => q * q);
  return (
    <g>
      <Paint />
      <Shot t={t} b={you}>
        <Room kitchen v={v}>
          <Clock t={t} x={mix(-300, 300, pr(t, 175, left, back))} y={900} s={1.05} left={5} />
          <Poof t={t} a={pot} x={860} y={1000} r={330} n={16} c="#fff" />
          {t > pot - 0.3 && <BigPot t={t} x={860} y={mix(-60, 1016, drop)} s={1.12} sq={sq} mood="happy2" ly={-0.2} />}
          {K.map((k, i) => {
            const x0 = [1270, 1455, 1640][i],
              a = G[i] - 0.15,
              q = pr(t, a, a + 0.35, back);
            return t > pot + 0.25 ? <Packet key={k} t={t} kind={k} x={mix(2200, x0, pr(t, pot + 0.25 + i * 0.1, G[0] - 0.2 + i * 0.05, eo))} y={mix(950, 1030, q) - Math.sin(q * Math.PI) * 40} s={mix(0.72, 0.96, q)} go={t < G[0] - 0.2 ? 1 : 0} mood={t > a ? 'happy' : 'happy2'} lx={-0.5} /> : null;
          })}
        </Room>
        <Pop t={t} a={left - 0.35} b={pot + 0.6} x={330} y={620} s={92} c={GOLD}>
          5 min
        </Pop>
      </Shot>
      <Shot t={t} a={you} b={mrs}>
        <Place id="kitchen" v={u} d={0.8} />
        <Layer v={u}>
          <Marble y={880} />
          <Flag t={t} n="MEAN" x={mix(-200, 480, pr(t, you, add + 0.1, eo))} y={960} s={1.75} go={t < add + 0.1 ? 1 : 0} arms={1} hat mood={t > ten ? 'shock' : 'happy2'} lx={0.8} />
          {/* a plus sign in one hand, ÷ 10 in the other */}
          {t > add - 0.15 && (
            <g>
              <Card t={t} a={add - 0.15} x={236} y={560} s={96} c="#fff" fg={RED}>
                +
              </Card>
              <Card t={t} a={div - 0.1} x={716} y={560} s={72} c="#fff" fg={RED}>
                ÷ 10
              </Card>
            </g>
          )}
          {K.map((k, i) => {
            const a = add - 0.2 + i * 0.28,
              [x, y] = hop(t, a, 0.4, [1180 + i * 260, 966], [1300 + sn(t, 0.5, i * 0.2) * 7 * i, 966 - i * 246], 330 - i * 60);
            const f = fall;
            return <Packet key={k} t={t} kind={k} x={x + f * [-190, -60, 250][i]} y={mix(y, 900, f)} s={0.92} a={f * [-86, 86, 78][i] + sn(t, 0.5, i * 0.2) * 3 * i} mood={t > add + 0.4 ? 'shock' : 'happy2'} lx={-0.6} />;
          })}
          <Poof t={t} a={ten + 0.42} x={1400} y={960} r={190} n={12} c="#fff6e0" />
        </Layer>
      </Shot>
      <Shot t={t} a={mrs}>
        <Place id="kitchen" v={w} d={0.7} />
        <Layer v={w}>
          <Person t={t} id="pintotaste" x={800} y={1500} gh={1150} mood={t > it + 0.2 ? 'taste' : 'calm'} lx={0.8} ly={0.4} a={t > it + 0.2 ? sn(t, 0.34) * 1 : 0} />
          <Marble y={900} />
          <Cup t={t} x={1300} y={1000} s={2.7} sit={1} level={1} mood={t > it ? 'calm' : 'happy2'} lx={t > gar ? 0 : -0.6} ly={t > wet - 0.2 ? -1 : -0.4} />
          {/* out of the cup: a leaf, a snail, and its own weather */}
          {t > wet - 0.25 && (
            <g>
              <g transform={`translate(1290 ${mix(780, 440, pr(t, wet - 0.25, wet + 0.1, back))}) scale(0.86)`}>
                <g fill="#dfe8f2" stroke={INK} strokeWidth={6}>
                  <path d="M-150 40Q-190 -20 -120 -40Q-110 -110 -30 -92Q20 -140 78 -86Q150 -92 148 -28Q186 16 130 40Z" />
                </g>
                {[...Array(7)].map((_, i) => {
                  const q = (t * 1.5 + rnd(i)) % 1;
                  return <path key={i} d="M0 0Q-12 18 0 26Q12 18 0 0Z" fill="#4aa3e0" stroke={INK} strokeWidth={3} transform={`translate(${-110 + i * 38} ${50 + q * 190})`} opacity={1 - q * 0.4} />;
                })}
              </g>
              <g transform={`translate(${1440} ${mix(800, 720, pr(t, wet, wet + 0.3, back))}) rotate(${20 + sn(t, 1.3) * 6})`} stroke={INK} strokeWidth={5}>
                <path d="M0 80Q-20 10 30 -60Q90 0 40 76Q20 92 0 80Z" fill="#7dbb4a" />
                <path d="M14 78Q22 10 30 -50" fill="none" strokeWidth={3} />
              </g>
            </g>
          )}
          {t > gar - 0.2 && <Snail t={t} x={1235} y={mix(860, 756, pr(t, gar - 0.2, gar + 0.15, back))} s={1.35} />}
          <Card t={t} a={gar + 0.35} x={1540} y={620} s={42}>
            Any sugar?
          </Card>
        </Layer>
        {/* a memory has soft white edges */}
        <defs>
          <radialGradient id="mem" cx=".5" cy=".5" r=".72">
            <stop offset=".62" stopColor="#fff" stopOpacity="0" />
            <stop offset=".95" stopColor="#fff" stopOpacity=".95" />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#mem)" />
      </Shot>
    </g>
  );
};

/* 18  So count hands. Rose, two. Lemon, three. Ginger, five. The one that turns up most often is the mode. Ginger it is. */
const S18: React.FC<T> = ({t}) => {
  const hands = wd(18, 'count') - 0.1,
    N = [wd(18, 'rose'), wd(18, 'lemon'), wd(18, 'ginger')],
    C = [wd(18, 'two'), wd(18, 'three'), wd(18, 'five')],
    often = wd(18, 'most'),
    mode = wd(18, 'mode'),
    gin = wd(18, 'ginger', 2) - 0.2;
  // seven mittens, the lady, the young man, and the plum sleeve that voted for ginger
  const H: {x: number; g: 0 | 1 | 2; i?: number; sl: string; h: string; cu: string}[] = [
    {x: 190, g: 0, i: 0, sl: 'sky', h: 'coral', cu: 'honey'},
    {x: 350, g: 0, sl: 'ginger', h: '#de9e69', cu: 'ginger'},
    {x: 640, g: 1, i: 1, sl: 'cream', h: 'blue', cu: 'coral'},
    {x: 800, g: 1, i: 2, sl: 'navy', h: 'honey', cu: 'white'},
    {x: 960, g: 1, sl: 'honey', h: '#cf8e5d', cu: 'honey'},
    {x: 1190, g: 2, i: 3, sl: 'coral', h: 'white', cu: 'blue'},
    {x: 1335, g: 2, i: 4, sl: 'honey', h: 'lilac', cu: 'lilac'},
    {x: 1480, g: 2, sl: 'plum', h: '#cb8d62', cu: 'white'},
    {x: 1625, g: 2, i: 5, sl: 'white', h: 'red', cu: 'red'},
    {x: 1770, g: 2, i: 6, sl: 'lilac', h: 'cream', cu: 'sky'},
  ];
  const K = ['rose', 'lemon', 'ginger'] as const,
    cx = [270, 800, 1480];
  const v = fly(t, [[186.2, 960, 580, 1.12], [N[0], 940, 580, 1.05], [N[1], 930, 580, 1.05], [N[2], 1010, 580, 1.06], [often - 0.2, 960, 560, 1.0], [gin, 1010, 550, 1.04]]);
  const u = fly(t, [[gin, 960, 560, 1.1], [LE(18) + 0.6, 960, 560, 1.13]]);
  const dive = hop(t, gin + 0.05, 0.6, [1420, 700], [890, 760], 330),
    dp = pr(t, gin + 0.05, gin + 0.65, lin);
  return (
    <g>
      <Paint />
      <Shot t={t} b={gin}>
        <Place id="kitchen" v={v} d={0.7} />
        <Layer v={v}>
          {H.map((q, k) => {
            const up = pr(t, hands + k * 0.045, hands + 0.4 + k * 0.045, back),
              on = t > N[q.g] - 0.1 + (k % 5) * 0.06,
              big = t > often - 0.2 && q.g === 2 ? Math.abs(Math.sin((t - often) * 5 + k)) * 16 : 0;
            return (
              <g key={k}>
                <Arm t={t} x={q.x} y={mix(1300, k % 2 ? 640 : 690, up) - big} sleeve={q.sl} hand={q.h} cuff={q.cu} mitten={q.i !== undefined} seed={k * 0.17} straight={q.sl === 'plum'} />
                {on && (
                  <g transform={`translate(${q.x} ${(k % 2 ? 640 : 690) - 118 - big - 200 * (1 - pr(t, N[q.g] - 0.1 + (k % 5) * 0.06, N[q.g] + 0.25 + (k % 5) * 0.06, back))})`}>
                    <Bit kind={K[q.g]} x={0} y={0} s={1.15} a={sn(t, 1.7, k * 0.2) * 9} />
                  </g>
                )}
                {q.i !== undefined && <Bundle t={t} i={q.i} x={q.x - 62} y={1450} s={1.05} rear />}
              </g>
            );
          })}
          {[0, 1, 2].map((g) => (
            <g key={g} transform={`translate(${cx[g]} ${g === 2 ? 300 : 340}) scale(${popIn(t, C[g] - 0.05)})`}>
              <circle r={g === 2 && t > often ? 108 : 86} fill="#fff" stroke={INK} strokeWidth={7} />
              <Txt x={0} y={42} s={g === 2 && t > often ? 142 : 118} c={['#d9557f', '#c58f00', '#9a6428'][g]}>
                {String([2, 3, 5][g])}
              </Txt>
            </g>
          ))}
          {t > mode - 0.35 && <Flag t={t} n="MODE" x={mix(1950, 1190, pr(t, mode - 0.35, mode, back))} y={560} s={1.35} pole={130} mood="happy" arms={0.8} />}
        </Layer>
        {[0, 1, 2].map((g) => (
          <g key={g}>
            <Card t={t} a={N[g] - 0.05} b={N[g] + 1.1} x={960} y={110} s={54} c={['#ffd9e6', '#fff6a8', '#f7dcae'][g]}>
              {['rose', 'lemon', 'ginger'][g]}
            </Card>
          </g>
        ))}
        <Pop t={t} a={often} b={mode - 0.2} x={760} y={130} s={92} c={GOLD}>
          most often
        </Pop>
      </Shot>
      <Shot t={t} a={gin}>
        <Room kitchen v={u} behind={<Person t={t} id="pintotaste" x={420} y={1130} gh={860} mood="happy" lx={0.9} a={sn(t, 0.8) * 1.2} />}>
          <Packet t={t} kind="lemon" x={1540} y={1010} s={0.8} lx={-0.9} mood="happy" />
          <Packet t={t} kind="rose" x={1705} y={1010} s={0.8} lx={-0.9} mood="happy" />
          <Steam t={t} x={890} y={640} s={3} o={0.95} n={5} />
          {dp < 1 && dp > 0 && <Packet t={t} kind="ginger" x={dive[0]} y={dive[1]} s={0.95 * (1 - 0.3 * dp)} a={-dp * 190} mood="laugh" />}
          <BigPot t={t} x={890} y={1012} s={1.22} mood="laugh" lid={1.6} sq={kf(t, [[gin + 0.6, 0], [gin + 0.7, 0.12], [gin + 0.9, 0]])} />
          <Poof t={t} a={gin + 0.6} x={890} y={690} r={200} n={14} c="#f7b04a" />
          <Flag t={t} n="MODE" x={1335} y={1012} s={0.95} mood="happy" arms={1} lx={-0.8} />
        </Room>
      </Shot>
    </g>
  );
};

/* 19  Is the mean useless, then? Never tell a cook that. Her guests eat two samosas each, on average. Ten guests, so fry twenty. The mean gives you the total back. */
/** twenty samosas on a tray: 7, 6, 4, 3 */
const Mountain: React.FC<{t: number; x: number; y: number; s?: number; n?: number; face?: number}> = ({t, x, y, s = 1, n = 20, face}) => {
  const rows = [7, 6, 4, 3];
  let k = -1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {rows.map((m, r) =>
        [...Array(m)].map((_, i) => {
          k += 1;
          return k < n ? <Samosa key={k} t={t} x={(i - (m - 1) / 2) * 76} y={-40 - r * 62} s={0.82} a={(rnd(k) - 0.5) * 12} face={k === face} /> : null;
        }),
      )}
    </g>
  );
};
const Tray: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d={`M${x - w} ${y - 20}L${x - w * 0.88} ${y + 16}H${x + w * 0.88}L${x + w} ${y - 20}Z`} fill="url(#g-steel)" />
    <path d={`M${x - w * 0.94} ${y - 8}H${x + w * 0.94}`} stroke="#fff" strokeWidth={6} />
  </g>
);
const S19: React.FC<T> = ({t}) => {
  const usl = wd(19, 'useless'),
    nev = wd(19, 'never'),
    her = wd(19, 'her') - 0.2,
    two = wd(19, 'two'),
    avg = wd(19, 'average'),
    ten = wd(19, 'ten'),
    fry = wd(19, 'fry'),
    tw = wd(19, 'twenty'),
    the = wd(19, 'the', 2) - 0.2,
    tot = wd(19, 'total');
  const v = knock(fly(t, [[195.2, 960, 560, 1.16], [usl + 0.3, 1040, 640, 1.36], [nev - 0.1, 960, 560, 1.12], [her, 960, 550, 1.16]]), t, nev + 0.1, 8);
  const u = fly(t, [[her, 960, 620, 1.3], [avg, 960, 620, 1.24], [ten, 960, 560, 1.0], [the, 960, 550, 1.02]]);
  const w = fly(t, [[the, 960, 560, 1.14], [tot, 960, 560, 1.04], [LE(19) + 0.7, 960, 560, 1.08]]);
  const px = (i: number) => 250 + (i % 5) * 355,
    py = (i: number) => (i < 5 ? 640 : 930);
  const PX = 1240,
    PY = 1330,
    [hx, hy] = hand('pintotray', PX, PY, 960, 110, 440);
  return (
    <g>
      <Paint />
      <Shot t={t} b={her}>
        <Room
          kitchen
          v={v}
          behind={<g />}
        >
          <BigPot t={t} x={520} y={1010} s={0.8} mood="happy2" />
          <Steam t={t} x={520} y={770} s={1.6} />
          {/* a bag of flour is a good place to be sad on */}
          <g transform="translate(1120 1036)" stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <path d="M-120 0Q-138 -110 -104 -168Q0 -190 104 -168Q138 -110 120 0Z" fill="url(#g-cream)" />
            <path d="M-104 -168Q-60 -200 0 -186Q60 -200 104 -168Q0 -146 -104 -168Z" fill="#fff" />
            <Txt x={0} y={-62} s={44} c="#a5741e">
              FLOUR
            </Txt>
          </g>
          <Flag t={t} n="MEAN" x={1120} y={864} s={0.74} mood={t > nev + 0.4 ? 'calm' : 'worry'} ly={t > nev + 0.4 ? -0.3 : 0.9} lx={t > nev + 0.4 ? -0.9 : 0} a={5} />
        </Room>
        <Layer v={v}>
          {t > nev - 0.25 && <Person t={t} id="pintoshock" x={mix(-300, 640, pr(t, nev - 0.25, nev + 0.15, eo))} y={1330} gh={1000} mood={t > nev + 0.9 ? 'sly' : 'shock'} lx={0.2} ly={0} />}
        </Layer>
        <Pop t={t} a={usl - 0.05} b={nev} x={1080} y={250} s={100}>
          useless?
        </Pop>
      </Shot>
      <Shot t={t} a={her} b={the}>
        <Place id="kitchen" v={u} d={0.6} />
        <Layer v={u}>
          <rect x={-300} y={530} width={2600} height={800} fill="url(#g-counter)" stroke={INK} strokeWidth={5} />
          {[...Array(14)].map((_, i) => (
            <path key={i} d={`M${rnd(i * 5) * 1700} ${600 + rnd(i) * 460}q110 ${30 * (rnd(i * 3) - 0.5)} 240 ${50 * (rnd(i * 7) - 0.5)}`} stroke="#d8cfc8" strokeWidth={5} fill="none" strokeLinecap="round" />
          ))}
          {t > avg - 0.5 && t < ten + 0.3 && <Flag t={t} n="MEAN" x={mix(1500, 2300, pr(t, ten - 0.15, ten + 0.2, eio))} y={840} s={1.3 * popIn(t, avg - 0.5)} hat mood="happy2" lx={-0.9} ly={0.5} />}
          {[...Array(10)].map((_, i) => {
            const a = i === 0 ? her : ten - 0.1 + i * 0.05,
              one = i === 0 && t < ten,
              m = pr(t, ten - 0.15, ten + 0.2, eio),
              x = i === 0 ? mix(960, px(0), m) : px(i),
              y = i === 0 ? mix(800, py(0), m) : py(i),
              s = i === 0 ? mix(1.9, 1.15, m) : 1.15 * popIn(t, a);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                <Plate x={0} y={0} w={132} />
                {[0, 1].map((k) => {
                  const b = i === 0 ? two - 0.1 + k * 0.16 : fry - 0.25 + i * 0.045 + k * 0.04,
                    d = pr(t, b, b + 0.3, back);
                  return t > b ? <Samosa key={k} t={t} x={-46 + k * 92} y={-34 - (1 - d) * 220} s={0.88} a={k ? 5 : -5} face={one && k === 1} /> : null;
                })}
              </g>
            );
          })}
        </Layer>
        <Pop t={t} a={avg - 0.2} b={ten - 0.1} x={960} y={200} s={104} c={GOLD}>
          mean: 2 each
        </Pop>
        <Pop t={t} a={tw - 0.15} x={960} y={190} s={130} c={GOLD}>
          2 × 10 = 20
        </Pop>
      </Shot>
      <Shot t={t} a={the}>
        <Place id="kitchen" v={w} d={0.7} />
        <Layer v={w}>
          <Person t={t} id="pintotray" x={PX} y={PY} gh={960} mood="happy" lx={-0.7} />
          <g transform={`translate(0 ${sn(t, 1.2) * 4})`}>
            {t > wd(19, 'mean', 2) &&
              [7, 6, 4, 3].map((m, r) =>
                [...Array(m)].map((_, i) => {
                  const p = pr(t, wd(19, 'mean', 2) + r * 0.08, tot, eo);
                  return <Thread key={r + '-' + i} a={[400, 520]} b={[mix(400, hx - 40 + (i - (m - 1) / 2) * 76, p), mix(520, hy - 74 - r * 62, p)]} pull={0.4 + 0.6 * pr(t, tot - 0.2, tot + 0.2)} w={4} />;
                }),
              )}
            <Mountain t={t} x={hx - 40} y={hy - 14} face={17} />
            <Tray x={hx - 40} y={hy} w={300} />
          </g>
          <Flag t={t} n="MEAN" x={400} y={900} s={1.8} pole={150} hat mood={t > tot - 0.1 ? 'happy' : 'happy2'} lx={0.8} arms={0} />
        </Layer>
        <Pop t={t} a={tot} x={1390} y={190} s={118} c={GOLD}>
          total: 20
        </Pop>
      </Shot>
    </g>
  );
};

/* 20  All twenty are eaten. Two each, on average. But nobody had two. Nine people had one. One person had eleven. */
const S20: React.FC<T> = ({t}) => {
  const eat = wd(20, 'eaten'),
    two = wd(20, 'two'),
    avg = wd(20, 'average'),
    but = wd(20, 'but') - 0.15,
    nob = wd(20, 'nobody'),
    nine = wd(20, 'nine'),
    one = wd(20, 'one', 2),
    ele = wd(20, 'eleven');
  const v = fly(t, [[206.8, 960, 560, 1.16], [eat, 960, 600, 1.24], [avg, 960, 590, 1.14], [but, 960, 580, 1.12]]);
  const X = (i: number) => 420 + i * 330;
  const u = fly(t, [[but, 900, 560, 1.04], [nob, 960, 560, 1.04], [nine, 1300, 560, 1.06], [one - 0.1, 2700, 560, 1.06], [ele - 0.1, 3370, 555, 1.06], [LE(20) + 0.8, 3520, 560, 1.06]], 0.6);
  const n = t < eat - 0.15 ? 20 : 0;
  const who = ['L', 0, 1, 'M', 2, 3, 4, 5, 6, 'R'] as const;
  return (
    <g>
      <Paint />
      <Shot t={t} b={but}>
        <Room v={v} behind={<Person t={t} id="pintotray" x={1500} y={1062} gh={800} mood={t > eat ? 'happy' : 'calm'} lx={-0.7} ly={0.3} />}>
          <Mountain t={t} x={960} y={806} s={0.96} n={n} />
          <Tray x={960} y={816} w={310} />
          {[...Array(3)].map((_, i) => (
            <Poof key={i} t={t} a={eat - 0.15 + i * 0.07} x={800 + i * 160} y={690} r={150} n={11} c={i % 2 ? '#eaa544' : '#fff1d2'} seed={i * 5} />
          ))}
          {t > eat + 0.1 && [...Array(14)].map((_, i) => <circle key={i} cx={690 + rnd(i) * 540} cy={792 - rnd(i * 3) * 10} r={4 + rnd(i * 7) * 4} fill="#d98f2e" stroke={INK} strokeWidth={2} />)}
          <Flag t={t} n="MEAN" x={mix(-150, 560, pr(t, eat + 0.1, two + 0.1, eo))} y={816} s={1.15} go={t < two + 0.1 ? 1 : 0} hat mood="happy2" lx={0.8} />
          <Card t={t} a={two} x={960} y={690} s={92} fg={RED}>
            2 each
          </Card>
        </Room>
        <Layer v={v}>
          {[1, 4, 3].map((i, k) => (
            <Bundle key={i} t={t} i={i} x={330 + k * 620} y={1330} s={1.05} rear up={t > eat - 0.4 && t < eat + 0.2 ? 0.7 : 0} />
          ))}
        </Layer>
      </Shot>
      <Shot t={t} a={but}>
        <Place id="tearoom_blur" v={{...u, cx: 960 + (u.cx - 2100) * 0.12}} d={1} />
        <Layer v={u}>
          {who.map((q, i) =>
            q === 'L' ? (
              <Person key={i} t={t} id="ladypurse" x={X(i)} y={1330} gh={960} mood="happy" lx={0.3} ly={0.6} />
            ) : q === 'M' ? (
              <Person key={i} t={t} id="mancheer" x={X(i) + 10} y={1430 - Math.abs(Math.sin(t * 4)) * 30} gh={960} mood="laugh" />
            ) : q === 'R' ? (
              <Person key={i} t={t} id="richsorry" x={X(i)} y={1330} gh={1010} mood="worry" lx={0.4 * sn(t, 1.7)} ly={0.2} />
            ) : (
              <Bundle key={i} t={t} i={q} x={X(i)} y={1040} s={1.1} lx={t > ele - 0.4 ? 1 : 0.2} ly={t > ele - 0.4 ? -0.1 : 0.8} mood={t > ele - 0.2 ? 'shock' : 'happy'} />
            ),
          )}
          <Marble y={800} />
          {who.map((q, i) => (
            <g key={'p' + i}>
              <Plate x={X(i)} y={880} w={124} />
              {q === 'R' ? (
                [...Array(11)].map((_, k) => <Case key={k} x={X(i) + sn(t, 1.9, k * 0.05) * k * 0.7 + (rnd(k) - 0.5) * 8} y={874 - k * 27} s={1.2} />)
              ) : (
                <Case x={X(i)} y={874} s={1.2} />
              )}
              <g transform={`translate(${X(i)} 985) scale(${popIn(t, q === 'R' ? ele - 0.1 : Math.max(nine - 0.15 + (i - 1) * 0.13, but + 0.3))})`}>
                <circle r={q === 'R' ? 56 : 40} fill={q === 'R' ? RED : '#fff'} stroke={INK} strokeWidth={6} />
                <Txt x={0} y={q === 'R' ? 22 : 18} s={q === 'R' ? 62 : 52} c={q === 'R' ? '#fff' : INK}>
                  {q === 'R' ? '11' : '1'}
                </Txt>
              </g>
            </g>
          ))}
          {/* the other two flags have the better answer here; the red one hides */}
          {t > ele + 0.15 && (
            <g>
              <Flag t={t} n="MEDIAN" x={3850} y={mix(700, 890, popIn(t, ele + 0.15))} s={0.95} o={cl((t - ele - 0.15) * 6)} arms={0.6} mood="happy" />
              <Flag t={t} n="MODE" x={4110} y={mix(700, 890, popIn(t, ele + 0.3))} s={0.95} o={cl((t - ele - 0.3) * 6)} arms={0.6} mood="happy" />
            </g>
          )}
        </Layer>
        <Pop t={t} a={nob} b={nine - 0.05} x={960} y={190} s={104}>
          2 each? Nobody.
        </Pop>
        <Card t={t} a={ele + 0.4} x={1440} y={390} s={50} fg={BLUE}>
          median 1, mode 1
        </Card>
      </Shot>
    </g>
  );
};

/* 21  At first, mean, median and mode all stood on step four, like triplets. It took one extreme value to show that they answer three different questions. */
const S21: React.FC<T> = ({t}) => {
  const M = [wd(21, 'mean'), wd(21, 'median'), wd(21, 'mode')],
    four = wd(21, 'four'),
    tri = wd(21, 'triplets'),
    it = wd(21, 'it') - 0.1,
    ext = wd(21, 'extreme'),
    val = wd(21, 'value'),
    they = wd(21, 'that') - 0.1,
    three = wd(21, 'three'),
    dif = wd(21, 'different'),
    que = wd(21, 'questions');
  const v = knock(fly(t, [[215.5, 960, 560, 1.06], [M[0], 940, 560, 1.12], [four, 960, 500, 1.24], [it, 960, 540, 1.16], [val, 1010, 540, 1.1], [they, 1010, 540, 1.1]]), t, val, 9);
  const u = fly(t, [[they, 960, 560, 1.1], [three, 960, 545, 1.0], [LE(21) + 0.8, 960, 545, 1.03]]);
  const fx = tread(4, 1, 3)[0],
    away = pr(t, val, val + 0.8, (q) => q * q),
    cup: XY = [mix(-160, 2100, pr(t, it, they + 0.1, lin)), 1050];
  const wink = during(t, tri + 0.1, tri + 0.55, 0.1);
  const NM: FlagName[] = ['MEDIAN', 'MEAN', 'MODE'];
  return (
    <g>
      <Paint />
      <Shot t={t} b={they}>
        <Place id="slope" v={v} d={1}>
          <Stairs hot={t > four - 0.3 ? 4 : undefined} />
          {[0, 2, 1].map((k) => {
            const n = NM[k],
              a = M[n === 'MEAN' ? 0 : n === 'MEDIAN' ? 1 : 2] - 0.25,
              q = pr(t, a, a + 0.35, back),
              mean = n === 'MEAN',
              x = fx + (k - 1) * 258,
              gone = mean ? away : 0;
            return t > a ? (
              <g key={k}>
                {mean && t > ext && <Thread a={[x + gone * 1300, STEP4 - 430 - gone * 700]} b={[2300, -420]} pull={pr(t, ext, val, eio)} w={6} />}
                <Flag t={t} n={n} x={x + gone * 1300} y={mix(STEP4 - 520, STEP4 - 316 - (mean ? 24 : 0), q) - gone * 700} s={1} pole={mean ? 0 : 0} a={gone * 26 + sn(t, 1.1) * 4 * during(t, four, it, 0.4)} arms={mean ? gone * 1 : 0.02} mood={t > val - 0.05 ? 'shock' : wink ? 'happy' : 'calm'} lx={t > ext ? 0.8 : 0} ly={t > ext ? (mean ? -0.6 : -0.8) : 0} />
              </g>
            ) : null;
          })}
          {/* they stand on one board, on step four */}
          {t > M[0] - 0.25 && (
            <g stroke={INK} strokeWidth={6}>
              <path d={`M${fx} ${STEP4}V${STEP4 - 310}`} strokeWidth={18} />
              <path d={`M${fx} ${STEP4}V${STEP4 - 310}`} stroke="#e3b04c" strokeWidth={9} />
              <rect x={fx - 380} y={STEP4 - 320} width={760} height={20} rx={9} fill="url(#g-brass)" />
            </g>
          )}
          <Nine t={t} mood={() => (t > val ? 'shock' : 'happy2')} ly={() => -0.6} />
        </Place>
        <Layer v={v}>
          <Cup t={t} x={cup[0]} y={cup[1]} s={1.5} scarf go={1} lx={0.7} mood="happy2" slip={RICHSLIP} fs={38} mast={40} />
          <Card t={t} a={ext} b={they} x={cup[0]} y={672} s={46}>
            Sorry.
          </Card>
        </Layer>
        <Pop t={t} a={four} b={it} x={1660} y={170} s={92} c={GOLD}>
          step 4
        </Pop>
      </Shot>
      <Shot t={t} a={they}>
        <Place id="slope" v={u} d={1}>
          {/* the red one is still up there */}
          <g stroke={INK} strokeWidth={6}>
            <path d="M1440 1120V470H1800V1120Z" fill="url(#g-stone)" />
            <rect x={1428} y={460} width={384} height={30} rx={10} fill="#fff6e4" />
            <path d="M1400 800L1470 760L1540 810L1610 760L1680 810L1750 760L1840 800V850L1750 810L1680 860L1610 810L1540 860L1470 810L1400 850Z" fill="#bfe3f3" />
          </g>
          <Txt x={1620} y={580} s={58} c="#8a6a3c">
            1,003.6
          </Txt>
          <Flag t={t} n="MEAN" x={1620} y={462} s={0.92} hat mood={t > three ? 'happy2' : 'calm'} lx={-0.5} ly={0.5} arms={t > three ? 0.6 : 0} />
          <Sh x={420} y={1052} w={170} />
          <Flag t={t} n="MEDIAN" x={420} y={1050} s={1.45} mood="happy2" arms={t > dif ? 0.6 : 0} lx={0.3} />
          <Sh x={1030} y={1052} w={170} />
          <Flag t={t} n="MODE" x={1030} y={1050} s={1.45} mood="happy2" arms={t > que ? 0.6 : 0} lx={0.1} />
        </Place>
        <Card t={t} a={three - 0.05} x={1480} y={140} s={50} fg={COL.MEAN} r={2}>
          Shared equally?
        </Card>
        <Card t={t} a={dif - 0.05} x={430} y={660} s={48} fg={COL.MEDIAN} r={-2}>
          Who is in the middle?
        </Card>
        <Card t={t} a={que - 0.05} x={1030} y={530} s={48} fg="#b87400" r={2}>
          What is most common?
        </Card>
        <Small t={t} a={they} x={1620} y={1010}>
          NOT TO SCALE
        </Small>
      </Shot>
    </g>
  );
};

/* 22  So when somebody tells you the average, ask which one. And then ask, very politely, who else is on the bus. */
const S22: React.FC<T> = ({t}) => {
  const avg = wd(22, 'average'),
    which = wd(22, 'which'),
    and = wd(22, 'and') - 0.1,
    pol = wd(22, 'politely'),
    who = wd(22, 'who') - 0.15,
    bus = wd(22, 'bus') - 0.1,
    go = LE(22) + 1.2,
    rec = go + 1.9;
  const v = fly(t, [[226, 1010, 590, 1.06], [avg, 1010, 600, 1.08], [which - 0.1, 760, 660, 1.45], [and, 760, 660, 1.5]]);
  const w = fly(t, [[and, 960, 540, 1.1], [pol, 1000, 560, 1.22], [who, 1000, 560, 1.26]]);
  const c = fly(t, [[who, 1500, 560, 1.5], [bus - 0.05, 640, 560, 1.5], [bus + 0.35, 480, 540, 1.54], [go, 470, 520, 1.58]], 0.5);
  const u = fly(t, [[go, 960, 600, 1.1], [rec + 0.5, 960, 560, 1.03], [242, 960, 560, 1.06]]);
  const win = (n: FlagName, k: number) => <Flag t={t} n={n} x={0} y={78} s={0.46} mood={t > which ? 'shock' : 'happy2'} lx={t > which ? [1, k ? -1 : 1, -1][k] : 0.6} />;
  const bx = mix(-300, 2900, pr(t, go, 241.5, lin));
  const gz = hand('zoyaguide', 420, 1500, 1180, 560, 610);
  const [px, py] = hop(t, pol - 0.35, 0.6, [1210, 640], [gz[0], gz[1] - 50], 210);
  return (
    <g>
      <Paint />
      <Shot t={t} b={and}>
        <Place id="hilltop" v={v} d={1}>
          <Bus t={t} x={830} y={1050} s={1.42} door={1} mood="happy2" lx={0.5} riders={[4, -1, -1, -1, 5]} win={[null, win('MEAN', 0), win('MEDIAN', 1), win('MODE', 2), null]} />
          {[2, 3, 6].map((i, k) => {
            const a = 226.2 + k * 0.75,
              q = pr(t, a, a + 0.9, lin),
              x = mix(2050, 1310, q);
            return q < 1 ? <Bundle key={i} t={t} i={i} x={x} y={1046 - 50 * pr(t, a + 0.7, a + 0.9)} s={0.86} go={1} lx={-0.8} flip mood="happy" /> : null;
          })}
          <Sh x={1690} y={1062} w={110} />
          <Person t={t} id="zoyaguide" x={1730} y={1062} gh={520} flip mood="happy" lx={-0.8}>
            <TourFlag t={t} />
          </Person>
        </Place>
        <Pop t={t} a={which - 0.05} x={960} y={170} s={124} c={GOLD}>
          Which one?
        </Pop>
      </Shot>
      <Shot t={t} a={and} b={who}>
        <Place id="hilltop" v={w} d={0.6} />
        <Layer v={w}>
          <Person t={t} id="zoyaguide" x={420} y={1500} gh={1180} mood="happy" lx={0.9} ly={t > pol ? 0.6 : 0}>
            <TourFlag t={t} />
          </Person>
          <Person t={t} id="richhail" x={1400} y={1530} gh={1180} mood={t > pol - 0.3 ? 'laugh' : 'happy'} lx={-0.8}>
            {/* one of his six buttons is gone: a loose thread where it was */}
            {t > pol - 0.4 && (
              <g>
                <circle cx={306} cy={483} r={12} fill="#5b2350" />
                <path d="M304 480q-10 18 4 26t-4 28" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
              </g>
            )}
          </Person>
          <Button x={px} y={py} r={58} a={t * 140 * (1 - pr(t, pol, pol + 0.3))} />
          {t > pol + 0.15 && [0, 1, 2, 3].map((i) => <path key={i} d="M0 -20L6 -6L20 0L6 6L0 20L-6 6L-20 0L-6 -6Z" fill="#ffd34a" stroke={INK} strokeWidth={3} transform={`translate(${px + Math.cos(i * 1.6 + 0.6) * 104} ${py + Math.sin(i * 1.6 + 0.6) * 84}) scale(${0.8 + 0.5 * sn(t, 0.6, i * 0.25)})`} />)}
        </Layer>
        <Card t={t} a={pol - 0.1} x={1000} y={130} s={50}>
          For the forty rupees.
        </Card>
      </Shot>
      <Shot t={t} a={who} b={go}>
        <Coach
          t={t}
          v={c}
          who={[
            {seat: 4, i: 3, lx: -0.9},
            {seat: 3, i: 2, lx: -0.9},
            {seat: 3, far: true, i: 6, lx: -0.9},
            {seat: RICHSEAT, rich: true, mood: 'happy', lx: -0.9},
            {seat: 1, i: 1, lx: -1, mood: t > bus ? 'shock' : 'calm'},
            {seat: 1, far: true, i: 5, lx: -1, mood: t > bus ? 'shock' : 'calm'},
            {seat: 0, goat: true, lx: 0.3 * sn(t, 2.9)},
          ]}
        >
          {/* what is left of the old price sign */}
          <g transform={`translate(${372} ${548 + sn(t, 0.62) * 5}) rotate(${8 + sn(t, 0.62) * 3})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <path d="M-88 -62H96V66H-84L-62 42L-90 20L-60 -2L-88 -24L-66 -44Z" fill="#fffdf6" />
            <path d="M-86 -62H96V-36H-72Z" fill="url(#g-blue)" strokeWidth={4} />
            <Txt x={14} y={32} s={46} c={RED}>
              0,036
            </Txt>
          </g>
        </Coach>
      </Shot>
      <Shot t={t} a={go}>
        <Place id="meadow" v={u} d={1}>
          <Bus t={t} x={bx} y={1056} s={1.05} roll={bx * 1} mood="happy" riders={[-1, 0, 4, 1, 3]} win={[<GoatHead key="g" t={t} x={0} y={10} s={0.42} />, null, null, null, null]} rich />
          {[...Array(6)].map((_, i) => {
            const q = (t * 0.9 + i / 6) % 1;
            return <circle key={i} cx={bx - 600 - q * 200} cy={1010 - q * 90 - rnd(i) * 20} r={14 + q * 40} fill="#fff" opacity={0.9 * (1 - q)} />;
          })}
        </Place>
      </Shot>
      <Recap t={t} a={rec} rows={['MEAN = the total, shared equally', 'MEDIAN = the middle of the line', 'MODE = the most common', 'One extreme value drags the mean.']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#f6b42c', 960, 540]},
  {C: S3, k: 'dis'},
  {C: S4, k: 'cut'},
  {C: S5, from: ['#dd2f45', 960, 540]},
  {C: S6, from: ['#ffffff', 960, 540]},
  {C: S7, k: 'cut'},
  {C: S8, k: 'zoom'},
  {C: S9, from: ['#2563c9', 960, 540]},
  {C: S10, k: 'zoom'},
  {C: S11, k: 'cut'},
  {C: S12, k: 'zoom'},
  {C: S13, from: ['#fff8ea', 960, 540]},
  {C: S14, k: 'cut'},
  {C: S15, k: 'cut'},
  {C: S16, from: ['#2563c9', 960, 560]},
  {C: S17, from: ['#f4735e', 960, 540]},
  {C: S18, from: ['#fff8ea', 960, 540]},
  {C: S19, k: 'cut'},
  {C: S20, k: 'zoom'},
  {C: S21, from: ['#f6b42c', 960, 540]},
  {C: S22, from: ['#dd2f45', 960, 540]},
];
