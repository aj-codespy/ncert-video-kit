// "Why Is Your Photo So Dull?"  One scene per line of script.txt.
import React from 'react';
import timing from '@film/data/timing.json';
import {held, Bg, Confetti, Cross, Glow, L, LE, Layer, Motes, Pic, Place, Poof, Recap, Spark, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  APRICOT,
  Birds,
  Boat,
  Corners,
  EyeBall,
  GOLDC,
  Glints,
  Goat,
  Homage,
  INK,
  IVORY,
  Kabir,
  LakePhoto,
  Lamp,
  LightFrame,
  NAVY,
  Nani,
  PLUM,
  Paint,
  Passport,
  Phone,
  Plaque,
  Print,
  ROSE,
  Shade,
  Shafts,
  Shout,
  Staff,
  TURQ,
  Thirds,
  Word,
  hand,
  lantern,
  lin,
  popIn,
} from './cast';

type T = {t: number};
const lines = timing.lines as {text: string}[];

/* ---------- small helpers ---------- */
/** a white flash at a cut */
const Flash: React.FC<{t: number; a: number; d?: number; c?: string}> = ({t, a, d = 0.35, c = '#fffaf0'}) =>
  t < a || t > a + d ? null : <rect x={-50} y={-50} width={2020} height={1180} fill={c} opacity={1 - (t - a) / d} />;
/** drains colour from what is under it */
const Drain: React.FC<{p: number}> = ({p}) => (p <= 0 ? null : <rect x={-100} y={-100} width={2120} height={1280} fill="#9a9090" opacity={p} style={{mixBlendMode: 'saturation'}} />);
/** a ring that pulses round something being named */
const Ring: React.FC<{t: number; a: number; x: number; y: number; r: number; c?: string; b?: number}> = ({t, a, x, y, r, c = '#fff6c8', b = 1e9}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back),
    out = pr(t, b - 0.25, b, ei);
  return (
    <g opacity={1 - out}>
      <Glow x={x} y={y} r={r * 1.6} c="#fff2b0" o={0.55 * p} />
      <circle cx={x} cy={y} r={r * p} fill="none" stroke={c} strokeWidth={9} />
      <circle cx={x} cy={y} r={r * p + 14} fill="none" stroke={c} strokeWidth={3} opacity={0.6} />
    </g>
  );
};

/* Kabir's own elbow, borrowed from his photo pose: the intruder at the edge of his photo */
const Elbow: React.FC<{x: number; y: number; k: number; a?: number; id: string}> = ({x, y, k, a = 0, id}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${-k} ${k}) translate(-440 -456)`}>
    <clipPath id={'el' + id}>
      <path d="M388 352L420 296L545 262L562 300L478 472L388 472Z" />
    </clipPath>
    <g clipPath={`url(#el${id})`}>
      <Pic id="kabir_shoot" x={0} y={0} w={558} />
    </g>
  </g>
);
/* where the things of the busy photo are, on the clutter painting */
const CB = {boat: [905, 642, 0.46] as [number, number, number], goat: [1170, 870, 1.05] as [number, number, number]};
const IT = {boat: [905, 610], palace: [880, 420], balloon: [260, 470], goat: [1190, 790], elbow: [1840, 770]};
/** the busy photo Kabir took first: everything in it, all equally loud */
const BusyPhoto: React.FC<{t: number; id: string; still?: boolean; goat?: any; tilt?: number}> = ({t, id, still, goat = 'calm', tilt = -2.5}) => (
  <g transform={`rotate(${tilt} 960 540) translate(960 540) scale(1.06) translate(-960 -540)`}>
    <Pic id="clutter" x={-96} y={-54} w={2112} />
    <Glints t={still ? 0 : t} y0={540} y1={760} x0={0} x1={1000} n={20} />
    <Boat t={still ? 0 : t} x={CB.boat[0]} y={CB.boat[1]} s={CB.boat[2]} still={still} />
    <Goat t={t} x={CB.goat[0]} y={CB.goat[1]} s={CB.goat[2]} mood={goat} />
    <Elbow x={1800} y={850} k={2.3} a={8} id={id} />
  </g>
);

/* ====================================================================== */
/* 0  This photo is astonishingly dull. And yet Kabir is standing in front of the most beautiful lake ... */
const S0: React.FC<T> = ({t}) => {
  const snap = wd(0, 'photo'),
    dull = wd(0, 'dull'),
    kab = wd(0, 'Kabir') - 0.5,
    lake = wd(0, 'lake'),
    minute = wd(0, 'minute');
  // the phone flies back into his hands
  const KX = 430,
    KY = 1062,
    KH = 760;
  const [hx, hy] = hand('kabir_shoot', KX, KY, KH, 470, 212);
  const back1 = pr(t, kab, kab + 1.5, eio);
  const v = fly(t, [
    [0, 960, 560, 1.1],
    [kab, 960, 560, 1.1],
    [kab + 1.5, 700, 650, 1.3],
    [lake - 0.6, 760, 640, 1.32],
    [lake + 0.7, 1300, 470, 1.45],
    [minute - 0.3, 980, 560, 1.18],
    [LE(0) + 0.6, 900, 580, 1.06],
  ]);
  const [px, py] = proj(v, hx, hy);
  const pw = mix(1520, 60, back1),
    sag = pr(t, dull, dull + 0.7, back),
    slump = t > minute - 0.2;
  return (
    <g>
      <Paint />
      <Place id="ghat" v={v} d={1}>
        <Glints t={t} y0={520} y1={1000} x0={560} x1={1920} n={60} />
        <Shafts t={t} x={330} y={270} o={0.22} />
        <Glow x={330} y={270} r={420} c="#fff1c0" o={0.55 + 0.1 * sn(t, 3)} />
        <Birds t={t} x={300} y={180} n={5} s={1.1} v={22} />
        <Boat t={t} x={1500 - (t - 0) * 9} y={700} s={0.32} row={0.5} glow={0.4} />
        {back1 > 0.02 &&
          (slump ? (
            <g>
              <Kabir t={t} pose="kabir_slump" x={KX + 10} y={KY} gh={KH * 0.985} mood="worry" ly={0.9} lx={0.3} />
              {(() => {
                const [sx, sy] = hand('kabir_slump', KX + 10, KY, KH * 0.985, 262, 432);
                return (
                  <g transform={`translate(${sx} ${sy}) rotate(-16)`}>
                    <rect x={-34} y={-12} width={68} height={24} rx={6} fill="url(#dPhone)" stroke={INK} strokeWidth={2.5} />
                    <rect x={-29} y={-8} width={58} height={16} rx={3} fill="#cfc2b0" />
                  </g>
                );
              })()}
            </g>
          ) : (
            <Kabir t={t} pose="kabir_shoot" x={KX} y={KY} gh={KH} mood={t > lake ? 'calm' : 'worry'} lx={0.6} ly={0.1} o={pr(t, kab + 0.2, kab + 0.9)} />
          ))}
      </Place>
      {back1 < 1 && (
        <g opacity={1 - pr(t, kab + 1.2, kab + 1.5)}>
          {back1 < 0.05 && <rect x={-50} y={-50} width={2020} height={1180} fill="#fff4e4" opacity={0.25} />}
          <Phone id="p0" x={mix(960 + sn(t, 3.1) * 10, px, back1)} y={mix(560 + sn(t, 2.3) * 8, py, back1) + sag * 30 * (1 - back1)} w={pw} a={mix(-2 + sag * 5, -8, back1)} flash={snap < t ? 1 - pr(t, snap, snap + 0.5) : 0}>
            <BusyPhoto t={t} id="b0" still={t > snap} goat={t > dull + 0.2 && t < dull + 1.6 ? 'yawn' : 'calm'} />
            <Drain p={0.65 * sag} />
            {t < snap && <Corners x={360} y={200} w={1200} h={680} o={0.8} s={8} />}
          </Phone>
        </g>
      )}
      <Motes t={t} n={34} c="#fff0c0" o={0.55} r={4} />
      <Word t={t} a={dull} b={kab + 0.4} x={960} y={150} s={120} c="#9a8a90">
        dull.
      </Word>
    </g>
  );
};

/* 1  His phone is new. The light is perfect. His grandmother ... looks at the screen for a long time. Lovely, she says. Who is it about? */
const S1: React.FC<T> = ({t}) => {
  const isnew = wd(1, 'new'),
    perfect = wd(1, 'perfect'),
    gran = wd(1, 'His', 2) - 0.15,
    looks = wd(1, 'looks') - 0.1,
    lovely = wd(1, 'Lovely'),
    who = wd(1, 'Who', 2) - 0.15;
  const s1 = t < gran,
    s2 = t >= gran && t < looks,
    s3 = t >= looks && t < who;
  const glint = pr(t, isnew - 0.1, isnew + 0.7, lin);
  return (
    <g>
      <Paint />
      {s1 && (() => {
        const v = fly(t, [
          [L(1) - 0.4, 1240, 520, 1.5],
          [perfect - 0.4, 1180, 500, 1.45],
          [gran, 700, 330, 1.35],
        ]);
        const p = pr(t, perfect - 0.2, perfect + 0.5);
        return (
          <g>
            <Place id="ghat" v={v} d={0.8}>
              <Glints t={t} y0={520} y1={1000} x0={560} x1={1920} n={70} />
              <Shafts t={t} x={330} y={270} o={0.18 + p * 0.25} />
              <Glow x={330} y={270} r={500 + p * 200} c="#fff1c0" o={0.6 + p * 0.3} />
            </Place>
            {/* a turntable of light under the new phone */}
            <ellipse cx={960} cy={800} rx={560} ry={70} fill="#fff4d8" opacity={0.45} />
            <Glow x={960} y={560} r={700} c="#fff6dc" o={0.5} />
            <Phone id="p1" x={960 + sn(t, 4) * 8} y={560 + sn(t, 2.6) * 8} w={1120} a={mix(-9, 5, pr(t, L(1) - 0.3, gran, lin))} glint={glint}>
              <BusyPhoto t={t} id="b1" still />
            </Phone>
            {[0, 1, 2].map((i) => (
              <Spark key={i} x={[520, 1420, 1330][i]} y={[340, 330, 790][i]} r={46 * Math.max(0, Math.sin(pr(t, isnew - 0.1 + i * 0.2, isnew + 0.6 + i * 0.2) * Math.PI))} />
            ))}
            <Spark x={700} y={300} r={70 * Math.max(0, Math.sin(p * Math.PI))} />
            <Word t={t} a={isnew - 0.1} b={perfect - 0.3} x={1500} y={190} s={96} c={ROSE} r={8}>
              NEW
            </Word>
          </g>
        );
      })()}
      {(s2 || s3) && (() => {
        // the steps: Nani walks in with his phone; he waits
        const NX = s3 ? 1060 : mix(1500, 1130, pr(t, gran, gran + 0.9, eo)),
          NY = 1076,
          GH = s3 ? 1440 : 720,
          KX = 690;
        const cv = s2
          ? fly(t, [
              [gran, 900, 640, 1.06],
              [looks, 980, 600, 1.12],
            ])
          : fly(t, [
              [looks, 1000, 470, 1.04],
              [who, 1020, 440, 1.1],
            ]);
        const [ex, ey] = hand('nani_look', NX, s3 ? 1480 : NY, GH, 210, 192);
        const tl = s3 ? pr(t, looks, lovely, lin) : 0; // the long look: the light drops
        return (
          <g>
            <Place id="ghat" v={cv} d={s3 ? 0.45 : 1}>
              <Glints t={t} y0={520} y1={1000} x0={560} x1={1920} n={60} />
              <Glow x={330} y={270 + tl * 60} r={460} c="#fff1c0" o={0.6} />
              {s2 && (
                <g>
                  <Kabir t={t} pose="kabir_slump" x={KX} y={NY} gh={720} mood="worry" lx={0.8} ly={0.3} />
                  <Nani t={t} pose="nani_look" x={NX} y={NY} gh={720} lx={-0.5} ly={0.7} a={sn(t, 0.5) * (t < gran + 0.9 ? 2 : 0)} />
                </g>
              )}
              {s3 && (
                <g>
                  {/* the goat wanders through behind them during the long look */}
                  <Goat t={t} x={mix(-200, 2200, pr(t, looks, lovely + 0.4, lin))} y={1068} s={1.7} walk={1} mood={t > lovely - 0.6 ? 'shock' : 'calm'} />
                </g>
              )}
            </Place>
            {s3 && (
              <Layer v={cv}>
                <Nani t={t} pose="nani_look" x={NX} y={1480} gh={GH} lx={t > lovely ? 0.1 : -0.5} ly={t > lovely ? 0 : 0.7} happy={t > lovely && t < lovely + 1.2} shade={false} />
                {/* the tiny photo in both lenses */}
                {[
                  [166, 193, 30],
                  [254, 191, 40],
                ].map(([lx, ly, r], i) => {
                  const [cx, cy] = hand('nani_look', NX, 1480, GH, lx, ly);
                  const k = (GH * 0.9) / 1322;
                  return (
                    <g key={i} opacity={0.4 * (1 - pr(t, lovely - 0.3, lovely))}>
                      <clipPath id={'ln' + i}>
                        <circle cx={cx} cy={cy} r={r * k} />
                      </clipPath>
                      <g clipPath={`url(#ln${i})`}>
                        <g transform={`translate(${cx - r * k * 1.3} ${cy - r * k * 0.7}) scale(${(r * k * 2.6) / 1920})`}>
                          <BusyPhoto t={t} id={'bl' + i} still />
                        </g>
                      </g>
                    </g>
                  );
                })}
              </Layer>
            )}
            {s3 && t > lovely && (
              <g>
                {[0, 1, 2].map((i) => {
                  const q = cl((t - lovely - i * 0.25) / 1.6);
                  if (q <= 0) return null;
                  const [hx, hy] = proj(cv, ex + 230 + i * 70, ey - 40 - q * 260 - i * 30);
                  return (
                    <path
                      key={i}
                      transform={`translate(${hx + sn(t, 1.1, i * 0.3) * 14} ${hy}) scale(${(1.1 - i * 0.2) * Math.sin(Math.min(1, q * 3) * Math.PI * 0.5)})`}
                      d="M0 14C-30 -6 -26 -34 -8 -34C0 -34 0 -26 0 -24C0 -26 0 -34 8 -34C26 -34 30 -6 0 14Z"
                      fill={ROSE}
                      stroke="#fffaf0"
                      strokeWidth={4}
                      opacity={1 - q * q}
                    />
                  );
                })}
              </g>
            )}
            <Motes t={t} n={30} c="#fff0c0" o={0.5} r={4} />
          </g>
        );
      })()}
      {t >= who && (() => {
        // her question hangs over the photo: whom is it about?
        const stops: [number, number][] = [
          [IT.boat[0], IT.boat[1]],
          [IT.palace[0], IT.palace[1]],
          [IT.balloon[0], IT.balloon[1]],
          [IT.goat[0], IT.goat[1]],
          [IT.elbow[0], IT.elbow[1]],
        ];
        const u = (t - who) * 2.6,
          i = Math.floor(u) % 5,
          j = (i + 1) % 5,
          f = eio(cl((u % 1) * 1.6));
        const qx = mix(stops[i][0], stops[j][0], f),
          qy = mix(stops[i][1], stops[j][1], f) - 120 - Math.sin(f * Math.PI) * 90;
        const z = mix(1.14, 1.04, pr(t, who, who + 1.2));
        return (
          <g>
            <g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
              <BusyPhoto t={t} id="b1q" still tilt={-2.5} />
            </g>
            <rect x={-20} y={-20} width={1960} height={1120} fill="none" stroke="#fffaf0" strokeWidth={70} />
            <g transform={`translate(${(qx - 960) * z + 960} ${(qy - 540) * z + 540}) rotate(${sn(t, 0.8) * 8})`}>
              <Glow x={0} y={0} r={120} c="#fffaf0" o={0.8} />
              <text textAnchor="middle" y={50} fontFamily={fontFamily} fontWeight={800} fontSize={150} fill={PLUM} stroke="#fffaf0" strokeWidth={24} paintOrder="stroke" strokeLinejoin="round" opacity={0.4 + 0.6 * Math.abs(sn(t, 0.7))}>
                ?
              </text>
            </g>
          </g>
        );
      })()}
      <Flash t={t} a={gran} />
      <Flash t={t} a={looks} d={0.25} />
      <Flash t={t} a={who} d={0.25} />
    </g>
  );
};

/* 2  Good question. There is a boat, a palace, a balloon, a goat, and somebody's elbow. They are all shouting ... emphasis. Choose one thing, and let it win. */
const S2: React.FC<T> = ({t}) => {
  const boat = wd(2, 'boat'),
    palace = wd(2, 'palace'),
    balloon = wd(2, 'balloon'),
    goat = wd(2, 'goat'),
    elbow = wd(2, 'somebodys'),
    shout = wd(2, 'shouting') - 0.3,
    nobody = wd(2, 'nobody'),
    emph = wd(2, 'emphasis'),
    choose = wd(2, 'Choose'),
    win = wd(2, 'win');
  const v = knock(
    fly(t, [
      [L(2) - 0.4, 960, 540, 1.04],
      [boat - 0.4, 960, 560, 1.1],
      [boat + 0.2, 905, 600, 1.5],
      [palace + 0.2, 860, 450, 1.42],
      [balloon + 0.2, 380, 470, 1.45],
      [goat + 0.2, 1170, 760, 1.5],
      [elbow + 0.2, 1560, 760, 1.4],
      [shout, 960, 540, 1.03],
      [nobody + 0.6, 960, 540, 1.05],
      [emph, 940, 560, 1.1],
      [win - 0.3, 905, 590, 1.5],
      [LE(2) + 0.6, 905, 590, 1.56],
    ]),
    t,
    nobody,
    10,
  );
  const loud = pr(t, shout, shout + 0.3) * (1 - pr(t, nobody - 0.1, nobody + 0.2));
  const shake = loud * 4;
  // the others switch off one by one
  const off = (k: number) => pr(t, choose - 0.3 + k * 0.28, choose + k * 0.28);
  const veil = pr(t, emph - 0.2, emph + 0.4);
  const holes: [number, number, number, number][] = [
    [IT.palace[0], IT.palace[1], 300, off(0)],
    [IT.balloon[0], IT.balloon[1], 230, off(1)],
    [IT.goat[0], IT.goat[1], 200, off(2)],
    [IT.elbow[0], IT.elbow[1], 260, off(3)],
  ];
  const gmood = t > choose + 0.5 ? 'sad' : loud > 0.3 ? 'shout' : t > goat ? 'happy' : 'calm';
  const elbowOut = pr(t, choose + 0.84, choose + 1.4, ei);
  return (
    <g>
      <Paint />
      <g transform={`translate(${Math.sin(t * 53) * shake} ${Math.cos(t * 47) * shake})`}>
        <Place id="clutter" v={v} d={1}>
          <Glints t={t} y0={540} y1={760} x0={0} x1={1000} n={26} />
          <Boat t={t} x={CB.boat[0]} y={CB.boat[1]} s={CB.boat[2]} glow={t > win ? 1 : 0.6} brave={t > win ? 1 : 0} />
          <Goat t={t} x={CB.goat[0]} y={CB.goat[1]} s={CB.goat[2]} mood={gmood} look={t > goat && t < shout ? 0.6 : 0} />
          <Elbow x={1800 + elbowOut * 500} y={850 + sn(t, 1.3) * 6} k={2.3} a={8} id="s2" />
          {/* the dimming veil: every hole closes but the boat's */}
          {veil > 0 && (
            <g>
              <mask id="m2" maskUnits="userSpaceOnUse" x={-200} y={-200} width={2400} height={1500}>
                <rect x={-200} y={-200} width={2400} height={1500} fill="#fff" />
                <defs>
                  <radialGradient id="h2">
                    <stop offset=".55" stopColor="#000" />
                    <stop offset="1" stopColor="#000" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx={CB.boat[0] + 20} cy={CB.boat[1] - 30} r={150 + 12 * sn(t, 1.5)} fill="url(#h2)" />
                {holes.map(([x, y, r, o], i) => (
                  <circle key={i} cx={x} cy={y} r={r * (1 - o)} fill="url(#h2)" />
                ))}
              </mask>
              <g mask="url(#m2)" opacity={veil}>
                <rect x={-200} y={-200} width={2400} height={1500} fill="#e9e0f4" opacity={0.62} />
                <rect x={-200} y={-200} width={2400} height={1500} fill="#888" opacity={0.7} style={{mixBlendMode: 'saturation'}} />
              </g>
            </g>
          )}
          <Ring t={t} a={boat} b={palace} x={IT.boat[0]} y={IT.boat[1]} r={120} />
          <Ring t={t} a={palace} b={balloon} x={IT.palace[0]} y={IT.palace[1]} r={230} />
          <Ring t={t} a={balloon} b={goat} x={IT.balloon[0]} y={IT.balloon[1]} r={170} />
          <Ring t={t} a={goat} b={elbow} x={IT.goat[0]} y={IT.goat[1]} r={140} />
          <Ring t={t} a={elbow} b={shout} x={IT.elbow[0]} y={IT.elbow[1]} r={150} />
          {/* everything shouts */}
          <Shout t={t} x={IT.boat[0] + 70} y={IT.boat[1] - 60} s={1.5} a={-20} on={loud} seed={0.1} />
          <Shout t={t} x={IT.palace[0] + 120} y={IT.palace[1] - 150} s={1.9} a={-10} on={loud} seed={0.4} />
          <Shout t={t} x={IT.balloon[0] + 60} y={IT.balloon[1] - 210} s={1.8} a={-30} on={loud} seed={0.7} />
          <Shout t={t} x={IT.goat[0] + 100} y={IT.goat[1] - 90} s={1.6} a={-15} on={loud} seed={0.2} />
          <Shout t={t} x={IT.elbow[0] - 180} y={IT.elbow[1] - 180} s={1.8} a={200} on={loud} seed={0.9} />
          {t > nobody - 0.1 && t < nobody + 0.9 && <Poof t={t} a={nobody - 0.1} x={960} y={380} r={420} n={18} c="#fff6e8" />}
          {/* the winner */}
          {t > win - 0.1 && (
            <g transform={`translate(${CB.boat[0] + 10} ${CB.boat[1] - 150 + sn(t, 1.2) * 6}) scale(${popIn(t, win - 0.1, 0.45) * 0.7})`} stroke={INK} strokeWidth={3}>
              <path d="M-26 20L-46 96L-20 82L-6 104L6 30Z" fill={ROSE} />
              <path d="M26 20L46 96L20 82L6 104L-6 30Z" fill={TURQ} />
              {[...Array(12)].map((_, i) => (
                <circle key={i} cx={Math.cos((i / 12) * Math.PI * 2) * 52} cy={Math.sin((i / 12) * Math.PI * 2) * 52} r={16} fill={GOLDC} />
              ))}
              <circle r={50} fill="url(#dGold)" />
              <Txt x={0} y={18} s={52} c={INK}>
                1
              </Txt>
            </g>
          )}
        </Place>
      </g>
      <Sparks t={t} n={t > win ? 10 : 0} x={720} y={420} w={420} h={300} />
      <Confetti t={t} a={win} x={960} y={420} n={40} v={900} life={1.2} />
      {t > wd(2, 'picture') - 0.2 && t < choose && (
        <Corners
          x={mix(40, 160, pr(t, wd(2, 'picture') - 0.2, choose))}
          y={mix(30, 100, pr(t, wd(2, 'picture') - 0.2, choose))}
          w={mix(1840, 1600, pr(t, wd(2, 'picture') - 0.2, choose))}
          h={mix(1020, 880, pr(t, wd(2, 'picture') - 0.2, choose))}
          s={9}
          o={popIn(t, wd(2, 'picture') - 0.2)}
        />
      )}
      <Word t={t} a={emph} b={win - 0.2} x={960} y={150} s={120} c={PLUM}>
        emphasis
      </Word>
    </g>
  );
};

/* 3  He chooses the boat. He puts it exactly in the middle. Now it is clear. ... passport photo. So how do you make a still picture feel alive? */
const S3: React.FC<T> = ({t}) => {
  const chooses = wd(3, 'chooses'),
    mid = wd(3, 'exactly'),
    clear = wd(3, 'clear'),
    also = wd(3, 'also') - 0.2,
    pass = wd(3, 'passport'),
    so = wd(3, 'So') - 0.1,
    alive = wd(3, 'alive');
  const A = t < also,
    B = t >= also && t < so;
  // the boat glides in, is tapped, then is shoved to dead centre
  const bx = kf(t, [
      [L(3) - 0.4, 1500],
      [chooses + 0.4, 1240],
      [mid - 0.1, 1220],
      [mid + 0.7, 960],
    ]),
    by = kf(t, [
      [L(3) - 0.4, 820],
      [mid - 0.1, 800],
      [mid + 0.7, 600],
    ]),
    bs = kf(t, [
      [mid - 0.1, 0.55],
      [mid + 0.7, 0.62],
    ]);
  const v = fly(t, [
    [L(3) - 0.4, 1100, 600, 1.15],
    [mid, 1100, 600, 1.1],
    [clear, 960, 560, 1.02],
    [also, 960, 560, 1.03],
  ]);
  const centred = t > mid + 0.7;
  return (
    <g>
      <Paint />
      {A && (
        <g>
          <Place id="lake" v={v} d={1}>
            <Glints t={t} y0={600} y1={1060} n={60} />
            <Boat t={t} x={bx} y={by} s={bs} row={centred ? 0 : 0.6} wake={centred ? 0 : 0.6} still={false} />
          </Place>
          {/* the camera's screen: a focus square, then dead-centre marks */}
          <g opacity={0.95}>
            {t > chooses && t < mid + 0.2 && (
              <g transform={`translate(${proj(v, bx + 30, by - 60)[0]} ${proj(v, bx + 30, by - 60)[1]}) scale(${mix(1.6, 1, pr(t, chooses, chooses + 0.3, back))})`}>
                <rect x={-150} y={-90} width={300} height={180} fill="none" stroke="#ffe36a" strokeWidth={6} />
              </g>
            )}
            {t > mid && <Corners x={mix(200, 700, pr(t, mid, mid + 0.6, eo))} y={mix(120, 380, pr(t, mid, mid + 0.6, eo))} w={mix(1520, 520, pr(t, mid, mid + 0.6, eo))} h={mix(840, 320, pr(t, mid, mid + 0.6, eo))} s={7} />}
            {t > mid && (
              <g stroke="#fff" strokeWidth={3} opacity={0.6 * pr(t, mid + 0.4, mid + 0.8)}>
                <path d="M960 60V1020M60 540H1860" strokeDasharray="10 14" />
              </g>
            )}
          </g>
          {t > clear && (
            <g transform={`translate(1480 240) scale(${popIn(t, clear)})`} stroke={INK} strokeWidth={5}>
              <circle r={62} fill={TURQ} />
              <path d="M-26 2L-6 22L28 -18" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
          {/* a 3x3 of red dots blinking: REC */}
          <g transform="translate(140 110)">
            <circle r={16} fill="#e5484d" opacity={0.5 + 0.5 * Math.abs(sn(t, 1.2))} />
          </g>
        </g>
      )}
      {B && (() => {
        // the view shrinks into a passport page and is stamped
        const p = pr(t, also, also + 0.9, eio),
          stamp = pr(t, wd(3, 'photo') + 0.05, wd(3, 'photo') + 0.3, eo);
        const cv = knock(
          fly(t, [
            [also, 960, 540, 1.02],
            [so, 1000, 520, 1.08],
          ]),
          t,
          wd(3, 'photo') + 0.25,
          12,
        );
        return (
          <g>
            <Place id="ghat" v={cv} d={0.5}>
              <Glints t={t} y0={520} y1={1000} x0={560} x1={1920} n={40} />
            </Place>
            <rect x={-40} y={-40} width={2000} height={1160} fill="#fff4e8" opacity={0.35} />
            <Layer v={cv}>
              <Passport t={t} x={mix(960 + 210 * 4.2, 1000, p)} y={mix(540 + 10 * 4.2, 560, p)} s={Math.exp(mix(Math.log(4.2), Math.log(1.15), p))} a={mix(0, -4, p)} stamp={stamp}>
                <g transform="translate(-350 -190) scale(0.333)">
                  <g transform="translate(-540 -10) scale(1)">
                    <LakePhoto t={t} bx={960} by={600} bs={0.62} still />
                    <Corners x={700} y={380} w={520} h={320} s={7} />
                  </g>
                </g>
              </Passport>
              {/* a fly lands: nothing else moves */}
              {(() => {
                const ft = cl((t - (pass - 0.6)) / 1.6),
                  fx = mix(1600, 820, ft) + Math.sin(t * 9) * 40 * (1 - ft),
                  fy = mix(200, 470, ft) + Math.cos(t * 11) * 30 * (1 - ft),
                  wings = ft < 1 ? Math.abs(Math.sin(t * 60)) : 0.3;
                return t < pass - 0.6 ? null : (
                  <g transform={`translate(${fx} ${fy})`} stroke={INK} strokeWidth={2}>
                    <ellipse cx={-8} cy={-8} rx={12} ry={5 + 8 * wings} fill="#fff" opacity={0.7} />
                    <ellipse cx={8} cy={-8} rx={12} ry={5 + 8 * wings} fill="#fff" opacity={0.7} />
                    <ellipse rx={11} ry={8} fill="#3a3040" />
                    <circle cx={10} cy={-2} r={6} fill="#7a2030" />
                  </g>
                );
              })()}
            </Layer>
          </g>
        );
      })()}
      {t >= so && (() => {
        // on the steps: he sighs over a picture that will not move; she arrives with an idea
        const cv = fly(t, [
          [so, 760, 640, 1.3],
          [alive, 860, 620, 1.18],
          [LE(3) + 0.6, 900, 610, 1.12],
        ]);
        const nin = pr(t, alive - 0.8, alive + 0.1, eo);
        return (
          <g>
            <Place id="ghat" v={cv} d={1}>
              <Glints t={t} y0={520} y1={1000} x0={560} x1={1920} n={40} />
              <Glow x={330} y={270} r={460} c="#fff1c0" o={0.6} />
              <Kabir t={t} pose="kabir_slump" x={600} y={1076} gh={760} mood={t > alive ? 'shock' : 'worry'} lx={t > alive ? 0.9 : 0.2} ly={t > alive ? 0 : 0.9} />
              {nin > 0 && <Nani t={t} pose="nani_frame" x={mix(1500, 1080, nin)} y={1076} gh={760} lx={-0.4} a={(1 - nin) * 6} />}
            </Place>
            {/* his sigh: a slow little cloud */}
            {t < alive - 0.4 && (
              <g opacity={pr(t, so + 0.3, so + 0.8) * (1 - pr(t, alive - 0.8, alive - 0.4))}>
                {[0, 1, 2].map((i) => (
                  <circle key={i} cx={proj(cv, 700 + i * 30, 380 - i * 40 - (t - so) * 30)[0]} cy={proj(cv, 700 + i * 30, 380 - i * 40 - (t - so) * 30)[1]} r={14 + i * 8} fill="#fffaf0" opacity={0.7} />
                ))}
              </g>
            )}
            <Word t={t} a={wd(3, 'alive') - 0.1} x={900} y={160} s={110} c={TURQ}>
              alive?
            </Word>
          </g>
        );
      })()}
      <Flash t={t} a={so} d={0.3} />
    </g>
  );
};


/* 4  She divides the screen into three, across and down. Now slide the boat to where two lines cross. Look. ... somewhere to go. */
const S4: React.FC<T> = ({t}) => {
  const screen = wd(4, 'screen'),
    across = wd(4, 'across'),
    down = wd(4, 'down'),
    slide = wd(4, 'slide'),
    cross = wd(4, 'cross'),
    look = wd(4, 'Look'),
    open = wd(4, 'open'),
    sudden = wd(4, 'Suddenly'),
    go = wd(4, 'go');
  // her finger frame grows into the whole screen
  const NX = 1080,
    NY = 1076,
    NG = 760;
  const v0 = fly(t, [
    [L(4) - 0.4, 900, 610, 1.12],
    [screen - 0.3, 1000, 520, 1.3],
  ]);
  const [f1x, f1y] = proj(v0, ...hand('nani_frame', NX, NY, NG, 150, 90));
  const [f2x, f2y] = proj(v0, ...hand('nani_frame', NX, NY, NG, 430, 310));
  const g = pr(t, L(4) + 0.5, screen + 0.5, eio);
  const fx = mix((f1x + f2x) / 2, 960, g),
    fy = mix((f1y + f2y) / 2, 540, g),
    fw = mix(Math.abs(f2x - f1x), 1920, g),
    fh = mix(Math.abs(f2y - f1y), 1080, g);
  // the boat: from dead centre to the crossing at the lower left, then it sets off
  const bx = kf(t, [
      [slide - 0.1, 960],
      [cross, 640],
    ]) + Math.max(0, t - sudden) * 70,
    by = kf(t, [
      [slide - 0.1, 600],
      [cross, 720],
    ]);
  const v = knock(
    fly(t, [
      [screen, 960, 540, 1.02],
      [look - 0.1, 960, 540, 1.02],
      [look + 0.5, 760, 640, 1.22],
      [open, 900, 640, 1.2],
      [sudden, 1120, 640, 1.18],
      [LE(4) + 0.6, 1300, 620, 1.12],
    ]),
    t,
    cross,
    8,
  );
  const lines = 1 - pr(t, open - 0.4, open + 0.3);
  const path = pr(t, open - 0.1, water(4) + 0.5);
  function water(i: number) {
    return wd(i, 'water');
  }
  return (
    <g>
      <Paint />
      <Place id="ghat" v={v0} d={1}>
        <Glints t={t} y0={520} y1={1000} x0={560} x1={1920} n={40} />
        <Kabir t={t} pose="kabir_slump" x={600} y={1076} gh={760} mood="shock" lx={0.9} />
        <Nani t={t} pose="nani_frame" x={NX} y={NY} gh={NG} lx={-0.1} />
      </Place>
      <clipPath id="c4">
        <rect x={fx - fw / 2} y={fy - fh / 2} width={fw} height={fh} />
      </clipPath>
      <g clipPath="url(#c4)">
        <Place id="lake" v={v} d={1}>
          <Glints t={t} y0={600} y1={1060} n={70} />
          {path > 0 && (
            <g opacity={path}>
              <defs>
                <linearGradient id="g4" x1="0" x2="1">
                  <stop offset="0" stopColor="#fff6c8" stopOpacity=".0" />
                  <stop offset=".2" stopColor="#fff6c8" stopOpacity=".75" />
                  <stop offset="1" stopColor="#fff6c8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`M${bx + 120} ${by - 10}L1980 ${by - 70}L1980 ${by + 70}L${bx + 120} ${by + 26}Z`} fill="url(#g4)" />
              <Glints t={t * 1.4} y0={by - 50} y1={by + 50} x0={bx + 150} x1={1920} n={30} c="#ffffff" seed={4} />
            </g>
          )}
          <Boat t={t} x={bx} y={by} s={0.56} row={t > sudden ? 1 : 0.15} wake={pr(t, sudden, sudden + 0.6)} glow={0.7} />
          <Thirds t={t} q={pr(t, across - 0.1, across + 0.6)} p={pr(t, down - 0.1, down + 0.6)} hot={t > cross ? 2 : -1} o={lines} />
          {/* breeze */}
          {t > sudden &&
            [0, 1, 2, 3].map((i) => {
              const q = (t * 0.7 + i / 4) % 1;
              return <path key={i} d={`M${200 + q * 1700} ${300 + i * 90}q60 -20 120 0t120 0`} stroke="#fffaf0" strokeWidth={4} fill="none" opacity={Math.sin(q * Math.PI) * 0.6} strokeLinecap="round" />;
            })}
        </Place>
      </g>
      {g < 1 && <LightFrame x={fx} y={fy} w={fw} h={fh} s={mix(6, 16, g)} />}
      {t > slide && t < cross + 0.3 && (
        <g opacity={1 - pr(t, cross, cross + 0.3)}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${proj(v, bx + 220 + i * 30, by - 40)[0]} ${proj(v, bx + 220, by - 60 + i * 30)[1]}h${90 - i * 20}`} stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
          ))}
        </g>
      )}
      <Word t={t} a={go - 0.4} x={1300} y={200} s={100} c={TURQ} r={-3}>
        somewhere to go
      </Word>
      <Motes t={t} n={24} c="#fff6d0" o={0.5} r={3.5} />
    </g>
  );
};

/* 5  That empty water is not wasted. Artists call it negative space. It is like silence in music. The more of it you leave, the smaller and braver the boat becomes. */
/* Nani's easel: the canvas in the studio painting, as an affine map from a 333 x 395 box */
const CANVAS = 'matrix(1 -0.036 0.008 0.97 1265 345)';
const S5: React.FC<T> = ({t}) => {
  const empty = wd(5, 'empty'),
    wasted = wd(5, 'wasted'),
    neg = wd(5, 'negative'),
    silence = wd(5, 'silence'),
    music = wd(5, 'music'),
    more = wd(5, 'more'),
    braver = wd(5, 'braver');
  const shrink = pr(t, more - 0.2, braver - 0.2, eio);
  const v = fly(t, [
    [L(5) - 0.4, 1330, 560, 1.5],
    [neg - 0.3, 1400, 540, 1.56],
    [silence - 0.3, 1250, 450, 1.3],
    [more - 0.2, 1380, 540, 1.56],
    [braver + 0.3, 1300, 560, 1.32],
    [LE(5) + 0.6, 1280, 560, 1.28],
  ]);
  // on the canvas (photo units): the boat low on the left, then smaller and braver
  const bx = mix(700, 640, shrink),
    by = mix(830, 900, shrink),
    bs = mix(0.8, 0.55, shrink),
    brave = pr(t, braver - 0.1, braver + 0.4, back);
  const gin = pr(t, empty, empty + 1.0, eo),
    hook = pr(t, wasted - 0.2, wasted + 0.5, ei);
  const gx = mix(1600, 1130, gin) + hook * 600,
    gy = 760 - hook * 120;
  const glow = pr(t, neg - 0.3, neg + 0.4) * (1 - pr(t, more, more + 0.6));
  return (
    <g>
      <Paint />
      <Place id="studio" v={v} d={1}>
        <Shafts t={t} x={150} y={60} o={0.3} />
        <Glow x={1430} y={540} r={420} c="#fff6dc" o={0.55} />
        <g transform={CANVAS}>
          <clipPath id="cv5">
            <rect width={333} height={395} />
          </clipPath>
          <g clipPath="url(#cv5)">
            <g transform="scale(0.366) translate(-500 0)">
              <LakePhoto t={t} bx={bx} by={by} bs={bs} row={0.4} wake={0.2} glow={0.6 + brave * 0.4} brave={brave}>
                {glow > 0 && (
                  <g opacity={glow}>
                    <ellipse cx={1060} cy={640} rx={340} ry={380} fill="#c8fff4" opacity={0.3 + 0.06 * sn(t, 2)} />
                    <ellipse cx={1060} cy={640} rx={340} ry={380} fill="none" stroke="#fffaf0" strokeWidth={9} strokeDasharray="30 24" strokeDashoffset={-t * 50} />
                  </g>
                )}
                {t > empty && t < wasted + 0.8 && (
                  <g transform={`translate(${gx} ${gy + sn(t, 1.6) * 10}) rotate(${sn(t, 2.1) * 6 - hook * 20})`}>
                    <ellipse cx={0} cy={0} rx={150} ry={46} fill={ROSE} stroke={INK} strokeWidth={6} />
                    <ellipse cx={0} cy={-8} rx={88} ry={20} fill="#f6b0c0" stroke={INK} strokeWidth={4} />
                    <Goat t={t} x={0} y={-6} s={1.3} mood={hook > 0 ? 'shock' : 'happy'} />
                  </g>
                )}
                {t > wasted - 0.6 && t < wasted + 0.8 && (
                  <g>
                    <path d={`M${1600 - pr(t, wasted - 0.6, wasted - 0.2) * 300 + hook * 600} 200Q${1300 + hook * 600} 200 ${1300 + hook * 600} ${560 - hook * 120}q0 80 70 80`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
                    <path d={`M${1600 - pr(t, wasted - 0.6, wasted - 0.2) * 300 + hook * 600} 200Q${1300 + hook * 600} 200 ${1300 + hook * 600} ${560 - hook * 120}q0 80 70 80`} stroke="#c08040" strokeWidth={16} fill="none" strokeLinecap="round" />
                  </g>
                )}
              </LakePhoto>
            </g>
          </g>
          <rect width={333} height={395} fill="none" stroke="#e8d8b8" strokeWidth={4} />
        </g>
        {brave > 0 && <Sparks t={t} n={6} x={1290} y={560} w={120} h={120} r={10} />}
        {/* the music staff floats on the wall: notes, then a long rest over the empty water */}
        <Staff t={t} x={700} y={290} w={900} p={pr(t, silence - 0.3, silence + 0.4) * (1 - pr(t, more - 0.3, more + 0.2))} rest={pr(t, music - 0.2, music + 0.3, back)} />
        <Nani t={t} pose="nani_point" x={1040} y={1062} gh={700} lx={0.8} ly={0.1} />
      </Place>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#fff8ec" opacity={0.12} />
      <Word t={t} a={neg} b={silence - 0.3} x={proj(v, 1460, 500)[0]} y={proj(v, 1460, 500)[1]} s={72} c={TURQ}>
        negative space
      </Word>
      <Motes t={t} n={24} c="#fff6d0" o={0.5} r={3.5} />
    </g>
  );
};

/* 6  But now the picture feels as if it might tip over. It needs balance. ... One tiny lamp, far away and very bright, can balance a whole boat. */
const S6: React.FC<T> = ({t}) => {
  const tip = wd(6, 'tip'),
    bal = wd(6, 'balance'),
    twin = wd(6, 'twin'),
    side = wd(6, 'side'),
    lamp = wd(6, 'lamp'),
    far = wd(6, 'far'),
    bright = wd(6, 'bright'),
    bal2 = wd(6, 'balance', 2);
  const twinOn = pr(t, twin - 0.1, twin + 0.3, back) * (1 - pr(t, side + 0.2, side + 0.5));
  const lampOn = pr(t, bright - 0.3, bright + 0.3);
  // tilt of the picture about its pivot: negative = down on the boat's side
  const lean = -9 * pr(t, L(6), tip + 0.2, eio);
  const wob = t > tip && t < twin - 0.2 ? sn(t, 0.9) * 1.6 : 0;
  const level = twinOn > 0.5 ? 1 : 0;
  const settle = pr(t, bal2 - 0.3, bal2 + 0.8, back);
  const ang =
    t < twin - 0.1 ? lean + wob : t < side + 0.5 ? mix(lean, 0, pr(t, twin - 0.1, twin + 0.4, back)) : t < bright ? mix(0, -9, pr(t, side + 0.5, side + 1.2, back)) : mix(-9, 0, settle);
  const v = fly(t, [
    [L(6) - 0.4, 960, 560, 1.1],
    [bal, 960, 560, 1.06],
    [lamp - 0.3, 960, 560, 1.06],
    [far + 0.2, 1330, 430, 1.55],
    [bright + 0.4, 1330, 430, 1.6],
    [bal2 - 0.2, 900, 560, 1.06],
    [LE(6) + 0.6, 900, 560, 1.08],
  ]);
  const PW = 1000,
    PX = 1100,
    PY = 470,
    PIV: [number, number] = [1100, 470 + (PW * 9) / 32 + 30];
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={0.5}>
        {[
          [115, 40],
          [1495, 260],
          [1080, 790],
        ].map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={60 + 8 * sn(t, 1.3, i * 0.3)} c="#ffd98a" o={0.7} />
        ))}
        <Nani t={t} pose="nani_sit" x={260} y={1000} gh={700} lx={0.8} ly={-0.3} wide={t > tip && t < bal ? 1 : 0} />
      </Place>
      <Layer v={v}>
        {/* the brass pivot the picture rests on */}
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d={`M${PIV[0]} ${PIV[1]}L${PIV[0] - 70} ${PIV[1] + 130}H${PIV[0] + 70}Z`} fill="url(#dGold)" />
          <rect x={PIV[0] - 110} y={PIV[1] + 128} width={220} height={22} rx={8} fill="#9a5228" />
        </g>
        <Shade x={PIV[0]} y={PIV[1] + 152} w={170} o={0.35} />
        <g transform={`rotate(${ang} ${PIV[0]} ${PIV[1]})`}>
          <Print id="p6" x={PX} y={PY} w={PW}>
            <LakePhoto t={t} bx={520} by={830} bs={0.55} row={0.3} glow={0.7}>
              {twinOn > 0 && (
                <g opacity={twinOn}>
                  <Boat t={t} x={1400} y={830} s={0.55 * twinOn} flip row={0.3} />
                </g>
              )}
              {t > side && t < side + 0.9 && <Poof t={t} a={side + 0.2} x={1400} y={800} r={140} />}
              {t > lamp - 0.2 && (
                <g transform={`translate(1500 562) scale(${popIn(t, lamp - 0.2)})`}>
                  <Lamp t={t} x={0} y={0} s={0.9} on={lampOn} />
                </g>
              )}
            </LakePhoto>
          </Print>
        </g>
        <Cross t={t} a={side - 0.05} b={side + 0.7} x={PX + 260} y={PY - 60} s={70} />
      </Layer>
      <Word t={t} a={bal} b={twin - 0.2} x={1200} y={1000} s={100} c={PLUM}>
        balance
      </Word>
      <Word t={t} a={bal2} x={1200} y={1000} s={100} c={PLUM}>
        balance
      </Word>
      <Motes t={t} n={24} c="#ffe8c0" o={0.45} r={3.5} />
    </g>
  );
};

/* 7  Next, proportion. How big is one thing beside another? From up here ... From down here, the boat is the giant. */
const Bracket: React.FC<{x: number; y0: number; y1: number; p: number; c?: string}> = ({x, y0, y1, p, c = '#fffaf0'}) =>
  p <= 0 ? null : (
    <g opacity={cl(p * 2)} strokeLinecap="round">
      <path d={`M${x} ${y1}L${x} ${mix(y1, y0, p)}M${x - 16} ${y1}h32M${x - 16} ${mix(y1, y0, p)}h32`} stroke={INK} strokeWidth={13} />
      <path d={`M${x} ${y1}L${x} ${mix(y1, y0, p)}M${x - 16} ${y1}h32M${x - 16} ${mix(y1, y0, p)}h32`} stroke={c} strokeWidth={6} />
    </g>
  );
const S7: React.FC<T> = ({t}) => {
  const prop = wd(7, 'proportion'),
    how = wd(7, 'How'),
    up = wd(7, 'up'),
    palace = wd(7, 'palace'),
    giant = wd(7, 'giant'),
    toy = wd(7, 'toy'),
    makes = wd(7, 'makes'),
    lie = wd(7, 'lie'),
    steps = wd(7, 'steps'),
    from2 = wd(7, 'From', 2) - 0.2,
    giant2 = wd(7, 'giant', 2);
  const low = t >= from2;
  // the slide: from the top of the steps to the bottom on his front
  const sl = pr(t, lie - 0.1, steps + 0.2, (x) => x * x);
  const KX0 = 330,
    KY0 = 535,
    KX1 = 640,
    KY1 = 1062;
  const v = knock(
    fly(t, [
      [L(7) - 0.4, 1000, 300, 1.25],
      [how, 1250, 420, 1.3],
      [up - 0.3, 560, 470, 1.3],
      [palace - 0.3, 600, 480, 1.28],
      [palace + 0.5, 1250, 450, 1.35],
      [toy - 0.2, 1030, 600, 1.4],
      [makes, 500, 560, 1.3],
      [lie, 450, 600, 1.2],
      [steps + 0.2, 640, 880, 1.3],
      [from2, 660, 960, 1.5],
    ]),
    t,
    steps + 0.2,
    12,
  );
  const vl = fly(t, [
    [from2, 960, 860, 1.5],
    [giant2 - 0.5, 980, 600, 1.08],
    [LE(7) + 0.6, 980, 580, 1.04],
  ]);
  const squeak = t > toy ? Math.sin(Math.min(1, (t - toy) / 0.5) * Math.PI * 3) * (1 - Math.min(1, (t - toy) / 0.8)) : 0;
  return (
    <g>
      <Paint />
      {!low && (
        <Place id="ghat" v={v} d={1}>
          <Glints t={t} y0={520} y1={1000} x0={560} x1={1920} n={50} />
          <Glow x={330} y={270} r={460} c="#fff1c0" o={0.6} />
          <Birds t={t} x={500} y={160} n={4} v={20} />
          <g transform={`translate(1030 610) scale(${1 + squeak * 0.15} ${1 - squeak * 0.12}) translate(-1030 -610)`}>
            <Boat t={t} x={1030} y={610} s={0.16} row={0.4} />
          </g>
          {t > palace - 0.2 && <Ring t={t} a={palace - 0.1} b={toy - 0.3} x={1420} y={445} r={150} />}
          <Bracket x={1080} y0={398} y1={505} p={pr(t, how, how + 0.5)} />
          <Bracket x={1105} y0={580} y1={615} p={pr(t, how + 0.4, how + 0.9)} />
          <Bracket x={1240} y0={360} y1={505} p={pr(t, giant - 0.2, giant + 0.3)} c={GOLDC} />
          {/* Nani and Kabir at the top of the steps */}
          <Nani t={t} pose="nani_point" x={180} y={540} gh={330} lx={0.7} ly={t > makes ? 0.8 : 0} a={t > makes ? 16 * pr(t, makes, makes + 0.3, back) : 0} />
          {t < lie - 0.1 ? (
            <Kabir t={t} pose="kabir_shoot" x={KX0} y={KY0} gh={330} mood={t > toy ? 'worry' : 'calm'} lx={0.6} />
          ) : (
            <g transform={`rotate(${sl < 1 ? 28 : 0} ${mix(KX0, KX1, sl)} ${mix(KY0, KY1, sl)})`}>
              <Kabir t={t} pose="kabir_lie" x={mix(KX0, KX1, sl)} y={mix(KY0 + 20, KY1, sl)} gh={mix(330, 520, sl)} mood={sl < 1 ? 'shock' : 'happy'} lx={0.7} shade={sl >= 1} />
            </g>
          )}
          {t > lie && t < steps + 0.3 &&
            [0, 1, 2].map((i) => {
              const q = Math.max(0, sl - 0.08 - i * 0.05);
              return <Poof key={i} t={t} a={lie + i * 0.2} x={mix(KX0, KX1, q)} y={mix(KY0, KY1, q)} r={60} n={6} />;
            })}
          <Poof t={t} a={steps + 0.2} x={KX1} y={KY1} r={180} n={12} />
        </Place>
      )}
      {!low && t > up - 0.2 && t < lie - 0.2 && (
        <Phone id="p7" x={1530} y={800} w={540} a={-4} o={pr(t, up - 0.2, up + 0.2) * (1 - pr(t, lie - 0.5, lie - 0.2))}>
          <g transform="translate(-2200 -720) scale(2.4)">
            <Pic id="ghat" x={-96} y={-54} w={2112} />
            <g transform={`translate(1030 610) scale(${1 + squeak * 0.15} ${1 - squeak * 0.12}) translate(-1030 -610)`}>
              <Boat t={t} x={1030} y={610} s={0.16} row={0.4} />
            </g>
          </g>
        </Phone>
      )}
      {low && (
        <g>
          <Place id="low" v={vl} d={1}>
            <Glints t={t} y0={650} y1={1080} n={70} />
            <Bracket x={1680} y0={575} y1={655} p={pr(t, giant2 - 0.3, giant2 + 0.2)} />
          </Place>
          <Layer v={vl}>
            <Boat t={t} x={1050} y={900} s={1.55} row={0.5} glow={0.9} />
            <Bracket x={1460} y0={560} y1={950} p={pr(t, giant2 - 0.2, giant2 + 0.4)} c={GOLDC} />
          </Layer>
          {/* he is lying on the last step: the step's edge and his phone in front */}
          <Layer v={vl} d={1.25}>
            <defs>
              <linearGradient id="slab7" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#f6e2cc" />
                <stop offset="1" stopColor="#c9a48c" />
              </linearGradient>
            </defs>
            <path d="M-200 1040L640 1018L700 1200H-200Z" fill="url(#slab7)" stroke={INK} strokeWidth={4} />
            <path d="M-200 1000L610 985L640 1018L-200 1040Z" fill="#fff3e4" stroke={INK} strokeWidth={4} />
            {[120, 300, 480].map((x) => (
              <path key={x} d={`M${x} ${1036 - x * 0.026}L${x + 14} 1200`} stroke="#a8826a" strokeWidth={3} />
            ))}
            <path d="M-200 1046L650 1024" stroke="#fff8f0" strokeWidth={3} opacity={0.7} />
            <Kabir t={t} pose="kabir_lie" x={260} y={1010} gh={700} mood="happy2" lx={0.8} ly={-0.2} />
          </Layer>
        </g>
      )}
      <Word t={t} a={prop} b={how + 1.2} x={960} y={140} s={110} c={PLUM}>
        proportion
      </Word>
      <Flash t={t} a={from2} d={0.3} />
    </g>
  );
};


/* 8  Then, rhythm. See how the arches repeat. One, two, three, four, five. Your eye cannot stop at the first one. It runs along the whole row, and arrives exactly at the boat. */
const ARCH: [number, number, number, number][] = [
  // centre x, top y, floor y, half width (on the arches painting): far to near
  [345, 405, 735, 30],
  [448, 368, 760, 40],
  [594, 308, 795, 60],
  [814, 225, 850, 92],
  [1162, 105, 940, 150],
];
const BOAT8: [number, number, number] = [1660, 860, 0.5];
const S8: React.FC<T> = ({t}) => {
  const rhythm = wd(8, 'rhythm'),
    see = wd(8, 'See'),
    beats = ['One', 'two', 'three', 'four', 'five'].map((w) => wd(8, w)),
    eye = wd(8, 'eye'),
    stop = wd(8, 'stop'),
    runs = wd(8, 'runs'),
    arrives = wd(8, 'arrives'),
    boat = wd(8, 'boat');
  const v0 = fly(t, [
    [L(8) - 0.4, 1300, 520, 1.4],
    [see, 1000, 520, 1.32],
    [beats[0] - 0.4, 960, 540, 1.04],
  ]);
  // the path of the eye: through every arch, then out over the water to the boat
  const pts: [number, number][] = [...ARCH.map(([x, top, bot, hw]) => [x, top + hw * 1.5 + 30] as [number, number]), [1460, 720], [BOAT8[0] - 40, BOAT8[1] - 90]];
  const u = pr(t, runs - 0.2, arrives + 0.4, (x) => x * (2 - x)) * (pts.length - 1),
    k = Math.min(pts.length - 2, Math.floor(u)),
    f = u - k;
  const skid = pr(t, stop - 0.2, stop + 0.3);
  const ex = t < runs - 0.2 ? pts[0][0] + 50 + skid * 20 + sn(t, 0.5) * 3 : mix(pts[k][0], pts[k + 1][0], f),
    ey = t < runs - 0.2 ? pts[0][1] - 10 : mix(pts[k][1], pts[k + 1][1], f) - Math.sin(f * Math.PI) * 40;
  const v1 = knock(
    fly(t, [
      [beats[0] - 0.4, 960, 540, 1.04],
      [eye - 0.2, 960, 540, 1.04],
      [eye + 0.4, 420, 560, 1.45],
      [runs - 0.2, 440, 560, 1.45],
      [arrives, 1250, 640, 1.25],
      [boat, 1500, 700, 1.35],
      [LE(8) + 0.6, 1520, 720, 1.38],
    ]),
    t,
    boat,
    8,
  );
  let v = t < beats[0] - 0.4 ? v0 : v1;
  beats.forEach((b) => (v = knock(v, t, b, 7, 0.3)));
  const lit = (i: number) => pr(t, beats[i] - 0.05, beats[i] + 0.25, back);
  const trail = t > runs - 0.2 ? Math.min(u, pts.length - 1) : 0;
  const tp: string[] = [];
  for (let q = 0; q <= trail; q += 0.05) {
    const kk = Math.min(pts.length - 2, Math.floor(q)),
      ff = q - kk;
    tp.push(`${mix(pts[kk][0], pts[kk + 1][0], ff)},${mix(pts[kk][1], pts[kk + 1][1], ff) - Math.sin(ff * Math.PI) * 40}`);
  }
  return (
    <g>
      <Paint />
      <Place id="arches" v={v} d={1}>
        <Glints t={t} y0={640} y1={1000} x0={1500} x1={1920} n={30} />
        {ARCH.map(([x, top, bot, hw], i) => {
          const p = lit(i);
          if (p <= 0) return null;
                    return (
            <g key={i}>
              <Glow x={x} y={mix(top, bot, 0.4)} r={hw * 3} c="#fff2b0" o={0.75 * cl(p)} />
              <path
                d={`M${x - hw} ${top + hw * 1.3}Q${x - hw} ${top + hw * 0.2} ${x} ${top}Q${x + hw} ${top + hw * 0.2} ${x + hw} ${top + hw * 1.3}`}
                fill="none"
                stroke={GOLDC}
                strokeWidth={6 + i * 2}
                strokeLinecap="round"
                opacity={cl(p)}
              />
              <g transform={`translate(${x} ${Math.max(top - 40 - i * 6, 150)}) scale(${p * (0.7 + i * 0.12)})`} opacity={1 - pr(t, eye - 0.25, eye)}>
                <circle r={30} fill={PLUM} stroke="#fffaf0" strokeWidth={6} />
                <Txt x={0} y={13} s={38} c="#fffaf0">
                  {String(i + 1)}
                </Txt>
              </g>
            </g>
          );
        })}
        {tp.length > 1 && (
          <g>
            <polyline points={tp.join(' ')} fill="none" stroke="#ffb020" strokeWidth={18} opacity={0.35} strokeLinecap="round" />
            <polyline points={tp.join(' ')} fill="none" stroke="#fff4c0" strokeWidth={7} strokeLinecap="round" />
          </g>
        )}
        <Boat t={t} x={BOAT8[0]} y={BOAT8[1]} s={BOAT8[2]} row={0.3} glow={t > boat ? 1 : 0.6} brave={t > boat ? 1 : 0} />
        {t > eye - 0.1 && t < boat + 1.2 && (
          <EyeBall
            t={t}
            x={ex}
            y={ey}
            r={34 * popIn(t, eye - 0.1)}
            lx={t > arrives + 0.3 ? -0.2 : 0.8}
            squash={t > stop - 0.2 && t < runs - 0.2 ? Math.sin(Math.min(1, (t - stop + 0.2) * 3) * Math.PI) * 0.8 : 0}
            legs={t > runs - 0.25 && t < arrives + 0.5 ? 1 : 0}
            a={t > stop - 0.2 && t < stop + 0.4 ? 12 : 0}
          />
        )}
        {t > boat && <Sparks t={t} n={8} x={BOAT8[0] - 160} y={BOAT8[1] - 220} w={320} h={200} r={14} />}
        {/* Nani shows him the row */}
        {t < beats[0] - 0.4 && <Nani t={t} pose="nani_point" x={1380} y={1080} gh={640} flip lx={0.7} />}
      </Place>
      <Word t={t} a={rhythm} b={beats[0] - 0.5} x={700} y={150} s={110} c={PLUM}>
        rhythm
      </Word>
      <Motes t={t} n={26} c="#fff2c8" o={0.5} r={3.5} />
    </g>
  );
};

/* the photo he ends with: the boat low on the left third, the far lamp, all that gold */
const Composed: React.FC<{t: number; still?: boolean; lamp?: number; children?: any}> = ({t, still, lamp = 1, children}) => (
  <LakePhoto t={t} bx={560} by={760} bs={0.5} still={still} row={0.3} glow={0.8}>
    <Glints t={still ? 0 : t * 1.3} y0={700} y1={820} x0={760} x1={1900} n={26} c="#ffffff" seed={9} />
    {lamp > 0 && <Lamp t={t} x={1540} y={562} s={0.55} on={lamp} />}
    {children}
  </LakePhoto>
);

/* 9  Same lake. Same phone. Same minute. So what has changed? ... He has only decided what matters, and where it goes. That is composition. */
const S9: React.FC<T> = ({t}) => {
  const same = [wd(9, 'Same'), wd(9, 'Same', 2), wd(9, 'Same', 3)],
    so = wd(9, 'So') - 0.1,
    bought = wd(9, 'bought'),
    moved = wd(9, 'moved'),
    himself = wd(9, 'himself'),
    only = wd(9, 'only') - 0.3,
    matters = wd(9, 'matters'),
    where = wd(9, 'where'),
    comp = wd(9, 'composition');
  const A = t < so,
    B = t >= so && t < only;
  return (
    <g>
      <Paint />
      {A && (() => {
        const v = fly(t, [
          [L(9) - 0.4, 960, 560, 1.2],
          [so, 960, 540, 1.1],
        ]);
        const slideIn = pr(t, L(9) - 0.4, L(9) + 0.6, eo);
        return (
          <g>
            <Place id="studio" v={v} d={0.5}>
              <Shafts t={t} x={150} y={60} o={0.25} />
            </Place>
            <rect x={-40} y={-40} width={2000} height={1160} fill="#fff6e8" opacity={0.3} />
            <Layer v={v}>
              <Print id="s9a" x={mix(-500, 520, slideIn)} y={470} w={760} a={-3}>
                <BusyPhoto t={t} id="b9" still />
              </Print>
              <Print id="s9b" x={mix(2400, 1400, slideIn)} y={470} w={760} a={2.5}>
                <Composed t={t} />
              </Print>
              {t > same[0] - 0.05 && (
                <g transform={`translate(960 470) scale(${popIn(t, same[0] - 0.05)})`}>
                  <circle r={74} fill="#fffaf0" stroke={INK} strokeWidth={5} />
                  <rect x={-40} y={-26} width={80} height={16} rx={8} fill={PLUM} />
                  <rect x={-40} y={10} width={80} height={16} rx={8} fill={PLUM} />
                </g>
              )}
              {same.map((a, i) => {
                const p = popIn(t, a - 0.05);
                return p <= 0 ? null : (
                  <g key={i} transform={`translate(${960} ${790 + i * 0}) translate(${(i - 1) * 260} 0) scale(${p})`} stroke={INK} strokeWidth={4}>
                    <circle r={70} fill="#fffaf0" />
                    {i === 0 && <path d="M-44 0q11 -12 22 0t22 0t22 0t22 0M-44 22q11 -12 22 0t22 0t22 0t22 0" fill="none" stroke={TURQ} strokeWidth={8} strokeLinecap="round" />}
                    {i === 1 && (
                      <g>
                        <rect x={-46} y={-26} width={92} height={52} rx={12} fill="url(#dPhone)" />
                        <rect x={-38} y={-19} width={76} height={38} rx={5} fill="#ffd8a8" strokeWidth={2} />
                      </g>
                    )}
                    {i === 2 && (
                      <g>
                        <circle r={30} fill="url(#dGold)" />
                        <path d="M0 0V-20M0 0L14 8" stroke={INK} strokeWidth={6} strokeLinecap="round" />
                      </g>
                    )}
                  </g>
                );
              })}
            </Layer>
          </g>
        );
      })()}
      {B && (() => {
        // nothing bought; the only thing that moved is him: his footprints and the mark of his slide down the steps
        const v = fly(t, [
          [so, 760, 640, 1.2],
          [moved - 0.2, 520, 720, 1.18],
          [himself + 0.3, 600, 760, 1.28],
          [only, 640, 760, 1.3],
        ]);
        const steps = pr(t, moved - 0.1, himself + 0.2, lin);
        const foot = [...Array(9)].map((_, i) => [mix(250, 600, i / 8) + (i % 2 ? 22 : -22), mix(560, 1040, i / 8)]);
        return (
          <g>
            <Place id="ghat" v={v} d={1}>
              <Glints t={t} y0={520} y1={1000} x0={560} x1={1920} n={50} />
              {foot.map(([x, y], i) =>
                i / 8 > steps ? null : (
                  <g key={i} transform={`translate(${x} ${y}) rotate(-30) scale(${0.8 + i * 0.07})`}>
                    <ellipse cx={0} cy={0} rx={22} ry={11} fill="#fffaf0" stroke={PLUM} strokeWidth={3} opacity={0.9} />
                    <ellipse cx={-30} cy={0} rx={10} ry={9} fill="#fffaf0" stroke={PLUM} strokeWidth={3} opacity={0.9} />
                  </g>
                ),
              )}
              <Kabir t={t} pose="kabir_smile" x={720} y={1070} gh={760} mood={t > himself ? 'happy2' : 'calm'} lx={-0.5} ly={0.4} a={t > himself ? sn(t, 0.8) * 2 : 0} />
            </Place>
            {/* nothing bought */}
            {t > bought - 0.2 && t < moved - 0.1 && (
              <g transform={`translate(1350 430) scale(${popIn(t, bought - 0.2)}) rotate(${sn(t, 1.4) * 3})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                <path d="M-60 -60Q-60 -110 0 -110Q60 -110 60 -60" fill="none" strokeWidth={10} />
                <path d="M-110 -60H110L90 120H-90Z" fill={ROSE} />
                <path d="M-110 -60H110L104 -20H-104Z" fill="#ff9ab4" />
                <g transform="translate(70 40) rotate(20)">
                  <path d="M-30 -20H30L50 0L30 20H-30Z" fill="#fffaf0" />
                  <Txt x={-2} y={10} s={28} c={INK}>
                    NEW
                  </Txt>
                </g>
              </g>
            )}
            <Cross t={t} a={wd(9, 'nothing')} b={moved - 0.1} x={1470} y={330} s={70} />
            <Word t={t} a={himself} b={only} x={520} y={200} s={100} c={TURQ}>
              only himself
            </Word>
          </g>
        );
      })()}
      {t >= only && (() => {
        const v = fly(t, [
          [only, 960, 560, 1.3],
          [matters + 0.2, 760, 600, 1.4],
          [where + 0.3, 900, 560, 1.2],
          [comp, 960, 540, 1.04],
          [LE(9) + 0.6, 960, 540, 1.06],
        ]);
        return (
          <g>
            <Place id="studio" v={v} d={0.4} />
            <rect x={-40} y={-40} width={2000} height={1160} fill="#fff6e8" opacity={0.25} />
            <Layer v={v}>
              <Print id="s9c" x={960} y={520} w={1500} a={sn(t, 6) * 0.5}>
                <Composed t={t} />
                <Ring t={t} a={matters - 0.2} b={where + 0.1} x={600} y={700} r={170} c={ROSE} />
                <Thirds t={t} p={pr(t, where - 0.2, where + 0.4)} q={pr(t, where - 0.2, where + 0.4)} hot={t > where + 0.2 ? 2 : -1} o={1 - pr(t, comp + 0.6, comp + 1.2)} />
              </Print>
            </Layer>
            <Word t={t} a={comp} x={960} y={950} s={120} c={PLUM}>
              composition
            </Word>
            <Sparks t={t} n={t > comp ? 10 : 0} x={300} y={200} w={1320} h={600} />
          </g>
        );
      })()}
      <Flash t={t} a={so} d={0.3} />
      <Flash t={t} a={only} d={0.3} />
    </g>
  );
};

/* 10  Great painters live by it. In There Comes Papa, by Raja Ravi Varma, a mother and child look towards someone outside the frame. ... the whole painting is about him. */
const S10: React.FC<T> = ({t}) => {
  const great = wd(10, 'Great'),
    there = wd(10, 'There') - 0.2,
    look = wd(10, 'look'),
    outside = wd(10, 'outside'),
    never = wd(10, 'never'),
    whole = wd(10, 'whole');
  const v = fly(t, [
    [L(10) - 0.4, 1180, 640, 1.1],
    [there, 1200, 580, 1.25],
    [look - 0.2, 1210, 580, 1.55],
    [outside, 1080, 580, 1.45],
    [never + 0.3, 820, 580, 1.5],
    [whole - 0.2, 820, 580, 1.45],
    [whole + 1.0, 1060, 600, 1.08],
    [LE(10) + 0.6, 1060, 600, 1.06],
  ]);
  const IX = 1077,
    IY = 383,
    IW = 268,
    IH = 345; // inside the big frame
  const gaze = pr(t, look, outside + 0.6, eio);
  return (
    <g>
      <Paint />
      <Place id="gallery" v={v} d={1}>
        <Shafts t={t} x={1000} y={-60} o={0.22} a={0} />
        {/* the master work in the middle */}
        <g transform={`translate(${IX} ${IY})`}>
          <clipPath id="hm">
            <rect width={IW * pr(t, there, there + 1.1, eio)} height={IH} />
          </clipPath>
          <rect width={IW} height={IH} fill="#fff8ec" />
          <g clipPath="url(#hm)">
            <Homage t={t} w={IW} h={IH} look={gaze} />
          </g>
        </g>
        {/* two quiet pictures either side: one shape and a lot of room */}
        <clipPath id="sp10">
          <rect x={1552} y={440} width={188} height={235 * pr(t, great, great + 0.9, eio)} />
          <rect x={745} y={472} width={152} height={211 * pr(t, great + 0.3, great + 1.2, eio)} />
        </clipPath>
        <rect x={1552} y={440} width={188} height={235} fill="#fff8ec" />
        <g clipPath="url(#sp10)">
        <g transform="translate(1552 440)">
          <rect width={188} height={235} fill="#bfe6ee" />
          <rect y={150} width={188} height={85} fill="#7fc8b8" />
          <circle cx={130} cy={70} r={20} fill="#fff2a8" />
          <path d="M48 150L48 112M48 120Q30 100 48 86Q66 100 48 120" stroke="#3a6a4a" strokeWidth={6} fill="#5a9a6a" />
        </g>
        <g transform="translate(745 472)">
          <rect width={152} height={211} fill="#fff4e0" />
          {/* the one we never see: an empty doorway of light */}
          <g opacity={pr(t, never - 0.3, never + 0.6)}>
            <path d="M46 211V80Q76 40 106 80V211Z" fill="#fffbe8" />
            <Glow x={76} y={130} r={110 + 6 * sn(t, 1.7)} c="#fff0b0" o={0.9} />
          </g>
        </g>
        </g>
        {/* where their eyes go */}
        {gaze > 0 && (
          <g opacity={1 - pr(t, whole + 1.4, whole + 2)}>
            {[
              [IX + 98, IY + 56],
              [IX + 60, IY + 124],
            ].map(([x, y], i) => (
              <path key={i} d={`M${x} ${y}L${mix(x, 880, gaze)} ${mix(y, 560 + i * 30, gaze)}`} stroke={GOLDC} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" strokeDashoffset={-t * 40} />
            ))}
          </g>
        )}
        {t > wd(10, 'Raja') - 0.2 && <Plaque x={IX + IW / 2} y={800 - (1 - popIn(t, wd(10, 'Raja') - 0.2, 0.5)) * 400} a={(1 - popIn(t, wd(10, 'Raja') - 0.2, 0.5)) * 20} s={20} lines={['There Comes Papa', 'Raja Ravi Varma, 1893', 'our simple drawing after it']} />}
        <Kabir t={t} pose="kabir_smile" x={1720} y={1075} gh={640} mood={t > whole ? 'happy' : 'calm'} lx={-0.7} ly={-0.3} />
      </Place>
      <Word t={t} a={wd(10, 'him')} b={whole - 0.1} x={proj(held(v), 821, 400)[0]} y={proj(held(v), 821, 400)[1]} s={70} c={PLUM}>
        ?
      </Word>
      <Motes t={t} n={30} c="#fff4d8" o={0.5} r={3} />
    </g>
  );
};

/* 11  But it does not work the first time. Kabir tries it closer. Lower. With the goat. Without the goat. Each try is called an iteration. ... They just do not show you the others. */
const Try: React.FC<{t: number; k: number}> = ({t, k}) => {
  if (k === 0) return <LakePhoto t={t} bx={960} by={600} bs={0.6} still />;
  if (k === 1) return <LakePhoto t={t} bx={1000} by={980} bs={2.4} still />;
  if (k === 2)
    return (
      <g>
        <Pic id="low" x={-96} y={-254} w={2112} />
        <Boat t={t} x={900} y={900} s={1.4} still />
      </g>
    );
  if (k === 3)
    return (
      <LakePhoto t={t} bx={900} by={880} bs={1.3} still>
        <Goat t={t} x={930} y={710} s={1.6} mood="happy" />
      </LakePhoto>
    );
  if (k === 4)
    return (
      <LakePhoto t={t} bx={1250} by={760} bs={0.7} still>
        <g transform="translate(60 1180)">
          <Goat t={t} x={0} y={0} s={4} mood="sad" look={0.6} />
        </g>
      </LakePhoto>
    );
  return <Composed t={t} still />;
};
const S11: React.FC<T> = ({t}) => {
  const work = wd(11, 'work'),
    tries = [wd(11, 'first'), wd(11, 'closer'), wd(11, 'Lower'), wd(11, 'goat'), wd(11, 'goat', 2)],
    each = wd(11, 'Each'),
    iter = wd(11, 'iteration'),
    pro = wd(11, 'Professionals'),
    dozens = wd(11, 'dozens'),
    show = wd(11, 'show');
  const v =
    t < pro
      ? fly(t, [
          [L(11) - 0.4, 760, 600, 1.25],
          [tries[1] - 0.2, 900, 560, 1.2],
          [each, 1100, 520, 1.12],
          [pro, 1100, 520, 1.1],
        ])
      : fly(t, [
          [pro, 960, 540, 1.12],
          [dozens + 0.4, 960, 540, 1.02],
          [show, 1000, 560, 1.06],
          [LE(11) + 0.6, 1060, 600, 1.2],
        ]);
  const [phx, phy] = hand('kabir_shoot', 360, 1066, 760, 470, 212);
  // where each print lands on the wall: scattered first, then in a neat row
  const W = 300;
  const scatter = (i: number): [number, number, number] => [880 + (i % 3) * 330 + rnd(i) * 40, 300 + Math.floor(i / 3) * 280 + rnd(i * 3) * 30, (rnd(i * 7) - 0.5) * 16];
  const neat = (i: number): [number, number, number] => [830 + (i % 3) * 340, 300 + Math.floor(i / 3) * 230, 0];
  const tidy = pr(t, each - 0.2, each + 0.6, eio);
  const many = pr(t, pro, dozens + 0.3, eio);
  const hide = pr(t, show - 0.3, show + 0.5);
  return (
    <g>
      <Paint />
      <Place id="studio" v={v} d={1}>
        <Shafts t={t} x={150} y={60} o={0.25} />
        {t < pro ? (
          <Kabir t={t} pose="kabir_shoot" x={360} y={1066} gh={760} mood={t > iter ? 'happy2' : 'worry'} lx={0.7} />
        ) : (
          <Nani t={t} pose="nani_point" x={330} y={1070} gh={740} lx={0.8} ly={t > show ? 0.4 : 0} />
        )}
        {/* dozens of small tries behind the five */}
        {many > 0 &&
          [...Array(30)].map((_, i) => {
            const cx = 620 + (i % 6) * 220,
              cy = 140 + Math.floor(i / 6) * 150,
              p = popIn(t, pro + i * 0.03);
            const best = i === 20;
            return (
              <g key={i} opacity={best ? 1 : 1 - hide}>
                <g transform={`translate(${cx} ${cy}) scale(${p})`}>
                  <Print id={'m' + i} x={0} y={0} w={180} a={(rnd(i * 5) - 0.5) * 6}>
                    <Try t={t} k={best ? 5 : i % 5} />
                  </Print>
                </g>
                {best && t > show && (
                  <ellipse cx={cx} cy={cy} rx={135} ry={90} fill="none" stroke="#e5484d" strokeWidth={9} strokeDasharray={`${pr(t, show, show + 0.5) * 760} 999`} transform={`rotate(-6 ${cx} ${cy})`} />
                )}
              </g>
            );
          })}
        {many < 1 &&
          tries.map((a, i) => {
            if (t < a - 0.1) return null;
            const fl = pr(t, a - 0.1, a + 0.45, eo),
              [sx, sy, sa] = scatter(i),
              [nx, ny] = neat(i),
              x = mix(phx, mix(sx, nx, tidy), fl),
              y = mix(phy, mix(sy, ny, tidy), fl) - Math.sin(fl * Math.PI) * 120,
              a2 = mix(sa, 0, tidy);
            return (
              <g key={i} opacity={1 - many}>
                <Print id={'t' + i} x={x} y={y} w={mix(60, W, fl)} a={a2 + (1 - fl) * 30}>
                  <Try t={t} k={i} />
                </Print>
                {tidy > 0 && (
                  <g transform={`translate(${x - W / 2 + 6} ${y - 90}) scale(${tidy})`}>
                    <circle r={26} fill={PLUM} stroke="#fffaf0" strokeWidth={5} />
                    <Txt x={0} y={11} s={32} c="#fffaf0">
                      {String(i + 1)}
                    </Txt>
                  </g>
                )}
              </g>
            );
          })}
        {t > tries[0] - 0.15 && t < tries[0] + 0.3 && <Glow x={phx} y={phy} r={120} c="#ffffff" />}
        {tries.slice(1).map((a, i) => (t > a - 0.15 && t < a + 0.25 ? <Glow key={i} x={phx} y={phy} r={110} c="#ffffff" /> : null))}
      </Place>
      <Word t={t} a={iter} b={pro - 0.1} x={1210} y={880} s={110} c={PLUM}>
        iteration
      </Word>
      <Flash t={t} a={pro} d={0.3} />
      <Motes t={t} n={22} c="#fff4d8" o={0.5} r={3} />
    </g>
  );
};


/* 12  Now, once you know the rules, you may break them. Put a face dead in the centre, staring straight at you. It feels frozen. It feels strange. Perfect, if strange is what you wanted. */
const S12: React.FC<T> = ({t}) => {
  const rules = wd(12, 'rules'),
    brk = wd(12, 'break'),
    put = wd(12, 'Put') - 0.25,
    dead = wd(12, 'dead'),
    staring = wd(12, 'staring'),
    frozen = wd(12, 'frozen'),
    strange = wd(12, 'strange'),
    perfect = wd(12, 'Perfect'),
    wanted = wd(12, 'wanted');
  const A = t < put;
  const snap = pr(t, brk - 0.05, brk + 0.5, eo);
  const fr = pr(t, frozen - 0.2, frozen + 0.8); // frost
  const tf = t > frozen ? mix(t, frozen, cl((t - frozen) * 3)) * (1 - pr(t, perfect, perfect + 0.3)) + t * pr(t, perfect, perfect + 0.3) : t; // the world stops, then goes on
  const pull = pr(t, perfect + 0.6, LE(12) + 0.3, eio);
  const v = A
    ? fly(t, [
        [L(12) - 0.4, 900, 520, 1.15],
        [brk, 960, 540, 1.05],
        [put, 960, 540, 1.08],
      ])
    : {
        cx: mix(960, 1000, pull),
        cy: mix(540, 640, pull),
        z: mix(kf(t, [[put, 1.2], [staring, 1.22], [staring + 0.8, 1.36], [strange - 0.3, 1.38], [perfect, 1.5]]), 1.0, pull),
        r: mix(pr(t, strange - 0.2, perfect) * 3, 0, pull),
      };
  const wink = t > perfect + 0.05 && t < perfect + 0.75 ? Math.sin(pr(t, perfect + 0.05, perfect + 0.75) * Math.PI) * 1.2 : 0;
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={A ? 0.8 : 0.5}>
        {[
          [115, 40],
          [1495, 260],
          [1080, 790],
        ].map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={60 + 8 * sn(tf, 1.3, i * 0.3)} c="#ffd98a" o={0.7} />
        ))}
        <Glints t={tf} y0={520} y1={640} x0={420} x1={1250} n={30} />
        {A && <Kabir t={t} pose="kabir_smile" x={1380} y={1050} gh={700} mood={t > brk ? 'happy' : 'calm'} lx={-0.6} />}
      </Place>
      {A && (
        <g>
          {/* the rules, drawn as strings of light, and then snapped */}
          {[
            [640, 0, 640, 1080],
            [1280, 0, 1280, 1080],
            [0, 360, 1920, 360],
            [0, 720, 1920, 720],
          ].map(([x1, y1, x2, y2], i) => {
            const p = pr(t, L(12) + i * 0.15, rules + i * 0.1, eio),
              mx = mix(x1, x2, 0.5 + (rnd(i) - 0.5) * 0.3),
              my = mix(y1, y2, 0.5 + (rnd(i) - 0.5) * 0.3),
              cu = snap * 220;
            const d1 = `M${x1} ${y1}Q${mix(x1, mx, 0.5) + (y1 === y2 ? 0 : cu * 0.4)} ${mix(y1, my, 0.5) + (y1 === y2 ? cu * 0.5 : 0)} ${mix(x1, mx, 1 - snap * 0.35)} ${mix(y1, my, 1 - snap * 0.35) + snap * 140}`;
            const d2 = `M${x2} ${y2}Q${mix(x2, mx, 0.5) - (y1 === y2 ? 0 : cu * 0.4)} ${mix(y2, my, 0.5) + (y1 === y2 ? cu * 0.5 : 0)} ${mix(x2, mx, 1 - snap * 0.35)} ${mix(y2, my, 1 - snap * 0.35) + snap * 140}`;
            return (
              <g key={i} opacity={p * (1 - pr(t, brk + 0.4, put))}>
                {[d1, d2].map((d, j) => (
                  <g key={j}>
                    <path d={d} stroke="#ffb020" strokeWidth={14} fill="none" opacity={0.35} strokeLinecap="round" />
                    <path d={d} stroke="#fff4c0" strokeWidth={5} fill="none" strokeLinecap="round" />
                  </g>
                ))}
                {snap > 0 && snap < 1 && <Spark x={mx} y={my} r={60 * (1 - snap)} />}
              </g>
            );
          })}
          <Word t={t} a={brk} b={put} x={960} y={160} s={110} c={ROSE} r={-4}>
            break them
          </Word>
        </g>
      )}
      {!A && (
        <g>
          <Layer v={v}>
            <Nani t={tf} pose="nani_frame" x={950} y={1392} gh={1100} lx={0} ly={0} wink={wink} wide={pr(t, staring, staring + 0.3) * (1 - pr(t, perfect, perfect + 0.3)) * 0.6} shade={false} />
            {pull > 0 && <Kabir t={t} pose="kabir_smile" x={mix(2300, 1500, pr(pull, 0, 0.7, eo))} y={1300} gh={1000} mood="laugh" lx={-0.8} />}
          </Layer>
          {/* dead-centre guides */}
          <g opacity={pr(t, dead - 0.1, dead + 0.4) * (1 - pull)} stroke="#fffaf0" strokeWidth={4} strokeDasharray="12 14">
            <path d="M960 40V1040M80 540H1840" />
          </g>
          {/* frost creeping in from the corners */}
          {fr > 0 && (
            <g opacity={fr * (1 - pr(t, perfect, perfect + 0.5))}>
              <defs>
                <radialGradient id="ice" cx=".5" cy=".5" r=".72">
                  <stop offset=".55" stopColor="#e8f8ff" stopOpacity="0" />
                  <stop offset=".85" stopColor="#e8f8ff" stopOpacity=".7" />
                  <stop offset="1" stopColor="#ffffff" stopOpacity=".95" />
                </radialGradient>
              </defs>
              <rect x={-40} y={-40} width={2000} height={1160} fill="url(#ice)" />
              {[...Array(14)].map((_, k) => {
                const a = (k / 14) * Math.PI * 2,
                  x = 960 + Math.cos(a) * 1000 * mix(1.1, 0.92, fr),
                  y = 540 + Math.sin(a) * 620 * mix(1.1, 0.92, fr);
                return <Spark key={k} x={x} y={y} r={18 + 14 * rnd(k)} c="#ffffff" />;
              })}
            </g>
          )}
          <Word t={t} a={frozen} b={strange - 0.1} x={960} y={140} s={100} c="#3a8ad0">
            frozen
          </Word>
          <Word t={t} a={strange} b={perfect - 0.1} x={960} y={140} s={100} c={PLUM} r={3}>
            strange
          </Word>
          <Word t={t} a={perfect + 0.1} b={wanted + 0.6} x={660} y={150} s={100} c={ROSE} r={-4}>
            perfect!
          </Word>
        </g>
      )}
      <Flash t={t} a={put} d={0.3} />
      <Motes t={tf} n={26} c="#ffe8c0" o={0.45} r={3.5} />
    </g>
  );
};

/* 13  But the light is nearly gone. One last picture. A small boat, low in the corner, and all that gold in front of it. */
const S13: React.FC<T> = ({t}) => {
  const light = wd(13, 'light'),
    gone = wd(13, 'gone'),
    one = wd(13, 'One') - 0.2,
    small = wd(13, 'small'),
    low = wd(13, 'low'),
    corner = wd(13, 'corner'),
    all = wd(13, 'all'),
    gold = wd(13, 'gold'),
    it = wd(13, 'it');
  const A = t < one;
  const dusk = pr(t, L(13) - 0.3, gone + 0.6);
  // the boat glides into the low corner
  const bx = kf(t, [
      [one, 1500],
      [corner, 470],
    ], eo) + Math.max(0, t - corner) * 12,
    by = kf(t, [
      [one, 840],
      [corner, 880],
    ]),
    bs = kf(t, [
      [one, 0.32],
      [corner, 0.42],
    ]);
  const v = A
    ? fly(t, [
        [L(13) - 0.4, 1100, 520, 1.2],
        [one, 1000, 560, 1.08],
      ])
    : fly(t, [
        [one, 1200, 640, 1.3],
        [small, 1000, 600, 1.2],
        [corner, 900, 600, 1.08],
        [gold, 1000, 560, 1.02],
        [LE(13) + 0.6, 1000, 560, 1.03],
      ]);
  const goldOn = pr(t, all - 0.2, gold + 0.6);
  const ghost = (a: number, b: number) => pr(t, a, a + 0.3) * (1 - pr(t, b, b + 0.4));
  return (
    <g>
      <Paint />
      {A ? (
        <g>
          <Place id="terrace" v={v} d={1}>
            {[
              [115, 40],
              [1495, 260],
              [1080, 790],
              [480, 860],
              [1320, 820],
            ].map(([x, y], i) => (
              <Glow key={i} x={x} y={y} r={(70 + 8 * sn(t, 1.3, i * 0.3)) * pr(t, light - 0.2 + i * 0.25, light + 0.3 + i * 0.25, back)} c="#ffd98a" o={0.85} />
            ))}
            <Glints t={t} y0={520} y1={640} x0={420} x1={1250} n={30} />
            <Nani t={t} pose="nani_sit" x={330} y={985} gh={680} lx={0.9} ly={-0.4} />
            <Kabir t={t} pose="kabir_shoot" x={1160} y={890} gh={600} mood="calm" lx={0.5} ly={-0.1} />
          </Place>
          <rect x={-40} y={-40} width={2000} height={1160} fill="#ff9a8a" opacity={0.12 * dusk} style={{mixBlendMode: 'multiply'}} />
        </g>
      ) : (
        <g>
          <Place id="lake" v={v} d={1}>
            <Glints t={t} y0={600} y1={1060} n={60} />
            {goldOn > 0 && (
              <g opacity={goldOn}>
                <defs>
                  <linearGradient id="g13" x1="0" x2="1">
                    <stop offset="0" stopColor="#fff2b0" stopOpacity=".0" />
                    <stop offset=".25" stopColor="#ffe48a" stopOpacity=".55" />
                    <stop offset="1" stopColor="#ffd060" stopOpacity=".25" />
                  </linearGradient>
                </defs>
                <path d={`M${bx + 100} ${by - 10}L${mix(bx + 100, 2050, goldOn)} ${by - 160}L${mix(bx + 100, 2050, goldOn)} ${by + 160}L${bx + 100} ${by + 20}Z`} fill="url(#g13)" />
                <Glints t={t * 1.5} y0={by - 120} y1={by + 120} x0={bx + 150} x1={mix(bx + 150, 1920, goldOn)} n={40} c="#ffffff" seed={13} />
              </g>
            )}
            <Boat t={t} x={bx} y={by} s={bs} row={t > corner ? 0.3 : 0.8} wake={t > corner ? 0.2 : 0.6} glow={0.9} />
            {/* for a breath, everything learned shows itself, and goes */}
            <Thirds t={t} p={ghost(low - 0.3, corner + 0.6)} q={ghost(low - 0.3, corner + 0.6)} hot={2} o={0.45 * ghost(low - 0.3, corner + 0.6)} />
            <g opacity={0.5 * ghost(corner, all + 0.2)}>
              <ellipse cx={1300} cy={760} rx={520} ry={170} fill="none" stroke="#fffaf0" strokeWidth={5} strokeDasharray="18 16" />
            </g>
            <g opacity={ghost(all - 0.2, gold + 0.5)}>
              <Lamp t={t} x={1540} y={562} s={0.55} on={1} />
            </g>
          </Place>
          <Shafts t={t} x={300} y={330} o={0.08 + goldOn * 0.06} />
          {/* the shutter */}
          {t > it - 0.1 && (
            <g opacity={1 - pr(t, it + 0.1, it + 0.6)}>
              <rect x={-20} y={-20} width={1960} height={1120} fill="#fffaf0" opacity={0.8} />
            </g>
          )}
          {t > it && <Corners x={60} y={60} w={1800} h={960} s={8} o={pr(t, it, it + 0.3)} />}
        </g>
      )}
      <Flash t={t} a={one} d={0.3} />
      <Motes t={t} n={28} c="#ffe8b0" o={0.55} r={3.5} />
    </g>
  );
};

/* 14  His grandmother looks at the screen for a long time. She does not say, what a nice lake. She says, where is he going? */
const PRINC = ['emphasis', 'negative space', 'balance', 'proportion', 'rhythm'];
const S14: React.FC<T> = ({t}) => {
  const looks = wd(14, 'looks'),
    say = wd(14, 'She') - 0.2,
    nice = wd(14, 'nice'),
    says = wd(14, 'She', 2) - 0.15,
    where = wd(14, 'where'),
    going = wd(14, 'going');
  const A = t < say,
    B = t >= say && t < says;
  const NX = 1100;
  const v = A
    ? fly(t, [
        [L(14) - 0.4, 960, 600, 1.06],
        [looks, 1000, 560, 1.15],
        [say, 1040, 520, 1.28],
      ])
    : fly(t, [
        [say, 1060, 470, 1.04],
        [says, 1080, 450, 1.12],
      ]);
  const sail = Math.max(0, t - where);
  return (
    <g>
      <Paint />
      {(A || B) && (
        <g>
          <Place id="terrace" v={v} d={B ? 0.5 : 1}>
            {[
              [115, 40],
              [1495, 260],
              [1080, 790],
              [480, 860],
              [1320, 820],
            ].map(([x, y], i) => (
              <Glow key={i} x={x} y={y} r={70 + 8 * sn(t, 1.3, i * 0.3)} c="#ffd98a" o={0.85} />
            ))}
            <Glints t={t} y0={540} y1={700} x0={260} x1={1300} n={30} />
            {A && (
              <g>
                <Kabir t={t} pose="kabir_smile" x={680} y={1040} gh={700} mood={t > looks + 1.4 ? 'worry' : 'happy2'} lx={0.7} ly={0.2} />
                <Nani t={t} pose="nani_look" x={NX} y={1040} gh={700} lx={-0.5} ly={0.7} />
              </g>
            )}
          </Place>
          {B && (
            <Layer v={v}>
              <Nani t={t} pose="nani_look" x={760} y={1500} gh={1440} lx={-0.2} ly={0.9} shade={false} />
            </Layer>
          )}
          {B && (
            <Phone id="p14" x={1330 + sn(t, 3) * 6} y={790} w={900} a={-7}>
              <Composed t={t} />
            </Phone>
          )}
          {B && t > nice - 0.5 && (
            <g transform={`translate(1240 230) scale(${popIn(t, nice - 0.5)}) rotate(${sn(t, 2) * 2})`}>
              {[
                [-250, 150, 14],
                [-215, 112, 22],
              ].map(([x, y, r], i) => (
                <circle key={i} cx={x} cy={y} r={r} fill="#fffaf0" stroke={INK} strokeWidth={4} />
              ))}
              <rect x={-190} y={-110} width={380} height={210} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={5} />
              {/* a plain postcard: nice lake */}
              <rect x={-150} y={-80} width={300} height={150} rx={6} fill="#bfe6ee" stroke={INK} strokeWidth={3} />
              <rect x={-150} y={10} width={300} height={60} fill="#7fc8d8" />
              <circle cx={90} cy={-40} r={22} fill="#fff2a8" />
              <path d="M-150 10L-90 -30L-40 10Z" fill="#a8c890" stroke={INK} strokeWidth={2} />
              <Cross t={t} a={nice + 0.25} x={0} y={0} s={70} />
            </g>
          )}
        </g>
      )}
      {t >= says && (() => {
        // the phone is a window on the lake: the boat sails out of it, across the whole lake
        const open = pr(t, where + 0.6, where + 1.8, eio),
          pv = fly(t, [
            [says, 960, 560, 1.03],
            [LE(14) + 6.5, 1060, 540, 1.08],
          ]);
        const bx = 760 + (t > where ? 700 * (1 - Math.exp(-(t - where) / 3)) + 40 * (t - where) : 0),
          pw = mix(1100, 1180, open),
          sw = pw * 0.9,
          sh = sw * 0.5625;
        return (
          <g>
            <Place id="lake" v={pv} d={1}>
              <Glints t={t} y0={600} y1={1060} n={70} />
              <Glints t={t * 1.5} y0={600} y1={720} x0={bx + 100} x1={1920} n={40} c="#ffffff" seed={14} />
              <Birds t={t} x={200} y={200} n={5} s={1.2} v={30} seed={3} />
              <Lamp t={t} x={1240} y={556} s={0.45} on={1} />
              <Boat t={t} x={bx} y={650 + sail * 2} s={0.42 + sail * 0.008} row={t > where ? 1 : 0.3} wake={pr(t, where, where + 1)} glow={1} />
            </Place>
            <Shafts t={t} x={300} y={330} o={0.1} />
            {open < 1 && (
              <g opacity={1 - open}>
                <mask id="m14" maskUnits="userSpaceOnUse" x={-200} y={-200} width={2400} height={1500}>
                  <rect x={-200} y={-200} width={2400} height={1500} fill="#fff" />
                  <rect x={960 - sw / 2} y={540 - sh / 2} width={sw} height={sh} rx={pw * 0.015} fill="#000" />
                </mask>
                <g mask="url(#m14)">
                  <Place id="terrace" v={{cx: 1000, cy: 520, z: 1.25}} d={0.6} />
                  <rect x={-200} y={-200} width={2400} height={1500} fill="#fff4e8" opacity={0.25} />
                  <rect x={960 - pw / 2} y={540 - pw * 0.25} width={pw} height={pw * 0.5} rx={pw * 0.08} fill="url(#dPhone)" stroke={INK} strokeWidth={4} />
                </g>
                <Corners x={960 - sw / 2 + 30} y={540 - sh / 2 + 30} w={sw - 60} h={sh - 60} s={5} o={0.5} />
              </g>
            )}
            {/* what to remember: five quiet words, like lights on the water */}
            {PRINC.map((w, i) => (
              <Word key={i} t={t} a={going + 2.2 + i * 0.5} x={[265, 667, 1053, 1377, 1685][i]} y={985} s={52} c={[ROSE, TURQ, PLUM, '#d07a10', '#3a8ad0'][i]}>
                {w}
              </Word>
            ))}
            <Word t={t} a={going + 5} x={960} y={150} s={96} c={PLUM}>
              composition
            </Word>
            <Motes t={t} n={34} c="#fff0c0" o={0.55} r={4} />
          </g>
        );
      })()}
      <Flash t={t} a={say} d={0.3} />
      <Flash t={t} a={says} d={0.3} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fff2c8', 960, 540]},
  {C: S2, k: 'zoom'},
  {C: S3, from: ['#fff6dc', 905, 600]},
  {C: S4, k: 'cut'},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#fff2c8', 960, 470]},
  {C: S7, from: ['#ffe4b0', 1000, 300]},
  {C: S8, from: ['#fff2c8', 1300, 520]},
  {C: S9, k: 'dis'},
  {C: S10, from: ['#fff6dc', 1210, 560]},
  {C: S11, from: ['#ffe4b0', 900, 560]},
  {C: S12, from: ['#fff2c8', 960, 540]},
  {C: S13, from: ['#ffd98a', 1080, 790]},
  {C: S14, from: ['#ffd98a', 1080, 790]},
];
