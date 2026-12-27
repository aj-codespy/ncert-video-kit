// "Your Hand Is Lying to You"  One scene per line of script.txt. Two hands are the witnesses, a rubber duck is the judge, and a thermometer tells the truth.
import React from 'react';
import {Confetti, Cross, L, LE, Motes, Place, Poof, Pop, Rays, Recap, Shimmer, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Bowl, Bubbles, Clock, Court, Cube, Cup, DeckChair, Digi, DigiBody, Drink, Duck, Flash, Gates, Gavel, Grapes, GRIP, Hand, ICE, INKH, Iris, Kid, KS, KX, LampLights, Lens, LIMP, MUM, NAVY, OPEN, Paint, Paper, Pencil, Plate, POINT, Reading, Say, Shades, Specs, SPLAY, Splash, Steam, SWEAR, TANG, Thermo, THUMB, WalkBoy, at, blend, hop, lin, popIn, poses, type Feel} from './cast';

type T = {t: number};
/** strong letters with a white edge: they read on any bright picture */
const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = (p) => <Pop {...p} c={p.c || TANG} edge="#ffffff" />;
const GREEN = '#0f9f6e';

/* the bedroom: where the boy stands, and where mother has to stand for her palm to land on his forehead */
const BOY = {x: 1010, y: 1004, gh: 780};
const MX = BOY.x - 236;
const Bedroom: React.FC<{t: number; v: any; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="bedroom" v={v} d={1}>
      {/* sunlight that moves a little on the wall and the floor */}
      <g style={{mixBlendMode: 'screen'}}>
        {[0, 1, 2].map((i) => (
          <polygon key={i} points={`${330 + i * 50},${60 + i * 40} ${370 + i * 50},${60 + i * 40} ${1180 + i * 170 + sn(t, 6, i * 0.3) * 40},1080 ${920 + i * 170 + sn(t, 6, i * 0.3) * 40},1080`} fill="#fff1b8" opacity={0.13 + 0.05 * sn(t, 3.3, i * 0.4)} />
        ))}
      </g>
      {children}
    </Place>
    <Motes t={t} n={26} c="#ffffff" o={0.7} r={3.4} />
  </g>
);

/* 0  Monday morning ... But what if that hand is lying? */
const S0: React.FC<T> = ({t}) => {
  const touch = wd(0, 'on'),
    fever = wd(0, 'fever'),
    no = wd(0, 'No') - 0.1,
    slam = wd(0, 'school') + 0.04,
    back1 = wd(0, 'But') - 0.06,
    lens = wd(0, 'that') - 0.25,
    lie = wd(0, 'lying');
  const v = knock(
    fly(t, [[0, 1010, 400, 1.55], [1.5, 930, 520, 1.06], [touch, 930, 500, 1.12], [fever - 0.4, 960, 430, 1.42], [no, 975, 420, 1.5], [back1, 950, 470, 1.2], [lens + 0.2, 1000, 440, 1.3], [lie, 1000, 400, 1.42], [LE(0) + 0.8, 1000, 400, 1.46]]),
    t, touch, 7);
  const dream = t < back1 ? pr(t, no - 0.02, no + 0.3, ei) : 0,
    mx = mix(-420, MX, pr(t, 1.0, touch - 0.05, eo)),
    dv = knock(fly(t, [[no, 960, 560, 1.18], [slam, 960, 540, 1.04], [back1, 960, 540, 1.12]]), t, slam, 22),
    j = Math.abs(Math.sin(((t - slam) / 0.5) * Math.PI)) * 120;
  const s = popIn(t, lens, 0.4),
    guilty = t > lie + 0.12;
  return (
    <g>
      <Paint />
      <Bedroom t={t} v={v}>
        {t > fever && t < back1 && <Rays x={1010} y={330} c="#ffe48a" o={0.55 * pr(t, fever, fever + 0.3)} a={t * 14} n={12} r={1300} />}
        <Kid t={t} {...BOY} a={t > touch && t < touch + 0.4 ? Math.sin((t - touch) * 16) * 1.6 : sn(t, 2.6) * 0.6} mood={t < 1.4 ? 'calm' : t < touch ? 'shock' : t < fever ? 'worry' : t > lie ? 'shock' : 'happy2'} lx={t < touch + 0.2 && t > 1 ? -0.9 : t > lens ? -0.2 : t > fever ? sn(t, 1.2) : -0.3} ly={t > touch && t < fever ? -0.7 : t > lens ? -0.6 : 0} shut={t < 0.7 ? 1 - t / 0.7 : 0} />
        <Kid t={t} id="motherfeel" x={mx} y={1004 - Math.abs(sn(t, 0.7)) * 10 * (t < touch ? 1 : 0)} gh={BOY.gh * MUM} mood={t < fever ? 'worry' : t < back1 ? 'sour' : 'worry'} lx={0.85} ly={0.1} a={t < touch ? 1.5 : 0} />
        {t > touch && t < touch + 0.7 && <Sparks t={t * 2} n={6} x={920} y={230} w={170} h={120} c="#ffb347" r={22} />}
        {t > lens && (
          <Lens id="l0" x={mix(1900, 1000, pr(t, lens, lens + 0.45, eo))} y={mix(1000, 330, pr(t, lens, lens + 0.45, eo))} r={238} s={Math.max(0.3, s)} a={42 + sn(t, 2.3) * 3}>
            <Place id="bedroom" v={{cx: 960, cy: 540, z: 1.02}} d={1} op={0.55} />
            <g transform="translate(-960 -540)">
              <Place id="bedroom" v={{cx: 960, cy: 540, z: 1.02}} d={1} />
              <rect x={600} y={200} width={720} height={700} fill="#fff4dc" opacity=".45" />
            </g>
            <Hand t={t} who="mum" x={0} y={236} s={1.16} legs={0.4} shadow={false} pose={poses(t, [[lens, OPEN], [lie - 0.1, SPLAY]])} f={guilty ? 'shock' : 'sly'} lx={guilty ? 0 : t < lens + 0.75 ? 0 : sn(t, 0.9) > 0 ? 1 : -1} a={guilty ? Math.sin(t * 30) * 2 : 0} />
            {guilty && [-1, 1].map((d) => <path key={d} transform={`translate(${d * 104} ${-60 + ((t * 170 + d * 40) % 150)}) scale(1.3)`} d="M0 -13C5 -4 8 0 8 5A8 8 0 0 1 -8 5C-8 0 -5 -4 0 -13Z" fill="#7fd4ff" stroke="#2b86b5" strokeWidth={2.4} />)}
          </Lens>
        )}
      </Bedroom>
      <Big t={t} a={fever} b={no + 0.1} x={1010} y={920} s={170} r={-3}>
        FEVER!
      </Big>
      {dream > 0 && (
        <Iris id="i0" x={960} y={420} p={dream} c="#ffffff">
          <Place id="school" v={dv} d={1}>
            <Gates p={pr(t, slam - 0.22, slam, ei)} t={t} />
            <Poof t={t} a={slam} x={960} y={1010} r={190} c="#ffffff" n={13} />
            <ellipse cx={960} cy={1010} rx={150 - j * 0.4} ry={14} fill="#20304a" opacity=".2" />
            <Kid t={t} id="jump" x={960} y={1010 - 30 - j} gh={690} mood="laugh" a={sn(t, 1) * 5} />
          </Place>
          <Confetti t={t} a={slam} x={420} y={760} n={44} v={1700} />
          <Confetti t={t} a={slam} x={1500} y={760} n={44} v={1700} />
          <Big t={t} a={slam - 0.1} x={960} y={150} s={150}>
            NO SCHOOL!
          </Big>
        </Iris>
      )}
      <Flash t={t} a={back1} />
    </g>
  );
};

/* 1  Hands are very bad witnesses, and you can catch one. Take three bowls of water ... */
const S1: React.FC<T> = ({t}) => {
  const wit = wd(1, 'witnesses'),
    catchIt = wd(1, 'catch'),
    k = wd(1, 'Take') - 0.12,
    three = wd(1, 'three'),
    warm = wd(1, 'warm'),
    ice = wd(1, 'ice'),
    midd = wd(1, 'middle'),
    tap = wd(1, 'tap');
  const v = fly(t, [[L(1) - 0.4, 420, 660, 1.55], [wd(1, 'bad') - 0.2, 400, 680, 1.6], [wit + 0.1, 960, 560, 1.06], [catchIt - 0.3, 960, 560, 1.08], [catchIt + 0.4, 520, 640, 1.4], [k, 500, 640, 1.45]]),
    kv = fly(t, [[k, 1120, 720, 1.5], [three + 0.5, 1090, 640, 1.2], [warm - 0.3, 940, 760, 1.45], [ice - 0.35, 960, 760, 1.45], [ice + 0.3, 1300, 760, 1.45], [midd - 0.35, 1290, 760, 1.42], [midd + 0.2, 1150, 720, 1.4], [LE(1) + 0.7, 1130, 700, 1.24]]);
  const up = (a: number) => mix(1330, 978, popIn(t, a, 0.45)),
    caught = t > catchIt + 0.05,
    slide = (i: number) => mix(-1500, 0, pr(t, three - 0.1 + i * 0.13, three + 0.5 + i * 0.13, back)),
    pour = cl((t - midd) / 1.1),
    look = t < warm - 0.2 ? 0 : t < ice - 0.2 ? -0.9 : t < midd ? 0.9 : 0;
  // the hose stretches out of the kitchen tap, and shrinks back into it
  const hs = pr(t, midd - 0.45, midd - 0.02, back) * (1 - pr(t, midd + 1.15, midd + 1.5, ei)),
    hose = `translate(1348 790) scale(${Math.max(0.01, hs)}) translate(-1348 -790)`,
    boy = <Kid t={t} id="puzzled" x={KX} y={mix(1900, 1384, pr(t, k + 0.1, k + 0.55, back))} gh={960} mood={t > midd ? 'happy2' : t > ice && t < ice + 0.9 ? 'shock' : 'calm'} lx={look} ly={0.8} a={sn(t, 2.4) * 1.2} />;
  return (
    <g>
      <Paint />
      {t < k + 0.35 && (
        <g>
          <Court
            t={t}
            v={v}
            lx={t < wit ? -0.9 : sn(t, 1.4) * 1.4}
            left={<Hand t={t} who="warm" x={246 + (caught ? Math.sin(t * 40) * 3 : 0)} y={up(L(1) - 0.3) + (caught ? 34 : 0)} s={1.3} squash={caught ? 0.06 : hop(t, wd(1, 'Hands') + 0.2, wd(1, 'Hands') + 0.5) * -0.05} pose={poses(t, [[0, SWEAR], [wd(1, 'bad'), POINT], [catchIt, SPLAY]])} f={caught ? 'shock' : t > wd(1, 'bad') ? 'shout' : 'proud'} lx={t > wd(1, 'bad') && !caught ? 1 : 0} />}
            right={<Hand t={t} who="cold" x={1674} y={up(L(1) - 0.05)} s={1.3} pose={poses(t, [[0, SWEAR], [wd(1, 'bad') + 0.15, POINT], [catchIt, THUMB]])} f={caught ? 'laugh' : t > wd(1, 'bad') ? 'shout' : 'proud'} lx={t > wd(1, 'bad') ? -1 : 0} />}
          >
            <Plate t={t} a={wit - 0.25} b={catchIt - 0.1} x={246} y={1040} s={38} c="#ffb067">
              witness 1
            </Plate>
            <Plate t={t} a={wit - 0.1} b={catchIt - 0.1} x={1674} y={1040} s={38} c="#a5e2ff">
              witness 2
            </Plate>
            {t > catchIt - 0.3 && (
              <Lens id="l1" x={mix(1500, 262, pr(t, catchIt - 0.3, catchIt + 0.15, back))} y={mix(-300, 742, pr(t, catchIt - 0.3, catchIt + 0.15, back))} r={210} a={-38 + sn(t, 1.7) * 3}>
                <Place id="court" v={{cx: 960, cy: 540, z: 1.02}} d={1} op={0} />
                <rect x={-300} y={-300} width={600} height={600} fill="#ffe9cf" />
                <Hand t={t} who="warm" x={4} y={300} s={1.7} legs={0} pose={SPLAY} f="shock" shadow={false} lx={sn(t, 0.7)} />
              </Lens>
            )}
          </Court>
          <Motes t={t} n={24} c="#ffffff" o={0.7} />
        </g>
      )}
      {t > k && (
        <Iris id="i1" x={300} y={700} p={pr(t, k, k + 0.4, ei)}>
          <Place id="kitchen" v={kv} d={1}>
            <clipPath id="behindTop">
              <rect x={-200} y={-200} width={2400} height={1112} />
            </clipPath>
            {t > midd - 0.45 && <path d="M1348 800Q1366 700 1345 640" transform={hose} opacity={hs > 0.05 ? 1 : 0} fill="none" stroke={INKH} strokeWidth={26} strokeLinecap="round" />}
            {t > midd - 0.45 && <path d="M1348 800Q1366 700 1345 640" transform={hose} opacity={hs > 0.05 ? 1 : 0} fill="none" stroke="#dbe5ea" strokeWidth={15} strokeLinecap="round" />}
            <g clipPath="url(#behindTop)">{boy}</g>
            {/* the pull-out tap */}
            <Bowl t={t} kind="warm" dx={slide(0)} fill={0.9} steam={pr(t, warm - 0.1, warm + 0.4)} />
            <Bowl t={t} kind="cold" dx={slide(2)} fill={0.9} cubes={cl((t - ice + 0.15) / 0.75)} />
            {[0, 0.25, 0.5].map((q, i) => (
              <Splash key={i} t={t} a={ice + 0.1 + q} x={KX + KS + (i - 1) * 64} y={896} r={90} n={9} c="#d9f5ff" seed={i} />
            ))}
            <Bowl t={t} kind="mid" dx={slide(1)} fill={pour} glass>
              <g transform={`translate(${mix(0, 46, pour)} 0)`}>{pour > 0.3 && <Duck t={t} x={KX - 14} y={mix(940, 908, pour) + sn(t, 1.4) * 3} s={0.4 * popIn(t, midd + 0.35)} a={sn(t, 1.7) * 6} wig />}</g>
            </Bowl>
            {t > midd - 0.45 && (
              <g transform={hose} opacity={hs > 0.05 ? 1 : 0} strokeLinecap="round" strokeLinejoin="round">
                {t > midd && t < midd + 1.15 && (
                  <g>
                    <path d={`M${KX} 742V${mix(990, 905, pour)}`} stroke="#4aa9c9" strokeWidth={30} />
                    <path d={`M${KX} 742V${mix(990, 905, pour)}`} stroke="#c9f3fb" strokeWidth={22} />
                    <path d={`M${KX - 4} 742V${mix(985, 900, pour)}`} stroke="#fff" strokeWidth={6} strokeDasharray="30 22" strokeDashoffset={-t * 700} />
                  </g>
                )}
                <path d={`M1345 640Q1300 560 1200 600T${KX} 690`} fill="none" stroke={INKH} strokeWidth={26} />
                <path d={`M1345 640Q1300 560 1200 600T${KX} 690`} fill="none" stroke="#b9c8d2" strokeWidth={15} />
                <path d={`M1345 640Q1300 560 1200 600T${KX} 690`} fill="none" stroke="#fff" strokeWidth={15} strokeDasharray="4 12" opacity=".7" />
                <path d={`M${KX - 20} 676H${KX + 20}L${KX + 28} 736Q${KX} 748 ${KX - 28} 736Z`} fill="url(#hSteel)" stroke={INKH} strokeWidth={5.5} />
              </g>
            )}
            {/* his hand stays in front of the hose */}
            <clipPath id="palm1">
              <rect x={1270} y={560} width={260} height={230} />
            </clipPath>
            <g clipPath="url(#palm1)">{boy}</g>
            <Plate t={t} a={warm} x={KX - KS} y={1062} s={34} c="#ffc48a">
              warm
            </Plate>
            <Plate t={t} a={ice} x={KX + KS} y={1062} s={34} c="#bfeaff">
              ice cold
            </Plate>
            <Plate t={t} a={tap} x={KX} y={1080} s={34}>
              tap water
            </Plate>
          </Place>
          <Motes t={t} n={22} c="#ffffff" o={0.7} />
        </Iris>
      )}
    </g>
  );
};

/* the boy with a hand in each outer bowl. dy lifts him off the water */
const FEET = 1334;
const Dip: React.FC<{t: number; dy: number; mood: any; lx?: number; ly?: number; specs?: number; glint?: number; steam?: number; duckSpecs?: number}> = ({t, dy, mood, lx = 0, ly = 0, specs = 0, glint = 0, duckSpecs = 0}) => {
  const boy = <Kid t={t} id="bowls" x={KX} y={FEET + dy} gh={960} mood={mood} lx={lx} ly={ly} />,
    [fx, fy] = at('bowls', KX, FEET + dy, 960, 445, 192);
  return (
    <g>
      <clipPath id="dipBody">
        <rect x={-200} y={-300} width={2400} height={1212} />
      </clipPath>
      {[-1, 1].map((d) => (
        <clipPath key={d} id={'dipHand' + d}>
          <rect x={KX + d * KS - (d < 0 ? 122 : 90)} y={700} width={212} height={262} />
        </clipPath>
      ))}
      <g clipPath="url(#dipBody)">{boy}</g>
      {specs > 0 && (
        <g transform={`translate(${fx} ${mix(fy - 420, fy + 2, specs)}) rotate(${(1 - specs) * 30})`}>
          <Specs w={150} glint={glint} />
        </g>
      )}
      <Bowl t={t} kind="warm" steam={0.8} veil={dy > -20}>
        <g clipPath="url(#dipHand-1)">{boy}</g>
      </Bowl>
      <Bowl t={t} kind="cold" cubes={1} veil={dy > -20}>
        <g clipPath="url(#dipHand1)">{boy}</g>
      </Bowl>
      <Bowl t={t} kind="mid" glass>
        <Duck t={t} x={KX + 32} y={908 + sn(t, 1.4) * 3} s={0.4} a={sn(t, 1.7) * 6} wig lx={sn(t, 2.2)} />
        {duckSpecs > 0 && (
          <g transform={`translate(${KX + 70} ${mix(620, 849 + sn(t, 1.4) * 3, duckSpecs)})`}>
            <Specs w={40} />
          </g>
        )}
      </Bowl>
    </g>
  );
};
/* 2  Put one hand in the warm bowl and one in the cold. Wait a minute, and try to look clever. */
const S2: React.FC<T> = ({t}) => {
  const plunge = wd(2, 'warm') - 0.25,
    a = wd(2, 'bowl') - 0.1,
    b = wd(2, 'one', 2) + 0.05,
    c = wd(2, 'Wait') - 0.12,
    clever = wd(2, 'clever');
  const dy = kf(t, [[L(2) - 0.4, -150], [plunge - 0.35, -165], [plunge, 0], [99, 0]], (x) => x * x);
  const v = knock(t < c
      ? fly(t, [[L(2) - 0.4, 1120, 660, 1.2], [plunge - 0.2, 1120, 690, 1.26], [a, 840, 850, 1.75]])
      : fly(t, [[c, 1120, 700, 1.5], [c + 0.5, 1030, 600, 1.16], [clever - 0.4, 1070, 600, 1.2], [clever + 0.25, 1120, 590, 1.62], [LE(2) + 0.7, 1120, 590, 1.7]]),
    t, plunge, 12);
  const wv = fly(t, [[a, 960, 600, 1.5], [a + 0.7, 960, 560, 1.12], [b + 0.4, 960, 560, 1.2]]),
    iv = fly(t, [[b, 960, 600, 1.5], [b + 0.7, 960, 560, 1.12], [c + 0.4, 960, 560, 1.2]]);
  const turn = cl((t - c - 0.15) / 1.35);
  return (
    <g>
      <Paint />
      {(t < a + 0.4 || t > c) && (
        <g>
          <Place id="kitchen" v={v} d={1}>
            {t > c && (
              <g>
                <Clock t={t} x={650} y={300} r={Math.max(1, 118 * (1 - pr(t, clever - 0.4, clever - 0.1, ei)))} turn={turn} ring={turn >= 1 && t < c + 2.1 ? 1 : 0} />
                <Plate t={t} a={wd(2, 'minute')} b={clever - 0.2} x={650} y={480} s={40}>
                  1 minute
                </Plate>
              </g>
            )}
            <Dip t={t} dy={t < c ? dy : 0} mood={t < plunge ? 'calm' : t < c ? 'shock' : t > clever ? 'sly' : 'calm'} lx={t > clever ? 0.2 : t > c ? kf(t, [[c, 0], [c + 0.5, -1], [c + 1.1, 1], [clever, 0]]) : -0.6} ly={t > c ? -0.2 : 0.7} specs={t > c ? pr(t, clever - 0.25, clever + 0.12, back) : 0} glint={t > clever + 0.3 ? Math.sin(cl((t - clever - 0.3) / 0.6) * Math.PI) : 0} duckSpecs={t > c ? pr(t, clever + 0.15, clever + 0.5, back) : 0} />
            <Splash t={t} a={plunge} x={KX - KS} y={898} r={130} n={16} c="#ffe2bd" />
            <Splash t={t} a={plunge + 0.05} x={KX + KS} y={898} r={130} n={16} c="#d9f5ff" seed={9} />
          </Place>
          <Big t={t} a={clever} x={1560} y={250} s={104} r={5} c="#2f7fd6">
            clever!
          </Big>
        </g>
      )}
      {t > a && t < b + 0.45 && (
        <Iris id="i2" x={960} y={540} p={pr(t, a, a + 0.38, ei)} c="#ffb867">
          <Place id="warmsea" v={wv} d={1}>
            <Bubbles t={t} x={260} y={960} w={1400} h={820} n={26} r={15} c="#fff3d8" />
            <ellipse cx={960} cy={962} rx={250} ry={20} fill="#b85a1a" opacity=".22" />
            <g transform="rotate(-9 960 962)">
              <DeckChair x={960} y={962} s={1.9} />
            </g>
            <Hand t={t} who="warm" x={952} y={930 + sn(t, 1.6) * 5} s={1.5} a={-9} legs={0} pose={blend(OPEN, SPLAY, 0.5 + 0.5 * sn(t, 1.9))} f="bliss" shades={1} rosy={1} shadow={false} />
            <Drink t={t} x={1300} y={968} s={1.3} level={cl(1 - (t - a) * 0.5, 0.15)} />
          </Place>
          <Shimmer t={t} y0={40} y1={260} n={30} c="#fff6d8" o={0.6} />
          <Plate t={t} a={a + 0.15} x={960} y={130} s={62} c="#ffc48a">
            warm water
          </Plate>
        </Iris>
      )}
      {t > b && t < c + 0.45 && (
        <Iris id="i3" x={960} y={540} p={pr(t, b, b + 0.38, ei)} c="#bfeaff">
          <Place id="icesea" v={iv} d={1}>
            {[0, 1, 2, 3].map((i) => (
              <Cube key={i} x={300 + i * 430 + sn(t, 3, i * 0.3) * 30} y={i % 2 ? 560 : 700 + sn(t, 2.2, i * 0.4) * 16} r={46 + i * 5} a={sn(t, 4, i * 0.2) * 24} />
            ))}
            <Bubbles t={t} x={260} y={960} w={1400} h={700} n={18} r={10} />
            <Hand t={t} who="cold" x={960 + sn(t, 0.55) * 26} y={962 - Math.abs(sn(t, 0.5)) * 16} s={1.6} pose={SWEAR} f="brr" frost={1} scarf go={0.5} lx={sn(t, 0.8)} />
          </Place>
          <Plate t={t} a={b + 0.15} x={960} y={130} s={62} c="#bfeaff">
            ice-cold water
          </Plate>
        </Iris>
      )}
      {t > c && <Flash t={t} a={c} d={0.3} />}
    </g>
  );
};

/* both hands in the one middle bowl. x offsets keep them back to back */
const TubY = 962;
/* 3  Now put both hands in the middle bowl ... one says cold, the other says warm. */
const S3: React.FC<T> = ({t}) => {
  const go = wd(3, 'both') + 0.12,
    land = wd(3, 'middle') + 0.02,
    same = wd(3, 'Same') - 0.18,
    but = wd(3, 'But') - 0.05,
    cold = wd(3, 'cold'),
    warm = wd(3, 'warm');
  const v = knock(
    t < same
      ? fly(t, [[L(3) - 0.4, 1120, 860, 1.75], [go, 1120, 800, 1.5], [go + 0.4, 1120, 640, 1.2], [land, 1120, 790, 1.45], [same, 1120, 800, 1.5]])
      : t < but
        ? fly(t, [[same, 1100, 690, 1.26], [but, 1080, 660, 1.36]])
        : fly(t, [[but, 1120, 830, 2.1], [cold - 0.3, 1060, 840, 2.35], [cold + 0.5, 1060, 840, 2.3], [warm - 0.4, 1130, 835, 2.2], [LE(3) + 0.7, 1130, 830, 2.05]]),
    t, land, 20);
  const p = cl((t - go) / (land - go)),
    inIt = t >= land,
    crouch = pr(t, go - 0.35, go - 0.05) * (1 - pr(t, go - 0.05, go + 0.08)),
    fl = (d: number): [number, number] => [mix(KX + d * KS, KX + d * 66, p), mix(966, TubY, p) - 4 * 520 * p * (1 - p)];
  const feelW: Feel = !inIt ? (t > go ? 'laugh' : 'bliss') : t > cold - 0.55 ? 'brr' : t > but ? 'flat' : t < land + 0.5 ? 'shock' : 'calm',
    feelC: Feel = !inIt ? (t > go ? 'laugh' : 'brr') : t > warm - 0.35 ? 'bliss' : t > but ? 'flat' : t < land + 0.5 ? 'shock' : 'calm';
  const hand = (who: 'warm' | 'cold') => {
    const d = who === 'warm' ? -1 : 1,
      [x, y] = fl(d),
      f = who === 'warm' ? feelW : feelC;
    return (
      <Hand
        t={t}
        who={who}
        x={inIt ? KX + d * (66 + pr(t, but, but + 0.5) * 8) : x}
        y={inIt ? TubY + Math.abs(sn(t, 1.3, d * 0.2)) * 3 : y}
        s={0.86}
        legs={inIt || t < go ? 0 : 1}
        a={inIt ? d * (3 + pr(t, but, but + 0.5) * 5) : p * 360 * -d}
        squash={crouch * 0.22}
        pose={inIt ? (f === 'bliss' ? OPEN : SWEAR) : SPLAY}
        f={f}
        lx={t > but ? d * (f === 'brr' || f === 'bliss' ? 0.1 : -0.8) : 0}
        frost={0}
        rosy={who === 'warm' && !inIt ? 1 : 0}
        shadow={false}
      />
    );
  };
  const duckP = cl((t - land) / 1.0),
    pot = (
      <g>
        <Bowl t={t} kind="warm" steam={0.6}>
          {t < go && hand('warm')}
        </Bowl>
        <Bowl t={t} kind="cold" cubes={1}>
          {t < go && hand('cold')}
        </Bowl>
        <Bowl t={t} kind="mid" glass>
          {!inIt && <Duck t={t} x={KX - 14} y={908 + sn(t, 1.4) * 3} s={0.4} a={sn(t, 1.7) * 6} wig shock={t > go} ly={t > go ? -1 : 0} />}
          {inIt && hand('warm')}
          {inIt && hand('cold')}
        </Bowl>
        {!inIt && t >= go && hand('warm')}
        {!inIt && t >= go && hand('cold')}
        <Splash t={t} a={land} x={KX} y={890} r={270} n={44} />
        {inIt && <Duck t={t} x={mix(KX, KX + 520, duckP)} y={mix(900, 1056, duckP) - 4 * 380 * duckP * (1 - duckP)} s={0.4} a={duckP * 720} wig shock={duckP < 1} />}
      </g>
    );
  return (
    <g>
      <Paint />
      {t < same || t > but ? (
        <Place id="kitchen_blur" v={v} d={1}>
          {pot}
          {t > but && (
            <g>
              <Say t={t} a={cold - 0.06} x={KX - 108} y={868} dx={-118} dy={-184} s={50} c="#ffffff" edge="#1b86c4" shake={2}>
                COLD!
              </Say>
              <Say t={t} a={warm - 0.06} x={KX + 108} y={868} dx={118} dy={-184} s={50} edge="#dd5406">
                WARM!
              </Say>
            </g>
          )}
        </Place>
      ) : (
        <Place id="kitchen" v={v} d={1}>
          <clipPath id="behindTop3">
            <rect x={-200} y={-200} width={2400} height={1112} />
          </clipPath>
          <g clipPath="url(#behindTop3)">
            <Kid t={t} id="puzzled" x={KX} y={1384} gh={960} mood="worry" lx={sn(t, 1.3) > 0 ? 1 : -1} ly={0.8} a={sn(t, 1.3) * 2.4} />
          </g>
          {pot}
          <Clock t={t} x={690} y={460} r={mix(0.1, 96, popIn(t, wd(3, 'same', 2)))} turn={0.08} ring={t < wd(3, 'moment') + 0.4 ? 1 : 0} />
        </Place>
      )}
      <Big t={t} a={same + 0.16} b={but} x={1490} y={170} s={96} c="#0f86b8">
        same water
      </Big>
      <Big t={t} a={wd(3, 'same', 2)} b={but} x={1490} y={310} s={96}>
        same moment
      </Big>
      {t > but && (
        <g>
          <Plate t={t} a={wd(3, 'one')} x={470} y={960} s={46} c="#ffb067">
            was in the warm bowl
          </Plate>
          <Plate t={t} a={wd(3, 'other')} x={1450} y={960} s={46} c="#a5e2ff">
            was in the cold bowl
          </Plate>
        </g>
      )}
      <Flash t={t} a={same} d={0.25} />
      <Motes t={t} n={20} c="#ffffff" o={0.6} />
    </g>
  );
};

/* a step for a temperature: a white porcelain block with its name on it */
const Block: React.FC<{x: number; y: number; w: number; c: string}> = ({x, y, w, c}) => (
  <g>
    <rect x={x} y={y} width={w} height={1200 - y} fill="url(#hWhite)" stroke={NAVY} strokeWidth={7} />
    <rect x={x} y={y} width={w} height={34} fill={c} stroke={NAVY} strokeWidth={7} />
    <path d={`M${x + 24} ${y + 17}H${x + w - 24}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity=".8" />
  </g>
);
/* 4  Which hand is right? Neither. A hand mostly notices change ... step down ... step up. */
const S4: React.FC<T> = ({t}) => {
  const nei = wd(4, 'Neither'),
    dive = wd(4, 'mostly') - 0.35,
    ch = wd(4, 'change'),
    st = wd(4, 'After') - 0.12,
    down = wd(4, 'step') + 0.02,
    pan = wd(4, 'After', 2) - 0.15,
    up = wd(4, 'step', 2) + 0.02,
    meet = up + 0.55;
  const v = knock(fly(t, [[L(4) - 0.4, 960, 560, 1.12], [nei - 0.3, 960, 600, 1.03], [nei, 960, 560, 1.12], [nei + 0.35, 960, 560, 1.12], [dive + 0.45, 243, 486, 5]]), t, nei, 26),
    kv = fly(t, [[dive, 960, 600, 1.6], [dive + 0.8, 960, 560, 1.08], [st + 0.4, 960, 560, 1.16]]),
    sv = knock(fly(t, [[st, 420, 420, 1.45], [down - 0.5, 480, 440, 1.42], [down + 0.35, 760, 530, 1.4], [pan, 780, 530, 1.42], [pan + 0.7, 1500, 680, 1.42], [up - 0.4, 1440, 660, 1.42], [up + 0.4, 1090, 530, 1.4], [meet + 0.3, 960, 560, 1.06], [LE(4) + 0.7, 960, 555, 1.03]]), t, meet, 12);
  const row = t < nei,
    neg = t > nei;
  // the edge of the new water, sweeping through the skin
  const front = mix(-200, 2200, pr(t, ch - 0.75, ch + 0.25, lin)),
    when = (x: number) => ch - 0.75 + ((x + 200) / 2400) * 1.0;
  const wx = kf(t, [[st, 90], [down - 0.25, 540], [down + 0.2, 810], [meet - 0.3, 860], [meet, 880]]),
    wy = t < down - 0.25 ? 500 : mix(500, 710, cl((t - down + 0.25) / 0.45)) - hop(t, down - 0.25, down + 0.2) * 90,
    cx = kf(t, [[pan, 1800], [up - 0.25, 1390], [up + 0.2, 1160], [meet, 1040]]),
    cy = t < up - 0.25 ? 915 : mix(915, 710, cl((t - up + 0.25) / 0.45)) - hop(t, up - 0.25, up + 0.2) * 130;
  const sFeel: Feel = t > meet ? 'shock' : t > down + 0.2 ? 'brr' : 'bliss',
    cFeel: Feel = t > meet ? 'shock' : t > up + 0.2 ? 'bliss' : 'brr';
  const wave = (x: number, k: number) => `M${x} -80Q${x + 26 + sn(t, 2.4, k) * 14} 160 ${x} 340T${x} 760T${x} 1200`;
  return (
    <g>
      <Paint />
      {t < dive + 0.75 && (
        <g>
          <Court
            t={t}
            v={v}
            duck={neg && t < nei + 0.8 ? 'shock' : 'calm'}
            nod={hop(t, nei - 0.2, nei + 0.25) * -1.4}
            lx={sn(t, 0.8) * 1.4}
            left={<Hand t={t} who="warm" x={246} y={978 - (row ? Math.abs(sn(t, 0.52)) * 22 : 0)} s={1.3} pose={poses(t, [[0, POINT], [nei, LIMP], [nei + 0.65, OPEN]])} f={row ? 'shout' : t < nei + 0.65 ? 'sad' : 'calm'} lx={row ? 1 : 0} a={row ? 5 : 0} />}
            right={<Hand t={t} who="cold" x={1674} y={978 - (row ? Math.abs(sn(t, 0.46)) * 22 : 0)} s={1.3} pose={poses(t, [[0, POINT], [nei, LIMP]])} f={row ? 'shout' : 'sad'} lx={row ? -1 : 0} a={row ? -5 : 0} />}
          >
            {[...Array(11)].map((_, i) => {
              const q = t - (L(4) - 0.3 + rnd(i) * 1.5),
                d = i % 2 ? -1 : 1;
              if (q < 0) return null;
              const X = (d > 0 ? 300 : 1620) + d * q * (260 + 330 * rnd(i * 3)),
                Y = Math.min(1040 - rnd(i * 5) * 90, 760 - q * (700 + 300 * rnd(i * 7)) + 620 * q * q);
              return <Paper key={i} x={X} y={Y} a={q * 160 * (rnd(i * 9) - 0.5) + i * 40} f={Y > 940 ? 0.5 : 0.35 + 0.65 * Math.abs(Math.cos(q * 5 + i))} />;
            })}
            <Gavel x={690} y={614} s={0.72} a={t < nei - 0.35 ? 34 + sn(t, 0.9) * 6 : t < nei ? mix(34, 58, pr(t, nei - 0.35, nei - 0.1)) * (1 - pr(t, nei - 0.09, nei, lin)) : Math.abs(Math.sin((t - nei) * 14)) * 10 * cl(1 - (t - nei) * 3)} />
            <Poof t={t} a={nei} x={690} y={590} r={120} n={10} c="#fff6e6" />
            <Say t={t} a={L(4) + 0.02} b={nei - 0.05} x={330} y={720} dx={210} dy={-230} s={58} edge="#1b86c4" shake={3}>
              COLD!
            </Say>
            <Say t={t} a={L(4) + 0.35} b={nei - 0.05} x={1590} y={720} dx={-210} dy={-230} s={58} edge="#dd5406" shake={3}>
              WARM!
            </Say>
            <Cross t={t} a={nei + 0.06} b={dive} x={420} y={600} s={64} />
            <Cross t={t} a={nei + 0.16} b={dive} x={1500} y={600} s={64} />
          </Court>
        </g>
      )}
      {t > dive && t < st + 0.5 && (
        <Iris id="i4" x={960} y={540} p={pr(t, dive + 0.2, dive + 0.7, ei)} c="#ffd9b0">
          <Place id="skin" v={kv} d={1}>
            <path d={`M-300 -200H${front}Q${front + 60 + sn(t, 0.7) * 20} 100 ${front} 300T${front} 700T${front} 1300H-300Z`} fill="#58dcff" opacity=".05" />
            <path d={`M${front} -200Q${front + 60 + sn(t, 0.7) * 20} 100 ${front} 300T${front} 700T${front} 1300`} stroke="#fff" strokeWidth={16} fill="none" opacity=".9" />
            <LampLights t={t} on={(_, x) => {
              const q = t - when(x);
              return q < 0 ? 0 : 1 - pr(q, 0.55, 0.95);
            }} />
          </Place>
          <Bubbles t={t} x={0} y={1080} w={Math.max(20, front)} h={900} n={16} r={12} v={0.5} />
          <Plate t={t} a={dive + 0.55} b={ch - 0.1} x={960} y={150} s={54}>
            inside your skin
          </Plate>
          <Big t={t} a={ch - 0.02} x={960} y={170} s={150}>
            CHANGE!
          </Big>
        </Iris>
      )}
      {t > st && (
        <Iris id="i5" x={500} y={400} p={pr(t, st, st + 0.4, ei)}>
          <Place id="kitchen_blur" v={sv} d={1}>
            <rect x={-200} y={-200} width={2400} height={1500} fill="#a9ecf0" opacity=".62" />
            <Bubbles t={t} x={660} y={800} w={600} h={760} n={14} r={12} />
            <clipPath id="cw">
              <path d={wave(640, 0.1) + 'H-300V-80Z'} />
            </clipPath>
            <clipPath id="ci">
              <path d={wave(1280, 0.6) + 'H2300V-80Z'} />
            </clipPath>
            <g clipPath="url(#cw)">
              <Place id="warmsea" v={{cx: 960, cy: 540, z: 1.02}} d={1} />
              <Bubbles t={t} x={0} y={600} w={620} h={560} n={12} r={15} c="#fff3d8" />
            </g>
            <g clipPath="url(#ci)">
              <Place id="icesea" v={{cx: 960, cy: 540, z: 1.02}} d={1} />
              <Bubbles t={t} x={1300} y={960} w={600} h={600} n={12} r={9} />
              {[0, 1, 2].map((i) => (
                <Cube key={i} x={1400 + i * 190} y={470 + (i % 2) * 90 + sn(t, 2.6, i * 0.3) * 16} r={42} a={sn(t, 4, i * 0.3) * 20} />
              ))}
            </g>
            <path d={wave(640, 0.1)} stroke="#fff" strokeWidth={14} fill="none" opacity=".9" />
            <path d={wave(1280, 0.6)} stroke="#fff" strokeWidth={14} fill="none" opacity=".9" />
            <Block x={-300} y={500} w={940} c="#ff9a4a" />
            <Block x={640} y={710} w={640} c="#5fcfd6" />
            <Block x={1280} y={915} w={940} c="#35b4ee" />
            <Plate t={t} a={0} x={330} y={640} s={46} c="#ffc48a">
              warm bowl
            </Plate>
            <Plate t={t} a={0} x={960} y={850} s={46}>
              middle bowl
            </Plate>
            <Plate t={t} a={0} x={1600} y={1000} s={42} c="#bfeaff">
              ice-cold bowl
            </Plate>
            {/* the two steps */}
            <g strokeLinecap="round" strokeLinejoin="round" fill="none">
              {t > down && <path d="M684 390V630M646 588L684 634L722 588" stroke="#fff" strokeWidth={36} strokeDasharray={600} strokeDashoffset={600 * (1 - pr(t, down, down + 0.35, eo))} />}
              {t > down && <path d="M684 390V630M646 588L684 634L722 588" stroke="#1b86c4" strokeWidth={20} strokeDasharray={600} strokeDashoffset={600 * (1 - pr(t, down, down + 0.35, eo))} />}
              {t > up && <path d="M1330 830V550M1292 594L1330 548L1368 594" stroke="#fff" strokeWidth={36} strokeDasharray={600} strokeDashoffset={600 * (1 - pr(t, up, up + 0.35, eo))} />}
              {t > up && <path d="M1330 830V550M1292 594L1330 548L1368 594" stroke="#ff6a1a" strokeWidth={20} strokeDasharray={600} strokeDashoffset={600 * (1 - pr(t, up, up + 0.35, eo))} />}
            </g>
            {t > meet && t < meet + 0.6 && [-3, -2, 2, 3].map((i) => <rect key={i} x={-9} y={-250 - 190 * pr(t, meet, meet + 0.5, eo)} width={18} height={90 * (1 - pr(t, meet, meet + 0.55))} rx={9} fill="#ffb52e" transform={`translate(960 520) rotate(${i * 30})`} />)}
            <Hand t={t} who="warm" x={wx} y={wy} s={0.95} go={t < down - 0.25 || (t > down + 0.3 && t < meet) ? 0.9 : 0} f={sFeel} rosy={t < down + 0.2 ? 1 : 0} shades={1 - pr(t, down, down + 0.3)} pose={sFeel === 'brr' ? SWEAR : OPEN} a={t > meet ? -9 * Math.exp(-(t - meet) * 2.5) : 0} lx={t > meet ? 1 : 0.6} squash={hop(t, down + 0.18, down + 0.42) * 0.14} />
            {t > pan - 0.1 && <Hand t={t} who="cold" x={cx} y={cy} s={0.95} go={t < up - 0.25 || (t > up + 0.3 && t < meet) ? 0.9 : 0} f={cFeel} frost={1 - pr(t, up, up + 0.4)} scarf={t < up + 0.1} pose={cFeel === 'brr' ? SWEAR : OPEN} a={t > meet ? 9 * Math.exp(-(t - meet) * 2.5) : 0} lx={t > meet ? -1 : -0.6} squash={hop(t, up + 0.18, up + 0.42) * 0.14} />}
            <Say t={t} a={down + 0.3} b={pan + 0.2} x={wx + 60} y={wy - 230} dx={230} dy={-70} s={50} edge="#1b86c4" shake={2}>
              Brrr!
            </Say>
            <Say t={t} a={up + 0.25} b={meet + 0.05} x={cx + 40} y={cy - 230} dx={210} dy={-70} s={50} edge="#dd5406">
              Ahhh!
            </Say>
          </Place>
          <Big t={t} a={down + 0.1} b={pan + 0.55} x={960} y={130} s={104} c="#1b86c4">
            a step down
          </Big>
          <Big t={t} a={up + 0.1} x={960} y={130} s={104} c="#f2620c">
            a step up
          </Big>
        </Iris>
      )}
    </g>
  );
};

/* the pool. everything stands in the painted water, cut off where the surface is */
const WL = 872; // the water line for things floating in front
const Ripple: React.FC<{t: number; x: number; y: number; w: number}> = ({t, x, y, w}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.5 + i / 3) % 1;
      return <ellipse key={i} cx={x} cy={y} rx={w * (0.5 + q * 0.6)} ry={w * (0.08 + q * 0.1)} fill="none" stroke="#fff" strokeWidth={6 * (1 - q) + 1} opacity={(1 - q) * 0.9} />;
    })}
  </g>
);
const InPool: React.FC<{id: string; x: number; y?: number; children: any}> = ({id, x, y = WL, children}) => (
  <g>
    <clipPath id={id}>
      <path d={`M${x - 700} -400H${x + 700}V${y}Q${x} ${y + 30} ${x - 700} ${y}Z`} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
/* the laboratory thermometer standing in the pool. Its red line never moves */
const PoolTherm: React.FC<{t: number; x: number; y: number; s: number; f?: any; lx?: number; arms?: any}> = ({t, x, y, s, f, lx, arms}) => (
  <g>
    <Thermo t={t} x={x} y={y} s={s} T={26} legs={0} f={f} lx={lx} arms={arms} a={sn(t, 2.8) * 1.2} />
    <clipPath id="ptw">
      <rect x={x - 200} y={y - 150 * s} width={400} height={400} />
    </clipPath>
    <g clipPath="url(#ptw)">
      <ellipse cx={x} cy={y - 60 * s} rx={110 * s} ry={110 * s} fill="#5cc4de" opacity=".6" />
    </g>
    <Ripple t={t} x={x} y={y - 140 * s} w={150 * s} />
  </g>
);
/* 5  That is why a swimming pool feels freezing ... The pool did not change. You did. */
const S5: React.FC<T> = ({t}) => {
  const leap = wd(5, 'swimming') + 0.05,
    hit = wd(5, 'feels') + 0.06,
    frz = wd(5, 'freezing'),
    sk = wd(5, 'jump') + 0.02,
    lov = wd(5, 'and') + 0.02,
    pool = wd(5, 'The') - 0.1,
    you = wd(5, 'You', 2) - 0.05;
  const p = cl((t - leap) / (hit - leap)),
    bx = mix(690, 1330, p),
    by = mix(985, 1130, p * p) - 4 * 190 * p * (1 - p);
  const v = knock(
    t < lov
      ? fly(t, [[L(5) - 0.4, 820, 640, 1.3], [leap, 860, 540, 1.1], [hit, 1200, 590, 1.16], [frz, 1320, 660, 1.5], [sk + 0.4, 1330, 660, 1.62]])
      : fly(t, [[lov, 1330, 690, 1.55], [lov + 0.7, 1390, 640, 1.2], [pool - 0.1, 1390, 640, 1.24], [pool + 0.5, 1040, 640, 1.4], [you - 0.3, 1040, 650, 1.46], [you + 0.25, 1400, 640, 1.6], [LE(5) + 0.7, 1400, 640, 1.66]]),
    t, hit, 20);
  const sv = fly(t, [[sk, 960, 560, 1.4], [lov + 0.3, 960, 560, 1.08]]),
    skin = t > sk && t < lov + 0.45,
    late = t > lov;
  const FX = 1330,
    fy = WL + 360 + sn(t, 1.7) * 8,
    hd = at('jump', FX, fy + 70, 700, 432, 108);
  return (
    <g>
      <Paint />
      <Place id="pool" v={v} d={1}>
        <Shimmer t={t} x0={1000} x1={1980} y0={750} y1={1070} n={50} c="#ffffff" o={0.75} />
        <Duck t={t} x={1720} y={WL - 6 + sn(t, 2.1) * 7 + (t > hit ? Math.sin((t - hit) * 7) * 26 * Math.exp(-(t - hit) * 1.4) : 0)} s={0.95} a={sn(t, 2.6) * 3 + (t > hit ? Math.sin((t - hit) * 6) * 14 * Math.exp(-(t - hit) * 1.3) : 0)} flip wig lx={0.5} />
        <Ripple t={t} x={1720} y={WL - 8} w={250} />
        {!late && t < hit && (
          <g>
            {t < leap && <ellipse cx={690} cy={990} rx={110} ry={12} fill="#20304a" opacity=".22" />}
            {t < leap ? (
              <Kid t={t} id="wait" x={690} y={990 - Math.abs(sn(t, 0.62)) * 26} gh={690} mood="happy2" lx={0.9} ly={0.2} />
            ) : (
              <Kid t={t} id="jump" x={bx} y={by} gh={690} mood="laugh" a={mix(-10, 22, p)} />
            )}
          </g>
        )}
        <PoolTherm t={t} x={1040} y={960} s={late ? 0.86 : 0.86} f={t > you ? 'side' : 'calm'} lx={0.6} arms={t > you ? [-88, -190, 150, -330] : undefined} />
        {!late && t > hit && (
          <g>
            <InPool id="ip1" x={FX}>
              <Kid t={t} id="jump" x={FX + (t > frz ? Math.sin(t * 60) * 4 : 0)} y={mix(fy + 700, fy + 70, popIn(t, hit + 0.12, 0.35))} gh={700} mood="shock" />
              {/* hair standing on end */}
              {t > hit + 0.3 && (
                <g transform={`translate(${hd[0] + Math.sin(t * 60) * 4} ${hd[1]}) rotate(-6)`}>
                  {[-3, -2, 2, 3].map((i) => (
                    <path key={i} d={`M${i * 19 - 15} 18L${i * 27 + Math.sin(t * 50 + i) * 4} ${-66 + Math.abs(i) * 9}L${i * 19 + 15} 18Z`} fill="#1f1c1f" stroke="#1f1c1f" strokeWidth={6} strokeLinejoin="round" />
                  ))}
                </g>
              )}
            </InPool>
            <Ripple t={t} x={FX} y={WL + 8} w={230} />
            {t > frz &&
              [0, 1, 2, 3, 4, 5].map((i) => <Spark key={i} x={FX + Math.cos(i * 1.05 + 0.3) * 270} y={600 + Math.sin(i * 1.05 + 0.3) * 190} r={(26 + 9 * sn(t, 0.6, i * 0.17)) * popIn(t, frz + i * 0.05)} c="#ffffff" />)}
          </g>
        )}
        <Splash t={t} a={hit} x={FX} y={WL + 10} r={330} n={60} />
        {late && (
          <g>
            <ellipse cx={1400} cy={WL + 10} rx={190} ry={46} fill="url(#hTang)" stroke={INKH} strokeWidth={6} />
            <ellipse cx={1400} cy={WL - 2} rx={118} ry={22} fill="#b84a08" />
            <InPool id="ip2" x={1400} y={WL - 4}>
              <Kid t={t} id="wait" x={1400} y={WL + 330 + sn(t, 2) * 5} gh={690} mood={t > you ? 'shock' : 'happy2'} a={sn(t, 3) * 2.4} lx={t > you ? -0.8 : 0} />
            </InPool>
            {(() => {
              const [sx, sy] = at('wait', 1400, WL + 330 + sn(t, 2) * 5, 690, 201, 190),
                q = pr(t, you, you + 0.25, back);
              return (
                <g transform={`rotate(${sn(t, 3) * 2.4} 1400 ${WL + 330 + sn(t, 2) * 5}) translate(${sx} ${sy - q * 62}) rotate(${-q * 8})`}>
                  <Shades w={98} />
                </g>
              );
            })()}
            <path d={`M1210 ${WL + 10}A190 46 0 0 0 1590 ${WL + 10}Q1590 ${WL + 66} 1400 ${WL + 68}Q1210 ${WL + 66} 1210 ${WL + 10}Z`} fill="url(#hTang)" stroke={INKH} strokeWidth={6} />
            {[-1, 0, 1].map((i) => (
              <path key={i} d={`M${1400 + i * 110 - 22} ${WL + 62 - Math.abs(i) * 14}l4 -26h36l4 26Z`} fill="#fff" opacity=".9" />
            ))}
            <Drink t={t} x={1545} y={WL + 14} s={0.72} level={cl(1 - (t - lov) * 0.16, 0.2)} />
            <Ripple t={t} x={1400} y={WL + 56} w={400} />
          </g>
        )}
        {/* the same reading all along */}
        {t > pool + 0.35 && t < you + 0.3 && (
          <g transform={`translate(1040 ${960 + (-112 - 26 * 2.75) * 0.86})`}>
            <path d={`M-44 0H${-44 - 116 * pr(t, pool + 0.35, pool + 0.7, eo)}`} stroke="#fff" strokeWidth={20} strokeLinecap="round" />
            <path d={`M-44 0H${-44 - 116 * pr(t, pool + 0.35, pool + 0.7, eo)}`} stroke="#e5261f" strokeWidth={10} strokeLinecap="round" />
            <Plate t={t} a={pool + 0.55} x={-262} y={0} s={40}>
              no change
            </Plate>
          </g>
        )}
      </Place>
      <Big t={t} a={frz} b={sk + 0.3} x={1440} y={190} s={138} c="#1b86c4" r={3}>
        FREEZING!
      </Big>
      {t > lov && (
        <g>
          <Big t={t} a={wd(5, 'lovely')} b={pool + 0.1} x={345} y={200} s={132} r={-3}>
            lovely
          </Big>
          <Plate t={t} a={wd(5, 'five')} b={pool + 0.1} x={345} y={340} s={48}>
            5 minutes later
          </Plate>
          <Big t={t} a={you} x={1480} y={190} s={150} r={3}>
            YOU did!
          </Big>
        </g>
      )}
      {skin && (
        <Iris id="i6" x={960} y={560} p={t < lov ? pr(t, sk, sk + 0.32, ei) : 1 - pr(t, lov, lov + 0.4, ei)} c="#ffd9b0">
          <Place id="skin" v={sv} d={1}>
            <LampLights t={t} on={(i) => 1 - pr(t, sk + 0.6 + rnd(i * 3) * 0.75, sk + 0.72 + rnd(i * 3) * 0.75)} />
          </Place>
          <Bubbles t={t} x={0} y={1080} w={1920} h={1000} n={18} r={12} v={0.5} />
          <Plate t={t} a={sk + 0.35} x={960} y={150} s={54}>
            your skin gets used to it
          </Plate>
        </Iris>
      )}
    </g>
  );
};

/* 6  So we need a better witness ... a thermometer measures it. It never guesses. */
const S6: React.FC<T> = ({t}) => {
  const bet = wd(6, 'better'),
    c = wd(6, 'How') - 0.18,
    hot = wd(6, 'hot'),
    cold = wd(6, 'cold'),
    temp = wd(6, 'temperature'),
    th = wd(6, 'thermometer'),
    never = wd(6, 'It', 2) - 0.12;
  const climb = L(6) + 0.1,
    q = cl((t - climb) / 0.55),
    px = t < climb + 0.55 ? mix(1040, 800, q) : 800 - (t - climb - 0.55) * 330,
    py = t < climb + 0.55 ? mix(960, 985, q) - 4 * 110 * q * (1 - q) : 985;
  const pv = fly(t, [[L(6) - 0.4, 1000, 640, 1.4], [climb + 0.6, 800, 640, 1.22], [bet, 660, 640, 1.3], [c + 0.3, 480, 640, 1.34]]),
    v = knock(knock(fly(t, [[c, 1400, 620, 1.35], [hot, 1060, 600, 1.2], [cold + 0.3, 1040, 580, 1.3], [temp - 0.3, 1040, 580, 1.32], [temp + 0.5, 1010, 600, 1.1], [th - 0.1, 1040, 600, 1.12], [th + 0.5, 1250, 640, 1.38], [never - 0.2, 1260, 640, 1.42], [never + 0.4, 960, 600, 1.02], [never + 0.95, 960, 600, 1.03], [LE(6) + 0.1, 1330, 560, 1.5], [LE(6) + 0.7, 1330, 560, 1.54]]), t, temp + 0.02, 24), t, never + 0.1, 0);
  const tx = kf(t, [[c - 0.2, 2060], [hot + 0.45, 1372]], (x) => 1 - (1 - x) ** 2),
    walking = t < hot + 0.45,
    shrink = pr(t, never + 0.25, never + 1.0, eio);
  const land = pr(t, temp - 0.22, temp + 0.02, ei);
  return (
    <g>
      <Paint />
      {t < c + 0.4 && (
        <g>
          <Place id="pool" v={pv} d={1}>
            <Shimmer t={t} x0={1000} x1={1980} y0={750} y1={1070} n={50} c="#ffffff" o={0.75} />
            <Duck t={t} x={1720} y={WL - 6 + sn(t, 2.1) * 7} s={0.95} flip wig a={sn(t, 2.6) * 3} />
            {t > bet && <Rays x={px} y={640} c="#fff6c0" o={0.36 * pr(t, bet, bet + 0.3)} a={t * 16} n={13} r={2200} />}
            <Splash t={t} a={climb + 0.05} x={1040} y={840} r={190} n={24} />
            {t > climb + 0.6 && [...Array(7)].map((_, i) => {
              const sx = 800 - i * 84;
              return sx > px + 20 ? <ellipse key={i} cx={sx} cy={992 + (i % 2) * 10} rx={27} ry={8} fill="#6cc3dc" opacity=".7" /> : null;
            })}
            <Thermo t={t} x={px} y={py} s={0.94} T={26} legs={pr(t, climb, climb + 0.3)} go={t > climb + 0.55 ? 1 : 0} wet f="calm" lx={-1} a={t > climb + 0.55 ? -3 : -8 * Math.sin(q * Math.PI)} />
            <Sparks t={t} n={t > bet ? 9 : 0} x={px - 200} y={360} w={400} h={560} c="#ffb52e" r={30} />
          </Place>
          <Big t={t} a={bet} x={1380} y={125} s={106}>
            a better witness
          </Big>
        </g>
      )}
      {t > c && (
        <Iris id="i7" x={960} y={620} p={pr(t, c, c + 0.4, ei)}>
          <Court
            t={t}
            v={v}
            duck={(t > temp && t < temp + 0.8) ? 'shock' : 'calm'}
            nod={t > temp ? Math.sin((t - temp) * 14) * 0.5 * Math.exp(-(t - temp) * 3) : 0}
            lx={t > cold && t < temp ? 1 : t > hot && t < cold ? -1 : 0.9}
            left={<Hand t={t} who="warm" x={246} y={978 + shrink * 14} s={mix(1.3, 1.14, shrink)} pose={poses(t, [[0, OPEN], [th, POINT], [never, SPLAY], [never + 0.55, LIMP]])} f={t > never + 0.55 ? 'sad' : t > never ? 'shock' : t > th ? 'sly' : 'flat'} lx={t > never + 0.5 ? 0 : 1} />}
            right={<Hand t={t} who="cold" x={1674} y={978 + shrink * 14} s={mix(1.3, 1.14, shrink)} pose={poses(t, [[0, OPEN], [never + 0.1, SPLAY], [never + 0.65, LIMP]])} f={t > never + 0.65 ? 'sad' : t > never ? 'shock' : 'flat'} lx={t > never + 0.5 ? 0 : -1} />}
          >
            {/* hot and cold, side by side on the bench, until one word covers both */}
            {t > hot && t < temp && (
              <g transform={`translate(806 ${602 - (1 - popIn(t, hot)) * 160}) scale(${Math.max(0.01, popIn(t, hot))})`}>
                <Cup t={t} x={0} y={0} s={0.95} />
              </g>
            )}
            {t > cold && t < temp && (
              <g transform={`translate(1112 ${602 - (1 - popIn(t, cold)) * 160}) scale(${Math.max(0.01, popIn(t, cold))})`}>
                <Cube x={-34} y={-32} r={40} a={-4} />
                <Cube x={44} y={-32} r={40} a={5} />
                <Cube x={4} y={-86} r={40} a={-8} />
              </g>
            )}
            <Plate t={t} a={hot + 0.1} b={temp - 0.2} x={806} y={676} s={40} c="#ffb067">
              hot
            </Plate>
            <Plate t={t} a={cold + 0.1} b={temp - 0.2} x={1112} y={676} s={40} c="#a5e2ff">
              cold
            </Plate>
            {/* the doormat */}
            <g transform="translate(1372 1016)">
              <ellipse rx={170} ry={24} fill="#2f8f6a" stroke={INKH} strokeWidth={6} />
              <ellipse rx={138} ry={16} fill="none" stroke="#c9f2dd" strokeWidth={5} strokeDasharray="14 10" />
            </g>
            <Thermo t={t} x={tx} y={1014} s={0.98} T={t > th ? mix(26, 25, pr(t, th, th + 0.4)) : 26} go={walking ? 1 : t < hot + 1.5 ? 0.45 : 0} wet={t < hot + 1.5} f={t > th && t < never ? 'smile' : 'calm'} lx={walking ? -1 : 0} arms={t > th + 0.05 && t < never ? [-120, -330, 120, -330] : undefined} glow={t > th ? 0.8 : 0} />
            {t > never && [0, 1, 2, 3, 4, 5].map((i) => {
              const d = i % 2 ? -1 : 1,
                z = (t * 0.7 + i * 0.19) % 1;
              return (
                <Pop key={i} t={t} a={never} x={(d > 0 ? 250 : 1670) + Math.sin(i * 2 + t) * 90} y={560 - z * 240} s={58 + (i % 3) * 14} c={i % 2 ? ICE : TANG} edge="#ffffff">
                  ?
                </Pop>
              );
            })}
            {[806, 1112].map((x) => (
              <Poof key={x} t={t} a={temp - 0.03} x={x} y={560} r={120} n={9} c="#ffffff" />
            ))}
            {t > temp - 0.22 && (
              <g transform={`translate(960 ${mix(120, 716, land)}) scale(${1 + hop(t, temp + 0.02, temp + 0.25) * 0.05} ${1 - hop(t, temp + 0.02, temp + 0.25) * 0.12})`} opacity={1 - pr(t, th - 0.12, th + 0.1)}>
                <Plate t={t} a={temp - 0.3} x={0} y={0} s={86}>
                  temperature
                </Plate>
              </g>
            )}
          </Court>
          <Big t={t} a={th} b={never + 0.05} x={560} y={960} s={120} c="#e5261f">
            thermometer
          </Big>
          <Big t={t} a={wd(6, 'never')} x={960} y={150} s={120} c={GREEN}>
            never guesses
          </Big>
          <Motes t={t} n={22} c="#ffffff" o={0.7} />
        </Iris>
      )}
    </g>
  );
};

/* a glass pot on the hob, far back on the counter, with nobody near it */
const Hob: React.FC<{t: number; x: number; y: number; children?: any}> = ({t, x, y, children}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <rect x={x - 170} y={y - 8} width={340} height={20} rx={9} fill="#24506a" stroke={INKH} strokeWidth={5} />
    <ellipse cx={x} cy={y - 8} rx={118} ry={9} fill="#ff8a3a" stroke={INKH} strokeWidth={4} />
    <path d={`M${x - 122} ${y - 190}H${x + 122}V${y - 34}Q${x + 122} ${y - 12} ${x + 96} ${y - 12}H${x - 96}Q${x - 122} ${y - 12} ${x - 122} ${y - 34}Z`} fill="#eafaff" fillOpacity=".75" />
    <path d={`M${x - 116} ${y - 150 + sn(t, 0.3) * 3}Q${x - 58} ${y - 164 + sn(t, 0.23) * 5} ${x} ${y - 150}T${x + 116} ${y - 152 + sn(t, 0.27) * 4}V${y - 34}Q${x + 116} ${y - 16} ${x + 94} ${y - 16}H${x - 94}Q${x - 116} ${y - 16} ${x - 116} ${y - 34}Z`} fill="#a5e4f5" />
    <Bubbles t={t} x={x - 100} y={y - 24} w={200} h={128} n={26} r={12} v={1.5} />
    {children}
    <path d={`M${x - 122} ${y - 190}V${y - 34}Q${x - 122} ${y - 12} ${x - 96} ${y - 12}H${x + 96}Q${x + 122} ${y - 12} ${x + 122} ${y - 34}V${y - 190}`} fill="none" stroke={INKH} strokeWidth={6} />
    <path d={`M${x - 104} ${y - 170}V${y - 60}`} stroke="#fff" strokeWidth={8} opacity=".85" />
    {[-1, 1].map((d) => (
      <path key={d} d={`M${x + d * 124} ${y - 160}h${d * 34}v30h${-d * 34}`} fill="none" stroke={INKH} strokeWidth={13} />
    ))}
    <ellipse cx={x} cy={y - 190} rx={122} ry={9} fill="none" stroke={INKH} strokeWidth={5} />
    <Steam t={t * 1.6} x={x} y={y - 180} w={250} n={6} h={200} o={0.8} />
  </g>
);
const Mitt: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y}) rotate(-7)`} stroke={INKH} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-46 0V-74Q-46 -128 -4 -128Q32 -128 34 -84Q64 -106 72 -76Q74 -54 34 -34V0Z" fill="url(#hTang)" />
    <rect x={-54} y={-22} width={96} height={26} rx={10} fill="#fff" />
    <path d="M-28 -98Q-20 -112 -4 -112M-26 -74L6 -44M6 -74L-26 -44" stroke="#fff" strokeWidth={5} fill="none" opacity=".8" />
  </g>
);
/* 7  It gives a number ... zero ... a hundred ... twenty-five. Please write that down. */
const S7: React.FC<T> = ({t}) => {
  const num = wd(7, 'number') - 0.08,
    unit = wd(7, 'units') - 0.02,
    deg = wd(7, 'degree'),
    ice = wd(7, 'Melting') - 0.14,
    zero = wd(7, 'zero'),
    boil = wd(7, 'Boiling') - 0.14,
    hun = wd(7, 'hundred'),
    midd = wd(7, 'And') - 0.1,
    tf = wd(7, 'Twenty-five'),
    note = wd(7, 'Both') - 0.12,
    wr = wd(7, 'write');
  const v = fly(t, [[L(7) - 0.4, 1330, 560, 1.5], [num, 1080, 570, 1.2], [deg, 1060, 560, 1.16], [ice + 0.4, 1060, 560, 1.22]]),
    iv = fly(t, [[ice, 960, 610, 1.3], [zero - 0.1, 960, 600, 1.12], [boil + 0.4, 960, 590, 1.16]]),
    bv = fly(t, [[boil, 1620, 590, 1.55], [hun, 1470, 580, 1.42], [midd + 0.4, 1450, 580, 1.4]]),
    mv = fly(t, [[midd, 1120, 860, 1.6], [tf - 0.2, 1120, 740, 1.34], [note + 0.4, 1120, 730, 1.4]]),
    nv = fly(t, [[note, 960, 720, 1.4], [wr, 960, 640, 1.15], [LE(7) + 0.7, 960, 640, 1.2]]);
  const TI = mix(25, 0, pr(t, ice + 0.35, zero + 0.05, eio)),
    TB = mix(0, 100, pr(t, boil + 0.2, hun + 0.1, eio)),
    TM = mix(50, 25, pr(t, midd + 0.15, tf + 0.02, eio)),
    dip = (a: number) => mix(-420, 0, pr(t, a, a + 0.5, eo));
  const roll = Math.floor(t * 17) % 90;
  // the pencil: both of them pull at it while it writes
  const tug = t > wr + 0.2 ? Math.sin((t - wr) * 13) : 0,
    lines = [0, 1, 2].map((i) => pr(t, note + 0.2 + i * 0.4, note + 0.52 + i * 0.4, lin)),
    k = lines[2] > 0 ? 2 : lines[1] > 0 ? 1 : 0,
    pX = 800 + lines[k] * 300,
    pY = 440 + k * 104,
    grab = pr(t, wr - 0.02, wr + 0.28, eio);
  return (
    <g>
      <Paint />
      {t < ice + 0.4 && (
        <g>
          <Court t={t} v={v} lx={0.8} left={<Hand t={t} who="warm" x={246} y={990} s={1.14} f="sad" pose={LIMP} />} right={<Hand t={t} who="cold" x={1674} y={990} s={1.14} f="sad" pose={LIMP} lx={-1} />}>
            <ellipse cx={1372} cy={1016} rx={170} ry={24} fill="#2f8f6a" stroke={INKH} strokeWidth={6} />
            <Thermo t={t} x={1372} y={1014} s={0.98} T={25} f={t > deg ? 'smile' : 'calm'} arms={t > num ? [-150, -350, 92, -190] : undefined} lx={-0.7} />
          </Court>
          <Reading t={t} a={num} b={unit} x={400} y={320} s={190}>
            {t < num + 0.42 ? String(roll + 10) : '25'}
          </Reading>
          <Reading t={t} a={unit} x={400} y={320} s={165}>
            25 °C
          </Reading>
          <Big t={t} a={deg} x={470} y={560} s={96} c="#e5261f">
            degree Celsius
          </Big>
        </g>
      )}
      {t > ice && t < boil + 0.45 && (
        <Iris id="j1" x={960} y={400} p={pr(t, ice, ice + 0.38, ei)} c="#d9f5ff">
          <Place id="icesea" v={iv} d={1}>
            <Bubbles t={t} x={260} y={960} w={1400} h={700} n={18} r={10} />
            {[0, 1, 2, 3].map((i) => (
              <Cube key={i} x={[380, 620, 1330, 1560][i] + sn(t, 3, i * 0.3) * 16} y={[600, 760, 740, 590][i] + sn(t, 2.2, i * 0.4) * 14} r={52} a={sn(t, 4, i * 0.2) * 20} />
            ))}
            <Thermo t={t} x={960} y={900 + dip(ice)} s={1.28} T={TI} legs={0} f={t > zero ? 'smile' : 'calm'} arms={[-128, -300, 128, -300]} />
            <Hand t={t} who="cold" x={560} y={966} s={0.85} f="brr" frost={1} scarf pose={SWEAR} lx={1} ly={-0.4} />
          </Place>
          <Plate t={t} a={wd(7, 'ice')} x={1480} y={210} s={58} c="#bfeaff">
            melting ice
          </Plate>
          <Reading t={t} a={zero} x={1510} y={450} s={180} c="#1b86c4">
            0 °C
          </Reading>
        </Iris>
      )}
      {t > boil && t < midd + 0.45 && (
        <Iris id="j2" x={960} y={540} p={pr(t, boil, boil + 0.38, ei)}>
          <Place id="kitchen" v={bv} d={1}>
            <Mitt x={1420} y={800} />
            <Hob t={t} x={1640} y={796}>
              <Thermo t={t} x={1640} y={758 + dip(boil) * 0.8} s={0.72} T={TB} legs={0} f="calm" arms={[-104, -330, 104, -330]} lx={-0.8} />
            </Hob>
          </Place>
          <Plate t={t} a={wd(7, 'water')} x={640} y={230} s={58} c="#ffd0b8">
            boiling water
          </Plate>
          <Reading t={t} a={wd(7, 'about')} x={640} y={440} s={132}>
            about 100 °C
          </Reading>
        </Iris>
      )}
      {t > midd && t < note + 0.45 && (
        <Iris id="j3" x={960} y={760} p={pr(t, midd, midd + 0.38, ei)}>
          <Place id="kitchen" v={mv} d={1}>
            <Bowl t={t} kind="warm" steam={0.7} />
            <Bowl t={t} kind="cold" cubes={1} />
            <Bowl t={t} kind="mid" glass>
              <Thermo t={t} x={KX} y={998 + dip(midd)} s={0.86} T={TM} legs={0} f={t > tf ? 'smile' : 'calm'} arms={[-120, -250, 120, -250]} />
              <Duck t={t} x={KX + 84} y={912 + sn(t, 1.4) * 3} s={0.36} a={sn(t, 1.7) * 6} wig flip ly={-0.6} />
            </Bowl>
            <Hand t={t} who="warm" x={740} y={1068} s={0.8} f={t > tf ? 'shock' : 'flat'} pose={poses(t, [[midd, OPEN], [tf, SPLAY]])} lx={1} ly={-0.5} squash={hop(t, tf, tf + 0.3) * -0.1} />
            <Hand t={t} who="cold" x={1500} y={1068} s={0.8} f={t > tf + 0.1 ? 'shock' : 'flat'} pose={poses(t, [[midd, OPEN], [tf + 0.1, SPLAY]])} lx={-1} ly={-0.5} squash={hop(t, tf + 0.1, tf + 0.4) * -0.1} />
          </Place>
          <Reading t={t} a={tf} x={1510} y={290} s={190} c={GREEN}>
            25 °C
          </Reading>
        </Iris>
      )}
      {t > note && (
        <Iris id="j4" x={960} y={620} p={pr(t, note, note + 0.38, ei)}>
          <Court t={t} v={nv} lx={0.2} nod={Math.sin(t * 5) * 0.3}>
            {/* the notepad */}
            <g strokeLinejoin="round" strokeLinecap="round">
              <path d="M730 1030L800 330M1190 1030L1120 330" stroke={INKH} strokeWidth={24} />
              <path d="M730 1030L800 330M1190 1030L1120 330" stroke="#e8b57c" strokeWidth={13} />
              <rect x={690} y={330} width={540} height={420} rx={18} fill="#fffdf4" stroke={INKH} strokeWidth={8} />
              <rect x={690} y={330} width={540} height={44} rx={14} fill="url(#hTang)" stroke={INKH} strokeWidth={8} />
              <rect x={670} y={744} width={580} height={26} rx={12} fill="url(#hWood)" stroke={INKH} strokeWidth={7} />
              {['ice  0 °C', 'boiling  100 °C', 'middle  25 °C'].map((w, i) => (
                <g key={i}>
                  <clipPath id={'nt' + i}>
                    <rect x={700} y={378 + i * 104} width={Math.max(1, 520 * lines[i])} height={100} />
                  </clipPath>
                  <g clipPath={`url(#nt${i})`}>
                    <text x={728} y={454 + i * 104} fontFamily="inherit" fontWeight={800} fontSize={58} fill={['#1b86c4', '#e5261f', GREEN][i]} style={{fontFamily: 'Montserrat, sans-serif'}} transform={`rotate(${[-2, 1.4, -1][i]} 960 ${454 + i * 104})`}>
                      {w}
                    </text>
                  </g>
                </g>
              ))}
            </g>
            <Hand t={t} who="warm" x={600 + tug * 16} y={1086} s={1.25} pose={GRIP} f={t > wr ? 'shout' : 'proud'} lx={1} a={4 + tug * 6} />
            <Hand t={t} who="cold" x={1320 + tug * 16} y={1086} s={1.25} pose={GRIP} f={t > wr ? 'shout' : 'proud'} lx={-1} a={-4 + tug * 6} />
            <Pencil x={mix(pX, 772 + tug * 18, grab)} y={mix(pY + 10 + Math.sin(t * 30) * 5, 722 + Math.sin(t * 9) * 5, grab)} a={mix(16, 90 + tug * 4, grab)} s={mix(1.2, 1.75, grab)} />
          </Court>
        </Iris>
      )}
    </g>
  );
};

/* the clinical thermometer in a mouth: k = 0 beside him, 1 under the tongue */
const Probe: React.FC<{t: number; id?: 'wait' | 'droop'; k: number; read?: string; f?: any; lit?: number; x?: number; s?: number; clean?: number}> = ({t, id = 'wait', k, read, f, lit, s = 0.62, clean = 0}) => {
  const [mx, my] = at(id, BOY.x, BOY.y, BOY.gh, id === 'wait' ? 201 : 221, 238);
  const x = mix(mx + 330, mx + 4, k),
    y = mix(my - 70, my + 2, k);
  return (
    <g transform={`translate(${x} ${y + (1 - k) * sn(t, 1.4) * 8}) rotate(${mix(-20, -64, k) + sn(t, 2.2) * 1.5}) scale(${s})`}>
      <DigiBody t={t} read={read} f={f} lit={lit} lx={-0.6} />
      {clean > 0 && [0, 1, 2].map((i) => <Spark key={i} x={[-34, 36, 0][i]} y={[10, 30, -34][i]} r={(26 + 8 * sn(t, 0.5, i * 0.3)) * clean} c="#ffc21a" />)}
    </g>
  );
};
/* 8  For your body, use a clinical thermometer. Normal body temperature is about thirty-seven ... */
const S8: React.FC<T> = ({t}) => {
  const use = wd(8, 'use') - 0.1,
    cli = wd(8, 'clinical'),
    b = wd(8, 'Normal') - 0.14,
    ts = wd(8, 'thirty-seven'),
    c = wd(8, 'A', 2) - 0.12;
  const more = wd(8, 'more'),
    less = wd(8, 'less'),
    fine = wd(8, 'fine');
  const v1 = fly(t, [[L(8) - 0.4, 1130, 600, 1.35], [use, 1080, 600, 1.2], [cli, 860, 610, 1.15], [b + 0.3, 820, 640, 1.24]]),
    v2 = fly(t, [[b, 1080, 400, 1.35], [ts, 1130, 370, 1.62], [c + 0.3, 1130, 370, 1.66]]),
    v3 = fly(t, [[c, 1500, 700, 1.6], [more, 1430, 650, 1.36], [LE(8) + 0.7, 1420, 640, 1.42]]);
  const dx = mix(-260, 640, pr(t, use, cli + 0.1, eo)),
    dgo = t < cli + 0.05 ? 1 : 0,
    lab = mix(1330, 1420, pr(t, use + 0.2, cli, eio));
  const trio: [number, string, number][] = [[1205, '36.8', less], [1450, '37.0', c + 0.2], [1695, '37.2', more]];
  return (
    <g>
      <Paint />
      {t < b + 0.35 && (
        <g>
          <Bedroom t={t} v={v1}>
            <Kid t={t} id="wait" {...BOY} mood={t < use ? 'worry' : t < cli ? 'shock' : 'happy2'} lx={t < use ? 0.9 : -0.9} ly={0.3} a={t < use ? mix(0, -7, pr(t, L(8) + 0.2, L(8) + 0.5, back)) : mix(-7, 0, pr(t, use, use + 0.3))} />
            <Thermo t={t} x={lab} y={1010} s={0.98} T={25} f={t > cli ? 'side' : 'calm'} lx={-1} a={t < use ? mix(0, -13, pr(t, L(8) + 0.1, L(8) + 0.45, back)) : mix(-13, 0, pr(t, use, use + 0.35))} arms={t < use ? [-170, -300, 92, -190] : undefined} />
            <Cross t={t} a={use + 0.15} x={lab + 120} y={420} s={58} />
            <Digi t={t} x={dx} y={1010} s={1.25} go={dgo} f="happy" lx={0.8} bag arms={t > cli ? [-96, -330 + Math.sin(t * 9) * 14, 88, -78] : undefined} />
          </Bedroom>
          <Big t={t} a={cli} b={b + 0.1} x={410} y={150} s={84} c="#1b86c4">
            clinical
          </Big>
          <Big t={t} a={wd(8, 'thermometer')} b={b + 0.1} x={410} y={250} s={84} c="#1b86c4">
            thermometer
          </Big>
        </g>
      )}
      {t > b && t < c + 0.4 && (
        <Iris id="k1" x={960} y={520} p={pr(t, b, b + 0.36, ei)}>
          <Bedroom t={t} v={v2}>
            <Kid t={t} id="wait" {...BOY} mood={t > ts ? 'happy2' : 'calm'} lx={0.8} ly={0.8} />
            <Probe t={t} k={1} read={t > ts ? '37.0' : undefined} f={t > ts ? 'joy' : 'happy'} lit={t > ts ? 1 : 0} />
          </Bedroom>
          <Plate t={t} a={wd(8, 'body', 2)} x={1440} y={160} s={48}>
            normal body temperature
          </Plate>
          <Reading t={t} a={wd(8, 'about')} x={1440} y={310} s={106}>
            about 37 °C
          </Reading>
        </Iris>
      )}
      {t > c && (
        <Iris id="k2" x={960} y={560} p={pr(t, c, c + 0.36, ei)}>
          <Bedroom t={t} v={v3}>
            <Kid t={t} id="droop" {...BOY} x={1000} mood="happy2" lx={1} ly={0.2} a={sn(t, 0.9) * 2} />
            {trio.map(([x, r, a], i) => (
              <g key={i}>
                <Digi t={t} x={x} y={848 - Math.abs(Math.sin((t + i * 0.13) * 5.2)) * (t > a ? 44 : 6) - (1 - popIn(t, c + 0.05 + i * 0.1, 0.4)) * 700} s={0.92} read={r} f={t > a ? 'joy' : 'happy'} lit={t > a ? 1 : 0} arms={t > a ? [-96, -330, 96, -330] : undefined} />
                <Plate t={t} a={i === 1 ? c + 0.4 : a} x={x} y={918} s={38} c={i === 1 ? '#c8ffd9' : '#ffffff'}>
                  {r + ' °C'}
                </Plate>
              </g>
            ))}
            <Confetti t={t} a={fine} x={1450} y={480} n={60} v={1100} />
          </Bedroom>
          <Big t={t} a={fine} x={960} y={140} s={130} c={GREEN}>
            all fine!
          </Big>
        </Iris>
      )}
    </g>
  );
};

/* where mother's palm is when she feels the forehead */
const PALM = at('motherfeel', MX, BOY.y, BOY.gh * MUM, 706, 326);
/** a round window that shows the hand itself, tied to the real hand by two lines */
const Close: React.FC<{t: number; a: number; b?: number; x: number; y: number; r: number; id: string; children: any}> = ({t, a, b = 1e9, x, y, r, id, children}) => {
  const p = popIn(t, a, 0.35) * (1 - pr(t, b - 0.2, b, ei));
  if (t < a || p <= 0) return null;
  const g = Math.atan2(y - PALM[1], x - PALM[0]),
    e = (d: number): [number, number] => [PALM[0] + Math.cos(g + d * 1.45) * 58, PALM[1] + Math.sin(g + d * 1.45) * 58],
    f = (d: number): [number, number] => [x + Math.cos(g + d * 1.45) * r * p, y + Math.sin(g + d * 1.45) * r * p];
  return (
    <g strokeLinecap="round">
      <path d={`M${e(1)}L${f(1)}M${f(-1)}L${e(-1)}`} stroke="#fff" strokeWidth={11} />
      <path d={`M${e(1)}L${f(1)}M${f(-1)}L${e(-1)}`} stroke="#f3a91b" strokeWidth={5} />
      <circle cx={PALM[0]} cy={PALM[1]} r={58} fill="none" stroke="#fff" strokeWidth={12} />
      <circle cx={PALM[0]} cy={PALM[1]} r={58} fill="none" stroke="#f3a91b" strokeWidth={6} />
      <Lens id={id} x={x} y={y} r={r} s={p} a={48}>
        {children}
      </Lens>
    </g>
  );
};
const DAYS = ['THU', 'WED', 'TUE', 'MON'];
/* 9  Back to Monday. That hand had just washed cold grapes ... And a warm hand can miss a real fever. */
const S9: React.FC<T> = ({t}) => {
  const a = L(9) - 0.32,
    b = wd(9, 'That') - 0.16,
    cold = wd(9, 'cold'),
    gr = wd(9, 'grapes'),
    c = wd(9, 'To', 2) - 0.14,
    hea = wd(9, 'healthy'),
    hot = wd(9, 'hot'),
    d = wd(9, 'And') - 0.14,
    miss = wd(9, 'miss'),
    fev = wd(9, 'fever'),
    real = wd(9, 'real');
  const v0 = fly(t, [[a, 1000, 560, 1.4], [b + 0.3, 1230, 640, 1.6]]),
    v1 = fly(t, [[b, 1250, 660, 1.6], [cold - 0.2, 1200, 650, 1.42], [gr + 0.1, 1120, 640, 1.36], [c + 0.3, 1120, 640, 1.4]]),
    v2 = fly(t, [[c, 1010, 380, 1.6], [hea, 1160, 500, 1.24], [d + 0.3, 1160, 490, 1.28]]),
    v3 = knock(fly(t, [[d, 1130, 470, 1.3], [miss, 1130, 500, 1.24], [fev, 1100, 500, 1.2], [LE(9) + 0.7, 1040, 480, 1.28]]), t, real, 10);
  const day = cl((t - a - 0.15) / 0.65) * 3,
    di = Math.min(3, Math.floor(day)),
    turn = day - di;
  const mum = <Kid t={t} id="motherfeel" x={1126} y={1449} gh={894} mood="happy2" lx={0.8} ly={0.7} a={sn(t, 0.8) * 0.8} />;
  const spray = t > b;
  return (
    <g>
      <Paint />
      {t < b + 0.4 && (
        <g>
          <Place id="kitchen_blur" v={v0} d={1} />
          <Rays x={960} y={540} c="#ffffff" o={0.45} a={-t * 60} n={14} />
          {/* the calendar runs backwards */}
          <g transform={`translate(960 520) rotate(${sn(t, 0.5) * 2})`} stroke={INKH} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
            <rect x={-300} y={-290} width={600} height={620} rx={40} fill="#cfdce4" />
            <rect x={-300} y={-300} width={600} height={620} rx={40} fill="#fffdf6" />
            <path d="M-300 -160V-260Q-300 -300 -260 -300H260Q300 -300 300 -260V-160Z" fill="url(#hTang)" />
            <text x={0} y={140} textAnchor="middle" fontWeight={800} fontSize={196} fill={NAVY} stroke="none" style={{fontFamily: 'Montserrat, sans-serif'}}>
              {DAYS[Math.min(3, di + 1)]}
            </text>
            {di < 3 && (
              <g transform={`translate(0 -160) scale(1 ${Math.max(0.02, Math.abs(1 - turn * 2))})`}>
                <rect x={-292} y={0} width={584} height={470} fill="#ffffff" fillOpacity={turn < 0.5 ? 1 : 0} strokeWidth={turn < 0.5 ? 7 : 0} style={{display: turn < 0.5 ? undefined : 'none'}} />
                {turn < 0.5 && (
                  <text x={0} y={300} textAnchor="middle" fontWeight={800} fontSize={196} fill={NAVY} stroke="none" style={{fontFamily: 'Montserrat, sans-serif'}}>
                    {DAYS[di]}
                  </text>
                )}
              </g>
            )}
            {[-160, 160].map((x) => (
              <rect key={x} x={x - 17} y={-350} width={34} height={110} rx={17} fill="url(#hSteel)" />
            ))}
          </g>
          {[0, 1].map((i) => (
            <path key={i} transform={`translate(${340 + i * 110 + sn(t, 0.4) * 14} 540)`} d="M44 -64L-44 0L44 64Z" fill={TANG} stroke="#fff" strokeWidth={16} strokeLinejoin="round" />
          ))}
        </g>
      )}
      {t > b && t < c + 0.4 && (
        <Iris id="m1" x={960} y={520} p={pr(t, b, b + 0.38, ei)}>
          <Place id="kitchen" v={v1} d={1}>
            <clipPath id="behindTop9">
              <rect x={-200} y={-200} width={2400} height={1112} />
            </clipPath>
            <g clipPath="url(#behindTop9)">{mum}</g>
            {spray && (
              <g strokeLinecap="round">
                <path d="M1347 690V806" stroke="#4aa9c9" strokeWidth={24} />
                <path d="M1347 690V806" stroke="#d5f6fd" strokeWidth={17} />
                <path d="M1344 690V806" stroke="#fff" strokeWidth={5} strokeDasharray="24 18" strokeDashoffset={-t * 600} />
                <Grapes t={t} x={1362} y={776} s={0.74} />
                {[...Array(10)].map((_, i) => {
                  const q = (t * 1.7 + rnd(i)) % 1;
                  return <circle key={i} cx={1352 + (rnd(i * 3) - 0.5) * 190 * q} cy={742 - 60 * q + 150 * q * q} r={6 * (1 - q) + 2} fill="#d5f6fd" stroke="#4aa9c9" strokeWidth={2} />;
                })}
              </g>
            )}
            {t > cold && [0, 1, 2, 3, 4].map((i) => <Spark key={i} x={1290 + i * 34} y={716 + (i % 2) * 34} r={(20 + 6 * sn(t, 0.6, i * 0.2)) * popIn(t, cold + i * 0.06)} c="#ffffff" />)}
            <Lens id="ml1" x={mix(300, 742, pr(t, gr - 0.35, gr + 0.05, eo))} y={mix(1300, 600, pr(t, gr - 0.35, gr + 0.05, eo))} r={214} s={t > gr - 0.35 ? 1 : 0} a={132 + sn(t, 2) * 3}>
              <rect x={-300} y={-300} width={600} height={600} fill="#dff5ff" />
              <Hand t={t} who="mum" x={0} y={214} s={1.06} legs={0.4} shadow={false} frost={1} grape f="brr" pose={SWEAR} />
            </Lens>
            <Big t={t} a={cold} b={c} x={1580} y={440} s={74} c="#1b86c4" r={4}>
              so cold!
            </Big>
          </Place>
        </Iris>
      )}
      {t > c && t < d + 0.4 && (
        <Iris id="m2" x={960} y={420} p={pr(t, c, c + 0.36, ei)} c="#d9f5ff">
          <Bedroom t={t} v={v2}>
            <Kid t={t} {...BOY} mood={t > hot ? 'shock' : 'happy2'} lx={-0.4} ly={-0.5} />
            <Kid t={t} id="motherfeel" x={MX} y={1004} gh={BOY.gh * MUM} mood={t > hot ? 'shock' : 'worry'} lx={0.85} />
            {[0, 1, 2, 3].map((i) => <Spark key={i} x={PALM[0] - 46 + i * 32} y={PALM[1] - 30 + (i % 2) * 40} r={16 + 5 * sn(t, 0.7, i * 0.2)} c="#bfeeff" />)}
            <Digi t={t} x={1340} y={872} s={0.98} read={t > hea ? '37.0' : undefined} lit={t > hea ? 1 : 0} f={t > hot ? 'calm' : 'happy'} lx={-0.8} />
            <Plate t={t} a={hea} x={1545} y={800} s={42} c="#c8ffd9">
              healthy
            </Plate>
            <Close t={t} a={wd(9, 'hand', 2) - 0.1} x={1560} y={330} r={210} id="ml2">
              <rect x={-300} y={-300} width={600} height={600} fill={t > hot - 0.05 ? '#ffd9b8' : '#dff5ff'} />
              {t > hot - 0.05 && [...Array(12)].map((_, i) => <rect key={i} x={-9} y={-290} width={18} height={92} rx={9} fill="#ff8a2a" transform={`rotate(${i * 30 + t * 30})`} />)}
              <Hand t={t} who="mum" x={0} y={210} s={1.04} legs={0.4} shadow={false} frost={1} grape f={t > hot - 0.05 ? 'shout' : 'brr'} pose={poses(t, [[c, SWEAR], [hot - 0.05, SPLAY]])} a={t > hot ? Math.sin(t * 36) * 2 : 0} />
            </Close>
          </Bedroom>
          <Big t={t} a={hot - 0.04} x={960} y={140} s={140} c="#f04a1a" r={-3}>
            HOT!
          </Big>
        </Iris>
      )}
      {t > d && (
        <Iris id="m3" x={960} y={420} p={pr(t, d, d + 0.36, ei)} c="#ffd9b8">
          <Bedroom t={t} v={v3}>
            <Kid t={t} {...BOY} mood="worry" lx={0} ly={0.5} shut={0.55} a={sn(t, 2.2) * 2.4} />
            {/* a real fever: hot cheeks and sweat */}
            {[-1, 1].map((k) => {
              const [x, y] = at('droop', BOY.x, BOY.y, BOY.gh, 221 + k * 40, 214);
              return <ellipse key={k} cx={x} cy={y} rx={14} ry={8} fill="#f0331a" opacity={0.4 + 0.1 * sn(t, 0.9)} />;
            })}
            {[0, 1, 2].map((i) => {
              const q = (t * 0.7 + i * 0.33) % 1;
              return <path key={i} transform={`translate(${1010 + [-54, 58, 50][i]} ${320 + q * 90})`} d="M0 -13C5 -4 8 0 8 5A8 8 0 0 1 -8 5C-8 0 -5 -4 0 -13Z" fill="#8bdcff" stroke="#2b86b5" strokeWidth={2} opacity={1 - q ** 3} />;
            })}
            {t < real + 0.1 ? (
              <Kid t={t} id="motherfeel" x={MX} y={1004} gh={BOY.gh * MUM} mood={t > miss - 0.4 ? 'happy2' : 'calm'} lx={0.85} />
            ) : (
              <Kid t={t} id="mothersorry" x={MX - 60} y={1004} gh={BOY.gh * MUM} mood={t > fev + 0.35 ? 'worry' : 'shock'} lx={t > fev + 0.35 ? 0 : 0.8} ly={t > fev + 0.35 ? 0.9 : 0.2} a={-2 * popIn(t, real + 0.1)} />
            )}
            {t < real && <Steam t={t} x={PALM[0]} y={PALM[1] - 30} w={90} n={3} h={110} />}
            <Digi t={t} x={1340 + (t > real ? Math.sin(t * 48) * 3 : 0)} y={872 - hop(t, real, real + 0.3) * 60} s={1.02} read={t > real ? 'FEVER' : undefined} f={t > real ? 'alarm' : 'calm'} lx={-0.8} arms={t > real ? [-110, -320, 110, -320] : undefined} />
            {t > real &&
              [0, 1].map((i) => {
                const q = (t * 1.6 + i / 2) % 1;
                return <circle key={i} cx={1340} cy={650} r={170 + q * 160} fill="none" stroke="#f04a1a" strokeWidth={14 * (1 - q) + 1} opacity={(1 - q) * 0.8} />;
              })}
            <Close t={t} a={wd(9, 'warm') - 0.12} b={real + 0.15} x={1560} y={330} r={210} id="ml3">
              <rect x={-300} y={-300} width={600} height={600} fill="#ffe6cc" />
              <Cup t={t} x={-118} y={186} s={0.95} />
              <Hand t={t} who="mum" x={30} y={214} s={1.04} legs={0.4} shadow={false} rosy={1} f={t > miss - 0.35 ? 'laugh' : 'bliss'} pose={poses(t, [[d, OPEN], [miss - 0.35, THUMB]])} />
            </Close>
          </Bedroom>
          <Say t={t} a={miss - 0.3} b={real + 0.1} x={1200} y={330} dx={-190} dy={-170} s={58} edge={GREEN}>
            All fine!
          </Say>
          <Big t={t} a={fev - 0.05} x={1420} y={150} s={124} c="#e5261f" r={3}>
            real fever!
          </Big>
        </Iris>
      )}
    </g>
  );
};

/* 10  No more hands ... The hand says sorry. The thermometer says: school. */
const S10: React.FC<T> = ({t}) => {
  const b = wd(10, 'Put') - 0.14,
    clean = wd(10, 'clean'),
    tongue = wd(10, 'tongue') - 0.1,
    wait = wd(10, 'wait') - 0.1,
    beep = wd(10, 'beep'),
    ts = wd(10, 'Thirty-seven') - 0.06,
    c = wd(10, 'The', 3) - 0.1,
    sorry = wd(10, 'sorry'),
    th = wd(10, 'The', 4) - 0.1,
    sch = wd(10, 'school') - 0.03,
    rec = sch + 3.6;
  const v0 = fly(t, [[L(10) - 0.4, 1000, 590, 1.2], [b + 0.3, 900, 600, 1.24]]),
    v1 = fly(t, [[b, 1080, 370, 1.7], [tongue, 1060, 370, 1.8], [wait - 0.1, 1060, 380, 1.7], [wait + 0.3, 1060, 560, 1.12], [beep - 0.1, 1060, 540, 1.16], [ts + 0.1, 1170, 440, 1.6]]),
    v2 = fly(t, [[c, 960, 660, 1.2], [sorry, 960, 650, 1.27], [th + 0.1, 960, 650, 1.27], [th + 0.4, 1010, 635, 1.22], [sch + 0.4, 1030, 635, 1.28]]),
    v3 = fly(t, [[sch, 860, 580, 1.2], [sch + 1.8, 940, 580, 1.08], [rec + 0.5, 960, 560, 1.03]]);
  const [mx, my] = at('wait', BOY.x, BOY.y, BOY.gh, 201, 238),
    lcd = [960 + (mx + 124 - v1.cx) * v1.z, 540 + (my + 60 - v1.cy) * v1.z];
  const zoom = pr(t, ts - 0.05, ts + 0.32, eio),
    bow = pr(t, sorry - 0.32, sorry, back) - pr(t, th - 0.15, th + 0.2) * 0.6;
  return (
    <g>
      <Paint />
      {t < b + 0.35 && (
        <Bedroom t={t} v={v0}>
          <Kid t={t} id="wait" {...BOY} x={1420} y={BOY.y + 100} mood="happy2" lx={-0.9} ly={0.4} />
          <Digi t={t} x={1130} y={1010} s={1.15} f="happy" lx={-1} arms={[-150, -250 + Math.sin(t * 10) * 10, 88, -78]} />
          {(['warm', 'cold', 'mum'] as const).map((w, i) => (
            <Hand key={w} t={t} who={w} x={890 - i * 210 - (t - L(10)) * 210} y={1016 + (i % 2) * 14} s={0.98} go={0.9} f="sad" pose={blend(LIMP, OPEN, 0.25)} lx={-0.6} ly={0.6} a={-6} />
          ))}
        </Bedroom>
      )}
      {t > b && t < c + 0.4 && (
        <Iris id="n1" x={960} y={480} p={pr(t, b, b + 0.36, ei)}>
          <Bedroom t={t} v={v1}>
            <Clock t={t} x={690} y={260} r={100} turn={cl((t - tongue) / (beep - tongue + 0.05)) * 0.98 + 0.01} ring={t > beep && t < ts + 0.3 ? 1 : 0} />
            <Kid t={t} id="wait" {...BOY} mood={t < tongue - 0.15 ? 'calm' : t < beep ? 'calm' : 'shock'} lx={0.8} ly={t < tongue ? 0 : 0.8} a={t > wait ? Math.sin(t * 12) * 0.9 : 0} />
            {t > beep &&
              [0, 1, 2].map((i) => {
                const q = (t - beep) * 1.5 - i * 0.22;
                return q < 0 || q > 1 ? null : <circle key={i} cx={1130} cy={470} r={60 + q * 260} fill="none" stroke={GREEN} strokeWidth={18 * (1 - q) + 1} opacity={1 - q} />;
              })}
            <Probe t={t} k={pr(t, tongue - 0.3, tongue + 0.1, eio)} clean={popIn(t, clean) * (1 - pr(t, tongue - 0.3, tongue))} f={t > beep ? 'joy' : 'happy'} lit={t > beep ? 1 : 0} />
            <Say t={t} a={beep} x={1230} y={470} dx={190} dy={-150} s={56} edge={GREEN} shake={2}>
              BEEP!
            </Say>
          </Bedroom>
          <Big t={t} a={clean} b={tongue + 0.1} x={1430} y={890} s={104} c="#1b86c4">
            clean tip
          </Big>
          {zoom > 0 && (
            <g transform={`translate(${mix(lcd[0], 960, zoom)} ${mix(lcd[1], 560, zoom)}) rotate(${(1 - zoom) * -64}) scale(${mix(0.62 * v1.z, 7.6, zoom)}) translate(0 ${mix(-215, -172, zoom)})`}>
              <DigiBody t={t} read="37.0 °C" f="joy" lit={1} />
            </g>
          )}
        </Iris>
      )}
      {t > c && t < sch + 0.02 && (
        <Iris id="n2" x={960} y={560} p={pr(t, c, c + 0.36, ei)}>
          <Court t={t} v={v2} lx={t > th ? 1 : 0.2} nod={t > sorry ? Math.sin((t - sorry) * 9) * 0.5 : 0} left={<Hand t={t} who="warm" x={246} y={978} s={1.2} f="sad" pose={LIMP} lx={1} />} right={<Hand t={t} who="cold" x={1674} y={978} s={1.2} f="sad" pose={LIMP} lx={-1} />}>
            <Kid t={t} id="mothersorry" x={600} y={1010} gh={700} mood="worry" lx={0.4} ly={0.8} a={sn(t, 2.2)} />
            <Hand t={t} who="mum" x={920} y={1026} s={1.3} pose={blend(OPEN, LIMP, cl(bow))} f={t > sorry - 0.3 ? 'sad' : 'flat'} a={bow * 20} ly={0.7} lx={0.4} />
            <Digi t={t} x={mix(2150, 1230, pr(t, th - 0.15, th + 0.35, eo))} y={1026} s={1.3} go={t < th + 0.3 ? 1 : 0} f="happy" read="37.0" lit={1} arms={t > wd(10, 'says', 2) ? [-88, -78, 118, -350] : undefined} lx={-0.4} />
            <Say t={t} a={sorry - 0.05} b={th} x={1040} y={800} dx={330} dy={-90} s={66} edge="#8f2456">
              Sorry!
            </Say>
          </Court>
        </Iris>
      )}
      {t >= sch && (
        <g>
          <Place id="school" v={v3} d={1}>
            <Duck t={t} x={118} y={404} s={0.5} wig lx={1} ly={0.5} />
            {(['mum', 'cold', 'warm'] as const).map((w, i) => (
              <Hand key={w} t={t} who={w} x={190 + i * 124} y={952 + i * 16} s={0.72} f={i === 0 ? 'calm' : 'laugh'} pose={OPEN} a={Math.sin(t * 8 + i) * 13} lx={1} />
            ))}
            <ellipse cx={700 + (t - sch) * 74} cy={1012} rx={130} ry={13} fill="#20304a" opacity=".22" />
            <WalkBoy t={t * 0.8} x={700 + (t - sch) * 74} y={1014} gh={700} />
            {(() => {
              const q = ((t - sch) * 0.6) % 1,
                x = 700 + (t - sch) * 74 + 150;
              return (
                <g opacity={Math.sin(q * Math.PI)} fill="#fff" stroke="#9db4c4" strokeWidth={4}>
                  <circle cx={x + q * 70} cy={460 - q * 34} r={18 + q * 16} />
                  <circle cx={x + 34 + q * 96} cy={446 - q * 50} r={11 + q * 10} />
                </g>
              );
            })()}
            <Digi t={t} x={1450} y={1000} s={1.18} f="joy" read="37.0" lit={1} bag arms={[-120, -330 + Math.sin(t * 9) * 26, 88, -78]} lx={-1} />
          </Place>
          <Big t={t} a={sch} b={rec} x={1370} y={170} s={180}>
            school.
          </Big>
          <Recap t={t} a={rec} rows={['A hand mostly notices change.', 'Temperature: how hot or cold a thing is.', 'A thermometer measures it with a number.', 'The unit is degree Celsius (°C).', 'Normal body temperature: about 37 °C.']} />
          {t > rec + 0.4 && (
            <g>
              <Hand t={t} who="warm" x={128} y={mix(1500, 1012, popIn(t, rec + 0.5, 0.5))} s={1.0} f="proud" pose={poses(t, [[0, OPEN], [rec + 2.6, POINT]])} lx={1} a={t < rec + 2.6 ? Math.sin(t * 7) * 6 : 0} />
              <Hand t={t} who="cold" x={1792} y={mix(1500, 1012, popIn(t, rec + 0.7, 0.5))} s={1.0} f="laugh" pose={poses(t, [[0, OPEN], [rec + 2.8, THUMB]])} lx={-1} a={t < rec + 2.8 ? Math.sin(t * 7 + 1) * 6 : 0} />
              <Duck t={t} x={1440} y={mix(-260, 176, popIn(t, rec + 1.0, 0.5))} s={0.8} wig lx={-0.6} ly={0.7} flip />
              <Digi t={t} x={1540} y={mix(1500, 930, popIn(t, rec + 1.3, 0.5))} s={0.86} f="joy" read="37.0" lit={1} lx={-0.8} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffb45a', 960, 420]},
  {C: S2, from: ['#8fdcf0', 960, 700]},
  {C: S3, k: 'zoom'},
  {C: S4, from: ['#ffb45a', 960, 560]},
  {C: S5, from: ['#6fd0ec', 960, 600]},
  {C: S6, k: 'cut'},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#ffc98f', 960, 560]},
  {C: S9, from: ['#ffffff', 960, 540]},
  {C: S10, from: ['#c8ffd9', 960, 560]},
];
