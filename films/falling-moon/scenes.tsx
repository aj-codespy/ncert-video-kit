// "Why Doesn't the Moon Fall Down?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, GOLD, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Rays, Spark, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {AQUA, Air, Apple, Arr, CBall, COBALT, CORAL, Card, Cushion, Dash, Earth, Gauge, INK, Kid, LEMON, MoonC, Magnifier, Notes, NotToScale, Paint, Plane, Pull, RED, Rod, Sandwich, Scissors, Space, Speedo, Station, Stumps, Tanvi, Watch, at, popIn, type BallMood} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** a camera that stays inside its painting (so things pinned to the painting stay pinned) */
const cam = (t: number, stops: [number, number, number, number][], drift = 1): View => {
  const v = fly(t, stops, drift),
    z = Math.max(1.03, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {cx: cl(v.cx, 960 - X, 960 + X), cy: cl(v.cy, 540 - Y, 540 + Y), z, r: 0};
};
/** the same, but never showing the bottom 4% of a painting (plain, orchard) */
const camLow = (t: number, stops: [number, number, number, number][], drift = 1): View => {
  const v = cam(t, stops, drift);
  return {...v, cy: Math.min(v.cy, 1034 - 540 / v.z)};
};
/** a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />}
    </g>
  );
/** where a horizontally launched ball is after tau seconds */
const fallAt = (tau: number, x0: number, y0: number, vx: number, g: number): [number, number] => [x0 + vx * tau, y0 + 0.5 * g * tau * tau];
/** flashes of cameras in the stands */
const Flashes: React.FC<{t: number; n?: number; y0?: number; y1?: number}> = ({t, n = 14, y0 = 640, y1 = 900}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const k = Math.floor(t * 2.2 + rnd(i) * 7),
        q = (t * 2.2 + rnd(i) * 7) % 1;
      return q < 0.25 ? <Spark key={i} x={rnd(i * 3 + k * 11) * 1920} y={mix(y0, y1, rnd(i * 5 + k * 7))} r={14 * Math.sin((q / 0.25) * Math.PI)} c="#ffffff" /> : null;
    })}
  </g>
);
/** speed lines that rush past */
const Rush: React.FC<{t: number; o?: number; dir?: number; n?: number; c?: string; y0?: number; y1?: number; v?: number}> = ({t, o = 1, dir = -1, n = 12, c = '#ffffff', y0 = 120, y1 = 960, v = 1.6}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      {[...Array(n)].map((_, i) => {
        const q = (t * (v + rnd(i) * 0.8) + rnd(i * 3)) % 1,
          x = dir < 0 ? 2100 - q * 2600 : -200 + q * 2600;
        return <rect key={i} x={x} y={mix(y0, y1, rnd(i * 7))} width={160 + 200 * rnd(i)} height={6} rx={3} fill={c} opacity={0.6 * Math.sin(q * Math.PI)} />;
      })}
    </g>
  );

/* 0  Tanvi is about to bowl the fastest ball in history ... hit the stumps behind her. */
const S0: React.FC<T> = ({t}) => {
  const jump = wd(0, 'She') - 0.05,
    fw = wd(0, 'forwards'),
    swing = wd(0, 'And'),
    stp = wd(0, 'stumps'),
    beh = wd(0, 'behind');
  const run = t < jump,
    rx = kf(t, [[0, -80], [jump, 930]], lin),
    bob = run ? Math.abs(Math.sin(t * Math.PI * 3.2)) * 22 : 0,
    air = run ? 0 : 110 + sn(t, 1.6) * 8;
  const v = knock(
    cam(t, [[0, 420, 640, 1.32], [jump - 0.6, 1060, 600, 1.26], [jump + 0.2, 1180, 560, 1.34], [swing, 1200, 560, 1.36], [swing + 0.9, 640, 640, 1.38], [LE(0) + 0.6, 660, 660, 1.42]]),
    t, beh, 8);
  const sx = 430,
    sy = 990,
    look = run ? cl((rx - sx) / 300, -1, 1) : 1;
  const arrow = pr(t, fw - 0.1, fw + 0.4, eo);
  const back_ = pr(t, stp - 0.3, stp + 0.6, eo);
  return (
    <g>
      <Paint />
      <Place id="stadium" v={v} d={1}>
        <Flashes t={t} />
        <Glow x={1250} y={172} r={70} c="#ffffff" o={0.35 + 0.1 * sn(t, 2)} />
      </Place>
      <Layer v={v}>
        <Stumps t={t} x={sx} y={sy} s={0.95} face={t > beh ? 'shock' : t > swing + 0.6 ? 'worry' : 'calm'} lx={look} shake={t > beh ? 1 : 0} />
        {run ? (
          <g>
            {[1, 2, 3].map((i) => (
              <g key={i} opacity={0.12 * (4 - i)}>
                <Kid t={t} id="run" x={rx - i * 46} y={1030 - bob} gh={640} mood="sly" lx={0.8} a={-4} />
              </g>
            ))}
            <Tanvi t={t} id="run" x={rx} y={1030 - bob} gh={640} mood={t > wd(0, 'fastest') ? 'sly' : 'calm'} lx={0.8} a={-4} shadow={0.22} />
          </g>
        ) : (
          <g>
            <ellipse cx={1000} cy={1030} rx={130 - air * 0.3} ry={16} fill="#1b4a2a" opacity={0.25} />
            <Tanvi t={t} id="leap" x={1000} y={1030 - air} gh={640} mood={t > beh ? 'happy2' : 'sly'} lx={0.9} ly={-0.1} shadow={0} />
          </g>
        )}
        {arrow > 0 && <Arr a={[1140, 760]} b={[1140 + 520 * arrow, 760]} c={LEMON} w={26} />}
        {back_ > 0 && (
          <g>
            <Dash t={t} d={`M${-180} 860L${mix(-180, 330, back_)} 860`} c={RED} w={9} />
            {back_ > 0.95 && <Arr a={[300, 860]} b={[372, 860]} c={RED} w={14} />}
          </g>
        )}
      </Layer>
      <Rush t={t} o={run ? 0.7 : 0.35} />
      <Motes t={t} n={30} c="#fffbe0" o={0.5} />
      <Pop t={t} a={wd(0, 'fastest')} b={jump + 0.1} x={960} y={160} s={104} c={LEMON}>
        FASTEST EVER
      </Pop>
      <Pop t={t} a={fw} b={swing + 0.3} x={1500} y={300} s={92} c="#ffffff">
        forwards
      </Pop>
      <Pop t={t} a={stp} x={proj(v, sx, 0)[0]} y={200} s={150} c={CORAL} r={-6}>
        ?!
      </Pop>
    </g>
  );
};

/* 1  To do that, she needs to understand one thing. The Moon ... So why does it not fall? */
const S1: React.FC<T> = ({t}) => {
  const moon = wd(1, 'Moon'),
    dive = wd(1, 'hangs') - 0.1,
    away = wd(1, 'away'),
    noth = wd(1, 'Nothing'),
    why = wd(1, 'why'),
    fall = wd(1, 'fall');
  const v = cam(t, [[L(1) - 0.4, 760, 640, 1.18], [wd(1, 'understand'), 800, 620, 1.24], [moon, 860, 600, 1.24], [moon + 0.8, 1210, 320, 1.55], [dive + 0.4, 1240, 300, 1.58]]);
  const [mx, my] = proj(v, 1250, 172),
    p = pr(t, dive - 0.05, dive + 0.6, ei);
  const sv = fly(t, [[dive, 1300, 360, 1.5], [dive + 1, 1100, 520, 1.05], [away, 1080, 540, 1.02], [noth, 1300, 400, 1.35], [why, 1300, 420, 1.4], [LE(1) + 0.6, 1180, 480, 1.18]]);
  const k = pr(t, dive + 0.6, away, eio),
    km = Math.round(k * 384000),
    kmS = String(km).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const e0: [number, number] = [470, 860],
    m0: [number, number] = [1420, 350],
    tip: [number, number] = [mix(e0[0], m0[0] - 110, k), mix(e0[1], m0[1] + 40, k)];
  const snip1 = wd(1, 'holding'),
    snip2 = wd(1, 'it', 2);
  const sc = pr(t, noth - 0.3, noth + 0.3, eo) * (1 - pr(t, why, why + 0.4, ei));
  const open = t < snip1 ? 1 : t < snip1 + 0.15 ? 0 : t < snip2 ? 1 : t < snip2 + 0.15 ? 0 : 1;
  const wob = t > fall ? sn(t, 0.25) * 6 * cl((t - fall) * 3) : 0;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Place id="stadium" v={v} d={1}>
            <Flashes t={t} n={8} />
            <Glow x={1250} y={172} r={60 + 30 * pr(t, moon, moon + 0.6)} c="#ffffff" o={0.3 + 0.5 * pr(t, moon, moon + 0.6)} />
          </Place>
          <Layer v={v}>
            <Tanvi t={t} id="stand" x={720} y={1300} gh={940} mood={t > moon ? 'shock' : t > wd(1, 'understand') ? 'sly' : 'happy2'} lx={t > moon ? 0.7 : 0.2} ly={t > moon ? -1 : 0} shadow={0} />
          </Layer>
          <Motes t={t} n={24} o={0.5} />
          <Pop t={t} a={wd(1, 'one')} b={moon} x={1380} y={300} s={96} c={LEMON}>
            one thing
          </Pop>
        </g>
      )}
      <Iris id="i1" x={mx} y={my} p={p}>
        <Space t={t} v={sv} />
        <Layer v={sv}>
          <Earth t={t} x={e0[0]} y={e0[1] + 120} r={360} spin={2} t0={L(1)} lon={70} />
          {k > 0 && (
            <g>
              <path d={`M${e0[0]} ${e0[1]}L${tip[0]} ${tip[1]}`} stroke={INK} strokeWidth={20} strokeLinecap="round" />
              <path d={`M${e0[0]} ${e0[1]}L${tip[0]} ${tip[1]}`} stroke={LEMON} strokeWidth={13} strokeLinecap="round" />
              <path d={`M${e0[0]} ${e0[1]}L${tip[0]} ${tip[1]}`} stroke={INK} strokeWidth={13} strokeDasharray="3 37" />
              <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${(Math.atan2(m0[1] - e0[1], m0[0] - e0[0]) * 180) / Math.PI})`}>
                <rect x={-30} y={-24} width={60} height={48} rx={10} fill="url(#pLemon)" stroke={INK} strokeWidth={4} />
              </g>
            </g>
          )}
          <g transform={`rotate(${wob} ${m0[0]} ${m0[1] - 300})`}>
            {sc > 0 && (
              <g>
                <path d={`M${m0[0]} ${m0[1] - 130}V${m0[1] - 560}`} stroke="#ffffff" strokeWidth={4} strokeDasharray="10 14" opacity={0.7 * sc} />
                <Scissors x={m0[0] + 90 + 300 * (1 - sc)} y={m0[1] - 210} s={1.1} open={open} a={180} />
                {t > snip1 && t < snip1 + 0.5 && <Spark x={m0[0]} y={m0[1] - 210} r={40 * (1 - (t - snip1) * 2)} c="#ffffff" />}
                {t > snip2 && t < snip2 + 0.5 && <Spark x={m0[0]} y={m0[1] - 210} r={40 * (1 - (t - snip2) * 2)} c="#ffffff" />}
              </g>
            )}
            <MoonC t={t} x={m0[0]} y={m0[1]} r={120} mood={t > fall ? 'shock' : t > noth ? 'calm' : 'serene'} look={t > why ? -0.6 : 0} />
          </g>
        </Layer>
        {t > dive + 0.6 && (
          <Card t={t} a={dive + 0.7} b={noth - 0.1} x={960} y={150} s={70}>
            {`${kmS} km`}
          </Card>
        )}
        <Pop t={t} a={snip2 + 0.1} b={why} x={proj(sv, m0[0], 0)[0] - 380} y={proj(sv, 0, m0[1] - 210)[1] + 20} s={70} c="#ffffff">
          nothing
        </Pop>
        <Pop t={t} a={why} x={proj(sv, m0[0], 0)[0] - 330} y={proj(sv, 0, m0[1])[1] + 40} s={230} c={CORAL} r={-8}>
          ?
        </Pop>
        <NotToScale t={t} a={dive + 0.8} b={noth} />
      </Iris>
    </g>
  );
};

/* 2  Start with an ordinary ball ... Fast or slow, it falls just as quickly. */
const B2 = {g: 233, T: 1.25, vs: 360, vf: 800};
const S2: React.FC<T> = ({t}) => {
  const t1 = wd(2, 'gravity') + 0.47,
    t2 = wd(2, 'faster') - 0.3,
    look = wd(2, 'look'),
    rw = look + 0.15,
    rp = wd(2, 'Fast') - 0.32,
    land = rp + B2.T * 2;
  const gh = 600,
    TX = 300,
    TY = 920;
  const [hx, hy] = at('release', TX, TY, gh, 890, 662);
  const gy = 898;
  const pose = t < t1 - 0.25 ? 'run' : t < t2 - 0.45 ? 'release' : t < t2 - 0.08 ? 'leap' : 'release';
  const runX = kf(t, [[L(2) - 0.4, -80], [t1 - 0.25, TX]], lin),
    bob = pose === 'run' ? Math.abs(Math.sin(t * Math.PI * 3)) * 18 : 0;
  // where each ball is, before the replay
  const ballOf = (t0: number, vx: number, stop: number): [number, number, number] => {
    const tau = t - t0;
    if (tau < B2.T) {
      const [x, y] = fallAt(Math.max(0, tau), hx, hy, vx, B2.g);
      return [x, y, tau * 900];
    }
    const lx = hx + vx * B2.T,
      q = tau - B2.T,
      bx = lx + Math.min(q, 0.6) * vx * 0.25 * (1 - Math.min(q, 0.6) / 1.2),
      by = gy - Math.max(0, Math.sin((q / 0.42) * Math.PI)) * 34 * (q < 0.42 ? 1 : 0);
    return [Math.min(bx, stop), by, B2.T * 900 + q * 200];
  };
  const rewind = pr(t, rw, rw + 0.9, eio);
  const inReplay = t > rp;
  const tau = cl((t - rp) / 2, 0, B2.T);
  const v = camLow(t, [[L(2) - 0.4, 700, 640, 1.3], [t1, 640, 640, 1.34], [t1 + 1.6, 820, 640, 1.32], [t2, 760, 640, 1.3], [t2 + 1.3, 1020, 640, 1.24], [look, 1000, 640, 1.24], [rw + 0.8, 960, 640, 1.34], [land, 960, 640, 1.36], [LE(2) + 0.6, 980, 640, 1.38]]);
  const ghosts = [0, 0.25, 0.5, 0.75, 1, 1.25];
  const balls = (): React.ReactNode => {
    if (inReplay) {
      const [sx, sy] = fallAt(tau, hx, hy, B2.vs, B2.g),
        [fx, fy] = fallAt(tau, hx, hy, B2.vf, B2.g),
        done = t > land;
      return (
        <g>
          {ghosts
            .filter((g) => g <= tau + 1e-6)
            .map((g) => {
              const [ax, ay] = fallAt(g, hx, hy, B2.vs, B2.g),
                [bx, by] = fallAt(g, hx, hy, B2.vf, B2.g);
              return (
                <g key={g}>
                  <path d={`M${hx - 60} ${ay}H${bx + 60}`} stroke={INK} strokeWidth={9} strokeDasharray="14 10" opacity={0.35} />
                  <path d={`M${hx - 60} ${ay}H${bx + 60}`} stroke={LEMON} strokeWidth={5} strokeDasharray="14 10" />
                  <circle cx={ax} cy={ay} r={20} fill={RED} opacity={0.4} stroke={INK} strokeWidth={2} />
                  <circle cx={bx} cy={by} r={20} fill={RED} opacity={0.4} stroke={INK} strokeWidth={2} />
                </g>
              );
            })}
          <CBall t={t} x={sx} y={done ? gy : sy} r={26} spin={tau * 500} mood={done ? 'shock' : 'calm'} look={done ? 1 : 0.4} lookY={done ? 0 : 0.6} seed={21} squash={done ? 0.1 * cl(1 - (t - land) * 4) : 0} />
          <CBall t={t} x={fx} y={done ? gy : fy} r={26} spin={tau * 900} mood={done ? 'shock' : 'grit'} look={done ? -1 : 0.8} seed={22} squash={done ? 0.1 * cl(1 - (t - land) * 4) : 0} />
        </g>
      );
    }
    const a = ballOf(t1, B2.vs, hx + B2.vs * B2.T + 40),
      b = ballOf(t2, B2.vf, hx + B2.vf * B2.T + 70),
      back1 = (p: [number, number, number]): [number, number] => [mix(p[0], hx, rewind), mix(p[1], hy, rewind) - Math.sin(rewind * Math.PI) * 60];
    const A = back1(a),
      B = back1(b);
    return (
      <g>
        {t > t1 && <CBall t={t} x={A[0]} y={A[1]} r={26} spin={a[2]} mood={t > t1 + B2.T + 0.2 ? 'happy' : 'calm'} look={0.6} seed={21} trail={t < t1 + B2.T ? 0.25 : 0} />}
        {t > t2 && <CBall t={t} x={B[0]} y={B[1]} r={26} spin={b[2]} mood="grit" look={0.8} seed={22} trail={t < t2 + B2.T ? 0.45 : 0} />}
      </g>
    );
  };
  const flag = (x: number, n: string, a: number) =>
    t > a && t < rw ? (
      <g transform={`translate(${x} ${gy + 14}) scale(${popIn(t, a)})`}>
        <path d="M0 0V-110" stroke={INK} strokeWidth={6} />
        <path d="M0 -110L60 -92L0 -74Z" fill={n === '1' ? AQUA : CORAL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
    ) : null;
  return (
    <g>
      <Paint />
      <Place id="plain" v={v} d={1} />
      <Layer v={v}>
        {flag(hx + B2.vs * B2.T + 40, '1', t1 + B2.T)}
        {flag(hx + B2.vf * B2.T + 70, '2', t2 + B2.T)}
        <Tanvi t={t} id={pose} x={pose === 'run' ? runX : TX} y={TY - bob - (pose === 'leap' ? 60 : 0)} gh={gh} mood={inReplay ? 'shock' : pose === 'run' ? 'sly' : 'happy2'} lx={0.8} ly={inReplay ? 0.5 : 0} shadow={0.2} />
        {balls()}
        <Poof t={t} a={t1 + B2.T} x={hx + B2.vs * B2.T} y={gy + 10} r={60} n={8} c="#f3e8c8" />
        <Poof t={t} a={t2 + B2.T} x={hx + B2.vf * B2.T} y={gy + 10} r={70} n={8} c="#f3e8c8" />
        <Poof t={t} a={land} x={hx + B2.vs * B2.T} y={gy + 10} r={60} n={8} c="#ffffff" />
        <Poof t={t} a={land} x={hx + B2.vf * B2.T} y={gy + 10} r={60} n={8} c="#ffffff" />
        {t > t1 + 0.15 && t < t1 + B2.T && (() => {
          const [x, y] = fallAt(t - t1, hx, hy, B2.vs, B2.g);
          return <Arr a={[x, y + 26]} b={[x, y + 96]} c={LEMON} w={12} />;
        })()}
      </Layer>
      {rewind > 0 && rewind < 1 && (
        <g opacity={Math.sin(rewind * Math.PI) * 0.7}>
          {[...Array(8)].map((_, i) => (
            <rect key={i} x={0} y={((i * 140 + t * 900) % 1200) - 60} width={1920} height={10} fill="#ffffff" opacity={0.5} />
          ))}
        </g>
      )}
      <Pop t={t} a={wd(2, 'gravity')} b={t1 + B2.T + 0.5} x={proj(v, hx + 200, 0)[0]} y={proj(v, 0, hy - 140)[1]} s={74} c={LEMON}>
        gravity
      </Pop>
      <Pop t={t} a={look} b={rp} x={960} y={160} s={88} c="#ffffff">
        replay
      </Pop>
      {inReplay && (
        <g>
          <Card t={t} a={rp + 0.3} x={proj(v, hx + B2.vs * 0.6, 0)[0]} y={proj(v, 0, hy - 110)[1]} s={46} c={AQUA}>
            slow
          </Card>
          <Card t={t} a={rp + 0.5} x={proj(v, hx + B2.vf * 0.95, 0)[0]} y={proj(v, 0, hy - 110)[1]} s={46} c={CORAL}>
            fast
          </Card>
          <Pop t={t} a={land} x={1300} y={300} s={92} c={LEMON}>
            same drop
          </Pop>
        </g>
      )}
      <Motes t={t} n={22} c="#fffbe0" o={0.45} />
    </g>
  );
};

/* 3  In the first second, any ball falls about five metres ... Five metres. */
const S3: React.FC<T> = ({t}) => {
  const go = wd(3, 'first') - 0.05,
    SL = 2.45,
    five = wd(3, 'five'),
    side = wd(3, 'does'),
    rem = wd(3, 'Remember') - 0.25,
    five2 = wd(3, 'five', 2);
  const Y0 = 170,
    H = 620,
    X0 = 260,
    g = 2 * H;
  const speeds = [0, 380, 800];
  const tau = cl((t - go) / SL, 0, 1),
    tau4 = cl((t - side - 0.1) / 1.6, 0, 1);
  const v = cam(t, [[L(3) - 0.4, 900, 520, 1.06], [go, 820, 460, 1.06], [five, 820, 470, 1.08], [side, 880, 470, 1.05], [side + 1.7, 980, 470, 1.04], [rem - 0.1, 980, 470, 1.06]]);
  const p2 = pr(t, rem, rem + 0.5, ei);
  const v2 = camLow(t, [[rem, 1180, 560, 1.3], [rem + 0.8, 1120, 540, 1.22], [LE(3) + 0.6, 1100, 540, 1.2]]);
  const [wx, wy] = at('stand', 1180, 1240, 980, 398, 540);
  const stick = pr(t, five2 - 0.4, five2 + 0.1, eio);
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <g>
          <Place id="stadium" v={v} d={1}>
            <Flashes t={t} n={10} />
          </Place>
          <Layer v={v}>
            <path d={`M${X0 - 80} ${Y0}H1860`} stroke="#ffffff" strokeWidth={5} strokeDasharray="16 12" opacity={0.9} />
            <path d={`M${X0 - 80} ${Y0 + H}H1860`} stroke={LEMON} strokeWidth={6} strokeDasharray="16 12" opacity={pr(t, five - 0.2, five + 0.3)} />
            {speeds.map((vx, i) => {
              const [x, y] = fallAt(tau, X0, Y0, vx, g);
              return (
                <g key={i}>
                  {[0.2, 0.4, 0.6, 0.8]
                    .filter((q) => q < tau)
                    .map((q) => {
                      const [a, b] = fallAt(q, X0, Y0, vx, g);
                      return <circle key={q} cx={a} cy={b} r={22} fill={RED} opacity={0.3} stroke={INK} strokeWidth={2} />;
                    })}
                  <Rod t={t} x={x + 58} y={Y0 + H} h={H * pr(t, five + i * 0.12, five + 0.5 + i * 0.12, eo)} w={26} label={i === 2 ? '5 m' : ''} o={t > five ? 1 : 0} />
                  <CBall t={t} x={x} y={y} r={26} spin={tau * 700 * (i + 1)} mood={tau >= 1 ? 'happy' : i === 2 ? 'grit' : 'calm'} lookY={tau < 1 ? 0.7 : 0} seed={30 + i} trail={tau < 1 && vx > 0 ? 0.15 + i * 0.12 : 0} />
                </g>
              );
            })}
            {t > side && (() => {
              const [x, y] = fallAt(tau4, X0, Y0, 1500, g);
              return (
                <g>
                  {[0.2, 0.4, 0.6, 0.8]
                    .filter((q) => q < tau4)
                    .map((q) => {
                      const [a, b] = fallAt(q, X0, Y0, 1500, g);
                      return <circle key={q} cx={a} cy={b} r={22} fill={RED} opacity={0.3} stroke={INK} strokeWidth={2} />;
                    })}
                  <Rod t={t} x={x + 58} y={Y0 + H} h={H * pr(t, side + 1.75, side + 2.2, eo)} w={26} label="" o={tau4 >= 1 ? 1 : 0} />
                  <CBall t={t} x={x} y={y} r={26} spin={tau4 * 2000} mood={tau4 >= 1 ? 'wink' : 'grit'} seed={34} trail={tau4 < 1 ? 0.8 : 0} />
                </g>
              );
            })()}
          </Layer>
          <Watch t={t} x={1700} y={250} r={110} q={t > side ? tau4 : tau} label={`${(t > side ? tau4 : tau).toFixed(1)} s`} />
          <Pop t={t} a={side + 0.2} b={rem} x={1100} y={980} s={84} c="#ffffff">
            faster still
          </Pop>
        </g>
      )}
      <Iris id="i3" x={proj(v, 1300, Y0 + H)[0]} y={proj(v, 1300, Y0 + H)[1]} p={p2} c={LEMON}>
        <Place id="plain" v={v2} d={1} />
        <Layer v={v2}>
          <Tanvi t={t} id="stand" x={1180} y={1240} gh={980} mood={t > five2 ? 'happy2' : 'sly'} lx={0.6} ly={0.4} shadow={0} />
          <g transform={`translate(${mix(1400, wx, stick)} ${mix(380, wy, stick)}) rotate(${mix(-14, 8, stick) + (t > five2 + 0.1 ? sn(t, 0.6) * 2 : 0)}) scale(${mix(1.7, 0.55, stick)})`}>
            <rect x={-80} y={-48} width={160} height={96} rx={28} fill={LEMON} stroke={INK} strokeWidth={6} />
            <Txt x={0} y={22} s={64} c={INK}>
              5 m
            </Txt>
          </g>
        </Layer>
        {t > five2 && t < five2 + 1.2 && [0, 1, 2, 3, 4].map((i) => <Spark key={i} x={proj(v2, wx, wy)[0] + Math.cos(i * 1.3) * (60 + (t - five2) * 90)} y={proj(v2, wx, wy)[1] + Math.sin(i * 1.3) * (60 + (t - five2) * 90)} r={22 * (1 - (t - five2) / 1.2)} c="#fff6c0" />)}
        <Motes t={t} n={20} o={0.5} />
      </Iris>
    </g>
  );
};

/* 4  Now for the ground. It looks flat. It is not ... the ground has dropped by five metres. */
const S4: React.FC<T> = ({t}) => {
  const flat = wd(4, 'flat'),
    not = wd(4, 'not'),
    earth = wd(4, 'Earth'),
    curves = wd(4, 'curves'),
    go = wd(4, 'Go'),
    drop = wd(4, 'dropped');
  const v = camLow(t, [[L(4) - 0.4, 820, 760, 1.42], [flat, 860, 740, 1.5], [not, 880, 740, 1.52], [not + 0.6, 960, 560, 1.06]]);
  const out = pr(t, not + 0.15, earth - 0.1, eio);
  // the globe: from a cap that fills the screen to a whole ball
  const R = mix(9000, 470, out),
    cy = 760 + R;
  const tilt = not < t ? sn(t, 0.18) * 14 * cl(1 - (t - not) * 1.5) : 0;
  const bubble = t < not ? sn(t, 2.2) * 3 : t < not + 0.9 ? kf(t, [[not, 0], [not + 0.25, 50], [not + 0.5, -40], [not + 0.9, 46]]) : 46;
  const sideP = pr(t, go - 0.4, go + 0.3, eio);
  const L8 = 1150 * pr(t, go + 0.1, wd(4, 'line'), eio),
    Rg = 2400,
    gx = 380,
    gy = 640,
    yAt = (x: number) => gy + Rg - Math.sqrt(Math.max(0, Rg * Rg - (x - gx) ** 2)),
    rod = pr(t, drop - 0.2, drop + 0.4, eo);
  const sv = camLow(t, [[go - 0.4, 900, 420, 1.15], [go + 1.2, 900, 440, 1.1], [drop, 980, 460, 1.12], [LE(4) + 0.6, 1000, 470, 1.14]]);
  const ev = fly(t, [[not, 960, 540, 1], [LE(4), 960, 540, 1.06]]);
  return (
    <g>
      <Paint />
      {sideP < 1 && (
        <g>
          {out < 1 && <Place id="plain" v={v} d={1} />}
          {out > 0 && (
            <g opacity={pr(t, not + 0.15, not + 0.7)}>
              <Space t={t} v={ev} />
              <Layer v={ev}>
                <Earth t={t} x={960} y={cy} r={R} lat={-58} lon={80} spin={1.5} t0={L(4)} detail={R < 3000} />
                {out > 0.6 && (
                  <g opacity={pr(t, earth - 0.4, earth)}>
                    <Kid t={t} id="stand" x={960} y={cy - R + 4} gh={110} mood="happy2" />
                    <path d={`M${960 - 380} ${cy - R}H${960 + 380}`} stroke={LEMON} strokeWidth={6} opacity={pr(t, curves, curves + 0.4)} />
                    {[-1, 1].map((d) => {
                      const q = pr(t, curves, curves + 0.8, eo),
                        a = (d * q * 0.7) / 1;
                      return <path key={d} d={`M960 ${cy - R}A${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${960 + Math.sin(a) * R} ${cy - Math.cos(a) * R}`} stroke={CORAL} strokeWidth={10} fill="none" strokeLinecap="round" opacity={q > 0 ? 1 : 0} />;
                    })}
                  </g>
                )}
              </Layer>
            </g>
          )}
          {out < 1 && (
            <g opacity={1 - pr(t, not + 0.3, not + 0.7)}>
              <Layer v={v}>
                <g transform={`translate(880 905) rotate(${tilt}) scale(1.5)`} strokeLinejoin="round">
                  <ellipse cx={8} cy={30} rx={210} ry={14} fill="#1b4a2a" opacity={0.25} />
                  <rect x={-200} y={-30} width={400} height={60} rx={14} fill="url(#pLemon)" stroke={INK} strokeWidth={5} />
                  <rect x={-90} y={-18} width={180} height={36} rx={18} fill="#c4fff7" stroke={INK} strokeWidth={4} />
                  <path d="M-26 -18V18M26 -18V18" stroke={INK} strokeWidth={3} />
                  <g transform={`translate(${bubble} 0)`}>
                    <ellipse rx={22} ry={12} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
                    <circle cx={-6} cy={-2} r={2.4} fill={INK} />
                    <circle cx={6} cy={-2} r={2.4} fill={INK} />
                  </g>
                </g>
              </Layer>
              <Pop t={t} a={flat} b={not} x={960} y={220} s={110} c={AQUA}>
                flat
              </Pop>
              <Pop t={t} a={not} b={not + 0.7} x={960} y={220} s={140} c={CORAL} r={-6}>
                NOT!
              </Pop>
            </g>
          )}
          <Pop t={t} a={curves} b={go - 0.3} x={960} y={150} s={86} c="#ffffff">
            the Earth is a ball
          </Pop>
        </g>
      )}
      <Iris id="i4" x={960} y={140} p={sideP} c={LEMON}>
        <Place id="plain" v={sv} d={1} />
        <Layer v={sv}>
          <path d={`M${gx - Rg} ${gy + Rg}A${Rg} ${Rg} 0 0 1 ${gx + Rg} ${gy + Rg}Z`} fill="#3f9c48" />
          <circle cx={gx} cy={gy + Rg} r={Rg} fill="url(#pLand)" stroke={INK} strokeWidth={6} />
          <circle cx={gx} cy={gy + Rg} r={Rg - 40} fill="none" stroke="#c9a06a" strokeWidth={50} opacity={0.6} />
          {[...Array(26)].map((_, i) => {
            const a = -0.55 + i * 0.045,
              x = gx + Math.sin(a) * Rg,
              y = gy + Rg - Math.cos(a) * Rg;
            return <path key={i} d={`M${x} ${y}l${-6 + sn(t, 1.4, i * 0.1) * 3} -22M${x + 10} ${y}l${4 + sn(t, 1.2, i * 0.13) * 3} -18`} stroke="#2f7a3a" strokeWidth={5} strokeLinecap="round" transform={`rotate(${(a * 180) / Math.PI} ${x} ${y})`} />;
          })}
          <Kid t={t} id="stand" x={gx} y={gy + 2} gh={260} mood={t > drop ? 'shock' : 'happy2'} lx={0.8} />
          {L8 > 2 && (
            <g strokeLinejoin="round">
              <rect x={gx + 30} y={gy - 30} width={L8} height={30} rx={6} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
              {[...Array(Math.floor(L8 / 140) + 1)].map((_, i) => (
                <g key={i}>
                  <path d={`M${gx + 30 + i * 140} ${gy - 30}v16`} stroke={INK} strokeWidth={4} />
                  <Txt x={gx + 30 + i * 140} y={gy - 44} s={26} c={INK}>
                    {String(i)}
                  </Txt>
                </g>
              ))}
              <Txt x={gx + 30 + 1120} y={gy - 44} s={26} c={INK} o={L8 > 1120 ? 1 : 0}>
                8
              </Txt>
            </g>
          )}
          {rod > 0 && <Rod t={t} x={gx + 30 + 1120} y={gy - 14 + (yAt(gx + 1150) - gy + 14) * rod} h={(yAt(gx + 1150) - gy + 14) * rod} w={30} label="5 m" side={-1} />}
        </Layer>
        <Card t={t} a={wd(4, 'eight')} x={proj(sv, gx + 600, 0)[0]} y={proj(sv, 0, gy - 120)[1]} s={64}>
          8 km
        </Card>
        <NotToScale t={t} a={go + 0.6} x={1600} y={120} />
      </Iris>
    </g>
  );
};

/* 5  Five metres. And five metres. You can see where this is going. */
const S5: React.FC<T> = ({t}) => {
  const a1 = wd(5, 'Five') - 0.2,
    a2 = wd(5, 'five', 2) - 0.2,
    see = wd(5, 'see'),
    go = wd(5, 'going');
  const v = cam(t, [[L(5) - 0.4, 960, 560, 1.16], [a2, 960, 540, 1.2], [see, 960, 520, 1.3], [go, 960, 480, 1.34], [LE(5) + 0.6, 960, 300, 1.4]]);
  const y1 = kf(t, [[a1, -500], [a1 + 0.35, 760], [a1 + 0.5, 730], [a1 + 0.65, 760]], lin),
    y2 = kf(t, [[a2, -500], [a2 + 0.35, 760], [a2 + 0.5, 730], [a2 + 0.65, 760]], lin);
  const shake = t > see ? Math.sin((t - see) * 22) * 0.18 * cl(1 - (t - see - 0.8) * 2) : 0;
  const meet = pr(t, see - 0.3, see + 0.1);
  const x1 = mix(640, 862, meet),
    x2 = mix(1280, 1058, meet);
  const front = t > go - 0.1;
  return (
    <g>
      <Paint />
      <Place id="clouds" v={v} d={1} />
      <Layer v={v}>
        {t > a1 && (
          <g>
            <ellipse cx={x1 + 10} cy={772} rx={90} ry={14} fill="#5b7fd0" opacity={0.25} />
            <Rod t={t} x={x1} y={y1} h={430} w={56} label="" mood={front ? 'happy' : t > see ? 'happy' : 'calm'} arm={t > see - 0.3 ? 0.55 + shake : -1} armL={0.1} />
            <CBall t={t} x={x1} y={y1 - 430 - 40} r={32} mood={front ? 'wink' : 'happy'} seed={41} look={1} />
            <Card t={t} a={a1 + 0.3} x={x1 - 200} y={540} s={54} c={RED}>
              5 m
            </Card>
          </g>
        )}
        {t > a2 && (
          <g>
            <ellipse cx={x2 + 10} cy={772} rx={90} ry={14} fill="#5b7fd0" opacity={0.25} />
            <Rod t={t} x={x2} y={y2} h={430} w={56} label="" c={AQUA} mood={front ? 'happy' : t > see ? 'happy' : 'calm'} arm={0.1} armL={t > see - 0.3 ? 0.55 - shake : -1} />
            <path d={`M${x2 - 70} ${y2 - 430 - 66}A140 140 0 0 1 ${x2 + 70} ${y2 - 430 - 66}`} stroke="#3f9c48" strokeWidth={22} fill="none" strokeLinecap="round" />
            {[-40, -10, 20, 48].map((d) => (
              <path key={d} d={`M${x2 + d} ${y2 - 430 - 78 - Math.cos(d / 140) * 6}l-4 -16`} stroke="#2f7a3a" strokeWidth={5} strokeLinecap="round" />
            ))}
            <Card t={t} a={a2 + 0.3} x={x2 + 200} y={540} s={54} c="#14998f">
              5 m
            </Card>
          </g>
        )}
        {t > see && t < see + 1 && <Poof t={t} a={see} x={960} y={430} r={60} n={8} c="#ffffff" />}
      </Layer>
      <Rays x={960} y={460} n={14} r={900} c="#fffbe0" o={0.25 * pr(t, see, see + 0.4)} a={t * 8} />
      <Motes t={t} n={26} c="#ffffff" o={0.6} />
      <Pop t={t} a={see + 0.15} x={960} y={190} s={200} c={LEMON}>
        =
      </Pop>
    </g>
  );
};


/* 6  So Tanvi climbs the tallest mountain ever imagined ... And she bowls at eight kilometres a second. */
const S6: React.FC<T> = ({t}) => {
  const c0 = L(6) - 0.32,
    top = wd(6, 'up') - 0.15,
    air = wd(6, 'air'),
    bw = wd(6, 'And') - 0.1,
    rel = wd(6, 'bowls') + 0.25,
    eight = wd(6, 'eight');
  // the climb: a zigzag up a drawn mountain, in front of the painted clouds
  const path: [number, number][] = [[760, 2300], [1180, 1900], [820, 1500], [1160, 1100], [860, 700], [1100, 300], [960, -40]];
  const u = pr(t, c0 + 0.2, top, (x) => x) * (path.length - 1),
    i0 = Math.min(path.length - 2, Math.floor(u)),
    f = u - i0,
    px = mix(path[i0][0], path[i0 + 1][0], f),
    py = mix(path[i0][1], path[i0 + 1][1], f),
    goR = path[i0 + 1][0] > path[i0][0];
  const cv: View = {cx: 960, cy: py - 120, z: 1, r: 0};
  const bg = cam(t, [[c0, 960, 640, 1.2], [top, 960, 420, 1.12]], 0.5);
  const p2 = pr(t, top - 0.2, top + 0.4, ei);
  const pose = t < bw ? 'stand' : t < rel ? 'leap' : 'release';
  const v = cam(t, [[top, 900, 520, 1.32], [air, 820, 560, 1.22], [bw, 840, 560, 1.18], [rel, 880, 540, 1.2], [rel + 0.4, 920, 560, 1.16], [LE(6) + 0.6, 960, 540, 1.14]]);
  const TX = 640,
    TY = 860,
    gh = 400;
  const [hx, hy] = at('release', TX, TY, gh, 890, 662);
  const fly_ = t - rel;
  const kms = cl((t - eight + 0.3) / 1.1) * 8;
  const planeX = mix(-500, 2400, pr(t, c0 + 1.2, c0 + 3.6, lin));
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <g>
          <Place id="clouds" v={bg} d={1} />
          <Layer v={cv}>
            <path d="M300 2600L620 1800L700 1300L820 600L900 100L960 -80L1020 100L1100 600L1220 1300L1300 1800L1620 2600Z" fill="url(#pRock)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <path d="M900 100L960 -80L1020 100L990 80L960 120L930 70Z" fill="#ffffff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d={'M' + path.map((q) => q.join(' ')).join('L')} stroke="#f7e6c4" strokeWidth={22} fill="none" strokeLinejoin="round" opacity={0.85} />
            {[...Array(10)].map((_, i) => (
              <path key={i} d={`M${700 + rnd(i) * 520} ${2300 - i * 240}l${30 + rnd(i * 3) * 40} ${-50}`} stroke="#8a6a80" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
            ))}
            <Kid t={t} id="run" x={px} y={py - Math.abs(Math.sin(t * Math.PI * 4)) * 8} gh={170} flip={!goR} mood="sly" lx={0.8} />
          </Layer>
          <Air t={t} n={40} y0={0} y1={1080} o={cl((py - 300) / 1600)} />
          <Plane t={t} x={planeX} y={460} s={0.9} look={-1} />
          <Clouds_ t={t} k={py} />
          <Pop t={t} a={wd(6, 'tallest')} b={top} x={960} y={150} s={84} c="#ffffff">
            tallest mountain ever
          </Pop>
        </g>
      )}
      <Iris id="i6" x={960} y={200} p={p2} c="#ffffff">
        <Place id="peak" v={v} d={1} />
        <Layer v={v}>
          <Tanvi t={t} id={pose} x={TX} y={TY - (pose === 'leap' ? 50 : 0)} gh={gh} mood={pose === 'stand' ? 'happy2' : 'sly'} lx={pose === 'stand' ? 0.4 : 0.9} shadow={0.25} />
          {t < rel + 0.05 && (
            <g opacity={1 - pr(t, air, air + 1.2)}>
              {[...Array(7)].map((_, i) => {
                const dx = sn(t, 2 + i * 0.3, i * 0.2) * 20 + (t - top) * (i % 2 ? 50 : -50);
                return <circle key={i} cx={TX - 220 + i * 70 + dx} cy={TY - 120 - (i % 3) * 70 + (t - top) * 40} r={14} fill="#dff4ff" stroke="#7fb8e8" strokeWidth={3} />;
              })}
            </g>
          )}
          {fly_ > 0 && (
            <g>
              <Glow x={hx} y={hy} r={160 * cl(1 - fly_ * 1.5)} c="#fff6c0" />
              <path d={`M${hx} ${hy}L${hx + Math.min(fly_ * 4200, 1700)} ${hy + Math.min(fly_, 0.4) ** 2 * 20}`} stroke={LEMON} strokeWidth={14 * cl(1 - fly_ * 0.4)} strokeLinecap="round" opacity={0.85 * cl(1 - (fly_ - 0.8) * 0.8)} />
              <path d={`M${hx} ${hy}L${hx + Math.min(fly_ * 4200, 1700)} ${hy}`} stroke="#ffffff" strokeWidth={5 * cl(1 - fly_ * 0.4)} strokeLinecap="round" opacity={0.9 * cl(1 - (fly_ - 0.8) * 0.8)} />
              <CBall t={t} x={hx + fly_ * 4200} y={hy + fly_ * fly_ * 20} r={22} spin={fly_ * 3000} mood="grit" seed={60} trail={1} />
            </g>
          )}
        </Layer>
        <Card t={t} a={air} b={bw} x={proj(v, TX + 300, 0)[0]} y={proj(v, 0, TY - 330)[1]} s={64} c={COBALT}>
          no air
        </Card>
        {t > eight - 0.5 && <Speedo t={t} x={1420} y={220} v={kms.toFixed(1)} s={pr(t, eight - 0.5, eight - 0.15, back)} />}
        <Rush t={t} o={fly_ > 0 ? cl(1 - (fly_ - 1) * 0.8) * 0.7 : 0} dir={-1} />
        <NotToScale t={t} a={top + 0.4} />
        <Motes t={t} n={20} c="#ffffff" o={0.5} />
      </Iris>
    </g>
  );
};
/** clouds that rush down past the camera while it climbs */
const Clouds_: React.FC<{t: number; k: number}> = ({t, k}) => (
  <g>
    {[...Array(6)].map((_, i) => {
      const y = ((((rnd(i * 3) * 1800 - k * (0.8 + rnd(i) * 0.6)) % 1800) + 1800) % 1800) - 300;
      return (
        <g key={i} transform={`translate(${rnd(i * 7) * 1920} ${y}) scale(${1.4 + rnd(i * 2)})`} fill="#ffffff" opacity={0.75}>
          <ellipse rx={190} ry={40} />
          <ellipse cx={-70} cy={-30} rx={90} ry={50} />
          <ellipse cx={40} cy={-50} rx={110} ry={62} />
          <ellipse cx={130} cy={-18} rx={80} ry={36} />
        </g>
      );
    })}
  </g>
);

/* 7  The ball falls five metres. And the ground curves away ... An orbit is a fall that keeps on missing. */
const RG = 2600,
  RO = RG + 170,
  DL = 0.3;
const S7: React.FC<T> = ({t}) => {
  const f1 = wd(7, 'falls') - 0.3,
    g1 = wd(7, 'curves'),
    f2 = wd(7, 'falls', 2) - 0.2,
    g2 = wd(7, 'curves', 2),
    wide = wd(7, 'falling') - 0.35,
    never = wd(7, 'never'),
    orbit = wd(7, 'orbit'),
    keep = wd(7, 'An', 2) - 0.1,
    miss = wd(7, 'missing');
  const th = pr(t, f1, f1 + 1.1) * DL + pr(t, f2, f2 + 0.9) * DL; // how far round the ball has gone (radians)
  const C: [number, number] = [960, 470 + RO];
  const rot = (-th * 180) / Math.PI;
  const step = (k: number, a: number, gr: number) => {
    // tangent from the start of step k, the ball's fall, and the ground's fall
    const a0 = k * DL,
      sx = C[0] + Math.sin(a0) * RO,
      sy = C[1] - Math.cos(a0) * RO,
      L_ = RO * Math.tan(DL),
      ex = sx + Math.cos(a0) * L_,
      ey = sy + Math.sin(a0) * L_,
      bx = C[0] + Math.sin(a0 + DL) * RO,
      by = C[1] - Math.cos(a0 + DL) * RO,
      gx = C[0] + Math.sin(a0 + DL) * RG,
      gy = C[1] - Math.cos(a0 + DL) * RG,
      h = RO - RG;
    // the flat ground: where the ground would be if the Earth were flat (h below the tangent)
    const flat: [number, number] = [ex + (gx - ex) * (h / Math.hypot(gx - ex, gy - ey)), ey + (gy - ey) * (h / Math.hypot(gx - ex, gy - ey))];
    return (
      <g key={k}>
        <Dash t={t} d={`M${sx} ${sy}L${mix(sx, ex + Math.cos(a0) * 160, a)} ${mix(sy, ey + Math.sin(a0) * 160, a)}`} c="#ffffff" w={7} />
        <Dash t={t} d={`M${sx + Math.sin(a0) * h} ${sy + Math.cos(a0) * h}L${mix(sx + Math.sin(a0) * h, flat[0] + Math.cos(a0) * 160, a)} ${mix(sy + Math.cos(a0) * h, flat[1] + Math.sin(a0) * 160, a)}`} c="#c4fff7" w={5} o={gr} />
        {a >= 1 && (
          <g>
            <g transform={`rotate(${((a0 + DL) * 180) / Math.PI} ${bx} ${by})`}>
              <Rod t={t} x={bx - 30} y={by} h={Math.hypot(bx - ex, by - ey) * pr(t, k ? f2 + 0.6 : f1 + 0.8, k ? f2 + 1 : f1 + 1.2, eo)} w={22} label="5 m" side={-1} />
            </g>
            {gr > 0 && (
              <g transform={`rotate(${((a0 + DL) * 180) / Math.PI} ${gx} ${gy})`}>
                <Rod t={t} x={gx + 30} y={gy} h={Math.hypot(gx - flat[0], gy - flat[1]) * gr} w={22} label="5 m" c={AQUA} />
              </g>
            )}
          </g>
        )}
      </g>
    );
  };
  const p2 = pr(t, wide - 0.1, wide + 0.6, eio);
  const v = fly(t, [[L(7) - 0.4, 960, 520, 1.05], [f1 + 1.2, 980, 520, 1.0], [g1 + 1.2, 960, 560, 1.02], [wide - 0.1, 960, 560, 1.0]]);
  // the whole Earth: one lap, then the circle shines
  const E: [number, number] = [960, 600],
    er = 300,
    orR = 370,
    lapA = pr(t, wide + 0.2, orbit, lin) * Math.PI * 2 + pr(t, orbit, LE(7) + 2, lin) * Math.PI * 1.1,
    bxW = E[0] + Math.sin(lapA) * orR,
    byW = E[1] - Math.cos(lapA) * orR;
  const wv = fly(t, [[wide, 960, 560, 1.6], [wide + 0.9, 960, 560, 1.0], [orbit, 960, 580, 1.0], [keep, 960, 590, 1.08], [LE(7) + 0.6, 980, 600, 1.16]]);
  const ring = pr(t, orbit - 0.3, orbit + 0.3);
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <g>
          <Space t={t} v={v} />
          <Layer v={v}>
            <g transform={`rotate(${rot} ${C[0]} ${C[1]})`}>
              <circle cx={C[0]} cy={C[1]} r={RG + 60} fill="#c9f0ff" opacity={0.35} />
              <circle cx={C[0]} cy={C[1]} r={RG} fill="url(#pLand)" stroke={INK} strokeWidth={6} />
              {[...Array(40)].map((_, i) => {
                const a = -0.4 + i * 0.03,
                  x = C[0] + Math.sin(a) * RG,
                  y = C[1] - Math.cos(a) * RG;
                return <ellipse key={i} cx={x} cy={y + 30} rx={40 + rnd(i) * 40} ry={14} fill={i % 3 ? '#3f9c48' : '#2a8fe8'} opacity={0.5} transform={`rotate(${(a * 180) / Math.PI} ${x} ${y})`} />;
              })}
              <path d={`M${C[0] - 140} ${C[1] - RG + 6}L${C[0] - 30} ${C[1] - RO + 4}H${C[0] + 30}L${C[0] + 140} ${C[1] - RG + 6}Z`} fill="url(#pRock)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <Kid t={t} id="release" x={C[0] - 20} y={C[1] - RO + 6} gh={60} />
              {step(0, pr(t, f1 - 0.4, f1 + 0.2), pr(t, g1 - 0.2, g1 + 0.5, eo))}
              {t > f2 - 0.5 && step(1, pr(t, f2 - 0.4, f2 + 0.2), pr(t, g2 - 0.2, g2 + 0.5, eo))}
              {/* the ball, kept at the top of the screen */}
              <g transform={`rotate(${-rot} ${C[0]} ${C[1]})`}>
                <CBall t={t} x={C[0]} y={C[1] - RO} r={34} spin={t * 900} mood={t > g1 ? 'happy' : 'grit'} look={0.6} lookY={0.5} trail={0.6} seed={70} />
              </g>
            </g>
          </Layer>
          <Card t={t} a={f1 + 0.9} b={f1 + 2.2} x={1500} y={170} s={56} c={RED}>
            ball falls
          </Card>
          <Card t={t} a={g1} b={g1 + 1.8} x={1500} y={170} s={56} c="#14998f">
            ground falls away
          </Card>
          <NotToScale t={t} a={L(7)} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Space t={t} v={wv} />
          <Layer v={wv}>
            <circle cx={E[0]} cy={E[1]} r={orR} fill="none" stroke={LEMON} strokeWidth={14 * ring} opacity={0.9 * ring} />
            <Glow x={E[0]} y={E[1]} r={orR * 1.25} c="#fff6c0" o={0.35 * ring} />
            {[...Array(18)].map((_, i) => {
              const a0 = (i * Math.PI * 2) / 18;
              if (a0 > lapA) return null;
              const sx = E[0] + Math.sin(a0) * orR,
                sy = E[1] - Math.cos(a0) * orR,
                L_ = orR * Math.tan(Math.PI / 18),
                ex = sx + Math.cos(a0) * L_,
                ey = sy + Math.sin(a0) * L_,
                a1 = a0 + Math.PI / 9,
                tx = E[0] + Math.sin(a1) * orR,
                ty = E[1] - Math.cos(a1) * orR;
              return (
                <g key={i} opacity={1 - ring * 0.6}>
                  <path d={`M${sx} ${sy}L${ex} ${ey}`} stroke="#ffffff" strokeWidth={5} strokeDasharray="10 8" />
                  <Arr a={[ex, ey]} b={[mix(ex, tx, 0.85), mix(ey, ty, 0.85)]} c={CORAL} w={7} />
                </g>
              );
            })}
            <Earth t={t} x={E[0]} y={E[1]} r={er} lat={12} lon={60} spin={3} t0={wide} id="w7" />
            <path d={`M${E[0] - 40} ${E[1] - er + 8}L${E[0] - 8} ${E[1] - orR + 6}H${E[0] + 8}L${E[0] + 40} ${E[1] - er + 8}Z`} fill="url(#pRock)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d={`M${mix(E[0], bxW, er / orR)} ${mix(E[1], byW, er / orR)}L${bxW} ${byW}`} stroke={AQUA} strokeWidth={10} strokeLinecap="round" opacity={pr(t, never - 0.3, never) * (1 - pr(t, orbit, orbit + 0.4))} />
            <CBall t={t} x={bxW} y={byW} r={30} spin={t * 900} mood={t > keep ? 'wink' : t > never ? 'shock' : 'grit'} look={-Math.sin(lapA)} lookY={Math.cos(lapA)} trail={0.5} dir={(lapA * 180) / Math.PI} seed={71} />
          </Layer>
          <Pop t={t} a={never} b={orbit - 0.2} x={960} y={110} s={72} c="#ffffff">
            never any closer
          </Pop>
          <Pop t={t} a={orbit} b={keep} x={960} y={120} s={130} c={LEMON}>
            ORBIT
          </Pop>
          <Card t={t} a={wd(7, 'fall')} x={960} y={120} s={66}>
            a fall that keeps missing
          </Card>
          <NotToScale t={t} a={wide + 0.5} />
        </g>
      )}
    </g>
  );
};

/* 8  What pulls it? Gravitation. Every mass pulls on every other mass ... That is Newton's law. */
const S8: React.FC<T> = ({t}) => {
  const pull = wd(8, 'pulls'),
    grav = wd(8, 'Gravitation'),
    every = wd(8, 'Every'),
    dbl = wd(8, 'Double'),
    dpl = wd(8, 'double', 2) + 0.05,
    but = wd(8, 'But'),
    far = wd(8, 'twice'),
    qtr = wd(8, 'quarter'),
    law = wd(8, 'That') - 0.2;
  const E: [number, number] = [960, 600];
  const lapA = Math.PI * 1.1 + pr(t, L(8) - 0.4, every, lin) * 1.2,
    bx = E[0] + Math.sin(lapA) * mix(370, 440, pr(t, L(8) - 0.4, pull)),
    by = E[1] - Math.cos(lapA) * mix(370, 440, pr(t, L(8) - 0.4, pull));
  const v = fly(t, [[L(8) - 0.4, 980, 600, 1.16], [grav, 900, 600, 1.3], [every, 960, 560, 0.62], [dbl - 0.4, 960, 560, 0.58]]);
  const p2 = pr(t, dbl - 0.55, dbl - 0.05, eio);
  // the web of pulls
  const things: [number, number][] = [[960, 600], [1700, 200], [bx, by], [230, 180], [380, 1060], [1620, 1030]];
  const web = pr(t, every, every + 1, eo);
  // the cushions
  const two = pr(t, dbl + 0.1, dbl + 0.5, back) * (1 - pr(t, but - 0.1, but + 0.3, ei));
  const dist = mix(520, 1040, pr(t, far - 0.1, far + 0.7, eio));
  const k = 1 * (1 + two) * (520 / dist) ** 2;
  const lv = fly(t, [[dbl - 0.5, 900, 560, 1.12], [dbl + 0.6, 900, 540, 1.06], [far, 960, 540, 1.0], [qtr + 0.3, 1060, 560, 0.94], [law, 1060, 560, 0.94], [LE(8) + 0.6, 1060, 540, 1.0]]);
  const ax = 520,
    bx2 = ax + dist;
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <g>
          <Space t={t} v={v} />
          <Layer v={v}>
            {web > 0 &&
              things.map((a, i) =>
                things.slice(i + 1).map((b, j) => <Pull key={`${i}-${j}`} t={t + i * 0.1} a={a} b={b} k={0.22 + (i === 0 ? 0.25 : 0)} n={10} o={web * 0.9} />),
              )}
            <Pull t={t} a={E} b={[bx, by]} k={0.9 * pr(t, pull - 0.2, pull + 0.3)} n={12} />
            <circle cx={E[0]} cy={E[1]} r={370} fill="none" stroke={LEMON} strokeWidth={8} opacity={0.6} />
            <Earth t={t} x={E[0]} y={E[1]} r={300} lat={12} lon={84} spin={2} t0={L(8)} id="w8" />
            <CBall t={t} x={bx} y={by} r={30} spin={t * 900} mood={t > pull ? 'shock' : 'grit'} look={-1} seed={80} squash={0.08 * Math.max(0, sn(t, 0.3))} />
            <g opacity={web}>
              <MoonC t={t} x={1700} y={200} r={110} mood="calm" look={-1} />
              <Apple t={t} x={230} y={180} r={70} mood="shock" />
              <Sandwich x={380} y={1060} s={1.6} a={sn(t, 2) * 8} />
              <Kid t={t} id="stand" x={1620} y={1120} gh={240} mood="happy2" lx={-0.6} />
            </g>
          </Layer>
          <Pop t={t} a={grav} b={every + 0.2} x={960} y={150} s={110} c={LEMON}>
            GRAVITATION
          </Pop>
          <Card t={t} a={wd(8, 'mass')} b={dbl - 0.5} x={960} y={140} s={62}>
            every mass pulls every mass
          </Card>
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Space t={t} v={lv} />
          <Layer v={lv}>
            <Pull t={t} a={[ax + 110, 640]} b={[bx2 - 110, 640]} k={cl(k / 2)} n={16} />
            <Cushion t={t} x={ax} y={640} w={240} mood={k > 1.5 ? 'laugh' : k < 0.4 ? 'worry' : 'calm'} lx={1} label="m" seed={1} squash={0.05 * Math.max(0, sn(t, 0.4))} />
            <Cushion t={t} x={bx2} y={640} w={240} c="url(#pCoral)" mood={k > 1.5 ? 'laugh' : k < 0.4 ? 'worry' : 'calm'} lx={-1} label="m" seed={2} />
            {two > 0.01 && <Cushion t={t} x={bx2} y={mix(-200, 470, two)} w={240} c="url(#pCoral)" mood="happy2" lx={-1} label="m" seed={3} />}
          </Layer>
          <Gauge t={t} x={1580} y={250} r={120} q={k / 2} marks={['0', '1', '2']} />
          <Card t={t} a={dpl} b={but} x={1580} y={460} s={70} c={CORAL}>
            × 2
          </Card>
          <Card t={t} a={qtr} b={law + 0.2} x={1580} y={460} s={70} c={COBALT}>
            ¼
          </Card>
          <Card t={t} a={wd(8, 'far')} b={law + 0.2} x={proj(lv, (ax + bx2) / 2, 0)[0]} y={proj(lv, 0, 880)[1]} s={56}>
            twice as far
          </Card>
          {t > law && (
            <g transform={`translate(760 230) scale(${popIn(t, law)}) rotate(${sn(t, 3) * 1.2})`}>
              <rect x={-420} y={-110} width={840} height={220} rx={40} fill="#0b1a5c" opacity={0.2} transform="translate(10 14)" />
              <rect x={-420} y={-110} width={840} height={220} rx={40} fill="#ffffff" stroke={INK} strokeWidth={8} />
              <Txt x={0} y={34} s={96} c={INK}>
                F = G m M / r²
              </Txt>
              <rect x={-400} y={56} width={800 * pr(t, law, law + 0.9, lin)} height={10} rx={5} fill={LEMON} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* 9  The Moon is sixty times further ... The Moon falls just over one millimetre. */
const S9: React.FC<T> = ({t}) => {
  const sixty = wd(9, 'sixty'),
    you = wd(9, 'you'),
    so = wd(9, 'So') - 0.3,
    s2 = wd(9, 'sixty', 2),
    weak = wd(9, 'weaker'),
    one = wd(9, 'In') - 0.3,
    apple = wd(9, 'apple'),
    moon = wd(9, 'Moon', 2) - 0.3,
    mm = wd(9, 'millimetre');
  const R = 24,
    ex = 160,
    ey = 600,
    mx = ex + 60 * R,
    climb = pr(t, sixty - 0.3, you - 0.2, eio);
  const v = fly(t, [[L(9) - 0.4, ex + 60, ey, 3.2], [sixty, ex + 60, ey, 3.0], [mix(sixty, you, 0.5), (ex + mx) / 2, ey, 1.6], [you - 0.2, mx - 80, ey, 2.2], [you + 0.5, 880, ey - 60, 1.0], [wd(9, 'pull') - 0.2, ex + 260, ey - 120, 2.2], [wd(9, 'out'), ex + 260, ey - 120, 2.3], [wd(9, 'there') + 0.3, mx - 260, ey - 100, 2.3], [one, mx - 240, ey - 100, 2.4]]);
  const p2 = pr(t, one - 0.1, one + 0.5, ei);
  const grid = pr(t, s2, weak + 0.3, lin);
  const ov = camLow(t, [[one, 900, 640, 1.2], [apple, 860, 640, 1.16], [moon, 900, 620, 1.16], [moon + 1, 1240, 330, 1.5], [LE(9) + 0.6, 1270, 320, 1.52]]);
  const fallT = cl((t - apple + 0.25) / 1.8, 0, 1),
    ay = 420 + 540 * fallT * fallT;
  const lens = pr(t, moon + 0.6, moon + 1.1, back);
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <g>
          <Space t={t} v={v} />
          <Layer v={v}>
            <path d={`M${ex} ${ey}H${mx}`} stroke="#ffffff" strokeWidth={4} strokeDasharray="6 10" opacity={0.7} />
            <path d={`M${ex} ${ey}H${mix(ex, mx, climb)}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
            <path d={`M${ex} ${ey}H${mix(ex, mx, climb)}`} stroke={LEMON} strokeWidth={8} strokeLinecap="round" />
            {[...Array(61)].map((_, i) =>
              i / 60 <= climb + 1e-6 ? (
                <g key={i}>
                  <path d={`M${ex + i * R} ${ey - (i % 10 ? 10 : 22)}V${ey + (i % 10 ? 10 : 22)}`} stroke={INK} strokeWidth={i % 10 ? 3 : 5} />
                  {i % 10 === 0 && i > 0 && (
                    <Txt x={ex + i * R} y={ey + 64} s={34} c="#ffffff">
                      {String(i)}
                    </Txt>
                  )}
                </g>
              ) : null,
            )}
            <Earth t={t} x={ex} y={ey} r={R} detail={false} id="w9" />
            <Kid t={t} id="stand" x={ex} y={ey - R + 1} gh={10} />
            <MoonC t={t} x={mx} y={ey} r={36} mood={t > s2 ? 'shock' : 'calm'} look={-1} />
            {t > so && (
              <g>
                <Arr a={[ex, ey - 150]} b={[ex, ey - R - 4]} c={LEMON} w={12 * pr(t, so, so + 0.3, back)} />
                <circle cx={mx} cy={ey - 62} r={16 * pr(t, wd(9, 'there'), wd(9, 'there') + 0.3, back)} fill="none" stroke="#ffffff" strokeWidth={2} />
                <Arr a={[mx, ey - 64]} b={[mx, ey - 59]} c={LEMON} w={1} o={t > wd(9, 'there') ? 1 : 0} />
              </g>
            )}
          </Layer>
          <Card t={t} a={sixty + 0.3} b={so} x={960} y={150} s={70}>
            {`${Math.max(1, Math.round(climb * 60))} × as far`}
          </Card>
          {t > s2 - 0.1 && (
            <g transform={`translate(560 380) scale(${popIn(t, s2 - 0.1)})`}>
              <defs>
                <pattern id="g60" width={6} height={6} patternUnits="userSpaceOnUse" x={-180} y={-180}>
                  <rect width={4.6} height={4.6} rx={1} fill={COBALT} />
                </pattern>
              </defs>
              <rect x={-200} y={-200} width={400} height={470} rx={26} fill="#ffffff" stroke={INK} strokeWidth={6} />
              <rect x={-180} y={-180} width={360} height={360 * grid} fill="url(#g60)" />
              {grid > 0.02 && <rect x={-180} y={-180} width={4.6} height={4.6} fill={RED} />}
              {grid > 0.02 && <circle cx={-177.7} cy={-177.7} r={14} fill="none" stroke={RED} strokeWidth={3} />}
              <Txt x={0} y={238} s={50} c={INK}>
                {`60 × 60 = 3600`}
              </Txt>
            </g>
          )}
          <Pop t={t} a={weak} b={one} x={1260} y={150} s={84} c={LEMON}>
            3600 × weaker
          </Pop>
        </g>
      )}
      <Iris id="i9" x={960} y={540} p={p2} c={LEMON}>
        <Place id="orchard" v={ov} d={1} />
        <Layer v={ov}>
          <path d="M1000 372Q994 392 1000 400" stroke="#6a3a1a" strokeWidth={6} fill="none" />
          <ellipse cx={1006} cy={992} rx={40 * (0.5 + fallT * 0.5)} ry={8} fill="#2a5a1a" opacity={0.3} />
          <Apple t={t} x={1000} y={ay} r={34} mood={fallT > 0 && fallT < 1 ? 'shock' : fallT >= 1 ? 'worry' : 'calm'} a={fallT * 50} />
          <Rod t={t} x={1090} y={990} h={570 * pr(t, apple + 0.6, apple + 1.2, eo)} w={28} label="5 m" o={1 - pr(t, moon + 0.1, moon + 0.6)} />
        </Layer>
        <Watch t={t} x={360} y={250} r={100} q={fallT} label={`${fallT.toFixed(1)} s`} />
        <Poof t={t} a={apple + 1.55} x={proj(ov, 1000, 990)[0]} y={proj(ov, 0, 990)[1]} r={60} n={8} c="#e8f5c8" />
        {lens > 0 && (() => {
          const [mx2, my2] = proj(ov, 1418, 90),
            ix = 1240,
            iy = 640,
            ir = 230 * lens,
            dn = 42 * lens * pr(t, mm - 0.7, mm, eio);
          return (
            <g>
              <circle cx={mx2} cy={my2} r={52} fill="none" stroke="#ffffff" strokeWidth={6} opacity={lens} />
              <path d={`M${mx2 - 40} ${my2 + 34}L${ix - ir * 0.9} ${iy - ir * 0.42}M${mx2 + 44} ${my2 + 28}L${ix + ir * 0.6} ${iy - ir * 0.8}`} stroke="#ffffff" strokeWidth={5} opacity={0.8 * lens} />
              <clipPath id="lz9">
                <circle cx={ix} cy={iy} r={ir} />
              </clipPath>
              <circle cx={ix} cy={iy} r={ir + 12} fill="#ffffff" stroke={INK} strokeWidth={6} />
              <circle cx={ix} cy={iy} r={ir} fill="#8fd2ff" />
              <g clipPath="url(#lz9)">
                <MoonC t={t} x={ix - 60} y={iy - 40 + dn} r={170 * lens} mood="serene" />
                <rect x={ix + 150 * lens} y={iy - 150 * lens} width={60 * lens} height={300 * lens} fill="#fff7d6" stroke={INK} strokeWidth={3} />
                {[...Array(11)].map((_, k) => (
                  <path key={k} d={`M${ix + 150 * lens} ${iy - 150 * lens + k * 30 * lens}h${(k % 5 ? 22 : 40) * lens}`} stroke={INK} strokeWidth={3} />
                ))}
                <path d={`M${ix - 240} ${iy - 40}H${ix + 150 * lens}`} stroke="#ffffff" strokeWidth={4} strokeDasharray="10 8" />
                <path d={`M${ix - 240} ${iy - 40 + dn}H${ix + 150 * lens}`} stroke={RED} strokeWidth={5} />
              </g>
            </g>
          );
        })()}
        <Card t={t} a={mm - 0.3} x={1240} y={930} s={62} c={RED}>
          1.4 mm
        </Card>
        <Motes t={t} n={24} c="#fffbe0" o={0.5} />
      </Iris>
    </g>
  );
};


/** a tear-off calendar: n = the day showing */
const Calendar: React.FC<{t: number; x: number; y: number; n: number; s?: number}> = ({t, x, y, n, s = 1}) => {
  const f = n % 1;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.6) * 3}) scale(${s})`} strokeLinejoin="round">
      <rect x={-110} y={-120} width={220} height={240} rx={22} fill="#0b1a5c" opacity={0.2} transform="translate(10 12)" />
      <rect x={-110} y={-120} width={220} height={240} rx={22} fill="#ffffff" stroke={INK} strokeWidth={6} />
      <path d="M-110 -50V-98A22 22 0 0 1 -88 -120H88A22 22 0 0 1 110 -98V-50Z" fill="url(#pCoral)" stroke={INK} strokeWidth={6} />
      <Txt x={0} y={-68} s={34} c="#ffffff">
        DAY
      </Txt>
      <Txt x={0} y={70} s={110} c={INK}>
        {String(Math.max(1, Math.floor(n)))}
      </Txt>
      {[-60, 60].map((d) => (
        <rect key={d} x={d - 8} y={-136} width={16} height={36} rx={8} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
      ))}
      {f > 0.05 && n >= 1 && n < 27 && (
        <g transform={`translate(0 ${-50 + f * 120}) rotate(${f * 40 - 10}) translate(${f * 160} 0)`} opacity={1 - f}>
          <rect x={-104} y={0} width={208} height={160} rx={14} fill="#ffffff" stroke={INK} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/* 10  One millimetre down. One whole kilometre sideways. Every second ... once around the Earth in twenty-seven days. */
const S10: React.FC<T> = ({t}) => {
  const down = wd(10, 'down'),
    side = wd(10, 'kilometre'),
    every = wd(10, 'Every'),
    bend = wd(10, 'bend') - 0.3,
    circ = wd(10, 'circle'),
    once = wd(10, 'once'),
    days = wd(10, 'days');
  // close: the Moon steps 1 km sideways and 1 mm down, over and over
  const steps = cl((t - side + 0.3) / 0.75, 0, 1) + cl((t - every) / 0.5, 0, 1) + cl((t - every - 0.55) / 0.5, 0, 1) + cl((t - every - 1.1) / 0.5, 0, 1);
  const MX = 560 + steps * 620,
    MY = 480 + pr(t, down - 0.3, down + 0.2) * 10 + Math.floor(steps) * 0;
  const v0 = fly(t, [[L(10) - 0.4, 640, 520, 1.25], [down, 600, 520, 1.3], [side, 760, 520, 1.15], [every, 1300, 520, 1.1], [bend - 0.2, 2300, 520, 1.05]]),
    v = {...v0, cx: Math.max(v0.cx, MX - 120)};
  const p2 = pr(t, bend - 0.1, bend + 0.5, eio);
  const E: [number, number] = [960, 580],
    oR = 400;
  const N = Math.round(mix(6, 72, pr(t, bend + 0.3, circ, ei)));
  const lap = pr(t, once - 0.6, days + 0.1, lin),
    ang = mix(-0.4, Math.PI * 2 - 0.4, lap) + (t > days + 0.1 ? (t - days - 0.1) * 0.25 : 0),
    ox = E[0] + Math.sin(ang) * oR,
    oy = E[1] - Math.cos(ang) * oR;
  const wv = fly(t, [[bend, 960, 560, 1.5], [bend + 0.9, 960, 580, 1.0], [once, 960, 580, 1.0], [LE(10) + 0.6, 960, 590, 1.06]]);
  const day = Math.min(27, 1 + lap * 26.3);
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <g>
          <Space t={t} v={v} />
          <Layer v={v}>
            {[side - 0.3, every, every + 0.55, every + 1.1].map((s0, i) =>
              t > s0 - 0.35 ? (
                <g key={i}>
                  <Arr a={[560 + i * 620 + 130, 480]} b={[560 + i * 620 + mix(140, 490, pr(t, s0 - 0.35, s0, eo)), 480]} c={LEMON} w={22} o={i < Math.floor(steps) ? 0.5 : 1} />
                </g>
              ) : null,
            )}
            <MoonC t={t} x={MX} y={MY} r={130} mood={t > every ? 'serene' : 'calm'} look={1} />
          </Layer>
          <Card t={t} a={side} b={bend} x={proj(v, 560 + 310, 0)[0]} y={proj(v, 0, 330)[1]} s={64} c="#c08400">
            1 km
          </Card>
          {t > down - 0.3 && t < bend && (
            <g transform={`translate(${proj(v, MX, 0)[0] - 300} ${proj(v, 0, MY)[1] + 240}) scale(${popIn(t, down - 0.3)})`}>
              <circle r={110} fill="#ffffff" stroke={INK} strokeWidth={6} />
              <path d="M-80 -16H80" stroke={INK} strokeWidth={3} strokeDasharray="8 6" />
              <Arr a={[0, -16]} b={[0, 22]} c={RED} w={10} />
              <Txt x={0} y={74} s={40} c={RED}>
                1 mm
              </Txt>
              <path d="M70 -80L150 -170" stroke="#ffffff" strokeWidth={5} />
            </g>
          )}
          <Watch t={t} x={1700} y={250} r={90} q={(t - side) % 1 < 0 ? 0 : t > side ? ((t - side) / 0.75) % 1 : 0} label="1 s" />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Space t={t} v={wv} />
          <Layer v={wv}>
            {[...Array(N)].map((_, i) => {
              const a0 = (i * Math.PI * 2) / N - 0.4,
                a1 = a0 + (Math.PI * 2) / N,
                sx = E[0] + Math.sin(a0) * oR,
                sy = E[1] - Math.cos(a0) * oR,
                L_ = oR * Math.tan(Math.PI / N),
                ex = sx + Math.cos(a0) * L_ * 2,
                ey = sy + Math.sin(a0) * L_ * 2,
                tx = E[0] + Math.sin(a1) * oR,
                ty = E[1] - Math.cos(a1) * oR;
              return (
                <g key={i} opacity={N > 40 ? 0.3 : 1}>
                  <path d={`M${sx} ${sy}L${mix(sx, ex, 0.5)} ${mix(sy, ey, 0.5)}`} stroke={LEMON} strokeWidth={5} strokeLinecap="round" />
                  <path d={`M${mix(sx, ex, 0.5)} ${mix(sy, ey, 0.5)}L${tx} ${ty}`} stroke={CORAL} strokeWidth={5} strokeLinecap="round" />
                </g>
              );
            })}
            <circle cx={E[0]} cy={E[1]} r={oR} fill="none" stroke="#ffffff" strokeWidth={8} opacity={pr(t, circ - 0.3, circ + 0.3)} />
            <Glow x={E[0]} y={E[1]} r={oR * 1.3} c="#fff6c0" o={0.25 * pr(t, circ - 0.3, circ + 0.3)} />
            <Earth t={t} x={E[0]} y={E[1]} r={130} lat={12} lon={80} spin={lap > 0 && lap < 1 ? 360 * 26.3 / (days + 0.7 - once) : 0} t0={once - 0.6} id="w10" />
            <MoonC t={t} x={ox} y={oy} r={60} mood="serene" />
          </Layer>
          <Calendar t={t} x={1660} y={230} n={day} s={pr(t, once - 0.7, once - 0.3, back)} />
          <Pop t={t} a={circ} b={once} x={960} y={110} s={110} c="#ffffff">
            a circle
          </Pop>
          <Pop t={t} a={days} x={1640} y={440} s={84} c={LEMON}>
            27 days
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 11  So the Moon is falling. It has been falling for more than four billion years. It is just extremely good at missing. */
const S11: React.FC<T> = ({t}) => {
  const fall = wd(11, 'falling'),
    since = wd(11, 'It') - 0.25,
    years = wd(11, 'years'),
    good = wd(11, 'It', 2) - 0.25,
    miss = wd(11, 'missing');
  const v = fly(t, [[L(11) - 0.4, 960, 540, 1.2], [since, 960, 540, 1.1]]);
  const p2 = pr(t, since - 0.1, since + 0.5, eio),
    p3 = pr(t, good - 0.1, good + 0.4, eio);
  const yrs = pr(t, since + 0.3, years + 0.2, (x) => x * x),
    n = Math.round(yrs * 4000000000),
    nS = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const wv = fly(t, [[since, 960, 540, 1.3], [since + 0.8, 960, 560, 1.0], [good, 960, 560, 1.05]]);
  // the near miss: the Moon swoops past the Earth's edge
  const sw = pr(t, good, LE(11) + 0.8, lin),
    mx = mix(-300, 2200, sw),
    my = 330 + Math.pow((sw - 0.5) * 2, 2) * -160 + 60;
  const mv = fly(t, [[good, 960, 540, 1.1], [miss, 1000, 540, 1.14], [LE(11) + 1, 1040, 540, 1.16]]);
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <g>
          <Space t={t} v={v} />
          <Earth t={t} x={960} y={mix(1900, 1600, pr(t, L(11) - 0.4, since))} r={900} lat={-62} lon={80} id="w11a" />
          <g opacity={0.8}>
            {[...Array(14)].map((_, i) => {
              const q = (t * 1.4 + rnd(i * 3)) % 1;
              return <rect key={i} x={mix(120, 1800, rnd(i * 7))} y={1200 - q * 1500} width={7} height={170 + 150 * rnd(i)} rx={3} fill="#ffffff" opacity={0.6 * Math.sin(q * Math.PI)} />;
            })}
          </g>
          <MoonC t={t} x={960 + sn(t, 2.2) * 20} y={440 + sn(t, 1.1) * 10} r={240} mood="whistle" a={sn(t, 2.2) * 4} />
          <Notes t={t} x={1030} y={540} s={1.4} />
          <Pop t={t} a={fall} b={since} x={960} y={100} s={96} c={LEMON}>
            falling
          </Pop>
        </g>
      )}
      {p2 > 0 && p3 < 1 && (
        <g opacity={p2}>
          <Space t={t} v={wv} />
          <Layer v={wv}>
            {[...Array(24)].map((_, i) => {
              const a = t * (2 + yrs * 30) + (i * Math.PI * 2) / 24;
              return <circle key={i} cx={960 + Math.sin(a) * 380} cy={560 - Math.cos(a) * 380} r={44 * (1 - i / 24)} fill="#ffffff" opacity={0.25 * (1 - i / 24) * yrs} />;
            })}
            <circle cx={960} cy={560} r={380} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="14 14" opacity={0.6} />
            <Earth t={t} x={960} y={560} r={170} lat={14} lon={80} spin={60 + yrs * 3000} t0={since} id="w11b" />
            <MoonC t={t} x={960 + Math.sin(t * (2 + yrs * 30)) * 380} y={560 - Math.cos(t * (2 + yrs * 30)) * 380} r={60} mood="whistle" />
          </Layer>
          <Card t={t} a={since + 0.2} x={960} y={140} s={72}>
            {`${nS}${n >= 4000000000 ? '+' : ''} years`}
          </Card>
        </g>
      )}
      {p3 > 0 && (
        <g opacity={p3}>
          <Space t={t} v={mv} />
          <Layer v={mv}>
            <Earth t={t} x={1000} y={1500} r={820} lat={-60} lon={82} id="w11c" />
            <path d={`M-300 ${330 + 60 - 160}Q1000 ${330 + 60 + 160} 2200 ${330 + 60 - 160}`} stroke="#ffffff" strokeWidth={6} strokeDasharray="14 12" fill="none" opacity={0.5} />
            <MoonC t={t} x={mx} y={my} r={130} mood={t > miss - 0.3 ? 'wink' : 'smile'} look={0.6} a={(sw - 0.5) * 20} />
            {t > miss - 0.2 && <Spark x={mx + 120} y={my - 120} r={30 * Math.abs(sn(t, 0.6))} c="#fff6c0" />}
          </Layer>
          <Pop t={t} a={wd(11, 'good')} x={960} y={130} s={100} c={LEMON}>
            missed again!
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 12  And astronauts? They do not float because there is no gravity ... everybody misses the Earth together. */
const S12: React.FC<T> = ({t}) => {
  const astro = wd(12, 'astronauts'),
    no = wd(12, 'no'),
    up = wd(12, 'Up') - 0.15,
    nine = wd(12, 'nine-tenths'),
    they = wd(12, 'They', 2) - 0.3,
    fall1 = wd(12, 'falling'),
    fall2 = wd(12, 'falling', 2),
    every = wd(12, 'everybody'),
    tog = wd(12, 'together');
  const v = cam(t, [[L(12) - 0.4, 820, 560, 1.18], [no, 860, 560, 1.12], [up, 900, 560, 1.12], [up + 1, 1060, 560, 1.32], [nine, 1080, 560, 1.36], [they, 1060, 560, 1.4]]);
  const drift = t - L(12);
  const p2 = pr(t, they - 0.1, they + 0.5, ei);
  const g = pr(t, wd(12, 'still'), nine + 0.2);
  const ov = fly(t, [[they, 960, 520, 1.4], [they + 1, 960, 540, 1.0], [every, 960, 540, 1.0], [LE(12) + 0.6, 1000, 540, 1.08]]);
  // outside: the station and its crew on the same curve round the Earth
  const E: [number, number] = [960, 1850],
    oR = 1450,
    a = -0.42 + pr(t, they, LE(12) + 1, lin) * 0.84,
    st = (d: number): [number, number] => [E[0] + Math.sin(a + d) * oR, E[1] - Math.cos(a + d) * oR];
  const [sx, sy] = st(0);
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <g>
          <Place id="station" v={v} d={1} />
          <Layer v={v}>
            <Tanvi t={t} id="float" x={640 + drift * 12} y={930 + sn(t, 3.2) * 20} gh={640} a={sn(t, 5) * 6 - 4} mood={t > no ? 'sly' : 'happy2'} lx={0.5} shadow={0} />
            <Sandwich x={1250 - drift * 8} y={790 + sn(t, 2.7) * 24} s={1.3} a={drift * 25} />
            <CBall t={t} x={380 + drift * 22} y={420 + sn(t, 3.1, 0.3) * 30} r={40} spin={drift * 40} mood="happy" seed={120} />
          </Layer>
          <Card t={t} a={no - 0.3} b={up + 0.2} x={1340} y={220} s={66}>
            no gravity?
          </Card>
          {t > no + 0.3 && t < up + 0.2 && <path d="M1100 160L1580 290M1580 160L1100 290" stroke={RED} strokeWidth={18} strokeLinecap="round" opacity={pr(t, no + 0.3, no + 0.5)} />}
          {t > up + 0.6 && (
            <g transform={`translate(1560 420) scale(${popIn(t, up + 0.6)})`}>
              <Gauge t={t} x={0} y={0} r={150} q={0.5 + 0.39 * g} marks={['0', '', '1']} label="PULL" />
            </g>
          )}
          <Card t={t} a={nine} b={they} x={1560} y={680} s={66} c={COBALT}>
            nearly 9/10
          </Card>
          <Motes t={t} n={26} c="#ffffff" o={0.5} vy={-6} />
        </g>
      )}
      {p2 > 0 && (
        <Iris id="i12" x={proj(v, 968, 578)[0]} y={proj(v, 968, 578)[1]} p={p2} c="#ffffff">
          <Space t={t} v={ov} />
          <Layer v={ov}>
            <path d={`M${E[0] + Math.sin(-0.6) * oR} ${E[1] - Math.cos(-0.6) * oR}A${oR} ${oR} 0 0 1 ${E[0] + Math.sin(0.6) * oR} ${E[1] - Math.cos(0.6) * oR}`} stroke="#ffffff" strokeWidth={5} strokeDasharray="14 12" fill="none" opacity={0.7} />
            <Earth t={t} x={E[0]} y={E[1]} r={1150} lat={-50} lon={80} id="w12" />
            <Station t={t} x={sx} y={sy} s={1.5} a={(a * 180) / Math.PI} cut={1} />
            <g transform={`rotate(${(a * 180) / Math.PI} ${sx} ${sy})`}>
              <Kid t={t} id="float" x={sx - 22} y={sy + 26} gh={62} a={sn(t, 3) * 8} />
              <CBall t={t} x={sx + 50} y={sy - 6} r={9} mood="happy" seed={121} />
              <Sandwich x={sx + 28} y={sy - 18} s={0.25} a={t * 20} />
            </g>
            {[0, 1, 2].map((i) => {
              const on = i === 0 ? fall1 : i === 1 ? fall2 : every;
              const [px, py] = st(0);
              const d = [-90, 90, 0][i];
              return t > on - 0.1 ? (
                <g key={i} transform={`rotate(${(a * 180) / Math.PI} ${px} ${py})`}>
                  <Arr a={[px + d, py + 120]} b={[px + d, py + 120 + 90 * pr(t, on - 0.1, on + 0.3, back)]} c={CORAL} w={14} o={i === 2 ? 0 : 1} />
                </g>
              ) : null;
            })}
          </Layer>
          <Pop t={t} a={fall1} b={every} x={560} y={160} s={78} c="#ffffff">
            falling
          </Pop>
          <Pop t={t} a={fall2} b={every} x={1360} y={160} s={78} c="#ffffff">
            falling
          </Pop>
          <Pop t={t} a={every} x={960} y={150} s={96} c={LEMON}>
            falling together
          </Pop>
          <NotToScale t={t} a={they + 0.6} />
        </Iris>
      )}
    </g>
  );
};

/* 13  And if she bowls even harder? ... Tanvi is saving that one for the final. */
const S13: React.FC<T> = ({t}) => {
  const hard = wd(13, 'harder'),
    at_ = wd(13, 'At') - 0.1,
    eleven = wd(13, 'eleven'),
    rel = wd(13, 'second') + 0.15,
    never = wd(13, 'never'),
    esc = wd(13, 'That') - 0.2,
    escape = wd(13, 'escape'),
    tan = wd(13, 'Tanvi') - 0.25,
    fin = wd(13, 'final');
  const pose = t < at_ ? 'run' : t < rel ? 'leap' : 'release';
  const runX = kf(t, [[L(13) - 0.4, 200], [at_, 700]], lin);
  const TX = pose === 'run' ? runX : 700,
    TY = 900,
    gh = 520;
  const v = cam(t, [[L(13) - 0.4, 640, 640, 1.42], [at_, 860, 600, 1.45], [eleven, 900, 600, 1.5], [rel, 920, 600, 1.42], [rel + 0.4, 900, 600, 1.3]]);
  const [hx, hy] = at('release', TX, TY, gh, 890, 662);
  const kms = t < eleven - 0.3 ? 8 : mix(8, 11.2, pr(t, eleven - 0.3, rel - 0.1));
  const p2 = pr(t, rel + 0.45, rel + 0.95, eio);
  // far away: the old orbit (closed) and the escape path (open)
  const E: [number, number] = [700, 700],
    er = 170;
  const q = pr(t, rel + 0.5, esc, lin),
    path = (u: number): [number, number] => {
      const x = u * 1.0,
        // a curve that opens out and never closes
        R0 = 230;
      const g = u * 2.2;
      return [E[0] + Math.sin(g) * (R0 + x * x * 900), E[1] - Math.cos(g) * (R0 + x * x * 600)];
    };
  const pts = [...Array(41)].map((_, i) => path((i / 40) * q));
  const [bx, by] = path(q);
  const fv = fly(t, [[rel + 0.5, 760, 600, 1.7], [rel + 1.3, 860, 560, 1.15], [esc, 940, 520, 1.1]]);
  const p3 = pr(t, esc - 0.1, esc + 0.4, eio);
  const mv = cam(t, [[esc, 800, 620, 1.2], [tan, 1100, 600, 1.12]]);
  const wave = pr(t, esc, tan, lin);
  const p4 = pr(t, tan - 0.1, tan + 0.4, eio);
  const sv = cam(t, [[tan, 900, 820, 1.4], [fin, 940, 800, 1.34], [LE(13) + 0.6, 960, 790, 1.3]]);
  const hop = pr(t, wd(13, 'saving'), wd(13, 'one') + 0.1, eio),
    lid = pr(t, wd(13, 'one') + 0.05, wd(13, 'one') + 0.35, back);
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <g>
          <Place id="peak" v={v} d={1} />
          <Layer v={v}>
            <Tanvi t={t} id={pose} x={TX} y={TY - (pose === 'run' ? Math.abs(Math.sin(t * Math.PI * 3)) * 16 : pose === 'leap' ? 60 : 0)} gh={gh} mood={pose === 'release' ? 'happy2' : 'sly'} lx={0.9} a={pose === 'run' ? -4 : 0} shadow={0.25} />
            {t > rel && <Glow x={hx} y={hy} r={240 * cl(1 - (t - rel) * 1.5)} c="#fff6c0" />}
            {t > rel && <CBall t={t} x={hx + (t - rel) * 2600} y={hy - (t - rel) * 1400} r={26} spin={t * 3000} mood="grit" trail={1} dir={-28} seed={130} />}
          </Layer>
          <Speedo t={t} x={1460} y={200} v={kms.toFixed(1)} s={pr(t, at_ - 0.2, at_ + 0.2, back)} />
          <Pop t={t} a={hard} b={at_ + 0.3} x={1300} y={420} s={110} c={CORAL} r={-5}>
            harder!
          </Pop>
          <Rush t={t} o={pose === 'run' ? 0.6 : 0} />
        </g>
      )}
      {p2 > 0 && p3 < 1 && (
        <g opacity={p2}>
          <Space t={t} v={fv} />
          <Layer v={fv}>
            <circle cx={E[0]} cy={E[1]} r={230} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="14 12" opacity={0.6} />
            <path d={'M' + pts.map((p) => p.join(' ')).join('L')} stroke={LEMON} strokeWidth={9} fill="none" strokeLinecap="round" />
            <Earth t={t} x={E[0]} y={E[1]} r={er} lat={14} lon={80} id="w13" />
            <CBall t={t} x={bx} y={by} r={30} spin={t * 900} mood={t > never ? 'happy' : 'grit'} wave={t > never ? 1 : 0} seed={131} trail={0.6} dir={(Math.atan2(by - pts[38][1], bx - pts[38][0]) * 180) / Math.PI} />
          </Layer>
          <Card t={t} a={wd(13, 'back') - 0.2} x={1240} y={945} s={60}>
            never comes back
          </Card>
          <NotToScale t={t} a={rel + 0.8} x={300} y={990} />
        </g>
      )}
      {p3 > 0 && p4 < 1 && (
        <g opacity={p3}>
          <Space t={t} v={mv} id="moonland" />
          <Layer v={mv}>
            <ellipse cx={mix(300, 1700, wave)} cy={900} rx={60} ry={12} fill="#4a5a8a" opacity={0.3} />
            <CBall t={t} x={mix(300, 1700, wave)} y={520 - wave * 80} r={70} spin={t * 400} mood="happy" wave={1} seed={132} trail={0.5} dir={-4} />
          </Layer>
          <Pop t={t} a={escape} x={960} y={160} s={120} c={LEMON}>
            ESCAPE SPEED
          </Pop>
          <Card t={t} a={escape + 0.3} x={700} y={330} s={64} c={RED}>
            11.2 km/s
          </Card>
        </g>
      )}
      {p4 > 0 && (
        <g opacity={p4}>
          <Place id="stadium" v={sv} d={1}>
            <Flashes t={t} n={10} />
          </Place>
          <Layer v={sv}>
            <Tanvi t={t} id="stand" x={1240} y={1060} gh={540} mood={t > fin ? 'happy2' : 'sly'} lx={-0.8} ly={0.5} shadow={0.25} />
            {(() => {
              const o = t < fin ? 1 - lid : 0.35 * pr(t, fin, fin + 0.3, back),
                inside = hop >= 1,
                bx = mix(-560, 0, hop),
                by = inside ? (t < wd(13, 'one') + 0.05 ? -150 : t > fin ? -150 - 22 * pr(t, fin, fin + 0.3) : -110) : -150 - Math.abs(Math.sin(hop * Math.PI * 2)) * 160 * (1 - hop * 0.3);
              const ball = <CBall t={t} x={bx} y={by} r={30} spin={hop * 720} mood={t > fin ? 'wink' : 'happy'} look={t > fin ? 1 : 0.4} seed={133} />;
              return (
                <g transform="translate(760 1060) scale(1.25)" strokeLinejoin="round">
                  <ellipse cx={10} cy={6} rx={150} ry={16} fill="#1b4a2a" opacity={0.3} />
                  {o > 0.02 && (
                    <g>
                      <path d={`M-136 -150L-120 ${-150 - 80 * o}H120L136 -150Z`} fill="url(#pCobalt)" stroke={INK} strokeWidth={6} />
                      <path d={`M-112 -158L-102 ${-150 - 70 * o}H102L112 -158Z`} fill="#1736a8" opacity={0.5} />
                    </g>
                  )}
                  {inside && ball}
                  <rect x={-136} y={-150} width={272} height={150} rx={16} fill="url(#pCoral)" stroke={INK} strokeWidth={6} />
                  <rect x={-104} y={-112} width={208} height={70} rx={12} fill="#ffffff" stroke={INK} strokeWidth={4} />
                  <Txt x={0} y={-62} s={46} c={INK}>
                    FINAL
                  </Txt>
                  {o < 0.98 && <rect x={-142} y={-162 - 4 * o} width={284} height={22} rx={10} fill="url(#pCobalt)" stroke={INK} strokeWidth={5} opacity={o < 0.5 ? 1 : 0} />}
                  {!inside && ball}
                </g>
              );
            })()}
          </Layer>
        </g>
      )}
    </g>
  );
};

/* 14  Eighty-five minutes have gone by ... And behind her, the stumps explode. */
const S14: React.FC<T> = ({t}) => {
  const lunch = wd(14, 'Tanvi') - 0.2,
    watch = wd(14, 'She') - 0.15,
    step = wd(14, 'step') - 0.1,
    left = wd(14, 'left'),
    beh = wd(14, 'behind'),
    boom = wd(14, 'explode') - 0.05,
    end = LE(14);
  const SX = 785,
    SY = 800,
    TX = t < step ? 830 : mix(830, 520, pr(t, step, step + 0.45, eio)),
    TY = 960,
    gh = 560;
  const pose = t < watch ? 'eat' : t < step - 0.15 ? 'watch' : t < boom + 0.35 ? 'step' : 'stand';
  const mins = pr(t, L(14) - 0.2, wd(14, 'by'), (x) => x) * 85;
  const v = knock(
    cam(t, [[L(14) - 0.4, 820, 700, 1.5], [lunch, 800, 720, 1.42], [watch, 800, 660, 1.38], [step, 760, 650, 1.3], [beh, 720, 640, 1.24], [boom, 720, 640, 1.26], [end + 1, 760, 620, 1.2], [end + 8, 820, 600, 1.12]]),
    t, boom, 22, 0.6);
  // the ball, coming round the Earth from behind her
  const come = pr(t, left, boom, (x) => x * x * x);
  const bx = mix(1060, SX, come),
    by = mix(330, SY - 150, come),
    br = mix(3, 34, come);
  const hit = t > boom ? Math.min(1.4, (t - boom) * 0.9) : 0;
  const ax = SX + (t - boom) * 2200,
    ay = SY - 150 + (t - boom) * 300;
  const lap = mins / 85;
  return (
    <g>
      <Paint />
      <Place id="peak" v={v} d={1} />
      {/* clouds race past while time flies */}
      <g opacity={1 - pr(t, wd(14, 'by'), lunch)}>
        <Clouds t={t} y={170} n={6} c="#ffffff" o={0.55} v={900} s={0.8} />
      </g>
      <Clouds t={t} y={140} n={4} c="#ffffff" o={0.4 * pr(t, boom, boom + 2)} v={20} s={0.7} />
      <Layer v={v}>
        {t > boom + 1.2 && (() => {
          // the next lap: the ball keeps falling round the Earth
          const o = pr(t, boom + 1.2, boom + 2.2),
            g = (t - boom - 1.2) * 0.55 - 0.3,
            ox = 900 + Math.cos(g) * 1250,
            oy = 390 - Math.sin(g) * 50,
            k = 0.5 + 0.5 * Math.sin(-g);
          return (
            <g opacity={o}>
              <ellipse cx={900} cy={390} rx={1250} ry={50} fill="none" stroke={LEMON} strokeWidth={5} strokeDasharray="14 14" strokeDashoffset={-t * 40} opacity={0.8} />
              <Glow x={ox} y={oy} r={40 + 30 * k} c="#ffb0a0" o={0.7} />
              <CBall t={t} x={ox} y={oy} r={8 + 10 * k} mood="happy" seed={143} />
            </g>
          );
        })()}
        {t > left - 0.2 && t < boom + 0.05 && (
          <g>
            <Glow x={bx} y={by} r={br * 4 + 20} c="#ffb0a0" o={0.8} />
            <CBall t={t} x={bx} y={by} r={br} spin={t * 2000} mood="grit" look={-0.6} lookY={0.6} seed={140} trail={come * 0.7} dir={(Math.atan2(SY - 150 - 330, SX - 1060) * 180) / Math.PI} />
          </g>
        )}
        <Stumps t={t} x={SX} y={SY} s={0.62} hit={hit} face={t < boom ? (t > beh ? 'shock' : t > left ? 'worry' : 'calm') : null} lx={0.6} shake={t > beh && t < boom ? 1 : 0} />
        {t > boom && t < boom + 1.6 && <CBall t={t} x={ax} y={ay} r={34} spin={t * 2000} mood="happy" seed={141} trail={0.8} dir={8} />}
        <Poof t={t} a={boom} x={SX} y={SY - 80} r={160} n={12} c="#fff3d0" />
        <Tanvi
          t={t}
          id={pose}
          x={TX}
          y={TY}
          gh={gh}
          mood={pose === 'eat' ? 'happy' : pose === 'watch' ? 'calm' : pose === 'step' ? 'sly' : 'happy2'}
          lx={pose === 'watch' ? -0.5 : pose === 'stand' ? 0.9 : 0.3}
          ly={pose === 'watch' ? 0.8 : 0}
          shadow={0.3}
        />
        {pose === 'eat' &&
          [...Array(6)].map((_, i) => {
            const q = (t * 0.9 + rnd(i)) % 1;
            return <circle key={i} cx={TX - 80 + rnd(i * 3) * 60 + q * 20} cy={TY - 330 + q * 300} r={4 + rnd(i) * 3} fill="#f0c97a" stroke={INK} strokeWidth={1.5} opacity={1 - q} />;
          })}
        {/* the bails: little satellites */}
        {t > boom + 0.9 &&
          [0, 1].map((i) => {
            const g = (t - boom) * 2.4 + i * Math.PI;
            return (
              <g key={i} transform={`translate(${SX + 90 + Math.cos(g) * 170} ${SY - 380 + Math.sin(g) * 45}) rotate(${t * 300 + i * 90}) scale(1.7)`} opacity={pr(t, boom + 0.9, boom + 1.3)}>
                <rect x={-14} y={-4} width={28} height={8} rx={4} fill="url(#pWood)" stroke={INK} strokeWidth={2.5} />
                <circle cx={10} cy={-6} r={2 + 2 * Math.abs(sn(t, 0.7, i * 0.3))} fill="#ffffff" />
              </g>
            );
          })}
      </Layer>
      <Confetti t={t} a={boom + 0.05} x={proj(v, SX, 0)[0]} y={proj(v, 0, SY - 200)[1]} n={80} v={1500} life={4} />
      {t < watch + 0.2 && (
        <g transform={`translate(1600 250) scale(${popIn(t, L(14) - 0.3) * (1 - pr(t, watch - 0.1, watch + 0.2))})`}>
          <circle r={170} fill="#ffffff" stroke={INK} strokeWidth={6} />
          <circle r={150} fill="url(#pSky)" />
          <circle r={110} fill="none" stroke="#ffffff" strokeWidth={4} strokeDasharray="10 9" />
          <Earth t={t} x={0} y={0} r={70} detail={false} id="w14" />
          <path d="M-8 -70L0 -86L8 -70Z" fill="url(#pRock)" stroke={INK} strokeWidth={2} />
          <CBall t={t} x={Math.sin(lap * Math.PI * 2) * 110} y={-Math.cos(lap * Math.PI * 2) * 110} r={14} mood="grit" seed={142} />
          <rect x={-120} y={180} width={240} height={76} rx={24} fill="#ffffff" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={234} s={52} c={INK}>
            {`${Math.floor(mins)} min`}
          </Txt>
        </g>
      )}
      {pose === 'watch' && (
        <g transform={`translate(1520 300) scale(${popIn(t, watch + 0.4)})`}>
          <circle r={190} fill="#ffffff" opacity={0.85} stroke={INK} strokeWidth={6} />
          <Watch t={t} x={0} y={0} r={130} q={0.95 + pr(t, watch + 0.4, step - 0.3, lin) * 0.05} label="85 min" c={RED} />
        </g>
      )}
      <Pop t={t} a={beh} b={boom + 0.3} x={proj(v, bx, 0)[0] + 40} y={proj(v, 0, by)[1] - 120} s={80} c={CORAL}>
        !
      </Pop>
      {t > end + 1.4 && (
        <g transform={`translate(1440 230) scale(${pr(t, end + 1.4, end + 1.9, back)}) rotate(${sn(t, 3.5) * 1.2})`}>
          <rect x={-420} y={-118} width={840} height={236} rx={40} fill="#0b1a5c" opacity={0.18} transform="translate(10 14)" />
          <rect x={-420} y={-118} width={840} height={236} rx={40} fill="#ffffff" stroke={INK} strokeWidth={7} />
          <Txt x={0} y={-30} s={60} c={INK}>
            An orbit is a fall
          </Txt>
          <Txt x={0} y={52} s={60} c={RED}>
            that keeps missing.
          </Txt>
        </g>
      )}
      <Motes t={t} n={28} c="#ffffff" o={0.55} />
    </g>
  );
};

const Todo: React.FC<T> = ({t}) => (
  <g>
    <Paint />
    <Space t={t} v={fly(t, [[0, 960, 540, 1]])} />
  </g>
);

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffffff', 1250, 200]},
  {C: S2, from: [LEMON, 960, 540]},
  {C: S3, from: ['#ffffff', 900, 400]},
  {C: S4, k: 'dis'},
  {C: S5, from: [AQUA, 1500, 500]},
  {C: S6, from: ['#ffffff', 960, 200]},
  {C: S7, from: [LEMON, 1700, 560]},
  {C: S8, k: 'dis'},
  {C: S9, from: [LEMON, 960, 540]},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#ffffff', 1300, 500]},
  {C: S12, from: [AQUA, 960, 540]},
  {C: S13, from: [CORAL, 960, 540]},
  {C: S14, from: [LEMON, 785, 640]},
];
