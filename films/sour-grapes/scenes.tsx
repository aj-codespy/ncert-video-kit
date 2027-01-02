// "Why Did the Grapes Suddenly Become Sour?"  One scene per line of script.txt.
import React from 'react';
import {sweat, Confetti, CoinBurst, GOLD, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Rays, Roll, Spark, Sparks, Streaks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Bow, Card, Lift, ClockFace, Curve, Fox, Gavel, Glint, GrapeTower, Grapes, Halo, INK, Itch, Jutti, MARI, Meher, MumFrame, NAVY, Note, PINK, Paint, Peg, Petals, ROYAL, Sandal, Scale, Shadow, ShoeBox, Spool, Stack, Thought, Weight, fade, mAt, popIn} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** a jump: 0..1 along the way, height h */
const arc = (p: number, h: number) => 4 * h * p * (1 - p);

/* the warm light of the paintings: a few slow shafts from the upper left */
const Shafts: React.FC<{t: number; o?: number; x?: number}> = ({t, o = 0.12, x = 0}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {[0, 1, 2].map((i) => (
      <polygon key={i} points={`${x + 120 + i * 420 + sn(t, 9, i * 0.3) * 40},-20 ${x + 300 + i * 420 + sn(t, 9, i * 0.3) * 40},-20 ${x + 900 + i * 460},1100 ${x + 600 + i * 460},1100`} fill="#fff1c8" opacity={o * (0.8 + 0.2 * sn(t, 4, i * 0.4))} />
    ))}
  </g>
);

/* wedding fireworks: bursts that bloom and fade, again and again (a function of t only) */
const Fireworks: React.FC<{t: number; spots: [number, number, string][]; every?: number; R?: number}> = ({t, spots, every = 1.5, R = 90}) => (
  <g strokeLinecap="round">
    {spots.map(([x, y, c], i) => {
      const p = (((t + i * (every / spots.length)) % every) + every) % every / every;
      const r = R * eo(cl(p * 1.4)),
        o = 1 - cl((p - 0.35) / 0.65);
      return (
        <g key={i} opacity={o}>
          <circle cx={x} cy={y} r={r * 0.5} fill={c} opacity={0.25 * (1 - p)} />
          {[...Array(12)].map((_, k) => {
            const g = (k / 12) * Math.PI * 2 + i;
            return <path key={k} d={`M${x + Math.cos(g) * r * 0.55} ${y + Math.sin(g) * r * 0.55 + p * 20}L${x + Math.cos(g) * r} ${y + Math.sin(g) * r + p * 30}`} stroke={c} strokeWidth={7} />;
          })}
          {[...Array(12)].map((_, k) => {
            const g = (k / 12) * Math.PI * 2 + i + 0.26;
            return <circle key={'d' + k} cx={x + Math.cos(g) * r * 0.8} cy={y + Math.sin(g) * r * 0.8 + p * 40} r={4} fill="#fffbe8" />;
          })}
        </g>
      );
    })}
  </g>
);

/* ===== 0  For two and a half thousand years, the fox has been called a liar ... The fox had no idea. ===== */
const DX = 1410; // the dock stands on the right, in front of the rail
const Dock: React.FC<{front?: boolean}> = ({front}) =>
  front ? (
    <g strokeLinejoin="round">
      <path d={`M${DX - 250} 870H${DX + 250}V1120H${DX - 250}Z`} fill="url(#gWood)" stroke={INK} strokeWidth={7} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={DX - 222 + i * 113} y={900} width={95} height={190} rx={10} fill="#8a4a1e" stroke={INK} strokeWidth={4} opacity=".8" />
      ))}
      <rect x={DX - 268} y={848} width={536} height={32} rx={12} fill="url(#gGold)" stroke={INK} strokeWidth={6} />
      <rect x={DX - 250} y={855} width={300} height={7} rx={3} fill="#fff6c0" opacity=".8" />
      {[-1, 1].map((d) => (
        <circle key={d} cx={DX + d * 268} cy={840} r={22} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
      ))}
    </g>
  ) : (
    <path d={`M${DX - 240} 870L${DX - 200} 800H${DX + 220}L${DX + 240} 870Z`} fill="#6e3714" stroke={INK} strokeWidth={6} />
  );
const S0: React.FC<T> = ({t}) => {
  const liar = wd(0, 'liar'),
    fair = wd(0, 'fair'),
    notR = wd(0, 'Not'),
    truth = wd(0, 'truth'),
    idea = wd(0, 'idea'),
    had = wd(0, 'had');
  const v = knock(
    fly(t, [
      [0, 1340, 650, 1.45],
      [1.6, 1320, 640, 1.4],
      [liar - 0.35, 1250, 620, 1.3],
      [liar + 0.3, 1100, 580, 1.12],
      [notR, 1260, 680, 1.36],
      [truth, 1300, 700, 1.5],
      [LE(0) + 0.8, 1330, 690, 1.58],
    ]),
    t,
    liar + 0.08,
    18,
  );
  const tilt = pr(t, idea - 0.1, idea + 0.6) * 2.5;
  const slam = t < liar ? -28 * pr(t, liar - 0.8, liar - 0.15) : t < liar + 0.08 ? mix(-50, 0, (t - liar) / 0.08) : -pr(t, liar + 0.6, liar + 1.2) * 12 - (t > fair ? Math.abs(sn(t - fair, 1.1)) * 6 : 0);
  const jp = cl((t - 0.3) / 1.1);
  const lift = pr(t, notR, notR + 0.5) * 8 + pr(t, idea, idea + 0.6, back) * 8;
  const sweet = t > truth - 0.1 && t < had;
  const [hx, hy] = mAt('fox_walk', DX, 955, 330, 220, 40);
  return (
    <g>
      <Paint />
      <g transform={`rotate(${tilt} 960 540)`}>
        <Place id="court" v={v} d={1}>
          <Glow x={960} y={300} r={520} c="#fff4d0" o={0.35} />
          <Gavel t={t} x={1000} y={606} a={slam} s={0.8} mood={t > idea ? 'shock' : t > liar ? 'sly' : 'calm'} />
          <Poof t={t} a={liar + 0.06} x={960} y={650} r={120} c="#fff0cc" />
          <Dock />
          {t < 1.4 ? <Fox t={t} id="fox_jump" x={mix(2150, DX + 30, jp)} y={900 - arc(jp, 260)} h={330} flip a={mix(-20, 20, jp)} /> : <Fox t={t} x={DX} y={955 - pr(t, 1.4, 1.6, back) * 6} h={330} nose={-lift} />}
          <Dock front />
          <Halo t={t} x={hx} y={hy - 30} on={popIn(t, idea, 0.5) * (1 - 0.6 * blinkHalo(t))} s={0.65} />
          {t > truth - 0.1 && (
            <Thought t={t} x={1650} y={540} w={330} h={240} s={popIn(t, truth - 0.1, 0.4)} tail={[-250, 170]} seed={2}>
              <Grapes t={t} x={0} y={-10} s={0.9} tone={sweet ? 0 : 1} face={sweet ? 'happy' : 'sour'} />
            </Thought>
          )}
          <Poof t={t} a={had + 0.1} x={1650} y={540} r={150} c="#ffffff" />
        </Place>
      </g>
      <Motes t={t} n={34} c="#fff0c8" o={0.6} r={3.6} />
      <Shafts t={t} o={0.1} x={-200} />
      <Pop t={t} a={liar} b={notR - 0.1} x={620} y={200} s={130} c="#ff5a5a" edge="#fffaf0" r={-4}>
        LIAR?
      </Pop>
      <Pop t={t} a={idea} x={640} y={210} s={100} c={GOLD} edge={NAVY} r={-3}>
        no idea!
      </Pop>
    </g>
  );
};
const blinkHalo = (t: number) => (Math.floor(t * 3) % 5 === 0 ? 1 : 0);

/* ===== 1  The story goes like this. He jumped ... So who was he fooling? ===== */
const S1: React.FC<T> = ({t}) => {
  const j1 = wd(1, 'jumped'),
    miss = wd(1, 'missed'),
    j2 = wd(1, 'again') - 0.15,
    walk = wd(1, 'walked'),
    sour = wd(1, 'sour'),
    home = wd(1, 'home'),
    bel = wd(1, 'believed'),
    fool = wd(1, 'fooling');
  const v = fly(t, [
    [L(1) - 0.4, 1250, 560, 1.06],
    [j1, 1380, 540, 1.04],
    [j2 + 0.6, 1400, 530, 1.05],
    [walk + 0.3, 1100, 600, 1.06],
    [sour + 0.4, 800, 640, 1.15],
    [home - 0.2, 600, 560, 1.1],
    [bel, 300, 380, 1.45],
    [fool - 0.5, 320, 380, 1.45],
    [fool + 0.2, 1500, 400, 1.3],
    [LE(1) + 0.8, 1560, 420, 1.36],
  ]);
  // the fox: crouch, jump, land, jump higher, land, walk off left
  const p1 = cl((t - j1) / 1.15),
    p2 = cl((t - j2) / 1.3);
  let el: any;
  const G = 990;
  if (t < j1) el = <Fox t={t} x={1450} y={G} h={300} flip nose={-4 + sn(t, 1.3) * 3} />;
  else if (t < j1 + 1.15) el = <Fox t={t} id="fox_jump" x={mix(1450, 1600, p1)} y={G - 140 - arc(p1, 300)} h={300} a={mix(-28, 30, p1)} />;
  else if (t < j2) el = <Fox t={t} x={1600} y={G} h={300} flip nose={10} a={sn(t, 0.5) * 2} />;
  else if (t < j2 + 1.3) el = <Fox t={t} id="fox_jump" x={mix(1600, 1700, p2)} y={G - 140 - arc(p2, 420)} h={300} a={mix(-32, 34, p2)} />;
  else if (t < walk) el = <Fox t={t} x={1700} y={G} h={300} flip nose={14} />;
  else {
    const wx = mix(1700, 260, pr(t, walk, home + 0.6, lin));
    el = <Fox t={t} x={wx} y={G - Math.abs(sn(t, 0.55)) * 8} h={mix(300, 120, pr(t, home - 0.4, home + 0.8))} nose={-10} />;
  }
  const fx = t < walk ? 0 : mix(1700, 260, pr(t, walk, home + 0.6, lin));
  const after = t > walk;
  const homeK = pr(t, home - 0.4, home + 0.8);
  // where the fox is when he reaches home: small, at the farmhouse door
  const hx = mix(fx, 190, homeK),
    hy = mix(G, 330, homeK);
  return (
    <g>
      <Paint />
      <Place id="vineyard" v={v} d={1}>
        {/* sunlight on the bunch */}
        <Glow x={1860} y={210} r={200} c="#fff2b0" o={0.45 + 0.15 * sn(t, 1.4)} />
        <Grapes t={t} x={1860} y={190} s={1.3} tone={0} face={t > j1 && t < walk ? 'happy' : null} n={4} />
        {t > j1 + 0.5 && t < j1 + 0.8 && <Poof t={t} a={j1 + 0.52} x={1760} y={470} r={70} c="#ffffff" />}
        {t > j2 + 0.6 && t < j2 + 0.95 && <Poof t={t} a={j2 + 0.62} x={1850} y={360} r={80} c="#ffffff" />}
        {/* a dust puff each landing */}
        <Poof t={t} a={j1 + 1.15} x={1600} y={G} r={110} c="#f3dcae" />
        <Poof t={t} a={j2 + 1.3} x={1700} y={G} r={120} c="#f3dcae" />
        <Shadow x={t < walk ? (t < j2 ? 1520 : 1650) : fx} y={G + 4} w={after ? 240 * (1 - homeK * 0.6) : 260} o={after && homeK > 0.9 ? 0 : 0.25} />
        {homeK < 0.98 ? el : <Fox t={t} x={190} y={330} h={70} nose={-12} />}
        {after && (
          <Thought t={t} x={(homeK > 0 ? hx : fx) + 40 + homeK * 40} y={(homeK > 0 ? hy : G) - 420 * (1 - homeK) - 150 * homeK} w={280 - homeK * 120} h={200 - homeK * 80} s={popIn(t, walk + 0.3, 0.4)} tail={[-60, 160 - homeK * 60]} seed={4}>
            <Grapes t={t} x={0} y={-6} s={0.8 - homeK * 0.35} tone={t > sour ? 1 : 0} face={t > sour ? 'sour' : null} n={3} />
          </Thought>
        )}
        {t > bel && <Halo t={t} x={hx + 6} y={hy - 92} on={popIn(t, bel, 0.4)} s={0.25} />}
      </Place>
      <Motes t={t} n={30} c="#fff7d0" o={0.55} r={3.4} />
      {t > sour - 0.05 && t < home && <Glint t={t} a={sour} x={proj(v, fx + 40, G - 420)[0]} y={proj(v, fx + 40, G - 420)[1]} r={70} />}
      <Pop t={t} a={sour} b={home - 0.2} x={760} y={200} s={110} c="#f2e93a" edge={NAVY} r={-5}>
        sour!
      </Pop>
      <Pop t={t} a={fool} x={1160} y={880} s={100} c="#ffffff" edge={NAVY} r={3}>
        fooling who?
      </Pop>
    </g>
  );
};

/* ===== 2  Tonight Meher is at her cousin's wedding ... Perfect, says Meher. ===== */
const S2: React.FC<T> = ({t}) => {
  const jai = wd(2, 'Jaipur'),
    gold = wd(2, 'gold'),
    bday = wd(2, 'birthday'),
    hurt = wd(2, 'hurt'),
    pun = wd(2, 'punishment'),
    perf = wd(2, 'Perfect');
  const MX = 1060,
    MY = 1030,
    MH = 760;
  const [tx, ty] = mAt('meher_proud', MX, MY, MH, 250, 1400),
    [ux, uy] = mAt('meher_proud', MX, MY, MH, 420, 1400);
  const [fx, fy] = mAt('meher_proud', MX, MY, MH, 312, 220);
  const wed = wd(2, 'wedding'),
    pal = wd(2, 'palace');
  const v = fly(t, [
    [L(2) - 0.4, 300, 360, 1.55],
    [wed, 320, 370, 1.5],
    [pal + 0.5, 820, 560, 1.06],
    [jai + 0.6, 900, 600, 1.04],
    [gold - 0.2, 960, 620, 1.1],
    [gold + 0.5, MX, 640, 1.28],
    [hurt, MX, 650, 1.3],
    [perf - 0.35, MX, 640, 1.3],
    [perf, fx, fy + 30, 1.58],
    [LE(2) + 0.8, fx, fy + 40, 1.6],
  ]);
  const squeeze = t > hurt ? 1 + 0.06 * Math.abs(sn(t, 0.5)) : 1;
  const mood = t > perf ? 'grin' : t > pun ? 'wince' : t > hurt ? 'shock' : t > bday ? 'calm' : 'happy';
  return (
    <g>
      <Paint />
      <Place id="suite" v={v} d={1}>
        <Glow x={250} y={420} r={500} c="#fff1c0" o={0.5 + 0.1 * sn(t, 3)} />
        {/* the sunset sparkles on the palace in the window; the wedding fireworks go up behind it */}
        <Sparks t={t} n={8} x={120} y={260} w={260} h={300} r={12} c="#fff7d8" />
        <clipPath id="suiteSky">
          <path d="M150 420V240Q156 176 206 152Q250 134 284 156Q312 180 322 240L330 300Q360 330 384 340V420Z" />
        </clipPath>
        <g clipPath="url(#suiteSky)">
          <Fireworks t={t} spots={[[212, 228, '#ff5aa5'], [262, 190, '#ffc93a'], [190, 312, '#5ab8ff'], [240, 268, '#ff8a3a']]} every={1.6} R={52} />
        </g>
        <Shadow x={MX - 40} y={MY + 4} w={420} />
        <Meher t={t} x={MX} y={MY} h={MH} mood={mood as any} lx={t > perf ? 0 : -0.3} sq={t > hurt && t < perf ? 0.006 * sn(t, 0.3) : 0} />
        {/* her toes in the new sandals peep out under the hem */}
        {t > gold && t < hurt && <Sparks t={t} n={6} x={tx - 120} y={ty - 90} w={ux - tx + 240} h={100} r={16} c="#fff6c0" />}
        <g transform={`translate(${tx} ${ty}) scale(${0.6 * squeeze} .6)`}>
          <Sandal t={t} x={-30} y={0} flip shine={t > gold ? 1 : 0} hurt={t > hurt ? 1 : 0} />
        </g>
        <g transform={`translate(${ux} ${uy}) scale(${0.6 * squeeze} .6)`}>
          <Sandal t={t} x={30} y={0} shine={t > gold ? 1 : 0} hurt={t > hurt ? 1 : 0} />
        </g>
        {/* the birthday envelope pours into the sandals */}
        {t > bday - 0.4 && t < hurt + 0.3 && (
          <g transform={`translate(${MX + 250} ${MY - 300 + (1 - popIn(t, bday - 0.4)) * -200}) rotate(${mix(0, 130, pr(t, bday, bday + 0.5))})`} opacity={1 - pr(t, hurt, hurt + 0.3)}>
            <path d="M-90 -60H90V60H-90Z" fill="#ff7ab0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <path d="M-90 -60L0 10L90 -60" fill="#ffa6cb" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <circle cy={6} r={20} fill={GOLD} stroke={INK} strokeWidth={4} />
          </g>
        )}
        <CoinBurst t={t} a={bday + 0.25} x={MX + 200} y={MY - 250} n={26} v={300} g={1700} up={0.1} r={20} seed={3} />
        {t > hurt && <Glow x={(tx + ux) / 2} y={ty - 10} r={160} c="#ff5a5a" o={0.35 + 0.2 * sn(t, 0.5)} />}
        <Glint t={t} a={perf + 0.15} x={fx + 18} y={fy + 50} r={26} />
        <Glint t={t} a={perf + 0.9} x={fx - 30} y={fy + 52} r={20} />
      </Place>
      <Motes t={t} n={30} c="#fff2d0" o={0.5} r={3.4} />
      <Shafts t={t} o={0.1} />
      <Pop t={t} a={jai} b={gold - 0.3} x={560} y={170} s={96} c="#ffffff" edge={PINK} r={-3}>
        Jaipur
      </Pop>
      <Pop t={t} a={pun} b={perf - 0.1} x={1370} y={250} s={110} c="#ff5a5a" edge="#fffaf0" r={-3}>
        OUCH
      </Pop>
      <Pop t={t} a={perf} x={1400} y={300} s={110} c={GOLD} edge={NAVY} r={4}>
        Perfect!
      </Pop>
    </g>
  );
};

/* the little marble-topped side table with gilded legs, where Mum's photo stands */
const Vanity: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cx={0} cy={102} rx={150} ry={14} fill="#6a2a3a" opacity=".22" />
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 118} 40Q${d * 140} 70 ${d * 112} 98L${d * 128} 100Q${d * 152} 70 ${d * 134} 40Z`} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
    ))}
    <path d="M-132 4H132V44Q0 60 -132 44Z" fill="#f4e6d0" stroke={INK} strokeWidth={5} />
    <path d="M-110 14H110" stroke="#d9a441" strokeWidth={4} />
    <circle cx={0} cy={30} r={8} fill="url(#gGold)" stroke={INK} strokeWidth={3} />
    <rect x={-150} y={-16} width={300} height={22} rx={9} fill="url(#gMarble)" stroke={INK} strokeWidth={5} />
    <path d="M-130 -9H40" stroke="#fff" strokeWidth={4} opacity=".8" strokeLinecap="round" />
  </g>
);

/* ===== 3  Her mother chose her dress ... she defends them like a lawyer. Why? ===== */
const S3: React.FC<T> = ({t}) => {
  const mum = wd(3, 'mother'),
    comp = wd(3, 'complained'),
    pink = wd(3, 'pink'),
    say = wd(3, 'say'),
    sand = wd(3, 'sandals'),
    def = wd(3, 'defends'),
    law = wd(3, 'lawyer'),
    why = wd(3, 'Why');
  const arg = t > sand + 0.15;
  const MX = 760,
    MY = 1010,
    MH = 720;
  const v = fly(t, [
    [L(3) - 0.4, 700, 620, 1.3],
    [mum + 0.6, 640, 640, 1.22],
    [pink, 760, 600, 1.12],
    [say, 860, 640, 1.12],
    [def, 900, 640, 1.18],
    [law, 960, 560, 1.32],
    [why, 900, 420, 1.5],
    [LE(3) + 0.8, 860, 380, 1.62],
  ]);
  const [hx, hy] = arg ? mAt('meher_argue', MX, MY, MH, 652, 180) : mAt('meher_proud', MX, MY, MH, 312, 182);
  // grumbles pile up through the day
  const grumble = (i: number) => {
    const a = comp + i * 0.45;
    if (t < a || t > sand) return null;
    const q = popIn(t, a, 0.3) * (1 - pr(t, sand - 0.3, sand));
    return (
      <g key={i} transform={`translate(${MX + [-270, 250, -310, 290][i] + sn(t, 2, i * 0.3) * 6} ${MY + [-700, -740, -540, -570][i]}) scale(${q}) rotate(${(rnd(i) - 0.5) * 20})`}>
        <path d="M-80 -46H80Q96 -46 96 -30V30Q96 46 80 46H10L-10 72L-16 46H-80Q-96 46 -96 30V-30Q-96 -46 -80 -46Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <Txt x={0} y={14} s={40} c={PINK}>
          {['#@!', 'ugh', 'PINK', '!!!'][i % 4]}
        </Txt>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Place id="suite" v={v} d={1}>
        <Glow x={945} y={520} r={340} c="#fff6dc" o={0.4} />
        {/* the dressing table with Mum's photo, by the chair */}
        <Vanity x={470} y={905} />
        <MumFrame x={470} y={804} s={0.62 * popIn(t, mum, 0.4)} a={-4 + sn(t, 3) * 1.5} />
        <Bow a={[MX - 120, MY - 360]} c={[620, 560]} b={[520, 700]} p={pr(t, mum + 0.2, mum + 0.8) * (1 - pr(t, comp + 1.6, comp + 2))} col={ROYAL} w={12} />
        <Shadow x={MX} y={MY + 4} w={380} />
        {arg ? (
          <Meher t={t} id="meher_argue" x={MX + 40} y={MY} h={MH} mood={t > law ? 'talk' : 'cross'} a={sn(t, 0.7) * 1.2} />
        ) : (
          <Meher t={t} x={MX} y={MY} h={MH} mood={t > comp ? 'cross' : 'calm'} lx={-0.6} a={t > comp ? sn(t, 0.9) * 1.5 : 0} />
        )}
        {[0, 1, 2, 3].map(grumble)}
        {/* pink, pinker, pinkest */}
        {t > pink - 0.1 && t < say + 0.2 && (
          <g transform={`translate(1330 640) scale(${popIn(t, pink - 0.1) * (1 - pr(t, say - 0.1, say + 0.2))})`}>
            {['#ff9ec6', '#ff5aa5', '#ff1e86'].map((c, i) => (
              <g key={i} transform={`translate(${(i - 1) * 178} ${i * -26}) rotate(${(i - 1) * 6})`}>
                <rect x={-82} y={-96} width={164} height={192} rx={16} fill="#fffaf0" stroke={INK} strokeWidth={5} />
                <rect x={-64} y={-78} width={128} height={104} rx={10} fill={c} />
                <Txt x={0} y={70} s={34} c={NAVY}>
                  {['pink', 'pinker', 'pinkest'][i]}
                </Txt>
              </g>
            ))}
          </g>
        )}
        {/* her sandals glow at the hem the moment anyone mentions them */}
        {t > say && (
          <g opacity={pr(t, say, say + 0.4)}>
            <Glow x={MX + 30} y={MY - 20} r={190} c="#fff0a0" o={0.7 + 0.2 * sn(t, 0.7)} />
            <Sparks t={t} n={7} x={MX - 140} y={MY - 120} w={330} h={140} r={18} c="#fff6c0" />
          </g>
        )}
        {t > why - 0.1 && (
          <g transform={`translate(${hx + 120} ${hy - 150}) rotate(${sn(t, 1.2) * 10}) scale(${popIn(t, why - 0.1)})`}>
            <Txt x={0} y={0} s={150} c={MARI}>
              ?
            </Txt>
          </g>
        )}
      </Place>
      <Motes t={t} n={26} c="#fff2d0" o={0.5} r={3.4} />
      <Pop t={t} a={sand} b={def - 0.05} x={1380} y={920} s={86} c="#ffffff" edge={NAVY} r={3}>
        the sandals?
      </Pop>
      <Pop t={t} a={law} b={why - 0.1} x={1260} y={210} s={104} c={GOLD} edge={NAVY} r={-4}>
        OBJECTION!
      </Pop>
    </g>
  );
};

/* ===== 4  Because two cognitions are fighting ... It feels like an itch in your head. ===== */
const S4: React.FC<T> = ({t}) => {
  const two = wd(4, 'two'),
    fight = wd(4, 'fighting'),
    grand = wd(4, 'grand'),
    choose = wd(4, 'choose'),
    fire = wd(4, 'fire'),
    leon = wd(4, 'Leon'),
    cog = wd(4, 'cognitive'),
    itch = wd(4, 'itch');
  const jit = t > itch - 0.05 ? Math.sin(t * 60) * 6 * (1 - pr(t, itch + 1.6, itch + 2.4)) : 0;
  const v = knock(
    fly(t, [
      [L(4) - 0.4, 960, 540, 1.5],
      [two + 0.5, 960, 540, 1.12],
      [grand, 900, 560, 1.1],
      [choose, 720, 520, 1.2],
      [fire, 1200, 520, 1.2],
      [leon - 0.1, 960, 560, 1.05],
      [cog, 960, 540, 1.08],
      [LE(4) + 0.8, 960, 520, 1.16],
    ]),
    t,
    fight,
    14,
  );
  const meet = pr(t, two, fight, eio);
  const bump = t > fight ? Math.max(0, Math.sin((t - fight) * 9)) * 40 * (1 - pr(t, fight + 1.5, grand + 0.3)) : 0;
  const lx = mix(260, 640, meet) - bump,
    rx = mix(1660, 1280, meet) + bump;
  const sep = pr(t, leon - 0.3, leon + 0.3);
  const L2 = mix(lx, 560, sep),
    R2 = mix(rx, 1360, sep);
  return (
    <g transform={`translate(${jit} ${jit * 0.5})`}>
      <Paint />
      <Place id="mind" v={v} d={0.6} />
      <Layer v={v} d={0.8}>
        <Sparks t={t} n={14} x={100} y={100} w={1700} h={800} r={14} c="#fffbe8" />
      </Layer>
      <Layer v={v}>
        {/* Meher herself, below the two thoughts that fight over her head */}
        {t > fire - 0.1 && t < leon - 0.2 ? (
          <Meher t={t} id="meher_wince" x={960} y={1150} h={600} mood="wince" a={sn(t, 0.4) * 1.5} />
        ) : t > itch - 0.1 ? (
          <Meher t={t} id="meher_wince" x={960} y={1150} h={600} mood="cross" a={Math.sin(t * 40) * 0.8} />
        ) : (
          <Meher t={t} id="meher_think" x={960} y={1150} h={600} mood={t > leon ? 'cross' : t > choose ? 'sly' : 'think'} lx={t > fire ? 0.8 : t > choose - 0.2 ? -0.8 : 0} ly={-0.8} />
        )}
        {/* I choose well */}
        <Thought t={t} x={L2} y={470} w={460} h={340} s={1 + (t > choose && t < choose + 0.6 ? 0.06 * Math.sin((t - choose) * 10) : 0)} seed={1}>
          <Glow x={0} y={-10} r={170} c="#fff0a0" o={0.6} />
          <g transform="translate(-40 10) scale(.9)">
            <Sandal t={t} x={0} y={0} shine={1} />
          </g>
          <path d="M-70 -80L-46 -112L-20 -84L6 -116L28 -82L54 -110L70 -76Z" fill="url(#gGold)" stroke={INK} strokeWidth={5} strokeLinejoin="round" transform="translate(-30 0) scale(.9)" />
          <path d="M80 -30L110 0L170 -70" stroke="#3cbf5a" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(-30 30) scale(.8)" />
          <Txt x={0} y={130} s={44} c={NAVY}>
            I choose well
          </Txt>
        </Thought>
        {/* my feet are on fire */}
        <Thought t={t} x={R2} y={490} w={460} h={340} seed={6} c="#fff1e6">
          <g transform={`translate(0 0) scale(${1 + (t > fire ? 0.12 * Math.abs(sn(t, 0.35)) : 0.04 * Math.abs(sn(t, 0.6)))})`}>
            {[-60, 0, 60].map((q, i) => (
              <path key={i} d={`M${q - 40} 40Q${q - 50} -20 ${q - 10} -60Q${q} ${-20 - 30 * Math.abs(sn(t, 0.4, i * 0.3))} ${q + 10} -90Q${q + 50} -20 ${q + 40} 40Z`} fill="url(#gFire)" stroke="#b02a1a" strokeWidth={5} strokeLinejoin="round" />
            ))}
          </g>
          <g transform="translate(0 64) scale(.7)">
            <Sandal t={t} x={0} y={0} hurt={1} />
          </g>
          <Txt x={0} y={140} s={44} c="#c0302a">
            feet on fire
          </Txt>
        </Thought>
        {t > fight && t < grand + 0.4 && <Sparks t={t} n={12} x={850} y={300} w={220} h={360} r={30} c="#fff3a0" />}
        {/* from the moment it has a name, the two thoughts crackle at each other */}
        {t > cog - 0.2 &&
          (() => {
            const k = Math.floor(t * 12),
              x0 = L2 + 230,
              x1 = R2 - 230,
              d = 'M' + [...Array(9)].map((_, i) => `${mix(x0, x1, i / 8)} ${480 + (i % 8 ? (rnd(k * 3.1 + i) - 0.5) * 90 : 0)}`).join('L');
            return (
              <g fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={pr(t, cog - 0.2, cog + 0.2)}>
                <path d={d} stroke="#ff7ab0" strokeWidth={26} opacity={0.35} />
                <path d={d} stroke="#ffe25a" strokeWidth={12} />
                <path d={d} stroke="#fff" strokeWidth={5} />
              </g>
            );
          })()}
        {t > fight && t < grand + 0.4 && <Rays x={960} y={480} c="#fff6c0" o={0.35 * (1 - pr(t, grand, grand + 0.4))} n={12} r={500} />}
      </Layer>
      {/* "cognition" means a thought */}
      {t > grand - 0.1 && t < choose && (
        <g transform={`translate(1480 940) scale(${popIn(t, grand - 0.1) * (1 - pr(t, choose - 0.25, choose))})`}>
          <Card x={0} y={0} s={58}>
            cognition = a thought
          </Card>
        </g>
      )}
      {/* the name plate */}
      {t > leon - 0.1 && (
        <g transform={`translate(430 ${mix(1260, 940, popIn(t, leon - 0.1, 0.5))}) scale(.85)`}>
          <rect x={-380} y={-84} width={760} height={168} rx={20} fill="url(#gGold)" stroke={INK} strokeWidth={7} />
          <rect x={-356} y={-62} width={712} height={124} rx={12} fill="#fff7dc" stroke="#a8650e" strokeWidth={3} />
          <Txt x={0} y={-4} s={54} c={NAVY}>
            Leon Festinger
          </Txt>
          <Txt x={0} y={44} s={38} c="#8a4a1e">
            psychologist, 1957
          </Txt>
        </g>
      )}
      <Layer v={v}>
        <Itch t={t} x={895} y={650} r={140} on={t > itch - 0.05 ? 1 - pr(t, itch + 2, itch + 2.6) : 0} />
      </Layer>
      <Pop t={t} a={cog} x={960} y={150} s={100} c="#ffffff" edge={PINK} r={-2}>
        cognitive dissonance
      </Pop>
    </g>
  );
};

/* ===== 5  So there are two ways to scratch it ... Opinions are cheap. ===== */
const S5: React.FC<T> = ({t}) => {
  const ways = wd(5, 'ways'),
    beh = wd(5, 'behaviour'),
    back_ = wd(5, 'back'),
    bel = wd(5, 'believe'),
    pain = wd(5, 'Pain'),
    grapes = wd(5, 'grapes'),
    feet = wd(5, 'Feet'),
    cheap = wd(5, 'cheap');
  const v = fly(t, [
    [L(5) - 0.4, 960, 760, 1.3],
    [ways + 0.4, 960, 580, 1.02],
    [beh, 760, 580, 1.1],
    [back_ + 0.4, 830, 570, 1.12],
    [bel, 1160, 540, 1.1],
    [grapes + 0.5, 1200, 520, 1.12],
    [feet, 800, 600, 1.06],
    [cheap, 1100, 560, 1.06],
    [LE(5) + 0.8, 960, 560, 1.02],
  ]);
  const box = pr(t, beh + 0.3, back_ + 1.2, lin);
  const drop = pr(t, feet, feet + 0.35, ei);
  const float = pr(t, cheap, LE(5) + 0.6, eo);
  return (
    <g>
      <Paint />
      <Place id="mind" v={v} d={0.5} />
      <Layer v={v}>
        {/* the glowing road that forks */}
        <g fill="none" strokeLinecap="round">
          <path d="M960 850C960 720 760 680 420 650" stroke="#fff" strokeWidth={130} opacity=".5" />
          <path d="M960 850C960 720 1160 680 1500 650" stroke="#fff" strokeWidth={130} opacity=".5" />
          <path d="M600 1240C800 1080 890 960 894 830H1026C1030 960 1120 1080 1320 1240Z" fill="#fff" opacity=".5" />
          <path d="M960 850C960 720 760 680 420 650" stroke="#ffe3a0" strokeWidth={96} />
          <path d="M960 850C960 720 1160 680 1500 650" stroke="#ffd0e4" strokeWidth={96} />
          <path d="M660 1240C830 1080 905 960 912 820C930 790 990 790 1008 820C1015 960 1090 1080 1260 1240Z" fill="#ffdcc0" />
          <path d="M960 1240V840" stroke="#fff" strokeWidth={9} strokeDasharray="30 40" strokeDashoffset={-t * 60} />
        </g>
        {/* Meher at the fork, deciding */}
        <Shadow x={960} y={1064} w={240} />
        {t > beh - 0.1 && t < bel - 0.1 ? (
          <Meher t={t} id="meher_argue" x={960} y={1060} h={440} flip mood="talk" a={sn(t, 0.8) * 1} seed={0.7} />
        ) : t > bel - 0.1 && t < feet - 0.1 ? (
          <Meher t={t} id="meher_argue" x={960} y={1060} h={440} mood="sly" a={sn(t, 0.8) * 1} seed={0.7} />
        ) : t > feet - 0.1 && t < cheap - 0.1 ? (
          <Meher t={t} id="meher_wince" x={960} y={1060} h={440} mood="wince" seed={0.7} />
        ) : (
          <Meher t={t} id="meher_think" x={960} y={1060} h={440} mood={t > cheap ? 'sly' : 'think'} lx={t > cheap ? 0.9 : 0} ly={-0.4} seed={0.7} />
        )}
        {/* the left road: take them back */}
        <g transform="translate(520 480)">
          <rect x={-8} y={-10} width={16} height={130} fill="url(#gWood)" stroke={INK} strokeWidth={4} />
          <path d="M-150 -120H130L170 -70L130 -20H-150Z" fill="#fff7dc" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <Txt x={-10} y={-56} s={40} c={ROYAL}>
            behaviour
          </Txt>
        </g>
        {/* a little shop at the end of the left road */}
        <g transform="translate(260 700) scale(.8)" opacity={pr(t, beh - 0.2, beh + 0.3)}>
          <path d="M-90 -260H90V-110H-90Z" fill="#ffe7f0" stroke={INK} strokeWidth={5} />
          <path d="M-110 -260L-90 -300H90L110 -260Z" fill={PINK} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <rect x={-30} y={-200} width={60} height={90} rx={6} fill="#ffcf6a" stroke={INK} strokeWidth={4} />
        </g>
        {t > beh && <ShoeBox t={t} x={mix(860, 300, box)} y={mix(880, 690, box) - Math.abs(Math.sin(box * 14)) * 22} s={mix(0.9, 0.45, box)} a={Math.sin(box * 14) * 6} />}
        {/* the right road: believe something else */}
        <g transform="translate(1520 600)">
          <rect x={-8} y={-10} width={16} height={130} fill="url(#gWood)" stroke={INK} strokeWidth={4} />
          <path d="M150 -120H-130L-170 -70L-130 -20H150Z" fill="#fff7dc" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <Txt x={10} y={-56} s={40} c={PINK}>
            belief
          </Txt>
        </g>
        {t > pain - 0.1 && (
          <Thought t={t} x={1230} y={320} w={400} h={260} s={popIn(t, pain - 0.1) * (1 - 0.3 * float)} seed={3}>
            <g transform="translate(0 -6) scale(.7)">
              <Sandal t={t} x={0} y={20} shine={1} />
              <path d="M-50 -60L-34 -84L-16 -64L0 -88L16 -64L34 -84L50 -60Z" fill="url(#gGold)" stroke={INK} strokeWidth={5} transform="translate(-10 -20)" />
            </g>
            <Txt x={0} y={86} s={40} c={NAVY}>
              pain is in
            </Txt>
          </Thought>
        )}
        {t > grapes - 0.1 && (
          <Thought t={t} x={1580} y={330} w={260} h={200} s={popIn(t, grapes - 0.1) * (1 - 0.3 * float)} seed={7}>
            <Grapes t={t} x={0} y={0} s={0.7} tone={1} face="sour" n={3} />
          </Thought>
        )}
        {/* feet are hard to change: a stone foot lands on the left road */}
        {t > feet - 0.2 && (
          <g transform={`translate(640 ${mix(-200, 780, drop)})`}>
            <path d="M-120 0Q-130 -150 -60 -170Q0 -180 10 -100Q30 -40 120 -30Q150 -20 140 0Z" fill="#a9a2b8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
            {[0, 1, 2, 3].map((i) => (
              <ellipse key={i} cx={70 + i * 18} cy={-34 + i * 3} rx={11} ry={9} fill="#c4bed0" stroke={INK} strokeWidth={4} />
            ))}
            <path d="M-90 -120Q-70 -150 -40 -150" stroke="#fff" strokeWidth={8} opacity=".5" fill="none" strokeLinecap="round" />
            <Txt x={-46} y={-64} s={36} c="#4a4060">
              10 t
            </Txt>
          </g>
        )}
        <Poof t={t} a={feet + 0.35} x={640} y={780} r={180} c="#fff3dc" />
        {/* opinions are cheap: a feather drifts up from the right road */}
        {t > cheap - 0.2 && (
          <g transform={`translate(${1320 + sn(t, 1.6) * 60 * float} ${760 - float * 300}) rotate(${sn(t, 1.4) * 25})`}>
            <path d="M0 -90Q50 -40 6 90Q-50 -30 0 -90Z" fill="#fff" stroke={INK} strokeWidth={5} />
            <path d="M0 -80Q4 0 6 100" stroke={INK} strokeWidth={4} fill="none" />
            <g transform="translate(70 20) rotate(10)">
              <rect x={-60} y={-26} width={120} height={52} rx={10} fill={GOLD} stroke={INK} strokeWidth={4} />
              <Txt x={0} y={12} s={30} c={NAVY}>
                cheap
              </Txt>
            </g>
          </g>
        )}
      </Layer>
      {t > feet && t < feet + 0.6 && <rect width={1920} height={1080} fill="#fff" opacity={0.25 * (1 - pr(t, feet + 0.35, feet + 0.6))} />}
      <Pop t={t} a={ways} b={beh - 0.1} x={960} y={190} s={110} c={GOLD} edge={NAVY}>
        2 ways
      </Pop>
    </g>
  );
};

/* ===== 6  But which way wins? In 1959 ... Pegs, each turned a quarter turn. ===== */
const TX = 1250,
  TY = 712; // the lab table top, in the painting
const S6: React.FC<T> = ({t}) => {
  const wins = wd(6, 'wins'),
    nine = wd(6, 'nineteen'),
    col = wd(6, 'colleague'),
    stud = wd(6, 'Students'),
    hour = wd(6, 'hour'),
    onto = wd(6, 'onto'),
    off = wd(6, 'off'),
    pegs = wd(6, 'Pegs'),
    quarter = wd(6, 'quarter');
  const v = fly(t, [
    [L(6) - 0.4, 960, 540, 1.04],
    [nine, 900, 420, 1.2],
    [stud, 1400, 560, 1.3],
    [onto - 0.3, 1470, 520, 1.46],
    [off + 0.5, 1475, 515, 1.48],
    [pegs, 1480, 510, 1.5],
    [LE(6) + 0.8, 1470, 505, 1.55],
  ]);
  const mins = pr(t, hour, LE(6), lin) * 60; // an hour goes by on the clock
  const on = pr(t, onto, onto + 1.2, lin),
    offp = pr(t, off, off + 1.2, lin);
  const spoolXY = (i: number): [number, number] => {
    const home: [number, number] = [TX - 330 + (i % 3) * 70, TY + 14];
    const tray: [number, number] = [TX - 40 + (i % 3) * 70, TY - 14];
    const a = cl(on * 6 - i),
      b = cl(offp * 6 - i);
    const k = a - b;
    return [mix(home[0], tray[0], k), mix(home[1], tray[1], k) - arc(a < 1 ? a : b, 120)];
  };
  const turns = pr(t, pegs, quarter + 1.8, lin) * 6;
  return (
    <g>
      <Paint />
      <Place id="lab" v={v} d={1}>
        <Glow x={300} y={300} r={600} c="#fff3c8" o={0.4} />
        {/* the clock runs through an hour */}
        <ClockFace x={1462} y={238} r={52} h={3} m={mins} ring="#7a4a22" />
        {/* the year, on a calendar pinned to the panelling */}
        <g transform={`translate(770 300) scale(${0.8 * popIn(t, nine - 0.2) * (1 - pr(t, onto - 0.6, onto - 0.2))})`}>
          <rect x={-90} y={-70} width={180} height={150} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <rect x={-90} y={-70} width={180} height={44} rx={10} fill="#d23a4a" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={46} s={58} c={NAVY}>
            1959
          </Txt>
        </g>
        {/* the bored student: today the fox plays every part */}
        <clipPath id="behindTable">
          <rect x={0} y={-200} width={2200} height={TY - 4 + 200} />
        </clipPath>
        <g clipPath="url(#behindTable)">
          <Fox t={t} x={TX + 560} y={TY + 410 - 300 * pr(t, stud - 0.4, stud + 0.1, back)} h={280} flip nose={t > hour ? 18 + sn(t, 2.2) * 4 : 6} />
        </g>
        {/* the tray and spools */}
        <g transform={`translate(${TX + 40} ${TY + 4}) scale(1.5)`}>
          <path d="M-90 0H90L80 -18H-80Z" fill="url(#gWood)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
        {t > stud - 0.3 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const [x, y] = spoolXY(i);
            return <Spool key={i} x={x + (i > 2 ? 24 : 0)} y={y - (i > 2 ? 10 : 0)} s={0.95} c={['#e24b6a', '#3a7bd5', '#f0a020'][i % 3]} />;
          })}
        {/* the pegboard */}
        <g transform={`translate(${TX + 300} ${TY + 8}) scale(1.3)`}>
          <path d="M-130 0H130L112 -30H-112Z" fill="#fff3dc" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {[0, 1, 2, 3, 4].map((i) => (
            <Peg key={i} x={-88 + i * 44} y={-12} a={cl(turns - i * 1.2)} s={0.62} />
          ))}
        </g>
        {/* yawns */}
        {t > hour &&
          [0, 1, 2].map((i) => {
            const q = (t * 0.45 + i / 3) % 1;
            return (
              <Txt key={i} x={TX + 470 + q * 60} y={TY - 220 - q * 120} s={30 + q * 26} c="#6a5acd" o={Math.sin(q * Math.PI) * 0.9}>
                z
              </Txt>
            );
          })}
      </Place>
      <Shafts t={t} o={0.14} x={-300} />
      <Lift o={0.16} />
      <Motes t={t} n={40} c="#fff0c0" o={0.6} r={3.6} />
      <Pop t={t} a={wins} b={nine - 0.1} x={960} y={190} s={104} c="#ffffff" edge={NAVY}>
        which way wins?
      </Pop>
      {t > col && t < stud && (
        <g transform={`translate(560 880) scale(${popIn(t, col) * (1 - pr(t, stud - 0.2, stud))})`}>
          <Card x={0} y={0} s={44}>
            Festinger and Carlsmith
          </Card>
        </g>
      )}
      <Pop t={t} a={hour} b={onto - 0.1} x={700} y={900} s={96} c={GOLD} edge={NAVY} r={-3}>
        1 dull hour
      </Pop>
    </g>
  );
};

/* ===== 7  Then most were asked to tell the next student ... Some were paid one dollar. ===== */
const S7: React.FC<T> = ({t}) => {
  const tell = wd(7, 'tell'),
    wait = wd(7, 'waiting'),
    fun = wd(7, 'fun'),
    twenty = wd(7, 'twenty'),
    lie = wd(7, 'lie'),
    one = wd(7, 'one');
  const v = knock(
    fly(t, [
      [L(7) - 0.4, 700, 600, 1.1],
      [wait, 420, 600, 1.2],
      [fun + 0.3, 620, 600, 1.14],
      [twenty - 0.2, 1000, 640, 1.18],
      [lie, 1060, 660, 1.3],
      [one + 0.4, 820, 660, 1.36],
      [LE(7) + 0.8, 800, 650, 1.4],
    ]),
    t,
    twenty + 0.35,
    20,
  );
  const sd = pr(t, twenty, twenty + 0.35, ei);
  const nd = pr(t, one - 0.2, one + 1.2, eo);
  const curl = pr(t, one + 1.0, one + 1.8);
  return (
    <g>
      <Paint />
      <Place id="lab" v={v} d={1}>
        <ClockFace x={1462} y={238} r={52} h={4} m={5} ring="#7a4a22" />
        <Glow x={460} y={500} r={420} c="#fff6d8" o={0.6 * pr(t, wait - 0.2, wait + 0.4)} />
        {/* a door ajar in the panelled wall, with someone waiting outside: we only see their shadow on the glass */}
        <g transform="translate(470 860)" strokeLinejoin="round">
          <path d="M-130 0V-470H130V0Z" fill="#6e3714" stroke={INK} strokeWidth={7} />
          <path d="M-110 0V-450H110V0Z" fill="#fff4cf" />
          <g transform={`skewY(${-6 - 4 * pr(t, wait - 0.3, wait + 0.3)})`}>
            <path d="M-110 0V-450H60V0Z" fill="url(#gWood)" stroke={INK} strokeWidth={6} />
            <rect x={-80} y={-410} width={110} height={170} rx={8} fill="#e8f2f8" stroke={INK} strokeWidth={4} opacity=".9" />
            <ellipse cx={-26} cy={-330} rx={26} ry={30} fill="#9aa8c0" opacity={0.6 * pr(t, wait - 0.2, wait + 0.3)} />
            <path d="M-70 -240Q-70 -296 -26 -296Q18 -296 18 -240Z" fill="#9aa8c0" opacity={0.6 * pr(t, wait - 0.2, wait + 0.3)} />
            <circle cx={40} cy={-220} r={10} fill="url(#gGold)" stroke={INK} strokeWidth={3} />
          </g>
          <rect x={-120} y={-508} width={240} height={50} rx={8} fill="#fffaf0" stroke={INK} strokeWidth={4} />
          <Txt x={0} y={-471} s={32} c={NAVY}>
            WAITING
          </Txt>
        </g>
        {/* the fox tells the little lie, tail-tip crossed behind him */}
        <Fox t={t} x={860} y={918} h={280} nose={t > fun ? -10 + sn(t, 0.6) * 3 : 0} />
        {t > tell && (
          <g transform={`translate(800 520) scale(${popIn(t, tell + 0.3) * (1 - pr(t, twenty - 0.3, twenty))})`}>
            <path d="M-140 -60H140Q160 -60 160 -40V40Q160 60 140 60H60L110 110L10 60H-140Q-160 60 -160 40V-40Q-160 -60 -140 -60Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" transform="scale(-1.3 1)" />
            {t > fun ? (
              <Txt x={0} y={18} s={50} c={PINK}>
                It was FUN!
              </Txt>
            ) : (
              [-1, 0, 1].map((k) => <circle key={k} cx={k * 50} cy={-Math.max(0, Math.sin((t - tell) * 7 - k * 0.9)) * 16} r={15} fill={PINK} />)
            )}
          </g>
        )}
        {/* the pay arrives on the table */}
        {t > twenty - 0.1 && <Stack x={1250} y={mix(200, TY, sd)} n={20} s={0.9} />}
        <Poof t={t} a={twenty + 0.35} x={1250} y={TY} r={150} c="#fff3dc" />
        {t > twenty + 0.4 && (
          <g transform={`translate(1250 ${TY - 290}) scale(${popIn(t, twenty + 0.4)})`}>
            <Card x={0} y={0} s={60} c={GOLD}>
              $20
            </Card>
          </g>
        )}
        {t > one - 0.1 && <Note x={mix(900, 960, nd) + Math.sin(nd * 9) * 70 * (1 - nd)} y={mix(380, TY - 18, nd)} s={0.75} a={Math.sin(nd * 8) * 24 * (1 - nd)} curl={curl} face={nd > 0.9 ? 'sad' : null} />}
        {t > one + 0.6 && (
          <g transform={`translate(960 ${TY - 190}) scale(${popIn(t, one + 0.6)})`}>
            <Card x={0} y={0} s={52} c="#d8f0c8">
              $1
            </Card>
          </g>
        )}
      </Place>
      <Shafts t={t} o={0.12} x={-200} />
      <Lift o={0.16} />
      <Motes t={t} n={34} c="#fff0c0" o={0.55} r={3.4} />
      <Pop t={t} a={lie} b={one - 0.1} x={1450} y={960} s={86} c="#ffffff" edge={PINK} r={3}>
        a little lie
      </Pop>
    </g>
  );
};

/* ===== 8  Later, they were asked how much they really enjoyed it ... rather nice. ===== */
const S8: React.FC<T> = ({t}) => {
  const later = wd(8, 'Later'),
    guess = wd(8, 'Guess'),
    rich = wd(8, 'rich'),
    same = wd(8, 'same'),
    nolie = wd(8, 'no'),
    oneD = wd(8, 'one'),
    nice = wd(8, 'nice');
  const board = t > guess + 0.9;
  const v = board
    ? fly(t, [
        [guess + 0.9, 960, 520, 1.12],
        [same, 900, 540, 1.06],
        [nice, 1000, 540, 1.1],
        [LE(8) + 0.8, 1020, 540, 1.14],
      ])
    : fly(t, [
        [L(8) - 0.4, 1080, 600, 1.45],
        [guess, 1100, 560, 1.55],
        [guess + 0.9, 1100, 560, 1.6],
      ]);
  const U = 130; // pixels for one point of the rating
  const X0 = 960,
    RY = 700;
  const mark = (val: number, a: number, hgt: number, label: string, c: string, fg: string, dx = 0) => {
    if (t < a) return null;
    const x = X0 + val * U,
      hm = hgt * pr(t, a, a + 0.5, back);
    return (
      <g>
        <path d={`M${x} ${RY}V${RY - hm}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${x} ${RY}V${RY - hm}`} stroke={c} strokeWidth={7} strokeLinecap="round" />
        <circle cx={x} cy={RY + 6} r={14} fill={c} stroke={INK} strokeWidth={4} />
        <g transform={`translate(${x} ${RY - hm + sn(t, 1.4, val) * 3})`}>
          <Card x={dx} y={0} s={44} c={c} fg={fg}>
            {label}
          </Card>
        </g>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Place id="lab" v={v} d={1}>
        <ClockFace x={1462} y={238} r={52} h={4} m={30} ring="#7a4a22" />
        {!board && (
          <g>
            {/* the two piles look at each other */}
            <Stack x={1250} y={TY} n={20} s={0.9} />
            <Note x={960} y={TY - 18} s={0.75} curl={1} face={t > guess ? 'proud' : 'sad'} />
            <clipPath id="behindTable8">
              <rect x={0} y={-200} width={2200} height={TY - 4 + 200} />
            </clipPath>
            <g clipPath="url(#behindTable8)">
              <Fox t={t} x={1530} y={TY + 110} h={280} flip nose={t > later ? 14 : 4} />
            </g>
            {t > later && (
              <g transform={`translate(1110 420) scale(${popIn(t, later)})`}>
                <Card x={0} y={0} s={46}>
                  Did you enjoy it?
                </Card>
              </g>
            )}
          </g>
        )}
      </Place>
      {board && (
        <Layer v={v}>
          <rect x={-200} y={-200} width={2320} height={1480} fill="#fff6e6" opacity={0.22} />
          {/* the rating board, on an easel in the lab */}
          <g strokeLinejoin="round">
            <path d="M560 1000L700 300M1360 1000L1220 300" stroke="#7a4a22" strokeWidth={24} strokeLinecap="round" />
            <rect x={170} y={210} width={1580} height={660} rx={26} fill="url(#gCard)" stroke={INK} strokeWidth={8} />
            <Txt x={960} y={290} s={52} c={NAVY}>
              How much did they enjoy it?
            </Txt>
            <rect x={X0 - 5 * U - 24} y={RY - 8} width={10 * U + 48} height={24} rx={12} fill="#ffe3a0" stroke={INK} strokeWidth={5} />
            {[...Array(11)].map((_, i) => (
              <g key={i}>
                <rect x={X0 + (i - 5) * U - 3} y={RY - 20} width={6} height={i === 5 ? 54 : 38} fill={INK} />
                <Txt x={X0 + (i - 5) * U} y={RY + 76} s={40} c={i === 5 ? NAVY : '#7a5a40'}>
                  {i - 5 > 0 ? `+${i - 5}` : `${i - 5}`}
                </Txt>
              </g>
            ))}
            <Txt x={X0 - 5 * U + 20} y={RY + 140} s={44} c="#7a5a40">
              dull
            </Txt>
            <Txt x={X0 + 5 * U - 20} y={RY + 140} s={44} c={PINK}>
              fun
            </Txt>
            <Txt x={X0} y={RY + 140} s={30} c="#8a6a50">
              Festinger and Carlsmith, 1959
            </Txt>
          </g>
          {mark(-0.45, nolie - 0.2, 120, 'no lie', '#e4def6', NAVY, -80)}
          {mark(-0.05, rich, 225, '$20', '#bfe3b0', '#1f4a22', 20)}
          {mark(1.35, oneD, 225 + pr(t, nice - 0.4, nice + 0.5, back) * 105, '$1', '#ffc2dc', '#8a1a4a')}
          {t > nice && <Sparks t={t} n={8} x={X0 + 1.35 * U - 140} y={RY - 420} w={280} h={160} r={20} c="#ffd23a" />}
        </Layer>
      )}
      <Lift o={0.16} />
      <Motes t={t} n={26} c="#fff0c0" o={0.5} r={3.4} />
      <Pop t={t} a={guess} b={guess + 0.85} x={960} y={190} s={100} c="#ffffff" edge={NAVY}>
        guess who?
      </Pop>
      <Pop t={t} a={same} b={oneD - 0.1} x={500} y={130} s={70} c={GOLD} edge={NAVY}>
        about the same
      </Pop>
      <Pop t={t} a={nice} x={1480} y={980} s={84} c={PINK} edge="#fffaf0" r={3}>
        rather nice!
      </Pop>
    </g>
  );
};

/* ===== 9  Twenty dollars is a reason ... It must have been fun. ===== */
const S9: React.FC<T> = ({t}) => {
  const reason = wd(9, 'reason'),
    money = wd(9, 'money'),
    sleep = wd(9, 'Sleep'),
    but = wd(9, 'But'),
    reason2 = wd(9, 'reason', 2),
    never = wd(9, 'Never'),
    quiet = wd(9, 'quietly'),
    att = wd(9, 'attitude'),
    must = wd(9, 'must');
  const v = knock(
    fly(t, [
      [L(9) - 0.4, 960, 600, 1.3],
      [reason, 960, 560, 1.05],
      [sleep + 0.5, 1100, 520, 1.2],
      [but, 960, 560, 1.05],
      [never, 960, 560, 1.12],
      [att, 820, 540, 1.2],
      [LE(9) + 0.8, 960, 560, 1.08],
    ]),
    t,
    never,
    16,
  );
  const stackIn = t < but ? pr(t, reason - 0.2, reason + 0.4, ei) : 1 - pr(t, but, but + 0.5, ei);
  const noteIn = pr(t, reason2 - 0.6, reason2 + 0.6, eo);
  const fixed = pr(t, att, att + 0.8, eio);
  // left pan holds the lie (heavy); the right pan holds the reason
  const tilt = (() => {
    const base = -16; // the lie alone pulls the left side down
    const withStack = mix(base, 0, stackIn);
    const withNote = mix(withStack, -13, noteIn * (t > but ? 1 : 0));
    return mix(withNote, 0, fixed) + (t > never && t < quiet ? Math.sin((t - never) * 20) * 2 * (1 - pr(t, never, quiet)) : 0);
  })();
  const S = 0.95;
  return (
    <g>
      <Paint />
      <Place id="mind" v={v} d={0.5} />
      <Layer v={v} d={0.8}>
        <Sparks t={t} n={12} x={100} y={120} w={1700} h={700} r={12} c="#fffbe8" />
      </Layer>
      <Layer v={v}>
        <Scale
          t={t}
          x={960}
          y={330}
          s={S}
          tilt={tilt}
          left={
            <g>
              {fixed < 0.5 ? <Weight w={330} c="#c0304a" s={1 - fixed * 0.6}>I LIED</Weight> : <Weight w={330} c="#3cae6a" s={0.7 + 0.3 * (fixed - 0.5) * 2}>IT WAS FUN</Weight>}
              {t > att && t < att + 0.8 && <Poof t={t} a={att + 0.35} x={0} y={-60} r={150} c="#ffffff" />}
            </g>
          }
          right={
            <g>
              {stackIn > 0.01 && (
                <g transform={`translate(0 ${(1 - stackIn) * -700})`}>
                  <Stack x={0} y={-6} n={20} s={0.85} />
                </g>
              )}
              {t > but && noteIn > 0 && <Note x={sn(t, 2) * 20 * (1 - noteIn)} y={mix(-700, -40, noteIn)} s={0.9} a={sn(t, 1.1) * 20 * (1 - noteIn)} face={t > never ? 'sad' : null} />}
            </g>
          }
        />
        {/* sleep well: a pillow on the beam */}
        {t > sleep - 0.1 && t < but && (
          <g transform={`translate(1290 340) scale(${popIn(t, sleep - 0.1)})`}>
            <path d="M-110 -40Q0 -70 110 -40Q130 0 110 40Q0 70 -110 40Q-130 0 -110 -40Z" fill="#fff" stroke={INK} strokeWidth={6} />
            <path d="M-80 -20Q0 -38 80 -20" stroke="#e8d8f0" strokeWidth={8} fill="none" />
            {[0, 1, 2].map((i) => {
              const q = (t * 0.6 + i / 3) % 1;
              return (
                <Txt key={i} x={90 + q * 70} y={-70 - q * 110} s={34 + q * 20} c="#6a5acd" o={Math.sin(q * Math.PI)}>
                  z
                </Txt>
              );
            })}
          </g>
        )}
        <Itch t={t} x={960} y={420} r={300} on={t > never ? 1 - pr(t, quiet, quiet + 0.5) : 0} />
      </Layer>
      <Pop t={t} a={money} b={sleep - 0.05} x={1450} y={180} s={90} c={GOLD} edge={NAVY} r={3}>
        for money
      </Pop>
      <Pop t={t} a={never} b={quiet - 0.1} x={960} y={160} s={120} c="#ff5a5a" edge="#fffaf0" r={-3}>
        for $1? Never.
      </Pop>
      <Pop t={t} a={must} x={960} y={160} s={96} c="#3cae6a" edge="#fffaf0">
        attitude changed
      </Pop>
    </g>
  );
};

/* ===== 10  The dress has an excuse ... Every step that hurts makes them more perfect. ===== */
const S10: React.FC<T> = ({t}) => {
  const dress = wd(10, 'dress'),
    mum = wd(10, 'Mum'),
    none = wd(10, 'none'),
    she = wd(10, 'chose', 2),
    paid = wd(10, 'paid'),
    blame = wd(10, 'blame'),
    job = wd(10, 'job'),
    every = wd(10, 'Every'),
    perfect = wd(10, 'perfect');
  const MX = 1180,
    MY = 1030,
    MH = 740;
  const v = fly(t, [
    [L(10) - 0.4, 900, 560, 1.18],
    [mum, 820, 560, 1.12],
    [none, 1240, 680, 1.2],
    [paid, 1240, 760, 1.3],
    [job - 0.6, 1100, 640, 1.06],
    [every - 0.2, 1100, 660, 1.06],
    [every + 0.5, 1250, 670, 1.3],
    [LE(10) + 0.8, 1300, 660, 1.34],
  ]);
  const stepping = t > every;
  const steps = stepping ? Math.floor((t - every) / 0.62) : 0;
  const stepP = stepping ? ((t - every) / 0.62) % 1 : 0;
  const [tx, ty] = mAt('meher_proud', MX, MY, MH, 330, 1400);
  const foxX = mix(2250, -300, pr(t, job - 1.6, every + 3, lin));
  return (
    <g>
      <Paint />
      <Place id="suite" v={v} d={1}>
        <Glow x={1180} y={500} r={500} c="#fff4d8" o={0.4} />
        {/* Mum's photo on the dressing table again */}
        <Vanity x={470} y={905} />
        <MumFrame x={470} y={804} s={0.62} a={-4} />
        <Bow a={[MX - 130, MY - 380]} c={[820, 380]} b={[540, 700]} p={pr(t, mum - 0.2, mum + 0.5) * (1 - pr(t, job - 0.8, job - 0.4))} col={ROYAL} w={14} />
        <Shadow x={MX} y={MY + 4} w={380} />
        {stepping ? (
          <Meher t={t} id="meher_wince" x={MX + steps * 22} y={MY - Math.sin(stepP * Math.PI) * 16} h={MH} mood="wince" a={Math.sin(stepP * Math.PI * 2) * 3} />
        ) : t > none && t < blame - 0.1 ? (
          <Meher t={t} id="meher_think" x={MX} y={MY} h={MH} mood={t > paid ? 'sly' : 'think'} lx={0.3} ly={0.8} />
        ) : (
          <Meher t={t} x={MX} y={MY} h={MH} mood={t > blame ? 'grin' : t > dress ? 'calm' : 'sly'} lx={t < none ? -0.7 : 0.2} />
        )}
        {!stepping && (
          <g transform={`translate(${tx} ${ty}) scale(.42)`}>
            <Sandal t={t} x={0} y={0} shine={t > none ? 1 : 0} />
          </g>
        )}
        {/* the sandals point back at her: her choice, her money */}
        <Bow a={[tx + 90, ty - 30]} c={[MX + 420, MY - 260]} b={[MX + 90, MY - 520]} p={pr(t, she - 0.2, she + 0.5) * (1 - pr(t, job - 0.8, job - 0.4))} col={PINK} w={14} />
        {t > paid - 0.1 && t < job - 0.4 && (
          <g transform={`translate(${MX + 300} ${MY - 200}) rotate(${-10 + sn(t, 1.4) * 8}) scale(${popIn(t, paid - 0.1) * (1 - pr(t, job - 0.7, job - 0.4))})`}>
            <path d="M-80 -40H60L100 0L60 40H-80Z" fill={GOLD} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <circle cx={62} cy={0} r={9} fill="#fff" stroke={INK} strokeWidth={3} />
            <Txt x={-12} y={14} s={38} c={NAVY}>
              PAID
            </Txt>
          </g>
        )}
        {/* the fox strolls through the suite, nose up: he knows this job */}
        {t > job - 1.6 && t < every + 3 && <Fox t={t} x={foxX} y={MY + 60 - Math.abs(sn(t, 0.55)) * 8} h={330} nose={-12} />}
        {/* each painful step makes the star on the sandals brighter */}
        {stepping && (
          <g transform={`translate(${MX + 330} ${MY - 230})`}>
            {[...Array(Math.min(steps + 1, 8))].map((_, i) => (
              <g key={i} transform={`translate(${(i % 4) * 70 - 100} ${Math.floor(i / 4) * 70}) scale(${popIn(t, every + i * 0.62, 0.3)})`}>
                <Spark x={0} y={0} r={34} c="#ffe066" />
              </g>
            ))}
          </g>
        )}
        {stepping && <Glow x={MX} y={MY - 20} r={160 + steps * 30} c="#fff0a0" o={0.6} />}
      </Place>
      <Motes t={t} n={28} c="#fff2d0" o={0.5} r={3.4} />
      <Pop t={t} a={mum} b={none - 0.1} x={600} y={200} s={86} c="#ffffff" edge={ROYAL} r={-3}>
        Mum chose it
      </Pop>
      <Pop t={t} a={she} b={paid + 1.0} x={1400} y={200} s={86} c="#ffffff" edge={PINK} r={3}>
        she chose them
      </Pop>
      <Pop t={t} a={perfect} x={700} y={900} s={100} c={GOLD} edge={NAVY}>
        more perfect!
      </Pop>
    </g>
  );
};

/* ===== 11  And the shop in the lobby takes things back until eight ... gets harder. ===== */
const S11: React.FC<T> = ({t}) => {
  const shop = wd(11, 'shop'),
    eight = wd(11, 'eight'),
    tw = wd(11, 'twenty'),
    minute = wd(11, 'minute'),
    suff = wd(11, 'suffered'),
    harder = wd(11, 'harder');
  // a slow dolly: the boutique seems to slide away while Meher stays the same size
  const away = pr(t, minute, LE(11) + 0.6, eio);
  const v = fly(t, [
    [L(11) - 0.4, 960, 470, 1.06],
    [shop, 1400, 560, 1.18],
    [eight, 1500, 560, 1.22],
    [tw - 0.2, 1010, 400, 1.3],
    [minute, 960, 460, 1.1],
    [LE(11) + 0.8, 1080, 520, 1.02],
  ]);
  const vb: View = {...v, z: v.z * (1 - 0.12 * away)};
  const mins = 40 + pr(t, tw, LE(11) + 0.5, lin) * 6;
  const MX = 520,
    MY = 1100,
    MH = 820;
  const dim = pr(t, minute, harder + 0.5);
  return (
    <g>
      <Paint />
      <Place id="lobby" v={vb} d={1}>
        <Glow x={1830} y={640} r={360} c="#fff3c0" o={0.7 - 0.4 * dim} />
        <ClockFace x={960} y={373} r={58} h={7} m={mins} />
        {/* the boutique's sign */}
        <g transform={`translate(1580 330) scale(${popIn(t, shop - 0.2)})`}>
          <rect x={-150} y={-44} width={300} height={88} rx={14} fill={mixHex(dim)} stroke={INK} strokeWidth={6} />
          <Txt x={0} y={16} s={40} c="#fffaf0">
            open till 8
          </Txt>
        </g>
        {/* chandeliers glimmer */}
        {[[320, 270], [1600, 270], [960, 70]].map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={90 + 10 * sn(t, 1.3, i * 0.3)} c="#fff2c0" o={0.7} />
        ))}
      </Place>
      <Layer v={{...v, z: 1.02, cx: 960, cy: 540}}>
        <Shadow x={MX} y={MY + 4} w={420} o={0.25} />
        {t < minute ? (
          <Meher t={t} id="meher_wince" x={MX} y={MY} h={MH} mood="wince" a={sn(t, 1.1) * 2} />
        ) : (
          <g>
            {/* she pretends all is well: a brave grin, a tremble, the sandals throbbing at the hem */}
            <Meher t={t} x={MX + 60} y={MY} h={MH} mood="grin" a={Math.sin(t * 31) * 0.6} />
            {[0, 1].map((d) => {
              const [sx, sy] = mAt('meher_proud', MX + 60, MY, MH, d ? 420 : 250, 1400);
              return (
                <g key={d} transform={`translate(${sx} ${sy}) scale(.62)`}>
                  <Sandal t={t} x={d ? 30 : -30} y={0} flip={!d} hurt={1} />
                </g>
              );
            })}
            {[0, 1, 2].map((i) => sweat(t, mAt('meher_proud', MX + 60, MY, MH, 420 + i * 30, 120)[0], mAt('meher_proud', MX + 60, MY, MH, 420, 120)[1], 9, i))}
          </g>
        )}
      </Layer>
      {t > tw - 0.1 && (
        <g transform={`translate(1500 820) scale(${popIn(t, tw - 0.1)})`}>
          <Card x={0} y={0} s={64} c="#fffaf0">
            {`7:${Math.floor(mins)}`}
          </Card>
        </g>
      )}
      <Motes t={t} n={30} c="#fff2d0" o={0.5} r={3.4} />
      <Pop t={t} a={harder} x={1320} y={200} s={96} c="#ff5a5a" edge="#fffaf0" r={-3}>
        harder...
      </Pop>
    </g>
  );
};
const mixHex = (p: number) => {
  const a = [240, 85, 154],
    b = [150, 110, 130];
  return '#' + a.map((x, i) => Math.round(x + (b[i] - x) * p).toString(16).padStart(2, '0')).join('');
};

/* ===== 12  So Meher does something the fox never did ... Now taking them back is consistent. ===== */
const S12: React.FC<T> = ({t}) => {
  const notice = wd(12, 'notices'),
    itch = wd(12, 'itch'),
    hello = wd(12, 'Hello'),
    changes = wd(12, 'changes'),
    mist = wd(12, 'mistakes'),
    fix = wd(12, 'fix'),
    cons = wd(12, 'consistent'),
    sens = wd(12, 'Sensible');
  const MX = 760,
    MY = 1060,
    MH = 800;
  const v = fly(t, [
    [L(12) - 0.4, 820, 600, 1.2],
    [notice, 760, 460, 1.35],
    [hello - 0.2, 900, 560, 1.15],
    [hello + 1.4, 1200, 600, 1.2],
    [changes, 900, 420, 1.22],
    [cons, 960, 480, 1.08],
    [LE(12) + 0.8, 960, 470, 1.12],
  ]);
  const [hx, hy] = mAt('meher_think', MX, MY, MH, 286, 150);
  const frozen = t > itch + 0.7;
  const peek = pr(t, hello - 0.2, hello + 0.4, back);
  const rewrite = pr(t, sens - 0.3, sens + 0.3),
    fixW = pr(t, fix - 0.2, fix + 0.3);
  const join = pr(t, cons - 0.2, cons + 0.5, back);
  return (
    <g>
      <Paint />
      <Place id="lobby" v={v} d={1}>
        <ClockFace x={960} y={373} r={58} h={7} m={47} />
        <Glow x={hx} y={hy} r={400} c="#fff6d8" o={0.5} />
        {/* the fox peeks out from behind the pillar, and slinks off */}
        <clipPath id="pillar">
          <path d="M-200 -200H1286V1300H-200ZM1418 -200H2300V1300H1418Z" />
        </clipPath>
        {t > hello - 0.2 && (
          <g clipPath="url(#pillar)">
            <Fox t={t} x={t < hello + 1.4 ? mix(1660, 1430, peek) : mix(1430, 2200, pr(t, hello + 1.4, hello + 3.2, ei))} y={952} h={300} flip={t > hello + 1.4} nose={t > hello + 1.4 ? 14 : -6 + sn(t, 0.7) * 3} />
          </g>
        )}
        <Shadow x={MX} y={MY + 4} w={400} />
        {t > hello - 0.1 && t < changes - 0.1 ? (
          <Meher t={t} id="meher_argue" x={MX + 40} y={MY} h={MH} mood="sly" a={sn(t, 1.3) * 1} />
        ) : t > cons - 0.1 ? (
          <Meher t={t} x={MX} y={MY - Math.abs(Math.sin((t - cons) * 5)) * 10 * (1 - pr(t, cons + 1, cons + 2))} h={MH} mood="happy" />
        ) : (
          <Meher t={t} id="meher_think" x={MX} y={MY} h={MH} mood={t > changes ? 'sly' : t > notice ? 'think' : 'calm'} lx={-0.5} ly={-0.7} />
        )}
        <Itch t={t} x={hx} y={hy} r={150} on={t > notice - 0.1 ? (frozen ? 1 - pr(t, itch + 0.7, itch + 1.2) : 1) : 0} />
        {/* the thought she rewrites */}
        {t > changes - 0.3 && (
          <Thought t={t} x={mix(1240, 1200, join)} y={330} w={560} h={280} s={popIn(t, changes - 0.3)} tail={[-280, 150]} seed={5}>
            {rewrite < 0.5 ? (
              <Txt x={0} y={14} s={52} c={NAVY} o={1 - rewrite * 2}>
                I choose well
              </Txt>
            ) : (
              <g opacity={(rewrite - 0.5) * 2}>
                <Txt x={0} y={-14} s={42} c={ROYAL}>
                  sensible people
                </Txt>
                <Txt x={0} y={44} s={48} c={fixW > 0.5 ? '#3cae6a' : '#e0562f'} o={Math.abs(fixW - 0.5) * 2}>
                  {fixW > 0.5 ? 'fix them' : 'make mistakes'}
                </Txt>
              </g>
            )}
            {((t > sens - 0.1 && t < sens + 0.6) || (t > fix && t < fix + 0.7)) && <Sparks t={t} n={8} x={-220} y={-60} w={440} h={120} r={18} c="#ffe066" />}
          </Thought>
        )}
        {t > fix - 0.2 && (
          <Thought t={t} x={mix(1560, 1440, join)} y={600} w={330} h={220} s={popIn(t, fix - 0.2)} seed={8}>
            <ShoeBox t={t} x={0} y={50} s={0.6} />
            <path d="M-60 -60L60 -60" stroke={PINK} strokeWidth={10} strokeLinecap="round" opacity={0} />
          </Thought>
        )}
        {t > cons && (
          <g transform={`translate(1300 470) scale(${join})`}>
            <circle r={60} fill="#3cae6a" stroke={INK} strokeWidth={6} />
            <path d="M-28 0L-8 22L30 -22" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </Place>
      <Motes t={t} n={28} c="#fff2d0" o={0.5} r={3.4} />
      <Pop t={t} a={hello} b={changes - 0.2} x={1200} y={200} s={100} c="#ffffff" edge="#e06a20" r={-3}>
        Hello, fox.
      </Pop>
      <Pop t={t} a={cons} x={960} y={110} s={104} c="#3cae6a" edge="#fffaf0">
        consistent
      </Pop>
    </g>
  );
};

/* ===== 13  At three minutes to eight ... But the itch is real. ===== */
const S13: React.FC<T> = ({t}) => {
  const three = wd(13, 'three'),
    box = wd(13, 'box'),
    dance = wd(13, 'dances'),
    flat = wd(13, 'flat'),
    sci = wd(13, 'Scientists'),
    real = wd(13, 'real');
  const lawn = t > dance - 0.25;
  const atShop = t > box - 0.35 && !lawn;
  const run = t - L(13);
  const vRun = fly(t, [
    [L(13) - 0.4, 960, 600, 1.15],
    [box - 0.35, 960, 560, 1.1],
  ]);
  const vShop = fly(t, [
    [box - 0.35, 1500, 690, 1.38],
    [dance, 1490, 710, 1.45],
  ]);
  const vLawn = fly(t, [
    [dance - 0.25, 1110, 650, 1.3],
    [flat + 0.4, 1020, 660, 1.22],
    [sci, 960, 660, 1.2],
    [LE(13) + 0.8, 960, 650, 1.24],
  ]);
  const [hx, hy] = mAt('meher_run', 900, 1040, 780, 1075, 350);
  // the dance: a new move on every beat, a little spin between moves
  const beat = Math.max(0, (t - dance) / 0.55),
    move = Math.floor(beat) % 4,
    bp = beat % 1,
    hop = t > dance ? Math.abs(Math.sin(bp * Math.PI)) * 30 : 0,
    turn = t > dance ? 1 - 0.6 * Math.max(0, 1 - bp * 5) : 1;
  const dId = t < dance || move % 2 ? 'meher_proud' : 'meher_think',
    dFlip = t > dance && move === 2;
  const DX = 1100,
    DY = 1000,
    DH = 700;
  const [ax, ay] = mAt(dId, DX, DY, DH, dId === 'meher_think' ? 230 : 250, dId === 'meher_think' ? 1398 : 1405, dFlip),
    [bx, by] = mAt(dId, DX, DY, DH, dId === 'meher_think' ? 410 : 420, dId === 'meher_think' ? 1398 : 1405, dFlip);
  const [hdx, hdy] = mAt(dId, DX, DY, DH, dId === 'meher_think' ? 286 : 312, 185, dFlip);
  return (
    <g>
      <Paint />
      {!lawn && !atShop && (
        <g>
          <Roll id="corridor" x={run * 900} v={vRun} d={1} />
          <Streaks t={t} n={14} v={2600} c="#fff6d8" o={0.45} y0={150} y1={900} h={10} />
          <Layer v={vRun}>
            <Shadow x={900} y={1044} w={420} />
            <g transform={`translate(0 ${-Math.abs(Math.sin(run * 7)) * 22})`}>
              <Meher t={t} id="meher_run" x={900} y={1040} h={780} mood="cross" />
              <ShoeBox t={t} x={hx + 10} y={hy + 70} s={0.5} a={sn(t, 0.3) * 6} />
            </g>
          </Layer>
          <Petals t={t} n={14} seed={2} />
          {t > three - 0.1 && (
            <g transform={`translate(1600 250) scale(${popIn(t, three - 0.1)})`}>
              <ClockFace x={0} y={0} r={120} h={7} m={57 + pr(t, three, box, lin) * 1.5} />
            </g>
          )}
        </g>
      )}
      {atShop && (
        <g>
          <Place id="lobby" v={vShop} d={1}>
            <ClockFace x={960} y={373} r={58} h={7} m={58} />
            <Glow x={1800} y={640} r={320} c="#fff3c0" o={0.8} />
            <g transform="translate(1600 880)">
              <path d="M-300 0H300V220H-300Z" fill="url(#gWood)" stroke={INK} strokeWidth={7} />
              <rect x={-270} y={30} width={540} height={160} rx={10} fill="#ffe9f2" stroke={INK} strokeWidth={4} opacity=".85" />
              {[-180, -60, 60, 180].map((q) => (
                <g key={q} transform={`translate(${q} 150) scale(.45)`}>
                  <Sandal t={t} x={0} y={0} />
                </g>
              ))}
              <rect x={-316} y={-16} width={632} height={24} rx={8} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
              <ShoeBox t={t} x={0} y={0} s={1.2} full lid={1 - pr(t, box - 0.1, box + 0.2, ei)} />
              <Poof t={t} a={box + 0.2} x={0} y={-110} r={140} c="#fff3dc" />
              {t > box + 0.25 && (
                <g transform={`translate(0 -240) rotate(-6) scale(${popIn(t, box + 0.25)})`}>
                  <rect x={-170} y={-44} width={340} height={88} rx={10} fill="#fffaf0" stroke="#3cae6a" strokeWidth={8} />
                  <Txt x={0} y={18} s={52} c="#3cae6a">
                    RETURNED
                  </Txt>
                </g>
              )}
            </g>
          </Place>
        </g>
      )}
      {lawn && (
        <g>
          <Place id="lawn" v={vLawn} d={1}>
            {[...Array(18)].map((_, i) => (
              <Glow key={i} x={[530, 645, 750, 860, 965, 1080, 1190, 1290, 1530, 1600, 1670, 1780, 690, 840, 1000, 1160, 1300, 1420][i]} y={[115, 120, 118, 110, 105, 98, 90, 85, 190, 200, 205, 195, 232, 240, 238, 225, 215, 200][i]} r={30 + 8 * sn(t, 1.2, i * 0.17)} c="#fff2b0" o={0.7} />
            ))}
            <Shadow x={DX} y={DY + 4} w={360 - hop * 2} />
            <g transform={`translate(${DX} 0) scale(${turn} 1) translate(${-DX} 0) translate(0 ${-hop})`}>
              <Meher t={t} id={dId} x={DX} y={DY} h={DH} mood={t > real - 0.1 && t < real + 1.4 ? 'sly' : 'happy'} flip={dFlip} a={t > dance ? Math.sin(bp * Math.PI) * 6 * (move === 2 ? -1 : 1) : 0} />
              <Jutti x={Math.min(ax, bx) - 6} y={ay + 6} s={0.45} flip />
              <Jutti x={Math.max(ax, bx) + 6} y={by + 6} s={0.45} />
            </g>
            {/* the itch is real: it still prickles around her head */}
            <Itch t={t} x={hdx} y={hdy - hop + 10} r={110} on={t > real - 0.1 ? 1 - pr(t, real + 1.2, real + 1.6) : 0} />
            <Confetti t={t} a={dance} x={1100} y={500} n={60} v={1000} />
            <Confetti t={t} a={dance + 2.2} x={700} y={420} n={40} v={900} />
          </Place>
          <Petals t={t} n={20} seed={5} />
          {t > sci - 0.1 && (
            <g transform={`translate(560 ${mix(1180, 960, popIn(t, sci - 0.1, 0.5))})`}>
              <rect x={-420} y={-62} width={840} height={124} rx={18} fill="#fffaf0" stroke={NAVY} strokeWidth={5} />
              <Txt x={0} y={-8} s={36} c={NAVY}>
                why the $1 effect happens
              </Txt>
              <Txt x={0} y={38} s={30} c="#8a4a1e">
                is still debated (Bem, 1967)
              </Txt>
            </g>
          )}
        </g>
      )}
      <Pop t={t} a={three} b={box - 0.95} x={760} y={190} s={96} c={GOLD} edge={NAVY} r={-3}>
        3 minutes!
      </Pop>
      <Pop t={t} a={real} x={620} y={180} s={92} c="#ffffff" edge={PINK} r={-3}>
        the itch is real
      </Pop>
    </g>
  );
};

/* ===== 14  At midnight, the dessert table ... I just cannot reach them. ===== */
const S14: React.FC<T> = ({t}) => {
  const mid = wd(14, 'midnight'),
    tower = wd(14, 'tower'),
    reaches = wd(14, 'reaches'),
    cannot = wd(14, 'cannot'),
    prob = wd(14, 'probably'),
    just = wd(14, 'just'),
    end = LE(14);
  const MX = 1430,
    MY = 1010,
    MH = 700;
  const v = fly(t, [
    [L(14) - 0.4, 1200, 640, 1.14],
    [tower, 1640, 490, 1.3],
    [reaches, 1580, 470, 1.38],
    [cannot + 0.4, 1580, 445, 1.46],
    [prob, 1500, 530, 1.36],
    [end + 0.6, 1020, 600, 1.06],
    [end + 6, 960, 590, 1.03],
  ]);
  const stretch = pr(t, reaches, reaches + 0.5, back) * (1 - pr(t, prob - 0.3, prob + 0.2));
  const nose = pr(t, just, just + 1.2) * 22;
  // she steps up to the tower and reaches: the raised finger stops short of the top bunch
  const step = pr(t, reaches - 0.15, reaches + 0.25, eio);
  const reaching = t > reaches - 0.1;
  const tall = wd(14, 'tall');
  const walkIn = pr(t, L(14) - 0.2, tall, eo);
  const mx = mix(mix(1060, MX, walkIn), 1520, step),
    my = MY - stretch * 26 - Math.sin(step * Math.PI) * 18 - (walkIn < 1 ? Math.abs(Math.sin(t * 7)) * 10 : 0);
  const lean = 7 * stretch;
  const [fx0, fy0] = mAt('meher_think', mx, my, MH, 92, 165, true),
    lr = (lean * Math.PI) / 180,
    fx = mx + (fx0 - mx) * Math.cos(lr) - (fy0 - my) * Math.sin(lr),
    fy = my + (fx0 - mx) * Math.sin(lr) + (fy0 - my) * Math.cos(lr);
  const topY = 760 - 650 * 0.95;
  return (
    <g>
      <Paint />
      <Place id="lawn" v={v} d={1}>
        {[...Array(20)].map((_, i) => (
          <Glow key={i} x={[530, 645, 750, 860, 965, 1080, 1190, 1290, 1530, 1600, 1670, 1780, 690, 840, 1000, 1160, 1300, 1420, 570, 1750][i]} y={[115, 120, 118, 110, 105, 98, 90, 85, 190, 200, 205, 195, 232, 240, 238, 225, 215, 200, 190, 220][i]} r={30 + 8 * sn(t, 1.2, i * 0.17)} c="#fff2b0" o={0.75} />
        ))}
        {/* the fox, far off behind a lantern post, lowers his nose */}
        <Fox t={t} x={1110} y={775} h={110} flip nose={-14 + nose} />
        <GrapeTower t={t} x={1700} y={760} s={0.95 * popIn(t, tower - 0.3, 0.6) + 0.0001} />
        <Shadow x={mx} y={MY + 4} w={330} />
        <Meher t={t} id={reaching ? 'meher_think' : 'meher_proud'} x={mx} y={my} h={MH} sq={stretch * 0.03} mood={t > prob ? 'happy' : t > cannot ? 'cross' : t > reaches ? 'think' : t > tall ? 'shock' : 'happy'} lx={0.8} ly={t > tall ? -0.9 : 0} flip={reaching} a={lean + (walkIn < 1 ? Math.sin(t * 7) * 1.5 : 0)} />
        {t > cannot && t < prob && (
          <g opacity={pr(t, cannot, cannot + 0.3) * (1 - pr(t, prob - 0.3, prob))} strokeLinecap="round">
            <path d={`M${fx + 6} ${fy - 16}L${1700} ${topY + 44}`} stroke="#fff" strokeWidth={14} strokeDasharray="10 14" />
            <path d={`M${fx + 6} ${fy - 16}L${1700} ${topY + 44}`} stroke={PINK} strokeWidth={7} strokeDasharray="10 14" />
            <circle cx={fx + 4} cy={fy - 8} r={11} fill={PINK} stroke="#fff" strokeWidth={4} />
            <circle cx={1700} cy={topY + 40} r={11} fill={PINK} stroke="#fff" strokeWidth={4} />
          </g>
        )}
        <Sparks t={t} n={10} x={1500} y={160} w={400} h={300} r={14} c="#ffffff" />
      </Place>
      <Petals t={t} n={18} seed={9} o={0.9} />
      <Motes t={t} n={28} c="#fff2c0" o={0.55} r={3.6} />
      <Pop t={t} a={prob} b={end + 0.4} x={760} y={200} s={88} c={GOLD} edge={NAVY} r={-3}>
        probably delicious
      </Pop>
      {/* what to remember: a card by the stage, while the party goes on */}
      {t > end + 0.6 && (
        <g transform={`translate(80 ${mix(1200, 250, pr(t, end + 0.6, end + 1.4, eo))})`}>
          <rect x={10} y={14} width={950} height={560} rx={30} fill="#5a2030" opacity=".2" />
          <rect x={0} y={0} width={950} height={560} rx={30} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
          <rect x={0} y={0} width={950} height={100} rx={30} fill={GOLD} stroke={NAVY} strokeWidth={6} />
          <rect x={3} y={60} width={944} height={40} fill={GOLD} />
          <text x={475} y={70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={52} fill={NAVY}>
            REMEMBER
          </text>
          {['Two clashing cognitions: dissonance', 'Fix it: change behaviour or attitude', 'Tiny reward for a lie: belief shifts', 'We defend what we chose and paid for'].map((r, i) => {
            const q = pr(t, end + 1.2 + i * 0.4, end + 1.6 + i * 0.4, eo);
            return (
              <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
                <circle cx={70} cy={168 + i * 104} r={28} fill={GOLD} stroke={NAVY} strokeWidth={4} />
                <text x={70} y={181 + i * 104} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={NAVY}>
                  {i + 1}
                </text>
                <text x={116} y={181 + i * 104} fontFamily={fontFamily} fontWeight={800} fontSize={38} fill={NAVY}>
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
  {C: S1, from: ['#f2e93a', 1250, 560]},
  {C: S2, from: ['#fff1c0', 340, 220]},
  {C: S3, from: ['#ffb21f', 1180, 900]},
  {C: S4, from: ['#ffe7f0', 1000, 380]},
  {C: S5, k: 'zoom'},
  {C: S6, from: ['#fff3c8', 960, 600]},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#d8f0c8', 960, 690]},
  {C: S9, from: ['#ffe7f0', 1100, 400]},
  {C: S10, from: ['#ff8cc0', 960, 540]},
  {C: S11, k: 'zoom'},
  {C: S12, from: ['#fff3c0', 760, 500]},
  {C: S13, from: ['#3cae6a', 1300, 470]},
  {C: S14, from: ['#fff2b0', 1600, 300]},
];
void [Rays, Spark, ei, kf, rnd, MARI];
