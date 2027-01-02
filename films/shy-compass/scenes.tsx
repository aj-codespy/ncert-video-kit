// "What Made the Compass Look Away?"  One scene per line of script.txt.
import React from 'react';
import {held, Glow, L, LE, Layer, Motes, Place, Pop, Rain, Rays, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Apple, Ask, Bar, Binnacle, Book, Bubble, Card, Clip, Coil, Compass, CURRENT, DoorBell, Fan, FIELD, INKY, Jar, Kid, NAVY, Nail, Note, Paint, PaperBird, Puff, Rings, Shade, Speaker, Stamp, Stump, VoltaPile, Wire, at, cxy, pileFoot, pileTop, popIn, BarField, type Who,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/** people standing behind a table: everything below the line `y` (in the painting's pixels) is hidden by it */
const Behind: React.FC<{id: string; y: number; children: any}> = ({id, y, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={-2000} y={-2000} width={6000} height={2000 + y} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
/** a person who breathes and sways a little */
const Act: React.FC<{t: number; id: Who; x: number; y: number; gh: number; mood?: any; lx?: number; ly?: number; flip?: boolean; seed?: number; a?: number; shut?: number; o?: number}> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, flip, seed = 0, a = 0, shut = 0, o = 1}) => (
  <Kid t={t} id={id} x={x} y={y + Math.abs(sn(t, 3.2, seed)) * 3} gh={gh} mood={mood} lx={lx} ly={ly} flip={flip} a={a + sn(t, 4.1, seed) * 0.8} seed={seed} shut={shut} o={o} />
);
/** a quick white flash at a cut */
const Flash: React.FC<{t: number; a: number; d?: number}> = ({t, a, d = 0.25}) => (t < a || t > a + d ? null : <rect width={1920} height={1080} fill="#fffbea" opacity={1 - (t - a) / d} />);
/** warm sunlight laid over a painting: lifts it without darkening anything */
const Sun: React.FC<{t: number; o?: number; x?: number}> = ({t, o = 0.26, x = 0}) => (
  <g style={{mixBlendMode: 'screen'}}>
    <rect width={1920} height={1080} fill="#ffe9c4" opacity={o} />
    {[0, 1, 2].map((i) => (
      <polygon key={i} points={`${x + 60 + i * 240},-20 ${x + 230 + i * 240},-20 ${x + 900 + i * 300},1100 ${x + 520 + i * 300},1100`} fill="#fff4d0" opacity={0.1 + 0.04 * sn(t, 4.3, i * 0.3)} />
    ))}
  </g>
);
/** keeps a card inside the screen */
const inX = (x: number) => cl(x, 260, 1660);
/** candle flames on the lecture room chandeliers (painting pixels) */
const CANDLES: [number, number][] = [[500, 180], [680, 360], [1230, 360], [1420, 180]];
const Candles: React.FC<{t: number; blow?: number}> = ({t, blow = 0}) => (
  <g>
    {CANDLES.map(([x, y], i) => (
      <Glow key={i} x={x + blow * 30} y={y - 30} r={(90 + 10 * sn(t, 0.7, i * 0.3)) * (1 - blow * 0.6)} c="#ffd98a" o={0.75} />
    ))}
  </g>
);
/** a straight arrow from a to b, drawn on with p */
const Dart: React.FC<{a: [number, number]; b: [number, number]; p: number; c?: string; w?: number; o?: number}> = ({a, b, p, c = '#ffffff', w = 16, o = 1}) => {
  if (p <= 0) return null;
  const x = mix(a[0], b[0], p),
    y = mix(a[1], b[1], p),
    g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g opacity={o} strokeLinecap="round">
      <path d={`M${a[0]} ${a[1]}L${x} ${y}`} stroke={NAVY} strokeWidth={w + 8} />
      <path d={`M${a[0]} ${a[1]}L${x} ${y}`} stroke={c} strokeWidth={w} />
      <g transform={`translate(${x} ${y}) rotate(${g})`}>
        <path d={`M${w * 1.6} 0L${-w} ${-w * 1.5}L${-w * 0.4} 0L${-w} ${w * 1.5}Z`} fill={c} stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
      </g>
    </g>
  );
};
/** the needle settling: from a0 to a1 at moment s, with an overshoot and a few wobbles */
const swing = (t: number, s: number, a0: number, a1: number, d = 0.9, over = 0.25) => {
  if (t <= s) return a0;
  const q = (t - s) / d;
  return a1 + (a0 - a1) * Math.exp(-q * 3.2) * Math.cos(q * Math.PI * (1 + over * 4));
};
/** a needle angle made of several swings: [[moment, target], ...] */
const needle = (t: number, a0: number, steps: [number, number][], d = 0.9) => {
  let a = a0;
  for (const [s, b] of steps) a = swing(t, s, a, b, d);
  return a;
};

/* ================= 0  This compass had one job ... What could distract a compass? ================= */
const S0: React.FC<T> = ({t}) => {
  const storm = wd(0, 'storms'),
    serm = wd(0, 'sermons'),
    sing = wd(0, 'singing'),
    capt = wd(0, 'captains'),
    then = wd(0, 'Then') - 0.15;
  if (t < then) {
    const v = knock(fly(t, [[0, 700, 690, 3.6], [wd(0, 'north'), 700, 700, 3.2], [storm - 0.4, 720, 690, 2.4], [storm + 0.4, 760, 620, 1.25], [sing + 0.6, 800, 640, 1.32]]), t, storm + 0.15, 14);
    const ca = wd(0, 'Point'),
      a = t < ca ? 6 * sn(t, 1.3) : swing(t, ca, 6, 0, 1.1);
    const doze = t > serm - 0.1 && t < capt ? 1 : 0;
    const spray = pr(t, storm, storm + 0.7, lin);
    return (
      <g>
        <Paint />
        <Place id="ship" v={v} d={0.3} />
        <Layer v={v} d={0.5}>
          <Rain t={t} n={t > storm && t < serm + 0.4 ? 90 : 0} o={0.5} />
        </Layer>
        <Layer v={v}>
          <Binnacle x={700} y={1010} s={1} />
          <Compass t={t} x={700} y={712} r={92} a={a + (t > storm && t < storm + 1 ? 1.5 * Math.sin(t * 40) * (1 - (t - storm)) : 0)} tilt={0.55} mood={doze ? 'sleep' : t > sing ? 'calm' : 'smug'} shy={t > sing ? 0.55 : 0} glint={1} />
          {/* a wave breaks over it: the needle does not care */}
          {spray > 0 &&
            spray < 1 &&
            [...Array(26)].map((_, i) => {
              const g = -2.2 + rnd(i) * 1.6,
                sp = 300 + rnd(i * 3) * 500,
                x = 360 + Math.cos(g) * sp * spray + spray * 300,
                y = 700 + Math.sin(g) * sp * spray + 900 * spray * spray;
              return <circle key={i} cx={x} cy={y} r={8 + rnd(i * 5) * 14} fill="#e8f8ff" stroke="#4a9ac4" strokeWidth={2} opacity={1 - spray} />;
            })}
          {/* the sermon: a long speech that sends the room to sleep */}
          {t > serm - 0.2 && t < capt && (
            <g opacity={pr(t, serm - 0.2, serm + 0.1) * (1 - pr(t, capt - 0.3, capt))}>
              <Bubble x={420} y={520} r={95} p={pr(t, serm - 0.2, serm + 0.2, back)} tx={300} ty={700}>
                {[0, 1, 2].map((i) => (
                  <path key={i} d={`M${-60} ${-24 + i * 24}Q${-30 + sn(t, 0.6, i * 0.2) * 6} ${-34 + i * 24} 0 ${-24 + i * 24}T60 ${-24 + i * 24}`} stroke="#8a7a60" strokeWidth={8} fill="none" strokeLinecap="round" />
                ))}
              </Bubble>
              {[0, 1, 2].map((i) => {
                const q = (t * 0.6 + i / 3) % 1;
                return (
                  <Txt key={i} x={760 + q * 70} y={600 - q * 110} s={44 + q * 30} c="#ffffff" o={Math.sin(q * Math.PI)}>
                    z
                  </Txt>
                );
              })}
            </g>
          )}
          {/* the captain's song: notes bounce off the glass */}
          {t > capt - 0.2 &&
            [0, 1, 2, 3, 4].map((i) => {
              const s0 = capt - 0.2 + i * 0.32,
                q = (t - s0) / 1.1;
              if (q < 0 || q > 1) return null;
              const hit = 0.5,
                x = q < hit ? mix(1500, 760, q / hit) : 760 + (q - hit) * 900,
                y = q < hit ? mix(420 + i * 30, 690, q / hit) : 690 - Math.sin(((q - hit) / (1 - hit)) * Math.PI) * 260 - (q - hit) * 300;
              return <Note key={i} x={x} y={y} s={1.3} a={sn(t, 0.4, i * 0.2) * 20 + (q > hit ? q * 300 : 0)} c={['#ff6fa3', '#ffb627', '#5aa9ff', '#7bd389', '#c77dff'][i]} o={q > 0.85 ? (1 - q) / 0.15 : 1} />;
            })}
          {t > capt && t < sing + 1 && <Puff t={t} a={capt + 0.35} x={740} y={690} r={50} />}
        </Layer>
        <Motes t={t} n={18} c="#ffffff" o={0.5} />
        <Pop t={t} a={wd(0, 'one') + 0.05} b={storm - 0.45} x={1280} y={260} s={110} c="#ffd23a" r={-4}>
          ONE JOB
        </Pop>
      </g>
    );
  }
  // the lecture room in Copenhagen: the compass looks away
  const look = wd(0, 'looked');
  const v = fly(t, [[then, 960, 560, 1.04], [wd(0, 'lecture'), 980, 760, 1.25], [look - 0.2, 960, 930, 1.5], [LE(0) + 0.8, 965, 940, 1.58]]);
  const a = needle(t, 0, [[look, -32]], 2.2);
  return (
    <g>
      <Paint />
      <Place id="lecture" v={v} d={1}>
        <Candles t={t} />
        <Behind id="b0" y={945}>
          <Act t={t} id="oersted_teach" x={560} y={1325} gh={760} mood="happy2" lx={0.6} />
        </Behind>
        <Compass t={t} x={960} y={985} r={76} a={a} tilt={0.42} turn={90} mood={t > look ? 'calm' : 'smug'} look={t > look ? -1 : 0} shy={t > look ? 0.35 : 0} glint={1} />
        <Ask t={t} a={wd(0, 'distract')} x={1110} y={840} s={0.55} />
      </Place>
      <Sun t={t} />
      <Motes t={t} n={30} c="#ffe6a0" o={0.6} r={3.5} />
      {/* a round window, close on the compass */}
      {t > look - 0.6 && (
        <g transform={`translate(1420 400) scale(${pr(t, look - 0.6, look - 0.2, back)})`}>
          <circle r={292} fill="#3a1606" opacity={0.18} transform="translate(10 14)" />
          <circle r={292} fill="#fffaf0" stroke={NAVY} strokeWidth={8} />
          <clipPath id="win0">
            <circle r={280} />
          </clipPath>
          <g clipPath="url(#win0)">
            <rect x={-300} y={-300} width={600} height={600} fill="#a0612e" />
            {[...Array(7)].map((_, i) => (
              <path key={i} d={`M-300 ${-260 + i * 90}C-100 ${-280 + i * 90} 100 ${-240 + i * 90} 300 ${-260 + i * 90}`} stroke="#c07a40" strokeWidth={8} fill="none" />
            ))}
            <Compass t={t} x={0} y={10} r={230} a={a} tilt={0.42} turn={90} mood="calm" look={-1} shy={pr(t, look, look + 0.8) * 0.6} glint={1} />
          </g>
        </g>
      )}
      <Flash t={t} a={then} />
    </g>
  );
};

/* ================= 1  electricity and magnetism lived on different floors ... related ================= */
const S1: React.FC<T> = ({t}) => {
  const el = wd(1, 'electricity'),
    mg = wd(1, 'magnetism'),
    str = wd(1, 'strangers'),
    but = wd(1, 'But'),
    hun = wd(1, 'hunch'),
    rel = wd(1, 'related');
  const v = fly(t, [[L(1) - 0.3, 960, 300, 1.45], [mg - 0.45, 960, 330, 1.4], [mg + 0.1, 960, 800, 1.3], [wd(1, 'books') + 0.2, 960, 700, 1.12], [str + 0.3, 960, 620, 1.04], [but + 0.6, 1080, 760, 1.18], [hun, 940, 700, 1.22], [rel + 0.6, 960, 640, 1.1]]);
  const ups = [640, 790, 1130, 1280],
    downs = [560, 720, 1200, 1360];
  const turn = t > str;
  const wx = mix(2150, 980, pr(t, but - 0.3, wd(1, 'Oersted') + 0.3, eo)),
    walking = t > but - 0.3 && t < wd(1, 'Oersted') + 0.3;
  return (
    <g>
      <Paint />
      <Place id="library" v={v} d={1}>
        {ups.map((x, i) => (
          <Book key={i} t={t} x={x} y={414} s={0.62 * popIn(t, el + i * 0.12)} kind="el" seed={i} flip={turn ? x > 960 : x < 960} mood={t > rel ? 'shock' : turn ? 'sour' : 'happy'} look={t > rel ? 0 : 0.5} hop={t > rel && t < rel + 0.5 ? 10 : 0} />
        ))}
        {downs.map((x, i) => (
          <Book key={i} t={t} x={x} y={1010} s={0.95 * popIn(t, mg + i * 0.12)} kind="mag" seed={i + 4} flip={turn ? x > 960 : x < 960} mood={t > rel ? 'shock' : turn ? 'sour' : 'happy'} look={0.5} />
        ))}
        {/* "different books, different experts": each floor gets its own little sign */}
        <Card t={t} a={wd(1, 'floors')} b={str} x={960} y={300} s={42} c="#fff3c4">
          ELECTRICITY
        </Card>
        <Card t={t} a={wd(1, 'floors') + 0.25} b={str} x={960} y={880} s={42} c="#dbe7ff">
          MAGNETISM
        </Card>
        {/* Oersted walks in with a hunch */}
        <Shade x={wx} y={1066} w={120} />
        <Act t={t} id="oersted_think" x={wx} y={1068 - (walking ? Math.abs(Math.sin(t * 7)) * 12 : 0)} gh={560} a={walking ? Math.sin(t * 7) * 2 : 0} mood={t > hun ? 'sly' : 'calm'} lx={t > rel ? 0.4 : -0.5} ly={t > hun ? -0.7 : 0} />
        <Bubble x={wx + 250} y={640} r={95} p={pr(t, hun - 0.1, hun + 0.35, back)} tx={wx + 70} ty={760}>
          <g transform="translate(-40 40) scale(.55)">
            <Book t={t} x={0} y={0} kind="el" mood="happy" />
          </g>
          <g transform="translate(40 40) scale(.55)">
            <Book t={t} x={0} y={0} kind="mag" mood="happy" flip />
          </g>
          <Txt x={0} y={-30} s={50} c="#e5484d">
            ?
          </Txt>
        </Bubble>
        {/* the dotted thread of a hunch, from one floor to the other */}
        {t > rel - 0.2 && (
          <path d={`M790 330Q1000 620 720 920`} stroke="#ffd23a" strokeWidth={9} strokeDasharray="4 22" strokeLinecap="round" fill="none" pathLength={1000} strokeDashoffset={-t * 60} opacity={pr(t, rel - 0.2, rel + 0.3)} />
        )}
      </Place>
      <Sun t={t} o={0.18} />
      <Motes t={t} n={34} c="#fff1c0" o={0.7} r={3.5} />
      <Pop t={t} a={str + 0.1} b={but + 0.2} x={960} y={540} s={90} c="#ffffff" r={-4}>
        hmph!
      </Pop>
    </g>
  );
};

/* the lecture table, the battery and the wire held over the compass (painting pixels) */
const PX = 1350,
  PY = 975,
  PS = 0.7;
const LectureKit: React.FC<{t: number; bat: number; wire: number; low: number; on: number; flow: number; a: number; mood?: any; shy?: number; look?: number; tall?: number}> = ({t, bat, wire, low, on, flow, a, mood = 'calm', shy = 0, look = 0, tall = 0}) => {
  const n = 9 + Math.round(tall * 8),
    [tx, ty] = pileTop(PX, PY, PS, n),
    [fx, fy] = pileFoot(PX, PY, PS),
    hy = mix(860, 905, low);
  const over = `M${tx} ${ty}Q${tx - 80} ${ty - 40} ${1150} ${hy}L${850} ${hy}Q${820} ${hy} ${812} ${960}`;
  const ret = `M812 960Q812 948 840 948L${fx - 30} 948Q${fx} 948 ${fx} ${fy}`;
  return (
    <g>
      {bat > 0 && (
        <g transform={`translate(${PX} ${PY}) scale(${bat}) translate(${-PX} ${-PY})`}>
          <VoltaPile x={PX} y={PY} s={PS} n={n} on={on} t={t} />
        </g>
      )}
      {wire > 0 && <Wire d={ret} w={7} on={on} flow={flow} o={cl(wire * 3)} />}
      {[860, 1140].map((x) => (
        <g key={x} opacity={cl(wire * 3)}>
          <rect x={x - 5} y={hy} width={10} height={962 - hy} fill="url(#pBrass)" stroke={INKY} strokeWidth={2.5} />
          <ellipse cx={x} cy={962} rx={16} ry={5} fill="url(#pBrass)" stroke={INKY} strokeWidth={2} />
        </g>
      ))}
      <Compass t={t} x={1000} y={985} r={74} a={a} tilt={0.42} turn={90} mood={mood} shy={shy} look={look} glint={0.8} />
      {wire > 0 && (
        <g>
          <clipPath id="wdraw">
            <rect x={1500 - wire * 800} y={600} width={900} height={500} />
          </clipPath>
          <g clipPath="url(#wdraw)">
            <Wire d={over} w={7} on={on} flow={flow} />
          </g>
        </g>
      )}
    </g>
  );
};

/* ================= 2  So, in front of his students, he tried it ... Somebody yawned. ================= */
const S2: React.FC<T> = ({t}) => {
  const bat = wd(2, 'battery'),
    wi = wd(2, 'wire'),
    held = wd(2, 'held'),
    cur = wd(2, 'current'),
    tw = wd(2, 'twitch'),
    stu = wd(2, 'students', 2) - 0.2,
    yawn = wd(2, 'yawned');
  const on = pr(t, wd(2, 'flow') - 0.2, wd(2, 'flow') + 0.3),
    flow = Math.max(0, t - wd(2, 'flow') + 0.2) * 120;
  const a = needle(t, 0, [[tw - 0.05, -6]], 0.7);
  const kit = (mood: any = 'calm') => <LectureKit t={t} bat={popIn(t, bat)} wire={pr(t, wi - 0.1, wi + 0.6, lin)} low={pr(t, held, held + 0.6)} on={on} flow={flow} a={a} mood={mood} />;
  if (t < cur - 0.1 || t >= stu) {
    const late = t >= stu;
    const v = late
      ? fly(t, [[stu, 1000, 700, 1.1], [yawn - 0.5, 1200, 640, 1.15], [yawn + 0.2, 1180, 640, 1.5], [LE(2) + 0.8, 1190, 630, 1.55]])
      : fly(t, [[L(2) - 0.3, 1380, 660, 1.4], [wd(2, 'students') + 0.3, 1100, 700, 1.3], [bat - 0.2, 1080, 780, 1.25], [held + 0.4, 1020, 850, 1.45], [cur, 1000, 860, 1.5]]);
    const hy = pr(t, yawn - 0.45, yawn - 0.05, back);
    return (
      <g>
        <Paint />
        <Place id="lecture" v={v} d={1}>
          <Candles t={t} />
          {/* students' notebooks on the benches */}
          {[[700, 760], [1100, 720], [880, 640], [1240, 820], [1460, 770], [1020, 600]].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y + (late ? Math.abs(sn(t, 0.9, i * 0.3)) * -4 : 0)}) rotate(${-6 + i * 4})`}>
                <rect x={-46} y={-14} width={92} height={28} rx={3} fill="#fffaf0" stroke={INKY} strokeWidth={3} />
                <path d="M0 -14V14M-36 -4H-8M8 -4H36M-36 4H-12M8 4H30" stroke="#8a7a60" strokeWidth={2.5} />
              </g>
            ))}
          {/* Henrik stands up in the second row, yawning */}
          <Behind id="b2h" y={838}>
            <Act t={t} id="henrik_yawn" x={1150} y={mix(1500, 1250, hy)} gh={600} shut={1} seed={2} a={sn(t, 1.2) * 2} />
          </Behind>
          <Behind id="b2" y={945}>
            <Act t={t} id="oersted_teach" x={600} y={1325} gh={760} mood={t > tw ? 'shock' : 'happy2'} lx={0.8} ly={0.5} />
          </Behind>
          {kit(t > tw && t < tw + 2 ? 'shock' : 'calm')}
          {late && t > yawn && <Card t={t} a={yawn + 0.2} x={1320} y={560} s={44} r={-6}>{'YAWN'}</Card>}
        </Place>
        <Sun t={t} />
      <Motes t={t} n={30} c="#ffe6a0" o={0.6} r={3.5} />
        {late && <Flash t={t} a={stu} />}
      </g>
    );
  }
  // close on the compass under the wire
  const v = knock(fly(t, [[cur - 0.1, 1000, 900, 1.15], [tw - 0.2, 1000, 930, 1.25], [tw + 0.05, 1000, 930, 1.45], [stu, 990, 930, 1.5]]), t, tw, 6, 0.3);
  return (
    <g>
      <Paint />
      <Place id="lecture" v={{...v, z: v.z * 0.75}} d={0.6} />
      <rect width={1920} height={1080} fill="#fff3d6" opacity={0.25} />
      <g transform={`translate(960 540) scale(${v.z / 1.3}) translate(-960 -540)`}>
        <g transform={`translate(960 700) scale(2.4) translate(-1050 -975)`}>
          <LectureKit t={t} bat={1} wire={1} low={1} on={on} flow={flow} a={a} mood={t > tw && t < tw + 1.6 ? 'shock' : 'calm'} />
        </g>
      </g>
      <Pop t={t} a={tw + 0.05} b={stu} x={1450} y={250} s={96} c="#ffd23a" r={-5}>
        twitch!
      </Pop>
      <Motes t={t} n={16} c="#fff6d0" o={0.6} r={4} />
      <Flash t={t} a={cur - 0.1} d={0.18} />
    </g>
  );
};

/* ================= 3  Only Oersted was excited ... make it bigger, and find out why. ================= */
const S3: React.FC<T> = ({t}) => {
  const but = wd(3, 'But') - 0.1,
    heat = wd(3, 'heat'),
    dr = wd(3, 'draught'),
    cr = wd(3, 'crush'),
    big = wd(3, 'bigger'),
    why = wd(3, 'why');
  const a = needle(t, -6, [[L(3) + 1.6, 0]], 1.4);
  if (t < but) {
    const v = fly(t, [[L(3) - 0.3, 760, 720, 1.3], [wd(3, 'excited'), 800, 700, 1.22], [but, 820, 690, 1.18]]);
    const jump = Math.abs(Math.sin((t - L(3)) * 4.4)) * 40 * cl((but - t) / 1.4);
    return (
      <g>
        <Paint />
        <Place id="lecture" v={v} d={1}>
          <Candles t={t} />
          <Behind id="b3" y={945}>
            <Act t={t} id="oersted_joy" x={600} y={1340 - jump} gh={760} mood="laugh" />
          </Behind>
          <LectureKit t={t} bat={1} wire={1} low={1} on={1} flow={t * 120} a={a} />
          <Sparks t={t} n={14} x={420} y={520} w={380} h={300} c="#fff3b0" />
        </Place>
        <Sun t={t} />
      <Motes t={t} n={30} c="#ffe6a0" o={0.6} r={3.5} />
        <Pop t={t} a={wd(3, 'excited')} b={but} x={1240} y={300} s={90} c="#ffd23a" r={4}>
          EXCITED!
        </Pop>
      </g>
    );
  }
  const v = fly(t, [[but, 860, 820, 1.5], [heat - 0.3, 900, 800, 1.42], [cr + 0.6, 940, 790, 1.36], [big - 0.1, 940, 800, 1.36], [big + 0.5, 960, 640, 1.04], [LE(3) + 0.8, 980, 620, 1.06]]);
  const grow = pr(t, big - 0.1, big + 0.9, eo);
  const bub = (q: number, x: number, y: number, kids: any) => <Bubble x={x} y={y} r={110} p={q} tx={700} ty={560}>{kids}</Bubble>;
  return (
    <g>
      <Paint />
      <Place id="lecture" v={v} d={1}>
        <Candles t={t} />
        <Behind id="b3p" y={945}>
          <Act t={t} id="oersted_peer" x={780} y={1395} gh={760} mood={t > big ? 'happy2' : 'worry'} lx={0.9} ly={0.8} />
        </Behind>
        <LectureKit t={t} bat={1} wire={1} low={1} on={0} flow={0} a={a} tall={grow} mood={t > cr && t < big ? 'calm' : 'calm'} shy={t > cr && t < big ? 0.6 : 0} />
        <Ask t={t} a={why - 0.1} x={1000} y={820} s={0.6} />
      </Place>
      {/* three doubts, one bubble each */}
      <g opacity={1 - pr(t, big - 0.2, big + 0.2)}>
        {bub(pr(t, heat - 0.1, heat + 0.3, back), 1060, 250,
          <g>
            <path d={`M0 ${-70}C30 ${-30 + sn(t, 0.3) * 6} 44 0 30 34Q0 60 -30 34C-44 0 -20 -30 0 -70Z`} fill="#ffb627" stroke={INKY} strokeWidth={5} />
            <path d="M0 -20C14 0 18 14 10 30Q0 40 -10 30C-18 14 -10 0 0 -20Z" fill="#fff3a0" />
            <rect x={-22} y={44} width={44} height={36} rx={6} fill="#fffaf0" stroke={INKY} strokeWidth={4} />
          </g>,
        )}
        {bub(pr(t, dr - 0.1, dr + 0.3, back), 1380, 330,
          <g>
            <rect x={-66} y={-70} width={132} height={140} rx={8} fill="#cfe9ff" stroke={INKY} strokeWidth={5} />
            <path d={`M-66 -70Q${-20 + sn(t, 0.5) * 16} 0 ${-50 + sn(t, 0.5) * 20} 70H-66Z`} fill="#e5484d" stroke={INKY} strokeWidth={4} />
            <path d={`M66 -70Q${30 + sn(t, 0.5, 0.2) * 16} 0 ${46 + sn(t, 0.5, 0.2) * 20} 70H66Z`} fill="#e5484d" stroke={INKY} strokeWidth={4} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${-40 + ((t * 120 + i * 40) % 80)} ${-30 + i * 28}h50`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
            ))}
          </g>,
        )}
        {bub(pr(t, cr - 0.1, cr + 0.3, back), 1700, 250,
          <g transform="scale(.62)">
            <Compass t={t} x={0} y={0} r={110} a={-20} mood="calm" shy={0.8} heart={1} glint={0} ring={false} />
          </g>,
        )}
      </g>
      <Sun t={t} />
      <Motes t={t} n={30} c="#ffe6a0" o={0.6} r={3.5} />
      <Pop t={t} a={big} b={why - 0.2} x={1340} y={260} s={110} c="#ffd23a" r={-4}>
        BIGGER
      </Pop>
    </g>
  );
};

/* the lab table (painting pixels): the big battery on the right, the compass on the left */
const JX = (i: number) => 660 + i * 76;
const LabKit: React.FC<{t: number; jars: number; on: number; a: number; mood?: any; shy?: number}> = ({t, jars, on, a, mood = 'calm', shy = 0}) => {
  const hy = 862,
    Y = 960,
    last = JX(11);
  return (
    <g>
      {jars >= 1 && <Wire d={`M290 ${Y - 18}Q290 ${Y - 6} 320 ${Y - 6}L${JX(0) - 30} ${Y - 6}`} w={6} on={on} flow={t * 140} />}
      {[...Array(12)].map((_, i) => {
        const q = cl(jars * 12 - (11 - i)),
          x = mix(2300, JX(i), pr(q, 0, 1, eo));
        return q > 0 ? <Jar key={i} t={t} x={x} y={Y + 10} s={0.8} on={on} seed={i} /> : null;
      })}
      {jars >= 1 && (
        <g>
          {[...Array(11)].map((_, i) => (
            <Wire key={i} d={`M${JX(i) + 14} ${Y - 128}Q${JX(i) + 38} ${Y - 150} ${JX(i + 1) - 14} ${Y - 128}`} w={4} on={on} flow={t * 140} />
          ))}
          <Wire d={`M${JX(0) - 14} ${Y - 128}Q600 ${hy - 30} 560 ${hy}L300 ${hy}Q272 ${hy} 290 ${Y - 18}`} w={6} on={on} flow={t * 140} />
        </g>
      )}
      {[320, 540].map((x) => (
        <g key={x}>
          <rect x={x - 5} y={hy} width={10} height={Y - 14 - hy} fill="url(#pBrass)" stroke={INKY} strokeWidth={2.5} />
          <ellipse cx={x} cy={Y - 14} rx={14} ry={5} fill="url(#pBrass)" stroke={INKY} strokeWidth={2} />
        </g>
      ))}
      <Compass t={t} x={430} y={Y} r={62} a={a} tilt={0.42} turn={90} mood={mood} shy={shy} glint={0.8} />
      <Wire d={`M300 ${hy}L560 ${hy}`} w={6} on={on} flow={t * 140} />
    </g>
  );
};

/* ================= 4  a few months later ... a much bigger battery. Switch on. ... nobody expected. ================= */
const S4: React.FC<T> = ({t}) => {
  const mo = wd(4, 'months'),
    bb = wd(4, 'bigger'),
    sw = wd(4, 'Switch'),
    hard = wd(4, 'swung'),
    nob = wd(4, 'nobody') - 0.3;
  const jars = pr(t, bb - 0.6, bb + 1.0, lin),
    on = t > sw + 0.25 ? 1 : 0;
  const a = needle(t, 0, [[hard - 0.05, -65]], 1.2);
  if (t < sw) {
    const v = fly(t, [[L(4) - 0.3, 860, 640, 1.08], [mo, 880, 660, 1.1], [bb - 0.4, 900, 700, 1.15], [sw, 860, 760, 1.28]]);
    const step = pr(t, bb - 0.2, bb + 0.5, back);
    return (
      <g>
        <Paint />
        <Place id="lab" v={v} d={1}>
          <Behind id="b4" y={850}>
            <Act t={t} id="oersted_teach" x={mix(560, 380, step)} y={1240} gh={760} mood={t > bb ? 'shock' : 'happy2'} lx={0.8} ly={0.4} />
          </Behind>
          <LabKit t={t} jars={jars} on={0} a={0} mood="calm" />
          {/* a calendar page that flips on to July */}
          <g transform={`translate(1190 440) rotate(${sn(t, 3) * 1.5})`} opacity={popIn(t, L(4))}>
            <rect x={-110} y={-120} width={220} height={240} rx={14} fill="#fffaf0" stroke={INKY} strokeWidth={5} />
            <rect x={-110} y={-120} width={220} height={70} rx={14} fill="#c62828" stroke={INKY} strokeWidth={5} />
            <Txt x={0} y={-70} s={44} c="#fff">
              {t > mo ? 'JULY' : 'APRIL'}
            </Txt>
            <Txt x={0} y={40} s={72} c={NAVY}>
              1820
            </Txt>
            {t > mo - 0.3 && t < mo + 0.3 && <rect x={-110} y={-120} width={220} height={240 * (1 - Math.abs(t - mo) / 0.3)} rx={14} fill="#fff" stroke={INKY} strokeWidth={4} opacity={0.9} />}
          </g>
          <Card t={t} a={bb + 0.9} x={1100} y={1040} s={40} c="#fff8e6">
            NOT TO SCALE
          </Card>
        </Place>
        <Motes t={t} n={30} c="#ffffff" o={0.6} r={3.5} />
      </g>
    );
  }
  if (t < nob) {
    // close, from above: the switch, and the needle whips round
    const v = knock(fly(t, [[sw, 960, 540, 1.0], [hard, 960, 560, 1.06], [nob, 960, 560, 1.1]]), t, hard, 18, 0.5);
    return (
      <g>
        <Paint />
        <Place id="lab" v={{cx: 900 + (v.cx - 960), cy: 900 + (v.cy - 540), z: 1.5}} d={1} />
        <rect width={1920} height={1080} fill="#fff6e0" opacity={0.35} />
        <Layer v={v}>
          <Compass t={t} x={960} y={560} r={360} a={a} mood={t > hard ? 'shock' : 'calm'} glint={1} seed={1} />
          <Wire d="M960 -60V1160" w={22} on={on} flow={t * 300} />
          {/* the current goes north, over the needle */}
          {on > 0 && <Dart a={[1080, 380]} b={[1080, 200]} p={pr(t, sw + 0.3, sw + 0.7)} c={CURRENT} />}
          {on > 0 && t < sw + 0.6 && <Sparks t={t} n={16} x={900} y={0} w={120} h={160} c="#fff3b0" />}
        </Layer>
        <Pop t={t} a={sw} b={hard} x={1500} y={200} s={100} c="#ffd23a" r={-4}>
          SWITCH ON
        </Pop>
        <Pop t={t} a={hard + 0.1} b={nob} x={1480} y={880} s={110} c="#ff6b5a" r={5}>
          SWOOSH!
        </Pop>
        <Flash t={t} a={sw} d={0.2} />
      </g>
    );
  }
  const v = fly(t, [[nob, 560, 800, 1.42], [LE(4) + 0.8, 540, 790, 1.5]]);
  return (
    <g>
      <Paint />
      <Place id="lab" v={v} d={1}>
        <Behind id="b4p" y={850}>
          <Act t={t} id="oersted_peer" x={250} y={1300} gh={760} mood="shock" lx={0.9} ly={0.9} />
        </Behind>
        <LabKit t={t} jars={1} on={1} a={a} mood="shock" />
      </Place>
      <Motes t={t} n={30} c="#ffffff" o={0.6} r={3.5} />
      <Ask t={t} a={wd(4, 'expected') - 0.1} x={1250} y={420} s={0.8} />
    </g>
  );
};

/* the compass seen from straight above, under (or on) a wire that runs north-south across it.
   below = 0: the wire passes over the glass; 1: the compass sits on the wire. up = the current flows north (up the screen). */
const TopRig: React.FC<{t: number; x: number; y: number; r: number; a: number; below?: number; up?: boolean; on?: number; mood?: any; shy?: number; look?: number; lift?: number; seed?: number; arrow?: number; tight?: boolean}> = ({t, x, y, r, a, below = 0, up = true, on = 1, mood = 'calm', shy = 0, look = 0, lift = 0, seed = 0, arrow = 1, tight = false}) => {
  const w = r * 0.07,
    wire = <Wire d={`M${x} -300V1400`} w={w} on={on} flow={t * 300} back={!up} />,
    ay = y - r - (tight ? 85 : 120),
    al = tight ? 55 : 70;
  return (
    <g>
      {below > 0.5 && wire}
      <g transform={`translate(${x + lift * 30} ${y + lift * 30}) scale(${1 + lift * 0.08}) translate(${-x} ${-y})`}>
        <Compass t={t} x={x} y={y} r={r} a={a} mood={mood} shy={shy} look={look} glint={1} seed={seed} ring={false} />
      </g>
      {below <= 0.5 && (
        <g>
          <ellipse cx={x + r * 0.12} cy={y + r * 0.1} rx={w * 2} ry={r * 1.05} fill="#3a1606" opacity={0.12} />
          {wire}
        </g>
      )}
      {arrow > 0 && <Dart a={[x + w * 2.6, up ? ay + al : ay - al]} b={[x + w * 2.6, up ? ay - al : ay + al]} p={arrow} c={CURRENT} w={Math.max(10, r * 0.05)} />}
    </g>
  );
};

/* ================= 5  It did not point at the wire ... not to look. ================= */
const S5: React.FC<T> = ({t}) => {
  const p1 = wd(5, 'point'),
    p2 = wd(5, 'point', 2),
    tu = wd(5, 'turned') - 0.1,
    acr = wd(5, 'across'),
    as2 = wd(5, 'As', 2) - 0.15,
    pol = wd(5, 'politely'),
    nl = wd(5, 'not', 3);
  if (t < tu) {
    // from the side, at table height: the wire runs above the needle
    const v = fly(t, [[L(5) - 0.3, 960, 600, 1.0], [p2, 960, 620, 1.05], [tu, 960, 640, 1.1]]);
    const up = pr(t, p1, p1 + 0.5),
      dn = pr(t, p2, p2 + 0.5);
    return (
      <g>
        <Paint />
        <Place id="lab" v={{cx: 820, cy: 640, z: 1.35}} d={1} />
        <rect width={1920} height={1080} fill="#fff6e0" opacity={0.3} />
        <Layer v={v}>
          {[420, 1500].map((x) => (
            <g key={x}>
              <rect x={x - 9} y={430} width={18} height={420} fill="url(#pBrass)" stroke={INKY} strokeWidth={3} />
              <ellipse cx={x} cy={850} rx={40} ry={11} fill="url(#pBrass)" stroke={INKY} strokeWidth={3} />
            </g>
          ))}
          <Compass t={t} x={960} y={800} r={330} a={0} tilt={0.2} turn={90} glint={1} seed={2} />
          <Wire d="M-100 440H2020" w={22} on={1} flow={t * 260} />
          <Dart a={[1240, 380]} b={[1500, 380]} p={pr(t, L(5), L(5) + 0.5)} c={CURRENT} w={14} />
          {/* not towards the wire ... */}
          <Dart a={[960, 780]} b={[1200, 500]} p={up} c="#ffffff" w={20} o={0.95} />
          <g transform="translate(1290 560)">
            <CrossX t={t} a={wd(5, 'wire')} />
          </g>
          {/* ... and not away from it */}
          <Dart a={[960, 820]} b={[1200, 1040]} p={dn} c="#ffffff" w={20} o={0.95} />
          <g transform="translate(1300 960)">
            <CrossX t={t} a={wd(5, 'it', 3)} />
          </g>
        </Layer>
        <Card t={t} a={L(5) + 0.2} x={inX(proj(v, 700, 360)[0])} y={proj(v, 700, 360)[1]} s={46}>
          WIRE
        </Card>
        <Motes t={t} n={24} c="#ffffff" o={0.6} r={3.5} />
      </g>
    );
  }
  if (t < as2) {
    // from above: it turns sideways, across the wire
    const v = fly(t, [[tu, 960, 540, 1.0], [acr, 960, 560, 1.06], [as2, 960, 560, 1.08]]);
    const a = swing(t, tu + 0.1, 0, -65, 1.4);
    return (
      <g>
        <Paint />
        <Place id="lab" v={{cx: 900, cy: 900, z: 1.5}} d={1} />
        <rect width={1920} height={1080} fill="#fff6e0" opacity={0.35} />
        <Layer v={v}>
          <TopRig t={t} x={960} y={600} r={330} a={a} mood={t > tu + 0.3 ? 'calm' : 'shock'} seed={3} />
          {t > acr - 0.2 && <path d="M560 790L1360 420" stroke="#ffffff" strokeWidth={8} strokeDasharray="10 18" strokeLinecap="round" opacity={pr(t, acr - 0.2, acr + 0.2) * 0.9} />}
        </Layer>
        <Card t={t} a={acr} x={480} y={300} s={56} c="#fff3c4">
          ACROSS
        </Card>
        <Card t={t} a={tu + 0.2} x={1480} y={180} s={44} c="#ffe8c4">
          SEEN FROM ABOVE
        </Card>
        <Motes t={t} n={24} c="#ffffff" o={0.6} r={3.5} />
        <Flash t={t} a={tu} d={0.2} />
      </g>
    );
  }
  // close: the needle's face turns politely away
  const v = fly(t, [[as2, 960, 560, 1.0], [pol, 900, 520, 1.25], [LE(5) + 0.8, 880, 500, 1.4]]);
  const shy = pr(t, nl - 0.2, nl + 0.4);
  return (
    <g>
      <Paint />
      <Place id="lab" v={{cx: 900, cy: 900, z: 1.5}} d={1} />
      <rect width={1920} height={1080} fill="#fff6e0" opacity={0.35} />
      <Layer v={v}>
        <TopRig t={t} x={960} y={560} r={400} a={-65} shy={shy} look={t > pol ? -1 : 0} seed={3} arrow={0} />
      </Layer>
      <Pop t={t} a={pol} b={LE(5) + 2} x={1450} y={900} s={80} c="#ff9fb0" r={-4}>
        politely
      </Pop>
      <Card t={t} a={as2} b={pol} x={480} y={300} s={56} c="#fff3c4">
        ACROSS
      </Card>
      <Flash t={t} a={as2} d={0.2} />
    </g>
  );
};
const CrossX: React.FC<{t: number; a: number}> = ({t, a}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.25, back);
  return (
    <g transform={`scale(${p})`}>
      <circle r={52} fill="#e5484d" stroke="#fff" strokeWidth={8} />
      <path d="M-22 -22L22 22M22 -22L-22 22" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
    </g>
  );
};

/* ================= 6  Then he put the compass on top of the wire ... Never towards it. ================= */
const S6: React.FC<T> = ({t}) => {
  const put = wd(6, 'put'),
    top = wd(6, 'top'),
    oth = wd(6, 'other'),
    rev = wd(6, 'reversed'),
    back2 = wd(6, 'back'),
    ab = wd(6, 'Above') - 0.15,
    nev = wd(6, 'Never');
  const q = pr(t, put, top + 0.3, eio);
  const up = t < rev + 0.15;
  const a = needle(t, -65, [[top + 0.4, -10], [oth - 0.35, 65], [back2 - 0.45, -65]], 1.1);
  if (t < ab) {
    // the lab: Oersted watches, and a round window shows the compass from above
    const v = fly(t, [[L(6) - 0.3, 640, 760, 1.35], [top, 600, 780, 1.4], [rev, 620, 770, 1.38], [ab, 640, 760, 1.42]]);
    const lift = Math.sin(q * Math.PI);
    return (
      <g>
        <Paint />
        <Place id="lab" v={v} d={1}>
          <Behind id="b6" y={850}>
            <Act t={t} id="oersted_think" x={300} y={1240} gh={760} mood={t > oth ? 'shock' : 'calm'} lx={0.8} ly={0.6} />
          </Behind>
          {/* on the table: the wire lies flat, and the compass is set down on it */}
          <Wire d="M200 975H1000" w={6} on={1} flow={t * 140} back={!up} />
          <Compass t={t} x={mix(560, 600, q)} y={960 - lift * 70} r={62} a={a} tilt={0.42} turn={90} glint={0.8} mood={t > rev && t < rev + 1.2 ? 'shock' : 'calm'} />
          {q < 0.5 && <Wire d="M300 908H860" w={6} on={1} flow={t * 140} o={1 - q * 2} />}
        </Place>
        {/* the round window */}
        <g transform="translate(1390 520)">
          <circle r={392} fill="#3a1606" opacity={0.18} transform="translate(10 14)" />
          <circle r={392} fill="#fffaf0" stroke={NAVY} strokeWidth={8} />
          <clipPath id="win6">
            <circle r={380} />
          </clipPath>
          <g clipPath="url(#win6)">
            <rect x={-400} y={-400} width={800} height={800} fill="#f1d9b0" />
            {[...Array(9)].map((_, i) => (
              <path key={i} d={`M-400 ${-380 + i * 95}C-100 ${-400 + i * 95} 100 ${-360 + i * 95} 400 ${-380 + i * 95}`} stroke="#d9b47e" strokeWidth={6} fill="none" />
            ))}
            <g transform="translate(-960 -560) ">
              <TopRig t={t} x={960} y={600} r={250} a={a} tight below={q} up={up} lift={lift} mood={t > rev && t < rev + 1.2 ? 'shock' : 'calm'} seed={4} />
            </g>
          </g>
        </g>
        <Card t={t} a={L(6)} b={top} x={1390} y={980} s={46} c="#fff3c4">
          WIRE ABOVE
        </Card>
        <Card t={t} a={top + 0.2} b={ab} x={1390} y={980} s={46} c="#fff3c4">
          WIRE BELOW
        </Card>
        <Card t={t} a={rev} b={ab} x={560} y={110} s={50} c="#ffe0c4" r={-3}>
          CURRENT REVERSED
        </Card>
        <Sun t={t} o={0.12} />
        <Motes t={t} n={24} c="#ffffff" o={0.6} r={3.5} />
      </g>
    );
  }
  // both at once
  const v = fly(t, [[ab, 960, 540, 1.0], [LE(6) + 0.8, 960, 540, 1.05]]);
  const no = t > nev ? 9 * Math.sin((t - nev) * 16) * Math.exp(-(t - nev) * 2.2) : 0;
  return (
    <g>
      <Paint />
      <Place id="lab" v={{cx: 900, cy: 900, z: 1.5}} d={1} />
      <rect width={1920} height={1080} fill="#fff6e0" opacity={0.35} />
      <Layer v={v}>
        <TopRig t={t} x={520} y={560} r={250} a={swing(t, wd(6, 'Above'), 0, -65, 1.1) + no} below={0} seed={5} mood={t > nev ? 'sly' : 'calm'} />
        <TopRig t={t} x={1400} y={560} r={250} a={swing(t, wd(6, 'below'), 0, 65, 1.1) - no} below={1} seed={6} mood={t > nev ? 'sly' : 'calm'} />
      </Layer>
      <Card t={t} a={wd(6, 'Above')} x={520} y={940} s={50}>
        WIRE ABOVE
      </Card>
      <Card t={t} a={wd(6, 'below')} x={1400} y={940} s={50}>
        WIRE BELOW
      </Card>
      <Stamp t={t} a={nev} x={960} y={130} s={70} r={-4}>
        ALWAYS ACROSS
      </Stamp>
      <Flash t={t} a={ab} d={0.2} />
    </g>
  );
};

/* ================= 7  Every push anybody knew went in a straight line ... going round? ================= */
const S7: React.FC<T> = ({t}) => {
  const st = wd(7, 'straight'),
    tw = wd(7, 'Towards'),
    aw = wd(7, 'away'),
    so = wd(7, 'So') - 0.1,
    rd = wd(7, 'round');
  const v = fly(t, [[L(7) - 0.3, 420, 430, 1.55], [st - 0.2, 430, 500, 1.45], [st + 0.6, 560, 640, 1.25], [tw - 0.2, 960, 800, 1.3], [aw + 0.5, 1000, 800, 1.35], [so + 0.3, 1220, 640, 1.12], [rd + 0.5, 1250, 620, 1.28], [LE(7) + 0.8, 1250, 610, 1.3]]);
  // the apple falls straight down
  const fall = pr(t, st - 0.2, st + 0.45, (x) => x * x),
    ay = mix(290, 838, fall) - (t > st + 0.45 ? Math.abs(Math.sin((t - st - 0.45) * 7)) * 40 * cl(1 - (t - st - 0.45)) : 0);
  const nail = pr(t, tw + 0.1, tw + 0.5, ei),
    push = pr(t, aw, aw + 0.4, eo);
  const rod = pr(t, so, so + 0.5, back);
  return (
    <g>
      <Paint />
      <Place id="orchard" v={v} d={1}>
        <Dart a={[330, 380]} b={[330, 790]} p={pr(t, st, st + 0.5)} c="#ffffff" w={10} o={0.8 * (1 - pr(t, tw, tw + 0.5))} />
        <ellipse cx={330} cy={906} rx={34} ry={8} fill="#2a4a10" opacity={0.3} />
        <Apple x={330} y={ay} s={1.7} a={fall * 40 + (t < st - 0.2 ? sn(t, 0.45) * 16 * pr(t, L(7), st - 0.2) : 0)} />
        {/* the magnet pulls a nail straight in, and pushes another magnet straight away */}
        <g opacity={popIn(t, tw - 0.4) * (1 - pr(t, so - 0.5, so))}>
          <Bar x={760} y={820} w={300} />
          <Nail x={mix(1260, 1005, nail)} y={826} s={1.3} a={180} />
          <Dart a={[1270, 745]} b={[1030, 745]} p={pr(t, tw, tw + 0.4)} c="#ffffff" w={12} />
          <Bar x={760} y={990} w={300} />
          <Bar x={mix(1065, 1380, push)} y={990} w={300} flip />
          <Dart a={[1080, 905]} b={[1420, 905]} p={pr(t, aw, aw + 0.4)} c="#ffffff" w={12} />
        </g>
      </Place>
      {/* a wire standing in the grass, and a push that goes round it */}
      <Layer v={v}>
        <g opacity={rod}>
          <ellipse cx={1250} cy={900} rx={60} ry={14} fill="#2a4a10" opacity={0.3} />
          <Wire d={`M1250 900V${mix(900, 360, rod)}`} w={18} on={1} flow={-t * 160} />
          <Rings t={t} x={1250} y={640} n={1} r0={150} tilt={0.3} grow={pr(t, rd - 0.3, rd + 0.3)} arrows={1.6} w={12} />
          <Dart a={[1180, 540]} b={[1180, 400]} p={pr(t, so + 0.4, so + 0.8)} c={CURRENT} w={10} />
        </g>
      </Layer>
      <Ask t={t} a={rd + 0.1} x={1560} y={420} s={0.7} />
      <Motes t={t} n={26} c="#ffffff" o={0.55} r={3.5} />
    </g>
  );
};

/* ================= 8  a current makes a magnetic field around its wire, in rings ... line up with its ring. ================= */
const S8: React.FC<T> = ({t}) => {
  const mf = wd(8, 'magnetic'),
    lk = wd(8, 'like') - 0.1,
    tr = wd(8, 'trunk'),
    dr = wd(8, 'Draw') - 0.15,
    fl = wd(8, 'field', 2),
    rg = wd(8, 'ring');
  if (t < lk) {
    const v = fly(t, [[L(8) - 0.3, 1250, 620, 1.3], [mf, 1250, 700, 1.2], [lk, 1180, 760, 1.16]]);
    return (
      <g>
        <Paint />
        <Place id="orchard" v={v} d={1} />
        <Layer v={v}>
          <ellipse cx={1250} cy={900} rx={60} ry={14} fill="#2a4a10" opacity={0.3} />
          <Rings t={t} x={1250} y={880} n={4} r0={110} gap={110} tilt={0.28} grow={pr(t, mf - 0.4, wd(8, 'rings') + 0.2, lin)} arrows={1.2} w={9} fade={0.16} />
          <Wire d="M1250 900V360" w={18} on={1} flow={-t * 160} />
          <Rings t={t} x={1250} y={640} n={1} r0={150} tilt={0.3} arrows={1.6} w={12} o={1 - pr(t, mf, mf + 0.5)} />
          <Dart a={[1180, 540]} b={[1180, 400]} p={1} c={CURRENT} w={10} />
        </Layer>
        <Card t={t} a={wd(8, 'field') - 0.1} x={1580} y={250} s={52} c="#dbe7ff">
          MAGNETIC FIELD
        </Card>
        <Motes t={t} n={26} c="#ffffff" o={0.55} r={3.5} />
      </g>
    );
  }
  if (t < dr) {
    // a sawn tree trunk: its rings
    const v = fly(t, [[lk, 700, 760, 1.15], [tr, 660, 820, 1.4], [dr, 640, 840, 1.55]]);
    return (
      <g>
        <Paint />
        <Place id="orchard" v={v} d={1}>
          <Stump x={640} y={860} r={210} tilt={0.42} blue={pr(t, tr - 0.2, dr)} />
          <g opacity={pr(t, tr - 0.2, dr - 0.2)}>
            <Wire d="M640 860V520" w={14} on={1} flow={-t * 140} />
          </g>
        </Place>
        <Card t={t} a={wd(8, 'tree')} x={520} y={240} s={50} c="#fff3c4">
          RINGS OF A TREE
        </Card>
        <Motes t={t} n={26} c="#ffffff" o={0.55} r={3.5} />
        <Flash t={t} a={lk} d={0.2} />
      </g>
    );
  }
  // straight down on the rings: the field lines, and compasses that follow them
  const v = fly(t, [[dr, 960, 540, 1.0], [rg + 0.6, 960, 540, 1.08], [LE(8) + 0.8, 960, 540, 1.1]]);
  const go = pr(t, wd(8, 'needle') - 0.2, rg + 0.6, eio);
  const comp = (g0: number, r: number, i: number) => {
    const g = g0 - (i === 0 ? go * 60 : 0),
      x = 960 + Math.cos((g * Math.PI) / 180) * r,
      y = 540 + Math.sin((g * Math.PI) / 180) * r;
    return <Compass key={i} t={t} x={x} y={y} r={54} a={g} glint={0.5} seed={i} ring={false} mood={i === 0 ? 'happy' : 'calm'} />;
  };
  return (
    <g>
      <Paint />
      <Place id="orchard" v={{cx: 700, cy: 980, z: 1.6}} d={1} />
      <Layer v={v}>
        <Stump x={960} y={540} r={440} tilt={0.92} blue={1} />
        <Rings t={t} x={960} y={540} n={4} r0={110} gap={110} tilt={0.92} arrows={pr(t, fl - 0.2, fl + 0.3, back)} w={10} fade={0.1} />
        {/* the wire, end-on: the current comes up out of the trunk, towards us */}
        <circle cx={960} cy={540} r={40} fill="url(#pCopper)" stroke={INKY} strokeWidth={5} />
        <circle cx={960} cy={540} r={12} fill="#fff6c8" />
        <Glow x={960} y={540} r={90} c="#ffe08a" o={0.7} />
        {t > wd(8, 'needle') - 0.6 && [comp(0, 330, 0), comp(120, 330, 1), comp(240, 330, 2)].map((c, i) => <g key={i} opacity={pr(t, wd(8, 'needle') - 0.6 + i * 0.15, wd(8, 'needle') - 0.3 + i * 0.15)}>{c}</g>)}
      </Layer>
      <Card t={t} a={fl} x={1560} y={140} s={52} c="#dbe7ff">
        FIELD LINES
      </Card>
      <Card t={t} a={dr + 0.4} b={fl - 0.1} x={1560} y={140} s={44} c="#ffe8c4">
        CURRENT TOWARDS US
      </Card>
      <Flash t={t} a={dr} d={0.2} />
    </g>
  );
};

/* ================= 9  Which way round? ... the right-hand thumb rule ... like a secret handshake. ================= */
const AX = 1240,
  AY = 1190,
  AH = 900;
const S9: React.FC<T> = ({t}) => {
  const gr = wd(9, 'Grip'),
    th = wd(9, 'thumb'),
    fi = wd(9, 'fingers'),
    rule = wd(9, 'righthand'),
    st = wd(9, 'Students') - 0.15,
    hs = wd(9, 'handshake');
  const [fx0, fy] = at('anaya_thumb', AX, AY, AH, 96, 356),
    fx = fx0 - 22;
  if (t < st) {
    const v = fly(t, [[L(9) - 0.3, 420, 720, 1.35], [gr - 0.3, 1000, 640, 1.12], [th, 1050, 560, 1.22], [fi + 0.6, 1060, 560, 1.28], [rule, 1080, 540, 1.2], [st, 1100, 540, 1.22]]);
    const rod = pr(t, gr - 0.1, gr + 0.4, back);
    return (
      <g>
        <Paint />
        <Place id="exam" v={v} d={1}>
          <Shade x={AX} y={AY - 4} w={240} />
          <Rings t={t} x={fx} y={fy + 6} n={1} r0={120} tilt={0.3} grow={pr(t, fi - 0.2, fi + 0.4)} arrows={1.4} w={11} />
          <g opacity={rod}>
            <Wire d={`M${fx} ${fy + 330}V${fy - 320 * rod}`} w={16} on={1} flow={-t * 180} />
          </g>
          <Act t={t} id="anaya_thumb" x={AX} y={AY} gh={AH} mood={t > rule ? 'happy2' : 'calm'} lx={-0.8} ly={-0.2} seed={1} />
          {/* the front of the ring passes over the fist */}
          {t > fi - 0.2 && (
            <g clipPath="url(#front9)">
              <clipPath id="front9">
                <rect x={fx - 400} y={fy + 6} width={800} height={200} />
              </clipPath>
              <Rings t={t} x={fx} y={fy + 6} n={1} r0={120} tilt={0.3} grow={pr(t, fi - 0.2, fi + 0.4)} arrows={1.4} w={11} />
            </g>
          )}
          <Dart a={[fx + 40, fy - 120]} b={[fx + 40, fy - 300]} p={pr(t, th, th + 0.4)} c={CURRENT} w={14} />
        </Place>
        <Card t={t} a={wd(9, 'current') - 0.1} b={rule - 0.1} x={inX(proj(held(v), fx - 230, fy - 230)[0])} y={proj(held(v), fx - 230, fy - 230)[1]} s={44} c="#ffe8c4">
          CURRENT
        </Card>
        <Card t={t} a={wd(9, 'field')} b={rule - 0.1} x={inX(proj(held(v), fx - 260, fy + 120)[0])} y={proj(held(v), fx - 260, fy + 120)[1]} s={44} c="#dbe7ff">
          FIELD
        </Card>
        <Card t={t} a={rule} b={st} x={470} y={180} s={52} c="#ffd23a" r={-3}>
          RIGHT-HAND THUMB RULE
        </Card>
        <Motes t={t} n={22} c="#ffffff" o={0.5} r={3.5} />
      </g>
    );
  }
  // the whole hall: on every desk, the same little sign, one after another
  const v = fly(t, [[st, 960, 700, 1.05], [hs + 0.5, 960, 720, 1.14], [LE(9) + 0.8, 960, 720, 1.16]]);
  const DESKS: [number, number][] = [[230, 905], [560, 905], [960, 905], [1560, 905], [1840, 905], [300, 858], [800, 862], [1300, 862], [1640, 862]];
  return (
    <g>
      <Paint />
      <Place id="exam" v={v} d={1}>
        {DESKS.map(([x, y], i) => {
          const q = popIn(t, wd(9, 'silently') + i * 0.13),
            s = y > 880 ? 1.9 : 1.3;
          return (
            <g key={i}>
              <g transform={`translate(${x} ${y - 4}) scale(${s}) rotate(${-8 + rnd(i) * 16})`} opacity={cl(q * 2)}>
                <path d="M-70 -14L60 -20L74 14L-60 20Z" fill="#fffaf0" stroke={INKY} strokeWidth={3} />
              </g>
              {/* on every answer sheet, the same little drawing: a wire, its ring and the current */}
              <g transform={`translate(${x} ${y - 6 - q * 4}) scale(${s * q})`}>
                <ellipse rx={30} ry={9} fill="none" stroke={FIELD} strokeWidth={4} />
                <path d="M0 18V-34" stroke={CURRENT} strokeWidth={6} strokeLinecap="round" />
                <path d="M-8 -26L0 -38L8 -26" stroke={CURRENT} strokeWidth={5} fill="none" strokeLinecap="round" />
                <path d="M22 6L32 8L26 0" stroke={FIELD} strokeWidth={4} fill="none" />
              </g>
            </g>
          );
        })}
        <Act t={t} id="anaya_thumb" x={1120} y={1250} gh={760} mood="sly" lx={0.7} seed={1} />
      </Place>
      <Pop t={t} a={hs} x={960} y={160} s={80} c="#ffffff" r={-2}>
        shh!
      </Pop>
      <Motes t={t} n={22} c="#ffffff" o={0.5} r={3.5} />
      <Flash t={t} a={st} d={0.2} />
    </g>
  );
};

/* the card on the bench with the wire through it (as in the chapter's activity), seen from the front */
const CardRig: React.FC<{t: number; x: number; y: number; k: number; amp: number; children?: any}> = ({t, x, y, k, amp, children}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse cx={20} cy={210} rx={600} ry={40} fill="#3a1606" opacity={0.25} />
    <path d="M-580 120L-410 -210H410L580 120Z" fill="#fffaf0" stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-580 120V140H580V120Z" fill="#e8dcc0" stroke={INKY} strokeWidth={4} />
    {[-1, 1].map((d) => (
      <rect key={d} x={d * 480 - 8} y={140} width={16} height={70} fill="url(#pBrass)" stroke={INKY} strokeWidth={3} />
    ))}
    <rect x={-40} y={196} width={80} height={24} rx={6} fill="url(#pBrass)" stroke={INKY} strokeWidth={3} />
    <Wire d="M0 200V-60" w={16} on={amp} flow={-t * 160} />
    <Rings t={t} x={0} y={-40} n={5} r0={70} gap={70 + amp * 10} tilt={0.36} arrows={1} w={4 + amp * 7} fade={0.19 - amp * 0.04} o={0.4 + amp * 0.6} />
    <Wire d="M0 -40V-420" w={16} on={amp} flow={-t * 160} />
    {children}
  </g>
);

/* ================= 10  More current, stronger field ... One more yawn, and it could have been missed. ================= */
const S10: React.FC<T> = ({t}) => {
  const mo = wd(10, 'More'),
    fu = wd(10, 'Further'),
    ru = wd(10, 'rumour'),
    lec = wd(10, 'In') - 0.15,
    sm = wd(10, 'small'),
    yw = wd(10, 'yawn'),
    mi = wd(10, 'missed');
  if (t < lec) {
    const v = fly(t, [[L(10) - 0.3, 960, 560, 1.0], [fu, 960, 580, 1.05], [ru, 1000, 600, 1.12], [lec, 1000, 600, 1.14]]);
    const amp = 0.35 + 0.65 * pr(t, mo, wd(10, 'field') + 0.2);
    // three compasses in front of the wire: the near one turns most
    // they sit along a line 45 degrees round from the wire (towards us and to the right), where the field points 45 degrees east of north;
    // the Earth's field pulls them back towards north, more so the further they are
    const ds = [170, 320, 470],
      ang = [40, 27, 14];
    return (
      <g>
        <Paint />
        <Place id="lab" v={{cx: 900 + (v.cx - 960) * 0.3, cy: 640, z: 1.3}} d={1} />
        <rect width={1920} height={1080} fill="#fff6e0" opacity={0.25} />
        <Layer v={v}>
          <CardRig t={t} x={960} y={640} k={1} amp={amp}>
            {ds.map((d, i) => (
              <Compass key={i} t={t} x={d * 0.707} y={-40 + d * 0.707 * 0.36} r={50} a={swing(t, mo + 0.3, ang[i] * 0.5, ang[i], 0.9)} tilt={0.42} glint={0.5} seed={i} mood={i === 0 ? 'shock' : 'calm'} />
            ))}
          </CardRig>
          {/* the jars on the right: more of them glow for more current */}
          {[...Array(6)].map((_, i) => (
            <Jar key={i} t={t} x={1330 + i * 74} y={960} s={0.72} on={i < 2 + amp * 4 ? 1 : 0} seed={i} />
          ))}
        </Layer>
        <Card t={t} a={mo} b={fu - 0.1} x={500} y={200} s={52} c="#ffe8c4">
          MORE CURRENT
        </Card>
        <Card t={t} a={wd(10, 'stronger')} b={fu - 0.1} x={1420} y={200} s={52} c="#dbe7ff">
          STRONGER FIELD
        </Card>
        <Card t={t} a={fu} b={lec} x={500} y={200} s={52} c="#fff3c4">
          FURTHER AWAY
        </Card>
        <Card t={t} a={wd(10, 'weaker')} b={lec} x={1420} y={200} s={52} c="#dbe7ff">
          WEAKER FIELD
        </Card>
        {/* a rumour: each whisper smaller than the last */}
        {[0, 1, 2].map((i) =>
          t > ru + i * 0.2 ? (
            <Txt key={i} x={1180 + i * 170} y={480 - i * 40} s={64 - i * 16} c={NAVY} o={pr(t, ru + i * 0.2, ru + i * 0.2 + 0.3)}>
              psst
            </Txt>
          ) : null,
        )}
        <Motes t={t} n={22} c="#ffffff" o={0.5} r={3.5} />
      </g>
    );
  }
  // back in the lecture: a small battery, a small twitch, and Henrik's enormous yawn
  const v = fly(t, [[lec, 1080, 860, 1.4], [sm + 0.4, 1060, 880, 1.45], [yw - 0.6, 1150, 700, 1.15], [yw + 0.3, 1160, 640, 1.3], [LE(10) + 0.8, 1170, 630, 1.34]]);
  const a = needle(t, 0, [[wd(10, 'twitch') - 0.1, -6]], 0.7);
  const hy = pr(t, yw - 0.5, yw - 0.1, back),
    blow = pr(t, yw, yw + 0.4) * (1 - pr(t, mi, mi + 0.8));
  return (
    <g>
      <Paint />
      <Place id="lecture" v={v} d={1}>
        <Candles t={t} blow={blow} />
        <Behind id="b10h" y={838}>
          <Act t={t} id="henrik_yawn" x={1150} y={mix(1500, 1250, hy)} gh={600} shut={1} seed={2} a={sn(t, 1.2) * 2} />
        </Behind>
        <LectureKit t={t} bat={1} wire={1} low={1} on={1} flow={t * 120} a={a} />
        <Card t={t} a={wd(10, 'battery')} b={yw - 0.4} x={1350} y={720} s={40}>
          SMALL
        </Card>
        {blow > 0 &&
          [0, 1, 2, 3].map((i) => {
            const q = (t * 1.6 + i / 4) % 1;
            return <path key={i} d={`M${1080 - q * 800} ${540 + i * 50}q-60 -20 -120 0`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={blow * Math.sin(q * Math.PI)} />;
          })}
      </Place>
      <Pop t={t} a={yw} b={mi} x={760} y={260} s={110} c="#ffffff" r={-6}>
        YAAAWN
      </Pop>
      <Ask t={t} a={mi} x={760} y={560} s={0.7} />
      <Sun t={t} />
      <Motes t={t} n={30} c="#ffe6a0" o={0.6} r={3.5} />
      <Flash t={t} a={lec} d={0.2} />
    </g>
  );
};

/* ================= 11  four pages in Latin, sent all over Europe ... Paris ... nothing else. ================= */
const S11: React.FC<T> = ({t}) => {
  const pg = wd(11, 'pages'),
    la = wd(11, 'Latin'),
    se = wd(11, 'sent'),
    wi = wd(11, 'Within') - 0.15,
    rp = wd(11, 'repeating'),
    tk = wd(11, 'talk');
  if (t < wi) {
    const v = fly(t, [[L(11) - 0.3, 1140, 420, 1.3], [la, 1120, 440, 1.2], [se + 0.3, 1000, 540, 1.0], [wi, 980, 560, 1.02]]);
    const C: [number, number] = [1180, 380];
    const P = (n: string): [number, number] => {
      const [x, y] = cxy(n);
      return [C[0] + x, C[1] + y];
    };
    const dest = ['Paris', 'London', 'Geneva', 'Berlin', 'Stockholm', 'Edinburgh'];
    return (
      <g>
        <Paint />
        <Place id="lab" v={{cx: 900, cy: 860, z: 1.5}} d={1} />
        <Layer v={v}>
          {/* the parchment on the desk */}
          <g transform="rotate(-1.5 990 560)">
            <rect x={430} y={70} width={1120} height={960} rx={18} fill="#3a1606" opacity={0.22} transform="translate(14 16)" />
            <rect x={430} y={70} width={1120} height={960} rx={18} fill="url(#pParch)" stroke={INKY} strokeWidth={5} />
            {[...Array(9)].map((_, i) => (
              <path key={i} d={`M${470 + i * 128} 100V1000`} stroke="#c9ad74" strokeWidth={2} opacity={0.5} />
            ))}
            {[...Array(7)].map((_, i) => (
              <path key={i} d={`M460 ${130 + i * 140}H1520`} stroke="#c9ad74" strokeWidth={2} opacity={0.5} />
            ))}
            <Txt x={990} y={1008} s={30} c="#8a6a3a">
              cities in their true places · no coastlines drawn
            </Txt>
            {dest.map((n, i) => {
              const [x, y] = P(n),
                q = pr(t, se + i * 0.12, se + i * 0.12 + 1.1, eio);
              return (
                <g key={n}>
                  <path d={`M${C[0]} ${C[1]}L${x} ${y}`} stroke="#b0503a" strokeWidth={5} strokeDasharray="6 14" strokeLinecap="round" pathLength={1000} strokeDashoffset={0} opacity={q > 0 ? 0.8 : 0} style={{strokeDasharray: `${q * 1000} 1000`}} />
                  <circle cx={x} cy={y} r={14} fill="#b0503a" stroke={INKY} strokeWidth={3} />
                  <Txt x={x} y={y + (n === 'Stockholm' || n === 'Edinburgh' || n === 'Geneva' ? -28 : 58)} s={n === 'Paris' ? 50 : 40} c={n === 'Paris' ? '#c62828' : '#5a3e24'}>
                    {n}
                  </Txt>
                  {q > 0 && q < 1 && <PaperBird t={t} x={mix(C[0], x, q)} y={mix(C[1], y, q) - Math.sin(q * Math.PI) * 60} s={0.55} f={1} a={(Math.atan2(y - C[1], x - C[0]) * 180) / Math.PI} seed={i} />}
                </g>
              );
            })}
            <circle cx={C[0]} cy={C[1]} r={22} fill="#c62828" stroke={INKY} strokeWidth={4} />
            <Txt x={C[0] + 30} y={C[1] + 64} s={46} c={NAVY}>
              Copenhagen
            </Txt>
            {/* four pages fold into birds */}
            {[0, 1, 2, 3].map((i) => {
              const f = pr(t, la + i * 0.12, se, eio);
              return t < se + 0.1 ? <PaperBird key={i} t={t} x={C[0] - 230 + i * 150} y={C[1] - 130 + (i % 2) * 30} s={0.8 * popIn(t, pg - 0.1 + i * 0.1)} f={f} a={-6 + i * 4} seed={i} /> : null;
            })}
          </g>
        </Layer>
        <Card t={t} a={pg} b={wi} x={640} y={110} s={46} c="#fff8e6" r={-3}>
          4 PAGES · LATIN
        </Card>
        <Motes t={t} n={22} c="#ffffff" o={0.5} r={3.5} />
      </g>
    );
  }
  // Paris: compasses on every table, all turning at once
  const v = fly(t, [[wi, 700, 760, 1.3], [rp - 0.2, 960, 780, 1.22], [tk, 1200, 720, 1.15], [LE(11) + 0.8, 1240, 700, 1.18]]);
  const turn = needle(t, 0, [[rp, -60]], 1.0);
  const ROWS: [number, number, number][] = [];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5 - r; i++) ROWS.push([300 + i * [380, 420, 460][r] + r * 160, [1030, 950, 895][r], [1.7, 1.25, 0.95][r]]);
  return (
    <g>
      <Paint />
      <Place id="paris" v={v} d={1}>
        {[...ROWS].reverse().map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M-110 0L-90 -30H90L110 0Z" fill="url(#pWood)" stroke={INKY} strokeWidth={3} />
            <Compass t={t} x={0} y={-24} r={50} a={turn + sn(t, 0.2, i * 0.13) * (t > rp ? 2 : 0)} tilt={0.42} turn={90} seed={i * 0.7} glint={0.5} mood={t > rp && t < rp + 1.2 ? 'shock' : 'calm'} />
            <Wire d="M-90 -60H90" w={5} on={1} flow={t * 100} />
            {[-90, 90].map((q) => (
              <rect key={q} x={q - 3} y={-60} width={6} height={36} fill="url(#pBrass)" stroke={INKY} strokeWidth={1.5} />
            ))}
          </g>
        ))}
        {/* everybody talks about it */}
        {[[520, 560], [880, 500], [1300, 540], [1620, 600], [1100, 620]].map(([x, y], i) => (
          <g key={i} opacity={popIn(t, tk + i * 0.15)} transform={`translate(${x} ${y + sn(t, 1.1, i * 0.3) * 6})`}>
            <path d="M-70 -50H70Q90 -50 90 -30V20Q90 40 70 40H-10L-40 70L-34 40H-70Q-90 40 -90 20V-30Q-90 -50 -70 -50Z" fill="#fffaf0" stroke={NAVY} strokeWidth={5} />
            <g transform="translate(-30 -5) scale(.26)">
              <Compass t={t} x={0} y={0} r={110} a={-60} glint={0} face={false} ring={false} />
            </g>
            <Txt x={42} y={14} s={56} c="#e5484d">
              !
            </Txt>
          </g>
        ))}
        {t > wi && t < wi + 1.6 && <PaperBird t={t} x={mix(-100, 980, pr(t, wi, wi + 1.4, eo))} y={mix(300, 700, pr(t, wi, wi + 1.4, eo))} s={1.1} f={1} a={20} />}
      </Place>
      <Card t={t} a={wi + 0.3} b={tk} x={960} y={150} s={50} c="#fff8e6">
        PARIS, 1820
      </Card>
      <Motes t={t} n={34} c="#fff1c0" o={0.65} r={3.5} />
      <Flash t={t} a={wi} d={0.2} />
    </g>
  );
};

/* ================= 12  wound the wire into a long coil, called a solenoid ... an electromagnet. ================= */
const S12: React.FC<T> = ({t}) => {
  const wo = wd(12, 'wound'),
    sol = wd(12, 'solenoid'),
    add = wd(12, 'add'),
    bar = wd(12, 'bar'),
    no = wd(12, 'north'),
    so = wd(12, 'south'),
    put = wd(12, 'Put') - 0.15,
    ir = wd(12, 'iron'),
    em = wd(12, 'electromagnet');
  const CX = 900,
    CY = 760;
  const wound = pr(t, wo - 0.2, wd(12, 'coil') + 0.4, lin);
  const on = t > wd(12, 'The') ? 1 : 0;
  if (t < put) {
    const v = fly(t, [[L(12) - 0.3, 900, 700, 1.2], [sol, 900, 720, 1.35], [add, 900, 720, 1.3], [bar, 900, 700, 1.15], [put, 900, 700, 1.12]]);
    return (
      <g>
        <Paint />
        <Place id="lab" v={v} d={1}>
          {/* filings scattered on a white card on the bench */}
          <path d="M260 905L380 690H1420L1540 905Z" fill="#fffaf0" stroke={INKY} strokeWidth={4} opacity={0.92} />
          <BarField t={t} x={CX} y={CY + 20} len={560} h={140} p={pr(t, wd(12, 'behaves') - 0.3, bar)} o={0.9 * (1 - pr(t, bar, bar + 0.6))} filings />
          <Wire d={`M200 ${CY + 100}H${CX - 280}`} w={12} on={on} flow={t * 140} />
          <Wire d={`M${CX + 280} ${CY + 100}H1600`} w={12} on={on} flow={t * 140} />
          {/* the straight wire before it is wound */}
          {wound < 1 && <Wire d={`M${CX - 280 + 560 * wound} ${CY + 100}H${CX + 280}`} w={12} on={0} />}
          <Coil t={t} x={CX} y={CY} len={560} turns={10} r={100} wound={wound} on={on} flow={t * 140} />
          {/* each turn has its own little rings, and they add up */}
          {t > add - 1 &&
            [...Array(10)].map((_, i) => (
              <g key={i} opacity={(1 - pr(t, add, add + 0.8)) * pr(t, add - 1, add - 0.6)}>
                <ellipse cx={CX - 252 + i * 56} cy={CY - 100} rx={14} ry={36} fill="none" stroke={FIELD} strokeWidth={5} />
              </g>
            ))}
          <BarField t={t} x={CX} y={CY} len={560} h={140} p={pr(t, add, bar, lin)} o={1} />
          <g opacity={0.5 * pr(t, bar - 0.2, bar + 0.4)}>
            <Bar x={CX} y={CY} w={600} />
          </g>
        </Place>
        <Card t={t} a={sol} b={add + 0.4} x={600} y={260} s={56} c="#fff3c4">
          SOLENOID
        </Card>
        <Card t={t} a={no} x={proj(held(v), CX + 400, CY)[0]} y={proj(held(v), CX + 400, CY)[1]} s={60} c="#e5484d" fg="#ffffff">
          N
        </Card>
        <Card t={t} a={so} x={proj(held(v), CX - 400, CY)[0]} y={proj(held(v), CX - 400, CY)[1]} s={60} c="#3f6fd8" fg="#ffffff">
          S
        </Card>
        <Card t={t} a={bar} b={put} x={1400} y={260} s={50} c="#dbe7ff">
          LIKE A BAR MAGNET
        </Card>
        <Motes t={t} n={26} c="#ffffff" o={0.55} r={3.5} />
      </g>
    );
  }
  const v = fly(t, [[put, 960, 700, 1.2], [em - 0.3, 900, 720, 1.25], [em + 0.3, 760, 660, 1.08], [LE(12) + 0.8, 760, 650, 1.1]]);
  const rod = pr(t, ir - 0.3, wd(12, 'inside') + 0.2, eo);
  const jump = pr(t, em, em + 0.35, back);
  const ox = mix(330, 350, jump);
  return (
    <g>
      <Paint />
      <Place id="lab" v={knock(v, t, em + 0.2, 8)} d={1}>
        <Behind id="b12" y={860}>
          <Act t={t} id="oersted_joy" x={ox} y={1260 - Math.abs(Math.sin((t - em) * 5)) * 40 * (t > em ? 1 : 0)} gh={760} mood={t > em ? 'laugh' : 'happy2'} lx={0.8} />
        </Behind>
        <path d="M260 905L380 690H1420L1540 905Z" fill="#fffaf0" stroke={INKY} strokeWidth={4} opacity={0.92} />
        <Wire d={`M200 ${CY + 100}H${CX - 280}`} w={12} on={1} flow={t * 140} />
        <Wire d={`M${CX + 280} ${CY + 100}H1600`} w={12} on={1} flow={t * 140} />
        <BarField t={t} x={CX} y={CY} len={560} h={140} o={1 - pr(t, em, em + 0.6) * 0.5} />
        {/* the soft iron rod slides in */}
        <g transform={`translate(${mix(-700, 0, rod)} 0)`}>
          <rect x={CX - 330} y={CY - 34} width={660} height={68} rx={20} fill="url(#pIron)" stroke={INKY} strokeWidth={4} />
          <rect x={CX - 320} y={CY - 28} width={640} height={10} rx={5} fill="#fff" opacity={0.5} />
        </g>
        <Coil t={t} x={CX} y={CY} len={560} turns={10} r={100} on={1} flow={t * 140} />
        {/* paper clips leap to the end of the rod */}
        {[...Array(9)].map((_, i) => {
          const sx = 1270 + (i % 3) * 50,
            sy = 880 - Math.floor(i / 3) * 4,
            ex = CX + 345 + (i % 3) * 12,
            ey = CY - 40 + Math.floor(i / 3) * 34 + (i % 3) * 8,
            q = pr(t, em + i * 0.04, em + 0.3 + i * 0.04, ei);
          return <Clip key={i} x={mix(sx, ex, q)} y={mix(sy, ey, q) - Math.sin(q * Math.PI) * 80} s={2} a={mix(10 + i * 30, 90 + i * 7, q)} c={['#c8d2da', '#ff8fa3', '#8fdcf5'][i % 3]} />;
        })}
        <Glow x={CX + 360} y={CY} r={160} c="#bfe0ff" o={jump * 0.6} />
      </Place>
      <Card t={t} a={ir} b={em - 0.1} x={600} y={250} s={50} c="#e9eef2">
        SOFT IRON
      </Card>
      <Pop t={t} a={em} x={1250} y={230} s={92} c="#ffd23a" r={-3}>
        ELECTROMAGNET
      </Pop>
      <Motes t={t} n={26} c="#ffffff" o={0.55} r={3.5} />
    </g>
  );
};

/* ================= 13  it hides in everything that hums ... the oersted, after the man who did not ignore a twitch. ================= */
const S13: React.FC<T> = ({t}) => {
  const hu = wd(13, 'hums'),
    mo = wd(13, 'Motors'),
    lo = wd(13, 'Loudspeakers'),
    db = wd(13, 'Doorbells'),
    an = wd(13, 'unit') - 0.1,
    oe = wd(13, 'oersted'),
    ig = wd(13, 'ignore');
  if (t < an) {
    const v = fly(t, [[L(13) - 0.3, 960, 600, 1.05], [mo - 0.2, 1350, 640, 1.2], [lo - 0.1, 1250, 660, 1.22], [db - 0.2, 620, 600, 1.12], [an, 640, 600, 1.15]]);
    const turned = t > db;
    return (
      <g>
        <Paint />
        <Place id="home" v={v} d={1}>
          <DoorBell t={t} x={225} y={430} s={0.7} ring={pr(t, db, db + 0.15) * (1 - pr(t, db + 1, db + 1.4))} xray={pr(t, db + 0.2, db + 0.5)} />
          <Shade x={1080} y={1046} w={200} />
          {turned ? (
            <Act t={t} id="anaya_turn" x={1080} y={1050} gh={800} mood="shock" lx={-0.6} seed={2} />
          ) : (
            <Act t={t} id="anaya_thumb" x={1080} y={1050} gh={800} mood="happy2" lx={0.7} seed={2} a={sn(t, 0.7) * 2} />
          )}
          <Speaker t={t} x={1440} y={1010} s={0.9} on={t > lo ? 1 : 0.3} xray={pr(t, lo + 0.1, lo + 0.4)} />
          <Fan t={t} x={1720} y={1030} s={0.9} spin={t > mo ? (t - mo) * 900 : 0} xray={pr(t, mo + 0.1, mo + 0.4)} />
          {/* the hum */}
          {[0, 1, 2].map((i) => {
            const q = (t * 0.8 + i / 3) % 1;
            return <path key={i} d={`M${600 + q * 900} ${200 + i * 30}q30 -20 60 0t60 0t60 0`} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={pr(t, hu - 0.4, hu) * Math.sin(q * Math.PI) * 0.8} />;
          })}
        </Place>
        <Card t={t} a={mo} b={lo + 0.4} x={inX(proj(held(v), 1720, 600)[0])} y={proj(held(v), 1720, 600)[1]} s={42}>
          MOTOR
        </Card>
        <Card t={t} a={lo} b={db - 0.3} x={inX(proj(held(v), 1440, 640)[0])} y={proj(held(v), 1440, 640)[1]} s={42}>
          LOUDSPEAKER
        </Card>
        <Card t={t} a={db} b={an} x={inX(proj(held(v), 225, 290)[0])} y={proj(held(v), 225, 290)[1]} s={42}>
          DOORBELL
        </Card>
        <Motes t={t} n={26} c="#fff4d6" o={0.6} r={3.5} />
      </g>
    );
  }
  // a portrait on the wall, and a brass plate with his name on it
  const v = fly(t, [[an, 600, 560, 1.25], [oe, 520, 470, 1.4], [LE(13) + 0.8, 520, 480, 1.45]]);
  const plate = pr(t, oe - 0.2, oe + 0.4, back);
  const tw = needle(t, 0, [[ig + 0.2, -8], [ig + 0.9, 0]], 0.5);
  return (
    <g>
      <Paint />
      <Place id="home" v={v} d={1}>
        {/* the frame covers the painting that hangs there */}
        <g>
          <rect x={290} y={180} width={300} height={360} rx={8} fill="url(#pBrass)" stroke={INKY} strokeWidth={6} />
          <rect x={312} y={202} width={256} height={316} fill="#f3e2c0" stroke={INKY} strokeWidth={3} />
          <clipPath id="por">
            <rect x={312} y={202} width={256} height={316} />
          </clipPath>
          <g clipPath="url(#por)">
            <rect x={312} y={202} width={256} height={316} fill="#7a2e3a" opacity={0.25} />
            <Act t={t} id="oersted_think" x={440} y={1070} gh={850} mood={t > ig ? 'happy2' : 'calm'} lx={0.5} />
          </g>
        </g>
        <g transform={`translate(440 ${590 + (1 - plate) * 30}) scale(${plate})`}>
          <rect x={-150} y={-36} width={300} height={72} rx={10} fill="url(#pBrass)" stroke={INKY} strokeWidth={4} />
          <text textAnchor="middle" y={16} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#4a2a08">
            oersted
          </text>
        </g>
        {/* the compass has come along, on a little shelf under the portrait */}
        <path d="M300 690H580L566 712H314Z" fill="url(#pWood)" stroke={INKY} strokeWidth={4} />
        <Compass t={t} x={440} y={676} r={40} a={tw} tilt={0.42} turn={90} glint={1} mood={t > ig + 1.2 ? 'happy' : 'calm'} />
        <Shade x={790} y={1070} w={180} />
        {t < ig ? (
          <Act t={t} id="anaya_turn" x={790} y={1075} gh={820} mood="calm" lx={-0.8} ly={-0.3} seed={2} />
        ) : (
          <Act t={t} id="anaya_thumb" x={790} y={1075} gh={820} mood="happy2" lx={-0.6} seed={2} />
        )}
      </Place>
      <Card t={t} a={wd(13, 'unit')} b={oe - 0.2} x={1480} y={130} s={46} c="#dbe7ff">
        UNIT OF MAGNETIC FIELD
      </Card>
      <Motes t={t} n={26} c="#fff4d6" o={0.6} r={3.5} />
      <Flash t={t} a={an} d={0.2} />
    </g>
  );
};

/* ================= 14  The compass went back to pointing north ... It recognised family. ================= */
const S14: React.FC<T> = ({t}) => {
  const no = wd(14, 'north'),
    al = wd(14, 'never') - 0.15,
    nv = wd(14, 'never'),
    fo = wd(14, 'followed'),
    hi = wd(14, 'hiding'),
    rec = wd(14, 'recognised'),
    fam = wd(14, 'family'),
    end = LE(14) + 0.6;
  const a = needle(t, -40, [[no - 0.3, 0], [rec, -62]], 1.6);
  const happy = t > fam ? Math.sin((t - fam) * 9) * 6 * Math.exp(-(t - fam) * 1.5) : 0;
  if (t < al) {
    const v = fly(t, [[L(14) - 0.3, 960, 700, 1.15], [no, 960, 820, 1.4], [al, 960, 880, 1.55]]);
    return (
      <g>
        <Paint />
        <Place id="lecture" v={v} d={1}>
          <Candles t={t} />
          <Compass t={t} x={960} y={985} r={76} a={a} tilt={0.42} turn={90} mood={t > no ? 'smug' : 'calm'} glint={1} />
          <Sparks t={t} n={t > wd(14, 'loyal') ? 10 : 0} x={880} y={890} w={160} h={80} c="#fff3b0" />
        </Place>
        <Sun t={t} />
        <Motes t={t} n={34} c="#ffe6a0" o={0.65} r={3.5} />
        <Card t={t} a={wd(14, 'loyal')} b={al} x={960} y={250} s={52} c="#fff3c4">
          LOYAL AS EVER
        </Card>
      </g>
    );
  }
  // close: the wire overhead glows, its rings appear, and the needle turns to them
  const v = fly(t, [[al, 960, 600, 1.0], [hi, 960, 560, 1.06], [rec, 960, 560, 1.1], [end, 960, 560, 1.12], [end + 2.2, 960, 600, 1.02], [end + 7, 980, 600, 1.04]]);
  const glow = pr(t, hi - 0.2, hi + 0.5);
  const books = pr(t, fam, fam + 0.8, back);
  const recap = end + 1.2;
  return (
    <g>
      <Paint />
      <Place id="lecture" v={{cx: 960, cy: 880, z: 1.45}} d={1}>
        <Candles t={t} />
      </Place>
      <rect width={1920} height={1080} fill="#fff1d6" opacity={0.1} />
      <Layer v={v}>
        <g transform={`translate(${-pr(t, end, end + 2, eio) * 250} 0)`}>
          {/* the wire above, end to end across the screen, and its rings */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${620 + i * 230} 330)`}>
              <g transform="rotate(90)">
                <Rings t={t} x={0} y={0} n={1} r0={110} tilt={0.32} grow={pr(t, hi + i * 0.15, hi + 0.5 + i * 0.15)} arrows={1.1} w={9} o={glow} />
              </g>
            </g>
          ))}
          <Wire d="M-200 330H2200" w={20} on={glow} flow={t * 200} />
          {/* the Earth's magnetism it always followed: faint lines running north across the table */}
          {t > fo - 0.3 && t < hi + 0.4 &&
            [540, 905].map((y, i) => (
              <g key={i} opacity={pr(t, fo - 0.3, fo + 0.3) * (1 - pr(t, hi - 0.2, hi + 0.4))}>
                <path d={`M80 ${y}H1840`} stroke={FIELD} strokeWidth={10} strokeDasharray="30 24" strokeDashoffset={-t * 120} strokeLinecap="round" />
                {[0, 1, 2].map((k) => {
                  const x = 200 + (((t * 120 + k * 600) % 1800) + 1800) % 1800;
                  return <path key={k} d={`M${x} ${y - 20}L${x + 34} ${y}L${x} ${y + 20}`} stroke={FIELD} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
                })}
              </g>
            ))}
          <Compass t={t} x={960} y={720} r={320} a={a + happy + (t > nv ? 8 * Math.sin((t - nv) * 16) * Math.exp(-(t - nv) * 2.4) : 0)} tilt={0.42} turn={90} mood={t > fam ? 'happy' : 'calm'} glint={1} seed={4} shy={t > rec && t < fam ? 0.3 : 0} />
          {t > fam && <Book t={t} x={460} y={mix(1300, 900, books)} s={1.4} kind="el" mood="happy" seed={1} />}
          {t > fam && <Book t={t} x={620} y={mix(1300, 905, books)} s={1.4} kind="mag" mood="happy" seed={2} flip />}
          {t > fam + 0.4 && <path d={`M520 ${760 - Math.abs(sn(t, 1)) * 6}q20 -30 40 0q20 -30 40 0q-20 40 -40 50q-20 -10 -40 -50Z`} fill="#ff5c8a" stroke="#8a1a3a" strokeWidth={3} opacity={pr(t, fam + 0.4, fam + 0.8)} />}
        </g>
      </Layer>
      <Pop t={t} a={fam} b={end + 1} x={960} y={150} s={100} c="#ff9fb0" r={-3}>
        FAMILY
      </Pop>
      {/* what to remember, on a card beside the compass */}
      {t > recap && (
        <g opacity={pr(t, recap, recap + 0.5)} transform={`translate(${(1 - pr(t, recap, recap + 0.6, eo)) * 60} 0)`}>
          <rect x={1100} y={150} width={760} height={760} rx={30} fill="#3a1606" opacity={0.2} transform="translate(12 14)" />
          <rect x={1100} y={150} width={760} height={760} rx={30} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
          <rect x={1100} y={150} width={760} height={110} rx={30} fill="#ffd23a" stroke={NAVY} strokeWidth={6} />
          <rect x={1103} y={220} width={754} height={37} fill="#ffd23a" />
          <Txt x={1480} y={226} s={60} c={NAVY}>
            REMEMBER
          </Txt>
          {[['A current makes a', 'magnetic field'], ['Field lines: rings', 'round the wire'], ['Right-hand', 'thumb rule'], ['Solenoid: acts like', 'a bar magnet']].map((r, i) => {
            const q = pr(t, recap + 0.5 + i * 0.4, recap + 0.9 + i * 0.4, eo);
            return (
              <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} ${330 + i * 150})`}>
                <circle cx={1165} cy={10} r={30} fill={[CURRENT, FIELD, '#7bd389', '#e5484d'][i]} stroke={NAVY} strokeWidth={4} />
                <Txt x={1165} y={24} s={38} c={NAVY}>
                  {String(i + 1)}
                </Txt>
                <Txt x={1222} y={0} s={44} c={NAVY} anchor="start">
                  {r[0]}
                </Txt>
                <Txt x={1222} y={54} s={44} c={NAVY} anchor="start">
                  {r[1]}
                </Txt>
              </g>
            );
          })}
        </g>
      )}
      <Motes t={t} n={34} c="#ffe6a0" o={0.65} r={3.5} />
      <Flash t={t} a={al} d={0.2} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd23a', 1000, 900]},
  {C: S2, from: ['#fff3c4', 960, 700]},
  {C: S3, k: 'cut'},
  {C: S4, from: ['#ffe9a0', 960, 600]},
  {C: S5, from: ['#fff6e0', 960, 800]},
  {C: S6, from: ['#fff3c4', 1390, 520]},
  {C: S7, from: ['#bfe6ff', 960, 540]},
  {C: S8, k: 'cut'},
  {C: S9, from: ['#dbe7ff', 960, 540]},
  {C: S10, from: ['#ffe8c4', 960, 540]},
  {C: S11, from: ['#fff3c4', 1180, 380]},
  {C: S12, from: ['#dbe7ff', 960, 600]},
  {C: S13, from: ['#ffd23a', 960, 600]},
  {C: S14, from: ['#ffb060', 960, 700]},
];
