// "How Can a Whisper Cross a Crowded Hall?"  One scene per line of script.txt.
import React from 'react';
import {Arrow, Confetti, fontFamily, GOLD, Glow, L, LE, Layer, Motes, Place, Point, Poof, Pop, Recap, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Actor, Balloon, Bell, Bubble, Cake, Cameo, Clock, CORAL, Dancer, EL, Earth, F1, F2, INK, Kid, Laddoo, M, MARI, MINT, MiniChair, NAVY, Note, Paint, Pencil, Phone, PinSide, PinTop, Plate, PLUM, ROSE, ROYAL, Rugby, Shaft, Sun, Tape, TeaTable, Trolley, Whisp, Xmark, along, arc3, at, bounce, elPath, elPt, fromF1, plen, popIn, type Who} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* ---------- places, with their light ---------- */
const CH_HALL: P[] = [[648, 66], [1326, 178], [1742, 336], [640, 440], [960, 470]];
const HallSet: React.FC<{t: number; v: View; children?: any; pulse?: number}> = ({t, v, children, pulse = 0}) => (
  <g>
    <Place id="hall" v={v} d={1}>
      {CH_HALL.slice(0, 3).map(([x, y], i) => (
        <g key={i}>
          <Glow x={x} y={y + 40} r={150 + 12 * sn(t, 1.9, i * 0.3)} c="#fff0b8" o={0.65} />
          <Shaft t={t} x={x} y={y + 80} w={300} h={900} seed={i} />
        </g>
      ))}
      {[...Array(14)].map((_, i) => (
        <Glow key={i} x={60 + i * 140} y={300 + 40 * Math.sin(i * 1.3)} r={30 + 8 * sn(t, 1.3, i / 7)} c="#ffd98a" o={0.5} />
      ))}
      {pulse > 0 && (
        <g style={{mixBlendMode: 'screen'}}>
          <rect x={-100} y={120} width={2200} height={760} fill="#ffd23a" opacity={pulse * 0.35} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <Glow key={i} x={i * 320} y={520} r={420} c="#ffe08a" o={pulse * 0.8} />
          ))}
        </g>
      )}
      {children}
    </Place>
    <Motes t={t} n={34} c="#fff2c0" r={3.4} o={0.6} />
  </g>
);
const ChairSet: React.FC<{t: number; v: View; children?: any; glow?: number}> = ({t, v, children, glow = 0}) => (
  <g>
    <Place id="chair" v={v} d={1}>
      <Glow x={960} y={110} r={240 + 14 * sn(t, 2.1)} c="#fff0b8" o={0.7} />
      <Shaft t={t} x={960} y={150} w={420} h={900} o={0.16} />
      {[[262, 380], [1035, 380], [520, 300], [780, 300], [294, 260], [988, 260]].map(([x, y], i) => (
        <Glow key={i} x={i < 2 ? x * 1.85 - (i ? 640 : 220) : x * 1.1 + (i % 2 ? 640 : 0) - 280} y={y} r={46 + 8 * sn(t, 1.5, i / 5)} c="#ffd98a" o={0.55} />
      ))}
      {glow > 0 && (
        <g style={{mixBlendMode: 'screen'}}>
          <path d="M-100 860Q960 640 2020 860V-100H-100Z" fill="#ffd23a" opacity={glow * 0.3} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Glow key={i} x={100 + i * 344} y={480 - Math.sin((i / 5) * Math.PI) * 80} r={380} c="#ffe9a0" o={glow * 0.7} />
          ))}
        </g>
      )}
      {children}
    </Place>
    <Motes t={t} n={30} c="#fff2c0" r={3.4} o={0.55} seed={3} />
  </g>
);
const TableSet: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="table" v={v} d={1}>
      {[[1160, 520], [1695, 520], [1305, 640], [935, 480], [1350, 480], [1500, 480]].map(([x, y], i) => (
        <Glow key={i} x={x} y={y} r={40 + 9 * sn(t, 1.4, i / 6)} c="#ffd98a" o={0.55} />
      ))}
      {[...Array(18)].map((_, i) => (
        <Glow key={'f' + i} x={60 + i * 105} y={200 + 70 * Math.sin(i * 0.7)} r={18 + 6 * sn(t, 1.1, i / 9)} c="#fff0b0" o={0.6} />
      ))}
      {children}
    </Place>
    <Motes t={t} n={30} c="#fff2c0" r={3.4} o={0.55} seed={5} />
  </g>
);
/* an iris that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = MARI}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />}
    </g>
  );
/* music notes drifting from the band, off to the left */
const Music: React.FC<{t: number; n?: number; o?: number; y0?: number; y1?: number; dir?: number}> = ({t, n = 8, o = 0.8, y0 = 200, y1 = 700, dir = 1}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * (0.12 + rnd(i) * 0.06) + rnd(i * 3)) % 1,
        x = dir > 0 ? -60 + q * 2100 : 1980 - q * 2100,
        y = mix(y0, y1, rnd(i * 7)) + sn(t, 1.6, rnd(i)) * 30;
      return <Note key={i} x={x} y={y} s={0.9 + rnd(i * 5) * 0.6} c={[PLUM, ROSE, ROYAL, CORAL][i % 4]} a={sn(t, 1.3, i / 4) * 14} o={o * Math.sin(q * Math.PI)} />;
    })}
  </g>
);
/* where things are in each painting */
const NANI_GH = 760; // Nani in her chair, in the `chair` painting
const naniEar = (x: number, y: number, gh: number): P => at('nani_sit', x, y, gh, 552, 232);
const naniMouth = (id: Who, x: number, y: number, gh: number, flip = false): P => (id === 'nani_wag' ? at(id, x, y, gh, 428, 290, flip) : at(id, x, y, gh, 290, 282, flip));
const taraMouth = (x: number, y: number, gh: number, flip = false): P => at('tara_whisper', x, y, gh, 500, 286, flip);
const neelEar = (x: number, y: number, gh: number, flip = false): P => at('neel_listen', x, y, gh, 520, 240, flip);
const neelMouth = (x: number, y: number, gh: number, flip = false): P => at('neel_listen', x, y, gh, 345, 300, flip);
const neelPalm = (x: number, y: number, gh: number, flip = false): P => at('neel_listen', x, y, gh, 112, 548, flip);
/* a whisper's time on its path: it moves at v pixels a second from moment a */
const go = (t: number, a: number, v = 900) => (t - a) * v;

/* ======================================================================
   0  Nani is eighty-one. She cannot hear the doorbell, the telephone, or her own name. ... nobody ... has kept a single secret from her.
   ====================================================================== */
const S0: React.FC<T> = ({t}) => {
  const bell = wd(0, 'doorbell'),
    tel = wd(0, 'telephone'),
    nm = wd(0, 'name'),
    yet = wd(0, 'yet'),
    forty = wd(0, 'forty'),
    e81 = wd(0, 'eightyone'),
    sec = wd(0, 'secret');
  const v = fly(t, [[0, 940, 400, 1.5], [e81 + 0.3, 1010, 450, 1.38], [bell, 880, 470, 1.32], [tel, 1000, 520, 1.3], [nm, 1060, 500, 1.3], [forty, 1000, 520, 1.2], [sec - 0.6, 960, 560, 1.06], [LE(0) + 0.6, 960, 560, 1.08]]);
  const ear = naniEar(960, 1030, NANI_GH);
  const opened = t > sec + 0.7;
  // two little whispers already circle her head on an ellipse, from the first frame
  const head = at('nani_sit', 960, 1030, NANI_GH, 395, 205);
  const orbit: P[] = [...Array(97)].map((_, i) => [head[0] + Math.cos((i / 96) * Math.PI * 2 * 4) * 230, head[1] - 125 + Math.sin((i / 96) * Math.PI * 2 * 4) * 48]);
  const orbO = 1 - pr(t, bell - 0.5, bell + 0.1);
  return (
    <g>
      <Paint />
      <ChairSet t={t} v={v}>
        <Balloon t={t} x={1340} y={300} ch="8" p={pr(t, e81 - 0.35, e81 + 0.35, back)} seed={1} s={1.25} />
        <Balloon t={t} x={1540} y={330} ch="1" p={pr(t, e81 - 0.2, e81 + 0.5, back)} seed={2} s={1.25} />
        <Poof t={t} a={e81 - 0.1} x={1340} y={330} r={110} c="#fff3c8" />
        <Poof t={t} a={e81 + 0.05} x={1540} y={360} r={100} c="#fff3c8" />
        {t > e81 && t < e81 + 2 && <Sparks t={t} n={12} x={1240} y={150} w={420} h={320} c="#fff6c0" />}
        <TeaTable t={t} x={560} y={1030} s={1.5} bare />
        <Phone t={t} x={560} y={800} s={1.1} ring={t > tel && t < tel + 1.6 ? 1 : 0} />
        {orbO > 0 && [0, 1].map((i) => <Whisp key={'o' + i} t={t + i * 3} pts={orbit} s={420 + i * 830 + t * 520} r={24} len={240} c={i ? '#ffd0e0' : MINT} o={orbO} mood="joy" />)}
        <Bell t={t} x={470} y={430} s={0.9 * popIn(t, bell - 0.15)} ring={t > bell && t < bell + 1.6 ? 1 : 0} />
        <Actor t={t} id="nani_sit" x={960} y={1030} gh={NANI_GH} mood={opened ? 'sly' : 'calm'} shut={opened ? 0 : 0.62} lx={opened ? -0.4 : 0} />
        {/* the waiter calls her name: the bubble bounces off her */}
        <Bubble t={t} a={nm - 0.05} b={yet + 0.9} x={1440 + Math.sin(cl((t - nm) / 0.5) * Math.PI) * -120} y={640} tx={1170} ty={560} s={80}>
          NANI!
        </Bubble>
        {[...Array(10)].map((_, i) => {
          // they come from above and from the right, so none crosses her face on the way to her ear
          const g = -Math.PI * 0.55 + (i / 9) * Math.PI * 0.8,
            st: P = [ear[0] + Math.cos(g) * 1300, ear[1] + Math.sin(g) * 800],
            mid: P = [mix(st[0], ear[0], 0.5) + Math.sin(g * 3) * 200, mix(st[1], ear[1], 0.5) - 160],
            pts = arc3(st, mid, ear),
            a = forty + i * 0.36 + rnd(i) * 0.15,
            s = go(t, a, 1000);
          return s > 0 && s < plen(pts) + 200 ? <Whisp key={i} t={t + i} pts={pts} s={s} r={27} len={240} o={cl((plen(pts) + 200 - s) / 200)} c={i % 3 ? MINT : '#ffd0e0'} /> : null;
        })}
        {t > sec + 0.2 && <Glow x={ear[0]} y={ear[1]} r={70 + 20 * sn(t, 0.5)} c="#fff6b0" o={pr(t, sec + 0.2, sec + 0.6)} />}
      </ChairSet>
      <Pop t={t} a={wd(0, 'nobody') + 0.1} x={720} y={150} s={80} c="#fff4d8" edge={PLUM}>
        0 SECRETS KEPT
      </Pop>
    </g>
  );
};

/* ======================================================================
   1  Tonight is her birthday dinner, in the oval ballroom ... Seven dancers, a huge cake, a song. So how do you surprise a woman who hears everything?
   ====================================================================== */
const S1: React.FC<T> = ({t}) => {
  const oval = wd(1, 'oval'),
    tara = wd(1, 'Tara'),
    sev = wd(1, 'Seven'),
    cake = wd(1, 'cake'),
    song = wd(1, 'song'),
    ev = wd(1, 'everything');
  const v = fly(t, [[L(1) - 0.4, 640, 460, 1.3], [oval, 1100, 640, 1.3], [tara - 0.3, 1060, 620, 1.12], [tara + 0.4, 720, 560, 1.0], [ev - 0.25, 760, 560, 1.03], [ev + 0.35, 1600, 790, 1.6], [LE(1) + 0.6, 1610, 800, 1.6]]);
  const walk = pr(t, tara - 0.2, tara + 1.2, eo),
    tx = mix(-160, 640, walk),
    bob = Math.abs(Math.sin(walk * Math.PI * 4)) * 14 * (1 - walk);
  const nani = t > ev + 0.3;
  // first the old hotel from its lawn, then in through the doors
  const into = oval - 0.5,
    pin = pr(t, into, into + 0.7, ei);
  const vL = fly(t, [[L(1) - 0.4, 960, 560, 1.08], [into, 960, 500, 1.3], [into + 0.7, 960, 470, 1.6]]);
  const [dx, dy] = proj(vL, 960, 470);
  return (
    <g>
      <Paint />
      {pin < 1 && (
        <g>
          <Place id="lawn" v={vL} d={1}>
            {[[58, 240], [114, 250], [166, 255], [208, 240], [278, 255], [334, 280], [1037, 255], [1100, 240], [1188, 250], [1240, 238], [930, 285], [985, 275]].map(([x, y], i) => (
              <Glow key={i} x={x * 1.5} y={y * 1.5} r={36 + 9 * sn(t, 1.3, i / 6)} c="#ffd98a" o={0.75} />
            ))}
            <Glow x={960} y={480} r={260 + 20 * sn(t, 1.7)} c="#fff0c0" o={0.7} />
            <Balloon t={t} x={760 + (t - L(1)) * 30} y={360} ch="8" seed={1} s={0.7} />
            <Balloon t={t} x={900 + (t - L(1)) * 30} y={380} ch="1" seed={2} s={0.7} />
          </Place>
          <Motes t={t} n={26} c="#fff2c0" r={3.4} o={0.6} seed={9} />
          <Pop t={t} a={L(1) + 0.3} b={into} x={960} y={150} s={80} c="#fff4d8" edge={PLUM}>
            THE BIRTHDAY DINNER
          </Pop>
        </g>
      )}
      <Iris id="i1" x={dx} y={dy} p={pr(t, into + 0.2, into + 0.9, ei)}>
      <HallSet t={t} v={v}>
        {/* the oval of the room drawn on the floor */}
        {(() => {
          const d = elPath({x: 960, y: 985, a: 900, b: 80}, pr(t, oval - 0.2, oval + 1.2, eio), Math.PI / 2),
            o = 1 - pr(t, tara, tara + 1);
          return (
            <g fill="none" strokeLinecap="round" opacity={o}>
              <path d={d} stroke="#ffd23a" strokeWidth={34} opacity={0.35} />
              <path d={d} stroke="#a8660a" strokeWidth={12} strokeDasharray="30 20" />
              <path d={d} stroke="#fff3c0" strokeWidth={7} strokeDasharray="30 20" />
            </g>
          );
        })()}
        <Balloon t={t} x={mix(1000, 1360, pr(t, L(1) - 0.4, LE(1), lin))} y={440 - pr(t, L(1), LE(1), lin) * 60} ch="8" seed={1} s={0.7} />
        <Balloon t={t} x={mix(1130, 1490, pr(t, L(1) - 0.4, LE(1), lin))} y={470 - pr(t, L(1), LE(1), lin) * 60} ch="1" seed={2} s={0.7} />
        <Actor t={t} id="nani_sit" x={1650} y={985} gh={330} mood={nani ? 'sly' : 'calm'} shut={nani ? 0 : 0.6} lx={-0.6} />
        <TeaTable t={t} x={1500} y={985} s={0.44} />
        {nani && <Glow x={at('nani_sit', 1650, 985, 330, 552, 232)[0]} y={at('nani_sit', 1650, 985, 330, 552, 232)[1]} r={40 + 10 * sn(t, 0.4)} c="#fff6b0" />}
        {t > tara - 0.3 && <Actor t={t} id="tara_think" x={tx} y={1040 - bob} gh={560} mood={t > ev - 0.4 ? 'worry' : 'happy2'} lx={0.3} a={(1 - walk) * 4 * Math.sin(walk * 25)} />}
        {/* the plan, above her head */}
        {t > sev - 0.4 && (
          <g transform={`translate(660 322) scale(${0.8 * popIn(t, sev - 0.4)})`}>
            <path d="M-470 -170Q-490 -230 -400 -240Q-360 -300 -260 -270Q-180 -330 -60 -280Q40 -330 140 -270Q260 -320 330 -250Q480 -250 470 -150Q520 -60 440 10Q470 110 340 120Q260 170 140 130Q20 180 -100 130Q-240 170 -320 110Q-470 120 -460 20Q-540 -60 -470 -170Z" fill="#fffaf0" stroke={INK} strokeWidth={6} opacity={0.96} />
            <circle cx={150} cy={230} r={30} fill="#fffaf0" stroke={INK} strokeWidth={6} />
            <circle cx={190} cy={300} r={17} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          </g>
        )}
        {t > sev - 0.1 &&
          [...Array(7)].map((_, i) => (
            <Dancer key={i} t={t} x={320 + i * 54} y={406} s={0.52 * popIn(t, sev + i * 0.08)} c={[CORAL, ROYAL, ROSE, MARI, PLUM, CORAL, ROYAL][i]} up={Math.abs(sn(t, 0.5, i / 7)) * 16} seed={i} />
          ))}
        {t > cake - 0.1 && <Cake x={730} y={412} s={1.05 * popIn(t, cake - 0.1)} />}
        {t > song - 0.1 && [0, 1, 2].map((i) => <Note key={i} x={880 + i * 62} y={362 + sn(t, 1.2, i / 3) * 16} s={1.45 * popIn(t, song - 0.1 + i * 0.1)} c={[PLUM, ROSE, ROYAL][i]} a={sn(t, 1.5, i / 3) * 10} />)}
      </HallSet>
      </Iris>
      <Pop t={t} a={wd(1, 'surprise') - 0.1} b={sev - 0.1} x={640} y={250} s={84} c="#fff4d8" edge={CORAL} r={-3}>
        THE SURPRISE
      </Pop>
    </g>
  );
};

/* ======================================================================
   2  Tara whispers the plan to Neel, at the dessert table, under the music. Nani is thirty metres away. She puts down her tea. No cake, she says. Sugar. How did she hear that?
   ====================================================================== */
const S2: React.FC<T> = ({t}) => {
  const wh = wd(2, 'whispers'),
    thirty = wd(2, 'thirty'),
    puts = wd(2, 'puts'),
    tea = wd(2, 'tea'),
    no = wd(2, 'No'),
    sug = wd(2, 'Sugar'),
    how = wd(2, 'How');
  const inChair = t > puts - 0.15 && t < how - 0.1;
  const TX = 900,
    NX = 1270,
    GY = 1040,
    GH = 620;
  const mouth = taraMouth(TX, GY, GH),
    ear = neelEar(NX, GY, GH),
    palm = neelPalm(NX, GY, GH),
    pts = arc3(mouth, [mix(mouth[0], ear[0], 0.5), mouth[1] - 130], [ear[0] - 140, ear[1] + 10]);
  const vT = fly(t, [[L(2) - 0.4, 1000, 640, 1.18], [wh + 0.3, 1080, 560, 1.32], [thirty - 0.2, 1100, 560, 1.28], [thirty + 0.6, 1300, 560, 1.18], [puts, 1350, 560, 1.15], [how - 0.1, 1080, 600, 1.25], [LE(2) + 0.6, 1080, 560, 1.34]]);
  const vC = knock(fly(t, [[puts - 0.2, 900, 560, 1.3], [tea, 820, 600, 1.35], [no, 1000, 520, 1.3], [how, 1000, 520, 1.36]]), t, tea + 0.05, 8);
  const cracked = pr(t, how + 0.3, how + 0.8, back);
  if (inChair) {
    const cupHop = t > tea - 0.25 ? Math.max(0, Math.sin(cl((t - tea + 0.25) / 0.3) * Math.PI)) * 0.15 : 0;
    const sway = t > no - 0.1 ? Math.sin((t - no) * 9) * 2.4 * cl(1.5 - (t - no) * 0.6) : 0;
    const mth = naniMouth('nani_wag', 960, 1030, NANI_GH);
    return (
      <g>
        <Paint />
        <ChairSet t={t} v={vC}>
          <TeaTable t={t} x={560} y={1030} s={1.5} cup={cupHop} />
          {t > tea && t < tea + 0.7 && [0, 1, 2, 3].map((i) => <circle key={i} cx={560 + (i - 1.5) * 22 + (t - tea) * (i - 1.5) * 80} cy={740 - (t - tea) * 260 + (t - tea) ** 2 * 900} r={7} fill="#c87a3a" stroke={INK} strokeWidth={2} />)}
          <Actor t={t} id="nani_wag" x={960} y={1030} gh={NANI_GH} mood={t > sug ? 'sly' : 'calm'} a={sway} lx={0.2} />
          {t > no && t < sug + 1 && [0, 1].map((i) => <path key={i} d={`M${at('nani_wag', 960, 1030, NANI_GH, 237, 300)[0] + (i ? 40 : -40)} ${at('nani_wag', 960, 1030, NANI_GH, 237, 300)[1]}q${i ? 14 : -14} 20 0 40`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * sn(t, 0.2)} />)}
          <Bubble t={t} a={no - 0.05} b={sug - 0.1} x={mth[0] + 330} y={mth[1] - 150} tx={mth[0] + 135} ty={mth[1] + 30} s={62}>
            No cake.
          </Bubble>
          <Bubble t={t} a={sug - 0.05} x={mth[0] + 320} y={mth[1] - 150} tx={mth[0] + 135} ty={mth[1] + 30} s={74} c="#fff0f4">
            Sugar.
          </Bubble>
        </ChairSet>
      </g>
    );
  }
  const after = t > how - 0.1;
  const laddooY = palm[1] - 22;
  return (
    <g>
      <Paint />
      <TableSet t={t} v={vT}>
        <Music t={t} n={9} y0={160} y1={520} />
        <Actor t={t} id={after ? 'tara_think' : 'tara_whisper'} x={TX} y={GY} gh={GH} mood={after ? 'shock' : 'sly'} lx={after ? 0.6 : 0.5} />
        <Actor t={t} id="neel_listen" x={NX} y={GY} gh={GH * 0.97} mood={after ? 'shock' : t > wh + 0.8 ? 'happy2' : 'calm'} lx={-0.6} />
        <Laddoo x={palm[0] + 4} y={laddooY + sn(t, 1.7) * 2} r={24} />
        {t > wh && <Whisp t={t} pts={pts} s={go(t, wh, 520) + 50} r={20} icon={t < wh + 1.6 && go(t, wh, 520) > 110 ? <Cake x={0} y={0} s={0.36} /> : undefined} o={pr(t, wh, wh + 0.2) * (1 - pr(t, wh + 1.6, wh + 2.0))} />}
        {t > wh + 1.6 && (() => {
          const end = pts[pts.length - 1],
            q = pr(t, wh + 1.6, wh + 2.3, eio),
            cx = mix(end[0], 1120, q),
            cy = mix(end[1] - 53, 400, q) + sn(t, 1.8) * 6;
          return (
            <g>
              <Glow x={cx} y={cy - 70} r={110} c="#fff3c8" o={0.8 * (1 - cracked)} />
              <Cake x={cx} y={cy} s={mix(0.36, 0.85, q) * (after ? 1 + 0.15 * cracked : 1)} crack={cracked} />
            </g>
          );
        })()}
        {t > thirty - 0.2 && t < puts && (
          <g>
            <Arrow t={t} a={thirty - 0.1} x={1580} y={760} l={420} c={MARI} s={30} />
            <Txt x={1560} y={720} s={64} c={NAVY}>
              30 m
            </Txt>
          </g>
        )}
      </TableSet>
    </g>
  );
};

/* ======================================================================
   3  Tara tries the middle of the room. Nothing. The doorway. Nothing. Back at the dessert table, she whispers dancers. Nani looks up. Not the bhangra.
   ====================================================================== */
const Panel: React.FC<{t: number; id: string; place: 'hall' | 'door' | 'table'; x: number; w: number; p: number; a: number; fail: boolean; k: number}> = ({t, id, place, x, w, p, a, fail, k}) => {
  if (p <= 0) return null;
  const cx = x + w / 2,
    v: View = {cx: place === 'hall' ? 960 : place === 'door' ? 960 : 980, cy: 600, z: 1.12 + 0.03 * sn(t, 6, k)};
  const GY = 1000,
    GH = 560,
    TX = 960 - 60;
  const m = taraMouth(TX, GY, GH),
    pts = fail ? arc3(m, [m[0] + 140, m[1] - 90], [m[0] + 220, m[1] + 260]) : arc3(m, [m[0] + 180, m[1] - 120], [m[0] + 700, m[1] - 60]);
  const s = go(t, a, fail ? 300 : 700);
  return (
    <g transform={`translate(${k ? (1 - p) * 1100 : 0} ${k ? 0 : (1 - p) * 1200})`}>
      <clipPath id={id}>
        <rect x={x} y={60} width={w} height={960} rx={30} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${cx - 960} 0)`}>
          {place === 'hall' && <HallSet t={t} v={v} />}
          {place === 'door' && <Place id="door" v={v} d={1} />}
          {place === 'table' && <TableSet t={t} v={v} />}
          <Layer v={v}>
            <Actor t={t} id="tara_whisper" x={TX} y={GY} gh={GH} mood={fail && t > a + 1 ? 'worry' : 'sly'} lx={0.5} />
            {t > a && <Whisp t={t} pts={pts} s={s} r={22} mood={fail && s > plen(pts) * 0.4 ? 'sad' : 'go'} o={fail ? 1 - pr(t, a + 1.3, a + 1.8) : 1} icon={!fail ? <Dancer t={t} x={0} y={30} s={0.32} c={CORAL} /> : undefined} />}
            {fail && <Poof t={t} a={a + 1.4} x={pts[pts.length - 1][0]} y={pts[pts.length - 1][1]} r={70} c="#dff7f0" />}
          </Layer>
        </g>
      </g>
      <rect x={x} y={60} width={w} height={960} rx={30} fill="none" stroke="#fff6e0" strokeWidth={12} />
      <rect x={x} y={60} width={w} height={960} rx={30} fill="none" stroke={MARI} strokeWidth={4} />
    </g>
  );
};
const S3: React.FC<T> = ({t}) => {
  const mid = wd(3, 'middle'),
    n1 = wd(3, 'Nothing'),
    door = wd(3, 'doorway'),
    n2 = wd(3, 'Nothing', 2),
    back_ = wd(3, 'Back'),
    dan = wd(3, 'dancers'),
    looks = wd(3, 'looks'),
    bh = wd(3, 'bhangra');
  const full = t > looks - 0.1;
  if (full) {
    const v = knock(fly(t, [[looks - 0.1, 960, 520, 1.36], [bh, 980, 560, 1.22], [LE(3) + 0.6, 990, 560, 1.18]]), t, bh + 0.1, 10);
    const mth = naniMouth('nani_wag', 960, 1030, NANI_GH);
    return (
      <g>
        <Paint />
        <ChairSet t={t} v={v}>
          <TeaTable t={t} x={560} y={1030} s={1.5} />
          <Actor t={t} id="nani_wag" x={960} y={1030} gh={NANI_GH} mood="sly" a={t > bh ? Math.sin((t - bh) * 9) * 2 * cl(1.5 - (t - bh) * 0.6) : 0} />
          <Bubble t={t} a={wd(3, 'Not') - 0.05} x={mth[0] + 400} y={mth[1] - 160} tx={mth[0] + 135} ty={mth[1] + 30} s={58}>
            Not the bhangra.
          </Bubble>
        </ChairSet>
        {[...Array(7)].map((_, i) => {
          const f = pr(t, bh + 0.1 + i * 0.07, bh + 0.6 + i * 0.07, eo);
          return <Dancer key={i} t={t} x={[105, 220, 335, 1450, 1580, 1710, 1800][i]} y={1040 + f * 20} s={1.0} c={[CORAL, ROYAL, ROSE, MARI, PLUM, CORAL, ROYAL][i]} up={(1 - f) * Math.abs(sn(t, 0.5, i / 7)) * 40} flat={f} seed={i} />;
        })}
      </g>
    );
  }
  // one big panel, then two, then three: each new try pushes in from the right
  const G = 30,
    X0 = 40,
    FW = 1920 - 2 * X0,
    W2 = (FW - G) / 2,
    W3 = (FW - 2 * G) / 3,
    q1 = pr(t, door - 0.5, door + 0.1, eio),
    q2 = pr(t, back_ - 0.5, back_ + 0.1, eio),
    w1 = mix(mix(FW, W2, q1), W3, q2),
    w2 = mix(W2, W3, q2),
    x2 = X0 + w1 + G,
    x3 = x2 + w2 + G;
  const woke = t > dan + 0.15;
  return (
    <g>
      <Paint />
      <Place id="above" v={{cx: 960, cy: 540, z: 1.04}} d={1} />
      <rect width={1920} height={1080} fill="#fff4dc" opacity={0.55} />
      <Panel t={t} id="pn1" place="hall" x={X0} w={w1} p={pr(t, L(3) - 0.3, L(3) + 0.3, eo)} a={mid + 0.1} fail k={0} />
      <Panel t={t} id="pn2" place="door" x={x2} w={w2} p={pr(t, door - 0.5, door + 0.1, eo)} a={door + 0.05} fail k={1} />
      <Panel t={t} id="pn3" place="table" x={x3} w={W3} p={pr(t, back_ - 0.5, back_ + 0.1, eo)} a={dan - 0.4} fail={false} k={2} />
      <Cross2 t={t} a={n1} x={X0 + w1 / 2} y={190} />
      <Cross2 t={t} a={n2} x={x2 + w2 / 2} y={190} />
      <Cameo t={t} id="nani_sit" x={1700} y={170 + sn(t, 2.2) * 4} r={woke ? 120 : 92} mood={woke ? 'shock' : 'calm'} shut={woke ? 0 : 0.9} lx={-0.5} ring={woke ? MARI : '#f3c64a'} />
      {!woke && [0, 1].map((i) => {
        const q = (t * 0.6 + i / 2) % 1;
        return (
          <Txt key={i} x={1780 + q * 40} y={110 - q * 60} s={36 + q * 20} c={PLUM} o={Math.sin(q * Math.PI)}>
            z
          </Txt>
        );
      })}
    </g>
  );
};
/** a big soft red cross for "nothing" */
const Cross2: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.3, back);
  return (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 2) * 3})`}>
      <circle r={64} fill="#fff6ea" stroke={INK} strokeWidth={5} />
      <path d="M-28 -28L28 28M28 -28L-28 28" stroke="#e5484d" strokeWidth={16} strokeLinecap="round" />
    </g>
  );
};

/* ======================================================================
   4  Then the strange part. Neel whispers a test at the table. Tara, three steps away, hears nothing. Nani, thirty metres away, answers him. So it is not her ears. It is the room.
   ====================================================================== */
const S4: React.FC<T> = ({t}) => {
  const test = wd(4, 'test'),
    tara = wd(4, 'Tara'),
    noth = wd(4, 'nothing'),
    nani = wd(4, 'Nani'),
    ans = wd(4, 'answers'),
    ears = wd(4, 'ears'),
    room = wd(4, 'room');
  const GY = 1010,
    NX = 300,
    TX = 560,
    AX = 1660,
    GH = 420;
  const v = fly(t, [[L(4) - 0.4, 820, 720, 1.3], [test, 640, 740, 1.42], [tara, 560, 730, 1.5], [noth + 0.4, 600, 720, 1.42], [nani - 0.1, 640, 710, 1.36], [nani + 0.7, 985, 650, 1.04], [ans - 0.1, 990, 650, 1.05], [ans + 0.9, 1080, 670, 1.1], [ears - 0.1, 1060, 665, 1.09], [ears + 0.6, 985, 640, 1.04], [LE(4) + 0.6, 975, 630, 1.07]]);
  const nm = neelMouth(NX, GY, GH, true),
    ne = at('nani_whisper', AX, GY, GH * 0.98, 552, 232),
    nmouth = naniMouth('nani_whisper', AX, GY, GH * 0.98);
  const p1 = arc3(nm, [mix(nm[0], ne[0], 0.4), 330], [ne[0], ne[1] - 6]),
    p2 = arc3([nmouth[0] - 30, nmouth[1]], [mix(nm[0], ne[0], 0.6), 360], [nm[0] + 60, nm[1] - 150]);
  const pulse = t > room - 0.1 ? Math.sin(cl((t - room + 0.1) / 1.4) * Math.PI) : 0;
  const bracket = (x0: number, x1: number, y: number, label: string, c: string, a: number) => {
    const p = pr(t, a, a + 0.6, eo);
    return p <= 0 ? null : (
      <g>
        <path d={`M${x0} ${y - 22}V${y}H${mix(x0, x1, p)}V${y - 22 * (p > 0.99 ? 1 : 0)}`} fill="none" stroke={INK} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
        <path d={`M${x0} ${y - 22}V${y}H${mix(x0, x1, p)}V${y - 22 * (p > 0.99 ? 1 : 0)}`} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
        <g transform={`translate(${(x0 + x1) / 2} ${y - 60}) scale(${popIn(t, a + 0.4)})`}>
          <rect x={-label.length * 17 - 24} y={-34} width={label.length * 34 + 48} height={64} rx={32} fill="#fffaf0" stroke={c} strokeWidth={5} />
          <Txt x={0} y={14} s={44} c={NAVY}>
            {label}
          </Txt>
        </g>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <HallSet t={t} v={v} pulse={pulse}>
        <Actor t={t} id="neel_listen" x={NX} y={GY} gh={GH * 0.97} flip mood={t > ans ? 'shock' : 'calm'} lx={0.6} />
        <Actor t={t} id="tara_think" x={TX} y={GY + 6} gh={GH} mood={t > noth - 0.3 ? 'worry' : 'calm'} lx={t > ans ? 0.8 : 0.2} a={t > noth ? sn(t, 2.5) * 1.5 : 0} />
        <TeaTable t={t} x={1500} y={GY} s={0.52} />
        <Actor t={t} id="nani_whisper" x={AX} y={GY} gh={GH * 0.98} mood="sly" lx={-0.5} />
        {t > test - 0.5 && <Whisp t={t} pts={p1} s={go(t, test - 0.5, 600)} r={18} o={1 - pr(t, test + 2.6, test + 3)} />}
        {t > ans - 0.2 && <Whisp t={t} pts={p2} s={go(t, ans - 0.2, 750)} r={18} c="#ffc0d4" mood="joy" o={1 - pr(t, ans + 2.2, ans + 2.6)} />}
        {bracket(NX, TX, 575, '3 steps', CORAL, tara - 0.1)}
        {bracket(NX, AX, 470, '30 m', ROYAL, nani - 0.1)}
        {t > noth && t < nani && (
          <Txt x={TX + 120} y={700} s={110} c={PLUM} o={pr(t, noth, noth + 0.3)}>
            ?
          </Txt>
        )}
      </HallSet>
      <Pop t={t} a={ears - 0.1} b={room - 0.15} x={960} y={110} s={84} c="#fff4d8" edge={PLUM}>
        NOT HER EARS
      </Pop>
      <Pop t={t} a={room - 0.05} x={960} y={120} s={110} c={GOLD} edge={PLUM} r={-2}>
        THE ROOM
      </Pop>
    </g>
  );
};

/* ======================================================================
   5  But what is wrong with the room? Tara finds the plan. The hall is not a circle. It is an ellipse. A circle has one centre. An ellipse has two special points inside, called the foci.
   ====================================================================== */
const PE = {x: 960, y: 570, a: 520, b: (520 * 8) / 17, c: (520 * 15) / 17}; // the hall's shape on the plan
const Scroll: React.FC<{x: number; y: number; s?: number; open?: number; a?: number}> = ({x, y, s = 1, open = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    {open > 0 && <rect x={-120} y={-4} width={240} height={150 * open} fill="#fdf3dc" />}
    <rect x={-130} y={-22} width={260} height={44} rx={22} fill="#fdf3dc" />
    <path d="M-120 -8H120" stroke="#e0cfa8" strokeWidth={4} />
    <ellipse cx={-130} rx={10} ry={22} fill="#f0e0b8" />
    <ellipse cx={130} rx={10} ry={22} fill="#f0e0b8" />
    <rect x={-14} y={-24} width={28} height={48} fill={ROYAL} />
    <path d="M0 24l-16 30M0 24l16 30" stroke={ROYAL} strokeWidth={8} strokeLinecap="round" />
  </g>
);
const S5: React.FC<T> = ({t}) => {
  const finds = wd(5, 'finds'),
    plan = wd(5, 'plan'),
    circ = wd(5, 'circle'),
    ell = wd(5, 'ellipse'),
    circ2 = wd(5, 'circle', 2),
    cen = wd(5, 'centre'),
    two = wd(5, 'two'),
    foci = wd(5, 'foci');
  const GY = 1040,
    GH = 660,
    TX = 960;
  const palm = at('tara_think', TX, GY, GH, 92, 318);
  const dive = plan + 0.9;
  const vD = fly(t, [[L(5) - 0.4, 960, 560, 1.12], [finds, 960, 540, 1.2], [dive - 0.3, palm[0] + 60, palm[1], 1.5], [dive + 0.4, palm[0] + 60, palm[1], 3]]);
  const fall = pr(t, finds - 0.5, finds + 0.05, ei);
  const p = pr(t, dive, dive + 0.6, ei);
  const vP = fly(t, [[dive, 960, 560, 1.4], [dive + 1, 960, 570, 1.15], [two, 960, 570, 1.1], [LE(5) + 0.6, 960, 570, 1.16]]);
  const sq = pr(t, ell - 0.15, ell + 0.8, eio); // circle to ellipse
  const ry = mix(PE.a * 0.62, PE.b, sq),
    rx = mix(PE.a * 0.62, PE.a, sq);
  const split = pr(t, two, two + 0.9, eio);
  const draw = pr(t, circ - 0.1, circ + 0.9, eio);
  const [ox, oy] = proj(vD, palm[0] + 60, palm[1]);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Place id="door" v={vD} d={1}>
            {[[287, 270], [997, 270], [960, 230]].map(([x, y], i) => (
              <Glow key={i} x={x} y={y} r={60 + 10 * sn(t, 1.3, i / 3)} c="#ffe2a0" o={0.7} />
            ))}
            <Shaft t={t} x={960} y={250} w={360} h={820} o={0.2} />
            <Actor t={t} id="tara_think" x={TX} y={GY} gh={GH} mood={t > finds + 0.2 ? 'happy2' : 'worry'} lx={-0.6} ly={-0.3} />
            <Scroll x={palm[0] - 10} y={mix(-200, palm[1] - 18, fall)} a={(1 - fall) * 160} s={0.7} />
            {t > finds && t < finds + 0.6 && <Poof t={t} a={finds} x={palm[0] + 60} y={palm[1] - 20} r={60} c="#fff3c8" />}
          </Place>
          <Motes t={t} n={26} c="#fff2c0" r={3.4} o={0.55} seed={8} />
        </g>
      )}
      <Iris id="i5" x={ox} y={oy} p={p}>
        <Place id="plan" v={vP} d={1}>
          <Glow x={260} y={140} r={500} c="#fff2c0" o={0.6} />
          {/* the ghost circle, kept so the two shapes can be compared */}
          {t > circ2 - 0.2 && <circle cx={PE.x} cy={PE.y} r={PE.a * 0.62} fill="none" stroke={ROSE} strokeWidth={5} strokeDasharray="14 12" opacity={0.7 * pr(t, circ2 - 0.2, circ2 + 0.3)} />}
          {draw > 0 && (
            <g>
              <path d={elPath({x: PE.x, y: PE.y, a: rx, b: ry}, draw)} fill="none" stroke={NAVY} strokeWidth={10} strokeLinecap="round" />
              <path d={elPath({x: PE.x, y: PE.y, a: rx, b: ry}, draw)} fill="none" stroke={ROYAL} strokeWidth={4} strokeLinecap="round" />
            </g>
          )}
          {t > circ + 0.4 &&
            (split <= 0 ? (
              <g>
                <circle cx={PE.x} cy={PE.y} r={(16 + (t > circ2 && t < two ? 6 * Math.abs(sn(t, 0.5)) : 0)) * popIn(t, circ + 0.4)} fill={CORAL} stroke={INK} strokeWidth={4} />
              </g>
            ) : (
              [-1, 1].map((d) => (
                <g key={d}>
                  <circle cx={PE.x + d * PE.c * split} cy={PE.y} r={18} fill={CORAL} stroke={INK} strokeWidth={4} />
                  {t > foci && <Glow x={PE.x + d * PE.c} y={PE.y} r={70 + 10 * sn(t, 0.6)} c="#ffb08a" o={0.7} />}
                </g>
              ))
            ))}
          <Point t={t} a={cen - 0.1} b={two} x={PE.x} y={PE.y - 14} dy={-150} s={48}>
            centre
          </Point>
          <Point t={t} a={foci - 0.05} x={PE.x - PE.c} y={PE.y - 16} dx={60} dy={-170} s={48}>
            focus
          </Point>
          <Point t={t} a={foci + 0.15} x={PE.x + PE.c} y={PE.y - 16} dx={-60} dy={-170} s={48}>
            focus
          </Point>
        </Place>
        <Cameo t={t} id="tara_think" x={1690} y={250 + sn(t, 2.4) * 6} r={90 * popIn(t, dive + 0.6)} mood={t > foci ? 'happy2' : t > ell ? 'shock' : 'worry'} lx={-0.7} ly={-0.4} />
        <Pop t={t} a={circ} b={ell - 0.2} x={960} y={130} s={80} c="#fff4d8" edge={ROSE}>
          NOT A CIRCLE...
        </Pop>
        <Pop t={t} a={ell} b={cen - 0.3} x={960} y={130} s={96} c={GOLD} edge={NAVY}>
          AN ELLIPSE
        </Pop>
        <Pop t={t} a={foci + 0.3} x={960} y={950} s={100} c={GOLD} edge={NAVY}>
          2 FOCI
        </Pop>
      </Iris>
    </g>
  );
};

/* ======================================================================
   6  You can draw one with two pins and a thread. ... The pencil wanders. But the two pieces of thread always add up to the same length.
   ====================================================================== */
const S6: React.FC<T> = ({t}) => {
  const pins = wd(6, 'pins'),
    thr = wd(6, 'thread'),
    tie = wd(6, 'Tie'),
    pull = wd(6, 'pull'),
    gogo = wd(6, 'go'),
    wan = wd(6, 'wanders'),
    two = wd(6, 'two', 2),
    same = wd(6, 'same');
  const A: P = [PE.x - PE.c, PE.y],
    B: P = [PE.x + PE.c, PE.y];
  // the pencil: hangs loose, is pulled up to the top, then goes round and round
  const lap = gogo + 0.2,
    dur = Math.max(1.2, wan + 0.9 - lap);
  // after one full lap the pencil keeps wandering, but along the lower half, out of the way of the title
  const u = t - lap - dur;
  const gg = t < lap ? -Math.PI / 2 : u < 0 ? -Math.PI / 2 + ((t - lap) / dur) * Math.PI * 2 : u < 1.12 ? (Math.PI * 3) / 2 + u * 1.4 : (Math.PI * 5) / 2 + Math.sin((u - 1.12) * 1.4) * 1.05;
  const taut = pr(t, pull - 0.1, pull + 0.6, eo);
  const top = elPt(-Math.PI / 2, PE as any);
  const P0: P = [mix(PE.x + 20, top[0], taut), mix(PE.y + 120, top[1], taut)];
  const Pp: P = t < lap ? P0 : elPt(gg, PE as any);
  const traced = t < lap ? 0 : cl((gg + Math.PI / 2) / (Math.PI * 2));
  const showThread = t > thr - 0.1;
  const v = knock(fly(t, [[L(6) - 0.4, 960, 570, 1.16], [pins, 960, 560, 1.25], [tie, 760, 580, 1.36], [pull, 920, 560, 1.18], [gogo, 960, 580, 1.1], [two - 0.3, 960, 640, 1.08], [LE(6) + 0.6, 960, 640, 1.12]]), t, pins + 0.25, 9);
  const d1 = Math.hypot(Pp[0] - A[0], Pp[1] - A[1]),
    d2 = Math.hypot(Pp[0] - B[0], Pp[1] - B[1]),
    tot = 2 * PE.a,
    bx = PE.x - tot / 2,
    by = 975;
  const slack = 1 - taut;
  const sag = (a: P, b: P) => `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + slack * 90} ${b[0]} ${b[1]}`;
  const bars = pr(t, two - 0.3, two + 0.3, eo);
  return (
    <g>
      <Paint />
      <Place id="plan" v={v} d={1}>
        <Glow x={260} y={140} r={500} c="#fff2c0" o={0.6} />
        <path d={elPath(PE)} fill="none" stroke={ROYAL} strokeWidth={4} strokeDasharray="12 12" opacity={0.45 * (1 - pr(t, gogo, gogo + 1))} />
        {[A, B].map(([x, y], i) => (
          <circle key={'g' + i} cx={x} cy={y} r={18} fill={CORAL} stroke={INK} strokeWidth={4} opacity={1 - pr(t, pins - 0.3, pins)} />
        ))}
        {traced > 0 && (
          <g>
            <path d={elPath(PE, traced, -Math.PI / 2)} fill="none" stroke={NAVY} strokeWidth={9} strokeLinecap="round" />
            <path d={elPath(PE, traced, -Math.PI / 2)} fill="none" stroke="#5a6a90" strokeWidth={4} strokeLinecap="round" />
          </g>
        )}
        {showThread && (
          <g fill="none" strokeLinecap="round" opacity={pr(t, thr - 0.1, thr + 0.3)}>
            <path d={sag(A, Pp)} stroke={INK} strokeWidth={10} />
            <path d={sag(A, Pp)} stroke={CORAL} strokeWidth={6} />
            <path d={sag(B, Pp)} stroke={INK} strokeWidth={10} />
            <path d={sag(B, Pp)} stroke={ROYAL} strokeWidth={6} />
          </g>
        )}
        {t > tie && [A, B].map(([x, y], i) => <circle key={i} cx={x + 10} cy={y + 12} r={12 * popIn(t, tie + i * 0.25)} fill="none" stroke={i ? ROYAL : CORAL} strokeWidth={6} />)}
        {[A, B].map(([x, y], i) => (t > pins - 0.3 + i * 0.18 ? <PinTop key={i} x={x} y={y} r={24} drop={1 - pr(t, pins - 0.3 + i * 0.18, pins + i * 0.18, ei)} /> : null))}
        {showThread && <Pencil t={t} x={Pp[0]} y={Pp[1]} s={0.66} a={22 + sn(t, 1.1) * 4} mood={t > same ? 'joy' : t > wan && t < wan + 1.5 ? 'dizzy' : 'calm'} />}
        {/* the two pieces, laid end to end: one grows as the other shrinks */}
        {bars > 0 && (
          <g opacity={bars} transform={`translate(0 ${(1 - bars) * 40})`}>
            <rect x={bx - 6} y={by - 26} width={tot + 12} height={52} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={4} />
            <rect x={bx} y={by - 18} width={d1} height={36} rx={8} fill={CORAL} stroke={INK} strokeWidth={3} />
            <rect x={bx + d1} y={by - 18} width={d2} height={36} rx={8} fill={ROYAL} stroke={INK} strokeWidth={3} />
            <path d={`M${bx} ${by - 44}V${by - 60}H${bx + tot}V${by - 44}`} fill="none" stroke={t > same ? '#d0480a' : INK} strokeWidth={6} strokeLinecap="round" />
          </g>
        )}
      </Place>
      <Cameo t={t} id="tara_think" x={1690} y={250 + sn(t, 2.4) * 6} r={90} mood={t > same ? 'happy2' : t > wan && t < wan + 1.5 ? 'shock' : 'calm'} lx={-0.6} />
      <Pop t={t} a={same - 0.05} x={960} y={140} s={92} c={GOLD} edge={NAVY}>
        SAME LENGTH
      </Pop>
    </g>
  );
};

/* ======================================================================
   7  Your book says it without pins. An ellipse is every point whose distances from the two foci add up to the same number. Here, thirty-four metres ... Its major axis.
   ====================================================================== */
const Floor: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="above" v={v} d={1}>
      {[[960, 8], [700, 300], [1220, 300], [700, 810], [1220, 810]].map(([x, y], i) => (
        <Glow key={i} x={x} y={y} r={300 + 20 * sn(t, 2.6, i / 5)} c="#fff4cc" o={0.32} />
      ))}
      {children}
    </Place>
    <Motes t={t} n={22} c="#fff6d0" r={3} o={0.5} seed={11} />
  </g>
);
const Book: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d={`M0 0L${-150 * open} -20V-210L0 -190Z`} fill="#fffaf0" />
    <path d="M0 0L150 -20V-210L0 -190Z" fill="#fffaf0" />
    <path d="M0 6L-160 -14V-204L-150 -210V-20L0 0L150 -20V-210L160 -204V-14Z" fill={ROYAL} />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M20 ${-160 + i * 28}L128 ${-172 + i * 28}M-20 ${-160 + i * 28}L-128 ${-172 + i * 28}`} stroke="#b8b0a0" strokeWidth={4} />
    ))}
    <ellipse cx={-75} cy={-100} rx={46} ry={24} fill="none" stroke={CORAL} strokeWidth={5} />
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const book = wd(7, 'book'),
    wo = wd(7, 'without'),
    ev = wd(7, 'every'),
    dist = wd(7, 'distances'),
    num = wd(7, 'number'),
    t34 = wd(7, 'thirtyfour'),
    maj = wd(7, 'major');
  const v = fly(t, [[L(7) - 0.4, 960, 560, 1.3], [ev - 0.3, 960, 555, 1.12], [ev + 0.8, 960, 555, 1.04], [maj, 960, 555, 1.03], [LE(7) + 0.6, 960, 555, 1.06]]);
  const grow = pr(t, L(7) - 0.2, ev, eio);
  const e = {x: EL.x, y: EL.y, a: mix(PE.a, EL.a, grow), b: mix(PE.b, EL.b, grow), c: mix(PE.c, EL.c, grow)};
  const f1: P = [e.x - e.c, e.y],
    f2: P = [e.x + e.c, e.y];
  const g = -Math.PI / 2 - Math.max(0, t - ev) * 0.62 - 0.4;
  const Pp = elPt(g, e as any);
  const d1 = Math.round(Math.hypot(Pp[0] - f1[0], Pp[1] - f1[1]) / M),
    d2 = 34 - d1;
  const showP = t > ev;
  const pins = 1 - pr(t, wo - 0.1, wo + 0.3, ei);
  const bk = popIn(t, book - 0.3) * (1 - pr(t, ev - 0.4, ev, ei));
  const card = pr(t, num - 0.4, num + 0.1, back);
  return (
    <g>
      <Paint />
      <Floor t={t} v={v}>
        <path d={elPath(e)} fill="none" stroke="#fff" strokeWidth={22} opacity={0.6} />
        <path d={elPath(e)} fill="none" stroke={NAVY} strokeWidth={8} />
        {showP && (
          <g strokeLinecap="round">
            <path d={`M${f1[0]} ${f1[1]}L${Pp[0]} ${Pp[1]}`} stroke={INK} strokeWidth={12} />
            <path d={`M${f1[0]} ${f1[1]}L${Pp[0]} ${Pp[1]}`} stroke={CORAL} strokeWidth={7} />
            <path d={`M${f2[0]} ${f2[1]}L${Pp[0]} ${Pp[1]}`} stroke={INK} strokeWidth={12} />
            <path d={`M${f2[0]} ${f2[1]}L${Pp[0]} ${Pp[1]}`} stroke={ROYAL} strokeWidth={7} />
            <circle cx={Pp[0]} cy={Pp[1]} r={20} fill={GOLD} stroke={INK} strokeWidth={5} />
            {t > num - 0.3 &&
              [[f1, d1, CORAL], [f2, d2, ROYAL]].map(([f, d, c]: any, i) => {
                if (d < 7) return null;
                const mx = (f[0] + Pp[0]) / 2,
                  my = (f[1] + Pp[1]) / 2 + (Pp[1] < e.y ? 50 : -50);
                return (
                  <g key={i} transform={`translate(${mx} ${my}) scale(${popIn(t, num - 0.3 + i * 0.1)})`}>
                    <rect x={-66} y={-36} width={132} height={70} rx={35} fill="#fffaf0" stroke={c} strokeWidth={6} />
                    <Txt x={0} y={17} s={48} c={NAVY}>
                      {`${d} m`}
                    </Txt>
                  </g>
                );
              })}
          </g>
        )}
        {[f1, f2].map(([x, y], i) => (
          <g key={i}>
            <Glow x={x} y={y} r={60} c="#ffb08a" o={0.8} />
            {pins > 0 ? <PinTop x={x} y={y} r={22} drop={-0} /> : <circle cx={x} cy={y} r={16} fill={CORAL} stroke={INK} strokeWidth={4} />}
            {pins < 1 && pins > 0 && <Poof t={t} a={wo - 0.1} x={x} y={y} r={60} />}
            <Txt x={x} y={y + 76} s={48} c={NAVY} o={pr(t, dist - 0.2, dist + 0.2)}>
              {i ? 'F2' : 'F1'}
            </Txt>
          </g>
        ))}
        {t > maj - 0.3 && (
          <g>
            <path d={`M${e.x - e.a} ${e.y}H${mix(e.x - e.a, e.x + e.a, pr(t, maj - 0.3, maj + 0.6, eio))}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
            <path d={`M${e.x - e.a} ${e.y}H${mix(e.x - e.a, e.x + e.a, pr(t, maj - 0.3, maj + 0.6, eio))}`} stroke={GOLD} strokeWidth={14} strokeLinecap="round" />
            <g transform={`translate(${e.x} ${e.y + 130}) scale(${popIn(t, maj + 0.3)})`}>
              <rect x={-290} y={-46} width={580} height={90} rx={45} fill={GOLD} stroke={INK} strokeWidth={5} />
              <Txt x={0} y={20} s={54} c={NAVY}>
                major axis = 34 m
              </Txt>
            </g>
          </g>
        )}
      </Floor>
      {bk > 0 && <Book x={960} y={700 + pr(t, ev - 0.4, ev, ei) * 80} s={bk * 1.45} />}
      {showP && (() => {
        const [X, Y] = proj(v, Pp[0], Pp[1]);
        return <Cameo t={t} id="tara_think" x={X} y={Y + (Y < 540 ? 86 : -86)} r={56} mood="happy2" lx={X < 960 ? 0.6 : -0.6} />;
      })()}
      {card > 0 && t < maj + 0.2 && (
        <g transform={`translate(960 150) scale(${card})`}>
          <rect x={-330} y={-62} width={660} height={124} rx={62} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          <text x={0} y={26} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={74}>
            <tspan fill={CORAL}>{d1}</tspan>
            <tspan fill={NAVY}> + </tspan>
            <tspan fill={ROYAL}>{d2}</tspan>
            <tspan fill={NAVY}> = </tspan>
            <tspan fill={t > t34 ? '#d0480a' : NAVY}>34</tspan>
          </text>
        </g>
      )}
    </g>
  );
};

/* ======================================================================
   8  So Tara measures the floor. One focus is under the dessert table. The other is under Nani's chair. Neel puts down his laddoo. Nani has been sitting on a pin all evening.
   ====================================================================== */
const S8: React.FC<T> = ({t}) => {
  const meas = wd(8, 'measures'),
    tab = wd(8, 'table'),
    oth = wd(8, 'other'),
    chair = wd(8, 'chair'),
    neel = wd(8, 'Neel'),
    lad = wd(8, 'laddoo'),
    nani = wd(8, 'Nani'),
    pin = wd(8, 'pin');
  const shot = t < oth - 0.2 ? 0 : t < neel - 0.2 ? 1 : t < nani - 0.2 ? 2 : 3;
  if (shot === 0) {
    const slide = pr(t, meas - 0.3, tab - 0.2, eio),
      TX = mix(880, 1240, slide),
      GY = 1045,
      GH = 660;
    const hand = at('tara_kneel', TX, GY, GH, 790, 735);
    const v = fly(t, [[L(8) - 0.4, 980, 760, 1.32], [meas, 1000, 800, 1.36], [tab - 0.3, 900, 820, 1.3], [tab + 0.4, 700, 860, 1.4], [oth, 720, 860, 1.42]]);
    return (
      <g>
        <Paint />
        <TableSet t={t} v={v}>
          <Glow x={600} y={1040} r={180 * pr(t, tab - 0.2, tab + 0.3)} c="#ffd23a" o={0.8 + 0.2 * sn(t, 0.6)} />
          <Xmark t={t} x={640} y={1052} r={46} k={0.32} on={pr(t, tab - 0.1, tab + 0.3, back)} />
          {(() => {
            // the hook is pinned to the floor at the mark, the case is in Tara's hand
            const hx = 640,
              hy = 1046,
              ang = (Math.atan2(hand[1] + 10 - hy, hand[0] - hx) * 180) / Math.PI,
              len = Math.hypot(hand[0] - hx, hand[1] + 10 - hy);
            return (
              <g transform={`translate(${hx} ${hy}) rotate(${ang})`}>
                <Tape x0={len} x1={0} y={0} s={0.9} />
              </g>
            );
          })()}
          <Actor t={t} id="tara_kneel" x={TX} y={GY} gh={GH} mood={t > tab ? 'happy2' : 'calm'} lx={-0.2} ly={0.6} sh={1} />
          {[...Array(6)].map((_, i) => (
            <circle key={i} cx={TX - 170 - ((t * 120 + i * 40) % 240)} cy={GY - 8} r={5 * slide * (1 - ((t * 0.5 + i / 6) % 1))} fill="#fff6e0" opacity={slide < 1 ? 0.7 : 0} />
          ))}
        </TableSet>
        <Pop t={t} a={tab} x={1100} y={300} s={78} c={GOLD} edge={NAVY}>
          FOCUS 1
        </Pop>
      </g>
    );
  }
  if (shot === 1 || shot === 3) {
    const v =
      shot === 1
        ? fly(t, [[oth - 0.2, 700, 680, 1.34], [chair - 0.2, 900, 680, 1.3], [chair + 0.5, 960, 670, 1.2], [neel, 960, 670, 1.22]])
        : fly(t, [[nani - 0.2, 960, 620, 1.3], [pin - 0.2, 1010, 668, 1.34], [LE(8) + 0.6, 1000, 664, 1.32]]);
    const xUnder = at('nani_sit', 960, 1030, NANI_GH, 470, 1330);
    const cush = at('nani_sit', 960, 1030, NANI_GH, 560, 1020);
    const peek = pr(t, pin - 0.35, pin + 0.1, back);
    return (
      <g>
        <Paint />
        <ChairSet t={t} v={v}>
          <TeaTable t={t} x={560} y={1030} s={1.5} />
          {shot === 1 && <Tape x0={-200} x1={xUnder[0] - 30} y={1044} s={1} />}
          <Glow x={xUnder[0]} y={xUnder[1]} r={230} c="#ffd23a" o={(shot === 3 ? 1 : pr(t, chair - 0.1, chair + 0.4)) * (0.8 + 0.2 * sn(t, 0.6))} />
          <Xmark t={t} x={xUnder[0]} y={xUnder[1] + 18} r={72} k={0.3} on={shot === 3 ? 1 : pr(t, chair - 0.1, chair + 0.3, back)} />
          <Actor t={t} id="nani_sit" x={960} y={1030} gh={NANI_GH} mood={shot === 3 ? 'sly' : 'calm'} shut={shot === 3 ? (t > pin + 0.3 ? 0 : 0.3) : 0.6} lx={shot === 3 ? 0.5 : -0.3} ly={shot === 3 ? 0.5 : 0} />
          {shot === 3 && (
            <g>
              <clipPath id="cushion">
                <rect x={cush[0] - 40} y={cush[1] - 160} width={260} height={300} />
              </clipPath>
              <g clipPath="url(#cushion)">
                <PinSide x={cush[0] + 60} y={cush[1] + 190 - peek * 150} s={1.5} a={18} />
              </g>
              <Sparks t={t} n={8} x={cush[0] + 40} y={cush[1] - 20} w={80} h={60} c="#fff6c0" />
            </g>
          )}
        </ChairSet>
        {shot === 1 && (
          <Pop t={t} a={chair} x={1420} y={300} s={78} c={GOLD} edge={NAVY}>
            FOCUS 2
          </Pop>
        )}
        {shot === 3 && (
          <Pop t={t} a={pin + 0.1} x={1420} y={220} s={92} c={GOLD} edge={PLUM} r={-4}>
            ON THE PIN
          </Pop>
        )}
      </g>
    );
  }
  // Neel and his laddoo
  const NX = 1150,
    GY = 1040,
    GH = 640;
  const palm = neelPalm(NX, GY, GH);
  const fall = t - lad - 0.1;
  const lx = palm[0] + 4 + (fall > 0 ? -fall * 260 : 0),
    ly = fall > 0 ? Math.min(GY - 22, palm[1] - 22 + fall * fall * 2400) : palm[1] - 22;
  const bounceY = fall > 0 && ly >= GY - 22 ? Math.abs(Math.sin((fall - 0.32) * 10)) * 40 * Math.max(0, 1 - (fall - 0.32) * 1.5) : 0;
  const v = fly(t, [[neel - 0.2, 1060, 700, 1.5], [lad, 1020, 740, 1.45], [nani, 980, 760, 1.4]]);
  return (
    <g>
      <Paint />
      <TableSet t={t} v={v}>
        <Actor t={t} id="neel_listen" x={NX} y={GY} gh={GH * 0.97} mood={t > neel + 0.3 ? 'shock' : 'calm'} lx={-0.8} />
        <Laddoo x={lx} y={ly - bounceY} r={26} />
      </TableSet>
    </g>
  );
};

/* ======================================================================
   9  But why should a pin hear anything? A whisper spreads out and hits the curved wall all the way round. And an ellipse has a habit. Sound leaving one focus bounces off the wall, straight to the other.
   ====================================================================== */
const RAYS = [0.35, 0.8, 1.25, 1.7, 2.15, 2.6, -0.35, -0.8, -1.25, -1.7, -2.15, -2.6];
/** sound from the left focus: each ray reaches the wall and turns to the right focus. s = distance travelled */
const FocusRays: React.FC<{t: number; s: number; n?: number; w?: number; c?: string; tags?: boolean; dots?: number}> = ({t, s, n = RAYS.length, w = 6, c = MINT, tags, dots = 0}) => (
  <g strokeLinecap="round" fill="none">
    {RAYS.slice(0, n).map((g, i) => {
      const P = fromF1(g),
        pts: P[] = [F1, P, F2],
        L = plen(pts),
        u = Math.min(s, L),
        [hx, hy] = along(pts, u);
      const d = u <= Math.hypot(P[0] - F1[0], P[1] - F1[1]) ? `M${F1[0]} ${F1[1]}L${hx} ${hy}` : `M${F1[0]} ${F1[1]}L${P[0]} ${P[1]}L${hx} ${hy}`;
      return (
        <g key={i}>
          <path d={d} stroke="#fff" strokeWidth={w * 2.4} opacity={0.5} />
          <path d={d} stroke={c} strokeWidth={w} />
          {u < L && <circle cx={hx} cy={hy} r={w * 1.6} fill="#fff" stroke={c} strokeWidth={3} />}
          {dots > 0 && [0, 1, 2].map((k) => {
            const [qx, qy] = along(pts, ((t * dots + k / 3) % 1) * L);
            return <circle key={k} cx={qx} cy={qy} r={w * 1.3} fill="#fff" stroke={c} strokeWidth={3} />;
          })}
          {tags && i % 3 === 0 && (
            <g transform={`translate(${P[0]} ${P[1] + (P[1] < EL.y ? -44 : 44)}) scale(${popIn(t, 0)})`}>
              <rect x={-74} y={-30} width={148} height={60} rx={30} fill="#fffaf0" stroke={ROYAL} strokeWidth={5} />
              <Txt x={0} y={15} s={42} c={NAVY}>
                34 m
              </Txt>
            </g>
          )}
        </g>
      );
    })}
  </g>
);
const Ring: React.FC<{c: P; r: number; o: number; id: string; col?: string}> = ({c, r, o, id, col = MINT}) =>
  o <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <path d={elPath(EL)} />
      </clipPath>
      <g clipPath={`url(#${id})`} opacity={o}>
        <circle cx={c[0]} cy={c[1]} r={r} fill="none" stroke="#fff" strokeWidth={26} opacity={0.5} />
        <circle cx={c[0]} cy={c[1]} r={r} fill="none" stroke={col} strokeWidth={10} />
        <circle cx={c[0]} cy={c[1]} r={r * 0.82} fill="none" stroke={col} strokeWidth={4} opacity={0.5} />
      </g>
    </g>
  );
const HallMarks: React.FC<{t: number; o?: number; nani?: Partial<{mood: any}>; tara?: boolean; neel?: boolean}> = ({t, o = 1, nani, tara = true, neel}) => (
  <g opacity={o}>
    {tara && <Cameo t={t} id="tara_whisper" x={F1[0] + 6} y={F1[1] - 120} r={62} mood="sly" lx={0.6} />}
    {neel && <Cameo t={t} id="neel_listen" x={F1[0]} y={F1[1] - 120} r={62} mood="calm" flip lx={0.6} />}
    {nani && <Cameo t={t} id="nani_sit" x={F2[0] - 6} y={F2[1] - 120} r={62} mood={nani.mood || 'calm'} lx={-0.5} />}
    {[F1, F2].map(([x, y], i) => (
      <g key={i}>
        <Glow x={x} y={y} r={46} c="#ffb08a" o={0.8} />
        <circle cx={x} cy={y} r={14} fill={CORAL} stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);
const S9: React.FC<T> = ({t}) => {
  const why = wd(9, 'why'),
    wh = wd(9, 'whisper'),
    spr = wd(9, 'spreads'),
    round = wd(9, 'round'),
    habit = wd(9, 'habit'),
    leav = wd(9, 'leaving'),
    oth = wd(9, 'other');
  const dive = wh - 0.3;
  if (t < dive) {
    const cush = at('nani_sit', 960, 1030, NANI_GH, 560, 1020);
    const v = fly(t, [[L(9) - 0.4, 900, 660, 1.24], [dive, 980, 680, 1.3]]);
    return (
      <g>
        <Paint />
        <ChairSet t={t} v={v}>
          <Actor t={t} id="nani_sit" x={960} y={1030} gh={NANI_GH} mood="sly" lx={-0.3} ly={0.6} />
          <Actor t={t} id="tara_kneel" x={520} y={1050} gh={700} mood={t > why ? 'worry' : 'calm'} lx={0.6} ly={0.4} />
          <clipPath id="cushion9">
            <rect x={cush[0] - 40} y={cush[1] - 160} width={260} height={300} />
          </clipPath>
          <g clipPath="url(#cushion9)">
            <PinSide x={cush[0] + 60} y={cush[1] + 40} s={1.5} a={18} />
          </g>
          <Txt x={cush[0] + 150} y={cush[1] - 60} s={110} c={PLUM} o={pr(t, why, why + 0.3)}>
            ?
          </Txt>
        </ChairSet>
      </g>
    );
  }
  const v = fly(t, [[dive, 400, 555, 1.5], [spr, 640, 555, 1.25], [round, 960, 555, 1.03], [habit, 960, 555, 1.02], [oth, 1200, 555, 1.12], [LE(9) + 0.6, 1300, 560, 1.22]]);
  const ring = Math.max(0, (t - spr) * 640);
  const wall = t > round - 0.3 ? Math.sin(cl((t - round + 0.3) / 1.2) * Math.PI) : 0;
  const s = Math.max(0, (t - Math.min(leav, habit + 0.7)) * 620);
  const arrive = cl((s - 2 * EL.a) / 200);
  return (
    <g>
      <Paint />
      <Floor t={t} v={v}>
        <path d={elPath(EL)} fill="none" stroke={GOLD} strokeWidth={10 + wall * 26} opacity={0.5 + wall * 0.5} />
        <path d={elPath(EL)} fill="none" stroke={NAVY} strokeWidth={6} />
        <Ring c={F1} r={ring} o={t > spr ? 1 - pr(t, habit - 0.3, habit + 0.2) : 0} id="r9" />
        {t > round - 0.2 && t < habit + 0.8 && (
          <path d={elPath(EL)} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeDasharray="160 300" strokeDashoffset={-(t - round) * 900} opacity={0.85 * (1 - pr(t, habit + 0.3, habit + 0.8))} />
        )}
        {t > Math.min(leav, habit + 0.7) && <FocusRays t={t} s={s} />}
        <HallMarks t={t} nani={{mood: arrive > 0 ? 'laugh' : 'calm'}} />
        {arrive > 0 && <Glow x={F2[0]} y={F2[1]} r={120 + 60 * arrive + 10 * sn(t, 0.3)} c="#fff6b0" />}
        {t > wh && t < Math.min(leav, habit + 0.7) && <Whisp t={t} pts={arc3([F1[0] + 40, F1[1] - 120], [F1[0] + 60, F1[1] - 40], [F1[0] + 30, F1[1] - 30 - Math.abs(sn(t, 0.6)) * 30])} s={go(t, wh, 300)} r={22} />}
      </Floor>
      <Pop t={t} a={habit - 0.05} b={oth + 1.2} x={960} y={130} s={80} c="#fff4d8" edge={PLUM}>
        THE ELLIPSE HABIT
      </Pop>
      <Pop t={t} a={oth + 0.3} x={1250} y={950} s={74} c={GOLD} edge={NAVY}>
        FOCUS TO FOCUS
      </Pop>
    </g>
  );
};

/* ======================================================================
   10  And because of the thread, every bounced path is thirty-four metres long. So they all arrive together, in step, about a tenth of a second later. The whole wall is whispering into one ear.
   ====================================================================== */
const S10: React.FC<T> = ({t}) => {
  const thr = wd(10, 'thread'),
    t34 = wd(10, 'thirtyfour'),
    tog = wd(10, 'together'),
    tenth = wd(10, 'tenth'),
    whole = wd(10, 'whole'),
    ear = wd(10, 'ear');
  const cut = whole - 0.2;
  if (t > cut) {
    const v = fly(t, [[cut, 1020, 480, 1.25], [ear, 1010, 430, 1.5], [LE(10) + 0.6, 1010, 420, 1.56]]);
    const E = naniEar(960, 1030, NANI_GH);
    const glow = pr(t, cut, cut + 0.8);
    return (
      <g>
        <Paint />
        <ChairSet t={t} v={v} glow={glow}>
          <TeaTable t={t} x={560} y={1030} s={1.5} />
          <Actor t={t} id="nani_sit" x={960} y={1030} gh={NANI_GH} mood="happy2" shut={0.45} lx={-0.4} />
          {/* the wall's echoes come in from the right and above, and stop short of her ear: never across her face */}
          {[...Array(9)].map((_, i) => {
            const g = -Math.PI * 0.5 + (i / 8) * Math.PI * 0.82,
              st: P = [E[0] + Math.cos(g) * 1100, E[1] + Math.sin(g) * 650],
              q = ((t - cut) * 0.9 + i * 0.11) % 1,
              k = eo(q) * 0.86;
            return <path key={i} d={`M${mix(st[0], E[0], k * 0.72)} ${mix(st[1], E[1], k * 0.72)}L${mix(st[0], E[0], k)} ${mix(st[1], E[1], k)}`} stroke={i % 2 ? MINT : GOLD} strokeWidth={10} strokeLinecap="round" opacity={0.9 * Math.sin(q * Math.PI)} />;
          })}
          <Glow x={E[0]} y={E[1]} r={(90 + 30 * sn(t, 0.25)) * pr(t, ear - 0.3, ear + 0.2, back)} c="#fff8c0" />
          {t > ear && <Sparks t={t} n={12} x={E[0] - 70} y={E[1] - 70} w={140} h={140} c="#fffbe0" />}
        </ChairSet>
        <Pop t={t} a={whole} x={960} y={150} s={84} c={GOLD} edge={PLUM}>
          THE WHOLE WALL
        </Pop>
      </g>
    );
  }
  const v = fly(t, [[L(10) - 0.4, 1100, 560, 1.1], [t34, 960, 555, 1.03], [tog, 1060, 555, 1.08], [cut, 1300, 555, 1.2]]);
  // everyone sets off together and arrives together: 34 m every time
  const cyc = 1.5,
    s = ((((t - thr) % cyc) + cyc) % cyc) / cyc * 2 * EL.a * 1.08;
  const atF2 = cl(1 - Math.abs(s - 2 * EL.a) / 80);
  const ck = pr(t, tenth - 0.3, tenth + 0.3, back);
  return (
    <g>
      <Paint />
      <Floor t={t} v={v}>
        <path d={elPath(EL)} fill="none" stroke={GOLD} strokeWidth={14} opacity={0.6} />
        <path d={elPath(EL)} fill="none" stroke={NAVY} strokeWidth={6} />
        <FocusRays t={t} s={1e5} w={4} c={t > thr ? CORAL : MINT} />
        {t > thr && (
          <g>
            {RAYS.map((g, i) => {
              const pts: P[] = [F1, fromF1(g), F2],
                [x, y] = along(pts, Math.min(s, plen(pts)));
              return s < plen(pts) ? <circle key={i} cx={x} cy={y} r={15} fill="#fff" stroke={ROYAL} strokeWidth={5} /> : null;
            })}
          </g>
        )}
        {t > t34 - 0.2 &&
          RAYS.filter((g) => g < 0 && fromF1(g)[0] > 400 && fromF1(g)[0] < 1600).slice(0, 4).map((g, i) => {
            const P = fromF1(g);
            return (
              <g key={i} transform={`translate(${P[0]} ${P[1] + (P[1] < EL.y ? 56 : -56)}) scale(${popIn(t, t34 - 0.2 + i * 0.12)})`}>
                <rect x={-80} y={-32} width={160} height={64} rx={32} fill="#fffaf0" stroke={ROYAL} strokeWidth={5} />
                <Txt x={0} y={16} s={44} c={NAVY}>
                  34 m
                </Txt>
              </g>
            );
          })}
        <HallMarks t={t} nani={{mood: atF2 > 0.2 ? 'laugh' : 'happy2'}} />
        <Glow x={F2[0]} y={F2[1]} r={80 + 160 * atF2} c="#fff6b0" o={0.4 + 0.6 * atF2} />
      </Floor>
      {ck > 0 && (
        <g transform={`translate(700 400) scale(${ck})`}>
          <Clock x={0} y={0} r={80} f={cl((t - tenth) / 1.2) * 0.1 * 10 > 1 ? 1 : cl((t - tenth) / 1.2)} label="0.1 s" />
        </g>
      )}
      <rect x={250} y={962} width={1420} height={56} rx={28} fill="#fffaf0" opacity={0.9} />
      <Txt x={960} y={1001} s={32} c={NAVY}>
        simplified: real halls also need the right ceiling, and a crowd scatters sound
      </Txt>
    </g>
  );
};

/* ======================================================================
   11  Anywhere else, the bounces scatter and drown in the music. Even at the centre. Tara was three steps from Neel, in exactly the wrong place.
   ====================================================================== */
const S11: React.FC<T> = ({t}) => {
  const any = wd(11, 'Anywhere'),
    drown = wd(11, 'drown'),
    even = wd(11, 'Even'),
    cen = wd(11, 'centre'),
    tara = wd(11, 'Tara'),
    wrong = wd(11, 'wrong');
  const sw = even - 0.1; // the second whisper, from the very centre of the hall
  const atC = t >= sw;
  const src: P = !atC ? [700, 720] : [EL.x, EL.y];
  const a0 = !atC ? any - 0.2 : sw;
  const close = t > tara + 0.15;
  const v = fly(t, [[L(11) - 0.4, 1000, 600, 1.08], [cen, 960, 555, 1.03], [tara, 960, 555, 1.03], [tara + 0.8, 420, 560, 1.62], [LE(11) + 0.6, 440, 560, 1.66]]);
  const sp = Math.max(0, (t - a0) * 900);
  const taraAt: P = [F1[0] + 2 * M * 1.2, F1[1] + 60]; // three steps, about 2.4 m
  return (
    <g>
      <Paint />
      <Floor t={t} v={v}>
        <path d={elPath(EL)} fill="none" stroke={NAVY} strokeWidth={6} />
        {!close &&
          [0.3, 0.9, 1.5, 2.1, 2.7, 3.3, 3.9, 4.5, 5.1, 5.7].map((g, i) => {
            const pts = bounce(src, g, 3),
              L = plen(pts),
              u = Math.min(sp, L);
            const sub: P[] = [];
            let acc = 0;
            for (let k = 0; k < pts.length; k++) {
              if (k && acc + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]) > u) break;
              if (k) acc += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
              sub.push(pts[k]);
            }
            const [hx, hy] = along(pts, u);
            sub.push([hx, hy]);
            const ph = !atC ? drown : cen + 0.5,
              fade = !atC ? 1 - pr(t, drown - 0.2, drown + 0.8) : 1 - pr(t, tara - 0.25, tara + 0.15);
            return (
              <g key={i}>
                <path d={'M' + sub.map((q) => q.join(' ')).join('L')} fill="none" stroke={[CORAL, ROSE, PLUM, MARI][i % 4]} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.85 * fade} />
                {t > ph - 0.2 && <Note x={hx} y={hy - 20 * pr(t, ph, ph + 1)} s={1.2 * pr(t, ph - 0.2, ph + 0.3, back) * (!atC ? 1 - pr(t, drown + 0.5, sw) : fade)} c={[CORAL, ROSE, PLUM, ROYAL][i % 4]} a={sn(t, 1, i / 10) * 15} />}
              </g>
            );
          })}
        {!close && (
          <g>
            <Glow x={src[0]} y={src[1]} r={60} c="#ffd0e0" />
            <circle cx={src[0]} cy={src[1]} r={16} fill={ROSE} stroke={INK} strokeWidth={4} />
            {atC && (
              <Txt x={src[0]} y={src[1] + 70} s={46} c={NAVY}>
                centre
              </Txt>
            )}
          </g>
        )}
        {close && <FocusRays t={t} s={Math.max(0, (t - tara) * 800)} n={12} c={MINT} />}
        <HallMarks t={t} nani={{mood: 'happy2'}} tara={false} neel />
        {close && (
          <g>
            <Cameo t={t} id="tara_think" x={taraAt[0]} y={taraAt[1] + 70} r={56} mood={t > wrong ? 'shock' : 'worry'} lx={-0.4} />
            {t > wrong && (
              <g transform={`translate(${taraAt[0] + 60} ${taraAt[1] + 20}) scale(${popIn(t, wrong)})`}>
                <circle r={30} fill="#e5484d" stroke="#fff" strokeWidth={5} />
                <path d="M-12 -12L12 12M12 -12L-12 12" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
              </g>
            )}
          </g>
        )}
      </Floor>
      <Pop t={t} a={any + 0.3} b={cen - 0.3} x={960} y={130} s={84} c="#fff4d8" edge={PLUM}>
        SCATTERED
      </Pop>
      <Pop t={t} a={wrong} x={760} y={980} s={84} c="#fff4d8" edge="#c0303a" r={-3}>
        WRONG PLACE
      </Pop>
    </g>
  );
};

/* ======================================================================
   12  How stretched is this ellipse? ... fifteen metres, by half the major axis, seventeen. ... eccentricity, about zero point nine. Zero is a perfect circle. This hall is nearer a rugby ball.
   ====================================================================== */
const S12: React.FC<T> = ({t}) => {
  const how = wd(12, 'stretched'),
    div = wd(12, 'Divide'),
    dist = wd(12, 'distance'),
    fif = wd(12, 'fifteen'),
    half = wd(12, 'half'),
    sev = wd(12, 'seventeen'),
    ecc = wd(12, 'eccentricity'),
    zero = wd(12, 'Zero'),
    hall = wd(12, 'hall'),
    rug = wd(12, 'rugby');
  const E0 = 15 / 17;
  // the slider: from the hall, down to a circle, and back
  const e = t < zero - 0.3 ? E0 : t < hall - 0.3 ? mix(E0, 0, pr(t, zero - 0.3, zero + 1.1, eio)) : mix(0, E0, pr(t, hall - 0.3, hall + 0.9, eio));
  const A = 400,
    cx = 960,
    cy = 540,
    B = A * Math.sqrt(1 - e * e),
    C = A * e;
  const pull = t > how - 0.2 && t < div ? Math.abs(Math.sin((t - how + 0.2) * 3.2)) * (1 - pr(t, div - 0.4, div)) : 0;
  const stretch = 1 + 0.1 * pull;
  const v = fly(t, [[L(12) - 0.4, 960, 600, 1.2], [div, 1040, 590, 1.2], [fif, 1060, 590, 1.24], [sev + 0.3, 1060, 590, 1.24], [ecc, 960, 560, 1.06], [zero, 960, 600, 1.08], [LE(12) + 0.6, 960, 600, 1.12]]);
  const cbar = pr(t, dist, fif - 0.1, eio),
    abar = pr(t, sev - 0.4, sev + 0.4, eio);
  const showBars = t < zero - 0.3;
  const frac = pr(t, ecc - 0.3, ecc + 0.2, back);
  const rb = pr(t, rug - 0.4, rug + 0.3, eo);
  return (
    <g>
      <Paint />
      <Place id="plan" v={v} d={1}>
        <Glow x={260} y={140} r={500} c="#fff2c0" o={0.6} />
        <g transform={`translate(${cx} ${cy}) scale(${stretch} ${1 / stretch}) translate(${-cx} ${-cy})`}>
          {rb > 0 && <Rugby x={cx} y={cy} rx={A} ry={B * 0.78} o={rb * 0.85} />}
          <path d={elPath({x: cx, y: cy, a: A, b: B})} fill="none" stroke={NAVY} strokeWidth={10} />
          <path d={elPath({x: cx, y: cy, a: A, b: B})} fill="none" stroke={ROYAL} strokeWidth={4} />
          {[-1, 1].map((d) => (
            <circle key={d} cx={cx + d * C} cy={cy} r={16} fill={CORAL} stroke={INK} strokeWidth={4} />
          ))}
          <circle cx={cx} cy={cy} r={9} fill={NAVY} />
        </g>
        {pull > 0 &&
          [-1, 1].map((d) => (
            <g key={d} transform={`translate(${cx + d * (A * stretch + 40 + pull * 30)} ${cy}) scale(${d} 1)`}>
              <path d="M0 -34L60 0L0 34Z" fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <rect x={-50} y={-14} width={56} height={28} rx={8} fill={GOLD} stroke={INK} strokeWidth={6} />
            </g>
          ))}
        {showBars && cbar > 0 && (
          <g>
            <path d={`M${cx} ${cy - 36}H${cx + C * cbar}`} stroke={INK} strokeWidth={20} strokeLinecap="round" />
            <path d={`M${cx} ${cy - 36}H${cx + C * cbar}`} stroke={CORAL} strokeWidth={12} strokeLinecap="round" />
            <Txt x={cx + C / 2} y={cy - 70} s={52} c={CORAL} o={pr(t, fif - 0.2, fif + 0.2)}>
              c = 15
            </Txt>
          </g>
        )}
        {showBars && abar > 0 && (
          <g>
            <path d={`M${cx} ${cy + 40}H${cx + A * abar}`} stroke={INK} strokeWidth={20} strokeLinecap="round" />
            <path d={`M${cx} ${cy + 40}H${cx + A * abar}`} stroke={ROYAL} strokeWidth={12} strokeLinecap="round" />
            <Txt x={cx + A / 2} y={cy + 106} s={52} c={ROYAL} o={abar}>
              a = 17
            </Txt>
          </g>
        )}
        {t > half - 0.3 && t < sev && (
          <Txt x={cx + A / 2} y={cy + 240} s={40} c={NAVY} o={pr(t, half - 0.3, half)}>
            half the major axis
          </Txt>
        )}
        {t > zero + 0.9 && t < hall - 0.2 && (
          <g transform={`translate(${cx} ${cy + 150}) scale(${popIn(t, zero + 0.9) * (1 - pr(t, hall - 0.5, hall - 0.2))})`}>
            <rect x={-250} y={-50} width={500} height={92} rx={46} fill="#fffaf0" stroke={ROSE} strokeWidth={6} />
            <Txt x={0} y={14} s={54} c={NAVY}>
              e = 0: a circle
            </Txt>
          </g>
        )}
        <Cameo t={t} id="nani_sit" x={1500} y={860} r={78} mood={t > rug ? 'laugh' : 'sly'} lx={-0.6} />
        <Cameo t={t} id="tara_think" x={420} y={860} r={78} mood={t > zero && t < hall ? 'shock' : 'happy2'} lx={0.6} />
        {/* the slider */}
        {t > zero - 0.5 && (
          <g opacity={pr(t, zero - 0.5, zero)}>
            <rect x={640} y={975} width={640} height={20} rx={10} fill="#f3e2c0" stroke={INK} strokeWidth={4} />
            <circle cx={640 + 640 * e} cy={985} r={28} fill={GOLD} stroke={INK} strokeWidth={5} />
            <Txt x={584} y={1000} s={42} c={NAVY}>
              0
            </Txt>
            <Txt x={1320} y={1000} s={42} c={NAVY}>
              1
            </Txt>
            <Txt x={1470} y={1000} s={44} c={NAVY}>
              {`e = ${e.toFixed(2)}`}
            </Txt>
          </g>
        )}
      </Place>
      {frac > 0 && t < zero + 0.2 && (
        <g transform={`translate(960 150) scale(${frac * (1 - pr(t, zero - 0.1, zero + 0.2))})`}>
          <rect x={-470} y={-70} width={940} height={140} rx={70} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          <text x={0} y={26} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66}>
            <tspan fill={NAVY}>e = </tspan>
            <tspan fill={CORAL}>15</tspan>
            <tspan fill={NAVY}> / </tspan>
            <tspan fill={ROYAL}>17</tspan>
            <tspan fill={NAVY}> = 0.88</tspan>
          </text>
        </g>
      )}
      <Pop t={t} a={how - 0.1} b={fif - 0.2} x={960} y={110} s={80} c="#fff4d8" edge={PLUM}>
        HOW STRETCHED?
      </Pop>
      <Pop t={t} a={rug + 0.1} x={960} y={110} s={84} c={GOLD} edge={NAVY}>
        A RUGBY BALL
      </Pop>
    </g>
  );
};

/* ======================================================================
   13  The Earth runs on the same thread. The Sun sits at one focus of its orbit. Its eccentricity is about zero point zero one seven. Nearly a circle. And nobody sits on the other pin.
   ====================================================================== */
const S13: React.FC<T> = ({t}) => {
  const earth = wd(13, 'Earth'),
    sun = wd(13, 'Sun'),
    ecc = wd(13, 'eccentricity'),
    near = wd(13, 'Nearly'),
    nob = wd(13, 'nobody'),
    oth = wd(13, 'other');
  const OA = 360,
    OE = 0.017,
    OC = OA * OE,
    OB = OA * Math.sqrt(1 - OE * OE),
    ox = 820,
    oy = 520;
  const sx = ox - OC; // the Sun at the left focus
  const v = fly(t, [[L(13) - 0.4, 1300, 560, 1.16], [earth + 0.4, 1200, 562, 1.1], [sun, 880, 545, 1.06], [nob, 880, 540, 1.06], [LE(13) + 0.6, 900, 540, 1.09]]);
  const orb0 = pr(t, earth - 0.2, sun, eio);
  const g = Math.PI + (t < sun ? orb0 * Math.PI * 2 : Math.PI * 2 + (t - sun) * 0.7);
  const [exx, eyy] = [ox + OA * Math.cos(g), oy + OB * Math.sin(g)];
  const orb = orb0;
  const loupe = pr(t, nob - 0.3, nob + 0.3, back);
  const Z = 14; // the loupe magnifies the centre this much
  return (
    <g>
      <Paint />
      <Place id="sky" v={v} d={0.5}>
        {[...Array(18)].map((_, i) => (
          <circle key={i} cx={rnd(i * 3) * 1900} cy={rnd(i * 5) * 380} r={2 + 3 * Math.abs(sn(t, 2 + rnd(i) * 2, rnd(i * 2)))} fill="#fffbe8" />
        ))}
      </Place>
      <Layer v={v} d={0.5}>
        <Actor t={t} id="tara_think" x={1490} y={1050} gh={560} mood={t > nob ? 'sly' : t > near ? 'shock' : 'happy2'} lx={-0.8} ly={-0.5} a={sn(t, 3.1) * 1.2} />
      </Layer>
      <Layer v={v}>
        <path d={elPath({x: ox, y: oy, a: OA, b: OB}, orb)} fill="none" stroke="#fffaf0" strokeWidth={6} strokeDasharray="18 14" opacity={0.9} />
        <Sun t={t} x={sx} y={oy} r={48 * popIn(t, sun - 0.4)} mood={t > nob ? 'sly' : 'calm'} />
        {t > earth - 0.2 && <Earth t={t} x={exx} y={eyy} r={34 * popIn(t, earth - 0.2)} />}
      </Layer>
      {t > ecc - 0.2 && (
        <g transform={`translate(400 150) scale(${popIn(t, ecc - 0.2)})`}>
          <rect x={-230} y={-60} width={460} height={120} rx={60} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={22} s={64} c={NAVY}>
            e = 0.017
          </Txt>
        </g>
      )}
      <Pop t={t} a={near} b={nob - 0.3} x={400} y={300} s={66} c="#fff4d8" edge={PLUM}>
        NEARLY A CIRCLE
      </Pop>
      {loupe > 0 && (
        <g transform={`translate(1520 300) scale(${loupe * 0.85})`}>
          <clipPath id="loupe13">
            <circle r={200} />
          </clipPath>
          <circle r={214} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
          <circle r={200} fill="#2c3a7a" />
          <g clipPath="url(#loupe13)">
            <circle r={200} fill="#4a5aa8" />
            {/* the centre of the orbit, Z times bigger: the Sun drawn to scale here, about 2 px wide on the big drawing */}
            <Glow x={-OC * Z} y={0} r={60} c="#ffd76a" />
            <circle cx={-OC * Z} cy={0} r={0.0046 * OA * Z} fill="#fff4b0" stroke="#c76a10" strokeWidth={2} />
            <path d={`M${OC * Z - 14} -14L${OC * Z + 14} 14M${OC * Z + 14} -14L${OC * Z - 14} 14`} stroke="#fffaf0" strokeWidth={5} strokeLinecap="round" />
            <MiniChair x={OC * Z} y={-22} s={0.85 * pr(t, nob + 0.2, nob + 0.7, back)} />
          </g>
          <path d="M-140 150L-220 240" stroke={INK} strokeWidth={34} strokeLinecap="round" />
          <path d="M-140 150L-220 240" stroke="#8a4a1a" strokeWidth={22} strokeLinecap="round" />
          <rect x={-170} y={-290} width={340} height={56} rx={28} fill="#fffaf0" stroke={INK} strokeWidth={4} />
          <Txt x={0} y={-249} s={36} c={NAVY}>
            the empty focus
          </Txt>
        </g>
      )}
      <rect x={150} y={962} width={300} height={50} rx={25} fill="#fffaf0" opacity={0.88} />
      <Txt x={300} y={998} s={32} c={NAVY}>
        not to scale
      </Txt>
    </g>
  );
};

/* ======================================================================
   14  So Tara moves the dessert table, and the bhangra is a total surprise. Later, on the old spot, she whispers, I know your trick. From thirty metres away, through the band, Nani whispers back. I chose this chair in nineteen eighty-five.
   ====================================================================== */
const S14: React.FC<T> = ({t}) => {
  const bh = wd(14, 'bhangra'),
    sur = wd(14, 'surprise'),
    later = wd(14, 'Later'),
    know = wd(14, 'know'),
    nani = wd(14, 'Nani'),
    back2 = wd(14, 'back'),
    chose = wd(14, 'chose'),
    e85 = wd(14, 'eightyfive');
  if (t < later - 0.2) {
    const v = knock(fly(t, [[L(14) - 0.4, 960, 620, 1.2], [bh, 960, 640, 1.08], [sur, 960, 600, 1.04], [later, 1000, 600, 1.08]]), t, sur, 12);
    return (
      <g>
        <Paint />
        <Place id="lawn" v={v} d={0.7}>
          {[[58, 240], [114, 250], [166, 255], [208, 240], [278, 255], [334, 280], [1037, 255], [1100, 240], [1188, 250], [1240, 238], [930, 285], [985, 275]].map(([x, y], i) => (
            <Glow key={i} x={x} y={y} r={36 + 9 * sn(t, 1.3, i / 6)} c="#ffd98a" o={0.75} />
          ))}
        </Place>
        <Layer v={v}>
          {/* the dessert table rolls out to the lawn, far from any focus */}
          <Trolley x={mix(-260, 1335, pr(t, wd(14, 'moves') - 0.2, bh - 0.3, eio))} y={990} s={0.88} roll={mix(-260, 1335, pr(t, wd(14, 'moves') - 0.2, bh - 0.3, eio)) / 50} />
          <Balloon t={t} x={1350} y={260} ch="8" seed={1} s={0.8} />
          <Balloon t={t} x={1490} y={290} ch="1" seed={2} s={0.8} />
          {[...Array(7)].map((_, i) => {
            const on = t > bh - 0.4;
            return on ? <Dancer key={i} t={t} x={520 + i * 108} y={950 + (i % 2) * 40} s={1.3 * popIn(t, bh - 0.4 + i * 0.06)} c={[CORAL, ROYAL, ROSE, MARI, PLUM, CORAL, ROYAL][i]} up={Math.abs(sn(t, 0.55, i / 7)) * 70} seed={i} /> : null;
          })}
          <Actor t={t} id="nani_wag" x={1600} y={1060} gh={520} mood={t > sur ? 'laugh' : 'shock'} />
          <Actor t={t} id="tara_think" x={330} y={1060} gh={540} mood="laugh" lx={0.6} />
        </Layer>
        <Confetti t={t} a={sur} x={960} y={300} n={90} v={1200} life={4} />
        <Confetti t={t} a={sur + 0.3} x={500} y={250} n={50} v={900} life={3.5} seed={4} />
        <Pop t={t} a={sur} x={960} y={160} s={100} c={GOLD} edge={PLUM} r={-3}>
          SURPRISE!
        </Pop>
      </g>
    );
  }
  if (t < back2 - 0.3) {
    const GY = 1010,
      TX = 280,
      AX = 1660,
      GH = 430;
    const m = taraMouth(TX, GY, GH),
      ne = at('nani_whisper', AX, GY, GH * 0.98, 552, 232);
    // the whisper hugs the curved wall: up, along the top of the wall, and down to Nani
    const pts = arc3(m, [960, -40], ne, 40);
    const v = fly(t, [[later - 0.2, 420, 700, 1.4], [know, 520, 640, 1.3], [know + 1, 960, 560, 1.05], [nani, 1420, 680, 1.3], [back2, 1500, 700, 1.38]]);
    return (
      <g>
        <Paint />
        <HallSet t={t} v={v}>
          <Music t={t} n={10} y0={500} y1={800} dir={-1} />
          <Glow x={TX} y={GY + 10} r={140} c="#ffd23a" o={0.8} />
          <Xmark t={t} x={TX} y={GY + 14} r={40} k={0.3} on={1} />
          <Actor t={t} id="tara_whisper" x={TX} y={GY} gh={GH} mood="sly" lx={0.6} />
          <TeaTable t={t} x={1500} y={GY} s={0.5} />
          <Actor t={t} id="nani_sit" x={AX} y={GY} gh={GH * 0.98} mood={t > nani ? 'sly' : 'calm'} shut={t > nani ? 0 : 0.5} lx={-0.5} />
          {t > know - 0.3 && <Whisp t={t} pts={pts} s={go(t, know - 0.3, 1100)} r={24} len={420} o={1 - cl((go(t, know - 0.3, 1100) - plen(pts)) / 300)} />}
          <Bubble t={t} a={know - 0.3} b={know + 1.7} x={m[0] + 230} y={m[1] - 170} tx={m[0] + 24} ty={m[1] - 6} s={46} whisper>
            I know your trick.
          </Bubble>
        </HallSet>
      </g>
    );
  }
  const v = fly(t, [[back2 - 0.3, 900, 500, 1.4], [chose, 940, 560, 1.25], [e85, 960, 640, 1.18], [LE(14) + 1, 960, 600, 1.12], [LE(14) + 7, 960, 580, 1.06]]);
  const mth = naniMouth('nani_whisper', 960, 1030, NANI_GH);
  const plate = at('nani_whisper', 960, 1030, NANI_GH, 640, 1060);
  const home = arc3([mth[0] - 40, mth[1]], [400, 200], [-300, 600]);
  return (
    <g>
      <Paint />
      <ChairSet t={t} v={v}>
        <TeaTable t={t} x={560} y={1030} s={1.5} />
        <Actor t={t} id="nani_whisper" x={960} y={1030} gh={NANI_GH} mood="sly" lx={-0.5} />
        {t > e85 - 0.2 && (
          <g>
            <Glow x={plate[0]} y={plate[1]} r={110} c="#ffe9a0" o={pr(t, e85 - 0.2, e85 + 0.3)} />
            <Plate x={plate[0]} y={plate[1]} s={0.72 * popIn(t, e85 - 0.2)} text="1985" shine={((t - e85) * 0.5) % 1.6} />
          </g>
        )}
        {t > back2 && <Whisp t={t} pts={home} s={go(t, back2, 700)} r={22} c="#ffc0d4" mood="joy" />}
        <Sparks t={t} n={10} x={760} y={60} w={400} h={160} c="#fffbe0" />
      </ChairSet>
      <Bubble t={t} a={chose - 0.4} b={LE(14) + 1.9} x={490} y={200} tx={proj(v, mth[0] - 70, mth[1] - 10)[0]} ty={proj(v, mth[0] - 70, mth[1] - 10)[1]} s={48} whisper>
        I chose this chair in 1985.
      </Bubble>
      <Recap t={t} a={LE(14) + 2.1} rows={['Ellipse: distances to the 2 foci add up to the same number', 'That sum = the major axis = 2a', 'Focus, wall, focus: always the same length', 'Eccentricity e = c / a, and 0 is a circle', 'The Sun sits at one focus of our orbit']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, k: 'zoom', from: [MARI, 1100, 560]},
  {C: S3, k: 'zoom'},
  {C: S4, k: 'zoom', from: [MINT, 1650, 700]},
  {C: S5, k: 'dis'},
  {C: S6, k: 'dis'},
  {C: S7, k: 'zoom'},
  {C: S8, k: 'zoom', from: [GOLD, 640, 1000]},
  {C: S9, k: 'dis'},
  {C: S10, k: 'dis'},
  {C: S11, k: 'dis'},
  {C: S12, k: 'zoom', from: [ROYAL, 960, 560]},
  {C: S13, k: 'dis'},
  {C: S14, k: 'zoom', from: [MARI, 960, 900]},
];
