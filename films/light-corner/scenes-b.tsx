import React from 'react';
import {Cam, Glow, Label, Spark, Star, pr, eo, ei, eio, back, cl, mix, kf, rnd, sn, fontFamily, L, LE, wd, mixc} from '@kit';
import {Wide, Bg, Txt, Tag, Num, Cross, Inset, Recap, GOLD, type P} from '@kit';
import {Sun, Kid, at, GShadow, Lumo, Ray, PolyRay, along, refl, Stand, Card, Mirror, Earth, Moon, Tree, Peri, SUBP, sheet} from './cast';
import {Bench, SeaBase, KEY, XS, YS} from './scenes-a';
type T = {t: number};
const lin = (x: number) => x;

/* 10 a mirror turns the light */
export const S10: React.FC<T> = ({t}) => {
  const shn = wd(10, 'shine'),
    mi = wd(10, 'mirror'),
    bo = wd(10, 'bounces'),
    nw = wd(10, 'new'),
    rf = wd(10, 'reflection');
  const MX = 1200,
    on = pr(t, shn - 0.1, shn + 0.3),
    min = pr(t, mi - 0.2, mi + 0.35, back),
    here = t > mi + 0.2;
  const a = mix(-45, -52, pr(t, nw + 0.1, nw + 1.1, eio)),
    r = refl([1, 0], a),
    rp = pr(t, mi + 0.3, mi + 0.85, eo),
    hs = pr(t, nw + 1.0, nw + 1.25);
  const pts: P[] = [
      [XS, YS],
      [MX, YS],
      [MX + r[0] * 430, YS + r[1] * 430],
    ],
    lp = pr(t, bo - 0.5, nw, lin),
    [lx, ly, ld] = along(pts, lp);
  return (
    <Bench t={t} on={on}>
      {hs > 0 && <Glow x={1100} y={120} r={170} c="#ffe27a" o={hs * 0.8} />}
      <Star x={1100} y={120} r={46 + hs * 14} c={mixc('#5c7480', '#ffd84a', hs)} />
      <Ray t={t} x1={XS} y1={YS} x2={here ? MX : 1960} y2={YS} p={pr(t, shn, shn + 0.5, eo)} w={9} />
      {here && <Ray t={t} x1={MX} y1={YS} x2={MX + r[0] * 900} y2={YS + r[1] * 900} p={rp} w={9} />}
      {t > mi - 0.2 && (
        <g transform={`translate(0 ${(min - 1) * 1100})`}>
          <Stand x={MX + 34} y0={YS + 24} />
          <Mirror x={MX} y={YS} a={a} />
        </g>
      )}
      {t < shn && <Lumo t={t} x={300} y={440} r={36 * pr(t, L(10) - 0.1, L(10) + 0.3, back)} lx={sn(t, 2.4) * 0.8} />}
      {lp > 0 && lp < 1 && <Lumo t={t} x={lx} y={ly} r={26} dir={ld} trail={0.7} />}
      <Tag t={t} a={nw} x={1520} y={300} s={38}>
        a new straight line
      </Tag>
      <Label t={t} a={rf} b={999} x={620} y={230} c={KEY}>
        REFLECTION
      </Label>
    </Bench>
  );
};

/* 11 the Moon only passes sunlight on */
export const S11: React.FC<T> = ({t}) => {
  const mo = wd(11, 'moon'),
    su = wd(11, 'sun'),
    lu = wd(11, 'luminous'),
    no = wd(11, 'none'),
    ml = wd(11, 'moonlight'),
    rf = wd(11, 'reflected');
  const MX = 1380,
    MY = 250,
    MR = 115,
    up = pr(t, L(11) - 0.3, mo + 0.2, eo);
  return (
    <g>
      <Wide id="sea" />
      {[...Array(9)].map((_, i) => (
        <rect
          key={i}
          x={MX - 80 - i * 14 + sn(t, 2 + i * 0.3, i * 0.2) * 10}
          y={604 + i * 44}
          width={160 + i * 28}
          height={7}
          rx={3.5}
          fill="#f4f0e1"
          opacity={(0.22 + 0.2 * sn(t, 1.3, i * 0.2)) * up}
        />
      ))}
      <Moon x={MX} y={mix(340, MY, up)} r={MR} o={up} />
      <Inset t={t} a={su - 0.3} x={300} y={280} r={175} id="sun11" bg="#1b2c55">
        <Sun t={t} x={0} y={0} r={84} />
      </Inset>
      <Tag t={t} a={lu - 0.1} x={300} y={512} s={36} c="#b8741a">
        Sun: luminous
      </Tag>
      <Tag t={t} a={no - 0.1} x={MX} y={440} s={36} c="#3a5578">
        Moon: non-luminous
      </Tag>
      <Ray t={t} x1={488} y1={278} x2={MX - MR} y2={MY + 2} p={pr(t, ml - 0.3, ml + 0.5, eo)} w={9} />
      <Ray t={t} x1={MX - MR} y1={MY + 2} x2={930} y2={650} p={pr(t, ml + 0.5, ml + 1.2, eo)} w={9} />
      <Label t={t} a={rf - 0.9} b={999} x={960} y={930} c={KEY} s={54}>
        MOONLIGHT = REFLECTED SUNLIGHT
      </Label>
    </g>
  );
};

/* 12 to 14: the girl, a mirror seen edge-on at x 960, and her image the same distance behind it */
const GX0 = 560,
  GH = 600,
  GY = 1010;
const MirrorSide: React.FC = () => (
  <g>
    <ellipse cx={962} cy={1022} rx={74} ry={13} fill="#04121c" opacity=".3" />
    <rect x={954} y={330} width={16} height={690} rx={5} fill="#8a6a3d" />
    <rect x={945} y={330} width={11} height={690} rx={3} fill="#cdeeff" />
    <rect x={947} y={350} width={4} height={200} rx={2} fill="#fff" opacity=".8" />
  </g>
);
export const S12: React.FC<T> = ({t}) => {
  const so = wd(12, 'someone'),
    li = wd(12, 'light'),
    gl = wd(12, 'glass'),
    ey = wd(12, 'eyes'),
    se = wd(12, 'second'),
    bh = wd(12, 'behind'),
    im = wd(12, 'image');
  const dg = pr(t, li - 0.5, li - 0.15),
    F = at('girl', GX0, GY, GH, 232, 242),
    E = at('girl', GX0, GY, GH, 263, 178),
    M: P = [945, (F[1] + E[1]) / 2],
    F2: P = [1890 - F[0], F[1]];
  const z = kf(t, [
      [li - 0.5, 1.6],
      [se - 0.4, 1.6],
      [se + 0.5, 1],
    ]),
    lp = kf(
      t,
      [
        [li, 0],
        [gl, 0.5],
        [ey, 1],
      ],
      lin,
    ),
    [lx, ly, ld] = along([F, M, E], lp);
  return (
    <g>
      {dg < 1 && (
        <Cam s={1 + 0.05 * pr(t, L(12) - 0.3, li, lin)}>
          <Wide id="room" />
          <rect x={690} y={80} width={540} height={780} rx={30} fill="#8a6a3d" />
          <rect x={700} y={90} width={520} height={760} rx={24} fill="#b98a4e" />
          <clipPath id="wm">
            <rect x={718} y={108} width={484} height={724} rx={14} />
          </clipPath>
          <g clipPath="url(#wm)">
            <rect x={718} y={108} width={484} height={724} fill="#3f8795" />
            <Kid t={t} id="girl" x={960} y={1250} gh={1000} flip mood={t > so - 0.1 ? 'happy2' : 'calm'} lx={sn(t, 3) * 0.4} />
            <path d="M718 520L1010 108H1100L718 650Z" fill="#fff" opacity=".12" />
          </g>
        </Cam>
      )}
      {dg > 0 && (
        <g opacity={dg}>
          <Cam s={z} cx={760} cy={500}>
            <Wide id="room" />
            <MirrorSide />
            <Kid t={t} id="girl" x={1890 - GX0} y={GY} gh={GH} flip o={0.62 * pr(t, se - 0.1, se + 0.5)} mood="happy2" />
            <Ray t={t} x1={M[0]} y1={M[1]} x2={F2[0]} y2={F2[1]} p={pr(t, bh - 0.3, bh + 0.4)} w={5} dash c="#cdeeff" />
            <PolyRay t={t} pts={[F, M, E]} p={lp} w={5} />
            <Kid t={t} id="girl" x={GX0} y={GY} gh={GH} mood={t > ey ? 'happy2' : 'calm'} lx={0.7} />
            {lp > 0 && lp < 1 && <Lumo t={t} x={lx} y={ly} r={13} dir={ld} trail={0.6} />}
            <Tag t={t} a={se} x={GX0} y={340} s={38}>
              you
            </Tag>
            <Label t={t} a={im} b={999} x={1890 - GX0} y={320} c={KEY}>
              IMAGE
            </Label>
          </Cam>
        </g>
      )}
    </g>
  );
};
export const S13: React.FC<T> = ({t}) => {
  const si = wd(13, 'size'),
    up = wd(13, 'upright'),
    fa = wd(13, 'far'),
    fr = wd(13, 'front'),
    nv = wd(13, 'never'),
    sc = wd(13, 'screen');
  const gx = mix(GX0, 700, pr(t, fa + 0.7, fr, eio)),
    ix = 1890 - gx,
    h0 = L(13) + 0.5,
    hp = cl((t - h0) / 1.6),
    hop = hp > 0 && hp < 1 ? Math.abs(Math.sin(hp * Math.PI * 2)) * 34 : 0,
    cx = mix(2150, ix, pr(t, nv - 0.2, nv + 0.5, eo)),
    ar = pr(t, up - 0.15, up + 0.25, back),
    ds = pr(t, fa - 0.1, fa + 0.3);
  return (
    <g>
      <Wide id="room" />
      <MirrorSide />
      <path
        d={`M${gx - 150} 412H${ix + 150}M${gx - 150} 1010H${ix + 150}`}
        stroke="#fff"
        strokeWidth={5}
        strokeDasharray="14 12"
        opacity={0.8 * pr(t, si - 0.2, si + 0.2)}
      />
      <Kid t={t} id="girl" x={ix} y={GY - hop} gh={GH} flip o={0.62 * (1 - pr(t, nv + 0.2, nv + 0.5))} mood="happy2" />
      <Kid t={t} id="girl" x={gx} y={GY - hop} gh={GH} mood="happy2" />
      {ar > 0 &&
        [gx - 170, ix + 170].map((x) => (
          <g key={x} transform={`translate(${x} 900) scale(${ar})`}>
            <path d="M0 0V-330M-34 -290L0 -340L34 -290" stroke={GOLD} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      {ds > 0 && (
        <g opacity={ds}>
          <path
            d={`M${gx} 1052H940M${gx} 1034V1070M940 1034V1070M970 1052H${ix}M970 1034V1070M${ix} 1034V1070`}
            stroke={GOLD}
            strokeWidth={8}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      )}
      {t > nv - 0.2 && (
        <g>
          <Stand x={cx} y0={850} y1={1015} />
          <Card x={cx} y={640} hh={230} lit={0.95} spot={500} id="card13" />
        </g>
      )}
      <Cross t={t} a={sc - 0.2} x={ix} y={640} s={54} />
      <Tag t={t} a={si - 0.1} x={960} y={62} s={34}>
        same size
      </Tag>
      <Tag t={t} a={up - 0.1} x={960} y={130} s={34}>
        upright
      </Tag>
      <Tag t={t} a={fa - 0.1} x={960} y={198} s={34}>
        same distance from the mirror
      </Tag>
      <Tag t={t} a={nv + 0.5} x={960} y={266} s={34}>
        cannot be caught on a screen
      </Tag>
    </g>
  );
};
export const S14: React.FC<T> = ({t}) => {
  const ra = wd(14, 'raise'),
    ri = wd(14, 'right'),
    le = wd(14, 'left'),
    la = wd(14, 'lateral');
  const gx = 620,
    ix = 1890 - gx,
    w = pr(t, ra - 0.05, ra + 0.12),
    h1 = at('wave', gx, GY, GH, 62, 90),
    h2 = at('wave', ix, GY, GH, 62, 90, true);
  return (
    <g>
      <Wide id="room" />
      <MirrorSide />
      <Kid t={t} id="girl" x={ix} y={GY} gh={GH} flip o={0.62 * (1 - w)} />
      <Kid t={t} id="wave" x={ix} y={GY} gh={GH} flip o={0.62 * w} mood="happy2" />
      <Kid t={t} id="girl" x={gx} y={GY} gh={GH} o={1 - w} />
      <Kid t={t} id="wave" x={gx} y={GY} gh={GH} o={w} mood="happy2" />
      <Tag t={t} a={ri - 0.1} x={h1[0] - 40} y={h1[1] - 70} s={40} c="#d8493f">
        RIGHT hand
      </Tag>
      <Tag t={t} a={le - 0.1} x={h2[0] + 40} y={h2[1] - 70} s={40} c="#3f6fe0">
        LEFT hand
      </Tag>
      <Label t={t} a={la} b={999} x={960} y={130} c={KEY}>
        LATERAL INVERSION
      </Label>
      <Tag t={t} a={la + 0.6} x={960} y={232} s={36}>
        left and right are swapped
      </Tag>
    </g>
  );
};

/* 15 the pinhole camera: tree at TX from TB up to TT, hole at HX,HY, screen at SX */
const TX = 420,
  TB = 930,
  TT = 250,
  HX = 1250,
  HY = 560,
  SX = 1600,
  KI = (SX - HX) / (HX - TX),
  YT = HY + (HY - TT) * KI,
  YB = HY - (TB - HY) * KI;
export const S15: React.FC<T> = ({t}) => {
  const up = wd(15, 'upside'),
    ti = wd(15, 'tiny'),
    bx = wd(15, 'box'),
    tp = wd(15, 'top'),
    thr = wd(15, 'through'),
    bo = wd(15, 'bottom'),
    bo2 = wd(15, 'bottom', 2),
    tp2 = wd(15, 'top', 2),
    ph = wd(15, 'pinhole');
  const z = kf(t, [
      [ti - 0.5, 1],
      [ti + 0.2, 1.9],
      [bx + 0.5, 1.9],
      [tp - 0.3, 1],
    ]),
    bin = pr(t, up - 1.0, up - 0.4, back),
    p1 = kf(
      t,
      [
        [tp, 0],
        [thr, 0.703],
        [bo - 0.15, 1],
      ],
      lin,
    ),
    p2 = kf(
      t,
      [
        [bo2 - 0.6, 0],
        [bo2 + 0.4, 0.703],
        [tp2 - 0.1, 1],
      ],
      lin,
    ),
    img = pr(t, tp2 - 0.1, tp2 + 0.4);
  return (
    <Cam s={z} cx={HX} cy={HY}>
      <Wide id="prom" />
      <g transform={`translate(${TX} ${TB})`}>
        <path d="M0 0L560 44L640 20L40 -8Z" fill="#6b4f3a" opacity=".22" />
        <Tree h={TB - TT} />
      </g>
      <GShadow id="girl" x={1790} y={1015} gh={540} />
      <Kid t={t} id="girl" x={1790} y={1015} gh={540} lx={-0.8} mood={img > 0 ? 'happy2' : 'calm'} />
      <g transform={`translate(0 ${(bin - 1) * 1400})`}>
        <rect x={1215} y={742} width={440} height={22} rx={6} fill="#8a5a33" />
        <rect x={1240} y={764} width={16} height={226} fill="#6b4426" />
        <rect x={1614} y={764} width={16} height={226} fill="#6b4426" />
        <rect x={HX} y={385} width={SX - HX} height={355} fill="#16242c" />
        <path d={`M${HX - 6} 385H${SX}M${HX - 6} 740H${SX}M${HX} 379V${HY - 7}M${HX} ${HY + 7}V746`} stroke="#b0763c" strokeWidth={12} fill="none" />
        <clipPath id="scr15">
          <path d={sheet(SX, 562, 180, 75, 20)} />
        </clipPath>
        <path d={sheet(SX, 562, 180, 75, 20)} fill="#e9f1f4" opacity=".92" />
        <g clipPath="url(#scr15)">
          <g transform={`translate(${SX} ${YB}) scale(${KI} ${-KI})`} opacity={img}>
            <Tree h={TB - TT} />
          </g>
        </g>
        {p1 >= 1 && <Star x={SX} y={YT} r={13} c="#e5484d" />}
        {p2 >= 1 && <circle cx={SX} cy={YB} r={10} fill="#3f8cff" stroke="#fff" strokeWidth={3} />}
      </g>
      <PolyRay
        t={t}
        pts={[
          [TX, TT],
          [HX, HY],
          [SX, YT],
        ]}
        p={p1}
        w={8}
        c="#e5484d"
      />
      <PolyRay
        t={t}
        pts={[
          [TX, TB],
          [HX, HY],
          [SX, YB],
        ]}
        p={p2}
        w={8}
        c="#2f6fe0"
      />
      <Star x={TX} y={TT} r={28} c="#e5484d" />
      <circle cx={TX} cy={TB} r={20} fill="#3f8cff" stroke="#fff" strokeWidth={5} />
      <Spark x={HX} y={HY} r={46 * pr(t, ti, ti + 0.2) * (1 - pr(t, ti + 0.5, ti + 0.9))} />
      <Tag t={t} a={ti} b={tp - 0.4} x={HX - 130} y={HY + 74} s={26}>
        tiny hole
      </Tag>
      <Tag t={t} a={tp2 + 0.2} x={1500} y={310} s={38}>
        upside down (inverted)
      </Tag>
      <Label t={t} a={ph} b={999} x={860} y={130} c={KEY}>
        PINHOLE CAMERA
      </Label>
    </Cam>
  );
};

/* 16 and 17: the periscope */
const Girl16: React.FC<{t: number; mood: any}> = ({t, mood}) => <Kid t={t} id="peek" x={762.2} y={1171.7} gh={364.2} mood={mood} lx={0.8} />;
export const S16: React.FC<T> = ({t}) => {
  const su = wd(16, 'submarine'),
    ti = wd(16, 'tilted'),
    tu = wd(16, 'tube'),
    en = wd(16, 'enters'),
    dn = wd(16, 'down'),
    ag = wd(16, 'again'),
    ey = wd(16, 'eye'),
    pe = wd(16, 'periscope');
  const p = kf(
      t,
      [
        [en, 0],
        [dn - 0.1, 0.449],
        [ag - 0.05, 0.897],
        [ey - 0.1, 1],
      ],
      lin,
    ),
    [lx, ly, ld] = along(SUBP, p);
  return (
    <g>
      <SeaBase t={t} cut={pr(t, su - 0.2, su + 0.5)} fm="happy2">
        <Girl16 t={t} mood={t > ey - 0.1 ? 'happy2' : 'calm'} />
      </SeaBase>
      <Peri up={pr(t, tu - 0.4, tu + 0.5, eo)} m1={pr(t, ti - 0.1, ti + 0.25, back)} m2={pr(t, ti + 0.2, ti + 0.55, back)} />
      <PolyRay t={t} pts={SUBP} p={p} w={7} />
      {p > 0 && p < 1 && <Lumo t={t} x={lx} y={ly} r={22} dir={ld} trail={0.6} />}
      <Inset t={t} a={ey + 0.1} x={430} y={390} r={150} id="see16" bg="#1c3f6e" title="what she sees">
        <rect x={-150} y={96} width={300} height={60} fill="#1787a6" />
        <rect x={-150} y={84} width={300} height={16} fill="#f4f1e8" />
        <Kid t={t} id="friend" x={0} y={330} gh={520} mood="happy2" />
      </Inset>
      <Label t={t} a={pe} b={999} x={1400} y={120} c={KEY}>
        PERISCOPE
      </Label>
    </g>
  );
};
export const S17: React.FC<T> = ({t}) => {
  const nv = wd(17, 'never'),
    bo = wd(17, 'bounced'),
    tw = wd(17, 'twice');
  const p = kf(
      t,
      [
        [nv, 0],
        [bo + 0.3, 0.449],
        [tw, 0.897],
        [tw + 0.45, 1],
      ],
      lin,
    ),
    [lx, ly, ld] = along(SUBP, p);
  return (
    <Cam
      s={kf(t, [
        [L(17) - 0.3, 1],
        [L(17) + 0.9, 1.12],
      ])}
      cx={900}
      cy={600}
    >
      <SeaBase t={t} cut={1} fm="happy2">
        <Girl16 t={t} mood="happy2" />
      </SeaBase>
      <Peri />
      <PolyRay t={t} pts={SUBP} w={7} o={0.4} />
      <PolyRay t={t} pts={SUBP} p={p} w={7} />
      {p > 0 && p < 1 && <Lumo t={t} x={lx} y={ly} r={26} dir={ld} trail={0.6} />}
      <Tag t={t} a={nv + 0.5} x={1230} y={236} s={32}>
        straight
      </Tag>
      <Tag t={t} a={bo + 0.7} x={1060} y={580} s={32}>
        straight
      </Tag>
      <Num t={t} a={bo + 0.3} n={1} x={848} y={262} />
      <Num t={t} a={tw} n={2} x={1036} y={900} />
    </Cam>
  );
};

/* 18 the honest footnote */
export const S18: React.FC<T> = ({t}) => {
  const hi = wd(18, 'higher'),
    be = wd(18, 'bend'),
    bu = wd(18, 'but'),
    stb = wd(18, 'stubborn');
  const A = pr(t, bu - 0.3, bu + 0.1),
    pts: P[] = [
      [120, 600],
      [930, 600],
      [1800, 478],
    ],
    p = kf(
      t,
      [
        [hi + 0.4, 0],
        [be, 0.48],
        [bu - 0.25, 1],
      ],
      lin,
    ),
    [lx, ly, ld] = along(pts, p),
    ic = pr(t, bu + 0.5, bu + 0.9, back);
  return (
    <g>
      <Bg a="#14506a" b="#07202b" id="s18" />
      {A < 1 && (
        <g opacity={1 - A}>
          <rect x={895} y={-20} width={70} height={565} rx={10} fill="#b9603f" />
          <rect x={940} y={-20} width={25} height={565} rx={10} fill="#8f4429" opacity=".5" />
          <Ray t={t} x1={930} y1={600} x2={1800} y2={600} p={pr(t, be, be + 0.5)} w={7} dash c="#fff" o={0.6} />
          <PolyRay t={t} pts={pts} p={p} w={8} />
          {p > 0 && <Lumo t={t} x={lx} y={ly} r={32} dir={ld} trail={p < 1 ? 0.8 : 0} mood={t > be ? 'shock' : 'sly'} lx={0.7} />}
          <Tag t={t} a={hi} x={560} y={900} s={38}>
            a topic for higher classes
          </Tag>
          <Tag t={t} a={be + 0.1} x={1440} y={360} s={36}>
            bends a tiny bit
          </Tag>
        </g>
      )}
      {A > 0 && (
        <g opacity={A}>
          <Lumo t={t} x={330} y={600} r={110} lx={0.5} />
          <Ray t={t} x1={470} y1={600} x2={760} y2={600} w={12} />
          <g transform={`translate(1090 600) scale(${ic})`}>
            <circle r={150} fill="#0f3442" />
            <circle cx={-30} cy={0} r={34} fill="#e5484d" />
            <polygon points="-18,-32 110,-74 110,74 -18,32" fill="#04121c" opacity=".6" />
            <rect x={104} y={-100} width={14} height={200} rx={5} fill="#dfe9ee" />
            <Tag t={t} a={bu + 0.6} x={0} y={205} s={36}>
              shadows
            </Tag>
          </g>
          <g transform={`translate(1520 600) scale(${ic})`}>
            <circle r={150} fill="#0f3442" />
            <Mirror x={0} y={60} a={180} len={190} />
            <path d="M-90 -80L0 56L90 -80" stroke="#ffe27a" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <Tag t={t} a={bu + 0.6} x={0} y={205} s={36}>
              mirrors
            </Tag>
          </g>
          <Label t={t} a={stb} b={999} x={960} y={190} c={KEY} s={58}>
            LIGHT TRAVELS IN A STRAIGHT LINE
          </Label>
        </g>
      )}
    </g>
  );
};

/* 19 home, with your shadow */
export const S19: React.FC<T> = ({t}) => {
  const ex = wd(19, 'exact'),
    st = wd(19, 'stopped'),
    fl = wd(19, 'flew'),
    pf = wd(19, 'perfectly'),
    jo = wd(19, 'journey'),
    land = jo + 0.95;
  const wk = pr(t, L(19) - 0.3, ex - 0.5, lin),
    dx = -330 * (1 - wk) * (1 - wk),
    bob = wk < 1 ? Math.abs(Math.sin(t * 5.2)) * 9 : 0,
    gx = 470 + dx,
    gh = 560,
    FY = 965;
  const G = at('girl', gx, FY, gh, 232, 178),
    hits: P[] = [at('girl', gx, FY, gh, 160, 150), at('girl', gx, FY, gh, 90, 420), at('girl', gx, FY, gh, 110, 760)],
    rp = pr(t, ex - 0.2, ex + 0.5, eo),
    lp = pr(t, jo - 0.25, land, ei),
    hot = pr(t, land, land + 0.3),
    box = pr(t, fl - 0.2, fl + 0.2, back);
  return (
    <g>
      <Wide id="prom" y={-40} />
      <Glow x={0} y={20} r={560 + sn(t, 1.1) * 14} c="#fff3c4" o={0.75} />
      <GShadow id="dad" x={1080 + dx} y={FY} gh={gh} />
      <GShadow id="friend" x={1370 + dx} y={FY} gh={gh} />
      <GShadow id="girl" x={gx} y={FY} gh={gh} o={mix(0.3, 0.5, pr(t, ex, ex + 0.4))} />
      <Kid t={t} id="dad" x={1080 + dx} y={FY - bob} gh={gh} lx={0.5} seed={0.3} />
      <Kid t={t} id="friend" x={1370 + dx} y={FY - bob * 0.8} gh={gh} mood="happy2" lx={-0.4} seed={0.8} />
      {hits.map((h, i) => (
        <Ray key={i} t={t} x1={40} y1={50} x2={h[0]} y2={h[1]} p={rp} w={7} />
      ))}
      {hot > 0 && <Glow x={G[0]} y={G[1] + 120} r={260 + hot * 120} c="#ffe9a8" o={0.8} />}
      <Kid t={t} id="girl" x={gx} y={FY - bob} gh={gh} mood={t > ex - 0.5 ? 'happy2' : 'calm'} lx={t > jo ? -0.7 : 0.3} ly={t > jo ? -0.4 : 0} />
      <Tag t={t} a={st - 0.3} x={790} y={1046} s={34}>
        the sunlight you stopped
      </Tag>
      {box > 0 && (
        <g transform={`translate(1490 190) scale(${box})`}>
          <rect x={-380} y={-125} width={760} height={250} rx={30} fill="#0b2531" opacity=".92" />
          <Ray t={t} x1={-250} y1={20} x2={285} y2={20} w={6} />
          <Sun t={t} x={-300} y={20} r={38} />
          <Earth t={t} x={310} y={20} r={22} />
          <Txt x={10} y={-40} s={46}>
            8 min 20 s
          </Txt>
          <Tag t={t} a={pf - 0.1} x={10} y={84} s={30} c={KEY}>
            one straight line
          </Tag>
        </g>
      )}
      {lp > 0 && hot < 1 && (
        <Lumo
          t={t}
          x={mix(40, G[0], lp)}
          y={mix(50, G[1], lp)}
          r={30}
          dir={(Math.atan2(G[1] - 50, G[0] - 40) * 180) / Math.PI}
          trail={0.9}
          o={1 - hot}
        />
      )}
      <Recap
        t={t}
        a={LE(19) + 0.9}
        rows={[
          'Light travels in a straight line.',
          'Opaque things stop light and cast shadows.',
          'A mirror reflects light.',
          'Image: same size, upright, left-right swapped.',
          'A pinhole camera gives an upside-down image.',
        ]}
      />
    </g>
  );
};
