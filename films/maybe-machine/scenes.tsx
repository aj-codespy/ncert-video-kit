// "Five Heads in a Row. Is Tails Due?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Layer, Poof, Pop, Rays, Recap, Sparks, Streaks, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene} from '@kit';
import {
  AFTER5, Air, BLUE, CROWD10, CROWD100, CROWD1000, Card, Clock, CoinGuy, Cup, Deck, Disc, Dish, FIRE, Flag, Foam, Fork, Frac, HEADS, HOME, Hut, INK, Iris, Jam, Kid, LAND, Machine, Magnifier, Mini, NAVY, PINK, PX, PY, Page, Paint, Post, SPARE10, SPARE1000,
  Samosa, Scales, Scissors, Sh, Source, Spin, Stage, Stamp, Table, Think, Tree, Txt, Whale, at, hue, hump, lin, node, onPath, popIn, side, walkBob, type Side,
} from './cast';

type T = {t: number};
const HUTS = ['#ff8fb4', '#5ec4f2', '#ffc244', '#9b7be8', '#5ccfa8', '#ff9f5a', '#5ec4f2', '#ff8fb4', '#ffc244'];
/** what somebody says out loud, in a bubble whose tail ends at tx, ty */
const Say: React.FC<{t: number; a: number; b?: number; x: number; y: number; tx: number; ty: number; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, tx, ty, s = 56, c = NAVY, children}) => {
  if (t < a || t > b) return null;
  const k = popIn(t, a) * (1 - pr(t, b - 0.18, b, ei)),
    w = children.length * s * 0.58 + s * 1.3,
    d = Math.sign(tx - x) || 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <path d={`M${d * w * 0.12} ${s * 0.6}L${tx - x} ${ty - y}L${d * w * 0.3} ${s * 0.5}Z`} fill="#fff" />
      <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.9} rx={s * 0.8} fill="#fff" />
      <path d={`M${d * w * 0.13} ${s * 0.72}L${d * w * 0.29} ${s * 0.6}`} stroke="#fff" strokeWidth={14} />
      <g stroke="none">
        <Txt x={0} y={s * 0.36} s={s} c={c}>
          {children}
        </Txt>
      </g>
    </g>
  );
};
/** the whole dining room at lunch: people stand behind the table, plates stand on it */
const LX = 960,
  LY = 836;

/* 0  Five days, five tosses, five heads ... tails must be due. Or is it? */
const S0: React.FC<T> = ({t}) => {
  const cutA = wd(0, 'And') - 0.18,
    cutB = wd(0, 'So') - 0.15,
    hit = (i: number) => wd(0, 'heads') - 0.28 + i * 0.13,
    page = (i: number) => 0.12 + i * 0.13;
  if (t < cutA) {
    const v = knock(knock(fly(t, [[0, 960, 420, 1.5], [1.3, 960, 540, 1.06], [cutA, 960, 560, 1.12]]), t, hit(0), 12), t, hit(4), 20);
    return (
      <g>
        <Paint />
        <Stage id="skylight" v={v} />
        <Rays x={960} y={120} c="#fff6d8" o={0.35} a={t * 3} />
        <Layer v={v}>
          <path d="M-60 330Q960 470 1980 330" stroke={INK} strokeWidth={11} fill="none" />
          <path d="M-60 330Q960 470 1980 330" stroke="#ffd052" strokeWidth={6} fill="none" />
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 270 + i * 345,
              y = 580 + (i === 2 ? 26 : i % 4 ? 16 : -14),
              q = popIn(t, page(i), 0.4),
              up = wd(0, 'five', 2) - 0.1 + i * 0.1,
              f = cl((t - up) / (hit(i) - up));
            return (
              <g key={i}>
                <g transform={`translate(${x} ${y - 170}) rotate(${sn(t, 1.7, i * 0.21) * 3 + (1 - q) * -40}) translate(0 170)`}>
                  <Page t={t} x={0} y={0} s={1.42} k={q} n={i + 1} s1={t > hit(i) ? 'H' : null} />
                </g>
                {t > up && t < hit(i) && <Spin t={t} x={x} y={y + 40 - 2200 * f * (1 - f)} r={96 + 40 * hump(t, up, hit(i))} ang={f * 1440} />}
                <Poof t={t} a={hit(i)} x={x} y={y + 40} r={84} n={8} c="#fff6d8" seed={i} />
              </g>
            );
          })}
        </Layer>
        {t < 1.35 && <Spin t={t} x={mix(960, 1010, t)} y={kf(t, [[0, 560], [0.35, 600], [1.3, -160]], ei)} r={mix(430, 60, pr(t, 0.1, 1.3))} ang={-30 + 900 * Math.pow(t, 1.5)} feel="wow" />}
        <Pop t={t} a={hit(2)} b={cutA} x={960} y={150} s={132} c="#ffffff" edge={BLUE}>
          FIVE HEADS!
        </Pop>
      </g>
    );
  }
  if (t < cutB) {
    const v = fly(t, [[cutA, 800, 560, 1.32], [wd(0, 'last'), 820, 540, 1.42], [cutB, 850, 520, 1.5]]),
      bite = (i: number) => [wd(0, 'five', 4), wd(0, 'times'), wd(0, 'brother'), wd(0, 'ate'), wd(0, 'last') + 0.25][i],
      mouth = at('brochew', 640, 1090, 780, 254, 211),
      chew = [0, 1, 2, 3, 4].some((i) => t > bite(i) + 0.3 && t < bite(i) + 0.55);
    return (
      <g>
        <Paint />
        <Stage id="dining" v={v}>
          <Kid t={t} id="girlshock" x={1180} y={1090} gh={740} mood={t > wd(0, 'last') ? 'shock' : 'worry'} lx={-0.8} ly={0.1} />
          <Kid t={t} id="brochew" x={640} y={1090 + (chew ? 5 : 0)} gh={780} mood={chew ? 'happy' : 'happy2'} lx={0.5} ly={0.4} a={sn(t, 1.2) * 1.5} seed={0.2} />
          <Table x={LX} y={LY} w={1500} />
          <Dish t={t} x={930} y={LY - 8} s={0.95} ball={t < bite(4) ? popIn(t, cutA) : 0} drop={t > bite(4)} />
          {[0, 1, 2, 3, 4].map((i) => {
            const b = bite(i),
              q = pr(t, b, b + 0.34, lin),
              n = popIn(t, b + 0.42);
            return (
              <g key={i}>
                {t > b && q < 1 && <Jam t={t} x={mix(930, mouth[0], q)} y={mix(LY - 42, mouth[1], q) - 520 * q * (1 - q)} r={44 * (1 - q * 0.55)} />}
                {n > 0 && <Cup x={(i % 2 ? 9 : 0) + 330 + sn(t, 0.9, i * 0.1) * i} y={LY + 6 - i * 38 - (1 - Math.min(1, n)) * 120} s={1.25} a={(i % 2 ? 4 : -3) + sn(t, 1.1) * i * 0.5} />}
              </g>
            );
          })}
        </Stage>
        <Air t={t} />
      </g>
    );
  }
  const q = wd(0, 'Or') - 0.05,
    due = wd(0, 'tails'),
    v = fly(t, [[cutB, 1010, 560, 1.2], [due, 1000, 500, 1.3], [q, 1120, 470, 1.46], [LE(0) + 0.4, 1150, 460, 1.56]]);
  const [px, py] = at('girlsure', 760, 1096, 800, 650, 128);
  return (
    <g>
      <Paint />
      <Stage id="dining" v={v}>
        <Kid t={t} id="brochew" x={330} y={1086} gh={700} mood="sly" lx={0.9} />
        <Kid t={t} id="girlsure" x={760} y={1096} gh={800} mood={t > q ? 'calm' : 'happy2'} lx={0.8} ly={t > q ? 0 : -0.5} a={sn(t, 2.1) * 0.8} />
        <Table x={LX} y={LY} w={1500} />
        <Dish t={t} x={1330} y={LY - 6} s={0.95} lid={0} />
        <Cup x={330} y={LY + 6} s={1.2} />
        {[1, 2, 3, 4].map((i) => (
          <Cup key={i} x={330 + (i % 2) * 9} y={LY + 6 - i * 37} s={1.2} a={i % 2 ? 4 : -3} />
        ))}
        <Think t={t} x={1290} y={262} s={1.05} k={popIn(t, due - 0.25) * (1 - pr(t, q - 0.1, q + 0.15))} tx={880} ty={330}>
          <g transform="translate(6 4)">
            <Glow x={0} y={0} r={190} c="#ffe07a" o={0.8} />
            <Disc t={t} r={86} s="T" feel="joy" />
            <path d="M-58 -78L-70 -142L-34 -112L0 -156L34 -112L70 -142L58 -78Q0 -62 -58 -78Z" fill="url(#gGold)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </g>
        </Think>
        <g transform={`translate(0 ${-Math.abs(sn(t, 1.4)) * 20})`}>
          <CoinGuy t={t} x={px + 8} y={py + 8} r={62} s="H" feel={t > q ? 'hm' : 'calm'} arms={t > q + 0.2 ? 'shrug' : 'down'} lx={t > q ? 0 : -1} />
        </g>
      </Stage>
      <Air t={t} />
      <Pop t={t} a={due} b={q - 0.05} x={1330} y={530} s={104} c="#fff" edge={PINK}>
        TAILS IS DUE!
      </Pop>
      <Pop t={t} a={q + 0.1} x={1530} y={250} s={210} c={GOLD}>
        ?
      </Pop>
    </g>
  );
};

/* 1  The house rules are simple ... Grandmother guards the plate. */
const S1: React.FC<T> = ({t}) => {
  const one = wd(1, 'one'),
    cutA = wd(1, 'He') - 0.18,
    cutB = wd(1, 'Grandmother') - 0.2;
  if (t < cutA) {
    const v = fly(t, [[L(1) - 0.4, 960, 330, 1.08], [wd(1, 'simple'), 960, 420, 1.1], [one - 0.2, 960, 620, 1.36], [cutA, 960, 640, 1.56]]),
      lid = pr(t, one - 0.1, one + 0.55, back) * 330;
    return (
      <g>
        <Paint />
        <Stage id="dining" v={v}>
          <Glow x={960} y={760} r={520} c="#ffe48a" o={cl(lid / 200)} />
          {lid > 40 && <Rays x={960} y={780} n={12} r={1500} c="#fff0b0" o={0.6 * cl(lid / 300)} a={t * 14} />}
          <Kid t={t} id="girlsure" x={470} y={1096} gh={760} mood="happy2" lx={0.9} ly={0.5} />
          <Kid t={t} id="brotheory" x={1440} y={1090} gh={740} mood="happy2" lx={-0.9} ly={0.5} seed={0.1} />
          <Table x={LX} y={LY} w={1400} />
          <Dish t={t} x={960} y={LY - 4} s={1.25} lid={lid} tilt={cl(lid / 330) * 8 * sn(t, 2.2)} />
          {/* the house rules hang from the lamp */}
          <g transform={`translate(960 ${mix(-160, 396, pr(t, L(1) - 0.2, L(1) + 0.55, back)) - pr(t, one - 0.7, one - 0.1, ei) * 620}) rotate(${sn(t, 2.1) * 3})`}>
            <path d="M-150 -104V-330M150 -104V-330" stroke={INK} strokeWidth={8} />
            <Card x={0} y={0} w={560} h={230}>
              <Txt x={0} y={-34} s={58} c={PINK}>
                HOUSE RULES
              </Txt>
              {[0, 1].map((i) => (
                <g key={i} transform={`translate(${-150 + i * 300} 48)`}>
                  <Disc t={t} r={48} s={i ? 'T' : 'H'} plain />
                </g>
              ))}
              <Jam t={t} x={0} y={50} r={36} />
            </Card>
          </g>
        </Stage>
        <Air t={t} />
        <Sparks t={t} n={lid > 100 ? 12 : 0} x={600} y={260} w={720} h={500} c="#fff" r={24} />
      </g>
    );
  }
  if (t < cutB) {
    const h = wd(1, 'heads'),
      ta = wd(1, 'tails'),
      de = wd(1, 'decides'),
      v = fly(t, [[cutA, 780, 560, 1.12], [h + 0.5, 830, 540, 1.16], [ta, 1090, 540, 1.16], [de, 960, 560, 1.12], [cutB, 960, 580, 1.24]]),
      bow = hump(t, h, h + 0.9) - hump(t, ta, ta + 0.9);
    return (
      <g>
        <Paint />
        <Stage id="veranda" v={v}>
          <g opacity={0.34}>
            <path d="M-100 -60H960V1200H-100Z" fill="#7fd0ff" />
            <path d="M960 -60H2020V1200H960Z" fill="#ff9cc0" />
          </g>
          <Sh x={400} y={1024} w={170} />
          <Kid t={t} id="brotheory" x={400} y={1020} gh={690} mood={t > h ? 'happy2' : 'sly'} lx={0.6} a={sn(t, 0.7) * (t > h && t < h + 1 ? 2 : 0.6)} seed={0.1} />
          <Sh x={1500} y={1024} w={170} />
          <Kid t={t} id="girlsure" x={1500} y={1020} gh={700} flip mood={t > ta ? 'happy2' : 'calm'} lx={0.6} a={sn(t, 0.7) * (t > ta && t < ta + 1 ? 2 : 0.6)} />
          <g transform={`translate(640 ${360 + sn(t, 2.2) * 8}) rotate(${sn(t, 3) * 5}) scale(${popIn(t, h - 0.05)})`}>
            <Disc t={t} r={118} s="H" plain />
          </g>
          <g transform={`translate(1262 ${330 + sn(t, 2.2, 0.4) * 8}) rotate(${sn(t, 3, 0.4) * 5}) scale(${popIn(t, ta - 0.05)})`}>
            <Disc t={t} r={118} s="T" plain />
          </g>
          <g transform={`rotate(${-bow * 12} 960 1000)`}>
            <CoinGuy t={t} x={960} y={1004} r={128} s={t > ta && t < de - 0.4 ? 'T' : 'H'} feel="calm" arms={t > de - 0.3 ? 'hat' : 'hold'} lx={-bow} ly={0.2} up={hump(t, de - 0.4, de) * 60} />
          </g>
          <Poof t={t} a={de} x={960} y={1004} r={130} n={9} c="#fff" />
        </Stage>
        <Pop t={t} a={h} b={ta - 0.3} x={400} y={128} s={104} edge={BLUE}>
          HEADS
        </Pop>
        <Pop t={t} a={ta} b={de - 0.1} x={1590} y={128} s={104} edge={PINK}>
          TAILS
        </Pop>
      </g>
    );
  }
  const g = wd(1, 'guards'),
    sl = pr(t, cutB - 0.1, g + 0.1, back),
    v = knock(fly(t, [[cutB, 960, 540, 1.3], [LE(1) + 0.6, 960, 600, 1.52]]), t, g + 0.25, 10),
    look = kf(t, [[g + 0.3, 0], [g + 0.6, -1], [g + 1.0, -1], [g + 1.3, 1]]);
  return (
    <g>
      <Paint />
      <Stage id="dining" v={v}>
        <Kid t={t} id="granguard" x={mix(2300, 960, sl)} y={1092} gh={760} mood={t > g ? 'sly' : 'calm'} lx={look} a={(1 - sl) * 6} />
        <Table x={LX} y={LY} w={1400} />
        <Dish t={t} x={960} y={LY - 4} s={1.15} lid={(1 - pr(t, g - 0.05, g + 0.25, ei)) * 900} />
        <Poof t={t} a={g + 0.24} x={960} y={LY} r={110} n={12} c="#fff" />
        <CoinGuy t={t} x={1330} y={LY + 14} r={64} s="H" feel={look > 0.3 ? 'wow' : 'calm'} arms={t > g ? 'hat' : 'down'} lx={-1} />
      </Stage>
      <Air t={t} />
    </g>
  );
};

/* 2  On day six she comes prepared ... except the coin. */
const S2: React.FC<T> = ({t}) => {
  const cutA = wd(2, 'and') - 0.2,
    cutB = wd(2, 'Everybody') - 0.12,
    dive = wd(2, 'except') - 0.05;
  if (t < cutA) {
    const walk = pr(t, L(2) - 0.3, wd(2, 'prepared') + 0.2, lin),
      x = mix(-160, 700, walk),
      bob = walkBob(t, walk < 1 ? 1 : 0),
      f = wd(2, 'fork') - 0.1,
      [hx, hy] = at('girlsure', x, 1030 - bob, 720, 640, 140),
      v = fly(t, [[L(2) - 0.4, 780, 560, 1.12], [wd(2, 'prepared'), 830, 560, 1.18], [cutA, 960, 590, 1.27]]);
    const put = pr(t, f, f + 0.4, eio);
    return (
      <g>
        <Paint />
        <Stage id="dining" v={v}>
          <Table x={1290} y={860} w={840} />
          <Dish t={t} x={1290} y={852} s={0.95} lid={0} />
          <g transform={`translate(1070 372) rotate(${sn(t, 2.6) * 2})`}>
            <Page t={t} x={0} y={0} s={1.25} k={popIn(t, wd(2, 'day') - 0.1)} n={6} />
          </g>
          <Sh x={x} y={1034} w={160} />
          <Kid t={t} id="girlsure" x={x} y={1030 - bob} gh={720} mood="happy2" lx={0.7} ly={-0.1} a={sn(t, 0.87) * 1.6 * (walk < 1 ? 1 : 0)} />
          <Fork x={mix(hx, 1040, put)} y={mix(hy - 90, 868, put) - 150 * hump(t, f, f + 0.4)} a={mix(12, 92, put)} s={mix(1.5, 1.05, put)} />
          <Sparks t={t} n={7} x={hx - 90} y={hy - 230} w={180} h={200} c="#fff" r={26} />
        </Stage>
        <Air t={t} />
      </g>
    );
  }
  if (t < cutB) {
    const s = wd(2, 'speech') - 0.45,
      run = pr(t, s, s + 0.95, ei);
    return (
      <g>
        <Paint />
        <Stage id="dining_blur" v={fly(t, [[cutA, 900, 560, 1.1], [cutB, 1040, 560, 1.22]])} />
        <Layer v={fly(t, [[cutA, 900, 540, 1.02], [cutB, 990, 540, 1.1]])}>
          <Kid t={t} id="girlsure" x={420} y={1500} gh={1220} mood="happy2" lx={0.4} a={sn(t, 1.4) * 1.4} />
          <path d="M-200 900H2200V1300H-200Z" fill="url(#gCloth)" stroke={INK} strokeWidth={6} />
          <ellipse cx={1500} cy={905} rx={190} ry={16} fill="#4a3358" opacity={0.14} />
          <Dish t={t} x={1540} y={890} s={1.1} lid={0} />
          {/* a short speech */}
          <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
            {[...Array(13)].map((_, i) => {
              const q = cl(run * 14 - i),
                x0 = 620 + i * 118;
              return q <= 0 ? null : (
                <g key={i} transform={`translate(${x0} ${908 + (i % 2) * 7}) scale(${q} 1) skewX(-14)`}>
                  <path d={`M0 ${i % 2 ? 0 : 12}L122 ${i % 2 ? 12 : 0}V${92 + (i % 2 ? 12 : 0)}L0 ${92 + (i % 2 ? 0 : 12)}Z`} fill={i % 2 ? '#f0e8f8' : '#fff'} />
                  {[0, 1, 2].map((j) => (
                    <path key={j} d={`M16 ${32 + j * 22}H${96 - ((i * 7 + j * 13) % 26)}`} stroke="#b9a9d2" strokeWidth={6} />
                  ))}
                  <Txt x={102} y={30} s={22} c={PINK}>
                    {i + 1}
                  </Txt>
                </g>
              );
            })}
          </g>
          <CoinGuy t={t} x={1170} y={930} r={70} s="H" feel="wow" arms="up" lx={-0.5} up={hump(t, s + 0.45, s + 0.9) * 150} />
        </Layer>
      </g>
    );
  }
  const v = fly(t, [[cutB, 960, 500, 1.12], [wd(2, 'due'), 960, 520, 1.2], [dive, 960, 620, 1.3], [dive + 0.55, 960, 742, 5]]),
    p = pr(t, dive + 0.15, dive + 0.62, ei),
    nod = (i: number) => sn(t, 0.62, i * 0.15) * 2.4,
    v2 = fly(t, [[dive, 960, 760, 1.7], [LE(2) + 0.5, 960, 640, 1.16]]);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Stage id="dining" v={{...v, z: Math.min(v.z, 1.9)}} />
          <Layer v={v}>
            {(
              [
                ['brotheory', 380, 0.1],
                ['granguard', 800, 0.4],
                ['girlsure', 1190, 0.6],
              ] as const
            ).map(([id, x, s], i) => (
              <g key={id}>
                <Kid t={t} id={id} x={x} y={1092} gh={740} mood="happy2" a={nod(i)} seed={s} lx={0.2} />
                <g transform={`translate(${[300, 790, 1130][i]} ${[190, 215, 190][i] + sn(t, 1.9, i * 0.3) * 8}) scale(${popIn(t, wd(2, 'tails') - 0.35 + i * 0.16)})`}>
                  <circle r={92} fill="#fffdf8" stroke={INK} strokeWidth={6} />
                  <circle cx={46} cy={112} r={17} fill="#fffdf8" stroke={INK} strokeWidth={5} />
                  <Disc t={t} r={62} s="T" plain />
                </g>
              </g>
            ))}
            <Table x={LX} y={LY} w={1500} />
            <Dish t={t} x={1430} y={LY - 4} s={0.95} lid={0} />
            <Fork x={1160} y={LY + 8} a={92} />
            <CoinGuy t={t} x={960} y={LY + 14} r={84} s="H" feel="calm" lx={sn(t, 1.6)} />
          </Layer>
          <Air t={t} />
        </g>
      )}
      <Iris id="i2" x={960} y={560} p={p} c={BLUE}>
        <Stage id="memory" v={v2}>
          <CoinGuy t={t} x={960} y={1010} r={118} s="H" feel="calm" arms="wave" lx={sn(t, 1.8)} seed={2} />
        </Stage>
        <Pop t={t} a={wd(2, 'coin') - 0.05} x={960} y={170} s={92} edge={NAVY}>
          nothing in here
        </Pop>
      </Iris>
    </g>
  );
};

/* 3  Up it goes, down it comes. Heads. Her brother chews very slowly ... */
const S3: React.FC<T> = ({t}) => {
  const up = wd(3, 'Up'),
    dn = wd(3, 'down'),
    hit = wd(3, 'Heads'),
    cutA = hit - 0.42,
    cutB = wd(3, 'Her') - 0.15;
  if (t < cutA) {
    const top = dn - 0.05,
      r = kf(t, [[up - 0.3, 330], [top, 58], [cutA, 900]], (x) => x),
      rr = t < top ? 58 + 272 * Math.pow(1 - pr(t, up - 0.3, top, lin), 2.2) : 58 + 900 * Math.pow(pr(t, top, cutA, lin), 2.6);
    const y = t < top ? mix(230, 1000, Math.pow(1 - pr(t, up - 0.3, top, lin), 2)) : mix(230, 560, Math.pow(pr(t, top, cutA, lin), 2)),
      v = fly(t, [[L(3) - 0.4, 960, 700, 1.5], [top, 960, 360, 1.06], [cutA, 960, 380, 1.24]]);
    return (
      <g>
        <Paint />
        <Stage id="skylight" v={v} />
        <Rays x={960} y={150} c="#fffbe6" o={0.5} a={t * 4} />
        {[...Array(6)].map((_, i) => {
          const q = ((t * 0.3 + i / 6) % 1) * 1.1;
          return <Glow key={i} x={300 + rnd(i) * 1300} y={1100 - q * 1200} r={60 + 40 * rnd(i * 3)} c="#ffffff" o={0.5} />;
        })}
        <Spin t={t} x={960} y={y} r={Math.max(rr, r * 0)} ang={(t - up) * 420 + (t > top ? Math.pow(t - top, 2) * 500 : 0)} feel="joy" />
      </g>
    );
  }
  if (t < cutB) {
    const v = knock(fly(t, [[cutA, 960, 520, 1.36], [hit, 960, 560, 1.4], [cutB, 960, 540, 1.24]]), t, hit - 0.06, 30, 0.6),
      f = pr(t, cutA, hit - 0.06, ei);
    return (
      <g>
        <Paint />
        <Stage id="dining" v={v}>
          <Kid t={t} id="girlshock" x={560} y={1090} gh={760} mood="shock" lx={0.7} ly={0.5} a={t > hit ? -3 : 0} />
          <Kid t={t} id="brochew" x={1400} y={1090} gh={740} mood={t > hit ? 'laugh' : 'calm'} lx={-0.8} ly={0.3} />
          <Table x={LX} y={LY} w={1500} />
          <Dish t={t} x={1290} y={LY - 4} s={0.85} lid={0} />
          {f < 1 ? <Spin t={t} x={960} y={mix(-200, LY - 100, f)} r={140} ang={f * 1080} /> : <CoinGuy t={t} x={960} y={LY + 16} r={128} s="H" feel="joy" arms="up" sq={hump(t, hit - 0.06, hit + 0.25) * 2} />}
          <Poof t={t} a={hit - 0.06} x={960} y={LY} r={130} n={16} c="#fff" />
        </Stage>
        <Pop t={t} a={hit} x={960} y={165} s={190} edge={BLUE}>
          HEADS
        </Pop>
      </g>
    );
  }
  const slow = wd(3, 'slowly'),
    offer = wd(3, 'enjoy') - 0.1,
    jaw = Math.abs(sn(t, 1.5)),
    v = fly(t, [[cutB, 900, 560, 1.04], [slow, 960, 520, 1.16], [LE(3) + 0.9, 980, 520, 1.24]]);
  const bx = 800,
    by = 1560,
    [fx, fy] = at('brochew', bx, by, 1240, 392, 232),
    o = pr(t, offer, offer + 0.6, eio);
  return (
    <g>
      <Paint />
      <Stage id="dining_blur" v={fly(t, [[cutB, 900, 540, 1.1], [LE(3) + 0.9, 1020, 540, 1.3]])} />
      <Layer v={v} d={0.8}>
        <g opacity={0.96}>
          <Kid t={t} id="girlshock" x={1520} y={1240} gh={860} mood={t > offer + 0.4 ? 'sour' : 'worry'} lx={-0.9} ly={-0.1} />
        </g>
      </Layer>
      <Layer v={v}>
        <Fork x={mix(fx + 6, fx + 150, o)} y={mix(fy - 120, fy - 60, o)} a={mix(4, 62, o)} s={2.1} />
        <g transform={`translate(0 ${jaw * 9})`}>
          <Kid t={t} id="brochew" x={bx} y={by} gh={1240} mood={t > offer ? 'sly' : jaw > 0.45 ? 'laugh' : 'happy'} lx={0.9} a={sn(t, 3) * 1.5} />
        </g>
        {[0, 1, 2].map((i) => {
          const q = (t * 0.45 + i / 3) % 1,
            [mx, my] = at('brochew', bx, by, 1240, 262, 216);
          return t < offer ? <circle key={i} cx={mx + 30 + q * 90 + i * 12} cy={my + q * q * 150} r={7 * (1 - q)} fill="#a9501c" stroke={INK} strokeWidth={2} /> : null;
        })}
        <Sparks t={t} n={8} x={bx - 300} y={by - 1330} w={700} h={420} c="#fff" r={26} />
      </Layer>
      <Pop t={t} a={wd(3, 'chews')} b={offer} x={1370} y={150} s={86} c="#fff" edge={BLUE}>
        mmm
      </Pop>
      <Pop t={t} a={slow} b={offer} x={1560} y={270} s={112} c="#fff" edge={BLUE}>
        mmmmm
      </Pop>
    </g>
  );
};

/* 4  Six heads! Either the coin is wrong, or her idea is wrong ... */
const S4: React.FC<T> = ({t}) => {
  const six = wd(4, 'Six'),
    cutA = wd(4, 'Either') - 0.15,
    idea = wd(4, 'idea'),
    cutB = wd(4, 'She') - 0.12,
    snap = wd(4, 'People') + 0.15;
  if (t < cutA) {
    let v = fly(t, [[L(4) - 0.4, 960, 660, 1.42], [cutA, 960, 600, 1.2]]);
    const h = (i: number) => six - 0.25 + i * 0.14;
    for (let i = 0; i < 6; i++) v = knock(v, t, h(i), 9, 0.25);
    return (
      <g>
        <Paint />
        <Stage id="veranda" v={v}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = 420 + i * 216,
              f = pr(t, h(i) - 0.35, h(i), ei);
            return (
              <g key={i}>
                {f > 0 && <CoinGuy t={t} x={x} y={mix(300, 1010, f)} r={92 + (i === 5 ? 22 : 0)} s="H" feel={i === 5 ? 'joy' : 'calm'} arms={i === 5 ? 'hat' : 'down'} seed={i + 1} sq={hump(t, h(i), h(i) + 0.25) * 2} hat={i === 5} />}
                <Poof t={t} a={h(i)} x={x} y={1010} r={90} n={7} c="#fff" seed={i} />
              </g>
            );
          })}
        </Stage>
        <Pop t={t} a={six + 0.15} x={960} y={190} s={170} edge={BLUE}>
          SIX HEADS!
        </Pop>
      </g>
    );
  }
  if (t < cutB) {
    const v = fly(t, [[cutA, 1060, 600, 1.28], [idea - 0.3, 900, 570, 1.14], [cutB, 850, 570, 1.13]]),
      sw = sn(t, 1.4) * 16,
      gx = 740,
      cx = 1230,
      nag = pr(t, wd(4, 'her') - 0.2, idea, back),
      tap = nag > 0 ? Math.max(0, sn(t, 0.42)) * 16 : 0,
      [mx, my] = [cx - 40 + sw, 740];
    return (
      <g>
        <Paint />
        <Stage id="veranda" v={v}>
          {/* a little stand for the suspect */}
          <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <Sh x={cx} y={1018} w={150} />
            <path d={`M${cx - 110} 1016L${cx - 84} 900H${cx + 84}L${cx + 110} 1016Z`} fill="url(#gStone)" />
            <ellipse cx={cx} cy={900} rx={100} ry={18} fill="#fffdf6" />
          </g>
          <CoinGuy t={t} x={cx} y={904} r={86} s="H" feel="calm" arms={t > wd(4, 'wrong') ? 'shrug' : 'hat'} lx={-0.7} />
          <Sh x={gx} y={1022} w={150} />
          <Kid t={t} id="girlpeer" x={gx} y={1018} gh={780} mood="sly" lx={t > idea - 0.1 ? -0.6 : 0.8} a={sn(t, 1.4) * 1.2} />
          <Magnifier id="mg4" x={mx} y={my} r={136} a={146}>
            <g transform="translate(30 6)">
              <Disc t={t} r={210} s="H" feel="calm" lx={-0.8} />
            </g>
          </Magnifier>
          {/* the other suspect is right behind her */}
          <g transform={`translate(${mix(-200, 330, nag) + tap} ${430 - tap * 0.4}) rotate(${tap * 0.5})`}>
            <Think t={t} x={0} y={0} s={1.02}>
              <Txt x={8} y={-46} s={44} c={NAVY}>
                HER IDEA
              </Txt>
              <g transform="translate(8 44)">
                <Disc t={t} r={74} s="T" feel="hm" lx={1} />
              </g>
            </Think>
            <path d="M196 60Q250 70 300 96" stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" />
            <path d="M196 60Q250 70 300 96" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
            <circle cx={308} cy={100} r={18} fill="#fff" stroke={INK} strokeWidth={5} />
          </g>
        </Stage>
        <Pop t={t} a={wd(4, 'coin') - 0.1} b={wd(4, 'or') - 0.05} x={1330} y={170} s={100} edge={BLUE}>
          the coin?
        </Pop>
      </g>
    );
  }
  const v = knock(fly(t, [[cutB, 960, 560, 1.18], [snap, 1010, 590, 1.3], [LE(4) + 0.5, 1040, 600, 1.42]]), t, snap, 8),
    fl = t > snap ? Math.pow(1 - cl((t - snap) / 0.5), 2) : 0;
  return (
    <g>
      <Paint />
      <Stage id="veranda" v={v}>
        {/* a police line-up of one */}
        <g stroke={INK} strokeWidth={6}>
          <path d="M700 330H1560V1000H700Z" fill="#fffdf6" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <path d={`M706 ${430 + i * 118}H1554`} stroke={i % 2 ? '#cfe3f3' : '#a9cdea'} strokeWidth={8} />
              <Txt x={758} y={418 + i * 118} s={34} c="#6f8db0">
                {`${50 - i * 10}`}
              </Txt>
            </g>
          ))}
        </g>
        <CoinGuy t={t} x={1140} y={1000} r={148} s="H" feel={t > snap - 0.4 ? 'joy' : 'calm'} arms="hold" lx={t > snap - 0.5 ? 0 : -0.8} />
        <Card x={1140} y={866} w={300} h={104} a={sn(t, 2) * 1.6}>
          <Txt x={0} y={18} s={52} c={PINK}>
            SUSPECT
          </Txt>
        </Card>
        <Sh x={430} y={1022} w={170} />
        <Kid t={t} id="girlsure" x={430} y={1018} gh={740} mood="sly" lx={0.9} a={sn(t, 1.6) * 1.3} />
        <Kid t={t} id="brochew" x={1740} y={1018} gh={640} mood="laugh" lx={-0.8} />
      </Stage>
      <rect width={1920} height={1080} fill="#fff" opacity={fl * 0.9} />
      {t > snap + 0.1 && (
        <g transform={`translate(${mix(960, 1560, pr(t, snap + 0.1, snap + 0.7, eo))} ${mix(540, 330, pr(t, snap + 0.1, snap + 0.7, eo))}) rotate(9) scale(${popIn(t, snap + 0.1, 0.5)})`}>
          <Card x={0} y={0} w={340} h={400}>
            <rect x={-140} y={-170} width={280} height={260} fill="#cfeaf8" stroke={INK} strokeWidth={4} />
            <g transform="translate(0 -30)">
              <Disc t={t} r={96} s="H" feel="joy" />
            </g>
            <Txt x={0} y={158} s={42} c={NAVY}>
              nice photo!
            </Txt>
          </Card>
        </g>
      )}
    </g>
  );
};

/* 5  Start with the word maybe ... Every maybe lives somewhere in between. */
const S5: React.FC<T> = ({t}) => {
  const mb = wd(5, 'maybe'),
    prob = wd(5, 'Probability'),
    z0 = wd(5, 'zero'),
    z1 = wd(5, 'one'),
    A = wd(5, 'The', 2) - 0.1,
    sam = wd(5, 'samosa') + 0.05,
    imp = wd(5, 'Impossible'),
    B = wd(5, 'It', 2) - 0.05,
    he = wd(5, 'heads'),
    ta = wd(5, 'tails'),
    cer = wd(5, 'Certain'),
    ev = wd(5, 'Every') - 0.1;
  const v = knock(
    knock(
      fly(t, [[L(5) - 0.4, 960, 560, 1.1], [prob, 960, 600, 1.12], [z1 + 0.3, 960, 610, 1.04], [A, 960, 610, 1.05], [A + 0.6, 430, 760, 1.56], [B - 0.1, 420, 760, 1.6], [B + 0.55, 1500, 740, 1.52], [ev, 1490, 740, 1.56], [ev + 1.4, 1000, 640, 1.2], [LE(5) + 0.5, 900, 610, 1.04]]),
      t, sam, 16,
    ),
    t, he, 12,
  );
  const f = cl((t - A) / (sam - A)),
    g = cl((t - B) / (he - B)),
    turned = pr(t, ta - 0.28, ta, lin),
    bye = pr(t, B - 0.35, B + 0.2, ei);
  return (
    <g>
      <Paint />
      <Stage id="pier" v={v}>
        <Deck t={t} ticks={pr(t, wd(5, 'measures'), z1 + 0.2)} nums={pr(t, ev + 0.6, ev + 1.4)} />
        {/* the word itself stands on the pier, not very steadily */}
        {t < z0 &&
          [...'MAYBE'].map((c, i) => {
            const k = popIn(t, mb - 0.15 + i * 0.07) * (1 - pr(t, prob - 0.05, prob + 0.35, ei));
            return k <= 0 ? null : (
              <g key={i} transform={`translate(${520 + i * 220} ${PY - 4}) rotate(${sn(t, 1.1, i * 0.23) * 9}) scale(${k})`}>
                <text textAnchor="middle" y={-6} fontFamily={fontFamily} fontWeight={800} fontSize={290} fill={HUTS[(i * 3) % 9]} stroke={INK} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">
                  {c}
                </text>
              </g>
            );
          })}
        <Post t={t} x={PX(0) - 92} k={popIn(t, z0)} n="0" c="#8a6ad8" />
        <Post t={t} x={PX(1) + 92} k={popIn(t, z1)} n="1" c="#17a673" />
        {[...Array(9)].map((_, i) => (
          <Hut key={i} t={t} x={PX((i + 1) / 10)} k={popIn(t, ev + 0.15 + (8 - i) * 0.16)} c={HUTS[i]} i={i} />
        ))}
        {t < A && <CoinGuy t={t} x={kf(t, [[L(5) - 0.4, -80], [mb - 0.2, 300], [prob + 0.2, 330], [A - 0.3, 980]], lin)} y={PY} r={74} s="H" go={t < mb - 0.2 || (t > prob + 0.2 && t < A - 0.3) ? 1 : 0} feel={t > mb && t < prob ? 'wow' : 'calm'} arms={t > mb && t < prob ? 'hat' : 'down'} lx={1} ly={t > mb && t < prob ? -0.5 : 0} />}
        {/* the coin that lands as a samosa */}
        {t > A && t < sam && <g>{f < 0.55 ? <Spin t={t} x={mix(980, PX(0) + 40, f)} y={mix(760, PY - 76, f) - 1300 * f * (1 - f)} r={78} ang={f * 1500} /> : <Samosa t={t} x={mix(980, PX(0) + 40, f)} y={mix(760, PY - 76, f) - 1300 * f * (1 - f)} r={mix(60, 88, f)} a={f * 1080} />}</g>}
        {t >= sam && t < B + 1 && <Samosa t={t} x={PX(0) + 40 - bye * 300} y={PY - 74 + hump(t, sam, sam + 0.2) * 14 - Math.abs(sn(t, 0.4)) * 18 * bye} r={88} a={-bye * 10} hat={pr(t, imp + 0.3, imp + 0.6, back) * (1 - bye)} o={1 - bye * 0.99} />}
        <Poof t={t} a={A + 0.55 * (sam - A)} x={mix(980, PX(0) + 40, 0.55)} y={mix(760, PY - 76, 0.55) - 320} r={120} c="#ffe9b0" />
        <Poof t={t} a={sam} x={PX(0) + 40} y={PY} r={90} c="#fff" />
        {/* the coin that lands as a coin */}
        {t > B && t < he && <Spin t={t} x={mix(900, PX(1) - 96, g)} y={mix(700, PY - 100, g) - 1100 * g * (1 - g)} r={84} ang={g * 1080} />}
        {t >= he && t < ev + 2 && (
          <g>
            {turned > 0 && turned < 1 ? <Spin t={t} x={PX(1) - 96} y={PY - 130 - hump(t, ta - 0.28, ta) * 120} r={92} ang={turned * 540} /> : <CoinGuy t={t} x={PX(1) - 96} y={PY} r={92} s={t > ta - 0.1 ? 'T' : 'H'} feel="joy" arms={t > cer ? 'up' : 'down'} sq={hump(t, he, he + 0.22) * 2} />}
          </g>
        )}
        <Confetti t={t} a={cer} x={PX(1) - 20} y={560} n={44} v={800} />
      </Stage>
      <Pop t={t} a={prob} b={A - 0.05} x={960} y={210} s={150} edge={NAVY}>
        PROBABILITY
      </Pop>
      <Pop t={t} a={imp} b={B - 0.05} x={1200} y={300} s={128} edge="#6a48c0">
        IMPOSSIBLE
      </Pop>
      <Pop t={t} a={wd(5, 'zero', 2)} b={B - 0.05} x={1200} y={490} s={210} edge="#6a48c0">
        0
      </Pop>
      <Pop t={t} a={cer} b={ev} x={640} y={300} s={128} edge="#0c7a52">
        CERTAIN
      </Pop>
      <Pop t={t} a={wd(5, 'one', 2)} b={ev} x={640} y={490} s={210} edge="#0c7a52">
        1
      </Pop>
      <Pop t={t} a={wd(5, 'somewhere')} x={960} y={230} s={116} edge={NAVY}>
        maybes live here
      </Pop>
    </g>
  );
};

/* 6  So where does tails live? Her brother has a theory ... a blue whale will come to lunch. */
const S6: React.FC<T> = ({t}) => {
  const cutA = wd(6, 'Her') - 0.15,
    cutB = wd(6, 'Then') - 0.12,
    cutC = wd(6, 'will') - 0.1;
  if (t < cutA) {
    const x = mix(330, 900, pr(t, L(6) - 0.4, cutA + 0.4, lin)),
      [hx, hy] = at('girlsure', x, PY, 430, 640, 160),
      v = fly(t, [[L(6) - 0.4, 680, 665, 1.28], [cutA, 960, 665, 1.31]]);
    return (
      <g>
        <Paint />
        <Stage id="pier" v={v}>
          <Deck t={t} />
          <Post t={t} x={PX(0) - 92} k={1} n="0" c="#8a6ad8" />
          <Post t={t} x={PX(1) + 92} k={1} n="1" c="#17a673" />
          {[...Array(9)].map((_, i) => (
            <Hut key={i} t={t} x={PX((i + 1) / 10)} k={1 + 0.14 * Math.max(0, 1 - Math.abs(PX((i + 1) / 10) - x) / 130)} c={HUTS[i]} i={i} />
          ))}
          <Flag t={t} x={hx} y={hy + 66} s={0.86} a={sn(t, 0.87) * 5} />
          <Kid t={t} id="girlsure" x={x} y={PY - walkBob(t, 0.6)} gh={430} mood="calm" lx={sn(t, 1.3)} a={sn(t, 0.87) * 1.8} />
          <CoinGuy t={t} x={x - 210} y={PY} r={56} s="T" go={1} lx={1} />
        </Stage>
        <Pop t={t} a={wd(6, 'where')} x={960} y={104} s={104} edge={PINK}>
          where does T live?
        </Pop>
      </g>
    );
  }
  if (t < cutB) {
    const th = wd(6, 'theory'),
      ha = wd(6, 'happens'),
      dn = wd(6, "doesn't"),
      h1 = wd(6, 'half'),
      h2 = wd(6, 'half', 2),
      v = knock(fly(t, [[cutA, 1200, 600, 1.2], [th, 1130, 590, 1.18], [ha - 0.2, 900, 580, 1.13], [wd(6, 'everything'), 920, 560, 1.06], [cutB, 960, 530, 1.02]]), t, h2, 14);
    const tag = (i: number, x: number, y: number, s = 1) => {
      const k = popIn(t, wd(6, 'everything') + 0.1 + i * 0.2, 0.28);
      return k <= 0 ? null : (
        <g key={i} transform={`translate(${x} ${y}) rotate(${sn(t, 1.4, i * 0.3) * 8 - 8}) scale(${k * s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d="M0 -74V-96" />
          <circle r={74} fill={i % 2 ? '#fff' : '#fff3bf'} />
          <g stroke="none">
            <Frac x={0} y={-6} s={56} top="1" bot="2" c={PINK} />
          </g>
        </g>
      );
    };
    return (
      <g>
        <Paint />
        <Stage id="dining" v={v}>
          <Sh x={1300} y={1024} w={180} />
          <Kid t={t} id="brotheory" x={1300} y={1020} gh={790} mood={t > h1 ? 'happy2' : 'sly'} lx={-0.6} a={sn(t, 0.9) * 1.6} seed={0.1} />
          {/* the board that explains everything */}
          <g stroke={INK} strokeWidth={7} strokeLinejoin="round" transform={`translate(660 520) scale(${popIn(t, th - 0.1, 0.45)})`}>
            <path d="M-250 230L-330 500M250 230L330 500M0 240V470" strokeWidth={20} />
            <path d="M-250 230L-330 500M250 230L330 500M0 240V470" stroke="#eab36c" strokeWidth={10} />
            <Card x={0} y={-292} w={470} h={92} a={sn(t, 2.3)}>
              <Txt x={0} y={20} s={56} c={NAVY}>
                MY THEORY
              </Txt>
            </Card>
            {[-1, 1].map((d) => {
              const sp = pr(t, h1 - 0.1, h1 + 0.25, back) * 26;
              return (
                <g key={d} transform={`translate(${d * sp} 0) rotate(${d * sp * 0.12})`}>
                  <rect x={d < 0 ? -380 : 0} y={-230} width={380} height={470} rx={18} fill={d < 0 ? '#d8f1ff' : '#ffe0ec'} />
                  <g stroke="none">
                    <g opacity={pr(t, d < 0 ? ha - 0.1 : dn - 0.1, (d < 0 ? ha : dn) + 0.15)}>
                      <Txt x={d * 190} y={-140} s={54} c={d < 0 ? '#1377c9' : PINK}>
                        {d < 0 ? 'HAPPENS' : "DOESN'T"}
                      </Txt>
                    </g>
                    <g transform={`translate(${d * 190} 70) scale(${popIn(t, d < 0 ? h1 : h2)})`}>
                      <Frac x={0} y={0} s={150} top="1" bot="2" c={d < 0 ? '#1377c9' : PINK} />
                    </g>
                  </g>
                </g>
              );
            })}
          </g>
          {tag(0, 1130, 150, 0.95)}
          {tag(1, 1700, 640, 1.1)}
          {tag(2, 130, 560, 1)}
          {tag(3, 1560, 260, 0.9)}
          <CoinGuy t={t} x={1000} y={1036} r={70} s="H" feel={t > h1 ? 'wow' : 'calm'} arms={t > h1 ? 'shrug' : 'down'} lx={t > h1 ? 0.8 : -0.8} />
        </Stage>
      </g>
    );
  }
  if (t < cutC) {
    const w = wd(6, 'blue') - 0.15,
      rise = pr(t, w - 0.5, w + 0.55, back),
      v = knock(fly(t, [[cutB, 960, 730, 1.44], [w - 0.4, 960, 720, 1.4], [w + 0.5, 1020, 560, 1.08], [cutC, 1030, 560, 1.14]]), t, w + 0.1, 16, 0.8);
    return (
      <g>
        <Paint />
        <Stage id="pier" v={v}>
          <clipPath id="sea6">
            <rect x={-200} y={-300} width={2400} height={1156} />
          </clipPath>
          <g clipPath="url(#sea6)">
            <Whale t={t} x={1210} y={mix(1420, 880, rise)} s={1.12} lx={-0.6} spout={pr(t, w + 0.4, w + 0.7)} />
          </g>
          {rise > 0.05 && <Foam t={t} x={1330} y={852} w={1240} />}
          <Deck t={t} half={popIn(t, cutB)} />
          <Post t={t} x={PX(0) - 92} k={1} n="0" c="#8a6ad8" />
          <Post t={t} x={PX(1) + 92} k={1} n="1" c="#17a673" />
          <Kid t={t} id="brotheory" x={610} y={PY} gh={400} mood={rise > 0.2 ? 'shock' : 'happy2'} lx={rise > 0.2 ? 0.9 : -0.2} ly={rise > 0.2 ? -0.5 : 0} flip seed={0.1} a={-rise * 5} />
          <g transform={`translate(${PX(0.5)} ${PY}) scale(${popIn(t, wd(6, 'half', 3) - 0.1)})`}>
            <rect x={-7} y={-130} width={14} height={130} fill="url(#gWood)" stroke={INK} strokeWidth={5} />
            <Card x={0} y={-248} w={260} h={250}>
              <Txt x={0} y={-60} s={50} c={BLUE}>
                WHALE
              </Txt>
              <Frac x={0} y={36} s={74} top="1" bot="2" c={PINK} />
            </Card>
          </g>
        </Stage>
        {[...Array(26)].map((_, i) => {
          const d = t - w + 0.2 - rnd(i) * 0.2;
          return d < 0 || d > 1.4 ? null : <circle key={i} cx={1100 + (rnd(i * 3) - 0.5) * 1500} cy={860 - (900 + 700 * rnd(i * 5)) * d + 1300 * d * d} r={8 + 16 * rnd(i * 7)} fill="#dff5ff" stroke="#5db7e6" strokeWidth={3} />;
        })}
      </g>
    );
  }
  return <Lunch t={t} v={fly(t, [[cutC, 960, 575, 1.24], [LE(6) + 0.5, 960, 550, 1.14]])} plate={1} sad={0} />;
};
/** the whale at the garden door */
const Lunch: React.FC<{t: number; v: any; plate: number; sad: number; gran?: number}> = ({t, v, plate, sad, gran = 0}) => (
  <g>
    <Paint />
    <Stage id="dining" v={v}>
      <clipPath id="door">
        <path d="M728 190H1204V842H728ZM240 214H664V842H240ZM1260 214H1700V842H1260Z" />
      </clipPath>
      <g clipPath="url(#door)">
        <Whale t={t} x={960} y={900} s={1.18} feel={sad > 0.5 ? 'sad' : 'happy'} lx={0} bib={false} />
      </g>
      <path d="M728 190H1204V842H728ZM240 214H664V842H240ZM1260 214H1700V842H1260Z" fill="none" stroke="#a79686" strokeWidth={5} />
      <path d="M452 214V842M1474 214V842" stroke="#efe7dc" strokeWidth={16} />
      <path d="M443 214V842M461 214V842M1465 214V842M1483 214V842" stroke="#a79686" strokeWidth={4} />
      <Kid t={t} id="brotheory" x={250} y={1094} gh={700} flip mood={sad > 0.5 ? 'worry' : 'shock'} lx={0.8} seed={0.1} />
      <Kid t={t} id="girlshock" x={1700} y={1094} gh={690} mood={sad > 0.5 ? 'sour' : 'shock'} lx={-0.8} />
      {gran > 0 && <Kid t={t} id="granguard" x={mix(2300, 1370, gran)} y={1096} gh={740} mood="calm" lx={-0.7} a={(1 - gran) * 5} />}
      <Table x={LX} y={870} w={1560} />
      {/* its place at the table */}
      {plate > 0 && (
        <g transform={`translate(${mix(960, 1390, 1 - plate)} ${862 - hump(plate, 0, 1) * 120}) scale(${mix(0.7, 1, plate)})`} stroke={INK} strokeWidth={5}>
          <ellipse rx={150} ry={26} fill="#fff" />
          <ellipse rx={122} ry={18} fill="#f6f1fc" stroke={BLUE} />
          <path d="M-30 -8L0 -74L30 -8Z" fill={PINK} />
          <path d="M0 -74L-12 -12M0 -74L12 -12" strokeWidth={3} />
        </g>
      )}
      <Fork x={760} y={852} a={92} s={0.9} />
      <Card x={960} y={948} w={250} h={78} k={1 - sad}>
        <Txt x={0} y={14} s={42} c={BLUE}>
          WHALE
        </Txt>
      </Card>
    </Stage>
    <Air t={t} />
  </g>
);

/* 7  Nobody sets a place for the whale. Two outcomes are not enough ... a head start. */
const S7: React.FC<T> = ({t}) => {
  const cutA = wd(7, 'Two') - 0.15,
    cutB = wd(7, 'They') - 0.15,
    cutC = wd(7, 'so') - 0.15,
    take = wd(7, 'place') - 0.1;
  if (t < cutA)
    return <Lunch t={t} v={fly(t, [[L(7) - 0.4, 960, 540, 1.16], [cutA, 1080, 580, 1.3]])} plate={1 - pr(t, take, take + 0.55)} sad={t > take + 0.3 ? 1 : 0} gran={pr(t, L(7) - 0.3, take, eo)} />;
  if (t < cutB) {
    const no = wd(7, 'not'),
      p = mix(0.5, 0.012, pr(t, no - 0.1, no + 0.65, ei)),
      v = knock(fly(t, [[cutA, 960, 680, 1.42], [no, 860, 680, 1.36], [cutB, 520, 700, 1.5]]), t, no + 0.65, 14);
    return (
      <g>
        <Paint />
        <Stage id="pier" v={v}>
          <Deck t={t} />
          <Post t={t} x={PX(0) - 92} k={1} n="0" c="#8a6ad8" />
          {[1, 3, 6, 7, 8].map((i) => (
            <Hut key={i} t={t} x={PX((i + 1) / 10)} k={1} c={HUTS[i]} i={i} />
          ))}
          <g transform={`translate(${PX(p) + 14} ${PY}) rotate(${p < 0.49 && p > 0.02 ? 14 : 0})`}>
            <rect x={-7} y={-130} width={14} height={130} fill="url(#gWood)" stroke={INK} strokeWidth={5} />
            <Card x={92} y={-226} w={340} h={186}>
              <Txt x={0} y={-24} s={44} c={BLUE}>
                WHALE FOR
              </Txt>
              <Txt x={0} y={40} s={54} c={PINK}>
                LUNCH
              </Txt>
            </Card>
          </g>
          {p < 0.49 && p > 0.02 && [0, 1, 2].map((i) => <path key={i} d={`M${PX(p) + 330} ${PY - 90 - i * 70}h${120 + i * 40}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />)}
          <Poof t={t} a={no + 0.65} x={PX(0) + 40} y={PY} r={90} c="#fff" />
        </Stage>
        <Pop t={t} a={wd(7, 'Two')} b={no} x={960} y={190} s={120} edge={NAVY}>
          2 outcomes
        </Pop>
        <Pop t={t} a={no} x={1130} y={190} s={120} edge={PINK}>
          not always half!
        </Pop>
      </g>
    );
  }
  if (t < cutC) {
    const eq = wd(7, 'equally'),
      fair = wd(7, 'A', 2) - 0.05,
      bal = wd(7, 'balanced'),
      sw = t > fair,
      v = fly(t, [[cutB, 960, 600, 1.24], [fair, 960, 590, 1.18], [cutC, 960, 600, 1.32]]);
    const tip = sw ? 0.5 * Math.exp(-(t - fair) * 2.4) * Math.cos((t - fair) * 9) : mix(0, 1, pr(t, eq - 0.4, eq + 0.05, back));
    return (
      <g>
        <Paint />
        <Stage id="veranda" v={v}>
          <Scales
            x={960}
            y={1010}
            s={1.3}
            tip={tip}
            l={
              sw ? (
                <g transform={`translate(0 -72) scale(${popIn(t, fair)})`}>
                  <Disc t={t} r={76} s="H" feel="calm" lx={1} />
                </g>
              ) : (
                <g transform={`translate(0 -44) rotate(${tip * 14})`}>
                  <Whale t={t} x={-10} y={26} s={0.2} feel="happy" bib={false} />
                </g>
              )
            }
            r={
              sw ? (
                <g transform={`translate(0 -72) scale(${popIn(t, fair + 0.1)})`}>
                  <Disc t={t} r={76} s="T" feel="calm" lx={-1} seed={3} />
                </g>
              ) : (
                <g>
                  {[...Array(12)].map((_, i) => (
                    <g key={i} transform={`translate(${-70 + (i % 4) * 47} ${-22 - Math.floor(i / 4) * 40})`}>
                      <rect x={-22} y={-18} width={44} height={38} rx={7} fill="#fff" stroke={INK} strokeWidth={4} />
                      <Txt x={0} y={11} s={24} c={PINK}>
                        no
                      </Txt>
                    </g>
                  ))}
                </g>
              )
            }
          />
          <Kid t={t} id="girlpeer" x={300} y={1020} gh={660} mood={sw ? 'happy2' : 'sly'} lx={0.8} />
        </Stage>
        {!sw && (
          <g>
            <Point2 t={t} a={cutB + 0.3} x={620} y={330} s="whale comes" />
            <Point2 t={t} a={cutB + 0.45} x={1370} y={330} s="no whale" />
          </g>
        )}
        <Pop t={t} a={eq} b={fair + 0.25} x={960} y={150} s={132} edge={PINK}>
          EQUALLY LIKELY
        </Pop>
        <Pop t={t} a={bal} x={960} y={150} s={124} edge={BLUE}>
          balanced = fair
        </Pop>
      </g>
    );
  }
  const hs = wd(7, 'head'),
    v = fly(t, [[cutC, 960, 690, 1.42], [LE(7) + 0.5, 960, 700, 1.52]]),
    lean = kf(t, [[wd(7, 'side'), 0], [hs - 0.3, 1], [hs + 0.1, 1], [hs + 0.35, 0]]),
    pull = hump(t, hs, hs + 0.5);
  return (
    <g>
      <Paint />
      <Stage id="plaza" v={v}>
        {/* a starting line for two very polite athletes */}
        <g>
          {[...Array(24)].map((_, i) => (
            <rect key={i} x={1000 + (i % 2) * 30 - Math.floor(i / 2) * 12} y={724 + Math.floor(i / 2) * 25} width={30} height={25} fill={i % 4 === 0 || i % 4 === 3 ? NAVY : '#fff'} />
          ))}
          <path d="M1002 724L858 1024M1062 724L930 1024" stroke={INK} strokeWidth={4} opacity={0.4} />
        </g>
        <g transform={`rotate(${lean * 24 - pull * 14} 900 800)`}>
          <CoinGuy t={t} x={mix(880, 940, lean)} y={810} r={88} s="H" feel={pull > 0.2 ? 'wow' : 'calm'} arms="hip" lx={1} />
        </g>
        <CoinGuy t={t} x={790} y={990} r={104} s="T" feel={lean > 0.6 ? 'hm' : 'calm'} arms={pull > 0.1 ? 'point' : 'hip'} lx={lean > 0.6 ? 0.7 : 1} ly={lean > 0.6 ? -0.8 : 0} seed={3} />
        <Sh x={1330} y={1006} w={130} />
        <Kid t={t} id="granguard" x={1330} y={1000} gh={560} mood="sly" lx={-0.9} />
      </Stage>
      <Pop t={t} a={hs} x={690} y={130} s={120} edge={PINK}>
        no head start!
      </Pop>
    </g>
  );
};
/** a small white caption */
const Point2: React.FC<{t: number; a: number; x: number; y: number; s: string}> = ({t, a, x, y, s}) => (
  <Card x={x} y={y + sn(t, 3, x) * 5} w={s.length * 30 + 60} h={84} k={popIn(t, a)}>
    <Txt x={0} y={16} s={46} c={NAVY}>
      {s}
    </Txt>
  </Card>
);

/* 8  Now you can simply count ... without touching the coin. */
const S8: React.FC<T> = ({t}) => {
  const one = wd(8, 'one'),
    two = wd(8, 'two'),
    ha = wd(8, 'half'),
    cutA = wd(8, 'That') - 0.12;
  if (t < cutA) {
    const v = fly(t, [[L(8) - 0.4, 960, 560, 1.1], [one, 1030, 565, 1.17], [two, 1050, 570, 1.19], [ha, 1070, 565, 1.22], [cutA, 1080, 565, 1.26]]),
      say = wd(8, 'half');
    const line = pr(t, wd(8, 'out') - 0.1, wd(8, 'out') + 0.25);
    return (
      <g>
        <Paint />
        <Stage id="workshop" v={v}>
          <clipPath id="bench8">
            <rect x={-200} y={-200} width={2400} height={1104} />
          </clipPath>
          <g clipPath="url(#bench8)">
            <Kid t={t} id="girlsure" x={470} y={1130} gh={800} mood="happy2" lx={0.9} ly={0.1} a={sn(t, 2.3)} />
          </g>
          <Card x={1100} y={520} w={760} h={640} k={popIn(t, L(8) - 0.2, 0.45)}>
            {/* first the two sides are counted; then the one she wants steps up above the line */}
            <g transform={`translate(${mix(-30, -150, pr(t, one - 0.35, one))} ${mix(128, -136, pr(t, one - 0.35, one, back))}) scale(${t > one - 0.35 ? 1 : 0})`}>
              <Disc t={t} r={86} s="T" feel="joy" />
            </g>
            <rect x={-330} y={-15} width={360 * line} height={16} rx={8} fill={NAVY} />
            {[0, 1].map((i) => {
              const a0 = [wd(8, 'Now') + 0.1, wd(8, 'can')][i],
                n0 = [wd(8, 'simply'), wd(8, 'count')][i];
              return (
                <g key={i} transform={`translate(${-262 + i * 224} ${128 - Math.abs(hump(t, n0, n0 + 0.3)) * 40 - Math.abs(hump(t, two + i * 0.12, two + 0.3 + i * 0.12)) * 34}) scale(${popIn(t, a0)})`}>
                  <Disc t={t} r={86} s={i ? 'T' : 'H'} feel="calm" seed={i + 2} />
                  <g transform={`translate(0 -132) scale(${popIn(t, n0) * (1 - pr(t, one - 0.45, one - 0.2))})`}>
                    <circle r={46} fill={GOLD} stroke={INK} strokeWidth={6} />
                    <Txt x={0} y={21} s={60} c={INK}>
                      {i + 1}
                    </Txt>
                  </g>
                </g>
              );
            })}
            <Txt x={-134} y={-250} s={41} c={PINK} o={pr(t, one, one + 0.2)}>
              the side she wants
            </Txt>
            <Txt x={-150} y={276} s={44} c={NAVY} o={pr(t, two - 0.05, two + 0.15)}>
              all the sides
            </Txt>
            <Txt x={84} y={18} s={96} c={NAVY} o={pr(t, wd(8, 'One', 2) - 0.1, wd(8, 'One', 2) + 0.1)}>
              =
            </Txt>
            <Frac x={242} y={-8} s={158} top="1" bot="2" c={PINK} k={popIn(t, say - 0.05, 0.45)} />
          </Card>
          <CoinGuy t={t} x={1610} y={985} r={74} s="H" feel="calm" arms={t > ha ? 'up' : 'down'} lx={-1} ly={-0.5} />
        </Stage>
      </g>
    );
  }
  const th = wd(8, 'theoretical'),
    wo = wd(8, 'worked') - 0.1,
    to = wd(8, 'touching'),
    v = fly(t, [[cutA, 960, 660, 1.3], [th + 0.5, 960, 540, 1.06], [wo + 0.4, 960, 540, 1.1], [LE(8) + 0.5, 960, 540, 1.15]]),
    reach = pr(t, wo, to, eio);
  return (
    <g>
      <Paint />
      <Stage id="memory" v={v}>
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <Sh x={1060} y={1000} w={170} />
          <path d="M930 1000L956 850H1164L1190 1000Z" fill="url(#gStone)" />
          <ellipse cx={1060} cy={850} rx={118} ry={20} fill="#fffdf6" />
          <rect x={960} y={896} width={200} height={62} rx={10} fill="url(#gBrass)" />
        </g>
        <Txt x={1060} y={940} s={36} c={INK}>
          THE COIN
        </Txt>
        <CoinGuy t={t} x={1060} y={854} r={82} s="H" feel={reach > 0.6 && t < to + 0.6 ? 'wow' : 'calm'} arms={t > to + 0.3 ? 'hat' : 'hip'} lx={-0.8} />
        <Kid t={t} id="girlpeer" x={mix(560, 700, reach) - hump(t, to + 0.2, LE(8) + 1.2) * 40} y={1020} gh={570} mood={t > to + 0.2 ? 'worry' : 'sly'} lx={0.9} />
        {/* the rope */}
        <g stroke={INK} strokeWidth={5}>
          {[760, 1360].map((x) => (
            <g key={x}>
              <rect x={x - 9} y={840} width={18} height={190} fill="url(#gBrass)" />
              <circle cx={x} cy={830} r={18} fill="url(#gGold)" />
              <ellipse cx={x} cy={1032} rx={44} ry={11} fill="url(#gBrass)" />
            </g>
          ))}
          <path d={`M760 856Q1060 ${1124 + sn(t, 2.4) * 8} 1360 856`} stroke={INK} strokeWidth={24} fill="none" />
          <path d={`M760 856Q1060 ${1124 + sn(t, 2.4) * 8} 1360 856`} stroke={PINK} strokeWidth={14} fill="none" />
        </g>
        <g transform={`translate(1440 800) rotate(${sn(t, 2.2) * 3}) scale(${popIn(t, wd(8, 'without') - 0.1)})`}>
          <Card x={0} y={0} w={330} h={150}>
            <Txt x={0} y={-8} s={44} c={PINK}>
              PLEASE DO
            </Txt>
            <Txt x={0} y={46} s={44} c={PINK}>
              NOT TOUCH
            </Txt>
          </Card>
        </g>
      </Stage>
      <Pop t={t} a={th} x={960} y={130} s={108} edge={PINK}>
        THEORETICAL PROBABILITY
      </Pop>
      <g transform={`translate(960 330) scale(${popIn(t, wd(8, 'probability') + 0.2)})`}>
        <Card x={0} y={0} w={980} h={210}>
          <Txt x={-150} y={-22} s={50} c={NAVY}>
            outcomes you want
          </Txt>
          <rect x={-420} y={-4} width={540} height={9} rx={4} fill={NAVY} />
          <Txt x={-150} y={58} s={50} c={NAVY}>
            all possible outcomes
          </Txt>
          <Txt x={210} y={18} s={70} c={NAVY}>
            =
          </Txt>
          <Frac x={350} y={-6} s={82} top="1" bot="2" c={PINK} />
        </Card>
      </g>
    </g>
  );
};

/* 9  She would rather touch the coin ... It tosses, catches and counts. */
const S9: React.FC<T> = ({t}) => {
  const cutA = wd(9, 'So') - 0.12,
    sp = wd(9, 'spoon') - 0.15,
    sg = wd(9, 'spring') - 0.1,
    ck = wd(9, 'clock') - 0.1,
    mo = wd(9, 'most') - 0.1,
    nm = wd(9, 'Maybe') - 0.05,
    to = wd(9, 'tosses'),
    ca = wd(9, 'catches'),
    co = wd(9, 'counts');
  if (t < cutA) {
    const poke = pr(t, wd(9, 'touch') - 0.5, wd(9, 'touch'), eio),
      gig = t > wd(9, 'touch');
    return (
      <g>
        <Paint />
        <Stage id="veranda" v={fly(t, [[L(9) - 0.4, 960, 680, 1.36], [cutA, 1000, 720, 1.54]])}>
          <Sh x={700} y={1022} w={160} />
          <Kid t={t} id="girlpeer" x={mix(640, 760, poke)} y={1018} gh={740} mood={gig ? 'laugh' : 'sly'} lx={0.9} />
          <g transform={`rotate(${gig ? 9 * Math.exp(-(t - wd(9, 'touch')) * 2.4) * Math.cos((t - wd(9, 'touch')) * 16) : 0} 1140 1010)`}>
            <CoinGuy t={t} x={1140} y={1010} r={138} s="H" feel={gig ? 'joy' : 'calm'} arms={gig ? 'up' : 'hat'} lx={-1} />
          </g>
          {gig && [0, 1, 2].map((i) => <path key={i} d={`M${1000 - i * 6} ${690 + i * 30}l${-40} ${-24 + i * 22}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />)}
        </Stage>
      </g>
    );
  }
  const p = kf(t, [[nm + 0.4, 0], [to, FIRE], [ca + 0.1, LAND], [co + 0.7, HOME - 0.02]], lin),
    v = knock(knock(knock(knock(fly(t, [[cutA, 900, 600, 1.12], [sp, 860, 660, 1.3], [mo, 900, 640, 1.26], [nm - 0.3, 980, 560, 1.06], [to - 0.2, 900, 640, 1.2], [to + 0.35, 960, 400, 1.12], [ca, 1130, 560, 1.4], [co - 0.1, 1330, 620, 1.56], [LE(9) + 0.5, 1330, 620, 1.6]]), t, sp + 0.2, 10), t, sg + 0.25, 8), t, ck + 0.3, 12), t, ca + 0.1, 10);
  const K = (i: number) => [pr(t, cutA - 0.1, cutA + 0.5, back), pr(t, sp - 0.15, sp + 0.25, back), pr(t, sg - 0.15, sg + 0.3, back), pr(t, ck - 0.2, ck + 0.35, back), pr(t, wd(9, 'builds') - 0.2, wd(9, 'builds') + 0.3, back), popIn(t, nm, 0.4)][i];
  const cnt = t > co - 0.05 ? 1 : 0;
  return (
    <g>
      <Paint />
      <Stage id="workshop" v={v}>
        <clipPath id="bench9">
          <rect x={-200} y={-200} width={2400} height={1104} />
        </clipPath>
        <g clipPath="url(#bench9)">
          <Kid t={t} id="girlbuild" x={330} y={1090} gh={t > nm ? 900 : 900} mood={t > nm ? 'happy2' : 'calm'} lx={0.8} ly={t > to && t < ca ? -0.8 : 0.1} a={t > nm ? 0 : sn(t, 0.34) * 1.6} />
        </g>
        <Machine t={t} x={970} y={985} s={1} p={p} n={0} count={cnt} lands={side(0)} k={K} high={430} />
        <Poof t={t} a={sp + 0.2} x={760} y={810} r={70} c="#fff" />
        <Poof t={t} a={sg + 0.25} x={640} y={900} r={60} c="#fff" />
        <Poof t={t} a={ck + 0.3} x={1430} y={640} r={110} c="#fff" />
      </Stage>
      {/* meanwhile, on the kitchen wall */}
      {t > mo && t < nm - 0.1 && (
        <g transform={`translate(930 285) scale(${popIn(t, mo) * (1 - pr(t, nm - 0.35, nm - 0.1, ei))})`}>
          <clipPath id="wall9">
            <circle r={236} />
          </clipPath>
          <circle r={250} fill="#fff" stroke={INK} strokeWidth={7} />
          <g clipPath="url(#wall9)">
            <g transform="scale(.75) translate(-960 -540)">
              <Stage id="dining" v={{cx: 620, cy: 560, z: 1.2}}>
                <rect x={-100} y={-100} width={2200} height={1240} fill="#fdf1dc" />
                {[...Array(12)].map((_, i) => (
                  <rect key={i} x={-60 + i * 180} y={-100} width={90} height={1240} fill="#fbe6c6" />
                ))}
                <circle cx={600} cy={400} r={116} fill="#fffaf0" stroke="#e6cfa6" strokeWidth={7} strokeDasharray="4 14" />
                <path d="M600 384V366" stroke={INK} strokeWidth={13} strokeLinecap="round" />
                <Kid t={t} id="gransneak" x={mix(930, 430, pr(t, mo - 0.2, nm, lin))} y={960 - walkBob(t, 0.5)} gh={470} mood="sly" lx={-0.8} />
              </Stage>
            </g>
          </g>
        </g>
      )}
      <Streaks t={t} n={t > to && t < to + 0.3 ? 8 : 0} v={2600} o={0.5} />
      <Pop t={t} a={to} b={ca - 0.05} x={420} y={200} s={130} edge={BLUE}>
        TOSS
      </Pop>
      <Pop t={t} a={ca} b={co - 0.1} x={420} y={200} s={130} edge={PINK}>
        CATCH
      </Pop>
      <Pop t={t} a={co} x={420} y={200} s={130} edge={NAVY}>
        COUNT
      </Pop>
    </g>
  );
};

/* 10  Ten tosses, seven heads! ... The coin looks at her as if they have never met. */
const S10: React.FC<T> = ({t}) => {
  const a0 = L(10) - 0.15,
    a1 = wd(10, 'seven') + 0.1,
    dv = wd(10, 'Divide'),
    cutA = wd(10, 'zero') - 0.15,
    cutB = wd(10, 'Cheat') - 0.12,
    cutC = wd(10, 'The', 2) - 0.1,
    pt = wd(10, 'seven', 2);
  if (t < cutA) {
    const q = cl((t - a0) / (a1 - a0)) * 10,
      n = Math.min(9, Math.floor(q)),
      p = q >= 10 ? HOME - 0.02 : q - n,
      got = q >= 10 ? 10 : n + (p > LAND ? 1 : 0),
      ex = wd(10, 'experimental'),
      v = fly(t, [[L(10) - 0.4, 1000, 560, 1.12], [a1, 960, 560, 1.08], [dv, 960, 500, 1.16], [ex, 960, 520, 1.1], [cutA, 960, 520, 1.16]]);
    const sort = pr(t, dv, dv + 0.5),
      den = pr(t, wd(10, 'number') - 0.1, wd(10, 'number') + 0.4);
    const def = pr(t, ex - 0.35, ex + 0.1, eio);
    let hs = 0;
    return (
      <g>
        <Paint />
        <Stage id="workshop" v={v}>
          <clipPath id="bench10">
            <rect x={-200} y={-200} width={2400} height={1104} />
          </clipPath>
          <g clipPath="url(#bench10)">
            <Kid t={t} id={t > a1 ? 'girlshock' : 'girlbuild'} x={t > a1 ? 250 - 420 * def : 300} y={1130} gh={860} mood="shock" lx={0.7} ly={-0.2} />
          </g>
          <Machine t={t} x={980} y={985} p={p} n={n} count={got} lands={side(n)} k={() => 1} high={300} steam={0.4} />
          {/* the results, in the order they came */}
          <g transform={`translate(${mix(980, 960, def)} ${mix(250, 520, def)}) scale(${mix(1, 1.12, def)})`}>
          <Card x={0} y={0} w={mix(1000, 1330, sort)} h={mix(170, 330, sort)} k={popIn(t, a0 + 0.1)}>
            <g transform={`translate(${-120 * sort} 0)`}>
            {[...Array(10)].map((_, i) => {
              const s = side(i),
                k = popIn(t, a0 + ((i + LAND) / 10) * (a1 - a0), 0.2),
                hx = s === 'H' ? hs++ : -1;
              const x0 = -427 + i * 95,
                x1 = s === 'H' ? -427 + hx * 95 : x0;
              return k <= 0 ? null : (
                <g key={i}>
                  <g opacity={den}>
                    <g transform={`translate(${x0} ${mix(0, 86, sort)})`}>
                      <Disc t={t} r={40} s={s} plain />
                    </g>
                  </g>
                  <g transform={`translate(${mix(x0, x1, sort)} ${mix(0, s === 'H' ? -86 : 86, sort)}) scale(${k})`} opacity={s === 'T' ? 1 : 1}>
                    <Disc t={t} r={40} s={s} plain />
                  </g>
                </g>
              );
            })}
            {sort > 0.6 && <rect x={-475} y={-7} width={950 * cl((sort - 0.6) / 0.4)} height={14} rx={7} fill={NAVY} />}
            </g>
            <Txt x={440} y={24} s={90} c={NAVY} o={den}>
              =
            </Txt>
            <Frac x={560} y={-8} s={112} top="7" bot="10" c={BLUE} k={popIn(t, wd(10, 'tries') - 0.1)} />
          </Card>
          </g>
        </Stage>
        <Pop t={t} a={wd(10, 'seven') - 0.05} b={dv + 0.1} x={960} y={470} s={150} edge={BLUE}>
          7 heads!
        </Pop>
        <Pop t={t} a={ex} x={960} y={150} s={106} edge={BLUE}>
          EXPERIMENTAL PROBABILITY
        </Pop>
      </g>
    );
  }
  if (t < cutB) {
    const p = mix(0.05, 0.7, pr(t, cutA, pt, eio)),
      v = knock(fly(t, [[cutA, 700, 660, 1.3], [pt, 1200, 690, 1.42], [cutB, 1220, 690, 1.5]]), t, pt, 14);
    return (
      <g>
        <Paint />
        <Stage id="pier" v={v}>
          <Deck t={t} half={1} />
          <Post t={t} x={PX(0) - 92} k={1} n="0" c="#8a6ad8" />
          <Post t={t} x={PX(1) + 92} k={1} n="1" c="#17a673" />
          <Flag t={t} x={PX(0.5)} y={PY} s={0.7} />
          <CoinGuy t={t} x={PX(p)} y={PY} r={74} s="H" go={t < pt ? 1 : 0} lx={1} feel={t > pt ? 'joy' : 'calm'} arms={t > pt ? 'up' : 'down'} />
          <Poof t={t} a={pt} x={PX(0.7)} y={PY} r={60} c="#fff" />
        </Stage>
        <Pop t={t} a={pt - 0.75} x={960} y={230} s={210} edge={BLUE}>
          0.7
        </Pop>
      </g>
    );
  }
  if (t < cutC) {
    const v = knock(fly(t, [[cutB, 960, 560, 1.3], [cutC, 990, 560, 1.44]]), t, wd(10, 'Cheat'), 12);
    return (
      <g>
        <Paint />
        <Stage id="workshop" v={v}>
          <clipPath id="bench10b">
            <rect x={-200} y={-200} width={2400} height={1104} />
          </clipPath>
          <g clipPath="url(#bench10b)">
            <Kid t={t} id="girlpeer" x={620} y={1290} gh={1000} mood="sour" lx={0.9} ly={0.2} a={sn(t, 0.3) * 0.8} />
          </g>
          <CoinGuy t={t} x={1130} y={985} r={150} s="H" feel="calm" arms="down" lx={-0.9} ly={-0.4} />
          <Say t={t} a={wd(10, 'Cheat') - 0.06} x={1130} y={330} tx={850} ty={420} s={90} c={PINK}>
            Cheat!
          </Say>
        </Stage>
      </g>
    );
  }
  const nv = wd(10, 'never'),
    v = fly(t, [[cutC, 960, 620, 1.12], [nv, 980, 640, 1.18], [LE(10) + 0.8, 980, 640, 1.22]]);
  return (
    <g>
      <Paint />
      <Stage id="memory" v={v}>
        <Kid t={t} id="girlshock" x={620} y={1020} gh={760} mood={t > nv ? 'sour' : 'shock'} lx={0.8} />
        <CoinGuy t={t} x={1220} y={1014} r={150} s="H" feel={t > nv - 0.3 ? 'joy' : 'calm'} arms={t > wd(10, 'looks') ? 'hat' : 'down'} bow={hump(t, nv - 0.2, nv + 0.7) * -0.7} lx={-1} />
        <g transform={`translate(1220 ${936 + sn(t, 2.6) * 3}) rotate(-4) scale(${popIn(t, wd(10, 'looks') - 0.1)})`}>
          <rect x={-104} y={-42} width={208} height={92} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
          <path d="M-104 -14V-30Q-104 -42 -92 -42H92Q104 -42 104 -30V-14Z" fill={PINK} stroke={INK} strokeWidth={5} />
          <Txt x={0} y={34} s={42} c={NAVY}>
            COIN
          </Txt>
        </g>
        <Say t={t} a={nv - 0.15} x={1290} y={440} tx={1240} ty={640} s={62}>
          Hello! Have we met?
        </Say>
      </Stage>
    </g>
  );
};

const lie = (n: number, i: number) => (n === 10 ? CROWD10 : n === 100 ? CROWD100 : CROWD1000)[i];
/** n tossed coins standing on the square. upto = how many have arrived */
const Square: React.FC<{t: number; n: number; upto?: number; star?: Set<number>; shine?: number}> = ({t, n, upto = n, star, shine = 1}) => (
  <g>
    {[...Array(n)].map((_, k) => {
      const i = n - 1 - k; // back rows first
      if (i >= upto) return null;
      const c = lie(n, i),
        on = star?.has(i) ? shine : 0,
        drop = cl((upto >= n ? 1e9 : upto - i) / Math.max(4, n * 0.05)),
        hop = on * Math.abs(sn(t, 1.1, rnd(i))) * c.r * 0.9 + Math.abs(sn(t, 2.2, rnd(i * 3))) * c.r * 0.08;
      return <Mini key={i} x={c.x} y={c.y - hop - (1 - drop) * 60} r={c.r * (1 + on * 0.25)} s={side(i)} glow={on} o={drop} />;
    })}
  </g>
);
/** the reading of the machine: how many tosses, how many heads, the fraction */
const Reading: React.FC<{t: number; a: number; n: number; x?: number; y?: number}> = ({t, a, n, x = 960, y = 180}) => {
  const f = HEADS[n] / Math.max(1, n);
  return (
    <g transform={`translate(${x} ${y}) scale(${popIn(t, a, 0.45)})`}>
      <Card x={0} y={0} w={1120} h={190}>
        <Txt x={-355} y={-18} s={40} c="#6f7fa3">
          TOSSES
        </Txt>
        <Txt x={-355} y={58} s={78} c={NAVY}>
          {n >= 1000 ? '1,000' : n}
        </Txt>
        <Txt x={-30} y={-18} s={40} c={BLUE}>
          HEADS
        </Txt>
        <Txt x={-30} y={58} s={78} c={BLUE}>
          {HEADS[n]}
        </Txt>
        <rect x={160} y={-72} width={372} height={144} rx={22} fill={BLUE} />
        <Txt x={346} y={34} s={104}>
          {(Math.round(f * 100) / 100).toString()}
        </Txt>
      </Card>
    </g>
  );
};
/** the share of heads after n tosses, drawn into the sky above the pier: 1 toss at the bottom, 1,000 at the top */
const GY = (n: number) => 800 - (Math.log10(n) / 3) * 385;

/* 11  But ten tosses are only gossip ... the law of large numbers. */
const S11: React.FC<T> = ({t}) => {
  const cutA = wd(11, 'After') - 0.15,
    cutB = wd(11, 'After', 2) - 0.12,
    cutC = wd(11, 'The') - 0.12,
    go = wd(11, 'gossip');
  if (t < cutA) {
    const v = fly(t, [[L(11) - 0.4, 960, 700, 1.2], [go, 960, 730, 1.42], [cutA, 960, 720, 1.5]]);
    return (
      <g>
        <Paint />
        <Stage id="workshop" v={v}>
          <Machine t={t} x={980} y={930} s={0.62} p={0.05} n={10} count={10} steam={0.6} />
          {[...Array(10)].map((_, i) => {
            const pair = i % 2 ? -1 : 1,
              x = 268 + i * 154;
            return <CoinGuy key={i} t={t} x={x + pair * 20} y={1006 + (i % 3) * 8} r={66} s={side(i)} feel={i % 4 === 2 ? 'wow' : i % 4 === 1 ? 'joy' : 'calm'} lx={pair} a={pair * (8 + 4 * sn(t, 0.7, i * 0.13))} arms={i % 2 ? 'hold' : 'point'} flip={pair < 0} hat={false} seed={i} />;
          })}
        </Stage>
        <Say t={t} a={L(11) + 0.3} x={600} y={430} tx={530} ty={690} s={52} c={BLUE}>
          0.7, I heard
        </Say>
        <Say t={t} a={wd(11, 'are')} x={1610} y={430} tx={1450} ty={690} s={52} c={BLUE}>
          0.7? No!
        </Say>
        <Pop t={t} a={go} x={960} y={200} s={140} edge={PINK}>
          just gossip
        </Pop>
      </g>
    );
  }
  if (t < cutC) {
    const big = t > cutB,
      n = big ? Math.round(100 + 900 * pr(t, cutB + 0.05, wd(11, 'thousand') + 0.45, lin)) : Math.round(10 + 90 * pr(t, cutA, wd(11, 'hundred') + 0.25, lin)),
      v = big ? fly(t, [[cutB, 960, 700, 1.4], [wd(11, 'thousand') + 0.6, 960, 560, 1.03], [cutC, 960, 570, 1.08]]) : fly(t, [[cutA, 960, 700, 1.5], [cutB, 960, 640, 1.16]]);
    return (
      <g>
        <Paint />
        <Stage id="plaza" v={v}>
          <Square t={t} n={big ? 1000 : 100} upto={n} />
        </Stage>
        <Reading t={t} a={cutA} n={n} />
        <Source t={t} a={cutB + 1} b={cutC} />
      </g>
    );
  }
  const end = wd(11, 'half') + 0.15,
    law = wd(11, 'law') - 0.1,
    u = pr(t, cutC + 0.2, end, (x) => mix(x, eio(x), 0.4)),
    n = Math.max(1, Math.round(Math.pow(10, u * 3))),
    pts: string[] = [];
  for (let i = 1; i <= n; i++) if (i < 60 || i % (i < 300 ? 2 : 5) === 0 || i === n) pts.push(`${PX(HEADS[i] / i).toFixed(1)} ${GY(i).toFixed(1)}`);
  const bx = PX(HEADS[n] / n),
    by = GY(n),
    v = fly(t, [[cutC, 1160, 720, 1.42], [cutC + 1.4, 980, 640, 1.2], [end, 960, 580, 1.08], [LE(11) + 0.5, 960, 546, 1.02]]);
  return (
    <g>
      <Paint />
      <Stage id="pier" v={v}>
        <Deck t={t} half={1} />
        <Post t={t} x={PX(0) - 92} k={1} n="0" c="#8a6ad8" />
        <Post t={t} x={PX(1) + 92} k={1} n="1" c="#17a673" />
        {[10, 100, 1000].map((q) => (
          <g key={q} opacity={n >= q * 0.8 ? 1 : 0.35}>
            <path d={`M${PX(0.22)} ${GY(q)}H${PX(0.95)}`} stroke="#fff" strokeWidth={5} strokeDasharray="2 18" strokeLinecap="round" />
            <Txt x={PX(0.2)} y={GY(q) + 14} s={44} c={NAVY} anchor="end">
              {q === 1000 ? '1,000 tosses' : `${q} tosses`}
            </Txt>
          </g>
        ))}
        <path d={`M${PX(0.5)} ${PY - 10}V150`} stroke={PINK} strokeWidth={9} strokeDasharray="26 18" />
        <path d={'M' + pts.join('L')} stroke="#fff" strokeWidth={17} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d={'M' + pts.join('L')} stroke={BLUE} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {/* the coin goes up in a small balloon, blown left and right by every toss */}
        <g transform={`translate(${bx} ${by}) rotate(${sn(t, 1.9) * 4}) scale(.82)`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
          <path d="M-30 -66L-46 -122M30 -66L46 -122" strokeWidth={3.5} />
          <path d="M0 -286Q84 -286 84 -206Q84 -150 40 -112H-40Q-84 -150 -84 -206Q-84 -286 0 -286Z" fill="url(#gT)" />
          <path d="M0 -286Q34 -270 34 -206Q34 -150 16 -112H-16Q-34 -150 -34 -206Q-34 -270 0 -286Z" fill="#fff" />
          <g transform="translate(0 -58)">
            <Disc t={t} r={36} s={side(n - 1)} feel={t > end ? 'joy' : 'wow'} />
          </g>
          <path d="M-42 -44H42L32 6H-32Z" fill="url(#gSpoon)" />
          <path d="M-38 -26H38M-35 -10H35" stroke="#a8662a" strokeWidth={4} />
        </g>
      </Stage>
      <Pop t={t} a={end - 0.35} b={law - 0.05} x={1400} y={300} s={150} edge={PINK}>
        {'0.51'}
      </Pop>
      <Pop t={t} a={law} x={960} y={94} s={116} edge={PINK}>
        LAW OF LARGE NUMBERS
      </Pop>
    </g>
  );
};

/* 12  So tails caught up? No ... The lead just got lost in the crowd. */
const S12: React.FC<T> = ({t}) => {
  const no = wd(12, 'No'),
    cutA = wd(12, 'After') - 0.15,
    cutB = wd(12, 'After', 2) - 0.12,
    pay = wd(12, 'Nothing') - 0.12,
    lost = wd(12, 'The') - 0.12;
  if (t < cutA) {
    const f = pr(t, no, no + 0.3, ei),
      up = t < no ? 40 + Math.abs(sn(t, 1.3)) * 70 : 90 * (1 - f),
      v = knock(fly(t, [[L(12) - 0.4, 960, 600, 1.12], [no, 960, 590, 1.16], [cutA, 960, 590, 1.2]]), t, no + 0.3, 16);
    return (
      <g>
        <Paint />
        <Stage id="plaza" v={v}>
          <Square t={t} n={100} />
          {f < 1 ? <Kid t={t} id="girljoy" x={960} y={1010 - up} gh={620} mood="laugh" a={sn(t, 1.1) * 4} /> : <Kid t={t} id="girlshock" x={960} y={1016} gh={620} mood="worry" />}
          <Poof t={t} a={no + 0.3} x={960} y={1010} r={80} n={10} c="#fff" />
        </Stage>
        <Pop t={t} a={L(12)} x={960} y={120} s={118} edge={PINK}>
          tails caught up?
        </Pop>
        <Cross t={t} a={no} x={1590} y={120} s={80} />
      </g>
    );
  }
  if (t < cutB) {
    const ah = wd(12, 'ahead'),
      go = pr(t, wd(12, 'heads') - 0.3, wd(12, 'heads') + 0.4, back),
      v = fly(t, [[cutA, 960, 700, 1.2], [ah, 960, 680, 1.12], [cutB, 960, 690, 1.16]]);
    // three pairs hold hands; four heads find no partner
    const Hs = [...Array(10)].map((_, i) => i).filter((i) => side(i) === 'H' && !SPARE10.has(i)),
      Ts = [...Array(10)].map((_, i) => i).filter((i) => side(i) === 'T'),
      Sp = [...SPARE10];
    return (
      <g>
        <Paint />
        <Stage id="plaza" v={v}>
          {Ts.map((q, i) => (
            <g key={i}>
              <CoinGuy t={t} x={mix(lie(10, Hs[i]).x, 300 + i * 176, go)} y={mix(1000, 850, go)} r={mix(74, 56, go)} s="H" hat={false} lx={1} seed={i} />
              <CoinGuy t={t} x={mix(lie(10, q).x, 384 + i * 176, go)} y={mix(1000, 850, go)} r={mix(74, 56, go)} s="T" hat={false} lx={-1} seed={i + 4} />
            </g>
          ))}
          {Sp.map((q, i) => (
            <CoinGuy key={q} t={t} x={mix(lie(10, q).x, 950 + i * 200, go)} y={mix(1000, 1010, go) - Math.abs(sn(t, 0.9, i * 0.2)) * 26 * go} r={mix(74, 104, go)} s="H" feel={go > 0.5 ? 'joy' : 'calm'} arms={go > 0.5 ? 'up' : 'down'} hat={false} seed={i + 8} />
          ))}
        </Stage>
        <Point2 t={t} a={cutA} x={960} y={330} s="after 10 tosses" />
        <Pop t={t} a={wd(12, 'four')} x={960} y={180} s={150} edge={BLUE}>
          4 ahead
        </Pop>
      </g>
    );
  }
  const tw = wd(12, 'twenty'),
    back2 = t > lost,
    v = fly(t, [[cutB, 960, 720, 1.5], [tw - 0.3, 960, 640, 1.16], [pay, 960, 640, 1.2], [lost, 960, 680, 1.34], [LE(12) + 0.7, 960, 560, 1.03]]),
    fade = 1 - pr(t, wd(12, 'lost') - 0.4, wd(12, 'crowd') + 0.2),
    pp = popIn(t, pay) * (1 - pr(t, lost - 0.1, lost + 0.2, ei));
  return (
    <g>
      <Paint />
      <Stage id="plaza" v={v}>
        <Square t={t} n={1000} star={SPARE1000} shine={cl(pr(t, tw - 0.3, tw + 0.2)) * fade} />
      </Stage>
      {!back2 && t < pay && <Point2 t={t} a={cutB} x={960} y={330} s="after 1,000 tosses" />}
      <Pop t={t} a={tw} b={pay} x={960} y={180} s={150} edge={BLUE}>
        20 ahead
      </Pop>
      {pp > 0 && (
        <g transform={`translate(960 430) scale(${pp})`}>
          <Card x={0} y={0} w={1040} h={430}>
            <Txt x={0} y={-140} s={56} c={PINK}>
              TAILS OWED BY THE COIN
            </Txt>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <path d={`M-440 ${-46 + i * 74}H440`} stroke="#cfd6e8" strokeWidth={5} />
                <Txt x={-430} y={-62 + i * 74} s={42} c="#6f7fa3" anchor="start">
                  {['10 tosses', '100 tosses', '1,000 tosses'][i]}
                </Txt>
              </g>
            ))}
            <Stamp x={170} y={30} k={pr(t, wd(12, 'paid') - 0.1, wd(12, 'paid') + 0.12, lin)} s={92}>
              NOTHING
            </Stamp>
          </Card>
          <CoinGuy t={t} x={610} y={350} r={110} s="H" feel="calm" arms="shrug" lx={-0.8} />
        </g>
      )}
      <Pop t={t} a={wd(12, 'lost')} x={960} y={190} s={118} edge={BLUE}>
        lost in the crowd
      </Pop>
      <Source t={t} a={cutB} b={LE(12) + 2} />
    </g>
  );
};

/* 13  Now the big question. What comes straight after five heads? ... That is a shrug. */
const S13: React.FC<T> = ({t}) => {
  const cutA = wd(13, 'What') - 0.12,
    hap = wd(13, 'It') - 0.1,
    cutB = wd(13, 'Next') - 0.15,
    h16 = wd(13, 'sixteen'),
    t15 = wd(13, 'fifteen'),
    cutC = wd(13, 'That') - 0.12;
  if (t < cutA) {
    const v = fly(t, [[L(13) - 0.4, 960, 660, 1.16], [cutA, 1080, 690, 1.42]]);
    return (
      <g>
        <Paint />
        <Stage id="veranda" v={v}>
          {[0, 1, 2, 3, 4].map((i) => (
            <CoinGuy key={i} t={t} x={300 + i * 210} y={1010} r={88} s="H" feel="calm" lx={1} seed={i} hat={false} />
          ))}
          <Glow x={1430} y={850} r={330} c="#fff2a0" o={0.8} />
          <g transform={`translate(1430 ${860 + sn(t, 1.6) * 10}) rotate(${sn(t, 2.1) * 5})`}>
            <circle r={150} fill="url(#gGold)" stroke={INK} strokeWidth={8} />
            <circle r={122} fill="#fff" stroke="#b87d10" strokeWidth={5} />
            <Txt x={0} y={66} s={190} c={PINK}>
              ?
            </Txt>
          </g>
        </Stage>
        <Pop t={t} a={wd(13, 'big')} x={960} y={190} s={118} edge={NAVY}>
          the big question
        </Pop>
      </g>
    );
  }
  if (t < cutB) {
    // the whole list of tosses rolls past a window that stops at every five heads in a row
    const first = AFTER5[0],
      s = t < hap ? mix(first - 13, first, pr(t, cutA, wd(13, 'five') - 0.1, eo)) : mix(first, 999, pr(t, hap, wd(13, 'times') + 0.25, (x) => mix(x, eio(x), 0.6))),
      GAP = 170,
      fr = popIn(t, wd(13, 'after') - 0.2),
      seen = AFTER5.filter((i) => i <= s + 0.02).length,
      v = fly(t, [[cutA, 960, 600, 1.2], [cutB, 960, 610, 1.3]]),
      slow = t < hap;
    const i0 = Math.floor(s) - 7;
    return (
      <g>
        <Paint />
        <Stage id="plaza" v={v} />
        <rect x={-20} y={420} width={1960} height={250} fill="#fffdf8" stroke={INK} strokeWidth={7} />
        <path d="M0 444H1920M0 646H1920" stroke="#e3d8ee" strokeWidth={10} strokeDasharray="34 26" strokeDashoffset={s * GAP} />
        {[...Array(15)].map((_, k) => {
          const i = i0 + k;
          if (i < 0 || i > 999) return null;
          const x = 1300 + (i - s) * GAP;
          return (
            <g key={i} transform={`translate(${x} 545)`}>
              <Disc t={t} r={74} s={side(i)} plain />
            </g>
          );
        })}
        <g transform={`translate(${1300 - 3 * GAP} 545) scale(${fr})`} opacity={AFTER5.includes(Math.round(s)) ? 1 : 0.4}>
          <rect x={-2.5 * GAP} y={-112} width={GAP * 5} height={224} rx={36} fill="none" stroke={INK} strokeWidth={26} />
          <rect x={-2.5 * GAP} y={-112} width={GAP * 5} height={224} rx={36} fill="none" stroke={GOLD} strokeWidth={14} />
        </g>
        <g transform={`translate(1300 545) scale(${fr})`}>
          <circle r={88} fill="none" stroke={INK} strokeWidth={26} />
          <circle r={88} fill="none" stroke="#fff" strokeWidth={14} />
          <path d={`M0 -176L-34 -232H34Z`} fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" transform={`translate(0 ${sn(t, 0.8) * 8})`} />
        </g>
        {slow ? (
          <g>
            <Pop t={t} a={wd(13, 'five')} x={790} y={300} s={96} edge={BLUE}>
              five heads
            </Pop>
            <Pop t={t} a={wd(13, 'comes') + 0.1} x={1430} y={215} s={96} edge={PINK}>
              next?
            </Pop>
          </g>
        ) : (
          <g>
            <Pop t={t} a={hap} x={960} y={230} s={180} edge={NAVY}>
              {`${seen} times`}
            </Pop>
          </g>
        )}
        <CoinGuy t={t} x={420} y={1000} r={92} s="H" feel="wow" lx={sn(t, slow ? 2 : 0.3)} arms="point" />
        <Txt x={1000} y={790} s={54} c={NAVY}>
          {`toss ${Math.min(1000, Math.round(s) + 1).toLocaleString('en-IN')} of 1,000`}
        </Txt>
        <Source t={t} a={cutA} b={cutB + 9} />
      </g>
    );
  }
  const Hs = AFTER5.filter((i) => side(i) === 'H').length,
    Ts = AFTER5.length - Hs,
    v = knock(knock(fly(t, [[cutB, 960, 560, 1.12], [t15, 960, 600, 1.2], [cutC, 960, 600, 1.16], [LE(13) + 0.5, 960, 610, 1.32]]), t, h16 + 0.25, 8), t, t15 + 0.25, 8);
  const pile = (n: number, s: Side, x: number, a: number, b: number) =>
    [...Array(n)].map((_, i) => {
      const at0 = mix(a, b, i / n),
        q = pr(t, at0 - 0.2, at0, ei);
      return t < at0 - 0.2 ? null : (
        <g key={i} transform={`translate(${x + sn(i * 2.7, 6) * 5} ${mix(200, 964 - i * 25, q)})`} stroke={INK} strokeWidth={4.5}>
          <path d="M-92 -12V8A92 20 0 0 0 92 8V-12Z" fill="url(#gEdge)" />
          <ellipse cy={-12} rx={92} ry={20} fill={s === 'H' ? 'url(#gH)' : 'url(#gT)'} />
          <ellipse cy={-12} rx={72} ry={13} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6} />
        </g>
      );
    });
  const sh = wd(13, 'shrug');
  return (
    <g>
      <Paint />
      <Stage id="workshop" v={v}>
        <clipPath id="win13">
          <path d="M688 802V230Q700 6 960 6Q1220 6 1238 230V802Z" />
        </clipPath>
        <g clipPath="url(#win13)">
          <Kid t={t} id="gransneak" x={mix(1500, 420, pr(t, cutC - 0.3, LE(13) + 0.3, lin))} y={1150 - walkBob(t, 0.5)} gh={760} mood="sly" lx={-0.6} />
        </g>
        <g opacity={t > cutC - 0.4 ? 0.9 : 0} stroke="#cfc4b6" strokeWidth={11} fill="none">
          <path d="M960 180V806M808 300V806M1112 300V806M694 460H1236M694 632H1236" />
        </g>
        <clipPath id="bench13">
          <rect x={-200} y={-200} width={2400} height={1104} />
        </clipPath>
        <g clipPath="url(#bench13)">
          <Kid t={t} id="girlpeer" x={330} y={1250} gh={900} mood={t > sh ? 'happy2' : 'sly'} lx={0.8} ly={0.1} />
        </g>
        {pile(Hs, 'H', 760, cutB + 0.1, h16 + 0.25)}
        {pile(Ts, 'T', 1280, wd(13, 'tails') - 0.4, t15 + 0.25)}
        <CoinGuy t={t} x={1020} y={1000} r={112} s={t > cutC ? 'H' : 'T'} feel={t > sh - 0.2 ? 'hm' : 'calm'} arms={t > cutC + 0.1 ? 'shrug' : 'down'} lx={t < t15 ? sn(t, 1.4) : 0} up={hump(t, sh, sh + 0.35) * 30} />
        <g transform={`translate(760 ${964 - Hs * 25 - 84}) scale(${popIn(t, h16)})`}>
          <Card x={0} y={0} w={190} h={112} c="#dff2ff">
            <Txt x={0} y={28} s={82} c={BLUE}>
              {Hs}
            </Txt>
          </Card>
        </g>
        <g transform={`translate(1280 ${964 - Ts * 25 - 84}) scale(${popIn(t, t15)})`}>
          <Card x={0} y={0} w={190} h={112} c="#ffe3ee">
            <Txt x={0} y={28} s={82} c={PINK}>
              {Ts}
            </Txt>
          </Card>
        </g>
      </Stage>
      <Pop t={t} a={wd(13, 'debt') - 0.05} b={wd(13, 'That', 2)} x={960} y={150} s={120} edge={PINK}>
        not a debt
      </Pop>
      <Pop t={t} a={sh - 0.05} x={960} y={150} s={132} edge={BLUE}>
        a shrug
      </Pop>
      <Source t={t} a={cutB - 9} b={LE(13) + 3} />
    </g>
  );
};

/* 14  The coin is not keeping score. Each toss is independent ... every day is the first day. */
const S14: React.FC<T> = ({t}) => {
  const cutA = wd(14, 'Each') - 0.15,
    cutB = wd(14, 'For') - 0.15,
    ind = wd(14, 'independent');
  if (t < cutA) {
    const v = fly(t, [[L(14) - 0.4, 960, 600, 1.12], [cutA, 1080, 680, 1.4]]);
    return (
      <g>
        <Paint />
        <Stage id="veranda" v={v}>
          <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <path d="M560 660V1010M1000 660V1010" strokeWidth={20} />
            <path d="M560 660V1010M1000 660V1010" stroke="#eab36c" strokeWidth={10} />
            <rect x={460} y={330} width={640} height={390} rx={26} fill="url(#gWood)" />
            <rect x={494} y={364} width={572} height={322} rx={14} fill="#2f7f74" />
          </g>
          <Txt x={780} y={440} s={62}>
            SCORE
          </Txt>
          <path d="M530 470H1030M780 480V670" stroke="#d9f2ea" strokeWidth={6} strokeLinecap="round" />
          <Txt x={650} y={540} s={50} c="#a5e2ff">
            H
          </Txt>
          <Txt x={910} y={540} s={50} c="#ffb0ce">
            T
          </Txt>
          {/* nobody has written anything: there is only a small flower */}
          <g transform="translate(910 620)" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round">
            <circle r={9} />
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} cx={Math.cos(i * 1.257) * 20} cy={Math.sin(i * 1.257) * 20} r={11} />
            ))}
          </g>
          {/* a deckchair, and the scorer */}
          <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <Sh x={1390} y={1020} w={220} />
            {/* two crossed frames and a striped sling hanging between them */}
            <g fill="none" strokeLinecap="round">
              <path d="M1236 1016L1576 690M1560 1016L1226 846" strokeWidth={25} />
              <path d="M1236 1016L1576 690M1560 1016L1226 846" stroke="#e2a45c" strokeWidth={14} />
              <path d="M1572 700Q1512 880 1430 912Q1340 940 1232 850" strokeWidth={54} />
              <path d="M1572 700Q1512 880 1430 912Q1340 940 1232 850" stroke="#fff" strokeWidth={42} />
              <path d="M1572 700Q1512 880 1430 912Q1340 940 1232 850" stroke={PINK} strokeWidth={14} />
              <circle cx={1409} cy={939} r={8} fill="url(#gBrass)" strokeWidth={4} />
            </g>
          </g>
          <CoinGuy t={t} x={1350} y={905} r={92} s="H" feel="sleep" arms="hold" a={24} />
        </Stage>
        <Pop t={t} a={wd(14, 'not')} x={1440} y={250} s={110} edge={NAVY}>
          no score
        </Pop>
      </g>
    );
  }
  if (t < cutB) {
    const cut = ind + 0.05,
      v = fly(t, [[cutA, 960, 520, 1.1], [ind, 960, 520, 1.16], [cutB, 960, 480, 1.04]]),
      snip = t < cut ? 1 - Math.abs(Math.sin((t - cutA) * 6)) * 0.5 : pr(t, cut + 0.1, cut + 0.5);
    return (
      <g>
        <Paint />
        <Stage id="meadow" v={v}>
          {[0, 1, 2, 3, 4].map((i) => {
            const d = Math.max(0, t - cut - (i % 3) * 0.08),
              x = 330 + i * 315 + sn(t, 2.6, i * 0.23) * 10 + (i - 2) * d * 16,
              y = 770 + sn(t, 2.2, i * 0.31) * 12 - (i % 2 ? 34 : 0) * cl(d) - d * d * (4 + 8 * rnd(i)) - d * 26 * rnd(i * 3 + 1);
            const s = side(i);
            return (
              <g key={i}>
                {/* the thread people imagine between one toss and the next */}
                {i < 4 &&
                  (t < cut ? (
                    <path d={`M${x + 90} ${y}Q${x + 158} ${y + 60 + sn(t, 1.2) * 8} ${330 + (i + 1) * 315 - 90} ${770}`} stroke={INK} strokeWidth={9} fill="none" strokeDasharray="1 0" />
                  ) : (
                    <path d={`M${x + 90} ${y}q30 ${50 + d * 50} ${12 + sn(t, 1, i) * 12} ${110}`} stroke={INK} strokeWidth={8} fill="none" opacity={cl(2.2 - d)} />
                  ))}
                {d > 0 && (
                  <g transform={`translate(${x} ${y - 98}) scale(${popIn(t, cut + 0.1 + i * 0.05)})`} stroke={INK} strokeWidth={5}>
                    <path d={`M0 0Q${sn(t, 1.5, i) * 14} -50 0 -100`} fill="none" />
                    <path d="M0 -100L-12 -84H12Z" fill={HUTS[i * 2]} />
                    <ellipse cy={-176} rx={64} ry={78} fill={HUTS[i * 2]} />
                    <path d="M-34 -204Q-24 -232 4 -236" stroke="#fff" strokeWidth={9} fill="none" opacity={0.8} strokeLinecap="round" />
                  </g>
                )}
                <g transform={`translate(${x} ${y}) rotate(${sn(t, 2, i * 0.3) * 6})`}>
                  <Disc t={t} r={96} s={s} feel={d > 0 ? 'joy' : 'calm'} lx={0.4} seed={i} />
                </g>
              </g>
            );
          })}
          <Scissors x={mix(1290, 960, pr(t, cutA, ind - 0.2))} y={mix(1060, 878, pr(t, cutA, ind - 0.2)) + pr(t, cut + 0.3, cut + 1, ei) * 700} s={1.5} open={snip} a={54} />
        </Stage>
        <Pop t={t} a={ind - 0.05} x={960} y={130} s={160} edge={PINK}>
          INDEPENDENT
        </Pop>
        <Pop t={t} a={wd(14, 'changes')} x={960} y={960} s={92} edge={NAVY}>
          the past changes nothing
        </Pop>
      </g>
    );
  }
  const walk = pr(t, cutB, wd(14, 'every') + 0.1, lin),
    bk = popIn(t, wd(14, 'coin', 2)),
    v = fly(t, [[cutB, 760, 640, 1.18], [LE(14) + 0.6, 900, 660, 1.4]]);
  return (
    <g>
      <Paint />
      <Stage id="memory" v={v}>
        <Sh x={mix(2050, 1420, pr(t, cutB, LE(14) + 0.6, lin))} y={1036} w={130} />
        <Kid t={t} id="gransneak" x={mix(2050, 1420, pr(t, cutB, LE(14) + 0.6, lin))} y={1034 - walkBob(t, 0.6)} gh={600} mood="sly" lx={-0.7} />
        <Dish t={t} x={at('gransneak', mix(2050, 1420, pr(t, cutB, LE(14) + 0.6, lin)), 1034 - walkBob(t, 0.6), 600, 130, 490)[0]} y={at('gransneak', 1420, 1034 - walkBob(t, 0.6), 600, 130, 455)[1]} s={0.56} lid={0} />
        <CoinGuy t={t} x={mix(-60, 500, walk)} y={1020} r={140} s="H" feel={t > wd(14, 'every') ? 'wow' : 'joy'} go={walk < 1 ? 1 : 0} bag arms={walk < 1 ? 'down' : 'wave'} lx={walk < 1 ? 1 : sn(t, 1.2)} ly={walk < 1 ? 0 : -0.5} />
        <g transform={`translate(1000 560) rotate(-3) scale(${bk})`}>
          <Card x={0} y={0} w={470} h={560}>
            <Txt x={0} y={-214} s={50} c={PINK}>
              VISITORS
            </Txt>
            {[...Array(7)].map((_, i) => (
              <g key={i} opacity={i < 6 ? 1 : pr(t, wd(14, 'first') - 0.1, wd(14, 'first') + 0.2)}>
                <path d={`M-200 ${-134 + i * 62}H200`} stroke="#d5dcee" strokeWidth={4} />
                <Txt x={0} y={-146 + i * 62} s={34} c={NAVY}>
                  {`Day ${i + 1}: first time here!`}
                </Txt>
              </g>
            ))}
          </Card>
        </g>
      </Stage>
    </g>
  );
};

/* 15  But isn't six heads in a row rare? ... Only two paths were left, equally likely. */
const S15: React.FC<T> = ({t}) => {
  const cutA = wd(15, 'Six', 2) - 0.2,
    six4 = wd(15, 'sixty-four'),
    one = wd(15, 'one'),
    all = wd(15, 'all'),
    but = wd(15, 'But', 2) - 0.1,
    cutB = wd(15, 'Only', 2) - 0.12;
  if (t < cutA) {
    const v = fly(t, [[L(15) - 0.4, 960, 720, 1.5], [cutA, 960, 690, 1.24]]);
    return (
      <g>
        <Paint />
        <Stage id="meadow" v={v}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <CoinGuy key={i} t={t} x={410 + i * 220} y={930 - Math.abs(sn(t, 1.2, i * 0.13)) * 30} r={92} s="H" feel={t > wd(15, 'rare') ? 'joy' : 'calm'} arms={t > wd(15, 'rare') ? 'up' : 'down'} hat={i === 5} seed={i} />
          ))}
        </Stage>
        <Pop t={t} a={wd(15, 'rare') - 0.1} x={960} y={200} s={180} edge={BLUE}>
          rare? yes
        </Pop>
      </g>
    );
  }
  const grown = kf(t, [[cutA + 0.1, 0], [six4 + 0.55, 6]], lin),
    lit = pr(t, one - 0.1, all + 0.45, lin),
    s0 = wd(15, 'walked') - 0.45,
    s1 = wd(15, 'it', 2) - 0.05,
    st = cl((t - s0) / (s1 - s0)) * 5,
    j = Math.min(4, Math.floor(st)),
    cur = node('HHHHH'.slice(0, j + 1)),
    [wx, wy] = t < s0 ? [960, 990] : onPath(cur, eio(cl(st - j))),
    five = node('HHHHH'),
    gone = Math.floor(st + 0.35);
  const keep = (p: string) => {
    if (t < but) return 1;
    const ok = p.startsWith('HHHHHH'.slice(0, Math.min(p.length, gone)));
    return ok ? 1 : 0.1;
  };
  if (t < cutB) {
    const v0 = fly(t, [[cutA, 960, 760, 1.5], [six4 + 0.4, 960, 560, 1.04], [all + 0.3, 960, 540, 1.03], [s0, 960, 720, 1.4]]),
      // the camera walks with her, a little smoother than she does
      spot = (q: number): [number, number] => {
        const c5 = Math.min(5, Math.max(0, q)),
          jj = Math.min(4, Math.floor(c5));
        return onPath(node('HHHHH'.slice(0, jj + 1)), eio(cl(c5 - jj)));
      },
      near = [-0.6, -0.3, 0, 0.3, 0.6].map((d) => spot(st + d)),
      mean = (i: 0 | 1) => near.reduce((q, p) => q + p[i], 0) / 5,
      follow = pr(t, s0 - 0.2, s0 + 0.7, eio),
      v = {cx: mix(v0.cx, mean(0) + 60, follow), cy: mix(v0.cy, mean(1) - 60, follow), z: mix(v0.z, 1.75, follow)};
    return (
      <g>
        <Paint />
        <Stage id="meadow" v={v}>
          <Tree t={t} grown={grown} keep={keep} lit={t > but ? 0 : lit} />
          {t > but &&
            [1, 2, 3, 4, 5].map((h) => {
              const q = node('HHHHH'.slice(0, h)),
                k = popIn(t, s0 + ((s1 - s0) * h) / 5 - 0.05, 0.25);
              return k <= 0 ? null : (
                <g key={h} transform={`translate(${q.x} ${q.y}) scale(${k})`}>
                  <Disc t={t} r={34 - h * 2.4} s="H" plain />
                </g>
              );
            })}
          {t > but - 0.1 && (
            <g>
              <CoinGuy t={t} x={wx + 66} y={wy + 8} r={mix(38, 26, st / 5)} s="H" go={1} lx={-1} />
              <Kid t={t} id="girlsure" x={wx - 10} y={wy + 4 - walkBob(t, 0.35)} gh={mix(250, 176, st / 5)} mood="happy2" lx={0.6} a={sn(t, 0.87) * 2} />
            </g>
          )}
        </Stage>
        <Pop t={t} a={six4 - 0.05} b={one - 0.1} x={960} y={832} s={100} edge={NAVY}>
          64 paths
        </Pop>
        <Pop t={t} a={one - 0.05} b={but} x={960} y={836} s={112} edge={BLUE}>
          1 in 64
        </Pop>
        <Pop t={t} a={but + 0.3} x={1420} y={940} s={108} edge={BLUE}>
          {`${Math.min(5, Math.max(0, Math.floor(st + 0.1)))} steps done`}
        </Pop>
      </g>
    );
  }
  // the last fork, close up
  const two = wd(15, 'two'),
    eq = wd(15, 'equally'),
    v = fly(t, [[cutB, 960, 640, 1.12], [eq, 960, 595, 1.09], [LE(15) + 0.6, 960, 590, 1.14]]),
    way = (d: number) => `M960 1180C960 940 ${960 + d * 90} 820 ${960 + d * 330} 700S${960 + d * 470} 560 ${960 + d * 480} 470`;
  return (
    <g>
      <Paint />
      <Stage id="meadow" v={v}>
        {[-1, 1].map((d) => {
          const s: Side = d < 0 ? 'T' : 'H',
            k = pr(t, cutB - 0.1, two + 0.2);
          return (
            <g key={d} fill="none" strokeLinecap="round">
              <path d={way(d)} stroke={INK} strokeWidth={118} strokeDasharray={`${1000 * k} 2000`} />
              <path d={way(d)} stroke="#fff7e4" strokeWidth={106} strokeDasharray={`${1000 * k} 2000`} />
              <path d={way(d)} stroke={hue(s)} strokeWidth={48} strokeDasharray={`${1000 * k} 2000`} />
              <path d={way(d)} stroke="#fff" strokeWidth={8} strokeDasharray="26 34" strokeDashoffset={-t * 60} opacity={k >= 1 ? 0.9 : 0} />
            </g>
          );
        })}
        {[-1, 1].map((d) => {
          const s: Side = d < 0 ? 'T' : 'H';
          return (
            <g key={d} transform={`translate(${960 + d * 480} 452) scale(${popIn(t, two - 0.05 + (d + 1) * 0.08, 0.4)})`}>
              <path d="M-128 20V-120Q-128 -248 0 -248Q128 -248 128 -120V20H84V-116Q84 -200 0 -200Q-84 -200 -84 -116V20Z" fill="url(#gStone)" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
              <g transform="translate(0 -94)">
                <Disc t={t} r={78} s={s} plain />
              </g>
            </g>
          );
        })}
        <Kid t={t} id="girlshock" x={900} y={1058} gh={560} mood="calm" lx={sn(t, 1.7)} ly={-0.4} />
        <CoinGuy t={t} x={1130} y={1050} r={78} s="H" feel="calm" arms="shrug" lx={sn(t, 1.7, 0.5)} />
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${960 + d * 690} 420) scale(${popIn(t, eq - 0.05, 0.4)})`}>
            <Card x={0} y={0} w={180} h={260}>
              <Frac x={0} y={-10} s={104} top="1" bot="2" c={d < 0 ? PINK : BLUE} />
            </Card>
          </g>
        ))}
      </Stage>
      <Pop t={t} a={eq} x={960} y={250} s={86} edge={NAVY}>
        equally likely
      </Pop>
    </g>
  );
};

/* 16  Thinking that a coin owes you something is called the gambler's fallacy ... dessert. */
const S16: React.FC<T> = ({t}) => {
  const ow = wd(16, 'owes'),
    gf = wd(16, "gambler's"),
    cutA = wd(16, 'No') - 0.15;
  if (t < cutA) {
    const v = knock(fly(t, [[L(16) - 0.4, 900, 620, 1.2], [ow, 980, 640, 1.26], [gf, 960, 590, 1.12], [cutA, 960, 590, 1.16]]), t, gf + 0.1, 20),
      turn = pr(t, ow + 0.55, ow + 0.95, lin),
      fx = Math.abs(Math.cos(turn * Math.PI));
    return (
      <g>
        <Paint />
        <Stage id="veranda" v={v}>
          <Sh x={420} y={1022} w={170} />
          <Kid t={t} id="girlsure" x={420} y={1018} gh={680} mood={t > gf ? 'worry' : 'sly'} lx={0.9} a={sn(t, 1.9)} />
          <CoinGuy t={t} x={1350} y={1010} r={146} s="H" feel={t > gf ? 'joy' : t > ow ? 'hm' : 'calm'} arms={t > ow - 0.2 ? 'hold' : 'wave'} lx={-0.8} ly={t > ow - 0.2 ? 0.2 : 0} />
          {/* the bill travels from her hand to the coin, which reads it, turns it over, and admires the paper */}
          <g transform={`translate(${mix(680, 1040, pr(t, L(16) + 0.2, ow - 0.1))} ${mix(480, 640, pr(t, L(16) + 0.2, ow - 0.1))}) rotate(${mix(-10, 3, pr(t, L(16) + 0.2, ow - 0.1)) + sn(t, 2.2) * 1.5}) scale(${Math.max(0.03, fx)} 1)`}>
            <path d="M-170 -230H170V214L136 236L102 214L68 236L34 214L0 236L-34 214L-68 236L-102 214L-136 236L-170 214Z" fill="url(#gCard)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            {turn < 0.5 ? (
              <g>
                <Txt x={0} y={-160} s={58} c={PINK}>
                  BILL
                </Txt>
                <Txt x={0} y={-104} s={38} c="#6f7fa3">
                  to: the coin
                </Txt>
                <path d="M-130 -78H130" stroke="#cfd6e8" strokeWidth={5} />
                <Txt x={0} y={-22} s={42} c={NAVY}>
                  you owe me
                </Txt>
                <g transform="translate(0 78)">
                  <Disc t={t} r={74} s="T" plain />
                </g>
              </g>
            ) : (
              <g opacity={0.8}>
                {[[-90, -130], [70, -60], [-50, 30], [90, 110], [-100, 130]].map(([a, b], i) => (
                  <g key={i} transform={`translate(${a} ${b})`}>
                    {[0, 1, 2, 3, 4].map((q) => (
                      <circle key={q} cx={Math.cos(q * 1.257) * 15} cy={Math.sin(q * 1.257) * 15} r={11} fill={HUTS[i]} />
                    ))}
                    <circle r={8} fill="#fff" />
                  </g>
                ))}
              </g>
            )}
          </g>
        </Stage>
        <Stamp x={1170} y={150} k={pr(t, gf - 0.08, gf + 0.12, lin)} s={112} a={-3}>
          GAMBLER'S FALLACY
        </Stamp>
      </g>
    );
  }
  const ds = wd(16, 'dessert'),
    v = fly(t, [[cutA, 960, 560, 1.1], [ds, 900, 590, 1.3], [LE(16) + 0.7, 880, 590, 1.36]]);
  return (
    <g>
      <Paint />
      <Stage id="dining" v={v}>
        <Kid t={t} id="brochew" x={680} y={1092} gh={790} mood={t > ds ? 'laugh' : 'happy2'} lx={0.7} a={sn(t, 1.4) * 1.8} />
        <Kid t={t} id="granguard" x={1420} y={1092} gh={740} mood="calm" lx={sn(t, 2) * 0.9} ly={-0.4} />
        <Table x={LX} y={LY} w={1500} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Cup key={i} x={330 + (i % 2) * 9 + sn(t, 1.2, i * 0.08) * i * 0.8} y={LY + 8 - i * 38} s={1.25} a={i % 2 ? 4 : -3} />
        ))}
        <Dish t={t} x={1050} y={LY - 4} s={1.1} lid={0} />
        <CoinGuy t={t} x={1290} y={LY + 16} r={66} s="H" feel="calm" arms="hat" lx={-1} />
      </Stage>
      <Air t={t} />
      <Pop t={t} a={wd(16, 'gambling') - 0.1} b={wd(16, 'It') - 0.05} x={960} y={170} s={112} edge={PINK}>
        no gambling needed
      </Pop>
      <Pop t={t} a={ds - 0.6} x={1000} y={108} s={100} edge={BLUE}>
        6 out of 6 desserts
      </Pop>
    </g>
  );
};

/* 17  Day seven. No speech. Just a fork, and a probability of one half. Up it goes. */
const S17: React.FC<T> = ({t}) => {
  const fork = wd(17, 'fork'),
    ha = wd(17, 'one') - 0.05,
    up = wd(17, 'Up') + 0.05,
    cut = wd(17, 'goes') + 0.12,
    boat = wd(17, 'speech');
  if (t < cut) {
    const v = fly(t, [[L(17) - 0.4, 960, 560, 1.06], [boat, 1040, 600, 1.2], [fork, 940, 580, 1.2], [ha, 960, 540, 1.16], [cut, 900, 470, 1.36]]),
      f = pr(t, up, cut + 0.1, ei),
      [px, py] = at('girlsure', 560, 1094, 780, 650, 128);
    return (
      <g>
        <Paint />
        <Stage id="dining" v={v}>
          <g transform={`translate(1170 320) rotate(${sn(t, 2.6) * 2})`}>
            <Page t={t} x={0} y={0} s={1.2} k={popIn(t, L(17) - 0.15)} n={7} tint={PINK} />
          </g>
          <Kid t={t} id="granguard" x={1500} y={1092} gh={740} mood={t > fork ? 'sly' : 'calm'} lx={sn(t, 3.2)} ly={-0.9} />
          <Kid t={t} id="girlsure" x={560} y={1094} gh={780} mood="calm" lx={0.8} ly={t > up ? -0.9 : 0} />
          <Table x={LX} y={LY} w={1500} />
          <Dish t={t} x={1210} y={LY - 4} s={1.15} lid={0} thread />
          <Fork x={900} y={mix(-300, LY + 8, pr(t, fork - 0.4, fork, ei))} a={92} s={1} />
          {/* the speech is a paper boat now */}
          <g transform={`translate(${330} ${LY + 6 + sn(t, 2) * 3}) rotate(${sn(t, 2.2) * 5}) scale(${1.1 * popIn(t, boat - 0.25)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M-46 -40L0 -112L46 -40Z" fill="#fff" />
            <path d="M-96 -56L-56 0H56L96 -56L40 -36H-40Z" fill="#f0e8f8" />
            <path d="M-46 -22H34M-40 -11H20" stroke="#b9a9d2" strokeWidth={5} />
          </g>
          <g transform={`translate(${900} ${640}) scale(${popIn(t, ha, 0.4)})`}>
            <Card x={0} y={-70} w={230} h={300}>
              <Frac x={0} y={-12} s={124} top="1" bot="2" c={PINK} />
            </Card>
          </g>
          {t < up ? <CoinGuy t={t} x={px + 6} y={py + 8} r={62} s="H" feel="calm" arms="hat" lx={0.4} sq={hump(t, up - 0.3, up)} /> : <Spin t={t} x={px + 6} y={mix(py - 90, -300, f)} r={66} ang={(t - up) * 1400} />}
        </Stage>
        <Air t={t} />
      </g>
    );
  }
  const v = fly(t, [[cut, 960, 640, 1.4], [LE(17) + 0.8, 960, 400, 1.12]]),
    f = pr(t, cut, LE(17) + 0.6, eo);
  return (
    <g>
      <Paint />
      <Stage id="skylight" v={v} />
      <Rays x={960} y={210} c="#fffbe6" o={0.55} a={t * 5} />
      <Spin t={t} x={960} y={mix(1150, 400, f)} r={mix(70, 190, f)} ang={(t - cut) * 330 + 40} feel="joy" a={sn(t, 3) * 6} />
      <Sparks t={t} n={10} x={500} y={100} w={920} h={760} c="#fff" r={26} />
    </g>
  );
};

/* 18  Tails! Was it due? No. It was one half, exactly as on day one. She bows to the coin ... */
const S18: React.FC<T> = ({t}) => {
  const hit = wd(18, 'Tails') - 0.02,
    was = wd(18, 'Was') - 0.12,
    no = wd(18, 'No'),
    cutB = wd(18, 'It', 2) - 0.15,
    cutC = wd(18, 'She') - 0.15,
    cutD = wd(18, 'The', 2) - 0.12;
  if (t < cutB) {
    const hop = Math.abs(Math.sin((t - hit) * 4.6)) * 130 * cl(1.6 - (t - hit) * 0.5),
      v = knock(fly(t, [[hit - 0.5, 900, 640, 1.4], [hit + 0.4, 940, 560, 1.12], [cutB, 860, 500, 1.24]]), t, hit, 26, 0.5),
      f = pr(t, hit - 0.35, hit, ei),
      j = t > was + 0.3;
    return (
      <g>
        <Paint />
        <Stage id="dining" v={v}>
          <Kid t={t} id="granguard" x={1560} y={1092} gh={740} mood="sly" lx={0.9} ly={-0.4} />
          <Kid t={t} id="brochew" x={330} y={1092} gh={720} mood={j ? 'happy2' : 'shock'} lx={0.8} />
          {j ? <Kid t={t} id="girlsure" x={720} y={1094} gh={780} mood={t > no ? 'happy2' : 'calm'} lx={0.5} ly={-0.6} a={t > no ? sn(t, 0.5) * 2 : 0} /> : <Kid t={t} id="girljoy" x={720} y={1060 - (t > hit ? hop : 0)} gh={790} mood="laugh" a={sn(t, 1.3) * 4} />}
          <Table x={LX} y={LY} w={1500} />
          <Dish t={t} x={1290} y={LY - 4} s={1.05} lid={0} thread />
          {f < 1 ? <Spin t={t} x={960} y={mix(-150, LY - 90, f)} r={120} ang={f * 900} /> : <CoinGuy t={t} x={970} y={LY + 16} r={112} s="T" feel={j ? 'calm' : 'joy'} arms={j ? 'hip' : 'up'} sq={hump(t, hit, hit + 0.25) * 2} lx={j ? -0.6 : 0} />}
          <Poof t={t} a={hit} x={960} y={LY} r={120} n={14} c="#fff" />
          <g transform={`translate(${pr(t, no, no + 0.5, ei) * -900} ${pr(t, no, no + 0.5, ei) * -200}) rotate(${pr(t, no, no + 0.5, ei) * -30})`}>
            <Think t={t} x={1040} y={300} s={0.95} k={popIn(t, was + 0.15)} tx={820} ty={360}>
              <Txt x={8} y={26} s={104} c={PINK}>
                DUE?
              </Txt>
            </Think>
          </g>
        </Stage>
        <Confetti t={t} a={hit} x={960} y={480} n={80} v={1500} />
        <Pop t={t} a={hit} b={was + 0.1} x={1230} y={170} s={180} edge={PINK}>
          TAILS!
        </Pop>
        <Pop t={t} a={no} x={1480} y={190} s={170} edge={NAVY}>
          no
        </Pop>
      </g>
    );
  }
  if (t < cutC) {
    const h = wd(18, 'half'),
      d1 = wd(18, 'day'),
      v = fly(t, [[cutB, 960, 560, 1.12], [cutC, 960, 550, 1.2]]);
    return (
      <g>
        <Paint />
        <Stage id="veranda" v={v}>
          <Sh x={960} y={1022} w={170} />
          <Kid t={t} id="girlsure" x={930} y={1018} gh={600} mood="happy2" lx={sn(t, 1.6)} />
          {[0, 1].map((i) => {
            const k = popIn(t, i ? cutB + 0.05 : wd(18, 'exactly') - 0.15, 0.4),
              x = i ? 1440 : 440;
            return (
              <g key={i} transform={`translate(${x} 470) rotate(${(i ? 3 : -3) + sn(t, 2.4, i * 0.4) * 1.5}) scale(${k})`}>
                <Page t={t} x={0} y={0} s={2.4} n={i ? 7 : 1} tint={i ? PINK : BLUE} />
                <g transform={`translate(0 90) scale(${popIn(t, i ? h - 0.2 : d1)})`}>
                  <Frac x={0} y={0} s={150} top="1" bot="2" c={NAVY} />
                </g>
              </g>
            );
          })}
          <Txt x={945} y={400} s={230} c={NAVY} o={pr(t, wd(18, 'exactly') + 0.15, wd(18, 'exactly') + 0.35)}>
            =
          </Txt>
        </Stage>
      </g>
    );
  }
  if (t < cutD) {
    const b = pr(t, cutC, wd(18, 'bows') + 0.15, eio),
      bump = wd(18, 'to') + 0.12,
      v = knock(fly(t, [[cutC, 960, 640, 1.2], [bump, 960, 672, 1.4], [cutD, 960, 675, 1.42]]), t, bump, 14);
    const off = t > bump ? Math.exp(-(t - bump) * 3) * Math.sin((t - bump) * 14) * 26 : 0;
    return (
      <g>
        <Paint />
        <Stage id="veranda" v={v}>
          <Sh x={640} y={1022} w={160} />
          <Kid t={t} id="girlpeer" x={mix(560, 690, b) - Math.abs(off)} y={1018} gh={760} mood={t > bump ? 'laugh' : 'happy'} lx={0.6} a={b * 5} />
          <CoinGuy t={t} x={mix(1360, 1225, b) + Math.abs(off)} y={1014} r={140} s="T" flip feel={t > bump ? 'wow' : 'joy'} arms="hat" bow={b * 0.85} />
          {t > bump && t < bump + 0.7 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1000 + Math.cos(-2.6 + i * 0.52) * 60} ${600 + Math.sin(-2.6 + i * 0.52) * 60}L${1000 + Math.cos(-2.6 + i * 0.52) * (90 + 60 * (t - bump))} ${600 + Math.sin(-2.6 + i * 0.52) * (90 + 60 * (t - bump))}`} stroke={GOLD} strokeWidth={13} strokeLinecap="round" />)}
        </Stage>
      </g>
    );
  }
  const v = fly(t, [[cutD, 960, 640, 1.5], [LE(18) + 0.7, 960, 600, 1.12]]);
  return (
    <g>
      <Paint />
      <Stage id="memory" v={v}>
        <CoinGuy t={t} x={960} y={1014} r={170} s="T" feel="hm" arms={t > wd(18, 'idea') ? 'shrug' : 'down'} lx={sn(t, 1.3)} ly={-0.3} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${780 + i * 180} ${520 - (i % 2) * 70 + sn(t, 1.6, i * 0.3) * 10}) scale(${popIn(t, wd(18, 'has') + i * 0.18)})`}>
            <text textAnchor="middle" y={40} fontFamily={fontFamily} fontWeight={800} fontSize={150 + (i % 2) * 50} fill={HUTS[i * 2]} stroke={INK} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">
              ?
            </text>
          </g>
        ))}
      </Stage>
    </g>
  );
};

/* 19  Then she lifts the lid ... And Grandmother, just like the coin, remembers nothing. */
const S19: React.FC<T> = ({t}) => {
  const li = wd(19, 'lifts'),
    lid = wd(19, 'lid'),
    cutA = wd(19, 'A') - 0.12,
    hun = wd(19, 'hungry'),
    cutB = wd(19, 'The', 2) - 0.15,
    zero = wd(19, 'zero'),
    cutC = wd(19, 'And', 2) - 0.15,
    rec = LE(19) + 1.7;
  if (t < cutA) {
    const v = knock(fly(t, [[L(19) - 0.4, 960, 600, 1.12], [lid, 1010, 640, 1.42], [cutA, 1010, 620, 1.36]]), t, lid + 0.2, 10),
      u = pr(t, li, lid + 0.15, back) * 350,
      seen = t > lid + 0.15;
    return (
      <g>
        <Paint />
        <Stage id="dining" v={v}>
          <Glow x={1040} y={760} r={520} c="#ffe48a" o={cl(u / 200)} />
          {u > 40 && <Rays x={1040} y={790} n={12} r={1500} c="#fff0b0" o={0.6 * cl(u / 300)} a={t * 14} />}
          <Kid t={t} id="granguard" x={1480} y={1092} gh={740} mood={seen ? 'happy2' : 'calm'} lx={0.9} ly={-0.9} />
          <Kid t={t} id={seen ? 'girlshock' : 'girlsure'} x={seen ? 560 : 580} y={1094} gh={780} mood={seen ? 'shock' : 'happy'} lx={0.8} ly={0.5} />
          <Table x={LX} y={LY} w={1500} />
          <Dish t={t} x={1040} y={LY - 4} s={1.3} lid={u} ball={0} drop thread tilt={cl(u / 300) * 7} />
          <CoinGuy t={t} x={1370} y={LY + 16} r={66} s="T" feel={seen ? 'wow' : 'calm'} lx={-1} />
        </Stage>
        <Air t={t} />
      </g>
    );
  }
  if (t < cutB) {
    // three things that were there to be seen all along
    const seen = [wd(19, 'thousand'), wd(19, 'tosses') + 0.1, wd(19, 'all')],
      g = wd(19, 'Grandmother') - 0.2;
    if (t < g) {
      return (
        <g>
          <Paint />
          <Stage id="workshop" v={fly(t, [[cutA, 960, 560, 1.2], [g, 960, 540, 1.1]])}>
            <Machine t={t} x={980} y={985} s={0.94} p={((t * 1.5) % 1) * 0.999} n={Math.floor(t * 1.5) % 900} count={Math.round(1000 * pr(t, cutA, wd(19, 'morning') + 0.1, lin))} lands={side(Math.floor(t * 1.5) % 900)} steam={1} high={300} />
          </Stage>
          {[0, 1, 2].map((i) => {
            const k = popIn(t, seen[i] - 0.1, 0.35),
              id = 'past' + i;
            return k <= 0 ? null : (
              <g key={i} transform={`translate(${330 + i * 630} ${330 + (i % 2) * 40}) rotate(${sn(t, 3, i * 0.3) * 3}) scale(${k})`}>
                <clipPath id={id}>
                  <circle r={226} />
                </clipPath>
                <circle r={242} fill="#fff" stroke={INK} strokeWidth={8} />
                <g clipPath={`url(#${id})`}>
                  <g transform="scale(.68) translate(-960 -560)">
                    <Stage id={['dining', 'workshop', 'memory'][i]} v={{cx: [640, 960, 1200][i], cy: 660, z: 1}}>
                      <Kid t={t} id="gransneak" x={[660, 960, 1230][i] + 90 - ((t - seen[i]) * 70)} y={1010 - walkBob(t, 0.5)} gh={620} mood="sly" lx={-0.8} />
                      {i === 2 && <Dish t={t} x={1230 + 90 - (t - seen[i]) * 70 - 146} y={776 - walkBob(t, 0.5)} s={0.58} lid={0} />}
                    </Stage>
                  </g>
                </g>
              </g>
            );
          })}
        </g>
      );
    }
    const v = fly(t, [[g, 960, 520, 1.3], [cutB, 960, 480, 1.5]]),
      [mx, my] = at('granguard', 960, 1400, 1080, 215, 208);
    return (
      <g>
        <Paint />
        <Stage id="dining_blur" v={fly(t, [[g, 960, 540, 1.1], [cutB, 960, 540, 1.24]])} />
        <Layer v={v} d={0.9}>
          <Kid t={t} id="granguard" x={960} y={1400} gh={1080} mood={t > hun ? 'happy' : 'calm'} lx={sn(t, 1.4)} ly={-0.3} a={sn(t, 2.4) * 1.2} />
          <g transform={`rotate(${sn(t, 2.4) * 1.2} 960 1400) translate(${mx} ${my + 9})`} stroke="#a65d10" strokeWidth={2.4}>
            <path d="M0 -12C3 -4 8 1 8 8A8 8 0 0 1 -8 8C-8 1 -3 -4 0 -12Z" fill="#f2a63a" />
            <circle cx={-3} cy={7} r={2.4} fill="#fff" stroke="none" />
          </g>
          <Glow x={mx} y={my + 14} r={70} c="#fff2a0" o={t > hun ? 0.7 : 0} />
          <Sparks t={t} n={2} x={mx + 20} y={my - 20} w={50} h={60} c="#fff" r={16} />
        </Layer>
        <Pop t={t} a={hun} x={960} y={960} s={120} edge={PINK}>
          mmm
        </Pop>
      </g>
    );
  }
  if (t < cutC) {
    const go = pr(t, wd(19, 'gulab') - 0.2, zero, ei),
      p = mix(0.5, 0, go),
      v = knock(fly(t, [[cutB, 940, 680, 1.4], [wd(19, 'gulab'), 900, 680, 1.36], [zero, 480, 700, 1.46], [cutC, 470, 700, 1.56]]), t, zero, 18);
    return (
      <g>
        <Paint />
        <Stage id="pier" v={v}>
          <Deck t={t} half={1} />
          <Post t={t} x={PX(0) - 92} k={1} n="0" c="#8a6ad8" />
          {[2, 6, 7, 8].map((i) => (
            <Hut key={i} t={t} x={PX((i + 1) / 10)} k={1} c={HUTS[i]} i={i} />
          ))}
          <Samosa t={t} x={PX(0) + 270} y={PY - 62} r={70} hat={1} feel="calm" a={sn(t, 1.5) * 4} o={pr(t, zero - 0.6, zero - 0.3)} />
          <g transform={`translate(${PX(p) + 30} ${PY - hump(go, 0, 1) * 60}) rotate(${go > 0 && go < 1 ? 13 : 0})`}>
            <rect x={-7} y={-130} width={14} height={130} fill="url(#gWood)" stroke={INK} strokeWidth={5} />
            <Card x={78} y={-226} w={220} h={190}>
              <Jam t={t} x={0} y={0} r={58} />
            </Card>
          </g>
          <Poof t={t} a={zero} x={PX(0) + 30} y={PY} r={56} c="#fff" />
        </Stage>
        <Pop t={t} a={zero} x={1230} y={330} s={260} edge="#6a48c0">
          0
        </Pop>
        <Point2 t={t} a={cutB} x={960} y={140} s="chance of that gulab jamun" />
      </g>
    );
  }
  const like = wd(19, 'like') - 0.1,
    rem = wd(19, 'remembers'),
    give = LE(19) + 0.25,
    v = fly(t, [[cutC, 960, 470, 1.34], [like, 1010, 500, 1.36], [rem, 1010, 510, 1.42], [give, 960, 560, 1.06], [rec, 960, 560, 1.08]]),
    smile = t > like ? sn(t, 2.4) * 0.8 : 0;
  return (
    <g>
      <Paint />
      <Stage id="dining" v={v}>
        <Kid t={t} id="girlshock" x={260} y={1094} gh={730} mood={t > give ? 'laugh' : 'sour'} lx={0.8} />
        <Kid t={t} id="brochew" x={1660} y={1092} gh={700} mood={t > give ? 'laugh' : 'happy2'} lx={-0.8} />
        <Kid t={t} id="granguard" x={800} y={1092} gh={780} mood={t > rem ? 'happy2' : 'calm'} lx={smile} ly={-0.2} a={t > like ? sn(t, 2.4) * 2 : 0} />
        <Table x={LX} y={LY} w={1500} />
        <CoinGuy t={t} x={1190} y={LY + 18} r={mix(60, 150, popIn(t, like, 0.4))} s="T" feel="calm" lx={smile} ly={-0.2} a={t > like ? sn(t, 2.4) * 2 : 0} arms="hold" />
        <g transform={`translate(${1190 + 31} ${LY - 143}) scale(${popIn(t, rem)})`}>
          <path d="M0 -12C3 -4 8 1 8 8A8 8 0 0 1 -8 8C-8 1 -3 -4 0 -12Z" fill="#f2a63a" stroke="#a65d10" strokeWidth={3} />
        </g>
        <Dish t={t} x={520} y={LY + 2} s={0.8} ball={0} drop thread />
        {/* the brother shares his own */}
        {t > give && (
          <g transform={`translate(${mix(1560, 440, pr(t, give, give + 0.8, eio))} ${LY + 18 - hump(t, give, give + 0.8) * 60})`}>
            <Cup x={0} y={0} s={1.2} />
            <Jam t={t} x={0} y={-62} r={34} />
          </g>
        )}
      </Stage>
      <Air t={t} />
      <Pop t={t} a={rem} b={rec} x={960} y={130} s={110} edge={PINK}>
        remembers nothing
      </Pop>
      <Confetti t={t} a={give + 0.6} x={960} y={400} n={60} v={1300} />
      <Recap
        t={t}
        a={rec}
        rows={['Probability runs from 0 (impossible) to 1 (certain).', 'Equally likely: wanted ÷ possible outcomes.', 'Many tosses: heads settles close to one half.', 'Each toss is independent. Tails is never due.', "Gambler's fallacy: thinking the coin owes you."]}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd45e', 960, 400]},
  {C: S2, from: [PINK, 960, 700]},
  {C: S3, k: 'zoom'},
  {C: S4, from: [BLUE, 900, 540]},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#ffd45e', 480, 560]},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#fff2c0', 960, 700]},
  {C: S9, from: ['#ffd45e', 1060, 700]},
  {C: S10, k: 'cut'},
  {C: S11, from: [BLUE, 1200, 700]},
  {C: S12, from: [PINK, 960, 560]},
  {C: S13, from: [BLUE, 960, 700]},
  {C: S14, from: ['#fff2c0', 1000, 700]},
  {C: S15, k: 'zoom'},
  {C: S16, from: [PINK, 960, 700]},
  {C: S17, from: [BLUE, 960, 560]},
  {C: S18, k: 'cut'},
  {C: S19, from: ['#ffd45e', 960, 600]},
];
