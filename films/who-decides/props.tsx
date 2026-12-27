// The things of this film: the three lists and what lives in them, offices, the country, laws, sandwiches.
import React from 'react';
import {Layer, Place, back, cl, eio, eo, fontFamily, mix, mixc, pr, rnd, sn, type Mood, type View} from '@kit';
import {Face, BLU, COR, CREAM, Glow, INK, NAVY, SKIN, Txt, VIO, lin, popIn} from './cast';

const S = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export type Thing = 'shield' | 'globe' | 'bank' | 'coin' | 'police' | 'truck' | 'wheat' | 'school' | 'tree';
/** what pops out of the lists; about 150 across, centred on 0,0 */
export const Item: React.FC<{k: Thing; t: number; s?: number}> = ({k, t, s = 1}) => (
  <g transform={`scale(${s})`} {...S}>
    {k === 'shield' && (
      <g>
        <path d="M0 -78Q36 -58 68 -60Q74 26 0 80Q-74 26 -68 -60Q-36 -58 0 -78Z" fill="url(#gSteel)" />
        <path d="M0 -58Q28 -44 52 -44Q54 20 0 58Z" fill={VIO} stroke="none" />
        <path d="M0 -58Q-28 -44 -52 -44Q-54 20 0 58Z" fill="#a48be8" stroke="none" />
        <path d="M-24 0L-6 20L28 -22" fill="none" stroke="#fff" strokeWidth={13} />
      </g>
    )}
    {k === 'globe' && (
      <g>
        <path d="M-52 78H52L30 58H-30Z" fill="url(#gBrass)" />
        <path d="M44 -56A72 72 0 1 1 -40 54" fill="none" stroke="url(#gBrass)" strokeWidth={10} />
        <circle r={58} cy={-4} fill="url(#gSea)" />
        <g transform="translate(0 -4)" fill="#8ccf7a" strokeWidth={3}>
          <path d={`M${-34 + sn(t, 5) * 8} -34q22 -14 34 4q-6 20 -24 18q-18 -4 -10 -22Z`} />
          <path d={`M${2 + sn(t, 5) * 8} 4q28 -10 38 8q-8 30 -28 26q-22 -10 -10 -34Z`} />
        </g>
        <path d="M-30 -36Q-16 -54 6 -54" stroke="#fff" strokeWidth={7} fill="none" opacity=".8" />
      </g>
    )}
    {k === 'bank' && (
      <g>
        <rect x={-70} y={-62} width={140} height={128} rx={14} fill="url(#gSteel)" />
        <rect x={-56} y={-48} width={112} height={100} rx={9} fill="#b9b4d0" />
        <circle r={34} fill="url(#gBrassR)" />
        <g transform={`rotate(${t * 60})`} strokeWidth={8}>
          <path d="M-24 0H24M0 -24V24" stroke={INK} />
        </g>
        <circle r={8} fill="#fff" />
        <path d="M-48 66v14M48 66v14" strokeWidth={13} />
      </g>
    )}
    {k === 'coin' && <Coin r={66} />}
    {k === 'police' && (
      <g>
        <path d="M-66 0Q-84 -58 0 -66Q84 -58 66 0Z" fill="url(#gBlu)" />
        <path d="M-64 0H64V22Q0 34 -64 22Z" fill="#23365f" />
        <path d="M-60 24Q0 40 60 24Q58 54 0 56Q-58 54 -60 24Z" fill="#1c2742" />
        <path d="M0 -50L6 -36L21 -35L10 -25L13 -10L0 -18L-13 -10L-10 -25L-21 -35L-6 -36Z" fill="url(#gGold)" strokeWidth={3} />
        <g transform={`translate(56 60) rotate(${sn(t, 0.7) * 10})`}>
          <path d="M-22 -10H8V4A16 16 0 1 1 -8 2H-22Z" fill="url(#gGold)" strokeWidth={4} />
        </g>
      </g>
    )}
    {k === 'truck' && (
      <g transform={`translate(0 ${Math.abs(sn(t, 0.35)) * -3})`}>
        <rect x={-82} y={-54} width={100} height={84} rx={8} fill="url(#gBlu)" />
        <path d="M-74 -30H10M-74 -6H10" stroke="#fff" strokeWidth={5} opacity=".6" />
        <path d="M18 -28H54Q74 -20 78 6V30H18Z" fill="url(#gGold)" />
        <path d="M30 -16H50Q60 -10 63 4H30Z" fill="#dff3ff" strokeWidth={4} />
        <path d="M-86 32H82" strokeWidth={11} />
        {[-50, 48].map((x) => (
          <g key={x}>
            <circle cx={x} cy={38} r={20} fill="#3a3648" />
            <circle cx={x} cy={38} r={8} fill="#fff" />
          </g>
        ))}
        <circle cx={-52} cy={-68} r={15} fill="url(#gRed)" />
        <circle cx={-24} cy={-68} r={15} fill="url(#gPump)" />
        <circle cx={2} cy={-66} r={14} fill="url(#gRed)" />
      </g>
    )}
    {k === 'wheat' && (
      <g>
        {[-1, 0, 1].map((d) => (
          <g key={d} transform={`rotate(${d * 22 + sn(t, 2.2, d * 0.2) * 3} 0 74)`}>
            <path d="M0 74V-34" stroke={INK} strokeWidth={12} />
            <path d="M0 74V-34" stroke="#d99a2b" strokeWidth={6} />
            {[0, 1, 2, 3].map((i) => (
              <g key={i} strokeWidth={3.4} fill="url(#gGold)">
                <path d={`M0 ${-6 - i * 18}q-24 -4 -20 -26q20 4 20 26Z`} />
                <path d={`M0 ${-6 - i * 18}q24 -4 20 -26q-20 4 -20 26Z`} />
              </g>
            ))}
            <path d="M0 -62q-10 -14 0 -30q10 16 0 30Z" fill="url(#gGold)" strokeWidth={3.4} />
          </g>
        ))}
        <path d="M-24 34Q0 46 24 34L22 54Q0 62 -22 54Z" fill={COR} strokeWidth={4} />
      </g>
    )}
    {k === 'school' && (
      <g>
        <path d="M-70 40Q-34 22 0 40Q34 22 70 40V74Q34 58 0 74Q-34 58 -70 74Z" fill="#fff" />
        <path d="M0 40V74M-54 46Q-32 38 -12 48M54 46Q32 38 12 48" fill="none" strokeWidth={3} />
        <GradCap t={t} />
      </g>
    )}
    {k === 'tree' && (
      <g>
        <path d="M-12 78Q-6 30 -10 4H12Q8 30 16 78Z" fill="url(#gWood)" />
        <path d="M-60 -4Q-86 -32 -54 -50Q-50 -84 -10 -76Q16 -96 40 -70Q76 -64 64 -34Q80 -4 46 8Q18 24 -8 12Q-42 22 -60 -4Z" fill="url(#gLeaf)" />
        <path d="M-34 -28q9 9 18 0M4 -46q9 9 18 0M16 -12q9 9 18 0" fill="none" stroke="#3f7f48" strokeWidth={4} />
      </g>
    )}
  </g>
);
export const GradCap: React.FC<{t: number}> = ({t}) => (
  <g {...S}>
    <path d="M-40 -28V6Q0 26 40 6V-28Z" fill="#33467f" />
    <path d="M0 -70L82 -34L0 2L-82 -34Z" fill="#4a62a8" />
    <path d={`M0 -34Q48 -30 58 -14V${16}`} fill="none" stroke="url(#gGold)" strokeWidth={6} />
    <path d={`M50 14h16l${4 + sn(t, 1) * 4} 28h-24Z`} fill="url(#gGold)" strokeWidth={3.4} />
  </g>
);
/** a coin with the rupee letter drawn by hand */
export const Coin: React.FC<{r: number; c?: string}> = ({r, c}) => (
  <g transform={`scale(${r / 66})`} {...S}>
    <ellipse cx={5} cy={6} rx={66} ry={66} fill="#b9782a" />
    <circle r={66} fill={c ?? 'url(#gGoldR)'} />
    <circle r={52} fill="none" strokeWidth={3.4} opacity=".7" />
    <path d="M-24 -30H26M-24 -12H26M-24 -30H-8Q18 -30 16 -12Q12 6 -20 6L14 36" fill="none" strokeWidth={9} />
    <path d="M-44 -30Q-28 -52 -4 -54" stroke="#fff" strokeWidth={7} fill="none" opacity=".85" />
  </g>
);

/* ---- a list: a tall roll of paper with a face, arms, and doors that things jump out of ---- */
export type Skin3 = 'vio' | 'blu' | 'cor' | 'both';
const COL: Record<Skin3, [string, string]> = {vio: ['url(#gVio)', '#5b3fae'], blu: ['url(#gBlu)', '#1f69b4'], cor: ['url(#gCor)', '#c33f31'], both: ['url(#gVio)', '#4b52b8']};
export type DoorT = {k: Thing; a: number; b?: number};
export const DH = 152;
/** x, y = the middle of the top roll. open = how far it is unrolled */
export const List: React.FC<{t: number; id: string; x: number; y: number; s?: number; c: Skin3; title: string; open: number; doors: DoorT[]; mood?: Mood; lx?: number; ly?: number; a?: number; out?: number; hold?: boolean; arms?: boolean}> = ({t, id, x, y, s = 1, c, title, open, doors, mood = 'happy2', lx = 0, ly = 0, a = 0, out = 215, hold, arms = true}) => {
  const [fill, deep] = COL[c],
    H = (236 + doors.length * DH + 24) * open,
    W = 330,
    two = c === 'both';
  const roll = (yy: number, k: number) => (
    <g transform={`translate(0 ${yy})`} {...S}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <rect x={d > 0 ? W / 2 + 18 : -W / 2 - 40} y={-10 * k} width={22} height={20 * k} fill="url(#gBrass)" />
          <circle cx={d * (W / 2 + 50)} r={19 * k} fill="url(#gBrassR)" />
        </g>
      ))}
      <rect x={-W / 2 - 20} y={-27 * k} width={W + 40} height={54 * k} rx={20 * k} fill={fill} />
      {two && <path d={`M4 ${-27 * k}H${W / 2}Q${W / 2 + 20} ${-27 * k} ${W / 2 + 20} 0Q${W / 2 + 20} ${27 * k} ${W / 2} ${27 * k}H4Z`} fill="url(#gBlu)" />}
      <path d={`M${-W / 2 + 6} ${-13 * k}H${W / 2 - 40}`} stroke="#fff" strokeWidth={7 * k} opacity=".4" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {arms && !hold && open > 0.2 &&
        [-1, 1].map((d) => (
          <g key={d} {...S} transform={`translate(${d * 150} 150) scale(${cl(open * 2.5 - 0.5)}) translate(${-d * 150} -150)`}>
            <path d={`M${d * 150} 150Q${d * 232} 170 ${d * 226} ${96 + sn(t, 1.6, d) * 12}`} fill="none" strokeWidth={17} />
            <path d={`M${d * 150} 150Q${d * 232} 170 ${d * 226} ${96 + sn(t, 1.6, d) * 12}`} fill="none" strokeWidth={8} stroke={d > 0 && two ? BLU : deep} />
            <circle cx={d * 226} cy={90 + sn(t, 1.6, d) * 12} r={20} fill="#fff" />
          </g>
        ))}
      <clipPath id={'li' + id}>
        <rect x={-700} y={0} width={1400} height={Math.max(1, H)} />
      </clipPath>
      <g clipPath={`url(#li${id})`}>
        <rect x={-W / 2} y={0} width={W} height={H} fill="url(#gPaper)" {...S} />
        {two ? (
          <g>
            {[...Array(12)].map((_, i) => (
              <path key={i} d={`M${-W / 2 + 3} ${i * 84 - 40}l22 -22v42l-22 22Z`} fill={i % 2 ? BLU : VIO} />
            ))}
            {[...Array(12)].map((_, i) => (
              <path key={i} d={`M${W / 2 - 25} ${i * 84 - 40}l22 -22v42l-22 22Z`} fill={i % 2 ? VIO : BLU} />
            ))}
          </g>
        ) : (
          <g fill={fill}>
            <rect x={-W / 2 + 3} y={0} width={20} height={H} />
            <rect x={W / 2 - 23} y={0} width={20} height={H} />
          </g>
        )}
        <g transform="translate(0 100)">
          <Face t={t} r={105} mood={mood} lx={lx} ly={ly} skin="#fff6e2" ink={NAVY} seed={title.length * 0.13} gap={0.42} />
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * 76} cy={24} rx={16} ry={10} fill={COR} opacity=".4" />
          ))}
        </g>
        <g transform="translate(0 186)">
          <rect x={-W / 2 + 25} y={-30} width={W - 50} height={56} rx={12} fill={two ? '#4d6fd0' : deep} stroke={INK} strokeWidth={4} />
          <text textAnchor="middle" y={13} fontFamily={fontFamily} fontWeight={800} fontSize={title.length > 12 ? 26 : 36} fill="#fff">
            {title}
          </text>
        </g>
        {doors.map((d, i) => (
          <g key={i} transform={`translate(0 ${236 + i * DH})`} {...S}>
            <rect x={-112} y={0} width={224} height={DH - 22} rx={12} fill={mixc('#e9dcff', '#cfe8ff', c === 'blu' ? 1 : c === 'both' ? 0.5 : 0)} />
          </g>
        ))}
      </g>
      {roll(0, 1)}
      {open > 0.02 && roll(H, 0.8)}
      {doors.map((d, i) => {
        const yy = 236 + i * DH;
        if (H < yy + DH - 30) return null;
        const o = popIn(t, d.a, 0.4) * (d.b ? 1 - pr(t, d.b, d.b + 0.25, eio) : 1),
          sd = i % 2 ? 1 : -1,
          ex = sd * out * o,
          ey = yy + 56 - 26 * o + sn(t, 1.5, i * 0.3) * 6 * o,
          w = 224 * Math.max(0.05, Math.cos(cl(o) * 1.35));
        return (
          <g key={i}>
            {/* the spring */}
            {o > 0.05 && <path d={`M0 ${yy + 70}${[...Array(9)].map((_, j) => `L${(ex * (j + 1)) / 9.6} ${mix(yy + 70, ey, (j + 1) / 9) + (j % 2 ? 17 : -17)}`).join('')}`} fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" />}
            {o > 0.05 && <path d={`M0 ${yy + 70}${[...Array(9)].map((_, j) => `L${(ex * (j + 1)) / 9.6} ${mix(yy + 70, ey, (j + 1) / 9) + (j % 2 ? 17 : -17)}`).join('')}`} fill="none" stroke="#d6d2e6" strokeWidth={4} strokeLinejoin="round" />}
            <g transform={`translate(${sd > 0 ? -112 : 112} ${yy}) scale(${sd > 0 ? 1 : -1} 1)`} {...S}>
              <path d={`M0 0H${w - 8}Q${w} 0 ${w} ${8 - o * 12}V${DH - 30 + o * 14}Q${w} ${DH - 22} ${w - 8} ${DH - 22}H0Z`} fill={two && i % 2 ? 'url(#gBlu)' : fill} />
              <circle cx={w * 0.84} cy={DH / 2 - 10} r={8} fill="url(#gBrassR)" strokeWidth={3} />
            </g>
            {o > 0.02 && (
              <g transform={`translate(${ex} ${ey}) scale(${o}) rotate(${sn(t, 1.7, i * 0.21) * 5})`}>
                <Item k={d.k} t={t} s={1.18} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ---- the three offices: same care, different size ---- */
/** x, y = middle of the bottom edge */
export const Office: React.FC<{t: number; k: 0 | 1 | 2; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; sq?: number; lit?: number}> = ({t, k, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, sq = 0, lit = 1}) => {
  const c = ['url(#gVio)', 'url(#gBlu)', 'url(#gCor)'][k],
    n = [6, 4, 2][k],
    W = [420, 330, 230][k],
    H = [170, 140, 120][k];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.1)})`} {...S}>
      <ellipse cy={3} rx={W * 0.6} ry={13} fill="#5a4580" opacity=".25" stroke="none" />
      <rect x={-W / 2 - 34} y={-20} width={W + 68} height={20} rx={4} fill="url(#gPaper)" />
      <rect x={-W / 2 - 16} y={-38} width={W + 32} height={20} rx={4} fill="url(#gPaper)" />
      <rect x={-W / 2} y={-38 - H} width={W} height={H} fill="#fff3df" />
      <rect x={-W / 2 + 8} y={-34 - H + 20} width={W - 16} height={H - 24} fill={mixc('#cfc4e6', '#ffe08a', lit * 0.75)} strokeWidth={0} />
      {[...Array(n)].map((_, i) => {
        const cx = -W / 2 + 24 + (i * (W - 48)) / (n - 1);
        return (
          <g key={i}>
            <rect x={cx - 15} y={-38 - H + 10} width={30} height={H - 10} fill="url(#gPaper)" />
            <path d={`M${cx - 4} ${-H - 10}V${-50}`} stroke="#dcc9a8" strokeWidth={4} />
            <rect x={cx - 20} y={-38 - H} width={40} height={14} rx={3} fill="url(#gPaper)" strokeWidth={4} />
          </g>
        );
      })}
      <path d={`M${-Math.min(34, W * 0.13)} -38V${-H * 0.62}Q0 ${-H * 0.86} ${Math.min(34, W * 0.13)} ${-H * 0.62}V-38Z`} fill={c} />
      {k === 0 ? (
        <g>
          <rect x={-W / 2 - 18} y={-62 - H} width={W + 36} height={26} rx={5} fill={c} />
          <path d={`M${-W / 2 - 6} ${-62 - H}L0 ${-188 - H}L${W / 2 + 6} ${-62 - H}Z`} fill="#fff3df" />
          <path d={`M${-W / 2 - 24} ${-62 - H}L0 ${-204 - H}L${W / 2 + 24} ${-62 - H}`} fill="none" stroke={INK} strokeWidth={22} />
          <path d={`M${-W / 2 - 24} ${-62 - H}L0 ${-204 - H}L${W / 2 + 24} ${-62 - H}`} fill="none" stroke="#8264d2" strokeWidth={12} />
        </g>
      ) : k === 1 ? (
        <g>
          <rect x={-W / 2 - 18} y={-62 - H} width={W + 36} height={26} rx={5} fill={c} />
          <path d={`M${-W / 2 + 14} ${-62 - H}V${-112 - H}Q0 ${-196 - H} ${W / 2 - 14} ${-112 - H}V${-62 - H}Z`} fill="#fff3df" />
          <path d={`M${-W / 2 + 2} ${-110 - H}Q0 ${-204 - H} ${W / 2 - 2} ${-110 - H}`} fill="none" stroke={INK} strokeWidth={22} />
          <path d={`M${-W / 2 + 2} ${-110 - H}Q0 ${-204 - H} ${W / 2 - 2} ${-110 - H}`} fill="none" stroke="#469fe9" strokeWidth={12} />
        </g>
      ) : (
        <g>
          <rect x={-W / 2 - 14} y={-132 - H} width={W + 28} height={98} rx={12} fill="#fff3df" />
          <rect x={-W / 2 - 22} y={-146 - H} width={W + 44} height={24} rx={8} fill={c} />
          <path d={`M${-W / 2 - 10} ${-34 - H}H${W / 2 + 10}L${W / 2 + 28} ${2 - H}H${-W / 2 - 28}Z`} fill={c} />
          {[-0.3, 0, 0.3].map((q) => (
            <path key={q} d={`M${W * q - 13} ${-34 - H}H${W * q + 13}L${W * q * 1.16 + 15} ${2 - H}H${W * q * 1.16 - 15}Z`} fill="#fff" stroke="none" />
          ))}
        </g>
      )}
      <g transform={`translate(0 ${[-108, -108, -82][k] - H})`}>
        <Face t={t} r={[88, 84, 78][k]} mood={mood} lx={lx} ly={ly} skin="#fff3df" ink={NAVY} seed={k + 0.4} gap={0.36} />
      </g>
    </g>
  );
};
export const Crown: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    <path d="M-62 0L-74 -74L-34 -38L0 -92L34 -38L74 -74L62 0Z" fill="url(#gGold)" />
    <rect x={-64} y={-8} width={128} height={22} rx={8} fill="url(#gBrass)" />
    {[-74, 0, 74].map((d) => (
      <circle key={d} cx={d} cy={d ? -78 : -96} r={10} fill="url(#gRed)" strokeWidth={4} />
    ))}
    <circle cy={3} r={8} fill={BLU} strokeWidth={3} />
  </g>
);

/* ---- the country: the painting, made to look like home ---- */
const Palm: React.FC<{t: number; x: number; y: number; s?: number; seed?: number}> = ({t, x, y, s = 1, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <path d="M-8 0Q-16 -70 8 -138L18 -134Q2 -70 10 0Z" fill="url(#gWood)" />
    <g transform={`translate(12 -138) rotate(${sn(t, 3.4, seed) * 4})`} fill="#6fae58">
      {[-160, -120, -60, -20, 20, 200].map((g) => (
        <path key={g} d="M0 0Q34 -34 84 -4Q58 4 50 0Q44 12 34 4Q24 12 0 0Z" transform={`rotate(${g})`} strokeWidth={3} />
      ))}
      <circle cx={-6} cy={10} r={9} fill="#b9782a" strokeWidth={3} />
      <circle cx={9} cy={12} r={9} fill="#b9782a" strokeWidth={3} />
    </g>
  </g>
);
const Hut: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#f3dcc0'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <rect x={-56} y={-56} width={112} height={58} fill={c} />
    <path d="M-54 -14H54V0H-54Z" fill="#cf7a55" strokeWidth={2} />
    <path d="M-80 -48Q-60 -76 -30 -106H30Q60 -76 80 -48Q0 -34 -80 -48Z" fill="#dcae67" />
    <path d="M-50 -58l14 -26M-20 -50l6 -40M12 -50l-2 -42M44 -56l-12 -30" stroke="#a97c3c" strokeWidth={3} />
    <path d="M-14 2V-34H14V2Z" fill="#7a4d8f" strokeWidth={3} />
    <g fill="#fff" stroke="none">
      {[-44, -34, 28, 38, 48].map((d) => (
        <circle key={d} cx={d} cy={-24} r={3} />
      ))}
    </g>
  </g>
);
/** a flat-roofed house with a water tank, as in every Indian town. h = floors */
const House: React.FC<{x: number; y: number; w?: number; h?: number; c?: string; tank?: boolean; shop?: string; lit?: number}> = ({x, y, w = 84, h = 2, c = '#fff1dc', tank, shop, lit = 0}) => {
  const H = h * 44;
  return (
    <g transform={`translate(${x} ${y})`} {...S} strokeWidth={3.6}>
      {tank && (
        <g>
          <path d={`M${w * 0.1} ${-H - 10}v-16M${w * 0.36} ${-H - 10}v-16`} />
          <rect x={w * 0.05} y={-H - 48} width={w * 0.36} height={26} rx={5} fill="#3f4a66" strokeWidth={3} />
        </g>
      )}
      <rect x={-w / 2} y={-H} width={w} height={H} fill={c} />
      <rect x={w / 2 - w * 0.2} y={-H} width={w * 0.2} height={H} fill="#7f6a8a" opacity=".16" stroke="none" />
      <rect x={-w / 2 - 5} y={-H - 12} width={w + 10} height={14} fill="#fffaf0" />
      {[...Array(h)].map((_, i) =>
        i === 0 && shop ? (
          <g key={i}>
            <rect x={-w / 2 + 9} y={-30} width={w - 18} height={30} fill="#6d5a78" strokeWidth={3} />
            <path d={`M${-w / 2 - 3} -40H${w / 2 + 3}L${w / 2 + 11} -24H${-w / 2 - 11}Z`} fill={shop} strokeWidth={3} />
          </g>
        ) : (
          <g key={i} strokeWidth={2.6}>
            {[-0.26, 0.2].map((q) => (
              <rect key={q} x={w * q - 9} y={-i * 44 - 34} width={20} height={22} fill={lit && rnd(x + i * 3 + q * 7) < lit ? '#ffe08a' : '#9cc3dd'} />
            ))}
            <path d={`M${-w * 0.42} ${-i * 44 - 7}H${w * 0.42}`} stroke="#b5a5b8" strokeWidth={3} />
          </g>
        ),
      )}
    </g>
  );
};
const Banyan: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <path d="M-34 0Q-22 -60 -44 -104H46Q24 -60 38 0Z" fill="url(#gWood)" />
    {[-104, -76, 72, 100, -52, 54].map((d) => (
      <path key={d} d={`M${d} -112Q${d + 5} -60 ${d + sn(t, 4, d) * 2} -6`} stroke="#9d6638" strokeWidth={5} />
    ))}
    <path d="M-150 -116Q-190 -166 -136 -196Q-130 -252 -62 -246Q-20 -290 40 -258Q104 -268 122 -214Q182 -196 156 -140Q160 -100 96 -104Q40 -84 -10 -102Q-70 -84 -150 -116Z" fill="url(#gLeaf)" />
    <path d="M-104 -152q14 13 28 0M-50 -204q14 13 28 0M14 -156q14 13 28 0M60 -210q14 13 28 0M-18 -128q12 11 24 0M96 -156q12 11 24 0" fill="none" stroke="#3f7f48" />
    <path d="M-70 0H72L60 -18H-58Z" fill="url(#gStone)" />
  </g>
);
const Dunes: React.FC<{t: number}> = ({t}) => (
  <g {...S} strokeWidth={3.4}>
    <path d="M-100 300Q40 196 190 262Q300 180 440 250Q520 232 600 306L560 372Q300 420 -100 404Z" fill="url(#gSand)" />
    <path d="M190 262Q250 300 230 376M440 250Q490 290 480 356M40 250Q80 290 60 350" fill="none" stroke="#c79a58" />
    <path d="M-100 372Q120 312 300 356Q440 330 600 372L620 440Q300 470 -100 450Z" fill="#f3d79c" />
    {/* two camels, in no hurry */}
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${330 + i * 74 - ((t * 3) % 60)} ${348 + i * 4}) scale(.62)`} strokeWidth={4} fill="#cf9a5f">
        <path d="M-26 0V-34M-12 0V-34M16 0V-34M28 0V-34" stroke="#8a5b3d" strokeWidth={6} />
        <path d="M-36 -28Q-34 -58 -10 -54Q4 -86 20 -54Q38 -52 36 -28Z" />
        <path d="M-32 -40Q-54 -44 -52 -74L-70 -74Q-74 -88 -54 -90Q-40 -90 -40 -66Q-38 -54 -24 -52Z" />
        <path d="M-6 -56Q4 -84 20 -54L16 -38H-4Z" fill={i ? BLU : COR} strokeWidth={3} />
      </g>
    ))}
  </g>
);
/** the coast in the near left corner */
const Coast: React.FC<{t: number}> = ({t}) => (
  <g {...S} strokeWidth={3.4}>
    <path d="M-100 618Q120 600 300 640Q470 660 470 742Q440 830 250 856H-100Z" fill="url(#gSand)" />
    <path d="M-100 652Q100 636 250 668Q400 692 392 742Q350 806 190 832Q60 850 -100 850Z" fill="url(#gSea)" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${20 + i * 80 + sn(t, 3, i * 0.2) * 12} ${694 + i * 28}q16 -10 32 0t32 0`} fill="none" stroke="#fff" strokeWidth={4} opacity=".85" />
    ))}
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${110 + i * 150 + sn(t, 6, i * 0.4) * 14} ${722 + i * 34}) rotate(${sn(t, 2.6, i * 0.3) * 3})`} strokeWidth={3.4}>
        <path d="M0 -8V-62L40 -16Z" fill="#fff" />
        <path d="M-40 -8H46L32 12H-28Z" fill={i ? COR : '#f5b53c'} />
      </g>
    ))}
  </g>
);
const PAL = ['#fff1dc', '#ffd9c9', '#d9ecf5', '#fdeab5', '#e8ddf5', '#d8efd6'];
/** everything that turns the painting into an Indian landscape; pinned to it */
export const Home: React.FC<{t: number; town?: number; city?: number}> = ({t}) => (
  <g>
    <Dunes t={t} />
    <g>
      {[[-10, 420, 0.5], [60, 424, 0.42], [510, 432, 0.4], [548, 440, 0.46], [585, 446, 0.4]].map(([x, y, s], i) => (
        <Palm key={i} t={t} x={x} y={y + 10} s={s} seed={i * 0.2} />
      ))}
    </g>
    {/* the village */}
    <path d="M-100 470Q40 440 250 452Q470 470 470 560Q480 650 360 650Q120 610 -100 640Z" fill="#b9d977" stroke="#7da654" strokeWidth={3} />
    <path d="M-20 640Q160 590 250 628T470 602" fill="none" stroke="#ecd3a2" strokeWidth={15} strokeLinecap="round" />
    <Hut x={60} y={548} s={0.86} />
    <Hut x={392} y={546} s={0.8} c="#ffe3cf" />
    <Banyan t={t} x={222} y={604} s={0.98} />
    <Hut x={52} y={624} s={1.02} c="#ffe3cf" />
    <Hut x={392} y={634} s={0.98} />
    <Coast t={t} />
    <Palm t={t} x={452} y={764} s={0.92} seed={0.3} />
    <Palm t={t} x={424} y={690} s={0.72} seed={0.6} />
    <Palm t={t} x={18} y={676} s={0.6} seed={0.1} />
    {/* the town */}
    <path d="M630 520Q740 452 960 452Q1180 440 1330 520Q1440 560 1436 606Q1400 676 1240 684Q1060 660 900 640Q700 610 630 520Z" fill="#dfe0b4" stroke="#a9ac78" strokeWidth={3} />
    {[[700, 482, 78, 2], [790, 474, 84, 3], [884, 470, 80, 3], [990, 484, 104, 6], [1084, 474, 84, 3], [1174, 478, 80, 2], [1262, 500, 84, 2]].map(([x, y, w, h], i) => (
      <House key={i} x={x} y={y + 30} w={w} h={h} c={PAL[i % 6]} tank={i % 2 === 1} />
    ))}
    {[[668, 566, 84, 2], [764, 578, 88, 2], [862, 590, 86, 3], [958, 602, 88, 2], [1052, 612, 90, 3], [1150, 620, 88, 2], [1246, 618, 92, 3], [1346, 606, 88, 2]].map(([x, y, w, h], i) => (
      <House key={i} x={x} y={y} w={w} h={h} c={PAL[(i * 5 + 2) % 6]} tank={i % 3 === 0} />
    ))}
    {[[716, 616, 90, 1, COR], [818, 634, 94, 2, '#f5b53c'], [924, 652, 92, 1, BLU], [1026, 668, 96, 2, COR], [1134, 680, 94, 1, '#f5b53c'], [1238, 682, 98, 2, BLU], [1348, 668, 90, 1, COR]].map(([x, y, w, h, c], i) => (
      <House key={i} x={x as number} y={y as number} w={w as number} h={h as number} c={PAL[(i + 3) % 6]} shop={c as string} />
    ))}
    {/* the edge of the city */}
    <House x={1752} y={604} w={96} h={3} c={PAL[1]} tank />
    <House x={1850} y={596} w={92} h={4} c={PAL[2]} />
    <House x={1940} y={640} w={104} h={4} c={PAL[3]} tank />
    <House x={1826} y={716} w={110} h={3} c={PAL[4]} shop="#f5b53c" />
    <House x={1930} y={734} w={100} h={3} c={PAL[0]} />
    <Palm t={t} x={1752} y={716} s={0.8} seed={0.8} />
    <Palm t={t} x={1700} y={640} s={0.62} seed={0.2} />
  </g>
);
export const Country: React.FC<{t: number; v: View; children?: any; pin?: any}> = ({t, v, children, pin}) => (
  <g>
    <Place id="country" v={v} d={1}>
      <Home t={t} />
      {pin}
    </Place>
    <Layer v={v}>{children}</Layer>
  </g>
);
/** a small blue and cream train on the painted railway; p = 0 to 1 along it */
export const Train: React.FC<{p: number; n?: number}> = ({p, n = 4}) => {
  const path = (u: number): [number, number] => (u < 0.45 ? [mix(824, 1230, u / 0.45), mix(636, 726, u / 0.45)] : [mix(1230, 1790, (u - 0.45) / 0.55), mix(726, 826, (u - 0.45) / 0.55)]);
  return (
    <g {...S} strokeWidth={3.4}>
      {[...Array(n)].map((_, i) => {
        const u = p - i * 0.105;
        if (u < 0 || u > 1) return null;
        const [x, y] = path(u),
          k = mix(0.8, 1.2, u);
        return (
          <g key={i} transform={`translate(${x} ${y - 6}) rotate(11) scale(${k})`}>
            <rect x={-44} y={-38} width={88} height={36} rx={i ? 6 : 14} fill="url(#gBlu)" />
            <rect x={-44} y={-16} width={88} height={7} fill={CREAM} strokeWidth={2} />
            {[-30, -10, 10, 30].map((d) => (
              <rect key={d} x={d - 7} y={-32} width={14} height={12} rx={2} fill="#ffe9a8" strokeWidth={2} />
            ))}
            <path d="M-34 0h68" strokeWidth={7} />
          </g>
        );
      })}
    </g>
  );
};

/* ---- the Constitution: a big, calm book ---- */
export const Book: React.FC<{t: number; x: number; y: number; s?: number; a?: number; open?: number; mood?: Mood; lx?: number; ly?: number; page?: string}> = ({t, x, y, s = 1, a = 0, open = 0, mood = 'happy2', lx = 0, ly = 0, page}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    {open < 0.5 ? (
      <g transform={`scale(${Math.cos(open * Math.PI)} 1)`}>
        <path d="M-150 -196H146Q160 -196 160 -182V182Q160 196 146 196H-150Z" fill="url(#gCor)" />
        <path d="M-150 160H152V188H-150Q-166 174 -150 160Z" fill="#fffaf0" />
        <path d="M-146 170H150M-146 179H150" strokeWidth={2} stroke="#c9b698" />
        <path d="M-150 -196V196Q-172 184 -172 160V-160Q-172 -190 -150 -196Z" fill="#b93b2e" />
        <rect x={-124} y={-170} width={256} height={306} rx={10} fill="none" stroke="#ffd98a" strokeWidth={5} />
        <g transform="translate(4 -92)">
          <rect x={-116} y={-34} width={232} height={64} rx={10} fill={CREAM} strokeWidth={4} />
          <text textAnchor="middle" y={11} fontFamily={fontFamily} fontWeight={800} fontSize={24.5} fill={NAVY} stroke="none">
            CONSTITUTION
          </text>
        </g>
        <g transform="translate(4 42)" stroke="none">
          <Face t={t} r={110} mood={mood} lx={lx} ly={ly} skin="#ef7462" ink="#4a1712" seed={6} gap={0.38} />
        </g>
      </g>
    ) : (
      <g transform={`scale(${Math.sin((open - 0.5) * Math.PI) * 0.999 + 0.001} 1)`}>
        <path d="M-310 -180Q-150 -214 0 -170Q150 -214 310 -180V196Q150 160 0 200Q-150 160 -310 196Z" fill="url(#gCor)" />
        <path d="M-292 -186Q-150 -214 0 -172V184Q-150 146 -292 178Z" fill="#fffaf0" />
        <path d="M292 -186Q150 -214 0 -172V184Q150 146 292 178Z" fill="#fff3dc" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M-256 ${-120 + i * 52}Q-150 ${-140 + i * 52} -36 ${-108 + i * 52}`} stroke="#c9b698" strokeWidth={7} fill="none" />
        ))}
        {page ? (
          <g transform="rotate(-3)">
            <text x={152} y={-20} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={108} fill={COR} stroke="none">
              {page}
            </text>
            <path d="M52 40H252M52 84H214" stroke="#c9b698" strokeWidth={8} />
          </g>
        ) : (
          [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M256 ${-120 + i * 52}Q150 ${-140 + i * 52} 36 ${-108 + i * 52}`} stroke="#c9b698" strokeWidth={7} fill="none" />)
        )}
      </g>
    )}
  </g>
);

/* ---- a law: a sheet that can walk ---- */
export const Law: React.FC<{t: number; x: number; y: number; s?: number; c: 'vio' | 'blu'; mood?: Mood; lx?: number; go?: number; a?: number; sq?: number; hop?: number; name?: string}> = ({t, x, y, s = 1, c, mood = 'calm', lx = 0, go = 0, a = 0, sq = 0, hop = 0, name = 'LAW'}) => {
  const ph = t * 13,
    bob = Math.abs(Math.sin(ph)) * 9 * go;
  return (
    <g transform={`translate(${x} ${y - hop}) rotate(${a}) scale(${s * (1 - sq * 0.24)} ${s * (1 + sq * 0.08)})`} {...S}>
      <ellipse cy={3 + hop / Math.max(0.1, s)} rx={82} ry={10} fill="#5a4580" opacity=".22" stroke="none" />
      {[-1, 1].map((d) => {
        const q = ph + (d > 0 ? Math.PI : 0),
          fx = d * 32 + Math.sin(q) * 20 * go,
          fy = -Math.max(0, Math.cos(q)) * 13 * go;
        return (
          <g key={d}>
            <path d={`M${d * 28} ${-54 - bob}L${fx} ${fy - 8}`} strokeWidth={10} />
            <path d={`M${fx - 18} ${fy}Q${fx - 14} ${fy - 22} ${fx + 4} ${fy - 20}Q${fx + 24} ${fy - 14} ${fx + 24} ${fy}Z`} fill={c === 'vio' ? VIO : BLU} strokeWidth={4} />
            <path d={`M${d * 78} ${-150 - bob}Q${d * 118} -130 ${d * 112} ${-96 - bob}`} fill="none" strokeWidth={10} />
            <circle cx={d * 112} cy={-94 - bob} r={13} fill="#fff" strokeWidth={4} />
          </g>
        );
      })}
      <g transform={`translate(0 ${-bob})`}>
        <path d="M-84 -260H52L86 -226V-44H-84Z" fill="url(#gPaper)" />
        <path d="M52 -260V-226H86Z" fill="#e6d2ab" />
        <rect x={-84} y={-226} width={118} height={48} fill={c === 'vio' ? 'url(#gVio)' : 'url(#gBlu)'} />
        <Txt x={-25} y={-192} s={name.length > 3 ? 27 : 34}>
          {name}
        </Txt>
        <g transform="translate(0 -118)" stroke="none">
          <Face t={t} r={84} mood={mood} lx={lx} skin="#fff6e2" ink={NAVY} seed={c === 'vio' ? 1.3 : 2.2} gap={0.38} />
        </g>
        <path d="M-60 -62H58" stroke="#d9c49c" strokeWidth={6} />
      </g>
    </g>
  );
};

/* ---- food, prizes, and so on ---- */
export const Sandwich: React.FC<{x: number; y: number; s?: number; a?: number; face?: boolean; t?: number}> = ({x, y, s = 1, a = 0, face, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    <path d="M-62 28L0 -56L62 28Z" fill="#fff3d9" />
    <path d="M-66 28H66V50H-66Z" fill="#d99a55" />
    <path d="M-68 30Q-52 18 -38 30T-8 30T22 30T52 30T68 30V40H-68Z" fill="#7cc26a" strokeWidth={3.4} />
    <path d="M-64 40H64V46H-64Z" fill="#ff8a70" strokeWidth={2.6} />
    <path d="M-66 46H66V58Q0 66 -66 58Z" fill="#fff3d9" />
    <path d="M-8 -34L-34 4" stroke="#fff" strokeWidth={7} opacity=".8" />
    {face && (
      <g stroke="none">
        {[-13, 13].map((d) => (
          <circle key={d} cx={d} cy={0} r={5} fill={INK} />
        ))}
        <path d={`M-8 ${15}Q0 ${9} 8 15`} stroke={INK} strokeWidth={4} fill="none" />
        <path d={`M20 ${2 + ((t * 14) % 18)}q5 8 0 10q-5 -2 0 -10`} fill="#8fd3f5" />
      </g>
    )}
  </g>
);
/** the sandwich box: n sandwiches, in rows of three. x, y = the middle of its bottom edge */
export const Lunch: React.FC<{t: number; x: number; y: number; s?: number; n: number; a?: number; face?: boolean; lid?: number}> = ({t, x, y, s = 1, n, a = -9, face, lid = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <ellipse cy={3} rx={230} ry={14} fill="#5a4580" opacity=".22" stroke="none" />
    <g transform={`translate(0 -104) scale(1 ${mix(0.12, 1, lid)})`}>
      <path d="M-204 0L-186 -112Q-184 -124 -170 -124H170Q184 -124 186 -112L204 0Z" fill="#ffd0c4" />
      <path d="M-180 -14L-166 -102H166L180 -14Z" fill="#ffe9df" strokeWidth={3} />
    </g>
    {[...Array(9)].map((_, i) => {
      if (i >= n) return null;
      const row = Math.floor(i / 3),
        q = popIn(t, a + i * 0.075, 0.3);
      return (
        <g key={i} transform={`translate(0 ${(1 - q) * 80}) scale(1 ${q})`}>
          <Sandwich x={n === 1 ? 0 : (i % 3) * 124 - 124 + (row === 1 ? 16 : row === 2 ? -6 : 0)} y={-104 - row * 74 - (n === 1 ? 50 : 0)} s={n === 1 ? 1.5 : 1} face={face} t={t} />
        </g>
      );
    })}
    <path d="M-214 -104H214L196 -8Q194 0 184 0H-184Q-194 0 -196 -8Z" fill="url(#gCor)" />
    <path d="M-206 -76H206" stroke="#fff" strokeWidth={8} opacity=".55" />
    <rect x={-34} y={-112} width={68} height={34} rx={9} fill="url(#gBrass)" />
  </g>
);
export const Trophy: React.FC<{t: number; x: number; y: number; s?: number; name?: string; sticker?: number; shine?: number}> = ({t, x, y, s = 1, name = 'KABIR', sticker = 0, shine = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <Glow x={0} y={-210} r={330} c="#ffe27a" o={0.7 * shine} />
    <ellipse cy={3} rx={118} ry={13} fill="#5a4580" opacity=".25" stroke="none" />
    <path d="M-84 -300Q-176 -304 -164 -224Q-150 -160 -66 -158M84 -300Q176 -304 164 -224Q150 -160 66 -158" fill="none" strokeWidth={28} />
    <path d="M-84 -300Q-176 -304 -164 -224Q-150 -160 -66 -158M84 -300Q176 -304 164 -224Q150 -160 66 -158" fill="none" stroke="#f5c04a" strokeWidth={17} />
    <path d="M-30 -140H30L22 -82H-22Z" fill="url(#gBrass)" />
    <path d="M-102 -334H102Q100 -188 44 -146Q0 -126 -44 -146Q-100 -188 -102 -334Z" fill="url(#gGoldR)" />
    <ellipse cy={-334} rx={104} ry={17} fill="#ffe99a" />
    <path d="M-72 -300Q-70 -222 -40 -182" stroke="#fff" strokeWidth={13} fill="none" opacity=".8" />
    <path d="M0 -290L13 -258L47 -256L21 -234L30 -200L0 -219L-30 -200L-21 -234L-47 -256L-13 -258Z" fill="#fff8d8" strokeWidth={4} />
    <path d="M-104 0V-68Q-104 -82 -90 -82H90Q104 -82 104 -68V0Z" fill="url(#gWood)" />
    <rect x={-86} y={-66} width={172} height={50} rx={7} fill="url(#gGold)" strokeWidth={4} />
    <Txt x={0} y={-28} s={38} c="#5b3410">
      {name}
    </Txt>
    {sticker > 0 && (
      <g transform={`translate(4 -44) rotate(-7) scale(${mix(2, 1, sticker)})`} opacity={cl(sticker * 2)}>
        <rect x={-66} y={-27} width={132} height={54} rx={7} fill="#fff" strokeWidth={3.4} />
        <path d="M-82 -32l30 -8l6 18l-30 8Z" fill="#ffe08a" opacity=".85" strokeWidth={2} />
        <Txt x={0} y={14} s={40} c={COR}>
          TARA
        </Txt>
      </g>
    )}
  </g>
);
export const Pizza: React.FC<{t: number; x?: number; y?: number; s?: number}> = ({t, x = 0, y = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M-86 0L-74 -26H74L86 0V20H-86Z" fill="#fff6e4" />
    <path d="M-86 0H86V20H-86Z" fill={COR} />
    <path d="M-20 -13H20" strokeWidth={5} stroke={COR} />
    {[-30, 0, 30].map((d, i) => (
      <path key={d} d={`M${d} -40q${10 * sn(t, 1.2, i * 0.3)} -14 0 -26t0 -26`} fill="none" stroke="#fff" strokeWidth={6} opacity=".85" />
    ))}
  </g>
);
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; a?: number; steam?: boolean; slosh?: number}> = ({t, x, y, s = 1, a = 0, steam = true, slosh = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    <path d="M44 -46Q84 -50 78 -22Q70 2 34 -4" fill="none" strokeWidth={15} />
    <path d="M44 -46Q84 -50 78 -22Q70 2 34 -4" fill="none" stroke="#fff" strokeWidth={6} />
    <path d="M-52 -66H52Q52 4 20 14H-20Q-52 4 -52 -66Z" fill="#fff" />
    <path d="M-50 -40Q0 -30 50 -40L46 -22Q0 -12 -46 -22Z" fill={VIO} strokeWidth={3} />
    <ellipse cy={-66} rx={52} ry={12} fill="#c98246" />
    {slosh > 0 && <path d={`M-40 -70Q-30 ${-70 - 60 * slosh} -8 -76Q10 ${-70 - 90 * slosh} 34 -72Z`} fill="#c98246" />}
    {steam && [-14, 14].map((d, i) => <path key={d} d={`M${d} -90q${12 * sn(t, 1.4, i * 0.4)} -14 0 -28t0 -26`} fill="none" stroke="#fff" strokeWidth={7} opacity=".8" />)}
  </g>
);
export const Pumpkin: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; seed?: number}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <ellipse cy={2} rx={112} ry={13} fill="#5a4580" opacity=".25" stroke="none" />
    <path d="M-10 -160Q-16 -196 14 -204L22 -190Q10 -184 14 -160Z" fill="#6fae58" />
    <ellipse cx={-62} cy={-80} rx={56} ry={78} fill="url(#gPump)" />
    <ellipse cx={62} cy={-80} rx={56} ry={78} fill="url(#gPump)" />
    <ellipse cy={-82} rx={66} ry={84} fill="url(#gPump)" />
    <g transform="translate(0 -84)" stroke="none">
      <Face t={t} r={92} mood={mood} lx={lx} skin="#f3983f" ink="#5a2508" seed={seed} gap={0.34} />
    </g>
  </g>
);
/** a big wooden hammer with a face and a wig: the kind of court with judges */
export const Judge: React.FC<{t: number; x: number; y: number; s?: number; hit?: number; mood?: Mood; lx?: number; ly?: number; nod?: number}> = ({t, x, y, s = 1, hit = -9, mood = 'calm', lx = 0, ly = 0, nod = 0}) => {
  const p = t < hit - 0.35 ? 0 : t < hit ? pr(t, hit - 0.35, hit - 0.12, eo) - pr(t, hit - 0.12, hit, lin) * 1.35 : -0.35 * Math.exp(-(t - hit) * 7),
    a = -34 * p;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
      <path d="M-300 0V-96H300V0Z" fill="url(#gWood)" />
      <path d="M-270 -18V-78H-110V-18ZM-80 -18V-78H80V-18ZM110 -18V-78H270V-18Z" fill="#b87d4a" strokeWidth={3.4} />
      <rect x={-320} y={-122} width={640} height={30} rx={8} fill="#e6b683" />
      <g transform={`translate(0 ${-120 + nod * 10}) rotate(${nod * 6})`}>
        <path d="M-122 0Q-128 -120 -56 -148H56Q128 -120 122 0Z" fill="#3d3a55" />
        <path d="M-26 -148H26L16 -78H-16Z" fill="#fff" />
        <ellipse cy={-214} rx={66} ry={74} fill={SKIN} />
        <g transform="translate(0 -214)" stroke="none">
          <Face t={t} r={94} mood={mood} lx={lx} ly={ly} skin={SKIN} ink={INK} seed={4.4} gap={0.3} />
        </g>
        <path d="M-70 -196Q-92 -306 -8 -304Q88 -312 70 -196Q66 -240 30 -258Q-10 -240 -44 -250Q-66 -236 -70 -196Z" fill="#b9b3c2" />
        <path d="M-62 -232Q-50 -286 -6 -290M62 -232Q60 -272 34 -286" fill="none" stroke="#8f8a9c" strokeWidth={4} />
        <circle cx={0} cy={-314} r={25} fill="#b9b3c2" />
        <path d="M-12 -318q12 12 24 0" fill="none" stroke="#8f8a9c" strokeWidth={4} />
        <g fill="none" stroke={INK} strokeWidth={4}>
          <circle cx={-28} cy={-220} r={21} />
          <circle cx={28} cy={-220} r={21} />
          <path d="M-7 -222H7" />
        </g>
      </g>
      <g transform={`translate(196 -128)`}>
        <rect x={-150} y={-14} width={96} height={18} rx={6} fill="#9d6638" />
        <g transform={`rotate(${a})`}>
          <path d="M20 -12L-70 -30" strokeWidth={21} />
          <path d="M20 -12L-70 -30" stroke="#c98f5b" strokeWidth={11} />
          <g transform="translate(-100 -36) rotate(11)">
            <rect x={-32} y={-38} width={64} height={60} rx={10} fill="url(#gWood)" />
            <path d="M-34 -24H34M-34 8H34" stroke="#f5c04a" strokeWidth={6} />
          </g>
          <circle cx={26} cy={-10} r={19} fill={SKIN} />
          <path d="M34 -26L104 18L70 60L14 6Z" fill="#3d3a55" />
        </g>
      </g>
    </g>
  );
};
export const Van: React.FC<{t: number; x: number; y: number; s?: number; go?: number; rack?: boolean}> = ({t, x, y, s = 1, go = 0, rack = true}) => (
  <g transform={`translate(${x} ${y + (go ? Math.abs(sn(t, 0.24)) * -4 : 0)}) scale(${s})`} {...S}>
    <ellipse cy={3} rx={270} ry={16} fill="#5a4580" opacity=".28" stroke="none" />
    <path d="M-250 -34V-196Q-250 -214 -232 -214H120Q160 -212 184 -168L212 -118Q252 -108 254 -80V-34Z" fill="#fffaf0" />
    <path d="M-250 -96H222Q252 -96 254 -76V-34H-250Z" fill="url(#gCor)" />
    <path d="M92 -192H122Q144 -190 160 -160L178 -122H92Z" fill="#cfeaf8" />
    <path d="M106 -128L140 -186" stroke="#fff" strokeWidth={9} opacity=".8" />
    <path d="M70 -210V-36" strokeWidth={4} />
    <rect x={32} y={-124} width={26} height={9} rx={4} fill={INK} strokeWidth={2} />
    {/* its badge: a lamp */}
    <g transform="translate(-96 -148)">
      <circle r={40} fill="url(#gGoldR)" strokeWidth={4} />
      <path d="M-24 -10H24L14 -22H-14ZM-14 -8Q-18 14 0 18Q18 14 14 -8Z" fill="#fff" strokeWidth={3.4} />
    </g>
    <g strokeWidth={7} opacity={rack ? 1 : 0}>
      <path d="M-226 -236H96M-226 -254H96" stroke={INK} strokeWidth={12} />
      <path d="M-226 -236H96M-226 -254H96" stroke="#f5c04a" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${-204 + i * 46} -254V-236`} stroke="#f5c04a" />
      ))}
    </g>
    <path d="M-200 -234V-212M60 -234V-212" strokeWidth={7} />
    <circle cx={246} cy={-72} r={12} fill="#ffe99a" strokeWidth={4} />
    {[-160, 156].map((d) => (
      <g key={d} transform={`translate(${d} -34)`}>
        <circle r={42} fill="#3a3648" />
        <circle r={21} fill="#e8e4f2" strokeWidth={4} />
        <g transform={`rotate(${x * 1.35})`}>
          <path d="M-16 0H16M0 -16V16" strokeWidth={5} />
        </g>
      </g>
    ))}
  </g>
);
/** a ladder standing at x, y; h = how far it has been pushed up */
export const Ladder: React.FC<{x: number; y: number; h: number; a?: number}> = ({x, y, h, a = 9}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} {...S}>
    {h > 20 && (
      <g>
        <path d={`M-30 0V${-h}M30 0V${-h}`} strokeWidth={17} />
        {[...Array(Math.floor(h / 52))].map((_, i) => (
          <path key={i} d={`M-28 ${-34 - i * 52}H28`} strokeWidth={14} />
        ))}
        <path d={`M-30 0V${-h}M30 0V${-h}`} stroke="#f5c04a" strokeWidth={9} />
        {[...Array(Math.floor(h / 52))].map((_, i) => (
          <path key={i} d={`M-26 ${-34 - i * 52}H26`} stroke="#ffe08a" strokeWidth={7} />
        ))}
      </g>
    )}
  </g>
);
export const Bulb: React.FC<{x: number; y: number; s?: number; on?: number; a?: number}> = ({x, y, s = 1, on = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    {on > 0 && <Glow x={0} y={-52} r={170} c="#ffe27a" o={on} />}
    <path d="M-19 -8Q-20 -26 -38 -46A46 46 0 1 1 38 -46Q20 -26 19 -8Z" fill={on > 0 ? 'url(#gOn)' : '#f6f8ff'} />
    <path d="M-9 -10L-15 -52L-5 -62L5 -50L15 -62L9 -10" fill="none" stroke={on > 0 ? '#ff9a2e' : '#8e98c9'} strokeWidth={4} />
    <path d="M-26 -76Q-14 -92 4 -92" stroke="#fff" strokeWidth={6} fill="none" />
    <rect x={-20} y={-10} width={40} height={32} rx={6} fill="url(#gSteel)" />
    <path d="M-22 0L22 -6M-22 11L22 5M-10 24H10" strokeWidth={4} />
  </g>
);
/** a page torn from a calendar */
export const Day: React.FC<{t: number; a: number; b: number; x: number; y: number; n: string; s?: number; c?: string}> = ({t, a, b, x, y, n, s = 1, c = COR}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.4),
    q = pr(t, b - 0.35, b, lin);
  return (
    <g transform={`translate(${x + q * 220} ${y - q * 160}) rotate(${-6 + sn(t, 3) + q * 50}) scale(${s * p * (1 - q * 0.6)})`} opacity={1 - q} {...S}>
      <rect x={-124} y={-132} width={248} height={270} rx={20} fill="#fff" />
      <path d="M-124 -70V-112Q-124 -132 -104 -132H104Q124 -132 124 -112V-70Z" fill={c} />
      {[-62, 62].map((d) => (
        <rect key={d} x={d - 9} y={-154} width={18} height={44} rx={8} fill="url(#gSteel)" strokeWidth={4} />
      ))}
      <Txt x={0} y={-84} s={42}>DAY</Txt>
      <Txt x={0} y={96} s={190} c={NAVY}>
        {n}
      </Txt>
    </g>
  );
};
export const Ballot: React.FC<{x: number; y: number; s?: number; drop?: number; c?: string}> = ({x, y, s = 1, drop = 0, c = 'url(#gCor)'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <ellipse cy={3} rx={104} ry={12} fill="#5a4580" opacity=".22" stroke="none" />
    <path d="M-66 -132H66L88 -106H-88Z" fill="#ffd0c4" />
    <path d="M-34 -119H34" strokeWidth={10} />
    {drop < 1 && (
      <g transform={`translate(0 ${mix(-330, -120, drop)}) rotate(${(1 - drop) * 14})`}>
        <clipPath id={`bal${Math.round(x)}`}>
          <rect x={-60} y={-90} width={120} height={90 + (1 - cl(drop * 1.2 - 0.2)) * 60} />
        </clipPath>
        <g clipPath={`url(#bal${Math.round(x)})`}>
          <rect x={-30} y={-62} width={60} height={76} rx={4} fill="#fff" strokeWidth={4} />
          <path d="M-14 -34L-3 -20L16 -46" fill="none" stroke={COR} strokeWidth={8} />
        </g>
      </g>
    )}
    <path d="M-88 -106H88V0H-88Z" fill={c} />
    <rect x={-52} y={-82} width={104} height={48} rx={8} fill="#fff6e4" strokeWidth={4} />
    <path d="M-18 -58L-4 -44L22 -72" fill="none" stroke={COR} strokeWidth={9} />
  </g>
);
export const Seat: React.FC<{t: number; x: number; y: number; s?: number; on?: number}> = ({t, x, y, s = 1, on = 0}) => (
  <g transform={`translate(${x} ${y - Math.max(0, Math.sin(cl(on) * Math.PI)) * 26}) scale(${s})`} {...S}>
    <ellipse cy={3} rx={74} ry={9} fill="#5a4580" opacity=".22" stroke="none" />
    <path d="M-46 0V-50M46 0V-50" strokeWidth={13} />
    <path d="M-52 -60V-166Q-52 -200 0 -200Q52 -200 52 -166V-60Z" fill={mixc('#e7dfee', '#f4705e', on)} />
    <path d="M-34 -80V-158Q-34 -180 0 -180Q34 -180 34 -158V-80Z" fill={mixc('#f7f2fa', '#ff9f8f', on)} strokeWidth={3} />
    <rect x={-64} y={-78} width={128} height={34} rx={14} fill={mixc('#d3c8de', '#e4574a', on)} />
    {on > 0.4 && (
      <g transform={`translate(0 -124) scale(${cl((on - 0.4) * 2)})`} fill="#fff" stroke="none">
        <circle cx={18} cy={-26} r={9} />
        <circle cy={-14} r={17} />
        <path d="M-26 34Q-26 6 0 6Q26 6 26 34Z" />
      </g>
    )}
  </g>
);
export {back};
