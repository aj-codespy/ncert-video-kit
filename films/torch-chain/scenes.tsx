// "Why Does a Torch Light Up at Once?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Layer, Lit, Motes, Place, Point, Poof, Pop, Rain, Rays, Recap, Roll, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Cavern, Cell, CHAIN, Charge, chainPt, Circuit, Crowd, Fg, Harbour, Kid, Lamp, Lever, Paint, Posts, Rider, Snail, Socket, Street, Thing, TorchBoy, Walker, Zap, lens, loopPt, onFor, perim, popIn, rolled, type Box, type Feel} from './cast';

type T = {t: number};
const lin = (x: number) => x,
  smooth = (x: number) => x * x * (3 - 2 * x);

/* a cat asleep on the bed, pinned to the painting */
const Cat: React.FC<{t: number; x: number; y: number; up: number}> = ({t, x, y, up}) => (
  <g transform={`translate(${x} ${y})`} stroke="#1a1420" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M62 -14Q${110 + sn(t, 2.2) * 14} ${-20 - up * 40} ${100 + sn(t, 2.2) * 26} ${-54 - up * 34}`} stroke="#1a1420" strokeWidth={22} fill="none" />
    <path d={`M62 -14Q${110 + sn(t, 2.2) * 14} ${-20 - up * 40} ${100 + sn(t, 2.2) * 26} ${-54 - up * 34}`} stroke="#e39a4a" strokeWidth={14} fill="none" />
    <path d={`M-72 0Q-84 ${-52 + sn(t, 3) * 2} -20 ${-58 + sn(t, 3) * 3}Q66 -60 76 -10Q76 0 60 0Z`} fill="#e39a4a" />
    <path d="M-6 -56l8 20M18 -56l6 20M42 -50l4 18" stroke="#b8702a" strokeWidth={7} fill="none" />
    <g transform={`translate(-62 ${-32 - up * 34}) rotate(${sn(t, 3.4) * 3})`}>
      <path d="M-32 -20L-28 -52L-8 -34H10L30 -52L34 -20Q36 20 0 20Q-36 20 -32 -20Z" fill="#e39a4a" />
      {[-13, 13].map((d) =>
        up > 0.3 ? (
          <g key={d}>
            <ellipse cx={d} cy={-10} rx={9} ry={10} fill="#d8f58a" strokeWidth={3} />
            <ellipse cx={d + 2} cy={-10} rx={3} ry={8} fill="#1a1420" stroke="none" />
          </g>
        ) : (
          <path key={d} d={`M${d - 7} -10q7 6 14 0`} fill="none" strokeWidth={3.4} />
        ),
      )}
      <path d="M-5 2h10l-5 5zM0 7q-5 7 -10 3M0 7q5 7 10 3" fill="#f58a8a" strokeWidth={2.6} />
    </g>
  </g>
);
const FAIRY = [[546, 520], [580, 543], [624, 560], [673, 563], [720, 557], [762, 540], [843, 510], [850, 553], [1770, 105], [1798, 78], [1832, 90], [1880, 58]];
/* the bedroom at night; `on` is the torch, `swing` turns the arm that holds it */
const BX = 830,
  BY = 1026,
  BH = 780;
const Night: React.FC<{t: number; v: View; on: number; mood: any; lx?: number; ly?: number; swing?: number; cheer?: number}> = ({t, v, on, mood, lx = 0.7, ly = 0, swing = 0, cheer}) => {
  const [bx, by] = lens(BX, BY, BH, swing),
    g = (swing * Math.PI) / 180,
    far = 1500,
    end = (k: number): [number, number] => [bx + Math.cos(g + k) * far, by + Math.sin(g + k) * far];
  const [ax, ay] = end(-0.2),
    [cx, cy] = end(0.2),
    [sx, sy] = proj(v, bx + 720 * Math.cos(g), by + 720 * Math.sin(g));
  const jump = cheer === undefined ? 0 : Math.abs(Math.sin(((t - cheer) / 0.62) * Math.PI)) * 90 * cl(1.4 - (t - cheer) * 0.25);
  return (
    <g>
      <Place id="bedroom" v={v} d={0.55} />
      <rect width={1920} height={1080} fill="#060c26" opacity={0.36 * (1 - on)} />
      <Lit id="bedroom" v={v} d={0.55} x={sx} y={sy} r={900} on={on * 0.95} />
      <Place id="bedroom" v={v} d={0.55} op={0}>
        {FAIRY.map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={34 + 8 * sn(t, 1.4, i * 0.21)} c="#ffd98a" o={0.75} />
        ))}
        <Cat t={t} x={300} y={800} up={on * (t > 60 ? 1 : pr(t, wd(0, 'on') + 0.3, wd(0, 'on') + 0.8, back))} />
      </Place>
      <Motes t={t} n={26} c="#bcd4ff" o={0.35} r={3} />
      <Layer v={v}>
        <ellipse cx={BX + 6} cy={BY - 2} rx={150 - jump * 0.6} ry={16} fill="#050816" opacity={0.45} />
        {cheer !== undefined ? (
          <Kid t={t} id="cheer" x={BX + 40} y={BY - 40 - jump} gh={BH} mood="laugh" a={sn(t, 1.24) * 4} />
        ) : (
          <TorchBoy t={t} x={BX} y={BY} gh={BH} mood={mood} lx={lx} ly={ly} swing={swing} />
        )}
        {on > 0 && cheer === undefined && (
          <g opacity={on} style={{mixBlendMode: 'screen'}}>
            <defs>
              <linearGradient id="beam" gradientUnits="userSpaceOnUse" x1={bx} y1={by} x2={bx + Math.cos(g) * far} y2={by + Math.sin(g) * far}>
                <stop offset="0" stopColor="#fff3b8" stopOpacity=".95" />
                <stop offset=".55" stopColor="#ffe48a" stopOpacity=".4" />
                <stop offset="1" stopColor="#ffe48a" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`M${bx} ${by - 22}L${ax} ${ay}L${cx} ${cy}L${bx} ${by + 22}Z`} fill="url(#beam)" />
            <Glow x={bx} y={by} r={150 + 8 * sn(t, 0.7)} c="#fff0a8" />
            {[...Array(18)].map((_, i) => {
              const q = 0.1 + rnd(i) * 0.75,
                w = (rnd(i * 3) - 0.5) * 0.34 + sn(t, 5, rnd(i)) * 0.03;
              return <circle key={i} cx={bx + Math.cos(g + w) * far * q} cy={by + Math.sin(g + w) * far * q} r={2.5 + 3 * rnd(i * 5)} fill="#fff" opacity={0.3 + 0.6 * Math.abs(sn(t, 2, rnd(i * 7)))} />;
            })}
            {[0, 1].map((i) => {
              const mx = bx + 330 + i * 190 + Math.cos(t * (3 + i)) * 70,
                my = by + Math.sin(g) * 400 + Math.sin(t * (4.3 + i)) * 52,
                f = Math.abs(Math.sin(t * 30 + i));
              return (
                <g key={i} transform={`translate(${mx} ${my}) rotate(${sn(t, 1.1, i * 0.4) * 30})`} fill="#fff8dc">
                  <ellipse cx={-9} rx={12} ry={16 * f + 3} />
                  <ellipse cx={9} rx={12} ry={16 * f + 3} />
                </g>
              );
            })}
          </g>
        )}
      </Layer>
    </g>
  );
};
/* a round window that opens (or shuts) on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffb45a'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );

/* 0  Press the switch on a torch, and the lamp lights up at once ... slower than a snail. */
const S0: React.FC<T> = ({t}) => {
  const click = wd(0, 'on') + 0.05,
    dive = wd(0, 'electricity'),
    sna = wd(0, 'slower') - 0.35;
  const [lx, ly] = lens(BX, BY, BH);
  const v = knock(fly(t, [[0, 860, 470, 1.75], [click, 900, 470, 1.85], [click + 0.7, 1010, 540, 1.04], [dive - 0.75, 1010, 530, 1.08], [dive + 0.2, lx - 40, ly, 13]]), t, click, 10);
  const [ix, iy] = proj(v, lx - 40, ly),
    p = pr(t, dive - 0.12, dive + 0.55, ei);
  const cv = fly(t, [[dive, 900, 760, 2.1], [dive + 1.3, 960, 640, 1.18], [sna, 960, 640, 1.12], [LE(0) + 0.6, 1040, 660, 1.2]]);
  const sx = mix(-420, 2150, pr(t, sna, LE(0) + 1.5, lin));
  return (
    <g>
      <Paint />
      {p < 1 && <Night t={t} v={v} on={t > click ? 1 : 0} mood={t > click + 1.6 ? 'happy2' : t > click ? 'shock' : 'calm'} />}
      <Pop t={t} a={wd(0, 'at')} b={dive - 0.75} x={1430} y={230} s={120} c={GOLD} r={-4}>
        INSTANT!
      </Pop>
      <Iris id="i0" x={ix} y={iy} p={p}>
        <Cavern t={t} x={(t - dive) * 7} v={cv}>
          <Layer v={cv}>
            <Crowd t={t} x={(t - dive) * 7} go={0.22} pace={0.9} mood={(x) => (Math.abs(x - sx - 120) < 190 && t > sna ? 'shock' : 'go')} look={(x) => (t > sna ? cl((sx - x) / 200, -1, 1) : 0.6)} />
            {t > sna - 0.1 && <Snail t={t} x={sx} y={1046} s={2.3} goggles />}
          </Layer>
          <Pop t={t} a={dive + 0.5} b={sna + 0.1} x={960} y={150} s={66} c="#ffe9b8">
            inside the wire
          </Pop>
        </Cavern>
      </Iris>
    </g>
  );
};

/* 1  Really. The tiny charges creep along ... more than half an hour to reach the lamp. */
const S1: React.FC<T> = ({t}) => {
  const one = wd(1, 'One') - 0.35,
    go = wd(1, 'sets'),
    end = wd(1, 'lamp') + 0.15,
    creep = (t - L(1)) * 7,
    whip = pr(t, one, one + 0.6, eio) * -3000,
    k = pr(t, go, end, (x) => mix(x, smooth(x), 0.35)),
    W = creep + whip + k * 6200, // where the camera is along the wire
    base = -3000 + (one + 0.6 - L(1)) * 7,
    late = t > one + 0.3,
    fast = t > go && t < end;
  const v = fly(t, [[L(1) - 0.4, 700, 820, 1.55], [wd(1, 'creep') + 0.4, 680, 860, 1.7], [wd(1, 'less'), 800, 800, 1.35], [one, 820, 760, 1.3], [one + 0.7, 820, 640, 1.08], [end, 960, 600, 1.02], [LE(1) + 0.6, 1060, 640, 1.15]]);
  const snail = pr(t, wd(1, 'creep') + 0.2, one + 0.2, lin),
    mins = Math.round(k * 38);
  return (
    <g>
      <Paint />
      <Cavern t={t} x={W} v={v} dark={0.1 * cl(Math.sin(k * 40)) * (fast ? 1 : 0)}>
        <Layer v={v}>
          <Crowd t={t} x={creep - whip * (t < one + 0.6 ? 1 : 0)} rows={[0, 1]} go={fast ? 1 : 0.2} pace={fast ? 3.2 : 0.9} feel="go" />
          {late && (
            <g>
              <Cell t={t} x={300 + base - W + 60} y={850} w={660} mood={k > 0 ? 'happy2' : 'sly'} lx={-0.9} flip push={0.6} beat={t * 1.4} />
              {[2, 4, 6, 8].map((c) => (
                <g key={c} transform={`translate(${720 + base + c * 620 - W} 1030)`} stroke="#3a1a08" strokeWidth={5} strokeLinejoin="round">
                  <rect x={-9} y={-250} width={18} height={250} fill="#8a5a38" />
                  <rect x={-92} y={-320} width={184} height={92} rx={14} fill="#fff1cf" />
                  <Txt x={0} y={-256} s={54} c="#3a1a08">
                    {c + ' cm'}
                  </Txt>
                </g>
              ))}
              <Lamp t={t} x={1500 + base + 6200 - W} y={985} r={225} on={1} mood={k >= 1 ? 'laugh' : 'sly'} lx={-0.9} ly={0.3} />
            </g>
          )}
          {!late && (
            <g>
              {/* a ruler on the floor: 150 px stands for one millimetre, for the charge and for the snail */}
              <rect x={-200} y={1010} width={2400} height={54} fill="#fff1cf" stroke="#3a1a08" strokeWidth={5} />
              {[...Array(160)].map((_, i) => (
                <rect key={i} x={-200 + i * 15} y={1010} width={i % 10 ? 2.5 : 5} height={i % 10 ? 16 : 34} fill="#3a1a08" />
              ))}
              <Snail t={t} x={mix(-460, 2300, snail)} y={1004} s={1.7} goggles />
              <path d="M650 1010V850" stroke="#fff" strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />
            </g>
          )}
          <Walker
            t={t}
            x={late ? 720 : 650 + creep}
            y={late ? 1012 : 1010}
            r={late ? 66 * popIn(t, one + 0.6) : 62}
            feel={!late ? (snail > 0.3 && snail < 0.7 ? 'shock' : 'go') : k >= 1 ? 'joy' : k > 0.35 ? 'tired' : 'go'}
            go={k >= 1 ? 0 : fast ? 1 : 0.25}
            pace={fast ? 3 : 0.9}
            cap
            seed={7}
            up={k >= 1 ? Math.abs(sn(t, 0.7)) * 12 : 0}
            beard={late ? cl((k - 0.18) / 0.82) : 0}
          />
        </Layer>
        <Pop t={t} a={wd(1, 'less')} b={one - 0.05} x={960} y={170} s={92} c={GOLD}>
          less than 1 mm a second
        </Pop>
        {t > go - 0.2 && (
          <g transform={`translate(${640} 200) scale(${popIn(t, go - 0.2) * 0.95}) rotate(${sn(t, 1.1) * 3})`} stroke="#3a1a08" strokeWidth={7}>
            <circle cx={-86} cy={-120} r={40} fill="#ef6a55" />
            <circle cx={86} cy={-120} r={40} fill="#ef6a55" />
            <circle r={136} fill="#fff" />
            <path d={`M0 0L0 -104A104 104 0 ${mins > 30 ? 1 : 0} 1 ${Math.sin((k * 38 * Math.PI) / 30) * 104} ${-Math.cos((k * 38 * Math.PI) / 30) * 104}Z`} fill="#ffcf5a" stroke="none" />
            {[...Array(12)].map((_, i) => (
              <rect key={i} x={-4} y={-116} width={8} height={i % 3 ? 14 : 24} rx={3} fill="#24506a" stroke="none" transform={`rotate(${i * 30})`} />
            ))}
            <rect x={-7} y={-98} width={14} height={106} rx={7} fill="#e0562f" strokeWidth={3} transform={`rotate(${k * 38 * 6})`} />
            <circle r={13} fill="#24506a" stroke="none" />
          </g>
        )}
        {t > go && (
          <Pop t={t} a={go} x={1190} y={215} s={118} c={mins >= 30 ? '#ff9a80' : '#ffffff'}>
            {`${mins} minutes`}
          </Pop>
        )}
        {fast && (
          <g>
            {[...Array(9)].map((_, i) => {
              const q = (t * 1.9 + rnd(i * 3)) % 1;
              return <rect key={i} x={2000 - q * 2700} y={330 + rnd(i * 7) * 460} width={260} height={6} rx={3} fill="#ffe9b8" opacity={0.5 * Math.sin(q * Math.PI)} />;
            })}
          </g>
        )}
        <Fg x={-W * 1.2} />
      </Cavern>
    </g>
  );
};

/* 2  So how does the lamp know, instantly, that you pressed the switch? */
const S2: React.FC<T> = ({t}) => {
  const press = wd(2, 'pressed'),
    on = t > press ? 1 : 0,
    know = wd(2, 'know');
  const v = knock(fly(t, [[L(2) - 0.4, 820, 560, 1.06], [know, 900, 530, 1.14], [press, 960, 500, 1.24], [press + 0.4, 960, 520, 1.12], [LE(2) + 0.6, 990, 530, 1.16]]), t, press, 14);
  const K = 1250 / 2679,
    X = 1330,
    top = 163,
    fx = X + (521 - 365) * K,
    fy = top + 850 * K,
    q = ((t - L(2)) * 0.9) % 1;
  return (
    <g>
      <Paint />
      <Place id="study" v={v} d={1}>
        {[...Array(14)].map((_, i) => (
          <Glow key={i} x={[25, 60, 130, 200, 262, 330, 400, 470, 540, 566, 1500, 1580, 1790, 1850][i]} y={[322, 290, 315, 330, 318, 330, 326, 300, 280, 420, 330, 440, 300, 330][i]} r={44 + 9 * sn(t, 1.7, i * 0.19)} c="#ffd98a" o={0.55} />
        ))}
        <clipPath id="behind">
          <rect x={-200} y={-200} width={2400} height={1062} />
        </clipPath>
        {on > 0 && <Glow x={fx + 40} y={fy - 200} r={620} c="#ffe48a" o={0.6} />}
        <g clipPath="url(#behind)">
          <Kid t={t} id="inspect" x={X} y={top + 2682 * K + sn(t, 2.8) * 3} gh={1250} a={sn(t, 3.6) * 0.8} mood={on ? 'shock' : 'worry'} lx={on ? 0.3 : 0.35} ly={on ? 0.2 : 0.9} />
        </g>
        {on > 0 && (
          <g style={{mixBlendMode: 'screen'}}>
            <polygon points={`${fx - 24},${fy} ${fx - 120},-300 ${fx + 620},-300 ${fx + 32},${fy + 8}`} fill="#ffe89a" opacity={0.62 + 0.05 * sn(t, 0.4)} />
            <Glow x={fx + 6} y={fy} r={150} c="#fff6c8" />
          </g>
        )}
        {/* what he is wondering about */}
        <g transform={`translate(560 360) scale(${popIn(t, L(2) + 0.1, 0.5)})`}>
          {[[470, 60, 16], [420, 40, 26], [356, 20, 38]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y + sn(t, 1.8, i * 0.2) * 6} r={r} fill="#fffaf0" stroke="#2a1a10" strokeWidth={6} />
          ))}
          <path d="M-290 60A110 110 0 0 1 -250 -130A130 130 0 0 1 -60 -220A150 150 0 0 1 180 -190A130 130 0 0 1 310 -20A120 120 0 0 1 240 180A150 150 0 0 1 20 230A150 150 0 0 1 -190 200A110 110 0 0 1 -290 60Z" fill="#fffaf0" stroke="#2a1a10" strokeWidth={8} transform={`rotate(${sn(t, 4) * 1.5})`} />
          <path d="M-180 140C-120 190 60 190 130 120" stroke="#2a1a10" strokeWidth={13} fill="none" strokeLinecap="round" />
          <g transform="translate(-180 120)" stroke="#2a1a10" strokeWidth={6} strokeLinejoin="round">
            <rect x={-62} y={-10} width={124} height={50} rx={14} fill="#24587a" />
            <rect x={-38} y={-40 + on * 18} width={76} height={34} rx={12} fill="#ef6a55" />
          </g>
          <Lamp t={t} x={130} y={120} r={88} on={on} mood={on ? 'laugh' : 'calm'} lx={sn(t, 1.6)} ly={0.3} />
          {on === 0 && t > know && (
            <g transform={`translate(${mix(-180, 90, q)} ${70 - Math.sin(q * Math.PI) * 170}) rotate(${q * 30 - 15}) scale(${Math.sin(q * Math.PI) ** 0.4})`}>
              <Txt x={0} y={0} s={120} c="#e0562f">
                ?
              </Txt>
            </g>
          )}
        </g>
      </Place>
      <Motes t={t} n={30} c="#ffe2a6" o={0.5} r={3.4} />
      <Pop t={t} a={wd(2, 'instantly')} b={press - 0.05} x={700} y={985} s={110} c={GOLD} r={-3}>
        instantly?
      </Pop>
    </g>
  );
};

/* 3  Look at a bicycle ... it all moved together. */
const HERO = 11;
const S3: React.FC<T> = ({t}) => {
  const a = wd(3, 'Push'),
    link = wd(3, 'link'),
    whole = wd(3, 'whole'),
    m = wd(3, 'moved') - 0.2;
  const s = 330 * pr(t, a, a + 2.9, eio) + 5 * Math.max(0, t - a - 2.9) + (t > m ? 560 * Math.pow(t - m, 1.5) : 0);
  const v = knock(
    fly(t, [[L(3) - 0.4, 1170, 60, 0.47], [a - 0.3, 1170, 60, 0.48], [a + 0.6, 1180, 560, 0.86], [wd(3, 'wheel') - 0.5, 1100, 560, 0.86], [wd(3, 'wheel') + 0.4, 700, 620, 0.92], [link - 0.5, 760, 640, 0.95], [link + 0.3, 960, 690, 1.16], [whole, 940, 690, 1.12], [m - 0.3, 840, 690, 1.02], [m + 0.9, 1190, 60, 0.47]]),
    t, a, 8);
  const u0 = (HERO * CHAIN) / 44,
    trail = [...Array(26)].map((_, i) => chainPt(u0 + (i / 25) * 330).slice(0, 2).join(',')).join('L');
  const show = t > link - 0.2 && t < whole + 0.3,
    crank = s / 130 + 0.5,
    P = (x: number, y: number) => proj(v, x, y),
    [px, py] = P(1070 + Math.cos(crank) * 150, 700 + Math.sin(crank) * 150),
    [wx, wy] = P(540, 400),
    [hx, hy] = P(...(chainPt(u0 + s).slice(0, 2) as [number, number]));
  const fastNow = pr(t, m, m + 0.8);
  return (
    <g>
      <Paint />
      <Street t={t} v={v} x={rolled(s)} wind={Math.max(fastNow, pr(t, a + 0.3, a + 1) * (1 - pr(t, a + 2.2, a + 2.9)) * 0.6)}>
        <Rider t={t} s={s} hero={show ? HERO : -1} light={pr(t, whole, whole + 0.4) * (1 - 0.2 * Math.abs(sn(t, 1.2)))} face={t > whole ? 'joy' : null} glow={t > whole && t < m ? (t - whole) * 1500 : -1} mood={t > m ? 'laugh' : 'happy2'} lx={0.8} ly={t > a && t < m ? 0.8 : 0} />
        {show && <path d={'M' + trail} fill="none" stroke="#ff5a45" strokeWidth={13} strokeDasharray="4 24" strokeDashoffset={-t * 60} strokeLinecap="round" transform="translate(0 -48)" />}
      </Street>
      <Point t={t} a={a} b={a + 1.7} x={px} y={py - 20} dx={330} dy={-70} s={50}>
        push here
      </Point>
      <Point t={t} a={wd(3, 'wheel')} b={link - 0.45} x={wx} y={wy} dx={420} dy={-120} s={50}>
        it turns at once
      </Point>
      {show && (
        <Point t={t} a={link - 0.1} b={whole + 0.2} x={hx + 26} y={hy} dx={235} dy={-190} s={44} c="#ffd9cf">
          I only came this far!
        </Point>
      )}
      <Pop t={t} a={wd(3, 'together')} x={960} y={880} s={120} c={GOLD}>
        all together!
      </Pop>
    </g>
  );
};

/* 4  A wire is the same. Not an empty pipe ... already full of charges. */
const S4: React.FC<T> = ({t}) => {
  const empty = wd(4, 'empty') - 0.35,
    no = wd(4, 'filled'),
    full = wd(4, 'already'),
    end = wd(4, 'end');
  const v1 = fly(t, [[L(4) - 0.4, 760, 760, 1.5], [empty, 1000, 720, 1.25]]),
    v2 = fly(t, [[empty, 960, 700, 1.35], [no, 960, 660, 1.1], [full, 960, 640, 1.05]]),
    v3 = knock(fly(t, [[full, 960, 800, 1.7], [full + 1.3, 960, 660, 1.12], [end, 960, 640, 1.06], [LE(4) + 0.6, 960, 600, 1.02]]), t, full + 0.1, 14);
  const wave = (x: number, row: number) => {
    const q = Math.max(0, 1 - Math.abs(t - (end - 0.15 + (x / 1920) * 1.0 + row * 0.05)) / 0.24);
    return Math.sin((q * Math.PI) / 2) * 26;
  };
  const dark = pr(t, empty, empty + 0.4),
    lit = pr(t, full - 0.05, full + 0.6, ei),
    rx = mix(-300, 2300, pr(t, empty + 0.2, full + 0.5, lin));
  return (
    <g>
      <Paint />
      {dark < 1 && (
        <Cavern t={t} x={0} v={v1}>
          <Layer v={v1}>
            <Crowd t={t} x={(t - L(4)) * 7} feel="go" go={0.2} pace={0.9} hop={(x) => Math.abs(sn(t, 1.1, x / 900)) * 7} />
          </Layer>
        </Cavern>
      )}
      {dark > 0 && lit < 1 && (
        <Iris id="i4" x={960} y={620} p={dark} c="#7fa8b8">
          <Roll id="pipe" x={(t - empty) * 260} v={v2} d={0.7} />
          <Layer v={v2}>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <Walker t={t} x={rx - i * 190} y={985 - (i % 2) * 16} r={58 - i * 3} go={1} pace={3} feel={i === 2 ? 'tired' : 'shock'} seed={i + 3} look={sn(t, 1.2, i * 0.3)} />
              </g>
            ))}
          </Layer>
          {[...Array(5)].map((_, i) => {
            const q = (t * 0.9 + rnd(i)) % 1;
            return <ellipse key={i} cx={260 + i * 370} cy={120 + q * q * 760} rx={5} ry={13} fill="#a9dcee" opacity={0.8 * (1 - q * 0.4)} />;
          })}
          <Motes t={t} n={26} c="#cfe6f0" o={0.4} />
          <Pop t={t} a={wd(4, 'empty')} b={full - 0.05} x={860} y={190} s={100}>
            an empty pipe?
          </Pop>
          <Cross t={t} a={no - 0.1} b={full} x={1410} y={196} s={80} />
        </Iris>
      )}
      {lit > 0 && (
        <Iris id="i5" x={960} y={800} p={lit}>
          <Cavern t={t} x={0} v={v3}>
            <Rays x={960} y={500} c="#ffe48a" o={0.16} a={t * 6} />
            <Layer v={v3}>
              <Crowd
                t={t}
                x={0}
                show={(x, row) => popIn(t, full + 0.05 + Math.abs(x - 960) / 2100 + row * 0.09, 0.3)}
                hop={wave}
                mood={(x) => (wave(x, 1) > 5 || t < full + 1.4 ? 'joy' : 'go')}
              />
            </Layer>
            <Pop t={t} a={full + 0.35} b={end - 0.1} x={960} y={190} s={128} c={GOLD}>
              already full!
            </Pop>
            <Pop t={t} a={end} x={960} y={190} s={110}>
              end to end
            </Pop>
          </Cavern>
        </Iris>
      )}
    </g>
  );
};

/* the circuit used from here on */
const BOX: Box = {x: 380, y: 400, w: 1160, h: 500, r: 130};
const PER = perim(BOX),
  Q = (Math.PI * BOX.r) / 2,
  SIDE = BOX.h - 2 * BOX.r;
const RIGHT = BOX.w - 2 * BOX.r + Q + SIDE / 2,
  LEFT = PER - Q - SIDE / 2;
const STEP = PER / 40;
const Flow: React.FC<{t: number; shift: number; o: number}> = ({shift, o}) => (
  <g opacity={o}>
    {[...Array(9)].map((_, i) => {
      const [x, y, a] = loopPt({x: BOX.x + 82, y: BOX.y + 82, w: BOX.w - 164, h: BOX.h - 236, r: 60}, shift * 0.82 + (i * perim({x: 0, y: 0, w: BOX.w - 164, h: BOX.h - 236, r: 60})) / 9);
      return <path key={i} d="M-22 -20L10 0L-22 20" stroke="#9ff5d8" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${x} ${y}) rotate(${a})`} />;
    })}
  </g>
);

/* 5  The cell does the pushing ... That is an electric current. */
const S5: React.FC<T> = ({t}) => {
  const go = wd(5, 'moves'),
    pu = wd(5, 'pushing') - 0.2,
    on = pr(t, go, go + 0.15),
    shift = onFor(t, [[go, 999]]) * 112,
    cur = wd(5, 'electric');
  const v = knock(
    fly(t, [[L(5) - 0.4, 960, 820, 1.7], [pu, 960, 860, 1.95], [wd(5, 'positive') + 0.2, 700, 830, 1.9], [wd(5, 'positive') + 0.9, 700, 830, 1.9], [wd(5, 'negative') + 0.2, 1220, 830, 1.9], [go - 0.35, 1180, 830, 1.8], [go + 0.7, 560, 600, 1.4], [wd(5, 'once'), 960, 380, 1.5], [cur, 960, 540, 1.0], [LE(5) + 0.6, 960, 540, 1.04]]),
    t, go, 20);
  const [ax, ay] = proj(v, 730, 900),
    [nx, ny] = proj(v, 1172, 900);
  return (
    <g>
      <Paint />
      <Harbour t={t} v={v} on={on} />
      <Layer v={v}>
        <Posts box={BOX} />
        <Circuit t={t} box={BOX} shift={shift} feel={t > go ? (t < go + 0.7 ? 'shock' : 'joy') : 'wait'} doze={t < pu ? 0.3 : 0} live={on} />
        <Lamp t={t} x={960} y={392} r={104} on={on} mood={t > go ? 'laugh' : 'calm'} lx={-0.4} ly={0.7} />
        <Cell t={t} x={960} y={900} w={400} mood={t > go ? 'happy2' : t > pu ? 'sly' : 'calm'} push={t > go ? 1 : pr(t, pu, go) * 0.8} pump={t > pu ? 1 : 0} beat={t > go ? shift / STEP : (t - pu) * 1.1} />
        <Flow t={t} shift={shift} o={pr(t, cur, cur + 0.4)} />
      </Layer>
      <Point t={t} a={wd(5, 'positive')} b={wd(5, 'negative') - 0.15} x={ax} y={ay - 30} dx={-60} dy={-260} s={52} c="#ffd9cf">
        positive terminal
      </Point>
      <Point t={t} a={wd(5, 'negative')} b={go - 0.1} x={nx} y={ny - 40} dx={40} dy={-260} s={52} c="#cfe9ff">
        negative terminal
      </Point>
      <Pop t={t} a={cur} x={960} y={650} s={104} c={GOLD}>
        electric current
      </Pop>
    </g>
  );
};

/* 6  But a chain only works as a loop. Cut it anywhere, and every link stops. */
const CUT = 212;
const S6: React.FC<T> = ({t}) => {
  const snip = wd(6, 'anywhere') + 0.1,
    all = wd(6, 'All'),
    s1 = 130 * (2 * Math.PI * 3 - 0.5) + 30, // so that the near leg is out of the way of the cut
    s = s1 - 430 * Math.max(0, snip - t),
    v0 = (430 / 66) * 335,
    road = rolled(s) + (t > snip ? v0 * 0.3 * (1 - Math.exp(-(t - snip) / 0.3)) : 0);
  const [cx, cy] = chainPt(CUT);
  const cutK = pr(t, snip, snip + 0.35, back),
    sc = kf(t, [[wd(6, 'Cut') - 0.3, 0], [wd(6, 'Cut') + 0.15, 1], [snip + 0.35, 1], [snip + 0.8, 0]]),
    jaw = 26 * (1 - pr(t, snip - 0.12, snip + 0.02));
  const v = knock(
    fly(t, [[L(6) - 0.4, 1180, 60, 0.47], [wd(6, 'loop') + 0.1, 1100, 420, 0.7], [wd(6, 'Cut'), 800, 640, 1.2], [snip + 0.7, 790, 660, 1.3], [wd(6, 'stops') + 0.3, 1000, 690, 1.1], [wd(6, 'near'), 740, 660, 1.6], [all - 0.35, 740, 660, 1.6], [all + 0.15, 830, 600, 0.95], [LE(6) + 0.7, 1130, 150, 0.52]]),
    t, snip, 34, 0.6);
  const jump = Math.max(0, 1 - Math.abs(t - all - 0.12) / 0.2) + Math.max(0, 1 - Math.abs(t - wd(6, 'them') - 0.1) / 0.2);
  return (
    <g>
      <Paint />
      <Street t={t} v={v} x={road} wind={t > snip ? 0 : 0.8}>
        <g transform={`translate(0 ${-jump * 14})`}>
          <Rider
            t={t}
            s={s}
            face={t > snip ? 'shock' : 'joy'}
            light={t > snip ? 0.5 * jump : 0.55}
            glow={t < snip ? (t - L(6)) * 2100 : -1}
            cut={cutK}
            cutU={CUT}
            near={pr(t, wd(6, 'ones'), wd(6, 'near')) * (1 - pr(t, all - 0.2, all))}
            mood={t > snip ? 'shock' : 'laugh'}
            ly={t > snip ? 0.9 : 0}
            lx={t > snip ? -0.2 : 0.8}
          />
        </g>
        {t > snip && t < snip + 1.1 && [0, 1, 2, 3].map((i) => <Poof key={i} t={t} a={snip + 0.05 + i * 0.12} x={380 - i * 90} y={1010} r={90} n={7} c="#e8dcc8" />)}
        {sc > 0 && (
          <g transform={`translate(${cx} ${cy - (1 - sc) * 700}) rotate(${(1 - sc) * 60}) scale(2)`} stroke="#0d1428" strokeWidth={4} strokeLinejoin="round">
            {[-1, 1].map((d) => (
              <g key={d} transform={`rotate(${d * jaw})`}>
                <path d={`M0 -30L${d * 7} 46Q${d * 28} 20 ${d * 24} -30Z`} fill="#c4ced2" />
                <rect x={d * 11 - 12} y={-210} width={24} height={186} rx={12} fill={d < 0 ? '#ffb52e' : '#e08a10'} />
                <rect x={d * 11 - 12} y={-210} width={24} height={70} rx={12} fill="#2b3f4a" />
              </g>
            ))}
            <circle cy={-30} r={12} fill="#24506a" />
          </g>
        )}
        <Poof t={t} a={snip} x={cx} y={cy + 10} r={105} n={11} c="#fff" />
        <Confetti t={t} a={snip} x={cx} y={cy} n={16} v={900} life={0.9} />
      </Street>
      <Pop t={t} a={wd(6, 'loop') - 0.1} b={wd(6, 'Cut') - 0.05} x={960} y={150} s={100}>
        one closed loop
      </Pop>
      <Pop t={t} a={snip} b={snip + 0.75} x={960} y={150} s={170} c="#ff8a70" r={-5}>
        SNIP!
      </Pop>
      <Pop t={t} a={wd(6, 'every')} b={wd(6, 'Not')} x={960} y={150} s={110} c={GOLD}>
        every link stops
      </Pop>
      <Pop t={t} a={all} x={960} y={170} s={150} c={GOLD}>
        all of them!
      </Pop>
    </g>
  );
};

/* 7  And that is all a switch is: a gap. */
const S7: React.FC<T> = ({t}) => {
  const g = wd(7, 'gap'),
    close = wd(7, 'Close') + 0.15,
    open = wd(7, 'Open') + 0.15,
    closed = pr(t, close, close + 0.2, ei) * (1 - pr(t, open, open + 0.18)),
    live = t > close + 0.2 && t < open,
    on = live ? 1 : 0,
    shift = onFor(t, [[close + 0.2, open]]) * 150;
  const [gx, gy] = loopPt(BOX, RIGHT);
  let v = fly(t, [[L(7) - 0.4, 960, 540, 1.02], [wd(7, 'switch') - 0.4, 1000, 540, 1.05], [g, gx - 30, gy, 2.1], [close + 0.25, gx - 30, gy, 2.25], [wd(7, 'circuit') + 0.3, 1000, 540, 1.02], [open - 0.2, 960, 530, 1.06], [open + 0.3, 1330, 600, 1.35], [wd(7, 'whole'), 960, 540, 1.04], [LE(7) + 0.6, 760, 420, 1.45]]);
  v = knock(knock(v, t, close + 0.2, 18), t, open, 14);
  const ring = pr(t, g - 0.1, g + 0.3, back) * (1 - pr(t, close - 0.1, close));
  return (
    <g>
      <Paint />
      <Harbour t={t} v={v} on={on} />
      <Layer v={v}>
        <Posts box={BOX} />
        <Circuit t={t} box={BOX} shift={shift} feel={live ? 'joy' : t > open && t < open + 1 ? 'shock' : 'wait'} doze={t > open + 1.1 ? 0.6 : 0} gap={{u: RIGHT, w: 170, closed, lever: true}} live={on} />
        <Lamp t={t} x={960} y={392} r={104} on={on} mood={live ? 'laugh' : t > open ? 'worry' : 'calm'} lx={0.8} ly={0.5} />
        <Cell t={t} x={960} y={900} w={400} mood={live ? 'happy2' : t > open ? 'worry' : 'sly'} push={live ? 1 : 0.2} pump={1} beat={live ? shift / STEP : t * 0.5} />
        <Flow t={t} shift={shift} o={live ? pr(t, close + 0.4, close + 0.8) : 0} />
        {ring > 0 && <circle cx={gx} cy={gy} r={150 * ring} fill="none" stroke={GOLD} strokeWidth={9} strokeDasharray="26 20" transform={`rotate(${t * 50} ${gx} ${gy})`} />}
        {t > close + 0.15 && t < close + 0.8 && <Sparks t={t} n={12} x={gx - 130} y={gy - 130} w={260} h={260} r={26} />}
        <Poof t={t} a={close + 0.18} x={gx} y={gy + 80} r={80} n={8} c="#fff3c8" />
        {t > open + 0.6 && <Snail t={t} x={mix(420, 800, pr(t, open + 0.6, LE(7) + 0.9, lin))} y={352} s={1.05 * popIn(t, open + 0.6)} />}
      </Layer>
      <Pop t={t} a={g} b={close - 0.05} x={560} y={540} s={150} c={GOLD}>
        a gap
      </Pop>
      <Pop t={t} a={wd(7, 'circuit') - 0.2} b={open - 0.05} x={960} y={660} s={96} c="#9ff5c8">
        closed circuit
      </Pop>
      <Pop t={t} a={open + 0.35} x={960} y={660} s={96} c="#ff9a80">
        open circuit
      </Pop>
    </g>
  );
};

/* 8  Put the switch before the lamp, or after the lamp. A gap is a gap. */
const S8: React.FC<T> = ({t}) => {
  const b = wd(8, 'before'),
    a = wd(8, 'after'),
    no = wd(8, 'no'),
    end = wd(8, 'gap'),
    end2 = wd(8, 'gap', 2);
  const left = t < a - 0.1,
    U = left ? LEFT : RIGHT,
    [lx, ly] = loopPt(BOX, LEFT),
    [rx, ry] = loopPt(BOX, RIGHT);
  const drop = pr(t, b - 0.65, b - 0.05, ei),
    trip = pr(t, a - 0.95, a - 0.1, eio),
    fx = mix(lx, rx, trip),
    fy = mix(ly, ry, trip) - Math.sin(trip * Math.PI) * 520 - (1 - drop) * 640,
    air = drop < 1 || (trip > 0 && trip < 1),
    turn = mix(270, 90, trip);
  let v = fly(t, [[L(8) - 0.3, 960, 540, 1.05], [b, 520, 600, 1.6], [a - 1.0, 520, 600, 1.6], [a - 0.5, 960, 300, 1.25], [a, 1400, 600, 1.6], [no - 0.1, 1380, 600, 1.55], [no + 0.5, 960, 540, 1.02], [LE(8) + 0.6, 960, 540, 1.08]]);
  v = knock(knock(knock(knock(v, t, b - 0.05, 14), t, a - 0.1, 14), t, end, 12), t, end2, 16);
  const flash = Math.max(0, 1 - Math.abs(t - end - 0.15) / 0.3) + Math.max(0, 1 - Math.abs(t - end2 - 0.15) / 0.3);
  return (
    <g>
      <Paint />
      <Harbour t={t} v={v} on={0} />
      <Layer v={v}>
        <Posts box={BOX} />
        <Circuit t={t} box={BOX} shift={left ? 12 : 24} feel="wait" doze={t > no ? 0.5 : 0.15} gap={{u: U, w: 170, closed: 0, lever: !air}} />
        <Lamp t={t} x={960} y={392} r={104} on={0} mood={t > no ? 'worry' : 'calm'} lx={cl((fx - 960) / 500, -1, 1)} ly={0.4} />
        <Cell t={t} x={960} y={900} w={400} mood={t > no ? 'worry' : 'sly'} lx={cl((fx - 960) / 500, -1, 1)} push={0.5} pump={1} beat={t * 0.6} />
        {air && (
          <g transform={`translate(${fx} ${fy})`}>
            {/* it travels by balloon */}
            <path d={`M0 -70Q${sn(t, 1) * 14} -130 0 -170`} stroke="#fff" strokeWidth={5} fill="none" />
            <g transform={`translate(0 -240) rotate(${sn(t, 1.2) * 7})`} stroke="#101c2e" strokeWidth={5}>
              <ellipse rx={70} ry={82} fill="url(#pCoral)" />
              <path d="M-10 82h20l-10 -14z" fill="#c93d33" />
              <ellipse cx={-24} cy={-34} rx={14} ry={22} fill="#fff" opacity=".6" stroke="none" transform="rotate(24 -24 -34)" />
            </g>
            <g transform={`rotate(${turn + sn(t, 1.1) * 6})`}>
              <Lever w={170} r={28} closed={0.6} />
            </g>
          </g>
        )}
        {flash > 0 && <circle cx={rx} cy={ry} r={110 + 60 * flash} fill="none" stroke={GOLD} strokeWidth={14 * flash} opacity={flash} />}
      </Layer>
      <Pop t={t} a={b} b={a - 0.7} x={1190} y={620} s={84}>
        before the lamp
      </Pop>
      <Pop t={t} a={a} b={no - 0.1} x={800} y={620} s={84}>
        after the lamp
      </Pop>
      <Pop t={t} a={no} b={end - 0.1} x={960} y={660} s={110} c="#ff9a80">
        still off
      </Pop>
      <Pop t={t} a={end} x={960} y={660} s={120} c={GOLD}>
        a gap is a gap
      </Pop>
    </g>
  );
};

/* 9  So what can fill a gap? */
const BOX9: Box = {x: 330, y: 400, w: 1260, h: 520, r: 120};
const GAP9 = 720;
const S9: React.FC<T> = ({t}) => {
  const [gx, gy] = loopPt(BOX9, GAP9),
    W = 270;
  const it: [string, number, boolean][] = [
    ['key', wd(9, 'key') - 0.1, true],
    ['coin', wd(9, 'coin') - 0.1, true],
    ['spoon', wd(9, 'steel') - 0.05, true],
    ['plastic', wd(9, 'Plastic') - 0.05, false],
    ['rubber', wd(9, 'rubber') - 0.15, false],
    ['wood', wd(9, 'dry') + 0.1, false],
  ];
  const last = LE(9) + 1.5,
    spans = it.map(([, a, c], i) => [a + 0.16, it[i + 1]?.[1] ?? last, c] as [number, number, boolean]);
  const live = spans.some(([a, b, c]) => c && t > a && t < b),
    on = live ? 1 : 0,
    now = it.findIndex(([, a], i) => t >= a && t < (it[i + 1]?.[1] ?? 1e9)),
    shift = onFor(t, spans.filter((s) => s[2]).map((s) => [s[0], s[1]])) * 170;
  let v = fly(t, [[L(9) - 0.4, 960, 560, 1.05], [wd(9, 'fill') - 0.1, gx - 20, 470, 1.9], [it[0][1], gx - 40, 450, 1.8], [it[1][1] + 0.3, gx - 170, 460, 1.4], [it[2][1], gx - 140, 440, 1.5], [wd(9, 'Metals'), 960, 560, 1.03], [wd(9, 'conductors') + 0.5, 960, 560, 1.05], [it[3][1] + 0.2, gx - 90, 450, 1.55], [it[5][1] + 0.3, gx - 120, 460, 1.45], [wd(9, 'insulators') - 0.1, 960, 560, 1.03], [last, 960, 560, 1.07]]);
  it.forEach(([, a]) => (v = knock(v, t, a + 0.16, 18, 0.35)));
  const shelf = (k: boolean, x: number, head: string, word: string, c: string) => (
    <g>
      <Pop t={t} a={wd(9, word) - 0.1} x={x} y={555} c={c} s={54}>
        {head}
      </Pop>
      {it
        .filter((q) => q[2] === k)
        .map(([id, a], i) => {
          const p = popIn(t, a + 0.75),
            q = pr(t, a + 0.75, a + 1.15);
          return (
            <g key={id} transform={`translate(${x - 170 + i * 170} ${700 - Math.sin(q * Math.PI) * 60 + sn(t, 2.4, i * 0.3) * 5}) scale(${p})`}>
              <circle r={74} fill="#0b1f33" fillOpacity=".72" stroke={c} strokeWidth={6} />
              <g transform={`rotate(${sn(t, 3, i * 0.2) * 5})`}>
                <Thing id={id} w={112} />
              </g>
            </g>
          );
        })}
    </g>
  );
  return (
    <g>
      <Paint />
      <Place id="canyon" v={v} d={0.4} />
      <Lit id="canyon" v={v} d={0.4} x={proj(v, 690, 230)[0]} y={proj(v, 690, 230)[1]} r={1600} on={on * 0.9} />
      <rect width={1920} height={1080} fill="#060818" opacity={0.2 * (1 - on)} />
      <g style={{mixBlendMode: 'screen'}}>
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={960 + sn(t, 11, i * 0.27) * 420 + (i - 1.5) * 260} cy={960 + (i % 2) * 60} rx={420} ry={90} fill="#8fb0d8" opacity={0.12 + 0.04 * sn(t, 4, i * 0.3)} />
        ))}
      </g>
      <Motes t={t} n={34} c="#d8e4ff" o={0.6} r={3.4} />
      <Layer v={v}>
        <Circuit t={t} box={BOX9} n={42} shift={shift} feel={live ? 'joy' : now > 2 && t < it[now][1] + 0.6 ? 'shock' : 'wait'} gap={{u: GAP9, w: W, closed: on}} live={on} />
        <Lamp t={t} x={690} y={392} r={104} on={on} mood={live ? 'laugh' : now > 2 ? 'worry' : 'calm'} lx={0.9} ly={0.4} />
        <Cell t={t} x={960} y={920} w={390} mood={live ? 'happy2' : now > 2 ? 'worry' : 'sly'} push={live ? 1 : 0.3} pump={1} beat={live ? shift / (perim(BOX9) / 42) : t * 0.6} />
        {it.map(([id, a], i) => {
          const b = it[i + 1]?.[1] ?? 1e9;
          if (t < a || t > b + 0.5) return null;
          const fall = pr(t, a, a + 0.16, ei),
            y = mix(-620, 0, fall) - Math.max(0, Math.sin(cl((t - a - 0.16) / 0.22) * Math.PI)) * 20,
            off = pr(t, b - 0.02, b + 0.48, (x) => x);
          return (
            <g key={id} transform={`translate(${gx + off * 520} ${gy + y - off * 700 + off * off * 760}) rotate(${(1 - fall) * -40 + off * 300})`}>
              <Thing id={id} w={id === 'coin' ? 290 : 306} />
            </g>
          );
        })}
        {live && [...Array(6)].map((_, i) => {
          const S = perim(BOX9) / 42,
            u = GAP9 - W / 2 + (((shift + i * S) % S) + i * S) - S;
          if (u < GAP9 - W / 2 - 8 || u > GAP9 + W / 2 + 8) return null;
          const [x, y] = loopPt(BOX9, u);
          return <Charge key={i} t={t} x={x} y={y} r={28} feel="joy" seed={i + Math.floor(shift / S) * -1 + 50} kit />;
        })}
        {it.map(([id, a, c]) => (
          <g key={id}>
            <Poof t={t} a={a + 0.16} x={gx} y={gy + 50} r={105} n={10} c={c ? '#fff3c8' : '#e9e2f2'} />
          </g>
        ))}
        {live && <Sparks t={t} n={12} x={gx - 190} y={gy - 160} w={380} h={300} r={26} />}
        {!live && now > 2 && t > it[now][1] + 0.3 && <Zap t={t} a={[gx - W / 2 - 24, gy - 40]} b={[gx - W / 2 + 30, gy - 96]} j={16} w={5} o={cl(1.2 - (t - it[now][1] - 0.3) * 1.6)} />}
        {t < it[0][1] && (
          <g transform={`translate(${gx} ${gy + 50 + sn(t, 1) * 12}) rotate(${sn(t, 1.4) * 10}) scale(${popIn(t, wd(9, 'fill'))})`}>
            <text textAnchor="middle" fontSize={160} fontWeight={800} fontFamily="Montserrat" fill={GOLD} stroke="#0b1f33" strokeWidth={26} paintOrder="stroke" strokeLinejoin="round">
              ?
            </text>
          </g>
        )}
        {shelf(true, 680, 'conductors', 'conductors', '#7ff0b8')}
        {shelf(false, 1260, 'insulators', 'insulators', '#ff9a80')}
      </Layer>
    </g>
  );
};

/* 10  One warning ... it can kill. Never experiment with that one. */
const S10: React.FC<T> = ({t}) => {
  const cell = wd(10, 'torch') - 0.4,
    wall = wd(10, 'wall') - 0.4,
    up = wd(10, 'hundred'),
    kill = wd(10, 'kill'),
    never = wd(10, 'Never');
  const g = pr(t, up, wd(10, 'stronger') + 0.1, eio),
    H = 860,
    base = 985,
    angry = pr(t, up, kill, lin),
    small = (H * 1.5) / 230;
  let v = fly(t, [[L(10) - 0.4, 960, 540, 1.06], [cell, 330, 830, 2.1], [wall - 0.1, 330, 830, 2.15], [wall + 0.5, 1150, 560, 1.22], [up, 1130, 560, 1.28], [up + 0.9, 900, 540, 1.02], [kill - 0.1, 940, 540, 1.04], [kill + 0.15, 1080, 520, 1.4], [never - 0.1, 1080, 520, 1.45], [never + 0.4, 980, 540, 1.02], [LE(10) + 0.6, 980, 540, 1.06]]);
  v = knock(knock(v, t, kill, 40, 0.9), t, never, 16);
  const k = Math.floor(t / 2.6),
    q = t - k * 2.6 - rnd(k) * 1.2,
    bolt = Math.max(q > 0 && q < 0.32 ? (rnd(Math.floor(t * 22)) > 0.35 ? 0.42 : 0.1) : 0, t > kill && t < kill + 0.35 ? 0.6 : 0),
    bx = 640,
    top = base - H * g;
  const stop = t > never - 0.12;
  return (
    <g>
      <Paint />
      <Place id="hall" v={v} d={0.5}>
        <clipPath id="pane">
          <path d="M100 230Q180 60 270 230V800H100Z" />
        </clipPath>
        <g clipPath="url(#pane)">
          <Rain t={t} n={50} x0={90} x1={290} y0={80} y1={800} o={0.6} />
        </g>
        <Glow x={1000} y={330} r={330 + 14 * sn(t, 0.9)} c="#ffcf80" o={0.4 + 0.08 * sn(t, 0.37)} />
      </Place>
      <rect width={1920} height={1080} fill="#cfe4ff" opacity={bolt} style={{mixBlendMode: 'screen'}} />
      <rect width={1920} height={1080} fill="#8a0f1e" opacity={0.34 * pr(t, kill - 0.1, kill + 0.2) * (0.85 + 0.15 * sn(t, 0.9))} />
      <Layer v={v}>
        <ellipse cx={1590} cy={1040} rx={130} ry={15} fill="#0a0608" opacity=".5" />
        <Kid t={t} id={stop ? 'stop' : 'think'} x={1590 + (t > kill && !stop ? 40 : 0)} y={1046} gh={790 * (stop ? 1 + 0.12 * (1 - pr(t, never - 0.12, never + 0.25, back)) : 1)} a={angry && !stop ? sn(t, 0.3) * 0.7 * angry : 0} mood={stop ? 'worry' : t > up ? 'shock' : 'calm'} lx={stop ? 0 : -0.9} ly={-0.1} />
        {/* true to scale: 1.5 against 230 */}
        <rect x={120} y={base} width={1100} height={16} rx={8} fill="#1a1014" opacity=".7" />
        <g opacity={pr(t, cell - 0.2, cell + 0.1)}>
          <rect x={235} y={base - small} width={190} height={small} fill="#7ff0b8" />
          <Cell t={t} x={330} y={base - small - 62} w={270} mood={t > up ? 'shock' : 'happy2'} lx={0.8} push={0.3} beat={t} />
        </g>
        {g > 0 && (
          <g>
            <rect x={bx - 95} y={top} width={190} height={H * g} fill="#e0562f" stroke="#3a0f08" strokeWidth={6} />
            <rect x={bx - 80} y={top + 8} width={44} height={Math.max(0, H * g - 16)} fill="#ffb08a" opacity=".6" />
            {[0, 1, 2].map((i) => (
              <Zap key={i} t={t} a={[bx - 70 + i * 60, base]} b={[bx + 40 - i * 50, top]} seed={i * 9} j={56} w={6} o={cl(g * 2)} />
            ))}
            <Sparks t={t} n={10} x={bx - 180} y={top - 80} w={360} h={200} r={34} c="#ffe25a" />
          </g>
        )}
        {t > wall && (
          <g>
            <Glow x={1060} y={500} r={520} c="#ff5a30" o={angry * 0.6} />
            <Socket t={t} x={1060} y={510} s={1.15 * popIn(t, wall) * (1 + angry * 0.2)} angry={angry} />
            {angry > 0 &&
              [0, 1, 2, 3, 4, 5].map((i) => {
                const a = i * 1.05 + 0.4;
                return <Zap key={i} t={t} a={[1060 + Math.cos(a) * 210, 510 + Math.sin(a) * 230]} b={[1060 + Math.cos(a) * (260 + 170 * angry), 510 + Math.sin(a) * (270 + 150 * angry)]} seed={i * 5} j={34} w={6} o={cl(angry * 1.6)} />;
              })}
          </g>
        )}
        <Cross t={t} a={never + 0.15} x={1060} y={510} s={190} />
      </Layer>
      <Pop t={t} a={cell + 0.15} b={wall - 0.1} x={1130} y={390} s={104} c="#9ff5c8">
        1.5 volts
      </Pop>
      <Pop t={t} a={cell + 0.45} b={wall - 0.1} x={1130} y={500} s={56}>
        a gentle push
      </Pop>
      {t > up && t < kill - 0.05 && (
        <Pop t={t} a={up} b={kill - 0.05} x={1270} y={140} s={130} c="#ffb08a">
          {`${Math.round(mix(1.5, 230, g))} volts`}
        </Pop>
      )}
      <Pop t={t} a={kill - 0.05} b={never - 0.1} x={960} y={150} s={170} c="#ff6a55">
        IT CAN KILL
      </Pop>
      <Pop t={t} a={never} x={960} y={140} s={98} c="#ffd9cf">
        never experiment with it
      </Pop>
    </g>
  );
};

/* 11  So the next time a torch obeys you at once ... one small step together. */
const S11: React.FC<T> = ({t}) => {
  const click = wd(11, 'obeys'),
    win = wd(11, 'nothing') - 0.2,
    ran = wd(11, 'ran'),
    crowd = wd(11, 'patient') - 0.3,
    step = wd(11, 'step'),
    out = wd(11, 'together') + 0.35;
  const swing = t > out ? 0 : kf(t, [[click + 0.2, 0], [click + 0.8, -9], [click + 1.6, 8], [click + 2.2, 0]]);
  const [lx, ly] = lens(BX, BY, BH),
    p = pr(t, win - 0.1, win + 0.5, ei) * (1 - pr(t, out, out + 0.45, eo));
  const v = t < out - 0.3
    ? fly(t, [[L(11) - 0.4, 930, 500, 1.4], [click, 930, 480, 1.5], [click + 0.7, 1040, 540, 1.04], [win - 0.45, 1040, 530, 1.08], [win + 0.25, lx - 40, ly, 13]])
    : fly(t, [[out - 0.1, lx - 40, ly, 7], [out + 0.6, 960, 540, 1.05], [out + 3, 960, 520, 1.12]]);
  const [ix, iy] = proj(v, lx - 40, ly);
  const move = pr(t, step - 0.08, step + 0.42, eio),
    hop = Math.sin(Math.PI * cl((t - step + 0.08) / 0.5)) * 24;
  const cv = knock(fly(t, [[win, 820, 780, 1.9], [win + 0.8, 960, 660, 1.14], [crowd, 960, 660, 1.1], [step - 0.4, 1000, 740, 1.4], [step + 0.5, 960, 660, 1.12]]), t, step + 0.42, 26);
  const gx = mix(-200, 1240, pr(t, win + 0.1, ran + 0.35, lin));
  return (
    <g>
      <Paint />
      {p < 1 && <Night t={t} v={v} on={t > click ? 1 : 0} mood={t > click ? 'happy2' : 'calm'} swing={swing} lx={0.7} ly={swing / 12} cheer={t > out ? out : undefined} />}
      <Iris id="i11" x={ix} y={iy} p={p}>
        <Cavern t={t} x={move * 150} v={cv}>
          <Layer v={cv}>
            <Crowd
              t={t}
              x={move * 60}
              feel="wait"
              go={t > step - 0.1 && t < step + 0.42 ? 0.9 : 0}
              pace={2}
              hop={() => hop}
              mood={(_, seed) => (t > step - 0.08 ? 'joy' : t > crowd && rnd(seed) < 0.55 * pr(t, crowd, crowd + 1.2) ? 'sleep' : 'wait')}
              look={() => (t < crowd ? cl((gx - 960) / 700, -1, 1) : 0.4)}
            />
            {t < crowd && t < ran + 0.45 && (
              <g opacity={0.9}>
                {[3, 2, 1].map((i) => (
                  <g key={i} opacity={0.16 * (4 - i)}>
                    <Walker t={t} x={gx - i * 60} y={1040} r={66} go={1} pace={3.4} feel="shock" cap seed={7} />
                  </g>
                ))}
                <Walker t={t} x={gx} y={1040} r={70} go={1} pace={3.4} feel="shock" cap seed={7} />
              </g>
            )}
            <Poof t={t} a={ran + 0.42} x={1240} y={930} r={170} n={11} c="#fff3d0" />
            {t > crowd - 0.2 && <Snail t={t} x={1230} y={1052} s={2.1 * popIn(t, crowd - 0.2)} go={0.12} mood={t > step ? 'wow' : 'nap'} />}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Poof key={i} t={t} a={step + 0.4} x={120 + i * 340} y={1012} r={80} n={6} c="#ffe0b0" />
            ))}
          </Layer>
          <Cross t={t} a={ran + 0.15} b={crowd - 0.2} x={960} y={300} s={130} />
          <Pop t={t} a={step} b={out + 0.1} x={960} y={190} s={130} c={GOLD}>
            one small step
          </Pop>
        </Cavern>
      </Iris>
      <Confetti t={t} a={out + 0.15} x={960} y={420} n={90} v={1700} life={3.4} />
      <Recap
        t={t}
        a={LE(11) + 1.7}
        rows={[
          'A wire is already full of charges.',
          'The cell pushes them all at once: a current.',
          'Current needs a complete, closed circuit.',
          'A switch opens or closes a gap in the circuit.',
          'Metals conduct. Plastic, rubber, dry wood do not.',
        ]}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, from: ['#ffd23a', 1300, 520]},
  {C: S3, from: ['#ffe9b8', 1330, 520]},
  {C: S4, from: ['#c8712c', 960, 700]},
  {C: S5, k: 'zoom'},
  {C: S6, from: ['#ffe9b8', 960, 560]},
  {C: S7, from: ['#ff5a45', 960, 600]},
  {C: S8, k: 'cut'},
  {C: S9, k: 'dis'},
  {C: S10, from: ['#3a1218', 960, 540]},
  {C: S11, from: ['#0f2038', 960, 540]},
];
