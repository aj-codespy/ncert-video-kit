// "One भुट्टा, but How Many भुट्टे?" One thing ends in आ, more than one ends in ए.
import React from 'react';
import {L, LE, Pic, Rain, back, cl, fontFamily, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Act, Animal, Puffs, Say, Stage, Thing, Who, Word, ease} from '@class1';

// one size for the whole film: a grown-up is 620 high, the ground is at 960
const H = 620,
  G = 960,
  TOP = 700, // the counter of the cart
  SHOP = 1300; // the middle of the cart
const INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// ---- our own props
const Grain: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-5 9Q-15 -4 -9 -11Q0 -16 9 -11Q15 -4 5 9Q0 12 -5 9Z" fill="#ffc92b" {...K} strokeWidth={3} />
    <path d="M-5 8Q-7 4 -6 2Q0 -2 6 2Q7 4 5 8Q0 11 -5 8Z" fill="#fff3cf" />
    <path d="M-6 -5Q-5 -9 0 -10" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);
/** a roasted cob: the bottom at 0,0, 190 high. eaten: 0 = full, 1 = bare */
const Cob: React.FC<{eaten?: number; s?: number; a?: number}> = ({eaten = 0, s = 1, a = 0}) => (
  <g transform={`rotate(${a}) scale(${s})`}>
    <path d="M-30 -40Q-62 -84 -46 -122Q-22 -96 -14 -40ZM30 -40Q62 -84 46 -122Q22 -96 14 -40Z" fill="#7fbf52" {...K} strokeWidth={4} />
    <path d="M-22 -30V-150Q-20 -186 0 -188Q20 -186 22 -150V-30Z" fill="#f3dfae" {...K} strokeWidth={4} />
    <path d="M-10 -60v5M6 -90v5M-7 -120v5M9 -146v5M0 -40v5M-2 -165v5" stroke="#cfae6a" strokeWidth={4} strokeLinecap="round" />
    {[...Array(10)].map((_, r) => {
      if (r + 0.5 < eaten * 10) return null;
      const y = -184 + r * 14.6,
        half = r === 0 ? 15 : r === 1 ? 23 : 28;
      return [0, 1, 2, 3].map((c) => (
        <rect key={`${r}${c}`} x={-half + (c * half) / 2} y={y} width={half / 2} height={14.6} rx={5} fill={rnd(r * 7 + c * 3) > 0.84 ? '#b9701f' : rnd(r * 5 + c) > 0.5 ? '#ffd23a' : '#ffc01f'} stroke="#a8651a" strokeWidth={2.5} />
      ));
    })}
    <path d="M-34 -50Q-38 -14 -12 0H12Q38 -14 34 -50Q16 -30 0 -62Q-16 -30 -34 -50Z" fill="#93cf5f" {...K} strokeWidth={4} />
  </g>
);
/** one banana, the bottom at 0,0, 120 high */
const Banana: React.FC<{s?: number; ghost?: boolean; t?: number}> = ({s = 1, ghost, t = 0}) => (
  <g transform={`scale(${s})`}>
    <path d="M-24 -112Q-10 -116 -8 -104Q14 -60 32 -12Q30 2 14 -2Q-42 -28 -28 -98Z" transform="rotate(6)" fill={ghost ? '#fff6d0' : '#ffdb3d'} {...K} {...(ghost ? {stroke: '#c9a227', strokeDasharray: '12 9', strokeDashoffset: -t * 16} : {})} />
    {!ghost && <path d="M-17 -90Q-14 -44 14 -16" transform="rotate(6)" stroke="#e0a91c" strokeWidth={5} fill="none" strokeLinecap="round" />}
    {!ghost && <path d="M-24 -112l10 -3" transform="rotate(6)" stroke="#7a5a1c" strokeWidth={11} strokeLinecap="round" />}
  </g>
);
/** an open umbrella, held at 0,0; len = the stick up to the top, r = half its width, open 0 to 1 */
const Umb: React.FC<{len: number; r: number; c: string; a?: number; open?: number}> = ({len, r, c, a = 0, open = 1}) => {
  const k = 0.12 + 0.88 * open,
    w = r * k,
    h = r * (1.15 - 0.3 * open),
    bow = (q: number) => `Q${q} ${h * 0.8 - r * 0.12} `;
  return (
    <g transform={`rotate(${a})`} {...K}>
      <path d={`M0 ${-len}V24Q0 42 -15 40Q-26 38 -25 26`} fill="none" strokeWidth={10} />
      <g transform={`translate(0 ${-len})`}>
        <path d={`M${-w} ${h * 0.8}Q${-w * 0.94} 0 0 -6Q${w * 0.94} 0 ${w} ${h * 0.8}${bow(w * 0.83)}${w * 0.66} ${h * 0.8}${bow(w * 0.5)}${w * 0.33} ${h * 0.8}${bow(w * 0.16)}0 ${h * 0.8}${bow(-w * 0.16)}${-w * 0.33} ${h * 0.8}${bow(-w * 0.5)}${-w * 0.66} ${h * 0.8}${bow(-w * 0.83)}${-w} ${h * 0.8}Z`} fill={c} />
        <path d={`M0 -6Q${-w * 0.36} ${h * 0.3} ${-w * 0.33} ${h * 0.8}${bow(-w * 0.16)}0 ${h * 0.8}${bow(w * 0.16)}${w * 0.33} ${h * 0.8}Q${w * 0.36} ${h * 0.3} 0 -6Z`} fill="#fff" opacity={0.42} stroke="none" />
        <path d="M0 -6V-22" strokeWidth={9} />
      </g>
    </g>
  );
};
const RED = '#ff6f61',
  UMB = [RED, '#4fb4ea', '#ffc23d', '#68c466'];
const Steam: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none">
    {[0, 1, 2].map((i) => {
      const q = (t * 0.7 + i / 3) % 1;
      return <path key={i} d={`M${(i - 1) * 24} ${-q * 80}q${12 * sn(t, 1.3, i * 0.3)} -18 0 -34q${-12 * sn(t, 1.3, i * 0.3)} -16 0 -32`} opacity={0.85 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);
/** grains that fly in an arc from the cob to a mouth */
const Flight: React.FC<{t: number; a: number; from: [number, number]; to: [number, number]; n?: number; up?: number}> = ({t, a, from, to, n = 6, up = 110}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t - a - i * 0.07) / 0.45;
      if (q < 0 || q > 1) return null;
      return <g key={i} transform={`translate(${mix(from[0], to[0], q)} ${mix(from[1], to[1], q) - Math.sin(q * Math.PI) * (up + i * 12)}) rotate(${q * 300 + i * 50})`}><Grain s={1.2} /></g>;
    })}
  </g>
);
/** the word for one turns into the word for many: the last sign falls off and the new one lands at `at` */
const Turn: React.FC<{t: number; one: string; many: string; at: number; x: number; y: number; size: number; show?: number | [number, number]; card?: boolean; old?: any; neu?: any; jump?: any}> = ({t, one, many, at, x, y, size, show, card, old = ['ा', 1], neu = ['े', 1], jump}) => (
  <Word t={t} text={[[0, one], [at - 0.28, many]]} x={x} y={y} size={size} show={show} tile={card ? 'card' : undefined} hot={[[0, old], [at - 0.28, neu]]} leave={[[at - 0.75, old]]} arrive={[[at, neu]]} jump={jump} />
);
/** things that come one by one, each with its number */
const Row: React.FC<{t: number; at: number[]; x: number; gap: number; y?: number; children: React.ReactNode; top: number; count?: boolean}> = ({t, at, x, gap, y = TOP, children, top, count}) => (
  <g>
    {at.map((a, i) => (
      <g key={i}>
        <Act t={t} x={x + i * gap} y={y} w={50} h={110} drop={a < 0 ? undefined : a} shade={0}>{children}</Act>
        {count && t > Math.max(a, at[1] - 0.6) && <text x={x + i * gap} y={y - top} textAnchor="middle" fontWeight={800} fontFamily={fontFamily} fontSize={64 * Math.max(0.01, pr(t, Math.max(a, at[1] - 0.6), Math.max(a, at[1] - 0.6) + 0.3, back))} fill="#ef4f5f" stroke="#fff" strokeWidth={12} paintOrder="stroke">{i + 1}</text>}
      </g>
    ))}
  </g>
);

/** Papa with his one umbrella; cob = [how much is eaten, tilt] or nothing */
const Papa: React.FC<{t: number; cob?: [number, number]; umb?: boolean; [k: string]: any}> = ({t, cob, umb = true, ...p}) => (
  <Who t={t} name="papa" pose="carry" {...p} hold={<g>{umb && <Umb len={415} r={225} c={RED} a={-8 + sn(t, 3.3) * 1.5} />}{cob && <g transform="translate(40 6)"><Cob eaten={cob[0]} a={cob[1]} /></g>}</g>} />
);
/** Dada keeps one grain in his moustache from the moment he has eaten; wet = it drips */
const Dada: React.FC<{t: number; wet?: number; crumb?: boolean; [k: string]: any}> = ({t, wet, crumb = true, ...p}) => (
  <Who t={t} name="dada" {...(p as any)} hat={<g>
    {crumb && <g transform="translate(16 86) rotate(20)"><Grain s={0.55} /></g>}
    {wet !== undefined && t > wet && [-1, 1].map((d) => {
      const q = (t * 1.5 + (d > 0 ? 0.5 : 0)) % 1;
      return <path key={d} transform={`translate(${d * 17} ${92 + q * q * 190}) scale(${0.9 + 0.7 * cl(q * 5)})`} d="M0 -12Q10 2 0 8Q-10 2 0 -12Z" fill="#6cc4f5" stroke="#2f7fb0" strokeWidth={2.5} opacity={1 - q * 0.5} />;
    })}
  </g>} />
);

// ---- the shop: a cart with a stove on the left, a tray on the right and its board in front
const Cart: React.FC<{t: number; children?: React.ReactNode; chacha: any; word?: React.ReactNode}> = ({t, children, chacha, word}) => (
  <g>
    <path d={`M${SHOP - 322} ${TOP}V330M${SHOP + 322} ${TOP}V330`} stroke="#9a6a3c" strokeWidth={16} />
    <Who t={t} name="shopkeeper" x={SHOP} y={G + 4} shade={0} {...chacha} />
    <rect x={SHOP - 340} y={TOP - 6} width={680} height={226} rx={14} fill="#e9a24b" {...K} />
    <rect x={SHOP - 356} y={TOP - 14} width={712} height={30} rx={12} fill="#c9802f" {...K} />
    <rect x={SHOP - 322} y={TOP - 22} width={300} height={16} rx={6} fill="#5d5560" {...K} />
    {[...Array(11)].map((_, i) => <circle key={i} cx={SHOP - 306 + i * 27} cy={TOP - 20} r={9 + 2 * sn(t, 1.1, i * 0.37)} fill={i % 2 ? '#ff8a3c' : '#ef5f3a'} opacity={0.75 + 0.25 * sn(t, 0.9, i * 0.21)} />)}
    <rect x={SHOP + 62} y={TOP - 22} width={264} height={16} rx={6} fill="#7cc6ee" {...K} />
    {[-210, 210].map((d) => <g key={d} {...K}><circle cx={SHOP + d} cy={G - 30} r={44} fill="#8a5a3c" /><circle cx={SHOP + d} cy={G - 30} r={13} fill="#ffd23a" /></g>)}
    {word}
    {children}
    <g {...K}>
      {[...Array(8)].map((_, i) => <path key={i} d={`M${SHOP - 300 + i * 75} 262L${SHOP - 368 + i * 92} 344Q${SHOP - 322 + i * 92} ${384 + sn(t, 2.2, i * 0.2) * 5} ${SHOP - 276 + i * 92} 344L${SHOP - 225 + i * 75} 262Z`} fill={i % 2 ? '#fff8e6' : '#4fb4ea'} />)}
    </g>
  </g>
);
const Market: React.FC<{t: number; shots: [number, number, number, number][]; heavy?: boolean; knocks?: number[]; children: React.ReactNode}> = ({t, shots, heavy, knocks, children}) => (
  <Stage t={t} place="market" h={H} floor={G} air="rain" dusk={0.2} shots={shots} knocks={knocks} front={heavy ? <Rain t={t} n={120} o={0.6} /> : undefined}>
    {children}
  </Stage>
);
const Street: React.FC<{t: number; shots: [number, number, number, number][]; children: React.ReactNode}> = ({t, shots, children}) => (
  <Stage t={t} place="rain" h={H} floor={G} shots={shots}>
    {children}
  </Stage>
);
const cobs = [wd(4, 'एक'), wd(4, 'दो', 2), wd(4, 'तीन'), wd(4, 'चार')];
const COB = <Cob s={0.82} />;
const BAN = <Banana s={0.95} />;

const S0: React.FC<{t: number}> = ({t}) => {
  const one = wd(0, 'भुट्टा'), hot = wd(0, 'गरम-गरम'), only = wd(0, 'बस');
  return (
    <Street t={t} shots={[[0, 800, 480, 1.12], [one, 840, 560, 1.3], [hot, 860, 560, 1.45], [L(1), 860, 560, 1.3]]}>
      <Animal t={t} id="crow" x={440} y={290} hop={[one + 0.2, only]} high={24} shade={0} />
      <Papa t={t} walk={[[0, 330], [1.9, 700]]} cob={[0, 12]} mood={[[0, 'happy'], [hot, 'wow'], [only, 'proud']]} look={[[0, 'right'], [one, [880, 560]]]} dance={[hot + 0.2, only - 0.1]} />
      {t > 1.9 && <Steam t={t} x={885} y={430} />}
      <Word t={t} text="एक भुट्टा" x={1180} y={560} size={118} show={wd(0, 'एक')} tile="card" jump={[[only, 0], [only, 1]]} />
    </Street>
  );
};

const S1: React.FC<{t: number}> = ({t}) => {
  const open = wd(1, 'खोला'), meenu = wd(1, 'मीनू'), grain = wd(1, 'दाना'), taste = wd(1, 'चखूँगी'), dada = wd(1, 'दादा'), ask = wd(1, 'पूछा'), gone = wd(1, 'भुट्टा');
  const eaten = ease([[0, 0], [grain + 0.05, 0.34], [taste + 0.05, 0.67], [ask + 0.05, 1]], t, 0.4);
  const tip = ease([[0, 12], [open - 0.3, -34], [meenu + 0.4, 12], [gone + 0.5, -34]], t, 0.35);
  return (
    <g>
      <Street t={t} shots={[[L(1) - 1, 860, 560, 1.3], [open, 800, 500, 1.6], [meenu + 0.3, 900, 560, 1.35], [taste, 900, 560, 1.25], [ask, 820, 560, 1.25], [gone, 830, 520, 1.55], [L(2), 820, 500, 1.75]]}>
        <Animal t={t} id="crow" x={440} y={290} hop={[grain, taste, ask]} high={24} shade={0} />
        <Dada t={t} crumb={t > ask + 0.8} walk={[[dada - 0.5, -80], [dada + 0.6, 450]]} pose={[[0, 'stand'], [gone + 0.1, 'shrug']]} mood={[[0, 'sly'], [ask + 0.5, 'happy']]} look={[[0, 'right'], [gone, 'up']]} />
        <Papa t={t} x={700} cob={[eaten, tip]} mood={[[0, 'happy'], [open - 0.2, 'wow'], [meenu + 0.5, 'calm'], [taste, 'worry'], [gone, 'shock']]} look={[[0, [880, 560]], [meenu + 0.3, 'right'], [dada, 'left'], [gone, [860, 560]]]} shake={gone} />
        <Who t={t} name="dadi" walk={[[wd(1, 'दादी') - 0.3, 1900], [wd(1, 'दादी') + 0.8, 1230]]} pose="point" flip mood={[[0, 'happy'], [taste + 0.6, 'proud']]} look={[860, 560]} talk={[wd(1, 'बस'), taste + 0.5]} />
        <Who t={t} name="meenu" walk={[[meenu - 0.3, 1800], [meenu + 0.6, 1030]]} pose="point" flip mood={[[0, 'happy'], [grain + 0.5, 'laugh'], [gone, 'worry']]} look={[860, 560]} talk={[wd(1, 'पापा', 2), grain + 0.3]} hop={grain + 0.5} high={50} />
        <Flight t={t} a={grain} from={[885, 450]} to={[1012, 690]} />
        <Flight t={t} a={taste} from={[878, 500]} to={[1212, 496]} />
        <Flight t={t} a={ask} from={[872, 550]} to={[466, 490]} up={230} />
        {t < meenu && <Steam t={t} x={850} y={430} />}
      </Street>
    </g>
  );
};

/** a bubble with the word दो and what it means for the one who thinks it */
const Do: React.FC<{t: number; at: [number, number]; x: number; y: number; to: [number, number]; two?: boolean}> = ({t, at, x, y, to, two}) => (
  <Say t={t} at={at} x={x} y={y} to={to} think text="दो" size={84} w={150}>
    {two ? <g><g transform="translate(-44 112)"><Cob s={0.68} a={-8} /></g><g transform="translate(44 112)"><Cob s={0.68} a={8} /></g></g> : (
      <g transform="translate(0 104)">
        <g transform="translate(0 -16)"><Cob s={0.62} /></g>
        <path d="M-84 -26Q-60 -30 -38 -16H30Q52 -20 76 -38Q92 -40 88 -26Q66 2 34 8H-40L-84 14Z" fill="#d08555" {...K} strokeWidth={4} />
      </g>
    )}
  </Say>
);

const S2: React.FC<{t: number}> = ({t}) => {
  const run = wd(2, 'दौड़े'), ask = wd(2, 'भुट्टा'), gave = wd(2, 'एक'), two = wd(2, 'अरे'), did = wd(2, 'दे');
  return (
    <Market t={t} shots={[[L(2) - 1, 700, 600, 1.2], [run + 0.4, 860, 560, 1.16], [gave, 1060, 560, 1.3], [two, 900, 545, 1.14], [LE(2) + 0.6, 925, 545, 1.18]]}>
      <Animal t={t} id="crow" x={1560} y={274} flip hop={gave + 0.3} high={24} shade={0} />
      <Cart t={t} chacha={{mood: [[0, 'happy'], [gave, 'proud'], [two + 0.3, 'think'], [did, 'cross'], [LE(2) + 0.3, 'calm']], look: 'left', talk: [did, LE(2)]}} word={<Word t={t} text="भुट्टा" x={SHOP} y={946} size={118} tile="card" show={gave} hot={['ा', 1]} />}>
        {t > gave - 0.5 && <Row t={t} at={[gave + 0.1]} x={1010} gap={70} top={170}>{COB}</Row>}
        {t > gave + 0.2 && <Steam t={t} x={1010} y={530} s={0.8} />}
      </Cart>
      <Papa t={t} walk={[[L(2) - 0.4, -60], [run + 0.4, 480]]} mood={[[0, 'worry'], [ask, 'happy'], [two, 'wow'], [did + 0.3, 'shock']]} look="right" talk={[[wd(2, 'चाचा'), wd(2, 'दो') + 0.3], [two, wd(2, 'दो', 2) + 0.3]]} hop={two} high={40} />
      <Say t={t} at={[ask - 0.3, gave]} x={830} y={400} to={[560, 490]} text="भुट्टा दो!" size={66} />
      <Do t={t} at={[two + 0.1, LE(2) + 0.7]} x={790} y={300} to={[555, 470]} two />
      <Do t={t} at={[did - 0.1, LE(2) + 0.7]} x={1528} y={480} to={[1350, 480]} />
      <Who t={t} name="meenu" walk={[[did - 0.8, -60], [did + 0.5, 250]]} mood="think" look="right" />
    </Market>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const ear = wd(3, 'कान'), one = wd(3, 'भुट्टा'), more = wd(3, 'ज़्यादा'), many = wd(3, 'भुट्टे');
  return (
    <Market t={t} shots={[[L(3) - 1, 560, 620, 1.5], [ear, 520, 560, 1.7], [one - 0.4, 800, 500, 1.3], [L(4), 840, 490, 1.25]]}>
      <Cart t={t} chacha={{mood: 'think', look: 'left'}} word={<Word t={t} text="भुट्टा" x={SHOP} y={946} size={118} tile="card" />}><Row t={t} at={[-1]} x={1010} gap={70} top={170}>{COB}</Row></Cart>
      <Thing t={t} id="box" x={290} w={250} />
      <Papa t={t} x={480} a={ease([[0, 0], [ear - 0.5, -5]], t, 0.5)} mood={[[0, 'worry'], [ear, 'think'], [one, 'calm'], [many, 'wow']]} look={[[0, 'left'], [one, 'up']]} />
      <Who t={t} name="meenu" flip x={318} y={G - 190} a={ease([[0, 0], [ear - 0.5, 5], [many, 0]], t, 0.4)} shade={0.3} mood={[[0, 'sly'], [many, 'laugh']]} look={[480, 400]} talk={[[wd(3, 'बोली'), LE(3)]]} hop={[L(3) + 0.1, many + 0.1]} high={50} />
      <Say t={t} at={[one - 0.45, L(4) + 1]} x={1130} y={400} to={[600, 400]} think size={20} w={570}>
        <g>
          {[0, 1, 2, 3].map((i) => {
            const k = i === 0 ? 1 : pr(t, more + i * 0.14, more + i * 0.14 + 0.35, back),
              spread = ease([[0, 0], [more, 1]], t, 0.4);
            return k > 0.01 && <g key={i} transform={`translate(${(i * 120 - 180) * spread} -20) scale(${k})`}><Cob s={1.05} /></g>;
          })}
          <Turn t={t} one="भुट्टा" many="भुट्टे" at={many} x={0} y={215} size={150} show={one - 0.1} />
        </g>
      </Say>
    </Market>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const say = wd(4, 'भुट्टे'), got = wd(4, 'समझे'), all = wd(4, 'भुट्टे', 2);
  return (
    <Market t={t} shots={[[L(4) - 1, 780, 560, 1.2], [say + 0.4, 820, 560, 1.2], [got, 1120, 580, 1.4], [cobs[3], 1120, 620, 1.5], [L(5), 1060, 600, 1.3]]} knocks={cobs.slice(1)}>
      <Animal t={t} id="crow" x={1560} y={274} flip hop={cobs} high={24} shade={0} />
      <Cart t={t} chacha={{mood: [[0, 'think'], [say + 0.4, 'wow'], [got, 'laugh'], [all, 'proud']], look: [[0, 'left'], [cobs[0], [1100, 640]]], hop: got, high: 30}} word={<Turn t={t} one="भुट्टा" many="भुट्टे" at={say + 0.35} x={SHOP} y={946} size={118} card jump={[[all, 0], [all, 1]]} />}>
        <Row t={t} at={[-1, ...cobs.slice(1)]} x={1010} gap={72} top={172} count>{COB}</Row>
        {t > all && <Steam t={t} x={1118} y={540} />}
      </Cart>
      <Papa t={t} x={480} mood={[[0, 'sly'], [say, 'happy'], [cobs[1], 'wow'], [all, 'laugh']]} look="right" talk={[wd(4, 'चाचा'), wd(4, 'दो') + 0.3]} hop={all} high={60} />
      <Say t={t} at={[say - 0.3, got]} x={830} y={400} to={[560, 490]} text="भुट्टे दो!" size={66} />
      <Who t={t} name="meenu" walk={[[L(4) + 0.2, 250], [say, 770]]} mood={[[0, 'happy'], [all, 'laugh']]} look="right" hop={[cobs[1], cobs[2], cobs[3]]} high={40} />
    </Market>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  const one = wd(5, 'केला'), four = wd(5, 'चाहिए'), what = wd(5, 'क्या'), end = LE(5);
  return (
    <Market t={t} shots={[[L(5) - 1, 1100, 560, 1.3], [one, 1280, 600, 1.45], [four, 900, 550, 1.22], [what, 960, 560, 1.18], [L(6), 980, 565, 1.24]]}>
      <Animal t={t} id="crow" x={1180} y={274} a={ease([[0, 0], [what, 14], [end + 1, -6]], t, 0.4)} shade={0} />
      <Cart t={t} chacha={{mood: [[0, 'happy'], [what, 'think']], look: [[0, 'me'], [four, 'left']], talk: [L(5) + 0.3, L(5) + 0.9], hold: t > L(5) + 0.9 ? <g transform="translate(0 6)"><Banana s={1.15} /></g> : undefined}} word={<Word t={t} text="केला" x={SHOP} y={946} size={118} tile="card" show={one - 0.1} hot={['ा', 1]} jump={[[what + 0.4, ['ा', 1]], [end + 0.5, ['ा', 1]], [end + 1.3, ['ा', 1]]]} />}>
        <Row t={t} at={[-1, -1, -1, -1]} x={1010} gap={72} top={172}>{COB}</Row>
      </Cart>
      <Papa t={t} x={420} mood={[[0, 'happy'], [what, 'think']]} look="right" />
      <Thing t={t} id="box" x={790} w={200} />
      <Who t={t} name="meenu" x={790} y={G - 150} shade={0.3} mood={[[0, 'happy'], [four, 'wow'], [what, 'think']]} look={[[0, 'right'], [what, 'me']]} />
      <Say t={t} at={[four - 0.4, L(6) + 1]} x={660} y={300} to={[770, 480]} think size={20} w={300}>
        <g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * 74 - 108} 60)`}><Banana ghost t={t} s={Math.max(0.01, pr(t, four + i * 0.12, four + i * 0.12 + 0.3, back))} /></g>)}</g>
      </Say>
      <Puffs t={t} at={[what + 0.3, L(6) - 0.5]} x={905} y={420} text="?" size={84} />
    </Market>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const word = wd(6, 'केले'), lo = wd(6, 'लो'), four = wd(6, 'चार'), all = wd(6, 'केले', 2);
  const at = [lo, lo + 0.34, four, all].map((x) => x + 0.05);
  return (
    <Market t={t} shots={[[L(6) - 1, 980, 565, 1.24], [lo, 1160, 620, 1.35], [LE(6) + 0.6, 1160, 620, 1.45]]} knocks={at}>
      <Animal t={t} id="crow" x={1180} y={274} hop={at} high={24} shade={0} />
      <Cart t={t} chacha={{mood: 'laugh', look: [1500, 640], hold: t < lo - 0.25 ? <g transform="translate(0 6)"><Banana s={1.15} /></g> : undefined}} word={<Turn t={t} one="केला" many="केले" at={word + 0.45} x={SHOP} y={946} size={118} card jump={[[all, 0], [all, 1]]} />}>
        <Row t={t} at={[-1, -1, -1, -1]} x={1010} gap={72} top={172}>{COB}</Row>
        <Row t={t} at={at} x={1396} gap={72} top={128} count>{BAN}</Row>
      </Cart>
      <Papa t={t} x={420} mood="laugh" look="right" />
      <Thing t={t} id="box" x={790} w={200} />
      <Who t={t} name="meenu" x={790} y={G - 150} shade={0.3} mood="laugh" talk={[word, word + 0.5]} look="right" hop={[word, all]} high={60} />
    </Market>
  );
};

const S7: React.FC<{t: number}> = ({t}) => {
  const fast = wd(7, 'तेज़'), one = wd(7, 'छाता'), four = wd(7, 'चार'), dada = wd(7, 'दादा'), all = wd(7, 'सब'), many = wd(7, 'छाते');
  const pop = [many + 0.05, many + 0.25, many + 0.45],
    open = (i: number) => pr(t, pop[i], pop[i] + 0.4, back),
    go = all - 0.1;
  const yell: [number, number] = [wd(7, 'चाचा'), LE(7)];
  return (
    <Market t={t} heavy knocks={[fast, ...pop]} shots={[[L(7) - 1, 760, 540, 1.1], [one - 0.3, 790, 560, 1.1], [dada, 790, 560, 1.14], [dada + 0.02, 360, 470, 2.1], [all - 0.05, 350, 480, 2.25], [all - 0.03, 780, 560, 1.1], [L(8), 800, 560, 1.07]]}>
      <Animal t={t} id="crow" x={1180} y={274} shake={fast} shade={0} />
      <Cart t={t} chacha={{mood: [[0, 'worry'], [many, 'laugh']], look: 'left'}} word={<Turn t={t} one="छाता" many="छाते" at={many + 0.1} x={SHOP} y={946} size={118} card show={one} />}>
        <Row t={t} at={[-1, -1, -1, -1]} x={1010} gap={72} top={172}>{COB}</Row>
        <Row t={t} at={[-1, -1, -1, -1]} x={1396} gap={72} top={128}>{BAN}</Row>
      </Cart>
      <Dada t={t} wet={fast} walk={[[L(7) - 0.4, -80], [L(7) + 0.9, 255], [go, 255], [go + 0.5, 165]]} flip={[[0, false], [go, true]]} mood={[[0, 'worry'], [dada, 'sad'], [many, 'happy']]} look={[[0, 'up'], [dada + 0.5, 'me'], [all, 'right']]} talk={yell} hold={t > pop[0] ? <Umb len={380} r={118} c={UMB[1]} a={14} open={open(0)} /> : undefined} />
      <Who t={t} name="dadi" walk={[[L(7) - 0.4, -240], [L(7) + 1.1, 375], [go, 375], [go + 0.5, 440]]} flip={[[0, false], [go + 0.5, true]]} pose={[[0, 'stand'], [go, 'point']]} mood={[[0, 'worry'], [many, 'laugh']]} look={[[0, 'up'], [all, 'right']]} talk={yell} hold={t > pop[1] ? <Umb len={275} r={112} c={UMB[2]} a={14} open={open(1)} /> : undefined} />
      <Papa t={t} walk={[[L(7), 420], [L(7) + 0.5, 490], [go, 490], [go + 0.5, 645]]} mood={[[0, 'worry'], [four, 'shock'], [all, 'happy']]} look={[[0, 'up'], [all, 'right']]} talk={yell} />
      <Who t={t} name="meenu" walk={[[L(7) - 0.2, 760], [L(7) + 0.4, 640], [go, 640], [go + 0.5, 825]]} mood={[[0, 'worry'], [many, 'laugh']]} look={[[0, 'up'], [all, 'right']]} talk={yell} hold={t > pop[2] ? <Umb len={120} r={110} c={UMB[3]} open={open(2)} /> : undefined} />
    </Market>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const ban = wd(8, 'केले'), cob = wd(8, 'भुट्टे'), now8 = wd(8, 'अब'), feed = wd(8, 'मीनू'), ate = wd(8, 'दाना'), fell = wd(8, 'दाना', 2), ground = wd(8, 'ज़मीन');
  const sway = sn(t, 2.1) * (t > cob && t < feed ? 2.6 : 1);
  const took = t > feed + 0.35;
  // the grain that gets away: out of his mouth, down, one bounce, and it lies still
  const g1 = cl((t - fell + 0.1) / 0.45),
    g2 = cl((t - fell - 0.35) / 0.4),
    gx = mix(505, 620, g1) + 70 * g2,
    gy = mix(462, 950, g1 * g1) - Math.sin(g2 * Math.PI) * 90;
  return (
    <Market t={t} shots={[[L(8) - 1, 640, 540, 1.15], [cob, 580, 540, 1.25], [now8, 560, 520, 1.45], [feed, 620, 540, 1.45], [ate, 600, 520, 1.7], [fell, 600, 560, 1.6], [ground + 0.1, 700, 800, 1.9], [L(9), 740, 850, 2.1]]}>
      <Cart t={t} chacha={{mood: [[0, 'laugh'], [now8, 'worry'], [feed, 'happy']], look: 'left'}} />
      <Animal t={t} id="crow" x={1020} y={274} flip hop={fell + 0.1} high={60} shade={0} />
      <g transform={`rotate(${sway} 520 900)`}>
        {UMB.map((c, i) => <g key={c} transform="translate(528 640)"><Umb len={400 + (i % 2) * 34} r={128} c={c} a={[-10, -47, 24, 53][i]} open={i ? pr(t, L(8) - 0.3 + i * 0.12, L(8) + i * 0.12, back) : 1} /></g>)}
      </g>
      <Dada t={t} x={150} pose={[[0, 'stand'], [now8, 'shrug']]} mood="happy" look="right" wet={99} />
      <Who t={t} name="dadi" x={310} pose={[[0, 'stand'], [feed + 0.5, 'laugh']]} mood="happy" look="right" />
      <Papa t={t} umb={false} x={480} a={sway} mood={[[0, 'happy'], [cob, 'worry'], [now8, 'sad'], [feed + 0.3, 'wow'], [ate + 0.3, 'laugh'], [fell, 'wow']]} look={[[0, 'up'], [ban, 'right'], [now8, [610, 560]], [feed, 'right'], [fell, 'down']]} />
      <g transform={`rotate(${sway} 480 960) translate(612 690)`}>
        {[0, 1, 2, 3].map((i) => !(i === 3 && took) && t > cob + i * 0.08 - 0.1 && <g key={`c${i}`} transform={`translate(${i * 40 - 60} ${20 - 60 * (1 - pr(t, cob + i * 0.08 - 0.1, cob + i * 0.08 + 0.15))})`}><Cob s={0.66} a={i * 8 - 12} /></g>)}
        <path d="M-96 -44H96L78 44Q0 58 -78 44Z" fill="#dca866" {...K} />
        <path d="M-88 -14H88M-84 16H84M-50 -42L-42 48M0 -42V52M50 -42L42 48" stroke="#a8722e" strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => t > ban + i * 0.08 - 0.1 && <g key={`b${i}`} transform={`translate(${i * 42 - 62} ${34 - 60 * (1 - pr(t, ban + i * 0.08 - 0.1, ban + i * 0.08 + 0.15))})`}><Banana s={0.66} /></g>)}
      </g>
      <Thing t={t} id="box" x={830} w={200} />
      <Who t={t} name="meenu" x={830} y={G - 150} shade={0.3} flip pose={[[0, 'stand'], [feed, 'point']]} mood={[[0, 'happy'], [now8, 'think'], [feed, 'happy'], [fell, 'wow']]} look={[[0, 'right'], [now8 + 0.5, 'right'], [fell, 'down']]} hold={took ? <g transform="translate(-26 -6)"><Cob a={-66} eaten={ease([[0, 0], [ate, 0.12], [fell - 0.2, 0.24]], t, 0.2)} s={0.98} /></g> : undefined} />
      {t > fell - 0.1 && <g transform={`translate(${gx} ${gy}) rotate(${g1 * 300 + g2 * 150})`}><Grain s={1.6} /></g>}
    </Market>
  );
};

// ---- the two crows, seen from close by
const CH = 290,
  CW = (CH * 830) / 772,
  GC = 900;
const Crow: React.FC<{t: number; wet?: boolean; [k: string]: any}> = ({t, wet, ...p}) => (
  <Act t={t} y={GC} w={CW * 0.8} h={CH} gait="run" {...p}>
    <Pic id="crow" x={-CW * 0.6} y={-CH * 0.985} w={CW} />
    {wet && (
      <g transform={`translate(${-CW * 0.6} ${-CH * 0.985}) scale(${CW / 830})`}>
        <path d="M548 92Q560 42 626 58Q632 76 628 88Q590 74 548 92Z" fill="#2b2c49" />
        <path d="M470 20Q462 -30 430 -44M492 8Q500 -40 478 -68M516 2Q540 -30 536 -66" stroke="#24253f" strokeWidth={15} fill="none" strokeLinecap="round" />
        {[[60, 560], [250, 430], [420, 470], [700, 140], [330, 520]].map(([x, y], i) => {
          const q = (t * 1.1 + rnd(i * 3)) % 1;
          return <path key={i} transform={`translate(${x} ${y + q * q * 240})`} d="M0 -26Q20 4 0 16Q-20 4 0 -26Z" fill="#8ad3fa" stroke="#2f7fb0" strokeWidth={6} opacity={1 - q * q} />;
        })}
      </g>
    )}
  </Act>
);
const Leaf: React.FC<{t: number; hit: number}> = ({t, hit}) => (
  <g transform={`rotate(${sn(t, 3.4) * 0.7 + (t > hit ? 2.5 * Math.exp(-3 * (t - hit)) * Math.sin((t - hit) * 14) : 0)} 430 940)`} {...K}>
    <path d="M436 960Q420 640 560 500" fill="none" stroke="#4f8f3a" strokeWidth={24} />
    <path d="M470 560Q520 400 800 372Q1180 340 1390 520Q1260 500 1180 530Q1080 500 980 526Q860 498 760 530Q620 500 470 560Z" fill="#6fbf52" />
    <path d="M500 540Q820 410 1360 508M760 448Q800 480 790 512M940 426Q990 466 990 506M1120 436Q1160 470 1172 510M640 484Q660 500 650 520" fill="none" stroke="#3f7d35" strokeWidth={5} />
    <path d="M590 452Q720 396 900 394" fill="none" stroke="#fff" opacity={0.5} strokeWidth={9} />
  </g>
);
/** far down the street they walk home, every one under an umbrella */
const Far: React.FC<{t: number}> = ({t}) => {
  const w = (x: number): any => [[L(9) - 1, x], [LE(10) + 5, x + 260]];
  return (
    <g transform={`translate(975 706) scale(${mix(0.25, 0.18, cl((t - L(9)) / 18))})`}>
      <Dada t={t} h={H} y={0} walk={w(-380)} hold={<Umb len={330} r={120} c={UMB[1]} />} />
      <Who t={t} name="dadi" h={H} y={0} walk={w(-170)} pose="point" hold={<Umb len={270} r={120} c={UMB[2]} a={-24} />} />
      <Who t={t} name="papa" h={H} y={0} walk={w(90)} hold={<Umb len={415} r={150} c={RED} a={-8} />} />
      <Who t={t} name="meenu" h={H} y={0} walk={w(290)} hold={<Umb len={170} r={110} c={UMB[3]} a={-12} />} />
    </g>
  );
};
const Close: React.FC<{t: number; shots: [number, number, number, number][]; hit: number; knocks?: number[]; word?: React.ReactNode; children: React.ReactNode}> = ({t, shots, hit, knocks, word, children}) => (
  <Stage t={t} place="market" h={H} floor={GC} air="rain" dusk={0.15} shots={shots} knocks={knocks}>
    <Far t={t} />
    {word}
    {children}
    <Leaf t={t} hit={hit} />
  </Stage>
);
const land1 = wd(9, 'झट') + 0.55,
  land2 = wd(9, 'और') + 0.3;

const S9: React.FC<{t: number}> = ({t}) => {
  const grain = wd(9, 'दाना'), mine = wd(9, 'मेरा'), other = wd(9, 'तभी'), wet = wd(9, 'भीगा');
  return (
    <Close t={t} hit={land1} knocks={[land1, land2]} shots={[[L(9) - 1, 900, 800, 1.7], [land1, 880, 700, 1.35], [mine, 860, 660, 1.5], [other, 960, 640, 1.2], [wet, 1300, 680, 1.5], [L(10), 1240, 660, 1.35]]}>
      <Crow t={t} x={800} walk={t > mine - 0.5 ? [[mine - 0.4, 800], [mine, 885]] : undefined} drop={t > mine - 0.5 ? undefined : land1} hop={t > mine ? undefined : grain - 0.2} high={50} shake={mine} a={ease([[0, 0], [grain, 12], [mine, -4], [other + 0.4, 0]], t, 0.25)} />
      <g transform={`translate(955 ${GC + 14})`}><Grain s={2.2} /></g>
      <Say t={t} at={[grain + 0.3, other + 0.2]} x={1230} y={650} to={[1030, 690]} text="सिर्फ़ मेरा!" size={62} />
      {t > other && <Crow t={t} wet x={1540} flip drop={land2} a={ease([[0, 0], [wet, 5]], t, 0.5)} />}
    </Close>
  );
};

const S10: React.FC<{t: number}> = ({t}) => {
  const first = wd(10, 'कौआ'), move1 = wd(10, 'खिसका'), move2 = wd(10, 'खिसका', 2), grain = wd(10, 'दाना', 2), many = wd(10, 'कौए'), end = LE(10);
  const gx = ease([[0, 955], [move2, 1005], [end + 1.4, 955]], t, 0.4);
  const lean = ease([[0, 0], [move2 - 0.35, 20], [move2 + 0.5, 4], [end + 1.3, 17]], t, 0.35),
    lean2 = ease([[0, -5], [grain, 0], [end + 1.3, -17]], t, 0.4);
  return (
    <Close
      t={t}
      hit={move1}
      shots={[[L(10) - 1, 1240, 660, 1.35], [first, 1040, 580, 1.14], [move1 + 0.5, 1020, 580, 1.14], [move2, 980, 580, 1.16], [many, 965, 575, 1.13], [end + 2.2, 965, 585, 1.15], [end + 4.4, 960, 700, 1.5]]}
      word={<Turn t={t} one="कौआ" many="कौए" at={many + 0.15} x={960} y={350} size={150} show={[first - 0.1, end + 2.5]} old="आ" neu="ए" />}
    >
      <Crow t={t} x={ease([[0, 885], [move1 - 0.1, 785], [move1 + 0.45, 690], [move2 - 0.35, 760], [grain, 720]], t, 0.4)} hop={[move1 - 0.15, move1 + 0.42]} high={34} a={lean} />
      <Crow t={t} wet={t < end + 1.2} walk={[[move2 + 0.4, 1540], [grain + 0.35, 1215]]} flip a={lean2} hop={end + 0.5} high={40} />
      <g transform={`translate(${gx} ${GC + 14}) rotate(${(gx - 955) * 7.2})`}><Grain s={2.2} /></g>
      <Puffs t={t} at={[end + 1.6, end + 4.4]} x={930} y={800} text="heart" size={54} />
    </Close>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#ffc23d', 860, 560]},
  {C: S3, k: 'cut'},
  {C: S4, k: 'cut'},
  {C: S5, from: ['#68c466', 1000, 560]},
  {C: S6, k: 'cut'},
  {C: S7, from: ['#4fb4ea', 600, 400]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#ffc23d', 900, 800]},
  {C: S10, k: 'cut'},
];
