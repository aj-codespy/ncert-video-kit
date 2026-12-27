// "How Many People Make One Cupcake?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, L, LE, Layer, Motes, Place, Poof, Rays, Roll, Streaks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Big, Boss, Bubble, Capital, Card, Clock, Coin, CoinLine, Cricket, Cupcake, Cute, Flour, Head, Hook, ICING, INK, Labour, Land, Meter, Mixer, NAVY, Oven, Owner, PINK, Paint, Phone, Popcorn, Rainy, Seat, Shade, Shop, Small, Stalk, Stand, Strip, Sunny, Tech, Tiny, Twinkle, Van, Weed, Worker, at, lin, popIn, type Feel, type Job} from './cast';

type T = {t: number};
const GREEN = '#2f9a45',
  BLUE = '#2479d0',
  AMBER = '#e57a00';
const out = {stroke: INK, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
/** a new place slides over the old one, like the next picture on a film strip */
const Slide: React.FC<{t: number; a: number; dir?: 1 | -1; up?: boolean; children: any}> = ({t, a, dir = 1, up, children}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.34, eo),
    d = (1 - p) * dir,
    id = 'sl' + Math.round(a * 100);
  if (p >= 1) return <g>{children}</g>;
  return (
    <g transform={up ? `translate(0 ${d * 1120})` : `translate(${d * 1960} 0)`}>
      <clipPath id={id}>
        <rect width={1920} height={1080} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <rect x={up ? 0 : dir > 0 ? -30 : 1920} y={up ? (dir > 0 ? -30 : 1080) : 0} width={up ? 1920 : 30} height={up ? 30 : 1080} fill={PINK} />
    </g>
  );
};
const hop = (t: number, a: number, h: number, d = 0.5) => Math.sin(cl((t - a) / d) * Math.PI) * h;
/** something heavy drops in from above and squashes: [height above the floor, squash] */
const drop = (t: number, a: number, h = 900, d = 0.3): [number, number] => [t < a ? 3000 : (1 - pr(t, a, a + d, ei)) * h + (t > a + d ? hop(t, a + d, h * 0.045, 0.24) : 0), t > a + d ? 0.2 * Math.exp(-(t - a - d) * 7) * Math.cos((t - a - d) * 22) : 0];

/* ---- the cinema: its screen is at 495,265 to 1422,775 of the painting ---- */
const FAST = 'Wheat|Rain|Sunshine|Soil|Air|Farmer|Tractor|Miller|Mill|Driver|Van|Road|Baker|Whisk|Bowl|Spoon|Oven|Electrician|Lamp|Mixer|Paper cup|Sugar|Cherry|Cherry tree|Bee|Milk|Cow|Cow’s friend|Butter|Bank|Coins|Phone|Map|Shop|Door|Window|Table|Plate|Apron|One idea'.split('|');
const ROLE = 'growing|falling|shining|being mud|floating about|sowing|pulling|grinding|turning|driving|rolling|lying flat|baking|going round|holding it|stirring|being hot|wires|glowing|mixing|holding on|being sweet|on top|above the cherry|buzzing|pouring|thinking|helping the cow|melting|lending|hand in hand|ringing|knowing the way|standing still|opening|being clean|having legs|underneath|looking good|arriving'.split('|');
const Screen: React.FC<{children: any}> = ({children}) => (
  <g>
    <clipPath id="scr">
      <rect x={496} y={266} width={926} height={508} rx={6} />
    </clipPath>
    <g clipPath="url(#scr)">{children}</g>
  </g>
);
const SEATS: [number, number, number, string, number][] = [
  [350, 922, 29, '#5a3f4c', 1], [540, 922, 29, '#7a4e38', 0], [745, 922, 29, '#4a3040', 2], [1180, 922, 29, '#59b8f7', 0], [1370, 922, 29, '#6a4438', 1], [1570, 922, 29, '#4a3040', 0],
  [180, 960, 36, '#4a3040', 0], [760, 962, 36, '#6a4438', 2], [935, 962, 36, '#ff8ba6', 0], [1290, 962, 36, '#5a3f4c', 1], [1530, 962, 36, '#7a4e38', 2], [1740, 960, 36, '#ffd05a', 0],
];
const Hall: React.FC<{t: number; v: View; leave?: (i: number) => number; night?: number; children?: any}> = ({t, v, leave, night = 0, children}) => (
  <Place id="cinema" v={v} d={1}>
    {children}
    {night > 0 && (
      <g opacity={night}>
        <path d="M63 96L186 166V274L63 214Z M1857 96L1734 166V274L1857 214Z" fill="#4a63c8" />
        <circle cx={120} cy={176} r={17} fill="#fff6c0" />
        <circle cx={128} cy={170} r={14} fill="#4a63c8" />
        <Twinkle t={t} x={1750} y={150} w={90} h={70} n={5} r={9} />
        <Twinkle t={t} x={76} y={130} w={90} h={90} n={4} r={7} />
      </g>
    )}
    {[0, 1].map((row) => (
      <g key={row}>
        <clipPath id={'row' + row}>
          <rect x={-100} y={0} width={2200} height={row ? 996 : 946} />
        </clipPath>
        <g clipPath={`url(#row${row})`}>
          {SEATS.map(([x, y, r, c, k], i) => {
            if ((i < 6 ? 0 : 1) !== row) return null;
            const q = leave ? leave(i) : 0;
            return q >= 1 ? null : <Head key={i} x={x + sn(t, 3, rnd(i)) * 3 + q * (x < 960 ? -260 : 260)} y={y + q * 120 + sn(t, 1.9, rnd(i * 3)) * 2} r={r} c={c} k={k} />;
          })}
        </g>
      </g>
    ))}
  </Place>
);

/* 0  This cupcake will be gone in four bites. But if it had credits ... sitting here at midnight. */
const S0: React.FC<T> = ({t}) => {
  const cut = wd(0, 'But') - 0.08,
    end = wd(0, 'credits') - 0.1,
    late = wd(0, 'you') - 0.1,
    mid = wd(0, 'midnight');
  const p = pr(t, 0.3, 1.35, eio),
    S = Math.exp(mix(Math.log(15), Math.log(1.8), p)),
    cx = 960,
    cy = mix(540, 1000 - 230 * 1.8, p),
    w = Math.exp(mix(Math.log(1.45), Math.log(0.62), p));
  const fear = t > wd(0, 'four') - 0.4;
  const roll = t < end ? 0 : 90 * (t - end) + 330 * (t - end) ** 2 - (t > end + 1.6 ? 330 * (t - end - 1.6) ** 2 : 0);
  const v = t < late ? fly(t, [[cut, 960, 520, 1.6], [end, 960, 520, 1.55], [end + 1.3, 960, 560, 1.04]]) : knock(fly(t, [[late, 960, 600, 1.12], [mid - 0.4, 960, 600, 1.2], [LE(0) + 0.8, 960, 640, 1.32]]), t, mid, 16);
  const up = pr(t, wd(0, 'sitting'), wd(0, 'sitting') + 0.45, back);
  return (
    <g>
      <Paint />
      {t < cut + 0.02 ? (
        <g>
          <Place id="shop_blur" v={fly(t, [[0, 960, 560, 1.3], [cut, 900, 540, 1.12]])} d={1} />
          <Rays x={960} y={600} c="#fff6c8" o={0.4 * p} a={t * 8} />
          <Motes t={t} c="#fff" n={26} />
          <Stand x={960} y={985} s={1.5} />
          <Cupcake t={t} x={960 + (fear ? Math.sin(t * 50) * 3 : 0)} y={988} s={1.8} f={fear ? 'shock' : t > 1.9 ? 'worry' : 'proud'} lx={fear ? sn(t, 0.7) : 0} glow={0.5 * p} marks={[0, 1, 2, 3].map((i) => popIn(t, wd(0, 'in') + i * 0.16))} />
          {t < 1.75 && (
            <g opacity={1 - pr(t, 1.42, 1.72)}>
              <clipPath id="ice0">
                <path d={ICING} transform={`translate(${cx} ${cy}) scale(${S}) translate(0 230)`} />
              </clipPath>
              <g clipPath="url(#ice0)">
                <g transform={`translate(960 ${mix(540, cy - 40, p)}) scale(${w}) translate(-960 ${mix(-540, -640, p)})`}>
                  <Place id="cakeworld" v={fly(t, [[0, 700, 560, 1.05], [1.4, 1150, 520, 1.12]])} d={1}>
                    {[0, 1, 2].map((i) => (
                      <g key={i} transform={`translate(${520 + i * 150 + t * 330} ${800 - Math.abs(sn(t, 0.7, i * 0.3)) * 60 + i * 30})`}>
                        <circle r={36} fill={['#8fd9d0', '#ffd873', '#c3a8f2'][i]} stroke="#a8505f" strokeWidth={4} />
                        <circle cx={-11} cy={-13} r={9} fill="#fff" />
                      </g>
                    ))}
                  </Place>
                </g>
              </g>
              <path d={ICING} transform={`translate(${cx} ${cy}) scale(${S}) translate(0 230)`} fill="none" stroke="#8c2f55" strokeWidth={5} opacity={cl((3 - S) / 1)} />
            </g>
          )}
        </g>
      ) : (
        <g>
          <Hall t={t} v={v} night={pr(t, late + 0.8, mid)} leave={(i) => (t < late ? 0 : pr(t, late + 0.1 + ((i * 5) % 12) * 0.12, late + 0.6 + ((i * 5) % 12) * 0.12))}>
            <Screen>
              {t < end + 0.5 && (
                <g transform={`translate(0 ${-roll * 1.2})`}>
                  <Cupcake t={t} x={960} y={748} s={0.72} f="proud" glow={0.7} sq={0.04 * sn(t, 0.6)} />
                  <Txt x={620} y={540} s={78} c={PINK}>THE</Txt>
                  <Txt x={1300} y={540} s={78} c={PINK}>END</Txt>
                </g>
              )}
              {[...Array(12)].map((_, i) => {
                const H = 52,
                  k = Math.floor(roll / H) + i,
                  y = 800 + (i - 11) * H + 11 * H - (roll % H);
                const n = k - 0;
                if (t < end || y < 240 || n < 0) return null;
                const m = n - 0,
                  yy = 266 + i * H - (roll % H) + 26,
                  row = m - 10;
                return row < 0 ? null : (
                  <g key={i}>
                    <Txt x={945} y={yy} s={28} c="#c25a78" anchor="end">{ROLE[row % 40]}</Txt>
                    <Txt x={975} y={yy} s={32} c={NAVY} anchor="start">{FAST[row % 40]}</Txt>
                  </g>
                );
              })}
            </Screen>
          </Hall>
          {t > late - 0.1 && (
            <g>
              <g transform={`translate(${1610} ${mix(-330, 300, pr(t, late, late + 0.4, back))}) rotate(${sn(t, 1.6) * 3 + (t > mid ? Math.sin((t - mid) * 50) * 5 * Math.exp(-(t - mid) * 4) : 0)} 0 -300)`}>
                <path d="M0 -150V-900" stroke="#b57a1c" strokeWidth={12} />
                <Clock x={0} y={0} r={150} h={mix(8, 12, pr(t, late + 0.2, mid, lin))} />
              </g>
              {t > mid && [0, 1, 2].map((i) => <circle key={i} cx={1610} cy={300} r={190 + ((t - mid) * 260 + i * 60) % 180} fill="none" stroke="#ffd23a" strokeWidth={9} opacity={cl(1 - (((t - mid) * 260 + i * 60) % 180) / 180)} />)}
            </g>
          )}
          <Layer v={{cx: 960, cy: 540, z: mix(1.35, 1, pr(t, cut, end + 1.2)), r: 0}}>
            <Cupcake t={t} x={300} y={mix(1210, 900, up)} s={1.15} f={t > mid ? 'shock' : t > late + 0.9 ? 'sleepy' : 'calm'} lx={0} ly={0.2} a={t < late ? sn(t, 2.2) * 2 : t < mid ? sn(t, 2.6) * 5 : 0} />
            <Popcorn x={610} y={1090} s={1.25} full={t < late ? 1 : 1 - pr(t, late, mid - 0.3, lin)} />
            <Seat x={300} y={1010} w={470} />
          </Layer>
          {t > late && t < mid && <Twinkle t={t} x={560} y={300} w={760} h={420} n={6} r={14} c="#ffe27a" />}
        </g>
      )}
    </g>
  );
};

/* ---- the shop: her place is behind the long counter, whose back edge is at y 924 ---- */
const Behind: React.FC<{id: string; children: any}> = ({id, children}) => (
  <g>
    <clipPath id={id}>
      <path d="M-200 -200H2200V924H726L652 1030H-200Z" />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
/** a dust sheet over everything on the counter that is not for sale yet */
const Sheet: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d={`M742 1004Q748 930 762 850Q768 776 856 762Q930 760 958 838Q986 846 1024 852Q1100 858 1118 930Q1126 980 1140 ${1010 + sn(t, 2.2) * 3}Q1110 ${1024 + sn(t, 1.7) * 4} 1076 1012Q1036 1000 1000 ${1020 + sn(t, 2) * 4}Q960 1030 920 1010Q880 ${1000 + sn(t, 1.8) * 4} 836 1018Q790 1028 742 1004Z`} fill="url(#cPaper)" stroke="#8b86a8" strokeWidth={5} strokeLinejoin="round" />
    <path d="M856 766Q838 880 852 1006M958 840Q962 930 946 1010M1030 856Q1056 930 1050 1002M790 838Q782 930 790 1012" stroke="#c9c6de" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
// the two panes, less the chairs, table and vase that stand inside, in front of the glass
const PANES =
  'M508 338H802V702H508ZM822 338H1122V702H822Z' +
  'M737 703V685L751 663L769 652L777 657L775 672L762 703Z' +
  'M846 703L835 681L830 659L837 651L848 652L862 664L872 683L878 703Z' +
  'M901 703V694Q905 680 969 680V665L973 663L960 639L967 626L978 641L986 624L997 630L988 650L1000 643L988 663L992 668V680Q1055 680 1059 694V703Z' +
  'M1085 703L1090 681L1103 659L1118 651L1129 656L1133 667L1127 689L1123 703Z';
/** the street outside the window */
const Outside: React.FC<{id: string; children: any}> = ({id, children}) => (
  <g>
    <clipPath id={id}>
      <path d={PANES} clipRule="evenodd" />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      {children}
      <path d="M560 700L760 338H810L610 700ZM900 700L1100 338H1130L930 700Z" fill="#fff" opacity=".22" />
    </g>
  </g>
);

/* 1  It starts with an empty shop, and a woman with an idea ... Who has to help? */
const S1: React.FC<T> = ({t}) => {
  const woman = wd(1, 'woman') - 0.25,
    idea = wd(1, 'idea'),
    cal = wd(1, 'Tomorrow') - 0.12,
    opens = wd(1, 'opens'),
    win = wd(1, 'She') - 0.05,
    who = wd(1, 'Who') - 0.12;
  const v = fly(t, [[L(1) - 0.4, 1180, 760, 1.5], [L(1) + 0.9, 960, 560, 1.05], [woman, 1040, 550, 1.12], [idea + 0.1, 1260, 450, 1.32], [cal, 1270, 440, 1.36]]),
    vw = fly(t, [[win, 860, 500, 1.22], [wd(1, 'cupcake'), 770, 540, 1.5], [who, 780, 540, 1.56]]),
    vq = fly(t, [[who, 860, 580, 1.12], [LE(1) + 0.7, 1010, 570, 1.2]]);
  const [rise] = [pr(t, woman, woman + 0.5, back)];
  const flip = pr(t, cal + 0.55, cal + 1.0, eio),
    walk = (t - who) * 330;
  const hatX = kf(t, [[wd(1, 'one'), 1200], [wd(1, 'window') - 0.1, 870]]);
  return (
    <g>
      <Paint />
      {t < cal + 0.36 && (
        <g>
          <Place id="shop" v={v} d={1}>
            <g transform={`translate(0 ${sn(t, 3.4) * 10})`}>
              <path d={`M985 180V${mix(200, 470, pr(t, L(1) - 0.2, L(1) + 1.6, eio))}`} stroke="#8b86a8" strokeWidth={3} />
              <g transform={`translate(985 ${mix(200, 470, pr(t, L(1) - 0.2, L(1) + 1.6, eio))}) rotate(${sn(t, 1.3) * 10})`} fill="none" {...out} strokeWidth={4}>
                {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={d + '' + i} d={`M${d * 16} ${14 + i * 5}Q${d * 38} ${-8 + i * 12} ${d * 44} ${18 + i * 14}`} />))}
                <circle cy={22} r={25} fill="#c3a8f2" />
                <g transform="translate(0 19)"><Cute t={t} r={23} f={t > woman ? 'shock' : 'sleepy'} lx={0.8} /></g>
              </g>
            </g>
            <Behind id="b1">
              <Owner t={t} id="dream" x={1290} y={mix(1960, 1236, rise)} gh={880} mood={t > idea ? 'happy2' : 'calm'} lx={0.5} ly={t > idea ? -0.9 : -0.2} a={sn(t, 3) * 1.2} />
              <Boss t={t} x={1262 + sn(t, 3) * 4} y={372 - hop(t, idea, 34, 0.4)} s={0.95 * popIn(t, idea - 0.05)} on={pr(t, idea, idea + 0.15)} f="joy" l={[-62, -120]} r={[62, -120]} />
            </Behind>
            <Sheet t={t} />
            <Weed t={t} x={mix(1900, 1180, pr(t, L(1) - 0.5, woman + 0.2, (q) => 1 - (1 - q) ** 1.6)) + 90 * pr(t, woman + 0.2, idea, eo)} y={948} r={54} />
          </Place>
          <Motes t={t} n={40} c="#fff8d8" />
        </g>
      )}
      {t >= cal && t < win + 0.36 && (
        <Slide t={t} a={cal}>
          <Place id="shop_blur" v={fly(t, [[cal, 760, 540, 1.25], [win, 1000, 520, 1.4]])} d={1} />
          <Motes t={t} n={24} c="#fff" />
          <Owner t={t} id="present" x={500} y={1190 + (1 - pr(t, cal + 0.15, cal + 0.6, back)) * 700} gh={940} mood={t > opens ? 'laugh' : 'happy2'} lx={0.9} />
          <g transform={`translate(1290 560) rotate(${sn(t, 2.8) * 1.6})`}>
            <rect x={-304} y={-352} width={640} height={740} rx={30} fill="#4a3a78" opacity=".18" />
            <rect x={-320} y={-370} width={640} height={740} rx={30} fill="#fff" {...out} strokeWidth={7} />
            <path d="M-320 -240V-340Q-320 -370 -290 -370H290Q320 -370 320 -340V-240Z" fill="url(#cIce)" {...out} strokeWidth={7} />
            <Txt x={0} y={-278} s={74} c="#fff">TOMORROW</Txt>
            <rect x={-170} y={-170} width={340} height={300} rx={26} fill="#fff8e2" stroke={PINK} strokeWidth={8} strokeDasharray={t < opens ? '24 18' : undefined} strokeDashoffset={-t * 60} />
            <g transform="translate(0 116)">
              <Shop t={t} x={0} y={0} s={0.98 * popIn(t, cal + 1.05)} pop={popIn(t, cal + 1.05, 0.4)} f={t > opens ? 'happy' : 'calm'} />
            </g>
            <g transform={`translate(0 250) scale(${popIn(t, opens)}) rotate(-5)`}>
              <rect x={-190} y={-62} width={380} height={124} rx={24} fill={PINK} {...out} strokeWidth={7} />
              <Txt x={0} y={30} s={84}>OPEN!</Txt>
            </g>
            {flip < 1 && (
              <g transform={`translate(0 -240) scale(1 ${1 - flip}) skewX(${flip * 14})`}>
                <path d="M-320 0H320V580Q320 610 290 610H-290Q-320 610 -320 580Z" fill="url(#cPaper)" {...out} strokeWidth={7} />
                <rect x={-320} y={-130} width={640} height={130} fill="url(#cSky)" {...out} strokeWidth={7} />
                <Txt x={0} y={-38} s={74} c="#fff">TODAY</Txt>
                <Shop t={t} x={0} y={440} s={1.1} f="worry" lx={0} />
                <Txt x={0} y={550} s={62} c={NAVY}>closed</Txt>
              </g>
            )}
            {[-190, 0, 190].map((x) => <path key={x} d={`M${x} -352V-412`} {...out} strokeWidth={16} />)}
          </g>
          <Confetti t={t} a={opens} x={1290} y={740} n={34} v={1100} life={1.4} />
        </Slide>
      )}
      {t >= win && t < who + 0.36 && (
        <Slide t={t} a={win} dir={-1}>
          <Place id="shop" v={vw} d={1}>
            <Outside id="o1">
              <Small t={t} x={hatX} y={798 - Math.abs(Math.sin(hatX / 34)) * 9} s={1.02} lx={-0.9} ly={0.1} mood={t > wd(1, 'window') ? 'happy2' : 'calm'} />
            </Outside>
            <path d="M560 200L700 200L770 690H520Z" fill="#fff6c0" opacity={0.42 + 0.06 * sn(t, 1.6)} />
            <Stand x={640} y={636} s={0.62} />
            <g opacity={popIn(t, wd(1, 'one'))} transform="translate(640 634) scale(.56)">
              <path d={ICING + 'M-132 -152L-92 -4Q0 12 92 -4L132 -152'} fill="#fff" fillOpacity=".5" stroke={PINK} strokeWidth={9} strokeDasharray="22 16" strokeDashoffset={-t * 46} strokeLinecap="round" />
              <circle cx={2} cy={-414} r={32} fill="#fff" fillOpacity=".5" stroke={PINK} strokeWidth={9} strokeDasharray="22 16" strokeDashoffset={-t * 46} />
            </g>
            <Twinkle t={t} x={540} y={400} w={200} h={240} n={9} r={17} c="#fff" />
            <Sheet t={t} />
          </Place>
        </Slide>
      )}
      {t >= who && (
        <Slide t={t} a={who}>
          <Place id="shop" v={vq} d={1}>
            <Outside id="o2">
              <Small t={t} x={870} y={798} s={1.02} lx={cl((400 + walk - 870) / 200, -1, 1)} ly={-0.2} mood="happy2" />
            </Outside>
            <Stand x={640} y={636} s={0.62} />
            <Shade x={440 + walk} y={906} w={130} />
            <Owner t={t} id="walk" x={440 + walk} y={906 - Math.abs(sn(t, 0.62)) * 14} gh={650} a={sn(t, 0.62) * 2.4} mood="calm" />
            <Sheet t={t} />
          </Place>
          <Strip t={t} a={who + 0.15} b={99} x={1560} s={1.15} />
        </Slide>
      )}
    </g>
  );
};

/* 2  First, nature ... one name: land. Yes, even the rain. */
const S2: React.FC<T> = ({t}) => {
  const soil = wd(2, 'soil') - 0.12,
    rain = wd(2, 'rain') - 0.15,
    grow = wd(2, 'grew'),
    sun = wd(2, 'sunshine'),
    row = wd(2, 'In') - 0.05,
    share = wd(2, 'share'),
    land = wd(2, 'land'),
    yes = wd(2, 'Yes') - 0.08;
  const va = fly(t, [[L(2) - 0.4, 760, 560, 1.12], [soil, 820, 620, 1.22]]),
    vb = fly(t, [[soil, 760, 760, 1.25], [rain + 0.3, 760, 590, 1.02], [grow + 0.2, 760, 560, 1.0], [sun, 840, 300, 1.0], [row, 840, 290, 1.03]]),
    vc = knock(fly(t, [[row, 760, 560, 1.12], [share, 860, 580, 1.06], [land, 900, 560, 1.12], [yes, 900, 540, 1.04]]), t, land + 0.02, 22),
    vd = fly(t, [[yes, 1050, 420, 1.32], [LE(2) + 0.7, 960, 440, 1.2]]);
  const h = 640 * pr(t, grow - 0.05, grow + 0.95, back),
    one = pr(t, share, land - 0.25, eio);
  const seeds = [...Array(7)].map((_, i) => {
    const q = cl((t - L(2) - 0.25 - i * 0.09) / 0.7);
    return q <= 0 || q >= 1 ? null : <ellipse key={i} cx={mix(700, 860 + i * 70, q)} cy={mix(590, 1010, q * q) - Math.sin(q * Math.PI) * 170} rx={11} ry={16} fill="url(#cWheat)" stroke="#8a5a1c" strokeWidth={3} transform={`rotate(${q * 400} ${mix(700, 860 + i * 70, q)} ${mix(590, 1010, q * q) - Math.sin(q * Math.PI) * 170})`} />;
  });
  const [ld, lsq] = drop(t, land - 0.25, 800, 0.25);
  return (
    <g>
      <Paint />
      {t < soil + 0.02 && (
        <g>
          <Place id="wheatfield" v={va} d={1}>
            <Clouds t={t} y={130} n={3} c="#fff" o={0.55} v={40} />
            <Shade x={470} y={1036} w={130} />
            <Owner t={t} id="present" x={470} y={1036} gh={740} mood="happy2" lx={0.8} ly={0.3} a={sn(t, 1.4) * 1.5} />
            {seeds}
          </Place>
          <Big t={t} a={wd(2, 'nature') - 0.05} b={soil + 0.05} x={1030} y={150} s={165} c={GREEN}>NATURE</Big>
        </g>
      )}
      {t >= soil && t < row + 0.36 && (
        <g>
          <Place id="wheatfield" v={vb} d={0.5} />
          <Layer v={vb} d={0.6}>
            <Clouds t={t} y={60} n={4} c="#fff" o={0.6} v={50} />
          </Layer>
          <Layer v={vb}>
            {t > sun - 0.1 && <Sunny t={t} x={1215} y={210} r={140 * popIn(t, sun - 0.08, 0.45)} f="joy" />}
            <Rainy t={t} x={mix(1900, 760, pr(t, rain - 0.1, rain + 0.35, eo)) - 440 * pr(t, grow - 0.25, grow + 0.35)} y={mix(300, 210, pr(t, grow, grow + 0.8)) + sn(t, 1.9) * 8} s={1.35} f={t > grow + 0.1 && t < grow + 0.9 ? 'shock' : 'happy'} rain={t > rain + 0.3 ? 1 - pr(t, grow + 0.5, grow + 0.9) : 0} fall={430} lx={0.5} ly={0.5} />
            <path d={`M-900 752Q-500 728 -100 748T700 740T1500 752T2700 742V1900H-900Z`} fill="#8a5230" stroke="#5e3418" strokeWidth={7} />
            <path d="M-900 880Q-300 850 400 890T1600 870T2700 890V1900H-900Z" fill="#a4683c" />
            <path d="M-900 1040Q0 1000 900 1050T2700 1040V1900H-900Z" fill="#bb8050" />
            {[...Array(34)].map((_, i) => <ellipse key={i} cx={-120 + rnd(i * 3) * 2100} cy={800 + rnd(i * 5) * 330} rx={7 + rnd(i) * 16} ry={5 + rnd(i) * 9} fill={i % 3 ? '#c99a6a' : '#6e3f20'} />)}
            {[...Array(60)].map((_, i) => <path key={i} d={`M${-200 + i * 40} 752q${-10 + sn(t, 2, i * 0.07) * 7} -26 ${-16 + sn(t, 2, i * 0.07) * 12} -44M${-190 + i * 40} 752q6 -22 ${14 + sn(t, 2, i * 0.07) * 12} -36`} stroke={i % 2 ? '#7fce53' : '#4aa03f'} strokeWidth={8} fill="none" strokeLinecap="round" />)}
            <g transform={`translate(400 ${920 + sn(t, 1.2) * 6})`}>
              <Cute t={t} r={150 * popIn(t, soil + 0.1)} f={t > rain + 0.5 ? 'joy' : 'happy'} lx={0.8} ly={-0.6} ink="#4a2510" cheek="#ff9d7a" />
            </g>
            <g transform={`translate(${1130 + sn(t, 2.4) * 40} 940)`} fill="none" strokeLinecap="round">
              <path d={`M-70 0q20 ${-24 + sn(t, 0.6) * 14} 44 0t44 0t44 0`} stroke="#8c2f45" strokeWidth={30} />
              <path d={`M-70 0q20 ${-24 + sn(t, 0.6) * 14} 44 0t44 0t44 0`} stroke="#ff9aa8" strokeWidth={21} />
              <circle cx={60} cy={-6} r={4.5} fill={INK} />
            </g>
            {[0, 1, 2, 3, 4].map((i) => {
              const L0 = Math.min(150, h * 0.4);
              return <path key={i} d={`M760 790q${(i - 2) * 26} ${L0 * 0.4} ${(i - 2) * 44} ${L0 * (1 - Math.abs(i - 2) * 0.2)}`} stroke="#ffe9c0" strokeWidth={7} fill="none" strokeLinecap="round" opacity={h > 6 ? 1 : 0} />;
            })}
            <g transform={`translate(760 ${mix(560, 800, pr(t, soil - 0.05, soil + 0.3, ei))}) rotate(${sn(t, 0.9) * 10})`}>
              <ellipse rx={25} ry={36} fill="url(#cWheat)" stroke="#8a5a1c" strokeWidth={5} />
              <Cute t={t} r={21} f={t > grow - 0.2 ? 'joy' : 'calm'} ink="#6a3a10" />
            </g>
            {[-170, 150].map((d, i) => <Stalk key={i} t={t} x={760 + d} y={760} h={(h * (0.72 + rnd(i) * 0.2)) * cl((t - grow - 0.1 * i) * 3)} s={1.3} seed={i} />)}
            <Stalk t={t} x={760} y={766} h={h} s={2.1} seed={9} />
          </Layer>
        </g>
      )}
      {t >= row && t < yes + 0.36 && (
        <Slide t={t} a={row} up dir={-1}>
          <Place id="wheatfield" v={vc} d={1}>
            <Clouds t={t} y={120} n={3} c="#fff" o={0.5} v={36} />
            {one < 1 && (
              <g>
                <Sunny t={t} x={mix(420, 780, one)} y={mix(330, 560, one) - hop(t, wd(2, 'all'), 60)} r={mix(118, 60, one)} f={t > share ? 'shock' : 'joy'} hands={{l: [-180, 60 - hop(t, wd(2, 'all'), 110, 0.8)], r: [180, 60 - hop(t, wd(2, 'all'), 110, 0.8)]}} />
                <Rainy t={t} x={mix(1070, 830, one)} y={mix(330, 560, one) - hop(t, wd(2, 'nature') < t ? wd(2, "nature's") : 999, 60)} s={mix(1.3, 0.6, one)} f={t > share ? 'shock' : 'happy'} rain={0.9 * (1 - one)} fall={200} arms={hop(t, wd(2, "nature's"), 1, 0.8)} />
                <Land t={t} x={mix(780, 800, one)} y={990} s={mix(2.5, 1.7, one)} orbit={0} up={hop(t, wd(2, 'gifts'), 70)} f={t > share ? 'shock' : 'happy'} l={[-104, -90 - hop(t, wd(2, 'gifts'), 50, 0.8)]} r={[104, -90 - hop(t, wd(2, 'gifts'), 50, 0.8)]} />
              </g>
            )}
            <Puff t={t} a={land - 0.32} x={800} y={700} r={330} c="#fff" />
            <Rays x={800} y={760} c="#fffbd0" o={0.6 * pr(t, land, land + 0.3)} a={t * 10} />
            <Land t={t} x={800} y={1006} s={3} up={ld} sq={lsq} f="joy" />
            {[-1, 1].map((d) => <Poof key={d} t={t} a={land} x={800 + d * 230} y={1000} r={110} n={8} c="#ffe9b0" />)}
          </Place>
          <Big t={t} a={land - 0.02} x={770} y={240} s={300} c={GREEN}>LAND</Big>
        </Slide>
      )}
      {t >= yes && (
        <Slide t={t} a={yes}>
          <Place id="wheatfield" v={vd} d={0.8} />
          <g fill="none" opacity={0.75 * pr(t, yes + 0.4, yes + 1)}>
            {['#ff7f8f', '#ffb45a', '#ffe66a', '#8fe07a', '#7cc8ff', '#b99cf5'].map((c, i) => <path key={c} d={`M-100 ${1060}A${1000 - i * 34} ${900 - i * 34} 0 0 1 ${1760 - i * 34} 1080`} stroke={c} strokeWidth={35} transform={`translate(${i * 17} 0)`} />)}
          </g>
          <Rainy t={t} x={880 + sn(t, 0.42) * 5} y={430 - hop(t, wd(2, 'even'), 50)} s={2.35} f="cry" lx={0} ly={-0.4} rain={1} fall={620} arms={0.55} />
          <Sunny t={t} x={300} y={430} r={150} f="happy" lx={0.9} ly={0.1} hands={{l: [-230, 110], r: [260, 20 + sn(t, 0.9) * 14], inR: <g transform="rotate(16)"><path d={`M0 -8Q46 -44 92 -20Q${104 + sn(t, 0.7) * 6} 30 84 72Q40 50 -6 66Z`} fill="#fff" {...out} strokeWidth={5} /><path d="M18 10L70 4M18 32L70 28" stroke={PINK} strokeWidth={6} /></g>}} />
          <Land t={t} x={880} y={1066} s={1.75} orbit={0} f="joy" l={[-92, -140]} r={[92, -140]} />
          <Big t={t} a={wd(2, 'even') - 0.1} x={930} y={150} s={120} c={BLUE}>even the rain!</Big>
        </Slide>
      )}
      <Strip t={t} a={wd(2, 'nature')} b={99} />
    </g>
  );
};

/* ---- the four who work ---- */
const TEAM: Job[] = ['farmer', 'driver', 'baker', 'electrician'];
const THINK: any[] = [
  <Stalk key="0" t={0} x={0} y={44} h={74} s={0.62} />,
  <g key="1"><path d="M-54 22Q-30 -40 0 -8T54 -40" stroke={PINK} strokeWidth={10} strokeDasharray="3 17" fill="none" strokeLinecap="round" /><circle cx={-54} cy={24} r={11} fill={BLUE} {...out} strokeWidth={4} /><path d="M54 -36L38 -62A20 20 0 1 1 70 -62Z" fill={PINK} {...out} strokeWidth={4} /></g>,
  <Cupcake key="2" t={0} x={0} y={48} s={0.24} face={false} shadow={false} />,
  <g key="3" fill="none" {...out} strokeWidth={6}><path d="M-60 30H60V-46H26M-26 -46H-60V30" /><path d="M-26 -46L20 -66" stroke={PINK} strokeWidth={8} /><g transform="translate(0 40) scale(.9)"><Tiny t={0} /></g></g>,
];

/* 3  Next, people ... is called labour. */
const S3: React.FC<T> = ({t}) => {
  const people = wd(3, 'people') - 0.15,
    first = TEAM.map((j) => wd(3, j) - 0.14),
    walk = wd(3, 'The') - 0.05,
    hands = wd(3, 'hands'),
    heads = wd(3, 'heads'),
    lab = wd(3, 'labour');
  const x = (t - L(3)) * 260,
    va = fly(t, [[L(3) - 0.4, 960, 640, 1.3], [first[0] + 0.4, 900, 560, 1.08]]),
    vb = knock(fly(t, [[walk, 780, 520, 1.0], [hands, 780, 640, 1.16], [heads, 780, 520, 1.06], [lab - 0.2, 780, 540, 1.02], [LE(3) + 0.7, 790, 560, 1.07]]), t, lab + 0.05, 18);
  const handsUp = pr(t, hands - 0.15, hands + 0.15, back) * (1 - pr(t, heads - 0.1, heads + 0.1)),
    carry = pr(t, lab - 0.35, lab - 0.05, back);
  const hold = Math.max(handsUp, carry);
  const props: any[] = [
    <g key="0" transform="rotate(8)"><Stalk t={t} x={0} y={30} h={96} s={0.6} /></g>,
    <g key="1" fill="none" {...out}><circle r={30} strokeWidth={15} /><circle r={30} strokeWidth={7} stroke="#ff9db6" /><path d="M-28 0H28M0 0V28" strokeWidth={7} /></g>,
    <g key="2" transform="rotate(14)" {...out} strokeWidth={4}><rect x={-8} y={-14} width={16} height={28} rx={7} fill="#e9b84c" /><rect x={-13} y={-84} width={26} height={70} rx={10} fill="#f6d9a6" /><rect x={-8} y={-108} width={16} height={26} rx={7} fill="#e9b84c" /></g>,
    <g key="3" transform="translate(0 -6)"><Tiny t={t} s={0.95} /></g>,
  ];
  const panel = (i: number) => {
    const a = first[i],
      p = pr(t, a, a + 0.3, back),
      sway = sn(t, 1.1, i * 0.2);
    if (t < a) return null;
    const pts = `${i * 480 + (i ? 60 : -80)},-10 ${(i + 1) * 480 + (i < 3 ? 60 : 80)},-10 ${(i + 1) * 480 + (i < 3 ? -60 : 80)},1090 ${i * 480 + (i ? -60 : -80)},1090`;
    const push = pr(t, a, first[i] + 3, lin);
    const vp = (cx: number, cy: number, z: number): View => ({cx, cy: cy, z: z * (1 + push * 0.08), r: 0});
    return (
      <g key={i} transform={`translate(0 ${(1 - p) * (i % 2 ? 1150 : -1150)})`}>
        <clipPath id={'pan' + i}>
          <polygon points={pts} />
        </clipPath>
        <g clipPath={`url(#pan${i})`}>
          <g transform={`translate(${i * 480 - 720} 0)`}>
            {i === 0 && (
              <g>
                <Place id="wheatfield" v={vp(560, 600, 1.3)} d={1} />
                {[...Array(10)].map((_, k) => {
                  const q = (t * 1.5 + k / 10) % 1;
                  return <ellipse key={k} cx={1040 + q * 170} cy={700 - Math.sin(q * 2.2) * 120 + q * q * 380} rx={8} ry={12} fill="url(#cWheat)" stroke="#8a5a1c" strokeWidth={3} transform={`rotate(${k * 40} ${1040 + q * 170} ${700 - Math.sin(q * 2.2) * 120 + q * q * 380})`} />;
                })}
                <Worker t={t} job="farmer" x={920} y={1090} s={2.55} lx={0.5} ly={0.5} a={sway * 2} r={[62 + sway * 12, -150 - sway * 26]} l={[-46, -110]} inL={<g transform="translate(-4 22)"><path d="M-34 -20Q-44 40 0 44Q44 40 34 -20Z" fill="url(#cSack)" {...out} strokeWidth={4} /><ellipse cy={-20} rx={34} ry={10} fill="url(#cWheat)" {...out} strokeWidth={4} /></g>} seed={0} />
              </g>
            )}
            {i === 1 && (
              <g>
                <Roll id="road" x={t * 900} v={vp(960, 520, 1.25)} d={1} />
                <Streaks t={t} n={12} v={2600} o={0.5} y0={200} y1={900} h={7} />
                <g transform={`translate(0 ${sn(t, 0.32) * 5}) rotate(${sway * 1.6} 960 900)`}>
                  <Worker t={t} job="driver" x={945} y={1230} s={2.75} lx={0.9} l={[-10, -142]} r={[62, -138]} seed={1} />
                  <g transform={`translate(1022 880) rotate(${sway * 26}) scale(1 .92)`} fill="none" {...out}>
                    <circle r={104} strokeWidth={34} />
                    <circle r={104} strokeWidth={21} stroke="#ff9db6" />
                    <path d="M-100 0H100M0 0V100" strokeWidth={22} />
                    <circle r={26} fill={PINK} strokeWidth={7} />
                    {[-1, 1].map((d) => <circle key={d} cx={d * 98} cy={-34} r={31} fill="#d29a6c" strokeWidth={8} />)}
                  </g>
                  <path d="M640 1010Q960 950 1280 1010V1100H640Z" fill="url(#cPaper)" {...out} strokeWidth={7} />
                </g>
              </g>
            )}
            {i === 2 && (
              <g>
                <Place id="bakery" v={vp(620, 560, 1.3)} d={1} />
                <Worker t={t} job="baker" x={950} y={1118} s={2.6} ly={0.8} lx={0.2} l={[-26, -92 - Math.abs(sway) * 14]} r={[34, -92 - (1 - Math.abs(sway)) * 14]} seed={2} />
                <rect x={600} y={893} width={720} height={260} fill="#f3efe9" {...out} strokeWidth={6} />
                <ellipse cx={960} cy={896} rx={150 + Math.abs(sway) * 26} ry={52 - Math.abs(sway) * 10} fill="#fff0cd" {...out} strokeWidth={6} />
                <path d="M880 878Q940 850 1010 868" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />
                {[0, 1, 2, 3].map((k) => {
                  const q = (t * 0.8 + k / 4) % 1;
                  return <circle key={k} cx={820 + k * 95} cy={868 - q * 130} r={9 + q * 22} fill="#fff" opacity={(1 - q) * 0.85} />;
                })}
              </g>
            )}
            {i === 3 && (
              <g>
                <Place id="shop" v={vp(1330, 380, 1.42)} d={1} />
                <Worker t={t} job="electrician" x={900} y={1110} s={2.45} lx={0.7} ly={-0.8} r={[58, -262]} l={[-52, -120]} inR={<g transform={`translate(0 -12) rotate(${sway * 24})`}><Tiny t={t} s={0.95} on={t > a + 0.5 ? 1 : 0} /></g>} seed={3} />
                {t > a + 0.5 && <Twinkle t={t} x={980} y={360} w={150} h={150} n={7} r={26} c="#ffe27a" />}
              </g>
            )}
            <Card t={t} a={a + 0.12} x={960 + [-14, -20, -4, 16][i]} y={1000} s={i === 3 ? 48 : 54}>{TEAM[i]}</Card>
          </g>
        </g>
        <polygon points={pts} fill="none" stroke="#fff" strokeWidth={14} />
      </g>
    );
  };
  return (
    <g>
      <Paint />
      {t < first[3] + 0.4 && (
        <g>
          <Roll id="road" x={x} v={va} d={0.9} />
          <Layer v={va}>
            {[0, 1, 2, 3].map((i) => {
              const q = pr(t, people - 0.35 + i * 0.12, people + 0.35 + i * 0.12, eo);
              return <Worker key={i} t={t} job={TEAM[3 - i]} x={mix(-300, 250 + i * 270, q)} y={1024} s={2.0} go={1} seed={3 - i} mood="happy2" />;
            })}
            <Shade x={1380} y={1024} w={140} />
            <Owner t={t} id="walk" x={1380} y={1020 - Math.abs(sn(t, 1.05)) * 12} gh={700} a={sn(t, 1.05) * 2} mood="calm" />
          </Layer>
        </g>
      )}
      {t > first[0] && t < walk + 0.4 && <g>{[0, 1, 2, 3].map(panel)}</g>}
      {t >= walk && (
        <Slide t={t} a={walk} dir={-1}>
          <Roll id="road" x={x} v={vb} d={0.9} />
          <Layer v={vb}>
            {TEAM.map((job, i) => {
              const X = [150, 420, 950, 1220][i],
                l: P | undefined = hold > 0.02 ? [mix(-46, -72, hold), mix(-98, -272, hold)] : undefined,
                r: P | undefined = hold > 0.02 ? [mix(50, 72, hold), mix(-104, -272, hold)] : [50, -118];
              return (
                <g key={job}>
                  {handsUp > 0.05 && [-1, 1].map((d) => (
                    <g key={d} transform={`translate(${X + d * 72 * 1.85} ${1024 - 272 * 1.85}) scale(${handsUp})`}>
                      <circle r={58} fill="#fff6b0" opacity=".85" />
                      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-5} y={-86} width={10} height={24} rx={5} fill="#ffb32e" stroke="#c9720f" strokeWidth={2.5} transform={`rotate(${-70 + k * 35})`} />)}
                    </g>
                  ))}
                  <Worker t={t} job={job} x={X} y={1024} s={1.85} go={1} seed={i} l={l} r={r} inR={hold < 0.4 ? props[i] : i === 3 ? props[3] : undefined} mood={t > lab ? 'laugh' : 'happy2'} ly={hold > 0.5 ? -0.6 : 0} />
                  <Bubble x={X + 26} y={330 + sn(t, 2.1, i * 0.2) * 8} s={1.12 * popIn(t, heads - 0.1 + i * 0.07) * (1 - pr(t, lab - 0.35, lab - 0.12))}>{THINK[i]}</Bubble>
                </g>
              );
            })}
            <Labour t={t} x={685} y={1040} s={2.7 * popIn(t, lab - 0.2, 0.4)} up={hop(t, lab - 0.15, 160, 0.45)} f="joy" l={[-60, -156]} r={[62, -156]} go={0.6} />
          </Layer>
          <Big t={t} a={lab - 0.04} x={730} y={250} s={230} c={BLUE}>LABOUR</Big>
          <Strip t={t} a={wd(3, 'is')} b={99} />
        </Slide>
      )}
    </g>
  );
};

/** dust that rolls out along the floor when something lands */
const Puff: React.FC<{t: number; a: number; x: number; y: number; r: number; c?: string}> = ({t, a, x, y, r, c = '#fff8ea'}) => {
  const q = (t - a) / 0.5;
  if (q <= 0 || q >= 1) return null;
  return (
    <g>
      {[-1, 1].map((d) => [0, 1, 2, 3].map((i) => {
        const g = r * 0.2 * (1.15 - i * 0.2) * Math.sin(Math.min(1, q * 1.15 + 0.12) * Math.PI);
        return <ellipse key={d + '' + i} cx={x + d * (r * 0.45 + eo(q) * r * (0.35 + i * 0.27))} cy={y - g * 0.55 - eo(q) * i * 7} rx={Math.max(0, g * 1.15)} ry={Math.max(0, g)} fill={c} stroke="#d9c39a" strokeWidth={3.5} />;
      }))}
    </g>
  );
};

/** the big worktop in the bakery: its painted oven looks out of its window */
const lineUp = (t: number, a: number): {up: number; sq: number} => {
  const [up, sq] = drop(t, a, 1000, 0.28);
  return {up, sq};
};
const Jar: React.FC<{t: number; x: number; y: number; full: number; k?: number}> = ({t, x, y, full, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <Shade x={0} y={0} w={130} />
    {[...Array(9)].map((_, i) => (i / 9 < full ? <circle key={i} cx={-62 + (i % 3) * 62} cy={-42 - Math.floor(i / 3) * 56} r={33} fill="url(#cGold)" {...out} strokeWidth={4.5} /> : null))}
    <path d="M-104 -236Q-122 -200 -122 -160V-24Q-122 4 -92 4H92Q122 4 122 -24V-160Q122 -200 104 -236Z" fill="#dff4ff" fillOpacity=".42" {...out} strokeWidth={6} />
    <path d="M-96 -176V-50" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity=".85" />
    <rect x={-112} y={-262} width={224} height={30} rx={10} fill="url(#cIce)" {...out} strokeWidth={6} transform={`rotate(${-8 - sn(t, 0.7) * 5} -112 -240)`} />
    <rect x={-84} y={-140} width={168} height={62} rx={14} fill="#fff" {...out} strokeWidth={5} />
    <Txt x={0} y={-96} s={40} c={NAVY}>savings</Txt>
  </g>
);

/* 4  Then, the oven. The mixer. The shop itself. And the money ... That is capital. */
const S4: React.FC<T> = ({t}) => {
  const oven = wd(4, 'oven'),
    mixr = wd(4, 'mixer'),
    shop = wd(4, 'shop'),
    money = wd(4, 'And') - 0.05,
    saved = wd(4, 'saved'),
    bank = wd(4, 'borrowed') - 0.22,
    that = wd(4, 'That', 2) - 0.1,
    cap = wd(4, 'capital');
  const va = knock(knock(fly(t, [[L(4) - 0.4, 1500, 540, 1.5], [oven - 0.35, 1560, 560, 1.6], [oven + 0.1, 760, 600, 1.06], [shop, 800, 580, 1.0], [money, 800, 600, 1.06]]), t, oven + 0.1, 20), t, mixr + 0.1, 14),
    vb = fly(t, [[money, 620, 690, 1.24], [saved, 560, 700, 1.3], [bank, 760, 690, 1.24]]),
    vc = knock(fly(t, [[bank, 1280, 640, 1.3], [that, 1040, 600, 1.12], [cap, 960, 560, 1.04], [LE(4) + 0.7, 960, 560, 1.1]]), t, cap + 0.02, 22);
  const o = lineUp(t, oven - 0.16),
    m = lineUp(t, mixr - 0.16),
    pop = pr(t, shop - 0.1, shop + 0.4, back);
  const crew = (y: number, lx: number, feel: Feel) => (
    <g>
      {t > oven - 0.2 && <Oven t={t} x={300} y={y} s={1.72} up={t < money ? o.up : 0} sq={t < money ? o.sq : 0} f={feel} lx={lx} ly={0.4} heat={0.9} l={[-124, -60]} r={[124, -60 - hop(t, oven + 0.2, 100, 0.6)]} />}
      {t > mixr - 0.2 && <Mixer t={t} x={690} y={y} s={1.72} up={t < money ? m.up : 0} sq={t < money ? m.sq : 0} f={feel} lx={lx} />}
      {t > shop - 0.12 && <Shop t={t} x={1085} y={y} s={1.62} pop={t < money ? pop : 1} f={feel} lx={lx} up={hop(t, wd(4, 'itself'), 70, 0.45)} />}
    </g>
  );
  const loan = pr(t, wd(4, 'bank') - 0.1, wd(4, 'bank') + 0.5, eio);
  return (
    <g>
      <Paint />
      {t < money + 0.36 && (
        <g>
          <Place id="bakery" v={va} d={1}>
            {t < oven + 0.15 && (
              <g transform={`translate(1610 540)`}>
                <circle r={170} fill="#ffe9a0" opacity={0.5 + 0.2 * sn(t, 0.5)} />
                <Cute t={t} r={118 * popIn(t, L(4) - 0.2)} f={t > oven - 0.4 ? 'joy' : 'happy'} lx={-0.8} ly={0.2} />
              </g>
            )}
            {crew(1040, 0.4, 'proud')}
            <Puff t={t} a={oven + 0.12} x={300} y={1036} r={210} c="#fff" />
            <Puff t={t} a={mixr + 0.12} x={690} y={1036} r={180} c="#fff" />
            <Puff t={t} a={shop} x={1085} y={1036} r={230} c="#ffe3ea" />
          </Place>
          <Motes t={t} n={24} c="#fff" />
        </g>
      )}
      {t >= money && t < bank + 0.36 && (
        <Slide t={t} a={money}>
          <Place id="bakery" v={vb} d={1}>
            {crew(950, -0.6, 'happy')}
            <Jar t={t} x={220} y={1052} k={1.0} full={1 - 0.6 * pr(t, money + 0.2, bank, lin)} />
            <CoinLine t={t} x={330 + (t - money) * 300} y={1066} n={Math.min(8, 1 + Math.floor((t - money) * 300 / 146))} s={1.75} gap={104} f="joy" hop={(i) => Math.abs(sn(t, 0.56, i * 0.22)) * 22} />
          </Place>
          <Card t={t} a={saved - 0.05} b={bank + 0.1} x={1040} y={170} s={72} c={AMBER}>some saved</Card>
        </Slide>
      )}
      {t >= bank && (
        <Slide t={t} a={bank}>
          <Place id="bank" v={vc} d={1}>
            <Shade x={mix(900, 250, pr(t, that, that + 0.4))} y={1036} w={90} />
            <Owner t={t} id="nervous" x={mix(900, 250, pr(t, that, that + 0.4))} y={1036} gh={690} mood={t > wd(4, 'bank') + 0.4 ? 'happy2' : 'worry'} lx={0.8} ly={0.2} a={Math.sin(t * 24) * 0.5 * (1 - loan)} />
            {[0, 1, 2, 3, 4].map((i) => {
              const q = cl((t - bank - 0.1 - i * 0.13) / 0.95),
                X = mix(1640, 1090 - i * 0, q) + i * mix(20, 118, q),
                Y = q < 0.42 ? 752 + i * 4 : mix(760, 1040, eo((q - 0.42) / 0.58));
              return t > that + 0.3 ? null : <Coin key={i} t={t} x={X} y={Y} s={1.6} go={q > 0 && q < 1 ? 1 : 0} f="happy" flip lx={0.6} up={q > 0.4 && q < 1 ? Math.sin(((q - 0.4) / 0.6) * Math.PI) * 90 : 0} seed={i + 3} l={[-44, -44]} r={[44, -44]} />;
            })}
            {t < that + 0.25 && (
              <g transform={`translate(${mix(1560, 1270, loan)} ${mix(640, 560, loan) - Math.sin(loan * Math.PI) * 130}) rotate(${mix(20, -4, loan) + sn(t, 2) * 2}) scale(${popIn(t, bank + 0.2)})`}>
                <rect x={-128} y={-150} width={270} height={320} rx={12} fill="#4a3a78" opacity=".18" />
                <path d="M-135 -160H100L135 -125V160H-135Z" fill="url(#cPaper)" {...out} strokeWidth={6} />
                <Txt x={0} y={-84} s={60} c={BLUE}>LOAN</Txt>
                <Txt x={0} y={-22} s={34} c={NAVY}>pay it back</Txt>
                <Txt x={0} y={24} s={34} c={NAVY}>+ interest</Txt>
                <path d="M-84 104q18 -44 34 -8t34 -8t40 0t36 -6" stroke={PINK} strokeWidth={7} fill="none" strokeLinecap="round" />
              </g>
            )}
            {t > that && (
              <g>
                {([[Oven, 560, 1.45, 0], [Shop, 1500, 1.4, 0.12], [Mixer, 1130, 1.4, 0.24]] as [React.FC<any>, number, number, number][]).map(([C, X, k, dl], i) => {
                  const [u, sq] = drop(t, that + 0.05 + dl, 900, 0.26);
                  return <C key={i} t={t} x={X} y={[1010, 1000, 965][i]} s={k} up={u} sq={sq} f="joy" />;
                })}
                <CoinLine t={t} x={1290} y={1056} n={7} s={1.25} gap={132} go={0} f="joy" show={(i) => popIn(t, that + 0.35 + i * 0.05)} hop={(i) => Math.abs(sn(t, 0.7, i * 0.14)) * 26} />
                {(() => {
                  const [u, sq] = drop(t, cap - 0.25, 900, 0.25);
                  return <Capital t={t} x={850} y={1046} s={2.5} up={u} sq={sq} f="proud" l={[-86, -132]} r={[92, -130]} />;
                })()}
                <Puff t={t} a={cap} x={850} y={1040} r={240} c="#fff3c0" />
              </g>
            )}
          </Place>
          {t < that && <Card t={t} a={wd(4, 'borrowed') - 0.02} b={that} x={960} y={110} s={72} c={AMBER}>some borrowed</Card>}
          <Big t={t} a={cap - 0.04} x={960} y={230} s={240} c={AMBER}>CAPITAL</Big>
        </Slide>
      )}
      <Strip t={t} a={oven - 0.1} b={money - 0.1} />
    </g>
  );
};

/* ---- the map on the phone ---- */
const LONG: P[] = [[-110, 210], [-110, 110], [-20, 110], [-20, 190], [110, 190], [110, 60], [30, 60], [30, 0], [-110, 0], [-110, -90], [100, -90], [100, -190]],
  FASTER: P[] = [[-110, 210], [-60, 150], [60, -90], [100, -190]];
const along = (pts: P[], q: number): P => {
  const d = pts.slice(1).map((b, i) => Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]));
  let u = cl(q) * d.reduce((a, b) => a + b, 0);
  for (let i = 0; i < d.length; i++) {
    if (u <= d[i] || i === d.length - 1) return [mix(pts[i][0], pts[i + 1][0], cl(u / d[i])), mix(pts[i][1], pts[i + 1][1], cl(u / d[i]))];
    u -= d[i];
  }
  return pts[0];
};
const path = (p: P[]) => 'M' + p.map((q) => q.join(' ')).join('L');
const MapView: React.FC<{t: number; draw: number; slow: number; quick: number}> = ({t, draw, slow, quick}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <rect x={-170} y={-300} width={340} height={600} fill="#e9f6dc" />
    {[[-150, -270, 90, 60], [20, -270, 60, 90], [-70, -170, 110, 60], [-160, -60, 40, 40], [-60, -60, 60, 40], [60, -30, 100, 60], [-80, 30, 90, 60], [-160, 240, 130, 60], [20, 220, 130, 80], [130, -270, 60, 160]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={10} fill={['#cdeab2', '#ffe3ea', '#d9ecff', '#fff0c4'][i % 4]} />)}
    <path d="M-170 -140Q-60 -120 40 -150T180 -130" stroke="#9ad8f7" strokeWidth={30} fill="none" />
    <path d={path(LONG)} stroke="#fff" strokeWidth={24} fill="none" />
    <path d={path(FASTER)} stroke="#fff" strokeWidth={24} fill="none" />
    <path d={path(LONG)} stroke="#a9b3c6" strokeWidth={11} strokeDasharray="4 18" fill="none" />
    <path d={path(FASTER)} stroke={GREEN} strokeWidth={15} fill="none" pathLength={1} strokeDasharray={`${draw} 2`} />
    <circle cx={-110} cy={210} r={15} fill={BLUE} stroke="#fff" strokeWidth={5} />
    <g transform={`translate(100 -190) scale(${1 + 0.1 * Math.abs(sn(t, 0.9))})`}>
      <path d="M0 0L-24 -40A28 28 0 1 1 24 -40Z" fill={PINK} {...out} strokeWidth={5} />
      <circle cy={-54} r={10} fill="#fff" />
    </g>
    {[[LONG, slow, '#8492ab'], [FASTER, quick, PINK]].map(([p, q, c], i) => {
      const [x, y] = along(p as P[], q as number);
      return <g key={i} transform={`translate(${x} ${y})`}><circle r={18} fill={c as string} stroke="#fff" strokeWidth={5} /><path d="M-9 -5H3L9 1V6H-9Z" fill="#fff" /></g>;
    })}
  </g>
);

/* 5  And one quiet helper: technology ... A better oven bakes more, with the same power. */
const S5: React.FC<T> = ({t}) => {
  const phone = wd(5, 'A') - 0.06,
    race = wd(5, 'driver') + 0.14,
    road = wd(5, 'road'),
    kit = wd(5, 'A', 3) - 0.08,
    bakes = wd(5, 'bakes'),
    more = wd(5, 'more'),
    same = wd(5, 'same');
  const tech = wd(5, 'technology');
  const va = fly(t, [[L(5) - 0.4, 520, 330, 1.42], [wd(5, 'one'), 520, 340, 1.5], [wd(5, 'helper'), 560, 770, 1.55], [phone, 580, 780, 1.6]]),
    vb = fly(t, [[phone, 900, 560, 1.12], [race, 960, 540, 1.22]]),
    vr = knock(fly(t, [[race, 960, 640, 1.18], [road, 960, 560, 1.02], [kit, 960, 560, 1.05]]), t, road, 10),
    vk = knock(fly(t, [[kit, 1100, 620, 1.25], [bakes, 960, 580, 1.02], [LE(5) + 0.7, 960, 580, 1.05]]), t, more, 14);
  const wob = sn(t, 1.4) * 1.1;
  const quick = pr(t, race, road + 0.1, (q) => q * q * (3 - 2 * q)),
    slow = pr(t, race - 0.4, road + 3.4, lin);
  const tray = (x: number, n: number, a: number) => (
    <g>
      <rect x={x - 262} y={842} width={524} height={20} rx={8} fill="url(#cSteel)" {...out} strokeWidth={5} opacity={popIn(t, a) > 0 ? 1 : 0} />
      {[...Array(n)].map((_, i) => {
        const p = popIn(t, a + 0.04 + i * 0.035, 0.3),
          r = Math.floor(i / 6);
        return <Cupcake key={i} t={t} x={x - 205 + (i % 6) * 82} y={842 - r * 84 - hop(t, a + 0.04 + i * 0.035, 60, 0.35)} s={0.195 * p} f="happy" shadow={false} face={false} />;
      })}
    </g>
  );
  return (
    <g>
      <Paint />
      {t < phone + 0.36 && (
        <g>
          <Place id="road" v={va} d={1}>
            {/* everybody is on the ladder, hanging up the new sign */}
            <g transform={`rotate(${wob} 520 950)`}>
              <g {...out}>
                {[...Array(12)].map((_, i) => <path key={i} d={`M${462 + i * 2.6} ${905 - i * 58}H${590 - i * 2.6}`} strokeWidth={17} />)}
                {[...Array(12)].map((_, i) => <path key={i} d={`M${462 + i * 2.6} ${905 - i * 58}H${590 - i * 2.6}`} strokeWidth={8} stroke="#ffdf9a" />)}
                {[[448, 482], [604, 570]].map(([a, b]) => <g key={a}><path d={`M${a} 952L${b} 236`} strokeWidth={26} /><path d={`M${a} 952L${b} 236`} strokeWidth={16} stroke="#f0b95a" /></g>)}
              </g>
              <g transform={`translate(${650} ${230}) rotate(${sn(t, 1.4) * 5 - 6})`}>
                <rect x={-20} y={-66} width={330} height={126} rx={20} fill="#fff" {...out} strokeWidth={7} />
                <Cupcake t={t} x={52} y={44} s={0.19} face={false} shadow={false} />
                <Txt x={190} y={22} s={74} c={PINK}>CAFE</Txt>
              </g>
              <Labour t={t} x={526} y={266} s={1.15} f="happy" l={[-46, -120]} r={[96, -66]} lx={0.8} />
              <Capital t={t} x={526} y={492} s={1.1} f="happy" l={[-72, -110]} r={[66, -120]} ly={-0.7} />
              <Land t={t} x={526} y={724} s={1.15} f="happy" orbit={0} l={[-86, -96]} r={[86, -96]} ly={-0.7} />
            </g>
            <Tech t={t} x={700} y={958} s={1.75} f={t > tech ? 'proud' : 'calm'} lx={-0.6} ly={-0.6} l={[-68, -66]} r={[-64, -40]} wave={1} a={-5 + sn(t, 0.35) * 1} />
          </Place>
          <Card t={t} a={tech - 0.02} b={phone + 0.1} x={1590} y={620} s={84} c="#3d8f80">technology</Card>
          <Card t={t} a={wd(5, 'helper') - 0.05} b={phone + 0.1} x={1590} y={740} s={40}>a helper, not a fifth factor</Card>
        </g>
      )}
      {t >= phone && t < race + 0.36 && (
        <Slide t={t} a={phone}>
          <Place id="road" v={vb} d={1} />
          <Owner t={t} id="call" x={520} y={1290} gh={1120} mood="happy2" lx={0.9} a={sn(t, 0.9) * 1.4} />
          {(() => {
            const [hx, hy] = at('call', 520, 1290, 1120, 118, 196);
            return <g transform={`translate(${hx - 24} ${hy - 20}) rotate(-14)`}><rect x={-20} y={-58} width={40} height={96} rx={10} fill="url(#cMint)" {...out} strokeWidth={5} /></g>;
          })()}
          <Phone x={1360} y={560 + (1 - pr(t, phone + 0.05, phone + 0.45, back)) * 700} s={1.42} a={5 + sn(t, 1.9) * 2}>
            <MapView t={t} draw={pr(t, wd(5, 'finds') - 0.2, race + 0.2)} slow={0} quick={0} />
          </Phone>
        </Slide>
      )}
      {t >= race && t < kit + 0.36 && (
        <Slide t={t} a={race} dir={-1}>
          <Roll id="road" x={(t - race) * 1050} v={vr} d={0.95} />
          <Streaks t={t} n={16} v={3000} o={0.55} y0={260} y1={940} />
          <Layer v={vr}>
            <Van t={t} ghost x={mix(900, 330, pr(t, race, kit + 0.2, lin))} y={952} s={0.92} roll={t * 500} mood="worry" />
            <Van t={t} x={mix(-260, 1010, pr(t, race - 0.05, road + 0.1, eo))} y={1046} s={1.32} roll={t * 1300} mood="laugh" up={Math.abs(sn(t, 0.42)) * 9} a={-1.5} />
            {[0, 1, 2, 3].map((i) => {
              const q = (t * 2.2 + i / 4) % 1;
              return <circle key={i} cx={mix(-260, 1010, pr(t, race - 0.05, road + 0.1, eo)) - 320 - q * 170} cy={1026 - q * 46} r={13 + q * 34} fill="#fff" opacity={(1 - q) * 0.85} />;
            })}
          </Layer>
          <Phone x={1660} y={420} s={1.05} a={4 + sn(t, 2.1) * 1.5}>
            <MapView t={t} draw={1} slow={slow} quick={quick} />
          </Phone>
          <Big t={t} a={wd(5, 'faster') - 0.02} b={kit + 0.1} x={760} y={200} s={140} c={GREEN} r={-3}>faster road!</Big>
        </Slide>
      )}
      {t >= kit && (
        <Slide t={t} a={kit}>
          <Place id="bakery" v={vk} d={1}>
            {([[430, true, 6], [1420, false, 12]] as [number, boolean, number][]).map(([X, old, n], i) => {
              const open = pr(t, bakes - 0.1, bakes + 0.2, back);
              return (
                <g key={i}>
                  <Oven t={t} x={X} y={944} s={1.7} old={old} open={cl(open)} f={old ? (t > more ? 'shock' : 'calm') : t > more ? 'joy' : 'happy'} lx={old ? 0.8 : -0.6} heat={old ? 0.5 : 1} l={[-122, -70]} r={[122, -70]} />
                </g>
              );
            })}
            <Tech t={t} x={1345} y={538} s={1.05} f="proud" up={hop(t, more, 50)} wave={1} />
            {t > bakes && (
              <g transform="translate(0 206)">
                {tray(430, 6, bakes + 0.1)}
                {tray(1420, 12, more - 0.12)}
              </g>
            )}
            <g>
              <Meter t={t} x={840} y={600} s={1.35 * popIn(t, wd(5, 'with') - 0.1)} v={0.55} />
              <Meter t={t} x={1070} y={600} s={1.25 * popIn(t, wd(5, 'with') + 0.05)} v={0.55} />
            </g>
          </Place>
          <Big t={t} a={bakes + 0.25} x={430} y={215} s={190} c="#8a7a68">6</Big>
          <Big t={t} a={more} x={1700} y={215} s={230} c={PINK}>12</Big>
          <Card t={t} a={same - 0.1} x={956} y={740} s={56} c="#3d8f80">same power</Card>
        </Slide>
      )}
    </g>
  );
};

/* 6  Now, put it all in one room ... And wait. Nothing happens. */
const S6: React.FC<T> = ({t}) => {
  const room = wd(6, 'room'),
    wait = wd(6, 'wait'),
    near = wd(6, 'Nothing') + 0.25;
  const still = t > wait + 0.1;
  const tt = still ? wait + 0.1 : t; // the band has stopped, and so has everybody
  const go = (w: string) => wd(6, w) - 0.18;
  let v = fly(tt, [[L(6) - 0.4, 960, 560, 1.3], [room, 820, 560, 1.06], [go('technology') + 0.4, 800, 560, 1.03], [wait, 800, 560, 1.05]], still ? 0 : 1);
  ['Flour', 'oven', 'baker', 'money', 'technology'].forEach((w) => (v = knock(v, t, go(w) + 0.26, 13, 0.3)));
  const vn: View = {cx: 842, cy: 720, z: 1.42, r: 0};
  const it = (w: string) => {
    const [up, sq] = drop(t, go(w), 1000, 0.26);
    return {up, sq};
  };
  const look1 = pr(t, wd(6, 'happens') + 0.05, wd(6, 'happens') + 0.25),
    look2 = pr(t, wd(6, 'happens') + 0.55, wd(6, 'happens') + 0.75),
    look3 = pr(t, LE(6) + 0.2, LE(6) + 0.36);
  const feel: Feel = still ? 'flat' : 'happy';
  const row = (
    <g>
      <g opacity={0.5}>
        {[540, 735, 1190, 1390].map((x, i) => <path key={i} d={`M${x} 300L${380 + i * 240} 1010H${580 + i * 240}Z`} fill="#fffbe0" opacity={0.5 * pr(t, room, room + 0.3)} />)}
      </g>
      <Flour t={t} x={375} y={990} s={1.5} {...it('Flour')} f={still ? (look1 > 0.5 && t < LE(6) + 0.2 ? 'shock' : 'calm') : 'happy'} lx={mix(0, 0.9, look2) * (1 - look3)} ly={0} />
      <Oven t={t} x={660} y={990} s={1.48} {...it('oven')} f={still ? 'calm' : 'happy'} lx={mix(0, -1, look1) * (1 - look3)} heat={still ? 0 : 0.8} />
      <g>
        {t > go('baker') && <Worker t={t} job="baker" x={910} y={990 - it('baker').up} s={1.6} mood="calm" lx={still ? mix(0, 0.8, look2) * (1 - look3) : 0} r={still ? undefined : [52, -240]} seed={2} />}
      </g>
      <Coin t={t} x={1078} y={990} s={2} {...it('money')} f={feel} lx={still ? mix(0, -0.9, look2) * (1 - look3) : 0} />
      <Tech t={t} x={1232} y={990} s={1.3} {...it('technology')} f={still ? 'calm' : 'happy'} lx={still ? -0.8 * look1 * (1 - look3) : 0} wave={still ? 0 : 1} />
      {(['Flour', 'oven', 'baker', 'money', 'technology'] as const).map((w, i) => <Puff key={w} t={t} a={go(w) + 0.25} x={[375, 660, 910, 1078, 1232][i]} y={988} r={150} c={i ? '#fff3c8' : '#fff'} />)}
    </g>
  );
  const cx = kf(t, [[near - 0.6, 1500], [near - 0.1, 1240], [near + 0.35, 1240], [near + 0.7, 960], [LE(6) + 0.1, 960], [LE(6) + 0.4, 960]], lin),
    ch = Math.abs(Math.sin(cl((t - near + 0.6) / 1.3) * Math.PI * 3)) * 60;
  return (
    <g>
      <Paint />
      {t < near ? (
        <Place id="stage" v={v} d={1}>
          {t < go('Flour') + 0.1 && (
            <g transform={`translate(${mix(1330, 130, pr(t, L(6) - 0.4, go('Flour') + 0.1, lin))} 0)`}>
              <Shade x={0} y={1046} w={120} />
              <Owner t={t} id="walk" flip x={0} y={1044 - Math.abs(sn(t, 0.6)) * 12} gh={690} a={-2 + sn(t, 0.6) * 2} mood="calm" lx={0.5} />
            </g>
          )}
          {row}
          {t >= go('Flour') + 0.1 && (
            <g>
              <Shade x={130} y={1046} w={100} />
              <Owner t={t} id="wait" x={130} y={1046} gh={670} mood={still ? 'sly' : 'happy2'} lx={0.9} ly={still ? 0 : -0.5 * pr(t, room, go('Flour'))} a={still ? Math.abs(sn(t, 0.55)) * 0.8 : 0} sq={0.05 * Math.exp(-(t - go('Flour') - 0.1) * 9)} />
            </g>
          )}
          {still && <Cricket t={t} x={cx} y={1040 - ch} s={1.1} flip />}
        </Place>
      ) : (
        <Place id="stage" v={vn} d={1}>
          {row}
          <Cricket t={t} x={cx} y={1062 - ch} s={1.35} flip sing={t > LE(6) - 0.1 ? 1 : 0} />
        </Place>
      )}
      {still && [0, 1, 2].map((i) => <circle key={i} cx={560 + i * 330 + sn(t, 3, i * 0.3) * 40} cy={260 + ((t - wait) * 60 + i * 130) % 560} r={5} fill="#fff" />)}
      <Strip t={t} a={L(6) + 0.3} b={99} />
    </g>
  );
};

/* 7  Of course not ... Somebody has to bring them together, and take the risk that nobody will come. */
const S7: React.FC<T> = ({t}) => {
  const ph = wd(7, 'phoned'),
    ov = wd(7, 'An') - 0.08,
    idea = wd(7, 'idea'),
    some = wd(7, 'Somebody') - 0.08,
    bring = wd(7, 'bring') - 0.1,
    tog = wd(7, 'together'),
    risk = wd(7, 'and') + 0.35;
  const ring = t > L(7) + 0.5 ? Math.max(0, Math.sin(((t - L(7)) % 1.1) * 5.7)) : 0;
  const va = fly(t, [[L(7) - 0.4, 960, 600, 1.05], [wd(7, 'Flour'), 900, 660, 1.3], [ph, 960, 660, 1.36], [ov, 990, 650, 1.3]]),
    vb = knock(fly(t, [[ov, 760, 620, 1.35], [idea - 0.1, 760, 600, 1.45], [idea + 0.5, 960, 580, 1.2], [some, 960, 580, 1.22]]), t, ov + 0.6, 6, 1.2),
    vc = knock(fly(t, [[some, 960, 600, 1.3], [bring, 960, 580, 1.1], [tog, 960, 560, 1.0], [risk, 960, 560, 1.06]]), t, tog, 18),
    vd = fly(t, [[risk, 1180, 560, 1.12], [wd(7, 'nobody'), 1080, 540, 1.24], [LE(7) + 0.6, 1080, 606, 1.3]]);
  const press = pr(t, ov + 0.4, idea - 0.1, lin),
    shake = t < idea ? Math.sin(t * 60) * 5 * press : 0;
  const fall = cl((t - idea - 0.25) / 0.55);
  /* everything flies to its place around her */
  const spot = (i: number): P => {
    const q = pr(t, bring + 0.08 + i * 0.07, tog + 0.05 + i * 0.03, eio),
      from: P = [[-200, 700], [2150, 600], [-260, 1000], [2200, 1000], [960, -300], [300, -300]][i] as P,
      to: P = [[330, 1010], [1600, 1010], [600, 1020], [1335, 1020], [1130, 1050], [780, 1050]][i] as P;
    return [mix(from[0], to[0], q), mix(from[1], to[1], q) - Math.sin(q * Math.PI) * 190];
  };
  const spin = (i: number) => (1 - pr(t, bring + 0.08 + i * 0.07, tog + 0.05 + i * 0.03, eo)) * (i % 2 ? 260 : -260);
  const tower = [0, 1, 2, 3];
  return (
    <g>
      <Paint />
      {t < ov + 0.36 && (
        <Place id="stage" v={va} d={1}>
          <Flour t={t} x={610} y={1000} s={2.5} f={t > ph + 0.45 ? 'worry' : ring > 0.3 ? 'shock' : 'calm'} lx={0.95} ly={0.1} a={t > ph ? 6 * pr(t, ph, ph + 0.3, back) : 0} l={[-88, -60]} r={[mix(88, 122, pr(t, ph - 0.2, ph + 0.1)), mix(-60, -74, pr(t, ph - 0.2, ph + 0.1))]} />
          <g transform="translate(1130 1000)">
            <Shade x={0} y={0} w={120} />
            <path d="M-92 -150L-74 0M92 -150L74 0" {...out} strokeWidth={22} />
            <path d="M-92 -150L-74 0M92 -150L74 0" {...out} strokeWidth={12} stroke="#f0b95a" />
            <rect x={-130} y={-172} width={260} height={30} rx={12} fill="#ffdf9a" {...out} strokeWidth={6} />
            <g transform={`translate(${ring * Math.sin(t * 70) * 7} -172) rotate(${ring * Math.sin(t * 64) * 6})`}>
              <path d="M-86 0Q-80 -76 -44 -84H44Q80 -76 86 0Z" fill="url(#cIce)" {...out} strokeWidth={6} />
              <circle cy={-36} r={27} fill="#fff" {...out} strokeWidth={5} />
              {[...Array(8)].map((_, i) => <circle key={i} cx={Math.cos(i * 0.785) * 17} cy={-36 + Math.sin(i * 0.785) * 17} r={3.6} fill={NAVY} />)}
              <g transform={`translate(0 ${-92 - ring * 16}) rotate(${ring * Math.sin(t * 50) * 8})`}>
                <path d="M-96 -2Q-104 -46 -58 -46H58Q104 -46 96 -2Q74 10 56 -4Q50 -18 0 -18Q-50 -18 -56 -4Q-74 10 -96 -2Z" fill={PINK} {...out} strokeWidth={6} />
              </g>
            </g>
            {ring > 0.05 && [-1, 1].map((d) => [0, 1].map((i) => <path key={d + '' + i} d={`M${d * (150 + i * 40)} ${-330 - i * 20}q${d * 34} 70 0 ${140 + i * 40}`} stroke={AMBER} strokeWidth={13} fill="none" strokeLinecap="round" opacity={ring} />))}
          </g>
          {ring > 0.2 && <Txt x={1130} y={620} s={56} c={PINK} o={ring}>ring ring!</Txt>}
          {t > ph && [0, 1, 2, 3, 4].map((i) => {
            const q = (t * 1.1 + i / 5) % 1;
            return <circle key={i} cx={890 + q * 90 + i * 8} cy={800 - q * 90} r={8 + q * 26} fill="#fff" opacity={(1 - q) * 0.9} />;
          })}
          <Worker t={t} job="baker" x={1470} y={1000 + (1 - pr(t, wd(7, 'baker') - 0.3, wd(7, 'baker') + 0.05, back)) * 900} s={1.7} flip mood="worry" lx={0.8} ly={0.4} l={[-44, -98]} r={[40, -170]} inR={<g><rect x={-12} y={-30} width={24} height={44} rx={7} fill="url(#cMint)" {...out} strokeWidth={4} /></g>} seed={2} />
        </Place>
      )}
      {t >= ov && t < some + 0.36 && (
        <Slide t={t} a={ov}>
          <Place id="stage" v={vb} d={1}>
            <g transform={`translate(${shake} 0)`}>
              {press > 0 && t < idea + 0.2 && [-1, 1].map((d) => [0, 1, 2].map((i) => {
                const q = (t * 1.8 + i / 3) % 1;
                return <circle key={d + '' + i} cx={700 + d * (250 + q * 130)} cy={560 - q * 110} r={14 + q * 42} fill="#fff" opacity={(1 - q) * press} />;
              }))}
              <Oven t={t} x={700} y={1010} s={2.4 * (1 + press * 0.05 * (t < idea ? 1 : 0))} f={t < ov + 0.35 ? 'calm' : t < idea ? 'strain' : t < idea + 0.35 ? 'shock' : 'worry'} heat={t < idea ? 0.5 + press : 0.2} lx={0} ly={t > idea ? -0.8 : 0} l={[-104, -96]} r={[104, -96]} />
              <ellipse cx={700} cy={560} rx={210} ry={90} fill="#ff6a55" opacity={0.28 * press * (t < idea ? 1 : 0)} />
            </g>
            {t > idea && fall < 1 && (
              <g transform={`translate(${700 + fall * 70} ${400 - hop(t, idea, 90, 0.35) + fall * fall * 560}) rotate(${fall * 200})`}>
                <Tiny t={t} s={1.9} on={t < idea + 0.25 ? 1 : 0} />
              </g>
            )}
            <Card t={t} a={idea + 0.02} b={some + 0.1} x={450} y={390} s={44} r={-6}>ding.</Card>
            {t > idea + 0.3 && (
              <g>
                <Shade x={1300} y={1010} w={110} />
                <Owner t={t} id="dream" x={1300} y={1010 + (1 - pr(t, idea + 0.3, idea + 0.7, back)) * 1000} gh={760} mood="happy2" lx={0.4} ly={-0.8} />
              </g>
            )}
          </Place>
        </Slide>
      )}
      {t >= some && t < risk + 0.36 && (
        <Slide t={t} a={some} up>
          <Place id="stage" v={vc} d={1} />
          <g opacity={pr(t, tog - 0.1, tog + 0.2)}>
            <Place id="stage_lit" v={vc} d={1} />
          </g>
          <Rays x={960} y={560} c="#fff8c8" o={0.5 * pr(t, tog, tog + 0.2)} a={t * 9} />
          <Place id="stage" v={vc} d={1} op={0}>
            {t > bring && (
              <g>
                <g transform={`rotate(${spin(1)} ${spot(1)[0]} ${spot(1)[1] - 150})`}><Oven t={t} x={spot(1)[0]} y={spot(1)[1]} s={1.45} f={t > tog ? 'joy' : 'shock'} heat={1} l={[-122, -150]} r={[122, -150]} /></g>
                <g transform={`rotate(${spin(0)} ${spot(0)[0]} ${spot(0)[1] - 150})`}><Flour t={t} x={spot(0)[0]} y={spot(0)[1]} s={1.6} f={t > tog ? 'joy' : 'shock'} l={[-92, -150]} r={[92, -150]} /></g>
                <g transform={`rotate(${spin(2)} ${spot(2)[0]} ${spot(2)[1] - 150})`}><Worker t={t} job="baker" x={spot(2)[0]} y={spot(2)[1]} s={1.55} mood={t > tog ? 'laugh' : 'shock'} l={[-66, -262]} r={[66, -262]} seed={2} /></g>
                <g transform={`rotate(${spin(3)} ${spot(3)[0]} ${spot(3)[1] - 150})`}><Worker t={t} job="farmer" x={spot(3)[0]} y={spot(3)[1]} s={1.5} mood={t > tog ? 'laugh' : 'shock'} l={[-66, -262]} r={[66, -262]} flip seed={0} /></g>
              </g>
            )}
            <Shade x={960} y={1016} w={120} />
            {t < tog - 0.05 ? (
              <Owner t={t} id="call" x={960} y={1016} gh={800} mood="happy2" lx={0.9} a={sn(t, 0.8) * 1.5} />
            ) : (
              <Owner t={t} id="cheer" x={960} y={1000 - Math.abs(Math.sin(((t - tog) / 0.55) * Math.PI)) * 70} gh={800} mood="laugh" a={sn(t, 1.1) * 3} />
            )}
            {t > bring && (
              <g>
                <g transform={`rotate(${spin(4)} ${spot(4)[0]} ${spot(4)[1] - 60})`}><Coin t={t} x={spot(4)[0] + 60} y={spot(4)[1]} s={1.9} f="joy" l={[-46, -70]} r={[46, -70]} /></g>
                <g transform={`rotate(${spin(5)} ${spot(5)[0]} ${spot(5)[1] - 60})`}><Tech t={t} x={spot(5)[0]} y={spot(5)[1]} s={1.15} f="joy" l={[-60, -100]} r={[60, -100]} wave={1} /></g>
              </g>
            )}
          </Place>
          {t > some && t < bring + 0.2 && <Boss t={t} x={520} y={mix(560, 600, pr(t, some, bring)) + sn(t, 0.7) * 10} s={1.75 * popIn(t, some + 0.05)} f="joy" l={[-62, -120]} r={[62, -120]} />}
          <Confetti t={t} a={tog} x={960} y={420} n={60} v={1500} life={1.6} />
        </Slide>
      )}
      {t >= risk && (
        <Slide t={t} a={risk}>
          <Place id="shop" v={vd} d={1}>
            <Outside id="o7">
              <Weed t={t} x={mix(1180, 440, pr(t, risk + 0.5, LE(7) + 0.3, lin))} y={640} r={40} />
            </Outside>
            <Behind id="b7">
              <Owner t={t} id="nervous" x={1300} y={1236} gh={880} mood="worry" lx={mix(0.2, -0.95, pr(t, wd(7, 'nobody') - 0.2, wd(7, 'nobody')))} ly={0.1} a={Math.sin(t * 26) * 0.5} />
              <Boss t={t} x={1296 + Math.sin(t * 26) * 1.5} y={376} s={0.72} on={0.65 + 0.35 * Math.sign(sn(t, 0.55, 0.1))} f="worry" lx={-0.8} />
            </Behind>
            <Stand x={1530} y={902} s={0.8} />
            <Cupcake t={t} x={1530} y={900} s={0.62} f="worry" lx={-0.9} />
            {/* the coins that could be lost: a tower on the edge */}
            <g transform={`rotate(${sn(t, 1.25) * (3 + 4 * pr(t, wd(7, 'risk'), LE(7)))} 1180 1000)`}>
              {tower.map((i) => <Coin key={i} t={t} x={1180 + sn(t, 1.25, i * 0.05) * i * 7} y={984 - i * 92} s={1.18} f={i === 3 ? 'shock' : 'worry'} lx={-0.6} l={[-46, -46 - 10 * sn(t, 0.4, i * 0.3)]} r={[46, -46 + 10 * sn(t, 0.4, i * 0.3)]} seed={i + 30} />)}
            </g>
          </Place>
          <Big t={t} a={wd(7, 'risk') - 0.04} b={wd(7, 'nobody') + 0.2} x={640} y={250} s={210} c={PINK} r={-4}>RISK</Big>
        </Slide>
      )}
      <Strip t={t} a={L(7) - 1} b={L(7) + 1.1} />
    </g>
  );
};

/** the outline of a cupcake that is not there */
const NoCupcake: React.FC<{t: number; a: number; x: number; y: number; s: number}> = ({t, a, x, y, s}) =>
  t < a ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * popIn(t, a)})`} fill="none" stroke="#8c6a9c" strokeWidth={9} strokeDasharray="24 20" strokeDashoffset={-t * 40} strokeLinecap="round" strokeLinejoin="round">
      <path d={ICING} fill="#fff" fillOpacity={0.35} />
      <path d="M-116 -168L-82 0H82L116 -168" fill="#fff" fillOpacity={0.35} />
    </g>
  );

/* 8  It is called entrepreneurship ... Those are the four factors of production. Lose just one, and there is no cupcake. */
const S8: React.FC<T> = ({t}) => {
  const ent = wd(8, 'entrepreneurship'),
    so = wd(8, 'So') - 0.12,
    lose = wd(8, 'Lose'),
    one = wd(8, 'one') - 0.04,
    not = wd(8, 'Not') - 0.12;
  const va = knock(fly(t, [[L(8) - 0.4, 760, 620, 1.35], [ent, 900, 560, 1.12], [so, 940, 550, 1.06]]), t, ent, 14);
  let vb = fly(t, [[so, 820, 760, 1.42], [wd(8, 'capital'), 820, 640, 1.16], [wd(8, 'Those'), 860, 575, 1.02], [lose, 860, 590, 1.08], [one, 900, 600, 1.1], [not, 860, 640, 1.18]]);
  const W = ['land', 'labour', 'capital'],
    H = [172, 196, 214],
    C = [Land, Labour, Capital] as React.FC<any>[],
    base = 1016,
    TX = 760;
  W.forEach((w) => (vb = knock(vb, t, wd(8, w), 9, 0.25)));
  vb = knock(vb, t, one, 20);
  const vc = fly(t, [[not, 960, 600, 1.12], [wd(8, 'No', 2), 960, 600, 1.2], [LE(8) + 0.7, 960, 590, 1.26]]);
  const land = (w: string, h: number) => {
    const a = wd(8, w) - 0.2,
      [u, sq] = drop(t, a, 800, 0.24);
    return {u: u + h, sq};
  };
  const q = cl((t - one - 0.05) / 0.75), // the tower comes down
    yank = eo(cl((t - one) / 0.45));
  const bossIn = popIn(t, wd(8, 'entrepreneurship', 2) - 0.12),
    push = sn(t, 0.55);
  const small = t < wd(8, 'smaller') ? 0 : pr(t, wd(8, 'smaller') - 0.1, wd(8, 'smaller') + 0.4, eo),
    away = pr(t, wd(8, 'No', 2) - 0.08, wd(8, 'No', 2) + 0.3, ei);
  return (
    <g>
      <Paint />
      {t < so + 0.36 && (
        <g>
          <Place id="stage_lit" v={va} d={1}>
            <Shade x={400} y={1026} w={120} />
            <Owner t={t} id="present" x={400} y={1030} gh={715} mood="happy2" lx={0.9} ly={-0.2} sq={0.05 * Math.exp(-(t - L(8) + 0.3) * 8)} a={sn(t, 1.6) * 0.8} />
            {(() => {
              const b = pr(t, ent + 0.7, ent + 1.0, eio) * (1 - pr(t, ent + 1.25, ent + 1.55, eio));
              const [u, sq] = drop(t, ent - 0.3, 700, 0.28);
              return <Boss t={t} x={1010} y={1010} s={3.0} up={u} sq={sq} a={b * 16} f={b > 0.4 ? 'happy' : 'joy'} l={[mix(-66, -20, b), mix(-120, -60, b)]} r={[70, -124]} />;
            })()}
            <Puff t={t} a={ent} x={1010} y={1010} r={260} />
          </Place>
          <Confetti t={t} a={ent} x={1040} y={420} n={34} v={1000} life={1.5} />
          <Big t={t} a={ent - 0.04} b={so + 0.1} x={760} y={150} s={122}>ENTREPRENEURSHIP</Big>
        </g>
      )}
      {t >= so && t < not + 0.36 && (
        <Slide t={t} a={so}>
          <Place id="bakery" v={vb} d={1}>
            {W.map((w, i) => {
              const h = H.slice(0, i).reduce((a, b) => a + b, 0),
                {u, sq} = land(w, h),
                lean = t > lose ? 0 : sn(t, 1.7) * (i + 1) * 3;
              const isGone = i === 1;
              const X = isGone ? TX + yank * 1500 : TX + lean + (i === 2 ? q * 150 : -q * 46),
                U = isGone ? u + Math.sin(yank * Math.PI) * 70 : i === 2 ? mix(u, 0, ei(cl(q * 1.25))) + hop(t, one + 0.66, 40, 0.25) : u;
              return <g key={w} transform={`rotate(${i === 2 ? q * 74 : isGone ? yank * 40 : 0} ${X} ${base - U - 80})`}>{React.createElement(C[i], {t, x: X, y: base, s: 1.36, up: U, sq, f: t > one ? (isGone ? 'shock' : 'worry') : 'happy', lx: t > lose && !isGone ? 0.6 : 0, l: i === 2 ? [-88, -118] : [-86, -70], r: i === 2 ? [88, -118] : [86, -70]})}</g>;
            })}
            {W.map((w, i) => <Puff key={w} t={t} a={wd(8, w) + 0.02} x={TX} y={base - H.slice(0, i).reduce((a, b) => a + b, 0)} r={170} />)}
            {t > wd(8, 'Those') - 0.3 && q < 1 && (() => {
              const [u, sq] = drop(t, wd(8, 'Those') - 0.25, 700, 0.26);
              return <Cupcake t={t} x={TX + sn(t, 1.7) * (t > lose ? 0 : 11) - q * 330} y={base - 580 - u + (q > 0 ? -Math.sin(q * 2.4) * 120 + q * q * 560 : 0)} s={0.5} sq={sq} a={-q * 150} f={t > one ? 'shock' : 'proud'} glow={t > one ? 0 : 0.6} shadow={false} />;
            })()}
            {q >= 1 && <Puff t={t} a={one + 0.8} x={TX - 330} y={base} r={260} />}
            <NoCupcake t={t} a={wd(8, 'no') - 0.05} x={TX - 330} y={base} s={0.86} />
            {t > wd(8, 'cupcake') - 0.05 && (
              <g transform={`translate(${TX - 330} ${base - 200}) scale(${popIn(t, wd(8, 'cupcake') - 0.05)}) rotate(-8)`} strokeLinecap="round">
                <path d="M-120 -120L120 120M120 -120L-120 120" stroke="#fff" strokeWidth={52} />
                <path d="M-120 -120L120 120M120 -120L-120 120" stroke={PINK} strokeWidth={30} />
              </g>
            )}
            {/* the fourth one stands on a box and keeps it all together */}
            {bossIn > 0 && (
              <g>
                <Shade x={1090} y={1020} w={130} />
                <rect x={990} y={1020 - 150 * bossIn} width={200} height={150 * bossIn} rx={12} fill="url(#cButter)" {...out} strokeWidth={7} />
                <path d={`M990 ${1020 - 100 * bossIn}H1190M990 ${1020 - 50 * bossIn}H1190`} {...out} strokeWidth={5} />
                <Boss t={t} x={1090} y={1020 - 150 * bossIn} s={1.6 * bossIn} f={t > one ? 'shock' : 'strain'} lx={-0.8} ly={t > one ? 0.4 : -0.2} a={t > one ? 0 : -4 + push * 2} l={t > one ? [-60, -140] : [-116 + push * 4, -92]} r={t > one ? [60, -140] : [40, -40]} />
              </g>
            )}
            {t > lose - 0.1 && t < one + 0.5 && <Hook x={t < one ? mix(2100, TX + 96, pr(t, lose - 0.1, one, eo)) : TX + 96 + yank * 1500} y={base - 172 - 100} />}
          </Place>
          {t < one && (
            <g>
              <Card t={t} a={wd(8, 'land') - 0.02} b={lose} x={330} y={920} s={56} c={GREEN}>LAND</Card>
              <Card t={t} a={wd(8, 'labour') - 0.02} b={lose + 0.03} x={330} y={740} s={56} c={BLUE}>LABOUR</Card>
              <Card t={t} a={wd(8, 'capital') - 0.02} b={lose + 0.06} x={330} y={545} s={56} c={AMBER}>CAPITAL</Card>
              <Card t={t} a={wd(8, 'entrepreneurship', 2) - 0.02} b={lose + 0.09} x={1420} y={375} s={56} c={PINK}>ENTREPRENEURSHIP</Card>
              <Card t={t} a={wd(8, 'four') - 0.04} b={lose} x={1420} y={170} s={66}>4 factors of production</Card>
            </g>
          )}
        </Slide>
      )}
      {t >= not && (
        <Slide t={t} a={not}>
          <Place id="stage_lit" v={vc} d={1}>
            <Stand x={960} y={826} s={1.7} />
            {small > 0 && away < 1 && (
              <Cupcake t={t} x={mix(1420, 960, small) + away * 0} y={826 - Math.abs(Math.sin(small * Math.PI * 2.5)) * 90 * (1 - small * 0.6) - hop(t, wd(8, 'cupcake', 2), 40, 0.3) + away * 0} s={0.3 * (1 - away)} f={away > 0 ? 'shock' : 'proud'} a={away * 200} glow={0.8} />
            )}
            <Puff t={t} a={wd(8, 'No', 2) + 0.12} x={960} y={822} r={170} />
            <NoCupcake t={t} a={wd(8, 'No', 2) + 0.14} x={960} y={822} s={1.0} />
            <g>
              {([[Land, 330, 'worry'], [Capital, 1370, 'worry'], [Boss, 1600, 'cry']] as [React.FC<any>, number, Feel][]).map(([B, x, f], i) => (
                <B key={x} t={t} x={x} y={1016} s={1.6} f={t > wd(8, 'No', 2) ? f : 'calm'} on={0.4} lx={i ? -0.8 : 0.8} ly={-0.1} a={t > wd(8, 'No', 2) ? Math.sin((t - wd(8, 'No', 2)) * 15) * 5 : sn(t, 1.4, i * 0.3) * 2} />
              ))}
              {/* the empty place where the labour glove should stand */}
              <g transform={`translate(600 1016)`} opacity={popIn(t, not + 0.2) > 0 ? 1 : 0}>
                <ellipse cx={0} cy={0} rx={96} ry={16} fill="none" stroke="#8c6a9c" strokeWidth={7} strokeDasharray="20 16" strokeDashoffset={-t * 30} />
                <Txt x={0} y={-60 + sn(t, 1.2) * 6} s={96} c={BLUE}>?</Txt>
              </g>
            </g>
          </Place>
        </Slide>
      )}
      <Strip t={t} a={L(8) - 1} b={so - 0.05} />
    </g>
  );
};

/** the shop door, swung open: q 0 closed to 1 open */
const Door: React.FC<{t: number; q: number; ring: number}> = ({t, q, ring}) => {
  const x = mix(1448, 1286, q),
    d = q * 46;
  return (
    <g>
      {q > 0.01 && (
        <g>
          <clipPath id="doorway">
            <rect x={1244} y={404} width={206} height={452} />
          </clipPath>
          <g clipPath="url(#doorway)">
            <g transform="translate(1000 380) scale(.46)">
              <Place id="road" v={{cx: 960, cy: 560, z: 1.02, r: 0}} d={1} />
            </g>
            <rect x={1244} y={404} width={206} height={452} fill="#fff4b8" opacity={0.42} />
          </g>
          <path d={`M1244 404L${x} ${404 - d * 0.3}V${856 + d}L1244 856Z`} fill="#ee9aa5" stroke="#a5525f" strokeWidth={5} strokeLinejoin="round" />
          <path d={`M${mix(1244, x, 0.14)} 440L${mix(1244, x, 0.86)} ${440 - d * 0.2}V${690 + d * 0.5}L${mix(1244, x, 0.14)} 690Z`} fill="#dff3fb" stroke="#a5525f" strokeWidth={4} />
          <circle cx={mix(1244, x, 0.88)} cy={744 + d * 0.6} r={8} fill="#e0a93c" stroke="#8a5a1c" strokeWidth={3} />
        </g>
      )}
      <g transform={`translate(1347 392) rotate(${ring * Math.sin(t * 30) * 26})`}>
        <path d="M0 -14V0" {...out} strokeWidth={5} />
        <path d="M-24 36Q-18 26 -18 12Q-16 -4 0 -4Q16 -4 18 12Q18 26 24 36Z" fill="url(#cGold)" {...out} strokeWidth={4} />
        <circle cy={41} r={6} fill="#c98a1c" {...out} strokeWidth={3} />
      </g>
    </g>
  );
};

/* 9  Morning. The door opens. The first customer is seven years old ... One bite. Two. Three. Four. */
const S9: React.FC<T> = ({t}) => {
  const door = wd(9, 'door') - 0.16,
    opens = wd(9, 'opens') - 0.05,
    seven = wd(9, 'seven'),
    no = wd(9, 'no') - 0.12,
    speech = wd(9, 'speeches'),
    one = wd(9, 'One') - 0.2,
    B = [wd(9, 'One'), wd(9, 'Two'), wd(9, 'Three'), wd(9, 'Four')],
    last = B[3] - 0.22;
  const bites = B.filter((b) => t >= b).length;
  const vm = fly(t, [[L(9) - 0.4, 980, 420, 1.45], [door + 0.3, 900, 560, 1.25]]),
    vb = fly(t, [[door, 1290, 580, 1.55], [opens + 0.5, 1200, 580, 1.3], [seven, 1060, 600, 1.06], [no, 1020, 600, 1.1]]),
    vc = fly(t, [[no, 1000, 620, 1.3], [speech, 1040, 620, 1.36], [one + 0.3, 1040, 620, 1.36]]);
  let vw = fly(t, [[one, 900, 540, 1.1], [last + 0.3, 1040, 520, 1.2]]);
  B.forEach((b) => (vw = knock(vw, t, b, 24, 0.35)));
  const vl = knock(fly(t, [[last, 1100, 700, 1.5], [LE(9) + 0.9, 1100, 700, 1.6]]), t, B[3], 26, 0.35);
  const walk = pr(t, opens + 0.25, seven + 0.1, lin),
    sx = mix(1350, 1230, walk),
    sy = mix(852, 1184, walk),
    ss = mix(0.72, 1.62, walk);
  const ring = t > opens ? Math.exp(-(t - opens) * 1.7) : 0;
  const ox = mix(-260, 470, pr(t, opens + 0.7, seven + 0.7, eo));
  const [px, py] = at('carry', ox, 1420, 1150, 640, 452);
  const unroll = pr(t, no + 0.1, speech + 0.15, eio),
    gone = pr(t, speech + 0.32, speech + 0.7, ei);
  return (
    <g>
      <Paint />
      {t < door + 0.36 && (
        <Place id="road" v={vm} d={1}>
          <Sunny t={t} x={1010} y={mix(420, 262, pr(t, L(9) - 0.3, L(9) + 0.4, back))} r={88} f="joy" />
          {(() => {
            const u = pr(t, L(9) - 0.35, door + 0.35, lin);
            return <Small t={t} x={mix(420, 900, u)} y={965 - Math.abs(Math.sin(t * 9)) * 40} s={1.35} mood="laugh" lx={0.8} l={[-60, -120 - Math.sin(t * 9) * 30]} r={[60, -120 + Math.sin(t * 9) * 30]} />;
          })()}
        </Place>
      )}
      {t >= door && t < no + 0.02 && (
        <Slide t={t} a={door}>
          <Place id="shop" v={vb} d={1}>
            <Outside id="o9">
              <Clouds t={t} n={2} y={380} />
            </Outside>
            <Door t={t} q={pr(t, opens - 0.1, opens + 0.3, back)} ring={ring} />
            {t > opens + 0.05 && (
              <Behind id="b9">
                <Small t={t} x={sx} y={sy - (walk < 1 ? Math.abs(Math.sin(t * 10)) * 26 : 0)} s={ss} mood={t > seven ? 'happy2' : 'calm'} lx={t > seven ? -0.9 : 0} ly={t > seven ? -0.2 : 0} />
              </Behind>
            )}
            {t > opens && ring > 0.1 && [0, 1, 2].map((i) => <path key={i} d={`M${1300 - i * 26} ${380 - i * 12}q-16 26 0 54`} stroke={AMBER} strokeWidth={8} fill="none" strokeLinecap="round" opacity={ring * 0.9} />)}
            <Owner t={t} id="carry" x={ox} y={1420 - Math.abs(sn(t, 0.62)) * 10 * (1 - pr(t, seven, seven + 0.7))} gh={1150} mood="happy2" lx={0.7} ly={0.1} a={0.6 * sn(t, 0.62)} />
            <Cupcake t={t} x={px} y={py - Math.abs(sn(t, 0.62)) * 10 * (1 - pr(t, seven, seven + 0.7))} s={0.68} f="proud" lx={0.8} a={sn(t, 0.62) * 3} shadow={false} />
          </Place>
        </Slide>
      )}
      {t >= no && t < one + 0.36 && (
        <Place id="shop" v={vc} d={1}>
          <Behind id="b10">
            <Small t={t} x={1290} y={1184} s={1.62} mood={t < speech ? 'calm' : 'worry'} lx={mix(-0.8, 0.1, pr(t, no + 0.5, no + 0.7))} ly={t > no + 0.6 ? 0.8 : -0.2} />
          </Behind>
          <Stand x={1560} y={940} s={0.62} />
          <Cupcake t={t} x={1560} y={938} s={0.5} f={t > speech ? 'worry' : 'proud'} lx={-0.7} glow={0.5} />
          <Owner t={t} id="present" x={620} y={1400} gh={1080} mood={gone > 0 ? 'shock' : 'happy2'} lx={0.6} ly={0.1} a={sn(t, 0.7) * 1.2} />
          {/* a very long speech */}
          <g transform={`translate(${gone * 700} ${-gone * 900}) rotate(${gone * 50} 900 600)`}>
            {(() => {
              const h = 90 + unroll * 640;
              return (
                <g transform={`translate(${at('present', 620, 1400, 1080, 640, 300)[0] + 70} ${at('present', 620, 1400, 1080, 640, 300)[1] - 40}) rotate(${sn(t, 0.9) * 1.5})`}>
                  <clipPath id="sp9">
                    <rect x={-150} y={-20} width={300} height={h} />
                  </clipPath>
                  <rect x={-140} y={0} width={280} height={h - 20} fill="url(#cPaper)" {...out} strokeWidth={6} />
                  <g clipPath="url(#sp9)">
                    <Txt x={0} y={74} s={54} c={PINK}>SPEECH</Txt>
                    {[...Array(15)].map((_, i) => <path key={i} d={`M-104 ${120 + i * 40}q13 -14 26 0t26 0t26 0t26 0t26 0t26 0${i % 3 === 2 ? '' : 't26 0t26 0'}`} stroke="#8492ab" strokeWidth={6} fill="none" strokeLinecap="round" />)}
                  </g>
                  <rect x={-158} y={h - 44} width={316} height={40} rx={20} fill="#fff3d2" {...out} strokeWidth={6} />
                  <rect x={-158} y={-22} width={316} height={34} rx={17} fill="#fff3d2" {...out} strokeWidth={6} />
                </g>
              );
            })()}
          </g>
        </Place>
      )}
      {t >= one && t < last + 0.02 && (
        <Slide t={t} a={one} up>
          <Place id="cakeworld" v={vw} d={1}>
            <Small t={t} x={760 + (bites ? 150 * Math.exp(-(((t - B[bites - 1]) / 0.13) ** 2)) : 0)} y={1690 + Math.abs(sn(t, 0.3)) * 14} lx={0.8} ly={0.3} s={5.2} mood={bites && Math.floor(t * 7) % 2 ? 'happy2' : 'laugh'} mous={cl(bites / 4)} />
          </Place>
          {[...Array(11)].map((_, i) => {
            const b = bites ? B[bites - 1] : 0,
              q = (t - b) / 0.7;
            return bites && q < 1 ? <circle key={i} cx={1330 + (rnd(i + bites * 9) - 0.5) * 900 * eo(q)} cy={620 - Math.sin(q * 2.6) * (120 + 300 * rnd(i * 7 + bites)) + q * 520} r={10 + rnd(i * 3) * 18} fill={i % 2 ? '#ff9db6' : '#f4cf95'} stroke="#8c2f55" strokeWidth={4} /> : null;
          })}
          <Cupcake t={t} x={1330 + (bites ? Math.sin(t * 40) * 5 * Math.exp(-(t - B[bites - 1]) * 6) : 0)} y={1130 - pr(t, one + 0.1, B[0] - 0.02, eio) * 70 + 0} s={1.45} bites={bites} f={bites ? 'happy' : 'proud'} lx={-0.7} ly={-0.6} sq={bites ? 0.12 * Math.exp(-(t - B[bites - 1]) * 8) : 0} />
        </Slide>
      )}
      {t >= last && (
        <Place id="shop" v={vl} d={1}>
          <Behind id="b11">
            <Small t={t} x={1070} y={1130 - Math.abs(sn(t, 0.28)) * 8} s={2.0} mood="laugh" mous={1} lx={0.1} ly={0.4} />
          </Behind>
          <Stand x={1300} y={930} s={0.8} crumbs={t > B[3]} />
          <Cupcake t={t} x={1300} y={928} s={0.75} bites={bites} f="happy" lx={-0.6} sq={t > B[3] ? 0.15 * Math.exp(-(t - B[3]) * 8) : 0} />
        </Place>
      )}
      {['1', '2', '3', '4'].map((n, i) => <Big key={n} t={t} a={B[i] - 0.03} b={i === 2 ? last : i < 2 ? B[i + 1] - 0.1 : LE(9) + 0.5} x={[1720, 1740, 1720, 1600][i]} y={[420, 400, 420, 330][i]} s={300} c={[GREEN, BLUE, AMBER, PINK][i]} r={i % 2 ? 6 : -6}>{n}</Big>)}
    </g>
  );
};

/* 10  Gone. Nobody claps for the factors of production ... You stayed for the credits. */
const S10: React.FC<T> = ({t}) => {
  const nob = wd(10, 'Nobody') - 0.14,
    rain = wd(10, 'Not') - 0.1,
    van = wd(10, 'Not', 2) - 0.08,
    bank = wd(10, 'driver') + 0.52,
    oven = wd(10, 'bank') + 0.56,
    but = wd(10, 'But') - 0.1,
    you = wd(10, 'You', 2) - 0.1,
    cred = wd(10, 'credits'),
    end = LE(10) + 1.0;
  const va = fly(t, [[L(10) - 0.4, 1100, 700, 1.6], [L(10) + 0.3, 1120, 640, 1.25], [nob, 1120, 630, 1.2]]),
    vb = fly(t, [[nob, 960, 640, 1.3], [rain, 960, 610, 1.12]]),
    v1 = fly(t, [[rain, 960, 540, 1.22], [van, 960, 540, 1.1]]),
    v2 = fly(t, [[van, 900, 620, 1.3], [bank, 940, 610, 1.2]]),
    v3 = fly(t, [[bank, 1000, 640, 1.3], [oven, 1000, 620, 1.2]]),
    v4 = fly(t, [[oven, 1000, 620, 1.3], [but, 1000, 610, 1.2]]),
    vd = fly(t, [[but, 960, 520, 1.62], [you - 0.1, 960, 520, 1.52], [you + 0.6, 960, 610, 1.08], [end + 0.4, 960, 620, 1.14]]);
  const bow = (a: number, i = 0) => pr(t, a + i * 0.07, a + 0.28 + i * 0.07, eio) * (1 - pr(t, a + 0.62 + i * 0.07, a + 0.9 + i * 0.07, eio));
  const b0 = wd(10, 'claps') - 0.1;
  const crew: [React.FC<any>, string, string][] = [[Land, 'LAND', GREEN], [Labour, 'LABOUR', BLUE], [Capital, 'CAPITAL', AMBER], [Boss, 'ENTREPRENEURSHIP', PINK]];
  const rows: [string, string][] = [['LAND', 'nature’s gifts: soil, rain, sunshine'], ['LABOUR', 'the work of hands and heads'], ['CAPITAL', 'money, tools, machines, shops'], ['ENTREPRENEURSHIP', 'brings it all together, takes the risk']];
  const up = pr(t, you, you + 0.4, back);
  const cloud = pr(t, end + 4.6, end + 5.4, eo);
  return (
    <g>
      <Paint />
      {t < nob + 0.36 && (
        <Place id="shop" v={va} d={1}>
          <Behind id="b12">
            <Small t={t} x={1070} y={1130 - Math.abs(sn(t, 0.34)) * 26} s={2.0} mood="laugh" mous={1} lx={0.2} ly={0.1} l={[-92, -230]} r={[92, -230]} />
            <Owner t={t} id="cheer" x={1510} y={1260 - Math.abs(sn(t, 0.5)) * 46} gh={860} mood="laugh" a={sn(t, 0.9) * 3} />
          </Behind>
          <Stand x={1300} y={930} s={0.8} crumbs />
          <g transform={`rotate(${mix(0, 74, pr(t, L(10) - 0.05, L(10) + 0.3, ei))} 1350 928)`}>
            <Cupcake t={t} x={1300} y={928} s={0.75} bites={4} f="sleepy" shadow={false} />
          </g>
        </Place>
      )}
      {t >= nob && t < rain + 0.36 && (
        <Slide t={t} a={nob}>
          <Place id="stage_lit" v={vb} d={1}>
            {crew.map(([C, , ], i) => {
              const b = bow(b0, i) + bow(wd(10, 'production') - 0.15, i);
              return <C key={i} t={t} x={510 + i * 300} y={1010} s={2.05} a={b * 19} sq={b * 0.1} f={b > 0.3 ? 'happy' : t > wd(10, 'factors') ? 'worry' : 'happy'} lx={t > wd(10, 'factors') && b < 0.3 ? sn(t, 0.9) : 0} ly={0.2} l={[mix(-90, -20, b), -60]} r={[mix(90, 60, b), mix(-60, -20, b)]} />;
            })}
            <Weed t={t} x={mix(200, 1500, pr(t, nob + 0.4, rain + 0.4, lin))} y={1056} r={40} />
          </Place>
        </Slide>
      )}
      {t >= rain && t < van + 0.02 && (
        <Slide t={t} a={rain}>
          <Place id="wheatfield" v={v1} d={1}>
            <Rainy t={t} x={960} y={430} s={2.5} f={bow(wd(10, 'rain') - 0.1) > 0.4 ? 'happy' : 'worry'} rain={0.9} fall={560} hat bow={bow(wd(10, 'rain') - 0.1)} arms={1} />
            {[...Array(9)].map((_, i) => <Stalk key={i} t={t} x={180 + i * 200} y={1100} h={300 + (i % 3) * 60} s={1.25} seed={i} />)}
          </Place>
        </Slide>
      )}
      {t >= van && t < bank + 0.02 && (
        <Place id="road" v={v2} d={1}>
          <Van t={t} x={620} y={1000} s={1.15} roll={0} up={Math.abs(sn(t, 0.16)) * 3} empty />
          <g transform={`rotate(${bow(wd(10, 'driver') - 0.25) * 18} 1250 1030)`}>
            <Worker t={t} job="driver" x={1250} y={1030} s={2.1} mood="happy2" lx={-0.2} ly={bow(wd(10, 'driver') - 0.25)} l={[-30, -110]} r={[mix(70, 96, bow(wd(10, 'driver') - 0.25)), mix(-200, -120, bow(wd(10, 'driver') - 0.25))]} seed={1} />
          </g>
        </Place>
      )}
      {t >= bank && t < oven + 0.02 && (
        <Place id="bank" v={v3} d={1}>
          {[0, 1, 2, 3, 4].map((i) => {
            const b = bow(wd(10, 'bank') - 0.25, i * 0.6);
            return <Coin key={i} t={t} x={560 + i * 220} y={1010 - Math.abs(sn(t, 0.4, i * 0.2)) * 14 * (1 - b)} s={2.5} a={b * 26} sq={b * 0.12} f={b > 0.4 ? 'happy' : 'joy'} seed={i} l={[-46, mix(-60, -20, b)]} r={[46, mix(-60, -20, b)]} />;
          })}
        </Place>
      )}
      {t >= oven && t < but + 0.36 && (
        <Place id="bakery" v={v4} d={1}>
          {(() => {
            const b = bow(wd(10, 'oven') - 0.25);
            return <Oven t={t} x={960} y={1016} s={2.5} a={b * 9} sq={b * 0.12} open={b} heat={1} f={b > 0.3 ? 'happy' : 'proud'} l={[mix(-124, -40, b), -80]} r={[124, -80]} />;
          })()}
          <Mixer t={t} x={450} y={1016} s={1.5} f="happy" lx={0.8} sq={0.1 * bow(wd(10, 'oven') - 0.1)} />
        </Place>
      )}
      {t >= but && t < end + 0.55 && (
        <Slide t={t} a={but} up>
          <Hall t={t} v={vd} night={0.0} leave={() => 1}>
            <Screen>
              <rect x={490} y={260} width={940} height={520} fill="#fff8ec" />
              <Txt x={960} y={326} s={36} c={NAVY}>who made it</Txt>
              {crew.map(([C, n, c], i) => (
                <g key={n}>
                  <C t={t} x={[618, 836, 1052, 1290][i]} y={650 - hop(t, wd(10, 'know') + i * 0.1, 30, 0.4)} s={1.06 * popIn(t, but + 0.12 + i * 0.1)} f="joy" l={[-84, -70]} r={[84, -120 + sn(t, 0.45, i * 0.2) * 22]} />
                  <Txt x={[618, 836, 1052, 1290][i]} y={708} s={i === 3 ? 20 : 34} c={c}>{n}</Txt>
                </g>
              ))}
              {t > you && (
                <g transform={`translate(0 ${(1 - pr(t, cred - 0.25, cred + 0.15, eo)) * 520})`}>
                  <rect x={490} y={260} width={940} height={520} fill="#ffe08a" />
                  <Rays x={960} y={520} c="#fff" o={0.6} a={t * 14} />
                  <Txt x={960} y={390} s={60} c={NAVY}>and</Txt>
                  <Txt x={960} y={590} s={220} c={PINK}>YOU</Txt>
                </g>
              )}
            </Screen>
            {t > you - 0.1 && (
              <g>
                <ellipse cx={960} cy={1052} rx={330} ry={34} fill="#fff" opacity={0.75 * up} />
                <path d="M860 -40L640 1050H1280L1060 -40Z" fill="#fffbe0" opacity={0.16 * up} />
              </g>
            )}
          </Hall>
          {t > you - 0.1 && (
            <Layer v={vd}>
              {(() => {
                const c = Math.abs(Math.sin(t * 15));
                return <Small t={t} x={960} y={1470 - up * 335 - Math.abs(sn(t, 0.46)) * 14} s={1.55} mood={t > cred ? 'laugh' : 'happy2'} mous={1} l={[mix(-10, -46, c), -124]} r={[mix(10, 46, c), -124]} />;
              })()}
            </Layer>
          )}
          <Confetti t={t} a={cred} x={960} y={380} n={70} v={1500} life={2} />
        </Slide>
      )}
      {t >= end && (
        <Slide t={t} a={end} up>
          <Place id="shop_blur" v={fly(t, [[end, 900, 540, 1.1], [end + 8, 1000, 540, 1.22]])} d={1} />
          <Motes t={t} n={22} c="#fff" />
          <g>
            <rect x={196} y={52} width={1528} height={984} rx={30} fill="#4a3a78" opacity={0.18} />
            <rect x={190} y={40} width={1528} height={984} rx={30} fill={PINK} />
            <clipPath id="holes">
              <rect x={190} y={40} width={1528} height={984} rx={30} />
            </clipPath>
            <g clipPath="url(#holes)">{[...Array(18)].map((_, i) => [208, 1662].map((x) => <rect key={x + '' + i} x={x} y={8 + ((i * 60 + t * 46) % 1080)} width={38} height={30} rx={7} fill="#fff" />))}</g>
            <rect x={264} y={58} width={1380} height={948} rx={14} fill="#fffaf0" />
            <Txt x={880} y={142} s={62} c={NAVY}>One cupcake was made by</Txt>
            {rows.map(([h, d], i) => {
              const a = end + 0.16 + i * 0.45,
                q = pr(t, a, a + 0.35, back),
                y = 340 + i * 176,
                C = crew[i][0];
              if (t < a) return null;
              return (
                <g key={h} transform={`translate(${(1 - q) * 120} 0)`} opacity={cl(q * 2)}>
                  <rect x={296} y={y - 158} width={1316} height={160} rx={24} fill={crew[i][2]} opacity={0.11} />
                  <C t={t} x={410} y={y - 10 - hop(t, a + 0.3, 26, 0.35) - hop(t, end + 5.2 + i * 0.12, 26, 0.4)} s={0.82} f="joy" l={[-80, -70]} r={[80, -110 + sn(t, 0.5, i * 0.23) * 20]} />
                  <g>
                    <Txt anchor="start" x={540} y={y - 86} s={62} c={crew[i][2]}>{h}</Txt>
                    <Txt anchor="start" x={540} y={y - 28} s={44} c={NAVY}>{d}</Txt>
                  </g>
                </g>
              );
            })}
            <Stand x={1512} y={800} s={0.72 * popIn(t, end + 0.3)} />
            <Cupcake t={t} x={1512} y={798 - hop(t, end + 5.8, 40, 0.4)} s={0.7 * popIn(t, end + 0.4)} f="proud" lx={-0.6} glow={0.35} />
            {t > end + 2.7 && (
              <g transform={`translate(0 ${(1 - pr(t, end + 2.7, end + 3.05, back)) * 60})`} opacity={pr(t, end + 2.7, end + 2.9)}>
                <Tech t={t} x={700} y={978} s={0.5} f="happy" wave={1} />
                <Txt anchor="start" x={750} y={962} s={38} c="#3d8f80">with help from technology</Txt>
              </g>
            )}
          </g>
          {cloud > 0 && <Rainy t={t} x={mix(2200, 1510, cloud)} y={225} s={1.05} f="joy" hat rain={0} fall={0} bow={bow(end + 5.7)} arms={1} />}
        </Slide>
      )}
      {t > b0 + 0.4 && t < rain && <Cricket t={t} x={1770} y={1036} s={1.5} flip sing={1} />}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd23a', 1610, 300]},
  {C: S2, from: ['#ff9db6', 1560, 540]},
  {C: S3, from: ['#7cc8ff', 880, 430]},
  {C: S4, from: ['#ffdc7a', 685, 700]},
  {C: S5, from: ['#ffd23a', 850, 800]},
  {C: S6, from: ['#a5ecd8', 1420, 330]},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#fff0b0', 1160, 400]},
  {C: S9, from: ['#ffe08a', 960, 420]},
  {C: S10, k: 'cut'},
];
