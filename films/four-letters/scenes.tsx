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
        const x = frozen ? 160 + i * 250 : ((t * (300 + i * 60) + i * 520) % 1400) - 200;
        return <Waiter key={i} t={frozen ? 0.6 : t} x={x} y={790 - x * 0.05} s={0.7} badge={anti(codon(i))} k={AA[i].k} walk={frozen ? 0 : 1} mood={frozen ? 'look' : 'happy'} seed={i} />;
      })}
      {!frozen &&
        [0, 1, 2].map((i) => (
          <rect key={i} x={((t * 900 + i * 400) % 1600) - 300} y={640 + i * 30} width={160} height={6} rx={3} fill="#fff" opacity={0.5} />
        ))}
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
      <Card t={t} a={W(0, 'kitchen')} b={cell - 0.8} x={1420} y={150} s={54} c="#b3203a">
        the busiest kitchen
      </Card>
      <Card t={t} a={cell + 0.3} b={tg - 0.1} x={960} y={130} s={60} c="#b3203a">
        one cell
      </Card>
      <Card t={t} a={tg + 0.7} b={back0 - 0.2} x={960} y={130} s={60} c="#b3203a">
        one tiger
      </Card>
      {u > 0.5 && u < 1.5 && <NotScale o={1 - Math.abs(u - 1) * 2} />}
      {frozen && <Pop t={t} a={back0 + 0.6} b={LE(0) + 0.5} x={1420} y={210} s={90} c="#fff" edge="#b3203a" r={-5}>shhh!</Pop>}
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
          <Person t={t} id="kabir_stand" x={1150} y={1140} gh={640} mood={t > W(1, 'recipe') ? 'worry' : 'happy2'} lx={0.5} ly={-0.8} />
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
          <Person t={t} id="kabir_stand" x={1700} y={1110} gh={720} mood={t > nev + 0.4 ? 'shock' : 'calm'} lx={-0.7} ly={0.1} />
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
  const v = fly(t, [[cop, 980, 560, 1.15], [tr, 900, 600, 1.25], [mes, 820, 680, 1.55], [ev + 0.4, 760, 700, 1.9], [LE(2) + 0.6, 780, 700, 1.95]]);
  const gh = 760,
    [px, py] = at('kabir_write', 1180, 1080, gh, 25, 640);
  const n = Math.min(24, Math.max(0, Math.floor((t - cop - 0.3) * 7))),
    s = 50,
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
  const v = keep(fly(t, [[L(3) - 0.5, 700, 420, 1.45], [tw, 720, 420, 1.45], [am, 1250, 430, 1.45], [str - 0.2, 960, 560, 1.05], [how - 0.2, 960, 560, 1.02], [LE(3) + 0.6, 960, 600, 1.12]]));
  const lit = (i: number) => pr(t, tw + i * 0.11, tw + i * 0.11 + 0.25, eo);
  return (
    <g>
      <Paint />
      <Set id="pantry" v={v}>
        {JARS.map(([x, y], i) => (
          <g key={i} opacity={lit(i)}>
            <Glow x={x} y={y} r={130} c="#fff3b0" o={0.8} />
            <g transform={`translate(${x + 56} ${y - 86}) scale(${popIn(t, tw + i * 0.11)})`}>
              <circle r={22} fill={GOLDC} stroke={INK} strokeWidth={3} />
              <text y={8} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={22} fill="#3a2400">
                {i + 1}
              </text>
            </g>
          </g>
        ))}
        {/* each jar gives one bead, and the beads string up into a protein */}
        {t > str - 0.6 &&
          JARS.map(([x, y], i) => {
            const p = pr(t, str - 0.6 + i * 0.05, str + 0.5 + i * 0.05, eio),
              tx = 140 + i * 86,
              ty = 870 + Math.sin(i * 0.7 + t * 1.6) * 26 - (t > how ? 120 : 0) * pr(t, how - 0.3, how + 0.3);
            const hx = mix(x, tx, p),
              hy = mix(y, ty, p) - Math.sin(p * Math.PI) * 160;
            return (
              <g key={i}>
                {p >= 1 && i > 0 && <path d={`M${140 + (i - 1) * 86} ${870 + Math.sin((i - 1) * 0.7 + t * 1.6) * 26 - (t > how ? 120 : 0) * pr(t, how - 0.3, how + 0.3)}L${tx} ${ty}`} stroke={GOLDC} strokeWidth={8} />}
                <Bead x={hx} y={hy} r={30} k={i} />
              </g>
            );
          })}
        <Person t={t} id="kabir_stand" x={mix(-200, 1560, pr(t, L(3) - 0.4, am, eio))} y={1110} gh={680} mood={t > how ? 'worry' : 'happy2'} lx={t > how ? -0.5 : -0.4} ly={-0.6} />
      </Set>
      <Card t={t} a={am} b={how - 0.3} x={960} y={950} s={58} c="#b3203a">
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
          <Pop t={t} a={W(3, 'four')} x={410} y={240} s={80} c="#fff" edge="#2c63d6">4</Pop>
          <Pop t={t} a={W(3, 'twenty', 2)} x={1030} y={240} s={80} c="#fff" edge="#b3203a">20</Pop>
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
    fly(t, [[one - 0.5, 900, 430, 1.25], [snack, 960, 500, 1.2], [two, 900, 420, 1.3], [three, 860, 400, 1.4], [gam, 960, 430, 1.25], [each, 800, 420, 1.45], [LE(4) + 0.6, 790, 410, 1.6]]),
  );
  const named = stage === 1 ? 4 : stage === 2 ? Math.min(16, Math.floor((t - two) * 14)) : 20;
  const B = {x: 560, y: 120, w: 760, h: 420};
  const flipP = (a: number) => pr(t, a - 0.15, a + 0.15);
  const sc = 1 - (stage === 2 ? 1 - Math.abs(1 - 2 * flipP(two)) : 0) * 0 - 0;
  return (
    <g>
      <Paint />
      <Set id="kitchen" v={v}>
        <Person t={t} id="kabir_stand" x={330} y={1110} gh={760} mood={t > snack && t < two ? 'sour' : t > still && t < three ? 'worry' : t > three ? 'happy2' : 'calm'} lx={0.6} ly={-0.3} shadow={0} />
        <Person t={t} id="rukmini_stand" x={1520} y={1110} gh={760} mood={t > snack && t < two ? 'sly' : 'calm'} lx={-0.6} shadow={0} />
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
            <g transform={`translate(${B.x + 300} ${B.y + 260})`}>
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
              <text x={330} y={20} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY}>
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
      {/* the counts */}
      {stage < 4 && (
        <Pop t={t} a={stage === 1 ? W(4, 'four') : stage === 2 ? W(4, 'sixteen') : W(4, 'sixtyfour')} b={stage === 1 ? two - 0.15 : stage === 2 ? three - 0.15 : each - 0.2} x={1640} y={250} s={150} c="#fff" edge={stage === 3 ? '#25a05a' : '#e0344e'}>
          {stage === 1 ? '4' : stage === 2 ? '16' : '64'}
        </Pop>
      )}
      {stage === 2 && <Pop t={t} a={still} b={three - 0.15} x={1750} y={440} s={58} c="#fff" edge="#e0344e">short</Pop>}
      {t > snack - 0.2 && t < two - 0.1 && (
        <g transform={`translate(${mix(2300, 1500, pr(t, snack - 0.2, snack + 0.3, eo))} 860)`}>
          <Samosa x={0} y={0} s={1.1} />
        </g>
      )}
      {/* the physicist who argued it: a small card */}
      {t > gam - 0.2 && t < each - 0.2 && (
        <g transform={`translate(1560 850) rotate(${4 + sn(t, 3) * 1.5}) scale(${Math.abs(Math.cos((1 - pr(t, gam - 0.2, gam + 0.4, eo)) * Math.PI * 0.5))} 1)`}>
          <rect x={-200} y={-140} width={400} height={280} rx={18} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <rect x={-184} y={-124} width={368} height={248} rx={12} fill="none" stroke={GOLDC} strokeWidth={4} />
          {/* an atom, for a physicist */}
          <g transform="translate(0 -40)" fill="none" stroke="#2c63d6" strokeWidth={5}>
            {[0, 60, 120].map((a) => (
              <ellipse key={a} rx={70} ry={24} transform={`rotate(${a + t * 20})`} />
            ))}
            <circle r={10} fill="#e0344e" stroke="none" />
          </g>
          <text y={60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY}>
            George Gamow
          </text>
          <text y={110} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill="#b3203a">
            physicist
          </text>
        </g>
      )}
      {stage === 4 && <Pop t={t} a={cod} x={960} y={930} s={110} c="#fff" edge="#e8960c">CODON</Pop>}
      {sc < 0 && null}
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
    fly(t, [[L(5) - 0.5, 900, 420, 1.2], [sev, 680, 600, 1.5], [chi, 820, 600, 1.55], [two, 900, 640, 1.4], [deg, 1100, 660, 1.2], [thr - 0.3, 960, 560, 1.05], [LE(5) + 0.6, 960, 520, 1.15]]),
  );
  const ALA: P = [637, 660],
    CHI: P = [868, 660];
  return (
    <g>
      <Paint />
      <Set id="pantry" v={v}>
        {/* a flood of sixty-four codon tiles, flying to their jars */}
        {[...Array(40)].map((_, i) => {
          const a = L(5) - 0.2 + i * 0.05,
            p = pr(t, a, a + 0.8, eio),
            j = JARS[Math.floor(rnd(i * 3.1) * 18)];
          if (p <= 0 || p >= 1) return null;
          const c = 'AUGC'[Math.floor(rnd(i) * 4)] + 'AUGC'[Math.floor(rnd(i * 2) * 4)] + 'AUGC'[Math.floor(rnd(i * 5) * 4)];
          return <Tile key={i} x={mix(-100, j[0], p)} y={mix(900 - i * 10, j[1], p) - Math.sin(p * Math.PI) * 200} s={32} w3={c} a={(1 - p) * 40} o={1 - pr(p, 0.85, 1)} />;
        })}
        {/* several names for one ingredient */}
        <Glow x={ALA[0]} y={ALA[1]} r={120} c="#fff2a0" o={pr(t, sev - 0.2, sev + 0.2) * (1 - pr(t, two, two + 0.4))} />
        {['GCU', 'GCC', 'GCA', 'GCG'].map((c, i) => {
          const p = pr(t, sev - 0.3 + i * 0.15, sev + 0.3 + i * 0.15, eo),
            a = ((-160 + i * 47) * Math.PI) / 180;
          return p > 0 ? <Tile key={c} x={mix(-200, ALA[0] + Math.cos(a) * 190, p)} y={mix(700, ALA[1] + Math.sin(a) * 150 - 30, p)} s={40} w3={c} o={1 - pr(t, two, two + 0.4)} /> : null;
        })}
        {[
          ['chilli', chi, -1],
          ['mirchi', mir, 1],
        ].map(([w, a, d]: any) => {
          const p = popIn(t, a);
          return p > 0 ? (
            <g key={w} transform={`translate(${CHI[0] + d * 75} ${CHI[1] - 115}) rotate(${d * 12 + sn(t, 1.3, d) * 5}) scale(${p})`} opacity={1 - pr(t, two, two + 0.4)}>
              <path d={`M${-d * 50} -30L0 20`} stroke={INK} strokeWidth={3} />
              <rect x={-80} y={14} width={160} height={62} rx={14} fill="#fffaf0" stroke="#25a05a" strokeWidth={4} />
              <text y={58} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#1d7a45">
                {w}
              </text>
            </g>
          ) : null;
        })}
        {/* the two of them, on the word that sounds rude */}
        <Person t={t} id="kabir_stand" x={mix(2300, 1180, pr(t, two - 0.5, two + 0.4, eo))} y={1130} gh={640} mood={t > rude - 0.1 && t < tru ? 'shock' : t > tru ? 'happy' : 'calm'} lx={0.5} ly={-0.2} />
        <Person t={t} id="rukmini_stand" x={mix(2400, 1560, pr(t, two - 0.3, two + 0.5, eo))} y={1120} gh={640} mood={t > deg ? 'sly' : 'calm'} lx={-0.6} shut={t > tru && t < tru + 0.4 ? 1 : 0} />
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
      <Pop t={t} a={deg} b={thr - 0.2} x={760} y={260} s={96} c="#fff" edge="#8a3fc0" r={-3}>
        degenerate
      </Pop>
      <Card t={t} a={tru - 0.6} b={W(5, 'nothing') - 0.1} x={760} y={400} s={46} c="#8a3fc0">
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
          {/* a comma tries to drop in, and bounces off */}
          {(() => {
            const d = t - (com - 0.4);
            if (d < 0 || d > 1.6) return null;
            const y = d < 0.6 ? mix(200, sy - 40, (d / 0.6) ** 2) : sy - 40 - Math.sin(((d - 0.6) / 1) * Math.PI) * 140;
            return (
              <text x={sx + 9.5 * s + (d > 0.6 ? (d - 0.6) * 300 : 0)} y={y} fontFamily={fontFamily} fontWeight={800} fontSize={240} fill="#e0344e" stroke={INK} strokeWidth={6} paintOrder="stroke" transform={`rotate(${d * 200} ${sx + 9.5 * s} ${y})`}>
                ,
              </text>
            );
          })()}
          {t > com - 0.4 && <Cross t={t} a={com + 0.25} b={beg - 0.1} x={sx + 9.5 * s + 160} y={sy - 170} s={44} />}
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
    const v = fly(t, [[ev - 0.2, 960, 560, 1.0], [fs, 960, 560, 1.05], [l3 - 0.3, 960, 560, 1.08]]);
    const wrong = (i: number) => pr(t, ev + 0.2 + i * 0.18, ev + 0.4 + i * 0.18);
    return (
      <g>
        <Paint />
        <Place id="kitchen" v={v} d={0.3} />
        <Layer v={v}>
          <rect x={-100} y={ys + 80} width={2200} height={700} fill="url(#pMarble)" stroke={INK} strokeWidth={4} />
          <path d={`M-100 ${ys + 420}Q500 ${ys + 460} 1000 ${ys + 430}T2100 ${ys + 440}`} stroke="#d8ccbc" strokeWidth={3} fill="none" />
          <CounterProps t={t} x={1640} y={ys + 640} />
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
                <Bead x={x} y={ys + 250} r={62} k={i === 0 ? 0 : [8, 2, 9, 4, 10][i - 1]} o={0.4 + 0.6 * (i === 0 ? 1 : p)} />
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
        <Person t={t} id="kabir_stand" x={1480} y={1110} gh={700} mood={t > non ? 'worry' : t > l3 + 0.9 ? 'happy' : 'calm'} lx={-0.8} ly={-0.2} />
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
    const v = keep(fly(t, [[L(8) - 0.4, 1240, 560, 1.4], [hand, 1180, 600, 1.3], [wr - 0.3, 1160, 620, 1.34]]));
    const [lx, ly] = at('kabir_stand', 900, 1100, 700, 60, 430),
      [rx, ry] = at('kabir_stand', 900, 1100, 700, 830, 430);
    const p = pr(t, hand - 0.2, hand + 1.0, eio);
    const sx = mix(1500, rx - 30, p),
      sy = mix(780, ry - 26, p) - Math.sin(p * Math.PI) * 40;
    return (
      <g>
        <Paint />
        <Set id="kitchen" v={v}>
          <Person t={t} id="kabir_stand" x={900} y={1100} gh={700} mood={t > hand + 1 ? 'calm' : 'worry'} lx={0.6} ly={0.1} />
          <Person t={t} id="rukmini_stand" x={1560} y={1090} gh={720} mood="calm" lx={-0.6} />
          <g transform={`translate(${sx} ${sy}) rotate(${-14 + p * 4})`}>
            <Slip x={-100} y={0} s={25} text={RNA.slice(0, 8)} tail={0.3} />
          </g>
        </Set>
      </g>
    );
  }
  if (t < hae - 0.3) {
    /* one changed letter: GAG becomes GUG, glutamate becomes valine */
    const v = fly(t, [[wr - 0.3, 960, 540, 1.05], [peo, 960, 520, 1.12], [hae - 0.3, 960, 520, 1.16]]);
    const s = 100,
      x0 = 960 - 4.5 * s,
      ch = pr(t, W(8, 'changed') - 0.1, W(8, 'changed') + 0.5);
    return (
      <g>
        <Paint />
        <Place id="kitchen" v={v} d={0.3} />
        <Layer v={v}>
          <rect x={-100} y={740} width={2200} height={600} fill="url(#pMarble)" stroke={INK} strokeWidth={4} />
          <CounterProps t={t} x={1680} y={1010} />
          <Slip x={x0} y={680} s={s} text="GCUGAGUUU" look={(i) => (i === 4 ? {flip: ch, glow: 0.7} : i >= 3 && i < 6 ? {glow: 0.4} : undefined)} />
          <Bracket x={x0 + 3 * s} y={680} s={s} />
          <path d="M960 600V470" stroke="#c9a878" strokeWidth={6} strokeDasharray="8 8" />
          <Bead x={960} y={370} r={90} k={ch > 0.5 ? 7 : 3} />
          <text x={1080} y={392} fontFamily={fontFamily} fontWeight={800} fontSize={64} fill={ch > 0.5 ? '#b3203a' : NAVY} stroke="#fffaf0" strokeWidth={12} paintOrder="stroke">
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
  const hero = 2;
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
        <Person t={t} id="kabir_stand" x={330} y={1060} gh={600} mood="happy2" lx={0.6} ly={-0.3} o={1 - pr(t, car - 0.4, car)} />
        {[0, 1, 2, 3].map((i) => (
          <Waiter key={i} t={t} x={wx(i)} y={1010} s={0.9} badge={anti(codon(i))} k={AA[i].k} walk={pr(t, wai + 0.9 + i * 0.25, wai + 0.6 + i * 0.25) < 1 ? 1 : 0} mood={i === hero && t > fit ? 'happy' : 'calm'} seed={i * 1.3} glow={i === hero ? pr(t, car, car + 0.3) * 0.7 : 0} />
        ))}
        {/* the codon that this waiter's three letters fit */}
        {t > wea && (
          <g opacity={pr(t, wea, wea + 0.3)}>
            <Tile x={wx(hero)} y={mix(1200, 1060, pr(t, wea, wea + 0.5, eo))} s={38} w3={codon(hero)} />
            {[0, 1, 2].map((j) => (
              <path key={j} d={`M${wx(hero) + (j - 1) * 34} ${1034}V${1012}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={pr(t, fit - 0.2, fit + 0.2)} />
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
      {t > car && <Point t={t} a={car + 0.1} b={wea} x={proj(v, wx(hero) + 70, 1010 - 0.9 * 264)[0]} y={proj(v, wx(hero) + 70, 1010 - 0.9 * 264)[1]} dx={-260} dy={-60} s={46}>amino acid</Point>}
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
const Reader: React.FC<{t: number; v: View; extra?: number; stopAt?: number; keyIn?: number; letGo?: number}> = ({t, v, extra = 0, stopAt, keyIn = 0, letGo = 0}) => {
  const D = docks(),
    S = shifts(),
    s = S10s;
  const kc = S.reduce((n, a) => n + pr(t, a, a + 0.3, eio), 0) + extra; // how many codons the slip has moved on
  const codonX = (i: number) => SITE - 1.5 * s + (i + 0.5) * 3 * s - kc * 3 * s + 0.0;
  const slipX = codonX(0) - 1.5 * s - START * s;
  const nW = 5 + Math.floor(extra);
  return (
    <g>
      <Slip x={slipX} y={SLIP_Y} s={s} text={RNA} look={(i) => (stopAt !== undefined && i >= START + stopAt * 3 && i < START + stopAt * 3 + 3 ? {glow: 0.8, c: '#d62839'} : undefined)} />
      {/* the reading place: a gold frame round one codon */}
      <Bracket x={SITE - 1.5 * s} y={SLIP_Y} s={s} c="#ffd23a" />
      {[...Array(Math.min(7, nW))].map((_, i) => {
        const d = i < D.length ? D[i] : S[S.length - 1] + 0.5 + (i - D.length) * 0.4;
        const arrive = pr(t, d - 0.6, d, eo);
        if (arrive <= 0) return null;
        const leave = pr(t, (S[i + 1] ?? d + 1) + 0.3, (S[i + 1] ?? d + 1) + 1.0, ei) * (i < 6 ? 1 : 0);
        const x = codonX(i) + (1 - arrive) * 500 - leave * 260,
          y = SLIP_Y - s * 0.68 - (1 - arrive) * 320 - leave * 300;
        const docked = t > d;
        return (
          <g key={i} opacity={1 - leave}>
            <Waiter t={t} x={x} y={y} s={0.86} badge={anti(codon(i))} k={AA[i].k} bead={i < 6 && t > (S[i + 1] ?? 1e9) - 0.1 ? 0 : 1} mood={docked ? 'happy' : 'look'} seed={i} />
            {docked && t < d + 0.35 && <Spark x={x} y={SLIP_Y - s * 0.7} r={60 * Math.sin(pr(t, d, d + 0.35) * Math.PI)} c="#fff6a0" />}
          </g>
        );
      })}
      {/* the growing chain, held on the tray of the newest waiter */}
      {(() => {
        const made = D.filter((d) => t > d).length;
        if (made < 1) return null;
        const last = made - 1;
        const lx = codonX(last) + 0.86 * 70,
          ly = SLIP_Y - s * 0.68 - 0.86 * (214 + 50) - letGo * 300;
        const n = Math.min(7, made + (t > S[S.length - 1] + 0.5 ? 1 : 0) + Math.floor(extra));
        const pts: P[] = [...Array(n)].map((_, j) => {
          const back = n - 1 - j; // 0 = newest
          const a = -2.4 + back * 0.32 + sn(t, 3, j * 0.1) * 0.05;
          return [lx + Math.cos(a) * back * 60 * (1 - letGo * 0.3), ly + Math.sin(a) * back * 40 - back * back * 3 - letGo * back * 10] as P;
        });
        const B = docks().slice(1);
        return <Chain pts={pts} r={26} ks={[...Array(n)].map((_, j) => AA[j % 7].k)} link={(j) => (j < B.length ? pr(t, B[j], B[j] + 0.3) : 1)} t={t} />;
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
    const v = fly(t, [[L(11) - 0.4, 960, 620, 1.62], [rel, 1040, 600, 1.55], [let_, 960, 480, 1.25], [fold, 960, 420, 1.2], [cutC, 960, 400, 1.3]]);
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
              <Stop x={SITE} y={SLIP_Y - 190 - 60 * (1 - pr(t, stp, stp + 0.3, back))} r={70 * popIn(t, stp)} o={1 - pr(t, rel + 0.3, rel + 0.6)} />
              <Reader t={1e4} v={v} extra={extra0} stopAt={7} keyIn={pr(t, rel - 0.4, rel + 0.5, eo)} letGo={pr(t, let_, let_ + 0.6, eo)} />
              {/* two waiters check their badges, shrug, and leave */}
              {[0, 1].map((i) => {
                const a = pr(t, stp - 0.2 + i * 0.3, stp + 0.5 + i * 0.3, eo),
                  b = pr(t, rel - 0.6 + i * 0.2, rel + 0.3 + i * 0.2, ei);
                return <Waiter key={i} t={t} x={mix(1700 + i * 200, 1180 + i * 170, a) + b * 900} y={SLIP_Y - 12} s={0.8} badge={['CGA', 'GUG'][i]} k={[8, 12][i]} mood={t > wai ? 'shrug' : 'look'} seed={i + 3} />;
              })}
            </g>
          ) : (
            /* the string is let go and folds up into one shape: the protein */
            <g>
              <Slip x={SITE - 1.5 * S10s - (START + 21) * S10s} y={SLIP_Y + fp * 200} s={S10s} text={RNA} />
              <Key t={t} x={SITE + fp * 700} y={SLIP_Y - S10s * 0.7} s={0.9} />
              <Chain
                pts={[...Array(9)].map((_, j) => {
                  const a0 = -2.4 + (8 - j) * 0.32,
                    x0 = 1020 + Math.cos(a0) * (8 - j) * 60 * 0.7,
                    y0 = 300 + Math.sin(a0) * (8 - j) * 40;
                  const a1 = j * 1.9 + t * 0.4,
                    r1 = 40 + (j % 3) * 34,
                    x1 = 960 + Math.cos(a1) * r1,
                    y1 = 330 + Math.sin(a1) * r1 * 0.8;
                  return [mix(x0, x1, fp), mix(y0, y1, fp)] as P;
                })}
                r={30}
                ks={[...Array(9)].map((_, j) => AA[j % 7].k)}
              />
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
  const v = keep(fly(t, [[cutC, 1500, 520, 1.45], [nod + 0.6, 1520, 500, 1.5], [ova - 0.3, 1300, 560, 1.35], [LE(11) + 0.6, 1250, 560, 1.4]]));
  const nd = t > nod && t < nod + 0.8 ? Math.sin(pr(t, nod, nod + 0.8) * Math.PI) : 0;
  return (
    <g>
      <Paint />
      <Set id="kitchen" v={v}>
        <Person t={t} id="kabir_stand" x={1180} y={1100} gh={700} mood={t > ova ? 'laugh' : 'happy2'} lx={0.6} ly={-0.2} />
        <g transform={`translate(0 ${nd * 14})`}>
          <Person t={t} id="rukmini_stand" x={1680} y={1100} gh={720} mood="calm" lx={-0.6} ly={nd * 0.8} shut={nd > 0.4 ? 1 : 0} a={nd * -1.5} />
        </g>
        <Waiter t={t} x={880} y={740} s={0.34} badge="UAC" k={0} mood={t > ova ? 'clap' : 'calm'} seed={7} />
      </Set>
      {t > ova && <Point t={t} a={ova + 0.1} x={proj(v, 880, 650)[0]} y={proj(v, 880, 650)[1]} dx={-160} dy={-120} s={40}>clap</Point>}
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
    const v = fly(t, [[L(13) - 0.4, 960, 600, 1.15], [alp, 960, 560, 1.1], [ord, 960, 600, 1.15], [cop, 960, 620, 1.2]]);
    const re = pr(t, ord - 0.2, ord + 0.9, eio);
    const tigerSeq = 'ATGCCGTAGGCA',
      mangoSeq = 'GCATAGGCTACG';
    // the same twelve letters, moved into a different order
    const perm = [3, 0, 7, 1, 10, 4, 2, 11, 5, 9, 6, 8];
    return (
      <g>
        <Paint />
        <Place id="archive" v={v} d={0.4} />
        <Warm />
        <Layer v={v}>
          <Tiger t={t} x={140} y={640} w={720} snore={0} />
          <Mango t={t} x={1450} y={760} s={0.75} win={0} />
          {[0, 1].map((r) => (
            <g key={r}>
              {[...tigerSeq].map((c, i) => {
                const j = r === 0 ? i : perm[i];
                const x0 = (r === 0 ? 170 : 1110) + i * 54,
                  x1 = (r === 0 ? 170 : 1110) + j * 54;
                const x = r === 0 ? x0 : mix(x0, x1, re),
                  y = 380 - (r === 1 ? Math.sin(re * Math.PI) * 60 * (i % 2 ? 1 : -1) : 0);
                return <Letter key={i} x={x} y={y} s={52} ch={c} o={popIn(t, alp - 0.3 + i * 0.04)} />;
              })}
              {/* the beads each order makes */}
              <Chain pts={[...Array(4)].map((_, i) => [(r === 0 ? 230 : 1170) + i * 160, 470 + (r === 1 ? Math.sin(i * 2 + re * 3) * 30 * re : 0)] as P)} r={30} ks={r === 0 ? [0, 9, 3, 1] : re > 0.5 ? [5, 12, 18, 7] : [0, 9, 3, 1]} o={pr(t, alp + 0.3, alp + 0.6)} />
            </g>
          ))}
          <text x={960} y={420} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={90} fill="#fff" stroke={NAVY} strokeWidth={14} paintOrder="stroke" opacity={popIn(t, why)}>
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
        <text x={1480} y={680} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={90} fill="#b3203a" stroke="#fffaf0" strokeWidth={12} paintOrder="stroke">
          {yrs} years
        </text>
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
    y0 = 990;
  const kc = (t - mol) * 2;
  return (
    <g>
      <Paint />
      <Set id="archive" v={v}>
        <Warm />
        {peel < 1 && (
          <g transform={`translate(1200 1100) scale(${1 - peel} 1) rotate(${peel * 8}) translate(-1200 -1100)`}>
            <Person t={t} id="kabir_stand" x={1200} y={1100} gh={700} mood="happy" lx={-0.4} />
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
  const v = fly(t, [[L(14) + 1.0, 960, 540, 1.0], [lon - 0.4, 1200, 760, 1.55], [sl, 1160, 760, 1.5], [boy - 0.6, 1240, 790, 1.7], [end + 0.8, 1180, 760, 1.4], [end + 6.5, 1060, 700, 1.15]]);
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
          {/* four letters drift up from the tiger, three at a time */}
          {t > four - 0.3 &&
            [...Array(9)].map((_, i) => {
              const q = ((t - four + 0.3) * 0.25 + i / 9) % 1,
                g = Math.floor(i / 3);
              return <Letter key={i} x={900 + g * 160 + (i % 3) * 40 + sn(t, 3, i) * 20} y={700 - q * 500} s={40} ch={'ATGC'[(i * 3 + g) % 4]} o={Math.sin(q * Math.PI) * pr(t, four - 0.3, four + 0.4)} />;
            })}
          {/* one tiny sneeze-sparkle from the kitchen drifts past the nose */}
          {t > boy && <Spark x={mix(1450, 1120, pr(t, boy, snz + 0.3, eo)) + sn(t, 1.3) * 10} y={mix(700, 830, pr(t, boy, snz + 0.3))} r={22 * (0.7 + 0.3 * sn(t, 0.5))} c="#bfe8ff" />}
        </Layer>
      )}
      {/* a memory of the sneeze, in a bubble */}
      {t > boy - 0.3 && t < end + 1.2 && (
        <g transform={`translate(1650 600) scale(${popIn(t, boy - 0.3) * (1 - pr(t, end + 0.9, end + 1.2))})`}>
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
  {C: S1, k: 'dis'},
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
  {C: S13, from: ['#fff6c0', 960, 540]},
  {C: S14, k: 'zoom'},
];
