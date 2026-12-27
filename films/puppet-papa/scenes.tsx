// "Why Can't a Puppet Say Papa?" One scene for each spoken line, joined by hand below.
// Every moment is tied to a spoken word with wd(line, word), so the pictures always follow the voice.
import React from 'react';
import {Confetti, L, LE, Layer, Motes, Pic, Place, Poof, Rays, Recap, blink, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Big, BigTooth, Breath, Burst, Bust, Card, Chair, Clock, FrontRow, INK, Iris, King, LipDoor, Lounger, Man, Mouth, NOSE, NOSEWAY, Note, Paint, Photo, Puff, Push, ROWS, SEAT, SPOT, Sign, SnapRing, Spot, Tile, Tomato, UP, Wash, beats, chat, popIn, say, type MouthP} from './cast';

/* ---- pieces several scenes share ---- */
/** the soft hall behind the big mouth, washed in the colour of the row */
const Soft: React.FC<{t: number; c?: string; v?: View; o?: number; id?: string}> = ({t, c = '#fff3d6', v = fly(t, [[0, 960, 540, 1.12]]), o = 0.5, id = 'stage_blur'}) => (
  <g>
    <Place id={id} v={v} d={0.6} />
    <Wash o={o} c={c} />
    <Rays x={600} y={520} c="#ffffff" o={0.28} a={t * 5} n={12} />
    <Motes t={t} n={26} c="#ffffff" o={0.9} r={5} />
  </g>
);
/** the whole alphabet table, five rows of five. The row being said is larger; lit() says how bright each letter is */
const Table: React.FC<{t: number; x?: number; y?: number; focus?: number; lit: (r: number, i: number) => number; o?: number; nose?: (r: number) => number; dy?: number}> = ({t, x = 1480, y = 310, focus = -1, lit, o = 1, nose, dy = 128}) => (
  <g opacity={o}>
    {ROWS.map((row, r) => (
      <g key={r}>
        {focus === r && <rect x={x - 352} y={y + r * dy - 66} width={704} height={132} rx={34} fill="#fff" opacity=".85" />}
        {row.letters.map((ch, i) => {
          const q = lit(r, i),
            n = i === 4 && nose ? nose(r) : 0;
          return <Tile key={i} x={x + (i - 2) * 134} y={y + r * dy + (q > 0 && q < 1 ? -26 * Math.sin(q * Math.PI) : 0)} s={(focus === r ? 122 : 100) * (1 + 0.16 * Math.sin(cl(n) * Math.PI))} ch={ch} c={n > 0.5 ? NOSE.c : row.c} pale={n > 0.5 ? NOSE.pale : row.pale} lit={n > 0.5 ? 1 : q} r={sn(t, 3, rnd(r * 5 + i)) * 2} o={focus >= 0 && focus < r ? 0.6 : 1} />;
        })}
      </g>
    ))}
  </g>
);
/** one row being said: the mouth on the left does it, the table on the right lights up */
const RowShot: React.FC<{t: number; row: number; at: [number, number, number?][]; letters: number[]; hold?: number; a: number; out?: number; v: View; edge?: number; ghost?: number; glow?: number; extra?: any; inside?: any; mouth?: Partial<MouthP>; sign: number}> = ({t, row, at, letters, hold = 0, a, out = 1e9, v, edge = 0, ghost, glow, extra, inside, mouth, sign}) => {
  const s = say(t, at, hold);
  return (
    <g>
      <Soft t={t} c={ROWS[row].pale} v={v} />
      <Layer v={v}>
        <Mouth t={t} x={610} y={520} s={1} {...s} edge={edge} ghost={ghost} glow={glow ?? s.press} hum={s.press > 0.2 || s.puff > 0 ? 0.8 : 0.2} {...mouth}>
          <Breath t={t} path={UP} n={12} v={0.3} end={0.5} />
          {s.puff >= 0 && <Puff q={s.puff} x={950} y={526} />}
          {inside}
        </Mouth>
      </Layer>
      <Table t={t} focus={row} lit={(r, i) => (r < row ? (i < 4 ? 1 : 0) : r > row ? 0 : letters[i] === undefined ? 0 : pr(t, letters[i], letters[i] + 0.3))} o={pr(t, a, a + 0.3) * (1 - pr(t, out - 0.75, out - 0.45))} />
      <Sign t={t} a={sign} b={out} x={1480} y={140} row={ROWS[row]} s={72} />
      {extra}
      <Note />
    </g>
  );
};
/** her lips in a round window: proof that they are not moving, or that they are */
const LipCam: React.FC<{t: number; a: number; b?: number; x: number; y: number; r?: number; snap?: number; label?: string; c?: string}> = ({t, a, b = 1e9, x, y, r = 170, snap = 0, label, c = '#22a35c'}) => {
  const k = popIn(t, a) * (1 - pr(t, b - 0.2, b, ei));
  if (t < a || k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle cy={8} r={r + 12} fill="#1a2350" opacity=".2" />
      <clipPath id="lipcam">
        <circle r={r} />
      </clipPath>
      <circle r={r + 11} fill={snap > 0.3 ? '#e5306f' : c} stroke="#fff" strokeWidth={7} />
      <g clipPath="url(#lipcam)">
        <rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#cfe6ff" />
        <Bust t={t} x={0} y={-r * 1.62} k={r / 40} snap={snap} open={0.2} />
      </g>
      {label && (
        <g transform={`translate(0 ${r + 14})`}>
          <rect x={-label.length * 13 - 26} y={-30} width={label.length * 26 + 52} height={62} rx={20} fill={snap > 0.3 ? '#e5306f' : c} stroke="#fff" strokeWidth={5} />
          <text textAnchor="middle" y={15} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#fff">
            {label}
          </text>
        </g>
      )}
    </g>
  );
};
const STAR = 'M0 -30L9 -10L30 -8L14 7L19 28L0 17L-19 28L-14 7L-30 -8L-9 -10Z';
/** lamps running round the painted arch */
const Bulbs: React.FC<{t: number; on: number}> = ({t, on}) => (
  <g>
    {[60, 1860].flatMap((x) =>
      [88, 182, 278, 374, 468, 562, 656, 750, 850].map((y, i) => {
        const k = on * (0.35 + 0.65 * Math.max(0, sn(t, 0.9, -i / 9)));
        return <circle key={x + '-' + y} cx={x} cy={y} r={mix(18, 48, k)} fill="#fff3a6" opacity={0.65 * k} />;
      }),
    )}
  </g>
);

/* ---- 0. Say papa. Now without closing your lips. ---- */
const S0: React.FC<{t: number}> = ({t}) => {
  const papa = wd(0, 'papa'),
    again = wd(0, 'again'),
    notC = wd(0, 'not'),
    lips = wd(0, 'lips'),
    can = wd(0, 'cannot'),
    why = wd(0, 'why'),
    T = wd(0, 'Tonight'),
    ruin = wd(0, 'ruin'),
    eve = wd(0, 'evening');
  const LX = 1468,
    LY = 300;
  const snap = Math.max(beats(t, [papa + 0.02, papa + 0.3], 0.07, 0.13), beats(t, [again + 0.05, again + 0.32], 0.07, 0.12)),
    finger = pr(t, wd(0, 'but'), wd(0, 'this')) * (1 - pr(t, can - 0.1, can + 0.2)),
    v0 = fly(t, [[0, 1330, 330, 1.5], [again, 1360, 330, 1.6], [notC, 1420, 340, 1.75], [can, 1440, 340, 1.6], [why, LX - 60, 350, 1.8], [T + 0.1, LX, LY + 66, 11]], 0.7),
    v = knock(knock(v0, t, papa, 12, 0.3), t, again, 12, 0.3);
  const mirror = (
    <g>
      <Place id="dressing" v={v} d={1}>
        <clipPath id="s0m">
          <circle cx={1567} cy={322} r={262} />
        </clipPath>
        <g clipPath="url(#s0m)">
          <rect x={1300} y={50} width={540} height={540} fill="#dff1ff" opacity=".7" />
          <King t={t} x={1712} y={430} s={1.12} feel={t > can ? 'sly' : finger > 0.3 ? 'disgust' : 'grand'} lx={t > can ? 0 : -0.9} ly={0.3} hop={beats(t, [can + 0.05], 0.1, 0.3) * 18} slip={pr(t, can, can + 0.3) * 0.5} />
          <Bust t={t} x={LX} y={LY} k={1.02} a={sn(t, 3.4) * 1.5} snap={snap} open={mix(0.2, 0.7, finger)} feel={finger > 0.3 ? 'worry' : 'calm'} lx={finger * 0.2} ly={finger * 0.8} />
          {finger > 0 && (
            <g transform={`translate(${LX - 45} ${LY + 68}) scale(0.6)`} opacity={finger}>
              {[-1, 1].map((d) => (
                <path key={d} d="M-8 -8V-30H-20L0 -54L20 -30H8V-8Z" transform={`rotate(${d < 0 ? 0 : 180}) translate(0 ${-6 - finger * 6 - sn(t, 0.6) * 5})`} fill="#ffd12b" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              ))}
            </g>
          )}
          <Puff q={t - lips} x={LX + 26} y={LY + 66} s={0.62} />
          <Puff q={t - lips - 0.36} x={LX + 26} y={LY + 60} s={0.5} />
        </g>
        <SnapRing t={t} a={papa} x={LX} y={LY + 66} r={150} />
        <SnapRing t={t} a={again} x={LX} y={LY + 66} r={150} />
        <path d="M1400 190Q1470 90 1600 80" stroke="#fff" strokeWidth={10} opacity=".55" fill="none" strokeLinecap="round" />
      </Place>
      <Motes t={t} n={20} c="#fff" o={0.7} />
      <Big t={t} a={wd(0, 'say')} b={again - 0.4} x={400} y={360} s={92} c="#fff">Say</Big>
      <Big t={t} a={papa} b={again - 0.4} x={400} y={540} s={190} c="#ffd12b" r={-4}>papa</Big>
      <Big t={t} a={again} b={can - 0.1} x={410} y={330} s={92} c="#fff">Again, but</Big>
      <Big t={t} a={notC} b={can - 0.1} x={410} y={500} s={124} c="#ff7aa5" r={-3}>lips open!</Big>
      <Big t={t} a={can} b={why - 0.1} x={400} y={440} s={128} c="#ffd12b" r={-5}>You can't!</Big>
    </g>
  );
  const sp = fly(t, [[T, 760, 600, 1.4], [ruin, 960, 560, 1.18], [eve + 1, 900, 560, 1.32]]);
  const bow = pr(t, wd(0, 'somebody\'s'), eve, eio) * (1 - pr(t, eve + 0.5, eve + 0.9, eio));
  return (
    <g>
      <Paint />
      {t < T + 0.7 && mirror}
      {t > why - 0.05 && t < T + 0.25 && <Big t={t} a={why} b={T + 0.2} x={960} y={950} s={170} c="#ffd12b" r={-3}>Why not?</Big>}
      <Iris t={t} a={T - 0.12} x={960} y={560} c="#ff7aa5" d={0.55}>
        <Place id="stage_blur" v={knock(sp, t, ruin + 0.32, 20, 0.5)} d={1}>
          <Spot x={660} y={905} w={330} o={0.9} from={760} />
          <Man t={t} id="oops" x={600} y={905} k={0.6} feel={t < ruin ? 'worry' : 'shock'} lx={0.6} ly={-0.1} snap={beats(t, [wd(0, 'question'), eve], 0.08, 0.35)} king={{feel: 'grand', a: 14 + bow * 58, s: 1.15, armR: 34 - 80 * bow, armL: 34 - 50 * bow, slip: bow * 0.9, jaw: beats(t, [wd(0, 'going'), ruin], 0.1, 0.2) * 0.5}} />
          {/* the evening begins to go wrong: a sandbag lands where he was looking */}
          <g transform={`translate(1290 ${mix(-960, 0, pr(t, ruin, ruin + 0.32, ei))})`} stroke={INK} strokeWidth={5}>
            <path d="M0 -900V690" stroke="#a9814a" strokeWidth={9} />
            <path d="M-70 720Q-94 910 -60 908H60Q94 910 70 720Q0 690 -70 720Z" fill="#d9b36a" />
            <path d="M-54 724Q0 750 54 724" fill="none" />
            <text textAnchor="middle" y={845} fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#7a4a1c" stroke="none">
              OOPS
            </text>
          </g>
          <Poof t={t} a={ruin + 0.3} x={1290} y={900} r={150} c="#fff2d8" />
        </Place>
        <Big t={t} a={T} b={ruin - 0.1} x={1380} y={330} s={150} c="#ffd12b" r={-2}>Tonight...</Big>
        <Big t={t} a={ruin} x={1380} y={250} s={110} c="#fff" r={2}>one ruined</Big>
        <Big t={t} a={eve} x={1380} y={400} s={150} c="#ffd12b" r={-3}>evening</Big>
      </Iris>
    </g>
  );
};

/* ---- 1. The talent show, the still lips, the rude king ---- */
const Curtain: React.FC<{t: number; open: number; x0: number; x1: number; y0: number; y1: number; c?: [string, string]}> = ({t, open, x0, x1, y0, y1, c = ['#2f62c9', '#1f479c']}) => {
  if (open >= 1) return null;
  const w = (x1 - x0) / 2;
  return (
    <g>
      {[0, 1].map((d) =>
        [...Array(7)].map((_, i) => {
          const f = (w / 7) * (1 - open),
            x = d ? x1 - (i + 1) * f : x0 + i * f;
          return <path key={d + '-' + i} d={`M${x} ${y0}H${x + f + 1}L${x + f + 1 + sn(t, 1.4, i * 0.2) * 6 * (0.3 + open)} ${y1}H${x + sn(t, 1.4, i * 0.2) * 6 * (0.3 + open)}Z`} fill={c[i % 2]} stroke="#16336f" strokeWidth={3} />;
        }),
      )}
      {[0, 1].map((d) => (
        <rect key={d} x={d ? x1 - w * (1 - open) : x0} y={y1 - 26} width={w * (1 - open)} height={30} rx={6} fill="url(#qGold)" stroke="#8a5a1e" strokeWidth={3} />
      ))}
    </g>
  );
};
const S1: React.FC<{t: number}> = ({t}) => {
  const tal = wd(1, 'talent'),
    ven = wd(1, 'ventriloquist'),
    talks = wd(1, 'talks'),
    lips = wd(1, 'lips'),
    never = wd(1, 'never'),
    b = wd(1, 'puppet') - 0.15,
    c = wd(1, 'puppet', 2) - 0.2,
    rude = wd(1, 'rude'),
    king = wd(1, 'king'),
    has = wd(1, 'has'),
    op = wd(1, 'opinions'),
    ab = wd(1, 'about'),
    ev = wd(1, 'everybody');
  if (t < b) {
    const v = fly(t, [[L(1) - 0.4, 960, 560, 1.04], [tal, 960, 540, 1.1], [ven, 900, 560, 1.25], [b, 860, 560, 1.36]]);
    return (
      <g>
        <Paint />
        <Place id="stage" v={v} d={1}>
          <Spot x={690} y={900} w={300} o={pr(t, tal + 0.3, tal + 0.8)} from={960} />
          <Man t={t} id="show" x={640} y={902} k={0.55} feel="calm" open={0.2} king={{s: 1.2, jaw: beats(t, [ven, ven + 0.24, ven + 0.48, ven + 0.72], 0.08, 0.1), hop: beats(t, [wd(1, 'she')], 0.1, 0.3) * 20, lx: 0}} />
          <Curtain t={t} open={pr(t, tal, tal + 0.8, eio)} x0={436} x1={1484} y0={226} y1={908} />
          <Bulbs t={t} on={pr(t, L(1), tal)} />
          {/* the show board flies up out of the way */}
          <g transform={`translate(960 ${mix(470, -190, pr(t, wd(1, 'show') + 0.35, wd(1, 'she') + 0.1, eio))}) rotate(${sn(t, 1.8) * 1.6})`}>
            <path d="M-300 -110V-620M300 -110V-620" stroke="#c98a22" strokeWidth={8} />
            <rect x={-400} y={-120} width={800} height={240} rx={32} fill="url(#qGold)" stroke={INK} strokeWidth={6} />
            <rect x={-376} y={-98} width={752} height={196} rx={22} fill="#e0304c" stroke={INK} strokeWidth={4} />
            <text textAnchor="middle" y={-14} fontFamily={fontFamily} fontWeight={800} fontSize={58} fill="#ffe685">
              THE SCHOOL
            </text>
            <text textAnchor="middle" y={70} fontFamily={fontFamily} fontWeight={800} fontSize={92} fill="#fff">
              TALENT SHOW
            </text>
          </g>
        </Place>
        <Confetti t={t} a={tal + 0.4} x={960} y={200} n={40} v={900} />
        <Big t={t} a={ven} b={b + 0.1} x={1330} y={400} s={112} c="#ffd12b" r={-3}>ventriloquist</Big>
      </g>
    );
  }
  if (t < c) {
    const v = fly(t, [[b, 660, 480, 1.25], [talks, 640, 500, 1.36], [wd(1, 'and', 2), 660, 500, 1.36], [lips, 1330, 500, 1.36], [c, 1350, 520, 1.5]]),
      q = pr(t, never, never + 0.35);
    return (
      <g>
        <Paint />
        <Place id="stage_blur" v={v} d={0.7} />
        <Layer v={v}>
          <King t={t} x={660} y={730} s={3} feel={t < lips ? 'grand' : 'sly'} jaw={chat(t, wd(1, 'puppet') + 0.1, c, 0.23)} lx={t < lips ? 0 : 0.9} armR={34 + chat(t, talks, c, 0.6) * -60} hop={chat(t, b, c, 0.46) * 12} />
          {/* he is loud: only noise comes out, no words yet */}
          {[0, 1, 2].map((i) => {
            const p = (t * 1.3 + i / 3) % 1;
            return <path key={i} d={`M${860 + p * 150} ${470 - 60 - p * 60}Q${930 + p * 190} 440 ${860 + p * 150} ${500 + p * 60}`} stroke="#ff7a2f" strokeWidth={15} fill="none" strokeLinecap="round" opacity={(1 - p) * 0.9} />;
          })}
          <Bust t={t} x={1350} y={430} k={2} open={0.18} lx={-0.8 + pr(t, lips, lips + 0.3) * 0.8} feel="calm" />
          {/* a ruler for the lips */}
          <g transform={`translate(${mix(1990, 1350, q)} 654)`} stroke={INK} strokeWidth={5}>
            <rect x={-230} y={0} width={460} height={66} rx={10} fill="#ffd36a" />
            {[...Array(23)].map((_, i) => (
              <path key={i} d={`M${-220 + i * 20} 0v${i % 5 ? 18 : 32}`} strokeWidth={4} />
            ))}
          </g>
        </Layer>
        <Big t={t} a={talks} b={wd(1, 'and', 2) + 0.2} x={290} y={420} s={108} c="#ffb24a" r={-4}>He talks</Big>
        <Big t={t} a={lips} b={c + 0.1} x={1610} y={330} s={112} c="#fff" r={-3}>Her lips</Big>
        <Big t={t} a={never} b={c + 0.1} x={1610} y={500} s={168} c="#ffd12b" r={-3}>0 mm</Big>
      </g>
    );
  }
  const v = fly(t, [[c, 330, 640, 1.5], [rude, 430, 640, 1.5], [op, 960, 640, 1.42], [ab, 1300, 640, 1.42], [ev, 960, 560, 1.06]]);
  const kx = kf(t, [[c, 1500], [rude, 1500], [op, 1590], [ab - 0.1, 1590], [ab + 0.3, 330], [ev, 340]]);
  return (
    <g>
      <Paint />
      <FrontRow t={t} v={v} all={{lx: 0.3, ly: 0.1}} kaka={{feel: t > rude ? 'shock' : 'calm', up: beats(t, [rude], 0.05, 0.4) * 14}} chacha={{feel: t > king ? 'shock' : 'calm', up: beats(t, [king], 0.05, 0.4) * 14}} tomato={{feel: t > has ? 'happy' : 'calm'}} dada={{feel: t > op ? 'laugh' : 'calm'}} papa={{feel: t > ab ? 'think' : 'calm'}} mama={{feel: t > ab ? 'happy' : 'calm'}}
        front={
          <g>
            <Card t={t} a={rude} x={196} y={358} s={48} r={-5} pin>TOO WIDE</Card>
            <Card t={t} a={king} x={468} y={462} s={44} r={4} pin>TOO YOUNG</Card>
            <Card t={t} a={has} x={704} y={624} s={42} r={-4} c="#d9f7dd" pin>VERY NICE</Card>
            <Card t={t} a={op} x={972} y={430} s={48} r={4} pin>ANTIQUE</Card>
            <Card t={t} a={ab} x={1236} y={318} s={42} r={-4} pin>WHO IS THIS?</Card>
            <Card t={t} a={ab + 0.35} x={1520} y={450} s={42} r={5} pin>EXTRA SHINY</Card>
          </g>
        }
      />
      <King t={t} x={kx} y={mix(1500, 905, popIn(t, c, 0.5))} s={2.5} flip={t > ab + 0.1} feel={t > ab ? 'disgust' : 'sly'} jaw={beats(t, [rude, king, has, op, ab, ev, ev + 0.25], 0.08, 0.16)} lx={-0.9} ly={0.1} armR={-10 + beats(t, [rude, king, op, ab], 0.12, 0.3) * -40} />
      {t > ev && (
        <g transform={`translate(1130 150) scale(${popIn(t, ev) * 0.86}) rotate(${-4 + sn(t, 1.4) * 2})`}>
          <rect x={-330} y={-92} width={660} height={184} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={8} />
          <text textAnchor="middle" y={34} fontFamily={fontFamily} fontWeight={800} fontSize={96} fill="#e0304c">
            AND YOU
          </text>
        </g>
      )}
    </g>
  );
};

/* ---- 2. Kaka, Chacha, Dada: perfect. Papa: snap ---- */
const FAMILY: [string, string, number][] = [['uncle', 'KAKA', 196], ['young', 'CHACHA', 440], ['grandfather', 'DADA', 963], ['papa', 'PAPA', 1230], ['mother', 'MAMA', 1510]];
const S2: React.FC<{t: number}> = ({t}) => {
  const must = wd(2, 'must'),
    greet = wd(2, 'greet'),
    whole = wd(2, 'whole'),
    fam = wd(2, 'family'),
    front = wd(2, 'front'),
    b = wd(2, 'She') - 0.12,
    kaka = wd(2, 'Kaka'),
    chacha = wd(2, 'Chacha'),
    dada = wd(2, 'Dada'),
    pf = [1, 2, 3].map((n) => wd(2, 'Perfect', n)),
    papa = wd(2, 'Papa'),
    snaps = [1, 2, 3].map((n) => wd(2, 'snap', n)),
    baba = wd(2, 'Baba'),
    mama = wd(2, 'Mama'),
    why = wd(2, 'Why');
  if (t < b) {
    const v = fly(t, [[L(2) - 0.4, 960, 560, 1.03], [must, 340, 640, 1.4], [fam, 960, 640, 1.4], [front, 1300, 640, 1.4], [b, 1240, 620, 1.3]]),
      at = [must, greet, whole, fam, wd(2, 'in')];
    return (
      <g>
        <Paint />
        <FrontRow t={t} v={v} all={{feel: 'happy', lx: sn(t, 5) * 0.5}} dada={{feel: 'calm'}} chacha={{feel: 'happy', up: beats(t, [greet], 0.1, 0.3) * 12}}
          front={FAMILY.map(([id, n, x], i) => (
            <Card key={id} t={t} a={at[i]} x={x + 6} y={i === 3 ? 420 : 450} s={48} r={i % 2 ? 4 : -4} c="#fff" fg="#2557bd" pin>
              {n}
            </Card>
          ))}
        />
        <King t={t} x={mix(2300, 1660, popIn(t, L(2) - 0.2, 0.5))} y={930} s={2.3} feel="bored" ly={0.4} lx={-0.8} jaw={beats(t, [greet, fam], 0.1, 0.2)} a={-6} />
      </g>
    );
  }
  if (t < papa - 0.08) {
    const v = fly(t, [[b, 1180, 520, 1.12], [kaka, 1190, 510, 1.2], [dada, 1200, 520, 1.26]]),
      ph: [string, number, number, number, string][] = [['uncle', 1318, 150, kaka, 'KAKA'], ['young', 1300, 402, chacha, 'CHACHA'], ['grandfather', 1468, 590, dada, 'DADA'], ['papa', 1706, 570, 1e9, 'PAPA'], ['mother', 1820, 350, 1e9, 'MAMA']],
      jaw = beats(t, [kaka, kaka + 0.3, chacha, chacha + 0.3, dada, dada + 0.28], 0.08, 0.14);
    return (
      <g>
        <Paint />
        <Place id="dressing" v={v} d={1}>
          <Man t={t} id="practise" x={880} y={1046} k={0.72} feel="calm" open={0.18} lx={0.9} king={{feel: t > pf[0] ? 'grand' : 'bored', jaw, lx: 0.8, s: 1.2, armR: 20 - beats(t, [kaka, chacha, dada], 0.1, 0.5) * 40, hop: beats(t, pf, 0.1, 0.25) * 24}} />
          {ph.map(([id, x, y, a], i) => (
            <g key={id}>
              <Photo t={t} id={id} x={x} y={y} r={92} s={popIn(t, b + 0.1 + i * 0.08) * (1 + 0.16 * beats(t, [a], 0.1, 0.5))} feel={t > (pf[i] ?? 1e9) ? 'happy' : 'calm'} a={sn(t, 3, i * 0.2) * 3} />
              {t > (pf[i] ?? 1e9) && <path d={STAR} transform={`translate(${x + 74} ${y - 74}) scale(${1.5 * popIn(t, pf[i])}) rotate(${sn(t, 1.6, i) * 12})`} fill="url(#qGold)" stroke={INK} strokeWidth={4} />}
            </g>
          ))}
          {/* the verdict appears on the glass */}
          {[[kaka, chacha, 'Kaka'], [chacha, dada, 'Chacha'], [dada, papa, 'Dada']].map(([a, e, w], i) => (
            <g key={i}>
              <Big t={t} a={a as number} b={(e as number) - 0.05} x={1572} y={250} s={90} c="#fff" r={-3}>
                {w as string}
              </Big>
              <Big t={t} a={pf[i]} b={(e as number) - 0.05} x={1572} y={360} s={68} c="#8df0a8" r={3}>perfect!</Big>
              <Burst t={t} a={pf[i]} x={1572} y={340} n={12} r={230} />
            </g>
          ))}
        </Place>
        <LipCam t={t} a={wd(2, 'practises') + 0.35} x={205} y={820} r={150} label="lips still" />
      </g>
    );
  }
  if (t < why - 0.1) {
    // three hard cuts, each one closer
    const n = t < baba - 0.08 ? 0 : t < mama - 0.08 ? 1 : 2,
      start = [papa, baba, mama][n],
      hit = snaps[n],
      last = n === 2 && t > hit + 0.12;
    if (last) {
      const vv = knock(fly(t, [[hit, 760, 520, 1.3], [why, 800, 520, 1.42]]), t, hit + 0.12, 24, 0.4);
      return (
        <g>
          <Paint />
          <Place id="dressing" v={vv} d={1}>
            <Man t={t} id="oops" x={720} y={1040} k={0.72} feel="shock" lx={0.7} snap={1} king={{feel: 'shock', slip: 1, s: 1.2, jaw: 0.9, lx: -0.9}} />
          </Place>
          <Big t={t} a={hit} x={1480} y={840} s={200} c="#ff7aa5" r={7}>SNAP!</Big>
        </g>
      );
    }
    const k = [2.7, 4.1, 6.2][n] * mix(1, 1.08, pr(t, start, hit + 0.8)),
      sn2 = Math.max(beats(t, [start, start + 0.28], 0.08, 0.1), pr(t, hit - 0.06, hit) * 1),
      cy = 520 - 66 * k * 0.75,
      vv = knock(knock(fly(t, [[start, 1200, 500, 1.6]]), t, hit, 30, 0.4), t, start, 14, 0.3),
      jx = (vv.cx - 1200) * 2;
    return (
      <g>
        <Paint />
        <Place id="dressing" v={vv} d={1} />
        <Wash o={0.45} c={['#ffd3e2', '#ffc2d6', '#ffb0ca'][n]} />
        <Rays x={960} y={560} c="#fff" o={0.5} a={t * 22} n={16} />
        <Bust t={t} x={960 + jx} y={cy + 60} k={k} snap={sn2} open={0.25} feel={t > hit ? 'shock' : 'calm'} lx={0.9} ly={0.2} />
        <SnapRing t={t} a={start} x={960} y={cy + 60 + 63 * k} r={300} />
        <SnapRing t={t} a={hit} x={960} y={cy + 60 + 63 * k} r={620} />
        <SnapRing t={t} a={hit + 0.12} x={960} y={cy + 60 + 63 * k} r={760} />
        <Big t={t} a={start} b={hit + 0.05} x={n === 2 ? 270 : 330} y={n === 2 ? 180 : 250} s={[180, 170, 135][n]} c="#fff" r={-6}>
          {['Papa', 'Baba', 'Mama'][n]}
        </Big>
        <Big t={t} a={hit} x={n ? 370 : 1560} y={n ? 880 : 260} s={n ? 180 : 200} c="#ffd12b" r={n ? -8 : 8}>SNAP!</Big>
      </g>
    );
  }
  const v = fly(t, [[why, 960, 540, 1.1], [LE(2) + 1, 1080, 540, 1.3]]);
  return (
    <g>
      <Paint />
      <Place id="frontrow_blur" v={v} d={0.6} />
      <Wash o={0.3} />
      {[0, 1, 2].map((i) => (
        <Photo key={i} t={t} id={['uncle', 'young', 'grandfather'][i]} x={250 + i * 250} y={660} r={105} s={popIn(t, why - 0.08)} />
      ))}
      <rect x={110} y={530} width={780} height={270} rx={40} fill="#fffdf8" opacity={0.62} />
      {[0, 1].map((i) => (
        <g key={i}>
          <Photo t={t} id={['papa', 'mother'][i]} x={1140 + i * 460} y={620 + sn(t, 1.2, i / 2) * 8} r={205} c="#e5306f" bg="#ffe0ec" s={popIn(t, why - 0.02 + i * 0.08)} feel="think" lx={i ? -0.9 : 0.9} />
        </g>
      ))}
      <Big t={t} a={wd(2, 'only')} x={960} y={190} s={140} c="#ffd12b" r={-2}>Why only them?</Big>
    </g>
  );
};

/* ---- 3. Not in the mirror. In the alphabet: a map ---- */
const Glyph: React.FC<{t: number; ch: string; x: number; y: number; c: string; look: number; up?: number}> = ({t, ch, x, y, c, look, up = 0}) => (
  <g transform={`translate(${x} ${y - up}) rotate(${sn(t, 2.7, look) * 1.5})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-46 0V-60M46 0V-60M-46 0h-24M46 0h24" stroke={INK} strokeWidth={13} fill="none" />
    <text textAnchor="middle" y={-56} fontFamily={fontFamily} fontWeight={800} fontSize={350} fill={c} stroke={INK} strokeWidth={12} paintOrder="stroke">
      {ch}
    </text>
    {[-30, 30].map((d) => (
      <g key={d} transform={`translate(${d} -335)`}>
        <ellipse rx={23} ry={28 * (1 - blink(t, look) * 0.9)} fill="#fff" stroke={INK} strokeWidth={5} />
        <circle cx={look * 11} cy={-6} r={11} fill={INK} />
      </g>
    ))}
  </g>
);
const S3: React.FC<{t: number}> = ({t}) => {
  const not = wd(3, 'not'),
    mir = wd(3, 'mirror'),
    alp = wd(3, 'alphabet'),
    b = wd(3, 'In', 3) - 0.15,
    A = wd(3, 'A', 2),
    B = wd(3, 'B'),
    hear = wd(3, 'hear'),
    c = wd(3, 'But') - 0.1,
    san = wd(3, 'Sanskrit'),
    ord = wd(3, 'order'),
    map = wd(3, 'map'),
    ins = wd(3, 'inside');
  if (t < b) {
    const v = fly(t, [[L(3) - 0.4, 1280, 420, 1.35], [not, 1330, 420, 1.45], [alp, 1000, 520, 1.2], [b, 1000, 540, 1.3]]),
      f = pr(t, alp, alp + 0.75, eio);
    return (
      <g>
        <Paint />
        <Place id="dressing" v={v} d={1}>
          <clipPath id="s3m">
            <circle cx={1567} cy={322} r={262} />
          </clipPath>
          <g clipPath="url(#s3m)" opacity={1 - pr(t, wd(3, 'It') - 0.1, wd(3, 'It') + 0.4)}>
            {/* the reflection stays a moment too long */}
            <Bust t={t} x={1540} y={300} k={1} feel="think" lx={-0.8} open={0.2} />
          </g>
          <g transform={`translate(1567 322) scale(${popIn(t, not) * (1 - pr(t, wd(3, 'It') - 0.1, wd(3, 'It') + 0.3))})`} strokeLinecap="round">
            <path d="M-130 -130L130 130M130 -130L-130 130" stroke="#fff" strokeWidth={74} />
            <path d="M-130 -130L130 130M130 -130L-130 130" stroke="#e8364a" strokeWidth={48} />
          </g>
          <Man t={t} id="practise" x={t < mir + 0.15 ? 960 : 900} y={1046} k={0.72} flip={t > mir + 0.15} feel={t > alp ? 'happy' : 'think'} open={0.2} lx={0.8} king={{s: 1.2, feel: t > alp ? 'shock' : 'grand', lx: t > alp ? 0 : -0.9, slip: pr(t, alp - 0.1, alp + 0.1) * 0.9, hop: beats(t, [alp], 0.12, 0.2) * 30}} />
          <g transform={`translate(${mix(640, 440, eo(f))} ${mix(170, 720, f)}) rotate(${sn(t, 0.8) * 22 * (1 - f) - 8}) scale(${popIn(t, alp, 0.3)})`} stroke={INK} strokeWidth={4}>
            <path d="M-110 -70L0 -86L110 -70V76L0 60L-110 76Z" fill="#fff6d6" />
            <path d="M0 -86V60" stroke="#c9a868" />
            <text x={-54} y={24} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={76} fill="#1f8fe0" stroke="none">
              क
            </text>
            <text x={54} y={24} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={76} fill="#22a35c" stroke="none">
              च
            </text>
          </g>
        </Place>
        <Motes t={t} n={20} c="#fff" o={0.7} />
        <Big t={t} a={wd(3, 'answer')} b={mir + 0.1} x={350} y={120} s={92} c="#fff" r={-3}>The answer?</Big>
        <Big t={t} a={alp} b={b + 0.1} x={1430} y={300} s={116} c="#ffd12b" r={3}>the alphabet!</Big>
      </g>
    );
  }
  const lift = (
    <g>
      <Place id="dressing" v={fly(t, [[b, 700, 620, 1.32], [A, 960, 600, 1.2], [c, 980, 600, 1.24]])} d={1}>
        <Man t={t} id="study" x={620} y={1046} k={0.72} feel={t > hear ? 'shock' : 'think'} open={0.2} lx={0.9} ly={-0.4} />
        {/* A and B, two strangers in a lift */}
        <g transform={`translate(1290 1010) scale(${popIn(t, wd(3, 'English') - 0.2, 0.4)})`} stroke={INK} strokeWidth={7}>
          <rect x={-370} y={-700} width={740} height={712} rx={16} fill="#aebdd3" />
          <rect x={-318} y={-600} width={636} height={612} fill="#fdf3dc" />
          <path d="M-318 -600H318V-470H-318Z" fill="#f4dfb1" stroke="none" />
          <rect x={-120} y={-684} width={240} height={66} rx={12} fill="#2b1a2e" />
          <text textAnchor="middle" y={-634} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#ffb24a" stroke="none">
            {3 + Math.floor(cl((t - A) / 3) * 4)}
          </text>
          <path d="M-72 -638l20 -28l20 28Z" fill="#ffb24a" stroke="none" />
          <g stroke="none">
            <Glyph t={t} ch="A" x={-160} y={0} c="#ff8b5a" look={-1} up={beats(t, [A], 0.12, 0.2) * 40} />
            <Glyph t={t} ch="B" x={160} y={0} c="#5aa7ff" look={1} up={beats(t, [B], 0.12, 0.2) * 40} />
          </g>
          <clipPath id="s3lift">
            <rect x={-318} y={-600} width={636} height={612} />
          </clipPath>
          <g clipPath="url(#s3lift)">
            <rect x={mix(-318, -640, pr(t, A - 0.35, A + 0.2, eio))} y={-600} width={318} height={612} fill="#d7e1ee" />
            <rect x={mix(0, 322, pr(t, A - 0.35, A + 0.2, eio))} y={-600} width={318} height={612} fill="#d7e1ee" />
          </g>
        </g>
        {/* the king listens very hard and hears nothing */}
        <g transform={`translate(${mix(1290, 1290, 1)} ${mix(-260, 360, pr(t, hear - 0.2, hear + 0.15, eo))})`}>
          <g transform="rotate(180)">
            <King t={t} x={0} y={0} s={1.2} feel="disgust" slip={0.1} robe />
          </g>
          <path d="M66 96L190 190L150 236L52 118Z" fill="url(#qGold)" stroke={INK} strokeWidth={5} />
        </g>
      </Place>
      <Big t={t} a={wd(3, 'next')} b={wd(3, 'nobody') + 0.1} x={440} y={210} s={110} c="#fff" r={-3}>A next to B</Big>
      <Big t={t} a={wd(3, 'why')} b={c + 0.4} x={440} y={210} s={170} c="#ffd12b" r={-4}>Why?</Big>
    </g>
  );
  const m = pr(t, map - 0.1, map + 0.5, eio),
    inn = pr(t, san, ord, eio);
  const grid = (
    <g>
      <Soft t={t} c="#fff3d6" o={0.42} />
      {m > 0 && (
        <g opacity={cl(m * 1.6)} transform={`translate(${(1 - m) * -500} 0)`}>
          <Mouth t={t} x={610} y={520} s={mix(0.5, 1, m)} lamps={[0, 1, 2, 3, 4].map((i) => pr(t, ins + i * 0.16, ins + 0.25 + i * 0.16))} press={0} />
        </g>
      )}
      {ROWS.map((r, i) => {
        const p = pr(t, ins + i * 0.16, ins + 0.35 + i * 0.16, eio),
          x = 610 + SPOT[i][0] - 640,
          y = 520 + SPOT[i][1] - 500,
          y1 = 310 + i * 128;
        return p > 0 ? (
          <g key={i} fill="none" strokeLinecap="round">
            <path d={`M1135 ${y1}L${mix(1135, x + 24, p)} ${mix(y1, y, p)}`} stroke="#fff" strokeWidth={15} />
            <path d={`M1135 ${y1}L${mix(1135, x + 24, p)} ${mix(y1, y, p)}`} stroke={r.c} strokeWidth={8} />
          </g>
        ) : null;
      })}
      {ROWS.map((row, r) =>
        row.letters.map((ch, i) => {
          const d = 0.05 * ((r * 5 + i * 3) % 7),
            q = pr(t, c - 0.1 + d, ord - 0.05 + d * 0.6, eio),
            runaway = r === 2 && i === 3 ? pr(t, ord + 0.1, wd(3, 'for')) * (1 - pr(t, wd(3, 'reason') - 0.1, wd(3, 'reason') + 0.4, eio)) : 0,
            X = mix(60 - ((r * 7 + i * 5) % 5) * 90, 960 + (i - 2) * 158, q) + runaway * 520,
            Y = mix(200 + ((r * 3 + i * 7) % 6) * 140, 250 + r * 150, q) - Math.abs(Math.sin(q * 9)) * 40 * (1 - q);
          return <Tile key={ch} x={mix(X, 1480 + (i - 2) * 134, m)} y={mix(Y, 310 + r * 128, m)} s={mix(138, 104, m)} ch={ch} c={row.c} pale={row.pale} lit={pr(t, ord + r * 0.09, ord + 0.2 + r * 0.09)} r={(1 - q) * 30 * sn(t, 0.5, i * 0.3) + runaway * sn(t, 0.3) * 14} />;
        }),
      )}
      {/* one letter runs the wrong way; the king brings it back */}
      {t > wd(3, 'for') - 0.2 && t < map && <King t={t} x={mix(2200, 1790, pr(t, wd(3, 'for') - 0.1, wd(3, 'a', 3) + 0.05)) - 240 * pr(t, wd(3, 'reason') - 0.1, wd(3, 'reason') + 0.4, eio) + 700 * pr(t, map - 0.4, map)} y={700} s={1.5} feel="disgust" lx={-1} armL={-20} jaw={beats(t, [wd(3, 'reason')], 0.1, 0.3)} />}
      {t > ord && <Burst t={t} a={ord + 0.35} x={960} y={540} n={18} r={620} c="#ffd12b" />}
      <Big t={t} a={ord} b={map - 0.1} x={960} y={110} s={110} c="#ffd12b">in order!</Big>
      <Big t={t} a={map} x={1480} y={150} s={72} c="#ffd12b" r={-2}>a map of the mouth</Big>
      {m > 0.9 && <Note />}
    </g>
  );
  return (
    <g>
      <Paint />
      <Push t={t} a={c} old={lift}>
        {grid}
      </Push>
    </g>
  );
};

/* ---- 4. Breath, voice, stop, go: the place is the sthana ---- */
const S4: React.FC<{t: number}> = ({t}) => {
  const lungs = wd(4, 'lungs'),
    voice = wd(4, 'voice'),
    then = wd(4, 'Then'),
    each = wd(4, 'each'),
    stops = wd(4, 'stops'),
    lets = wd(4, 'lets'),
    go = wd(4, 'go'),
    pl = wd(4, 'place'),
    st = wd(4, 'sthana');
  const v = fly(t, [[L(4) - 0.4, 500, 1330, 1.05], [lungs, 520, 1190, 1.1], [voice, 470, 880, 1.6], [then, 700, 560, 1.1], [stops - 0.3, 650, 480, 1.85], [go + 0.3, 760, 500, 1.65], [pl, 930, 540, 1]], 0.6);
  const hold = pr(t, stops - 0.3, stops) * (1 - pr(t, lets, lets + 0.18)),
    B = 0.5 + 0.5 * sn(t, 2.4);
  return (
    <g>
      <Paint />
      <Place id="stage_blur" v={v} d={0.35} />
      <Wash o={0.45} c="#fff3d6" />
      <Rays x={650} y={500} c="#ffffff" o={0.3} a={t * 5} n={12} />
      <Layer v={v}>
        <Mouth t={t} x={610} y={520} s={1} row={3} press={hold} glow={hold} hum={pr(t, voice - 0.2, voice) * 0.9} lamps={t > then && t < stops - 0.4 ? ROWS.map((_, i) => beats(t, [each + i * 0.17], 0.1, 0.3)) : t > pl - 0.2 ? ROWS.map((_, i) => 0.35 + 0.65 * beats(t, [pl + i * 0.12, wd(4, 'happens') + i * 0.12, st + i * 0.1], 0.1, 0.4)) : undefined}>
          {/* jacket and lungs: the pump under the voice */}
          <path d="M-160 1700Q-150 1280 60 1190Q210 1130 262 1080Q300 1160 440 1170Q600 1160 634 1080Q700 1150 860 1200Q1060 1290 1080 2200H-160Z" fill="#2255ea" stroke="#0d1c55" strokeWidth={8} />
          <path d="M412 1090V1290M412 1290L300 1370M412 1290L524 1370" stroke="#b0506a" strokeWidth={74} fill="none" strokeLinecap="round" />
          <path d="M412 1080V1290M412 1290L300 1370M412 1290L524 1370" stroke="#ffeee9" strokeWidth={60} fill="none" strokeLinecap="round" />
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${412 + d * 60} 1470) scale(${d * (1 + B * 0.06)} ${1 + B * 0.06})`}>
              <path d="M20 -170Q120 -230 190 -90Q250 60 220 170Q120 190 30 130Q-6 0 20 -170Z" fill="#ff9aa8" stroke="#b0506a" strokeWidth={8} />
              <path d="M40 -90Q110 -60 150 20M60 -20Q110 20 130 90" stroke="#d9667c" strokeWidth={9} fill="none" strokeLinecap="round" />
            </g>
          ))}
          <Breath t={t} path={[[412, 1480], ...UP]} n={20} v={0.24} r={16} stop={hold > 0.3 ? 0.755 : 1} />
          {hold > 0.4 && (
            <g transform="translate(700 452)" stroke="#2b78b8" strokeWidth={5} strokeLinecap="round">
              <path d="M-90 -22l-26 -14M-92 6h-30M-86 32l-26 14" />
            </g>
          )}
          <Puff q={t - lets - 0.1} x={960} y={526} s={1.3} />
        </Mouth>
      </Layer>
      <Big t={t} a={wd(4, 'Breath')} b={lungs - 0.05} x={1450} y={300} s={150} c="#9fdcff" r={-3}>breath</Big>
      <Big t={t} a={lungs} b={voice - 0.1} x={1450} y={450} s={100} c="#ffb0bd" r={2}>from the lungs</Big>
      <Big t={t} a={voice} b={then} x={1420} y={790} s={130} c="#ffd12b" r={-3}>voice box</Big>
      <Big t={t} a={stops} b={lets + 0.05} x={1570} y={260} s={200} c="#ff6b6b" r={-5}>STOP</Big>
      <Big t={t} a={lets + 0.1} b={pl - 0.15} x={1480} y={280} s={210} c="#6fe08d" r={5}>GO!</Big>
      {t > pl - 0.05 && (
        <g transform={`translate(1480 ${mix(-400, 500, popIn(t, pl - 0.05, 0.5))})`}>
          <rect x={-352} y={-222} width={720} height={470} rx={44} fill="#1a2350" opacity=".18" />
          <rect x={-360} y={-235} width={720} height={470} rx={44} fill="#fffaf0" stroke={INK} strokeWidth={8} />
          <text textAnchor="middle" y={-128} fontFamily={fontFamily} fontWeight={800} fontSize={70} fill="#3a4468">
            the place
          </text>
          <g transform={`translate(0 20) scale(${popIn(t, wd(4, 'called'), 0.4)})`}>
            <text textAnchor="middle" y={24} fontFamily={fontFamily} fontWeight={800} fontSize={138} fill="#e5306f">
              STHANA
            </text>
            <text textAnchor="middle" y={150} fontFamily={fontFamily} fontWeight={800} fontSize={104} fill="#2557bd">
              स्थानम्
            </text>
          </g>
        </g>
      )}
      {t > then ? <Note /> : <Note x={1560} y={1040} />}
    </g>
  );
};

/* ---- 5. Row one: the throat, where Kaka lives ---- */
const S5: React.FC<{t: number}> = ({t}) => {
  const k = ['Ka', 'kha', 'ga', 'gha'].map((w) => wd(5, w)),
    back = wd(5, 'back'),
    throat = wd(5, 'throat'),
    kaka = wd(5, 'Kaka'),
    dive = throat - 0.1;
  const v = fly(t, [[L(5) - 0.4, 930, 540, 1.04], [k[0], 960, 540, 1], [wd(5, 'These'), 960, 540, 1.02], [back - 0.3, 930, 520, 1.05], [dive + 0.4, 470, 440, 3]], 0.6);
  const vb = fly(t, [[dive, 900, 600, 1.02], [kaka, 900, 640, 1.2], [LE(5) + 0.8, 880, 640, 1.27]]);
  const puff = t > kaka ? Math.max(0, sn(t, 0.7)) : 0;
  return (
    <g>
      <Paint />
      {t < dive + 0.6 && (
        <RowShot t={t} row={0} a={L(5) - 0.4} sign={wd(5, 'First')} at={[...k.map((q) => [q, 0] as [number, number]), [wd(5, 'made'), 0]]} letters={k} v={v} out={dive} hold={t > wd(5, 'made') - 0.3 ? 4 : 0} edge={pr(t, wd(5, 'made'), wd(5, 'all'))} />
      )}
      <Iris t={t} a={dive} x={500} y={480} c={ROWS[0].c}>
        <Place id="throat" v={vb} d={1}>
          <Man t={t} id="uncle" x={752} y={1018} k={0.5} feel={puff > 0.4 ? 'worry' : 'grand'} lx={0.7}
            front={
              <g transform={`translate(566 420) rotate(${mix(0, -26, puff)})`}>
                <path d={`M-22 26Q-10 ${mix(6, -120, puff)} ${mix(0, -70, puff)} ${mix(-22, -262, puff)}Q${mix(16, 30, puff)} ${mix(2, -210, puff)} 22 26Z`} fill="#3fa9f5" stroke={INK} strokeWidth={5} />
              </g>
            }
          />
          <Curtain t={t} open={pr(t, wd(5, 'where'), kaka, eio)} x0={528} x1={984} y0={216} y1={1036} c={['#4f86ea', '#2f62c9']} />
          <g transform={`translate(756 190) scale(${popIn(t, dive + 0.3)})`}>
            <Tile x={0} y={0} s={120} ch="क" c={ROWS[0].c} />
          </g>
          {/* the breath from below keeps blowing up the stairs */}
          <g transform="translate(330 900)">
            <Breath t={t} path={[[0, 120], [40, -60], [160, -220], [340, -330]]} n={9} v={0.5} r={14} />
          </g>
          <Man t={t} id="explore" x={mix(1520, 1230, pr(t, dive + 0.2, kaka, eo))} y={1040} k={0.46} flip feel={t > kaka ? 'happy' : 'calm'} />
          <Card t={t} a={kaka} x={1010} y={540} s={60} c="#fff" fg="#1f8fe0" r={-4}>KAKA</Card>
        </Place>
        <Sign t={t} a={dive + 0.15} x={1500} y={150} row={ROWS[0]} s={74} />
      </Iris>
    </g>
  );
};

/* ---- 6. Row two: the palate. Chacha takes the lift ---- */
/** the five places as five steps, from the back to the front */
const Steps: React.FC<{t: number; a: number; at: number; from: number; q: number; x?: number; y?: number}> = ({t, a, at, from, q, x = 960, y = 985}) => {
  const k = popIn(t, a);
  if (t < a) return null;
  const px = mix(from, at, q);
  return (
    <g transform={`translate(${x} ${y}) scale(${k * 0.78})`}>
      <rect x={-470} y={-62} width={940} height={124} rx={62} fill="#fffaf0" stroke={INK} strokeWidth={6} />
      <path d="M-370 14H370" stroke="#d9cbb4" strokeWidth={14} strokeLinecap="round" />
      {ROWS.map((r, i) => (
        <g key={i} transform={`translate(${(i - 2) * 185} 14)`}>
          <circle r={i <= at ? 25 : 18} fill={i <= Math.round(px) ? r.c : '#fff'} stroke={r.c} strokeWidth={7} />
        </g>
      ))}
      <g transform={`translate(${(px - 2) * 185} ${-40 - Math.sin(cl(q) * Math.PI) * 44})`}>
        <path d="M0 38L-24 0A28 28 0 1 1 24 0Z" fill="#2255ea" stroke="#fff" strokeWidth={6} />
        <circle cy={-13} r={9} fill="#fff" />
      </g>
    </g>
  );
};
const S6: React.FC<{t: number}> = ({t}) => {
  const k = ['Cha', 'chha', 'ja', 'jha'].map((w) => wd(6, w)),
    mid = wd(6, 'middle'),
    up = wd(6, 'up'),
    b = wd(6, 'Chacha') - 0.15,
    here = wd(6, 'here'),
    step = wd(6, 'step');
  const v = fly(t, [[L(6) - 0.4, 960, 540, 1.04], [k[0], 960, 540, 1], [mid, 960, 540, 1], [up, 940, 530, 1.05], [b + 0.6, 600, 420, 2.6]], 0.6),
    vb = fly(t, [[b, 960, 640, 1.18], [here, 960, 480, 1.04], [LE(6) + 0.8, 990, 500, 1.1]]);
  const rise = pr(t, b + 0.1, here + 0.35, eio),
    top = mix(792, 392, rise) + (rise >= 1 ? sn(t, 0.9) * 5 : 0),
    dent = pr(t, here + 0.3, here + 0.4);
  return (
    <g>
      <Paint />
      {t < b + 0.6 && (
        <RowShot t={t} row={1} a={L(6) - 0.4} sign={wd(6, 'Second')} at={[...k.map((q) => [q, 1] as [number, number]), [up, 1]]} letters={k} v={v} out={b} hold={t > up - 0.4 ? 4 : 0} edge={pr(t, mid - 0.1, mid + 0.2)} />
      )}
      <Iris t={t} a={b} x={600} y={470} c={ROWS[1].c}>
        <Place id="palate" v={knock(vb, t, here + 0.35, 10, 0.3)} d={1}>
          {/* a tongue of coral carpet whose middle rises */}
          <path d={`M180 1010C420 1000 560 ${mix(960, 1000, rise)} ${mix(620, 740, rise)} ${mix(860, 760, rise)}C${mix(700, 790, rise)} ${top + 60} ${mix(760, 800, rise)} ${top} 960 ${top}C${mix(1160, 1120, rise)} ${top} ${mix(1220, 1130, rise)} ${top + 60} ${mix(1300, 1180, rise)} ${mix(860, 760, rise)}C1360 ${mix(960, 1000, rise)} 1500 1000 1740 1010Q960 1090 180 1010Z`} fill="url(#qTongue)" stroke="#9c2440" strokeWidth={8} strokeLinejoin="round" />
          <path d={`M300 1012C560 1000 ${mix(720, 800, rise)} ${mix(900, 940, rise)} ${mix(760, 840, rise)} ${top + 120}M960 ${top + 34}V1030`} stroke="#ffc2c2" strokeWidth={13} fill="none" strokeLinecap="round" opacity=".7" />
          {dent > 0 && (
            <g stroke="#9c4a3a" strokeWidth={6} fill="none" strokeLinecap="round" opacity={dent}>
              <path d="M892 74Q950 46 1010 72M880 92l-40 10M1024 90l42 8M905 54l-26 -22M1000 50l24 -24" />
            </g>
          )}
          <Man t={t} id="young" x={952} y={top + 214} k={0.46} shadow={false} sq={1 - 0.05 * beats(t, [here + 0.38], 0.06, 0.3)} feel={rise > 0.95 ? 'happy' : 'laugh'} lx={-0.4} ly={rise > 0.9 ? -0.5 : 0} />
          <Man t={t} id="explore" x={mix(60, 400, pr(t, b, wd(6, 'front'), eo))} y={1006} k={0.42} feel="happy" a={sn(t, 0.55) * 1.2} />
          <Card t={t} a={wd(6, 'Chacha')} x={1330} y={mix(560, 300, rise)} s={64} c="#fff" fg="#22a35c" r={4}>CHACHA</Card>
        </Place>
        <Sign t={t} a={b + 0.15} x={330} y={150} row={ROWS[1]} s={74} />
        <Steps t={t} a={wd(6, 'one')} from={0} at={1} q={pr(t, step, wd(6, 'to', 2), eio)} x={1530} y={86} />
      </Iris>
    </g>
  );
};

/* ---- 7. Row three: the roof. Only tomatoes ---- */
const CROP: {x: number; y: number; r: number}[] = [
  ...[...Array(13)].map((_, i) => ({x: 262 + (i % 4) * 88 + rnd(i) * 26, y: 405 + Math.floor(i / 4) * 116 + rnd(i * 3) * 30, r: 36 + rnd(i * 7) * 14})),
  ...[...Array(8)].map((_, i) => ({x: 640 + (i % 3) * 82 + rnd(i + 40) * 20, y: 520 + Math.floor(i / 3) * 106 + rnd(i + 9) * 26, r: 34 + rnd(i + 5) * 13})),
  ...[...Array(13)].map((_, i) => ({x: 1330 + (i % 4) * 88 + rnd(i + 70) * 26, y: 405 + Math.floor(i / 4) * 116 + rnd(i + 90) * 30, r: 36 + rnd(i + 60) * 14})),
  ...[...Array(6)].map((_, i) => ({x: 226 + i * 62, y: 826, r: 40 + rnd(i + 21) * 10})),
  ...[...Array(5)].map((_, i) => ({x: 640 + i * 66, y: 828, r: 38 + rnd(i + 31) * 12})),
  ...[...Array(5)].map((_, i) => ({x: 1006 + i * 62, y: 830, r: 40 + rnd(i + 51) * 12})),
  ...[...Array(6)].map((_, i) => ({x: 1362 + i * 62, y: 826, r: 40 + rnd(i + 81) * 10})),
];
/** the roof garden: grow 0..1, and everybody looks where they are told */
const Garden: React.FC<{t: number; grow: number; look?: (x: number) => number; ly?: number; feel?: 'calm' | 'happy' | 'shock' | 'laugh'}> = ({t, grow, look, ly = 0, feel = 'calm'}) => (
  <g>
    {grow > 0 && [[262, 590, 330], [640, 860, 440], [1322, 1660, 330]].map(([a, b, top], i) => (
      <path key={i} d={[0, 1, 2, 3].map((j) => `M${mix(a, b, (j + 0.5) / 4)} 820Q${mix(a, b, (j + 0.2) / 4)} ${mix(820, 700, grow)} ${mix(a, b, (j + 0.7) / 4)} ${mix(820, 590, grow)}T${mix(a, b, (j + 0.4) / 4)} ${mix(820, top + 40, grow)}`).join('')} stroke="#4aa551" strokeWidth={11} fill="none" strokeLinecap="round" />
    ))}
    {CROP.map((c, i) => (
      <Tomato key={i} t={t} x={c.x} y={c.y + c.r * 0.7} r={c.r * popIn(grow * 1.6, rnd(i * 11) * 0.9, 0.5)} seed={rnd(i)} lx={look ? look(c.x) : 0} ly={ly} feel={feel} />
    ))}
    {/* one of them is related to the king */}
    <Tomato t={t} x={1130} y={866} r={66 * popIn(grow * 1.6, 0.8, 0.5)} lx={look ? look(1130) : 0} ly={ly} feel={feel} turban />
  </g>
);
const S7: React.FC<{t: number}> = ({t}) => {
  const curls = wd(7, 'curls'),
    touch = wd(7, 'touches'),
    roof = wd(7, 'roof'),
    near = wd(7, 'nearer'),
    teeth = wd(7, 'teeth'),
    b = wd(7, 'This') - 0.15,
    tam = wd(7, 'tamatar'),
    tom = wd(7, 'tomato'),
    no = wd(7, 'No'),
    rel = wd(7, 'relatives'),
    only = wd(7, 'Only');
  const v = fly(t, [[L(7) - 0.4, 960, 540, 1.04], [curls, 900, 520, 1.08], [touch, 880, 510, 1.1], [near, 920, 520, 1.04], [b + 0.4, 700, 420, 2.4]], 0.6),
    curl = pr(t, curls, wd(7, 'up') + 0.3, eio) * 0.82;
  const vb = fly(t, [[b, 960, 420, 1.12], [tam, 960, 500, 1.1], [tom, 960, 560, 1.02], [rel, 700, 560, 1.16], [wd(7, 'live'), 1200, 560, 1.16], [only, 960, 580, 1.06], [LE(7) + 0.9, 960, 640, 1.3]]);
  const ex = mix(-200, 830, pr(t, no - 0.1, only - 0.1, eio)),
    turn = pr(t, only, only + 0.18);
  return (
    <g>
      <Paint />
      {t < b + 0.6 && (
        <RowShot t={t} row={2} a={L(7) - 0.4} sign={wd(7, 'Third')} at={[[touch, 2]]} hold={5} letters={[touch, roof, near, teeth]} v={v} out={b} edge={pr(t, wd(7, 'front'), wd(7, 'front') + 0.25)} ghost={t > near - 0.3 ? 1 : undefined} mouth={t < touch - 0.24 ? {row: 2, press: curl, puff: -1} : {press: Math.max(curl, 1)}} glow={pr(t, touch - 0.05, touch + 0.1)}
          inside={
            t > near - 0.2 ? (
              <path d={`M640 350Q672 326 ${mix(640, 704, pr(t, near - 0.1, near + 0.4))} 356`} stroke="#ee7410" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray="2 18" />
            ) : null
          }
        />
      )}
      <Iris t={t} a={b} x={760} y={440} c={ROWS[2].c}>
        <Place id="rooftop" v={vb} d={1}>
          <Garden t={t} grow={pr(t, tom, tom + 0.9)} look={turn > 0.5 ? () => 0 : (x) => cl((ex - x) / 300, -1, 1)} ly={turn > 0.5 ? 0.3 : 0.2} feel={turn > 0.5 ? 'shock' : 'calm'} />
          <Poof t={t} a={tam - 0.02} x={960} y={470} r={260} c="#ffd9b0" />
          {t < tom + 0.4 && (
            <g transform={`translate(960 ${mix(470, 760, pr(t, tom - 0.1, tom + 0.3, ei))})`}>
              <Tile x={0} y={0} s={300 * popIn(t, b + 0.3) * (1 - pr(t, tam - 0.02, tam + 0.1))} ch="ट" c={ROWS[2].c} r={sn(t, 1.6) * 5} />
              {t > tam && <Tomato t={t} x={0} y={120} r={150 * popIn(t, tam) * (1 - pr(t, tom + 0.1, tom + 0.35))} feel="happy" />}
            </g>
          )}
          {t > no - 0.1 && <Man t={t} id="explore" x={ex} y={1040} k={0.46} feel={t > only ? 'shock' : 'calm'} a={t < only - 0.1 ? sn(t, 0.5) * 1.5 : 0} />}
        </Place>
        <Big t={t} a={tam} b={no - 0.1} x={960} y={150} s={150} c="#ffd12b" r={-2}>टमाटर tamatar</Big>
        <Big t={t} a={rel} b={only - 0.1} x={960} y={150} s={110} c="#fff" r={2}>relatives: 0</Big>
        <Big t={t} a={wd(7, 'tomatoes')} x={960} y={150} s={118} c="#ff9c6b" r={-2}>{'tomatoes: ' + (CROP.length + 1)}</Big>
      </Iris>
    </g>
  );
};

/* ---- 8. Row four: the teeth. Dada, and a price tag ---- */
const S8: React.FC<{t: number}> = ({t}) => {
  const tip = wd(8, 'tip'),
    touch = wd(8, 'touches'),
    lit = [touch, wd(8, 'back'), wd(8, 'your', 2), wd(8, 'teeth')],
    b = wd(8, 'Dada') - 0.15,
    among = wd(8, 'among'),
    tt = wd(8, 'teeth', 2),
    some = wd(8, 'Some'),
    even = wd(8, 'even'),
    own = wd(8, 'own');
  const v = fly(t, [[L(8) - 0.4, 960, 540, 1.04], [tip, 900, 520, 1.1], [touch, 880, 510, 1.14], [b + 0.4, 780, 480, 2.5]], 0.6),
    vb = fly(t, [[b, 1060, 640, 1.34], [among, 1060, 600, 1.12], [even, 1080, 620, 1.18], [LE(8) + 0.8, 1130, 640, 1.26]]);
  const fall = pr(t, even, own, ei),
    pick = pr(t, own + 0.3, own + 0.75, eio),
    ring = (x: number) => beats(t, [among + x, tt + x], 0.04, 0.4);
  return (
    <g>
      <Paint />
      {t < b + 0.6 && (
        <RowShot t={t} row={3} a={L(8) - 0.4} sign={wd(8, 'Fourth')} at={[[touch, 3]]} hold={5} letters={lit} v={v} out={b} edge={pr(t, tip - 0.1, tip + 0.2)} ghost={2} glow={pr(t, touch - 0.05, touch + 0.1)} />
      )}
      <Iris t={t} a={b} x={820} y={500} c={ROWS[3].c}>
        <Place id="teeth" v={knock(vb, t, own, 16, 0.4)} d={1}>
          <BigTooth t={t} x={820} y={930} s={1.12} a={ring(0) * -5} />
          <Man t={t} id="grandfather" x={1104} y={1046} k={0.52} feel={t > own ? 'worry' : t > some ? 'grand' : 'happy'} lx={t > even ? 0.9 : t > some ? 0.5 : sn(t, 1.4)} />
          <g>
            <BigTooth t={t} x={1400} y={930} s={1.12} a={ring(0.18) * 5 + 84 * fall * (1 - pick)} tag />
            <Poof t={t} a={own} x={1650} y={930} r={120} c="#fff6e0" />
          </g>
          <Man t={t} id="explore" x={mix(240, 560, pr(t, b, tt, eo))} y={1050} k={0.45} feel={t > own ? 'shock' : 'happy'} a={t < tt ? sn(t, 0.55) * 1.2 : 0} />
          <Card t={t} a={wd(8, 'Dada')} x={1108} y={330} s={64} c="#fff" fg="#a67a00" r={-3}>DADA</Card>
          <Card t={t} a={some} b={own + 0.2} x={820} y={420} s={42} r={4}>HIS</Card>
          <Card t={t} a={wd(8, 'them')} b={own + 0.2} x={1400} y={420} s={42} r={-4} c="#fff6d6">NOT HIS</Card>
        </Place>
        <Sign t={t} a={b + 0.15} x={330} y={150} row={ROWS[3]} s={74} />
        <Steps t={t} a={wd(8, 'lives')} from={2} at={3} q={pr(t, wd(8, 'here'), among + 0.1, eio)} x={1530} y={86} />
      </Iris>
    </g>
  );
};

/* ---- 9. Row five: the lips, and the front door that has to shut first ---- */
const Sitter: React.FC<{t: number; id: string; x: number; y: number; s: number; feel?: any; scarf?: boolean; a?: number; lx?: number}> = ({t, id, x, y, s, scarf, a = 0, ...f}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <ellipse rx={380} ry={34} fill="#2a1840" opacity=".2" />
    <Chair x={0} y={0} />
    <Man t={t} id={id} x={id === 'mother' ? 60 : 0} y={14} k={1} shadow={false} {...f}
      front={
        scarf ? (
          <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <path d="M196 262Q284 330 372 262L384 316Q284 392 184 316Z" fill="#ffd36a" />
            <path d="M322 326L352 560L416 540L372 300Z" fill="#ffb24a" />
            <path d="M336 420l58 -14M344 480l60 -14" stroke="#e5306f" strokeWidth={13} />
          </g>
        ) : null
      }
    />
  </g>
);
const S9: React.FC<{t: number}> = ({t}) => {
  const k = ['Pa', 'pha', 'ba', 'bha', 'ma'].map((w) => wd(9, w)),
    lips = wd(9, 'lips'),
    b = wd(9, 'This') - 0.12,
    door = wd(9, 'door'),
    guess = wd(9, 'guess'),
    papa = wd(9, 'Papa'),
    baba = wd(9, 'Baba'),
    mama = wd(9, 'Mama'),
    every = wd(9, 'Every'),
    one = wd(9, 'one'),
    out = wd(9, 'out'),
    d2 = wd(9, 'door', 2),
    shut = wd(9, 'shut'),
    first = wd(9, 'first');
  const v = fly(t, [[L(9) - 0.4, 960, 540, 1.04], [k[0], 960, 540, 1], [k[3], 960, 540, 1.04], [lips, 1040, 540, 1.14], [b + 0.4, 860, 540, 2.6]], 0.6),
    vb = knock(knock(knock(fly(t, [[b, 960, 540, 1.3], [door + 0.4, 960, 580, 1.06], [papa, 960, 600, 1.03], [every, 960, 580, 1.06], [d2, 960, 560, 1.1], [first, 960, 560, 1.24]]), t, every, 18, 0.3), t, out, 18, 0.3), t, shut, 30, 0.5);
  // shut at the start, open for a look outside, then shut before each departure
  const shutQ = t < guess ? 1 - pr(t, door, door + 0.45, eio) : t < one ? pr(t, every - 0.14, every, ei) * (1 - pr(t, every + 0.12, one + 0.04, eo)) : t < d2 ? pr(t, out - 0.14, out, ei) * (1 - pr(t, out + 0.12, out + 0.36, eo)) : pr(t, shut - 0.12, shut, ei);
  const gone = (a: number) => pr(t, a, a + 0.42, ei),
    come = (a: number) => popIn(t, a - 0.05, 0.5),
    P = gone(one + 0.02),
    B = gone(one + 0.14),
    M = gone(out + 0.34);
  const seat = (id: string, x: number, from: number, c: number, g: number, scarf = false) =>
    c <= 0 || g >= 1 ? null : <Sitter t={t} id={id} x={mix(mix(from, x, c), 960, g)} y={mix(1042, 800, g)} s={mix(0.52, 0.1, g)} feel={g > 0 ? 'shock' : 'happy'} scarf={scarf} a={(1 - Math.min(1, c)) * (from < 0 ? -8 : 8)} lx={0} />;
  return (
    <g>
      <Paint />
      {t < b + 0.6 && (
        <RowShot t={t} row={4} a={L(9) - 0.4} sign={wd(9, 'Fifth')} at={k.map((q, i) => [q, 4, i === 4 ? 1 : 0] as [number, number, number]).concat([[lips + 0.05, 4, 0]])} letters={k} v={v} out={b} hold={t > lips - 0.3 ? 1 : 0} edge={pr(t, L(9), k[0])}
          inside={k.map((q) => (
            <SnapRing key={q} t={t} a={q - 0.06} x={872} y={522} r={170} />
          ))}
        />
      )}
      <Iris t={t} a={b} x={840} y={540} c={ROWS[4].c}>
        <Place id="frontdoor" v={vb} d={1}>
          {/* whoever has left is still waving outside */}
          {P >= 1 && <Sitter t={t} id="papa" x={900} y={802} s={0.1} feel="shock" />}
          {B >= 1 && <Sitter t={t} id="papa" x={1010} y={800} s={0.1} feel="shock" scarf />}
          {M >= 1 && t < shut && <Sitter t={t} id="mother" x={955} y={830} s={0.13} feel="laugh" />}
          {P > 0.55 && P < 1 && seat('papa', 480, -400, 1, P)}
          {B > 0.55 && B < 1 && seat('papa', 960, 960, 1, B, true)}
          {M > 0.55 && M < 1 && seat('mother', 1440, 2300, 1, M)}
          <LipDoor t={t} shut={shutQ} />
          {[every, out, shut].map((q) => (
            <SnapRing key={q} t={t} a={q} x={960} y={560} r={860} />
          ))}
          {/* the bell */}
          <g transform={`translate(1560 600) rotate(${t > guess && t < guess + 0.7 ? Math.sin((t - guess) * 42) * 16 * (1 - (t - guess) / 0.7) : 0})`} stroke={INK} strokeWidth={5}>
            <path d="M0 -70V-30" strokeWidth={9} />
            <path d="M-52 40Q-40 -40 0 -40Q40 -40 52 40Z" fill="url(#qGold)" />
            <circle cy={50} r={13} fill="#c98a22" />
          </g>
          {P <= 0.55 && seat('papa', 480, -400, come(papa), P)}
          {M <= 0.55 && seat('mother', 1440, 2300, come(mama), M)}
          {B <= 0.55 && seat('papa', 960, 960, come(baba), B, true)}
          {/* the end of his jacket did not make it */}
          {t > shut && (
            <g transform={`translate(1090 585) rotate(${8 + sn(t, 0.5) * 6})`}>
              <path d="M-36 -8L40 -8L52 92L0 70L-46 96Z" fill="#7c1f36" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <circle cx={0} cy={26} r={8} fill="url(#qGold)" stroke={INK} strokeWidth={3} />
            </g>
          )}
        </Place>
        <Big t={t} a={door} b={guess - 0.05} x={960} y={130} s={130} c="#ffd12b">the front door</Big>
        <Big t={t} a={wd(9, 'who')} b={papa - 0.1} x={960} y={560} s={150} c="#fff" r={-3}>who lives here?</Big>
        <Big t={t} a={papa} b={every - 0.08} x={450} y={205} s={120} c="#ff9fc0" r={-3}>Papa</Big>
        <Big t={t} a={baba} b={every - 0.08} x={960} y={175} s={120} c="#ff9fc0" r={2}>Baba</Big>
        <Big t={t} a={mama} b={every - 0.08} x={1470} y={215} s={120} c="#ff9fc0" r={3}>Mama</Big>
        <Big t={t} a={shut} x={960} y={890} s={210} c="#ffd12b" r={-3}>SHUT!</Big>
        <LipCam t={t} a={d2 - 0.3} x={250} y={790} r={180} snap={pr(t, shut - 0.1, shut)} label={t > shut ? 'shut!' : 'open'} />
      </Iris>
    </g>
  );
};

/* ---- 10. Back to front, in order. Somebody listened, long ago ---- */
/** one room of the mouth, cut out of the palace, with whoever lives there */
const ROOM = ['throat', 'palate', 'rooftop', 'teeth', 'frontdoor'],
  HOME = [[760, 640, 1.05], [960, 560, 0.9], [960, 600, 0.9], [1108, 660, 0.95], [960, 640, 0.9]];
const Room: React.FC<{t: number; i: number; x: number; w: number; y?: number; h?: number; on: number; hop?: number}> = ({t, i, x, w, y = 150, h = 640, on, hop = 0}) => {
  const id = 'room' + React.useId().replace(/[^a-zA-Z0-9]/g, ''),
    r = ROWS[i],
    [cx, cy, z0] = HOME[i],
    z = (h / 860) * z0 * 1.15,
    up = hop * 24;
  return (
    <g transform={`translate(0 ${-up})`}>
      <rect x={x - w / 2 + 6} y={y + 12} width={w} height={h} rx={34} fill="#1a2350" opacity=".2" />
      <clipPath id={id}>
        <rect x={x - w / 2} y={y} width={w} height={h} rx={34} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${x} ${y + h / 2}) scale(${z}) translate(${-cx} ${-cy})`}>
          <Pic id={ROOM[i]} x={-96} y={-54} w={2112} />
          {i === 0 && <Man t={t} id="uncle" x={752} y={1000} k={0.52} feel={on > 0.5 ? 'happy' : 'calm'} />}
          {i === 1 && (
            <g>
              <path d="M560 1010C720 1000 760 900 800 820C840 760 1080 760 1120 820C1160 900 1220 1000 1360 1010Z" fill="url(#qTongue)" stroke="#9c2440" strokeWidth={8} />
              <Man t={t} id="young" x={952} y={1000} k={0.5} shadow={false} feel={on > 0.5 ? 'happy' : 'calm'} />
            </g>
          )}
          {i === 2 && <Garden t={t} grow={1} look={() => sn(t, 2)} feel={on > 0.5 ? 'happy' : 'calm'} />}
          {i === 2 && <Tomato t={t} x={960} y={1010} r={150} feel={on > 0.5 ? 'laugh' : 'calm'} turban />}
          {i === 3 && (
            <g>
              <BigTooth t={t} x={880} y={960} s={1.05} />
              <BigTooth t={t} x={1340} y={960} s={1.05} tag />
              <Man t={t} id="grandfather" x={1108} y={1040} k={0.52} feel={on > 0.5 ? 'happy' : 'calm'} />
            </g>
          )}
          {i === 4 && (
            <g>
              <Man t={t} id="papa" x={830} y={1000} k={0.5} feel={on > 0.5 ? 'happy' : 'calm'} behind={<Chair x={283} y={1296} />} />
              <Man t={t} id="mother" x={1130} y={1000} k={0.5} feel={on > 0.5 ? 'happy' : 'calm'} behind={<Chair x={380} y={1226} />} />
            </g>
          )}
        </g>
        <rect x={x - w / 2} y={y} width={w} height={h} fill="#eef3fb" opacity={0.72 * (1 - on)} />
      </g>
      <rect x={x - w / 2} y={y} width={w} height={h} rx={34} fill="none" stroke={mixInk(on, r.c)} strokeWidth={12} />
    </g>
  );
};
const mixInk = (on: number, c: string) => (on > 0.5 ? c : '#ffffff');
const Leaf: React.FC<{t: number; at: number[]}> = ({t, at}) => (
  <g>
    {/* two palm leaves tied together: a made-up page, not a real one */}
    <g stroke="#8a5a2a" strokeWidth={6} strokeLinejoin="round">
      <path d="M330 742Q960 716 1690 744Q1712 800 1688 852Q960 884 334 850Q310 796 330 742Z" fill="#d9ab66" />
      <path d="M300 236Q960 204 1716 238Q1744 480 1712 744Q960 780 304 740Q272 480 300 236Z" fill="#f2d79c" />
      <path d="M340 300Q960 274 1680 302M340 690Q960 716 1680 690" stroke="#d9b36a" strokeWidth={4} fill="none" />
    </g>
    {[420, 1600].map((x) => (
      <g key={x}>
        <circle cx={x} cy={490} r={17} fill="#fff" stroke="#8a5a2a" strokeWidth={6} />
        <path d={`M${x} 490Q${x + 30} 640 ${x - 10} 880`} stroke="#c2412f" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    ))}
    {ROWS.map((r, i) =>
      r.letters.map((ch, j) => {
        const q = pr(t, at[i] + j * 0.05, at[i] + 0.22 + j * 0.05);
        return q <= 0 ? null : (
          <text key={ch} x={1010 + (j - 2) * 190} y={330 + i * 92} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={74} fill={r.c} opacity={q}>
            {ch}
          </text>
        );
      }),
    )}
  </g>
);
const S10: React.FC<{t: number}> = ({t}) => {
  const at = ['Throat', 'palate', 'roof', 'teeth', 'lips'].map((w) => wd(10, w)),
    b = wd(10, 'From') - 0.12,
    seats = [wd(10, 'back'), wd(10, 'of'), wd(10, 'mouth'), wd(10, 'to'), wd(10, 'front'), wd(10, 'front') + 0.12],
    ord = wd(10, 'order'),
    c = wd(10, 'Who') - 0.12,
    lis = wd(10, 'listens'),
    some = wd(10, 'Somebody'),
    more = wd(10, 'more'),
    th = wd(10, 'thousand');
  const cam = kf(t, [[L(10) - 0.4, 60], [at[0], 40], [at[4], -40], [b + 0.5, -70]]);
  const rooms = (
    <g>
      <Soft t={t} c="#fff3d6" o={0.45} />
      <g transform={`translate(${cam} 0)`}>
        <path d={`M200 880H${mix(200, 1740, pr(t, at[0], at[4], eio))}`} stroke="#fff" strokeWidth={26} strokeLinecap="round" />
        <path d={`M200 880H${mix(200, 1740, pr(t, at[0], at[4], eio))}`} stroke="#2255ea" strokeWidth={12} strokeLinecap="round" />
        {ROWS.map((r, i) => {
          const on = pr(t, at[i] - 0.05, at[i] + 0.18),
            x = 210 + i * 375;
          return (
            <g key={i}>
              <Room t={t} i={i} x={x} w={350} on={on} hop={beats(t, [at[i]], 0.1, 0.25)} />
              <g transform={`translate(${x} 880)`}>
                <Tile x={0} y={0} s={(110 + 40 * beats(t, [at[i]], 0.1, 0.25)) * mix(0.75, 1, on)} ch={r.letters[0]} c={r.c} pale={r.pale} lit={on} />
              </g>
              <Big t={t} a={at[i]} x={x} y={1000} s={66} c="#fff" edge={r.c}>{r.en.toLowerCase()}</Big>
            </g>
          );
        })}
      </g>
      <Big t={t} a={L(10)} x={380} y={78} s={66} c="#fff" edge="#2557bd">back of the mouth</Big>
      <Big t={t} a={at[3]} x={1700} y={78} s={66} c="#fff" edge="#2557bd">front</Big>
    </g>
  );
  const vr = fly(t, [[b, 560, 620, 1.3], [seats[4], 1100, 600, 1.12], [ord, 960, 580, 1.03], [c + 0.5, 960, 580, 1.05]]),
    rowOf = [0, 1, 2, 3, 4, 4];
  const row = (
    <g>
      <FrontRow t={t} v={vr} all={{feel: t > ord ? 'shock' : 'happy', lx: t > ord ? 0.7 * sn(t, 0.9) : 0.2}} lights={(i) => pr(t, seats[i], seats[i] + 0.15)} tint={(i) => ROWS[rowOf[i]].c}
        front={SEAT.slice(0, 6).map((x, i) => (i === 5 ? null : <Tile key={i} x={i === 4 ? 1366 : x + (i === 1 ? 10 : 0)} y={i === 2 ? 580 : i === 4 ? 420 : 425} s={104 * popIn(t, seats[i])} ch={ROWS[i].letters[0]} c={ROWS[i].c} r={sn(t, 2, i * 0.2) * 5} />))}
      />
      <Big t={t} a={ord} x={960} y={150} s={150} c="#ffd12b" r={-2}>in order, all evening!</Big>
    </g>
  );
  const wr = [some, wd(10, 'did'), more, th, wd(10, 'years')];
  const vl = fly(t, [[c, 880, 500, 1.12], [some, 960, 500, 1.02], [LE(10) + 0.7, 990, 500, 1.08]]);
  const page = (
    <g>
      <Soft t={t} c="#ffe9c4" o={0.55} />
      <Layer v={vl}>
        <Leaf t={t} at={wr} />
        {/* the listener: only an ear, because nobody knows the face */}
        <g transform={`translate(${mix(-420, 175, popIn(t, lis, 0.6))} 560) rotate(${sn(t, 2.6) * 2})`} stroke="#5a2f1c" strokeLinejoin="round" strokeLinecap="round">
          <path d="M-60 -330C130 -420 280 -270 250 -80C236 20 160 50 150 150C138 270 40 330 -40 270C-90 230 -100 120 -90 0Z" fill="url(#qSkin)" strokeWidth={9} />
          <path d="M-20 -250C100 -300 190 -200 170 -70C156 10 90 40 80 120M10 -150C80 -180 110 -120 90 -60C70 -10 20 -10 10 50C4 100 40 110 40 160" fill="none" strokeWidth={13} />
        </g>
        {t > lis && t < more + 0.2 &&
          [0, 1, 2].map((i) => {
            const p = (t * 0.9 + i / 3) % 1;
            return <path key={i} d={`M${640 - p * 180} ${470}Q${600 - p * 200} 540 ${640 - p * 180} 610`} stroke="#e5306f" strokeWidth={11} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI)} />;
          })}
      </Layer>
      <King t={t} x={1700} y={mix(1500, 960, popIn(t, some, 0.45))} s={1.9} feel="shock" lx={-0.8} ly={-0.3} jaw={0} armL={-70} />
      <Big t={t} a={wd(10, 'Who')} b={some - 0.1} x={1060} y={100} s={112} c="#fff" r={-2}>Who listens like that?</Big>
      <Big t={t} a={more} x={960} y={100} s={118} c="#ffd12b" r={-1}>over 2,000 years ago</Big>
    </g>
  );
  return (
    <g>
      <Paint />
      {t < c + 0.5 ? (
        <Push t={t} a={c} old={<Push t={t} a={b} old={rooms}>{row}</Push>}>
          {page}
        </Push>
      ) : (
        page
      )}
    </g>
  );
};

/* ---- 11. The karana: what does the touching. The tongue gets the evening off ---- */
/** a round window with a mouth in it */
const Port: React.FC<{t: number; x: number; y: number; r: number; row: number; s: ReturnType<typeof say>; k?: number; edge?: number; c?: string; glow?: number; id: string; at?: [number, number]}> = ({t, x, y, r, row, s, k = 1, edge = 0, c, glow, id, at = [690, 480]}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle cy={10} r={r + 12} fill="#1a2350" opacity=".2" />
      <circle r={r + 12} fill={c ?? ROWS[row].c} stroke="#fff" strokeWidth={8} />
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-r} y={-r} width={2 * r} height={2 * r} fill={ROWS[row].pale} />
        <Mouth t={t} x={((640 - at[0]) * r) / 330} y={((500 - at[1]) * r) / 330} s={r / 330} {...s} edge={edge} glow={glow ?? s.press} />
      </g>
    </g>
  );
const Two: React.FC<{t: number; a: number; b?: number; x: number; y: number; small: string; big: string; sa: string; c: string; s?: number}> = ({t, a, b = 1e9, x, y, small, big, sa, c, s = 1}) => {
  const k = popIn(t, a, 0.45) * (1 - pr(t, b - 0.2, b, ei));
  return t < a || k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k * s}) rotate(${sn(t, 3.6) * 0.8})`}>
      <rect x={-332} y={-172} width={680} height={370} rx={44} fill="#1a2350" opacity=".18" />
      <rect x={-340} y={-185} width={680} height={370} rx={44} fill="#fffaf0" stroke={c} strokeWidth={12} />
      <text textAnchor="middle" y={-98} fontFamily={fontFamily} fontWeight={800} fontSize={60} fill="#3a4468">
        {small}
      </text>
      <text textAnchor="middle" y={26} fontFamily={fontFamily} fontWeight={800} fontSize={124} fill={c}>
        {big}
      </text>
      <text textAnchor="middle" y={138} fontFamily={fontFamily} fontWeight={800} fontSize={90} fill="#2557bd">
        {sa}
      </text>
    </g>
  );
};
const S11: React.FC<{t: number}> = ({t}) => {
  const part = wd(11, 'part'),
    touch = wd(11, 'touching'),
    name = wd(11, 'name'),
    kar = wd(11, 'karana'),
    three = [wd(11, 'palate'), wd(11, 'roof'), wd(11, 'teeth')],
    b = wd(11, 'For') - 0.12,
    ton = wd(11, 'tongue'),
    c = wd(11, 'For', 2) - 0.12,
    lips = wd(11, 'lips'),
    low = wd(11, 'lower'),
    lip = wd(11, 'lip'),
    d = wd(11, 'Your', 2) - 0.12,
    take = wd(11, 'take'),
    off = wd(11, 'off');
  if (t < c + 0.5) {
    const v = fly(t, [[L(11) - 0.4, 960, 540, 1], [touch, 860, 540, 1.16], [kar, 900, 540, 1.08]], 0.6),
      s = say(t, [[part + 0.1, 1], [touch, 1], [name, 3], [kar + 0.1, 1]], 0.3);
    const first = (
      <g>
        <Soft t={t} v={v} c="#fff3d6" id="frontrow_blur" />
        <Layer v={v}>
          <Mouth t={t} x={610} y={520} s={1} {...s} edge={s.press} glow={0} tongueFace={t > name ? 'wink' : 'proud'}>
            <Burst t={t} a={touch} x={600} y={420} r={300} />
          </Mouth>
        </Layer>
        <Two t={t} a={touch} x={1480} y={500} small="what touches" big={t > kar - 0.05 ? 'KARANA' : '?'} sa={t > kar - 0.05 ? 'करणम्' : ' '} c="#c2371f" />
        <Burst t={t} a={kar} x={1480} y={500} r={480} n={18} />
        <Note />
      </g>
    );
    const vb = fly(t, [[b, 900, 540, 1.1], [c, 1050, 540, 1.16]]);
    const second = (
      <g>
        <Place id="teeth" v={vb} d={0.5} />
        <Wash o={0.55} c="#fffaf0" />
        {three.map((a, i) => {
          const r = i + 1,
            x = 340 + i * 620,
            q = say(t, [[a + 0.05, r]], 9);
          return (
            <g key={i}>
              <Port t={t} id={'s11p' + i} x={x} y={490 - beats(t, [a], 0.1, 0.3) * 24} r={262} row={r} s={q} k={popIn(t, b + 0.08 + i * 0.1)} edge={pr(t, a, a + 0.2)} at={[690, 500]} />
              <Sign t={t} a={a - 0.05} x={x} y={150} row={ROWS[r]} s={60} />
              <Big t={t} a={a + 0.15} x={x} y={822} s={64} c="#fff" edge={ROWS[r].c}>{['its middle', 'front, curled up', 'its tip'][i]}</Big>
            </g>
          );
        })}
        <Big t={t} a={ton - 0.2} x={960} y={968} s={120} c="#ffd12b" r={-1}>karana: your tongue</Big>
      </g>
    );
    if (t < c) return (
      <g>
        <Paint />
        <Push t={t} a={b} old={first}>
          {second}
        </Push>
      </g>
    );
  }
  const vl = fly(t, [[c, 780, 540, 1.25], [low, 860, 560, 1.6], [d, 860, 560, 1.68]], 0.6),
    sl = say(t, [[lips, 4], [low + 0.05, 4], [lip + 0.1, 4]]);
  const third = (
    <g>
      <Place id="stage_blur" v={vl} d={0.5} />
      <Wash o={0.5} c={ROWS[4].pale} />
      <Rays x={830} y={540} c="#fff" o={0.35} a={t * 8} n={14} />
      <Layer v={vl}>
        <Mouth t={t} x={610} y={520} s={1} {...sl} glow={0} edge={pr(t, low - 0.1, low + 0.1)}>
          {[lips, low + 0.05, lip + 0.1].map((q) => (
            <SnapRing key={q} t={t} a={q - 0.08} x={872} y={522} r={150} />
          ))}
          {/* a thin gym rope for the acrobat */}
          <path d={`M940 ${600 - sl.press * 30}q24 -40 0 ${-80 - sl.press * 10}l-14 18m14 -18l16 16`} stroke="#e5306f" strokeWidth={9} fill="none" strokeLinecap="round" opacity={pr(t, low - 0.1, low)} />
        </Mouth>
      </Layer>
      <Two t={t} a={lips} x={1560} y={270} s={0.78} small="upper lip: the place" big="STHANA" sa="स्थानम्" c="#e5306f" />
      <Two t={t} a={low} x={1560} y={740} s={0.78} small="lower lip: touches" big="KARANA" sa="करणम्" c="#c2371f" />
      <Note />
    </g>
  );
  const vd = fly(t, [[d, 1100, 600, 1.28], [take, 1040, 580, 1.16], [LE(11) + 0.8, 1000, 580, 1.1]]);
  const tip = pr(t, take - 0.2, LE(11) + 0.5);
  const fourth = (
    <g>
      <Place id="stage_blur" v={vd} d={1}>
        <Spot x={1130} y={920} w={420} o={0.7} from={960} />
        <Lounger t={t} x={1140} y={912} s={1.02} />
        <Man t={t} id="show" x={mix(150, 480, tip)} y={920 - Math.abs(sn(t, 0.9)) * 7} k={0.52} a={sn(t, 0.9) * 1.6} feel="happy" lx={0.8} king={{s: 1.25, feel: t > off - 0.1 ? 'shock' : 'disgust', lx: 0.9, ly: 0.5, jaw: chat(t, take, off + 0.2, 0.26), armR: -14, slip: pr(t, off - 0.1, off + 0.1) * 0.8}} />
        {[0, 1, 2].map((i) => {
          const p = (t * 0.45 + i / 3) % 1;
          return (
            <text key={i} x={880 + p * 90} y={520 - p * 140} fontFamily={fontFamily} fontWeight={800} fontSize={44 + p * 34} fill="#fff" stroke={INK} strokeWidth={9} paintOrder="stroke" strokeLinejoin="round" opacity={Math.sin(p * Math.PI)}>
              z
            </text>
          );
        })}
      </Place>
      <Big t={t} a={wd(11, 'evening')} x={1240} y={170} s={140} c="#ffd12b" r={-2}>evening off</Big>
    </g>
  );
  return (
    <g>
      <Paint />
      <Push t={t} a={d} old={third}>
        {fourth}
      </Push>
    </g>
  );
};

/* ---- 12. The sixth place. Mmm, pinch, stop ---- */
const S12: React.FC<{t: number}> = ({t}) => {
  const six = wd(12, 'sixth'),
    mmm = wd(12, 'mmm'),
    pinch = wd(12, 'pinch'),
    stops = wd(12, 'stops'),
    nose = wd(12, 'nose', 2),
    too = wd(12, 'too'),
    b = wd(12, 'Mama') - 0.2,
    lips = wd(12, 'lips'),
    n3 = wd(12, 'nose', 3),
    c = wd(12, 'Mama', 2) - 0.12,
    alw = wd(12, 'always'),
    more = wd(12, 'more'),
    att = wd(12, 'attention');
  if (t < b) {
    const v = fly(t, [[L(12) - 0.4, 960, 540, 1], [six, 860, 480, 1.24], [mmm, 900, 520, 1.12], [pinch, 900, 480, 1.22], [stops, 900, 480, 1.26], [nose, 960, 540, 1]], 0.6),
      hold = pr(t, mmm - 0.2, mmm - 0.05) * (1 - pr(t, nose, nose + 0.2)),
      peg = pr(t, pinch - 0.05, pinch + 0.16, ei) * (1 - pr(t, wd(12, 'sthana'), wd(12, 'sthana') + 0.05)),
      fly1 = pr(t, wd(12, 'sthana'), wd(12, 'sthana') + 0.45),
      tb = Math.min(t, stops - 0.1) + Math.max(0, t - nose);
    return (
      <g>
        <Paint />
        <Soft t={t} v={v} c={NOSE.pale} id="frontrow_blur" />
        <Layer v={knock(v, t, pinch + 0.12, 10, 0.3)}>
          <Mouth t={t} x={610} y={520} s={1} row={4} press={hold} nose={hold} hum={hold * (t < stops ? 1 : 0)} lamps={[0, 0, 0, 0, hold, Math.max(pr(t, six - 0.05, six + 0.2) * (t < mmm ? 0.6 + 0.4 * sn(t, 0.5) : 1), 0)]} peg={peg} eye={t > stops - 0.1 && t < nose ? 'wide' : t > mmm - 0.1 && t < pinch ? 'shut' : 'open'}>
            {t < mmm - 0.1 || t > nose + 0.25 ? <Breath t={t} path={UP} n={16} v={0.3} /> : <Breath t={tb} path={NOSEWAY} n={18} v={0.3} stop={peg > 0.6 ? 0.9 : 1} />}
            {t > stops - 0.1 && t < nose && (
              <g stroke="#e8364a" strokeWidth={12} strokeLinecap="round">
                <path d="M966 400l44 -22M976 452h50M960 350l34 -36" />
              </g>
            )}
            <SnapRing t={t} a={pinch + 0.12} x={890} y={420} r={200} />
          </Mouth>
          {fly1 > 0 && fly1 < 1 && (
            <g transform={`translate(${mix(860, 1010, fly1)} ${mix(430, 800, fly1) - Math.sin(fly1 * Math.PI) * 330}) rotate(${fly1 * 620})`} stroke={INK} strokeWidth={5}>
              <path d="M-14 -60L-20 50H-3L0 0L3 50H20L14 -60Z" fill="#ffd36a" />
            </g>
          )}
        </Layer>
        <Sign t={t} a={six - 0.05} x={1480} y={140} row={NOSE} s={72} />
        {t > six && t < mmm - 0.1 && <Big t={t} a={six} b={mmm - 0.15} x={1450} y={420} s={130} c="#fff" edge={NOSE.c}>number 6</Big>}
        {[0, 1, 2, 3, 4].map((i) =>
          t > mmm + i * 0.08 && t < stops - 0.05 ? (
            <text key={i} x={1110 + i * 148} y={500 + sn(t, 0.55, -i * 0.13) * 46} fontFamily={fontFamily} fontWeight={800} fontSize={150} fill="#fff" stroke={NOSE.c} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke">
              m
            </text>
          ) : null,
        )}
        <Big t={t} a={stops} b={nose - 0.05} x={1470} y={470} s={190} c="#ff6b6b" r={-4}>it stops!</Big>
        {t > nose - 0.1 && <Table t={t} lit={(r, i) => (i < 4 || r === 4 ? 1 : 0)} o={pr(t, nose - 0.1, nose + 0.15)} nose={(r) => pr(t, nose + 0.1 + r * 0.14, nose + 0.4 + r * 0.14)} y={320} dy={122} />}
        {t > nose && <King t={t} x={985} y={mix(1500, 1030, popIn(t, nose + 0.1, 0.4))} s={1.05} feel={fly1 >= 1 ? 'shock' : 'bored'} lx={-0.7} ly={-0.3} slip={fly1 >= 1 ? 1 : 0} />}
        <Big t={t} a={too - 0.3} x={1500} y={955} s={62} c="#fff" edge={NOSE.c}>last letters: nose too</Big>
        <Note />
      </g>
    );
  }
  if (t < c + 0.5) {
    const v = fly(t, [[b, 960, 560, 1.06], [n3, 960, 600, 1.16], [c + 0.3, 960, 600, 1.2]]),
      l1 = pr(t, lips - 0.05, lips + 0.15),
      l2 = pr(t, n3 - 0.05, n3 + 0.15);
    const red = (
      <Place id="frontdoor" v={v} d={1}>
        <path d="M790 880H1130L1300 1140H620Z" fill="#e0304c" stroke="#8c1c33" strokeWidth={6} />
        <g style={{mixBlendMode: 'screen'}}>
          {l1 > 0 && <path d="M455 480L760 330H1180L1200 1010H700Z" fill="#ff5c94" opacity={0.55 * l1} />}
          {l2 > 0 && <path d="M1640 395L1180 330H780L760 1010H1230Z" fill="#9a62ff" opacity={0.55 * l2} />}
        </g>
        <Sitter t={t} id="mother" x={960} y={1010} s={0.6} feel="happy" lx={0} />
        {l1 > 0 && <ellipse cx={900} cy={1012} rx={230} ry={24} fill="#ff5c94" opacity={0.5 * l1} />}
        {l2 > 0 && <ellipse cx={1030} cy={1012} rx={230} ry={24} fill="#9a62ff" opacity={0.5 * l2} />}
        {/* Papa politely holds one of the lamps */}
        <Sitter t={t} id="papa" x={300} y={1010} s={0.5} feel="calm" lx={0.9} />
        <g transform="translate(410 500) rotate(-16)" stroke={INK} strokeWidth={6}>
          <path d="M-66 40V300" strokeWidth={14} stroke="#5b6478" />
          <path d="M-90 -40H10L50 -66V66L10 40H-90Z" fill="#5b6478" />
          <ellipse cx={50} rx={14} ry={66} fill={l1 > 0.5 ? '#ff9fc0' : '#e8edf5'} />
        </g>
        <g transform="translate(1660 400) rotate(176)" stroke={INK} strokeWidth={6}>
          <path d="M-90 -40H10L50 -66V66L10 40H-90Z" fill="#5b6478" />
          <ellipse cx={50} rx={14} ry={66} fill={l2 > 0.5 ? '#c5a6ff' : '#e8edf5'} />
        </g>
        <g transform={`translate(670 ${400 + sn(t, 1.4) * 6})`}>
          <rect x={-104} y={-104} width={208} height={208} rx={46} fill={NOSE.c} stroke="#fff" strokeWidth={6} opacity={l2} />
          <Tile x={0} y={0} s={190 * popIn(t, wd(12, 'Mama'))} ch="म" c={ROWS[4].c} />
        </g>
      </Place>
    );
    const signs = (
      <g>
        <Sign t={t} a={lips} x={330} y={110} row={ROWS[4]} s={74} />
        <Sign t={t} a={n3} x={1590} y={110} row={NOSE} s={74} />
      </g>
    );
    if (t < c) return (
      <g>
        <Paint />
        <Push t={t} a={b} old={<Soft t={t} c={NOSE.pale} id="frontrow_blur" />}>
          {red}
        </Push>
        {signs}
      </g>
    );
  }
  const v = fly(t, [[c, 960, 580, 1.05], [alw, 1200, 620, 1.2], [more, 1420, 640, 1.5], [LE(12) + 0.8, 1470, 640, 1.72]]),
    q = pr(t, more - 0.1, more + 0.25);
  return (
    <g>
      <Paint />
      <FrontRow t={t} v={v} all={{lx: t > alw ? 0.95 : 0, feel: t > more ? 'think' : 'calm'}} tomato={{feel: t > more ? 'shock' : 'calm', lx: 0.9}} mama={{feel: t > att ? 'laugh' : 'happy', lx: 0, up: beats(t, [att], 0.1, 0.3) * 16}} papa={{feel: 'happy', lx: 0.9}}>
          <g style={{mixBlendMode: 'screen'}} opacity={q}>
            {[-700, -350, 0, 260, 520].map((dx, i) => (
              <path key={i} d={`M${1492 + dx - 34} -60L1330 1066H1660L${1492 + dx + 34} -60Z`} fill={['#ff9fc0', '#fff1a8', '#ffffff', '#fff1a8', '#c5a6ff'][i]} opacity={0.42} />
            ))}
          </g>
      </FrontRow>
      <Confetti t={t} a={att} x={960} y={200} n={50} v={900} />
      {t < more && <King t={t} x={330} y={mix(1500, 960, popIn(t, c, 0.5))} s={2.1} feel="disgust" lx={0.9} jaw={beats(t, [alw], 0.1, 0.2)} />}
      <Big t={t} a={more} x={430} y={170} s={140} c="#ffd12b" r={-4}>all of it!</Big>
    </g>
  );
};

/* ---- 13. One row, five letters: a speech without them ---- */
const Word: React.FC<{t: number; w: string; x: number; y: number; a: number; hot: number; down: number}> = ({t, w, x, y, a, hot, down}) => {
  const k = popIn(t, a),
    W = 60 + w.length * 45;
  if (k <= 0 || down >= 1) return null;
  const q = ei(down);
  return (
    <g transform={`translate(${mix(x, 1330, eo(down))} ${y + q * 620 - Math.sin(down * Math.PI) * 40}) rotate(${sn(t, 2.2, x / 500) * 3 + down * 200}) scale(${k * (1 - down * 0.35)})`}>
      {down <= 0 && <path d="M0 -60V-700" stroke="#8a5a2a" strokeWidth={5} />}
      <rect x={-W / 2} y={-62} width={W} height={124} rx={18} fill={hot > 0.5 ? '#ffe0ec' : '#fffaf0'} stroke={INK} strokeWidth={6} />
      {down <= 0 && <path d="M-14 -78h28v34h-28z" fill="#ffb24a" stroke={INK} strokeWidth={4} />}
      <text textAnchor="middle" y={24} fontFamily={fontFamily} fontWeight={800} fontSize={72} fill={INK}>
        {[...w].map((ch, i) => (
          <tspan key={i} fill={'pbm'.includes(ch) && hot > 0 ? '#e5306f' : INK}>
            {ch}
          </tspan>
        ))}
      </text>
    </g>
  );
};
const S13: React.FC<{t: number}> = ({t}) => {
  const en = wd(13, 'enemy'),
    five = wd(13, 'five'),
    b = wd(13, 'All') - 0.12,
    sp = wd(13, 'speech'),
    ws: [string, number, number, number][] = [['papa', wd(13, 'papa'), 1000, 330], ['please', wd(13, 'please'), 1330, 400], ['maybe', wd(13, 'maybe'), 1680, 330], ['goodbye', wd(13, 'goodbye'), 1142, 560]],
    so = wd(13, 'so', 2),
    long = wd(13, 'long'),
    eve = wd(13, 'evening');
  if (t < b) {
    const v = fly(t, [[L(13) - 0.4, 760, 620, 1.22], [en, 1000, 600, 1.12], [five, 1060, 610, 1.13], [b, 1080, 620, 1.16]]);
    return (
      <g>
        <Paint />
        <Place id="rooftop" v={knock(v, t, five, 14, 0.4)} d={1}>
          <Garden t={t} grow={1} look={() => (t > en - 0.1 ? 0.9 : -0.5)} feel={t > five ? 'shock' : 'calm'} />
          <Man t={t} id="study" x={520} y={1040} k={0.72} feel={t > en ? 'worry' : 'think'} lx={t > en - 0.1 ? 0.9 : 0.1} ly={t > en - 0.1 ? -0.4 : 0.9} open={0.2} />
          {/* a gang of five */}
          {ROWS[4].letters.map((ch, i) => {
            const up = popIn(t, en - 0.15 + i * 0.09, 0.45),
              x = 960 + i * 178,
              y = mix(1300, 640 + (i % 2) * 26, up) - Math.abs(sn(t, 0.9, i * 0.2)) * 10,
              sk = popIn(t, five + i * 0.06);
            return (
              <g key={ch} transform={`translate(${x} ${y})`} stroke={INK} strokeLinecap="round" strokeLinejoin="round">
                <path d="M-34 70V130M34 70V130M-34 130h-20M34 130h20" strokeWidth={13} fill="none" />
                <g transform={`translate(0 -66) scale(1 ${sk})`}>
                  <path d="M-72 6L-58 -50L-30 -8L0 -66L30 -8L58 -50L72 6Z" fill="#5b2a86" strokeWidth={6} />
                </g>
                <Tile x={0} y={0} s={168} ch={ch} c={ROWS[4].c} />
                <path d="M-60 -66L-14 -44M60 -66L14 -44" strokeWidth={12} fill="none" />
              </g>
            );
          })}
        </Place>
        <Big t={t} a={en} b={five - 0.1} x={1240} y={170} s={150} c="#ff9fc0" r={-3}>the enemy</Big>
        <Big t={t} a={five} b={b + 0.1} x={1240} y={170} s={150} c="#ffd12b" r={2}>five letters</Big>
      </g>
    );
  }
  const v = fly(t, [[b, 1080, 560, 1.1], [ws[0][1], 1120, 560, 1.12], [so, 1000, 520, 1.12], [long, 640, 380, 1.55], [LE(13) + 0.8, 580, 350, 1.7]]),
    sorry = ws[3][1] - 0.55;
  const hits = [...ws.map((w) => w[1] + 0.25)];
  return (
    <g>
      <Paint />
      <Place id="dressing" v={v} d={1}>
        <Clock t={t} x={385} y={220} r={112} h={mix(6, 8, pr(t, b, eve))} />
        <Man t={t} id="practise" x={560} y={1046} k={0.72} feel={t > so ? 'worry' : 'calm'} open={0.2} lx={0.9} king={{s: 1.25, feel: t > so ? 'bored' : 'disgust', lx: 0.9, armR: 10 - beats(t, hits, 0.16, 0.24) * 60, hop: beats(t, hits, 0.1, 0.2) * 16, jaw: beats(t, ws.map((w) => w[1] - 0.12), 0.08, 0.12)}} />
        {/* the bin */}
        <g transform={`translate(1330 1000) rotate(${beats(t, ws.map((w) => w[1] + 0.8), 0.05, 0.3) * 4})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <ellipse cy={-190} rx={142} ry={30} fill="#23305c" />
          {ws.map(([w, a, x, y]) => (
            <g key={w} transform="translate(-1330 -1000)" stroke="none">
              <Word t={t} w={w} x={x} y={y} a={b + 0.15 + x / 6000} hot={pr(t, a - 0.02, a + 0.05)} down={pr(t, a + 0.25, a + 0.85, (q) => q)} />
            </g>
          ))}
          <g transform="translate(-1330 -1000)" stroke="none">
            <Word t={t} w="sorry" x={1516} y={560} a={sp} hot={0} down={pr(t, sorry, sorry + 0.6, (q) => q)} />
          </g>
          <path d="M-142 -190Q0 -140 142 -190L112 24Q0 56 -112 24Z" fill="#5f95f2" />
          <text textAnchor="middle" y={-36} fontFamily={fontFamily} fontWeight={800} fontSize={74} fill="#fff" stroke="none">
            NO
          </text>
        </g>
      </Place>
      <Big t={t} a={sp} b={ws[0][1] - 0.1} x={1300} y={130} s={88} c="#ffd12b" r={-1}>a speech without them</Big>
      <Big t={t} a={long} x={1400} y={940} s={120} c="#ffd12b" r={-3}>a long evening</Big>
    </g>
  );
};

/* ---- 14. Eight o'clock. Greetings, Dada's son ---- */
const S14: React.FC<{t: number}> = ({t}) => {
  const eight = wd(14, 'Eight'),
    oc = wd(14, "o'clock"),
    b = wd(14, 'looks') - 0.12,
    walk = [wd(14, 'looks'), wd(14, 'down'), wd(14, 'at'), wd(14, 'her'), wd(14, 'father')],
    ev = wd(14, 'Everybody'),
    waits = wd(14, 'waits'),
    c = wd(14, 'king', 2) - 0.2,
    op = wd(14, 'opens'),
    mo = wd(14, 'mouth'),
    lips = wd(14, 'lips'),
    not = wd(14, 'not'),
    gr = wd(14, 'Greetings'),
    dad = wd(14, "Dada's"),
    son = wd(14, 'son');
  if (t < b) {
    const v = fly(t, [[L(14) - 0.4, 960, 500, 1.02], [oc, 960, 560, 1.12], [b, 960, 580, 1.34]]);
    return (
      <g>
        <Paint />
        <Place id="stage" v={v} d={1}>
          <Spot x={1010} y={902} w={300} o={pr(t, eight - 0.1, eight + 0.15)} from={960} />
          <Man t={t} id="show" x={960} y={902} k={0.55} open={0.18} lx={0} king={{s: 1.25, feel: 'grand', hop: beats(t, [wd(14, 'king')], 0.1, 0.3) * 20, ly: t > wd(14, 'king') ? 0.5 : 0}} />
          <Clock t={t} x={650} y={460} r={118 * (1 + 0.1 * beats(t, [eight, eight + 0.4], 0.05, 0.25))} h={8} />
          <Bulbs t={t} on={1} />
        </Place>
        <Big t={t} a={eight} x={1500} y={500} s={112} c="#ffd12b" r={-3}>8 o'clock</Big>
      </g>
    );
  }
  if (t < c) {
    const v = fly(t, [[b, 700, 600, 1.22], [walk[4], 1130, 640, 1.42], [waits, 1150, 640, 1.5], [c, 1160, 640, 1.62]]),
      hold = t > waits;
    return (
      <g>
        <Paint />
        <FrontRow t={t} v={v} all={{feel: hold ? 'shock' : 'calm', lx: 0.1, ly: -0.5}} lights={(i) => (i > 4 ? 0 : i === 4 ? pr(t, walk[4] - 0.05, walk[4] + 0.05) : pr(t, walk[i] - 0.05, walk[i] + 0.05) * (1 - pr(t, walk[i + 1] - 0.05, walk[i + 1] + 0.05)))} papa={{feel: hold ? 'happy' : t > walk[4] ? 'shock' : 'calm', lx: 0.5, ly: -0.4, up: beats(t, [walk[4]], 0.06, 0.3) * 16}} tomato={{feel: hold ? 'shock' : 'calm', ly: -0.6, lx: 0.4}} />
        <King t={t} x={1610} y={mix(1500, 900, popIn(t, b, 0.5))} s={2.7} feel="sly" lx={-0.9} ly={0.8} a={-5} slip={0.15} />
        <Big t={t} a={ev} b={c + 0.1} x={560} y={170} s={120} c="#fff" r={-2}>everybody waits</Big>
      </g>
    );
  }
  if (t < son - 0.1) {
    const near = pr(t, wd(14, 'Her', 2) - 0.15, lips, eio),
      jaw = Math.max(pr(t, op, mo + 0.1, eio) * (1 - pr(t, wd(14, 'Her', 2), lips)) * 1.5, beats(t, [gr, gr + 0.26], 0.09, 0.16), beats(t, [dad, dad + 0.18], 0.08, 0.13)),
      sm = say(t, [[gr + 0.3, 3], [dad, 3], [dad + 0.2, 3]]),
      v = fly(t, [[c, 960, 540, 1.1], [mo, 960, 560, 1.3], [lips, 960, 540, 1.1], [son, 960, 540, 1.16]]);
    return (
      <g>
        <Paint />
        <Place id="stage_blur" v={v} d={0.7} />
        <Rays x={mix(960, 480, near)} y={520} c="#fff" o={0.35} a={t * 8} n={14} />
        <King t={t} x={mix(960, 430, near)} y={mix(1010, 940, near)} s={mix(5, 2.9, near)} feel={t > gr ? 'grand' : 'sly'} jaw={jaw} lx={0} ly={0.2} slip={beats(t, [dad], 0.1, 0.5) * 0.4} armR={34 - pr(t, gr - 0.1, gr + 0.1) * 60} />
        {near > 0 && (
          <g transform={`translate(${(1 - near) * 1300} 0)`}>
            <Bust t={t} x={1070} y={470} k={1.75} open={0.18} feel="calm" lx={t > gr ? -0.7 : 0} />
            <Port t={t} id="s14p" x={1650} y={720} r={215} row={3} s={{...sm, puff: -1}} glow={t > dad - 0.2 ? sm.press : 0} edge={t > dad - 0.2 ? sm.press : 0} c={t > dad - 0.15 ? ROWS[3].c : '#7d8aa0'} at={[690, 480]} />
          </g>
        )}
        <Big t={t} a={not} b={gr - 0.1} x={1080} y={150} s={130} c="#8df0a8" r={-2}>not moving!</Big>
        {t > gr && (
          <g transform={`translate(1210 118) scale(${popIn(t, gr) * 0.82})`}>
            <path d={`M-470 -110H470Q510 -110 510 -70V70Q510 110 470 110H-330L-450 190L-430 110H-470Q-510 110 -510 70V-70Q-510 -110 -470 -110Z`} fill="#fffaf0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <text textAnchor="middle" y={38} fontFamily={fontFamily} fontWeight={800} fontSize={t > dad - 0.05 ? 128 : 116} fill={t > dad - 0.05 ? ROWS[3].c : INK}>
              {t > dad - 0.05 ? "Dada's son." : 'Greetings,'}
            </text>
          </g>
        )}
        {near > 0.5 && <Note x={1500} y={1030} />}
      </g>
    );
  }
  const v = fly(t, [[son, 760, 600, 1.12], [son + 1.2, 760, 610, 1.2]]),
    hop = (d: number) => beats(t, [son + d], 0.1, 0.5) * 44;
  return (
    <g>
      <Paint />
      <FrontRow t={t} v={v} all={{feel: 'shock'}} kaka={{up: hop(0.12), lx: 0.8}} chacha={{up: hop(0.2), lx: 0.4}} papa={{up: hop(0.28), lx: -0.6}} dada={{feel: 'happy', lx: 0}} tomato={{feel: 'shock'}} mama={{feel: 'laugh'}}
        front={[[196, 420, 0.1], [440, 450, 0.18], [1230, 410, 0.26]].map(([x, y, q], i) => (
          <Card key={i} t={t} a={son + q} x={x} y={y} s={74} r={i % 2 ? 6 : -6} c="#ffd36a">
            ?
          </Card>
        ))}
      />
      <Big t={t} a={son} x={960} y={140} s={130} c="#ffd12b" r={-2}>three of them jump</Big>
    </g>
  );
};

/* ---- 15. The hall explodes. Papa laughs the loudest ---- */
const S15: React.FC<{t: number}> = ({t}) => {
  const ex = wd(15, 'explodes'),
    papa = wd(15, 'papa'),
    laughs = wd(15, 'laughs'),
    loud = wd(15, 'loudest'),
    b = wd(15, 'He') - 0.12,
    called = wd(15, 'called'),
    that = wd(15, 'that');
  if (t < b) {
    const v = knock(knock(fly(t, [[L(15) - 0.4, 960, 570, 1.12], [ex, 960, 560, 1.03], [papa, 1100, 600, 1.2], [laughs, 1230, 640, 1.6], [b, 1240, 650, 1.8]]), t, ex, 34, 0.8), t, laughs, 20, 0.6),
      on = pr(t, ex - 0.1, ex + 0.1),
      j = (p: number) => on * Math.abs(sn(t, 0.52, p)) * 20;
    return (
      <g>
        <Paint />
        <FrontRow t={t} v={v} all={{feel: on > 0.5 ? 'laugh' : 'shock'}} kaka={{up: j(0.1), a: on * sn(t, 0.52, 0.2) * 2}} chacha={{up: j(0.3), a: on * sn(t, 0.52, 0.5) * 2}} tomato={{up: j(0.2) * 2}} dada={{up: j(0.45)}} mama={{up: j(0.2), a: on * sn(t, 0.52) * 2}} laughing={t > ex} papa={{up: j(0) * (t > papa ? 1.7 : 1), a: on * sn(t, 0.5, 0.1) * 3}} />
        <Confetti t={t} a={ex} x={500} y={300} n={60} v={1300} />
        <Confetti t={t} a={ex + 0.1} x={1400} y={300} n={60} v={1300} seed={7} />
        <Confetti t={t} a={laughs} x={960} y={260} n={50} v={1200} seed={19} />
        {[190, 1720, 480, 1420].map((x, i) => {
          const q = ((t * 0.8 + rnd(i * 5)) % 1) * on;
          return (
            <text key={i} x={x} y={(i < 2 ? 330 - q * 180 : 210 - q * 150)} fontFamily={fontFamily} fontWeight={800} fontSize={64 + rnd(i) * 30} fill={['#ffd12b', '#fff', '#ff9fc0'][i % 3]} stroke={INK} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke" opacity={Math.sin(q * Math.PI)} textAnchor="middle" transform={`rotate(${(rnd(i * 2) - 0.5) * 24} ${x} ${i < 2 ? 330 - q * 180 : 210 - q * 150})`}>
              HA HA
            </text>
          );
        })}
      </g>
    );
  }
  const v = fly(t, [[b, 900, 560, 1.06], [that, 960, 560, 1.12], [LE(15) + 0.8, 960, 560, 1.16]]);
  return (
    <g>
      <Paint />
      <Place id="stage" v={v} d={1}>
        <Spot x={560} y={905} w={300} o={0.9} from={760} />
        <Bulbs t={t} on={1} />
        <Man t={t} id="triumph" x={590} y={902 - Math.abs(sn(t, 1.1)) * 14} k={0.46} feel="happy" king={{s: 1.3, feel: 'joy', jaw: 0.6 + 0.4 * sn(t, 0.5), slip: 0.3, armL: -40, armR: -40}} />
        <Photo t={t} id="papa" x={1130} y={430} r={150} feel="laugh" s={popIn(t, b + 0.1)} a={sn(t, 0.7) * 4} c="#ffd36a" />
        <Card t={t} a={called} x={1130} y={650} s={76} c="#fff" fg="#a67a00" r={-3}>DADA'S SON</Card>
        <Photo t={t} id="grandfather" x={1420} y={300 + beats(t, [that, that + 0.4], 0.14, 0.2) * 22} r={92} feel="happy" ly={0.5} lx={-0.6} s={popIn(t, called + 0.1)} c="#fff" />
      </Place>
      <Confetti t={t} a={b} x={500} y={200} n={50} v={1100} seed={3} />
      <Confetti t={t} a={called} x={1130} y={300} n={40} v={900} seed={5} />
    </g>
  );
};

/* ---- 16. Now you: from the front door to the very back ---- */
const S16: React.FC<{t: number}> = ({t}) => {
  const you = wd(16, 'you'),
    names = ['Papa', 'Dada', 'Tamatar', 'Chacha', 'Kaka'],
    at = names.map((w) => wd(16, w)),
    pl = ['lips', 'teeth', 'roof', 'palate', 'throat'].map((w) => wd(16, w)),
    y1 = wd(16, 'You', 2) - 0.12,
    lets = wd(16, 'letters'),
    y2 = wd(16, 'You', 3) - 0.12,
    from = wd(16, 'from'),
    back = wd(16, 'back'),
    end = LE(16) + 0.35;
  const hello = () => {
    const v = knock(fly(t, [[L(16) - 0.4, 960, 540, 1.06], [you, 960, 540, 1.16]]), t, you, 22, 0.35),
      tap = beats(t, [you], 0.12, 0.2);
    return (
      <g>
        <Place id="stage_blur" v={v} d={0.8} />
        <King t={t} x={820} y={1040} s={mix(3.3, 3.9, tap)} feel="sly" lx={0.1} jaw={beats(t, [wd(16, 'Now'), you], 0.08, 0.18)} armR={-34 - tap * 26} />
        {t > you && t < you + 0.6 && (
          <g transform="translate(1370 480)" stroke="#fff" fill="none">
            {[0, 1, 2].map((i) => (
              <circle key={i} r={eo((t - you) / 0.6) * (90 + i * 80)} strokeWidth={14} opacity={1 - (t - you) / 0.6} />
            ))}
          </g>
        )}
        <Big t={t} a={you} x={1480} y={270} s={170} c="#ffd12b" r={4}>Now you!</Big>
      </g>
    );
  };
  const stop = (i: number) => {
    const r = 4 - i,
      s = say(t, i === 2 ? [[at[i], r]] : [[at[i], r], [at[i] + 0.24, r]]),
      [cx] = HOME[r],
      x = 960 + Math.min(230, cx - 660);
    return (
      <g key={i}>
        <g transform={`translate(${sn(t, 5) * 10} 0)`}>
          <Room t={t} i={r} x={x} w={2700} y={-20} h={1120} on={1} />
        </g>
        <Port t={t} id={'s16p' + i} x={330} y={690} r={292} row={r} s={{...s, puff: -1}} edge={s.press} at={[690, 490]} />
        <Sign t={t} a={pl[i] - 0.08} x={330} y={285} row={ROWS[r]} s={78} />
        <Big t={t} a={at[i]} x={360} y={130} s={140} c="#fff" edge={ROWS[r].c} r={-2}>{names[i]}</Big>
        <g transform={`translate(1730 190) scale(${popIn(t, at[i])})`}>
          <Tile x={0} y={0} s={250} ch={ROWS[r].letters[i === 1 ? 2 : 0]} c={ROWS[r].c} r={sn(t, 1.7) * 4} />
        </g>
        <Note x={90} y={1040} />
      </g>
    );
  };
  const saying = (
    <g>
      <Soft t={t} c="#fff3d6" />
      <Bust t={t} x={440} y={420} k={2} open={0.2 + 0.35 * Math.abs(sn(t, 0.46))} feel="calm" lx={0.8} />
      {ROWS.flatMap((row, r) =>
        row.letters.map((ch, i) => {
          const q = pr(t, y1 + 0.05 + rnd(r * 5 + i) * 0.4, y1 + 0.75 + rnd(r * 5 + i) * 0.4, eo),
            X = 1010 + i * 190,
            Y = 170 + r * 180;
          return q <= 0 ? null : <Tile key={ch} x={mix(470, X, q)} y={mix(550, Y + sn(t, 2, rnd(i + r)) * 10, q)} s={150 * q} ch={ch} c={row.c} r={(1 - q) * 200 + sn(t, 2.4, rnd(i * 3 + r)) * 7} />;
        }),
      )}
      <Big t={t} a={lets - 0.1} x={450} y={960} s={96} c="#fff">not just letters</Big>
    </g>
  );
  const W = 1010,
    go = kf(t, [[y2, 4.05], [from, 2.2], [back + 0.1, 0.04]]),
    late = pr(t, back - 0.05, back + 0.25);
  const stroll = (
    <g>
      <rect width={1920} height={1080} fill="#f3b9a4" />
      <g transform={`translate(${960 - go * W} 0)`}>
        {ROWS.map((r, i) =>
          Math.abs(i - go) < 1.6 ? (
            <g key={i}>
              <Room t={t} i={i} x={i * W} w={W - 24} y={20} h={840} on={i ? 1 : 0.35 + 0.65 * late} />
              <Tile x={i * W - 380} y={130} s={150 * (1 + 0.15 * beats(t, i ? [] : [back], 0.1, 0.4))} ch={r.letters[0]} c={r.c} />
            </g>
          ) : null,
        )}
        {/* outside: where words go when they leave */}
        <rect x={4.5 * W} y={0} width={1400} height={900} fill="#c4e8fb" />
        <path d={`M${4.5 * W} 900V640Q${4.65 * W} 540 ${4.8 * W} 640Q${4.95 * W} 520 ${5.1 * W} 650Q${5.3 * W} 560 ${5.6 * W} 680V900Z`} fill="#8ccb7e" />
        <rect x={-1100} y={880} width={6400} height={220} fill="#fbeadb" />
        <path d="M-1100 880H5300" stroke="#c98a22" strokeWidth={12} />
        {[...Array(26)].map((_, i) => (
          <path key={i} d={`M${-1000 + i * 240} 886l-60 200`} stroke="#e6c9ae" strokeWidth={6} />
        ))}
      </g>
      <Man t={t} id="explore" x={mix(1240, 1180, late)} y={1040 - Math.abs(sn(t, 0.8)) * 9} k={0.62} flip feel="happy" a={sn(t, 0.8) * 1.6} />
      <Big t={t} a={wd(16, 'front')} b={back - 0.15} x={510} y={975} s={84} c="#fff" edge="#e5306f">from the front door...</Big>
      <Big t={t} a={back} x={500} y={975} s={88} c="#fff" edge="#1f8fe0">...to the very back</Big>
    </g>
  );
  const show = LE(16) + 1.7,
    bye = LE(16) + 6.5,
    thanks = bye + 0.35,
    snap = bye + 1.05;
  const ve = fly(t, [[end, 960, 560, 1.04], [show + 1, 960, 540, 1.12]]);
  const curtainCall = (
    <g>
      <Place id="stage" v={ve} d={1}>
        <Spot x={960} y={905} w={320} o={0.9} from={960} />
        <Bulbs t={t} on={1} />
        <Man t={t} id="triumph" x={930} y={902 - Math.abs(sn(t, 1.1)) * 16} k={0.48} feel="happy" king={{s: 1.35, feel: 'joy', jaw: 0.6 + 0.4 * sn(t, 0.5), armL: -40, armR: -40, slip: 0.2}} />
      </Place>
      <Confetti t={t} a={end + 0.1} x={400} y={240} n={50} v={1200} seed={31} />
      <Confetti t={t} a={end + 0.3} x={1500} y={240} n={50} v={1200} seed={37} />
      {t < bye + 0.1 && <Recap t={t} a={show} rows={['क ख ग घ ङ : THROAT, back of the tongue', 'च छ ज झ ञ : PALATE, middle of the tongue', 'ट ठ ड ढ ण : ROOF, front of the tongue, curled', 'त थ द ध न : TEETH, tip of the tongue', 'प फ ब भ म : LIPS, lower lip (and NOSE for म)']} />}
    </g>
  );
  const last = (
    <g>
      <Place id="stage_blur" v={knock(fly(t, [[bye, 960, 540, 1.1], [bye + 2, 960, 560, 1.22]]), t, snap, 24, 0.4)} d={0.8} />
      <Bust t={t} x={760} y={430} k={2.1} open={t < thanks ? 0.2 : 0.2 + 0.4 * chat(t, thanks, snap - 0.1, 0.3)} snap={pr(t, snap - 0.06, snap)} feel={t > snap ? 'shock' : 'calm'} lx={0} />
      <SnapRing t={t} a={snap} x={760} y={562} r={420} />
      <King t={t} x={1450} y={990} s={2.5} feel={t > snap ? 'bored' : 'joy'} lx={-0.9} ly={t > snap ? 0.6 : 0} a={pr(t, snap + 0.2, snap + 0.7, eio) * 9} />
      <Big t={t} a={thanks} x={1290} y={130} s={118} c="#fff" r={-2}>{t > snap ? 'Thank you, p...' : 'Thank you,'}</Big>
    </g>
  );
  let body: React.ReactNode;
  if (t < at[0] + 0.3) body = <Push t={t} a={at[0] - 0.3} dir={-1} old={hello()}>{stop(0)}</Push>;
  else if (t < y1 + 0.3) {
    let i = 0;
    at.forEach((a, k) => {
      if (k && t >= a - 0.3) i = k;
    });
    body = t >= y1 - 0.2 ? <Push t={t} a={y1 - 0.2} dir={-1} old={stop(4)}>{saying}</Push> : i && t < at[i] + 0.2 ? <Push t={t} a={at[i] - 0.3} dir={-1} old={stop(i - 1)}>{stop(i)}</Push> : stop(i);
  } else if (t < end) body = <Push t={t} a={y2} dir={-1} old={saying}>{stroll}</Push>;
  else if (t < bye)
    body = (
      <g>
        {t < end + 0.6 && stroll}
        <Iris t={t} a={end} x={700} y={500}>
          {curtainCall}
        </Iris>
      </g>
    );
  else body = <Push t={t} a={bye} old={curtainCall}>{last}</Push>;
  return (
    <g>
      <Paint />
      {body}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#2557bd', 960, 540]},
  {C: S2, from: ['#ffd36a', 960, 640]},
  {C: S3, k: 'dis'},
  {C: S4, k: 'dis'},
  {C: S5, k: 'dis'},
  {C: S6, k: 'dis'},
  {C: S7, k: 'dis'},
  {C: S8, k: 'dis'},
  {C: S9, k: 'dis'},
  {C: S10, from: ['#e5306f', 960, 540]},
  {C: S11, k: 'dis'},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#8350dd', 960, 540]},
  {C: S14, from: ['#2557bd', 960, 460]},
  {C: S15, k: 'cut'},
  {C: S16, from: ['#ffd36a', 960, 540]},
];
