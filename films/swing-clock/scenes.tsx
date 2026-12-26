// "Why Can't You Cheat a Swing?"  One scene per line of script.txt.
import React from 'react';
import {staticFile} from 'remotion';
import {fontFamily, Shimmer, Confetti, Cross, GOLD, Glow, L, LE, Layer, Lit, Motes, Place, Poof, Pop, Rays, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Anchor, Atom, Bowl, Candle, Clock, Gear, Plinth, Sandglass, Sundial, Bob, Crank, Elephant, Crown, Gauge, Rope, Stand, bobAt, Card, GH, INK, Heart, Lamp, MidLine, Trace, at, beatAt, lampAt, Paint, PetalPuff, Petals, Ribbon, Sparrow, Swing, T0, TS, atMid, crossings, flashAt, Kid, lin, popIn, seatAt, swingA, swingV, Watch} from './cast';

type T = {t: number};

/* ---------- the palace garden ---------- */
// both swings hang from the painted branch; equal ropes, so the far one hangs higher
const GP: [number, number] = [470, 288],
  FP: [number, number] = [1150, 140],
  ROPE = 560,
  BIG = 30,
  SMALL = 8;
const girlPose = (t: number, A: number) => (A < 0.5 ? 'back' : swingV(t) > 0 ? 'out' : 'back');
/** the garden, with everything in it pinned to the painting */
const Garden: React.FC<{t: number; v: View; children?: any; warm?: number}> = ({t, v, children, warm = 0}) => (
  <g>
    <Place id="park" v={v} d={1}>
      {/* the fountain plays */}
      <Sparks t={t} n={10} x={640} y={630} w={130} h={170} c="#ffffff" r={10} seed={3} />
      {children}
    </Place>
    {warm > 0 && <rect width={1920} height={1080} fill="#ff9a3c" opacity={0.18 * warm} style={{mixBlendMode: 'multiply'}} />}
    <Petals t={t} n={22} />
    <Motes t={t} n={24} c="#fff3c4" o={0.55} r={3.5} />
  </g>
);
/** the two swings with their girls; aG, aF = their angles */
const Pair: React.FC<{t: number; aG: number; aF: number; poseG?: any; moodG?: any; moodF?: any; lxG?: number; lxF?: number; friend?: boolean; girl?: boolean}> = ({
  t,
  aG,
  aF,
  poseG,
  moodG = 'happy',
  moodF = 'happy',
  lxG = 0.7,
  lxF = 0.7,
  friend = true,
  girl = true,
}) => (
  <g>
    <Swing t={t} px={FP[0]} py={FP[1]} L={ROPE} a={aF} who={friend ? 'friend' : 'none'} mood={moodF} lx={lxF} seed={2} />
    <Swing t={t} px={GP[0]} py={GP[1]} L={ROPE} a={aG} who={girl ? 'girl' : 'none'} pose={poseG} mood={moodG} lx={lxG} />
  </g>
);

/* 0  Two swings. Two ropes, exactly the same length. You take a big push. Your friend takes a tiny one. So who comes back first? */
const S0: React.FC<T> = ({t}) => {
  const ropes = wd(0, 'ropes'),
    same = wd(0, 'same'),
    push = wd(0, 'push'),
    fr = wd(0, 'friend') - 0.15,
    tiny = wd(0, 'tiny'),
    who = wd(0, 'So') - 0.2;
  const AG = BIG * pr(t, push - 0.32, push + 0.19, eo),
    AF = SMALL * pr(t, tiny - 0.08, tiny + 0.33, eio);
  // empty swings sway a little in the breeze before anyone sits
  const idle = (k: number) => sn(t, 2.9, k) * 1.6;
  const aG = t < push - 0.35 ? idle(0) : swingA(t, AG),
    aF = t < tiny - 0.1 ? (t < who ? idle(0.4) * 0.4 : 0) : swingA(t, AF);
  const shot = t < push - 0.7 ? 0 : t < fr ? 1 : t < who ? 2 : 3;
  const [gx, gy] = seatAt(GP[0], GP[1], ROPE, aG);
  const v =
    shot === 0
      ? fly(t, [[0, 860, 230, 2.1], [0.9, 640, 380, 1.55], [ropes, 800, 520, 1.12], [same, 810, 540, 1.1], [push - 0.7, 760, 560, 1.16]])
      : shot === 1
        ? knock(fly(t, [[push - 0.7, 430, 700, 1.9], [push, 450, 690, 1.95], [fr, mix(450, gx, 0.6), 680, 1.7]]), t, push, 14)
        : shot === 2
          ? fly(t, [[fr, 1080, 560, 2.15], [tiny, 1110, 560, 2.25], [who, 1150, 580, 2.0]])
          : fly(t, [[who, 960, 560, 1.4], [who + 1.1, 830, 520, 1.08], [LE(0) + 1.2, 830, 520, 1.05]]);
  const rb = pr(t, ropes + 0.15, same + 0.25, eio);
  const friendSits = shot >= 2;
  // the sparrow flies in, takes her plait, tugs her back, lets go and flies off proudly
  const bird = (() => {
    const [sx, sy] = seatAt(FP[0], FP[1], ROPE, aF);
    const g = (aF * Math.PI) / 180,
      shoulder: [number, number] = [sx - 28 * Math.cos(g) - 104 * Math.sin(g) - 40, sy - 104 * Math.cos(g) + 28 * Math.sin(g) + 6];
    const inA = fr + 0.1,
      land = tiny - 0.2,
      off = tiny + 0.45;
    const p = pr(t, inA, land, eo),
      x = t < land ? mix(560, shoulder[0], p) : t < off ? shoulder[0] : mix(shoulder[0], 300, pr(t, off, off + 1.4, ei)),
      y = t < land ? mix(300, shoulder[1], p) + Math.sin(t * 9) * 18 * (1 - p) : t < off ? shoulder[1] : mix(shoulder[1], 80, pr(t, off, off + 1.4, eio));
    return {x, y, flap: t < land || t > tiny - 0.12 ? 1 : 0, flip: t > off, mood: (t > tiny - 0.12 && t < off ? 'tug' : 'proud') as any};
  })();
  return (
    <g>
      <Paint />
      <Garden t={t} v={v}>
        {/* the friend, standing, gives the big push */}
        {shot === 1 && (
          <g transform={`rotate(${pr(t, push - 0.3, push, back) * 6 - pr(t, push + 0.4, push + 1, eio) * 3} 350 1010)`}>
            <ellipse cx={350} cy={1012} rx={90} ry={14} fill="#2a4a10" opacity={0.3} />
            <Kid t={t} id="pushing" x={350 + pr(t, push - 0.3, push, eio) * 26} y={1010} gh={GH} mood={t > push ? 'laugh' : 'happy'} lx={0.9} />
          </g>
        )}
        <Pair
          t={t}
          aG={aG}
          aF={aF}
          girl={shot >= 1}
          friend={friendSits}
          poseG={shot === 1 && t < push - 0.3 ? 'back' : girlPose(t, AG)}
          moodG={shot === 1 ? (t > push ? 'shock' : 'happy2') : 'happy'}
          moodF={t > tiny && t < tiny + 1 ? 'shock' : 'happy'}
          lxF={shot === 2 ? -0.8 : 0.7}
        />
        <PetalPuff t={t} a={push} x={430} y={800} r={170} n={18} />
        {shot === 0 && (
          <g>
            <Ribbon x1={GP[0] + 10} y1={GP[1]} x2={GP[0] + 10} y2={GP[1] + ROPE} p={rb} />
            <Ribbon x1={FP[0] + 10} y1={FP[1]} x2={FP[0] + 10} y2={FP[1] + ROPE} p={rb} />
          </g>
        )}
        {shot >= 2 && t < tiny + 2.4 && <Sparrow t={t} x={bird.x} y={bird.y} s={1.1} flap={bird.flap} flip={bird.flip} mood={bird.mood} />}
      </Garden>
      {shot === 0 && <Card t={t} a={same} b={push - 0.7} x={960} y={250} s={110} fg="#c21f45">=</Card>}
      {shot === 1 && <Pop t={t} a={push} b={fr} x={1250} y={240} s={110} c="#ffd23a" edge="#7a1e2c" r={-6}>WHOOSH!</Pop>}
      {shot === 2 && <Pop t={t} a={tiny + 0.1} b={who} x={1460} y={260} s={70} c="#fff" edge="#7a1e2c" r={5}>tug.</Pop>}
      {shot === 3 && <Card t={t} a={wd(0, 'first') - 0.1} x={960} y={200} s={120} fg="#c21f45">?</Card>}
    </g>
  );
};

/* 1  You are faster, so it must be you. Out you go, and back. And there she is, right beside you. Again. Together. Again. Together. What is this swing hiding? */
const S1: React.FC<T> = ({t}) => {
  const there = wd(1, 'there') - 0.25,
    again = wd(1, 'Again') - 0.4,
    what = wd(1, 'What') - 0.15,
    hits = [wd(1, 'Together'), wd(1, 'Together', 2)];
  const aG = swingA(t, BIG),
    aF = swingA(t, SMALL);
  const [gx, gy] = seatAt(GP[0], GP[1], ROPE, aG);
  const shot = t < there ? 0 : t < again ? 1 : t < what ? 2 : 3;
  // ride along with her: the camera chases the seat, a little late
  const [lx, ly] = seatAt(GP[0], GP[1], ROPE, swingA(t - 0.12, BIG));
  const v =
    shot === 0
      ? {cx: lx + 120, cy: ly - 150 + sn(t, 5) * 6, z: 2.3 + 0.05 * sn(t, 6), r: -aG * 0.12}
      : shot === 1
        ? fly(t, [[there, 900, 560, 1.5], [there + 0.6, 820, 520, 1.12], [again, 820, 520, 1.1]])
        : shot === 2
          ? fly(t, [[again, 820, 520, 1.1], [what, 860, 540, 1.16]])
          : fly(t, [[what, 820, 520, 1.16], [what + 1.2, GP[0] + 40, GP[1] + 10, 3.1], [LE(1) + 1, GP[0] + 40, GP[1] + 10, 3.3]]);
  const f = flashAt(t, hits, 0.6);
  const n = hits.filter((h) => t > h - 0.05).length;
  const sideEye = shot >= 1;
  return (
    <g>
      <Paint />
      <Garden t={t} v={v}>
        {shot >= 1 && shot < 3 && (
          <g>
            <MidLine x={GP[0]} y1={GP[1] + ROPE - 260} y2={GP[1] + ROPE + 70} f={f} o={shot === 2 ? 1 : 0.5} />
            <MidLine x={FP[0]} y1={FP[1] + ROPE - 260} y2={FP[1] + ROPE + 70} f={f} o={shot === 2 ? 1 : 0.5} />
          </g>
        )}
        <Pair
          t={t}
          aG={aG}
          aF={aF}
          poseG={girlPose(t, BIG)}
          moodG={shot === 0 ? 'happy2' : shot === 1 ? 'shock' : shot === 2 ? 'sour' : 'sly'}
          lxG={sideEye ? 1 : 0.7}
          moodF={shot >= 1 ? 'happy' : 'calm'}
          lxF={shot >= 1 ? -1 : 0.7}
        />
        {hits.map((h, i) => (
          <g key={i}>
            <PetalPuff t={t} a={h} x={GP[0]} y={GP[1] + ROPE + 20} r={120} n={10} seed={i * 3} />
            <PetalPuff t={t} a={h} x={FP[0]} y={FP[1] + ROPE + 20} r={90} n={8} seed={i * 3 + 1} />
          </g>
        ))}
        {shot === 3 && (
          <g>
            <Glow x={GP[0]} y={GP[1] - 4} r={120 + 30 * sn(t, 0.8)} c="#ffe27a" o={pr(t, what + 0.6, what + 1.2)} />
            <Sparks t={t} n={6} x={GP[0] - 50} y={GP[1] - 50} w={100} h={80} c="#fff6c0" r={12} seed={9} />
          </g>
        )}
      </Garden>
      {shot === 2 && (
        <g>
          {n > 0 && (
            <Card t={t} a={hits[n - 1]} b={what} x={820} y={240} s={100} fg="#1f7a3a" r={n === 2 ? 5 : -5}>
              {String(n)}
            </Card>
          )}
          <Card t={t} a={hits[0] + 0.5} b={what} x={960} y={985} s={40} fg="#7a1e2c">true for gentle swings</Card>
        </g>
      )}
      {shot === 3 && <Card t={t} a={wd(1, 'hiding') - 0.1} x={1280} y={320} s={130} fg="#c21f45">?</Card>}
    </g>
  );
};


/* ---------- the cathedral ---------- */
const LP: [number, number] = [1010, -60],
  LL = 760,
  LS = 1.25,
  TL = 2.6, // the lamp's period
  TL0 = 36.16, // a moment when the lamp is at its right-hand end
  BEAT = TL / 4; // his pulse: four beats to one swing
const GAL = {x: 520, y: 1060, gh: 840};
const lampA = (t: number, A: number) => swingA(t, A, TL, TL0);
/** the cathedral, with a sunbeam that slides across the floor */
const Church: React.FC<{t: number; v: View; children?: any; sun?: number}> = ({t, v, children, sun = 0.75}) => (
  <g>
    <Place id="church" v={v} d={1} />
    <Lit id="church" v={v} d={1} x={1300 - (t - L(2)) * 30} y={420} r={1100} on={sun} />
    <Place id="church" v={v} d={1} op={0}>
      {children}
    </Place>
    <Motes t={t} n={34} c="#fff1c0" o={0.7} r={3.6} vx={8} vy={-6} />
  </g>
);

/* 2  They say a young man called Galileo noticed it in a church, more than four hundred years ago. A lamp was swinging from the ceiling. He had no stopwatch, so he used the one in his wrist: his pulse. */
const S2: React.FC<T> = ({t}) => {
  const gal = wd(2, 'Galileo'),
    church = wd(2, 'church'),
    lamp = wd(2, 'lamp'),
    he = wd(2, 'He') - 0.1,
    no = wd(2, 'no'),
    so = wd(2, 'so') - 0.1,
    wrist = wd(2, 'wrist'),
    pulse = wd(2, 'pulse');
  const shot = t < church - 0.3 ? 0 : t < he ? 1 : t < so ? 2 : 3;
  const a = lampA(t, 20);
  const [bx, by] = lampAt(LP[0], LP[1], LL, a, LS);
  const [wx, wy] = at('pulse', GAL.x, GAL.y, GAL.gh, 268, 468);
  const v =
    shot === 0
      ? fly(t, [[L(2) - 0.4, mix(1010, bx, 0.5), 330, 2.3], [gal - 0.5, 980, 420, 1.9], [gal + 0.4, 800, 600, 1.35], [church, 780, 610, 1.3]])
      : shot === 1
        ? fly(t, [[church - 0.3, 980, 600, 1.06], [lamp, 990, 560, 1.08], [he, 1000, 520, 1.16]])
        : shot === 2
          ? fly(t, [[he, 700, 430, 1.55], [so, 740, 420, 1.65]])
          : fly(t, [[so, 700, 520, 1.6], [wrist - 0.3, wx + 60, wy - 60, 2.2], [LE(2) + 1, wx + 90, wy - 60, 2.3]]);
  const bub = pr(t, he + 0.1, he + 0.45, back) * (1 - pr(t, so - 0.25, so, ei));
  return (
    <g>
      <Paint />
      <Church t={t} v={v}>
        <ellipse cx={bx} cy={1050} rx={170 - Math.abs(a) * 2} ry={22} fill="#7a4a1a" opacity={0.18} />
        <Lamp t={t} px={LP[0]} py={LP[1]} L={LL} a={a} s={LS} />
        <ellipse cx={GAL.x + 10} cy={GAL.y} rx={170} ry={22} fill="#3a1a08" opacity={0.28} />
        <Kid t={t} id="pulse" x={GAL.x} y={GAL.y} gh={GAL.gh} mood={shot === 2 ? 'sly' : shot === 3 ? (t > pulse ? 'happy2' : 'calm') : 'calm'} lx={0.7} ly={-0.9} />
        {shot === 3 && (
          <g>
            <Glow x={wx} y={wy} r={90 + 50 * beatAt(t, BEAT, TL0)} c="#ff6a7a" o={pr(t, wrist - 0.2, wrist + 0.3)} />
            <Heart x={wx + 70} y={wy - 80} r={26 * popIn(t, wrist)} beat={beatAt(t, BEAT, TL0)} />
          </g>
        )}
        {bub > 0 && (
          <g transform={`translate(860 280) scale(${bub})`}>
            {[[-150, 120, 14], [-110, 80, 22]].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill="#fffaf0" stroke="#c9963a" strokeWidth={4} />
            ))}
            <ellipse rx={150} ry={120} fill="#fffaf0" stroke="#c9963a" strokeWidth={5} />
            <Watch t={t} x={0} y={14} r={74} T={1.2} t0={0} />
            <Cross t={t} a={no} x={62} y={70} s={44} />
          </g>
        )}
        <Poof t={t} a={so - 0.25} x={860} y={280} r={150} n={12} c="#fffaf0" />
      </Church>
      {shot === 0 && <Card t={t} a={gal} b={church - 0.3} x={560} y={930} s={64} fg="#5a1e5c">GALILEO</Card>}
      {shot === 3 && <Trace t={t} x0={-20} x1={mix(-20, 1940, pr(t, wrist - 0.2, LE(2) + 0.3, lin))} y={930} per={BEAT} t0={TL0} />}
    </g>
  );
};

/* 3  Big swing, small swing. The same number of heartbeats. The lamp was keeping time. */
const S3: React.FC<T> = ({t}) => {
  const small = wd(3, 'small'),
    same = wd(3, 'same') - 0.3,
    lamp = wd(3, 'lamp'),
    keep = wd(3, 'keeping');
  const shot = t < same ? 0 : 1;
  const a = lampA(t, 22),
    g = lampA(t, 7),
    ghost = pr(t, small - 0.2, small + 0.4);
  const hits = crossings(L(3) - 0.4, LE(3) + 1, TL, TL0);
  const f = flashAt(t, hits, 0.5);
  const v = shot === 0 ? fly(t, [[L(3) - 0.4, 1010, 520, 1.55], [same, 1010, 500, 1.62]]) : fly(t, [[same, 1000, 470, 1.6], [same + 1.0, 960, 640, 1.07], [LE(3) + 1, 960, 640, 1.1]]);
  const beats = [0, 1, 2, 3].map((k) => TL0 + k * BEAT);
  const strip = pr(t, same - 0.1, same + 0.4, back);
  const eur = popIn(t, lamp - 0.3, 0.45);
  return (
    <g>
      <Paint />
      <Church t={t} v={v}>
        <MidLine x={LP[0]} y1={560} y2={900} f={f} o={0.8} />
        {ghost > 0 && (
          <g opacity={ghost}>
            <Lamp t={t} px={LP[0]} py={LP[1]} L={LL} a={g} s={LS} ghost />
          </g>
        )}
        <Lamp t={t} px={LP[0]} py={LP[1]} L={LL} a={a} s={LS} dial={pr(t, keep - 0.2, keep + 0.3, back)} />
        {/* the paths of both swings, as glowing arcs */}
        {[22, 7].map((A, i) => {
          const r = LL - 150 * LS + 130 * LS,
            q = (A * Math.PI) / 180;
          return (
            <path
              key={A}
              d={`M${LP[0] - Math.sin(q) * r} ${LP[1] + Math.cos(q) * r}A${r} ${r} 0 0 0 ${LP[0] + Math.sin(q) * r} ${LP[1] + Math.cos(q) * r}`}
              fill="none"
              stroke={i ? '#9fd8ff' : '#ffd23a'}
              strokeWidth={12}
              strokeDasharray="2 22"
              strokeLinecap="round"
              opacity={(i ? ghost : 1) * 0.9}
            />
          );
        })}
        {eur > 0 && (
          <g>
            <ellipse cx={330} cy={1062} rx={170} ry={22} fill="#3a1a08" opacity={0.28} />
            <Kid t={t} id="eureka" x={330} y={1060 + (1 - eur) * 300} gh={840} mood={t > keep ? 'happy2' : 'shock'} lx={0.6} ly={-0.4} />
          </g>
        )}
      </Church>
      {/* two rows of heartbeats, one for each swing: the same count */}
      {strip > 0 && (
        <g transform={`translate(1270 930) scale(${strip * 0.82})`}>
          <rect x={-540} y={-150} width={1080} height={300} rx={40} fill="#3a1a08" opacity={0.2} transform="translate(8 12)" />
          <rect x={-540} y={-150} width={1080} height={300} rx={40} fill="#fffaf0" stroke="#c9963a" strokeWidth={6} />
          {[0, 1].map((row) => {
            const y = row ? 70 : -68,
              A = row ? 7 : 22;
            return (
              <g key={row}>
                <g transform={`translate(-440 ${y - 40})`} strokeLinecap="round">
                  <path d="M-40 0H40" stroke={INK} strokeWidth={6} />
                  <path d={`M${-Math.sin((A * 1.4 * Math.PI) / 180) * 80} ${Math.cos((A * 1.4 * Math.PI) / 180) * 80}A80 80 0 0 0 ${Math.sin((A * 1.4 * Math.PI) / 180) * 80} ${Math.cos((A * 1.4 * Math.PI) / 180) * 80}`} fill="none" stroke={row ? '#4aa8e0' : '#e0a020'} strokeWidth={8} strokeDasharray="2 12" />
                  <g transform={`rotate(${-swingA(t, A * 1.4, TL, TL0)})`}>
                    <path d="M0 0V80" stroke={INK} strokeWidth={4} />
                    <circle cy={80} r={14} fill={row ? '#bfe6ff' : 'url(#pGold)'} stroke={INK} strokeWidth={3} />
                  </g>
                </g>
                {beats.map((b, k) => (
                  <Heart key={k} x={-280 + k * 150} y={y} r={42 * popIn(t, b)} beat={beatAt(t, BEAT, TL0) * (t > b ? 1 : 0)} />
                ))}
                {t > beats[3] + 0.4 && (
                  <g transform={`translate(380 ${y}) scale(${popIn(t, beats[3] + 0.4)})`}>
                    <circle r={48} fill="url(#pGold)" stroke={INK} strokeWidth={4} />
                    <Txt x={0} y={22} s={64} c="#5a2c00">4</Txt>
                  </g>
                )}
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};


/* ---------- the hotel lobby and its brass pendulums ---------- */
const TP = 1.8, // the lobby pendulums' period
  TP0 = wd(4, 'back'), // a moment when they are at the right-hand end
  PL = 560,
  TOP = 250,
  FLOOR = 985;
const pA = (t: number, A: number) => swingA(t, A, TP, TP0);
const Lobby: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="lobby" v={v} d={1}>
      <Glow x={960} y={140} r={170 + 10 * sn(t, 1.3)} c="#fff1b0" o={0.6} />
      {children}
    </Place>
    <Motes t={t} n={30} c="#fff4cc" o={0.6} r={3.4} vx={6} vy={-8} />
  </g>
);
/** an arc that draws itself along the path of a pendulum bob, from angle a0 to a1 */
const Path: React.FC<{px: number; py: number; L: number; a0: number; a1: number; c: string; w?: number; off?: number}> = ({px, py, L, a0, a1, c, w = 14, off = 0}) => {
  if (Math.abs(a1 - a0) < 0.2) return null;
  const r = L + off,
    P = (a: number) => [px + Math.sin((a * Math.PI) / 180) * r, py + Math.cos((a * Math.PI) / 180) * r];
  const [x0, y0] = P(a0),
    [x1, y1] = P(a1);
  const d = `M${x0} ${y0}A${r} ${r} 0 0 ${a1 > a0 ? 0 : 1} ${x1} ${y1}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#fffaf0" strokeWidth={w + 8} opacity={0.8} />
      <path d={d} stroke={c} strokeWidth={w} />
    </g>
  );
};
const Dot: React.FC<{x: number; y: number; c: string; s?: number}> = ({x, y, c, s = 1}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={20} fill={c} stroke={INK} strokeWidth={4} />
      <circle cx={-6} cy={-6} r={6} fill="#fff" opacity={0.7} />
    </g>
  );

/* 4  A weight on a string is called a pendulum. Once across and back is one oscillation. And the time that takes is its time period. */
const S4: React.FC<T> = ({t}) => {
  const weight = wd(4, 'weight'),
    string = wd(4, 'string'),
    pend = wd(4, 'pendulum'),
    once = wd(4, 'Once'),
    osc = wd(4, 'oscillation'),
    and = wd(4, 'And', 2) - 0.2,
    period = wd(4, 'period');
  const shot = t < once - 0.3 ? 0 : t < and ? 1 : 2;
  const A = 16 * pr(t, pend - 0.1, once, eio),
    a = pA(t, A);
  const [bx, by] = bobAt(960, TOP, PL, a);
  const drop = pr(t, weight - 0.05, weight + 0.45, back),
    str = pr(t, string - 0.1, string + 0.4, eio);
  const v =
    shot === 0
      ? knock(fly(t, [[L(4) - 0.4, 820, 640, 1.3], [weight + 0.4, 900, 700, 1.5], [pend, 940, 560, 1.15], [once - 0.3, 960, 560, 1.2]]), t, weight + 0.4, 12)
      : shot === 1
        ? fly(t, [[once - 0.3, 960, 700, 1.85], [and, 960, 720, 1.95]])
        : fly(t, [[and, 1060, 600, 1.35], [LE(4) + 1, 1100, 590, 1.42]]);
  // the path: across (gold) in the first half, back (red, a little inside) in the second
  const half = once + TP / 2,
    full = once + TP;
  const across = t < once ? null : <Path px={960} py={TOP} L={PL} a0={-16} a1={t < half ? a : 16} c="#ffb800" />;
  const backP = t < half ? null : <Path px={960} py={TOP} L={PL} a0={16} a1={t < full ? a : -16} c="#e8392f" off={-34} />;
  return (
    <g>
      <Paint />
      <Lobby t={t} v={v}>
        <Stand x0={700} x1={1220} y={FLOOR} top={TOP} />
        <ellipse cx={bx} cy={FLOOR + 6} rx={60} ry={12} fill="#3a1a08" opacity={0.2} />
        {shot >= 1 && t < LE(4) + 0.5 && (
          <g opacity={1 - pr(t, and + 0.4, and + 1)}>
            {across}
            {backP}
            <Dot {...{x: bobAt(960, TOP, PL, -16)[0], y: bobAt(960, TOP, PL, -16)[1] + 80}} c="#ffb800" s={popIn(t, once - 0.2)} />
            <Dot {...{x: bobAt(960, TOP, PL, 16)[0], y: bobAt(960, TOP, PL, 16)[1] + 80}} c="#3c9be0" s={popIn(t, half - 0.2)} />
          </g>
        )}
        {t < string - 0.1 ? (
          <g transform={`translate(960 ${mix(-200, TOP + PL, drop)})`}>
            <circle r={46} fill="url(#pGold)" stroke={INK} strokeWidth={4} />
            <ellipse cx={-17} cy={-17} rx={11} ry={6} fill="#fff" opacity={0.85} transform="rotate(-35 -17 -17)" />
          </g>
        ) : (
          <g>
            <Bob t={t} px={960} py={TOP} L={PL} a={a} glow={str < 1 ? str : 1 - pr(t, pend + 0.6, pend + 1.2)} />
          </g>
        )}
        <ellipse cx={520} cy={FLOOR + 8} rx={110} ry={16} fill="#3a1a08" opacity={0.25} />
        {t > osc && t < and + 1.2 ? (
          <Kid t={t} id="cheer" x={520} y={FLOOR - Math.abs(Math.sin((t - osc) * 5)) * 40 * (1 - pr(t, osc + 0.6, and + 1.2))} gh={440} mood="laugh" a={sn(t, 0.7) * 3} />
        ) : (
          <Kid t={t} id="wonder" x={520} y={FLOOR} gh={440} mood={shot === 2 ? 'happy' : t > pend ? 'happy2' : t > weight + 0.3 ? 'shock' : 'calm'} lx={cl((bx - 520) / 300, -1, 1)} ly={-0.3} />
        )}
        <Poof t={t} a={weight + 0.4} x={960} y={TOP + PL + 40} r={110} n={10} c="#fff4d0" />
      </Lobby>
      {shot === 0 && <Card t={t} a={pend} b={once - 0.3} x={1460} y={330} s={70} fg="#7a1e2c">pendulum</Card>}
      {shot === 1 && <Card t={t} a={osc - 0.1} b={and} x={960} y={250} s={76} fg="#7a1e2c">1 oscillation</Card>}
      {shot === 2 && (
        <g>
          <Watch t={t} x={1500} y={520} r={150 * popIn(t, and + 0.2, 0.5)} T={TP} t0={TP0 - TP / 2} />
          <Card t={t} a={period - 0.3} x={1500} y={820} s={64} fg="#7a1e2c">time period</Card>
        </g>
      )}
    </g>
  );
};


/** the elephant on its own swing: same rope, same seat */
const ElephantSwing: React.FC<{t: number; px: number; py: number; L: number; a: number; on: number; jump: [number, number]; ear: number; mood?: any; wave?: number}> = ({
  t,
  px,
  py,
  L,
  a,
  on,
  jump,
  ear,
  mood = 'happy',
  wave = 0,
}) => {
  const s = 0.62,
    sw = 80,
    hands: [number, number][] = [[-64 * s, L - 212 * s], [70 * s, L - 216 * s]];
  const seated = on >= 1;
  return (
    <g>
      <g transform={`translate(${px} ${py}) rotate(${-a})`}>
        {[0, 1].map((i) => {
          const h = seated ? hands[i] : ([i ? sw * 0.3 : -sw * 0.3, L * 0.55] as [number, number]);
          return i === 0 ? (
            <g key={i}>
              <Rope x1={-7} y1={0} x2={h[0]} y2={h[1]} w={6} />
              <Rope x1={h[0]} y1={h[1]} x2={-sw} y2={L} w={6} />
            </g>
          ) : null;
        })}
        <g transform={`translate(0 ${L})`}>
          <path d={`M${-sw - 10} -4Q0 4 ${sw + 10} -4L${sw + 4} 16Q0 22 ${-sw - 4} 16Z`} fill="url(#pWood)" stroke={INK} strokeWidth={3} />
        </g>
        {seated && (
          <g transform={`translate(0 ${L - 4})`}>
            <Elephant t={t} s={s} ear={ear} mood={mood} wave={wave} />
          </g>
        )}
        {[1].map((i) => {
          const h = seated ? hands[i] : ([sw * 0.3, L * 0.55] as [number, number]);
          return (
            <g key={i}>
              <Rope x1={7} y1={0} x2={h[0]} y2={h[1]} w={6} />
              <Rope x1={h[0]} y1={h[1]} x2={sw} y2={L} w={6} />
            </g>
          );
        })}
      </g>
      {!seated && on > 0 && (
        <g transform={`translate(${jump[0]} ${jump[1]}) rotate(${(1 - on) * 30})`}>
          <Elephant t={t} s={s} ear={1} mood="wow" />
        </g>
      )}
    </g>
  );
};

/* 5  So let us try to cheat it. A heavier weight? No change. An elephant? Still no change. The string does not care who is sitting on it. */
const S5: React.FC<T> = ({t}) => {
  const heavy = wd(5, 'heavier'),
    no1 = wd(5, 'No'),
    ele = wd(5, 'elephant'),
    still = wd(5, 'Still'),
    str = wd(5, 'string') - 0.3;
  const shot = t < heavy - 0.3 ? 0 : t < ele - 0.4 ? 1 : t < str ? 2 : 3;
  const X = [700, 980, 1260],
    land = ele + 0.25,
    bend = pr(t, land, land + 0.15, eo) * (16 + Math.sin((t - land) * 22) * 10 * Math.exp(-(t - land) * 4) * (t > land ? 1 : 0));
  const top = (x: number) => TOP + bend * Math.sin(cl((x - 430) / 1100) * Math.PI);
  const a = pA(t, 13);
  const ironY = t < heavy ? -1 : pr(t, heavy, heavy + 0.3, ei);
  const clank = heavy + 0.3;
  // the elephant's jump: from the right, in an arc, onto the seat
  const [sx, sy] = bobAt(X[2], top(X[2]), PL, a),
    q = pr(t, ele - 0.35, land, lin),
    jx = mix(1900, sx, q),
    jy = mix(700, sy - 4, q) - Math.sin(q * Math.PI) * 320;
  const hits = crossings(L(5), LE(5) + 1, TP, TP0);
  const f = flashAt(t, hits, 0.45);
  const v =
    shot === 0
      ? fly(t, [[L(5) - 0.4, 420, 640, 1.9], [heavy - 0.3, 520, 600, 1.75]])
      : shot === 1
        ? knock(fly(t, [[heavy - 0.3, 820, 520, 1.4], [ele - 0.4, 860, 540, 1.45]]), t, clank, 16)
        : shot === 2
          ? knock(fly(t, [[ele - 0.4, 1060, 560, 1.32], [str, 1080, 570, 1.38]]), t, land, 24)
          : fly(t, [[str, 980, 560, 1.2], [LE(5) + 1, 960, 540, 1.06]]);
  const watchO = (k: number) => (k === 0 ? popIn(t, no1 - 0.5) : k === 1 ? popIn(t, no1 - 0.3) : popIn(t, still - 0.1));
  return (
    <g>
      <Paint />
      <Lobby t={t} v={v}>
        <Stand x0={430} x1={1530} y={FLOOR} top={TOP} bend={bend} />
        {shot === 3 && X.map((x) => <MidLine key={x} x={x} y1={TOP + PL - 120} y2={TOP + PL + 140} f={f} />)}
        {X.map((x, i) => (
          <ellipse key={x} cx={bobAt(x, TOP, PL, a)[0]} cy={FLOOR + 6} rx={i === 2 ? 110 : 50} ry={12} fill="#3a1a08" opacity={0.2} />
        ))}
        <Bob t={t} px={X[0]} py={top(X[0])} L={PL} a={a} kind="pearl" r={40} />
        {ironY >= 0 ? (
          ironY < 1 ? (
            <g>
              <Bob t={t} px={X[1]} py={top(X[1])} L={PL - 150} a={a} kind="gold" r={0.01} />
              <g transform={`translate(${bobAt(X[1], top(X[1]), PL, a)[0]} ${mix(-200, bobAt(X[1], top(X[1]), PL, a)[1], ironY)})`}>
                <circle r={58} fill="url(#pIron)" stroke={INK} strokeWidth={4} />
              </g>
            </g>
          ) : (
            <Bob t={t} px={X[1]} py={top(X[1])} L={PL} a={a + (t < clank + 0.6 ? Math.sin((t - clank) * 30) * 3 * (1 - (t - clank) / 0.6) : 0)} kind="iron" r={58} />
          )
        ) : (
          <Bob t={t} px={X[1]} py={top(X[1])} L={PL - 150} a={a} kind="gold" r={0.01} />
        )}
        <Poof t={t} a={clank} x={bobAt(X[1], TOP, PL, a)[0]} y={TOP + PL + 30} r={120} n={10} c="#e8eef4" />
        <ElephantSwing t={t} px={X[2]} py={top(X[2])} L={PL} a={a} on={t < ele - 0.35 ? 0 : t < land ? q : 1} jump={[jx, jy]} ear={swingV(t, TP, TP0) * 0.8} mood={shot === 3 ? (t > LE(5) - 0.8 ? 'wink' : 'happy') : 'happy'} wave={shot === 3 ? pr(t, str + 0.5, str + 1, eio) : 0} />
        <PetalPuff t={t} a={land} x={sx} y={sy} r={170} n={16} />
        <ellipse cx={260} cy={FLOOR + 8} rx={110} ry={16} fill="#3a1a08" opacity={0.25} />
        {shot === 3 ? (
          <Kid t={t} id="cheer" x={240} y={FLOOR - Math.abs(Math.sin((t - str) * 5)) * 40} gh={440} mood="laugh" a={sn(t, 0.7) * 3} />
        ) : (
          <Kid t={t} id="wonder" x={260} y={FLOOR} gh={440} mood={shot === 0 ? 'sly' : t > land ? 'shock' : 'sly'} lx={shot === 0 ? 0.8 : 1} ly={-0.2} />
        )}
      </Lobby>
      {X.map((x, i) => {
        const o = watchO(i);
        return o > 0 && shot >= 1 && shot <= 2 ? <Watch key={x} t={t} x={proj(v, x, TOP)[0]} y={150} r={70 * o} T={TP} t0={TP0 - TP / 2} /> : null;
      })}
      {shot >= 1 && shot <= 2 && <Card t={t} a={no1} x={(proj(v, X[0], TOP)[0] + proj(v, X[1], TOP)[0]) / 2} y={150} s={64} fg="#1f7a3a">=</Card>}
      {shot === 2 && <Card t={t} a={still + 0.2} x={(proj(v, X[1], TOP)[0] + proj(v, X[2], TOP)[0]) / 2} y={150} s={64} fg="#1f7a3a">=</Card>}
      {shot === 0 && <Pop t={t} a={wd(5, 'cheat')} b={heavy - 0.3} x={760} y={260} s={96} c="#ffd23a" edge="#7a1e2c" r={-5}>cheat?</Pop>}
      {shot === 3 && <Card t={t} a={str + 0.4} x={960} y={150} s={60} fg="#7a1e2c">same time for all three</Card>}
    </g>
  );
};

/* 6  There is only one thing it cares about. Make the string longer, and the swing gets slower. Make it shorter, and it gets quicker. Length is the boss. */
const S6len = (t: number) => {
  const longer = wd(6, 'longer'),
    shorter = wd(6, 'shorter');
  return t < shorter - 0.2 ? mix(PL, 700, pr(t, longer - 0.2, longer + 0.6, eio)) : mix(700, 230, pr(t, shorter - 0.2, shorter + 0.5, eio));
};
/** the angle of a pendulum whose length changes: the phase adds up period by period */
const S6a = (t: number) => {
  const t1 = L(6) - 0.4;
  let ph = ((t1 - TP0) / TP) * Math.PI * 2;
  const dt = 1 / 60;
  for (let u = t1; u < t; u += dt) ph += ((Math.PI * 2) / (TP * Math.sqrt(S6len(u) / PL))) * Math.min(dt, t - u);
  const A = mix(14, 24, pr(S6len(t), PL, 230, lin));
  return A * Math.cos(ph);
};
const S6: React.FC<T> = ({t}) => {
  const one = wd(6, 'one'),
    longer = wd(6, 'longer'),
    sky = wd(6, 'and') + 0.15,
    make2 = wd(6, 'Make', 2) - 0.25,
    shorter = wd(6, 'shorter'),
    boss = wd(6, 'Length') - 0.3;
  const shot = t < longer - 0.5 ? 0 : t < sky ? 1 : t < make2 ? 2 : t < boss ? 3 : 4;
  const len = S6len(t),
    a = S6a(t),
    per = TP * Math.sqrt(len / PL),
    [bx, by] = bobAt(960, TOP, len, a);
  // the crank turns while the string changes length
  const crank = (len - PL) * 1.4;
  const FX = 1568;
  const v =
    shot === 0
      ? fly(t, [[L(6) - 0.4, 960, 560, 1.12], [longer - 0.5, 1080, 560, 1.18]])
      : shot === 1
        ? fly(t, [[longer - 0.5, 1150, 620, 1.3], [sky, 1050, 700, 1.15]])
        : shot === 2
          ? fly(t, [[sky, 960, 380, 1.25], [make2, 960, 520, 1.12]])
          : shot === 3
            ? fly(t, [[make2, 1040, 660, 1.2], [shorter + 0.4, 1000, 520, 1.35], [boss, 1000, 470, 1.45]])
            : fly(t, [[boss, 960, 470, 1.45], [LE(6) + 1, 960, 540, 1.12]]);
  const gauge = (
    <Gauge t={t} x={shot === 2 ? 1380 : 330} y={shot === 2 ? 870 : 900} len={len / 700} time={per / (TP * Math.sqrt(700 / PL))} o={shot === 0 ? 0 : popIn(t, longer - 0.3) * 0.82} />
  );
  if (shot === 2) {
    // up in the sky: a swing on an enormous rope, slow and stately
    const sa = swingA(t, 9, 6.4, longer + 2.1);
    const sv = fly(t, [[sky, 960, 300, 1.3], [make2, 960, 560, 1.06]]);
    return (
      <g>
        <Paint />
        <Place id="skyhigh" v={sv} d={0.5} />
        <Rays x={500} y={-120} n={10} c="#fff6d0" o={0.18} a={t * 2} />
        <Layer v={sv}>
          <Swing t={t} px={960} py={-1900} L={2520} a={sa} pose={swingV(t, 6.4, longer + 2.1) > 0 ? 'out' : 'back'} mood="happy" lx={0.6} ly={0.4} k={1.6} />
        </Layer>
        <Layer v={sv} d={1.3}>
          <Petals t={t} n={10} s={1.3} />
        </Layer>
        {gauge}
      </g>
    );
  }
  return (
    <g>
      <Paint />
      <Lobby t={t} v={v}>
        <Stand x0={700} x1={1220} y={FLOOR} top={TOP} />
        <ellipse cx={bx} cy={FLOOR + 6} rx={50} ry={12} fill="#3a1a08" opacity={0.2} />
        {/* the drum at the top that winds the string, and the crank that turns it */}
        <g transform={`translate(960 ${TOP - 4})`}>
          <rect x={-40} y={-26} width={80} height={44} rx={10} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
          {[-24, -8, 8, 24].map((x) => (
            <path key={x} d={`M${x} -22V14`} stroke="#fff2d0" strokeWidth={4} transform={`translate(${((crank * 0.2) % 16) - 8} 0)`} />
          ))}
        </g>
        <path d={`M1000 ${TOP - 4}H1220`} stroke={INK} strokeWidth={8} />
        <path d={`M1220 ${TOP - 4}L1330 645`} stroke={INK} strokeWidth={8} />
        <path d={`M1220 ${TOP - 4}L1330 645`} stroke="#ffe08a" strokeWidth={3} strokeDasharray="6 8" strokeDashoffset={crank} />
        <Crank x={1330} y={645} a={crank} />
        <ellipse cx={FX} cy={FLOOR + 8} rx={120} ry={16} fill="#3a1a08" opacity={0.25} />
        <Kid t={t} id="pushing" x={FX + Math.sin(crank / 40) * 6} y={FLOOR} gh={440} flip mood={shot === 1 || shot === 3 ? 'happy2' : 'happy'} lx={0.9} />
        <Bob t={t} px={960} py={TOP} L={len} a={a} glow={shot === 0 ? pr(t, one - 0.2, one + 0.3) : shot === 4 ? 0.7 : 0} />
        {shot === 3 && t > shorter + 0.4 && (
          <g transform={`translate(960 ${TOP}) rotate(${-a}) translate(0 ${len - 70})`}>
            <Sparrow t={t} x={0} y={0} s={0.9} flap={1} mood="wow" />
          </g>
        )}
        {shot === 4 && <Crown x={960} y={TOP - 70} s={1.1 * popIn(t, boss + 0.25)} a={sn(t, 1.2) * 6} />}
        {shot === 4 && (
          <g>
            <ellipse cx={420} cy={FLOOR + 8} rx={110} ry={16} fill="#3a1a08" opacity={0.25} />
            <Kid t={t} id="cheer" x={420} y={FLOOR - Math.abs(Math.sin((t - boss) * 5)) * 40} gh={440} mood="laugh" a={sn(t, 0.7) * 3} />
          </g>
        )}
      </Lobby>
        {shot === 0 && (
          <g>
            {['pearl', 'iron', 'ele'].map((k, i) => {
              const x = 520 + i * 150,
                y = 150,
                o = popIn(t, L(6) + 0.1 + i * 0.12);
              return o > 0 ? (
                <g key={k} transform={`translate(${x} ${y}) scale(${o})`}>
                  <circle r={52} fill="#fffaf0" stroke="#c9963a" strokeWidth={5} />
                  {k === 'ele' ? (
                    <g transform="translate(-6 36) scale(.28)">
                      <Elephant t={t} />
                    </g>
                  ) : (
                    <circle r={30} fill={k === 'iron' ? 'url(#pIron)' : 'url(#pPearl)'} stroke={INK} strokeWidth={3} />
                  )}
                  <Cross t={t} a={one - 0.3 + i * 0.1} x={30} y={30} s={24} />
                </g>
              ) : null;
            })}
          </g>
        )}
      {shot === 4 && <Pop t={t} a={boss + 0.2} x={720} y={300} s={130} c="#ffd23a" edge="#7a1e2c">LENGTH</Pop>}
      {shot !== 4 && gauge}
    </g>
  );
};


/* ---------- the royal courtyard ---------- */
const COURT_Y = 1000; // the top of the stone plinth in front
const Court: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="courtyard" v={v} d={1}>
      <Shimmer t={t} y0={810} y1={1000} x0={500} x1={1780} n={40} c="#e8f8ff" o={0.45} />
      {children}
    </Place>
    <Motes t={t} n={22} c="#fff0c8" o={0.5} r={3} />
  </g>
);

/* 7  Now, something that takes the same time, every time, is very useful. People had been telling the time with shadows, sand, candles, and a bowl with a tiny hole that sank every twenty-four minutes. */
const S7: React.FC<T> = ({t}) => {
  const same = wd(7, 'same'),
    people = wd(7, 'People') - 0.3,
    shadows = wd(7, 'shadows'),
    sand = wd(7, 'sand') - 0.35,
    candles = wd(7, 'candles'),
    bowl = wd(7, 'bowl') - 0.35,
    sank = wd(7, 'sank'),
    tw = wd(7, 'twenty-four');
  const gong = sank + 0.5;
  const shot = t < people ? 0 : t < sand ? 1 : t < bowl ? 2 : t < gong - 0.15 ? 3 : 4;
  const a = pA(t, 13);
  const v =
    shot === 0
      ? fly(t, [[L(7) - 0.4, 1320, 600, 1.25], [people, 1380, 620, 1.35]])
      : shot === 1
        ? fly(t, [[people, 520, 760, 1.7], [shadows, 420, 800, 1.9], [sand, 440, 790, 1.95]])
        : shot === 2
          ? fly(t, [[sand, 700, 780, 1.85], [candles - 0.2, 860, 780, 1.85], [bowl, 960, 780, 1.85]])
          : shot === 3
            ? fly(t, [[bowl, 1150, 760, 2.3], [gong - 0.15, 1150, 790, 2.4]])
            : knock(fly(t, [[gong - 0.15, 600, 660, 1.45], [LE(7) + 1, 560, 650, 1.42]]), t, gong, 14);
  // stamps: one identical ring for every swing
  const stamps = [0, 1, 2, 3].map((k) => same - 0.2 + k * TP * 0.5);
  const sh = t < shadows - 0.2 ? -40 : mix(-40, 75, pr(t, shadows - 0.2, sand + 1.2, eio));
  const flip = pr(t, wd(7, 'sand') - 0.1, wd(7, 'sand') + 0.45, back);
  const run = pr(t, wd(7, 'sand') + 0.4, LE(7), lin);
  const burnt = pr(t, candles - 0.3, LE(7) + 1, lin);
  const fill = pr(t, bowl + 0.4, sank, (x) => x),
    sink = pr(t, sank - 0.05, sank + 0.5, ei);
  return (
    <g>
      <Paint />
      <Court t={t} v={v}>
        <Bowl t={t} x={1150} y={850} fill={fill} sink={sink} s={0.9} />
        {t > sank && t < sank + 1.8 &&
          [0, 1, 2, 3, 4].map((i) => {
            const q = (t - sank - i * 0.12) / 1.2;
            return q > 0 && q < 1 ? <circle key={i} cx={1150 + Math.sin(i * 2.3) * 40} cy={900 - q * 90} r={8 + i * 2} fill="none" stroke="#e8f8ff" strokeWidth={3} opacity={1 - q} /> : null;
          })}
        {/* gong waves */}
        {t > gong &&
          [0, 1, 2].map((i) => {
            const q = (t - gong - i * 0.25) / 1.4;
            return q > 0 && q < 1 ? <circle key={i} cx={40} cy={690} r={90 + q * 600} fill="none" stroke="#ffe08a" strokeWidth={14 * (1 - q)} opacity={1 - q} /> : null;
          })}
        <Plinth x0={140} x1={1860} y={COURT_Y} />
        <Sundial x={420} y={COURT_Y - 8} sh={sh} />
        <Sandglass t={t} x={760} y={COURT_Y - 8} flip={flip} q={run} />
        <Candle t={t} x={1000} y={COURT_Y - 8} burnt={burnt} s={0.95} />
        <Stand x0={1460} x1={1780} y={COURT_Y - 8} top={COURT_Y - 8 - 520} />
        <Bob t={t} px={1620} py={COURT_Y - 8 - 520} L={460} a={swingA(t, 13, TP * Math.sqrt(460 / PL), TP0)} />
      </Court>
      {shot === 0 &&
        stamps.map((s0, k) => {
          const o = popIn(t, s0);
          return o > 0 ? <Watch key={k} t={t} x={520 + k * 240} y={250} r={80 * o} T={TP} t0={s0 - TP / 2} tilt={(k - 1.5) * 4} /> : null;
        })}
      {shot === 0 && t > stamps[1] && stamps.slice(1).map((s0, k) => <Card key={k} t={t} a={s0 + 0.1} x={640 + k * 240} y={250} s={40} fg="#1f7a3a">=</Card>)}
      {shot === 3 && <Card t={t} a={wd(7, 'tiny')} b={gong - 0.15} x={1500} y={300} s={56} fg="#7a1e2c">tiny hole</Card>}
      {shot === 4 && <Pop t={t} a={tw - 0.1} x={1100} y={300} s={120} c="#ffd23a" edge="#7a1e2c" r={-3}>24 min</Pop>}
    </g>
  );
};

/* ---------- the clockmaker's workshop ---------- */
const Shop: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="workshop" v={v} d={1}>
      <Rays x={140} y={120} n={8} c="#fff1c0" o={0.16} a={20 + sn(t, 9) * 2} w={0.4} />
      {children}
    </Place>
    <Motes t={t} n={40} c="#fff0c0" o={0.7} r={3.4} vx={10} vy={-5} />
  </g>
);
const TC = TP; // the 1656 clock's pendulum keeps the lobby's beat
const ca = (t: number, A: number) => swingA(t, A, TC, TP0);

/* 8  Then, in sixteen fifty-six, Christiaan Huygens put a pendulum inside a clock. It was wrong by only about ten seconds a day. That was a triumph. */
const S8: React.FC<T> = ({t}) => {
  const year = wd(8, 'sixteen'),
    huy = wd(8, 'Huygens'),
    pend = wd(8, 'pendulum'),
    clock = wd(8, 'clock'),
    it = wd(8, 'It') + 0.1,
    ten = wd(8, 'ten'),
    that = wd(8, 'That') - 0.25;
  const shot = t < pend - 0.5 ? 0 : t < it ? 1 : t < that ? 2 : 3;
  const live = t > clock;
  const A = live ? 10 : 0,
    a = ca(t, A);
  const mins = live ? Math.floor((t - clock) / (TC / 2)) * 0.25 : 0;
  const v =
    shot === 0
      ? fly(t, [[L(8) - 0.4, 420, 520, 1.5], [huy, 820, 640, 1.3], [pend - 0.5, 980, 640, 1.25]])
      : shot === 1
        ? fly(t, [[pend - 0.5, 1180, 600, 1.45], [clock, 1180, 560, 1.55], [it, 1180, 540, 1.6]])
        : fly(t, [[that, 1180, 520, 1.6], [that + 1.2, 1000, 560, 1.15], [LE(8) + 1, 980, 560, 1.12]]);
  if (shot === 2) {
    // inside the clock: the escape wheel turns one tooth per swing
    const iv = fly(t, [[it, 960, 540, 1.6], [it + 0.6, 960, 540, 1.1], [that, 980, 560, 1.15]]);
    const step = Math.floor((t - clock) / (TC / 2)),
      frac = pr(((t - clock) % (TC / 2)) / (TC / 2), 0, 0.15, back);
    const turn = (step + frac) * 12;
    return (
      <g>
        <Paint />
        <Place id="gears" v={iv} d={0.6} />
        <Layer v={iv}>
          <Gear x={760} y={560} r={190} a={turn} n={24} />
          <Gear x={1060} y={380} r={120} a={-turn * 1.6 + 7} n={16} />
          <Gear x={1150} y={720} r={150} a={-turn * 1.3} n={20} />
          <Anchor x={760} y={300} r={140} a={ca(t, 10) * 1.4} />
          <Watch t={t} x={1460} y={400} r={130 * popIn(t, ten - 0.4)} T={60} t0={0} />
        </Layer>
        <Motes t={t} n={30} c="#fff0c0" o={0.6} r={3} />
        <Card t={t} a={ten - 0.1} x={1460} y={640} s={60} fg="#7a1e2c">±10 s a day</Card>
      </g>
    );
  }
  const lower = pr(t, pend - 0.1, clock - 0.05, eio);
  return (
    <g>
      <Paint />
      <Shop t={t} v={v}>
        <Clock t={t} x={1180} y={940} s={0.62} a={a} time={mins + 10 * 60 + 8} pend={shot === 0 ? 0 : lower > 0 ? 1 : 0} drop={lower} face={shot === 3 ? popIn(t, that + 0.6) : 0} door={0.8} />
        <Poof t={t} a={clock} x={1180} y={940 - 300} r={140} n={12} c="#fff4d0" />
      </Shop>
      {shot === 0 && <Pop t={t} a={year} x={700} y={260} s={130} c="#ffd23a" edge="#7a1e2c" r={-4}>1656</Pop>}
      {shot === 0 && <Card t={t} a={huy - 0.1} x={1300} y={930} s={60} fg="#1d3f8a">CHRISTIAAN HUYGENS</Card>}
      {shot === 3 && <Confetti t={t} a={that + 0.4} x={1180} y={420} n={80} v={1400} life={3} />}
    </g>
  );
};


const fmt = (n: number) => Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/** a sleek lab screen with a number on it */
const Screen: React.FC<{t: number; x: number; y: number; value: string; label: string; o: number; c?: string}> = ({t, x, y, value, label, o, c = '#1b6fae'}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 3.2) * 4}) scale(${o})`}>
      <rect x={-330} y={-100} width={660} height={200} rx={34} fill="#0d2c4a" opacity={0.2} transform="translate(8 10)" />
      <rect x={-330} y={-100} width={660} height={200} rx={34} fill="#ffffff" stroke="#9fd8ff" strokeWidth={6} />
      <text x={0} y={-36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#5a8cb0">
        {label}
      </text>
      <text x={0} y={52} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={Math.min(84, 960 / Math.max(1, value.length))} fill={c}>
        {value}
      </text>
    </g>
  );

/* 9  Today's best clocks count the trembling of atoms, and lose one second in millions of years. But the idea has not changed. Find something that repeats, and count it. */
const S9: React.FC<T> = ({t}) => {
  const trem = wd(9, 'trembling'),
    lose = wd(9, 'lose') - 0.2,
    second = wd(9, 'second'),
    mil = wd(9, 'millions'),
    but = wd(9, 'But') - 0.3,
    find = wd(9, 'Find'),
    rep = wd(9, 'repeats'),
    count = wd(9, 'count', 2);
  const shot = t < lose ? 0 : t < but ? 1 : 2;
  if (shot < 2) {
    const v =
      shot === 0
        ? fly(t, [[L(9) - 0.4, 960, 440, 2.6], [L(9) + 0.8, 960, 470, 1.3], [lose, 960, 480, 1.2]])
        : fly(t, [[lose, 960, 480, 1.2], [but, 960, 440, 1.5]]);
    const [ax, ay] = proj(v, 960, 440);
    return (
      <g>
        <Paint />
        <Place id="atomlab" v={v} d={1} />
        <Atom t={t} x={ax} y={ay} r={140 * v.z * 0.9} shake={pr(t, trem - 0.2, trem + 0.3)} />
        <Motes t={t} n={26} c="#dff4ff" o={0.6} r={3} />
        <Screen t={t} x={1480} y={880} label="caesium atom ticks" value={fmt(Math.max(0, t - (trem - 0.2)) * 9192631770)} o={popIn(t, trem - 0.2) * 0.85} />
        {shot === 1 && (
          <g>
            <Pop t={t} a={second - 0.1} x={470} y={300} s={120} c="#ff5a6a" edge="#5a0d1a" r={-4}>1 second</Pop>
            <Screen t={t} x={440} y={880} label="years" value={fmt(pr(t, mil - 0.3, but, lin) * 3000000)} o={popIn(t, mil - 0.4) * 0.85} c="#c21f45" />
          </g>
        )}
      </g>
    );
  }
  // a ring of things that repeat, each one counted
  const v = fly(t, [[but, 960, 540, 1.25], [find, 960, 540, 1.08], [LE(9) + 1, 960, 540, 1.04]]);
  const items: {k: string; per: number}[] = [
    {k: 'swing', per: TS / 2},
    {k: 'heart', per: BEAT},
    {k: 'moon', per: 3},
    {k: 'wave', per: 1.6},
    {k: 'atom', per: 0.25},
    {k: 'lamp', per: TL / 2},
  ];
  return (
    <g>
      <Paint />
      <Place id="skyhigh" v={v} d={0.5} />
      <Rays x={960} y={540} n={16} c="#fff6d0" o={0.15} a={t * 4} />
      <Layer v={v}>
        <Watch t={t} x={960} y={560} r={150 * popIn(t, but + 0.2, 0.5)} T={TS} t0={T0} />
        {items.map((it, i) => {
          const g = (i / 6) * Math.PI * 2 - Math.PI / 2 + t * 0.05,
            x = 960 + Math.cos(g) * 600,
            y = 540 + Math.sin(g) * 340,
            o = popIn(t, but + 0.3 + i * 0.18, 0.4),
            n = Math.max(0, Math.floor((t - (find - 0.4)) / it.per) + 1),
            hit = beatAt(t, it.per, find - 0.4),
            q = (((t / it.per) % 1) + 1) % 1;
          if (o <= 0) return null;
          return (
            <g key={it.k} transform={`translate(${x} ${y}) scale(${o})`}>
              <circle r={112} fill="#fffaf0" stroke="#c9963a" strokeWidth={6} />
              {it.k === 'swing' && (
                <g transform={`rotate(${-swingA(t, 30)})`}>
                  <path d="M0 -80V40" stroke={INK} strokeWidth={6} />
                  <rect x={-30} y={36} width={60} height={14} rx={6} fill="url(#pWood)" stroke={INK} strokeWidth={3} />
                </g>
              )}
              {it.k === 'heart' && <Heart x={0} y={0} r={58} beat={beatAt(t, BEAT, TL0)} />}
              {it.k === 'moon' && (
                <g>
                  <circle r={60} fill="#fff3c4" stroke={INK} strokeWidth={4} />
                  <ellipse cx={Math.cos(q * Math.PI * 2) * 60} rx={Math.abs(Math.sin(q * Math.PI)) * 60 + 2} ry={60} fill="#2a3a6e" opacity={0.85} />
                </g>
              )}
              {it.k === 'wave' && (
                <path
                  d={[...Array(25)].map((_, j) => `${j ? 'L' : 'M'}${-80 + j * (160 / 24)} ${Math.sin(j * 0.6 - t * 4) * 26}`).join('')}
                  stroke="#2f8fd6"
                  strokeWidth={12}
                  fill="none"
                  strokeLinecap="round"
                />
              )}
              {it.k === 'atom' && <Atom t={t} x={0} y={0} r={62} />}
              {it.k === 'lamp' && (
                <g transform="translate(0 -60) scale(.42)">
                  <Lamp t={t} px={0} py={-60} L={260} a={lampA(t, 20)} s={0.9} />
                </g>
              )}
              <g transform={`translate(86 -80) scale(${1 + hit * 0.25})`}>
                <circle r={36} fill="url(#pGold)" stroke={INK} strokeWidth={4} />
                <Txt x={0} y={14} s={n > 99 ? 24 : 36} c="#5a2c00">
                  {t < find - 0.4 ? '0' : String(Math.min(n, 999))}
                </Txt>
              </g>
            </g>
          );
        })}
      </Layer>
      <Card t={t} a={rep - 0.1} x={960} y={985} s={58} fg="#7a1e2c">repeat · count</Card>
      <Petals t={t} n={10} o={0.7} />
    </g>
  );
};

/* ---------- the giant clock ---------- */
/** the whole garden seen as the pendulum window of a clock; s = how far the camera has pulled back */
const PULL = 0.29;
const Blossom: React.FC<{x: number; y: number; r: number; a?: number; c?: string}> = ({x, y, r, a = 0, c = '#ffb3c8'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 40})`} stroke="#c9577a" strokeWidth={3}>
    {[0, 72, 144, 216, 288].map((g) => (
      <path key={g} d="M0 0C-16 -18 -14 -40 0 -44C14 -40 16 -18 0 0Z" fill={c} transform={`rotate(${g})`} />
    ))}
    <circle r={8} fill="#ffd23a" stroke="#c98a1a" />
  </g>
);
const GiantClock: React.FC<{t: number; s: number; hand: number; children: any; glow: number}> = ({t, s, hand, children, glow}) => {
  const k = cl((1 - s) / (1 - PULL)),
    Y = mix(540, -230, k), // the local point that sits at the middle of the screen
    X = mix(960, 1160, k);
  return (
    <g transform={`translate(960 540) scale(${s}) translate(${-X} ${-Y})`}>
      {/* the case: carved wood with blossom on it, round the window that is the screen itself */}
      <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
        <rect x={-260} y={-1520} width={2440} height={2880} fill="url(#pWoodH)" />
        <path d="M-320 1360H2240V1500H-320Z" fill="url(#pWood)" />
        <path d="M-300 -1520H2220L1900 -1760H20Z" fill="url(#pWood)" />
        <path d="M860 -1760Q960 -1960 1060 -1760Z" fill="url(#pBrass)" />
        {[-200, 2120].map((x) => (
          <g key={x}>
            <rect x={x - 40} y={-1400} width={80} height={2700} rx={30} fill="url(#pBrassH)" />
          </g>
        ))}
      </g>
      {/* the dial: the palace is its face */}
      <g>
        <circle cx={960} cy={-760} r={700} fill="url(#pBrass)" stroke={INK} strokeWidth={12} />
        <clipPath id="dialClip">
          <circle cx={960} cy={-760} r={630} />
        </clipPath>
        <g clipPath="url(#dialClip)">
          <circle cx={960} cy={-760} r={630} fill="#fffaf0" />
          <g transform="translate(-560 -1500) scale(1.25)">
            <image href={staticFile('art/park.jpg')} x={-96} y={-54} width={2112} height={1188} opacity={0.85} preserveAspectRatio="none" />
          </g>
          <circle cx={960} cy={-760} r={630} fill="#fff6dc" opacity={0.35} />
        </g>
        <circle cx={960} cy={-760} r={630} fill="none" stroke="#c9963a" strokeWidth={14} />
        {[...Array(60)].map((_, i) => (
          <path key={i} d={`M960 ${-760 - 600}v${i % 5 ? 30 : 70}`} stroke={INK} strokeWidth={i % 5 ? 8 : 20} transform={`rotate(${i * 6} 960 -760)`} />
        ))}
        {glow > 0 && <Glow x={960} y={-760} r={900} c="#fff1a0" o={glow * 0.5} />}
        <path d="M960 -760V-1300" stroke={INK} strokeWidth={34} strokeLinecap="round" transform={`rotate(${hand * 6} 960 -760)`} />
        <path d="M960 -760V-1300" stroke="#c21f45" strokeWidth={16} strokeLinecap="round" transform={`rotate(${hand * 6} 960 -760)`} />
        <path d="M960 -760V-1120" stroke={INK} strokeWidth={50} strokeLinecap="round" transform="rotate(300 960 -760)" />
        <path d="M960 -760V-1120" stroke="url(#pBrass)" strokeWidth={30} strokeLinecap="round" transform="rotate(300 960 -760)" />
        <circle cx={960} cy={-760} r={50} fill="url(#pGold)" stroke={INK} strokeWidth={10} />
      </g>
      {/* blossom growing over the case: the tree */}
      {[...Array(30)].map((_, i) => {
        const left = i < 15,
          x = left ? -280 + rnd(i) * 420 : 1780 + rnd(i) * 420,
          y = -1700 + rnd(i * 3) * 1500,
          r = 60 + rnd(i * 5) * 70;
        return (
          <g key={i}>
            <ellipse cx={x + 40} cy={y + 50} rx={r * 0.9} ry={r * 0.4} fill="#6fae3c" stroke="#3e6a1c" strokeWidth={5} transform={`rotate(${rnd(i * 7) * 180} ${x + 40} ${y + 50})`} />
            <Blossom x={x + sn(t, 4 + rnd(i), rnd(i)) * 8} y={y} r={r} a={rnd(i * 9) * 70 + t * 4 * (rnd(i) - 0.5)} c={i % 3 ? '#ffc2d4' : '#ff8fb0'} />
          </g>
        );
      })}
      {/* carved gold trim */}
      {[[-150, -1450], [2070, -1450], [-150, 1250], [2070, 1250]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={60} fill="url(#pGold)" stroke={INK} strokeWidth={10} />
      ))}
      {/* the window: the garden itself */}
      <clipPath id="winClip">
        <rect x={0} y={0} width={1920} height={1080} />
      </clipPath>
      <g clipPath="url(#winClip)">{children}</g>
      <rect x={0} y={0} width={1920} height={1080} fill="none" stroke={INK} strokeWidth={24} />
      <rect x={-12} y={-12} width={1944} height={1104} fill="none" stroke="url(#pBrassH)" strokeWidth={14} />
    </g>
  );
};

/* 10  So go as high as you like. You cannot cheat a swing. All this time, you have been sitting on a clock. Tick. And tock. */
const S10: React.FC<T> = ({t}) => {
  const high = wd(10, 'high'),
    you = wd(10, 'You') - 0.2,
    all = wd(10, 'All') - 0.2,
    clock = wd(10, 'clock'),
    tick = wd(10, 'Tick'),
    tock = wd(10, 'tock');
  const shot = t < you ? 0 : t < all ? 1 : 2;
  const AG = mix(BIG, 40, pr(t, L(10) - 0.3, high, eio)),
    aG = swingA(t, AG),
    aF = swingA(t, SMALL + 4);
  const [lx, ly] = seatAt(GP[0], GP[1], ROPE, swingA(t - 0.12, AG));
  const v =
    shot === 0
      ? {cx: lx + 150, cy: ly - 120, z: 2.1, r: -aG * 0.1}
      : shot === 1
        ? fly(t, [[you, 900, 560, 1.4], [all, 820, 540, 1.12]])
        : fly(t, [[all, 820, 540, 1.1], [LE(10) + 8, 860, 560, 1.12]]);
  const hits = crossings(L(10), 200);
  const f = flashAt(t, hits, 0.5);
  // the camera pulls back: the garden becomes the window of a giant clock
  const pull = shot < 2 ? 1 : Math.exp(mix(0, Math.log(PULL), pr(t, all + 0.2, clock + 0.2, eio)));
  // the red hand jumps on each tick and tock, then on every end of the swing
  const ext = [tick, tock, ...crossings(tock + 0.2, 200).map((c) => c + TS / 4)];
  const hand = ext.reduce((n, e) => n + (t > e ? pr(t, e, e + 0.18, back) : 0), 0) + 20;
  const recap = LE(10) + 2.2;
  const scene = (
    <Garden t={t} v={v} warm={0.8}>
      {shot >= 1 && (
        <g>
          <MidLine x={GP[0]} y1={GP[1] + ROPE - 260} y2={GP[1] + ROPE + 70} f={f} o={0.6} />
          <MidLine x={FP[0]} y1={FP[1] + ROPE - 260} y2={FP[1] + ROPE + 70} f={f} o={0.6} />
        </g>
      )}
      <Pair t={t} aG={aG} aF={aF} poseG={girlPose(t, AG)} moodG={shot === 0 ? 'laugh' : shot === 1 ? 'happy2' : t > clock ? 'shock' : 'happy'} moodF="happy" lxF={-1} lxG={shot === 2 ? 1 : 0.7} />
      {hits.map((h, i) => (t > h - 0.1 && t < h + 1.5 ? <PetalPuff key={i} t={t} a={h} x={GP[0]} y={GP[1] + ROPE + 20} r={110} n={8} seed={i} /> : null))}
    </Garden>
  );
  return (
    <g>
      <Paint />
      {pull < 1 ? (
        <g>
          <Place id="skyhigh" v={{cx: 960, cy: 540, z: 1.05}} d={0.4} />
          <rect width={1920} height={1080} fill="#ffb070" opacity={0.25} />
          <Rays x={960} y={200} n={18} c="#fff2c0" o={0.22} a={t * 3} />
          <GiantClock t={t} s={pull} hand={hand} glow={pr(t, clock - 0.2, clock + 0.4)}>
            {scene}
          </GiantClock>
          <Petals t={t} n={18} />
        </g>
      ) : (
        scene
      )}
      {shot === 0 && <Pop t={t} a={high - 0.1} b={you} x={1300} y={240} s={110} c="#ffd23a" edge="#7a1e2c" r={-6}>higher!</Pop>}
      {shot === 1 && <Card t={t} a={wd(10, 'cheat')} b={all} x={960} y={200} s={70} fg="#1f7a3a">same time, every swing</Card>}
      {shot === 2 && <Pop t={t} a={tick - 0.05} b={tock - 0.1} x={1560} y={460} s={120} c="#fff" edge="#7a1e2c" r={-6}>tick</Pop>}
      {shot === 2 && <Pop t={t} a={tock - 0.05} b={recap} x={1600} y={640} s={120} c="#ffd23a" edge="#7a1e2c" r={6}>tock</Pop>}
      {t > recap && (
        <g opacity={pr(t, recap, recap + 0.6)} transform={`translate(${(1 - pr(t, recap, recap + 0.6, eo)) * 80} 0)`}>
          <rect x={1330} y={300} width={540} height={520} rx={40} fill="#3a1a08" opacity={0.2} transform="translate(8 10)" />
          <rect x={1330} y={300} width={540} height={520} rx={40} fill="#fffaf0" stroke="#c9963a" strokeWidth={6} />
          <text x={1600} y={380} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#c21f45">
            REMEMBER
          </text>
          {['Across and back:', 'one oscillation.', 'Its time is the', 'time period.', 'Only the length', 'changes it.'].map((r, i) => (
            <text key={i} x={1370} y={460 + i * 58 + Math.floor(i / 2) * 20} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={i % 2 ? '#7a1e2c' : '#3a1a08'} opacity={pr(t, recap + 0.4 + Math.floor(i / 2) * 0.5, recap + 0.8 + Math.floor(i / 2) * 0.5)}>
              {r}
            </text>
          ))}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [{C: S0}, {C: S1, k: 'cut'}, {C: S2, k: 'dis'}, {C: S3, k: 'cut'}, {C: S4, k: 'dis'}, {C: S5, k: 'dis'}, {C: S6, k: 'dis'}, {C: S7, from: ['#ffd23a', 960, 540]}, {C: S8, k: 'dis'}, {C: S9, k: 'zoom'}, {C: S10, from: ['#ffb3c8', 960, 540]}];
