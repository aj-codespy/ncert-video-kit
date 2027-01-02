// "What Runs Out When a Battery Dies?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Face, GOLD, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Rays, Sparks, Spark, Txt, Clouds, Shimmer, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, fontFamily, type Scene, type View, type P} from '@kit';
import {Brick, Bulb, Card, Chalk, ChocCoin, Cousin, DryCell, Electron, Elem, Flow, Glass, House, INK, Ion, KB, KitBox, Kid, Lens, Mango, Meter, NAVY, Note, Paint, Phone, Quest, Scale, Sign, Strip, Torch, Vignette, Wire, Wrapper, along, at, lin, pathLen, popIn, stripPt} from './cast';

type T = {t: number};
const fade = (t: number, a: number, b: number, d = 0.3) => pr(t, a, a + d) * (1 - pr(t, b - d, b));
/** the camera for a shot that starts at a and ends at b */
const within = (t: number, a: number, b: number) => t >= a && t < b;

/* ======================= 0  The torch died on the cellar stairs ... buy more. ======================= */
const TX = 300,
  TY = 852,
  TH = 540; // Tara on the stairs: feet, height
const S0: React.FC<T> = ({t}) => {
  const died = wd(0, 'died'),
    three = wd(0, 'three'),
    treas = wd(0, 'treasure'),
    kab = wd(0, 'Kabir') - 0.15,
    shakes = wd(0, 'shakes'),
    verdict = wd(0, 'verdict'),
    run = wd(0, 'electricity') - 0.1,
    buy = wd(0, 'buy');
  const shot = t < kab ? 0 : t < run ? 1 : 2;
  const v =
    shot === 0
      ? fly(t, [[0, 760, 330, 1.5], [died - 0.3, 470, 560, 1.5], [three, 420, 640, 1.45], [treas, 600, 620, 1.4], [kab, 640, 620, 1.42]])
      : shot === 1
        ? knock(fly(t, [[kab, 400, 560, 1.6], [verdict, 380, 540, 1.58], [run, 380, 530, 1.6]]), t, shakes, 6)
        : fly(t, [[run, 420, 620, 1.5], [buy, 440, 620, 1.55], [LE(0) + 1, 460, 610, 1.5]]);
  const on = t < died ? 1 : t < died + 0.5 ? 0.6 : 0;
  const [fx, fy] = at('tara_torch', TX, TY, TH, 975, 352);
  // shot 1: Kabir big, waist up
  const KX = 420,
    KY = 1180,
    KH = 1150 * KB;
  const [kx, ky] = at('kabir_shake', KX, KY, KH, 122, 318);
  const shake = t > shakes ? Math.sin(t * 40) * 9 * (1 - pr(t, verdict - 0.2, verdict + 0.3)) : 0;
  // shot 2: the two of them on the stairs
  const K2X = 175,
    K2Y = 960;
  const [k2x, k2y] = at('kabir_shake', K2X, K2Y, TH * KB, 122, 318);
  return (
    <g>
      <Paint />
      <Place id="stairs" v={v} d={1}>
        {/* the far corridor where the treasure waits */}
        <Glow x={850} y={560} r={120 + 10 * sn(t, 1.3)} c="#ffd98a" o={0.5 + 0.4 * pr(t, treas - 0.2, treas + 0.4)} />
        {t > treas - 0.1 && <Spark x={850} y={560} r={30 * popIn(t, treas - 0.1) * (0.8 + 0.2 * sn(t, 0.6))} c="#fff6c0" />}
        {shot === 0 && (
          <g>
            {/* three steps to go: they light up one by one */}
            {[0, 1, 2].map((i) => {
              const a = three + 0.15 + i * 0.22;
              return t > a ? (
                <g key={i} transform={`translate(${250 - i * 40} ${893 + i * 43}) scale(${popIn(t, a)})`}>
                  <rect x={-110} y={-8} width={220} height={14} rx={7} fill="#ffd23a" opacity={0.85} />
                  <text x={142} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#ffd23a" stroke={NAVY} strokeWidth={6} paintOrder="stroke">
                    {String(i + 1)}
                  </text>
                </g>
              ) : null;
            })}
            <ellipse cx={TX} cy={TY + 4} rx={130} ry={16} fill="#3a1a08" opacity=".25" />
            <Kid t={t} id="tara_torch" x={TX} y={TY} gh={TH} mood={t > died + 0.3 ? 'shock' : 'calm'} lx={0.8} ly={0.3} />
            <Torch t={t} x={fx - 10} y={fy + 6} s={0.62} a={14 + sn(t, 1.7) * 6 * (t < died ? 1 : 0)} on={on} beam={1300} flick={t > died - 0.2 && t < died + 0.5 ? 0.45 : 0} />
          </g>
        )}
        {shot === 1 && (
          <g>
            <Torch t={t} x={kx} y={ky + 10} s={0.9} a={-90 + shake} />
            <Kid t={t} id="kabir_shake" x={KX} y={KY} gh={KH} shut={t > verdict ? 0 : 0.6} lx={t > verdict ? 0.2 : -0.3} mood={t > verdict ? 'calm' : 'calm'} />
            {t > shakes && t < verdict + 0.3 &&
              [0, 1, 2].map((i) => <path key={i} d={`M${kx - 60 - i * 22} ${ky - 70 + i * 34}q-22 14 0 28`} stroke="#fffaf0" strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.abs(Math.sin(t * 12 + i))} />)}
          </g>
        )}
        {shot === 2 && (
          <g>
            <ellipse cx={TX + 60} cy={TY + 4} rx={130} ry={16} fill="#3a1a08" opacity=".25" />
            <Kid t={t} id="tara_explain" x={TX + 60} y={TY} gh={TH} mood={t > buy ? 'sly' : 'worry'} lx={-0.5} ly={0.3} />
            <ellipse cx={K2X} cy={K2Y + 4} rx={90} ry={14} fill="#3a1a08" opacity=".28" />
            <Torch t={t} x={k2x} y={k2y + 6} s={0.44} a={-90} />
            <Kid t={t} id="kabir_shake" x={K2X} y={K2Y} gh={TH * KB} lx={0.3} mood="calm" />
            {t > buy && (
              <g transform={`translate(${k2x} ${k2y - 40}) rotate(${Math.exp(-(t - buy) * 3) * Math.sin((t - buy) * 10) * 25})`}>
                <path d="M0 0L60 -60" stroke={INK} strokeWidth={3} />
                <g transform={`translate(60 -60) scale(${popIn(t, buy)}) rotate(-10)`}>
                  <path d="M0 0L30 -30H150V30H30Z" fill="#fff3c8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
                  <circle cx={26} r={6} fill={INK} />
                  <text x={92} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#d6283a">
                    ₹ 40
                  </text>
                </g>
              </g>
            )}
          </g>
        )}
      </Place>
      <Vignette o={0.08 + 0.16 * pr(t, died, died + 0.6)} />
      <Motes t={t} n={30} c="#ffe6a0" r={4} o={0.6} />
      {shot === 2 && (
        <Pop t={t} a={wd(0, 'run')} b={buy - 0.1} x={1300} y={240} s={96} c="#ffd23a">
          RUN OUT?
        </Pop>
      )}
    </g>
  );
};

/* ======================= 1  Tara planned this treasure hunt ... where did it go? ======================= */
const Map: React.FC<{t: number; x: number; y: number; p: number}> = ({t, x, y, p}) => {
  if (p <= 0) return null;
  const w = 520 * p;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={60} rx={300} ry={26} fill="#3a1a08" opacity=".2" />
      <path d={`M${-w / 2} -70L${w / 2} -80L${w / 2 + 10} 60L${-w / 2 - 10} 70Z`} fill="#fbe7b8" stroke={INK} strokeWidth={5} />
      <g opacity={cl(p * 2 - 1)}>
        <path d="M-200 30Q-120 -60 -40 0T120 -20T190 -40" stroke="#c0392b" strokeWidth={6} strokeDasharray="14 12" fill="none" />
        <path d="M172 -58l36 36M208 -58l-36 36" stroke="#c0392b" strokeWidth={10} strokeLinecap="round" />
        <path d="M-226 40h40v-40l20 -20l20 20v40" stroke={INK} strokeWidth={4} fill="none" />
      </g>
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${(d * w) / 2} ${d < 0 ? 0 : -10})`}>
          <rect x={-18} y={-84} width={36} height={160} rx={18} fill="#e9cf8e" stroke={INK} strokeWidth={5} />
        </g>
      ))}
    </g>
  );
};
const S1: React.FC<T> = ({t}) => {
  const planned = wd(1, 'planned'),
    banned = wd(1, 'banned'),
    up = wd(1, 'Upstairs') - 0.2,
    chant = wd(1, 'chant'),
    so = wd(1, 'So') - 0.15,
    torch = wd(1, 'torch'),
    det = wd(1, 'detective'),
    quest = wd(1, 'question'),
    where = wd(1, 'where');
  const A = t < so;
  const v = A
    ? fly(t, [[L(1) - 0.5, 960, 720, 1.25], [banned, 1060, 740, 1.3], [up, 1020, 700, 1.22], [up + 1.2, 950, 500, 1.35], [so, 930, 480, 1.4]])
    : fly(t, [[so, 1240, 700, 1.32], [det, 1300, 690, 1.38], [quest, 1180, 640, 1.42], [LE(1) + 0.8, 1160, 630, 1.48]]);
  if (A) {
    return (
      <g>
        <Paint />
        <Place id="court" v={v} d={1}>
          {/* diyas flicker along the ledges */}
          {[...Array(22)].map((_, i) => (
            <Glow key={i} x={90 + i * 82} y={[800, 700, 330][i % 3]} r={26 + 6 * sn(t, 0.9 + rnd(i), rnd(i * 3))} c="#ffcf6a" o={0.6} />
          ))}
          {/* the organiser herself, behind her map */}
          <ellipse cx={1090} cy={904} rx={110} ry={14} fill="#3a1a08" opacity=".22" />
          <Kid t={t} id="tara_draw" x={1090} y={900} gh={520} mood={t > banned ? 'sly' : 'happy2'} lx={t > banned ? 0.8 : -0.5} ly={t > up ? -0.8 : 0.2} />
          <Map t={t} x={830} y={960} p={pr(t, planned - 0.2, planned + 0.5, eo)} />
          {/* the phone basket */}
          {t > banned - 0.3 && (
            <g transform={`translate(1330 1000) scale(${popIn(t, banned - 0.3)})`}>
              <ellipse cy={8} rx={150} ry={18} fill="#3a1a08" opacity=".22" />
              {[...Array(6)].map((_, i) => (
                <Phone key={i} t={t} x={-90 + i * 36} y={-90 - (i % 2) * 16} s={0.42} a={-18 + i * 7} fill={0.6} />
              ))}
              <path d="M-130 -70H130L110 0H-110Z" fill="#c98a4a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <path d="M-120 -46H122M-114 -22H116" stroke="#8a5a2a" strokeWidth={5} />
              <g transform={`translate(0 -190) scale(${popIn(t, banned + 0.25)}) rotate(-8)`}>
                <circle r={62} fill="#fff" stroke="#d6283a" strokeWidth={14} />
                <path d="M-42 42L42 -42" stroke="#d6283a" strokeWidth={14} />
                <rect x={-14} y={-26} width={28} height={50} rx={6} fill="none" stroke={NAVY} strokeWidth={6} />
              </g>
            </g>
          )}
          {/* seven small cousins behind the balcony rail, chanting */}
          <clipPath id="rail">
            <rect x={540} y={0} width={820} height={338} />
          </clipPath>
          <g clipPath="url(#rail)">
            {[...Array(7)].map((_, i) => (
              <Cousin key={i} t={t + i * 0.13} x={600 + i * 118} y={430} h={200 - (i % 3) * 18} seed={i + 2} o={0.95 * pr(t, up + 0.3 + i * 0.1, up + 0.6 + i * 0.1)} bob={t > chant - 0.2 ? 1.6 : 0.3} />
            ))}
          </g>
          {t > chant - 0.1 &&
            [...Array(6)].map((_, i) => {
              const q = (t * 0.7 + i / 6) % 1;
              return (
                <g key={i} transform={`translate(${620 + i * 130 + sn(t, 1.2, i * 0.2) * 20} ${240 - q * 120}) rotate(${sn(t, 1, i * 0.3) * 12})`} opacity={Math.sin(q * Math.PI)}>
                  <path d="M0 0V-46L26 -54V-8" stroke={NAVY} strokeWidth={11} fill="none" strokeLinejoin="round" />
                  <path d="M0 0V-46L26 -54V-8" stroke="#ffd23a" strokeWidth={5} fill="none" strokeLinejoin="round" />
                  <ellipse cx={-9} cy={0} rx={13} ry={10} fill="#ffd23a" stroke={NAVY} strokeWidth={4} />
                  {i % 2 ? <ellipse cx={17} cy={-8} rx={13} ry={10} fill="#ffd23a" stroke={NAVY} strokeWidth={4} /> : null}
                </g>
              );
            })}
        </Place>
        <rect width={1920} height={1080} fill="#fff1d0" opacity={0.16 + 0.12 * pr(t, up, up + 1)} />
        <Motes t={t} n={34} c="#ffe6a0" r={4} o={0.7} />
      </g>
    );
  }
  // shot B: on the carpet in the cellar. One dead torch, one detective, one question
  const TX1 = 1060,
    TY1 = 1020,
    TH1 = 640;
  const [px, py] = at('tara_explain', TX1, TY1, TH1, 95, 512);
  const [qx, qy] = at('tara_explain', TX1, TY1, TH1, 975, 512);
  const KX1 = 1500,
    KY1 = 1030;
  const [fx, fy] = at('kabir_weigh', KX1, KY1, TH1 * KB, 462, 264);
  const lensIn = pr(t, det - 0.3, det + 0.4, eo);
  return (
    <g>
      <Paint />
      <Place id="cellar" v={v} d={1}>
        <ellipse cx={TX1} cy={TY1 + 4} rx={150} ry={18} fill="#3a1a08" opacity=".25" />
        <Kid t={t} id="tara_explain" x={TX1} y={TY1} gh={TH1} mood={t > where ? 'worry' : 'sly'} lx={t > det ? 0.7 : -0.4} />
        <Torch t={t} x={px + 6} y={py - 14} s={0.62} a={-6 + sn(t, 2) * 2} face={t > torch ? 'sour' : undefined} />
        <ellipse cx={KX1} cy={KY1 + 4} rx={110} ry={14} fill="#3a1a08" opacity=".25" />
        <Kid t={t} id="kabir_weigh" x={KX1} y={KY1} gh={TH1 * KB} lx={-0.6} mood="calm" />
        {lensIn > 0 && (
          <g>
            <Lens x={mix(fx + 500, fx - 18, lensIn)} y={fy + 6} s={0.62} a={-24} />
            <g opacity={lensIn}>
              <circle cx={mix(fx + 500, fx - 18, lensIn)} cy={fy + 6} r={36} fill="#fff" stroke={NAVY} strokeWidth={4} />
              <circle cx={mix(fx + 500, fx - 18, lensIn) - 10} cy={fy + 8} r={17} fill={NAVY} />
              <circle cx={mix(fx + 500, fx - 18, lensIn) - 4} cy={fy} r={6} fill="#fff" />
            </g>
          </g>
        )}
        <Card t={t} a={torch} x={px + 10} y={py - 140} s={46}>
          1
        </Card>
        <Card t={t} a={det} x={KX1} y={fy - 190} s={46}>
          1
        </Card>
        <Quest t={t} x={qx} y={qy - 150} s={0.8} p={popIn(t, quest)} />
        {/* where did it go? A question mark curls out of the dead torch */}
        {t > where - 0.1 && (
          <g>
            <path d={`M${px - 70} ${py + 4}C${px - 150} ${py - 90} ${px - 210} ${py + 70} ${px - 280} ${py - 30}`} stroke="#fffaf0" strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${pr(t, where - 0.1, where + 0.7)} 2`} opacity={0.85} />
            <Quest t={t} x={px - 300} y={py - 70} s={0.6} p={popIn(t, where + 0.5)} c="#fffaf0" />
          </g>
        )}
      </Place>
      <Vignette o={0.18} />
      <Motes t={t} n={24} c="#ffe6a0" r={4} o={0.6} />
    </g>
  );
};

/* ======================= 2  Nothing leaked. The cell is sealed ... So what is gone? ======================= */
const S2: React.FC<T> = ({t}) => {
  const leaked = wd(2, 'leaked'),
    sealed = wd(2, 'sealed'),
    weighs = wd(2, 'Kabir') - 0.1,
    mango = wd(2, 'mango'),
    exactly = wd(2, 'Exactly'),
    morning = wd(2, 'morning'),
    gone = wd(2, 'gone');
  if (t < weighs) {
    // a slow turn around the sealed cell, close up, the cellar soft behind it
    const v = fly(t, [[L(2) - 0.7, 1300, 640, 1.5], [weighs, 1360, 660, 1.6]]);
    const lx = mix(620, 1300, pr(t, leaked - 0.3, sealed - 0.1));
    return (
      <g>
        <Paint />
        <Place id="cellar" v={v} d={1} />
        <rect width={1920} height={1080} fill="#fff4e0" opacity={0.3} />
        <Glow x={960} y={560} r={650} c="#fff0c8" o={0.75} />
        <g transform={`translate(0 ${sn(t, 3) * 6})`}>
          <DryCell t={t} x={960} y={930} h={640} turn={t * 0.35} a={sn(t, 4) * 2} />
          {/* the seam: looked at all the way round, nothing comes out */}
          <ellipse cx={960} cy={930 - 640 * 0.9} rx={150} ry={34} fill="none" stroke="#2e9a5a" strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-t * 40} opacity={pr(t, leaked, leaked + 0.4)} />
          <ellipse cx={960} cy={930 - 640 * 0.05} rx={150} ry={34} fill="none" stroke="#2e9a5a" strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={t * 40} opacity={pr(t, leaked + 0.2, leaked + 0.6)} />
        </g>
        {t > leaked - 0.4 && t < sealed + 0.3 && <Lens x={lx} y={560 + sn(t, 0.8) * 60} s={1.1} a={-30} />}
        {t > sealed && (
          <g transform={`translate(1330 360) scale(${popIn(t, sealed)})`}>
            <circle r={70} fill="#2e9a5a" stroke="#fff" strokeWidth={10} />
            <path d="M-32 2L-8 26L36 -24" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        <Note o={pr(t, L(2), L(2) + 0.5)}>a torch cell</Note>
      </g>
    );
  }
  // Kabir the mango seller and his brass scale
  const v = fly(t, [[weighs, 760, 700, 1.45], [mango, 860, 690, 1.42], [exactly, 980, 680, 1.48], [gone, 900, 640, 1.5], [LE(2) + 0.8, 880, 630, 1.55]]);
  const KX = 640,
    KY = 1010,
    KH = 700 * KB;
  const [hx, hy] = at('kabir_weigh', KX, KY, KH, 108, 468);
  const onPan = t > exactly - 0.15;
  const bounce = onPan ? 0 : Math.abs(Math.sin((t - weighs) * 5)) * 40 * pr(t, weighs + 0.3, weighs + 0.6);
  const mangoIn = pr(t, mango - 0.1, mango + 0.25, ei),
    mangoOut = pr(t, exactly - 0.3, exactly + 0.4, lin);
  const tilt = onPan ? kf(t, [[exactly - 0.15, -14], [exactly + 0.3, 6], [exactly + 0.6, -3], [exactly + 0.9, 0]]) : t > mango + 0.2 ? -14 * pr(t, mango + 0.15, mango + 0.4, back) : 0;
  return (
    <g>
      <Paint />
      <Place id="cellar" v={v} d={1}>
        <ellipse cx={KX} cy={KY + 4} rx={110} ry={14} fill="#3a1a08" opacity=".28" />
        <Kid t={t} id="kabir_weigh" x={KX} y={KY} gh={KH} lx={t > gone ? -0.1 : 0.6} mood={t > morning ? 'sly' : 'calm'} />
        {!onPan && <DryCell t={t} x={hx + 10} y={hy - bounce} h={110} a={sn(t, 0.6) * 4} />}
        <Scale x={1080} y={1000} s={0.95} tilt={tilt}>
          {(pan) => {
            const [lx, ly] = pan(-1),
              [rx, ry] = pan(1);
            const fly2 = pr(t, exactly - 0.15, exactly + 0.2, eio);
            return (
              <g>
                {onPan && <DryCell t={t} x={mix(hx + 10, lx, fly2)} y={mix(hy, ly - 4, fly2) - Math.sin(fly2 * Math.PI) * 420} h={110} />}
                {t > mango - 0.1 && mangoOut < 1 && <Mango x={mix(rx, rx + 380, mangoOut)} y={mix(ry - 600, ry - 34, mangoIn) - Math.sin(mangoOut * Math.PI) * 300 + mangoOut * 200} s={0.8} a={mangoOut * 300} />}
                {t > exactly && (
                  <g transform={`translate(${rx} ${ry - 4})`}>
                    <g transform={`translate(0 ${-(1 - pr(t, exactly, exactly + 0.3, ei)) * 300})`}>
                      <path d="M-46 0L-34 -64H34L46 0Z" fill="url(#gBrass)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                      <rect x={-14} y={-84} width={28} height={22} rx={8} fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
                    </g>
                  </g>
                )}
              </g>
            );
          }}
        </Scale>
        {t > exactly + 0.1 && (
          <g transform={`translate(1290 520) scale(${popIn(t, morning - 0.2)})`}>
            <rect x={-120} y={-56} width={270} height={112} rx={18} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
            <circle cx={-62} cy={0} r={28} fill="#ffd23a" stroke="#e08a10" strokeWidth={5} />
            {[...Array(8)].map((_, i) => (
              <path key={i} d="M0 -38v-10" stroke="#e08a10" strokeWidth={5} strokeLinecap="round" transform={`translate(-62 0) rotate(${i * 45})`} />
            ))}
            <text x={44} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={NAVY}>
              = SAME
            </text>
          </g>
        )}
        <Quest t={t} x={KX + 190} y={KY - KH + 20} s={0.7} p={popIn(t, gone)} />
      </Place>
      <Vignette o={0.16} />
      <Motes t={t} n={24} c="#ffe6a0" r={4} o={0.6} />
    </g>
  );
};

/* ======================= 3  Tara draws the simplest battery on the cellar wall ... who only takes. ======================= */
const CU_PTS: P[] = [[370, 470], [370, 330], [430, 280], [490, 330], [490, 470], [450, 470], [450, 410], [410, 410], [410, 470]];
const ZN_PTS: P[] = [[230, 470], [230, 330], [170, 280], [110, 330], [110, 470], [150, 470], [150, 410], [190, 410], [190, 470]];
const ROAD_PTS: P[] = [[540, 500], [60, 500]];
const pd = (p: P[]) => 'M' + p.map((q) => q.join(' ')).join('L');
const S3: React.FC<T> = ({t}) => {
  const draws = wd(3, 'draws'),
    two = wd(3, 'Two'),
    road = wd(3, 'road'),
    zinc = wd(3, 'zinc'),
    gives = wd(3, 'gives'),
    copper = wd(3, 'copper'),
    takes = wd(3, 'takes');
  const dive = road + 0.5;
  if (t < dive + 0.6) {
    const v = fly(t, [[L(3) - 0.7, 640, 640, 1.3], [two, 520, 560, 1.38], [dive, 360, 440, 1.6], [dive + 0.6, 360, 440, 1.6]]);
    const TX = 800,
      TY = 1010,
      TH = 700;
    const [fx, fy] = at('tara_draw', TX, TY, TH, 22, 112);
    const g1 = pr(t, draws - 0.1, two, lin),
      g2 = pr(t, two - 0.3, road, lin),
      g3 = pr(t, road - 0.4, road + 0.3, lin);
    const out = pr(t, dive + 0.2, dive + 0.6);
    return (
      <g>
        <Paint />
        <Place id="cellar" v={v} d={1}>
          <g transform={`translate(${fx - 30} ${fy - 60}) scale(1.35) translate(-520 -300)`}>
            <Chalk d={pd(CU_PTS)} grow={g1} w={9} />
            <Chalk d={pd(ZN_PTS)} grow={g2} w={9} />
            <Chalk d={pd(ROAD_PTS)} grow={g3} w={9} />
            {t > draws - 0.1 && t < road + 0.3 && (() => {
              const [pts, g] = g1 < 1 ? [CU_PTS, g1] : g2 < 1 ? [ZN_PTS, g2] : [ROAD_PTS, g3];
              const [x, y] = along(pts, pathLen(pts) * g);
              return <Spark x={x} y={y} r={18 + 5 * sn(t, 0.15)} c="#fffbe0" />;
            })()}
          </g>
          <ellipse cx={TX} cy={TY + 4} rx={140} ry={16} fill="#3a1a08" opacity=".25" />
          <Kid t={t} id="tara_draw" x={TX} y={TY} gh={TH} lx={-0.7} ly={-0.3} mood={t > two ? 'happy2' : 'calm'} />
        </Place>
        <Vignette o={0.1} />
        <rect width={1920} height={1080} fill="#fffaf0" opacity={out} />
      </g>
    );
  }
  // the chalk comes alive: the painted street
  const v = fly(t, [[dive + 0.6, 960, 600, 1.05], [zinc - 0.2, 520, 720, 1.4], [gives + 0.6, 560, 720, 1.45], [copper - 0.25, 600, 720, 1.45], [copper + 0.15, 1400, 740, 1.45], [takes, 1380, 740, 1.5], [LE(3) + 0.8, 1360, 740, 1.52]]);
  const blur = t > copper - 0.25 && t < copper + 0.15 ? 1 : 0;
  const tossed = cl((t - gives) / 0.35);
  return (
    <g>
      <Paint />
      <Place id="street" v={v} d={1}>
        <Clouds t={t} y={120} n={4} c="#ffffff" o={0.5} v={18} />
        <Elem t={t} x={440} y={915} r={95} el="zn" mood={t > gives ? 'laugh' : 'happy2'} arms={t > gives ? 'give' : 'rest'} lx={0.6} />
        {/* zinc throws its things away: electrons fly out into the lane */}
        {t > gives &&
          [...Array(8)].map((_, i) => {
            const d = t - gives - i * 0.22;
            if (d < 0 || d > 2.2) return null;
            return <Electron key={i} t={t} x={590 + d * 300 + i * 6} y={700 - d * 260 + d * d * 180} r={26} feel="joy" seed={i} />;
          })}
        <Elem t={t} x={1450} y={935} r={95} el="cu" mood={t > takes ? 'sly' : 'happy2'} arms={t > copper ? 'grab' : 'rest'} lx={-0.6} />
        {/* copper's pile of things it has taken */}
        {t > copper &&
          [...Array(6)].map((_, i) => <Electron key={i} t={t} x={1260 + (i % 3) * 46} y={925 - Math.floor(i / 3) * 44} r={24 * popIn(t, takes - 0.4 + i * 0.12)} feel="wait" seed={i + 9} look={-1} />)}
        <Card t={t} a={zinc} b={copper - 0.25} x={440} y={560} s={52} c="#e9eef2">
          ZINC
        </Card>
        <Card t={t} a={copper + 0.1} x={1450} y={580} s={52} c="#ffd9b8">
          COPPER
        </Card>
      </Place>
      {blur > 0 && <rect width={1920} height={1080} fill="#fffaf0" opacity={0.35} />}
      {blur > 0 && <g opacity={0.6}>{[...Array(16)].map((_, i) => <rect key={i} x={rnd(i) * 1920 - 200} y={rnd(i * 3) * 1080} width={500} height={6} rx={3} fill="#fff" />)}</g>}
      <rect width={1920} height={1080} fill="#fffaf0" opacity={1 - pr(t, dive + 0.6, dive + 0.95)} />
      <Note o={pr(t, dive + 0.6, dive + 1)}>a picture, not to scale</Note>
    </g>
  );
};

/* ---- the street of the two houses: the wire over the lane, the gap in it ---- */
const WIRE: P[] = [[600, 382], [700, 304], [830, 266], [960, 256], [1090, 266], [1210, 304], [1300, 372]];
const BULB: P = [960, 256 + 1.55 * 52];
const WL = pathLen(WIRE);
/** where the wire is cut open by the bulb: electrons pass through its glass */
const Chasm: React.FC<{p: number}> = ({p}) => {
  if (p <= 0) return null;
  // a jagged crack along the middle of the lane: neither house can cross it
  const L: P[] = [[952, 780], [938, 840], [948, 880], [918, 940], [930, 990], [884, 1040], [870, 1100]],
    R: P[] = [[968, 780], [990, 830], [978, 890], [1018, 940], [1006, 995], [1058, 1040], [1066, 1100]];
  const sp = (q: P, d: number): P => [960 + (q[0] - 960) * p * d, q[1]];
  const poly = (d: number, dy = 0) => [...L.map((q) => sp(q, d)), ...R.slice().reverse().map((q) => sp(q, d))].map((q) => `${q[0]},${q[1] + dy}`).join(' ');
  return (
    <g strokeLinejoin="round">
      <defs>
        <linearGradient id="gGapEarth" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#c08a58" />
          <stop offset=".5" stopColor="#9a6a42" />
          <stop offset="1" stopColor="#d9a874" />
        </linearGradient>
        <linearGradient id="gGap" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8fb2ee" />
          <stop offset=".6" stopColor="#4a6cc4" />
          <stop offset="1" stopColor="#34509e" />
        </linearGradient>
      </defs>
      {/* the broken edge of the lane, its earth walls, and the cool blue depth */}
      <polygon points={poly(1.75)} fill="#efdcb4" stroke={INK} strokeWidth={5} />
      <polygon points={poly(1.4)} fill="url(#gGapEarth)" stroke={INK} strokeWidth={3} />
      {[0.25, 0.5].map((f) => (
        <polyline key={f} points={L.map((q) => sp(q, mix(1.4, 0.9, f))).map((q) => `${q[0]},${q[1] + 6}`).join(' ')} fill="none" stroke="#7a4a2a" strokeWidth={3} opacity={0.5} />
      ))}
      <polygon points={poly(0.85, 14)} fill="url(#gGap)" />
      <polygon points={poly(0.45, 30)} fill="#2c4590" opacity={0.55} />
      {[...Array(6)].map((_, i) => {
        const q = (i % 2 ? R : L)[1 + Math.floor(i / 2) * 2];
        const [px, py] = sp(q, 1.95);
        return <ellipse key={i} cx={px} cy={py + 4} rx={9 + 5 * rnd(i)} ry={6 + 2 * rnd(i * 2)} fill="#d9bf90" stroke={INK} strokeWidth={3} />;
      })}
    </g>
  );
};
const StreetSet: React.FC<{t: number; v: View; chasm?: number; wire?: number; flow?: number; on?: number; children?: any; bricks?: number}> = ({t, v, chasm = 0, wire = 0, flow, on = 0, children, bricks = 3}) => (
  <Place id="street" v={v} d={1}>
    <Clouds t={t} y={110} n={4} c="#ffffff" o={0.5} v={18} />
    <Chasm p={chasm} />
    {/* copper bricks already made, stacked by the copper door */}
    {[...Array(bricks)].map((_, i) => (
      <Brick key={i} x={1700 + (i % 3) * 56 - Math.floor(i / 3) * 28} y={1010 - Math.floor(i / 3) * 34} w={54} />
    ))}
    {children}
    {wire > 0 && <Wire pts={WIRE} grow={wire} w={10} />}
    {flow !== undefined && wire >= 1 && <Flow t={t} pts={WIRE} shift={flow} n={14} r={18} />}
    {wire > 0.5 && <Bulb t={t} x={BULB[0]} y={BULB[1]} r={52} on={on} />}
  </Place>
);

/* ======================= 4  Each zinc atom gives away two electrons ... through the bulb. ======================= */
const S4: React.FC<T> = ({t}) => {
  const two = wd(4, 'two'),
    drifts = wd(4, 'drifts'),
    ion = wd(4, 'ion'),
    over = wd(4, 'Over') - 0.2,
    grabs = wd(4, 'grabs'),
    solid = wd(4, 'solid'),
    but = wd(4, 'But') - 0.15,
    cannot = wd(4, 'cannot'),
    only = wd(4, 'only'),
    wire = wd(4, 'wire'),
    bulb = wd(4, 'bulb');
  const shot = t < over ? 0 : t < but ? 1 : 2;
  const v =
    shot === 0
      ? fly(t, [[L(4) - 0.6, 520, 760, 1.5], [two, 500, 740, 1.58], [ion, 440, 700, 1.52], [over, 460, 700, 1.5]])
      : shot === 1
        ? fly(t, [[over, 1380, 760, 1.5], [grabs, 1440, 770, 1.58], [solid, 1480, 780, 1.6], [but, 1480, 780, 1.6]])
        : fly(t, [[but, 960, 700, 1.25], [cannot, 960, 640, 1.12], [only, 960, 560, 1.06], [LE(4) + 0.8, 960, 520, 1.1]]);
  // shot 0: a zinc atom on the doorstep gives its two electrons and floats off as Zn2+
  const gave = pr(t, two - 0.1, two + 0.5, eo),
    away = pr(t, drifts, ion + 1.2, eio);
  // shot 1: a copper ion catches two electrons and turns into copper
  const catchP = pr(t, grabs - 0.6, grabs, eio),
    turned = t > solid;
  return (
    <g>
      <Paint />
      <StreetSet t={t} v={v} chasm={shot === 2 ? pr(t, cannot - 0.1, cannot + 0.5, back) : 0} wire={shot === 2 ? pr(t, wire - 0.3, wire + 0.7, eio) : 0} on={0} bricks={turned || shot === 2 ? 4 : 3}>
        {shot === 0 && (
          <g>
            <Ion t={t} x={mix(440, 200, away)} y={mix(860, 560, away) + sn(t, 1.4) * 8} r={66} kind={t > drifts - 0.1 ? 'zn2' : 'zn'} badge={popIn(t, drifts - 0.1)} feel={t > two ? 'joy' : 'go'} look={0.6} />
            {[0, 1].map((i) => (
              <Electron key={i} t={t} x={mix(470 + i * 30, 640 + i * 110, gave) + (t > two + 0.5 ? (t - two - 0.5) * 40 : 0)} y={mix(840 - i * 30, 760 - i * 60, gave) + sn(t, 0.9, i * 0.4) * 10} r={30 * (t > two - 0.1 ? 1 : 0.0001)} feel="joy" seed={i + 2} look={-1} />
            ))}
            <Card t={t} a={ion - 0.1} x={mix(440, 200, away)} y={mix(860, 560, away) - 130} s={40} c="#e9eef2">
              ION
            </Card>
          </g>
        )}
        {shot === 1 && (
          <g>
            {!turned ? (
              <Ion t={t} x={1460} y={860 + sn(t, 1.3) * 8} r={66} kind="cu2" feel={t > grabs ? 'joy' : 'wait'} look={-1} />
            ) : (
              <g>
                <Sparks t={t} n={10} x={1360} y={780} w={200} h={160} seed={4} c="#fff3c8" r={20} />
                <Brick x={mix(1460, 1756, pr(t, solid + 0.5, solid + 1.1, eio))} y={mix(890, 976, pr(t, solid + 0.5, solid + 1.1, eio)) - Math.sin(pr(t, solid + 0.5, solid + 1.1) * Math.PI) * 120} w={mix(110, 54, pr(t, solid + 0.5, solid + 1.1))} shine={1 - pr(t, solid, solid + 0.6)} />
              </g>
            )}
            {!turned &&
              [0, 1].map((i) => <Electron key={i} t={t} x={mix(1100 - i * 80, 1460 + (i ? 92 : -92), catchP)} y={mix(760 + i * 40, 846, catchP) - Math.sin(catchP * Math.PI) * (80 + i * 90)} r={30} feel={catchP > 0.9 ? 'shock' : 'go'} seed={i + 4} look={1} />)}
          </g>
        )}
        {shot === 2 && (
          <g>
            <Elem t={t} x={440} y={915} r={80} el="zn" arms={t > only ? 'shrug' : 'give'} mood={t > cannot ? 'worry' : 'happy2'} lx={0.7} />
            <Elem t={t} x={1450} y={935} r={80} el="cu" arms="grab" mood={t > cannot ? 'worry' : 'sly'} lx={-0.7} />
            {[0, 1, 2].map((i) => (
              <Electron key={i} t={t} x={760 + i * 48} y={880 - i * 6} r={26} feel={t > cannot ? 'shock' : 'go'} seed={i} look={1} legs={1} />
            ))}
          </g>
        )}
      </StreetSet>
      {shot === 2 && (
        <Pop t={t} a={wire} b={LE(4) + 2} x={960} y={150} s={80} c="#ffd23a">
          WIRE
        </Pop>
      )}
      <Note o={1}>not to scale</Note>
    </g>
  );
};

/* ======================= 5  So the electrons run along the wire ... called the Daniell cell. ======================= */
const S5: React.FC<T> = ({t}) => {
  const run = wd(5, 'run'),
    light = wd(5, 'light'),
    anode = wd(5, 'anode'),
    cathode = wd(5, 'cathode'),
    together = wd(5, 'Together') - 0.1,
    galv = wd(5, 'galvanic'),
    dan = wd(5, 'Daniell');
  const flow = (t - L(5)) * 130;
  const shot = t < anode - 1.2 ? 0 : t < together ? 1 : 2;
  // shot 0: ride along the wire with the electrons
  const lead = cl((t - L(5) + 0.4) * 130 + 0, 0, WL);
  const [ex, ey] = along(WIRE, (lead * 1.0) % WL);
  const v =
    shot === 0
      ? fly(t, [[L(5) - 0.6, 640, 420, 1.6], [run, ex, ey + 60, 1.6], [light, BULB[0] - 40, BULB[1] - 20, 1.6], [anode - 1.2, BULB[0] + 80, BULB[1], 1.55]], 0.6)
      : shot === 1
        ? fly(t, [[anode - 1.2, 760, 640, 1.18], [anode + 0.3, 520, 650, 1.3], [cathode + 0.3, 1400, 660, 1.3], [together, 1100, 620, 1.15]])
        : fly(t, [[together, 960, 560, 1.05], [LE(5) + 1, 960, 560, 1.08]]);
  const on = pr(t, light - 0.1, light + 0.3);
  const card = shot === 2 ? pr(t, together, together + 0.6, eo) : 0;
  return (
    <g>
      <Paint />
      <StreetSet t={t} v={v} wire={1} flow={flow} on={on} bricks={4}>
        <Elem t={t} x={440} y={915} r={80} el="zn" arms="give" mood="laugh" lx={0.7} />
        <Elem t={t} x={1450} y={935} r={80} el="cu" arms="grab" mood="happy2" lx={-0.7} />
        <Chasm p={1} />
        {shot >= 1 && (
          <g>
            <Sign t={t} a={anode} x={430} y={500} s={0.95} c="#e9eef2">
              ANODE
            </Sign>
            <Sign t={t} a={cathode} x={1520} y={520} s={0.95} c="#ffd9b8">
              CATHODE
            </Sign>
          </g>
        )}
      </StreetSet>
      {shot === 0 && <Note o={1}>not to scale</Note>}
      {card > 0 && (
        <g>
          <rect width={1920} height={1080} fill="#fffaf0" opacity={0.55 * card} />
          <g transform={`translate(960 560) scale(${mix(0.6, 1, card)}) translate(-960 -560)`} opacity={card}>
            <rect x={300} y={150} width={1320} height={830} rx={40} fill="#fffaf0" stroke={NAVY} strokeWidth={8} />
            <Glass t={t} x={640} y={900} h={380} blue={0.08} strip="zn" />
            <Glass t={t} x={1280} y={900} h={380} blue={1} strip="cu" />
            {/* the back road between the two glasses: its job is told later */}
            <path d="M760 760V470Q760 430 800 430H1120Q1160 430 1160 470V760" fill="none" stroke="#5f8796" strokeWidth={40} strokeLinejoin="round" />
            <path d="M760 760V470Q760 430 800 430H1120Q1160 430 1160 470V760" fill="none" stroke="#e8f6fb" strokeWidth={30} strokeLinejoin="round" />
            <path d="M752 740V476Q752 438 790 438" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
            <Wire pts={[[640, 520], [640, 330], [900, 330]]} w={10} />
            <Wire pts={[[1020, 330], [1280, 330], [1280, 520]]} w={10} />
            <Bulb t={t} x={960} y={330 + 1.55 * 50 - 50} r={50} on={1} />
            <Flow t={t} pts={[[640, 520], [640, 330], [900, 330]]} shift={(t - together) * 120} n={5} r={16} />
            <Flow t={t} pts={[[1020, 330], [1280, 330], [1280, 520]]} shift={(t - together) * 120} n={5} r={16} />
            <Txt x={640} y={960} s={40} c={NAVY}>
              anode
            </Txt>
            <Txt x={1280} y={960} s={40} c={NAVY}>
              cathode
            </Txt>
            <Txt x={420} y={760} s={38} c="#5a6a75">
              zinc
            </Txt>
            <Txt x={1510} y={760} s={38} c="#a84a1a">
              copper
            </Txt>
          </g>
          <Card t={t} a={galv} b={dan - 0.05} x={960} y={110} s={60} c="#ffd23a">
            GALVANIC CELL
          </Card>
          <Card t={t} a={dan} x={960} y={110} s={60} c="#ffd23a">
            DANIELL CELL
          </Card>
        </g>
      )}
    </g>
  );
};

/* ======================= 6  Now the surprise ... Then why is it dark? ======================= */
const Tally: React.FC<{x: number; y: number; n: number; title: string; c: string}> = ({x, y, n, title, c}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-130} y={-80} width={260} height={160} rx={24} fill="#fffaf0" stroke={NAVY} strokeWidth={7} />
    <rect x={-130} y={-80} width={260} height={56} rx={24} fill={c} stroke={NAVY} strokeWidth={7} />
    <text y={-38} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
      {title}
    </text>
    <text y={56} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={76} fill={NAVY}>
      {String(n)}
    </text>
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const every = wd(6, 'Every') - 0.2,
    arrives = wd(6, 'arrives'),
    not1 = wd(6, 'Not'),
    used = wd(6, 'used'),
    bulbW = wd(6, 'bulb') - 0.3,
    push = wd(6, 'push'),
    kab = wd(6, 'Kabir') - 0.15,
    betrayed = wd(6, 'betrayed'),
    dark = wd(6, 'dark');
  const shot = t < bulbW ? 0 : t < kab ? 1 : 2;
  const flow = (t - L(6)) * 130;
  if (shot === 0) {
    const v = fly(t, [[L(6) - 0.6, 960, 520, 1.12], [arrives, 960, 500, 1.05], [used, 960, 520, 1.08], [bulbW, 960, 420, 1.3]]);
    const n = Math.max(0, Math.floor((t - every) * 6));
    return (
      <g>
        <Paint />
        <StreetSet t={t} v={v} wire={1} flow={flow} on={1} bricks={4}>
          <Chasm p={1} />
          <Elem t={t} x={440} y={915} r={80} el="zn" arms="give" mood="happy2" lx={0.7} />
          <Elem t={t} x={1450} y={935} r={80} el="cu" arms="grab" mood="happy2" lx={-0.7} />
          {t > every && (
            <g>
              <g transform={`translate(380 610) scale(${popIn(t, every)})`}>
                <Tally x={0} y={0} n={n} title="OUT" c="#e9eef2" />
              </g>
              <g transform={`translate(1540 620) scale(${popIn(t, every + 0.15)})`}>
                <Tally x={0} y={0} n={n} title="IN" c="#ffd9b8" />
              </g>
            </g>
          )}
        </StreetSet>
        {t > not1 && (
          <g transform={`translate(960 620) scale(${popIn(t, not1)})`}>
            <circle r={70} fill="#2e9a5a" stroke="#fff" strokeWidth={10} />
            <text y={26} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={72} fill="#fff">
              =
            </text>
          </g>
        )}
        <Pop t={t} a={wd(6, 'surprise')} b={every + 0.6} x={960} y={160} s={84} c="#ffd23a">
          SURPRISE!
        </Pop>
      </g>
    );
  }
  if (shot === 1) {
    // inside the bulb: one electron walks the hot wire; only its push glows off as light
    const v = fly(t, [[bulbW, 960, 560, 1.0], [push, 960, 560, 1.06], [kab, 960, 540, 1.1]]);
    const q = pr(t, bulbW + 0.2, kab - 0.2, lin);
    const fil: P[] = [[420, 760], [620, 560], [780, 700], [960, 520], [1140, 700], [1300, 560], [1500, 760]];
    const [x, y] = along(fil, pathLen(fil) * q);
    return (
      <g>
        <Paint />
        <StreetSet t={t} v={{cx: BULB[0], cy: BULB[1] + 40, z: 1.6}} wire={1} on={1} bricks={4} />
        <rect width={1920} height={1080} fill="#fff6d8" opacity={0.6} />
        <Layer v={v}>
          <Glow x={960} y={600} r={900} c="#ffe48a" o={0.8} />
          <Rays x={960} y={600} n={18} c="#fff3b0" o={0.35} a={t * 6} />
          <circle cx={960} cy={560} r={620} fill="none" stroke="#c07a10" strokeWidth={10} opacity={0.5} />
          <path d="M520 300A520 520 0 0 1 900 80" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.7} />
          <path d={'M' + fil.map((p) => p.join(' ')).join('L')} stroke="#ff8a1a" strokeWidth={44} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.5} />
          <path d={'M' + fil.map((p) => p.join(' ')).join('L')} stroke="#fff3c0" strokeWidth={18} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          {/* small glows peel off and fly away as light */}
          {[...Array(6)].map((_, i) => {
            const a = bulbW + 0.5 + i * 0.6,
              d = t - a;
            if (d < 0 || d > 2) return null;
            const [px, py] = along(fil, pathLen(fil) * pr(a, bulbW + 0.2, kab - 0.2, lin));
            return <Glow key={i} x={px + d * 120 * (i % 2 ? 1 : -1)} y={py - d * 260} r={60 * (1 - d / 2) + 10} c="#ffb52e" o={1 - d / 2} />;
          })}
          <Electron t={t} x={x} y={y - 70} r={72} feel={q > 0.5 ? 'go' : 'joy'} seed={3} legs={1} look={1} />
          {t > push && <Spark x={x + 60} y={y - 110} r={30 * Math.abs(sn(t, 0.3))} c="#fff" />}
        </Layer>
        <Card t={t} a={push} x={960} y={180} s={56} c="#ffb52e">
          LIGHT FROM THE PUSH
        </Card>
        <Note o={1}>not to scale</Note>
      </g>
    );
  }
  // Kabir, betrayed, and his dark torch
  const v = knock(fly(t, [[kab, 1460, 700, 1.38], [betrayed, 1410, 620, 1.6], [dark, 1400, 610, 1.64], [LE(6) + 0.8, 1395, 600, 1.66]]), t, betrayed, 5);
  const KX = 1420,
    KY = 1120,
    KH = 900 * KB;
  const [hx, hy] = at('kabir_weigh', KX, KY, KH, 108, 468);
  return (
    <g>
      <Paint />
      <Place id="cellar" v={v} d={1}>
        <Kid t={t} id="kabir_weigh" x={KX} y={KY} gh={KH} mood={t > dark ? 'worry' : t > betrayed ? 'shock' : 'calm'} lx={t > betrayed ? 0.3 : -0.8} ly={t > betrayed ? -0.2 : 0.4} />
        <Torch t={t} x={hx + 20} y={hy - 22} s={0.9} a={-8} face={t > betrayed ? 'worry' : 'calm'} />
        <Quest t={t} x={hx + 30} y={hy - 260} s={0.75} p={popIn(t, dark)} />
        {/* a cricket chirps */}
        {t > betrayed + 0.4 && (
          <g transform={`translate(1130 748) scale(1.35)`}>
            <path d="M-30 0Q0 -24 34 -4Q10 10 -30 0Z" fill="#6a8a3a" stroke={INK} strokeWidth={4} />
            <path d="M24 -10l26 -40M18 -12l10 -46" stroke={INK} strokeWidth={3} />
            {[0, 1].map((i) => (
              <path key={i} d={`M${40 + i * 16} -60q12 -8 0 -16`} stroke="#fffaf0" strokeWidth={4} fill="none" opacity={Math.abs(Math.sin(t * 9 + i))} />
            ))}
          </g>
        )}
      </Place>
      <Vignette o={0.2} />
    </g>
  );
};

/* ======================= 7  Because of the push itself ... about one point one volts. ======================= */
const HILL_PATH: P[] = [[330, 540], [700, 640], [1000, 730], [1250, 818], [1480, 890]];
const SlopeSet: React.FC<{t: number; v: View; children?: any; hill?: number}> = ({t, v, children, hill = 1}) => (
  <Place id="slope" v={v} d={1}>
    <Clouds t={t} y={180} n={5} c="#ffffff" o={0.55} v={20} />
    {children}
  </Place>
);
const S7: React.FC<T> = ({t}) => {
  const zinc = wd(7, 'Zinc'),
    wants = wd(7, 'wants'),
    copper = wd(7, 'copper'),
    diff = wd(7, 'difference'),
    drives = wd(7, 'drives'),
    volt = wd(7, 'voltage'),
    one = wd(7, 'one'),
    volts = wd(7, 'volts');
  const shot = t < drives - 0.2 ? 0 : 1;
  const roll = (i: number) => {
    const d = t - drives + 0.2 - i * 0.35;
    if (d < 0) return 0;
    return Math.min(pathLen(HILL_PATH), 160 * d * d * 0.5 + 60 * d) % (pathLen(HILL_PATH) + 1);
  };
  const v =
    shot === 0
      ? fly(t, [[L(7) - 0.6, 960, 600, 1.05], [zinc, 700, 560, 1.25], [copper, 1100, 700, 1.2], [diff, 960, 640, 1.06], [drives - 0.2, 900, 600, 1.1]])
      : fly(t, [[drives - 0.2, 640, 600, 1.32], [drives + 1.6, 900, 700, 1.2], [volt, 980, 650, 1.1], [LE(7) + 0.8, 990, 640, 1.08]]);
  const vv = pr(t, volt, one + 0.6, eo) * 1.1;
  return (
    <g>
      <Paint />
      <SlopeSet t={t} v={v}>
        <House t={t} x={260} y={540} s={0.9} el="zn" />
        <House t={t} x={1620} y={900} s={0.9} el="cu" />
        <Elem t={t} x={430} y={560} r={70} el="zn" arms={t > wants ? 'give' : 'rest'} mood={t > wants ? 'laugh' : 'happy2'} lx={0.7} />
        <Elem t={t} x={1440} y={900} r={56} el="cu" arms={t > copper ? 'grab' : 'rest'} mood="calm" lx={-0.6} />
        {t > diff - 0.2 && (
          <g opacity={pr(t, diff - 0.2, diff + 0.3)}>
            <path d="M380 560H1060M1000 900H1440" stroke="#fffaf0" strokeWidth={6} strokeDasharray="18 14" />
            <path d="M1020 580V880" stroke={NAVY} strokeWidth={14} strokeLinecap="round" />
            <path d="M1020 570l-30 50h60zM1020 890l-30 -50h60z" fill={NAVY} />
            <path d="M1020 580V880" stroke="#ffd23a" strokeWidth={7} strokeLinecap="round" />
          </g>
        )}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const u = roll(i);
          if (t < drives - 0.2 - 0.0) return <Electron key={i} t={t} x={520 + i * 40} y={560 + i * 12} r={24} feel="wait" seed={i} look={1} />;
          const [x, y] = along(HILL_PATH, u);
          return (
            <g key={i} transform={`translate(${x} ${y - 24}) rotate(${u * 1.4})`}>
              <Electron t={t} x={0} y={0} r={24} feel={u > 50 ? 'joy' : 'go'} seed={i} />
            </g>
          );
        })}
      </SlopeSet>
      {t > volt - 0.2 && (
        <g transform={`translate(1500 330) scale(${popIn(t, volt - 0.2) * 1.1})`}>
          <Meter t={t} x={0} y={0} v={vv} digits={vv > 1.09} />
        </g>
      )}
      <Txt x={900} y={1040} s={30} c="#fffaf0" o={pr(t, wants, wants + 0.5) * (shot === 0 ? 1 : 0)}>
        "wants" = tendency to react
      </Txt>
      <Note o={pr(t, diff, diff + 0.5)}>the hill is a picture of the voltage, not a real height</Note>
    </g>
  );
};

/* ======================= 8  But every gift changes both houses ... a little with each gift. ======================= */
const Rod: React.FC<{x: number; top: number; bot: number; w: number; el: 'zn' | 'cu'}> = ({x, top, bot, w, el}) => (
  <g strokeLinejoin="round">
    <rect x={x - w / 2} y={top} width={w} height={bot - top} rx={Math.min(14, w / 3)} fill={el === 'zn' ? 'url(#gSteel)' : 'url(#gCopperBar)'} stroke={INK} strokeWidth={5} />
    <rect x={x - w / 2 + w * 0.18} y={top + 10} width={w * 0.12} height={bot - top - 20} rx={4} fill="#fff" opacity=".5" />
    <text x={x} y={top + 70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={el === 'zn' ? '#3d4852' : '#fff1de'}>
      {el === 'zn' ? 'Zn' : 'Cu'}
    </text>
  </g>
);
/** the slope with the zinc house sliding down it: k = 1 at the top, 0 down on the meadow beside copper */
const ZN_SLIDE: P[] = [[260, 540], [700, 640], [1000, 730], [1250, 818], [1330, 880]];
const znHouse = (k: number): P => {
  const [x, y] = along(ZN_SLIDE, pathLen(ZN_SLIDE) * (1 - k));
  return [x, y];
};
const S8: React.FC<T> = ({t}) => {
  const thinner = wd(8, 'thinner'),
    fatter = wd(8, 'fatter'),
    crowd = wd(8, 'crowd'),
    low = wd(8, 'low'),
    fades = wd(8, 'fades'),
    so = wd(8, 'So') - 0.2,
    slips = wd(8, 'slips'),
    gift = wd(8, 'gift', 2);
  if (t < so) {
    const v = fly(t, [[L(8) - 0.6, 960, 600, 1.08], [thinner, 600, 640, 1.3], [fatter, 1320, 640, 1.3], [crowd, 760, 620, 1.15], [fades, 1200, 600, 1.15], [so, 960, 580, 1.08]]);
    const k = pr(t, L(8) + 0.5, so, lin); // the time-lapse
    const zw = mix(120, 44, pr(t, thinner - 0.6, low, eio)),
      cw = mix(70, 150, pr(t, fatter - 0.6, fades, eio)),
      blue = 1 - pr(t, low, fades + 0.6, eio),
      nZn = Math.floor(mix(3, 16, pr(t, L(8) + 0.5, fades, lin))),
      nCu = Math.ceil(mix(14, 1, pr(t, crowd, fades + 0.4, lin)));
    return (
      <g>
        <Paint />
        <Place id="water" v={v} d={1}>
          <Shimmer t={t} y0={320} y1={420} n={40} c="#ffffff" o={0.4} />
          {/* the blue of the copper side fades */}
          <rect x={-100} y={330} width={1060} height={800} fill="#f4fcff" opacity={0.5} />
          <rect x={980} y={330} width={1100} height={800} fill="#f4fcff" opacity={0.5 * (1 - blue)} />
          <rect x={980} y={330} width={1100} height={800} fill="#1f7fd8" opacity={0.45 * blue} />
          <rect x={940} y={-60} width={40} height={1200} fill="#e8fbff" opacity={0.75} stroke="#7fb8cc" strokeWidth={4} />
          <Rod x={480} top={-80} bot={880} w={zw} el="zn" />
          <Rod x={1440} top={-80} bot={880} w={cw} el="cu" />
          {[...Array(nZn)].map((_, i) => (
            <Ion key={i} t={t} x={180 + rnd(i * 3) * 700 + sn(t, 3, rnd(i)) * 20} y={420 + rnd(i * 7) * 520 + sn(t, 2.4, rnd(i * 2)) * 14} r={34 * popIn(t, L(8) + 0.5 + i * 0.5)} kind="zn2" feel={i > 10 ? 'shock' : 'wait'} seed={i} look={rnd(i) - 0.5} />
          ))}
          {[...Array(nCu)].map((_, i) => (
            <Ion key={i} t={t} x={1060 + rnd(i * 5 + 1) * 800 + sn(t, 3, rnd(i)) * 20} y={420 + rnd(i * 11 + 2) * 520 + sn(t, 2.4, rnd(i * 2)) * 14} r={34} kind="cu2" feel={i < 3 ? 'sad' : 'wait'} seed={i + 30} look={rnd(i) - 0.5} />
          ))}
        </Place>
        {/* the clock of the time-lapse */}
        <g transform="translate(1760 150)">
          <circle r={70} fill="#fffaf0" stroke={NAVY} strokeWidth={7} />
          <path d={`M0 0L${Math.sin(k * 40) * 50} ${-Math.cos(k * 40) * 50}`} stroke={NAVY} strokeWidth={7} strokeLinecap="round" />
          <path d={`M0 0L${Math.sin(k * 3.3) * 34} ${-Math.cos(k * 3.3) * 34}`} stroke="#d6283a" strokeWidth={9} strokeLinecap="round" />
          <circle r={8} fill={NAVY} />
        </g>
        <Card t={t} a={thinner} b={so} x={480} y={980} s={44} c="#e9eef2">
          THINNER
        </Card>
        <Card t={t} a={fatter} b={so} x={1440} y={980} s={44} c="#ffd9b8">
          FATTER
        </Card>
        <Note o={1}>not to scale</Note>
      </g>
    );
  }
  // back on the hill: the zinc house slides lower, the electrons slow down
  const k = mix(1, 0.32, pr(t, so + 0.3, LE(8) + 0.6, eio));
  const [hx, hy] = znHouse(k);
  const v = fly(t, [[so, 900, 640, 1.1], [slips, 1000, 700, 1.18], [LE(8) + 0.8, 1040, 720, 1.22]]);
  const meter = mix(1.1, 0.4, pr(t, so + 0.3, LE(8) + 0.6, eio));
  return (
    <g>
      <Paint />
      <SlopeSet t={t} v={v}>
        <House t={t} x={1620} y={900} s={0.9} el="cu" />
        <House t={t} x={hx} y={hy} s={0.9} el="zn" />
        <Elem t={t} x={hx + 150} y={hy + 14} r={60} el="zn" arms="give" mood={k < 0.7 ? 'worry' : 'happy2'} lx={0.7} thin={mix(0.82, 1, k)} />
        <Elem t={t} x={1440} y={900} r={56} el="cu" arms="rest" mood={k < 0.6 ? 'calm' : 'happy2'} lx={-0.6} />
        {[0, 1, 2, 3].map((i) => {
          const sp = mix(1, 0.25, 1 - k),
            q = ((t - so) * 0.22 * sp + i * 0.25) % 1,
            seg: P[] = [[hx + 120, hy], [1350, 890]];
          const [x, y] = along(seg, pathLen(seg) * q);
          return <Electron key={i} t={t} x={x} y={y - 24} r={24} feel={k < 0.6 ? 'tired' : 'go'} seed={i} legs={1} look={1} />;
        })}
      </SlopeSet>
      <g transform="translate(1520 300) scale(1.1)">
        <Meter t={t} x={0} y={0} v={meter} digits={false} />
      </g>
      <Note o={1}>the hill is a picture of the voltage, not a real height</Note>
    </g>
  );
};

/* ======================= 9  Until the two houses stop wanting ... It is content. ======================= */
const S9: React.FC<T> = ({t}) => {
  const stop = wd(9, 'stop'),
    nothing = wd(9, 'Nothing'),
    zero = wd(9, 'zero'),
    equi = wd(9, 'equilibrium'),
    dead = wd(9, 'dead') - 0.3,
    empty = wd(9, 'empty'),
    content = wd(9, 'content');
  if (t < dead) {
    const k = mix(0.32, 0, pr(t, L(9) - 0.3, stop + 0.6, eio));
    const [hx, hy] = znHouse(k);
    const v = fly(t, [[L(9) - 0.6, 1040, 720, 1.22], [nothing, 1250, 760, 1.42], [zero, 1300, 700, 1.3], [dead, 1240, 660, 1.2]]);
    const meter = mix(0.4, 0, pr(t, L(9), zero, eio));
    return (
      <g>
        <Paint />
        <SlopeSet t={t} v={v}>
          <House t={t} x={1640} y={900} s={0.9} el="cu" light={t > equi ? 0 : 0.6} />
          <House t={t} x={hx - 40} y={hy} s={0.9} el="zn" light={t > equi ? 0 : 0.6} />
          <Elem t={t} x={hx + 100} y={hy + 16} r={56} el="zn" arms={t > zero ? 'rest' : 'shrug'} mood={t > equi ? 'happy' : 'worry'} lx={0.5} thin={0.82} />
          <Elem t={t} x={1800} y={930} r={56} el="cu" arms={t > zero ? 'rest' : 'shrug'} mood={t > equi ? 'happy' : 'calm'} lx={-0.6} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Electron key={i} t={t} x={1390 + i * 46} y={950 - (i % 2) * 8} r={24} feel={t > nothing ? (i === 2 ? 'sleep' : 'wait') : 'tired'} seed={i} look={sn(t, 1.6, i * 0.3)} legs={1} />
          ))}
          {t > nothing && <path d="M1380 920H1620" stroke="#fffaf0" strokeWidth={5} strokeDasharray="14 12" opacity={pr(t, nothing, nothing + 0.4)} />}
        </SlopeSet>
        <g transform="translate(1520 300) scale(1.1)">
          <Meter t={t} x={0} y={0} v={meter} digits={t > zero - 0.05} />
        </g>
        <Pop t={t} a={equi} x={760} y={220} s={100} c="#ffd23a">
          EQUILIBRIUM
        </Pop>
        <Note o={1}>flat: no push left</Note>
      </g>
    );
  }
  // the two of them at rest on the lane; inside the dead cell, everything is still there
  const v = fly(t, [[dead, 960, 640, 1.08], [content, 960, 660, 1.14], [LE(9) + 0.8, 960, 670, 1.16]]);
  return (
    <g>
      <Paint />
      <StreetSet t={t} v={v} wire={1} on={0} bricks={9}>
        <Elem t={t} x={440} y={915} r={80} el="zn" arms="rest" mood="happy" thin={0.82} />
        <Elem t={t} x={1450} y={935} r={88} el="cu" arms="rest" mood="happy" />
        {[0, 1].map((i) => {
          const q = (t * 0.5 + i * 0.5) % 1;
          return (
            <Txt key={i} x={500 + q * 40} y={720 - q * 80} s={30 + q * 20} c={NAVY} o={Math.sin(q * Math.PI)}>
              z
            </Txt>
          );
        })}
      </StreetSet>
      {t > empty - 0.3 && (
        <g transform={`translate(960 560) scale(${popIn(t, empty - 0.3)})`}>
          <circle r={250} fill="#fffaf0" stroke={NAVY} strokeWidth={8} />
          <DryCell t={t} x={0} y={170} h={330} face={t > content ? 'happy' : 'calm'} />
          <clipPath id="xr">
            <rect x={-60} y={-130} width={120} height={230} rx={14} />
          </clipPath>
          <g clipPath="url(#xr)">
            <rect x={-60} y={-130} width={120} height={230} fill="#dff3ff" />
            {[...Array(8)].map((_, i) => (
              <Electron key={i} t={t} x={-30 + (i % 2) * 60} y={-100 + Math.floor(i / 2) * 56} r={20} feel="content" seed={i} />
            ))}
          </g>
          <rect x={-60} y={-130} width={120} height={230} rx={14} fill="none" stroke={NAVY} strokeWidth={5} />
        </g>
      )}
      <Card t={t} a={content} x={960} y={900} s={54} c="#ffd23a">
        ALL STILL THERE
      </Card>
    </g>
  );
};

/* ======================= 10  So make it want again, says Kabir ... runs only once. ======================= */
const Plug: React.FC<{t: number; x: number; y: number; s?: number; strain?: number; a?: number}> = ({t, x, y, s = 1, strain = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-60 40Q-140 120 -260 100" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M-60 40Q-140 120 -260 100" stroke="#fffaf0" strokeWidth={14} fill="none" strokeLinecap="round" />
    <rect x={-70} y={-90} width={140} height={150} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={6} />
    {[-28, 28].map((d) => (
      <rect key={d} x={d - 9} y={-140} width={18} height={56} rx={6} fill="url(#gBrassH)" stroke={INK} strokeWidth={4} />
    ))}
    <g transform="translate(0 -14)">
      <Face t={t} r={70} mood={strain > 0.5 ? 'worry' : 'happy2'} skin="#fffaf0" ink={NAVY} seed={7} gap={0.3} />
    </g>
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 70} -10L${d * 70 + 90} -60`} stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <path d={`M${d * 70} -10L${d * 70 + 90} -60`} stroke="#fffaf0" strokeWidth={9} strokeLinecap="round" />
        <circle cx={d * 70 + 90} cy={-60} r={16} fill="#fffaf0" stroke={INK} strokeWidth={5} />
      </g>
    ))}
    {strain > 0.3 && [0, 1].map((i) => <path key={i} d={`M${-90 - i * 20} ${-80 + ((t * 60 + i * 20) % 40)}q-8 10 0 16q8 -6 0 -16`} fill="#9fd8f5" />)}
  </g>
);
const S10: React.FC<T> = ({t}) => {
  const make = wd(10, 'make'),
    want = wd(10, 'want'),
    you = wd(10, 'You') - 0.2,
    backW = wd(10, 'back'),
    harder = wd(10, 'harder'),
    phone = wd(10, 'phone'),
    but = wd(10, 'But') - 0.2,
    primary = wd(10, 'primary'),
    once = wd(10, 'once');
  const shot = t < you ? 0 : t < but ? 1 : 2;
  if (shot === 0) {
    const v = fly(t, [[L(10) - 0.6, 900, 700, 1.3], [want, 1000, 640, 1.45], [you, 1020, 630, 1.5]]);
    const KX = 1180,
      KY = 1030;
    const [kx, ky] = at('kabir_shake', KX, KY, 700 * KB, 122, 318);
    return (
      <g>
        <Paint />
        <Place id="cellar" v={v} d={1}>
          <ellipse cx={740} cy={1024} rx={140} ry={16} fill="#3a1a08" opacity=".25" />
          <Kid t={t} id="tara_explain" x={740} y={1020} gh={700} mood="calm" lx={0.7} />
          <ellipse cx={KX} cy={KY + 4} rx={100} ry={14} fill="#3a1a08" opacity=".28" />
          <g transform={`translate(0 ${-Math.abs(sn(t, 0.5)) * 14 * pr(t, make, make + 0.2)})`}>
            <Torch t={t} x={kx} y={ky + 8} s={0.52} a={-90 + Math.sin(t * 30) * 6 * pr(t, make, make + 0.2)} />
            <Kid t={t} id="kabir_shake" x={KX} y={KY} gh={700 * KB} mood={t > make ? 'shock' : 'calm'} lx={-0.6} />
          </g>
        </Place>
        <Vignette o={0.08} />
        <Pop t={t} a={want} b={you} x={1250} y={250} s={90} c="#ffd23a">
          AGAIN!
        </Pop>
      </g>
    );
  }
  if (shot === 1) {
    // a charger pushes the electrons back up the hill; the zinc house climbs back up
    const k = mix(0.15, 0.8, pr(t, backW, phone, eio));
    const [hx, hy] = znHouse(k);
    const v = fly(t, [[you, 1100, 760, 1.38], [backW, 980, 720, 1.32], [phone, 900, 680, 1.22], [but, 880, 660, 1.22]]);
    const up = mix(0.22, 0.85, pr(t, backW - 0.2, phone + 0.3, lin));
    const [px, py] = along(HILL_PATH, pathLen(HILL_PATH) * (1 - up * 0.75));
    return (
      <g>
        <Paint />
        <SlopeSet t={t} v={v}>
          <House t={t} x={1620} y={900} s={0.9} el="cu" />
          <House t={t} x={hx} y={hy} s={0.9} el="zn" />
          {[0, 1, 2].map((i) => {
            const [ex, ey] = along(HILL_PATH, pathLen(HILL_PATH) * (1 - up * 0.75) - 40 - i * 52);
            return <Electron key={i} t={t} x={ex} y={ey - 26} r={24} feel={i ? 'shock' : 'go'} seed={i} look={-1} />;
          })}
          <Plug t={t} x={px + 110} y={py - 90} s={0.8} strain={t > harder ? 1 : 0} a={-16} />
        </SlopeSet>
        {t > phone - 0.2 && (
          <g transform={`translate(1580 420) scale(${popIn(t, phone - 0.2)})`}>
            <circle r={230} fill="#fffaf0" stroke={NAVY} strokeWidth={8} />
            <Phone t={t} x={0} y={0} s={1.1} fill={pr(t, phone, but, lin)} />
          </g>
        )}
        <Card t={t} a={harder} b={phone - 0.2} x={1400} y={200} s={52} c="#ffd23a">
          PUSH HARDER
        </Card>
        <Note o={1}>a picture, not to scale</Note>
      </g>
    );
  }
  // a torch cell is a primary cell: one way only
  const v = fly(t, [[but, 760, 420, 1.45], [primary, 760, 440, 1.5], [LE(10) + 0.8, 760, 460, 1.52]]);
  const sign = pr(t, once - 0.3, once + 0.2, back);
  return (
    <g>
      <Paint />
      <Place id="stairs" v={v} d={1} />
      <rect width={1920} height={1080} fill="#fff4e0" opacity={0.3} />
      <Glow x={760} y={540} r={650} c="#fff0c8" o={0.75} />
      <DryCell t={t} x={760} y={930} h={640} turn={t * 0.3} stamp={pr(t, primary - 0.05, primary + 0.25, ei)} face={t > primary ? 'worry' : 'calm'} />
      {sign > 0 && (
        <g transform={`translate(1380 980) scale(1 ${sign})`}>
          <rect x={-12} y={-560} width={24} height={560} fill="url(#gSteel)" stroke={INK} strokeWidth={4} />
          <g transform="translate(0 -560)">
            <rect x={-240} y={-70} width={480} height={140} rx={16} fill="#fffaf0" stroke={NAVY} strokeWidth={8} />
            <path d="M-200 -18H120V-50L200 0L120 50V18H-200Z" fill="#d6283a" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
            <text x={-40} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#fff">
              ONE WAY
            </text>
          </g>
        </g>
      )}
    </g>
  );
};

/* ======================= 11  So Tara builds new wanting ... eight tea glasses. ======================= */
const RUG_Y = 1052;
const Bottle: React.FC<{x: number; y: number; blue: boolean; s?: number}> = ({x, y, blue, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={50} ry={9} fill="#2a1206" opacity=".25" />
    <path d="M-44 0V-120Q-44 -150 -18 -160V-196H18V-160Q44 -150 44 -120V0Z" fill={blue ? '#3aa0e0' : '#eaf7fb'} stroke="#3c6474" strokeWidth={5} opacity={0.95} />
    <rect x={-22} y={-224} width={44} height={30} rx={6} fill={blue ? '#1f5fa8' : '#c9d3dc'} stroke={INK} strokeWidth={4} />
    <rect x={-40} y={-106} width={80} height={52} rx={6} fill="#fffaf0" stroke={INK} strokeWidth={3} />
    <text y={-72} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={19} fill={NAVY}>
      {blue ? 'CuSO4' : 'ZnSO4'}
    </text>
    <path d="M-30 -130Q-34 -60 -30 -14" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity=".7" fill="none" />
  </g>
);
const Strips: React.FC<{x: number; y: number; el: 'zn' | 'cu'}> = ({x, y, el}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy={4} rx={70} ry={9} fill="#2a1206" opacity=".25" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-60 + i * 4} y={-14 - i * 9} width={130} height={20} rx={4} fill={el === 'zn' ? 'url(#gSteel)' : 'url(#gCopperBar)'} stroke={INK} strokeWidth={3} transform={`rotate(${-4 + i * 3})`} />
    ))}
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const builds = wd(11, 'builds'),
    under = wd(11, 'Under'),
    bed = wd(11, 'bed'),
    mother = wd(11, 'mother'),
    zinc = wd(11, 'Zinc') - 0.2,
    copper = wd(11, 'copper'),
    blue = wd(11, 'blue'),
    clear = wd(11, 'clear'),
    eight = wd(11, 'eight');
  const shot = t < zinc ? 0 : 1;
  const v =
    shot === 0
      ? fly(t, [[L(11) - 0.6, 1400, 380, 1.3], [builds, 1300, 600, 1.15], [under, 1100, 760, 1.3], [mother, 1180, 780, 1.38], [zinc, 1200, 800, 1.4]])
      : fly(t, [[zinc, 1200, 820, 1.42], [clear, 1240, 830, 1.5], [LE(11) + 0.8, 1260, 820, 1.52]]);
  const TX = 1560,
    TH = 800;
  const box = pr(t, bed - 0.3, bed + 0.5, back);
  return (
    <g>
      <Paint />
      <Place id="bedroom" v={v} d={1}>
        {/* fairy lights twinkle round the window */}
        {[...Array(14)].map((_, i) => (
          <Glow key={i} x={1340 + i * 42} y={100 + Math.sin(i * 0.7) * 20} r={22 + 6 * sn(t, 1.1, rnd(i))} c="#ffe08a" o={0.7} />
        ))}
                <g transform={`translate(${mix(860, 1080, box)} ${RUG_Y - 10})`}>
          <KitBox x={0} y={0} s={0.7} lid={pr(t, mother + 0.6, mother + 1.1, back)} />
          {t > mother && (
            <g transform={`translate(-60 -150) rotate(-10) scale(${popIn(t, mother) * (1 - pr(t, zinc, zinc + 0.3))})`}>
              <rect x={-110} y={-36} width={220} height={72} rx={10} fill="#fffaf0" stroke="#d6283a" strokeWidth={7} />
              <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill="#d6283a">
                SECRET
              </text>
            </g>
          )}
        </g>
        <ellipse cx={TX} cy={RUG_Y + 6} rx={220} ry={22} fill="#3a1a08" opacity=".25" />
        <Kid t={t} id="tara_build" x={TX} y={RUG_Y + 20} gh={TH} mood={t > builds ? 'happy2' : 'calm'} lx={-0.4} ly={0.7} />
        {/* the things for the new battery, one on each word */}
        {t > zinc + 0.1 && (
          <g>
            <g transform={`scale(1)`} opacity={popIn(t, zinc + 0.2)}>
              <Strips x={1020} y={RUG_Y + 10} el="zn" />
            </g>
            {t > copper && <Strips x={1180} y={RUG_Y + 10} el="cu" />}
            {t > blue && <Bottle x={840} y={RUG_Y + 10} blue s={1.05 * popIn(t, blue)} />}
            {t > clear && <Bottle x={1330} y={RUG_Y + 6} blue={false} s={1.05 * popIn(t, clear)} />}
            {[...Array(8)].map((_, i) => (t > eight + i * 0.1 ? <Glass key={i} t={t} x={770 + i * 78} y={RUG_Y + 52} h={92 * popIn(t, eight + i * 0.1)} /> : null))}
            
          </g>
        )}
      </Place>
    </g>
  );
};

/* ======================= 12  But it will not work ... A salt bridge. ======================= */
const GA: P = [1010, 1040],
  GB: P = [1330, 1040],
  GH = 300;
const TOPW: P[] = [[GA[0], GA[1] - GH * 1.02], [GA[0], 560], [GB[0], 560], [GB[0], GB[1] - GH * 1.02]];
const SA: P = [GA[0] + 70, GA[1] - 120],
  SB: P = [GB[0] - 70, GB[1] - 120],
  SAG = -430;
const Hanky: React.FC<{x: number; y: number; s?: number; cut?: number; a?: number}> = ({x, y, s = 1, cut = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${(i - 1.5) * 18 * cut} ${Math.abs(i - 1.5) * 8 * cut})`}>
        <rect x={-80 + i * 40} y={-30} width={40} height={60} fill="#ffffff" stroke={INK} strokeWidth={4} />
        <rect x={-80 + i * 40} y={-30} width={40} height={9} fill="#ef6a55" />
        <rect x={-80 + i * 40} y={21} width={40} height={9} fill="#ef6a55" />
      </g>
    ))}
  </g>
);
const TwoGlasses: React.FC<{t: number; plus: number; minus: number; on: number; flow: number; bridge: number; wet?: number; walk?: number}> = ({t, plus, minus, on, flow, bridge, walk = -1}) => (
  <g>
    <Glass t={t} x={GA[0]} y={GA[1]} h={GH} blue={0.06} strip="zn" signs={plus} sign="+" seed={1} />
    <Glass t={t} x={GB[0]} y={GB[1]} h={GH} blue={1} strip="cu" signs={minus} sign="–" seed={7} />
    <Wire pts={TOPW} w={9} />
    <Flow t={t} pts={TOPW} shift={flow} n={9} r={16} feel={on > 0.5 ? 'go' : 'shock'} />
    <Bulb t={t} x={(GA[0] + GB[0]) / 2} y={560 + 1.55 * 40} r={40} on={on} />
    <Strip a={SA} b={SB} sag={SAG} grow={bridge} wet={1} />
    {walk >= 0 &&
      [...Array(6)].map((_, i) => {
        const q = ((walk + i / 6) % 1) * 0.9 + 0.05;
        const [px, py] = stripPt(SA, SB, q, SAG),
          [mx, my] = stripPt(SA, SB, 1 - q, SAG);
        return (
          <g key={i}>
            <Ion t={t} x={px} y={py - 22} r={17} kind="plus" feel="go" seed={i} look={1} />
            <Ion t={t} x={mx} y={my + 4} r={17} kind="minus" feel="go" seed={i + 20} look={-1} />
          </g>
        );
      })}
  </g>
);
const S12: React.FC<T> = ({t}) => {
  const work = wd(12, 'work'),
    without = wd(12, 'Without'),
    plus = wd(12, 'plus'),
    minus = wd(12, 'minus'),
    stops = wd(12, 'stops'),
    blink = wd(12, 'blink'),
    hank = wd(12, 'handkerchief') - 0.4,
    cut = wd(12, 'cut'),
    soaked = wd(12, 'soaked'),
    salt = wd(12, 'salt'),
    ions = wd(12, 'Ions') - 0.25,
    walk = wd(12, 'walk'),
    neutral = wd(12, 'neutral'),
    bridge = wd(12, 'bridge');
  const shot = t < hank ? 0 : t < ions ? 1 : 2;
  if (shot === 1) {
    const v = fly(t, [[hank, 700, 760, 1.4], [cut, 640, 740, 1.48], [soaked, 600, 760, 1.5], [ions, 620, 760, 1.52]]);
    const KX = 560,
      KY = 1060,
      KH = 760 * KB;
    const [hx, hy] = at('kabir_weigh', KX, KY, KH, 100, 468);
    const dunk = pr(t, soaked, soaked + 0.5, eio) * (1 - pr(t, salt + 0.4, salt + 0.8, eio));
    return (
      <g>
        <Paint />
        <Place id="bedroom" v={v} d={1}>
          <ellipse cx={KX} cy={KY + 4} rx={110} ry={14} fill="#3a1a08" opacity=".28" />
          <Kid t={t} id="kabir_weigh" x={KX} y={KY} gh={KH} mood={t > cut ? 'sly' : 'calm'} lx={-0.6} />
          <Hanky x={hx + 20 - dunk * 40} y={hy - 30 + dunk * 230} s={0.9} cut={pr(t, cut, cut + 0.4, back)} a={-6} />
          {t > cut - 0.3 && t < soaked && (
            <g transform={`translate(${hx + 20} ${hy - 110}) rotate(${Math.sin(t * 20) * 12})`}>
              <circle cx={-26} cy={36} r={16} fill="none" stroke="#d6283a" strokeWidth={8} />
              <circle cx={26} cy={36} r={16} fill="none" stroke="#d6283a" strokeWidth={8} />
              <path d="M-14 26L30 -50M14 26L-30 -50" stroke="url(#gSteel)" strokeWidth={12} strokeLinecap="round" />
            </g>
          )}
          {t > soaked - 0.4 && (
            <g transform={`translate(${hx - 10} ${hy + 250}) scale(${popIn(t, soaked - 0.4)})`}>
              <ellipse cy={60} rx={130} ry={16} fill="#3a1a08" opacity=".22" />
              <path d="M-120 0Q-110 64 0 64Q110 64 120 0Z" fill="#c9d8e0" stroke={INK} strokeWidth={5} />
              <ellipse rx={120} ry={20} fill="#bfe6ff" stroke={INK} strokeWidth={5} />
              <ellipse cx={-30} cy={-2} rx={50} ry={6} fill="#fff" opacity=".7" />
            </g>
          )}
          {t > salt - 0.3 && (
            <g transform={`translate(${hx + 190} ${hy + 90 + Math.sin(t * 22) * 10 * pr(t, salt, salt + 0.2)}) rotate(150)`}>
              <rect x={-30} y={-60} width={60} height={110} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={5} />
              <path d="M-30 -40Q0 -84 30 -40" fill="#c9d3dc" stroke={INK} strokeWidth={5} />
              {[...Array(5)].map((_, i) => (
                <circle key={i} cx={(rnd(i) - 0.5) * 30} cy={-80 - ((t * 300 + i * 40) % 160)} r={4} fill="#fff" stroke={INK} strokeWidth={1} />
              ))}
            </g>
          )}
        </Place>
      </g>
    );
  }
  const v =
    shot === 0
      ? fly(t, [[L(12) - 0.6, 1170, 760, 1.32], [plus, 1080, 800, 1.45], [minus, 1260, 800, 1.45], [stops, 1170, 780, 1.42], [hank, 1170, 760, 1.4]])
      : fly(t, [[ions, 1170, 780, 1.45], [walk, 1170, 760, 1.5], [neutral, 1170, 780, 1.45], [bridge, 1170, 800, 1.35], [LE(12) + 0.8, 1170, 800, 1.3]]);
  const sPlus = shot === 0 ? pr(t, plus - 0.3, plus + 0.6) : 1 - pr(t, walk, neutral + 0.3);
  const sMinus = shot === 0 ? pr(t, minus - 0.3, minus + 0.6) : 1 - pr(t, walk, neutral + 0.3);
  const halt = shot === 0 ? (t < stops ? mix(0.38, 0.06, pr(t, L(12), stops)) * (0.85 + 0.15 * Math.abs(sn(t, 0.17))) : 0) : pr(t, neutral - 0.2, neutral + 0.3);
  // the electrons keep an exact position: they slow, stop, and later go on
  const flowAt = (tt: number) => {
    const a = L(12) - 1;
    if (shot === 0) return tt < stops ? (tt - a) * 120 - Math.max(0, tt - plus) ** 2 * 30 : (stops - a) * 120 - (stops - plus) ** 2 * 30;
    return (stops - a) * 120 - (stops - plus) ** 2 * 30 + Math.max(0, tt - neutral) * 120;
  };
  return (
    <g>
      <Paint />
      <Place id="bedroom" v={knock(v, t, blink, 10)} d={1}>
        <TwoGlasses t={t} plus={sPlus} minus={sMinus} on={halt} flow={flowAt(t)} bridge={shot === 2 ? pr(t, ions - 0.1, ions + 0.6, eio) : 0} walk={shot === 2 && t > walk - 0.3 ? (t - walk) * 0.45 : -1} />
        {shot === 0 && t > stops && t < hank && <Pop t={t} a={stops} x={1170} y={466} s={64} c="#ff7a6a">STOP!</Pop>}
      </Place>
      {shot === 0 && (
        <Pop t={t} a={work} b={without + 0.6} x={960} y={160} s={80} c="#ff7a6a">
          NOPE
        </Pop>
      )}
      {shot === 2 && (
        <Card t={t} a={bridge} x={960} y={104} s={64} c="#ffd23a">
          SALT BRIDGE
        </Card>
      )}
      <Note o={1}>ions not to scale</Note>
    </g>
  );
};

/* ======================= 13  So four cells in a row ... A wire. ======================= */
const S13: React.FC<T> = ({t}) => {
  const four = wd(13, 'four'),
    volts = wd(13, 'volts'),
    glows = wd(13, 'glows'),
    proudly = wd(13, 'proudly'),
    shop = wd(13, 'shop') - 0.3,
    mang = wd(13, 'manganese'),
    story = wd(13, 'story'),
    giver = wd(13, 'giver'),
    taker = wd(13, 'taker'),
    wire = wd(13, 'wire');
  const one = wd(13, 'One') - 0.25;
  const shot = t < shop ? 0 : t < one ? 1 : 2;
  if (shot === 0) {
    const v = fly(t, [[L(13) - 0.6, 1200, 800, 1.25], [volts, 1150, 820, 1.32], [glows, 1260, 820, 1.4], [shop, 1300, 800, 1.42]]);
    const xs = [640, 880, 1120, 1360];
    const glow = pr(t, glows - 0.1, glows + 0.4) * (0.55 + 0.06 * sn(t, 0.8));
    return (
      <g>
        <Paint />
        <Place id="bedroom" v={v} d={1}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#3a2a5a" opacity={0.0} />
          <ellipse cx={1700} cy={1070} rx={200} ry={20} fill="#3a1a08" opacity=".25" />
          <Kid t={t} id="tara_build" x={1720} y={1090} gh={760} mood={t > proudly ? 'laugh' : 'happy2'} lx={-0.7} ly={0.4} />
          {xs.map((x, i) => (
            <g key={i} opacity={popIn(t, four - 0.4 + i * 0.15)}>
              <Glass t={t} x={x - 60} y={965} h={150} blue={0.06} strip="zn" />
              <Glass t={t} x={x + 60} y={965} h={150} blue={1} strip="cu" />
              <Strip a={[x - 34, 915]} b={[x + 34, 915]} sag={-90} wet={1} />
              {i < 3 && <Wire pts={[[x + 60, 810], [x + 60, 775], [x + 180, 775], [x + 180, 810]]} w={6} />}
            </g>
          ))}
          <Wire pts={[[580, 810], [580, 775], [490, 775], [490, 1075], [1540, 1075], [1540, 1050]]} w={6} />
          <g opacity={pr(t, volts - 0.3, volts)}>
            <Wire pts={[[580, 810], [580, 640], [960, 640]]} w={6} />
            <Wire pts={[[1160, 640], [1420, 640], [1420, 760]]} w={6} />
          </g>
          <Wire pts={[[1420, 810], [1420, 760], [1540, 760], [1540, 1010]]} w={6} />
          <Torch t={t} x={1520} y={1036} s={0.9} a={180} on={glow * 1.4} beam={620} face={t > proudly ? 'happy2' : 'calm'} />
          <g transform={`translate(1060 600) scale(${popIn(t, volts - 0.3) * 0.9})`}>
            <Meter t={t} x={0} y={0} v={4.4 * pr(t, volts - 0.3, volts + 0.6, eo)} max={5} ticks={[0, 1, 2, 3, 4, 5]} digits={t > volts + 0.6} />
          </g>
          {t > glows && <Glow x={1720} y={760} r={260} c="#fff0b0" o={glow * 0.8} />}
        </Place>
        <Note x={1000} y={1050} o={pr(t, volts, volts + 0.4)}>4 × 1.1 V = 4.4 V: a white LED torch glows faintly</Note>
      </g>
    );
  }
  if (shot === 1) {
    // a shop cell, cut open: zinc case, carbon rod, manganese dioxide
    const v = fly(t, [[shop, 1100, 420, 1.5], [one, 1150, 440, 1.55]]);
    const cutP = pr(t, shop + 0.2, shop + 1.0, eio);
    return (
      <g>
        <Paint />
        <Place id="bedroom" v={v} d={1} />
        <rect width={1920} height={1080} fill="#fff4e0" opacity={0.3} />
        <Glow x={800} y={560} r={650} c="#fff0c8" o={0.75} />
        <DryCell t={t} x={800} y={930} h={660} cut={cutP} turn={0.15} />
        {cutP > 0.9 && (
          <g>
            <Txt x={1320} y={300} s={44} c={NAVY} anchor="start" o={pr(t, shop + 1, shop + 1.3)}>
              zinc case
            </Txt>
            <path d="M1300 290L940 380" stroke={NAVY} strokeWidth={5} opacity={pr(t, shop + 1, shop + 1.3)} />
            <Txt x={1320} y={470} s={44} c={NAVY} anchor="start" o={pr(t, shop + 1.3, shop + 1.6)}>
              carbon rod
            </Txt>
            <path d="M1300 460L815 520" stroke={NAVY} strokeWidth={5} opacity={pr(t, shop + 1.3, shop + 1.6)} />
            <Txt x={1320} y={640} s={44} c="#b0302a" anchor="start" o={pr(t, mang, mang + 0.3)}>
              manganese dioxide
            </Txt>
            <path d="M1300 630L900 660" stroke="#b0302a" strokeWidth={5} opacity={pr(t, mang, mang + 0.3)} />
          </g>
        )}
        <Card t={t} a={story} x={1180} y={860} s={50} c="#ffd23a">
          SAME STORY
        </Card>
        <Note o={1}>a dry cell, simplified</Note>
      </g>
    );
  }
  // one giver, one taker, a wire
  const v = fly(t, [[one, 960, 600, 1.08], [giver, 760, 640, 1.15], [taker, 1160, 640, 1.15], [wire, 960, 520, 1.12], [LE(13) + 0.8, 960, 540, 1.1]]);
  return (
    <g>
      <Paint />
      <StreetSet t={t} v={v} wire={1} flow={(t - one) * 160} on={t > wire ? 1 : 0.6} bricks={6}>
        <Chasm p={1} />
        <Elem t={t} x={440} y={915 - Math.abs(sn(t - giver, 0.6)) * 50 * pr(t, giver, giver + 0.1) * (1 - pr(t, taker, taker + 0.3))} r={90} el="zn" arms={t > giver ? 'up' : 'give'} mood="laugh" lx={0.7} />
        <Elem t={t} x={1450} y={935 - Math.abs(sn(t - taker, 0.6)) * 50 * pr(t, taker, taker + 0.1) * (1 - pr(t, wire, wire + 0.3))} r={90} el="cu" arms={t > taker ? 'up' : 'grab'} mood="laugh" lx={-0.7} />
      </StreetSet>
      <Card t={t} a={giver} x={440} y={540} s={50} c="#e9eef2">
        GIVER
      </Card>
      <Card t={t} a={taker} x={1480} y={540} s={50} c="#ffd9b8">
        TAKER
      </Card>
      <Card t={t} a={wire} x={960} y={110} s={50} c="#ffd23a">
        WIRE
      </Card>
    </g>
  );
};

/* ======================= 14  They find the treasure ... Equilibrium. ======================= */
const S14: React.FC<T> = ({t}) => {
  const find = wd(14, 'find'),
    coins = wd(14, 'coins'),
    eats = wd(14, 'Kabir') - 0.2,
    eleven = wd(14, 'eleven'),
    lies = wd(14, 'lies'),
    move = wd(14, 'move'),
    dead = wd(14, 'dead'),
    no = wd(14, 'No'),
    eq = wd(14, 'Equilibrium'),
    end = LE(14);
  const shot = t < eats ? 0 : t < lies - 0.1 ? 1 : 2;
  const lid = pr(t, find - 0.2, find + 0.5, back);
  const ChestOpen = (
    <g>
      {lid > 0 && (
        <g>
          <Glow x={960} y={560} r={420} c="#ffe48a" o={lid * (0.8 + 0.1 * sn(t, 0.7))} />
          <path d={`M770 600L${800 - 10 * lid} ${600 - 170 * lid}Q960 ${560 - 210 * lid} ${1120 + 10 * lid} ${600 - 170 * lid}L1150 600Z`} fill="#5a3214" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M790 590L${812 - 10 * lid} ${610 - 160 * lid}Q960 ${574 - 196 * lid} ${1108 + 10 * lid} ${610 - 160 * lid}L1130 590Z`} fill="#8a5a2a" />
          {[0.3, 0.7].map((q) => (
            <path key={q} d={`M${mix(780, 1140, q)} 600L${mix(800, 1120, q)} ${600 - 175 * lid}`} stroke="url(#gBrass)" strokeWidth={16} />
          ))}
          <path d="M770 600H1150V650H770Z" fill="#4a2410" stroke={INK} strokeWidth={6} />
          {[...Array(12)].map((_, i) => (
            <ChocCoin key={i} x={800 + i * 30} y={612 + (i % 2) * 10} r={22} f={0.5} />
          ))}
          <Sparks t={t} n={8} x={780} y={480} w={360} h={140} seed={3} c="#fff6c0" r={18 * lid} />
        </g>
      )}
    </g>
  );
  const nAte = Math.min(11, Math.max(0, Math.floor(((t - eats - 0.2) * 11) / Math.max(0.6, eleven + 0.3 - eats - 0.2)) + 1));
  if (shot === 0) {
    const v = fly(t, [[L(14) - 0.6, 960, 600, 1.1], [find, 960, 620, 1.2], [coins, 960, 600, 1.3], [eats, 960, 620, 1.32]]);
    return (
      <g>
        <Paint />
        <Place id="niche" v={v} d={1}>
          {ChestOpen}
          <CoinRain t={t} a={coins - 0.15} />
          <ellipse cx={500} cy={1064} rx={140} ry={16} fill="#3a1a08" opacity=".25" />
          <Kid t={t} id="tara_explain" x={500} y={1060} gh={680} mood="happy2" lx={0.7} ly={-0.2} />
          <ellipse cx={1420} cy={1064} rx={110} ry={14} fill="#3a1a08" opacity=".28" />
          <Kid t={t} id="kabir_shake" x={1420} y={1060} gh={680 * KB} mood={t > coins ? 'laugh' : 'shock'} lx={-0.6} />
        </Place>
        <Motes t={t} n={40} c="#ffe6a0" r={4.4} o={0.8} />
      </g>
    );
  }
  if (shot === 1) {
    // eleven coins go in, eleven wrappers fly out
    const v = fly(t, [[eats, 1300, 700, 1.4], [eleven, 1340, 680, 1.5], [lies - 0.1, 1340, 690, 1.52]]);
    const KX = 1380,
      KY = 1060,
      KH = 800 * KB;
    const [kx, ky] = at('kabir_shake', KX, KY, KH, 122, 318);
    return (
      <g>
        <Paint />
        <Place id="niche" v={v} d={1}>
          {ChestOpen}
          {[...Array(nAte)].map((_, i) => {
            const a = eats + 0.2 + ((i - 1) * Math.max(0.6, eleven + 0.3 - eats - 0.2)) / 11,
              d = t - a;
            return d < 1.2 ? <Wrapper key={i} x={kx - 80 - d * 400 * (0.6 + rnd(i))} y={ky - 40 - d * 500 + d * d * 600} r={24} a={d * 400} /> : <Wrapper key={i} x={kx - 80 - 1.2 * 400 * (0.6 + rnd(i))} y={1060 - rnd(i * 3) * 30} r={24} a={rnd(i) * 360} />;
          })}
          <Kid t={t} id="kabir_shake" x={KX} y={KY} gh={KH} mood="happy" lx={0} />
          {nAte < 11 && <ChocCoin x={kx + 6} y={ky - 6 + Math.sin(t * 16) * 6} r={30} />}
          <g transform={`translate(${KX + 250} ${KY - KH + 150}) scale(${popIn(t, eats + 0.3)})`}>
            <circle r={78} fill="#ffd23a" stroke={NAVY} strokeWidth={7} />
            <text y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={84} fill={NAVY}>
              {String(Math.max(1, nAte))}
            </text>
          </g>
        </Place>
      </g>
    );
  }
  // Kabir on the floor, quite still. The cousins lean in. Tara, deadpan.
  const v = fly(t, [[lies - 0.1, 900, 820, 1.42], [dead, 860, 760, 1.3], [no, 820, 700, 1.2], [eq, 860, 680, 1.15], [end + 2, 900, 640, 1.1], [end + 6.5, 920, 620, 1.12]]);
  const lean = pr(t, dead - 0.6, dead + 0.3, eo) * (1 - pr(t, eq + 0.5, eq + 1.3));
  const roll = pr(t, eq - 0.4, eq + 1.4, eo);
  const recap = end + 1.6;
  return (
    <g>
      <Paint />
      <Place id="niche" v={v} d={1}>
        {ChestOpen}
        {[...Array(11)].map((_, i) => (
          <Wrapper key={i} x={560 + rnd(i * 4) * 700} y={1040 + rnd(i * 3) * 40} r={22} a={rnd(i) * 360} />
        ))}
        <ellipse cx={860} cy={1066} rx={300} ry={20} fill="#3a1a08" opacity=".25" />
        <Kid t={t} id="kabir_lie" x={860} y={1074} gh={760 * KB} mood="happy" />
        {t > no - 0.4 && (
          <g>
            <ellipse cx={360} cy={1064} rx={140} ry={16} fill="#3a1a08" opacity=".25" />
            <Kid t={t} id="tara_explain" x={360} y={1060} gh={700} mood="sly" lx={0.8} ly={0.5} o={pr(t, no - 0.4, no)} />
          </g>
        )}
        {/* the home-made torch rolls up beside him, glowing faintly */}
        <Torch t={t} x={mix(1500, 1180, roll)} y={1030} s={0.8} a={-180 + roll * 360 * 1.5} on={0.5 * roll} beam={300} face={roll > 0.95 ? 'happy' : undefined} />
        {t > move && t < dead && <Txt x={1100} y={860} s={44} c={NAVY} o={0.8}>. . .</Txt>}
      </Place>
      {/* seven small cousins lean in over him: shadows on the edges of the frame */}
      {lean > 0 &&
        [...Array(7)].map((_, i) => {
          const right = i >= 3,
            k = right ? i - 3 : i,
            ln = lean * (1 - pr(t, no - 0.6, no));
          return ln <= 0 ? null : <Cousin key={i} t={t} x={right ? 2040 - 220 * ln - k * 95 : -120 + 220 * ln + k * 95} y={1120 - (k % 2) * 24} h={340 - k * 30} seed={i + 4} o={0.95 * ln} bob={0.15} lean={right ? -14 : 14} />;
        })}
      {t > dead && t < no && <Quest t={t} x={1400} y={420} s={0.7} p={popIn(t, dead)} />}
      <Pop t={t} a={eq} b={recap - 0.1} x={1320} y={300} s={92} c="#ffd23a">
        EQUILIBRIUM
      </Pop>
      {t > recap && (
        <g opacity={pr(t, recap, recap + 0.6)} transform={`translate(0 ${(1 - pr(t, recap, recap + 0.6, eo)) * 30})`}>
          <rect x={1100} y={110} width={760} height={420} rx={30} fill="#fffaf0" stroke={NAVY} strokeWidth={7} />
          <rect x={1100} y={110} width={760} height={84} rx={30} fill="#ffd23a" stroke={NAVY} strokeWidth={7} />
          <text x={1480} y={168} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY}>
            REMEMBER
          </text>
          {['Zinc gives electrons, copper takes', 'Electrons go round, none used up', 'The push falls to zero: equilibrium', 'A salt bridge keeps both neutral'].map((r, i) => (
            <g key={i} opacity={pr(t, recap + 0.5 + i * 0.4, recap + 0.9 + i * 0.4)}>
              <circle cx={1150} cy={248 + i * 76} r={25} fill="#ffd23a" stroke={NAVY} strokeWidth={4} />
              <text x={1150} y={259 + i * 76} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={31} fill={NAVY}>
                {String(i + 1)}
              </text>
              <text x={1190} y={259 + i * 76} fontFamily={fontFamily} fontWeight={700} fontSize={31} fill={NAVY}>
                {r}
              </text>
            </g>
          ))}
        </g>
      )}
      <Motes t={t} n={40} c="#ffe6a0" r={4.4} o={0.8} />
    </g>
  );
};
const CoinRain: React.FC<{t: number; a: number}> = ({t, a}) => {
  const d = t - a;
  if (d < 0) return null;
  return (
    <g>
      {[...Array(26)].map((_, i) => {
        const an = -Math.PI / 2 + (rnd(i) - 0.5) * 2.2,
          sp = 700 + 500 * rnd(i * 3),
          dd = Math.min(d, 2.4);
        const x = 960 + Math.cos(an) * sp * dd * 0.6,
          y = Math.min(1050 - rnd(i * 5) * 40, 600 + Math.sin(an) * sp * dd + 1300 * dd * dd * 0.5);
        return <ChocCoin key={i} x={x} y={y} r={24} a={dd * 300 * (rnd(i * 2) - 0.5)} f={y > 1000 ? 0.45 : 0.3 + 0.7 * Math.abs(Math.cos(dd * 6 + i))} />;
      })}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd23a', 960, 600]},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#fffaf0', 960, 540]},
  {C: S4, k: 'dis'},
  {C: S5, k: 'cut'},
  {C: S6, k: 'cut'},
  {C: S7, from: ['#8cc63f', 960, 540]},
  {C: S8, from: ['#9fe0ff', 960, 540]},
  {C: S9, k: 'dis'},
  {C: S10, k: 'cut'},
  {C: S11, from: ['#ffd23a', 1300, 800]},
  {C: S12, k: 'zoom'},
  {C: S13, k: 'dis'},
  {C: S14, from: ['#ffd23a', 960, 600]},
];
