// "Is Your Samosa Really Indian?"  One scene per line of script.txt.
import React from 'react';
import {Arrow, GOLD, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Rays, Roll, Shimmer, Spark, Sparks, Tag, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, mixc, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Bale, Boat, Camel, Cap, Caravel, Card, Case, Chest, Crumbs, Folder, Food, Form, Globe, Hall, InkPad, Jar, M, MapShot, NAVY, Name, OUT, Paint, Person, Piece, Pin, Print, ReedBoat, Route, Sack, Samosa, Smoke, Specs, Stamper, Stool, WAYS, along, hand, lin, over, popIn, type Kind} from './cast';
import {LAND} from './world';

type T = {t: number};
/** one shot of a scene: it is there from a to b and fades in over d seconds on top of the one before (0 = a cut) */
const Shot: React.FC<{t: number; a: number; b?: number; d?: number; children: any}> = ({t, a, b = 1e9, d = 0.3, children}) => (t < a || t > b + 0.45 ? null : <g opacity={d ? pr(t, a, a + d, lin) : 1}>{children}</g>);
/** a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; c?: string; children: any}> = ({id, x, y, p, c = '#fff3cf', children}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={40 * (1 - p) + 6} />}
    </g>
  );
/** steam: soft puffs that rise from x, y between a and b */
const Steam: React.FC<{t: number; a: number; b: number; x: number; y: number; s?: number; n?: number}> = ({t, a, b, x, y, s = 1, n = 16}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const at = a + (i / n) * (b - a),
        q = (t - at) / 1.7;
      if (q < 0 || q > 1) return null;
      return <circle key={i} cx={x + ((rnd(i) - 0.5) * 150 * q + sn(t, 2, rnd(i)) * 14) * s} cy={y - eo(q) * 330 * s} r={(26 + 96 * eo(q)) * s} fill="url(#qPuff)" opacity={0.85 * (1 - q) * Math.min(1, q * 7)} />;
    })}
  </g>
);

/* 0  At the passport office for food, a samosa steps up to counter seven ... What could go wrong? */
const S0: React.FC<T> = ({t}) => {
  const step = wd(0, 'steps'),
    st = wd(0, 'stamp'),
    hu = wd(0, 'hundred'),
    wr = wd(0, 'wrong'),
    B = st - 0.75,
    C = wr - 0.85;
  const va = fly(t, [[0, 520, 780, 1.6], [2.4, 820, 790, 1.5], [step, 880, 800, 1.5], [B, 900, 800, 1.6]]);
  const x = kf(t, [[0, 330], [step - 0.15, 800], [step + 0.5, 850], [step + 1, 896]], lin),
    y = 1046 - 34 * pr(t, step - 0.05, step + 0.3, back) - 40 * pr(t, step + 0.55, step + 0.95, back),
    walking = t < step + 1;
  const vb = fly(t, [[B, 1010, 610, 1.16], [hu, 960, 560, 1.08], [C, 980, 550, 1.12]]);
  const vc = fly(t, [[C, 960, 560, 1.02], [wr, 960, 560, 1.06], [LE(0) + 1, 960, 560, 1.12]]);
  const gl = kf(t, [[wr - 0.05, -330], [wr + 0.28, 250], [wr + 0.45, 214]], eo);
  return (
    <g>
      <Paint />
      {t < B + 0.05 && (
        <g>
          <Place id="hall" v={va} d={1}>
            {/* its shadow is much too grand for it */}
            <g transform={`translate(${x + 250} 872) scale(1.9 2.1)`} opacity={0.17}>
              <path d="M-124 2Q-164 4 -150 -28Q-86 -170 -20 -262Q0 -284 20 -262Q86 -170 150 -28Q164 4 124 2Q0 20 -124 2Z" fill="#6a4a2a" />
            </g>
            {[1180, 1330, 1480].map((q, i) => (
              <g key={q} stroke={OUT} strokeWidth={3}>
                {i < 2 && <path d={`M${q} 922Q${q + 75} ${960 + sn(t, 3, i * 0.3) * 3} ${q + 150} 922`} stroke="#c23f3a" strokeWidth={11} fill="none" />}
                <rect x={q - 5} y={914} width={10} height={104} fill="url(#qBrass)" />
                <circle cx={q} cy={908} r={12} fill="url(#qBrass)" />
              </g>
            ))}
            <rect x={-96} y={986} width={2112} height={148} fill="#fffaf0" opacity={0.001} />
            <Stool x={905} y={1052} h={62} w={104} />
            <g transform="translate(1085 1050) scale(.92)">
              <Seven />
            </g>
            <InkPad x={1230} y={1046} s={0.6} open={0} />
            <Samosa t={t} x={x} y={y} s={0.52} walk={walking ? t * 1.75 : undefined} mood="happy2" lx={0.7} ly={-0.1} armL={walking ? 20 : 34} armR={walking ? 20 : 34} shine={1} id="s0a" />
            {[0, 1, 2].map((i) => (
              <Spark key={i} x={x - 30 + i * 34} y={y - 60 - i * 30} r={11 * Math.abs(sn(t, 1.6, i * 0.3))} />
            ))}
          </Place>
          <Motes t={t} n={34} c="#ffffff" o={0.7} r={4} />
        </g>
      )}
      {t >= B && t < C + 0.05 && (
        <g>
          <Hall v={vb} seven={250} d={0.5}>
            <Stool x={650} y={868} h={56} w={210} />
            <Samosa
              t={t}
              x={650}
              y={802}
              s={1.42}
              mood={t > hu ? 'happy2' : 'calm'}
              lx={0.7}
              ly={t > hu ? -0.6 : 0.3}
              shine={1}
              armL={20}
              armR={kf(t, [[st - 0.35, 30], [st + 0.1, 96], [hu + 0.5, 96], [hu + 0.8, 60]])}
              inL={t > hu + 0.7 ? <g transform="translate(-10 20)"><InkPad x={0} y={0} s={0.8 * popIn(t, hu + 0.7)} open={popIn(t, hu + 1)} /></g> : null}
              id="s0b"
            />
            <g transform={`translate(${mix(840, 1190, pr(t, st - 0.2, st + 0.25, eo))} 846) scale(1 .3) rotate(${mix(-30, -6, pr(t, st - 0.2, st + 0.3))})`} opacity={cl((t - st + 0.25) * 8)}>
              <Form s={0.92} />
            </g>
          </Hall>
          {/* the wish */}
          {[0, 1, 2].map((i) => {
            const p = popIn(t, hu - 0.5 + i * 0.1);
            return <circle key={i} cx={930 + i * 62} cy={330 - i * 26} r={(13 + i * 9) * p} fill="#fff" stroke={NAVY} strokeWidth={5} opacity={p ? 1 : 0} />;
          })}
          {t > hu - 0.25 && (
            <g transform={`translate(1410 262) scale(${popIn(t, hu - 0.25, 0.45)})`}>
              <path d="M-330 40Q-390 -40 -310 -96Q-290 -178 -180 -160Q-110 -216 -10 -176Q90 -222 170 -164Q290 -176 312 -92Q388 -40 330 44Q334 136 214 128Q140 184 30 148Q-90 190 -170 134Q-320 142 -330 40Z" fill="#fff" stroke={NAVY} strokeWidth={6} />
              <g transform={`scale(${Math.cos(pr(t, hu, hu + 1.1, eo) * Math.PI * 4)} 1) rotate(-5)`}>
                <Print lines={['100% INDIAN']} s={1.12} />
              </g>
              <Sparks t={t} n={5} x={-300} y={-140} w={600} h={250} c={GOLD} r={20} />
            </g>
          )}
        </g>
      )}
      {t >= C && (
        <g>
          <Hall v={vc} blur top={880}>
            <Samosa t={t} x={960} y={936} s={2.15} mood="happy2" lx={0} ly={t > wr ? -0.9 : -0.1} shine={1} armL={14} armR={14} id="s0c" />
          </Hall>
          <rect width={1920} height={1080} fill="#4c5f9c" opacity={0.2 * pr(t, wr - 0.35, wr + 0.1)} />
          <g transform={`translate(960 ${gl}) rotate(${sn(t, 1.1) * 3 * cl(1.6 - (t - wr))})`}>
            <Specs s={1.7} />
          </g>
        </g>
      )}
    </g>
  );
};
const Seven: React.FC = () => (
  <g stroke="#7a4c10" strokeWidth={5} strokeLinejoin="round">
    <path d="M-46 8H46L36 -14H-36Z" fill="url(#qBrass)" />
    <rect x={-8} y={-96} width={16} height={86} fill="url(#qBrass)" />
    <circle cy={-160} r={72} fill="url(#qBrass)" />
    <circle cy={-160} r={57} fill="#fff8e2" strokeWidth={4} />
    <text y={-128} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={90} fill={NAVY} stroke="none">
      7
    </text>
  </g>
);

/* 1  "Open up, please." Steam, a potato. "Place of birth?" ... "South America." */
const S1: React.FC<T> = ({t}) => {
  const op = wd(1, 'Open'),
    ste = wd(1, 'steam'),
    pot = wd(1, 'potato'),
    bir = wd(1, 'birth'),
    cough = wd(1, 'coughs'),
    so = wd(1, 'South'),
    B = ste + 0.62,
    C = pot + 0.72;
  const lift = pr(t, op + 0.35, op + 0.9, back);
  const v = fly(t, [[op - 0.4, 1000, 560, 1.02], [op + 1, 1000, 550, 1.06], [ste, 960, 545, 1.12], [B - 0.1, 720, 470, 2.2]]);
  const vi = fly(t, [[B - 0.2, 960, 640, 1.5], [B + 0.6, 960, 610, 1.18], [C, 960, 560, 1.26]]);
  const up = pr(t, pot, pot + 0.75, ei);
  const vc = fly(t, [[C, 900, 560, 1.1], [cough, 900, 560, 1.16], [so, 960, 560, 1.02], [LE(1) + 1, 970, 560, 1.06]]);
  const jerk = t > cough ? Math.exp(-(t - cough) * 6) * Math.sin((t - cough) * 34) * 9 : 0;
  return (
    <g>
      <Paint />
      {t < B + 0.4 && (
        <g>
          <Hall v={v} seven={170} behind={<Person t={t} id="ask" x={1360} y={1440} gh={1180} feel={t > ste + 0.2 ? 'shock' : t > op + 1.6 ? 'calm' : 'warm'} lx={-0.8} ly={0.5} gl={0.1} fog={pr(t, ste + 0.05, ste + 0.45)} talk={t < op + 1.4 ? 1 : 0} />}>
            <Stool x={640} y={868} h={40} w={210} />
            <Samosa t={t} x={640} y={818} s={1.36} mood={t > ste ? 'shock' : lift > 0.2 ? 'sly' : 'happy2'} lx={0.8} ly={-0.4} shine={1} top={lift > 0 ? [132 * lift, -26 * lift, 32 * lift] : undefined} armL={mix(20, 34, lift)} armR={mix(20, 152, lift)} id="s1a" />
            <g transform="translate(1010 852) scale(1 .3) rotate(-6)">
              <Form s={0.86} />
            </g>
            <Steam t={t} a={op + 1.2} b={B + 0.3} x={640} y={560} s={1.1} n={22} />
          </Hall>
        </g>
      )}
      <Iris id="s1i" x={720} y={430} p={pr(t, B - 0.1, B + 0.45, ei)} c="#ffffff">
        <Place id="inside" v={vi} d={0.7} />
        <Rays x={960} y={-80} n={9} c="#fff6cf" o={0.22} a={90 + sn(t, 9) * 6} w={0.35} />
        <Layer v={vi}>
          <Armchair x={960} y={905} />
          <g transform={`translate(0 ${-up * 900})`}>
            <Food kind="potato" t={t} x={960 + sn(t, 0.5) * 12 * up} y={866} s={1.5} hat mood={t > pot ? 'shock' : 'calm'} shut={t > pot ? 0 : 1} still={t < pot} legs={t > pot} walk={t > pot ? t * 2.4 : undefined} shadow={false} a={t > pot ? sn(t, 0.8) * 8 : 6} armL={t > pot ? 120 : 14} armR={t > pot ? 130 : 14} />
          </g>
          {t < pot &&
            [0, 1, 2].map((i) => {
              const q = (t * 0.6 + i / 3) % 1;
              return (
                <Txt key={i} x={1130 + q * 120} y={640 - q * 170} s={44 + 34 * q} c="#fffdf0" o={Math.sin(q * Math.PI)}>
                  z
                </Txt>
              );
            })}
          <Tongs x={960} y={mix(-160, 700, pr(t, pot - 0.32, pot + 0.02, eo)) - up * 900} grip={pr(t, pot - 0.05, pot + 0.08)} />
        </Layer>
        <g opacity={0.5}>
          <Steam t={t} a={B} b={C + 1} x={380} y={1000} s={1.5} n={26} />
          <Steam t={t} a={B} b={C + 1} x={1560} y={1000} s={1.5} n={26} />
        </g>
        <Motes t={t} n={30} c="#fff3c0" />
      </Iris>
      {t >= C && (
        <g>
          <Hall v={vc} blur top={850}>
            <Samosa t={t} x={330} y={900} s={1.5} mood={t > so ? 'shock' : 'worry'} lx={0.9} ly={0.1} top={[132, -26, 32]} armR={152} armL={24} shine={0.8} id="s1c" />
            <g transform={`translate(${jerk} 0)`}>
              <Food kind="potato" t={t} x={860} y={mix(560, 912, pr(t, C, C + 0.25, ei))} s={2.05} hat mood={t > cough ? 'worry' : 'calm'} lx={t > so ? 0.4 : t > cough ? 0 : kf(t, [[bir - 0.1, 0], [bir + 0.15, -1], [bir + 0.5, -1], [bir + 0.7, 1], [cough - 0.05, 1]])} armL={t > cough && t < so ? 118 : 24} armR={t > so ? 80 : 20} a={jerk * 0.5} shut={t > cough && t < cough + 0.35 ? 1 : 0} />
            </g>
            <Poof t={t} a={cough + 0.02} x={1090} y={720} r={56} n={7} c="#fff" />
            <Poof t={t} a={cough + 0.42} x={1100} y={720} r={62} n={7} c="#fff" seed={3} />
          </Hall>
          {t > so - 0.15 && (
            <g transform={`translate(1440 420) rotate(${2 + sn(t, 4) * 1})`}>
              <Card lon={-63} lat={-20} z={0.62} id="c1" title="SOUTH AMERICA" open={popIn(t, so - 0.15, 0.4)} s={1.34}>
                <g transform={`translate(${M(-71, -14).join(' ')})`}>
                  <Pin t={t} a={so + 0.35} x={0} y={0} s={1.7} />
                </g>
              </Card>
            </g>
          )}
        </g>
      )}
    </g>
  );
};
const Armchair: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round">
    <ellipse cy={14} rx={270} ry={26} fill="#7a4312" opacity={0.3} stroke="none" />
    <path d="M-170 -60Q-196 -330 -90 -366Q0 -396 90 -366Q196 -330 170 -60Z" fill="url(#qGold)" />
    <path d="M-120 -90Q-140 -280 -70 -316Q0 -340 70 -316Q140 -280 120 -90Z" fill="#ffd98a" strokeWidth={4} />
    <path d="M-180 10V-60H180V10Z" fill="url(#qGold)" />
    <path d="M-236 14Q-262 -190 -198 -196Q-138 -192 -146 14ZM236 14Q262 -190 198 -196Q138 -192 146 14Z" fill="url(#qGold)" />
    <path d="M-216 -150Q-198 -172 -178 -150M216 -150Q198 -172 178 -150" fill="none" strokeWidth={5} />
  </g>
);
const Tongs: React.FC<{x: number; y: number; grip: number}> = ({x, y, grip}) => (
  <g transform={`translate(${x} ${y})`} strokeLinecap="round" fill="none">
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 14} -900L${d * mix(150, 112, grip)} -160Q${d * mix(190, 150, grip)} -60 ${d * mix(150, 104, grip)} 0`} stroke={NAVY} strokeWidth={34} />
        <path d={`M${d * 14} -900L${d * mix(150, 112, grip)} -160Q${d * mix(190, 150, grip)} -60 ${d * mix(150, 104, grip)} 0`} stroke="#d5e3ea" strokeWidth={22} />
      </g>
    ))}
  </g>
);

/* 2  The samosa turns pale ... "But I have been here for hundreds of years. Does that count?" */
const S2: React.FC<T> = ({t}) => {
  const pale = wd(2, 'pale'),
    mis = wd(2, 'mistake'),
    pts = wd(2, 'points'),
    you = wd(2, 'you'),
    am = wd(2, 'America'),
    hun = wd(2, 'hundreds'),
    cnt = wd(2, 'count'),
    B = pts - 0.55,
    C = hun - 0.9;
  const va = fly(t, [[L(2) - 0.4, 960, 560, 1.03], [pale + 1.6, 960, 545, 1.12], [mis, 960, 540, 1.2], [B, 960, 540, 1.24]]);
  const vb = fly(t, [[B, 1000, 540, 1.16], [pts, 990, 540, 1.18], [pts + 0.45, 985, 540, 1.2], [am - 0.1, 975, 540, 1.24], [am + 0.5, 930, 530, 1.14], [C, 930, 530, 1.16]]);
  const vc = fly(t, [[C, 760, 640, 1.34], [hun + 0.75, 730, 620, 1.36], [hun + 1.35, 1010, 540, 1.02], [LE(2) + 1, 1010, 540, 1.06]]);
  const hand0 = hand('point', 1420, 1440, 1180, 10, 530);
  return (
    <g>
      <Paint />
      {t < B + 0.05 && (
        <Hall v={va} blur top={880}>
          <Samosa t={t} x={960} y={936} s={2.1} mood={t > pale ? 'shock' : 'worry'} lx={sn(t, 1.3) * 0.5} ly={-0.2} pale={pr(t, pale - 0.05, pale + 1.7, lin)} crack={pr(t, mis, mis + 0.3)} shine={0.6 - 0.5 * pr(t, pale, pale + 1.5)} armL={t > mis - 0.8 ? 128 : 24} armR={t > mis - 0.8 ? 128 : 24} id="s2a" top={[0, 0, 0]} />
          {/* the colour that ran out of it */}
          <ellipse cx={960} cy={946} rx={380 * pr(t, pale + 0.8, pale + 2.4)} ry={24 * pr(t, pale + 0.8, pale + 2.4)} fill="#f6b33f" opacity={0.75 * (1 - pr(t, mis - 0.6, mis + 0.4))} />
        </Hall>
      )}
      {t >= B && t < C + 0.05 && (
        <g>
          <Hall v={vb} behind={<Person t={t} id="point" x={1420} y={1440} gh={1180} feel={t > am ? 'doubt' : 'stern'} lx={-0.9} ly={0.4} gl={0.2} talk={t > you - 0.4 && t < you + 0.5 ? 1 : 0} />}>
            {/* the chilli, trying to look like a leaf of coriander */}
            <Food kind="chilli" t={t} x={606} y={mix(748, 676, pr(t, you, you + 0.4, back))} s={0.95} mood={t > am ? 'happy2' : t > you ? 'shock' : 'sly'} lx={t > you ? 0.8 : -0.6} ly={0} armL={150} armR={150} shadow={false} legs={false} inL={<Coriander />} inR={<Coriander />} />
            <Samosa t={t} x={620} y={872} s={1.4} mood="worry" lx={0.2} ly={-0.9} pale={1} crack={1} shine={0.1} top={[132, -26, 32]} armL={24} armR={152} id="s2b" />
          </Hall>
          {t > pts - 0.05 && t < am && (
            <g opacity={1 - pr(t, am - 0.3, am)}>
              {[0, 1, 2].map((i) => {
                const q = ((t - pts) * 1.5 + i / 3) % 1;
                return <circle key={i} cx={mix(960 + (hand0[0] - vb.cx) * vb.z, 960 + (680 - vb.cx) * vb.z, q)} cy={mix(540 + (hand0[1] - vb.cy) * vb.z, 540 + (500 - vb.cy) * vb.z, q)} r={9 * Math.sin(q * Math.PI)} fill={GOLD} stroke={NAVY} strokeWidth={3} />;
              })}
            </g>
          )}
          {t > am - 0.1 && (
            <g transform={`translate(1130 292) rotate(${-3 + sn(t, 4)})`}>
              <Card lon={-98} lat={22} z={0.72} id="c2" title="AMERICA" open={popIn(t, am - 0.1, 0.4)} s={1.12}>
                <g transform={`translate(${M(-97.4, 18.5).join(' ')})`}>
                  <Pin t={t} a={am + 0.25} x={0} y={0} s={1.5} c="#3f9c36" />
                </g>
              </Card>
            </g>
          )}
        </g>
      )}
      {t >= C && (
        <Hall v={vc} top={830} behind={<Person t={t} id="point" x={mix(2250, 1500, pr(t, hun + 0.75, hun + 1.5, eo))} y={1450} gh={1160} feel="doubt" lx={-0.9} ly={0.6} gl={mix(0.2, 1.05, pr(t, cnt + 0.1, cnt + 0.45, back))} />}>
          <Throne x={700} y={892} />
          <Food kind="chilli" t={t} x={700} y={868} s={1.42} mood={t > cnt - 0.5 ? 'worry' : 'happy2'} lx={0.6} ly={-0.3} armL={26} armR={t > cnt - 0.6 ? 96 : 30} />
          <Garland x={704} y={668} />
          {/* the calendar pages of hundreds of years */}
          {[...Array(34)].map((_, i) => {
            const a = hun - 0.3 + i * 0.075,
              q = pr(t, a, a + 0.5, ei);
            if (t < a) return null;
            const side = i % 2 ? 1 : -1,
              row = Math.floor(i / 6),
              X = 700 + side * (175 + ((i * 53) % 190) * (1 - row * 0.1)),
              Y = 896 - row * 17 - rnd(i) * 10;
            return (
              <g key={i} transform={`translate(${mix(X + (rnd(i * 3) - 0.5) * 500, X, q)} ${mix(-200, Y, q)}) rotate(${mix(rnd(i) * 300, (rnd(i * 7) - 0.5) * 36, q)}) scale(1 ${mix(1, 0.42, q)})`} stroke="#8a6d42" strokeWidth={3}>
                <rect x={-44} y={-50} width={88} height={100} rx={6} fill="#fffdf6" />
                <rect x={-44} y={-50} width={88} height={26} rx={6} fill={['#ef6a55', '#2f9fb0', '#f2b13a'][i % 3]} />
                <text y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY} stroke="none">
                  {(i * 7) % 28 + 1}
                </text>
              </g>
            );
          })}
        </Hall>
      )}
      <Pop t={t} a={hun} b={cnt - 0.3} x={1130} y={190} s={92} c={GOLD} r={-3}>
        HUNDREDS  OF  YEARS
      </Pop>
    </g>
  );
};
const Coriander: React.FC = () => (
  <g stroke="#2c6b2a" strokeWidth={4} strokeLinejoin="round">
    <path d="M0 0Q4 -40 -4 -74" fill="none" strokeWidth={6} />
    {[[-4, -84, 0], [-30, -58, -50], [26, -54, 50]].map(([x, y, a]) => (
      <path key={x} transform={`translate(${x} ${y}) rotate(${a})`} d="M0 14Q-30 8 -24 -10Q-30 -26 -10 -24Q0 -42 10 -24Q30 -26 24 -10Q30 8 0 14Z" fill="url(#qLeaf)" />
    ))}
  </g>
);
const Throne: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round">
    <path d="M-108 0V-290Q-60 -350 0 -306Q60 -350 108 -290V0Z" fill="#e4574c" />
    <path d="M-124 0V-280H-96V0ZM96 0V-280H124V0Z" fill="url(#qBrass)" />
    <circle cx={-110} cy={-296} r={20} fill="url(#qBrass)" />
    <circle cx={110} cy={-296} r={20} fill="url(#qBrass)" />
  </g>
);
const Garland: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke="#a8500f" strokeWidth={3}>
    {[...Array(15)].map((_, i) => {
      const g = (i / 14) * Math.PI;
      return <circle key={i} cx={-Math.cos(g) * 72} cy={Math.sin(g) * 96 - 10} r={16} fill={i % 3 ? '#ff9d2e' : '#ffd23a'} />;
    })}
  </g>
);

/* 3  Potatoes, tomatoes, chillies, maize, groundnuts ... So how did they get into your lunch? */
const FIVE: [Kind, string, string, number, number, number][] = [
  ['potato', 'Potatoes', 'POTATOES', 345, 235, 330],
  ['tomato', 'tomatoes', 'TOMATOES', 425, 235, 620],
  ['chilli', 'chillies', 'CHILLIES', 385, 405, 910],
  ['maize', 'maize', 'MAIZE', 455, 405, 1190],
  ['nut', 'groundnuts', 'GROUNDNUTS', 520, 405, 1480],
];
const S3: React.FC<T> = ({t}) => {
  const five = wd(3, 'five'),
    king = wd(3, 'king'),
    gran = wd(3, 'grandmother'),
    lun = wd(3, 'lunch'),
    B = five - 0.55,
    B2 = king - 1.0,
    C = gran + 0.75;
  const va = fly(t, [[L(3) - 0.4, 430, 380, 1.55], [wd(3, 'Potatoes') - 0.25, 520, 400, 1.42], [wd(3, 'maize'), 930, 560, 1.03], [B, 950, 560, 1.04]]);
  const back5 = pr(t, five, five + 2.6),
    vb = fly(t, [[B, 600, 330, 1.56], [five + 1.4, 660, 310, 1.48], [B2 + 0.05, 720, 300, 1.44]]),
    vb2 = fly(t, [[B2, 900, 780, 1.5], [king + 0.5, 860, 800, 1.55], [gran, 1010, 790, 1.5], [C, 1040, 780, 1.52]]);
  const vc = fly(t, [[C, 940, 560, 1.02], [lun, 1010, 520, 1.12], [LE(3) + 1, 1030, 510, 1.18]]);
  const gx = 1050,
    gy = 1560,
    gh = 1330,
    [hx, hy] = hand('girl', gx, gy, gh, 452, 168);
  const q = pr(t, lun - 0.05, lun + 0.25, back);
  return (
    <g>
      <Paint />
      {t < B + 0.05 && (
        <g>
          <Place id="kitchen" v={va} d={1}>
            {FIVE.map(([k, w, name, jx, jy, tx], i) => {
              const a = wd(3, w) - 0.18,
                p = pr(t, a, a + 0.62, lin),
                land = t > a + 0.62,
                sq = land ? 1 - 0.16 * Math.exp(-(t - a - 0.62) * 7) * Math.cos((t - a - 0.62) * 18) : 1,
                s = mix(0.24, 1.12, p);
              return (
                <g key={k}>
                  <JarOf k={k} x={jx} y={jy} t={t} left={t < a ? 1 : 0} />
                  {t > a && (
                    <g transform={`translate(${mix(jx, tx, p)} ${mix(jy, 1000, p) - Math.sin(p * Math.PI) * 190}) rotate(${land ? 0 : p * 360}) scale(${2 - sq} ${sq})`}>
                      <Food kind={k} t={t} x={0} y={0} s={s} mood={land ? 'happy2' : 'shock'} lx={sn(t, 3, i * 0.2)} armL={land ? 150 : 100} armR={land ? 150 : 100} shadow={land} seed={i * 0.21} />
                    </g>
                  )}
                  <Pop t={t} a={a + 0.7} x={tx} y={690} s={40} c="#fff">
                    {name}
                  </Pop>
                </g>
              );
            })}
          </Place>
        </g>
      )}
      {t >= B && t < B2 + 0.05 && (
        <g>
          <Place id="kitchen" v={vb} d={1}>
            {/* time runs backwards: the sun races over the shelves and the five jars empty */}
            {FIVE.map(([k, , , jx, jy], i) => (
              <JarOf key={k} k={k} x={jx} y={jy} t={t} left={1 - pr(t, five + 0.35 + i * 0.4, five + 0.75 + i * 0.4)} />
            ))}
            <WallClock x={955} y={68} h={-(t - five) * 9 * cl((t - five) * 2)} />
          </Place>
          <rect width={1920} height={1080} fill="#fff1c0" opacity={0.26 * Math.abs(Math.sin(back5 * Math.PI * 7)) * (t > five ? 1 : 0)} />
          <Pop t={t} a={five - 0.05} b={B2} x={1240} y={760} s={104} c={GOLD} r={-3}>
            500  YEARS  AGO
          </Pop>
        </g>
      )}
      {t >= B2 && t < C + 0.05 && (
        <Place id="kitchen" v={vb2} d={1}>
          <Dish x={760} y={975} lift={pr(t, king - 0.05, king + 0.4, back)} t={t} />
          <RollingPin x={1230} y={978} t={t} no={t > gran - 0.1 ? 1 : 0} />
          <Pop t={t} a={king} b={gran - 0.15} x={900} y={512} s={70} c="#fff" r={-2}>
            NOT  ONE  KING
          </Pop>
          <Pop t={t} a={gran} b={C + 0.3} x={1000} y={512} s={60} c="#fff" r={2}>
            NOT  ONE  GRANDMOTHER
          </Pop>
        </Place>
      )}
      {t >= C && (
        <g>
          <Place id="kitchen_blur" v={vc} d={0.5} />
          <Layer v={vc}>
            <Person t={t} id="girl" x={gx} y={gy} gh={gh} feel={t > lun ? 'shock' : 'chew'} lx={0.8} ly={t > lun ? 0.1 : 0.4} />
            <g transform={`translate(${hx + 6 + q * 54} ${hy - 6 - q * 40})`}>
              <g transform={`scale(${1 - q}) rotate(16)`}>
                <Samosa t={t} x={0} y={62} s={0.44} face={false} arms={false} legs={false} shadow={false} still id="bite" shine={0.9} />
              </g>
              {q > 0 && (
                <g transform={`scale(${q}) rotate(${sn(t, 2.2) * 5})`}>
                  <text y={64} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={190} fill={GOLD} stroke={NAVY} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke">
                    ?
                  </text>
                </g>
              )}
            </g>
          </Layer>
          <Layer v={vc} d={1.15}>
            <rect x={-700} y={930} width={3400} height={500} fill="url(#qSlab)" />
            <path d="M-700 930H2700" stroke="#b89a70" strokeWidth={6} />
            <Samosa t={t} x={490} y={1004} s={1.4} mood="shock" lx={0.9} ly={-0.8} pale={1} crack={1} shine={0.1} armL={130} armR={130} id="s3c" />
            <Crumbs x={750} y={1010} n={t > lun + 0.35 ? 3 : 0} w={90} />
            {t > lun && t < lun + 0.36 && <path transform={`translate(${mix(620, 735, (t - lun) / 0.36)} ${mix(800, 1004, ei((t - lun) / 0.36))}) rotate(${t * 500})`} d="M-14 -9L6 -14L16 4L0 13L-15 7Z" fill="#ecd7ab" stroke={OUT} strokeWidth={4} />}
          </Layer>
        </g>
      )}
    </g>
  );
};
/* a jar of the painted shelf with its food in it */
const JarOf: React.FC<{k: Kind; x: number; y: number; t: number; left: number}> = ({k, x, y, t, left}) => (
  <g>
    <g opacity={cl(left)}>
      {[[-13, 0], [12, -2], [-1, -26]].map(([dx, dy], i) => (
        <Food key={i} kind={k} t={t} x={x + dx} y={y + dy + 4} s={k === 'maize' || k === 'chilli' ? 0.15 : 0.2} legs={false} shadow={false} armL={0} armR={0} seed={i * 0.3} still />
      ))}
    </g>
    <path d={`M${x - 27} ${y - 62}Q${x - 32} ${y - 40} ${x - 30} ${y}Q${x} ${y + 9} ${x + 30} ${y}Q${x + 32} ${y - 40} ${x + 27} ${y - 62}Z`} fill="#eefaff" opacity={0.3} />
    <path d={`M${x - 21} ${y - 52}V${y - 12}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
  </g>
);
const WallClock: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => (
  <g transform={`translate(${x} ${y}) scale(.62)`} stroke={OUT} strokeWidth={6} strokeLinecap="round">
    <circle r={96} fill="url(#qBrass)" />
    <circle r={78} fill="#fffdf4" strokeWidth={4} />
    {[...Array(12)].map((_, i) => (
      <path key={i} transform={`rotate(${i * 30})`} d="M0 -68V-58" strokeWidth={5} />
    ))}
    <path transform={`rotate(${h * 30})`} d="M0 0V-38" strokeWidth={10} />
    <path transform={`rotate(${h * 360})`} d="M0 0V-58" strokeWidth={6} stroke="#d8473a" />
    <circle r={7} fill={OUT} />
  </g>
);
const Dish: React.FC<{x: number; y: number; lift: number; t: number}> = ({x, y, lift, t}) => (
  <g transform={`translate(${x} ${y})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={6} rx={190} ry={22} fill="#7a5a30" opacity={0.25} stroke="none" />
    <ellipse cy={-6} rx={180} ry={26} fill="url(#qSteel)" />
    <ellipse cy={-11} rx={136} ry={15} fill="#f4fafc" strokeWidth={3} />
    {lift > 0.5 && (
      <g opacity={cl((lift - 0.5) * 3)} stroke="#b9c6cf" strokeWidth={5} fill="none" strokeLinecap="round">
        <path d={`M-46 -46q12 -14 0 -28M0 -50q12 -14 0 -28M46 -46q12 -14 0 -28`} transform={`translate(${sn(t, 1.4) * 5} 0)`} />
      </g>
    )}
    <g transform={`translate(${lift * 40} ${-lift * 178}) rotate(${lift * 14})`}>
      <path d="M-146 -14Q-146 -128 0 -134Q146 -128 146 -14Q0 16 -146 -14Z" fill="url(#qBrass)" />
      <path d="M-112 -40Q-104 -96 -44 -112" stroke="#fffbe0" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M-62 -128L-74 -196L-34 -160L0 -210L34 -160L74 -196L62 -128Q0 -146 -62 -128Z" fill="url(#qBrass)" />
      {[[-74, -200], [0, -216], [74, -200]].map(([a, b]) => (
        <circle key={a} cx={a} cy={b} r={10} fill="#ef4b3a" strokeWidth={3.500} />
      ))}
    </g>
  </g>
);
const RollingPin: React.FC<{x: number; y: number; t: number; no: number}> = ({x, y, t, no}) => (
  <g transform={`translate(${x} ${y})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={4} rx={70} ry={13} fill="#7a5a30" opacity={0.25} stroke="none" />
    <g transform={`rotate(${no ? Math.sin(t * 13) * 9 : sn(t, 3) * 2})`}>
      <rect x={-15} y={-300} width={30} height={46} rx={14} fill="url(#qWood)" />
      <rect x={-15} y={-40} width={30} height={40} rx={13} fill="url(#qWood)" />
      <rect x={-46} y={-262} width={92} height={228} rx={26} fill="#e8b878" />
      <path d="M-28 -236V-66" stroke="#fff0d0" strokeWidth={9} strokeLinecap="round" />
      {/* spectacles and a bun: somebody's grandmother */}
      <circle cy={-304} r={30} fill="#f2f0ee" />
      <path d="M-46 -238Q-46 -286 0 -288Q46 -286 46 -238Q20 -262 0 -262Q-20 -262 -46 -238Z" fill="#f2f0ee" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <circle cx={d * 21} cy={-196} r={18} fill="#fffdf6" stroke="#8a5c10" strokeWidth={5} />
          <circle cx={d * 21 + (no ? Math.sin(t * 13) * 5 : 4)} cy={-194} r={6.500} fill={OUT} stroke="none" />
        </g>
      ))}
      <path d={no ? 'M-15 -142Q0 -156 15 -142' : 'M-15 -150Q0 -140 15 -150'} fill="none" strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);

/* the big sheet on the wall of the map room (pinned to the painting); un = how far it is unrolled */
const WallMap: React.FC<{un?: number; id: string; children?: any}> = ({un = 1, id, children}) => {
  const h = 566 * un;
  return (
    <g>
      <clipPath id={id}>
        <rect x={500} y={304} width={924} height={Math.max(0.1, h)} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform="translate(962 586) scale(.37) translate(-1400 -660)">
          <Globe plain>{children}</Globe>
        </g>
        <rect x={500} y={304} width={924} height={566} fill="none" stroke="#a9824a" strokeWidth={6} />
      </g>
      {un > 0 && un < 1 && (
        <g transform={`translate(0 ${304 + h})`}>
          <rect x={488} y={-20} width={948} height={40} rx={20} fill="#f6e8c8" stroke={OUT} strokeWidth={4} />
          <path d="M500 -6H1424" stroke="#fffdf4" strokeWidth={9} />
        </g>
      )}
    </g>
  );
};
/* what stands behind the table of the map room */
const BehindTable: React.FC<{id: string; children: any}> = ({id, children}) => (
  <g>
    <clipPath id={id}>
      <path d="M-400 -600H2800V1210L1690 946H235L-400 1100Z" />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
const SILK = '#c23a55',
  FAITH = '#d99100',
  SEA = '#2a6f97',
  CROP = '#3f8f35';
/* all the routes that the film has drawn so far */
const Old: React.FC<{n: number; o?: number}> = ({n, o = 1}) => (
  <g>
    <Route w={WAYS.silk} p={1} c={SILK} o={o} />
    <Route w={WAYS.silk2} p={1} c={SILK} o={o} />
    <Route w={WAYS.silkSea} p={1} c={SILK} sea o={o} />
    <Route w={WAYS.budLand} p={1} c={FAITH} wide={5} o={o} />
    <Route w={WAYS.budSea} p={1} c={FAITH} wide={5} sea o={o} />
    {n > 1 && <Route w={WAYS.columbus} p={1} c={SEA} sea o={o} />}
    {n > 2 && <Route w={WAYS.chilli} p={1} c={CROP} sea o={o} />}
    {n > 2 && <Route w={WAYS.potato} p={1} c="#a8662a" sea o={o} />}
    {n > 2 && <Route w={WAYS.india} p={1} c={CROP} sea o={o} />}
  </g>
);

const Simplified: React.FC = () => (
  <g transform="translate(1690 1010)">
    <rect x={-160} y={-28} width={320} height={52} rx={26} fill="#fffdf4" stroke="#a9824a" strokeWidth={3} />
    <Txt x={0} y={10} s={30} c={NAVY}>
      routes simplified
    </Txt>
  </g>
);

/* 4  The officer opens an old file ... silk, pottery and spices went west ... Buddhism ... by land and by sea. */
const S4: React.FC<T> = ({t}) => {
  const file = wd(4, 'file'),
    tho = wd(4, 'thousands'),
    r1 = wd(4, 'silk'),
    silk = wd(4, 'silk', 2),
    pot = wd(4, 'pottery'),
    spi = wd(4, 'spices'),
    west = wd(4, 'west'),
    gold = wd(4, 'Gold'),
    idea = wd(4, 'ideas'),
    bud = wd(4, 'Buddhism'),
    land = wd(4, 'land'),
    sea = wd(4, 'sea'),
    B = r1 - 0.95,
    C = silk - 0.4,
    D = idea - 0.5,
    E = wd(4, 'crossed') - 0.35;
  const v = fly(t, [[L(4) - 0.4, 1330, 680, 1.45], [file, 1290, 670, 1.5], [tho, 1040, 600, 1.12], [B - 0.4, 1000, 585, 1.13], [B + 0.4, 960, 540, 1.3]]);
  const un = pr(t, file + 0.45, file + 1.35, eio);
  const e1 = over(t, [[B, 60, 38, 1.5], [C + 0.3, 82, 38, 2.35]]);
  const turn = pr(t, gold - 0.25, gold + 0.2),
    back0 = turn > 0.5,
    roll = kf(t, [[C, 0], [gold - 0.3, -(gold - 0.3 - C) * 250], [gold + 0.3, -(gold - 0.3 - C) * 250], [D + 0.5, -(gold - 0.3 - C) * 250 + (D + 0.2 - gold) * 270]], lin),
    ph = t * 0.85;
  const vc = fly(t, [[C, 900, 620, 1.1], [west, 960, 600, 1.02], [D, 1000, 590, 1.05]]);
  const vd = fly(t, [[D, 1240, 650, 1.38], [E + 0.4, 1500, 640, 1.42]]);
  const mx = kf(t, [[D - 0.2, 860], [E + 0.6, 1540]], lin),
    warm = 1 - pr(t, D, E) * 0.5;
  const e2 = over(t, [[E, 84, 27, 2.7], [land + 0.3, 93, 30, 1.85], [LE(4) + 0.8, 92, 24, 1.7]]);
  const pl = pr(t, E + 0.1, land + 0.5, lin),
    ps = pr(t, sea - 0.15, sea + 0.75, lin);
  const drop = pr(t, sea + 0.35, sea + 0.75, ei);
  return (
    <g>
      <Paint />
      {t < B + 0.35 && (
        <Place id="maproom" v={v} d={1}>
          <WallMap un={un} id="w4" />
          <BehindTable id="b4">
            <Person t={t} id="read" x={1640} y={1600} gh={1150} feel={t > file && t < file + 0.7 ? 'chew' : t > tho ? 'warm' : 'calm'} lx={t > tho ? -0.7 : -0.4} ly={t > tho ? -0.2 : 0.8} gl={0.35} />
          </BehindTable>
          <g transform="translate(1398 958) scale(1.05 .95)">
            <Folder s={0.95} />
          </g>
          <g opacity={0.6}>
            {[0, 1, 2, 3].map((i) => (
              <Poof key={i} t={t} a={file + 0.05 + i * 0.12} x={1330 - i * 80} y={890 - i * 36} r={78 + i * 22} n={18} c={['#c9b083', '#efe3cb', '#d6c096', '#f4ecdc'][i]} seed={i * 4} />
            ))}
          </g>
          <Samosa t={t} x={560} y={1012} s={0.66} mood={t > file && t < file + 1.2 ? 'shock' : 'calm'} lx={0.8} ly={-0.4} pale={1} crack={1} shine={0.1} id="s4a" />
          <Food kind="potato" t={t} x={790} y={1018} s={0.74} hat mood="calm" lx={0.8} ly={-0.3} />
          <Food kind="chilli" t={t} x={400} y={1018} s={0.66} mood="happy2" lx={0.8} ly={-0.4} />
        </Place>
      )}
      <Shot t={t} a={B} b={C} d={0.3}>
        <MapShot e={e1}>
          <Route w={WAYS.silk} p={pr(t, B + 0.1, C, lin)} c={SILK} wide={8} />
          <Name t={t} a={r1 - 0.4} x={M(108, 30)[0]} y={M(0, 29)[1]} s={34}>
            China
          </Name>
        </MapShot>
        <Simplified />
        <Pop t={t} a={r1 - 0.45} b={C + 0.15} x={960} y={150} s={86} c={GOLD}>
          SILK  ROUTES
        </Pop>
      </Shot>
      <Shot t={t} a={C} b={D} d={0.25}>
        <Roll id="desert" x={roll + 3} v={vc} d={0.8} />
        <Roll id="desert" x={roll} v={vc} d={0.8} />
        <Layer v={vc}>
          <g transform={`translate(960 0) scale(${Math.cos(turn * Math.PI) || 0.01} 1) translate(-960 0)`}>
            {[
              [1640, spi, <Sack key="s" />, 'SPICES'],
              [1175, pot, <Jar key="j" />, 'POTTERY'],
              [710, silk, <Bale key="b" />, 'SILK'],
            ].map(([x, a, load, name], i) => (
              <g key={i}>
                <Camel
                  t={t}
                  x={x as number}
                  y={946 - i * 6}
                  s={1.2}
                  flip
                  ph={ph + i * 0.31}
                  look={i === 1 ? 1 : 0}
                  load={
                    <g transform={`translate(-8 ${-232 - (back0 ? 0 : (1 - pr(t, (a as number) - 0.28, (a as number) + 0.02, ei)) * 420)}) scale(1.05)`} opacity={back0 || t > (a as number) - 0.28 ? 1 : 0}>
                      {back0 ? <Chest c={i % 2 ? '#e4edf2' : '#ffd23a'} /> : (load as any)}
                    </g>
                  }
                />
                {!back0 && (
                  <Tag t={t} a={a as number} b={gold - 0.2} x={(x as number) + 14} y={446} s={42} c="#c23a55">
                    {name as string}
                  </Tag>
                )}
              </g>
            ))}
            <ellipse cx={240} cy={948} rx={120} ry={13} fill="#7a4a1c" opacity={0.25} />
            <path d={`M296 ${742 + sn(t, 1.2) * 4}Q340 ${810 + sn(t, 1.2) * 8} 384 640`} stroke={OUT} strokeWidth={6} fill="none" />
            <Person t={t} id="trader" x={240} y={950 - Math.abs(Math.sin(ph * Math.PI * 2)) * 7} gh={470} flip feel="warm" lx={0.5} a={Math.sin(ph * Math.PI * 2) * 1.2} />
          </g>
        </Layer>
        <Motes t={t} n={24} c="#fff0c8" vx={-60} vy={4} o={0.6} />
        <Pop t={t} a={west} b={gold - 0.25} x={300} y={190} s={104} c="#fff">
          WEST
        </Pop>
        {t < gold - 0.25 && (
          <g transform="translate(300 0) scale(-1 1)">
            <Arrow t={t} a={west + 0.12} x={0} y={290} l={230} c="#ffffff" s={26} />
          </g>
        )}
        <Pop t={t} a={gold + 0.1} b={D + 0.1} x={960} y={180} s={92} c={GOLD}>
          GOLD  AND  SILVER
        </Pop>
      </Shot>
      <Shot t={t} a={D} b={E} d={0.5}>
        <Place id="desert" v={vd} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#ffb27a" opacity={0.2 * warm} />
          <Glow x={1620} y={430} r={420} c="#fff0b8" o={0.9} />
          {[...Array(26)].map((_, i) => {
            const fx = 830 + i * 34;
            const k = cl((mx + 60 - fx) / 60);
            return (
              <g key={i} opacity={k}>
                <Glow x={fx} y={938 + (i % 2) * 9} r={26} c="#ffd95a" o={0.8} />
                <ellipse cx={fx} cy={934 + (i % 2) * 9} rx={10} ry={4} fill="#a8692c" opacity={0.6} />
              </g>
            );
          })}
          <Glow x={mx} y={740} r={230} c="#fff3c0" o={0.6} />
          <ellipse cx={mx} cy={938} rx={74} ry={9} fill="#7a4a1c" opacity={0.25} />
          <Person t={t} id="monk" x={mx} y={940 - Math.abs(sn(t, 1.5)) * 4} gh={400} feel="soft" lx={0.4} sway={0.6} />
        </Place>
        <Pop t={t} a={bud} b={E + 0.1} x={960} y={170} s={92} c="#fff">
          BUDDHISM
        </Pop>
      </Shot>
      <Shot t={t} a={E} d={0.4}>
        <MapShot e={e2}>
          <Route w={WAYS.silk} p={1} c={SILK} o={0.45} />
          <Route w={WAYS.silk2} p={1} c={SILK} o={0.45} />
          <Route w={WAYS.budLand} p={pl} c={FAITH} wide={9} head={<Glow x={0} y={0} r={34} c="#ffe27a" />} />
          <Route w={WAYS.budSea} p={ps} c={FAITH} wide={9} sea head={<Boat s={0.8} />} />
          <circle cx={M(85, 24.7)[0]} cy={M(85, 24.7)[1]} r={9 + sn(t, 1.4) * 1.5} fill="#ffd23a" stroke={OUT} strokeWidth={3} />
          <Name t={t} a={E + 0.25} x={M(85, 0)[0] + 16} y={M(0, 24.7)[1] + 34} s={26} anchor="start">
            eastern India
          </Name>
          <Name t={t} a={land} x={M(97, 0)[0]} y={M(0, 47.500)[1]} s={42} c="#9a6300">
            by land
          </Name>
          <Name t={t} a={sea} x={M(93, 0)[0]} y={M(0, 3)[1]} s={42} c="#9a6300">
            by sea
          </Name>
        </MapShot>
        <Simplified />
        <Samosa t={t} x={250} y={1010} s={1.0} mood={drop > 0 ? 'shock' : 'calm'} lx={drop > 0 ? -0.7 : 0.8} ly={drop > 0 ? 0.8 : -0.5} pale={1} crack={1} shine={0.1} left={t > sea + 0.3 ? [-26 - 22 * drop, 62 * drop, -48 * drop] : undefined} id="s4e" />
      </Shot>
    </g>
  );
};

/* 5  But one part of the world was in none of these stories. America ... missed it by a whole continent. */
const FOODS: [Kind, string][] = [
  ['potato', '#e58a4a'],
  ['chilli', '#3f8fb5'],
  ['tomato', '#f2c14a'],
  ['maize', '#ef6a55'],
  ['nut', '#6cab8e'],
];
const Mirror: React.FC<{children: any}> = ({children}) => <g transform="translate(1920 0) scale(-1 1)">{children}</g>;
/** the harbour with west on the left: the painting is mirrored */
const West: React.FC<{v: View; d?: number}> = ({v, d = 1}) => (
  <Mirror>
    <Place id="harbour" v={{...v, cx: 1920 - v.cx, r: 0}} d={d} />
  </Mirror>
);
const S5: React.FC<T> = ({t}) => {
  const none = wd(5, 'none'),
    am = wd(5, 'America'),
    yr = wd(5, '1492'),
    col = wd(5, 'Columbus'),
    asia = wd(5, 'Asia'),
    mis = wd(5, 'missed'),
    food = wd(5, 'food'),
    tra = wd(5, 'travel'),
    B = yr - 0.55,
    C = food - 0.9,
    D = tra - 1.15;
  let e = over(t, [[L(5) - 0.4, 85, 28, 1.05], [none - 0.7, 70, 26, 0.95], [none + 0.4, -14, 18, 0.95], [am - 0.1, -22, 16, 1.0], [am + 0.45, -62, 12, 0.92], [B + 0.3, -64, 10, 0.98]]);
  if (t > am + 0.38 && t < am + 0.95) e = {...e, x: e.x + Math.sin(t * 90) * 16 * (1 - (t - am - 0.38) / 0.57) ** 2, y: e.y + Math.cos(t * 77) * 14 * (1 - (t - am - 0.38) / 0.57) ** 2};
  const rx = mix(M(-33, 0)[0], -900, pr(t, am - 0.05, am + 0.45, ei));
  const v = fly(t, [[B, 1180, 560, 1.3], [col, 1080, 580, 1.12], [asia, 900, 560, 1.08], [C + 0.3, 880, 550, 1.12]]);
  const sail = (t - B) * 74;
  const inn = popIn(t, asia - 0.15, 0.4),
    sl = pr(t, mis - 0.05, mis + 0.5, eio);
  const vs = fly(t, [[C, 1150, 560, 1.36], [D + 0.4, 1080, 540, 1.24]]);
  const e2 = over(t, [[D, -68, 8, 1.15], [D + 0.75, -40, 16, 0.95], [LE(5) + 0.7, 15, 3, 0.78]]);
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B}>
        <MapShot e={e}>
          <Old n={1} />
          <Name t={t} a={am + 0.35} x={M(-98, 0)[0]} y={M(0, 41)[1]} s={100} c="#c9352b">
            AMERICA
          </Name>
          {/* the half of the sheet that nobody has unrolled */}
          <rect x={-3000} y={-900} width={3000 + rx} height={3400} fill="#d9a56b" />
          {[...Array(9)].map((_, i) => (
            <path key={i} d={`M-3000 ${-300 + i * 220}Q${rx - 700} ${-260 + i * 220 + (i % 2) * 40} ${rx} ${-300 + i * 220}`} stroke="#b98148" strokeWidth={5} fill="none" opacity={0.7} />
          ))}
          <rect x={rx - 128} y={-900} width={150} height={3400} fill="url(#qRoll)" stroke={OUT} strokeWidth={5} />
          <rect x={rx + 22} y={-900} width={34} height={3400} fill="#6a4a1c" opacity={0.18} />
          {t < am + 0.1 && (
            <g transform={`translate(${rx - 420} 600) scale(${popIn(t, none - 0.1)}) rotate(${sn(t, 2.6) * 6})`}>
              <text y={110} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={330} fill="#fffaf0" stroke={OUT} strokeWidth={30} strokeLinejoin="round" paintOrder="stroke">
                ?
              </text>
            </g>
          )}
        </MapShot>
      </Shot>
      <Shot t={t} a={B} b={C} d={0.3}>
        <West v={v} />
        <Shimmer t={t} y0={620} y1={1060} n={46} c="#ffffff" o={0.5} x1={1300} />
        <Layer v={v}>
          <Caravel t={t} x={1040 - sail * 0.6} y={780} s={0.56} flip full={1 + 0.3 * sn(t, 1.7)} seed={0.5} />
          <Caravel t={t} x={1290 - sail * 0.8} y={890} s={0.8} flip full={1 + 0.3 * sn(t, 1.5, 0.3)} seed={0.2} />
          <Caravel t={t} x={850 - sail} y={970} s={1.0} flip full={1 + 0.3 * sn(t, 1.6, 0.6)} />
        </Layer>
        <Pop t={t} a={yr} b={asia - 0.25} x={420} y={210} s={170} c={GOLD} r={-3}>
          1492
        </Pop>
        <g transform={`translate(1400 380) scale(${inn})`}>
          <clipPath id="spy">
            <circle r={300} />
          </clipPath>
          <circle r={330} fill="url(#qBrass)" stroke={OUT} strokeWidth={7} />
          <g clipPath="url(#spy)">
            <rect x={-320} y={-320} width={640} height={640} fill="url(#qSky)" />
            <g transform={`translate(${sl * 760} 0)`}>
              <Pagoda />
            </g>
            <g transform={`translate(${-900 * (1 - sl)} 0)`}>
              <NewCoast t={t} />
            </g>
            <rect x={-320} y={104} width={640} height={240} fill="#4fb4d6" />
            {[...Array(12)].map((_, i) => (
              <path key={i} d={`M${-290 + rnd(i) * 560 + sn(t, 3, rnd(i)) * 16} ${124 + rnd(i * 3) * 160}h${30 + rnd(i * 5) * 50}`} stroke="#e8fbff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
            ))}
          </g>
          <circle r={302} fill="none" stroke={OUT} strokeWidth={6} />
          <path d="M-180 -200Q-90 -276 20 -270" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
        <Tag t={t} a={asia} b={mis - 0.1} x={1400} y={760} s={56} c={NAVY}>
          ASIA?
        </Tag>
      </Shot>
      <Shot t={t} a={C} b={D} d={0.25}>
        <Place id="harbour" v={vs} d={0.9} />
        <Shimmer t={t} y0={600} y1={1060} n={50} c="#ffffff" o={0.5} />
        <Layer v={vs}>
          <Caravel t={t} x={1090} y={980} s={2.35} full={1.1 + 0.2 * sn(t, 1.4)}>
            {FOODS.map(([k, c], i) => (
              <Food key={k} kind={k} t={t} x={-84 + i * 42} y={-62} s={0.27} mood={i === 2 ? 'laugh' : 'happy2'} lx={0.8} ly={-0.1} armL={i % 2 ? 24 : 150 + sn(t, 0.7, i * 0.2) * 16} armR={26} inR={<Case c={c} s={1.1} />} shadow={false} seed={i * 0.23} hat={k === 'potato'} />
            ))}
          </Caravel>
          {[...Array(9)].map((_, i) => (
            <path key={i} d={`M${640 + i * 110 + sn(t, 1.8, i * 0.2) * 12} ${1086 + sn(t, 1.3, i * 0.3) * 6}q40 -34 90 0`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.9} />
          ))}
        </Layer>
      </Shot>
      <Shot t={t} a={D} d={0.3}>
        <MapShot e={e2}>
          <Old n={2} o={0.55} />
          <Route w={WAYS.potato} p={pr(t, D + 0.05, D + 1.0, lin)} c="#a8662a" sea wide={10} head={<Boat s={1.3} />} />
          <Route w={WAYS.chilli} p={pr(t, D + 0.15, D + 1.0, lin)} c={CROP} sea wide={10} head={<Boat s={1.3} />} />
          <Route w={WAYS.india} p={pr(t, D + 1.0, LE(5) + 0.35, lin)} c={CROP} sea wide={10} head={<Boat s={1.5} />} />
        </MapShot>
      </Shot>
    </g>
  );
};
const Pagoda: React.FC = () => (
  <g stroke={OUT} strokeWidth={4.500} strokeLinejoin="round">
    <path d="M-150 110Q-60 60 0 62Q90 60 160 110Z" fill="#8fce7a" />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(0 ${70 - i * 56}) scale(${1 - i * 0.2})`}>
        <rect x={-34} y={-40} width={68} height={42} fill="#fff1dc" />
        <path d="M-70 -34Q-40 -46 -26 -64H26Q40 -46 70 -34Q0 -46 -70 -34Z" fill="#d8504a" />
      </g>
    ))}
    <path d="M0 -92V-124" strokeWidth={7} />
  </g>
);
const NewCoast: React.FC<{t: number}> = ({t}) => (
  <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d="M-900 130L-900 -110Q-560 -210 -360 -130Q-160 -190 0 -70Q160 -100 250 40Q300 90 380 130Z" fill="#8fd06c" />
    <path d="M-900 130L-900 40Q-400 20 -100 66Q160 60 380 130Z" fill="#f7e2ac" />
    {[[-210, -40, 1], [-120, 10, 0.8], [180, 40, 0.75]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.4, i * 0.3) * 3})`}>
        <path d="M-6 40Q4 -30 -4 -84L10 -86Q18 -20 12 40Z" fill="url(#qWood)" />
        {[-150, -110, -60, -20, 20].map((a) => (
          <path key={a} transform={`translate(2 -86) rotate(${a})`} d="M0 0Q46 -26 88 14Q46 8 0 0Z" fill="url(#qLeaf)" strokeWidth={4} />
        ))}
      </g>
    ))}
    <g transform={`translate(20 40) rotate(${-4 + sn(t, 1.9) * 2})`}>
      <rect x={-8} y={-60} width={16} height={130} fill="url(#qWood)" />
      <rect x={-118} y={-108} width={236} height={82} rx={9} fill="#fffaf0" />
      <text y={-50} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#c9352b" stroke="none">
        NOT ASIA
      </text>
    </g>
  </g>
);

/* 6  "So we were discovered!" "No. You were already dinner." ... for thousands of years. */
export const Spud: React.FC<{x: number; y: number; s?: number; c?: number; a?: number}> = ({x, y, s = 1, c = 0, a = 0}) => {
  const [m, l, d] = [
    ['#8d5aa8', '#c79ada', '#55306e'],
    ['#f2c14a', '#ffe9a0', '#8a5a10'],
    ['#d0564c', '#f2a08e', '#7a2420'],
  ][c % 3];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinecap="round">
      <path d="M-34 4Q-36 -24 -4 -26Q32 -28 36 0Q34 26 2 26Q-32 26 -34 4Z" fill={m} stroke={d} strokeWidth={4} />
      <path d="M-22 -4Q-16 -17 0 -18" stroke={l} strokeWidth={6} fill="none" />
      <g fill={d} opacity={0.6}>
        <circle cx={18} cy={-8} r={2.6} />
        <circle cx={6} cy={12} r={2.6} />
        <circle cx={-14} cy={10} r={2.2} />
        <circle cx={24} cy={8} r={2} />
      </g>
    </g>
  );
};
const ROOFS: [number, number, number][] = [
  [318, 398, 1],
  [588, 500, 0.8],
  [1562, 568, 0.7],
  [1742, 512, 0.9],
];
const Match: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d="M-130 -62H130V0H-130Z" fill="#f2c14a" />
    <path d="M-130 -62L-112 -80H148L130 -62ZM130 -62L148 -80V-18L130 0Z" fill="#ffe08a" />
    <rect x={-130} y={-22} width={260} height={16} fill="#8a4a2a" strokeWidth={3} />
    <circle cy={-42} r={14} fill="#ef4b3a" strokeWidth={3.500} />
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const dis = wd(6, 'discovered'),
    no = wd(6, 'No'),
    din = wd(6, 'dinner'),
    grow = wd(6, 'growing'),
    tho = wd(6, 'thousands'),
    B = wd(6, 'people') - 0.45,
    C = tho - 0.75;
  const va = knock(fly(t, [[L(6) - 0.4, 690, 560, 1.5], [dis + 0.6, 700, 550, 1.46], [no, 980, 540, 1.04], [din, 960, 550, 1.08], [B, 950, 560, 1.12]]), t, no + 0.42, 9);
  const off = pr(t, no + 0.05, no + 0.3, ei),
    fall = pr(t, no + 0.24, no + 0.42, ei),
    flag = pr(t, no + 0.5, no + 1.3);
  const vb = fly(t, [[B, 960, 500, 1.02], [C + 0.3, 990, 560, 1.14]], 0.6);
  const vc = fly(t, [[C, 1040, 640, 1.3], [LE(6) + 0.8, 1060, 620, 1.42]], 0.6);
  const yr = cl((t - grow) / (C - grow)) * 4;
  const lift = pr(t, grow - 0.5, grow + 0.3);
  const fx = 1080,
    fy = 1012,
    fg = 700,
    [hx, hy] = hand('farmer', fx, fy, fg, 640, 590);
  const gx = 960,
    gy = 1190,
    gg = 1080,
    [kx, ky] = hand('farmer', gx, gy, gg, 640, 560),
    up = pr(t, tho - 0.5, tho + 0.4);
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B}>
        <Hall v={va} blur top={830} behind={<Person t={t} id="point" x={mix(2300, 1500, pr(t, no - 0.55, no + 0.1, eo))} y={1470} gh={1180} feel={t > din ? 'warm' : 'doubt'} lx={-0.9} ly={0.5} gl={0.5} talk={(t > no - 0.1 && t < no + 0.5) || (t > din - 0.8 && t < din + 0.3) ? 1 : 0} />}>
          <Rays x={740} y={560} n={12} c="#fff6cf" o={0.5 * (1 - pr(t, no - 0.5, no))} a={t * 6} r={760} />
          <g transform={`translate(${off * -1500} 0)`}>
            <Match x={740} y={892} />
          </g>
          {t > din - 0.12 && (
            <g transform={`translate(740 ${mix(900, 896, 1)}) scale(${popIn(t, din - 0.12)})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
              <ellipse rx={290} ry={34} fill="url(#qSteel)" />
              <ellipse cy={-4} rx={216} ry={20} fill="#fbfeff" strokeWidth={3} />
            </g>
          )}
          <Food kind="potato" t={t} x={740} y={mix(814, 890, fall)} s={1.62} hat mood={t > din ? 'shock' : t > no ? 'worry' : 'happy2'} lx={t > no - 0.2 ? 0.9 : 0.2} ly={-0.4} a={t < no ? -5 : 0} armL={t < no ? 42 : 20} armR={mix(158, 60, flag)} inR={<Flag t={t} down={flag} />} />
          {t > din - 0.05 &&
            [-1, 1].map((d) => (
              <g key={d} transform={`translate(${740 + d * 360} ${mix(-200, 880, pr(t, din + (d > 0 ? 0.1 : 0), din + 0.3 + (d > 0 ? 0.1 : 0), ei))})`}>
                <Cutlery fork={d < 0} />
              </g>
            ))}
        </Hall>
      </Shot>
      <Shot t={t} a={B} b={C} d={0.5}>
        <Place id="andes" v={vb} d={1}>
          {ROOFS.map(([x, y, s], i) => (
            <Smoke key={i} t={t} x={x} y={y} s={s} seed={i * 1.7} />
          ))}
          <Year q={yr} />
          <ellipse cx={fx} cy={fy - 4} rx={250} ry={20} fill="#3a2410" opacity={0.28} />
          <Person t={t} id="farmer" x={fx} y={fy} gh={fg} feel="warm" lx={0.2} ly={0.4} sway={0.5} />
          {[...Array(11)].map((_, i) => {
            const a = grow - 0.4 + i * 0.22,
              q = pr(t, a, a + 0.4, eo);
            return q > 0 ? <Spud key={i} c={i} a={i * 50} s={0.95} x={mix(hx + 150, hx + 90 + ((i * 47) % 190), q)} y={mix(1070, 1000 - Math.floor(i / 4) * 26 - Math.sin(q * Math.PI) * 90, q)} /> : null;
          })}
          {lift > 0 && [0, 1, 2].map((i) => <Spud key={i} c={i} s={1} x={hx - 26 + i * 34} y={hy - 4 - (i === 1 ? 26 : 0) + (1 - lift) * 90} a={i * 40} />)}
        </Place>
      </Shot>
      <Shot t={t} a={C} d={0.4}>
        <Place id="andes" v={vc} d={0.9}>
          {ROOFS.map(([x, y, s], i) => (
            <Smoke key={i} t={t} x={x} y={y} s={s} seed={i * 1.7} />
          ))}
        </Place>
        <Layer v={vc}>
          <Glow x={kx + 20} y={ky - 90 * up} r={250} c="#fff6c0" o={0.8 * up} />
          <Person t={t} id="farmer" x={gx} y={gy} gh={gg} feel="warm" lx={0.5} ly={mix(0.7, 0.1, up)} sway={0.4} />
          <Spud c={0} s={1.7} x={kx + 14} y={ky + 2 - 14 * up} a={-12} />
          <g transform="translate(1540 1010)">
            <path d="M-330 40Q-200 -34 0 -30Q220 -34 420 60V300H-330Z" fill="#8a5a34" stroke={OUT} strokeWidth={5} />
            {[...Array(12)].map((_, i) => (
              <ellipse key={i} cx={-240 + rnd(i) * 560} cy={20 + rnd(i * 3) * 70} rx={12 + rnd(i * 5) * 16} ry={7} fill="#6d4426" opacity={0.7} />
            ))}
          </g>
          <Food kind="potato" t={t} x={1520} y={1000} s={0.86} hat={t < tho - 0.1} mood="calm" lx={-0.8} ly={-0.8} armR={t < tho - 0.1 ? 20 : mix(170, 62, pr(t, tho - 0.1, tho + 0.35))} armL={30} inR={t >= tho - 0.1 ? <g transform="scale(.85) rotate(20) translate(0 10)"><Cap /></g> : null} />
        </Layer>
        <Pop t={t} a={tho} x={960} y={150} s={92} c={GOLD}>
          THOUSANDS  OF  YEARS
        </Pop>
      </Shot>
    </g>
  );
};
/* the years run past: sun and seasons over the valley */
const Year: React.FC<{q: number}> = ({q}) => {
  const k = q % 1,
    on = q > 0 && q < 4;
  return on ? (
    <g>
      <Glow x={mix(-60, 1980, k)} y={330 - Math.sin(k * Math.PI) * 260} r={230} c="#fff2b0" />
      <circle cx={mix(-60, 1980, k)} cy={330 - Math.sin(k * Math.PI) * 260} r={46} fill="#fff6c8" />
      <rect x={-100} y={-60} width={2120} height={1260} fill={['#ffe27a', '#9fe07a', '#ffb45a', '#dcefff'][Math.floor(q) % 4]} opacity={0.2 * Math.sin(k * Math.PI)} />
    </g>
  ) : null;
};
const Flag: React.FC<{t: number; down: number}> = ({t, down}) => (
  <g transform={`rotate(${down * 124}) scale(${1 - down * 0.5})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 40V-190" strokeWidth={13} strokeLinecap="round" />
    <path d="M0 40V-190" stroke="#d99a5b" strokeWidth={6} strokeLinecap="round" />
    <path d={`M4 -186Q50 ${-206 + sn(t, 0.8) * 10} 90 -182T168 -184L160 -104Q110 ${-84 + sn(t, 0.8) * 10} 82 -104T4 -104Z`} fill="#ffd23a" />
    <text x={84} y={-128} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={NAVY} stroke="none">
      ME!
    </text>
  </g>
);
const Cutlery: React.FC<{fork?: boolean}> = ({fork}) => (
  <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={6} rx={30} ry={7} fill="#3a2410" opacity={0.2} stroke="none" />
    {fork ? <path d="M-10 0L-7 -170Q-34 -190 -34 -220V-290H-22V-226H-14V-290H-2H2H14V-226H22V-290H34V-220Q34 -190 7 -170L10 0Q0 10 -10 0Z" fill="url(#qSteel)" /> : <path d="M-10 0L-8 -140H-14V-290Q26 -270 24 -150L12 -140L10 0Q0 10 -10 0Z" fill="url(#qSteel)" />}
  </g>
);

/* 7  QUIET. She turns the page, and stops smiling ... Conquest walked in behind it. */
const S7: React.FC<T> = ({t}) => {
  const page = wd(7, 'page'),
    smi = wd(7, 'smiling'),
    shi = wd(7, 'ships'),
    pox = wd(7, 'Smallpox'),
    imm = wd(7, 'immunity'),
    fas = wd(7, 'faster'),
    com = wd(7, 'communities'),
    con = wd(7, 'Conquest'),
    B = shi - 0.35,
    C = pox + 2.1,
    D = wd(7, 'Whole') - 0.5;
  const va = fly(t, [[L(7) - 0.4, 1000, 640, 1.16], [B + 0.6, 1000, 610, 1.34]], 0.5);
  const vb = fly(t, [[B, 1080, 580, 1.12], [C + 0.7, 1040, 575, 1.15]], 0.4);
  const e = over(t, [[C, -90, 21, 2.5], [D + 0.7, -95, 21.500, 2.7]]);
  const vd = fly(t, [[D, 990, 560, 1.14], [LE(7) + 1, 985, 545, 1.08]], 0.3);
  const q = pr(t, smi - 0.25, smi + 0.35, lin),
    pg = pr(t, page - 0.35, page + 0.45);
  const fade = 1 - pr(t, con + 0.2, con + 1.8, lin),
    shade = pr(t, con - 0.1, con + 2.2, eio);
  const [vx, vy] = M(-96.300, 19.300);
  const spread = pr(t, fas - 0.4, D + 0.6);
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B + 0.4}>
        <Place id="maproom" v={va} d={1}>
          <WallMap id="w7">
            <Old n={3} />
          </WallMap>
          <BehindTable id="b7">
            <Person t={t} id="read" x={1010} y={1600} gh={1150} feel="calm" lx={-0.4} ly={0.8} gl={0.35} o={1 - q} />
            <Person t={t} id="quiet" x={1060} y={1600} gh={1150} feel="sad" lx={0} ly={0.15} o={q} sway={0.3} />
          </BehindTable>
          <g transform="translate(830 966) scale(1.05 .95)">
            <Folder s={1.1} />
            {pg > 0 && pg < 1 && <path d={`M0 -26Q${70 * Math.cos(pg * Math.PI)} ${-62 - 60 * Math.sin(pg * Math.PI)} ${150 * Math.cos(pg * Math.PI)} ${-30 - 90 * Math.sin(pg * Math.PI)}L${150 * Math.cos(pg * Math.PI)} ${6 - 90 * Math.sin(pg * Math.PI)}Q${70 * Math.cos(pg * Math.PI)} ${-26 - 60 * Math.sin(pg * Math.PI)} 0 10Z`} fill="#fffdf4" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />}
          </g>
          <g transform="translate(1290 996) scale(.3 .2)" opacity={q}>
            <Specs />
          </g>
        </Place>
      </Shot>
      <Shot t={t} a={B} b={C + 0.4} d={0.7}>
        <West v={vb} />
        <rect width={1920} height={1080} fill="#ffffff" opacity={0.34} />
        <Layer v={vb}>
          <Caravel t={t * 0.7} x={760 - (t - B) * 14} y={700} s={0.36} flip full={0.7} o={0.92} />
        </Layer>
        <text x={960} y={330} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={104} fill={NAVY} opacity={pr(t, pox, pox + 0.5, lin) * (1 - pr(t, C - 0.1, C + 0.4, lin))}>
          Smallpox
        </text>
      </Shot>
      <Shot t={t} a={C} b={D + 0.4} d={0.7}>
        <MapShot
          e={e}
          plain
          under={
            <g clipPath="url(#ld)">
              {[[0, 0, 1], [-60, 26, 0.95], [-110, -30, 0.9], [-26, -70, 0.8], [40, 36, 0.8], [90, 60, 0.7], [-160, -90, 0.8]].map(([dx, dy, k], i) => {
                const p = i === 0 ? pr(t, imm - 0.3, imm + 1.2) * 0.45 + spread * 0.55 : cl(spread * 1.7 - i * 0.13);
                return <circle key={i} cx={vx + dx} cy={vy + dy} r={(i ? 96 : 110) * k * p} fill="url(#qStain)" />;
              })}
            </g>
          }
        >
          <defs>
            <clipPath id="ld">
              <path d={LAND} />
            </clipPath>
            <radialGradient id="qStain">
              <stop offset="0" stopColor="#8a6fc0" stopOpacity=".8" />
              <stop offset=".6" stopColor="#a48fd0" stopOpacity=".6" />
              <stop offset="1" stopColor="#b9a8dc" stopOpacity="0" />
            </radialGradient>
          </defs>
          <Route w={[[-74.300, 24], [-82, 23.500], [-90, 22.500], [-95.800, 19.300]]} p={mix(0.55, 1, pr(t, C, imm - 0.2, lin))} head={<g transform="scale(-1 1)"><Boat s={0.62} /></g>} c={SEA} sea wide={5} />
          <Route w={[[-96.200, 19.200], [-97.400, 19.400], [-98.900, 19.500]]} p={pr(t, fas + 0.2, D + 1, lin) * 0.6} c={NAVY} wide={5} />
          <Name t={t} a={fas - 0.2} x={vx + 22} y={vy - 22} s={19} anchor="start">
            soldiers
          </Name>
          <Name t={t} a={imm} x={vx - 92} y={vy - 62} s={23} c="#5a3f94">
            smallpox
          </Name>
        </MapShot>
      </Shot>
      <Shot t={t} a={D} d={0.7}>
        <Place id="andes" v={vd} d={1}>
          {ROOFS.map(([x, y, s], i) => (
            <Smoke key={i} t={t} x={x} y={y} s={s} seed={i * 1.7} stop={com + [0, 0.9, 1.3, 0.4][i]} />
          ))}
          <rect x={-100} y={-60} width={2120} height={1260} fill="#ffffff" opacity={0.3 * pr(t, com, con + 1.5, lin)} />
          <g opacity={fade}>
            <ellipse cx={1080} cy={1046} rx={130} ry={15} fill="#3a2410" opacity={0.25} />
            <Person t={t} id="stands" x={1080} y={1034} gh={700} feel="calm" lx={0} ly={0} sway={0.2} />
          </g>
          {/* the shadow of masts and flags, without signs */}
          <g fill="#34507a" opacity={0.36 * shade} transform={`translate(${mix(700, 0, shade)} 0) skewX(-38)`}>
            {[[1240, 660], [1480, 620], [1720, 650], [1960, 610], [2200, 660]].map(([x, y], i) => (
              <g key={i}>
                <path d={`M${x} 1200V${y}h16V1200Z`} />
                <path d={`M${x + 16} ${y + 6}h150l-40 44l40 44h-150Z`} />
              </g>
            ))}
            <path d="M1100 1200V1040H2600V1200Z" />
          </g>
        </Place>
      </Shot>
    </g>
  );
};

/* 8  QUIET. The silver ... Little by little, the centre of world trade moved west. */
const S8: React.FC<T> = ({t}) => {
  const min = wd(8, 'mines'),
    peru = wd(8, 'Peru'),
    mex = wd(8, 'Mexico'),
    eur = wd(8, 'Europe'),
    paid = wd(8, 'paid'),
    asia = wd(8, 'Asia'),
    lit = wd(8, 'Little'),
    cen = wd(8, 'centre'),
    west = wd(8, 'west'),
    B = peru - 0.5,
    C = lit + 0.25;
  const va = fly(t, [[L(8) - 0.4, 520, 430, 1.5], [B + 0.7, 540, 400, 1.6]], 0.3);
  const e = over(t, [[B, -72, 6, 1.1], [eur - 0.2, -58, 12, 1.0], [paid + 0.4, 5, 8, 0.82], [C + 0.4, 25, 8, 0.8]]);
  const vc = fly(t, [[C, 965, 590, 1.12], [LE(8) + 0.9, 950, 605, 1.27]], 0.4);
  const mv = pr(t, cen - 0.3, west + 0.15, eio);
  const bk = pr(t, asia, C + 0.7, lin),
    way = along([...WAYS.china].reverse().concat([...WAYS.india].reverse()) as [number, number][], bk);
  const a0 = M(95, 30),
    a1 = M(4, 47);
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B + 0.4}>
        <Place id="andes" v={va} d={1}>
          <rect x={-100} y={-60} width={2120} height={1260} fill="#ffffff" opacity={0.2} />
          <Mine t={t} from={min - 1.5} />
        </Place>
      </Shot>
      <Shot t={t} a={B} b={C + 0.4} d={0.7}>
        <MapShot
          e={e}
          under={
            <g>
              <Glow x={M(-74, -13)[0]} y={M(0, -13)[1]} r={150} c="#8fb0c8" o={pr(t, peru - 0.1, peru + 0.7)} />
              <Glow x={M(-102, 23)[0]} y={M(0, 23)[1]} r={130} c="#8fb0c8" o={pr(t, mex - 0.1, mex + 0.7)} />
            </g>
          }
        >
          <Route w={WAYS.potato} p={pr(t, peru + 0.5, eur + 0.4, lin)} c="#7d95a6" sea wide={11} head={<Boat s={1.3} />} />
          <Route w={WAYS.chilli} p={pr(t, mex + 0.2, eur + 0.4, lin)} c="#7d95a6" sea wide={11} head={<Boat s={1.3} />} />
          <Route w={WAYS.india} p={pr(t, eur + 0.5, paid + 0.6, lin)} c="#7d95a6" sea wide={11} head={<Boat s={1.5} />} />
          <Route w={WAYS.china} p={pr(t, paid + 0.6, asia - 0.1, lin)} c="#7d95a6" sea wide={11} head={<Boat s={1.5} />} />
          {bk > 0 && (
            <g transform={`translate(${way.x} ${way.y - 34}) scale(1.35)`}>
              <g transform="translate(-46 0)">
                <Bale />
              </g>
              <g transform="translate(48 6) scale(.8)">
                <Sack />
              </g>
            </g>
          )}
          <Name t={t} a={peru} o={1 - pr(t, paid - 0.6, paid)} x={M(-60, 0)[0]} y={M(0, -8)[1]} s={62}>
            Peru
          </Name>
          <Name t={t} a={mex} o={1 - pr(t, paid - 0.6, paid)} x={M(-104, 0)[0]} y={M(0, 31)[1]} s={62}>
            Mexico
          </Name>
          <Name t={t} a={eur} x={M(14, 0)[0]} y={M(0, 50)[1]} s={74}>
            Europe
          </Name>
          <Name t={t} a={asia} x={M(92, 0)[0]} y={M(0, 47)[1]} s={74}>
            Asia
          </Name>
        </MapShot>
      </Shot>
      <Shot t={t} a={C} d={0.7}>
        <Place id="maproom" v={vc} d={1}>
          <WallMap id="w8">
            <Old n={3} o={0.4} />
            <path d={`M${a0[0]} ${a0[1]}L${mix(a0[0], a1[0], mv)} ${mix(a0[1], a1[1], mv)}`} stroke="#d99100" strokeWidth={16} strokeDasharray="4 34" strokeLinecap="round" />
            <Glow x={mix(a0[0], a1[0], mv)} y={mix(a0[1], a1[1], mv)} r={330} c="#ffd23a" o={0.95} />
            <g transform={`translate(${mix(a0[0], a1[0], mv)} ${mix(a0[1], a1[1], mv)})`}>
              <circle cy={8} r={72} fill="#7a4c10" />
              <circle r={72} fill="url(#qBrass)" stroke={OUT} strokeWidth={8} />
              <circle r={50} fill="none" stroke="#fff0b0" strokeWidth={8} />
            </g>
            <Name t={t} a={cen - 0.2} x={mix(a0[0], a1[0], mv)} y={mix(a0[1], a1[1], mv) - 124} s={92}>
              centre of trade
            </Name>
          </WallMap>
          <Food kind="potato" t={t * 0.5} x={600} y={1002} s={0.5} mood="worry" lx={0.8} ly={-0.6} still />
        </Place>
      </Shot>
    </g>
  );
};
/* a mine in the mountain: small lamps go in and do not come out */
const Mine: React.FC<{t: number; from: number}> = ({t, from}) => {
  const P: [number, number][] = [[900, 640], [760, 560], [640, 520], [700, 470], [560, 436], [505, 418]];
  const seg = P.slice(1).map((b, i) => Math.hypot(b[0] - P[i][0], b[1] - P[i][1])),
    all = seg.reduce((m, n) => m + n, 0);
  const pos = (q: number): [number, number] => {
    let l = q * all;
    for (let i = 0; i < seg.length; i++) {
      if (l <= seg[i]) return [mix(P[i][0], P[i + 1][0], l / seg[i]), mix(P[i][1], P[i + 1][1], l / seg[i])];
      l -= seg[i];
    }
    return P[P.length - 1];
  };
  return (
    <g>
      <path d={'M' + P.map((q) => q.join(' ')).join('L')} stroke="#c9a37a" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.9} />
      <g transform="translate(496 424) scale(.86)" stroke={OUT} strokeWidth={5} strokeLinejoin="round">
        <path d="M-74 14Q-84 -20 -62 -44Q-52 -92 -6 -96Q44 -100 58 -52Q82 -26 72 14Z" fill="#a08d84" strokeWidth={4} />
        <path d="M-60 -20l14 -10M-34 -80l16 6M30 -82l14 12M60 -24l-12 -8" stroke="#7d6b64" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M-36 14V-34Q-34 -66 0 -68Q34 -66 36 -34V14Z" fill="#4b4150" />
        <path d="M-38 14V-38M38 14V-38M-42 -40Q0 -84 42 -40" stroke={OUT} strokeWidth={15} fill="none" strokeLinecap="round" />
        <path d="M-38 14V-38M38 14V-38M-42 -40Q0 -84 42 -40" stroke="#b9814a" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
      {[...Array(15)].map((_, i) => {
        const q = 0.16 * (t - from) + 0.62 - i * 0.075;
        if (q < 0 || q > 1) return null;
        const [x, y] = pos(q),
          o = cl((1 - q) * 14);
        return (
          <g key={i} opacity={o}>
            <path d={`M${x - 6} ${y}L${x - 5} ${y - 15 + sn(t, 0.7, i * 0.3)}Q${x} ${y - 21} ${x + 5} ${y - 15}L${x + 6} ${y}Z`} fill="#56607e" />
            <circle cx={x} cy={y - 23} r={5} fill="#56607e" />
            <Glow x={x - 11} y={y - 14} r={26} c="#ffcf6a" o={0.9} />
            <circle cx={x - 11} cy={y - 14} r={4} fill="#fff0b0" stroke="#8a5a10" strokeWidth={1.600} />
          </g>
        );
      })}
    </g>
  );
};

/* the green field and the cottage of lines 9 and 10: the same table, bowls and plants in both */
const ROWS: [number, number, number][][] = [
  [[520, 1052, 0.9], [650, 1024, 0.86], [780, 1000, 0.8], [905, 978, 0.74], [1020, 958, 0.68], [1125, 942, 0.62], [1215, 930, 0.56]],
  [[830, 1078, 1], [980, 1046, 0.94], [1120, 1012, 0.86], [1245, 982, 0.78], [1355, 960, 0.7], [1450, 948, 0.62]],
  [[1180, 1088, 1.04], [1330, 1050, 0.96], [1460, 1010, 0.86], [1580, 978, 0.76], [1685, 962, 0.66]],
  [[1530, 1088, 1.04], [1670, 1048, 0.94], [1790, 1010, 0.82], [1890, 988, 0.72]],
];
const Plant: React.FC<{t: number; x: number; y: number; s: number; ill?: number; fall?: number; seed: number}> = ({t, x, y, s, ill = 0, fall = 0, seed}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 - fall * 0.5)}) rotate(${fall * (seed % 2 ? 78 : -76)})`}>
    <path d="M0 6Q-3 -30 0 -66M0 -10Q-26 -30 -40 -50M0 -10Q26 -30 42 -48" stroke={mixc('#3f7d33', '#7a5a38', ill)} strokeWidth={6} fill="none" strokeLinecap="round" />
    {[[-44, -50, -40], [44, -50, 40], [-26, -26, -70], [28, -24, 70], [-20, -72, -18], [22, -74, 18], [0, -88, 0], [-46, -24, -90], [48, -22, 90]].map(([a, b, r], i) => (
      <path key={i} transform={`translate(${a} ${b + ill * 7}) rotate(${r + sn(t, 3, seed * 0.13 + i * 0.1) * 4 * (1 - ill)})`} d="M0 20Q-20 6 -14 -12Q-8 -26 0 -30Q8 -26 14 -12Q20 6 0 20Z" fill={mixc(i % 2 ? '#6fbf4a' : '#4f9f3c', i % 2 ? '#a08a62' : '#8a7350', ill)} stroke={mixc('#2c6b2a', '#5e4a30', ill)} strokeWidth={3.500} />
    ))}
    {ill > 0 && ill < 1.01 && [[-40, -52], [40, -46], [-6, -84], [22, -66], [-24, -34]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={8 * cl(ill * 2)} ry={6 * cl(ill * 2)} fill="#5c4326" opacity={0.75} />)}
    {[[-8, -100], [26, -88], [-34, -72]].map(([a, b], i) => (
      <g key={i} transform={`translate(${a} ${b}) scale(${1 - cl(ill * 1.6)})`}>
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} transform={`rotate(${r})`} cy={-8} rx={5.500} ry={8} fill="#fff" stroke="#b9a8cc" strokeWidth={1.600} />
        ))}
        <circle r={4} fill="#ffd23a" />
      </g>
    ))}
  </g>
);
const Bowl: React.FC<{x: number; y: number; t: number; full: number}> = ({x, y, t, full}) => (
  <g transform={`translate(${x} ${y})`} stroke={OUT} strokeWidth={3.500} strokeLinejoin="round">
    {full > 0 && (
      <g opacity={cl(full)}>
        {[[-13, -18], [12, -18], [0, -27]].map(([a, b], i) => (
          <ellipse key={i} cx={a} cy={b} rx={13} ry={10} fill="#efc67e" />
        ))}
        <path d={`M-8 -42q6 -9 0 -18M8 -42q6 -9 0 -18`} transform={`translate(${sn(t, 1.9, x) * 3} 0)`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    )}
    <path d="M-32 -16Q-30 8 -12 10H12Q30 8 32 -16Q0 -6 -32 -16Z" fill="#7fb0c8" />
    <ellipse cy={-16} rx={32} ry={7} fill={full > 0.5 ? 'none' : '#dfeef4'} />
  </g>
);
const FieldTable: React.FC<{x: number; y: number; t: number; full: number}> = ({x, y, t, full}) => (
  <g transform={`translate(${x} ${y})`} stroke={OUT} strokeWidth={4.500} strokeLinejoin="round">
    <ellipse cx={6} cy={6} rx={240} ry={18} fill="#2f4a1c" opacity={0.25} stroke="none" />
    <path d="M-196 -100H-174V4H-190ZM174 -100H196L190 4H174ZM-120 -100H-102V-10H-116ZM102 -100H120L116 -10H102Z" fill="url(#qWood)" />
    <path d="M-190 -140H190L222 -104H-222Z" fill="#e0ab6c" />
    <rect x={-222} y={-104} width={444} height={18} fill="url(#qWood)" />
    {[-138, -46, 46, 138].map((a) => (
      <Bowl key={a} x={a} y={-124} t={t} full={full} />
    ))}
  </g>
);
const Boots: React.FC<{x: number; y: number; s: number; c: string}> = ({x, y, s, c}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={4} strokeLinejoin="round">
    {[-20, 12].map((d) => (
      <path key={d} d={`M${d - 10} -52H${d + 12}V-22Q${d + 32} -18 ${d + 32} 0H${d - 10}Z`} fill={c} />
    ))}
    <path d="M-30 -44H-8M2 -44H24" stroke="#fff3dc" strokeWidth={5} />
  </g>
);
const FieldWide: React.FC<{t: number; v: View; full?: number; plants?: boolean; stop?: number; pale?: number; children?: any}> = ({t, v, full = 1, plants = true, stop, pale = 0, children}) => (
  <Place id="field" v={v} d={1}>
    <rect x={-100} y={-60} width={2120} height={1260} fill="#ffffff" opacity={pale} />
    <Smoke t={t} x={1508} y={408} s={1.15} stop={stop} />
    <FieldTable x={985} y={905} t={t} full={full} />
    {plants && ROWS.map((r, j) => r.map(([x, y, s], i) => <Plant key={j + '-' + i} t={t} x={x} y={y} s={s * 0.82} seed={i + j * 7} />)).reverse()}
    {children}
  </Place>
);

/* 9  QUIET. "I did some good" ... "And in Ireland?" ... The potato looks at the floor. */
const S9: React.FC<T> = ({t}) => {
  const good = wd(9, 'good'),
    bet = wd(9, 'better'),
    lon = wd(9, 'longer'),
    ire = wd(9, 'Ireland'),
    flo = wd(9, 'floor'),
    B = wd(9, 'And', 1) > lon ? wd(9, 'And', 1) - 0.4 : ire - 0.75,
    C = flo - 1.35;
  const va = fly(t, [[L(9) - 0.4, 470, 760, 1.5], [good + 0.6, 520, 740, 1.46], [bet - 0.4, 1110, 640, 1.16], [bet + 0.15, 1100, 640, 1.18], [lon - 0.35, 760, 720, 1.42], [B + 0.5, 750, 715, 1.44]], 0.5);
  const vb = fly(t, [[B, 1080, 560, 1.12], [C + 0.5, 1060, 556, 1.18]], 0.5);
  const vc = fly(t, [[C, 900, 560, 1.16], [flo - 0.1, 860, 590, 1.24], [LE(9) + 0.8, 800, 760, 1.42]], 0.4);
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B + 0.3}>
        <FieldWide t={t} v={va} full={pr(t, bet - 0.5, bet + 0.2)} pale={0.08}>
          {[[272, 0], [358, 1], [444, 2], [530, 3], [612, 4], [694, 5]].map(([x, i]) => {
            const a = i < 4 ? lon - 0.75 + i * 0.12 : lon - 0.2 + (i - 4) * 0.25,
              p = pr(t, a, a + 0.5);
            return p > 0 ? (
              <g key={i} opacity={p}>
                <Boots x={x} y={[846, 846, 846, 832, 818, 814][i]} s={[1.05, 0.72, 0.95, 0.6, 0.85, 0.66][i]} c={['#8a5a34', '#c0574a', '#5e7d94', '#d99a3c', '#6f8a4e', '#8a6aa0'][i]} />
              </g>
            ) : null;
          })}
          <Food kind="potato" t={t * 0.6} x={166} y={858} s={0.62} mood="calm" lx={0.8} ly={-0.1} still />
        </FieldWide>
      </Shot>
      <Shot t={t} a={B} b={C + 0.3} d={0.6}>
        <Hall v={vb} blur top={820} behind={<Person t={t} id="ask" x={1470} y={1450} gh={1180} feel="soft" lx={-0.8} ly={0.5} gl={0.2} sway={0.4} />}>
          <Food kind="potato" t={t * 0.6} x={420} y={874} s={0.95} mood="worry" lx={0.8} ly={-0.3} still />
        </Hall>
        <g opacity={pr(t, ire - 0.35, ire + 0.2, lin)}>
          <g transform="translate(860 420)">
            <Card lon={-7.7} lat={53.500} z={3.6} id="c9" title="IRELAND" s={1.1}>
              <circle cx={M(-8, 0)[0]} cy={M(0, 53.300)[1]} r={5} fill="#3f8f35" stroke="#fffdf4" strokeWidth={2} />
            </Card>
          </g>
        </g>
      </Shot>
      <Shot t={t} a={C} d={0.3}>
        <Hall v={vc} blur top={820} behind={<Person t={t} id="quiet" x={1330} y={1450} gh={1180} feel="sad" lx={-0.6} ly={0.4} gl={0.1} sway={0.2} />}>
          <Food kind="potato" t={t * 0.6} x={700} y={876} s={1.15} mood="worry" lx={t > flo - 0.7 ? 0 : 0.7} ly={mix(-0.4, 1, pr(t, flo - 0.8, flo - 0.1))} still a={-3 * pr(t, flo - 0.8, flo)} />
        </Hall>
      </Shot>
    </g>
  );
};

/* 10  QUIET. Nobody on screen. */
const S10: React.FC<T> = ({t}) => {
  const dis = wd(10, 'disease'),
    des = wd(10, 'destroyed'),
    pso = wd(10, 'poorest'),
    noth = wd(10, 'nothing'),
    sta = wd(10, 'starved'),
    B = pso - 0.5,
    C = wd(10, 'Hundreds') - 0.35;
  const va = fly(t, [[L(10) - 0.4, 1080, 880, 1.6], [B + 0.6, 1330, 850, 1.5]], 0.3);
  const vc = fly(t, [[C, 1000, 600, 1.1], [LE(10) + 1.2, 1010, 575, 1.03]], 0.3);
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B + 0.4}>
        <Place id="field" v={va} d={1}>
          <rect x={-100} y={-60} width={2120} height={1260} fill="#ffffff" opacity={0.12 + 0.1 * pr(t, dis, B)} />
          <Smoke t={t} x={1508} y={408} s={1.15} />
          {ROWS.map((r, j) =>
            r.map(([x, y, s], i) => {
              const d = (r.length - i) * 0.12 + (3 - j) * 0.26,
                ill = pr(t, dis - 0.6 + d * 0.5, dis + 0.5 + d * 0.6),
                f = pr(t, des - 0.1 + d, des + 0.8 + d);
              return <Plant key={j + '-' + i} t={t} x={x} y={y} s={s} seed={i + j * 7} ill={ill} fall={f} />;
            }),
          ).reverse()}
        </Place>
      </Shot>
      <Shot t={t} a={B} b={C + 0.4} d={0.7}>
        <TopTable t={t} k={t - B} full={1 - pr(t, noth - 1.5, noth + 0.1)} />
      </Shot>
      <Shot t={t} a={C} d={0.8}>
        <FieldWide t={t} v={vc} full={0} plants={false} stop={sta - 0.4} pale={0.2 + 0.1 * pr(t, sta, LE(10), lin)}>
          {ROWS.map((r, j) => r.map(([x, y, s], i) => <Plant key={j + '-' + i} t={t} x={x} y={y + 4} s={s * 0.66} seed={i + j * 7} ill={1} fall={1} />)).reverse()}
        </FieldWide>
      </Shot>
    </g>
  );
};
/* the table of the field, from above */
const TopTable: React.FC<{t: number; k: number; full: number}> = ({t, k, full}) => (
  <g transform={`translate(960 540) scale(${1.02 + k * 0.012}) rotate(${-2 + k * 0.3}) translate(-960 -540)`}>
    <rect x={-300} y={-300} width={2600} height={1700} fill="#eac18a" />
    {[...Array(8)].map((_, i) => (
      <g key={i}>
        <rect x={-300} y={-160 + i * 190} width={2600} height={186} fill={['#efca97', '#e6b97e', '#ecc48c'][i % 3]} />
        <path d={`M-300 ${-162 + i * 190}H2300`} stroke="#a87440" strokeWidth={5} />
        <path d={`M${120 + rnd(i) * 700} ${-70 + i * 190}q160 -26 340 4t420 -8`} stroke="#cf9a5c" strokeWidth={4} fill="none" opacity={0.7} />
      </g>
    ))}
    <path d="M-300 -300H900L200 1400H-300Z" fill="#fffbe8" opacity={0.28} />
    {[[430, 300], [1490, 300], [430, 800], [1490, 800]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`} stroke={OUT}>
        <ellipse cx={16} cy={24} rx={196} ry={190} fill="#7a4a1c" opacity={0.2} stroke="none" />
        <circle r={186} fill="#7fb0c8" strokeWidth={7} />
        <circle r={152} fill="#e6f2f7" strokeWidth={5} />
        <path d="M-120 -60Q-86 -116 -30 -130" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" />
        <g opacity={full}>
          {[[-46, -20], [42, -40], [6, 48]].map(([a, b], j) => (
            <g key={j} transform={`translate(${a} ${b}) rotate(${j * 50 + i * 20})`}>
              <ellipse rx={56} ry={44} fill="url(#qPotato)" strokeWidth={5} />
              <circle cx={14} cy={6} r={4} fill="#8a5a2a" stroke="none" />
            </g>
          ))}
        </g>
        <g transform="translate(236 0)" strokeWidth={5} strokeLinejoin="round">
          <path d="M-9 120V-40Q-34 -70 -26 -112Q0 -146 26 -112Q34 -70 9 -40V120Q0 132 -9 120Z" fill="#c58a52" />
        </g>
      </g>
    ))}
  </g>
);

/* 11  "But I still have my shape" ... probably came to India with travellers from Persia and Central Asia. "Even my corners?" */
const S11: React.FC<T> = ({t}) => {
  const pie = wd(11, 'pieces'),
    sha = wd(11, 'shape'),
    fil = wd(11, 'Filled'),
    pro = wd(11, 'probably'),
    ind = wd(11, 'India'),
    per = wd(11, 'Persia'),
    cen = wd(11, 'Central'),
    cor = wd(11, 'corners'),
    B = wd(11, 'officer') - 0.45,
    C = fil - 0.3,
    D = ind - 0.35,
    E = wd(11, 'Even') - 0.4;
  const va = fly(t, [[L(11) - 0.4, 960, 620, 1.12], [pie, 960, 580, 1.2], [sha - 0.2, 960, 560, 1.12], [B + 0.3, 960, 550, 1.16]]);
  const draw = pr(t, sha - 0.35, sha + 0.75, eio);
  const vb = fly(t, [[B, 1250, 640, 1.32], [C + 0.5, 1180, 620, 1.36]]);
  const vc = fly(t, [[C, 1160, 612, 1.18], [D + 0.4, 1240, 614, 1.21]]);
  const tx = kf(t, [[C - 0.2, 1010], [D + 0.6, 1560]], lin),
    [hx, hy] = hand('trader', tx, 990, 660, 330, 20);
  const e = over(t, [[D, 77, 29.500, 3.0], [per, 66, 35, 2.5], [E + 0.6, 66, 34.500, 2.55]]);
  const ve = fly(t, [[E, 960, 700, 1.18], [cor, 960, 720, 1.4], [LE(11) + 0.8, 960, 715, 1.46]]);
  const put = (d: number) => pr(t, cor - 0.45 + d, cor - 0.1 + d, eo);
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B}>
        <Hall v={va} blur top={850}>
          <Crumbs x={960} y={912} n={26} w={900} />
          <Piece k="left" x={560} y={842} a={-96} s={1.75} id="p11l" />
          <Piece k="right" x={1400} y={842} a={82} s={1.75} id="p11r" />
          <Samosa t={t} x={960} y={900} s={1.8} mood={t > sha ? 'happy2' : t > sha - 1.4 ? 'calm' : 'worry'} lx={t > sha - 0.4 && t < sha + 0.8 ? Math.cos(draw * 6.3) * 0.8 : 0.1} ly={t > sha - 0.4 && t < sha + 0.8 ? -0.6 : 0.1} pale={1} crack={3} shine={0.1} top={[14 + sn(t, 2.3) * 2, -14, 9 + sn(t, 2.3) * 2]} left={null} right={null} clip armL={24} armR={t > sha - 0.5 ? 60 + 100 * Math.sin(draw * Math.PI) : 24} id="s11" />
          {draw > 0 && (
            <g>
              <path d="M960 280L1330 868H590Z" fill="none" stroke="#fff" strokeWidth={26} strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 2`} />
              <path d="M960 280L1330 868H590Z" fill="none" stroke={GOLD} strokeWidth={14} strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 2`} />
              {draw >= 1 && <Sparks t={t} n={7} x={600} y={300} w={720} h={520} c="#fff" r={24} />}
            </g>
          )}
        </Hall>
      </Shot>
      <Shot t={t} a={B} b={C} d={0.3}>
        <Place id="maproom" v={vb} d={1}>
          <WallMap id="w11">
            <Old n={3} o={0.6} />
          </WallMap>
          <BehindTable id="b11">
            <Person t={t} id="read" x={1440} y={1600} gh={1150} feel="doubt" lx={-0.5} ly={0.6} gl={0.7} />
          </BehindTable>
          <g transform="translate(1186 836) rotate(-9) scale(1 .92)">
            <Form s={0.5} />
          </g>
          <Samosa t={t} x={860} y={1010} s={0.6} mood="worry" lx={0.8} ly={-0.5} pale={1} crack={3} shine={0.1} top={[14, -14, 9]} left={null} right={null} clip id="s11b" />
          <Crumbs x={860} y={1012} n={9} w={240} />
        </Place>
      </Shot>
      <Shot t={t} a={C} b={D} d={0.4}>
        <Place id="desert" v={vc} d={1}>
          <ellipse cx={tx} cy={990} rx={130} ry={13} fill="#7a4a1c" opacity={0.25} />
          <Person t={t} id="trader" x={tx} y={990 - Math.abs(sn(t, 1.2)) * 6} gh={660} feel="warm" lx={0.4} a={sn(t, 1.2) * 1.2} />
          {/* a tray of small golden pastries, carried on the head */}
          <g transform={`translate(${hx + 4} ${hy + 14 - Math.abs(sn(t, 1.2)) * 6}) rotate(${sn(t, 1.2) * 2})`}>
            {[-88, -44, 0, 44, 88].map((q, i) => (
              <Samosa key={q} t={t} x={q} y={-8} s={0.2} arms={false} legs={false} shadow={false} still face={i === 3} mood="sly" lx={0.4} shine={1} id={'tr' + i} />
            ))}
            <path d="M-136 -10H136L116 12H-116Z" fill="url(#qBrass)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          </g>
        </Place>
        <Motes t={t} n={20} c="#fff0c8" vx={-50} vy={3} o={0.6} />
        <Pop t={t} a={pro} b={D + 0.1} x={500} y={230} s={104} c={GOLD} r={-3}>
          PROBABLY
        </Pop>
      </Shot>
      <Shot t={t} a={D} b={E} d={0.35}>
        <MapShot e={e}>
          <Band p={pr(t, D + 0.3, cen + 0.5)} />
          <Name t={t} a={ind - 0.1} x={M(78, 0)[0]} y={M(0, 22)[1]} s={38}>
            India
          </Name>
          <Name t={t} a={per} x={M(54, 0)[0]} y={M(0, 31)[1]} s={38}>
            Persia
          </Name>
          <Name t={t} a={cen} x={M(65, 0)[0]} y={M(0, 43.500)[1]} s={38}>
            Central Asia
          </Name>
        </MapShot>
        <Tag t={t} a={D + 0.2} x={960} y={112} s={54} c="#b3541e">
          probably this way
        </Tag>
      </Shot>
      <Shot t={t} a={E} d={0.3}>
        <Hall v={ve} blur top={850} d={0.6}>
          <Samosa t={t} x={960} y={892} s={1.25} mood="worry" lx={0} ly={0.7} pale={1} crack={3} shine={0.1} top={[14, -14, 9]} left={null} right={null} clip armL={92} armR={92} id="s11e" />
          <g transform={`translate(0 ${(1 - put(0)) * -260})`} opacity={cl(put(0) * 3)}>
            <Piece k="left" x={690} y={856} a={0} s={1.25} id="q11l" />
          </g>
          <g transform={`translate(0 ${(1 - put(0.3)) * -260})`} opacity={cl(put(0.3) * 3)}>
            <Piece k="right" x={1230} y={856} a={0} s={1.25} id="q11r" />
          </g>
          <Crumbs x={960} y={926} n={18} w={820} />
        </Hall>
      </Shot>
    </g>
  );
};
/* the samosa's way: a wide soft band, not a line, because nobody knows it exactly */
const Band: React.FC<{p: number}> = ({p}) => {
  const a = along(WAYS.samosa, p);
  return p <= 0 ? null : (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={a.d} stroke="#ffcf5a" strokeWidth={92} opacity={0.35} />
      <path d={a.d} stroke="#ffb52e" strokeWidth={56} opacity={0.45} />
      <path d={a.d} stroke="#fff3c0" strokeWidth={18} opacity={0.7} />
      <g transform={`translate(${a.x} ${a.y + 14})`}>
        <Samosa t={0} x={0} y={0} s={0.14} arms={false} legs={false} face={false} shadow={false} still shine={1} id="bnd" />
      </g>
    </g>
  );
};

/* 12  Her own lunch. Noodles ... Historians are not sure. She closes the box again, very slowly. */
const noodle = (k: number, w: number, ph: number) => {
  let d = 'M0 0';
  for (let i = 1; i <= 120; i++) d += `L${((i / 120) * k).toFixed(1)} ${(Math.sin((i / 120) * k * 0.045 + ph) * w * Math.min(1, i / 18, (121 - i) / 14)).toFixed(1)}`;
  return d;
};
/** her lunch box: 340 wide, its foot at 0,0; open 0..1 */
const Lunch: React.FC<{open: number; s?: number; id: string}> = ({open, s = 1, id}) => (
  <g transform={`scale(${s})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={6} rx={196} ry={16} fill="#7a5a30" opacity={0.22} stroke="none" />
    {open > 0.02 && (
      <g transform={`translate(0 -106) scale(1 ${open})`}>
        <path d="M-166 0L-150 -148Q-148 -164 -130 -164H130Q148 -164 150 -148L166 0Z" fill="#2f9fb0" />
        <path d="M-140 -10L-128 -138H128L140 -10Z" fill="#bfe8ee" strokeWidth={3} />
      </g>
    )}
    {open > 0.15 && (
      <g>
        <clipPath id={id}>
          <rect x={-162} y={-220} width={324} height={126} />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <path d="M-152 -90Q-140 -150 -60 -152Q0 -172 66 -152Q142 -146 152 -90Z" fill="#f6d27a" />
          {[...Array(15)].map((_, i) => (
            <path key={i} d={`M${-140 + i * 17} -90q${10 + rnd(i) * 26} ${-44 - rnd(i * 3) * 30} ${34 + rnd(i * 5) * 30} -14t34 6`} stroke={i % 2 ? '#d99a35' : '#ffe9a8'} strokeWidth={8} fill="none" strokeLinecap="round" />
          ))}
          <path d="M-92 -132Q-60 -160 0 -156Q70 -162 96 -128Q70 -104 34 -118Q0 -98 -34 -116Q-70 -106 -92 -132Z" fill="#e5482f" strokeWidth={4} />
          <path d="M-66 -136Q-40 -148 -10 -146" stroke="#ff9d7d" strokeWidth={7} fill="none" strokeLinecap="round" />
          <circle cx={36} cy={-134} r={8} fill="#5cb63a" strokeWidth={3} />
          <circle cx={-20} cy={-128} r={7} fill="#5cb63a" strokeWidth={3} />
        </g>
      </g>
    )}
    <path d="M-168 -100H168L156 -8Q154 0 140 0H-140Q-154 0 -156 -8Z" fill="#46b3c4" />
    <path d="M-150 -76L-144 -28" stroke="#c8f0f5" strokeWidth={9} strokeLinecap="round" />
    <rect x={-176} y={-112} width={352} height={20} rx={9} fill="#2f9fb0" />
    {open < 0.98 && <rect x={-176} y={-112 - 22 * (1 - open)} width={352} height={24} rx={10} fill="#2f9fb0" opacity={open < 0.06 ? 1 : 0} />}
    <rect x={-22} y={-100} width={44} height={26} rx={6} fill="#ffd23a" />
  </g>
);
const Fork: React.FC<{turn: number; food?: boolean}> = ({turn, food}) => (
  <g stroke={OUT} strokeWidth={4} strokeLinejoin="round">
    <path d="M-7 -250L-5 -70Q-24 -56 -24 -34V10H-14V-30H-6V10H6V-30H14V10H24V-34Q24 -56 5 -70L7 -250Q0 -262 -7 -250Z" fill="url(#qSteel)" />
    {food && (
      <g>
        <ellipse cy={2} rx={46} ry={36} fill="#f6d27a" />
        {[-20, -8, 4, 16].map((y, i) => (
          <path key={y} d={`M${-42 + Math.sin(turn + i) * 4} ${y}Q0 ${y + 18 + Math.cos(turn + i) * 8} ${42 + Math.sin(turn + i) * 4} ${y}`} stroke={i % 2 ? '#d99a35' : '#fff0bc'} strokeWidth={7} fill="none" strokeLinecap="round" />
        ))}
        <path d="M-26 -22Q0 -34 28 -20Q10 -8 -26 -22Z" fill="#e5482f" strokeWidth={3} />
      </g>
    )}
  </g>
);
const S12: React.FC<T> = ({t}) => {
  const lun = wd(12, 'lunch'),
    noo = wd(12, 'Noodles'),
    sau = wd(12, 'sauce'),
    tom = wd(12, 'Tomato', 2),
    chi = wd(12, 'Chilli', 2),
    n2 = wd(12, 'noodles', 2),
    chn = wd(12, 'China'),
    not = wd(12, 'not'),
    clo = wd(12, 'closes'),
    slow = wd(12, 'slowly'),
    B = noo - 0.15,
    C = tom - 0.45,
    D = n2 - 0.1,
    E = clo - 1.05;
  const open = pr(t, lun - 0.35, lun + 0.35, back);
  const va = fly(t, [[L(12) - 0.4, 1050, 560, 1.08], [lun - 0.6, 1060, 555, 1.12], [B + 0.3, 960, 610, 1.4]]);
  const vb = fly(t, [[B, 960, 580, 1.0], [sau, 960, 560, 1.12], [C + 0.3, 960, 560, 1.15]]);
  const vc = fly(t, [[C, 960, 560, 1.06], [D + 0.3, 960, 560, 1.12]]);
  const e = over(t, [[D, 95, 34, 2.0], [chn, 80, 33, 1.7], [not, 60, 34, 1.46], [E + 0.4, 60, 34, 1.5]]);
  const ve = fly(t, [[E, 1000, 570, 1.02], [slow + 0.6, 960, 560, 1.08]]);
  const lid = 1 - pr(t, clo - 0.2, slow + 0.35, eio);
  const [cx, cy] = M(103, 36),
    [sx, sy] = M(14, 37.500),
    nl = pr(t, D + 0.1, not - 0.35);
  const [fx, fy] = hand('lunch', 1230, 1440, 1180, 74, 146),
    [ex, ey] = hand('lunch', 1180, 1440, 1180, 74, 146);
  const knot = pr(t, not - 0.1, not + 0.7);
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B}>
        <Hall v={va} seven={150} behind={<Person t={t} id="lunch" x={1230} y={1440} gh={1180} feel={open > 0.5 ? 'joy' : 'warm'} lx={-0.4} ly={0.8} gl={0.35} />}>
          <g transform={`translate(${fx} ${fy + 60}) rotate(24) scale(.55)`}>
            <Fork turn={0} />
          </g>
          {open > 0.1 && <Glow x={880} y={690} r={330 * open} c="#fff3b0" o={0.8} />}
          <g transform="translate(880 868)">
            <Lunch open={open} id="l12" />
          </g>
          <Samosa t={t} x={420} y={866} s={0.8} mood="calm" lx={0.8} ly={-0.1} pale={1} crack={3} shine={0.1} top={[14, -14, 9]} left={null} right={null} clip id="s12" />
          <Crumbs x={420} y={872} n={12} w={330} />
        </Hall>
        <Steam t={t} a={lun} b={B + 1} x={860} y={650} s={0.9} />
      </Shot>
      <Shot t={t} a={B} b={C} d={0.25}>
        <Hall v={vb} blur top={870}>
          <g transform="translate(960 960)">
            <Lunch open={1} s={2.5} id="l12b" />
          </g>
          <g transform={`translate(${1130 + sn(t, 2.4) * 10} ${560 - 100 * pr(t, sau, C + 0.2)}) rotate(${10 + sn(t, 1.2) * 3}) scale(1.25)`}>
            <path d={`M-10 30Q-20 110 ${-60 + sn(t, 1.1) * 10} 170M10 30Q10 110 -20 176`} stroke={OUT} strokeWidth={15} fill="none" />
            <path d={`M-10 30Q-20 110 ${-60 + sn(t, 1.1) * 10} 170M10 30Q10 110 -20 176`} stroke="#f6d27a" strokeWidth={9} fill="none" />
            <Fork turn={t * 9} food />
          </g>
        </Hall>
        <Steam t={t} a={B - 0.8} b={C + 1} x={840} y={760} s={1.5} n={20} />
      </Shot>
      <Shot t={t} a={C} b={D} d={0.25}>
        <Hall v={vc} blur top={850}>
          <g transform="translate(960 930)">
            <Lunch open={1} s={1.45} id="l12c" />
          </g>
          <Food kind="chilli" t={t} x={250} y={916} s={1.1} mood="happy2" lx={0.9} armR={t > chi ? 150 + sn(t, 0.5) * 18 : 24} />
          <Food kind="tomato" t={t} x={mix(960, 610, pr(t, tom - 0.2, tom + 0.2))} y={920 - Math.sin(pr(t, tom - 0.2, tom + 0.2) * Math.PI) * 240} s={1.1 * popIn(t, tom - 0.2)} mood="happy2" lx={0.4} ly={-0.6} armR={140} />
          <Food kind="chilli" t={t} x={mix(960, 1330, pr(t, chi - 0.2, chi + 0.2))} y={920 - Math.sin(pr(t, chi - 0.2, chi + 0.2) * Math.PI) * 240} s={1.15 * popIn(t, chi - 0.2)} mood="happy2" lx={-0.9} ly={-0.1} armL={150 + sn(t, 0.5, 0.4) * 18} />
          <g transform={`translate(620 330) rotate(${-3 + sn(t, 4)})`}>
            <Card lon={-82} lat={11} z={0.5} id="c12a" title="AMERICA" open={popIn(t, tom + 0.1)} s={1.02}>
              <Pin t={t} a={tom + 0.3} x={M(-79, 0)[0]} y={M(0, -5)[1]} s={2} />
            </Card>
          </g>
          <g transform={`translate(1330 330) rotate(${3 + sn(t, 4, 0.4)})`}>
            <Card lon={-82} lat={11} z={0.5} id="c12b" title="AMERICA" open={popIn(t, chi + 0.1)} s={1.02}>
              <Pin t={t} a={chi + 0.3} x={M(-97.400, 0)[0]} y={M(0, 18.500)[1]} s={2} c="#3f9c36" />
            </Card>
          </g>
        </Hall>
      </Shot>
      <Shot t={t} a={D} b={E} d={0.3}>
        <MapShot e={e}>
          <g transform={`translate(${cx} ${cy}) rotate(${(Math.atan2(sy - cy, sx - cx) * 180) / Math.PI})`} strokeLinecap="round" fill="none" opacity={1 - cl(knot * 2.5)}>
            <path d={noodle((cx - sx) * nl + 1, 26, t * 2)} stroke={OUT} strokeWidth={23} />
            <path d={noodle((cx - sx) * nl + 1, 26, t * 2)} stroke="#f6d27a" strokeWidth={15} />
            <path d={noodle((cx - sx) * nl + 1, 26, t * 2)} stroke="#fff3c8" strokeWidth={4} />
          </g>
          {knot > 0 && (
            <g transform={`translate(${(cx + sx) / 2 + 10} ${cy - 10})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
              {[[OUT, 23], ['#f6d27a', 15], ['#fff3c8', 4]].map(([c, w]) => (
                <g key={c} stroke={c as string} strokeWidth={w as number}>
                  <path d={`M-430 ${sn(t, 1.5) * 8}Q-300 -40 -200 10Q-120 50 -90 -60Q-86 -170 10 -172Q104 -168 98 -84Q92 -26 20 6Q2 18 0 62`} pathLength={1} strokeDasharray={`${knot} 2`} />
                  <path d={`M430 ${-sn(t, 1.5) * 8}Q300 60 190 60Q90 44 0 62`} pathLength={1} strokeDasharray={`${knot} 2`} />
                </g>
              ))}
              <circle cy={122} r={17 * pr(t, not + 0.5, not + 0.8, back)} fill="#f6d27a" stroke={OUT} strokeWidth={5} />
            </g>
          )}
          <Name t={t} a={chn} x={cx + 4} y={cy + 86} s={52}>
            China?
          </Name>
          <Name t={t} a={not - 0.45} x={sx} y={sy + 92} s={52}>
            Italy?
          </Name>
        </MapShot>
      </Shot>
      <Shot t={t} a={E} d={0.3}>
        <Hall v={ve} seven={1720} behind={<Person t={t} id="lunch" x={1180} y={1440} gh={1180} feel="doubt" lx={-0.6} ly={0.9} gl={0.8} />}>
          <g transform={`translate(${ex} ${ey + 60}) rotate(24) scale(.55)`}>
            <Fork turn={0} />
          </g>
          {/* the last noodle gets in just in time */}
          {lid > 0.05 && (
            <g transform={`translate(${710} 762) scale(-1 1)`} fill="none" strokeLinecap="round">
              <path d={noodle(210 * pr(lid, 0.05, 1, lin) + 2, 14, t * 3)} stroke={OUT} strokeWidth={15} />
              <path d={noodle(210 * pr(lid, 0.05, 1, lin) + 2, 14, t * 3)} stroke="#f6d27a" strokeWidth={9} />
            </g>
          )}
          <g transform="translate(860 868)">
            <Lunch open={lid} id="l12e" />
          </g>
          {(
            [
              ['tea', 186, 0.64],
              ['nut', 300, 0.7],
              ['maize', 398, 0.72],
              ['tomato', 505, 0.72],
            ] as [Kind, number, number][]
          ).map(([k, x, s], i) => (
            <Food key={k} kind={k} t={t} x={x} y={866} s={s} mood={i % 2 ? 'shock' : 'calm'} lx={0.9} ly={-0.1} a={13 * (1 - lid) + 3} seed={i * 0.2} />
          ))}
        </Hall>
      </Shot>
    </g>
  );
};

/* 13  If she says no, half of the kitchen has to leave the country. And Italy will have to give back the tomatoes. */
const S13: React.FC<T> = ({t}) => {
  const no = wd(13, 'no'),
    half = wd(13, 'half'),
    ita = wd(13, 'Italy'),
    giv = wd(13, 'give'),
    tom = wd(13, 'tomatoes'),
    B = half - 0.45,
    C = ita - 0.5;
  const va = fly(t, [[L(13) - 0.4, 960, 560, 1.06], [no + 0.5, 965, 555, 1.12], [B + 0.3, 970, 555, 1.14]]);
  const vb = fly(t, [[B, 860, 600, 1.12], [C + 0.4, 1010, 590, 1.05]]);
  const vc = fly(t, [[C, 960, 800, 1.5], [LE(13) + 0.8, 1010, 790, 1.44]]);
  const [hx, hy] = hand('ask', 1390, 1440, 1180, 78, 352);
  const go = pr(t, giv - 0.05, giv + 0.45),
    out = pr(t, giv + 0.4, tom + 1.1, lin);
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B}>
        <Hall v={va} seven={150} behind={<Person t={t} id="ask" x={1390} y={1440} gh={1180} feel="doubt" lx={-0.6} ly={0.3} gl={0.55} />}>
          <g transform={`translate(${hx} ${hy - 8}) rotate(${sn(t, 1.7) * 3})`}>
            <Stamper s={1.05} />
            <g transform="translate(0 -33)">
              <Txt x={0} y={11} s={26} c={OUT}>
                NO
              </Txt>
            </g>
          </g>
          <Samosa t={t} x={560} y={872} s={1.35} mood="worry" lx={0.9} ly={-0.5} pale={1} crack={3} shine={0.1} top={[14, -14, 9]} left={null} right={null} clip id="s13" />
          <Piece k="left" x={330} y={846} a={-96} s={1.3} id="p13l" />
          <Piece k="right" x={790} y={846} a={82} s={1.3} id="p13r" />
          <Crumbs x={560} y={884} n={18} w={620} />
        </Hall>
        <g transform={`translate(${960 + (hx - va.cx) * va.z} 190) scale(${popIn(t, no - 0.05)})`}>
          <g transform="rotate(-7)">
            <Print lines={['NO?']} s={1.1} />
          </g>
        </g>
      </Shot>
      <Shot t={t} a={B} b={C} d={0.3}>
        <Place id="kitchen" v={vb} d={1}>
          {FIVE.map(([k, , , jx, jy], i) => (
            <JarOf key={k} k={k} x={jx} y={jy} t={t} left={1 - pr(t, half + i * 0.12, half + 0.35 + i * 0.12)} />
          ))}
          {/* two rows march to the door */}
          {[0, 1].map((row) =>
            [...Array(row ? 11 : 12)].map((_, i) => {
              const k = FIVE[(i + row * 2) % 5][0],
                x = 1500 - i * 170 + (t - half) * 250 + row * 60;
              return x < -120 || x > 2060 ? null : <Food key={row + '-' + i} kind={k} t={t} x={x} y={(row ? 1040 : 962) + cl((x - 1640) / 280) * (row ? 70 : 90)} s={row ? 0.72 : 0.58} walk={t * 1.9 + i * 0.37} mood={['worry', 'calm', 'happy2', 'sly', 'shock'][(i * 3 + row) % 5] as any} lx={0.9} inR={<Case c={FOODS[(i + row) % 5][1]} s={0.95} />} seed={i * 0.17} />;
            }),
          )}
          <g transform="translate(1310 262)">
            <Food kind="pepper" t={t} x={0} y={0} s={0.72} mood="sly" lx={-0.6} ly={0.6} armL={30} armR={30} />
            <g transform="translate(96 -58) rotate(4)">
              <rect x={-54} y={-34} width={150} height={62} rx={6} fill="#fffdf4" stroke={OUT} strokeWidth={3.500} />
              <Txt x={21} y={6} s={23} c={NAVY}>
                MALABAR
              </Txt>
            </g>
          </g>
        </Place>
      </Shot>
      <Shot t={t} a={C} d={0.3}>
        <Place id="kitchen" v={vc} d={1}>
          <g transform="translate(640 985)">
            <Pizza red={1 - go} t={t} sad={t > giv + 0.6} />
          </g>
          <g transform="translate(1180 985)">
            <Pasta red={1 - go} t={t} sad={t > giv + 0.6} />
          </g>
          {go > 0 &&
            [0, 1, 2, 3].map((i) => {
              const x0 = i < 2 ? 560 + i * 160 : 1100 + (i - 2) * 160,
                x = mix(x0, x0 + 760, out);
              return <Food key={i} kind="tomato" t={t} x={x} y={mix(960, 1062, pr(t, giv, giv + 0.4, back))} s={0.5 * (0.3 + 0.7 * go)} walk={out > 0 ? t * 2 + i * 0.3 : undefined} mood={i === 1 ? 'happy2' : 'calm'} lx={i % 2 ? -0.7 : 0.7} seed={i * 0.3} a={out > 0 ? 0 : 14 * Math.sin(pr(t, giv + 0.1, giv + 0.45) * Math.PI)} inR={<Case c="#3f8fb5" s={0.9} />} />;
            })}
          <Pop t={t} a={ita} b={giv + 0.3} x={960} y={560} s={88} c="#fff">
            ITALY
          </Pop>
        </Place>
      </Shot>
    </g>
  );
};
const PlateFace: React.FC<{t: number; y: number; sad: boolean; look: number}> = ({t, y, sad, look}) => (
  <g transform={`translate(0 ${y})`} stroke={OUT} strokeLinecap="round">
    {[-1, 1].map((d) => (
      <g key={d}>
        <ellipse cx={d * 34} rx={15} ry={17} fill="#fff" strokeWidth={4} />
        <circle cx={d * 34 + look * 7} cy={2} r={7} fill={OUT} stroke="none" />
      </g>
    ))}
    <path d={sad ? 'M-18 40Q0 26 18 40' : 'M-20 32Q0 48 20 32'} strokeWidth={6} fill="none" transform={`translate(0 ${sn(t, 2) * 1})`} />
  </g>
);
const Pizza: React.FC<{red: number; t: number; sad: boolean}> = ({red, t, sad}) => (
  <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={6} rx={214} ry={24} fill="#7a5a30" opacity={0.25} stroke="none" />
    <g transform="translate(0 -110)">
      <ellipse rx={196} ry={112} fill="#e9b266" />
      <ellipse rx={164} ry={88} fill="#fbeec6" strokeWidth={3.500} />
      <ellipse rx={164} ry={88} fill="#e5482f" opacity={red} strokeWidth={3.500} />
      {[[-96, -30], [90, -36], [-70, 46], [84, 42], [0, -62]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={30} ry={18} fill="#fffaf0" strokeWidth={3} />
      ))}
      <path d="M-120 14q16 -20 30 0q-14 14 -30 0M110 6q16 -20 30 0q-14 14 -30 0" fill="#5cb63a" strokeWidth={3} />
      <PlateFace t={t} y={-6} sad={sad} look={sad ? 1 : 0.2} />
    </g>
  </g>
);
const Pasta: React.FC<{red: number; t: number; sad: boolean}> = ({red, t, sad}) => (
  <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={6} rx={190} ry={22} fill="#7a5a30" opacity={0.25} stroke="none" />
    <path d="M-150 -118Q-150 -196 -40 -204Q60 -216 120 -176Q158 -150 150 -118Z" fill="#fbe3a0" />
    {[...Array(9)].map((_, i) => (
      <path key={i} d={`M${-132 + i * 28} -118q${8 + rnd(i) * 20} ${-50 - rnd(i * 3) * 24} ${38} -10`} stroke={i % 2 ? '#dcae56' : '#fff6d4'} strokeWidth={8} fill="none" strokeLinecap="round" />
    ))}
    <path d="M-84 -176Q-40 -216 20 -206Q86 -202 92 -164Q50 -140 10 -158Q-40 -138 -84 -176Z" fill="#e5482f" opacity={red} strokeWidth={4} />
    <path d="M-176 -124H176Q170 -20 86 -4H-86Q-170 -20 -176 -124Z" fill="url(#qCup)" />
    <path d="M-170 -100H170" stroke="#3a74b8" strokeWidth={7} />
    <PlateFace t={t} y={-68} sad={sad} look={sad ? -1 : 0.2} />
  </g>
);

/* 14  Planes and phones. But more than four thousand years ago, ships already sailed between the Indus valley and West Asia. */
const S14: React.FC<T> = ({t}) => {
  const pla = wd(14, 'planes'),
    pho = wd(14, 'phones'),
    but = wd(14, 'But'),
    fou = wd(14, 'four'),
    shp = wd(14, 'ships'),
    ind = wd(14, 'Indus'),
    asia = wd(14, 'Asia'),
    swa = wd(14, 'swapping'),
    B = pla - 0.35,
    C = but - 0.15,
    D = shp - 0.35,
    E = ind - 0.75,
    F = wd(14, 'We', 2) - 0.35;
  const va = fly(t, [[L(14) - 0.4, 1000, 540, 1.08], [B + 0.3, 960, 500, 1.2]]);
  const [hx, hy] = hand('girl', 960, 1500, 1260, 474, 176);
  const vb = fly(t, [[B, 620, 330, 1.5], [C + 0.3, 760, 330, 1.42]]);
  const vc = fly(t, [[C, 960, 380, 1.3], [fou, 900, 540, 1.1], [D + 0.3, 880, 560, 1.12]]);
  const vd = fly(t, [[D, 860, 580, 1.18], [E + 0.5, 800, 580, 1.28]]);
  const e = over(t, [[E, 64, 24.500, 3.4], [asia, 57, 26, 3.3], [F + 0.5, 56, 26.500, 3.4]]);
  const vf = fly(t, [[F, 380, 800, 1.56], [swa + 1, 400, 800, 1.6]]);
  const near = pr(t, F + 0.3, swa + 0.35);
  const reb = t - C;
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B}>
        <Place id="kitchen_blur" v={va} d={0.5} />
        <Layer v={va}>
          <Person t={t} id="girl" x={960} y={1500} gh={1260} feel="joy" lx={0.6} ly={0} talk={1} />
          <g transform={`translate(${hx} ${hy}) rotate(8)`}>
            <Phone />
          </g>
          {[0, 1, 2].map((i) => {
            const q = (t * 0.8 + i / 3) % 1;
            return <path key={i} d={`M${hx + 60 + q * 150} ${hy - 80 - q * 60}q${40 + q * 40} ${70 + q * 50} 0 ${150 + q * 110}`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />;
          })}
        </Layer>
      </Shot>
      <Shot t={t} a={B} b={C} d={0.25}>
        <Place id="harbour" v={vb} d={1} />
        <g transform={`translate(${mix(-260, 1500, pr(t, B, C + 0.7, lin))} ${mix(640, 420, pr(t, B, C + 0.7, lin))}) rotate(-7)`}>
          <path d="M-1900 14H-210" stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.75} />
          <Plane s={1.7} />
        </g>
        {t > pho - 0.1 && (
          <g transform={`translate(1500 330) scale(${popIn(t, pho - 0.1)}) rotate(${sn(t, 0.3) * 5})`}>
            <Phone s={1.8} />
            {[-1, 1].map((d) => [0, 1].map((i) => <path key={d + '-' + i} d={`M${d * (100 + i * 40)} ${-50 - i * 22}q${d * (24 + i * 10)} ${50 + i * 22} 0 ${100 + i * 44}`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.95 - i * 0.3} />))}
          </g>
        )}
      </Shot>
      <Shot t={t} a={C} b={D} d={0.2}>
        <West v={vc} />
        <Layer v={vc}>
          {/* the film runs backwards: plane, steamer, sails */}
          <g transform={`translate(${1500 - reb * 1300} ${250}) scale(1 1)`}>
            <Plane s={1.2} />
          </g>
          <g opacity={pr(t, C + 0.3, C + 0.5, lin)}>
            <Steamer t={t} x={940 - (reb - 0.3) * 620} y={720} />
          </g>
          <g opacity={pr(t, C + 1.05, C + 1.25, lin)}>
            <Caravel t={t} x={980 - (reb - 1.05) * 420} y={880} s={0.9} />
          </g>
        </Layer>
        <Streaks2 t={t} />
      </Shot>
      <Pop t={t} a={fou - 0.1} b={E + 0.1} x={960} y={190} s={92} c={GOLD}>
        4,000+  YEARS  AGO
      </Pop>
      <Shot t={t} a={D} b={E} d={0.3}>
        <West v={vd} />
        <Shimmer t={t} y0={640} y1={1060} n={44} c="#ffffff" o={0.5} x1={1300} />
        <Layer v={vd}>
          <ReedBoat t={t} x={960 - (t - D) * 130} y={890} s={1.3} flip />
        </Layer>
      </Shot>
      {t > D && t < E + 0.3 && (
        <Pop t={t} a={fou - 0.1} b={E + 0.1} x={960} y={190} s={92} c={GOLD}>
          4,000+  YEARS  AGO
        </Pop>
      )}
      <Shot t={t} a={E} b={F} d={0.35}>
        <MapShot e={e}>
          <Glow x={M(69, 0)[0]} y={M(0, 27)[1]} r={70} c="#ffcf5a" o={pr(t, ind - 0.2, ind + 0.3)} />
          <Glow x={M(46, 0)[0]} y={M(0, 32)[1]} r={70} c="#ffcf5a" o={pr(t, asia - 0.2, asia + 0.3)} />
          <Route w={WAYS.indus} p={pr(t, E + 0.2, asia + 0.35, lin)} c="#b3541e" sea wide={5} head={<Boat s={0.62} />} />
          <Name t={t} a={ind - 0.1} x={M(70, 0)[0]} y={M(0, 29)[1]} s={27}>
            Indus valley
          </Name>
          <Name t={t} a={asia - 0.3} x={M(41, 0)[0]} y={M(0, 34)[1]} s={27}>
            West Asia
          </Name>
        </MapShot>
      </Shot>
      <Shot t={t} a={F} d={0.35}>
        <Place id="harbour" v={vf} d={1}>
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d < 0 ? mix(196, 258, near) : mix(480, 424, near)} ${768 - Math.abs(Math.sin(near * 9.4)) * 9}) scale(.78)`}>
              <Basket t={t} bread={d < 0} glad={t > swa - 0.1} />
            </g>
          ))}
          {/* bread one way, dates the other */}
          {t > swa - 0.1 &&
            [0, 1].map((d) => {
              const q = (t - swa + 0.1 + d * 0.42) / 0.84,
                f = q % 1;
              return q < d * 0.5 ? null : (
                <g key={d} transform={`translate(${d ? mix(424, 258, f) : mix(258, 424, f)} ${696 - Math.sin(f * Math.PI) * 84}) rotate(${f * 360 * (d ? -1 : 1)}) scale(.78)`} stroke={OUT} strokeWidth={4.500}>
                  {d ? <ellipse rx={20} ry={15} fill="#8a4a24" /> : <ellipse rx={42} ry={23} fill="#f0c27a" />}
                </g>
              );
            })}
        </Place>
      </Shot>
    </g>
  );
};
const Phone: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <rect x={-36} y={-70} width={72} height={140} rx={14} fill="#dfe9f0" />
    <rect x={-28} y={-58} width={56} height={112} rx={6} fill="#7fd0f0" strokeWidth={3} />
    <circle cy={-14} r={17} fill="#fff" strokeWidth={3} />
    <path d="M-7 -20q7 14 15 12" fill="none" strokeWidth={5} strokeLinecap="round" />
    <circle cx={-13} cy={34} r={8} fill="#ef4b3a" strokeWidth={2} />
    <circle cx={13} cy={34} r={8} fill="#4fc06a" strokeWidth={2} />
  </g>
);
const Plane: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} stroke={NAVY} strokeWidth={4.500} strokeLinejoin="round">
    <path d="M-20 -10L-70 -74H-44L36 -12Z" fill="#c9dbe6" />
    <path d="M-128 -10L-150 -66H-122L-92 -16Z" fill="#ef6a55" />
    <path d="M-134 -8Q-120 -26 -60 -28H70Q124 -26 140 2Q124 22 70 22H-60Q-116 18 -134 -8Z" fill="#fff" />
    <path d="M-120 2Q-60 12 60 10L136 6Q122 22 70 22H-60Q-104 20 -120 2Z" fill="#d5e4ec" stroke="none" />
    {[-60, -36, -12, 12, 36, 60].map((x) => (
      <circle key={x} cx={x} cy={-9} r={6} fill="#7fc3e6" strokeWidth={2.500} />
    ))}
    <path d="M98 -18Q114 -16 122 -8H98Z" fill="#7fc3e6" strokeWidth={3} />
    <path d="M-10 8L-74 72H-44L44 12Z" fill="#e4eef4" />
    <path d="M-120 0L-150 24H-128L-96 6Z" fill="#e4eef4" />
  </g>
);
const Steamer: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.8) * 5})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <Smoke t={t} x={-20} y={-196} s={0.8} o={0.7} />
    <rect x={-46} y={-196} width={44} height={100} fill="#ef6a55" />
    <rect x={36} y={-180} width={40} height={90} fill="#ef6a55" />
    <path d="M-110 -100H130V-50H-110Z" fill="#fff" />
    {[-86, -50, -14, 22, 58, 94].map((q) => (
      <circle key={q} cx={q} cy={-76} r={8} fill="#7fc3e6" strokeWidth={3} />
    ))}
    <path d="M-220 -56H240L200 34H-180Z" fill="#3f6f92" />
    <path d="M-198 -6H216" stroke="#fff" strokeWidth={7} />
    <path d="M-200 36q26 -18 52 0t52 0t52 0t52 0t52 0t52 0t52 0" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" />
  </g>
);
/* pale lines that rush to the left: time running backwards */
const Streaks2: React.FC<{t: number}> = ({t}) => (
  <g fill="#fff" opacity={0.55}>
    {[...Array(16)].map((_, i) => {
      const w = 200 + rnd(i) * 380,
        x = 2300 - ((rnd(i * 5) * 2800 + t * (2200 + 900 * rnd(i * 3))) % 2800);
      return <rect key={i} x={x} y={60 + rnd(i * 7) * 960} width={w} height={5 + rnd(i * 2) * 5} rx={5} />;
    })}
  </g>
);
const Basket: React.FC<{t: number; bread: boolean; glad: boolean}> = ({t, bread, glad}) => (
  <g stroke={OUT} strokeWidth={4.500} strokeLinejoin="round">
    <ellipse cy={4} rx={92} ry={12} fill="#5a4a30" opacity={0.25} stroke="none" />
    {bread ? (
      <g>
        {[[-34, -78, -14], [34, -80, 12], [0, -98, 0]].map(([x, y, a], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
            <ellipse rx={46} ry={24} fill="#f0c27a" />
            <path d="M-20 -6q8 -8 16 0M8 -8q8 -8 16 0" stroke="#a86a2a" fill="none" strokeWidth={4} />
          </g>
        ))}
      </g>
    ) : (
      <g>
        {[[-46, -72], [-16, -76], [16, -76], [46, -72], [-32, -94], [0, -98], [32, -94]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={19} ry={14} fill={i % 2 ? '#8a4a24' : '#a35c30'} />
        ))}
      </g>
    )}
    <path d="M-86 -66H86Q80 -12 58 0H-58Q-80 -12 -86 -66Z" fill="url(#qReed)" />
    <path d="M-82 -44Q0 -32 82 -44M-74 -20Q0 -8 74 -20" stroke="#8a5e22" strokeWidth={4} fill="none" />
    <rect x={-92} y={-74} width={184} height={16} rx={8} fill="#e9c678" />
    <g transform="translate(0 -36)" strokeLinecap="round">
      {[-1, 1].map((d) => (glad ? <path key={d} d={`M${d * 22 - 9} 3q9 -11 18 0`} fill="none" strokeWidth={5} /> : <circle key={d} cx={d * 22 + (bread ? 3 : -3)} cy={0} r={6} fill={OUT} stroke="none" />))}
      <path d={`M-11 13Q0 ${glad ? 26 : 19} 11 13`} fill="none" strokeWidth={5} transform={`translate(0 ${sn(t, 2) * 0.6})`} />
    </g>
  </g>
);

/* 15  Thump. Made in India. Then she adds a line, by hand. Ingredients: the whole world. */
const S15: React.FC<T> = ({t}) => {
  const whe = wd(15, 'where'),
    up = wd(15, 'up'),
    th = wd(15, 'Thump'),
    made = wd(15, 'Made'),
    adds = wd(15, 'adds'),
    han = wd(15, 'hand'),
    ing = wd(15, 'Ingredients'),
    who = wd(15, 'whole'),
    B = th - 0.12,
    C = made - 0.12,
    D = adds - 0.45,
    E = han + 0.3,
    F = who + 0.28;
  const va = fly(t, [[L(15) - 0.4, 640, 600, 1.35], [whe + 0.9, 700, 590, 1.28], [up - 0.5, 1000, 540, 1.08], [B, 1010, 530, 1.14]]);
  const raise = pr(t, up - 0.7, up + 0.2, back);
  const px = 1240,
    py = 1440 + 90 * (1 - raise),
    [sx, sy] = hand('stamp', px, py, 1180, 106, 60);
  const vb = knock(fly(t, [[B, 960, 600, 1.06], [th + 0.1, 960, 600, 1.12], [C + 0.4, 960, 600, 1.13]]), t, th, 34, 0.6);
  const tx = 1185,
    ty = 1308,
    [fx, fy] = hand('thump', tx, ty, 1180, 82, 690);
  const hop = t > th ? Math.abs(Math.sin((t - th) * 9)) * Math.exp(-(t - th) * 3.4) * 90 : 0;
  const vc = {z: kf(t, [[C, 1.12], [made + 0.5, 1], [D + 0.4, 1.03]]), y: 0};
  const write = pr(t, ing - 0.35, who + 0.12, lin);
  const vf = fly(t, [[F, 960, 640, 1.3], [L(16) + 0.5, 960, 540, 1.04]]);
  const join = pr(t, F + 0.45, F + 0.95, back);
  const paper = (
    <g>
      <rect x={-300} y={-300} width={2600} height={1700} fill="url(#qSlab)" />
      <path d="M-100 200q300 60 520 -20t600 60t700 -40M200 1000q400 -90 700 20t900 -30" stroke="#d9c6a4" strokeWidth={5} fill="none" />
    </g>
  );
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B}>
        <Hall v={va} seven={130} behind={
          <g>
            <Rays x={sx} y={sy} n={14} c="#fff3b8" o={0.6 * raise} a={t * 8} r={900} />
            <g transform={`translate(${sx + 8} ${sy - 112}) rotate(176)`}>
              <Stamper s={1.05} />
            </g>
            <Person t={t} id="stamp" x={px} y={py} gh={1180} feel={raise > 0.5 ? 'stern' : 'soft'} lx={-0.6} ly={0.4} gl={0.25} />
          </g>
        }>
          <Piece k="left" x={mix(430, 330, pr(t, whe - 0.5, whe))} y={mix(700, 846, pr(t, whe - 0.5, whe, ei))} a={-96} s={1.3} id="p15l" />
          <Piece k="right" x={mix(690, 790, pr(t, whe - 0.2, whe + 0.3))} y={mix(700, 846, pr(t, whe - 0.2, whe + 0.3, ei))} a={82} s={1.3} id="p15r" />
          <Samosa t={t} x={560} y={872} s={1.35} mood="worry" lx={0.2} ly={-0.3} shut={pr(t, whe + 0.5, whe + 0.7)} pale={1} crack={3} shine={0.1} top={[14, -14, 9]} left={null} right={null} clip armL={t > whe + 0.5 ? 40 : 60} armR={t > whe + 0.5 ? 40 : 60} id="s15" />
          <Crumbs x={560} y={890} n={18} w={620} />
        </Hall>
      </Shot>
      <Shot t={t} a={B} b={C} d={0}>
        <Hall v={vb} blur top={880} behind={<Person t={t} id="thump" x={tx} y={ty - (t < th ? 120 * (1 - pr(t, B, th, ei)) : 0)} gh={1180} feel="stern" lx={-0.6} ly={0.9} gl={0.95} sway={0} />}>
          <g transform="translate(960 928) scale(1 .17)">
            <Form s={1.1} a={-4} />
          </g>
          <g transform={`translate(${fx} ${fy + 104 - (t < th ? 120 * (1 - pr(t, B, th, ei)) : 0)})`}>
            <path d="M-15 -78H15V-46H-15Z" fill="url(#qWood)" stroke={OUT} strokeWidth={5} />
            <path d="M-56 -48H56V-18H-56Z" fill="url(#qBrass)" stroke={OUT} strokeWidth={5} />
            <rect x={-52} y={-18} width={104} height={18} rx={3} fill="#c9352b" stroke={OUT} strokeWidth={5} />
          </g>
          <g opacity={0.7}>
            <Poof t={t} a={th} x={fx - 120} y={940} r={130} n={12} c="#efe2c6" />
            <Poof t={t} a={th} x={fx + 120} y={940} r={130} n={12} c="#fffaf0" seed={5} />
          </g>
          <Samosa t={t} x={330} y={936 - hop} s={1.1} mood="shock" shut={t < th ? 1 : 0} pale={1} crack={3} shine={0.1} top={[14, -14 - hop * 0.7, 9]} left={null} right={null} clip armL={110} armR={110} id="s15b" />
        </Hall>
      </Shot>
      <Shot t={t} a={C} b={D} d={0.12}>
        <g transform={`translate(960 540) scale(${vc.z}) translate(-960 -540)`}>
          {paper}
          <g transform="translate(960 560)">
            <Form s={2.5} a={-3} photo />
            <g transform={`translate(20 150) rotate(-7) scale(${t < made ? 1.0 : 1 + 0.05 * Math.exp(-(t - made) * 8)})`}>
              <Print lines={['MADE IN', 'INDIA']} s={1.85} />
            </g>
          </g>
          <g transform="translate(330 930) rotate(-18)">
            <Stamper s={2.3} />
          </g>
          <Samosa t={t} x={1660} y={1130} s={1.8} mood={t > made + 0.5 ? 'happy2' : 'shock'} lx={-0.9} ly={-0.4} pale={1} crack={3} shine={0.2} top={[14, -14, 9]} left={null} right={null} clip armL={120} armR={120} id="s15c" />
        </g>
      </Shot>
      <Shot t={t} a={D} b={E} d={0.2}>
        <Hall v={fly(t, [[D, 1000, 560, 1.12], [E + 0.3, 960, 600, 1.22]])} blur top={880} behind={<Person t={t} id="thump" x={tx} y={ty} gh={1180} feel="soft" lx={-0.6} ly={0.9} gl={0.6} sway={0.3} />}>
          <g transform="translate(900 928) scale(1 .17)">
            <Form s={1.1} a={-4}>
              <g transform="translate(9 66) rotate(-7)">
                <Print lines={['MADE IN', 'INDIA']} s={0.81} />
              </g>
            </Form>
          </g>
          <g transform={`translate(${fx - 2} ${fy + 14}) rotate(${22 + sn(t, 0.5) * 5})`}>
            <Pen />
          </g>
          <Samosa t={t} x={330} y={936} s={1.1} mood="calm" lx={0.9} ly={-0.1} pale={1} crack={3} shine={0.2} top={[14, -14, 9]} left={null} right={null} clip id="s15d" />
        </Hall>
      </Shot>
      <Shot t={t} a={E} b={F + 0.3} d={0.2}>
        <g transform={`translate(960 540) scale(${kf(t, [[E, 1.0], [F + 0.5, 1.08]])}) translate(-960 ${-kf(t, [[E, 540], [F + 0.5, 575]])})`}>
          {paper}
          <g transform="translate(960 190) rotate(-3)">
            <Form s={2.9} photo />
            <g transform="translate(23 174) rotate(-4)">
              <Print lines={['MADE IN', 'INDIA']} s={2.1} />
            </g>
            <g transform="translate(0 250)">
              <clipPath id="ink">
                <rect x={-560} y={190} width={660 * cl(write * 2)} height={118} />
                <rect x={-560} y={308} width={1010 * cl(write * 2 - 1)} height={190} />
              </clipPath>
              <g clipPath="url(#ink)" fontFamily={fontFamily} fontStyle="italic" fontWeight={800} fill="#1f4fa0">
                <text x={-540} y={282} fontSize={92}>
                  Ingredients:
                </text>
                <text x={-540} y={410} fontSize={108}>
                  the whole world
                </text>
                <path d="M-536 440Q-200 424 400 438" stroke="#1f4fa0" strokeWidth={9} fill="none" strokeLinecap="round" />
              </g>
              {write > 0 && write < 1 && (
                <g transform={`translate(${-556 + (write < 0.5 ? write * 2 * 660 : (write * 2 - 1) * 1010)} ${(write < 0.5 ? 276 : 404) + Math.sin(t * 26) * 14}) rotate(24) scale(1.7)`}>
                  <Pen />
                </g>
              )}
            </g>
          </g>
        </g>
      </Shot>
      <Iris id="s15i" x={960} y={1010} p={pr(t, F, F + 0.6, ei)}>
        <Inner t={t} v={vf} join={join} a={F} />
      </Iris>
    </g>
  );
};
const Pen: React.FC = () => (
  <g stroke={OUT} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 0L-9 -26V-150Q0 -162 9 -150V-26Z" fill="#2f6fb0" />
    <path d="M0 0L-9 -26H9Z" fill="#f3c24a" />
    <path d="M-9 -120H9" strokeWidth={6} stroke="#f3c24a" />
  </g>
);
/* inside the samosa again: the golden walls carry every route of the film */
const Inner: React.FC<{t: number; v: View; join: number; a: number}> = ({t, v, join, a}) => (
  <g>
    <Place id="inside" v={v} d={0.7} />
    <rect width={1920} height={1080} fill="#fff3c4" opacity={0.2} />
    <Rays x={960} y={-60} n={11} c="#fff6cf" o={0.3} a={90 + sn(t, 9) * 6} w={0.4} />
    <Layer v={v} d={0.8}>
      <g transform="translate(960 440) scale(.62) translate(-1400 -560)" style={{mixBlendMode: 'screen'}}>
        <path d={LAND} fill="#ffe9a0" fillOpacity={0.34} stroke="#fffbe0" strokeWidth={3} />
      </g>
      <g transform="translate(960 440) scale(.62) translate(-1400 -560)">
        {[WAYS.silk, WAYS.silk2, WAYS.silkSea, WAYS.budLand, WAYS.budSea, WAYS.columbus, WAYS.chilli, WAYS.potato, WAYS.india, WAYS.china, WAYS.samosa, WAYS.indus].map((w, i) => (
          <Route key={i} w={w as [number, number][]} p={pr(t, a + 0.1 + i * 0.05, a + 1.1 + i * 0.05)} c={['#e0402f', '#2f7f93', '#3f8f35', '#b3541e'][i % 4]} sea wide={9} />
        ))}
      </g>
    </Layer>
    <Layer v={v}>
      <Glow x={960} y={760} r={420} c="#fff3b0" o={0.8} />
      <Samosa t={t} x={960} y={980} s={1.35} mood={join > 0.9 ? 'laugh' : 'happy2'} pale={1 - join * 0.55} crack={2 - join} shine={0.4 + join * 0.5} top={join < 1 ? [(1 - join) * 40, (1 - join) * -150, (1 - join) * 40] : undefined} left={join < 1 ? [(1 - join) * -260, (1 - join) * -60, (1 - join) * -90] : undefined} right={join < 1 ? [(1 - join) * 260, (1 - join) * -60, (1 - join) * 90] : undefined} armL={mix(40, 150, join)} armR={mix(40, 150, join)} id="s15f" />
      {join > 0.95 && <Sparks t={t} n={12} x={620} y={480} w={680} h={460} c="#fff" r={30} />}
    </Layer>
    <Motes t={t} n={34} c="#fffbe0" />
  </g>
);

/* 16  So proud that it goes crisp again. "Next!" A cup of tea. It looks nervous. */
const RECAP: [string, string, string][] = [
  ['SILK ROUTES', 'goods and ideas', '#c23a55'],
  ['1492', "America's crops travel", '#3f8f35'],
  ['SMALLPOX', 'then conquest', '#6a4fa8'],
  ['SILVER', 'trade moves west', '#2a6f97'],
];
const S16: React.FC<T> = ({t}) => {
  const pro = wd(16, 'proud'),
    cri = wd(16, 'crisp'),
    nex = wd(16, 'Next'),
    tea = wd(16, 'tea'),
    ner = wd(16, 'nervous'),
    B = nex - 0.4,
    C = LE(16) + 0.55;
  const gold = pr(t, pro - 0.4, cri - 0.1, lin);
  const walk = Math.max(0, t - cri - 0.05);
  const va = fly(t, [[L(16) - 0.4, 830, 800, 1.6], [cri, 830, 795, 1.55], [B + 0.3, 900, 770, 1.4]]);
  const sx = 730 + walk * 260,
    come = 420 * (1 - pr(t, pro - 0.3, cri + 0.1));
  const vb = fly(t, [[B, 1080, 560, 1.12], [tea - 0.9, 960, 560, 1.06], [ner, 960, 560, 1.12], [C + 0.4, 960, 560, 1.15]]);
  const cx = kf(t, [[tea - 1.6, -260], [tea - 0.35, 470], [tea + 0.1, 560], [tea + 0.45, 640]], lin),
    cy = 868 - 46 * pr(t, tea - 0.3, tea, back) - 52 * pr(t, tea + 0.1, tea + 0.4, back),
    rat = t > ner - 0.05 ? Math.sin(t * 58) * 3.4 : 0;
  const vr = fly(t, [[C, 960, 560, 1.06], [238, 960, 548, 1.12]], 0.5);
  return (
    <g>
      <Paint />
      <Shot t={t} a={0} b={B}>
        <Place id="hall" v={va} d={1}>
          <clipPath id="b16">
            <rect x={-200} y={-200} width={2400} height={1186} />
          </clipPath>
          <g clipPath="url(#b16)">
            <Person t={t} id="ask" x={1290} y={1380} gh={760} feel="warm" lx={-0.8} ly={0.5} gl={0.2} />
          </g>
          <g transform="translate(330 1050) scale(.92)">
            <Seven />
          </g>
          {gold > 0 && <Glow x={sx} y={930} r={260} c="#fff0a8" o={0.9 * gold} />}
          {/* its paper, as long as itself, carried like a train */}
          <g transform={`translate(${sx - 180} 990) rotate(${-4 + sn(t, 1.1) * 2})`} opacity={cl((t - cri) * 5)}>
            <path d={`M130 -66Q0 ${-48 + sn(t, 0.9) * 8} -262 -62L-266 46Q0 ${60 + sn(t, 0.9) * 8} 130 40Z`} fill="url(#qPaper)" stroke="#8a6d42" strokeWidth={4} />
            <g transform="translate(-142 -4) rotate(-5) scale(.4)">
              <Print lines={['MADE IN', 'INDIA']} />
            </g>
            <text x={-68} y={2} fontFamily={fontFamily} fontStyle="italic" fontWeight={800} fontSize={24} fill="#1f4fa0">
              the whole
            </text>
            <text x={-68} y={28} fontFamily={fontFamily} fontStyle="italic" fontWeight={800} fontSize={24} fill="#1f4fa0">
              world
            </text>
          </g>
          <Food kind="potato" t={t} x={sx - 455 - come} y={1048} s={0.5} hat walk={come > 0 || walk > 0 ? t * 1.9 : undefined} mood="happy2" lx={0.8} armR={86} />
          <Food kind="chilli" t={t} x={sx - 545 - come} y={1052} s={0.48} walk={come > 0 || walk > 0 ? t * 1.9 + 0.4 : undefined} mood="happy2" lx={0.8} armR={86} />
          <Samosa t={t} x={sx} y={1050} s={0.62 * (1 + 0.08 * Math.sin(cl((t - cri) / 0.35) * Math.PI))} walk={walk > 0 ? t * 1.7 : undefined} mood={t > cri ? 'laugh' : t > pro - 0.3 ? 'happy2' : 'calm'} lx={0.6} ly={-0.4} pale={0.45 * (1 - gold)} shine={0.3 + 0.7 * gold} crack={1} armL={t > pro && walk <= 0 ? 60 : 24} armR={t > pro && walk <= 0 ? 60 : 24} id="s16" />
          {t > cri && [...Array(9)].map((_, i) => {
            const q = cl((t - cri) / 0.7),
              g = (i / 9) * 6.28;
            return q < 1 ? <Spark key={i} x={sx + Math.cos(g) * 210 * eo(q)} y={940 + Math.sin(g) * 170 * eo(q)} r={26 * (1 - q)} c="#fff6c0" /> : null;
          })}
        </Place>
      </Shot>
      <Shot t={t} a={B} b={C} d={0.3}>
        <Hall v={vb} seven={170} behind={<Person t={t} id="ask" x={1390} y={1440} gh={1180} feel={t < nex + 0.6 ? 'warm' : 'calm'} lx={-0.8} ly={0.5} gl={mix(0.1, 0.6, pr(t, ner, ner + 0.4))} talk={t < nex + 0.45 ? 1 : 0} />}>
          <Stool x={640} y={870} h={86} w={210} />
          <g transform={`translate(${rat} 0) rotate(${rat * 0.5} ${cx} ${cy})`}>
            <Food kind="tea" t={t} x={cx} y={cy} s={1.35} walk={t < tea + 0.45 ? t * 1.8 : undefined} mood={t > tea + 0.3 ? 'worry' : 'calm'} lx={t > tea + 0.4 ? sn(t, 0.9) * 0.9 : 0.8} ly={-0.4} armL={t > ner - 0.2 ? 50 : 20} armR={t > ner - 0.2 ? 50 : 20} />
            {t > ner - 0.25 && [0, 1].map((i) => <path key={i} transform={`translate(${cx + (i ? 128 : -124)} ${cy - 200 + ((t * 0.9 + i * 0.5) % 1) * 60}) scale(1.6)`} d="M0-12C4-5 7 0 7 4A7 7 0 0 1-7 4C-7 0-4-5 0-12Z" fill="#9fdcf4" stroke={NAVY} strokeWidth={2} />)}
          </g>
          {/* its steam asks a question */}
          <g opacity={pr(t, tea + 0.5, ner)} transform={`translate(${cx + 6} ${cy - 330 + sn(t, 2.2) * 6}) rotate(${sn(t, 2.7) * 4})`} fill="none" stroke="#fff" strokeLinecap="round">
            <path d="M-46 -60Q-40 -118 8 -116Q58 -112 52 -62Q46 -24 6 -4Q0 6 0 34" strokeWidth={42} stroke="#a9744a" />
            <circle cy={78} r={23} fill="#a9744a" stroke="none" />
            <path d="M-46 -60Q-40 -118 8 -116Q58 -112 52 -62Q46 -24 6 -4Q0 6 0 34" strokeWidth={29} />
            <circle cy={78} r={16.500} fill="#fff" stroke="none" />
          </g>
        </Hall>
        <Pop t={t} a={nex - 0.05} b={tea - 0.7} x={760} y={270} s={150} c={GOLD} r={-4}>
          NEXT!
        </Pop>
      </Shot>
      <Shot t={t} a={C} d={0.5}>
        <Hall v={vr} blur top={900}>
          <Samosa t={t} x={230} y={1000} s={0.64} mood="happy2" lx={0.7} ly={-0.5} shine={1} crack={1} id="s16r" />
          <Food kind="potato" t={t} x={1560} y={1004} s={0.8} hat mood="happy2" lx={-0.7} ly={-0.5} />
          <Food kind="chilli" t={t} x={1700} y={1004} s={0.74} mood="happy2" lx={-0.8} ly={-0.5} armL={140 + sn(t, 0.9) * 14} />
        </Hall>
        <Txt x={960} y={150} s={84} c={NAVY} o={pr(t, C + 0.1, C + 0.5)}>
          REMEMBER
        </Txt>
        {RECAP.map(([h, r, c], i) => {
          const a = C + 0.4 + i * 0.75,
            p = pr(t, a, a + 0.32, back);
          return t < a ? null : (
            <g key={h} transform={`translate(${i % 2 ? 1356 : 564} ${i < 2 ? 340 : 640}) rotate(${[-1.6, 1.3, 1.2, -1.4][i]}) scale(${mix(1.5, 1, p)})`} opacity={cl(p * 2)}>
              <rect x={-372} y={-124} width={760} height={264} rx={18} fill="#3a2410" opacity={0.16} />
              <rect x={-380} y={-134} width={760} height={264} rx={18} fill="url(#qPaper)" stroke="#8a6d42" strokeWidth={5} />
              <g transform="translate(-306 0)">
                <circle r={46} fill="none" stroke={c} strokeWidth={8} />
                <Txt x={0} y={20} s={56} c={c}>
                  {i + 1}
                </Txt>
              </g>
              <Txt x={-230} y={-18} s={70} c={c} anchor="start">
                {h}
              </Txt>
              <Txt x={-230} y={60} s={46} c={NAVY} anchor="start">
                {r}
              </Txt>
            </g>
          );
        })}
      </Shot>
    </g>
  );
};
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#ffd98a', 700, 700]},
  {C: S4, k: 'zoom'},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#ffd23a', 960, 600]},
  {C: S7, k: 'dis'},
  {C: S8, k: 'dis'},
  {C: S9, k: 'dis'},
  {C: S10, k: 'dis'},
  {C: S11, k: 'dis'},
  {C: S12, k: 'cut'},
  {C: S13, k: 'cut'},
  {C: S14, from: ['#ffb45a', 960, 700]},
  {C: S15, from: ['#ffd23a', 560, 800]},
  {C: S16, k: 'zoom'},
];
