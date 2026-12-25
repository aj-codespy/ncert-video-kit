import React from 'react';
import {Cam, Glow, Label, Stars, pr, eo, ei, eio, back, cl, mix, kf, rnd, sn, fontFamily, L, LE, wd} from '@kit';
import {Wide, Bg, Txt, Poof, Tag, Ball, Num, Cross, Inset, GOLD, P} from '@kit';
import {Sun, Kid, at, GShadow, Sil, Lumo, Ray, Torch, Stand, Card, Panel, Beam, Umbra, shadowR, Earth, Sub, Boat, Water} from './cast';
type T = {t: number};
export const KEY = '#e0562f';

/* 0 sunlight on a face, and where it came from */
export const S0: React.FC<T> = ({t}) => {
  const lf = wd(0, 'left'),
    ago = wd(0, 'ago'),
    cr = wd(0, 'crossed'),
    way = wd(0, 'way'),
    nv = wd(0, 'never');
  const sp = pr(t, lf - 0.25, lf + 0.15);
  const z = kf(t, [
    [0, 1.04],
    [lf, 1.5],
  ]);
  const f = at('girl', 1180, 1015, 620, 232, 178);
  const lp = pr(t, lf + 0.3, ago + 0.1, eio),
    lx = mix(390, 1632, lp),
    sec = Math.round(lp * 500);
  const br = pr(t, cr - 0.1, cr + 0.4),
    ru = pr(t, way - 0.5, way + 0.1, eo);
  return (
    <g>
      {sp < 1 && (
        <Cam s={z} cx={1180} cy={470}>
          <Wide id="prom" />
          <Glow x={0} y={60} r={520 + sn(t, 1.1) * 14} c="#fff3c4" o={0.7} />
          <GShadow id="dad" x={1420} y={1015} gh={620} />
          <GShadow id="girl" x={1180} y={1015} gh={620} />
          <Kid t={t} id="dad" x={1420} y={1015} gh={620} lx={-0.5} seed={0.3} />
          <Ray t={t} x1={40} y1={90} x2={f[0] - 36} y2={f[1] - 12} p={pr(t, 0.25, 1.0, eo)} w={9} />
          <Kid t={t} id="girl" x={1180} y={1015} gh={620} mood={t > 1.3 ? 'happy2' : 'calm'} lx={-0.6} ly={-0.3} />
          <Glow x={f[0] - 10} y={f[1]} r={120} c="#ffe9a8" o={0.5 * pr(t, 0.9, 1.5)} />
        </Cam>
      )}
      {sp > 0 && (
        <g opacity={sp}>
          <Bg a="#10305a" b="#050b1c" id="sp0" cx={0.15} />
          <Stars t={t} n={70} c="#9fb6ff" seed={3} />
          <g transform={`translate(0 ${(1 - ru) * 520})`}>
            <rect x={380} y={592} width={1254} height={52} rx={6} fill="#f3e2b3" />
            {[...Array(42)].map((_, i) => (
              <rect key={i} x={394 + i * 30} y={592} width={4} height={i % 5 ? 16 : 28} fill="#8a6a45" />
            ))}
          </g>
          <Ray t={t} x1={380} y1={560} x2={1634} y2={560} p={lp} w={10} />
          <Sun t={t} x={215} y={560} r={150} lx={0.6} />
          <Earth t={t} x={1700} y={560} r={62} />
          {lp < 1 && <Lumo t={t} x={lx} y={560} r={34} trail={lp > 0 ? 1 : 0} lx={0.8} />}
          <Tag t={t} a={lf + 0.4} x={215} y={800} s={32}>
            Sun
          </Tag>
          <Tag t={t} a={lf + 0.5} x={1700} y={690} s={32}>
            Earth
          </Tag>
          <Txt x={960} y={330} s={110} o={pr(t, lf + 0.2, lf + 0.5)}>{`${Math.floor(sec / 60)} min ${String(sec % 60).padStart(2, '0')} s`}</Txt>
          <g opacity={br}>
            <path d="M380 700V740M380 720H1634M1634 700V740" stroke={GOLD} strokeWidth={8} fill="none" strokeLinecap="round" />
            <Txt x={1007} y={815} s={72} c={GOLD}>
              150 million km
            </Txt>
          </g>
          <Label t={t} a={nv} b={999} x={960} y={950} c={KEY}>
            TURNS: 0
          </Label>
          <Txt x={1890} y={1056} s={26} o={0.55} anchor="end">
            not to scale
          </Txt>
        </g>
      )}
    </g>
  );
};

/* 1 the stubborn rule */
export const S1: React.FC<T> = ({t}) => {
  const str = wd(1, 'straight'),
    ar = wd(1, 'around'),
    hit = ar - 0.55;
  const go = pr(t, str + 0.2, hit, eio),
    x = mix(380, 1196, go),
    wall = pr(t, str + 0.4, str + 0.8, back),
    dr = pr(t, ar - 0.1, ar + 0.5);
  return (
    <g>
      <Bg a="#14506a" b="#07202b" id="s1" />
      <Ray t={t} x1={380} y1={600} x2={x} y2={600} w={12} o={go > 0 ? 1 : 0} />
      <g transform={`translate(0 ${(1 - wall) * 760})`}>
        <rect x={1280} y={330} width={120} height={540} rx={12} fill="#b9603f" />
        {[...Array(9)].map((_, i) => (
          <rect key={i} x={1280} y={386 + i * 60} width={120} height={6} fill="#8f4429" />
        ))}
        <rect x={1370} y={330} width={30} height={540} rx={12} fill="#8f4429" opacity=".5" />
      </g>
      {dr > 0 && (
        <path
          d="M1210 500Q1340 120 1480 500"
          stroke="#fff"
          strokeWidth={9}
          strokeDasharray="4 26"
          strokeLinecap="round"
          fill="none"
          opacity={0.75 * dr}
        />
      )}
      <Cross t={t} a={ar + 0.35} x={1340} y={300} s={46} />
      <Lumo
        t={t}
        x={x + (t > hit && t < hit + 0.3 ? Math.sin((t - hit) * 60) * 6 : 0)}
        y={600}
        r={84 * pr(t, L(1) - 0.25, L(1) + 0.2, back)}
        mood={t > hit && t < hit + 0.5 ? 'shock' : 'sly'}
        trail={go > 0 && go < 1 ? 1 : 0}
        lx={t > hit ? 0.9 : 0.3}
      />
      <Label t={t} a={str} b={999} x={960} y={170} c={KEY} s={58}>
        LIGHT TRAVELS IN A STRAIGHT LINE
      </Label>
      <Tag t={t} a={wd(1, 'rule') - 0.1} b={str - 0.1} x={960} y={880} s={44}>
        one stubborn rule
      </Tag>
      <Tag t={t} a={ar} x={960} y={980} s={40}>
        it does not go around things
      </Tag>
    </g>
  );
};

/* 2 the candle and the pipe */
const Candle: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g>
    <Glow x={x} y={y} r={150 + sn(t, 0.31) * 10} c="#ffcf6a" o={0.6} />
    <ellipse cx={x} cy={846} rx={70} ry={14} fill="#8e9daa" />
    <rect x={x - 9} y={y + 160} width={18} height={846 - y - 160} fill="#b8c5cf" />
    <ellipse cx={x} cy={y + 160} rx={40} ry={10} fill="#8e9daa" />
    <rect x={x - 22} y={y + 42} width={44} height={118} rx={5} fill="#fff3d6" />
    <rect x={x + 6} y={y + 42} width={16} height={118} rx={5} fill="#e9d6ad" />
    <rect x={x - 2} y={y + 28} width={4} height={16} fill="#3a2a1a" />
    <path
      transform={`translate(${x} ${y + 30}) scale(${1 + sn(t, 0.23) * 0.06} ${1 + sn(t, 0.17) * 0.08})`}
      d="M0-62C22-30 26-8 0 0C-26-8-22-30 0-62Z"
      fill="#ffb52e"
    />
    <path transform={`translate(${x} ${y + 30})`} d="M0-36C11-18 13-5 0 0C-13-5-11-18 0-36Z" fill="#fff3b0" />
  </g>
);
export const S2: React.FC<T> = ({t}) => {
  const pi = wd(2, 'pipe'),
    th = wd(2, 'there'),
    be = wd(2, 'bend'),
    go = wd(2, 'gone'),
    re = wd(2, 'refused');
  const ang = (35 * pr(t, be - 0.1, be + 0.9, eio) * Math.PI) / 180,
    M: P = [900, 480],
    ne: P = [M[0] - 290 * Math.cos(ang), M[1] + 290 * Math.sin(ang)],
    E: P = [ne[0] - 50, ne[1]];
  const pin = pr(t, pi - 0.5, pi - 0.05, back),
    ray = pr(t, pi + 0.1, th - 0.2),
    bent = t > be - 0.05,
    see = bent ? 0 : pr(t, th - 0.2, th);
  const pts = `1190,480 900,480 ${ne[0]},${ne[1]}`;
  return (
    <g>
      <Wide id="lab" />
      <rect width={1920} height={1080} fill="#041018" opacity=".3" />
      <Candle t={t} x={1330} y={450} />
      <clipPath id="desk2">
        <rect width={1920} height={848} />
      </clipPath>
      <g clipPath="url(#desk2)">
        <Kid t={t} id="peek" x={E[0] - 78.9} y={E[1] + 650.4} gh={760} mood={t > go ? 'worry' : t > th - 0.1 && !bent ? 'happy2' : 'calm'} lx={0.8} />
      </g>
      <g transform={`translate(0 ${(pin - 1) * 700})`}>
        <polyline points={pts} stroke="#8e9daa" strokeWidth={60} fill="none" strokeLinejoin="round" />
        <polyline points={pts} stroke="#0e222c" strokeWidth={36} fill="none" strokeLinejoin="round" />
      </g>
      <Ray t={t} x1={1304} y1={480} x2={bent ? M[0] + 14 : E[0] + 8} y2={480} p={bent ? 1 : ray} w={8} />
      <Cross t={t} a={be + 0.9} x={M[0] - 10} y={M[1] - 70} s={34} />
      {t > re - 0.1 && <Lumo t={t} x={M[0] + 60} y={480} r={30 * pr(t, re - 0.1, re + 0.25, back)} mood="sly" lx={-0.6} ly={0.5} />}
      <Inset t={t} a={th - 0.25} x={300} y={300} r={110} id="see2" bg="#050d12" title="what she sees">
        <circle r={110} fill="#1a2c36" />
        <circle r={78} fill="#0e1c24" />
        <circle r={46} fill="#050d12" />
        <g opacity={see}>
          <Glow x={0} y={0} r={60} c="#ffcf6a" o={0.9} />
          <path d="M0-34C13-16 15-4 0 2C-15-4-13-16 0-34Z" fill="#ffb52e" />
          <path d="M0-18C6-9 7-2 0 2C-7-2-6-9 0-18Z" fill="#fff3b0" />
        </g>
      </Inset>
      <Tag t={t} a={go} x={300} y={460} s={34} c="#e5484d">
        flame gone
      </Tag>
      <Tag t={t} a={re} x={1040} y={330} s={36}>
        light will not follow the bend
      </Tag>
    </g>
  );
};

/* 3 so how does a submarine see? */
export const SeaBase: React.FC<{t: number; cut?: number; sway?: number; fm?: any; children?: any}> = ({
  t,
  cut = 0,
  sway = 0,
  fm = 'calm',
  children,
}) => (
  <g>
    <Wide id="sea" y={54} />
    <Boat />
    <Kid t={t} id="friend" x={1520} y={604} gh={364.2} mood={fm} lx={-0.7} a={sway * sn(t, 1.4) * 1.5} seed={0.8} />
    <Water t={t} />
    <Sub t={t} cut={cut}>
      {children}
    </Sub>
  </g>
);
export const S3: React.FC<T> = ({t}) => {
  const od = wd(3, 'odd'),
    su = wd(3, 'submarine'),
    wa = wd(3, 'waves');
  const z = kf(t, [
      [od + 0.7, 1.5],
      [su - 0.3, 1],
    ]),
    lp = pr(t, od + 0.9, su + 0.2, eio),
    x = mix(1500, -140, lp),
    q = pr(t, wa - 0.1, wa + 0.3, back);
  return (
    <Cam s={z} cx={1600} cy={250}>
      <SeaBase t={t} sway={1} fm="happy2" />
      <Ray t={t} x1={1500} y1={300} x2={x} y2={300} w={8} o={lp > 0 ? 1 : 0} />
      <Lumo t={t} x={x} y={300} r={30} dir={180} trail={lp > 0 && lp < 1 ? 1 : 0} lx={-0.8} o={lp > 0 ? 1 : 0} />
      <g transform={`translate(940 500) scale(${q})`}>
        <circle r={120} fill="#0b2531" opacity=".85" />
        <text y={72} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={200} fill={GOLD}>
          ?
        </text>
      </g>
    </Cam>
  );
};

/* 4 to 9: the bench. A torch at XS shines along YS on a screen at XW */
export const XS = 330,
  YS = 520,
  XW = 1560,
  PX = 930,
  PY = 600,
  BR = 60,
  RED = '#e5484d',
  BLUE = '#3f8cff';
export const Bench: React.FC<{t: number; on?: number; children?: any}> = ({t, on = 1, children}) => (
  <g>
    <Wide id="lab" />
    <rect width={1920} height={1080} fill="#041018" opacity=".32" />
    <Stand x={190} y0={545} />
    {children}
    <Torch x={XS} y={YS} on={on} />
  </g>
);
const Beaker: React.FC<{x: number; dy: number}> = ({x, dy}) => (
  <g transform={`translate(${x} ${dy})`}>
    <rect x={-110} y={690} width={220} height={215} rx={8} fill="#8a5a33" />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-110} y={752 + i * 54} width={220} height={6} fill="#6b4426" />
    ))}
    <rect x={-86} y={440} width={172} height={250} fill="#8fd4ff" opacity=".4" />
    <path d="M-90 380V690H90V380" fill="none" stroke="#e6f6ff" strokeWidth={7} strokeLinejoin="round" opacity=".9" />
    <rect x={-86} y={436} width={172} height={8} fill="#d6f1ff" opacity=".8" />
  </g>
);
export const S4: React.FC<T> = ({t}) => {
  const a = wd(4, 'watch'),
    g = wd(4, 'glass'),
    w = wd(4, 'water'),
    tr = wd(4, 'transparent'),
    tc = wd(4, 'tracing'),
    tl = wd(4, 'translucent');
  const on = pr(t, a - 0.1, a + 0.4, eo),
    front = mix(XS, XW, on),
    out = pr(t, tc - 0.65, tc - 0.25, ei),
    paper = pr(t, tc + 0.15, tc + 0.3),
    dimv = mix(1, 0.3, paper);
  return (
    <Bench t={t} on={on}>
      <Beam xs={XS} ys={YS} xe={XW} hh={255} x2={Math.min(PX, front)} />
      <Beam xs={XS} ys={YS} xe={XW} hh={255} x1={PX} x2={front} o={dimv} />
      <Stand x={XW} y0={700} />
      <Card x={XW} y={YS} lit={pr(t, a + 0.3, a + 0.45) * mix(0.95, 0.3, paper)} />
      <Beaker x={1200} dy={mix(820, 0, pr(t, w - 0.3, w + 0.15, back)) + 700 * out} />
      <Panel x={PX} y={mix(-420, PY, pr(t, g - 0.3, g + 0.15, back)) - 1100 * out} kind="glass" hh={300} />
      <Panel x={PX} y={mix(-420, PY, pr(t, tc - 0.15, tc + 0.3, back))} kind="paper" hh={300} />
      <Label t={t} a={tr} b={tc - 0.5} x={960} y={130} c={KEY}>
        TRANSPARENT
      </Label>
      <Tag t={t} a={tr + 0.3} b={tc - 0.5} x={960} y={232} s={36}>
        almost all the light passes through
      </Tag>
      <Label t={t} a={tl} b={999} x={960} y={130} c={KEY}>
        TRANSLUCENT
      </Label>
      <Tag t={t} a={tl + 0.3} x={960} y={232} s={36}>
        only some light passes through
      </Tag>
    </Bench>
  );
};

/* the room: a lamp at LP, the girl, and her shadow thrown on the wall */
export const LP: P = [1590, 525];
const SS = 1.5;
export const RoomSc: React.FC<{t: number; gx: number; rays?: number; sh?: number; dash?: number; mood?: any; hop?: number}> = ({
  t,
  gx,
  rays = 1,
  sh = 0,
  dash = 0,
  mood = 'calm',
  hop = 0,
}) => {
  const gy = 1010 - hop,
    far = (p: P): P => [LP[0] + SS * (p[0] - LP[0]), LP[1] + SS * (p[1] - LP[1])];
  const top = at('girl', gx, gy, 600, 236, 6),
    hits: P[] = [at('girl', gx, gy, 600, 330, 170), at('girl', gx, gy, 600, 400, 430), at('girl', gx, gy, 600, 345, 800)],
    tf = far(top);
  return (
    <g>
      <Wide id="room" />
      <Sil id="girl" x={gx} y={gy} gh={600} lx={LP[0]} ly={LP[1]} s={SS} o={0.5 * sh} />
      {dash > 0 &&
        hits.map((h, i) => {
          const f = far(h);
          return (
            <Ray
              key={i}
              t={t}
              x1={h[0] - 30}
              y1={h[1] + ((f[1] - h[1]) * 30) / (h[0] - f[0])}
              x2={f[0]}
              y2={f[1]}
              p={dash}
              w={8}
              dash
              c="#fff3c4"
              o={0.7}
            />
          );
        })}
      <Ray t={t} x1={LP[0] - 20} y1={LP[1]} x2={tf[0]} y2={tf[1]} p={rays} w={7} />
      {hits.map((h, i) => (
        <Ray key={i} t={t} x1={LP[0] - 20} y1={LP[1] + 8} x2={h[0]} y2={h[1]} p={rays} w={7} />
      ))}
      <Kid t={t} id="girl" x={gx} y={gy} gh={600} mood={mood} lx={0.5} />
      <Glow x={LP[0]} y={LP[1]} r={110} c="#fff3b0" o={0.8} />
    </g>
  );
};
export const S5: React.FC<T> = ({t}) => {
  const wo = wd(5, 'wood'),
    you = wd(5, 'you'),
    op = wd(5, 'opaque');
  const open = pr(t, wo - 0.45, wo - 0.25),
    blocked = pr(t, wo + 0.1, wo + 0.2),
    room = pr(t, you - 0.2, you + 0.15);
  return (
    <g>
      {room < 1 && (
        <Bench t={t}>
          <Beam xs={XS} ys={YS} xe={XW} hh={255} x2={PX} />
          <Beam xs={XS} ys={YS} xe={XW} hh={255} x1={PX} o={mix(0.3, 1, open) * (1 - blocked)} />
          <Stand x={XW} y0={700} />
          <Card x={XW} y={YS} lit={mix(0.3, 0.95, open) * (1 - blocked)} />
          <Panel x={PX} y={PY - 1100 * pr(t, L(5) - 0.3, wo - 0.2, ei)} kind="paper" hh={300} />
          <Panel x={PX} y={mix(-420, PY, pr(t, wo - 0.2, wo + 0.2, back))} kind="wood" hh={300} />
          <Tag t={t} a={wo + 0.35} x={1250} y={232} s={36}>
            no light passes through
          </Tag>
        </Bench>
      )}
      {room > 0 && (
        <g opacity={room}>
          <RoomSc t={t} gx={1000} rays={pr(t, you, you + 0.6, eo)} mood="happy2" />
          <Label t={t} a={op} b={999} x={760} y={170} c={KEY}>
            OPAQUE
          </Label>
        </g>
      )}
    </g>
  );
};

/* 6 the shadow */
export const S6: React.FC<T> = ({t}) => {
  const pa = wd(6, 'patch'),
    sh = wd(6, 'shadow'),
    th = wd(6, 'thing'),
    mi = wd(6, 'missing');
  const mv = pr(t, th + 0.2, th + 1.5, eio),
    gx = mix(1000, 1090, mv),
    hop = mv > 0 && mv < 1 ? Math.abs(Math.sin(mv * Math.PI * 3)) * 16 : 0,
    sx = LP[0] + 1.5 * (gx - LP[0]);
  return (
    <g>
      <RoomSc t={t} gx={gx} hop={hop} sh={pr(t, pa - 1.3, pa - 0.2)} dash={pr(t, mi - 1.9, mi - 1.2)} mood={t > th ? 'happy2' : 'calm'} />
      <Label t={t} a={sh} b={999} x={sx} y={250} c={KEY}>
        SHADOW
      </Label>
      <Tag t={t} a={mi - 0.9} x={sx} y={880} s={38}>
        light is missing here
      </Tag>
    </g>
  );
};

/* 7 to 9: a ball, its shadow, and the straight lines that draw it */
export const Rig: React.FC<{t: number; xo: number; c?: string; lines?: number}> = ({t, xo, c = RED, lines = 0}) => {
  const R = shadowR(XS, xo, BR, XW);
  return (
    <g>
      <Beam xs={XS} ys={YS} xe={XW} hh={255} />
      <Umbra xs={XS} ys={YS} xo={xo} r={BR} xw={XW} />
      <Stand x={XW} y0={700} />
      <Card x={XW} y={YS} lit={0.95} R={R} />
      {lines > 0 && [-1, 1].map((d) => <Ray key={d} t={t} x1={XS} y1={YS} x2={XW} y2={YS + d * R} p={lines} w={6} />)}
      <Stand x={xo} y0={YS + BR - 8} />
      <Ball x={xo} y={YS} r={BR} c={c} />
    </g>
  );
};
export const S7: React.FC<T> = ({t}) => {
  const th = wd(7, 'three'),
    so = wd(7, 'source'),
    op = wd(7, 'opaque'),
    sc = wd(7, 'screen');
  return (
    <Bench t={t}>
      <Rig t={t} xo={860} />
      <Tag t={t} a={th - 0.2} x={760} y={120} s={44} c={KEY}>
        a shadow needs 3 things
      </Tag>
      <Num t={t} a={so - 0.1} n={1} x={400} y={360} text="source of light" />
      <Num t={t} a={op - 0.1} n={2} x={860} y={330} text="opaque object" />
      <Num t={t} a={sc - 0.1} n={3} x={1480} y={150} text="screen" />
    </Bench>
  );
};
export const S8: React.FC<T> = ({t}) => {
  const st = wd(8, 'straight'),
    tw = wd(8, 'towards'),
    gr = wd(8, 'grows'),
    wl = wd(8, 'wall'),
    shr = wd(8, 'shrinks');
  const xo = kf(t, [
    [tw - 0.5, 860],
    [gr - 0.1, 640],
    [wl - 0.6, 640],
    [shr - 0.1, 1300],
  ]);
  return (
    <Bench t={t}>
      <Rig t={t} xo={xo} lines={pr(t, st - 0.2, st + 0.6, eo)} />
      <Tag t={t} a={gr} b={wl - 0.5} x={860} y={130} s={42}>
        nearer the light: bigger shadow
      </Tag>
      <Tag t={t} a={shr} x={860} y={130} s={42}>
        nearer the wall: smaller shadow
      </Tag>
    </Bench>
  );
};
export const S9: React.FC<T> = ({t}) => {
  const bl = wd(9, 'blue'),
    sa = wd(9, 'same');
  const xo = mix(1300, 860, pr(t, L(9) - 0.3, L(9) + 0.7, eio));
  return (
    <Bench t={t}>
      <Rig t={t} xo={xo} c={t > bl ? BLUE : RED} lines={1} />
      <Poof t={t} a={bl} x={860} y={YS} r={110} c="#cfe2ff" />
      <Tag t={t} a={wd(9, 'red') - 0.1} b={bl} x={860} y={380} s={36} c={RED}>
        red ball
      </Tag>
      <Tag t={t} a={bl} x={860} y={380} s={36} c={BLUE}>
        blue ball
      </Tag>
      <Tag t={t} a={sa} x={1240} y={130} s={42}>
        same dark shadow
      </Tag>
    </Bench>
  );
};
