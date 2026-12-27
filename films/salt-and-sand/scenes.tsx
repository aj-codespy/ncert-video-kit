// "Can You Get Salt Back Out of Sand?"  A heist in reverse. One scene per line of script.txt.
import React from 'react';
import {Clouds, Cross, Glow, L, LE, Motes, Pic, Place, Point, Pop, Rays, Recap, Shimmer, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Bang, Behind, Body, Bowl, Card, Clock, Cushion, Funnel, Girl, Glass, Glint, Grain, Granny, Grip, Halo, Hand, Heap, INKY, Iris, Jar, Jug, MARI, Magnet, Net, Paint, Pan, Pin, Puff, RASP, Score, Shadow, Sieve, Speck, Stove, Stream, String, Swipe, Txt, Vapour, hump, lin, lines, onScreen, poles, popIn, shot, spot, type Feel, type Kind} from './cast';

type T = {t: number};
/** the time of day in the story. It always agrees with the narrator: six at the end, ten to six in line 8 */
const hour = (t: number) =>
  kf(t, [[0, 3], [11, 3.02], [21, 3.2], [31, 3.5], [39, 3.8], [49, 4.3], [59, 4.7], [69, 5.1], [82, 5.6], [wd(8, 'ten') - 0.2, 5.8333], [92.4, 5.8334], [104.6, 5.97], [wd(10, 'six'), 6], [122, 6.08]], lin);

/* the kitchen, with hands on its painted clock and sun coming in */
const KT = 961; // the top edge of the marble counter: whoever stands behind it is cut off here
const Kitchen: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <Place id="kitchen" v={v} d={1}>
    <Clock t={t} x={60} y={80} r={96} h={hour(t)} rim={false} />
    <polygon points={`1560,60 1800,60 ${1180 + sn(t, 9) * 30},961 ${700 + sn(t, 9) * 30},961`} fill="#fff8dc" opacity={0.16 + 0.03 * sn(t, 4)} />
    {children}
  </Place>
);
const GY = 1365,
  GH = 1150; // how the girl stands behind the counter

/* 0  One elbow. That is all it took ... How do you un-mix that? */
const JARS: {kind: Kind; from: number; slot: P; to: P; spin: number}[] = [
  {kind: 'pea', from: 0, slot: [370, 470], to: [262, 1036], spin: -24},
  {kind: 'pin', from: 1, slot: [690, 420], to: [430, 1044], spin: 18},
  {kind: 'salt', from: 2, slot: [1330, 440], to: [600, 1038], spin: -16},
  {kind: 'sand', from: 3, slot: [1640, 490], to: [1420, 1040], spin: 26},
];
const S0: React.FC<T> = ({t}) => {
  const hit = wd(0, 'elbow') + 0.02,
    drop = wd(0, 'all', 2) - 0.02,
    land = wd(0, 'bowl') - 0.06,
    late = wd(0, 'bowl') + 0.42,
    clock = wd(0, 'Grandmother') - 0.18,
    six = wd(0, 'six') - 0.1,
    big = wd(0, 'How') - 0.22,
    un = wd(0, 'un-mix');
  const s = shot(t, [clock, big]);
  let v = fly(t, [[0, 900, 660, 1.5], [hit, 850, 690, 1.58], [hit + 0.8, 960, 560, 1.06], [2.9, 960, 540, 1.04], [wd(0, 'Chickpeas'), 520, 440, 1.5], [wd(0, 'pins') + 0.1, 740, 420, 1.5], [wd(0, 'salt') + 0.05, 1290, 430, 1.5], [wd(0, 'sand') + 0.15, 1470, 460, 1.5], [drop + 0.15, 1010, 560, 1.1], [land, 1010, 700, 1.2], [clock, 1010, 800, 1.5]]);
  v = knock(knock(knock(v, t, hit, 18), t, land, 30, 0.6), t, late, 7, 0.2);
  const bx = 1010,
    by = 1046,
    jig = t < land ? 0 : cl(1 - (t - land) / 0.7);
  if (s === 0) {
    const gx = mix(1130, 1000, pr(t, 0, hit, ei)) + 34 * pr(t, hit, hit + 0.5, eo);
    const oops = t > land + 0.1;
    return (
      <g>
        <Paint />
        <Kitchen t={t} v={v}>
          <Behind y={KT}>
            {oops ? (
              <Girl t={t} id="oops" x={1010} y={GY - 20 * hump(t, land + 0.1, land + 0.45)} gh={GH} mood="shock" ly={0.8} />
            ) : (
              <Girl t={t} id="elbow" x={gx} y={GY} gh={GH} a={mix(5, -3, pr(t, 0.2, hit, ei))} mood={t > hit + 0.1 ? 'shock' : 'calm'} lx={t > hit ? -0.9 : 0.6} ly={t > hit + 0.4 ? -0.8 : 0} />
            )}
          </Behind>
          <Bowl x={bx} y={by} w={420}>
            {t > land - 0.05 && <Heap t={t} w={370} h={118 * popIn(t, land - 0.05, 0.25)} kinds={['pea', 'pin', 'salt', 'sand']} feel="shock" jig={jig} />}
            {t > late - 0.3 && (
              <g>
                <Grain t={t} kind="pea" x={24} y={mix(-560, -138, pr(t, late - 0.3, late, ei)) - 34 * hump(t, late, late + 0.24)} r={30} feel="joy" rot={sn(t, 1) * 6} />
              </g>
            )}
          </Bowl>
          {JARS.map((j, i) => {
            const tw: P = [690 + (i % 2) * 7 - 3, 1036 - j.from * 117],
              up = pr(t, hit + (3 - i) * 0.02, hit + 1.15, eo),
              fall = pr(t, drop + 0.05, land + 0.1 + i * 0.05, ei),
              bounce = 40 * hump(t, land + 0.1 + i * 0.05, land + 0.42 + i * 0.05),
              fx = sn(t, 5, i * 0.3) * 14,
              fy = sn(t, 3.7, i * 0.21) * 12,
              x = mix(mix(tw[0], j.slot[0] + fx, up), j.to[0], fall),
              y = mix(mix(tw[1], j.slot[1] + fy, up) - 90 * hump(t, hit, hit + 1.2), j.to[1], fall) - bounce,
              a = mix(up * j.spin + up * (t - hit) * 6 * Math.sign(j.spin), Math.sign(j.spin) * 360, fall);
            const out = pr(t, hit + 0.35, hit + 1.6, eo),
              gone = pr(t, drop - 0.05 + i * 0.04, land + 0.02 + i * 0.02, ei),
              n = j.kind === 'pea' ? 5 : j.kind === 'pin' ? 5 : 9;
            return (
              <g key={i}>
                <Jar t={t} kind={j.kind} x={x} y={y} w={150} a={a} full={1 - out} lid={t < hit + 0.3 ? 1 : 0} />
                {t > hit + 0.3 && fall < 1 && <rect x={-62} y={-13} width={124} height={27} rx={9} fill="url(#gBrass)" {...lines} strokeWidth={5} transform={`translate(${x + 110 * out} ${y - 190 * out}) rotate(${t * 60 + i * 50})`} opacity={1 - gone} />}
                {gone < 1 && out > 0 &&
                  [...Array(n)].map((_, k) => {
                    const g = (k / n) * 6.28 + i + t * 0.16,
                      R = j.kind === 'pea' ? 118 : j.kind === 'pin' ? 122 : 88 + 60 * rnd(k + i),
                      c = (k % Math.ceil(n / 2)) - (Math.ceil(n / 2) - 1) / 2,
                      wide = j.kind === 'pea' ? 104 : j.kind === 'pin' ? 62 : 66,
                      row = Math.floor(k / Math.ceil(n / 2)),
                      px = mix(x + (c * wide + (row ? wide / 2 : 0) + (rnd(k + i * 7) - 0.5) * 30 + Math.sign(j.spin) * (30 + row * 20) + sn(t, 3.1, rnd(k * 3)) * 9) * out, bx + (k - n / 2) * 22, gone),
                      py = mix(y - 40 - (96 + row * R * 0.8 - c * c * 13 + rnd(k * 5 + i) * 34 + sn(t, 2.7, rnd(k)) * 9) * out, by - 210, gone),
                      f: Feel = 'shock';
                    return j.kind === 'pin' ? (
                      <Pin key={k} t={t} x={px} y={py + 70} h={150 * out} a={(k - 2) * 26 + sn(t, 4, rnd(k)) * 16} seed={k} feel={f} />
                    ) : (
                      <Grain key={k} t={t} kind={j.kind as 'pea'} x={px} y={py} r={(j.kind === 'pea' ? 50 : 27) * out} feel={f} seed={k + i * 9} rot={sn(t, 4, rnd(k)) * 30} look={sn(t, 2, rnd(k))} />
                    );
                  })}
              </g>
            );
          })}
          <Bang t={t} a={hit} x={760} y={640} r={190} />
          <Puff t={t} a={land} x={bx} y={by - 200} r={230} n={14} c="#fff3d0" />
        </Kitchen>
        {(['pea', 'pin', 'salt', 'sand'] as Kind[]).map((k, i) => {
          const at = [wd(0, 'Chickpeas'), wd(0, 'sewing'), wd(0, 'salt'), wd(0, 'sand')],
            j = JARS[i],
            [px, py] = onScreen(v, j.slot[0], j.slot[1]);
          return (
            <Pop key={k} t={t} a={at[i]} b={(at[i + 1] ?? drop) - 0.02} x={px} y={py + 190} s={92} c={[MARI, '#ffd3df', '#ffffff', '#ffd45e'][i]} r={i % 2 ? 3 : -3}>
              {['chickpeas', 'pins', 'salt', 'sand'][i]}
            </Pop>
          );
        })}
        <Swipe t={t} a={clock} />
      </g>
    );
  }
  if (s === 1) {
    const hv = fly(t, [[clock, 760, 540, 1.12], [six, 900, 540, 1.16], [big, 940, 540, 1.24]]);
    return (
      <g>
        <Paint />
        <Hall t={t} v={hv} gran={pr(t, wd(0, 'home') - 0.2, six)} gx={mix(1290, 1050, pr(t, wd(0, 'home') - 0.2, big, eo))} />
        <Clock t={t} x={440} y={550} r={330 * popIn(t, clock + 0.02, 0.4)} h={hour(t)} left={pr(t, wd(0, 'home') - 0.1, six + 0.05, eio)} six={popIn(t, six)} shake={hump(t, six, six + 0.5)} />
        <Swipe t={t} a={clock} />
        <Swipe t={t} a={big} c="#5db4e0" />
      </g>
    );
  }
  const bv = fly(t, [[big, 960, 560, 1.12], [un, 960, 560, 1.05], [LE(0) + 0.9, 960, 580, 1.2]]);
  return (
    <g>
      <Paint />
      <Place id="kitchen_blur" v={bv} d={1}>
        <Rays x={960} y={600} c="#ffffff" o={0.3} a={t * 7} />
        <Girl t={t} id="oops" x={960} y={1600 + sn(t, 2.4) * 6} gh={1500} mood={t > un ? 'worry' : 'shock'} lx={sn(t, 1.5) * 0.7} ly={0.9} />
        <Bowl x={960} y={1320} w={1330}>
          <Heap t={t} w={1190} h={300} n={230} kinds={['pea', 'pin', 'salt', 'sand']} feel={t > un ? 'sly' : 'calm'} jig={hump(t, un, un + 0.5)} />
          {[-548, -150, 165, 432, 545].map((x, i) => (
            <Grain key={i} t={t} kind={i % 2 ? 'salt' : 'sand'} x={x} y={-34 - (i % 2) * 12} r={42} seed={i} feel={i % 2 ? 'pure' : 'sly'} look={sn(t, 2.2, i * 0.2)} />
          ))}
        </Bowl>
      </Place>
      <Pop t={t} a={un} x={960} y={965} s={150} c={MARI} r={-3}>
        un-mix?
      </Pop>
      <Swipe t={t} a={big} c="#5db4e0" />
    </g>
  );
};

/* the hall. gran = how clearly a shadow stands behind the glass; open = the door */
const PANES = 'M612 256H705V632H612ZM790 256H912V632H790ZM1005 256H1127V632H1005ZM1212 256H1305V632H1212Z';
const Hall: React.FC<{t: number; v: View; gran?: number; gx?: number; open?: number; children?: any; inside?: any}> = ({t, v, gran = 0, gx = 960, open = 0, children, inside}) => (
  <Place id="hall" v={v} d={1}>
    {open > 0 && (
      <g>
        <clipPath id="doorway">
          <rect x={745} y={212} width={430} height={702} />
        </clipPath>
        <g clipPath="url(#doorway)">
          <rect x={745} y={212} width={430} height={702} fill="#bfe8fb" />
          <Clouds t={t} y={380} n={3} c="#ffffff" o={0.9} v={20} s={0.5} />
          <path d="M700 720Q820 640 940 700T1240 680V930H700Z" fill="#a9d98a" />
          <path d="M700 790Q900 740 1240 790V930H700Z" fill="#c8e8a0" />
          <path d="M860 930L930 770H990L1060 930Z" fill="#fff1d0" />
          <Glow x={960} y={480} r={420} c="#fffbe0" o={0.75} />
          {inside}
        </g>
        {[0, 1].map((i) => {
          const x0 = i ? 960 : 745,
            hinge = i ? 1175 : 745;
          return (
            <g key={i} transform={`translate(${hinge} 560) skewY(${(i ? 1 : -1) * -9 * open}) scale(${1 - 0.74 * open} 1) translate(${-hinge} -560)`}>
              <clipPath id={'leaf' + i}>
                <rect x={x0} y={212} width={215} height={702} />
              </clipPath>
              <g clipPath={`url(#leaf${i})`}>
                <Pic id="hall" x={-96} y={-54} w={2112} />
              </g>
              <rect x={x0} y={212} width={215} height={702} fill="none" stroke="#8a7460" strokeWidth={4} />
            </g>
          );
        })}
      </g>
    )}
    {gran > 0 && (
      <g>
        <clipPath id="panes">
          <path d={PANES} />
        </clipPath>
        <g clipPath="url(#panes)" opacity={0.62 * gran}>
          <Granny t={t} x={gx} y={962} h={640} walk={1} flat glasses={false} />
        </g>
      </g>
    )}
    <polygon points={`560,930 1360,930 ${1700 + sn(t, 8) * 30},1140 ${220 + sn(t, 8) * 30},1140`} fill="#fff6c8" opacity={0.3} />
    {children}
  </Place>
);

/* 1  You could pick them out by hand ... You would finish in time for college. */
const CUBES = [...Array(430)].map((_, i) => {
  const q = rnd(i * 1.3 + 2) * 1.9 - 0.95,
    top = -205 * Math.pow(1 - q * q, 0.6),
    d = i / 430;
  return {x: q * 330, y: top * (1 - d) * (0.86 + 0.14 * rnd(i * 3)) - 4 + (1 - Math.abs(q)) * d * 26, r: 10 + 5 * rnd(i * 5), a: rnd(i * 7) * 60 - 30};
});
const S1: React.FC<T> = ({t}) => {
  const spoon = wd(1, 'But') - 0.1,
    th = wd(1, 'thousands'),
    col = wd(1, 'You', 2) - 0.12,
    cap = wd(1, 'college') - 0.25,
    sneeze = wd(1, 'college') + 0.42;
  const s = shot(t, [spoon, col]);
  if (s === 0) {
    const g1 = wd(1, 'hand'),
      g2 = wd(1, 'fine') - 0.35;
    const v = fly(t, [[L(1) - 0.4, 960, 640, 1.3], [g1, 860, 640, 1.18], [g1 + 0.7, 860, 540, 1.1], [g2, 1080, 620, 1.16], [spoon, 1040, 500, 1.1]]);
    const grab = (a: number, x: number, y0: number): [number, number] => [x, a > t ? mix(-460, y0, pr(t, a - 0.75, a - 0.05, eio)) : mix(y0, -700, pr(t, a + 0.05, a + 0.85, ei))];
    const PX = [700, 1150],
      T0 = [g1, g2],
      gy = 1010;
    return (
      <g>
        <Paint />
        <Place id="bowlworld" v={v} d={1}>
          <Clouds t={t} y={130} n={3} c="#fff" o={0.6} />
          {[250, 480, 930, 1400, 1650].map((x, i) => (
            <Grain key={i} t={t} kind="pea" legs x={x} y={930 + (i % 2) * 14} r={92} seed={i + 3} feel={t > g1 && (i + Math.floor(t * 2)) % 3 ? 'joy' : 'calm'} look={cl((PX[t > g1 + 0.7 ? 1 : 0] - x) / 400, -1, 1)} ly={-0.8} arm={t > g1 + 0.2 ? 'up' : 'down'} up={t > g1 ? 16 * Math.abs(sn(t, 0.9, i * 0.23)) : 0} />
          ))}
          {[820, 1290, 1530, 330].map((x, i) => (
            <Pin key={i} t={t} x={x} y={960 + i * 8} h={350} a={sn(t, 3, i * 0.3) * 4 + (i - 1.5) * 4} seed={i} look={sn(t, 2, i * 0.3)} ly={-0.6} />
          ))}
          {PX.map((x, i) => {
            const [hx, hy] = grab(T0[i], x, 446),
              held = t > T0[i];
            return (
              <g key={i}>
                <Grain t={t} kind="pea" legs x={x} y={held ? gy + hy - 446 : gy} r={118} seed={i + 9} feel={held ? 'joy' : 'calm'} ly={-1} arm={held ? 'up' : 'down'} up={held ? 14 : 0} rot={held ? sn(t, 0.7) * 9 : 0} go={held ? 0.8 : 0} pace={3} />
                <Hand x={hx + 4} y={hy} s={1.25} kind="pinch" skin="#d49464" a={sn(t, 1.4) * 2} />
              </g>
            );
          })}
          {[...Array(46)].map((_, i) => (
            <Grain key={i} t={t} kind={i % 2 ? 'salt' : 'sand'} x={rnd(i * 2.3) * 1900} y={1018 + rnd(i * 5) * 46} r={13 + rnd(i) * 7} seed={i} feel={i % 2 ? 'pure' : 'sly'} look={cl((900 - rnd(i * 2.3) * 1900) / 500, -1, 1)} />
          ))}
        </Place>
        {T0.map((a, i) => (
          <Pop key={i} t={t} a={a + 0.15} b={a + 0.95} x={PX[i] + 260} y={250} s={130} c={MARI}>
            {['one', 'two'][i]}
          </Pop>
        ))}
        <Swipe t={t} a={spoon} c="#5db4e0" />
      </g>
    );
  }
  if (s === 1) {
    const z = Math.exp(kf(t, [[spoon, Math.log(7.4)], [wd(1, 'salt'), Math.log(6.4)], [th + 0.55, Math.log(1.15)], [col, Math.log(0.98)]])),
      n = Math.round(Math.exp(pr(t, wd(1, 'one'), th + 0.75, (x) => x * x) * Math.log(9400)));
    const v = fly(t, [[spoon, 960, 700, 1.5], [th + 0.5, 960, 540, 1.04], [col, 960, 520, 1.1]]);
    return (
      <g>
        <Paint />
        <Place id="bowlworld" v={v} d={1} />
        <Motes t={t} n={30} c="#ffffff" r={6} />
        <g transform={`translate(${960 + sn(t, 6) * 8} ${mix(560, 720, pr(t, wd(1, 'salt'), th + 0.6))}) scale(${z})`}>
          <g transform="translate(-14 120)">
            <g {...lines} strokeWidth={5}>
              <path d="M330 -30Q560 -80 1100 -70V-34Q560 -30 340 14Z" fill="url(#gSteel)" />
              <path d="M-350 -34Q-340 74 0 80Q340 74 350 -34Q0 -84 -350 -34Z" fill="url(#gSteel)" />
              <ellipse cy={-30} rx={346} ry={26} fill="#e8f1f7" />
            </g>
            <g transform="translate(0 -26)">
              <path d="M-322 0Q-280 -130 -150 -178Q0 -214 150 -178Q280 -130 322 0Z" fill="#e6f2fb" stroke={INKY} strokeWidth={3} />
              {CUBES.map((c, i) => (
                <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a}) scale(${c.r / 24})`}>
                  <Body kind="salt" w={2.6} />
                </g>
              ))}
              {[[14, -92, 15], [-34, -70, 13], [58, -74, 14], [-8, -52, 12], [96, -44, 13], [-86, -50, 14], [40, -30, 12]].map(([x, y, r], i) => (
                <Grain key={i} t={t} kind="salt" x={x} y={y} r={r} seed={i} feel={i ? 'calm' : t > wd(1, 'salt') ? 'joy' : 'pure'} look={i ? cl((14 - x) / 40, -1, 1) : 0} rot={i ? (i % 3) * 10 - 10 : sn(t, 1) * 6} />
              ))}
            </g>
            <path d="M-300 6Q-270 50 -160 62" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.9} />
          </g>
        </g>
        <Pop t={t} a={wd(1, 'one')} b={th + 0.8} x={960} y={170} s={150} c="#ffffff">
          {`${n}`}
        </Pop>
        <Pop t={t} a={th + 0.8} x={960} y={170} s={130} c={MARI}>
          thousands!
        </Pop>
        <Swipe t={t} a={spoon} c="#5db4e0" />
        <Swipe t={t} a={col} c={MARI} />
      </g>
    );
  }
  let v = fly(t, [[col, 930, 585, 1.16], [cap, 900, 580, 1.1], [sneeze, 900, 560, 1.12], [L(2), 900, 560, 1.08]]);
  v = knock(v, t, sneeze, 26, 0.5);
  const pages = Math.min(7, Math.floor((t - col) * 4.6)),
    blow = pr(t, sneeze, sneeze + 0.7, eo),
    GX = 700,
    head = spot({id: 'pour', x: GX, y: GY, gh: GH}, 262, 70),
    [hx, hy] = spot({id: 'pour', x: GX, y: GY, gh: GH}, 432, 415),
    capY = mix(-500, 0, pr(t, cap - 0.25, cap + 0.05, ei)) - 26 * hump(t, cap + 0.05, cap + 0.25);
  return (
    <g>
      <Paint />
      <Kitchen t={t} v={v}>
        {/* years go by on the wall */}
        <g transform="translate(1270 190)" {...lines} strokeWidth={5}>
          <rect x={-120} y={-30} width={240} height={270} rx={12} fill="#fffdf6" />
          <rect x={-120} y={-30} width={240} height={72} rx={12} fill={RASP} />
          <Txt x={0} y={22} s={42}>
            AGE
          </Txt>
          <Txt x={0} y={172} s={118} c={INKY}>
            {12 + Math.min(6, pages)}
          </Txt>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const q = (t - col - (i + 1) / 4.6) / 0.75;
            return q > 0 && q < 1 ? <rect key={i} x={-110} y={46} width={220} height={186} fill="#fffdf6" transform={`translate(${eo(q) * 520} ${-eo(q) * 60 + q * q * 420}) rotate(${q * 200} 0 140) scale(${1 - 0.3 * q})`} opacity={1 - q * q} /> : null;
          })}
        </g>
        <Behind y={KT}>
          <Girl t={t} id="pour" x={GX} y={GY} gh={GH} a={t > sneeze - 0.25 && t < sneeze ? -4 : 9 * hump(t, sneeze, sneeze + 0.5)} mood={t > sneeze - 0.3 ? 'laugh' : 'worry'} lx={0.6} ly={0.8} />
          <g transform={`translate(${head[0]} ${head[1] + capY}) rotate(${8 + 14 * hump(t, sneeze, sneeze + 0.5)})`} {...lines} strokeWidth={6}>
            <path d="M-92 -12V44Q0 82 92 44V-12Z" fill="#33406e" />
            <path d="M-170 -26L0 -78L170 -26L0 28Z" fill="#46568f" />
            <path d="M0 -26Q90 -8 128 6V74" fill="none" stroke={MARI} strokeWidth={8} />
            <path d="M116 70H140L146 118H110Z" fill={MARI} strokeWidth={4} />
          </g>
        </Behind>
        <Grain t={t} kind="salt" x={hx + blow * 700} y={hy - blow * 160} r={17} feel="pure" rot={blow * 300} />
        {/* one single line of grains, and it goes on for ever */}
        {[...Array(34)].map((_, i) => {
          const x = 1010 + i * 41 - (t - col) * 26,
            g = rnd(i) * 1.1 + 0.2;
          return <Grain key={i} t={t} kind={i % 3 === 1 ? 'sand' : 'salt'} x={x + blow * (500 + 700 * rnd(i * 3))} y={994 - blow * 640 * g + blow * blow * 420} r={20} seed={i} feel={blow > 0 ? 'shock' : 'sleep'} rot={blow * 500 * (rnd(i * 4) - 0.5)} />;
        })}
        <Bowl x={300} y={1046} w={330}>
          <Heap t={t} w={290} h={90} kinds={['pin', 'salt', 'sand']} seed={4} n={90} feel="sleep" />
        </Bowl>
        <Puff t={t} a={sneeze} x={hx + 60} y={hy} r={260} n={16} c="#ffffff" />
      </Kitchen>
      <Pop t={t} a={sneeze} x={1220} y={560} s={150} c="#ffd3df" r={-7}>
        ACHOO!
      </Pop>
      <Swipe t={t} a={col} c={MARI} />
    </g>
  );
};

/* the plan on the board. Everything is pinned to the painting */
const SLOT: Record<Kind, number> = {pin: 352, pea: 580, salt: 832, sand: 1060};
const Clue: React.FC<{t: number; kind: Kind; p: number; q?: boolean}> = ({t, kind, p, q}) =>
  p <= 0 ? null : (
    <g transform={`translate(${SLOT[kind]} 640) scale(${p}) rotate(${sn(t, 2.9, SLOT[kind] / 300) * 2})`} {...lines} strokeWidth={4}>
      <rect x={-80} y={-86} width={160} height={176} rx={10} fill="#6b5a94" opacity=".22" stroke="none" transform="translate(7 10)" />
      <rect x={-80} y={-86} width={160} height={176} rx={10} fill={q ? '#fff0b8' : '#fffdf6'} />
      {q ? (
        <Txt x={0} y={52} s={140} c={RASP}>
          ?
        </Txt>
      ) : kind === 'pin' ? (
        <Magnet t={t} x={0} y={66} s={0.44} top={[0, -46]} feel="sly" />
      ) : (
        <Sieve x={0} y={-16} w={138} />
      )}
      <circle cy={-78} r={10} fill="url(#gBlueR)" strokeWidth={3} />
    </g>
  );
const Plan: React.FC<{t: number; at: (k: Kind, i: number) => number; clue: (k: Kind) => number; out?: Kind[]; halo?: number; feel?: (k: Kind) => Feel; q?: boolean; dot?: boolean; gone?: Kind}> = ({t, at, clue, out = [], halo = 0, feel, dot, gone}) => (
  <g>
    {(['pin', 'pea', 'salt', 'sand'] as Kind[]).map((k, i) => (
      <g key={k}>
        <String a={[SLOT[k], 400]} b={[SLOT[k], 566]} p={cl(clue(k) * 1.4)} sag={0} />
        <Clue t={t} kind={k} p={clue(k)} q={k === 'salt' || k === 'sand'} />
        <Card t={t} kind={k} x={SLOT[k]} y={186} p={at(k, i)} out={out.includes(k) ? 1 : 0} halo={k === 'salt' || k === 'sand' ? halo : 0} feel={feel?.(k) ?? (k === 'salt' ? 'pure' : k === 'sand' ? 'sly' : 'calm')} dot={dot && k === 'sand'} empty={gone === k} a={[-3, 2, -2, 3][i]} />
      </g>
    ))}
  </g>
);
const PT = 934; // the table in the plan room
/** the painted things on that table, once more, in front of whoever stands behind it */
const Desk: React.FC = () => (
  <g>
    <clipPath id="desk">
      <path d="M1276 796L1300 800L1322 830L1340 800L1376 796L1368 868V956L1284 960V868ZM1399 818H1592L1624 958H1406Z" />
    </clipPath>
    <g clipPath="url(#desk)">
      <Pic id="planroom" x={-96} y={-54} w={2112} />
    </g>
  </g>
);

/* 2  So this girl does not pick. She plans ... Find the difference, and out it comes. */
const S2: React.FC<T> = ({t}) => {
  const no = wd(2, 'not') + 0.05,
    plan = wd(2, 'plans') - 0.1,
    mixt = wd(2, 'mixture'),
    gives = wd(2, 'gives'),
    find = wd(2, 'Find') - 0.05,
    diff = wd(2, 'difference'),
    out = wd(2, 'out');
  let v = fly(t, [[L(2) - 0.4, 760, 640, 1.2], [no, 1080, 560, 1.16], [plan + 0.1, 960, 500, 1.04], [wd(2, 'every'), 820, 470, 1.12], [mixt, 640, 420, 1.42], [wd(2, 'something'), 860, 440, 1.46], [gives, 960, 500, 1.42], [wd(2, 'away') + 0.45, 720, 520, 1.3], [find, 760, 500, 1.18], [diff + 0.35, 940, 500, 1.1], [out, 640, 470, 1.12], [LE(2) + 0.6, 700, 480, 1.2]]);
  [0, 1, 2, 3].forEach((i) => (v = knock(v, t, plan + 0.16 + i * 0.15, 9, 0.2)));
  v = knock(v, t, diff, 14, 0.3);
  const walk = pr(t, L(2) - 0.35, no - 0.1, lin),
    sneak = t < no,
    tw = pr(t, no, no + 0.9, lin),
    GX = mix(1510, 1420, pr(t, find, diff, eio)),
    gh = 1010,
    gy = 1310,
    [fx, fy] = spot({id: 'plan', x: GX, y: gy, gh, flip: true}, 505, 230);
  const mg = kf(t, [[wd(2, 'something') - 0.2, 0], [wd(2, 'something') + 0.2, 1], [wd(2, 'away') + 0.5, 1], [wd(2, 'away') + 0.8, 0]]),
    jump = pr(t, out, out + 0.75, lin);
  return (
    <g>
      <Paint />
      <Place id="planroom" v={v} d={1}>
        <Plan t={t} at={(_, i) => (t < plan + i * 0.15 ? 0 : pr(t, plan + i * 0.15, plan + 0.17 + i * 0.15, ei))} clue={(k) => popIn(t, gives + {pin: 0, pea: 0.18, salt: 0.42, sand: 0.5}[k])} dot={t < gives} gone={t > out ? 'pin' : undefined} feel={(k) => (t > gives && t < find && (k === 'pin' || k === 'pea') ? 'shock' : k === 'salt' ? 'pure' : 'calm')} />
        {/* the string that ties them all into one mixture */}
        {[0, 1, 2].map((i) => {
          const X = [SLOT.pin, SLOT.pea, SLOT.salt, SLOT.sand];
          return <String key={i} a={[X[i], 174]} b={[X[i + 1], 174]} p={pr(t, mixt - 0.2 + i * 0.18, mixt + 0.1 + i * 0.18)} sag={34} />;
        })}
        {mg > 0 && (
          <g transform={`translate(${SLOT.sand + 2} 290) scale(${mg})`} {...lines}>
            <path d="M74 74L150 150" stroke={INKY} strokeWidth={34} />
            <path d="M74 74L150 150" stroke={RASP} strokeWidth={21} />
            <circle r={104} fill="#eafaff" strokeWidth={6} />
            <Grain t={t} kind="sand" x={0} y={4} r={58} feel="sly" look={sn(t, 1.7)} />
            <circle r={104} fill="none" stroke="url(#gBrass)" strokeWidth={15} />
            <path d="M-70 -34Q-56 -66 -22 -78" stroke="#fff" strokeWidth={10} fill="none" />
          </g>
        )}
        <Behind y={PT}>
          {sneak ? (
            <Girl t={t} id="sneak" x={mix(60, 1330, walk)} y={1240 - Math.abs(Math.sin(walk * 13)) * 26} gh={gh} a={Math.sin(walk * 13) * 3} mood="sly" lx={0.8} />
          ) : (
            <Girl t={t} id="plan" x={GX} y={gy} gh={gh} flip={t > plan - 0.05} sq={0.08 * hump(t, no, no + 0.3) - 0.06 * hump(t, plan - 0.05, plan + 0.25)} a={-4 * pr(t, find, diff)} mood={t > diff ? 'happy2' : t > plan ? 'sly' : 'calm'} lx={t > plan ? -0.8 : 0.1} ly={-0.1} />
          )}
        </Behind>
        <Desk />
        {/* the tweezers are not needed */}
        {t < no + 0.9 && (
          <g transform={`translate(${sneak ? mix(60, 1330, walk) + 160 : 1500 + tw * 460} ${sneak ? 640 - Math.abs(Math.sin(walk * 13)) * 26 : 560 - Math.sin(tw * 2.6) * 420 + tw * 340}) rotate(${sneak ? 30 : 30 + tw * 620})`} {...lines} strokeWidth={5}>
            <path d="M-3 92Q-30 0 -10 -96H10Q30 0 3 92L0 60Q14 0 0 -60Q-14 0 0 60Z" fill="#c9d8e4" />
          </g>
        )}
        <Shadow x={1080} y={PT + 60} w={120} />
        <Bowl x={1080} y={PT + 60} w={270}>
          <Heap t={t} w={236} h={76} kinds={['pea', 'pin', 'salt', 'sand']} n={70} feel={t > find ? 'shock' : 'calm'} />
        </Bowl>
        <Bang t={t} a={no} x={1600} y={500} r={90} />
        <Bang t={t} a={diff} x={fx - 40} y={fy} r={54} c={RASP} />
        {/* out it comes: the pin jumps out of its own photo */}
        {t > out && (
          <Pin t={t} x={mix(SLOT.pin, 640, eio(jump))} y={mix(334, 1030, jump) - Math.sin(jump * Math.PI) * 220} h={mix(136, 560, pr(t, out, out + 0.8, eo))} a={360 * eio(jump) + (jump >= 1 ? sn(t, 0.8) * 4 : 0)} seed={0} feel={jump >= 1 ? 'shock' : 'joy'} arm="wave" />
        )}
        <Puff t={t} a={out + 0.75} x={640} y={1030} r={150} c="#fff" />
      </Place>
      <Pop t={t} a={plan + 0.75} b={mixt - 0.1} x={560} y={950} s={104} c={MARI}>
        the plan
      </Pop>
      <Pop t={t} a={mixt} b={wd(2, 'thing')} x={960} y={840} s={104} c="#ffd3df">
        a mixture
      </Pop>
      <Pop t={t} a={diff - 0.1} b={out + 0.35} x={620} y={950} s={96} c={MARI} r={-1}>
        difference
      </Pop>
    </g>
  );
};

/* 3  The pins are steel. So in goes a magnet, and out they come, all holding on. One out. */
const PINS = [[540, 990], [700, 1026], [840, 975], [1010, 1030], [1140, 985], [1290, 1022], [1420, 978]];
const S3: React.FC<T> = ({t}) => {
  const inn = wd(3, 'So') - 0.1,
    dive = wd(3, 'magnet') - 0.12,
    pull = wd(3, 'out') - 0.1,
    lift = wd(3, 'holding') - 0.1,
    home = wd(3, 'One') - 0.5,
    one = wd(3, 'out', 2) - 0.05,
    steel = wd(3, 'steel');
  const s = shot(t, [inn, dive, home]);
  if (s === 0 || s === 2) {
    const v =
      s === 0
        ? knock(fly(t, [[L(3) - 0.4, 960, 760, 1.5], [steel, 960, 720, 1.4], [inn, 900, 700, 1.32]]), t, steel, 12, 0.3)
        : knock(fly(t, [[dive, 960, 420, 1.12], [pull, 960, 640, 1.16], [pull + 0.35, 960, 580, 1.1], [lift, 960, 560, 1.14], [home, 960, 400, 1.2]]), t, pull + 0.24, 18, 0.4);
    const MY = kf(t, [[dive - 0.05, -160], [pull - 0.12, 560], [lift, 545], [home + 0.15, 40]]),
      MX = 960 + sn(t, 2.3) * 22 * (s === 2 ? 1 : 0),
      S = 1.32,
      near = pr(t, dive, pull, ei);
    return (
      <g>
        <Paint />
        <Place id="bowlworld" v={v} d={1}>
          <Clouds t={t} y={130} n={3} c="#fff" o={0.6} v={30} />
          {[260, 420, 1560, 1720, 980, 760].slice(0, 4).map((x, i) => (
            <Grain key={i} t={t} kind="pea" legs x={x} y={940 + (i % 2) * 20 - (i > 3 ? 20 : 0)} r={i > 3 ? 74 : 96} seed={i + 2} look={cl((960 - x) / 300, -1, 1)} ly={s === 2 ? -0.9 : 0} feel={s === 2 && t > pull ? 'shock' : 'calm'} arm={s === 2 && t > lift + 0.1 ? 'wave' : 'down'} dir={x < 960 ? 1 : -1} />
          ))}
          {s === 2 && <Magnet t={t} x={MX} y={MY} s={S} top={[MX + sn(t, 1.6) * 20, -900]} feel={t > pull + 0.2 ? 'joy' : 'sly'} pull={t > lift ? 0 : near} ly={0.8} />}
          {PINS.map(([x, y], i) => {
            const f = pr(t, pull + i * 0.045, pull + 0.26 + i * 0.045, ei),
              L2 = poles(MX, MY + 4, S),
              side = i % 2,
              slot = Math.floor(i / 2) - (side ? 1.2 : 2),
              last = i === 6,
              tx = L2[side][0] + (slot + 0.2) * 27 * S,
              ang = 180 - slot * 15 - (side ? 13 : -13) + sn(t, 0.9, i * 0.2) * 3,
              lean = cl((960 - x) / 480, -1, 1) * 24 * near;
            const g0 = s === 0 ? sn(t, 2.6, i * 0.2) * 3 : lean + sn(t, 0.12, i * 0.3) * 2 * near;
            return (
              <g key={i}>
                {f <= 0 && <Shadow x={x} y={y} w={26} h={6} />}
                <Pin
                  t={t}
                  x={mix(x, tx, f)}
                  y={mix(y, MY + 3, f)}
                  h={330}
                  a={mix(g0, ang, f)}
                  seed={i}
                  feel={s === 0 ? (t > steel ? 'sly' : 'calm') : f > 0 ? 'joy' : near > 0.4 ? 'shock' : 'calm'}
                  look={s === 0 ? sn(t, 2, i * 0.2) : cl((960 - x) / 300, -1, 1) * (1 - f)}
                  ly={s === 2 && f <= 0 ? -1 : 0}
                  arm={s === 0 ? (t > steel - 0.1 ? 'flex' : 'none') : f >= 1 ? (last && t > lift ? 'wave' : 'hug') : 'none'}
                  glint={s === 0 ? (t - steel - i * 0.06) / 0.5 : -1}
                />
              </g>
            );
          })}
          {[...Array(60)].map((_, i) => (
            <Grain key={i} t={t} kind={i % 2 ? 'salt' : 'sand'} x={rnd(i * 2.3) * 1900} y={1030 + rnd(i * 5) * 40} r={12 + rnd(i) * 7} seed={i} feel={i % 2 ? 'pure' : 'sly'} ly={s === 2 ? -1 : 0} />
          ))}
          {s === 0 && [0, 2, 4, 6].map((i) => <Glint key={i} t={t} a={steel + 0.05 + i * 0.05} x={PINS[i][0]} y={PINS[i][1] - 200} r={74} />)}
          <Bang t={t} a={pull + 0.24} x={MX} y={MY + 10} r={260} />
        </Place>
        {s === 2 && (
          <g opacity={0.55}>
            {[...Array(8)].map((_, i) => {
              const q = (t * 1.6 + rnd(i * 3)) % 1;
              return <path key={i} d={`M${200 + i * 220} ${900 - q * 60}q${(i < 4 ? -1 : 1) * 60 * q} -10 ${(i < 4 ? -1 : 1) * 130 * q} 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={(1 - q) * near} />;
            })}
          </g>
        )}
        <Pop t={t} a={steel - 0.05} x={960} y={170} s={170} c="#eaf6ff" r={-3} b={inn - 0.02}>
          steel!
        </Pop>
        <Pop t={t} a={pull + 0.35} b={home - 0.1} x={1480} y={250} s={100} c={MARI} r={4}>
          magnetic!
        </Pop>
        <Swipe t={t} a={inn} />
        <Swipe t={t} a={dive} c="#5db4e0" />
        <Swipe t={t} a={home} />
      </g>
    );
  }
  const GX = 560,
    [sx, sy] = spot({id: 'hold', x: GX, y: GY, gh: GH}, 738, 318);
  if (s === 1) {
    const my = mix(760, 905, pr(t, inn, dive, eio));
    const v = fly(t, [[inn, 860, 640, 1.16], [dive - 0.3, 900, 700, 1.3], [dive, 890, 860, 1.6]]);
    return (
      <g>
        <Paint />
        <Kitchen t={t} v={v}>
          <Behind y={KT}>
            <Girl t={t} id="hold" x={GX} y={GY} gh={GH} mood="sly" lx={0.7} ly={0.8} />
          </Behind>
          <Bowl x={sx} y={1050} w={440}>
            <Magnet t={t} x={0} y={my - 1050 + 200} s={0.5} top={[0, sy - 1050 + 196]} />
            <Heap t={t} w={390} h={100} kinds={['pea', 'pin', 'salt', 'sand']} feel="shock" />
          </Bowl>
          <Grip t={t} id="hold" x={GX} y={GY} gh={GH} />
        </Kitchen>
        <Swipe t={t} a={inn} />
        <Swipe t={t} a={dive} c="#5db4e0" />
      </g>
    );
  }
  const v = knock(fly(t, [[home, 900, 680, 1.2], [one, 960, 660, 1.12], [LE(3) + 0.6, 1000, 640, 1.16]]), t, one, 12, 0.3);
  return (
    <g>
      <Paint />
      <Kitchen t={t} v={v}>
        <Behind y={KT}>
          <Girl t={t} id="hold" x={GX} y={GY} gh={GH} mood={t > one ? 'laugh' : 'happy2'} lx={0.9} ly={0.5} a={-2 * hump(t, one, one + 0.4)} />
        </Behind>
        <Bowl x={330} y={1046} w={360}>
          <Heap t={t} w={316} h={92} kinds={['pea', 'salt', 'sand']} n={90} />
        </Bowl>
        <Cushion t={t} x={sx + 40} y={1046} s={1.3} n={7} at={(i) => pr(t, home + 0.1 + i * 0.05, home + 0.4 + i * 0.05, ei)} />
        <Magnet t={t} x={sx - 10 + 20 * sn(t, 1.3)} y={mix(800, 690, pr(t, home + 0.3, one, eo))} s={0.42} top={[sx, sy]} feel="joy" />
        <Grip t={t} id="hold" x={GX} y={GY} gh={GH} a={-2 * hump(t, one, one + 0.4)} />
        <Glint t={t} a={one + 0.1} x={sx + 120} y={850} />
      </Kitchen>
      <Score t={t} a={home + 0.12} b={LE(3) + 0.7} n={0} hit={one} x={1240} />
      <Pop t={t} a={one} x={1240} y={292} s={96} c={MARI}>
        one out!
      </Pop>
      <Swipe t={t} a={home} />
    </g>
  );
};

/* 4  The chickpeas are big. So she uses a sieve ... That is sieving. Two out. */
const S4: React.FC<T> = ({t}) => {
  const she = wd(4, 'So') - 0.08,
    under = wd(4, 'fall') - 0.18,
    side = wd(4, 'Chickpeas', 2) - 0.12,
    end = wd(4, 'That') + 0.05,
    big = wd(4, 'big'),
    word = wd(4, 'sieving'),
    two = wd(4, 'out') - 0.05;
  const s = shot(t, [she, under, side, end]);
  if (s === 0) {
    const g = 1 + 0.75 * pr(t, big - 0.1, big + 0.3, back),
      v = knock(fly(t, [[L(4) - 0.4, 960, 800, 1.5], [big, 960, 720, 1.24], [big + 0.3, 960, 660, 1.1], [she, 960, 660, 1.14]]), t, big + 0.12, 20, 0.45);
    return (
      <g>
        <Paint />
        <Place id="bowlworld" v={v} d={1}>
          <Clouds t={t} y={130} n={3} c="#fff" o={0.6} />
          {[230, 440, 1500, 1700].map((x, i) => (
            <Grain key={i} t={t} kind="pea" legs x={x} y={950 + (i % 2) * 24} r={92} seed={i + 5} look={cl((960 - x) / 300, -1, 1)} feel={t > big ? 'joy' : 'calm'} arm={t > big ? 'up' : 'down'} up={t > big ? 14 * Math.abs(sn(t, 0.8, i * 0.2)) : 0} />
          ))}
          <Grain t={t} kind="pea" legs x={960} y={1000} r={128 * g} seed={2} feel={t > big ? 'sly' : 'calm'} arm="hips" sq={0.06 * hump(t, big + 0.1, big + 0.5)} look={-0.4} ly={t > big ? 0.8 : 0} />
          {/* the small ones, staring up at it */}
          {[...Array(26)].map((_, i) => {
            const left = i % 2 ? 1 : -1,
              x = 960 + left * (t > big ? 255 : 190) + left * ((i >> 1) * 38 + rnd(i) * 14) + left * 40 * pr(t, big - 0.1, big + 0.25, back);
            return <Grain key={i} t={t} kind={i % 4 < 2 ? 'salt' : 'sand'} legs x={x} y={1026 + (i % 3) * 11 - 30 * hump(t, big + 0.02 * i, big + 0.3 + 0.02 * i)} r={19} seed={i} feel={t > big ? 'shock' : 'calm'} look={-left} ly={-1} dir={-left} arm={i % 5 === 0 && t > big ? 'point' : 'down'} />;
          })}
          <Puff t={t} a={big + 0.1} x={960} y={1000} r={330} n={14} />
        </Place>
        <Pop t={t} a={big} x={400} y={260} s={210} c={MARI} r={-6}>
          BIG
        </Pop>
        <Swipe t={t} a={she} />
      </g>
    );
  }
  const GX = 700,
    jig = s === 1 ? sn(t, 0.26) * 15 : 0,
    g = {id: 'shake' as const, x: GX + jig, y: GY, gh: GH},
    [ax, ay] = spot(g, 238, 672),
    [bx, by] = spot(g, 512, 628),
    mx = (ax + bx) / 2 + 6,
    my = (ay + by) / 2;
  if (s === 1) {
    const go = wd(4, 'uses') - 0.1,
      p = pr(t, go, under + 0.3, lin);
    const v = fly(t, [[she, 860, 640, 1.1], [go, 850, 700, 1.3], [under, 870, 730, 1.36]]);
    return (
      <g>
        <Paint />
        <Kitchen t={t} v={v}>
          <Behind y={KT}>
            <Girl t={t} {...g} mood="sly" lx={0.4} ly={0.9} />
          </Behind>
          <Cushion t={t} x={300} y={1040} s={0.9} n={7} />
          <Sieve x={mx} y={my} w={300} a={sn(t, 0.26, 0.2) * 3}>
            <Heap t={t} w={262} h={mix(104, 76, p)} kinds={p < 0.9 ? ['pea', 'salt', 'sand'] : ['pea']} n={70} jig={1} />
          </Sieve>
          <Grip t={t} {...g} />
          {/* only the small ones come through */}
          {t > go &&
            [...Array(64)].map((_, i) => {
              const q = (t * 2.1 + rnd(i)) % 1;
              return <rect key={i} x={mx - jig + (rnd(i * 3 + Math.floor(t * 2.1 + rnd(i))) - 0.5) * 190 - 5} y={my + 84 + q * 90 + q * q * 40} width={9} height={9} rx={i % 2 ? 1 : 4.5} fill={i % 2 ? '#fff' : '#f2ab30'} stroke={i % 2 ? '#7fa6c4' : '#a96a12'} strokeWidth={1.6} />;
            })}
          <Bowl x={mx - jig} y={1056} w={300} band="#5db4e0">
            {t > go + 0.3 && <Heap t={t} w={262} h={20 + 62 * p} kinds={['salt', 'sand']} n={70} />}
          </Bowl>
        </Kitchen>
        <Pop t={t} a={wd(4, 'sieve')} b={under - 0.05} x={1420} y={330} s={130} c="#eaf6ff" r={4}>
          a sieve
        </Pop>
        <Swipe t={t} a={she} />
        <Swipe t={t} a={under} c="#5db4e0" />
      </g>
    );
  }
  if (s === 2) {
    const v = fly(t, [[under, 960, 400, 1.35], [under + 0.7, 960, 540, 1.05], [side, 960, 560, 1.1]]);
    const pile = pr(t, under - 0.2, side + 0.4, lin);
    return (
      <g>
        <Paint />
        <Place id="sieveworld" v={v} d={1}>
          {/* the chickpeas lie on top of the net: the painted wires show through them */}
          <g style={{mixBlendMode: 'multiply'}}>
            {[180, 430, 680, 960, 1240, 1490, 1740].map((x, i) => (
              <Grain key={i} t={t} kind="pea" x={x} y={[60, 130, 170, 190, 170, 130, 60][i] + sn(t, 0.26, i * 0.3) * 6} r={122} seed={i} feel={i % 3 ? 'calm' : 'shock'} ly={1} look={sn(t, 2, i * 0.3)} rot={sn(t, 0.52, i * 0.2) * 5} />
            ))}
          </g>
          <g transform="translate(960 1000)">
            <Heap t={t} w={1050} h={60 + 170 * pile} kinds={['salt', 'sand']} n={190} />
          </g>
          {[...Array(74)].map((_, i) => {
            const q = (t * (0.95 + 0.3 * rnd(i)) + rnd(i * 3)) % 1,
              k = Math.floor(t * (0.95 + 0.3 * rnd(i)) + rnd(i * 3)),
              x = 960 + (rnd(i * 7 + k * 3) - 0.5) * 1240,
              y0 = 240 - (Math.abs(x - 960) / 960) ** 2 * 60,
              y1 = 975 - Math.max(0, 1 - Math.abs(x - 960) / 520) * 160 * pile;
            return <Grain key={i} t={t} kind={i % 2 ? 'salt' : 'sand'} x={x} y={mix(y0, y1, q * (0.45 + 0.55 * q))} r={17 + 15 * rnd(i * 2)} seed={i} feel={i % 3 ? 'joy' : 'shock'} rot={(q - 0.5) * 300 * (rnd(i) - 0.5)} o={cl(q * 8)} />;
          })}
        </Place>
        <Swipe t={t} a={under} c="#5db4e0" />
        <Swipe t={t} a={side} c={MARI} />
      </g>
    );
  }
  if (s === 3) {
    const no = wd(4, 'not') + 0.02,
      D = 190,
      y0 = 610,
      R = 150,
      sit = y0 - Math.sqrt(R * R - (D / 2) ** 2) + 14,
      try1 = pr(t, side + 0.25, no - 0.1, eio) * (1 - pr(t, no, no + 0.14, eo)),
      v = knock(fly(t, [[side, 1000, 600, 1.3], [no - 0.1, 960, 640, 1.42], [no + 0.3, 960, 620, 1.28], [end, 960, 620, 1.32]]), t, no, 22, 0.4),
      hop = 90 * hump(t, no, no + 0.45);
    const X = [...Array(5)].map((_, i) => 960 + (i - 2) * D * 2);
    return (
      <g>
        <Paint />
        <Place id="sieveworld" v={v} d={1}>
          <Net y={y0} D={D} x0={960 - D * 5.5} x1={960 + D * 5.5} />
          {[...Array(34)].map((_, i) => {
            const q = (t * 1.15 + rnd(i * 3)) % 1,
              slot = Math.floor(rnd(i * 5) * 9) - 4;
            if (slot === 0 && try1 > 0.02) return null;
            const x = 960 + slot * D + (rnd(i * 9) - 0.5) * 90;
            return <Grain key={i} t={t} kind={i % 2 ? 'salt' : 'sand'} x={x} y={mix(y0 - 60, 1110, q * (0.4 + 0.6 * q))} r={23} seed={i} feel="joy" rot={q * 200 * (rnd(i) - 0.5)} o={cl(q * 9)} />;
          })}
          {X.map((x, i) => {
            const me = i === 2;
            return (
              <Grain key={i} t={t} kind="pea" x={x + (me ? sn(t, 0.11) * 4 * try1 : 0)} y={sit + (me ? 34 * try1 - hop : sn(t, 0.7, i * 0.2) * 3)} r={R} seed={i} sq={me ? -0.2 * try1 + 0.12 * hump(t, no + 0.45, no + 0.7) : 0} feel={me ? (t < no ? 'puff' : t < no + 0.5 ? 'shock' : 'sad') : t < no ? 'calm' : 'joy'} look={me ? 0 : cl((960 - x) / 300, -1, 1)} ly={me ? 0.8 : 0} />
            );
          })}
          <Net y={y0} D={D} x0={960 - D * 5.5} x1={960 + D * 5.5} near />
          <Bang t={t} a={no} x={960} y={y0} r={230} c={RASP} />
        </Place>
        <Pop t={t} a={no} b={end - 0.05} x={960} y={930} s={120} c="#ffd3df">
          too big!
        </Pop>
        <Swipe t={t} a={side} c={MARI} />
        <Swipe t={t} a={end} />
      </g>
    );
  }
  const tip = pr(t, end + 0.35, two, eio),
    v = knock(fly(t, [[end, 900, 720, 1.26], [two, 1000, 680, 1.14], [LE(4) + 0.6, 1020, 660, 1.16]]), t, two, 10, 0.3),
    PX = mx + 330;
  return (
    <g>
      <Paint />
      <Kitchen t={t} v={v}>
        <Behind y={KT}>
          <Girl t={t} {...g} a={4 * tip} mood={t > two ? 'laugh' : 'happy2'} lx={0.8} ly={0.7} />
        </Behind>
        <Cushion t={t} x={300} y={1040} s={0.9} n={7} />
        <Bowl x={mx - 120} y={1056} w={300} band="#5db4e0">
          <Heap t={t} w={262} h={80} kinds={['salt', 'sand']} n={80} />
        </Bowl>
        <Sieve x={mx + 20 * tip} y={my + 10 * tip} w={300} a={24 * tip} />
        {[...Array(9)].map((_, i) => {
          const q = pr(t, end + 0.4 + i * 0.07, end + 0.85 + i * 0.07, lin),
            c = (i % 5) - 2,
            x0 = mx + c * 50,
            y0 = my - 14 - (i > 4 ? 44 : 0);
          return q < 1 ? <Grain key={i} t={t} kind="pea" x={mix(x0, PX, q)} y={mix(y0, 880, q) - Math.sin(q * Math.PI) * 150} r={31} seed={i} feel="joy" rot={q * 360} /> : null;
        })}
        <Grip t={t} {...g} a={4 * tip} />
        <Bowl x={PX} y={1050} w={330} band={MARI}>
          {t > end + 0.85 && <Heap t={t} w={290} h={96 * popIn(t, end + 0.85, 0.5)} kinds={['pea']} feel="joy" jig={hump(t, two, two + 0.6)} />}
        </Bowl>
      </Kitchen>
      <Pop t={t} a={word - 0.05} b={two - 0.1} x={1240} y={300} s={140} c={MARI}>
        sieving
      </Pop>
      <Score t={t} a={two - 0.3} b={LE(4) + 0.7} n={1} hit={two} x={1240} />
      <Pop t={t} a={two} x={1240} y={292} s={96} c={MARI}>
        two out!
      </Pop>
      <Swipe t={t} a={end} />
    </g>
  );
};

/* 5  Now the harder mixture, salt and sand ... What is the difference? */
const S5: React.FC<T> = ({t}) => {
  const near = wd(5, 'Nearly') - 0.12,
    salt = wd(5, 'salt'),
    sand = wd(5, 'sand'),
    what = wd(5, 'What');
  const andB = wd(5, 'both') - 0.4;
  const s = shot(t, [near, andB]);
  if (s === 0) {
    const v = knock(knock(fly(t, [[L(5) - 0.4, 960, 700, 1.3], [wd(5, 'mixture'), 960, 640, 1.08], [salt, 880, 680, 1.2], [near, 960, 700, 1.3]]), t, salt + 0.3, 8, 0.25), t, sand + 0.3, 8, 0.25);
    return (
      <g>
        <Paint />
        <Place id="sieveworld" v={v} d={1}>
          {[620, 770, 920, 1080, 1230].map((x, i) => (
            <Grain key={i} t={t} kind="pea" legs x={x} y={[664, 673, 680, 679, 671][i]} r={40} seed={i} ly={1} feel={t > salt ? 'shock' : 'calm'} arm={i % 2 ? 'wave' : 'point'} dir={x < 960 ? 1 : -1} up={7 * Math.abs(sn(t, 1.1, i * 0.21))} />
          ))}
          <g transform="translate(960 1010)">
            <Heap t={t} w={1240} h={270} kinds={['salt', 'sand']} n={260} jig={0.4} />
            {[...Array(22)].map((_, i) => {
              const q = ((i * 0.618) % 1) * 1.7 - 0.85;
              return <Grain key={i} t={t} kind={i % 2 ? 'salt' : 'sand'} x={q * 620} y={-250 * Math.pow(1 - q * q, 0.62) * (0.2 + 0.76 * rnd(i * 3)) - 8 * Math.abs(sn(t, 1.2, rnd(i)))} r={27 + 8 * rnd(i)} seed={i} feel={i % 2 ? 'pure' : 'sly'} look={sn(t, 2.4, rnd(i))} rot={(rnd(i * 4) - 0.5) * 40} />;
            })}
          </g>
          {([['salt', salt, 660], ['sand', sand, 1260]] as const).map(([k, a, x]) => {
            const q = pr(t, a - 0.12, a + 0.3, lin);
            return q <= 0 ? null : <Grain key={k} t={t} kind={k} legs x={mix(960, x, q)} y={mix(860, 1036, q) - Math.sin(q * Math.PI) * 260} r={104 * mix(0.4, 1, q)} feel={k === 'salt' ? 'pure' : 'sly'} arm={q < 1 ? 'up' : 'hips'} sq={0.12 * hump(t, a + 0.3, a + 0.5)} rot={q < 1 ? -q * 360 : 0} dir={k === 'salt' ? 1 : -1} look={k === 'salt' ? 0.8 : -0.8} seed={k === 'salt' ? 1 : 0} />;
          })}
        </Place>
        <Pop t={t} a={salt + 0.1} x={450} y={300} s={130} r={-3}>
          salt
        </Pop>
        <Pop t={t} a={sand + 0.1} x={1470} y={300} s={130} c={MARI} r={3}>
          sand
        </Pop>
        <Swipe t={t} a={near} />
      </g>
    );
  }
  if (s === 1) {
    const same = wd(5, 'same'),
      sv = wd(5, 'sieving') - 0.45,
      no = wd(5, 'no') + 0.02,
      bar = pr(t, near + 0.05, same + 0.1, back),
      ny = mix(-150, 1002, pr(t, sv, no, eio)),
      v = knock(fly(t, [[near, 960, 660, 1.3], [same, 960, 640, 1.16], [sv + 0.2, 960, 560, 1.08], [andB, 960, 600, 1.12]]), t, no, 16, 0.35);
    return (
      <g>
        <Paint />
        <Place id="bowlworld" v={v} d={1}>
          {/* a height chart, as in a police line-up */}
          <g {...lines} strokeWidth={5}>
            <rect x={420} y={430} width={1080} height={480} rx={14} fill="#fffdf6" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <path d={`M424 ${500 + i * 90}H1496`} stroke={i === 1 ? RASP : '#a9c9dc'} strokeWidth={i === 1 ? 7 : 5} />
                <Txt x={470} y={492 + i * 90} s={34} c="#5f86a0">
                  {5 - i}
                </Txt>
              </g>
            ))}
          </g>
          <Net y={ny} D={500} x0={-40} x1={1960} w={30} />
          {(['salt', 'sand'] as const).map((k, i) => {
            const x = i ? 1210 : 710;
            return <Grain key={k} t={t} kind={k} legs x={x} y={1000} r={150} seed={i ? 0 : 1} feel={t > sv + 0.2 && t < no ? 'shock' : k === 'salt' ? 'pure' : 'sly'} look={i ? -0.8 : 0.8} ly={t > sv && t < no ? cl((ny - 700) / 300, -1, 1) : 0} arm={t > no ? 'hips' : 'down'} dir={i ? -1 : 1} />;
          })}
          {bar > 0 && (
            <g transform={`translate(0 ${mix(-500, 582, bar)}) rotate(${(1 - bar) * 6} 960 0)`} {...lines} strokeWidth={6}>
              <rect x={540} y={-15} width={840} height={28} rx={10} fill="url(#gRasp)" />
              <circle cx={960} cy={-1} r={24} fill="url(#gBrass)" />
            </g>
          )}
          <Net y={ny} D={500} x0={-40} x1={1960} w={30} near />
          <Puff t={t} a={no - 0.05} x={710} y={1010} r={210} n={9} />
          <Puff t={t} a={no - 0.05} x={1210} y={1010} r={210} n={9} />
        </Place>
        <Pop t={t} a={same - 0.05} b={sv + 0.3} x={960} y={190} s={140} c={MARI}>
          same size
        </Pop>
        <Pop t={t} a={no} x={860} y={190} s={130} c="#ffd3df">
          sieving?
        </Pop>
        <Cross t={t} a={no + 0.1} x={1310} y={190} s={82} />
        <Swipe t={t} a={near} />
        <Swipe t={t} a={andB} c="#5db4e0" />
      </g>
    );
  }
  const h1 = wd(5, 'look') - 0.05,
    h2 = wd(5, 'innocent') + 0.05,
    v = fly(t, [[andB, 860, 640, 1.14], [h2, 960, 620, 1.06], [what - 0.1, 900, 640, 1.1], [wd(5, 'difference'), 760, 720, 1.4], [LE(5) + 0.7, 740, 740, 1.5]]);
  const pt = t > what;
  return (
    <g>
      <Paint />
      <Place id="planroom" v={v} d={1}>
        <Plan t={t} at={() => 1} clue={() => 1} out={['pin', 'pea']} halo={popIn(t, h1)} />
        <Behind y={PT}>
          <Girl t={t} id="innocent" x={1500} y={1310} gh={1010} mood={t > what ? 'worry' : 'happy2'} lx={t > what ? -0.9 : 0.5} ly={t > what ? 0.4 : -0.9} a={sn(t, 3) * 0.8} />
          {t > h2 && (
            <g transform={`translate(${spot({id: 'innocent', x: 1500, y: 1310, gh: 1010}, 170, -44).join(' ')}) scale(4.2)`}>
              <Halo t={t} y={0} p={popIn(t, h2)} />
            </g>
          )}
        </Behind>
        <Desk />
        {(['salt', 'sand'] as const).map((k, i) => (
          <Grain key={k} t={t} kind={k} legs x={i ? 900 : 560} y={1046} r={112} seed={i ? 0 : 1} feel={pt ? 'shock' : 'pure'} arm={pt ? 'point' : 'pray'} dir={i ? -1 : 1} look={pt ? (i ? -1 : 1) : sn(t, 3) * 0.5} ly={pt ? 0 : -0.7} halo={popIn(t, h1 + i * 0.12) * (1 - pr(t, what, what + 0.2))} up={26 * hump(t, what - 0.05, what + 0.25)} />
        ))}
        {pt && (
          <g>
            <String a={[585, 752]} b={[736, 560 + sn(t, 1.6) * 6]} p={pr(t, what, what + 0.35)} sag={40} />
            <String a={[902, 742]} b={[744, 560 + sn(t, 1.6) * 6]} p={pr(t, what, what + 0.35)} sag={40} />
          </g>
        )}
      </Place>
      {pt && (
        <Pop t={t} a={what + 0.25} x={onScreen(v, 740, 0)[0]} y={onScreen(v, 0, 540)[1]} s={230} c={MARI}>
          ?
        </Pop>
      )}
      <Swipe t={t} a={andB} c="#5db4e0" />
    </g>
  );
};

/* 6  Water. She pours it in, and stirs ... That is sedimentation. */
const WT = 942; // the window ledge
const Window: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <Place id="window" v={v} d={1}>
    <clipPath id="sky">
      <rect x={432} y={-60} width={1056} height={930} />
    </clipPath>
    <g clipPath="url(#sky)">
      <Clouds t={t} y={250} n={4} c="#ffffff" o={0.55} v={26} s={0.8} />
      {[0, 1].map((i) => {
        const x = ((t * 80 + i * 700) % 1500) + 300,
          f = Math.sin(t * 8 + i) * 12;
        return <path key={i} d={`M${x - 22} ${330 + i * 90 - f}Q${x - 8} ${320 + i * 90} ${x} ${332 + i * 90}Q${x + 8} ${320 + i * 90} ${x + 22} ${330 + i * 90 - f}`} stroke="#4f6f96" strokeWidth={5} fill="none" strokeLinecap="round" />;
      })}
    </g>
    {children}
  </Place>
);
const CUBE6 = [...Array(7)].map((_, i) => ({x: 330 + i * 212 + (rnd(i) - 0.5) * 60, y: 400 + rnd(i * 3) * 230, r: 66 + 16 * rnd(i * 5)}));
const S6: React.FC<T> = ({t}) => {
  const stir = wd(6, 'stirs') - 0.35,
    dive = wd(6, 'salt') - 0.42,
    dis = wd(6, 'dissolves') - 0.05,
    van = wd(6, 'vanish'),
    sand = wd(6, 'sand') - 0.45,
    bottom = wd(6, 'bottom'),
    word = wd(6, 'sedimentation');
  if (t < dive) {
    const pouring = t < stir,
      pour = pr(t, L(6) + 0.15, wd(6, 'pours') - 0.05, eio),
      GX = 740,
      gl: P = [1050, 1046],
      W = 470,
      fill = 0.72 * pr(t, wd(6, 'pours') - 0.1, stir + 0.1, lin);
    const g = {id: 'pour' as const, x: GX, y: GY, gh: GH},
      H = spot(g, 425, 452),
      a = mix(-4, 58, pour),
      r = (a * Math.PI) / 180,
      J: P = [H[0] + 84 * Math.cos(r) + 96 * Math.sin(r), H[1] + 84 * Math.sin(r) - 96 * Math.cos(r)];
    const h = {id: 'hold' as const, x: 760, y: GY, gh: GH},
      F = spot(h, 742, 300),
      th = (t - stir) * 11;
    const v = knock(fly(t, [[L(6) - 0.4, 960, 620, 1.2], [wd(6, 'pours'), 940, 680, 1.26], [stir, 960, 650, 1.16], [dive - 0.3, 1000, 680, 1.2], [dive, 1050, 880, 1.6]]), t, wd(6, 'pours') + 0.1, 7, 0.3);
    return (
      <g>
        <Paint />
        <Window t={t} v={v}>
          <Behind y={WT}>
            {pouring ? <Girl t={t} {...g} mood="calm" lx={0.8} ly={0.9} /> : <Girl t={t} {...h} mood="happy2" lx={0.8} ly={0.9} />}
          </Behind>
          <Shadow x={gl[0] + 14} y={gl[1] + 4} w={210} />
          {!pouring && (
            <g {...lines}>
              <path d={`M${F[0]} ${F[1] - 40}L${gl[0] + Math.cos(th) * 100} ${gl[1] - 70}`} stroke={INKY} strokeWidth={26} />
              <path d={`M${F[0]} ${F[1] - 40}L${gl[0] + Math.cos(th) * 100} ${gl[1] - 70}`} stroke="#c9d8e4" strokeWidth={15} />
              <ellipse cx={gl[0] + Math.cos(th) * 100} cy={gl[1] - 60} rx={30} ry={42} fill="url(#gSteel)" strokeWidth={5} />
            </g>
          )}
          <Glass t={t} id="a6" x={gl[0]} y={gl[1]} w={W} fill={fill} sand={pouring ? 1 : 0.5} swirl={pouring ? fill * 0.6 : 1.4}>
            {[...Array(70)].map((_, i) => {
              const salt = i % 2 === 0,
                q = pr(t, wd(6, 'pours'), stir + 0.2),
                y0 = gl[1] - 26 - rnd(i * 3) * 30,
                y1 = gl[1] - 30 - rnd(i * 5) * 180 * fill,
                x = gl[0] + (rnd(i) - 0.5) * 240 + (pouring ? sn(t, 1, rnd(i)) * 20 * q : Math.sin(th + rnd(i) * 6) * 90),
                y = mix(y0, y1, q);
              return <rect key={i} x={x - 6} y={y - 6} width={12} height={12} rx={salt ? 1.5 : 6} fill={salt ? '#fff' : '#f2ab30'} stroke={salt ? '#7fa6c4' : '#a96a12'} strokeWidth={2} transform={`rotate(${t * 200 * (rnd(i) - 0.5)} ${x} ${y})`} />;
            })}
          </Glass>
          {pouring && (
            <g>
              <Stream t={t} a={[J[0] - 6, J[1] + 4]} b={[gl[0] - 6, mix(gl[1] - 30, gl[1] - 270, fill)]} w={34} o={pr(t, wd(6, 'pours') - 0.22, wd(6, 'pours')) * (1 - pr(t, stir - 0.15, stir))} />
              <Jug x={J[0]} y={J[1]} s={0.88} a={a} />
              <Grip t={t} {...g} />
            </g>
          )}
          {!pouring && <Grip t={t} {...h} />}
        </Window>
        <Pop t={t} a={wd(6, 'Water') + 0.02} b={wd(6, 'pours') + 0.3} x={1330} y={250} s={180} c="#d9f4ff" r={4}>
          water!
        </Pop>
        <Iris id="i6" x={960} y={620} p={pr(t, dive - 0.02, dive + 0.4, ei)}>
          <g />
        </Iris>
      </g>
    );
  }
  let v = fly(t, [[dive, 960, 300, 1.5], [dis, 960, 480, 1.12], [van, 960, 500, 1.04], [sand, 960, 460, 1.08], [bottom, 960, 720, 1.22], [wd(6, 'That'), 960, 760, 1.3], [word + 0.6, 960, 700, 1.12], [LE(6) + 0.6, 960, 700, 1.15]]);
  v = knock(v, t, word + 0.62, 9, 0.3);
  const inn = pr(t, dive, dive + 0.3);
  return (
    <g>
      <Paint />
      <Place id="saltwater" v={v} d={1}>
        <Shimmer t={t} y0={0} y1={210} n={34} c="#ffffff" o={0.6} />
        {[0, 1, 2].map((i) => (
          <polygon key={i} points={`${380 + i * 480 + sn(t, 6, i * 0.3) * 60},0 ${520 + i * 480 + sn(t, 6, i * 0.3) * 60},0 ${700 + i * 460},900 ${330 + i * 460},900`} fill="#fff" opacity={0.1 + 0.05 * sn(t, 3, i * 0.3)} />
        ))}
        {CUBE6.map((c, i) => {
          const a = dive - 0.05 + i * 0.05,
            y = mix(-200, c.y, pr(t, a, a + 0.5, eo)) + sn(t, 2.4, i * 0.2) * 14,
            d = pr(t, dis + i * 0.06, dis + 1.15 + i * 0.05, lin),
            R = c.r * (1 - d) ** 0.7;
          return (
            <g key={i}>
              {d > 0 &&
                [...Array(12)].map((_, k) => {
                  const g = rnd(k + i * 20) * 6.28,
                    far = pr(t, dis + k * 0.05, van + 0.7 + k * 0.04, eo),
                    tx = 100 + rnd(k * 3 + i * 31) * 1720,
                    ty = 170 + rnd(k * 5 + i * 17) * 640,
                    x0 = c.x + Math.cos(g) * R * 0.8,
                    y0 = y + Math.sin(g) * R * 0.8,
                    fade = mix(1, 0.2, pr(t, van - 0.35, van + 0.45));
                  return <Speck key={k} t={t} x={mix(x0, tx, far) + sn(t, 4, rnd(k)) * 12} y={mix(y0, ty, far) + sn(t, 3, rnd(k * 2)) * 12} r={mix(21, 14, far) * cl(d * 20 - k)} seed={k + i * 5} o={fade} />;
                })}
              {R > 3 && <Grain t={t} kind="salt" x={c.x} y={y} r={R} seed={i} feel={d > 0 ? 'joy' : 'shock'} rot={sn(t, 3, i * 0.3) * 16 + d * 60} />}
              {t < a + 0.6 && [0, 1, 2, 3].map((k) => <circle key={k} cx={c.x + (k - 1.5) * 24} cy={y - 90 - k * 26 - (t - a) * 60} r={(8 + k * 3) * inn} fill="#fff" fillOpacity=".4" stroke="#fff" strokeWidth={3} />)}
            </g>
          );
        })}
        {/* the sand only sinks */}
        {[...Array(15)].map((_, i) => {
          const a = sand + rnd(i * 3) * 0.55,
            q = pr(t, a, bottom - 0.25 + rnd(i) * 0.5, (x) => x * (1.5 - 0.5 * x)),
            chair = i === 7,
            x = chair ? 960 : 130 + i * 118 + (rnd(i) - 0.5) * 40,
            y1 = chair ? 930 : 940 + (i % 3) * 36,
            sway = Math.sin(q * 9 + i) * 34 * (1 - q),
            sit = chair ? popIn(t, bottom + 0.35) : 0;
          return q <= 0 ? null : (
            <g key={i}>
              {q >= 1 && <Shadow x={x} y={y1 + 34} w={44} h={9} o={0.3} />}
              {chair && sit > 0 && <Deck x={x} y={y1 + 50} s={1.45 * sit} />}
              {i % 5 === 2 && q < 1 && (
                <g transform={`translate(${x + sway} ${mix(-90, y1, q) - 46}) rotate(${-sway * 0.5})`} {...lines} strokeWidth={5}>
                  <path d="M0 0V-90" />
                  <path d="M-74 -84Q-60 -150 0 -154Q60 -150 74 -84Q50 -102 26 -84Q0 -104 -26 -84Q-50 -102 -74 -84Z" fill="url(#gRasp)" />
                </g>
              )}
              <Grain t={t} kind="sand" x={x + sway + (chair ? 10 * sit : 0)} y={mix(-90, y1, q) - 30 * sit} r={chair ? 56 : 44} seed={i} feel={chair && sit ? 'joy' : q < 1 ? 'calm' : 'sly'} ly={q < 1 ? 0.8 : 0} rot={sway * 0.6 - 18 * sit} cool={chair && sit > 0} />
              <Puff t={t} a={bottom - 0.27 + rnd(i) * 0.5} x={x} y={y1 + 30} r={66} n={6} c="#ffe9b0" />
            </g>
          );
        })}
      </Place>
      <Motes t={t} n={26} c="#ffffff" r={5} vy={-40} />
      <Pop t={t} a={dis} b={van - 0.35} x={960} y={150} s={130} c="#ffffff">
        dissolves
      </Pop>
      <Pop t={t} a={van - 0.1} b={sand - 0.02} x={960} y={150} s={130} c="#d9f4ff">
        gone?
      </Pop>
      {/* the word itself settles on the sand */}
      {t > word - 0.15 &&
        (() => {
          const q = pr(t, word - 0.15, word + 0.62, (x) => x * (1.6 - 0.6 * x));
          return (
            <g transform={`translate(${Math.sin(q * 7) * 40 * (1 - q)} 0) rotate(${Math.sin(q * 7) * 4 * (1 - q)} 960 ${mix(-60, 650, q)})`}>
              <Pop t={t} a={word - 0.6} x={960} y={mix(-60, 650, q)} s={150} c={MARI}>
                sedimentation
              </Pop>
            </g>
          );
        })()}
      <Scale />
    </g>
  );
};
const Scale: React.FC = () => (
  <g {...lines} strokeWidth={3}>
    <rect x={1610} y={966} width={246} height={54} rx={27} fill="#fffdf6" />
    <Txt x={1733} y={1003} s={30} c={INKY}>
      not to scale
    </Txt>
  </g>
);
/* a very small deckchair */
const Deck: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...lines} strokeWidth={5}>
    <path d="M-52 0L30 -40M52 0L-34 -84" stroke={INKY} strokeWidth={12} />
    <path d="M-52 0L30 -40M52 0L-34 -84" stroke="#c78b58" strokeWidth={6} />
    <path d="M-40 -88Q-14 -20 40 -34L48 -24Q-20 0 -54 -80Z" fill="#fff" />
    <path d="M-30 -66L-42 -58M-10 -38L-18 -28M14 -30L12 -18" stroke={RASP} strokeWidth={9} />
  </g>
);

/* 7  Sedimentation done, she tips the water into another bowl ... Nobody gets past. */
const S7: React.FC<T> = ({t}) => {
  const tips = wd(7, 'tips'),
    dec = wd(7, 'decantation'),
    leak = wd(7, 'But') - 0.1,
    few = wd(7, 'few') - 0.22,
    add = wd(7, 'So') - 0.1,
    paper = wd(7, 'paper'),
    inside = wd(7, 'Filtration') - 0.12,
    nobody = wd(7, 'Nobody'),
    past = wd(7, 'past');
  const s = shot(t, [leak, few, add, inside]);
  if (s === 0) {
    const GX = 640,
      g = {id: 'pour' as const, x: GX, y: GY, gh: GH, a: 3 * pr(t, tips, dec)},
      H = spot(g, 440, 455),
      tip = 50 * pr(t, tips - 0.05, dec + 0.3, eio),
      W = 340,
      r = (tip * Math.PI) / 180,
      lip: P = [H[0] + W * (0.55 * Math.cos(r) + 0.42 * Math.sin(r)), H[1] + W * (0.55 * Math.sin(r) - 0.42 * Math.cos(r))],
      x = lip[0] - W / 2,
      y = lip[1] + W * 0.6,
      run = pr(t, tips + 0.42, tips + 0.7),
      R: P = [1130, 1052],
      got = 0.62 * pr(t, tips + 0.6, leak, lin);
    const v = fly(t, [[L(7) - 0.4, 860, 640, 1.5], [wd(7, 'done') - 0.1, 860, 640, 1.45], [tips, 920, 680, 1.16], [dec, 940, 690, 1.18], [leak, 920, 680, 1.28]]);
    return (
      <g>
        <Paint />
        <Window t={t} v={v}>
          <Behind y={WT}>
            <Girl t={t} {...g} mood={t > dec ? 'happy2' : 'calm'} lx={0.8} ly={0.8} />
          </Behind>
          <Glass t={t} id="b7" x={R[0]} y={R[1]} w={440} fill={got} swirl={0.5 * run} />
          <Stream t={t} a={[lip[0] - 4, lip[1] + 4]} b={[R[0] - 40, mix(R[1] - 16, R[1] - 160, got)]} w={26} o={run} />
          <Glass t={t} id="a7" held x={x} y={y} w={W} fill={0.76} tip={tip} sand={1} />
          <Grip t={t} {...g} />
        </Window>
        <Pop t={t} a={dec - 0.05} x={1360} y={150} s={112} c={MARI}>
          decantation
        </Pop>
        <Point t={t} a={wd(7, 'That') - 0.1} x={onScreen(v, lip[0] - 170, 0)[0]} y={onScreen(v, 0, lip[1] + 20)[1]} dx={-75} dy={215} s={42}>
          sand stays
        </Point>
        <Swipe t={t} a={leak} />
      </g>
    );
  }
  if (s === 1) {
    /* very close to the lip of the bowl */
    const lk = wd(7, 'leaks'),
      W = 1500,
      lip: P = [1080, 560],
      tip = 50,
      r = (tip * Math.PI) / 180;
    const v = fly(t, [[leak, 1000, 620, 1.2], [lk, 1040, 560, 1.34], [few, 1080, 580, 1.42]]);
    const along = (d: number, h: number): P => [lip[0] - Math.cos(r) * 0 - d, lip[1] - h];
    return (
      <g>
        <Paint />
        <Place id="window" v={v} d={1}>
          <Stream t={t} a={[lip[0] - 6, lip[1] + 10]} b={[1290, 1300]} w={96} />
          <Glass t={t} id="c7" held x={lip[0] - W / 2} y={lip[1] + W * 0.6} w={W} fill={1} tip={tip} sand={1} />
          {[0, 1, 2, 3].map((i) => {
            const a = lk - 0.95 + i * 0.4,
              q = pr(t, a, a + 0.95, lin),
              f = pr(t, a + 0.95, a + 1.6, ei),
              // they creep up the wall of the bowl, then go over the lip with the water
              wx = mix(560, 1062, q),
              wy = 872 - 288 * q - 90 * q * (1 - q) * -1;
            return t < a - 0.6 ? null : (
              <Grain key={i} t={t} kind="sand" legs={f <= 0} x={wx + f * 225} y={f > 0 ? wy - 66 + f * 900 - hump(t, a + 0.95, a + 1.25) * 60 : wy} r={42} seed={i * 3} go={q < 1 ? 1 : 0} pace={2.6} arm="tip" feel={f > 0 ? 'joy' : 'sly'} look={0.8} rot={f > 0 ? f * 300 : -26} />
            );
          })}
        </Place>
        <Pop t={t} a={lk - 0.04} x={500} y={230} s={170} c="#ffd3df" r={-5}>
          it leaks!
        </Pop>
        <Swipe t={t} a={leak} />
        <Swipe t={t} a={few} c="#5db4e0" />
      </g>
    );
  }
  if (s === 2) {
    const q = pr(t, few - 0.3, add + 0.3, lin),
      st = q * 11,
      v = fly(t, [[few, 760, 660, 1.16], [add, 1120, 660, 1.2]]),
      lift = Math.abs(Math.sin(st)) * 34;
    return (
      <g>
        <Paint />
        <Window t={t} v={v}>
          <Behind y={WT}>
            <Girl t={t} id="sneak" x={mix(330, 1330, q)} y={1270 - lift} gh={1080} mood={Math.floor(st / 3) % 2 ? 'shock' : 'sly'} lx={0.9} a={Math.sin(st * 2) * 2} />
          </Behind>
          {[0, 1, 2].map((i) => (
            <Grain key={i} t={t} kind="sand" legs x={mix(330, 1330, q) + 250 - i * 170} y={1030 - lift * (i % 2 ? 1 : 0.8)} r={66 - i * 5} seed={i * 3} go={0.8} pace={1.7} arm="tip" feel="sly" look={0.9} rot={6} />
          ))}
        </Window>
        <Pop t={t} a={wd(7, 'sneak')} b={add - 0.02} x={430} y={230} s={120} c={MARI} r={-4}>
          psst...
        </Pop>
        <Swipe t={t} a={few} c="#5db4e0" />
        <Swipe t={t} a={add} />
      </g>
    );
  }
  if (s === 3) {
    const GX = 600,
      FX = 1110,
      run = pr(t, paper + 0.22, paper + 0.4),
      g = {id: 'pour' as const, x: GX, y: GY - 110, gh: GH},
      H = spot(g, 440, 455),
      W = 330,
      tip = 42 * pr(t, paper - 0.1, paper + 0.4),
      r = (tip * Math.PI) / 180,
      lip: P = [H[0] + W * (0.55 * Math.cos(r) + 0.42 * Math.sin(r)), H[1] + W * (0.55 * Math.sin(r) - 0.42 * Math.cos(r))],
      x = lip[0] - W / 2,
      y = lip[1] + W * 0.6,
      drop = pr(t, paper - 0.35, paper + 0.05, ei),
      v = knock(fly(t, [[add, 960, 600, 1.08], [paper, 980, 620, 1.14], [inside - 0.3, 1040, 660, 1.3], [inside, 1110, 640, 1.6]]), t, paper + 0.05, 9, 0.25);
    return (
      <g>
        <Paint />
        <Window t={t} v={v}>
          <Behind y={WT}>
            <Girl t={t} {...g} mood="sly" lx={0.9} ly={0.6} />
          </Behind>
          <Glass t={t} id="d7" x={FX} y={1050} w={256} fill={0.3 * pr(t, paper + 0.4, inside + 0.5, lin)} flask />
          <Funnel t={t} x={FX} y={880} w={296} paper={drop} wet={run} sand={pr(t, paper + 0.4, inside)} />
          <Stream t={t} a={[lip[0] - 4, lip[1] + 4]} b={[FX - 26, 690]} w={20} o={run} gold={0.8} />
          {run > 0 && [0, 1, 2].map((i) => <ellipse key={i} cx={FX} cy={888 + ((t * 2.4 + i / 3) % 1) * 120} rx={5} ry={9} fill="#6fc6ea" stroke="#2f8fc0" strokeWidth={2.5} />)}
          <Glass t={t} id="e7" held x={x} y={y} w={W} fill={0.7} tip={tip} sand={0.12} />
          <Grip t={t} {...g} />
        </Window>
        <Point t={t} a={paper - 0.02} b={inside - 0.1} x={onScreen(v, FX + 96, 0)[0]} y={onScreen(v, 0, 650)[1]} dx={300} dy={-130} s={50}>
          paper filter
        </Point>
        <Swipe t={t} a={add} />
        <Iris id="i7" x={1050} y={560} p={pr(t, inside - 0.3, inside, ei)}>
          <Forest t={t} v={{cx: 960, cy: 420, z: 1.4}} flow={1} />
        </Iris>
      </g>
    );
  }
  const v = knock(fly(t, [[inside, 960, 420, 1.4], [inside + 0.7, 960, 500, 1.1], [nobody, 960, 520, 1.08], [past, 960, 560, 1.16], [LE(7) + 0.7, 960, 580, 1.2]]), t, nobody + 0.25, 16, 0.35);
  return (
    <g>
      <Paint />
      <Forest t={t} v={v} flow={1} sign={popIn(t, nobody - 0.1)} pass={past - 0.35} />
      <Pop t={t} a={wd(7, 'Filtration') - 0.02} b={nobody - 0.1} x={960} y={930} s={150} c={MARI}>
        filtration
      </Pop>
    </g>
  );
};

/* inside the filter paper: water and specks go through between the fibres, sand does not */
const FIBRES = ['M-160 560Q300 470 700 575T1500 540T2080 590', 'M-160 660Q240 700 620 610T1400 660T2080 560', 'M210 380Q330 540 300 760', 'M700 420Q640 560 760 720', 'M1140 400Q1230 560 1130 740', 'M1600 380Q1560 560 1680 730'];
const STUCK: [number, number, number][] = [[170, 500, 58], [480, 470, 64], [716, 492, 66], [1214, 520, 54], [1340, 470, 64], [1500, 500, 52], [1790, 486, 60], [600, 526, 46]];
const Forest: React.FC<{t: number; v: View; flow: number; sign?: number; pass?: number; sulk?: boolean; hero?: any}> = ({t, v, flow, sign = 0, pass = 1e9, sulk, hero}) => (
  <Place id="paperworld" v={v} d={1}>
    {/* water seeping down */}
    {[...Array(22)].map((_, i) => {
      const q = (t * 0.62 + rnd(i * 3)) % 1,
        x = 60 + i * 84 + Math.sin(q * 9 + i) * 26;
      return (
        <g key={i} opacity={flow * Math.min(1, q * 8, (1 - q) * 8)}>
          <path d={`M${x} ${q * 1100 - 40}q26 40 0 58q-26 -18 0 -58`} fill="#9fe0f6" stroke="#4fa9d2" strokeWidth={4} opacity=".85" />
        </g>
      );
    })}
    {FIBRES.map((d, i) => (
      <g key={i} fill="none" strokeLinecap="round">
        <path d={d} stroke="#9c8a70" strokeWidth={i < 2 ? 62 : 46} />
        <path d={d} stroke="#fffaf0" strokeWidth={i < 2 ? 53 : 37} />
        <path d={d} stroke="#e4dccf" strokeWidth={9} transform="translate(5 14)" />
      </g>
    ))}
    {STUCK.map(([x, y, r], i) => {
      const a = i * 0.31,
        b = sulk ? 0 : Math.abs(sn(t, 1.3, a)) * 26;
      return <Grain key={i} t={t} kind="sand" x={x} y={y - b} r={r} seed={i * 3} feel={sulk ? 'sad' : b < 6 ? 'shock' : 'sly'} ly={0.9} look={sulk ? 0 : sn(t, 1.7, a)} sq={sulk ? 0.04 : 0.1 * (1 - b / 26) - 0.05} rot={sn(t, 2.6, a) * 8} />;
    })}
    {/* dissolved salt goes through with the water */}
    {[...Array(17)].map((_, i) => {
      const q = (t * 0.42 + rnd(i * 5 + 2)) % 1;
      return <Speck key={i} t={t} x={110 + ((i * 397) % 1720) + Math.sin(q * 12 + i) * 44} y={-40 + q * 1160} r={15} seed={i} look={sn(t, 1.4, rnd(i))} feel={i % 4 === 0 ? 'wave' : 'calm'} />;
    })}
    {t > pass - 0.6 && !sulk && <Speck t={t} x={1050 + sn(t, 1.2) * 14} y={mix(330, 980, pr(t, pass - 0.6, pass + 1.1, lin))} r={34} feel="wave" />}
    {sign > 0 && (
      <g transform={`translate(960 ${mix(-300, 360, sign)}) rotate(${sn(t, 2) * 3}) scale(1.5)`} {...lines} strokeWidth={6}>
        <path d="M0 96V230" stroke={INKY} strokeWidth={22} />
        <path d="M0 96V230" stroke="#fffaf0" strokeWidth={12} />
        <path d="M-46 -110H46L110 -46V46L46 110H-46L-110 46V-46Z" fill="#fffdf6" />
        <path d="M-39 -94H39L94 -39V39L39 94H-39L-94 39V-39Z" fill="url(#gRasp)" strokeWidth={3} />
        <Txt x={0} y={19} s={54}>
          STOP
        </Txt>
      </g>
    )}
    {hero}
  </Place>
);

/* 8  Three out. But filtration missed one ... It is ten to six. How do you catch something you cannot see? */
const S8: React.FC<T> = ({t}) => {
  const three = wd(8, 'out') - 0.05,
    but = wd(8, 'But') - 0.1,
    hid = wd(8, 'The') - 0.12,
    dive = wd(8, 'hiding') - 0.05,
    clock = wd(8, 'And') - 0.12,
    how = wd(8, 'How') - 0.12,
    ten = wd(8, 'ten');
  const s = shot(t, [but, hid, dive, clock, how]);
  if (s === 0) {
    const v = knock(fly(t, [[L(8) - 0.4, 960, 540, 1.3], [three, 960, 540, 1.1], [but, 960, 540, 1.16]]), t, three, 12, 0.3);
    return (
      <g>
        <Paint />
        <Forest t={t} v={v} flow={0.6} sulk />
        <Score t={t} a={L(8) - 0.3} b={but + 0.3} n={2} hit={three} x={960} y={130} />
        <Pop t={t} a={three} x={960} y={900} s={150} c={MARI}>
          three out!
        </Pop>
        <Swipe t={t} a={but} c="#5db4e0" />
      </g>
    );
  }
  if (s === 1) {
    const q = pr(t, but - 0.1, hid + 0.3, lin),
      hy = mix(230, 900, q),
      hx = 1000 + Math.sin(q * 9) * 90,
      v = fly(t, [[but, 1000, 320, 1.55], [wd(8, 'missed'), 1000, 520, 1.45], [hid, 1000, 760, 1.5]]);
    return (
      <g>
        <Paint />
        <Forest
          t={t}
          v={v}
          flow={1}
          hero={
            <g>
              <Glow x={hx} y={hy} r={230} c="#ffffff" o={0.9} />
              <Speck t={t} x={hx} y={hy} r={74} feel={t > wd(8, 'missed') ? 'giggle' : 'shh'} look={sn(t, 1.1)} />
            </g>
          }
        />
        <Pop t={t} a={wd(8, 'missed') - 0.05} b={hid - 0.02} x={480} y={130} s={130} c="#ffffff" r={-4}>
          hee hee!
        </Pop>
        <Scale />
        <Swipe t={t} a={but} c="#5db4e0" />
        <Swipe t={t} a={hid} />
      </g>
    );
  }
  if (s === 2 || s === 5) {
    const last = s === 5,
      some = wd(8, 'something') - 0.1,
      up = pr(t, some, some + 0.4, eio),
      g = {id: 'hold' as const, x: 720, y: GY, gh: GH},
      F = spot(g, 738, 318),
      v = last ? fly(t, [[how, 960, 680, 1.3], [some, 960, 640, 1.12], [LE(8) + 0.7, 940, 640, 1.2]]) : fly(t, [[hid, 1000, 600, 1.06], [dive - 0.3, 1020, 640, 1.16], [dive, 1050, 860, 1.6]]);
    return (
      <g>
        <Paint />
        <Kitchen t={t} v={v}>
          {/* the sand is rinsed under the tap */}
          <Stream t={t} a={[1564, 690]} b={[1566, 786]} w={12} />
          <Sieve x={1566} y={796} w={170}>
            <Heap t={t} w={150} h={40} kinds={['sand']} n={34} jig={0.5} />
          </Sieve>
          {[0, 1, 2].map((i) => <ellipse key={i} cx={1540 + i * 26} cy={852 + ((t * 2 + i / 3) % 1) * 50} rx={4} ry={8} fill="#6fc6ea" />)}
          <Behind y={KT}>
            {last ? <Girl t={t} {...g} mood={t > some ? 'worry' : 'calm'} lx={0.8} ly={t > some ? 0.2 : 0.9} /> : <Girl t={t} id="plan" x={640} y={GY} gh={GH} flip mood="sly" lx={0.8} ly={0.9} />}
          </Behind>
          <Shadow x={1060} y={1046} w={170} />
          {last && <Magnet t={t} x={F[0] + sn(t, 1.4) * 6} y={mix(985, 700, up)} s={0.5} top={[F[0], F[1] - 40]} feel={t > some ? 'sad' : 'sly'} />}
          <Glass t={t} id={'f8' + s} x={1050} y={1044} w={400} fill={0.74} swirl={last ? 0.8 * (1 - up) : 0.15}>
            {[...Array(16)].map((_, i) => (
              <circle key={i} cx={1050 + (rnd(i) - 0.5) * 250} cy={1000 - rnd(i * 3) * 120} r={3} fill="#fff" opacity={0.8 * cl(sn(t, 1.7, rnd(i * 7)))} />
            ))}
          </Glass>
          {last && up > 0.6 && [0, 1, 2].map((i) => <ellipse key={i} cx={F[0] - 20 + i * 20} cy={730 + ((t * 1.8 + i / 3) % 1) * 130} rx={4} ry={8} fill="#6fc6ea" />)}
          {last && <Grip t={t} {...g} />}
          {!last && <Glint t={t} a={wd(8, 'salt') + 0.05} x={1140} y={860} r={70} />}
        </Kitchen>
        {last && (
          <g>
            <Pop t={t} a={some + 0.15} x={1370} y={250} s={230} c={MARI} r={6}>
              ?
            </Pop>
            <Pop t={t} a={wd(8, 'see') + 0.02} x={onScreen(v, 1330, 0)[0]} y={onScreen(v, 0, 850)[1]} s={64} c="#ffffff" r={-6}>
              hee hee
            </Pop>
          </g>
        )}
        <Swipe t={t} a={last ? how : hid} c={last ? '#5db4e0' : undefined} />
      </g>
    );
  }
  if (s === 3) {
    const cl2 = wd(8, 'clear'),
      v = fly(t, [[dive, 960, 420, 1.56], [cl2, 960, 400, 1.36], [clock, 960, 400, 1.42]]);
    return (
      <g>
        <Paint />
        <Place id="saltwater" v={v} d={1}>
          <Shimmer t={t} y0={0} y1={210} n={34} c="#ffffff" o={0.6} />
          {[...Array(46)].map((_, i) => (
            <Speck key={i} t={t} x={60 + rnd(i * 3) * 1800 + sn(t, 4, rnd(i)) * 16} y={180 + rnd(i * 7) * 700 + sn(t, 3.2, rnd(i * 2)) * 14} r={12} seed={i} feel="shh" o={0.7} />
          ))}
          {[[430, 420], [700, 620], [960, 440], [1230, 640], [1490, 410]].map(([x, y], i) => {
            const gig = i === 2 && t > cl2;
            return (
              <g key={i}>
                <Speck t={t} x={x + sn(t, 3, i * 0.2) * 14} y={y + sn(t, 2.6, i * 0.3) * 14} r={74} seed={i} feel={gig ? 'giggle' : 'shh'} look={gig ? 0 : t > cl2 ? cl((960 - x) / 200, -1, 1) : sn(t, 1.3, 0)} />
                {gig && [0, 1, 2].map((k) => <circle key={k} cx={x + 50 + k * 22} cy={y - 90 - ((t * 130 + k * 50) % 190)} r={9 + k * 4} fill="#fff" fillOpacity=".5" stroke="#fff" strokeWidth={3} />)}
              </g>
            );
          })}
        </Place>
        <Pop t={t} a={dive + 0.02} b={clock - 0.02} x={960} y={160} s={150} c="#ffffff">
          shhh...
        </Pop>
        <Scale />
        <Swipe t={t} a={clock} c={MARI} />
      </g>
    );
  }
  const v = fly(t, [[clock, 860, 560, 1.1], [ten, 900, 560, 1.14], [how, 960, 570, 1.24]]);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} gran={1} gx={mix(1000, 890, pr(t, clock, how, lin))}>
        <Shadow x={1500} y={1040} w={150} h={18} />
        <Girl t={t} id="oops" x={1490} y={1046 - 26 * Math.abs(sn(t, 0.5))} gh={760} mood="shock" lx={-0.9} />
      </Hall>
      <Clock t={t} x={430} y={560} r={330 * popIn(t, clock + 0.05, 0.4)} h={hour(t)} left={1} six={1} shake={hump(t, ten, ten + 0.6)} />
      <Swipe t={t} a={clock} c={MARI} />
      <Swipe t={t} a={how} c="#5db4e0" />
    </g>
  );
};

/* 9  You take away its hiding place. An adult warms the pan ... White, and guilty. */
const POT: P[] = [[330, 905], [520, 940], [700, 900], [880, 945], [1060, 905], [1240, 942], [1420, 900], [1600, 938]];
const S9: React.FC<T> = ({t}) => {
  const away = wd(9, 'away'),
    adult = wd(9, 'An') - 0.12,
    warm = wd(9, 'warms'),
    inn = wd(9, 'The', 2) - 0.1,
    ev = wd(9, 'evaporation'),
    but = wd(9, 'But'),
    not = wd(9, 'not'),
    end = wd(9, 'And', 1) - 0.1,
    guilty = wd(9, 'guilty');
  const s = shot(t, [adult, inn, end]);
  if (s === 0) {
    const g = {id: 'plan' as const, x: 660, y: GY, gh: GH, flip: true},
      [fx, fy] = spot(g, 505, 230),
      idea = wd(9, 'take') + 0.05,
      v = fly(t, [[L(9) - 0.4, 800, 560, 1.36], [away, 960, 640, 1.12], [adult, 1000, 700, 1.24]]);
    return (
      <g>
        <Paint />
        <Kitchen t={t} v={v}>
          <Sieve x={1566} y={796} w={170}>
            <Heap t={t} w={150} h={40} kinds={['sand']} n={34} />
          </Sieve>
          <Behind y={KT}>
            <Girl t={t} {...g} y={GY - 34 * hump(t, idea, idea + 0.35)} mood="happy2" lx={0.6} ly={t > away ? 0.8 : -0.4} />
          </Behind>
          <Bang t={t} a={idea} x={fx} y={fy - 40} r={120} />
          <Shadow x={1100} y={1046} w={170} />
          <Glass t={t} id="g9" x={1090} y={1044} w={400} fill={0.74} swirl={0.2} />
          {/* the hiding place: the water itself */}
          {t > away && (
            <g opacity={pr(t, away, away + 0.2)}>
              <ellipse cx={1090} cy={930} rx={236} ry={150} fill="none" stroke={RASP} strokeWidth={13} strokeDasharray="1300" strokeDashoffset={1300 * (1 - pr(t, away, away + 0.5, eo))} strokeLinecap="round" />
            </g>
          )}
        </Kitchen>
        <Pop t={t} a={wd(9, 'hiding') - 0.05} x={1380} y={250} s={120} c="#d9f4ff" r={3}>
          bye, water!
        </Pop>
        <Swipe t={t} a={adult} c={MARI} />
      </g>
    );
  }
  if (s === 1) {
    const X = 960,
      d = pr(t, adult + 0.05, warm + 0.05, eio),
      PY = mix(560, 914, d),
      W = 520,
      on = pr(t, warm + 0.1, warm + 0.5),
      leave = pr(t, warm + 0.7, inn, ei),
      v = knock(fly(t, [[adult, 940, 640, 1.12], [warm, 940, 700, 1.2], [inn - 0.25, 960, 780, 1.4], [inn, 960, 800, 1.6]]), t, warm + 0.05, 9, 0.25);
    return (
      <g>
        <Paint />
        <Kitchen t={t} v={v}>
          <Behind y={KT}>
            <Girl t={t} id="innocent" x={1500} y={1130} gh={760} mood="happy2" lx={-0.8} ly={0.3} />
          </Behind>
          <Stove t={t} x={X} y={1046} w={400} on={on} />
          <Pan t={t} x={X} y={PY} w={W} fill={0.72} />
          <Hand x={X - W * 0.86 - 60 * leave} y={PY - W * 0.32 - 36 - 520 * leave} a={-6} s={0.74} kind="fist" sleeve="#4f8fd0" skin="#b9744a" />
          {on > 0.5 && [0, 1, 2, 3].map((i) => <Vapour key={i} t={t} x={820 + i * 95} y={760 - ((t * 0.6 + i * 0.27) % 1) * 220} r={26} seed={i} o={Math.sin(((t * 0.6 + i * 0.27) % 1) * Math.PI)} />)}
        </Kitchen>
        <Pop t={t} a={wd(9, 'adult')} x={325} y={900} s={70} c={MARI} r={-3}>
          with an adult
        </Pop>
        <Swipe t={t} a={adult} c={MARI} />
        <Swipe t={t} a={inn} c="#5db4e0" />
      </g>
    );
  }
  if (s === 2) {
    /* inside the pan: the water leaves, the salt cannot */
    const lv = kf(t, [[inn, 170], [wd(9, 'leaves'), 230], [but, 560], [end, 822]], lin),
      wave = (y: number) => `M-300 -300H2300V${y}${[...Array(14)].map((_, i) => `Q${2300 - i * 186 - 93} ${y + (i % 2 ? 1 : -1) * (12 + 5 * sn(t, 1.4))} ${2300 - (i + 1) * 186} ${y}`).join('')}H-300Z`,
      grow = pr(t, but + 0.1, end + 0.1),
      v = fly(t, [[inn, 960, 420, 1.3], [ev, 960, 470, 1.08], [but, 960, 560, 1.1], [end, 960, 700, 1.3]]);
    return (
      <g>
        <Paint />
        <Place id="saltwater" v={v} d={1}>
          {/* warm from below */}
          <Glow x={960} y={1060} r={760} c="#ffdf9a" o={0.35 + 0.08 * sn(t, 1.3)} />
          {[...Array(20)].map((_, i) => {
            const q = (t * 0.5 + rnd(i * 5)) % 1;
            return <circle key={i} cx={80 + i * 92 + sn(t, 1.3, rnd(i)) * 12} cy={mix(1010, lv, q)} r={5 + 7 * q} fill="#fff" fillOpacity=".35" stroke="#fff" strokeWidth={2.5} opacity={Math.min(1, q * 6, (1 - q) * 8)} />;
          })}
          {/* the steel floor of the pan */}
          <path d="M-100 838Q960 806 2020 838V1200H-100Z" fill="#c4d6e4" stroke={INKY} strokeWidth={6} />
          <path d="M-100 872Q960 842 2020 872V904Q960 872 -100 904Z" fill="#fff" opacity={0.75} />
          <path d="M-100 1010Q960 984 2020 1010V1200H-100Z" fill="#a7bed0" />
          {/* the floor stays under water until the water is nearly gone */}
          <path d="M-100 838Q960 806 2020 838V1200H-100Z" fill="#6fc3dd" opacity={0.55 * (1 - cl((lv - 560) / 250))} />
          <clipPath id="air9">
            <path d={wave(lv)} />
          </clipPath>
          <g clipPath="url(#air9)">
            <Pic id="kitchen_blur" x={-300} y={-300} w={2600} />
            <rect x={-300} y={-300} width={2600} height={2000} fill="#fff8e6" opacity={0.45} />
          </g>
          <path d={wave(lv)} fill="none" stroke="#ffffff" strokeWidth={9} opacity={0.95} />
          {/* water, leaving. Nobody can see it: that is why it is dotted */}
          {[...Array(13)].map((_, i) => {
            const q = (t * 0.42 + rnd(i * 3)) % 1,
              x = 110 + ((i * 547) % 1720);
            return <Vapour key={i} t={t} x={x} y={mix(lv + 10, lv - 620, q)} r={48} seed={i} o={Math.min(1, q * 7, (1 - q) * 3)} />;
          })}
          {[...Array(64)].map((_, i) => {
            const [cx, cy] = POT[i % 8],
              x0 = 40 + rnd(i * 3) * 1840,
              y0 = Math.min(lv + 50, 780) + rnd(i * 7) * Math.max(20, 780 - lv - 50), // dissolved salt is in the water, never in the steel
              g = pr(t, but + 0.1 + rnd(i * 9) * 0.8, end - 0.5 + rnd(i * 9) * 0.5, eio);
            return <Speck key={i} t={t} x={mix(x0, cx, g) + sn(t, 3, rnd(i)) * 12 * (1 - g)} y={mix(y0, cy, g) + sn(t, 2.4, rnd(i * 2)) * 10 * (1 - g)} r={17 * (1 - 0.5 * g)} seed={i} look={sn(t, 1.2, rnd(i))} feel={t < but ? 'calm' : 'shh'} o={1 - pr(g, 0.85, 1)} />;
          })}
          {POT.map(([x, y], i) => {
            const k = pr(t, not - 0.2 + i * 0.09, end - 0.1 + i * 0.02, back) * grow;
            return k <= 0.02 ? null : <Grain key={i} t={t} kind="salt" x={x} y={y} r={76 * k} seed={i} feel="shock" look={sn(t, 0.9, i * 0.2)} ly={-0.6} rot={(1 - k) * 60 + sn(t, 0.5, i * 0.3) * 4} />;
          })}
        </Place>
        <Pop t={t} a={ev - 0.05} b={but} x={960} y={190} s={160} c={MARI}>
          evaporation
        </Pop>
        <Pop t={t} a={not - 0.02} b={end - 0.02} x={960} y={190} s={150} c="#ffffff">
          salt stays!
        </Pop>
        <Scale />
        <Swipe t={t} a={inn} c="#5db4e0" />
        <Swipe t={t} a={end} />
      </g>
    );
  }
  const white = wd(9, 'white'),
    v = knock(fly(t, [[end, 960, 700, 1.5], [white, 960, 640, 1.2], [guilty, 960, 620, 1.08], [LE(9) + 0.7, 960, 620, 1.12]]), t, guilty, 16, 0.35);
  return (
    <g>
      <Paint />
      <Place id="kitchen_blur" v={v} d={1}>
        <Girl t={t} id="innocent" x={1640} y={1130} gh={860} mood="laugh" lx={-0.7} ly={0.4} />
        <Pan t={t} x={900} y={980} w={1240} fill={0} />
        {t > white - 0.1 && <polygon points={`860,-200 1060,-200 ${1480 + sn(t, 3) * 30},960 ${340 + sn(t, 3) * 30},960`} fill="#fffbe0" opacity={0.6 * pr(t, white - 0.1, white + 0.1)} />}
        {[...Array(9)].map((_, i) => {
          const up = pr(t, white + i * 0.04, white + 0.25 + i * 0.04, back);
          return <Grain key={i} t={t} kind="salt" legs x={i < 4 ? 398 + i * 108 : i > 4 ? 1078 + (i - 5) * 108 : 900} y={(i % 2 ? 950 : 972) - 26 * hump(t, white + i * 0.04, white + 0.35 + i * 0.04)} r={i === 4 ? 92 : 58} seed={i} feel={t < white ? 'pure' : t < guilty ? 'shock' : 'sad'} arm={up > 0.3 ? 'up' : 'down'} look={sn(t, 1.4, i * 0.13) * 0.6} ly={-0.3} />;
        })}
        {[0, 1, 2].map((i) => <Glint key={i} t={t} a={white + 0.1 + i * 0.2} x={470 + i * 430} y={i === 1 ? 690 : 800} r={i === 1 ? 60 : 70} />)}
      </Place>
      <Score t={t} a={white - 0.4} b={LE(9) + 0.7} n={3} hit={guilty} x={960} y={130} />
      <Pop t={t} a={guilty - 0.02} x={960} y={290} s={150} c={MARI}>
        got you!
      </Pop>
      <Swipe t={t} a={end} />
    </g>
  );
};

/* 10  At six, Grandmother walks in. Four clean little bowls ... something has happened. */
const ROW: {x: number; kinds: Kind[]; band: string; sign: string; w: string}[] = [
  {x: 420, kinds: ['pea'], band: MARI, sign: 'chickpeas', w: 'Four'},
  {x: 780, kinds: [], band: RASP, sign: 'pins', w: 'clean'},
  {x: 1140, kinds: ['sand'], band: '#5db4e0', sign: 'sand', w: 'little'},
  {x: 1500, kinds: ['salt'], band: '#8fc46a', sign: 'not for dinner', w: 'bowls'},
];
const S10: React.FC<T> = ({t}) => {
  const six = wd(10, 'six'),
    walk = wd(10, 'walks'),
    four = wd(10, 'Four') - 0.14,
    row = wd(10, 'perfect'),
    that = wd(10, 'And', 1) - 0.12,
    knows = wd(10, 'knows') - 0.25,
    some = wd(10, 'something'),
    hap = wd(10, 'happened'),
    rec = 115.4;
  const s = shot(t, [four, that, rec]);
  if (s === 0) {
    const open = pr(t, wd(10, 'Grandmother') - 0.2, walk, back),
      gw = pr(t, walk - 0.1, four + 0.4, lin),
      run = pr(t, six + 0.2, walk + 0.35, ei),
      v = fly(t, [[L(10) - 0.4, 780, 560, 1.12], [six, 820, 560, 1.18], [walk, 960, 580, 1.14], [four, 960, 600, 1.26]]);
    const gr = <Granny t={t} x={960} y={mix(925, 1010, gw)} h={mix(560, 760, gw)} walk={1} bag={1} />;
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} gran={t < wd(10, 'Grandmother') - 0.18 ? 1 : 0} gx={890} open={open} inside={gw < 0.35 ? gr : null}>
          {gw >= 0.35 && (
            <g>
              <Shadow x={970} y={1010} w={130} />
              {gr}
            </g>
          )}
          {run < 1 && (
            <g>
              <Shadow x={mix(1430, 2250, run)} y={1052} w={150} h={16} />
              <Girl t={t} id="sneak" x={mix(1430, 2250, run)} y={1056 - Math.abs(Math.sin(run * 16)) * 40} gh={820} mood="shock" lx={-0.8} a={6 * run} />
            </g>
          )}
        </Hall>
        <Clock t={t} x={400} y={540} r={300 * (1 - pr(t, walk + 0.2, walk + 0.5, ei))} h={hour(t)} left={1} six={1} shake={hump(t, six, six + 0.9)} />
        <Pop t={t} a={six} b={walk + 0.2} x={400} y={950} s={120} c={MARI} r={-3}>
          ding dong!
        </Pop>
        <Swipe t={t} a={four} />
      </g>
    );
  }
  if (s === 1 || s === 2) {
    const meet = s === 2,
      g = {id: 'innocent' as const, x: meet ? 640 : 960, y: GY - 20, gh: GH},
      v = meet
        ? fly(t, [[that, 960, 560, 1.03], [knows, 950, 565, 1.06], [some, 930, 565, 1.08], [hap + 0.5, 960, 565, 1.04], [rec, 950, 575, 1.08]])
        : fly(t, [[four, 960, 760, 1.12], [row, 960, 760, 1.18], [row + 0.4, 1230, 780, 1.34], [that, 1260, 790, 1.4]]),
      [ex, ey] = spot(g, 365, 600);
    const bag = 1 - pr(t, some, hap + 0.5, eio);
    return (
      <g>
        <Paint />
        <Window t={t} v={v}>
          <Behind y={WT}>
            <Girl t={t} {...g} mood={meet && t > hap ? 'worry' : 'happy2'} lx={meet ? (t > knows ? 0.9 : -0.3) : sn(t, 1.8) * 0.8} ly={meet ? 0 : -0.7} a={sn(t, 2.2) * 0.8} />
            <g transform={`translate(${spot(g, 170, -48).join(' ')}) scale(4.6)`}>
              <Halo t={t} y={0} p={meet ? 1 - pr(t, hap, hap + 0.2) : popIn(t, row)} />
            </g>
            {/* flour from the shelf, still on her elbow */}
            {meet && [...Array(16)].map((_, i) => <circle key={i} cx={ex - 14 + (rnd(i) - 0.5) * 60} cy={ey - 30 + (rnd(i * 3) - 0.5) * 84} r={5 + 6 * rnd(i * 5)} fill={i % 3 ? '#fff' : '#f2ab30'} stroke={i % 3 ? '#9fb9cc' : '#a96a12'} strokeWidth={1.6} />)}
          </Behind>
          {ROW.map((b, i) => {
            const a = wd(10, b.w) - 0.1,
              p = popIn(t, a, 0.4),
              x = meet ? 250 + i * 262 : b.x;
            return (
              <g key={i} transform={`translate(0 ${(1 - pr(t, a, a + 0.2, eo)) * -300})`} opacity={cl(p * 3)}>
                <Puff t={t} a={a + 0.18} x={x} y={1046} r={210} n={8} />
                <Bowl x={x} y={1050} w={meet ? 230 : 310} band={b.band} sign={b.sign} a={hump(t, a + 0.2, a + 0.5) * (i % 2 ? 5 : -5)}>
                  {b.kinds.length ? <Heap t={t} w={(meet ? 230 : 310) * 0.88} h={meet ? 62 : 88} kinds={b.kinds} n={60} feel={i === 0 ? 'joy' : 'calm'} /> : <Cushion t={t} x={0} y={meet ? 14 : 20} s={meet ? 0.62 : 0.84} n={7} />}
                </Bowl>
              </g>
            );
          })}
          {meet && (
            <g>
              <Granny t={t} x={mix(1900, 1520, pr(t, that, that + 0.6, eo))} y={1210} h={1060} flip bag={bag} walk={0.25} />
              <Glint t={t} a={some - 0.1} x={ex - 10} y={ey - 30} r={90} />
              <Glint t={t} a={hap + 0.2} x={ex - 10} y={ey - 30} r={90} />
            </g>
          )}
        </Window>
        {meet && t > knows && (
          <g transform={`translate(1090 280) scale(${popIn(t, knows, 0.35)})`} {...lines} strokeWidth={6}>
            <circle cx={236} cy={150} r={22} fill="#fff" />
            <circle cx={286} cy={196} r={12} fill="#fff" />
            <path d="M-190 90Q-270 80 -250 0Q-280 -90 -180 -110Q-140 -200 -30 -170Q60 -220 140 -150Q250 -140 240 -40Q290 40 210 90Q160 160 60 128Q-40 180 -110 126Q-160 140 -190 90Z" fill="#fff" />
            <clipPath id="think">
              <path d="M-190 90Q-270 80 -250 0Q-280 -90 -180 -110Q-140 -200 -30 -170Q60 -220 140 -150Q250 -140 240 -40Q290 40 210 90Q160 160 60 128Q-40 180 -110 126Q-160 140 -190 90Z" />
            </clipPath>
            <g clipPath="url(#think)" stroke="none">
              <Girl t={t} id="elbow" x={90} y={330} gh={440} mood="calm" />
            </g>
            {JARS.map((j, i) => {
              const q = pr(t, some + 0.1, hap + 0.3, ei);
              return <Jar key={i} t={t} kind={j.kind} x={-120 + (i % 2) * 4 - q * (120 - i * 40)} y={mix(112 - j.from * 52, 100, q)} w={68} a={q * (i % 2 ? 80 : -70)} />;
            })}
          </g>
        )}
        <Pop t={t} a={hap + 0.55} b={rec - 0.05} x={1040} y={620} s={130} c={MARI} r={-5}>
          oops!
        </Pop>
        <Swipe t={t} a={four} />
        <Swipe t={t} a={that} c="#5db4e0" />
        <Swipe t={t} a={rec} />
      </g>
    );
  }
  return (
    <g>
      <Paint />
      <Place id="kitchen_blur" v={{cx: 960 + sn(t, 9) * 20, cy: 540, z: 1.12}} d={1}>
        {(['pea', 'salt', 'sand', 'pea'] as const).map((k, i) => (
          <Grain key={i} t={t} kind={k} legs x={[150, 330, 1590, 1770][i]} y={1060} r={70} seed={i} feel="joy" arm="wave" dir={i < 2 ? 1 : -1} up={18 * Math.abs(sn(t, 0.9, i * 0.25))} />
        ))}
      </Place>
      <Recap
        t={t}
        a={rec}
        rows={['Find how the parts of a mixture differ.', 'Magnet: steel pins. Sieving: bigger chickpeas.', 'Sedimentation, then decantation: sand and water.', 'Filtration: paper stops sand, not dissolved salt.', 'Evaporation: the water leaves, the salt stays.']}
      />
      <Swipe t={t} a={rec} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [RASP, 960, 540]},
  {C: S2, from: ['#5db4e0', 960, 540]},
  {C: S3, from: [RASP, 960, 540]},
  {C: S4, from: [MARI, 960, 540]},
  {C: S5, k: 'zoom'},
  {C: S6, from: ['#5db4e0', 960, 540]},
  {C: S7, from: [MARI, 960, 540]},
  {C: S8, k: 'cut'},
  {C: S9, from: ['#5db4e0', 1050, 640]},
  {C: S10, from: [MARI, 960, 540]},
];
