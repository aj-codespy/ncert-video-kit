// The cast, props and hotel fittings of this film. People and places are painted (pictures.json); everything that belongs to the memory hotel is drawn here, so it can act.
import React from 'react';
import {Pic, Spark, Txt, back, blink, cl, ei, eio, fontFamily, kf, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INK = '#33272b'; // the dark outline, as in the painted pictures
export const NAVY = '#123042';
export const EMERALD = '#1c7a4e',
  SILVER = '#cfd8e2',
  PEACH = '#ffb998',
  SKY = '#8fd0f2',
  LEMON = '#ffe07a',
  MINT = '#a9e2c0',
  LILAC = '#cdb8f0',
  CORAL = '#f58a78';
const boy = {skin: '#df9b68', brow: '#26201f', size: 1.32},
  lady = {skin: '#e19f71', brow: '#3a2c2a', size: 1.16, lips: '#b23a48'};
const PEOPLE = {
  polite: {face: [376, 152, 35], ...boy},
  seek: {face: [525, 178, 27], ...boy, size: 1.0},
  call: {face: [330, 146, 28], ...boy, size: 1.1, mouth: false},
  soaked: {face: [400, 152, 35], ...boy},
  onstage: {face: [232, 152, 29], ...boy, size: 1.15},
  hug: {face: [517, 138, 28], ...lady},
  sing: {face: [238, 160, 29], ...lady, tilt: -6},
  whisper: {face: [172, 138, 28], ...lady},
  gran: {face: [423, 146, 36], skin: '#dba27c', brow: '#dedad6', size: 1.12, lips: '#a8404a'},
  waiter: {face: [256, 146, 28], skin: '#cc8f62', brow: '#201a1a', size: 1.15},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'polite');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** shown from a to b, with a quick pop at both ends */
export const life = (t: number, a: number, b = 1e9) => popIn(t, a) * (1 - pr(t, b - 0.22, b, ei));
export const lin = (x: number) => x;

/** colours that shade the round things; one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="qShade" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity=".6" />
      <stop offset=".45" stopColor="#fff" stopOpacity="0" />
      <stop offset="1" stopColor="#4a2f6a" stopOpacity=".28" />
    </linearGradient>
    <linearGradient id="qBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2b8" />
      <stop offset=".45" stopColor="#eebb4a" />
      <stop offset="1" stopColor="#b57a1e" />
    </linearGradient>
    <linearGradient id="qBrassH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#c98f2c" />
      <stop offset=".35" stopColor="#fff0b0" />
      <stop offset="1" stopColor="#c0872a" />
    </linearGradient>
    <radialGradient id="qDome" cx=".34" cy=".22" r=".95">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".35" stopColor="#ffd766" />
      <stop offset="1" stopColor="#c07f1e" />
    </radialGradient>
    <linearGradient id="qGreen" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#2f9a66" />
      <stop offset="1" stopColor="#14613d" />
    </linearGradient>
    <linearGradient id="qDoor" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#1f7a50" />
      <stop offset=".5" stopColor="#2b8a5d" />
      <stop offset="1" stopColor="#196441" />
    </linearGradient>
    <linearGradient id="qWall" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f3ede4" />
      <stop offset="1" stopColor="#fffdf8" />
    </linearGradient>
    <linearGradient id="qSilver" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#d3dce6" />
      <stop offset="1" stopColor="#94a5b8" />
    </linearGradient>
    <linearGradient id="qPastry" x1="0" x2=".7" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe3a0" />
      <stop offset=".5" stopColor="#eeae52" />
      <stop offset="1" stopColor="#b86a22" />
    </linearGradient>
    <linearGradient id="qWater" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e6f9ff" />
      <stop offset="1" stopColor="#6fc4ea" />
    </linearGradient>
    <radialGradient id="qBiscuit" cx=".38" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffe7b4" />
      <stop offset=".6" stopColor="#e9b267" />
      <stop offset="1" stopColor="#b9772f" />
    </radialGradient>
    <radialGradient id="qCloud" cx=".4" cy=".2" r=".95">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#dbe5ef" />
      <stop offset="1" stopColor="#a6b6c9" />
    </radialGradient>
    <linearGradient id="qCard" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#e9c492" />
      <stop offset="1" stopColor="#c99559" />
    </linearGradient>
    <radialGradient id="qPuff">
      <stop offset="0" stopColor="#fff" stopOpacity=".95" />
      <stop offset=".55" stopColor="#fff" stopOpacity=".7" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* ---- small eyes for small people ---- */
export type Feel = 'calm' | 'joy' | 'shock' | 'sleep' | 'sad' | 'sly' | 'tired';
export const Eyes: React.FC<{t: number; feel: Feel; look?: number; ly?: number; seed?: number; g?: number; r?: number; mouth?: boolean; ink?: string}> = ({t, feel, look = 0, ly = 0, seed = 0, g = 11, r = 7, mouth = true, ink = INK}) => {
  const shut = feel === 'sleep' || blink(t, rnd(seed) * 2.6) > 0.6,
    e = feel === 'shock' ? 1.32 : 1;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) =>
        shut || feel === 'joy' ? (
          <path key={d} d={`M${d * g - r * 0.75} ${feel === 'joy' ? r * 0.3 : 0}q${r * 0.75} ${feel === 'joy' ? -r * 1.1 : r * 0.8} ${r * 1.5} 0`} stroke={ink} strokeWidth={r * 0.42} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d * g} cy={0} rx={r * 0.86 * e} ry={r * e} fill="#fff" stroke={ink} strokeWidth={r * 0.2} />
            <circle cx={d * g + look * r * 0.32} cy={r * 0.06 + ly * r * 0.4} r={r * (feel === 'shock' ? 0.36 : 0.52)} fill={ink} />
            <circle cx={d * g + look * r * 0.32 + r * 0.16} cy={ly * r * 0.4 - r * 0.16} r={r * 0.15} fill="#fff" />
            {(feel === 'sad' || feel === 'sly' || feel === 'tired') && (
              <path d={`M${d * g - r * 1.1} ${-r * 1.3 + (feel === 'sly' ? -d : d) * -r * 0.36}L${d * g + r * 1.1} ${-r * 1.3 + (feel === 'sly' ? -d : d) * r * 0.36}`} stroke={ink} strokeWidth={r * 0.42} />
            )}
          </g>
        ),
      )}
      {!mouth ? null : feel === 'shock' ? (
        <ellipse cy={r * 2} rx={r * 0.5} ry={r * 0.68} fill="#7c2f3a" stroke={ink} strokeWidth={r * 0.2} />
      ) : feel === 'joy' ? (
        <path d={`M${-r * 0.95} ${r * 1.3}Q0 ${r * 3.1} ${r * 0.95} ${r * 1.3}Z`} fill="#a63a4a" stroke={ink} strokeWidth={r * 0.26} />
      ) : (
        <path d={feel === 'sad' || feel === 'tired' ? `M${-r * 0.8} ${r * 2.1}Q0 ${r * 1.3} ${r * 0.8} ${r * 2.1}` : feel === 'sly' ? `M${-r * 0.7} ${r * 1.7}Q${r * 0.4} ${r * 2.4} ${r} ${r * 1.4}` : `M${-r * 0.75} ${r * 1.55}Q0 ${r * 2.3} ${r * 0.75} ${r * 1.55}`} stroke={ink} strokeWidth={r * 0.36} fill="none" />
      )}
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * (g + r * 1.15)} cy={r * 1.35} rx={r * 0.62} ry={r * 0.36} fill="#f2607a" opacity=".38" />
      ))}
    </g>
  );
};

/* ---- a guest of the memory hotel: a luggage label with a face, a suitcase and what it remembers. Feet stand on x, y ---- */
export const Guest: React.FC<{
  t: number; x: number; y: number; s?: number; c?: string; text?: string; feel?: Feel; go?: number; pace?: number; seed?: number; look?: number; ly?: number; bag?: boolean; o?: number; arms?: number; flip?: boolean; a?: number; ink?: number; bun?: boolean; tag?: string; beard?: boolean; cap?: boolean; hat?: any; wave?: boolean; dash?: boolean;
}> = ({t, x, y, s = 1, c = PEACH, text = '', feel = 'calm', go = 0, pace = 1.7, seed = 0, look = 0, ly = 0, bag, o = 1, arms = 0, flip, a = 0, ink = 1, bun, tag, beard, cap, hat, wave, dash}) => {
  if (o <= 0 || s <= 0) return null;
  const ph = (t * pace + rnd(seed * 3.3)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 5 * go + Math.abs(sn(t, 1.9, rnd(seed))) * 1.4 * (1 - go) + (feel === 'joy' ? Math.abs(sn(t, 0.9, rnd(seed))) * 5 : 0),
    leg = (d: number): P => {
      const q = ph + (d > 0 ? Math.PI : 0);
      return [d * 13 + Math.sin(q) * 11 * go, -Math.max(0, Math.cos(q)) * 8 * go];
    },
    W = 41,
    lines = text.split('|'),
    fs = Math.min(lines.length > 1 ? 14 : 19, 62 / Math.max(...lines.map(wide), 1));
  const m = flip ? -1 : 1;
  const hand = (d: number): P => {
    const up = wave && d > 0 ? 1 : arms;
    return [d * mix(54, 56, up) + (wave && d > 0 ? sn(t, 0.5) * 7 : 0) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 6 * go, mix(-34, -98, up) - bob];
  };
  const body = `M${-W} -26V-88L${-W + 20} -112H${W - 20}L${W} -88V-26Q${W} -17 ${W - 9} -17H${-W + 9}Q${-W} -17 ${-W} -26Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * m} ${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={1} rx={42} ry={6} fill="#4b3a55" opacity=".22" />
      {[-1, 1].map((d) => {
        const [fx, fy] = leg(d);
        return (
          <g key={d}>
            <path d={`M${d * 13} ${-20 - bob}L${fx} ${fy - 5}`} stroke={INK} strokeWidth={6} />
            <path d={`M${fx - 7} ${fy}Q${fx - 7} ${fy - 9} ${fx + 2} ${fy - 9}Q${fx + 13} ${fy - 7} ${fx + 13} ${fy}Z`} fill={['#c1573f', '#2d6f8e', '#7a55b5', '#1c7a4e'][Math.floor(rnd(seed * 9.7) * 4)]} stroke={INK} strokeWidth={2.4} />
          </g>
        );
      })}
      <g transform={`translate(0 ${-bob})`}>
        <path d={`M0 -104Q${10 + sn(t, 2.1, rnd(seed)) * 6} -138 ${22 + sn(t, 2.1, rnd(seed)) * 9} -134`} stroke="#c98f2c" strokeWidth={4} fill="none" />
        {bun && (
          <g fill="#3b3234" stroke={INK} strokeWidth={2.6}>
            <circle cx={-34} cy={-104} r={15} />
            <path d="M-44 -78Q-46 -124 0 -126Q46 -124 44 -78Q30 -106 0 -106Q-30 -106 -44 -78Z" />
            <path d="M8 -124Q30 -118 36 -96" stroke="#e8eef4" strokeWidth={5} fill="none" />
          </g>
        )}
        <path d={body} fill={dash ? '#ffffff' : c} fillOpacity={dash ? 0.55 : 1} stroke={INK} strokeWidth={3.4} strokeDasharray={dash ? '9 9' : undefined} />
        {!dash && <path d={body} fill="url(#qShade)" />}
        {!bun && <circle cy={-102} r={5.5} fill="#fff" stroke="#b57a1e" strokeWidth={3} />}
        <g transform="translate(0 -78)">
          <Eyes t={t} feel={feel} look={look * m} ly={ly} seed={seed} />
        </g>
        {beard && <path d="M-26 -68Q-34 -26 0 -12Q34 -26 26 -68Q14 -56 0 -58Q-14 -56 -26 -68Z" fill="#fff" stroke="#9aa7b5" strokeWidth={2.2} />}
        {text !== '' && !beard && (
          <g transform={`scale(${m} 1)`}>
            <rect x={-36} y={-54} width={72} height={32} rx={5} fill="#fffdf4" stroke={INK} strokeWidth={1.8} />
            {lines.map((q, i) => (
              <Txt key={i} x={0} y={-38 + fs * 0.36 + (i - (lines.length - 1) / 2) * 13.5} s={fs} c={NAVY} o={ink}>
                {q}
              </Txt>
            ))}
          </g>
        )}
        {text === '' && !beard && !dash && <rect x={-36} y={-54} width={72} height={32} rx={5} fill="#fffdf4" stroke={INK} strokeWidth={1.8} />}
        {cap && (
          <g stroke={INK} strokeWidth={2.4}>
            <path d="M-22 -110Q-22 -134 0 -134Q22 -134 22 -110Z" fill="url(#qGreen)" />
            <rect x={-26} y={-114} width={52} height={8} rx={4} fill="url(#qBrass)" />
          </g>
        )}
        {hat}
        {[-1, 1].map((d) => {
          const [hx, hy] = hand(d),
            y2 = hy + bob;
          return (
            <g key={d}>
              <path d={`M${d * W} -58Q${d * 56} ${(-58 + y2) / 2 + 6} ${hx} ${y2}`} stroke={INK} strokeWidth={5} fill="none" />
              {bag && d > 0 && (
                <g transform={`translate(${hx} ${y2 + 4}) rotate(${sn(t, 1.2, rnd(seed)) * 5 * (0.4 + go)})`} stroke={INK} strokeWidth={2.6}>
                  <path d="M-8 6V-2H8V6" fill="none" />
                  <rect x={-19} y={5} width={38} height={26} rx={5} fill={['#e9a25a', '#6fb6d8', '#e98793', '#8fce9f'][Math.floor(rnd(seed * 5.1 + 1) * 4)]} />
                  <path d="M-9 5V31M9 5V31" strokeWidth={2} />
                  {tag && (
                    <g transform="translate(0 42) rotate(-5)">
                      <rect x={-26} y={-9} width={52} height={19} rx={4} fill="#ff6f5e" strokeWidth={2} />
                      <g transform={`scale(${m} 1)`}>
                        <Txt x={0} y={5.5} s={14}>
                          {tag}
                        </Txt>
                      </g>
                    </g>
                  )}
                </g>
              )}
              <circle cx={hx} cy={y2} r={6.4} fill="#fff" stroke={INK} strokeWidth={2.4} />
            </g>
          );
        })}
      </g>
      {feel === 'sleep' &&
        [0, 1].map((i) => {
          const q = (t * 0.45 + rnd(seed) + i * 0.5) % 1;
          return (
            <Txt key={i} x={36 + q * 22} y={-104 - q * 40} s={14 + q * 14} c="#6a5fb0" o={Math.sin(q * Math.PI)}>
              z
            </Txt>
          );
        })}
    </g>
  );
};
/** the guest everybody is looking for. Its card stays empty until line 15 */
export const Lost: React.FC<Omit<React.ComponentProps<typeof Guest>, 'c' | 'bun'>> = (p) => <Guest {...p} c="url(#qSilver)" bun />;

/* ---- the manager of the hotel: a brass desk bell. Its base stands on x, y ---- */
export const Bell: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; look?: number; ly?: number; ring?: number; arms?: [number, number, number, number]; hold?: any; a?: number; cap?: boolean}> = ({t, x, y, s = 1, feel = 'calm', look = 0, ly = 0, ring = -9, arms, hold, a = 0, cap = true}) => {
  const d = t - ring,
    sh = d > 0 && d < 0.8 ? Math.sin(d * 60) * (1 - d / 0.8) * 5 : 0,
    [lx, lyy, rx, ry] = arms || [-104, -40 + sn(t, 2.3) * 4, 104, -40 + sn(t, 2.3, 0.4) * 4];
  const arm = (k: number, hx: number, hy: number) => (
    <g>
      <path d={`M${k * 62} -50Q${k * 90} ${(-50 + hy) / 2 + 16} ${hx} ${hy}`} stroke={INK} strokeWidth={9} fill="none" />
      <path d={`M${k * 62} -50Q${k * 90} ${(-50 + hy) / 2 + 16} ${hx} ${hy}`} stroke="#fff" strokeWidth={4} fill="none" />
      <g transform={`translate(${hx} ${hy})`} fill="#fff" stroke={INK} strokeWidth={3}>
        <ellipse cx={-k * 5} cy={-12} rx={5} ry={8} transform={`rotate(${-k * 28})`} />
        <circle r={13} />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x + sh} ${y}) rotate(${a + sh * 0.7}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={4} rx={92} ry={11} fill="#4b3a55" opacity=".22" />
      <path d="M-82 0Q-84 -18 -66 -18H66Q84 -18 82 0Z" fill="url(#qGreen)" stroke={INK} strokeWidth={4} />
      <rect x={-72} y={-27} width={144} height={11} rx={5} fill="url(#qBrass)" stroke={INK} strokeWidth={3} />
      <rect x={-7} y={-122} width={14} height={18} fill="url(#qBrassH)" stroke={INK} strokeWidth={3} />
      <path d="M-68 -27Q-70 -106 0 -108Q70 -106 68 -27Z" fill="url(#qDome)" stroke={INK} strokeWidth={4} />
      <path d="M-50 -46Q-50 -88 -18 -98" stroke="#fff" strokeWidth={8} fill="none" opacity=".75" />
      {cap ? (
        <g transform={`translate(0 ${-112 - Math.max(0, 1 - Math.abs(d * 6 - 0.5)) * 6}) rotate(${sn(t, 3.1) * 3})`} stroke={INK} strokeWidth={3}>
          <path d="M-26 0V-24H26V0Z" fill="url(#qGreen)" />
          <rect x={-29} y={-7} width={58} height={9} rx={4} fill="url(#qBrass)" />
          <circle cy={-26} r={6} fill="url(#qBrass)" />
        </g>
      ) : (
        <circle cy={-126} r={11} fill="url(#qDome)" stroke={INK} strokeWidth={3} />
      )}
      <g transform="translate(0 -72)">
        <Eyes t={t} feel={feel} look={look} ly={ly} g={17} r={10.5} seed={4} mouth={feel === 'shock' || feel === 'joy'} />
        <path d="M0 17Q-10 8 -24 15Q-36 21 -40 12Q-38 30 -20 28Q-6 27 0 21Q6 27 20 28Q38 30 40 12Q36 21 24 15Q10 8 0 17Z" fill="#4a332c" stroke={INK} strokeWidth={2} />
      </g>
      <path d="M0 -31L-15 -39V-22ZM0 -31L15 -39V-22Z" fill="#fff" stroke={INK} strokeWidth={2.6} />
      {arm(-1, lx, lyy)}
      {hold}
      {arm(1, rx, ry)}
      {d > 0 &&
        d < 0.9 &&
        [0, 1, 2].map((i) => (
          <path key={i} d={`M${-60 - i * 22 - d * 40} ${-150 - i * 12}Q0 ${-215 - i * 34 - d * 40} ${60 + i * 22 + d * 40} ${-150 - i * 12}`} stroke="#eebb4a" strokeWidth={8 - i * 2} fill="none" opacity={cl(1 - d / 0.9) * (1 - i * 0.2)} />
        ))}
    </g>
  );
};

/* ---- the countdown: a pocket watch with nerves ---- */
export const Watch: React.FC<{t: number; x: number; y: number; s?: number; left: number; feel?: Feel; a?: number}> = ({t, x, y, s = 1, left, feel, a = 0}) => {
  const q = cl(left / 180),
    g = q * Math.PI * 2,
    R = 62,
    hurry = left < 60 ? 1 : 0,
    m = Math.floor(left / 60),
    sec = Math.floor(left % 60);
  const f: Feel = feel || (left <= 0.5 ? 'joy' : left < 60 ? 'shock' : left < 125 ? 'sad' : 'calm');
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, hurry ? 0.36 : 2.6) * (hurry ? 5 : 3)}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 -96V-112" stroke={INK} strokeWidth={16} />
      <circle cy={-118} r={16} fill="none" stroke={INK} strokeWidth={13} />
      <circle cy={-118} r={16} fill="none" stroke="#eebb4a" strokeWidth={6} />
      <circle r={96} fill="url(#qDome)" stroke={INK} strokeWidth={5} />
      <circle r={78} fill="#fffdf4" stroke="#9b6a1c" strokeWidth={4} />
      {q > 0.002 && <path d={`M0 0L0 ${-R}A${R} ${R} 0 ${q > 0.5 ? 1 : 0} 0 ${-Math.sin(g) * R} ${-Math.cos(g) * R}Z`} fill={left < 60 ? '#ff8f7d' : left < 125 ? '#ffd36b' : '#9ce0b8'} />}
      {q >= 0.998 && <circle r={R} fill="#9ce0b8" />}
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-2.5} y={-75} width={5} height={i % 3 ? 7 : 12} rx={2} fill={NAVY} transform={`rotate(${i * 30})`} />
      ))}
      <g transform="translate(0 -28)">
        <Eyes t={t} feel={f} g={15} r={9} seed={8} mouth={false} />
      </g>
      <rect x={-54} y={-8} width={108} height={46} rx={11} fill="#fffdf4" stroke={INK} strokeWidth={3.4} />
      <text textAnchor="middle" y={29} fontFamily={fontFamily} fontWeight={800} fontSize={42} fill={hurry ? '#d23b2c' : NAVY}>
        {`${m}:${String(sec).padStart(2, '0')}`}
      </text>
      {hurry === 1 && left > 0.5 && [-1, 1].map((d) => <path key={d} d={`M${d * 104} ${-52 + ((t * 60 + d * 20) % 60)}q${d * 10} 14 0 18q${-d * 10} -4 0 -18`} fill="#8fdcf5" stroke={INK} strokeWidth={2} />)}
    </g>
  );
};

/* ---- words ---- */
const wide = (q: string) => [...q].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.92 : /[I.,:!'’ ]/.test(ch) ? 0.36 : /[A-Z0-9mw…]/.test(ch) ? (ch === 'm' || ch === '…' ? 0.98 : 0.78) : 0.6), 0);
/** an enamel hotel sign that swings down on two chains: the words the exam wants */
export const Sign: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; sub?: string; c?: 'green' | 'red'; children: string}> = ({t, a, b = 1e9, x, y, s = 84, sub, c = 'green', children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.42, back),
    out = pr(t, b - 0.25, b, ei),
    d = t - a,
    w = wide(children) * s + s * 1.1,
    h = s * 1.55,
    W2 = sub ? wide(sub) * s * 0.44 + s * 0.8 : 0;
  return (
    <g transform={`translate(${x} ${y - (1 - p) * (y + 240) - out * (y + 260)}) rotate(${Math.sin(d * 7) * 3.4 * Math.exp(-d * 1.7) + sn(t, 4.4) * 0.35})`} strokeLinejoin="round">
      {[-1, 1].map((k) => (
        <g key={k}>
          <path d={`M${k * w * 0.38} ${-h / 2}V${-1200}`} stroke={INK} strokeWidth={9} />
          <path d={`M${k * w * 0.38} ${-h / 2}V${-1200}`} stroke="#eebb4a" strokeWidth={5} strokeDasharray="13 7" />
        </g>
      ))}
      {sub && (
        <g transform={`translate(0 ${h / 2 + s * 0.33}) scale(1 ${pr(t, a + 0.3, a + 0.6, back)})`}>
          <rect x={-W2 / 2} y={-s * 0.4} width={W2} height={s * 0.86} rx={s * 0.16} fill="#fffaf0" stroke={INK} strokeWidth={4} />
          <Txt x={0} y={s * 0.2} s={s * 0.44} c={NAVY}>
            {sub}
          </Txt>
        </g>
      )}
      <rect x={-w / 2 + 5} y={-h / 2 + 9} width={w} height={h} rx={s * 0.3} fill="#4b3a55" opacity=".22" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={s * 0.3} fill="url(#qBrass)" stroke={INK} strokeWidth={5} />
      <rect x={-w / 2 + s * 0.12} y={-h / 2 + s * 0.12} width={w - s * 0.24} height={h - s * 0.24} rx={s * 0.22} fill={c === 'red' ? '#d8503f' : 'url(#qGreen)'} stroke={INK} strokeWidth={3} />
      <rect x={-w / 2 + s * 0.24} y={-h / 2 + s * 0.2} width={w - s * 0.48} height={h * 0.2} rx={s * 0.1} fill="#fff" opacity=".18" />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#fffaf0" textLength={wide(children) * s} lengthAdjust="spacingAndGlyphs">
        {children}
      </text>
    </g>
  );
};
/** a speech bubble; the tail points to tx, ty from the middle of the bubble */
export const Say: React.FC<{t: number; a: number; b?: number; x: number; y: number; tx: number; ty: number; s?: number; w?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, tx, ty, s = 54, w, c = '#fff', children}) => {
  if (t < a || t > b) return null;
  const k = life(t, a, b),
    L = children.split('|'),
    W = w || Math.max(...L.map(wide)) * s * 0.96 + s * 1.3,
    H = L.length * s * 1.12 + s * 0.8,
    g = Math.atan2(ty, tx),
    n = 26,
    ex = Math.cos(g) * W * 0.3,
    ey = Math.sign(ty || 1) * H * 0.4,
    side = Math.abs(tx) > Math.abs(ty) * 1.7,
    sx = Math.sign(tx) * W * 0.4,
    tail = (k2: number) => (side ? `M${sx} ${-n + k2}L${tx} ${ty}L${sx} ${n - k2}Z` : `M${ex - n + k2} ${ey}L${tx} ${ty}L${ex + n - k2} ${ey}Z`);
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(${sn(t, 3.3) * 0.8})`} strokeLinejoin="round">
      <path d={tail(0)} fill={c} stroke={INK} strokeWidth={10} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={Math.min(H / 2, 52)} fill={c} stroke={INK} strokeWidth={5} />
      <path d={tail(3)} fill={c} />
      {L.map((q, i) => (
        <Txt key={i} x={0} y={s * 0.36 + (i - (L.length - 1) / 2) * s * 1.12} s={s} c={NAVY}>
          {q}
        </Txt>
      ))}
    </g>
  );
};

/* ---- things at the party ---- */
export const Samosa: React.FC<{t: number; x: number; y: number; s?: number; a?: number; face?: boolean; steam?: boolean; feel?: Feel}> = ({t, x, y, s = 1, a = 0, face, steam = true, feel = 'joy'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {steam &&
      [-34, 4, 40].map((q, i) => (
        <path key={q} d={`M${q} ${-150 - i * 6}q${14 * sn(t, 1.6, i * 0.3)} -22 0 -42q${-14 * sn(t, 1.6, i * 0.3)} -20 0 -40`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.4 + 0.3 * sn(t, 1.9, i * 0.4)} />
      ))}
    <ellipse cy={2} rx={112} ry={15} fill="#6b3f1c" opacity=".3" />
    <path d="M-6 -138Q8 -142 18 -124Q62 -58 106 -22Q116 -8 100 0Q0 14 -100 0Q-116 -8 -106 -24Q-56 -78 -24 -126Q-16 -138 -6 -138Z" fill="url(#qPastry)" stroke="#7a431a" strokeWidth={5} />
    <path d="M-6 -136Q-18 -70 -34 -30Q-44 -8 -60 0Q-88 0 -100 -4Q-112 -10 -102 -24Q-54 -78 -22 -126Q-14 -136 -6 -136Z" fill="#fff" opacity=".2" />
    <path d="M-4 -134Q-10 -74 -34 -28Q-42 -12 -56 0" stroke="#a5601f" strokeWidth={5} fill="none" opacity=".75" />
    {[...Array(13)].map((_, i) => (
      <path key={i} d={`M${-92 + i * 15.4} ${1 - Math.sin((i / 12) * Math.PI) * -3}q4 -12 11 -14`} stroke="#a5601f" strokeWidth={4.5} fill="none" opacity=".8" />
    ))}
    {[...Array(16)].map((_, i) => {
      const v = rnd(i * 2.7),
        w = (1 - v) * 0.8 * (rnd(i * 5.3) - 0.5) * 190 * 0.9;
      return <ellipse key={i} cx={w * (1 - v * 0.2) + 6} cy={-20 - v * 78} rx={3 + 4 * rnd(i * 9)} ry={2.6 + 3 * rnd(i * 4)} fill={i % 3 ? '#c47a2c' : '#ffe9b4'} opacity=".55" />;
    })}
    <path d="M20 -106Q48 -62 78 -36" stroke="#fff3cc" strokeWidth={9} fill="none" opacity=".75" />
    {face && (
      <g transform="translate(8 -52)">
        <Eyes t={t} feel={feel} g={18} r={11} seed={3} ink="#5a2e12" />
      </g>
    )}
  </g>
);
/** a silver tray; x, y is the middle of its underside */
export const Tray: React.FC<{x: number; y: number; w?: number; a?: number; children?: any}> = ({x, y, w = 260, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 260})`} strokeLinejoin="round">
    <path d="M-130 -20Q-118 4 0 5Q118 4 130 -20Z" fill="#8fa1b3" stroke={INK} strokeWidth={4} />
    <ellipse cy={-20} rx={134} ry={19} fill="url(#qSilver)" stroke={INK} strokeWidth={4} />
    <ellipse cy={-21} rx={112} ry={13} fill="#eef4f9" stroke="#9fb0c0" strokeWidth={2.5} />
    <path d="M-86 -24Q-40 -32 20 -31" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
    <g transform="translate(0 -20)">{children}</g>
  </g>
);
export const Jug: React.FC<{t: number; x: number; y: number; s?: number; a?: number; full?: number}> = ({t, x, y, s = 1, a = 0, full = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M44 -104Q92 -108 86 -64Q82 -30 46 -30" stroke={INK} strokeWidth={17} fill="none" />
    <path d="M44 -104Q92 -108 86 -64Q82 -30 46 -30" stroke="#d9f2fb" strokeWidth={9} fill="none" />
    <path d="M-52 -140L-42 -128Q-54 -60 -40 0H40Q54 -60 44 -136Z" fill="#eefaff" fillOpacity=".75" stroke={INK} strokeWidth={4.5} />
    {full > 0 && <path d={`M${-45} ${-100 * full}Q0 ${-108 * full + sn(t, 0.7) * 5} 46 ${-100 * full}Q50 -50 38 -4H-38Q-50 -50 -45 ${-100 * full}Z`} fill="url(#qWater)" opacity=".92" />}
    {full > 0.3 &&
      [[-16, -78, 14], [12, -62, -20], [-10, -40, 30], [16, -88, 8]].map(([q, w, r], i) => (
        <rect key={i} x={q - 11} y={w - 11 + sn(t, 1.4, i * 0.3) * 3} width={22} height={22} rx={5} fill="#fff" opacity=".8" stroke="#8fcbe6" strokeWidth={2.4} transform={`rotate(${r} ${q} ${w})`} />
      ))}
    <path d="M-34 -110Q-42 -60 -32 -16" stroke="#fff" strokeWidth={6} fill="none" />
  </g>
);
export const Mic: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-10 -34L-14 62Q0 70 14 62L10 -34Z" fill="#2c3a46" stroke={INK} strokeWidth={4} />
    <path d="M-6 -30L-8 54" stroke="#8ea2b2" strokeWidth={4} />
    <rect x={-15} y={-44} width={30} height={13} rx={4} fill="url(#qBrass)" stroke={INK} strokeWidth={3.4} />
    <circle cy={-62} r={24} fill="url(#qSilver)" stroke={INK} strokeWidth={4} />
    {[-10, 0, 10].map((q) => (
      <path key={q} d={`M${-Math.sqrt(500 - q * q)} ${-62 + q}H${Math.sqrt(500 - q * q)}M${q} ${-62 - Math.sqrt(500 - q * q)}V${-62 + Math.sqrt(500 - q * q)}`} stroke="#6d7f90" strokeWidth={2.4} />
    ))}
  </g>
);
/** a drop, r tall */
export const Dropp: React.FC<{x: number; y: number; r: number; a?: number; o?: number}> = ({x, y, r, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r})`} opacity={o}>
    <path d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="url(#qWater)" stroke="#3b8fb8" strokeWidth={0.14} />
    <ellipse cx={-0.3} cy={0.35} rx={0.16} ry={0.28} fill="#fff" stroke="none" />
  </g>
);
/** drops thrown out from a point, with gravity */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; g?: number; r?: number; seed?: number; up?: number; ice?: boolean}> = ({t, a, x, y, n = 40, v = 900, g = 1700, r = 17, seed = 0, up = 0.5, ice}) => {
  const d = t - a;
  if (d < 0 || d > 2.2) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const an = rnd(i + seed) * Math.PI * 2,
          sp = v * (0.3 + 0.7 * rnd(i * 3 + seed)),
          vx = Math.cos(an) * sp,
          vy = (Math.sin(an) - up) * sp,
          X = x + vx * d,
          Y = y + vy * d + (g * d * d) / 2;
        if (Y > 1200) return null;
        if (ice && i % 7 === 0) return <rect key={i} x={X - 16} y={Y - 16} width={32} height={32} rx={7} fill="#f2fcff" stroke="#6bb7d8" strokeWidth={3} opacity={0.95} transform={`rotate(${d * 300 * (rnd(i) - 0.5)} ${X} ${Y})`} />;
        return <Dropp key={i} x={X} y={Y} r={r * (0.5 + 0.9 * rnd(i * 8))} a={(Math.atan2(vy + g * d, vx) * 180) / Math.PI - 90} />;
      })}
    </g>
  );
};

/* ---- the other guests of the party, seen from behind ---- */
const HAIR = ['#2e2626', '#3c2a24', '#231f24', '#5a4a48', '#cfcac6'];
const CLOTH = ['#f3a98b', '#7fc1e3', '#f4d06a', '#b69be0', '#f0f0ea', '#8ccfb0', '#ee8e8e', '#e6b3d2'];
const SKINS = ['#d9976a', '#c58458', '#e3a87c', '#b97a50'];
/** a whole person from behind, feet on x, y, about 300 tall at s = 1 */
export const Folk: React.FC<{t: number; x: number; y: number; s?: number; k: number; clap?: boolean; flip?: boolean}> = ({t, x, y, s = 1, k, clap, flip}) => {
  const kind = k % 4,
    c = CLOTH[(k * 3 + 1) % 8],
    h = HAIR[(k * 2) % 5],
    sk = SKINS[k % 4],
    q = sn(t, 3 + rnd(k), rnd(k * 3)) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={62} ry={9} fill="#4b3a55" opacity=".18" stroke="none" />
      {kind === 1 || kind === 2 ? (
        <g>
          <path d="M-26 -110L-22 -6H-4L0 -90L4 -6H22L26 -110Z" fill={kind === 1 ? '#39506a' : '#fbf6ea'} />
          <path d="M-26 -4h22v6h-24zM4 -4h22l2 6h-24z" fill="#6d4630" />
        </g>
      ) : (
        <path d={kind === 0 ? 'M-32 -140Q-46 -60 -44 -4H44Q46 -60 32 -140Z' : 'M-28 -140Q-68 -50 -66 -4Q0 8 66 -4Q68 -50 28 -140Z'} fill={c} />
      )}
      <g transform={`rotate(${q * 0.6} 0 -140)`}>
        {[-1, 1].map((d) => (
          <path key={d} d={clap ? `M${d * 36} -196Q${d * 66} -168 ${d * (26 + Math.abs(sn(t, 0.36, rnd(k))) * 16)} -226` : `M${d * 36} -194Q${d * 56} -150 ${d * 44} -108`} stroke={kind === 1 || kind === 2 ? c : sk} strokeWidth={19} fill="none" />
        ))}
        <path d={kind === 2 ? 'M-38 -206Q0 -218 38 -206L40 -74H-40Z' : 'M-38 -206Q0 -218 38 -206L31 -112H-31Z'} fill={c} />
        {kind === 0 && <path d="M-36 -200Q6 -150 30 -112L34 -20Q8 -80 -34 -150Z" fill="#fff" opacity=".45" strokeWidth={2} />}
        {kind === 1 && <path d="M0 -210V-116" strokeWidth={2} opacity=".6" />}
        <rect x={-10} y={-228} width={20} height={22} fill={sk} />
        <g transform={`rotate(${q} 0 -226)`}>
          <ellipse cy={-252} rx={27} ry={31} fill={sk} />
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * 28} cy={-248} rx={5} ry={8} fill={sk} />
          ))}
          {kind === 0 ? (
            <g fill={h}>
              <path d="M-29 -240Q-34 -288 0 -288Q34 -288 29 -240Q0 -224 -29 -240Z" />
              <circle cy={-240} r={16} />
              <path d="M-14 -228q14 10 28 0" stroke="#fff" strokeWidth={5} fill="none" />
            </g>
          ) : kind === 3 ? (
            <path d="M-30 -250Q-32 -289 0 -289Q32 -289 30 -250Q34 -200 26 -168Q0 -156 -26 -168Q-34 -200 -30 -250Z" fill={h} />
          ) : (
            <path d="M-28 -246Q-34 -289 0 -289Q34 -289 28 -246Q14 -232 0 -234Q-14 -232 -28 -246Z" fill={h} />
          )}
        </g>
      </g>
    </g>
  );
};
/** the front rows: heads and shoulders from behind, very near. y = the height of the shoulders */
export const Heads: React.FC<{t: number; y: number; n?: number; s?: number; seed?: number; x0?: number; gap?: number; hop?: number; clap?: boolean}> = ({t, y, n = 9, s = 1.5, seed = 0, x0 = 20, gap = 235, hop = 0, clap}) => (
  <g>
    {[...Array(n)].map((_, i) => (
      <Folk key={i} t={t} x={x0 + i * gap + rnd(i + seed) * 46} y={y + 208 * s + rnd(i * 3 + seed) * 34 - Math.abs(sn(t, 0.7, rnd(i))) * hop} s={s} k={i * 3 + seed} clap={clap && i % 2 === 0} />
    ))}
  </g>
);
/** the woman in silver from behind, for the close hug. x, y = the middle of her head */
export const LadyBack: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.1) * 1.5}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-250 460Q-262 210 -120 168Q-10 140 110 168Q262 210 250 460Z" fill="#2f5089" />
    <path d="M-230 460Q-120 300 60 152Q130 166 176 196Q80 330 60 460Z" fill="url(#qSilver)" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${-170 + i * 58} 460Q${-70 + i * 40} 320 ${74 + i * 26} ${166 + i * 8}`} stroke="#8a99aa" strokeWidth={4} fill="none" />
    ))}
    <path d="M-44 90H44V176Q0 196 -44 176Z" fill="#e19f71" />
    <ellipse rx={112} ry={128} fill="#e19f71" />
    <path d="M-118 20Q-134 -146 0 -148Q134 -146 118 20Q96 118 0 122Q-96 118 -118 20Z" fill="#3a3032" />
    <circle cy={58} r={62} fill="#3a3032" />
    <path d="M-40 34Q-8 0 42 30M-46 70Q0 110 48 66" stroke="#6a5a5c" strokeWidth={6} fill="none" />
    <path d="M34 -146Q96 -96 60 12" stroke="#dfe5ec" strokeWidth={12} fill="none" />
    <path d="M-60 -128Q-104 -80 -100 0M-20 -142Q-50 -80 -48 -8" stroke="#6a5a5c" strokeWidth={5} fill="none" />
    <circle cx={-116} cy={62} r={11} fill="#fff" />
    <circle cx={116} cy={62} r={11} fill="#fff" />
  </g>
);

/* ---- clouds, keys, locks, doors ---- */
/** a cloud about 200 wide and 124 tall, centred on 0, 0. It is the shape of the lock on her door */
export const CLOUD = 'M-70 46Q-104 44 -102 14Q-100 -12 -72 -14Q-68 -46 -36 -48Q-18 -66 8 -60Q34 -62 46 -38Q80 -42 84 -10Q106 -4 102 20Q98 46 70 46Z';
export const Cloudy: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; look?: number; ly?: number; bow?: number; o?: number}> = ({t, x, y, s = 1, feel = 'calm', look = 0, ly = 0, bow = 0, o = 1}) => (
  <g transform={`translate(${x} ${y + sn(t, 3.7) * 5}) scale(${s}) rotate(${bow * 16})`} opacity={o}>
    <path d={CLOUD} fill="url(#qCloud)" stroke="#7d8fa5" strokeWidth={4} strokeLinejoin="round" />
    <path d="M-60 -2Q-52 -30 -26 -32M20 -42Q40 -36 40 -20" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
    <g transform={`translate(0 ${-4 + bow * 14})`}>
      <Eyes t={t} feel={feel} look={look} ly={ly} g={19} r={11} seed={6} />
    </g>
  </g>
);
export type Bow = 'cloud' | 'note' | 'hill' | 'biscuit' | 'plain' | 'umbrella' | 'sandwich' | 'cup' | 'drop';
/** a brass key lying on its side: the bow at 0, 0 and the teeth at the right, 200 long */
export const Key: React.FC<{x: number; y: number; s?: number; a?: number; bow?: Bow; o?: number}> = ({x, y, s = 1, a = 0, bow = 'plain', o = 1}) =>
  s <= 0 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      <path d="M38 -9H196Q204 -9 204 0Q204 9 196 9H190V36H174V9H160V28H144V9H38Z" fill="url(#qBrass)" stroke={INK} strokeWidth={4.5} />
      <rect x={52} y={-15} width={11} height={30} rx={4} fill="url(#qBrass)" stroke={INK} strokeWidth={3.6} />
      <circle r={48} fill="url(#qDome)" stroke={INK} strokeWidth={4.5} />
      <circle r={35} fill="#fffaf0" stroke="#b57a1e" strokeWidth={3} />
      <g transform={`rotate(${-a})`}>
        <Icon k={bow} />
      </g>
    </g>
  );
/** a small picture about 56 across, for keys, bubbles and hooks */
export const Icon: React.FC<{k: Bow; s?: number}> = ({k, s = 1}) => (
  <g transform={`scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
    {k === 'cloud' && <path d={CLOUD} transform="scale(.27) translate(0 6)" fill="url(#qCloud)" strokeWidth={11} />}
    {k === 'note' && (
      <g>
        <path d="M-9 14V-16L14 -20V9" fill="none" strokeWidth={5} />
        <ellipse cx={-15} cy={14} rx={8} ry={6.4} fill="#ee6a5a" />
        <ellipse cx={8} cy={9} rx={8} ry={6.4} fill="#ee6a5a" />
      </g>
    )}
    {k === 'hill' && (
      <g>
        <path d="M-27 16Q-14 -16 -2 4Q10 -24 27 16Z" fill="#6cc08b" />
        <circle cx={14} cy={-17} r={6} fill="#ffd23a" />
      </g>
    )}
    {k === 'biscuit' && (
      <g>
        <circle r={22} fill="url(#qBiscuit)" />
        {[[-8, -8], [8, -6], [0, 8], [-11, 6], [12, 9]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.4} fill="#7a431a" stroke="none" />
        ))}
      </g>
    )}
    {k === 'umbrella' && (
      <g>
        <path d="M0 -20V16Q0 24 8 22" fill="none" strokeWidth={4} />
        <path d="M-26 0Q-24 -24 0 -24Q24 -24 26 0Q17 -7 9 0Q0 -7 -9 0Q-17 -7 -26 0Z" fill="#ee6a5a" />
      </g>
    )}
    {k === 'sandwich' && (
      <g>
        <path d="M-24 12L0 -20L24 12Z" fill="#fff1d2" />
        <path d="M-24 12H24V18H-24Z" fill="#e9b267" />
        <path d="M-20 6Q-10 0 0 6Q10 12 20 6" stroke="#4fae6a" strokeWidth={5} fill="none" />
      </g>
    )}
    {k === 'cup' && (
      <g>
        <path d="M14 -6Q28 -8 24 4Q20 10 12 9" fill="none" strokeWidth={5} />
        <path d="M-18 -10H16V8Q14 18 0 18Q-16 18 -18 8Z" fill="#8fd0f2" />
      </g>
    )}
    {k === 'drop' && <path d="M0-26C10-9 16 0 16 8A16 16 0 0 1-16 8C-16 0-10-9 0-26Z" fill="url(#qWater)" />}
  </g>
);
/** the door at the very end of the corridor. The wall fills the far end of the painting; open 0..1 swings the door inwards. Middle of the lock = LOCK */
export const LOCK: P = [1062, 560];
export const EndDoor: React.FC<{t: number; open?: number; jolt?: number; glow?: number; plate?: string; lamps?: boolean}> = ({t, open = 0, jolt = 0, glow = 0, plate = '?', lamps = true}) => {
  const W = 300,
    X = 810,
    Y = 190,
    H = 690,
    k = 1 - open * 0.78,
    sk = open * 70;
  return (
    <g strokeLinejoin="round">
      <rect x={478} y={30} width={964} height={872} fill="url(#qWall)" />
      <path d="M478 30V902M1442 30V902" stroke="#b9ada0" strokeWidth={4} />
      <rect x={478} y={30} width={964} height={36} fill="#e2d9cc" stroke="#a89c8e" strokeWidth={3} />
      <rect x={478} y={846} width={964} height={56} fill="#efe8dd" stroke="#a89c8e" strokeWidth={3} />
      {[530, 1190].map((x) => (
        <g key={x} fill="none" stroke="#c9beb0" strokeWidth={4}>
          <rect x={x} y={130} width={200} height={430} rx={4} />
          <rect x={x} y={610} width={200} height={196} rx={4} />
        </g>
      ))}
      {(lamps ? [630, 1290] : []).map((x) => (
        <g key={x} stroke={INK} strokeWidth={3}>
          <circle cx={x} cy={330} r={120} fill="#fff2b8" opacity=".5" stroke="none" />
          <rect x={x - 13} y={276} width={26} height={104} rx={13} fill="#fffdf0" />
          <rect x={x - 19} y={318} width={38} height={20} rx={7} fill="url(#qBrass)" />
        </g>
      ))}
      <rect x={X - 44} y={Y - 46} width={W + 88} height={H + 58} rx={6} fill="#fffdf8" stroke={INK} strokeWidth={4} />
      <rect x={X - 20} y={Y - 22} width={W + 40} height={H + 34} fill="#efe6d8" stroke="#a89c8e" strokeWidth={3} />
      <clipPath id="edoor">
        <rect x={X} y={Y} width={W} height={H + 12} />
      </clipPath>
      <g clipPath="url(#edoor)">
        <Pic id="suite" x={X - 420} y={Y - 30} w={1330} />
        <rect x={X} y={Y} width={W} height={H + 12} fill="#fff" opacity={0.35 * (1 - open)} />
      </g>
      <g transform={`translate(${X} ${Y}) translate(${Math.sin(t * 70) * jolt * 5} 0)`}>
        <path d={`M0 0L${W * k} ${sk * 0.45}V${H + 12 - sk * 0.5}L0 ${H + 12}Z`} fill="url(#qDoor)" stroke={INK} strokeWidth={5} />
        <g transform={`matrix(${k} ${(sk * 0.45) / W} 0 1 0 0)`}>
          {[[40, 50, 220, 250], [40, 470, 220, 170]].map(([x, y, w, h], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} rx={5} fill="#196441" stroke="#0f4a30" strokeWidth={5} />
              <rect x={x + 16} y={y + 16} width={w - 32} height={h - 32} rx={4} fill="#2b8a5d" stroke="#49a97b" strokeWidth={4} />
            </g>
          ))}
          <ellipse cx={150} cy={176} rx={62} ry={40} fill="url(#qDome)" stroke={INK} strokeWidth={4} />
          <Txt x={150} y={176 + (plate.length > 1 ? 11 : 20)} s={plate.length > 1 ? 30 : 56} c={INK}>
            {plate}
          </Txt>
          <rect x={214} y={318} width={76} height={132} rx={16} fill="url(#qBrassH)" stroke={INK} strokeWidth={4.5} />
          <circle cx={252} cy={424} r={15} fill="url(#qDome)" stroke={INK} strokeWidth={4} />
          <g transform="translate(252 370) scale(.3)">
            <path d={CLOUD} fill={glow > 0 ? '#ffffff' : '#3a2a30'} stroke="#7a5212" strokeWidth={12} />
          </g>
        </g>
      </g>
    </g>
  );
};
/** the three painted doors of the corridor that can open: the quads are read off work/check/place_corridor.jpg */
const DOORS = {
  left: {q: [[74, 92], [262, 192], [262, 1016], [74, 1096]], dir: 1},
  right: {q: [[1846, 82], [1658, 192], [1658, 1016], [1846, 1096]], dir: -1},
  far: {q: [[1410, 340], [1312, 390], [1312, 826], [1410, 872]], dir: -1},
  near: {q: [[560, 348], [606, 382], [606, 802], [560, 822]], dir: 1},
} as const;
export const SideDoor: React.FC<{which: keyof typeof DOORS; open: number; children?: any}> = ({which, open, children}) => {
  if (open <= 0) return null;
  const {q} = DOORS[which],
    p = (i: number) => q[i].join(' '),
    id = 'sd' + which,
    [a, b, c, d] = q,
    L = (i: number, j: number, k: number) => [mix(q[i][0], q[j][0], k), mix(q[i][1], q[j][1], k)].join(' '),
    k = 1 - open * 0.8;
  return (
    <g strokeLinejoin="round">
      <clipPath id={id}>
        <path d={`M${p(0)}L${p(1)}L${p(2)}L${p(3)}Z`} />
      </clipPath>
      <path d={`M${p(0)}L${p(1)}L${p(2)}L${p(3)}Z`} fill="#fff3c9" stroke={INK} strokeWidth={5} />
      <g clipPath={`url(#${id})`}>
        <path d={`M${a[0]} ${mix(a[1], d[1], 0.86)}L${b[0]} ${mix(b[1], c[1], 0.86)}L${p(2)}L${p(3)}Z`} fill="#e6c79a" />
        <circle cx={(a[0] + b[0]) / 2} cy={mix(a[1], d[1], 0.3)} r={Math.abs(a[0] - b[0]) * 0.8} fill="#fff" opacity=".7" />
        {children}
      </g>
      <path d={`M${p(1)}L${L(1, 0, k)}L${L(2, 3, k)}L${p(2)}Z`} fill="url(#qDoor)" stroke={INK} strokeWidth={5} opacity={k > 0.02 ? 1 : 0} />
    </g>
  );
};
/** the brass lift */
export const Lift: React.FC<{t: number; x: number; y: number; s?: number; shut: number; floor: string; children?: any}> = ({t, x, y, s = 1, shut, floor, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-90 -640V-1600M90 -640V-1600" stroke={INK} strokeWidth={12} />
    <path d="M-90 -640V-1600M90 -640V-1600" stroke="#c9d3dc" strokeWidth={6} />
    <path d="M-250 -580Q0 -720 250 -580Z" fill="url(#qBrass)" stroke={INK} strokeWidth={6} />
    <rect x={-250} y={-586} width={500} height={600} rx={12} fill="url(#qBrassH)" stroke={INK} strokeWidth={6} />
    <rect x={-214} y={-540} width={428} height={536} fill="#fdf3dc" stroke={INK} strokeWidth={5} />
    <rect x={-214} y={-540} width={428} height={330} fill="#cfeadb" />
    <path d="M-214 -210H214M-107 -540V-210M0 -540V-210M107 -540V-210" stroke="#9fd0b6" strokeWidth={5} />
    {children}
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * mix(214, 107, shut)} 0) scale(${mix(0.12, 1, shut)} 1)`}>
        {[...Array(6)].map((_, i) => (
          <g key={i}>
            <path d={`M${-100 + i * 40} -540V-4`} stroke={INK} strokeWidth={9} />
            <path d={`M${-100 + i * 40} -540V-4`} stroke="#eebb4a" strokeWidth={4.5} />
          </g>
        ))}
        {[...Array(5)].map((_, r) =>
          [...Array(5)].map((_, i) => <path key={r + '-' + i} d={`M${-100 + i * 40} ${-540 + r * 108}l40 108m-40 0l40 -108`} stroke="#b57a1e" strokeWidth={3} />),
        )}
      </g>
    ))}
    <rect x={-262} y={-6} width={524} height={30} rx={8} fill="url(#qGreen)" stroke={INK} strokeWidth={5} />
    <rect x={-86} y={-654} width={172} height={78} rx={16} fill="#fffdf4" stroke={INK} strokeWidth={5} />
    <Txt x={0} y={-596} s={56} c="#d23b2c">
      {floor}
    </Txt>
  </g>
);

/* ---- everything you see and hear: small noisy things with legs ---- */
export const Bit: React.FC<{t: number; x: number; y: number; s?: number; k: number; seed?: number; a?: number; feel?: Feel}> = ({t, x, y, s = 1, k, seed = 0, a = 0, feel}) => {
  if (s <= 0) return null;
  const ph = (t * 2.6 + rnd(seed)) * Math.PI * 2,
    hop = Math.abs(Math.sin(ph)) * 12,
    c = ['#ff8a75', '#ffd45c', '#8fd0f2', '#f58fb8', '#a9e2c0', '#cdb8f0'][Math.floor(rnd(seed * 3.7) * 6)];
  const f = (yy: number) => (
    <g transform={`translate(0 ${yy})`}>
      <Eyes t={t} feel={feel || (rnd(seed * 2) > 0.5 ? 'joy' : 'shock')} g={11} r={7} seed={seed} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + Math.sin(ph) * 5}) scale(${s})`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={30} ry={5} fill="#4b3a55" opacity=".2" stroke="none" />
      <path d={`M-10 ${-26 - hop}L${-12 + Math.sin(ph) * 10} -2M10 ${-26 - hop}L${12 - Math.sin(ph) * 10} -2`} strokeWidth={6} fill="none" />
      <g transform={`translate(0 ${-hop})`}>
        {k === 0 && (
          <g>
            <path d="M22 -34V-116Q40 -108 44 -86" fill="none" strokeWidth={7} />
            <ellipse cx={0} cy={-38} rx={30} ry={24} fill={c} />
            {f(-42)}
          </g>
        )}
        {k === 1 && (
          <g>
            <path d="M-14 -36H14V-20H-14Z" fill="url(#qSilver)" />
            <path d="M-14 -36Q-16 -50 -30 -60A36 36 0 1 1 30 -60Q16 -50 14 -36Z" fill="#ffe98a" />
            {f(-80)}
          </g>
        )}
        {k === 2 && (
          <g>
            <path d="M-46 -66Q-20 -62 -8 -58Q20 -56 40 -88V-16Q20 -44 -8 -42Q-20 -40 -46 -36Z" fill="url(#qBrass)" />
            <circle cx={-46} cy={-51} r={17} fill="#e25c4a" />
            {f(-56)}
          </g>
        )}
        {k === 3 && (
          <g>
            <path d="M-26 -104H16V-56L42 -36Q48 -18 28 -18H-4Q-26 -20 -26 -44Z" fill="#ff9fc4" />
            <path d="M-26 -104H16V-88H-26Z" fill="#fff" />
            <path d="M-26 -72H16M-26 -60H14" stroke="#fff" strokeWidth={6} />
            {f(-46)}
          </g>
        )}
        {k === 4 && (
          <g>
            <path d="M-24 -56L0 -10L24 -56Z" fill="#e9b267" />
            <path d="M-32 -56Q-34 -104 0 -106Q34 -104 32 -56Q16 -44 0 -56Q-16 -44 -32 -56Z" fill="#ffd7e4" />
            <circle cy={-108} r={9} fill="#e25c4a" />
            {f(-78)}
          </g>
        )}
        {k === 5 && (
          <g>
            <path d={`M-28 -60Q-66 ${-84 + Math.sin(ph) * 20} -72 ${-48 + Math.sin(ph) * 20}Q-50 -44 -26 -44Z`} fill="#6fb6e0" />
            <ellipse cy={-54} rx={34} ry={32} fill="#8fd0f2" />
            <path d="M30 -56L50 -50L30 -44Z" fill="#ffb347" />
            {f(-62)}
          </g>
        )}
        {k === 6 && (
          <g>
            <path d="M28 -66Q54 -68 48 -46Q42 -36 26 -38" fill="none" strokeWidth={8} />
            <path d="M-34 -80H32V-42Q28 -20 0 -20Q-30 -20 -34 -42Z" fill="#fff" />
            <path d="M-34 -80H32V-70H-34Z" fill={c} />
            {f(-54)}
          </g>
        )}
        {k === 7 && (
          <g>
            <path d="M-44 -22Q-40 -70 0 -70Q40 -70 44 -22Z" fill="#e25c4a" />
            <path d={`M-52 -70Q-52 -98 0 -98Q52 -98 52 -70L30 -66Q26 -82 0 -82Q-26 -82 -30 -66Z`} fill="#e25c4a" transform={`rotate(${Math.sin(t * 40 + seed) * 5} 0 -80)`} />
            {f(-46)}
          </g>
        )}
        {k === 8 && (
          <g>
            <path d="M0 -118Q48 -80 30 -34Q0 -8 -30 -34Q-48 -80 0 -118Z" fill="#8fd18f" />
            <path d="M0 -110V-30" stroke="#4f9a5a" strokeWidth={4} />
            {f(-64)}
          </g>
        )}
        {k === 9 && (
          <g>
            <circle cy={-60} r={40} fill={c} />
            <path d="M-6 -20L0 -26L6 -20Z" fill={c} />
            <ellipse cx={-14} cy={-78} rx={8} ry={12} fill="#fff" opacity=".7" stroke="none" transform="rotate(24 -14 -78)" />
            {f(-62)}
          </g>
        )}
      </g>
    </g>
  );
};

/* ---- the biscuit who was in an advertisement ---- */
export const Biscuit: React.FC<{t: number; x: number; y: number; s?: number; dance?: number}> = ({t, x, y, s = 1, dance = 1}) => {
  const b = Math.abs(sn(t, 1.07)) * 22 * dance,
    r = sn(t, 1.07, 0.1) * 9 * dance;
  const sc = [...Array(22)].map((_, i) => {
    const g = (i / 22) * Math.PI * 2;
    return `${i ? 'Q' + Math.cos(g - 0.143) * 122 + ' ' + Math.sin(g - 0.143) * 122 + ' ' : 'M'}${Math.cos(g) * 108} ${Math.sin(g) * 108}`;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={4} rx={112} ry={14} fill="#4b3a55" opacity=".25" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 36} ${-60 - b}Q${d * 60} -40 ${d * (46 + r)} -10`} stroke={INK} strokeWidth={13} fill="none" />
          <path d={`M${d * (46 + r) - 18} 2Q${d * (46 + r) - 18} -20 ${d * (46 + r) + 6} -20Q${d * (46 + r) + 30} -16 ${d * (46 + r) + 30} 2Z`} fill="#d8503f" stroke={INK} strokeWidth={5} />
        </g>
      ))}
      <g transform={`translate(0 ${-166 - b}) rotate(${r})`}>
        <path d="M-90 -60Q-190 60 -150 190Q-60 150 0 160Q60 150 150 190Q190 60 90 -60Z" fill="#d8503f" stroke={INK} strokeWidth={6} />
        <path d="M-150 190Q-60 150 0 160Q60 150 150 190L144 166Q60 126 0 136Q-60 126 -144 166Z" fill="#fff" stroke={INK} strokeWidth={5} />
        <path d={sc.join('') + 'Z'} fill="url(#qBiscuit)" stroke="#7a431a" strokeWidth={7} />
        <circle r={86} fill="none" stroke="#c58a40" strokeWidth={5} strokeDasharray="5 13" />
        {[-58, -20, 20, 58].map((q) => [-64, 62].map((w) => <circle key={q + '-' + w} cx={q} cy={w} r={5} fill="#a5672a" />))}
        <g transform="translate(0 -14)">
          <Eyes t={t} feel="joy" g={30} r={19} seed={2} ink="#5a2e12" />
        </g>
        <path d="M-52 -96L-62 -160L-26 -128L0 -172L26 -128L62 -160L52 -96Q0 -112 -52 -96Z" fill="url(#qBrass)" stroke={INK} strokeWidth={6} />
        {[-26, 0, 26].map((q, i) => (
          <circle key={q} cx={q} cy={-114 - (i === 1 ? 3 : 0)} r={7} fill={['#ee6a5a', '#4bb7e6', '#5fc98a'][i]} stroke={INK} strokeWidth={3} />
        ))}
        {[-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${d * 106} 10Q${d * 150} ${10 - 40 * dance} ${d * 168} ${-50 + sn(t, 0.53, d * 0.2) * 24}`} stroke={INK} strokeWidth={12} fill="none" />
            <circle cx={d * 168} cy={-50 + sn(t, 0.53, d * 0.2) * 24} r={17} fill="#fff" stroke={INK} strokeWidth={5} />
          </g>
        ))}
      </g>
    </g>
  );
};
/** the first suspect: an hourglass in a hat */
export const Hourglass: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; look?: number; go?: number; q?: number; bag?: boolean}> = ({t, x, y, s = 1, feel = 'sly', look = 0, go = 0, q = 0.5, bag}) => {
  const ph = t * 1.7 * Math.PI * 2,
    b = Math.abs(Math.sin(ph)) * 8 * go;
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(ph) * 3 * go}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={3} rx={88} ry={11} fill="#4b3a55" opacity=".22" stroke="none" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 28} ${-36 - b}L${d * 30 + Math.sin(ph) * d * 14 * go} -8`} strokeWidth={10} />
          <path d={`M${d * 30 + Math.sin(ph) * d * 14 * go - 12} 0q0 -14 14 -14q18 2 18 14z`} fill="#6d4630" />
        </g>
      ))}
      <g transform={`translate(0 ${-b})`}>
        <path d="M-60 -256Q-62 -190 -14 -150Q-62 -110 -60 -48H60Q62 -110 14 -150Q62 -190 60 -256Z" fill="#e8f8ff" fillOpacity=".9" />
        <path d={`M${-54 + q * 16} ${-236 + q * 44}Q0 ${-226 + q * 44} ${54 - q * 16} ${-236 + q * 44}Q48 -186 10 -152H-10Q-48 -186 ${-54 + q * 16} ${-236 + q * 44}Z`} fill="#ffcf5e" stroke="none" />
        <path d={`M-54 -52Q-52 ${-72 - q * 26} 0 ${-86 - q * 30}Q52 ${-72 - q * 26} 54 -52Z`} fill="#ffcf5e" stroke="none" />
        <path d="M0 -150V-80" stroke="#f0b23a" strokeWidth={5} strokeDasharray="5 7" strokeDashoffset={-t * 40} />
        <path d="M-46 -240Q-44 -198 -18 -172" stroke="#fff" strokeWidth={9} fill="none" />
        {[-262, -42].map((yy) => (
          <rect key={yy} x={-76} y={yy - 8} width={152} height={24} rx={8} fill="url(#qBrassH)" />
        ))}
        <g transform="translate(0 -206)">
          <Eyes t={t} feel={feel} look={look} g={20} r={12} seed={1} />
        </g>
        <path d="M-84 -276Q0 -298 84 -276Q50 -262 0 -264Q-50 -262 -84 -276Z" fill="#7a5a48" />
        <path d="M-50 -278Q-48 -340 0 -334Q48 -340 50 -278Q0 -292 -50 -278Z" fill="#7a5a48" />
        <path d="M-50 -284Q0 -298 50 -284V-296Q0 -308 -49 -296Z" fill="#d8503f" />
        {[-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${d * 34} -150Q${d * 84} -146 ${d * 86} ${-100 + sn(t, 2, d * 0.2) * 4}`} strokeWidth={8} fill="none" />
            <circle cx={d * 86} cy={-98 + sn(t, 2, d * 0.2) * 4} r={11} fill="#fff" />
            {bag && d > 0 && (
              <g transform="translate(86 -88)">
                <path d="M-8 0Q-34 40 -26 58Q0 68 26 58Q34 40 8 0Z" fill="#ffe3a0" />
                <g stroke="none">
                  <Txt x={0} y={46} s={20} c={INK}>
                    sand
                  </Txt>
                </g>
              </g>
            )}
          </g>
        ))}
      </g>
    </g>
  );
};
/** a textbook, asleep. sn = 0..1 how far it breathes in is worked out from t */
export const Snorer: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const b = 0.5 + 0.5 * sn(t, 1.7);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-240 -40Q-240 -92 -180 -92H-60Q-30 -92 -30 -40Z" fill="#fff" />
      <path d={`M-150 -20L-160 ${-190 - b * 8}Q-80 ${-226 - b * 14} 0 ${-190 - b * 6}Q80 ${-226 - b * 14} 160 ${-190 - b * 8}L150 -20Q80 -50 0 -20Q-80 -50 -150 -20Z`} fill="#fffaf0" />
      <path d={`M0 -20V${-190 - b * 6}`} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M28 ${-160 + i * 26}Q80 ${-184 + i * 26 - b * 8} 132 ${-160 + i * 26}`} stroke="#b9c3cf" strokeWidth={5} fill="none" />
      ))}
      <g transform={`translate(-80 ${-128 - b * 6}) rotate(-3)`}>
        <Eyes t={0} feel="sleep" g={24} r={15} mouth={false} />
        <ellipse cy={34} rx={8 + b * 8} ry={8 + b * 11} fill="#a63a4a" />
      </g>
      <path d="M-160 -196Q-150 -300 -60 -280Q-20 -270 10 -236Q22 -262 40 -262" stroke={INK} strokeWidth={5} fill="none" />
      <path d="M-164 -186Q-150 -300 -60 -286Q0 -272 26 -240Q0 -228 -4 -190Q-84 -224 -164 -186Z" fill="#8fd0f2" />
      <circle cx={34} cy={-232} r={18} fill="#fff" />
      <path d="M-250 0Q-250 -48 -190 -50H190Q250 -48 250 0Q250 50 190 50H-190Q-250 50 -250 0Z" fill="#cdb8f0" />
      {[-160, -80, 0, 80, 160].map((q, i) => (
        <circle key={q} cx={q} cy={i % 2 ? 20 : -10} r={11} fill="#fff" stroke="none" opacity=".8" />
      ))}
      {[0, 1, 2].map((i) => {
        const q = (t * 0.5 + i / 3) % 1;
        return (
          <g key={i} stroke="none">
          <Txt x={-40 + q * 170} y={-300 - q * 130 + sn(t, 1.6, i / 3) * 10} s={50 + q * 60} c="#6a5fb0" o={Math.sin(q * Math.PI)}>
            Z
          </Txt>
          </g>
        );
      })}
    </g>
  );
};
/** a folder with a file on the suspect */
export const File_: React.FC<{t: number; x: number; y: number; s?: number; a?: number; hole: number; children?: any}> = ({x, y, s = 1, a = 0, hole, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-300 -220H-90L-60 -190H300V230H-300Z" fill="#e8b766" stroke={INK} strokeWidth={6} />
    <rect x={-262} y={-174} width={524} height={374} fill="#fffdf4" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={20} y={-120 + i * 44} width={[200, 170, 210, 120][i]} height={13} rx={6} fill="#c8d2dc" />
    ))}
    {children}
    {hole > 0 && (
      <g>
        <circle cx={120} cy={70} r={92 * hole} fill="#eaf6fb" stroke={INK} strokeWidth={6} />
        <circle cx={114} cy={64} r={92 * hole} fill="none" stroke="#c9b48a" strokeWidth={5} opacity=".7" />
      </g>
    )}
  </g>
);
/** a boy's suitcase, with stickers; the handle is at x, y */
export const Case: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-30 30V6Q-30 -4 -20 -4H20Q30 -4 30 6V30" fill="none" strokeWidth={13} />
    <path d="M-30 30V6Q-30 -4 -20 -4H20Q30 -4 30 6V30" fill="none" stroke="#a5642f" strokeWidth={5} />
    <rect x={-105} y={26} width={210} height={146} rx={18} fill="#e59a52" />
    <rect x={-105} y={26} width={210} height={146} rx={18} fill="url(#qShade)" stroke="none" />
    <path d="M-62 26V172M62 26V172" strokeWidth={13} stroke="#8a4d22" />
    <rect x={-72} y={62} width={20} height={16} rx={4} fill="url(#qBrass)" strokeWidth={3} />
    <rect x={52} y={62} width={20} height={16} rx={4} fill="url(#qBrass)" strokeWidth={3} />
    <circle cx={-10} cy={76} r={24} fill="#8fd0f2" strokeWidth={3} transform="rotate(-12)" />
    <rect x={-30} y={112} width={58} height={34} rx={5} fill="#fff" strokeWidth={3} transform="rotate(8)" />
  </g>
);
/** his hand and sleeve, for the hug seen from close by: it pats at x, y */
export const Pat: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M60 -46Q190 -40 330 40L300 160Q170 70 56 46Z" fill="url(#qGreen)" />
    <path d="M44 -44L70 -46L66 48L40 44Z" fill="#fff" />
    <path d="M46 -34Q0 -52 -34 -40Q-74 -34 -84 -22Q-88 -12 -74 -10L-50 -12Q-92 -6 -98 4Q-98 14 -84 14L-52 8Q-90 20 -92 30Q-88 38 -76 36L-46 26Q-72 40 -70 48Q-62 54 -52 50Q-10 44 44 38Z" fill="#df9b68" />
  </g>
);
export const Umbrella: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flip?: number}> = ({x, y, s = 1, a = 0, flip = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0V-300" strokeWidth={13} />
    <path d="M0 0V-300" stroke="#e59a52" strokeWidth={5} />
    <path d="M0 0Q2 34 -20 30" fill="none" strokeWidth={12} />
    <g transform={`translate(0 -230) scale(1 ${1 - flip * 1.7})`}>
      <path d="M-190 0Q-170 -130 0 -140Q170 -130 190 0Q150 -34 112 0Q76 -36 38 0Q0 -36 -38 0Q-76 -36 -112 0Q-150 -34 -190 0Z" fill="#ee6a5a" />
      <path d="M0 -140Q-40 -90 -38 0Q0 -36 38 0Q40 -90 0 -140Z" fill="#fff" />
      <path d="M0 -140Q-110 -100 -112 0M0 -140Q110 -100 112 0" fill="none" strokeWidth={4} />
    </g>
  </g>
);
export const Sandwich: React.FC<{t: number; x: number; y: number; s?: number; a?: number; feel?: Feel}> = ({t, x, y, s = 1, a = 0, feel = 'sad'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-120 6Q0 26 120 6L104 34Q0 50 -104 34Z" fill="#e2a65a" />
    <path d="M-124 0Q-100 20 -76 2Q-50 22 -24 4Q0 24 26 4Q50 22 76 2Q100 20 124 0L112 -14H-112Z" fill="#6cc05f" />
    <path d="M-112 -12H112L100 -30H-100Z" fill="#ee6a5a" />
    <path d="M-116 -26Q-128 -34 -112 -48L-20 -150Q0 -168 20 -150L112 -48Q128 -34 116 -26Q0 -10 -116 -26Z" fill="#fff1d2" />
    <path d="M-104 -34L-14 -138Q0 -150 14 -138" stroke="#e2a65a" strokeWidth={8} fill="none" />
    <g transform="translate(0 -76)">
      <Eyes t={t} feel={feel} g={22} r={13} seed={5} />
    </g>
    {[...Array(6)].map((_, i) => {
      const q = (t * 0.8 + i * 0.29) % 1;
      return <Dropp key={i} x={-90 + i * 36} y={36 + q * 90} r={11 * Math.min(1, q * 5)} o={cl((1 - q) * 3)} />;
    })}
  </g>
);
/** glitter round a thing */
export const Shine: React.FC<{t: number; x: number; y: number; r: number; n?: number; c?: string}> = ({t, x, y, r, n = 7, c = '#fff'}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const g = (i / n) * Math.PI * 2 + t * 0.4;
      return <Spark key={i} x={x + Math.cos(g) * r * (0.8 + 0.3 * rnd(i))} y={y + Math.sin(g) * r * (0.7 + 0.3 * rnd(i * 3))} r={24 * Math.abs(sn(t, 1.4, i / n))} c={c} />;
    })}
  </g>
);
/** a snapshot with a white edge; children are drawn in 0..w, 0..h */
export const Snap: React.FC<{id: string; x: number; y: number; w: number; h: number; a?: number; s?: number; children: any}> = ({id, x, y, w, h, a = 0, s = 1, children}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <rect x={-w / 2 - 20} y={-h / 2 - 12} width={w + 56} height={h + 74} rx={6} fill="#4b3a55" opacity=".2" />
      <rect x={-w / 2 - 28} y={-h / 2 - 28} width={w + 56} height={h + 84} rx={6} fill="#fffef9" stroke={INK} strokeWidth={4} />
      <clipPath id={id}>
        <rect width={w} height={h} />
      </clipPath>
      <g transform={`translate(${-w / 2} ${-h / 2})`} clipPath={`url(#${id})`}>
        {children}
      </g>
    </g>
  );
/** a soft puff of air */
export const Poof: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; seed?: number}> = ({t, a, x, y, r = 110, n = 11, seed = 0}) => {
  const p = (t - a) / 0.8;
  if (p < 0 || p > 1) return null;
  const e = 1 - (1 - p) ** 3;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = (Math.PI * 2 * i) / n + rnd(i + seed);
        return <circle key={i} cx={x + Math.cos(g) * r * e * (0.5 + 0.6 * rnd(i * 3 + seed))} cy={y + Math.sin(g) * r * 0.75 * e * (0.5 + 0.6 * rnd(i * 4 + seed)) - e * r * 0.15} r={r * (0.25 + 0.4 * e) * (0.6 + rnd(i * 5 + seed) * 0.6)} fill="url(#qPuff)" opacity={(1 - p) ** 1.4 * 0.9} />;
      })}
    </g>
  );
};
/** a hotel bed seen from the side; the pillow is at the left. x, y = the floor under its middle; children lie at 0, 0 = on the mattress */
export const Bed: React.FC<{x: number; y: number; s?: number; c?: string; children?: any}> = ({x, y, s = 1, c = LILAC, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-150 0V-126Q-150 -140 -138 -140Q-126 -140 -126 -126V0ZM134 0V-86Q134 -98 146 -98Q156 -98 156 -86V0Z" fill="url(#qBrass)" />
    <rect x={-128} y={-46} width={264} height={26} fill="#fff" />
    <path d="M-122 -48Q-124 -78 -92 -78H-60Q-38 -76 -40 -48Z" fill="#fff" />
    <g transform="translate(0 -46)">{children}</g>
    <path d="M-36 -20V-60Q-34 -84 0 -84H108Q136 -82 136 -58V-20Z" fill={c} />
    <path d="M-36 -20V-60Q-34 -84 0 -84H12Q-12 -78 -12 -56V-20Z" fill="#fff" />
    {[30, 66, 102].map((q, i) => (
      <circle key={q} cx={q} cy={i % 2 ? -40 : -60} r={6} fill="#fff" opacity=".7" stroke="none" />
    ))}
  </g>
);
/** a kitchen timer: n seconds left out of 30 */
export const Timer: React.FC<{t: number; x: number; y: number; s?: number; n: number}> = ({t, x, y, s = 1, n}) => {
  const g = (n / 30) * Math.PI * 2,
    R = 74;
  return (
    <g transform={`translate(${x} ${y}) rotate(${n < 10 ? sn(t, 0.14) * 3 : 0}) scale(${s})`} strokeLinejoin="round">
      <rect x={-15} y={-128} width={30} height={30} rx={6} fill="url(#qBrass)" stroke={INK} strokeWidth={5} />
      <circle r={104} fill="#e6503f" stroke={INK} strokeWidth={6} />
      <circle r={86} fill="#fffdf4" stroke={INK} strokeWidth={4} />
      {n > 29.9 ? <circle r={R} fill="#ffd45c" /> : n > 0.1 && <path d={`M0 0V${-R}A${R} ${R} 0 ${n > 15 ? 1 : 0} 0 ${-Math.sin(g) * R} ${-Math.cos(g) * R}Z`} fill={n < 10 ? '#ff8f7d' : '#ffd45c'} />}
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-3} y={-83} width={6} height={i % 3 ? 8 : 14} rx={2} fill={NAVY} transform={`rotate(${i * 30})`} />
      ))}
      <Txt x={0} y={26} s={72} c={NAVY}>
        {Math.ceil(n)}
      </Txt>
    </g>
  );
};
/** a brain with a face and no lift */
export const Brain: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel}> = ({t, x, y, s = 1, feel = 'calm'}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.2) * 6}) rotate(${sn(t, 3) * 3}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M30 84Q36 128 66 138L92 130Q84 104 88 76Z" fill="#f0a08f" />
    <path d="M-150 26Q-176 -14 -146 -46Q-150 -94 -100 -100Q-74 -140 -30 -122Q8 -146 46 -118Q96 -126 112 -84Q156 -70 150 -24Q174 14 140 44Q134 88 86 84Q56 104 20 84Q-20 104 -52 80Q-100 92 -116 60Q-146 56 -150 26Z" fill="#ffb9ab" />
    <path d="M-100 -100Q-76 -84 -84 -60M-30 -122Q-14 -98 -34 -82Q-52 -70 -40 -52M46 -118Q28 -98 48 -82M112 -84Q82 -88 78 -62M-150 26Q-120 34 -108 14M150 -24Q120 -26 112 -4M-52 80Q-50 58 -72 54M20 84Q10 62 32 54M86 84Q80 64 100 52" fill="none" stroke="#d9786c" strokeWidth={8} />
    <g transform="translate(0 -14)">
      <Eyes t={t} feel={feel} g={34} r={19} seed={7} />
    </g>
  </g>
);
/** a marigold garland along a path of points */
export const Garland: React.FC<{pts: P[]; r?: number}> = ({pts, r = 26}) => (
  <g stroke={INK} strokeWidth={3} strokeLinejoin="round">
    {pts.map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${i * 37}) scale(${r / 26})`}>
        <path d={[...Array(10)].map((_, j) => { const g = (j / 10) * Math.PI * 2; return `${j ? 'Q' + Math.cos(g - 0.31) * 33 + ' ' + Math.sin(g - 0.31) * 33 + ' ' : 'M'}${Math.cos(g) * 24} ${Math.sin(g) * 24}`; }).join('') + 'Q31 -10 24 0Z'} fill={i % 3 === 1 ? '#fff6d8' : i % 3 ? '#ffb52e' : '#ff8a2e'} />
        <circle r={13} fill={i % 3 === 1 ? '#ffe07a' : '#ffcf5e'} strokeWidth={2} />
        <circle r={5} fill="#e98a1e" stroke="none" />
      </g>
    ))}
  </g>
);
export {kf, eio};
export type {Mood};
