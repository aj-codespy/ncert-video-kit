// The cast and props of this film. The girl, the baby and the places are painted (pictures.json);
// the guards, the germ and his hat, the school children and everything they hold are drawn here so that they can act.
import React from 'react';
import {Eye, Face, KFace, Pic, Txt, back, blink, cl, fontFamily, hOf, mix, pr, rnd, sc, sn, type Mood, type P} from '@kit';

export const OUT = '#26304f'; // the outline of everything drawn here, the same navy as the line around the painted girl
export const CORAL = '#ff6f61',
  BUTTER = '#ffd23a',
  TEAL = '#2fb9bd',
  LILAC = '#a583ee',
  SKY = '#5cc3f2';
type T = {t: number};
type XY = {x: number; y: number};
const J = {strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** squash after a landing at moment a: 1 → flat → 1 */
export const squash = (t: number, a: number, k = 0.22, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI * 2) * k * (1 - (t - a) / d));

/** colours that shade the round things; one <Paint/> in every scene */
export const Paint: React.FC = () => {
  const ball = (id: string, a: string, b: string, c: string) => (
    <radialGradient id={id} cx=".36" cy=".26" r=".9">
      <stop offset="0" stopColor={a} />
      <stop offset=".5" stopColor={b} />
      <stop offset="1" stopColor={c} />
    </radialGradient>
  );
  const down = (id: string, a: string, b: string, c: string) => (
    <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor={a} />
      <stop offset=".45" stopColor={b} />
      <stop offset="1" stopColor={c} />
    </linearGradient>
  );
  return (
    <defs>
      {ball('vCream', '#ffffff', '#fff3e0', '#f3cfae')}
      {ball('vCoral', '#ffa595', '#ff7568', '#dc4a48')}
      {ball('vGerm', '#d3bcff', '#a583ee', '#7450c4')}
      {ball('vWeak', '#ece5fa', '#cbbbe8', '#a795cc')}
      {ball('vGold', '#fff3b0', '#ffd23a', '#e79a14')}
      {ball('vSky', '#c9f0ff', '#6cc8f5', '#3492cc')}
      {ball('vGreen', '#d8f7b0', '#8bd45f', '#4e9f3d')}
      {ball('vRed', '#ff9d8f', '#ee5d54', '#bb3540')}
      {down('vHatY', '#fff0a0', '#ffd23a', '#f2ab1a')}
      {down('vHatT', '#7fe5e2', '#2fb9bd', '#1b8b97')}
      {down('vCapD', '#ff9486', '#f9655a', '#d4413f')}
      {down('vGlass', '#ffffff', '#e3f7ff', '#b8e2f4')}
      {down('vLiq', '#ffb3a6', '#ff8678', '#f0605a')}
      {down('vWood', '#f6cf9a', '#dba569', '#b57c42')}
      {down('vBread', '#ffe6b5', '#f2bd72', '#cf8c3e')}
      {down('vFlame', '#ffe873', '#ffb02e', '#ff6a3d')}
      {down('vQuilt', '#ffffff', '#d5e6ff', '#a6c6f2')}
      {down('vSteel', '#ffffff', '#cfdbe6', '#8fa4b8')}
    </defs>
  );
};

/* ---- one small face for everything drawn: big eyes, clear moods ---- */
export type Feel = 'calm' | 'happy' | 'joy' | 'shock' | 'worry' | 'sly' | 'sleep' | 'dizzy' | 'grr' | 'still' | 'yawn';
export const Fc: React.FC<T & {r: number; feel: Feel; look?: number; ly?: number; seed?: number; gap?: number; lid?: string; big?: number; mouth?: boolean; cheek?: string}> = ({
  t, r, feel, look = 0, ly = 0, seed = 0, gap = 0.36, lid = '#fff3e0', big = 1, mouth = true, cheek = '#ff8f80',
}) => {
  const shut = feel === 'sleep' ? 1 : feel === 'joy' || feel === 'dizzy' || feel === 'still' ? 0 : blink(t, rnd(seed) * 3),
    sh = feel === 'shock',
    ex = r * 0.2 * big * (sh ? 1.15 : 1),
    ey = r * 0.26 * big * (sh ? 1.2 : 1),
    w = r * 0.045,
    half = feel === 'sly' || feel === 'yawn' ? (feel === 'yawn' ? 0.62 : 0.4) : 0;
  return (
    <g {...J}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <ellipse cx={d * r * (gap + 0.27)} cy={r * 0.22} rx={r * 0.13} ry={r * 0.08} fill={cheek} opacity=".55" stroke="none" />
          <g transform={`translate(${d * r * gap} ${-r * 0.06})`}>
            {feel === 'joy' ? (
              <path d={`M${-ex} ${ey * 0.3}Q0 ${-ey * 1.1} ${ex} ${ey * 0.3}`} stroke={OUT} strokeWidth={w * 1.9} fill="none" />
            ) : feel === 'still' ? (
              <path d={`M${-ex * 0.8} ${-ey * 0.6}L${ex * 0.8} ${ey * 0.6}M${ex * 0.8} ${-ey * 0.6}L${-ex * 0.8} ${ey * 0.6}`} stroke={OUT} strokeWidth={w * 2.1} />
            ) : feel === 'dizzy' ? (
              <g transform={`rotate(${t * 420 * d})`}>
                <circle r={ex * 1.1} fill="#fff" stroke={OUT} strokeWidth={w} />
                <path d={`M0 0Q${ex * 0.4} ${-ex * 0.5} ${ex * 0.6} 0Q${ex * 0.5} ${ex * 0.75} ${-ex * 0.2} ${ex * 0.6}Q${-ex * 0.9} ${ex * 0.2} ${-ex * 0.5} ${-ex * 0.5}`} stroke={OUT} strokeWidth={w * 1.3} fill="none" />
              </g>
            ) : shut > 0.6 ? (
              <path d={`M${-ex} 0Q0 ${ey * 0.7} ${ex} 0`} stroke={OUT} strokeWidth={w * 1.7} fill="none" />
            ) : (
              <g>
                <ellipse rx={ex} ry={ey} fill="#fff" stroke={OUT} strokeWidth={w} />
                <g transform={`translate(${look * ex * 0.42} ${(ly + half * 0.5) * ey * 0.4})`}>
                  <ellipse rx={ex * (sh ? 0.4 : 0.62)} ry={ey * (sh ? 0.36 : 0.6)} fill={OUT} />
                  <circle cx={ex * 0.2} cy={-ey * 0.22} r={ex * (sh ? 0.13 : 0.22)} fill="#fff" />
                </g>
                {half > 0 && <path d={`M${-ex * 1.04} ${ey * (half - 0.5)}Q${-ex} ${-ey * 1.05} 0 ${-ey * 1.05}Q${ex} ${-ey * 1.05} ${ex * 1.04} ${ey * (half - 0.5)}Z`} fill={lid} stroke={OUT} strokeWidth={w} />}
              </g>
            )}
            {(feel === 'worry' || feel === 'grr' || feel === 'sly' || sh) && (
              <path
                d={`M${-ex} 0H${ex}`}
                stroke={OUT}
                strokeWidth={w * 2.4}
                transform={`translate(0 ${-ey * (sh ? 1.7 : 1.38)}) rotate(${feel === 'worry' ? d * 20 : feel === 'grr' ? d * -20 : feel === 'sly' ? d * -10 : 0})`}
              />
            )}
          </g>
        </g>
      ))}
      {!mouth ? null : feel === 'joy' ? (
        <path d={`M${-r * 0.24} ${r * 0.24}Q0 ${r * 0.32} ${r * 0.24} ${r * 0.24}Q${r * 0.2} ${r * 0.56} 0 ${r * 0.56}Q${-r * 0.2} ${r * 0.56} ${-r * 0.24} ${r * 0.24}Z`} fill="#8f2440" stroke={OUT} strokeWidth={w} />
      ) : sh ? (
        <ellipse cy={r * 0.4} rx={r * 0.09} ry={r * 0.13} fill="#8f2440" stroke={OUT} strokeWidth={w} />
      ) : feel === 'yawn' ? (
        <ellipse cy={r * 0.4} rx={r * 0.15} ry={r * (0.1 + 0.1 * Math.abs(sn(t, 3.4)))} fill="#8f2440" stroke={OUT} strokeWidth={w} />
      ) : feel === 'dizzy' || feel === 'worry' ? (
        <path d={`M${-r * 0.2} ${r * 0.4}q${r * 0.07} ${-r * 0.1} ${r * 0.134} 0t${r * 0.134} 0t${r * 0.134} 0`} stroke={OUT} strokeWidth={w * 1.7} fill="none" />
      ) : feel === 'sly' ? (
        <path d={`M${-r * 0.2} ${r * 0.3}Q${r * 0.08} ${r * 0.52} ${r * 0.26} ${r * 0.24}`} stroke={OUT} strokeWidth={w * 1.7} fill="none" />
      ) : feel === 'still' || feel === 'grr' ? (
        <path d={`M${-r * 0.14} ${r * 0.36}H${r * 0.14}`} stroke={OUT} strokeWidth={w * 1.7} />
      ) : (
        <path d={`M${-r * 0.17} ${r * 0.28}Q0 ${r * (feel === 'happy' ? 0.52 : 0.42)} ${r * 0.17} ${r * 0.28}`} stroke={OUT} strokeWidth={w * 1.7} fill="none" />
      )}
    </g>
  );
};
export const Shade: React.FC<{x?: number; y?: number; rx: number; ry?: number; o?: number}> = ({x = 0, y = 0, rx, ry = rx * 0.17, o = 0.2}) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#5a3a6a" opacity={o} />;
const limb = (d: string, w: number, c: string) => (
  <g fill="none" {...J}>
    <path d={d} stroke={OUT} strokeWidth={w + 5} />
    <path d={d} stroke={c} strokeWidth={w} />
  </g>
);

/* ---- the guards: four friends, always the same. 0 Chief (moustache), 1 Long (tall, dreamy), 2 Tiny (cap too big), 3 Specs (glasses) ---- */
export type Pose = 'down' | 'up' | 'salute' | 'hip' | 'cross' | 'point' | 'hold' | 'run';
const BODY = [
  [58, 55],
  [41, 72],
  [37, 35],
  [49, 49],
];
export const guardTop = (kind: number) => BODY[kind % 4][1] * 2 + 30;
export const Cap: React.FC<{w: number; turn?: number; back?: boolean}> = ({w, turn = 1, back: bk}) => (
  <g strokeWidth={4} stroke={OUT} {...J}>
    {bk ? (
      <path d={`M${-w} 6Q${-w} ${-w * 0.95} 0 ${-w * 0.95}Q${w} ${-w * 0.95} ${w} 6Q0 ${w * 0.3} ${-w} 6Z`} fill="url(#vCapD)" />
    ) : (
      <g transform={`scale(${turn} 1)`}>
        <path d={`M${-w} 4Q${-w * 1.02} ${-w * 0.95} 0 ${-w * 0.95}Q${w * 1.02} ${-w * 0.95} ${w} 4Q0 ${-w * 0.24} ${-w} 4Z`} fill="url(#vCapD)" />
        <path d={`M${-w * 0.72} ${-w * 0.18}Q${w * 0.3} ${-w * 0.36} ${w} 4Q${w * 1.5} ${w * 0.02} ${w * 1.52} ${w * 0.2}Q${w * 0.7} ${w * 0.26} ${-w * 0.72} ${-w * 0.18}Z`} fill="#c93a3d" />
        <circle cx={w * 0.12} cy={-w * 0.54} r={w * 0.19} fill="url(#vGold)" strokeWidth={3} />
        <path d={`M${-w * 0.6} ${-w * 0.5}Q${-w * 0.45} ${-w * 0.76} ${-w * 0.15} ${-w * 0.82}`} stroke="#fff" strokeWidth={w * 0.09} fill="none" opacity=".6" />
      </g>
    )}
  </g>
);
export const Mortar: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s})`} stroke={OUT} strokeWidth={4} {...J}>
    <path d="M-28 -4V-22H28V-4Q0 8 -28 -4Z" fill="#3b4a7d" />
    <path d="M-58 -24L0 -44L58 -24L0 -4Z" fill="#5468ad" />
    <path d={`M0 -24L42 -18Q${46 + sn(t, 0.9) * 6} 2 ${44 + sn(t, 0.9) * 8} 14`} stroke={BUTTER} fill="none" />
    <circle cx={44 + sn(t, 0.9) * 8} cy={18} r={6} fill={BUTTER} />
  </g>
);
export const Guard: React.FC<
  T & XY & {s?: number; kind?: number; feel?: Feel; look?: number; ly?: number; go?: number; pace?: number; pose?: Pose; l?: P; r?: P; a?: number; flip?: boolean; from?: 'front' | 'back'; cap?: 'cap' | 'mortar' | 'none'; capKind?: number; capA?: number; capUp?: number; sq?: number; seed?: number; shade?: boolean; children?: any}
> = ({t, x, y, s = 1, kind = 0, feel, look = 0, ly = 0, go = 0, pace = 2.4, pose = 'down', l, r, a = 0, flip, from = 'front', cap = 'cap', capKind, capA = 0, capUp = 0, sq = 0, seed, shade = true, children}) => {
  if (s <= 0.01) return null;
  const k = kind % 4,
    sd = seed ?? kind,
    [rx, ry] = BODY[k],
    ph = (t * pace + rnd(sd * 3.3)) * Math.PI * 2,
    breath = sn(t, 2.1, rnd(sd)) * 0.014 * (1 - go) + sq,
    bob = Math.abs(Math.sin(ph)) * 9 * go,
    cy = -26 - ry - bob,
    m: Feel = feel ?? (k === 1 ? 'calm' : 'happy');
  const hand = (d: number): P => {
    if (d < 0 && l) return l;
    if (d > 0 && r) return r;
    const w = sn(t, 0.55, rnd(sd) + d * 0.2) * 5;
    switch (pose) {
      case 'up': return [d * (rx + 12), -ry - 26 + w];
      case 'salute': return d > 0 ? [rx * 0.74, -ry * 0.62] : [d * (rx + 7), 18];
      case 'hip': return [d * rx * 0.86, ry * 0.42];
      case 'cross': return [-d * rx * 0.3, ry * 0.36 + d * 4];
      case 'point': return d > 0 ? [rx + 46, -ry * 0.5 + w * 0.5] : [d * rx * 0.86, ry * 0.42];
      case 'hold': return [d * rx * 0.42, ry * 0.42];
      case 'run': return [d * (rx + 14) + Math.sin(ph) * 14 * d, -10 + Math.sin(ph + d) * 16];
      default: return [d * (rx + 10) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 7 * go, 16 + sn(t, 2.1, rnd(sd)) * 2];
    }
  };
  const arm = (d: number) => {
    const [hx, hy] = hand(d),
      sx = d * rx * 0.86,
      sy = ry * 0.1,
      out = pose === 'hip' || pose === 'cross' || pose === 'hold' || pose === 'salute' ? d * (rx + 26) : (sx + hx) / 2 + d * 6,
      ey = pose === 'salute' && d > 0 ? sy - 4 : (sy + hy) / 2 + (hy < sy ? 6 : 10);
    return (
      <g key={d}>
        {limb(`M${sx} ${sy}Q${out} ${ey} ${hx} ${hy}`, 9, '#ffe7cf')}
        <circle cx={hx} cy={hy} r={11.5} fill="#fff" stroke={OUT} strokeWidth={3.6} />
      </g>
    );
  };
  const cw = [44, 33, 41, 38][capKind ?? k];
  return (
    <g transform={`translate(${x} ${y})`}>
      {shade && <Shade rx={rx * s * 1.05} />}
      <g transform={`rotate(${a}) scale(${flip ? -s : s} ${s}) scale(${1 + breath} ${1 - breath})`}>
        {[-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * rx * 0.42 + Math.sin(q) * 17 * go,
            fy = -Math.max(0, Math.cos(q)) * 14 * go;
          return (
            <g key={d}>
              {limb(`M${d * rx * 0.36} ${cy + ry * 0.8}L${fx} ${fy - 8}`, 9, '#ffe7cf')}
              <path d={`M${fx - 12} ${fy}Q${fx - 13} ${fy - 17} ${fx} ${fy - 17}Q${fx + 20} ${fy - 15} ${fx + 20} ${fy}Z`} fill="url(#vCoral)" stroke={OUT} strokeWidth={3.6} {...J} />
            </g>
          );
        })}
        <g transform={`translate(0 ${cy})`}>
          <ellipse rx={rx} ry={ry} fill="url(#vCream)" stroke={OUT} strokeWidth={4.4} />
          <path d={`M${-rx * 0.62} ${-ry * 0.3}Q${-rx * 0.5} ${-ry * 0.62} ${-rx * 0.2} ${-ry * 0.76}`} stroke="#fff" strokeWidth={7} fill="none" {...J} opacity=".9" />
          <path d={`M${-rx * 0.88} ${ry * 0.42}Q0 ${ry * 0.92} ${rx * 0.88} ${ry * 0.42}`} stroke={OUT} strokeWidth={18} fill="none" />
          <path d={`M${-rx * 0.87} ${ry * 0.42}Q0 ${ry * 0.92} ${rx * 0.87} ${ry * 0.42}`} stroke={CORAL} strokeWidth={11} fill="none" />
          {from === 'front' && (
            <g>
              <g transform={`translate(${look * rx * 0.08} ${-ry * 0.06})`}>
                <Fc t={t} r={[50, 42, 39, 47][k]} feel={m} look={look} ly={ly} seed={sd} big={k === 2 ? 1.12 : 1} mouth={k !== 0 || m === 'joy' || m === 'shock'} />
                {k === 0 && (
                  <path d="M0 9Q-8 1 -20 9Q-28 14 -35 8Q-32 24 -16 23Q-5 22 0 15Q5 22 16 23Q32 24 35 8Q28 14 20 9Q8 1 0 9Z" fill="#9a5a34" stroke={OUT} strokeWidth={3} {...J} />
                )}
                {k === 3 && (
                  <g fill="#bfeaff" fillOpacity=".12" stroke="#3b57a8" strokeWidth={4.4}>
                    <circle cx={-17} cy={-3} r={16} />
                    <circle cx={17} cy={-3} r={16} />
                  </g>
                )}
              </g>
              <g transform={`translate(0 ${ry * 0.72}) rotate(${sn(t, 1.3, rnd(sd)) * 7 + go * Math.sin(ph) * 12})`}>
                <circle cy={10} r={8} fill="url(#vGold)" stroke={OUT} strokeWidth={3} />
                <rect x={0} y={3} width={16} height={7} rx={2} fill="url(#vGold)" stroke={OUT} strokeWidth={3} />
              </g>
            </g>
          )}
          {cap !== 'none' && (
            <g transform={`translate(0 ${-ry * (k === 2 ? 0.52 : 0.6) - capUp}) rotate(${capA + (k === 1 ? -7 : 0) + Math.sin(ph) * 3 * go})`}>
              {cap === 'mortar' ? <Mortar t={t} s={0.86} /> : <Cap w={cw} back={from === 'back'} />}
            </g>
          )}
          {[-1, 1].map(arm)}
          {children}
        </g>
      </g>
    </g>
  );
};

/* ---- the hat nobody forgets: tall, crooked, striped, with a daisy on a spring. (0,0) = middle of the brim ---- */
export const Hat: React.FC<T & {s?: number; wilt?: number; flat?: boolean; pale?: boolean; perk?: number; seed?: number}> = ({t, s = 1, wilt = 0, flat, pale, perk = 0, seed = 0}) => {
  const n = 5,
    H = 132 * (1 - wilt * 0.12),
    lean = 26 + wilt * 60 + (flat ? 0 : sn(t, 1.7, seed) * 7),
    mid = (u: number): P => [Math.sin(u * 2.7) * 13 + lean * u * u, -H * u * (1 - wilt * 0.25 * u)],
    wd2 = (u: number) => 41 - 9 * Math.sin(u * Math.PI) + 5 * u,
    [tx, ty] = mid(1),
    sway = flat ? 0 : sn(t, 0.9, seed) * 11,
    dx = tx + 14 + sway + wilt * 52,
    dy = ty - 46 + wilt * 66 - perk * 26;
  const c = pale ? ['#fbeebc', '#b9dfdf'] : ['url(#vHatY)', 'url(#vHatT)'];
  return (
    <g transform={`scale(${s})`} stroke={OUT} strokeWidth={4.4} {...J}>
      <path d={`M${tx} ${ty}Q${tx - 8 + sway * 0.2} ${ty - 30} ${dx} ${dy}`} fill="none" stroke={OUT} strokeWidth={9} />
      <path d={`M${tx} ${ty}Q${tx - 8 + sway * 0.2} ${ty - 30} ${dx} ${dy}`} fill="none" stroke={pale ? '#b9d9a4' : '#6cc04a'} strokeWidth={4.5} />
      <g transform={`translate(${dx} ${dy}) rotate(${flat ? 0 : sway * 1.6 + wilt * 50})`}>
        {[...Array(8)].map((_, i) => (
          <ellipse key={i} cy={-18} rx={9.5} ry={14} fill={pale ? '#f7f2ea' : '#ffffff'} strokeWidth={3.4} transform={`rotate(${i * 45})`} />
        ))}
        <circle r={10.5} fill={pale ? '#f6dfa0' : '#ffb52e'} strokeWidth={3.4} />
      </g>
      {[...Array(n)].map((_, i) => {
        const a = i / n,
          b = (i + 1) / n,
          [ax, ay] = mid(a),
          [bx, by] = mid(b);
        return <path key={i} d={`M${ax - wd2(a)} ${ay}L${bx - wd2(b)} ${by}Q${bx} ${by + 9} ${bx + wd2(b)} ${by}L${ax + wd2(a)} ${ay}Q${ax} ${ay + 11} ${ax - wd2(a)} ${ay}Z`} fill={c[i % 2]} />;
      })}
      <path d={`M${mid(0.12)[0] - 28} ${mid(0.12)[1]}Q${mid(0.5)[0] - 20} ${mid(0.5)[1]} ${mid(0.86)[0] - 29} ${mid(0.86)[1]}`} stroke="#fff" strokeWidth={6} fill="none" opacity=".55" />
      <path d="M-74 2Q-72 -13 -44 -10Q0 4 44 -10Q72 -13 74 2Q58 21 0 21Q-58 21 -74 2Z" fill={pale ? '#f5b9b0' : 'url(#vCoral)'} />
    </g>
  );
};
/* ---- the germ who wears it ---- */
export const Shades: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} stroke={OUT} strokeWidth={4} {...J}>
    <path d="M-52 -14H52" strokeWidth={8} />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 4} -16H${d * 50}Q${d * 52} 18 ${d * 28} 18Q${d * 6} 18 ${d * 4} -16Z`} fill="#36508f" />
        <path d={`M${d * 27 - 12} -8L${d * 27 - 4} 8M${d * 27 + 2} -8L${d * 27 + 8} 4`} stroke="#9fd8ff" strokeWidth={5} />
      </g>
    ))}
  </g>
);
export const GERM_TOP = 118; // how high the brim of the hat sits above the feet
export const Germ: React.FC<
  T & XY & {s?: number; feel?: Feel; look?: number; ly?: number; go?: number; pace?: number; a?: number; flip?: boolean; sort?: 'real' | 'weak' | 'dead'; hat?: boolean; hatA?: number; hatUp?: number; hatX?: number; wilt?: number; perk?: number; shades?: number; l?: P; r?: P; legs?: boolean; sq?: number; seed?: number; shade?: boolean; children?: any}
> = ({t, x, y, s = 1, feel = 'sly', look = 0, ly = 0, go = 0, pace = 1.7, a = 0, flip, sort = 'real', hat = true, hatA = 0, hatUp = 0, hatX = 0, wilt = 0, perk = 0, shades = 0, l, r, legs = true, sq = 0, seed = 0, shade = true, children}) => {
  if (s <= 0.01) return null;
  const dead = sort === 'dead',
    weak = sort === 'weak',
    ph = t * pace * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 8 * go,
    wob = dead ? 0 : sn(t, 1.4, seed) * 0.03,
    cy = (legs ? -74 : -54) - bob + (weak ? 6 : 0),
    skin = dead ? '#cfc6de' : weak ? 'url(#vWeak)' : 'url(#vGerm)',
    knob = dead ? '#b9aecd' : weak ? '#c3b3e2' : '#8f69dd';
  const hand = (d: number): P => (d < 0 ? l : r) ?? (weak ? [d * 60, 36] : [d * 72 + Math.sin(ph + d) * 9 * go, 8 + sn(t, 1.4, d * 0.3) * 4]);
  const arm = (d: number) => {
    const [hx, hy] = hand(d);
    return (
      <g key={d}>
        {limb(`M${d * 46} 8Q${(d * 46 + hx) / 2 + d * 14} ${(8 + hy) / 2 + 8} ${hx} ${hy}`, 10, dead ? '#cfc6de' : weak ? '#c9bbe6' : '#a583ee')}
        <circle cx={hx} cy={hy} r={12} fill={dead ? '#dcd5e8' : weak ? '#ded4f2' : '#c7adff'} stroke={OUT} strokeWidth={3.6} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      {shade && legs && <Shade rx={62 * s} />}
      <g transform={`rotate(${a}) scale(${flip ? -s : s} ${s}) scale(${1 + wob + sq} ${1 - wob - sq})`}>
        {legs && !dead &&
          [-1, 1].map((d) => {
            const q = ph + (d > 0 ? Math.PI : 0),
              fx = d * 22 + Math.sin(q) * 18 * go,
              fy = -Math.max(0, Math.cos(q)) * 14 * go;
            return (
              <g key={d}>
                {limb(`M${d * 20} ${cy + 40}L${fx} ${fy - 8}`, 10, weak ? '#c9bbe6' : '#a583ee')}
                <path d={`M${fx - 13} ${fy}Q${fx - 14} ${fy - 17} ${fx} ${fy - 17}Q${fx + 24} ${fy - 15} ${fx + 24} ${fy}Z`} fill={weak ? '#a8d5d8' : 'url(#vHatT)'} stroke={OUT} strokeWidth={3.6} {...J} />
              </g>
            );
          })}
        <g transform={`translate(0 ${cy})`}>
          {[...Array(9)].map((_, i) => {
            const g = i * 40 + 20;
            if (g > 240 && g < 300) return null;
            const len = 66 + (dead ? 0 : sn(t, 1.1, i * 0.23) * 3) - (weak ? 5 : 0);
            return (
              <g key={i} transform={`rotate(${g})`}>
                <path d={`M48 0H${len}`} stroke={OUT} strokeWidth={14} />
                <path d={`M44 0H${len}`} stroke={knob} strokeWidth={7} />
                <circle cx={len + 2} r={10} fill={knob} stroke={OUT} strokeWidth={3.8} />
              </g>
            );
          })}
          <circle r={54} fill={skin} stroke={OUT} strokeWidth={4.6} />
          {!dead && <path d="M-36 -14Q-32 -34 -14 -42" stroke="#fff" strokeWidth={8} fill="none" opacity=".6" {...J} />}
          {[[-34, 24, 7], [32, 30, 5], [38, -12, 5]].map(([px, py, q], i) => (
            <circle key={i} cx={px} cy={py} r={q} fill={dead ? '#b9aecd' : '#7f5bcf'} opacity={weak ? 0.3 : 0.5} />
          ))}
          <Fc t={t} r={52} feel={dead ? 'still' : feel} look={look} ly={ly} seed={seed + 5} lid={dead ? '#cfc6de' : weak ? '#cbbbe8' : '#a583ee'} cheek="#ff8fb0" />
          {shades > 0 && (
            <g transform={`translate(${(1 - shades) * 30} ${-3 + (1 - shades) * 120}) rotate(${(1 - shades) * 70})`}>
              <Shades s={0.86} />
            </g>
          )}
          {[-1, 1].map(arm)}
          {hat && (
            <g transform={`translate(${hatX + (weak ? 9 : 0)} ${-46 - hatUp}) rotate(${hatA + (weak ? 14 : -5)})`}>
              <Hat t={t} s={0.86} wilt={weak ? 0.75 : wilt} perk={perk} flat={dead} pale={dead || weak} seed={seed} />
            </g>
          )}
          {children}
        </g>
      </g>
    </g>
  );
};
/** the dead germ: a flat paper cut-out on a little stand */
export const PaperGerm: React.FC<T & XY & {s?: number; a?: number; turn?: number}> = ({t, x, y, s = 1, a = 0, turn = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <Shade rx={70} />
    <path d="M-44 0H44L30 -16H-30Z" fill="url(#vWood)" stroke={OUT} strokeWidth={4} {...J} />
    <rect x={-5} y={-40} width={10} height={28} fill="url(#vWood)" stroke={OUT} strokeWidth={3} />
    <g transform={`translate(0 -34) scale(${turn} 1)`}>
      <Germ t={0} x={8} y={6} sort="dead" legs={false} shade={false} s={1} />
      <Germ t={0} x={0} y={0} sort="dead" legs={false} shade={false} s={1} />
    </g>
  </g>
);
/** other pathogens: 0 a green rod, 1 a blue corkscrew, 2 a small red one with spikes */
export const Bug: React.FC<T & XY & {s?: number; kind?: number; feel?: Feel; look?: number; a?: number}> = ({t, x, y, s = 1, kind = 0, feel = 'sly', look = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.6, kind * 0.3) * 5}) scale(${s})`} stroke={OUT} strokeWidth={4.4} {...J}>
    {kind === 0 && (
      <g>
        {[-1, 0, 1].map((i) => (
          <path key={i} d={`M-60 ${i * 14}Q${-84} ${i * 20 + sn(t, 0.6, i * 0.2) * 12} ${-112} ${i * 24 - sn(t, 0.6, i * 0.2) * 12}`} fill="none" stroke="#4e9f3d" strokeWidth={6} />
        ))}
        <rect x={-70} y={-40} width={140} height={80} rx={40} fill="url(#vGreen)" />
        <path d="M-44 -22H10" stroke="#fff" strokeWidth={8} opacity=".55" />
        <g transform="translate(20 0)">
          <Fc t={t} r={44} feel={feel} look={look} seed={8} lid="#8bd45f" />
        </g>
      </g>
    )}
    {kind === 1 && (
      <g>
        {(() => {
          const d = 'M-84 ' + [...Array(33)].map((_, i) => `${i ? 'L' + (-84 + i * 5.2) : ''} ${Math.sin(i * 0.62 + t * 4) * 24}`).join('');
          return (
            <g fill="none">
              <path d={d} strokeWidth={46} />
              <path d={d} stroke={SKY} strokeWidth={36} />
              <path d={d} stroke="#c9f0ff" strokeWidth={7} transform="translate(-3 -9)" />
            </g>
          );
        })()}
        <g transform={`translate(52 ${Math.sin(26 * 0.62 + t * 4) * 20})`}>
          <circle r={36} fill="url(#vSky)" />
          <Fc t={t} r={40} feel={feel} look={look} seed={9} lid="#6cc8f5" />
        </g>
      </g>
    )}
    {kind === 2 && (
      <g>
        {[...Array(10)].map((_, i) => (
          <path key={i} d="M34 -9L58 0L34 9Z" fill="#ffb52e" transform={`rotate(${i * 36 + t * 12})`} />
        ))}
        <circle r={42} fill="url(#vGold)" />
        <Fc t={t} r={42} feel={feel} look={look} seed={10} lid="#ffd23a" />
      </g>
    )}
  </g>
);

/* ---- the vaccine: a small, polite glass bottle who runs the drill ---- */
export const Vial: React.FC<T & XY & {s?: number; feel?: Feel; look?: number; go?: number; a?: number; cape?: number; capeA?: number; helmet?: number; l?: P; r?: P; sq?: number; blush?: number; flip?: boolean; children?: any}> = ({
  t, x, y, s = 1, feel = 'happy', look = 0, go = 0, a = 0, cape = 0, capeA = 0, helmet = 0, l, r, sq = 0, blush = 0, flip, children,
}) => {
  if (s <= 0.01) return null;
  const ph = t * 2 * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 8 * go,
    cy = -90 - bob;
  const arm = (d: number) => {
    const [hx, hy] = (d < 0 ? l : r) ?? [d * 62, 20 + sn(t, 1.9, d * 0.2) * 3];
    return (
      <g key={d}>
        {limb(`M${d * 40} 4Q${(d * 40 + hx) / 2 + d * 14} ${(4 + hy) / 2 + 8} ${hx} ${hy}`, 9, '#cdebf7')}
        <circle cx={hx} cy={hy} r={12} fill="#fff" stroke={OUT} strokeWidth={3.6} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <Shade rx={52 * s} />
      <g transform={`rotate(${a}) scale(${flip ? -s : s} ${s}) scale(${1 + sq} ${1 - sq})`}>
        {cape > 0 && (
          <path
            d={`M-30 ${cy - 44}Q-70 ${cy + 10} ${-84 - sn(t, 0.7) * 10} ${cy + 74}Q-40 ${cy + 60 + sn(t, 0.7) * 6} 0 ${cy + 78}Q44 ${cy + 60 - sn(t, 0.7) * 6} ${84 - sn(t, 0.7) * 10} ${cy + 74}Q70 ${cy + 10} 30 ${cy - 44}Z`}
            fill="url(#vHatY)"
            stroke={OUT}
            strokeWidth={4.4}
            {...J}
            transform={`rotate(${capeA}) translate(0 ${-(1 - cape) * 400})`}
          />
        )}
        {[-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * 20 + Math.sin(q) * 14 * go,
            fy = -Math.max(0, Math.cos(q)) * 12 * go;
          return (
            <g key={d}>
              {limb(`M${d * 18} ${cy + 50}L${fx} ${fy - 8}`, 9, '#cdebf7')}
              <path d={`M${fx - 12} ${fy}Q${fx - 13} ${fy - 16} ${fx} ${fy - 16}Q${fx + 20} ${fy - 14} ${fx + 20} ${fy}Z`} fill="url(#vCoral)" stroke={OUT} strokeWidth={3.6} {...J} />
            </g>
          );
        })}
        <g transform={`translate(0 ${cy})`} {...J}>
          <path d="M-20 -58V-46Q-46 -40 -46 -16V40Q-46 60 -26 60H26Q46 60 46 40V-16Q46 -40 20 -46V-58Z" fill="url(#vGlass)" stroke={OUT} strokeWidth={4.6} />
          <path d={`M-41 ${22 + sn(t, 1.3) * 3}Q-14 ${30 - sn(t, 1.3) * 5} 0 ${23}Q20 ${16 + sn(t, 1.3) * 4} 41 ${22 - sn(t, 1.3) * 3}V40Q41 55 26 55H-26Q-41 55 -41 40Z`} fill="url(#vLiq)" />
          <path d="M-34 -14V8" stroke="#fff" strokeWidth={8} />
          <rect x={-27} y={-80} width={54} height={25} rx={7} fill="url(#vCapD)" stroke={OUT} strokeWidth={4.4} />
          <g transform="translate(0 -6)">
            <Fc t={t} r={46} feel={feel} look={look} seed={12} lid="#e3f7ff" />
            {blush > 0 && [-1, 1].map((d) => <ellipse key={d} cx={d * 28} cy={11} rx={9} ry={6} fill="#ff5f6a" opacity={blush * 0.7} />)}
          </g>
          {helmet > 0 && (
            <g transform={`translate(0 ${-64 - (1 - helmet) * 300})`} stroke={OUT} strokeWidth={4.4}>
              <path d="M-46 4Q-46 -46 0 -46Q46 -46 46 4Z" fill="url(#vHatY)" />
              <path d="M-9 -44H9V2H-9Z" fill={CORAL} />
              <rect x={-58} y={-2} width={116} height={13} rx={6.5} fill="url(#vHatY)" />
            </g>
          )}
          {cape > 0.9 && <path d="M-32 -42Q0 -26 32 -42" stroke="#e79a14" strokeWidth={9} fill="none" />}
          {[-1, 1].map(arm)}
          {children}
        </g>
      </g>
    </g>
  );
};

/* ---- the girl and the baby: painted, with faces drawn here ---- */
const SKIN = '#d69469',
  HAIR = '#141f33';
type Look = 'front' | 'side';
const GIRL: Record<string, {f: [number, number, number]; k: Look; tilt?: number; m?: [number, number]}> = {
  walk: {f: [432, 152, 0], k: 'side'},
  run: {f: [703, 172, 0], k: 'side'},
  kick: {f: [580, 192, 0], k: 'side', tilt: 20},
  ill: {f: [212, 63, 0], k: 'side', tilt: -90},
  lost: {f: [434, 172, 38], k: 'front', tilt: -9},
  point: {f: [362, 170, 33], k: 'front', tilt: -4},
  proud: {f: [294, 166, 33], k: 'front', tilt: -2},
  baby: {f: [429, 262, 68], k: 'front'},
};
const SideFace: React.FC<T & {mood: Mood; lx: number; ly: number; shut: number}> = ({t, mood, lx, ly, shut}) => {
  const sh = mood === 'shock',
    ha = mood === 'happy' || mood === 'laugh',
    wo = mood === 'worry';
  return (
    <g>
      <ellipse cx={-14} cy={36} rx={13} ry={8} fill="#f0584a" opacity=".35" />
      <Eye x={0} y={0} r={sh ? 15 : 12.5} ry={sh ? 22 : 18.5} lx={lx} ly={ly} p={sh ? 0.42 : 0.66} skin={SKIN} closed={ha ? 1 : Math.max(shut, blink(t, 0.5))} happy={ha} brow={[sh ? 0.75 : 0.5, wo ? -16 : 5, 0]} bc={HAIR} line="#1c1c33" />
      {sh ? (
        <ellipse cx={9} cy={62} rx={8} ry={11} fill="#6b2230" />
      ) : mood === 'laugh' ? (
        <path d="M-12 50Q6 56 21 51Q18 74 4 73Q-9 71 -12 50Z" fill="#6b1235" stroke="#5a1a2a" strokeWidth={3} strokeLinejoin="round" />
      ) : (
        <path d={wo ? 'M-6 64Q6 54 19 60' : 'M-9 55Q4 68 20 57'} stroke="#7c2f33" strokeWidth={5} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
/** x, y = the point between the feet; h = how tall she stands. go = 1 moves the painted legs of `walk` and `run` like a paper puppet */
export const Girl: React.FC<T & XY & {id?: string; h?: number; mood?: Mood; lx?: number; ly?: number; a?: number; shut?: number; flip?: boolean; go?: number; pace?: number; sq?: number; shade?: boolean; children?: any}> = ({
  t, id = 'proud', x, y, h = 640, mood = 'calm', lx = 0, ly = 0, a = 0, shut = 0, flip, go = 0, pace = 1.5, sq = 0, shade = true, children,
}) => {
  const W = 1 / sc(id, 1),
    H = hOf(id, W),
    k = h / 1301,
    g = GIRL[id];
  const ph = t * pace * Math.PI * 2,
    q = go ? (1 - Math.cos(ph)) / 2 : 0,
    run = id === 'run',
    lift = go ? (run ? 40 * Math.abs(Math.sin(ph)) : 24 * Math.sin(ph) ** 2) : 0;
  const leg = (clip: string, d: string, piv: P, deg: number) => (
    <g transform={`rotate(${deg} ${piv[0]} ${piv[1]})`}>
      <path d={`M${piv[0] - 16} ${piv[1] - 26}L${piv[0] - 6} ${piv[1] + 12}`} stroke={SKIN} strokeWidth={60} strokeLinecap="round" />
      <clipPath id={clip}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <Pic id={id} x={0} y={0} w={W} />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      {shade && id !== 'ill' && <Shade rx={(id === 'baby' ? 330 : 210) * k} ry={(id === 'baby' ? 40 : 34) * k} o={0.22} />}
      <g transform={`rotate(${a}) scale(${(flip ? -k : k) * (1 + sq)} ${k * (1 + sn(t, 2.8) * 0.004 - sq)}) translate(${-W / 2} ${-H - lift})`}>
        {go > 0 && id === 'walk' ? (
          <g>
            {leg('gw1', 'M0 830L132 832L200 868L273 892L345 893V1240H0Z', [240, 868], -44 * q)}
            {leg('gw2', 'M345 893L405 888L460 870L508 846L712 846V1240H345Z', [452, 862], 44 * q)}
            <clipPath id="gw3">
              <path d="M-5 -5H717V840L508 842L460 866L405 885L345 890L273 889L200 865L132 829L-5 829Z" />
            </clipPath>
            <g clipPath="url(#gw3)">
              <Pic id={id} x={0} y={0} w={W} />
            </g>
          </g>
        ) : go > 0 && run ? (
          <g>
            {leg('gr1', 'M0 745H228L250 756L339 824L473 856L520 850V1180H0Z', [410, 830], -62 * q)}
            {leg('gr2', 'M520 850L583 832L692 778L920 775V1180H520Z', [640, 796], 52 * q)}
            <clipPath id="gr3">
              <path d="M-5 -5H925V770L692 774L583 828L520 847L473 852L339 820L250 751L228 741L-5 740Z" />
            </clipPath>
            <g clipPath="url(#gr3)">
              <Pic id={id} x={0} y={0} w={W} />
            </g>
          </g>
        ) : (
          <Pic id={id} x={0} y={0} w={W} />
        )}
        <g transform={`translate(${g.f[0]} ${g.f[1]}) rotate(${g.tilt || 0}) scale(${id === 'baby' ? 2.05 : 1})`}>
          {g.k === 'side' ? <SideFace t={t} mood={mood} lx={lx} ly={ly} shut={shut} /> : <KFace t={t} cx={0} cy={0} g={id === 'baby' ? 34 : g.f[2]} mood={mood} lx={lx} ly={ly} skin={SKIN} bc={id === 'baby' ? SKIN : HAIR} shut={shut} />}
          {id === 'baby' && [-1, 1].map((d) => <path key={d} d={`M${d * 34 - 11} ${mood === 'worry' ? -27 - d * 4 : -31}q11 ${mood === 'worry' ? -5 : -8} 22 ${mood === 'worry' ? d * 8 : 0}`} stroke={HAIR} strokeWidth={5} fill="none" strokeLinecap="round" />)}
        </g>
        {children}
      </g>
    </g>
  );
};
/** where a pixel of her picture is in the world (feet at x, y; standing upright) */
export const girlAt = (id: string, x: number, y: number, h: number, px: number, py: number, flip = false): P => {
  const W = 1 / sc(id, 1),
    H = hOf(id, W),
    k = h / 1301;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};

/* ---- the little ones of the school: about 215 tall at s = 1 ---- */
const SKINS = ['#d69469', '#b9784d', '#e3ab80', '#a5683f', '#cd8a5c'];
export const Pupil: React.FC<T & XY & {s?: number; seed?: number; feel?: Feel; look?: number; ly?: number; go?: number; pace?: number; up?: number; l?: P; r?: P; flip?: boolean; a?: number; sq?: number; wet?: boolean; children?: any}> = ({
  t, x, y, s = 1, seed = 0, feel = 'happy', look = 0, ly = 0, go = 0, pace = 2.2, up = 0, l, r, flip, a = 0, sq = 0, wet, children,
}) => {
  if (s <= 0.01) return null;
  const n = Math.abs(Math.floor(seed)) % 6,
    skin = SKINS[Math.abs(Math.floor(seed * 2 + 1)) % 5],
    girl = n === 0 || n === 2 || n === 4,
    ph = (t * pace + rnd(seed * 1.7)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 9 * go + (1 - go) * Math.abs(sn(t, 2.2, rnd(seed))) * 2,
    hair = ['#231a24', '#2c1c1a', '#1c2030', '#3a2219', '#231a24', '#1c2030'][n],
    ST = {stroke: OUT, strokeWidth: 4.2, ...J};
  const hand = (d: number): P => {
    const o = d < 0 ? l : r;
    if (o) return o;
    return [d * mix(43, 44, up) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 12 * go, mix(-46, -150, up) - bob + (up ? sn(t, 0.5, rnd(seed) + d * 0.2) * 6 : 0)];
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <Shade rx={44 * s} />
      <g transform={`rotate(${a}) scale(${flip ? -s : s} ${s}) scale(${1 + sq} ${1 - sq})`}>
        {[-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * 13 + Math.sin(q) * 20 * go,
            fy = -Math.max(0, Math.cos(q)) * 15 * go;
          return (
            <g key={d}>
              {limb(`M${d * 13} ${-44 - bob}L${(d * 13 + fx) / 2 + 3 * go} ${-24 + fy / 2}`, 11, skin)}
              {limb(`M${(d * 13 + fx) / 2 + 3 * go} ${-24 + fy / 2}L${fx} ${fy - 9}`, 11, '#ffffff')}
              <path d={`M${fx - 11} ${fy}Q${fx - 12} ${fy - 15} ${fx} ${fy - 15}Q${fx + 19} ${fy - 13} ${fx + 19} ${fy}Z`} fill={CORAL} {...ST} strokeWidth={3.6} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-bob})`}>
          {girl ? <path d="M-22 -58H22L33 -32Q0 -24 -33 -32Z" fill="#2f4a75" {...ST} /> : <path d="M-24 -58H24L27 -31H4L0 -42L-4 -31H-27Z" fill="#2f4a75" {...ST} />}
          <path d="M-22 -100Q0 -108 22 -100L28 -56Q0 -50 -28 -56Z" fill="#fff" {...ST} />
          <path d="M-5 -100H5L8 -72L0 -64L-8 -72Z" fill={CORAL} {...ST} strokeWidth={3} />
          {/* hair behind the head */}
          {n === 0 && [-1, 1].map((d) => <circle key={d} cx={d * 40} cy={-178} r={17} fill={hair} {...ST} />)}
          {n === 4 && [-1, 1].map((d) => <path key={d} d={`M${d * 38} -140Q${d * (58 + sn(t, 1.2) * 3)} -120 ${d * (50 + go * 6)} -88`} stroke={hair} strokeWidth={17} fill="none" {...J} />)}
          {n === 2 && <path d="M-48 -142Q-54 -98 -36 -94H36Q54 -98 48 -142Z" fill={hair} {...ST} />}
          {[-1, 1].map((d) => <circle key={d} cx={d * 44} cy={-134} r={9} fill={skin} {...ST} strokeWidth={3.6} />)}
          <path d="M-44 -142A44 42 0 0 1 44 -142Q44 -96 0 -96Q-44 -96 -44 -142Z" fill={skin} {...ST} />
          <g transform={`translate(${look * 4} -134)`}>
            <Fc t={t} r={42} feel={feel} look={look} ly={ly} seed={seed + 20} lid={skin} />
          </g>
          {n === 1 && <path d="M-46 -138Q-52 -190 -8 -192Q2 -204 12 -192Q52 -190 46 -138Q38 -164 16 -166Q-22 -164 -46 -138Z" fill={hair} {...ST} />}
          {n === 3 && [[-34, -164], [-14, -182], [12, -184], [34, -166], [0, -168]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={18} fill={hair} {...(i === 4 ? {} : ST)} />)}
          {n === 5 && (
            <g {...ST}>
              <path d="M-47 -146Q-50 -196 0 -204Q50 -196 47 -146Q0 -178 -47 -146Z" fill="#3f7fd0" />
              <path d="M-45 -152Q-20 -186 30 -194M-38 -172Q-10 -194 16 -200" fill="none" stroke="#2b5fa6" strokeWidth={4} />
              <ellipse cy={-206} rx={17} ry={13} fill="#3f7fd0" />
            </g>
          )}
          {(n === 0 || n === 2 || n === 4) && <path d="M-46 -138Q-50 -194 0 -194Q50 -194 46 -138Q34 -166 4 -172Q-24 -166 -46 -138Z" fill={hair} {...ST} />}
          {n === 4 && [-1, 1].map((d) => <circle key={d} cx={d * 50} cy={-94} r={6} fill={BUTTER} {...ST} strokeWidth={3} />)}
          {n === 0 && [-1, 1].map((d) => <path key={d} d={`M${d * 34} -166L${d * 46} -160`} stroke={CORAL} strokeWidth={7} {...J} />)}
          {[-1, 1].map((d) => {
            const [hx, hy0] = hand(d),
              hy = hy0 + bob;
            return (
              <g key={d}>
                {limb(`M${d * 22} -92Q${(d * 22 + hx) / 2 + d * 8} ${(-92 + hy) / 2 + 6} ${hx} ${hy}`, 10, skin)}
                {limb(`M${d * 21} -93L${mix(d * 22, hx, 0.35) + d * 3} ${mix(-92, hy, 0.35)}`, 13, '#ffffff')}
                <circle cx={hx} cy={hy} r={8.5} fill={skin} stroke={OUT} strokeWidth={3.4} />
              </g>
            );
          })}
          {wet && [0, 1, 2, 3, 4].map((i) => {
            const q = (t * 1.1 + i * 0.21) % 1;
            return <path key={i} d="M0 -9C4 -3 5 0 5 2A5 5 0 0 1 -5 2C-5 0 -4 -3 0 -9Z" fill={SKY} stroke={OUT} strokeWidth={2} transform={`translate(${-40 + i * 20} ${-150 + q * 110 - (i % 2) * 20})`} opacity={1 - q * 0.6} />;
          })}
          {children}
        </g>
      </g>
    </g>
  );
};

/* ---- props ---- */
export const Bell: React.FC<T & XY & {s?: number; ring?: number; bracket?: boolean; waves?: boolean}> = ({t, x, y, s = 1, ring = 0, bracket, waves = true}) => {
  const a = Math.sin(t * 26) * 24 * ring + sn(t, 2.6) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={5} {...J}>
      {bracket && <path d="M-34 -22H34V-6H-34Z" fill="url(#vWood)" />}
      <g transform={`rotate(${a})`}>
        <circle cy={4} r={11} fill="none" strokeWidth={7} />
        <g transform={`translate(0 14) rotate(${-a * 1.3})`}>
          <path d="M0 40V84" strokeWidth={8} />
          <circle cy={92} r={13} fill="url(#vGold)" />
        </g>
        <path d="M-16 16Q0 6 16 16Q36 26 38 60Q40 78 56 90Q0 106 -56 90Q-40 78 -38 60Q-36 26 -16 16Z" fill="url(#vCoral)" />
        <path d="M-43 78Q0 92 43 78" fill="none" stroke={BUTTER} strokeWidth={7} />
        <path d="M-24 34Q-29 46 -29 62" stroke="#fff" strokeWidth={7} fill="none" opacity=".65" />
      </g>
      {waves && ring > 0.05 &&
        [0, 1, 2].map((i) => {
          const q = (t * 2.2 + i / 3) % 1;
          return [-1, 1].map((d) => <path key={d + '' + i} d={`M${d * (66 + q * 62)} ${16 - q * 14}Q${d * (84 + q * 74)} 52 ${d * (66 + q * 62)} ${90 + q * 14}`} fill="none" stroke={CORAL} strokeWidth={8 * (1 - q)} opacity={ring * (1 - q)} />);
        })}
    </g>
  );
};
export const Sandwich: React.FC<T & XY & {s?: number; a?: number; legs?: boolean; go?: number; feel?: Feel; bite?: boolean}> = ({t, x, y, s = 1, a = 0, legs, go = 0, feel = 'calm', bite}) => {
  const ph = t * 2.2 * Math.PI * 2,
    bob = legs ? Math.abs(Math.sin(ph)) * 8 * go : 0,
    lift = legs ? 26 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={4.4} {...J}>
      {legs && <Shade rx={60} />}
      {legs &&
        [-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * 22 + Math.sin(q) * 16 * go,
            fy = -Math.max(0, Math.cos(q)) * 13 * go;
          return (
            <g key={d}>
              <path d={`M${d * 22} ${-30 - bob}L${fx} ${fy - 8}`} strokeWidth={7} />
              <path d={`M${fx - 11} ${fy}Q${fx - 12} ${fy - 15} ${fx} ${fy - 15}Q${fx + 19} ${fy - 13} ${fx + 19} ${fy}Z`} fill={CORAL} strokeWidth={3.6} />
            </g>
          );
        })}
      <g transform={`translate(0 ${-lift - bob})`}>
        {/* two triangles of bread with the filling peeping out between them */}
        <g transform="translate(17 -9)">
          <path d="M-70 -2Q-84 -4 -74 -16L-10 -104Q0 -116 10 -104L74 -16Q84 -4 70 -2Z" fill="url(#vBread)" />
        </g>
        <path d="M-78 2q-12 -12 2 -18q-6 -14 10 -17q-4 -15 12 -17q-3 -16 13 -17q-2 -16 14 -16q0 -16 16 -14q8 -14 22 -4q14 0 12 15q15 2 11 17q14 3 9 17q14 5 8 18q14 6 6 18q10 8 -4 18Z" fill="#7ccf4f" />
        <path d="M-70 0L4 -106L78 -4Z" fill="#ff6a5a" />
        <path d={bite ? 'M-74 4Q-90 2 -80 -11L-32 -76Q-22 -68 -14 -76Q-2 -78 2 -62Q16 -62 18 -48Q30 -46 34 -36L52 -11Q60 2 46 4Z' : 'M-74 4Q-90 2 -80 -11L-24 -86Q-14 -98 -4 -86L52 -11Q62 2 46 4Z'} fill="url(#vBread)" />
        <path d={bite ? 'M-64 -7L-30 -56Q-20 -52 -10 -58Q-8 -46 6 -46Q8 -34 20 -32L36 -7Z' : 'M-64 -7L-14 -74L36 -7Z'} fill="#fff6e2" stroke="none" />
        {legs && (
          <g transform="translate(-14 -28)">
            <Fc t={t} r={34} feel={feel} seed={31} lid="#fff6e2" />
          </g>
        )}
      </g>
    </g>
  );
};
export const Watch: React.FC<T & XY & {s?: number; min: number; c?: string}> = ({t, x, y, s = 1, min, c = CORAL}) => {
  const g = (Math.min(min, 59.9) / 60) * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 1.3) * 3}) scale(${s})`} stroke={OUT} strokeWidth={7} {...J}>
      <path d="M-20 -150H20V-128H-20Z" fill="url(#vGold)" />
      <path d="M84 -112l22 -20l18 18l-20 22z" fill="url(#vGold)" />
      <circle r={132} fill="url(#vGold)" />
      <circle r={110} fill="#fffdf6" strokeWidth={5} />
      {min > 0.05 && <path d={`M0 0V-98A98 98 0 ${min > 30 ? 1 : 0} 1 ${Math.sin(g) * 98} ${-Math.cos(g) * 98}Z`} fill={c} opacity=".85" stroke="none" />}
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-4} y={-104} width={8} height={i % 3 ? 12 : 22} rx={3} fill={OUT} stroke="none" transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-6} y={-96} width={12} height={102} rx={6} fill={OUT} stroke="none" transform={`rotate(${min * 6})`} />
      <circle r={12} fill={CORAL} strokeWidth={5} />
    </g>
  );
};
/** a wall calendar page */
export const Page: React.FC<T & XY & {s?: number; a?: number; top: string; big: string; c?: string}> = ({x, y, s = 1, a = 0, top, big, c = CORAL}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={6} {...J}>
    <rect x={-100} y={-112} width={200} height={224} rx={20} fill="#fffdf6" />
    <path d="M-100 -52V-92Q-100 -112 -80 -112H80Q100 -112 100 -92V-52Z" fill={c} />
    {[-50, 50].map((q) => <rect key={q} x={q - 7} y={-130} width={14} height={36} rx={7} fill="#fff" strokeWidth={5} />)}
    <text textAnchor="middle" y={-68} fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#fff" stroke="none">{top}</text>
    <text textAnchor="middle" y={78} fontFamily={fontFamily} fontWeight={800} fontSize={big.length > 2 ? 78 : 128} fill={OUT} stroke="none">{big}</text>
  </g>
);
/** a red blood cell, seen from the side a little */
export const Disc: React.FC<T & XY & {r?: number; a?: number; o?: number}> = ({x, y, r = 60, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} stroke="#a33a3c" strokeWidth={r * 0.06}>
    <ellipse rx={r} ry={r * 0.52} fill="url(#vRed)" />
    <ellipse cy={-r * 0.03} rx={r * 0.48} ry={r * 0.2} fill="#d64a4a" strokeWidth={r * 0.03} />
    <path d={`M${-r * 0.8} ${-r * 0.12}Q${-r * 0.6} ${-r * 0.4} ${-r * 0.1} ${-r * 0.44}`} stroke="#ffd0c6" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />
  </g>
);
export const Suitcase: React.FC<XY & {t: number; s?: number; go?: number}> = ({t, x, y, s = 1, go = 0}) => {
  const ph = t * 2.6 * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={4.6} {...J}>
      <Shade rx={62} />
      {go > 0 && [-1, 1].map((d) => <path key={d} d={`M${d * 26} -16L${d * 26 + Math.sin(ph + (d > 0 ? Math.PI : 0)) * 16} -2`} strokeWidth={9} />)}
      <g transform={`translate(0 ${-14 - Math.abs(Math.sin(ph)) * 9 * go})`}>
        <path d="M-18 -78V-94Q-18 -102 -8 -102H8Q18 -102 18 -94V-78" fill="none" strokeWidth={9} />
        <rect x={-58} y={-80} width={116} height={80} rx={13} fill="url(#vHatT)" />
        <path d="M-32 -80V0M32 -80V0" stroke="#fff1cf" strokeWidth={10} />
        <path d="M-32 -80V0M32 -80V0" strokeWidth={2} opacity=".4" />
        <circle cx={2} cy={-40} r={15} fill="url(#vGold)" />
        <path d="M-6 -40l5 6l9 -12" fill="none" strokeWidth={3.6} />
      </g>
    </g>
  );
};
export const Umbrella: React.FC<T & XY & {s?: number; open: number; a?: number; len?: number}> = ({t, x, y, s = 1, open, a = 0, len = 330}) => {
  const w = mix(26, 250, open),
    h = mix(210, 128, open),
    top = -len;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.1) * 1.2}) scale(${s})`} stroke={OUT} strokeWidth={5} {...J}>
      <path d={`M0 ${top}V-6Q0 20 -20 20Q-38 20 -38 2`} fill="none" strokeWidth={13} />
      <path d={`M0 ${top}V-6Q0 20 -20 20Q-38 20 -38 2`} fill="none" stroke="url(#vGold)" strokeWidth={6} />
      <g transform={`translate(0 ${top})`}>
        <path d={`M0 -14Q${-w * 0.86} -4 ${-w} ${h}Q${-w * 0.8} ${h - 20 * open} ${-w * 0.6} ${h}Q${-w * 0.4} ${h - 22 * open} ${-w * 0.2} ${h}Q0 ${h - 22 * open} ${w * 0.2} ${h}Q${w * 0.4} ${h - 22 * open} ${w * 0.6} ${h}Q${w * 0.8} ${h - 20 * open} ${w} ${h}Q${w * 0.86} -4 0 -14Z`} fill="url(#vCoral)" />
        {[-1, 1].map((d) => <path key={d} d={`M0 -14Q${d * w * 0.52} 10 ${d * w * 0.6} ${h}Q${d * w * 0.4} ${h - 22 * open} ${d * w * 0.2} ${h}Q${d * w * 0.16} 20 0 -14Z`} fill="#fff6ea" />)}
        <path d="M0 -14V-34" strokeWidth={9} />
      </g>
    </g>
  );
};
export const Flame: React.FC<T & XY & {s: number; feel?: Feel; look?: number}> = ({t, x, y, s, feel = 'sly', look = 0}) => {
  if (s <= 0.01) return null;
  const w = sn(t, 0.42) * 7,
    v = sn(t, 0.61, 0.3) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={4.6} {...J}>
      <path d={`M0 0Q-62 0 -58 -52Q-56 -84 ${-32 + v * 0.4} ${-108}Q-30 -86 -16 -82Q-18 -124 ${10 + w} ${-162 + v}Q8 -122 30 -104Q40 -112 ${38 - v} -130Q66 -88 60 -48Q58 0 0 0Z`} fill="url(#vFlame)" />
      <path d={`M0 -4Q-36 -4 -34 -40Q-28 -64 ${-6 + w * 0.5} -78Q22 -62 34 -38Q34 -4 0 -4Z`} fill="#fff0a0" stroke="none" opacity=".85" />
      <g transform="translate(0 -42)">
        <Fc t={t} r={44} feel={feel} look={look} seed={41} lid="#ffd86a" />
      </g>
    </g>
  );
};
export const Candle: React.FC<XY & {s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={4.4} {...J}>
    <Shade rx={70} />
    <ellipse cy={-6} rx={62} ry={13} fill="url(#vGold)" />
    <path d="M-28 -12V-92Q-28 -104 0 -104Q28 -104 28 -92V-12Q0 0 -28 -12Z" fill="url(#vCream)" />
    <path d="M-28 -90Q-16 -84 -14 -66Q-10 -54 -4 -66Q0 -82 28 -90" fill="#ffd9c4" stroke="none" />
    <path d="M0 -102V-122" strokeWidth={6} />
  </g>
);
export const Bucket: React.FC<XY & {s?: number; a?: number; full?: boolean}> = ({x, y, s = 1, a = 0, full = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={4.4} {...J}>
    <path d="M-32 0Q0 -52 32 0" fill="none" strokeWidth={5} />
    <path d="M-36 0H36L27 58Q0 66 -27 58Z" fill="url(#vHatY)" />
    <ellipse rx={36} ry={11} fill={full ? SKY : '#f2ab1a'} />
    {full && <path d="M-20 -2Q-6 -8 10 -4" stroke="#fff" fill="none" strokeWidth={4} />}
  </g>
);
export const TissueBox: React.FC<XY & {t: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={4.4} {...J}>
    <path d={`M-22 -52Q-34 -84 ${-14 + sn(t, 1.1) * 4} -98Q-4 -82 6 -104Q26 -84 20 -52Z`} fill="#fff" />
    <rect x={-52} y={-56} width={104} height={56} rx={9} fill="url(#vSky)" />
    <ellipse cy={-54} rx={27} ry={6} fill="#2b6d9c" strokeWidth={3} />
    {[-28, 0, 28].map((q) => <circle key={q} cx={q} cy={-24} r={8} fill="#fff" stroke="none" opacity=".85" />)}
  </g>
);
export const Glass: React.FC<XY & {s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={4.4} {...J}>
    <path d="M-28 -84H28L22 0H-22Z" fill="#eefaff" fillOpacity=".85" />
    <path d="M-25 -54H25L21 -4H-21Z" fill="#8fd8f5" stroke="none" />
    <path d="M-16 -72L-12 -14" stroke="#fff" strokeWidth={6} />
  </g>
);
export const Plaster: React.FC<XY & {s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={4} {...J}>
    <circle r={26} fill="url(#vCoral)" />
    <circle r={12} fill="#fff1e2" strokeWidth={3} />
    {[0, 90, 180, 270].map((g) => <circle key={g} cx={19} r={1.8} fill={OUT} stroke="none" transform={`rotate(${g + 45})`} />)}
  </g>
);
export const Ball2: React.FC<XY & {r?: number; a?: number}> = ({x, y, r = 40, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 40})`} stroke={OUT} strokeWidth={4} {...J}>
    <circle r={40} fill="#fff" />
    <path d="M0 -15L14 -5L9 12H-9L-14 -5Z" fill={CORAL} />
    {[0, 72, 144, 216, 288].map((g) => (
      <g key={g} transform={`rotate(${g})`}>
        <path d="M0 -15V-27" />
        <path d="M-12 -37L-9 -28L0 -25L9 -28L12 -37Q0 -42 -12 -37Z" fill={CORAL} />
      </g>
    ))}
  </g>
);
export const Shelfbox: React.FC<T & XY & {s?: number; open?: number; glow?: number; badge?: boolean; a?: number}> = ({t, x, y, s = 1, open = 0, glow = 0, badge = true, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={5} {...J}>
    {glow > 0 && <circle cy={-60} r={190} fill="url(#boxglow)" stroke="none" opacity={glow} />}
    <defs>
      <radialGradient id="boxglow">
        <stop offset="0" stopColor="#fff6c0" />
        <stop offset=".5" stopColor="#ffe58a" stopOpacity=".6" />
        <stop offset="1" stopColor="#ffe58a" stopOpacity="0" />
      </radialGradient>
    </defs>
    {open > 0.02 && <ellipse cy={-104} rx={80} ry={12} fill="#fff6c0" />}
    <rect x={-88} y={-104} width={176} height={104} rx={18} fill="url(#vCoral)" />
    <path d="M-70 -84V-24" stroke="#fff" strokeWidth={8} opacity=".5" />
    {badge && (
      <g transform="translate(0 -52)">
        <circle r={36} fill="#fffdf6" />
        <g transform="translate(-4 21) scale(.3)">
          <Hat t={t} flat />
        </g>
      </g>
    )}
    <g transform={`translate(-90 -104) rotate(${-open * 52})`}>
      <rect x={-6} y={-24} width={192} height={28} rx={12} fill="url(#vCapD)" />
      <circle cx={90} cy={-28} r={9} fill="url(#vGold)" />
    </g>
  </g>
);
/** a sheet held up by a guard. what: '?' or 0..3 = that guard's own drawing of the hat */
export const Card: React.FC<XY & {s?: number; a?: number; what: '?' | 0 | 1 | 2 | 3; ink?: number}> = ({x, y, s = 1, a = 0, what, ink = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={5} {...J}>
    <rect x={-62} y={-78} width={124} height={156} rx={12} fill="#fffdf6" />
    {what === '?' ? (
      <text textAnchor="middle" y={38} fontFamily={fontFamily} fontWeight={800} fontSize={112} fill={CORAL} stroke="none">?</text>
    ) : (
      <g fill="none" strokeWidth={6} pathLength={1} strokeDasharray={ink < 1 ? `${ink * 420} 900` : undefined}>
        {what === 0 && (
          <g>
            <path d="M-26 32L-20 -14H22L28 32" stroke={TEAL} />
            <path d="M-46 34H46" stroke={CORAL} strokeWidth={9} />
            <path d="M-23 10H25" stroke={BUTTER} />
            <path d="M0 -16V-32" stroke="#6cc04a" />
            <path d="M0 -44m-13 0a13 11 0 1 0 26 0a13 11 0 1 0 -26 0" stroke="#ffb52e" />
          </g>
        )}
        {what === 1 && (
          <g>
            <path d="M-16 50L-10 -46Q4 -56 14 -46L18 50Z" stroke={BUTTER} />
            <path d="M-14 26H16M-12 4H15M-11 -18H14" stroke={TEAL} />
            <path d="M-36 52H36" stroke={CORAL} strokeWidth={8} />
            <path d="M4 -54l6 -12l7 9" stroke="#ffb52e" />
          </g>
        )}
        {what === 2 && (
          <g>
            <path d="M0 -14m-32 0a32 30 0 1 0 64 0a32 30 0 1 0 -64 0M0 -44V16M-32 -14H32M-22 -36L22 8M22 -36L-22 8" stroke="#ffb52e" />
            <path d="M-13 46L0 24L13 46Z" stroke={TEAL} />
            <path d="M-22 50H22" stroke={CORAL} />
          </g>
        )}
        {what === 3 && (
          <g>
            <path d="M-20 40Q-34 8 -12 -10Q8 -28 -4 -42H34Q40 -18 26 0Q14 20 22 40Z" stroke={TEAL} />
            <path d="M-26 16Q0 24 22 14M-12 -10Q8 -2 28 -12" stroke={BUTTER} />
            <path d="M-44 42Q0 54 44 42" stroke={CORAL} strokeWidth={8} />
            <path d="M16 -44Q20 -56 28 -58" stroke="#6cc04a" />
            <path d="M32 -60m-8 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0" stroke="#ffb52e" />
          </g>
        )}
      </g>
    )}
  </g>
);
export const Feather: React.FC<XY & {s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={4} {...J}>
    <path d="M0 0V-124" strokeWidth={6} />
    <path d="M0 -24Q-34 -44 -26 -92Q-16 -124 0 -138Q24 -116 28 -84Q30 -44 0 -24Z" fill="url(#vSky)" />
    <path d="M0 -24V-128M0 -52L-18 -70M0 -52L18 -70M0 -84L-15 -102M0 -84L15 -102" fill="none" strokeWidth={3} />
  </g>
);
export const Net: React.FC<XY & {s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={4.4} {...J}>
    <path d="M0 0V-130" strokeWidth={12} />
    <path d="M0 0V-130" stroke="#dba569" strokeWidth={6} />
    <path d="M-62 -168Q-54 -40 0 -58Q54 -40 62 -168Z" fill="#fff" fillOpacity=".55" transform="translate(0 -10) scale(1 -1) translate(0 336)" />
    <ellipse cy={-168} rx={62} ry={24} fill="#fff" fillOpacity=".4" stroke={CORAL} strokeWidth={9} />
    <path d="M-40 -186L-26 -260M-12 -192L-8 -274M16 -192L12 -274M42 -186L28 -260M-54 -206H54M-44 -234H44" fill="none" strokeWidth={2.4} opacity=".5" />
  </g>
);
export const Teddy: React.FC<T & XY & {s?: number; a?: number; ill?: boolean; body?: boolean}> = ({t, x, y, s = 1, a = 0, ill, body}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={4.4} {...J}>
    {body && (
      <g>
        <path d="M-40 52Q-66 62 -60 92M40 52Q66 62 60 92" fill="none" strokeWidth={30} />
        <path d="M-40 52Q-66 62 -60 92M40 52Q66 62 60 92" fill="none" stroke="#e4a86a" strokeWidth={22} />
        <ellipse cy={82} rx={46} ry={48} fill="#e4a86a" />
        <ellipse cy={88} rx={27} ry={30} fill="#f9e0bd" strokeWidth={3} />
        {[-1, 1].map((d) => <g key={d}><circle cx={d * 42} cy={124} r={21} fill="#d99a5e" /><circle cx={d * 42} cy={126} r={10} fill="#f6d3a6" stroke="none" /></g>)}
      </g>
    )}
    {[-1, 1].map((d) => <g key={d}><circle cx={d * 36} cy={-36} r={18} fill="#d99a5e" /><circle cx={d * 36} cy={-36} r={9} fill="#f6d3a6" stroke="none" /></g>)}
    <circle r={50} fill="#e4a86a" />
    <ellipse cy={18} rx={25} ry={19} fill="#f9e0bd" strokeWidth={3.4} />
    <ellipse cy={9} rx={8} ry={5.5} fill={OUT} />
    {[-18, 18].map((q) => <path key={q} d={`M${q - 7} -8q7 7 14 0`} fill="none" />)}
    <path d="M-7 24q7 5 14 0" fill="none" strokeWidth={3.4} />
    {ill && (
      <g>
        <path d="M5 25L56 38" stroke={OUT} strokeWidth={14} />
        <path d="M5 25L56 38" stroke="#fff" strokeWidth={7} />
        <circle cx={56} cy={38} r={8 + sn(t, 0.8)} fill={CORAL} strokeWidth={3.4} />
        <path d="M-46 -26Q0 -48 46 -26L42 -8Q0 -28 -42 -8Z" fill="#c9ecfb" />
      </g>
    )}
  </g>
);
/** a paper sign on two posts */
export const Sign: React.FC<XY & {s?: number; w?: number; c?: string; a?: number; children: string}> = ({x, y, s = 1, w = 420, c = CORAL, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={5} {...J}>
    <rect x={-w / 2} y={-44} width={w} height={88} rx={20} fill="#fffdf6" />
    <rect x={-w / 2 + 9} y={-35} width={w - 18} height={70} rx={14} fill={c} stroke="none" />
    <text textAnchor="middle" y={17} fontFamily={fontFamily} fontWeight={800} fontSize={48} fill="#fff" stroke="none">{children}</text>
  </g>
);
export const Puff: React.FC<T & XY & {s?: number}> = ({t, x, y, s = 1}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.55 + i / 3) % 1;
      return <path key={i} d={`M${x + i * 26 * s - 26 * s} ${y - q * 80 * s}q${10 * s} ${-12 * s} 0 ${-24 * s}t0 ${-24 * s}`} stroke="#ff9c8c" strokeWidth={7 * s} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.8} />;
    })}
  </g>
);
export const Zs: React.FC<T & XY & {s?: number; c?: string}> = ({t, x, y, s = 1, c = '#5b6fd6'}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.45 + i / 3) % 1;
      return (
        <Txt key={i} x={x + q * 70 * s} y={y - q * 110 * s} s={(26 + q * 34) * s} c={c} o={Math.sin(q * Math.PI)}>
          z
        </Txt>
      );
    })}
  </g>
);
export const Heart: React.FC<XY & {s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0 34Q-46 4 -40 -22Q-32 -46 -8 -34Q-2 -30 0 -22Q2 -30 8 -34Q32 -46 40 -22Q46 4 0 34Z" fill="url(#vCoral)" stroke={OUT} strokeWidth={4.4} strokeLinejoin="round" />
);
export {Face, cl};
