// "Your Body Has a Fire Drill"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Motes, Pic, Place, Poof, Pop, Rays, Recap, Sparks, Streaks, Tag, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {BUTTER, Ball2, Bell, Bucket, Bug, CORAL, Candle, Card, Disc, Feather, Flame, Germ, Girl, Glass, Guard, Hat, Heart, Net, OUT, Page, Paint, PaperGerm, Plaster, Puff, Pupil, SKY, Sandwich, Shade, Shelfbox, Sign, Suitcase, Teddy, TissueBox, guardTop, Mortar, Shades, Umbrella, Vial, Watch, Zs, girlAt, popIn, squash, type Feel} from './cast';

type T = {t: number};
const lin = (x: number) => x,
  TEAL2 = '#2fb9bd';
/* The camera, kept inside the painting. Everything is pinned to the painting, so feet stay on its floor and `proj` is exact. */
const look = (v: View): View => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y)};
};
type Stop = [number, number, number, number];
const cam = (t: number, stops: Stop[], ...hits: [number, number][]) => look(hits.reduce((v, [a, k]) => knock(v, t, a, k), fly(t, stops)));
const World: React.FC<{id: string; v: View; children?: any}> = ({id, v, children}) => (
  <Place id={id} v={v} d={1}>
    {children}
  </Place>
);
/** a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; c?: string; children: any}> = ({id, x, y, p, c = '#ffffff', children}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={40 * (1 - p) + 10} />
    </g>
  );
/** a lens on somebody's tummy: what is going on inside */
const Lens: React.FC<{id: string; x: number; y: number; r: number; pic: string; children: any}> = ({id, x, y, r, pic, children}) =>
  r <= 2 ? null : (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 16} fill="#fff" stroke={OUT} strokeWidth={5} />
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Pic id={pic} x={-r * 2.1} y={-r * 1.42} w={r * 4.2} />
        {children}
      </g>
      <circle r={r} fill="none" stroke={CORAL} strokeWidth={9} />
      <path d={`M${-r * 0.8} ${-r * 0.3}A${r * 0.86} ${r * 0.86} 0 0 1 ${-r * 0.3} ${-r * 0.8}`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity=".8" />
    </g>
  );
/** back and forth for ever between two walls: where, and which way */
const dash = (t: number, seed: number, x0 = 60, x1 = 1860, v = 700): [number, boolean] => {
  const W = x1 - x0,
    q = (rnd(seed * 3.7) * 2 * W + t * v * (0.8 + rnd(seed) * 0.5)) % (2 * W);
  return q < W ? [x0 + q, false] : [x1 - (q - W), true];
};
/** a jump from a to b seconds: 0 on the ground, 1 at the top */
const hop = (t: number, a: number, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));
const Petals: React.FC<{t: number; n?: number}> = ({t, n = 16}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const x = (((rnd(i) * 2300 + t * (60 + 60 * rnd(i * 3))) % 2300) + 2300) % 2300,
        y = (rnd(i * 5) * 1100 + t * (40 + 30 * rnd(i * 2))) % 1100;
      return <ellipse key={i} rx={12} ry={7} fill={i % 3 ? '#ffb7c8' : '#fff'} stroke="#e58aa4" strokeWidth={1.5} transform={`translate(${x - 180} ${y + sn(t, 2.3, rnd(i)) * 24}) rotate(${t * 130 * (rnd(i * 4) - 0.4) + i * 40})`} />;
    })}
  </g>
);
/** a thought: three bubbles and a cloud; tail points to (tx, ty) */
const Think: React.FC<T & {x: number; y: number; s?: number; tx: number; ty: number; children: any}> = ({t, x, y, s = 1, tx, ty, children}) =>
  s <= 0.01 ? null : (
    <g>
      {[0.35, 0.62].map((q, i) => (
        <circle key={i} cx={mix(tx, x, q)} cy={mix(ty, y, q) + sn(t, 1.7, i * 0.3) * 3} r={(8 + i * 7) * s} fill="#fff" stroke={OUT} strokeWidth={4} />
      ))}
      <g transform={`translate(${x} ${y + sn(t, 2.4) * 4}) scale(${s})`}>
        <path d="M-66 30A36 36 0 0 1 -62 -34A44 44 0 0 1 8 -58A40 40 0 0 1 70 -22A34 34 0 0 1 58 38A46 46 0 0 1 -8 54A40 40 0 0 1 -66 30Z" fill="#fff" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        {children}
      </g>
    </g>
  );

/* 0  When you were a baby, your body was taught a lesson. You have forgotten it. Your body has not. */
const S0: React.FC<T> = ({t}) => {
  const les = wd(0, 'lesson') - 0.35,
    you = wd(0, 'You', 2) - 0.05,
    forg = wd(0, 'forgotten'),
    body = wd(0, 'body', 2) - 0.25,
    what = wd(0, 'What');
  const BX = 960,
    BY = 1005,
    BH = 740,
    [ux, uy] = girlAt('baby', BX, BY, BH, 429, 660);
  const v1 = cam(t, [[0, 960, 700, 1.36], [1.6, 960, 720, 1.2], [les, 960, 740, 1.24], [les + 0.6, 960, 800, 1.5], [you, 960, 810, 1.55]], [0.35, 10]);
  const v2 = cam(t, [[you, 900, 560, 1.12], [body, 900, 600, 1.2], [body + 0.45, 880, 680, 1.9]], [you + 0.35, 12]);
  const v3 = cam(t, [[body, 960, 520, 1.02], [what - 0.4, 960, 640, 1.18], [what + 0.5, 960, 720, 1.5], [LE(0) + 0.9, 960, 720, 1.55]]);
  const o1 = pr(t, you - 0.12, you + 0.4, eio),
    o2 = pr(t, body, body + 0.5, eio),
    [gx, gy] = proj(v2, 880, 640),
    giggle = t > les + 0.3;
  const lid = pr(t, what, what + 0.3, back) * 1.55 + sn(t, 0.5) * 0.03,
    rattle = t < what ? Math.max(0, Math.sin((t - body) * 4.2)) : 0.2;
  return (
    <g>
      <Paint />
      {o1 < 1 && (
        <World id="clinic" v={v1}>
          <ellipse cx={960} cy={1000} rx={470} ry={62} fill="#ff8f80" stroke={OUT} strokeWidth={5} />
          <ellipse cx={960} cy={996} rx={410} ry={48} fill="#fff4e4" />
          <Ball2 x={mix(300, 640, pr(t, 0, 1.5, eo))} y={972 - hop(t, 0.5, 0.4) * 50} r={42} a={t < 1.5 ? pr(t, 0, 1.5, eo) * 460 : 460} />
          <Teddy t={t} x={1345} y={880} s={1.05} a={sn(t, 1.4) * 3} body />
          <Girl t={t} id="baby" x={BX} y={BY - hop(t, 0.3) * 34 - hop(t, 1.2) * 26 - (giggle ? Math.abs(sn(t, 0.56)) * 8 : 0)} h={BH} mood={t < les - 0.1 ? 'happy2' : t < les + 0.45 ? 'shock' : 'laugh'} ly={t > les - 0.1 ? 1 : 0} lx={sn(t, 2.1) * 0.5} a={sn(t, 0.9) * 2.4} sq={squash(t, 0.68, 0.06)} />
          <Lens id="l0" x={ux} y={uy} r={156 * popIn(t, les, 0.45)} pic="hall">
            <Bell t={t} x={0} y={-136} s={0.62} ring={1} />
            {[0, 1, 2, 3].map((k) => (
              <Guard key={k} t={t} x={-99 + k * 66} y={112 - Math.abs(sn(t, 0.56, k * 0.25)) * 16} s={0.56} kind={k} pose="up" feel="joy" seed={k} />
            ))}
          </Lens>
        </World>
      )}
      <Iris id="i0" x={960} y={600} p={o1} c={GOLD}>
        <World id="bedroom_lit" v={v2}>
          <Girl t={t} id="lost" x={880} y={1045 - hop(t, you + 0.05, 0.3) * 50} h={820} mood={t > forg ? 'worry' : 'shock'} lx={sn(t, 1.3)} ly={-0.4} a={sn(t, 1.5) * 1.6} sq={squash(t, you + 0.34, 0.07)} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${880 + [-340, -210, 330][i]} ${[430, 230, 330][i] + sn(t, 1.4, i * 0.3) * 12}) rotate(${[-16, 4, 16][i] + sn(t, 1.2, i * 0.2) * 9}) scale(${popIn(t, forg - 0.1 + i * 0.12)})`}>
              <text textAnchor="middle" y={54} fontFamily="Montserrat" fontWeight={800} fontSize={170} fill={[CORAL, GOLD, SKY][i]} stroke="#fff" strokeWidth={24} paintOrder="stroke" strokeLinejoin="round">
                ?
              </text>
            </g>
          ))}
        </World>
      </Iris>
      <Iris id="i0b" x={gx} y={gy} p={o2} c={CORAL}>
        <World id="library" v={v3}>
          <Sign x={960} y={450} s={1.1 * popIn(t, body + 0.35) * (1 - pr(t, what - 0.15, what + 0.1, ei))} w={330} a={sn(t, 2.6)}>
            MEMORY
          </Sign>
          <Glow x={960} y={780} r={430} c="#ffe58a" o={0.85 + 0.15 * sn(t, 1)} />
          <g transform={`rotate(${Math.sin(t * 40) * 1.6 * rattle} 960 925)`}>
            <g transform={`translate(966 ${918 - 176 * pr(t, what + 0.12, what + 0.5, back)}) scale(1.02)`}>
              <Hat t={t} perk={pr(t, what + 0.3, what + 0.6)} />
            </g>
            <Shelfbox t={t} x={960} y={926 - rattle * 6} s={1.75} open={lid} badge={false} />
          </g>
          {t > what && <Sparks t={t} n={14} x={760} y={560} w={400} h={260} r={22} c="#ffd23a" />}
          {[0, 1, 2, 3].map((k) => {
            const side = k < 2 ? -1 : 1,
              end = 960 + side * (k % 2 ? 245 : 410),
              q = pr(t, body + 0.1, what - 0.15, eo),
              jump = hop(t, what + 0.08 + k * 0.05, 0.34) * 46;
            return <Guard key={k} t={t} x={mix(960 + side * 1000, end, q)} y={1018 + (k % 2) * 22 - jump} s={1.45} kind={[0, 2, 3, 1][k]} go={q < 0.97 ? 0.8 : 0} pace={2.6} look={-side} ly={-0.3} feel={t > what + 0.08 ? 'shock' : 'happy'} pose={t > what + 0.08 ? 'up' : 'hold'} a={side * (t > what ? 5 : -7)} />;
          })}
        </World>
      </Iris>
    </g>
  );
};

/* the three doors of the corridor, pinned to the painting: hinge side, and what is behind */
const DOORS = [
  {x: 367, w: 161, c: '#7fb0d0', hinge: 0, in: 'broom'},
  {x: 877, w: 165, c: '#ef8370', hinge: 0, in: 'out'},
  {x: 1387, w: 161, c: '#7fb0d0', hinge: 1, in: 'books'},
];
const Door: React.FC<{t: number; i: number; open: number; children?: any}> = ({i, open, children}) => {
  if (open <= 0.01) return null;
  const d = DOORS[i],
    y0 = 537,
    h = 369,
    w = d.w * (1 - open * 0.86);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <clipPath id={'door' + i}>
        <rect x={d.x} y={y0} width={d.w} height={h} />
      </clipPath>
      <g clipPath={`url(#door${i})`}>
        <rect x={d.x} y={y0} width={d.w} height={h} fill={d.in === 'out' ? '#bfeaff' : '#d9cdf2'} />
        {d.in === 'out' ? (
          <g>
            <circle cx={d.x + 116} cy={y0 + 62} r={30} fill={BUTTER} />
            <path d={`M${d.x - 10} ${y0 + 250}Q${d.x + 80} ${y0 + 190} ${d.x + d.w + 10} ${y0 + 240}V${y0 + h}H${d.x - 10}Z`} fill="#a5dc78" />
          </g>
        ) : d.in === 'broom' ? (
          <g stroke={OUT} strokeWidth={4}>
            <path d={`M${d.x} ${y0 + 110}h${d.w}`} strokeWidth={8} stroke="#b89ce0" />
            <path d={`M${d.x + 50} ${y0 + 300}L${d.x + 74} ${y0 + 130}`} strokeWidth={9} stroke="#c98a4a" />
            <path d={`M${d.x + 22} ${y0 + 350}L${d.x + 34} ${y0 + 290}H${d.x + 68}L${d.x + 74} ${y0 + 350}Z`} fill={BUTTER} />
            <Bucket x={d.x + 118} y={y0 + 296} s={0.95} full={false} />
          </g>
        ) : (
          <g stroke={OUT} strokeWidth={4}>
            {[70, 180, 290].map((q, k) => (
              <g key={q}>
                {[0, 1, 2, 3, 4].map((m) => (
                  <rect key={m} x={d.x + 10 + m * 29} y={y0 + q - 62 - ((m + k) % 3) * 9} width={25} height={62 + ((m + k) % 3) * 9} rx={4} fill={[CORAL, BUTTER, SKY, '#8bd45f', '#fff'][(m + k) % 5]} />
                ))}
                <path d={`M${d.x} ${y0 + q + 4}h${d.w}`} strokeWidth={8} stroke="#b89ce0" />
              </g>
            ))}
          </g>
        )}
        {children}
      </g>
      <g transform={d.hinge ? `translate(${d.x + d.w} ${y0}) scale(-1 1)` : `translate(${d.x} ${y0})`}>
        <path d={`M0 0L${w} ${-26 * open}V${h + 30 * open}L0 ${h}Z`} fill={d.c} stroke={OUT} strokeWidth={4} />
        <path d={`M${w * 0.6} ${40 - 14 * open}L${w * 0.82} ${40 - 20 * open}V${176 + 6 * open}L${w * 0.6} ${176 + 3 * open}Z`} fill="#dff3fb" stroke={OUT} strokeWidth={3} />
        <circle cx={w * 0.9} cy={208 + 8 * open} r={8} fill="url(#vSteel)" stroke={OUT} strokeWidth={3} />
      </g>
    </g>
  );
};
const Papers: React.FC<{t: number; a: number; b?: number}> = ({t, a, b = 1e9}) =>
  t < a || t > b ? null : (
    <g>
      {[...Array(14)].map((_, i) => {
        const q = (t - a) * (0.8 + rnd(i) * 0.5) + rnd(i * 3) * 0.6,
          y = 1000 - Math.sin(cl(q / 1.8) * Math.PI) * (420 + 340 * rnd(i * 7));
        return <rect key={i} x={-22} y={-29} width={44} height={58} rx={4} fill={['#fff', '#fff4c9', '#dff3fb'][i % 3]} stroke={OUT} strokeWidth={3.4} transform={`translate(${120 + rnd(i * 5) * 1700 + sn(t, 1.6, rnd(i)) * 50} ${y}) rotate(${sn(t, 1.1, rnd(i * 2)) * 60}) scale(1 ${0.4 + 0.6 * Math.abs(sn(t, 0.9, rnd(i)))})`} />;
      })}
    </g>
  );

/* 1  Visit a school during its very first fire drill ... It takes ten minutes. */
const S1: React.FC<T> = ({t}) => {
  const dive = wd(1, 'drill') - 0.25,
    ring = wd(1, 'rings') - 0.15,
    use = wd(1, 'use') + 0.45,
    out = wd(1, 'It') - 0.12,
    ten = wd(1, 'ten') - 0.05;
  const v1 = cam(t, [[L(1) - 0.4, 560, 700, 1.4], [wd(1, 'school') + 0.2, 760, 640, 1.1], [dive - 0.3, 1000, 640, 1.16], [dive + 0.4, 1400, 700, 2.4]]);
  const v2 = cam(t, [[dive, 820, 600, 1.2], [ring - 0.1, 760, 620, 1.15], [ring + 0.55, 960, 560, 1.03], [use, 960, 580, 1.08]], [ring, 26], [ring + 0.4, 16], [wd(1, 'door'), 10]);
  const v3 = cam(t, [[use, 1050, 620, 1.3], [use + 0.8, 860, 620, 1.36], [out + 0.2, 1000, 620, 1.3]]);
  const v4 = cam(t, [[out, 960, 600, 1.03], [ten + 0.4, 960, 600, 1.06], [LE(1) + 0.8, 960, 620, 1.12]], [ten + 0.2, 16]);
  const [dx, dy] = proj(v1, 1400, 700),
    p1 = pr(t, dive, dive + 0.45, eio),
    p4 = pr(t, out, out + 0.4, eio),
    alarm = t > ring;
  const cuckoo = (a: number) => pr(t, a, a + 0.14, back) * (1 - pr(t, a + 0.5, a + 0.64));
  const o0 = cuckoo(ring + 0.75) + cuckoo(ring + 1.75),
    o2 = cuckoo(ring + 1.25) + cuckoo(ring + 2.2);
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <World id="lawn" v={v1}>
          <Petals t={t} />
          {[0, 1, 2].map((i) => (
            <Pupil key={i} t={t} x={1180 + i * 170 + sn(t, 2.4, i * 0.3) * 30} y={900 + (i % 2) * 24 - Math.abs(sn(t, 0.7, i * 0.21)) * 26} s={0.85} seed={i + 2} feel="joy" up={i % 2} go={0.4} />
          ))}
          <Girl t={t} id="walk" x={mix(420, 1010, pr(t, L(1) - 0.5, dive + 0.4, lin))} y={1030} h={590} mood="happy2" lx={0.4} go={1} />
          {(() => {
            const x = mix(40, 610, pr(t, L(1) - 0.5, dive + 0.4, lin));
            return (
              <g>
                <Pupil t={t} x={x - 170} y={1046} s={1.3} seed={5} go={0.9} l={[-54, -204]} r={[50, -204]} look={0.8} />
                <Pupil t={t} x={x + 170} y={1046} s={1.3} seed={0} go={0.9} l={[-50, -204]} r={[54, -204]} look={0.8} feel="joy" />
                <Sign x={x} y={742 + Math.abs(sn(t, 0.45)) * 10} w={560} a={sn(t, 0.9) * 1.6}>
                  First fire drill!
                </Sign>
              </g>
            );
          })()}
        </World>
      )}
      <Iris id="i1" x={dx} y={dy} p={p1}>
        {t < use && (
          <World id="corridor" v={v2}>
            <Door t={t} i={0} open={o0}>
              <Pupil t={t} x={470} y={920} s={1.15} seed={3} feel="shock" up={1} look={0.8} />
            </Door>
            <Door t={t} i={2} open={o2}>
              <Pupil t={t} x={1450} y={920} s={1.15} seed={4} feel="shock" up={1} look={-0.8} />
            </Door>
            <Bell t={t} x={700} y={214} s={1.45} ring={alarm ? 1 : 0} bracket />
            {!alarm ? (
              <g>
                <Pupil t={t} x={690} y={950} s={1.2} seed={1} feel="sleep" a={sn(t, 3) * 2} />
                <Zs t={t} x={740} y={690} s={0.8} />
                <Girl t={t} id="walk" x={mix(150, 560, pr(t, dive, ring, lin))} y={1045} h={600} go={1} mood="happy2" />
                <Pupil t={t} x={mix(1500, 1240, pr(t, dive, ring, lin))} y={1000} s={1.2} seed={4} go={0.7} flip />
              </g>
            ) : (
              <g>
                <Papers t={t} a={ring} />
                {[0, 1, 2, 3, 5].map((i) => {
                  const [x, f] = dash(t, i + 1, 80, 1840, 880),
                    air = hop(t, ring, 0.35) * 90;
                  return <Pupil key={i} t={t} x={x} y={940 + i * 12 - air} s={1.2 + i * 0.03} seed={i} go={1} pace={3.4} flip={f} feel={i % 2 ? 'shock' : 'worry'} up={i % 3 === 0 ? 1 : 0} a={f ? -7 : 7} look={0.6} />;
                })}
                <Girl t={t} id="lost" x={1010} y={1052 - hop(t, ring, 0.35) * 70} h={690} mood={t < ring + 0.6 ? 'shock' : 'worry'} lx={Math.sign(Math.sin((t - ring) * 5.2)) * 0.95} a={sn(t, 0.9) * 3} sq={squash(t, ring + 0.33, 0.08)} />
                {[0, 7].map((i) => {
                  const [x, f] = dash(t, i + 11, 40, 1880, 1000);
                  return <Pupil key={i} t={t} x={x} y={1066} s={1.45} seed={i + 4} go={1} pace={3.6} flip={f} feel="shock" up={1} a={f ? -9 : 9} />;
                })}
              </g>
            )}
          </World>
        )}
        {t >= use && p4 < 1 && (
          <World id="corridor_blur" v={v3}>
            {/* everybody goes right, one goes left: then she comes back with it */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Pupil key={i} t={t} x={((i * 420 + (t - use) * 760) % 2500) - 280} y={968 + (i % 2) * 20} s={1.35} seed={i} go={1} pace={3} feel={['shock', 'joy', 'worry'][i % 3] as Feel} a={8} look={t < wd(1, 'for') ? 0.6 : t < wd(1, 'for') + 0.5 ? -1 : 0.7} />
            ))}
            {(() => {
              const gone = wd(1, 'for'),
                hx = t < gone ? mix(1500, -160, pr(t, use, gone, (q) => q * q * 0.4 + q * 0.6)) : mix(-60, 1420, pr(t, gone + 0.12, out + 0.45, (q) => 1 - (1 - q) ** 1.5)),
                back2 = t >= gone;
              return (
                <Girl t={t} id="run" x={hx} y={1062} h={800} flip={!back2} go={1} pace={2.4} mood={back2 ? 'laugh' : 'worry'} lx={0.8}>
                  {back2 && <Sandwich t={t} x={905} y={300} s={2.6} a={8 + sn(t, 0.4) * 5} />}
                </Girl>
              );
            })()}
          </World>
        )}
        <Iris id="i1b" x={960} y={620} p={p4} c={GOLD}>
          <World id="lawn" v={v4}>
            <Petals t={t} />
            {/* a queue, more or less */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const x = [250, 430, 560, 1330, 1500, 1690][i],
                q = pr(t, out + i * 0.05, out + 0.55 + i * 0.09, eo);
              return <Pupil key={i} t={t} x={mix(x - 500, x, q)} y={[960, 1040, 930, 1045, 950, 1030][i]} s={1.3} seed={i} go={q < 0.96 ? 1 : 0} flip={i % 2 === 1} feel={(['dizzy', 'worry', 'yawn', 'dizzy', 'worry', 'shock'] as Feel[])[i]} a={[-9, 6, -4, 12, -8, 5][i] + sn(t, 0.8, i * 0.2) * 4} look={sn(t, 1.3, i * 0.3)} />;
            })}
            <Girl t={t} id="lost" x={960} y={1050} h={650} mood={t > ten + 0.6 ? 'worry' : 'happy2'} lx={0.9} ly={0.2} a={sn(t, 1.6) * 1.5}>
              <Sandwich t={t} x={838} y={338} s={2.3} a={-6 + sn(t, 0.9) * 5} bite={t > ten + 0.5} />
            </Girl>
            <g transform={`translate(0 ${(1 - pr(t, ten - 0.2, ten + 0.25, back)) * -520})`}>
              <Watch t={t} x={440} y={352} s={1.15} min={10 * pr(t, ten - 0.1, ten + 0.5, eio)} />
            </g>
          </World>
          <Pop t={t} a={ten} x={1230} y={210} s={128} c="#ffffff" edge={CORAL}>
            10 minutes!
          </Pop>
        </Iris>
      </Iris>
    </g>
  );
};

/* 2  A month later, the bell rings again. Same school, same door, two minutes. Now everybody remembers. */
const S2: React.FC<T> = ({t}) => {
  const mon = wd(2, 'month') - 0.3,
    ring = wd(2, 'bell'),
    walk = wd(2, 'again') - 0.05,
    two = wd(2, 'two') - 0.35,
    now = wd(2, 'everybody') - 0.1,
    rem = wd(2, 'remembers') - 0.05;
  const v1 = cam(t, [[L(2) - 0.4, 960, 540, 1.02], [ring, 960, 540, 1.05], [ring + 0.35, 960, 560, 1.03], [wd(2, 'door') - 0.2, 940, 720, 1.35], [two + 0.4, 960, 720, 1.5]], [ring, 8]);
  const v2 = cam(t, [[two, 960, 600, 1.03], [now - 0.2, 960, 600, 1.06], [rem, 960, 640, 1.22], [LE(2) + 0.9, 960, 650, 1.3]]);
  const [dx, dy] = proj(v1, 960, 720),
    p = pr(t, two, two + 0.45, eio),
    day = Math.min(30, 1 + Math.floor(pr(t, mon, ring - 0.2, eio) * 29)),
    flip = Math.abs(Math.sin(day * 1.57));
  const LINE: ('sand' | number)[] = [0, 3, 'sand', 1, 4, 5];
  return (
    <g>
      <Paint />
      {p < 1 && (
        <World id="corridor" v={v1}>
          <Door t={t} i={1} open={pr(t, ring + 0.3, ring + 0.6, back)} />
          <Bell t={t} x={700} y={214} s={1.45} ring={t > ring && t < two + 0.2 ? 0.8 : 0} bracket />
          {LINE.map((who, i) => {
            // one line, one door: along the floor, then in through the doorway
            const u = 860 - i * 172 + Math.max(0, t - walk) * 330 - (1 - pr(t, mon - 0.3, ring + 0.2, eo)) * 60,
              inn = cl((u - 960) / 190),
              x = Math.min(u, 960),
              y = mix(1000, 902, inn),
              s = mix(1.28, 0.92, inn),
              o = 1 - cl((inn - 0.86) / 0.14),
              go = t > walk ? 1 : 0;
            if (o <= 0) return null;
            return (
              <g key={i} opacity={o}>
                {who === 'sand' ? (
                  <Sandwich t={t} x={x} y={y - hop(t, ring, 0.3) * 40} s={s * 0.95} legs go={go} feel="happy" />
                ) : (
                  <Pupil t={t} x={x} y={y - hop(t, ring, 0.3) * 40} s={s} seed={who} go={go} pace={2} feel="happy" look={0.8} />
                )}
              </g>
            );
          }).reverse()}
          {t < ring + 0.35 ? (
            <Girl t={t} id="walk" x={mix(1480, 1330, pr(t, L(2) - 0.4, ring, lin))} y={1052} h={690} flip go={t < ring ? 1 : 0} pace={1.1} mood="happy2" lx={0.4} />
          ) : (
            <Girl t={t} id="point" x={1350} y={1052 - hop(t, ring + 0.35, 0.3) * 40} h={690} flip mood="happy2" lx={-0.2} ly={-0.3} a={sn(t, 0.8) * 1.5} sq={squash(t, ring + 0.62, 0.06)} />
          )}
          {t < ring + 0.3 && (
            <g transform={`translate(960 300) scale(${popIn(t, mon - 0.15) * (1 - pr(t, ring - 0.05, ring + 0.2, ei))})`}>
              <Page t={t} x={12} y={12} s={1.5} a={3} top="DAY" big="" />
              <g transform={`scale(1 ${day < 30 ? 0.72 + 0.28 * flip : 1})`}>
                <Page t={t} x={0} y={0} s={1.5} a={sn(t, 0.6) * 2} top="DAY" big={String(day)} />
              </g>
            </g>
          )}
        </World>
      )}
      <Iris id="i2" x={dx} y={dy} p={p}>
        <World id="lawn" v={v2}>
          <Petals t={t} />
          {LINE.map((who, i) => {
            const x = [250, 450, 650, 1270, 1470, 1670][i],
              a = two + 0.05,
              q = pr(t, a, a + 0.75, eo),
              X = x - (1 - q) * 700,
              j = hop(t, rem + i * 0.06, 0.4) * 60 + hop(t, rem + 0.75 + i * 0.06, 0.4) * 34,
              b = popIn(t, now + 0.1 + i * 0.08);
            return (
              <g key={i}>
                {who === 'sand' ? (
                  <Sandwich t={t} x={X} y={1012 - j} s={1.35} legs go={q < 0.97 ? 1 : 0} feel={t > rem ? 'joy' : 'happy'} />
                ) : (
                  <Pupil t={t} x={X} y={1012 - j} s={1.3} seed={who} go={q < 0.97 ? 1 : 0} feel={t > rem ? 'joy' : 'happy'} up={t > rem ? 1 : 0} />
                )}
                <Think t={t} x={x + 20} y={who === 'sand' ? 660 : 590} s={b * 0.86} tx={x + 6} ty={who === 'sand' ? 840 : 740}>
                  <rect x={-24} y={-42} width={48} height={78} rx={4} fill="#ef8370" stroke={OUT} strokeWidth={4} />
                  <circle cx={13} cy={0} r={4.5} fill={OUT} />
                </Think>
              </g>
            );
          })}
          <Girl t={t} id="proud" x={960} y={1046 - hop(t, rem, 0.4) * 30} h={680} mood={t > rem ? 'laugh' : 'sly'} a={sn(t, 2.2)} sq={squash(t, rem + 0.38, 0.05)} />
          <g transform={`translate(0 ${(1 - pr(t, two + 0.2, two + 0.6, back)) * -520 - pr(t, now - 0.3, now + 0.1, ei) * 560})`}>
            <Watch t={t} x={440} y={352} s={1.15} min={2 * pr(t, two + 0.4, two + 0.8)} c="#6cc04a" />
          </g>
        </World>
        <Pop t={t} a={two + 0.35} b={now - 0.1} x={1230} y={210} s={128} c="#ffffff" edge="#3f9a4a">
          2 minutes!
        </Pop>
        <Confetti t={t} a={rem} x={960} y={330} n={60} v={1500} />
      </Iris>
    </g>
  );
};

/* 3  Your body is a school too. Its guards are called the immune system. They watch for pathogens. */
const S3: React.FC<T> = ({t}) => {
  const dive = wd(3, 'is') - 0.1,
    too = wd(3, 'school') + 0.02,
    hall = wd(3, 'Its') - 0.2,
    imm = wd(3, 'immune') - 0.1,
    watch = wd(3, 'They') - 0.15,
    path = wd(3, 'pathogens') - 0.1,
    germs = wd(3, 'germs') - 0.15;
  const [tx, ty] = girlAt('proud', 960, 1046, 680, 282, 350);
  const v1 = cam(t, [[L(3) - 0.4, 960, 650, 1.3], [wd(3, 'body'), 960, 660, 1.4], [dive + 0.5, tx, ty, 5]]);
  const v2 = cam(t, [[dive, 960, 640, 1.02], [hall - 0.1, 960, 560, 1.06], [hall + 0.5, 960, 640, 2.6]], [too + 0.1, 10]);
  const v3 = cam(t, [[hall, 1430, 440, 1.45], [hall + 0.55, 1380, 520, 1.35], [hall + 1.1, 1150, 660, 1.22], [imm, 1000, 680, 1.12], [watch, 960, 690, 1.18]], [imm + 0.1, 10]);
  const v4 = cam(t, [[watch, 960, 700, 1.3], [path, 960, 620, 1.45], [path + 0.7, 960, 610, 1.52], [germs, 960, 640, 1.5], [germs + 0.45, 960, 730, 1.3], [LE(3) + 0.8, 960, 730, 1.24]], [path + 0.1, 14]);
  const [x1, y1] = proj(v1, tx, ty),
    [x2, y2] = proj(v2, 960, 640),
    p1 = pr(t, dive, dive + 0.45, eio),
    p2 = pr(t, hall, hall + 0.45, eio),
    back2 = t > germs - 0.1;
  const slide = (i: number) => {
    const a = hall + 0.12 + i * 0.3,
      q = pr(t, a, a + 0.42, (z) => z * z * 0.6 + z * 0.4),
      f = pr(t, a + 0.42, a + 0.8, lin),
      ex = [620, 830, 1040, 1290][i];
    return {x: mix(mix(1930, 1650, q), ex, f), y: mix(mix(352, 420, q), 1015, f * f) - Math.sin(f * Math.PI) * 90, air: f < 1, sq: squash(t, a + 0.8, 0.2), on: t > a, land: a + 0.8};
  };
  const wins: [number, number, number, number, React.ReactNode][] = [
    [570, 500, 126, 74, <Bug key="a" t={t} x={575} y={505 + (1 - popIn(t, path + 0.12, 0.45)) * 170} s={0.9} kind={0} look={0.5} />],
    [957, 510, 137, 71, null],
    [1350, 500, 126, 74, <Bug key="b" t={t} x={1335} y={512 + (1 - popIn(t, path + 0.24, 0.45)) * 170} s={0.85} kind={1} look={-0.5} />],
  ];
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <World id="lawn" v={v1}>
          <Petals t={t} />
          {[250, 450, 1470, 1670].map((x, i) => (
            <Pupil key={i} t={t} x={x} y={1012 - Math.abs(sn(t, 0.8, i * 0.2)) * 14} s={1.3} seed={[0, 3, 4, 5][i]} feel="happy" look={x < 960 ? 0.8 : -0.8} />
          ))}
          <Girl t={t} id="proud" x={960} y={1046} h={680} mood={t > wd(3, 'body') ? 'shock' : 'sly'} ly={t > wd(3, 'body') ? 0.9 : 0} />
          <circle cx={tx} cy={ty} r={90 * popIn(t, wd(3, 'body') - 0.1)} fill="none" stroke={CORAL} strokeWidth={9} strokeDasharray="22 16" transform={`rotate(${t * 60} ${tx} ${ty})`} />
        </World>
      )}
      <Iris id="i3" x={x1} y={y1} p={p1} c={CORAL}>
        {p2 < 1 && (
          <World id="gate" v={v2}>
            <g transform={`translate(960 ${262 - (1 - pr(t, too, too + 0.35, back)) * 330})`}>
              <path d="M-150 -130V-20M150 -130V-20" stroke={OUT} strokeWidth={8} />
              <Sign x={0} y={0} s={1.25} w={470} a={sn(t, 1.4) * 2 * cl(1.6 - (t - too))}>
                BODY SCHOOL
              </Sign>
            </g>
            {[0, 1, 2, 3].map((k) => (
              <Guard key={k} t={t} x={[560, 760, 1160, 1370][k]} y={1010 - hop(t, too + 0.1 + k * 0.05, 0.36) * 70} s={1.15} kind={k} pose={t > too ? 'up' : 'hip'} feel={t > too ? 'joy' : 'happy'} />
            ))}
          </World>
        )}
        <Motes t={t} n={20} c="#fff3c0" />
        <Iris id="i3b" x={x2} y={y2} p={p2}>
          {t < watch ? (
            <World id="hall" v={v3}>
              {[0, 1, 2, 3].map((i) => {
                const s = slide(i),
                  k = [0, 3, 1, 2][i],
                  wrong = i === 3,
                  oops = t > imm + 0.62;
                if (!s.on) return null;
                return (
                  <g key={i}>
                    <Poof t={t} a={s.land} x={s.x} y={1010} r={70} n={8} c="#fff3e6" />
                    <Guard t={t} x={s.x} y={s.y} s={1.55} kind={k} sq={s.sq} a={s.air ? -14 : 0} from={wrong && t > s.land && !oops ? 'back' : 'front'} flip={wrong && !oops && !s.air} pose={s.air ? 'up' : t > imm + i * 0.05 ? 'salute' : 'down'} feel={s.air ? 'joy' : wrong && oops ? 'shock' : t > imm ? 'happy' : 'calm'} look={wrong && oops ? -0.9 : !wrong && t > imm + 0.7 ? 0.9 : 0} />
                  </g>
                );
              })}
            </World>
          ) : (
            <World id="hall" v={v4}>
              {wins.map(([x, y, rx, ry, b], i) => (
                <g key={i}>
                  <clipPath id={'win' + i}>
                    <ellipse cx={x} cy={y} rx={rx} ry={ry} />
                  </clipPath>
                  <g clipPath={`url(#win${i})`}>{b}</g>
                </g>
              ))}
              {/* the one with the hat does not fit in the window */}
              <clipPath id="winm">
                <path d="M820 510A137 71 0 0 0 1094 510V200H820Z" />
              </clipPath>
              <g clipPath="url(#winm)">
                <Germ t={t} x={957} y={644 + (1 - popIn(t, path, 0.45)) * 330} s={0.95} legs={false} shade={false} feel="sly" look={sn(t, 1.4)} r={[80, -40 + sn(t, 0.4) * 14]} />
              </g>
              {[0, 1, 2, 3].map((i) => {
                const k = [0, 3, 1, 2][i],
                  x = [640, 830, 1040, 1240][i];
                return <Guard key={i} t={t} x={x + (back2 ? Math.sin(t * 44 + i) * 2.4 : 0)} y={1000 - hop(t, path + 0.15 + i * 0.05, 0.34) * 50} s={1.35} kind={k} from={back2 ? 'front' : 'back'} pose={back2 ? (['hold', 'up', 'hold', 'up'] as const)[i] : t > path ? 'point' : 'salute'} feel={(['worry', 'shock', 'shock', 'worry'] as Feel[])[i]} look={[0.8, -0.2, 0.2, -0.8][i]} ly={-0.6} />;
              })}
            </World>
          )}
        </Iris>
      </Iris>
      <Pop t={t} a={imm} b={watch - 0.05} x={960} y={170} s={128} c="#ffffff" edge={CORAL}>
        immune system
      </Pop>
      <Pop t={t} a={path} b={germs + 0.05} x={960} y={108} s={116} c="#ffffff" edge="#6b48bd">
        pathogens
      </Pop>
      <Pop t={t} a={germs + 0.1} x={960} y={505} s={88} c="#ffffff" edge="#6b48bd">
        germs that cause disease
      </Pop>
    </g>
  );
};

const Discs: React.FC<{t: number; v?: number; n?: number; seed?: number}> = ({t, v = 110, n = 9, seed = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const k = 0.5 + rnd(i + seed),
        x = 2050 - (((rnd(i * 3 + seed) * 2300 + t * v * k) % 2300) + 2300) % 2300;
      return <Disc key={i} t={t} x={x} y={240 + rnd(i * 5 + seed) * 560 + sn(t, 3, rnd(i)) * 24} r={34 + 40 * k * k} a={t * 40 * (rnd(i * 2) - 0.5) + i * 50} o={0.92} />;
    })}
  </g>
);
/** ripples on the stream bed */
const Ripples: React.FC<{t: number}> = ({t}) => (
  <g>
    {[...Array(22)].map((_, i) => {
      const q = (t * 0.25 + rnd(i)) % 1;
      return <rect key={i} x={560 + rnd(i * 3) * 800 - q * 160} y={930 + rnd(i * 7) * 130} width={60 + 90 * rnd(i)} height={6} rx={3} fill="#fff" opacity={0.8 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

/* 4  But when a new pathogen walks in, nobody knows its face ... So you lie in bed with a fever. */
const BedGirl: React.FC<{t: number; mood: any; shut?: number; lift?: number}> = ({t, mood, shut = 0, lift = 0}) => {
  const br = sn(t, 2.4) * 5;
  return (
    <g>
      <g transform={`translate(1378 ${812 - lift}) rotate(-13)`}>
        <Girl t={t} id="ill" x={0} y={0} h={760} mood={mood} shut={shut} flip shade={false} />
      </g>
      <Teddy t={t} x={1655} y={790} s={0.95} a={12} ill />
      {/* the quilt, drawn over her up to the chin */}
      <path d={`M1502 ${640 + br * 0.3}Q1380 ${612 - br} 1240 ${640 - br}Q1090 ${672 - br} 960 ${716}Q880 716 846 772Q822 812 838 846Q900 834 960 866Q1050 842 1130 886Q1220 860 1310 896Q1390 872 1470 890Q1560 860 1574 790Q1566 690 1502 ${640 + br * 0.3}Z`} fill="url(#vQuilt)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M1380 ${622 - br * 0.6}Q1392 760 1470 888M1240 ${640 - br}Q1226 770 1300 892M1100 ${670 - br}Q1066 790 1126 884M960 716Q922 790 958 864M850 790Q1160 700 1570 768`} stroke="#7fa3d8" strokeWidth={4} fill="none" strokeDasharray="14 12" strokeLinecap="round" />
      {[[1010, 790], [1170, 704], [1190, 806], [1320, 690], [1360, 800], [900, 812]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) rotate(${i * 25}) scale(17)`} d="M0-1L.29-.4L.95-.31L.47.15L.59.81L0 .5L-.59.81L-.47.15L-.95-.31L-.29-.4Z" fill={i % 2 ? '#ffb52e' : CORAL} />
      ))}
      <path d={`M1502 ${640 + br * 0.3}Q1430 ${618 - br} 1382 ${622 - br * 0.6}Q1380 700 1440 756Q1500 800 1574 790Q1566 690 1502 ${640 + br * 0.3}Z`} fill="#fffdf6" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};
const S4: React.FC<T> = ({t}) => {
  const gate = wd(4, 'walks') - 0.25,
    nob = wd(4, 'nobody') - 0.1,
    face = wd(4, 'face') - 0.15,
    hall = wd(4, 'The') - 0.1,
    days = wd(4, 'needs') - 0.1,
    bed = wd(4, 'you') - 0.25,
    fev = wd(4, 'fever') - 0.15;
  const v1 = cam(t, [[L(4) - 0.4, 1300, 620, 1.45], [wd(4, 'new'), 1080, 640, 1.2], [gate + 0.3, 900, 660, 1.3]]);
  const v2 = cam(t, [[gate, 700, 720, 1.3], [nob, 960, 700, 1.12], [face, 1110, 720, 1.24], [hall + 0.4, 1130, 720, 1.32]], [face + 0.1, 12]);
  const v3 = cam(t, [[hall, 960, 700, 1.22], [days, 960, 640, 1.06], [bed, 960, 640, 1.12]], [days + 0.75, 14], [days + 1.6, 14]);
  const v4 = cam(t, [[bed, 1200, 620, 1.18], [fev, 1330, 660, 1.36], [LE(4) + 0.8, 1380, 660, 1.45]]);
  const p1 = pr(t, gate, gate + 0.4, eio),
    p2 = pr(t, hall, hall + 0.4, eio),
    p3 = pr(t, bed, bed + 0.45, eio);
  const gx = mix(1500, 820, pr(t, L(4) - 0.4, gate + 0.4, lin)),
    bobb = sn(t, 1.5) * 14;
  const walkX = mix(120, 740, pr(t, gate, nob + 0.35, lin)),
    still = t > nob + 0.35;
  const tip = Math.sin(cl((t - (nob - 0.55)) / 0.8) * Math.PI);
  const day = Math.min(7, 1 + Math.floor(pr(t, days, bed - 0.35, lin) * 6.99)),
    t1 = days + 0.75,
    t2 = days + 1.6,
    phase = t < days + 0.2 ? 0 : t < days + 1.1 ? 1 : 2;
  const gxx = 960 + (phase >= 1 ? pr(t, days + 0.45, days + 0.7, back) * -230 : 0);
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <World id="stream" v={v1}>
          <Discs t={t} />
          <Ripples t={t} />
          {/* a tourist on a rubber ring */}
          <g transform={`translate(${gx} ${820 + bobb}) rotate(${sn(t, 1.5, 0.2) * 7})`}>
            <Shade y={120} rx={190} o={0.14} />
            <Disc t={t} x={0} y={20} r={190} />
            <Germ t={t} x={0} y={8} s={1.75} feel="joy" legs={false} shade={false} r={[78, -56 + sn(t, 0.45) * 22]} l={[-74, 2]} />
            <path d="M-118 22Q0 112 118 22Q150 34 138 58Q0 150 -138 58Q-150 34 -118 22Z" fill="url(#vRed)" stroke="#a33a3c" strokeWidth={6} strokeLinejoin="round" />
            <path d="M-96 58Q-40 92 24 92" stroke="#ffd0c6" strokeWidth={10} fill="none" strokeLinecap="round" />
          </g>
        </World>
      )}
      <Iris id="i4" x={960} y={620} p={p1} c="#fff0e4">
        {p2 < 1 && (
          <World id="gate" v={v2}>
            {[0, 1, 2, 3].map((i) => {
              const k = [0, 3, 1, 2][i],
                x = 1030 + i * 185,
                up = popIn(t, face + i * 0.06),
                top = [150, 140, 178, 110][i] * 1.35;
              return (
                <g key={i}>
                  <Guard t={t} x={x} y={985 + (i % 2) * 16} s={1.35} kind={k} capUp={i === 0 ? tip * 26 : 0} pose={up > 0.1 ? 'up' : i === 0 && tip > 0.05 ? 'salute' : 'down'} feel={t > nob + 0.1 ? (i % 2 ? 'worry' : 'shock') : 'happy'} look={t > face ? 0 : t > nob + 0.1 ? (i % 2 ? -0.9 : 0.9) : cl((walkX - x) / 200, -1, 1)} />
                  {up > 0 && <Card x={x} y={985 - top - 92} s={0.98 * up} a={[-6, 4, -3, 7][i]} what="?" />}
                </g>
              );
            })}
            <Germ t={t} x={walkX} y={1050} s={1.6} go={still ? 0 : 1} pace={1.5} feel={tip > 0.1 || t > face + 0.5 ? 'joy' : 'sly'} look={0.9} hatUp={tip * 58} hatA={tip * -16} hatX={tip * 22} r={tip > 0.05 ? [60, -44 - tip * 58] : undefined} />
          </World>
        )}
        <Iris id="i4b" x={960} y={640} p={p2}>
          {p3 < 1 && (
            <World id="hall" v={v3}>
              <g transform={`translate(1480 ${335 - (1 - popIn(t, days - 0.1)) * 460})`}>
                <Page t={t} x={10} y={12} s={1.35} a={4} top="DAY" big="" />
                <g transform={`scale(1 ${0.8 + 0.2 * Math.abs(Math.cos(((t - days) / 0.34) * Math.PI))})`}>
                  <Page t={t} x={0} y={0} s={1.35} a={sn(t, 0.7) * 2} top="DAY" big={String(day)} />
                </g>
              </g>
              {/* day 1: tickling. day 3: the net. day 6: a cold shower */}
              {[0, 1].map((i) => (
                <Germ key={i} t={t} x={[215, 1745][i] + sn(t, 1.2, i * 0.4) * 30} y={1000 - Math.abs(sn(t, 0.7, i * 0.3)) * 40} s={0.8 * popIn(t, [t1 + 0.1, t2 + 0.1][i])} feel="joy" seed={i + 2} />
              ))}
              <Germ t={t} x={gxx} y={1020 - Math.abs(sn(t, phase === 0 ? 0.36 : 0.8)) * 26} s={1.7} feel={phase === 2 && t > t2 ? 'joy' : phase === 0 ? 'joy' : 'sly'} look={phase === 1 ? 0.9 : 0} a={sn(t, phase === 0 ? 0.3 : 1.4) * 5} perk={phase === 1 ? 1 : 0} />
              <Guard t={t} x={mix(1385, 1510, pr(t, days + 0.15, days + 0.45))} y={1030} s={1.5} kind={1} flip pose="point" feel={phase === 0 ? 'happy' : 'worry'} a={phase === 0 ? sn(t, 0.3) * 6 : 0} r={phase === 0 ? [96, 6 + sn(t, 0.2) * 14] : undefined}>
                {phase === 0 && <Feather x={98} y={10 + sn(t, 0.2) * 14} s={1.1} a={78 + sn(t, 0.2) * 12} />}
              </Guard>
              {(() => {
                // Chief swings the net, and catches Tiny
                const sw = pr(t, days + 0.35, t1, ei),
                  got = t > t1,
                  inn = pr(t, days + 0.05, days + 0.4, eo),
                  cx = mix(1760, 1270, inn),
                  tx = mix(1640, 1020, inn);
                return (
                  <g>
                    <Guard t={t} x={tx} y={1034} s={1.45} kind={2} go={inn < 0.97 && inn > 0 ? 1 : 0} feel={got ? 'dizzy' : 'happy'} sq={squash(t, t1, 0.25)} look={-0.7} pose={got ? 'hold' : 'up'} />
                    <Guard t={t} x={cx} y={1040} s={1.55} kind={0} go={inn < 0.97 && inn > 0 ? 1 : 0} flip feel={got ? 'shock' : 'grr'} pose="hold" r={[74, -10]} l={[-20, 20]} />
                    {!got ? (
                      <g transform={`translate(${cx - 74 * 1.55} ${1040 - 100 * 1.55}) rotate(${mix(40, -70, sw)})`}>
                        <Net x={0} y={20} s={1.12} />
                      </g>
                    ) : (
                      <g transform={`translate(1020 1030) rotate(${sn(t, 0.3) * 3})`} stroke={OUT} strokeWidth={5} strokeLinecap="round">
                        <path d="M82 -14L140 -150" strokeWidth={14} />
                        <path d="M82 -14L140 -150" strokeWidth={7} stroke="#dba569" />
                        <path d="M-86 -8Q-96 -232 0 -238Q96 -232 86 -8Z" fill="#fff" fillOpacity={0.42} />
                        <path d="M-50 -2Q-56 -170 -10 -236M0 0V-238M50 -2Q56 -170 10 -236M-90 -80Q0 -58 90 -80M-84 -150Q0 -128 84 -150" fill="none" strokeWidth={2.6} opacity={0.5} />
                        <ellipse cy={-6} rx={88} ry={20} fill="none" stroke={CORAL} strokeWidth={10} />
                      </g>
                    )}
                    <Poof t={t} a={t1} x={1020} y={1020} r={110} n={9} c="#fff" />
                  </g>
                );
              })()}
              {(() => {
                const th = pr(t, t2 - 0.3, t2, ei),
                  w = pr(t, t2 - 0.05, t2 + 0.35, lin);
                return (
                  <g>
                    <Guard t={t} x={430} y={1036} s={1.5} kind={3} feel={t > t2 + 0.1 ? 'shock' : 'grr'} pose="hold" l={[40, -10 - th * 30]} r={[72, -14 - th * 30]} />
                    <Bucket x={430 + 92} y={1036 - 150 - th * 40} s={1.35} a={th * 96} full={w <= 0} />
                    {w > 0 && w < 1 && (
                      <g>
                        {[...Array(16)].map((_, i) => {
                          const q = cl(w * 1.3 - rnd(i) * 0.3);
                          return <circle key={i} cx={560 + q * (170 + rnd(i * 3) * 130)} cy={840 - Math.sin(q * Math.PI) * (60 + 120 * rnd(i * 5)) + q * 60} r={12 + 14 * rnd(i * 7)} fill={SKY} stroke={OUT} strokeWidth={3} opacity={1 - q * 0.4} />;
                        })}
                      </g>
                    )}
                  </g>
                );
              })()}
            </World>
          )}
          <Iris id="i4c" x={960} y={620} p={p3} c="#ffd0c6">
            <World id="bedroom" v={v4}>
              <BedGirl t={t} mood="worry" shut={0.55} />
              <Puff t={t} x={1625} y={470} s={1.3} />
              <Glass x={1235} y={634} s={0.85} />
              <TissueBox t={t} x={1110} y={634} s={0.8} />
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${[745, 835, 790][i]} ${[1010, 1030, 1052][i]}) scale(${popIn(t, bed + 0.35 + i * 0.12)})`}>
                  <path d="M-26 0Q-36 -22 -16 -28Q-8 -44 10 -34Q32 -34 28 -12Q34 4 8 4Q-8 10 -26 0Z" fill="#fff" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
                </g>
              ))}
            </World>
          </Iris>
        </Iris>
      </Iris>
      <Pop t={t} a={days + 0.1} b={bed + 0.05} x={620} y={190} s={118} c="#ffffff" edge={CORAL}>
        many days
      </Pop>
      <Pop t={t} a={fev} x={560} y={260} s={128} c="#ffffff" edge={CORAL} r={-3}>
        fever
      </Pop>
    </g>
  );
};

/* 5  In the end, the guards win, and they remember ... This power to fight disease is called immunity. */
const S5: React.FC<T> = ({t}) => {
  const inside = wd(5, 'end') + 0.05,
    win = wd(5, 'win') - 0.1,
    lib = wd(5, 'they') - 0.2,
    rem = wd(5, 'remember') + 0.1,
    gate = wd(5, 'that') - 0.1,
    fast = wd(5, 'faster') - 0.15,
    strong = wd(5, 'stronger') - 0.12,
    room = wd(5, 'This') - 0.1,
    fight = wd(5, 'fight') + 0.05,
    im = wd(5, 'immunity') - 0.12;
  const v0 = cam(t, [[L(5) - 0.4, 1380, 660, 1.45], [inside, 1340, 670, 1.5], [inside + 0.45, 1230, 720, 3]]);
  const v1 = cam(t, [[inside, 640, 760, 1.4], [win - 0.1, 960, 720, 1.25], [win + 0.4, 1220, 660, 1.35], [lib + 0.4, 1300, 640, 1.45]], [win, 20]);
  const v2 = cam(t, [[lib, 960, 760, 1.36], [rem, 960, 690, 1.22], [gate + 0.4, 960, 690, 1.26]]);
  const v3 = cam(t, [[gate, 640, 740, 1.32], [fast - 0.05, 800, 700, 1.16], [strong, 1000, 660, 1.04], [room + 0.4, 960, 640, 1.08]], [fast + 0.15, 14], [strong + 0.1, 22]);
  const v4 = cam(t, [[room, 1080, 640, 1.2], [fight, 960, 620, 1.05], [im, 930, 600, 1.08], [LE(5) + 0.9, 900, 590, 1.12]], [room + 0.62, 12], [fight + 0.42, 14], [im + 0.5, 14]);
  const p0 = pr(t, inside, inside + 0.42, eio),
    p1 = pr(t, lib, lib + 0.4, eio),
    p2 = pr(t, gate, gate + 0.4, eio),
    p3 = pr(t, room, room + 0.45, eio);
  // the beach ball
  const roll = mix(560, 1120, pr(t, inside, win, (q) => q * q * 0.5 + q * 0.5)),
    k1 = pr(t, win, win + 0.75, eo),
    ballX = mix(roll, 1600, k1),
    ballY = mix(985, 600, k1) - Math.sin(k1 * Math.PI) * 170,
    ballS = mix(1.75, 0.12, k1),
    k2 = pr(t, win + 0.28, win + 1.0, eo);
  const ink = pr(t, lib + 0.05, rem, lin);
  const inX = mix(-160, 470, pr(t, gate - 0.1, fast, lin)),
    flee = t > strong + 0.45,
    gX = flee ? 470 - (t - strong - 0.45) * 900 : inX - pr(t, fast + 0.1, fast + 0.3, eo) * 60;
  const f = pr(t, fight, fight + 0.42, lin),
    b = pr(t, fight + 0.42, fight + 1.05, lin),
    f2 = pr(t, im, im + 0.5, lin),
    b2 = pr(t, im + 0.5, im + 1.15, lin);
  return (
    <g>
      <Paint />
      {p0 < 1 && (
        <World id="bedroom" v={v0}>
          <BedGirl t={t} mood="worry" shut={0.55} />
          <Glass x={1235} y={634} s={0.85} />
          <TissueBox t={t} x={1110} y={634} s={0.8} />
          <Puff t={t} x={1600} y={500} s={1.3} />
        </World>
      )}
      <Iris id="i5" x={960} y={560} p={p0} c="#ffd0c6">
        {p1 < 1 && (
          <World id="stream" v={v1}>
            <Discs t={t} seed={3} />
            <Ripples t={t} />
            {t < win + 0.75 && (
              <g>
                {t < win && <Shade x={ballX} y={1040} rx={110} />}
                <g transform={`translate(${ballX} ${ballY - 40}) rotate(${(ballX - 560) * 0.62 + k1 * 500}) scale(${ballS})`}>
                  <Germ t={t} x={0} y={74} hat={false} feel="dizzy" shade={false} l={[-70, 34]} r={[70, -34]} />
                </g>
              </g>
            )}
            {t > win + 0.7 && t < lib + 0.4 && <Sparks t={t} n={8} x={1540} y={540} w={120} h={120} r={38} c="#fff" />}
            {/* the hat leaves later, on its own */}
            {t > win + 0.2 && k2 < 1 && (
              <g transform={`translate(${mix(620, 1600, k2)} ${mix(800, 600, k2) - Math.sin(k2 * Math.PI) * 260}) rotate(${k2 * 700}) scale(${mix(1.35, 0.1, k2)})`}>
                <Hat t={t} />
              </g>
            )}
            {[0, 1, 2, 3].map((i) => {
              const kind = [2, 1, 3, 0][i],
                off = [470, 350, 235, 130][i],
                won = t > win + 0.08;
              return (
                <Guard key={i} t={t} x={roll - off - (won ? 0 : 0)} y={1046 + (i % 2) * 8 - (won ? Math.abs(sn(t, 0.62, i * 0.21)) * 60 : 0)} s={1.5} kind={kind} go={won ? 0 : 1} pace={3} a={won ? 0 : 12} pose={won ? 'up' : 'hold'} l={won ? undefined : [70, -14]} r={won ? undefined : [84, 12]} feel={won ? 'joy' : 'grr'} look={0.8} cap={kind === 2 && t < win + 0.2 ? 'none' : 'cap'}>
                  {kind === 2 && t < win + 0.2 && (
                    <g transform="translate(0 -14)">
                      <Hat t={t} s={0.9} />
                    </g>
                  )}
                </Guard>
              );
            })}
          </World>
        )}
        <Iris id="i5b" x={960} y={560} p={p1} c={GOLD}>
          {p2 < 1 && (
            <World id="library" v={v2}>
              <Glow x={960} y={600} r={420} c="#ffe58a" o={0.6} />
              <g transform={`translate(960 855) scale(0.87) translate(-960 -855) rotate(${sn(t, 2.2) * 0.8} 960 280)`} stroke={OUT} strokeWidth={6} strokeLinejoin="round">
                <rect x={740} y={330} width={440} height={520} rx={18} fill="url(#vGold)" />
                <rect x={774} y={364} width={372} height={452} rx={8} fill="#fffaf0" />
                <clipPath id="canvas">
                  <rect x={774} y={816 - 452 * ink} width={372} height={452 * ink} />
                </clipPath>
                <g clipPath="url(#canvas)" stroke="none">
                  <Rays x={960} y={620} c="#ffd98a" o={0.9} a={t * 8} r={420} />
                  {/* much more handsome than the real one */}
                  <Germ t={0} x={948} y={806} s={1.42} feel="happy" shade={false} l={[-46, 30]} r={[46, 30]} look={0.4} />
                  {[-1, 1].map((d) => [0, 1, 2].map((m) => <path key={d + '' + m} d={`M${948 + d * (28 + m * 9)} ${684 + m * 5}l${d * 9} ${-13 + m * 4}`} stroke={OUT} strokeWidth={5} strokeLinecap="round" />))}
                </g>
              </g>
              {t > rem && <Sparks t={t} n={9} x={790} y={390} w={340} h={380} r={26} c="#ffb52e" />}
              <Guard t={t} x={1296} y={1000 - hop(t, rem, 0.35) * 40} s={1.5} kind={3} flip pose="point" feel={t > rem ? 'joy' : 'happy'} r={[84, mix(-20, -150, ink) + sn(t, 0.22) * 14 * (ink < 1 ? 1 : 0)]} look={0.8}>
                <g transform={`translate(84 ${mix(-20, -150, ink) + sn(t, 0.22) * 14 * (ink < 1 ? 1 : 0)}) rotate(52)`}>
                  <rect x={-6} y={-56} width={12} height={64} rx={5} fill="url(#vWood)" stroke={OUT} strokeWidth={4} />
                  <path d="M-10 -54Q-13 -76 0 -88Q13 -76 10 -54Z" fill={TEAL2} stroke={OUT} strokeWidth={4} />
                </g>
              </Guard>
              {[0, 1, 2].map((i) => (
                <Guard key={i} t={t} x={[560, 700, 850][i]} y={1040 - hop(t, rem + 0.05 + i * 0.06, 0.4) * 44} s={1.5} kind={i} feel={t > rem ? 'joy' : 'happy'} pose={t > rem ? (['salute', 'up', 'up'] as const)[i] : 'hip'} look={0.9} ly={-0.8} a={sn(t, 1.2, i * 0.2) * 3} />
              ))}
            </World>
          )}
          <Iris id="i5c" x={960} y={560} p={p2} c={CORAL}>
            {p3 < 1 && (
              <World id="gate" v={v3}>
                {/* the second time there are many more of them */}
                {[2, 1, 0].map((row) =>
                  [...Array(5)].map((_, i) => {
                    const a = strong + 0.02 + i * 0.03 + row * 0.07,
                      s = popIn(t, a, 0.3) * [1.15, 0.95, 0.78][row];
                    return <Guard key={row + '-' + i} t={t} x={[790, 830, 860][row] + i * [190, 140, 105][row] + (row % 2) * 30} y={[968, 928, 896][row]} s={s} kind={(i * 3 + row) % 4} seed={i + row * 7} pose="hip" feel="grr" look={-0.9} />;
                  }),
                )}
                {[0, 1, 2, 3].map((i) => {
                  const kind = [0, 2, 1, 3][i],
                    q = pr(t, fast + i * 0.05, fast + 0.24 + i * 0.05, eo),
                    grow = 1 + 0.36 * pr(t, strong, strong + 0.3, back);
                  return t < fast ? null : <Guard key={i} t={t} x={mix(2300, 860 + i * 235, q)} y={1036 + (i % 2) * 14} s={1.4 * grow} kind={kind} a={(1 - q) * -26} go={q < 0.95 ? 1 : 0} pace={5} pose={t > strong ? (i % 2 ? 'up' : 'hip') : 'cross'} feel="grr" look={-0.9} />;
                })}
                {t > fast && t < fast + 0.5 && <Streaks t={t} n={16} v={4200} c="#fff" o={0.9 * (1 - (t - fast) / 0.5)} y0={820} y1={1040} h={14} />}
                {[0, 1, 2].map((i) => <Poof key={i} t={t} a={fast + 0.2 + i * 0.05} x={820 + i * 240} y={1052} r={60} n={6} c="#fff3e6" />)}
                <Germ t={t} x={gX} y={1052} s={1.6} go={t > fast + 0.05 && !flee ? 0 : 1} pace={flee ? 3.6 : 1.5} flip={flee} a={flee ? 10 : t > fast ? -7 : 0} feel={t > fast ? 'shock' : 'sly'} look={0.9} hatUp={t > fast ? hop(t, fast + 0.08, 0.4) * 50 : 0} perk={t > fast ? 1 : 0} />
              </World>
            )}
            <Iris id="i5d" x={960} y={560} p={p3} c={GOLD}>
              <World id="bedroom_lit" v={v4}>
                <Petals t={t} n={8} />
                {(() => {
                  const j = pr(t, room + 0.05, room + 0.62, lin),
                    x = mix(1330, 640, j),
                    y = mix(900, 1045, j) - Math.sin(j * Math.PI) * 90,
                    bub = popIn(t, fight - 0.35, 0.45);
                  return (
                    <g>
                      <Girl t={t} id="point" x={x} y={y} h={740} mood="laugh" a={(1 - j) * -14} sq={squash(t, room + 0.62, 0.08)} shade={j >= 1} />
                      {bub > 0 && (
                        <g transform={`translate(650 700) scale(${bub * (1 + squash(t, fight + 0.42, 0.07) + squash(t, im + 0.5, 0.07))})`}>
                          <circle r={400} fill="#fff3b0" opacity={0.2 + 0.05 * sn(t, 1)} />
                          <circle r={400} fill="none" stroke={GOLD} strokeWidth={14} opacity={0.95} />
                          <circle r={384} fill="none" stroke="#fff" strokeWidth={7} opacity={0.8} />
                          <path d="M-330 -120A350 350 0 0 1 -120 -330" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" />
                        </g>
                      )}
                    </g>
                  );
                })()}
                {t > im && b2 < 1 && (
                  <g>
                    <Germ t={t} x={f2 < 1 ? mix(-160, 200, f2) : mix(200, -260, b2)} y={f2 < 1 ? mix(420, 640, f2) : 640 - Math.sin(b2 * Math.PI) * 300} s={1.15} feel={f2 < 1 ? 'grr' : 'dizzy'} look={0.8} a={f2 < 1 ? 14 : b2 * -540} shade={false} />
                    <Sparks t={t} n={f2 < 1 ? 0 : 8} x={200} y={560} w={140} h={200} r={34} c="#fff" />
                  </g>
                )}
                {t > fight - 0.1 && b < 1 && (
                  <g>
                    <Germ t={t} x={f < 1 ? mix(2000, 1150, f) : mix(1150, 2150, b)} y={(f < 1 ? mix(560, 760, f) : 760 - Math.sin(b * Math.PI) * 420)} s={1.15} feel={f < 1 ? 'sly' : 'dizzy'} look={-0.8} a={f < 1 ? -14 : b * 540} shade={false} legs />
                    <Sparks t={t} n={f < 1 ? 0 : 8} x={990} y={620} w={160} h={200} r={34} c="#fff" />
                  </g>
                )}
              </World>
            </Iris>
          </Iris>
        </Iris>
      </Iris>
      <Pop t={t} a={win} b={lib + 0.05} x={1370} y={890} s={136} c="#ffffff" edge={CORAL}>
        they win!
      </Pop>
      <Pop t={t} a={rem - 0.1} b={gate + 0.02} x={960} y={104} s={100} c="#ffffff" edge={CORAL}>
        they remember
      </Pop>
      <Pop t={t} a={fast} b={strong - 0.05} x={960} y={160} s={130} c="#ffffff" edge={CORAL}>
        faster!
      </Pop>
      <Pop t={t} a={strong} b={room + 0.05} x={960} y={160} s={150} c="#ffffff" edge={CORAL}>
        stronger!
      </Pop>
      <Pop t={t} a={im} x={1390} y={330} s={136} c="#ffffff" edge={CORAL}>
        immunity
      </Pop>
    </g>
  );
};

/* 6  Must you fall ill to learn? No. You can take a vaccine. Many people think it kills germs. It does not. It is a fire drill. */
const S6: React.FC<T> = ({t}) => {
  const no = wd(6, 'No') - 0.05,
    can = wd(6, 'You', 2) - 0.15,
    vac = wd(6, 'vaccine') - 0.12,
    many = wd(6, 'Many') - 0.15,
    kills = wd(6, 'kills') - 0.05,
    not = wd(6, 'not') - 0.1,
    drill = wd(6, 'It', 3) - 0.1,
    fire = wd(6, 'fire') - 0.1;
  const v1 = cam(t, [[L(6) - 0.4, 960, 620, 1.12], [no - 0.1, 960, 560, 1.24], [no + 0.2, 960, 560, 1.12], [can + 0.4, 960, 580, 1.16]], [no, 22]);
  const v2 = cam(t, [[can, 800, 640, 1.34], [vac, 960, 620, 1.1], [many + 0.4, 1000, 640, 1.16]], [vac + 0.12, 14]);
  const v3 = cam(t, [[many, 960, 700, 1.24], [kills, 960, 690, 1.34], [not, 900, 680, 1.46], [not + 0.4, 960, 690, 1.3], [drill + 0.4, 960, 690, 1.34]], [not + 0.1, 20]);
  const v4 = cam(t, [[drill, 960, 460, 1.3], [fire + 0.4, 960, 600, 1.06], [LE(6) + 0.9, 960, 620, 1.12]], [fire + 0.1, 24]);
  const p1 = pr(t, can, can + 0.42, eio),
    p2 = pr(t, many, many + 0.42, eio),
    p3 = pr(t, drill, drill + 0.42, eio),
    [cx, cy] = proj(v2, 1240, 760);
  const tilt = t < no ? sn(t, 1.3) * 5 : 0,
    up = Math.max(0, t - no),
    jump = pr(t, vac - 0.35, vac + 0.1, lin),
    vx = mix(2050, 1240, jump),
    vy = 1010 - Math.sin(jump * Math.PI) * 330;
  const fall = pr(t, not, not + 0.5, ei),
    crowd = [260, 440, 1480, 1660];
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <World id="bedroom_lit" v={v1}>
          {t < no ? (
            <Girl t={t} id="lost" x={960} y={1045} h={820} mood="worry" lx={sn(t, 1.3) * 1.2} ly={0.3} a={tilt * 0.5}>
              <g transform={`translate(838 ${345 + tilt * 9})`}>
                <Glass x={0} y={0} s={1.75} />
              </g>
              <g transform={`translate(100 ${345 - tilt * 9})`}>
                <TissueBox t={t} x={0} y={0} s={1.6} />
              </g>
            </Girl>
          ) : (
            <g>
              <Girl t={t} id="kick" x={860} y={1045 - hop(t, no, 0.3) * 40} h={780} mood="laugh" lx={0.7} a={mix(10, -4, pr(t, no, no + 0.16, back))} sq={squash(t, no + 0.24, 0.07)} />
              <Poof t={t} a={no + 0.06} x={1160} y={640} r={150} n={10} c="#fff6ea" />
              <g transform={`translate(${1160 + up * 1500} ${640 - up * 700}) rotate(${up * 620})`}>
                <TissueBox t={t} x={0} y={40} s={1.25} />
              </g>
              <g transform={`translate(${1040 + up * 700} ${470 - up * 1100}) rotate(${up * 500})`}>
                <Glass x={0} y={30} s={1.25} />
              </g>
            </g>
          )}
          {t < no && (
            <Think t={t} x={1480} y={300} s={1.7 * popIn(t, wd(6, 'ill') - 0.1)} tx={1130} ty={350}>
              <Teddy t={t} x={0} y={0} s={0.78} ill />
            </Think>
          )}
        </World>
      )}
      <Iris id="i6" x={960} y={600} p={p1} c={TEAL2}>
        {p2 < 1 && (
          <World id="clinic" v={v2}>
            <Glow x={1240} y={820} r={420 * pr(t, vac, vac + 0.4)} c="#fff3b0" o={0.9} />
            <Girl t={t} id="point" x={690} y={1045 - hop(t, vac + 0.1, 0.32) * 30} h={760} mood={t > vac ? 'laugh' : 'happy'} lx={0.8} sq={squash(t, can + 0.3, 0.05)}>
              <Plaster x={212} y={435} s={1.9 * popIn(t, can + 0.35)} a={-24} />
            </Girl>
            <Vial t={t} x={vx} y={vy} s={2.1} feel={t > vac + 0.4 ? 'joy' : 'happy'} look={-0.5} a={(1 - jump) * 300} sq={squash(t, vac + 0.1, 0.2)} r={[72, -44 + sn(t, 0.42) * 14]} />
            <Poof t={t} a={vac + 0.08} x={1240} y={1010} r={190} n={12} c="#fff" />
            {t > vac && <Sparks t={t} n={10} x={1040} y={560} w={420} h={330} r={26} c="#ffd23a" />}
          </World>
        )}
        <Iris id="i6b" x={cx} y={cy} p={p2} c={GOLD}>
          {p3 < 1 && (
            <World id="lawn" v={v3}>
              {fall < 1 && <Rays x={960} y={720} c="#ffe27a" o={0.75 * (1 - fall)} a={t * 16} r={900} />}
              {crowd.map((x, i) => (
                <Pupil key={i} t={t} x={x} y={1010 + (i % 2) * 34 - (t < not ? Math.abs(sn(t, 0.5, i * 0.2)) * 34 : 0)} s={1.55} seed={i + 1} feel={t < not ? 'joy' : 'shock'} up={t < not ? 1 : 0} look={i < 2 ? 0.9 : -0.9} />
              ))}
              {/* the imagined hero: people think he hunts germs */}
              <Germ t={t} x={mix(1290, 1330, pr(t, kills, kills + 0.2, eo))} y={1022} s={1.05 * popIn(t, many + 0.3)} feel={t < not ? 'worry' : 'calm'} a={t < not ? 6 + Math.sin(t * 38) * 1.6 : 0} hatA={t < not ? 8 : 0} l={t < not ? [-34, -20] : undefined} r={t < not ? [30, -24] : undefined} look={-0.9} flip={false} />
              <Vial t={t} x={940} y={1030 - hop(t, kills, 0.35) * 60} s={2.2} cape={1 - fall} capeA={sn(t, 0.8) * 6} feel={t < not ? (t > kills ? 'grr' : 'happy') : 'worry'} look={t < not ? 0.7 : 0} blush={pr(t, not + 0.1, not + 0.4)} l={t < not ? [-44, 26] : [-58, -14 + sn(t, 0.3) * 5]} r={t < not ? [92, mix(-60, -20, pr(t, kills, kills + 0.2))] : [58, -14 - sn(t, 0.3) * 5]} sq={squash(t, not + 0.15, 0.12)} />
              {fall > 0 && fall < 1 && <Poof t={t} a={not} x={940} y={900} r={200} n={10} c="#fff2c2" />}
            </World>
          )}
          <Iris id="i6c" x={960} y={560} p={p3} c={CORAL}>
            <World id="corridor_blur" v={v4}>
              <Bell t={t} x={960} y={mix(-420, 60, pr(t, drill + 0.05, fire, back))} s={3.1} ring={t > fire - 0.1 ? 1 : 0} />
              {[...Array(6)].map((_, i) => {
                const x = ((t - drill) * 330 + i * 400) % 2400 - 240,
                  g = i % 2;
                return g ? <Guard key={i} t={t} x={x} y={1010} s={1.6} kind={(i * 3) % 4} go={1} pace={1.9} pose="salute" feel="happy" look={0.9} /> : <Pupil key={i} t={t} x={x} y={1010} s={1.5} seed={i} go={1} pace={1.9} feel="joy" look={0.9} />;
              })}
              <Vial t={t} x={960} y={1062 - hop(t, fire, 0.34) * 60} s={1.8} feel="joy" helmet={pr(t, drill + 0.25, fire, back)} r={[70, -50 + sn(t, 0.3) * 16]} l={[-70, -50 - sn(t, 0.3) * 16]} sq={squash(t, fire, 0.12)} />
            </World>
          </Iris>
        </Iris>
      </Iris>
      <Pop t={t} a={no} b={can + 0.1} x={390} y={330} s={210} c="#ffffff" edge={CORAL}>
        No!
      </Pop>
      <Pop t={t} a={vac} b={many + 0.1} x={1330} y={200} s={150} c="#ffffff" edge={CORAL}>
        vaccine
      </Pop>
      <Pop t={t} a={many + 0.35} b={not} x={960} y={170} s={110} c="#ffffff" edge="#8f69dd">
        kills germs?
      </Pop>
      <Cross t={t} a={not} b={drill + 0.1} x={960} y={200} s={110} />
      <Pop t={t} a={fire} x={960} y={490} s={170} c="#ffffff" edge={CORAL}>
        a fire drill!
      </Pop>
    </g>
  );
};

/* 7  It shows the guards a weak germ, a dead one, or just a harmless part. Its hat, perhaps. Everybody runs ... */
const S7: React.FC<T> = ({t}) => {
  const weak = wd(7, 'weak') - 0.12,
    dead = wd(7, 'dead') - 0.12,
    part = wd(7, 'just') - 0.1,
    hat = wd(7, 'hat') - 0.1,
    run = wd(7, 'Everybody') - 0.15,
    bump = wd(7, 'bumps') - 0.05,
    learn = wd(7, 'everybody', 3) - 0.12,
    lw = wd(7, 'learns'),
    heart = wd(7, 'heart') - 0.05;
  const v1 = cam(t, [[L(7) - 0.4, 760, 700, 1.2], [weak + 0.1, 800, 680, 1.36], [dead - 0.3, 860, 680, 1.4], [dead + 0.15, 1080, 680, 1.4], [part - 0.1, 1140, 690, 1.42], [part + 0.35, 1440, 700, 1.42], [hat, 1470, 720, 1.5], [run - 0.25, 960, 640, 1.06], [run + 0.4, 960, 640, 1.06]], [hat + 0.1, 8]);
  const v2 = cam(t, [[run, 960, 560, 1.04], [bump - 0.1, 960, 690, 1.24], [bump + 0.3, 960, 720, 1.42], [learn + 0.4, 960, 720, 1.46]], [run + 0.1, 20], [bump, 34]);
  const v3 = cam(t, [[learn, 960, 560, 1.06], [lw + 0.2, 960, 640, 1.16], [heart, 960, 690, 1.24], [LE(7) + 0.9, 960, 690, 1.28]]);
  const p1 = pr(t, run, run + 0.4, eio),
    p2 = pr(t, learn, learn + 0.42, eio),
    nap = t > weak + 0.9;
  const land = wd(7, 'part') - 0.05,
    drop = pr(t, part + 0.1, land, (q) => q * q),
    Plinth = (q: {x: number}) => (
      <g transform={`translate(${q.x} 960)`} stroke={OUT} strokeWidth={5}>
        <path d="M-150 -40V10Q0 46 150 10V-40Z" fill="url(#vCoral)" />
        <ellipse cy={-40} rx={150} ry={30} fill="#fff6ea" />
      </g>
    );
  const X = [780, 1130, 1480],
    seen = [weak, dead, land];
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <World id="hall" v={v1}>
          {X.map((x, i) => (
            <g key={x}>
              <Glow x={x} y={760} r={260 * pr(t, seen[i], seen[i] + 0.3)} c="#fff3b0" o={0.9} />
              <Plinth x={x} />
            </g>
          ))}
          <Vial t={t} x={470 + pr(t, dead - 0.3, dead + 0.1, eio) * 60} y={1000} s={1.9} feel="happy" look={0.8} r={[96, -34 + hop(t, weak, 0.3) * -22 + hop(t, dead, 0.3) * -22 + hop(t, hat, 0.3) * -22]}>
            <path d="M96 -34L176 -78" stroke={OUT} strokeWidth={11} strokeLinecap="round" />
            <path d="M96 -34L176 -78" stroke={BUTTER} strokeWidth={5} strokeLinecap="round" />
          </Vial>
          <Germ t={t} x={780} y={930} s={1.5 * popIn(t, weak - 0.2)} sort="weak" wilt={1} feel={nap ? 'sleep' : 'yawn'} a={nap ? 7 + sn(t, 2.4) * 2 : sn(t, 1.8) * 2} sq={squash(t, weak, 0.12)} shade={false} />
          {nap && <Zs t={t} x={870} y={760} s={1.1} />}
          <PaperGerm t={t} x={1130} y={930} s={1.45 * popIn(t, dead - 0.15)} a={Math.sin((t - dead) * 11) * 9 * Math.exp(-Math.max(0, t - dead) * 2.4)} />
          <path d={`M1376 896Q1366 920 1384 934Q1480 950 1576 934Q1594 920 1584 896Q1480 ${880 + 26 * drop} 1376 896Z`} fill="url(#vHatT)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <g transform={`translate(1480 ${mix(-160, 896, drop) - hop(t, hat, 0.36) * 60}) rotate(${(1 - drop) * 40}) scale(${1.5 * (1 + squash(t, land, 0.2) + squash(t, hat + 0.34, 0.16))} ${1.5 * (1 - squash(t, land, 0.2) - squash(t, hat + 0.34, 0.16))})`}>
            <Hat t={t} perk={pr(t, hat, hat + 0.3)} />
          </g>
          {t > hat && <Sparks t={t} n={10} x={1330} y={600} w={300} h={260} r={28} c="#ffd23a" />}
          {/* the guards, seen from behind: a class with its teacher */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const j = hop(t, weak + 0.1 + i * 0.03, 0.3) + hop(t, dead + 0.1 + i * 0.03, 0.3) + hop(t, hat + 0.1 + i * 0.03, 0.3);
            return <Guard key={i} t={t} x={560 + i * 208} y={1120 - j * 34} s={1.35} kind={[0, 2, 3, 1, 2, 0][i]} seed={i} from="back" pose={i === 2 ? 'up' : 'hip'} a={sn(t, 1.7, i * 0.2) * 3} />;
          })}
        </World>
      )}
      <Iris id="i7" x={960} y={560} p={p1} c={CORAL}>
        {p2 < 1 && (
          <World id="stream" v={v2}>
            <Discs t={t} seed={5} v={420} />
            <Ripples t={t} />
            <Bell t={t} x={960} y={290} s={1.7} ring={t < bump + 0.4 ? 1 : 0.2} />
            {[0, 1, 2, 3, 4].map((i) => {
              const [x, f] = dash(t, i + 21, 120, 1800, 900);
              return <Guard key={i} t={t} x={x} y={930 + (i % 3) * 8} s={1.05} kind={i} seed={i + 9} go={1} pace={4} pose="up" flip={f} look={0.9} feel="shock" />;
            })}
            {(() => {
              const q = pr(t, run - 0.1, bump, lin),
                hit = t > bump,
                r = pr(t, bump, bump + 0.35, eo);
              const w = [
                {k: 0, x0: -200, x1: 850, y: 1042, a: -24},
                {k: 1, x0: 2100, x1: 1075, y: 1042, a: 22},
                {k: 3, x0: 2500, x1: 1200, y: 1060, a: 34},
                {k: 2, x0: -560, x1: 730, y: 1060, a: -30},
              ];
              return (
                <g>
                  <Poof t={t} a={bump} x={960} y={860} r={330} n={16} c="#fff6ea" />
                  {w.map(({k, x0, x1, y, a}, i) => {
                    const dir = x0 < x1 ? 1 : -1,
                      x = hit ? x1 - dir * r * 42 : mix(x0, x1, q),
                      cu = hit ? hop(t, bump, 0.62) * 170 + 0 : 0;
                    return <Guard key={k} t={t} x={x} y={y} s={1.6} kind={k} go={hit ? 0 : 1} pace={4} flip={dir < 0} pose={hit ? 'down' : 'up'} feel={hit ? 'dizzy' : i === 3 ? 'joy' : 'shock'} look={0.9} a={hit ? dir * a * -0.5 : dir * 8} sq={squash(t, bump, 0.2, 0.5)} capUp={cu} capA={hit ? cu * dir * 2 + dir * -14 : 0} capKind={hit ? [1, 0, 2, 3][i] : undefined} />;
                  })}
                  {/* the sandwich runs too */}
                  <Sandwich t={t} x={hit ? 610 : mix(-800, 590, q)} y={1066} s={1.2} legs go={hit ? 0 : 1} feel={hit ? 'dizzy' : 'joy'} />
                  {hit && [0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${960 + Math.cos(t * 5 + i * 1.257) * 250} ${690 + Math.sin(t * 5 + i * 1.257) * 40}) rotate(${t * 200}) scale(${24 * popIn(t, bump + i * 0.04)})`} d="M0-1L.29-.4L.95-.31L.47.15L.59.81L0 .5L-.59.81L-.47.15L-.95-.31L-.29-.4Z" fill={BUTTER} stroke={OUT} strokeWidth={0.18} strokeLinejoin="round" />)}
                </g>
              );
            })()}
          </World>
        )}
        <Iris id="i7b" x={960} y={560} p={p2} c={GOLD}>
          <World id="library" v={v3}>
            <Glow x={960} y={560} r={430} c="#fff0a8" o={0.95} />
            <g transform="translate(960 800)" stroke={OUT} strokeWidth={5}>
              <path d="M-120 0V120H120V0Z" fill="url(#vCoral)" />
              <ellipse rx={150} ry={26} fill="#fff6ea" />
            </g>
            <g transform={`translate(960 ${792 - Math.abs(sn(t, 1.04)) * 10}) scale(${2.3 + 0.14 * hop(t, heart, 0.4)}) rotate(${sn(t, 2.08) * 4})`}>
              <Hat t={t} perk={1} />
            </g>
            {t > lw && <Sparks t={t} n={10} x={740} y={360} w={440} h={400} r={30} c="#ffb52e" />}
            {[0, 1, 2, 3].map((i) => {
              const x = [390, 660, 1270, 1540][i],
                k = ([0, 2, 3, 1] as const)[i],
                up = popIn(t, lw - 0.1 + i * 0.07, 0.4),
                y = 1030 + (i % 2 === (i < 2 ? 0 : 1) ? 0 : 26);
              const top = guardTop(k) * 1.5;
              return (
                <g key={i}>
                  <Guard t={t} x={x} y={y - hop(t, heart + i * 0.04, 0.4) * 36} s={1.5} kind={k} pose="up" feel={t > heart ? 'joy' : t > lw ? 'happy' : 'calm'} look={i < 2 ? 0.8 : -0.8} ly={-0.4} a={sn(t, 2.08, i * 0.25) * 3} capKind={undefined} />
                  <Card x={x} y={y - top - 122 - hop(t, heart + i * 0.04, 0.4) * 36 + (1 - up) * 60} s={1.45 * up} a={sn(t, 2.08, i * 0.25) * 5} what={k} ink={pr(t, lw - 0.1, lw + 0.6, lin)} />
                </g>
              );
            })}
            {t > heart &&
              [0, 1, 2, 3, 4, 5, 6].map((i) => {
                const q = ((t - heart) * 0.6 + i / 7) % 1;
                return t - heart < q / 0.6 ? null : <Heart key={i} x={340 + i * 206 + sn(t, 1.5, i * 0.3) * 20} y={720 - q * 420} s={(0.6 + rnd(i) * 0.5) * Math.min(1, q * 6)} o={1 - q * q} />;
              })}
          </World>
        </Iris>
      </Iris>
      <Pop t={t} a={weak} b={dead - 0.1} x={960} y={130} s={120} c="#ffffff" edge="#8f69dd">
        weak
      </Pop>
      <Pop t={t} a={dead} b={part} x={960} y={130} s={120} c="#ffffff" edge="#8f69dd">
        dead
      </Pop>
      <Pop t={t} a={part + 0.05} b={run + 0.05} x={1130} y={130} s={120} c="#ffffff" edge="#8f69dd">
        just a part
      </Pop>
      <Pop t={t} a={heart} x={960} y={960} s={130} c="#ffffff" edge={CORAL}>
        by heart!
      </Pop>
    </g>
  );
};

/** rain from a cloud: it stops where an umbrella is open */
const Rain: React.FC<{t: number; a: number; x0: number; x1: number; y0: number; dry: (x: number) => number}> = ({t, a, x0, x1, y0, dry}) =>
  t < a ? null : (
    <g stroke="#2f8fd8" strokeWidth={8} strokeLinecap="round">
      {[...Array(40)].map((_, i) => {
        const x = x0 + rnd(i * 1.7) * (x1 - x0),
          end = dry(x),
          q = (t - a) * 1.7 - rnd(i * 5.1);
        if (q < 0) return null;
        const y = y0 + (q % 1) * 900;
        return y > end ? null : <path key={i} d={`M${x} ${y}l-7 34`} opacity={0.85} />;
      })}
    </g>
  );
const Cloud: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-190 40Q-250 30 -236 -22Q-222 -66 -168 -56Q-150 -116 -84 -104Q-46 -160 26 -132Q84 -146 108 -92Q176 -104 192 -46Q250 -34 232 14Q222 46 176 40Z" fill="#fff" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
);

/* 8  This protection is called acquired immunity. But a drill only helps before the fire. A vaccine helps prevent an illness, not cure one. */
const S8: React.FC<T> = ({t}) => {
  const box = wd(8, 'protection'),
    acq = wd(8, 'acquired') - 0.1,
    gate = wd(8, 'But') - 0.15,
    bef = wd(8, 'before') - 0.1,
    fire = wd(8, 'fire') - 0.05,
    lawn = wd(8, 'vaccine') - 0.2,
    prev = wd(8, 'prevent') - 0.1,
    ill = wd(8, 'illness') - 0.15,
    not = wd(8, 'not') - 0.15,
    cure = wd(8, 'cure') - 0.05;
  const v1 = cam(t, [[L(8) - 0.4, 960, 660, 1.24], [box + 0.3, 960, 690, 1.3], [acq, 960, 680, 1.2], [acq + 0.25, 960, 700, 1.24], [gate + 0.3, 960, 700, 1.28]], [acq + 0.05, 20]);
  const v2 = cam(t, [[gate, 760, 740, 1.3], [bef, 960, 700, 1.16], [fire + 0.05, 985, 710, 1.18], [lawn + 0.3, 985, 710, 1.17]], [bef + 0.32, 10], [fire + 0.4, 14]);
  const v3 = cam(t, [[lawn, 860, 640, 1.2], [ill, 900, 560, 1.05], [not - 0.15, 960, 560, 1.06], [not + 0.35, 1210, 620, 1.2], [LE(8) + 0.9, 1220, 630, 1.24]], [prev + 0.12, 12]);
  const p1 = pr(t, gate, gate + 0.42, eio),
    p2 = pr(t, lawn, lawn + 0.42, eio);
  const drop = pr(t, L(8) - 0.2, box, (q) => q * q),
    lift = pr(t, box + 0.3, acq, eio),
    by = 1010 - lift * 150;
  const b1 = pr(t, bef - 0.25, bef + 0.32, lin),
    f1 = pr(t, fire - 0.45, fire + 0.05, lin),
    wet = fire + 0.32,
    alive = t < wet + 0.12;
  const open = pr(t, prev, prev + 0.28, back),
    open2 = pr(t, cure, cure + 0.28, back),
    VX = 1010,
    hx = 891,
    hy = 842;
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <World id="library" v={v1}>
          <Glow x={960} y={620} r={460 * pr(t, acq, acq + 0.4)} c="#ffe58a" o={0.95} />
          {t > acq && <Rays x={960} y={740} c="#fff0a8" o={0.55} a={t * 14} r={760} />}
          {[0, 1].map((i) => <Guard key={i} t={t} x={960 + [-330, 330][i]} y={1000 - hop(t, acq + 0.05, 0.4) * 46} s={1.45} kind={[1, 3][i]} pose={t > acq ? 'up' : 'point'} flip={i === 1} feel={t > acq ? 'joy' : 'happy'} look={0.8} />)}
          <path d="M840 868V900H1080V868Q960 850 840 868Z" fill="url(#vWood)" stroke={OUT} strokeWidth={5} opacity={popIn(t, box + 0.2)} />
          <Shelfbox t={t} x={960} y={by} s={1.75} open={1 - pr(t, box, box + 0.2, ei)} badge={t > box + 0.1} glow={0} a={lift > 0 && lift < 1 ? Math.sin(t * 22) * 2 : 0} />
          {drop < 1 && (
            <g transform={`translate(960 ${mix(180, 860, drop)}) rotate(${(1 - drop) * 30}) scale(${mix(1.3, 0.9, drop)})`}>
              <Hat t={t} />
            </g>
          )}
          {/* the two who carry it stand in front and push it up */}
          {[0, 1].map((i) => <Guard key={'c' + i} t={t} x={960 + [-172, 172][i]} y={1056 - hop(t, acq + 0.12, 0.4) * 46} s={1.45} kind={[0, 2][i]} pose={t > box ? 'up' : 'hip'} feel={t > acq ? 'joy' : t > box + 0.2 ? 'grr' : 'happy'} look={i ? -0.8 : 0.8} ly={-0.6} sq={t > box + 0.3 && t < acq ? Math.sin(t * 24) * 0.03 : 0} />)}
          {t > acq && <Sparks t={t} n={12} x={700} y={520} w={520} h={360} r={30} c="#ffb52e" />}
        </World>
      )}
      <Iris id="i8" x={960} y={560} p={p1} c={CORAL}>
        {p2 < 1 && (
          <World id="gate" v={v2}>
            {/* the drill comes first, the fire second */}
            <g transform={`translate(${mix(410, 755, b1)} ${1030 - Math.sin(b1 * Math.PI) * 260})`}>
              <Vial t={t} x={0} y={0} s={1.7} feel={t > bef ? 'joy' : 'happy'} look={0.8} helmet={1} sq={squash(t, bef + 0.32, 0.16)} r={[70, -40]} go={0}>
                <Bell t={t} x={76} y={-34} s={0.62} ring={t > gate + 0.3 ? 1 : 0} waves={false} />
              </Vial>
            </g>
            {[0, 1, 2, 3].map((i) => {
              const x = [225, 960, 1130, 590][i],
                k = [0, 1, 3, 2][i],
                come = pr(t, gate + 0.1 + i * 0.09, wd(8, 'drill') + i * 0.09, eo),
                drill = pr(t, wd(8, 'only'), wd(8, 'only') + 0.1) * (1 - pr(t, bef, bef + 0.1)) * sn(t, 0.5),
                pour = i === 2 || i === 1;
              return (
                <Guard key={i} t={t} x={mix(x - 1300, x, come)} y={1046 + (i % 2) * 8} s={1.4} kind={k} go={come < 0.96 ? 1 : 0} pace={4} feel={t > wet + 0.1 ? 'joy' : 'grr'} look={0.9} pose={t > wet + 0.1 ? 'up' : 'hold'} r={pour && t < wet + 0.3 ? [74, -20] : undefined} a={(pour ? hop(t, wet - 0.12, 0.4) * 18 : 0) + drill * 9}>
                  {pour && t < wet + 0.3 && <Bucket x={84} y={-20} s={1} a={pr(t, wet - 0.1, wet + 0.05) * 80 + Math.max(0, drill) * 46} full={t > bef && t < wet} />}
                </Guard>
              );
            })}
            <Candle x={1420} y={1040} s={2} />
            {alive && <Flame t={t} x={mix(1800, 1420, f1)} y={mix(860, 806, f1) - Math.sin(f1 * Math.PI) * 120} s={(t < fire ? 0.6 : 0.6 + 0.8 * pr(t, fire, fire + 0.2, back)) * pr(t, fire - 0.5, fire - 0.35)} feel={t > wet - 0.08 ? 'shock' : 'sly'} look={-0.9} />}
            {t > wet - 0.05 &&
              [...Array(24)].map((_, i) => {
                const q = pr(t, wet - 0.05 + rnd(i) * 0.12, wet + 0.3 + rnd(i) * 0.2, lin);
                return q <= 0 || q >= 1 ? null : <path key={i} transform={`translate(${mix(1210 - (i % 2) * 150, 1340 + ((i * 53) % 190), q)} ${mix(900, 730 + ((i * 97) % 260), q) - Math.sin(q * Math.PI) * (60 + ((i * 71) % 200))}) rotate(${mix(70, 170, q)}) scale(${0.9 + ((i * 37) % 10) * 0.11})`} d="M0 -20Q18 6 0 16Q-18 6 0 -20Z" fill={SKY} stroke={OUT} strokeWidth={3} />;
              })}
            {!alive && [0, 1, 2].map((i) => {
              const q = pr(t, wet + 0.1 + i * 0.1, wet + 1 + i * 0.1, eo);
              return <circle key={i} cx={1420 + sn(t, 1, i * 0.3) * 14 + (i - 1) * 24} cy={790 - q * 190} r={22 + q * 34} fill="#fff" stroke={OUT} strokeWidth={4} opacity={(1 - q) * 0.9} />;
            })}
          </World>
        )}
        <Iris id="i8b" x={960} y={560} p={p2} c={SKY}>
          <World id="lawn" v={v3}>
            <Rain t={t} a={ill} x0={560} x1={1000} y0={170} dry={(x) => 262 + Math.abs(x - hx) * 0.42} />
            <Rain t={t} a={ill} x0={1230} x1={1770} y0={470} dry={(x) => (open2 > 0.6 && Math.abs(x - 1640) < 270 ? 560 : 1080)} />
            <g transform={`translate(${mix(1500, 0, pr(t, prev - 0.2, ill, eo)) + sn(t, 3) * 10} 0)`}>
              <Germ t={t} x={1500} y={306} s={0.86} feel={t > ill ? 'joy' : 'sly'} look={-0.5} ly={0.6} shade={false} />
              <Cloud x={800} y={132} s={0.86} />
              <Cloud x={1500} y={430} s={1.12} />
            </g>
            <Girl t={t} id="proud" x={690} y={1040 - hop(t, prev + 0.1, 0.3) * 24} h={530} mood={t > ill ? 'laugh' : 'happy'} lx={0.6} ly={-0.4} sq={squash(t, prev + 0.36, 0.05)} />
            <Vial t={t} x={VX} y={1040} s={1.75} feel={t > prev ? 'joy' : 'happy'} look={-0.7} l={[-68, -23]} />
            <Umbrella t={t} x={hx} y={hy} s={1.6} open={open} len={345} />
            <circle cx={hx} cy={hy + 4} r={21} fill="#fff" stroke={OUT} strokeWidth={6} />
            <Pupil t={t} x={1540} y={1040} s={1.75} seed={2} feel={t > cure ? 'worry' : t > ill + 0.2 ? 'shock' : 'happy'} wet={t > ill + 0.35} look={0.7} ly={-0.6} a={t > ill ? Math.sin(t * 40) * 1.2 : 0} r={t > not ? [53, -79] : undefined} />
            {t > not && (
              <g>
                <Umbrella t={t} x={1636} y={906} s={1.15 * popIn(t, not, 0.25)} open={open2} len={330} />
              </g>
            )}
            {t > ill + 0.4 && <ellipse cx={1540} cy={1050} rx={190 * pr(t, ill + 0.4, cure)} ry={24} fill="#8ed3f5" stroke="#fff" strokeWidth={4} opacity={0.75} />}
          </World>
        </Iris>
      </Iris>
      <Pop t={t} a={acq} b={gate + 0.05} x={960} y={150} s={140} c="#ffffff" edge={CORAL}>
        acquired immunity
      </Pop>
      <Pop t={t} a={bef} b={lawn} x={700} y={190} s={130} c="#ffffff" edge={CORAL}>
        before
      </Pop>
      <Pop t={t} a={prev} b={not + 0.05} x={330} y={330} s={120} c="#ffffff" edge={CORAL}>
        prevent
      </Pop>
      <Pop t={t} a={cure - 0.05} x={1290} y={292} s={84} c="#ffffff" edge="#8f69dd">
        not cure
      </Pop>
      <Cross t={t} a={cure + 0.1} x={1640} y={300} s={60} />
    </g>
  );
};

/* 9  Years later, the real germ arrives, feeling sure of itself. The guards are already at the door. They know that hat ... */
const S9: React.FC<T> = ({t}) => {
  const yrs = wd(9, 'Years') - 0.1,
    real = wd(9, 'the') - 0.1,
    arr = wd(9, 'arrives'),
    sure = wd(9, 'sure') - 0.1,
    gate = wd(9, 'The', 2) - 0.2,
    door = wd(9, 'already') - 0.15,
    know = wd(9, 'know'),
    hat = wd(9, 'hat') - 0.1,
    lawn = wd(9, 'Most') - 0.12,
    you = wd(9, 'time') - 0.05,
    kick = wd(9, 'never') - 0.05,
    note = wd(9, 'notice');
  const v1 = cam(t, [[L(9) - 0.4, 960, 600, 1.1], [real, 960, 620, 1.14], [arr, 960, 640, 1.24], [sure, 960, 660, 1.36], [gate + 0.4, 980, 670, 1.44]], [sure + 0.05, 10]);
  const v2 = cam(t, [[gate, 520, 720, 1.42], [door - 0.05, 560, 720, 1.38], [door + 0.4, 1040, 690, 1.16], [know, 1000, 690, 1.18], [hat, 940, 680, 1.14], [lawn + 0.3, 920, 680, 1.1]], [hat + 0.05, 28]);
  const v3 = cam(t, [[lawn, 700, 640, 1.16], [you, 900, 620, 1.1], [kick, 960, 610, 1.04], [note + 0.2, 960, 620, 1.1], [LE(9) + 0.9, 960, 620, 1.13]], [kick + 0.04, 14]);
  const p1 = pr(t, gate, gate + 0.42, eio),
    p2 = pr(t, lawn, lawn + 0.42, eio);
  const come = pr(t, real, arr + 0.2, eo),
    sx = mix(2300, 960, come) + sn(t, 2.4) * 26,
    sy = 880 + sn(t, 1.2) * 22;
  const flee = hat + 0.42,
    gx = t > flee ? 560 - (t - flee) * 1300 : mix(-60, 560, pr(t, gate - 0.1, know, lin)),
    caseGo = t > hat + 0.16,
    casex = caseGo ? 330 - (t - hat - 0.16) * 1500 : gx - 210,
    fallen = pr(t, hat + 0.04, hat + 0.4, (q) => q * q);
  const ball = pr(t, kick, kick + 0.8, lin),
    down = pr(t, kick + 0.85, kick + 1.25, lin),
    run = t < you,
    rx = mix(120, 700, pr(t, lawn - 0.1, you, lin)),
    lens = popIn(t, you + 0.05, 0.4),
    [lx, ly] = [1480, 420];
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <World id="stream" v={v1}>
          <Discs t={t} seed={8} v={300} />
          <Ripples t={t} />
          {[...Array(9)].map((_, i) => {
            const q = pr(t, yrs - 0.35 + i * 0.13, yrs + 0.75 + i * 0.13, lin);
            return q <= 0 || q >= 1 ? null : <Page key={i} t={t} x={mix(2060, -160, q)} y={560 + sn(t, 1.1, i * 0.27) * 150 + (i % 3) * 60} s={0.95} a={sn(t, 1.3, i * 0.31) * 24} top="YEAR" big={String(i + 1)} />;
          })}
          {t > real - 0.1 && (
            <g>
              <g transform={`translate(${sx + 330} ${sy + 34 + sn(t, 1.1, 0.4) * 14})`}>
                <g transform="translate(0 52) scale(1 .42)">
                  <Disc t={t} x={0} y={0} r={120} />
                </g>
                <Suitcase t={t} x={0} y={36} s={1.3} />
              </g>
              <g transform={`rotate(${sn(t, 1.3) * 5} ${sx} ${sy + 90})`}>
                <g transform={`translate(${sx} ${sy + 80}) scale(1 .42)`}>
                  <Disc t={t} x={0} y={0} r={190} />
                </g>
                <Germ t={t} x={sx} y={sy + 62} s={1.85} feel="sly" look={-0.6} shades={1} shade={false} perk={1} a={-6 - hop(t, sure, 0.4) * 6} l={[-86, -34 + sn(t, 0.7) * 8]} r={[52, 20]} />
              </g>
              {[0, 1, 2, 3].map((i) => {
                const q = (t * 1.3 + i / 4) % 1;
                return <path key={i} d={`M${sx + 180 + q * 230} ${sy + 110 + i * 8}q40 -22 80 0`} stroke="#fff" strokeWidth={9 * (1 - q)} fill="none" strokeLinecap="round" />;
              })}
              {t > sure && t < sure + 1 && <Sparks t={t} n={5} x={sx - 90} y={sy - 170} w={180} h={90} r={36} c="#fff" />}
            </g>
          )}
        </World>
      )}
      <Iris id="i9" x={960} y={560} p={p1} c={GOLD}>
        {p2 < 1 && (
          <World id="gate" v={v2}>
            {/* they have been waiting: nobody has to be called */}
            {[2, 1, 0].map((row) =>
              [...Array(5)].map((_, i) => (
                <Guard key={row + '-' + i} t={t} x={[840, 880, 900][row] + i * [200, 160, 125][row]} y={[1030, 968, 922][row] - hop(t, hat + 0.02 + i * 0.02, 0.3) * 26} s={[1.5, 1.2, 0.95][row]} kind={(i + row * 2) % 4} seed={i + row * 5} pose={t > hat ? 'point' : row ? 'hip' : 'cross'} flip={t > hat} feel={t > flee + 0.15 ? 'joy' : t > door ? 'grr' : 'calm'} look={t > hat ? 0.9 : -0.9} />
              )),
            )}
            <Suitcase t={t} x={casex} y={1050} s={1.25} go={t > know && !caseGo ? 0 : 1} />
            {caseGo && <Poof t={t} a={hat + 0.16} x={330} y={1040} r={100} n={7} c="#fff3e6" />}
            <Germ t={t} x={gx} y={1050} s={1.6} go={t < know || t > flee ? 1 : 0} pace={t > flee ? 4 : 1.5} flip={t > flee} feel={t > hat ? 'shock' : 'sly'} look={0.9} shades={t < hat + 0.04 ? 1 : 0} a={t > flee ? 12 : t > hat ? -8 : 0} hatUp={hop(t, hat, 0.42) * 90} perk={1} l={t > hat ? [-60, -50] : undefined} r={t > hat ? [60, -50] : undefined} />
            {t > hat + 0.04 && t < lawn + 0.4 && (
              <g transform={`translate(${590 + fallen * 80} ${930 + fallen * 100}) rotate(${fallen * 200})`}>
                <Shades s={1.6} />
              </g>
            )}
          </World>
        )}
        <Iris id="i9b" x={960} y={560} p={p2} c={CORAL}>
          <World id="lawn" v={v3}>
            <Petals t={t} n={14} />
            <Pupil t={t} x={1720} y={1000 - Math.abs(sn(t, 0.7)) * 26} s={1.35} seed={4} feel="joy" up={1} look={-0.9} />
            <Pupil t={t} x={250} y={990 - Math.abs(sn(t, 0.7, 0.3)) * 26} s={1.3} seed={1} feel="joy" up={1} look={0.9} />
            {run ? (
              <Girl t={t} id="run" x={rx} y={1040} h={700} mood="laugh" go={1} pace={2.4} lx={0.6} />
            ) : (
              <Girl t={t} id="kick" x={mix(700, 720, pr(t, you, kick))} y={1040 - hop(t, you, kick - you) * 90 - hop(t, kick, 0.3) * 26} h={720} mood="laugh" lx={0.7} a={mix(13, -4, pr(t, kick - 0.15, kick + 0.05)) + sn(t, 1.4) * 1.5} sq={squash(t, kick, 0.06)} />
            )}
            <Ball2 x={t < kick ? mix(720, 1010, pr(t, lawn, you)) : ball < 1 ? mix(1010, 1190, ball) : mix(1190, 1420, pr(t, kick + 0.85, kick + 2.2, lin))} y={t < kick ? 1000 - Math.abs(sn(t, 0.5)) * 30 : ball < 1 ? mix(1000, -260, ball) : down < 1 ? mix(-260, 1000, down * down) : 1000 - hop(t, kick + 1.25, 0.45) * 210 - hop(t, kick + 1.7, 0.3) * 70} r={46} a={t * 500} />
          </World>
        </Iris>
      </Iris>
      {lens > 0 && t > lawn && (
        <g>
          {[0.42, 0.62, 0.8].map((q, i) => (
            <circle key={q} cx={mix(760, 1250, q)} cy={mix(560, 420, q)} r={(10 + i * 7) * lens} fill="#fff" stroke={OUT} strokeWidth={5} />
          ))}
          <Lens id="l9" x={lx} y={ly} r={250 * lens} pic="gate">
            {(() => {
              const q = pr(t, kick, kick + 0.6, lin);
              return (
                <g>
                  <Germ t={t} x={mix(40, 330, q)} y={mix(175, -120, q)} s={0.95} feel={q > 0 ? 'dizzy' : 'worry'} a={q * 420} shade={q <= 0} hatUp={q * 40} />
                  {[0, 1, 2].map((i) => <Guard key={i} t={t} x={-190 + i * 72} y={190 - (q > 0.4 ? Math.abs(sn(t, 0.6, i * 0.2)) * 30 : 0)} s={0.82} kind={[1, 2, 0][i]} pose={q > 0.4 ? 'up' : 'hip'} feel={q > 0.4 ? 'joy' : 'grr'} look={0.9} a={i === 2 ? hop(t, kick - 0.1, 0.3) * -24 : 0} />)}
                </g>
              );
            })()}
          </Lens>
        </g>
      )}
      <Pop t={t} a={yrs} b={real + 0.15} x={960} y={190} s={150} c="#ffffff" edge={CORAL}>
        years later...
      </Pop>
      <Pop t={t} a={hat} b={lawn + 0.05} x={960} y={150} s={150} c="#ffffff" edge={CORAL}>
        that hat!
      </Pop>
      <Pop t={t} a={kick} x={560} y={150} s={110} c="#ffffff" edge={CORAL}>
        you never notice
      </Pop>
    </g>
  );
};

/* 10  So, that day as a baby, you cried a little and had a nap ... that was the day your body went to school. */
const S10: React.FC<T> = ({t}) => {
  const baby = wd(10, 'baby'),
    cry = wd(10, 'cried') - 0.1,
    nap = wd(10, 'and') - 0.05,
    nothing = wd(10, 'nothing') - 0.15,
    dive = wd(10, 'But') - 0.15,
    day = wd(10, 'day', 2) - 0.1,
    body = wd(10, 'body') - 0.15,
    school = wd(10, 'school') - 0.1,
    out = LE(10) + 0.45,
    recap = LE(10) + 2.1;
  const v1 = cam(t, [[L(10) - 0.4, 960, 620, 1.12], [baby, 960, 680, 1.24], [cry, 960, 690, 1.46], [nap + 0.3, 960, 690, 1.5]]);
  const v2 = cam(t, [[nap, 960, 640, 1.16], [nothing, 960, 700, 1.24], [dive, 960, 740, 1.4], [dive + 0.45, 960, 800, 2.8]]);
  const v3 = cam(t, [[dive, 960, 640, 1.3], [day, 960, 620, 1.12], [body + 0.4, 960, 620, 1.16]], [day, 14]);
  const v4 = cam(t, [[body, 960, 680, 1.36], [school, 960, 560, 1.04], [out + 0.4, 960, 560, 1.08]], [school + 0.05, 20]);
  const v5 = cam(t, [[out, 960, 470, 1.75], [out + 0.5, 960, 480, 1.7], [recap, 960, 600, 1.06], [recap + 6, 960, 600, 1.02]]);
  const p1 = pr(t, nap, nap + 0.42, eio),
    p2 = pr(t, dive + 0.05, dive + 0.5, eio),
    p3 = pr(t, body, body + 0.42, eio),
    p4 = pr(t, out, out + 0.45, eio);
  const tear = pr(t, cry, cry + 0.65, lin),
    [ex, ey] = girlAt('baby', 960, 1005, 740, 560, 430),
    up = pr(t, day, day + 0.75, lin),
    asleep = t > nap;
  const [mx, my] = girlAt('baby', 960, 1050, 640, 429, 95);
  const [bx, by] = girlAt('proud', 960, 1050, 800, 282, 322);
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <World id="clinic" v={v1}>
          <ellipse cx={960} cy={1000} rx={470} ry={62} fill="#ff8f80" stroke={OUT} strokeWidth={5} />
          <ellipse cx={960} cy={996} rx={410} ry={48} fill="#fff4e4" />
          <Girl t={t} id="baby" x={960} y={1005} h={740} mood={t < baby ? 'happy2' : t < cry - 0.1 ? 'calm' : t < cry + 0.75 ? 'worry' : 'happy'} lx={t < cry ? 0.6 : 0.2} ly={0.2} a={sn(t, 1.6) * 1.8} sq={squash(t, cry, 0.05)}>
            <Plaster x={300} y={452} s={1.75 * popIn(t, baby + 0.1)} a={-20} />
          </Girl>
          {tear > 0 && tear < 1 && <path transform={`translate(${ex + tear * 14} ${ey + tear * 150}) scale(${1.5 * Math.min(1, tear * 6)})`} d="M0 -22Q20 6 0 18Q-20 6 0 -22Z" fill={SKY} stroke={OUT} strokeWidth={3.4} />}
          <Vial t={t} x={1450} y={1010} s={1.9} feel={t < cry || t > cry + 0.5 ? 'happy' : 'worry'} look={-0.8} l={[-76, -40 + sn(t, 0.4) * 16]} a={sn(t, 1.6) * 3} />
          <Teddy t={t} x={mix(420, 560, pr(t, cry + 0.1, cry + 0.45, eo))} y={880 - hop(t, cry + 0.1, 0.35) * 50} s={1.15} a={sn(t, 1.4) * 4} body />
        </World>
      )}
      <Iris id="i10" x={960} y={600} p={p1} c="#c9b8f2">
        {p2 < 1 && (
          <World id="bedroom_lit" v={v2}>
            <ellipse cx={960} cy={1016} rx={470} ry={58} fill="#b9a3ec" stroke={OUT} strokeWidth={5} />
            <ellipse cx={960} cy={1012} rx={410} ry={44} fill="#f4eeff" />
            <Girl t={t} id="baby" x={960} y={1020} h={720} mood="calm" shut={asleep ? 1 : 0} a={9 + sn(t, 2.4) * 4} sq={sn(t, 2.4) * 0.01}>
              {(() => {
                const d = (1 - pr(t, wd(10, 'a', 3), wd(10, 'nap') + 0.25, eo)) * 420;
                return d > 415 ? null : (
                  <g transform={`translate(0 ${d})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" opacity={1 - d / 420}>
                    <path d="M225 575Q430 640 640 575Q700 760 850 900Q900 1010 800 1040Q430 1100 60 1040Q-40 1010 10 900Q160 760 225 575Z" fill="url(#vQuilt)" />
                    <path d="M225 575Q430 640 640 575Q656 630 676 672Q430 740 188 672Q212 630 225 575Z" fill="#fffdf6" />
                    {[[250, 820], [430, 800], [610, 830], [150, 950], [340, 960], [530, 970], [720, 950]].map(([x, y], i) => (
                      <path key={i} transform={`translate(${x} ${y}) rotate(${i * 25}) scale(34)`} strokeWidth={0} d="M0-1L.29-.4L.95-.31L.47.15L.59.81L0 .5L-.59.81L-.47.15L-.95-.31L-.29-.4Z" fill={i % 2 ? '#ffb52e' : CORAL} />
                    ))}
                  </g>
                );
              })()}
            </Girl>
            <Teddy t={t} x={1290} y={900} s={1.1} a={-14 + sn(t, 2.4) * 2} body />
            <Zs t={t} x={1190} y={560} s={1.7} />
          </World>
        )}
        <Iris id="i10b" x={960} y={700} p={p2} c={CORAL}>
          {p3 < 1 && (
            <World id="hall" v={v3}>
              <Rays x={960} y={620} c="#fff0a8" o={0.6} a={t * 12} r={1100} />
              {[0, 1, 2, 3, 4].map((i) => {
                const x = 400 + i * 280,
                  k = [1, 0, 0, 3, 2][i],
                  j = hop(t, day + i * 0.04, 0.5) * 70;
                return i === 2 ? (
                  <Vial key={i} t={t} x={x} y={1010 - j} s={1.9} feel={t > day ? 'joy' : 'happy'} r={[66, -56]} l={[-66, -56]}>
                    {t < day + 0.02 && <g transform="translate(0 -78)"><Mortar t={t} s={0.95} /></g>}
                  </Vial>
                ) : (
                  <Guard key={i} t={t} x={x} y={1030 - j} s={1.6} kind={k} cap={t < day + 0.02 ? 'mortar' : 'none'} pose={t > day ? 'up' : 'salute'} feel={t > day ? 'joy' : 'happy'} />
                );
              })}
              {up > 0 && up < 1 && [0, 1, 2, 3, 4].map((i) => (
                <g key={i} transform={`translate(${400 + i * 280 + (i - 2) * up * 50} ${790 - Math.sin(up * Math.PI) * (430 + (i % 2) * 90)}) rotate(${up * (i % 2 ? 420 : -380)})`}>
                  <Mortar t={t} s={1.7} />
                </g>
              ))}
              <Confetti t={t} a={day} x={960} y={620} n={70} v={1100} />
            </World>
          )}
          <Iris id="i10c" x={960} y={560} p={p3} c={GOLD}>
            {p4 < 1 && (
              <World id="gate" v={v4}>
                <Sign x={960} y={262} s={1.35 * popIn(t, school - 0.2, 0.45)} w={560}>
                  BODY SCHOOL
                </Sign>
                {[0, 1, 2, 3].map((i) => <Guard key={i} t={t} x={[360, 590, 1330, 1560][i]} y={1040 + (i % 3 ? 12 : 0) - Math.abs(sn(t, 0.62, i * 0.2)) * 44} s={1.55} kind={[1, 0, 2, 3][i]} pose="up" feel="joy" look={i < 2 ? 0.8 : -0.8} />)}
                <Girl t={t} id="baby" x={960} y={1050 - hop(t, school, 0.4) * 40} h={640} mood={t > school ? 'laugh' : 'happy2'} a={sn(t, 1.24) * 3} sq={squash(t, school + 0.36, 0.07)} />
                <g transform={`rotate(${sn(t, 1.24) * 3} 960 1050) translate(${mx} ${mix(-200, my, pr(t, body + 0.1, school, back)) - hop(t, school, 0.4) * 40}) rotate(-6)`}>
                  <Mortar t={t} s={2.7} />
                </g>
                <Confetti t={t} a={school} x={960} y={420} n={70} v={1000} seed={3} />
              </World>
            )}
            <Iris id="i10d" x={960} y={560} p={p4} c={CORAL}>
              <World id="lawn" v={v5}>
                <Petals t={t} />
                {[0, 1, 2, 3].map((i) => <Pupil key={i} t={t} x={[330, 560, 1360, 1590][i]} y={1010 + (i % 3 ? 26 : 0) - Math.abs(sn(t, 0.7, i * 0.22)) * 40} s={1.6} seed={i + 1} up={1} feel="joy" look={i < 2 ? 0.8 : -0.8} />)}
                <Girl t={t} id="proud" x={960} y={1050} h={800} mood={sn(t, 3) > 0.3 ? 'laugh' : 'happy'} a={sn(t, 1.7) * 1.4} />
                <circle cx={bx} cy={by + 26} r={40} fill={BUTTER} stroke={OUT} strokeWidth={4} />
                <Bell t={t} x={bx} y={by} s={0.56} ring={t < recap + 0.5 ? 1 : 0.4} />
              </World>
            </Iris>
          </Iris>
        </Iris>
      </Iris>
      <Recap
        t={t}
        a={recap}
        rows={['Pathogens are germs that cause disease.', 'The immune system guards the body.', 'Immunity is the power to fight disease.', 'A vaccine trains it with a safe form of a germ.', 'Vaccines help prevent illness. They do not cure.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0, from: ['#ffd0c6', 960, 600]},
  {C: S1, from: [CORAL, 960, 760]},
  {C: S2, from: [GOLD, 960, 540]},
  {C: S3, from: ['#ffb7c8', 960, 600]},
  {C: S4, from: ['#c9b8f2', 960, 560]},
  {C: S5, from: [SKY, 960, 560]},
  {C: S6, from: [GOLD, 960, 560]},
  {C: S7, from: [CORAL, 960, 800]},
  {C: S8, from: [GOLD, 960, 640]},
  {C: S9, from: [SKY, 960, 600]},
  {C: S10, from: ['#ffd0c6', 960, 600]},
];
