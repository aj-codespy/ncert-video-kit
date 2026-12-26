// "Where Does Your Money Sleep?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, GOLD, Glow, L, LE, Layer, Lit, Motes, Place, Point, Poof, Pop, Rays, Recap, Sparks, Streaks, Tag, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Adult, BELLY, Ball, Band, Bank, Barrow, Bed, Board, CoinKid, Duster, Give, Hammock, INK, Kid, LOOKS, LabelTag, Loaf, Note, Oven, Paint, Peer, Pillar, Pine, Placard, Shafts, Slope, Snow, Steam, Tractor, Tube, Zzz, hop, onAdult, popIn} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** one thousand rupees at 6 per cent, after n years: every height, area and number in the film comes from here */
const money = (n: number) => 1000 * Math.pow(1.06, n);
const say = (n: number) => n.toLocaleString('en-US');

/* a camera that moves with the painting, so that feet stay on the painted floor and no edge ever shows */
const fit = (v: View): View => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y), r: 0};
};
const cam = (t: number, stops: [number, number, number, number][], hits: [number, number][] = []) => {
  let v = fly(t, stops);
  hits.forEach(([a, k]) => (v = knock(v, t, a, k)));
  return fit(v);
};
/* a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#e5a834'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );
const Hall: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="bank" v={v} d={1}>
      {[[628, 480], [660, 474], [692, 480], [1226, 480], [1258, 474], [1290, 480]].map(([x, y], i) => (
        <Glow key={i} x={x} y={y} r={46 + 6 * sn(t, 1.3, i * 0.2)} c="#ffd98a" o={0.7} />
      ))}
    </Place>
    <Shafts t={t} />
    <Motes t={t} n={34} c="#fff0c4" o={0.7} r={3.6} />
    <Layer v={v}>{children}</Layer>
  </g>
);
const Vault: React.FC<{t: number; v: View; on: number; at?: P; dim?: number; children?: any}> = ({t, v, on, at = [960, 300], dim = 0.45, children}) => {
  const [x, y] = proj(v, at[0], at[1]);
  return (
    <g>
      <Place id="vault" v={v} d={1} />
      <rect width={1920} height={1080} fill="#040c1e" opacity={dim * (1 - on)} />
      <Lit id="vault" v={v} d={1} x={x} y={y} r={1900} on={on} />
      <Motes t={t} n={24} c="#bfe6ff" o={0.45} r={3} />
      <Layer v={v}>{children}</Layer>
    </g>
  );
};

/* 0  You put a thousand rupees in the bank ... So where did it go? */
const BED: P = [1290, 1010];
const S0: React.FC<T> = ({t}) => {
  const put = wd(0, 'bank') - 0.42,
    cut = wd(0, 'You', 2) - 0.24,
    land = cut + 0.62,
    dark = wd(0, 'dark'),
    wake = wd(0, 'But'),
    out = wd(0, 'already'),
    go = wd(0, 'left') - 0.1,
    q = wd(0, 'So');
  if (t < cut) {
    const gh = 860,
      k = gh / 1425,
      gx = 560,
      gy = 1070,
      hx = gx + (840 - 455) * k,
      hy = gy - (1425 - 398) * k,
      T: P = [1230, 640],
      v = cam(t, [[0, hx + 10, hy + 40, 3], [0.7, hx + 10, hy + 40, 2.7], [1.9, 900, 560, 1.12], [cut, 960, 540, 1.1]], [[put + 0.42, 8]]);
    const [jx, jy, p] = hop(t, put, put + 0.36, [hx, hy + 50], T, 170),
      up = pr(t, put + 0.42, put + 0.72, ei);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v}>
          <Bank t={t} x={1610} y={1040} s={0.95} mood="happy2" lx={-0.9} ly={t > put ? -0.6 : 0} lh={t > 1.6 ? [-230 + sn(t, 0.5) * 16, -390] : undefined} />
          <Tube t={t} x={T[0]} y0={-120} y1={560} suck={t > 1.2 ? 1 : 0.4}>
            {p >= 1 && <Note t={t} x={T[0]} y={mix(T[1], -260, up)} s={0.9 * (1 - up * 0.1)} mood="shock" ly={-0.8} hat="none" lh={[-52, -200]} rh={[52, -200]} squash={-up * 1.6} shadow={false} />}
          </Tube>
          <Give t={t} x={gx} y={gy} gh={gh} mood={t > put ? 'shock' : 'happy2'} lx={0.8} ly={t > put ? -0.7 : 0.1}>
            {t < put && (
              <g transform="translate(846 398) rotate(-9)">
                <g transform="translate(0 144)">
                  <Note t={t} x={0} y={0} s={1.56} mood={t < 1.1 ? 'happy2' : 'laugh'} lx={t < 1.2 ? 0 : 0.8} lh={[-96, -58]} rh={[122 + sn(t, 0.42) * 14, -150]} legs={[[-27 + sn(t, 0.7) * 9, -4], [27 + sn(t, 0.7, 0.4) * 9, -4]]} shadow={false} />
                </g>
              </g>
            )}
          </Give>
          {p > 0 && p < 1 && <Note t={t} x={jx} y={jy} s={0.94} mood="laugh" lean={p * 14} lh={[-110, -160]} rh={[110, -160]} shadow={false} />}
        </Hall>
      </g>
    );
  }
  const [bx, by] = BED,
    on = t < dark - 0.02 ? 1 : t > q - 0.1 ? 0.25 * pr(t, q - 0.1, q + 0.3) : 0,
    v = cam(t, [[cut, 1120, 560, 1.1], [land, 1120, 560, 1.12], [dark - 0.2, 1230, 760, 1.75], [dark + 1.3, 1220, 800, 1.95], [wake + 0.1, 1220, 800, 2.05], [out, 1200, 780, 1.95], [go + 0.5, 1000, 680, 1.3], [q, 800, 560, 1.08], [LE(0) + 0.6, 760, 560, 1.12]], [[land, 14]]),
    fall = pr(t, cut + 0.05, land, ei),
    bounce = Math.max(0, Math.sin(cl((t - land) / 0.5) * Math.PI)) * 60,
    settled = t > land + 0.5,
    rise = t < wake ? 0 : pr(t, wake, wake + 0.35, back),
    left = t > out + 0.32,
    [ox, oy, op] = hop(t, out + 0.32, go + 0.1, [bx - 70, by - 60], [1000, 1030], 110),
    nx = kf(t, [[go + 0.1, 1000], [q - 0.1, 830], [q + 0.75, 330], [q + 1.15, 300], [LE(0) + 0.6, -160]], lin),
    pause = t > q + 0.75 && t < q + 1.15,
    peek = pr(t, q - 0.35, q + 0.1, back);
  return (
    <g>
      <Paint />
      <Vault t={t} v={v} on={on} at={[1400, 60]} dim={0.6}>
        <Glow x={960} y={620} r={430} c="#6fc4e8" o={0.35 * (1 - on)} />
        <Tube t={t} x={bx - 66} y0={-300} y1={430} w={230} suck={0} />
        {/* the lamp over the bed goes out on "dark" */}
        <g transform={`translate(${bx + 250} 640) rotate(${sn(t, 3.6) * 2})`}>
          <path d="M0 360V20" stroke={INK} strokeWidth={14} />
          <path d="M0 360V20" stroke="#e5a834" strokeWidth={6} />
          <ellipse cy={362} rx={46} ry={11} fill="#e5a834" stroke={INK} strokeWidth={5} />
          {on > 0.9 && <Glow x={0} y={20} r={300} c="#ffd98a" o={0.8} />}
          <path d="M-62 30L-34 -44H34L62 30Z" fill={on > 0.9 ? '#ffe9a0' : '#54708a'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M-30 30V${74 + (t > dark - 0.25 && t < dark ? 22 : 0)}`} stroke={INK} strokeWidth={4} />
          <circle cx={-30} cy={80 + (t > dark - 0.25 && t < dark ? 22 : 0)} r={8} fill="#ee6a57" stroke={INK} strokeWidth={3} />
        </g>
        <Bed t={t} x={bx} y={by} s={1.2} who={settled && !left} mood={t > wake ? 'sly' : 'calm'} shut={t < dark ? 0 : t < wake ? 1 : 0} rise={rise} lx={t < dark ? 0.9 : kf(t, [[wake + 0.2, -1], [wake + 0.5, -1], [wake + 0.65, 1], [out - 0.1, 1], [out + 0.1, -1]])} lift={pr(t, out, out + 0.3, back) * (1 - pr(t, go + 0.4, go + 0.8))} flat={left ? 1 : 0} />
        {!settled && <Note t={t} x={bx - 66} y={mix(-60, by - 96, fall) - bounce} s={1.1} mood={t > land ? 'laugh' : 'shock'} hat={t > land ? 'night' : 'none'} hatUp={bounce * 0.7} lh={[-112, -150]} rh={[112, -150]} legs={t > land ? [[-70, -14], [70, -14]] : undefined} squash={t > land ? 0.5 * (1 - cl((t - land) / 0.3)) : -0.5} shadow={false} />}
        <Poof t={t} a={land} x={bx - 60} y={by - 130} r={190} n={14} c="#e6f1fb" />
        {t > dark + 0.4 && t < wake && <Zzz t={t} x={bx + 60} y={by - 250} s={1.05} />}
        {t > dark + 0.4 && t < wake && (
          <circle cx={bx - 24} cy={by - 164} r={6 + 18 * (0.5 + 0.5 * sn(t, 1.6))} fill="#d9f3ff" opacity={0.7} stroke="#fff" strokeWidth={3} />
        )}
        {left && t < go + 0.1 && <Note t={t} x={ox} y={oy} s={1.2} mood="sly" lx={-1} hat="night" lean={-8 * op} shadow={false} />}
        {t >= go + 0.1 && (
          <g>
            <Glow x={nx} y={940} r={260} c="#8fd8ff" o={0.4} />
            <Note t={t} x={nx} y={1030} s={1.2} mood={pause ? 'shock' : 'sly'} lx={pause ? 1 : t > q + 1.15 ? -1 : 0.2 + sn(t, 0.9) * 0.9} hat="night" go={pause ? 0 : 1} pace={t > q + 1.15 ? 4 : 1.5} dir={-1} tip={t > q + 1.15 ? 0.4 : 1} rh={pause ? [16, -76] : undefined} seed={2} />
          </g>
        )}
        {peek > 0 && <Peer t={t} x={mix(-380, 660, peek)} y={1070} gh={840} a={sn(t, 1.3) * 1.2} />}
        <Pop t={t} a={q + 0.35} x={bx - 60} y={by - 380} s={210} c={GOLD} r={6}>
          ?
        </Pop>
      </Vault>
    </g>
  );
};

/* 1  A bank does look after your money ... for anyone who wants cash today. */
const S1: React.FC<T> = ({t}) => {
  const A = L(1),
    shine = wd(1, 'after'),
    turn = wd(1, 'What'),
    put = wd(1, 'put'),
    dep = wd(1, 'deposit'),
    dive = wd(1, 'Some') - 0.25,
    stay = wd(1, 'stays'),
    shop = wd(1, 'anyone') - 0.1,
    give = wd(1, 'cash');
  const bx = 1100,
    by = 1040,
    bs = 1.12,
    gh = 760,
    k = gh / 1425,
    gx = 330,
    gy = 1066,
    hand: P = [gx + (846 - 455) * k, gy - (1425 - 398) * k + 40],
    belly: P = [bx + BELLY[0] * bs, by + BELLY[1] * bs],
    v = cam(t, [[A - 0.4, 1330, 690, 1.36], [shine - 0.3, 1350, 690, 1.46], [shine + 0.2, 1470, 830, 2.05], [turn - 0.2, 1490, 830, 2.15], [turn + 0.3, 760, 640, 1.22], [dep, 860, 640, 1.26], [dive - 0.1, belly[0], belly[1] - 100, 1.4], [dive + 0.45, belly[0], belly[1], 9]], [[put + 0.72, 9]]),
    open = pr(t, turn, turn + 0.4, back) * (1 - pr(t, put + 0.78, put + 1.0, ei)) + pr(t, dive - 0.35, dive, eo),
    [jx, jy, jp] = hop(t, put, put + 0.7, hand, [belly[0], belly[1] + 50], 330),
    ate = t > put + 0.72 && t < dive - 0.3,
    dust = t < turn - 0.1;
  const [ix, iy] = proj(v, belly[0], belly[1]),
    p = pr(t, dive + 0.02, dive + 0.55, ei);
  /* inside: a few put on a guard's cap and stay */
  const iv = cam(t, [[dive, 960, 640, 1.5], [dive + 0.9, 960, 620, 1.12], [shop, 900, 640, 1.18], [shop + 0.4, 880, 640, 1.2]]),
    out = pr(t, shop, shop + 0.5, ei);
  /* outside again: a customer wants cash */
  const cx = mix(2300, 1500, pr(t, shop + 0.1, shop + 0.75, eo)),
    ah = 830,
    palm = onAdult(1500, 1050, ah, [366, -900], true),
    bx2 = 780,
    b2: P = [bx2, by + BELLY[1] * bs],
    cv = cam(t, [[shop, 1000, 560, 1.12], [give, 1060, 600, 1.2], [LE(1) + 0.8, 1130, 590, 1.3]], [[give + 0.6, 7]]),
    [cxn, cyn, cp] = hop(t, give, give + 0.55, [b2[0], b2[1] + 50], [palm[0], palm[1] + 6], 260);
  const sitters = [640, 800, 960, 1300, 1460].map((x, i) => <Note key={i} t={t} x={x} y={800 + 26} s={0.62} seed={i + 3} tint={((i % 3) + 1) as 1} mood={i % 2 ? 'happy2' : 'calm'} lx={sn(t, 3, i * 0.2)} legs={[[-27 + sn(t, 1.1, i * 0.3) * 10, 8], [27 + sn(t, 1.1, i * 0.3 + 0.5) * 10, 8]]} shadow={false} />);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Hall t={t} v={v}>
          {sitters}
          <Bank t={t} x={bx} y={by} s={bs} mood={ate ? 'laugh' : 'happy2'} lx={dust ? 0.8 : -0.8} ly={dust ? 0.4 : 0} open={cl(open)} squash={ate ? Math.sin(cl((t - put - 0.72) / 0.45) * Math.PI) * 1.3 : 0} rh={dust ? [236 + sn(t, 0.42) * 24, -186 + sn(t, 0.42) * 8] : ate ? [70, -90 + sn(t, 0.3) * 12] : undefined} lh={!dust && !ate ? [-240, -150] : undefined} />
          {dust && (
            <g>
              <Note t={t} x={1560} y={1040} s={1.24} tint={2} mood={t > shine ? 'happy2' : 'laugh'} seed={5} lx={t > shine ? -0.7 : 0} ly={t > shine ? -0.5 : 0} lean={sn(t, 0.42) * 5} lh={t > shine ? [-112, -160 + sn(t, 0.42) * 16] : [-60, -70]} rh={t > shine ? [112, -160 - sn(t, 0.42) * 16] : [70, -60]} up={t > shine ? Math.abs(sn(t, 0.84)) * 26 : 0} />
              <Duster t={t} x={bx + (236 + sn(t, 0.42) * 24) * bs + 34} y={by - 184 * bs - 6} a={80 + sn(t, 0.42) * 16} s={1.3} />
              <Sparks t={t} n={7} x={1440} y={800} w={330} h={120} r={26} />
            </g>
          )}
          <Give t={t} x={gx} y={gy} gh={gh} mood={t > put + 0.7 ? 'laugh' : 'happy2'} lx={0.9} ly={0.2}>
            {t < put && (
              <g transform="translate(846 398) rotate(-9)">
                <g transform="translate(0 144)">
                  <Note t={t} x={0} y={0} s={1.56} mood="happy2" lx={1} hat="night" lh={[-96, -58]} rh={[122 + sn(t, 0.5) * 12, -140]} legs={[[-27 + sn(t, 0.7) * 9, -4], [27 + sn(t, 0.7, 0.4) * 9, -4]]} shadow={false} />
                </g>
              </g>
            )}
          </Give>
          {jp > 0 && jp < 1 && <Note t={t} x={jx} y={jy} s={mix(0.86, 0.6, jp)} mood="laugh" hat="night" hatUp={24 * Math.sin(jp * Math.PI)} lean={jp * 380} shadow={false} lh={[-110, -150]} rh={[110, -150]} />}
        </Hall>
      )}
      <Pop t={t} a={dep} b={dive} x={740} y={150} s={150} c={GOLD} r={-3}>
        deposit
      </Pop>
      <Iris id="i1" x={ix} y={iy} p={p}>
        <Vault t={t} v={iv} on={0.95}>
          {[...Array(6)].map((_, i) => (
            <Note key={i} t={t} x={820 + i * 176} y={920} s={0.86} seed={i + 11} tint={((i % 3) + 1) as 1} mood={i % 2 ? 'happy2' : 'calm'} lx={-0.8} up={Math.abs(sn(t, 1.1, i * 0.17)) * 12} bag={i % 2 === 0} />
          ))}
          {[0, 1, 2].map((i) => {
            const a = stay - 0.15 + i * 0.12,
              h = t < a ? 1 : 1 - pr(t, a, a + 0.24, ei);
            return <Note key={i} t={t} x={330 + i * 250} y={1030 - (i % 2) * 14} s={1.2} seed={i + 2} tint={([2, 3, 2] as const)[i]} hat={t > a - 0.2 ? 'guard' : 'none'} hatUp={h * 420} mood={t > a + 0.2 ? 'happy2' : 'calm'} ly={t > a - 0.2 && t < a + 0.2 ? -1 : 0} rh={t > a + 0.25 ? [66, -152] : undefined} squash={t > a + 0.2 ? 0.7 * (1 - cl((t - a - 0.2) / 0.25)) : 0} />;
          })}
          <Note t={t} x={1130} y={1040} s={1.25} hat="night" mood="happy2" lx={-0.9} up={Math.abs(sn(t, 0.9)) * 16} />
        </Vault>
        <Pop t={t} a={stay} b={shop + 0.1} x={560} y={190} s={120} c="#bfe9ff">
          some stay
        </Pop>
      </Iris>
      {out > 0 && (
        <Iris id="i1b" x={960} y={560} p={out}>
          <Hall t={t} v={cv}>
            {[420, 1180, 1320, 1700].map((x, i) => <Note key={i} t={t} x={x} y={826} s={0.62} seed={i + 3} tint={((i % 3) + 1) as 1} mood="happy2" lx={0.7} legs={[[-27 + sn(t, 1.1, i * 0.3) * 10, 8], [27 + sn(t, 1.1, i * 0.3 + 0.5) * 10, 8]]} shadow={false} />)}
            <Bank t={t} x={bx2} y={by} s={bs} mood={cp >= 1 ? 'laugh' : 'happy2'} lx={0.9} open={pr(t, give - 0.35, give, back)} rh={cp > 0 ? [240, -250 + sn(t, 0.5) * 14] : undefined} />
            <Adult t={t} x={cx} y={1050} h={ah} look={LOOKS.aunty} flip lx={0.7} mood={cp >= 1 ? 'happy' : 'happy2'} go={1 - pr(t, shop + 0.5, shop + 0.8)} rh={[330, -900 + (cp >= 1 ? -20 * Math.sin(cl((t - give - 0.55) / 0.3) * Math.PI) : 0)]} seed={3}
            />
            {cp > 0 && <Note t={t} x={cp < 1 ? cxn : palm[0]} y={cp < 1 ? cyn : palm[1] + 6} s={0.95} tint={2} hat="guard" mood="happy2" lx={0.8} lean={cp < 1 ? cp * 360 : 0} rh={cp >= 1 ? [66, -152] : [112, -150]} shadow={false} />}
          </Hall>
          <Pop t={t} a={give + 0.1} x={960} y={150} s={110} c={GOLD}>
            cash today
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 2  But the rest goes to work. The bank lends it to people who need it. That is called a loan. */
const S2: React.FC<T> = ({t}) => {
  const A = L(2),
    hat = wd(2, 'rest'),
    go = wd(2, 'goes') + 0.05,
    cut = wd(2, 'The', 2) - 0.22,
    lend = [wd(2, 'lends') + 0.1, wd(2, 'people'), wd(2, 'need')],
    called = wd(2, 'That'),
    loan = wd(2, 'loan');
  if (t < cut + 0.5) {
    const w = Math.max(0, t - go),
      run = w * 260 + w * w * 240,
      v = cam(t, [[A - 0.4, 980, 640, 1.25], [hat, 1000, 660, 1.3], [go + 0.3, 1040, 640, 1.2], [cut + 0.4, 1300, 640, 1.35]], [[hat + 0.18, 12], [hat + 0.34, 8]]);
    const one = (i: number, x: number, y: number, s: number, tint: 1 | 2 | 3, hero = false) => {
      const a = hat + i * 0.045 - 0.12,
        h = t < a ? 1 : 1 - pr(t, a, a + 0.22, ei);
      return (
        <Note key={i} t={t} x={x + run} y={y} s={s} tint={tint} seed={i + 4} hat={hero && t < a ? 'night' : t < a ? 'none' : 'helmet'} hatUp={hero && t < a ? 0 : h * 460} helmet={hero ? undefined : ['#ff9d86', '#8fd0e8', '#fff3d8'][i % 3]} mood={t > go ? (hero ? 'laugh' : 'happy2') : t > a ? 'shock' : 'calm'} ly={t > a && t < a + 0.25 ? -1 : 0} lx={0.8} go={t > go ? 1 : 0} pace={2.6} squash={t > a + 0.2 ? 0.8 * (1 - cl((t - a - 0.2) / 0.25)) : 0} />
      );
    };
    return (
      <g>
        <Paint />
        <Vault t={t} v={v} on={0.95}>
          {[0, 1, 2, 3, 4, 5].map((i) => one(i, 760 + i * 190, 930, 0.92, ((i % 3) + 1) as 1))}
          {[0, 1, 2].map((i) => (
            <Note key={'g' + i} t={t} x={170 + i * 180} y={1010 - (i % 2) * 14} s={0.95} tint={([2, 3, 2] as const)[i]} hat="guard" seed={i + 2} mood="happy2" lx={0.9} rh={[96 + sn(t, 0.5, i * 0.3) * 22, -170]} />
          ))}
          {[6, 7, 9].map((i, n) => one(i, [780, 1330, 1580][n], 1046, 1.22, ([3, 2, 3] as const)[n]))}
          {one(8, 1060, 1052, 1.4, 1, true)}
          {[0, 1, 2, 3, 4].map((i) => (
            <Poof key={i} t={t} a={go + 0.1 + i * 0.16} x={760 + i * 190} y={1040} r={70} n={6} c="#d9e6ea" />
          ))}
        </Vault>
        <Pop t={t} a={go + 0.25} x={960} y={170} s={140} c={GOLD} r={-3}>
          off to work!
        </Pop>
      </g>
    );
  }
  /* the street: every one of them goes to somebody, and the bank keeps hold of the band */
  const v = cam(t, [[cut, 420, 640, 1.4], [lend[0] + 0.3, 560, 650, 1.42], [lend[1] + 0.3, 960, 650, 1.42], [lend[2] + 0.4, 1330, 650, 1.42], [called + 0.1, 1200, 640, 1.3], [loan - 0.25, 960, 560, 1.03], [LE(2) + 0.8, 960, 560, 1.05]], [[loan, 10]]);
  const who = [
      {look: LOOKS.tailor, x: 640, a: lend[0], tint: 2 as const, seed: 5},
      {look: LOOKS.baker, x: 1130, a: lend[1] + 0.1, tint: 1 as const, seed: 1},
      {look: LOOKS.farmer, x: 1610, a: lend[2] + 0.2, tint: 3 as const, seed: 9},
    ],
    H = 660,
    Y = 985,
    bank: P = [190, 1030],
    pull = pr(t, called, loan, eio),
    grab: P = [bank[0] + 196 * 0.95, bank[1] - 250];
  const spots = who.map((w, i) => {
    const target = onAdult(w.x, Y - 22, H, [372, -826], true),
      st = w.a - 0.55,
      x0 = target[0] - 300 - (st - t) * 330,
      [x, y, p] = hop(t, st, w.a, [target[0] - 300, 1010], target, 150);
    return {...w, i, p, nx: t < st ? x0 : x, y: t < st ? 1010 : y, walking: t < st};
  });
  return (
    <g>
      <Paint />
      <Place id="town" v={v} d={1} />
      <Motes t={t} n={26} c="#fff6d0" o={0.7} r={4} vx={30} />
      <Layer v={v}>
        {/* shopkeeper's awning flaps, crates, a tractor waiting for its owner */}
        <Tractor t={t} x={1840} y={960} s={0.62} roll={0} />
        {spots.map((s) => (
          <Adult key={s.i} t={t} x={s.x} y={Y - 22} h={H} look={s.look} flip lx={0.8} ly={s.p < 1 ? 0.3 : 0} mood={s.p >= 1 ? 'happy' : 'happy2'} seed={s.seed} rh={[372, -820]} lh={[-250, s.p >= 1 ? -1330 + sn(t, 0.5) * 26 : -760]} up={s.p >= 1 ? Math.abs(Math.sin(cl((t - s.a) / 0.7) * Math.PI * 2)) * 26 : 0} />
        ))}
        {spots.map((s) => {
          const at: P = [s.nx - 74, s.y - 62];
          return t > cut ? <Band key={s.i} t={t} a={grab} b={at} slack={mix(150 - s.i * 10, 8, pull)} hum={t > loan ? 12 * (1 - cl((t - loan) / 0.8)) : 0} /> : null;
        })}
        <Bank t={t} x={bank[0]} y={bank[1]} s={0.95} mood={t > loan ? 'laugh' : 'happy2'} lx={0.9} rh={[196 - pull * 26, -260]} lh={[-150, -330 + sn(t, 0.8) * 20]} lean={-pull * 5} />
        {spots.map((s) => {
          const palmY = s.p >= 1 ? -Math.abs(Math.sin(cl((t - s.a) / 0.7) * Math.PI * 2)) * 26 : 0;
          return <Note key={s.i} t={t} x={s.nx} y={s.y + palmY} s={0.86} tint={s.tint} seed={s.i + 4} hat="helmet" helmet={s.i === 1 ? undefined : ['#ff9d86', '', '#8fd0e8'][s.i]} go={s.walking ? 1 : 0} pace={3} mood={s.p >= 1 ? (t > loan ? 'shock' : 'laugh') : 'happy2'} lx={0.8} lh={s.p > 0 && s.p < 1 ? [-110, -160] : undefined} rh={s.p > 0 && s.p < 1 ? [110, -160] : undefined} lean={t > loan ? -8 * (1 - cl((t - loan) / 0.7)) : 0} shadow={s.walking} />;
        })}
        <Poof t={t} a={cut + 0.1} x={420} y={1020} r={90} n={8} c="#e9d6b0" />
      </Layer>
      {t > loan - 0.15 && (
        <g transform={`translate(${proj(v, 420, 800)[0]} ${proj(v, 420, 790)[1] - 10}) scale(${popIn(t, loan - 0.15) * 1.1}) rotate(${4 + sn(t, 1.1) * 4})`}>
          <LabelTag x={0} y={0}>
            to be paid back
          </LabelTag>
        </g>
      )}
      <Pop t={t} a={loan} x={960} y={150} s={190} c={GOLD} r={-3}>
        loan
      </Pop>
    </g>
  );
};

/* 3  A baker borrows, and buys a bigger oven ... That extra is called interest. */
const S3: React.FC<T> = ({t}) => {
  const A = L(3),
    borrow = wd(3, 'borrows') - 0.25,
    toss = wd(3, 'buys') - 0.2,
    drop = wd(3, 'oven') + 0.05,
    bread = wd(3, 'bread'),
    people = wd(3, 'More', 2),
    cut = wd(3, 'Then') - 0.2,
    back0 = wd(3, 'back'),
    extra = wd(3, 'extra') - 0.35,
    called = wd(3, 'That'),
    word = wd(3, 'interest');
  if (t < cut) {
    const ox = 1000,
      oy = 1015,
      os = 1.02,
      H = 830,
      bx = 500,
      by = 1040,
      palm = onAdult(bx, by, H, [336, -880]),
      v = cam(t, [[A - 0.4, 620, 545, 1.26], [toss, 700, 545, 1.24], [drop - 0.15, 900, 560, 1.12], [bread + 0.3, 960, 560, 1.12], [people - 0.1, 1000, 570, 1.14], [people + 0.7, 1240, 620, 1.3], [cut + 0.3, 1290, 620, 1.34]], [[drop, 34], [bread, 10]]),
      [nx, ny, np] = hop(t, A - 0.1, borrow, [-120, 900], [palm[0], palm[1] + 8], 260),
      fly1 = pr(t, toss, toss + 0.45, ei),
      fall = pr(t, drop - 0.42, drop, ei),
      sq = t > drop ? Math.exp(-(t - drop) * 6) * Math.cos((t - drop) * 22) : -0.4 * fall,
      open = t < bread - 0.2 ? 0 : 0.35 + 0.65 * Math.abs(sn(t - bread + 0.2, 0.62)),
      jump = Math.max(0, Math.sin(cl((t - drop) / 0.45) * Math.PI)) * 60,
      out = pr(t, drop - 0.03, drop + 0.55, lin);
    return (
      <g>
        <Paint />
        <Place id="bakery" v={v} d={1}>
          <Glow x={1600} y={215} r={260} c="#ffd98a" o={0.45 + 0.05 * sn(t, 1.7)} />
          <Glow x={1030} y={520} r={300} c="#ff9a3c" o={t > drop ? 0.4 + 0.12 * sn(t, 0.6) : 0} />
        </Place>
        <Motes t={t} n={40} c="#fff3d8" o={0.75} r={3.6} />
        <Layer v={v}>
          {/* the little old oven, with room for one bun */}
          {t < drop + 0.6 && (
            <g transform={`translate(${mix(1000, 1900, out)} ${1012 - Math.sin(out * Math.PI) * 420}) rotate(${out * 420})`}>
              <Oven t={t} x={0} y={0} s={0.36} mood={fall > 0.05 ? 'shock' : 'calm'} lx={-0.6} ly={fall > 0.05 ? -1 : 0} open={0.1} />
              <Steam t={t} x={50} y={-280} s={0.35} />
            </g>
          )}
          {fall > 0 && fall < 1 && <ellipse cx={ox} cy={oy + 6} rx={280 * fall} ry={24 * fall} fill="#1a0c06" opacity={0.5 * fall} />}
          {fall > 0 && <Oven t={t} x={ox} y={oy - (1 - fall) * 1500} s={os} mood={t < drop + 0.5 ? 'shock' : 'happy2'} lx={t > people ? 0.8 : -0.4} open={open} squash={sq} />}
          {fall > 0 && <Note t={t} x={ox - 80} y={oy - (1 - fall) * 1500 - 580 * os * (1 - sq * 0.22) + 2} s={1.05} hat="helmet" mood={t > drop ? 'laugh' : 'shock'} lh={[-112, -160]} rh={[112, -160]} up={t > drop ? Math.abs(sn(t, 0.62)) * 16 : 0} shadow={false} />}
          <Poof t={t} a={drop} x={ox + 240} y={oy} r={230} n={16} c="#f2dfc2" />
          <Poof t={t} a={drop + 0.03} x={ox - 250} y={oy} r={230} n={16} c="#fff3dc" seed={4} />
          {t > bread && <Steam t={t} x={ox + 142} y={oy - 800} s={1.1} n={6} />}
          <Adult t={t} x={bx} y={by} h={H} look={LOOKS.baker} mood={t > drop - 0.3 && t < drop + 0.6 ? 'shock' : t > bread ? 'laugh' : 'happy2'} lx={0.7} ly={t > toss && t < drop ? -1 : 0} rh={t < toss + 0.1 ? [336, -880 + 50 * Math.sin(cl((t - borrow) / 0.3) * Math.PI)] : t < drop ? [320, -1230] : t > bread ? [330, -1180 + sn(t, 0.6) * 60] : [330, -1100]} lh={t > drop - 0.1 ? [-280, -1240 + sn(t, 0.6, 0.5) * 50] : [-200, -720]} up={jump} seed={1} />
          {t < toss + 0.45 && (
            <g>
              <Band t={t} a={[-300, 760]} b={[(np < 1 ? nx : palm[0]) - 70, (np < 1 ? ny : palm[1]) - 60 - fly1 * 1000]} slack={120} />
              <Note t={t} x={np < 1 ? nx : palm[0]} y={(np < 1 ? ny : palm[1] + 8 + 14 * Math.sin(cl((t - borrow) / 0.3) * Math.PI)) - fly1 * 1000} s={1} hat="helmet" mood={t > toss ? 'laugh' : 'happy2'} lx={np < 1 ? 0.8 : -0.7} ly={-0.3} lean={np < 1 ? np * 360 : 0} lh={np < 1 || t > toss ? [-110, -160] : undefined} rh={np < 1 || t > toss ? [110, -160] : undefined} shadow={false} />
            </g>
          )}
          {/* customers: each of them gets a loaf, one of them gets it on the head */}
          {(['didi', 'tailor', 'uncle', 'aunty'] as const).map((w, i) => {
            const a = people - 0.25 + i * 0.09,
              x = mix(2250 + i * 160, 1370 + i * 190, pr(t, a, a + 0.75, eo));
            return t < a ? null : <Adult key={w} t={t} x={x} y={1050 + (i % 2) * 14} h={715} look={LOOKS[w]} flip seed={i + 2} go={1 - pr(t, a + 0.5, a + 0.8)} pace={2.4} mood={t > a + 0.85 ? 'happy' : 'happy2'} lx={0.8} up={Math.abs(sn(t, 0.7, i * 0.2)) * 16} rh={[250, i === 1 ? -760 : -1020 + sn(t, 0.7, i * 0.3) * 40]} lh={[-240, -800]} />;
          })}
          {t > bread && (
            <g>
              {[...Array(18)].map((_, i) => {
                const a = bread + i * 0.115,
                  q = (t - a) / 0.95;
                if (q < 0 || q > 1) return null;
                const tx = t < people + 0.2 && i < 8 ? ox + 260 + rnd(i) * 700 : 1300 + ((i * 190) % 760),
                  ty = 760 - rnd(i * 3) * 300;
                return <Loaf key={i} x={mix(ox, tx, q)} y={mix(oy - 230, ty, q) - Math.sin(q * Math.PI) * (330 + rnd(i * 7) * 200)} s={mix(0.6, 1.15, q) * (q > 0.9 ? (1 - q) * 10 : 1)} a={q * 500 * (rnd(i) - 0.3)} k={i} />;
              })}
              {t > people + 0.42 && <Loaf x={1560 - 6} y={1064 - Math.abs(sn(t, 0.7, 0.2)) * 16 - 676 - Math.max(0, 1 - (t - people - 0.42) / 0.2) * 300} s={0.9} k={1} />}
            </g>
          )}
        </Layer>
        <Pop t={t} a={drop} b={bread - 0.12} x={1470} y={160} s={150} c={GOLD} r={5}>
          THUMP!
        </Pop>
      </g>
    );
  }
  /* she pays back: the band pulls the note home, and somebody small comes along */
  const bank: P = [1330, 1040],
    H = 830,
    bx = 330,
    palm = onAdult(bx, 1050, H, [336, -880]),
    kidGo = pr(t, extra, extra + 1.25, lin),
    kidX = mix(430, 948, kidGo),
    v = cam(t, [[cut, 760, 600, 1.16], [back0, 800, 600, 1.2], [back0 + 0.5, 1040, 620, 1.22], [extra, 900, 640, 1.2], [extra + 0.75, 800, 800, 2], [called + 0.2, 960, 800, 2], [word, 1000, 780, 2], [LE(3) + 1, 1010, 780, 2.12]], [[back0 + 0.36, 14]]),
    snap = pr(t, back0, back0 + 0.36, ei),
    nx = mix(palm[0], 1120, snap),
    ny = mix(palm[1] + 8, 1040, snap) - Math.sin(snap * Math.PI) * 150,
    home = snap >= 1,
    meet = kidGo >= 1;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <Bank t={t} x={bank[0]} y={bank[1]} s={1.05} mood={home ? (kidGo > 0.15 ? 'happy2' : 'laugh') : 'happy2'} lx={-0.9} ly={kidGo > 0.3 ? 0.6 : 0} lh={home ? [-196, -118] : [-230, -200]} squash={home ? Math.sin(cl((t - back0 - 0.36) / 0.3) * Math.PI) * 0.8 : 0} />
        <Adult t={t} x={bx} y={1050} h={H} look={LOOKS.baker} mood={t > extra ? 'happy' : 'happy2'} lx={0.8} ly={t > extra ? 0.5 : 0} rh={t < back0 ? [336, -880] : t < extra ? [340, -960] : [330, -760 + sn(t, 0.8) * 20]} lh={[-190, -640]} seed={1} back={<g transform="translate(-230 -560)"><Loaf x={0} y={-40} s={2.4} k={0} a={-14} /></g>} />
        {!home && <Band t={t} a={[bank[0] - 236, bank[1] - 212]} b={[nx + 74, ny - 60]} slack={mix(6, -20, snap)} hum={t > cut ? 7 : 0} />}
        <Note t={t} x={home ? 1120 : nx} y={home ? 1040 : ny} s={1.05} hat="helmet" mood={!home ? 'shock' : t > extra + 0.4 ? 'happy2' : 'laugh'} lx={t > extra + 0.3 ? -0.9 : 0.6} ly={t > extra + 0.3 ? 0.5 : 0} lean={!home ? snap * 40 + sn(t, 0.09) * (t < back0 ? 3 : 0) : 0} lh={!home ? [-120, -80] : meet ? [-118, -46] : undefined} rh={!home ? [120, -80] : undefined} shadow={home} squash={home ? 0.8 * (1 - cl((t - back0 - 0.36) / 0.3)) : 0} />
        <Poof t={t} a={back0 + 0.36} x={1130} y={1036} r={150} n={12} c="#fff3dc" />
        {t > extra - 0.1 && (
          <CoinKid t={t} x={kidX} y={1048} s={1.4 * popIn(t, extra - 0.1)} go={meet ? 0 : 1} pace={2.6} mood={meet ? (t > word - 0.15 ? 'joy' : 'calm') : 'wow'} look={0.9} ly={-0.4} up={t > word - 0.15 ? Math.abs(sn(t - word, 0.9)) * 26 : 0} rh={meet && t < word - 0.15 ? [40, -44] : undefined} bib seed={2} />
        )}
        <Sparks t={t} n={t > word ? 9 : 0} x={840} y={900} w={250} h={150} r={18} />
      </Hall>
      <Pop t={t} a={extra + 0.45} b={called} x={960} y={190} s={120} c="#ffffff" r={-2}>
        a little extra
      </Pop>
      <Pop t={t} a={word - 0.1} x={960} y={190} s={170} c={GOLD} r={-3}>
        interest
      </Pop>
    </g>
  );
};

/* 4  The bank pays you interest too ... The bank earns the difference. */
const S4: React.FC<T> = ({t}) => {
  const A = L(4),
    pays = wd(4, 'pays'),
    used = wd(4, 'because') - 0.1,
    cut = wd(4, 'Borrowers') - 0.3;
  if (t < cut + 0.02) {
    const bank: P = [900, 1040],
      palm: P = [bank[0] + 262, bank[1] - 300],
      gx = 1500,
      [kx, ky, kp] = hop(t, pays + 0.25, wd(4, 'interest'), [palm[0], palm[1] - 22], [1300, 1046], 190),
      got = kp >= 1,
      v = cam(t, [[A - 0.6, 1080, 600, 1.3], [pays, 1140, 610, 1.28], [used - 0.1, 1260, 640, 1.34], [used + 0.5, 620, 700, 1.4], [cut, 780, 700, 1.4]]),
      bx = mix(-60, 760, pr(t, used - 0.1, cut + 0.5, lin)),
      happy = t > wd(4, 'interest') + 0.1;
    return (
      <g>
        <Paint />
        <Hall t={t} v={v}>
          <Bank t={t} x={bank[0]} y={bank[1]} s={1.08} mood={got ? 'laugh' : 'happy2'} lx={t > used ? -0.8 : 0.9} rh={kp <= 0 ? [242, -262 + sn(t, 0.9) * 6] : [236, -210]} />
          <ellipse cx={gx + 10} cy={1052} rx={130} ry={14} fill="#0c1826" opacity={0.35} />
          {happy ? <Kid t={t} id="cheer" x={gx} y={1010 - Math.abs(sn(t, 0.9)) * 50} gh={690} mood="laugh" /> : <Kid t={t} id="amazed" x={gx} y={1056} gh={690} mood={kp > 0 ? 'shock' : 'happy2'} lx={-0.9} ly={0.5} />}
          <CoinKid t={t} x={kp <= 0 ? palm[0] : kx} y={kp <= 0 ? palm[1] - 22 + sn(t, 0.9) * 6 : ky} s={1.15} bib mood={kp > 0 && !got ? 'joy' : got ? 'joy' : 'calm'} look={0.9} lean={kp > 0 && kp < 1 ? kp * 360 : 0} up={got ? Math.abs(sn(t, 0.7)) * 22 : 0} shadow={got} seed={2} />
          {/* the note is still hard at work */}
          <g>
            <Barrow t={t} x={bx + 190} y={1052} s={1.15} roll={bx * 1.6}>
              <Loaf x={-46} y={-134} k={0} a={-8} />
              <Loaf x={48} y={-136} k={0} a={6} />
              <Loaf x={4} y={-172} k={0} />
              <Loaf x={10} y={-206} k={2} />
            </Barrow>
            <Note t={t} x={bx - 70} y={1050} s={1.12} hat="helmet" mood="worry" lx={0.9} go={1} pace={1.9} lean={9} lh={[60, -58]} rh={[98, -66]} />
            {[0, 1, 2].map((i) => {
              const p = (t * 1.4 + i * 0.33) % 1;
              return <path key={i} transform={`translate(${bx - 130 - p * 60} ${900 - Math.sin(p * Math.PI) * 60 + i * 12}) rotate(-40)`} d="M0 -14C5 -5 8 0 8 4A8 8 0 0 1 -8 4C-8 0 -5 -5 0 -14Z" fill="#9fe0fb" stroke={INK} strokeWidth={3} opacity={1 - p} />;
            })}
          </g>
        </Hall>
      </g>
    );
  }
  /* two glass pipes: the same coins, a high mark and a low mark, and what is left between them */
  const pay = wd(4, 'Borrowers'),
    high = wd(4, 'higher'),
    save = wd(4, 'Savers'),
    low = wd(4, 'lower'),
    earn = wd(4, 'earns') - 0.1,
    diff = wd(4, 'difference');
  const U = 64,
    base = 970,
    N = 9,
    M = 6,
    X1 = 560,
    X2 = 1300,
    BX = 930,
    s = 0.84,
    hands = onAdult(230, 1050, 760, [330, -1220]),
    v = cam(t, [[cut, 620, 640, 1.26], [high, 780, 590, 1.12], [save, 900, 570, 1.06], [low + 0.3, 1000, 570, 1.07], [earn - 0.1, 940, 570, 1.05], [diff, 900, 560, 1.09], [LE(4) + 0.6, 890, 550, 1.12]]),
    yOf = (i: number) => base - i * U,
    all = [...Array(N)].map((_, i) => {
      const a = pay - 0.1 + i * 0.1,
        [x0, y0, p0] = hop(t, a, a + 0.42, [hands[0], hands[1]], [X1, yOf(i)], 170),
        toSaver = i < M,
        b = toSaver ? save + i * 0.1 : earn + (i - M) * 0.17,
        [x1, y1, p1] = toSaver ? hop(t, b, b + 0.55, [X1, yOf(i)], [X2, yOf(i)], 420 - i * 20) : hop(t, b, b + 0.5, [X1, yOf(i)], [BX, base - 430 * 0.92], 150);
      return {i, a, x: p1 > 0 ? x1 : x0, y: p1 > 0 ? y1 : y0, p0, p1, toSaver};
    });
  const eaten = all.filter((c) => !c.toSaver && c.p1 >= 1).length,
    gulp = [0, 1, 2].map((i) => earn + i * 0.17 + 0.5).reduce((q, a) => q + (t > a ? Math.exp(-(t - a) * 9) : 0), 0);
  const pipe = (x: number, n: number) => (
    <g>
      <rect x={x - 62} y={base - 10 * U} width={124} height={10 * U + 6} rx={26} fill="#dff6fb" opacity={0.2} />
      <rect x={x - 62} y={base - 10 * U} width={124} height={10 * U + 6} rx={26} fill="none" stroke={INK} strokeWidth={8} />
      <rect x={x - 48} y={base - 10 * U + 22} width={14} height={10 * U - 50} rx={7} fill="#fff" opacity=".55" />
      <rect x={x - 84} y={base - 4} width={168} height={40} rx={12} fill="url(#mBrass)" stroke={INK} strokeWidth={7} />
      {[...Array(n)].map((_, i) => (
        <circle key={i} cx={x} cy={yOf(i) - 40} r={26} fill="none" stroke="#fff3c4" strokeWidth={3} strokeDasharray="7 8" opacity=".6" />
      ))}
    </g>
  );
  const line = (y: number, x0: number, x1: number, a: number, c: string) => {
    const q = pr(t, a, a + 0.5, eo);
    return q <= 0 ? null : (
      <g>
        <path d={`M${x0} ${y}H${mix(x0, x1, q)}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${x0} ${y}H${mix(x0, x1, q)}`} stroke={c} strokeWidth={7} strokeLinecap="round" />
      </g>
    );
  };
  const yHigh = base - N * U + 4,
    yLow = base - M * U + 4;
  return (
    <g>
      <Paint />
      <Vault t={t} v={v} on={1}>
        <Bank t={t} x={BX} y={1050} s={s * 1.08} mood={eaten ? 'laugh' : t > save ? 'happy2' : 'sly'} lx={t > save && t < earn ? 0.6 : -0.7} ly={-0.5} squash={-gulp * 0.8} lean={sn(t, 2.2) * 1.4} lh={t > earn - 0.3 ? [-226, -330 + sn(t, 0.5) * 12] : undefined} rh={eaten >= 3 ? [80, -110 + sn(t, 0.4) * 16] : undefined} />
        <Adult t={t} x={230} y={1050} h={760} look={LOOKS.baker} mood={t > high ? 'happy2' : 'happy'} lx={0.8} ly={0.1} rh={[330, -1220 + sn(t, 0.2) * (t < pay + 1.2 ? 26 : 4)]} lh={[-220, -700]} seed={1} />
        <g>
          <ellipse cx={1610} cy={1052} rx={120} ry={13} fill="#0c1826" opacity={0.35} />
          {t > save + 0.6 ? <Kid t={t} id="cheer" x={1610} y={1010 - Math.abs(sn(t, 1.1)) * 50} gh={700} mood="laugh" /> : <Kid t={t} id="amazed" x={1610} y={1056} gh={700} mood={t > save ? 'shock' : 'happy2'} lx={-0.8} ly={t > save ? 0.4 : 0} />}
        </g>
        {pipe(X1, N)}
        {pipe(X2, 0)}
        {line(yHigh, X1 - 110, X1 + 110, high - 0.1, '#ff9d86')}
        {line(yLow, X2 + 110, X2 - 110, low - 0.1, '#9ff0c4')}
        {/* the low mark carried across, and the gap between the two */}
        {t > earn - 0.4 && <path d={`M${X2 - 110} ${yLow}H${mix(X2 - 110, X1 - 60, pr(t, earn - 0.4, earn + 0.1))}`} stroke="#9ff0c4" strokeWidth={6} strokeDasharray="6 18" strokeLinecap="round" />}
        {all.map((c) => {
          if (t < c.a) return null;
          const inBank = !c.toSaver && c.p1 >= 1;
          if (inBank) return null;
          const k = !c.toSaver && c.p1 > 0.6 ? 1 - (c.p1 - 0.6) * 1.6 : 1,
            fly1 = (c.p0 > 0 && c.p0 < 1) || (c.p1 > 0 && c.p1 < 1);
          return <CoinKid key={c.i} t={t} x={c.x} y={c.y} s={0.86 * k} plain mood={fly1 ? 'joy' : c.toSaver ? 'calm' : t > save ? 'wow' : 'calm'} look={c.p1 >= 1 ? 0.9 : t > save && !c.toSaver ? 0.9 : 0.4} seed={c.i} lean={fly1 ? (c.p1 > 0 ? c.p1 : c.p0) * 360 : 0} shadow={false} lh={fly1 ? undefined : [-32, -52]} rh={fly1 ? undefined : [32, -52]} />;
        })}
        {t > diff - 0.15 && (
          <g transform={`translate(${X1 + 84} ${(yHigh + yLow) / 2}) scale(1 ${popIn(t, diff - 0.15)})`}>
            <path d={`M0 ${-(yLow - yHigh) / 2 + 6}q26 0 26 26v${(yLow - yHigh) / 2 - 58}q0 26 24 26q-24 0 -24 26v${(yLow - yHigh) / 2 - 58}q0 26 -26 26`} fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" />
            <path d={`M0 ${-(yLow - yHigh) / 2 + 6}q26 0 26 26v${(yLow - yHigh) / 2 - 58}q0 26 24 26q-24 0 -24 26v${(yLow - yHigh) / 2 - 58}q0 26 -26 26`} fill="none" stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
          </g>
        )}
      </Vault>
      <Pop t={t} a={high - 0.05} x={proj(v, X1, 0)[0]} y={proj(v, 0, yHigh - 92)[1]} s={62} c="#ffc2b0">
        borrowers pay
      </Pop>
      <Pop t={t} a={low - 0.05} x={proj(v, X2, 0)[0]} y={proj(v, 0, yLow - 100)[1]} s={62} c="#9ff0c4">
        savers get
      </Pop>
      <Pop t={t} a={diff - 0.1} x={proj(v, 890, 0)[0]} y={proj(v, 0, (yHigh + yLow) / 2)[1]} s={62} c={GOLD}>
        difference
      </Pop>
      <Tag t={t} a={pay + 0.4} x={960} y={62} s={32} c="#10283a">
        just an example, not real rates
      </Tag>
    </g>
  );
};

/* 5  Now, watch your thousand rupees ... Sixty rupees, for doing nothing. */
const S5: React.FC<T> = ({t}) => {
  const A = L(5),
    drive = wd(5, 'At') - 0.1,
    done = wd(5, 'it') - 0.05,
    plus = wd(5, 'sixty', 2) - 0.05,
    lazy = wd(5, 'for') - 0.15;
  const y = cl((t - drive) / (done - drive)), // one year goes by
    leaf = kf(y, [[0.12, 0], [0.3, 1], [0.4, 0.6], [0.5, 0]]),
    snow = kf(y, [[0.34, 0], [0.52, 1], [0.66, 1], [0.8, 0]]),
    bloom = kf(y, [[0.74, 0], [0.92, 1]]),
    v = cam(t, [[A - 0.4, 1420, 680, 1.5], [drive - 0.15, 1400, 680, 1.42], [drive + 0.45, 860, 570, 1.03], [done - 0.1, 900, 580, 1.05], [done + 0.5, 1240, 640, 1.24], [plus + 0.3, 1240, 620, 1.22], [lazy, 1200, 640, 1.24], [lazy + 0.7, 560, 760, 1.7], [LE(5) + 0.6, 560, 780, 1.85]]),
    tx = t < drive ? 1560 : t < drive + 0.75 ? 1560 + 1100 * pr(t, drive, drive + 0.75, ei) : mix(-420, 1560, pr(t, drive + 0.8, done, eo)),
    N = 60,
    from: P = [1640, 690],
    a0 = done,
    step = 0.019;
  let landed = 0;
  const coins = [...Array(N)].map((_, i) => {
    const c = i % 15,
      r = Math.floor(i / 15),
      a = a0 + ((i * 37) % 60) * step,
      to: P = [724 + c * 80 + (r % 2) * 34, 905 + r * 50],
      [x, yy, p] = hop(t, a, a + 0.48, from, to, 260 + rnd(i) * 160);
    if (p >= 1) landed++;
    return {i, r, a, x, y: yy, p};
  });
  const sun = (y * 4) % 1,
    night = Math.max(0, -Math.cos(y * 4 * Math.PI * 2)) * (y > 0 && y < 1 ? 0.34 : 0);
  return (
    <g>
      <Paint />
      <Place id="garden" v={v} d={1}>
        {y > 0 && y < 1 && (
          <g>
            <Glow x={mix(60, 1850, sun)} y={470 - Math.sin(sun * Math.PI) * 360} r={260} c="#fff0b0" o={Math.sin(sun * Math.PI)} />
            <circle cx={mix(60, 1850, sun)} cy={470 - Math.sin(sun * Math.PI) * 360} r={52} fill="#fff6d0" opacity={Math.sin(sun * Math.PI)} />
          </g>
        )}
      </Place>
      <rect width={1920} height={1080} fill="#ff8a2a" opacity={0.2 * leaf} />
      <rect width={1920} height={1080} fill="#dcecff" opacity={0.42 * snow} />
      <rect width={1920} height={1080} fill="#101a50" opacity={night} />
      <Motes t={t} n={34} c="#fff2b8" o={0.8 * (1 - snow)} r={4} />
      <Layer v={v}>
        <Hammock t={t} x={520} y={1000} s={0.94} shut={1} mood={t > lazy ? 'happy2' : 'calm'} snow={snow} bloom={bloom} leaf={leaf}>
          {t > lazy + 0.1 && (
            <g>
              <CoinKid t={t} x={-120} y={-196 - Math.max(0, 1 - (t - lazy - 0.1) / 0.3) * 260} s={1.15} mood="calm" look={1} ly={-0.4} seed={3} shadow={false} />
              <CoinKid t={t} x={86} y={-196 - Math.max(0, 1 - (t - lazy - 0.35) / 0.3) * 320} s={1.05} mood="sleep" seed={9} shadow={false} />
            </g>
          )}
        </Hammock>
        <Zzz t={t} x={690} y={590} s={0.95} c="#ffffff" />
        <Tractor
          t={t}
          x={tx}
          y={1012}
          s={0.96}
          roll={tx - 1560 + (t > drive + 0.78 ? 3000 : 0)}
          driver={
            <Note t={t} x={-110} y={-262} s={1.06} hat="helmet" mood={t < drive ? 'happy2' : t > done ? 'laugh' : 'happy2'} lx={t < drive ? -0.4 : 0.9} lh={t > done ? [-114, -166] : [-104, -50]} rh={t > done ? [114, -166] : t < drive ? [110 + sn(t, 0.5) * 12, -168] : [96, -84]} legs={[[-24, 10], [40, 6]]} shadow={false} up={t > done ? Math.abs(sn(t, 0.55)) * 18 : 0} />
          }
        />
        {coins.map((c) =>
          t < c.a ? null : <CoinKid key={c.i} t={t} x={c.x} y={c.y} s={0.66 + c.r * 0.05} plain mood={c.p < 1 ? 'joy' : t > plus && t < lazy + 0.4 ? 'joy' : rnd(c.i) > 0.5 ? 'calm' : 'wow'} look={-0.6} seed={c.i} lean={c.p < 1 ? c.p * 360 : 0} up={c.p >= 1 ? Math.abs(sn(t, 0.8, rnd(c.i))) * 16 : 0} shadow={c.p >= 1} />,
        )}
        {y > 0 && y < 1 && <Sparks t={t} n={4} x={tx - 300} y={760} w={400} h={200} r={16} />}
      </Layer>
      {snow > 0 && <Snow t={t} n={80} v={60} o={snow} />}
      {leaf > 0 && (
        <g opacity={leaf}>
          {[...Array(26)].map((_, i) => {
            const q = (t * 0.5 + rnd(i)) % 1;
            return <path key={i} d="M-16 0Q0 -14 18 0Q0 14 -16 0Z" fill={i % 2 ? '#e8862e' : '#c9452f'} transform={`translate(${rnd(i * 3) * 1900 + q * 160} ${q * 1150 - 40}) rotate(${t * 200 * (rnd(i * 5) - 0.5) + i * 50})`} />;
          })}
        </g>
      )}
      <g transform={`translate(0 ${-460 * pr(t, lazy, lazy + 0.5, ei)})`}>
        <Board t={t} x={mix(530, 1590, pr(t, drive, drive + 0.6))} y={196} s={0.98} title={y >= 1 ? 'after 1 year' : 'your money'} value={say(1000 + landed)} bump={landed > 0 && landed < N ? 0.6 : t > plus ? Math.max(0, 1 - (t - plus) / 0.4) : 0} c={landed >= N ? GOLD : '#fff'} />
      </g>
      <Pop t={t} a={wd(5, 'six')} b={done} x={860} y={150} s={120} c="#ffffff" r={-2}>
        6% a year
      </Pop>
      <Pop t={t} a={plus - 0.05} b={lazy + 0.25} x={840} y={190} s={190} c={GOLD} r={-5}>
        +60
      </Pop>
    </g>
  );
};

/* 6  And here is the trick ... Interest on interest. That is called compounding. */
const TINY = Math.sqrt(0.06); // a coin's own interest is 6 per cent of its area
const S6: React.FC<T> = ({t}) => {
  const A = L(6),
    trick = wd(6, 'trick'),
    next = wd(6, 'Next') - 0.15,
    grow = wd(6, 'sixty') - 0.15,
    cmp = wd(6, 'So') - 0.2,
    little = wd(6, 'little'),
    deep = wd(6, 'interest', 2) - 0.25,
    fam = wd(6, 'That') - 0.1,
    comp = wd(6, 'compounding');
  if (t < next) {
    const v = cam(t, [[A - 0.4, 960, 700, 1.35], [trick - 0.2, 960, 690, 1.6], [next, 960, 690, 1.75]], [[trick + 0.05, 8]]),
      up = t > trick ? 90 * pr(t, trick, trick + 0.3, back) : 0,
      hx = 960,
      hy = 940,
      [sx, sy] = proj(v, hx, hy - 90);
    return (
      <g>
        <Paint />
        <Place id="garden" v={v} d={1} />
        <defs>
          <radialGradient id="spot" gradientUnits="userSpaceOnUse" cx={sx} cy={sy} r={720}>
            <stop offset=".42" stopColor="#0a1030" stopOpacity="0" />
            <stop offset=".6" stopColor="#0a1030" stopOpacity=".72" />
            <stop offset="1" stopColor="#0a1030" stopOpacity=".88" />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#spot)" opacity={pr(t, A - 0.3, A + 0.3)} />
        <polygon points={`${sx - 60},-60 ${sx + 60},-60 ${sx + 360},${sy + 330} ${sx - 360},${sy + 330}`} fill="#fff3c0" opacity={0.16 + 0.03 * sn(t, 0.9)} style={{mixBlendMode: 'screen'}} />
        <Motes t={t} n={30} c="#fff2b8" o={0.8} r={3.4} />
        <Layer v={v}>
          <g stroke={INK} strokeWidth={7} strokeLinejoin="round">
            <path d={`M${hx - 170} ${hy}H${hx + 170}L${hx + 150} ${hy + 84}H${hx - 150}Z`} fill="url(#mCoral)" />
            <ellipse cx={hx} cy={hy} rx={172} ry={22} fill="#ffd3c6" />
            {[-90, 0, 90].map((q) => (
              <path key={q} d="M0 -18L6 -6L18 0L6 6L0 18L-6 6L-18 0L-6 -6Z" fill="#ffd23f" strokeWidth={3} transform={`translate(${hx + q} ${hy + 48})`} />
            ))}
          </g>
          <Note t={t} x={hx} y={hy + 4} s={1.3} hat="top" hatUp={up} mood={t > trick ? 'laugh' : 'sly'} lx={sn(t, 1.6) * 0.8} ly={t > trick ? -0.6 : 0} lh={t > trick ? [-124, -150] : [-116, -120 + sn(t, 0.8) * 10]} rh={[128, -118 + sn(t, 0.36) * 14]} />
          <g transform={`translate(${hx + 128 * 1.3 + 8} ${hy - 118 * 1.3 + sn(t, 0.36) * 18}) rotate(${-30 + sn(t, 0.36) * 24})`} stroke={INK} strokeWidth={5}>
            <rect x={0} y={-7} width={130} height={14} rx={6} fill="#23305c" />
            <rect x={106} y={-7} width={28} height={14} rx={6} fill="#fff" />
          </g>
          <Sparks t={t} n={8} x={hx + 220} y={hy - 330} w={200} h={200} r={26} />
          {t > trick && <CoinKid t={t} x={hx - 4} y={hy - 140 * 1.3 + 2} s={0.85 * popIn(t, trick, 0.3)} mood="joy" bib up={Math.abs(sn(t, 0.6)) * 12} shadow={false} />}
          <Poof t={t} a={trick - 0.02} x={hx} y={hy - 300} r={150} n={12} c="#ffe9f4" />
          {[...Array(12)].map((_, i) => (
            <CoinKid key={i} t={t} x={430 + i * 98} y={1068 + (i % 2) * 16} s={1.05} plain mood={t > trick ? 'joy' : 'wow'} look={(960 - 430 - i * 98) / 400} ly={-0.9} seed={i + 4} up={t > trick ? Math.abs(sn(t, 0.55, rnd(i))) * 24 : 0} />
          ))}
        </Layer>
      </g>
    );
  }
  if (t < cmp) {
    /* all sixty coins; each of them grows one of its own, 6 per cent of its size */
    const gv = fit(fly(t, [[next, 860, 850, 1.9], [cmp, 900, 830, 1.75]])),
      v = fly(t, [[next, 960, 560, 1], [grow - 0.2, 960, 560, 1.04], [grow + 0.35, 700, 650, 1.75], [cmp + 0.1, 760, 640, 1.6]], 0.6),
      N = 60,
      cy = cl((t - next) / 1.1);
    let born = 0;
    const list = [...Array(N)].map((_, i) => {
      const r = Math.floor(i / 12),
        c = i % 12,
        a = grow + 0.1 + (Math.abs(c - 4) + Math.abs(r - 2.4)) * 0.055,
        s = 1.0 + r * 0.13,
        x = 960 + (c - 5.5) * (136 + r * 11),
        y = 560 + r * 118,
        k = popIn(t, a, 0.3);
      if (t > a + 0.1) born++;
      return {i, x, y, s, k, a};
    });
    return (
      <g>
        <Paint />
        <Place id="garden" v={gv} d={1} />
        <rect width={1920} height={1080} fill="#ff8a2a" opacity={0.25 * Math.sin(cl(cy * 2) * Math.PI)} />
        <rect width={1920} height={1080} fill="#dcecff" opacity={0.5 * Math.sin(cl(cy * 2 - 1) * Math.PI)} />
        {cy > 0.35 && cy < 1 && <Snow t={t} n={70} o={0.9 * Math.sin(cl((cy - 0.35) / 0.65) * Math.PI)} />}
        <Motes t={t} n={30} c="#fff2b8" o={0.8} r={4} />
        <Layer v={v}>
          {list.map((c) => (
            <g key={c.i}>
              <CoinKid t={t} x={c.x} y={c.y - (c.k > 0 && c.k < 1 ? 10 : 0)} s={c.s} plain mood={c.k > 0.5 ? 'joy' : t > c.a - 0.12 ? 'wow' : 'calm'} look={0.3} ly={c.k > 0 ? -0.8 : 0} seed={c.i} />
              {c.k > 0 && <CoinKid t={t} x={c.x} y={c.y - 72 * c.s} s={c.s * TINY * c.k} plain mood="joy" seed={c.i + 70} shadow={false} />}
              {t > c.a && t < c.a + 0.5 && <Poof t={t} a={c.a} x={c.x} y={c.y - 82 * c.s} r={34} n={6} c="#fff6d0" />}
            </g>
          ))}
        </Layer>
        <Board t={t} x={1500} y={150} s={0.86} title="interest, year 2" value={(60 + (3.6 * born) / N).toFixed(2)} w={560} bump={born > 0 && born < N ? 0.6 : 0} c={born >= N ? GOLD : '#fff'} rope={200} />
      </g>
    );
  }
  if (t < deep) {
    /* two piles of coins, ten pixels for every rupee: 60 and 63.6 */
    const base = 1010,
      px = 10,
      xa = 700,
      xb = 1180,
      p = pr(t, cmp - 0.2, cmp + 0.3, eo),
      top = base - 60 * px,
      v = fly(t, [[cmp, 940, 700, 1.02], [little - 0.25, 940, 600, 1.05], [little + 0.5, 945, 400, 1.95], [deep + 0.1, 945, 390, 2.08]], 0.7),
      pile = (x: number, n: number, from: number, c1: string, c2: string) =>
        [...Array(Math.ceil(n))].map((_, i) => {
          const h = Math.min(1, n - i) * px,
            y = base - (from + i) * px - h,
            q = pr(t, cmp - 0.3 + (from + i) * 0.006, cmp - 0.12 + (from + i) * 0.006, eo);
          return q <= 0 ? null : (
            <g key={i + ':' + from} transform={`translate(${x + (rnd(from + i + x) - 0.5) * 7} ${y - (1 - q) * 500})`}>
              <rect x={-92} y={0} width={184} height={h} rx={Math.min(4, h / 2)} fill={i % 2 ? c1 : c2} stroke={INK} strokeWidth={2} />
              <rect x={-80} y={1.5} width={36} height={Math.max(0, h - 5)} rx={2} fill="#fff" opacity=".6" />
            </g>
          );
        });
    return (
      <g>
        <Paint />
        <Place id="garden" v={fit({cx: 900, cy: 620 + (v.cy - 600) * 0.4, z: 1.25 + (v.z - 1) * 0.3, r: 0})} d={1} />
        <Motes t={t} n={30} c="#fff2b8" o={0.8} r={4} />
        <Layer v={v}>
          <ellipse cx={xa} cy={base + 4} rx={150} ry={18} fill="#173016" opacity=".4" />
          <ellipse cx={xb} cy={base + 4} rx={150} ry={18} fill="#173016" opacity=".4" />
          {pile(xa, 60, 0, '#ffd23f', '#f2ad22')}
          {pile(xb, 60, 0, '#ffd23f', '#f2ad22')}
          {t > little - 0.35 && (
            <g transform={`translate(0 ${-(1 - pr(t, little - 0.35, little, ei)) * 260})`}>
              {[0, 1, 2, 3].map((i) => {
                const h = (i < 3 ? 1 : 0.6) * px;
                return <rect key={i} x={xb - 92 + (i % 2) * 4} y={top - i * px - h} width={184} height={h} rx={3} fill={i % 2 ? '#ff9d86' : '#ee6a57'} stroke={INK} strokeWidth={2} />;
              })}
              <CoinKid t={t} x={xb} y={top - 36} s={1.5 * TINY * 1.6} mood="joy" plain up={Math.abs(sn(t, 0.6)) * 14} shadow={false} seed={4} />
            </g>
          )}
          {t > little - 0.2 && <path d={`M${xa - 120} ${top}H${mix(xa - 120, xb + 130, pr(t, little - 0.2, little + 0.3))}`} stroke="#fff" strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" />}
          {p >= 1 && <CoinKid t={t} x={xa} y={top} s={1.5} plain mood={t > little ? 'wow' : 'calm'} look={1} ly={t > little ? 0 : 0.3} seed={6} shadow={false} rh={t > little ? [46, -58] : undefined} />}
          {t < little && p >= 1 && <CoinKid t={t} x={xb} y={top} s={1.5} plain mood="calm" look={-1} seed={7} shadow={false} up={t > little - 0.45 ? (t - little + 0.45) * 900 : 0} />}
        </Layer>
        <Point t={t} a={cmp + 0.5} b={little - 0.1} x={proj(v, xa - 92, 0)[0]} y={proj(v, 0, 760)[1]} dx={-230} dy={-40} s={50}>
          year 1: 60
        </Point>
        <Point t={t} a={cmp + 0.7} b={little - 0.1} x={proj(v, xb + 92, 0)[0]} y={proj(v, 0, 760)[1]} dx={240} dy={-40} s={50}>
          year 2
        </Point>
        <Pop t={t} a={little + 0.05} x={proj(v, xa, 0)[0]} y={proj(v, 0, top + 90)[1]} s={96}>
          60
        </Pop>
        <Pop t={t} a={little + 0.15} x={proj(v, xb, 0)[0]} y={proj(v, 0, top + 90)[1]} s={96} c={GOLD}>
          63.60
        </Pop>
      </g>
    );
  }
  if (t < fam) {
    /* on top of a coin sits its coin, and on top of that one ... */
    const s0 = 7.6,
      feet = 1030,
      y1 = feet - 72 * s0,
      s1 = s0 * TINY,
      y2 = y1 - 72 * s1,
      s2 = s1 * TINY,
      y3 = y2 - 72 * s2,
      s3 = s2 * TINY,
      v = fly(t, [[deep, 960, 700, 1.15], [deep + 0.35, 960, 640, 1.1], [wd(6, 'on', 2) + 0.12, 960, y1 - 60, 4], [fam - 0.12, 960, y2 - 14, 15], [fam + 0.1, 960, y2 - 16, 17]], 0.15);
    return (
      <g>
        <Paint />
        <Place id="garden" v={fit({cx: 960, cy: 600, z: 1.5 + Math.log(v.z) * 0.25, r: 0})} d={1} />
        <Rays x={960} y={560} c="#ffe48a" o={0.35} a={t * 14} />
        <Layer v={v}>
          <CoinKid t={t} x={960} y={feet} s={s0} plain mood="calm" look={0} ly={-0.8} seed={2} />
          <CoinKid t={t} x={960} y={y1 - 2} s={s1} plain mood="calm" look={0} ly={-0.8} seed={3} shadow={false} />
          <CoinKid t={t} x={960} y={y2 - 1} s={s2} plain mood="joy" seed={4} shadow={false} />
          <CoinKid t={t} x={960} y={y3} s={s3} plain mood="joy" seed={5} shadow={false} />
        </Layer>
      </g>
    );
  }
  /* the family portrait */
  const v = cam(t, [[fam, 960, 600, 2.2], [fam + 0.45, 960, 640, 1.42], [comp, 960, 660, 1.44], [comp + 0.15, 960, 745, 1.42], [LE(6) + 0.7, 960, 725, 1.34]], [[comp, 9]]),
    flash = t > comp ? Math.exp(-(t - comp) * 7) : 0,
    hy = 985,
    say1 = t > comp - 0.35;
  return (
    <g>
      <Paint />
      <Place id="garden" v={v} d={1} />
      <Rays x={960} y={600} c="#ffe48a" o={0.22} a={t * 10} />
      <Motes t={t} n={30} c="#fff2b8" o={0.8} r={4} />
      <Layer v={v}>
        {[...Array(14)].map((_, i) => {
          const x = i < 7 ? 520 + i * 52 : 1090 + (i - 7) * 52;
          return <CoinKid key={i} t={t} x={x} y={1010 + (i % 2) * 24} s={0.9} plain mood={say1 ? 'joy' : 'calm'} look={i < 7 ? 0.8 : -0.8} seed={i} up={say1 ? Math.abs(sn(t, 0.6, rnd(i))) * 22 : 0} />;
        })}
        {[...Array(14)].map((_, i) => {
          const x = i < 7 ? 520 + i * 52 : 1090 + (i - 7) * 52;
          return <CoinKid key={i} t={t} x={x} y={1010 + (i % 2) * 24 - 72 * 0.9 - (say1 ? Math.abs(sn(t, 0.6, rnd(i))) * 22 * 0.9 : 0)} s={0.9 * TINY} plain mood="joy" seed={i + 30} shadow={false} />;
        })}
        <Note t={t} x={960} y={hy + 30} s={1.75} mood={say1 ? 'laugh' : 'happy2'} seed={1} lh={[-112, -44]} rh={[112, -44]} />
        <CoinKid t={t} x={960} y={hy + 30 - 141 * 1.75} s={1.7} mood={say1 ? 'joy' : 'calm'} plain look={0} seed={2} shadow={false} />
        <CoinKid t={t} x={960} y={hy + 30 - 141 * 1.75 - 72 * 1.7} s={1.7 * TINY} mood="joy" plain seed={3} shadow={false} />
      </Layer>
      {t > comp - 0.1 && (
        <g transform={`translate(960 540) scale(${mix(1.5, 1, pr(t, comp - 0.1, comp + 0.2, eo))}) rotate(${sn(t, 3) * 0.4})`} fill="none" strokeLinejoin="round">
          <rect x={-900} y={-480} width={1800} height={960} rx={26} stroke={INK} strokeWidth={66} />
          <rect x={-900} y={-480} width={1800} height={960} rx={26} stroke="#e5a834" strokeWidth={50} />
          <rect x={-908} y={-488} width={1816} height={976} rx={26} stroke="#ffe9a0" strokeWidth={10} />
        </g>
      )}
      <Point t={t} a={fam + 0.35} b={comp - 0.1} x={proj(v, 1040, 0)[0]} y={proj(v, 0, hy - 250 - 70)[1]} dx={330} dy={-30} s={64}>
        interest
      </Point>
      <Point t={t} a={fam + 0.55} b={comp - 0.1} x={proj(v, 940, 0)[0]} y={proj(v, 0, hy - 217 - 72 * 1.7 - 18)[1]} dx={-420} dy={-30} s={64}>
        interest on interest
      </Point>
      <g transform={`translate(0 ${-720 * (1 - pr(t, comp + 0.35, comp + 0.8, back))})`}>
        <Board t={t} x={470} y={430} s={0.86} rope={460} title="after 2 years" value={money(2).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} c={GOLD} bump={Math.max(0, 1 - Math.abs(t - comp - 0.85) / 0.3)} />
      </g>
      <Pop t={t} a={comp} x={960} y={165} s={150} c={GOLD} r={-2}>
        compounding
      </Pop>
      <rect width={1920} height={1080} fill="#fff" opacity={flash} />
    </g>
  );
};

/* 7  It starts like a tiny snowball ... You are still doing nothing. */
const G = (x: number) => 700 + x * 0.17 + 9 * Math.sin(x / 190) + 5 * Math.sin(x / 71);
const STEP = 200; // the snowball rolls this far in a year
const R0 = 74;
const ballR = (n: number, r0 = R0) => r0 * Math.sqrt(money(n) / 1000); // true area
const S7: React.FC<T> = ({t}) => {
  const A = L(7),
    start = wd(7, 'tiny') - 0.1,
    y12 = wd(7, 'about'),
    y24 = wd(7, 'about', 2) - 0.15,
    lazy = wd(7, 'You') + 0.05;
  const n = t < start ? 0 : kf(t, [[start, 0], [start + 0.9, 2], [y12, 12], [y12 + 0.9, 13], [y24, 24]], lin),
    nn = t < start ? 0 : kf(t, [[start, 0], [start + 1.1, 1.6], [y12 - 0.1, 11.6], [y12 + 0.6, 12.3], [y12 + 1.2, 13.4], [y24 - 0.3, 23], [y24 + 0.4, 24]], lin),
    N = Math.min(n, nn),
    X = N * STEP,
    r = ballR(N),
    by = G(X) - r * 0.97,
    unit = 112,
    hut = 24 * STEP + 1060;
  const f = (x: number, dy: number): [number, number] => [x, G(x) - dy];
  const s0 = f(20, 125),
    v = fly(t, [[A - 0.4, s0[0] + 40, s0[1], 2.6], [start + 0.2, s0[0] + 40, s0[1], 2.35], [start + 0.9, 520, G(520) - 130, 1.35], [start + 0.95, 520, G(520) - 130, 1.35]], 0.6),
    follow = pr(t, start + 0.2, start + 1.2),
    zoomF = kf(t, [[start + 0.2, 1.35], [y12 - 0.4, 1.12], [y12 + 0.2, 1.2], [y12 + 0.9, 1.12], [y24 - 0.2, 0.98], [lazy - 0.1, 0.98], [lazy + 0.6, 1.2], [LE(7) + 0.6, 1.3]]),
    toHut = pr(t, lazy - 0.15, lazy + 0.6),
    cx = mix(mix(v.cx, X + 210 / zoomF, follow), hut - 480 + 130 * pr(t, lazy + 0.4, LE(7) + 0.6), toHut),
    cyF = G(cx) - mix(170, 210, toHut) / zoomF - (1 - toHut) * 20,
    w: View = {cx, cy: mix(v.cy, cyF, follow), z: Math.exp(mix(Math.log(v.z), Math.log(zoomF), follow)), r: 0},
    x0 = cx - 1100 / w.z,
    x1 = cx + 1100 / w.z,
    far = cl(X / (24 * STEP)),
    bg: View = fit({cx: 960 + mix(-150, 170, far), cy: 520 + far * 40, z: 1.2, r: 0});
  const pillar = (yr: number, a: number, label: string) => {
      const x = yr * STEP + ballR(yr) + 130,
        h = money(yr) * (unit / 1000),
        p = yr === 0 ? popIn(t, A + 0.1) : pr(t, a - 0.45, a + 0.1, back);
      return {x, h, p, label, a, el: x > x0 - 200 && x < x1 + 200 && p > 0 ? <Pillar key={yr} t={t} x={x} y={G(x) - 26} h={h * cl(p, 0, 1.06)} unit={unit} /> : null};
    },
    P3 = [pillar(0, A, '1,000'), pillar(12, y12, 'about 2,000'), pillar(24, y24, 'about 4,000')];
  const trees = (d: number, gap: number, off: number, s: number, seed: number) => {
    const c = 960 + (w.cx - 960) * d,
      half = 1150 / (1 + (w.z - 1) * d),
      i0 = Math.floor((c - half) / gap),
      k = Math.ceil((2 * half) / gap) + 1;
    return [...Array(k)].map((_, j) => {
      const i = i0 + j,
        x = i * gap + rnd(i * 3.7 + seed) * gap * 0.6;
      return <Pine key={i} t={t} x={x} y={G(x) + off + rnd(i + seed) * 20} s={s * (0.8 + rnd(i * 2 + seed) * 0.5)} seed={i} />;
    });
  };
  return (
    <g>
      <Paint />
      <Place id="snow" v={bg} d={1} />
      <Snow t={t} n={36} v={-60 - (N > 0 && N < 24 ? 240 : 0)} o={0.8} />
      <Layer v={w}>
        {trees(1, 330, -10, 0.86, 3)}
        <Slope x0={x0} x1={x1} g={G} track={[-60, X]} />
        {P3.map((p) => p.el)}
        {t > y24 - 0.8 && (
          <g>
            <Hammock t={t} x={hut} y={G(hut) + 14} s={0.62} shut={1} mood="happy2" shades snow={1} />
            <Zzz t={t} x={hut + 130} y={G(hut) - 290} s={0.7} c="#3f7fb0" />
          </g>
        )}
        <ellipse cx={X} cy={G(X) + 4} rx={r * 1.0} ry={r * 0.14 + 4} fill="#4d83ab" opacity=".45" />
        <Ball t={t} x={X} y={by} r={r} a={((X + 40 * N) / 100) * 57.3} />
        <Note t={t} x={X} y={by - r + 5} s={0.66} hat="helmet" mood={N > 0 && N < 23.9 ? 'shock' : 'happy2'} lx={N > 0 && N < 23.9 ? 0.5 : 0.9} go={N > 0.05 && N < 23.95 ? 1 : 0} pace={3.6} dir={-1} lean={N > 0 && N < 23.9 ? sn(t, 0.7) * 9 : 0} lh={[-112, -140 + sn(t, 0.42) * 34]} rh={[112, -140 - sn(t, 0.42) * 34]} shadow={false} />
        {N > 0.3 && N < 23.9 && [0, 1, 2, 3, 4, 5].map((i) => {
          const q = (t * 2.6 + i / 6) % 1;
          return <circle key={i} cx={X - r * 0.5 - q * 170} cy={G(X) - Math.sin(q * Math.PI) * (50 + rnd(i) * 60)} r={(1 - q) * 15 + 3} fill="#fff" stroke="#9cc3e0" strokeWidth={2} />;
        })}
      </Layer>
      <Layer v={w} d={1.35}>
        {trees(1.35, 1100, 700, 1.5, 9)}
      </Layer>
      {P3.map((p, i) =>
        p.p > 0 && proj(w, p.x, 0)[0] > 60 && proj(w, p.x, 0)[0] < 1900 && t < lazy + 0.2 ? (
          <Pop key={i} t={t} a={i ? p.a + 0.05 : A + 0.25} b={i === 0 ? start + 0.45 : i === 1 ? y12 + 1.15 : lazy + 0.2} x={cl(proj(w, p.x, 0)[0], 330, 1560)} y={proj(w, 0, G(p.x) - 26 - p.h - (i === 1 ? 175 : 60))[1]} s={i ? 84 : 76} c={i === 2 ? GOLD : '#ffffff'}>
            {p.label}
          </Pop>
        ) : null,
      )}
      {t > start && t < lazy + 0.1 && (
        <g transform={`translate(250 150) scale(${popIn(t, start) * (1 - pr(t, lazy - 0.15, lazy + 0.05, ei))}) rotate(${sn(t, 3) * 1.5})`} strokeLinejoin="round">
          <rect x={-170} y={-72} width={340} height={144} rx={26} fill="#fff" stroke={INK} strokeWidth={8} />
          <path d="M-170 -34V-46Q-170 -72 -144 -72H144Q170 -72 170 -46V-34Z" fill="#ee6a57" stroke={INK} strokeWidth={8} />
          <Txt x={0} y={48} s={66} c={INK}>
            {`year ${Math.floor(N + 0.02)}`}
          </Txt>
        </g>
      )}
      <Tag t={t} a={start + 0.6} b={lazy} x={1580} y={1030} s={30} c="#24507a">
        pillars and ball drawn to scale
      </Tag>
    </g>
  );
};

/* 8  But be careful ... the same snowball is rolling towards you. */
const G2 = (x: number) => 700 + (1920 - x) * 0.17 + 9 * Math.sin(x / 190) + 5 * Math.sin(x / 71);
const Storm: React.FC<{v: View; op?: number}> = ({v, op}) => (
  <g transform="translate(1920 0) scale(-1 1)">
    <Place id="avalanche" v={fit({...v, cx: 1920 - v.cx})} d={1} op={op} />
  </g>
);
const S8: React.FC<T> = ({t}) => {
  const A = L(8),
    wake = wd(8, 'careful'),
    owe = wd(8, 'works') - 0.25,
    turn = wd(8, 'other') - 0.1,
    bor = wd(8, 'Borrow') - 0.32,
    slip = wd(8, 'do'),
    run = wd(8, 'back') + 0.35,
    you = wd(8, 'towards') - 0.05;
  const gale = pr(t, A - 0.1, A + 0.6),
    bolt = rnd(Math.floor(t * 1.7)) > 0.72 && (t * 1.7) % 1 < 0.22 ? (rnd(Math.floor(t * 24)) > 0.4 ? 0.4 : 0.1) : 0;
  const weather = (
    <g>
      <rect width={1920} height={1080} fill="#d5dcff" opacity={bolt * gale} style={{mixBlendMode: 'screen'}} />
      <Snow t={t} n={90} v={-620 * gale - 60} fall={260} o={0.85} />
    </g>
  );
  const pines = (c: number, z: number, shift: number, seed: number, off = -10, s = 0.86, gap = 360) => {
    const half = 1150 / z,
      i0 = Math.floor((c - half - shift) / gap);
    return [...Array(Math.ceil((2 * half) / gap) + 2)].map((_, j) => {
      const i = i0 + j,
        x = i * gap + rnd(i * 3.7 + seed) * gap * 0.6 + shift;
      return <Pine key={i} t={t} x={x} y={G2(x) + off} s={s * (0.8 + rnd(i * 2 + seed) * 0.5)} seed={i} dark={1} />;
    });
  };
  if (t < bor) {
    const n = t < owe ? 0 : kf(t, [[owe, 0], [turn + 0.25, 24]], (x) => x),
      r = ballR(n, 150),
      roll = pr(t, turn, bor + 0.2, ei),
      bx = 1230 - roll * 420,
      v = fly(t, [[A - 0.4, 1180, G2(1180) - 170, 1.45], [wake + 0.1, 1200, G2(1200) - 170, 1.7], [owe, 1080, G2(1080) - 210, 1.2], [turn, 1040, G2(1040) - 270, 1.02], [bor + 0.1, 980, G2(980) - 270, 1.05]], 0.7),
      hx = t < turn ? 800 - Math.max(0, t - owe) * 40 : 800 - (turn - owe) * 40 - (t - turn) * 900,
      open = pr(t, wake - 0.12, wake + 0.12, back);
    return (
      <g>
        <Paint />
        <Place id="snow" v={fit({cx: 1090, cy: 560, z: 1.2, r: 0})} d={1} />
        <Storm v={{cx: 900, cy: 560 + sn(t, 6) * 8, z: 1.14}} op={gale} />
        {weather}
        <Layer v={v}>
          {pines(v.cx, v.z, 0, 3)}
          <Slope x0={v.cx - 1100} x1={v.cx + 1100} g={G2} dark={1} />
          <ellipse cx={bx} cy={G2(bx) + 6} rx={r} ry={r * 0.13} fill="#1c1d48" opacity=".5" />
          <Ball t={t} x={bx} y={G2(bx) - r * 0.97 - (t > wake && t < wake + 0.3 ? Math.sin(((t - wake) / 0.3) * Math.PI) * 26 : 0)} r={r} a={-roll * 160 + sn(t, 0.16) * (t > owe && t < turn ? 2 : 0)} dark={gale} awake={open} lx={t > turn ? -1 : t > owe ? -0.7 : sn(t, 1.2) * 0.9} ly={0.2} mad={kf(t, [[owe, 0], [turn, 0.6], [bor, 1]])} />
          <Note t={t} x={hx} y={G2(hx) + 8} s={0.95} hat="helmet" mood={t > wake ? 'shock' : 'happy2'} lx={t > turn ? -0.8 : 1} ly={t > owe ? -0.7 : 0} go={t > owe ? 1 : 0} pace={t > turn ? 4.4 : 1} dir={-1} up={t > wake && t < wake + 0.35 ? Math.sin(((t - wake) / 0.35) * Math.PI) * 60 : 0} lh={t > turn ? [-116, -160 + sn(t, 0.3) * 20] : undefined} rh={t > turn ? [116, -160 - sn(t, 0.3) * 20] : undefined} />
        </Layer>
        <g transform={`translate(0 ${-420 * (1 - pr(t, owe - 0.1, owe + 0.35, back))})`}>
          <Board t={t} x={480} y={190} s={1} title="you owe" value={say(Math.round(money(Math.floor(n + 0.01))))} bump={n > 0 && n < 24 ? 0.5 : 0} c={n > 12 ? '#ff9a80' : '#fff'} />
        </g>
        <Tag t={t} a={owe + 0.4} b={bor + 0.4} x={480} y={350} s={34} c="#4a4a82">
          {`after ${Math.floor(n + 0.01)} years at 6%`}
        </Tag>
      </g>
    );
  }
  if (t < run) {
    /* she forgets about it; it does not forget about her */
    const n = kf(t, [[bor, 0], [run, 24]], (x) => x),
      r = ballR(n, 105),
      walk = (t - bor) * 120,
      gx = 800 - walk,
      bx = 1620 - walk * 1.3 - pr(t, slip, run, ei) * 60,
      gh = 660,
      gy = G2(gx) + 12,
      step = Math.abs(sn(t, 0.62)) * 10,
      v = fly(t, [[bor - 0.2, 900, G2(900) - 210, 1.22], [slip, 860, G2(860) - 220, 1.14], [run, 860 - walk * 0.3, G2(860) - 215, 1.2]], 0.7),
      k = gh / 1425,
      hand: P = [gx - (846 - 455) * k, gy - (1425 - 398) * k],
      a = slip - 0.05,
      [sx, sy, sp] = hop(t, a, a + 0.62, [gx + 90, gy - 330], [bx - r * 0.2, G2(bx) - r * 1.1], 230);
    return (
      <g>
        <Paint />
        <Storm v={{cx: 960 - walk * 0.3, cy: 570, z: 1.22}} />
        {weather}
        <Layer v={v}>
          {pines(v.cx, v.z, 0, 5)}
          <Slope x0={v.cx - 1100} x1={v.cx + 1100} g={G2} dark={1} />
          <ellipse cx={bx} cy={G2(bx) + 6} rx={r} ry={r * 0.13} fill="#1c1d48" opacity=".5" />
          <Ball t={t} x={bx} y={G2(bx) - r * 0.97} r={r} a={-walk * 0.8} dark={1} awake={1} lx={-0.9} ly={0.1} mad={0.4 + 0.4 * (n / 24)} />
          <g transform={`rotate(${sn(t, 1.24) * 2} ${gx} ${gy})`}>
            <Give t={t} x={gx} y={gy - step} gh={gh} flip mood="happy" lx={0.4}>
              <g transform="translate(846 398) rotate(-9)">
                <g transform="translate(0 144) scale(-1 1) translate(0 0)">
                  <Note t={t} x={0} y={0} s={1.56} tint={3} mood="worry" lx={0.9} hat="none" lh={[-122, -60]} rh={[96, -58]} legs={[[-27 + sn(t, 0.7) * 9, -4], [27 + sn(t, 0.7, 0.4) * 9, -4]]} shadow={false} />
                </g>
              </g>
            </Give>
          </g>
          {sp > 0 && <Placard x={sp < 1 ? sx : bx - r * 0.1} y={sp < 1 ? sy : G2(bx) - r * 1.62} s={0.62} a={sp < 1 ? sp * 380 : -14} c="#fff">
            PAY BACK
          </Placard>}
          {[0, 1].map((i) => {
            const q = (t * 0.8 + i * 0.5) % 1;
            return <Txt key={i} x={hand[0] + 170 - q * 80 + i * 20} y={gy - 640 - q * 90} s={50} c="#ffe27a" o={Math.sin(q * Math.PI)}>♪</Txt>;
          })}
        </Layer>
      </g>
    );
  }
  /* the chase, and then it comes for the viewer */
  const d = (t - run) * 900,
    big = pr(t, you, you + 0.95, ei),
    v = fly(t, [[run, 880, G2(880) - 260, 1.12], [run + 0.5, 900, G2(900) - 280, 1], [you, 860, G2(860) - 280, 1.04]], 1),
    vv = knock(v, t, run + 0.05, 20, 0.8),
    look = t < run + 0.32,
    gx = look ? 640 : mix(640, 470, pr(t, run + 0.32, you)),
    leap = Math.abs(sn(t, 0.52)),
    r = ballR(24, 105) * mix(1, 1.42, pr(t, run, you)),
    bx = mix(1330, 1060, pr(t, run, you)),
    [px, py] = proj(vv, bx, G2(bx) - r * 0.97),
    R = mix(r * vv.z, 3600, big);
  return (
    <g>
      <Paint />
      <Storm v={{cx: 900 - pr(t, run, you + 1, lin) * 120, cy: 570 + leap * 6, z: 1.24}} />
      {weather}
      <Layer v={vv}>
        {pines(vv.cx, vv.z, d * 0.8, 5)}
        <Slope x0={vv.cx - 1100} x1={vv.cx + 1100} g={G2} dark={1} />
        {[...Array(9)].map((_, i) => {
          const x = ((((i * 260 + d) % 2340) + 2340) % 2340) - 200;
          return <path key={i} d={`M${x} ${G2(x) + 60 + rnd(i) * 200}l${150 + rnd(i * 3) * 120} -34`} stroke="#eef1ff" strokeWidth={9} strokeLinecap="round" opacity=".8" />;
        })}
        {[...Array(10)].map((_, i) => {
          const q = (t * 2.4 + i / 10) % 1;
          return <circle key={i} cx={bx + 40 + q * 330 + rnd(i) * 80} cy={G2(bx) - Math.sin(q * Math.PI) * (90 + rnd(i * 3) * 170)} r={30 * (1 - q) + 6} fill="#e4e8ff" stroke="#6f79b4" strokeWidth={3} />;
        })}
        {big <= 0 && <Ball t={t} x={bx} y={G2(bx) - r * 0.97 - Math.abs(sn(t, 0.44)) * 22} r={r} a={-d * 0.35} dark={1} awake={1} lx={-0.8} ly={0.3} mad={0.8 + 0.2 * sn(t, 0.3)} />}
        <ellipse cx={gx} cy={G2(gx) + 14} rx={110 - (look ? 0 : leap * 40)} ry={13} fill="#1c1d48" opacity=".45" />
        {look ? (
          <Kid t={t} id="amazed" x={gx + sn(t, 0.09) * 4} y={G2(gx) + 14 - Math.sin(cl((t - run) / 0.3) * Math.PI) * 50} gh={660} mood="shock" lx={1} />
        ) : (
          <Kid t={t} id="run" x={gx} y={G2(gx) + 10 - leap * 46} gh={660} flip mood="shock" lx={sn(t, 1.1) > 0 ? -0.9 : 0.8} a={-8 + sn(t, 0.52) * 3} />
        )}
        {!look && <Note t={t} x={gx - 250 - pr(t, run + 0.3, you + 0.4) * 60} y={G2(gx - 260) + 18} s={0.95} tint={3} mood="shock" lx={0.9} go={1} pace={4.8} dir={-1} lean={-10} lh={[-112, -170 + sn(t, 0.24) * 20]} rh={[112, -170 - sn(t, 0.24) * 20]} />}
      </Layer>
      <Pop t={t} a={run + 0.02} b={run + 0.75} x={985} y={170} s={140} c="#ff9a80" r={-5}>
        uh-oh!
      </Pop>
      {big > 0 && <Ball t={t} x={mix(px, 960, big)} y={mix(py, 540 - 0.5 * 3600, big)} r={R} a={-d * 0.35} dark={1} awake={1} lx={-0.8 * (1 - big)} ly={0.3} mad={1} />}
    </g>
  );
};

/* 9  So your money is not asleep in the dark ... and it brings a friend. */
const S9: React.FC<T> = ({t}) => {
  const A = L(9),
    lift = wd(9, 'not') - 0.05,
    oven = wd(9, 'oven'),
    trac = wd(9, 'tractor'),
    shop = wd(9, 'shop'),
    home = wd(9, 'And') + 0.05,
    here = wd(9, 'home'),
    friend = wd(9, 'friend'),
    end = LE(9) + 1.75;
  const off = kf(t, [[oven - 0.62, 0], [oven - 0.14, 1], [trac - 0.5, 1], [trac - 0.06, 2], [shop - 0.5, 2], [shop - 0.06, 3], [home, 3], [home + 0.5, 4]], eio),
    speed = Math.abs(kf(t + 0.02, [[oven - 0.62, 0], [oven - 0.14, 1], [trac - 0.5, 1], [trac - 0.06, 2], [shop - 0.5, 2], [shop - 0.06, 3], [home, 3], [home + 0.5, 4]], eio) - off) * 12;
  const panel = (k: number, el: () => any) =>
    Math.abs(k - off) >= 1 ? null : (
      <g key={k} transform={`translate(${(k - off) * 1920} 0)`}>
        <clipPath id={'pan' + k}>
          <rect x={-1} width={1922} height={1080} />
        </clipPath>
        <g clipPath={`url(#pan${k})`}>{el()}</g>
      </g>
    );
  const vault = () => {
    const on = pr(t, lift + 0.1, lift + 0.45),
      v = cam(t, [[A - 0.5, 1180, 700, 1.3], [lift, 1240, 800, 1.8], [oven - 0.3, 1230, 780, 1.6]]),
      up = pr(t, lift + 0.1, lift + 0.42, back);
    return (
      <g>
        <Vault t={t} v={v} on={on} at={[1400, 60]} dim={0.62}>
          <Glow x={960} y={620} r={430} c="#6fc4e8" o={0.35 * (1 - on)} />
          <Bed t={t} x={BED[0]} y={BED[1]} s={1.2} who={false} lift={up} flat={0} >
            {up > 0.1 && (
              <g>
                {[[-20, -108], [70, -106]].map(([x, y], i) => <Loaf key={i} x={x} y={y} s={0.7} k={2} />)}
              </g>
            )}
          </Bed>
          {up > 0 && <Placard x={BED[0] - 40} y={BED[1] - 250 * up - 40} s={0.95 * up} a={-5 + sn(t, 1.4) * 3} stick={110}>
            AT WORK
          </Placard>}
          <Poof t={t} a={lift + 0.12} x={BED[0]} y={BED[1] - 110} r={130} n={9} c="#e6f1fb" />
        </Vault>
        <rect width={1920} height={1080} fill="#1a1740" opacity={1 - pr(t, A - 0.34, A + 0.12)} />
      </g>
    );
  };
  const bakery = () => {
    const a = oven - 0.05,
      v = cam(t, [[a - 0.5, 1020, 560, 1.12], [trac, 1000, 560, 1.22]], [[a, 14]]),
      sq = t > a ? Math.exp(-(t - a) * 5) * Math.cos((t - a) * 20) : 0;
    return (
      <g>
        <Place id="bakery" v={v} d={1} />
        <Motes t={t} n={30} c="#fff3d8" o={0.75} r={3.6} />
        <Layer v={v}>
          <Glow x={1040} y={760} r={620} c="#ff9a3c" o={0.5} />
          <Oven t={t} x={1040} y={1020} s={1} mood="happy2" lx={-0.5} open={0.4 + 0.6 * Math.abs(sn(t, 0.6))} squash={sq * 0.8} />
          <Note t={t} x={960} y={1020 - 580 * (1 - sq * 0.17) + 2} s={1.1} hat="helmet" mood="laugh" lh={[-112, -160]} rh={[112, -160]} up={Math.abs(sn(t, 0.6)) * 18} shadow={false} />
          <Steam t={t} x={1180} y={236} s={1} />
          <Adult t={t} x={520} y={1040} h={800} look={LOOKS.baker} mood="laugh" lx={0.8} rh={[340, -1180 + sn(t, 0.6) * 50]} lh={[-260, -1240 + sn(t, 0.6, 0.4) * 50]} seed={1} />
          {[...Array(8)].map((_, i) => {
            const q = ((t - a) * 1.0 + i / 8) % 1;
            return t < a ? null : <Loaf key={i} x={1040 + q * (280 + rnd(i) * 520)} y={790 - Math.sin(q * Math.PI) * 480 + q * 200} s={0.5 + q * 0.7} a={q * 420} k={i} />;
          })}
        </Layer>
      </g>
    );
  };
  const field = () => {
    const a = trac - 0.45,
      x = mix(560, 1060, pr(t, a, shop, lin)),
      v = cam(t, [[a, 900, 640, 1.2], [shop, 1040, 660, 1.32]]);
    return (
      <g>
        <Place id="garden" v={v} d={1} />
        <Motes t={t} n={36} c="#fff2b8" o={0.8} r={4} />
        <Layer v={v}>
          {[...Array(12)].map((_, i) => {
            const px = 120 + i * 150,
              g = pr(t, a + (px - 300) / 900, a + (px - 300) / 900 + 0.25, back);
            return px > x - 260 ? null : (
              <g key={i} transform={`translate(${px} 1046) scale(${Math.max(0, g)})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
                <path d="M0 0V-46" />
                <path d="M0 -24Q-36 -30 -40 -60Q-6 -56 0 -24ZM0 -34Q30 -38 36 -70Q4 -66 0 -34Z" fill="#7fc04e" />
              </g>
            );
          })}
          <Tractor
            t={t}
            x={x}
            y={1030}
            s={1.12}
            roll={x}
            driver={
              <g>
                <clipPath id="seat">
                  <rect x={-600} y={-1200} width={1200} height={1050} />
                </clipPath>
                <g clipPath="url(#seat)">
                  <Adult t={t} x={-130} y={170} h={760} look={LOOKS.farmer} mood="laugh" lx={0.8} rh={[270, -860]} lh={[-180, -760]} seed={9} />
                </g>
              </g>
            }
            rider={<Note t={t} x={150} y={-276} s={0.92} hat="helmet" mood="laugh" lx={0.8} lh={[-112, -160]} rh={[112, -160 + sn(t, 0.4) * 12]} up={Math.abs(sn(t, 0.5)) * 12} shadow={false} />}
          />
          {[...Array(6)].map((_, i) => {
            const q = (t * 2 + i / 6) % 1;
            return <circle key={i} cx={x - 240 - q * 170} cy={1030 - Math.sin(q * Math.PI) * 50} r={18 * (1 - q) + 4} fill="#8a5a38" opacity={0.8} />;
          })}
        </Layer>
      </g>
    );
  };
  const street = () => {
    const a = shop - 0.05,
      v = cam(t, [[a - 0.5, 640, 680, 1.4], [home + 0.4, 560, 690, 1.5]], [[a + 0.12, 8]]),
      p = popIn(t, a, 0.4);
    return (
      <g>
        <Place id="town" v={v} d={1} />
        <Motes t={t} n={24} c="#fff6d0" o={0.7} r={4} />
        <Layer v={v}>
          <Adult t={t} x={330} y={1000} h={640} look={LOOKS.tailor} mood="happy" lx={0.8} rh={[270, -1250 + sn(t, 0.5) * 40]} lh={[-230, -720]} seed={5} />
          <Adult t={t} x={900} y={1010} h={640} look={LOOKS.didi} flip mood="laugh" lx={0.8} rh={[250, -900 + sn(t, 0.7) * 30]} go={1 - pr(t, a, a + 0.5)} seed={2} />
          <g transform={`translate(600 ${1004 - Math.abs(sn(t, 0.7)) * 14 * p})`}>
            <Note t={t} x={0} y={0} s={1.15} hat="helmet" mood="laugh" lh={[-70, -186]} rh={[70, -186]} />
            <Placard x={0} y={-262} s={1.05 * Math.max(0.01, p)} a={sn(t, 0.9) * 3} c="#ee6a57" fg="#fff">
              OPEN
            </Placard>
          </g>
          <Confetti t={t} a={a + 0.1} x={600} y={640} n={36} v={700} life={1.4} />
        </Layer>
      </g>
    );
  };
  const dusk = () => {
    const walk = pr(t, home + 0.1, here + 0.1, (x) => 1 - (1 - x) * (1 - x) * 0.4 - (1 - x) * 0.6),
      nx = mix(-260, 830, walk),
      show = wd(9, 'brings') - 0.15,
      kid = pr(t, show, friend, eio),
      seen = t > here - 0.35,
      glad = t > friend + 0.05,
      bed = t > friend + 1.05,
      v = cam(t, [[home, 640, 700, 1.32], [here, 960, 690, 1.3], [show, 960, 720, 1.45], [friend - 0.1, 940, 700, 1.36], [friend + 0.3, 960, 640, 1.14], [LE(9) + 5, 960, 600, 1.1]], [[friend + 0.1, 8]]),
      gx = 1240;
    return (
      <g>
        <Place id="dusk" v={v} d={1}>
          {[[566, 1050, 170], [1360, 1050, 170], [1200, 610, 150], [645, 620, 260], [1380, 630, 200], [655, 310, 120]].map(([x, y, r], i) => (
            <Glow key={i} x={x} y={y} r={r + 12 * sn(t, 1.3, i * 0.21)} c="#ffd070" o={0.55} />
          ))}
        </Place>
        <Motes t={t} n={34} c="#ffe08a" o={0.9} r={4.4} vy={-22} />
        <Layer v={v}>
          <ellipse cx={gx + 6} cy={1062} rx={118} ry={13} fill="#2a1220" opacity=".45" />
          {glad ? (
            <Kid t={t} id="cheer" x={gx} y={1016 - Math.abs(sn(t - friend, 1.0)) * 64} gh={700} mood="laugh" />
          ) : (
            <Kid t={t} id="amazed" x={gx} y={1062 - (seen ? Math.max(0, Math.sin(cl((t - here + 0.35) / 0.35) * Math.PI)) * 34 : 0)} gh={700} mood={seen ? 'shock' : 'calm'} lx={-1} ly={seen ? 0.5 : 0} />
          )}
          {kid > 0 && <CoinKid t={t} x={nx + mix(-30, 172, kid)} y={1062} s={1.5} bib mood={glad ? 'joy' : 'calm'} look={0.9} ly={-0.5} go={kid < 1 ? 1 : 0} up={glad ? Math.abs(sn(t, 0.7)) * 30 : 0} seed={2} />}
          <Note t={t} x={nx} y={1056} s={1.28} hat={bed ? 'night' : 'helmet'} hatUp={bed ? 200 * (1 - pr(t, friend + 1.05, friend + 1.35, ei)) : 0} mood={bed ? 'calm' : t > here + 0.1 ? (glad ? 'laugh' : 'happy2') : 'worry'} shut={bed && t > friend + 1.5 ? 1 : 0} lx={0.9} go={walk < 1 ? 1 : 0} pace={1.7} lean={walk < 1 ? 8 : 0} bag={!bed} rh={kid >= 1 && !glad ? [112, -40] : walk < 1 ? undefined : [118, -60]} />
          {bed && t > friend + 1.5 && <Zzz t={t} x={nx + 60} y={820} s={0.9} />}
          <Poof t={t} a={show + 0.05} x={nx + 40} y={1050} r={110} n={9} c="#ffe9c8" />
        </Layer>
        <Confetti t={t} a={friend + 0.1} x={960} y={420} n={90} v={1600} life={3.2} />
      </g>
    );
  };
  return (
    <g>
      <Paint />
      {panel(0, vault)}
      {panel(1, bakery)}
      {panel(2, field)}
      {panel(3, street)}
      {panel(4, dusk)}
      {speed > 0.15 && <Streaks t={t} n={30} v={5200} c="#fff6d8" o={cl(speed) * 0.6} h={14} />}
      <Pop t={t} a={oven} b={trac - 0.35} x={1560} y={150} s={130} c={GOLD} r={-4}>
        an oven
      </Pop>
      <Pop t={t} a={trac} b={shop - 0.35} x={1500} y={170} s={130} c={GOLD} r={3}>
        a tractor
      </Pop>
      <Pop t={t} a={shop} b={home + 0.1} x={1010} y={140} s={130} c={GOLD} r={-3}>
        a shop
      </Pop>
      <Pop t={t} a={friend} b={end} x={620} y={150} s={120} c={GOLD} r={-2}>
        + interest
      </Pop>
      <Recap
        t={t}
        a={end}
        rows={[
          'A deposit is money you put in a bank.',
          'The bank lends most of it out. That is a loan.',
          'Interest is the extra paid for using money.',
          'Borrowers pay a higher rate than savers get.',
          'Interest on interest is called compounding.',
        ]}
      />
      {t > end + 0.3 && (
        <g transform={`translate(0 ${(1 - pr(t, end + 0.3, end + 0.8, back)) * 240})`}>
          <clipPath id="sill">
            <rect x={0} y={-200} width={1920} height={331} />
          </clipPath>
          <g clipPath="url(#sill)">
            <Note t={t} x={1440} y={136} s={0.54} hat="night" mood="calm" shut={1} shadow={false} legs={[[-40, 0], [40, 0]]} />
            <CoinKid t={t} x={1545} y={134} s={0.8} mood={sn(t, 5) > 0.2 ? 'joy' : 'calm'} look={-0.8} bib shadow={false} up={Math.abs(sn(t, 0.9)) * 10} seed={2} />
          </g>
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#1b4d63', 300, 700]},
  {C: S2, from: ['#ffd23a', 960, 540]},
  {C: S3, from: ['#ee6a57', 960, 560]},
  {C: S4, k: 'dis'},
  {C: S5, from: ['#ffd23a', 860, 460]},
  {C: S6, from: ['#0a1030', 960, 560]},
  {C: S7, from: ['#ffffff', 960, 300]},
  {C: S8, k: 'dis'},
  {C: S9, k: 'cut'},
];
