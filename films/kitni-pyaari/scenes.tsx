// "How Do You Say Wow About the World in Hindi?" A small bear, a counting elephant, and one word that needs a friend.
import React, {useId} from 'react';
import {Glow, L, LE, Pic, Sparks, back, blink, cl, fontFamily, kf, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Act, Change, Near, Puffs, Say, Stage, Sun, Word, cutAt, ease, now, type Moves, type Track} from '@class1';

const H = 560, // a grown-up; the bear is 0.62 of it, the elephant 0.78
  BH = H * 0.62,
  EH = H * 0.78,
  RED = '#ef3f45';
type Eyes = 'open' | 'wide' | 'shut' | 'half' | 'cross';
type Mouth = 'smile' | 'o' | 'sad' | 'line' | 'yawn' | 'talk';
type Dir = 'front' | 'back' | 'up' | 'down' | 'me' | 'upfront' | 'downfront';
const GAZE: Record<Dir, [number, number]> = {front: [0.42, 0], back: [-0.42, 0], up: [0.05, -0.42], down: [0.1, 0.4], me: [0, 0.05], upfront: [0.34, -0.34], downfront: [0.36, 0.34]};

// ---- one painted eye: k = how the lid is, drawn over the eye in the picture
const Peep: React.FC<{t: number; x: number; y: number; rx: number; ry: number; skin: string; ink: string; eyes: Eyes; look: Dir; seed: number; side: number; big?: number; lash?: boolean}> = ({t, x, y, rx, ry, skin, ink, eyes, look, seed, side, big = 1, lash}) => {
  const shut = eyes === 'shut' ? 1 : Math.max(eyes === 'half' ? 0.55 : 0, eyes === 'wide' ? 0 : blink(t, seed)),
    g = eyes === 'cross' ? [0.72 * side, 0.05] : GAZE[look],
    k = (eyes === 'wide' ? 1.14 : 1) * big,
    pup = eyes === 'wide' ? 0.52 : 0.64,
    id = 'e' + useId().replace(/\W/g, '');
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx * 1.22} ry={ry * 1.17} fill={skin} />
      {shut > 0.85 ? (
        <path d={`M${x - rx} ${y + 4}Q${x} ${y + ry * 0.62} ${x + rx} ${y + 4}`} fill="none" stroke={ink} strokeWidth={8} strokeLinecap="round" />
      ) : (
        <g transform={`translate(${x} ${y}) scale(${k})`}>
          <clipPath id={id}><ellipse rx={rx * 0.86} ry={ry * 0.88} /></clipPath>
          <ellipse rx={rx} ry={ry} fill={ink} />
          <g clipPath={`url(#${id})`}>
            <rect x={-rx} y={-ry} width={rx * 2} height={ry * 2} fill="#fff" />
            <ellipse cx={g[0] * rx * 0.8} cy={g[1] * ry * 0.7} rx={rx * pup} ry={ry * pup} fill={ink} />
            <circle cx={g[0] * rx * 0.8 - rx * 0.16} cy={g[1] * ry * 0.7 - ry * 0.24} r={rx * 0.22} fill="#fff" />
            {shut > 0.05 && <rect x={-rx} y={-ry} width={rx * 2} height={ry * 2 * shut} fill={skin} />}
          </g>
          {shut > 0.05 && <path d={`M${-rx * 0.95} ${-ry + ry * 2 * shut}H${rx * 0.95}`} stroke={ink} strokeWidth={6} strokeLinecap="round" />}
        </g>
      )}
      {lash && <path d={`M${x - side * rx * 0.9} ${y - ry * 0.3 + shut * 12}l${-side * 15} -9M${x - side * rx * 0.72} ${y - ry * 0.68 + shut * 26}l${-side * 12} -13`} stroke={ink} strokeWidth={6} strokeLinecap="round" />}
    </g>
  );
};

// ---- the bear: one picture, with arms that turn at the shoulder and a face that can do more than smile
const B = '#4a2216';
type BearProps = Moves & {eyes?: Track<Eyes>; mouth?: Track<Mouth>; look?: Track<Dir>; arms?: [Track<number>, Track<number>]; brow?: Track<number>; h?: number; mum?: boolean; talk?: [number, number]; shade?: number};
const Bear: React.FC<BearProps> = ({eyes = 'open', mouth = 'smile', look = 'front', arms, brow = 0, h = BH, mum, talk, ...p}) => {
  const {t} = p,
    key = 'b' + useId().replace(/\W/g, ''),
    k = h / 856,
    al = ease(arms?.[0] ?? 0, t, 0.35),
    ar = ease(arms?.[1] ?? 0, t, 0.35),
    still = Math.abs(al) + Math.abs(ar) < 0.5,
    speaking = talk && t > talk[0] && t < talk[1],
    m: Mouth = speaking ? 'talk' : now(mouth, t),
    e = now(eyes, t),
    l = now(look, t),
    bw = now(brow, t),
    open = m === 'talk' ? 0.35 + 0.65 * Math.abs(Math.sin(t * 11)) : 1,
    pic = <Pic id="bear" x={0} y={0} w={722} />,
    armR = <g clipPath={`url(#${key}R)`} transform={`rotate(${ar} 512 402)`}>{pic}</g>;
  return (
    <Act {...p} y={p.y ?? 925} w={h * 0.6} h={h} gait="waddle">
      <g transform={`scale(${k}) translate(-361 -843)`} filter={mum ? `url(#${key}m)` : undefined}>
        <defs>
          <filter id={`${key}m`}><feColorMatrix type="matrix" values="0.76 0 0 0 0  0 0.68 0 0 0  0 0 0.76 0 0  0 0 0 1 0" /></filter>
          <clipPath id={`${key}L`}><path d="M-10 240H120L165 325L214 350Q258 366 256 408Q254 462 205 478L-10 500Z" /></clipPath>
          <clipPath id={`${key}R`}><path d="M735 240H590L547 312L512 334Q480 352 484 398Q490 446 528 474H735Z" /></clipPath>
          <clipPath id={`${key}B`}><path clipRule="evenodd" d="M-50 -50H800V900H-50ZM-10 240H120L165 325L204 350V480L-10 500ZM735 240H590L547 312L518 334V470L528 474H735Z" /></clipPath>
        </defs>
        <g>
            {still ? pic : (
              <g>
                <g clipPath={`url(#${key}B)`}>{pic}</g>
                <g clipPath={`url(#${key}L)`} transform={`rotate(${al} 212 412)`}>{pic}</g>
                {armR}
              </g>
            )}
            <Peep t={t} x={325} y={204} rx={25} ry={30} skin="#b4774a" ink={B} eyes={e} look={l} seed={mum ? 0.2 : 0.3} side={1} lash={mum} />
            <Peep t={t} x={469} y={190} rx={21} ry={28} skin="#b67a4c" ink={B} eyes={e} look={l} seed={mum ? 0.2 : 0.3} side={-1} lash={mum} />
            {bw !== 0 && (
              <g>
                <path d="M284 152L292 124L328 118L328 140ZM448 112L478 112L490 136L470 138Z" fill="#b6794b" />
                <path d={bw < 0 ? 'M288 146Q306 138 324 122M456 112Q470 128 486 134' : 'M286 128Q304 108 326 116M452 104Q472 98 486 116'} fill="none" stroke="#6b3a20" strokeWidth={9} strokeLinecap="round" />
              </g>
            )}
            {m !== 'smile' && (
              <g>
                <path d="M344 262Q346 250 372 254Q398 268 418 266H452L470 256Q480 270 474 292Q456 330 412 334Q366 332 344 286Z" fill="#deae77" />
                <path d="M434 262V280" stroke={B} strokeWidth={6} strokeLinecap="round" />
                {m === 'line' && <path d="M396 292Q424 302 454 288" fill="none" stroke={B} strokeWidth={8} strokeLinecap="round" />}
                {m === 'sad' && <path d="M392 306Q424 282 458 300" fill="none" stroke={B} strokeWidth={8} strokeLinecap="round" />}
                {(m === 'o' || m === 'yawn' || m === 'talk') && (
                  <g transform={`translate(426 ${m === 'yawn' ? 304 : 301})`}>
                    <ellipse rx={m === 'yawn' ? 32 : 24} ry={(m === 'yawn' ? 30 : 23) * open} fill="#5a2320" stroke={B} strokeWidth={6} />
                    <ellipse cy={12 * open} rx={15} ry={9 * open} fill="#ee7f7c" />
                  </g>
                )}
              </g>
            )}
          </g>
      </g>
    </Act>
  );
};

// ---- the elephant: standing (trunk up) or sitting (thinking)
type EleProps = Moves & {pose?: Track<'stand' | 'sit'>; eyes?: Track<Eyes>; look?: Track<Dir>; talk?: [number, number]; big?: number; h?: number; shade?: number; on?: React.ReactNode};
const TIP = (x: number, y: number, h = EH): [number, number] => [x + (990 - 517) * (h / 795), y - (780 - 112) * (h / 795)];
const Ele: React.FC<EleProps> = ({pose = 'stand', eyes = 'open', look = 'front', talk, big = 1, h = EH, on, ...p}) => {
  const {t} = p,
    sit = now(pose, t) === 'sit',
    e = now(eyes, t),
    l = now(look, t),
    N = '#33375a',
    q = talk && t > talk[0] && t < talk[1] ? Math.abs(Math.sin(t * 10)) : 1;
  return (
    <Act {...p} w={h * 1.05} h={h} gait="waddle">
      {sit ? (
        <g transform={`scale(${(h * 0.97) / 786}) translate(-390 -772)`}>
          <Pic id="elephant_sad" x={0} y={0} w={780} />
          <path d="M402 200L470 172L474 200L410 222ZM592 170L628 192L632 206L600 196Z" fill="#b0bbcc" />
          <path d="M410 196Q432 176 462 182M596 172Q614 168 628 184" fill="none" stroke={N} strokeWidth={8} strokeLinecap="round" />
          <Peep t={t} x={439} y={266} rx={29} ry={36} skin="#aeb9ca" ink={N} eyes={e} look={l} seed={0.55} side={1} big={big} />
          <Peep t={t} x={613} y={252} rx={22} ry={33} skin="#b2bdcd" ink={N} eyes={e} look={l} seed={0.55} side={-1} big={big} />
          <path d="M448 402Q446 378 476 378Q490 384 500 396L494 408Q470 396 448 402Z" fill="#a9b5c8" />
          <path d="M452 386Q470 402 496 396" fill="none" stroke={N} strokeWidth={7} strokeLinecap="round" />
        </g>
      ) : (
        <g transform={`scale(${h / 795}) translate(-517 -780)`}>
          <Pic id="elephant" x={0} y={0} w={1034} />
          <Peep t={t} x={627} y={251} rx={29} ry={36} skin="#aeb8c9" ink={N} eyes={e} look={l} seed={0.55} side={1} big={big} />
          <Peep t={t} x={792} y={226} rx={19} ry={31} skin="#aeb8c9" ink={N} eyes={e} look={l} seed={0.55} side={-1} big={big > 1 ? 1 + (big - 1) * 0.6 : 1} />
          {q < 0.5 && <path d="M668 352Q700 388 746 399L735 417Q700 404 668 352Z" fill="#9ba3bd" />}
          {on}
        </g>
      )}
    </Act>
  );
};

// ---- small things
const Poppy: React.FC<{t: number; x: number; y: number; h?: number; s?: number; tag?: number}> = ({t, x, y, h = 210, s = 1, tag}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3) * 2.5}) scale(${s})`} stroke="#5b2c17" strokeWidth={5} strokeLinejoin="round">
    <path d={`M0 0Q-14 ${-h * 0.5} 0 ${-h * 0.78}`} fill="none" stroke="#3f8a3a" strokeWidth={13} strokeLinecap="round" />
    <path d={`M-4 ${-h * 0.2}Q-70 ${-h * 0.5} -92 ${-h * 0.3}Q-62 ${-h * 0.1} -4 ${-h * 0.14}ZM-4 ${-h * 0.12}Q50 ${-h * 0.42} 84 ${-h * 0.24}Q56 ${-h * 0.03} -2 ${-h * 0.06}Z`} fill="#67b457" stroke="#3f8a3a" />
    <g transform={`translate(0 ${-h * 0.82})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} transform={`rotate(${a + sn(t, 4) * 3})`} cy={-44} rx={32} ry={42} fill={a % 120 ? RED : '#ff5f5c'} />)}
      <circle r={25} fill="#ffd23a" />
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={Math.cos(i * 1.05) * 12} cy={Math.sin(i * 1.05) * 12} r={3.5} fill="#a8641c" stroke="none" />)}
    </g>
    {tag !== undefined && t > tag - 0.3 && (
      <g transform={`translate(4 ${-h * 0.5}) rotate(${Math.exp(-2 * Math.max(0, t - tag)) * 30 * Math.cos((t - tag) * 9) + sn(t, 2.2) * 3}) scale(${Math.max(0.001, pr(t, tag - 0.3, tag + 0.1, back))})`}>
        <path d="M0 0L30 42" fill="none" strokeWidth={4} />
        <path d="M30 34L58 48H190V150H24V56Z" fill="#fff6dc" />
        <circle cx={38} cy={54} r={5} fill="#5b2c17" />
        {[0, 1].map((i) => <Banana key={i} x={74 + i * 66} y={100} s={0.62} a={-8} />)}
      </g>
    )}
  </g>
);
const Banana: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#5b2c17" strokeWidth={6} strokeLinejoin="round">
    <path d="M-34 -42Q-34 30 38 34Q46 26 40 20Q-4 8 -18 -46Z" fill="#ffd23a" />
    <path d="M-34 -42L-32 -58H-20L-18 -46Z" fill="#8a6a2a" />
  </g>
);
const Butterfly: React.FC<{t: number; x: number; y: number; rest?: number; s?: number; a?: number}> = ({t, x, y, rest = 0, s = 1, a = 0}) => {
  const f = mix(0.25 + 0.75 * Math.abs(Math.sin(t * 12)), 0.72 + 0.26 * sn(t, 1.6), rest);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#5b2c17" strokeWidth={4} strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d * f} 1)`}>
          <path d="M4 -6Q20 -66 62 -52Q82 -20 46 2Q20 10 4 2Z" fill="#ff8a3c" />
          <path d="M4 2Q40 4 46 30Q36 56 14 40Q4 22 4 2Z" fill="#ffc93a" />
          <circle cx={46} cy={-32} r={9} fill="#fff" stroke="none" />
          <circle cx={28} cy={26} r={6} fill="#ff6f91" stroke="none" />
        </g>
      ))}
      <path d="M-4 -24Q-12 -44 -22 -46M4 -24Q12 -44 22 -46" fill="none" strokeLinecap="round" />
      <path d="M0 -24V34" stroke="#5b2c17" strokeWidth={11} strokeLinecap="round" />
    </g>
  );
};
/** the snail looks at the world too, at its own speed */
const Snail: React.FC<Moves & {k?: number}> = ({k = 1, ...p}) => (
  <Act {...p} w={70 * k} h={60 * k}>
    <g transform={`scale(${k * (1 + sn(p.t, 1.3) * 0.02)} ${k})`} stroke="#5b2c17" strokeWidth={4} strokeLinejoin="round">
      <path d="M-44 0Q-20 -14 10 -12Q22 -36 40 -34Q56 -26 46 -4Q44 0 34 0Z" fill="#f4cf98" />
      <path d="M34 -32L30 -54M46 -32L52 -52" strokeLinecap="round" />
      <circle cx={30} cy={-56} r={7} fill="#fff" /><circle cx={53} cy={-55} r={7} fill="#fff" />
      <circle cx={31} cy={-57} r={3} fill="#3a2018" stroke="none" /><circle cx={54} cy={-56} r={3} fill="#3a2018" stroke="none" />
      <circle cx={-8} cy={-30} r={25} fill="#d98ad0" />
      <path d="M-8 -30q8 -2 7 6q-4 10 -16 4q-8 -12 4 -20q18 -4 22 12" fill="none" />
    </g>
  </Act>
);
const SHORE = 'M420 1066L640 992L820 958L900 942L1010 922L1100 902L1170 872L1190 846L1160 816L1090 797L960 781L880 757L858 733L880 708L920 694L1000 682L1060 670L1082 660L1055 648L1000 640L1052 638L1100 655L1088 671L1005 690L945 706L926 730L950 755L1020 774L1110 790L1200 796L1300 815L1380 840L1430 868L1447 905L1420 938L1380 962L1330 987L1280 1010L1210 1050L1190 1110H400Z';
/** the road of the painting is a river in this film */
const River: React.FC<{t: number}> = ({t}) => {
  const id = 'r' + useId().replace(/\W/g, '');
  return (
    <g>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfeaf5" /><stop offset="0.45" stopColor="#6fcbe8" /><stop offset="1" stopColor="#37a0d4" /></linearGradient>
      <path d={SHORE} fill="#d8c48c" stroke="#d8c48c" strokeWidth={14} strokeLinejoin="round" />
      <clipPath id={`${id}c`}><path d={SHORE} /></clipPath>
      <path d={SHORE} fill={`url(#${id})`} stroke="#eefcff" strokeWidth={4} strokeLinejoin="round" />
      <g clipPath={`url(#${id}c)`} fill="none" stroke="#fff" strokeLinecap="round">
        {[...Array(9)].map((_, i) => (
          <path key={i} transform={`translate(0 ${(i - 4) * 15})`} d="M1070 655Q880 700 900 735Q930 775 1180 815Q1390 860 1330 915Q1200 985 900 1010T420 1085" opacity={0.3 + 0.35 * rnd(i)} strokeWidth={3 + 3 * rnd(i * 3)} strokeDasharray={`${40 + 50 * rnd(i * 5)} ${120 + 130 * rnd(i * 7)}`} strokeDashoffset={-t * (70 + 30 * rnd(i * 9)) - i * 90} />
        ))}
      </g>
    </g>
  );
};
const Splash: React.FC<{t: number; a: number; x: number; y: number; n?: number}> = ({t, a, x, y, n = 18}) => {
  const d = t - a;
  if (d < 0 || d > 1.3) return null;
  return (
    <g>
      {[0, 0.2, 0.4].map((b) => d > b && <ellipse key={b} cx={x} cy={y} rx={30 + 190 * (d - b)} ry={8 + 42 * (d - b)} fill="none" stroke="#fff" strokeWidth={6} opacity={cl(1 - (d - b) * 1.1)} />)}
      {[...Array(n)].map((_, i) => {
        const v = 300 + 420 * rnd(i * 3), g = -Math.PI / 2 + (rnd(i * 7) - 0.5) * 2.2, X = Math.cos(g) * v * d, Y = Math.sin(g) * v * d + 900 * d * d;
        return Y > 10 ? null : <path key={i} transform={`translate(${x + X} ${y + Y}) scale(${0.6 + 0.9 * rnd(i)})`} d="M0 -18Q14 2 0 12Q-14 2 0 -18Z" fill="#9be0f5" stroke="#2f8fc4" strokeWidth={4} />;
      })}
    </g>
  );
};
const Rock: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-300 20Q-330 -150 -240 -290Q-190 -430 -40 -470Q120 -500 210 -380Q290 -280 300 -120Q320 -30 290 24Z" fill="#8d8aa0" />
    <path d="M-240 -290Q-190 -430 -40 -470Q120 -500 210 -380Q150 -430 40 -410Q-110 -400 -240 -290Z" fill="#7dbb4e" />
    <path d="M-190 -372Q-60 -470 90 -458Q-40 -440 -190 -372Z" fill="#a5d768" />
    <path d="M-262 -60Q-270 -190 -200 -270L-214 -120ZM222 -40Q262 -150 210 -270L190 -130Z" fill="#aba8bd" />
    <path d="M-176 20Q-196 -250 -90 -340Q0 -400 100 -336Q196 -240 176 20Z" fill="#6a6682" />
    <path d="M-152 20Q-168 -236 -78 -316Q0 -366 84 -312Q166 -226 152 20Z" fill="#2e2946" />
    <g fill="none" stroke="#5d5976" strokeWidth={5} strokeLinecap="round" opacity={0.55}><path d="M-250 -190l34 22l-8 40M232 -210l-26 34l14 30M-120 -392l26 24M110 -388l-16 26M-276 -40l30 -14M262 -60l-26 -16" /></g>
    <g fill="#8fd15a">{[...Array(15)].map((_, i) => <path key={i} transform={`translate(${-236 + i * 32} ${-300 - 150 * Math.sin(((i + 1) / 16) * Math.PI)}) rotate(${sn(0, 1) + (i - 7) * 7})`} d="M-9 24Q-10 -14 -16 -26Q-2 -18 0 6Q4 -22 14 -30Q8 -6 12 24Z" />)}</g>
    {[[-130, 0.9], [124, 0.8]].map(([q, j]) => <path key={q} d={`M${q} ${-300 - 60 * j}q-10 40 4 ${90 * j}q12 ${40 * j} -2 ${80 * j}`} fill="none" stroke="#67b457" strokeWidth={8} strokeLinecap="round" />)}
    {[-226, -190, 196, 236].map((q, i) => <path key={i} d={`M${q - 30} 26Q${q - 20} -24 ${q - 34} -40Q${q - 6} -26 ${q} 6Q${q + 4} -40 ${q + 26} -52Q${q + 14} -10 ${q + 30} 26Z`} fill={i % 2 ? '#67b457' : '#4f9a4a'} />)}
  </g>
);
const Says: React.FC<{t: number; at: [number, number]; text: string; sign: string; x: number; y: number; size?: number}> = ({t, at, text, sign, x, y, size = 120}) => <Word t={t} text={text} hot={[sign, 2]} hotC="#ffb000" c="#e0353f" x={x} y={y} size={size} show={at} />;
/** the ride: the bear on the elephant's back */
const Duo: React.FC<{t: number; x: number; y: number; flip?: boolean; look: Dir; hop?: number; talk?: [number, number]}> = ({t, x, y, flip, look, hop, talk}) => (
  <g>
    <Bear t={t} x={x + (flip ? 128 : -128)} y={y - 218} flip={flip} look={look} eyes="wide" mouth="smile" talk={talk} hop={hop !== undefined ? hop + 0.08 : undefined} high={52} shade={0} />
    <Ele t={t} x={x} y={y} flip={flip} look={look} hop={hop} high={46} talk={talk} />
  </g>
);

// ---- the scenes
const S0: React.FC<{t: number}> = ({t}) => {
  const nose = wd(0, 'एक') + 0.1, ears = wd(0, 'दो'), all = wd(0, 'पूरा'), first = wd(0, 'पहली'), world = wd(0, 'दुनिया'),
    x = 620, y = 925, k = BH / 856, out = all + 0.05,
    sniff = sn(t, 0.35) * 2;
  const inside = <Bear t={t} x={x} y={y} eyes="wide" look="front" mouth="line" shade={0} />;
  return (
    <Stage t={t} place="forest" h={H} shots={[[0, 640, 720, 1.9], [ears, 635, 680, 2], [all - 0.3, 660, 690, 1.8], [first, 830, 640, 1.35], [world + 0.3, 960, 560, 1.06]]} front={<Near t={t} kind="leaves" side="right" />}>
      <Rock x={x} y={y} />
      <clipPath id="s0n"><circle cx={x + 50 * k} cy={y - 568 * k + sniff + (1 - pr(t, nose, nose + 0.35, back)) * 30} r={Math.max(0.01, 72 * k * pr(t, nose, nose + 0.35, back))} /></clipPath>
      <clipPath id="s0e"><ellipse cx={x - 166 * k} cy={y - 750 * k} rx={66 * k} ry={70 * k} /><ellipse cx={x + 134 * k} cy={y - 776 * k} rx={58 * k} ry={60 * k} /></clipPath>
      {t < out && <g clipPath="url(#s0n)">{inside}</g>}
      {t > ears && t < out && <g clipPath="url(#s0e)" transform={`translate(0 ${(1 - pr(t, ears, ears + 0.3, back)) * 70 + Math.abs(sn(t, 0.7)) * -5})`}>{inside}</g>}
      {t >= out && <Bear t={t} walk={[[out, x, y], [out + 0.5, x + 60, y], [first, 760, y], [world - 0.1, 960, y]]} y={y} flip={false} hop={[out, world]} eyes={[[0, 'wide']]} look={[[0, 'front'], [first, 'up'], [world, 'me']]} mouth={[[0, 'line'], [first, 'o'], [world, 'smile']]} arms={[[[0, -42], [world, 6]], [[0, 42], [world, -6]]]} />}
      <Snail t={t} walk={[[0, 1130, 950], [8, 1180, 950]]} />
      <Butterfly t={t} x={kf(t, [[all, 980], [world + 0.6, 1480]])} y={kf(t, [[all, 760], [world, 480], [L(1), 380]]) + sn(t, 0.9) * 22} s={0.62} a={20} />
    </Stage>
  );
};

/** the meadow by the river; everything else goes inside */
const Meadow: React.FC<{t: number; shots: [number, number, number, number][]; sun?: number; sunMood?: any; knocks?: number[]; children?: React.ReactNode}> = ({t, shots, sun = -9, sunMood = 'happy', knocks, children}) => (
  <Stage t={t} place="hills" h={H} floor={925} shots={shots} knocks={knocks} front={<Near t={t} kind="flowers" side="left" />}>
    <clipPath id="sky"><path d="M0 -80H1920V560L1700 510L1300 512L1000 540L700 530L400 560H0Z" /></clipPath>
    <g clipPath="url(#sky)"><Sun t={t} w={200} walk={[[sun - 0.6, 1300, 760], [sun + 0.5, 1300, 420]]} y={420} mood={sunMood} /></g>
    <River t={t} />
    {children}
  </Stage>
);

const S1: React.FC<{t: number}> = ({t}) => {
  const up = wd(1, 'चमका'), wow = wd(1, 'कितना'), ele = wd(1, 'हाथी'), thinks = wd(1, 'समझा'), says = wd(1, 'सूरज', 2), one = wd(1, 'एक');
  return (
    <Meadow t={t} sun={up} sunMood={[[0, 'happy'], [one, 'proud']]} shots={[[L(1) - 1, 1000, 520, 1.15], [up + 0.4, 1000, 520, 1.25], [wow, 860, 600, 1.55], [ele, 660, 590, 1.5], [says, 640, 570, 1.5], [one, 800, 520, 1.25], [L(2), 840, 520, 1.3]]}>
      <Ele t={t} walk={[[wow - 0.9, -260], [ele + 0.1, 400]]} y={912} pose={[[0, 'stand'], [thinks, 'sit'], [says - 0.1, 'stand']]} look={[[0, 'front'], [thinks, 'up'], [says, 'upfront'], [one, 'me']]} hop={one - 0.1} high={50} talk={[says, LE(1)]} />
      <Bear t={t} x={815} look={[[0, 'upfront'], [ele, 'back'], [says, 'back'], [one + 0.2, 'me']]} eyes={[[0, 'wide'], [one + 0.2, 'open']]} mouth={[[0, 'line'], [up, 'o'], [ele, 'smile'], [one, 'line']]} arms={[[[0, -40], [wow - 0.1, 8], [one + 0.1, -44]], [[0, 40], [wow - 0.1, -8], [one + 0.1, 44]]]} hop={wow - 0.1} a={t > one + 0.2 ? 0 : -4} talk={[wow, wow + 0.6]} />
      <Snail t={t} walk={[[7, 560, 962], [16, 610, 962]]} />
      <Say t={t} at={[wow, ele + 0.25]} x={1040} y={470} to={[915, 690]} text="कितना!" />
      <Say t={t} at={[thinks, says - 0.1]} x={690} y={330} to={[520, 560]} think text="1, 2, 3?" />
      <Say t={t} at={[one - 0.1, L(2)]} x={640} y={330} to={[560, 590]} text="1" size={110} />
    </Meadow>
  );
};

// the leaves of the branch: [x, y, turn]; the first three are counted
const LEAF: [number, number, number][] = [[1290, 470, 8], [1400, 478, -6], [1510, 470, 4], [1180, 430, 20], [1230, 372, -50], [1345, 390, -30], [1455, 392, 30], [1560, 400, -14]];
const Branch: React.FC<{t: number; wind: number; count: number[]}> = ({t, wind, count}) => (
  <g>
    <path d="M1830 236Q1700 300 1560 364L1420 392Q1290 410 1150 394L1420 410L1570 394Q1740 350 1850 318Z" fill="#5a3a28" stroke="#5a3a28" strokeWidth={8} strokeLinejoin="round" />
    <path d="M1790 276Q1690 322 1560 372L1420 396Q1290 408 1190 396" fill="none" stroke="#8a6242" strokeWidth={7} strokeLinecap="round" />
    {[...Array(13)].map((_, i) => <path key={i} transform={`translate(${1822 + Math.cos(i * 2.1) * 46} ${292 + Math.sin(i * 1.7) * 52}) rotate(${i * 47 + sn(t, 3, i * 0.2) * 5}) scale(${0.9 + 0.4 * rnd(i)})`} d="M0 -62Q34 -22 0 46Q-34 -22 0 -62Z" fill={['#5aa83e', '#4d8f38', '#77b94a'][i % 3]} stroke="#3c6f2a" strokeWidth={4} />)}
    {LEAF.map(([x, y, a], i) => {
      const lit = i < count.length ? cl((t - count[i]) / 0.15) : 0,
        w = cl((t - wind) / 0.25),
        hop = lit ? Math.exp(-5 * (t - count[i])) * Math.abs(Math.sin((t - count[i]) * 12)) * 26 : 0,
        fy = -12 * (i < 4 ? 1 : 0);
      return (
        <g key={i} transform={`translate(${x + sn(t, 0.42, i * 0.27) * 26 * w} ${y + fy - hop}) rotate(${a + sn(t, 2.8, i * 0.2) * 5 + sn(t, 0.36, i * 0.31) * 34 * w}) scale(1.15)`}>
          <path d="M0 -62Q34 -22 0 46Q-34 -22 0 -62Z" fill={lit ? '#ffd23a' : ['#6fbf45', '#8fd15a', '#5aa83e'][i % 3]} stroke="#3c6f2a" strokeWidth={5} />
          <path d="M0 -50V30" stroke="#3c6f2a" strokeWidth={4} opacity={0.6} />
        </g>
      );
    })}
    {count.map((a, i) => t > a && (
      <text key={i} x={LEAF[i][0] + sn(t, 0.5, i * 0.3) * 30 * cl((t - wind) / 0.25)} y={LEAF[i][1] - 125 + 900 * Math.max(0, t - wind - 0.25 - i * 0.12) ** 2} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={84 * Math.max(0.01, pr(t, a, a + 0.3, back))} fill={RED} stroke="#fff" strokeWidth={12} paintOrder="stroke">{i + 1}</text>
    ))}
  </g>
);
const S2: React.FC<{t: number}> = ({t}) => {
  const tall = wd(2, 'ऊँचा'), wow = wd(2, 'कितना'), leaves = wd(2, 'पत्ते'), n = [wd(2, 'एक', 2), wd(2, 'दो'), wd(2, 'तीन')], oh = wd(2, 'अरे'), stop = wd(2, 'मत');
  const at = (i: number) => LEAF[i][0] - 268;
  return (
    <Stage t={t} place="forest" h={H} shots={[[L(2) - 1, 900, 640, 1.3], [tall - 0.2, 980, 600, 1.35], [tall + 0.7, 1330, 300, 1.5], [wow - 0.1, 1000, 560, 1.3], [leaves, 1150, 560, 1.35], [n[1], 1240, 540, 1.5], [oh, 1260, 540, 1.5], [L(3), 1230, 560, 1.4]]} knocks={[stop]} front={<Near t={t} kind="grass" side="left" />}>
      <Branch t={t} wind={oh - 0.1} count={n} />
      <Ele t={t} walk={[[wow - 0.6, 330], [n[0] - 0.1, at(0)], [n[1] - 0.45, at(0)], [n[1] - 0.05, at(1)], [n[2] - 0.3, at(1)], [n[2], at(2)]]} y={925} look={[[0, 'front'], [leaves, 'upfront'], [stop - 0.2, 'up']]} eyes={[[0, 'open'], [oh, 'wide']]} hop={stop - 0.1} high={40} talk={[n[0], LE(2)]} />
      <Bear t={t} walk={[[L(2) - 0.4, 420], [tall - 0.1, 800]]} y={950} look={[[0, 'front'], [tall - 0.1, 'upfront'], [leaves, 'front'], [oh, 'me'], [stop, 'upfront']]} eyes={[[0, 'open'], [tall - 0.1, 'wide'], [leaves, 'open']]} mouth={[[0, 'smile'], [tall, 'o'], [leaves, 'line']]} arms={[[[0, -40], [wow - 0.1, 8], [leaves + 0.3, -42]], [[0, 40], [wow - 0.1, -8], [leaves + 0.3, 42]]]} a={kf(t, [[tall - 0.1, 0], [tall + 0.3, -13], [leaves, -11], [leaves + 0.4, 0]])} hop={wow - 0.05} talk={[wow, wow + 0.5]} />
      <Snail t={t} walk={[[15, 1010, 985], [24, 1060, 985]]} />
      <Say t={t} at={[wow, leaves + 0.1]} x={990} y={440} to={[880, 690]} text="कितना!" />
    </Stage>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const red = wd(3, 'लाल'), wow = wd(3, 'कितना'), ele = wd(3, 'हाथी'), think = wd(3, 'सोचकर'), two = wd(3, 'दो'), ban = wd(3, 'केले');
  return (
    <Stage t={t} place="forest" h={H} floor={930} shots={[[L(3) - 1, 900, 800, 1.9], [red + 0.5, 880, 760, 1.9], [wow, 840, 700, 1.6], [ele, 960, 680, 1.45], [two - 0.2, 980, 700, 1.5], [ban + 0.2, 930, 760, 1.75], [L(4), 920, 760, 1.8]]} front={<Near t={t} kind="flowers" side="right" />}>
      <Ele t={t} walk={[[wow + 0.2, 1900], [think - 0.2, 1230]]} y={900} flip={t > think - 0.2 ? true : undefined} pose={[[0, 'stand'], [think, 'sit'], [two - 0.1, 'stand']]} look={[[0, 'front'], [think, 'up'], [two, 'downfront'], [ban + 0.3, 'me']]} hop={two - 0.1} high={50} talk={[two, LE(3)]} />
      <Poppy t={t} x={885} y={955} s={Math.max(0.01, pr(t, red - 0.35, red + 0.25, back)) * 1.12} tag={two + 0.1} />
      <Bear t={t} walk={[[L(3) - 0.5, 380], [red + 0.3, 690]]} y={950} a={kf(t, [[red + 0.3, 0], [red + 0.6, 7], [two, 5], [ban, -4]])} look={[[0, 'front'], [red, 'downfront'], [ele, 'front'], [two + 0.1, 'downfront'], [ban + 0.3, 'me']]} eyes={[[0, 'open'], [red, 'wide'], [ele, 'open'], [two, 'wide'], [ban + 0.3, 'half']]} mouth={[[0, 'smile'], [red, 'o'], [ele, 'smile'], [two, 'line']]} brow={[[0, 0], [two + 0.2, 1]]} arms={[[[0, -35], [wow - 0.1, 5], [two, -46]], [[0, 38], [wow - 0.1, -8], [two, 46]]]} hop={wow - 0.05} talk={[wow, wow + 0.5]} />
      <Snail t={t} walk={[[22, 1190, 990], [30, 1240, 990]]} />
      <Say t={t} at={[wow, ele + 0.2]} x={930} y={520} to={[795, 705]} text="कितना!" />
      <Say t={t} at={[think, two - 0.1]} x={1000} y={450} to={[1095, 545]} think text="?" size={84} />
    </Stage>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const step = wd(4, 'पानी') + 0.05, in1 = wd(4, 'पड़ा'), jump = wd(4, 'उछला'), cold = wd(4, 'कितनी'), river = wd(4, 'नदी');
  const wet = t > step && t < jump;
  return (
    <Meadow t={t} knocks={[step]} shots={[[L(4) - 1, 660, 690, 1.45], [step - 0.5, 830, 740, 1.6], [in1, 880, 760, 1.95], [jump - 0.1, 880, 720, 1.8], [cold, 830, 560, 1.35], [L(5), 840, 560, 1.32]]}>
      <Ele t={t} x={360} y={905} pose="stand" look={[[0, 'up'], [step, 'front']]} eyes={[[0, 'open'], [step, 'wide']]} />
      <Bear t={t} {...(t < jump ? {walk: [[L(4) - 0.5, 560, 935], [step - 0.1, 905, 972]] as [number, number, number][]} : {walk: [[jump, 905, 972], [jump + 0.5, 800, 925]] as [number, number, number][]})} flip={false} hop={jump} high={210} shake={[step + 0.1, cold + 0.5]} look={[[0, 'down'], [step, 'down'], [in1, 'me'], [cold, 'front'], [river + 0.3, 'me']]} eyes={[[0, 'half'], [step, 'wide']]} brow={[[0, -1], [step, 1]]} mouth={[[0, 'sad'], [step, 'line'], [jump, 'o'], [LE(4), 'smile']]} arms={[[[0, -50], [step, -10], [jump, 14]], [[0, 50], [step, 10], [jump, -14]]]} talk={[cold, LE(4)]} shade={wet ? 0 : 1} />
      {wet && <g><ellipse cx={905} cy={974} rx={96} ry={20} fill="#57b9df" /><ellipse cx={905} cy={966} rx={88 + sn(t, 0.3) * 8} ry={15} fill="none" stroke="#fff" strokeWidth={5} /></g>}
      <Splash t={t} a={step} x={905} y={965} n={10} />
      <Splash t={t} a={jump + 0.03} x={905} y={965} n={26} />
      <g transform="translate(1270 930)">
        <clipPath id="fw"><rect x={-120} y={-300} width={240} height={300} /></clipPath>
        <g clipPath="url(#fw)"><g transform={`translate(0 ${120 - 118 * pr(t, jump + 0.3, jump + 0.7, back) * (1 - pr(t, L(5) + 0.1, L(5) + 0.4))})`} stroke="#5b2c17" strokeWidth={5}>
          <path d="M-40 20Q-52 -66 0 -88Q52 -66 40 20Z" fill="#ff9d3c" /><path d="M0 -88L-14 -112L18 -104Z" fill="#ffc23d" />
          {[-18, 18].map((q) => <g key={q}><circle cx={q} cy={-46} r={15} fill="#fff" /><circle cx={q - 4} cy={-45} r={7} fill="#3a2018" stroke="none" /></g>)}
          <ellipse cy={-16} rx={9} ry={7} fill="#7a2b20" />
        </g></g>
        {t > jump + 0.3 && <ellipse rx={74 + sn(t, 0.8) * 8} ry={13} fill="none" stroke="#fff" strokeWidth={5} />}
      </g>
      <Says t={t} at={[cold, L(5) + 0.3]} text="कितनी ठंडी नदी!" sign="ी" x={760} y={370} size={126} />
    </Meadow>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  const eyes = wd(5, 'आँखें'), ah = wd(5, 'अच्छा'), ask = wd(5, 'पूछ'), no = wd(5, 'नहीं'), you = wd(5, 'तुम्हें'), love = wd(5, 'प्यारा');
  return (
    <Meadow t={t} shots={[[L(5) - 1, 600, 620, 1.5], [eyes, 480, 625, 1.85], [ah - 0.1, 470, 625, 1.9], [ask, 660, 600, 1.45], [you, 700, 590, 1.4], [L(6), 720, 570, 1.5]]}>
      <Ele t={t} x={410} y={912} look={[[0, 'front'], [eyes, 'me'], [ah, 'front']]} eyes={[[0, 'open'], [eyes, 'wide']]} big={ease([[0, 1], [eyes + 0.3, 1.38], [ask, 1.05]], t, 0.35)} hop={[ah, love]} high={60} talk={[ah, LE(5)]} dance={[you + 0.1, L(6)]} />
      <Bear t={t} x={850} flip look={[[0, 'front'], [you, 'me']]} eyes={[[0, 'open'], [ask, 'wide'], [love, 'shut']]} mouth={[[0, 'line'], [you, 'smile']]} arms={[[[0, -44], [you, 8]], [[0, 44], [you, -8]]]} hop={[no, no + 0.45]} high={46} dance={[love, L(6)]} />
      <Snail t={t} walk={[[34, 640, 968], [42, 690, 968]]} />
      {['1', '2', '3'].map((q, i) => {
        const a = ah + 0.15 + i * 0.13, d = Math.max(0, t - a), k = Math.min(1, d / 0.75), b = Math.max(0, d - 0.75);
        return b > 1.1 ? null : <text key={q} x={430 + i * 80 + (i - 0.4) * 130 * d} y={b ? 930 - Math.abs(Math.sin(b * 5)) * 90 * Math.exp(-b * 2) : 462 + 468 * k * k} transform={`rotate(${d * 90 * (i - 0.5)} ${430 + i * 80 + (i - 0.4) * 130 * d} ${462 + 468 * k * k})`} textAnchor="middle" fontWeight={800} fontFamily={fontFamily} fontSize={92} fill={RED} stroke="#fff" strokeWidth={12} paintOrder="stroke" opacity={pr(t, L(5) + 0.1, L(5) + 0.4) * (1 - pr(b, 0.7, 1.1))}>{q}</text>;
      })}
      <Word t={t} text={[[0, '?'], [you, '!']]} x={650} y={440} size={210} c={RED} show={ask - 0.1} jump={[[no, 0], [no + 0.45, 0], [love, 0]]} />
      <Puffs t={t} at={[love, L(6) - 0.6]} x={760} y={560} text="heart" />
    </Meadow>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const a = wd(6, 'कितना'), b = wd(6, 'कितना', 2), c = wd(6, 'कितना', 3), end: [number, number] = [L(6), L(7)];
  if (t < b - 0.12)
    return (
      <Stage t={t} place="forest" h={H} shots={[[L(6) - 1, 1120, 690, 1.5], [a - 0.4, 1120, 690, 1.45], [wd(6, 'ऊँचा') + 0.5, 1260, 460, 1.3], [b, 1290, 430, 1.3]]} front={<Near t={t} kind="grass" side="left" />}>
        <Branch t={t} wind={99} count={[]} />
        <Duo t={t} x={1060} y={925} look={t > a - 0.4 ? 'upfront' : 'me'} hop={wd(6, 'ऊँचा')} talk={[a, b]} />
        <Snail t={t} walk={[[42, 1290, 975], [50, 1340, 975]]} />
        <Says t={t} at={[a, end[1]]} text="कितना ऊँचा पेड़!" sign="ा" x={1180} y={300} />
      </Stage>
    );
  if (t < c - 0.12)
    return (
      <Stage t={t} place="forest" h={H} floor={930} shots={[[b - 1, 950, 720, 1.4], [b, 950, 710, 1.4], [c, 930, 690, 1.47]]} front={<Near t={t} kind="flowers" side="right" />}>
        <Duo t={t} x={1290} y={915} flip look="downfront" hop={wd(6, 'लाल')} talk={[b, c]} />
        <Poppy t={t} x={790} y={960} s={1.25 + 0.3 * pr(t, wd(6, 'लाल') - 0.1, wd(6, 'लाल') + 0.25, back)} />
        <Says t={t} at={[b - 0.05, end[1]]} text="कितना लाल फूल!" sign="ा" x={740} y={525} size={94} />
      </Stage>
    );
  return (
    <Meadow t={t} sunMood="laugh" shots={[[c - 1, 860, 540, 1.3], [c, 860, 540, 1.3], [L(7), 840, 560, 1.38]]}>
      <Duo t={t} x={480} y={912} look="upfront" hop={wd(6, 'गोल')} talk={[c, LE(6)]} />
      <Says t={t} at={[c - 0.05, end[1] - 0.35]} text="कितना गोल सूरज!" sign="ा" x={1080} y={765} size={108} />
    </Meadow>
  );
};

// where the trunk ends when the elephant stands at 420, 912
const [TX, TY] = TIP(420, 912);
const S7: React.FC<{t: number}> = ({t}) => {
  const fly = wd(7, 'तितली'), sit = wd(7, 'बैठी'), you = wd(7, 'तुम'), one = wd(7, 'कितना'), two = wd(7, 'कितनी'), wait = LE(7) + 0.5,
    r = pr(t, sit - 0.2, sit + 0.2),
    x = kf(t, [[L(7) - 0.4, 1350], [fly + 0.3, 960], [wd(7, 'हाथी'), 620], [sit, TX]]) + sn(t, 1.3) * 40 * (1 - r),
    y = kf(t, [[L(7) - 0.4, 330], [fly + 0.3, 560], [wd(7, 'हाथी'), 400], [sit, TY - 26]]) + sn(t, 0.8) * 26 * (1 - r);
  return (
    <Meadow t={t} shots={[[L(7) - 1, 860, 560, 1.35], [fly + 0.3, 800, 560, 1.45], [sit, 660, 590, 1.9], [you, 700, 560, 1.5], [one, 765, 510, 1.36], [L(8), 765, 515, 1.4]]}>
      <Ele t={t} x={420} y={912} look={[[0, 'upfront'], [sit, 'front'], [you, 'me'], [wait + 0.8, 'front']]} eyes={[[0, 'open'], [fly, 'wide'], [you, 'open'], [wait + 0.8, 'cross']]} shake={wait + 1} />
      <Bear t={t} x={850} flip={[[0, false], [fly + 0.6, true]]} look={[[0, 'upfront'], [you, 'me'], [wait, 'upfront'], [wait + 0.7, 'me']]} eyes={[[0, 'wide'], [you, 'open'], [wait, 'wide']]} mouth={[[0, 'o'], [you, 'smile'], [wait, 'line']]} arms={[[[0, -30], [fly, 5], [you, -40], [two, 10]], [[0, 30], [fly, -5], [you, 40], [one, -12], [two, 30]]]} talk={[you, LE(7)]} />
      <Butterfly t={t} x={x} y={y} rest={r} a={mix(sn(t, 0.9) * 20, -6, r)} s={0.95} />
      <Word t={t} tile="card" text="कितना सुंदर" size={66} x={345} y={400} show={one} jump={[[wait, 0], [wait + 1, 0]]} hot={[[0, ['ा', 2]]]} a={sn(t, 2) * 1.5} />
      <Word t={t} tile="card" text="कितनी सुंदर" size={66} x={880} y={400} show={two} jump={[[wait + 0.5, 0], [wait + 1.5, 0]]} hot={[[0, ['ी', 2]]]} a={-sn(t, 2) * 1.5} />
    </Meadow>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const ki = wd(8, 'कितनी'), fly = wd(8, 'तितली'), ele = wd(8, 'हाथी'), sneeze = wd(8, 'छींक'), but = wd(8, 'पर'), not = wd(8, 'नहीं'),
    itch = t > ele && t < but ? cl((t - ele) / 1.2) : 0,
    q = Math.sin(t * 44) * 5 * itch;
  return (
    <Meadow t={t} shots={[[L(8) - 1, 765, 515, 1.4], [fly, 750, 530, 1.42], [ele + 0.3, 610, 610, 2], [but, 600, 600, 2], [not, 640, 590, 1.8], [L(9), 680, 580, 1.55]]}>
      <g transform={`translate(${q} ${-itch * 10 * Math.abs(sn(t, 0.8))}) rotate(${-itch * 4} 420 912)`}>
        <Ele t={t} x={420} y={912} look={[[0, 'front'], [not, 'me']]} eyes={[[0, 'open'], [ele, 'cross'], [but, 'wide']]} />
        <Butterfly t={t} x={TX} y={TY - 26} rest={1} a={-6} s={0.95} />
        {itch > 0 && [0, 1, 2].map((i) => <path key={i} transform={`translate(${TX + 24} ${TY + 10}) rotate(${i * 32 - 10 + sn(t, 0.25, i * 0.3) * 8})`} d="M26 0H54" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={itch} />)}
      </g>
      {t > but && t < L(9) && <path d={`M${560 - 6} ${700 + 60 * pr(t, but, but + 1.2)}q12 18 0 26q-14 -8 0 -26Z`} fill="#8fd8f2" stroke="#2f8fc4" strokeWidth={4} opacity={1 - pr(t, but + 1.2, but + 1.6)} />}
      <Bear t={t} x={850} flip look={[[0, 'upfront'], [but, 'front'], [not, 'me']]} eyes={[[0, 'wide']]} mouth={[[0, 'o'], [fly + 0.6, 'smile'], [sneeze, 'line'], [not, 'smile']]} arms={[[[0, 5], [ele, -35], [sneeze, 14]], [[0, -5], [ele, 35], [sneeze, -14]]]} talk={[ki, ele - 0.1]} hop={ki} high={40} brow={[[0, 0], [sneeze, 1]]} />
      <Word t={t} tile="card" text="कितना सुंदर" size={66} x={345} y={t < ki ? 400 : 400 + 1500 * (t - ki) ** 2} a={(t - ki) * 30 * (t > ki ? 1 : 0)} hot={['ा', 2]} show={[0, ki + 0.8]} />
      {t < ki && <Word t={t} tile="card" text="कितनी सुंदर" size={66} x={880} y={400} hot={['ी', 2]} />}
      <Says t={t} at={[ki, ele + 0.3]} text="कितनी सुंदर तितली!" sign="ी" x={790} y={400} size={118} />
    </Meadow>
  );
};

// what he wants to tell, as small pictures over his head
const Idea: React.FC<{t: number; i: number; a: number; tired: number}> = ({t, i, a, tired}) => {
  if (t < a - 0.1) return null;
  const d = pr(t, tired + i * 0.28, tired + 1.1 + i * 0.28),
    x = -40 - (3 - i) * 118 + 210 + d * (-90 - i * 20), y = -BH - 70 - Math.abs(sn(t, 1.1, i * 0.17)) * 34 * (1 - d) + d * (BH * 0.95 + 20);
  return (
    <g transform={`translate(${x} ${y}) rotate(${d * (i % 2 ? 24 : -24)}) scale(${0.95 * Math.max(0.01, pr(t, a - 0.1, a + 0.3, back)) * (1 - 0.35 * d)})`} opacity={1 - pr(d, 0.85, 1)} stroke="#5b2c17" strokeWidth={5} strokeLinejoin="round">
      <circle r={56} fill="#fffaf0" />
      {i === 0 && <g><circle r={22} fill="#ffc62e" />{[...Array(8)].map((_, j) => <path key={j} transform={`rotate(${j * 45 + t * 20})`} d="M0 -30V-41" strokeWidth={7} strokeLinecap="round" stroke="#f09a1e" />)}</g>}
      {i === 1 && <g><path d="M-7 36V4H7V36Z" fill="#96653c" /><path d="M0 -42Q36 -36 32 -8Q28 14 0 12Q-28 14 -32 -8Q-36 -36 0 -42Z" fill="#67b457" /></g>}
      {i === 2 && <g fill="none" stroke="#2f9bd2" strokeWidth={9} strokeLinecap="round">{[-18, 2, 22].map((q) => <path key={q} d={`M-34 ${q}q9 -12 17 0t17 0t17 0t17 0`} />)}</g>}
      {i === 3 && <g><path d="M0 4V42" stroke="#3f8a3a" strokeWidth={8} />{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} transform={`translate(0 -8) rotate(${q})`} cy={-17} rx={12} ry={15} fill={RED} strokeWidth={4} />)}<circle cy={-8} r={9} fill="#ffd23a" strokeWidth={4} /></g>}
    </g>
  );
};
const S9: React.FC<{t: number}> = ({t}) => {
  const ran = wd(9, 'भागा'), w = ['सूरज', 'पेड़', 'नदी', 'फूल'].map((q) => wd(9, q)), all = wd(9, 'बताना'), but = wd(9, 'पर'), nap = wd(9, 'नींद');
  return (
    <Stage t={t} place="sunset" h={H} dusk={0.15 + 0.45 * pr(t, all, L(10))} shots={[[L(9) - 1, 560, 640, 1.35], [ran, 640, 640, 1.45], [w[3], 980, 620, 1.45], [but, 1180, 640, 1.55], [L(10), 1260, 690, 1.8]]} front={<Near t={t} kind="grass" side="both" />}>
      <g transform="translate(1455 800) scale(0.64)"><Rock x={0} y={0} /></g>
      <Glow x={1455} y={735} r={130 + sn(t, 2) * 6} c="#ffc46b" o={0.75} />
      <Snail t={t} k={0.8} walk={[[62, 800, 880], [71, 850, 880]]} />
      <Act t={t} walk={[[L(9) - 0.5, 200], [ran, 560], [w[3] + 0.2, 1020], [all + 0.4, 1150], [nap, 1180], [L(10) + 0.3, 1260]]} y={930} w={BH * 0.6} h={BH} gait="waddle">
        <Bear t={t} x={0} y={0} shade={0} look={[[0, 'front'], [w[0] - 0.1, 'up'], [all, 'front']]} eyes={[[0, 'open'], [but - 0.2, 'half'], [nap + 0.35, 'shut'], [nap + 0.9, 'half']]} mouth={[[0, 'smile'], [but, 'line'], [nap, 'yawn'], [nap + 0.9, 'line']]} arms={[[[0, 8], [but, -46]], [[0, -8], [but, 46]]]} talk={[w[0], all + 0.4]} a={kf(t, [[but, 0], [nap + 0.5, 6]])} />
        {w.map((a, i) => <Idea key={i} t={t} i={i} a={a} tired={but - 0.2} />)}
      </Act>
      <Puffs t={t} at={[nap + 0.2, L(10)]} x={1330} y={600} text="Z" size={60} />
    </Stage>
  );
};

const DOOR = 'M1186 862Q1140 560 1244 384Q1330 262 1480 244Q1640 246 1726 392Q1806 560 1768 862';
/** the cave from inside: night in the opening, a bed of leaves */
const STAR: [number, number][] = [[1290, 400], [1400, 330], [1500, 420], [1590, 340], [1660, 440], [1345, 480], [1560, 490]];
const S10: React.FC<{t: number}> = ({t}) => {
  const saw = wd(10, 'देखा'), says = wd(10, 'कितनी'), sweet = wd(10, 'प्यारी'), asks = wd(10, 'पूछा'), who = wd(10, 'कौन'), world = wd(10, 'दुनिया'), slept = wd(10, 'सो'), end = LE(10),
    nod = sweet + 0.5,
    cub = {t, h: BH, x: kf(t, [[L(10) - 0.7, 1230], [saw - 0.3, 940], [nod, 940], [nod + 0.8, 782]]), y: kf(t, [[nod, 1000], [nod + 0.8, 1058]])} as const,
    mum = {t, h: 700, x: 600, y: 1075, mum: true, shade: 0, look: [[0, 'downfront'], [world - 0.1, 'front'], [slept, 'downfront'], [end + 0.9, 'me']] as Track<Dir>, eyes: [[0, 'open'], [says, 'wide'], [asks, 'open'], [end + 1.7, 'shut']] as Track<Eyes>, mouth: [[0, 'smile'], [asks, 'line'], [slept, 'smile']] as Track<Mouth>, arms: [[[0, 6], [asks - 0.4, -46]], [[0, 0], [nod + 0.3, 34], [slept, 44]]] as [Track<number>, Track<number>], talk: [who, world + 0.45] as [number, number]},
    sleepy = t > nod;
  return (
    <Stage t={t} place="sunset" air="none" h={H} dusk={1} shots={[[L(10) - 1, 900, 640, 1.35], [saw, 800, 610, 1.5], [sweet, 790, 600, 1.6], [asks, 760, 600, 1.5], [world, 900, 570, 1.3], [slept, 800, 640, 1.5], [end + 0.8, 780, 650, 1.6], [end + 2.4, 1000, 590, 1.16], [end + 5, 1010, 580, 1.13]]}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#3b3f8f" opacity={0.55} />
      <Glow x={1470} y={600} r={430} c="#8fa2ff" o={0.35} />
      {STAR.map(([x, y], i) => {
        const a = end + 1.5 + i * 0.42, lit = cl((t - a) / 0.2);
        return <path key={i} transform={`translate(${x} ${y}) scale(${(0.8 + 0.18 * sn(t, 1.7, i * 0.23)) * (1 + 0.5 * lit * Math.exp(-3 * Math.max(0, t - a)))})`} d="M0 -22L6 -6L22 0L6 6L0 22L-6 6L-22 0L-6 -6Z" fill={lit ? '#ffd84a' : '#fff6d0'} />;
      })}
      <path d="M1100 600Q1260 500 1440 570T1900 530V900H1100Z" fill="#46528f" />
      <path d="M1100 690Q1300 610 1500 690T1900 650V900H1100Z" fill="#56679c" />
      <g>
        <Ele t={t} h={170} x={1440} y={800} look="upfront" eyes="open" hop={STAR.map((_, i) => end + 1.5 + i * 0.42)} high={10} talk={[end + 1.4, end + 6]} />
        <Butterfly t={t} x={TIP(1440, 800, 170)[0]} y={TIP(1440, 800, 170)[1] - 10} rest={1} s={0.4} />
        {(() => {
          const n = STAR.filter((_, i) => t > end + 1.5 + i * 0.42).length;
          return n ? <Say t={t} at={[end + 1.5, end + 9]} x={1300} y={640} to={[1390, 690]} text={String(n)} size={56} /> : null;
        })()}
      </g>
      <path fillRule="evenodd" d={`M-80 -80H2000V1180H-80Z${DOOR}Z`} fill="#8674a8" />
      <g fill="#9686ba">
        {[[90, 420, 1.3, 8], [300, 250, 1.1, -12], [560, 190, 1, 10], [880, 210, 1.2, -6], [1060, 420, 1, 14], [960, 620, 0.8, -10], [140, 720, 1.1, -8], [1090, 690, 0.7, 6], [380, 480, 0.8, 16], [1860, 520, 1, 4], [1840, 260, 1.1, -14]].map(([x, y, k, q], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${q}) scale(${k})`}>
            <path d="M-110 30Q-120 -40 -50 -64Q40 -84 96 -44Q128 0 100 46Q20 78 -60 62Z" />
            <path d="M-110 30Q-60 62 20 60Q80 56 100 46Q20 84 -60 66Q-96 54 -110 30Z" fill="#6c5c90" />
            <path d="M-60 -44Q0 -66 60 -46" fill="none" stroke="#b3a4d4" strokeWidth={7} strokeLinecap="round" />
          </g>
        ))}
      </g>
      <path d={DOOR} fill="none" stroke="#6c5c90" strokeWidth={44} strokeLinejoin="round" />
      <path d={DOOR} fill="none" stroke="#b9abdb" strokeWidth={16} strokeLinejoin="round" />
      <path d="M-80 872Q160 836 420 860T900 850T1190 856H1764Q1860 840 2000 862V1180H-80Z" fill="#a08fbe" />
      <path d="M1190 856H1764L1560 1180H760Z" fill="#cfcaf6" opacity={0.42} />
      {[[1120, 905, 0.5], [1820, 930, 0.8], [90, 960, 0.9], [1700, 1030, 0.45]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-70 20Q-76 -40 -10 -48Q62 -46 74 20Z" fill="#7d6c9f" /><path d="M-44 -18Q-20 -40 22 -34" fill="none" stroke="#b3a4d4" strokeWidth={8} strokeLinecap="round" /></g>)}
      <path d="M-80 -80H2000V40Q1900 110 1820 60Q1760 190 1690 70Q1540 130 1420 70Q1280 110 1180 70Q1110 250 1030 80Q800 130 640 70Q560 250 470 80Q300 140 200 70Q120 200 -80 100Z" fill="#6c5c90" />
      {[[250, 190], [760, 150], [1140, 200]].map(([x, l], i) => <g key={i} transform={`translate(${x} 60) rotate(${sn(t, 4, i * 0.3) * 2})`}><path d={`M0 0Q14 ${l * 0.5} 0 ${l}`} fill="none" stroke="#5f9a58" strokeWidth={8} strokeLinecap="round" />{[0.3, 0.55, 0.8, 1].map((q, j) => <ellipse key={j} cx={j % 2 ? 16 : -12} cy={l * q} rx={17} ry={9} transform={`rotate(${j % 2 ? 24 : -24} 0 ${l * q})`} fill="#79b765" />)}</g>)}
      <Glow x={620} y={640} r={560} c="#ffdca0" o={0.5} />
      <Sparks t={t} n={12} x={120} y={200} w={980} h={420} r={9} c="#fff3b0" />
      <ellipse cx={640} cy={985} rx={500} ry={92} fill="#6a9a4c" />
      <Bear {...mum} />
      <Bear {...cub} flip eyes={[[0, 'half'], [saw - 0.2, 'open'], [nod, 'half'], [nod + 0.5, 'shut']]} look="upfront" mouth={[[0, 'line'], [saw, 'smile'], [nod, 'yawn'], [nod + 0.7, 'line']]} arms={[[[0, -44], [saw, 0], [nod + 0.4, -38]], [[0, 44], [saw, 0], [nod + 0.4, 12]]]} a={kf(t, [[nod + 0.1, 0], [nod + 0.9, -13]]) + (sleepy ? sn(t, 2.6) * 0.8 : 0)} talk={[says, sweet + 0.35]} shade={0} />
      <g>
        {[...Array(46)].map((_, i) => {
          const x = 130 + i * 22 + rnd(i) * 20, y = 985 + 42 * Math.sin((i / 46) * Math.PI) + rnd(i * 3) * 50;
          return <path key={i} transform={`translate(${x} ${y}) rotate(${-70 + rnd(i * 7) * 140}) scale(1.5)`} d="M0 -40Q24 -10 0 34Q-24 -10 0 -40Z" fill={['#8fc656', '#6fae4b', '#c8d65a', '#e0b84c'][i % 4]} stroke="#4f7d35" strokeWidth={3} />;
        })}
      </g>
      <Snail t={t} walk={[[70, 1150, 985], [84, 1215, 985]]} flip={false} />
      <Say t={t} at={[says, asks - 0.2]} x={1020} y={440} to={[985, 745]} text="कितनी प्यारी!" size={66} />
      <Say t={t} at={[who, slept - 0.1]} x={960} y={330} to={[720, 440]} text="कौन, दुनिया?" size={60} />
      <Puffs t={t} at={[nod + 1.3, end + 1.2]} x={900} y={690} text="Z" size={54} />
      <Puffs t={t} at={[end + 1.2, end + 2.2]} x={690} y={330} text="heart" size={50} />
    </Stage>
  );
};

const wrap = (C: React.FC<{t: number}>, i: number, o: number, kind: 'leaves' | 'petals' | 'round'): React.FC<{t: number}> => ({t}) => <g><C t={t} />{i >= 0 && <Change t={t} at={cutAt(i)} kind={kind} />}{o >= 0 && <Change t={t} at={cutAt(o)} kind={kind} />}</g>;
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffc23d', 1000, 420]},
  {C: wrap(S2, -1, 3, 'leaves'), k: 'zoom', from: ['#8fd15a', 1000, 620]},
  {C: wrap(S3, 3, -1, 'leaves'), k: 'cut'},
  {C: S4, from: ['#4fb4ea', 900, 760]},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#ff7d6b', 700, 520]},
  {C: S7, k: 'cut'},
  {C: S8, k: 'cut'},
  {C: S9, from: ['#ffb347', 700, 640]},
  {C: S10, from: ['#5b4a8c', 1310, 620]},
];
