// "Why Does the Sea Come Back Twice a Day?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, Face, GOLD, Glow, L, LE, Layer, Motes, Place, Point, Poof, Pop, Recap, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Arch, Bunting, CORAL, Cake, Carpet, Chair, Clock, Earth, Flood, INK, Moon, Naaz, NotToScale, Notes, Paint, Rows, SeaFace, Space, Sparkle, Sun, Tablet, TimeCard, at, lin, popIn, shore, tideAt, wrap} from './cast';

type T = {t: number};

/* the wedding on the beach: where everything stands, in painting pixels */
const CARPET = {x0: 720, y0: 1110, x1: 565, y1: 655, w0: 240, w1: 64};
const AX = (y: number) => mix(CARPET.x1, CARPET.x0, (y - CARPET.y1) / (CARPET.y0 - CARPET.y1)); // the aisle
/** a welcome board on an easel */
const Easel: React.FC<{t: number; x: number; y: number; s: number; p: number; text: string; sub: string; tilt?: number}> = ({t, x, y, s, p, text, sub, tilt = 0}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${tilt + sn(t, 3.1) * 0.6}) scale(${s} ${s * p})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <ellipse cx={10} cy={4} rx={120} ry={12} fill="#5a6a8a" opacity={0.25} stroke="none" />
      <path d="M-80 0L-40 -330M80 0L40 -330M0 -330V0" stroke="#b9875a" strokeWidth={12} />
      <rect x={-120} y={-390} width={240} height={200} rx={16} fill="#fffaf0" />
      <rect x={-104} y={-374} width={208} height={168} rx={10} fill="none" stroke={CORAL} strokeWidth={4} />
      <Txt x={0} y={-322} s={30} c={CORAL}>
        {sub}
      </Txt>
      <Txt x={0} y={-238} s={72} c={INK}>
        {text}
      </Txt>
      {[-110, -80, 90, 112].map((q, i) => (
        <circle key={q} cx={q} cy={-390 + (i % 2) * 22} r={18} fill={['#ff7a8a', '#ffd23a', '#ffffff', '#ff9a5a'][i]} strokeWidth={3} />
      ))}
    </g>
  );
/** a floating hat, a shoe or a flower */
const Flotsam: React.FC<{t: number; x: number; y: number; k: number; s?: number}> = ({t, x, y, k, s = 1}) => (
  <g transform={`translate(${x} ${y + sn(t, 1.7, k * 0.3) * 6}) rotate(${sn(t, 2.3, k * 0.2) * 10}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    {k % 3 === 0 && (
      <g>
        <ellipse rx={46} ry={12} fill="#f7e2b0" />
        <path d="M-26 -2Q-24 -34 0 -34Q24 -34 26 -2Z" fill="#f7e2b0" />
        <path d="M-25 -10H25" stroke={CORAL} strokeWidth={7} />
      </g>
    )}
    {k % 3 === 1 && <path d="M-30 0Q-32 -16 -14 -18L16 -20Q34 -18 32 0Z" fill={['#ff6f5e', '#ffffff', '#ffd23a'][k % 3]} />}
    {k % 3 === 2 && (
      <g>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={0} cy={-12} rx={8} ry={14} fill="#ff8fa3" transform={`rotate(${a})`} strokeWidth={2} />
        ))}
        <circle r={7} fill="#ffd23a" strokeWidth={2} />
      </g>
    )}
  </g>
);

/** flower petals blowing across the front of the picture */
const Petals: React.FC<{t: number; n?: number}> = ({t, n = 14}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const W = 2300,
        X = wrap(rnd(i) * W + t * (70 + rnd(i * 2) * 60), W) - 180,
        y = 120 + rnd(i * 5) * 820 + sn(t, 2.2, rnd(i)) * 44;
      return <ellipse key={i} rx={13} ry={7} fill={i % 3 ? '#ffc0cf' : '#ffe08a'} stroke="#b0657a" strokeWidth={1.5} transform={`translate(${X} ${y}) rotate(${t * 140 * (rnd(i * 4) - 0.3) + i * 40})`} />;
    })}
  </g>
);

/* 0  The wedding was on the beach, at six o'clock ... And the sea was already on its way. */
const S0: React.FC<T> = ({t}) => {
  const four = wd(0, 'Four'),
    carpet = wd(0, 'carpet'),
    water = wd(0, 'water'),
    asked = wd(0, 'Had'),
    sea = wd(0, 'sea'),
    not = wd(0, 'not'),
    way = wd(0, 'sea', 2);
  const v = fly(t, [[0, 580, 560, 1.5], [wd(0, 'six'), 680, 620, 1.3], [four, 900, 660, 1.06], [carpet - 0.3, 930, 660, 1.04], [water + 0.4, 640, 640, 1.5], [asked + 0.2, 860, 660, 1.36], [sea + 0.3, 1100, 640, 1.42], [not + 0.4, 1080, 650, 1.44], [LE(0) + 0.4, 960, 700, 1.18]]);
  const show = (r: number, c: number) => {
    const a = four + 0.1 + (6 - r) * 0.17 + Math.abs(c - 6.5) * 0.05;
    return t < a ? 0 : pr(t, a, a + 0.32, back);
  };
  const adv = pr(t, way, LE(0) + 0.6, lin) * 40;
  const rise = pr(t, sea - 0.25, sea + 0.4, back),
    mood = t > way + 0.2 ? 'smug' : t > not - 0.3 ? 'bored' : 'peek';
  return (
    <g>
      <Paint />
      <Place id="beach" v={v} d={1}>
        <Sparkle t={t} y0={560} y1={760} x0={900} x1={1920} n={40} o={0.5} />
        {adv > 0 && <Flood t={t} front={(x) => shore(x) + adv * cl((x - 300) / 600)} top={600} />}
        <SeaFace t={t} x={1240} y={680 + (1 - rise) * 130} s={0.78} mood={mood} lx={t > not ? -0.9 : -0.5} ly={0.2} watch={pr(t, way - 0.1, way + 0.6, back)} o={cl(rise * 3)} />
        <Arch t={t} x={CARPET.x1 - 10} y={CARPET.y1 - 4} s={0.72} />
        <Bunting t={t} a={[440, 520]} b={[980, 500]} sag={40} n={14} />
        <Carpet {...CARPET} u={pr(t, carpet - 0.1, water + 0.1, eio)} />
        <Rows show={show} aisle={AX} far={735} near={1050} />
        <Easel t={t} x={250} y={1010} s={0.9} p={popIn(t, wd(0, 'six'), 0.45)} text="6 PM" sub="WEDDING" tilt={-3} />
        <Naaz t={t} id="command" x={1560} y={1100 + sn(t, 2.2) * 3} gh={660} mood={t > sea ? 'happy' : 'happy2'} lx={-0.6} a={sn(t, 3) * 1.2} />
        {t > asked && t < sea + 0.4 && (
          <g transform={`translate(1240 560) scale(${popIn(t, asked + 0.2)})`}>
            <Txt x={0} y={0} s={110} c={GOLD}>
              ?
            </Txt>
          </g>
        )}
      </Place>
      <Motes t={t} n={24} c="#fff6d0" o={0.5} r={3.4} />
      <Petals t={t} />
      <Pop t={t} a={wd(0, 'chairs') - 0.25} b={carpet - 0.1} x={960} y={150} s={96} c={GOLD}>
        400 chairs
      </Pop>
    </g>
  );
};

/* 1  By half past six, the front row was wet to the knees ... towards Oman. */
const S1: React.FC<T> = ({t}) => {
  const six = wd(1, 'six'),
    knees = wd(1, 'knees'),
    seven = wd(1, 'seven'),
    band = wd(1, 'band'),
    cake = wd(1, 'cake'),
    dig = wd(1, 'dignity'),
    oman = wd(1, 'Oman');
  const shot = t < seven - 0.15 ? 0 : t < cake - 0.45 ? 1 : 2;
  const v =
    shot === 0
      ? fly(t, [[L(1) - 0.4, 820, 820, 1.32], [knees, 980, 840, 1.42], [seven, 1020, 850, 1.45]])
      : shot === 1
        ? knock(fly(t, [[seven - 0.15, 760, 900, 1.5], [band + 0.3, 800, 930, 1.56], [cake, 860, 900, 1.5]]), t, band, 8)
        : fly(t, [[cake - 0.45, 760, 760, 1.4], [dig, 920, 700, 1.3], [LE(1) + 0.5, 1220, 640, 1.32]]);
  const level = mix(330, 440, pr(t, L(1) - 0.4, knees, eio)) + mix(0, 160, pr(t, knees + 0.3, seven, eio)) - pr(t, cake - 0.6, cake - 0.3, eio) * 250;
  const front = (x: number) => shore(x) + level * cl((x - 100) / 500);
  const wx = mix(560, 1240, pr(t, L(1) - 0.2, seven, lin)),
    clockH = t < six ? 6.25 : t < seven ? mix(6.25, 6.5, pr(t, six - 0.2, six + 0.3)) : mix(6.5, 7, pr(t, seven - 0.2, seven + 0.4));
  const cx = mix(720, 1560, pr(t, cake - 0.2, oman + 0.6, eio)),
    cy = mix(880, 610, pr(t, cake - 0.2, oman + 0.6, eio)),
    cs = mix(0.9, 0.3, pr(t, cake - 0.2, oman + 0.6, eio));
  const deep = shot === 1;
  const wadeN = <Naaz t={t} id="wade" x={wx} y={1080 + Math.abs(sn(t, 0.8)) * -10} gh={640} mood={t > knees ? 'worry' : 'shock'} lx={0.5} a={sn(t, 0.8) * 3} />;
  return (
    <g>
      <Paint />
      <Place id="beach" v={v} d={1}>
        <Sparkle t={t} y0={560} y1={760} x0={900} x1={1920} n={40} o={0.5} />
        {/* what is under the water: chairs, the band */}
        <Rows show={() => 1} aisle={AX} far={735} near={1050} tilt={(r, c) => (deep ? sn(t, 2.4, r * 0.3 + c * 0.17) * 6 : rnd(r * 9 + c) * 4 - 2)} sink={(y) => (deep ? -10 + sn(t, 2, y * 0.01) * 6 : 0)} />
        {shot === 0 && wadeN}
        <Flood t={t} front={front} top={600} />
        {deep && (
          <g>
            <rect x={-200} y={600} width={2400} height={700} fill="url(#pDeep)" opacity={0.55} />
            {[...Array(9)].map((_, i) => (
              <path key={i} d={`M${-100 + i * 260 + sn(t, 3, i * 0.2) * 30} 640L${-40 + i * 260} 1200`} stroke="#ffffff" strokeWidth={60} opacity={0.08 + 0.05 * sn(t, 2.2, i * 0.3)} />
            ))}
            <path d={[...Array(14)].map((_, i) => `M${i * 160 + sn(t, 1.6, i * 0.3) * 30} ${760 + (i % 3) * 90}q40 -30 80 0t80 0`).join('')} stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.35} />
          </g>
        )}
        {deep && (
          <g>
            {/* the band, still playing */}
            <g transform={`translate(620 900) scale(1.4) rotate(${sn(t, 2.2) * 8})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
              <circle r={70} fill="none" stroke={INK} strokeWidth={44} />
              <circle r={70} fill="none" stroke="url(#pBrass)" strokeWidth={34} />
              <path d="M40 -60Q60 -140 90 -190" fill="none" stroke={INK} strokeWidth={44} />
              <path d="M40 -60Q60 -140 90 -190" fill="none" stroke="url(#pBrass)" strokeWidth={34} />
              <path d="M40 -200Q90 -300 170 -250Q140 -200 110 -170Z" fill="url(#pBrass)" />
              <ellipse cx={140} cy={-238} rx={44} ry={20} fill="#ffe7a0" transform="rotate(32 140 -238)" />
              <path d="M-70 -10Q-110 -40 -130 -90" fill="none" stroke={INK} strokeWidth={16} />
              <path d="M-70 -10Q-110 -40 -130 -90" fill="none" stroke="#f0d070" strokeWidth={9} />
              {[-24, 0, 24].map((q) => (
                <rect key={q} x={q - 8} y={-34} width={16} height={54} rx={6} fill="url(#pSteel)" strokeWidth={3} />
              ))}
              <path d="M-40 -60Q-10 -82 20 -70" fill="none" stroke="#fff" strokeWidth={6} opacity={0.7} />
            </g>
            <g transform={`translate(1020 990) scale(1.3) rotate(${sn(t, 1.9, 0.3) * -6})`} stroke={INK} strokeWidth={5}>
              <rect x={-90} y={-70} width={180} height={110} rx={50} fill={CORAL} />
              <path d="M-80 -50L80 30M-80 30L80 -50" stroke="#ffd36a" strokeWidth={6} />
              <ellipse cx={-90} cy={-15} rx={22} ry={56} fill="#fff4dc" />
              <ellipse cx={90} cy={-15} rx={22} ry={56} fill="#fff4dc" />
            </g>
            {[...Array(22)].map((_, i) => {
              const q = wrap(t * (0.5 + rnd(i) * 0.4) + rnd(i * 3), 1),
                bx = [800, 840, 1000, 960, 820][i % 5] + sn(t, 1, i * 0.2) * 16;
              return <circle key={i} cx={bx + rnd(i * 7) * 40} cy={940 - q * 380} r={5 + rnd(i * 5) * 10} fill="#e8fffb" stroke="#ffffff" strokeWidth={2} opacity={0.75 * (1 - q)} />;
            })}
            {[0, 1, 2].map((i) => {
              const fx = wrap(t * (60 + i * 25) + i * 500, 1500) + 200,
                fy = 860 + i * 60 + sn(t, 1.4, i * 0.3) * 14;
              return (
                <g key={i} transform={`translate(${fx} ${fy}) scale(${0.8 + i * 0.2})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
                  <path d="M-30 0Q0 -24 30 0Q0 24 -30 0Z" fill={['#ffb02e', '#ff7a8a', '#ffe066'][i]} />
                  <path d={`M-30 0L-50 ${-14 + sn(t, 0.3, i) * 4}V${14 + sn(t, 0.3, i) * 4}Z`} fill={['#ffb02e', '#ff7a8a', '#ffe066'][i]} />
                  <circle cx={16} cy={-4} r={4} fill={INK} stroke="none" />
                </g>
              );
            })}
            <Notes t={t} x={830} y={560} n={4} s={1.3} c="#bff7ff" />
          </g>
        )}
        {shot === 0 && (
          <g>
            <clipPath id="dry1">
              <path d={`M${wx - 400} 1008${[...Array(16)].map((_, i) => `q25 ${(-10 - 5 * sn(t, 0.9, i * 0.2)).toFixed(1)} 50 0`).join('')}V-300H${wx - 400}Z`} />
            </clipPath>
            <g clipPath="url(#dry1)">{wadeN}</g>
            <ellipse cx={wx} cy={1010} rx={130 + 20 * sn(t, 0.8)} ry={18} fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.8} />
          </g>
        )}
        {shot === 2 && (
          <g>
            {[...Array(7)].map((_, i) => (
              <Flotsam key={i} t={t} x={mix(480, 1500, rnd(i * 4.3)) + (t - cake) * 18 * rnd(i)} y={mix(760, 960, rnd(i * 8.1))} k={i} s={0.7 + rnd(i) * 0.4} />
            ))}
            <Chair x={1260 + (t - cake) * 20} y={850 + sn(t, 1.8) * 6} s={0.8} tilt={-40 + sn(t, 2) * 8} />
            <Cake t={t} x={cx} y={cy + sn(t, 1.6) * 6} s={cs} a={sn(t, 2.4) * 5} sail={pr(t, cake + 0.2, cake + 0.9, back)} salute={pr(t, dig - 0.2, dig + 0.2)} />
            <g transform={`translate(1640 ${600 + sn(t, 2) * 5})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" opacity={popIn(t, oman - 0.6)}>
              <path d="M-14 0V-120" stroke="#fff" strokeWidth={8} />
              <path d="M-14 0V-120" strokeWidth={2} />
              <path d="M-10 -150H90L120 -125L90 -100H-10Z" fill="#fffaf0" />
              <Txt x={50} y={-112} s={28} c={INK}>
                OMAN
              </Txt>
              <ellipse cx={-14} cy={4} rx={36} ry={12} fill={CORAL} />
            </g>
            <Naaz t={t} id="horror" x={420} y={1130} gh={720} mood="shock" lx={0.8} ly={-0.1} a={sn(t, 0.5) * 2} />
            {(() => {
              const q = pr(t, cake - 0.4, LE(1) + 0.5, lin),
                [hx, hy] = at('horror', 420, 1130, 720, 320, 40);
              return <Tablet t={t} x={hx + 130 + q * 160} y={hy - 60 - Math.sin(q * Math.PI) * 120 + q * q * 300} s={0.55} a={-30 + q * 540} />;
            })()}
          </g>
        )}
      </Place>
      {shot !== 1 && <Motes t={t} n={20} c="#fff6d0" o={0.45} r={3.4} />}
      <g transform={`translate(1700 190) scale(${popIn(t, L(1) - 0.2) * (shot === 2 ? 1 - pr(t, cake - 0.6, cake - 0.3) : 1)})`}>
        <Clock x={0} y={0} r={88} h={clockH} />
      </g>
      <Pop t={t} a={wd(1, 'underwater') - 0.1} b={cake - 0.5} x={960} y={160} s={92} c="#e8fffb">
        underwater
      </Pop>
    </g>
  );
};

/* 2  Naaz plans weddings ... And when is it coming back? */
const S2: React.FC<T> = ({t}) => {
  const tom = wd(2, 'tomorrow'),
    night = wd(2, 'tonight'),
    why = wd(2, 'Why'),
    up = wd(2, 'up'),
    when = wd(2, 'when');
  const v = fly(t, [[L(2) - 0.4, 700, 760, 1.4], [tom, 760, 760, 1.42], [night - 0.4, 820, 720, 1.24], [night + 1.2, 820, 720, 1.2], [why, 860, 720, 1.26], [when, 900, 640, 1.16], [LE(2) + 0.5, 1050, 480, 1.22]]);
  const dark = pr(t, night - 0.5, night + 0.9, eio);
  const ebb = (x: number) => shore(x) + 40 * cl((x - 300) / 600) * (0.5 + 0.5 * Math.sin((t - why) * 2.2));
  const NX = 520,
    NY = 1000,
    GH = 700;
  const [tx, ty] = [NX + 300, NY - 18];
  return (
    <g>
      <Paint />
      <Place id="beach" v={v} d={1}>
        <Sparkle t={t} y0={560} y1={760} x0={900} x1={1920} n={40} o={0.5} />
      </Place>
      <g opacity={dark}>
        <Place id="moonbeach" v={v} d={1} />
        <rect width={1920} height={1080} fill="#b4c4ff" opacity={0.22} style={{mixBlendMode: 'screen'}} />
      </g>
      <Place id="beach" v={v} d={1} op={0}>
        {t > why - 0.3 && <Flood t={t} front={ebb} top={700} x0={700} o={pr(t, why - 0.3, why + 0.3) * 0.8} night />}
        {/* what the flood left behind */}
        <Chair x={1160} y={880} s={0.7} tilt={78} />
        <Chair x={300} y={760} s={0.55} tilt={-12} />
        <Flotsam t={0} x={1020} y={960} k={1} s={0.9} />
        <Flotsam t={0} x={1380} y={1010} k={0} s={1} />
        {/* little flags where the water reached */}
        {[[1060, 820], [1250, 850], [1440, 880], [1640, 905]].map(([x, y], i) => {
          const p = popIn(t, night + 0.6 + i * 0.25);
          return p <= 0 ? null : (
            <g key={i} transform={`translate(${x} ${y}) scale(${p})`} stroke={INK} strokeWidth={3}>
              <ellipse cx={4} cy={2} rx={14} ry={4} fill="#3a4a7a" opacity={0.3} stroke="none" />
              <path d="M0 0V-80" strokeWidth={4} />
              <path d={`M0 -80L44 ${-68 + sn(t, 0.7, i * 0.2) * 4}L0 -56Z`} fill={CORAL} />
            </g>
          );
        })}
        {/* the sea, keeping an eye on her */}
        <SeaFace t={t} x={1300} y={690 + (1 - pr(t, tom + 0.4, tom + 0.9, back) + pr(t, night - 0.6, night - 0.2)) * 120} s={0.42} mood={t > wd(2, 'beach') ? 'smug' : 'peek'} lx={-0.9} ly={0.3} o={pr(t, tom + 0.3, tom + 0.6) * (1 - pr(t, night - 0.3, night))} />
        <Glow x={tx} y={ty - 40} r={260} c="#ffe08a" o={dark * 0.55} />
        <Tablet t={t} x={tx} y={ty} s={0.62} a={6} chart={dark} flat={1} />
        {/* a lantern */}
        <Glow x={NX - 260} y={NY - 70} r={200} c="#ffd27a" o={0.3 + dark * 0.6} />
        <g transform={`translate(${NX - 260} ${NY - 10})`} stroke={INK} strokeWidth={3}>
          <ellipse cx={0} cy={4} rx={40} ry={9} fill="#3a4a7a" opacity={0.3} stroke="none" />
          <rect x={-28} y={-100} width={56} height={100} rx={10} fill="#fff1c0" />
          <path d="M-34 -100H34L20 -124H-20Z" fill="url(#pBrass)" />
          <rect x={-30} y={-6} width={60} height={10} rx={4} fill="url(#pBrass)" />
          <ellipse cx={0} cy={-50} rx={12} ry={18 + sn(t, 0.3) * 2} fill="#ffb02e" stroke="none" />
        </g>
        <Naaz t={t} id="sit" x={NX} y={NY} gh={GH} mood={t > why ? 'worry' : t > night ? 'calm' : t > wd(2, 'beach') ? 'sly' : 'happy2'} lx={t > tom + 0.6 && t < night ? 1 : 0.6} ly={t > when ? -0.8 : t > why ? 0.2 : -0.2} a={sn(t, 3.4) * 0.8} />
        {[0, 1, 2].map((i) => {
          const a = why + i * 0.45;
          if (t < a) return null;
          const q = (t - a) * 0.6;
          return (
            <g key={i} transform={`translate(${NX + 140 + i * 110 + sn(t, 2, i * 0.3) * 10} ${NY - 560 - i * 40 - q * 20}) scale(${popIn(t, a) * (1 + i * 0.12)}) rotate(${sn(t, 2.5, i * 0.2) * 10})`}>
              <Txt x={0} y={0} s={100} c={i === 1 ? GOLD : '#ffffff'}>
                ?
              </Txt>
            </g>
          );
        })}
      </Place>
      <Motes t={t} n={24} c={dark > 0.5 ? '#d6e2ff' : '#fff6d0'} o={0.5} r={3.2} />
      {t > tom - 0.3 && t < night && (
        <g transform={`translate(${1340} ${330}) rotate(${-4 + sn(t, 3) * 1.5}) scale(${popIn(t, tom - 0.3, 0.45) * (1 - pr(t, night - 0.3, night))})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <rect x={-250} y={-150} width={500} height={300} rx={20} fill="#3a5a7a" opacity={0.25} transform="translate(12 14)" stroke="none" />
          <rect x={-250} y={-150} width={500} height={300} rx={20} fill="#fffaf0" />
          <rect x={-226} y={-126} width={452} height={252} rx={12} fill="none" stroke={CORAL} strokeWidth={4} />
          <circle cx={-26} cy={-62} r={34} fill="none" stroke="url(#pBrass)" strokeWidth={10} />
          <circle cx={26} cy={-62} r={34} fill="none" stroke="url(#pBrass)" strokeWidth={10} />
          <Txt x={0} y={30} s={34} c={CORAL}>
            NEXT WEDDING
          </Txt>
          <Txt x={0} y={98} s={64} c={INK}>
            TOMORROW
          </Txt>
        </g>
      )}
    </g>
  );
};

/* 3  The first suspect is up there ... The sea there swells up towards it, in a bulge. */
const MOONP = [1320, 237, 117] as const; // the painted Moon on moonbeach
const S3: React.FC<T> = ({t}) => {
  const sus = wd(3, 'suspect'),
    inn = wd(3, 'innocent'),
    moon = wd(3, 'Moon'),
    grav = wd(3, 'gravity'),
    whole = wd(3, 'whole'),
    hard = wd(3, 'hardest'),
    near = wd(3, 'nearest'),
    swell = wd(3, 'swells'),
    bulge = wd(3, 'bulge');
  const cut = grav - 0.5;
  if (t < cut) {
    const v = fly(t, [[L(3) - 0.4, 1050, 480, 1.22], [sus, 1000, 560, 1.12], [wd(3, 'up'), 1100, 420, 1.22], [inn, 1260, 300, 1.5], [moon + 0.3, 1300, 270, 1.56], [cut, 1310, 250, 1.6]]);
    const look = t > inn ? kf(t, [[inn, -0.9], [inn + 0.6, -0.9], [inn + 0.9, 0.9], [inn + 1.5, 0.9], [inn + 1.8, -0.9]]) : 0;
    return (
      <g>
        <Paint />
        <Place id="moonbeach" v={v} d={1}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#b4c4ff" opacity={0.22} style={{mixBlendMode: 'screen'}} />
          <Glow x={MOONP[0]} y={MOONP[1]} r={360} c="#eef4ff" o={0.35 + 0.1 * sn(t, 2)} />
          {t > inn - 0.2 && (
            <g transform={`translate(${MOONP[0]} ${MOONP[1] + 10})`} opacity={pr(t, inn - 0.2, inn + 0.15)}>
              <Face t={t} r={MOONP[2] * 1.05} mood={t > moon + 0.2 ? 'shock' : 'sly'} lx={look} skin="#e8eadc" ink="#2c3866" seed={2} gap={0.3} />
            </g>
          )}
          {t > inn && t < moon + 0.2 && <Notes t={t} x={MOONP[0] + 60} y={MOONP[1] + 30} n={3} s={1} c="#ffffff" />}
          {/* the detective's photo frame */}
          {t > moon - 0.1 && (
            <g transform={`translate(${MOONP[0]} ${MOONP[1] + 20}) rotate(${-5 + sn(t, 3) * 1}) scale(${popIn(t, moon - 0.1, 0.4)})`} stroke={INK} strokeWidth={5}>
              <path d="M-170 -170H170V210H-170Z M-150 -150V150H150V-150Z" fill="#fffaf0" fillRule="evenodd" />
              <Txt x={0} y={192} s={34} c={CORAL}>
                SUSPECT 1
              </Txt>
              <circle cx={0} cy={-172} r={12} fill={CORAL} />
            </g>
          )}
          <Naaz t={t} id="point" x={560} y={1080} gh={700} mood={t > moon ? 'sly' : 'calm'} lx={0.8} ly={t > wd(3, 'up') ? -0.9 : 0} a={-6 + sn(t, 2.6) * 1} />
        </Place>
        <Motes t={t} n={22} c="#d6e2ff" o={0.5} r={3} />
      </g>
    );
  }
  const v = fly(t, [[cut, 1260, 520, 0.86], [whole, 1180, 540, 0.95], [hard, 1220, 540, 1.08], [swell, 1100, 540, 1.3], [LE(3) + 0.5, 1080, 540, 1.38]]);
  const EX = 760,
    EY = 560,
    R = 250,
    MX = 1700,
    MY = 540;
  const b = pr(t, swell - 0.1, bulge + 0.2, eio);
  const arrows = [
    {x: EX + R + 40, l: 220, a: whole - 0.2},
    {x: EX, l: 150, a: whole},
    {x: EX - R - 40, l: 90, a: whole + 0.2},
  ];
  return (
    <g>
      <Paint />
      <Space t={t} v={v} />
      <Layer v={v}>
        <OneBulge t={t} x={EX} y={EY} R={R} b={b} />
        {arrows.map((ar, i) => {
          const p = popIn(t, ar.a, 0.4) * (1 - pr(t, swell - 0.3, swell + 0.2)),
            hot = i === 0 && t > hard ? 1 : 0,
            w = 22 + hot * 16 * (0.8 + 0.2 * sn(t, 0.4));
          return p <= 0 ? null : (
            <g key={i} transform={`translate(${ar.x} ${EY}) scale(${p})`}>
              {hot > 0 && <Glow x={ar.l / 2} y={0} r={200} c="#ffe08a" o={0.8} />}
              <path d={`M0 0H${ar.l}`} stroke={INK} strokeWidth={w + 10} strokeLinecap="round" />
              <path d={`M0 0H${ar.l}`} stroke={hot ? GOLD : '#ffffff'} strokeWidth={w} strokeLinecap="round" />
              <path d={`M${ar.l + 10} ${-w * 1.4}L${ar.l + w * 2.2} 0L${ar.l + 10} ${w * 1.4}Z`} fill={hot ? GOLD : '#ffffff'} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            </g>
          );
        })}
        <Moon t={t} x={MX} y={MY + sn(t, 3.2) * 6} r={100} mood={t > bulge ? 'happy2' : 'sly'} lx={-0.8} arms={pr(t, grav, grav + 0.5) * (0.6 + 0.2 * sn(t, 0.7))} />
        {/* gravity: soft waves from the Moon */}
        {t > grav &&
          [0, 1, 2].map((i) => {
            const q = wrap((t - grav) * 0.7 + i / 3, 1);
            return <path key={i} d={`M${MX - 110 - q * 560} ${MY - 180 + q * 40}Q${MX - 170 - q * 580} ${MY} ${MX - 110 - q * 560} ${MY + 180 - q * 40}`} stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.6 * Math.sin(q * Math.PI)} strokeLinecap="round" />;
          })}
      </Layer>
      <NotToScale t={t} a={cut + 0.6} />
      <Pop t={t} a={grav} b={hard - 0.3} x={1180} y={150} s={100} c={GOLD}>
        gravity
      </Pop>
      <Pop t={t} a={near - 0.2} b={swell - 0.2} x={960} y={150} s={80} c="#ffffff">
        nearest side: pulled hardest
      </Pop>
      <Pop t={t} a={bulge - 0.05} x={1240} y={150} s={110} c={GOLD}>
        a bulge
      </Pop>
    </g>
  );
};
/** the Earth with a bulge only on the side towards the Moon (+x), b = how big; far = how much of the far bulge shows */
const OneBulge: React.FC<{t: number; x: number; y: number; R: number; b: number; far?: number; eyes?: number; farEyes?: number; spin?: number; dim?: number}> = ({t, x, y, R, b, far = 0, eyes = 1, farEyes = 0, spin = 0, dim = 0}) => {
  const N = 96;
  const rr = (g: number) => {
    const c = Math.cos((g * Math.PI) / 180);
    return R * (1.05 + 0.62 * b * Math.pow(Math.max(0, c), 5) + 0.6 * far * Math.pow(Math.max(0, -c), 5));
  };
  const edge = [...Array(N)].map((_, i) => {
    const g = (i / N) * 360;
    return `${(Math.cos((g * Math.PI) / 180) * rr(g)).toFixed(1)} ${(Math.sin((g * Math.PI) / 180) * rr(g)).toFixed(1)}`;
  });
  return (
    <g>
      <g transform={`translate(${x} ${y})`}>
        <path d={'M' + edge.join('L') + 'Z'} fill="#3fd8d4" stroke="#ffffff" strokeWidth={R * 0.04} />
        <path d={'M' + edge.join('L') + 'Z'} fill="none" stroke="#b8fff4" strokeWidth={R * 0.08} opacity={0.5} transform="scale(.94)" />
        <path d={'M' + edge.join('L') + 'Z'} fill="none" stroke={INK} strokeWidth={R * 0.012} opacity={0.5} />
        <path d={'M' + edge.join('L') + 'Z'} fill="none" stroke={INK} strokeWidth={R * 0.012} opacity={0.6} />
      </g>
      <Earth t={t} x={x} y={y} R={R} spin={spin + t * 2} m={0} sunDir={0} />
      {dim > 0 && <circle cx={x} cy={y} r={R} fill="#1a2a6a" opacity={dim * 0.35} />}
      {b > 0.5 && eyes > 0 && <SeaFace t={t} x={x + R * 1.3} y={y + 30} s={1.15 * eyes * cl((b - 0.5) * 3)} mood="love" hump={0.0001} lx={1} body={false} />}
      {far > 0.5 && farEyes > 0 && <SeaFace t={t} x={x - R * 1.3} y={y + 30} s={1.15 * farEyes * cl((far - 0.5) * 3)} mood="peek" hump={0.0001} lx={-1} seed={2} body={false} />}
    </g>
  );
};

/* 4  But here is the part that nobody believes ... Why would the sea rise there? */
const S4: React.FC<T> = ({t}) => {
  const nob = wd(4, 'nobody'),
    sec = wd(4, 'second'),
    bul = wd(4, 'bulge'),
    far = wd(4, 'far'),
    away = wd(4, 'away'),
    why = wd(4, 'Why');
  const EX = 760,
    EY = 560,
    R = 250,
    MX = 1700;
  const whip = sec - 0.7;
  const v = fly(t, [[L(4) - 0.4, 1080, 540, 1.38], [nob, 1180, 520, 1.3], [whip, 1220, 530, 1.32], [whip + 0.5, 520, 560, 1.5], [far, 470, 560, 1.52], [far + 0.8, 470, 560, 1.48], [away + 0.2, 900, 560, 0.9], [LE(4) + 0.5, 960, 560, 0.86]]);
  const blur = pr(t, whip, whip + 0.25) * (1 - pr(t, whip + 0.35, whip + 0.6));
  const fb = pr(t, sec - 0.1, bul + 0.3, back);
  const torch = pr(t, sec - 0.25, sec - 0.05) * (1 - pr(t, away, away + 0.5));
  const [bx, by] = proj(v, EX - R * 1.3, EY);
  return (
    <g>
      <Paint />
      <Space t={t} v={v} />
      <Layer v={v}>
        <OneBulge t={t} x={EX} y={EY} R={R} b={1} far={fb} farEyes={1} dim={0.6 * (1 - torch)} />
        <Moon t={t} x={MX} y={540 + sn(t, 3.2) * 6} r={100} mood={t > nob && t < sec ? 'sour' : t > sec ? 'shock' : 'happy2'} lx={-0.8} />
        {t > away - 0.2 && (
          <g transform={`translate(${EX - R * 1.6} ${EY})`} opacity={popIn(t, away - 0.2)}>
            <path d={`M0 0H${-220 * pr(t, away - 0.2, away + 0.4, eo)}`} stroke={INK} strokeWidth={34} strokeLinecap="round" />
            <path d={`M0 0H${-220 * pr(t, away - 0.2, away + 0.4, eo)}`} stroke="#ffffff" strokeWidth={22} strokeLinecap="round" />
            <path d={`M${-220 * pr(t, away - 0.2, away + 0.4, eo) - 10} -32L${-220 * pr(t, away - 0.2, away + 0.4, eo) - 56} 0L${-220 * pr(t, away - 0.2, away + 0.4, eo) - 10} 32Z`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </g>
        )}
      </Layer>
      {torch > 0 && (
        <g style={{mixBlendMode: 'screen'}} opacity={torch}>
          <path d={`M${bx - 30} -40L${bx + 30} -40L${bx + 260} ${by + 260}L${bx - 260} ${by + 260}Z`} fill="#fff3b0" opacity={0.45} />
          <Glow x={bx} y={by} r={330} c="#fff6c8" o={0.8} />
        </g>
      )}
      {blur > 0 &&
        [...Array(16)].map((_, i) => <rect key={i} x={rnd(i) * 1920 - 200} y={rnd(i * 3) * 1080} width={500 + rnd(i * 5) * 600} height={6} rx={3} fill="#ffffff" opacity={0.6 * blur} />)}
      <Pop t={t} a={sec} b={away - 0.1} x={600} y={170} s={110} c={GOLD}>
        a second bulge
      </Pop>
      <Pop t={t} a={away} x={820} y={170} s={76} c="#ffffff">
        facing away from the Moon
      </Pop>
      {/* Naaz cannot believe it either */}
      {t > why - 0.3 && (
        <g transform={`translate(1650 850) scale(${0.92 * popIn(t, why - 0.3, 0.4)})`}>
          <clipPath id="i4">
            <circle r={210} />
          </clipPath>
          <circle r={222} fill="#ffffff" stroke={INK} strokeWidth={6} />
          <g clipPath="url(#i4)">
            <rect x={-220} y={-220} width={440} height={440} fill="#bfefff" />
            <g transform="translate(-960 -540)">
              <Place id="moonbeach" v={{cx: 900, cy: 760, z: 1.1}} d={1} />
            </g>
            <rect x={-220} y={-220} width={440} height={440} fill="#b4c4ff" opacity={0.22} style={{mixBlendMode: 'screen'}} />
            <Naaz t={t} id="horror" x={0} y={715} gh={900} mood="shock" lx={0.1} ly={-0.6} a={sn(t, 0.4) * 2} />
          </g>
          <g transform={`translate(170 -200) rotate(${sn(t, 1.2) * 10})`}>
            <Txt x={0} y={0} s={120} c={GOLD}>
              ?
            </Txt>
          </g>
        </g>
      )}
      <NotToScale t={t} a={-1} x={300} y={1000} />
    </g>
  );
};

/** an arrow from (x,y) of length l at angle a (deg), with a word under it */
const Arw: React.FC<{x: number; y: number; l: number; a?: number; c?: string; w?: number; text?: string; ts?: number; o?: number}> = ({x, y, l, a = 0, c = '#ffffff', w = 22, text, ts = 34, o = 1}) =>
  o <= 0 || l <= 2 ? null : (
    <g opacity={o}>
      <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
        <path d={`M0 0H${l}`} stroke={INK} strokeWidth={w + 10} strokeLinecap="round" />
        <path d={`M0 0H${l}`} stroke={c} strokeWidth={w} strokeLinecap="round" />
        <path d={`M${l + 6} ${-w * 1.4}L${l + w * 2.2} 0L${l + 6} ${w * 1.4}Z`} fill={c} stroke={INK} strokeWidth={5} />
      </g>
      {text && (
        <g transform={`translate(${x + Math.cos((a * Math.PI) / 180) * l * 0.5} ${y + Math.sin((a * Math.PI) / 180) * l * 0.5 + w + ts * 0.9})`}>
          <rect x={-text.length * ts * 0.31 - 14} y={-ts * 0.85} width={text.length * ts * 0.62 + 28} height={ts * 1.3} rx={ts * 0.65} fill="#fffaf0" stroke={INK} strokeWidth={4} />
          <Txt x={0} y={ts * 0.08} s={ts} c={INK}>
            {text}
          </Txt>
        </g>
      )}
    </g>
  );

/* 5  Because the Moon does not simply go round the Earth ... Your book calls it centrifugal force. */
const S5: React.FC<T> = ({t}) => {
  const earth = wd(5, 'Earth'),
    two = wd(5, 'two'),
    each = wd(5, 'each'),
    far = wd(5, 'far'),
    weaker = wd(5, 'weaker'),
    outward = wd(5, 'outward'),
    wins = wd(5, 'wins'),
    cen = wd(5, 'centrifugal');
  const cut = two - 0.35;
  if (t < cut) {
    const v = fly(t, [[L(5) - 0.4, 1060, 540, 0.86], [earth, 980, 560, 1.0], [cut, 960, 560, 1.05]]);
    const g = -(t - L(5) + 0.3) * 1.5 + 0.4;
    const EX = 900,
      EY = 560;
    return (
      <g>
        <Paint />
        <Space t={t} v={v} />
        <Layer v={v}>
          <ellipse cx={EX} cy={EY} rx={560} ry={330} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" opacity={0.8} />
          <Earth t={t} x={EX} y={EY} R={190} spin={t * 20} m={0.2} moon={(g * 180) / Math.PI} sunDir={200} />
          <Moon t={t} x={EX + Math.cos(g) * 560} y={EY + Math.sin(g) * 330} r={78} mood="happy2" lx={-Math.cos(g)} />
        </Layer>
        <Cross t={t} a={earth} x={960} y={540} s={170} />
      </g>
    );
  }
  // the dance: both swing round one point on the floor, which lies inside the Earth
  const turns = kf(t, [[cut, 0.62], [far - 0.4, 2.0], [far + 0.6, 2.0]], eio) + (t > far + 0.6 ? sn(t, 3.4) * 0.008 : 0),
    phi = turns * Math.PI * 2;
  const B: [number, number] = [960, 850],
    K = 0.3,
    Dm = 560,
    De = 112,
    Re = 150,
    H = 190;
  const depth = Math.sin(phi);
  const M: [number, number] = [B[0] + Math.cos(phi) * Dm, B[1] + Math.sin(phi) * Dm * K],
    E: [number, number] = [B[0] - Math.cos(phi) * De, B[1] - Math.sin(phi) * De * K];
  const es = 1 - 0.12 * depth * (De / Dm),
    ms = 1 + 0.16 * depth;
  const Ec: [number, number] = [E[0], E[1] - H * es],
    Mc: [number, number] = [M[0], M[1] - H * ms];
  const ang = (Math.atan2(Mc[1] - Ec[1], Mc[0] - Ec[0]) * 180) / Math.PI;
  const close = t > far - 0.3;
  const v = close
    ? fly(t, [[far - 0.3, 960, 640, 1.08], [far + 0.6, 740, 660, 1.42], [cen, 760, 650, 1.36], [LE(5) + 0.5, 800, 650, 1.3]])
    : fly(t, [[cut, 960, 680, 1.25], [each, 960, 650, 1.06], [far - 0.3, 960, 640, 1.08]]);
  const swell = pr(t, outward, wins + 0.3, back);
  const earthG = (
    <g key="e">
      <Earth t={t} x={Ec[0]} y={Ec[1]} R={Re * es} spin={t * 30} moon={ang} m={0.3 + 0.36 * swell} sunDir={ang + 180} face={t > wins ? 'laugh' : t > far ? 'happy2' : 'happy'} look={Math.cos((ang * Math.PI) / 180)} />
    </g>
  );
  const moonG = <Moon key="m" t={t} x={Mc[0]} y={Mc[1]} r={70 * ms} mood="laugh" lx={-1} />;
  const hands = (
    <g key="h" strokeLinecap="round">
      <path d={`M${Ec[0] + Math.cos((ang * Math.PI) / 180) * Re * 0.8} ${Ec[1] + Math.sin((ang * Math.PI) / 180) * Re * 0.8}L${Mc[0] - Math.cos((ang * Math.PI) / 180) * 60} ${Mc[1] - Math.sin((ang * Math.PI) / 180) * 60}`} stroke={INK} strokeWidth={26} />
      <path d={`M${Ec[0] + Math.cos((ang * Math.PI) / 180) * Re * 0.8} ${Ec[1] + Math.sin((ang * Math.PI) / 180) * Re * 0.8}L${Mc[0] - Math.cos((ang * Math.PI) / 180) * 60} ${Mc[1] - Math.sin((ang * Math.PI) / 180) * 60}`} stroke="#bfe6ff" strokeWidth={16} />
      <circle cx={(Ec[0] + Mc[0]) / 2} cy={(Ec[1] + Mc[1]) / 2} r={20} fill="#ffffff" stroke={INK} strokeWidth={5} />
    </g>
  );
  const fx = Ec[0] - Re * 2.05,
    fy = Ec[1];
  return (
    <g>
      <Paint />
      <Place id="ballroom" v={v} d={0.7} />
      <rect width={1920} height={1080} fill="#cfe4ff" opacity={0.18} style={{mixBlendMode: 'screen'}} />
      <Layer v={v}>
        {/* the spin on the floor */}
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={B[0]} cy={B[1]} rx={260 + i * 170} ry={(260 + i * 170) * K} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="80 60" strokeDashoffset={-turns * 900 * (i + 1)} opacity={0.35 * (close ? 0.4 : 1)} />
        ))}
        <ellipse cx={E[0]} cy={E[1]} rx={Re * 0.95} ry={Re * 0.28} fill="#3a3a7a" opacity={0.25} />
        <ellipse cx={M[0]} cy={M[1]} rx={62} ry={18} fill="#3a3a7a" opacity={0.25} />
        <g transform={`translate(${B[0]} ${B[1]})`}>
          <Glow x={0} y={0} r={90} c="#fff2a0" o={0.8} />
          <path d="M0 -26L7 -8L26 -8L11 4L16 22L0 11L-16 22L-11 4L-26 -8L-7 -8Z" fill={GOLD} stroke={INK} strokeWidth={4} strokeLinejoin="round" transform={`scale(1 0.6)`} />
        </g>
        {depth > 0 ? [earthG, hands, moonG] : [moonG, hands, earthG]}
        {close && (
          <g>
            <Arw x={fx + 10} y={fy - 70} l={110 * (1 - 0.35 * pr(t, weaker - 0.3, weaker + 0.3))} a={0} c="#c9d2ea" text="Moon's pull" o={popIn(t, wd(5, 'pull') - 0.3)} ts={30} />
            <Arw x={fx - 20} y={fy + 60} l={mix(90, 210, swell)} a={180} c={GOLD} text="swing" o={popIn(t, outward - 0.1)} ts={30} />
          </g>
        )}
      </Layer>
      <Point t={t} a={each + 0.1} b={far - 0.5} x={proj(v, B[0], B[1])[0]} y={proj(v, B[0], B[1])[1]} dx={-360} dy={140} s={36}>
        the centre of the spin
      </Point>
      <Pop t={t} a={cen} x={1150} y={170} s={96} c={GOLD}>
        centrifugal force
      </Pop>
      <NotToScale t={t} a={cut + 0.5} x={1640} y={1010} />
    </g>
  );
};

/* the flag of Naaz's beach goes round with the Earth: its angle from the Moon's line */
const FLAG6 = (t: number) =>
  kf(t, [[L(6) - 0.4, 160], [wd(6, 'through'), 2], [wd(6, 'out'), -90], [wd(6, 'other'), -180], [wd(6, 'High'), -360], [wd(6, 'Low'), -450], [wd(6, 'High', 2), -540], [wd(6, 'Low', 2), -630], [LE(6) + 0.7, -700]], (x) => mix(x, x * x * (3 - 2 * x), 0.5));
/** the beach in a round window, the water as high as `lv` (-1 low, 1 high) */
const BeachWindow: React.FC<{t: number; x: number; y: number; r: number; lv: number; p: number; id: string}> = ({t, x, y, r, lv, p, id}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r + 12} fill="#ffffff" stroke={INK} strokeWidth={6} />
      <g clipPath={`url(#${id})`}>
        <g transform={`scale(${r / 300}) translate(-960 -540)`}>
          <Place id="beach" v={{cx: 1150, cy: 760, z: 1.3}} d={1}>
            <Flood t={t} front={(xx) => shore(xx) - 40 + (lv + 1) * 90} top={600} />
            <g transform="translate(1180 930)" stroke={INK} strokeWidth={4}>
              <path d="M0 0V-110" strokeWidth={6} />
              <path d={`M0 -110L56 ${-96 + sn(t, 0.6) * 5}L0 -80Z`} fill={CORAL} />
            </g>
          </Place>
        </g>
      </g>
    </g>
  );

/* 6  So there are two bulges, one on each side ... That is a tide, twice a day. */
const S6: React.FC<T> = ({t}) => {
  const bul = wd(6, 'bulges'),
    each = wd(6, 'each'),
    turns = wd(6, 'turns'),
    beach = wd(6, 'beach'),
    high = wd(6, 'High'),
    tide = wd(6, 'tide'),
    twice = wd(6, 'twice');
  const F = FLAG6(t),
    EX = 960,
    EY = 560,
    R = 290;
  const fpx = EX + Math.cos((F * Math.PI) / 180) * R,
    fpy = EY + Math.sin((F * Math.PI) / 180) * R;
  const follow = t > beach - 0.6 && t < high - 0.3;
  const v = follow
    ? fly(t, [[beach - 0.6, mix(EX, fpx, 0.55), mix(EY, fpy, 0.55), 1.2], [high - 0.3, mix(EX, fpx, 0.55), mix(EY, fpy, 0.55), 1.25]], 0)
    : t < beach
      ? fly(t, [[L(6) - 0.4, 960, 560, 0.86], [each, 960, 560, 0.95], [turns, 960, 560, 1.02], [beach - 0.6, 960, 560, 1.1]])
      : fly(t, [[high - 0.3, 960, 560, 1.2], [high + 0.2, 1420, 560, 0.86], [LE(6) + 0.5, 1440, 560, 0.84]]);
  const lv = Math.cos(((2 * F) * Math.PI) / 180);
  const t0 = wd(6, 'other') - 0.3,
    t9 = wd(6, 'Low', 2) + 0.25,
    gx = (q: number) => 1220 + ((Math.min(q, t9) - t0) / (t9 - t0)) * 580,
    gy = (q: number) => 470 - 120 * Math.cos(((2 * FLAG6(q)) * Math.PI) / 180);
  const graph = pr(t, high - 0.1, high + 0.3);
  const pts = [...Array(110)].map((_, i) => t0 + ((Math.min(t, t9) - t0) * i) / 109);
  return (
    <g>
      <Paint />
      <Space t={t} v={v} />
      <Layer v={v}>
        <Moon t={t} x={1860} y={560} r={70} mood="happy2" lx={-1} />
        <Earth t={t} x={EX} y={EY} R={R} spin={F} moon={0} m={0.34} flag={0} eyes={popIn(t, each - 0.4)} eyeMood={t > high - 0.3 ? 'proud' : 'polite'} sunDir={150} />
        {t > turns - 0.2 && (
          <g opacity={pr(t, turns - 0.2, turns + 0.2) * (1 - pr(t, beach - 0.8, beach - 0.4))}>
            <path d={`M${EX + 120} ${EY - R - 90}A${R + 90} ${R + 90} 0 0 0 ${EX - R - 40} ${EY - 160}`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
            <path d={`M${EX + 120} ${EY - R - 90}A${R + 90} ${R + 90} 0 0 0 ${EX - R - 40} ${EY - 160}`} fill="none" stroke="#ffffff" strokeWidth={16} strokeLinecap="round" strokeDasharray="40 24" strokeDashoffset={t * 60} />
            <path d={`M${EX - R - 82} ${EY - 176}L${EX - R - 40} ${EY - 110}L${EX - R + 2} ${EY - 182}Z`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </g>
        )}
        {follow && <Glow x={fpx} y={fpy} r={90} c="#ffe08a" o={0.7} />}
      </Layer>
      <Point t={t} a={bul - 0.1} b={each + 0.9} x={proj(v, EX + R * 1.38, EY)[0]} y={proj(v, EX + R * 1.38, EY)[1] - 40} dx={-40} dy={-200} s={38}>
        bulge
      </Point>
      <Point t={t} a={each - 0.1} b={turns - 0.3} x={proj(v, EX - R * 1.38, EY)[0]} y={proj(v, EX - R * 1.38, EY)[1] - 40} dx={40} dy={-200} s={38}>
        bulge
      </Point>
      <BeachWindow t={t} x={1690} y={250} r={170} lv={lv} p={popIn(t, beach - 0.4) * (1 - pr(t, high - 0.4, high - 0.1))} id="w6" />
      {graph > 0 && (
        <g opacity={graph}>
          <rect x={1180} y={270} width={680} height={400} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={6} opacity={0.96} />
          <path d="M1210 470H1840" stroke="#9aaac4" strokeWidth={3} strokeDasharray="10 10" />
          <path d={'M' + pts.map((q) => `${gx(q).toFixed(1)} ${gy(q).toFixed(1)}`).join('L')} fill="none" stroke="#18a8c0" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={gx(t)} cy={gy(Math.min(t, t9))} r={13} fill={CORAL} stroke={INK} strokeWidth={4} />
          {[['High', 1, 'HIGH'], ['Low', 1, 'LOW'], ['High', 2, 'HIGH'], ['Low', 2, 'LOW']].map(([w, n, txt], i) => {
            const a = wd(6, w as string, n as number);
            return t < a ? null : (
              <g key={i} transform={`translate(${gx(a)} ${gy(a) + (i % 2 ? 56 : -40)}) scale(${popIn(t, a)})`}>
                <Txt x={0} y={0} s={36} c={i % 2 ? '#e8762a' : '#108aa0'}>
                  {txt as string}
                </Txt>
              </g>
            );
          })}
        </g>
      )}
      <Pop t={t} a={twice - 0.1} x={1440} y={790} s={72} c={GOLD}>
        2 high tides a day
      </Pop>
      <Pop t={t} a={tide - 0.1} b={twice - 0.15} x={1440} y={790} s={90} c="#ffffff">
        a tide
      </Pop>
      <NotToScale t={t} a={L(6)} x={300} y={1010} />
    </g>
  );
};

/* 7  But not at the same time every day ... twelve hours and twenty-five minutes after the last. */
const S7: React.FC<T> = ({t}) => {
  const day = wd(7, 'day'),
    turns = wd(7, 'turns'),
    moved = wd(7, 'moved'),
    little = wd(7, 'little'),
    beach = wd(7, 'beach'),
    up = wd(7, 'up'),
    each = wd(7, 'each'),
    twelve = wd(7, 'twelve'),
    tw5 = wd(7, 'twentyfive'),
    mins = wd(7, 'minutes');
  const EX = 760,
    EY = 600,
    R = 170,
    OR = 620;
  // the Moon has walked on 30 degrees while the Earth turned once (drawn bigger than it is)
  const mA = kf(t, [[turns - 0.2, 0], [little + 0.2, -30], [each, -30], [mins + 0.4, -36]]),
    spin = kf(t, [[turns - 0.2, 0], [little + 0.2, -360], [beach, -360], [up + 0.2, -390], [each, -390], [mins + 0.4, -576]]);
  const close = t > each - 0.3;
  const v = close
    ? fly(t, [[each - 0.3, 960, 560, 1.0], [twelve, 820, 600, 1.25], [LE(7) + 0.5, 820, 600, 1.3]])
    : fly(t, [[L(7) - 0.4, 1060, 520, 0.9], [turns, 1000, 540, 0.96], [little, 1060, 540, 1.0], [beach, 860, 600, 1.2], [up + 0.4, 820, 600, 1.3], [each - 0.3, 960, 560, 1.0]]);
  const mx = EX + Math.cos((mA * Math.PI) / 180) * OR,
    my = EY + Math.sin((mA * Math.PI) / 180) * OR * 0.62;
  const cards = [['MON', '7:00 PM'], ['TUE', '7:50 PM'], ['WED', '8:40 PM']];
  const ch = mix(0, 12, pr(t, twelve - 0.1, wd(7, 'hours') + 0.25, eio)) + (25 / 60) * pr(t, tw5, mins + 0.3, eio);
  const arc = (a0: number, a1: number, r: number) => `M${EX + Math.cos((a0 * Math.PI) / 180) * r} ${EY + Math.sin((a0 * Math.PI) / 180) * r}A${r} ${r} 0 0 0 ${EX + Math.cos((a1 * Math.PI) / 180) * r} ${EY + Math.sin((a1 * Math.PI) / 180) * r}`;
  return (
    <g>
      <Paint />
      <Space t={t} v={v} />
      <Layer v={v}>
        <ellipse cx={EX} cy={EY} rx={OR} ry={OR * 0.62} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" opacity={0.7} />
        {t > moved && (
          <g opacity={0.5}>
            <circle cx={EX + OR} cy={EY} r={66} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="14 12" />
          </g>
        )}
        <path d={`M${EX} ${EY}L${EX + Math.cos((mA * Math.PI) / 180) * (OR + 80)} ${EY + Math.sin((mA * Math.PI) / 180) * (OR * 0.62 + 50)}`} stroke="#ffffff" strokeWidth={4} strokeDasharray="12 14" opacity={0.6} />
        <Earth t={t} x={EX} y={EY} R={R} spin={spin} moon={(Math.atan2(my - EY, mx - EX) * 180) / Math.PI} m={0.36} flag={0} sunDir={170} eyes={1} eyeMood="polite" />
        {t > beach - 0.2 && t < each && (
          <g opacity={pr(t, beach - 0.2, beach + 0.2)}>
            <path d={arc(0, -30, R * 1.62)} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
            <path d={arc(0, -30, R * 1.62)} fill="none" stroke={CORAL} strokeWidth={20} strokeLinecap="round" />
          </g>
        )}
        <Moon t={t} x={mx} y={my} r={64} mood={t > moved && t < beach ? 'sly' : 'happy2'} lx={-1} />
      </Layer>
      {cards.map(([d, tm], i) => {
        const a = L(7) + 0.1 + i * 0.45,
          p = popIn(t, a) * (1 - pr(t, day + 0.5, day + 0.8));
        return p <= 0 ? null : (
          <g key={i} transform={`translate(${520 + i * 440} 190) rotate(${(i - 1) * 3}) scale(${p})`}>
            <rect x={-190} y={-80} width={380} height={160} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={6} />
            <rect x={-190} y={-80} width={380} height={50} rx={22} fill={CORAL} />
            <rect x={-190} y={-52} width={380} height={22} fill={CORAL} />
            <Txt x={0} y={-42} s={30} c="#ffffff">
              {d}
            </Txt>
            <Txt x={0} y={48} s={62} c={INK}>
              {`high ${tm}`.replace('high ', '')}
            </Txt>
          </g>
        );
      })}
      <Pop t={t} a={wd(7, 'catch')} b={each - 0.2} x={960} y={150} s={100} c={GOLD}>
        catch up!
      </Pop>
      {close && (
        <g transform={`translate(1560 690) scale(${popIn(t, each - 0.2, 0.45)})`}>
          <Clock x={0} y={0} r={150} h={ch} extra={ch > 12 ? [0, (ch - 12) * 60] : undefined} />
        </g>
      )}
      <Pop t={t} a={twelve} x={1560} y={940} s={84} c={GOLD}>
        12 h 25 min
      </Pop>
      <NotToScale t={t} a={turns} x={300} y={1010} />
    </g>
  );
};

/* 8  Naaz counts on her fingers ... Then lowest, a little after half past one. */
const S8: React.FC<T> = ({t}) => {
  const c1 = wd(8, 'seven'),
    c2 = wd(8, 'twentyfive'),
    c3 = wd(8, 'lowest'),
    one = wd(8, 'one');
  const v = fly(t, [[L(8) - 0.4, 820, 620, 1.12], [c1, 860, 600, 1.18], [c2, 920, 590, 1.22], [c3, 1000, 600, 1.16], [LE(8) + 0.6, 1040, 610, 1.22]]);
  const NX = 470,
    NY = 1330,
    GH = 1000;
  const low = pr(t, c3 - 0.5, c3 + 0.5, eio);
  const lvl = kf(t, [[L(8) - 0.4, 0.2], [c1, 1], [c1 + 0.8, 1], [c2 - 0.6, 0.1], [c2, 1], [c2 + 0.8, 1], [c3, 0.2]]);
  const eve = 1 - pr(t, c1 + 0.8, c2 - 0.2),
    morn = pr(t, c1 + 0.8, c2 - 0.2) * (1 - pr(t, c2 + 0.8, c3));
  const [fx, fy] = at('count', NX, NY, GH, 70, 230);
  const cards: {a: number; time: string; sub: string; kind: 'high' | 'low'; x: number; y: number}[] = [
    {a: c1, time: '7:00 pm', sub: 'HIGH', kind: 'high', x: 1300, y: 250},
    {a: c2, time: '7:25 am', sub: 'HIGH', kind: 'high', x: 1620, y: 480},
    {a: c3, time: '1:40 pm', sub: 'LOW', kind: 'low', x: 1320, y: 740},
  ];
  return (
    <g>
      <Paint />
      <Place id="beach" v={v} d={0.8}>
        <Flood t={t} front={(x) => shore(x) + 30 + lvl * 140 * cl((x - 200) / 600)} top={600} o={1 - low} />
        <Sparkle t={t} y0={560} y1={800} x0={900} x1={1920} n={40} o={0.5} />
      </Place>
      <g opacity={low}>
        <Place id="lowtide" v={v} d={0.8} />
      </g>
      <rect width={1920} height={1080} fill="#ffa860" opacity={0.22 * eve} style={{mixBlendMode: 'multiply'}} />
      <rect width={1920} height={1080} fill="#ffc0d8" opacity={0.25 * morn} style={{mixBlendMode: 'screen'}} />
      <Layer v={v} d={1.15}>
        <Naaz t={t} id="count" x={NX} y={NY} gh={GH} mood={t > one ? 'happy2' : 'calm'} lx={0.7} ly={-0.3} a={sn(t, 3) * 0.8} />
        {cards.map((c, i) =>
          t > c.a - 0.05 && t < c.a + 0.6 ? <Glow key={i} x={fx} y={fy} r={120} c="#fff6c8" o={1 - pr(t, c.a, c.a + 0.6)} /> : null,
        )}
      </Layer>
      {cards.map((c, i) => {
        const q = pr(t, c.a - 0.1, c.a + 0.45, eo),
          [sx, sy] = proj({...v, z: 1 + (v.z - 1) * 1.15}, fx, fy);
        return (
          <TimeCard key={i} t={t} x={mix(sx, c.x, q)} y={mix(sy, c.y, q)} s={0.95} time={c.time} sub={c.sub} kind={c.kind} p={q} green={i === 2 ? pr(t, one - 0.3, one + 0.2) : 0} />
        );
      })}
      {t > one - 0.2 && (
        <g transform={`translate(1560 860) rotate(-10) scale(${popIn(t, one - 0.2, 0.4)})`}>
          <rect x={-170} y={-44} width={340} height={88} rx={14} fill="none" stroke="#2ea85a" strokeWidth={9} />
          <Txt x={0} y={20} s={52} c="#2ea85a">
            WEDDING!
          </Txt>
        </g>
      )}
      <Motes t={t} n={20} c="#fff6d0" o={0.5} r={3.2} />
    </g>
  );
};

/* 9  The Sun joins in, too ... Those are the spring tides. Extra high, and extra low. */
const S9: React.FC<T> = ({t}) => {
  const sun = wd(9, 'Sun'),
    enorm = wd(9, 'enormous'),
    far = wd(9, 'far'),
    moon = wd(9, 'Moon'),
    two = wd(9, 'two'),
    full = wd(9, 'full'),
    nw = wd(9, 'new'),
    line = wd(9, 'line'),
    spring = wd(9, 'spring'),
    extra = wd(9, 'Extra'),
    low = wd(9, 'low');
  const beachCut = extra - 0.35;
  if (t > beachCut) {
    const v = fly(t, [[beachCut, 1180, 600, 1.45], [LE(9) + 0.7, 1200, 590, 1.38]]);
    const lv = kf(t, [[beachCut, 0.2], [wd(9, 'high') + 0.2, 1.3], [wd(9, 'high') + 0.6, 1.3], [low + 0.2, -1.1]]);
    const SX = 1150,
      SY = 720,
      wl = SY - 130 - lv * 110;
    return (
      <g>
        <Paint />
        <Place id="beach" v={v} d={1}>
          <g transform={`translate(${SX} ${SY})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
            {[...Array(8)].map((_, i) => (
              <rect key={i} x={-14} y={-(i + 1) * 46} width={28} height={46} fill={i % 2 ? CORAL : '#ffffff'} />
            ))}
            <circle cy={-385} r={16} fill={GOLD} />
            <path d="M-60 -210H60M-60 -50H60" stroke="#ffffff" strokeWidth={7} strokeDasharray="14 10" />
            <path d="M-60 -210H60M-60 -50H60" stroke={INK} strokeWidth={2} strokeDasharray="14 10" />
          </g>
          <rect x={SX - 14} y={wl} width={28} height={SY - wl + 10} fill="#1f8ab0" opacity={0.55} />
          <ellipse cx={SX} cy={wl} rx={60 + 8 * sn(t, 1)} ry={12} fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.9} />
          <ellipse cx={SX} cy={wl} rx={100 + 12 * sn(t, 1.4)} ry={20} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.4} />
          <Txt x={SX + 150} y={SY - 200} s={30} c={INK}>
            usual high
          </Txt>
          <Txt x={SX + 150} y={SY - 40} s={30} c={INK}>
            usual low
          </Txt>
          <Sparkle t={t} y0={560} y1={820} x0={900} x1={1920} n={40} o={0.5} />
        </Place>
        <Pop t={t} a={wd(9, 'high')} b={low - 0.1} x={760} y={960} s={110} c="#ffffff">
          extra high
        </Pop>
        <Pop t={t} a={low} x={760} y={960} s={110} c={GOLD}>
          extra low
        </Pop>
      </g>
    );
  }
  const EX = 1120,
    EY = 560;
  const inLine = t > full - 0.3;
  const v = inLine
    ? fly(t, [[full - 0.3, 960, 560, 0.95], [spring, 960, 560, 1.02], [beachCut, 980, 560, 1.12]])
    : fly(t, [[L(9) - 0.4, 1200, 560, 1.15], [enorm, 900, 560, 0.95], [far, 900, 560, 0.95], [far + 1.0, 1000, 560, 1.0], [two, 1080, 560, 1.12], [full - 0.3, 960, 560, 0.95]]);
  const sunR = kf(t, [[sun - 0.3, 0], [sun + 0.3, 200], [enorm, 200], [enorm + 0.5, 520], [far - 0.1, 520], [far + 1.0, 110]]),
    sunX = kf(t, [[sun - 0.3, -300], [sun + 0.3, 200], [enorm + 0.5, 240], [far - 0.1, 240], [far + 1.0, 180]]);
  const mPos = kf(t, [[full - 0.3, 0], [full + 0.3, 1], [nw - 0.1, 1], [nw + 0.4, 2], [line, 2], [line + 0.5, 1]]),
    mX = mPos < 1 ? mix(EX + 350, EX + 420, mPos) : mix(EX + 420, EX - 380, (mPos - 1) * 1) ,
    mY = mPos < 1 ? mix(EY - 305, EY, mPos) : EY - Math.sin((mPos - 1) * Math.PI) * 340;
  const room = pr(t, moon - 0.3, moon + 0.2, eio); // the Moon steps back so that its arrow ends before its face
  const sp = pr(t, line - 0.2, spring + 0.2, back);
  const [ex0, ey0] = [EX, EY];
  return (
    <g>
      <Paint />
      <Space t={t} v={v} />
      <Layer v={v}>
        {inLine && <path d={`M${sunX} ${EY}H${EX + 560}`} stroke="#ffffff" strokeWidth={8} strokeDasharray="20 18" opacity={0.6 * pr(t, line - 0.4, line)} />}
        <Sun t={t} x={sunX} y={EY + sn(t, 4) * 6} r={sunR} mood={t > moon && t < two + 0.6 ? 'sour' : 'sly'} lx={1} arms={inLine ? pr(t, line, line + 0.5) : 0} />
        {inLine && mPos > 1.05 && mPos < 2.95 && <circle cx={EX + 420} cy={EY} r={56} fill="none" stroke="#ffffff" strokeWidth={5} strokeDasharray="12 10" opacity={0.6} />}
        <Earth t={t} x={ex0} y={ey0} R={150} spin={t * 30} moon={0} m={inLine ? 0.3 + 0.42 * sp : 0.28} sunDir={180} eyes={inLine ? 1 : 0} eyeMood={t > spring ? 'proud' : 'polite'} />
        <Moon t={t} x={inLine ? mX : EX + 300 + room * 50} y={inLine ? mY : EY - 260 - room * 45} r={56} mood={t > moon && t < two + 0.6 ? 'happy2' : 'calm'} lx={-1} arms={inLine ? pr(t, line, line + 0.5) : 0} phase={inLine && mPos > 1.5 ? 1 : 0} />
        {t > moon && !inLine && (
          <g>
            <Arw x={EX + 130} y={EY - 80} l={200 * popIn(t, moon)} a={-41} c="#c9d2ea" text={t > two ? 'more than 2' : 'Moon'} ts={42} />
            <Arw x={EX - 150} y={EY + 40} l={100 * popIn(t, moon + 0.3)} a={180} c={GOLD} text={t > two ? '1' : 'Sun'} ts={42} />
          </g>
        )}
        {inLine && (
          <g opacity={pr(t, full - 0.2, full + 0.3)}>
            <Txt x={EX + 420} y={EY + 130} s={34} c="#ffffff">
              full moon
            </Txt>
            {mPos > 1.6 && (
              <Txt x={EX - 380} y={EY + 120} s={34} c="#ffffff">
                new moon
              </Txt>
            )}
          </g>
        )}
      </Layer>
      <Pop t={t} a={enorm - 0.1} b={far - 0.1} x={1300} y={170} s={110} c={GOLD}>
        enormous
      </Pop>
      <Pop t={t} a={far} b={moon - 0.1} x={1300} y={170} s={100} c="#ffffff">
        ...but far away
      </Pop>
      <Pop t={t} a={spring} x={960} y={150} s={110} c={GOLD}>
        spring tides
      </Pop>
      <NotToScale t={t} a={L(9) + 0.5} x={1640} y={1010} />
    </g>
  );
};

/** a coral velvet sofa, standing in the shallows */
const Sofa: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={8} rx={260} ry={22} fill="#1a6a8a" opacity={0.25} stroke="none" />
    <path d="M-220 -40V-170Q-220 -200 -190 -200H190Q220 -200 220 -170V-40Z" fill="#ff8a7a" />
    <path d="M-200 -190H200" stroke="#ffb3a6" strokeWidth={10} opacity={0.7} />
    <path d="M-250 0V-110Q-250 -140 -220 -140Q-190 -140 -190 -110V0ZM250 0V-110Q250 -140 220 -140Q190 -140 190 -110V0Z" fill="#ff6f5e" />
    <rect x={-200} y={-70} width={400} height={70} rx={18} fill="#ff7a6a" />
    <path d="M-200 -40H200M0 -70V0" stroke="#d4483c" strokeWidth={4} />
    {[-200, 200].map((q) => (
      <rect key={q} x={q - 10} y={0} width={20} height={26} rx={5} fill="url(#pBrass)" />
    ))}
  </g>
);

/* 10  But a week later, they pull at right angles ... The sea hardly bothers. */
const S10: React.FC<T> = ({t}) => {
  const week = wd(10, 'week'),
    right = wd(10, 'right'),
    spoil = wd(10, 'spoil'),
    neap = wd(10, 'neap'),
    sea = wd(10, 'sea'),
    hardly = wd(10, 'hardly');
  const cut = neap - 0.45;
  if (t > cut) {
    const v = fly(t, [[cut, 1060, 760, 1.32], [hardly, 1160, 760, 1.42], [LE(10) + 0.6, 1180, 750, 1.46]]);
    return (
      <g>
        <Paint />
        <Place id="beach" v={v} d={1}>
          <Sparkle t={t} y0={560} y1={780} x0={900} x1={1920} n={40} o={0.4} />
          <Flood t={t} front={(x) => shore(x) + 20 * cl((x - 300) / 600)} top={620} foam={0.5} />
          <Sofa x={1260} y={845} s={0.75} />
          <SeaFace t={t} x={1250} y={790} s={0.58} mood={t > hardly ? 'sleepy' : 'bored'} lx={-0.6} ly={0.4} hump={0.55} />
          {t > sea &&
            [0, 1, 2].map((i) => {
              const q = wrap((t - sea) * 0.5 + i / 3, 1);
              return (
                <Txt key={i} x={1340 + q * 50} y={660 - q * 90} s={30 + q * 26} c="#ffffff" o={Math.sin(q * Math.PI)}>
                  z
                </Txt>
              );
            })}
          <Naaz t={t} id="relax" x={760} y={1080} gh={560} mood="happy2" lx={0.8} a={sn(t, 3.2) * 0.8} />
        </Place>
        <Pop t={t} a={neap} x={1150} y={170} s={110} c={GOLD}>
          neap tides
        </Pop>
      </g>
    );
  }
  const EX = 1120,
    EY = 580,
    SX = 200;
  const q = pr(t, week - 0.2, right + 0.3, eio),
    mg = mix(0, -90, q),
    mx = EX + Math.cos((mg * Math.PI) / 180) * 420,
    my = EY + Math.sin((mg * Math.PI) / 180) * 360;
  const v = fly(t, [[L(10) - 0.4, 980, 560, 1.12], [right, 900, 520, 1.0], [spoil, 980, 520, 1.08], [cut, 1060, 540, 1.16]]);
  const mad = t > spoil - 0.2;
  return (
    <g>
      <Paint />
      <Space t={t} v={v} />
      <Layer v={v}>
        {t > right - 0.2 && (
          <g opacity={pr(t, right - 0.2, right + 0.2)}>
            <path d={`M${EX} ${EY}H${SX + 140}M${EX} ${EY}V${EY - 300}`} stroke="#ffffff" strokeWidth={7} strokeDasharray="18 16" />
          </g>
        )}
        <Sun t={t} x={SX + (mad ? Math.sin(t * 40) * 3 : 0)} y={EY + sn(t, 4) * 6} r={110} mood={mad ? 'sour' : 'sly'} lx={1} />
        <Earth t={t} x={EX} y={EY} R={130} spin={t * 30} moon={mg} m={0.34} sun={180} s={0.15} sunDir={180} eyes={1} eyeMood={mad ? 'bored' : 'polite'} />
        <Moon t={t} x={mx + (mad ? Math.cos(t * 37) * 3 : 0)} y={my} r={56} mood={mad ? 'sour' : 'calm'} lx={-0.8} ly={0.6} />
        {t > right - 0.2 && (
          <g opacity={pr(t, right - 0.2, right + 0.2)} transform={`translate(${EX} ${EY})`}>
            <path d="M-90 0V-90H0" fill="none" stroke={INK} strokeWidth={20} strokeLinejoin="round" />
            <path d="M-90 0V-90H0" fill="none" stroke={GOLD} strokeWidth={11} strokeLinejoin="round" />
            <circle r={12} fill={GOLD} stroke={INK} strokeWidth={4} />
          </g>
        )}
        {mad &&
          [0, 1].map((i) => {
            const [ax, ay] = i ? [mx - 112, my + 20] : [SX + 140, EY - 90];
            return <path key={i} d={`M${ax} ${ay}l14 -22l10 16l14 -24`} fill="none" stroke={CORAL} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={0.6 + 0.4 * Math.abs(sn(t, 0.3, i * 0.5))} />;
          })}
      </Layer>
      <g transform={`translate(${380} 200) rotate(-6) scale(${popIn(t, week - 0.2) * (1 - pr(t, right + 0.6, right + 0.9))})`} stroke={INK} strokeWidth={6}>
        <rect x={-150} y={-90} width={300} height={180} rx={16} fill="#fffaf0" />
        <rect x={-150} y={-90} width={300} height={50} rx={16} fill={CORAL} />
        <rect x={-150} y={-60} width={300} height={20} fill={CORAL} />
        <Txt x={0} y={46} s={54} c={INK}>
          +7 days
        </Txt>
      </g>
      <Pop t={t} a={right} b={cut} x={760} y={960} s={96} c="#ffffff">
        right angles
      </Pop>
      <NotToScale t={t} a={L(10)} x={1640} y={1010} />
    </g>
  );
};

/* a ruler pole that stands in the sea: 1 m = 150 px */
const Pole: React.FC<{x: number; y: number; h?: number}> = ({x, y, h = 360}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    {[...Array(Math.round(h / 30))].map((_, i) => (
      <rect key={i} x={-12} y={-(i + 1) * 30} width={24} height={30} fill={i % 2 ? '#ffffff' : '#ffb02e'} />
    ))}
    <path d={`M12 -150H40M12 -300H40`} strokeWidth={5} />
    <Txt x={96} y={-140} s={30} c={INK}>
      1 m
    </Txt>
    <circle cy={-h - 14} r={14} fill={CORAL} />
  </g>
);

/* 11  The shape of the coast matters too ... That is five floors of a house, twice a day. */
const S11: React.FC<T> = ({t}) => {
  const shape = wd(11, 'shape'),
    less = wd(11, 'less'),
    bay = wd(11, 'Bay'),
    sq = wd(11, 'squeezed'),
    funnel = wd(11, 'funnel'),
    rises = wd(11, 'rises'),
    fifteen = wd(11, 'fifteen'),
    that = wd(11, 'That'),
    five = wd(11, 'five'),
    house = wd(11, 'house'),
    twice = wd(11, 'twice');
  const cut = bay - 0.5;
  if (t < cut) {
    const v = fly(t, [[L(11) - 0.4, 700, 520, 1.12], [shape, 760, 540, 1.1], [wd(11, 'Far'), 980, 640, 1.3], [less, 1020, 650, 1.42], [cut, 1030, 650, 1.46]]);
    const lv = kf(t, [[wd(11, 'Far') - 0.2, 0], [less + 0.6, 1], [cut, 1]]) * 105 + sn(t, 2.4) * 8;
    return (
      <g>
        <Paint />
        <Place id="openocean" v={v} d={1}>
          <Pole x={1020} y={860} />
          {/* the sea at the pole: it climbs less than a metre */}
          <rect x={1006} y={848 - lv} width={28} height={12 + lv} fill="#1f6fa8" opacity={0.6} />
          <ellipse cx={1020} cy={848 - lv} rx={70 + 6 * sn(t, 1.2)} ry={14} fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.85} />
          <ellipse cx={1020} cy={848 - lv} rx={110 + 10 * sn(t, 1.6)} ry={22} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.4} />
          {t > less - 0.2 && (
            <g opacity={pr(t, less - 0.2, less + 0.2)} stroke={INK} strokeLinecap="round">
              <path d={`M1078 848V${848 - lv}`} strokeWidth={14} />
              <path d={`M1078 848V${848 - lv}`} stroke={GOLD} strokeWidth={7} />
              <path d="M1064 848H1092" strokeWidth={6} />
            </g>
          )}
          {/* a little boat riding the swell */}
          <g transform={`translate(${560 + (t - L(11)) * 30} ${720 + sn(t, 2.4, 0.2) * 8}) rotate(${sn(t, 2.4) * 5})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
            <path d="M-70 -10H70L50 20H-50Z" fill={CORAL} />
            <path d="M0 -12V-110L54 -20Z" fill="#ffffff" />
            <path d="M-4 -12V-90L-44 -20Z" fill="#ffd23a" />
          </g>
          <Sparkle t={t} y0={620} y1={1060} n={50} o={0.5} />
        </Place>
        <Pop t={t} a={less - 0.1} x={1080} y={170} s={100} c={GOLD}>
          less than 1 metre
        </Pop>
      </g>
    );
  }
  // the Bay of Fundy: water climbs the pier, a house of five floors beside it (1 floor = 3 m = 94 px)
  const FL = 94,
    base = 870;
  const fl = kf(t, [[rises, 0], [wd(11, 'metres') + 0.2, 1.2], [that, 1.6], [five, 2.6], [wd(11, 'floors'), 3.8], [house, 5], [LE(11) + 1, 5]]);
  const lvl = base - fl * FL;
  const showHouse = t > funnel + 0.3;
  const v = showHouse
    ? fly(t, [[funnel + 0.3, 760, 640, 1.18], [that, 640, 600, 1.12], [house, 580, 560, 1.06], [LE(11) + 0.6, 570, 560, 1.08]])
    : fly(t, [[cut, 1000, 640, 1.4], [sq, 900, 620, 1.2], [funnel + 0.3, 760, 640, 1.18]]);
  const hx = 660,
    hp = (i: number) => (showHouse ? popIn(t, funnel + 0.3 + i * 0.12) : 0);
  return (
    <g>
      <Paint />
      <Place id="fundy" v={v} d={1}>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#ffe0c8" opacity={0.12} style={{mixBlendMode: 'screen'}} />
        {/* the house: five floors */}
        {[0, 1, 2, 3, 4].map((i) => {
          const p = hp(i);
          if (p <= 0) return null;
          const y0 = base - (i + 1) * FL;
          const wet = lvl < y0 + FL * 0.6;
          return (
            <g key={i} transform={`translate(${hx} ${y0 + FL}) scale(1 ${p}) translate(${-hx} ${-(y0 + FL)})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
              <rect x={hx - 110} y={y0} width={220} height={FL} fill="url(#pHouse)" />
              {[-55, 55].map((d) => (
                <g key={d}>
                  <rect x={hx + d - 30} y={y0 + 18} width={60} height={50} rx={6} fill="#bfe8ff" />
                  <g transform={`translate(${hx + d} ${y0 + 66})`}>
                    <rect x={-14} y={-14} width={28} height={16} rx={3} fill={CORAL} strokeWidth={3} />
                    {[-1, 0, 1].map((k) => (
                      <ellipse key={k} cx={k * 9} cy={-22 - (k ? 0 : 6) - (wet ? 6 : 0)} rx={6} ry={11} fill="#5fc070" strokeWidth={2} transform={`rotate(${k * (wet ? 50 : 24)} ${k * 9} -16)`} />
                    ))}
                    {wet && (
                      <g strokeWidth={2}>
                        <circle cx={-4} cy={-30} r={3.5} fill="#ffffff" />
                        <circle cx={6} cy={-30} r={3.5} fill="#ffffff" />
                      </g>
                    )}
                  </g>
                </g>
              ))}
            </g>
          );
        })}
        {showHouse && <path d={`M${hx - 130} ${base - 5 * FL}L${hx} ${base - 5 * FL - 80 * hp(4)}L${hx + 130} ${base - 5 * FL}Z`} fill={CORAL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
        {/* the water of the bay */}
        {fl > 0 && (
          <g>
            <path d={`M-200 ${lvl}${[...Array(26)].map((_, i) => `q45 ${(-10 - 5 * sn(t, 1.1, i * 0.2)).toFixed(1)} 90 0`).join('')}V1300H-200Z`} fill="url(#pBay)" />
            <path d={`M-200 ${lvl}${[...Array(26)].map((_, i) => `q45 ${(-10 - 5 * sn(t, 1.1, i * 0.2)).toFixed(1)} 90 0`).join('')}`} stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.85} />
            <Sparkle t={t} y0={lvl + 20} y1={1080} n={40} o={0.45} />
          </g>
        )}
        {showHouse && (
          <g transform={`translate(${hx + 190} 0)`} opacity={pr(t, rises, rises + 0.4)} stroke={INK} strokeLinecap="round">
            <path d={`M0 ${base}V${base - 5 * FL}`} strokeWidth={14} />
            <path d={`M0 ${base}V${base - 5 * FL}`} stroke="#ffffff" strokeWidth={7} />
            <path d={`M-22 ${base - 5 * FL}H22M-22 ${base}H22`} strokeWidth={8} />
          </g>
        )}
      </Place>
      {/* the funnel, seen from above */}
      {t > sq - 0.3 && t < fifteen && (
        <g transform={`translate(1520 330) scale(${popIn(t, sq - 0.3, 0.4) * (1 - pr(t, fifteen - 0.3, fifteen))})`}>
          <circle r={232} fill="#ffffff" stroke={INK} strokeWidth={6} />
          <circle r={220} fill="#d8b48a" />
          <path d="M-220 -150L200 -30Q230 0 200 30L-220 150Z" fill="#3aa6b4" />
          <path d="M-220 -150L200 -30Q230 0 200 30L-220 150" fill="none" stroke="#8a4a2a" strokeWidth={10} />
          {[0, 1, 2].map((i) => {
            const q = wrap((t - sq) * 0.8 + i / 3, 1),
              x = mix(-170, 150, q),
              w = mix(120, 20, q);
            return <path key={i} d={`M${x} ${-w}Q${x + 30} 0 ${x} ${w}`} stroke="#ffffff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />;
          })}
          <Glow x={170} y={0} r={80} c="#bff7ff" o={0.4 + 0.3 * pr(t, funnel, funnel + 0.5)} />
        </g>
      )}
      <Pop t={t} a={bay} b={sq - 0.1} x={1100} y={170} s={84} c="#ffffff">
        Bay of Fundy, Canada
      </Pop>
      <Pop t={t} a={fifteen} b={that - 0.1} x={1100} y={170} s={120} c={GOLD}>
        15 m
      </Pop>
      <Pop t={t} a={five} b={twice - 0.1} x={1240} y={170} s={100} c={GOLD}>
        5 floors
      </Pop>
      <Pop t={t} a={twice} x={1240} y={170} s={100} c="#ffffff">
        twice a day
      </Pop>
    </g>
  );
};

/* 12  Fishermen know all this by heart ... And now, so do weddings. */
const S12: React.FC<T> = ({t}) => {
  const fish = wd(12, 'Fishermen'),
    ships = wd(12, 'Ships'),
    some = wd(12, 'Some'),
    run = wd(12, 'run'),
    now = wd(12, 'now'),
    wed = wd(12, 'weddings');
  const cutN = now - 0.45;
  const v = knock(
    fly(t, [[L(12) - 0.4, 520, 640, 1.42], [wd(12, 'heart'), 600, 620, 1.36], [ships - 0.2, 900, 500, 1.2], [ships + 0.5, 1340, 360, 1.55], [some - 0.2, 1360, 370, 1.55], [some + 0.5, 1200, 400, 1.4], [cutN, 1100, 440, 1.26], [cutN + 0.5, 820, 620, 1.2], [LE(12) + 0.6, 860, 640, 1.26]]),
    t, wed, 14);
  const rise = pr(t, ships, some, eio),
    lit = pr(t, run - 0.2, run + 0.2);
  const shipX = mix(1500, 1330, pr(t, wd(12, 'it') + 0.1, some + 0.2, eio));
  return (
    <g>
      <Paint />
      <Place id="harbour" v={v} d={1}>
        <Sparkle t={t} y0={300} y1={700} x0={500} x1={1900} n={50} o={0.5} />
        {/* the tide board */}
        <g transform="translate(330 780) rotate(-3)" stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <ellipse cx={10} cy={6} rx={150} ry={14} fill="#3a3a3a" opacity={0.25} stroke="none" />
          <path d="M-100 0L-70 -300M100 0L70 -300" stroke="#8a5a38" strokeWidth={14} />
          <rect x={-150} y={-330} width={300} height={220} rx={14} fill="#2c4a44" />
          <rect x={-150} y={-330} width={300} height={220} rx={14} fill="none" stroke="#b07a40" strokeWidth={12} />
          <Txt x={0} y={-270} s={34} c="#ffffff">
            TIDES
          </Txt>
          <Txt x={0} y={-212} s={36} c="#bff7ff">
            HIGH 7:50
          </Txt>
          <Txt x={0} y={-160} s={36} c="#ffd9a0">
            LOW 1:40
          </Txt>
        </g>
        {/* marks of the tide on the far quay wall */}
        <g transform="translate(1000 418)">
          <rect x={-90} y={-12 - rise * 22} width={180} height={34 + rise * 22} fill="#3aa6b4" opacity={0.55} />
          <path d={`M-90 ${-12 - rise * 22}H90`} stroke="#ffffff" strokeWidth={4} />
        </g>
        {/* a big ship waiting at the harbour mouth */}
        <g transform={`translate(${shipX} ${296 - rise * 6 + sn(t, 3) * 2}) scale(0.36)`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <path d="M-220 0H220L180 70H-190Z" fill="#ffffff" />
          <path d="M-210 20H210" stroke={CORAL} strokeWidth={14} />
          <rect x={-120} y={-80} width={180} height={80} rx={8} fill="#ffffff" />
          {[-90, -40, 10].map((q) => (
            <rect key={q} x={q} y={-60} width={30} height={26} rx={4} fill="#bfe8ff" strokeWidth={4} />
          ))}
          <rect x={80} y={-130} width={50} height={130} fill={CORAL} />
          <rect x={80} y={-130} width={50} height={26} fill={INK} />
          {t < some &&
            [0, 1, 2].map((i) => {
              const q = wrap(t * 0.5 + i / 3, 1);
              return (
                <Txt key={i} x={150 + q * 60} y={-150 - q * 110} s={40 + q * 30} c={INK} o={Math.sin(q * Math.PI) * (1 - rise)}>
                  z
                </Txt>
              );
            })}
        </g>
        {/* a tidal power station across the mouth: the turbine spins as the sea pushes through */}
        {t > some - 0.4 && (
          <g transform={`translate(1395 352) scale(${0.6 * popIn(t, some - 0.4, 0.4)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <rect x={-260} y={-60} width={520} height={110} rx={10} fill="#e9e2d2" />
            <rect x={-260} y={-60} width={520} height={20} fill="#cfc4ae" />
            <circle cx={0} cy={0} r={46} fill="#1d4a5e" />
            <g transform={`rotate(${(t - some) * 520})`}>
              {[0, 120, 240].map((a) => (
                <path key={a} d="M0 0Q14 -20 0 -40Q-10 -20 0 0Z" fill={GOLD} transform={`rotate(${a})`} strokeWidth={3} />
              ))}
            </g>
            {[0, 1, 2].map((i) => {
              const q = wrap(t * 1.2 + i / 3, 1);
              return <path key={i} d={`M${-220 + q * 160} ${30}h50l-14 -12M${-220 + q * 160 + 50} 30l-14 12`} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />;
            })}
            <path d="M0 -60V-150H150" fill="none" stroke={INK} strokeWidth={6} />
          </g>
        )}
        {/* the quay lights come on */}
        {[...Array(7)].map((_, i) => {
          const x = 730 + i * 70,
            y = 330;
          return (
            <g key={i}>
              <path d={`M${x} ${y + 8}V${y + 36}`} stroke={INK} strokeWidth={4} />
              {lit > 0 && <Glow x={x} y={y} r={46} c="#ffe08a" o={lit * (0.8 + 0.2 * sn(t, 1.3, i * 0.2))} />}
              <circle cx={x} cy={y} r={9} fill={lit > 0.5 ? '#fff6c8' : '#e8e8e8'} stroke={INK} strokeWidth={3} />
            </g>
          );
        })}
        {t > cutN && (
          <g>
            <Naaz t={t} id="command" x={560} y={1120} gh={760} mood={t > wed ? 'laugh' : 'happy2'} lx={0.8} a={sn(t, 2.4) * 1.5} />
          </g>
        )}
      </Place>
      <Poof t={t} a={wed} x={1390} y={690} r={120} n={9} c="#c9f7d2" />
      {t > cutN && (
        <g transform={`translate(1240 560) rotate(${-4 + sn(t, 3) * 1.2}) scale(${popIn(t, cutN + 0.1, 0.45)})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <rect x={-280} y={-180} width={560} height={360} rx={22} fill="#3a5a7a" opacity={0.25} transform="translate(14 16)" stroke="none" />
          <rect x={-280} y={-180} width={560} height={360} rx={22} fill="#fffaf0" />
          <rect x={-254} y={-154} width={508} height={308} rx={12} fill="none" stroke={CORAL} strokeWidth={4} />
          <circle cx={-28} cy={-96} r={34} fill="none" stroke="url(#pBrass)" strokeWidth={10} />
          <circle cx={28} cy={-96} r={34} fill="none" stroke="url(#pBrass)" strokeWidth={10} />
          <Txt x={0} y={4} s={44} c={CORAL}>
            WEDDING
          </Txt>
          <Txt x={0} y={78} s={64} c={INK}>
            1:30 PM
          </Txt>
          {t > wed - 0.1 && (
            <g transform={`translate(120 200) rotate(-12) scale(${mix(1.8, 1, pr(t, wed - 0.1, wed + 0.1))})`} opacity={pr(t, wed - 0.1, wed)}>
              <rect x={-150} y={-40} width={300} height={80} rx={12} fill="#effff2" stroke="#2ea85a" strokeWidth={8} />
              <Txt x={0} y={14} s={40} c="#2ea85a">
                LOW TIDE
              </Txt>
            </g>
          )}
        </g>
      )}
      <Pop t={t} a={ships} b={some - 0.1} x={960} y={150} s={96} c="#ffffff">
        ships wait for it
      </Pop>
      <Pop t={t} a={run - 0.2} b={cutN} x={960} y={150} s={96} c={GOLD}>
        tidal power
      </Pop>
    </g>
  );
};

/* the wedding at low tide: where everything stands on the lowtide painting */
const LT = {x0: 900, y0: 1110, x1: 1010, y1: 520, w0: 230, w1: 50};
const LAX = (y: number) => mix(LT.x1, LT.x0, (y - LT.y1) / (LT.y0 - LT.y1));
/** guests seen from behind: hats, turbans and buns on the chairs */
const Guests: React.FC<{t: number; far: number; near: number; rows?: number; per?: number}> = ({t, far, near, rows = 5, per = 5}) => (
  <g>
    {[...Array(rows)].map((_, rr) => {
      const r = rows - 1 - rr,
        q = r / (rows - 1),
        y = mix(near, far, Math.pow(q, 0.8)),
        s = mix(1.45, 0.62, q),
        ax = LAX(y);
      return [...Array(per * 2)].map((__, c) => {
        if (rnd(r * 17 + c * 3) < 0.35) return null;
        const side = c < per ? -1 : 1,
          k = c < per ? per - 1 - c : c - per,
          x = ax + side * (78 * s + k * 92 * s),
          kind = Math.floor(rnd(r * 7 + c * 11) * 4),
          col = [CORAL, '#ffd23a', '#2ec4c6', '#ff8fa3', '#7b6dff'][Math.floor(rnd(r * 3 + c) * 5)];
        return (
          <g key={r * 40 + c} transform={`translate(${x} ${y - 112 * s + sn(t, 2.6, rnd(r + c)) * 2}) scale(${s})`} stroke={INK} strokeWidth={2.4 / s} strokeLinejoin="round">
            <path d="M-32 40Q-34 4 -14 0H14Q34 4 32 40Z" fill={col} />
            <rect x={-8} y={-8} width={16} height={12} fill="#c98a5c" strokeWidth={0} />
            <ellipse cx={-19} cy={-20} rx={4} ry={6} fill="#c98a5c" />
            <ellipse cx={19} cy={-20} rx={4} ry={6} fill="#c98a5c" />
            <circle cy={-22} r={19} fill="#2a2440" />
            <path d="M-10 -34Q0 -40 10 -34" stroke="#6a6290" strokeWidth={3} fill="none" />
            {kind === 0 && <path d="M-22 -26Q-20 -50 0 -52Q22 -50 22 -26Q0 -34 -22 -26Z" fill={col} />}
            {kind === 1 && <circle cx={0} cy={-44} r={12} fill="#1b1d30" />}
            {kind === 1 && <circle cx={10} cy={-46} r={5} fill="#ffffff" />}
            {kind === 2 && <ellipse cx={0} cy={-36} rx={34} ry={9} fill="#f7e2b0" />}
          </g>
        );
      });
    })}
  </g>
);

/* 13  So the next day, at half past one ... and behaved beautifully. */
const S13: React.FC<T> = ({t}) => {
  const half = wd(13, 'half'),
    sand = wd(13, 'sand'),
    shine = wd(13, 'shining'),
    sea = wd(13, 'sea'),
    back = wd(13, 'back'),
    beh = wd(13, 'behaved');
  const v = fly(t, [[L(13) - 0.4, 960, 300, 1.3], [half, 960, 520, 1.06], [sand, 920, 640, 1.1], [shine, 1040, 760, 1.32], [sea - 0.2, 1000, 600, 1.2], [back, 920, 380, 1.5], [LE(13) + 0.6, 920, 390, 1.56]]);
  const scene = (
    <g>
      <Carpet {...LT} u={1} />
      <Arch t={t} x={LT.x1} y={LT.y1 + 2} s={0.55} />
      <Rows show={() => 1} aisle={LAX} far={590} near={1050} />
      <Guests t={t} far={590} near={1050} />
    </g>
  );
  return (
    <g>
      <Paint />
      <Place id="lowtide" v={v} d={1}>
        <Sparkle t={t} y0={440} y1={1000} n={70} o={0.55 + 0.3 * pr(t, shine - 0.3, shine + 0.3)} />
        {/* the wet sand is a mirror */}
        <g transform="translate(0 1180) scale(1 -0.18)" opacity={0.22}>
          {scene}
        </g>
        {scene}
        <Naaz t={t} id="relax" x={430} y={1100} gh={720} mood={t > beh ? 'happy' : 'happy2'} lx={0.8} ly={t > sea ? -0.5 : 0} a={sn(t, 3.2) * 0.8} />
        <SeaFace t={t} x={1100} y={318} s={0.32} mood={t > beh ? 'proud' : 'polite'} lx={-0.4} ly={0.5} hump={0.8} o={pr(t, sea - 0.3, sea + 0.2)} />
        {t > beh &&
          [0, 1, 2].map((i) => {
            const q = wrap((t - beh) * 0.6 + i / 3, 1);
            return <path key={i} d="M0 6C-14 -6 -10 -18 0 -10C10 -18 14 -6 0 6Z" fill={CORAL} transform={`translate(${1100 + (i - 1) * 40 + q * 10} ${250 - q * 70}) scale(${1.4 * Math.sin(q * Math.PI)})`} />;
          })}
      </Place>
      <Motes t={t} n={26} c="#fff6d0" o={0.6} r={3.4} />
      <g transform={`translate(1700 190) scale(${popIn(t, half - 0.2) * (1 - pr(t, sea - 0.5, sea - 0.2))})`}>
        <Clock x={0} y={0} r={88} h={13.5} />
      </g>
    </g>
  );
};

/* 14  And at ten to eight ... It had brought back the cake. */
const S14: React.FC<T> = ({t}) => {
  const ten = wd(14, 'ten'),
    clear = wd(14, 'clearing'),
    came = wd(14, 'came'),
    beachW = wd(14, 'beach'),
    exactly = wd(14, 'Exactly'),
    time = wd(14, 'time'),
    brought = wd(14, 'brought'),
    cake = wd(14, 'cake');
  const v = fly(t, [[L(14) - 0.4, 1100, 620, 1.2], [came, 1050, 700, 1.3], [exactly, 1150, 700, 1.36], [brought, 1000, 760, 1.42], [cake + 0.4, 960, 760, 1.48], [LE(14) + 2.5, 960, 700, 1.24], [LE(14) + 7, 960, 680, 1.16]]);
  const adv = pr(t, came - 0.3, beachW + 0.5, eio);
  const front = (x: number) => shore(x) + 30 + adv * 150 * cl((x - 300) / 700);
  const NX = 820,
    NY = 1010,
    GH = 560;
  const ride = pr(t, brought - 0.9, brought - 0.4, back),
    ck = pr(t, brought + 0.1, cake + 0.15, eio);
  const cx = mix(1330, NX + 230, ck),
    cy = mix(690 + sn(t, 2.6) * 5 + (1 - ride) * 60, NY - 6, ck);
  return (
    <g>
      <Paint />
      <Place id="beach" v={v} d={1}>
        <Sparkle t={t} y0={560} y1={800} x0={900} x1={1920} n={44} o={0.55} />
        {/* stacks of chairs, the arch, the lanterns: clearing up */}
        {[0, 1].map((k) => (
          <g key={k}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Chair key={i} x={260 + k * 170} y={930 - i * 18 - (k ? 10 : 0)} s={0.9} />
            ))}
          </g>
        ))}
        <Arch t={t} x={565} y={655} s={0.72} />
        <Bunting t={t} a={[120, 360]} b={[520, 440]} sag={30} n={8} lights={1} />
        <Flood t={t} front={front} top={600} />
        <SeaFace t={t} x={1330} y={760} s={0.62} mood={t > time ? 'proud' : 'polite'} lx={-0.7} ly={0.3} watch={pr(t, exactly - 0.2, exactly + 0.4, back) * (1 - pr(t, brought - 0.3, brought))} o={pr(t, came, came + 0.6)} />
        {t > brought - 0.9 && <g opacity={cl(ride * 2)}><Cake t={t} x={cx} y={cy} s={0.42 * (0.6 + 0.4 * ride)} a={ck < 1 ? sn(t, 2.2) * 4 : 0} sail={1 - pr(t, cake + 0.4, cake + 1.2)} salute={t > cake ? 1 : 0} burnt={1} salt={1} /></g>}
        <Naaz t={t} id="twirl" x={NX} y={NY + Math.abs(sn(t, 1.2)) * -10} gh={GH} mood={t > cake ? 'laugh' : 'happy2'} lx={0.6} a={sn(t, 2.4) * 4} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Glow x={1600 + i * 120} y={980 - i * 30} r={90} c="#ffd27a" o={0.6 + 0.1 * sn(t, 1.4, i * 0.3)} />
            <g transform={`translate(${1600 + i * 120} ${1010 - i * 30})`} stroke={INK} strokeWidth={3}>
              <rect x={-22} y={-80} width={44} height={80} rx={8} fill="#fff1c0" />
              <path d="M-26 -80H26L16 -98H-16Z" fill="url(#pBrass)" />
              <ellipse cx={0} cy={-40} rx={9} ry={14 + sn(t, 0.3, i) * 2} fill="#ffb02e" stroke="none" />
            </g>
          </g>
        ))}
      </Place>
      <rect width={1920} height={1080} fill="#ffa860" opacity={0.2} style={{mixBlendMode: 'multiply'}} />
      <rect width={1920} height={1080} fill="#ffc6d8" opacity={0.14} style={{mixBlendMode: 'screen'}} />
      <Motes t={t} n={30} c="#fff0c0" o={0.7} r={3.6} />
      <g transform={`translate(1700 190) scale(${popIn(t, ten - 0.2) * (1 - pr(t, clear, clear + 0.3))})`}>
        <Clock x={0} y={0} r={88} h={19 + 50 / 60} />
      </g>
      <Pop t={t} a={exactly} b={brought - 0.2} x={1250} y={140} s={84} c={GOLD}>
        exactly on time
      </Pop>
      <Confetti t={t} a={cake + 0.1} x={960} y={420} n={90} v={1600} life={3.6} />
      <Recap
        t={t}
        a={LE(14) + 2.2}
        rows={[
          'The Moon pulls the near side hardest.',
          'Two bulges: facing the Moon, and opposite.',
          'The Earth turns through both: 2 tides a day.',
          'High tides come about 12 h 25 min apart.',
          'In line: spring tides. At right angles: neap.',
        ]}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, from: ['#2ec4c6', 960, 700]},
  {C: S3, k: 'dis'},
  {C: S4, k: 'cut'},
  {C: S5, k: 'dis'},
  {C: S6, k: 'zoom'},
  {C: S7, k: 'dis'},
  {C: S8, from: ['#ffd23a', 960, 540]},
  {C: S9, from: ['#64b4ff', 960, 540]},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#2f8fc0', 960, 540]},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#ffd23a', 960, 540]},
  {C: S14, k: 'dis'},
];
