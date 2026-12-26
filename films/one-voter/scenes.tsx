// "Why Build a Polling Station for One Person?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Cross, GOLD, Glow, L, LE, Layer, Lit, Motes, Place, Point, Poof, Pop, Rays, Recap, Roll, Sparks, Streaks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {BigHand, Board, Book, Box, CANDS, CC, Cand, Carry, Crowd, Dot, Dust, Goat, Her, LEADER, Mist, NAVY, OUT, PORTER, Paint, Person, Pine, Rucksack, Sign, TALL, TOWN, Trail, ground, herPt, lin, popIn, rigPt, shade, steps, type CandId, type Feel, type Look} from './cast';

type T = {t: number};
const Z0: View = {cx: 960, cy: 540, z: 1};
/** the shots of one scene. a = when each starts; how = the way in */
type Shot = {a: number; d: (t: number) => any; how?: 'cut' | 'iris' | 'whip' | 'dis'; x?: number; y?: number; c?: string};
const Shots: React.FC<{t: number; list: Shot[]}> = ({t, list}) => {
  let i = 0;
  list.forEach((s, k) => {
    if (k && t >= s.a) i = k;
  });
  const cur = list[i],
    prev = i ? list[i - 1] : null,
    how = cur.how || 'whip',
    dur = how === 'whip' ? 0.42 : how === 'dis' ? 0.6 : 0.55,
    p = (t - cur.a) / dur;
  if (!prev || how === 'cut' || p >= 1) return <g>{cur.d(t)}</g>;
  if (how === 'dis') return <g>{prev.d(t)}<g opacity={cl(p)}>{cur.d(t)}</g></g>;
  if (how === 'whip') {
    const e = eio(cl(p));
    return (
      <g>
        <g transform={`translate(${-2040 * e} 0)`}>{prev.d(t)}</g>
        <g transform={`translate(${2040 * (1 - e)} 0)`}>{cur.d(t)}</g>
        <Streaks t={t} n={16} v={7000} o={0.45 * Math.sin(Math.PI * cl(p))} h={7} c="#fff4dc" />
      </g>
    );
  }
  const r = ei(cl(p)) * 2000,
    x = cur.x ?? 960,
    y = cur.y ?? 540;
  return (
    <g>
      {prev.d(t)}
      <clipPath id={`sh${Math.round(cur.a * 100)}`}><circle cx={x} cy={y} r={r} /></clipPath>
      <circle cx={x} cy={y} r={r + 46 * (1 - p)} fill={cur.c || GOLD} />
      <g clipPath={`url(#sh${Math.round(cur.a * 100)})`}>{cur.d(t)}</g>
    </g>
  );
};
const Night: React.FC<{o: number; c?: string}> = ({o, c = '#0b1a3a'}) => (o > 0 ? <rect x={-50} y={-50} width={2020} height={1180} fill={c} opacity={o} /> : null);
const jump = (t: number, a: number, d: number, h: number) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI) * h);

/* ---------------- 0  Three people, one box, one mountain, one voter ---------------- */
const GH0 = 560;
/** the climb: X = how far they have come. The point X of the trail stays in the middle of the picture */
const Climb: React.FC<{t: number; v: View; X: number; slope: number; place: string; dusk?: number; at?: number; children: (gy: (off: number) => number) => any; sky?: any; ov?: any}> = ({t, v, X, slope, place, dusk, at = 830, children, sky, ov}) => {
  const top = at + slope * X;
  return (
    <g>
      <Roll id={place} x={(X - (dusk ? 500 : 400)) * 0.2 - 20} v={{...v, cy: v.cy - 40}} d={0.45} />
      {sky}
      <Clouds t={t} y={150} n={3} c="#ffffff" o={0.28} v={18} />
      <Mist t={t} y={760} o={0.5} v={30} c={dusk ? '#ffdfb0' : '#fff4e0'} />
      <Layer v={v} d={0.75}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const W = 3000,
            x = ((((i * 500 + rnd(i) * 260 - X * 0.72) % W) + W) % W) - 480;
          return <Pine key={i} t={t} x={x} y={at + 50 - (x - 960) * slope * 0.9} s={0.55 + rnd(i * 3) * 0.4} c={dusk ? '#6b6238' : '#3f6350'} />;
        })}
      </Layer>
      <Layer v={v}>
        <g transform={`translate(${960 - X} 0)`}>
          <Trail t={t} x0={X - 1300} x1={X + 1300} y={top} slope={slope} dusk={dusk} />
          {children((off) => top + ground(X + off, slope) + 8)}
          <Trail t={t} x0={X - 1300} x1={X + 1300} y={top + 60} slope={slope} dusk={dusk} front />
        </g>
      </Layer>
      {ov}
      <Motes t={t} n={34} c={dusk ? '#ffd98a' : '#fff3cf'} r={3.6} o={0.6} vx={-40} />
    </g>
  );
};
const S0A: React.FC<T> = ({t}) => {
  const X = 400 + t * 215,
    out = wd(0, 'team');
  const v = fly(t, [[0, 800, 470, 2.9], [0.55, 806, 476, 2.7], [out + 0.35, 1000, 590, 1.12], [wd(0, 'carrying') + 0.3, 960, 600, 1.2]]);
  const ph = steps(X, GH0),
    peek = t < out ? 'scared' : 'shock';
  const gx = mix(-900, 760, pr(t, 0.9, 3.7, lin));
  return (
    <Climb t={t} v={v} X={X} slope={0.16} place="mountain">
      {(gy) => (
        <g>
          <Person t={t} x={X - 370} y={gy(-370)} gh={GH0} look={TALL} seed={3} ph={ph + 2} a={6} mood="worry" ly={0.4} behind={<Rucksack />} shadow R={[330, -900 + sn(t, 0.9) * 40]} hold={<g stroke={OUT} strokeWidth={8}><path d={`M344 ${-1080}L420 -60`} strokeWidth={34} strokeLinecap="round" /><path d={`M344 ${-1080}L420 -60`} stroke="#a87343" strokeWidth={20} strokeLinecap="round" /></g>} />
          <Person t={t} x={X} y={gy(0)} gh={GH0} look={PORTER} seed={5} ph={ph} a={7} mood={sn(t, 3) > 0 ? 'calm' : 'happy2'} L={[-150, -1150]} R={[120, -1120]} behind={<Carry t={t} feel={peek as Feel} lx={-0.6 + sn(t, 1.4) * 0.5} ly={0.9} jolt={Math.abs(Math.sin(ph)) * 26} L={[-172, -210 + sn(t, 0.3) * 4]} R={[150, -240]} a={sn(t, 1.2) * 3} />} />
          <Person t={t} x={X + 400} y={gy(400)} gh={GH0} look={LEADER} ph={ph + 1} a={5} mood="happy2" lx={0.7} R={[330, -1480]} hr="point" />
          {/* the goat overtakes everybody */}
          <Goat t={t} x={X + gx} y={gy(gx) + 44} s={1.15} ph={t * 13} a={-8} look={gx > -120 && gx < 420 ? -14 : 0} />
          {[-420, 40, 380].map((o, i) => <Dust key={i} t={t} a={(Math.floor(t * 2.3 + i * 0.3) - i * 0.3) / 2.3} x={X + o - 50} y={gy(o)} r={40} n={6} c="#f0d9ae" />)}
        </g>
      )}
    </Climb>
  );
};
/* the rope bridge */
const S0B: React.FC<T> = ({t}) => {
  const a = wd(0, 'carrying') - 0.25,
    e = t - a,
    snap = wd(0, 'machine') + 0.15,
    v = knock(fly(t, [[a, 700, 560, 1.12], [snap - 0.1, 960, 560, 1.5], [snap + 0.9, 980, 540, 1.6], [wd(0, 'At') + 0.3, 1040, 540, 1.5]]), t, snap, 18),
    sway = sn(t, 2.3) * 16;
  const by = (x: number) => 860 - 150 * ((x - 960) / 1150) ** 2 + sway * Math.cos((x - 960) / 900) + sn(t, 1.1, x / 700) * 4,
    px = 560 + e * 170,
    ph = steps(e * 170, GH0),
    W = 62;
  const fall = Math.max(0, t - snap),
    hole = Math.round((px - 60 + (snap - t) * 170) / W);
  const rope = (d: number) => 'M' + [...Array(60)].map((_, i) => `${-300 + i * 44} ${by(-300 + i * 44) + d}`).join('L');
  return (
    <g>
      <Roll id="mountain_blur" x={240 + e * 40} v={{...v, cy: 330}} d={0.9} />
      <Mist t={t} y={930} o={0.75} v={60} n={9} />
      <Mist t={t} y={720} o={0.35} v={38} seed={4} />
      {[0, 1, 2].map((i) => {
        const bx = ((e * 160 + i * 420) % 2500) - 200,
          f = Math.sin(t * 9 + i) * 14;
        return <path key={i} d={`M${bx - 26} ${240 + i * 50 - f}Q${bx - 10} ${230 + i * 50} ${bx} ${244 + i * 50}Q${bx + 10} ${230 + i * 50} ${bx + 26} ${240 + i * 50 - f}`} stroke="#5c4a4a" strokeWidth={5} fill="none" strokeLinecap="round" />;
      })}
      <Layer v={v}>
        <path d={rope(-230)} stroke={OUT} strokeWidth={13} fill="none" />
        <path d={rope(-230)} stroke="#9a7447" strokeWidth={7} fill="none" />
        {[...Array(34)].map((_, i) => <path key={i} d={`M${-250 + i * 76} ${by(-250 + i * 76) - 230}V${by(-250 + i * 76)}`} stroke="#7a5a36" strokeWidth={5} />)}
        <Person t={t} x={px - 380} y={by(px - 380)} gh={GH0} look={TALL} ph={ph + 2} mood="shock" ly={0.8} behind={<Rucksack />} L={[-320, -1130]} R={[320, -1130]} hl="open" hr="open" a={sn(t, 1.1) * 4} />
        <Person t={t} x={px} y={by(px)} gh={GH0} look={PORTER} ph={ph} mood={fall > 0 ? 'shock' : 'calm'} ly={fall > 0 ? 0.9 : 0} L={[-150, -1150]} R={[120, -1120]} up={jump(t, snap, 0.4, 40)} behind={<Carry t={t} feel={fall > 0 ? 'shock' : 'scared'} lx={sn(t, 0.8) * 0.4} ly={1} L={fall > 0 ? [-90, -300] : [-172, -210]} R={[150, -240]} gl jolt={jump(t, snap, 0.4, 60)} a={sn(t, 1.3) * 5} />} />
        <Person t={t} x={px + 390} y={by(px + 390)} gh={GH0} look={LEADER} ph={ph + 1} mood={fall > 0.15 ? 'worry' : 'calm'} lx={fall > 0.15 ? -0.9 : 0.6} L={[-230, -1090]} />
        {[...Array(38)].map((_, i) => {
          const x = -240 + i * W,
            h = Math.round((x + 240) / W) === hole + 4;
          return (
            <g key={i} transform={h && fall > 0 ? `translate(${x - fall * 40} ${by(x) + 900 * fall * fall}) rotate(${fall * 260})` : `translate(${x} ${by(x) + 4})`} stroke={OUT} strokeWidth={5}>
              <rect x={-27} y={0} width={54} height={22} rx={5} fill={i % 3 ? '#b07f4c' : '#96683b'} />
              <path d="M-18 8H14" stroke="#7a4e2a" strokeWidth={3} />
            </g>
          );
        })}
        <path d={rope(26)} stroke={OUT} strokeWidth={15} fill="none" />
        <path d={rope(26)} stroke="#b08a58" strokeWidth={8} fill="none" />
        <path d={rope(-190)} stroke={OUT} strokeWidth={14} fill="none" />
        <path d={rope(-190)} stroke="#b08a58" strokeWidth={8} fill="none" />
      </Layer>
      <Mist t={t} y={1040} o={0.7} v={90} seed={9} />
      {(() => {
        const [x, y] = proj(v, px - 130, by(px) - 330);
        return <Point t={t} a={wd(0, 'machine')} b={wd(0, 'At') - 0.25} x={x} y={y - 125 * v.z} dx={-22} dy={-190} s={40}>voting machine</Point>;
      })()}
    </g>
  );
};
/* the schoolhouse, with a sign that says what it is today */
const Station: React.FC<{t: number; v: View; sign: number; children?: any; eve?: number}> = ({t, v, sign, children, eve = 0}) => {
  const drop = pr(t, sign, sign + 0.34, ei),
    sw = t > sign ? Math.sin((t - sign) * 9) * 7 * Math.exp(-(t - sign) * 2.2) + sn(t, 3.7) * 0.8 : 0;
  return (
    <g>
      <Place id="hut" v={v} d={0.9}>
        {t > sign && (
          <g transform={`translate(860 ${mix(-420, 505, drop)}) rotate(${sw})`}>
            <path d="M-210 -40L-150 -120M210 -40L150 -120" stroke={OUT} strokeWidth={9} />
            <Board x={0} y={10} w={660} h={120} s={56}>POLLING STATION</Board>
          </g>
        )}
        {[0, 1, 2].map((i) => {
          const q = (t * 0.16 + i / 3) % 1;
          return <circle key={i} cx={420 + sn(t, 3, i * 0.3) * 20 + q * 60} cy={215 - q * 190} r={14 + q * 46} fill="#fff" opacity={0.28 * Math.sin(q * Math.PI)} />;
        })}
      </Place>
      {eve > 0 && <rect width={1920} height={1080} fill="#ff9a4a" opacity={0.2 * eve} style={{mixBlendMode: 'multiply'}} />}
      <Clouds t={t} y={110} n={3} c="#ffffff" o={0.22} v={16} />
      <Layer v={v}>{children}</Layer>
      <Motes t={t} n={26} c="#fff3cf" r={3.4} o={0.6} />
    </g>
  );
};
const S0C: React.FC<T> = ({t}) => {
  const a = wd(0, 'end') - 0.35,
    set = wd(0, 'set') - 0.1,
    sign = wd(0, 'polling') - 0.34,
    v = knock(fly(t, [[a, 560, 700, 1.5], [set, 900, 660, 1.22], [sign, 960, 560, 1.02], [sign + 1, 960, 540, 1.06]]), t, sign + 0.34, 22);
  const go = pr(t, a - 0.4, set, (x) => 1 - (1 - x) ** 1.4),
    arr = go >= 1,
    px = mix(-160, 620, go),
    ph = arr ? undefined : steps(px, 620);
  const bp = pr(t, set + 0.02, set + 0.5, lin),
    bx = mix(px - 135, 960, bp),
    by = mix(1010 - 300, 1000, bp) - Math.sin(bp * Math.PI) * 190;
  return (
    <Station t={t} v={v} sign={sign}>
      <Person t={t} x={px - 330} y={1020} gh={620} look={TALL} ph={ph} behind={arr ? null : <Rucksack />} mood={arr ? 'happy' : 'worry'} L={arr ? [-90, -1000] : undefined} R={arr ? [330, -1290 + sn(t, 0.5) * 30] : undefined} hr="open" />
      <Person t={t} x={px} y={1010} gh={620} look={PORTER} ph={ph} mood={arr ? 'laugh' : 'calm'} L={arr ? [-280, -960] : [-150, -1150]} R={arr ? [150, -1640] : [120, -1120]} a={arr ? 0 : 4} behind={<Carry t={t} feel="oh" lx={0.8} empty={t > set} />} />
      <Person t={t} x={px + 760 + (arr ? 0 : 0)} y={1016} gh={620} look={LEADER} ph={ph} mood={t > sign ? 'laugh' : 'happy2'} ly={-0.5} L={t > sign - 0.4 ? [-330, -1700] : undefined} hl="point" />
      {t > set && <Box t={t} x={bx} y={by} s={0.72} legs={cl(bp * 3)} feel={t > sign + 0.3 ? 'joy' : 'shock'} sq={bp >= 1 ? 0.22 * Math.exp(-(t - set - 0.5) * 7) * Math.cos((t - set - 0.5) * 24) : -0.08} L={t > set + 0.7 ? [-220, -260 + sn(t, 0.5) * 20] : [-190, -160]} R={t > set + 0.7 ? [226, -260 - sn(t, 0.5) * 20] : [200, -160]} gl gr shadow={bp >= 1} />}
      <Dust t={t} a={set + 0.48} x={960} y={1000} r={190} />
      <Dust t={t} a={sign + 0.33} x={860} y={560} r={330} flat={0.25} o={0.45} />
    </Station>
  );
};
/* a queue built for hundreds */
const S0D: React.FC<T> = ({t}) => {
  const a = wd(0, 'For') - 0.25,
    one = wd(0, 'one'),
    v = fly(t, [[a, -700, 640, 1.18], [a + 0.2, -640, 640, 1.18], [one + 0.08, 1130, 620, 1.28], [LE(0) + 0.9, 1170, 610, 1.4]]);
  const post = (x: number, y: number, k: number) => (
    <g key={x + '_' + y} transform={`translate(${x} ${y}) scale(${k})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
      <ellipse rx={48} ry={11} fill="#7a4e30" />
      <rect x={-8} y={-210} width={16} height={206} fill="url(#pGold)" />
      <circle cy={-218} r={19} fill="url(#pGold)" />
    </g>
  );
  const ropes = (y: number, k: number, s: number) => (
    <g>
      {[...Array(13)].map((_, i) => {
        const x = -1250 + i * 210 + s;
        return i < 12 ? <g key={i}><path d={`M${x} ${y - 190 * k}Q${x + 105} ${y - (70 + sn(t, 1.9, i * 0.17) * 9) * k} ${x + 210} ${y - 190 * k}`} stroke={OUT} strokeWidth={21 * k} fill="none" /><path d={`M${x} ${y - 190 * k}Q${x + 105} ${y - (70 + sn(t, 1.9, i * 0.17) * 9) * k} ${x + 210} ${y - 190 * k}`} stroke="#d1503e" strokeWidth={12 * k} fill="none" /></g> : null;
      })}
      {[...Array(13)].map((_, i) => post(-1250 + i * 210 + s, y, k))}
    </g>
  );
  return (
    <g>
      <Roll id="mountain" x={(v.cx - 960) * 0.25 + 268} v={{...v, cx: 960, cy: 600}} d={1} />
      <Mist t={t} y={760} o={0.35} v={24} />
      <Layer v={v}>
        {ropes(905, 0.82, 30)}
        <Goat t={t} x={650} y={990} s={1.35} look={sn(t, 2.2) * 5} />
        <Her t={t} id={t > one + 0.55 ? 'wave' : 'think'} x={1040} y={1000} gh={640} mood={t > one + 0.55 ? 'laugh' : 'happy2'} lx={-0.8} wag={t > one + 0.55 ? sn(t, 0.6) * 9 : undefined} />
        <g transform="translate(1400 960)">
          <path d="M-90 50L-40 -250M90 50L40 -250" stroke={OUT} strokeWidth={26} strokeLinecap="round" />
          <path d="M-90 50L-40 -250M90 50L40 -250" stroke="#a87343" strokeWidth={15} strokeLinecap="round" />
          <g transform={`rotate(${sn(t, 3) * 1.2})`} stroke={OUT} strokeWidth={8}>
            <rect x={-170} y={-420} width={340} height={300} rx={18} fill="url(#pWood)" />
            <rect x={-146} y={-396} width={292} height={252} rx={8} fill="#2c4a45" strokeWidth={5} />
          </g>
          <Txt x={0} y={-330} s={46} c="#f6ead0">VOTERS</Txt>
          <g transform={`translate(0 -225) scale(${popIn(t, one, 0.4)})`}><Txt x={0} y={50} s={150} c="#ffd97a">1</Txt></g>
        </g>
        {ropes(1050, 1.05, 0)}
      </Layer>
      <Motes t={t} n={24} c="#fff3cf" r={3.4} o={0.6} />
    </g>
  );
};
const S0: React.FC<T> = ({t}) => (
  <g>
    <Paint />
    <Shots
      t={t}
      list={[
        {a: 0, d: (t) => <S0A t={t} />},
        {a: wd(0, 'carrying') - 0.25, d: (t) => <S0B t={t} />, how: 'whip'},
        {a: wd(0, 'end') - 0.35, d: (t) => <S0C t={t} />, how: 'iris', x: 1100, y: 560, c: '#fff4e0'},
        {a: wd(0, 'For') - 0.25, d: (t) => <S0D t={t} />, how: 'whip'},
      ]}
    />
  </g>
);

/* ---------------- 1  Nearly a billion others. Would anybody notice? ---------------- */
const PEAK: P = [1500, 152]; // the summit in the painting
const Lights: React.FC<{t: number; n: number; on?: number; o?: number}> = ({t, n, on = 1, o = 1}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = rnd(i * 2.17) ** 0.7,
        x = -90 + rnd(i * 7.31) * 2100,
        y = 640 + q * 470 + Math.sin(x / 210) * 26,
        s = 1.4 + q * 4.6,
        tw = 0.55 + 0.45 * Math.abs(sn(t, 1.6 + rnd(i) * 2.4, rnd(i * 5)));
      return (
        <g key={i} opacity={cl(on * 2.6 - rnd(i * 3.3) * 1.6) * tw * o}>
          <circle cx={x} cy={y} r={s * 2.7} fill="#ffc65a" opacity=".28" />
          <circle cx={x} cy={y} r={s} fill="#ffe9a8" />
        </g>
      );
    })}
  </g>
);
/** the country at night: a sea of lights below, one light on the summit */
const Dusk: React.FC<{t: number; v: View; lone: number; feel: Feel; big?: number; on?: number; boost?: number; children?: any; ly?: number}> = ({t, v, lone, feel, big = 13, on = 1, boost = 0, children, ly = 0.6}) => (
  <g>
    <defs>
      <linearGradient id="low" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#050c26" stopOpacity="0" /><stop offset=".6" stopColor="#050c26" stopOpacity=".6" /></linearGradient>
    </defs>
    <Place id="mountain" v={v} d={1}>
      <rect x={-100} y={-60} width={2120} height={1200} fill="#3a55a8" style={{mixBlendMode: 'multiply'}} />
      <rect x={-100} y={-60} width={2120} height={1200} fill="#0b1740" opacity={0.24} />
      <rect x={-100} y={380} width={2120} height={760} fill="url(#low)" />
      {[...Array(40)].map((_, i) => <circle key={i} cx={rnd(i * 3) * 1920} cy={rnd(i * 5) * 300 - 40} r={1.2 + rnd(i) * 2} fill="#dfe8ff" opacity={0.3 + 0.6 * Math.abs(sn(t, 2 + rnd(i) * 2, rnd(i * 2)))} />)}
      <Lights t={t} n={620} on={on} o={0.85 + boost * 0.15} />
      {children}
      {boost > 0 && <Glow x={PEAK[0]} y={PEAK[1]} r={1250} c="#ffb84a" o={0.55 * boost} />}
      {boost > 0 && [0, 1, 2].map((i) => {
        const q = (t * 0.55 + i / 3) % 1;
        return <circle key={i} cx={PEAK[0]} cy={PEAK[1] - big * 0.8} r={big + q * 1300} fill="none" stroke="#ffe28a" strokeWidth={5} opacity={0.4 * boost * (1 - q)} />;
      })}
      <Dot t={t} x={PEAK[0]} y={PEAK[1] - big * 0.8} r={big} feel={feel} glow={lone * 2} ly={ly} />
      {lone < 1 && <circle cx={PEAK[0]} cy={PEAK[1] - big * 0.8} r={big * 1.06} fill="#10204a" opacity={0.62 * (1 - lone)} />}
    </Place>
  </g>
);
const S1A: React.FC<T> = ({t}) => {
  const bil = wd(1, 'billion'),
    too = wd(1, 'vote') - 0.1,
    v = fly(t, [[L(1) - 0.4, 820, 620, 1.75], [bil + 0.4, 940, 590, 1.2], [too, 960, 560, 1.02], [too + 1, 960, 550, 1.05]]),
    k = pr(t, L(1), bil + 0.75, eo);
  const cheer = (x: number) => pr(t, too + Math.abs(x - 960) / 4200, too + 0.25 + Math.abs(x - 960) / 4200);
  return (
    <g>
      <Place id="city" v={v} d={0.55} />
      <Clouds t={t} y={90} n={3} c="#ffffff" o={0.3} v={22} />
      <Layer v={v} d={0.8}>
        <Crowd t={t} rows={[{y: 868, gh: 300, gap: 118, v: 46, seed: 3}, {y: 912, gh: 370, gap: 146, v: -62, seed: 11}]} cheer={cheer} x0={-350} x1={2300} />
      </Layer>
      <Layer v={v}>
        <Crowd t={t} rows={[{y: 985, gh: 480, gap: 190, v: 80, seed: 23}, {y: 1090, gh: 640, gap: 262, v: -96, seed: 41}]} cheer={cheer} x0={-300} x1={2250} />
      </Layer>
      <g transform={`translate(960 150) scale(${popIn(t, L(1) - 0.05, 0.4)})`}>
        <Pop t={t} a={L(1) - 0.3} x={0} y={0} s={132} c={GOLD}>{`${(96.8 * k).toFixed(1)} crore voters`}</Pop>
      </g>
      <Pop t={t} a={bil} x={960} y={272} s={62}>968 million people</Pop>
    </g>
  );
};
const S1B: React.FC<T> = ({t}) => {
  const a = wd(1, 'Would') - 0.35,
    not = wd(1, 'notice'),
    skip = wd(1, 'skipped') - 0.1,
    v = fly(t, [[a, 960, 700, 1.25], [a + 0.7, 960, 560, 1.03], [not + 0.3, 1040, 500, 1.12], [skip, 1430, 240, 1.9], [LE(1) + 0.9, 1480, 200, 2.2]]);
  const lone = 1 - pr(t, skip + 0.35, skip + 0.7) * 0.75;
  // a dotted path that visits lights and hops right over hers
  const hop = [[880, 322], [1040, 262], [1205, 236], [1362, 214], [1640, 214], [1780, 270], [1960, 330]] as P[],
    n = kf(t, [[not, 0], [skip, 3], [skip + 0.45, 4], [LE(1) + 0.5, 6]]);
  const pts = [...Array(121)].map((_, i) => {
    const u = (i / 120) * 6,
      k = Math.min(5, Math.floor(u)),
      f = u - k,
      h = k === 3 ? 190 : 46;
    return [mix(hop[k][0], hop[k + 1][0], f), mix(hop[k][1], hop[k + 1][1], f) - Math.sin(f * Math.PI) * h] as P;
  });
  const m = Math.floor((n / 6) * 120),
    [hx, hy] = pts[m];
  return (
    <g>
      <Dusk t={t} v={v} lone={lone} feel={t > skip + 0.3 ? 'sad' : t > not ? 'oh' : 'smile'} ly={t > skip && t < skip + 0.4 ? -1 : 0.6} on={pr(t, a, a + 0.9)}>
        {hop.map(([x, y], i) => i !== 9 && <g key={i} opacity={cl(n - i + 1)}><circle cx={x} cy={y} r={17} fill="#ffc65a" opacity=".3" /><circle cx={x} cy={y} r={7.5} fill="#ffe9a8" /></g>)}
        {t > not && <path d={'M' + pts.slice(0, m + 1).map((p) => p.join(' ')).join('L')} fill="none" stroke="#ff9a7e" strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" />}
        {t > not && <g transform={`translate(${hx} ${hy - 14})`}><path d="M-13 -9L15 0L-13 9L-7 0Z" fill="#ff9a7e" stroke={NAVY} strokeWidth={3} transform={`rotate(${m < 120 ? (Math.atan2(pts[m + 1][1] - hy, pts[m + 1][0] - hx) * 180) / Math.PI : 0}) translate(0 14)`} /></g>}
      </Dusk>
      <Pop t={t} a={skip + 0.4} b={LE(1) + 0.9} x={960} y={900} s={120} c="#ff9a7e" r={-3}>skipped?</Pop>
    </g>
  );
};
const S1: React.FC<T> = ({t}) => (
  <g>
    <Paint />
    <Shots t={t} list={[{a: 0, d: (t) => <S1A t={t} />}, {a: wd(1, 'Would') - 0.35, d: (t) => <S1B t={t} />, how: 'dis'}]} />
  </g>
);

/* ---------------- 2  Every citizen of eighteen or older ---------------- */
const S2A: React.FC<T> = ({t}) => {
  const p = wd(2, 'whole') - 0.1,
    v = fly(t, [[L(2) - 0.4, 1480, 200, 2.2], [p, 1490, 200, 2.4], [p + 0.5, 1100, 470, 1.12], [wd(2, 'India'), 1060, 500, 1.16]]),
    b = pr(t, p, p + 0.4, back);
  return (
    <g>
      <Dusk t={t} v={v} lone={0.25 + 0.75 * cl(b)} feel={t > p ? 'joy' : t > L(2) ? 'oh' : 'sad'} big={13 + b * 30} boost={cl(b)} />
      <Sparks t={t} n={14} x={900} y={60} w={900} h={420} r={22 * cl(b)} />
    </g>
  );
};
const TEEN: Look = {skin: '#b87545', hair: 'braids', hc: '#2b2526', top: 'kurta', c: '#f0a7b0', legs: '#7a4f7a', wd: 0.86, tall: 0.95};
const GRAN: Look = {skin: '#c98858', hair: 'bun', hc: '#e6e2da', top: 'jacket', c: '#b5533f', c2: '#f3e3c0', legs: '#8c4a78', glasses: true, chair: true};
const S2B: React.FC<T> = ({t}) => {
  const a = wd(2, 'India') - 0.25,
    e18 = wd(2, 'eighteen'),
    old = wd(2, 'older') - 0.2,
    vote = wd(2, 'vote'),
    v = knock(fly(t, [[a, 760, 590, 1.18], [wd(2, 'who'), 880, 560, 1.2], [e18 + 0.3, 940, 540, 1.16], [old, 960, 540, 1.03], [vote + 0.6, 1040, 545, 1.06]]), t, e18, 10);
  const gate = pr(t, e18 + 0.1, e18 + 0.45, back),
    tw = pr(t, a, wd(2, 'citizen'), lin),
    go = pr(t, e18 + 0.55, vote - 0.1, (x) => x),
    tx = mix(mix(240, 700, tw), 1330, go),
    walking = tw < 1 || (go > 0 && go < 1),
    gx = mix(-420, 1720, pr(t, old, vote + 0.35, (x) => x * (1.5 - 0.5 * x)));
  const dotTeen = popIn(t, e18 + 0.25, 0.4),
    TY = 985;
  return (
    <g>
      <Place id="city" v={v} d={0.6} />
      <Layer v={v} d={0.8}>
        <Crowd t={t} rows={[{y: 880, gh: 330, gap: 270, v: 52, seed: 7}]} x0={-350} x1={2300} />
      </Layer>
      <Layer v={v}>
        {/* the gate */}
        <g stroke={OUT} strokeWidth={7} strokeLinejoin="round">
          <rect x={900} y={350} width={44} height={630} rx={10} fill="url(#pCoral)" />
          <path d="M922 372Q950 216 1140 216Q1330 216 1358 372" fill="none" strokeWidth={62} />
          <path d="M922 372Q950 216 1140 216Q1330 216 1358 372" fill="none" stroke="#ee7a60" strokeWidth={48} />
          <rect x={1336} y={350} width={44} height={610} rx={10} fill="url(#pCoral)" />
          <circle cx={1140} cy={216} r={96} fill={gate > 0.5 ? 'url(#pGold)' : 'url(#pCream)'} />
        </g>
        <g transform={`translate(1140 216) scale(${1 + 0.14 * jump(t, e18, 0.4, 1)})`}><Txt x={0} y={30} s={84} c={NAVY}>18+</Txt></g>
        <g transform={`translate(1356 720) rotate(${gate * 78})`} stroke={OUT} strokeWidth={6}>
          <rect x={-424} y={-19} width={440} height={38} rx={19} fill="#fff3d6" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-370 + i * 100} -16h46l-22 32h-46z`} fill="#e8694f" stroke="none" />)}
          <circle r={26} fill="url(#pGold)" />
        </g>
        <Person t={t} x={tx} y={TY} gh={600} look={TEEN} ph={walking ? steps(tx, 600) : undefined} mood={t > e18 ? 'laugh' : 'worry'} ly={t > e18 ? 0 : -0.4} up={jump(t, e18 + 0.08, 0.5, 90)} L={t > e18 + 0.2 ? [-310, -1900] : [-120, -1090]} hl="open" R={t > e18 + 0.2 ? [240, -1130] : [130, -1080]} hold={
          <g transform={`translate(${t > e18 + 0.2 ? 250 : 20} -1110) scale(1.5)`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
            <ellipse cy={6} rx={112} ry={16} fill="#fffaf0" />
            <path d="M-86 0V-66Q0 -86 86 -66V0Q0 22 -86 0Z" fill="#ffb8c2" />
            <path d="M-86 -66Q-86 -84 0 -86Q86 -84 86 -66Q80 -40 60 -56Q44 -30 24 -52Q0 -26 -24 -52Q-44 -30 -60 -56Q-80 -40 -86 -66Z" fill="#fffaf0" />
            <g stroke="none"><Txt x={0} y={-90} s={94} c={t > e18 ? '#d1503e' : '#4a7f95'}>{t > e18 ? '18' : '17'}</Txt></g>
            {[-34, 34].map((x) => <path key={x} transform={`translate(${x} -168)`} d={`M0 0Q-12 -14 ${sn(t, 0.3, x) * 5} -36Q14 -14 0 0Z`} fill="#ffb52e" strokeWidth={3} />)}
          </g>
        } />
        <Dot t={t} x={tx - 10} y={TY - 780 - jump(t, e18 + 0.08, 0.5, 90)} r={46 * dotTeen} feel="joy" />
        <Confetti t={t} a={e18} x={tx} y={560} n={44} v={900} life={2.4} />
        {/* and older: overtakes everyone */}
        {t > old && (
          <g>
            <Person t={t} x={gx} y={1040} gh={640} look={GRAN} ph={gx / 50} a={-5} mood="laugh" lx={0.6} L={[-150, -860]} R={[330, -1940]} hr="point" />
            <Dot t={t} x={gx + 70} y={1040 - 770} r={46} feel="joy" lx={0.6} />
            {[0, 1, 2].map((i) => <rect key={i} x={gx - 420 - i * 40} y={700 + i * 110} width={170 + i * 30} height={8} rx={4} fill="#fff" opacity=".7" />)}
          </g>
        )}
      </Layer>
      <Pop t={t} a={wd(2, 'right')} b={wd(2, 'Rich') - 0.2} x={960} y={985} s={96} c={GOLD}>the right to vote</Pop>
    </g>
  );
};
/* one long line of different people, and the same light for each */
const RICH: Look = {skin: '#d9a273', hair: 'vip', hc: '#4a3a34', top: 'jacket', c: '#6b3f6f', c2: '#fffaf0', legs: '#3a3346', wd: 1.22, sash: false, tache: '#4a3a34', shoe: '#2c2326'};
const WORK: Look = {skin: '#8f5733', hair: 'short', top: 'shirt', c: '#d8c7a0', legs: '#6b5a4c', wd: 1.0};
const ROW: [Look, number][] = [[RICH, 0], [WORK, 0], [TOWN[0], 1], [TOWN[2], 1], [TOWN[1], 1], [TOWN[5], 1], [TOWN[7], 2], [TOWN[4], 2], [TOWN[6], 2], [{...TOWN[1], c: '#3f7d84', c2: '#f3d78e', legs: '#d1503e', wd: 1.12, skin: '#a8683c', hair: 'long'}, 3], [TOWN[3], 3], [TOWN[9], 3]];
const HELLO = ['Vanakkam!', 'Nomoskar!', 'Namaste!'];
const Line: React.FC<{t: number; at: number[]; all?: number}> = ({t, at, all = 1e9}) => (
  <g>
    {ROW.map(([q, g], i) => {
      const a = at[g] + (g === 0 ? i * 0.3 : ((i * 7) % 3) * 0.09),
        x = i * 400,
        on = t > a,
        up = jump(t, a, 0.45, 80) + (t > all ? Math.abs(Math.sin((t - all) * 6 + i)) * 50 : 0),
        k = popIn(t, a + 0.05, 0.4),
        gh = 640;
      return (
        <g key={i}>
          <Person
            t={t} x={x} y={1000 + (i % 2) * 14} gh={gh} look={q} up={up} seed={i} mood={on ? (i % 2 ? 'laugh' : 'happy2') : 'calm'} lx={on ? 0 : 0.5} turn={i % 2 ? 0 : 1}
            L={i === 1 ? [-190, -1760] : undefined}
            R={i === 1 ? [190, -1760] : on ? [330 + sn(t, 0.8, i * 0.2) * 24, -1900] : undefined}
            hr={on ? 'open' : 'fist'}
            hat={i === 0 ? <g><rect x={-86} y={-192} width={86} height={58} rx={24} fill="#1f1a2b" transform="translate(22 14)" /><rect x={8} y={-192} width={86} height={58} rx={24} fill="#1f1a2b" transform="translate(22 14)" /><path d="M-56 -164l22 -10M38 -164l22 -10" stroke="#fff" strokeWidth={8} opacity=".6" /></g> : undefined}
            front={i === 0 ? <g fill="none" stroke="#a96c14" strokeWidth={26}><path d="M-86 -1466Q0 -1130 86 -1466" /><path d="M-86 -1466Q0 -1130 86 -1466" stroke="#f7cf5a" strokeWidth={15} strokeDasharray="18 7" /></g> : undefined}
            hold={i === 1 ? <g stroke={OUT} strokeWidth={8} strokeLinejoin="round"><path d="M-200 -1810H200L150 -1720H-150Z" fill="#c79a5c" />{[0, 1, 2, 3, 4].map((b) => <rect key={b} x={-176 + (b % 3) * 116 + (b > 2 ? 56 : 0)} y={b > 2 ? -1940 : -1874} width={112} height={62} rx={6} fill={b % 2 ? '#c55a3e' : '#d8714f'} />)}</g> : undefined}
          />
          <Dot t={t} x={x + (i === 1 ? 0 : 128)} y={1000 - gh * (i === 1 ? 1.19 : 1.2) - up - sn(t, 2, i * 0.17) * 6} r={48 * k} feel="joy" seed={i * 0.7} />
          {g === 2 && t > a && t < at[3] + 0.6 && (
            <g transform={`translate(${x - 78} ${292 + (i % 2) * 6}) scale(${k})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round">
              <path d="M-124 -66H124Q148 -66 148 -42V18Q148 42 124 42H76L52 84L36 42H-124Q-148 42 -148 18V-42Q-148 -66 -124 -66Z" fill="#fffaf0" transform="translate(0 -110)" />
              <g stroke="none"><Txt x={0} y={-108} s={42} c={NAVY}>{HELLO[i - 6]}</Txt></g>
            </g>
          )}
        </g>
      );
    })}
  </g>
);
const S2C: React.FC<T> = ({t}) => {
  const at = [wd(2, 'Rich') - 0.05, wd(2, 'religion') - 0.25, wd(2, 'language') - 0.2, wd(2, 'gender') - 0.2],
    out = wd(2, 'That', 2) - 0.1,
    u = wd(2, 'universal'),
    ad = wd(2, 'adult'),
    fr = wd(2, 'franchise');
  const v = fly(t, [[at[0] - 0.3, 170, 570, 1.12], [at[1] - 0.3, 300, 570, 1.12], [at[1] + 0.2, 1400, 560, 1.04], [at[2] - 0.35, 1480, 560, 1.04], [at[2] + 0.1, 2790, 560, 1.06], [at[3] - 0.3, 2840, 560, 1.06], [at[3] + 0.15, 4000, 560, 1.1], [out, 4030, 560, 1.1], [out + 0.85, 2200, 190, 0.44], [LE(2) + 0.9, 2200, 200, 0.455]]);
  const wide = pr(t, out, out + 0.8);
  return (
    <g>
      <Roll id="city" x={v.cx * 0.42} v={{...v, cx: 960, cy: mix(610, 650, wide), z: mix(1.16, 1.03, wide)}} d={1} />
      {wide < 1 && <Clouds t={t} y={80} n={3} c="#fff" o={0.3 * (1 - wide)} />}
      <g opacity={wide}>
        <Crowd t={t} rows={[{y: 900, gh: 250, gap: 108, v: 0, seed: 5}]} cheer={() => cl(wide)} dots={wide} />
      </g>
      {wide > 0 && <Rays x={960} y={330} n={18} c="#e8a03c" o={0.2 * wide} a={t * 6} />}
      <Layer v={v}>
        <Line t={t} at={at} all={out + 0.3} />
      </Layer>
      {([['UNIVERSAL', u, 125, 'everybody'], ['ADULT', ad, 270, '18 or older'], ['FRANCHISE', fr, 415, 'the right to vote']] as [string, number, number, string][]).map(([w, a, y, s], i) => (
        <g key={w}>
          <Pop t={t} a={a - 0.05} x={560} y={y} s={124} c={GOLD}>{w}</Pop>
          <Pop t={t} a={a + 0.22} x={1390} y={y} s={76}>{s}</Pop>
        </g>
      ))}
      <Confetti t={t} a={fr} x={960} y={500} n={70} v={1500} life={3} />
    </g>
  );
};
const S2: React.FC<T> = ({t}) => (
  <g>
    <Paint />
    <Shots t={t} list={[{a: 0, d: (t) => <S2A t={t} />}, {a: wd(2, 'India') - 0.25, d: (t) => <S2B t={t} />, how: 'iris', x: 1450, y: 160, c: '#ffe9a8'}, {a: wd(2, 'Rich') - 0.3, d: (t) => <S2C t={t} />, how: 'whip'}]} />
  </g>
);

/* ---------------- 3  Every vote weighs the same ---------------- */
const PL: P = [643, 604],
  PR: P = [1288, 604]; // the two pans in the painting, which never move
const Coins: React.FC<{x: number; y: number; s?: number; jig?: number}> = ({x, y, s = 1, jig = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={3}>
    {[[0, 0], [-26, 2], [26, 2], [-13, -9], [13, -9], [0, -18], [-38, 6], [38, 6]].map(([a, b], i) => (
      <g key={i} transform={`translate(${a} ${b - jig * (6 + (i % 3) * 7)})`}><ellipse rx={16} ry={7} cy={4} fill="#a96c14" /><ellipse rx={16} ry={7} fill="#f7cf5a" /></g>
    ))}
  </g>
);
const Sack: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round">
    <path d="M-16 -78Q-62 -40 -56 -8Q-50 6 0 6Q50 6 56 -8Q62 -40 16 -78Z" fill="#c9a06a" />
    <path d="M-16 -78Q-62 -40 -56 -8Q-50 4 -18 5Q-34 -36 -8 -76Z" fill={OUT} opacity=".16" stroke="none" />
    <path d="M-20 -98Q0 -84 20 -98L14 -76H-14Z" fill="#dcb984" />
    <path d="M-18 -77H18" strokeWidth={8} stroke="#8a5a30" />
    <circle cy={-34} r={17} fill="#f7cf5a" />
  </g>
);
const S3: React.FC<T> = ({t}) => {
  const w1 = wd(3, 'vote') - 0.15,
    same = wd(3, 'same'),
    rich = wd(3, 'The', 2) - 0.3,
    one = wd(3, 'one'),
    wom = wd(3, 'The', 4) - 0.25,
    tie = wd(3, 'A') - 0.2,
    perf = wd(3, 'tie');
  const lands = [wd(3, 'person') - 0.1, wd(3, 'in'), wd(3, 'country') - 0.1, wd(3, 'on') + 0.05, wd(3, 'side') + 0.05];
  let v = fly(t, [[L(3) - 0.4, 960, 800, 1.5], [w1, 960, 660, 1.2], [same, 966, 470, 1.34], [rich - 0.05, 966, 470, 1.38], [rich + 0.4, 690, 440, 2.0], [wom, 700, 440, 2.1], [wom + 0.45, 1240, 440, 2.0], [tie, 1240, 440, 2.06], [tie + 0.5, 966, 500, 1.1], [LE(3) + 0.9, 966, 480, 1.2]]);
  lands.forEach((a) => (v = knock(v, t, a + 0.24, 11, 0.3)));
  const jig = [...lands, tie + 0.6, tie + 1.0, tie + 1.4].reduce((m, a) => m + jump(t, a + 0.22, 0.26, 1), 0);
  const stomp = [tie + 0.28, tie + 0.7, tie + 1.12].reduce((m, a) => m + jump(t, a, 0.36, 60), 0);
  const drop = (i: number, y: number) => mix(-260, y, pr(t, lands[i], lands[i] + 0.24, (x) => x * x));
  const RX = PL[0],
    k = pr(t, w1, w1 + 0.5, lin);
  const rIn = pr(t, rich + 0.15, rich + 0.42, (x) => x * x),
    wIn = pr(t, wom + 0.1, wom + 1.0, eo);
  const early = t < rich + 0.1;
  return (
    <g>
      <Paint />
      <Place id="scale" v={v} d={1}>
        {[...Array(16)].map((_, i) => <Glow key={i} x={[312, 480, 585, 655, 870, 1055, 1270, 1340, 1450, 1628, 20, 160, 540, 1390, 800, 1130][i]} y={[728, 780, 812, 834, 848, 848, 834, 812, 780, 728, 630, 480, 420, 420, 200, 200][i]} r={i < 11 ? 60 + 8 * sn(t, 1.6, i * 0.2) : 26} c="#ffd98a" o={0.5} />)}
        {/* votes streaming across the floor, all one size */}
        {[...Array(15)].map((_, i) => {
          const x = ((((i * 150 + t * 105) % 2250) + 2250) % 2250) - 160,
            h = Math.abs(Math.sin(t * 5.4 + i * 0.9)) * 44;
          return <g key={i}><ellipse cx={x} cy={1040} rx={34 - h * 0.25} ry={7} fill="#0c1424" opacity=".35" /><Dot t={t} x={x} y={1006 - h} r={34} feel={i % 3 ? 'smile' : 'joy'} seed={i} glow={0.6} lx={0.8} sq={h < 6 ? 0.1 : -0.04} /></g>;
        })}
        {/* one vote hops into each pan */}
        {([[PL, -1], [PR, 1]] as [P, number][]).map(([p, d]) => {
          const sx = 966 + d * 90;
          return early && t > w1 - 0.3 ? <Dot key={d} t={t} x={mix(sx, p[0], k)} y={mix(1000, p[1] - 44, k) - Math.sin(k * Math.PI) * 260} r={44} feel={k >= 1 ? 'joy' : 'oh'} glow={1.4} a={k < 1 ? k * 360 * d : 0} /> : null;
        })}
        {/* dead level, all the time */}
        {t > same - 0.15 && (
          <g opacity={cl((t - same + 0.15) * 5) * (t > rich && t < tie ? 0.35 : 1)}>
            <path d={`M${mix(966, 505, pr(t, same - 0.15, same + 0.3))} 604H${mix(966, 1427, pr(t, same - 0.15, same + 0.3))}`} stroke="#fff6cf" strokeWidth={5} strokeDasharray="18 14" strokeLinecap="round" strokeDashoffset={-t * 30} />
            <g transform="translate(966 604)" stroke={OUT} strokeWidth={4}>
              <rect x={-74} y={-21} width={148} height={42} rx={21} fill="#d9f0a0" />
              <path d="M-24 -20V20M24 -20V20" />
              <ellipse cx={sn(t, 1.3) * 2} rx={17} ry={12} fill="#fbfff0" />
            </g>
          </g>
        )}
        {/* the richest person, with everything they own */}
        {t > rich && (
          <g>
            {t > lands[0] && <Sack x={RX - 92} y={drop(0, 606)} s={0.95} a={-6} />}
            {t > lands[1] && <Sack x={RX + 96} y={drop(1, 606)} s={0.95} a={5} />}
            {t > lands[2] && (
              <g transform={`translate(${RX - 62} ${drop(2, 522)})`} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round">
                <rect x={-50} y={-44} width={100} height={44} rx={5} fill="#9a5a34" /><path d="M-50 -44Q-50 -84 0 -84Q50 -84 50 -44Z" fill="#b8713f" /><rect x={-12} y={-54} width={24} height={26} rx={5} fill="url(#pGold)" /><path d="M-34 -78V0M34 -78V0" strokeWidth={6} stroke="#f2be3a" />
              </g>
            )}
            {t > lands[3] && <Sack x={RX + 74} y={drop(3, 524)} s={0.85} a={9} />}
            <g>
              <Person t={t} x={RX + 2} y={mix(-160, 606, rIn) - stomp} gh={250} look={RICH} mood={t > tie + 1.6 ? 'laugh' : t > lands[4] + 0.2 || t > tie ? 'worry' : 'happy2'} lx={t > wom - 0.2 && t < tie ? 0.9 : 0} ly={t > lands[4] && t < wom ? 0.9 : 0} L={t > tie && t < tie + 1.6 ? [-300, -1880] : t > one ? [-260, -1000] : [-300, -1700]} R={t > tie && t < tie + 1.6 ? [300, -1880] : t > one ? [260, -1000] : [300, -1700]} hl="open" hr="open" shadow={false}
                hat={<g><rect x={-86} y={-178} width={82} height={52} rx={22} fill="#1f1a2b" transform="translate(22 0)" /><rect x={10} y={-178} width={82} height={52} rx={22} fill="#1f1a2b" transform="translate(22 0)" /></g>}
                front={<g fill="none" stroke="#a96c14" strokeWidth={26}><path d="M-86 -1466Q0 -1130 86 -1466" /><path d="M-86 -1466Q0 -1130 86 -1466" stroke="#f7cf5a" strokeWidth={15} strokeDasharray="18 7" /></g>} />
            </g>
            {t > lands[1] && <Coins x={RX - 30} y={drop(1, 604)} jig={jig} />}
            {t > lands[4] && <Coins x={RX + 40} y={drop(4, 606)} s={1.1} jig={jig} />}
            {t > lands[4] && (
              <g transform={`translate(${RX - 62} ${drop(4, 438)}) rotate(${jig * -6})`} stroke={OUT} strokeWidth={4} strokeLinejoin="round"><path d="M-34 0L-42 -40L-20 -22L0 -48L20 -22L42 -40L34 0Z" fill="url(#pGold)" /><circle cx={0} cy={-10} r={6} fill="#e0608a" /></g>
            )}
            {lands.map((a, i) => <Dust key={i} t={t} a={a + 0.22} x={RX + [-92, 96, -62, 74, 20][i]} y={604} r={64} n={8} c="#ffe9a8" />)}
            <Dot t={t} x={RX + 4} y={mix(-260, 312, rIn) - stomp * 1.1} r={34} feel={t > tie + 1.4 ? 'joy' : 'smile'} glow={1.6} />
          </g>
        )}
        {/* the woman, with nothing but her vote */}
        {t > wom && (
          <g>
            <path d={`M${PR[0]} ${mix(-330, 300, wIn)}L${PR[0] - 6} ${mix(-300, 360, wIn)}`} stroke="#ffe9a8" strokeWidth={3} opacity={1 - wIn} />
            <Her t={t} id={t > tie + 1.5 ? 'wave' : 'think'} x={PR[0]} y={mix(-60, 606, wIn)} gh={250} mood={t > tie + 1.5 ? 'laugh' : 'happy2'} lx={-0.9} a={sn(t, 1.4) * 5 * (1 - wIn)} shadow={false} wag={t > tie + 1.5 ? sn(t, 0.6) * 8 : undefined} />
            <Dot t={t} x={PR[0] + 4} y={mix(-354, 312, wIn)} r={34} feel="joy" glow={1.6} />
          </g>
        )}
        {/* the front lips of the pans, over the feet */}
        {([PL, PR] as P[]).map((p) => <path key={p[0]} d={`M${p[0] - 138} 601Q${p[0]} 626 ${p[0] + 138} 601L${p[0] + 134} 612Q${p[0]} 638 ${p[0] - 134} 612Z`} fill="#c9973a" stroke="#5a3a14" strokeWidth={2.5} />)}
      </Place>
      <Motes t={t} n={40} c="#ffe9a8" r={3.6} o={0.6} />
      <Pop t={t} a={wd(3, 'weighs')} b={rich} x={960} y={930} s={112} c={GOLD}>same weight</Pop>
      <Pop t={t} a={wd(3, 'perfect')} x={960} y={930} s={140} c={GOLD}>a perfect tie!</Pop>
      <Confetti t={t} a={perf} x={960} y={420} n={60} v={1500} life={3} />
    </g>
  );
};

/* ---------------- 4  Her name, and the ink ---------------- */
const S4A: React.FC<T> = ({t}) => {
  const see = wd(4, 'here') - 0.05,
    v = fly(t, [[L(4) - 0.4, 1240, 640, 1.35], [see, 1200, 640, 1.3], [see + 0.6, 930, 580, 1.06], [wd(4, 'officials'), 1010, 580, 1.14]]),
    x = mix(-160, 720, pr(t, see - 0.3, wd(4, 'officials') + 0.2, lin)),
    up = (i: number) => jump(t, see + i * 0.08, 0.4, 70),
    on = t > see + 0.1,
    roll = pr(t, see + 0.1, see + 0.9, eo);
  return (
    <Station t={t} v={v} sign={-9}>
      <path d={`M1240 985H${1240 - 1100 * roll}L${1200 - 1100 * roll} 1042H1250Z`} fill="#c2483f" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M1236 995H${1236 - 1090 * roll}M1244 1032H${1212 - 1090 * roll}`} stroke="#f2be3a" strokeWidth={5} />
      <ellipse cx={1218 - 1100 * roll} cy={1008} rx={32 - 16 * roll} ry={40 - 16 * roll} fill="#a83a34" stroke={OUT} strokeWidth={6} />
      <Person t={t} x={1370} y={1000} gh={620} look={LEADER} up={up(0)} mood={on ? 'laugh' : 'calm'} lx={on ? -0.9 : 0.5} turn={on ? -1 : 1} L={on ? [-330, -1250] : [-60, -1130]} R={on ? undefined : [70, -1100]} hl="open" />
      <Person t={t} x={1590} y={1006} gh={620} look={PORTER} up={up(1)} mood={on ? 'happy2' : 'calm'} lx={on ? -0.9 : 0} turn={on ? -1 : 0} R={on ? [150, -1640] : [70, -1000]} L={on ? undefined : [-70, -1000]} head={on ? 0 : 14 + sn(t, 2) * 3} />
      <Person t={t} x={1800} y={1000} gh={620} look={TALL} up={up(2)} mood={on ? 'shock' : 'calm'} lx={on ? -0.9 : 0} turn={on ? -1 : 0} L={on ? [-120, -1720 + sn(t, 0.25) * 20] : [-80, -1060]} R={on ? [230, -1300] : [90, -1060]} />
      <Box t={t} x={1180} y={1012 - jump(t, see, 0.42, 120) - (t > see + 0.6 ? Math.abs(Math.sin((t - see) * 8)) * 26 : 0)} s={0.62} legs={1} feel={on ? 'joy' : 'sleep'} lx={-0.8} L={on ? [-230, -260 + sn(t, 0.4) * 26] : undefined} R={on ? [236, -260 - sn(t, 0.4) * 26] : undefined} gl gr />
      <Her t={t} id="walk" x={x} y={1026} gh={640} ph={steps(x, 640, 215)} mood="happy2" lx={0.4} />
      <Goat t={t} x={x - 330} y={1046} s={1.05} ph={steps(x, 640, 215) * 1.4} />
    </Station>
  );
};
/* the desk: a register big enough for a city, with one line in it */
const Desk: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round">
    <rect x={-330} y={0} width={36} height={300} fill="#7e4f2b" />
    <rect x={294} y={0} width={36} height={300} fill="#7e4f2b" />
    <rect x={-320} y={20} width={640} height={150} fill="#9c6638" />
    <path d="M-320 70H320M-320 122H320" strokeWidth={3} opacity=".5" />
    <path d="M-350 -26H350L372 24H-372Z" fill="url(#pWood)" />
    <path d="M-330 -14H320" stroke="#e3b07c" strokeWidth={5} opacity=".7" />
  </g>
);
const S4B: React.FC<T> = ({t}) => {
  const a = wd(4, 'officials') - 0.25,
    find = wd(4, 'find'),
    name = wd(4, 'name'),
    list = wd(4, 'list'),
    v = fly(t, [[a, 1000, 600, 1.12], [find, 1040, 580, 1.2], [name - 0.1, 1080, 570, 1.24], [list + 0.6, 1060, 560, 1.3]]),
    un = pr(t, a + 0.15, name + 0.2, (x) => x),
    len = 1500 * un;
  const [mx, my] = [1090, 372];
  return (
    <g>
      <Place id="booth" v={v} d={0.9} />
      <Layer v={v}>
        <g style={{mixBlendMode: 'screen'}}><polygon points="640,250 860,250 1040,1080 520,1080" fill="#ffe9b0" opacity={0.12 + 0.03 * sn(t, 3)} /></g>
        <Person t={t} x={1500} y={1010} gh={820} look={LEADER} mood={t > list ? 'laugh' : 'happy2'} lx={-0.6} ly={0.9} turn={-1} head={-4} L={[-330, -1230]} R={[190, -980]} hl="fist" />
        <Desk x={1240} y={800} />
        {/* the list runs off the desk, across the floor, out past her feet */}
        <path d={`M1300 768H1000Q920 768 912 830V${Math.min(1000, 830 + len)}`} fill="none" stroke={OUT} strokeWidth={0} />
        <g stroke={OUT} strokeWidth={6} strokeLinejoin="round">
          <path d={`M1010 752L1330 752L1350 792H980Z`} fill="#fffaf0" />
          <path d={`M980 792H1130V${792 + Math.min(220, len)}H980Z`} fill="#fff6e2" />
          {len > 220 && <path d={`M980 1012H1130L${1100 - (len - 220)} 1050H${950 - (len - 220)}Z`} fill="#fffaf0" />}
          {len > 220 && <g><ellipse cx={965 - (len - 220)} cy={1020} rx={40} ry={44} fill="#f0e2c2" /><path d={`M${965 - (len - 220)} 1000a20 22 0 1 1 -14 24`} fill="none" strokeWidth={4} /></g>}
        </g>
        {[...Array(9)].map((_, i) => 812 + i * 22 < 792 + Math.min(220, len) && <path key={i} d={`M1000 ${816 + i * 22}H1108`} stroke="#c9b487" strokeWidth={3} />)}
        <Her t={t} id="look" x={560} y={1030} gh={820} mood={t > list ? 'happy' : 'calm'} lx={0.5} hop={jump(t, 1100 - 560 > 0 ? a + 0.9 : a, 0.35, len > 700 ? 26 : 0)} />
      </Layer>
      <Motes t={t} n={30} c="#ffe9b8" r={3.4} o={0.55} />
      {/* the magnifying glass finds the only line */}
      {(() => {
        const [sx, sy] = proj(v, mx, my),
          sw = t < name ? sn(t, 0.9) * 90 : 90 * Math.exp(-(t - name) * 5) * sn(t, 0.9),
          p = popIn(t, find - 0.2, 0.4);
        return (
          <g transform={`translate(${sx + sw + 20} ${sy - 60}) scale(${p * 1.15})`}>
            <path d="M150 160L262 280" stroke={OUT} strokeWidth={52} strokeLinecap="round" />
            <path d="M150 160L262 280" stroke="#a87343" strokeWidth={36} strokeLinecap="round" />
            <circle r={226} fill={OUT} />
            <circle r={218} fill="url(#pGold)" />
            <clipPath id="mag"><circle r={194} /></clipPath>
            <circle r={194} fill="#fffaf0" />
            <g clipPath="url(#mag)">
              <g transform={`translate(${-sw * 0.9} ${mix(420, 0, pr(t, find, name + 0.05, eo))})`}>
                {[-3, -2, -1, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-330 ${i * 92 + 48}H330`} stroke="#d9c8a2" strokeWidth={4} />)}
                <rect x={-300} y={-58} width={600} height={110} rx={12} fill="#ffe9a8" stroke="#d9a53a" strokeWidth={5} />
                <Txt x={-150} y={20} s={60} c={NAVY}>1</Txt>
                <g transform="translate(-52 0)">
                  <rect x={-42} y={-46} width={84} height={88} rx={8} fill="#cfe6e4" stroke={OUT} strokeWidth={4} />
                  <clipPath id="face1"><rect x={-40} y={-44} width={80} height={84} rx={6} /></clipPath>
                  <g clipPath="url(#face1)"><Her t={t} id="think" x={0} y={455} gh={500} mood="happy2" shadow={false} /></g>
                </g>
                <path d="M16 -16H78M16 14H60" stroke="#6b7a84" strokeWidth={9} strokeLinecap="round" />
                {t > list - 0.05 && <path d="M96 -4L118 22L160 -34" fill="none" stroke="#d1503e" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={140} strokeDashoffset={140 * (1 - pr(t, list - 0.05, list + 0.2))} />}
              </g>
            </g>
            <path d="M-130 -110Q-90 -160 -30 -166" stroke="#fff" strokeWidth={18} strokeLinecap="round" fill="none" opacity=".8" />
          </g>
        );
      })()}
    </g>
  );
};
const S4C: React.FC<T> = ({t}) => {
  const a = wd(4, 'They') - 0.2,
    mk = wd(4, 'finger') - 0.1,
    ink = wd(4, 'ink'),
    p = pr(t, mk, ink + 0.12, lin),
    v = fly(t, [[a, 980, 640, 1.0], [mk, 960, 520, 1.12], [ink + 0.3, 950, 500, 1.24], [wd(4, 'nobody'), 950, 500, 1.3]]),
    hy = mix(1250, 640, pr(t, a, a + 0.5, eo)),
    away = pr(t, ink + 0.25, ink + 0.7),
    bx = 1132 + away * 420,
    by = hy - 350 * 0.95 + p * 285 - away * 160 + (t < mk ? (mk - t) * -240 : 0);
  return (
    <g>
      <Place id="booth" v={{cx: 700, cy: 420, z: 2.1 + (v.z - 1) * 0.4}} d={1} />
      <rect width={1920} height={1080} fill="#2a1408" opacity=".34" />
      <Motes t={t} n={30} c="#ffe9b8" r={5} o={0.6} />
      <Layer v={v}>
        <g transform={`translate(960 ${hy + sn(t, 2.2) * 4}) rotate(${sn(t, 3.1) * 0.8}) scale(.95)`}><BigHand p={p} wet={t > ink ? 1 - pr(t, ink, ink + 1.2) * 0.7 : 1} /></g>
        {/* the official's marker */}
        <g transform={`translate(${bx} ${by}) rotate(${-32 + away * 20})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round">
          <path d="M0 0L16 -26H76V26H16Z" fill="#33204f" />
          <rect x={72} y={-36} width={320} height={72} rx={16} fill="#fff3d6" />
          <rect x={72} y={-36} width={70} height={72} rx={10} fill="#7a5ab0" />
          <path d="M160 -20H370" stroke="#fff" strokeWidth={10} opacity=".8" />
          <g transform="translate(300 0) scale(1.5)">
            <rect x={60} y={-64} width={420} height={126} rx={50} fill={LEADER.c} strokeWidth={6} />
            <rect x={36} y={-56} width={56} height={112} rx={20} fill={shade(LEADER.c, 0.82)} strokeWidth={6} />
            <path d="M46 -48Q-20 -70 -60 -44Q-84 -20 -64 6Q-80 44 -40 50Q10 66 46 46Z" fill={LEADER.skin} strokeWidth={6} />
            <path d="M-66 4Q-30 -4 -6 4M-60 -22Q-28 -28 0 -18M-44 28Q-20 22 0 28" fill="none" strokeWidth={5} />
          </g>
        </g>
        {t > ink && <Sparks t={t} n={7} x={1040} y={hy - 400} w={170} h={290} r={24} c="#d9c8ff" />}
      </Layer>
      <Pop t={t} a={ink - 0.05} x={420} y={300} s={130} c="#d9c8ff" edge="#2a1a45">ink!</Pop>
    </g>
  );
};
/* a customer who has been before */
const SLY: Look = {skin: '#c98858', hair: 'short', hc: '#3a2a22', top: 'jacket', c: '#7d6a4a', c2: '#e9dcc0', legs: '#4a4450', wd: 1.02};
const S4D: React.FC<T> = ({t}) => {
  const a = wd(4, 'nobody') - 0.25,
    vote = wd(4, 'vote'),
    tw = wd(4, 'twice') - 0.05,
    v = knock(fly(t, [[a, 860, 600, 1.1], [vote, 900, 580, 1.2], [tw + 0.3, 880, 540, 1.42], [LE(4) + 0.9, 880, 530, 1.5]]), t, tw, 12),
    x = mix(330, 700, pr(t, a, vote - 0.05, lin)),
    walking = t < vote - 0.05,
    fall = Math.max(0, t - tw - 0.08),
    gh = 700;
  return (
    <g>
      <Place id="city" v={v} d={0.7} />
      <Layer v={v} d={0.85}><Crowd t={t} rows={[{y: 900, gh: 360, gap: 230, v: 40, seed: 12}]} x0={-300} x1={2300} /></Layer>
      <Layer v={v}>
        <Person t={t} x={1240} y={985} gh={690} look={LEADER} turn={-1} lx={-1} ly={0.2} mood={t > tw - 0.15 ? 'sly' : 'happy2'} L={t > vote ? [-560, -1330] : [-190, -1000]} hl={t > vote ? 'point' : 'fist'} />
        <Desk x={1250} y={800} />
        <Box t={t} x={1390} y={776} s={0.66} feel={t > tw ? 'cross' : 'smile'} lx={-1} L={t > tw ? [-240, -150] : undefined} gl />
        <Person t={t} x={x} y={1010} gh={gh} look={SLY} ph={walking ? steps(x, gh) : undefined} mood={t > tw ? 'shock' : 'sly'} lx={t > tw ? 0.4 : sn(t, 0.7) * 0.9} ly={t > tw ? 0.5 : 0} R={[560, -1290]} hr="point" ink={popIn(t, vote - 0.1) * (1 + 0.1 * sn(t, 0.5))} L={t > tw ? [-300, -1500] : undefined} hl="open"
          hat={<g transform={`translate(${22 + fall * 60} ${-86 + 900 * fall * fall}) rotate(${fall * 260})`}><path d="M0 -14Q-50 -44 -104 14Q-130 22 -128 -6Q-120 38 -76 26Q-24 16 0 4Q24 16 76 26Q120 38 128 -6Q130 22 104 14Q50 -44 0 -14Z" fill="#1c1418" /></g>} />
      </Layer>
      <Cross t={t} a={tw} x={960} y={190} s={96} />
    </g>
  );
};
const S4: React.FC<T> = ({t}) => (
  <g>
    <Paint />
    <Shots t={t} list={[{a: 0, d: (t) => <S4A t={t} />}, {a: wd(4, 'officials') - 0.25, d: (t) => <S4B t={t} />, how: 'iris', x: 1120, y: 700, c: '#5b3a24'}, {a: wd(4, 'They') - 0.2, d: (t) => <S4C t={t} />, how: 'whip'}, {a: wd(4, 'nobody') - 0.25, d: (t) => <S4D t={t} />, how: 'whip'}]} />
  </g>
);

/* ---------------- 5  The secret ballot ---------------- */
/** the folding screen. Everything that matters happens behind it */
const Screen: React.FC<{t: number; x: number; y: number; open: number; h?: number}> = ({t, x, y, open, h = 610}) => (
  <g transform={`translate(${x} ${y})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round">
    <ellipse cy={0} rx={300} ry={20} fill="#1c0f0a" opacity=".3" stroke="none" />
    {[-1, 0, 1].map((d) => {
      const w = d ? 170 : 240,
        sk = d * (d ? 24 : 0) + (d === -1 ? -open * 130 : 0),
        x0 = d < 0 ? -120 - w * (1 - open * 0.75) : d ? 120 : -120,
        x1 = d < 0 ? -120 : d ? 120 + w : 120,
        y0 = d < 0 ? 26 : 0,
        y1 = d > 0 ? 26 : 0;
      return (
        <g key={d}>
          <path d={`M${x0} ${-h + y0}L${x1} ${-h + y1}V${y1 - 14}L${x0} ${y0 - 14}Z`} fill={d ? '#d9b98a' : '#ecd2a4'} transform={`skewY(${sk * 0})`} />
          <path d={`M${x0 + 18} ${-h + y0 + 20}L${x1 - 18} ${-h + y1 + 20}V${y1 - 36}L${x0 + 18} ${y0 - 36}Z`} fill={d ? '#4a9396' : '#5bacad'} strokeWidth={5} />
          <path d={`M${x0 + 30} ${-h + y0 + 34}L${x1 - 30} ${-h + y1 + 34}`} stroke="#fff" strokeWidth={7} opacity=".4" />
        </g>
      );
    })}
    <g transform={`translate(0 ${-h / 2})`} opacity=".9"><path d="M-40 -14V-46A40 44 0 0 1 40 -46V-14" fill="none" stroke="#ffd97a" strokeWidth={17} /><rect x={-60} y={-18} width={120} height={92} rx={16} fill="url(#pGold)" strokeWidth={6} /><circle cy={20} r={12} fill={OUT} /><path d="M0 24V46" strokeWidth={9} /></g>
  </g>
);
const S5A: React.FC<T> = ({t}) => {
  const st = wd(5, 'steps') - 0.35,
    beh = wd(5, 'screen') + 0.1,
    al = wd(5, 'alone'),
    v = fly(t, [[L(5) - 0.4, 640, 640, 1.16], [beh, 860, 600, 1.12], [al + 0.2, 1000, 570, 1.02], [al + 0.9, 980, 580, 1.08]]),
    x = mix(120, 850, pr(t, L(5) - 0.4, beh, lin)),
    shut = pr(t, beh - 0.05, beh + 0.3, back),
    turn = t > al - 0.05;
  return (
    <g>
      <Place id="booth" v={v} d={0.9} />
      <Layer v={v}>
        <g style={{mixBlendMode: 'screen'}}><polygon points="640,250 860,250 1040,1080 520,1080" fill="#ffe9b0" opacity={0.12 + 0.03 * sn(t, 3)} /></g>
        <Her t={t} id="walk" x={x} y={985} gh={760} ph={t < beh ? steps(x, 760, 215) : 0.8} mood="happy2" />
        <Screen t={t} x={870} y={1022} open={1 - cl(shut)} h={640} />
        {[LEADER, PORTER, TALL].map((q, i) => {
          const px = [1330, 1530, 1730][i],
            on = t > al - 0.1 + i * 0.12;
          return <Person key={i} t={t} x={px} y={1030 + (i % 2) * 14} gh={720} look={q} turn={on ? 1 : -1} lx={on ? 0.9 : -0.9} mood={on ? (i === 2 ? 'happy' : 'happy2') : 'calm'} up={jump(t, al - 0.1 + i * 0.12, 0.28, 34)} L={on ? [-52, -1610] : undefined} R={on ? [96, -1600] : undefined} hl="open" hr="open" />;
        })}
        <Dust t={t} a={beh + 0.15} x={870} y={1022} r={230} />
        {turn && [0, 1].map((i) => <g key={i} opacity={0.8}><Txt x={1330 + ((t * 70 + i * 160) % 330)} y={250 - ((t * 26 + i * 40) % 80)} s={56} c="#ffe9a8">♪</Txt></g>)}
      </Layer>
      <Motes t={t} n={30} c="#ffe9b8" r={3.4} o={0.55} />
    </g>
  );
};
/** a nosy pair of eyes */
const Eyes: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; ly?: number; k: number; wide?: number; seed?: number}> = ({t, x, y, s = 1, lx = 0, ly = 0, k, wide = 1, seed = 0}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * k})`}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <ellipse cx={d * 40} rx={36} ry={44 * wide} fill="#fffdf2" stroke={OUT} strokeWidth={8} />
          <circle cx={d * 40 + lx * 16} cy={ly * 18} r={wide > 1.1 ? 11 : 17} fill={OUT} />
          <circle cx={d * 40 + lx * 16 + 6} cy={ly * 18 - 7} r={5} fill="#fff" />
          <path d={`M${d * 40 - 34} ${-58 - d * sn(t, 1.9, seed) * 6}q34 -18 68 0`} fill="none" stroke={OUT} strokeWidth={11} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
const S5B: React.FC<T> = ({t}) => {
  const a = wd(5, 'This') - 0.3,
    sec = wd(5, 'secret'),
    c = pr(t, sec - 0.14, sec + 0.26, ei),
    v = fly(t, [[a, 820, 520, 1.12], [sec, 760, 480, 1.2], [sec + 0.5, 960, 540, 1.02]]);
  const half = (d: number) => {
    const X = d < 0 ? mix(-1100, 0, c) : mix(1920 + 1100 - 960, 960, c),
      sw = (1 - c) * 60 + Math.sin(t * 11) * 14 * Math.exp(-Math.max(0, t - sec - 0.2) * 3);
    return (
      <g transform={`translate(${X} 0)`}>
        <path d={`M-30 -40H960V1120Q${900 + sw} 1090 840 1120T720 1120T600 1120T480 1120T360 1120T240 1120T120 1120T-30 1120Z`} fill="#c2483f" stroke={OUT} strokeWidth={9} />
        {[...Array(9)].map((_, i) => <path key={i} d={`M${40 + i * 108} -40Q${60 + i * 108 + sn(t, 2.4, i * 0.12) * 14 + sw * 0.4} 540 ${36 + i * 108} 1120L${88 + i * 108} 1120Q${112 + i * 108 + sn(t, 2.4, i * 0.12) * 14} 540 ${84 + i * 108} -40Z`} fill={i % 2 ? '#8f2c2e' : '#e0705a'} opacity=".55" />)}
        <path d="M-30 1010H960" stroke="#f2be3a" strokeWidth={20} opacity=".9" />
      </g>
    );
  };
  const bp = pr(t, sec + 0.1, sec + 0.55, back);
  const peeks: [number, number, number][] = [[360, 1006, 0], [1560, 1000, 0.4], [1250, 1012, 0.75]];
  return (
    <g>
      <Place id="booth" v={v} d={1}>
        {/* eyes in every opening */}
        <Eyes t={t} x={738} y={mix(620, 455, popIn(t, a + 0.12, 0.3))} k={t > a + 0.1 ? 1 : 0} lx={-0.2} ly={0.9} s={0.95} />
        <Eyes t={t} x={535} y={400} k={popIn(t, a + 0.3, 0.25)} lx={0.8} ly={0.9} s={0.72} seed={0.3} />
        <Eyes t={t} x={1112} y={400} k={popIn(t, a + 0.42, 0.25)} lx={-0.9} ly={0.9} s={0.72} seed={0.6} />
        <Eyes t={t} x={1500} y={600} k={popIn(t, a + 0.5, 0.25)} lx={-0.9} ly={0.6} s={0.8} seed={0.8} />
      </Place>
      <Layer v={v}><Screen t={t} x={870} y={1090} open={0} h={560} /></Layer>
      {c > 0 && (
        <g>
          {half(-1)}
          {half(1)}
          <path d={`M-30 -40H1950V${70 * cl(c)}${[...Array(12)].map((_, i) => `Q${1870 - i * 165} ${(180 + sn(t, 2.2, i * 0.1) * 8) * cl(c)} ${1785 - i * 165} ${70 * cl(c)}`).join('')}V-40Z`} fill="#a83a34" stroke={OUT} strokeWidth={8} />
          {peeks.map(([x, y, d], i) => {
            const pk = pr(t, sec + 0.5 + d * 0.8, sec + 0.75 + d * 0.8, back) * (1 - pr(t, sec + 1.0 + d * 0.8, sec + 1.15 + d * 0.8));
            return <g key={i}><path d={`M${x - 120} 1100Q${x} ${1100 - pk * 230} ${x + 120} 1100Z`} fill="#22110e" /><Eyes t={t} x={x} y={y + 40} k={pk} s={0.72} ly={-0.9} lx={x < 900 ? 0.8 : -0.8} wide={1.2} /></g>;
          })}
          <Box t={t} x={960} y={mix(1420, 1010, bp)} s={1.35} legs={1} feel={t > sec + 0.9 ? 'cross' : 'sly'} lx={sn(t, 0.9) * 0.9} ly={t > sec + 0.6 ? 0.8 : 0} L={[-60 + sn(t, 0.3) * 4, -128]} R={[250, -230 + sn(t, 0.35) * 30]} gr />
        </g>
      )}
      <Pop t={t} a={sec - 0.02} x={960} y={300} s={172} c={GOLD}>SECRET BALLOT</Pop>
    </g>
  );
};
const BOSS: Look = {skin: '#d9a273', hair: 'bald', hc: '#4a3a34', top: 'jacket', c: '#4a4658', c2: '#d9cdb6', legs: '#3a3646', wd: 1.6, tache: '#4a3a34', tall: 1.08};
const S5C: React.FC<T> = ({t}) => {
  const a = wd(5, 'Nobody') - 0.3,
    pun = wd(5, 'punish'),
    ch = wd(5, 'choice'),
    v = knock(fly(t, [[a, 1080, 560, 1.12], [pun, 960, 520, 1.24], [ch, 900, 500, 1.34], [wd(5, 'because') + 0.4, 900, 500, 1.38]]), t, pun, 9),
    x = mix(1500, 1170, pr(t, a, pun, back)),
    deflate = pr(t, ch + 0.05, ch + 0.5, back);
  return (
    <Station t={t} v={v} sign={-9}>
      <Goat t={t} x={330} y={1010} s={1.1} look={-6} />
      <Her t={t} id="finger" x={700} y={1016} gh={700} mood={t > ch ? 'happy' : 'happy2'} lx={0.8} ly={-0.2} wag={t > ch - 0.1 ? sn(t, 0.5) * 7 : 0} />
      <Person t={t} x={x} y={1020} gh={780 - deflate * 60} look={BOSS} turn={-1} lx={-1} ly={0.4} a={mix(-9, 3, deflate)} mood={t > ch ? 'worry' : 'sly'} ph={t < pun ? steps(-x, 780) : undefined} L={t > ch ? [-330, -900] : [-520, -1390 + sn(t, 0.7) * 30]} R={t > ch ? undefined : [300, -1000]}
        hold={
          <g transform={`translate(${t > ch ? -370 : -600} ${t > ch ? -870 : -1430 + sn(t, 0.7) * 30}) rotate(${t > ch ? -60 : 0})`} stroke={OUT} strokeWidth={9}>
            <path d="M40 40L110 100" strokeWidth={40} strokeLinecap="round" /><path d="M40 40L110 100" strokeWidth={24} stroke="#a87343" strokeLinecap="round" />
            <circle r={128} cx={-60} cy={-60} fill="url(#pGlass)" strokeWidth={24} /><circle r={128} cx={-60} cy={-60} fill="none" stroke="#f2be3a" strokeWidth={12} />
          </g>
        } />
      {/* all he gets out of her */}
      <g transform={`translate(760 ${210 + sn(t, 2.2) * 5}) scale(${popIn(t, ch - 0.35, 0.4)})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round">
        <path d="M-120 -86H120Q150 -86 150 -56V46Q150 76 120 76H-10L-66 124L-62 76H-120Q-150 76 -150 46V-56Q-150 -86 -120 -86Z" fill="#fffaf0" />
        <path d="M-32 -14V-30A32 34 0 0 1 32 -30V-14" fill="none" strokeWidth={26} /><path d="M-32 -14V-30A32 34 0 0 1 32 -30V-14" fill="none" stroke="#f2be3a" strokeWidth={12} />
        <rect x={-50} y={-18} width={100} height={74} rx={14} fill="url(#pGold)" strokeWidth={6} /><circle cy={12} r={10} fill={OUT} strokeWidth={0} /><path d="M0 14V34" strokeWidth={8} />
      </g>
      {t > ch + 0.1 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${x - 90 + i * 90} ${250 - ((t * 40 + i * 30) % 70)}) rotate(${sn(t, 1.2, i * 0.3) * 14})`}><Txt x={0} y={0} s={96} c="#ff9a7e">?</Txt></g>)}
    </Station>
  );
};
/* her vote among all the others: watch carefully */
const S5D: React.FC<T> = ({t}) => {
  const a = wd(5, 'because') + 0.42,
    mixT = wd(5, 'nobody', 2) + 0.05,
    know = wd(5, 'know'),
    v = fly(t, [[a, 960, 560, 1.5], [mixT, 960, 600, 1.25], [know, 960, 590, 1.0], [LE(5) + 0.9, 960, 590, 1.05]]);
  const N = 45,
    sh = Math.max(0, t - mixT),
    en = cl(sh * 2);
  const spot = (i: number): [number, number, number] => {
    const c = i % 9,
      r = Math.floor(i / 9),
      gx = 330 + c * 157 + (r % 2) * 40,
      gy = 420 + r * 118,
      w = 2.2 + rnd(i * 3) * 1.6,
      R = (90 + 260 * rnd(i * 5)) * en * (1 - pr(t, know - 0.25, know + 0.15) * 0.9);
    return [gx + Math.cos(sh * w * (i % 2 ? 2.6 : -2.6) + i) * R * 1.4 - Math.cos(i) * R * 1.4 * (1 - en), gy + Math.sin(sh * w * 2.6 + i) * R * 0.5, r];
  };
  const HERS = 22,
    [hx, hy] = spot(HERS),
    drop = pr(t, a + 0.05, a + 0.5, (x) => x * x);
  return (
    <g>
      <Place id="counting" v={v} d={0.8} />
      <Night o={0.12} />
      <Layer v={v}>
        {[...Array(N)].map((_, i) => i !== HERS && ([i, ...spot(i)] as number[])).filter(Boolean).map((q: any) => <Dot key={q[0]} t={t} x={q[1]} y={q[2] - Math.abs(sn(t, 1.1, rnd(q[0]))) * 9} r={43} feel={t > know ? 'smug' : 'smile'} seed={rnd(q[0]) * 3} glow={0.7} lx={sh > 0 ? 0 : cl((hx - q[1]) / 200, -1, 1)} ly={sh > 0 ? 0 : -0.5} />)}
        <Dot t={t} x={hx} y={mix(-60, hy, drop) - Math.abs(sn(t, 1.1, rnd(HERS))) * 9} r={43} feel={t > know ? 'smug' : 'smile'} seed={rnd(HERS) * 3} glow={mix(1.8, 0.7, en)} />
        {en < 1 && <g opacity={1 - en}><circle cx={hx} cy={mix(-60, hy, drop)} r={62} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="26 14" transform={`rotate(${t * 90} ${hx} ${mix(-60, hy, drop)})`} /></g>}
      </Layer>
      <Person t={t} x={1500} y={1330} gh={1000} look={BOSS} turn={-1} lx={sn(t, 0.55) * 0.95} ly={0.1 + sn(t, 0.7) * 0.5} mood={t > know ? 'shock' : 'worry'} L={[-190, -1690 + sn(t, 0.3) * 24]} hl="open" head={sn(t, 0.9) * 5} shadow={false} />
      <Pop t={t} a={know - 0.05} x={860} y={190} s={150} c={GOLD}>which one?</Pop>
    </g>
  );
};
const S5: React.FC<T> = ({t}) => (
  <g>
    <Paint />
    <Shots t={t} list={[{a: 0, d: (t) => <S5A t={t} />}, {a: wd(5, 'This') - 0.3, d: (t) => <S5B t={t} />, how: 'cut'}, {a: wd(5, 'Nobody') - 0.3, d: (t) => <S5C t={t} />, how: 'whip'}, {a: wd(5, 'because') + 0.42, d: (t) => <S5D t={t} />, how: 'iris', x: 860, y: 230, c: '#f2be3a'}]} />
  </g>
);

/* ---------------- 6  One button, one slip, and one more button ---------------- */
const S6A: React.FC<T> = ({t}) => {
  const press = wd(6, 'button') + 0.1,
    beep = wd(6, 'Beep'),
    v = knock(fly(t, [[L(6) - 0.4, 960, 600, 1.1], [wd(6, 'one'), 1080, 560, 1.3], [press + 0.2, 1130, 540, 1.42], [beep + 0.3, 1060, 540, 1.2], [beep + 0.8, 1050, 540, 1.24]]), t, beep, 12),
    reachP = pr(t, L(6) - 0.2, press, eio),
    b = Math.max(jump(t, beep - 0.02, 0.5, 1), 0),
    hx = mix(660, 738, reachP),
    gh = 880,
    [fx, fy] = herPt('press', hx, 1040, gh, 798, 868);
  const BX = 1240,
    BY = 812,
    S = 1.25;
  return (
    <g>
      <Place id="booth" v={{...v, cx: v.cx - 260}} d={0.9} />
      {/* the inside of the screen, all round her */}
      <Layer v={v}>
        <g stroke={OUT} strokeWidth={9} strokeLinejoin="round">
          <path d="M1010 150H1760V1120H1010Z" fill="#d9b98a" />
          <path d="M1040 182H1730V1120H1040Z" fill="#4f9da0" strokeWidth={6} />
          <path d="M1760 150L2060 60V1160L1760 1120Z" fill="#c9a674" /><path d="M1788 178L2060 98V1160L1788 1112Z" fill="#3f8588" strokeWidth={6} />
        </g>
        <path d="M1066 210H1700" stroke="#fff" strokeWidth={8} opacity=".35" />
        <Her t={t} id="press" x={hx} y={1040} gh={gh} mood={t > beep ? 'shock' : 'happy2'} lx={0.6} ly={0.8} a={mix(-1.5, 0.8, reachP)} />
        <g transform="translate(1250 812)" stroke={OUT} strokeWidth={8} strokeLinejoin="round">
          <path d="M-270 0H290L316 46H-296Z" fill="url(#pWood)" /><rect x={-250} y={46} width={40} height={280} fill="#7e4f2b" /><rect x={232} y={46} width={40} height={280} fill="#7e4f2b" />
        </g>
        <Box t={t} x={BX} y={BY} s={S} feel={t > beep - 0.03 && t < beep + 0.5 ? 'shock' : t > press ? 'puff' : 'sly'} lx={t < press ? -0.2 : 0} ly={0.2} beep={b} sq={t > press ? 0.12 * Math.exp(-(t - press) * 5) * Math.cos((t - press) * 30) - b * 0.06 : 0} curtain={0.35} L={[(fx - BX) / S + 24, (fy - BY) / S - 58]} R={[232, -240 + sn(t, 0.34) * 24]} gr={t < press} />
        {/* the box holds up a cloth: the button she chooses is nobody's business */}
        <g transform={`translate(${fx + 24} ${fy - 70}) rotate(${sn(t, 1.4) * 1.5})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round">
          <path d={`M-104 -26H118Q126 60 ${112 + sn(t, 1.1) * 8} 176Q80 196 50 176T-12 176T-74 176Q-96 186 -110 172Q-96 60 -104 -26Z`} fill="#e8694f" />
          <path d="M-62 -20Q-54 70 -66 168M-10 -20Q-2 70 -14 168M46 -20Q54 70 44 168" fill="none" strokeWidth={4} opacity=".4" />
          <path d="M-104 -26H118" strokeWidth={16} /><path d="M-104 -26H118" stroke="#f2be3a" strokeWidth={8} />
        </g>
        {b > 0 && [0, 1, 2].map((i) => <circle key={i} cx={BX + 128} cy={BY - 350} r={40 + i * 60 + (t - beep) * 420} fill="none" stroke="#ffe28a" strokeWidth={12 - i * 2} opacity={cl(1 - (t - beep) * 1.9 - i * 0.12)} />)}
      </Layer>
      <Motes t={t} n={24} c="#ffe9b8" r={3.4} o={0.5} />
      <Pop t={t} a={beep - 0.02} b={wd(6, 'slip') - 0.1} x={1290} y={170} s={190} c={GOLD} r={-5}>BEEP!</Pop>
      <Pop t={t} a={wd(6, 'one')} b={beep - 0.15} x={1190} y={250} s={84}>no peeking!</Pop>
    </g>
  );
};
const S6B: React.FC<T> = ({t}) => {
  const a = wd(6, 'slip') - 0.25,
    app = wd(6, 'appears') - 0.1,
    chk = wd(6, 'check'),
    v = fly(t, [[a, 1000, 620, 1.02], [app, 1060, 560, 1.16], [chk, 980, 540, 1.24], [wd(6, 'And') + 0.2, 1000, 580, 1.18]]),
    dn = pr(t, a + 0.15, app + 0.5, eo),
    cut = pr(t, chk + 0.36, chk + 0.75, ei),
    X = 1215,
    sy = mix(-150, 372, dn) + cut * 560;
  return (
    <g>
      <Place id="booth" v={{...v, cx: v.cx - 260}} d={1} />
      <Layer v={v}>
        <Her t={t} id="look" x={660} y={1120} gh={1050} mood={t > chk ? 'happy' : t > app ? 'happy2' : 'calm'} lx={0.8} ly={t > app && t < chk ? sn(t, 0.7) * 0.5 : 0.2} a={t > chk ? sn(t, 0.4) * 1.6 : 0} />
        {/* the window: the slip drops down behind the glass */}
        <g stroke={OUT} strokeWidth={9} strokeLinejoin="round">
          <rect x={X - 262} y={96} width={524} height={760} rx={44} fill="url(#pNavy)" />
          <rect x={X - 262} y={96} width={524} height={96} rx={40} fill="#4f7f9a" />
          <rect x={X - 200} y={216} width={400} height={520} rx={22} fill="#0f2435" />
          <clipPath id="win"><rect x={X - 200} y={216} width={400} height={520} rx={22} /></clipPath>
          <g clipPath="url(#win)">
            <circle cx={X} cy={300} r={330} fill="#ffd98a" opacity=".22" stroke="none" />
            <g transform={`translate(${X} ${sy + 60}) rotate(${sn(t, 1.7) * 1.4 * (1 - cut) + cut * 16})`}>
              <path d={`M-138 -400H138V196${[...Array(12)].map((_, i) => `L${138 - (i + 0.5) * 23} ${i % 1 ? 196 : 210}L${138 - (i + 1) * 23} 196`).join('')}Z`} fill="#fffdf4" strokeWidth={6} />
              {/* what is on it stays between her and the slip */}
              {[...Array(25)].map((_, i) => <rect key={i} x={-90 + (i % 5) * 36} y={-90 + Math.floor(i / 5) * 36} width={36} height={36} fill={['#d8cfc0', '#b8b0a6', '#c9bfae', '#a59d95', '#e2dace'][Math.floor(rnd(i * 3.3 + Math.floor(t * 5) * 7.1) * 5)]} stroke="none" />)}
              <path d="M-84 128H84M-60 158H60" stroke="#c9c0b0" strokeWidth={13} strokeLinecap="round" />
            </g>
          </g>
          <rect x={X - 200} y={216} width={400} height={520} rx={22} fill="url(#pGlass)" opacity=".5" />
          <path d={`M${X - 150 + sn(t, 4) * 20} 690L${X + 40 + sn(t, 4) * 20} 236H${X + 104 + sn(t, 4) * 20}L${X - 86 + sn(t, 4) * 20} 690Z`} fill="#fff" opacity=".2" stroke="none" />
          <rect x={X - 150} y={776} width={300} height={34} rx={15} fill="#0f2435" />
          <rect x={X - 330} y={850} width={660} height={60} rx={16} fill="url(#pWood)" />
          <circle cx={X + 200} cy={144} r={17} fill={sn(t, 0.7) > 0 ? '#ff6a55' : '#8a3a34'} strokeWidth={6} />
        </g>
        <Box t={t} x={X + 318} y={858} s={0.8} feel={t > chk ? 'joy' : 'smile'} lx={-0.9} ly={-0.4} L={[-226, -250 + sn(t, 0.9) * 8]} gl R={t > chk ? [226, -270 + sn(t, 0.4) * 18] : undefined} />
        {t > chk + 0.1 && <g transform={`translate(${X - 330} 230) scale(${popIn(t, chk + 0.05, 0.35) * 1.5})`}><circle r={52} fill="#f2be3a" stroke={OUT} strokeWidth={7} /><path d="M-24 2L-6 22L28 -20" fill="none" stroke={OUT} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </Layer>
      <Motes t={t} n={24} c="#ffe9b8" r={3.4} o={0.5} />
      {(() => {
        const [x, y] = proj(v, X + 90, 330);
        return <Point t={t} a={wd(6, 'glass') - 0.1} b={chk + 0.2} x={x} y={y} dx={255} dy={-170} s={46}>only she can read it</Point>;
      })()}
    </g>
  );
};
const S6C: React.FC<T> = ({t}) => {
  const a = wd(6, 'And') - 0.3,
    none = wd(6, 'none'),
    but = wd(6, 'button', 2) - 0.15,
    well = wd(6, 'well'),
    v = knock(fly(t, [[a, 960, 520, 1.16], [none, 960, 560, 1.02], [but, 1000, 580, 1.05], [but + 0.6, 950, 570, 1.03], [well + 0.9, 950, 565, 1.05]]), t, but + 0.35, 14),
    rise = pr(t, but, but + 0.38, back);
  const btn = (x: number, c: string, k: number, press = 0) => (
    <g transform={`translate(${x} 960) scale(${k})`} stroke={OUT} strokeWidth={7}>
      <ellipse cy={36} rx={142} ry={44} fill="#17324a" />
      <path d={`M-118 ${-6 + press}V24Q-118 60 0 60Q118 60 118 24V${-6 + press}Z`} fill={shade(c, 0.7)} />
      <ellipse cy={-6 + press} rx={118} ry={36} fill={c} />
      <ellipse cx={-30} cy={-18 + press} rx={44} ry={8} fill="#fff" opacity=".4" stroke="none" />
    </g>
  );
  return (
    <g>
      <Place id="booth" v={{...v, cy: v.cy - 60}} d={0.9} />
      <rect width={1920} height={1080} fill="#2a1408" opacity=".18" />
      <Layer v={v}>
        <Her t={t} id="think" x={960} y={1500} gh={1360} mood={t > but + 0.3 ? 'happy2' : 'calm'} lx={t > but ? 0.7 : sn(t, 1.4) * 0.95} ly={0.7} shadow={false} />
        {/* the desk they are all standing on */}
        <path d="M-200 850H2120L2300 1300H-380Z" fill="#a87343" stroke={OUT} strokeWidth={9} />
        <path d="M-200 872H2130M-250 960H2170M-300 1060H2230" stroke="#7e4f2b" strokeWidth={5} opacity=".6" />
        {CANDS.map((id, i) => {
          const x = [230, 560, 1330, 1660][i] + (i > 1 ? 0 : 0),
            on = t > a + 0.1 + i * 0.12,
            sad = t > none + 0.1,
            gasp = t > but + 0.1,
            show = !sad ? Math.abs(Math.sin(t * 7 + i * 1.3)) * 46 : 0;
          return (
            <g key={id}>
              {btn(x, CC[id], 1, sad ? 0 : show < 10 ? 10 : 0)}
              <Cand t={t} id={id} x={x} y={966 - (on ? 0 : 0)} s={1.3 * popIn(t, a + 0.05 + i * 0.1, 0.35)} up={show} arms={sad ? (gasp ? 0.9 : 0) : 1} feel={gasp ? 'shock' : sad ? 'sad' : 'joy'} lx={gasp ? cl((960 - x) / 300, -1, 1) : 0} a={gasp ? cl((x - 960) / 60, -7, 7) : sn(t, 0.9, i * 0.2) * (sad ? 1 : 7)} seed={i} />
            </g>
          );
        })}
        {t > but && (
          <g transform={`translate(0 ${(1 - rise) * 300})`}>
            <g transform="translate(-15 0)">{btn(960, '#f3ecdc', 1.25, t > well - 0.1 && t < well + 0.15 ? 16 : 0)}</g>
            <Txt x={945} y={970} s={58} c={NAVY}>NOTA</Txt>
          </g>
        )}
        <Dust t={t} a={but + 0.2} x={945} y={990} r={230} />
        {t > but && <Sparks t={t} n={8} x={800} y={820} w={300} h={150} r={22} />}
      </Layer>
      <Pop t={t} a={but + 0.32} x={385} y={270} s={118} c={GOLD}>None Of</Pop>
      <Pop t={t} a={but + 0.55} x={1470} y={270} s={118} c={GOLD}>The Above</Pop>
    </g>
  );
};
const S6: React.FC<T> = ({t}) => (
  <g>
    <Paint />
    <Shots t={t} list={[{a: 0, d: (t) => <S6A t={t} />}, {a: wd(6, 'slip') - 0.25, d: (t) => <S6B t={t} />, how: 'whip'}, {a: wd(6, 'And') - 0.3, d: (t) => <S6C t={t} />, how: 'iris', x: 960, y: 700, c: '#fffdf4'}]} />
  </g>
);

/* ---------------- 7  The rule book is in charge ---------------- */
/** a gold medal with one thing from the story on it */
const Medal: React.FC<{t: number; x: number; y: number; k: number; i: number}> = ({t, x, y, k, i}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.1, i * 0.23) * 9}) rotate(${sn(t, 2.7, i * 0.3) * 5}) scale(${k})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <circle r={92} fill="url(#pGold)" />
    <circle r={74} fill="#fffaf0" strokeWidth={5} />
    {i === 0 && <g><rect x={-36} y={-46} width={72} height={92} rx={6} fill="#ffe9a8" strokeWidth={5} /><path d="M-18 -20H18M-18 4H18M-18 28H6" strokeWidth={6} /></g>}
    {i === 1 && <g><path d="M-22 60V-20Q-22 -52 0 -52Q22 -52 22 -20V60" fill="#cf8f5e" strokeWidth={6} /><path d="M-12 -16Q-12 -40 0 -40Q12 -40 12 -16Q0 -8 -12 -16Z" fill="#f3c3a4" strokeWidth={4} /><path d="M0 -42V16" stroke="#33204f" strokeWidth={11} /></g>}
    {i === 2 && <g><path d="M-22 -8V-24A22 24 0 0 1 22 -24V-8" fill="none" strokeWidth={13} /><rect x={-38} y={-10} width={76} height={56} rx={10} fill="#5bacad" strokeWidth={6} /><circle cy={14} r={8} fill={OUT} /></g>}
    {i === 3 && <g><rect x={-44} y={-8} width={88} height={52} rx={8} fill="url(#pBox)" strokeWidth={6} /><path d="M-20 -8V-50H20V-8" fill="#fff" strokeWidth={5} /><path d="M-30 -8H30" strokeWidth={9} /></g>}
  </g>
);
const S7A: React.FC<T> = ({t}) => {
  const land = wd(7, 'Election') - 0.02,
    com = wd(7, 'Commission'),
    all = wd(7, 'all'),
    v = knock(fly(t, [[L(7) - 0.4, 960, 620, 1.3], [land, 960, 640, 1.26], [com + 0.3, 960, 555, 1.02], [all + 0.9, 960, 550, 1.08]]), t, land, 26),
    d = pr(t, L(7) - 0.35, land, (x) => x * x),
    on = t > land + 0.12;
  const crew = (q: Look, x: number, i: number) => (
    <Person t={t} x={x} y={1010 + (i % 2) * 12} gh={540} look={q} turn={x < 960 ? 1 : -1} lx={x < 960 ? 0.8 : -0.8} mood={on ? 'happy2' : 'shock'} up={jump(t, land + 0.03, 0.34, 80)} L={x > 960 && t > all + i * 0.12 ? [-330, -1880] : undefined} R={x < 960 && t > all + i * 0.12 ? [330, -1880] : undefined} hl="open" hr="open" />
  );
  const spin = t > all ? sn(t, 0.62) : 0;
  return (
    <g>
      <Place id="counting" v={v} d={0.7}>
        {[[333, 175], [623, 175], [380, 240], [573, 240]].map(([x, y], i) => <Glow key={i} x={x * 2.2 - 96} y={y * 2.2 + 20} r={150 + 14 * sn(t, 1.7, i * 0.2)} c="#ffd98a" o={0.75 * cl((t - land - i * 0.08) * 8)} />)}
      </Place>
      <Rays x={960} y={760} n={18} c="#e8a03c" o={0.24 * cl((t - land) * 3)} a={t * 8} />
      <Layer v={v}>
        {crew(LEADER, 270, 0)}
        {crew(PORTER, 520, 1)}
        {crew(TALL, 1400, 0)}
        <Box t={t} x={1650} y={1024 - jump(t, land + 0.03, 0.34, 90)} s={0.8} legs={1} feel={on ? 'joy' : 'shock'} lx={-0.8} L={[-222, -290 + sn(t, 0.5) * 12]} R={[210, -70]} gl />
        <Book t={t} x={960} y={mix(-160, 1020, d)} s={1.22} feel={on ? 'smug' : 'cross'} sq={t > land ? 0.24 * Math.exp(-(t - land) * 7) * Math.cos((t - land) * 24) : -0.05} L={t > all ? [-240, -330 + spin * 90] : [-196, -120]} R={t > all ? [240, -330 - spin * 90] : [196, -120]} a={spin * 2} />
        <Dust t={t} a={land} x={960} y={1024} r={330} n={14} c="#e9dcc0" o={0.4} flat={0.2} />
      </Layer>
      {[0, 1, 2, 3].map((i) => <Medal key={i} t={t} x={[430, 730, 1190, 1490][i]} y={[318, 300, 300, 318][i]} k={popIn(t, all - 0.05 + i * 0.13, 0.35)} i={i} />)}
      <Pop t={t} a={com - 0.4} x={960} y={150} s={112} c={GOLD}>ELECTION COMMISSION</Pop>
    </g>
  );
};
/* a stamp for the dates, then boards for the rules */
const NO: React.FC<{t: number; a: number; x: number; i: number}> = ({t, a, x, i}) => {
  const y = mix(-900, 0, pr(t, a - 0.25, a, (q) => q * q)),
    sw = t > a ? Math.sin((t - a) * 9) * 8 * Math.exp(-(t - a) * 2.6) + sn(t, 3.1, i * 0.3) : 0,
    ice = pr(t, a + 0.12, a + 0.34, back);
  return (
    <g transform={`translate(${x} ${y - 100}) rotate(${sw})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-90 0V330M90 0V330" strokeWidth={13} />
      <rect x={-172} y={320} width={344} height={344} rx={30} fill="url(#pWood)" />
      <rect x={-146} y={346} width={292} height={292} rx={18} fill="url(#pCream)" strokeWidth={5} />
      <g transform="translate(0 496)">
        {i === 0 && <g transform="scale(1.75) translate(0 34)"><Sack x={0} y={0} /></g>}
        {i === 1 && <g><rect x={-78} y={-34} width={156} height={112} rx={8} fill="#e07a97" /><rect x={-90} y={-62} width={180} height={42} rx={8} fill="#f0a7b0" /><rect x={-14} y={-62} width={28} height={140} fill="url(#pGold)" strokeWidth={5} /><path d="M0 -62Q-70 -120 -66 -76Q-60 -60 0 -62Q70 -120 66 -76Q60 -60 0 -62Z" fill="url(#pGold)" strokeWidth={6} /></g>}
        {i === 2 && <g transform="translate(0 74) scale(.44)"><Car t={0} x={0} y={0} s={1} /></g>}
      </g>
      <g transform={`translate(0 492) scale(${ice})`} fill="none"><circle r={122} strokeWidth={40} /><path d="M-84 -84L84 84" strokeWidth={40} /><circle r={122} stroke="#e5484d" strokeWidth={25} /><path d="M-84 -84L84 84" stroke="#e5484d" strokeWidth={25} /></g>
    </g>
  );
};
const S7B: React.FC<T> = ({t}) => {
  const a = wd(7, 'It') - 0.25,
    hit = wd(7, 'dates') + 0.05,
    go = wd(7, 'it', 2) - 0.1,
    ru = wd(7, 'rules'),
    v = knock(knock(fly(t, [[a, 800, 540, 1.06], [hit, 780, 560, 1.22], [go, 800, 560, 1.22], [go + 0.5, 2330, 540, 1.0], [ru + 0.9, 2360, 540, 1.05]]), t, hit, 20), t, ru - 0.08, 12),
    CX = 640,
    flips = Math.min(5, Math.max(0, (t - a - 0.1) / 0.13)),
    up = pr(t, a + 0.1, hit - 0.14, eo) * (1 - pr(t, hit - 0.12, hit, (x) => x * x)),
    walk = pr(t, go - 0.05, go + 0.65, eio),
    off = pr(t, hit + 0.22, hit + 0.5),
    bx = mix(1150, 1640, walk);
  return (
    <g>
      <Place id="counting" v={{cx: 960 + (v.cx - 800) * 0.42, cy: 500, z: 1.5}} d={1} />
      <Night o={0.24} c="#1a1030" />
      <Motes t={t} n={26} c="#ffe9b8" r={4} o={0.55} />
      <Layer v={v}>
        <g transform={`translate(${CX} 110) rotate(${sn(t, 3.3) * 0.7 + (t > hit ? Math.sin((t - hit) * 16) * 3 * Math.exp(-(t - hit) * 4) : 0)})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round">
          <path d="M-150 20L0 -60L150 20" fill="none" strokeWidth={12} />
          <rect x={-372} y={10} width={744} height={820} rx={26} fill="url(#pWood)" />
          <rect x={-340} y={150} width={680} height={650} rx={8} fill="#fffaf0" strokeWidth={5} />
          <rect x={-340} y={42} width={680} height={118} rx={10} fill="url(#pNavy)" strokeWidth={5} />
          <g stroke="none"><Txt x={0} y={128} s={74} c="#ffd97a">ELECTION</Txt></g>
          {[...Array(30)].map((_, i) => {
            const X = -270 + (i % 6) * 108,
              Y = 214 + Math.floor(i / 6) * 118;
            return <g key={i}><rect x={X - 44} y={Y - 42} width={88} height={92} rx={12} fill={i % 6 === 5 ? '#fbe3c4' : '#f4ecda'} stroke="none" /><text x={X} y={Y + 20} textAnchor="middle" fontSize={44} fontWeight={700} fontFamily="Montserrat" fill="#8b8378" stroke="none">{i + 1}</text></g>;
          })}
          {/* the pages still to turn */}
          {[4, 3, 2, 1, 0].map((i) => {
            const f = cl(flips - i);
            return f < 1 ? <g key={i} transform={`translate(0 160) scale(1 ${1 - f * 1.6})`} opacity={cl((1 - f) * 4)}><rect x={-340} y={0} width={680} height={640} rx={8} fill={i % 2 ? '#f3e6cb' : '#fff5e0'} strokeWidth={5} />{[...Array(20)].map((_, k) => <rect key={k} x={-300 + (k % 5) * 124} y={40 + Math.floor(k / 5) * 146} width={98} height={112} rx={12} fill={OUT} opacity=".08" stroke="none" />)}</g> : null;
          })}
          {/* the stamp: polling day */}
          {t > hit && <g transform={`translate(162 450) rotate(-9) scale(${1 + 0.5 * Math.exp(-(t - hit) * 9)})`}><circle r={74} fill="#e5484d" opacity=".12" stroke="none" /><circle r={74} fill="none" stroke="#d1303a" strokeWidth={13} /><circle r={57} fill="none" stroke="#d1303a" strokeWidth={5} /></g>}
        </g>
        <NO t={t} a={ru - 0.3} x={2060} i={0} />
        <NO t={t} a={ru - 0.05} x={2460} i={1} />
        <NO t={t} a={ru + 0.2} x={2860} i={2} />
        <g transform={`translate(0 ${-up * 130})`}>
          <Book t={t} x={bx} y={1020} s={1.1} feel={t > hit && t < go ? 'joy' : t > ru - 0.3 ? 'smug' : 'cross'} lx={walk > 0 ? 0.8 : -0.9} ly={walk > 0 ? -0.4 : 0} ph={walk > 0 && walk < 1 ? t * 15 : undefined} a={t < hit ? -up * 6 : 0} L={t < go ? [-250 + off * 30, (t < hit ? -380 - up * 70 : -400) + off * 90] : [-196, -120]} R={t > ru - 0.4 ? [250, -350 + sn(t, 0.5) * 24] : [196, -120]} gr={t > ru - 0.4} />
          {t < go && (
            <g transform={`translate(${bx - 275 + off * 33} ${1020 - 440 - up * 77 + off * 99}) rotate(${-90 + up * 24 + off * 70})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round"><rect x={-19} y={-110} width={38} height={92} rx={16} fill="#a87343" /><path d="M-26 -30H26L44 14H-44Z" fill="#7e4f2b" transform="translate(0 0) scale(1 1)" /><rect x={-50} y={-122} width={100} height={26} rx={9} fill="#e5484d" /></g>
          )}
        </g>
        <Dust t={t} a={hit} x={CX + 165} y={560} r={130} n={9} flat={0.9} />
      </Layer>
      <Pop t={t} a={hit} b={go + 0.25} x={1545} y={300} s={116} c={GOLD}>the dates</Pop>
      <Pop t={t} a={ru - 0.05} x={960} y={960} s={130} c={GOLD}>the rules</Pop>
    </g>
  );
};
/** an important car with a flashing lamp */
const Car: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; lamp?: number}> = ({t, x, y, s = 1, roll = 0, lamp = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={330} ry={20} fill="#1c0f0a" opacity=".32" stroke="none" />
    {lamp > 0 && <circle cx={-20} cy={-322} r={90 + 26 * sn(t, 0.3)} fill={sn(t, 0.3) > 0 ? '#ff6a55' : '#ffd23a'} opacity={0.35 * lamp} stroke="none" />}
    <path d="M-48 -296V-316Q-48 -346 -20 -346Q8 -346 8 -316V-296Z" fill={lamp > 0 && sn(t, 0.3) > 0 ? '#ff6a55' : '#a8574a'} strokeWidth={6} />
    <path d="M-306 -50V-140Q-300 -176 -250 -182L-196 -190L-142 -276Q-128 -296 -100 -296H64Q92 -296 110 -276L176 -192Q290 -186 306 -140V-50Z" fill="#f3ecdc" />
    <path d="M-306 -98H306V-50H-306Z" fill={OUT} opacity=".13" stroke="none" />
    <path d="M-164 -192L-118 -262Q-110 -272 -96 -272H-34V-192ZM-6 -192V-272H60Q76 -272 86 -260L142 -192Z" fill="#4f7f9a" strokeWidth={6} />
    <path d="M-140 -200L-108 -254M20 -200L58 -254" stroke="#fff" strokeWidth={9} opacity=".5" />
    <path d="M-20 -190V-54M-88 -152H-58M42 -152H72" strokeWidth={5} />
    <rect x={272} y={-140} width={36} height={32} rx={10} fill="#ffe28a" strokeWidth={6} />
    <rect x={-324} y={-72} width={648} height={26} rx={13} fill="#b9b2a4" strokeWidth={6} />
    {[-178, 178].map((w) => <g key={w} transform={`translate(${w} -50) rotate(${roll})`}><circle r={54} fill="#3a3036" /><circle r={28} fill="#d8d2c8" strokeWidth={6} /><path d="M-20 0H20M0 -20V20" strokeWidth={5} /></g>)}
  </g>
);
const BIGHAT = (
  <g stroke={OUT} strokeWidth={9} strokeLinejoin="round">
    <path d="M-128 0Q-150 -250 -170 -330Q0 -380 170 -330Q150 -250 128 0Z" fill="#6b5a7a" />
    <path d="M-128 0Q-150 -250 -170 -330Q-130 -345 -90 -350Q-84 -160 -70 0Z" fill={OUT} opacity=".2" stroke="none" />
    <path d="M-131 -20L-138 -96H138L131 -20Z" fill="url(#pGold)" />
    <ellipse cy={0} rx={236} ry={36} fill="#6b5a7a" />
    <circle cy={-60} r={30} fill="#fffaf0" strokeWidth={7} />
  </g>
);
const MINI: Look = {skin: '#b87545', hair: 'short', hc: '#4a3a34', top: 'jacket', c: '#7d6a86', c2: '#fffaf0', legs: '#5b4c66', wd: 1.42, tache: '#4a3a34', sash: true};
const S7C: React.FC<T> = ({t}) => {
  const a = wd(7, 'During') - 0.22,
    must = wd(7, 'must'),
    ob = wd(7, 'obey'),
    v = knock(fly(t, [[a, 760, 580, 1.06], [wd(7, 'ministers'), 860, 590, 1.12], [must, 980, 610, 1.18], [ob, 990, 622, 1.22], [ob + 0.6, 960, 590, 1.1], [LE(7) + 0.9, 960, 595, 1.13]]), t, must, 16),
    STOP = 1000,
    gh = 660,
    k = gh / 1838,
    back1 = pr(t, ob, ob + 0.5, eio),
    inn = pr(t, a - 0.1, must, (x) => x),
    mx = mix(120, 905, inn) - back1 * 120,
    lean = t < must ? 5 : mix(-13, 0, back1) * Math.exp(-Math.max(0, t - ob) * 2) - 0,
    cx = mix(-560, 430, pr(t, a - 0.1, must + 0.12, eo)) - back1 * 130,
    fl = pr(t, must, must + 0.36, lin),
    hatOn = t < must || t > ob + 0.46,
    ret = pr(t, ob + 0.05, ob + 0.46, eio),
    [hx0, hy0] = [mx + 10, 1010 - 1700 * k];
  const land: P = [1150, 1002],
    hx = mix(mix(hx0, land[0], fl), hx0, ret),
    hy = mix(mix(hy0, land[1], fl) - Math.sin(fl * Math.PI) * 120, hy0, ret) - Math.sin(ret * Math.PI) * 150,
    wh = t > must - 0.12 ? cl(1 - (t - ob - 0.5) * 3) : 0,
    gx = mix(-380, 640, pr(t, must + 0.1, ob + 0.6, lin));
  return (
    <g>
      <Place id="city" v={v} d={0.65} />
      <Layer v={v} d={0.82}><Crowd t={t} rows={[{y: 896, gh: 330, gap: 196, v: 0, seed: 21}]} x0={-300} x1={2300} cheer={(x) => pr(t, ob + 0.3 + rnd(x) * 0.2, ob + 0.6 + rnd(x) * 0.2)} /></Layer>
      <Layer v={v}>
        {/* the line that nobody crosses */}
        <path d="M1035 902H1125L1010 1150H870Z" fill="#7c1f28" transform="translate(6 6)" opacity=".5" />
        <path d="M1035 902H1125L1010 1150H870Z" fill="#e5484d" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        {t > must && <path d="M1035 902H1125L1010 1150H870Z" fill="#fff" opacity={0.7 * Math.exp(-(t - must) * 5)} />}
        <Car t={t} x={cx} y={1000} s={0.92} roll={cx * 1.1} lamp={1 - pr(t, ob, ob + 0.2)} />
        <Book t={t} x={1430} y={1030} s={1.22} feel={t > ob + 0.3 ? 'smug' : t > must - 0.12 ? 'cross' : 'sly'} lx={-1} whistle={wh} L={t > must - 0.1 && t < ob + 0.6 ? [-262, -262] : [-200, -120]} gl sq={t > must ? 0.1 * Math.exp(-(t - must) * 6) * Math.cos((t - must) * 26) : 0} R={t > ob + 0.5 ? [220, -330 + sn(t, 0.5) * 18] : [130, -110]} />
        {wh > 0.5 && [0, 1, 2].map((i) => {
          const q = ((t - must + 0.12) * 1.9 + i / 3) % 1;
          return <path key={i} d={`M${1380 - 110 - q * 190} ${760 - 40 - q * 60}Q${1380 - 150 - q * 220} 790 ${1380 - 110 - q * 190} ${860 + q * 60}`} fill="none" stroke="#fff6cf" strokeWidth={12} strokeLinecap="round" opacity={(1 - q) * 0.95} />;
        })}
        <Person t={t} x={mx} y={1010} gh={gh} look={MINI} a={lean} ph={t < must || (back1 > 0 && back1 < 1) ? steps(mx, gh) : undefined} mood={t < must ? 'sly' : t < ob ? 'shock' : 'worry'} lx={t > must ? 0.9 : 0.3} ly={t > ob ? 0.3 : 0} L={t > must && t < ob ? [-420, -1650] : t > ob ? [-80, -1030] : undefined} R={t > must && t < ob ? [430, -1600] : t > ob ? [90, -1030] : undefined} hl="open" hr="open" hat={hatOn ? <g transform="translate(0 -214)">{BIGHAT}</g> : undefined} head={t > ob + 0.5 ? 9 : 0} />
        {!hatOn && <g transform={`translate(${hx} ${hy}) rotate(${fl * 360 - ret * 360}) scale(${k})`}>{BIGHAT}</g>}
        {t > must && t < must + 0.7 && <Dust t={t} a={must} x={mx + 20} y={1010} r={170} />}
        {/* and the goat, who has always obeyed the rules */}
        <Goat t={t} x={gx} y={1050} s={1.15} ph={gx < 640 ? gx / 26 : undefined} look={gx >= 640 ? -10 : 0} />
      </Layer>
      <Pop t={t} a={must - 0.03} b={ob + 0.35} x={1360} y={270} s={170} c="#ff9a7e">STOP!</Pop>
    </g>
  );
};
const S7: React.FC<T> = ({t}) => (
  <g>
    <Paint />
    <Shots t={t} list={[{a: 0, d: (t) => <S7A t={t} />}, {a: wd(7, 'It') - 0.25, d: (t) => <S7B t={t} />, how: 'whip'}, {a: wd(7, 'During') - 0.22, d: (t) => <S7C t={t} />, how: 'iris', x: 960, y: 560, c: '#e5484d'}]} />
  </g>
);

/* ---------------- 8  The counting, and the race ---------------- */
const VOTES: Record<CandId, number> = {kite: 28, lantern: 22, leaf: 16, drum: 34};
const S8A: React.FC<T> = ({t}) => {
  const a = L(8) - 0.4,
    pour = wd(8, 'the') - 0.45,
    v = fly(t, [[a, 700, 520, 1.25], [pour + 0.3, 860, 560, 1.12], [wd(8, 'In'), 1100, 580, 1.14]]),
    tip = pr(t, pour - 0.25, pour + 0.05, back),
    ang = tip * 62 + sn(t, 0.16) * 3 * tip,
    N = 44;
  return (
    <g>
      <Place id="counting" v={v} d={0.75} />
      <Layer v={v}>
        <Person t={t} x={1010} y={1000} gh={700} look={LEADER} mood={t > pour + 0.5 ? 'shock' : 'happy2'} lx={-0.6} ly={0.5} L={[-380, -1150 + sn(t, 0.22) * 60]} R={[380, -1150 - sn(t, 0.22) * 60]} hl="point" hr="point" />
        <Person t={t} x={1480} y={1000} gh={700} look={TALL} mood="happy2" lx={-0.7} ly={0.5} L={[-370, -1150 - sn(t, 0.25) * 60]} R={[370, -1150 + sn(t, 0.25) * 60]} hl="point" hr="point" />
        <g stroke={OUT} strokeWidth={8} strokeLinejoin="round"><path d="M730 812H1860L1910 862H690Z" fill="url(#pWood)" /><rect x={706} y={862} width={1190} height={300} fill="#9c6638" /><path d="M706 930H1896M706 1010H1896" strokeWidth={4} opacity=".5" /></g>
        {[...Array(N)].map((_, i) => {
          const c = (i * 5) % 11,
            r = Math.floor(i / 11),
            t0 = pour + 0.02 + i * 0.013,
            q = cl((t - t0) / 0.44),
            tx = 800 + c * 98,
            ty = 812 - r * 58;
          if (q <= 0) return null;
          const x = mix(520, tx, q),
            y = mix(300, ty, q * q) - Math.sin(q * Math.PI) * (90 + rnd(i) * 130) - (q >= 1 ? Math.abs(Math.sin((t - t0 - 0.44) * 12)) * 14 * Math.exp(-(t - t0 - 0.44) * 5) : 0);
          return <Dot key={i} t={t} x={x} y={y} r={29} feel={q < 1 ? 'shock' : i % 3 ? 'smile' : 'joy'} a={q < 1 ? q * 360 : 0} seed={i * 0.3} glow={0.6} />;
        })}
        <Person t={t} x={330} y={1024} gh={680} look={PORTER} mood="laugh" lx={0.7} a={tip * 4} L={[-190, -1960]} R={[190, -1960]} hl="open" hr="open" />
        <Box t={t} x={300 + tip * 170} y={352 + sn(t, 0.16) * 5 * tip} s={0.95} a={-ang} other feel={tip > 0.5 ? 'joy' : 'smile'} curtain={1 - tip} L={[-206, -190]} R={[214, -190]} gl gr shadow={false} />
      </Layer>
      <Motes t={t} n={26} c="#ffe9b8" r={3.6} o={0.55} />
    </g>
  );
};
/* an invented land, cut into patches */
const PW = 178,
  PH = 128;
const corner = (c: number, r: number): P => [380 + c * PW + (rnd(c * 7.3 + r * 3.1) - 0.5) * 84, 250 + r * PH + (rnd(c * 2.9 + r * 8.7) - 0.5) * 66];
const PATCH: [number, number][] = [[2, 0], [3, 0], [1, 1], [2, 1], [3, 1], [4, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [2, 4], [4, 4]];
const PC = ['#d9b98a', '#a9c0b8', '#cfa58e', '#b9aac4', '#e6cf9a'];
const patchPath = (c: number, r: number) => 'M' + [corner(c, r), corner(c + 1, r), corner(c + 1, r + 1), corner(c, r + 1)].map((p) => p.map((q) => q.toFixed(1)).join(' ')).join('L') + 'Z';
const MID: P = [380 + 3.5 * PW, 250 + 2.5 * PH];
const S8B: React.FC<T> = ({t}) => {
  const a = wd(8, 'In') - 0.22,
    c0 = wd(8, 'constituency') + 0.02,
    v = fly(t, [[a, 960, 560, 1.0], [c0, 970, 560, 1.1], [c0 + 0.9, 1000, 560, 1.32]]),
    li = pr(t, c0, c0 + 0.4, back);
  return (
    <g>
      <Place id="counting" v={{cx: 960, cy: 520, z: 1.4 + (v.z - 1) * 0.4}} d={1} />
      <Night o={0.34} c="#1a1030" />
      <Layer v={v}>
        <g stroke={OUT} strokeWidth={10} strokeLinejoin="round"><rect x={250} y={120} width={1420} height={880} rx={34} fill="url(#pWood)" /><rect x={296} y={166} width={1328} height={788} rx={16} fill="#8fc0c4" strokeWidth={6} /></g>
        {[...Array(16)].map((_, i) => <path key={i} d={`M${340 + rnd(i) * 1180} ${210 + rnd(i * 3) * 700}q14 -14 28 0t28 0`} fill="none" stroke="#fff" strokeWidth={5} opacity=".5" transform={`translate(${sn(t, 3, rnd(i)) * 9} 0)`} />)}
        {PATCH.map(([c, r], i) => <path key={i} d={patchPath(c, r)} fill={PC[(c * 2 + r * 3) % 5]} stroke="#6b4a34" strokeWidth={8} strokeLinejoin="round" transform={`translate(0 ${(1 - popIn(t, a + 0.05 + i * 0.018, 0.3)) * -90})`} opacity={popIn(t, a + 0.05 + i * 0.018, 0.3) > 0 ? 1 : 0} />)}
        {PATCH.map(([c, r], i) => (c === 3 && r === 2 ? null : <g key={i} transform={`translate(${380 + (c + 0.5) * PW} ${250 + (r + 0.5) * PH + 14}) scale(${popIn(t, a + 0.2 + i * 0.018, 0.3) * 0.17})`}><Box t={t} x={0} y={60} s={1.1} other feel="smile" /></g>))}
        <g transform={`translate(${MID[0]} ${MID[1] - li * 46}) scale(${1 + li * 0.5}) translate(${-MID[0]} ${-MID[1]})`}>
          <path d={patchPath(3, 2)} fill={OUT} opacity={0.35 * li} transform={`translate(0 ${li * 32})`} />
          <path d={patchPath(3, 2)} fill="#ffe28a" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
          <Box t={t} x={MID[0]} y={MID[1] + 40} s={0.27} other feel={li > 0.4 ? 'joy' : 'smile'} />
        </g>
        {li > 0 && <Sparks t={t} n={9} x={MID[0] - 170} y={MID[1] - 170} w={340} h={250} r={22} />}
      </Layer>
      {(() => {
        const [x, y] = proj(v, MID[0] + 60, MID[1] - 130);
        return <Point t={t} a={c0 + 0.12} x={x} y={y} dx={250} dy={-190} s={58}>one constituency</Point>;
      })()}
    </g>
  );
};
/* one vote = one disc. The pile you stand on is what you got */
const S8C: React.FC<T> = ({t}) => {
  const a = wd(8, 'whoever') - 0.25,
    most = wd(8, 'most'),
    win = wd(8, 'wins'),
    v = knock(fly(t, [[a, 960, 700, 1.15], [most + 0.2, 960, 560, 1.02], [win, 1080, 500, 1.12], [win + 0.9, 1100, 490, 1.18]]), t, win + 0.1, 10),
    n = pr(t, a + 0.15, win - 0.12, lin) * 34;
  return (
    <g>
      <Place id="counting" v={v} d={0.7} />
      <Night o={0.14} />
      {t > win && <Rays x={proj(v, 1210, 460)[0]} y={proj(v, 1210, 460)[1]} n={16} c="#e8a03c" o={0.3 * cl((t - win) * 4)} a={t * 14} />}
      <Layer v={v}>
        <path d="M330 962L640 926L1420 932L1640 968L1560 1052L560 1066Z" fill="#b98a45" stroke={OUT} strokeWidth={9} strokeLinejoin="round" transform="translate(0 20)" />
        <path d="M330 962L640 926L1420 932L1640 968L1560 1052L560 1066Z" fill="#ffe28a" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
        {(['kite', 'lantern', 'drum', 'leaf'] as CandId[]).map((id, i) => {
          const x = [540, 840, 1160, 1440][i],
            m = Math.min(VOTES[id], n),
            full = m >= VOTES[id],
            h = 13,
            top = 1004 - m * h,
            won = id === 'drum' && t > win,
            up = won ? Math.abs(Math.sin((t - win) * 6.5)) * 56 : full ? 0 : Math.abs(Math.sin(t * 15 + i)) * 9;
          return (
            <g key={id}>
              {[...Array(Math.floor(m))].map((_, k) => <g key={k} stroke={OUT} strokeWidth={3.5}><path d={`M${x - 74} ${1004 - k * h - h}V${1004 - k * h}A74 15 0 0 0 ${x + 74} ${1004 - k * h}V${1004 - k * h - h}Z`} fill={shade(CC[id], k % 5 === 4 ? 0.72 : 0.95)} /></g>)}
              <ellipse cx={x} cy={1004 - Math.floor(m) * h} rx={74} ry={15} fill={shade(CC[id], 1.25)} stroke={OUT} strokeWidth={4} />
              {!full && [0, 1, 2].map((k) => {
                const q = (t * 2.6 + k / 3 + i * 0.13) % 1;
                return <Dot key={k} t={t} x={x + (k - 1) * 66} y={mix(-60, top - 190, q)} r={21} feel={null} o={1 - q * 0.4} glow={0.8} />;
              })}
              <Cand t={t} id={id} x={x} y={1004 - Math.floor(m) * h + 2} s={0.98} up={up} arms={won ? 1 : full ? 0 : 0.75} feel={won ? 'joy' : full ? (t > win + 0.3 ? 'smile' : 'oh') : 'shock'} lx={full && id !== 'drum' ? (x < 1160 ? 0.9 : -0.9) : 0} ly={full && id !== 'drum' ? -0.8 : 0.3} seed={i} />
              {won && <g transform={`translate(${x} ${1004 - 34 * h - 208 - up - 260 * (1 - pr(t, win - 0.05, win + 0.2, (q) => q * q))})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round"><path d="M-54 0L-66 -62L-30 -34L0 -78L30 -34L66 -62L54 0Q0 16 -54 0Z" fill="url(#pGold)" /><circle cy={-18} r={9} fill="#e07a97" strokeWidth={4} /></g>}
            </g>
          );
        })}
      </Layer>
      <Pop t={t} a={most - 0.05} x={520} y={190} s={118} c={GOLD}>most votes</Pop>
      <Confetti t={t} a={win + 0.1} x={1100} y={300} n={60} v={1300} life={2.6} />
    </g>
  );
};
/* the race: each runner has gone exactly as far as its votes */
const S8D: React.FC<T> = ({t}) => {
  const a = wd(8, 'That') - 0.25,
    post = wd(8, 'post'),
    X0 = 250,
    PX = 1540,
    run = pr(t, a - 0.05, post - 0.06, (x) => x * (0.75 + 0.25 * x)),
    v = knock(fly(t, [[a, 620, 640, 1.3], [a + 0.5, 700, 640, 1.26], [post - 0.15, 1320, 620, 1.26], [post + 0.35, 1180, 590, 1.08], [post + 0.9, 1150, 590, 1.1]]), t, post, 14);
  const LANE: [CandId, number, number][] = [['kite', 872, 0.95], ['lantern', 926, 1.05], ['drum', 985, 1.16], ['leaf', 1050, 1.28]];
  return (
    <g>
      <Place id="track" v={v} d={0.8} />
      <Clouds t={t} y={90} n={3} c="#ffffff" o={0.3} v={26} />
      <Layer v={v} d={0.8}><Crowd t={t} rows={[{y: 836, gh: 250, gap: 150, v: 0, seed: 8}]} x0={-300} x1={2300} cheer={() => 1} /></Layer>
      <Layer v={v}>
        {/* the far post */}
        <g stroke={OUT} strokeWidth={8} strokeLinejoin="round">
          <path d={`M${PX + 40} 846L${PX - 60} 1090`} stroke="#fffaf0" strokeWidth={30} />
          <rect x={PX + 26} y={330} width={32} height={520} rx={10} fill="#fffaf0" />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={PX + 26} y={350 + i * 104} width={32} height={52} fill="#e8694f" strokeWidth={5} />)}
          <g transform={`rotate(${t > post ? Math.sin((t - post) * 14) * 8 * Math.exp(-(t - post) * 2.5) : sn(t, 3)} ${PX + 42} 330)`}><rect x={PX - 116} y={206} width={316} height={140} rx={24} fill="url(#pWood)" /><rect x={PX - 94} y={228} width={272} height={96} rx={12} fill="url(#pCream)" strokeWidth={5} /><Txt x={PX + 42} y={302} s={76} c={NAVY}>POST</Txt></g>
        </g>
        {LANE.map(([id, y, s], i) => {
          const goal = X0 + ((PX - X0) * VOTES[id]) / 34,
            won = id === 'drum',
            over = won ? pr(t, post - 0.06, post + 0.75, eo) * 170 : 0,
            x = mix(X0, goal, run) + over,
            going = run < 1 || (won && t < post + 0.5);
          return (
            <g key={id}>
              {going && [0, 1, 2].map((k) => <rect key={k} x={x - 170 - k * 46 - (t * 300 + k * 40) % 60} y={y - 60 - k * 44 * s} width={86} height={7} rx={3} fill="#fff" opacity=".6" />)}
              {going && <Dust t={t} a={Math.floor(t * 3.2 + i * 0.27) / 3.2 - (i * 0.27) / 3.2} x={x - 70} y={y} r={52} n={6} c="#f0c9a8" />}
              <Cand t={t} id={id} x={x} y={y} s={s} ph={going ? t * 21 + i * 1.7 : undefined} a={going ? 9 : 0} arms={won && t > post ? 1 : 0} up={won && t > post + 0.5 ? Math.abs(Math.sin((t - post) * 7)) * 50 : 0} feel={won ? (t > post ? 'joy' : 'smile') : run >= 1 ? 'oh' : i === 3 ? 'puff' : 'cross'} lx={0.8} seed={i} />
            </g>
          );
        })}
        {/* the ribbon */}
        {t < post - 0.02 ? <path d={`M${PX + 40} 770Q${PX - 8} ${880 + sn(t, 0.7) * 6} ${PX - 56} 900`} fill="none" stroke="#e0608a" strokeWidth={17} /> : (
          <g fill="none" stroke="#e0608a" strokeWidth={17} strokeLinecap="round"><path d={`M${PX + 40} 770Q${PX + 150} ${760 + sn(t, 0.5) * 30} ${PX + 220} ${810 + sn(t, 0.4) * 30}`} /></g>
        )}
        <g stroke={OUT} strokeWidth={8}><rect x={PX - 74} y={880} width={30} height={216} rx={10} fill="#fffaf0" />{[0, 1].map((i) => <rect key={i} x={PX - 74} y={910 + i * 96} width={30} height={48} fill="#e8694f" strokeWidth={5} />)}</g>
      </Layer>
      <Pop t={t} a={wd(8, 'first')} x={535} y={150} s={86} c={GOLD}>first past the post</Pop>
      <Confetti t={t} a={post} x={1300} y={500} n={50} v={1300} life={2.4} />
    </g>
  );
};
/* bars drawn to true length: 24 pixels for each vote in a hundred */
const S8E: React.FC<T> = ({t}) => {
  const a = wd(8, 'You') - 0.22,
    half = wd(8, 'half'),
    more = wd(8, 'more'),
    els = wd(8, 'else'),
    U = 24,
    BX = 330,
    v = fly(t, [[a, 960, 550, 1.04], [half, 1010, 550, 1.06], [wd(8, 'You', 2), 960, 545, 1.04], [more, 950, 520, 1.12], [els, 960, 525, 1.15], [LE(8) + 0.9, 960, 540, 1.06]]),
    n = pr(t, a + 0.15, half - 0.05, lin) * 34;
  const ROWS: CandId[] = ['drum', 'kite', 'lantern', 'leaf'];
  const gap = pr(t, more - 0.1, more + 0.2, back),
    lt = Math.max(0, t - half - 0.42),
    loose = lt > 0 ? 62 * (1 - Math.cos(lt * 8.5) * Math.exp(-lt * 1.9)) : 0;
  return (
    <g>
      <Place id="track" v={{cx: 760 + (v.cx - 960), cy: 330, z: 1.55 + (v.z - 1) * 0.5}} d={1} />
      <Layer v={v}>
        <g stroke={OUT} strokeWidth={10} strokeLinejoin="round">
          <path d="M420 1000V1200M1500 1000V1200" strokeWidth={50} />
          <rect x={90} y={120} width={1740} height={870} rx={40} fill="#6b5a4c" />
          <rect x={124} y={154} width={1672} height={802} rx={22} fill="#17324a" strokeWidth={6} />
        </g>
        {[...Array(30)].map((_, i) => <circle key={i} cx={i < 15 ? 150 + i * 116 : 150 + (i - 15) * 116} cy={i < 15 ? 137 : 973} r={8} fill={sn(t, 0.8, i * 0.5) > 0 ? '#ffe28a' : '#a0702a'} />)}
        {[10, 20, 30, 40].map((g) => <path key={g} d={`M${BX + g * U} 250V880`} stroke="#fff" strokeWidth={3} opacity=".12" />)}
        <path d={`M${BX} 230V890`} stroke="#fff" strokeWidth={6} opacity=".7" />
        {/* half: nobody reaches it, and nobody has to */}
        <g opacity={cl((t - half + 0.4) * 5)}>
          <path d={`M${BX + 50 * U} 268V890`} stroke="#ff9a7e" strokeWidth={9 + 8 * jump(t, half, 0.5, 1)} opacity={1 - 0.55 * cl(lt * 2)} strokeDasharray="26 18" strokeDashoffset={t * 40} />
          <g transform={`translate(${BX + 50 * U - 116} 190) rotate(${loose}) scale(${1 + 0.3 * jump(t, half, 0.45, 1)}) translate(116 32)`}><rect x={-128} y={-44} width={256} height={88} rx={22} fill="#ff9a7e" stroke={OUT} strokeWidth={6} /><Txt x={0} y={21} s={58} c={NAVY}>half: 50</Txt></g>
        </g>
        {ROWS.map((id, i) => {
          const y = 340 + i * 142,
            m = Math.min(VOTES[id], n),
            full = m >= VOTES[id],
            w = m * U,
            hero = id === 'drum';
          return (
            <g key={id}>
              <Sign id={id} x={232} y={y} r={50} />
              <rect x={BX} y={y - 50} width={Math.max(0.1, w)} height={100} fill={CC[id]} stroke={OUT} strokeWidth={6} />
              <rect x={BX + 6} y={y - 42} width={Math.max(0.1, w - 12)} height={16} rx={8} fill="#fff" opacity=".35" />
              {m > 3 && <Txt x={BX + Math.max(56, w / 2)} y={y + 24} s={70} c="#ffffff">{String(Math.floor(m))}</Txt>}
              <Cand t={t} id={id} x={BX + w + 74} y={y + 54} s={0.58} ph={full ? undefined : t * 18 + i} a={full ? 0 : 8} arms={hero && t > more ? 1 : 0} up={hero && t > els - 0.1 ? Math.abs(Math.sin((t - els) * 7)) * 34 : 0} feel={full ? (hero ? (t > more ? 'joy' : t > half - 0.1 ? 'shock' : 'smile') : 'oh') : 'smile'} lx={hero ? 0.9 : 0} ly={!hero && full ? -0.9 : 0} seed={i} />
            </g>
          );
        })}
        {/* more than the next one: that is all it takes */}
        {t > more - 0.1 && (
          <g>
            <path d={`M${BX + 28 * U} 262V${mix(262, 560, cl(gap))}`} stroke="#ffe28a" strokeWidth={7} strokeDasharray="14 12" />
            <rect x={BX + 28 * U} y={290} width={6 * U * cl(gap)} height={100} fill="#ffe28a" opacity={0.75 + 0.25 * sn(t, 0.6)} stroke={OUT} strokeWidth={6} />
          </g>
        )}
        <Txt x={960} y={932} s={46} c="#cfe0df">made-up candidates, out of 100 votes</Txt>
      </Layer>
      <Pop t={t} a={half} b={wd(8, 'just') - 0.05} x={1190} y={800} s={90} c="#ff9a7e">not needed!</Pop>
      <Pop t={t} a={more - 0.03} x={1360} y={850} s={92} c={GOLD}>just a few more</Pop>
      <Confetti t={t} a={els} x={1200} y={330} n={50} v={1200} life={2.4} />
    </g>
  );
};
const S8: React.FC<T> = ({t}) => (
  <g>
    <Paint />
    <Shots t={t} list={[{a: 0, d: (t) => <S8A t={t} />}, {a: wd(8, 'In') - 0.22, d: (t) => <S8B t={t} />, how: 'whip'}, {a: wd(8, 'whoever') - 0.25, d: (t) => <S8C t={t} />, how: 'iris', x: 1000, y: 540, c: '#ffe28a'}, {a: wd(8, 'That') - 0.25, d: (t) => <S8D t={t} />, how: 'whip'}, {a: wd(8, 'You') - 0.22, d: (t) => <S8E t={t} />, how: 'iris', x: 1300, y: 480, c: '#17324a'}]} />
  </g>
);

/* ---------------- 9  One. ---------------- */
const TIE = 5208; // invented
const S9A: React.FC<T> = ({t}) => {
  const cnt = wd(9, 'counted'),
    hold = wd(9, 'a'),
    ach = wd(9, 'by') - 0.05,
    in1 = wd(9, 'one') + 0.02,
    v = knock(knock(fly(t, [[L(9) - 0.4, 960, 720, 1.3], [L(9) + 0.7, 960, 550, 1.02], [cnt, 960, 540, 1.0], [hold, 960, 540, 1.02], [ach, 960, 610, 1.28], [in1, 1090, 520, 1.08], [in1 + 0.6, 1120, 510, 1.1]]), t, ach, 20), t, in1, 10),
    p = pr(t, L(9) - 0.1, cnt + 0.12, (x) => 1 - (1 - x) ** 1.7),
    lv = p,
    won = t > in1,
    puff = pr(t, hold - 0.1, ach, lin),
    quiet = t > cnt + 0.2 && t < ach;
  const TX = [560, 1360],
    R = 96,
    H = 560,
    base = 962;
  const tube = (i: number) => {
    const x = TX[i],
      rows = 14,
      shown = lv * rows;
    return (
      <g key={i}>
        <ellipse cx={x} cy={base + 14} rx={R + 66} ry={30} fill="#1c0f0a" opacity=".35" />
        <g stroke={OUT} strokeWidth={8} strokeLinejoin="round"><path d={`M${x - R - 44} ${base - 6}H${x + R + 44}L${x + R + 58} ${base + 40}H${x - R - 58}Z`} fill="url(#pWood)" /></g>
        <rect x={x - R} y={base - H - 40} width={R * 2} height={H + 34} rx={26} fill="#0f2435" opacity=".6" />
        {[...Array(rows)].map((_, r) => r < shown && [0, 1, 2, 3].map((c) => {
          const drop = 1 - cl((shown - r) * 1.6 - c * 0.12);
          return drop < 1 && <Dot key={r + '_' + c} t={t} x={x - 69 + c * 46 + (r % 2 ? 4 : -4)} y={base - 30 - r * 37 - drop * 420} r={22} feel={null} glow={0.25} />;
        }))}
        <rect x={x - R} y={base - H - 40} width={R * 2} height={H + 34} rx={26} fill="url(#pGlass)" fillOpacity=".22" stroke={OUT} strokeWidth={8} />
        <path d={`M${x - R + 24} ${base - H}V${base - 60}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity=".6" />
        <ellipse cx={x} cy={base - H - 40} rx={R + 8} ry={18} fill="none" stroke={OUT} strokeWidth={9} />
      </g>
    );
  };
  const dq = pr(t, ach + 0.02, in1, lin),
    dx = mix(960, TX[1], dq),
    dy = mix(750, base - 30 - 14 * 37, dq) - Math.sin(dq * Math.PI) * 430;
  const num = (i: number) => (i === 1 && won ? TIE + 1 : Math.round(TIE * p)).toLocaleString('en-US');
  const level = base - 30 - 13 * 37 - 26;
  return (
    <g>
      <Place id="counting" v={v} d={0.7} />
      <Night o={0.12 + 0.3 * pr(t, hold - 0.2, hold + 0.4) * (1 - pr(t, ach, ach + 0.2))} />
      <Layer v={v}>
        <Person t={t} x={200} y={1010} gh={680} look={LEADER} lx={0.9} mood={quiet ? 'shock' : won ? 'laugh' : 'happy2'} L={quiet ? [-70, -1560] : undefined} R={quiet ? [70, -1560] : won ? [330, -1900] : [300, -1500 + sn(t, 0.2) * 40]} hr={quiet ? 'open' : 'point'} hl="open" />
        <Person t={t} x={1735} y={1010} gh={680} look={TALL} turn={-1} lx={-0.9} mood={quiet ? 'shock' : won ? 'laugh' : 'happy2'} R={quiet ? [70, -1560] : undefined} L={quiet ? [-70, -1560] : won ? [-330, -1900] : [-300, -1500 - sn(t, 0.2) * 40]} hl={quiet ? 'open' : 'point'} hr="open" />
        {tube(0)}
        {tube(1)}
        {/* dead level */}
        {t > cnt && t < in1 + 0.05 && <path d={`M${TX[0] + R + 14} ${level}H${mix(TX[0] + R + 14, TX[1] - R - 14, pr(t, cnt, cnt + 0.35))}`} stroke="#fff6cf" strokeWidth={7} strokeDasharray="20 16" strokeDashoffset={-t * 30} strokeLinecap="round" />}
        {([['kite', 0], ['leaf', 1]] as [CandId, number][]).map(([id, i]) => (
          <g key={id}>
            <g stroke={OUT} strokeWidth={8} strokeLinejoin="round"><rect x={TX[i] - 150} y={222} width={300} height={124} rx={24} fill={i === 1 && won ? 'url(#pGold)' : '#17324a'} /></g>
            <g transform={`translate(${TX[i]} 284) scale(${i === 1 && won ? 1 + 0.16 * jump(t, in1, 0.4, 1) : 1})`}><Txt x={0} y={30} s={88} c={i === 1 && won ? NAVY : '#ffe28a'}>{num(i)}</Txt></g>
            <Cand t={t} id={id} x={TX[i]} y={226} s={0.78} up={i === 1 && won ? Math.abs(Math.sin((t - in1) * 7)) * 46 : 0} arms={i === 1 && won ? 1 : t < cnt ? 0.8 : 0} feel={quiet ? 'shock' : won ? (i ? 'joy' : 'smile') : t < cnt ? 'joy' : 'shock'} lx={i ? -0.9 : 0.9} ly={quiet ? 0.7 : 0} seed={i} />
          </g>
        ))}
        {/* the box has one more */}
        <Box t={t} x={960 + (puff > 0 && puff < 1 ? Math.sin(t * 70) * 5 * puff : 0)} y={1010} s={1} other legs={1} feel={t > ach && t < ach + 0.35 ? 'shock' : won ? 'joy' : t > hold - 0.1 ? 'puff' : 'smile'} sq={t > ach ? 0.22 * Math.exp(-(t - ach) * 5) * Math.cos((t - ach) * 20) : -0.16 * puff} a={-6 * puff * (t < ach ? 1 : 0)} curtain={t > ach ? 0 : 1 - puff * 0.25} L={won ? [-230, -270] : t > hold ? [-120, -92] : [-196, -62]} R={won ? [236, -270] : t > hold ? [128, -92] : [204, -62]} gl={won} gr={won} />
        {t > ach && <Dust t={t} a={ach} x={960} y={860} r={190} n={12} flat={0.6} />}
        {t > ach && <g>{!won && [1, 2, 3, 4, 5].map((k) => { const q = Math.max(0, dq - k * 0.05); return <circle key={k} cx={mix(960, TX[1], q)} cy={mix(750, base - 30 - 14 * 37, q) - Math.sin(q * Math.PI) * 430} r={26 - k * 4} fill="#ffe28a" opacity={0.5 - k * 0.08} />; })}<Dot t={t} x={won ? TX[1] : dx} y={won ? base - 30 - 14 * 37 - jump(t, in1, 0.3, 26) : dy} r={won ? 27 : 32} feel="joy" a={won ? 0 : dq * 720} glow={1.8} /></g>}
      </Layer>
      <Motes t={t} n={26} c="#ffe9b8" r={3.6} o={0.55} />
      <Pop t={t} a={cnt + 0.2} b={hold + 0.25} x={960} y={330} s={110}>equal?!</Pop>
      <Pop t={t} a={ach} b={in1 + 0.2} x={960} y={480} s={128} c="#c9f0ec" r={-5}>ACHOO!</Pop>
      <Confetti t={t} a={in1 + 0.1} x={1360} y={130} n={50} v={1200} life={2.4} />
    </g>
  );
};
const S9B: React.FC<T> = ({t}) => {
  const a = wd(9, 'One', 2) - 0.16,
    z = 1 + (t - a) * 0.05,
    b = popIn(t, a, 0.36);
  return (
    <g>
      <Place id="counting" v={{cx: 1240, cy: 330, z: 2.0 * z}} d={1} />
      <Night o={0.42} />
      <Rays x={960} y={520} n={20} c="#e8a03c" o={0.36} a={t * 12} />
      <g transform={`translate(960 560) scale(${z})`}>
        {[...Array(14)].map((_, i) => <Dot key={i} t={t} x={-1000 + i * 154} y={520 + (i % 2) * 24 - Math.abs(Math.sin(t * 6 + i)) * 26} r={86} feel="joy" ly={-0.9} seed={i} glow={0.4} />)}
        <Dot t={t} x={0} y={-60 + sn(t, 1.2) * 12} r={235 * b} feel={t > a + 0.45 ? 'smug' : 'oh'} glow={1.1} a={sn(t, 1.4) * 5} />
        <g transform={`translate(0 ${-60 + sn(t, 1.2) * 12}) rotate(${sn(t, 1.4) * 5}) scale(${b})`} stroke={OUT} strokeWidth={9} strokeLinejoin="round"><g transform="translate(0 -226) rotate(-6)"><path d="M-104 0L-128 -120L-58 -66L0 -152L58 -66L128 -120L104 0Q0 30 -104 0Z" fill="url(#pGold)" /><circle cy={-36} r={17} fill="#e07a97" strokeWidth={6} /></g></g>
      </g>
      <Sparks t={t} n={16} x={420} y={90} w={1080} h={720} r={34} />
      <Pop t={t} a={a + 0.1} x={1500} y={330} s={300} c={GOLD} r={6}>1</Pop>
    </g>
  );
};
const S9: React.FC<T> = ({t}) => (
  <g>
    <Paint />
    <Shots t={t} list={[{a: 0, d: (t) => <S9A t={t} />}, {a: wd(9, 'One', 2) - 0.16, d: (t) => <S9B t={t} />, how: 'cut'}]} />
  </g>
);

/* ---------------- 10  The whole idea ---------------- */
const S10A: React.FC<T> = ({t}) => {
  const a = L(10) - 0.4,
    box = wd(10, 'box') - 0.12,
    hop = pr(t, box - 0.42, box, lin),
    v = knock(fly(t, [[a, 1000, 660, 1.3], [box, 980, 590, 1.12], [wd(10, 'walks'), 960, 560, 1.06]]), t, box, 9),
    PX = 1180,
    gh = 660,
    k = gh / 1838;
  return (
    <Station t={t} v={v} sign={-9} eve={1.6}>
      <Person t={t} x={1770} y={1016} gh={gh} look={LEADER} mood="happy2" lx={-0.8} turn={-1} L={t < box ? [-330, -1240] : [-330, -1880 + sn(t, 0.7) * 30]} hl="open" />
      <Person t={t} x={1470} y={1010} gh={gh} look={TALL} behind={<Rucksack />} mood="happy2" lx={-0.6} R={[330, -1500]} hr="open" turn={-1} />
      <Person t={t} x={PX} y={1016} gh={gh} look={PORTER} mood={t > box ? 'laugh' : 'calm'} lx={-0.8} ly={-0.2} L={[-150, -1150]} R={[120, -1120]} up={-jump(t, box, 0.25, 20)} behind={<Carry t={t} feel="joy" empty={t < box} L={[-230, -240 + sn(t, 0.4) * 24]} gl jolt={jump(t, box, 0.24, 50)} />} />
      {t < box && <Box t={t} x={mix(700, PX - 400 * k, hop)} y={mix(1010, 1016 - 868 * 0.94 * k, hop) - Math.sin(hop * Math.PI) * 170} s={0.62} legs={1 - hop} feel={hop > 0 ? 'joy' : 'smile'} sq={hop > 0 ? -0.08 : 0.08 * Math.abs(sn(t, 0.5))} lx={0.8} L={[-222, -260]} R={[228, -260]} gl gr shadow={hop <= 0} />}
      <Dust t={t} a={box - 0.42} x={700} y={1010} r={110} />
      <Her t={t} id="wave" x={400} y={1020} gh={690} mood="laugh" lx={0.8} wag={sn(t, 0.7) * 9} />
      <Goat t={t} x={860} y={1056} s={0.95} look={sn(t, 1.9) * 6} />
    </Station>
  );
};
const S10B: React.FC<T> = ({t}) => {
  const a = wd(10, 'and') - 0.1,
    X = 500 + (t - a) * 215,
    ph = steps(X, GH0),
    v = fly(t, [[a, 960, 600, 1.22], [wd(10, 'It'), 960, 560, 1.06], [wd(10, 'long') + 0.4, 900, 560, 1.14], [wd(10, 'vote') + 0.4, 900, 550, 1.18]]);
  return (
    <Climb t={t} v={v} X={X} slope={-0.15} place="sunset" dusk={1} at={860}>
      {(gy) => (
        <g>
          <Goat t={t} x={X - 660} y={gy(-660) + 40} s={1.12} ph={t * 9} a={7} look={sn(t, 2) * 5} up={jump(t, wd(10, 'long'), 0.5, 90)} />
          <Person t={t} x={X - 370} y={gy(-370)} gh={GH0} look={TALL} ph={ph + 2} a={-3} mood="happy2" lx={0.4} behind={<Rucksack />} />
          <Person t={t} x={X} y={gy(0)} gh={GH0} look={PORTER} ph={ph} a={-3} mood={sn(t, 3) > 0 ? 'laugh' : 'happy2'} L={[-150, -1150]} R={[120, -1120]} behind={<Carry t={t} feel="joy" lx={-1} ly={-0.5} jolt={Math.abs(Math.sin(ph)) * 24} L={[-236, -270 + sn(t, 0.55) * 34]} gl R={[150, -240]} a={-3} />} />
          <Person t={t} x={X + 400} y={gy(400)} gh={GH0} look={LEADER} ph={ph + 1} a={-3} mood="happy2" lx={-0.3} R={t > wd(10, 'never') ? [330, -1880] : undefined} hr="open" />
          {[-420, 40, 380].map((o, i) => <Dust key={i} t={t} a={(Math.floor(t * 2.3 + i * 0.3) - i * 0.3) / 2.3} x={X + o - 50} y={gy(o)} r={40} n={6} c="#ffdca0" />)}
        </g>
      )}
    </Climb>
  );
};
const S10C: React.FC<T> = ({t}) => {
  const a = wd(10, 'It', 2) - 0.3,
    who = wd(10, 'whole'),
    end = LE(10),
    v = fly(t, [[a, 1080, 430, 1.42], [who, 1060, 470, 1.28], [end + 0.6, 960, 540, 1.04], [end + 3.4, 960, 540, 1.0]]),
    lit = pr(t, who - 0.15, who + 0.7),
    HX = 1230,
    gh = 800,
    tip = herPt('finger', HX, 1040, gh, 632, 190),
    sun = proj({cx: 960 + (v.cx - 960) * 0.75, cy: 540 + (v.cy - 540) * 0.75, z: 1 + (v.z - 1) * 0.75}, 441, 335);
  return (
    <g>
      <Place id="sunset" v={v} d={0.75} />
      <Lit id="sunset" v={v} d={0.75} x={sun[0]} y={sun[1]} r={2100} on={lit} />
      <Clouds t={t} y={120} n={3} c="#fff0d0" o={0.3} v={14} />
      <Layer v={v} d={0.85}>
        {/* the team, small, on the long road down */}
        {[0, 1, 2].map((i) => {
          const q = t - a,
            x = 700 - q * 17 - i * 60,
            y = 1000 + q * 3;
          return <Person key={i} t={t} x={x + 40} y={y} gh={118} look={[TALL, PORTER, LEADER][i]} flip ph={steps(q * 17, 118) + i} behind={i === 1 ? <Carry t={t} feel="joy" /> : i === 0 ? <Rucksack /> : undefined} L={i === 1 ? [-150, -1150] : undefined} R={i === 1 ? [120, -1120] : undefined} />;
        })}
      </Layer>
      {/* everybody's vote, and hers: all the same size */}
      <Layer v={v}>
        {[...Array(54)].map((_, i) => {
          const q = cl((t - who - rnd(i * 3) * 0.9) / 2.6),
            e = eo(q),
            x = rnd(i * 7.7) * 2060 - 70 + sn(t, 5, rnd(i)) * 18,
            y = mix(1160, 60 + rnd(i * 2.3) * 720, e) - Math.sin(t * 0.8 + i) * 10;
          return q > 0 && Math.abs(x - HX - 20) > 230 ? <Dot key={i} t={t} x={x} y={y} r={24} feel={i % 2 ? 'joy' : 'smile'} seed={i} glow={1.1} /> : null;
        })}
        <Her t={t} id="finger" x={HX} y={1040} gh={gh} mood={t > who ? 'laugh' : 'happy2'} lx={-0.5} wag={sn(t, 1.1) * 4} />
        <Goat t={t} x={HX - 330} y={1050} s={1.25} look={-8 + sn(t, 2.1) * 5} />
        <Dot t={t} x={tip[0]} y={tip[1] - 56 + sn(t, 1.7) * 7} r={24 * popIn(t, who - 0.1, 0.4)} feel="joy" glow={1.8} />
        {t > who && <Sparks t={t} n={8} x={tip[0] - 90} y={tip[1] - 150} w={180} h={160} r={17} />}
      </Layer>
      <Motes t={t} n={40} c="#ffe9a8" r={4} o={0.65} />
    </g>
  );
};
const S10: React.FC<T> = ({t}) => {
  const rec = LE(10) + 1.7,
    k = pr(t, rec + 0.5, rec + 0.95, back);
  const row = Math.max(0, Math.min(4, Math.floor((t - rec - 0.5) / 0.4))),
    ly = mix(0, 1, (row * 118) / 472);
  return (
    <g>
      <Paint />
      <Shots t={t} list={[{a: 0, d: (t) => <S10A t={t} />}, {a: wd(10, 'and') - 0.1, d: (t) => <S10B t={t} />, how: 'whip'}, {a: wd(10, 'It', 2) - 0.3, d: (t) => <S10C t={t} />, how: 'iris', x: 420, y: 300, c: '#ffe28a'}]} />
      <Recap
        t={t}
        a={rec}
        rows={['Universal adult franchise: every citizen, 18 or older', 'Every vote has exactly the same weight', 'Secret ballot: nobody can know your choice', 'The Election Commission sets the dates and rules', 'First past the post: the most votes, not half']}
      />
      {t > rec + 0.5 && (
        <g>
          <Box t={t} x={1748} y={mix(1500, 1050, k) - Math.abs(Math.sin(t * 5.2)) * 14} s={0.86} legs={1} feel={t > rec + 3.2 ? 'joy' : 'smile'} lx={-1} ly={mix(-0.9, 0.6, ly)} L={[-236, mix(-400, -120, ly) + sn(t, 0.6) * 12]} gl R={t > rec + 3.2 ? [226, -290 + sn(t, 0.42) * 22] : [204, -62]} gr />
          <Goat t={t} x={mix(-260, 92, pr(t, rec + 1.4, rec + 3, lin))} y={1050} s={0.95} ph={t < rec + 3 ? t * 9 : undefined} look={-8 + sn(t, 2) * 6} />
          <Dot t={t} x={960} y={62 + sn(t, 1.8) * 6} r={44 * popIn(t, rec + 2.7, 0.4)} feel="joy" />
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd23a', 1330, 520]},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#ffe9a8', 960, 420]},
  {C: S4, from: ['#ffd23a', 960, 500]},
  {C: S5, from: ['#c2483f', 960, 200]},
  {C: S6, k: 'zoom'},
  {C: S7, from: ['#17324a', 960, 700]},
  {C: S8, from: ['#6dbdb9', 960, 500]},
  {C: S9, k: 'zoom'},
  {C: S10, from: ['#ffd98a', 960, 480]},
];
