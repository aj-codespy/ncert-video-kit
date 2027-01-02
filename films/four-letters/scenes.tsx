// "How Can Four Letters Write a Tiger?"  One scene per line of script.txt.
import React from 'react';
import {Cross, GOLD, Glow, L, LE, Layer, Motes, Pic, Place, Poof, Pop, Point, Rays, Spark, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {
  AA, Bacterium, Balance, Bead, Blood, Book, Bracket, Chain, Clock, DNA, Desk, Flag, GOLDC, INK, Key, LC, Lens, Letter, Mango, Mushroom, NAVY, PAIR, Paint, Pan,
  Person, RNA, START, Samosa, Slip, Stop, Ticket, Tiger, Tile, Waiter, at, lin, popIn,
} from './cast';

type T = {t: number};
const W = (l: number, w: string, n = 1) => wd(l, w, n);

/* ---------- sets: a painting and the things standing in it, moved together by one camera ---------- */
/** keep a camera inside the painting */
const keep = (v: View): View => {
  const hx = 960 / v.z,
    hy = 540 / v.z;
  return {...v, cx: cl(v.cx, -96 + hx, 2016 - hx), cy: cl(v.cy, -54 + hy, 1134 - hy)};
};
const Set: React.FC<{id: string; v: View; children?: any; op?: number}> = ({id, v, children, op}) => (
  <Layer v={v}>
    <Pic id={id} x={-96} y={-54} w={2112} op={op} />
    {children}
  </Layer>
);
/** the front of the kitchen island, drawn again over anyone standing behind it */
const ISLAND = 'M-100 702L600 684L1100 668L1585 648L1585 1140L-100 1140Z';
const Island: React.FC<{v: View}> = ({v}) => (
  <Layer v={v}>
    <clipPath id="isl">
      <path d={ISLAND} />
    </clipPath>
    <g clipPath="url(#isl)">
      <Pic id="kitchen" x={-96} y={-54} w={2112} />
    </g>
  </Layer>
);
/** warm lamplight laid over the wooden office, so it stays bright */
const Warm: React.FC = () => (
  <g style={{mixBlendMode: 'screen'}} pointerEvents="none">
    <rect x={-200} y={-200} width={2400} height={1500} fill="#ffe7b8" opacity={0.2} />
    <Glow x={960} y={60} r={900} c="#fff4d8" o={0.5} />
  </g>
);
/** a steaming copper pot and a bowl of saffron, for close-ups on the counter */
const CounterProps: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4}>
    <ellipse cx={0} cy={0} rx={120} ry={20} fill="#6a3c22" opacity={0.25} stroke="none" />
    <path d="M-100 -150H100V-30Q100 0 70 0H-70Q-100 0 -100 -30Z" fill="url(#pCopper)" />
    <ellipse cy={-150} rx={100} ry={22} fill="#8a4a1c" />
    <path d="M-100 -120h-40M100 -120h40" strokeWidth={14} strokeLinecap="round" />
    <ellipse cx={-50} cy={-100} rx={14} ry={36} fill="#fff" opacity={0.35} stroke="none" />
    {[0, 1, 2].map((i) => {
      const q = (t * 0.5 + i / 3) % 1;
      return <circle key={i} cx={-30 + i * 30 + sn(t, 2, i) * 10} cy={-180 - q * 160} r={18 + q * 20} fill="#fff" opacity={0.4 * Math.sin(q * Math.PI)} stroke="none" />;
    })}
    <g transform="translate(-230 0)">
      <ellipse cy={-8} rx={70} ry={14} fill="#6a3c22" opacity={0.2} stroke="none" />
      <path d="M-60 -50Q-56 0 0 0Q56 0 60 -50Z" fill="url(#pMarble)" />
      <ellipse cy={-50} rx={60} ry={14} fill="#f08a10" />
      {[...Array(7)].map((_, i) => (
        <path key={i} d={`M${-40 + i * 13} ${-52 + (i % 2) * 4}l8 -6`} stroke="#c0392b" strokeWidth={3} />
      ))}
    </g>
  </g>
);
/** words in small letters that a drawing is not to scale */
const NotScale: React.FC<{o?: number; x?: number; y?: number}> = ({o = 1, x = 1830, y = 1030}) => (
  <text x={x} y={y} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#fffaf0" stroke={NAVY} strokeWidth={7} paintOrder="stroke" opacity={o}>
    not to scale
  </text>
);
/** a round window opening on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffd23a'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />}
    </g>
  );
/** a soft white card for a short word or two, never over a face */
const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 56, c = NAVY, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, ei)),
    w = children.length * s * 0.6 + s * 1.2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-s * 0.8 + 8} width={w} height={s * 1.6} rx={s * 0.4} fill="#5a3010" opacity={0.2} />
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.4} fill="#fffaf0" stroke={c} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.34} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
const anti = (c: string) => [...c].map((x) => PAIR[x]).join('');
const codon = (i: number) => RNA.slice(START + i * 3, START + i * 3 + 3);

/* ======================================================================================
   0  Kabir has a new job ... inside one cell, inside a tiger. The tiger is asleep.
   The camera pulls out of the kitchen, out of the cell, out of the tiger, and dives back in.
   ====================================================================================== */
const F0 = 14,
  HJ: P = [905, 760], // the spot on the tiger's flank where the cell is
  HC: P = [560, 720]; // the spot in the cell where the kitchen is
const TG = {x: 520, y: 560, w: 1100};
const nest = (u: number) => {
  const Z = Math.pow(F0, 2 - u);
  if (u >= 1) {
    const q = (Z - 1) / (F0 - 1),
      s: P = [mix(HJ[0], 960, q), mix(HJ[1], 540, q)];
    return {Z, C: [HJ[0] - (s[0] - 960) / Z, HJ[1] - (s[1] - 540) / Z] as P};
  }
  const K: P = [HJ[0] + (HC[0] - 960) / F0, HJ[1] + (HC[1] - 540) / F0],
    q = (Z / F0 - 1) / (F0 - 1),
    s: P = [mix(HC[0], 960, q), mix(HC[1], 540, q)];
  return {Z, C: [K[0] - (s[0] - 960) / Z, K[1] - (s[1] - 540) / Z] as P};
};
const Jungle: React.FC<{t: number; snore?: number; grow?: number; twitch?: number; shake?: number}> = ({t, snore = 1, grow = 0, twitch = 0, shake = 0}) => (
  <g>
    <Pic id="jungle" x={-96} y={-54} w={2112} />
    {/* a few birds over the lake, and two butterflies over the grass */}
    {[0, 1, 2].map((i) => {
      const x = ((t * 40 + i * 260) % 1400) + 700,
        y = 260 + i * 40 + sn(t, 2, i) * 10,
        f = sn(t, 0.5, i * 0.3);
      return <path key={i} d={`M${x - 16} ${y + f * 6}Q${x - 8} ${y - 6} ${x} ${y}Q${x + 8} ${y - 6} ${x + 16} ${y + f * 6}`} stroke="#3a4a5a" strokeWidth={3.5} fill="none" strokeLinecap="round" />;
    })}
    {[0, 1].map((i) => {
      const x = 300 + i * 1200 + sn(t, 5, i) * 120,
        y = 780 + sn(t, 3, i + 0.2) * 50,
        f = Math.abs(Math.sin(t * 9 + i));
      return (
        <g key={i} transform={`translate(${x} ${y})`} fill={i ? '#ffd23a' : '#ff8fb0'} stroke={INK} strokeWidth={2}>
          <ellipse cx={-8} rx={9 * f + 2} ry={12} />
          <ellipse cx={8} rx={9 * f + 2} ry={12} />
        </g>
      );
    })}
    <g transform={`translate(${Math.sin(t * 60) * shake * 6} 0)`}>
      <Tiger t={t} x={TG.x} y={TG.y} w={TG.w} snore={snore} grow={grow} twitch={twitch} />
    </g>
    <Motes t={t} n={26} c="#fff3c0" o={0.6} r={4} />
  </g>
);
const CellWorld: React.FC<{t: number}> = ({t}) => (
  <g>
    <Pic id="cell" x={-96} y={-54} w={2112} />
    <Glow x={1300} y={420} r={420 + 20 * sn(t, 2)} c="#fff2b0" o={0.55} />
    <Motes t={t} n={30} c="#fff6dc" o={0.7} r={5} vy={-8} />
  </g>
);
/** the kitchen as the opening shows it. rumble = how hard the snore shakes the pans; frozen = everybody stops */
const KitchenWorld: React.FC<{t: number; rumble: number; frozen: boolean; mood: any}> = ({t, rumble, frozen, mood}) => {
  const v: View = {cx: 960, cy: 540, z: 1};
  return (
    <g>
      <Pic id="kitchen" x={-96} y={-54} w={2112} />
      <Person t={t} id="kabir_stand" x={660} y={1110} gh={780} mood={mood} lx={frozen ? 0.6 : 0} ly={frozen ? -0.3 : 0} shadow={0} a={frozen ? 0 : sn(t, 1.1) * 2} />
      <Island v={v} />
      {/* waiters rushing along the counter: the busiest kitchen on Earth */}
      {[0, 1, 2, 3].map((i) => {
        const x = frozen ? 230 + i * 300 : ((t * 300 + i * 425) % 1700) - 250;
        return <Waiter key={i} t={frozen ? 0.6 : t} x={x} y={792 - x * 0.05} s={0.8} badge={anti(codon(i))} k={AA[i].k} walk={frozen ? 0 : 1} mood={frozen ? 'look' : 'happy'} seed={i} />;
      })}
      {!frozen &&
        [0, 1, 2].map((i) => (
          <rect key={i} x={((t * 900 + i * 400) % 1600) - 300} y={640 + i * 30} width={160} height={6} rx={3} fill="#fff" opacity={0.5} />
        ))}
      {/* copper pans on a rail in front of us: they sway with the bustle, and swing hard when the tiger snores */}
      <rect x={-120} y={-8} width={520} height={18} rx={9} fill="url(#pGold)" stroke={INK} strokeWidth={4} />
      <rect x={1640} y={-8} width={420} height={18} rx={9} fill="url(#pGold)" stroke={INK} strokeWidth={4} />
      {[70, 250, 1760, 1900].map((x, i) => (
        <Pan key={i} x={x} y={2} s={0.62 + (i % 2) * 0.08} a={frozen ? sn(t, 1.4, i) * 22 * Math.max(rumble, 0.12) : sn(t, 1.6, i) * 4 + rumble * 30 * Math.sin(t * 7 + i)} />
      ))}
      {/* one waiter zips right past the camera with a full tray */}
      {(() => {
        const q = pr(t, 0.15, 1.35, lin);
        if (q <= 0 || q >= 1 || frozen) return null;
        const x = mix(-500, 2400, q);
        return (
          <g>
            {[0, 1, 2, 3].map((j) => (
              <rect key={j} x={x - 520 - j * 70} y={700 + j * 60} width={360} height={14} rx={7} fill="#fff" opacity={0.6} />
            ))}
            <Waiter t={t} x={x} y={1180} s={2.6} badge="UAC" k={0} walk={1} mood="happy" seed={9} />
          </g>
        );
      })()}
      {/* the snore rattles the kitchen: dust falls from the pan racks */}
      {rumble > 0.05 &&
        [...Array(16)].map((_, i) => (
          <circle key={i} cx={200 + rnd(i) * 1600} cy={120 + ((1 - rumble) * 600 + rnd(i * 3) * 200) % 700} r={4 + rnd(i * 5) * 4} fill="#fff4d0" opacity={rumble} />
        ))}
    </g>
  );
};
const S0: React.FC<T> = ({t}) => {
  const cell = W(0, 'cell'),
    tg = W(0, 'tiger'),
    sleep = W(0, 'asleep'),
    back0 = W(0, 'Everyone');
  const u = kf(
    t,
    [
      [cell - 0.9, 0],
      [cell + 0.5, 1],
      [tg - 0.1, 1],
      [tg + 0.7, 2],
      [back0 - 0.15, 2],
      [back0 + 0.55, 0],
    ],
    eio,
  );
  const {Z, C} = nest(u);
  const rr0 = mix(1150, 560, cl(u * 5)),
    rr1 = mix(1150, 560, cl((u - 1) * 5));
  const rumble = t > sleep ? Math.exp(-(t - sleep) * 0.9) : 0;
  const frozen = t > back0;
  const sh = t > sleep && t < back0 ? Math.exp(-(t - sleep) * 3) : 0;
  const shakeX = Math.sin(t * 70) * sh * 10;
  const intro = (1 - pr(t, L(0), cell - 0.9)) * 0.08; // a slow push before the pull-out
  return (
    <g>
      <Paint />
      <g transform={`translate(${shakeX} 0)`}>
        <g transform={`translate(960 540) scale(${Z * (1 + intro * (u < 0.01 ? 1 : 0))}) translate(${-C[0]} ${-C[1]})`}>
          {u > 0.97 && <Jungle t={t} shake={sh} />}
          {u < 1.98 && (
            <g transform={`translate(${HJ[0]} ${HJ[1]}) scale(${1 / F0}) translate(-960 -540)`} opacity={1 - pr(u, 1.75, 1.98)}>
              <clipPath id="c0a">
                <circle cx={960} cy={540} r={rr1} />
              </clipPath>
              <g clipPath="url(#c0a)">
                {u > 0.02 && <CellWorld t={t} />}
                <g transform={`translate(${HC[0]} ${HC[1]}) scale(${1 / F0}) translate(-960 -540)`}>
                  <clipPath id="c0b">
                    <circle cx={960} cy={540} r={rr0} />
                  </clipPath>
                  <g clipPath="url(#c0b)">
                    <KitchenWorld t={t} rumble={rumble} frozen={frozen} mood={frozen ? 'shock' : 'happy2'} />
                  </g>
                  {u > 0.05 && <circle cx={960} cy={540} r={rr0} fill="none" stroke="#ffe08a" strokeWidth={60} opacity={0.9} />}
                </g>
                {u > 0.05 && <Glow x={HC[0]} y={HC[1]} r={180} c="#fff4c0" o={0.8} />}
              </g>
              {u > 1.02 && <circle cx={960} cy={540} r={rr1} fill="none" stroke="#ffe7a0" strokeWidth={50} opacity={0.9} />}
            </g>
          )}
        </g>
      </g>
      {/* words for where we are, on the word */}
      <Card t={t} a={W(0, 'kitchen')} b={cell - 0.8} x={1300} y={150} s={54} c="#b3203a">
        the busiest kitchen
      </Card>
      <Card t={t} a={cell + 0.3} b={tg - 0.1} x={960} y={130} s={60} c="#b3203a">
        one cell
      </Card>
      <Card t={t} a={tg + 0.7} b={back0 - 0.2} x={960} y={130} s={60} c="#b3203a">
        one tiger
      </Card>
      {u > 0.5 && u < 1.5 && <NotScale o={1 - Math.abs(u - 1) * 2} />}
      {frozen && <Pop t={t} a={back0 + 0.6} b={LE(0) + 0.5} x={1360} y={230} s={90} c="#fff" edge="#b3203a" r={-5}>shhh!</Pop>}
    </g>
  );
};

/* ======================================================================================
   1  Tonight's order is one protein, for a new whisker. The recipe? In the book ... four letters, over and over.
   ====================================================================================== */
const S1: React.FC<T> = ({t}) => {
  const ord = W(1, 'order'),
    book = W(1, 'book'),
    op = W(1, 'opens'),
    pics = W(1, 'pictures'),
    four = W(1, 'four'),
    over = W(1, 'over'),
    cut = W(1, 'Kabir') - 0.25;
  if (t < cut) {
    /* the order arrives on its rail; the chef points the way */
    const v = keep(fly(t, [[L(1) - 0.5, 1400, 430, 1.3], [ord + 1, 1360, 450, 1.38], [book, 1420, 480, 1.3], [cut, 1180, 500, 1.36]]));
    const tx = mix(2300, 1300, pr(t, ord - 0.6, ord + 0.3, eo)),
      sw = t > ord ? Math.sin((t - ord) * 6) * 12 * Math.exp(-(t - ord) * 1.4) : 0;
    const rp = pr(t, book - 0.4, book + 0.3, eo);
    return (
      <g>
        <Paint />
        <Set id="kitchen" v={v}>
          {/* a brass order rail */}
          <rect x={900} y={156} width={1200} height={16} rx={8} fill="url(#pGold)" stroke={INK} strokeWidth={4} />
          <Ticket x={tx} y={172} s={1} a={sw} />
          {t > W(1, 'whisker') && <Spark x={tx + 96} y={172 + 176} r={26 * (0.6 + 0.4 * sn(t, 0.6))} c="#fff6c0" />}
          <Person t={t} id="kabir_stand" x={1150} y={1140 - (t > ord ? Math.abs(Math.sin((t - ord) * 7)) * 40 * Math.exp(-(t - ord) * 2.5) : 0)} gh={640} mood={t > W(1, 'recipe') ? 'worry' : t > ord - 0.2 ? 'happy' : 'happy2'} lx={0.5} ly={-0.8} sq={t > ord ? 0.05 * Math.sin((t - ord) * 14) * Math.exp(-(t - ord) * 3) : 0} />
          <Person t={t} id="rukmini_point" x={mix(2200, 1720, rp)} y={1110} gh={720} />
        </Set>
        <Card t={t} a={W(1, 'protein')} b={cut} x={620} y={330} s={54} c="#b3203a">
          1 protein
        </Card>
      </g>
    );
  }
  /* the book: no pictures, no spaces, just four letters */
  const v = keep(fly(t, [[cut, 1050, 600, 1.15], [op + 0.4, 1150, 600, 1.3], [pics - 0.2, 1250, 590, 1.45], [four + 0.2, 1320, 560, 1.58], [LE(1) + 0.6, 1330, 550, 1.62]]));
  const open = pr(t, op - 0.1, op + 0.6, eo),
    sp = t < over ? (t - op) * 3 : (over - op) * 3 + (t - over) ** 2 * 30;
  return (
    <g>
      <Paint />
      <Set id="office" v={v}>
        <Warm />
        <Glow x={1355} y={590} r={320} c="#fff0b0" o={0.4 + 0.3 * open} />
        <Person t={t} id="kabir_read" x={1130} y={1110} gh={760} mood={t > over ? 'shock' : 'calm'} lx={0.6} ly={0.4} />
        <Book t={t} x={1360} y={590} w={320} open={open} scroll={sp} tilt={-6} />
        {[...'ATGC'].map((ch, i) => {
          const p = popIn(t, four + i * 0.12);
          const a = (-95 + i * 32) * (Math.PI / 180);
          return p > 0 ? (
            <g key={i} transform={`translate(${1400 + Math.cos(a) * 270} ${600 + Math.sin(a) * 250 + sn(t, 1.4, i) * 4}) scale(${p})`}>
              <Letter x={0} y={0} s={52} ch={ch} />
            </g>
          ) : null;
        })}
      </Set>
      <Pop t={t} a={pics} b={W(1, 'spaces') - 0.1} x={960} y={140} s={70} c="#fff" edge="#b3203a">
        no pictures
      </Pop>
      <Pop t={t} a={W(1, 'spaces')} b={four - 0.05} x={960} y={140} s={70} c="#fff" edge="#b3203a">
        no spaces
      </Pop>
    </g>
  );
};

/* ======================================================================================
   2  Rule one. The book never leaves the office, the nucleus. So Kabir copies one recipe onto a slip ... every T becomes a U.
   ====================================================================================== */
const S2: React.FC<T> = ({t}) => {
  const nev = W(2, 'never'),
    nuc = W(2, 'nucleus'),
    cop = W(2, 'Kabir') - 0.3,
    tr = W(2, 'transcription'),
    mes = W(2, 'slip', 2) - 0.3,
    ev = W(2, 'every'),
    hs = W(2, 'House');
  if (t < cop) {
    const v = keep(knock(fly(t, [[L(2) - 0.5, 1150, 560, 1.12], [nev + 0.2, 1300, 600, 1.35], [nuc - 0.5, 1250, 600, 1.3], [nuc + 0.2, 700, 560, 1.15], [cop, 760, 560, 1.12]]), t, nev + 0.45, 14));
    const lk = pr(t, nev - 0.1, nev + 0.5, eo),
      rp = pr(t, L(2) - 0.2, L(2) + 0.5, back);
    return (
      <g>
        <Paint />
        <Set id="office" v={v}>
          <Warm />
          <Glow x={555} y={530} r={170} c="#bfe8ff" o={pr(t, nuc - 0.3, nuc + 0.3) * 0.9} />
          <Book t={t} x={1360} y={590} w={320} open={0} lock={lk} tilt={-6} />
          {/* a brass sign: rule one */}
          <g transform={`translate(1000 ${mix(-160, 330, rp)}) rotate(${sn(t, 1.6) * 3 * Math.exp(-(t - L(2)) * 0.8)})`}>
            <path d="M-60 -200V-60M60 -200V-60" stroke="#8d98a5" strokeWidth={5} />
            <rect x={-170} y={-70} width={340} height={120} rx={18} fill="url(#pGold)" stroke={INK} strokeWidth={5} />
            <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill="#5a2a00">
              RULE 1
            </text>
          </g>
          <Person t={t} id="kabir_stand" x={1700 + 40 * pr(t, nev + 0.4, nev + 0.7, eo)} y={1110 - (t > nev + 0.4 ? Math.abs(Math.sin((t - nev - 0.4) * 8)) * 50 * Math.exp(-(t - nev - 0.4) * 3) : 0)} gh={720} mood={t > nev + 0.4 ? 'shock' : 'calm'} lx={-0.7} ly={0.1} sq={t > nev + 0.4 ? 0.06 * Math.sin((t - nev - 0.4) * 16) * Math.exp(-(t - nev - 0.4) * 3) : 0} />
        </Set>
        <Point t={t} a={nuc - 0.15} x={proj(v, 565, 385)[0]} y={proj(v, 565, 385)[1]} dy={-110} s={48} c="#fff7e2">
          NUCLEUS
        </Point>
        <Card t={t} a={W(2, 'leaves') + 0.1} b={nuc - 0.2} x={760} y={990} s={54} c="#b3203a">
          the book stays here
        </Card>
      </g>
    );
  }
  /* Kabir copies, and the slip slides out under his pencil */
  const v = fly(t, [[cop, 980, 560, 1.15], [tr, 820, 600, 1.22], [mes, 700, 650, 1.32], [ev + 0.4, 640, 660, 1.42], [LE(2) + 0.6, 650, 660, 1.45]]);
  const gh = 760,
    [px, py] = at('kabir_write', 1180, 1080, gh, 25, 640);
  const n = Math.min(24, Math.max(0, Math.floor((t - cop - 0.3) * 7))),
    s = 40,
    sx = px - n * s - s * 0.2,
    wob = sn(t, 0.14) * 4 * (n < 24 ? 1 : 0);
  return (
    <g>
      <Paint />
      <Place id="office" v={v} d={0.4} />
      <Warm />
      <Layer v={v}>
        <Desk x={760} y={py + 8} w={980} />
        <Book t={t} x={430} y={py - 120} w={300} open={1} hi={0} tilt={-4} />
        <Slip x={sx} y={py + 2} s={s} text={DNA.slice(0, 24)} n={n} tail={0.4} stamp={popIn(t, hs, 0.3)} look={(i) => (DNA[i] === 'T' ? {flip: pr(t, ev + 0.12 * i * 0.4, ev + 0.12 * i * 0.4 + 0.35, eio)} : undefined)} />
        <g transform={`translate(0 ${wob})`}>
          <Person t={t} id="kabir_write" x={1180} y={1080} gh={gh} mood={t > hs ? 'happy' : 'calm'} lx={-0.6} ly={0.8} />
        </g>
      </Layer>
      <Pop t={t} a={tr} b={W(2, 'messenger') - 0.05} x={960} y={150} s={84} c="#fff" edge="#2c63d6">
        transcription
      </Pop>
      <Card t={t} a={W(2, 'messenger')} x={960} y={150} s={56} c="#e0344e">
        messenger RNA
      </Card>
      {t > ev && (
        <g transform={`translate(960 340) scale(${popIn(t, ev)})`}>
          <Letter x={-150} y={0} s={110} ch="T" />
          <path d="M-70 0H50" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d="M-70 0H50" stroke={GOLDC} strokeWidth={12} strokeLinecap="round" />
          <path d="M40 -30L80 0L40 30Z" fill={GOLDC} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <Letter x={160} y={0} s={110} ch="T" flip={pr(t, W(2, 'T') - 0.1, W(2, 'U') + 0.1)} />
        </g>
      )}
    </g>
  );
};

/* ======================================================================================
   3  The pantry holds twenty ingredients, the amino acids ... like beads. So how can four letters name twenty things?
   ====================================================================================== */
const JARS: P[] = [
  ...[190, 440, 660].flatMap((y) => [415, 637, 868, 1048, 1283, 1508].map((x) => [x, y] as P)),
  [1765, 335],
  [1768, 700],
];
const S3: React.FC<T> = ({t}) => {
  const tw = W(3, 'twenty'),
    am = W(3, 'amino'),
    str = W(3, 'string'),
    how = W(3, 'how');
  const v = keep(fly(t, [[L(3) - 0.5, 700, 420, 1.45], [tw, 720, 420, 1.45], [am, 1250, 430, 1.45], [str - 0.2, 960, 560, 1.05], [how - 0.2, 960, 545, 1.02], [LE(3) + 0.6, 960, 545, 1.04]]));
  const lit = (i: number) => pr(t, tw + i * 0.11, tw + i * 0.11 + 0.25, eo);
  return (
    <g>
      <Paint />
      <Set id="pantry" v={v}>
        {JARS.map(([x, y], i) => (
          <g key={i} opacity={lit(i)}>
            <Glow x={x} y={y} r={130} c="#fff3b0" o={0.8} />
            <g transform={`translate(${x + 56} ${y - 86}) scale(${popIn(t, tw + i * 0.11)})`}>
              <circle r={30} fill={GOLDC} stroke={INK} strokeWidth={4} />
              <text y={11} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#3a2400">
                {i + 1}
              </text>
            </g>
          </g>
        ))}
        {/* each jar gives one bead, and the beads string up into a protein */}
        {t > str - 0.6 &&
          (() => {
            const gone = pr(t, how - 0.4, how + 0.1); // the string makes way for the balance
            const cx = (i: number) => 150 + i * 62,
              cy = (i: number) => 880 + Math.sin(i * 0.7 + t * 1.6) * 22;
            return (
              <g opacity={1 - gone}>
                {JARS.map(([x, y], i) => {
                  const p = pr(t, str - 0.6 + i * 0.05, str + 0.5 + i * 0.05, eio);
                  const hx = mix(x, cx(i), p),
                    hy = mix(y, cy(i), p) - Math.sin(p * Math.PI) * 160;
                  return (
                    <g key={i}>
                      {p >= 1 && i > 0 && (
                        <g>
                          <path d={`M${cx(i - 1)} ${cy(i - 1)}L${cx(i)} ${cy(i)}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
                          <path d={`M${cx(i - 1)} ${cy(i - 1)}L${cx(i)} ${cy(i)}`} stroke={GOLDC} strokeWidth={7} strokeLinecap="round" />
                        </g>
                      )}
                      <Bead x={hx} y={hy} r={27} k={i} />
                    </g>
                  );
                })}
              </g>
            );
          })()}
        <Person t={t} id="kabir_stand" x={mix(-200, 1560, pr(t, L(3) - 0.4, am, eio))} y={1110 - (t < am ? Math.abs(Math.sin(t * 7)) * 18 : 0)} gh={680} mood={t > how ? 'worry' : 'happy2'} lx={t > how ? -0.5 : -0.4} ly={-0.6} />
      </Set>
      <Card t={t} a={am} b={how - 0.3} x={960} y={150} s={58} c="#b3203a">
        amino acids
      </Card>
      {t > how - 0.2 && (
        <g transform={`translate(0 ${(1 - pr(t, how - 0.2, how + 0.3, eo)) * 700})`}>
          <Balance
            x={720}
            y={430}
            tip={kf(t, [[how, 0], [W(3, 'twenty', 2), 1.2], [W(3, 'twenty', 2) + 0.3, 0.95], [W(3, 'twenty', 2) + 0.6, 1]], eo)}
            left={
              <g>
                {[...'AUGC'].map((c, i) => (
                  <Letter key={i} x={(i - 1.5) * 50} y={-28} s={48} ch={c} />
                ))}
              </g>
            }
            right={
              <g>
                {[...Array(20)].map((_, i) => (
                  <Bead key={i} x={(i % 6) * 34 - 85 + (Math.floor(i / 6) % 2) * 16} y={-20 - Math.floor(i / 6) * 28} r={17} k={i} />
                ))}
              </g>
            }
          />
          <Pop t={t} a={W(3, 'four')} x={235} y={540} s={90} c="#fff" edge="#2c63d6">4</Pop>
          <Pop t={t} a={W(3, 'twenty', 2)} x={1230} y={680} s={90} c="#fff" edge="#b3203a">20</Pop>
        </g>
      )}
    </g>
  );
};

/* ======================================================================================
   4  One letter each names just four ... Two letters give sixteen ... Three give sixty-four ... a codon.
   A menu board on the kitchen island.
   ====================================================================================== */
const S4: React.FC<T> = ({t}) => {
  const one = L(4),
    snack = W(4, 'snack'),
    two = W(4, 'Two'),
    still = W(4, 'Still'),
    three = W(4, 'Three'),
    gam = W(4, 'Gamow'),
    each = W(4, 'Each', 2),
    cod = W(4, 'codon');
  const stage = t < two - 0.15 ? 1 : t < three - 0.15 ? 2 : t < each - 0.2 ? 3 : 4;
  const v = keep(
    fly(t, [[one - 0.5, 920, 450, 1.22], [W(4, 'menu'), 940, 470, 1.2], [snack + 0.1, 990, 620, 1.42], [two - 0.1, 930, 450, 1.24], [three, 930, 430, 1.28], [gam + 0.2, 1080, 420, 1.55], [each - 0.4, 1060, 430, 1.5], [each + 0.4, 920, 420, 1.3], [LE(4) + 0.6, 900, 410, 1.36]]),
  );
  const named = stage === 1 ? 4 : stage === 2 ? Math.min(16, Math.floor((t - two) * 14)) : 20;
  const B = {x: 560, y: 120, w: 760, h: 420};
  const flipP = (a: number) => pr(t, a - 0.15, a + 0.15);
  return (
    <g>
      <Paint />
      <Set id="kitchen" v={v}>
        <Person t={t} id="kabir_stand" x={330} y={1110} gh={760} mood={t > W(4, 'menu') && t < two + 0.3 ? 'sour' : t > still && t < three ? 'worry' : t > three ? 'happy2' : 'calm'} lx={0.6} ly={-0.3} shadow={0} />
        <Person t={t} id="rukmini_stand" x={1520} y={1110} gh={760} mood={t > W(4, 'menu') && t < two + 0.3 ? 'sly' : 'calm'} lx={-0.6} shadow={0} />
        <Island v={{cx: 960, cy: 540, z: 1}} />
        {/* the menu board on its easel */}
        <g transform={`translate(0 ${sn(t, 4) * 2})`}>
          <path d={`M${B.x + 120} ${B.y + B.h}L${B.x + 60} ${B.y + B.h + 70}M${B.x + B.w - 120} ${B.y + B.h}L${B.x + B.w - 60} ${B.y + B.h + 70}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <rect x={B.x - 14} y={B.y - 14} width={B.w + 28} height={B.h + 28} rx={20} fill="url(#pGold)" stroke={INK} strokeWidth={5} />
          <rect x={B.x} y={B.y} width={B.w} height={B.h} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={3} />
          <text x={B.x + B.w / 2} y={B.y + 62} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={48} fill="#b3203a">
            {stage === 1 ? '1 letter' : stage === 2 ? '2 letters' : stage === 3 ? '3 letters' : 'codon'}
          </text>
          {stage === 1 &&
            [...'AUGC'].map((c, i) => (
              <g key={i} transform={`translate(${B.x + 130 + i * 170} ${B.y + 200}) scale(${popIn(t, one + 0.2 + i * 0.25)})`}>
                <Letter x={0} y={0} s={100} ch={c} />
              </g>
            ))}
          {stage === 2 &&
            [...Array(16)].map((_, i) => {
              const a = 'AUGC'[Math.floor(i / 4)],
                b = 'AUGC'[i % 4],
                p = popIn(t, two + i * 0.07, 0.25);
              return p > 0 ? (
                <g key={i} transform={`translate(${B.x + 130 + (i % 4) * 170} ${B.y + 130 + Math.floor(i / 4) * 66}) scale(${p})`}>
                  <rect x={-60} y={-28} width={120} height={56} rx={10} fill="#fff" stroke={INK} strokeWidth={2.5} />
                  <text x={-18} y={16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42} fill={LC[a]}>
                    {a}
                  </text>
                  <text x={20} y={16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42} fill={LC[b]}>
                    {b}
                  </text>
                </g>
              ) : null;
            })}
          {stage === 3 && (
            /* a cube of 4 x 4 x 4 = 64 little blocks, built one by one */
            <g transform={`translate(${B.x + 300} ${B.y + 215}) scale(.85)`}>
              {[...Array(64)].map((_, i) => {
                const a = i % 4,
                  b = Math.floor(i / 4) % 4,
                  c = Math.floor(i / 16);
                const p = popIn(t, three + 0.1 + i * 0.012, 0.22);
                if (p <= 0) return null;
                const x = (a - b) * 38,
                  y = (a + b) * 22 - c * 44;
                return (
                  <g key={i} transform={`translate(${x} ${y - (1 - p) * 60}) scale(${p})`} stroke={INK} strokeWidth={2} strokeLinejoin="round">
                    <path d="M0 -22L38 0L0 22L-38 0Z" fill={['#7fd6a8', '#ffb0b8', '#ffd98a', '#a8c4ff'][c]} />
                    <path d="M-38 0L0 22V66L-38 44Z" fill={['#25a05a', '#e0344e', '#e8960c', '#2c63d6'][c]} />
                    <path d="M38 0L0 22V66L38 44Z" fill={['#1d7a45', '#a8233a', '#b0700a', '#1f47a0'][c]} />
                  </g>
                );
              })}
              <text x={341} y={-60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={56} fill={NAVY}>
                4 x 4 x 4
              </text>
            </g>
          )}
          {stage === 4 &&
            [...'AUG'].map((c, i) => {
              const p = pr(t, each, W(4, 'word'), eo);
              return <Letter key={i} x={B.x + B.w / 2 + (i - 1) * mix(200, 104, p)} y={B.y + 230} s={110} ch={c} />;
            })}
          {stage === 4 && <Bracket x={B.x + B.w / 2 - 156} y={B.y + 230} s={104} p={popIn(t, W(4, 'word'))} o={t > W(4, 'word') ? 1 : 0} />}
        </g>
        {/* the twenty jars to be named: each code that names one lights it */}
        {[...Array(20)].map((_, i) => {
          const on = i < named;
          return (
            <g key={i} opacity={stage === 4 ? 0 : 1}>
              <Bead x={B.x - 80 + i * 46} y={B.y + B.h + 120} r={19} k={i} o={on ? 1 : 0.3} />
              {!on && stage === 2 && t > still && <Cross t={t} a={still + (i - 16) * 0.08} x={B.x - 80 + i * 46} y={B.y + B.h + 120} s={20} />}
            </g>
          );
        })}
      </Set>
      {/* the counts: a big round sticker slapped on the corner of the board */}
      {stage < 4 &&
        (() => {
          const a = stage === 1 ? W(4, 'four') : stage === 2 ? W(4, 'sixteen') : W(4, 'sixtyfour');
          if (t < a) return null;
          const [qx, qy] = proj(v, B.x + B.w - 10, B.y + 20),
            p = popIn(t, a, 0.4),
            ok = stage === 3;
          return (
            <g transform={`translate(${qx} ${qy}) rotate(${-10 + sn(t, 2.4) * 2}) scale(${p * v.z})`}>
              <circle r={92} fill={ok ? '#25a05a' : '#e0344e'} stroke={INK} strokeWidth={6} />
              <circle r={78} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />
              <text y={stage === 1 ? 34 : 30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={stage === 1 ? 100 : 86} fill="#fff">
                {stage === 1 ? '4' : stage === 2 ? '16' : '64'}
              </text>
              {stage === 2 && t > still && (
                <g transform={`translate(0 120) scale(${popIn(t, still)})`}>
                  <rect x={-90} y={-30} width={180} height={60} rx={16} fill="#fffaf0" stroke="#e0344e" strokeWidth={5} />
                  <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#e0344e">
                    short
                  </text>
                </g>
              )}
            </g>
          );
        })()}
      {/* "that is a snack": one samosa slides onto a big plate on the counter */}
      {t > W(4, 'menu') - 0.2 && t < two + 1.2 &&
        (() => {
          const a = W(4, 'menu') - 0.2,
            sx = mix(2300, 980, pr(t, a, a + 0.5, eo)) - pr(t, two + 0.6, two + 1.2, ei) * 1400;
          const [qx, qy] = proj(v, sx, 790);
          return <Samosa x={qx} y={qy} s={0.95 * v.z} />;
        })()}
      {/* the physicist who argued it: a small card */}
      {t > gam - 0.2 && t < each - 0.2 && (
        <g transform={`translate(${proj(v, B.x + 590, B.y + 320)[0]} ${proj(v, B.x + 590, B.y + 320)[1]}) rotate(${4 + sn(t, 3) * 1.5}) scale(${0.62 * v.z * Math.abs(Math.cos((1 - pr(t, gam - 0.2, gam + 0.4, eo)) * Math.PI * 0.5))} ${0.62 * v.z})`}>
          <rect x={-225} y={-140} width={450} height={280} rx={18} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <rect x={-209} y={-124} width={418} height={248} rx={12} fill="none" stroke={GOLDC} strokeWidth={4} />
          {/* an atom, for a physicist */}
          <g transform="translate(0 -40)" fill="none" stroke="#2c63d6" strokeWidth={5}>
            {[0, 60, 120].map((a) => (
              <ellipse key={a} rx={70} ry={24} transform={`rotate(${a + t * 20})`} />
            ))}
            <circle r={10} fill="#e0344e" stroke="none" />
          </g>
          <text y={56} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={NAVY}>
            George Gamow
          </text>
          <text y={112} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#b3203a">
            physicist
          </text>
        </g>
      )}
      {stage === 4 && <Pop t={t} a={cod} x={960} y={930} s={110} c="#fff" edge="#e8960c">CODON</Pop>}
    </g>
  );
};

/* ======================================================================================
   5  Sixty-four words, twenty ingredients ... chilli and mirchi ... degenerate ... three words name nothing. They mean stop.
   ====================================================================================== */
const S5: React.FC<T> = ({t}) => {
  const sev = W(5, 'several'),
    chi = W(5, 'chilli'),
    mir = W(5, 'mirchi'),
    deg = W(5, 'degenerate'),
    rude = W(5, 'rude'),
    tru = W(5, 'true'),
    thr = W(5, 'three'),
    stp = W(5, 'stop'),
    two = W(5, 'Your') - 0.3;
  const v = keep(
    fly(t, [[L(5) - 0.5, 960, 520, 1.04], [L(5) + 2.6, 900, 540, 1.1], [sev, 680, 600, 1.5], [chi, 820, 600, 1.55], [two, 900, 640, 1.4], [deg, 1100, 660, 1.2], [thr - 0.3, 960, 560, 1.05], [LE(5) + 0.6, 960, 520, 1.15]]),
  );
  const ALA: P = [637, 660],
    CHI: P = [868, 660];
  return (
    <g>
      <Paint />
      <Set id="pantry" v={v}>
        {/* a flood of sixty-four codon tiles, flying to their jars */}
        {[...Array(64)].map((_, i) => {
          const a = L(5) - 0.3 + i * 0.045,
            p = pr(t, a, a + 0.8, eio),
            j = JARS[Math.floor(rnd(i * 3.1) * 18)];
          if (p <= 0 || p >= 1) return null;
          const c = 'AUGC'[Math.floor(rnd(i) * 4)] + 'AUGC'[Math.floor(rnd(i * 2) * 4)] + 'AUGC'[Math.floor(rnd(i * 5) * 4)];
          return <Tile key={i} x={mix(-120, j[0], p)} y={mix(980 - (i % 9) * 60, j[1], p) - Math.sin(p * Math.PI) * 220} s={40} w3={c} a={(1 - p) * 40} o={1 - pr(p, 0.85, 1)} />;
        })}
        {/* several names for one ingredient */}
        <Glow x={ALA[0]} y={ALA[1]} r={120} c="#fff2a0" o={pr(t, sev - 0.2, sev + 0.2) * (1 - pr(t, thr - 0.5, thr - 0.1))} />
        {['GCU', 'GCC', 'GCA', 'GCG'].map((c, i) => {
          const p = pr(t, sev - 0.3 + i * 0.15, sev + 0.3 + i * 0.15, eo),
            a = ((-200 + i * 40) * Math.PI) / 180;
          return p > 0 ? <Tile key={c} x={mix(-200, ALA[0] + Math.cos(a) * 190, p)} y={mix(700, ALA[1] + Math.sin(a) * 150 - 30, p)} s={40} w3={c} o={1 - pr(t, thr - 0.5, thr - 0.1)} /> : null;
        })}
        {[
          ['chilli', chi, -1],
          ['mirchi', mir, 1],
        ].map(([w, a, d]: any) => {
          const p = popIn(t, a);
          return p > 0 ? (
            <g key={w} transform={`translate(${CHI[0] + d * 100} ${CHI[1] - 120 + d * 10}) rotate(${d * 8 + sn(t, 1.3, d) * 4}) scale(${p})`} opacity={1 - pr(t, thr - 0.5, thr - 0.1)}>
              <path d={`M${-d * 50} -30L0 20`} stroke={INK} strokeWidth={3} />
              <rect x={-80} y={14} width={160} height={62} rx={14} fill="#fffaf0" stroke="#25a05a" strokeWidth={4} />
              <text y={58} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#1d7a45">
                {w}
              </text>
            </g>
          ) : null;
        })}
        {/* the two of them, on the word that sounds rude */}
        <Person t={t} id="kabir_stand" x={mix(2300, 1250, pr(t, two - 0.5, two + 0.4, eo))} y={1130 - (t < two + 0.4 ? Math.abs(Math.sin(t * 7)) * 18 : 0)} gh={640} mood={t > stp - 0.1 ? 'shock' : t > rude - 0.1 && t < tru ? 'shock' : t > tru ? 'happy' : 'calm'} lx={t > thr ? -0.7 : 0.5} ly={-0.2} />
        <Person t={t} id="rukmini_stand" x={mix(2400, 1620, pr(t, two - 0.3, two + 0.5, eo))} y={1120 - (t < two + 0.5 ? Math.abs(Math.sin(t * 6.4 + 1)) * 14 : 0)} gh={640} mood={t > deg ? 'sly' : 'calm'} lx={-0.6} shut={t > tru && t < tru + 0.4 ? 1 : 0} />
        {/* three codons that name nothing */}
        {['UAA', 'UAG', 'UGA'].map((c, i) => {
          const p = pr(t, thr - 0.1 + i * 0.12, thr + 0.7 + i * 0.12, eo),
            x = 300 + i * 300 + sn(t, 1.6, i) * 30 * (t < stp ? 1 : 0),
            y = mix(1200, 600, p) + sn(t, 1.2, i) * 10,
            s = pr(t, stp - 0.1, stp + 0.2, back);
          return p > 0 ? (
            <g key={c}>
              <Tile x={x} y={y + 130 * s} s={44} w3={c} red />
              <Stop x={x} y={y - 30} r={80 * s} />
            </g>
          ) : null;
        })}
      </Set>
      <Pop t={t} a={deg} b={thr - 0.2} x={1220} y={200} s={96} c="#fff" edge="#8a3fc0" r={-3}>
        degenerate
      </Pop>
      <Card t={t} a={tru - 0.6} b={W(5, 'nothing') - 0.1} x={1220} y={330} s={46} c="#8a3fc0">
        many codons, one amino acid
      </Card>
      <Card t={t} a={W(5, 'nothing')} b={stp - 0.1} x={960} y={150} s={52} c="#d62839">
        no ingredient
      </Card>
    </g>
  );
};

/* ======================================================================================
   6  But the slip has no commas ... A U G means start here ... three letters at a time. He is doing beautifully.
   ====================================================================================== */
const S6: React.FC<T> = ({t}) => {
  const com = W(6, 'commas'),
    beg = W(6, 'begin'),
    word = W(6, 'word'),
    st = W(6, 'start'),
    fi = W(6, 'first'),
    rd = W(6, 'reads'),
    bea = W(6, 'beautifully'),
    cutB = W(6, 'Kabir') - 0.3;
  const s = 70,
    sy = 800;
  const sx = 120;
  const aug = sx + START * s; // left edge of AUG
  const v = fly(t, [[L(6) - 0.4, 700, 590, 1.2], [beg, 1150, 600, 1.2], [word - 0.4, 650, 640, 1.35], [st, aug + s * 1.5, 640, 1.55], [fi + 0.6, aug + s * 1.5, 590, 1.5], [cutB, 800, 580, 1.2]]);
  if (t < cutB) {
    const lensX = kf(t, [[beg - 0.2, 1700], [word, aug + s * 1.5]], eo);
    return (
      <g>
        <Paint />
        <Place id="kitchen" v={v} d={0.35} />
        <Layer v={v}>
          {/* the slip on the marble counter */}
          <rect x={-200} y={sy + 70} width={2400} height={500} fill="url(#pMarble)" stroke={INK} strokeWidth={4} />
          <path d={`M-200 ${sy + 120}Q300 ${sy + 160} 700 ${sy + 130}T1500 ${sy + 150}T2200 ${sy + 120}`} stroke="#d8ccbc" strokeWidth={3} fill="none" />
          <CounterProps t={t} x={1500} y={sy + 330} />
          <Slip x={sx} y={sy} s={s} text={RNA} look={(i) => (i >= START && i < START + 3 && t > word ? {glow: pr(t, word, word + 0.3), dy: -Math.abs(sn(t, 0.6)) * 4} : undefined)} />
          {/* a comma tries to drop in between two letters, and is bounced off */}
          {(() => {
            const d = t - (com - 0.5);
            if (d < 0 || d > 1.5) return null;
            const cx0 = sx + 10 * s;
            const hit = 0.45;
            const x = cx0 + (d > hit ? (d - hit) * 380 : 0),
              y = d < hit ? mix(sy - 560, sy - 150, (d / hit) ** 2) : sy - 150 - Math.sin(((d - hit) / 1.05) * Math.PI) * 220 + (d - hit) * 80,
              o = 1 - pr(d, 1.2, 1.5);
            return (
              <g transform={`translate(${x} ${y}) rotate(${d > hit ? (d - hit) * 70 : 0})`} opacity={o}>
                <rect x={-62} y={-72} width={124} height={144} rx={22} fill="#fffaf0" stroke="#e0344e" strokeWidth={8} />
                <text y={44} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={190} fill={NAVY}>
                  ,
                </text>
                {d > hit && <Cross t={t} a={com - 0.5 + hit} x={56} y={-62} s={40} />}
              </g>
            );
          })()}
          {t > beg - 0.2 && <Lens x={lensX} y={sy} r={s * 1.9} />}
          <Flag t={t} x={aug + 20} y={sy - s * 0.66} p={popIn(t, st)} />
          {t > fi && (
            <g>
              <Bead x={aug + s * 1.5} y={mix(sy + 40, sy - 330, pr(t, fi, fi + 0.5, back))} r={50 * popIn(t, fi)} k={0} face t={t} />
            </g>
          )}
        </Layer>
        {t > beg - 0.3 && t < word && <Pop t={t} a={beg - 0.3} b={word} x={1200} y={300} s={150} c="#fff" edge="#2c63d6">?</Pop>}
        <Card t={t} a={fi + 0.3} x={proj(v, aug + s * 1.5, 0)[0] + 300} y={proj(v, 0, sy - 330)[1]} s={46} c="#b3203a">
          methionine
        </Card>
      </g>
    );
  }
  /* Kabir reads on, three at a time */
  const v2 = fly(t, [[cutB, 900, 520, 1.25], [rd + 0.5, 960, 540, 1.15], [bea, 1000, 520, 1.3], [LE(6) + 0.6, 1020, 520, 1.36]]);
  const step = Math.max(0, Math.floor((t - rd) / 0.5)),
    k = Math.min(6, step),
    s2 = 52,
    x0 = 120,
    y0 = 760;
  return (
    <g>
      <Paint />
      <Set id="kitchen" v={keep(v2)}>
        <Person t={t} id="kabir_read" x={1460} y={1090} gh={760} mood={t > bea ? 'happy' : 'calm'} lx={-0.6} ly={0.6} flip />
        <Slip x={x0} y={y0} s={s2} text={RNA.slice(0, 25)} look={(i) => (i >= START && i < START + 3 * (k + 1) ? {glow: 0.5} : undefined)} />
        <Bracket x={x0 + (START + 3 * k) * s2} y={y0} s={s2} p={1 + 0.1 * (1 - pr(t, rd + step * 0.5, rd + step * 0.5 + 0.2))} />
        <Chain pts={[...Array(k + 1)].map((_, i) => [x0 + (START + 3 * i + 1.5) * s2, y0 - 150 - Math.sin(i * 1.1 + t) * 16] as P)} r={30} ks={AA.map((a) => a.k)} link={(i) => pr(t, rd + (i + 1) * 0.5, rd + (i + 1) * 0.5 + 0.2)} />
        {t > bea && <Sparks t={t} n={10} x={1200} y={300} w={500} h={300} c="#fff6c0" r={22} />}
      </Set>
      <Card t={t} a={W(6, 'three')} b={bea - 0.1} x={760} y={200} s={56} c="#e8960c">
        3 letters at a time
      </Card>
    </g>
  );
};

/* ======================================================================================
   7  Then he sneezes, and skips a letter ... a frameshift. Lose three letters, one word goes. Lose one, the rest is nonsense.
   ====================================================================================== */
const S7: React.FC<T> = ({t}) => {
  const snz = W(7, 'sneezes'),
    ev = W(7, 'Every'),
    fr = W(7, 'frame'),
    fs = W(7, 'frameshift'),
    l3 = W(7, 'Lose'),
    l1 = W(7, 'Lose', 2),
    non = W(7, 'nonsense');
  const s2 = 52,
    x0 = 120,
    y0 = 760;
  if (t < ev - 0.2) {
    const v = knock(fly(t, [[L(7) - 0.4, 1000, 520, 1.36], [snz, 1100, 500, 1.4], [snz + 0.4, 960, 540, 1.12], [ev, 900, 560, 1.15]]), t, snz, 22, 0.7);
    const sneezing = t > snz - 0.4;
    const lost = START + 3; // the G of GCU flies off
    const fly1 = pr(t, snz, snz + 1.2, eo);
    return (
      <g>
        <Paint />
        <Set id="kitchen" v={keep(v)}>
          {sneezing ? (
            <Person t={t} id="kabir_sneeze" x={1440} y={1090} gh={760} mood="shock" shut={1} sq={t < snz ? -0.03 * pr(t, snz - 0.4, snz) : 0.05 * Math.sin((t - snz) * 20) * Math.exp(-(t - snz) * 3)} />
          ) : (
            <Person t={t} id="kabir_read" x={1460} y={1090} gh={760} mood={t > snz ? 'worry' : 'happy'} lx={-0.6} ly={0.6} flip />
          )}
          <Slip x={x0} y={y0} s={s2} text={RNA.slice(0, 25)} look={(i) => (i === lost ? {dx: fly1 * -260, dy: -fly1 * 380 + fly1 * fly1 * 200, rot: fly1 * 540, o: 1 - pr(fly1, 0.8, 1)} : i >= START && i < START + 3 ? {glow: 0.5} : undefined)} />
          {/* the string he had made so far: the sneeze knocks it off the counter */}
          {fly1 < 1 && (
            <g opacity={1 - pr(fly1, 0.6, 1)}>
              <Chain
                pts={[...Array(7)].map((_, i) => {
                  const x = x0 + (START + 3 * i + 1.5) * s2,
                    y = y0 - 150 - Math.sin(i * 1.1 + t) * 16;
                  return [x - fly1 * (200 + i * 40), y + fly1 * fly1 * 500 - Math.sin(fly1 * Math.PI) * 160] as P;
                })}
                r={30}
                ks={AA.map((a) => a.k)}
              />
            </g>
          )}
          {!sneezing && <Bracket x={x0 + (START + 18) * s2} y={y0} s={s2} />}
          {t > snz && t < snz + 1.2 && (
            <g>
              {[...Array(18)].map((_, i) => {
                const a = rnd(i) * Math.PI * 2,
                  d = (t - snz) * (300 + 300 * rnd(i * 3));
                const [hx, hy] = at('kabir_sneeze', 1440, 1090, 760, 448, 260);
                return <Spark key={i} x={hx + Math.cos(a) * d * 1.6 - d * 0.6} y={hy + Math.sin(a) * d - d * 0.2} r={18 * (1 - pr(t, snz, snz + 1.1))} c={i % 2 ? '#fff6c0' : '#bfe8ff'} />;
              })}
            </g>
          )}
        </Set>
        {t > snz && <Pop t={t} a={snz} b={snz + 1.1} x={1100} y={200} s={130} c="#fff" edge="#2c63d6" r={-8}>ACHOO!</Pop>}
      </g>
    );
  }
  if (t < l3 - 0.3) {
    /* the frame slips: every word after the sneeze is read wrong */
    const sh = RNA.slice(0, START + 3) + RNA.slice(START + 4);
    const s = 72,
      xs = 80,
      ys = 420;
    const v = fly(t, [[ev - 0.2, 820, 600, 1.12], [W(7, 'reading') - 0.4, 980, 590, 1.05], [fs, 980, 560, 1.0], [l3 - 0.3, 970, 560, 1.02]]);
    const wrong = (i: number) => pr(t, ev + 0.2 + i * 0.18, ev + 0.4 + i * 0.18);
    return (
      <g>
        <Paint />
        <Place id="kitchen" v={v} d={0.3} />
        <Layer v={v}>
          <rect x={-100} y={ys + 80} width={2200} height={700} fill="url(#pMarble)" stroke={INK} strokeWidth={4} />
          <path d={`M-100 ${ys + 420}Q500 ${ys + 460} 1000 ${ys + 430}T2100 ${ys + 440}`} stroke="#d8ccbc" strokeWidth={3} fill="none" />
          <Person t={t} id="kabir_read" x={1690} y={1150} gh={640} mood={t > fs ? 'shock' : 'worry'} lx={-0.8} ly={-0.6} flip shadow={0.2} />
          <Slip x={xs} y={ys} s={s} text={sh.slice(0, 25)} look={(i) => (i >= START + 3 ? {c: mixc2(wrong(Math.floor((i - START) / 3) - 1)), dy: Math.sin(t * 9 + i) * 3 * wrong(Math.floor((i - START) / 3) - 1)} : undefined)} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Bracket key={i} x={xs + (START + 3 * i) * s} y={ys} s={s} c={i === 0 ? GOLDC : wrong(i - 1) > 0.5 ? '#e0344e' : GOLDC} />
          ))}
          {/* the beads it makes: the first is right, the rest are wrong */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const p = i === 0 ? 1 : wrong(i - 1);
            const x = xs + (START + 3 * i + 1.5) * s;
            return (
              <g key={i}>
                <path d={`M${x} ${ys + 60}V${ys + 170}`} stroke={i === 0 || p < 0.5 ? '#c9a878' : '#e0344e'} strokeWidth={6} strokeDasharray="8 8" />
                <Bead x={x} y={ys + 250} r={62} k={i === 0 ? 0 : [9, 5, 2, 11, 10][i - 1]} o={0.4 + 0.6 * (i === 0 ? 1 : p)} />
                <Txt x={x} y={ys + 370} s={46} c={i === 0 ? '#1d7a45' : p > 0.5 ? '#e0344e' : '#b89a70'}>
                  {['Met', 'Thr', 'Pro', 'Ser', 'Cys', 'Arg'][i]}
                </Txt>
                {i > 0 && p > 0.5 && <Cross t={t} a={ev + 0.3 + i * 0.18} x={x + 52} y={ys + 200} s={28} />}
              </g>
            );
          })}
          {/* the place where the letter was lost */}
          <g transform={`translate(${xs + (START + 3) * s} ${ys - 70})`}>
            <path d="M0 0L-16 -28H16Z" fill="#e0344e" stroke={INK} strokeWidth={3} />
          </g>
        </Layer>
        <Card t={t} a={W(7, 'reading')} b={fs - 0.1} x={760} y={930} s={60} c="#e0344e">
          the reading frame slips
        </Card>
        <Pop t={t} a={fs} b={l3 - 0.3} x={760} y={930} s={120} c="#fff" edge="#e0344e" r={-3}>
          FRAMESHIFT
        </Pop>
      </g>
    );
  }
  /* the same thing in English, where every word has three letters */
  const v = fly(t, [[l3 - 0.3, 860, 520, 1.18], [l1, 860, 520, 1.22], [LE(7) + 0.6, 870, 510, 1.26]]);
  const line1 = 'THEBIGREDBUS',
    s = 76,
    x1 = 200,
    y1 = 400,
    y2 = 640;
  const drop3 = pr(t, l3 + 0.3, l3 + 0.9, ei),
    drop1 = pr(t, l1 + 0.2, l1 + 0.8, ei);
  const after3 = 'THEREDBUS',
    after1 = 'THEIGREDBUS';
  return (
    <g>
      <Paint />
      <Set id="kitchen" v={keep(v)}>
        <rect x={110} y={270} width={1140} height={500} rx={24} fill="url(#pGold)" stroke={INK} strokeWidth={5} />
        <rect x={128} y={288} width={1104} height={464} rx={16} fill="#fffaf0" stroke={INK} strokeWidth={3} />
        {/* lose three letters: one word goes */}
        {drop3 < 1 ? (
          <Slip x={x1} y={y1} s={s} text={line1} paper={false} look={(i) => ({c: NAVY, ...(i >= 3 && i < 6 ? {dy: drop3 * 500, rot: drop3 * 90, o: 1 - drop3} : {})})} />
        ) : (
          <Slip x={x1 + 1.5 * s * 0} y={y1} s={s} text={after3} paper={false} look={() => ({c: '#1d7a45'})} />
        )}
        {[0, 1, 2, 3].map((i) =>
          drop3 < 1 ? <Bracket key={i} x={x1 + i * 3 * s} y={y1} s={s} o={i === 1 ? 1 - drop3 : 1} /> : i < 3 ? <Bracket key={i} x={x1 + i * 3 * s} y={y1} s={s} c="#25a05a" /> : null,
        )}
        {/* lose one letter: the rest is nonsense */}
        {t > l1 - 0.1 && (drop1 < 1 ? (
          <Slip x={x1} y={y2} s={s} text={line1} paper={false} look={(i) => ({c: NAVY, ...(i === 3 ? {dy: drop1 * 300, rot: drop1 * 120, o: 1 - drop1} : {}), o: i === 3 ? 1 - drop1 : popIn(t, l1 - 0.1)})} />
        ) : (
          <Slip x={x1} y={y2} s={s} text={after1} paper={false} look={(i) => ({c: i < 3 ? '#1d7a45' : '#e0344e', dy: i >= 3 ? Math.sin(t * 8 + i) * 4 : 0})} />
        ))}
        {t > l1 - 0.1 && [0, 1, 2, 3].map((i) => <Bracket key={i} x={x1 + i * 3 * s} y={y2} s={s} c={drop1 >= 1 && i > 0 ? '#e0344e' : GOLDC} o={popIn(t, l1 - 0.1)} />)}
        {drop3 >= 1 && <path d={`M1130 ${y1 - 10}l20 24l44 -54`} stroke="#25a05a" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        <Person t={t} id="kabir_read" x={1500} y={1110} gh={720} mood={t > non ? 'worry' : t > l3 + 0.9 ? 'happy' : 'calm'} lx={-0.7} ly={-0.1} flip />
      </Set>
      {drop1 >= 1 && <Cross t={t} a={l1 + 0.85} x={proj(keep(v), 1160, y2)[0]} y={proj(keep(v), 1160, y2)[1]} s={36} />}
    </g>
  );
};
const mixc2 = (p: number) => (p > 0.5 ? '#e0344e' : undefined);

/* ======================================================================================
   8  Chef Rukmini does not shout. She hands him a fresh slip ... sickle cell anaemia. A real illness, that real people live with.
   ====================================================================================== */
const S8: React.FC<T> = ({t}) => {
  const hand = W(8, 'hands'),
    wr = W(8, 'wrong'),
    peo = W(8, 'people'),
    hae = W(8, 'haemoglobin'),
    sic = W(8, 'sickle');
  if (t < wr - 0.3) {
    /* she does not shout: she holds out a fresh slip, and it passes from her fingers to his palm */
    const v = keep(fly(t, [[L(8) - 0.4, 1150, 560, 1.36], [hand, 1110, 590, 1.32], [wr - 0.3, 1100, 600, 1.36]]));
    const RX = 1330,
      give = t > hand - 0.35;
    const [fx, fy] = at('rukmini_point', RX, 1090, 720, 92, 372),
      [kx, ky] = at('kabir_stand', 900, 1100, 700, 790, 452);
    const p = pr(t, hand + 0.3, hand + 1.1, eio);
    const sx = mix(fx, kx, p),
      sy = mix(fy + 16, ky - 8, p) - Math.sin(p * Math.PI) * 30;
    return (
      <g>
        <Paint />
        <Set id="kitchen" v={v}>
          <Person t={t} id="kabir_stand" x={900} y={1100} gh={700} mood={t > hand + 1.1 ? 'happy' : 'worry'} lx={0.6} ly={0.1} />
          {give ? <Person t={t} id="rukmini_point" x={RX} y={1090} gh={720} /> : <Person t={t} id="rukmini_stand" x={RX + 120} y={1090} gh={720} mood="calm" lx={-0.6} />}
          {give && (
            <g transform={`translate(${sx} ${sy}) rotate(${mix(-8, -4, p)}) scale(${popIn(t, hand - 0.35, 0.3)})`}>
              <Slip x={-88} y={0} s={22} text={RNA.slice(0, 8)} tail={0.3} />
            </g>
          )}
        </Set>
      </g>
    );
  }
  if (t < hae - 0.3) {
    /* one changed letter: GAG becomes GUG, glutamate becomes valine */
    const v = fly(t, [[wr - 0.3, 960, 560, 1.05], [peo, 960, 580, 1.1], [W(8, 'changed'), 960, 640, 1.22], [hae - 0.3, 960, 640, 1.26]]);
    const s = 100,
      x0 = 960 - 4.5 * s,
      ch = pr(t, W(8, 'changed') - 0.1, W(8, 'changed') + 0.5);
    return (
      <g>
        <Paint />
        <Place id="kitchen" v={v} d={0.5} />
        <rect x={0} y={0} width={1920} height={1080} fill="#fff6e4" opacity={0.35} />
        <Layer v={v}>
          <Slip x={x0} y={790} s={s} text="GCUGAGUUU" look={(i) => (i === 4 ? {flip: ch, glow: 0.7} : i >= 3 && i < 6 ? {glow: 0.4} : undefined)} />
          <Bracket x={x0 + 3 * s} y={790} s={s} />
          <path d="M960 710V580" stroke="#c9a878" strokeWidth={6} strokeDasharray="8 8" />
          <Bead x={960} y={480} r={90} k={ch > 0.5 ? 3 : 7} />
          <text x={1080} y={502} fontFamily={fontFamily} fontWeight={800} fontSize={64} fill={ch > 0.5 ? '#b3203a' : NAVY} stroke="#fffaf0" strokeWidth={12} paintOrder="stroke">
            {ch > 0.5 ? 'valine' : 'glutamate'}
          </text>
        </Layer>
        <Card t={t} a={wr} x={960} y={150} s={56} c={NAVY}>
          one changed letter
        </Card>
      </g>
    );
  }
  /* a quiet look at the blood: round cells, and one sickle-shaped */
  const v = keep(fly(t, [[hae - 0.3, 760, 470, 1.2], [LE(8) + 0.6, 800, 480, 1.26]]));
  return (
    <g>
      <Paint />
      <Set id="kitchen" v={v} op={1} />
      <g>
        <circle cx={960} cy={540} r={420} fill="#fffaf0" stroke={INK} strokeWidth={6} />
        <clipPath id="vein">
          <circle cx={960} cy={540} r={404} />
        </clipPath>
        <g clipPath="url(#vein)">
          <rect x={500} y={100} width={900} height={900} fill="#ffe2dc" />
          <path d="M500 330Q960 290 1420 330V750Q960 790 500 750Z" fill="#ffc8c0" stroke="#e08a8a" strokeWidth={6} />
          {[...Array(12)].map((_, i) => {
            const x = 420 + ((i * 150 + (t - hae) * 50) % 1100),
              y = 410 + rnd(i * 3) * 260;
            return i === 5 ? null : <Blood key={i} x={x} y={y} r={46} a={rnd(i) * 40} />;
          })}
          <Glow x={mix(820, 1080, pr(t, hae, LE(8) + 0.6, lin))} y={540} r={160} c="#fff6e0" o={0.9} />
          <Blood x={mix(820, 1080, pr(t, hae, LE(8) + 0.6, lin))} y={560 + sn(t, 3) * 20} r={80} a={-10 + sn(t, 4) * 6} sick />
        </g>
        <circle cx={960} cy={540} r={404} fill="none" stroke={GOLDC} strokeWidth={10} />
      </g>
      <Card t={t} a={hae} b={sic - 0.1} x={960} y={1010} s={54} c="#b3203a">
        haemoglobin
      </Card>
      <Card t={t} a={sic} x={960} y={1010} s={54} c="#b3203a">
        sickle cell anaemia
      </Card>
    </g>
  );
};

/* ======================================================================================
   9  So Kabir copies carefully, and takes the slip to the ribosome ... Waiters called transfer RNA ... wears three letters that fit its codon.
   ====================================================================================== */
const S9: React.FC<T> = ({t}) => {
  const tk = W(9, 'takes'),
    rib = W(9, 'ribosome'),
    wai = W(9, 'Waiters'),
    car = W(9, 'carries'),
    wea = W(9, 'wears'),
    fit = W(9, 'fit');
  if (t < rib - 0.4) {
    /* through the kitchen with the slip across both palms */
    const p = pr(t, L(9) - 0.3, rib - 0.4, lin);
    const kx = mix(1150, 1750, p);
    const v = keep(fly(t, [[L(9) - 0.4, 1200, 600, 1.35], [rib - 0.4, 1500, 600, 1.4]]));
    const bob = Math.abs(Math.sin(t * 6)) * 12;
    const gh = 640,
      [lx, ly] = at('kabir_stand', kx, 1110 - bob, gh, 70, 420),
      [rx, ry] = at('kabir_stand', kx, 1110 - bob, gh, 830, 420);
    return (
      <g>
        <Paint />
        <Set id="kitchen" v={v}>
          <Person t={t} id="kabir_stand" x={kx} y={1110 - bob} gh={gh} mood="happy2" lx={0.6} a={sn(t, 0.33) * 2} />
          <path d={`M${lx} ${ly}Q${(lx + rx) / 2} ${ly + 120} ${rx} ${ry}`} stroke={INK} strokeWidth={50} fill="none" strokeLinecap="round" />
          <path d={`M${lx} ${ly}Q${(lx + rx) / 2} ${ly + 120} ${rx} ${ry}`} stroke="#fdf4dc" strokeWidth={42} fill="none" strokeLinecap="round" />
          {[...RNA.slice(0, 12)].map((c, i) => {
            const q = (i + 0.5) / 12,
              x = (1 - q) * (1 - q) * lx + 2 * q * (1 - q) * ((lx + rx) / 2) + q * q * rx,
              y = (1 - q) * (1 - q) * ly + 2 * q * (1 - q) * (ly + 120) + q * q * ry;
            return <Letter key={i} x={x} y={y} s={30} ch={c} card={false} />;
          })}
          {[0, 1, 2].map((i) => (
            <rect key={i} x={kx - 600 - i * 90 - ((t * 400) % 200)} y={760 + i * 70} width={120} height={8} rx={4} fill="#fff" opacity={0.5} />
          ))}
        </Set>
        <Card t={t} a={W(9, 'carefully')} b={rib - 0.5} x={700} y={160} s={52} c="#25a05a">
          carefully this time
        </Card>
      </g>
    );
  }
  /* the stove that reads codons, and the waiters */
  const v = fly(t, [[rib - 0.4, 960, 520, 1.02], [wai, 980, 560, 1.06], [car - 0.2, 1240, 760, 1.5], [fit, 1240, 760, 1.6], [LE(9) + 0.6, 1250, 760, 1.62]]);
  const wx = (i: number) => mix(2300 + i * 200, 820 + i * 260, pr(t, wai - 0.2 + i * 0.25, wai + 0.9 + i * 0.25, eo));
  const hero = 2,
    up = pr(t, car - 0.3, car + 0.2, back),
    hy = 1010 - 40 * up,
    hs = 0.9 + 0.12 * up;
  return (
    <g>
      <Paint />
      <Place id="stove" v={v} d={0.75} />
      <Layer v={v} d={0.75}>
        <Glow x={960} y={600} r={500} c="#fff0b0" o={0.4 + 0.15 * sn(t, 1.5)} />
        <Glow x={960} y={300} r={170} c="#fff6c0" o={pr(t, rib, rib + 0.4)} />
        {[...Array(5)].map((_, i) => {
          const q = (t * 0.4 + i / 5) % 1;
          return <circle key={i} cx={700 + i * 120 + sn(t, 2, i) * 20} cy={470 - q * 300} r={30 + q * 40} fill="#fff" opacity={0.25 * Math.sin(q * Math.PI)} />;
        })}
      </Layer>
      <Layer v={v}>
        {/* the slip feeds through the stove's mouth, and the gauges wake up */}
        {t > rib + 0.9 && (
          <g opacity={pr(t, rib + 0.9, rib + 1.3)}>
            <Slip x={880} y={655} s={46} text={RNA} n={Math.min(14, Math.floor((t - rib - 0.9) * 5))} tail={0.3} />
          </g>
        )}
        {t > rib + 0.9 &&
          [0, 1, 2].map((i) => {
            const q = ((t - rib) * 0.7 + i / 3) % 1;
            return <circle key={i} cx={1150 + i * 90 + sn(t, 2, i) * 16} cy={560 - q * 260} r={26 + q * 40} fill="#fff" opacity={0.35 * Math.sin(q * Math.PI)} />;
          })}
        <Person t={t} id="kabir_stand" x={330} y={1060 - (t > rib + 0.9 && t < rib + 1.6 ? Math.abs(Math.sin((t - rib - 0.9) * 9)) * 30 : 0)} gh={600} mood={t > rib + 0.9 ? 'happy' : 'happy2'} lx={0.6} ly={-0.3} o={1 - pr(t, car - 0.4, car)} />
        {/* the slip he carried all the way here goes into the stove's mouth */}
        {(() => {
          const f = pr(t, rib - 0.1, rib + 0.9, eio);
          if (f >= 1) return t < rib + 1.3 ? <Spark x={900} y={690} r={70 * Math.sin(pr(t, rib + 0.9, rib + 1.3) * Math.PI)} c="#fff6a0" /> : null;
          const [lx, ly] = at('kabir_stand', 330, 1060, 600, 70, 420),
            [rx, ry] = at('kabir_stand', 330, 1060, 600, 830, 420);
          const mx = (lx + rx) / 2,
            my = ly;
          const tx = mix(0, 900 - mx, f),
            ty = mix(0, 690 - my, f) - Math.sin(f * Math.PI) * 160,
            sc = 1 - f * 0.75;
          return (
            <g transform={`translate(${mx + tx} ${my + ty}) scale(${sc}) rotate(${f * -20}) translate(${-mx} ${-my})`}>
              <path d={`M${lx} ${ly}Q${mx} ${ly + 110} ${rx} ${ry}`} stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" />
              <path d={`M${lx} ${ly}Q${mx} ${ly + 110} ${rx} ${ry}`} stroke="#fdf4dc" strokeWidth={38} fill="none" strokeLinecap="round" />
              {[...RNA.slice(0, 10)].map((c, i) => {
                const q = (i + 0.5) / 10,
                  x = (1 - q) * (1 - q) * lx + 2 * q * (1 - q) * mx + q * q * rx,
                  y = (1 - q) * (1 - q) * ly + 2 * q * (1 - q) * (ly + 110) + q * q * ry;
                return <Letter key={i} x={x} y={y} s={28} ch={c} card={false} />;
              })}
            </g>
          );
        })()}
        {[0, 1, 2, 3].map((i) => (
          <Waiter key={i} t={t} x={wx(i)} y={i === hero ? hy : 1010} s={i === hero ? hs : 0.9} badge={anti(codon(i))} k={AA[i].k} walk={pr(t, wai + 0.9 + i * 0.25, wai + 0.6 + i * 0.25) < 1 ? 1 : 0} mood={i === hero && t > fit ? 'happy' : 'calm'} seed={i * 1.3} glow={i === hero ? pr(t, car, car + 0.3) * 0.7 : 0} />
        ))}
        {/* the codon that this waiter's three letters fit */}
        {t > wea && (
          <g opacity={pr(t, wea, wea + 0.3)}>
            <Tile x={wx(hero)} y={mix(1200, hy + 52, pr(t, wea, wea + 0.5, eo))} s={38} w3={codon(hero)} />
            {[0, 1, 2].map((j) => (
              <path key={j} d={`M${wx(hero) + (j - 1) * 34} ${hy + 26}V${hy + 4}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={pr(t, fit - 0.2, fit + 0.2)} />
            ))}
          </g>
        )}
      </Layer>
      <Point t={t} a={rib} b={wai} x={proj(v, 960, 280)[0]} y={proj(v, 960, 280)[1]} dx={-430} dy={-60} s={56} c="#fff7e2">
        RIBOSOME
      </Point>
      <NotScale o={pr(t, rib, rib + 0.4) * (1 - pr(t, wai, wai + 0.3))} />
      <Card t={t} a={W(9, 'transfer')} b={car - 0.2} x={1300} y={150} s={56} c="#2c63d6">
        transfer RNA
      </Card>
      {t > car && <Point t={t} a={car + 0.1} b={wea} x={proj(v, wx(hero) + 70 * hs, hy - hs * 264)[0]} y={proj(v, wx(hero) + 70 * hs, hy - hs * 264)[1]} dx={-260} dy={-60} s={46}>amino acid</Point>}
      <Card t={t} a={fit - 0.1} x={960} y={150} s={56} c={NAVY}>
        fits its codon
      </Card>
    </g>
  );
};

/* ======================================================================================
   10  Codon. Matching waiter. Click ... a peptide bond, and moves on three letters. Click. Click. Click. This is translation.
   Inside the slot of the stove.
   ====================================================================================== */
const SLIP_Y = 688,
  S10s = 56,
  SITE = 960; // the middle of the reading place
const docks = () => [W(10, 'Matching') + 0.1, W(10, 'ties'), W(10, 'Click', 2), W(10, 'Click', 3), W(10, 'Click', 4)];
const shifts = () => [W(10, 'The') - 0.1, W(10, 'moves') + 0.1, W(10, 'Click', 2) + 0.2, W(10, 'Click', 3) + 0.2, W(10, 'Click', 4) + 0.2];
/** when waiter i docks on its codon */
const dockAt = (i: number) => {
  const D = docks(),
    S = shifts();
  return i < D.length ? D[i] : S[S.length - 1] + 0.5 + (i - D.length) * 0.4;
};
const Reader: React.FC<{t: number; v: View; extra?: number; stopAt?: number; keyIn?: number; letGo?: number}> = ({t, v, extra = 0, stopAt, keyIn = 0, letGo = 0}) => {
  const S = shifts(),
    s = S10s;
  const kc = S.reduce((n, a) => n + pr(t, a, a + 0.3, eio), 0) + extra; // how many codons the slip has moved on
  const codonX = (i: number) => SITE - 1.5 * s + (i + 0.5) * 3 * s - kc * 3 * s + 0.0;
  const slipX = codonX(0) - 1.5 * s - START * s;
  const nWait = Math.min(7, 5 + Math.floor(extra));
  // the newest waiter that has docked holds the whole chain on its tray
  let last = -1;
  for (let i = 0; i < nWait; i++) if (t > dockAt(i)) last = i;
  const trayOf = (i: number): P => [codonX(i) + 0.86 * 70, SLIP_Y - s * 0.68 - 0.86 * (214 + 50)];
  return (
    <g>
      <Slip x={slipX} y={SLIP_Y} s={s} text={RNA} look={(i) => (stopAt !== undefined && i >= START + stopAt * 3 && i < START + stopAt * 3 + 3 ? {glow: 0.8, c: '#d62839'} : undefined)} />
      {/* the reading place: a gold frame round one codon */}
      <Bracket x={SITE - 1.5 * s} y={SLIP_Y} s={s} c="#ffd23a" />
      {[...Array(nWait)].map((_, i) => {
        const d = dockAt(i);
        const arrive = pr(t, d - 0.6, d, eo);
        if (arrive <= 0) return null;
        const nd = i + 1 < nWait ? dockAt(i + 1) : 1e9,
          go = i + 1 < S.length ? S[i + 1] : nd + 0.4;
        const leave = i < nWait - 1 ? pr(t, go + 0.3, go + 1.0, ei) : 0;
        const x = codonX(i) + (1 - arrive) * 500 - leave * 260,
          y = SLIP_Y - s * 0.68 - (1 - arrive) * 320 - leave * 300;
        const docked = t > d;
        return (
          <g key={i} opacity={1 - leave}>
            <Waiter t={t} x={x} y={y} s={0.86} badge={anti(codon(i))} k={AA[i].k} bead={i <= last ? 0 : 1} mood={docked ? 'happy' : 'look'} seed={i} />
            {docked && t < d + 0.35 && <Spark x={x} y={SLIP_Y - s * 0.7} r={60 * Math.sin(pr(t, d, d + 0.35) * Math.PI)} c="#fff6a0" />}
          </g>
        );
      })}
      {/* the growing chain, handed on from tray to tray */}
      {last >= 0 &&
        (() => {
          const hop = last > 0 ? pr(t, dockAt(last), dockAt(last) + 0.35, eio) : 1;
          const A = trayOf(Math.max(0, last - 1)),
            Bp = trayOf(last);
          const off = (back: number, j: number): P => {
            const a = -2.4 + back * 0.32 + sn(t, 3, j * 0.1) * 0.05;
            return [Math.cos(a) * back * 60 * (1 - letGo * 0.3), Math.sin(a) * back * 40 - back * back * 3 - letGo * back * 10];
          };
          const n = last + 1;
          // the newest bead stays on its own tray; the older ones swing over from the last tray
          const pts: P[] = [...Array(n)].map((_, j) => {
            if (j === last) return [Bp[0], Bp[1] - letGo * 300] as P;
            const o0 = off(last - 1 - j, j),
              o1 = off(last - j, j);
            return [mix(A[0] + o0[0], Bp[0] + o1[0], hop), mix(A[1] + o0[1], Bp[1] + o1[1], hop) - letGo * 300] as P;
          });
          return <Chain pts={pts} r={23} ks={[...Array(n)].map((_, j) => AA[j % 7].k)} link={(j) => pr(t, dockAt(j + 1), dockAt(j + 1) + 0.3)} t={t} />;
        })()}
      {keyIn > 0 && <Key t={t} x={mix(1500, SITE, keyIn)} y={SLIP_Y - s * 0.7} s={0.9} a={(1 - keyIn) * 20} />}
    </g>
  );
};
const S10: React.FC<T> = ({t}) => {
  const pep = W(10, 'peptide'),
    tra = W(10, 'translation');
  const v = fly(t, [[L(10) - 0.4, 980, 600, 1.5], [pep, 900, 560, 1.55], [W(10, 'Click', 2), 960, 580, 1.45], [tra, 960, 540, 1.1], [LE(10) + 0.6, 960, 520, 1.04]]);
  const extra = t > tra - 0.4 ? Math.min(1, (t - tra + 0.4) * 2.5) : 0;
  return (
    <g>
      <Paint />
      <Place id="stove" v={v} d={0.8} />
      <Layer v={v} d={0.8}>
        <Glow x={960} y={590} r={420} c="#fff2b8" o={0.5 + 0.1 * sn(t, 0.8)} />
      </Layer>
      <Layer v={v}>
        <Reader t={t} v={v} extra={extra} />
      </Layer>
      <Card t={t} a={W(10, 'Codon')} b={W(10, 'Click') - 0.1} x={960} y={140} s={56} c="#e8960c">
        codon + matching waiter
      </Card>
      <Card t={t} a={pep} b={W(10, 'moves')} x={960} y={140} s={56} c="#e8960c">
        peptide bond
      </Card>
      <Card t={t} a={W(10, 'three')} b={W(10, 'Click', 2)} x={960} y={140} s={56} c="#e8960c">
        3 letters on
      </Card>
      <Pop t={t} a={tra} x={960} y={150} s={110} c="#fff" edge="#2c63d6">
        translation
      </Pop>
    </g>
  );
};

/* ======================================================================================
   11  Then, a stop word. No waiter wears stop. A release factor comes instead ... it folds up ... a standing ovation.
   ====================================================================================== */
const S11: React.FC<T> = ({t}) => {
  const stp = W(11, 'stop'),
    wai = W(11, 'waiter'),
    rel = W(11, 'release'),
    let_ = W(11, 'let'),
    fold = W(11, 'folds'),
    pro = W(11, 'protein'),
    nod = W(11, 'nods'),
    ova = W(11, 'standing'),
    cutC = W(11, 'Chef') - 0.3;
  if (t < cutC) {
    const v = fly(t, [[L(11) - 0.4, 940, 560, 1.42], [rel, 990, 570, 1.4], [let_, 960, 480, 1.25], [fold, 960, 420, 1.2], [cutC, 960, 400, 1.3]]);
    const fp = pr(t, fold - 0.3, fold + 1.2, eio);
    // the stop codon UAA is codon 7 of the recipe; the slip is moved so that it sits in the reading place
    const extra0 = 2;
    return (
      <g>
        <Paint />
        <Place id="stove" v={v} d={0.8} />
        <Layer v={v} d={0.8}>
          <Glow x={960} y={590} r={420} c="#fff2b8" o={0.5} />
        </Layer>
        <Layer v={v}>
          {fp <= 0 ? (
            <g>
              <Stop x={SITE} y={SLIP_Y - 190 - 60 * (1 - pr(t, stp, stp + 0.3, back))} r={70 * popIn(t, stp)} o={1 - pr(t, rel - 0.5, rel - 0.15)} />
              <Reader t={1e4} v={v} extra={extra0} stopAt={7} keyIn={pr(t, rel - 0.4, rel + 0.5, eo)} letGo={pr(t, let_, let_ + 0.6, eo)} />
              {/* two waiters check their badges, shrug, and leave */}
              {[0, 1].map((i) => {
                const a = pr(t, stp - 0.2 + i * 0.3, stp + 0.5 + i * 0.3, eo),
                  b = pr(t, rel - 0.6 + i * 0.2, rel + 0.3 + i * 0.2, ei);
                return <Waiter key={i} t={t} x={mix(1700 + i * 200, 1180 + i * 170, a) + b * 900} y={SLIP_Y - 12} s={0.8} badge={['CCA', 'GUG'][i]} k={[8, 12][i]} mood={t > wai ? 'shrug' : 'look'} seed={i + 3} />;
              })}
            </g>
          ) : (
            /* the string is let go and folds up into one shape: the protein */
            <g>
              <Slip x={SITE - 1.5 * S10s - (START + 21) * S10s} y={SLIP_Y + fp * 200} s={S10s} text={RNA} />
              <Key t={t} x={SITE + pr(t, fold - 0.3, fold + 0.5, ei) * 1300} y={SLIP_Y - S10s * 0.7} s={0.9} />
              {fp < 1 && (
                <g opacity={1 - fp}>
                  <Waiter t={t} x={SITE - 3 * S10s - fp * 500} y={SLIP_Y - S10s * 0.68 - fp * 160} s={0.86} badge={anti(codon(6))} k={AA[6].k} bead={0} mood="happy" seed={6} walk={1} />
                </g>
              )}
              {(() => {
                // where the chain hung when it was let go (as the reader drew it), and the folded shape
                const tx = SITE - 3 * S10s + 0.86 * 70,
                  ty = SLIP_Y - S10s * 0.68 - 0.86 * 264 - 300;
                const F: P[] = [[-70, 40], [-20, 80], [40, 60], [60, 0], [10, -40], [-50, -30], [-10, 10]];
                const pts = [...Array(7)].map((_, j) => {
                  const back = 6 - j,
                    a = -2.4 + back * 0.32;
                  const x0 = tx + Math.cos(a) * back * 60 * 0.7,
                    y0 = ty + Math.sin(a) * back * 40 - back * back * 3 - back * 10;
                  const w = sn(t, 2.6, j * 0.3) * 4;
                  return [mix(x0, 960 + F[j][0] * 1.6 + w, fp), mix(y0, 340 + F[j][1] * 1.6 + w, fp)] as P;
                });
                return <Chain pts={pts} r={mix(23, 34, fp)} ks={AA.map((x) => x.k)} t={t} />;
              })()}
              <Glow x={960} y={330} r={260} c="#fff6c0" o={pr(t, pro - 0.3, pro + 0.2) * 0.7} />
            </g>
          )}
        </Layer>
        <Card t={t} a={wai} b={rel - 0.1} x={960} y={140} s={54} c="#d62839">
          no waiter wears stop
        </Card>
        <Card t={t} a={rel} b={fold - 0.3} x={960} y={140} s={56} c="#2c63d6">
          release factor
        </Card>
        <Pop t={t} a={pro - 0.1} x={960} y={140} s={110} c="#fff" edge="#25a05a">
          protein
        </Pop>
      </g>
    );
  }
  /* the chef nods once; far off, one waiter claps */
  const v = keep(fly(t, [[cutC, 1640, 520, 1.85], [nod + 0.7, 1650, 500, 1.95], [ova - 0.5, 1600, 520, 1.9], [ova + 0.3, 1250, 600, 1.3], [LE(11) + 0.6, 1230, 600, 1.34]]));
  const nd = t > nod && t < nod + 0.8 ? Math.sin(pr(t, nod, nod + 0.8) * Math.PI) : 0;
  return (
    <g>
      <Paint />
      <Set id="kitchen" v={v}>
        <Person t={t} id="kabir_stand" x={1180} y={1100} gh={700} mood={t > ova ? 'laugh' : 'happy2'} lx={0.6} ly={-0.2} />
        <g transform={`translate(0 ${nd * 14})`}>
          <Person t={t} id="rukmini_stand" x={1680} y={1100} gh={720} mood="calm" lx={-0.6} ly={nd * 0.8} shut={nd > 0.4 ? 1 : 0} a={nd * -1.5} />
        </g>
        <Waiter t={t} x={880} y={742} s={0.55} badge="UAC" k={0} bead={0} mood={t > ova ? 'clap' : 'calm'} seed={7} />
      </Set>
      {t > ova && <Pop t={t} a={ova + 0.1} x={proj(v, 880, 560)[0] - 40} y={proj(v, 880, 560)[1]} s={56} c="#fff" edge="#e8960c" r={-8}>clap!</Pop>}
    </g>
  );
};

/* ======================================================================================
   12  Now she says the strangest thing. Next door is a kitchen in a mango ... a bacterium ... the same dictionary. A mushroom, a tiger, you.
   ====================================================================================== */
const S12: React.FC<T> = ({t}) => {
  const nx = W(12, 'Next'),
    man = W(12, 'mango'),
    bac = W(12, 'bacterium'),
    ne = W(12, 'Nearly'),
    dic = W(12, 'dictionary'),
    mus = W(12, 'mushroom'),
    tig = W(12, 'tiger'),
    you = W(12, 'you');
  const whip = pr(t, nx - 0.1, nx + 0.5, ei);
  if (t < nx + 0.5) {
    const v = keep(fly(t, [[L(12) - 0.4, 1350, 520, 1.4], [nx - 0.1, 1300, 520, 1.45]]));
    return (
      <g>
        <Paint />
        <g transform={`translate(${whip * 2400} 0)`}>
          <Set id="kitchen" v={v}>
            <Person t={t} id="rukmini_point" x={1600} y={1110} gh={720} />
            <Person t={t} id="kabir_stand" x={1050} y={1120} gh={680} mood={t > W(12, 'strangest') ? 'shock' : 'calm'} lx={0.6} />
          </Set>
        </g>
        {whip > 0 && (
          <g transform={`translate(${-2400 + whip * 2400} 0)`}>
            <Place id="orchard" v={{cx: 960, cy: 540, z: 1.05}} />
          </g>
        )}
        {whip > 0 && <rect width={1920} height={1080} fill="#fff8e0" opacity={Math.sin(whip * Math.PI) * 0.5} />}
      </g>
    );
  }
  const v = fly(t, [[nx + 0.5, 960, 540, 1.05], [man, 900, 560, 1.12], [bac, 1000, 560, 1.1], [dic, 960, 540, 1.2], [mus - 0.2, 960, 560, 1.0], [LE(12) + 0.6, 960, 560, 1.04]]);
  const rowP = pr(t, mus - 0.4, mus, eio);
  return (
    <g>
      <Paint />
      <Place id="orchard" v={v} d={0.5} />
      <Layer v={v}>
        <g opacity={1 - rowP}>
          <Mango t={t} x={mix(700, 640, rowP)} y={mix(1300, 560, pr(t, nx + 0.4, man + 0.3, eo))} s={1.15} />
          <Bacterium t={t} x={mix(2400, 1360, pr(t, bac - 0.6, bac + 0.3, eo))} y={500} s={1} />
          {t > dic - 0.2 &&
            [
              [640, 560],
              [1360, 500],
            ].map(([x, y], i) => <Sparks key={i} t={t} n={6} x={x - 80} y={y - 100} w={160} h={160} c="#fff6c0" r={20} />)}
        </g>
        {rowP > 0 && (
          <g>
            {[
              [mus, 460],
              [tig, 960],
              [you, 1460],
            ].map(([a, x], i) => {
              const p = popIn(t, a as number);
              if (p <= 0) return null;
              return (
                <g key={i} transform={`translate(${x} 520) scale(${p})`}>
                  <circle r={210} fill="#fffaf0" stroke={INK} strokeWidth={6} />
                  <circle r={196} fill="none" stroke={GOLDC} strokeWidth={10} />
                  <clipPath id={`win${i}`}>
                    <circle r={190} />
                  </clipPath>
                  <g clipPath={`url(#win${i})`}>
                    <circle r={190} fill={['#e6f6ff', '#fff1d6', '#ffe9f0'][i]} />
                    {i === 0 && <Mushroom t={t} x={0} y={150} s={0.8} />}
                    {i === 1 && <Tiger t={t} x={-280} y={-20} w={560} snore={0} />}
                    {i === 2 && (
                      <g>
                        {/* a mirror: you */}
                        <ellipse cx={0} cy={-10} rx={110} ry={150} fill="url(#pRoyal)" stroke={INK} strokeWidth={6} opacity={0.35} />
                        <path d="M-60 -110L-20 -150M-70 -60L10 -140" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
                        <Txt x={0} y={30} s={84} c={NAVY}>
                          YOU
                        </Txt>
                      </g>
                    )}
                  </g>
                  <g transform="translate(130 140) scale(.5)">
                    <Book t={t} x={0} y={0} w={180} open={0} title="CODE" />
                  </g>
                </g>
              );
            })}
          </g>
        )}
      </Layer>
      <Card t={t} a={man - 0.4} b={bac - 0.1} x={640} y={150} s={52} c="#e8960c">
        a mango
      </Card>
      <Card t={t} a={bac} b={ne - 0.1} x={1360} y={150} s={52} c="#1d7a45">
        a bacterium
      </Card>
      <Pop t={t} a={ne} b={mus - 0.4} x={960} y={150} s={84} c="#fff" edge="#2c63d6">
        nearly universal
      </Pop>
      <Card t={t} a={mus - 0.2} x={960} y={900} s={52} c="#2c63d6">
        the same code
      </Card>
    </g>
  );
};

/* ======================================================================================
   13  So why is a tiger not a mango? Not the alphabet. The order ... about a hundred years. And no, there is no real Kabir. Molecules do all the work.
   ====================================================================================== */
const S13: React.FC<T> = ({t}) => {
  const why = W(13, 'why'),
    alp = W(13, 'alphabet'),
    ord = W(13, 'order'),
    cop = W(13, 'copy') - 0.3,
    hun = W(13, 'hundred'),
    no = W(13, 'no'),
    kab = W(13, 'Kabir'),
    mol = W(13, 'Molecules');
  if (t < cop) {
    const v = fly(t, [[L(13) - 0.4, 960, 560, 1.08], [alp, 960, 540, 1.02], [ord, 960, 560, 1.06], [cop, 960, 580, 1.1]]);
    const re = pr(t, ord - 0.2, ord + 0.9, eio);
    const tigerSeq = 'ATGCCGGTAGCA',
      mangoSeq = 'GACCTGTGCAGA';
    // the same twelve letters, moved into a different order
    const perm = [1, 6, 10, 8, 2, 0, 5, 4, 11, 7, 3, 9];
    return (
      <g>
        <Paint />
        <Place id="archive" v={v} d={0.4} />
        <Warm />
        <Layer v={v}>
          {/* the two of them slide in to face each other: why is one a tiger and the other a mango? */}
          <Tiger t={t} x={mix(-900, 150, pr(t, L(13) - 0.4, why + 0.3, eo))} y={700} w={700} snore={0} />
          <Mango t={t} x={mix(2400, 1450, pr(t, L(13) - 0.2, why + 0.5, eo))} y={860 - Math.abs(Math.sin(t * 5)) * 30 * (1 - pr(t, why + 0.3, why + 0.8))} s={0.72} win={0} />
          {[0, 1].map((r) => (
            <g key={r}>
              {[...tigerSeq].map((c, i) => {
                const j = r === 0 ? i : perm[i];
                const x0 = (r === 0 ? 200 : 1130) + i * 54,
                  x1 = (r === 0 ? 200 : 1130) + j * 54;
                const x = r === 0 ? x0 : mix(x0, x1, re),
                  y = 470 - (r === 1 ? Math.sin(re * Math.PI) * 60 * (i % 2 ? 1 : -1) : 0);
                return <Letter key={i} x={x} y={y} s={52} ch={c} o={popIn(t, alp - 0.3 + i * 0.04)} />;
              })}
              {/* the beads each order makes */}
              <Chain pts={[...Array(4)].map((_, i) => [(r === 0 ? 260 : 1190) + i * 160, 570 + (r === 1 ? Math.sin(i * 2 + re * 3) * 30 * re : 0)] as P)} r={30} ks={r === 0 ? [0, 5, 3, 6] : re > 0.5 ? [1, 4, 11, 10] : [0, 5, 3, 6]} o={pr(t, alp + 0.3, alp + 0.6)} />
            </g>
          ))}
          <text x={960} y={560} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={150} fill="#fff" stroke={NAVY} strokeWidth={14} paintOrder="stroke" opacity={cl(popIn(t, why))} transform={`rotate(${sn(t, 1.2) * 8} 960 510) translate(0 ${-Math.abs(sn(t, 0.8)) * 16})`}>
            ?
          </text>
        </Layer>
        <Card t={t} a={alp} b={ord - 0.1} x={960} y={150} s={54} c="#2c63d6">
          same 4 letters
        </Card>
        <Pop t={t} a={ord} x={960} y={150} s={110} c="#fff" edge="#b3203a">
          the order
        </Pop>
      </g>
    );
  }
  if (t < no - 0.2) {
    /* one copy of the book, read one letter a second: about a hundred years */
    const v = fly(t, [[cop, 900, 760, 1.25], [hun - 1, 960, 640, 1.18], [no - 0.2, 980, 600, 1.2]]);
    const yrs = Math.round(100 * pr(t, W(13, 'second'), hun + 0.3, (x) => x));
    return (
      <g>
        <Paint />
        <Place id="archive" v={v} d={0.6} />
        <Warm />
        <Layer v={v}>
          <Desk x={700} y={930} w={520} />
          <Book t={t} x={700} y={880} w={260} open={1} scroll={(t - cop) * 4} />
          <Person t={t} id="kabir_read" x={430} y={1240} gh={560} mood={t > hun ? 'worry' : 'calm'} lx={0.6} ly={0.6} />

          {[...Array(8)].map((_, i) => {
            const q = (t * 0.8 + i / 8) % 1;
            return <Letter key={i} x={700 + (rnd(i) - 0.5) * 200} y={830 - q * 400} s={40} ch={'ATGC'[i % 4]} o={Math.sin(q * Math.PI)} card={false} />;
          })}
        </Layer>
        <Clock x={1480} y={380} r={150} turns={(t - cop) * (t > W(13, 'second') ? 6 : 0.5)} />
        {t > W(13, 'second') && (
          <text x={1480} y={680} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={90} fill="#b3203a" stroke="#fffaf0" strokeWidth={12} paintOrder="stroke">
            {yrs} years
          </text>
        )}
        {/* the years pass: cobwebs spin across the corner of the clock */}
        {yrs > 2 && (
          <g transform="translate(1636 222)" opacity={0.9 * cl(yrs / 30)} stroke="#7d7390" strokeWidth={3.5} fill="none" strokeLinecap="round">
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M0 0L${-Math.cos((i * Math.PI) / 8) * 170 * cl(yrs / 60)} ${Math.sin((i * Math.PI) / 8) * 170 * cl(yrs / 60)}`} />
            ))}
            {[0.35, 0.6, 0.85].map((r, j) =>
              yrs > 20 + j * 25 ? (
                <path key={j} d={[0, 1, 2, 3].map((i) => {
                  const a0 = (i * Math.PI) / 8, a1 = ((i + 1) * Math.PI) / 8, R = 170 * r;
                  return `${i ? '' : `M${-Math.cos(a0) * R} ${Math.sin(a0) * R}`}Q${-Math.cos((a0 + a1) / 2) * R * 0.8} ${Math.sin((a0 + a1) / 2) * R * 0.8} ${-Math.cos(a1) * R} ${Math.sin(a1) * R}`;
                }).join('')} />
              ) : null,
            )}
          </g>
        )}
        <Card t={t} a={W(13, 'letter') - 0.1} b={no - 0.3} x={800} y={140} s={52} c="#2c63d6">
          1 letter a second
        </Card>
      </g>
    );
  }
  /* there is no real Kabir: he folds away like paper, and molecules carry on */
  const v = keep(fly(t, [[no - 0.2, 960, 600, 1.2], [LE(13) + 0.6, 960, 600, 1.26]]));
  const peel = pr(t, kab - 0.2, kab + 0.6, ei);
  const s = 60,
    x0 = 260,
    y0 = 930;
  const kc = (t - mol) * 2;
  return (
    <g>
      <Paint />
      <Set id="archive" v={v}>
        <Warm />
        {peel < 1 && (
          <g transform={`translate(1200 1100) scale(${1 - peel} 1) rotate(${peel * 8}) translate(-1200 -1100)`}>
            <Person t={t} id="kabir_stand" x={mix(1700, 1200, pr(t, no - 0.4, kab - 0.4, eo))} y={1100 - (t < kab - 0.4 ? Math.abs(Math.sin(t * 7)) * 20 : 0)} gh={700} mood={t > W(13, 'real') ? 'sly' : 'happy'} lx={-0.4} a={sn(t, 1.3) * 2} />
          </g>
        )}
        <Slip x={x0 - Math.max(0, kc) * 3 * s} y={y0} s={s} text={RNA + RNA} />
        {t > mol - 0.3 && (
          <g opacity={pr(t, mol - 0.3, mol + 0.3)}>
            {/* the ribosome as molecules really are: two rounded parts, no stove, no cook */}
            <g transform={`translate(960 ${y0 - 30}) scale(1.15)`} stroke={INK} strokeWidth={5}>
              <path d="M-190 -100Q-200 -230 -60 -240Q20 -270 100 -230Q210 -210 195 -100Q180 -10 0 -6Q-170 -10 -190 -100Z" fill="url(#pLobeA)" />
              <path d="M-150 30Q-160 -40 -40 -40H60Q160 -40 150 30Q130 100 0 104Q-130 100 -150 30Z" fill="url(#pLobeB)" />
              {[[-90, -170], [30, -200], [120, -130], [-140, -90]].map(([a, b], i) => (
                <circle key={i} cx={a} cy={b} r={16} fill="#fff" opacity={0.25} stroke="none" />
              ))}
              <ellipse cx={-70} cy={-190} rx={50} ry={20} fill="#fff" opacity={0.45} stroke="none" transform="rotate(-15 -70 -190)" />
            </g>
            {[0, 1].map((i) => {
              const q = ((t - mol) * 0.6 + i * 0.5) % 1;
              return (
                <g key={i} transform={`translate(${mix(1650, 500, q)} ${y0 - 330 - Math.sin(q * Math.PI) * 140}) rotate(${q * 40 - 20}) scale(1.8)`} stroke={INK} strokeWidth={4}>
                  <path d="M-14 0V-90H40V-60H14V0Z" fill="#ffe6a8" />
                  <Bead x={40} y={-110} r={20} k={i + 3} />
                </g>
              );
            })}
          </g>
        )}
      </Set>
      <Pop t={t} a={mol} x={960} y={190} s={96} c="#fff" edge="#25a05a">
        molecules
      </Pop>
      <Card t={t} a={W(13, 'real')} b={mol - 0.1} x={960} y={150} s={54} c="#b3203a">
        no real cook
      </Card>
    </g>
  );
};

/* ======================================================================================
   14  Back in the tiger, the whisker is a little longer ... by a boy who sneezed.
   ====================================================================================== */
const S14: React.FC<T> = ({t}) => {
  const lon = W(14, 'longer'),
    sl = W(14, 'sleeps'),
    four = W(14, 'four'),
    boy = W(14, 'boy'),
    snz = W(14, 'sneezed'),
    end = LE(14);
  const u = kf(t, [[L(14) - 0.6, 1.0], [L(14) + 1.0, 2]], eio);
  const {Z, C} = nest(u);
  // after the pull-out, a slow push on the tiger's face, then a gentle drift back for the last card
  const v = keep(fly(t, [[L(14) + 1.0, 960, 540, 1.0], [lon - 0.4, 1280, 760, 1.55], [sl, 1240, 760, 1.5], [boy - 0.6, 1290, 780, 1.62], [end + 0.8, 1150, 700, 1.25], [end + 6.5, 1060, 640, 1.15]]));
  const grow = pr(t, lon - 0.3, lon + 0.8, eo);
  const tw = t > snz - 0.1 && t < snz + 1.2 ? Math.sin(pr(t, snz - 0.1, snz + 1.2) * Math.PI * 3) ** 2 : 0;
  const card = pr(t, end + 0.8, end + 1.6, eo);
  return (
    <g>
      <Paint />
      {u < 2 ? (
        <g transform={`translate(960 540) scale(${Z}) translate(${-C[0]} ${-C[1]})`}>
          <Jungle t={t} />
          <g transform={`translate(${HJ[0]} ${HJ[1]}) scale(${1 / F0}) translate(-960 -540)`} opacity={1 - pr(u, 1.7, 1.98)}>
            <clipPath id="c14">
              <circle cx={960} cy={540} r={mix(1150, 560, cl((u - 1) * 5))} />
            </clipPath>
            <g clipPath="url(#c14)">
              <CellWorld t={t} />
            </g>
            <circle cx={960} cy={540} r={mix(1150, 560, cl((u - 1) * 5))} fill="none" stroke="#ffe7a0" strokeWidth={50} />
          </g>
        </g>
      ) : (
        <Layer v={v}>
          <Jungle t={t} grow={grow} twitch={tw} snore={t > sl - 0.3 ? 1 : 0.4} />
          {/* four letters drift up from the new whisker, three at a time */}
          {t > four - 0.3 &&
            [...Array(9)].map((_, i) => {
              const q = ((t - four + 0.3) * 0.22 + Math.floor(i / 3) / 3) % 1,
                g = Math.floor(i / 3);
              return <Letter key={i} x={1600 + (i % 3) * 52 + sn(t, 3, g) * 30 + q * 140} y={880 - q * 520} s={54} ch={'ATGC'[(i * 3 + g) % 4]} o={Math.sin(q * Math.PI) * pr(t, four - 0.3, four + 0.4)} />;
            })}
          {/* a butterfly settles on the new whisker; the tiger sleeps on */}
          {t > sl - 1.2 &&
            (() => {
              const land = pr(t, sl - 1.2, sl + 0.3, eio),
                off = pr(t, snz - 0.1, snz + 1.2, ei);
              const x = mix(1950, 1662, land) + off * 400 + sn(t, 1.7) * 8 * (1 - land + off),
                y = mix(640, 905, land) - Math.sin(land * Math.PI) * 60 - off * 300;
              const f = land < 1 || off > 0 ? Math.abs(Math.sin(t * 11)) : 0.55 + 0.45 * Math.abs(Math.sin(t * 1.6));
              return (
                <g transform={`translate(${x} ${y - 10}) scale(1.5)`} stroke={INK} strokeWidth={2.5}>
                  <ellipse cx={-14} cy={-6} rx={14 * f + 3} ry={18} fill="#ffd23a" />
                  <ellipse cx={14} cy={-6} rx={14 * f + 3} ry={18} fill="#ffd23a" />
                  <ellipse cx={-10} cy={10} rx={9 * f + 2} ry={10} fill="#ff9a3c" />
                  <ellipse cx={10} cy={10} rx={9 * f + 2} ry={10} fill="#ff9a3c" />
                  <path d="M0 -14V16" strokeWidth={5} strokeLinecap="round" />
                </g>
              );
            })()}
          {/* one tiny sneeze-sparkle from the kitchen drifts past the nose */}
          {t > boy && <Spark x={mix(1450, 1120, pr(t, boy, snz + 0.3, eo)) + sn(t, 1.3) * 10} y={mix(700, 830, pr(t, boy, snz + 0.3))} r={22 * (0.7 + 0.3 * sn(t, 0.5))} c="#bfe8ff" />}
        </Layer>
      )}
      {/* a memory of the sneeze, in a bubble */}
      {t > boy - 0.3 && t < end + 1.2 && (
        <g transform={`translate(1620 290) scale(${popIn(t, boy - 0.3) * (1 - pr(t, end + 0.9, end + 1.2))})`}>
          {[0, 1].map((i) => (
            <circle key={i} cx={-150 - i * 50} cy={110 + i * 40} r={22 - i * 8} fill="#fffaf0" stroke={INK} strokeWidth={4} />
          ))}
          <circle r={160} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          <clipPath id="bub">
            <circle r={150} />
          </clipPath>
          <g clipPath="url(#bub)">
            <rect x={-160} y={-160} width={320} height={320} fill="#ffe9c8" />
            <Person t={t} id="kabir_sneeze" x={57} y={700 + sn(t, 0.5) * 6} gh={900} mood="shock" shut={1} shadow={0} />
          </g>
        </g>
      )}
      {u >= 2 && grow > 0 && grow < 1 && <Card t={t} a={lon - 0.1} b={sl} x={960} y={150} s={54} c="#e8960c">a little longer</Card>}
      {card > 0 && (
        <g opacity={card} transform={`translate(0 ${(1 - card) * -30})`}>
          <rect x={150} y={56} width={1620} height={360} rx={30} fill="#fffaf0" opacity={0.95} stroke={INK} strokeWidth={5} />
          <text x={960} y={120} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#b3203a">
            REMEMBER
          </text>
          {[
            'DNA stays in the nucleus; mRNA carries a copy out',
            'A codon is 3 letters: 64 codons, 20 amino acids',
            'AUG starts, 3 codons stop; one lost letter shifts the frame',
            'tRNA and the ribosome join amino acids: translation',
          ].map((r, i) => {
            const q = pr(t, end + 1.2 + i * 0.35, end + 1.6 + i * 0.35, eo);
            return (
              <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
                <circle cx={230} cy={178 + i * 64} r={22} fill={GOLD} />
                <text x={230} y={190 + i * 64} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#3a2400">
                  {i + 1}
                </text>
                <text x={274} y={192 + i * 64} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
                  {r}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ffd23a', 960, 540]},
  {C: S4, from: ['#ffd23a', 960, 420]},
  {C: S5, from: ['#25a05a', 578, 440]},
  {C: S6, k: 'dis'},
  {C: S7, k: 'cut'},
  {C: S8, k: 'dis'},
  {C: S9, k: 'dis'},
  {C: S10, k: 'zoom'},
  {C: S11, k: 'cut'},
  {C: S12, k: 'dis'},
  {C: S13, k: 'dis'},
  {C: S14, k: 'zoom'},
];
