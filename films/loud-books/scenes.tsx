// "What Happened When Books Became Cheap?"  One scene per line of script.txt.
import React from 'react';
import {ASIA, INDIA, mapXY, Glow, Point, L, LE, Layer, Motes, Place, Poof, Pop, Recap, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Audience, Book, Bubble, Calendar, CITIES, CoinIcon, Cog, COVERS, Counter, Crowned, FlyBook, Folk, HOLD, Hourglass, INKY, Inn, InkBall, IVORY, Kid, LAMP, MillWheel, NameCard, Paint, PLUM, PriceTag, Press, Quill, ROYAL, SAFF, Shafts, Sheet, Sort, Thought, TaleIcon, VERM, Sunny, at, cityXY, popIn, type Tale, type Who,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** where a point pinned to a painted place lands on screen (Place clamps its camera so the painting's edge never shows) */
const projP = (v: View, x: number, y: number): [number, number] => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z,
    cx = 960 + cl(v.cx - 960, -X, X),
    cy = 540 + cl(v.cy - 540, -Y, Y);
  return [960 + (x - cx) * z, 540 + (y - cy) * z];
};

/* the wooden lectern at the front of the inn */
const Lectern: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={4} rx={150} ry={18} fill="#2a0f04" opacity=".3" stroke="none" />
    <path d="M-110 0L-90 -30H90L110 0Z" fill="url(#pWood)" />
    <rect x={-26} y={-230} width={52} height={204} fill="url(#pWood)" />
    <path d="M-150 -250L150 -290L160 -240L-140 -206Z" fill="url(#pWoodV)" />
    <path d="M-140 -240L150 -280" stroke="#fff" strokeWidth={6} opacity=".25" />
  </g>
);
/* sound rings from a mouth */
const Rings: React.FC<{t: number; x: number; y: number; a: number; n?: number; dir?: number; c?: string}> = ({t, x, y, a, n = 4, dir = 1, c = '#fff4c8'}) => (
  <g fill="none" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const q = (t - a) * 1.6 - i * 0.22;
      if (q < 0 || q > 1) return null;
      const r = 30 + q * 150;
      return (
        <g key={i} opacity={1 - q}>
          <path d={`M${x + dir * r * 0.5} ${y - r * 0.85}A${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * r * 0.5} ${y + r * 0.85}`} stroke={INKY} strokeWidth={16} />
          <path d={`M${x + dir * r * 0.5} ${y - r * 0.85}A${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * r * 0.5} ${y + r * 0.85}`} stroke={c} strokeWidth={9} />
        </g>
      );
    })}
  </g>
);
/* a soft dark edge used only for a moment of dimness, never for a whole scene */
const Dim: React.FC<{o: number; c?: string}> = ({o, c = '#2a1406'}) => (o <= 0.01 ? null : <rect x={-50} y={-50} width={2020} height={1180} fill={c} opacity={o} />);

/* 0  Every Sunday evening, the loudest thing in town was a book ... He did all the voices. */
const S0: React.FC<T> = ({t}) => {
  const loud = wd(0, 'loudest'),
    book = wd(0, 'book'),
    itself = wd(0, 'itself'),
    job = wd(0, "Anselmo's"),
    v1 = wd(0, 'did'),
    v2 = wd(0, 'all'),
    v3 = wd(0, 'voices');
  const up = mix(0.62, 1, pr(t, loud - 0.25, loud + 0.4, eo));
  let v = fly(t, [[0, 905, 640, 1.5], [loud, 905, 650, 1.42], [book, 900, 690, 1.62], [itself + 0.8, 905, 690, 1.72], [job - 0.3, 960, 660, 1.45], [job + 0.6, 1120, 640, 1.3], [LE(0) + 0.9, 1130, 600, 1.42]]);
  v = knock(v, t, loud, 10);
  v = knock(v, t, v2, 14);
  const AX = 1260,
    AY = 1012,
    AH = 700,
    arrive = pr(t, job - 0.45, job + 0.05, eio),
    ax = mix(1760, AX, arrive),
    ay = AY - Math.sin(arrive * Math.PI) * 120;
  const [px, py] = at('anselmo_read', ax, ay, AH, ...HOLD.readPalm);
  const fly1 = pr(t, job + 0.05, job + 0.55, eio),
    bx = mix(905, px, fly1),
    by = mix(770, py + 4, fly1) - Math.sin(fly1 * Math.PI) * 160;
  const kind: Tale | null = t > v3 ? 'princess' : t > v2 ? 'dragon' : t > v1 ? 'knight' : null;
  const fear = pr(t, v2, v2 + 0.2, eo) * (1 - pr(t, v3, v3 + 0.4));
  const mouth: [number, number] = [ax - 30, ay - 610];
  return (
    <g>
      <Paint />
      <Inn t={t} v={v} up={up} flick={0.4} d={1}>
        <Lectern x={905} y={1012} s={0.9} />
        {t < job + 0.05 && (
          <g>
            <Glow x={905} y={680} r={260} c="#fff1b0" o={up * (0.5 + 0.15 * sn(t, 1.3))} />
            {t < itself && <Rings t={t} x={1060} y={640} a={loud} n={4} />}
            {t < itself && <Rings t={t} x={750} y={640} a={loud} n={4} dir={-1} />}
            <Book t={t} x={905} y={770 - Math.abs(sn(t, 0.9)) * (t > itself - 0.3 && t < job - 0.4 ? 0 : 6) - Math.sin(pr(t, loud - 0.05, loud + 0.45) * Math.PI) * 50} w={300} open={0} a={-8 + (t > itself && t < job ? sn(t, 0.7) * 4 : t < loud ? sn(t, 0.45) * 5 : 0)} face={t > itself + 0.1 ? 'worry' : t > loud ? 'happy2' : 'calm'} lx={t > itself + 0.1 ? sn(t, 1.4) : 0} />
            <Bubble t={t} x={1080} y={520} r={80} tx={950} ty={640} kind="dots" p={pr(t, wd(0, 'read') - 0.1, wd(0, 'read') + 0.25, back) * (1 - pr(t, job - 0.5, job - 0.3))} />
          </g>
        )}
        {t > job - 0.45 && (
          <g>
            <ellipse cx={ax} cy={AY + 2} rx={150} ry={18} fill="#2a0f04" opacity={0.3} />
            <Kid t={t} id="anselmo_read" x={ax} y={ay} gh={AH} a={t > v1 ? sn(t, 1.1) * 2 : 0} mood={t > v2 && t < v3 ? 'shock' : t > v3 ? 'sly' : 'happy2'} lx={0.6} ly={0.4} />
          </g>
        )}
        {t > job + 0.05 && <Book t={t} x={bx} y={by} w={mix(220, 200, fly1)} open={mix(0, 1, pr(t, job + 0.3, job + 0.6))} a={mix(-8, -4, fly1)} fy={mix(1, 0.62, fly1)} seed={3} />}
        {t > v1 && <Rings t={t} x={mouth[0] + 30} y={mouth[1]} a={v1} n={3} />}
        {t > v2 && <Rings t={t} x={mouth[0] + 30} y={mouth[1]} a={v2} n={4} c="#ffc08a" />}
        {kind && <Bubble t={t} x={1480} y={350} r={105} tx={mouth[0] + 70} ty={mouth[1] - 20} kind={kind} jag={kind === 'dragon'} c={kind === 'dragon' ? '#fff0d0' : '#fffaf0'} p={popIn(t, kind === 'dragon' ? v2 : kind === 'princess' ? v3 : v1, 0.3)} />}
      </Inn>
      <Sunny id="s0" x={0.1} o={0.3 * up} />
      <Dim o={0.42 * (1 - up)} />
      <Layer v={v} d={1.25}>
        <Audience
          t={t}
          rows={[
            {y: 1080, s: 0.62, n: 8, x0: 330, x1: 1620},
            {y: 1170, s: 0.86, n: 6, x0: 230, x1: 1700},
          ]}
          f={(i, row, x) => ({lean: fear * (row === 1 ? 1 : 0.8) * (x > 600 ? 1 : 0.6), hop: t > loud && t < loud + 0.5 ? Math.sin(((t - loud) / 0.5) * Math.PI) * 14 * (1 - row * 0.4) : 0, look: t < job && t > book ? 0 : 0})}
        />
      </Layer>
    </g>
  );
};

/* 1  It was a manuscript, copied by hand for months ... Anselmo improved the boring parts. */
const S1: React.FC<T> = ({t}) => {
  const copied = wd(1, 'copied'),
    months = wd(1, 'months'),
    only = wd(1, 'Only'),
    rich = wd(1, 'rich'),
    shared = wd(1, 'shared'),
    nobody = wd(1, 'Nobody'),
    improved = wd(1, 'improved'),
    boring = wd(1, 'boring');
  const cut = nobody - 0.15;
  if (t < cut) {
    const v = fly(t, [[L(1) - 0.6, 540, 640, 1.58], [months, 560, 630, 1.52], [only - 0.2, 580, 640, 1.42], [only + 0.8, 800, 600, 1.12], [cut, 860, 590, 1.16]]);
    const wr = pr(t, copied - 0.3, only - 0.2, lin),
      day = Math.sin((t - months + 0.2) * 9) * (t > months - 0.4 && t < only ? 1 : 0),
      bookShut = pr(t, only - 0.1, only + 0.4);
    // where the quill tip is: it runs along the lines of the right page as wr grows
    const BX = 352,
      BY = 748,
      BW = 300,
      line = Math.min(8, Math.floor(wr * 18) % 9),
      along = (wr * 18) % 1,
      left = wr < 0.5,
      qx = BX + (left ? -BW / 2 + BW * 0.07 : BW * 0.07) + along * BW * 0.34,
      qy = BY - BW * 0.66 * 0.92 - BW * 0.03 + ((line + 0.7) / 9) * BW * 0.66 * 0.8;
    const queue = pr(t, shared - 0.5, nobody, lin);
    return (
      <g>
        <Paint />
        <Place id="scriptorium" v={v} d={1}>
          {/* the sun and moon chase each other past the window */}
          <clipPath id="win1">
            <path d="M40 560V200Q40 90 140 70Q240 90 240 200V560Z" />
          </clipPath>
          <g clipPath="url(#win1)">
            <rect x={0} y={0} width={300} height={600} fill={day < 0 ? '#5a6ab0' : '#fff3c0'} opacity={Math.abs(day) * 0.55} />
            {t > months - 0.4 && t < only && [0, 1].map((k) => {
              const q = (((t - months) * 1.45 + k * 0.5) % 1 + 1) % 1;
              return k === 0 ? <circle key={k} cx={20 + q * 240} cy={420 - Math.sin(q * Math.PI) * 300} r={34} fill="#ffd23a" stroke={INKY} strokeWidth={4} /> : <path key={k} transform={`translate(${20 + q * 240} ${420 - Math.sin(q * Math.PI) * 300})`} d="M-10 -32A32 32 0 1 0 22 22A26 26 0 1 1 -10 -32Z" fill="#f3f6ff" stroke={INKY} strokeWidth={4} />;
            })}
          </g>
          <Shafts t={t} x={60} y={80} w={200} a={30} n={2} o={0.2 + 0.1 * day} />
          <Book t={t} x={BX} y={BY} w={BW} open={1 - bookShut} write={t < copied - 0.3 ? 0 : wr} seed={3} />
          {bookShut < 0.1 && <Quill t={t} x={qx} y={qy} s={0.55} a={18 + Math.sin(t * 40) * 4 * (wr > 0 && wr < 1 ? 1 : 0)} />}
          {t > months - 0.4 && t < only && <Counter x={650} y={560} s={0.6 * popIn(t, months - 0.4)} text={['day 1', 'day 9', 'day 30', 'day 61', 'day 97'][Math.min(4, Math.floor((t - months + 0.4) * 2.2))]} />}
          {t > rich - 0.2 && <PriceTag t={t} x={470} y={440} s={0.95 * popIn(t, rich - 0.2)} coins={9} str={800} />}
          {t > rich && [...Array(10)].map((_, i) => (t > rich + i * 0.08 ? <CoinIcon key={i} x={180 + (i % 2) * 8} y={740 - i * 14} r={24} /> : null))}
          {/* the town queues for its one book */}
          {t > shared - 0.6 && (
            <g>
              {[...Array(9)].map((_, i) => {
                const x = mix(2200, 700, queue) + i * 150,
                  hop = Math.abs(Math.sin(t * 6 + i)) * 10;
                return <Folk key={i} t={t} x={x} y={1090 + (i % 2) * 18} s={0.8} seed={i * 3.3 + 2} hop={hop} look={-0.6} />;
              })}
            </g>
          )}
        </Place>
        <Sunny id="s1a" x={0.05} />
        <Pop t={t} a={wd(1, 'manuscript')} b={only - 0.2} x={1220} y={170} s={96} c={SAFF}>
          manuscript
        </Pop>
        <Pop t={t} a={wd(1, 'hand')} b={only - 0.2} x={1220} y={290} s={56}>
          copied by hand
        </Pop>
        <Pop t={t} a={wd(1, 'buy')} b={cut} x={1180} y={200} s={74} c="#ffe08a">
          only the rich
        </Pop>
      </g>
    );
  }
  // back in the inn: the page is plain, the voice is not
  const v = fly(t, [[cut, 1080, 560, 1.42], [improved, 1150, 520, 1.34], [LE(1) + 0.6, 1170, 530, 1.4]]);
  const AX = 1300,
    AY = 1030,
    AH = 760,
    [px, py] = at('anselmo_read', AX, AY, AH, ...HOLD.readPalm),
    big = pr(t, improved, improved + 0.45, back);
  return (
    <g>
      <Paint />
      <Inn t={t} v={v} d={1}>
        <Kid t={t} id="anselmo_read" x={AX} y={AY} gh={AH} a={sn(t, 1.3) * 2} mood={t > improved ? 'sly' : 'calm'} lx={0.2} ly={t > improved ? -0.3 : 0.6} />
        <Book t={t} x={px} y={py + 4} w={200} open={1} a={-4} fy={0.62} seed={3} pic={0} />
        <Bubble t={t} x={mix(px + 120, 1560, big)} y={mix(py - 120, 300, big)} r={mix(60, 150, big)} tx={AX - 20} ty={AY - 640} kind={t > improved ? 'monster' : 'fish'} p={pr(t, check(t), check(t) + 0.3, back)} />
      </Inn>
      <Sunny id="s1b" x={0.1} />
      <Layer v={v} d={1.3}>
        <Audience t={t} rows={[{y: 1170, s: 0.8, n: 5, x0: 640, x1: 1700}]}  seed={5} />
      </Layer>
      <Pop t={t} a={boring - 0.1} x={1560} y={560} s={62} c="#ffd0e8" r={-4}>
        improved!
      </Pop>
    </g>
  );
};
const check = (_t: number) => wd(1, 'Anselmo') - 0.2;

/* 2  So how do you make a book everybody can afford? ... Ink. Press. Again. And again. */
const S2: React.FC<T> = ({t}) => {
  const afford = wd(2, 'afford'),
    year = wd(2, 'fortyeight'),
    gold = wd(2, 'goldsmith'),
    name = wd(2, 'Gutenberg'),
    cast = wd(2, 'Cast'),
    letter = wd(2, 'letter'),
    set = wd(2, 'Set'),
    page = wd(2, 'page'),
    ink = wd(2, 'Ink'),
    press = wd(2, 'Press'),
    a1 = wd(2, 'Again'),
    a2 = wd(2, 'again', 2);
  const s1 = wd(2, 'By') - 0.1,
    s2 = cast - 0.25;
  let v: View;
  if (t < s1) v = fly(t, [[L(2) - 0.6, 420, 520, 1.6], [afford, 430, 520, 1.68], [s1, 470, 540, 1.6]]);
  else if (t < s2) v = fly(t, [[s1, 760, 560, 1.12], [name, 900, 520, 1.2], [s2, 960, 540, 1.25]]);
  else v = fly(t, [[s2, 640, 760, 1.55], [set, 660, 760, 1.6], [ink, 760, 720, 1.5], [press - 0.2, 1150, 620, 1.25], [a1, 1180, 640, 1.3], [LE(2) + 0.7, 1200, 620, 1.18]]);
  v = knock(v, t, press + 0.12, 26);
  v = knock(v, t, a1 + 0.12, 14);
  v = knock(v, t, a2 + 0.12, 14);
  // the press stamps on Press, Again, and again, then keeps going faster
  const hits = [press, a1, a2, a2 + 0.45, a2 + 0.8, a2 + 1.1, a2 + 1.35, a2 + 1.6, a2 + 1.82, a2 + 2.02];
  const last = hits.filter((h) => t > h - 0.18).length;
  const down = hits.reduce((m, h) => Math.max(m, Math.max(0, Math.sin(cl((t - h + 0.18) / 0.36) * Math.PI))), 0);
  const spin = hits.reduce((s, h) => s + pr(t, h - 0.18, h + 0.18) * 0.25, 0);
  // the metal letters: cast, dropped into a row, locked into a page
  const N = 18;
  const sort = (i: number) => {
    const born = cast + 0.15 + i * 0.06,
      row = Math.floor(i / 6),
      col = i % 6,
      inRow = pr(t, letter + i * 0.05, letter + i * 0.05 + 0.3, eo),
      inPage = pr(t, set + 0.2, page, eio),
      hot = cl(1 - (t - born) * 0.8);
    const x0 = 420 + rnd(i) * 40,
      y0 = 870,
      x1 = 510 + (i % 9) * 36,
      y1 = 930 - Math.floor(i / 9) * 62,
      x2 = 560 + col * 36,
      y2 = 848 + row * 42;
    const x = mix(mix(x0, x1, inRow), x2, inPage),
      y = mix(mix(y0, y1, inRow), y2, inPage) - Math.sin(inRow * Math.PI) * 90 * (1 - inPage);
    return {x, y, born, hot};
  };
  const pageOn = t > set + 0.2;
  const inked = pr(t, ink - 0.05, ink + 0.35);
  const sheets = Math.max(0, last - 1);
  return (
    <g>
      <Paint />
      <Place id="workshop" v={v} d={1}>
        <Shafts t={t} x={160} y={300} w={220} a={22} n={3} o={0.22} />
        <Shafts t={t} x={700} y={340} w={160} a={22} n={2} o={0.18} />
        {t < s1 + 0.6 && (
          <g>
            <PriceTag t={t} x={430} y={230} s={0.9} coins={9} str={900} o={1 - pr(t, afford + 0.1, afford + 0.3)} />
            <g transform={`translate(${520} ${300 + sn(t, 1.1) * 8}) scale(${popIn(t, wd(2, 'everybody')) * (1 + pr(t, afford, afford + 0.15) * 0.4)}) rotate(${sn(t, 1.4) * 10})`} opacity={1 - pr(t, afford + 0.1, afford + 0.25)}>
              <text textAnchor="middle" y={50} fontSize={180} fontWeight={800} fontFamily={fontFamily} fill={SAFF} stroke={INKY} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">
                ?
              </text>
            </g>
            <Poof t={t} a={afford + 0.12} x={460} y={420} r={150} n={12} c="#ffe9b0" />
            {[...Array(9)].map((_, i) => {
              const q = pr(t, afford + 0.12, afford + 1.2, lin),
                g = (i / 9) * Math.PI * 2;
              return q > 0 && q < 1 ? <CoinIcon key={i} x={430 + Math.cos(g) * q * 380} y={420 + Math.sin(g) * q * 260 + q * q * 400} r={22} a={q * 400} /> : null;
            })}
          </g>
        )}
        {/* the goldsmith's ring glints, then a letter of type is born from the gold */}
        {t > gold - 0.3 && t < s2 + 0.3 && (
          <g transform={`translate(640 470) scale(${popIn(t, gold - 0.3)})`}>
            <Glow x={0} y={0} r={200} c="#fff0a0" o={0.8} />
            <g transform={`rotate(${(t - gold) * 90})`}>
              <ellipse rx={70} ry={70} fill="none" stroke={INKY} strokeWidth={30} />
              <ellipse rx={70} ry={70} fill="none" stroke="url(#pGold)" strokeWidth={20} />
            </g>
            <Sparks t={t} n={8} x={-140} y={-140} w={280} h={280} r={24} />
          </g>
        )}
        {/* the composing table */}
        <g>
          <rect x={360} y={960} width={560} height={30} rx={6} fill="url(#pWood)" stroke={INKY} strokeWidth={5} />
          <rect x={380} y={990} width={30} height={120} fill="url(#pWood)" stroke={INKY} strokeWidth={5} />
          <rect x={870} y={990} width={30} height={120} fill="url(#pWood)" stroke={INKY} strokeWidth={5} />
          {/* the mould with molten metal */}
          {t > s2 && (
            <g>
              <rect x={370} y={880} width={110} height={80} rx={8} fill="url(#pIron)" stroke={INKY} strokeWidth={5} />
              {t > cast - 0.1 && t < cast + 1.4 && <path d={`M420 740Q430 820 425 880`} stroke="#ffb040" strokeWidth={18 * (1 - pr(t, cast + 1, cast + 1.4))} fill="none" strokeLinecap="round" />}
              <g transform={`translate(380 ${720 - pr(t, cast + 1.4, cast + 1.9, ei) * 700}) rotate(${t > cast - 0.2 && t < cast + 1.4 ? 30 : 0})`}>
                <path d="M-60 -20H40Q50 30 0 40Q-50 30 -60 -20Z" fill="url(#pIron)" stroke={INKY} strokeWidth={5} />
                <path d="M40 -10L140 -60" stroke={INKY} strokeWidth={16} strokeLinecap="round" />
                <path d="M-50 -14H30" stroke="#ffb040" strokeWidth={10} strokeLinecap="round" />
              </g>
               <Glow x={425} y={920} r={120} c="#ffb040" o={t > cast && t < cast + 1.6 ? 0.8 : 0} />
            </g>
          )}
          {pageOn && <rect x={530} y={820} width={250} height={140} rx={6} fill="url(#pWood)" stroke={INKY} strokeWidth={5} />}
          {t > s2 &&
            [...Array(N)].map((_, i) => {
              const q = sort(i);
              if (t < q.born) return null;
              return <Sort key={i} x={q.x} y={q.y} s={0.9} k={i} hot={q.hot} />;
            })}
          {pageOn && <rect x={540} y={828} width={230} height={124} rx={4} fill="#1a1410" opacity={inked * 0.8} />}
          {t > ink - 0.5 && t < press && (
            <g>
              <InkBall x={650 + sn(t, 0.35) * 50} y={830 - Math.abs(Math.sin((t - ink) * 9)) * 50} s={0.8} a={sn(t, 0.35) * 10} />
              <InkBall x={720 - sn(t, 0.35) * 50} y={830 - Math.abs(Math.cos((t - ink) * 9)) * 50} s={0.8} a={-sn(t, 0.35) * 10} />
            </g>
          )}
        </g>
        {/* the press: always there, it works from "Press" on */}
        <Press x={1250} y={1060} s={1.0} down={down} spin={spin} sheet={t > press - 0.3 ? 1 : 0} t={t} />
        {/* printed sheets fly out and stack */}
        {[...Array(Math.min(sheets, 9))].map((_, i) => {
          const h = hits[i + 1] + 0.2,
            q = pr(t, h, h + 0.4, eo);
          return <Sheet key={i} x={mix(1250, 1620 + (i % 2) * 10, q)} y={mix(900, 1010 - i * 10, q) - Math.sin(q * Math.PI) * 160} w={130} a={mix(0, 80 + rnd(i) * 10, q)} seed={i} lines={7} />;
        })}
      </Place>
      <Sunny id="s2" x={0.15} />
      <Pop t={t} a={year} b={s2} x={460} y={190} s={130} c={SAFF}>
        1448
      </Pop>
      <Pop t={t} a={name - 0.05} b={s2} x={620} y={760} s={84}>
        Johann Gutenberg
      </Pop>
      <Pop t={t} a={name + 0.25} b={s2} x={620} y={870} s={60} c="#ffe08a">
        a goldsmith
      </Pop>
      {[
        ['cast', cast, 360, 220],
        ['set', set, 760, 220],
        ['ink', ink, 1100, 220],
        ['press!', press, 1500, 220],
      ].map(([w, a, x, y]) => (
        <Pop key={w as string} t={t} a={a as number} b={a2 + 0.2} x={x as number} y={y as number} s={80} c={w === 'press!' ? VERM : SAFF}>
          {w as string}
        </Pop>
      ))}
      {t > a1 && <Counter x={1560} y={520} s={0.8} text={`${sheets}`} sub="pages" />}
    </g>
  );
};


/* a stack of red Bibles, n of them, in columns of `per` */
const Bibles: React.FC<{t: number; x: number; y: number; n: number; per?: number; w?: number; born?: (i: number) => number}> = ({t, x, y, n, per = 12, w = 120, born}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const col = Math.floor(i / per),
        row = i % per,
        b = born ? born(i) : -1;
      if (t < b) return null;
      const drop = b < 0 ? 0 : (1 - pr(t, b, b + 0.18, eo)) * 60;
      return (
        <g key={i} transform={`translate(${x + col * (w * 1.05)} ${y - row * w * 0.2 - drop})`} strokeLinejoin="round">
          <rect x={-w / 2} y={-w * 0.2} width={w} height={w * 0.2} rx={4} fill={i % 3 ? 'url(#pVerm)' : 'url(#pPlum)'} stroke={INKY} strokeWidth={3} />
          <rect x={-w / 2 + 6} y={-w * 0.16} width={w - 16} height={w * 0.08} fill={IVORY} opacity={0.9} />
          <rect x={-w * 0.12} y={-w * 0.2} width={w * 0.08} height={w * 0.2} fill="url(#pGold)" />
        </g>
      );
    })}
  </g>
);

/* 3  He modelled his press on an olive press ... By hand, that is several lifetimes. */
const S3: React.FC<T> = ({t}) => {
  const olive = wd(3, 'olive'),
    bible = wd(3, 'Bible'),
    about = wd(3, 'About'),
    copies = wd(3, 'copies'),
    three = wd(3, 'three'),
    slow = wd(3, 'Slow'),
    hand = wd(3, 'hand'),
    sev = wd(3, 'several');
  const s2 = wd(3, 'book') - 0.1,
    s3 = slow - 0.15;
  if (t < s2) {
    // split screen: an olive press in sunny Italy, a printing press in the workshop, pushing on the same beat
    const beat = (t - L(3)) * 0.8,
      down = Math.max(0, Math.sin(beat * Math.PI * 2)) ** 2,
      spin = beat * 0.5,
      split = pr(t, L(3) - 0.4, L(3) + 0.5, eio),
      vl = fly(t, [[L(3) - 0.5, 1150, 700, 1.3], [s2, 1170, 690, 1.34]]),
      vr = fly(t, [[L(3) - 0.5, 800, 700, 1.3], [s2, 780, 690, 1.34]]);
    const X = mix(-20, 960, split);
    return (
      <g>
        <Paint />
        <Place id="workshop" v={vr} d={1}>
          <Shafts t={t} x={160} y={300} w={220} a={22} n={3} o={0.22} />
          <Press x={1170} y={1060} s={0.75} down={down} spin={spin} sheet={1} t={t} />
          {[...Array(Math.max(0, Math.floor(beat)))].map((_, i) => (
            <Sheet key={i} x={1400 + (i % 2) * 6} y={1040 - i * 8} w={100} a={84} seed={i} />
          ))}
        </Place>
        <Sunny id="s3r" x={0.2} />
        <clipPath id="left3">
          <rect x={-50} y={-50} width={X + 50} height={1180} />
        </clipPath>
        <g clipPath="url(#left3)">
          <Place id="piazza" v={vl} d={1}>
            <Press x={781} y={1060} s={0.75} down={down} spin={spin} olive oil={t > olive ? 1 : 0.4} t={t} />
            <Glow x={300} y={120} r={300} c="#fff6c8" o={0.6} />
          </Place>
        </g>
        <rect x={X - 9} y={-20} width={18} height={1120} fill="url(#pGold)" stroke={INKY} strokeWidth={5} />
        <Pop t={t} a={olive - 0.05} b={s2} x={480} y={150} s={84} c="#d8e88a">
          olive press
        </Pop>
        <Pop t={t} a={wd(3, 'press', 2) + 0.1} b={s2} x={1440} y={150} s={84} c={SAFF}>
          printing press
        </Pop>
        <Pop t={t} a={wd(3, 'press', 2) + 0.5} b={s2} x={960} y={1010} s={60}>
          same push
        </Pop>
      </g>
    );
  }
  if (t < s3) {
    const v = knock(fly(t, [[s2, 1137, 640, 1.1], [about, 1137, 620, 1.12], [three, 1137, 610, 1.15], [s3, 1137, 610, 1.16]]), t, bible + 0.1, 12);
    const run = pr(t, about, three + 0.2, lin),
      n = Math.round(run * 180),
      beat = t * 3.2,
      down = t > about && t < three + 0.2 ? Math.max(0, Math.sin(beat * Math.PI * 2)) ** 2 : 0;
    return (
      <g>
        <Paint />
        <Place id="workshop" v={v} d={1}>
          <Shafts t={t} x={160} y={300} w={220} a={22} n={3} o={0.22} />
          <Press x={1250} y={1060} down={down} spin={beat * 0.5} sheet={1} t={t} />
          <Glow x={1250} y={860} r={220} c="#fff1b0" o={popIn(t, bible) * 0.7} />
          <Bibles t={t} x={1560} y={1050} n={n} per={30} w={58} />
        </Place>
        <Sunny id="s3b" x={0.2} />
        <Pop t={t} a={bible - 0.05} b={s3} x={420} y={170} s={96} c="#ffb090">
          the Bible
        </Pop>
        {t > about && <Counter x={420} y={330} text={`${n}`} sub="copies" />}
        {t > three - 0.3 && <Calendar t={t} x={420} y={700} s={0.9 * popIn(t, three - 0.3)} pages={['year 1', 'year 2', 'year 3']} p={pr(t, three - 0.2, wd(3, 'years') + 0.3)} />}
      </g>
    );
  }
  // the scribe's desk: still on Bible number two
  const v = fly(t, [[s3, 1500, 700, 1.25], [sev, 1460, 650, 1.18], [LE(3) + 0.7, 1440, 640, 1.22]]);
  return (
    <g>
      <Paint />
      <Place id="scriptorium" v={v} d={1}>
        <Shafts t={t} x={1500} y={100} w={180} a={-18} n={2} o={0.22} />
        <Book t={t} x={1560} y={760} w={330} open={1} write={0.15 + ((t - s3) * 0.01) % 1} seed={7} />
        <Quill t={t} x={1530 + Math.sin(t * 30) * 6} y={665} s={0.6} a={20 + Math.sin(t * 40) * 6} />
        {[0, 1, 2].map((i) => {
          const a = sev + i * 0.28;
          return t > a ? <Hourglass key={i} x={1180 + i * 130} y={700 - Math.max(0, (1 - pr(t, a, a + 0.25, back)) * 80)} s={0.7} q={cl((t - a) * 0.3)} /> : null;
        })}
      </Place>
      <Sunny id="s3c" x={0.85} />
      <Pop t={t} a={slow - 0.05} x={960} y={150} s={110} c={SAFF} r={-3}>
        Slow?
      </Pop>
      {t > hand - 0.1 && <Counter x={760} y={330} s={popIn(t, hand - 0.1) * 0.9} text="2 of 180" sub="by hand" />}
      <Pop t={t} a={sev + 0.4} x={1310} y={960} s={54} c={IVORY}>
        lifetimes
      </Pop>
    </g>
  );
};

/* 4  Soon most countries in Europe had presses ... Books became cheap. */
const S4: React.FC<T> = ({t}) => {
  const most = wd(4, 'most'),
    europe = wd(4, 'Europe'),
    fifty = wd(4, 'fifty'),
    twenty = wd(4, 'twenty'),
    next = wd(4, 'next'),
    two = wd(4, 'two'),
    print = wd(4, 'print'),
    cheap = wd(4, 'cheap');
  const s2 = fifty - 0.25,
    s3 = print - 0.2;
  // the chart of Europe: pins light up from Mainz outwards
  const MW = 760,
    MH = 600;
  const order = [...CITIES].map((c) => [c, Math.hypot(c[1] - 8.27, (c[2] - 50) * 1.4)] as const).sort((a, b) => a[1] - b[1]);
  const pins = pr(t, most, s2 - 0.1, lin);
  if (t < s2) {
    const v = fly(t, [[L(4) - 0.6, 900, 560, 1.06], [most, 1000, 580, 1.1], [europe, 1260, 660, 1.12], [s2, 1270, 660, 1.14]]);
    return (
      <g>
        <Paint />
        <Place id="harbour" v={v} d={1}>
          {/* crates with a book on them swing onto the ship */}
          {[0, 1, 2].map((i) => {
            const q = (((t - L(4)) * 0.45 + i / 3) % 1 + 1) % 1,
              x = mix(1500, 600, q),
              y = 880 - Math.sin(q * Math.PI) * 420;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${sn(t, 1.3, i * 0.3) * 6})`} opacity={cl(Math.sin(q * Math.PI) * 4)}>
                <path d="M0 -60V-900" stroke="#5a3a20" strokeWidth={4} />
                <rect x={-70} y={-60} width={140} height={110} rx={6} fill="url(#pWood)" stroke={INKY} strokeWidth={5} />
                <path d="M-70 -20H70M-70 20H70" stroke={INKY} strokeWidth={3} opacity=".5" />
                <Book t={t} x={0} y={30} w={90} open={0} cover="url(#pVerm)" />
              </g>
            );
          })}
          <g transform={`translate(1300 640)`}>
            <rect x={-MW / 2 - 24} y={-MH / 2 - 24} width={MW + 48} height={MH + 48} rx={18} fill="url(#pWood)" stroke={INKY} strokeWidth={6} />
            <rect x={-MW / 2} y={-MH / 2} width={MW} height={MH} rx={8} fill="url(#pParch)" stroke={INKY} strokeWidth={4} />
            {[...Array(9)].map((_, i) => (
              <path key={i} d={`M${-MW / 2 + (i + 1) * (MW / 10)} ${-MH / 2}V${MH / 2}M${-MW / 2} ${-MH / 2 + (i + 1) * (MH / 10)}H${MW / 2}`} stroke="#c8a870" strokeWidth={1.5} opacity=".6" />
            ))}
            {order.map(([c], i) => {
              const [x, y] = cityXY(c[1], c[2], MW, MH),
                on = pins * order.length > i,
                p = on ? popIn(t, most + (i / order.length) * (s2 - 0.1 - most)) : 0;
              return (
                <g key={c[0]}>
                  <circle cx={x} cy={y} r={7} fill="#8a6a40" />
                  {on && <Glow x={x} y={y} r={46 * p} c="#ffb040" o={0.8} />}
                  {on && <circle cx={x} cy={y} r={14 * p} fill={i === 0 ? VERM : SAFF} stroke={INKY} strokeWidth={3} />}
                </g>
              );
            })}
            <Txt x={-MW / 2 + 150} y={MH / 2 - 26} s={36} c="#8a6a40">
              not to scale
            </Txt>
          </g>
        </Place>
        <Pop t={t} a={europe - 0.05} x={1125} y={92} s={72} c={SAFF}>
          presses in Europe
        </Pop>
        <Point t={t} a={most + 0.2} b={s2} x={projP(v, 1300 + cityXY(8.27, 50, MW, MH)[0], 640 + cityXY(8.27, 50, MW, MH)[1])[0]} y={projP(v, 1300 + cityXY(8.27, 50, MW, MH)[0], 640 + cityXY(8.27, 50, MW, MH)[1])[1]} dx={-260} dy={120} s={40}>
          Mainz
        </Point>
      </g>
    );
  }
  if (t < s3) {
    // the stacks: twenty million, then ten times taller. The camera tilts up the second one.
    const up = pr(t, two, two + 1.0, eio),
      v = fly(t, [[s2, 900, 760, 1.2], [twenty + 0.5, 900, 700, 1.12], [two, 1100, 700, 1.1], [two + 1.0, 1250, -1300, 1.1], [s3 - 0.3, 1250, -1300, 1.1]]);
    const H1 = 300 * popIn(t, s2 + 0.15, 0.6),
      H2 = 3000 * pr(t, two - 0.1, two + 0.9, eo);
    const stack = (x: number, h: number, seed: number) => (
      <g>
        {[...Array(Math.ceil(h / 24))].map((_, i) => (
          <rect key={i} x={x - 110 + rnd(i + seed) * 14} y={1000 - (i + 1) * 24} width={220} height={22} rx={4} fill={COVERS[Math.floor(rnd(i * 3 + seed) * COVERS.length)]} stroke={INKY} strokeWidth={3} />
        ))}
      </g>
    );
    return (
      <g>
        <Paint />
        <Place id="harbour" v={{...v, cy: Math.max(v.cy, 560)}} d={0.5} />
        <Layer v={v}>
          <rect x={-400} y={-3000} width={2800} height={3000} fill="url(#pSky)" opacity={cl(-(v.cy - 300) / 600)} />
          {[...Array(5)].map((_, i) => (
            <g key={i} transform={`translate(${((i * 530 + t * 30) % 2600) - 400} ${-300 - i * 520})`} opacity={0.85}>
              <ellipse rx={190} ry={44} fill="#fff" />
              <ellipse cx={-70} cy={-34} rx={90} ry={50} fill="#fff" />
              <ellipse cx={50} cy={-50} rx={110} ry={64} fill="#fff" />
            </g>
          ))}
          {[...Array(6)].map((_, i) => {
            const bx = ((t * (60 + i * 7) + i * 400) % 2400) - 300,
              by = -900 - i * 300,
              f = Math.sin(t * 9 + i) * 14;
            return <path key={'b' + i} d={`M${bx - 26} ${by - f}Q${bx - 10} ${by - 12} ${bx} ${by}Q${bx + 10} ${by - 12} ${bx + 26} ${by - f}`} stroke="#5a6a7a" strokeWidth={5} fill="none" strokeLinecap="round" />;
          })}
          {stack(700, H1, 1)}
          {stack(1250, H2, 9)}
          {[...Array(8)].map((_, i) => (
            <path key={i} d={`M${1100 + rnd(i) * 300} ${1000 - H2 - 60 - i * 40}q20 -30 40 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={H2 > 2900 ? 0.8 : 0} />
          ))}
        </Layer>
        {t > s2 + 0.3 && t < two + 0.4 && <Counter x={700} y={proj(v, 700, 1000 - H1 - 110)[1]} text="20,000,000" sub="in 50 years" />}
        {t > two + 0.6 && <Counter x={1440} y={360} text="200,000,000" sub="next century" />}
        {t > two + 0.6 && (
          <Txt x={1440} y={540} s={40} c={INKY}>
            not to scale
          </Txt>
        )}
      </g>
    );
  }
  // the print revolution: the price tag shrinks to one coin
  const v = fly(t, [[s3, 1000, 600, 1.05], [cheap, 960, 560, 1.12], [LE(4) + 0.7, 960, 560, 1.15]]);
  const shrink = pr(t, cheap - 0.2, cheap + 0.4, eio);
  return (
    <g>
      <Paint />
      <Place id="harbour" v={v} d={0.8}>
        <Shafts t={t} x={200} y={-40} w={240} a={18} n={3} o={0.15} />
      </Place>
      <Layer v={v}>
        <Audience t={t} rows={[{y: 1120, s: 0.7, n: 9, x0: 160, x1: 1760}]} f={(i) => ({book: pr(t, cheap + 0.1 + i * 0.07, cheap + 0.4 + i * 0.07), hop: Math.abs(sn(t, 0.6, i * 0.1)) * 8})} seed={3} />
        <PriceTag t={t} x={1250} y={300} s={mix(1.3, 0.001, shrink)} coins={9} str={600} o={1 - shrink} />
        {t > cheap && <CoinIcon x={1250} y={560} r={60 * popIn(t, cheap)} a={sn(t, 1.2) * 10} />}
        {[...Array(8)].map((_, i) => {
          const q = pr(t, cheap - 0.1, cheap + 0.9, lin),
            g = (i / 8) * Math.PI * 2;
          return q > 0 && q < 1 ? <CoinIcon key={i} x={1250 + Math.cos(g) * q * 700} y={480 + Math.sin(g) * q * 300 + q * q * 300} r={30} a={q * 300} /> : null;
        })}
      </Layer>
      <Pop t={t} a={print} x={700} y={170} s={100} c={SAFF}>
        print revolution
      </Pop>
      <Pop t={t} a={cheap} x={1250} y={720} s={80}>
        cheap
      </Pop>
    </g>
  );
};

/* 5  So was Anselmo finished? No. ... Anselmo had never been busier. */
const S5: React.FC<T> = ({t}) => {
  const fin = wd(5, 'finished'),
    no = wd(5, 'No'),
    read = wd(5, 'read'),
    printers = wd(5, 'printers'),
    ballads = wd(5, 'Ballads'),
    folk = wd(5, 'folk'),
    pics = wd(5, 'pictures'),
    sung = wd(5, 'sung'),
    busier = wd(5, 'busier');
  const s2 = ballads - 0.2;
  const v =
    t < s2
      ? knock(fly(t, [[L(5) - 0.6, 960, 600, 1.08], [fin, 820, 620, 1.3], [no, 940, 600, 1.12], [printers, 1100, 600, 1.15], [s2, 1200, 620, 1.3]]), t, no, 16)
      : fly(t, [[s2, 1300, 650, 1.45], [pics, 1300, 640, 1.5], [sung - 0.1, 1050, 640, 1.2], [busier, 1000, 600, 1.12], [LE(5) + 0.7, 1000, 600, 1.16]]);
  const pour = pr(t, no, no + 1.4, eo);
  const sheetsAt = [ballads, folk, wd(5, 'tales'), pics];
  const sing = t > sung - 0.1;
  return (
    <g>
      <Paint />
      <Place id="piazza" v={v} d={1}>
        {/* the tavern door gets its ballad sheets */}
        {sheetsAt.map((a, i) =>
          t > a ? (
            <g key={i} transform={`translate(${1250 + (i % 2) * 110} ${640 + Math.floor(i / 2) * 150 - (1 - popIn(t, a)) * 60}) rotate(${(i % 2 ? 5 : -4) + sn(t, 2, i * 0.3) * 2})`}>
              <Sheet x={0} y={0} w={96} pic={i} lines={3} />
              <circle cy={-60} r={6} fill={VERM} stroke={INKY} strokeWidth={2} />
            </g>
          ) : null,
        )}
        {/* an empty bench rolls past: nobody needs a reader any more? */}
        {t < no + 0.3 && (
          <g transform={`translate(${mix(1900, 200, pr(t, fin - 0.3, no + 0.3, lin))} 930) rotate(${(t - fin) * -120})`}>
            <rect x={-90} y={-20} width={180} height={26} rx={6} fill="url(#pWood)" stroke={INKY} strokeWidth={4} />
            <path d="M-70 6V60M70 6V60" stroke={INKY} strokeWidth={14} />
            <path d="M-70 6V60M70 6V60" stroke="#a5683a" strokeWidth={8} />
          </g>
        )}
        <ellipse cx={sing ? 800 : 780} cy={1012} rx={150} ry={18} fill="#2a0f04" opacity={0.3} />
        {!sing && t < printers ? (
          <Kid t={t} id="anselmo_shock" x={780 + (t > no ? 0 : sn(t, 0.2) * 3)} y={1010} gh={620} mood={t > no + 0.6 ? 'happy2' : 'shock'} lx={-0.6} a={t > no + 0.6 ? sn(t, 1.4) * 2 : 0} />
        ) : !sing ? (
          <g>
            <Kid t={t} id="anselmo_read" x={780} y={1010} gh={620} mood="happy2" lx={0.7} ly={0.3} a={sn(t, 1.1) * 2} />
            <g transform={`translate(${at('anselmo_read', 780, 1010, 620, ...HOLD.readPalm)[0] + 10} ${at('anselmo_read', 780, 1010, 620, ...HOLD.readPalm)[1] - 52}) scale(${popIn(t, printers)})`}>
              <Sheet x={0} y={0} w={84} pic={0} lines={3} a={-6} />
            </g>
          </g>
        ) : (
          <Kid t={t} id="anselmo_sing" x={800} y={1010 - Math.abs(sn(t, 0.58)) * 22} gh={620} mood="laugh" a={sn(t, 1.16) * 4} />
        )}
        {sing &&
          [...Array(6)].map((_, i) => {
            const q = ((t - sung) * 0.6 + i / 6) % 1;
            return (
              <g key={i} transform={`translate(${760 + (i % 2 ? 1 : -1) * (60 + q * 240)} ${600 - q * 380}) scale(${0.7}) rotate(${sn(t, 1, i * 0.2) * 14})`} opacity={Math.sin(q * Math.PI)}>
                <g fill={i % 2 ? SAFF : '#fff4dc'}>
                  <path d="M-10 30V-40L30 -50V20" stroke={INKY} strokeWidth={8} fill="none" />
                  <ellipse cx={-22} cy={32} rx={16} ry={12} stroke={INKY} strokeWidth={4} />
                  <ellipse cx={18} cy={22} rx={16} ry={12} stroke={INKY} strokeWidth={4} />
                </g>
              </g>
            );
          })}
      </Place>
      <Layer v={v} d={1.2}>
        {/* the crowd pours in from both sides; some hold a sheet they cannot read */}
        {[...Array(14)].map((_, i) => {
          const side = i % 2 ? 1 : -1,
            home = 140 + i * 120,
            x = mix(side > 0 ? 2300 + i * 40 : -400 - i * 40, home, pour),
            q = pr(t, read - 0.3 + (i % 5) * 0.08, read + 0.1 + (i % 5) * 0.08) * (1 - pr(t, sung - 0.3, sung));
          return t > no ? <Folk key={i} t={t} x={x} y={1080 + (i % 3) * 34} s={0.74} seed={i * 4.4 + 1} hop={pour < 1 ? Math.abs(Math.sin(t * 8 + i)) * 16 : sing ? Math.abs(sn(t, 0.58, i * 0.07)) * 12 : 0} q={i % 3 === 0 && home > 500 && home < 1400 ? q : 0} sway={sing ? 3 : 1} /> : null;
        })}
      </Layer>
      <Sunny id="s5" x={0.5} y={0} o={0.18} />
      <Pop t={t} a={fin - 0.1} b={no} x={1250} y={220} s={90} c={SAFF}>
        finished?
      </Pop>
      <Pop t={t} a={no} b={no + 0.9} x={1250} y={220} s={150} c={VERM}>
        NO.
      </Pop>
      <Pop t={t} a={wd(5, 'listening') - 0.1} b={sung - 0.2} x={1050} y={170} s={78} c={SAFF}>
        books for listening
      </Pop>
      <Pop t={t} a={busier - 0.1} x={1450} y={250} s={90} c="#ffd0e8" r={4}>
        busier!
      </Pop>
    </g>
  );
};

/* 6  Your book calls it the hearing public and the reading public ... straight back out. */
const S6: React.FC<T> = ({t}) => {
  const hear = wd(6, 'hearing'),
    reading = wd(6, 'reading'),
    mixed = wd(6, 'mixed'),
    stories = wd(6, 'Stories'),
    mouths = wd(6, 'mouths'),
    into = wd(6, 'print'),
    straight = wd(6, 'straight'),
    back2 = wd(6, 'back');
  const s2 = stories - 0.3;
  const v = t < s2 ? fly(t, [[L(6) - 0.6, 960, 720, 1.25], [hear, 900, 720, 1.28], [mixed, 960, 700, 1.22], [s2, 960, 690, 1.2]]) : knock(fly(t, [[s2, 960, 640, 1.05], [into, 1000, 600, 1.05], [LE(6) + 0.7, 1060, 590, 1.1]]), t, into + 0.1, 12);
  const join = pr(t, mixed - 0.1, mixed + 0.9, eio);
  // eight people: four listeners (blue pool), four readers (gold pool); on "mixed" they interleave
  const people = [...Array(8)].map((_, i) => {
    const reader = i >= 4,
      x0 = reader ? 1140 + (i - 4) * 130 : 390 + i * 130,
      x1 = 520 + (reader ? (i - 4) * 2 + 1 : i * 2) * 125;
    return {reader, x: mix(x0, x1, join), seed: i * 5.3 + 61};
  });
  const LX = mix(585, 960, join),
    RX = mix(1335, 960, join);
  const PX = 960,
    PY = 900,
    AX = 1290,
    AY = 1010,
    AH = 560,
    [bx, by] = at('anselmo_read', AX, AY, AH, ...HOLD.readPalm);
  const q1 = pr(t, mouths - 0.3, into, eio),
    stamp = Math.max(0, Math.sin(cl((t - into + 0.15) / 0.35) * Math.PI)),
    q2 = pr(t, into + 0.2, straight - 0.1, eio),
    q3 = pr(t, back2 - 0.2, LE(6) + 0.5, eio);
  const mouth: [number, number] = [people[1].x, 820],
    amouth: [number, number] = [AX - 105, AY - 490],
    BX = AX - 330,
    BY = AY - 540;
  return (
    <g>
      <Paint />
      <Inn t={t} v={v} d={1}>
        <g style={{mixBlendMode: 'screen'}}>
          <ellipse cx={LX} cy={1000} rx={360 * popIn(t, hear - 0.1, 0.5)} ry={130 * popIn(t, hear - 0.1, 0.5)} fill="#6fa8ff" opacity={0.6} />
          <ellipse cx={RX} cy={1000} rx={360 * popIn(t, reading - 0.1, 0.5)} ry={130 * popIn(t, reading - 0.1, 0.5)} fill="#ffc23a" opacity={0.6} />
        </g>
        {t > s2 - 0.2 && <Press x={PX} y={PY} s={0.42 * popIn(t, s2 - 0.2, 0.5)} down={stamp} spin={stamp * 0.25} sheet={1} t={t} />}
        <ellipse cx={AX} cy={AY + 2} rx={110} ry={14} fill="#2a0f04" opacity={0.3} />
        <Kid t={t} id="anselmo_read" x={AX} y={AY} gh={AH} a={sn(t, 1.2) * 2} mood={t > straight ? 'happy2' : t < s2 ? 'happy2' : 'calm'} lx={-0.4} ly={0.5} />
        <Book t={t} x={bx} y={by + 4} w={140} open={1} fy={0.62} a={-4} seed={5} pic={t > into + 0.8 ? 0 : -1} />
        {t < s2 && <Rings t={t} x={AX - 80} y={AY - 470} a={hear - 0.3} n={4} dir={-1} />}
        {people.map((p, i) => (
          <g key={i}>
            <Folk t={t} x={p.x} y={1150} s={0.9} seed={p.seed} book={p.reader ? 1 : 0} look={p.reader ? -0.3 : 0.4} hop={t > into && t < into + 0.4 ? Math.sin(((t - into) / 0.4) * Math.PI) * 10 : 0} />
            {!p.reader && t > hear && (
              <g opacity={0.8}>
                {[0, 1].map((k) => {
                  const q = ((t - hear) * 1.2 + k * 0.5) % 1;
                  return <path key={k} d={`M${p.x + 70 + q * 40} ${880 - q * 30}q16 24 0 48`} stroke="#6fa8ff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={1 - q} />;
                })}
              </g>
            )}
          </g>
        ))}
        {/* the story: from a mouth into the press, out on a sheet, back out of Anselmo's mouth */}
        {t > mouths - 0.4 && t < into + 0.1 && <Bubble t={t} x={mix(mouth[0] + 40, PX - 40, q1)} y={mix(mouth[1] - 160, PY - 280, q1) - Math.sin(q1 * Math.PI) * 120} r={mix(70, 40, q1)} tx={mix(mouth[0], PX - 40, q1)} ty={mix(mouth[1] - 40, PY - 200, q1)} kind="dragon" p={popIn(t, mouths - 0.4)} />}
        {q2 > 0 && q2 < 1 && <Sheet x={mix(PX + 60, bx, q2)} y={mix(PY - 120, by - 10, q2) - Math.sin(q2 * Math.PI) * 40} w={mix(110, 70, q2)} pic={0} lines={3} a={q2 * 360} />}
        {t > straight - 0.1 && <Bubble t={t} x={BX} y={BY} r={80} tx={amouth[0]} ty={amouth[1]} kind="dragon" p={popIn(t, straight - 0.1) * (1 - pr(t, LE(6) + 0.4, LE(6) + 0.6))} />}
        {[0, 2, 5].map((k, i) => {
          const q = cl(q3 * 1.3 - i * 0.15);
          return q > 0 && q < 1 ? (
            <g key={k} transform={`translate(${mix(BX, people[k].x, q)} ${mix(BY, 860, q) - Math.sin(q * Math.PI) * 120}) scale(${mix(0.5, 0.36, q)})`}>
              <TaleIconFly t={t} />
            </g>
          ) : null;
        })}
      </Inn>
      <Sunny id="s6" x={0.1} />
      <Pop t={t} a={hear} b={mixed + 0.2} x={600} y={200} s={70} c="#bcd8ff">
        hearing public
      </Pop>
      <Pop t={t} a={reading} b={mixed + 0.2} x={1320} y={200} s={70} c={SAFF}>
        reading public
      </Pop>
      <Pop t={t} a={mixed} b={s2 + 0.2} x={960} y={200} s={84}>
        mixed together
      </Pop>
      <Pop t={t} a={into} x={960} y={160} s={70} c={SAFF}>
        into print
      </Pop>
      <Pop t={t} a={back2} x={960} y={260} s={64} c="#bcd8ff">
        and back out
      </Pop>
    </g>
  );
};
/* the dragon from scene 0 on its way to an ear */
const TaleIconFly: React.FC<T> = ({t}) => (
  <g>
    <circle r={90} fill="#fffaf0" stroke={INKY} strokeWidth={6} />
    <g transform="translate(-14 4) scale(.62)">
      <TaleIcon t={t} kind="dragon" />
    </g>
  </g>
);

/* 7  Two generations on, the reader is his grandson ... She frowns. */
const PORTRAIT = (t: number, x: number, y: number, n: string, p: number) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 3.3, x) * 1.2})`}>
      <ellipse rx={118} ry={146} fill="url(#pGold)" stroke={INKY} strokeWidth={6} />
      <ellipse rx={96} ry={124} fill="#7a3a4a" stroke={INKY} strokeWidth={4} />
      <clipPath id={'por' + n}>
        <ellipse rx={92} ry={120} />
      </clipPath>
      <g clipPath={`url(#por${n})`}>
        <Kid t={t + x} id="anselmo_read" x={-at('anselmo_read', 0, 0, 1000, 350, 0)[0]} y={-at('anselmo_read', 0, 0, 1000, 0, 165)[1]} gh={1000} mood="happy2" lx={0.4} />
      </g>
      <rect x={-56} y={130} width={112} height={44} rx={10} fill={IVORY} stroke={INKY} strokeWidth={4} />
      <text textAnchor="middle" y={164} fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={PLUM}>
        {n}
      </text>
    </g>
  );
const S7: React.FC<T> = ({t}) => {
  const gen = wd(7, 'generations'),
    grand = wd(7, 'grandson'),
    also = wd(7, 'Also'),
    loud = wd(7, 'loud'),
    every = wd(7, 'Every'),
    same = wd(7, 'same'),
    but = wd(7, 'But'),
    lucia = wd(7, 'Lucia'),
    own = wd(7, 'own'),
    follows = wd(7, 'follows'),
    frowns = wd(7, 'frowns');
  const swap = grand - 0.1;
  const v =
    t < but - 0.2
      ? knock(fly(t, [[L(7) - 0.6, 760, 560, 1.18], [gen + 0.6, 800, 560, 1.2], [also, 780, 520, 1.3], [every, 1000, 460, 1.2], [same, 1020, 450, 1.25], [but - 0.2, 1000, 480, 1.2]]), t, loud, 14)
      : fly(t, [[but - 0.2, 1410, 700, 1.6], [lucia, 1430, 700, 1.62], [follows, 1450, 690, 1.7], [LE(7) + 0.7, 1461, 680, 1.75]]);
  const AX = 700,
    AY = 1010,
    AH = 640,
    [px, py] = at('anselmo_read', AX, AY, AH, ...HOLD.readPalm);
  const LX = 1560,
    LY = 1020,
    [lx, ly] = at('lucia_follow', LX, LY, AH, ...HOLD.followLap);
  const flick = t > loud ? 1 : 0.3;
  return (
    <g>
      <Paint />
      <Inn t={t} v={v} d={1} flick={flick} up={1 + (t > loud && t < loud + 0.6 ? 0.3 : 0)}>
        {t < but - 0.2 && PORTRAIT(t, 960, 310, 'I', popIn(t, every - 0.1))}
        {t < but - 0.2 && PORTRAIT(t, 1200, 280, 'II', popIn(t, every + 0.2))}
        {t < but - 0.2 && PORTRAIT(t, 1440, 310, 'III', popIn(t, wd(7, 'Anselmo', 2)))}
        {t > wd(7, 'exactly') && t < but - 0.2 && (
          <g transform={`translate(1200 565) rotate(-8) scale(${popIn(t, wd(7, 'exactly'))})`}>
            <rect x={-230} y={-46} width={460} height={92} rx={14} fill={IVORY} fillOpacity={0.85} stroke={VERM} strokeWidth={10} />
            <text textAnchor="middle" y={20} fontFamily={fontFamily} fontWeight={800} fontSize={56} fill={VERM}>
              IDENTICAL
            </text>
          </g>
        )}
        <ellipse cx={AX} cy={AY + 2} rx={140} ry={16} fill="#2a0f04" opacity={0.3} />
        {t > but - 0.2 ? null : t > loud - 0.1 && t < every - 0.1 ? (
          <Kid t={t} id="anselmo_sing" x={AX} y={AY - Math.abs(sn(t, 0.5)) * 16} gh={AH} mood="laugh" a={sn(t, 1) * 3} />
        ) : (
          <Kid t={t} id="anselmo_read" x={AX} y={AY} gh={AH} a={sn(t, 1.2) * 2} mood={t > loud ? 'happy2' : 'calm'} lx={0.5} />
        )}
        {(() => {
          const q = pr(t, loud - 0.1, every - 0.1, lin),
            up = Math.sin(q * Math.PI);
          return t < but - 0.2 ? <Book t={t} x={px + up * 260} y={py + 4 - up * 260} w={180} open={1} fy={mix(0.62, 1, up)} a={-4 + q * 360} seed={5} /> : null;
        })()}
        <NameCard x={AX - 250} y={AY - 230} s={0.75} text={t < swap + 0.2 ? 'I' : 'III'} />
        <Poof t={t} a={swap} x={AX} y={AY - 420} r={150} n={9} c="#fff4dc" />
        <Calendar t={t} x={330} y={420} s={0.8 * popIn(t, gen - 0.2) * (1 - pr(t, grand + 0.6, grand + 0.9))} pages={['year 0', 'year 10', 'year 20', 'year 30', 'year 40', 'year 50']} p={pr(t, gen - 0.1, grand)} />
        {t > but - 0.2 && (
          <g>
            <ellipse cx={LX} cy={LY + 2} rx={130} ry={16} fill="#2a0f04" opacity={0.3} />
            <Kid t={t} id="lucia_follow" x={LX} y={LY} gh={AH} mood={t > frowns ? 'worry' : 'calm'} lx={t > follows && t < frowns ? sn(t, 0.8) * 0.8 : -0.3} ly={0.8} a={sn(t, 3) * 0.6} />
            <Book t={t} x={lx} y={ly + 4} w={120} open={1} fy={0.7} cover="url(#pRoyal)" a={6} seed={9} />
          </g>
        )}
      </Inn>
      <Layer v={v} d={1.25}>
        {t < but - 0.2 && <Audience t={t} rows={[{y: 1170, s: 0.7, n: 7, x0: 200, x1: 1300}]} f={(i) => ({lean: t > loud && t < loud + 0.5 ? 0.6 : 0, hop: t > loud && t < loud + 0.4 ? 10 : 0})} seed={17} />}
      </Layer>
      <Sunny id="s7" x={0.1} />
      <Pop t={t} a={gen} b={grand + 0.8} x={1100} y={180} s={84} c={SAFF}>
        two generations later
      </Pop>
      <Pop t={t} a={loud - 0.05} b={every - 0.1} x={1250} y={230} s={110} c={VERM} r={-4}>
        LOUD
      </Pop>
      <Pop t={t} a={lucia} x={1500} y={180} s={84} c={SAFF}>
        Lucia
      </Pop>
      <Pop t={t} a={own} x={1500} y={290} s={52}>
        her own book
      </Pop>
    </g>
  );
};

/* 8  "That is not what it says," says Lucia. Silence. ... you wonder about everything. */
const S8: React.FC<T> = ({t}) => {
  const not = wd(8, 'not'),
    sil = wd(8, 'Silence'),
    first = wd(8, 'first'),
    crowd = wd(8, 'crowd'),
    check = wd(8, 'check'),
    once = wd(8, 'Once'),
    wonder = wd(8, 'wonder'),
    every = wd(8, 'everything');
  const s2 = first - 0.6,
    s3 = once - 0.15;
  if (t < s2) {
    // the two-shot: she points, he freezes; then every head turns to her
    const v = knock(fly(t, [[L(8) - 0.6, 1100, 560, 1.4], [not, 1000, 540, 1.48], [sil, 960, 560, 1.2], [s2, 960, 560, 1.16]]), t, not, 12);
    const AX = 640,
      AY = 1010,
      AH = 680,
      LX = 1380,
      LY = 1020;
    const [px, py] = at('lucia_point', LX, LY, AH, ...HOLD.pointPalm);
    const frozen = t > sil - 0.1;
    return (
      <g>
        <Paint />
        <Inn t={t} v={v} d={1} flick={frozen ? 0 : 0.6}>
          <ellipse cx={AX} cy={AY + 2} rx={140} ry={16} fill="#2a0f04" opacity={0.3} />
          <Kid t={t} id="anselmo_shock" x={AX} y={AY} gh={AH} mood="shock" lx={0.8} flip />
          <ellipse cx={LX} cy={LY + 2} rx={120} ry={16} fill="#2a0f04" opacity={0.3} />
          <Kid t={t} id="lucia_point" x={LX} y={LY} gh={AH} mood={frozen ? 'calm' : 'sly'} lx={-0.8} />
          <Book t={t} x={px} y={py + 4} w={120} open={1} fy={0.7} cover="url(#pRoyal)" a={-8} seed={9} />
        </Inn>
        <Layer v={v} d={1.25}>
          <Audience t={t} rows={[{y: 1110, s: 0.72, n: 8, x0: 160, x1: 1760}]} f={(i, r, x) => ({look: frozen ? (x < 1300 ? 1 : -1) * pr(t, sil - 0.1 + i * 0.04, sil + 0.2 + i * 0.04) : 0, bob: frozen ? 0 : 1, sway: frozen ? 0 : 1})} seed={23} />
        </Layer>
        <Sunny id="s8" x={0.1} />
        <Pop t={t} a={sil} x={960} y={200} s={110} c="#e0f0ff">
          Silence.
        </Pop>
      </g>
    );
  }
  if (t < s3) {
    // her page and his story, side by side: the line on the page says "fish"
    const v = fly(t, [[s2, 960, 560, 1.05], [check, 960, 540, 1.12], [s3, 960, 540, 1.14]]);
    const glass = pr(t, check - 0.3, check + 0.3, eio);
    return (
      <g>
        <Paint />
        <Inn t={t} v={v} d={0.5} flick={0} />
        <rect x={-50} y={-50} width={2020} height={1180} fill="#fff6e0" opacity={0.35} />
        <Layer v={v}>
          <g transform={`translate(560 820) scale(${popIn(t, s2, 0.5)})`}>
            <Book t={t} x={0} y={0} w={720} open={1} cover="url(#pRoyal)" seed={9} pic={1} mark={6} />
          </g>
          <Bubble t={t} x={1420} y={500} r={220} tx={1720} ty={760} kind="monster" p={popIn(t, s2 + 0.3, 0.5)} />
          {/* a reading glass slides over the marked line */}
          <g transform={`translate(${mix(400, 700, glass)} ${mix(500, 650, glass)})`} opacity={popIn(t, check - 0.3)}>
            <circle r={90} fill="#dff4ff" fillOpacity=".35" stroke={INKY} strokeWidth={12} />
            <circle r={90} fill="none" stroke="url(#pGold)" strokeWidth={7} />
            <path d="M64 64L150 150" stroke={INKY} strokeWidth={30} strokeLinecap="round" />
            <path d="M64 64L150 150" stroke="url(#pWood)" strokeWidth={18} strokeLinecap="round" />
          </g>
          {t > check + 0.2 && (
            <g transform={`translate(1420 500) scale(${popIn(t, check + 0.2)})`}>
              <path d="M-170 -170L170 170M170 -170L-170 170" stroke={INKY} strokeWidth={54} strokeLinecap="round" />
              <path d="M-170 -170L170 170M170 -170L-170 170" stroke={VERM} strokeWidth={36} strokeLinecap="round" />
            </g>
          )}
        </Layer>
        <Pop t={t} a={first} x={960} y={110} s={70} c={SAFF}>
          for the first time
        </Pop>
        <Pop t={t} a={check} x={960} y={990} s={90} c="#ffd0b0">
          someone can check
        </Pop>
      </g>
    );
  }
  // every head grows a question
  const v = fly(t, [[s3, 960, 720, 1.25], [every, 960, 600, 1.05], [LE(8) + 0.7, 960, 590, 1.08]]);
  return (
    <g>
      <Paint />
      <Inn t={t} v={v} d={0.8} flick={0.2} />
      <Layer v={v}>
        <Audience
          t={t}
          rows={[
            {y: 900, s: 0.48, n: 9, x0: 200, x1: 1720},
            {y: 1010, s: 0.6, n: 8, x0: 120, x1: 1800},
            {y: 1140, s: 0.76, n: 7, x0: 100, x1: 1820},
          ]}
          f={(i, r, x) => {
            const k = (r * 7 + i * 3) % 24,
              a = wonder - 0.6 + k * ((every - wonder + 0.9) / 24);
            return {q: t > a && x > 190 && x < 1730 ? pr(t, a, a + 0.3) : 0, look: (rnd(i + r * 9) - 0.5) * 1.4};
          }}
          seed={29}
        />
      </Layer>
      <Sunny id="s8c" x={0.1} />
      <Pop t={t} a={wonder} x={960} y={170} s={96} c={SAFF}>
        everything?
      </Pop>
    </g>
  );
};


/* 9  In fifteen seventeen, the monk Martin Luther wrote Ninety-Five Theses ... The Protestant Reformation began. */
const S9: React.FC<T> = ({t}) => {
  const yr = wd(9, 'seventeen'),
    wrote = wd(9, 'wrote'),
    theses = wd(9, 'Theses'),
    against = wd(9, 'against'),
    printers = wd(9, 'Printers'),
    ran = wd(9, 'ran'),
    nt = wd(9, 'New'),
    five = wd(9, 'five'),
    split = wd(9, 'split'),
    prot = wd(9, 'Protestant');
  const s2 = printers - 0.2,
    s3 = wd(9, 'Church', 2) - 0.2;
  const DX = 965,
    DY = 760;
  const ticks = Math.round(pr(t, wrote, theses + 0.3, lin) * 95),
    nail = pr(t, against - 0.25, against + 0.1, back);
  const v =
    t < s2
      ? knock(fly(t, [[L(9) - 0.6, 965, 600, 1.2], [wrote, DX, 700, 1.7], [against + 0.4, DX, 720, 1.75], [s2, DX, 700, 1.6]]), t, against + 0.1, 10)
      : t < s3
        ? fly(t, [[s2, DX, 640, 1.3], [ran + 0.8, 960, 520, 1.04], [five, 960, 600, 1.1], [s3, 960, 580, 1.06]])
        : knock(fly(t, [[s3, 960, 560, 1.04], [LE(9) + 0.7, 960, 560, 1.1]]), t, split, 22, 0.6);
  const gap = pr(t, split - 0.05, split + 0.6, eo) * 46;
  const crack = pr(t, split - 0.3, split + 0.1, lin);
  // a zigzag line from the door up through the spire
  const zig = [[965, 1100], [975, 845], [950, 700], [985, 560], [955, 420], [978, 280], [962, 120], [970, -60]];
  const zigD = 'M' + zig.map((p) => p.join(' ')).join('L');
  const half = (side: number) => (
    <g transform={`translate(${side * gap} 0)`}>
      <clipPath id={'half' + side}>
        <path d={`${zigD}L${side > 0 ? 2200 : -300} -60L${side > 0 ? 2200 : -300} 1100Z`} />
      </clipPath>
      <g clipPath={`url(#half${side})`}>
        <Place id="square" v={v} d={1} />
      </g>
    </g>
  );
  const flock = pr(t, ran, ran + 2.2, lin);
  return (
    <g>
      <Paint />
      {gap > 0 ? (
        <g>
          <rect x={-50} y={-50} width={2020} height={1180} fill="url(#pSky)" />
          <Glow x={960} y={400} r={500} c="#fff6c8" o={0.8 * gap / 46} />
          {half(-1)}
          {half(1)}
        </g>
      ) : (
        <Place id="square" v={v} d={1} />
      )}
      <Layer v={v}>
        {crack > 0 && gap <= 0 && <path d={zigD} stroke={INKY} strokeWidth={8} fill="none" strokeDasharray={`${crack * 1400} 2000`} />}
        {/* the sheet of ninety-five marks, nailed to the door */}
        {t > wrote - 0.3 && t < s3 && (
          <g>
            <Sheet x={DX + (1 - nail) * 120} y={DY - (1 - nail) * 60} w={100} ticks={ticks} a={(1 - nail) * 20} />
            {t > against - 0.3 && <circle cx={DX} cy={DY - 60} r={5} fill="url(#pIron)" stroke={INKY} strokeWidth={2} />}
            {t < against + 0.1 && <Quill t={t} x={DX - 30 + ((ticks % 5) / 5) * 70 + (1 - nail) * 120} y={DY - 58 + Math.floor(ticks / 5) * 6} s={0.3} a={16 + Math.sin(t * 40) * 6} />}
          </g>
        )}
        {/* copies peel off and fly over the roofs */}
        {t > ran - 0.1 &&
          [...Array(26)].map((_, i) => {
            const q = cl(flock * 1.6 - (i / 26) * 0.6);
            if (q <= 0 || q >= 1) return null;
            const ang = -1.4 + rnd(i) * 2.8,
              x = DX + Math.sin(ang) * q * 1200 + sn(t, 1.4, i * 0.1) * 20,
              y = DY - q * 900 + Math.cos(q * 3 + i) * 30;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 9 + i) * 25})`}>
                <Sheet x={0} y={0} w={90 + rnd(i * 3) * 50} ticks={95} curl={Math.abs(Math.sin(t * 9 + i))} />
              </g>
            );
          })}
        {/* the New Testament: copies stack up in the square */}
        {t > nt - 0.2 && t < s3 + 0.4 &&
          [...Array(40)].map((_, i) => {
            const a = nt + i * 0.05;
            if (t < a) return null;
            const col = i % 10,
              row = Math.floor(i / 10),
              d = 1 - pr(t, a, a + 0.25, eo);
            return <Book key={i} t={t} x={560 + col * 88 + (row % 2) * 30} y={1040 - row * 40 - d * 300} w={130} open={0} cover="url(#pRoyal)" a={-4 + rnd(i) * 8} />;
          })}
        {t > nt - 0.4 && t < s3 + 0.2 && (
          <g>
            <ellipse cx={1500} cy={1042} rx={110} ry={14} fill="#2a0f04" opacity={0.3} />
            <Kid t={t} id="lucia_read" x={1500} y={1040 - (1 - popIn(t, nt - 0.4, 0.5)) * 40} gh={720} mood={t > five ? 'happy2' : 'calm'} ly={0.9} a={sn(t, 2.6) * 1} />
            <Book t={t} x={at('lucia_read', 1500, 1040, 720, ...HOLD.readHands)[0]} y={at('lucia_read', 1500, 1040, 720, ...HOLD.readHands)[1] + 6} w={150} open={1} fy={0.6} cover="url(#pRoyal)" seed={21} />
          </g>
        )}
      </Layer>
      <Pop t={t} a={yr} b={s2} x={500} y={200} s={130} c={SAFF}>
        1517
      </Pop>
      <Pop t={t} a={wd(9, 'Luther') - 0.1} b={s2} x={1400} y={200} s={70}>
        Martin Luther
      </Pop>
      {t > wrote && t < s2 && <Counter x={1400} y={420} s={0.8} text={`${ticks}`} sub="theses" />}
      <Pop t={t} a={ran} b={nt - 0.2} x={960} y={900} s={86} c={SAFF}>
        printed at once
      </Pop>
      {t > five - 0.1 && t < s3 + 0.3 && <Counter x={960} y={300} s={popIn(t, five - 0.1)} text="5,000" sub="in a few weeks" />}
      <Pop t={t} a={prot} x={960} y={950} s={84} c="#ffe08a">
        Protestant Reformation
      </Pop>
    </g>
  );
};

/* 10  Not everyone cheered. The scholar Erasmus grumbled about swarms of new books ... said a man who wrote books. */
const S10: React.FC<T> = ({t}) => {
  const eras = wd(10, 'Erasmus'),
    grumble = wd(10, 'grumbled'),
    swarm = wd(10, 'swarms'),
    flying = wd(10, 'flying'),
    corner = wd(10, 'corner'),
    too = wd(10, 'Too'),
    man = wd(10, 'man'),
    wrote = wd(10, 'wrote');
  const v =
    t < too - 0.1
      ? fly(t, [[L(10) - 0.6, 860, 640, 1.55], [grumble, 840, 640, 1.6], [swarm, 1000, 560, 1.1], [corner, 960, 540, 1.04], [too - 0.1, 900, 560, 1.08]])
      : fly(t, [[too - 0.1, 760, 640, 1.4], [man, 300, 650, 1.55], [LE(10) + 0.7, 290, 640, 1.62]]);
  const QX = 760,
    QY = 690;
  const go = pr(t, swarm - 0.4, swarm + 0.8, eo);
  const spread = pr(t, flying, corner + 0.6, eio);
  const land = pr(t, wrote - 0.3, wrote + 0.3, eio);
  return (
    <g>
      <Paint />
      <Place id="library" v={v} d={1}>
        <Shafts t={t} x={40} y={150} w={240} a={20} n={2} o={0.22} />
        {/* the quill's own books, on the other desk */}
        {[...Array(7)].map((_, i) => (
          <g key={i} transform={`translate(${300 + (i % 2) * 6} ${742 - i * 30})`} strokeLinejoin="round">
            <rect x={-80} y={-28} width={160} height={28} rx={4} fill={['url(#pPlum)', 'url(#pRoyal)', '#2f7a5a'][i % 3]} stroke={INKY} strokeWidth={3} />
            <rect x={-74} y={-22} width={6} height={18} fill="url(#pGold)" />
            <rect x={-60} y={-18} width={120} height={8} rx={3} fill="url(#pGold)" opacity=".6" />
          </g>
        ))}
        <g transform={`translate(${QX} ${QY + 30}) scale(1 0.42) rotate(-6)`}>
          <Sheet x={0} y={0} w={130} lines={8} ink={pr(t, eras, too, lin)} />
        </g>
        <Quill t={t} x={QX + Math.sin(t * 14) * 30 * (t < swarm ? 1 : 0.2)} y={QY + 30 - (t > swarm && t < too ? Math.abs(Math.sin(t * 6)) * 30 : 0)} s={0.8} a={14 + Math.sin(t * 30) * 5} mood={t > man ? 'sour' : t > swarm ? 'worry' : 'sour'} />
        {/* books leave the shelves and swarm */}
        {[...Array(30)].map((_, i) => {
          const sx = 1060 + (i % 10) * 85,
            sy = 260 + Math.floor(i / 10) * 230,
            b = swarm - 0.4 + rnd(i) * 0.8,
            q = pr(t, b, b + 0.6, eo);
          if (q <= 0) return null;
          const ang = t * (0.8 + rnd(i * 3) * 0.6) + i * 0.7,
            R = 260 + rnd(i * 5) * 260,
            cx = 1000 + Math.cos(ang) * R * (1 + spread * 1.3),
            cy = 450 + Math.sin(ang * 1.3) * R * 0.45 * (1 + spread * 1.2),
            x = mix(sx, cx, q),
            y = mix(sy, cy, q);
          if (i === 0 && land > 0) return <FlyBook key={i} t={t} x={mix(x, 300, land)} y={mix(y, 500, land)} w={mix(150, 170, land)} seed={i} mood="smug" />;
          return <FlyBook key={i} t={t} x={x} y={y} w={130 + rnd(i * 7) * 70} seed={i} a={Math.cos(ang) * 14} mood={i % 4 === 0 ? 'cross' : null} />;
        })}
      </Place>
      <Sunny id="s10" x={0.05} />
      <Pop t={t} a={eras - 0.05} b={swarm} x={760} y={170} s={90} c={SAFF}>
        Erasmus
      </Pop>
      <Pop t={t} a={eras + 0.3} b={swarm} x={760} y={280} s={50}>
        a scholar
      </Pop>
      <Pop t={t} a={swarm} b={too - 0.2} x={960} y={150} s={90} c="#ffd0b0">
        swarms of books!
      </Pop>
      <Pop t={t} a={wd(10, 'stupid')} b={too - 0.2} x={960} y={260} s={54}>
        stupid and dangerous
      </Pop>
      <Pop t={t} a={man} x={960} y={160} s={70} c={SAFF}>
        said a man who wrote books
      </Pop>
    </g>
  );
};

/* 11  Then it stopped being funny ... In the end, he was executed.  (the one quiet, honest scene: no gag) */
const S11: React.FC<T> = ({t}) => {
  const funny = wd(11, 'funny'),
    miller = wd(11, 'miller'),
    name = wd(11, 'Menocchio'),
    read = wd(11, 'read'),
    ideas = wd(11, 'ideas'),
    church = wd(11, 'Church'),
    arrested = wd(11, 'arrested'),
    twice = wd(11, 'twice'),
    end = wd(11, 'end'),
    exe = wd(11, 'executed');
  const s2 = read - 0.2,
    s3 = church - 0.3;
  const v =
    t < s2
      ? fly(t, [[L(11) - 0.6, 960, 560, 1.04], [miller, 960, 470, 1.18], [s2, 960, 460, 1.22]], 0.5)
      : t < s3
        ? fly(t, [[s2, 960, 600, 1.5], [s3, 960, 590, 1.6]], 0.5)
        : fly(t, [[s3, 960, 640, 1.28], [exe, 960, 620, 1.34], [LE(11) + 0.7, 960, 615, 1.36]], 0.5);
  const narrow = pr(t, exe - 0.2, exe + 1.2, eio);
  const shut = pr(t, exe, exe + 0.8, eio);
  const turn = t > s2 && t < s3 ? ((t - s2) * 0.35) % 1 : 0;
  const shadow = (a: number, k: number) => {
    const q = pr(t, a, a + 2.6, lin);
    if (q <= 0 || q >= 1) return null;
    const x = mix(2100, -400, q);
    return (
      <g key={k} opacity={0.32 * Math.sin(q * Math.PI)} transform={`translate(${x} 1060) skewX(-50) scale(1 0.55)`}>
        <path d="M-60 0Q-70 -300 -40 -420Q-80 -460 -50 -520Q0 -580 50 -520Q80 -460 40 -420Q70 -300 60 0Z" fill="#3a4a6a" />
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Place id="hall" v={v} d={1}>
        {/* a mill wheel, far off through the middle window */}
        <clipPath id="win11">
          <rect x={890} y={230} width={140} height={250} />
        </clipPath>
        <g clipPath="url(#win11)" opacity={pr(t, miller - 0.3, miller + 0.6)}>
          <rect x={880} y={380} width={160} height={110} fill="#8fb8a0" opacity=".5" />
          <MillWheel x={960} y={420} r={70} a={(t - miller) * 18} o={0.55} />
        </g>
        <Shafts t={t} x={760} y={140} w={mix(150, 50, narrow)} a={12} n={3} c="#f4f8ff" o={0.24} />
        {/* the small book on the long table */}
        <Glow x={960} y={600} r={260} c="#fff6d0" o={0.45 * pr(t, s2, s2 + 0.8) * (1 - narrow)} />
        <Book t={t} x={960} y={690} w={210} open={1 - shut} cover="#7a6a5a" turn={turn} seed={13} />
        {t > s2 && t < s3 &&
          [...Array(12)].map((_, i) => {
            const q = ((t - s2) * 0.25 + i / 12) % 1;
            return <circle key={i} cx={960 + Math.sin(q * 6 + i) * 80 * q} cy={600 - q * 300} r={5 + 6 * (1 - q)} fill="#fff6d0" stroke="#e8c870" strokeWidth={1.5} opacity={Math.sin(q * Math.PI) * pr(t, ideas - 0.5, ideas + 0.5)} />;
          })}
        {shadow(arrested - 0.8, 0)}
        {shadow(twice - 0.6, 1)}
      </Place>
      <Sunny id="s11" x={0.5} y={0.1} o={mix(0.12, 0.04, narrow)} c="#eef4ff" />
      <Pop t={t} a={miller + 0.1} b={s2} x={960} y={880} s={72} c="#eef4ff">
        Menocchio, a miller
      </Pop>
      <Pop t={t} a={ideas} b={s3} x={960} y={150} s={60} c="#fff4dc">
        his own ideas
      </Pop>
      <Pop t={t} a={twice} b={exe - 0.2} x={960} y={150} s={64} c="#eef4ff">
        arrested twice
      </Pop>
    </g>
  );
};

/* 12  From fifteen fifty-eight, the Church kept an Index of Prohibited Books ... carried a press to Goa, in India. */
const GOA = mapXY(73.83, 15.49);
const S12: React.FC<T> = ({t}) => {
  const yr = wd(12, 'fiftyeight'),
    index = wd(12, 'Index'),
    printers = wd(12, 'Printers'),
    watched = wd(12, 'watched'),
    but = wd(12, 'But'),
    swarm = wd(12, 'swarm'),
    its = wd(12, 'Its'),
    carried = wd(12, 'carried'),
    goa = wd(12, 'Goa');
  const s2 = printers - 0.2,
    s3 = but - 0.15,
    s4 = its - 0.15,
    s5 = carried - 0.1;
  if (t < s2 || (t > s3 && t < s4)) {
    // the list unrolls down the steps; then the swarm pours past it
    const v = t < s2 ? fly(t, [[L(12) - 0.6, 960, 760, 1.35], [index, 960, 740, 1.4], [s2, 960, 720, 1.3]], 0.6) : fly(t, [[s3, 960, 620, 1.1], [s4, 900, 560, 1.06]], 0.6);
    const roll = pr(t, wd(12, 'kept') - 0.2, index + 1.0, eo);
    const L1 = 700 * roll;
    return (
      <g>
        <Paint />
        <Place id="hall" v={v} d={1}>
          <Shafts t={t} x={760} y={140} w={150} a={12} n={3} c="#f4f8ff" o={0.22} />
          {(
            <g transform="translate(960 690)">
              <path d={`M-150 0H150V${L1}H-150Z`} fill="url(#pParch)" stroke={INKY} strokeWidth={5} />
              {[...Array(Math.floor(L1 / 60))].map((_, i) => (
                <g key={i} transform={`translate(0 ${40 + i * 60})`}>
                  <rect x={-120} y={-18} width={44} height={34} rx={4} fill={COVERS[i % COVERS.length]} stroke={INKY} strokeWidth={3} />
                  <rect x={-60} y={-6} width={170} height={10} rx={4} fill="#5a4636" opacity=".6" />
                  <path d="M-130 0H120" stroke={VERM} strokeWidth={7} strokeLinecap="round" />
                </g>
              ))}
              <rect x={-170} y={L1 - 14} width={340} height={40} rx={20} fill="url(#pWoodV)" stroke={INKY} strokeWidth={5} />
              <rect x={-170} y={-24} width={340} height={40} rx={20} fill="url(#pWoodV)" stroke={INKY} strokeWidth={5} />
            </g>
          )}
          {t > s3 &&
            [...Array(26)].map((_, i) => {
              const q = pr(t, s3 + rnd(i) * 0.6, s3 + 1.4 + rnd(i) * 0.6, lin);
              if (q <= 0 || q >= 1) return null;
              const x = mix(-200, 960 + (rnd(i * 3) - 0.5) * 200, cl(q * 1.4)),
                y = mix(900 + rnd(i * 5) * 150, 300, q) + Math.sin(q * 8 + i) * 40;
              return <FlyBook key={i} t={t} x={x + (q > 0.7 ? (q - 0.7) * 200 : 0)} y={y} w={80 + rnd(i * 2) * 40} seed={i + 40} a={-20} />;
            })}
        </Place>
        <Sunny id="s12" x={0.5} y={0.1} o={0.3} c="#f6f8ff" />
        <Pop t={t} a={yr} b={s2} x={420} y={200} s={120} c={SAFF}>
          1558
        </Pop>
        <Pop t={t} a={index} b={s2} x={1350} y={150} s={66} c="#ffe8c0">
          Index of
        </Pop>
        <Pop t={t} a={index + 0.4} b={s2} x={1350} y={250} s={66} c="#ffe8c0">
          Prohibited Books
        </Pop>
        <Pop t={t} a={swarm - 0.1} b={s4} x={960} y={160} s={86} c={SAFF}>
          catch a swarm?
        </Pop>
      </g>
    );
  }
  if (t < s3) {
    // the bookstall in the square, and the shutters above it open on watching eyes
    const v = fly(t, [[s2, 1100, 580, 1.28], [watched, 1180, 500, 1.36], [s3, 1190, 500, 1.4]]);
    const open = cl(pr(t, watched - 0.3, watched + 0.2, back));
    return (
      <g>
        <Paint />
        <Place id="piazza" v={v} d={1}>
          <g transform="translate(960 800)" strokeLinejoin="round">
            <rect x={-260} y={-10} width={520} height={130} fill="url(#pWood)" stroke={INKY} strokeWidth={5} />
            {[...Array(9)].map((_, i) => (
              <rect key={i} x={-240 + i * 54} y={-56} width={40} height={50} rx={3} fill={COVERS[i % COVERS.length]} stroke={INKY} strokeWidth={3} />
            ))}
            <path d="M-300 -200H300L270 -150H-270Z" fill="url(#pVerm)" stroke={INKY} strokeWidth={5} />
            {[...Array(6)].map((_, i) => (
              <path key={i} d={`M${-270 + i * 108} -150q27 30 54 0`} fill={i % 2 ? IVORY : '#d9472b'} stroke={INKY} strokeWidth={4} />
            ))}
            <path d="M-260 -150V-10M260 -150V-10" stroke={INKY} strokeWidth={10} />
          </g>
          {[[1215, 230], [1402, 230], [1215, 440], [1402, 440]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(0.62 0.9)`}>
              <rect x={-50} y={-40} width={100} height={80} fill="#2a1a2a" stroke={INKY} strokeWidth={4} />
              {[-1, 1].map((d) => (
                <ellipse key={d} cx={d * 20} cy={0} rx={16} ry={18 * open} fill="#fff" stroke={INKY} strokeWidth={3} />
              ))}
              {[-1, 1].map((d) => (
                <circle key={d} cx={d * 20 + sn(t, 1.6, i * 0.2) * 7} cy={2} r={8 * open} fill={INKY} />
              ))}
              <rect x={-50} y={-42} width={50 * (1 - open) + 2} height={84} fill="#3f7a4a" stroke={INKY} strokeWidth={4} />
              <rect x={50 - 50 * (1 - open) - 2} y={-42} width={50 * (1 - open) + 2} height={84} fill="#3f7a4a" stroke={INKY} strokeWidth={4} />
              <rect x={-50 - 34 * open} y={-42} width={34 * open} height={84} fill="#4f8a5a" stroke={INKY} strokeWidth={3} />
              <rect x={50} y={-42} width={34 * open} height={84} fill="#4f8a5a" stroke={INKY} strokeWidth={3} />
            </g>
          ))}
        </Place>
        <Sunny id="s12b" x={0.5} y={0} o={0.15} />
        <Pop t={t} a={printers} x={1080} y={170} s={70} c={SAFF}>
          printers and booksellers
        </Pop>
        <Pop t={t} a={watched} x={1080} y={280} s={84} c="#ffd0b0">
          watched
        </Pop>
      </g>
    );
  }
  // the harbour: a small press goes aboard; on the chart it sails to Goa
  const v = fly(t, [[s4, 600, 560, 1.3], [s5, 640, 560, 1.32], [s5 + 0.6, 960, 540, 1.04], [LE(12) + 0.7, 960, 540, 1.08]]);
  const lower = pr(t, s4 + 0.2, s5, eio);
  const chart = pr(t, s5, s5 + 0.5, back);
  const sail = pr(t, s5 + 0.3, goa + 0.2, eio);
  const route: [number, number][] = [mapXY(40, -8), mapXY(50, 0), mapXY(58, 10), mapXY(66, 14), GOA];
  const along = (q: number): [number, number] => {
    const k = q * (route.length - 1),
      i = Math.min(route.length - 2, Math.floor(k)),
      f = k - i;
    return [mix(route[i][0], route[i + 1][0], f), mix(route[i][1], route[i + 1][1], f)];
  };
  const [shx, shy] = along(sail);
  return (
    <g>
      <Paint />
      <Place id="harbour" v={v} d={1}>
        <g transform={`translate(520 ${mix(250, 560, lower)})`}>
          <path d="M0 -40V-700" stroke="#5a3a20" strokeWidth={4} />
          <Press x={0} y={60} s={0.22} />
        </g>
      </Place>
      {chart > 0 && (
        <g transform={`translate(960 610) scale(${chart * 0.85})`}>
          <rect x={-560} y={-400} width={1120} height={800} rx={20} fill="url(#pWood)" stroke={INKY} strokeWidth={6} />
          <rect x={-536} y={-376} width={1072} height={752} rx={10} fill="#bfe2f2" stroke={INKY} strokeWidth={4} />
          <clipPath id="chart12">
            <rect x={-536} y={-376} width={1072} height={752} rx={10} />
          </clipPath>
          <g clipPath="url(#chart12)">
            <g transform="translate(-76 -576)">
              <path d={ASIA} fill="url(#pParch)" stroke="#7a5a30" strokeWidth={2} />
              <path d={INDIA} fill="#f2d49a" stroke="#7a5a30" strokeWidth={1.6} />
              <path d={'M' + route.map((p) => p.join(' ')).join('L')} fill="none" stroke={VERM} strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-t * 20} opacity={0.9} />
              <g transform={`translate(${shx} ${shy}) scale(1.4)`}>
                <path d="M-30 0H30L22 14H-22Z" fill="#8a5a30" stroke={INKY} strokeWidth={3} />
                <path d="M0 0V-46L26 -6Z" fill={IVORY} stroke={INKY} strokeWidth={3} />
                <rect x={-24} y={-14} width={14} height={14} fill="url(#pWood)" stroke={INKY} strokeWidth={2} />
              </g>
              {t > goa - 0.1 && (
                <g transform={`translate(${GOA[0]} ${GOA[1]}) scale(${popIn(t, goa - 0.1)})`}>
                  <Glow x={0} y={0} r={50} c="#ffb040" />
                  <circle r={12} fill={VERM} stroke={INKY} strokeWidth={4} />
                </g>
              )}
            </g>
          </g>
        </g>
      )}
      <Pop t={t} a={wd(12, 'missionaries') - 0.1} b={s5 + 0.3} x={1100} y={180} s={70} c={SAFF}>
        a press goes aboard
      </Pop>
      <Pop t={t} a={goa} x={860} y={150} s={84} c={SAFF}>
        Goa, India
      </Pop>
      <Pop t={t} a={goa + 0.3} x={1300} y={150} s={64}>
        1556
      </Pop>
    </g>
  );
};

/* 13  By the end of the seventeen hundreds ... print helped make the French Revolution possible. */
const S13: React.FC<T> = ({t}) => {
  const hund = wd(13, 'hundreds'),
    six = wd(13, 'six'),
    eight = wd(13, 'eight'),
    ten = wd(13, 'ten'),
    mercier = wd(13, 'Mercier'),
    engine = wd(13, 'engine'),
    many = wd(13, 'Many'),
    french = wd(13, 'French');
  const s2 = wd(13, 'writer') - 0.35,
    s3 = many - 0.2;
  const v = t < s2 ? fly(t, [[L(13) - 0.6, 1300, 500, 1.15], [six, 1150, 620, 1.2], [s2, 1100, 640, 1.22]]) : t < s3 ? knock(fly(t, [[s2, 1200, 650, 1.35], [engine, 1200, 600, 1.15], [s3, 1200, 560, 1.06]]), t, engine, 14) : fly(t, [[s3, 500, 520, 1.25], [french, 420, 480, 1.35], [LE(13) + 0.7, 440, 480, 1.38]]);
  const grow = pr(t, engine - 0.2, engine + 0.8, back);
  const rib = pr(t, wd(13, 'historians'), french + 0.6, eo);
  return (
    <g>
      <Paint />
      <Place id="library" v={v} d={1}>
        <Shafts t={t} x={40} y={150} w={240} a={20} n={2} o={0.24} />
        {/* two rows of ten: six, then eight, light up with a book */}
        {t < s2 &&
          [0, 1].map((r) =>
            [...Array(10)].map((_, i) => {
              const lit = (r === 0 ? 6 : 8) > i,
                a = (r === 0 ? six : eight) + i * 0.06,
                on = lit ? pr(t, a, a + 0.2) : 0;
              const x = 700 + i * 120 + r * 30,
                y = 850 + r * 150;
              return (
                <g key={r * 10 + i}>
                  {on > 0 && <Glow x={x} y={y - 110} r={130} c="#fff0a0" o={on} />}
                  <Folk t={t} x={x} y={y} s={0.5} seed={r * 10 + i + 50} book={on} hop={on * Math.abs(sn(t, 0.7, i * 0.13)) * 10} o={t < six ? 1 : lit && t > a ? 1 : mix(1, 0.5, pr(t, six, six + 0.6))} />
                </g>
              );
            }),
          )}
        {t > six && t < s2 && <Counter x={520} y={760} s={0.6 * popIn(t, six + 0.4)} text="6 of 10" />}
        {t > eight && t < s2 && <Counter x={540} y={910} s={0.6 * popIn(t, eight + 0.5)} text="8 of 10" />}
        {/* the press grows into a great golden engine */}
        {t > s2 && t < s3 && (
          <g>
            {[[-300, -360, 140, 1], [300, -400, 170, -1], [-360, -40, 110, -1], [360, -60, 120, 1], [0, -620, 120, 1]].map(([dx, dy, r, d], i) => (
              <g key={i} opacity={grow > 0 ? 1 : 0}>
                <Cog x={1200 + dx * grow} y={1000 + dy * grow} r={r * grow} a={d * (t - engine) * 80} n={10} />
              </g>
            ))}
            <Press x={1200} y={1040} s={0.75 + 0.35 * grow} down={Math.max(0, Math.sin(t * 6)) ** 2} spin={t * 0.9} sheet={1} gold={grow} />
            {grow > 0.5 && <Sparks t={t} n={12} x={900} y={300} w={600} h={600} r={26} />}
          </g>
        )}
        {/* a tricolour ribbon unfurls out of the open book on the reading desk, with printed sheets flying round it */}
        {t > s3 && rib > 0 && (() => {
          const BX = 228,
            BY = 712,
            N = 28,
            band = (k: number) => {
              const top: [number, number][] = [],
                bot: [number, number][] = [];
              for (let i = 0; i <= N; i++) {
                const u = (i / N) * rib,
                  w = 30 * mix(0.35, 1, cl(u * 3)),
                  x = mix(BX, 1060, u),
                  y = mix(BY - 20, 330, Math.sin((u * Math.PI) / 2)) + Math.sin(u * 7 - t * 3) * 44 * cl(u * 2);
                top.push([x, y + (k - 1.5) * w]);
                bot.push([x, y + (k - 0.5) * w]);
              }
              return 'M' + top.map((p) => p.join(' ')).join('L') + 'L' + bot.reverse().map((p) => p.join(' ')).join('L') + 'Z';
            };
          const u = rib,
            hx = mix(BX, 1060, u),
            hy = mix(BY - 20, 330, Math.sin((u * Math.PI) / 2)) + Math.sin(u * 7 - t * 3) * 44 * cl(u * 2);
          return (
            <g strokeLinejoin="round">
              <Glow x={BX} y={BY - 40} r={160} c="#fff4c0" o={0.7} />
              {[ROYAL, '#ffffff', VERM].map((c, k) => (
                <path key={k} d={band(k)} fill={c} stroke={INKY} strokeWidth={4} />
              ))}
              {/* a cockade leads the ribbon */}
              <g transform={`translate(${hx} ${hy}) rotate(${t * 40})`}>
                <circle r={62} fill={VERM} stroke={INKY} strokeWidth={5} />
                <circle r={44} fill="#ffffff" stroke={INKY} strokeWidth={4} />
                <circle r={26} fill={ROYAL} stroke={INKY} strokeWidth={4} />
              </g>
              {[...Array(9)].map((_, i) => {
                const q = cl((t - french + 0.6 - i * 0.18) * 0.7);
                if (q <= 0 || q >= 1) return null;
                return <Sheet key={i} x={BX + Math.sin(i * 2.1 + q * 4) * 160 * q + q * (200 + i * 60)} y={BY - 60 - q * (500 + rnd(i) * 200)} w={70} a={q * 300 + i * 40} seed={i} lines={5} />;
              })}
            </g>
          );
        })()}
      </Place>
      <Sunny id="s13" x={0.05} />
      <Pop t={t} a={hund - 0.1} b={six - 0.1} x={1100} y={170} s={90} c={SAFF}>
        by 1800
      </Pop>
      <Pop t={t} a={six} b={s2} x={1100} y={170} s={88} c={SAFF}>
        6 to 8 in 10
      </Pop>
      <Pop t={t} a={ten + 0.3} b={s2} x={1100} y={280} s={60}>
        could read
      </Pop>
      <Pop t={t} a={mercier - 0.05} b={s3} x={760} y={170} s={70}>
        Mercier
      </Pop>
      <Pop t={t} a={engine} b={s3} x={760} y={280} s={80} c={SAFF}>
        engine of progress
      </Pop>
      <Pop t={t} a={french} x={1150} y={850} s={88} c="#ffe8c0">
        French Revolution
      </Pop>
    </g>
  );
};

/* 14  Sunday evening. The inn is full, and silent ... He is on page three. */
const S14: React.FC<T> = ({t}) => {
  const silent = wd(14, 'silent'),
    nobody = wd(14, 'nobody'),
    thinks = wd(14, 'thinks'),
    fright = wd(14, 'frightened'),
    powerful = wd(14, 'powerful'),
    ans = wd(14, 'Anselmo'),
    page = wd(14, 'page');
  const s2 = ans - 0.2;
  const COLORS = ['#ffd0e8', '#bfe0ff', '#d8f5b0', '#ffe0a0', '#e0d0ff', '#b0f0e8', '#ffc0b0'];
  if (t < s2) {
    const v = fly(t, [[L(14) - 0.6, 960, 620, 1.12], [silent, 960, 600, 1.16], [nobody, 980, 580, 1.12], [fright, 820, 600, 1.2], [s2, 760, 590, 1.26]], 0.6);
    const step = pr(t, powerful - 0.1, powerful + 0.6, eio);
    return (
      <g>
        <Paint />
        <Inn t={t} v={v} d={1} flick={0}>
          <Crowned x={560 + step * 60} y={660} s={0.9 * (1 - step * 0.25)} o={pr(t, fright - 0.4, fright) * (1 - step * 0.6) * 0.8} />
        </Inn>
        <Sunny id="s14" x={0.1} />
        <Layer v={v} d={1.25}>
          <Audience
            t={t}
            rows={[
              {y: 1010, s: 0.5, n: 9, x0: 300, x1: 1640},
              {y: 1080, s: 0.62, n: 8, x0: 330, x1: 1620},
              {y: 1170, s: 0.86, n: 6, x0: 230, x1: 1700},
            ]}
            f={() => ({book: 1, bob: 0.15, sway: 0})}
            seed={0}
          />
          {[...Array(12)].map((_, i) => {
            const a = nobody - 0.3 + i * 0.22,
              rise = pr(t, a, a + 0.6, eo),
              pop = pr(t, a + 1.3 + rnd(i) * 0.4, a + 1.6 + rnd(i) * 0.4);
            return <Thought key={i} t={t} x={320 + rnd(i * 3) * 1240} y={880 + rnd(i * 5) * 120} r={60 + rnd(i) * 30} c={COLORS[i % COLORS.length]} rise={rise} pop={pop} />;
          })}
        </Layer>
        <Pop t={t} a={silent} b={nobody - 0.2} x={960} y={200} s={110} c="#e0f0ff">
          silent
        </Pop>
        <Pop t={t} a={thinks - 0.2} b={fright - 0.2} x={960} y={160} s={66}>
          what is everyone thinking?
        </Pop>
        <Pop t={t} a={powerful} x={1200} y={200} s={80} c="#e0d0ff">
          the powerful
        </Pop>
      </g>
    );
  }
  // Anselmo IX, on his bench, reading to himself
  const v = fly(t, [[s2, 1100, 640, 1.2], [page, 1180, 640, 1.45], [LE(14) + 6, 1200, 620, 1.55]], 0.6);
  const AX = 1160,
    AY = 1030,
    AH = 700,
    [lx, ly] = at('anselmo_quiet', AX, AY, AH, ...HOLD.quietLap);
  const turn = pr(t, page - 0.1, page + 0.7, eio) + pr(t, LE(14) + 1.4, LE(14) + 2.1, eio);
  return (
    <g>
      <Paint />
      <Inn t={t} v={v} d={1} flick={0.15}>
        <ellipse cx={AX} cy={AY + 2} rx={200} ry={20} fill="#2a0f04" opacity={0.3} />
        <Kid t={t} id="anselmo_quiet" x={AX} y={AY} gh={AH} mood="calm" lx={0.6} ly={1} shut={0.55} a={sn(t, 4) * 0.6} />
        <Book t={t} x={lx} y={ly + 4} w={190} open={1} fy={0.55} a={6} seed={3} turn={turn % 1} />
        <NameCard x={AX - 330} y={AY - 110} s={0.8} text="IX" />
        <Glow x={lx} y={ly - 40} r={180} c="#fff4c0" o={0.5 + 0.1 * sn(t, 2)} />
      </Inn>
      <Sunny id="s14b" x={0.1} />
      <Pop t={t} a={page} b={LE(14) + 2.9} x={1460} y={330} s={76} c={SAFF}>
        page three
      </Pop>
      <Recap
        t={t}
        a={LE(14) + 3.0}
        rows={['Manuscripts were copied by hand and cost a lot.', 'The printing press made books cheap and many.', 'Hearing public and reading public mixed.', 'Cheap print spread new ideas: the Reformation.', 'The powerful feared print: banned-book lists.']}
      />
    </g>
  );
};

/* placeholders until each scene is built */
const Todo = (i: number): React.FC<T> =>
  function Todo({t}) {
    const v = fly(t, [[L(i), 900, 540, 1.1], [LE(i), 1000, 540, 1.2]]);
    return (
      <g>
        <Paint />
        <Inn t={t} v={v} />
        <Pop t={t} a={L(i)} x={960} y={540}>
          {`scene ${i}`}
        </Pop>
      </g>
    );
  };

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fff1b0', 905, 640]},
  {C: S2, from: ['#ffd23a', 480, 560]},
  {C: S3, k: 'cut'},
  {C: S4, k: 'dis'},
  {C: S5, from: ['#ffd23a', 960, 600]},
  {C: S6, from: ['#fff4dc', 1250, 640]},
  {C: S7, k: 'dis'},
  {C: S8, k: 'cut'},
  {C: S9, from: ['#fff4dc', 965, 700]},
  {C: S10, k: 'dis'},
  {C: S11, k: 'dis'},
  {C: S12, k: 'cut'},
  {C: S13, from: ['#ffd23a', 960, 700]},
  {C: S14, k: 'dis'},
];
