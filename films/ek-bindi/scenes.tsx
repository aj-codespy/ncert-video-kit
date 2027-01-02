// ek-bindi: a lost dot looks for a home and finds it under the ड of a horse's name.
import React from 'react';
import {L, LE, Pic, back, cl, eio, mix, pr, sn, wd, type Scene} from '@kit';
import {Act, Animal, Near, Petals, Puffs, Say, Stage, Thing, Toon, Who, Word, now, type Track} from '@class1';

const INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
type P = [number, number];

// ---- the dot: always the same one, and its cousins in other words. x, y = its middle
const Dot: React.FC<{t: number; x: number; y: number; r?: number; a?: number; sq?: number; mood?: Track<any>; look?: any; wave?: boolean; up?: boolean; talk?: any; arms?: boolean}> = ({t, x, y, r = 40, a = 0, sq = 0, mood = 'happy', look, wave, up, talk, arms = true}) => {
  const q = wave ? -58 + sn(t, 0.36) * 30 : up ? -60 : 24 + sn(t, 1.3) * 6;
  return (
    <g transform={`translate(${x} ${y + r * sq}) scale(${(r / 40) * (1 + sq * 0.6)} ${(r / 40) * (1 - sq)}) rotate(${a})`}>
      {arms && [-1, 1].map((d) => (
        <g key={d} transform={`scale(${d} 1) translate(36 4) rotate(${d > 0 || up ? q : 24})`}>
          <path d="M0 0H26" stroke={INK} strokeWidth={13} strokeLinecap="round" />
          <path d="M0 0H26" stroke="#e8333f" strokeWidth={7} strokeLinecap="round" />
        </g>
      ))}
      <circle r={40} fill="#e8333f" stroke={INK} strokeWidth={5} />
      <path d="M-26 -14Q-18 -28 -4 -30" stroke="#fff" opacity={0.6} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Toon t={t} x={0} y={-5} w={54} mood={mood} look={look} talk={talk} seed={0.3} />
    </g>
  );
};
/** where the dot is on its way from one place to another */
const arc = (t: number, a: number, b: number, p: P, q: P, h: number): P => {
  const k = cl((t - a) / (b - a));
  return [mix(p[0], q[0], k), mix(p[1], q[1], k) - 4 * k * (1 - k) * h];
};
const land = (t: number, a: number) => (t > a && t < a + 0.6 ? 0.3 * Math.exp(-7 * (t - a)) * Math.cos((t - a) * 19) : 0);

// ---- words on boards. The dot of ड़ is always a red dot with a face, set exactly where the letters want it: [across from the middle, below the line]
const SPOT: Record<string, P> = {'घोडा': [0.343, 0.16], 'पेड': [0.3255, 0.16], 'सडक': [-0.0325, 0.16], 'पहाड': [0.7695, 0.16], 'हाथी': [-0.69, 0.33], 'बकरी': [-0.69, 0.17]};
const TEXT = {fontFamily: 'KitDevanagari', fontWeight: 800, textAnchor: 'middle' as const};
/** x, y = the middle of the word, on its line */
const Name: React.FC<{t: number; text: string; x?: number; y?: number; s: number; c?: string; rim?: boolean; dot?: React.ReactNode | boolean; wave?: boolean}> = ({t, text, x = 0, y = 0, s, c = '#4a2717', rim, dot, wave}) => (
  <g transform={`translate(${x} ${y})`}>
    <text {...TEXT} fontSize={s} fill={c} stroke={rim ? '#fff' : 'none'} strokeWidth={s * 0.11} strokeLinejoin="round" paintOrder="stroke">{text}</text>
    {dot === true ? <Dot t={t} x={SPOT[text][0] * s} y={SPOT[text][1] * s} r={s * 0.105} wave={wave} arms={!!wave} /> : dot}
  </g>
);

// ---- the horse. 0,0 = the ground under its middle; it looks to the right (dir 1) or to the left (dir -1)
type Mood = 'stiff' | 'shy' | 'happy' | 'wow' | 'side';
type HorseProps = {t: number; x: number; y?: number; dir?: 1 | -1; s?: number; bare?: boolean; run?: number; sit?: number; raise?: number; wag?: number; mood?: Track<Mood>; lean?: number; lift?: number; nod?: number; on?: 'cloth' | 'head' | 'tail' | ''; dotProps?: any};
const Leg: React.FC<{x: number; far?: boolean; a: number; b: number}> = ({x, far, a, b}) => (
  <g transform={`translate(${x} -150) rotate(${a})`} {...K}>
    <g transform={`translate(0 74) rotate(${b})`}>
      <path d="M-17 -10L-15 60H15L17 -10Z" fill={far ? '#a8683a' : '#d08a4e'} />
      <path d="M-15 30H15V60H-15Z" fill={far ? '#d9c29c' : '#fff1d6'} />
      <path d="M-17 56H17L22 76H-20Z" fill="#5b3a2a" />
    </g>
    <path d="M-27 -14Q-26 50 -17 76Q0 88 17 76Q26 50 27 -14Q0 -26 -27 -14Z" fill={far ? '#a8683a' : '#d08a4e'} stroke="none" />
    <path d="M-27 12Q-25 52 -17 76Q0 88 17 76Q25 52 27 12" fill="none" />
  </g>
);
const Horse: React.FC<HorseProps> = ({t, x, y = 970, dir = 1, s = 1, bare, run = 0, sit = 0, raise = 0, wag = 0, mood = 'stiff', lean = 0, lift = 0, nod = 0, on = '', dotProps}) => {
  const m = now(mood, t),
    ph = t * 2.3,
    leg = (o: number) => [sn(ph, 1, o) * 48 * run, Math.max(0, sn(ph, 1, o + 0.27)) * 74 * run] as P,
    bob = Math.abs(sn(ph, 2, 0.1)) * 34 * run + lift,
    f = (a: P, side: number): {a: number; b: number} => ({a: a[0] + sit * -76, b: a[1] + sit * (side > 0 ? 152 : 150)}),
    open = m === 'wow' ? 1.2 : m === 'stiff' ? 0.62 : m === 'shy' ? 0.5 : 1,
    shut = (t + 0.7) % 2.9 < 0.13 ? 0.1 : 1,
    pup = m === 'side' ? -7 : m === 'shy' ? 2 : 4,
    dot = <Dot t={t} x={0} y={0} r={15} arms={false} {...dotProps} />,
    far1 = leg(0.08), far2 = leg(0.55), near1 = leg(0), near2 = leg(0.47);
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx={205 * s} ry={22 * s} fill="#2b2352" opacity={0.2 / (1 + bob / 60)} />
      <g transform={`scale(${dir * s} ${s}) translate(0 ${-bob + sit * 104}) rotate(${lean - sn(ph, 1, 0.2) * 4 * run} 0 -150)`}>
        <Leg x={88} far {...f(far1, 1)} />
        <Leg x={-92} far {...f(far2, -1)} />
        {/* tail */}
        <g transform={`translate(-146 -262) rotate(${run * 34 + sn(t, 2.2) * 4 + wag * sn(t, 0.34) * 34})`}>
          <path d="M6 -14C-46 -30 -76 10 -66 66C-60 104 -74 126 -92 138C-50 142 -22 112 -22 70C-22 34 -12 18 8 14Z" fill="#6b3f26" {...K} />
          {on === 'tail' && <g transform={`translate(-50 50) scale(${dir} 1)`}>{dot}</g>}
        </g>
        <path d="M-154 -228C-158 -300 -76 -304 0 -290C60 -280 96 -304 134 -292C178 -270 172 -170 130 -142C60 -116 -70 -116 -122 -140C-162 -160 -156 -206 -154 -228Z" fill="#d08a4e" {...K} />
        <path d="M-118 -148C-60 -124 60 -124 122 -148C100 -126 -90 -122 -118 -148Z" fill="#f2cfa0" />
        {/* neck and head */}
        <g transform={`rotate(${nod + sn(t, 2.7) * 1.2 + sn(ph, 1, 0.3) * 5 * run} 120 -240)`}>
          <path d="M54 -268C98 -322 124 -380 150 -432L226 -384C204 -330 196 -262 160 -200C130 -180 80 -220 54 -268Z" fill="#d08a4e" />
          <path d="M226 -384C206 -334 196 -286 176 -240" fill="none" {...K} />
          <path d="M178 -478C140 -486 130 -452 138 -440C108 -436 102 -404 112 -394C84 -384 80 -354 92 -342C62 -330 58 -300 74 -284C60 -276 54 -268 58 -258C96 -274 124 -330 142 -376C156 -410 176 -440 178 -478Z" fill="#6b3f26" {...K} />
          <g transform={`rotate(${m === 'stiff' ? -26 : m === 'shy' ? -50 : sn(t, 1.1) * 5} 176 -462)`}>
            <path d="M160 -456C156 -490 168 -512 182 -522C196 -504 200 -482 192 -460Z" fill="#d08a4e" {...K} />
            <path d="M171 -462C169 -484 175 -496 182 -504C188 -490 189 -478 185 -464Z" fill="#f6b9a0" />
          </g>
          <path d="M148 -432C156 -474 204 -480 230 -456C254 -434 280 -408 284 -386C288 -358 262 -344 238 -350C202 -356 158 -376 148 -432Z" fill="#d08a4e" {...K} />
          <path d="M246 -426C268 -408 282 -396 283 -382C284 -360 262 -348 240 -352C226 -380 234 -404 246 -426Z" fill="#f2cfa0" />
          <path d={`M176 -474C188 -496 214 -490 ${222 + sn(t, 1.9) * 3} -462C206 -470 196 -466 190 -454Z`} fill="#6b3f26" {...K} strokeWidth={4} />
          <ellipse cx={271} cy={-390} rx={4.5} ry={6} fill={INK} />
          <path d={m === 'happy' || m === 'wow' ? 'M232 -366Q252 -350 276 -368' : m === 'shy' ? 'M240 -364Q254 -356 268 -366' : 'M240 -363H272'} fill="none" {...K} strokeWidth={4.5} />
          <g transform={`translate(206 -424) scale(1 ${open * shut})`}>
            <ellipse rx={17} ry={20} fill="#fff" stroke={INK} strokeWidth={4} />
            <ellipse cx={pup} cy={m === 'shy' ? 6 : 1} rx={10} ry={13} fill="#3a1c10" />
            <circle cx={pup + 3} cy={-5} r={4} fill="#fff" />
          </g>
          {m === 'stiff' && <path d="M188 -438H224" {...K} />}
          {m === 'shy' && <ellipse cx={212} cy={-388} rx={19} ry={11} fill="#ff6f7d" opacity={0.75} />}
          {on === 'head' && <g transform={`translate(238 -452) scale(${dir} 1)`}>{dot}</g>}
        </g>
        {/* the cloth with the name: never mirrored */}
        {!bare && <g transform={`translate(-4 -212) scale(${dir} 1)`}>
          <rect x={-102} y={-84} width={204} height={164} rx={18} fill="#fff6d8" stroke="#ef6a5a" strokeWidth={10} />
          <rect x={-108} y={-90} width={216} height={176} rx={22} fill="none" stroke={INK} strokeWidth={4} />
          <Name t={t} text="घोडा" s={98} y={30} dot={on === 'cloth' && <g transform={`translate(${0.343 * 98} ${0.17 * 98})`}>{dot}</g>} />
        </g>}
        <Leg x={-126} {...f(near2, -1)} />
        <Leg x={124} a={f(near1, 1).a - raise * 68} b={f(near1, 1).b + raise * 84} />
      </g>
    </g>
  );
};
/** the dot's home and other places on a standing horse, in the world */
const spot = (x: number, y: number, dir: number, where: 'cloth' | 'head' | 'tail'): P =>
  where === 'cloth' ? [x - 4 * dir + 34, y - 212 + 30 + 17] : where === 'head' ? [x + dir * 238, y - 452] : [x - dir * 196, y - 212];

// ---- the fair: giant letters that say वाह, and a guard who is a full stop
const G = 970, HX = 1290, BX = 915, BIG = 480;
const Guard: React.FC<{t: number; up?: number; hit?: number; mood?: Track<any>; look?: any; hop?: number}> = ({t, up = 0, hit = -9, mood = 'calm', look, hop = 0}) => {
  const d = t - hit, a = d > 0 ? -12 * Math.exp(-2.6 * d) * Math.cos(d * 11) : 0;
  return (
    <g transform={`translate(${BX} ${G - up * 82 - hop}) rotate(${a + up * sn(t, 1.2) * 1.5}) scale(1 ${1 - up * 0.24})`}>
      {!up && <ellipse rx={60} ry={12} fill="#2b2352" opacity={0.2} />}
      <rect x={-46} y={-306} width={92} height={322} rx={26} fill={INK} />
      <rect x={-46} y={-312} width={92} height={316} rx={26} fill="#fff" />
      <rect x={-35} y={-301} width={70} height={294} rx={16} fill="#ef4f5f" />
      <Toon t={t} x={0} y={-226} w={62} mood={mood} look={look} seed={0.8} />
    </g>
  );
};
const Fair: React.FC<{t: number; shots: [number, number, number, number][]; knocks?: number[]; guard?: React.ReactNode; letters?: any; crowd?: any; front?: React.ReactNode; children?: React.ReactNode}> = ({t, shots, knocks, guard, letters, crowd = {}, front, children}) => (
  <Stage t={t} place="fair" h={560} floor={G} shots={shots} knocks={knocks} front={front}>
    <Animal t={t} id="mouse" x={222} y={678} shade={0} hop={crowd.hop?.map((h: number) => h + 0.1)} high={70} />
    <Animal t={t} id="hen" x={720} y={680} s={0.9} shade={0} flip={crowd.hen ?? false} hop={crowd.hop} high={70} />
    <Word t={t} text="वाह" size={BIG} x={480} y={G + 0.46 * BIG} {...letters} />
    {guard ?? <Guard t={t} />}
    <Animal t={t} id="elephant" x={1700} y={930} s={0.9} flip hop={crowd.hop?.map((h: number) => h + 0.16)} high={60} />
    <Animal t={t} id="goat" x={1560} y={985} s={0.9} flip hop={crowd.hop?.map((h: number) => h + 0.05)} high={110} {...crowd.goat} />
    <Animal t={t} id={crowd.cat ?? 'cat_sit'} x={1745} y={1010} s={0.9} flip hop={crowd.hop} high={120} />
    {children}
  </Stage>
);

// ---- 0: the dot comes down the hill
const S0: React.FC<{t: number}> = ({t}) => {
  const bindi = wd(0, 'बिंदी'), hill = wd(0, 'पहाड़ी'), him = wd(0, 'उसे'), home = wd(0, 'घर');
  const path: [number, number, number][] = [[-0.2, 130, 690], [0.5, 290, 745], [1.25, 470, 785], [bindi - 0.5, 640, 815], [hill, 860, 850], [hill + 0.75, 1060, 880], [him - 0.1, 1230, 905]];
  let p: P = [1230, 905], floor = 905, spin = 0, at = him - 0.1;
  for (let i = 0; i < path.length - 1; i++) {
    const [a, x, y] = path[i], [b, u, v] = path[i + 1];
    if (t >= a && t < b) (p = arc(t, a, b, [x, y], [u, v], i === 3 ? 190 : 70)), (floor = mix(y, v, (t - a) / (b - a))), (spin = (p[0] - 1230) * 1.1), (at = a);
  }
  return (
    <Stage t={t} place="hills" h={560} shots={[[0, 430, 560, 1.75], [1.6, 620, 620, 1.6], [hill + 0.4, 960, 700, 1.5], [him, 1180, 720, 1.5], [L(1), 1210, 720, 1.75]]} front={<Near t={t} kind="flowers" side="left" />}>
      <Animal t={t} id={[[0, 'cat_sleep'], [hill + 0.35, 'cat_shock'], [him, 'cat_sit']]} x={745} y={865} s={1.05} hop={hill + 0.35} flip={[[0, false], [him, true], [home, false]]} />
      {t < hill + 0.4 && <Puffs t={t} at={[0.1, hill - 0.6]} x={800} y={740} size={40} />}
      <Animal t={t} id="mouse" x={1480} y={960} walk={[[0, 1560, 950], [wd(0, 'रोको') + 0.5, 1400, 950]]} hop={[0.7, hill, hill + 0.7]} flip />
      <ellipse cx={p[0]} cy={floor + 41} rx={34} ry={7} fill="#2b2352" opacity={0.2} />
      <Dot t={t} x={p[0]} y={p[1]} a={spin} sq={land(t, at)} mood={[[0, 'wow'], [him, 'sad'], [home, 'think']]} up={t < him} look={[[0, 'me'], [him, 'left'], [him + 0.35, 'right'], [home, 'up']]} />
      <Say t={t} at={[home - 0.15, L(1)]} x={1390} y={690} to={[1270, 860]} think w={120}>
        <g transform="translate(0 46)" {...K}>
          <rect x={-46} y={-60} width={92} height={60} fill="#fff1d6" />
          <path d="M-62 -58L0 -112L62 -58Z" fill="#ef6a5a" />
          <path d="M-14 0V-34Q0 -48 14 -34V0Z" fill="#4fb4ea" />
        </g>
      </Say>
    </Stage>
  );
};

// ---- 1: under other names nothing changes
const Board: React.FC<{t: number; x: number; text: string; children?: React.ReactNode; jig?: number}> = ({t, x, text, children, jig = -9}) => (
  <Act t={t} x={x} y={930} w={300} h={380} shake={jig}>
    <g {...K}>
      <rect x={-13} y={-170} width={26} height={172} fill="#c9802f" />
      <rect x={-168} y={-400} width={336} height={240} rx={24} fill="#fff6d8" strokeWidth={7} />
    </g>
    <Name t={t} text={text} s={text === 'बकरी' ? 126 : 138} y={-256} />
    {children}
  </Act>
);
const S1: React.FC<{t: number}> = ({t}) => {
  const sit1 = wd(1, 'बैठी'), still = wd(1, 'हाथी', 3), goat = wd(1, 'बकरी'), sit2 = wd(1, 'बैठी', 2), she = wd(1, 'बकरी', 2), lick = wd(1, 'चखने');
  const A: P = [760 - 0.69 * 138, 930 - 256 + 0.37 * 138], B: P = [1160 - 0.84 * 126, 930 - 256 + 0.36 * 126];
  const p: P = t < 7.1 ? arc(t, L(1) - 0.3, 7.1, [330, 760], [470, 890], 60) : t < sit1 ? arc(t, 7.5, sit1 - 0.05, [470, 890], A, 150) : t < goat + 0.3 ? A : t < sit2 ? arc(t, goat + 0.5, sit2 - 0.05, A, B, 210) : t < lick + 0.35 ? B : arc(t, lick + 0.35, lick + 1.3, B, [1000, 1130], 330);
  const tongue = pr(t, lick - 0.15, lick + 0.1) * (1 - pr(t, lick + 0.35, lick + 0.55)), gx = 1520 - pr(t, she - 0.2, she + 0.35) * 52;
  return (
    <Stage t={t} place="farm_field" h={640} floor={930} shots={[[L(1) - 1, 620, 620, 1.35], [sit1, 640, 620, 1.4], [still, 560, 600, 1.5], [goat, 900, 620, 1.35], [sit2, 1180, 640, 1.45], [lick, 1180, 650, 1.75], [L(2), 1120, 660, 1.6]]} front={<Near t={t} kind="grass" side="right" />}>
      <Animal t={t} id="elephant" x={325} hop={[still + 0.05, wd(1, 'रहा') + 0.1]} high={36} />
      <Animal t={t} id="chick" x={960} y={985} walk={[[L(1), 560, 990], [goat, 930, 990], [lick, 930, 990], [lick + 0.7, 820, 990]]} hop={[sit1 + 0.2, sit2 + 0.1]} />
      <Board t={t} x={760} text="हाथी" jig={sit1} />
      <Board t={t} x={1160} text="बकरी" jig={sit2} />
      {t > sit1 + 0.3 && t < goat && <Puffs t={t} at={[sit1 + 0.35, goat - 0.9]} x={560} y={430} text="?" size={80} />}
      <g transform={`translate(${gx - 1440} 0)`}>
        <Animal t={t} id="goat" x={1440} s={1.15} flip a={-4 * pr(t, she, lick)} hop={she - 0.3} high={40} />
        <g transform="translate(1322 744)"><path d={`M6 -6Q${-120 * tongue} 22 ${-200 * tongue} ${-26 * tongue}Q${-236 * tongue} ${-30 * tongue} ${-230 * tongue} ${-4 * tongue}Q${-130 * tongue} 52 6 9Z`} fill="#ff8fa3" {...K} strokeWidth={4} opacity={cl(tongue * 5)} /></g>
      </g>
      <Dot t={t} x={p[0]} y={p[1]} r={24 + 8 * (1 - pr(t, 7.5, sit1)) + 8 * pr(t, lick + 0.35, lick + 0.7)} sq={land(t, sit1 - 0.05) + land(t, sit2 - 0.05)} a={t > lick + 0.35 ? (t - lick - 0.35) * 260 : 0} mood={[[0, 'happy'], [still, 'think'], [goat + 0.5, 'wow'], [sit2, 'happy'], [she, 'worry'], [lick, 'shock']]} look={[[0, 'me'], [sit1, 'left'], [still + 0.6, 'me'], [sit2, 'me'], [she, 'right']]} up={t > lick} />
    </Stage>
  );
};

// ---- 2: the horse that stands like a box
const S2: React.FC<{t: number}> = ({t}) => {
  const push = wd(2, 'धक्का'), race = wd(2, 'आज'), but = wd(2, 'पर'), box = wd(2, 'डिब्बे'), stood = wd(2, 'खड़ा');
  const slip = Math.max(0, sn(t, 0.5)) * 10;
  return (
    <Fair t={t} shots={[[L(2) - 1, 1150, 700, 1.5], [push + 0.3, 1120, 720, 1.6], [race, 700, 690, 1.3], [but - 0.2, 860, 690, 1.3], [box, 1250, 720, 1.4], [L(3), 1290, 740, 1.55]]} crowd={{hop: [wd(2, 'दौड़'), wd(2, 'थी')]}} guard={<Guard t={t} mood="calm" look={[[0, 'right']]} />}>
      <Horse t={t} x={HX + (t > push && t < race ? slip * 0.3 : 0)} />
      <Who t={t} name="kabir" pose={[[0, 'reach'], [but, 'think']]} x={t < but ? 1000 + slip : 1000} a={t < but ? 9 : 0} mood={[[0, 'cross'], [push, 'shock'], [race, 'cross'], [but, 'worry']]} look="right" />
      {t < race && [0, 1].map((i) => { const q = (t * 1.7 + i / 2) % 1; return <ellipse key={i} cx={960 - q * 90} cy={964 - q * 26} rx={10 + 30 * q} ry={7 + 18 * q} fill="#fff3da" opacity={0.85 * (1 - q)} />; })}
      <Thing t={t} id="box" x={1120} y={1040} w={190} drop={box} face={[[0, 'calm']]} faceAt={[0, 0.6, 0.5]} />
      <DotOn t={t} a={stood - 0.5} b={stood + 0.1} from={[820, 1000]} to={[1120, 1040 - 150 - 26]} r={30} h={190} />
    </Fair>
  );
};
/** a hop that stays */
const DotOn: React.FC<{t: number; a: number; b: number; from: P; to: P; r: number; h: number; mood?: any; look?: any; up?: boolean; talk?: any}> = ({t, a, b, from, to, r, h, mood = 'happy', look, up, talk}) => {
  if (t < a) return null;
  const p = arc(t, a, b, from, to, h);
  return <Dot t={t} x={p[0]} y={p[1]} r={r} sq={land(t, b)} a={t < b ? (1 - (t - a) / (b - a)) * -300 : 0} mood={mood} look={look} up={up || t < b} talk={talk} />;
};

// ---- the name, big. The card's line is at y = CY
const CS = 300, CX = 960, CY = 560, HOME: P = [CX + 0.343 * CS, CY + 0.17 * CS];
const Card: React.FC<{t: number; jump?: any; hot?: any; show?: number}> = ({t, jump, hot, show}) => <Word t={t} text="घोडा" tile="card" size={CS} x={CX} y={CY + 0.46 * CS} jump={jump} hot={hot} show={show} />;
const Close: React.FC<{t: number; shots: [number, number, number, number][]; horse?: React.ReactNode; children: React.ReactNode}> = ({t, shots, horse, children}) => (
  <Stage t={t} place="fair" h={760} floor={1010} shots={shots}>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#fff8e0" opacity={0.34} />
    {horse}
    {children}
  </Stage>
);

// ---- 3: reading the name
const S3: React.FC<{t: number}> = ({t}) => {
  const read = wd(3, 'पढ़ा'), name = wd(3, 'घो-डा'), fear = wd(3, 'डर'), box = wd(3, 'डिब्बे');
  if (t < read - 0.1)
    return (
      <Fair t={t} shots={[[L(3) - 1, 1290, 740, 1.5], [read, 1230, 750, 1.95]]}>
        <Horse t={t} x={HX} mood="side" />
        <Who t={t} name="kabir" walk={[[L(3) - 0.3, 1000], [L(3) + 0.5, 1010]]} pose="point" mood="think" look={[1290, 760]} talk={[L(3), read]} />
        <Thing t={t} id="box" x={1120} y={1040} w={190} face="calm" faceAt={[0, 0.6, 0.5]} />
        <Dot t={t} x={1120} y={864} r={30} look="up" />
      </Fair>
    );
  return (
    <Close t={t} shots={[[read, 960, 520, 1.15], [name, 960, 500, 1.3], [name + 0.7, 980, 500, 1.3], [fear, 960, 590, 1.08], [L(4), 960, 600, 1.12]]}>
      <Card t={t} jump={[[name + 0.42, 1], [fear, 1], [box, 1]]} hot={[[0, -1], [name, 0], [name + 0.4, 1]]} show={read - 0.1} />
      <Act t={t} x={420} y={1000} w={520} h={300} show={fear - 0.1}>
        <Animal t={t} id="mouse" x={-130} y={0} h={1150} shake={[fear + 0.2, fear + 1.1, fear + 2]} />
        <Animal t={t} id="cat_sit" x={120} y={0} h={950} s={pr(t, fear + 0.1, fear + 0.5, back)} flip />
      </Act>
      <Word t={t} text="डर" size={170} x={340} y={740} show={fear} hot={0} c="#4a2717" hotC="#ef4f5f" />
      <Thing t={t} id="box" x={1610} y={1000} w={270} drop={box} face={[[0, 'calm'], [box + 0.8, 'proud']]} faceAt={[0, 0.58, 0.5]} />
      <Word t={t} text="डिब्बा" size={150} x={1610} y={750} show={box} hot={0} c="#4a2717" hotC="#ef4f5f" />
    </Close>
  );
};

// ---- 4: on the forehead it is only pretty
const S4: React.FC<{t: number}> = ({t}) => {
  const me = wd(4, 'मैं'), kab = wd(4, 'कबीर'), put = wd(4, 'लगा'), shy = wd(4, 'घोड़ा'), down = wd(4, 'बैठ');
  const on = t >= put, head = spot(HX, G, 1, 'head'), sit = pr(t, down - 0.15, down + 0.3);
  return (
    <Fair t={t} shots={[[L(4) - 1, 1120, 780, 1.9], [me + 0.5, 1120, 770, 1.85], [kab, 1180, 700, 1.5], [put, 1400, 620, 1.75], [shy + 0.5, 1440, 610, 1.9], [down, 1300, 720, 1.5], [L(5), 1280, 730, 1.5]]} knocks={[down + 0.25]} crowd={{hop: [put + 0.2]}}>
      <Horse t={t} x={HX} sit={sit} mood={[[0, 'stiff'], [kab, 'side'], [put, 'wow'], [shy, 'shy']]} on={on ? 'head' : ''} dotProps={{r: 20, mood: 'proud', sq: land(t, put)}} nod={pr(t, shy, shy + 0.5) * 12} wag={0} />
      <Who t={t} name="kabir" walk={[[kab - 0.9, 830], [kab + 0.1, 1010]]} pose={[[0, 'stand'], [put - 0.5, 'reach'], [put + 0.6, 'cheer'], [down, 'think']]} mood={[[0, 'think'], [kab, 'happy'], [put, 'laugh'], [down, 'worry']]} look={[[0, [1120, 860]], [put - 0.4, [1500, 500]], [down, 'right']]} />
      <Thing t={t} id="box" x={1120} y={1040} w={190} face={[[0, 'calm'], [down + 0.3, 'wow']]} faceAt={[0, 0.6, 0.5]} />
      {!on && (t < put - 0.7 ? <Dot t={t} x={1120} y={864} r={30} sq={land(t, L(4))} talk={[L(4), kab - 0.1]} wave look="me" /> : <DotOn t={t} a={put - 0.7} b={put} from={[1120, 864]} to={head} r={24} h={130} mood="wow" />)}
      <Say t={t} at={[me - 0.15, kab + 0.25]} x={1075} y={630} to={[1115, 828]} text="मैं कुछ करूँ?" size={40} />
      {t > shy && <Puffs t={t} at={[shy, down]} x={1560} y={470} text="heart" size={44} />}
    </Fair>
  );
};

// ---- 5: on the tail only the tail dances
const S5: React.FC<{t: number}> = ({t}) => {
  const put = wd(5, 'लगाया'), dance = wd(5, 'नाची'), no = wd(5, 'घोड़ा'), crowd = wd(5, 'भीड़'), wah = wd(5, 'वाह');
  const head = spot(HX, G + 104, 1, 'head'), tail: P = [HX - 196, G - 212 + 104];
  return (
    <Fair t={t} shots={[[L(5) - 1, 1290, 730, 1.5], [put, 1130, 790, 1.8], [dance + 0.3, 1130, 790, 1.85], [no + 0.2, 1330, 720, 1.5], [crowd - 0.1, 1600, 760, 1.6], [L(6), 1590, 750, 1.75]]} crowd={{goat: {hop: [wah]}}}>
      <Horse t={t} x={HX} sit={1} mood={[[0, 'shy'], [dance, 'side'], [crowd, 'stiff']]} nod={t < dance ? 8 : -8 * pr(t, dance, dance + 0.3)} wag={pr(t, dance - 0.1, dance + 0.1)} on={t < put - 0.55 ? 'head' : t >= put ? 'tail' : ''} dotProps={{r: 20, mood: t > dance ? 'laugh' : 'proud', sq: land(t, put)}} />
      <Who t={t} name="kabir" x={960} pose={[[0, 'think'], [put - 0.5, 'point'], [dance, 'cheer'], [no + 0.3, 'stand']]} mood={[[0, 'think'], [put, 'happy'], [dance, 'laugh'], [no + 0.3, 'sad']]} look={[1110, 830]} />
      <Thing t={t} id="box" x={1170} y={1050} w={150} face="calm" faceAt={[0, 0.6, 0.5]} />
      {t >= put - 0.55 && t < put && <DotOn t={t} a={put - 0.55} b={put} from={head} to={tail} r={20} h={210} mood="wow" />}
      <Say t={t} at={[wah - 0.1, L(6)]} x={1610} y={500} to={[1525, 735]} text="वाह।" size={46} />
    </Fair>
  );
};

// ---- 6: where does it belong?
const Ring: React.FC<{t: number; x: number; y: number; a: number; end?: number}> = ({t, x, y, a, end = 999}) => (t < a || t > end ? null : <circle cx={x} cy={y} r={42 * pr(t, a, a + 0.3, back)} fill="#fff" fillOpacity={0.6} stroke="#ef4f5f" strokeWidth={7} strokeDasharray="16 12" strokeDashoffset={-t * 26} />);
const TOP: P = [770, 190], SIDE: P = [1420, 520], WAIT: P = [1230, 800];
const S6: React.FC<{t: number}> = ({t}) => {
  const q = wd(6, 'बिंदी'), where = wd(6, 'कहाँ'), sit = wd(6, 'बैठेगी');
  const stops: [number, P][] = [[L(6) - 1, [1230, 1130]], [q, WAIT], [where + 0.35, TOP], [sit + 0.45, SIDE], [L(7) - 0.5, WAIT]];
  let p = WAIT, at = -9;
  for (const [i, [b, to]] of stops.entries()) {
    if (!i) continue;
    const a = b - 0.5;
    if (t >= a) (p = arc(t, a, b, stops[i - 1][1], to, 90)), (at = b);
  }
  return (
    <Close t={t} shots={[[L(6) - 1, 960, 560, 1.06], [where, 980, 540, 1.16], [LE(6), 980, 540, 1.16], [L(7), 1000, 550, 1.28]]}>
      <Who t={t} name="kabir" x={330} pose={[[0, 'point'], [q, 'think']]} mood={[[0, 'happy'], [q, 'think']]} look={[[0, 'me'], [q, p], [LE(6) + 0.3, 'me'], [LE(6) + 1.3, p]]} talk={[L(6), LE(6)]} />
      <Card t={t} jump={[[LE(6) + 0.55, 1], [LE(6) + 1.45, 1]]} />
      <Ring t={t} x={TOP[0]} y={TOP[1]} a={where} />
      <Ring t={t} x={SIDE[0]} y={SIDE[1]} a={where + 0.15} />
      <Ring t={t} x={HOME[0]} y={HOME[1]} a={where + 0.3} />
      <Animal t={t} id="hen" x={1600} y={1010} walk={[[L(6), 1800], [L(6) + 1, 1620]]} h={700} hop={LE(6) + 1} />
      <Dot t={t} x={p[0]} y={p[1]} r={38} sq={land(t, at)} mood={[[0, 'think'], [LE(6) + 0.5, 'wow'], [LE(6) + 1.4, 'think']]} look={[[0, 'me'], [LE(6), 'left'], [LE(6) + 0.8, 'me']]} />
    </Close>
  );
};

// ---- 7: home. And the tongue jumps too
const Mouth: React.FC<{t: number; up: number}> = ({t, up}) => (
  <g>
    <path d="M30 168L66 250L96 150Z" fill="#fff" {...K} strokeWidth={6} />
    <circle r={182} fill="#fff" {...K} strokeWidth={7} />
    <path d="M26 166L66 236L92 150Z" fill="#fff" />
    <path d="M-132 -62Q0 -104 132 -62Q142 104 0 124Q-142 104 -132 -62Z" fill="#8e2434" {...K} strokeWidth={8} />
    <path d="M-112 -66Q0 -98 112 -66L106 -34Q0 -56 -106 -34Z" fill="#fff" stroke={INK} strokeWidth={3} />
    <path d={`M-88 92C-84 30 -52 ${mix(30, -12, up)} -30 ${mix(36, -34, up)}C-14 ${mix(28, -52, up)} 14 ${mix(28, -52, up)} 30 ${mix(36, -34, up)}C52 ${mix(30, -12, up)} 84 30 88 92Q0 134 -88 92Z`} fill="#ff8fa3" {...K} strokeWidth={6} />
    <path d={`M0 ${mix(52, -16, up)}V92`} stroke="#e0677e" strokeWidth={6} strokeLinecap="round" />
    <path d={`M-150 ${-96 + sn(t, 1) * 2}Q-60 -132 0 -112Q60 -132 150 -96`} fill="none" stroke="#e46a6a" strokeWidth={16} strokeLinecap="round" />
    <path d="M-120 124Q0 172 120 124" fill="none" stroke="#e46a6a" strokeWidth={16} strokeLinecap="round" />
  </g>
);
const S7: React.FC<{t: number}> = ({t}) => {
  const yes = wd(7, 'हाँ'), box = wd(7, 'डिब्बे'), under = wd(7, 'नीचे'), name = wd(7, 'घोड़ा'), you = wd(7, 'तुम'), again = wd(7, 'घोड़ा', 2), tongue = wd(7, 'जीभ'), leap = wd(7, 'छलाँग');
  const home = under + 0.2, on = t >= home, p = on ? HOME : t < home - 0.55 ? WAIT : arc(t, home - 0.55, home, WAIT, HOME, 60);
  const up = pr(t, tongue + 0.3, tongue + 0.6) * (1 - pr(t, leap + 0.06, leap + 0.16)) + pr(t, leap + 0.3, leap + 0.42) * (1 - pr(t, leap + 0.5, leap + 0.6));
  return (
    <Close t={t} shots={[[L(7) - 1, 1000, 550, 1.28], [box, 1060, 580, 1.4], [home, 1060, 600, 1.55], [name + 0.3, 1100, 540, 1.12], [you + 0.2, 900, 550, 1.1], [tongue, 720, 520, 1.2], [LE(7), 740, 520, 1.25]]}
      horse={<Horse bare t={t} x={1420} y={1010} s={1.15} mood={[[0, 'stiff'], [home, 'side'], [name, 'wow'], [you, 'happy']]} sit={0} lift={Math.abs(sn(t, 0.7)) * 34 * pr(t, you, you + 0.3)} wag={pr(t, name, name + 0.2)} nod={pr(t, name, name + 0.2, back) * -7} on="" />}>
      <Who t={t} name="kabir" x={330} pose={[[0, 'think'], [yes, 'cheer'], [box, 'point'], [name, 'cheer'], [you, 'point'], [tongue, 'stand']]} mood={[[0, 'think'], [yes, 'laugh'], [you, 'happy'], [tongue, 'laugh']]} look={[[0, HOME], [you, 'me']]} talk={[[yes, under + 0.3], [you, again + 0.4]]} />
      <Card t={t} hot={[[0, -1], [box, 1], [home, -1], [name, 1], [you, -1], [again, 1], [again + 0.6, -1]]} jump={[[box, 1], [name + 0.15, 1], [again + 0.15, 1]]} />
      <Ring t={t} x={HOME[0]} y={HOME[1]} a={0} end={home} />
      <Thing t={t} id="box" x={1560} y={1040} w={160} show={[box - 0.1, home + 0.2]} face="happy" faceAt={[0, 0.58, 0.5]} />
      <g transform={`translate(0 ${[name + 0.15, again + 0.15, ...(t < home ? [box] : [])].reduce((a, j) => a - (t > j && on ? Math.abs(Math.sin(cl((t - j) / 0.42) * Math.PI)) * CS * 0.34 : 0), 0)})`}>
        <Dot t={t} x={p[0]} y={p[1]} r={35} sq={land(t, home)} arms={!on || t > you} wave={t > you} mood={[[0, 'wow'], [home, 'laugh'], [name + 0.5, 'happy']]} look="me" />
      </g>
      <Petals t={t} a={home} x={HOME[0]} y={HOME[1]} n={26} />
      {t > tongue - 0.1 && <g transform={`translate(330 290) scale(${pr(t, tongue - 0.1, tongue + 0.25, back)})`}><Mouth t={t} up={up} /></g>}
    </Close>
  );
};

// ---- 8: the gallop past all the cousins
const S8: React.FC<{t: number}> = ({t}) => {
  const tree = wd(8, 'पेड़'), road = wd(8, 'सड़क'), hill = wd(8, 'पहाड़'), ours = wd(8, 'बिंदी', 4), hand = wd(8, 'हाथ');
  const t0 = L(8) - 0.4, far = (t - t0) * 170, near = (t - t0) * 900, X = (w: number) => 1420 - 430 * (t - w);
  const hop = (w: number) => -Math.abs(Math.sin(cl((t - w) / 0.45) * Math.PI)) * 30;
  const hx = mix(400, 580, pr(t, t0, tree)), bounce = Math.abs(sn(t, 0.5)) * 18;
  return (
    <Stage t={t} place="hills" h={560} floor={990} air="none" shots={[[t0, 640, 660, 1.35], [tree, 960, 560, 1.04], [ours - 0.3, 960, 560, 1.04], [ours + 0.5, 620, 770, 1.85], [L(9), 610, 780, 1.95]]}>
      {[-1, 0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 1918 - (far % 1918) + (Math.floor(far / 1918) + i) % 2 * 0} 0) ${(Math.floor(far / 1918) + i) % 2 ? 'translate(1920 0) scale(-1 1)' : ''}`}><Pic id="hills" x={0} y={0} w={1920} /></g>)}
      {/* the mountain */}
      <g transform={`translate(${X(hill)} 870)`}>
        <path d="M-560 20L-250 -420L-160 -360L40 -690L250 -400L330 -450L620 20Z" fill="#8fa3d9" {...K} strokeWidth={6} />
        <path d="M40 -690L-78 -496L-20 -530L24 -486L82 -536L150 -536Z" fill="#fff" {...K} />
        <path d="M-420 20L-240 -240L-60 20ZM120 20L330 -230L520 20Z" fill="#7a8fca" opacity={0.6} />
        <Name t={t} text="पहाड" s={190} x={20} y={-350 + hop(wd(8, 'बिंदी', 3))} rim dot wave={t > hill} />
      </g>
      {/* grass and road run faster */}
      <path d={`M-100 ${870}Q300 846 700 866T1500 862T2100 866V1200H-100Z`} fill="#8ec558" />
      <rect x={-100} y={905} width={2200} height={122} fill="#ead6ae" />
      <path d="M-100 905H2100M-100 1027H2100" stroke="#cdb17c" strokeWidth={7} />
      {[...Array(9)].map((_, i) => {
        const u = ((i * 270 - near) % 2430 + 2430) % 2430 - 200;
        return <g key={i}><ellipse cx={u} cy={935 + (i % 3) * 32} rx={22 + (i % 4) * 9} ry={6} fill="#cdb17c" /><path d={`M${u + 90} 896q4 -34 -8 -44M${u + 100} 896q2 -40 8 -50M${u + 110} 896q6 -28 20 -34`} stroke="#5f9f3e" strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
      })}
      {/* the tree */}
      <g transform={`translate(${X(tree)} 896)`}>
        <path d="M-34 0C-20 -120 -24 -220 -40 -330H44C26 -220 26 -120 42 0Z" fill="#9a6a3c" {...K} />
        <path d="M-200 -380C-290 -470 -220 -600 -120 -590C-90 -700 90 -700 120 -596C230 -610 290 -480 196 -384C150 -310 -130 -310 -200 -380Z" fill="#68b04e" {...K} strokeWidth={6} />
        <path d="M-180 -500Q-150 -560 -96 -556M70 -620Q110 -610 120 -570" stroke="#a7d873" strokeWidth={12} fill="none" strokeLinecap="round" />
        <Name t={t} text="पेड" s={190} y={-420 + hop(wd(8, 'बिंदी', 1))} rim dot wave={t > tree} />
      </g>
      {/* the road sign */}
      <g transform={`translate(${X(road)} 896)`}>
        <path d="M-14 0V-420H14V0Z" fill="#b9c2cc" {...K} />
        <rect x={-235} y={-650} width={470} height={260} rx={30} fill="#3f9b6a" {...K} strokeWidth={6} />
        <rect x={-219} y={-634} width={438} height={228} rx={20} fill="none" stroke="#fff" strokeWidth={7} />
        <Name t={t} text="सडक" s={170} y={-486 + hop(wd(8, 'बिंदी', 2))} c="#fff" dot wave={t > road} />
      </g>
      <Who t={t} name="kabir" x={mix(150, 110, pr(t, tree, hill)) - 420 * pr(t, hill + 0.4, ours)} y={1015 - bounce} pose="run" a={sn(t, 0.5) * 4} mood={[[0, 'laugh'], [hill, 'wow']]} look="right" shade={0.6} />
      {[0, 1, 2].map((i) => { const q = (t * 2.2 + i / 3) % 1; return <ellipse key={i} cx={hx - 180 - q * 190} cy={985 - q * 40} rx={18 + 40 * q} ry={12 + 24 * q} fill="#fff3da" opacity={0.8 * (1 - q)} />; })}
      <Horse t={t} x={hx} y={990} run={pr(t, t0, t0 + 0.3)} mood="happy" on="cloth" dotProps={{r: 17, arms: true, wave: t > ours - 0.1 || undefined, mood: t > hand ? 'laugh' : 'happy', look: 'me'}} />
    </Stage>
  );
};

// ---- 9 and 10: the full stop
const HS = BX + 36 + 284, OFF = wd(9, 'बिंदी') - 0.05, LAND = wd(10, 'गिरी') - 0.02;
const HOME2 = spot(HS, G, -1, 'cloth');
const S9: React.FC<{t: number}> = ({t}) => {
  const stick = wd(9, 'रुकने'), bar = wd(9, 'डंडा'), stop = wd(9, 'रुक') - 0.15;
  const x = t < stop ? mix(2250, HS + 40, eio(cl((t - L(9) + 0.1) / (stop - L(9) + 0.1)) * 0.5 + 0) * 2) : HS + 40 * (1 - pr(t, stop, stop + 0.25));
  const run = 1 - pr(t, stop - 0.1, stop + 0.1), p = t < OFF ? HOME2 : flight(t);
  return (
    <Fair t={t} shots={[[L(9) - 0.5, 1560, 720, 1.25], [wd(9, 'आया'), 1480, 720, 1.3], [stick + 0.3, 940, 760, 1.6], [bar + 0.3, 960, 760, 1.6], [stop, 1130, 720, 1.35], [OFF, 1180, 720, 1.5], [L(10), 1120, 560, 1.25]]} knocks={[stop + 0.25]} crowd={{cat: [[0, 'cat_sit'], [OFF, 'cat_shock']], hop: [L(9) + 0.3]}} guard={<Guard t={t} hit={stop + 0.25} mood={[[0, 'calm'], [stick, 'cross'], [stop + 0.25, 'shock'], [OFF, 'wow']]} look="right" />}>
      <Horse t={t} x={x} dir={-1} run={run} lean={-9 * pr(t, stop - 0.1, stop + 0.1) * (1 - pr(t, stop + 0.4, stop + 0.7))} mood={[[0, 'happy'], [stop, 'wow'], [OFF + 0.2, 'side']]} raise={pr(t, OFF, OFF + 0.2, back)} on={t < OFF ? 'cloth' : ''} dotProps={{r: 17, mood: t > stop ? 'shock' : 'laugh', arms: true, up: true}} />
      {t > stop - 0.2 && t < stop + 1 && [0, 1, 2, 3].map((i) => { const q = cl((t - stop + 0.2 - i * 0.08) / 0.8); return <ellipse key={i} cx={HS - 130 + i * 80 - q * 60} cy={965 - q * 50} rx={60 * q} ry={34 * q} fill="#fff3da" opacity={1 - q} />; })}
      {t >= OFF && <Dot t={t} x={p[0]} y={p[1]} r={mix(17, 40, pr(t, OFF, OFF + 0.5))} a={-(t - OFF) * 300} mood="shock" up />}
    </Fair>
  );
};
const TOPX: P = [1060, 330];
const flight = (t: number): P => {
  const a = OFF, b = wd(10, 'उड़कर') + 0.1, c = wd(10, 'नीचे');
  if (t < b) { const k = 1 - (1 - cl((t - a) / (b - a))) ** 2; return [mix(HOME2[0], TOPX[0], k), mix(HOME2[1], TOPX[1], k)]; }
  const w: P = [mix(TOPX[0], BX + 10, pr(t, b, c)), TOPX[1] + sn(t - b, 0.9) * 14];
  if (t < c) return w;
  const k = cl((t - c) / (LAND - c));
  return [mix(BX + 10, BX, k), mix(TOPX[1] + sn(c - b, 0.9) * 14, G - 40, k * k)];
};
const S10: React.FC<{t: number}> = ({t}) => {
  const all = wd(10, 'सारी'), shout = wd(10, 'चिल्लाई'), wah = wd(10, 'वाह'), look = LE(10) + 1.1, go = LE(10) + 2.1, home = go + 0.75;
  // the guard leaps out of the way, lands on the dot's head, and comes down again when it goes home
  const up = pr(t, LAND - 0.22, LAND + 0.12, back) * (1 - pr(t, go + 0.1, go + 0.3)), over = Math.sin(cl((t - LAND + 0.25) / 0.5) * Math.PI) * 110;
  const p: P = t < LAND ? flight(t) : t < go ? [BX, G - 40] : arc(t, go, home, [BX, G - 40], HOME2, 260);
  const hops = [all + 0.1, wah - 0.05, wah + 0.6, wah + 1.25];
  const air = wd(10, 'नीचे');
  return (
    <Fair t={t} shots={[[L(10) - 1, 1120, 560, 1.25], [wd(10, 'उड़कर'), 1040, 440, 1.45], [air, 930, 640, 1.4], [LAND + 0.1, 800, 760, 1.5], [all + 0.5, 1260, 680, 1.2], [shout + 0.1, 960, 620, 1.05], [look - 0.3, 940, 630, 1.05], [look + 0.6, 1060, 710, 1.45], [home + 0.1, 1130, 720, 1.5], [home + 2.5, 1180, 715, 1.6]]}
      knocks={[LAND, wah + 0.05]} crowd={{hop: hops, hen: t > LAND ? false : true}}
      letters={{jump: [[wah, 0], [wah + 0.1, 1], [wah + 0.2, 2]], hot: [[0, -1]]}}
      guard={<g><Guard t={t} up={up} hop={over} mood={[[0, 'wow'], [LAND, 'laugh'], [go + 0.2, 'wow'], [home, 'calm']]} look={t < LAND ? 'up' : t > go ? 'right' : 'down'} /></g>}>
      <Horse t={t} x={HS} dir={-1} raise={1 - pr(t, home + 0.1, home + 0.3)} mood={[[0, 'side'], [look, 'stiff'], [home, 'wow'], [home + 0.5, 'happy']]} wag={pr(t, home + 0.4, home + 0.6)} lift={t > home + 0.5 ? Math.abs(sn(t - home - 0.5, 1)) * 40 * cl((home + 1.5 - t) * 6) : 0} on={t >= home ? 'cloth' : ''} dotProps={{r: 17, arms: true, wave: t > home + 0.4, mood: 'laugh', sq: land(t, home), look: 'me'}} />
      <Who t={t} name="kabir" walk={[[LAND + 0.1, 1980, 1010], [shout, 1470, 1010]]} pose={[[0, 'stand'], [wah - 0.05, 'cheer'], [look, 'stand']]} mood={[[0, 'laugh'], [look, 'wow'], [home + 0.3, 'laugh']]} look={[[0, 'left'], [look, [HS, 800]]]} />
      {t < home && <Dot t={t} x={p[0]} y={p[1]} r={t < go ? 40 : mix(40, 17, pr(t, go, home))} a={t < air ? (Math.round(((L(10) - OFF) * -300) / 360) * 360 + sn(t, 1.1) * 16) * (t < L(10) + 0.2 ? 0 : 1) + (t < L(10) + 0.2 ? -(t - OFF) * 300 : 0) : 0} sq={land(t, LAND) + up * 0.06} mood={[[0, 'shock'], [L(10) + 0.3, 'wow'], [air, 'shock'], [LAND + 0.3, 'laugh'], [look, 'think'], [go, 'happy']]} look={[[0, 'down'], [LAND, 'me'], [look, 'right'], [look + 0.5, 'left'], [look + 0.8, 'right']]} wave={t > L(10) && t < air} up={t >= air && t < LAND + 0.2} arms={t < LAND + 0.2 || t > go || t > wah} />}
      <Petals t={t} a={wah} x={700} y={640} n={60} kind="paper" />
    </Fair>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ef4f5f', 1100, 620]},
  {C: S2, from: ['#ffc23d', 1000, 700]},
  {C: S3, k: 'cut'},
  {C: S4, k: 'zoom', from: ['#ffc23d', 960, 620]},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#4fb4ea', 900, 500]},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#68c466', 560, 720]},
  {C: S9, from: ['#ffc23d', 960, 700]},
  {C: S10, k: 'cut'},
];
