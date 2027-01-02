// "How Can a Football Turn a Corner in the Air?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, fontFamily, GOLD, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Recap, Roll, Shimmer, Streaks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Air, along, Ball, Board, Boot, BLUE, Brother, Cake, Calendar, Crown, CRIMSON, Dadi, Floater, Flow, foil, Gauge, Glints, HIGHC, INK, Jet, Kid, LOWC, Notes, PaperPlane, Paint, Pipe, pipeH, pipeX, pp, popIn, Push, Racket, Shadow, Shafts, Sheet, Skin, Tagline, TBall, Trail, trailOf, Veil, Wall, Whoosh, Wig, at, lin, type Who} from './cast';

type T = {t: number};
type Pt = [number, number];

/* the wall in front of the goal (goal.jpg): five brothers, centred on the goal */
const WX = 640,
  WY = 1000,
  WH = 560,
  WG = 172;
/* a whip pan: the old shot slides out, the new one slides in, with speed streaks */
const Whip: React.FC<{t: number; a: number; d?: number; dir?: 1 | -1; from: any; to: any}> = ({t, a, d = 0.4, dir = 1, from, to}) => {
  const p = pr(t, a, a + d, eio);
  return (
    <g>
      {p < 1 && <g transform={`translate(${-p * 1920 * dir} 0)`}>{from}</g>}
      {p > 0 && <g transform={`translate(${(1 - p) * 1920 * dir} 0)`}>{to}</g>}
      {p > 0 && p < 1 && <Streaks t={t} n={30} v={9000} o={0.7 * Math.sin(p * Math.PI)} h={10} />}
    </g>
  );
};

/* 0  The Bhalla quintuplets have not let a free kick past them in two years ... One of them is humming. */
const S0: React.FC<T> = ({t}) => {
  const five = wd(0, 'Five'),
    ident = wd(0, 'identical'),
    sure = wd(0, 'sure'),
    hum = wd(0, 'humming');
  // a free kick flies in from the camera and bounces off a brother's chest; he does not even blink
  const k0 = 0.45,
    hit = 1.15,
    gone = 2.1;
  const bq = t < hit ? pr(t, k0, hit, lin) : pr(t, hit, gone, eo);
  const [kbx, kby] = t < hit ? [mix(820, 470, bq), mix(900, 640, bq) - Math.sin(bq * Math.PI) * 60] : [mix(470, 1050, bq), mix(640, 1000, bq) - Math.sin(bq * Math.PI) * 260];
  const kbr = t < hit ? mix(170, 58, bq) : mix(58, 130, bq);
  const v0 = fly(t, [[0, 440, 520, 1.55], [wd(0, 'years'), 700, 520, 1.5], [five - 0.1, 760, 530, 1.48], [five + 0.9, 760, 620, 1.06], [sure, 700, 600, 1.08], [hum - 0.3, 660, 560, 1.22], [LE(0) + 0.8, 660, 540, 1.34]]);
  const v = knock(v0, t, hit, 16);
  const chin = pr(t, sure, sure + 0.4, back);
  return (
    <g>
      <Paint />
      <Place id="goal" v={v} d={1}>
        <Glints t={t} pts={[[330, 260], [980, 250], [700, 240]]} r={22} />
        <Wall
          t={t}
          x={WX}
          y={WY}
          gh={WH}
          gap={WG}
          f={(i) => ({
            mood: i === 2 && t > hum ? 'happy' : 'sly',
            lx: t < five ? sn(t, 3, i * 0.2) * 0.1 : 0,
            ly: -0.35 * chin,
            bob: i === 2 ? pr(t, hum, hum + 0.3) : 0,
            tip: -chin * 0.15 + (i === 2 ? 0 : 0),
          })}
        />
        <Notes t={t} a={hum} x={WX + 40} y={WY - WH + 30} s={1.6} />
        {t > k0 && t < gone && <Whoosh t={t} x={kbx} y={kby} a={t < hit ? -145 : 20} r={kbr} o={0.8} />}
        {t > k0 && t < gone && <Ball x={kbx} y={kby} r={kbr} spin={(t - k0) * 700} />}
        <Poof t={t} a={hit} x={470} y={640} r={110} n={10} c="#ffffff" />
        {/* spot the difference: an equals sign hops between the faces */}
        {[0, 1, 2, 3].map((i) => {
          const a = ident + i * 0.22;
          return t > a && t < sure + 0.3 ? (
            <g key={i} transform={`translate(${WX + (i - 1.5) * WG} ${WY - WH + 70}) scale(${popIn(t, a)})`}>
              <circle r={30} fill="#fffaf0" stroke={INK} strokeWidth={5} />
              <path d="M-14 -7H14M-14 7H14" stroke={INK} strokeWidth={7} strokeLinecap="round" />
            </g>
          ) : null;
        })}
      </Place>
      <Motes t={t} n={24} c="#fff6c8" o={0.55} r={3.5} />
      <Pop t={t} a={wd(0, 'two') - 0.1} b={five - 0.2} x={960} y={170} s={96} c={GOLD} r={-3}>
        0 goals in 2 years
      </Pop>
    </g>
  );
};

/* where Mira stands on the pitch, and the ball under her raised foot */
const MX = 520,
  MY = 1010,
  MG = 690;
const footBall = (x: number, y: number, gh: number): [number, number, number] => {
  const [bx, by] = at('mira_stand', x, y, gh, 520, 1292);
  return [bx, by, (88 * gh) / 1506];
};
/* the far wall, small, in front of the goal on pitch.jpg */
const FarWall: React.FC<{t: number; f?: any}> = ({t, f}) => <Wall t={t} x={1300} y={880} gh={230} gap={62} f={f} />;

/* 1  The final is tomorrow ... designed aeroplane wings for thirty years. */
const S1: React.FC<T> = ({t}) => {
  const corner = wd(1, 'corner'),
    steer = wd(1, 'steers'),
    dis = wd(1, 'disagrees') - 0.15,
    gran = wd(1, 'grandmother'),
    plane = wd(1, 'aeroplane');
  const v = fly(t, [[L(1) - 0.6, 900, 640, 1.12], [wd(1, 'Mira'), 800, 720, 1.25], [corner - 0.2, 820, 720, 1.24], [corner + 0.5, 1000, 700, 1.08], [dis, 1000, 690, 1.1]]);
  const [bx, by, br] = footBall(MX, MY, MG);
  const shot = pr(t, corner, corner + 0.45, lin);
  const tip: Pt = [1230, 820];
  const v2 = fly(t, [[dis, 1000, 600, 1.08], [gran - 0.3, 1050, 610, 1.12], [gran + 0.5, 1210, 500, 1.45], [plane + 0.4, 1150, 560, 1.22], [LE(1) + 0.5, 1060, 590, 1.16]]);
  const pq = (t - plane + 0.2) / 2.6;
  const walk = pr(t, dis + 0.2, dis + 1.4, lin);
  const P = (q: number): Pt => [mix(1130, 1010, q) - Math.sin(q * Math.PI) * 160, mix(600, 1045, Math.sin((q * Math.PI) / 2)) - Math.sin(q * Math.PI) * 60]; // glides from Dadi's hand and lands beside Mira // from Dadi's finger, gliding down to Mira's feet
  const [plx, ply] = P(cl(pq));
  const [plx2, ply2] = P(cl(pq + 0.01));
  const from = (
    <g>
      <Place id="pitch" v={v} d={1}>
        <FarWall t={t} f={(i: number) => ({mood: t > corner + 0.5 ? 'happy' : 'sly', lx: -0.6})} />
        <Shadow x={bx + 6} y={by + br * 0.95} w={br * 1.1} />
        <Ball x={bx} y={by} r={br} spin={0} />
        <Shadow x={MX + 20} y={MY} w={150} />
        <Kid t={t} id="mira_stand" x={MX} y={MY} gh={MG} mood={t > corner + 0.5 ? 'worry' : 'calm'} lx={t > wd(1, 'Mira') ? 0.8 : 0.2} ly={0.1} />
        {/* the straight line a ball must follow, and the wall at its end */}
        {t > corner && (
          <g>
            <path d={`M${bx + br} ${by}L${mix(bx + br, tip[0], shot)} ${mix(by, tip[1], shot)}`} stroke="#ffffff" strokeWidth={12} strokeDasharray="2 26" strokeLinecap="round" />
            {[0, 1].map((k) => (
              <path key={k} d={`M${bx + br} ${by}L${mix(bx + br, tip[0], shot)} ${mix(by, tip[1], shot)}`} stroke={INK} strokeWidth={4} strokeDasharray="2 26" strokeLinecap="round" opacity={0.0} />
            ))}
            <Ball x={mix(bx, tip[0] - br, shot) - (t > corner + 0.45 ? pr(t, corner + 0.45, corner + 1.2, eo) * 60 : 0)} y={mix(by, tip[1], shot)} r={br * 0.9} spin={shot * 500} o={0.6} />
            <Poof t={t} a={corner + 0.45} x={tip[0]} y={tip[1]} r={70} n={8} c="#ffffff" />
            {t > corner + 0.45 && (
              <g transform={`translate(${tip[0] - 150} ${tip[1] - 120}) scale(${popIn(t, corner + 0.45)})`}>
                <Txt x={0} y={0} s={90} c="#ffffff">
                  ?
                </Txt>
              </g>
            )}
          </g>
        )}
      </Place>
      <Pop t={t} a={L(1) + 0.2} b={corner - 0.3} x={1260} y={200} s={84} c="#ffffff">
        final: tomorrow
      </Pop>
      <Pop t={t} a={steer - 0.2} x={960} y={180} s={80} c={GOLD}>
        nothing steers it?
      </Pop>
    </g>
  );
  const to = (
    <g>
      <Place id="terrace" v={v2} d={1}>
        <Shadow x={1270} y={1040} w={170} o={0.28} />
        <Dadi t={t} id="dadi_talk" x={1250} y={1040} gh={820} mood={t > gran ? 'happy' : 'calm'} lx={pq > 0 ? cl((plx - 1250) / 400, -1, 1) * 0.8 : -0.6} ly={pq > 0 ? mix(-0.2, 0.6, cl(pq)) : 0} a={sn(t, 2.6) * 1.2} />
        {pq > 0 && <PaperPlane x={plx} y={ply} s={1.1} a={(Math.atan2(ply2 - ply, plx2 - plx) * 180) / Math.PI} />}
        <Shadow x={mix(-250, 760, walk)} y={1050} w={140} />
        {(() => {
          const [fbx, fby, fbr] = footBall(mix(-250, 760, walk), 1050, 790);
          return <Ball x={fbx} y={fby + (walk < 1 ? 0 : 0)} r={fbr} spin={walk * 900} />;
        })()}
        <Kid t={t} id="mira_stand" x={mix(-250, 760, walk)} y={1050 - Math.abs(Math.sin(walk * Math.PI * 4)) * 18 * (walk < 1 ? 1 : 0)} gh={790} mood={t > gran ? 'happy' : 'calm'} lx={0.9} ly={-0.2} a={walk < 1 ? sn(t, 0.5) * 3 : 0} />
      </Place>
      <Shafts t={t} o={0.18} />
      <Motes t={t} n={30} c="#fff3c8" o={0.6} r={3.5} />
      <Pop t={t} a={wd(1, 'thirty') - 0.1} x={720} y={190} s={84} c={GOLD} r={-3}>
        30 years of wings
      </Pop>
    </g>
  );
  return (
    <g>
      <Paint />
      <Whip t={t} a={dis} from={from} to={to} />
    </g>
  );
};

/* 2  Try one. Kick it harder ... and goes on reading. */
const S2: React.FC<T> = ({t}) => {
  const k1 = wd(2, 'Try') + 0.35,
    k2 = wd(2, 'harder') + 0.1,
    wall = wd(2, 'wall'),
    bar = wd(2, 'bar'),
    pool = wd(2, 'pool') - 0.5,
    land = wd(2, 'catches') - 0.1;
  const kicking = (t > k1 - 0.15 && t < k1 + 0.6) || (t > k2 - 0.15 && t < k2 + 0.8);
  const after = t > k2 + 0.8;
  const KX = 470,
    KY = 1010,
    KG = 700;
  const [fx, fy] = at('mira_kick', KX, KY, KG, 1000, 1090);
  const r0 = 40;
  // first try: the ball rolls into the far wall and bounces back
  let bx = fx,
    by = fy,
    spin = 0;
  if (t > k1 && t < k2) {
    const q = pr(t, k1, k1 + 1.0, lin),
      back2 = pr(t, k1 + 1.0, k1 + 2.2, eo);
    bx = mix(fx, 1225, q) - back2 * 420;
    by = fy - Math.sin(q * Math.PI) * 60 - (1 - Math.abs(Math.cos(back2 * Math.PI * 2))) * 30 * (1 - back2);
    spin = q * 600 - back2 * 400;
  }
  const rest: Pt = [fx - 520 + 1395 - fx + fx - 0, fy];
  // second kick: high over the wall, the bar and the fence
  const path: Pt[] = [[fx, fy], [1100, -150], [2500, 200]];
  const q2 = pr(t, k2, pool, lin);
  if (t >= k2) {
    [bx, by] = along(path, q2);
    spin = q2 * 1800;
  }
  const big = t >= k2 ? 1 - q2 * 0.35 : 1;
  const v = knock(fly(t, [[L(2) - 0.4, 820, 700, 1.15], [k1, 860, 700, 1.12], [k2 - 0.2, 700, 760, 1.25], [k2 + 0.3, 900, 600, 1.1], [wall, 1150, 470, 1.12], [bar, 1350, 440, 1.12], [pool, 1450, 430, 1.14]]), t, k2, 10);
  const shotA = t < pool;
  // pool: the ball drops onto the man's tummy
  const drop = pr(t, pool, land, ei);
  const FX = 1100,
    FY = 820;
  const v2 = knock(fly(t, [[pool, 1080, 420, 1.25], [land - 0.1, 1060, 700, 1.3], [land + 0.6, 1040, 680, 1.22], [LE(2) + 0.6, 1000, 650, 1.14]]), t, land, 8);
  const [lx, ly] = [FX - 10, FY - 110];
  return (
    <g>
      <Paint />
      {shotA ? (
        <g>
          <Place id="pitch" v={v} d={1}>
            <FarWall t={t} f={(i: number) => ({mood: t > k2 + 0.4 ? 'shock' : 'sly', ly: t > k2 + 0.3 ? -1 : 0, lx: t > k2 + 0.3 ? 0.4 : -0.6})} />
            <Shadow x={bx} y={fy + r0 * 0.9} w={r0 * (1 - cl((fy - by) / 600) * 0.6)} o={0.3 * (1 - cl((fy - by) / 500))} />
            <Whoosh t={t} x={bx} y={by} a={t > k2 ? -25 : 0} r={r0 * big} o={t > k2 && q2 < 1 ? 1 : 0} />
            <Ball x={bx} y={by} r={r0 * big} spin={spin} blur={t > k2 ? 0.3 : 0} />
            <Shadow x={KX + 10} y={KY} w={170} />
            {kicking ? (
              <Kid t={t} id="mira_kick" x={KX} y={KY} gh={KG} mood={t > k2 ? 'happy2' : 'calm'} lx={t > k2 + 0.3 ? 0.8 : 0.6} ly={t > k2 + 0.3 ? -0.8 : 0.8} />
            ) : after ? (
              <Kid t={t} id="mira_oops" x={KX + 40} y={KY} gh={KG} mood="shock" lx={0.8} ly={-0.8} a={sn(t, 1.2) * 1.5} />
            ) : (
              <Kid t={t} id="mira_stand" x={KX + 60} y={KY} gh={KG} mood={t > k1 + 1.2 ? 'worry' : 'calm'} lx={0.8} ly={0.2} />
            )}
          </Place>
          <Pop t={t} a={wall} b={bar - 0.05} x={900} y={430} s={84} c="#ffffff">
            the wall
          </Pop>
          <Pop t={t} a={bar} b={wd(2, 'fence') - 0.05} x={900} y={430} s={84} c="#ffffff">
            the bar
          </Pop>
          <Pop t={t} a={wd(2, 'fence')} x={900} y={430} s={84} c="#ffffff">
            the fence!
          </Pop>
        </g>
      ) : (
        <g>
          <Place id="pool" v={v2} d={1}>
            <Shimmer t={t} y0={760} y1={1000} x0={0} x1={1920} n={30} />
            {[0, 1, 2].map((i) => {
              const q = (t - land - i * 0.35) / 1.6;
              return q > 0 && q < 1 ? <ellipse key={i} cx={FX} cy={FY + 30} rx={150 + q * 360} ry={(150 + q * 360) * 0.16} fill="none" stroke="#ffffff" strokeWidth={6} opacity={1 - q} /> : null;
            })}
            <Floater t={t} x={FX} y={FY} s={0.9} />
            <Ball x={lx} y={mix(-200, ly, drop) + (t > land ? sn(t, 2.2) * 6 : 0)} r={44} spin={t < land ? (t - pool) * 900 : (land - pool) * 900} />
            {t > land - 0.02 &&
              [...Array(10)].map((_, i) => {
                const q = (t - land) / 0.8;
                if (q > 1) return null;
                const g = -Math.PI * (0.15 + 0.7 * rnd(i)),
                  d = 80 + 120 * rnd(i * 3);
                return <circle key={i} cx={FX + Math.cos(g) * d * q} cy={FY - 20 + Math.sin(g) * d * q + q * q * 120} r={9 * (1 - q) + 3} fill="#e6f8ff" stroke="#2d6a8a" strokeWidth={2} />;
              })}
          </Place>
          <Glints t={t} pts={[[300, 900], [700, 860], [1500, 920], [1650, 840], [900, 980]]} r={18} />
          <Pop t={t} a={wd(2, 'reading') - 0.1} x={1240} y={220} s={78} c="#ffffff" r={3}>
            ...still reading
          </Pop>
        </g>
      )}
    </g>
  );
};

/* the sky of the diagrams, rolling past as the ball flies */
const Flight: React.FC<{t: number; v: View; x: number; id?: string; children?: any}> = ({t, v, x, id = 'sky', children}) => (
  <g>
    <Roll id={id} x={x} v={v} d={0.3} />
    {children}
  </g>
);

/* 3  Nothing steers it? says Dadi. The air does ... So make one side shove less. */
const S3: React.FC<T> = ({t}) => {
  const air = wd(3, 'air'),
    many = wd(3, 'Countless'),
    eq = wd(3, 'equal'),
    less = wd(3, 'less');
  const dive = air + 0.3;
  const v = fly(t, [[L(3) - 0.4, 900, 600, 1.04], [air - 0.4, 960, 620, 1.14], [dive + 0.4, 1090, 700, 1.5]]);
  const v2 = fly(t, [[dive, 960, 540, 1.5], [many + 0.4, 960, 540, 1.05], [less, 960, 540, 1.0], [LE(3) + 0.5, 960, 500, 1.04]]);
  const n = 34;
  const lift = pr(t, less - 0.1, less + 1.5, eio) * -170;
  const BX = 960,
    BY = 560 + lift,
    BR = 130;
  const top = 1 - 0.75 * pr(t, less - 0.4, less + 0.1);
  return (
    <g>
      <Paint />
      {t < dive ? (
        <g>
          <Place id="pool" v={v} d={1}>
            <Shimmer t={t} y0={760} y1={1000} n={26} />
            <Floater t={t} x={1100} y={820} s={0.9} />
            <Ball x={1090} y={710 + sn(t, 2.2) * 6} r={44} spin={0} />
            <Shadow x={470} y={1060} w={150} />
            <Dadi t={t} id="dadi_talk" x={450} y={1062} gh={780} mood={t > air - 0.3 ? 'sly' : 'calm'} lx={0.8} ly={t > air - 0.3 ? -0.2 : 0.3} flip a={sn(t, 2) * 1.5} />
          </Place>
          <Pop t={t} a={L(3) + 0.1} b={air - 0.3} x={1250} y={200} s={84} c="#ffffff">
            nothing steers it?
          </Pop>
          <Pop t={t} a={air - 0.1} x={1250} y={200} s={100} c={GOLD} r={-3}>
            the air does.
          </Pop>
        </g>
      ) : (
        <Flight t={t} v={v2} x={(t - dive) * 260}>
          <Layer v={v2}>
            <Whoosh t={t} x={BX} y={BY} a={0} r={BR} o={0.8} />
            {/* countless molecules fly in from everywhere, hit the ball and bounce away */}
            {[...Array(n)].map((_, i) => {
              const g = (i / n) * Math.PI * 2 + rnd(i * 5) * 0.15,
                a0 = many - 0.3 + rnd(i) * 1.0;
              if (t < a0) return null;
              const upper = Math.sin(g) < -0.3,
                rate = upper ? mix(1, 0.45, 1 - top) : 1,
                ph = ((t - a0) * 0.9 * rate + rnd(i * 3)) % 1,
                d = BR + 22 + Math.abs(1 - 2 * ph) * 520,
                o = popIn(t, a0) * cl((640 - d) / 140) * (upper ? 0.35 + 0.65 * top : 1);
              return <Air key={i} t={t} x={BX + Math.cos(g) * d} y={BY + Math.sin(g) * d} r={22} face={i % 4 === 0} o={o} look={-Math.cos(g)} />;
            })}
            {/* a little flash where each molecule hits */}
            {[...Array(n)].map((_, i) => {
              const g = (i / n) * Math.PI * 2 + rnd(i * 5) * 0.15,
                a0 = many - 0.3 + rnd(i) * 1.0;
              if (t < a0) return null;
              const upper = Math.sin(g) < -0.3,
                rate = upper ? mix(1, 0.45, 1 - top) : 1,
                ph = ((t - a0) * 0.9 * rate + rnd(i * 3)) % 1,
                f = 1 - Math.abs(ph - 0.5) * 8;
              return f > 0 ? <circle key={i} cx={BX + Math.cos(g) * (BR + 6)} cy={BY + Math.sin(g) * (BR + 6)} r={10 + f * 14} fill="#ffffff" opacity={f * 0.8} /> : null;
            })}
            {t > eq - 0.3 &&
              [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const g = (i / 8) * 360 + 22.5,
                  rad = (g * Math.PI) / 180,
                  upper = Math.sin(rad) < -0.3,
                  l = 110 * popIn(t, eq - 0.3 + i * 0.05) * (upper ? top : 1),
                  d = BR + 70 + l;
                return <Push key={i} x={BX + Math.cos(rad) * d} y={BY + Math.sin(rad) * d} a={g + 180} l={l} w={24} c={upper && t > less ? '#9fd8ff' : GOLD} />;
              })}
            {t > eq && t < less + 2.5 && <path d={`M${BX - 1200} ${560}H${BX - BR - 30}`} stroke="#ffffff" strokeWidth={10} strokeDasharray="2 24" strokeLinecap="round" opacity={0.9} />}
            {t > less && <path d={`M${BX - 900} 560Q${BX - 400} 560 ${BX - BR} ${BY + 30}`} stroke="#ffffff" strokeWidth={10} strokeDasharray="2 24" strokeLinecap="round" fill="none" />}
            <Ball x={BX} y={BY} r={BR} spin={(t - dive) * 60} />
          </Layer>
          <Pop t={t} a={many + 0.4} b={eq - 0.2} x={960} y={150} s={78} c="#ffffff">
            countless air molecules
          </Pop>
          <Pop t={t} a={eq} b={less - 0.2} x={960} y={150} s={84} c={GOLD}>
            equal shoves: straight
          </Pop>
          <Pop t={t} a={less - 0.4} x={960} y={950} s={84} c="#9fd8ff">
            one side shoves less
          </Pop>
          <Txt x={1640} y={1030} s={40} c="#ffffff" o={0.95}>
            not to scale
          </Txt>
        </Flight>
      )}
    </g>
  );
};

/* Dadi with the two sheets, on the terrace; where her pinched fingers are */
const DX = 760,
  DY = 1060,
  DG = 1130;
const DYC = DY + 200; // Dadi in the close-ups: lower, so that her head stays in the picture
const hands = (x: number, y: number, gh: number): [Pt, Pt] => [at('dadi_blow', x, y, gh, 517, 248), at('dadi_blow', x, y, gh, 600, 248)];
const Sheets: React.FC<{t: number; x: number; y: number; gh: number; bend: number; face?: number; blow?: number}> = ({t, x, y, gh, bend, face = 0, blow = 0}) => {
  const [[ax, ay], [bx2, by2]] = hands(x, y, gh),
    k = gh / 1506,
    h = 380 * k;
  const [mx, my] = at('dadi_blow', x, y, gh, 462, 246);
  return (
    <g>
      {blow > 0 &&
        [0, 1, 2, 3, 4].map((i) => {
          const q = (t * 1.6 + i / 5) % 1,
            sx = mix(mx, (ax + bx2) / 2, Math.min(1, q * 1.6)),
            sy = mix(my, ay + h * 0.9, q) + sn(t, 0.4, i * 0.2) * 3;
          return <path key={i} d={`M${sx - 14} ${sy - 18}Q${sx} ${sy} ${sx + 4} ${sy + 22}`} stroke="#ffffff" strokeWidth={7 * k + 3} strokeLinecap="round" fill="none" opacity={blow * Math.sin(q * Math.PI)} />;
        })}
      <Sheet t={t} x={ax} y={ay} h={h} w={60 * k + 10} bend={bend} face={face} side={1} />
      <Sheet t={t} x={bx2} y={by2} h={h} w={60 * k + 10} bend={-bend} face={face} side={-1} />
    </g>
  );
};

/* 4  But how? Dadi blows hard between two sheets of paper ... like two aunties who have just heard gossip. */
const S4: React.FC<T> = ({t}) => {
  const blows = wd(4, 'blows'),
    apart = wd(4, 'apart'),
    slap = wd(4, 'slap'),
    aunt = wd(4, 'aunties');
  const close = blows + 1.0;
  const v = fly(t, [[L(4) - 0.4, 900, 600, 1.06], [blows, 860, 600, 1.12], [close, 880, 560, 1.18]]);
  const v2 = fly(t, [[close, 1060, 630, 1.26], [slap, 1040, 650, 1.3], [aunt + 0.4, 1040, 660, 1.31], [LE(4) + 0.5, 1030, 665, 1.32]]);
  const bend = 0.22 * pr(t, slap - 0.1, slap + 0.15, back);
  const wob = t > aunt ? sn(t, 0.5) * 0.02 : 0;
  const blowing = t > blows && t < LE(4) + 1;
  return (
    <g>
      <Paint />
      {t < close ? (
        <Place id="terrace" v={v} d={1}>
          <Shadow x={1300} y={1040} w={150} />
          {(() => {
            const [fbx, fby, fbr] = footBall(1300, 1040, 760);
            return <Ball x={fbx} y={fby} r={fbr} spin={0} />;
          })()}
          <Kid t={t} id="mira_stand" x={1300} y={1040} gh={760} mood="worry" lx={-0.7} ly={0.2} />
          <Shadow x={DX - 40} y={DY - 300 + 300} w={180} />
          <Dadi t={t} id="dadi_blow" x={DX} y={DY} gh={DG * 0.86} puff={blowing ? 1 + 0.3 * sn(t, 0.3) : 0} />
          <Sheets t={t} x={DX} y={DY} gh={DG * 0.86} bend={0} blow={blowing ? pr(t, blows, blows + 0.3) : 0} />
        </Place>
      ) : (
        <g>
          <Place id="terrace" v={v2} d={0.5} />
          <rect width={1920} height={1080} fill="#fff6e6" opacity={0.25} />
          <Layer v={v2}>
            <Dadi t={t} id="dadi_blow" x={DX} y={DYC} gh={DG} puff={blowing ? 1 + 0.3 * sn(t, 0.3) : 0} a={t > aunt ? sn(t, 1.4) * 0.6 : 0} />
            <Sheets t={t} x={DX} y={DYC} gh={DG} bend={bend + wob} face={t > aunt - 0.1 ? 2.1 * popIn(t, aunt - 0.1) : 0} blow={blowing ? 1 : 0} />
            {/* the wrong guess: a ghost of the sheets flying apart */}
            {t > apart - 0.2 && t < slap - 0.15 && (
              <g opacity={0.45}>
                <Sheets t={t} x={DX} y={DYC} gh={DG} bend={-0.3 * pr(t, apart - 0.2, apart + 0.3, eo)} />
              </g>
            )}
          </Layer>
          {(() => {
            const [[ax, ay], [bx2]] = hands(DX, DYC, DG);
            const [sx, sy] = [(ax + bx2) / 2, ay + 250];
            const [X, Y] = [960 + (sx - v2.cx) * v2.z, 540 + (sy - v2.cy) * v2.z];
            return (
              <g>
                <Cross t={t} a={wd(4, 'not') - 0.1} b={slap} x={X + 230} y={Y - 120} s={70} />
                {t > aunt + 0.3 &&
                  [0, 1].map((i) => (
                    <g key={i} transform={`translate(${X + (i ? 300 : 170)} ${Y - 240 + sn(t, 0.6, i * 0.5) * 8}) scale(${popIn(t, aunt + 0.3 + i * 0.2)})`}>
                      <Txt x={0} y={0} s={130} c={i ? '#ff6aa8' : GOLD}>
                        !
                      </Txt>
                    </g>
                  ))}
              </g>
            );
          })()}
          <Pop t={t} a={apart - 0.1} b={wd(4, 'not') + 0.3} x={1440} y={200} s={80} c="#ffffff">
            fly apart?
          </Pop>
          <Pop t={t} a={slap} x={1430} y={200} s={92} c={GOLD} r={-4}>
            SLAP!
          </Pop>
        </g>
      )}
      <Motes t={t} n={22} c="#fff3c8" o={0.5} r={3.5} />
    </g>
  );
};


/* the pipe: a table from "how much air has passed" to x, so that the same amount flows through every part each second */
const PX: number[] = (() => {
  const out: number[] = [];
  let x = 180;
  for (let u = 0; u < 3000 && x < 1740; u++) {
    out.push(x);
    x += 150 / pipeH(x);
  }
  return out;
})();
const pipeAt = (u: number) => PX[Math.max(0, Math.min(PX.length - 1, Math.floor(u)))];

/* 5  So fast air pushes less ... and less is left for pushing. */
const S5: React.FC<T> = ({t}) => {
  const where = wd(5, 'Where') - 0.2,
    fast = wd(5, 'faster'),
    low = wd(5, 'lower'),
    fluid = wd(5, 'fluid', 2),
    bern = wd(5, 'Bernoullis'),
    spend = wd(5, 'Spend');
  const v = fly(t, [[L(5) - 0.5, 1030, 665, 1.32], [where, 1040, 668, 1.3]]);
  const [[ax, ay], [bx2]] = hands(DX, DYC, DG);
  const sx = (ax + bx2) / 2;
  const v2 = fly(t, [[where, 960, 560, 1.12], [fast - 0.3, 960, 540, 1.0], [low - 0.4, 960, 440, 1.45], [fluid - 0.2, 960, 450, 1.4], [bern - 0.2, 960, 540, 1.0], [spend + 0.4, 960, 570, 1.0], [LE(5) + 0.6, 960, 570, 1.03]]);
  const CY = 500;
  const N = 54;
  const lanes = [-0.7, -0.35, 0, 0.35, 0.7];
  const speedK = 120 * (0.4 + 0.6 * pr(t, where, where + 0.8));
  const hero = ((t - where) * speedK * 0.6) % PX.length;
  const hx = pipeAt(hero),
    hv = 150 / pipeH(hx); // 1 in the wide part, about 2.1 in the narrow middle
  const sp = cl((hv - 1) / 1.15); // 0 = wide and slow, 1 = narrow and fast
  return (
    <g>
      <Paint />
      {t < where ? (
        <g>
          <Place id="terrace" v={v} d={0.5} />
          <rect width={1920} height={1080} fill="#fff6e6" opacity={0.25} />
          <Layer v={v}>
            <Dadi t={t} id="dadi_blow" x={DX} y={DYC} gh={DG} puff={1 + 0.3 * sn(t, 0.3)} />
            <Sheets t={t} x={DX} y={DYC} gh={DG} bend={0.22} face={2.1} blow={1} />
            {/* still air outside pushes hard; fast air between pushes less */}
            {[0, 1, 2].map((i) => {
              const y = ay + 150 + i * 60;
              return (
                <g key={i}>
                  <Push x={sx - 230} y={y} a={0} l={110 * popIn(t, L(5) + 0.2 + i * 0.1)} w={22} c={GOLD} />
                  <Push x={sx + 230} y={y} a={180} l={110 * popIn(t, L(5) + 0.2 + i * 0.1)} w={22} c={GOLD} />
                  <Air x={sx + 290} y={y + sn(t, 0.8, i * 0.3) * 6} r={16} t={t} face={i === 1} look={-1} />
                </g>
              );
            })}
            {[0, 1, 2, 3].map((i) => {
              const q = (t * 2.4 + i / 4) % 1;
              return <Air key={i} x={sx + sn(t, 0.5, i * 0.2) * 4} y={ay + 40 + q * 300} r={11} stretch={2.2} a={90} o={Math.sin(q * Math.PI)} t={t} />;
            })}
          </Layer>
          <Pop t={t} a={L(5) + 0.2} x={1300} y={960} s={88} c={GOLD}>
            fast air pushes less
          </Pop>
        </g>
      ) : (
        <g>
          <Place id="terrace" v={v2} d={0.35} />
          <Veil o={0.36} />
          <Layer v={v2}>
            <Pipe t={t} cy={CY} />
            {lanes.map((ln, li) =>
              [...Array(Math.floor(N / lanes.length))].map((_, i) => {
                const u = (((t - where) * speedK + (i * PX.length) / (N / lanes.length) + li * 37) % PX.length + PX.length) % PX.length,
                  x = pipeAt(u),
                  h = pipeH(x),
                  vv = 150 / h;
                return <Air key={`${li}-${i}`} x={x} y={CY + ln * h * 0.95} r={12} stretch={1 + (vv - 1) * 0.9} t={t} o={cl((x - 190) / 40) * cl((1730 - x) / 40)} />;
              }),
            )}
            <Air x={hx} y={CY} r={28} face t={t} stretch={1 + (hv - 1) * 0.6} look={1} />
            <Gauge x={420} y={CY - pipeH(420) - 120} r={62} p={0.8} />
            <Gauge x={960} y={CY - pipeH(960) - 120} r={62} p={mix(0.8, 0.22, pr(t, low - 0.3, low + 0.4, back))} />
            <Gauge x={1500} y={CY - pipeH(1500) - 120} r={62} p={0.8} />
            {/* the energy of one parcel of air: speed and push share a fixed total */}
            {t > spend - 0.3 && (
              <g transform={`translate(960 ${CY + 260}) scale(${popIn(t, spend - 0.3)})`}>
                <rect x={-460} y={-46} width={920} height={92} rx={20} fill="#fffaf0" stroke={INK} strokeWidth={6} />
                <rect x={-450} y={-36} width={mix(260, 660, sp)} height={72} rx={14} fill="url(#pRoyal)" />
                <rect x={-450 + mix(260, 660, sp)} y={-36} width={900 - mix(260, 660, sp)} height={72} rx={14} fill="url(#pCrim)" />
                <text x={-430} y={14} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#ffffff">
                  speed
                </text>
                <text x={430} y={14} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#ffffff">
                  push
                </text>
              </g>
            )}
          </Layer>
          <Pop t={t} a={fast} b={fluid - 0.2} x={960} y={985} s={84} c={GOLD}>
            faster flow, lower pressure
          </Pop>
          <Pop t={t} a={fluid} b={bern - 0.15} x={960} y={985} s={84} c="#ffffff">
            air is a fluid too
          </Pop>
          <Pop t={t} a={bern} b={spend - 0.4} x={960} y={985} s={96} c={GOLD} r={-2}>
            Bernoulli's principle
          </Pop>
        </g>
      )}
      <Motes t={t} n={20} c="#fff3c8" o={0.45} r={3.5} />
    </g>
  );
};

/* 6  That is why Dadi's wings fly ... A jumbo jet is held up by air in a hurry. */
const BPX = 610,
  BPY = 760; // the blueprint hangs from the crane hook in hangar.jpg
const S6: React.FC<T> = ({t}) => {
  const curved = wd(6, 'curved') - 0.4,
    low = wd(6, 'lower'),
    up = wd(6, 'up'),
    lift = wd(6, 'lift'),
    jumbo = wd(6, 'jumbo') - 0.1;
  const v = fly(t, [[L(6) - 0.5, 980, 600, 1.05], [wd(6, 'wings'), 1020, 560, 1.1], [curved - 0.5, 760, 640, 1.2], [curved + 0.4, BPX, BPY - 20, 1.5], [up, BPX, BPY - 30, 1.48], [jumbo, BPX + 30, BPY - 40, 1.55]]);
  const drop = popIn(t, curved - 0.6, 0.6);
  const C = 640,
    fx = BPX - C / 2,
    fy = BPY + 30;
  const top = (k: number) => `M${fx - 160} ${fy - 40 - k * 40}C${fx + C * 0.05} ${fy - 40 - k * 40} ${fx + C * 0.2} ${fy - C * 0.2 - 30 - k * 50} ${fx + C * 0.55} ${fy - C * 0.15 - 20 - k * 45}S${fx + C + 60} ${fy - 10 - k * 30} ${fx + C + 180} ${fy - k * 30}`;
  const bot = (k: number) => `M${fx - 160} ${fy + 40 + k * 40}C${fx + C * 0.1} ${fy + 40 + k * 40} ${fx + C * 0.4} ${fy + 50 + k * 40} ${fx + C + 180} ${fy + 30 + k * 40}`;
  const v2 = fly(t, [[jumbo, 960, 540, 1.3], [jumbo + 1, 960, 540, 1.05], [LE(6) + 0.6, 960, 520, 1.1]]);
  const jx = mix(560, 1240, pr(t, jumbo, LE(6) + 1, lin));
  return (
    <g>
      <Paint />
      {t < jumbo ? (
        <g>
          <Place id="hangar" v={v} d={1}>
            <Glints t={t} pts={[[700, 520], [1300, 560], [1100, 900], [400, 950]]} r={20} />
            {/* the blueprint, lowered on the crane hook */}
            {drop > 0 && (
              <g transform={`translate(0 ${(1 - drop) * -500})`}>
                <path d={`M${BPX - 350} ${BPY - 250}L590 470M${BPX + 350} ${BPY - 250}L590 470`} stroke="#4a4a52" strokeWidth={5} />
                <g transform={`rotate(${sn(t, 3.1) * 0.6} 590 470)`}>
                  <rect x={BPX - 380} y={BPY - 260} width={760} height={470} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={7} />
                  <rect x={BPX - 365} y={BPY - 245} width={730} height={440} rx={6} fill="none" stroke="#9fc4ea" strokeWidth={3} />
                  {[...Array(14)].map((_, i) => (
                    <path key={i} d={`M${BPX - 365 + i * 54} ${BPY - 245}V${BPY + 195}`} stroke="#d8e8f8" strokeWidth={2} />
                  ))}
                  <clipPath id="bpclip">
                    <rect x={BPX - 365} y={BPY - 245} width={730} height={440} />
                  </clipPath>
                  <g clipPath="url(#bpclip)">
                  <ellipse cx={fx + C * 0.45} cy={fy - 120} rx={300} ry={70} fill="url(#pLow)" opacity={pr(t, low - 0.2, low + 0.4)} />
                  <ellipse cx={fx + C * 0.45} cy={fy + 90} rx={300} ry={60} fill="url(#pHigh)" opacity={pr(t, low - 0.2, low + 0.4)} />
                  {[0, 1, 2].map((k) => (
                    <Flow key={k} t={t} d={top(k)} speed={520} c={BLUE} w={5} dash={46} o={pr(t, curved, curved + 0.4)} />
                  ))}
                  {[0, 1].map((k) => (
                    <Flow key={k} t={t} d={bot(k)} speed={170} c={CRIMSON} w={5} dash={30} o={pr(t, curved, curved + 0.4)} />
                  ))}
                  </g>
                  <path d={foil(fx, fy, C)} fill="url(#pWing)" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
                  <Push x={fx + C * 0.42} y={fy + 70} a={-90} l={250 * popIn(t, up - 0.1, 0.5)} w={40} c={GOLD} />
                  <text x={fx + C * 0.86} y={fy - 150} fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={LOWC} opacity={pr(t, low - 0.2, low + 0.4)}>
                    LOW
                  </text>
                  <text x={fx + C * 0.86} y={fy + 140} fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={HIGHC} opacity={pr(t, low - 0.2, low + 0.4)}>
                    HIGH
                  </text>
                </g>
              </g>
            )}
            <Shadow x={1480} y={1040} w={160} />
            <Dadi t={t} id="dadi_talk" x={1460} y={1040} gh={760} mood={t > lift ? 'happy' : 'calm'} lx={-0.8} ly={-0.4} a={sn(t, 2.4) * 1} />
          </Place>
          <Shafts t={t} o={0.16} x={400} />
          <Motes t={t} n={28} c="#fff6d6" o={0.6} r={3.5} />
          <Pop t={t} a={wd(6, 'wings') - 0.1} b={curved - 0.6} x={760} y={190} s={84} c={GOLD}>
            Dadi's wings
          </Pop>
          <Pop t={t} a={wd(6, 'dynamic') - 0.1} x={960} y={985} s={100} c={GOLD} r={-2}>
            dynamic lift
          </Pop>
        </g>
      ) : (
        <Flight t={t} v={v2} x={(t - jumbo) * 120}>
          <Layer v={v2}>
            {[...Array(16)].map((_, i) => {
              const upper = i % 2 === 0,
                q = (t * (upper ? 1.3 : 0.6) + rnd(i)) % 1,
                x = jx + 200 - q * 700,
                y = 540 + (upper ? -60 - rnd(i * 3) * 50 : 90 + rnd(i * 3) * 50);
              return <Air key={i} x={x} y={y} r={12} stretch={upper ? 2.2 : 1} t={t} o={Math.sin(q * Math.PI)} />;
            })}
            <Jet x={jx} y={540 + sn(t, 3) * 6} w={980} t={t} a={-2} />
          </Layer>
          <Pop t={t} a={wd(6, 'hurry') - 0.3} x={960} y={190} s={92} c="#ffffff">
            air in a hurry
          </Pop>
        </Flight>
      )}
    </g>
  );
};

/* streamlines round a ball at (x, y) of radius R, the air moving to the left past it */
const around = (x: number, y: number, R: number, k: number, gap = 70, w = 1300) => {
  const y0 = y + k * gap,
    pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const X = x - w / 2 + (i / 40) * w,
      dx = X - x,
      push = Math.sign(k || 1) * Math.max(0, R * 1.35 - Math.abs(k * gap) * 0.55) * Math.exp(-(dx * dx) / (2 * (R * 1.3) ** 2));
    pts.push(`${i ? 'L' : 'M'}${X} ${y0 + push}`);
  }
  return pts.join('');
};

/* 7  But a football is round ... The wall looks back, five times. */
const S7: React.FC<T> = ({t}) => {
  const both = wd(7, 'both'),
    cancel = wd(7, 'cancel'),
    mira = wd(7, 'Mira') - 0.2,
    back2 = wd(7, 'back') - 0.15,
    times = wd(7, 'times');
  const v = fly(t, [[L(7) - 0.4, 960, 540, 1.2], [both, 960, 540, 1.0], [mira, 960, 540, 0.96]]);
  const BX = 960,
    BY = 540,
    BR = 120;
  const v2 = fly(t, [[mira, 700, 560, 1.15], [back2 - 0.1, 660, 560, 1.2]]);
  const v3 = fly(t, [[back2, 640, 520, 1.34], [times, 640, 515, 1.46], [LE(7) + 0.6, 640, 510, 1.5]]);
  return (
    <g>
      <Paint />
      {t < mira ? (
        <Flight t={t} v={v} x={(t - L(7)) * 300} id="stands">
          <Veil o={0.35} />
          <Layer v={v}>
            {[-3, -2, -1, 1, 2, 3].map((k) => (
              <Flow key={k} t={t} d={around(BX, BY, BR, k)} speed={-300} c={BLUE} w={6} o={pr(t, both - 0.6 + Math.abs(k) * 0.1, both)} />
            ))}
            {[-1, 1].map((d) => (
              <Push key={d} x={BX} y={BY + d * (BR + 190)} a={d < 0 ? 90 : -90} l={150 * popIn(t, cancel - 0.3)} w={30} c={GOLD} />
            ))}
            {t > cancel + 0.2 && <path d={`M${BX - 1100} ${BY}H${BX - BR - 20}`} stroke="#ffffff" strokeWidth={10} strokeDasharray="2 24" strokeLinecap="round" />}
            <Ball x={BX} y={BY} r={BR} spin={0} />
          </Layer>
          <Pop t={t} a={L(7) + 0.2} b={both - 0.2} x={960} y={170} s={90} c="#ffffff">
            a ball is round
          </Pop>
          <Pop t={t} a={cancel} x={960} y={950} s={88} c={GOLD}>
            the pushes cancel
          </Pop>
        </Flight>
      ) : t < back2 ? (
        <g>
          <Place id="goal" v={v2} d={1}>
            <Wall t={t} x={WX} y={WY} gh={WH} gap={WG} f={() => ({mood: 'sly', lx: 0, ly: -0.3})} />
          </Place>
          <Layer v={v2} d={1.25}>
            <Kid t={t} id="mira_stand" x={1160} y={1640} gh={1450} mood="worry" lx={-0.9} ly={0.1} a={sn(t, 3) * 0.5} />
          </Layer>
        </g>
      ) : (
        <g>
          <Place id="goal" v={v3} d={1}>
            <Wall
              t={t}
              x={WX}
              y={WY}
              gh={WH}
              gap={WG}
              f={(i) => {
                const turned = t > back2 + i * ((times - back2) / 5);
                return {mood: turned ? 'sour' : 'sly', lx: turned ? 0 : -0.8, ly: turned ? 0.15 : -0.3};
              }}
            />
          </Place>
          <Pop t={t} a={times - 0.1} x={1330} y={180} s={84} c={GOLD} r={3}>
            five times
          </Pop>
        </g>
      )}
      <Motes t={t} n={20} c="#fff6d6" o={0.45} r={3.5} />
    </g>
  );
};

/* 8  Unless the ball spins ... On the other, it fights it. */
const S8: React.FC<T> = ({t}) => {
  const spins = wd(8, 'spins'),
    drags = wd(8, 'drags'),
    rough = wd(8, 'rough') - 0.1,
    side = wd(8, 'side') - 0.3,
    helps = wd(8, 'helps'),
    fights = wd(8, 'fights');
  const w = 260 * pr(t, spins - 0.2, spins + 0.8); // degrees a second, anticlockwise
  const spin = -(w * Math.max(0, t - spins + 0.2) * 0.8);
  const R1 = side;
  const z = t < R1 ? 1 : mix(1, 0.62, pr(t, R1, R1 + 1.2));
  const BX = 960,
    BY = 560;
  const BR = 210;
  const v = fly(t, [[L(8) - 0.4, 960, 560, 1.15], [spins, 960, 560, 1.0], [LE(8) + 0.6, 960, 560, 1.0]]);
  const ring = pr(t, drags, drags + 0.6),
    thick = pr(t, rough, rough + 0.6);
  return (
    <g>
      <Paint />
      <Flight t={t} v={v} x={(t - L(8)) * 200}>
        <Veil o={0.2} />
        <Layer v={v}>
          <g transform={`translate(${BX} ${BY}) scale(${z}) translate(${-BX} ${-BY})`}>
            {/* the passing air (the ball flies to the right, so the air goes past to the left) */}
            {t > R1 &&
              [...Array(36)].map((_, i) => {
                const upper = i % 2 === 0,
                  lane = Math.floor(i / 2) % 3,
                  q = (t * (upper ? 0.9 : 0.42) + rnd(i * 3)) % 1,
                  x = BX + 1300 - q * 2600,
                  dx = x - BX,
                  yb = BY + (upper ? -1 : 1) * (BR + 110 + lane * 85),
                  y = yb + (upper ? -1 : 1) * Math.max(0, 80 - lane * 20) * Math.exp(-(dx * dx) / 60000),
                  near = Math.abs(dx) < 300;
                return (
                  <Air
                    key={i}
                    x={x}
                    y={y}
                    r={30}
                    t={t}
                    face={i % 4 < 2}
                    warm={!upper && near && t > fights - 0.3}
                    stretch={upper && t > helps ? 2.1 : 1}
                    o={Math.sin(q * Math.PI) * pr(t, R1, R1 + 0.6)}
                    look={-1}
                  />
                );
              })}
            {t > fights &&
              [0, 1, 2].map((i) => <Poof key={i} t={t} a={fights + i * 0.6} x={BX - 120 + i * 120} y={BY + BR + 60} r={60} n={6} c="#ffd8c8" />)}
            <Skin t={t} x={BX} y={BY} R={BR + 34 + thick * 10} n={22} spin={spin} r={11 + thick * 3} o={ring} face={t < R1} />
            <Skin t={t} x={BX} y={BY} R={BR + 70} n={28} spin={spin * 0.8} r={11} o={thick} />
            {/* spin arrows */}
            {t > spins &&
              [0, 1].map((k) => {
                const g0 = spin * 0.6 + k * 180;
                return (
                  <g key={k} transform={`translate(${BX} ${BY}) rotate(${g0})`} opacity={popIn(t, spins)}>
                    <g opacity={t < R1 ? 1 : 0}>
                      <path d={`M${BR + 120} 0A${BR + 120} ${BR + 120} 0 0 0 ${(BR + 120) * Math.cos(-0.9)} ${(BR + 120) * Math.sin(-0.9)}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
                      <path d={`M${BR + 120} 0A${BR + 120} ${BR + 120} 0 0 0 ${(BR + 120) * Math.cos(-0.9)} ${(BR + 120) * Math.sin(-0.9)}`} fill="none" stroke={GOLD} strokeWidth={13} strokeLinecap="round" />
                      <g transform={`rotate(${(-0.9 * 180) / Math.PI}) translate(${BR + 120} 0)`}>
                        <path d="M-26 6L0 -34L26 6Z" fill={GOLD} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
                      </g>
                    </g>
                  </g>
                );
              })}
            <Ball x={BX} y={BY} r={BR} spin={spin} seams={pr(t, rough, rough + 0.5) * (1 - pr(t, R1, R1 + 0.6))} />
          </g>
          {t > helps && (
            <g opacity={pr(t, helps, helps + 0.3)}>
              <Push x={BX + 130} y={BY - (BR + 90) * z - 70} a={180} l={260} w={30} c="#9fe8ff" />
            </g>
          )}
          {t > fights && (
            <g opacity={pr(t, fights, fights + 0.3)}>
              <Push x={BX + 20} y={BY + (BR + 90) * z + 70} a={180} l={190} w={30} c={HIGHC} />
              <Push x={BX - 360} y={BY + (BR + 90) * z + 70} a={0} l={190} w={30} c={GOLD} />
            </g>
          )}
        </Layer>
        <Tagline x={960} y={110} s={56} o={pr(t, helps, helps + 0.3)}>
          skin helps the air
        </Tagline>
        <Tagline x={960} y={990} s={56} o={pr(t, fights, fights + 0.3)} bg="#fff0ea">
          skin fights the air
        </Tagline>
        <Pop t={t} a={drags} b={rough - 0.1} x={960} y={150} s={80} c="#ffffff">
          a thin skin of air
        </Pop>
        <Pop t={t} a={rough} b={side - 0.1} x={960} y={150} s={84} c={GOLD}>
          rough drags more
        </Pop>
        <Txt x={1640} y={1030} s={40} c="#ffffff" o={0.95}>
          not to scale
        </Txt>
      </Flight>
    </g>
  );
};

/* 9  So one side has fast air and low pressure ... Dynamic lift, turned on its side. */
const S9: React.FC<T> = ({t}) => {
  const lowp = wd(9, 'low'),
    highp = wd(9, 'high'),
    shove = wd(9, 'shoved'),
    bends = wd(9, 'bends'),
    mag = wd(9, 'Magnus'),
    dyn = wd(9, 'Dynamic'),
    turn = wd(9, 'turned');
  const spin = -(t - L(9)) * 210;
  // the camera rides with the ball; behind it, the path it came along curves up towards the fast side
  const kap = 0.0005 * pr(t, bends - 0.2, bends + 1.6);
  const trail: Pt[] = [...Array(31)].map((_, i) => {
    const s2 = 180 + i * 30;
    return [960 - s2, 560 - kap * s2 * s2];
  });
  const zz = mix(1, 0.78, pr(t, bends - 0.2, bends + 1));
  const rot = -90 * pr(t, turn, turn + 1, eio);
  const wing = pr(t, dyn - 0.2, dyn + 0.4);
  const v = fly(t, [[L(9) - 0.4, 960, 540, 1.0], [LE(9) + 0.6, 960, 540, 1.0]]);
  return (
    <g>
      <Paint />
      <Flight t={t} v={v} x={(t - L(9)) * 260}>
        <Veil o={0.2} />
        <g transform={`rotate(${rot} 960 560) translate(960 560) scale(${zz}) translate(-960 -560)`}>
          <ellipse cx={960} cy={290} rx={360} ry={130} fill="url(#pLowSky)" opacity={pr(t, lowp - 0.3, lowp + 0.3)} />
          <ellipse cx={960} cy={830} rx={360} ry={130} fill="url(#pHigh)" opacity={pr(t, highp - 0.3, highp + 0.3)} />
          {[...Array(24)].map((_, i) => {
            const upper = i % 2 === 0,
              q = (t * (upper ? 1.0 : 0.4) + rnd(i * 3)) % 1,
              x = 960 + 850 - q * 1700,
              y = 560 + (upper ? -1 : 1) * (250 + (Math.floor(i / 2) % 3) * 55);
            return <Air key={i} x={x} y={y} r={20} t={t} warm={!upper} face={i % 6 < 2} stretch={upper ? 2.1 : 0.9} o={Math.sin(q * Math.PI)} look={-1} />;
          })}
          <Trail pts={trail} o={pr(t, bends - 0.2, bends + 0.4)} w={14} />
          <Skin t={t} x={960} y={560} R={200} n={22} spin={spin} r={11} />
          <Ball x={960} y={560} r={170} spin={spin} />
          <Push x={960} y={380} a={-90} l={230 * popIn(t, shove - 0.1, 0.5)} w={50} c={GOLD} />
        </g>
        {/* a wing beside it: the same push, pointing up */}
        {wing > 0 && (
          <g opacity={wing} transform={`translate(${mix(-400, 0, wing)} 0)`}>
            <rect x={90} y={330} width={520} height={420} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={6} opacity={0.94} />
            <path d={foil(160, 600, 380)} fill="url(#pWing)" stroke={INK} strokeWidth={6} />
            <Push x={340} y={620} a={-90} l={230} w={36} c={GOLD} />
            <text x={350} y={720} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42} fill={INK}>
              wing: lift
            </text>
          </g>
        )}
        <Tagline x={960} y={110} s={54} o={pr(t, lowp - 0.2, lowp + 0.2) * (1 - pr(t, bends, bends + 0.4))} bg="#e6f4ff">
          fast air: low pressure
        </Tagline>
        <Tagline x={960} y={990} s={54} o={pr(t, highp - 0.2, highp + 0.2) * (1 - pr(t, bends, bends + 0.4))} bg="#fff0ea">
          slow air: high pressure
        </Tagline>
        <Pop t={t} a={bends} b={mag - 0.15} x={960} y={170} s={90} c="#ffffff">
          its path bends
        </Pop>
        <Pop t={t} a={mag} b={turn - 0.15} x={1200} y={170} s={104} c={GOLD} r={-2}>
          the Magnus effect
        </Pop>
        <Pop t={t} a={turn} x={1300} y={170} s={84} c="#ffffff">
          lift on its side
        </Pop>
        <Tagline x={1500} y={1000} s={40} o={pr(t, turn + 0.6, turn + 1)}>
          seen from above
        </Tagline>
        <Txt x={1640} y={1030} s={40} c="#ffffff" o={0.95 * (1 - pr(t, turn, turn + 0.5))}>
          not to scale
        </Txt>
      </Flight>
    </g>
  );
};

/* 10  Mira spins it hard. But it bends the wrong way ... He calls it his best present. */
const S10: React.FC<T> = ({t}) => {
  const kick = wd(10, 'spins') + 0.1,
    wrong = wd(10, 'wrong') - 0.5,
    cake = wd(10, 'cake'),
    six = wd(10, 'six'),
    best = wd(10, 'best');
  const KX = 760,
    KY = 1010,
    KG = 760;
  const [fx, fy] = at('mira_kick', KX, KY, KG, 1000, 1090);
  const q = pr(t, kick, wrong, lin);
  const [sbx0, sby] = footBall(0, KY, KG); // standing with her foot on the ball before the kick
  const standX = fx - sbx0;
  const bx = t < kick ? fx : fx + q * 1300,
    by = t < kick ? mix(sby, fy, pr(t, kick - 0.25, kick)) : fy - q * 380 - Math.sin(q * Math.PI) * 120;
  const v = knock(fly(t, [[L(10) - 0.4, 820, 720, 1.25], [kick, 860, 720, 1.32], [wrong, 1000, 660, 1.2]]), t, kick, 10);
  // from behind the ball: it bends away to the right, out of the frame
  const P: Pt[] = [[900, 1100], [1250, 800], [1700, 620], [2250, 560]];
  const shotC = cake - 0.7;
  const q2 = pr(t, wrong, shotC, lin);
  const [b2x, b2y] = along(P, q2);
  const v2 = fly(t, [[wrong, 760, 620, 1.12], [shotC, 960, 580, 1.08]]);
  // the lawn: in from the left, into the cake
  const CX = 1150,
    CY = 655;
  const q3 = pr(t, shotC, cake, ei);
  const [b3x, b3y] = along([[-150, 380], [500, 300], [900, 420], [CX, CY - 150]], q3);
  const splat = pr(t, cake, cake + 0.5, eo);
  const v3 = knock(fly(t, [[shotC, 900, 560, 1.1], [cake, 1050, 580, 1.2], [six, 820, 620, 1.12], [LE(10) + 0.6, 800, 600, 1.15]]), t, cake, 14);
  const crown = pr(t, six + 0.2, six + 0.8, back);
  return (
    <g>
      <Paint />
      {t < wrong ? (
        <Place id="pitch" v={v} d={1}>
          <FarWall t={t} f={() => ({mood: 'sly', lx: -0.6})} />
          <Shadow x={bx} y={fy + 38} w={36} o={0.3 * (1 - q)} />
          <Whoosh t={t} x={bx} y={by} a={-20} r={40} o={t > kick ? 1 : 0} />
          <Ball x={bx} y={by} r={40} spin={-(t - L(10)) * 900} blur={t > kick ? 0.2 : 0} />
          {t < kick + 0.2 &&
            [0, 1].map((k2) => (
              <path key={k2} d={`M${fx - 70} ${fy - 30 + k2 * 60}A75 75 0 0 ${k2} ${fx + 70} ${fy - 30 + k2 * 60}`} stroke={GOLD} strokeWidth={8} fill="none" opacity={0.8} strokeLinecap="round" transform={`rotate(${-(t * 400) % 360} ${fx} ${fy})`} />
            ))}
          <Shadow x={KX + 10} y={KY} w={180} />
          {t > kick - 0.25 ? (
            <Kid t={t} id="mira_kick" x={KX} y={KY} gh={KG} mood={t > kick + 0.4 ? 'happy2' : 'calm'} lx={0.7} ly={t > kick + 0.3 ? -0.4 : 0.8} />
          ) : (
            <Kid t={t} id="mira_stand" x={standX} y={KY} gh={KG} mood="sly" lx={0.8} ly={0.4} />
          )}
        </Place>
      ) : t < shotC ? (
        <g>
          <Place id="goal" v={v2} d={1}>
            <Wall t={t} x={WX} y={WY} gh={WH} gap={WG} f={() => ({mood: q2 > 0.4 ? 'laugh' : 'sly', lx: cl((b2x - 640) / 600, -1, 1), ly: -0.2})} />
            <Trail pts={trailOf(P, q2)} />
            <Ball x={b2x} y={b2y} r={mix(70, 24, q2)} spin={-(t - L(10)) * 900} />
          </Place>
          <Pop t={t} a={wrong + 0.5} x={1300} y={190} s={88} c="#ff9a80" r={4}>
            the wrong way!
          </Pop>
        </g>
      ) : (
        <g>
          <Place id="lawn" v={v3} d={1}>
            <Cake t={t} x={CX} y={CY} s={0.62} splat={splat} />
            {t < cake ? (
              <Ball x={b3x} y={b3y} r={40} spin={-(t - L(10)) * 900} />
            ) : (
              <g>
                <Ball x={CX} y={CY - 112 + splat * 10} r={40} spin={0} />
                {crown > 0 && <Crown x={CX + mix(-200, 0, crown)} y={CY - 168 + mix(-300, 0, crown)} s={0.7} a={mix(-60, -8, crown)} />}
                {t > best - 0.1 && (
                  <g transform={`translate(${CX + 50} ${CY - 120}) scale(${popIn(t, best - 0.1)})`}>
                    <path d="M0 0Q-40 -40 -10 -50Q10 -40 0 0Q40 -40 60 -20Q40 0 0 0Z" fill="#ff6aa8" stroke={INK} strokeWidth={4} />
                  </g>
                )}
              </g>
            )}
            <Shadow x={440} y={1020} w={150} />
            <Kid t={t} id="mira_oops" x={440} y={1020} gh={760} mood={t > cake + 0.2 ? 'shock' : 'calm'} lx={0.8} ly={0.2} a={sn(t, 1.5) * 1} />
          </Place>
          <Confetti t={t} a={cake + 0.05} x={CX} y={CY - 150} n={40} v={900} life={2.4} />
          <Pop t={t} a={six - 0.1} b={best - 0.3} x={1300} y={190} s={88} c={GOLD}>
            happy 6th birthday
          </Pop>
          <Pop t={t} a={best} x={1300} y={190} s={92} c="#ffffff" r={-3}>
            best present!
          </Pop>
        </g>
      )}
      <Motes t={t} n={20} c="#fff6d6" o={0.45} r={3.5} />
    </g>
  );
};

/* the ball seen from above, going up the screen towards the goal; nose = which way its front points (degrees, -90 = straight up) */
const NoseBall: React.FC<{t: number; x: number; y: number; r: number; nose: number; spin: number; mood?: 'calm' | 'happy' | 'shock'}> = ({t, x, y, r, nose, spin, mood}) => (
  <g>
    <Shadow x={x + 12} y={y + r * 0.9} w={r * 0.9} o={0.25} />
    <Ball x={x} y={y} r={r} spin={spin} nose={nose} mood={mood} />
  </g>
);

/** the pitch from straight above: mown stripes, the goal line, the goal box and the net of the goal */
const FromAbove: React.FC = () => (
  <g>
    <rect x={-400} y={-300} width={2800} height={1800} fill="#7cc655" />
    {[...Array(9)].map((_, i) => (
      <rect key={i} x={-400} y={-300 + i * 200} width={2800} height={100} fill="#8fd366" />
    ))}
    <g stroke="#ffffff" strokeWidth={10} fill="none" opacity={0.92}>
      <path d="M-400 190H2400M200 190V470H1080V190M640 190" />
      <path d="M-100 190V800H1380V190" opacity={0.7} />
    </g>
    <g>
      <path d="M400 190L430 70H850L880 190Z" fill="#ffffff" opacity={0.35} />
      <path d="M460 190L485 70M520 190L540 70M580 190L595 70M640 190V70M700 190L685 70M760 190L740 70M820 190L795 70M407 160H873M415 130H865M422 100H858" stroke="#ffffff" strokeWidth={4} opacity={0.8} />
      <path d="M400 190L430 70H850L880 190" stroke="#f4f7fb" strokeWidth={12} fill="none" strokeLinejoin="round" />
      <circle cx={400} cy={190} r={13} fill="#ffffff" stroke={INK} strokeWidth={4} />
      <circle cx={880} cy={190} r={13} fill="#ffffff" stroke={INK} strokeWidth={4} />
    </g>
  </g>
);

/* 11  Dadi has a rule. The ball follows its nose ... So does the ball. */
const S11: React.FC<T> = ({t}) => {
  const rule = wd(11, 'rule'),
    nose = wd(11, 'nose') - 0.3,
    front = wd(11, 'front'),
    curves = wd(11, 'curves'),
    strike = wd(11, 'Strike') - 0.3,
    right = wd(11, 'right'),
    left = wd(11, 'left'),
    does = wd(11, 'does');
  const v = fly(t, [[L(11) - 0.4, 900, 640, 1.1], [rule, 960, 600, 1.25], [nose, 980, 600, 1.3]]);
  const v2 = fly(t, [[nose, 960, 540, 1.1], [LE(11) + 0.6, 960, 540, 1.04]]);
  // first: it turns its nose and the path follows
  const p1 = pr(t, nose + 0.2, strike, lin),
    turn1 = pr(t, front - 0.1, front + 0.7);
  const P1: Pt[] = [[1060, 930], [1060, 600], [1000 - 220 * turn1, 430], [900 - 360 * turn1, 330]];
  // then: strike the right side
  const p2 = pr(t, right + 0.2, LE(11) + 0.5, lin),
    turn2 = pr(t, left - 0.2, left + 0.4);
  const P2: Pt[] = [[1060, 900], [1080, 560], [1000, 380], [520, 200]];
  const part2 = t > strike;
  const [x1, y1] = along(P1, p1);
  const [x2, y2] = along(P2, p2 * (t > does - 0.3 ? 1 : Math.min(p2, 0.25)));
  const hit = pr(t, right - 0.6, right, eio) * (1 - pr(t, right + 0.5, right + 1.0));
  return (
    <g>
      <Paint />
      {t < nose ? (
        <g>
          <Place id="pitch" v={v} d={1}>
            <FarWall t={t} f={() => ({mood: 'sly', lx: -0.6})} />
            <Shadow x={1180} y={1010} w={150} />
            {(() => {
              const [fbx, fby, fbr] = footBall(1180, 1010, 690);
              return <Ball x={fbx} y={fby} r={fbr} spin={0} />;
            })()}
            <Kid t={t} id="mira_stand" x={1180} y={1010} gh={690} mood="calm" lx={-0.8} ly={0.1} />
            <Shadow x={760} y={1010} w={150} />
            <Dadi t={t} id="dadi_talk" x={760} y={1010} gh={690} mood="sly" lx={-0.2} ly={-0.3} a={sn(t, 2) * 1} />
          </Place>
          <Pop t={t} a={rule - 0.1} x={760} y={200} s={92} c={GOLD} r={-3}>
            Dadi's rule
          </Pop>
        </g>
      ) : (
        <g>
          <Layer v={v2}>
            <FromAbove />
            {!part2 ? (
              <g>
                <Trail pts={trailOf(P1, p1)} c="#ffffff" />
                <NoseBall t={t} x={x1} y={y1} r={110} nose={-90 - 50 * turn1 * cl(p1 * 3)} spin={-turn1 * 60} mood={turn1 > 0.2 ? 'happy' : 'calm'} />
              </g>
            ) : (
              <g>
                <Trail pts={trailOf(P2, p2 * (t > does - 0.3 ? 1 : Math.min(p2, 0.25)))} c="#ffffff" />
                {/* the boot comes in from below and strikes the right side of the ball */}
                {t > right - 0.6 && t < right + 1 && <Boot x={mix(1520, 1250, hit)} y={mix(1180, 1010, hit)} s={0.9} a={-150} />}
                <NoseBall t={t} x={x2} y={y2} r={110} nose={-90 - 60 * turn2} spin={-(Math.max(0, t - right) * 300)} mood={t > right && t < left ? 'shock' : 'happy'} />
                {t > right && t < does + 1.2 && (
                  <g transform={`translate(${x2} ${y2}) rotate(${-(t - right) * 300})`} opacity={popIn(t, right)}>
                    <path d="M130 0A130 130 0 0 0 0 -130" stroke={GOLD} strokeWidth={14} fill="none" strokeLinecap="round" />
                    <path d="M-130 0A130 130 0 0 0 0 130" stroke={GOLD} strokeWidth={14} fill="none" strokeLinecap="round" />
                  </g>
                )}
              </g>
            )}
          </Layer>
          <Tagline x={1610} y={1000} s={44}>
            seen from above
          </Tagline>
          <Pop t={t} a={nose + 0.3} b={curves + 0.8} x={1350} y={190} s={84} c={GOLD}>
            it follows its nose
          </Pop>
          <Pop t={t} a={right} b={left - 0.1} x={1400} y={190} s={84} c="#ffffff">
            strike the right side
          </Pop>
          <Pop t={t} a={left} x={1400} y={190} s={84} c={GOLD}>
            front turns left
          </Pop>
        </g>
      )}
      <Motes t={t} n={18} c="#fff6d6" o={0.45} r={3.5} />
    </g>
  );
};

/* 12  Isaac Newton wrote about curving tennis balls in sixteen seventy two ... but the push is real. */
const S12: React.FC<T> = ({t}) => {
  const so = wd(12, 'So') - 0.2,
    later = wd(12, 'Nearly') - 0.2,
    cent = wd(12, 'centuries'),
    lab = wd(12, 'laboratory'),
    name = wd(12, 'name'),
    real = wd(12, 'Real') - 0.3,
    push = wd(12, 'push');
  const v = fly(t, [[L(12) - 0.4, 960, 560, 1.05], [L(12) + 1, 920, 600, 1.12], [so - 0.2, 900, 620, 1.14], [so + 0.6, 1480, 520, 1.55], [later, 1500, 520, 1.58]]);
  const unroll = pr(t, L(12) + 0.2, L(12) + 1.0, eo);
  const tq = pr(t, wd(12, 'curving'), wd(12, 'curving') + 1.4, lin);
  const v2 = fly(t, [[later, 700, 620, 1.2], [lab, 760, 640, 1.18], [real, 820, 640, 1.25]]);
  const flipP = pr(t, cent, cent + 1.0, lin);
  const year = Math.round(mix(1672, 1852, flipP));
  const fan = (t - later) * 1000;
  const sideP = pr(t, lab - 0.3, lab + 1.0, eio);
  const v3 = fly(t, [[real, 960, 540, 1.1], [LE(12) + 0.6, 960, 540, 1.0]]);
  const mess = pr(t, real + 0.3, real + 1.0) * (1 - pr(t, push - 0.4, push + 0.3));
  return (
    <g>
      <Paint />
      {t < later ? (
        <g>
          <Place id="stands" v={v} d={1}>
            {/* Newton's seat: his wig, a racket and a pennant */}
            <g>
              <Wig x={1480} y={360} s={0.85} t={t} />
              <TBall x={1430} y={505} r={16} />
              <Racket x={1590} y={540} s={0.55} a={20} />
              <g transform={`translate(1420 520) rotate(${-20 + sn(t, 0.8) * 8})`}>
                <path d="M0 0V-80" stroke={INK} strokeWidth={4} />
                <path d={`M0 -80L60 ${-66 + sn(t, 0.4) * 4}L0 -52Z`} fill={CRIMSON} stroke={INK} strokeWidth={3} />
              </g>
            </g>
            {/* the letter of 1672, unrolled on the grass in front */}
            {unroll > 0 && (
              <g transform={`translate(760 760) scale(${unroll} 1)`}>
                <rect x={-430} y={-230} width={860} height={420} rx={20} fill="url(#pSepia)" stroke="#6b4a1a" strokeWidth={7} />
                {[-1, 1].map((d) => (
                  <rect key={d} x={d * 430 - 22} y={-250} width={44} height={460} rx={22} fill="#e6c88a" stroke="#6b4a1a" strokeWidth={6} />
                ))}
                <text x={-360} y={-150} fontFamily={fontFamily} fontWeight={800} fontSize={56} fill="#6b4a1a">
                  1672
                </text>
                {[0, 1, 2].map((i) => (
                  <path key={i} d={`M-360 ${-90 + i * 40}H${-60 + (i % 2) * 40}`} stroke="#b08a50" strokeWidth={6} strokeLinecap="round" />
                ))}
                <Racket x={-250} y={60} s={0.6} a={-40} />
                <path d={`M-170 40Q100 40 300 -140`} stroke="#6b4a1a" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" fill="none" opacity={0.8} />
                <TBall x={along([[-170, 40], [100, 40], [300, -140]], tq)[0]} y={along([[-170, 40], [100, 40], [300, -140]], tq)[1]} r={24} />
              </g>
            )}
          </Place>
          <Pop t={t} a={wd(12, 'Newton')} b={so - 0.2} x={960} y={170} s={84} c="#ffffff">
            Isaac Newton, 1672
          </Pop>
          <Pop t={t} a={so + 0.5} x={1000} y={990} s={84} c={GOLD} r={-3}>
            even Newton watched sport
          </Pop>
        </g>
      ) : t < real ? (
        <g>
          <Place id="hangar" v={v2} d={1}>
            <Calendar x={420} y={560} year={year} s={0.9} flip={(flipP * 9) % 1} />
            {/* Magnus's test: a spinning brass cylinder in a stream of air is pushed sideways */}
            <g transform="translate(830 880)">
              <rect x={-330} y={40} width={660} height={40} rx={10} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
              <g transform="translate(-300 -60)">
                <circle r={110} fill="#e8eef5" stroke={INK} strokeWidth={6} />
                {[0, 1, 2, 3].map((i) => (
                  <path key={i} d="M0 0Q40 -60 0 -100Q-20 -50 0 0Z" fill="#9fc4ea" stroke={INK} strokeWidth={3} transform={`rotate(${fan + i * 90})`} />
                ))}
                <circle r={14} fill={INK} />
                <rect x={-14} y={100} width={28} height={30} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
              </g>
              {[0, 1, 2].map((k) => (
                <Flow key={k} t={t} d={`M-180 ${-100 + k * 40}C0 ${-100 + k * 40} 100 ${-100 + k * 40 + sideP * 20} 320 ${-100 + k * 40 + sideP * 55}`} speed={400} c={SKYC} w={5} />
              ))}
              <g transform={`translate(${80} ${-60 - sideP * 70})`}>
                <rect x={-50} y={-110} width={100} height={220} rx={50} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
                {[0, 1, 2].map((i) => (
                  <path key={i} d={`M-40 ${-80 + (((t * 300 + i * 60) % 180) - 0)}H40`} stroke="#8d5712" strokeWidth={5} opacity={0.7} />
                ))}
                <Push x={0} y={140} a={-90} l={90 * sideP} w={20} c={GOLD} o={sideP} />
              </g>
            </g>
            {t > name && (
              <g transform={`translate(830 470) scale(${popIn(t, name)})`}>
                <rect x={-260} y={-60} width={520} height={120} rx={18} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
                <text textAnchor="middle" y={18} fontFamily={fontFamily} fontWeight={800} fontSize={52} fill="#3a2400">
                  MAGNUS EFFECT
                </text>
              </g>
            )}
          </Place>
          <Shafts t={t} o={0.15} x={300} />
          <Pop t={t} a={wd(12, 'Magnus')} b={name - 0.2} x={1320} y={200} s={84} c="#ffffff">
            Magnus, 1852
          </Pop>
        </g>
      ) : (
        <Flight t={t} v={v3} x={(t - real) * 200}>
          <Veil o={0.3} />
          <Layer v={v3}>
            {[-3, -2, -1, 1, 2, 3].map((k) => {
              const base = around(960, 540, 130, k, 70, 1500);
              // behind the ball (to the left), the real flow swirls and is thrown to one side
              const pts: string[] = [];
              for (let i = 0; i <= 50; i++) {
                const X = 960 - 750 + (i / 50) * 1500,
                  dx = X - 960,
                  y0 = 540 + k * 70,
                  push = Math.sign(k) * Math.max(0, 130 * 1.35 - Math.abs(k * 70) * 0.55) * Math.exp(-(dx * dx) / (2 * 170 ** 2)),
                  wake = dx < 0 ? mess * (Math.sin(dx / 40 + t * 6 + k) * 30 * cl(-dx / 300) + 90 * cl(-dx / 500)) : 0;
                pts.push(`${i ? 'L' : 'M'}${X} ${y0 + push + wake}`);
              }
              return <Flow key={k} t={t} d={mess > 0 ? pts.join('') : base} speed={-300} c="#ffffff" w={6} />;
            })}
            {mess > 0 &&
              [0, 1, 2, 3].map((i) => (
                <g key={i} transform={`translate(${720 - i * 140} ${600 + i * 25}) rotate(${t * 200 + i * 90})`} opacity={mess}>
                  <path d="M-30 0A30 30 0 1 1 0 30" stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" />
                </g>
              ))}
            <Skin t={t} x={960} y={540} R={160} n={20} spin={-(t - real) * 210} r={10} />
            <Ball x={960} y={540} r={130} spin={-(t - real) * 210} />
            <Push x={960} y={400} a={-90} l={220 * popIn(t, push - 0.2, 0.5)} w={44} c={GOLD} />
          </Layer>
          <Pop t={t} a={real + 0.3} b={push - 0.3} x={960} y={170} s={84} c="#ffffff">
            real air is messier
          </Pop>
          <Pop t={t} a={push} x={960} y={170} s={92} c={GOLD}>
            the push is real
          </Pop>
        </Flight>
      )}
    </g>
  );
};
const SKYC = '#2a7fd0';

/* 13  The final. The wall forms ... into the top corner. */
const S13: React.FC<T> = ({t}) => {
  const forms = wd(13, 'forms'),
    aims = wd(13, 'aims') - 0.2,
    laughs = wd(13, 'laughs'),
    strikes = wd(13, 'strikes') - 0.3,
    sails = wd(13, 'sails') - 0.3,
    leans = wd(13, 'leans'),
    round = wd(13, 'round'),
    corner = wd(13, 'corner');
  const v = fly(t, [[L(13) - 0.4, 900, 560, 1.1], [forms - 0.3, 760, 620, 1.12], [aims, 760, 660, 1.1], [aims + 0.8, 960, 650, 1.08], [laughs, 960, 650, 1.16], [strikes, 940, 640, 1.22]]);
  const slide = (i: number) => mix(i < 2 ? -700 : i > 2 ? 700 : 0, 0, pr(t, forms - 0.2 + Math.abs(i - 2) * 0.1, forms + 0.5 + Math.abs(i - 2) * 0.1, eo));
  const v2 = knock(fly(t, [[strikes, 820, 700, 1.35], [sails, 860, 700, 1.38]]), t, strikes + 0.3, 10);
  const KX = 700,
    KY = 1010,
    KG = 740;
  const [fx, fy] = at('mira_kick', KX, KY, KG, 1000, 1090);
  // the free kick, seen from behind the ball: out wide, then round the wall into the top corner
  const P: Pt[] = [[1000, 1050], [1800, 820], [1720, 420], [1420, 392]];
  const q = pr(t, sails, corner + 0.1, (x) => x * (0.75 + 0.25 * x));
  const [bx, by] = along(P, q);
  const goalIn = t > corner + 0.1;
  const v3 = knock(fly(t, [[sails, 860, 640, 1.06], [leans, 900, 560, 1.12], [corner, 1150, 500, 1.3], [LE(13) + 0.6, 1150, 490, 1.34]]), t, corner + 0.1, 14);
  const dir = (() => {
    const [ax, ay] = along(P, Math.max(0, q - 0.02));
    return (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
  })();
  const r = mix(78, 20, q);
  return (
    <g>
      <Paint />
      {t < strikes ? (
        <g>
          <Place id="goal" v={v} d={1}>
            <Wall t={t} x={WX} y={WY} gh={WH} gap={WG} f={(i) => ({x: WX + (i - 2) * WG + slide(i), mood: i === 4 && t > laughs ? 'laugh' : 'sly', tip: i === 4 ? pr(t, laughs, laughs + 0.3, back) * (1 - pr(t, strikes - 0.3, strikes)) * 0.8 : 0, ly: -0.3})} />
            {t > aims && (
              <g>
                <path d={`M1000 1050L${mix(1000, 1640, pr(t, aims, aims + 0.6))} ${mix(1050, 470, pr(t, aims, aims + 0.6))}`} stroke="#ffffff" strokeWidth={10} strokeDasharray="2 24" strokeLinecap="round" />
                {t > aims + 0.6 && (
                  <g transform={`translate(1650 460) scale(${popIn(t, aims + 0.6)})`}>
                    <circle r={44} fill="none" stroke="#ffffff" strokeWidth={9} />
                    <circle r={44} fill="none" stroke={INK} strokeWidth={3} />
                    <circle r={18} fill={GOLD} stroke={INK} strokeWidth={4} />
                  </g>
                )}
              </g>
            )}
            <Shadow x={1006} y={1100} w={70} />
            <Ball x={1000} y={1050} r={74} spin={0} />
          </Place>
          <Board x={1500} y={170} w={380} s={64} o={pr(t, L(13), L(13) + 0.3) * (1 - pr(t, aims - 0.3, aims))}>
            THE FINAL
          </Board>
          <Pop t={t} a={laughs} x={1200} y={250} s={96} c="#ffffff" r={6}>
            HA!
          </Pop>
        </g>
      ) : t < sails ? (
        <Place id="pitch" v={v2} d={1}>
          <FarWall t={t} f={() => ({mood: 'sly', lx: -0.6})} />
          <Ball x={fx + (t > strikes + 0.3 ? (t - strikes - 0.3) * 1400 : 0)} y={fy - (t > strikes + 0.3 ? (t - strikes - 0.3) * 300 : 0)} r={40} spin={-(t - strikes) * 900} />
          <Shadow x={KX + 10} y={KY} w={180} />
          <Kid t={t} id="mira_kick" x={KX} y={KY} gh={KG} mood="sour" lx={0.7} ly={0.8} />
        </Place>
      ) : (
        <g>
          <Place id="goal" v={v3} d={1}>
            {/* the net bulges in the corner */}
            {goalIn && <ellipse cx={1420} cy={392} rx={70 * pr(t, corner + 0.1, corner + 0.3, back)} ry={50 * pr(t, corner + 0.1, corner + 0.3, back)} fill="#ffffff" opacity={0.4 * (1 - pr(t, corner + 0.6, corner + 1.4))} />}
            <Wall t={t} x={WX} y={WY} gh={WH} gap={WG} f={(i) => ({mood: q > 0.75 ? 'shock' : 'sly', lx: cl((bx - (WX + (i - 2) * WG)) / 300, -1, 1), ly: by < 700 ? -0.6 : 0})} />
            <Trail pts={trailOf(P, q)} />
            {/* the air leans on the ball: crowded on the right, fast on the left */}
            {t > leans - 0.2 && !goalIn &&
              [...Array(10)].map((_, i) => {
                const right = i % 2 === 0,
                  g = ((dir + (right ? 90 : -90)) * Math.PI) / 180,
                  along2 = (rnd(i) - 0.5) * r * 2.4,
                  gx = (dir * Math.PI) / 180,
                  d = r + (right ? 10 : 30) + (i % 3) * 10;
                return (
                  <Air
                    key={i}
                    x={bx + Math.cos(g) * d + Math.cos(gx) * along2}
                    y={by + Math.sin(g) * d + Math.sin(gx) * along2}
                    r={r * 0.28}
                    warm={right}
                    stretch={right ? 0.9 : 2}
                    a={dir}
                    t={t}
                    o={pr(t, leans - 0.2, leans + 0.3)}
                  />
                );
              })}
            {!goalIn ? <Ball x={bx} y={by} r={r} spin={-(t - sails) * 900} /> : <Ball x={1420} y={392 + sn(t, 0.5) * 2} r={20} spin={-(t - sails) * 300} />}
          </Place>
          {goalIn && <Confetti t={t} a={corner + 0.1} x={pp(v3, 1, 1420, 392)[0]} y={pp(v3, 1, 1420, 392)[1]} n={60} v={1100} life={2.6} />}
          <Pop t={t} a={corner + 0.1} x={1340} y={200} s={110} c={GOLD} r={-4}>
            GOAL!
          </Pop>
        </g>
      )}
      <Motes t={t} n={20} c="#fff6d6" o={0.45} r={3.5} />
    </g>
  );
};

/* 14  The keeper has not moved. Next season ... All five are staring, very hard, at the air. */
const S14: React.FC<T> = ({t}) => {
  const next = wd(14, 'Next'),
    wall = wd(14, 'still') - 0.1,
    hums = wd(14, 'hums'),
    stare = wd(14, 'staring'),
    air = wd(14, 'air'),
    end = LE(14);
  const v = fly(t, [[L(14) - 0.4, 960, 600, 1.08], [next, 960, 580, 1.14], [wall, 1000, 580, 1.18]]);
  const jump = Math.abs(Math.sin((t - L(14)) * 4.4)) * 60;
  const v2 = fly(t, [[wall, 640, 640, 1.05], [stare, 640, 580, 1.25], [end + 2, 640, 540, 1.4], [end + 7, 640, 540, 1.45]]);
  // a few harmless air molecules drift past, and ten eyes follow them
  const A0 = stare - 1.2;
  const drift = (i: number): Pt => [mix(-150, 1450, cl((t - A0 - i * 1.4) / 7)), 250 + i * 60 + sn(t, 2.5, i * 0.3) * 20];
  const chin = pr(t, wd(14, 'sure'), wd(14, 'sure') + 0.4, back) * (1 - pr(t, hums - 0.4, hums));
  const lead = drift(0);
  return (
    <g>
      <Paint />
      {t < wall ? (
        <g>
          <Place id="stands" v={v} d={1}>
            <Shadow x={760} y={1020} w={140} o={0.25} />
            <Kid t={t} id="mira_cheer" x={760} y={1020 - jump} gh={720} mood="laugh" a={sn(t, 0.7) * 3} />
            <Shadow x={1180} y={1020} w={150} />
            <Dadi t={t} id="dadi_talk" x={1180} y={1020} gh={720} mood="happy" lx={-0.6} ly={-0.2} a={sn(t, 0.9) * 2} />
          </Place>
          <Confetti t={t} a={L(14) - 0.3} x={960} y={200} n={70} v={1000} life={4} />
          <Board x={960} y={180} w={560} s={70} o={pr(t, next - 0.1, next + 0.2)}>
            NEXT SEASON
          </Board>
        </g>
      ) : (
        <g>
          <Place id="goal" v={v2} d={1}>
            <Glints t={t} pts={[[330, 260], [980, 250], [700, 240]]} r={22} />
            <Wall
              t={t}
              x={WX}
              y={WY}
              gh={WH}
              gap={WG}
              f={(i) => ({
                mood: t > stare - 0.3 ? 'worry' : 'sly',
                lx: t > A0 ? cl((lead[0] - (WX + (i - 2) * WG)) / 350, -1, 1) : 0,
                ly: t > A0 ? -0.5 : -0.3 - 0.35 * chin,
                tip: -chin * 0.15,
              })}
            />
            {t > A0 &&
              [0, 1, 2].map((i) => {
                const [x, y] = drift(i);
                return <Air key={i} x={x} y={y} r={40} face t={t} look={1} />;
              })}
            <Cross t={t} a={hums} b={stare} x={WX + 95} y={WY - WH - 70} s={46} />
            {/* nobody hums any more */}
            {t > hums - 0.3 && t < stare && (
              <g transform={`translate(${WX + 40} ${WY - WH - 20}) scale(${1.7 * popIn(t, hums - 0.3)})`}>
                <path d="M0 0V-40" stroke={INK} strokeWidth={5} />
                <ellipse cx={-7} cy={2} rx={11} ry={8} fill={GOLD} stroke={INK} strokeWidth={3.5} transform="rotate(-20 -7 2)" />
              </g>
            )}
          </Place>
                    <Recap
            t={t}
            a={end + 1.6}
            rows={[
              'Air is a fluid: it pushes from every side.',
              "Faster flow, lower pressure: Bernoulli's principle.",
              'Fast air over a curved wing: dynamic lift.',
              'A spinning ball is pushed towards its fast side.',
              'Magnus effect: the ball follows its nose.',
            ]}
          />
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [GOLD, 960, 540]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#bfe8ff', 1090, 700]},
  {C: S4, from: ['#ffe9b8', 960, 540]},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#ffffff', 900, 560]},
  {C: S7, k: 'zoom'},
  {C: S8, from: ['#bfe8ff', 960, 560]},
  {C: S9, k: 'dis'},
  {C: S10, from: [GOLD, 760, 900]},
  {C: S11, from: ['#ff6aa8', 1150, 520]},
  {C: S12, from: ['#e6c88a', 960, 540]},
  {C: S13, from: [GOLD, 960, 540]},
  {C: S14, from: ['#ffffff', 1250, 380]},
];
