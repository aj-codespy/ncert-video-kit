// "Why Is Your Photo Torn Up Before It Is Sent?"  One scene per line of script.txt.
import React from 'react';
import {Pic, Clouds, Confetti, Cross, GOLD, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Rays, Recap, Shimmer, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Barricade, CHAT_PHOTO, phonePt, Actor, Boom, Bubble, CITY, CORAL, Car, Card, ChatScreen, C6, EAR, INK, LTag, Lorry, Map, NAVY, NUM, PLUM, Paint, Phone, Photo, Pin, R8, Router, SAFF, SKY, Scissors, Shaft, Specs, TeaTable, Tile, Trail, W, Wave, at, curve, lin, popIn,
} from './cast';

type T = {t: number};
const sm = (x: number) => x * x * (3 - 2 * x);

/* ---------- shared sets ---------- */
/** the sky over India with the true map floating in it; children are in map units */
const SKYMAP_M: [number, number, number] = [330, 20, 1.5];
const SkyMap: React.FC<{t: number; v: View; children?: any; front?: any}> = ({t, v, children, front}) => (
  <g>
    <Place id="skyline" v={v} d={0.25} />
    <Clouds t={t} y={200} n={5} c="#ffffff" o={0.35} v={10} s={1.4} />
    <Layer v={v} d={0.9}>
      <Map t={t} M={SKYMAP_M}>{children}</Map>
    </Layer>
    {front}
    <Layer v={v} d={1.5}>
      <Clouds t={t} y={1090} n={4} c="#ffffff" o={0.4} v={26} s={2.2} seed={4} />
    </Layer>
    <Motes t={t} n={24} c="#ffffff" o={0.5} r={3} />
  </g>
);
/** map units to screen */
const mxy = (p: [number, number]): [number, number] => [SKYMAP_M[0] + p[0] * SKYMAP_M[2], SKYMAP_M[1] + p[1] * SKYMAP_M[2]];

/** the suite in Mumbai with sun on the sea */
const Suite: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="suite" v={v} d={0.5}>
      <Shimmer t={t} y0={520} y1={700} x0={330} x1={1240} n={50} c="#ffffff" o={0.55} />
      <g transform={`translate(${620 + sn(t, 9) * 30} 560)`}>
        <path d="M0 0L18 -60L30 0Z" fill="#fff" opacity={0.9} />
      </g>
    </Place>
    <Shaft t={t} pts="420,0 900,0 1300,1080 520,1080" o={0.12} />
    {children}
    <Motes t={t} n={26} c="#fff2c0" o={0.55} r={3.4} />
  </g>
);
/** the terrace in Shimla */
const Terrace: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="terrace" v={v} d={0.5}>
      {/* flower boxes sway a touch */}
      {[[400, 640], [1090, 640], [1360, 760]].map(([x, y], i) => (
        <g key={i}>
          {[0, 1, 2, 3].map((j) => (
            <circle key={j} cx={x + (j - 1.5) * 34 + sn(t, 2.2, i + j * 0.2) * 3} cy={y - 10 - (j % 2) * 14} r={5} fill="#fff" opacity={0.6} />
          ))}
        </g>
      ))}
    </Place>
    <Clouds t={t} y={110} n={3} c="#ffffff" o={0.45} v={8} s={1.2} />
    {children}
    <Motes t={t} n={22} c="#fff7d8" o={0.6} r={3} vy={-6} />
  </g>
);

/* ---------- 0  Vir has just torn up a photo of his newborn son ... His grandmother is waiting. ---------- */
const VX0 = 1240,
  VY0 = 1050,
  VH0 = 940;
const S0: React.FC<T> = ({t}) => {
  const torn = wd(0, 'torn'),
    into = wd(0, 'Into'),
    thou = wd(0, 'thousand'),
    threw = wd(0, 'threw'),
    sky = wd(0, 'sky'),
    purp = wd(0, 'purpose'),
    why = wd(0, 'Why'),
    gran = wd(0, 'grandmother');
  const [hx, hy] = at('vir_send', VX0, VY0, VH0, 70, 410);
  const inSky = t > sky - 0.15 && t < purp - 0.1;
  const v = inSky
    ? fly(t, [[sky - 0.15, 960, 760, 1.3], [purp, 960, 520, 1.05]])
    : t < threw
      ? fly(t, [[0, hx + 60, hy - 120, 1.6], [torn, hx + 40, hy - 130, 1.62], [into, 960, 380, 1.25], [threw, 1000, 470, 1.15]])
      : fly(t, [[threw, 1100, 520, 1.12], [sky, 1120, 330, 1.18], [purp - 0.1, 1200, 420, 1.35], [LE(0) + 0.6, 1180, 470, 1.18]]);
  // the photo on the phone, then its pieces lifting off the screen into a grid that hangs in the air
  const PWID = 120,
    PA = -4,
    lift = pr(t, torn + 0.1, into + 0.3, eo),
    cols = t < thou ? 6 : 12,
    rows = t < thou ? 8 : 16,
    spread = pr(t, thou, thou + 0.6, eo);
  const throwP = pr(t, threw + 0.1, threw + 1.2, ei);
  const pose = t < threw ? 'vir_send' : 'vir_throw';
  const tiles = [];
  if (t > torn && !inSky) {
    const GW = 460 * (1 + spread * 0.12),
      gx = 800,
      gy = 330;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c,
          s0 = (CHAT_PHOTO.w / cols) * (PWID / 640) * 0.9667;
        const [x0, y0] = phonePt(hx + 2, hy + 4, PWID, PA, CHAT_PHOTO.u + ((c + 0.5) * CHAT_PHOTO.w) / cols, CHAT_PHOTO.v + ((r + 0.5) * CHAT_PHOTO.w * (4 / 3)) / rows);
        const s1 = (GW / cols) * (1 - 0.12 * spread),
          x1 = gx + (c + 0.5 - cols / 2) * (GW / cols) + sn(t, 3, i * 0.13) * 4 * spread,
          y1 = gy + (r + 0.5 - rows / 2) * (GW / cols) + sn(t, 2.6, i * 0.17) * 4 * spread;
        const an = rnd(i) * Math.PI - Math.PI,
          sp = 900 + rnd(i * 3) * 900;
        const x2 = x1 + Math.cos(an) * sp * throwP * 0.7 + 300 * throwP,
          y2 = y1 - (300 + rnd(i * 5) * 900) * throwP;
        const li = pr(t, torn + 0.1 + rnd(i * 11) * 0.5, into + 0.3 + rnd(i * 11) * 0.5, eo);
        tiles.push(
          <Tile key={i} x={mix(mix(x0, x1, li), x2, throwP)} y={mix(mix(y0, y1, li), y2, throwP)} s={mix(s0, s1, li)} c={c} r={r} cols={cols} rows={rows} a={(rnd(i * 7) - 0.5) * (10 * li + 160 * throwP)} edge={0.4 + 0.6 * li} />,
        );
      }
  }
  void lift;
  // the pieces flying over Mumbai into the sky
  const flock = [];
  if (t > sky - 0.4) {
    for (let i = 0; i < 160; i++) {
      const c = i % 12,
        r = Math.floor(i / 12) % 16,
        d = t - (sky - 0.4) - rnd(i) * 0.5;
      if (d < 0) continue;
      const k = d * (0.55 + rnd(i * 2) * 0.5);
      const x = inSky ? 960 + (rnd(i * 3) - 0.5) * 900 + k * 700 + sn(t, 2 + rnd(i), i * 0.1) * 30 : 0,
        y = 1200 - k * 900 - rnd(i * 5) * 200;
      if (inSky) flock.push(<Tile key={i} x={x} y={y} s={34 + rnd(i * 9) * 30 - k * 6} c={c} r={r} cols={12} rows={16} a={d * 200 * (rnd(i * 4) - 0.5)} edge={0.7} />);
    }
  }
  // after "purpose": the stream leaves for the north (top right)
  const stream = [];
  if (t > purp - 0.1) {
    for (let i = 0; i < 70; i++) {
      const u = ((t - purp) * 0.35 + rnd(i)) % 1;
      const x = mix(1560, 2200, u) + (rnd(i * 3) - 0.5) * 260,
        y = mix(160, -160, u) + (rnd(i * 5) - 0.5) * 200;
      stream.push(<Tile key={i} x={x} y={y} s={30 + rnd(i * 2) * 22} c={i % 12} r={(i * 5) % 16} cols={12} rows={16} a={t * 90 * (rnd(i) - 0.5)} edge={0.7} />);
    }
  }
  return (
    <g>
      <Paint />
      {!inSky ? (
        <Suite t={t} v={v}>
          <Layer v={v}>
            <Confetti t={t} a={threw + 0.1} x={1560} y={150} n={40} v={1100} g={300} life={2.4} seed={3} />
            <Confetti t={t} a={threw + 0.1} x={920} y={150} n={40} v={1100} g={300} life={2.4} seed={7} />
            <Actor t={t} id={pose} x={VX0} y={VY0} gh={VH0} mood={t > purp ? 'happy' : t > torn ? 'happy2' : 'calm'} lx={pose === 'vir_send' ? -0.8 : 0} ly={t < threw ? 0.3 : -0.6} />
            {t < threw && (
              <Phone id="p0" x={hx + 2} y={hy + 4} w={PWID} a={PA}>
                <ChatScreen t={t} photo={t < torn + 0.2 ? 1 : 0} name="Dadi" />
                {t > torn && t < torn + 0.5 && <rect width={600} height={1200} fill="#fff" opacity={1 - pr(t, torn, torn + 0.5)} />}
              </Phone>
            )}
            {/* the rip */}
            {t > torn - 0.05 && t < torn + 0.5 && (
              <g opacity={1 - pr(t, torn + 0.2, torn + 0.5)}>
                <Glow x={hx} y={hy - 110} r={260 * pr(t, torn - 0.05, torn + 0.2, eo)} c="#fff6d0" o={0.9} />
                <path d={`M${hx - 70} ${hy - 230}l40 30l-26 34l44 26l-26 40l40 28l-22 42l36 34`} stroke="#fff" strokeWidth={16} fill="none" strokeLinejoin="round" strokeLinecap="round" />
                <path d={`M${hx - 70} ${hy - 230}l40 30l-26 34l44 26l-26 40l40 28l-22 42l36 34`} stroke={CORAL} strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
              </g>
            )}
            {tiles}
            {stream}
          </Layer>
          <Pop t={t} a={thou} b={threw - 0.1} x={560} y={975} s={96} c={GOLD}>
            2,000 pieces
          </Pop>
          <Pop t={t} a={why} b={LE(0) + 0.6} x={560} y={300} s={210} c={CORAL} r={-8}>
            ?
          </Pop>
        </Suite>
      ) : (
        <g>
          <Place id="skyline" v={v} d={0.6} />
          <Clouds t={t} y={300} n={4} c="#ffffff" o={0.4} v={30} s={1.6} />
          {flock}
          <Motes t={t} n={30} c="#ffffff" o={0.5} r={3} />
        </g>
      )}
      <Card t={t} a={gran} b={LE(0) + 0.6} x={1500} y={170} s={50} r={3}>
        Shimla, this way!
      </Card>
    </g>
  );
};

/* ---------- 1  Dadi lives in Shimla ... She cannot find her glasses. ---------- */
const DWX = 760,
  DWY = 1010,
  DWH = 860;
const S1: React.FC<T> = ({t}) => {
  const shim = wd(1, 'Shimla'),
    four = wd(1, 'fourteen'),
    she = wd(1, 'She'),
    wish = wd(1, 'wish'),
    bef = wd(1, 'before'),
    forty = wd(1, 'Forty'),
    dadi2 = wd(1, 'Dadi', 2),
    head = wd(1, 'head'),
    cannot = wd(1, 'cannot'),
    glas = wd(1, 'glasses');
  const shotMap = t < she || (t >= forty && t < dadi2);
  const mum = mxy(CITY.Mumbai),
    shi = mxy(CITY.Shimla);
  const vMap =
    t < she
      ? fly(t, [[L(1) - 0.4, mum[0] + 60, mum[1] - 40, 1.6], [shim, mum[0] + 40, mum[1] - 120, 1.45], [four + 0.4, (mum[0] + shi[0]) / 2 + 60, (mum[1] + shi[1]) / 2, 1.3], [she, (mum[0] + shi[0]) / 2 + 80, (mum[1] + shi[1]) / 2 - 20, 1.34]])
      : fly(t, [[forty, 960, 560, 1.18], [dadi2, 960, 560, 1.04]]);
  const route = curve([CITY.Mumbai, [262, 300], CITY.Shimla]);
  // the forty relatives, dotted around India
  const RELS = Object.values(CITY);
  const vT =
    t < forty
      ? fly(t, [[she - 0.3, 800, 600, 1.05], [wish, 860, 560, 1.18], [forty, 940, 500, 1.34]])
      : fly(t, [[dadi2 - 0.3, 760, 560, 1.1], [cannot, 700, 520, 1.22], [glas, 660, 460, 1.42], [LE(1) + 0.6, 650, 450, 1.46]]);
  const [px, py] = at('dadi_wait', DWX, DWY, DWH, 690, 336);
  const pat = (t - dadi2) * 4.2,
    patY = Math.abs(Math.sin(pat * Math.PI)) * 14;
  return (
    <g>
      <Paint />
      {shotMap ? (
        <SkyMap
          t={t}
          v={vMap}
          front={
            <Layer v={vMap}>
              {t < she &&
                [...Array(26)].map((_, i) => {
                  const u = cl((t - L(1) + 0.4) * 0.28 + rnd(i) * 0.5 - 0.25);
                  if (u <= 0 || u >= 1) return null;
                  const [x, y] = route.at(u);
                  const [sx, sy] = mxy([x, y]);
                  return <Tile key={i} x={sx + (rnd(i * 3) - 0.5) * 40} y={sy + (rnd(i * 5) - 0.5) * 40} s={18 + rnd(i) * 10} c={i % 12} r={(i * 7) % 16} cols={12} rows={16} a={t * 80 * (rnd(i) - 0.5)} edge={0.7} />;
                })}
            </Layer>
          }
        >
          {t < she && (
            <>
              <Trail d={route.d} total={route.total} p={pr(t, four - 0.3, four + 1.2)} c={CORAL} w={4} />
              <Pin p={CITY.Mumbai} k={SKYMAP_M[2] * vMap.z} name="Mumbai" pop={popIn(t, L(1))} c={SKY} side={-1} />
              <Pin p={CITY.Shimla} k={SKYMAP_M[2] * vMap.z} name="Shimla" pop={popIn(t, shim)} c={CORAL} side={-1} />
            </>
          )}
          {t >= forty &&
            RELS.slice(0, 40).map((p, i) => {
              const a = forty + 0.05 + rnd(i * 3) * 0.9,
                q = popIn(t, a);
              if (q <= 0) return null;
              const k = SKYMAP_M[2] * vMap.z;
              return (
                <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${(q * 1.15) / k})`}>
                  <Glow x={0} y={-30} r={60} c="#fff3a0" o={0.8} />
                  <rect x={-15} y={-58} width={30} height={52} rx={6} fill="url(#gPlum)" stroke={INK} strokeWidth={3} />
                  <rect x={-11} y={-52} width={22} height={38} rx={3} fill="#fff6d8" />
                  {[0, 1, 2].map((j) => (
                    <circle key={j} cx={-6 + j * 6} cy={-33} r={2.2} fill={PLUM} opacity={0.4 + 0.6 * Math.abs(sn(t, 1, j * 0.2 + i * 0.1))} />
                  ))}
                </g>
              );
            })}
        </SkyMap>
      ) : (
        <Terrace t={t} v={vT}>
          <Layer v={vT}>
            {t < forty ? (
              <>
                <TeaTable t={t} x={330} y={800} s={0.9} />
                <Actor t={t} id="dadi_wait" x={DWX} y={DWY} gh={DWH} mood={t > bef ? 'happy2' : 'calm'} lx={0.8} ly={0.2} specs={1} seed={0.2} />
                <Phone id="p1" x={px} y={py} w={92} a={-8}>
                  <ChatScreen t={t} name="Vir" dots />
                </Phone>
                {/* a thought: first! */}
                {t > wish && (
                  <Bubble x={DWX + 470} y={250} w={300} h={210} tail={[-150, 90]} s={popIn(t, wish) * (1 + [wd(1, 'baby'), wd(1, 'family')].reduce((n, w) => n + (t > w ? Math.exp(-(t - w) * 4) * Math.sin((t - w) * 18) * 0.1 : 0), 0))}>
                    <circle cx={-60} cy={0} r={62} fill="url(#gSaff)" stroke={INK} strokeWidth={5} />
                    <path d="M-84 50L-100 110L-60 90L-20 110L-36 50Z" fill={CORAL} stroke={INK} strokeWidth={4} />
                    <W x={-60} y={22} s={60} c="#fff">
                      1st
                    </W>
                    <g transform="translate(30 -60)">
                      <Photo x={0} y={0} w={92} />
                    </g>
                  </Bubble>
                )}
              </>
            ) : (
              <>
                <TeaTable t={t} x={560} y={676} s={1.3} part="back" />
                <Actor t={t} id="dadi_pat" x={560} y={1060 - patY * 0.4} gh={860} mood={t > cannot ? 'worry' : 'calm'} ly={0.7} lx={sn(t, 0.9) * 0.9} specs={1} seed={0.7} shadow={0} />
                <TeaTable t={t} x={560} y={676} s={1.3} part="front" phone={<g transform="translate(-150 24) rotate(-8) scale(1 .4)"><rect x={-40} y={-80} width={80} height={150} rx={14} fill="url(#gRose)" stroke={INK} strokeWidth={4} /><rect x={-32} y={-70} width={64} height={128} rx={8} fill="#fff6e4" /></g>} />
                {t > cannot &&
                  [0, 1, 2].map((i) => (
                    <W key={i} x={380 + i * 170} y={260 - i * 40 + sn(t, 1.2, i * 0.3) * 10} s={90 * popIn(t, cannot + i * 0.25)} c={[CORAL, SAFF, SKY][i]} edge="#fff">
                      ?
                    </W>
                  ))}
                {t > glas && (
                  <g>
                    {(() => {
                      const [gx, gy] = at('dadi_pat', 560, 1060, 860, 402, 44);
                      return <Sparks t={t} n={4} x={gx - 60} y={gy - 50} w={120} h={60} r={18} c="#fff6c0" />;
                    })()}
                  </g>
                )}
              </>
            )}
          </Layer>
          {t > head - 0.1 && t < LE(1) + 0.6 && (
            <Card t={t} a={head} b={cannot + 0.2} x={1240} y={300} s={56} c={GOLD} r={-3}>
              head start!
            </Card>
          )}
        </Terrace>
      )}
      {t < she && (
        <Card t={t} a={four} b={she - 0.05} x={1240} y={500} s={50} r={2}>
          about 1,400 km
        </Card>
      )}
      {shotMap && t >= forty && (
        <Pop t={t} a={forty + 0.2} b={dadi2} x={1500} y={200} s={110} c={GOLD}>
          40 relatives
        </Pop>
      )}
    </g>
  );
};

/* ---------- 2  So why tear it up at all? ... That is circuit switching. ---------- */
const S2: React.FC<T> = ({t}) => {
  const tear = wd(2, 'tear'),
    old = wd(2, 'old'),
    whole = wd(2, 'whole'),
    booked = wd(2, 'booked'),
    end1 = wd(2, 'end'),
    long = wd(2, 'long'),
    circ = wd(2, 'circuit');
  const close = t > booked - 0.2 && t < end1;
  const v = close
    ? fly(t, [[booked - 0.2, 230, 700, 1.9], [end1, 260, 690, 2.0]])
    : t < booked
      ? fly(t, [[L(2) - 0.4, 520, 620, 1.35], [old, 760, 560, 1.2], [booked - 0.2, 900, 560, 1.12]])
      : fly(t, [[end1, 960, 520, 1.0], [long, 980, 500, 1.05], [LE(2) + 0.6, 960, 470, 1.12]]);
  // the long cord from a jack on the left board to one on the right board
  const A: [number, number] = [190, 712],
    B: [number, number] = [1745, 700];
  const plug = pr(t, booked - 0.1, booked + 0.35, back);
  const lit = pr(t, booked + 0.3, end1 + 0.6);
  const cordPath = `M${A[0]} ${A[1]}Q960 ${170} ${B[0]} ${B[1]}`;
  const ring = t > long ? Math.floor((t - long) * 1.6) : 0;
  return (
    <g>
      <Paint />
      <Place id="exchange" v={v} d={close ? 0.95 : 0.7}>
        <Shaft t={t} pts="0,0 260,0 760,1080 200,1080" o={0.16} />
        <Shaft t={t} pts="560,160 720,160 980,1080 560,1080" o={0.12} />
        {/* the photo travels whole along an old line before the booking */}
        {t < booked && (
          <g>
            <path d="M120 760Q960 420 1820 760" stroke={INK} strokeWidth={14} fill="none" opacity={0.8} />
            <path d="M120 760Q960 420 1820 760" stroke="#e0a030" strokeWidth={8} fill="none" />
            {(() => {
              const u = pr(t, old, whole + 0.6, lin),
                x = mix(120, 1820, u),
                y = 760 - 4 * u * (1 - u) * 340 * 1;
              return (
                <g transform={`translate(${x} ${y - 100}) rotate(${(u - 0.5) * -40}) scale(1.5)`}>
                  <rect x={-58} y={-74} width={116} height={148} fill="#fff" stroke={INK} strokeWidth={4} />
                  <Photo x={-50} y={-66} w={100} />
                  <path d="M0 74V70" stroke={INK} strokeWidth={4} />
                </g>
              );
            })()}
          </g>
        )}
        {t > booked - 0.2 && (
          <g>
            <path d={cordPath} stroke={INK} strokeWidth={14} fill="none" opacity={0.9} strokeDasharray={`${2600 * plug} 9999`} />
            <path d={cordPath} stroke={lit > 0 ? '#ffd23a' : '#c9824a'} strokeWidth={8} fill="none" strokeDasharray={`${2600 * plug} 9999`} />
            {lit > 0 && <path d={cordPath} stroke="#fff6b0" strokeWidth={30} fill="none" opacity={0.35 * lit * (0.8 + 0.2 * sn(t, 0.5))} strokeDasharray={`${2600 * lit} 9999`} />}
            {[A, B].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <rect x={-12} y={-30} width={24} height={40} rx={6} fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
                <circle cy={-46} r={12} fill={lit > 0.2 ? '#ffec6a' : '#7a5a40'} stroke={INK} strokeWidth={3} />
                {lit > 0.2 && <Glow x={0} y={-46} r={60} c="#fff3a0" o={0.9} />}
              </g>
            ))}
            {/* talk travels along the line, both ways, while the line is held */}
            {t > end1 &&
              [0, 1, 2, 3, 4, 5].map((i) => {
                const u = ((t - end1) * 0.35 + i / 6) % 1,
                  q = i % 2 ? 1 - u : u,
                  x = (1 - q) * (1 - q) * A[0] + 2 * q * (1 - q) * 960 + q * q * B[0],
                  y = (1 - q) * (1 - q) * A[1] + 2 * q * (1 - q) * 170 + q * q * B[1];
                return <circle key={i} cx={x} cy={y} r={10} fill="#fff" stroke="#f39a1e" strokeWidth={4} />;
              })}
          </g>
        )}
      </Place>
      {/* the clock that keeps running while the line is booked */}
      {t > long - 0.2 && (
        <g transform={`translate(1600 250) scale(${popIn(t, long - 0.2)})`}>
          <circle r={92} fill={CREAM_} stroke={NAVY} strokeWidth={8} />
          {[...Array(12)].map((_, i) => (
            <rect key={i} x={-3} y={-82} width={6} height={14} fill={NAVY} transform={`rotate(${i * 30})`} />
          ))}
          <path d={`M0 0L0 -64`} stroke={CORAL} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(t - long) * 220})`} />
          <path d={`M0 0L0 -44`} stroke={NAVY} strokeWidth={10} strokeLinecap="round" transform={`rotate(${(t - long) * 18})`} />
          <circle r={10} fill={NAVY} />
          <W x={0} y={150} s={44} c={NAVY} edge="#fff">
            {`${ring + 1} min`}
          </W>
        </g>
      )}
      {close && (
        <Card t={t} a={booked + 0.2} b={end1} x={700} y={260} s={60} c={GOLD}>
          booked
        </Card>
      )}
      <Pop t={t} a={tear} b={old - 0.1} x={960} y={190} s={84} c="#ffffff">
        why tear it?
      </Pop>
      <Pop t={t} a={circ} x={960} y={930} s={100} c={GOLD}>
        circuit switching
      </Pop>
    </g>
  );
};
const CREAM_ = '#fff6e4';

/* ---------- the highway: positions along its two carriageways ---------- */
const NEAR = curve([[-120, 470], [60, 520], [300, 590], [600, 650], [900, 705], [1200, 760], [1500, 810], [1900, 875], [2100, 905]]);
const FAR = curve([[-60, 410], [200, 470], [500, 530], [900, 585], [1300, 635], [1900, 700], [2100, 720]]);
const roadScale = (x: number) => (0.42 + cl(x / 1900, -0.1, 1.1) * 0.5) * 1.2;
const Highway: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="highway" v={v} d={1}>
      <Glow x={1435} y={60} r={260} c="#fff8d8" o={0.6 + 0.1 * sn(t, 3)} />
      {children}
    </Place>
    <Motes t={t} n={20} c="#fff8d0" o={0.5} r={3} />
  </g>
);
const onRoad = (road: typeof NEAR, u: number, lift = 0): [number, number, number, number] => {
  const [x, y, a] = road.at(u);
  return [x, y - lift, a, roadScale(x)];
};
/** a road sign on a post */
const Sign: React.FC<{x: number; y: number; s: number; text: string; c?: string}> = ({x, y, s, text, c = '#2f8a4a'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-6} y={-150} width={12} height={150} fill="url(#gSteel)" stroke={INK} strokeWidth={3} />
    <rect x={-110} y={-230} width={220} height={90} rx={12} fill={c} stroke="#fff" strokeWidth={6} />
    <rect x={-110} y={-230} width={220} height={90} rx={12} fill="none" stroke={INK} strokeWidth={3} />
    <W x={0} y={-170} s={44} c="#fff" w={800}>
      {text}
    </W>
  </g>
);

/* ---------- 3  It is like closing the highway ... Now do that for forty relatives. ---------- */
const S3: React.FC<T> = ({t}) => {
  const closing = wd(3, 'closing'),
    one = wd(3, 'one'),
    nobody = wd(3, 'Nobody'),
    not1 = wd(3, 'Not'),
    nothing = wd(3, 'nothing'),
    not2 = wd(3, 'Not', 2),
    dadi = wd(3, 'Dadi'),
    now = wd(3, 'Now'),
    forty = wd(3, 'forty');
  const uCar = kf(t, [[closing + 0.4, 0.36], [nobody, 0.52], [not1 + 0.3, 0.6], [now + 1.2, 0.62], [LE(3) + 2, 0.85]], eio);
  const [cx, cy, ca, cs] = onRoad(NEAR, uCar);
  const v0 =
    t < nobody
      ? fly(t, [[L(3) - 0.4, 760, 560, 1.22], [one, 900, 620, 1.32], [nobody, 900, 640, 1.34]])
      : t < not1
        ? fly(t, [[nobody, 430, 540, 1.5], [not1, 400, 540, 1.55]])
        : fly(t, [[not1, cx, cy - 60, 1.4], [not2, cx + 20, cy - 70, 1.6], [now, cx, cy - 60, 1.5], [now + 0.7, 960, 540, 1]], 1 - pr(t, now, now + 0.7));
  const pull = pr(t, now, forty + 0.4, eio);
  const shut = pr(t, closing, closing + 0.6, back);
  const idle = t > not1 + 0.3 && t < now + 1.2;
  const main = (
    <Highway t={t} v={v0}>
      {/* barriers at the start of both carriageways, and a queue that cannot get on */}
      <Barricade x={560} y={650} s={0.5} p={shut} />
      <Barricade x={500} y={545} s={0.42} p={shut} />
      {[0, 1, 2, 3, 4].map((i) => {
        const [x, y, a, s] = onRoad(NEAR, 0.27 - i * 0.05);
        return <Car key={i} t={t} x={x} y={y} s={s * 0.95} c={['url(#gSky)', 'url(#gSaff)', 'url(#gPlum)', '#ffffff', 'url(#gSky)'][i]} go={0} seed={i + 2} honk={t > nobody && t < not1 + 0.5 ? Math.abs(sn(t, 0.5, i * 0.2)) : 0} />;
      })}
      {[0, 1, 2].map((i) => {
        const [x, y, a, s] = onRoad(FAR, 0.2 - i * 0.06);
        return <Car key={'f' + i} t={t} x={x} y={y} s={s * 0.85} c={['url(#gSaff)', '#ffffff', 'url(#gCoral)'][i]} go={0} seed={i + 9} />;
      })}
      <Sign x={1690} y={740} s={0.7} text="SHIMLA" />
      <Sign x={250} y={520} s={0.5} text="MUMBAI" c="#2f6aa8" />
      {/* the one car */}
      <g transform={`rotate(${ca * 0.8} ${cx} ${cy})`}>
        <Car t={t} x={cx} y={cy} s={cs} photo go={idle ? 0 : 1} seed={1} />
      </g>
      {idle &&
        [0, 1, 2].map((i) => {
          const q = ((t - not1) * 0.8 + i / 3) % 1;
          return <circle key={i} cx={cx - 70 * cs - q * 60} cy={cy - 30 * cs - q * 30} r={(8 + q * 16) * cs * 1.4} fill="#fff" opacity={0.7 * (1 - q)} />;
        })}
      {t > not1 + 0.2 && t < now + 0.3 && (
        <Bubble x={cx + 150 * cs} y={cy - 230 * cs} w={180} h={100} tail={[-70, 50]} s={popIn(t, not1 + 0.2) * cs * 1.5}>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-40 + i * 40} cy={0} r={11} fill={INK} opacity={0.3 + 0.7 * ((Math.floor(t * 3) % 3) >= i ? 1 : 0)} />
          ))}
        </Bubble>
      )}
    </Highway>
  );
  if (pull <= 0)
    return (
      <g>
        <Paint />
        {main}
        <Card t={t} a={nobody + 0.2} b={not1} x={700} y={240} s={54} c="#ffffff">
          closed for one car
        </Card>
        {/* while Dadi looks for her glasses */}
        {t > dadi - 0.3 && (
          <g transform={`translate(1560 330) scale(${popIn(t, dadi - 0.3)})`}>
            <clipPath id="in3">
              <circle r={190} />
            </clipPath>
            <circle r={204} fill="#fff" stroke={INK} strokeWidth={5} />
            <g clipPath="url(#in3)">
              <rect x={-200} y={-200} width={400} height={400} fill="#cfe9f7" />
              <g transform="translate(-960 -540) scale(1)">
                <Place id="terrace" v={{cx: 960, cy: 600, z: 1.1}} d={1} />
              </g>
              <Actor t={t} id="dadi_pat" x={0} y={470 + Math.abs(Math.sin((t - dadi) * 4.2 * Math.PI)) * -6} gh={620} mood="worry" ly={0.7} lx={sn(t, 0.8)} specs={1} />
            </g>
          </g>
        )}
      </g>
    );
  // forty closed highways
  const k = mix(1, 1 / 6.4, pull);
  return (
    <g>
      <Paint />
      <rect width={1920} height={1080} fill="#cfeaf6" />
      <clipPath id="hw40">
        <rect width={1920} height={1080} />
      </clipPath>
      <g transform={`translate(960 540) scale(${k}) translate(-960 -540)`}>
        {[...Array(40)].map((_, i) => {
          const c = (i % 8) - 3,
            r = Math.floor(i / 8) - 2,
            ox = c * 1980,
            oy = r * 1120;
          if (i === 19) return <g key={i} clipPath="url(#hw40)">{main}</g>;
          return (
            <g key={i} transform={`translate(${ox} ${oy})`} clipPath="url(#hw40)">
              <Place id="highway" v={{cx: 960, cy: 540, z: 1}} d={1} />
              <Barricade x={560} y={650} s={0.5} p={1} />
              <Barricade x={500} y={545} s={0.42} p={1} />
              {(() => {
                const [x, y, a, s] = onRoad(NEAR, 0.3 + rnd(i) * 0.4);
                return <Car t={t} x={x} y={y} s={s * 1.2} photo go={0.3} seed={i} c={['url(#gCoral)', 'url(#gSky)', 'url(#gSaff)', 'url(#gPlum)'][i % 4]} />;
              })()}
            </g>
          );
        })}
      </g>
      <Pop t={t} a={forty} x={960} y={540} s={190} c={GOLD}>
        × 40
      </Pop>
    </g>
  );
};

/* ---------- 4  Fine. Share the road ... and starts again. ---------- */
const S4: React.FC<T> = ({t}) => {
  const share = wd(4, 'Share'),
    enorm = wd(4, 'enormous'),
    blocks = wd(4, 'blocks'),
    bridge = wd(4, 'bridge'),
    down = wd(4, 'down'),
    turns = wd(4, 'turns'),
    starts = wd(4, 'starts');
  const open = 1 - pr(t, share - 0.2, share + 0.5, eio);
  const uL = kf(t, [[enorm - 1.2, 0.0], [enorm + 0.6, 0.22], [down - 0.1, 0.62], [down + 0.3, 0.64], [turns + 0.9, 0.64], [LE(4) + 1.5, 0.3]], eio);
  const [lx, ly, la, ls] = onRoad(NEAR, uL);
  const flipP = pr(t, turns - 0.1, turns + 1.0, eio),
    sx = Math.cos(flipP * Math.PI);
  const v =
    t < blocks
      ? fly(t, [[L(4) - 0.4, 980, 560, 1.1], [enorm - 0.6, 700, 600, 1.12], [enorm + 0.4, 600, 600, 1.15], [blocks, lx + 100, ly - 160, 1.2]])
      : t < bridge
        ? fly(t, [[blocks, lx + 100, ly - 160, 1.3], [bridge, lx + 200, ly - 160, 1.25]])
        : fly(t, [[bridge, 1320, 700, 1.02], [down + 0.6, 1340, 710, 1.08], [turns + 1, 1200, 680, 1.04], [LE(4) + 0.6, 1000, 640, 1.0]]);
  const gapP = pr(t, down - 0.1, down + 0.4, ei);
  return (
    <g>
      <Paint />
      <Highway t={t} v={knock(v, t, down, 14)}>
        {open > 0.02 && <Barricade x={560 - (1 - open) * 140} y={650 + (1 - open) * 60} s={0.5} p={1} />}
        {open > 0.02 && <Barricade x={500 - (1 - open) * 140} y={545 - (1 - open) * 40} s={0.42} p={1} />}
        {/* the far carriageway flows freely once the road is shared */}
        {[...Array(5)].map((_, i) => {
          const u = ((t - share) * 0.06 + i / 5) % 1;
          if (t < share) return null;
          const [x, y, a, s] = onRoad(FAR, u);
          return (
            <g key={i} transform={`rotate(${a * 0.8} ${x} ${y})`}>
              <Car t={t} x={x} y={y} s={s * 0.85} c={['url(#gSaff)', '#ffffff', 'url(#gSky)', 'url(#gCoral)', 'url(#gPlum)'][i]} seed={i + 20} />
            </g>
          );
        })}
        {/* the hole in the bridge */}
        {gapP > 0 && (
          <g>
            <defs>
              <linearGradient id="gHole" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#24401f" />
                <stop offset=".5" stopColor="#4f7f3c" />
                <stop offset="1" stopColor="#8cc46a" />
              </linearGradient>
            </defs>
            <path d={`M1590 ${770 - 10 * gapP}L1625 800L1606 830L1650 848L1630 885L1668 ${905 + 30 * gapP}L1735 ${925 + 30 * gapP}L1712 880L1748 858L1722 822L1752 790L1700 ${775 - 10 * gapP}Z`} fill="url(#gHole)" stroke={INK} strokeWidth={5} transform={`translate(1670 850) scale(${0.3 + 0.7 * gapP}) translate(-1670 -850)`} />
            <path d="M1590 770L1625 800L1606 830L1650 848L1630 885L1668 905" stroke="#9aa2a8" strokeWidth={14} fill="none" strokeLinejoin="round" opacity={gapP} />
            <path d="M1590 770L1625 800L1606 830L1650 848L1630 885L1668 905" stroke={INK} strokeWidth={3} fill="none" strokeLinejoin="round" opacity={gapP} transform="translate(-8 0)" />
            <g stroke={INK} strokeWidth={3} fill="none" opacity={gapP}>
              <path d="M1600 800l-50 -14l-30 10M1640 870l-60 20l-40 -6M1740 830l50 -20l30 6M1720 900l60 14" />
            </g>
            <g transform={`translate(1670 ${840 + gapP * 300}) rotate(${gapP * 50})`} opacity={1 - pr(t, down + 0.3, down + 0.8)}>
              <path d="M-70 -24L60 -36L80 12L-60 30Z" fill="#9aa2a8" stroke={INK} strokeWidth={4} />
            </g>
            <Poof t={t} a={down} x={1650} y={840} r={140} n={9} c="#f4ead8" />
            {[0, 1].map((i) => (
              <g key={i} transform={`translate(${1530 + i * 260} ${790 + i * 70}) scale(1.6)`}>
                <path d="M-18 0L0 -50L18 0Z" fill="#ff7a2a" stroke={INK} strokeWidth={3} />
                <rect x={-10} y={-34} width={20} height={8} fill="#fff" />
              </g>
            ))}
          </g>
        )}
        {/* cars stuck behind the lorry */}
        {[1, 2, 3, 4].map((i) => {
          const [x, y, a, s] = onRoad(NEAR, cl(uL - 0.1 - i * 0.065 + (flipP > 0 ? 0 : 0), -0.2, 1));
          const back2 = flipP > 0.5 ? 1 : 0;
          return (
            <g key={i} transform={`rotate(${a * 0.8} ${x} ${y})`}>
              <Car t={t} x={x} y={y} s={s} c={['url(#gSky)', 'url(#gSaff)', '#ffffff', 'url(#gPlum)'][i - 1]} go={t > blocks && t < down ? 0.3 : 0} seed={i + 30} honk={t > blocks && t < LE(4) ? Math.abs(sn(t, 0.45, i * 0.25)) * (1 - back2 * 0.3) : 0} />
            </g>
          );
        })}
        {t > enorm - 1.2 && (
          <g transform={`rotate(${la * 0.8} ${lx} ${ly})`}>
            <g transform={`translate(${lx} ${ly}) scale(${sx} 1) translate(${-lx} ${-ly})`}>
              <Lorry t={t} x={lx} y={ly} s={ls * 0.78} go={t > down - 0.1 && t < turns ? 0 : 1} mood={t > down ? 'sad' : 'proud'} sq={t > down && t < down + 0.4 ? Math.sin((t - down) * 20) : 0} />
            </g>
          </g>
        )}
      </Highway>
      <Pop t={t} a={enorm} b={blocks + 0.8} x={960} y={200} s={100} c={GOLD}>
        one enormous lorry
      </Pop>
      <Card t={t} a={down} b={turns + 0.9} x={1300} y={240} s={60} c="#ff6b5a" fg="#fff">
        bridge down!
      </Card>
      <Card t={t} a={starts} x={760} y={240} s={60} c="#ffffff">
        back to the start
      </Card>
    </g>
  );
};

/* ---------- 5  So Vir's phone does something that looks like vandalism ... And its number. ---------- */
const S5: React.FC<T> = ({t}) => {
  const vand = wd(5, 'vandalism'),
    cuts = wd(5, 'cuts'),
    small = wd(5, 'small'),
    pack = wd(5, 'packets'),
    each = wd(5, 'Each'),
    from = wd(5, 'from'),
    going = wd(5, 'going'),
    num = wd(5, 'number');
  const VX = 640,
    VY = 1060,
    VH = 900;
  const [hx, hy] = at('vir_send', VX, VY, VH, 70, 410, true);
  const shot = t < cuts - 0.15 ? 0 : t < each - 0.1 ? 1 : 2;
  const v =
    shot === 0
      ? fly(t, [[L(5) - 0.4, 1100, 520, 1.12], [vand, 820, 480, 1.3], [cuts, 800, 470, 1.34]])
      : shot === 1
        ? fly(t, [[cuts - 0.15, 960, 560, 1.05], [pack, 960, 540, 0.98], [each, 960, 540, 1.0]])
        : fly(t, [[each - 0.1, 960, 540, 1.0], [each + 0.8, 900, 560, 1.4], [LE(5) + 0.6, 960, 580, 1.5]]);
  // the big photo for the close-up, and the cut lines that run across it
  const BW = 450,
    BH = 600,
    bx = 960 - BW / 2,
    by = 540 - BH / 2 - 20;
  const cutP = pr(t, cuts, small + 0.4, lin);
  const apart = pr(t, small + 0.3, pack + 0.2, back);
  const snip = Math.abs(Math.sin(t * 14));
  // scissors travel along the cut lines, one after another
  const lines: [number, number, number, number][] = [];
  for (let c = 1; c < C6; c++) lines.push([bx + (c * BW) / C6, by, bx + (c * BW) / C6, by + BH]);
  for (let r = 1; r < R8; r++) lines.push([bx, by + (r * BH) / R8, bx + BW, by + (r * BH) / R8]);
  const li = Math.min(lines.length - 1, Math.floor(cutP * lines.length)),
    lq = cutP * lines.length - li,
    L0 = lines[li];
  const scx = mix(L0[0], L0[2], lq),
    scy = mix(L0[1], L0[3], lq);
  const ear = {c: EAR % C6, r: Math.floor(EAR / C6)};
  const zoomP = pr(t, each - 0.1, each + 0.8, eio);
  return (
    <g>
      <Paint />
      <Suite t={t} v={shot === 0 ? v : {...v, cx: 700, cy: 420, z: 1.5 + 0.05 * sn(t, 6)}}>
        {shot === 0 && (
          <Layer v={v}>
            {t > vand && <Rays x={hx} y={hy - 200} n={14} r={500} c="#fff2b0" o={0.35 * popIn(t, vand)} a={t * 10} />}
            <Actor t={t} id="vir_send" x={VX} y={VY} gh={VH} flip mood={t > vand ? 'shock' : 'happy2'} lx={0.8} ly={-0.3} />
            <Phone id="p5" x={hx - 2} y={hy + 4} w={120} a={4}>
              <ChatScreen t={t} photo={1} name="Dadi" />
            </Phone>
            {t > vand - 0.3 && <Scissors x={hx + 90 + sn(t, 0.7) * 10} y={hy - 300} s={0.9 * popIn(t, vand - 0.3)} a={120 + sn(t, 1.3) * 8} open={snip} />}
          </Layer>
        )}
      </Suite>
      {shot === 0 && (
        <Card t={t} a={vand} b={cuts - 0.15} x={1300} y={240} s={58} c="#ff6b5a" fg="#fff" r={-4}>
          vandalism?!
        </Card>
      )}
      {shot >= 1 && (
        <Layer v={v}>
          {/* the phone, huge, behind the photo */}
          <g opacity={1 - zoomP}>
            <rect x={bx - 60} y={by - 150} width={BW + 120} height={BH + 330} rx={70} fill="url(#gRose)" stroke={INK} strokeWidth={8} />
            <rect x={bx - 44} y={by - 134} width={BW + 88} height={BH + 298} rx={56} fill="#fdf7ef" />
            <rect x={bx - 44} y={by - 134} width={BW + 88} height={90} rx={40} fill={PLUM} />
            <W x={bx + 50} y={by - 74} s={40} c="#fff" anchor="start">
              Dadi
            </W>
          </g>
          {[...Array(C6 * R8)].map((_, i) => {
            const c = i % C6,
              r = Math.floor(i / C6),
              s0 = BW / C6,
              isEar = i === EAR,
              x = bx + (c + 0.5) * s0 + (c - 2.5) * 26 * apart,
              y = by + (r + 0.5) * s0 + (r - 3.5) * 26 * apart + 50 * apart;
            const zx = mix(x, 520, isEar ? zoomP : 0),
              zy = mix(y, 560, isEar ? zoomP : 0),
              zs = mix(s0 * (1 - 0.06 * apart), 300, isEar ? zoomP : 0);
            if (isEar) return null;
            return <Tile key={i} x={zx + (zoomP > 0 ? (zx - 960) * zoomP * 1.4 : 0)} y={zy + (zoomP > 0 ? (zy - 540) * zoomP * 1.2 : 0)} s={zs} c={c} r={r} a={apart * (rnd(i) - 0.5) * 10} edge={apart} o={1 - zoomP * 0.6} />;
          })}
          {(() => {
            const s0 = BW / C6,
              x = bx + (ear.c + 0.5) * s0 + (ear.c - 2.5) * 26 * apart,
              y = by + (ear.r + 0.5) * s0 + (ear.r - 3.5) * 26 * apart + 50 * apart;
            return <Tile t={t} x={mix(x, 600, zoomP)} y={mix(y, 600, zoomP)} s={mix(s0 * (1 - 0.06 * apart), 330, zoomP)} c={ear.c} r={ear.r} a={apart * -4 + zoomP * 3} edge={apart} glow={zoomP} eyes={zoomP > 0.9 ? 0.6 : 0} />;
          })()}
          {/* the cut lines */}
          {apart <= 0 &&
            lines.map((l, i) => {
              const q = cl(cutP * lines.length - i);
              return q <= 0 ? null : <path key={i} d={`M${l[0]} ${l[1]}L${mix(l[0], l[2], q)} ${mix(l[1], l[3], q)}`} stroke="#fff" strokeWidth={5} strokeDasharray="14 8" />;
            })}
          {cutP > 0 && cutP < 1 && <Scissors x={scx} y={scy} s={0.8} a={li < C6 - 1 ? 90 : 0} open={snip} />}
          {/* every piece gets a little tag, then the ear's tag grows */}
          {t > each &&
            [...Array(14)].map((_, k) => {
              const i = (k * 7 + 3) % (C6 * R8);
              if (i === EAR) return null;
              const c = i % C6,
                r = Math.floor(i / C6),
                s0 = BW / C6,
                x = bx + (c + 0.5) * s0 + (c - 2.5) * 26,
                y = by + (r + 0.5) * s0 + (r - 3.5) * 26 + 50,
                zx = x + (x - 960) * zoomP * 1.4,
                zy = y + (y - 540) * zoomP * 1.2;
              return (
                <g key={k} transform={`translate(${zx + 30} ${zy - 20}) scale(${popIn(t, each + k * 0.05) * 0.5}) rotate(${sn(t, 2, k * 0.2) * 8})`} opacity={0.9}>
                  <path d="M0 0L10 -8H60V8H10Z" fill="url(#gKraft)" stroke={INK} strokeWidth={3} />
                </g>
              );
            })}
          <LTag
            t={t}
            x={760}
            y={470}
            s={1}
            a={-3}
            open={pr(t, each + 0.4, each + 0.9, back)}
            w={560}
            rows={[
              ['From', "Vir's phone", from],
              ['To', "Dadi's phone", going],
              ['No.', '846 of 2,055', num],
            ]}
          />
        </Layer>
      )}
      {shot === 1 && (
        <>
          <Pop t={t} a={pack} b={each} x={1540} y={330} s={110} c={GOLD}>
            packets
          </Pop>
          <Card t={t} a={pack + 0.4} b={each} x={1540} y={470} s={44}>
            about 2,000 of them
          </Card>
        </>
      )}
    </g>
  );
};

/* ---------- 6  The addresses are IP addresses ... thinks that is plenty. ---------- */
const IP = '192.168.0.178';
const Typed: React.FC<{t: number; a: number; text: string; x: number; y: number; s: number; per?: number; dots?: number; c?: string}> = ({t, a, text, x, y, s, per = 0.09, dots = 0, c = NAVY}) => {
  const n = Math.floor(cl((t - a) / per, 0, text.length));
  if (t < a) return null;
  const shown = text.slice(0, n);
  return (
    <g>
      <text x={x} y={y} textAnchor="middle" fontFamily="monospace" fontSize={0} />
      <W x={x} y={y} s={s} c={c}>
        {shown.split('').map((ch, i) => (
          <tspan key={i} fill={ch === '.' && dots > 0 ? CORAL : c} fontSize={ch === '.' && dots > 0 ? s * (1 + 0.5 * dots) : s}>
            {ch}
          </tspan>
        ))}
      </W>
      {n < text.length && <rect x={x + shown.length * s * 0.3} y={y - s * 0.8} width={s * 0.08} height={s * 0.9} fill={c} opacity={Math.floor(t * 4) % 2} />}
    </g>
  );
};
const S6: React.FC<T> = ({t}) => {
  const ipw = wd(6, 'IP'),
    every = wd(6, 'Every'),
    four = wd(6, 'four'),
    dots = wd(6, 'dots'),
    dp = wd(6, "Dadi's"),
    pin = wd(6, 'pin'),
    plenty = wd(6, 'plenty'),
    thinks = wd(6, 'thinks');
  const shot = t < every - 0.1 ? 0 : t < dp - 0.1 ? 1 : 2;
  const v0 = fly(t, [[L(6) - 0.4, 900, 560, 1.5], [every, 960, 540, 1.6]]);
  const v1 = fly(t, [[every - 0.1, 860, 560, 1.06], [four - 0.2, 900, 540, 1.1], [dp, 940, 520, 1.16]]);
  const [vpx, vpy] = at('vir_send', 1180, 1060, 860, 70, 410);
  const v2 = fly(t, [[dp - 0.1, 1060, 420, 1.35], [pin, 1000, 380, 1.3], [LE(6) + 0.6, 980, 360, 1.36]]);
  const [px, py] = at('dadi_wait', 780, 1030, 900, 690, 336);
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <g>
          <Suite t={t} v={{cx: 700, cy: 420, z: 1.5 + 0.05 * sn(t, 6)}} />
          <Layer v={v0}>
            <Tile t={t} x={600} y={600} s={330} c={EAR % C6} r={Math.floor(EAR / C6)} a={3} glow={1} eyes={0.6} />
            <LTag
              t={t}
              x={760}
              y={470}
              s={1}
              a={-3}
              open={1}
              w={620}
              rows={[
                ['From', t > ipw ? '192.168.1.25' : "Vir's phone", -1],
                ['To', t > ipw ? IP : "Dadi's phone", -1],
                ['No.', '846 of 2,055', -1],
              ]}
            />
            {t > ipw && <Glow x={1100} y={560} r={260} c="#fff3a0" o={0.6 * (1 - pr(t, ipw, ipw + 0.8))} />}
          </Layer>
          <Pop t={t} a={ipw} x={960} y={140} s={100} c={GOLD}>
            IP addresses
          </Pop>
        </g>
      )}
      {shot === 1 && (
        <Suite t={t} v={v1}>
          <Layer v={v1}>
            {/* a laptop on the sofa and the phone on the bed, each with its address */}
            <g transform="translate(250 760) rotate(-4)">
              <path d="M-90 0L-70 -110H70L90 0Z" fill="url(#gSteel)" stroke={INK} strokeWidth={5} />
              <path d="M-62 -100H62L78 -8H-78Z" fill="#cfeaf8" />
              <rect x={-110} y={0} width={220} height={18} rx={8} fill="url(#gSteel)" stroke={INK} strokeWidth={5} />
            </g>
            <Actor t={t} id="vir_send" x={1180} y={1060} gh={860} mood="happy2" lx={-0.6} ly={-0.4} />
            <Phone id="p6v" x={vpx + 2} y={vpy + 4} w={110} a={-4}>
              <ChatScreen t={t} photo={1} name="Dadi" />
            </Phone>
            {[
              [270, 640, '192.168.1.31', every + 0.1],
              [1520, 300, '192.168.1.40', every + 0.5],
              [vpx - 60, vpy - 270, '192.168.1.25', every + 0.9],
            ].map(([x, y, s, a], i) => (
              <Card key={i} t={t} a={a as number} x={x as number} y={y as number} s={46} c="#ffffff" r={(i - 1) * 3}>
                {s as string}
              </Card>
            ))}
          </Layer>
          {t > four - 0.2 && (
            <g transform={`translate(760 900) scale(${popIn(t, four - 0.2)})`}>
              <rect x={-470} y={-90} width={940} height={150} rx={40} fill="#fffaf0" stroke={NAVY} strokeWidth={8} />
              <Typed t={t} a={four} text={IP} x={0} y={14} s={100} per={0.11} dots={pr(t, dots, dots + 0.3, back) * (1 - pr(t, dots + 0.6, dots + 1.2))} />
            </g>
          )}
        </Suite>
      )}
      {shot === 2 && (
        <Terrace t={t} v={v2}>
          <Layer v={v2}>
            <Actor t={t} id="dadi_wait" x={780} y={1030} gh={900} mood={t > thinks ? 'sly' : t > pin ? 'happy2' : 'calm'} lx={0.6} ly={-0.4} specs={1} seed={0.3} />
            <Phone id="p6" x={px} y={py} w={96} a={-8}>
              <ChatScreen t={t} name="Vir" dots />
            </Phone>
            <Card t={t} a={dp + 0.3} x={px + 210} y={py - 150} s={40} c="#ffffff" r={-3}>
              {IP}
            </Card>
            {t > pin - 0.1 && (
              <g transform={`translate(560 ${122 + sn(t, 2.2) * 6}) rotate(-5) scale(${popIn(t, pin - 0.1)})`}>
                <rect x={-190} y={-90} width={380} height={180} rx={10} fill="url(#gPaper)" stroke={INK} strokeWidth={6} />
                <path d="M-190 -90L0 20L190 -90" stroke="#d9b98a" strokeWidth={6} fill="none" />
                <rect x={110} y={-76} width={60} height={70} fill={CORAL} stroke={INK} strokeWidth={4} />
                <W x={0} y={70} s={56}>
                  PIN 171001
                </W>
              </g>
            )}
            {t > plenty && <Sparks t={t} n={5} x={380} y={20} w={360} h={220} r={22} c="#fff3a0" />}
          </Layer>
        </Terrace>
      )}
    </g>
  );
};

/* ---------- the city of light, with its roads ---------- */
const JX = 1000,
  JY = 760;
const ROAD_IN = curve([[1000, 120], [990, 400], [1000, 640], [JX, JY]]);
const ROAD_L = curve([[JX, JY], [760, 790], [560, 880], [420, 1000], [330, 1200]]);
const ROAD_R = curve([[JX, JY], [1250, 790], [1430, 880], [1540, 1000], [1620, 1200]]);
const ROAD_S = curve([[JX, JY], [1010, 900], [1000, 1250]]);
const City: React.FC<{t: number; v: View; children?: any; dusk?: number}> = ({t, v, children}) => (
  <g>
    <Place id="routers" v={v} d={0.85}>
      {[[1002, 683], [510, 580], [1475, 620], [1113, 960]].map(([x, y], i) => (
        <Glow key={i} x={x} y={y - 30} r={90 + 10 * sn(t, 1.4, i * 0.3)} c="#fff1a8" o={0.7} />
      ))}
      {children}
    </Place>
    <Motes t={t} n={30} c="#fff4c0" o={0.6} r={3.4} vy={-10} />
  </g>
);

/* ---------- 7  But how does a piece find the way? ... It does not care that he is adorable. ---------- */
const S7: React.FC<T> = ({t}) => {
  const way = wd(7, 'way'),
    not = wd(7, 'not'),
    junc = wd(7, 'junction'),
    router = wd(7, 'router'),
    reads = wd(7, 'reads'),
    sends = wd(7, 'sends'),
    best = wd(7, 'best'),
    moment = wd(7, 'moment'),
    never = wd(7, 'never'),
    ador = wd(7, 'adorable');
  const v =
    t < junc
      ? fly(t, [[L(7) - 0.4, 1000, 300, 1.15], [way, 1000, 470, 1.55], [junc, 1000, 520, 1.5]])
      : t < never
        ? fly(t, [[junc, 1040, 640, 1.1], [reads, 1070, 660, 1.16], [best, 1020, 700, 1.04], [never - 0.1, 1020, 700, 1.06]])
        : fly(t, [[never - 0.1, 1060, 520, 1.6], [LE(7) + 0.6, 1050, 500, 1.7]]);
  // the lost piece that asks for the way
  const lostU = pr(t, L(7) - 0.3, way, eo) * 0.62 + pr(t, junc, reads - 0.6, eio) * 0.38;
  const [lx, ly] = ROAD_IN.at(lostU);
  const rOn = popIn(t, junc + 0.2, 0.5);
  // pieces arriving one after another; each is sent left, right or straight; the left road jams at "best"
  const items = [];
  for (let k = 0; k < 14; k++) {
    const a0 = reads - 1.2 + k * 0.55;
    const arrive = a0 + 1.0;
    if (t < a0) continue;
    const jam = arrive > best - 0.2;
    const dir = jam ? (k % 2 ? 1 : 2) : k % 3;
    const road = [ROAD_L, ROAD_R, ROAD_S][dir];
    let x, y;
    if (t < arrive) {
      [x, y] = ROAD_IN.at(0.55 + 0.45 * pr(t, a0, arrive, eo));
    } else if (t < arrive + 0.35) {
      [x, y] = [JX + sn(t, 0.2) * 2, JY - 10];
    } else {
      [x, y] = road.at(pr(t, arrive + 0.35, arrive + 2.6, ei));
    }
    if (t > arrive + 2.6) continue;
    items.push(<Tile key={k} t={t} x={x} y={y - 20} s={70} c={(k * 5) % C6} r={(k * 3) % R8} a={sn(t, 1, k * 0.2) * 8} edge={1} />);
  }
  const arm = (() => {
    const k = Math.floor((t - (reads - 0.2)) / 0.55);
    if (t < reads - 0.2 || k < 0) return 0.5;
    const ph = ((t - (reads - 0.2)) / 0.55) % 1;
    return k % 3 === 0 ? 0.5 - ph * 0.5 : k % 3 === 1 ? 0.5 + ph * 0.5 : 0.5;
  })();
  const jamOn = pr(t, best - 0.3, best + 0.3);
  return (
    <g>
      <Paint />
      <City t={t} v={v}>
        {/* the routes out of the junction */}
        {t > sends - 0.3 &&
          [ROAD_L, ROAD_R, ROAD_S].map((r, i) => (
            <Trail key={i} d={r.d} total={r.total} p={pr(t, sends - 0.3 + i * 0.15, sends + 0.5 + i * 0.15)} c={i === 0 ? (jamOn > 0.5 ? '#ff5a4a' : '#7fe3ff') : i === 1 ? '#ffd23a' : '#9cf59a'} w={10} o={0.8} />
          ))}
        {/* a jam on the left road */}
        {jamOn > 0 &&
          [0, 1, 2, 3].map((i) => {
            const [x, y] = ROAD_L.at(0.3 + i * 0.09);
            return (
              <g key={i} opacity={jamOn}>
                <Car t={t} x={x} y={y} s={0.28} c={['url(#gSky)', 'url(#gSaff)', '#fff', 'url(#gPlum)'][i]} go={0} seed={i + 50} honk={Math.abs(sn(t, 0.4, i * 0.3))} />
              </g>
            );
          })}
        {t < reads - 0.5 && (
          <g>
            <Tile t={t} x={lx} y={ly} s={120} c={3} r={4} a={sn(t, 0.8) * 12 + (t > not - 0.2 && t < not + 0.6 ? Math.sin((t - not) * 30) * 10 : 0)} eyes={sn(t, 1.1)} />
            {t > way - 0.2 && t < junc && (
              <W x={lx + 110} y={ly - 110} s={110 * popIn(t, way - 0.2)} c={CORAL} edge="#fff">
                ?
              </W>
            )}
          </g>
        )}
        {items}
        {rOn > 0 && <Router t={t} x={JX + 170} y={JY + 90} s={1.0 * rOn} mood={t > never ? 'sour' : 'calm'} look={t > never ? -0.6 : -0.9} arm={arm} scan={t > reads - 0.2 && t < never ? 1 : 0} />}
        {/* the adorable piece goes past; the router keeps its eyes on the label */}
        {t > never - 0.3 &&
          (() => {
            const u = pr(t, never - 0.3, LE(7) + 0.6, lin),
              x = mix(820, 1020, u),
              y = JY - 160;
            return (
              <g>
                <Tile t={t} x={x} y={y} s={150} c={2} r={3} a={sn(t, 0.6) * 6} glow={0.6} />
                <g transform={`translate(${x - 90} ${y + 110}) scale(${popIn(t, never) * 1.9})`}>
                  <path d="M0 0L14 -10H90V10H14Z" fill="url(#gKraft)" stroke={INK} strokeWidth={2} />
                  <W x={52} y={6} s={16} c={INK}>
                    No. 512
                  </W>
                </g>
                {t > ador - 0.3 &&
                  [0, 1, 2, 3].map((i) => {
                    const q = ((t - ador + 0.3) * 0.7 + i * 0.25) % 1;
                    return (
                      <path key={i} transform={`translate(${x - 60 + i * 40} ${y - 90 - q * 120}) scale(${1.4 * Math.sin(q * Math.PI)})`} d="M0 6C-14 -6 -8 -16 0 -9C8 -16 14 -6 0 6Z" fill="#ff6b8a" stroke={INK} strokeWidth={1.6} />
                    );
                  })}
              </g>
            );
          })()}
      </City>
      <Pop t={t} a={router} b={never - 0.2} x={1440} y={170} s={110} c={GOLD}>
        router
      </Pop>
      <Card t={t} a={best} b={never - 0.2} x={480} y={170} s={48} c="#ffffff">
        best road right now
      </Card>
      <Card t={t} a={never + 0.1} x={560} y={210} s={50} c="#ffffff" r={-3}>
        reads the label only
      </Card>
    </g>
  );
};

/* ---------- 8  But here is the part nobody believes ... That is packet switching. ---------- */
const S8: React.FC<T> = ({t}) => {
  const nob = wd(8, 'nobody'),
    need = wd(8, 'need'),
    delhi = wd(8, 'Delhi'),
    chen = wd(8, 'Chennai'),
    ear = wd(8, 'ear'),
    long = wd(8, 'long'),
    pk = wd(8, 'packet');
  const R1 = curve([CITY.Mumbai, CITY.Ahmedabad, CITY.Jaipur, CITY.Delhi, CITY.Chandigarh, CITY.Shimla]);
  const R2 = curve([CITY.Mumbai, CITY.Pune, CITY.Hyderabad, CITY.Chennai, CITY.Vijayawada, CITY.Nagpur, CITY.Bhopal, CITY.Agra, CITY.Dehradun, CITY.Shimla]);
  const R3 = curve([CITY.Mumbai, CITY.Goa, CITY.Mangaluru, CITY.Kochi, CITY.Thiruvananthapuram, CITY.Madurai, CITY.Chennai, CITY.Vizag, CITY.Bhubaneswar, CITY.Kolkata, CITY.Siliguri, CITY.Guwahati, CITY.Patna, CITY.Lucknow, CITY.Dehradun, CITY.Shimla]);
  const mum = mxy(CITY.Mumbai);
  const v = fly(t, [[L(8) - 0.4, mum[0] + 40, mum[1], 1.9], [need, 960, 560, 1.15], [delhi, 950, 520, 1.12], [ear, 1000, 560, 1.06], [LE(8) + 0.6, 960, 540, 1.0]]);
  const k = SKYMAP_M[2] * v.z;
  const flowA = (road: typeof R1, a: number, n: number, speed: number, seed: number) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      const u = (t - a) * speed - i * 0.07;
      if (u <= 0 || u >= 1) continue;
      const [x, y] = road.at(u);
      out.push(
        <g key={seed + i} transform={`translate(${x} ${y}) scale(${1 / k})`}>
          <Tile x={0} y={0} s={62} c={(i * 5 + seed) % C6} r={(i * 3 + seed) % R8} a={sn(t, 1, i * 0.3) * 10} edge={1} />
        </g>,
      );
    }
    return out;
  };
  const earU = pr(t, ear - 0.3, LE(8) + 2, lin);
  const [ex, ey] = R3.at(earU);
  return (
    <g>
      <Paint />
      <SkyMap t={t} v={v}>
        <Trail d={R1.d} total={R1.total} p={pr(t, need, delhi + 0.4)} c={SKY} w={5 / v.z} />
        <Trail d={R2.d} total={R2.total} p={pr(t, delhi + 0.2, chen + 1.2)} c={SAFF} w={5 / v.z} />
        <Trail d={R3.d} total={R3.total} p={pr(t, ear - 0.3, LE(8) + 1)} c={CORAL} w={5 / v.z} />
        {t < need + 0.6 &&
          [...Array(9)].map((_, i) => {
            const u = cl((t - L(8) + 0.4) * 0.16 - i * 0.025),
              [x, y] = [mix(CITY.Mumbai[0], CITY.Shimla[0], u), mix(CITY.Mumbai[1], CITY.Shimla[1], u)];
            const sc = pr(t, need, need + 0.6, ei);
            return (
              <g key={'cv' + i} transform={`translate(${x + sc * (rnd(i) - 0.5) * 120} ${y + sc * (rnd(i * 3) - 0.5) * 120}) scale(${(1 - sc) / k})`}>
                <Tile x={0} y={0} s={66} c={(i * 5) % C6} r={(i * 3) % R8} a={sn(t, 1, i * 0.3) * 6} edge={1} />
              </g>
            );
          })}
        {flowA(R1, need, 10, 0.32, 0)}
        {flowA(R2, delhi + 0.1, 10, 0.24, 3)}
        <Pin p={CITY.Mumbai} k={k} name="Mumbai" c={SKY} side={-1} />
        <Pin p={CITY.Shimla} k={k} name="Shimla" c={CORAL} side={-1} />
        <Pin p={CITY.Delhi} k={k} name="Delhi" c="#5a7bd6" pop={popIn(t, delhi - 0.2)} side={1} s={0.8} />
        <Pin p={CITY.Chennai} k={k} name="Chennai" c={SAFF} pop={popIn(t, chen - 0.2)} side={1} s={0.8} />
        {t > ear - 0.3 && (
          <g transform={`translate(${ex} ${ey}) scale(${1 / k})`}>
            <Tile t={t} x={0} y={0} s={96} c={EAR % C6} r={Math.floor(EAR / C6)} a={sn(t, 0.9) * 14} glow={0.7} eyes={0.7} />
            <g transform="translate(56 30) scale(2.3)">
              <path d="M0 0L10 -9H70V9H10Z" fill="url(#gKraft)" stroke={INK} strokeWidth={2.5} />
              <W x={40} y={6} s={14} c={INK}>
                846
              </W>
            </g>
          </g>
        )}
      </SkyMap>
      <Card t={t} a={nob} b={need} x={1240} y={980} s={58} c="#ffffff">
        nobody believes this
      </Card>
      <Card t={t} a={ear} b={pk - 0.1} x={1400} y={980} s={48} c="#ffffff">
        the left ear, the long way
      </Card>
      <Pop t={t} a={pk} x={1330} y={900} s={100} c={GOLD}>
        packet switching
      </Pop>
      <W x={80} y={1040} s={36} c={NAVY} anchor="start" edge="#fff" w={700}>
        routes are examples
      </W>
    </g>
  );
};

/* ---------- the sorting wall shaped like Dadi's phone: 6 x 8 holes ---------- */
const WX = 1450,
  WY = 520,
  HOLE = 74;
const holeXY = (i: number): [number, number] => [WX + ((i % C6) - 2.5) * HOLE, WY + (Math.floor(i / C6) - 3.5) * HOLE];
const SortWall: React.FC<{t: number; filled: (i: number) => number; children?: any; glowEmpty?: number}> = ({t, filled, children, glowEmpty = 0}) => (
  <g>
    <rect x={WX - 290 + 10} y={WY - 410 + 14} width={580} height={830} rx={70} fill="#3b1830" opacity={0.2} />
    <rect x={WX - 290} y={WY - 410} width={580} height={830} rx={70} fill="url(#gRose)" stroke={INK} strokeWidth={8} />
    <rect x={WX - 260} y={WY - 380} width={520} height={770} rx={50} fill="#fdf7ef" />
    <rect x={WX - 260} y={WY - 380} width={520} height={70} rx={34} fill={PLUM} />
    <W x={WX - 200} y={WY - 332} s={36} c="#fff" anchor="start">
      Dadi
    </W>
    {[...Array(C6 * R8)].map((_, i) => {
      const [x, y] = holeXY(i),
        f = filled(i);
      return (
        <g key={i}>
          <rect x={x - HOLE / 2 + 2} y={y - HOLE / 2 + 2} width={HOLE - 4} height={HOLE - 4} fill="#e9d6c0" stroke="#c9a77e" strokeWidth={2} />
          {f > 0 && <Tile x={x} y={y - (1 - f) * 60} s={HOLE - 4} c={i % C6} r={Math.floor(i / C6)} edge={0.3} o={f} />}
          {i === EAR && f <= 0 && (
            <g>
              <rect x={x - HOLE / 2 + 5} y={y - HOLE / 2 + 5} width={HOLE - 10} height={HOLE - 10} fill="none" stroke={CORAL} strokeWidth={4} strokeDasharray="8 6" opacity={0.6 + 0.4 * glowEmpty * Math.abs(sn(t, 0.8))} />
              <W x={x} y={y + 11} s={30} c={CORAL}>
                846
              </W>
            </g>
          )}
        </g>
      );
    })}
    {children}
  </g>
);
/** a robot arm from the floor at bx,by whose hand reaches x, y */
const Arm: React.FC<{bx: number; by: number; x: number; y: number; grip?: number}> = ({bx, by, x, y, grip = 0}) => {
  const L1 = 520,
    L2 = 520,
    dx = x - bx,
    dy = y - by,
    d = Math.min(L1 + L2 - 1, Math.hypot(dx, dy)),
    a = Math.atan2(dy, dx),
    b = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)),
    ex = bx + Math.cos(a + b) * L1,
    ey = by + Math.sin(a + b) * L1;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx={bx} cy={by + 30} rx={90} ry={18} fill="#3b1830" opacity={0.2} />
      <path d={`M${bx - 60} ${by + 30}L${bx - 40} ${by - 20}H${bx + 40}L${bx + 60} ${by + 30}Z`} fill="url(#gPlum)" stroke={INK} strokeWidth={5} />
      <path d={`M${bx} ${by}L${ex} ${ey}L${x} ${y}`} stroke={INK} strokeWidth={40} fill="none" />
      <path d={`M${bx} ${by}L${ex} ${ey}L${x} ${y}`} stroke="#f39a1e" strokeWidth={30} fill="none" />
      <path d={`M${bx} ${by}L${ex} ${ey}L${x} ${y}`} stroke="#ffd77a" strokeWidth={8} fill="none" transform="translate(-6 -6)" />
      {[[bx, by], [ex, ey]].map(([X, Y], i) => (
        <circle key={i} cx={X} cy={Y} r={24} fill="url(#gSteel)" stroke={INK} strokeWidth={5} />
      ))}
      <g transform={`translate(${x} ${y})`}>
        <path d={`M${-30 - grip * 0} -6L-40 40M${30} -6L40 40`} stroke={INK} strokeWidth={14} />
        <path d={`M-30 -6L${-38 + grip * 6} 40M30 -6L${38 - grip * 6} 40`} stroke="#dfe7ec" strokeWidth={8} />
        <circle r={18} fill="url(#gSteel)" stroke={INK} strokeWidth={5} />
      </g>
    </g>
  );
};

/* ---------- 9  So they arrive in the wrong order ... answers on the back. ---------- */
const BELT_Y = 842;
const S9: React.FC<T> = ({t}) => {
  const wrong = wd(9, 'wrong'),
    nine = wd(9, 'nine'),
    one = wd(9, 'one'),
    dp = wd(9, "Dadi's"),
    sorts = wd(9, 'sorts'),
    jig = wd(9, 'jigsaw'),
    back2 = wd(9, 'back');
  const v =
    t < dp - 0.1
      ? fly(t, [[L(9) - 0.4, 620, 560, 1.2], [nine, 760, 640, 1.32], [one + 0.3, 760, 640, 1.34], [dp, 900, 600, 1.2]])
      : fly(t, [[dp - 0.1, 1180, 540, 1.0], [sorts, 1220, 540, 1.04], [jig, 1300, 520, 1.12], [LE(9) + 0.6, 1320, 520, 1.16]]);
  // order of filling: by number, skipping the ear
  const order = [...Array(C6 * R8)].map((_, i) => i).filter((i) => i !== EAR);
  const fillStart = sorts - 0.4,
    per = (jig - 0.3 - fillStart) / order.length;
  const filled = (i: number) => {
    const k = order.indexOf(i);
    if (k < 0) return 0;
    return pr(t, fillStart + k * per, fillStart + k * per + 0.25, eo);
  };
  const kNow = Math.floor((t - fillStart) / per);
  const target = kNow >= 0 && kNow < order.length ? holeXY(order[kNow]) : holeXY(order[order.length - 1]);
  const phase = ((t - fillStart) / per) % 1;
  const handX = t < fillStart ? 900 : mix(980, target[0], sm(cl(phase * 1.6))),
    handY = t < fillStart ? BELT_Y - 60 : mix(BELT_Y - 40, target[1] + 40, sm(cl(phase * 1.6)));
  // the jumbled stream on the belt, moving right towards the wall
  const belt = [];
  for (let k = 0; k < 7; k++) {
    const x = ((t - L(9)) * 130 + k * 150) % 1050 + 20;
    const n = [900, 1, 1213, 44, 2055, 377, 1630, 8, 1049, 612, 1777, 230][k];
    belt.push(
      <g key={k}>
        <Tile x={x} y={BELT_Y - 48} s={90} c={(k * 5) % C6} r={(k * 3 + 1) % R8} a={(rnd(k) - 0.5) * 12} />
        <g transform={`translate(${x + 4} ${BELT_Y - 104}) scale(1.55)`}>
          <path d="M0 0L10 -12H84V12H10Z" fill="url(#gKraft)" stroke={INK} strokeWidth={3} />
          <W x={48} y={8} s={20} c={INK}>
            {String(n)}
          </W>
        </g>
      </g>,
    );
  }
  const flipT = jig - 0.1,
    ans = wd(9, 'answers');
  return (
    <g>
      <Paint />
      <Place id="sorting" v={v} d={0.7}>
        <Shaft t={t} pts="1100,0 1700,0 1500,1080 700,1080" o={0.14} />
      </Place>
      <Layer v={v}>
        {t < dp + 1.5 && belt}
        {t < dp - 0.1 && (
          <>
            {[900, 1].map((n, i) => {
              const a = i ? one : nine,
                x = i ? 600 : 860,
                q = pr(t, a - 0.5, a, ei),
                y = mix(-200, BELT_Y - 60, q);
              return t < a - 0.5 ? null : (
                <g key={n}>
                  <Tile x={x} y={y} s={140} c={i ? 0 : 2} r={i ? 0 : 3} a={i ? -4 : 5} glow={0.4} />
                  <g transform={`translate(${x + 60} ${y - 60}) scale(${popIn(t, a)})`}>
                    <path d="M0 0L20 -26H170V26H20Z" fill="url(#gKraft)" stroke={INK} strokeWidth={4} />
                    <W x={98} y={16} s={44} c={INK}>
                      {String(n)}
                    </W>
                  </g>
                  <Poof t={t} a={a} x={x} y={BELT_Y - 10} r={90} n={6} c="#fff3d8" />
                </g>
              );
            })}
            <Pop t={t} a={one + 0.1} x={730} y={360} s={90} c={CORAL}>
              900 before 1?
            </Pop>
          </>
        )}
        {t > dp - 0.6 && (
          <g opacity={pr(t, dp - 0.6, dp - 0.1)}>
            <SortWall t={t} filled={filled} glowEmpty={pr(t, jig, jig + 0.5)}>
              {t > flipT && (
                <g>
                  {(() => {
                    const i = 27,
                      [x, y] = holeXY(i),
                      out = pr(t, flipT, flipT + 0.5, back),
                      f = pr(t, ans - 0.1, ans + 0.5, eio);
                    return <Tile x={mix(x, x - 420, out)} y={mix(y, y + 40, out)} s={mix(HOLE - 4, 230, out)} c={i % C6} r={Math.floor(i / C6)} back={f} num={NUM(i)} a={out * -6} />;
                  })()}
                </g>
              )}
            </SortWall>
            <Arm bx={1000} by={1010} x={handX} y={handY} grip={phase > 0.1 && phase < 0.6 ? 1 : 0} />
            {t > fillStart && t < jig - 0.3 && <Tile x={handX} y={handY + 30} s={HOLE - 8} c={order[Math.max(0, Math.min(kNow, order.length - 1))] % C6} r={Math.floor(order[Math.max(0, Math.min(kNow, order.length - 1))] / C6)} o={phase < 0.62 ? 1 : 0} />}
          </g>
        )}
      </Layer>
      <Card t={t} a={wrong} b={nine - 0.3} x={960} y={180} s={58} c="#ffffff">
        wrong order
      </Card>
      <Card t={t} a={jig} x={470} y={190} s={52} c={GOLD}>
        a jigsaw, numbered
      </Card>
    </g>
  );
};

/* ---------- 10  Then something goes wrong ... no lost luggage office. ---------- */
const HOPS: [number, number][] = [[1475, 600], [1113, 940], [1002, 663], [510, 560], [300, 800]];
const S10: React.FC<T> = ({t}) => {
  const wrong = wd(10, 'wrong'),
    never = wd(10, 'never'),
    every = wd(10, 'Every'),
    count = wd(10, 'countdown'),
    too = wd(10, 'Too'),
    junc = wd(10, 'junctions'),
    quiet = wd(10, 'quietly'),
    inet = wd(10, 'internet'),
    lost = wd(10, 'lost');
  const shot = t < every - 0.1 ? 0 : t < inet - 0.1 ? 1 : 2;
  const [hx, hy] = holeXY(EAR);
  // the lonely piece hops from junction to junction; its countdown drops at each one
  const hopT = [every - 0.1, wd(10, 'carries') + 0.2, count + 0.4, too, junc + 0.2];
  let k = 0;
  for (let i = 0; i < hopT.length; i++) if (t >= hopT[i]) k = i;
  const q = pr(t, hopT[k], hopT[k] + 0.45, eio);
  const P0 = HOPS[Math.max(0, k - 1)],
    P1 = HOPS[k];
  const px = mix(P0[0], P1[0], k ? q : 1),
    py = mix(P0[1], P1[1], k ? q : 1) - Math.sin(q * Math.PI) * 120 * (k ? 1 : 0);
  const left = Math.max(0, 4 - k),
    gone = pr(t, quiet, quiet + 0.5);
  const v = shot === 0 ? fly(t, [[L(10) - 0.4, hx + 60, hy + 40, 1.5], [never, hx, hy, 1.9], [every, hx, hy, 2.0]]) : shot === 1 ? fly(t, [[every - 0.1, 1200, 640, 1.2], [too, 1000, 700, 1.15], [junc, 800, 650, 1.2], [inet, 520, 620, 1.3]]) : fly(t, [[inet - 0.1, 700, 860, 1.5], [LE(10) + 0.6, 720, 860, 1.6]]);
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <g>
          <Place id="sorting" v={v} d={0.4} />
          <Layer v={v}>
            <SortWall t={t} filled={(i) => (i === EAR ? 0 : 1)} glowEmpty={pr(t, wrong - 0.2, wrong + 0.3)}>
              {/* the alarm: a red ring goes out from the empty hole on "wrong" */}
              {t > wrong - 0.1 &&
                [0, 1, 2].map((i) => {
                  const q = cl((t - wrong + 0.1 - i * 0.35) / 1.1);
                  return q <= 0 || q >= 1 ? null : <rect key={i} x={hx - 33 - q * 70} y={hy - 33 - q * 70} width={66 + q * 140} height={66 + q * 140} rx={10 + q * 20} fill="none" stroke={CORAL} strokeWidth={8 * (1 - q)} opacity={1 - q} />;
                })}
              {/* a cobweb grows while it waits */}
              <g opacity={pr(t, never, never + 0.8)} stroke="#ffffff" strokeWidth={2} fill="none">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <path key={i} d={`M${hx - 33} ${hy - 33}L${hx - 33 + Math.cos((i * Math.PI) / 10) * 60} ${hy - 33 + Math.sin((i * Math.PI) / 10) * 60}`} />
                ))}
                {[20, 34, 48].map((r) => (
                  <path key={r} d={`M${hx - 33 + r} ${hy - 33}Q${hx - 33 + r * 0.8} ${hy - 33 + r * 0.8} ${hx - 33} ${hy - 33 + r}`} />
                ))}
              </g>
            </SortWall>
          </Layer>
          <Pop t={t} a={wd(10, 'eight')} b={every - 0.1} x={760} y={200} s={110} c={CORAL}>
            846?
          </Pop>
          <Card t={t} a={never} b={every - 0.1} x={760} y={340} s={50} c="#ffffff">
            never comes
          </Card>
        </g>
      )}
      {shot === 1 && (
        <City t={t} v={v}>
          {HOPS.map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y + 30} rx={70} ry={22} fill="#7fe3ff" opacity={0.25 + 0.35 * (k >= i ? 1 : 0)} />
            </g>
          ))}
          <path d={`M${HOPS.map((p) => p.join(' ')).join('L')}`} stroke="#ffffff" strokeWidth={6} strokeDasharray="4 16" fill="none" strokeLinecap="round" opacity={0.7} />
          {gone < 1 && (
            <g opacity={1 - gone} transform={`translate(${px} ${py}) scale(${1 - gone * 0.5})`}>
              <Tile t={t} x={0} y={0} s={120} c={EAR % C6} r={Math.floor(EAR / C6)} a={sn(t, 0.7) * 8} eyes={left > 1 ? 0.5 : -0.5} />
              <g transform="translate(70 30)">
                <path d="M0 0L16 -22H150V22H16Z" fill="url(#gKraft)" stroke={INK} strokeWidth={4} />
                <W x={84} y={12} s={30} c={INK}>
                  846
                </W>
              </g>
              <g transform={`translate(-80 -80) scale(${1 + 0.25 * Math.max(0, 1 - (t - hopT[k]) * 3)})`}>
                <circle r={44} fill={left > 1 ? GOLD : CORAL} stroke={INK} strokeWidth={5} />
                <W x={0} y={20} s={56} c={INK}>
                  {String(left)}
                </W>
              </g>
            </g>
          )}
          <Poof t={t} a={quiet + 0.2} x={HOPS[4][0]} y={HOPS[4][1]} r={110} n={8} c="#ffffff" />
        </City>
      )}
      {shot === 1 && (
        <Card t={t} a={count} b={inet - 0.15} x={1400} y={170} s={54} c={GOLD}>
          a countdown
        </Card>
      )}
      {shot === 2 && (
        <City t={t} v={v}>
          {/* the lost luggage office, shut for good */}
          <g transform="translate(720 900)" strokeLinejoin="round">
            <ellipse cy={10} rx={220} ry={26} fill="#3b1830" opacity={0.25} />
            <rect x={-180} y={-260} width={360} height={270} rx={14} fill="url(#gPaper)" stroke={INK} strokeWidth={6} />
            <path d="M-210 -250L0 -330L210 -250Z" fill="url(#gPlum)" stroke={INK} strokeWidth={6} />
            <rect x={-170} y={-246} width={340} height={56} rx={8} fill={NAVY} />
            <W x={0} y={-205} s={36} c="#fff">
              LOST LUGGAGE
            </W>
            <rect x={-140} y={-170} width={280} height={170} fill="#c9d4dc" stroke={INK} strokeWidth={5} />
            {[...Array(8)].map((_, i) => (
              <path key={i} d={`M-140 ${-150 + i * 20}H140`} stroke="#8a98a4" strokeWidth={4} />
            ))}
            <g transform={`translate(0 -110) rotate(${sn(t, 1.6) * 8})`}>
              <path d="M-40 -40L0 -70L40 -40" stroke={INK} strokeWidth={4} fill="none" />
              <rect x={-90} y={-40} width={180} height={70} rx={8} fill="#ff6b5a" stroke={INK} strokeWidth={5} />
              <W x={0} y={8} s={38} c="#fff">
                CLOSED
              </W>
            </g>
          </g>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={500 + ((t * 40 + i * 120) % 400)} cy={1000 - Math.abs(sn(t, 0.7, i * 0.3)) * 30} r={14} fill="#c9a46a" opacity={0.7} />
          ))}
        </City>
      )}
      {shot === 2 && (
        <Card t={t} a={lost} x={1250} y={170} s={56} c="#ffffff" r={3}>
          nobody comes back for it
        </Card>
      )}
    </g>
  );
};

/* ---------- 11  So Dadi's phone simply asks ... is called a protocol. ---------- */
const S11: React.FC<T> = ({t}) => {
  const asks = wd(11, 'asks'),
    please = wd(11, 'please'),
    sends = wd(11, 'sends'),
    one = wd(11, 'one'),
    notW = wd(11, 'Not'),
    baby = wd(11, 'baby'),
    proto = wd(11, 'protocol');
  const vl = fly(t, [[L(11) - 0.4, 720, 520, 1.2], [LE(11) + 0.6, 740, 500, 1.26]]);
  const vr = fly(t, [[L(11) - 0.4, 1280, 520, 1.15], [LE(11) + 0.6, 1240, 500, 1.22]]);
  const DX = 420,
    DY = 1040,
    DH = 860;
  const [dpx, dpy] = at('dadi_wait', DX, DY, DH, 690, 336);
  const VX = 1640,
    VY = 1060,
    VH = 900;
  const [vpx, vpy] = at('vir_send', VX, VY, VH, 70, 410);
  const PWd = 130;
  const holeOn = t < one + 0.2;
  // the request flies right, the copy flies left
  const reqP = pr(t, asks + 0.2, please + 0.5, eio);
  const [ax, ay] = proj(vl, dpx, dpy - 140),
    [bx, by] = proj(vr, vpx, vpy - 140),
    [qx, qy] = proj(vr, vpx - 30, vpy + 60);
  const rx = mix(ax, qx, reqP),
    ry = mix(ay, qy, reqP) - Math.sin(reqP * Math.PI) * 260;
  const cpP = pr(t, sends, one + 0.1, eio);
  const cx = mix(bx, ax, cpP),
    cy = mix(by, ay, cpP) - Math.sin(cpP * Math.PI) * 300;
  return (
    <g>
      <Paint />
      <defs>
        <clipPath id="half11L">
          <polygon points="0,0 1010,0 910,1080 0,1080" />
        </clipPath>
        <clipPath id="half11R">
          <polygon points="1010,0 1920,0 1920,1080 910,1080" />
        </clipPath>
      </defs>
      <g clipPath="url(#half11L)">
        <Terrace t={t} v={vl}>
          <Layer v={vl}>
            <TeaTable t={t} x={180} y={800} s={0.85} />
            <g transform="translate(250 790)">
              <path d="M-36 36L0 -8L36 36Z" fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
            </g>
            {t < one + 0.3 ? (
              <Actor t={t} id="dadi_wait" x={DX} y={DY} gh={DH} mood="calm" lx={0.8} ly={-0.2} specs={1} seed={0.4} />
            ) : (
              <Actor t={t} id="dadi_joy" x={DX + 40} y={DY + 20} gh={DH + 20} mood="happy" specs={1} seed={0.4} />
            )}
            {(() => {
              const m = pr(t, one + 0.3, one + 0.9, eio),
                x = mix(dpx, 250, m),
                y = mix(dpy, 800, m) - Math.sin(m * Math.PI) * 120;
              return (
                <Phone id="p11d" x={x} y={y} w={PWd} a={mix(-8, -3, m)} glow={t > one ? 0.4 : 0}>
                  <ChatScreen t={t} photo={1} name="Vir">
                    {holeOn && (
                      <rect x={102 + CHAT_PHOTO.w / 6} y={248 + (3 * CHAT_PHOTO.w) / 6} width={CHAT_PHOTO.w / 6} height={CHAT_PHOTO.w / 6} fill="#fdf7ef" stroke={CORAL} strokeWidth={6} strokeDasharray="12 8" />
                    )}
                    {!holeOn && t < one + 1.2 && <rect x={90 + CHAT_PHOTO.w / 6} y={236 + (3 * CHAT_PHOTO.w) / 6} width={CHAT_PHOTO.w / 6 + 24} height={CHAT_PHOTO.w / 6 + 24} fill="none" stroke={GOLD} strokeWidth={10} opacity={1 - pr(t, one + 0.2, one + 1.2)} />}
                  </ChatScreen>
                </Phone>
              );
            })()}
          </Layer>
        </Terrace>
      </g>
      <g clipPath="url(#half11R)">
        <Suite t={t} v={vr}>
          <Layer v={vr}>
            <Actor t={t} id={t < sends ? 'vir_worry' : 'vir_send'} x={VX} y={VY} gh={VH} mood="happy2" lx={-0.8} ly={-0.2} />
            {t > sends && (
              <Phone id="p11v" x={vpx + 2} y={vpy + 4} w={120} a={-4}>
                <ChatScreen t={t} photo={1} name="Dadi" />
              </Phone>
            )}
          </Layer>
          {t > notW - 0.2 && t < baby + 1.2 && (
            <Layer v={vr}>
              {(() => {
                const up = pr(t, notW - 0.2, notW + 0.4, back) * (1 - pr(t, baby + 0.3, baby + 1.0, ei));
                return (
                  <g transform={`translate(${vpx + 30} ${vpy - 80 - up * 120}) scale(${0.15 + up * 0.5}) rotate(${sn(t, 0.3) * 4})`}>
                    <rect x={-150} y={-190} width={300} height={380} fill="#fff" stroke={INK} strokeWidth={6} />
                    <Photo x={-130} y={-170} w={260} />
                  </g>
                );
              })()}
              <Cross t={t} a={wd(11, 'whole')} b={baby + 1.0} x={vpx + 30} y={vpy - 200} s={70} />
            </Layer>
          )}
        </Suite>
      </g>
      <path d="M1010 -10L910 1090" stroke="#ffffff" strokeWidth={16} />
      <path d="M1010 -10L910 1090" stroke={NAVY} strokeWidth={4} opacity={0.4} />
      {t > asks + 0.1 && reqP < 1 && (
        <g transform={`translate(${rx} ${ry}) rotate(${sn(t, 0.6) * 6})`}>
          <Bubble x={0} y={0} w={330} h={110} tail={[-60, 40]} s={popIn(t, asks + 0.1)}>
            <W x={0} y={16} s={46}>
              846, please?
            </W>
          </Bubble>
        </g>
      )}
      {t > sends && cpP < 1 && <Tile t={t} x={cx} y={cy} s={110} c={EAR % C6} r={Math.floor(EAR / C6)} glow={1} a={cpP * 360} eyes={0.6} />}
      <Card t={t} a={one - 0.2} b={notW} x={1400} y={170} s={52} c={GOLD}>
        just that one
      </Card>
      <Pop t={t} a={proto} x={1010} y={100} s={110} c={GOLD}>
        protocol
      </Pop>
      <Card t={t} a={proto + 0.5} x={1060} y={990} s={44} c="#ffffff">
        this one is called TCP
      </Card>
    </g>
  );
};

/* ---------- 12  One of the first networks ... So it was lo. ---------- */
const REELS: [number, number][] = [[150, 420], [247, 420], [390, 423], [472, 423], [595, 435], [670, 435]];
const S12: React.FC<T> = ({t}) => {
  const arp = wd(12, 'ARPANET'),
    nine = wd(12, 'nineteen'),
    first = wd(12, 'first', 2),
    login = wd(12, 'login'),
    crashed = wd(12, 'crashed'),
    lo = wd(12, 'lo');
  const close = t > first - 0.1;
  const v = !close
    ? fly(t, [[L(12) - 0.4, 420, 470, 1.35], [arp, 700, 470, 1.2], [first - 0.1, 1000, 520, 1.1]])
    : fly(t, [[first - 0.1, 1300, 620, 1.3], [login, 1440, 640, 1.55], [LE(12) + 0.6, 1460, 640, 1.6]]);
  const typed = t < login + 0.2 ? '' : t < login + 0.6 ? 'L' : 'LO';
  const crash = pr(t, crashed, crashed + 0.15);
  const shake = t > crashed && t < crashed + 0.6 ? Math.sin(t * 80) * 10 * (1 - (t - crashed) / 0.6) : 0;
  const stop = t > crashed ? pr(t, crashed, crashed + 1.2, eo) : 0;
  const spin = t < crashed ? t * 260 : crashed * 260 + (t - crashed) * 260 * (1 - stop);
  return (
    <g>
      <Paint />
      <Place id="lab" v={knock(v, t, crashed, 12)} d={0.75}>
        <Shaft t={t} pts="1130,100 1300,100 1500,1080 900,1080" o={0.16} />
        <Shaft t={t} pts="1480,60 1740,60 1960,1080 1300,1080" o={0.14} />
        {REELS.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${spin * (i % 2 ? 1 : -1.2)})`} opacity={0.75}>
            {[0, 1, 2].map((j) => (
              <path key={j} d="M0 -40L0 40" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" transform={`rotate(${j * 60})`} opacity={0.6} />
            ))}
          </g>
        ))}
        {/* a line from the big machines to the terminal, with packets on it */}
        {t > arp - 0.4 && (
          <g>
            <path d="M990 360Q1250 260 1480 600" stroke={INK} strokeWidth={12} fill="none" />
            <path d="M990 360Q1250 260 1480 600" stroke="#ffd23a" strokeWidth={6} fill="none" strokeDasharray={`${1000 * pr(t, arp - 0.4, arp + 0.4)} 2000`} />
            {[0, 1, 2, 3].map((i) => {
              const u = ((t - arp) * 0.5 + i / 4) % 1;
              if (t < arp + 0.4) return null;
              const x = (1 - u) * (1 - u) * 990 + 2 * u * (1 - u) * 1250 + u * u * 1480,
                y = (1 - u) * (1 - u) * 360 + 2 * u * (1 - u) * 260 + u * u * 600;
              return <Tile key={i} x={x} y={y} s={44} c={(i * 2) % C6} r={(i * 3 + 1) % R8} a={sn(t, 1, i * 0.3) * 10} />;
            })}
          </g>
        )}
        {[...Array(16)].map((_, i) => (
          <circle key={i} cx={800 + (i % 8) * 24} cy={490 + Math.floor(i / 8) * 26} r={6} fill={['#ff5a4a', '#ffd23a', '#3ed08a', '#4aa8de'][i % 4]} opacity={t > crashed ? 0.2 : Math.floor(t * 3 + rnd(i) * 3) % 2 ? 1 : 0.3} />
        ))}
      </Place>
      {close && (
        <g transform={`translate(${1060 + shake} 560) scale(${popIn(t, first - 0.1, 0.5)})`}>
          <rect x={-420} y={-300} width={840} height={560} rx={60} fill="url(#gPaper)" stroke={INK} strokeWidth={8} />
          <rect x={-360} y={-250} width={720} height={420} rx={40} fill={crash > 0 ? '#28403a' : '#0f2a22'} stroke={INK} strokeWidth={6} />
          <W x={-300} y={-150} s={44} c="#3ed08a" anchor="start" w={700}>
            {'> SEND:'}
          </W>
          <W x={-300} y={20} s={150} c="#7dffb0" anchor="start" o={0.18 * (1 - crash)}>
            LOGIN
          </W>
          {t > crashed - 0.3 && t < crashed + 0.3 && (
            <W x={-300 + 210 + Math.sin(t * 90) * 12} y={20 + Math.cos(t * 70) * 8} s={150} c="#ff6b5a" anchor="start" o={0.6}>
              G
            </W>
          )}
          <W x={-300} y={20} s={150} c="#7dffb0" anchor="start">
            {typed}
          </W>
          {crash > 0 &&
            [...Array(9)].map((_, i) => (
              <rect key={i} x={-360} y={-250 + ((i * 53 + t * 900) % 420)} width={720} height={10 + rnd(i) * 22} fill="#ffffff" opacity={0.25 * (1 - pr(t, crashed + 0.6, crashed + 1.4))} />
            ))}
          {t > crashed + 0.4 && (
            <W x={0} y={130} s={54} c="#ff6b5a" w={800}>
              CRASH!
            </W>
          )}
          <circle cx={340} cy={220} r={14} fill={crash > 0 ? '#ff5a4a' : '#3ed08a'} />
        </g>
      )}
      <Card t={t} a={arp} b={first - 0.1} x={1300} y={220} s={60} c={GOLD}>
        ARPANET, USA
      </Card>
      <Card t={t} a={nine} b={first - 0.1} x={1300} y={340} s={60} c="#ffffff">
        1969
      </Card>
      <Pop t={t} a={lo} x={1060} y={960} s={130} c={GOLD}>
        lo.
      </Pop>
    </g>
  );
};

/* ---------- 13  Two thousand pieces ... Her glasses are on her head. ---------- */
const S13: React.FC<T> = ({t}) => {
  const doz = wd(13, 'dozen'),
    lostW = wd(13, 'lost'),
    found = wd(13, 'found'),
    sec = wd(13, 'second'),
    shim = wd(13, 'Shimla'),
    appears = wd(13, 'appears'),
    dadi = wd(13, 'Dadi'),
    pat = wd(13, 'patting'),
    glas = wd(13, 'glasses'),
    head = wd(13, 'head');
  const map = t < shim - 0.15;
  const vias = [CITY.Ahmedabad, CITY.Jaipur, CITY.Delhi, CITY.Bhopal, CITY.Nagpur, CITY.Hyderabad, CITY.Chennai, CITY.Kolkata, CITY.Lucknow, CITY.Indore, CITY.Agra, CITY.Varanasi];
  const routes = vias.map((p) => curve([CITY.Mumbai, p, CITY.Shimla]));
  const v = map ? fly(t, [[L(13) - 0.4, 960, 560, 1.06], [sec, 960, 520, 1.12], [shim, 940, 420, 1.3]]) : fly(t, [[shim - 0.15, 560, 520, 1.6], [appears + 0.6, 560, 540, 1.55], [dadi, 560, 560, 1.2], [glas - 0.3, 560, 560, 1.22], [head, 560, 330, 1.6], [LE(13) + 0.6, 560, 330, 1.65]]);
  const k = SKYMAP_M[2] * v.z;
  const clock = Math.min(1, cl((t - L(13)) / (sec - L(13) + 0.2)));
  const snap = pr(t, shim, appears + 0.3, lin);
  const patK = (t - dadi) * 4.2,
    patY = t > dadi ? Math.abs(Math.sin(patK * Math.PI)) * 14 : 0;
  const specs = 1 + pr(t, head + 0.35, head + 1.0, eio);
  return (
    <g>
      <Paint />
      {map ? (
        <SkyMap t={t} v={v}>
          {routes.map((r, i) => (
            <Trail key={i} d={r.d} total={r.total} p={pr(t, L(13) - 0.3 + i * 0.08, doz + 0.4 + i * 0.05)} c={[SKY, SAFF, CORAL, '#9b5de5', '#3ed08a'][i % 5]} w={4 / v.z} o={0.85} />
          ))}
          {routes.map((r, i) =>
            [0, 1, 2].map((j) => {
              const u = ((t - L(13)) * 0.9 + j / 3 + rnd(i) * 0.3) % 1;
              const [x, y] = r.at(u);
              return (
                <g key={i * 3 + j} transform={`translate(${x} ${y}) scale(${1 / k})`}>
                  <Tile x={0} y={0} s={34} c={(i + j * 2) % C6} r={(i * 3 + j) % R8} edge={1} />
                </g>
              );
            }),
          )}
          {t > found - 0.4 &&
            (() => {
              const [x, y] = routes[2].at(pr(t, found - 0.4, sec + 0.2, eo));
              return (
                <g transform={`translate(${x} ${y}) scale(${1 / k})`}>
                  <Tile t={t} x={0} y={0} s={80} c={EAR % C6} r={Math.floor(EAR / C6)} glow={1} eyes={0.6} />
                </g>
              );
            })()}
          <Pin p={CITY.Mumbai} k={k} name="Mumbai" c={SKY} side={-1} />
          <Pin p={CITY.Shimla} k={k} name="Shimla" c={CORAL} side={-1} />
        </SkyMap>
      ) : (
        <Terrace t={t} v={v}>
          <Layer v={v}>
            <TeaTable t={t} x={560} y={676} s={1.3} part="back" />
            <Actor t={t} id="dadi_pat" x={560} y={1060 - patY * 0.4} gh={860} mood={t > head + 1 ? 'happy2' : t > dadi ? 'worry' : 'calm'} ly={t > glas ? -0.6 : 0.7} lx={t > dadi && t < glas ? sn(t, 0.9) * 0.9 : 0} specs={specs} seed={0.7} shadow={0} />
            <TeaTable t={t} x={560} y={676} s={1.3} part="front" />
            {/* the phone on a little stand, between her hands */}
            <g transform="translate(470 720)">
              <path d="M-40 40L0 -10L40 40Z" fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
            </g>
            <Phone id="p13" x={470} y={730} w={110} a={-4} glow={snap > 0.95 ? 0.6 : 0}>
              <ChatScreen t={t} name="Vir">
                <rect x={86} y={232} width={460} height={612} rx={30} fill="#fff" stroke="#e6d4e8" strokeWidth={4} opacity={snap > 0 ? 1 : 0} />
                {[...Array(C6 * R8)].map((_, i) => {
                  const q = cl((snap - (rnd(i * 3) * 0.7 + (i === EAR ? 0.25 : 0))) * 4);
                  if (q <= 0) return null;
                  const c = i % C6,
                    r = Math.floor(i / C6),
                    s0 = 428 / C6;
                  return <Tile key={i} x={102 + (c + 0.5) * s0 + (1 - q) * (rnd(i) - 0.5) * 900} y={248 + (r + 0.5) * s0 - (1 - q) * 700} s={s0 + 0.5} c={c} r={r} edge={0} />;
                })}
              </ChatScreen>
            </Phone>
            {t > appears && t < dadi && <Sparks t={t} n={6} x={380} y={460} w={200} h={260} r={20} c="#fff3a0" />}
            {t > glas && t < head + 0.4 && (() => {
              const [gx, gy] = at('dadi_pat', 560, 1060, 860, 402, 44);
              return (
                <g>
                  <Sparks t={t} n={5} x={gx - 70} y={gy - 60} w={140} h={70} r={20} c="#fff6c0" />
                </g>
              );
            })()}
          </Layer>
        </Terrace>
      )}
      {map && (
        <g transform="translate(1600 920)">
          <rect x={-200} y={-70} width={400} height={130} rx={34} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
          <W x={0} y={22} s={70} c={NAVY}>
            {`${clock.toFixed(2)} s`}
          </W>
        </g>
      )}
      {map && (
        <Card t={t} a={lostW} b={shim - 0.2} x={520} y={980} s={50} c="#ffffff">
          one lost, found again
        </Card>
      )}
      <Card t={t} a={appears} b={dadi} x={1200} y={300} s={60} c={GOLD}>
        whole!
      </Card>
    </g>
  );
};

/* ---------- 14  She sees him first ... He has my nose, they say. ---------- */
const S14: React.FC<T> = ({t}) => {
  const sees = wd(14, 'sees'),
    first = wd(14, 'first'),
    rec = wd(14, 'records'),
    torn = wd(14, 'torn'),
    thrown = wd(14, 'thrown'),
    mumbai = wd(14, 'Mumbai'),
    arrive = wd(14, 'arrive'),
    he = wd(14, 'He'),
    nose = wd(14, 'nose');
  const shot = t < rec - 0.15 ? 0 : t < mumbai - 0.1 ? 1 : t < arrive - 0.2 ? 2 : 3;
  const v0 = fly(t, [[L(14) - 0.4, 560, 520, 1.2], [rec, 600, 500, 1.3]]);
  const DTX = 1100,
    DTY = 1040,
    DTH = 880;
  const [tx, ty] = at('dadi_talk', DTX, DTY, DTH, 64, 262);
  const v1 = fly(t, [[rec - 0.15, 1000, 520, 1.15], [torn, 900, 460, 1.25], [thrown, 860, 430, 1.2], [mumbai, 760, 360, 1.1]]);
  const v2 = fly(t, [[mumbai - 0.1, 960, 420, 1.15], [arrive - 0.2, 960, 780, 1.1]]);
  const v3 = fly(t, [[arrive - 0.2, 1040, 500, 1.15], [nose, 1020, 480, 1.2], [LE(14) + 7, 980, 520, 1.12]]);
  const VX = 1240,
    VY = 1050,
    VH = 940;
  const [vpx, vpy] = at('vir_send', VX, VY, VH, 70, 410);
  // the voice: bars, cut into squares, then flung away
  const cut = pr(t, torn, torn + 0.5);
  const fling = pr(t, thrown, thrown + 1.2, ei);
  const VoicePiece: React.FC<{x: number; y: number; s: number; i: number; a?: number}> = ({x, y, s, i, a = 0}) => (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.12} fill="#fff6e4" stroke={INK} strokeWidth={s * 0.05} />
      <rect x={-s * 0.12} y={-s * (0.15 + 0.25 * Math.abs(Math.sin(i * 1.7)))} width={s * 0.24} height={s * (0.3 + 0.5 * Math.abs(Math.sin(i * 1.7)))} rx={s * 0.12} fill={SAFF} />
    </g>
  );
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <Terrace t={t} v={v0}>
          <Layer v={v0}>
            <TeaTable t={t} x={560} y={676} s={1.3} part="back" />
            <Actor t={t} id="dadi_joy" x={560} y={1060} gh={880} mood="happy" specs={2} seed={0.2} shadow={0} />
            <TeaTable t={t} x={560} y={676} s={1.3} part="front" />
            <g transform="translate(330 720)">
              <path d="M-40 40L0 -10L40 40Z" fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
            </g>
            <Phone id="p14a" x={330} y={730} w={110} a={-4} glow={0.5}>
              <ChatScreen t={t} photo={1} name="Vir" />
            </Phone>
            {[0, 1, 2, 3, 4].map((i) => {
              const q = ((t - sees) * 0.6 + i * 0.2) % 1;
              return t < sees ? null : <path key={i} transform={`translate(${i % 2 ? 780 + i * 30 : 260 + i * 20} ${470 - q * 300}) scale(${2.4 * Math.sin(q * Math.PI)})`} d="M0 6C-14 -6 -8 -16 0 -9C8 -16 14 -6 0 6Z" fill="#ff6b8a" stroke={INK} strokeWidth={1.4} />;
            })}
          </Layer>
          {t > first - 0.1 && (
            <g transform={`translate(1240 330) scale(${popIn(t, first - 0.1)}) rotate(${sn(t, 2) * 4})`}>
              <circle r={92} fill="url(#gSaff)" stroke={INK} strokeWidth={6} />
              <path d="M-40 80L-64 190L-10 160L40 190L20 80Z" fill={CORAL} stroke={INK} strokeWidth={5} />
              <W x={0} y={30} s={84} c="#fff">
                1st
              </W>
            </g>
          )}
        </Terrace>
      )}
      {shot === 1 && (
        <Terrace t={t} v={v1}>
          <Layer v={v1}>
            <Actor t={t} id="dadi_talk" x={DTX} y={DTY} gh={DTH} mood="happy2" lx={-0.7} ly={-0.3} specs={2} seed={0.5} />
            <Phone id="p14b" x={tx + 6} y={ty + 30} w={96} a={-14}>
              <ChatScreen t={t} photo={1} name="Vir">
                <circle cx={300} cy={980} r={60} fill={CORAL} opacity={0.6 + 0.4 * Math.abs(sn(t, 0.6))} />
              </ChatScreen>
            </Phone>
            {t > rec && cut < 1 && <Wave t={t} x0={tx - 520} x1={tx - 80} y={ty - 120} h={170} n={20} p={pr(t, rec, rec + 1.5)} />}
            {t > torn &&
              [...Array(20)].map((_, i) => {
                const x0 = mix(tx - 520, tx - 80, i / 19),
                  y0 = ty - 120,
                  ox = (rnd(i) - 0.5) * 30 * cut,
                  x = x0 + ox - fling * (700 + rnd(i * 3) * 700),
                  y = y0 + (rnd(i * 5) - 0.5) * 40 * cut - fling * (500 + rnd(i * 7) * 600);
                return <VoicePiece key={i} x={x} y={y} s={56 * cut} i={i} a={(rnd(i) - 0.5) * 30 * cut + fling * 200 * (rnd(i * 2) - 0.5)} />;
              })}
            {t > torn - 0.2 && t < thrown && <Scissors x={mix(tx - 80, tx - 520, pr(t, torn - 0.2, torn + 0.6, lin))} y={ty - 120} s={0.7} a={180} open={Math.abs(Math.sin(t * 14))} />}
          </Layer>
          <Card t={t} a={torn} b={mumbai} x={700} y={930} s={52} c={GOLD}>
            her voice, in packets
          </Card>
        </Terrace>
      )}
      {shot === 2 && (
        <g>
          <Place id="skyline" v={v2} d={0.6} />
          <Clouds t={t} y={300} n={4} c="#ffffff" o={0.4} v={30} s={1.6} />
          {[...Array(40)].map((_, i) => {
            const d = t - (mumbai - 0.3) - rnd(i) * 0.4;
            if (d < 0) return null;
            const x = 1700 - d * 520 + (rnd(i * 3) - 0.5) * 600,
              y = -100 + d * 520 + rnd(i * 5) * 200;
            return <VoicePiece key={i} x={x} y={y} s={44 + rnd(i) * 26} i={i} a={sn(t, 1.4, rnd(i)) * 30} />;
          })}
          <Motes t={t} n={24} c="#ffffff" o={0.5} r={3} />
        </g>
      )}
      {shot === 3 && (
        <Suite t={t} v={v3}>
          <Layer v={v3}>
            <Confetti t={t} a={nose + 0.1} x={vpx} y={vpy - 200} n={50} v={1000} g={500} life={3} />
            <Actor t={t} id={t < nose + 1.2 ? 'vir_send' : 'vir_throw'} x={VX} y={VY} gh={VH} mood={t < nose + 1.2 ? 'happy2' : 'happy'} lx={-0.7} ly={-0.3} />
            {t < nose + 1.2 && (
              <Phone id="p14c" x={vpx + 2} y={vpy + 4} w={120} a={-4} glow={0.4}>
                <ChatScreen t={t} photo={1} name="Dadi">
                  <rect x={60} y={880} width={480} height={150} rx={60} fill="#fff" stroke="#e6d4e8" strokeWidth={4} />
                  <circle cx={130} cy={955} r={44} fill={SAFF} />
                  <path d="M118 932L152 955L118 978Z" fill="#fff" />
                  <Wave t={t} x0={200} x1={510} y={955} h={90} n={12} c={PLUM} />
                </ChatScreen>
              </Phone>
            )}
            {[...Array(26)].map((_, i) => {
              const land = arrive - 0.2 + rnd(i) * 0.8,
                q = pr(t, land - 1.0, land, eo);
              if (q >= 1) return null;
              return <VoicePiece key={i} x={mix(400 + rnd(i * 3) * 1000, vpx, q)} y={mix(-100, vpy - 120, q)} s={mix(56, 16, q)} i={i} a={(1 - q) * 120 * (rnd(i) - 0.5)} />;
            })}
          </Layer>
          {/* the same nose */}
          {t > nose - 0.1 && (
            <g transform={`translate(560 430) scale(${popIn(t, nose - 0.1, 0.5)})`}>
              <rect x={-330} y={-200} width={660} height={400} rx={40} fill="#fffaf0" stroke={NAVY} strokeWidth={7} />
              <clipPath id="noseA">
                <circle cx={-160} cy={0} r={150} />
              </clipPath>
              <clipPath id="noseB">
                <circle cx={160} cy={0} r={150} />
              </clipPath>
              <g clipPath="url(#noseA)">
                <svg x={-310} y={-150} width={300} height={300} viewBox="150 180 300 300">
                  <use href="#babyArt" />
                </svg>
              </g>
              <g clipPath="url(#noseB)">
                <rect x={10} y={-150} width={300} height={300} fill="#cfeaf8" />
                {(() => {
                  const gh = 1500,
                    k = gh / 1326;
                  return (
                    <g>
                      <Actor t={t} id="dadi_talk" x={160 - (318 - 337) * k} y={10 + (1328 - 132) * k} gh={gh} mood="happy" specs={2} shadow={0} />
                      <g transform={`translate(${154} ${10 + 34 * k}) scale(${0.55 * k}) translate(-300 -367)`}>
                        <path d="M300 345q-22 34 -8 44q8 6 16 0q14 -10 -8 -44" fill="#c27650" stroke="#8a4a30" strokeWidth={4} strokeLinejoin="round" />
                        <ellipse cx={294} cy={372} rx={5} ry={4} fill="#fff" opacity={0.6} />
                      </g>
                    </g>
                  );
                })()}
              </g>
              <circle cx={-160} cy={0} r={150} fill="none" stroke={INK} strokeWidth={6} />
              <circle cx={160} cy={0} r={150} fill="none" stroke={INK} strokeWidth={6} />
              <path d="M0 18C-30 -8 -16 -34 0 -18C16 -34 30 -8 0 18Z" fill="#ff6b8a" stroke={INK} strokeWidth={3} transform={`scale(${1.4 + 0.2 * Math.abs(sn(t, 0.8))})`} />
              <Sparks t={t} n={3} x={-200} y={-10} w={80} h={60} r={16} c="#fff3a0" />
              <Sparks t={t + 0.7} n={3} x={110} y={20} w={80} h={60} r={16} c="#fff3a0" />
            </g>
          )}
          <Recap
            t={t}
            a={LE(14) + 1.4}
            rows={[
              'Circuit switching books one line for a call.',
              'Data is cut into numbered, addressed packets.',
              'Routers send each packet on by the best road.',
              'Packets travel apart; the phone sorts them.',
              'A lost packet is asked for again: TCP.',
            ]}
          />
        </Suite>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, from: ['#ffd23a', 960, 540]},
  {C: S3, from: ['#bfe8ff', 960, 600]},
  {C: S4, k: 'dis'},
  {C: S5, from: ['#bfe8ff', 960, 500]},
  {C: S6, k: 'cut'},
  {C: S7, from: ['#ffd23a', 1000, 300]},
  {C: S8, k: 'dis'},
  {C: S9, k: 'zoom'},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#ffd23a', 960, 540]},
  {C: S12, from: ['#f39a1e', 960, 540]},
  {C: S13, k: 'dis'},
  {C: S14, k: 'dis'},
];
