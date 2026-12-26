// The cast, props and sets of this film. People and places are painted (pictures.json); everything electrical is drawn here so it can act.
import React from 'react';
import {Clouds, Face, Glow, GOLD, Layer, Lit, Motes, Pic, Place, Roll, Shimmer, Spark, Txt, back, blink, cl, hOf, makePeople, mix, mixc, pr, proj, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INKY = '#3a1a08'; // the dark outline used on everything warm, as in the painted pictures
const COLD = '#101c2e';
const indian = {skin: '#c18150', brow: '#1f1c22', size: 1.9};
const PEOPLE = {
  torch: {face: [470, 372, 56], ...indian},
  inspect: {face: [468, 408, 60], ...indian, tilt: 9},
  think: {face: [362, 388, 58], ...indian, mouth: false},
  stop: {face: [518, 378, 66], ...indian},
  cheer: {face: [540, 455, 60], ...indian, tilt: 4},
  ride: {face: [648, 345, 50], ...indian},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'think');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="pBead" cx=".36" cy=".28" r=".85">
      <stop offset="0" stopColor="#fff6b8" />
      <stop offset=".42" stopColor="#ffd23a" />
      <stop offset="1" stopColor="#e58a08" />
    </radialGradient>
    <radialGradient id="pShell" cx=".36" cy=".28" r=".85">
      <stop offset="0" stopColor="#ff9d7a" />
      <stop offset=".5" stopColor="#e8694f" />
      <stop offset="1" stopColor="#9c3325" />
    </radialGradient>
    <linearGradient id="pSnail" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#b6f0cf" />
      <stop offset="1" stopColor="#4c9c80" />
    </linearGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f3f8fa" />
      <stop offset=".45" stopColor="#a9b9c2" />
      <stop offset=".6" stopColor="#7b8d98" />
      <stop offset="1" stopColor="#c7d3d9" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe9a0" />
      <stop offset=".5" stopColor="#e0a030" />
      <stop offset="1" stopColor="#8d5712" />
    </linearGradient>
    <linearGradient id="pBlue" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4d8db0" />
      <stop offset=".35" stopColor="#24587a" />
      <stop offset="1" stopColor="#102c44" />
    </linearGradient>
    <linearGradient id="pCoral" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff9c84" />
      <stop offset=".35" stopColor="#ef6a55" />
      <stop offset="1" stopColor="#a5342a" />
    </linearGradient>
    <radialGradient id="pGlassOff" cx=".35" cy=".28" r=".9">
      <stop offset="0" stopColor="#eafaff" stopOpacity=".95" />
      <stop offset=".5" stopColor="#9cc9d8" stopOpacity=".9" />
      <stop offset="1" stopColor="#4a7f95" stopOpacity=".95" />
    </radialGradient>
    <radialGradient id="pGlassOn" cx=".5" cy=".42" r=".7">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".55" stopColor="#ffe37a" />
      <stop offset="1" stopColor="#ffb52e" />
    </radialGradient>
    <radialGradient id="pCopper" cx=".36" cy=".28" r=".85">
      <stop offset="0" stopColor="#ffcf96" />
      <stop offset=".45" stopColor="#c8712c" />
      <stop offset="1" stopColor="#4d2008" />
    </radialGradient>
  </defs>
);

/* ---- a charge: one small member of the crowd ---- */
export type Feel = 'go' | 'wait' | 'shock' | 'sleep' | 'joy' | 'tired';
export const Charge: React.FC<{t: number; x: number; y: number; r?: number; feel?: Feel; seed?: number; o?: number; look?: number; cap?: boolean; kit?: boolean; beard?: number}> = ({
  t, x, y, r = 24, feel = 'wait', seed = 0, o = 1, look = 0.5, cap, kit, beard = 0,
}) => {
  if (o <= 0 || r <= 0) return null;
  const shut = feel === 'sleep' ? 1 : blink(t, rnd(seed) * 2),
    e = feel === 'shock' ? 1.35 : 1,
    k = kit && !cap ? Math.floor(rnd(seed * 5.13 + 2) * 7) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 24})`} opacity={o}>
      <circle r={23} fill="url(#pBead)" stroke={INKY} strokeWidth={2.4} />
      <ellipse cx={-8} cy={-13} rx={7} ry={3.6} fill="#fff" opacity=".8" transform="rotate(-24 -8 -13)" />
      {[-7.5, 7.5].map((d) =>
        shut > 0.6 || feel === 'joy' ? (
          <path key={d} d={`M${d - 4} ${feel === 'joy' ? 0 : -2}q4 ${feel === 'joy' ? -6 : 4} 8 0`} stroke={INKY} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-2} rx={5.4 * e} ry={6.4 * e} fill="#fff" stroke={INKY} strokeWidth={1.2} />
            <circle cx={d + look * 2} cy={-1.4} r={3.1} fill={INKY} />
          </g>
        ),
      )}
      {feel === 'shock' ? (
        <ellipse cy={11} rx={3} ry={4} fill={INKY} />
      ) : feel === 'joy' ? (
        <path d="M-7 6Q0 17 7 6Z" fill="#7c2f1a" stroke={INKY} strokeWidth={1.4} strokeLinejoin="round" />
      ) : (
        <path d={feel === 'go' ? 'M-6 7Q0 13 6 7' : feel === 'tired' ? 'M-6 11Q0 5 6 11' : 'M-4 9.5H4'} stroke={INKY} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      )}
      {beard > 0 && (
        <path d={`M-15 5Q-17 ${16 + beard * 18} 0 ${18 + beard * 34}Q17 ${16 + beard * 18} 15 5Q8 13 0 13Q-8 13 -15 5Z`} fill="#fff" stroke="#8d98a5" strokeWidth={1.6} opacity={cl(beard * 4)} />
      )}
      {k === 1 && (
        <g fill="none" stroke="#2a6f86" strokeWidth={4}>
          <path d="M-23 -2A23 24 0 0 1 23 -2" />
          <rect x={-27} y={-6} width={8} height={14} rx={4} fill="#3fb0c4" stroke="#17424f" strokeWidth={1.6} />
          <rect x={19} y={-6} width={8} height={14} rx={4} fill="#3fb0c4" stroke="#17424f" strokeWidth={1.6} />
        </g>
      )}
      {k === 2 && (
        <g fill="none" stroke="#b03a48" strokeWidth={2.2}>
          <circle cx={-8} cy={-2} r={8.4} />
          <circle cx={8} cy={-2} r={8.4} />
        </g>
      )}
      {k === 3 && <path d="M2 -21L-10 -30V-14ZM2 -21L14 -30V-14Z" fill="#f2668b" stroke={INKY} strokeWidth={1.6} strokeLinejoin="round" />}
      {k === 4 && <path d="M-19 -11Q-16 -33 0 -33Q16 -33 19 -11Q0 -18 -19 -11Z" fill="#2f9aa0" stroke={INKY} strokeWidth={1.8} />}
      {k === 5 && <path d="M0 5Q-5 1 -13 6Q-6 10 0 7Q6 10 13 6Q5 1 0 5Z" fill="#5a2e14" />}
      {cap && (
        <g transform="translate(0 -20) rotate(-6)" stroke={INKY} strokeWidth={2} strokeLinejoin="round">
          <path d="M-17 3Q-15 -15 1 -15Q16 -15 17 3Z" fill="url(#pCoral)" />
          <rect x={8} y={-1} width={22} height={6} rx={3} fill="#c93d33" />
        </g>
      )}
    </g>
  );
};
/** a charge with arms and legs, standing on y. go = how briskly it walks (0 stands still) */
export const Walker: React.FC<{t: number; x: number; y: number; r?: number; feel?: Feel; seed?: number; go?: number; pace?: number; cap?: boolean; look?: number; up?: number; arms?: number; beard?: number}> = ({
  t, x, y, r = 44, feel = 'wait', seed = 0, go = 0, pace = 2.2, cap, look, up = 0, arms = 0, beard,
}) => {
  if (r <= 1) return null;
  const ph = (t * pace + rnd(seed * 3.3)) * Math.PI * 2,
    still = 1 - go,
    bob = Math.abs(Math.sin(ph)) * 5 * go + Math.abs(sn(t, 1.9, rnd(seed))) * 1.6 * still + up,
    leg = (d: number) => {
      const q = ph + (d > 0 ? Math.PI : 0);
      return [d * 8 + Math.sin(q) * 11 * go, -Math.max(0, Math.cos(q)) * 8 * go - up * 0.9] as const;
    },
    hand = (d: number) => {
      const lift = Math.max(arms, feel === 'joy' ? 1 : 0);
      return [d * mix(29, 30, lift) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 7 * go, mix(-30, -72, lift) - bob + (lift ? sn(t, 0.5, rnd(seed) + d) * 4 : 0)] as const;
    };
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 24})`}>
      <ellipse cy={1} rx={22 - up * 0.2} ry={4.5} fill="#2a0f02" opacity={0.35} />
      {[-1, 1].map((d) => {
        const [fx, fy] = leg(d),
          [hx, hy] = hand(d);
        return (
          <g key={d}>
            <path d={`M${d * 8} ${-22 - bob}Q${(d * 8 + fx) / 2 + 4 * go} ${-12 + fy / 2} ${fx} ${fy - 4}`} stroke={INKY} strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d={`M${fx - 5} ${fy - 1}Q${fx - 5} ${fy - 8} ${fx + 2} ${fy - 8}Q${fx + 11} ${fy - 6} ${fx + 11} ${fy - 1}Z`} fill={cap ? '#ef5b4c' : ['#2f9aa0', '#f2668b', '#5b6fd6', '#ffffff'][Math.floor(rnd(seed * 9.7) * 4)]} stroke={INKY} strokeWidth={1.8} strokeLinejoin="round" />
            <path d={`M${d * 20} ${-40 - bob}Q${d * 30} ${(-40 - bob + hy) / 2} ${hx} ${hy}`} stroke={INKY} strokeWidth={4.4} fill="none" strokeLinecap="round" />
            <circle cx={hx} cy={hy} r={5} fill="#fff" stroke={INKY} strokeWidth={1.8} />
          </g>
        );
      })}
      <Charge t={t} x={0} y={-40 - bob} r={24} feel={feel} seed={seed} look={look} cap={cap} kit beard={beard} />
      {feel === 'sleep' &&
        [0, 1].map((i) => {
          const q = (t * 0.5 + rnd(seed) + i * 0.5) % 1;
          return (
            <Txt key={i} x={16 + q * 16} y={-66 - q * 30} s={9 + q * 8} o={Math.sin(q * Math.PI) * 0.9}>
              z
            </Txt>
          );
        })}
      {feel === 'tired' && <path d={`M22 ${-60 + ((t * 18) % 14)}q5 7 0 9q-5 -2 0 -9`} fill="#8fdcf5" />}
    </g>
  );
};
/** the crowd on the floor of the wire: three rows deep. x = how far they have all moved */
export const Crowd: React.FC<{t: number; x: number; feel?: Feel; go?: number; pace?: number; show?: (sx: number, row: number) => number; hop?: (sx: number, row: number) => number; mood?: (sx: number, seed: number) => Feel; look?: (sx: number) => number; hero?: number; rows?: number[]; clear?: [number, number]}> = ({
  t, x, feel = 'wait', go = 0, pace, show, hop, mood, look, rows = [0, 1, 2], clear,
}) => (
  <g>
    {rows.map((w) => {
      const gap = [104, 128, 164][w],
        r = [31, 39, 51][w],
        y = [886, 930, 1000][w],
        off = x * [0.8, 0.9, 1][w] + [30, 80, 0][w],
        i0 = Math.floor((-140 - off) / gap);
      return (
        <g key={w}>
          {[...Array(Math.ceil(2200 / gap) + 1)].map((_, k) => {
            const i = i0 + k,
              sx = i * gap + off,
              seed = i * 1.7 + w * 31;
            if (clear && w === 2 && sx > clear[0] && sx < clear[1]) return null;
            const s = show ? show(sx, w) : 1;
            return <Walker key={i} t={t} x={sx} y={y} r={r * s} feel={mood ? mood(sx, seed) : feel} seed={seed} go={go} pace={pace} up={hop ? hop(sx, w) : 0} look={look ? look(sx) : 0.6} />;
          })}
          {w < 2 && <rect x={-20} y={y - 190} width={1960} height={196} fill="#7a3a0c" opacity={0.13 - w * 0.05} />}
        </g>
      );
    })}
  </g>
);

/* ---- the snail, who is always a little faster than the electricity ---- */
export const Snail: React.FC<{t: number; x: number; y: number; s?: number; go?: number; mood?: 'proud' | 'wow' | 'nap'; goggles?: boolean; flip?: boolean}> = ({t, x, y, s = 1, go = 1, mood = 'proud', goggles, flip}) => {
  const st = 1 + sn(t, 0.7) * 0.08 * go,
    e = mood === 'wow' ? 1.3 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke="#173c33" strokeWidth={4} strokeLinejoin="round">
      <ellipse cy={2} rx={104} ry={9} fill="#1a0a02" opacity=".3" stroke="none" />
      <g transform={`scale(${st} ${2 - st})`}>
        <path d="M-108 0Q-92 -20 -50 -22H34Q48 -24 52 -58Q56 -86 82 -84Q108 -80 104 -50Q100 -12 66 0Z" fill="url(#pSnail)" />
        {[66, 94].map((q, i) => (
          <g key={q} transform={`translate(${q} -80) rotate(${(i ? 14 : -8) + sn(t, 1.7, i * 0.3) * 6})`}>
            <rect x={-4} y={-38} width={8} height={42} rx={4} fill="#8fd0b0" strokeWidth={3} />
            <circle cy={-42} r={14 * e} fill="#fff" strokeWidth={3.4} />
            {mood === 'nap' ? (
              <path d="M-9 -42q9 7 18 0" strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : (
              <circle cx={4} cy={-41} r={6.5} fill="#1d3a33" stroke="none" />
            )}
            {goggles && <circle cy={-42} r={18} fill="#7fe3ff" fillOpacity=".28" stroke="#e0a030" strokeWidth={6} />}
          </g>
        ))}
        {mood === 'wow' ? <ellipse cx={92} cy={-46} rx={5} ry={7} fill="#1d3a33" stroke="none" /> : <path d="M80 -48Q92 -36 101 -50" strokeWidth={4.5} fill="none" strokeLinecap="round" />}
        <ellipse cx={74} cy={-50} rx={8} ry={5} fill="#ff8f7a" opacity=".6" stroke="none" />
      </g>
      <g transform={`translate(-22 -62) rotate(${sn(t, 0.7, 0.2) * 5 * go})`}>
        <circle r={58} fill="url(#pShell)" />
        <path d="M34 6A34 34 0 1 1 4 -30A25 25 0 1 1 -18 2A15 15 0 0 1 8 8" stroke="#ffd9a8" strokeWidth={9} fill="none" strokeLinecap="round" />
        <ellipse cx={-22} cy={-34} rx={16} ry={8} fill="#fff" opacity=".45" stroke="none" transform="rotate(-36 -22 -34)" />
      </g>
      {goggles &&
        [0, 1, 2].map((i) => <path key={i} d={`M${-130 - ((t * 200 + i * 40) % 90)} ${-26 - i * 34}h${-46 - i * 14}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.65} />)}
    </g>
  );
};

/* ---- the lamp ---- */
export const Lamp: React.FC<{t: number; x: number; y: number; r?: number; on: number; mood?: Mood; lx?: number; ly?: number; base?: boolean}> = ({t, x, y, r = 92, on, mood = 'calm', lx = 0, ly = 0, base = true}) => {
  const hot = on > 0.02,
    hop = mood === 'laugh' ? Math.abs(sn(t, 0.8)) * r * 0.05 : 0;
  return (
    <g>
      <Glow x={x} y={y - r * 1.75} r={r * 5} c="#ffd76a" o={on * (0.85 + 0.08 * sn(t, 0.6))} />
      <g transform={`translate(${x} ${y - hop}) rotate(${sn(t, 2.3) * (mood === 'laugh' ? 3 : 1)})`} strokeLinejoin="round">
        {on > 0.05 &&
          [...Array(11)].map((_, i) => (
            <rect
              key={i}
              x={-r * 0.05}
              y={-r * (1.72 + 0.1 * sn(t, 0.8, i / 5))}
              width={r * 0.1}
              height={r * (0.26 + 0.12 * (i % 2)) * on}
              rx={r * 0.05}
              fill="#fff0a8"
              transform={`translate(0 ${-r * 1.75}) rotate(${-125 + i * 25})`}
            />
          ))}
        <path
          d={`M${-r * 0.4} ${-r * 0.62}Q${-r * 0.42} ${-r * 0.95} ${-r * 0.74} ${-r * 1.2}A${r} ${r} 0 1 1 ${r * 0.74} ${-r * 1.2}Q${r * 0.42} ${-r * 0.95} ${r * 0.4} ${-r * 0.62}Z`}
          fill={hot ? 'url(#pGlassOn)' : 'url(#pGlassOff)'}
          stroke={hot ? '#b86a10' : '#1d3f4f'}
          strokeWidth={r * 0.05}
        />
        <path
          d={`M${-r * 0.2} ${-r * 0.62}L${-r * 0.3} ${-r * 2.2}l${r * 0.1} ${-r * 0.2}l${r * 0.1} ${r * 0.2}l${r * 0.1} ${-r * 0.2}l${r * 0.1} ${r * 0.2}l${r * 0.1} ${-r * 0.2}l${r * 0.1} ${r * 0.2}L${r * 0.2} ${-r * 0.62}`}
          fill="none"
          stroke={mixc('#476a78', '#ff7a10', on)}
          strokeWidth={r * (0.05 + 0.03 * on)}
          opacity={0.9}
        />
        <ellipse cx={-r * 0.56} cy={-r * 2.05} rx={r * 0.13} ry={r * 0.32} fill="#fff" opacity=".75" transform={`rotate(24 ${-r * 0.56} ${-r * 2.05})`} />
        <path d={`M${r * 0.72} ${-r * 1.5}A${r * 0.86} ${r * 0.86} 0 0 1 ${r * 0.4} ${-r * 1.0}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" opacity=".45" />
        <g transform={`translate(0 ${-r * 1.62})`}>
          <Face t={t} r={r * 1.1} mood={mood} lx={lx} ly={ly} skin={hot ? '#ffe37a' : '#a9cfd6'} ink="#1f3640" seed={3} gap={0.32} />
        </g>
        {base && (
          <g stroke={COLD} strokeWidth={r * 0.04}>
            <rect x={-r * 0.44} y={-r * 0.64} width={r * 0.88} height={r * 0.5} rx={r * 0.08} fill="url(#pSteel)" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${-r * 0.48} ${-r * (0.5 - i * 0.15)}Q0 ${-r * (0.42 - i * 0.15)} ${r * 0.48} ${-r * (0.56 - i * 0.15)}`} fill="none" strokeWidth={r * 0.06} />
            ))}
            <path d={`M${-r * 0.66} ${r * 0.28}L${-r * 0.52} ${-r * 0.16}H${r * 0.52}L${r * 0.66} ${r * 0.28}Z`} fill="url(#pBrass)" />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---- the cell: + is on its left (flip puts it on the right). pump = how hard its gloves push, beat = position in the push ---- */
export const Cell: React.FC<{t: number; x: number; y: number; w?: number; mood?: Mood; push?: number; lx?: number; flip?: boolean; pump?: number; beat?: number}> = ({
  t, x, y, w = 330, mood = 'calm', push = 0, lx = 0, flip, pump = 0, beat = 0,
}) => {
  const h = w * 0.42,
    j = push * Math.sin(t * 38) * 1.8,
    q = Math.sin(beat * Math.PI * 2) * 0.5 + 0.5,
    reach = w * (0.1 + 0.2 * q);
  const glove = (d: number) => (
    <g opacity={cl(pump * 3)}>
      <path d={`M${d * w * 0.4} ${-h * 0.5}Q${d * w * 0.58} ${-h * 0.95} ${d * (w * 0.5 + reach)} ${-h * 0.62}`} stroke={COLD} strokeWidth={w * 0.055} fill="none" strokeLinecap="round" />
      <path d={`M${d * w * 0.4} ${-h * 0.5}Q${d * w * 0.58} ${-h * 0.95} ${d * (w * 0.5 + reach)} ${-h * 0.62}`} stroke="#5c87a0" strokeWidth={w * 0.032} fill="none" strokeLinecap="round" />
      <g transform={`translate(${d * (w * 0.5 + reach)} ${-h * 0.5}) scale(${d} 1) rotate(${16 - q * 12})`} fill="#fff" stroke={COLD} strokeWidth={w * 0.012}>
        {[-1, 0, 1].map((i) => (
          <rect key={i} x={w * 0.012} y={i * w * 0.043 - w * 0.024} width={w * (i ? 0.066 : 0.076)} height={w * 0.048} rx={w * 0.024} />
        ))}
        <rect x={-w * 0.058} y={-w * 0.068} width={w * 0.1} height={w * 0.136} rx={w * 0.05} />
        <rect x={-w * 0.02} y={-w * 0.108} width={w * 0.044} height={w * 0.08} rx={w * 0.022} transform="rotate(20)" />
        <rect x={-w * 0.078} y={-w * 0.05} width={w * 0.03} height={w * 0.1} rx={w * 0.014} fill="#ef6a55" />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x + j} ${y}) scale(${(flip ? -1 : 1) * (1 + push * 0.04 * Math.sin(beat * Math.PI * 2))} ${1 - push * 0.04 * Math.sin(beat * Math.PI * 2)})`} strokeLinejoin="round">
      <rect x={-w / 2 - w * 0.07} y={-h * 0.22} width={w * 0.1} height={h * 0.44} rx={w * 0.02} fill="url(#pSteel)" stroke={COLD} strokeWidth={w * 0.012} />
      <rect x={w / 2 - w * 0.035} y={-h * 0.38} width={w * 0.06} height={h * 0.76} rx={w * 0.015} fill="url(#pSteel)" stroke={COLD} strokeWidth={w * 0.012} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.16} fill="url(#pBlue)" stroke={COLD} strokeWidth={w * 0.014} />
      <path d={`M${-w / 2 + h * 0.16} ${-h / 2}H${-w * 0.2}V${h / 2}H${-w / 2 + h * 0.16}A${h * 0.16} ${h * 0.16} 0 0 1 ${-w / 2} ${h * 0.34}V${-h * 0.34}A${h * 0.16} ${h * 0.16} 0 0 1 ${-w / 2 + h * 0.16} ${-h / 2}Z`} fill="url(#pCoral)" stroke={COLD} strokeWidth={w * 0.012} />
      <rect x={-w * 0.215} y={-h / 2} width={w * 0.03} height={h} fill="url(#pBrass)" stroke={COLD} strokeWidth={w * 0.006} />
      <rect x={-w / 2 + w * 0.04} y={-h * 0.41} width={w * 0.92} height={h * 0.1} rx={h * 0.05} fill="#fff" opacity=".35" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={w * (-0.13 + i * 0.05)} y={h * 0.3} width={w * 0.036} height={h * 0.1} rx={2} fill={push > 0.1 && (t * 6) % 4 > i ? '#7dffb0' : '#1d4a5e'} />
      ))}
      <Txt x={-w * 0.355} y={h * 0.2} s={h * 0.6}>
        +
      </Txt>
      <Txt x={w * 0.4} y={h * 0.16} s={h * 0.6}>
        –
      </Txt>
      <g transform={`translate(${w * 0.09} ${-h * 0.02})`}>
        <Face t={t} r={h * 0.52} mood={mood} lx={lx} skin="#24587a" ink="#ffffff" seed={5} gap={0.4} />
      </g>
      {glove(-1)}
      {glove(1)}
    </g>
  );
};

/* ---- a circuit: a rounded loop of clear wire, full of charges, moving clockwise (from + round to –) ---- */
export type Box = {x: number; y: number; w: number; h: number; r: number};
export const perim = (b: Box) => 2 * (b.w + b.h - 4 * b.r) + 2 * Math.PI * b.r;
/** u = pixels along the loop, clockwise from the start of the top side */
export const loopPt = (b: Box, u0: number): [number, number, number] => {
  const {x, y, w, h, r} = b,
    a = w - 2 * r,
    c = h - 2 * r,
    q = (Math.PI * r) / 2,
    p = perim(b);
  let u = ((u0 % p) + p) % p;
  const arc = (cx: number, cy: number, from: number, k: number): [number, number, number] => {
    const g = from + (k / q) * (Math.PI / 2);
    return [cx + Math.cos(g) * r, cy + Math.sin(g) * r, (g * 180) / Math.PI + 90];
  };
  if (u < a) return [x + r + u, y, 0];
  if ((u -= a) < q) return arc(x + w - r, y + r, -Math.PI / 2, u);
  if ((u -= q) < c) return [x + w, y + r + u, 90];
  if ((u -= c) < q) return arc(x + w - r, y + h - r, 0, u);
  if ((u -= q) < a) return [x + w - r - u, y + h, 180];
  if ((u -= a) < q) return arc(x + r, y + h - r, Math.PI / 2, u);
  if ((u -= q) < c) return [x, y + h - r - u, 270];
  return arc(x + r, y + r, Math.PI, u - c);
};
export type Gap = {u: number; w: number; closed: number; lever?: boolean};
export const Lever: React.FC<{w: number; r: number; closed: number}> = ({w, r, closed}) => (
  <g transform={`translate(${-w / 2} 0) rotate(${-46 * (1 - closed)})`} strokeLinejoin="round">
    <rect y={-r - 9} width={w} height={2 * r + 18} rx={12} fill="url(#pBrass)" stroke={INKY} strokeWidth={4} />
    <rect x={9} y={-r - 1} width={w - 18} height={2 * r + 2} rx={8} fill="#123c4e" />
    {[0.25, 0.5, 0.75].map((q) => (
      <path key={q} d={`M${w * q} ${-r - 8}V${r + 8}`} stroke={INKY} strokeWidth={3} opacity=".35" />
    ))}
    <circle r={15} fill="url(#pBrass)" stroke={INKY} strokeWidth={4} />
    <circle r={5} fill={INKY} />
  </g>
);
export const Circuit: React.FC<{t: number; box: Box; n?: number; shift: number; feel: Feel; gap?: Gap | null; r?: number; doze?: number; live?: number}> = ({t, box, n = 40, shift, feel, gap: g, r = 28, doze = 0, live = 0}) => {
  const p = perim(box),
    d = `M${box.x + box.r} ${box.y}h${box.w - 2 * box.r}a${box.r} ${box.r} 0 0 1 ${box.r} ${box.r}v${box.h - 2 * box.r}a${box.r} ${box.r} 0 0 1 ${-box.r} ${box.r}h${-(box.w - 2 * box.r)}a${box.r} ${box.r} 0 0 1 ${-box.r} ${-box.r}v${-(box.h - 2 * box.r)}a${box.r} ${box.r} 0 0 1 ${box.r} ${-box.r}Z`;
  const dash = g ? {strokeDasharray: `${p - g.w} ${g.w}`, strokeDashoffset: -(g.u + g.w / 2)} : {};
  const G = g ? loopPt(box, g.u) : null;
  return (
    <g fill="none">
      {live > 0 && <path d={d} stroke="#ffc94a" strokeWidth={r * 2 + 74} opacity={0.2 * live * (0.8 + 0.2 * sn(t, 0.7))} {...dash} />}
      <path d={d} stroke="#071620" strokeWidth={r * 2 + 30} {...dash} />
      <path d={d} stroke="#c9f1f7" strokeWidth={r * 2 + 21} {...dash} />
      <path d={d} stroke="#0e3a4c" strokeWidth={r * 2 + 9} {...dash} />
      <path d={d} stroke="#3f93a8" strokeWidth={r * 0.7} opacity={0.35} {...dash} />
      {g && G && (
        <g transform={`translate(${G[0]} ${G[1]}) rotate(${G[2]})`}>
          {[-1, 1].map((k) => (
            <rect key={k} x={k * (g.w / 2) - 15} y={-r - 20} width={30} height={2 * r + 40} rx={9} fill="url(#pBrass)" stroke={INKY} strokeWidth={4} />
          ))}
          {g.lever && <Lever w={g.w} r={r} closed={g.closed} />}
        </g>
      )}
      {[...Array(n)].map((_, i) => {
        const u = ((((i * p) / n + shift) % p) + p) % p,
          [x, y] = loopPt(box, u),
          dist = g ? Math.abs(((u - g.u + p * 1.5) % p) - p / 2) : 1e9;
        if (g && dist < g.w / 2 + r * 0.8 && g.closed <= 0.85) return null;
        const f: Feel = feel === 'wait' && rnd(i * 3.7) < doze ? 'sleep' : feel;
        const q = (t * 0.45 + rnd(i)) % 1;
        return (
          <g key={i}>
            <Charge t={t} x={x} y={y + (feel === 'joy' ? -Math.abs(sn(t, 0.6, i * 0.13)) * 5 : feel === 'wait' ? sn(t, 2.2, rnd(i)) * 1.5 : 0)} r={r} feel={f} seed={i} look={g && dist < 260 ? 1 : 0.6} kit />
            {f === 'sleep' && i % 2 === 0 && (
              <Txt x={x + 18 + q * 18} y={y - 34 - q * 34} s={16 + q * 14} o={Math.sin(q * Math.PI)}>
                z
              </Txt>
            )}
          </g>
        );
      })}
      {/* shine on the glass, running with the current */}
      <path d={d} stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeDasharray="150 420" strokeDashoffset={-shift * 1.6 - t * 12} opacity={g && g.closed < 0.85 ? 0 : 0.4} transform="translate(-5 -20)" />
    </g>
  );
};
/** how long something has been on, given [from, to] pairs: the distance the crowd has moved stays exact */
export const onFor = (t: number, spans: [number, number][]) => spans.reduce((a, [s, e]) => a + cl(t - s, 0, e - s), 0);

/* ---- the sets ---- */
export const Fg: React.FC<{x: number; d?: number; seed?: number}> = ({x, d = 1.9, seed = 0}) => (
  <g opacity=".95">
    {[...Array(4)].map((_, i) => {
      const W = 3600,
        X = ((((i * 900 + rnd(i + seed) * 400 + x * d) % W) + W) % W) - 800;
      return <circle key={i} cx={X} cy={i % 2 ? 1180 : -120} r={i % 2 ? 150 : 210} fill="url(#pCopper)" opacity=".9" />;
    })}
  </g>
);
export const Cavern: React.FC<{t: number; x: number; v: View; children?: any; dark?: number}> = ({t, x, v, children, dark = 0}) => (
  <g>
    <Roll id="cavern" x={x} v={v} d={0.55} />
    <rect width={1920} height={1080} fill="#2a0f02" opacity={0.16 + dark} />
    <g style={{mixBlendMode: 'screen'}}>
      {[0, 1, 2].map((i) => (
        <polygon key={i} points={`${400 + i * 560 + sn(t, 7, i * 0.3) * 60},-20 ${520 + i * 560 + sn(t, 7, i * 0.3) * 60},-20 ${760 + i * 520},1000 ${360 + i * 520},1000`} fill="#ffcf80" opacity={0.09 + 0.04 * sn(t, 3.1, i * 0.4)} />
      ))}
    </g>
    {children}
    <Motes t={t} n={46} c="#ffe6a0" r={4.4} vx={-x * 0 + 18} />
  </g>
);
export const Harbour: React.FC<{t: number; v: View; on: number; lx?: number; ly?: number}> = ({t, v, on, lx = 960, ly = 250}) => {
  const [X, Y] = proj(v, lx, ly);
  return (
    <g>
      <Place id="harbour" v={v} d={0.35} />
      <Layer v={v} d={0.3}>
        <Clouds t={t} y={170} n={4} v={26} o={0.2} />
        {[...Array(16)].map((_, i) => (
          <Spark key={i} x={rnd(i * 3) * 1900} y={rnd(i * 5) * 240} r={5 + 9 * Math.abs(sn(t, 2 + rnd(i) * 2, rnd(i * 2)))} c="#d8ecff" />
        ))}
        {(() => {
          const q = ((t + 2) % 6.5) / 0.9;
          return q < 1 ? <path d={`M${1300 - q * 700} ${60 + q * 170}l120 -29`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} /> : null;
        })()}
      </Layer>
      <Lit id="harbour" v={v} d={0.35} x={X} y={Y} r={1700} on={on} />
      <Layer v={v} d={0.35}>
        <Shimmer t={t} y0={800} y1={1080} n={70} o={0.3 + 0.35 * on} c={on > 0.5 ? '#ffe3a0' : '#8cc6de'} />
        {[0, 1].map((i) => {
          const bx = (((i * 1100 + t * (i ? -16 : 22)) % 2300) + 2300) % 2300;
          return (
            <g key={i} transform={`translate(${bx - 180} ${850 + i * 60 + sn(t, 2.6, i * 0.4) * 5}) rotate(${sn(t, 3.2, i * 0.3) * 3}) scale(${i ? -1.1 : 0.85} ${i ? 1.1 : 0.85})`} stroke={COLD} strokeWidth={4} strokeLinejoin="round">
              <path d="M-70 -18H74L52 16H-52Z" fill={mixc('#5a3a2a', '#c4713a', on)} />
              <path d="M0 -20V-150L62 -36Z" fill={mixc('#8aa4b5', '#fff0cc', on)} />
              <path d="M-6 -20V-124L-50 -36Z" fill={mixc('#b0504a', '#ff8a70', on)} />
              <circle cx={60} cy={-30} r={8} fill="#ffd76a" stroke="none" />
            </g>
          );
        })}
        {on > 0.1 &&
          [...Array(6)].map((_, i) => {
            const bx = ((t * (90 + i * 9) + i * 260) % 2400) - 200,
              f = Math.sin(t * 9 + i) * 16;
            return <path key={i} d={`M${bx - 26} ${250 + i * 34 + f * 0.4 - f}Q${bx - 10} ${238 + i * 34} ${bx} ${250 + i * 34}Q${bx + 10} ${238 + i * 34} ${bx + 26} ${250 + i * 34 - f}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={on * 0.9} />;
          })}
      </Layer>
      <rect width={1920} height={1080} fill="#04101f" opacity={0.22 * (1 - on)} />
    </g>
  );
};
/** posts that hold the glass wire over the water */
export const Posts: React.FC<{box: Box}> = ({box}) => (
  <g stroke={COLD} strokeWidth={5} strokeLinejoin="round">
    {[0.12, 0.88].map((q) => {
      const x = box.x + box.w * q;
      return (
        <g key={q}>
          <rect x={x - 16} y={box.y + box.h} width={32} height={400} fill="#5b3a24" />
          <rect x={x - 5} y={box.y + box.h} width={7} height={400} fill="#8a5a38" stroke="none" />
          <path d={`M${x - 46} ${box.y + box.h + 34}H${x + 46}L${x + 16} ${box.y + box.h + 74}H${x - 16}Z`} fill="#7a4e30" />
        </g>
      );
    })}
  </g>
);

/* ---- the bicycle: everything turns from one number, how far the chain has moved ---- */
const RW: P = [540, 700],
  CR: P = [1070, 700],
  FW: P = [1800, 700],
  R1 = 66,
  R2 = 130;
export const WHEEL = 335;
const D = CR[0] - RW[0],
  AL = Math.asin((R2 - R1) / D),
  SEG = D * Math.cos(AL);
export const CHAIN = 2 * SEG + R2 * (Math.PI + 2 * AL) + R1 * (Math.PI - 2 * AL);
/** a point on the chain: the top run moves forward, to the right */
export const chainPt = (u0: number): [number, number, number] => {
  let u = ((u0 % CHAIN) + CHAIN) % CHAIN;
  const up = -Math.PI / 2 - AL,
    lo = Math.PI / 2 + AL;
  const on = (c: P, r: number, g: number): P => [c[0] + Math.cos(g) * r, c[1] + Math.sin(g) * r];
  const line = (a: P, b: P, k: number): [number, number, number] => [mix(a[0], b[0], k), mix(a[1], b[1], k), (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI];
  if (u < SEG) return line(on(RW, R1, up), on(CR, R2, up), u / SEG);
  if ((u -= SEG) < R2 * (Math.PI + 2 * AL)) {
    const g = up + u / R2;
    return [...on(CR, R2, g), (g * 180) / Math.PI + 90] as [number, number, number];
  }
  if ((u -= R2 * (Math.PI + 2 * AL)) < SEG) return line(on(CR, R2, lo), on(RW, R1, lo), u / SEG);
  const g = lo + (u - SEG) / R1;
  return [...on(RW, R1, g), (g * 180) / Math.PI + 90] as [number, number, number];
};
const N = 44;
/** the road the wheel has rolled over, for a chain that moved s */
export const rolled = (s: number) => (s / R1) * WHEEL;
export const Rider: React.FC<{t: number; s: number; hero?: number; light?: number; face?: Feel | null; cut?: number; cutU?: number; near?: number; mood: Mood; lx?: number; ly?: number; ride?: number; glow?: number}> = ({
  t, s, hero = -1, light = 0, face = null, cut = 0, cutU = 0, near = 0, mood, lx = 0.7, ly = 0, ride = 1, glow = -1,
}) => {
  const wheel = ((s / R1) * 180) / Math.PI,
    crank = s / R2 + 0.5,
    bob = Math.sin(crank * 2) * 7;
  const ped: P = [CR[0] + Math.cos(crank) * 150, CR[1] + Math.sin(crank) * 150],
    pe2: P = [CR[0] - Math.cos(crank) * 150, CR[1] - Math.sin(crank) * 150];
  const OUT = '#0d1428';
  const leg = (foot: P, c: string, c2: string, shoe: string) => {
    const hip: P = [810, -76 + bob],
      ank: P = [foot[0] - 34, foot[1] - 62],
      a = 440,
      b = 440;
    const dx = ank[0] - hip[0],
      dy = ank[1] - hip[1],
      d = Math.min(Math.hypot(dx, dy), a + b - 2);
    const g = Math.atan2(dy, dx) - Math.acos((d * d + a * a - b * b) / (2 * d * a));
    const kn: P = [hip[0] + Math.cos(g) * a, hip[1] + Math.sin(g) * a],
      path = `M${hip}Q${kn[0]} ${kn[1]} ${kn[0]} ${kn[1]}L${ank}`;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d={path} fill="none" stroke={OUT} strokeWidth={116} />
        <path d={path} fill="none" stroke={c} strokeWidth={104} />
        <path d={path} fill="none" stroke={c2} strokeWidth={26} transform="translate(-24 0)" opacity=".6" />
        <g transform={`translate(${foot[0]} ${foot[1]})`} stroke={OUT} strokeWidth={6}>
          <path d="M-84 -14V-62Q-40 -88 0 -60Q30 -38 76 -34Q94 -26 92 -10Z" fill={shoe} />
          <path d="M-20 -52L4 -62M0 -42L24 -50" fill="none" />
          <rect x={-88} y={-18} width={184} height={20} rx={10} fill="#d5dde2" />
        </g>
      </g>
    );
  };
  const tube = (a: P, b: P, w: number, c = '#e8553f', hi = '#ff9a80') => (
    <g strokeLinecap="round">
      <path d={`M${a}L${b}`} stroke={OUT} strokeWidth={w + 12} />
      <path d={`M${a}L${b}`} stroke={c} strokeWidth={w} />
      <path d={`M${a}L${b}`} stroke={hi} strokeWidth={w * 0.24} transform={`translate(${-w * 0.16} ${-w * 0.2})`} />
    </g>
  );
  const Wheel = (c: P, a: number) => (
    <g transform={`translate(${c[0]} ${c[1]})`}>
      <circle r={308} fill="#fff" opacity=".05" />
      <g transform={`rotate(${a})`}>
        {[...Array(18)].map((_, i) => (
          <path key={i} d={`M0 ${i % 2 ? 16 : -16}L294 0`} stroke="#dfe8ec" strokeWidth={5} transform={`rotate(${i * 20})`} />
        ))}
        <rect x={196} y={-20} width={70} height={40} rx={12} fill="#ff9a2e" stroke={OUT} strokeWidth={5} />
        <rect x={-266} y={-20} width={70} height={40} rx={12} fill="#ff9a2e" stroke={OUT} strokeWidth={5} />
      </g>
      <circle r={318} fill="none" stroke={OUT} strokeWidth={42} />
      <circle r={318} fill="none" stroke="#33414d" strokeWidth={26} />
      <circle r={292} fill="none" stroke="#c9d5db" strokeWidth={12} />
      <circle r={28} fill="url(#pSteel)" stroke={OUT} strokeWidth={5} />
    </g>
  );
  const K = 0.72,
    fist: P = [810 + (690 - 290) * K, -76 + (1040 - 1075) * K];
  return (
    <g>
      <ellipse cx={1160} cy={1042} rx={1060} ry={26} fill="#3a2a30" opacity=".35" />
      {leg(pe2, '#16213f', '#24335c', '#b9c6cd')}
      <path d={`M${CR}L${pe2}`} stroke={OUT} strokeWidth={34} strokeLinecap="round" />
      <path d={`M${CR}L${pe2}`} stroke="#6f818c" strokeWidth={22} strokeLinecap="round" />
      {Wheel(RW, wheel)}
      {Wheel(FW, wheel + 40)}
      {tube(RW, [830, 30], 22)}
      {tube(RW, CR, 24)}
      {tube(CR, [806, -30], 34)}
      {tube([850, 110], [1496, 60], 34)}
      {tube(CR, [1520, 120], 40)}
      {tube([1484, -20], FW, 32, '#c9d5db', '#ffffff')}
      <path d={`M1470 -40Q1420 -130 ${fist[0] + 40} ${fist[1] + 6}`} stroke={OUT} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d={`M1470 -40Q1420 -130 ${fist[0] + 40} ${fist[1] + 6}`} stroke="#c9d5db" strokeWidth={22} fill="none" strokeLinecap="round" />
      <g stroke={OUT} strokeWidth={6}>
        <path d="M1500 -20H1700L1672 130H1528Z" fill="#c98a4a" />
        <path d="M1506 14H1694M1512 50H1688M1520 90H1680M1560 -20L1572 130M1610 -20V130M1654 -20L1640 130" fill="none" strokeWidth={5} opacity=".5" />
        <circle cx={1556} cy={-44} r={34} fill="#ff8fa3" />
        <circle cx={1606} cy={-58} r={38} fill="#ffd23a" />
        <circle cx={1656} cy={-40} r={32} fill="#8fdcf5" />
        <path d="M700 -52Q800 -84 900 -44Q870 -14 800 -14Q720 -14 700 -52Z" fill="#7a4326" />
      </g>
      <g transform={`translate(${RW[0]} ${RW[1]}) rotate(${wheel})`}>
        <circle r={R1 - 12} fill="#5f717b" stroke={OUT} strokeWidth={5} />
        {[...Array(12)].map((_, i) => (
          <rect key={i} x={-6} y={-R1 + 2} width={12} height={18} rx={4} fill="#5f717b" transform={`rotate(${i * 30})`} />
        ))}
        <circle r={16} fill="#dfe6e8" />
      </g>
      <g transform={`translate(${CR[0]} ${CR[1]}) rotate(${(s / R2) * (180 / Math.PI)})`}>
        <circle r={R2 - 20} fill="none" stroke={OUT} strokeWidth={36} />
        <circle r={R2 - 20} fill="none" stroke="#8fa2ad" strokeWidth={24} />
        {[...Array(24)].map((_, i) => (
          <rect key={i} x={-6} y={-R2 + 2} width={12} height={18} rx={4} fill="#8fa2ad" transform={`rotate(${i * 15})`} />
        ))}
        {[0, 72, 144, 216, 288].map((g) => (
          <rect key={g} x={-12} y={-R2 + 24} width={24} height={R2 - 24} fill="#a9b9c2" stroke={OUT} strokeWidth={4} transform={`rotate(${g})`} />
        ))}
        <circle r={32} fill="url(#pSteel)" stroke={OUT} strokeWidth={5} />
      </g>
      {[...Array(N)].map((_, i) => {
        const u = ((((i * CHAIN) / N + s) % CHAIN) + CHAIN) % CHAIN,
          h = i === hero,
          off = ((u - cutU + CHAIN * 1.5) % CHAIN) - CHAIN / 2,
          dd = Math.abs(off),
          gl = glow < 0 ? 0 : cl(1 - Math.abs(((u - glow + CHAIN * 1.5) % CHAIN) - CHAIN / 2) / 260);
        let [x, y, a] = chainPt(u);
        const open = cut * cl(1 - dd / 150);
        y += open * open * 84;
        x += Math.sign(off) * -open * 30;
        const c = h ? '#ff5a45' : mixc(mixc(i % 2 ? '#53687a' : '#8499a8', GOLD, Math.max(light, gl)), '#ff5a45', near * cl(1 - dd / 120));
        const jump = face === 'joy' ? Math.abs(sn(t, 0.5, i * 0.21)) * 5 : 0;
        return (
          <g key={i} transform={`translate(${x} ${y - jump}) rotate(${a}) scale(${h ? 1.4 : 1})`}>
            <rect x={-25} y={-14} width={50} height={28} rx={14} fill={c} stroke={OUT} strokeWidth={4} />
            <rect x={-16} y={-10} width={32} height={5} rx={2.5} fill="#fff" opacity=".4" />
            {face || h ? (
              <g transform={`rotate(${-a})`}>
                {[-7, 7].map((d) =>
                  face === 'joy' ? (
                    <path key={d} d={`M${d - 4} 2q4 -7 8 0`} stroke={OUT} strokeWidth={3.4} fill="none" strokeLinecap="round" />
                  ) : (
                    <g key={d}>
                      <circle cx={d} cy={-1} r={face === 'shock' ? 7.5 : 6} fill="#fff" stroke={OUT} strokeWidth={1.6} />
                      <circle cx={d + 1.4} cy={-1} r={3} fill={OUT} />
                    </g>
                  ),
                )}
              </g>
            ) : (
              [-13, 13].map((d) => <circle key={d} cx={d} r={4.5} fill={OUT} />)
            )}
          </g>
        );
      })}
      <path d={`M${CR}L${ped}`} stroke={OUT} strokeWidth={38} strokeLinecap="round" />
      <path d={`M${CR}L${ped}`} stroke="#c2ced5" strokeWidth={26} strokeLinecap="round" />
      <circle cx={CR[0]} cy={CR[1]} r={20} fill="#5f717b" stroke={OUT} strokeWidth={5} />
      <rect x={ped[0] - 64} y={ped[1] - 4} width={128} height={26} rx={8} fill="#2b3f4a" stroke={OUT} strokeWidth={5} />
      {leg(ped, '#22315c', '#40558c', '#ffffff')}
      <RiderTop t={t} x={810} y={-76 + bob} k={K} mood={mood} lx={lx} ly={ly} a={Math.sin(crank * 2 + 0.8) * 1.4 * ride} />
    </g>
  );
};
const RiderTop: React.FC<{t: number; x: number; y: number; k: number; mood: Mood; lx: number; ly: number; a: number}> = ({t, x, y, k, mood, lx, ly, a}) => {
  // Kid stands a picture on its bottom middle; here the hip of the picture has to land on the hip of the legs
  const H = hOf('ride', 1005),
    gh = k * 2679;
  return (
    <g transform={`rotate(${a} ${x} ${y})`}>
      <Kid t={t} id="ride" x={x + (1005 / 2 - 290) * k} y={y + (H - 1075) * k} gh={gh} mood={mood} lx={lx} ly={ly} />
    </g>
  );
};
/** the street rolls past; x = road covered, in the bicycle's own pixels */
export const Street: React.FC<{t: number; v: View; x: number; wind: number; children: any}> = ({t, v, x, wind, children}) => {
  const near = cl((v.z - 0.6) / 0.3),
    bz = 1.02 + Math.max(0, v.z - 0.5) * 0.7,
    // the painted road stays under the wheels while the camera moves
    bv = {cx: 960, cy: 1000 - (1035 - v.cy) * v.z / bz, z: bz};
  return (
    <g>
      <Roll id="street" x={x * 0.5} v={bv} d={1} />
      {near > 0 && <Roll id="street_blur" x={x * 0.5} v={bv} d={1} op={near} />}
      <Clouds t={t} y={90} n={3} c="#ffffff" o={0.35 * (1 - near)} v={30} />
      <Layer v={v}>
        <g opacity={1 - near * 0.4}>
          {[...Array(9)].map((_, i) => {
            const W = 9 * 520,
              X = ((((i * 520 - x) % W) + W) % W) - 1100;
            return <rect key={i} x={X} y={1120} width={230} height={20} rx={8} fill="#fff" opacity=".6" />;
          })}
        </g>
        {children}
      </Layer>
      <g opacity={wind}>
        {[...Array(12)].map((_, i) => {
          const q = (t * (1.3 + rnd(i) * 0.8) + rnd(i * 3)) % 1;
          return <rect key={i} x={2000 - q * 2600} y={160 + rnd(i * 7) * 800} width={150 + 160 * rnd(i)} height={5} rx={2.5} fill="#fff" opacity={0.55 * Math.sin(q * Math.PI)} />;
        })}
      </g>
      {[...Array(14)].map((_, i) => {
        const W = 2300,
          X = ((((rnd(i) * W - x * (0.6 + rnd(i * 2) * 0.3) - t * 40) % W) + W) % W) - 180,
          y = 160 + rnd(i * 5) * 800 + sn(t, 2.2, rnd(i)) * 44;
        return <ellipse key={i} rx={13} ry={7} fill={i % 3 ? '#ffc0cf' : '#ffe08a'} stroke="#b0657a" strokeWidth={1.5} transform={`translate(${X} ${y}) rotate(${t * 140 * (rnd(i * 4) - 0.3) + i * 40})`} />;
      })}
    </g>
  );
};

/* ---- things to put in the gap: each is about `w` wide, centred on 0,0 ---- */
export const Thing: React.FC<{id: string; w?: number}> = ({id, w = 300}) => {
  const k = w / 300,
    s = {stroke: '#1b1410', strokeWidth: 4, strokeLinejoin: 'round' as const};
  return (
    <g transform={`scale(${k})`}>
      {id === 'key' && (
        <g {...s}>
          <path d="M92 6h22v40h-22zM126 6h22v28h-22z" fill="url(#pBrass)" />
          <rect x={-60} y={-16} width={212} height={32} rx={9} fill="url(#pBrass)" />
          <path fillRule="evenodd" d="M-152 0a54 54 0 1 0 108 0a54 54 0 1 0 -108 0ZM-128 0a20 20 0 1 1 40 0a20 20 0 1 1 -40 0Z" fill="url(#pBrass)" />
          <rect x={-40} y={-10} width={176} height={6} rx={3} fill="#fff" opacity=".6" stroke="none" />
        </g>
      )}
      {id === 'coin' && (
        <g {...s}>
          <circle r={150} fill="url(#pSteel)" />
          <circle r={126} fill="#c9d3d8" strokeWidth={5} stroke="#6d7e87" />
          <circle r={104} fill="none" stroke="#8c9ba3" strokeWidth={7} strokeDasharray="3 12" strokeLinecap="round" />
          <path d="M-96 -76A122 122 0 0 1 -10 -120" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity=".8" />
          <Txt x={0} y={52} s={150} c="#5c6c75">
            5
          </Txt>
        </g>
      )}
      {id === 'spoon' && (
        <g {...s}>
          <rect x={-60} y={-13} width={214} height={26} rx={13} fill="url(#pSteel)" />
          <ellipse cx={-94} rx={64} ry={46} fill="url(#pSteel)" />
          <ellipse cx={-96} cy={3} rx={46} ry={30} fill="#8a9ba5" stroke="none" />
          <path d="M-124 -14Q-104 -30 -78 -24" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      )}
      {id === 'plastic' && (
        <g {...s}>
          <rect x={-152} y={-34} width={304} height={68} rx={8} fill="#ff8fa3" />
          <rect x={-146} y={20} width={292} height={9} fill="#d95f78" stroke="none" />
          {[...Array(15)].map((_, i) => (
            <rect key={i} x={-138 + i * 19} y={-32} width={4} height={i % 5 ? 18 : 32} fill="#8f2c44" stroke="none" />
          ))}
        </g>
      )}
      {id === 'rubber' && (
        <g {...s}>
          <rect x={-150} y={-46} width={300} height={92} rx={22} fill="#f7f3ea" />
          <path d="M44 -46V46H-128A22 22 0 0 1 -150 24V-24A22 22 0 0 1 -128 -46Z" fill="#4a86e0" />
          <rect x={-136} y={-36} width={168} height={12} rx={6} fill="#fff" opacity=".4" stroke="none" />
        </g>
      )}
      {id === 'wood' && (
        <g {...s}>
          <rect x={-152} y={-28} width={304} height={56} rx={16} fill="#b9793f" />
          <path d="M-136 -10Q-40 -18 20 -8T138 -10M-136 9Q-60 2 0 10T138 8" stroke="#7d4a20" strokeWidth={5} fill="none" strokeLinecap="round" />
          <ellipse cx={60} cy={1} rx={16} ry={8} fill="#7d4a20" stroke="none" />
          <path d="M-100 -28L-116 -62" strokeWidth={12} stroke="#8b5526" strokeLinecap="round" />
          <ellipse cx={-120} cy={-72} rx={20} ry={11} fill="#7cc26a" transform="rotate(-40 -120 -72)" />
        </g>
      )}
    </g>
  );
};

/* ---- an Indian wall socket with a temper ---- */
export const Socket: React.FC<{t: number; x: number; y: number; s?: number; angry: number}> = ({t, x, y, s = 1, angry}) => (
  <g transform={`translate(${x + angry * Math.sin(t * 47) * 4} ${y + angry * Math.cos(t * 41) * 3}) scale(${s})`} stroke="#26343c" strokeWidth={5} strokeLinejoin="round">
    <rect x={-150} y={-168} width={300} height={350} rx={34} fill="#0b1a24" opacity=".35" stroke="none" transform="translate(14 20)" />
    <rect x={-150} y={-168} width={300} height={350} rx={34} fill="#fffdf6" />
    <rect x={-126} y={-144} width={252} height={302} rx={24} fill={mixc('#dfe6e8', '#ffb3a4', angry)} strokeWidth={3} />
    <circle cy={-66} r={26} fill="#1a242b" />
    {[-62, 62].map((q) => (
      <g key={q}>
        <circle cx={q} cy={34} r={27} fill="#1a242b" />
        <circle cx={q + 3} cy={36} r={12 * angry} fill="#ff4a30" stroke="none" />
        <circle cx={q + 3} cy={36} r={5 * angry} fill="#ffe08a" stroke="none" />
        <rect x={q - 38} y={-16} width={76} height={17} rx={8} fill="#1a242b" stroke="none" transform={`rotate(${Math.sign(q) * -24 * angry} ${q} -8)`} opacity={cl(angry * 3)} />
      </g>
    ))}
    <path d={`M-54 122Q-28 ${122 - angry * 30} 0 122T54 122`} strokeWidth={11} stroke="#1a242b" fill="none" strokeLinecap="round" opacity={cl(angry * 3)} />
  </g>
);
/** lightning from one point to another; it re-draws itself 14 times a second */
export const Zap: React.FC<{t: number; a: P; b: P; w?: number; seed?: number; o?: number; j?: number}> = ({t, a, b, w = 7, seed = 0, o = 1, j = 40}) => {
  if (o <= 0) return null;
  const k = Math.floor(t * 14),
    n = 8,
    nx = -(b[1] - a[1]),
    ny = b[0] - a[0],
    l = Math.hypot(nx, ny) || 1;
  const d =
    'M' +
    [...Array(n + 1)]
      .map((_, i) => {
        const q = i / n,
          m = i % n ? (rnd(k * 7.3 + i * 3.1 + seed) - 0.5) * 2 * j : 0;
        return `${mix(a[0], b[0], q) + (nx / l) * m} ${mix(a[1], b[1], q) + (ny / l) * m}`;
      })
      .join('L');
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={o * (rnd(k + seed) > 0.2 ? 1 : 0.35)}>
      <path d={d} stroke="#8fd8ff" strokeWidth={w * 3.4} opacity=".35" />
      <path d={d} stroke="#ffe25a" strokeWidth={w * 1.6} />
      <path d={d} stroke="#fff" strokeWidth={w * 0.7} />
    </g>
  );
};
/** the boy with the torch: his arm can swing, so the torch can sweep the room */
export const TorchBoy: React.FC<{t: number; x: number; y: number; gh: number; mood: Mood; lx?: number; ly?: number; swing?: number}> = ({t, x, y, gh, mood, lx, ly, swing = 0}) => {
  const k = gh / 2679,
    x0 = x - (1125 / 2) * k,
    y0 = y - 2557 * k;
  const arm = 'M520 560L640 575L800 560L1140 520V760L820 800L610 800L585 760Z';
  return (
    <g>
      <defs>
        <clipPath id="body">
          <path d="M-20 -20H1140V540L800 560L640 575L600 600L610 800H1140V2600H-20Z" />
        </clipPath>
        <clipPath id="arm">
          <path d={arm} />
        </clipPath>
      </defs>
      <g transform={`translate(${x0} ${y0}) scale(${k})`}>
        <g clipPath="url(#body)">
          <g transform={`scale(${1 / k}) translate(${-x0} ${-y0})`}>
            <Kid t={t} id="torch" x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} />
          </g>
        </g>
        <g transform={`rotate(${swing} 590 690)`}>
          <g clipPath="url(#arm)">
            <Pic id="torch" x={0} y={0} w={1125} />
          </g>
        </g>
      </g>
    </g>
  );
};
/** where the glass of the torch is on screen */
export const lens = (x: number, y: number, gh: number, swing = 0): P => {
  const k = gh / 2679,
    g = (swing * Math.PI) / 180,
    dx = 1085 - 590,
    dy = 632 - 690;
  return [x + (590 + dx * Math.cos(g) - dy * Math.sin(g) - 1125 / 2) * k, y + (690 + dx * Math.sin(g) + dy * Math.cos(g) - 2557) * k];
};
