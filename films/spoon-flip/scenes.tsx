// "Why Does a Spoon Turn You Upside Down?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Cross, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Rays, Recap, Spark, Sparks, Tag, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Aunt, Bag, Ball, Beam, BentGarden, Butterfly, CarMirror, Garden, Grape, Jar, Leaf, Lorry, NAVY, Paint, RoundMirror, SKYB, Seen, Slab, SpinachTree, Spoon, SpoonSide, TANG, Teapot, Tile, Tooth, TripodCam, Wedge, Who, along, bounce, bump, go, hollowSize, lin, popIn, spot, unit, type Feel, type Hue, type Pose} from './cast';

type T = {t: number};
/** a round window that opens on another shot */
const Iris: React.FC<{id: string; x: number; y: number; p: number; c?: string; children: any}> = ({id, x, y, p, c = '#fff', children}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={p < 1 ? `url(#${id})` : undefined}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={40 * (1 - p) + 6} />}
    </g>
  );
/** the garden out of focus, for close-ups */
const Soft: React.FC<{t: number; v: View; d?: number; children?: any}> = ({t, v, d = 0.45, children}) => (
  <g>
    <Place id="garden_blur" v={v} d={d} />
    <Motes t={t} n={24} c="#fffbe0" o={0.8} r={7} />
    {children}
  </g>
);
/** her head and shoulders, centred on 0,0; h = height of the head */
const Bust: React.FC<{t: number; h: number; feel: Feel; id?: Pose; lx?: number; ly?: number; a?: number; leaf?: number; x?: number; y?: number; flap?: number; hd?: boolean}> = ({t, h, feel, id = 'front', lx = 0, ly = 0, a = 0, leaf = 1, x = 0, y = 0, flap = 0, hd = true}) => {
  const k = h / 290;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <Who t={t} id={id} x={0} y={((id === 'pose' ? 1630 : 1540) - (id === 'pose' ? 285 : 170)) * k} gh={1540 * k} feel={feel} lx={lx} ly={ly} leaf={leaf} flap={flap} hd={hd} />
    </g>
  );
};
/** the garden behind her as the hollow shows it, and as the back shows it (wider, and bent) */
const InHollow = <BentGarden rx={110} ry={150} sx={560} sy={640} b={0.5} cy={520} id="garden_blur" />;
const InBack = <BentGarden rx={108} ry={152} sx={860} sy={700} b={1} cy={540} />;

/* 0  It is a family lunch. Something green is stuck in your teeth ... The only mirror in reach is a spoon. */
const S0: React.FC<T> = ({t}) => {
  const green = wd(0, 'green'),
    land = wd(0, 'your') - 0.12,
    photo = wd(0, 'The') - 0.02,
    only = wd(0, 'only') - 0.16,
    tray = wd(0, 'reach') + 0.1,
    spoon = wd(0, 'spoon');
  const GX = 930,
    GY = 1205,
    GH = 740,
    [mx, my] = spot('front', GX, GY, GH, 246, 252);
  const one = wd(0, 'one');
  const v = t < photo
    ? fly(t, [[0, 1000, 520, 1.04], [1.5, 960, 600, 1.28], [green - 0.25, 930, 640, 1.45], [green + 0.32, mx, my, 15], [land + 0.4, mx, my, 19]], t > green ? 0.1 : 1)
    : t < only
      ? knock(fly(t, [[photo, 900, 560, 1.08], [wd(0, 'photo') - 0.1, 860, 580, 1.12], [wd(0, 'photo') + 0.45, 560, 570, 1.52], [one - 0.1, 600, 580, 1.5], [one + 0.4, 850, 600, 1.42], [only, 880, 600, 1.5]]), t, one, 10)
      : fly(t, [[only, 960, 700, 1.38], [tray, 990, 700, 1.45], [spoon, 1080, 680, 1.52], [LE(0) + 1.2, 1130, 640, 1.62]]);
  const hop = Math.abs(Math.sin(t * 5)) * 14 * cl(2 - t);
  const inn = pr(t, land - 0.1, land + 0.4, ei),
    jarIn = pr(t, only, only + 0.3, back),
    grapeIn = pr(t, wd(0, 'in', 2) - 0.1, wd(0, 'in', 2) + 0.25, back),
    slide = pr(t, tray + 0.15, tray + 0.95, ei) * 1500,
    trayIn = pr(t, tray - 0.35, tray + 0.05, eo),
    up = pr(t, spoon - 0.28, spoon + 0.15, back);
  const people = (
    <g>
      <Who t={t} id="beckon" x={1470} y={960} gh={560 + (t > photo ? 30 : 0)} feel="joy" a={sn(t, 0.8) * 2.4} />
      {t >= photo && t < only && <TripodCam t={t} x={420} y={935} s={0.76} left={60 - Math.max(0, t - wd(0, 'photo')) * 3} />}
    </g>
  );
  const spoonNow = (
              <Spoon t={t} x={mix(1190, 1240, up)} y={mix(1030, 680, up)} s={mix(0.34, 0.74, up)} a={mix(84, 9, up) + sn(t, 1.7) * 2 * up} side="hollow" face={mix(0.45, 1, up)}>
                <Seen t={t} kind="hollow" bg={InHollow} />
              </Spoon>
  );
  return (
    <g>
      <Paint />
      {t < photo && inn < 1 && (
        <Garden t={t} v={v}>
          {people}
          <Butterfly t={t} x={620 + t * 60} y={520 + sn(t, 1.3) * 40} />
          <Who t={t} id="front" x={GX} y={GY - hop} gh={GH} feel="grin" leaf={1} flap={sn(t, 1.1) * 0.4} hd grin={88} lx={t > 1.9 ? 0 : 0.7} />
        </Garden>
      )}
      {inn > 0 && t < photo && (
        <Iris id="i0" x={960} y={560} p={inn} c="#ffffff">
          {(() => {
            const w = fly(t, [[land, 430, 420, 1.75], [photo, 760, 500, 1.1]]);
            return (
              <g>
                <Place id="smileland" v={w} d={1}>
                  <Clouds t={t} y={150} n={3} c="#ffffff" o={0.55} v={90} />
                  <Leaf x={300} y={640} s={3.7} a={14 + sn(t, 0.5) * 9} bend={14 + sn(t, 0.36) * 12} />
                  <path d="M262 652q40 -22 86 0" stroke="#1d5a2c" strokeWidth={14} fill="none" strokeLinecap="round" />
                  <Sparks t={t} n={7} x={560} y={220} w={1100} h={500} r={34} c="#fff" />
                </Place>
                {[...Array(7)].map((_, i) => {
                  const q = (t * 1.5 + rnd(i)) % 1;
                  return <rect key={i} x={-300 + q * 2500} y={150 + rnd(i * 5) * 620} width={230} height={7} rx={4} fill="#fff" opacity={0.75 * Math.sin(q * Math.PI)} />;
                })}
              </g>
            );
          })()}
        </Iris>
      )}
      {t >= photo && t < only && (
        <Garden t={t} v={v}>
          {people}
          {t < one ? (
            <Who t={t} id="front" x={GX} y={GY} gh={GH} feel={t > wd(0, 'photo') ? 'tight' : 'happy'} hd lx={t > wd(0, 'photo') ? -1 : 0} />
          ) : (
            <Who t={t} id="oops" x={GX} y={GY - bump(t, one, one + 0.4) * 70} gh={GH} feel="shock" lx={-0.9} />
          )}
        </Garden>
      )}
      {t >= only && (
        <Garden
          t={t}
          v={v}
          front={
            <g>
              {t <= spoon - 0.28 && spoonNow}
              {/* everything else that shines is cleared away */}
              <g transform={`translate(${slide} ${-bump(t, tray + 0.05, tray + 0.5) * 26})`}>
                {trayIn > 0 && <path d={`M${mix(1900, 1010, trayIn)} 1046h640l-40 34h-560Z`} fill="url(#mRim)" stroke="#3d5166" strokeWidth={5} strokeLinejoin="round" />}
                <Teapot x={mix(1240, 1520, trayIn)} y={1042} s={0.92} />
                <Jar x={mix(1700, mix(1140, 1250, trayIn), jarIn)} y={1046} s={0.86}>
                  <g transform="translate(6 -118) scale(.5 .22)" opacity=".5">
                    <ellipse rx={70} ry={80} fill="#7a3a20" />
                  </g>
                </Jar>
                <g transform={`translate(${mix(700, mix(1010, 1090, trayIn), grapeIn)} 1010)`}>
                  <Grape x={0} y={0} s={0.72} />
                </g>
              </g>
              {t > spoon - 0.28 && (
                <g>
                  <Glow x={1240} y={690} r={420 * up} c="#ffffff" o={0.95} />
                  <radialGradient id="ray0">
                    <stop offset=".25" stopColor="#fff" />
                    <stop offset="1" stopColor="#000" />
                  </radialGradient>
                  <mask id="ray0m" maskUnits="userSpaceOnUse" x={840} y={290} width={800} height={800}>
                    <circle cx={1240} cy={690} r={340} fill="url(#ray0)" />
                  </mask>
                  <g mask="url(#ray0m)">
                    <Rays x={1240} y={690} n={12} r={360 * up} c="#ffffff" o={0.6} a={t * 24} />
                  </g>
                </g>
              )}
              {t > spoon - 0.28 && spoonNow}
              {t > spoon && [0, 1, 2].map((i) => <Spark key={i} x={1240 + [-74, 66, 26][i]} y={680 + [-84, -40, 330][i]} r={46 * bump(t, spoon + i * 0.16, spoon + 0.7 + i * 0.16)} c="#fff" />)}
            </g>
          }
        >
          <Who t={t} id="beckon" x={1560} y={960} gh={520} feel="joy" a={sn(t, 0.8) * 2.4} />
          <Who t={t} id={t > tray ? 'front' : 'closeup'} x={t > tray ? 800 : 830} y={1290} gh={900} feel={t > spoon ? 'shock' : t > tray ? 'worry' : t > wd(0, 'mirror') ? 'tight' : 'grin'} leaf={1} hd lx={t > tray ? 1 : 0.7} ly={0.6} a={t > tray ? 0 : bump(t, only, only + 0.5) * 5 + bump(t, only + 0.6, only + 1.1) * 4} />
        </Garden>
      )}
    </g>
  );
};

/* 1  You look into it, and there is your face, upside down. This is not helpful. */
const S1: React.FC<T> = ({t}) => {
  const face = wd(1, 'your') - 0.1,
    down = wd(1, 'upside'),
    trick = wd(1, 'This') - 0.12;
  const X = 640,
    Y = 1560,
    H = 1500,
    [sx, sy] = spot('peer', X, Y, H, 700, 140);
  const v = fly(t, [[L(1) - 0.4, 800, 420, 1.05], [wd(1, 'into'), 830, 380, 1.25], [face - 0.35, sx - 40, sy + 20, 2.1], [face + 0.4, sx - 14, sy, 7]]),
    p = pr(t, face - 0.1, face + 0.45, ei),
    [ix, iy] = proj(v, sx - 14, sy);
  const w = fly(t, [[face, 960, 540, 1.18], [down, 960, 540, 1.04], [trick, 960, 520, 1.1]]);
  const nod = kf(t, [[down + 0.45, 0], [down + 0.8, 20], [trick - 0.1, 24]]);
  const u = fly(t, [[trick, 900, 540, 1.12], [LE(1) + 0.6, 980, 540, 1.04]]),
    drop = pr(t, trick + 0.05, trick + 0.5, back);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Soft t={t} v={v}>
          <Layer v={v}>
            <Who
              t={t} id="peer" x={X} y={Y} gh={H} feel={t > wd(1, 'into') ? 'grin' : 'happy'} leaf={1} lx={0.8} ly={-0.1} hd
              a={bump(t, L(1), wd(1, 'into')) * 1.5}
              under={<SpoonSide x={700} y={mix(330, 140, pr(t, L(1) - 0.3, wd(1, 'look'), back))} s={1.15} a={4 + sn(t, 1.9) * 2} />}
            />
          </Layer>
        </Soft>
      )}
      {p > 0 && t < trick && (
        <Iris id="i1" x={ix} y={iy} p={p}>
          <Soft t={t} v={w}>
            <Layer v={w}>
              <Spoon t={t} x={960} y={560} s={3.45} side="hollow" a={sn(t, 3.1) * 1.2}>
                <Seen t={t} kind="hollow" blur={mix(13, 0, pr(t, face + 0.15, down - 0.05, eo))} bg={InHollow}>
                  <Bust t={t} h={104} feel={t > down ? 'shock' : 'grin'} a={nod} flap={sn(t, 0.9) * 0.4} />
                </Seen>
              </Spoon>
            </Layer>
          </Soft>
          <Pop t={t} a={down} b={trick - 0.05} x={960} y={965} s={128} c="#ffffff" edge="#e8590c">
            UPSIDE DOWN
          </Pop>
        </Iris>
      )}
      {t >= trick && (
        <Soft t={t} v={u}>
          <Layer v={u}>
            <Spoon t={t} x={1370} y={500} s={2.5} side="hollow" a={-3 + sn(t, 2.2) * 1.5}>
              <Seen t={t} kind="hollow" bg={InHollow}>
                <Bust t={t} h={112} feel={t > wd(1, 'not') ? 'sly' : 'grin'} a={180 + sn(t, 1.9) * 4} />
              </Seen>
            </Spoon>
            {/* she hangs head down; now the reflection is the right way up */}
            <g transform={`rotate(${sn(t, 1.9) * 4} 560 -500)`}>
              <Who t={t} id="front" x={560} y={mix(-900, -420, drop)} gh={1330} a={180} feel={t > wd(1, 'not') ? 'tight' : 'happy'} lx={-0.9} hd leaf={0} />
            </g>
          </Layer>
        </Soft>
      )}
    </g>
  );
};

/* 2  You try the back, and you are the right way up, but tiny. One spoon, two of you. Is it broken? */
const S2: React.FC<T> = ({t}) => {
  const bk = wd(2, 'back,'),
    hill = wd(2, 'you', 2) - 0.12,
    up = wd(2, 'right'),
    tiny = wd(2, 'tiny.'),
    one = wd(2, 'One') - 0.14,
    two = wd(2, 'two') - 0.05,
    brk = wd(2, 'broken');
  const turn = pr(t, wd(2, 'try') - 0.1, bk + 0.12, eio),
    f = Math.cos(turn * Math.PI);
  const v = fly(t, [[L(2) - 0.4, 960, 540, 1.05], [bk, 960, 540, 1.1], [hill, 960, 530, 1.6]]),
    w = fly(t, [[hill, 700, 620, 2.4], [up, 945, 650, 2.1], [tiny - 0.1, 945, 640, 1.8], [tiny + 0.45, 945, 560, 1.12], [one + 0.3, 945, 540, 1.05]]),
    u = knock(knock(fly(t, [[one, 960, 500, 1.18], [two + 0.5, 960, 540, 1.02], [LE(2) + 0.8, 960, 530, 1.1]]), t, brk, 12, 0.25), t, brk + 0.3, 12, 0.25);
  const dive = pr(t, hill - 0.15, hill + 0.35, ei),
    size = mix(330, 200, pr(t, tiny - 0.05, tiny + 0.5));
  const apart = pr(t, two, two + 0.5, back),
    wince = t > brk,
    hit = Math.max(0, 1 - Math.abs(t - brk - 0.06) / 0.12) + Math.max(0, 1 - Math.abs(t - brk - 0.36) / 0.12);
  const wave = t > two + 0.55 && !wince;
  return (
    <g>
      <Paint />
      {dive < 1 && (
        <Soft t={t} v={v}>
          <Layer v={v}>
            <Spoon t={t} x={960} y={560} s={3.4} side={f > 0 ? 'hollow' : 'back'} face={f}>
              {f > 0 ? (
                <g transform={`scale(${Math.max(0.05, f)} 1)`}>
                  <Seen t={t} kind="hollow" bg={InHollow}>
                    <Bust t={t} h={104} feel="worry" />
                  </Seen>
                </g>
              ) : (
                <g transform={`scale(${Math.max(0.05, -f)} 1)`}>
                  <Seen t={t} kind="back" bg={InBack}>
                    <Bust t={t} h={56} y={10} feel="shock" />
                  </Seen>
                </g>
              )}
            </Spoon>
            {t < bk + 0.2 && [0, 1, 2].map((i) => <path key={i} d={`M${420 + i * 20} ${880 + i * 46}Q960 ${1010 + i * 50} ${1500 - i * 20} ${880 + i * 46}`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="190 900" strokeDashoffset={-turn * 1100 + i * 90} opacity={bump(t, L(2) + 0.1, bk + 0.2)} />)}
          </Layer>
        </Soft>
      )}
      {dive > 0 && t < one && (
        <Iris id="i2" x={960} y={560} p={dive}>
          <Place id="dome" v={w} d={1}>
            <defs>
              <radialGradient id="mk2">
                <stop offset=".5" stopColor="#fff" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <mask id="ms2" maskUnits="userSpaceOnUse" x={300} y={380} width={1300} height={480}>
                <ellipse cx={945} cy={650} rx={600} ry={250} fill="url(#mk2)" />
              </mask>
            </defs>
            <g mask="url(#ms2)">
              <g transform="translate(945 650)">
                <Seen t={t} kind="back" bg={<g opacity=".72"><BentGarden rx={620} ry={260} sx={900} sy={560} cy={600} b={0.8} /></g>}>
                  <Aunt t={t} id="aim" x={-170} y={146} gh={size * 0.46} feel="happy" />
                  <Who t={t} id={t > tiny ? 'oops' : 'front'} x={0} y={190} gh={size} feel={t > tiny ? 'shock' : 'grin'} leaf={1} hd={t <= tiny} />
                </Seen>
              </g>
            </g>
            <Clouds t={t} y={130} n={3} c="#ffffff" o={0.5} v={34} />
            {[0, 1].map((i) => (
              <Butterfly key={i} t={t + i} x={600 + i * 620 + sn(t, 3, i * 0.4) * 60} y={820 + sn(t, 1.7, i * 0.3) * 40} s={0.9} c={i ? '#fff' : '#ff8a1f'} />
            ))}
          </Place>
          <Pop t={t} a={up} b={tiny - 0.12} x={960} y={190} s={118} c="#ffffff" edge="#1f7fc4">
            right way up
          </Pop>
          <Pop t={t} a={tiny} b={one} x={960} y={200} s={70} c="#ffffff" edge="#e8590c">
            but tiny
          </Pop>
        </Iris>
      )}
      {t >= one && (
        <Soft t={t} v={u}>
          <Layer v={u}>
            {t > two + 0.2 && (
              <g transform={`translate(0 ${(1 - pr(t, two + 0.2, two + 0.65, back)) * 700})`}>
                <Who t={t} id={wince ? 'oops' : 'front'} x={960} y={1620} gh={1150} feel={wince ? 'shock' : 'worry'} lx={wince ? 0 : sn(t, 1.3) > 0 ? 1 : -1} ly={-0.4} hd />
              </g>
            )}
            {[-1, 1].map((d) => {
              const hol = d < 0;
              return (
                <Spoon key={d} t={t} x={960 + d * 470 * apart} y={400} s={1.95} a={d * (4 * apart + hit * 5)} side={hol ? 'hollow' : 'back'} face={apart < 0.5 && hol ? 0.05 : 1}>
                  <Seen t={t} kind={hol ? 'hollow' : 'back'} bg={hol ? InHollow : InBack}>
                    {/* each arm is on the other side in the picture: they wave at each other */}
                    <Bust t={t} id={wince ? 'oops' : wave ? 'pose' : 'front'} h={(hol ? 100 : 66) * (wave ? 0.8 : 1)} feel={wince ? 'shock' : 'grin'} lx={0.9} a={wave ? sn(t, 0.7) * 6 : 0} x={wince ? sn(t, 0.09) * 2 : 0} y={wave ? 16 : 0} hd={!wave && !wince} />
                  </Seen>
                </Spoon>
              );
            })}
            {wince && [-1, 1].map((d) => [0, 1, 2].map((i) => <path key={d + '' + i} d="M0 -34V-70" stroke="#fff" strokeWidth={11} strokeLinecap="round" transform={`translate(${960 + d * 262} 470) rotate(${-d * (60 + i * 34)})`} opacity={cl(hit * 1.4)} />))}
          </Layer>
          <Tag t={t} a={two + 0.35} x={330} y={890} c="#1f7fc4" s={54}>
            hollow
          </Tag>
          <Tag t={t} a={two + 0.5} x={1590} y={890} c="#e8590c" s={54}>
            back
          </Tag>
        </Soft>
      )}
    </g>
  );
};

/* 3  No. A mirror has one trick. Light comes in, and bounces off at the same angle. That is reflection. */
const LAMP: P = [1395, 236],
  HIT: P = [860, 966];
const S3: React.FC<T> = ({t}) => {
  const no = wd(3, 'No.'),
    trick = wd(3, 'trick.'),
    inn = wd(3, 'Light') + 0.05,
    hit = wd(3, 'bounces'),
    same = wd(3, 'same'),
    that = wd(3, 'That') - 0.12;
  const d1 = unit(LAMP, HIT),
    d2 = bounce(d1, [0, -1]),
    end = go(HIT, d2, 1080),
    path: P[] = [LAMP, HIT, end],
    first = Math.hypot(HIT[0] - LAMP[0], HIT[1] - LAMP[1]) / (Math.hypot(HIT[0] - LAMP[0], HIT[1] - LAMP[1]) + 1080);
  const p = t < hit ? first * pr(t, inn, hit, ei) : mix(first, 1, pr(t, hit, hit + 0.75, eo));
  const v = knock(knock(fly(t, [[L(3) - 0.4, 1060, 520, 1.04], [no + 0.5, 1180, 460, 1.32], [trick, 1250, 560, 1.42], [inn, 930, 540, 1.1], [hit, 830, 680, 1.24], [same - 0.1, 830, 660, 1.27], [that, 850, 660, 1.4]]), t, hit, 14), t, no, 12);
  const pop = pr(t, no - 0.1, no + 0.35, back),
    hop = pr(t, no + 0.35, wd(3, 'mirror') + 0.3, lin),
    back2 = pr(t, trick + 0.35, inn - 0.05, eio),
    shelf: P = [1300, 684];
  const bx = back2 > 0 ? mix(shelf[0], LAMP[0], back2) : mix(LAMP[0], shelf[0], hop),
    by = back2 > 0 ? mix(shelf[1], LAMP[1], back2) - Math.sin(back2 * Math.PI) * 60 : mix(LAMP[1], shelf[1], hop) - Math.sin(hop * Math.PI) * 170;
  const [ex, ey] = along(path, p),
    bow = bump(t, trick - 0.1, trick + 0.4),
    ang = (Math.atan2(LAMP[1] - HIT[1], LAMP[0] - HIT[0]) * 180) / Math.PI, // measured from the hit point
    out = (Math.atan2(d2[1], d2[0]) * 180) / Math.PI;
  const u = fly(t, [[that, 960, 640, 1.3], [that + 0.9, 960, 560, 1.03], [LE(3) + 0.8, 960, 550, 1.07]]);
  const st = [0, 1, 3, 4, 2].map((i) => ({i, x: 230 + i * 365, a: [24, 40, 30, 42, 22][i] * (i % 2 ? -1 : 1), c: (['orange', 'blue', 'sun', 'orange', 'blue'] as Hue[])[i]}));
  return (
    <g>
      <Paint />
      {t < that + 0.45 && (
        <Place id="sunroom" v={v} d={1}>
          <Glow x={LAMP[0]} y={LAMP[1]} r={190 + 12 * sn(t, 0.8)} c="#fff1a8" o={0.95} />
          <Who t={t} id="peer" x={mix(-60, 270, pr(t, trick - 0.15, trick + 0.55, eo))} y={1020 - Math.abs(Math.sin((t - trick) * 9)) * 16 * (1 - pr(t, trick + 0.4, trick + 0.55))} gh={640} feel={t > hit ? 'shock' : 'happy'} lx={0.5} ly={t > inn && t < hit + 0.2 ? 0.7 : -0.4} shade under={<SpoonSide x={700} y={146} s={1.1} a={sn(t, 1.9) * 3} />} />
          {/* a flat mirror on the floor, its back shaded as in the book */}
          <g strokeLinejoin="round">
            <ellipse cx={860} cy={1012} rx={330} ry={16} fill="#54648c" opacity=".25" />
            <path d="M560 986H1160V1004H560Z" fill="#a9bccb" stroke="#3d5166" strokeWidth={4} />
            {[...Array(24)].map((_, i) => (
              <path key={i} d={`M${570 + i * 25} 1003l12 -16`} stroke="#5d7389" strokeWidth={3} />
            ))}
            <path d="M610 948H1110L1160 986H560Z" fill="url(#gGlass)" stroke="#3d5166" strokeWidth={5} />
            <path d="M700 980L760 952H820L760 980ZM900 980L950 952H968L918 980Z" fill="#fff" opacity=".85" />
          </g>
          <Wedge x={HIT[0]} y={HIT[1]} a={ang} b={-90} r={250 * pr(t, same - 0.05, same + 0.3, back)} c={TANG} />
          <Wedge x={HIT[0]} y={HIT[1]} a={out} b={-90} r={250 * pr(t, same + 0.12, same + 0.47, back)} c={TANG} />
          {t > hit && <path d={`M${HIT[0]} ${HIT[1]}V${HIT[1] - 430 * pr(t, hit, hit + 0.4, eo)}`} stroke={NAVY} strokeWidth={7} strokeDasharray="4 17" strokeLinecap="round" />}
          <Beam t={t} pts={path} p={p} w={13} />
          <Poof t={t} a={hit} x={HIT[0]} y={HIT[1]} r={64} n={8} c="#ffffff" />
          {t > inn ? (
            <Ball t={t} x={ex} y={ey} r={44} hat feel={t > hit ? 'joy' : 'go'} lx={t < hit ? -0.8 : -0.5} sq={bump(t, hit - 0.04, hit + 0.16)} />
          ) : (
            <Ball t={t} x={bx} y={by - 4 + bow * 6} r={44 * pop} hat feel={bow > 0.2 ? 'bow' : t > trick ? 'joy' : 'go'} a={bow * -34} lx={-0.8} sq={bump(t, wd(3, 'mirror') + 0.28, wd(3, 'mirror') + 0.5)} />
          )}
        </Place>
      )}
      <Pop t={t} a={no} b={wd(3, 'mirror') + 0.3} x={620} y={330} s={210} c="#ffffff" edge="#e8590c" r={-5}>
        No!
      </Pop>
      <Pop t={t} a={wd(3, 'one')} b={inn - 0.02} x={860} y={300} s={130} c="#ffffff" edge="#1f7fc4">
        one trick
      </Pop>
      <Pop t={t} a={same} b={that} x={960} y={150} s={118} c="#ffffff" edge="#e8590c">
        same angle
      </Pop>
      <Iris id="i3" x={960} y={760} p={pr(t, that, that + 0.45, ei)}>
        <Place id="tilehall" v={u} d={1}>
          {st.map(({i, x, a, c}) => {
            const Y = 900,
              r = (a * Math.PI) / 180,
              s0: P = [x - Math.tan(r) * 330, Y - 330],
              di = unit(s0, [x, Y]),
              o = bounce(di, [0, -1]),
              e = go([x, Y], o, 330 / Math.cos(r));
            const cheat = i === 2,
              c0 = that + 0.35, // the middle ball tries another angle, is caught, and does it again
              T0 = cheat ? cl((t - c0) / 1.05) : 0,
              ph = cheat ? (t < c0 + 1.05 ? T0 : cl(0.5 + (t - c0 - 1.05) / 1.0)) : (t * 0.95 + i * 0.23) % 1,
              wrong = go([x, Y], [Math.sin(0.12), -Math.cos(0.12)], 280);
            const pts: P[] = [s0, [x, Y], e],
              bad = cheat && t < c0 + 1.05 && T0 > 0.5,
              q = bad ? Math.sin((T0 - 0.5) * 2 * Math.PI) : 0,
              [px, py] = bad ? [mix(x, wrong[0], q), mix(Y, wrong[1], q)] : along(pts, ph);
            const A = (Math.atan2(s0[1] - Y, s0[0] - x) * 180) / Math.PI,
              B = (Math.atan2(o[1], o[0]) * 180) / Math.PI,
              g = popIn(t, that + 0.12 + i * 0.07);
            return (
              <g key={i}>
                <Wedge x={x} y={Y} a={A} b={-90} r={120 * g} c={i % 2 ? SKYB : TANG} o={0.55} />
                <Wedge x={x} y={Y} a={B} b={-90} r={120 * g} c={i % 2 ? SKYB : TANG} o={0.55} />
                <path d={`M${x} ${Y}V${Y - 210}`} stroke={NAVY} strokeWidth={5} strokeDasharray="3 13" strokeLinecap="round" />
                <Beam t={t} pts={pts} c={c} w={8} o={0.75} p={g} />
                <Slab t={t} x={x} y={Y} ang={90} l={170} up={-90} mood={bad ? 'cross' : ph > 0.45 && ph < 0.62 ? 'joy' : 'calm'} look={cl((px - x) / 90, -1, 1)} ly={-0.8} seed={i} />
                <Ball t={t} x={px} y={py - 20} r={30 * g} c={c} feel={bad ? 'oops' : 'joy'} sq={bump(ph, 0.46, 0.56)} />
                {bad && <Cross t={t} a={c0 + 0.62} x={wrong[0] + 74} y={wrong[1] - 20} s={42} />}
              </g>
            );
          })}
        </Place>
        <Pop t={t} a={wd(3, 'reflection.')} x={960} y={180} s={150} c="#ffffff" edge="#1f7fc4">
          reflection
        </Pop>
      </Iris>
    </g>
  );
};

/* 4  Think of a flat mirror as a crowd of tiny mirrors, facing the same way. That is a plane mirror ... */
const S4: React.FC<T> = ({t}) => {
  const same = wd(4, 'same'),
    build = wd(4, 'way.') + 0.1,
    plane = wd(4, 'plane'),
    you = wd(4, 'You') - 0.14,
    size = wd(4, 'size,'),
    right = wd(4, 'right');
  const v = knock(fly(t, [[L(4) - 0.4, 700, 860, 1.9], [wd(4, 'crowd'), 860, 760, 1.35], [wd(4, 'tiny') + 0.3, 960, 640, 1.24], [same - 0.1, 960, 652, 1.27], [build + 0.8, 960, 540, 1.04], [you, 960, 520, 1.16]]), t, same + 0.1, 10);
  const snap = pr(t, same - 0.02, same + 0.2, back);
  const S = 1.42,
    G = 104 * S * 0.985;
  const order = [...Array(18)].map((_, i) => i);
  // the second shot: a mirror seen from the side, exactly in the middle, so that both halves of the screen match
  const z = Math.exp(kf(t, [[you, Math.log(1.2)], [size, Math.log(1.03)], [LE(4) + 0.8, Math.log(1.1)]])),
    w: View = {cx: 960, cy: kf(t, [[you, 620], [size, 548], [LE(4) + 0.8, 560]]) + sn(t, 5.9) * 4, z};
  const j1 = pr(t, size + 0.18, size + 0.52, eio),
    j2 = pr(t, right - 0.18, right + 0.16, eio),
    gx = 640 - 190 * j1 + 130 * j2,
    gy = 1010 - (bump(t, size + 0.18, size + 0.52) + bump(t, right - 0.18, right + 0.16)) * 120;
  const cheer = t > right + 0.1,
    pose: Pose = cheer ? 'pose' : 'front',
    look = t > size + 0.1 && !cheer ? 1 : 0.8;
  const top = gy - 700 * (cheer ? 1.056 : 0.995);
  const half = (
    <g>
      <Place id="tilehall" v={w} d={1} />
      <Layer v={w}>
        <Who t={t} id={pose} x={gx} y={gy} gh={700} feel={cheer ? 'joy' : t > size + 0.1 ? 'sly' : 'happy'} lx={look} hd shade leaf={0} a={(j1 - j2) * -3 * Number(j1 < 1 || (j2 > 0 && j2 < 1))} />
      </Layer>
    </g>
  );
  const line = pr(t, wd(4, 'same', 2) - 0.15, wd(4, 'same', 2) + 0.35, eo);
  return (
    <g>
      <Paint />
      {t < you ? (
        <Place id="tilehall" v={v} d={1}>
          {order.map((i) => {
            const row = i % 2,
              k = Math.floor(i / 2),
              speed = 1 - pr(t, same - 0.35, same),
              x0 = -420 + k * 330 + row * 165 + (Math.min(t, same - 0.1) - L(4)) * 62,
              y0 = row ? 1056 : 966;
            const col = i % 6,
              r = Math.floor(i / 6),
              fx = 960 + (col - 2.5) * G,
              fy = 905 - (2 - r) * G,
              q = pr(t, build + (2 - r) * 0.22 + rnd(i) * 0.12, build + (2 - r) * 0.22 + 0.42 + rnd(i) * 0.12, eio);
            const wild = (rnd(i * 4.4) - 0.5) * 1.05 + sn(t, 1.6 + rnd(i), rnd(i * 2)) * 0.25;
            return {i, y: q > 0 ? 2000 + r : y0, el: (
              <Tile
                key={i} t={t} x={mix(x0, fx, q)} y={mix(y0, fy, q) - Math.sin(q * Math.PI) * 190} s={mix(1.72, S, q)} seed={i}
                turn={wild * (1 - snap)} go={speed} mood={t > plane ? 'joy' : q > 0 && q < 1 ? 'oops' : t > same ? 'proud' : 'calm'} feet={q > 0.96 ? 0 : 1}
                up={bump(t, same, same + 0.25) * 26} look={sn(t, 2.1, rnd(i)) * (1 - snap)} arms={t > plane && q >= 1 ? 1 : 0}
              />
            )};
          }).sort((a, b) => a.y - b.y).map((q) => q.el)}
          {t > plane - 0.1 && (
            <g>
              <clipPath id="wall4">
                <rect x={960 - G * 3} y={905 - G * 2.98 - 12} width={G * 6} height={G * 3} rx={16} />
              </clipPath>
              <g clipPath="url(#wall4)">
                <path d={`M${mix(200, 1900, pr(t, plane - 0.1, plane + 0.8))} 300h170l-300 700h-170Z`} fill="#fff" opacity=".6" />
              </g>
              <Sparks t={t} n={8} x={520} y={440} w={900} h={440} r={30} c="#fff" />
            </g>
          )}
        </Place>
      ) : (
        <g>
          {half}
          <clipPath id="beyond">
            <rect x={960} y={0} width={960} height={1080} />
          </clipPath>
          <g clipPath="url(#beyond)">
            <g transform="translate(1920 0) scale(-1 1)">{half}</g>
            <rect x={960} y={0} width={960} height={1080} fill="#d3efff" opacity=".34" />
            <path d={`M${1000 + ((t * 260) % 1500)} 0h120l-420 1080h-120Z`} fill="#fff" opacity=".28" />
          </g>
          <Layer v={w}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Slab key={i} t={t} x={960} y={948 - i * 130} ang={0} l={126} mood={cheer ? 'joy' : 'proud'} seed={i} />
            ))}
            {line > 0 && (
              <g stroke="#e8590c" strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round">
                <path d={`M${gx} ${top}H${mix(gx, 1920 - gx, line)}`} />
                <path d={`M${gx} ${gy - 6}H${mix(gx, 1920 - gx, line)}`} />
              </g>
            )}
          </Layer>
        </g>
      )}
      <Pop t={t} a={plane} b={you} x={960} y={180} s={140} c="#ffffff" edge="#e8590c">
        plane mirror
      </Pop>
      <Pop t={t} a={wd(4, 'same', 2)} b={right - 0.05} x={960} y={120} s={96} c="#ffffff" edge="#1f7fc4">
        same size
      </Pop>
      <Pop t={t} a={right} x={960} y={120} s={96} c="#ffffff" edge="#1f7fc4">
        right way up
      </Pop>
    </g>
  );
};

/* ---- the curved wall of tiny mirrors, used in 5, 6 and 8. Side view: light comes from the left ---- */
const AY = 520, // the axis
  XV = 1500, // the deepest point of the hollow
  RAD = 900,
  STEP = 131;
/** where tile i (-3 to 3) sits when the wall is bent by k, and how far it should lean */
const seat = (i: number, k = 1): {p: P; lean: number} => {
  if (k < 0.001) return {p: [XV, AY + i * STEP], lean: 0};
  const R = RAD / k,
    f = (i * STEP) / R;
  return {p: [XV - R + R * Math.cos(f), AY + R * Math.sin(f)], lean: (f * 180) / Math.PI};
};
/** light from a point, off tile i and on until it reaches x = far. The angles come from the law of reflection */
const viaTile = (from: P, i: number, far: number): P[] => {
  const {p, lean} = seat(i),
    g = (lean * Math.PI) / 180,
    n: P = [-Math.cos(g), -Math.sin(g)],
    o = bounce(unit(from, p), n);
  return [from, p, go(p, o, (far - p[0]) / o[0])];
};
const yAt = (r: P[], x: number) => r[1][1] + ((x - r[1][0]) * (r[2][1] - r[1][1])) / (r[2][0] - r[1][0]);
/** the silver of the spoon behind the tiles */
const Shell: React.FC<{k: number}> = ({k}) => {
  const R = RAD / Math.max(k, 0.002) + 86,
    f = (3.62 * STEP) / (R - 86),
    pt = (a: number): string => `${XV - RAD / Math.max(k, 0.002) + R * Math.cos(a)} ${AY + R * Math.sin(a)}`,
    d = `M${pt(-f)}A${R} ${R} 0 0 1 ${pt(f)}Q${XV - 40 - 90 * k} ${AY + 640} ${XV + 60} ${AY + 1100}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#3d5166" strokeWidth={50} />
      <path d={d} stroke="#aebfce" strokeWidth={40} />
      <path d={d} stroke="#ffffff" strokeWidth={13} transform="translate(-6 0)" />
    </g>
  );
};
const Bat: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const f = Math.sin(t * 16) * 22;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * 22} -6Q${d * 60} ${-46 + f} ${d * 112} ${-20 + f}Q${d * 92} ${-6 + f * 0.7} ${d * 92} ${16 + f * 0.6}Q${d * 74} ${4 + f * 0.4} ${d * 60} ${22 + f * 0.3}Q${d * 44} 8 ${d * 22} 20Z`} fill="#a88be8" />
      ))}
      <path d="M-26 -20L-22 -50L-6 -32H6L22 -50L26 -20Q32 30 0 32Q-32 30 -26 -20Z" fill="#8f6fdb" />
      {[-10, 10].map((d) => (
        <g key={d}>
          <circle cx={d} cy={-8} r={8.5} fill="#fff" strokeWidth={2} />
          <circle cx={d - 2} cy={-8} r={4} fill={NAVY} stroke="none" />
        </g>
      ))}
      <path d="M-8 9Q0 18 8 9" fill="#fff" strokeWidth={3} />
    </g>
  );
};
/** the silver valley, with daylight poured into it */
const Valley: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="hollow" v={v} d={0.35} />
    <rect width={1920} height={1080} fill="#e4f5ff" opacity=".12" />
    <Glow x={260} y={200} r={1000} c="#a9e2ff" o={0.75} />
    <Glow x={1750} y={820} r={900} c="#ffd3a1" o={0.7} />
    <Glow x={960} y={60} r={800} c="#ffffff" o={0.6} />
    <Layer v={v} d={0.35}>
      <g style={{mixBlendMode: 'screen'}}>
        {[0, 1, 2].map((i) => (
          <polygon key={i} points={`${560 + i * 260 + sn(t, 7, i * 0.3) * 50},-40 ${680 + i * 260 + sn(t, 7, i * 0.3) * 50},-40 ${760 + i * 360},1100 ${420 + i * 320},1100`} fill="#fff3cf" opacity={0.28 + 0.08 * sn(t, 3.1, i * 0.4)} />
        ))}
      </g>
    </Layer>
    {children}
    <Motes t={t} n={26} c="#ffffff" o={0.9} r={5} />
  </g>
);

/* 5  The hollow of the spoon curves in, like a little cave. The tiny mirrors lean in. This is a concave mirror. */
const S5: React.FC<T> = ({t}) => {
  const curve = wd(5, 'curves'),
    dive = curve - 0.42,
    cave = wd(5, 'cave.'),
    lean = wd(5, 'lean'),
    con = wd(5, 'concave'),
    push = lean + 0.95;
  const u = fly(t, [[L(5) - 0.4, 960, 560, 1.0], [wd(5, 'spoon') - 0.1, 960, 520, 1.25], [dive + 0.4, 960, 500, 3.2]]);
  const v = knock(fly(t, [[dive, 1330, 520, 1.55], [curve + 0.1, 1290, 520, 1.3], [curve + 1.1, 1080, 520, 1.0], [cave, 1000, 520, 1.02], [cave + 0.75, 1100, 500, 1.06], [lean - 0.15, 1370, 300, 1.6], [lean + 0.45, 1390, 330, 1.65], [push - 0.1, 1390, 740, 1.7], [push + 0.45, 1390, 720, 1.65], [con, 1010, 530, 1.0], [LE(5) + 0.7, 1000, 520, 1.05]]), t, push + 0.08, 12);
  const p = pr(t, dive, dive + 0.45, ei),
    k = pr(t, curve - 0.05, curve + 0.85, back),
    bat = cl((t - cave + 0.15) / 1.35);
  const scared = t > cave + 0.25 && t < cave + 1.3;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Soft t={t} v={u}>
          <Layer v={u}>
            <Spoon t={t} x={960} y={480} s={2.7} side="hollow" a={sn(t, 2.4) * 3} face={Math.cos((1 - pr(t, L(5) - 0.3, L(5) + 0.3, eo)) * 1.2)}>
              <Seen t={t} kind="hollow" bg={InHollow}>
                <Bust t={t} h={100} feel="happy" lx={sn(t, 1.4)} />
              </Seen>
            </Spoon>
          </Layer>
        </Soft>
      )}
      <Iris id="i5" x={960} y={500} p={p}>
        <Valley t={t} v={v}>
          <Layer v={v}>
            <Shell k={k} />
            {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
              const s = seat(i, Math.max(k, 0)),
                at = lean - 0.05 + (3 - Math.abs(i)) * 0.05,
                l = pr(t, at, at + 0.35, back),
                over = i === 3 ? pr(t, lean + 0.45, push - 0.2, eio) * 26 * (1 - pr(t, push, push + 0.2, back)) : 0;
              return <Slab key={i} t={t} x={s.p[0]} y={s.p[1]} ang={s.lean * l + over} seed={i + 4} mood={over > 6 ? 'oops' : t > con ? 'joy' : t > lean ? 'proud' : bat > 0 && bat < 0.6 ? 'oops' : 'calm'} look={bat > 0 && bat < 1 ? -1 : -0.6} />;
            })}
            {/* the neighbour puts the last one straight */}
            {t > push - 0.25 && t < push + 0.5 && (
              <g transform={`translate(${seat(2).p[0] + 44} ${seat(2).p[1] + 66})`} strokeLinecap="round">
                <path d={`M0 0Q34 ${30} ${10 - 24 * bump(t, push - 0.25, push + 0.5)} 52`} stroke={NAVY} strokeWidth={9} fill="none" />
                <circle cx={10 - 24 * bump(t, push - 0.25, push + 0.5)} cy={54} r={13} fill="#fff" stroke={NAVY} strokeWidth={4} />
              </g>
            )}
            <Poof t={t} a={push + 0.05} x={seat(3).p[0]} y={seat(3).p[1] + 20} r={90} n={8} c="#ffffff" />
            {bat > 0 && bat < 1 && <Bat t={t} x={mix(1400, -260, bat)} y={470 - Math.sin(bat * Math.PI * 1.4) * 190 + sn(t, 0.5) * 20} s={0.5 + bat * 1.1} />}
            <Who t={t} id={scared ? 'oops' : 'front'} x={430} y={1010 - bump(t, cave + 0.25, cave + 0.6) * 60} gh={600} feel={scared ? 'shock' : t > con ? 'joy' : 'happy'} lx={scared ? -0.2 : 1} leaf={1} shade hd={!scared} />
          </Layer>
          <Pop t={t} a={con} x={640} y={190} s={150} c="#ffffff" edge="#1f7fc4">
            con
          </Pop>
          <Pop t={t} a={con + 0.12} x={960} y={190} s={150} c="#ffffff" edge="#e8590c">
            cave
          </Pop>
          <Pop t={t} a={wd(5, 'mirror.')} x={800} y={350} s={100} c="#ffffff" edge="#1f7fc4">
            mirror
          </Pop>
        </Valley>
      </Iris>
    </g>
  );
};

/* 6  Its top sends light down. Its bottom sends light up. On the way back, the light crosses over ... The image is inverted. */
const HEADX = 240,
  FORE: P = [HEADX, AY - 150],
  CHIN: P = [HEADX, AY + 150],
  PICX = 800; // where light from her face meets again: 1/f = 1/far + 1/near with f = 450 and far = 1260 gives 700 from the mirror
const Profile: React.FC<{t: number; x: number; feel: Feel; lx?: number; ly?: number; leaf?: number}> = ({t, x, feel, lx = 0.8, ly = 0, leaf = 1}) => {
  // her forehead is at x, AY-150 and her chin at AY+150
  const k = 300 / 148;
  return <Who t={t} id="stride" x={x - (462 - 719 / 2) * k} y={AY - 150 + (1511 - 135) * k} gh={1540 * k} feel={feel} lx={lx} ly={ly} hd leaf={leaf} />;
};
const S6: React.FC<T> = ({t}) => {
  const top = wd(6, 'top'),
    down = wd(6, 'sends'),
    bot = wd(6, 'bottom'),
    upp = wd(6, 'sends', 2),
    way = wd(6, 'way'),
    cross = wd(6, 'crosses'),
    chin = wd(6, 'chin'),
    lands = wd(6, 'lands'),
    img = wd(6, 'image') - 0.2,
    inv = wd(6, 'inverted.');
  const O = viaTile(FORE, -2, 560),
    B = viaTile(CHIN, 2, 560);
  const leg = (r: P[]) => Math.hypot(r[1][0] - r[0][0], r[1][1] - r[0][1]) / (Math.hypot(r[1][0] - r[0][0], r[1][1] - r[0][1]) + Math.hypot(r[2][0] - r[1][0], r[2][1] - r[1][1]));
  const f = leg(O),
    // the two rays meet on the axis; how far along their second part that is
    xc = O[1][0] + ((AY - O[1][1]) * (O[2][0] - O[1][0])) / (O[2][1] - O[1][1]),
    qc = (O[1][0] - xc) / (O[1][0] - O[2][0]),
    qi = (O[1][0] - PICX) / (O[1][0] - O[2][0]);
  const run = (a: number, s: number, e: number, late = 0) => (t < s ? f * pr(t, a, s, ei) : f + (1 - f) * kf(t, [[s, 0], [e + 0.1, 0.42], [way, 0.46], [cross - 0.12, qc - 0.062], [cross + late, qc - 0.058], [cross + 0.24 + late, qc + 0.05], [wd(6, 'So') - 0.05, qi], [chin + 0.3, 1]]));
  const pO = run(top - 0.12, down + 0.05, wd(6, 'down.')),
    pB = run(bot - 0.12, upp + 0.05, wd(6, 'up.'), 0.2); // blue lets orange go first
  const [ox, oy] = along(O, pO),
    [bx, by] = along(B, pB);
  const v = knock(fly(t, [[L(6) - 0.4, 860, 520, 0.9], [top - 0.15, 900, 510, 0.93], [down + 0.05, 1230, 380, 1.4], [wd(6, 'down.') + 0.2, 1200, 400, 1.42], [bot, 1080, 560, 1.1], [upp + 0.05, 1230, 660, 1.4], [wd(6, 'up.') + 0.2, 1190, 620, 1.38], [way + 0.2, 1100, 520, 1.3], [cross - 0.15, xc, 520, 2.0], [cross + 0.45, xc - 20, 520, 1.95], [chin, 800, 520, 1.35], [lands, 740, 520, 1.3], [img, 720, 520, 1.36]]), t, cross + 0.05, 6);
  const show = t > cross + 0.4,
    yo = yAt(O, PICX),
    yb = yAt(B, PICX),
    K = (yo - yb) / 163, // forehead to chin, in the painted head's own pixels
    fresh = t < img;
  const u = fly(t, [[img, 900, 520, 1.12], [LE(6) + 0.8, 980, 540, 1.02]]),
    turn = pr(t, inv + 0.32, inv + 0.72, back) * 180;
  const bow = bump(t, cross - 0.12, cross + 0.4);
  return (
    <g>
      <Paint />
      {fresh ? (
        <Valley t={t} v={v}>
          <Layer v={v}>
            <Shell k={1} />
            <Profile t={t} x={HEADX} feel={t > lands ? 'shock' : 'happy'} ly={t > bot && t < way ? 0.4 : t < bot ? -0.4 : 0} />
            <path d={`M${HEADX + 60} ${AY}H${XV}`} stroke="#5d7389" strokeWidth={4} strokeDasharray="14 14" opacity=".6" />
            <Beam t={t} pts={B} p={pB} c="blue" w={13} />
            <Beam t={t} pts={O} p={pO} c="orange" w={13} />
            {/* each of the two mirrors with its own dotted line, square to its face */}
            {[-2, 2].map((i) => {
              const {p, lean} = seat(i),
                g = (lean * Math.PI) / 180,
                on = i < 0 ? pr(t, down - 0.1, down + 0.2) * (1 - pr(t, bot - 0.1, bot + 0.2)) : pr(t, upp - 0.1, upp + 0.2) * (1 - pr(t, way, way + 0.3)),
                r = i < 0 ? O : B,
                deg = (q: P) => {
                  let a = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
                  return a < 0 ? a + 360 : a;
                },
                nn = 180 + lean;
              return (
                <g key={i} opacity={on}>
                  <Wedge x={p[0]} y={p[1]} a={deg(r[0])} b={nn} r={250} c={i < 0 ? TANG : SKYB} />
                  <Wedge x={p[0]} y={p[1]} a={deg(r[2])} b={nn} r={250} c={i < 0 ? TANG : SKYB} />
                  <path d={`M${p[0]} ${p[1]}L${p[0] - Math.cos(g) * 260} ${p[1] - Math.sin(g) * 260}`} stroke={NAVY} strokeWidth={6} strokeDasharray="4 15" strokeLinecap="round" />
                </g>
              );
            })}
            {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
              const s = seat(i),
                hot = i === -2 ? bump(t, down - 0.1, down + 0.7) : i === 2 ? bump(t, upp - 0.1, upp + 0.7) : 0;
              return <Slab key={i} t={t} x={s.p[0] + hot * 10} y={s.p[1]} ang={s.lean} seed={i + 4} mood={hot > 0.1 ? 'joy' : 'calm'} glow={hot} ly={cl((i < 0 ? oy : by) - s.p[1], -1, 1) * 0.5} />;
            })}
            {/* the picture puts itself together, strip by strip, where the light lands */}
            {show && (
              <g>
                <Glow x={PICX} y={AY} r={270 * pr(t, chin, lands + 0.4)} c="#ffffff" o={0.95} />
                <g transform={`translate(${PICX} ${(yo + yb) / 2}) scale(${K} ${-K})`}>
                  <clipPath id="card6">
                    <circle cy={12} r={222} />
                  </clipPath>
                  <g clipPath="url(#card6)">
                  <rect x={-240} y={-240} width={480} height={500} fill="#d9f0fb" opacity={0.8 * pr(t, lands - 0.3, lands + 0.3)} />
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const a = lands - 0.25 + (5 - i) * 0.13,
                      q = pr(t, a, a + 0.32, back);
                    if (t < a) return null;
                    return (
                      <g key={i} transform={`translate(${(1 - q) * (i % 2 ? 260 : -260)} 0)`} opacity={cl((t - a) * 8)}>
                        <clipPath id={'st' + i}>
                          <rect x={-170} y={-215 + i * 62} width={340} height={i === 5 ? 140 : 64.5} />
                        </clipPath>
                        <g clipPath={`url(#st${i})`}>
                          <Who t={t} id="front" x={0} y={1540 - 216.5} gh={1540} feel="shock" leaf={1} hd />
                        </g>
                      </g>
                    );
                  })}
                  </g>
                  <circle cy={12} r={222 * pr(t, lands - 0.3, lands + 0.1, back)} fill="none" stroke="#fff" strokeWidth={13} />
                </g>
              </g>
            )}
            {t > cross - 0.6 && t < cross + 0.8 && <Glow x={xc} y={AY} r={190 * bump(t, cross - 0.6, cross + 0.8)} c="#fff6d0" o={0.8} />}
            <Ball t={t} bare={t > way} x={ox} y={oy} r={t > top - 0.12 && pO < 0.999 ? 34 : 0} c="orange" feel={bow > 0.25 ? 'bow' : 'joy'} a={bow * 26} lx={t < down ? 0.8 : -0.8} sq={bump(t, down, down + 0.18)} />
            <Ball t={t} bare={t > way} x={bx} y={by} r={t > bot - 0.12 && pB < 0.999 ? 34 : 0} c="blue" feel={bow > 0.25 ? 'bow' : 'joy'} a={bow * -26} lx={t < upp ? 0.8 : -0.8} sq={bump(t, upp, upp + 0.18)} />
            {t > cross - 0.05 && t < cross + 0.6 && <Sparks t={t} n={7} x={xc - 80} y={AY - 90} w={160} h={180} r={22} c="#fff" />}
            {t > lands && (
              <g>
                <Tag t={t} a={lands + 0.05} x={PICX + 300} y={AY - 150} c="#1f86cf" s={40}>
                  chin on top
                </Tag>
                <path d={`M${PICX + 160} ${AY - 145}L${PICX + 20} ${yb + 2}`} stroke="#1f86cf" strokeWidth={7} strokeLinecap="round" opacity={popIn(t, lands + 0.1)} />
              </g>
            )}
          </Layer>
          <Pop t={t} a={wd(6, 'down.') - 0.05} b={bot - 0.05} x={640} y={900} s={110} c="#ffffff" edge="#e8590c">
            top sends down
          </Pop>
          <Pop t={t} a={wd(6, 'up.') - 0.05} b={way + 0.1} x={560} y={960} s={96} c="#ffffff" edge="#1f7fc4">
            bottom sends up
          </Pop>
          <Pop t={t} a={cross} b={wd(6, 'So') + 0.05} x={380} y={520} s={100} c="#ffffff" edge="#e8590c">
            crosses over
          </Pop>
        </Valley>
      ) : (
        <Soft t={t} v={u}>
          <Layer v={u}>
            <Spoon t={t} x={560} y={490} s={2.75} side="hollow" a={-6 + sn(t, 2.6) * 2}>
              <Seen t={t} kind="hollow" bg={InHollow}>
                <Bust t={t} h={104} feel="grin" a={sn(t, 1.8) * 4} />
              </Seen>
            </Spoon>
            <g transform={`rotate(${turn} 1320 500)`}>
              <Pop t={t} a={wd(6, 'is')} x={1320} y={500} s={150} c="#ffffff" edge="#e8590c">
                inverted
              </Pop>
            </g>
          </Layer>
        </Soft>
      )}
    </g>
  );
};

/* 7  The back bulges out, so the tiny mirrors lean apart. This is a convex mirror ... half the garden fits behind you. */
const DC: P = [945, 1629],
  DR = 1234 + 82; // the hill fits a circle; the tiles stand on it
const S7: React.FC<T> = ({t}) => {
  const bulge = wd(7, 'bulges'),
    hill = wd(7, 'out,') - 0.1,
    lean = wd(7, 'lean'),
    vex = wd(7, 'convex'),
    light = wd(7, 'light') - 0.1,
    out = wd(7, 'spreads'),
    never = wd(7, 'never'),
    you = wd(7, 'You') - 0.14,
    small = wd(7, 'small,'),
    half = wd(7, 'half') - 0.1;
  const s = fly(t, [[L(7) - 0.4, 960, 560, 1.0], [bulge + 0.2, 960, 540, 1.12], [hill + 0.35, 1010, 500, 1.9]]),
    v = knock(fly(t, [[hill, 700, 560, 1.7], [wd(7, 'so') + 0.3, 760, 470, 1.35], [lean - 0.1, 945, 440, 1.5], [lean + 0.6, 945, 440, 1.55], [vex, 945, 470, 1.12], [light, 945, 430, 1.1], [out + 0.7, 945, 470, 1.02], [you + 0.4, 945, 470, 1.05]]), t, lean + 0.12, 9),
    w = fly(t, [[you, 1040, 560, 1.32], [small - 0.1, 1010, 540, 1.16], [half + 0.4, 990, 540, 1.03], [LE(7) + 0.8, 980, 540, 1.08]]);
  const p = pr(t, hill - 0.05, hill + 0.4, ei),
    l = pr(t, lean - 0.05, lean + 0.3, back);
  const puff = 1 + 0.12 * bump(t, bulge - 0.1, bulge + 0.45);
  const tiles = [-3, -2, -1, 0, 1, 2, 3].map((i) => {
    const goal = i * 6.7,
      a = hill - 0.1 + (3 - i) * 0.1,
      th = mix(goal - 62, goal, pr(t, a, a + 1.35, eo)),
      g = (th * Math.PI) / 180;
    return {i, th, g, p: [DC[0] + Math.sin(g) * DR, DC[1] - Math.cos(g) * DR] as P, moving: t < a + 0.95};
  });
  const wide = mix(620, 1010, pr(t, half, half + 0.9)),
    gh = mix(mix(236, 122, pr(t, small - 0.08, small + 0.4)), 84, pr(t, half, half + 0.9));
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Soft t={t} v={s}>
          <Layer v={s}>
            <g transform={`translate(1010 700) scale(1 ${puff})`}>
              <SpoonSide flip a={90 + sn(t, 2.3) * 1.5} s={6.2} line={1.5} />
            </g>
            {t > bulge && [-1, 0, 1].map((d) => <path key={d} d="M0 0V-90M-24 -62L0 -94L24 -62" stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" transform={`translate(${1010 + d * 250} ${430 + Math.abs(d) * 90 - 40 * pr(t, bulge, bulge + 0.4, eo)}) rotate(${d * 34}) scale(${popIn(t, bulge)})`} />)}
          </Layer>
        </Soft>
      )}
      {p > 0 && t < you && (
        <Iris id="i7" x={960} y={560} p={p}>
          <Place id="dome" v={v} d={1}>
            <Clouds t={t} y={150} n={4} c="#ffffff" o={0.5} v={30} />
            {/* straight down from the sky, one ray for each mirror; the way out is worked out from the lean of the tile */}
            {t > light &&
              tiles.map(({i, g, p: P0}) => {
                const o = bounce([0, 1], [Math.sin(g), -Math.cos(g)]),
                  pts: P[] = [[P0[0], -80], P0, go(P0, o, 900)],
                  fst = (P0[1] + 80) / (P0[1] + 80 + 900),
                  q = t < out ? fst * pr(t, light, out, ei) : mix(fst, 1, pr(t, out, out + 0.95, eo)),
                  [bx, by] = along(pts, q),
                  c: Hue = i < 0 ? 'orange' : i > 0 ? 'blue' : 'sun';
                return (
                  <g key={i}>
                    {/* once the light has left, the way in fades, so that the eye follows the way out */}
                    <Beam t={t} pts={[pts[0], pts[1]]} p={q / fst} c={c} w={9} arrows={4} o={1 - 0.72 * pr(t, out + 0.1, out + 0.7)} />
                    {q > fst && <Beam t={t} pts={[pts[1], pts[2]]} p={(q - fst) / (1 - fst)} c={c} w={13} arrows={3} />}
                    {q < 0.99 && <Ball t={t} x={bx} y={by} r={27} c={c} feel="joy" sq={bump(t, out - 0.04, out + 0.14)} />}
                  </g>
                );
              })}
            {tiles.map(({i, th, p: P0, moving}) => (
              <Slab key={i} t={t} x={P0[0]} y={P0[1] - (moving ? Math.abs(Math.sin(t * 9 + i)) * 12 : 0)} ang={90 + th * l} up={-90} l={128} seed={i + 9} legs={moving ? 1 : 0}
                mood={t > out && t < out + 0.8 ? 'joy' : t > lean ? 'cross' : 'calm'} look={t > lean ? cl(i * 0.6, -1, 1) : 0.8} ly={t > light && t < out ? -1 : t > lean ? -0.5 : 0} />
            ))}
          </Place>
          <Pop t={t} a={vex} b={light + 0.05} x={960} y={170} s={150} c="#ffffff" edge="#e8590c">
            convex mirror
          </Pop>
          <Pop t={t} a={never} b={you} x={960} y={900} s={120} c="#ffffff" edge="#1f7fc4">
            never crosses
          </Pop>
        </Iris>
      )}
      {t >= you && (
        <Soft t={t} v={w}>
          <Layer v={w}>
            <Spoon t={t} x={1060} y={545} s={4.35} side="back" a={90}>
              <Seen t={t} kind="back" bg={<BentGarden rx={150} ry={108} sx={wide} sy={wide * 0.66} cy={mix(600, 560, pr(t, half, half + 0.9))} b={0.95} />}>
                {t > half && <Aunt t={t} id="aim" x={mix(-150, -48, pr(t, half, half + 0.6, eo))} y={44} gh={40} feel="joy" />}
                <Who t={t} id="front" x={mix(0, 10, pr(t, half, half + 0.9))} y={mix(mix(168, 88, pr(t, small - 0.08, small + 0.4)), 62, pr(t, half, half + 0.9))} gh={gh} feel={t > small ? 'shock' : 'grin'} leaf={1} hd lx={sn(t, 1.7) * 0.6} />
              </Seen>
            </Spoon>
          </Layer>
          <Tag t={t} a={wd(7, 'upright,')} b={small - 0.1} x={960} y={985} c="#e8590c" s={72}>
            UPRIGHT = ERECT
          </Tag>
          <Pop t={t} a={small} b={half + 0.1} x={960} y={985} s={90} c="#ffffff" edge="#1f7fc4">
            but small
          </Pop>
          <Pop t={t} a={wd(7, 'garden')} x={960} y={985} s={90} c="#ffffff" edge="#2f8f3a">
            half the garden!
          </Pop>
        </Soft>
      )}
    </g>
  );
};

/* 8  Now, your teeth. Come very close to a concave mirror, and the light does not cross ... It is in her bag. */
const BX = 560, // where she stands for the make-up mirror, and where the mirror is
  BY = 1480,
  BH = 1400,
  MR: P = [1300, 500],
  MRR = 340;
const Lipstick: React.FC = () => (
  <g stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-17 -40V-72L17 -92V-40Z" fill="#f0506a" />
    <rect x={-21} y={-42} width={42} height={30} fill="#ffe2a0" />
    <rect x={-27} y={-14} width={54} height={64} rx={7} fill="url(#gTang)" />
  </g>
);
const Comb: React.FC = () => (
  <g stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    {[...Array(8)].map((_, i) => (
      <rect key={i} x={-74 + i * 19} y={0} width={11} height={46} rx={4} fill="#ffd76a" strokeWidth={3} />
    ))}
    <rect x={-84} y={-22} width={164} height={30} rx={13} fill="#ffd76a" />
  </g>
);
const S8: React.FC<T> = ({t}) => {
  const come = wd(8, 'Come') + 0.25,
    not = wd(8, 'and') - 0.05,
    cross = wd(8, 'does'),
    refl = wd(8, 'Your', 2) - 0.16,
    upr = wd(8, 'upright,'),
    huge = wd(8, 'huge.'),
    dent = wd(8, 'huge.') + 0.42,
    so = wd(8, 'cousin,') - 0.14,
    make = wd(8, 'make-up.'),
    bag = wd(8, 'It') - 0.05;
  // 1: along the table, spoon in hand
  const x = mix(-160, 1060, pr(t, L(8) - 0.5, come + 0.25, lin)),
    v = fly(t, [[L(8) - 0.4, 620, 620, 1.4], [come, 1010, 580, 1.5]]);
  // 2: closer and closer to the hollow; q counts focal lengths
  const q = kf(t, [[come, 7], [wd(8, 'very'), 4], [wd(8, 'close'), 2.6], [wd(8, 'mirror,') + 0.1, 1.42]], lin),
    m = Math.abs(hollowSize(q)),
    u = fly(t, [[come, 960, 540, 1.02], [not, 960, 540, 1.16]]);
  // 3: she walks past the place where the light crosses
  const X = mix(HEADX, 1285, pr(t, not + 0.35, cross + 0.35, eio)),
    far = Math.max(X + 8, mix(560, X + 8, pr(t, not + 0.35, cross + 0.35, eio))),
    O = viaTile([X, AY - 150], -2, far),
    B = viaTile([X, AY + 150], 2, far),
    w = fly(t, [[not, 880, 520, 0.93], [cross - 0.1, 1040, 520, 1.05], [cross + 0.4, 1210, 520, 1.36], [refl, 1230, 520, 1.44]]);
  // 4: what she sees
  const up = pr(t, refl + 0.2, refl + 0.75, eo),
    z = fly(t, [[refl, 960, 540, 1.14], [upr, 960, 540, 1.03], [huge, 980, 540, 1.05], [dent, 980, 540, 1.12]]),
    big = mix(286, 372, pr(t, huge - 0.1, huge + 0.35, back));
  const c = fly(t, [[dent, 800, 560, 1.05], [wd(8, 'dentists') + 0.05, 900, 560, 1.12], [wd(8, 'use'), 1010, 700, 1.62], [so, 1000, 690, 1.72]]);
  // 5: the bag
  const g = fly(t, [[so, 960, 560, 1.0], [bag, 1000, 540, 1.06], [LE(8) + 0.7, 1030, 530, 1.12]]),
    slide = pr(t, so + 0.05, so + 0.55, back),
    out = pr(t, bag, bag + 0.45, back),
    near = pr(t, wd(8, 'her'), LE(8) + 0.3, eio),
    qm = mix(2.4, 0.5, near), // the make-up mirror: from beyond the crossing to well inside it
    mm = hollowSize(qm),
    haze = cl((Math.abs(mm) - 1.9) / 1.2);
  return (
    <g>
      <Paint />
      {t < come && (
        <Garden
          t={t} v={v}
          front={<Butterfly t={t} x={x + 330} y={380 + sn(t, 1.2) * 50} s={1.2} />}
        >
          <Who t={t} id="beckon" x={1530} y={960} gh={540} feel="joy" a={sn(t, 0.8) * 2.4} />
          <Who t={t} id="stride" x={x} y={1290 - Math.abs(Math.sin(t * 9)) * 22} gh={900} feel="worry" lx={0.8} hd a={Math.sin(t * 9) * 1.6} under={<SpoonSide x={636} y={640} s={1.5} a={14 + Math.sin(t * 9) * 5} />} />
        </Garden>
      )}
      {t >= come && t < not && (
        <Soft t={t} v={u}>
          <Layer v={u}>
            <Spoon t={t} x={960} y={560} s={3.5} side="hollow" a={sn(t, 2.1) * 1.5}>
              <Seen t={t} kind="hollow" blur={cl((m - 1.0) / 1.4) * 15} bg={InHollow}>
                <Bust t={t} h={260 * m + 48} feel="grin" flap={sn(t, 0.9) * 0.4} />
              </Seen>
            </Spoon>
          </Layer>
          <Pop t={t} a={wd(8, 'close') - 0.15} b={not - 0.02} x={960} y={960} s={110} c="#ffffff" edge="#1f7fc4">
            closer ... closer
          </Pop>
        </Soft>
      )}
      {t >= not && t < refl && (
        <Valley t={t} v={w}>
          <Layer v={w}>
            <Shell k={1} />
            {(() => {
              const [a0, a1, a2] = viaTile(FORE, -2, 560),
                xc = a1[0] + ((AY - a1[1]) * (a2[0] - a1[0])) / (a2[1] - a1[1]),
                on = pr(t, not, not + 0.3, back) * (a0 ? 1 : 0);
              return (
                <g>
                  <circle cx={xc} cy={AY} r={(56 + 8 * sn(t, 0.8)) * on} fill="#fff" fillOpacity=".5" stroke="#e8590c" strokeWidth={8} strokeDasharray="16 13" />
                </g>
              );
            })()}
            <Beam t={t} pts={B} c="blue" w={13} />
            <Beam t={t} pts={O} c="orange" w={13} />
            <Profile t={t} x={X} feel={t > cross + 0.3 ? 'shock' : 'grin'} />
            {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
              const s = seat(i);
              return <Slab key={i} t={t} x={s.p[0]} y={s.p[1]} ang={s.lean} seed={i + 4} mood={Math.abs(i) === 2 ? 'joy' : t > cross + 0.2 && i === 0 ? 'oops' : 'calm'} />;
            })}
            {t > cross + 0.2 && ([[O, 'orange'], [B, 'blue']] as [P[], Hue][]).map(([r, c0]) => {
              const [bx, by] = along([r[1], r[2]], ((t - cross) * 1.25) % 1);
              return <Ball key={c0} t={t} x={bx} y={by} r={22} c={c0} feel="joy" />;
            })}
          </Layer>
          <Pop t={t} a={wd(8, 'not')} b={refl} x={560} y={930} s={120} c="#ffffff" edge="#e8590c">
            does not cross
          </Pop>
        </Valley>
      )}
      {t >= refl && t < dent + 0.4 && (
        <Valley t={t} v={z}>
          <Layer v={z}>
            <Spoon t={t} x={960} y={550} s={3.5} side="hollow" a={sn(t, 2.3) * 1.2}>
              <Seen t={t} kind="flat" blur={mix(22, 0, up)} bg={<BentGarden rx={110} ry={150} sx={300} sy={360} b={0.4} cy={500} id="garden_blur" />}>
                <Bust t={t} h={big * mix(1.35, 1, up)} y={-6} feel={t > huge ? 'joy' : 'grin'} flap={sn(t, 0.9) * 0.5} lx={sn(t, 2) * 0.4} />
              </Seen>
            </Spoon>
            {t > huge - 0.1 && (
              <Who t={t} id="oops" x={mix(1500, 1590, pr(t, huge - 0.1, huge + 0.4, eo))} y={1050 - bump(t, huge - 0.05, huge + 0.4) * 130} gh={560 * popIn(t, huge - 0.1)} feel="shock" lx={-1} a={bump(t, huge, huge + 0.5) * 8} shade />
            )}
          </Layer>
          <Pop t={t} a={upr} b={huge - 0.05} x={285} y={560} s={118} c="#ffffff" edge="#1f7fc4">
            upright
          </Pop>
          <Pop t={t} a={huge} b={dent + 0.4} x={290} y={570} s={178} c="#ffffff" edge="#e8590c">
            HUGE
          </Pop>
        </Valley>
      )}
      {t >= dent && t < so + 0.4 && (
        <Iris id="i8a" x={960} y={560} p={pr(t, dent, dent + 0.36, ei)} c="#ffffff">
          <Place id="clinic" v={c} d={1}>
            <Glow x={1060} y={760} r={430} c="#ffffff" o={0.8} />
            <ellipse cx={1230} cy={1012} rx={120} ry={11} fill="#54648c" opacity=".28" />
            <Tooth t={t} x={1230} y={1010 - Math.abs(sn(t, 1.1)) * 9} s={0.82} feel={t > wd(8, 'dentists') + 0.3 ? 'joy' : 'calm'} lx={-1} />
            {(() => {
              const k = pr(t, dent + 0.25, wd(8, 'dentists') + 0.25, back);
              return (
                <RoundMirror t={t} x={mix(300, 960, k)} y={mix(300, 730, k) + sn(t, 1.6) * 5} r={172} a={mix(120, 128, k)} kind="dental">
                  {/* a hollow mirror held close: upright, swapped left to right, and bigger */}
                  <rect x={-200} y={-200} width={400} height={400} fill="#fbf1dd" />
                  <g transform="scale(-1 1)">
                    <Tooth t={t} x={0} y={232} s={1.42} feel={t > wd(8, 'dentists') + 0.3 ? 'joy' : 'calm'} lx={-1} />
                  </g>
                </RoundMirror>
              );
            })()}
            <Sparks t={t} n={6} x={1080} y={760} w={330} h={240} r={24} c="#fff" />
          </Place>
        </Iris>
      )}
      {t >= so && (
        <Iris id="i8b" x={860} y={620} p={pr(t, so, so + 0.36, ei)} c="#ffffff">
          <Soft t={t} v={g}>
            <Layer v={g}>
              <g transform={`translate(${(1 - slide) * 1300} 0)`}>
                <Bag t={t} x={1300} y={1060} s={1.45} open={pr(t, make - 0.1, make + 0.2)} a={(1 - slide) * 9 + (t > make - 0.1 && t < bag + 0.4 ? Math.sin(t * 34) * 2 : 0)} />
              </g>
              {([[Lipstick, -520, 0], [Comb, 420, 0.14]] as [React.FC, number, number][]).map(([C, dx, d], i) => {
                const k = (t - make - d) / 1.15;
                return k > 0 && k < 1 ? (
                  <g key={i} transform={`translate(${1300 + dx * k} ${800 - Math.sin(k * Math.PI * 0.86) * 520 + k * 330}) rotate(${k * 540 * (i ? 1 : -1)}) scale(1.35)`}>
                    <C />
                  </g>
                ) : null;
              })}
              {out > 0 && <MakeUp t={t} k={out} m={mm} blur={haze * 24} feel={near > 0.9 ? 'shock' : 'grin'} />}
              <Who t={t} id="closeup" x={BX + near * 40} y={BY + (1 - pr(t, so - 0.1, so + 0.35, eo)) * 260} gh={BH} feel={near > 0.8 ? 'shock' : t > bag ? 'grin' : 'happy'} leaf={1} lx={0.8} ly={t > bag ? -0.2 : 0.5} hd a={near * 3} />
            </Layer>
          </Soft>
        </Iris>
      )}
    </g>
  );
};
/** the make-up mirror with her in it; m is the size of the picture (below 0: upside down) */
const MakeUp: React.FC<{t: number; k: number; m: number; blur: number; feel: Feel}> = ({t, k, m, blur, feel}) => {
  const h = Math.min(Math.abs(m), 3.2) * 264,
    kind = m < 0 ? 'hollow' : 'flat';
  return (
    <RoundMirror t={t} x={MR[0]} y={mix(900, MR[1], k)} r={MRR} s={mix(0.3, 1, k)} a={sn(t, 3.1) * 2}>
      <Seen t={t} kind={kind} blur={blur} bg={<g transform={`scale(${MRR * 1.02})`}><BentGarden rx={1} ry={1} sx={m < 0 ? 560 : 300} sy={m < 0 ? 560 : 300} b={0.4} cy={500} id="garden_blur" /></g>}>
        <Bust t={t} h={h} y={m < 0 ? 0 : -78} feel={feel} flap={sn(t, 0.8) * 0.6} />
      </Seen>
    </RoundMirror>
  );
};

/* 9  There it is. Spinach. The size of a tree. */
const S9: React.FC<T> = ({t}) => {
  const land = wd(9, 'Spinach.') - 0.3,
    pick = wd(9, 'of') + 0.1,
    lift = wd(9, 'tree.') + 0.12;
  // the leaf in the mirror: a flat-mirror swap of the painted head, twice life size
  const k = 528 / 290,
    lx = MR[0] + 5 * k,
    ly = MR[1] - 78 + (240 - 170) * k;
  const v = fly(t, [[L(9) - 0.4, 1030, 530, 1.12], [wd(9, 'it'), 1150, 540, 1.3], [wd(9, 'is.'), 1250, 560, 1.7], [land + 0.35, lx, ly, 16]], t > wd(9, 'is.') ? 0.2 : 1),
    p = pr(t, land, land + 0.4, ei);
  const w = knock(fly(t, [[land, 960, 800, 2.1], [wd(9, 'Spinach.') + 0.5, 960, 640, 1.45], [wd(9, 'size') + 0.35, 960, 540, 1.03], [pick + 0.3, 960, 530, 1.04], [LE(9) + 1.4, 960, 560, 1.12]]), t, lift, 14);
  const reach = pr(t, pick, lift - 0.02, eio),
    up = pr(t, lift, lift + 0.85, ei),
    tx = 930 + up * 620,
    ty = 962 - up * 1250;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Soft t={t} v={v}>
          <Layer v={v}>
            <MakeUp t={t} k={1} m={2} blur={0} feel={t > wd(9, 'is.') + 0.1 ? 'grin' : t > wd(9, 'it') ? 'grin' : 'shock'} />
            <Who t={t} id="closeup" x={BX + 40} y={BY} gh={BH} feel={t > wd(9, 'it') ? 'grin' : 'shock'} leaf={1} lx={0.8} ly={-0.2} hd a={3} />
          </Layer>
        </Soft>
      )}
      <Iris id="i9" x={960} y={540} p={p} c="#ffffff">
        <Place id="smileland" v={w} d={1}>
          <Clouds t={t} y={190} n={4} c="#ffffff" o={0.55} v={50} />
          <ellipse cx={tx} cy={968} rx={270 * (1 - up)} ry={18 * (1 - up)} fill="#8f6f9c" opacity=".3" />
          <SpinachTree t={t} x={tx} y={ty} s={1.12} a={up * 26 + bump(t, lift - 0.12, lift + 0.1) * -4} sign={0} />
          {t < lift + 0.4 && (
            <g transform={`translate(648 974) scale(1.12)`} stroke="#6b4320" strokeWidth={6} opacity={1}>
              {/* the notice is folded away before the tree goes */}
              <g transform={`rotate(${-90 * pr(t, pick - 0.05, pick + 0.4, ei)})`}>
                <rect x={-9} y={-120} width={18} height={124} fill="url(#gWood)" />
                <rect x={-112} y={-190} width={224} height={84} rx={12} fill="url(#gWood)" />
                <g stroke="none">
                  <Txt x={0} y={-134} s={42} c="#5a3410">
                    Leaf Park
                  </Txt>
                </g>
              </g>
            </g>
          )}
          <Who t={t} id={t > lift + 0.15 ? 'pose' : 'front'} x={1330} y={972 - (t > lift + 0.15 ? Math.abs(Math.sin(t * 7)) * 34 : 0)} gh={250} feel={t > lift + 0.15 ? 'joy' : 'shock'} lx={-0.9} ly={-1} shade />
          {reach > 0 && (
            // a toothpick, doing the work of a crane
            <g transform={`translate(${mix(2300, 946, reach) + up * 620} ${mix(-300, 700, reach) - up * 1250}) rotate(${-38 + up * 26})`} strokeLinejoin="round">
              <path d="M-44 0L60 -27H1600V27H60Z" fill="url(#gWood)" stroke="#7d5220" strokeWidth={7} />
              <path d="M130 -8H1500M200 10H1300" stroke="#b98344" strokeWidth={5} fill="none" />
            </g>
          )}
          <Poof t={t} a={lift + 0.05} x={930} y={965} r={210} n={12} c="#fff7ec" />
          {up > 0.1 && <Sparks t={t} n={16} x={120} y={180} w={1700} h={760} r={48} c="#ffffff" />}
          {[...Array(6)].map((_, i) => {
            const q = t - lift - 0.05 - i * 0.05;
            return q > 0 && q < 1.2 ? <Leaf key={i} x={930 + (rnd(i) - 0.5) * 700 * q} y={820 + q * q * 420 - q * 330 * rnd(i * 3)} s={0.42} a={q * 300 * (rnd(i * 5) - 0.5)} /> : null;
          })}
        </Place>
        <Pop t={t} a={wd(9, 'Spinach.')} b={wd(9, 'size') + 0.2} x={1420} y={210} s={150} c="#ffffff" edge="#2f8f3a">
          spinach!
        </Pop>
      </Iris>
    </g>
  );
};

/* 10  Last look at the back of the spoon. There is your aunt with the camera, far away ... closer than they appear. */
const Photo: React.FC<{t: number; a: number; r: number; children: any; id: string; note: string}> = ({t, a, r, children, id, note}) => {
  const p = pr(t, a, a + 0.45, back);
  return (
    <g transform={`translate(960 ${mix(-700, 530, p)}) rotate(${r + (1 - p) * 16 + sn(t, 3.4) * 0.7})`}>
      <rect x={-600} y={-410} width={1200} height={860} rx={14} fill="#54648c" opacity=".25" transform="translate(14 20)" />
      <rect x={-600} y={-410} width={1200} height={860} rx={14} fill="#fffdf8" stroke="#d9d2c4" strokeWidth={3} />
      <clipPath id={id}>
        <rect x={-556} y={-368} width={1112} height={670} rx={6} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <Txt x={0} y={400} s={62} c={NAVY}>
        {note}
      </Txt>
    </g>
  );
};
const S10: React.FC<T> = ({t}) => {
  const aunt = wd(10, 'aunt'),
    far = wd(10, 'far'),
    cars = wd(10, 'Cars') - 0.14,
    warn = wd(10, 'warning.'),
    real = wd(10, 'Things') - 0.05,
    closer = wd(10, 'are') + 0.1,
    whip = wd(10, 'than') + 0.02,
    flash = wd(10, 'appear.') + 0.55,
    p1 = flash + 0.18,
    p2 = p1 + 1.5,
    end = p2 + 1.95;
  const A: P = [-52, 30]; // the aunt inside the reflection
  const v = fly(t, [[L(10) - 0.5, 960, 540, 1.1], [wd(10, 'spoon.'), 960, 540, 1.02], [aunt - 0.1, 960 + 52 * 3.4, 640, 2.0], [far - 0.1, 960 + 52 * 3.4, 640, 2.15], [far + 0.6, 960, 540, 1.04], [cars, 960, 540, 1.0]]);
  const back2 = fly(t, [[closer - 0.1, 1090, 620, 1.75], [whip, 1120, 640, 2.0]]);
  const inSpoon = (snap: number, leaf = 0) => (
    <Spoon t={t} x={960} y={560} s={3.4} side="back" a={sn(t, 2.8) * 1.2}>
      <Seen t={t} kind="back" bg={InBack}>
        <Aunt t={t} id="aim" x={A[0]} y={A[1] + 30} gh={76} feel="joy" hd a={sn(t, 0.9) * 3} flash={snap} />
        <Bust t={t} h={62} x={12} y={18} feel="grin" leaf={leaf} lx={t > aunt && t < far ? -0.6 : 0} />
      </Seen>
    </Spoon>
  );
  const c = fly(t, [[cars, 900, 470, 1.35], [wd(10, 'mirrors') + 0.2, 900, 480, 1.15], [warn - 0.1, 900, 500, 1.2], [real, 900, 560, 1.32]]),
    r2 = knock(fly(t, [[real, 620, 560, 1.3], [real + 0.45, 1010, 560, 1.02], [closer, 1080, 540, 1.08]]), t, real + 0.5, 16);
  const g = knock(fly(t, [[whip, 1300, 520, 1.5], [whip + 0.3, 960, 540, 1.05], [flash, 1000, 530, 1.14]]), t, whip + 0.2, 20);
  const lorryIn = (
    <CarMirror x={0} y={0} words={t > warn - 0.05 ? pr(t, warn - 0.05, warn + 0.2) : 0}>
      <g transform="scale(-.36 .36) translate(-960 -560)">
        <Place id="lane" v={{cx: 960, cy: 540, z: 1}} d={1}>
          <Lorry t={t} x={620 + sn(t, 5) * 12} y={930} s={mix(0.55, 0.72, pr(t, cars, closer, lin))} />
        </Place>
      </g>
    </CarMirror>
  );
  const fl = bump(t, flash - 0.04, flash + 0.55);
  return (
    <g>
      <Paint />
      {t < cars && (
        <Soft t={t} v={v}>
          <Layer v={v}>{inSpoon(0.7 * bump(t, wd(10, 'camera,'), wd(10, 'camera,') + 0.35))}</Layer>
          <Pop t={t} a={far} b={cars} x={960} y={965} s={110} c="#ffffff" edge="#1f7fc4">
            far away?
          </Pop>
        </Soft>
      )}
      {t >= cars && t < real && (
        <Place id="lane" v={c} d={1}>
          <g transform={`translate(860 500) rotate(${sn(t, 0.42) * 0.5}) scale(1.95)`}>{lorryIn}</g>
        </Place>
      )}
      {t >= real && t < closer && (
        <Place id="lane" v={r2} d={1}>
          <Lorry t={t} x={1330} y={mix(1010, 1050, pr(t, real, closer))} s={mix(1.9, 2.25, pr(t, real, real + 0.6, back))} feel="joy" />
          {[0, 1, 2].map((i) => {
            const q = ((t - real) * 1.7 + i / 3) % 1;
            return [-1, 1].map((d) => <path key={i + '' + d} d={`M${1330 + d * (400 + q * 110)} ${440 - q * 40}q${d * 46} 74 0 148`} stroke="#ffb02e" strokeWidth={13} strokeLinecap="round" fill="none" opacity={Math.sin(q * Math.PI)} />);
          })}
          <g transform={`translate(430 560) rotate(${sn(t, 0.42) * 0.7}) scale(1.02)`}>{lorryIn}</g>
        </Place>
      )}
      {t >= closer && t < whip && (
        <Soft t={t} v={back2}>
          <Layer v={back2}>{inSpoon(0)}</Layer>
        </Soft>
      )}
      <Pop t={t} a={closer + 0.12} b={whip + 0.05} x={960} y={150} s={140} c="#ffffff" edge="#e8590c">
        closer ...
      </Pop>
      {t >= whip && t < p1 + 0.5 && (
        <Garden t={t} v={g}>
          <Who t={t} id="oops" x={470} y={1300 - bump(t, whip + 0.15, whip + 0.6) * 90} gh={900} feel="shock" lx={0.9} />
        </Garden>
      )}
      {t >= whip && t < p1 + 0.5 && (
        <Layer v={g}>
          <Aunt t={t} id="aim" x={mix(2300, 1310, pr(t, whip + 0.02, whip + 0.35, back))} y={2260} gh={2150} feel="joy" hd a={sn(t, 1.2) * 1.4} flash={fl} />
        </Layer>
      )}
      {t >= whip && t < whip + 0.3 && [...Array(12)].map((_, i) => <rect key={i} x={-300 + ((rnd(i) * 2600 - (t - whip) * 6000) % 2600)} y={rnd(i * 3) * 1080} width={700} height={12} rx={6} fill="#fff" opacity=".7" />)}
      {t >= p1 && (
        <g>
          <g opacity={pr(t, p1, p1 + 0.35)}>
            <Place id="garden_blur" v={fly(t, [[p1, 960, 560, 1.05], [end + 5, 960, 520, 1.25]])} d={1} />
            <rect width={1920} height={1080} fill="#fff" opacity=".25" />
          </g>
          <Photo t={t} a={p1} r={-5} id="ph1" note="Photo 1: too close">
            <rect x={-600} y={-400} width={1200} height={800} fill="#e1a06a" />
            <g transform="scale(6.4) translate(-284 -220)">
              <Who t={0.8} id="front" x={244} y={1540} gh={1540} feel="shock" lx={-0.4} leaf={0} hd />
            </g>
          </Photo>
          {t > p2 && (
            <Photo t={t} a={p2} r={3} id="ph2" note="Photo 2: perfect">
              <g transform="translate(0 -33) scale(.98) translate(-1050 -610)">
                <Garden t={t} v={{cx: 960, cy: 600, z: 1.02}}>
                  <Who t={t} id="pose" x={860} y={1240} gh={800} feel="joy" leaf={0} grin={90} />
                  <Who t={t} id="beckon" x={1260} y={1250} gh={870} feel="joy" flip />
                </Garden>
              </g>
              <Spark x={-196} y={-58} r={26 * Math.max(0, sn(t, 1.1))} />
            </Photo>
          )}
          <Confetti t={t} a={p2 + 0.3} x={960} y={420} n={90} v={1600} life={3.2} />
        </g>
      )}
      {fl > 0 && <rect width={1920} height={1080} fill="#fff" opacity={cl(fl * 1.25)} />}
      <Recap
        t={t}
        a={end}
        rows={['Light bounces off every mirror at the same angle.', 'Plane mirror: same size, right way up.', 'Concave mirror: inverted from far, huge up close.', 'Convex mirror: always upright (erect) and small.', 'Check your teeth before the photo.']}
      />
      {/* the two of her, one last time */}
      {t > end + 0.6 && (
        <g>
          <Spoon t={t} x={mix(-200, 124, pr(t, end + 0.6, end + 1.1, back))} y={430} s={1.06} side="hollow" a={sn(t, 1.9) * 4}>
            <Seen t={t} kind="hollow" bg={InHollow}>
              <Bust t={t} h={104} feel={sn(t, 1.9) > 0.2 ? 'joy' : 'grin'} leaf={0} flap={sn(t, 0.9)} a={sn(t, 1.9) * 7} />
            </Seen>
          </Spoon>
          <Spoon t={t} x={mix(2120, 1796, pr(t, end + 0.75, end + 1.25, back))} y={430} s={1.06} side="back" a={sn(t, 1.9, 0.5) * 4}>
            <Seen t={t} kind="back" bg={InBack}>
              <Bust t={t} h={66} y={16} feel={sn(t, 1.9, 0.5) > 0.2 ? 'joy' : 'grin'} leaf={0} flap={sn(t, 0.9)} a={sn(t, 1.9, 0.5) * 7} />
            </Seen>
          </Spoon>
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffffff', 1140, 560]},
  {C: S2, from: ['#ffffff', 1370, 500]},
  {C: S3, from: ['#ffd23a', 960, 460]},
  {C: S4, from: ['#9adcf7', 960, 760]},
  {C: S5, from: ['#ffffff', 960, 480]},
  {C: S6, from: ['#ffffff', 370, 490]},
  {C: S7, from: ['#ffffff', 560, 480]},
  {C: S8, from: ['#ff8a1f', 960, 560]},
  {C: S9, k: 'cut'},
  {C: S10, from: ['#ffffff', 960, 520]},
];
