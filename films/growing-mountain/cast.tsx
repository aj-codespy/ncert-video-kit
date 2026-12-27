// The cast, props and sets of this film. People and places are painted (pictures.json); the shell, the lift, the rock and the crumbs are drawn here so they can act.
import React from 'react';
import {Clouds, Eye, Laugh, Layer, Pic, Place, Spark, Txt as Txt0, back, blink, cl, eio, hOf, kf, makePeople, mix, mixc, pr, rnd, sc, sn, type Mood, type P, type Person, type View} from '@kit';

export const OUT = '#1b2342', // the dark navy outline of the painted people
  RED = '#ec4a37',
  SNOW = '#f7fbff';
/** lettering that never takes the outline of the group it sits in */
export const Txt: typeof Txt0 = (p) => (
  <g stroke="none">
    <Txt0 {...p} />
  </g>
);
const J = {stroke: OUT, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** 0..1..0 along a jump that starts at a and lasts d */
export const hop = (t: number, a: number, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));
/** a wobble that dies away after a landing at a */
export const jelly = (t: number, a: number, k = 1) => (t < a ? 0 : Math.sin((t - a) * 22) * Math.exp(-(t - a) * 6) * k);

/* ------------------------------------------------ the girl ------------------------------------------------ */
const indian = {skin: '#d7925e', brow: '#1a2036', lips: '#8c3a34'};
const PEOPLE = {
  shrug: {face: [424, 205, 41], ...indian, size: 1.3},
  shock: {face: [238, 202, 39], ...indian, size: 1.25},
  sit: {face: [334, 212, 40], ...indian, size: 1.28},
  point: {face: [414, 190, 34], ...indian, size: 1.22},
  summit: {face: [552, 178, 38], ...indian, size: 1.25},
  walk: {face: [440, 185, 40], ...indian},
  climb: {face: [472, 158, 40], ...indian},
  push: {face: [724, 205, 40], ...indian},
} satisfies Record<string, Person>;
type Pose = keyof typeof PEOPLE;
const made = makePeople(PEOPLE as Record<Pose, Person>, 'walk');
export const at = made.at;
export type GirlMood = Mood | 'effort';
/** seen from the side there is one eye, and it sits near the nose */
const SideFace: React.FC<{t: number; x: number; y: number; mood: GirlMood; lx: number; ly: number}> = ({t, x, y, mood, lx, ly}) => {
  const wide = mood === 'shock',
    shut = mood === 'happy' || mood === 'laugh',
    eff = mood === 'effort';
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={-22} cy={44} rx={18} ry={11} fill="#f0584a" opacity=".32" />
      <Eye x={0} y={0} r={wide ? 19 : 16} ry={wide ? 26 : 22} lx={lx} ly={ly} p={wide ? 0.42 : 0.62} skin={indian.skin} closed={shut ? 1 : eff ? 0.25 : blink(t, 0.5)} happy={shut} line={OUT} brow={[wide ? 0.8 : 0.45, eff ? 16 : -4, 2]} bc={indian.brow} />
      {mood === 'laugh' ? (
        <path d="M-12 56Q10 64 30 52Q28 84 6 82Q-10 78 -12 56Z" fill="#6b1235" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      ) : wide ? (
        <ellipse cx={16} cy={66} rx={9} ry={12} fill="#6b2230" />
      ) : eff ? (
        <path d="M-6 66q8 -9 15 0t15 -3" stroke={indian.lips} strokeWidth={6} fill="none" strokeLinecap="round" />
      ) : (
        <path d="M-8 60Q10 76 28 58" stroke={indian.lips} strokeWidth={6} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
/** x,y = the point between the feet; gh = how tall she stands on screen */
export const Girl: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; mood?: GirlMood; lx?: number; ly?: number; a?: number; flip?: boolean; sq?: number; shadow?: string}> = ({
  t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, sq = 0, shadow = '#3a4a86',
}) => {
  const W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    k = gh / hOf('walk', 1 / sc('walk', 1));
  return (
    <g>
      <ellipse cx={x} cy={y - 3} rx={W * k * (id === 'summit' ? 0.3 : 0.42)} ry={gh * 0.026} fill={shadow} opacity={0.28} />
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${1 + sq} ${1 - sq})`}>
        {id === 'walk' || id === 'climb' || id === 'push' ? (
          <g transform={`scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8) * 0.003)}) translate(${-W / 2} ${-H})`}>
            <Pic id={id} x={0} y={0} w={W} />
            <SideFace t={t} x={PEOPLE[id].face[0]} y={PEOPLE[id].face[1]} mood={mood} lx={lx} ly={ly} />
          </g>
        ) : (
          <made.Kid t={t} id={id} x={0} y={0} gh={gh} mood={mood === 'effort' ? 'worry' : mood} lx={lx} ly={ly} flip={flip} />
        )}
      </g>
    </g>
  );
};

/* ------------------------------------------------ shared colours ------------------------------------------------ */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="gBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b4" />
      <stop offset=".45" stopColor="#f6c24b" />
      <stop offset="1" stopColor="#d08a26" />
    </linearGradient>
    <linearGradient id="gBrassH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#d9982f" />
      <stop offset=".4" stopColor="#fff0b4" />
      <stop offset="1" stopColor="#d08a26" />
    </linearGradient>
    <linearGradient id="gCream" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset="1" stopColor="#ffe6cc" />
    </linearGradient>
    <linearGradient id="gCoral" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff9a84" />
      <stop offset=".5" stopColor="#fb6a55" />
      <stop offset="1" stopColor="#dd4836" />
    </linearGradient>
    <linearGradient id="gGlass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".62" />
      <stop offset=".5" stopColor="#c9f0ff" stopOpacity=".28" />
      <stop offset="1" stopColor="#ffffff" stopOpacity=".42" />
    </linearGradient>
    <linearGradient id="gStone" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f4f1f8" />
      <stop offset=".55" stopColor="#cfcbe0" />
      <stop offset="1" stopColor="#a39fc2" />
    </linearGradient>
    <linearGradient id="gIce" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f4feff" />
      <stop offset=".5" stopColor="#a8ecfb" />
      <stop offset="1" stopColor="#5cc3e8" />
    </linearGradient>
    <linearGradient id="gWater" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8ff0ea" />
      <stop offset="1" stopColor="#2fb4d0" />
    </linearGradient>
    <linearGradient id="gCoal" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#8f9bd0" />
      <stop offset=".4" stopColor="#4a5590" />
      <stop offset="1" stopColor="#2b3467" />
    </linearGradient>
    <linearGradient id="gIron" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffb08a" />
      <stop offset=".45" stopColor="#e0603c" />
      <stop offset="1" stopColor="#a83a22" />
    </linearGradient>
    <linearGradient id="gWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f0b878" />
      <stop offset="1" stopColor="#bd7a3e" />
    </linearGradient>
  </defs>
);

/* ------------------------------------------------ the shell: small, dignified, easily alarmed ------------------------------------------------ */
export type Feel = 'calm' | 'alarm' | 'smug' | 'grump' | 'sleep' | 'joy' | 'sad';
const RIBS = 9;
const fan = (k: number) => {
  const pt = (i: number, m = 1): P => {
    const q = i / RIBS,
      g = ((-168 + 156 * q) * Math.PI) / 180,
      r = (128 + 58 * Math.sin(Math.PI * q)) * k * m;
    return [Math.cos(g) * r, 84 + Math.sin(g) * r];
  };
  return {
    pt,
    d: 'M' + pt(0) + [...Array(RIBS)].map((_, i) => `Q${pt(i + 0.5, 1.13)} ${pt(i + 1)}`).join(''),
  };
};
const F1 = fan(1),
  F2 = fan(0.8),
  F3 = fan(0.58);
/** body about 270 wide; x,y = the bottom of the shell. stone 0 = alive colours, 1 = a fossil */
export const Shell: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; lx?: number; ly?: number; stone?: number; a?: number; sq?: number; tie?: boolean; seed?: number; shut?: number; children?: any}> = ({
  t, x, y, s = 1, feel = 'calm', lx = 0, ly = 0, stone = 0, a = 0, sq = 0, tie = true, seed = 0, shut = 0, children,
}) => {
  const id = 'sh' + Math.round(stone * 20),
    c = (p: string, q: string) => mixc(p, q, stone),
    al = feel === 'alarm',
    lid = al ? 0 : feel === 'calm' ? 0.24 : feel === 'grump' ? 0.36 : feel === 'sad' ? 0.3 : 0,
    closed = feel === 'sleep' || feel === 'smug' || feel === 'joy' ? 1 : Math.max(shut, blink(t, seed)),
    r = al ? 25 : 20,
    ry = al ? 31 : 23,
    br = al ? [0.75, -10] : feel === 'grump' ? [0.05, 20] : feel === 'sad' ? [0.5, -20] : feel === 'smug' ? [0.75, -6] : [0.4, 0],
    shake = al ? sn(t, 0.09) * 1.6 : 0;
  return (
    <g transform={`translate(${x + shake * s} ${y}) rotate(${a}) scale(${s * (1 + sq)} ${s * (1 - sq)}) translate(0 -100)`} stroke="none">
      <defs>
        <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={-14} cy={70} r={196}>
          <stop offset="0" stopColor={c('#fffaf0', '#ffffff')} />
          <stop offset=".42" stopColor={c('#ffeace', '#f6f2f6')} />
          <stop offset=".74" stopColor={c('#ffbd9d', '#e3dbe6')} />
          <stop offset="1" stopColor={c('#ff7a60', '#cdb4c0')} />
        </radialGradient>
      </defs>
      <path d="M-52 98L-40 62H40L52 98Q0 108 -52 98Z" fill={c('#ffb79a', '#d5c6d2')} {...J} strokeWidth={6} />
      <path d={F1.d + 'L30 88Q0 100 -30 88Z'} fill={`url(#${id})`} {...J} strokeWidth={7} />
      <path d={F2.d} fill="none" stroke={c('#ff8f74', '#c9b6c6')} strokeWidth={7} opacity=".55" />
      <path d={F3.d} fill="none" stroke={c('#ffb294', '#dccfda')} strokeWidth={6} opacity=".6" />
      {[...Array(RIBS - 1)].map((_, i) => {
        const [px, py] = F1.pt(i + 1, 0.98),
          [qx, qy] = F1.pt(i + 1, 0.62);
        return <path key={i} d={`M${px} ${py}L${qx} ${qy}`} stroke={c('#d9503c', '#9d8ea6')} strokeWidth={5} opacity=".6" strokeLinecap="round" />;
      })}
      <path d="M-94 -14Q-78 -62 -36 -80" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity=".75" />
      <ellipse cx={-56} cy={34} rx={15} ry={9} fill="#ff6a5a" opacity={0.42 - stone * 0.12} />
      <ellipse cx={56} cy={34} rx={15} ry={9} fill="#ff6a5a" opacity={0.42 - stone * 0.12} />
      {[-1, 1].map((d) => (
        <Eye key={d} x={d * 31} y={4} r={r} ry={ry} lx={lx} ly={ly} p={al ? 0.36 : 0.56} lid={lid} skin={c('#ffe0c2', '#efeaf1')} closed={closed} happy={feel !== 'sleep'} w="#fff" pc={OUT} line={OUT} brow={[br[0], br[1] * -d, 0]} bc={c('#b5402f', '#7a6a86')} />
      ))}
      {al ? (
        <ellipse cy={48} rx={11} ry={13 + sn(t, 0.3) * 1.5} fill="#7c2433" stroke={OUT} strokeWidth={3} />
      ) : feel === 'joy' ? (
        <Laugh x={0} y={36} w={44} h={25} />
      ) : (
        <path d={feel === 'smug' ? 'M-15 41Q2 54 17 38' : feel === 'grump' ? 'M-15 48Q0 37 15 48' : feel === 'sad' ? 'M-13 50Q0 38 13 50' : feel === 'sleep' ? 'M-8 44Q0 50 8 44' : 'M-12 43Q0 47 13 42'} stroke={OUT} strokeWidth={5.5} fill="none" strokeLinecap="round" />
      )}
      {tie && (
        <g transform="translate(0 86)" {...J} strokeWidth={5}>
          <path d="M0 0L-34 -17V17ZM0 0L34 -17V17Z" fill={RED} />
          <circle r={9} fill="#ff8a76" />
        </g>
      )}
      {children}
    </g>
  );
};
/* bits of shell and sea lily that lie in the same stone */
const Bits: React.FC<{t: number; show?: number}> = ({t, show = 1}) => (
  <g>
    {[[-136, -60, 0.2, -30], [128, -44, 0.24, 24], [-112, -196, 0.17, 14], [138, -170, 0.2, -18], [-34, -262, 0.15, 40]].map(([x, y, s, a], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s * show})`}>
        <path d={F1.d + 'L30 88Q0 100 -30 88Z'} fill={i % 2 ? '#ffd9c8' : '#fff4ea'} {...J} strokeWidth={16} />
        {[2, 4, 5, 7].map((k) => (
          <path key={k} d={`M${F1.pt(k)}L0 80`} stroke="#c98b84" strokeWidth={12} />
        ))}
      </g>
    ))}
    {[[74, -262], [-168, -128], [170, -104]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${show})`} {...J} strokeWidth={3.4}>
        <circle r={13} fill="#ffe7d8" />
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={k} d="M0 0V-10" transform={`rotate(${k * 72 + i * 20})`} />
        ))}
      </g>
    ))}
    {[0, 1, 2].map((i) => (
      <Spark key={i} x={[-120, 132, 80][i]} y={[-215, -190, -280][i]} r={20 * Math.abs(sn(t, 2.2, i * 0.3)) * show} c="#fff" />
    ))}
  </g>
);
/** the shell in its piece of stone. x,y = middle of the base */
export const Fossil: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; lx?: number; ly?: number; a?: number; sq?: number; snow?: number; bits?: number; shut?: number; tie?: boolean; shadow?: number; children?: any}> = ({
  t, x, y, s = 1, feel = 'calm', lx, ly, a = 0, sq = 0, snow = 0, bits = 1, shut, tie = true, shadow = 1, children,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={-2} rx={226} ry={24} fill="#3a4a86" opacity={0.25 * shadow} />
    <g transform={`rotate(${a}) scale(${1 + sq} ${1 - sq})`}>
      <path d="M-236 -4L-250 -58L-222 -96L-228 -168L-176 -214L-158 -262L-92 -290L-50 -326L34 -318L92 -332L150 -276L186 -262L198 -196L240 -150L226 -92L258 -46L244 -6Q0 14 -236 -4Z" fill="url(#gStone)" {...J} strokeWidth={8} />
      <path d="M92 -332L150 -276L186 -262L198 -196L240 -150L226 -92L258 -46L244 -6Q180 4 120 6L156 -80L134 -130L150 -210L112 -262Z" fill="#8f8ab8" opacity=".3" stroke="none" />
      <path d="M-228 -168L-176 -214L-150 -170L-196 -110ZM-250 -58L-222 -96L-170 -60L-190 -4L-236 -4Z" fill="#fff" opacity=".45" />
      <path d="M-222 -92Q-170 -76 -130 -84M150 -80Q190 -92 226 -88M-220 -176Q-170 -196 -140 -186M130 -204Q160 -214 196 -200M-244 -30Q-120 -14 0 -20T246 -30" stroke="#8d88b4" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M-212 -150L-166 -204L-148 -248" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity=".9" />
      <Bits t={t} show={bits} />
      {/* the hollow it lies in */}
      <path d={F1.d + 'L52 98Q0 112 -52 98Z'} transform="translate(5 -148) scale(1.1)" fill="#9994bd" opacity=".75" />
      <Shell t={t} x={0} y={-48} s={0.98} feel={feel} lx={lx} ly={ly} stone={0.62} shut={shut} tie={tie} />
      {snow > 0 && (
        <path d={`M-214 -178Q-190 -226 -160 -262Q-120 -290 -92 -296Q-60 -332 -40 -336Q10 -326 40 -328Q80 -344 98 -340Q130 -310 154 -284Q190 -274 194 -260Q208 -220 200 -196Q176 -190 168 -222Q150 -250 128 -236Q104 -272 70 -270Q30 -262 -4 -282Q-50 -296 -82 -256Q-104 -268 -130 -232Q-150 -236 -168 -196Q-196 -160 -214 -178Z`} fill={SNOW} {...J} strokeWidth={6} opacity={snow} />
      )}
      {children}
    </g>
  </g>
);

/* ------------------------------------------------ the slowest lift in the world ------------------------------------------------ */
export const Icon: React.FC<{k: number; c?: string}> = ({k, c = OUT}) => (
  <path d={['M-17 5Q-9 -3 0 5T17 5M-17 13Q-9 5 0 13T17 13', 'M-18 12L-11 -7H11L18 12', 'M-18 12L-3 -14L4 -3L8 -8L18 12Z'][k]} fill={k === 2 ? '#fff' : 'none'} stroke={c} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
);
/** f = floor: 0 plains, 1 plateau, 2 mountains; past 2.3 it breaks */
export const Dial: React.FC<{t: number; x: number; y: number; s?: number; f: number; broken?: number}> = ({t, x, y, s = 1, f, broken = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...J}>
    <path d="M-170 12A170 170 0 0 1 170 12Z" fill="url(#gBrass)" strokeWidth={7} />
    <path d="M-146 0A146 146 0 0 1 146 0Z" fill="#fffaf0" strokeWidth={5} />
    {[0, 1, 2].map((k) => {
      const g = ((-150 + k * 60) * Math.PI) / 180,
        on = cl(1 - Math.abs(f - k) * 2.4);
      return (
        <g key={k} transform={`translate(${Math.cos(g) * 104} ${Math.sin(g) * 104})`}>
          <circle r={32 + on * 5} fill={mixc('#e6eefb', ['#a9e58a', '#ffd76a', '#9fdcff'][k], on)} strokeWidth={4} />
          <Icon k={k} />
        </g>
      );
    })}
    <g transform={`rotate(${-60 + f * 60 + sn(t, 0.5) * 1.2 + broken * sn(t, 0.16) * 6})`}>
      <path d="M-9 0L-4 -74H-16L0 -112L16 -74H4L9 0Z" fill={RED} strokeWidth={4} />
    </g>
    <circle r={17} fill="url(#gBrass)" strokeWidth={5} />
    {broken > 0 && (
      <path d={`M150 -30q${16} -14 6 -26t14 -26t8 -26t16 -24`} transform={`rotate(${sn(t, 0.3) * 8} 150 -30) scale(${broken})`} stroke="#8a96b8" strokeWidth={7} fill="none" />
    )}
  </g>
);
/** the open glass cabin. x,y = middle of its floor; inside is about 520 wide and 560 high. open = doors */
export const Cabin: React.FC<{t: number; x: number; y: number; s?: number; f?: number; open?: number; cable?: number; children?: any; front?: any; broken?: number; dial?: boolean}> = ({t, x, y, s = 1, f = 0, open = 1, cable = 1400, children, front, broken = 0, dial = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-70, 70].map((d) => (
      <g key={d}>
        <rect x={d - 9} y={-640 - cable} width={18} height={cable} fill="#8a96b8" {...J} strokeWidth={5} />
        {[...Array(Math.ceil(cable / 60))].map((_, i) => (
          <path key={i} d={`M${d - 7} ${-660 - i * 60}l14 -16`} stroke="#fff" strokeWidth={4} opacity=".8" />
        ))}
      </g>
    ))}
    <rect x={-270} y={-580} width={540} height={580} fill="url(#gGlass)" />
    <path d="M-250 -200H250" stroke="url(#gBrassH)" strokeWidth={12} opacity=".9" />
    {children}
    <g {...J} strokeWidth={6}>
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * (6 + open * 232)} 0) scale(${d} ${1})`}>
          <rect x={0} y={-576} width={mix(262, 40, open)} height={572} fill="#eafaff" fillOpacity={0.55} />
          {[1, 2, 3].map((i) => (
            <path key={i} d={`M${(mix(262, 40, open) * i) / 4} -576V-4`} stroke="url(#gBrassH)" strokeWidth={7} fill="none" />
          ))}
          <path d={`M0 -290H${mix(262, 40, open)}`} strokeWidth={9} stroke="#d9982f" />
        </g>
      ))}
      <rect x={-290} y={-600} width={30} height={604} rx={8} fill="url(#gBrassH)" />
      <rect x={260} y={-600} width={30} height={604} rx={8} fill="url(#gBrassH)" />
      <path d="M-318 -590L-290 -640H290L318 -590Z" fill="url(#gCoral)" />
      <rect x={-318} y={-596} width={636} height={26} rx={10} fill="url(#gBrass)" />
      <rect x={-318} y={-4} width={636} height={44} rx={14} fill="url(#gBrass)" />
      <rect x={-286} y={40} width={572} height={20} rx={8} fill="url(#gCoral)" />
    </g>
    <path d="M-240 -120L-60 -560M-190 -60L30 -560" stroke="#fff" strokeWidth={16} opacity=".3" strokeLinecap="round" />
    {dial && <Dial t={t} x={0} y={-650} s={0.92} f={f} broken={broken} />}
    {front}
  </g>
);
/** the whole screen seen from inside the lift: doors that part, and the arrow over them. p 0 shut .. 1 open */
export const Doors: React.FC<{t: number; p: number; f: number}> = ({t, p, f}) =>
  p >= 1 ? null : (
    <g>
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${960 + d * p * 1010} 0) scale(${d} 1)`} {...J}>
          <rect x={0} y={-10} width={1000} height={1100} fill="url(#gCream)" strokeWidth={8} />
          <rect x={44} y={250} width={860} height={770} rx={26} fill="#fff6e6" stroke="url(#gBrassH)" strokeWidth={14} />
          {/* a sun rising behind three hills, cut in half by the gap between the doors */}
          {[...Array(7)].map((_, i) => (
            <path key={i} d="M0 0L-26 -900H26Z" transform={`translate(44 1010) rotate(${8 + i * 13})`} fill={i % 2 ? '#ffe0a0' : '#ffd3bf'} stroke="none" clipPath="url(#doorIn)" />
          ))}
          <path d="M44 1006V700A260 260 0 0 1 300 1006Z" fill="url(#gBrass)" strokeWidth={6} />
          <path d="M300 1006L560 640L690 800L760 720L890 900V1006Z" fill="#cfe9f8" strokeWidth={6} />
          <path d="M560 640L620 714L580 730L556 706L520 730L500 724Z" fill="#fff" strokeWidth={5} />
          <rect x={14} y={560} width={24} height={190} rx={12} fill="url(#gBrassH)" strokeWidth={5} />
        </g>
      ))}
      <defs>
        <clipPath id="doorIn">
          <path d="M-30 -720H900V20H-30Z" />
        </clipPath>
      </defs>
      <g transform={`translate(0 ${-p * 420})`}>
        <rect x={-20} y={-30} width={1960} height={250} fill="url(#gCoral)" {...J} strokeWidth={8} />
        <rect x={-20} y={204} width={1960} height={26} fill="url(#gBrass)" {...J} strokeWidth={6} />
        <Dial t={t} x={960} y={214} s={1.18} f={f} />
      </g>
    </g>
  );

/* ------------------------------------------------ rock ------------------------------------------------ */
export const SEA5 = ['#ffe6a8', '#7fd6cf', '#ffb08f', '#c9b6f0', '#ffd074'];
const PAL = {
  india: ['#ffc7a8', '#ff9478', '#ffd9b8', '#f77c62', '#ffb796'],
  asia: ['#ddd0fa', '#b8a4ec', '#ebe3fd', '#a48fe0', '#cbbcf4'],
};
export type SlabMood = 'push' | 'proud' | 'hey' | 'grr' | 'calm';
/** a slab of the outside of the Earth. x = its front edge, y = its top. dir 1: it faces right */
export const Slab: React.FC<{t: number; id: string; x: number; y: number; w: number; h: number; dir?: 1 | -1; kind?: 'india' | 'asia'; mood?: SlabMood; look?: number; sweat?: number; plate?: string; low?: boolean; top?: boolean; face?: number; fx?: number}> = ({
  t, id, x, y, w, h, dir = 1, kind = 'india', mood = 'push', look = 0.8, sweat = 0, plate, low, top = true, face = 1, fx = 0,
}) => {
  const pal = PAL[kind],
    effort = mood === 'push' || mood === 'grr',
    j = effort ? sn(t, 0.13) * 1.5 : 0;
  const edge = [0, -26, 8, -18, 14, -10, 10, -30, -4];
  const front = edge.map((e, i) => `${e - (i === 0 ? 18 : 0)} ${(i / (edge.length - 1)) * h}`).join('L');
  const r = Math.min(h * 0.3, 150) * face;
  const cx = -r * 1.75 - 30 + fx,
    cy = h * 0.47;
  const wave = (q: number, X: number) => q * h + Math.sin(X / 210 + q * 9) * h * 0.022 + Math.sin(X / 83 + q * 20) * h * 0.01;
  return (
    <g transform={`translate(${x + j} ${y}) scale(${dir} 1)`}>
      <clipPath id={'sl' + id}>
        <path d={`M${-w} 0L${front}L${-w} ${h}Z`} />
      </clipPath>
      <g clipPath={`url(#sl${id})`}>
        <rect x={-w} y={0} width={w + 40} height={h} fill={pal[0]} />
        {[0.2, 0.38, 0.6, 0.8].map((q, i) => (
          <path key={i} d={`M${-w} ${h + 10}` + [...Array(Math.ceil(w / 60) + 2)].map((_, k) => `L${-w + k * 60} ${wave(q, -w + k * 60)}`).join('') + `V${h + 10}Z`} fill={pal[i + 1]} stroke={OUT} strokeOpacity={0.45} strokeWidth={4} />
        ))}
        {[...Array(Math.ceil(w / 90))].map((_, i) => {
          const X = -w + i * 90 + rnd(i) * 60,
            Y = h * (0.12 + rnd(i * 3) * 0.8),
            z = 8 + rnd(i * 5) * 16;
          return <path key={i} d={`M${X} ${Y}l${z} ${-z * 0.6}l${z} ${z * 0.5}l${-z * 0.4} ${z * 0.6}h${-z}Z`} fill="#fff" opacity={0.35} />;
        })}
        <rect x={-46} y={0} width={60} height={h} fill={OUT} opacity={0.08} />
        {top && <path d={`M${-w} 0H20V26` + [...Array(Math.ceil(w / 40) + 1)].map((_, k) => `Q${-k * 40 - 5} ${44 + rnd(k) * 16} ${-k * 40 - 20} 24`).join('') + 'Z'} fill={kind === 'india' ? '#8ed36a' : '#a5dcae'} stroke={OUT} strokeWidth={4} />}
      </g>
      <path d={`M${-w} 0L${front}L${-w} ${h}`} fill="none" {...J} strokeWidth={8} />
      {/* the face reads the right way round whichever way the slab goes */}
      {face > 0 && (
        <g transform={`translate(${cx} ${cy}) scale(${r / 100})`}>
          {[-1, 1].map((d) => (
            <Eye key={d} x={d * 40 + 14} y={-14} r={25} ry={mood === 'hey' ? 33 : 28} lx={look} ly={0} lid={effort ? 0.3 : mood === 'proud' ? 0.35 : 0.05} skin={pal[2]} p={mood === 'hey' ? 0.4 : 0.55} closed={blink(t, kind === 'india' ? 1 : 2)} w="#fff" pc={OUT} line={OUT} brow={[mood === 'hey' ? 0.7 : 0.35, effort ? d * -17 : d * 4, 0]} bc={OUT} />
          ))}
          {effort ? (
            <g transform="translate(16 44)">
              <rect x={-38} y={-15} width={76} height={30} rx={12} fill="#fff" stroke={OUT} strokeWidth={6} />
              <path d="M-19 -14V14M0 -14V14M19 -14V14M-36 0H36" stroke={OUT} strokeWidth={3.5} />
            </g>
          ) : mood === 'hey' ? (
            <ellipse cx={16} cy={46} rx={13} ry={17} fill="#7c2433" stroke={OUT} strokeWidth={4} />
          ) : (
            <path d="M-20 38Q14 66 48 34" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
          )}
          <ellipse cx={-62} cy={24} rx={17} ry={11} fill="#ff5a45" opacity=".4" />
          <ellipse cx={92} cy={24} rx={17} ry={11} fill="#ff5a45" opacity=".4" />
          {sweat > 0 &&
            [0, 1, 2].map((i) => {
              const q = (t * 0.9 + i / 3) % 1;
              return <path key={i} d="M0 -15Q12 2 0 9Q-12 2 0 -15Z" transform={`translate(${-78 - q * 60} ${-60 - Math.sin(q * 3) * 40 + q * 60 + i * 12}) rotate(${-40 + q * 60}) scale(${1.5 * sweat})`} fill="#7fdcff" stroke={OUT} strokeWidth={3} opacity={Math.sin(q * Math.PI)} />;
            })}
        </g>
      )}
      {plate && (
        <g transform={`translate(${low ? cx + 10 : cx - r * 2.55} ${low ? h * 0.85 : cy}) scale(${dir * (low ? 0.8 : 0.86)} ${low ? 0.8 : 0.86})`} {...J} strokeWidth={6}>
          <rect x={-180} y={-52} width={360} height={104} rx={18} fill="url(#gBrass)" />
          <rect x={-164} y={-37} width={328} height={74} rx={10} fill="#fff6dc" strokeWidth={4} />
          <Txt x={0} y={21} s={60} c={RED}>
            {plate}
          </Txt>
        </g>
      )}
    </g>
  );
};
/** layers of rock (or a carpet) squeezed between two sides. s 0 flat .. 1 folded. Every layer bends; the lower ones bend less */
export type FoldSpec = {xl: number; xr: number; y: number; th: number; n?: number; amp: number; s: number; waves?: number; rough?: number; lean?: number; keep?: number; round?: boolean; under?: number};
export const foldPt = (o: FoldSpec, u: number, k: number): P => {
  const n = o.n ?? 5,
    w = o.waves ?? 3,
    env = Math.pow(Math.max(0, Math.sin(Math.PI * u)), o.round ? 0.7 : 1.25),
    c = 0.5 + 0.5 * Math.cos(2 * Math.PI * w * (u - 0.5)),
    tri = 1 - 2 * Math.abs(((w * (u - 0.5) + 100.5) % 1) - 0.5),
    hh = o.round ? env * mix(0.42, 1, c) : Math.pow(Math.max(0, Math.sin(Math.PI * u)), 0.95) * mix(w > 1 ? 0.5 : 0.3, 1, mix(tri, c, 0.35 + 0.65 * (k / n))),
    fall = 1 - (1 - (o.keep ?? 0.22)) * (k / n),
    bump = (o.rough ?? 0) * (rnd(Math.round(u * 90) + k * 7) - 0.5) * o.s * (k === 0 ? 1 : 0.5),
    up = o.amp * o.s * hh * fall + bump;
  return [mix(o.xl, o.xr, u) + (o.lean ?? 0) * up * Math.sin(2 * Math.PI * w * (u - 0.5)) , o.y + k * o.th * (1 + 0.25 * o.s) - up];
};
const M = 96;
export const Fold: React.FC<{o: FoldSpec; pal?: string[]; snow?: number; line?: number; grey?: number}> = ({o, pal = SEA5, snow = 0, line = 6, grey = 0}) => {
  const n = o.n ?? 5,
    row = (k: number) => [...Array(M + 1)].map((_, i) => foldPt(o, i / M, k)),
    R = [...Array(n + 1)].map((_, k) => row(k));
  const top = R[0],
    hi = Math.min(...top.map((p) => p[1])),
    level = mix(hi - 10, o.y - o.amp * 0.36, snow);
  const cap = top.map(([x, y], i) => [x, y + cl((level - y) / 40) * Math.min(level - y, 34 + 46 * Math.abs(((i * 0.37) % 1) - 0.5) * 2 + (i % 2) * 22)] as P);
  return (
    <g strokeLinejoin="round">
      {o.under && <path d={'M' + R[n].join('L') + `V${o.y + o.under}H${o.xl}Z`} fill={mixc('#ffcfa8', '#d9d4ea', grey)} stroke={OUT} strokeWidth={line} />}
      {[...Array(n)].map((_, k) => (
        <g key={k}>
          <path d={'M' + R[k].join('L') + 'L' + [...R[k + 1]].reverse().join('L') + 'Z'} fill={mixc(pal[k % pal.length], '#d9d4ea', grey)} stroke={OUT} strokeWidth={line} />
          <path d={'M' + R[k].map(([x, y]) => [x, y + o.th * 0.26]).join('L')} stroke="#fff" strokeWidth={o.th * 0.12} opacity=".45" fill="none" />
        </g>
      ))}
      {snow > 0.02 && <path d={'M' + top.map(([x, y]) => [x, y - 4]).join('L') + 'L' + [...cap].reverse().join('L') + 'Z'} fill={SNOW} stroke={OUT} strokeWidth={line * 0.8} />}
    </g>
  );
};

/* ------------------------------------------------ the crumbs ------------------------------------------------ */
export type CrumbFeel = 'joy' | 'go' | 'shock' | 'bow' | 'sleep';
export const Crumb: React.FC<{t: number; x: number; y: number; r?: number; seed?: number; feel?: CrumbFeel; a?: number; bag?: boolean; wave?: boolean; hat?: boolean; ring?: boolean; vest?: boolean; look?: number; legs?: boolean}> = ({
  t, x, y, r = 34, seed = 0, feel = 'joy', a = 0, bag, wave, hat, ring, vest, look = 0.4, legs = true,
}) => {
  if (r <= 0.5) return null;
  const c = ['#e9e4f4', '#ffd9c2', '#d5e6f5', '#ffe7b0', '#f3cfd6'][Math.floor(rnd(seed * 3.7 + 1) * 5)],
    pts = [...Array(8)].map((_, i) => {
      const g = (i / 8) * Math.PI * 2 + 0.3,
        q = 30 * (0.86 + rnd(seed * 7 + i) * 0.28);
      return [Math.cos(g) * q * 1.06, Math.sin(g) * q] as P;
    }),
    shut = feel === 'joy' || feel === 'bow' || feel === 'sleep' ? 1 : blink(t, rnd(seed) * 2);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 30})`} {...J}>
      {legs && [-1, 1].map((d) => <path key={d} d={`M${d * 10} 24V37h${d * 5}`} strokeWidth={5} fill="none" />)}
      {bag && (
        <g transform="translate(40 24)">
          <path d="M-14 -22Q-4 -6 -2 -14" strokeWidth={4.5} fill="none" />
          <path d="M-7 -14V-21H9V-14" strokeWidth={4} fill="none" />
          <rect x={-18} y={-14} width={38} height={28} rx={5} fill={['#ff7a66', '#4fc3c9', '#ffc94a'][Math.floor(rnd(seed * 9) * 3)]} strokeWidth={4} />
          <path d="M-8 -13V13M10 -13V13" strokeWidth={3} />
        </g>
      )}
      {wave && (
        <g transform={`rotate(${sn(t, 0.42, rnd(seed)) * 20} -26 0)`}>
          <path d="M-26 0Q-46 -10 -46 -34" strokeWidth={5} fill="none" />
          <circle cx={-46} cy={-38} r={7} fill="#fff" strokeWidth={3.4} />
        </g>
      )}
      {ring && <ellipse cy={20} rx={46} ry={17} fill="#fff" strokeWidth={5} />}
      <path d={'M' + pts.join('L') + 'Z'} fill={c} strokeWidth={5} />
      <path d={`M${pts[1]}L${pts[2]}L${pts[3]}L0 8Z`} fill="#7f78ac" opacity=".22" stroke="none" />
      <path d="M-19 -13L-6 -23" stroke="#fff" strokeWidth={6} />
      {vest && <path d="M-27 8Q0 22 28 6L22 26Q0 34 -20 26Z" fill="#ff8a3a" strokeWidth={4} />}
      {[-9, 9].map((d) =>
        shut > 0.6 ? (
          <path key={d} d={feel === 'sleep' || feel === 'bow' ? `M${d - 5} -3q5 5 10 0` : `M${d - 5} -1q5 -8 10 0`} strokeWidth={4} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-3} rx={feel === 'shock' ? 8.4 : 7} ry={feel === 'shock' ? 10 : 8.4} fill="#fff" strokeWidth={2.6} />
            <circle cx={d + look * 3} cy={-2} r={3.8} fill={OUT} stroke="none" />
          </g>
        ),
      )}
      {feel === 'shock' ? <ellipse cy={13} rx={4.5} ry={6} fill="#7c2433" strokeWidth={2} /> : feel === 'joy' ? <path d="M-8 7Q0 21 8 7Z" fill="#7c2433" strokeWidth={3} /> : <path d="M-6 9Q0 14 6 9" strokeWidth={3.6} fill="none" />}
      {hat && (
        <g transform="translate(2 -26) rotate(-6)">
          <path d="M-22 2Q-18 -22 0 -22Q18 -22 22 2Z" fill={RED} strokeWidth={4} />
          <rect x={-28} y={-2} width={58} height={8} rx={4} fill="#fff" strokeWidth={3.6} />
        </g>
      )}
      {ring && (
        <g transform="translate(0 20)">
          <path d="M-46 0A46 17 0 0 0 46 0Q46 -6 40 -9Q0 12 -40 -9Q-46 -6 -46 0Z" fill="#fff" strokeWidth={5} />
          {[-1, 1].map((d) => (
            <path key={d} d={`M${d * 20} 1l${d * 11} -4l${d * 5} 11l${-d * 11} 5Z`} fill={RED} strokeWidth={2} />
          ))}
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------ props ------------------------------------------------ */
export const Snail: React.FC<{t: number; x: number; y: number; s?: number; no?: string}> = ({t, x, y, s = 1, no = '7'}) => {
  const st = 1 + sn(t, 0.55) * 0.09;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...J} strokeWidth={5}>
      <ellipse cy={2} rx={100} ry={9} fill="#3a4a86" opacity=".25" stroke="none" />
      <g transform={`scale(${st} ${2 - st})`}>
        <path d="M-106 0Q-88 -22 -44 -24H34Q50 -26 52 -60Q56 -88 82 -86Q108 -82 104 -50Q100 -12 66 0Z" fill="#a8e6a1" />
        {[68, 94].map((q, i) => (
          <g key={q} transform={`translate(${q} -82) rotate(${(i ? 14 : -8) + sn(t, 1.3, i * 0.3) * 6})`}>
            <path d="M0 0V-34" strokeWidth={7} />
            <circle cy={-40} r={15} fill="#fff" strokeWidth={4} />
            <circle cx={5} cy={-39} r={7} fill={OUT} stroke="none" />
          </g>
        ))}
        <path d="M78 -46Q92 -34 101 -50" fill="none" />
        <path d={`M50 -40Q20 -52 ${-10 + sn(t, 0.4) * 6} ${-40 + sn(t, 0.3) * 6}`} stroke={RED} strokeWidth={11} fill="none" />
      </g>
      <circle cx={-18} cy={-62} r={56} fill="#c9b2f5" />
      <circle cx={-18} cy={-62} r={33} fill="#fff" />
      <Txt x={-18} y={-44} s={50} c={RED}>
        {no}
      </Txt>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${-124 - ((t * 190 + i * 40) % 80)} ${-26 - i * 32}h${-40 - i * 14}`} stroke="#fff" strokeWidth={7} />
      ))}
    </g>
  );
};
/** a ruler lying flat: `u` pixels for every centimetre */
export const Ruler: React.FC<{x: number; y: number; n: number; u: number; h?: number; from?: number; unit?: string}> = ({x, y, n, u, h = 92, from = 0, unit = 'cm'}) => (
  <g transform={`translate(${x} ${y})`} {...J}>
    <rect x={-50} y={0} width={n * u + 100} height={h} rx={12} fill="#ffe27a" strokeWidth={6} />
    <rect x={-44} y={h - 18} width={n * u + 88} height={12} rx={6} fill="#f2b632" stroke="none" />
    {[...Array(n * 10 + 1)].map((_, i) => (
      <path key={i} d={`M${(i * u) / 10} 3V${i % 10 ? (i % 5 ? 15 : 23) : 34}`} strokeWidth={i % 10 ? 3 : 5} strokeLinecap="butt" />
    ))}
    {[...Array(n + 1)].map((_, i) => (
      <Txt key={i} x={i * u} y={h - 22} s={38} c={OUT}>
        {i + from}
      </Txt>
    ))}
    <Txt x={n * u + 28} y={30} s={24} c={OUT}>
      {unit}
    </Txt>
  </g>
);
export const Cushion: React.FC<{x: number; y: number; s?: number; a?: number; sq?: number}> = ({x, y, s = 1, a = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq)} ${s * (1 - sq)})`} {...J} strokeWidth={6}>
    <path d="M-150 -8Q-166 -50 -140 -66Q-60 -44 0 -48Q60 -44 140 -66Q166 -50 150 -8Q160 14 138 10Q0 -6 -138 10Q-160 14 -150 -8Z" fill="#b79cf0" />
    <path d="M-120 -44Q-40 -28 40 -34" stroke="#e6dafd" strokeWidth={9} fill="none" />
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 152} -4)`}>
        <circle r={10} fill="#ffd23a" strokeWidth={4} />
        <path d="M-6 8V26M0 10V30M6 8V26" stroke="#e0a030" strokeWidth={5} />
      </g>
    ))}
  </g>
);
/** a sock that shows the wind; it hangs on the painted pole at the hut on the peak */
const Windsock: React.FC<{t: number}> = ({t}) => {
  const seg = [0, 1, 2, 3, 4].map((i) => [1294 + i * 17, 234 + Math.sin(t * 7 - i * 0.9) * i * 2.2, 13 - i * 1.6]);
  return (
    <g {...J} strokeWidth={2.4}>
      <path d="M1294 224V312" strokeWidth={6} stroke="#c33a30" />
      {[0, 1, 2, 3].map((i) => {
        const [a, b, c] = seg[i],
          [d, e, f] = seg[i + 1];
        return <path key={i} d={`M${a} ${b - c}L${d} ${e - f}V${e + f}L${a} ${b + c}Z`} fill={i % 2 ? '#fff' : '#ff6a55'} />;
      })}
    </g>
  );
};
/** the top of the mountain, with wind on it. Children are pinned to the painting */
export const Peak: React.FC<{t: number; v: View; d?: number; wind?: number; gold?: number; children?: any}> = ({t, v, d = 0.5, wind = 1, gold = 0, children}) => (
  <g>
    <Place id="peak" v={v} d={d}>
      <Windsock t={t} />
      {/* snow blown off the tip */}
      {[...Array(26)].map((_, i) => {
        const q = (t * (0.35 + rnd(i) * 0.3) + rnd(i * 3)) % 1;
        return <ellipse key={i} cx={1572 + q * 420} cy={112 + q * (20 + 90 * rnd(i * 5)) + sn(t, 1.6, rnd(i)) * 8} rx={(8 + 34 * q) * wind} ry={(4 + 12 * q) * wind} fill="#fff" opacity={0.6 * Math.sin(q * Math.PI)} />;
      })}
      {gold > 0 && (
        <g opacity={gold}>
          <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd98a" stopOpacity="0" />
            <stop offset=".45" stopColor="#ffe3c4" stopOpacity=".5" />
            <stop offset="1" stopColor="#ffdcb8" stopOpacity=".6" />
          </linearGradient>
          <rect x={-96} y={-54} width={2112} height={1188} fill="url(#gGold)" style={{mixBlendMode: 'multiply'}} />
        </g>
      )}
      {children}
    </Place>
    <Layer v={v} d={d * 0.8}>
      <Clouds t={t} y={760} n={4} c="#ffffff" o={0.55} v={70 * wind} s={1.1} seed={3} />
      <Clouds t={t} y={120} n={3} c="#ffffff" o={0.4} v={110 * wind} s={0.8} seed={8} />
    </Layer>
  </g>
);
/** our own snow, along the bottom of the screen: whatever stands on the ledge stands in it */
export const Snowbank: React.FC<{y?: number; seed?: number}> = ({y = 1040, seed = 0}) => (
  <g>
    <path d={`M-400 1500V${y}` + [...Array(14)].map((_, i) => `Q${-400 + i * 200 + 100} ${y - 20 - rnd(i + seed) * 22 + (i % 2) * 26} ${-400 + i * 200 + 200} ${y + (rnd(i * 3 + seed) - 0.5) * 12}`).join('') + 'V1500Z'} fill="#ffffff" />
    <path d={`M-400 1500V${y + 26}` + [...Array(14)].map((_, i) => `Q${-400 + i * 200 + 60} ${y + 8 + (i % 2) * 26} ${-400 + i * 200 + 200} ${y + 28}`).join('') + 'V1500Z'} fill="#dfe8fb" opacity=".7" />
  </g>
);
/** fine snow driven across the picture */
export const Drift: React.FC<{t: number; n?: number; v?: number}> = ({t, n = 40, v = 520}) => (
  <g fill="#fff">
    {[...Array(n)].map((_, i) => {
      const k = 0.5 + rnd(i),
        x = ((rnd(i * 3) * 2300 + t * v * k) % 2300) - 180;
      return <ellipse key={i} cx={x} cy={rnd(i * 7) * 1080 + sn(t, 2.2, rnd(i)) * 40 + (x / 1920) * 60} rx={7 * k + 3} ry={3.4 * k + 1} opacity={0.75} />;
    })}
  </g>
);
/** clouds that sweep over the whole screen. p 0..1; the screen is covered at .5. dir -1: they rise (we go down) */
export const CloudWipe: React.FC<{p: number; dir?: 1 | -1}> = ({p, dir = -1}) => {
  if (p <= 0 || p >= 1) return null;
  const y = 540 - dir * (0.5 - p) * 3500;
  const puff = (i: number, x: number, Y: number, r: number) => (
    <g key={i} transform={`translate(${x} ${Y})`}>
      <circle r={r} fill="url(#gPuff)" />
    </g>
  );
  return (
    <g transform={`translate(0 ${y})`}>
      <defs>
        <radialGradient id="gPuff" cx=".42" cy=".3" r=".75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d3dcfb" />
        </radialGradient>
      </defs>
      {[...Array(15)].map((_, i) => puff(i, i * 145 - 60, -560 - rnd(i * 3) * 170, 170 + rnd(i) * 90))}
      {[...Array(13)].map((_, i) => puff(20 + i, i * 165 - 40, 600 + rnd(i * 4) * 130, 170 + rnd(i + 5) * 100))}
      <rect x={-40} y={-560} width={2000} height={1160} fill="#fff" />
      {[...Array(44)].map((_, i) => puff(40 + i, rnd(i * 5) * 2000 - 40, -560 + (i / 44) * 1160, 150 + rnd(i) * 130))}
    </g>
  );
};
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );
export const Bubbles: React.FC<{t: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; seed?: number; r?: number}> = ({t, n = 18, x0 = 0, x1 = 1920, y0 = 1080, y1 = 0, seed = 0, r = 12}) => (
  <g fill="#ffffff" fillOpacity=".22" stroke="#fff" strokeWidth={3}>
    {[...Array(n)].map((_, i) => {
      const q = (t * (0.12 + rnd(i + seed) * 0.16) + rnd(i * 3 + seed)) % 1;
      return <circle key={i} cx={mix(x0, x1, rnd(i * 7 + seed)) + sn(t, 1.7, rnd(i)) * 14} cy={mix(y0, y1, q)} r={r * (0.4 + rnd(i * 5 + seed))} opacity={cl(q * 8) * cl((1 - q) * 6)} />;
    })}
  </g>
);
/** a big arrow along which light keeps running */
export const Force: React.FC<{t: number; a: number; b?: number; x: number; y: number; l: number; r?: number; c?: string; w?: number}> = ({t, a, b = 1e9, x, y, l, r = 0, c = RED, w = 58}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.2, b)),
    L = l * Math.max(p, 0.01) + sn(t, 0.7) * 8,
    id = `fo${Math.round(x)}_${Math.round(y)}_${Math.round(r)}`;
  const d = `M0 ${-w / 2}H${L - w}V${-w}L${L} 0L${L - w} ${w}V${w / 2}H0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(1 ${Math.max(p, 0)})`}>
      <path d={d} fill={c} stroke="#fff" strokeWidth={20} strokeLinejoin="round" />
      <path d={d} fill={c} {...J} strokeWidth={6} />
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        {[...Array(6)].map((_, i) => (
          <path key={i} d={`M${((i * 90 + t * 170) % 540) - 60} ${-w}l${w * 0.6} ${w}l${-w * 0.6} ${w}`} stroke="#fff" strokeWidth={13} opacity=".45" fill="none" />
        ))}
      </g>
    </g>
  );
};
export const Seedling: React.FC<{t: number; x: number; y: number; p: number; s?: number; gold?: number; seed?: number}> = ({t, x, y, p, s = 1, gold = 0, seed = 0}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * p}) rotate(${sn(t, 2.2, rnd(seed)) * 4})`} strokeLinecap="round" fill="none">
      {[-26, -10, 6, 22].map((d, i) => (
        <path key={i} d={`M0 0Q${d * 0.3} -40 ${d * 1.2} ${-70 - (i % 2) * 16}`} stroke={mixc(i % 2 ? '#4fb84a' : '#7bd35a', i % 2 ? '#e3a92a' : '#ffd45a', gold)} strokeWidth={9} />
      ))}
    </g>
  );
export const Cow: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean}> = ({t, x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...J} strokeWidth={5}>
    <ellipse cy={2} rx={96} ry={9} fill="#2f5a3a" opacity=".25" stroke="none" />
    <path d={`M-78 -84Q-104 -70 ${-98 + sn(t, 1.4) * 8} -36`} fill="none" strokeWidth={7} />
    {[-60, -38, 34, 56].map((q) => (
      <path key={q} d={`M${q - 8} -46V-2H${q + 8}V-46Z`} fill="#fff" />
    ))}
    <path d="M-82 -92Q-84 -36 -56 -34H56Q78 -40 72 -92Q0 -108 -82 -92Z" fill="#fff" />
    <path d="M-50 -98Q-62 -62 -30 -62Q-6 -66 -16 -100ZM18 -100Q14 -74 38 -70Q58 -76 54 -97Z" fill="#e9a77a" strokeWidth={4} />
    <g transform={`translate(84 -100) rotate(${sn(t, 2.4) * 5})`}>
      <path d="M-26 -22Q-30 -46 -16 -48M18 -26Q26 -48 14 -52" fill="none" stroke="#c98a4a" strokeWidth={8} />
      <path d="M-28 -18Q-50 -22 -48 -6L-26 -4ZM24 -20Q46 -26 46 -10L24 -4Z" fill="#ffc7a8" />
      <path d="M-28 -26Q0 -38 26 -26L20 26Q0 42 -20 26Z" fill="#fff" />
      <ellipse cy={24} rx={24} ry={15} fill="#ffb9a8" />
      <circle cx={-12} cy={-6} r={5} fill={OUT} stroke="none" />
      <circle cx={12} cy={-6} r={5} fill={OUT} stroke="none" />
      <path d={`M-10 ${28 + sn(t, 0.8) * 2}Q0 34 10 ${28 + sn(t, 0.8, 0.5) * 2}`} fill="none" strokeWidth={4} />
    </g>
  </g>
);
export const Rickshaw: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y - Math.abs(sn(t, 0.24)) * 2}) scale(${s})`} {...J} strokeWidth={5}>
    <ellipse cy={4} rx={130} ry={10} fill="#2f5a3a" opacity=".25" stroke="none" />
    <path d="M-112 -30L-108 -150Q-60 -176 40 -164Q70 -156 92 -92L124 -70Q134 -40 124 -24H-104Z" fill="#ffd23a" />
    <path d="M-108 -30V-78H122Q132 -44 122 -24H-104Z" fill="#35b06f" />
    <path d="M-88 -86L-84 -140H-22V-86ZM-6 -86V-140H42L74 -86Z" fill="#dff6ff" />
    <circle cx={118} cy={-52} r={10} fill="#fff6c0" />
    {[-66, 78].map((q) => (
      <g key={q} transform={`translate(${q} -16) rotate(${t * 200})`}>
        <circle r={24} fill="#4a5478" />
        <circle r={10} fill="#e8edf5" />
        <path d="M0 -10V10" strokeWidth={3} />
      </g>
    ))}
  </g>
);
export const Cart: React.FC<{t: number; x: number; y: number; s?: number; go?: number}> = ({t, x, y, s = 1, go = 0}) => (
  <g transform={`translate(${x} ${y + Math.abs(sn(t, 0.17)) * -2 * go}) scale(${s})`} {...J} strokeWidth={6}>
    {[[-96, -182, 40, 0], [-34, -202, 46, 1], [34, -196, 44, 0], [92, -180, 38, 1], [-64, -176, 40, 1], [6, -178, 42, 0], [66, -174, 38, 1]].map(([a, b, r, k], i) => (
      <path key={i} d={`M${a - r} ${b + 8}L${a - r * 0.5} ${b - r * 0.8}L${a + r * 0.45} ${b - r * 0.7}L${a + r} ${b + 2}L${a + r * 0.5} ${b + r * 0.8}H${a - r * 0.6}Z`} fill={k ? 'url(#gCoal)' : 'url(#gIron)'} strokeWidth={5} />
    ))}
    <Spark x={-34} y={-222} r={16 * Math.abs(sn(t, 1.2))} />
    <Spark x={64} y={-206} r={14 * Math.abs(sn(t, 1.5, 0.3))} />
    <path d="M-150 -170H150L116 -34H-116Z" fill="url(#gCoral)" />
    <path d="M-150 -170H150L146 -148H-146Z" fill="url(#gBrass)" />
    <path d="M-62 -146L-52 -36M62 -146L52 -36" stroke="#b93a2b" strokeWidth={6} />
    {[-68, 68].map((q) => (
      <g key={q} transform={`translate(${q} -28) rotate(${(x / (28 * s)) * 57.3})`}>
        <circle r={30} fill="#8a96b8" />
        <circle r={11} fill="#fff" />
        <path d="M0 -28V-12M0 28V12M-28 0H-12M28 0H12" />
      </g>
    ))}
  </g>
);
/** a spirit level; tilt moves the bubble */
export const Level: React.FC<{x: number; y: number; s?: number; a?: number; off: number}> = ({x, y, s = 1, a = 0, off}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...J} strokeWidth={6}>
    <rect x={-250} y={-74} width={500} height={74} rx={12} fill="url(#gCoral)" />
    <rect x={-236} y={-64} width={472} height={12} rx={6} fill="#ffd0c4" stroke="none" />
    <rect x={-92} y={-62} width={184} height={46} rx={23} fill="#d9ff8a" />
    <path d="M-34 -62V-16M34 -62V-16" strokeWidth={5} />
    <ellipse cx={off * 52} cy={-42} rx={27} ry={14} fill="#fff" strokeWidth={4} />
    <circle cx={-190} cy={-34} r={16} fill="#fffaf0" />
    <circle cx={190} cy={-34} r={16} fill="#fffaf0" />
  </g>
);
/** a dark-edged ice crystal that grows and pushes */
export const Ice: React.FC<{t: number; x: number; y: number; w: number; h: number; face?: number}> = ({t, x, y, w, h, face = 1}) => (
  <g transform={`translate(${x} ${y})`} {...J}>
    <path d={`M${-w / 2} ${-h}L${-w * 0.2} ${-h - 34}L${w * 0.1} ${-h - 14}L${w * 0.34} ${-h - 44}L${w / 2} ${-h}L${w * 0.12} ${-h * 0.2}L0 0L${-w * 0.14} ${-h * 0.24}Z`} fill="url(#gIce)" strokeWidth={7} />
    <path d={`M${-w * 0.3} ${-h * 0.94}L${-w * 0.1} ${-h * 0.4}M${w * 0.28} ${-h * 0.9}L${w * 0.1} ${-h * 0.5}`} stroke="#fff" strokeWidth={9} />
    {face > 0 && (
      <g transform={`translate(0 ${-h * 0.76}) scale(${face * Math.min(1.5, w / 130)})`} stroke="none">
        {[-1, 1].map((d) => (
          <Eye key={d} x={d * 22} y={0} r={14} ry={16} lx={0} ly={0.4} lid={0.3} skin="#c8f4fd" w="#fff" pc={OUT} brow={[0.2, d * 18, 0]} bc="#2d7fb0" />
        ))}
        <path d="M-20 24Q0 44 20 24Q0 32 -20 24Z" fill="#fff" stroke={OUT} strokeWidth={4} />
      </g>
    )}
  </g>
);
export {eio, kf};
