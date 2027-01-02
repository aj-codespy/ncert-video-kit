// "Why Does दिन Sound Shorter Than रीना?" ि hops, ी slides. One garden, one slide, one whole day.
import React from 'react';
import {L, LE, back, blink, cl, fontFamily, mix, mixc, pr, rnd, sn, wd, type Scene} from '@kit';
import {Act, Falling, Moon, Near, Petals, Puffs, Say, Stage, Sun, Who, Word, type Moves} from '@class1';
import {Art} from '../../src/class1/pics';

const H = 560,
  G = 940, // the foot of the slide
  F = 990, // where people stand in front of it
  INK = '#5b2c17',
  SHORT = '#ef4f5f', // ि is always this red
  LONG = '#1f86d0', // ी is always this blue
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// ---- the slide, from the side: three steps, a platform, one long curve
const STEP: [number, number][] = [[375, 845], [525, 750], [675, 655], [830, 560]];
const curve = (u: number) => {
  const q = 1 - u, f = (a: number, b: number, c: number, d: number) => q * q * q * a + 3 * q * q * u * b + 3 * q * u * u * c + u * u * u * d,
    g = (a: number, b: number, c: number, d: number) => q * q * (b - a) + 2 * q * u * (c - b) + u * u * (d - c);
  return {x: f(905, 1120, 1230, 1540), y: f(560, 560, 912, 905), a: (Math.atan2(g(560, 560, 912, 905), g(905, 1120, 1230, 1540)) * 180) / Math.PI};
};
const edge = (d: number, to = 1, from = 0) => [...Array(41)].map((_, i) => {
  const p = curve(mix(from, to, i / 40)), r = (p.a * Math.PI) / 180;
  return `${(p.x - Math.sin(r) * d).toFixed(1)} ${(p.y + Math.cos(r) * d).toFixed(1)}`;
});
const band = (a: number, b: number) => `M${edge(a).join('L')}L${edge(b).reverse().join('L')}Z`;
const SlideBack: React.FC = () => (
  <g {...K}>
    <ellipse cx={930} cy={G + 6} rx={660} ry={20} fill="#2b2352" opacity={0.16} stroke="none" />
    <path d="M1150 690V940M1185 720V940" stroke="#2f8f86" strokeWidth={16} />
    <path d="M765 560V408M905 560V408" stroke="#ef6a5a" strokeWidth={15} />
    <path d="M750 408H920" stroke="#ef6a5a" strokeWidth={17} />
    <path d="M300 940V845H450V750H600V655H750V560H912V940Z" fill="#4fb9ad" />
    <path d="M330 940V880H480V785H630V690H780V595H880V940" fill="#3da094" stroke="none" opacity={0.55} />
    <text x={752} y={862} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={58} fill="#fff3c0" stroke="none">फिसलपट्टी</text>
    {STEP.map(([x, y], i) => <rect key={i} x={x - 82} y={y - 4} width={i === 3 ? 170 : 160} height={20} rx={8} fill="#e6a552" />)}
    <path d={band(-40, 12)} fill="#e59f26" />
  </g>
);
const SlideFront: React.FC = () => (
  <g {...K}>
    <path d={band(-16, 24)} fill="#ffc93a" />
    <path d={`M${edge(-6, 0.97, 0.03).join('L')}`} stroke="#fff3c0" strokeWidth={6} fill="none" opacity={0.9} />
    <path d="M1500 944Q1540 884 1610 890Q1650 866 1695 892Q1750 896 1778 944Z" fill="#f2d391" />
    <path d="M1560 918q20 -12 44 -6M1650 908q24 -8 46 4" stroke="#c99c55" strokeWidth={4} fill="none" />
  </g>
);
/** the long blue ribbon that the slow sound leaves on the slide */
const Ribbon: React.FC<{u: number}> = ({u}) => (u < 0.03 ? null : (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={`M${edge(4, u, 0.02).join('L')}`} stroke="#fff" strokeWidth={26} />
    <path d={`M${edge(4, u, 0.02).join('L')}`} stroke={LONG} strokeWidth={17} />
  </g>
));

/** a way made of jumps: [when it lands, x, y, how high, how long it is in the air] */
type Way = [number, number, number, number?, number?][];
const go = (t: number, w: Way) => {
  let [, x, y] = w[0], air = 0;
  for (let i = 1; i < w.length; i++) {
    const [b, X, Y, up = 60, d = 0.42] = w[i], q = cl((t - b + d) / d);
    if (q <= 0) break;
    const [, x0, y0] = w[i - 1];
    x = mix(x0, X, q);
    y = mix(y0, Y, q) - 4 * q * (1 - q) * up;
    air = q < 1 ? q : 0;
  }
  return {x, y, air};
};

// ---- चिकू: the painted crow without his branch, with legs, wings and a beak that opens
const NIGHTBLUE = '#1b1d33';
const Crow: React.FC<Moves & {beak?: number; wing?: number; sit?: boolean; wow?: boolean; fat?: number; down?: number}> = ({beak = 0, wing = 0, sit, wow, fat = 1, down = 0, ...m}) => {
  const {t} = m, k = 0.3, flap = wing * (1 + 0.16 * sn(t, 0.24)), shut = blink(t, 0.63);
  const Wing = (c: string) => (
    <g stroke={NIGHTBLUE} strokeWidth={12} strokeLinejoin="round" fill={c}>
      {[[-50, 400], [-38, 410], [-26, 390], [-14, 350], [-2, 290], [12, 230]].map(([a, l]) => <path key={a} transform={`rotate(${90 + a + 4 * sn(t, 0.24, a / 90)})`} d={`M-22 0Q-62 ${l * 0.55} -18 ${l}Q16 ${l + 22} 30 ${l * 0.86}Q48 ${l * 0.4} 26 0Z`} />)}
      <path d="M70 60Q40 -90 -70 -130Q-190 -150 -200 -90Q-170 -70 -190 -40Q-150 -20 -160 20Q-110 30 -110 70Q-40 120 40 120Z" fill={mixc(c, '#8f97c9', 0.22)} />
    </g>
  );
  return (
    <Act {...m} w={205} h={210} gait="run" shade={sit ? 0 : 0.9}>
      <g transform={`scale(${k * fat} ${k}) translate(-430 ${sit ? -545 : -700})`}>
        {wing > 0.02 && <g transform={`translate(540 250) scale(${-0.8 * flap} ${flap})`}>{Wing('#2a2e4b')}</g>}
        {sit ? (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {[0, 46].map((d) => <g key={d}><path d={`M${520 + d} ${500 - d / 3}L${740 + d} ${505 - d / 3}l34 -62m-34 62l62 -26m-62 26l66 18`} stroke={NIGHTBLUE} strokeWidth={34} /><path d={`M${520 + d} ${500 - d / 3}L${740 + d} ${505 - d / 3}l34 -62m-34 62l62 -26m-62 26l66 18`} stroke="#7d7f9a" strokeWidth={14} /></g>)}
          </g>
        ) : (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {[[372, 0], [478, 1]].map(([x, i]) => <g key={i}>{[[36, NIGHTBLUE], [15, '#7d7f9a']].map(([w, c]) => <path key={w} d={`M${x} 540L${x + 34} 682M${x - 22} 688L${x + 34} 680L${x + 104} 690M${x + 34} 680L${x + 78} 662`} stroke={c as string} strokeWidth={w as number} />)}</g>)}
          </g>
        )}
        <clipPath id="crowbody"><path d="M0 0H830V500L512 512L500 560L440 548L385 584L345 576L330 551H262L200 665L60 700H0Z" /></clipPath>
        <g clipPath="url(#crowbody)"><Art id="crow" w={830} /></g>
        {(wow || down > 0) && <g><circle cx={587} cy={92} r={33} fill="#fff" stroke={NIGHTBLUE} strokeWidth={9} /><circle cx={590 + down * 6} cy={92 + down * 14} r={17} fill="#151526" /><circle cx={596 + down * 6} cy={85 + down * 14} r={6} fill="#fff" /></g>}
        {shut > 0.4 && <g><circle cx={587} cy={92} r={34} fill="#30344f" /><path d="M560 96Q587 114 614 96" stroke="#11121f" strokeWidth={9} fill="none" strokeLinecap="round" /></g>}
        {beak > 0.03 && (
          <g stroke={NIGHTBLUE} strokeWidth={9} strokeLinejoin="round">
            <path d={`M622 133L806 140L${640 + 150 * Math.cos(beak * 0.75)} ${150 + 150 * Math.sin(beak * 0.75)}L640 166Z`} fill="#8d2c3a" />
            <g transform={`rotate(${beak * 43} 628 140)`}><path d="M622 136L790 142Q720 168 636 164Z" fill="#6d7192" /></g>
          </g>
        )}
        {wing > 0.02 && <g transform={`translate(430 250) scale(${flap})`}>{Wing('#3a4068')}</g>}
      </g>
    </Act>
  );
};

/** the tortoise, or only his shell when he sleeps. x, y = the middle of his feet */
const Tortoise: React.FC<Moves & {shell?: boolean; shade?: number}> = ({shell, ...m}) => (
  <Act {...m} w={shell ? 110 : 150} h={95} gait="waddle">
    <g transform={`scale(0.158) translate(${shell ? -380 : -480} ${shell ? -445 : -592})`}>
      {shell ? (
        <g>
          <ellipse cx={365} cy={392} rx={290} ry={50} fill="#d3a061" stroke="#3c3d16" strokeWidth={14} />
          <ellipse cx={668} cy={232} rx={46} ry={30} fill="#3c3d16" transform="rotate(-40 668 232)" />
          <clipPath id="onlyshell"><path d="M36 286V330Q180 424 330 418Q480 404 560 332Q640 252 736 190L690 130V-10H36Z" /></clipPath>
          <g clipPath="url(#onlyshell)"><Art id="tortoise" w={1001} /></g>
        </g>
      ) : <Art id="tortoise" w={1001} />}
    </g>
  </Act>
);
/** very small, always there: she climbs all day too */
const Ant: React.FC<{t: number; x: number; y: number; a?: number}> = ({t, x, y, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(1.35)`} stroke="#3a1a12" strokeWidth={2.6} strokeLinecap="round">
    <path d={`M-9 -7l${-4 + sn(t, 0.3) * 3} 8M0 -7l${sn(t, 0.3, 0.3) * 4} 8M8 -7l${4 + sn(t, 0.3, 0.6) * 3} 8M15 -13l7 -8M13 -14l2 -9`} fill="none" />
    <ellipse cx={-10} cy={-9} rx={9} ry={6.5} fill="#b5392c" /><circle cx={1} cy={-9} r={5} fill="#b5392c" /><circle cx={12} cy={-10} r={6.5} fill="#b5392c" />
    <circle cx={14} cy={-11} r={1.6} fill="#fff" stroke="none" />
  </g>
);
/** रीना sits on the slide, the sleeping tortoise in her lap */
const Rider: React.FC<{t: number; u: number; mood: any; show?: number}> = ({t, u, mood, show}) => {
  const p = curve(u), k = show === undefined ? 1 : pr(t, show, show + 0.3, back);
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${p.a * 0.8}) scale(${mix(0.94, 1, k)} ${mix(1.12, 1, k)})`}>
      <clipPath id="seat"><rect x={-300} y={-500} width={600} height={496} /></clipPath>
      <g clipPath="url(#seat)"><Who t={t} name="meenu" x={-4} y={124} shade={0} mood={mood} look="right" /></g>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${i * 9} ${-i * 9})`} {...K} stroke="#4a2a4a">
          <path d="M20 -34Q70 -42 112 -26V-6Q70 -14 20 -6Z" fill="#fbf6ee" />
          <path d="M110 -32q-4 -32 14 -38q18 0 16 22q-2 30 -14 50q-20 2 -22 -8Z" fill="#ee7a72" />
          <path d="M138 -60q14 24 -12 62" stroke="#fff" strokeWidth={8} fill="none" />
        </g>
      ))}
      <path d="M-54 -4Q-58 -62 -34 -78H22Q66 -60 74 -40Q66 -8 40 -4Z" fill="#ab84c5" {...K} stroke="#4a2a63" />
      <Tortoise t={t} x={42} y={-36} a={-6} shell shade={0} />
    </g>
  );
};
const Fly: React.FC<{t: number; x: number; y: number; s?: number; a?: number; still?: boolean}> = ({t, x, y, s = 1, a = 0, still}) => {
  const f = still ? 0.72 + 0.2 * sn(t, 1.6) : 0.3 + 0.7 * Math.abs(sn(t, 0.44));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...K} strokeWidth={4}>
      {[-1, 1].map((d) => <g key={d} transform={`scale(${d * f} 1)`}><path d="M4 -34Q30 -92 66 -72Q82 -40 8 -26Z" fill="#ff8fb3" /><path d="M4 -26Q56 -26 46 4Q24 16 4 -18Z" fill="#ffc93a" /><circle cx={44} cy={-58} r={8} fill="#fff" stroke="none" /></g>)}
      <path d="M0 -48V-4" strokeWidth={13} /><circle cy={-54} r={11} fill="#7a4327" />
      <path d="M-4 -64q-4 -18 -14 -20M4 -64q4 -18 14 -20" fill="none" /><circle cx={-4} cy={-56} r={2.6} fill="#fff" stroke="none" /><circle cx={5} cy={-56} r={2.6} fill="#fff" stroke="none" />
    </g>
  );
};

// ---- the garden at four times of the day
type Shot = [number, number, number, number];
const TINT = {morning: ['#ffe6c6', 0.16], noon: ['#ffffff', 0], evening: ['#ffcf9c', 0.34], night: ['#bcc4ff', 0.5]} as const;
const Yard: React.FC<{t: number; when: keyof typeof TINT; shots: Shot[]; sun?: [number, number]; on?: React.ReactNode; over?: React.ReactNode; knocks?: number[]; children?: React.ReactNode}> = ({t, when, shots, sun, on, over, knocks, children}) => (
  <Stage t={t} place="garden" h={H} floor={F} shots={shots} knocks={knocks} air={when === 'evening' || when === 'night' ? 'none' : 'birds'} front={when === 'night' ? undefined : <Near t={t} kind="grass" side="right" />}>
    {when === 'evening' && (
      <g>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a5c" stopOpacity={0.5} /><stop offset="0.6" stopColor="#ffbe6b" stopOpacity={0.42} /><stop offset="1" stopColor="#ffd28a" stopOpacity={0} /></linearGradient>
        <rect x={-200} y={-200} width={2400} height={900} fill="url(#dusk)" />
      </g>
    )}
    {sun && <Sun t={t} x={sun[0]} y={sun[1]} w={130} mood={when === 'evening' ? 'calm' : 'happy'} />}
    {when === 'night' && (
      <g>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#8795ea" opacity={0.64} style={{mixBlendMode: 'multiply'}} />
        {[[914, 462, 282, 184], [1395, 452, 158, 138]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#ffd879" opacity={0.62} />)}
        <path d="M1055 462V646M985 496V646M1126 496V646M914 496H1196M1474 452V590" stroke="#6a6a94" strokeWidth={6} />
      </g>
    )}
    <SlideBack />
    {on}
    <SlideFront />
    {children}
    {TINT[when][1] > 0 && <rect x={-200} y={-200} width={2400} height={1500} fill={TINT[when][0]} opacity={TINT[when][1]} style={{mixBlendMode: 'multiply'}} />}
    {when === 'evening' && <Falling t={t} n={8} />}
    {when === 'night' && (
      <g>
        {[...Array(26)].map((_, i) => <circle key={i} cx={330 + rnd(i * 3) * 800} cy={20 + rnd(i * 7) * 220} r={2.5 + 2.5 * rnd(i) + sn(t, 1.7, rnd(i * 5))} fill="#fff6cf" />)}
        {[...Array(12)].map((_, i) => <circle key={i} cx={300 + rnd(i * 11) * 1300 + sn(t, 6 + i, i * 0.1) * 50} cy={620 + rnd(i * 13) * 380 + sn(t, 4 + i) * 30} r={5} fill="#eaff8a" opacity={0.5 + 0.5 * sn(t, 1.9, rnd(i))} />)}
      </g>
    )}
    {over}
  </Stage>
);
/** the two answers: a red hop and a blue slide */
const Badge: React.FC<{t: number; a: number; x: number; y: number; long?: boolean; nod?: number}> = ({t, a, x, y, long, nod}) => (
  <Act t={t} x={x} y={y} w={150} h={150} show={a} hop={nod} high={40} shade={0}>
    <circle cy={-75} r={74 + 3 * sn(t, 0.9, long ? 0.5 : 0)} fill="#fffaf0" stroke={long ? LONG : SHORT} strokeWidth={9} />
    {long ? <path d="M-46 -112C0 -112 0 -40 48 -42" stroke={LONG} strokeWidth={15} fill="none" strokeLinecap="round" /> : <path d="M-44 -46Q0 -150 44 -46" stroke={SHORT} strokeWidth={13} strokeDasharray="3 24" fill="none" strokeLinecap="round" />}
    {(() => {
      const q = (((t - a) * 0.8) % 1 + 1) % 1;
      return long ? <circle cx={mix(-46, 48, q)} cy={mix(-118, -50, q * q * (3 - 2 * q)) - 10} r={10} fill={INK} /> : <circle cx={mix(-44, 44, q)} cy={-46 - 4 * q * (1 - q) * 54 - 10} r={10} fill={INK} />;
    })()}
  </Act>
);
const Name: React.FC<{t: number; x: number; y: number; text: string; show: number | [number, number]; size?: number; hot?: any; hotC?: string}> = (p) => <Word t={p.t} text={p.text} tile="card" x={p.x} y={p.y} size={p.size ?? 80} show={p.show} hot={p.hot} hotC={p.hotC ?? SHORT} />;

const S0: React.FC<{t: number}> = ({t}) => {
  const up = wd(0, 'फिसलपट्टी'), wing = wd(0, 'पंख'), jump = wd(0, 'कूद'), no = wd(0, 'नहीं'), again = wd(0, 'कूद', 2);
  const p = go(t, [[0, 190, F], [1.5, 240, F, 40], [up + 0.1, ...STEP[0]], [up + 0.5, ...STEP[1]], [up + 0.9, ...STEP[2]], [up + 1.3, ...STEP[3]], [jump + 0.75, 1120, F + 20, 170, 0.85], [again + 0.45, 1230, F + 20, 90]]);
  return (
    <Yard t={t} when="morning" sun={[520, mix(330, 262, pr(t, 0, 3))]} shots={[[0, 600, 610, 1.35], [1.6, 560, 620, 1.35], [wing, 760, 480, 1.4], [jump, 900, 560, 1.25], [no, 1080, 680, 1.35], [L(1), 1120, 740, 1.5]]} knocks={[jump + 0.75]}
      over={<Name t={t} x={240} y={762} text="चिकू" show={[wd(0, 'चिकू'), up - 0.1]} />}>
      <Crow t={t} x={p.x} y={p.y} a={p.air ? mix(-12, 12, p.air) : 0} wing={pr(t, wing, wing + 0.3, back) * (1 - pr(t, jump + 0.7, jump + 0.95))} flip={[[0, false], [no - 0.3, true], [no, false], [no + 0.3, true], [again - 0.05, false]]} beak={t > 0.5 && t < 1.1 ? 0.7 * Math.abs(sn(t, 0.5)) : 0} />
      <Tortoise t={t} walk={[[0, 20, 1010], [7.6, 150, 1010]]} />
      <Petals t={t} a={jump + 0.75} x={1120} y={F} n={12} />
    </Yard>
  );
};

const S1: React.FC<{t: number}> = ({t}) => {
  const quick = wd(1, 'झट'), says = wd(1, 'दिन'), done = wd(1, 'हो'), again = wd(1, 'दिन', 2), sign = wd(1, 'छोटी'), hop = wd(1, 'मात्रा'), q2 = wd(1, 'झट', 2), jumps = wd(1, 'कूदती');
  const p = go(t, [[0, 1230, F + 20], [quick - 0.25, 1060, F + 20, 80, 0.3], [quick + 0.1, 1290, F + 20, 80, 0.3], [quick + 0.45, 1000, F + 20, 80, 0.32], [quick + 0.8, 980, F + 20, 50, 0.3], [again, 900, F + 20, 40], [jumps + 0.45, 900, F + 20, 110]]);
  return (
    <Yard t={t} when="morning" shots={[[L(1) - 1, 1120, 740, 1.5], [quick, 1120, 760, 1.5], [says - 0.3, 1080, 790, 1.85], [done, 1060, 800, 1.95], [again, 1150, 740, 1.5], [LE(1), 1170, 730, 1.58]]}
      over={<g>
        <Word t={t} text="दिन" x={1235} y={880} size={170} show={[says, says + 0.5]} hot="ि" hotC={SHORT} c="#4a2717" />
        {t > says + 0.45 && t < done && <g stroke={INK} strokeWidth={7} strokeLinecap="round">{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`translate(1235 810) rotate(${a})`} d={`M${20 + 90 * pr(t, says + 0.45, says + 0.8)} 0H${50 + 90 * pr(t, says + 0.45, says + 0.8)}`} opacity={1 - pr(t, says + 0.7, says + 1)} />)}</g>}
        <Word t={t} text="दिन" tile="card" x={1350} y={930} size={230} show={again} hot={[[0, -1], [sign, 'ि']]} hotC={SHORT} jump={[[hop, 'ि'], [q2, 'ि'], [jumps, 'ि']]} />
      </g>}>
      <Crow t={t} x={p.x} y={p.y} flip={[[0, true], [quick - 0.2, false], [quick + 0.12, true], [quick + 0.5, false]]} beak={pr(t, says - 0.1, says) * (1 - pr(t, says + 0.3, says + 0.42))} wing={0.75 * pr(t, done, done + 0.2, back) * (1 - pr(t, again - 0.3, again))} hop={[done, hop]} high={40} wow={t > again && t < q2} />
    </Yard>
  );
};

const Dream: React.FC<{t: number}> = ({t}) => {
  const q = ((t * 0.55) % 1 + 1) % 1, e = q * q * (3 - 2 * q);
  return <g transform="translate(0 10)"><path d="M-80 -50C-10 -50 0 46 84 44" stroke="#ffc93a" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-80 -50C-10 -50 0 46 84 44" stroke={LONG} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${q} 2`} /><circle cx={mix(-80, 84, q)} cy={mix(-50, 44, e) - 22} r={15} fill="#ab84c5" stroke={INK} strokeWidth={4} /></g>;
};
const S2: React.FC<{t: number}> = ({t}) => {
  const calm = wd(2, 'आराम'), but = wd(2, 'पर'), ahead = wd(2, 'आगे'), him = wd(2, 'कछुआ');
  return (
    <Yard t={t} when="morning" sun={[520, 255]} shots={[[L(2) - 1, 330, 690, 1.45], [calm, 350, 630, 1.4], [but, 300, 700, 1.5], [ahead, 330, 780, 1.85], [LE(2), 350, 770, 1.95]]}
      over={<g>
        <Name t={t} x={210} y={600} text="रीना" show={[L(2) + 0.1, calm + 0.2]} hotC={LONG} />
        <Say t={t} at={[calm + 0.3, but + 0.1]} x={480} y={430} to={[250, 620]} think w={200}><Dream t={t} /></Say>
      </g>}>
      <Tortoise t={t} x={378} y={STEP[0][1]} a={0} hop={him + 0.35} high={14} />
      <Ant t={t} x={mix(300, 318, pr(t, 20, 21))} y={mix(930, 846, pr(t, 20, 23))} a={-80} />
      <Who t={t} name="meenu" walk={[[L(2) - 0.5, -60], [L(2) + 0.45, 170]]} pose={[[0, 'stand'], [but, 'point'], [him + 0.3, 'stand']]} mood={[[0, 'happy'], [calm, 'proud'], [but, 'happy'], [ahead, 'think'], [him, 'wow']]} look={[[0, 'right'], [but, [400, 800]]]} hop={L(2) + 0.6} />
    </Yard>
  );
};

/** a lunch box with a name on it; open = how far the lid is up */
const Tiffin: React.FC<{t: number; x: number; c: string; name: string; open: number; hop?: number}> = ({t, x, c, name, open, hop}) => (
  <Act t={t} x={x} y={F + 24} w={150} h={90} hop={hop} high={20}>
    <g {...K}>
      <g transform={`translate(-72 -76) rotate(${-open * 112})`}><rect x={0} y={-20} width={144} height={22} rx={9} fill={c} /><rect x={54} y={-30} width={36} height={12} rx={6} fill="#fff" /></g>
      {open > 0.1 && <path d="M-66 -78H66L58 -62H-58Z" fill="#7c5a49" />}
      <rect x={-72} y={-76} width={144} height={76} rx={14} fill={c} />
      <rect x={-54} y={-62} width={108} height={50} rx={9} fill="#fffaf0" strokeWidth={3} />
      <text y={-25} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill="#4a2717" stroke="none">{name}</text>
    </g>
  </Act>
);
const S3: React.FC<{t: number}> = ({t}) => {
  const slow = wd(3, 'कछुआ'), there = wd(3, 'पहुँचा'), ck = wd(3, 'चिकू'), ate = wd(3, 'खा'), too = wd(3, 'रीना'), also = wd(3, 'भी');
  const q = pr(t, slow - 0.4, there), m = go(t, [[0, 170, F], [ck + 0.1, STEP[0][0] - 20, STEP[0][1], 50, 0.5]]);
  return (
    <Yard t={t} when="noon" sun={[800, 190]} shots={[[L(3) - 1, 620, 420, 1.3], [L(3) + 0.3, 640, 440, 1.3], [slow + 0.3, 500, 680, 1.6], [there, 500, 660, 1.65], [ck + 0.4, 1100, 790, 1.5], [ate, 1150, 830, 1.75], [too, 1210, 830, 1.8], [also, 900, 740, 1.3], [LE(3) + 0.6, 840, 700, 1.25]]}>
      <Tortoise t={t} x={mix(378, 525, q)} y={mix(STEP[0][1], STEP[1][1], pr(t, slow - 0.2, there - 0.2))} a={-28 * Math.sin(Math.PI * q)} />
      <Ant t={t} x={mix(460, 660, pr(t, L(3), ate))} y={STEP[1][1] - 4 + (t > there - 0.6 ? -95 * pr(t, there - 0.6, there + 0.2) : 0)} />
      <Who t={t} name="meenu" x={m.x} y={m.y} pose={[[0, 'stand'], [too, 'point'], [also + 0.3, 'stand']]} mood={[[0, 'think'], [there, 'happy'], [too, 'worry'], [also, 'shock']]} look={[[0, [500, 760]], [ck, 'right']]} />
      <Tiffin t={t} x={985} c="#4fb4ea" name="चिकू" open={1 - pr(t, ate, ate + 0.18)} hop={ate + 0.2} />
      <Tiffin t={t} x={1405} c="#b68cf0" name="रीना" open={pr(t, too - 0.3, too, back) * (1 - pr(t, also, also + 0.18))} hop={also + 0.2} />
      <Crow t={t} x={1195} y={F + 20} fat={1 + 0.08 * pr(t, ate, ate + 0.3) + 0.1 * pr(t, also, also + 0.3)} flip={[[0, true], [too - 0.35, false], [also + 0.1, true]]} beak={t > ck && t < also ? 0.35 * Math.abs(sn(t, 0.34)) : 0.5 * pr(t, also + 0.35, also + 0.5) * (1 - pr(t, also + 0.7, also + 0.85))} hop={[ck, also + 0.3]} high={26} wow={t > also} />
    </Yard>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const slow = wd(4, 'कछुआ'), there = wd(4, 'पहुँचा'), same = wd(4, 'वहीं'), nap = wd(4, 'सो');
  const q = pr(t, slow - 0.7, there), m = go(t, [[0, ...STEP[1]], [there + 0.1, STEP[2][0] - 12, STEP[2][1], 50, 0.5]]);
  return (
    <Yard t={t} when="evening" sun={[1010, mix(330, 372, pr(t, L(4), LE(4) + 1))]} shots={[[L(4) - 1, 880, 420, 1.35], [L(4) + 0.5, 820, 440, 1.4], [there, 780, 470, 1.65], [same, 780, 480, 1.8], [LE(4) + 0.6, 770, 460, 1.9]]}
      over={<Puffs t={t} at={[nap + 0.25, LE(4) + 1]} x={860} y={450} size={60} />}
      on={<g>
        <Ant t={t} x={mix(757, 778, pr(t, L(4), there))} y={400} />
        <Tortoise t={t} x={mix(675, 840, q)} y={mix(STEP[2][1], STEP[3][1], pr(t, slow - 0.5, there - 0.2)) - 4} a={t > nap ? 0 : -28 * Math.sin(Math.PI * q)} shell={t > nap} hop={nap} high={10} />
      </g>}>
      <Who t={t} name="meenu" x={m.x} y={m.y} shade={0.5} mood={[[0, 'think'], [slow, 'happy'], [there, 'laugh'], [same, 'wow'], [nap + 0.15, 'shock'], [LE(4) + 0.1, 'worry']]} look={[[0, 'right'], [nap + 0.5, 'me']]} />
      <Crow t={t} x={1230} y={F + 20} flip beak={t > nap && t < nap + 0.7 ? 0.5 : 0} />
    </Yard>
  );
};

const ride = (t: number) => {
  const a = wd(5, 'फिसल');
  return mix(0.04, 1, cl((t - a) / (LE(5) + 0.1 - a)) ** 1.15);
};
const S5: React.FC<{t: number}> = ({t}) => {
  const lap = wd(5, 'गोद'), start = wd(5, 'फिसल'), word = wd(5, 'रीना', 2), sign = wd(5, 'बड़ी'), long = wd(5, 'लंबी'), calm = wd(5, 'आराम');
  const u = ride(t), p = curve(u), cam = (at: number): Shot => [at, mix(curve(ride(at)).x, 1150, 0.25), mix(curve(ride(at)).y - 150, 560, 0.3), 1.42];
  return (
    <Yard t={t} when="evening" shots={[[L(5) - 1, 790, 440, 1.8], [lap, 860, 450, 1.75], [start, 960, 470, 1.6], [word + 0.2, 1120, 500, 1.4], [long, ...(cam(long).slice(1) as [number, number, number])], [calm + 0.4, 1290, 620, 1.4], [LE(5) + 0.5, 1330, 660, 1.45]]}
      over={<Word t={t} text="रीना" tile="card" x={mix(1430, 1160, pr(t, long, calm + 0.5))} y={mix(462, 565, pr(t, long, calm + 0.5))} size={160} show={word} hot={[[0, -1], [sign, 'ी']]} hotC={LONG} jump={[[wd(5, 'मात्रा'), 'ी']]} />}
      on={t < lap ? (
        <g>
          <Ant t={t} x={778} y={400} />
          <Tortoise t={t} x={855} y={STEP[3][1] - 4 - 70 * pr(t, lap - 0.35, lap)} shell shade={0.4} />
          <Who t={t} name="meenu" x={mix(665, 790, pr(t, L(5) - 0.1, L(5) + 0.35))} y={mix(655, 560, pr(t, L(5) - 0.1, L(5) + 0.25)) - 30 * Math.sin(Math.PI * cl((t - L(5) + 0.1) / 0.45))} pose={[[0, 'stand'], [lap - 0.4, 'point']]} mood={[[0, 'worry'], [L(5) + 0.4, 'happy']]} look={[860, 540]} shade={0.3} />
        </g>
      ) : <g><Ant t={t} x={778} y={400} /><Rider t={t} u={u} show={lap} mood={[[0, 'happy'], [start, 'wow'], [word, 'happy'], [long, 'laugh'], [calm, 'proud'], [LE(5), 'laugh']]} /></g>}>
      <Ribbon u={t < lap ? 0 : u - 0.02} />
      <Crow t={t} x={960} y={F + 20} beak={0} flip={false} wow={t > start} hop={start + 0.3} high={24} />
      {t > start && [0, 1, 2, 3].map((i) => <path key={i} d={`M${p.x - 90 - i * 22} ${p.y - 120 - i * 34}h${-30 - 12 * sn(t, 0.5, i * 0.3)}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7 * (1 - pr(t, LE(5) - 0.3, LE(5)))} />)}
    </Yard>
  );
};

/** everybody at the foot of the slide, for lines 6 and 7 */
const Crowd: React.FC<{t: number; mood: any; look: any; beak?: number; peep?: number; hop?: number[]}> = ({t, mood, look, beak = 0, peep = 1e9, hop}) => (
  <g>
    <Ant t={t} x={780} y={400} />
    <Crow t={t} x={960} y={F + 20} wow beak={beak} hop={hop} />
    <Tortoise t={t} x={t > peep ? 1345 : 1330} y={F + 30} shell={t < peep} flip={t > peep} hop={peep} high={12} />
    <Who t={t} name="meenu" x={1600} y={F + 20} flip mood={mood} look={look} pose="stand" hop={hop} />
  </g>
);
const S6: React.FC<{t: number}> = ({t}) => {
  const fly = wd(6, 'एक'), say = wd(6, 'बोलो'), word = wd(6, 'तितली', 2), hop = wd(6, 'कूदेगी'), slide = wd(6, 'फिसलेगी'),
    q = pr(t, fly - 0.5, wd(6, 'ज़रा') + 0.1), x = mix(1560, 905, q), y = mix(200, 398, q) - 70 * Math.sin(q * Math.PI) + (1 - q) * sn(t, 0.7) * 24;
  return (
    <Yard t={t} when="evening" shots={[[L(6) - 1, 1330, 660, 1.45], [fly, 1260, 560, 1.25], [say, 1170, 590, 1.2], [hop, 1180, 600, 1.24], [slide, 1190, 600, 1.27], [L(7), 1200, 590, 1.32]]}
      over={<g>
        <Word t={t} text="तितली" tile="card" x={1310} y={450} size={155} show={say} dance={[word, word + 0.9]} />
        <Badge t={t} a={hop} x={1200} y={620} />
        <Badge t={t} a={slide} x={1400} y={620} long />
      </g>}>
      <Crowd t={t} mood={[[0, 'happy'], [fly, 'wow'], [say, 'happy'], [hop, 'think']]} look={[x, y]} peep={slide + 1.1} />
      <Fly t={t} x={x} y={y} s={1.15} a={(1 - q) * -14} still={q >= 1} />
    </Yard>
  );
};
const S7: React.FC<{t: number}> = ({t}) => {
  const first = wd(7, 'कूदी'), then = wd(7, 'फिसली'), both = wd(7, 'दोनों');
  const h = go(t, [[0, 905, 398], [first + 0.4, 985, 545, 130, 0.5]]), u = mix(0.12, 0.92, pr(t, then - 0.05, both + 0.3)), p = curve(u), on = t > then - 0.05;
  return (
    <Yard t={t} when="evening" shots={[[L(7) - 1, 1200, 590, 1.32], [first, 1170, 590, 1.28], [then, 1190, 600, 1.3], [both, 1230, 620, 1.27], [L(8), 1230, 630, 1.32]]}
      over={<g>
        <Word t={t} text="तितली" tile="card" x={1310} y={450} size={155} hot={[[0, -1], [first, 'ि']]} hotC={SHORT} jump={[[first, 'ि'], [both, 'ि'], [both + 0.25, 'ी']]} />
        {t > then && <Word t={t} text="तितली" x={1310} y={450} size={155} c="rgba(0,0,0,0)" hot="ी" hotC={LONG} jump={[[both + 0.25, 'ी']]} />}
        {t > first && <path d="M905 398Q930 200 985 520" stroke={SHORT} strokeWidth={12} strokeDasharray="2 26" strokeLinecap="round" fill="none" pathLength={undefined} opacity={1 - pr(t, both, both + 0.4)} />}
      </g>}>
      <Ribbon u={on ? u - 0.02 : 0} />
      <Crowd t={t} mood={[[0, 'think'], [first, 'wow'], [then, 'happy'], [both, 'laugh']]} look={on ? [p.x, p.y] : [h.x, h.y]} peep={0} hop={[both + 0.1]} beak={0.5 * pr(t, then, then + 0.3)} />
      <Fly t={t} x={on ? p.x : h.x} y={on ? p.y - 4 : h.y} s={1.15} a={on ? p.a * 0.7 * (1 - pr(t, both, both + 0.3)) : 0} still={on} />
      <Petals t={t} a={both + 0.2} x={1480} y={800} n={22} />
    </Yard>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const open = wd(8, 'चोंच'), stay = wd(8, 'रह'), want = wd(8, 'उसे'), long = wd(8, 'लंबा');
  const q = pr(t, open + 0.3, stay + 0.45), lx = mix(1260, 1052, q) + sn(t, 1.1) * 26 * (1 - q), ly = mix(560, 902, q);
  return (
    <Yard t={t} when="evening" shots={[[L(8) - 1, 1030, 830, 1.7], [open, 1010, 860, 2], [stay + 0.5, 1010, 860, 2], [want, 1000, 760, 1.6], [long + 0.3, 1120, 690, 1.35], [LE(8) + 0.6, 1170, 650, 1.25]]}
      over={<Say t={t} at={[long - 0.1, LE(8) + 0.8]} x={740} y={640} to={[930, 850]} think w={200}><Dream t={t} /></Say>}>
      <Crow t={t} x={960} y={F + 20} wow beak={pr(t, open - 0.1, open + 0.15, back) * (1 - pr(t, want, want + 0.12))} down={pr(t, want + 0.1, want + 0.25) * (1 - pr(t, long - 0.1, long))} shake={stay + 0.5} hop={long + 0.3} high={30} />
      {t < want + 0.05 && <g transform={`translate(${lx} ${ly}) rotate(${mix(140, 8, q) + sn(t, 1.1) * 30 * (1 - q)})`} {...K} strokeWidth={4}><path d="M-32 0Q0 -24 34 0Q0 24 -32 0Z" fill="#7cc04f" /><path d="M-44 0H24" fill="none" /></g>}
    </Yard>
  );
};

// ---- the night: one ride for lines 9 and 10
const START = wd(9, 'फिसला') - 0.05,
  LAND = wd(10, 'नीचे') + 0.12;
const night = (t: number) => mix(0.05, 1, cl((t - START) / (LAND - START)) ** 1.35);
const NightWord: React.FC<{t: number}> = ({t}) => <Name t={t} x={865} y={342} text="चिकू" show={wd(9, 'चिकू')} size={105} hot="ि" />;
const Slider: React.FC<{t: number}> = ({t}) => {
  const p = curve(night(t));
  return t > LAND ? null : <g><g transform={`translate(${p.x} ${p.y}) rotate(${p.a * 0.85 + 8})`}><Crow t={t} x={0} y={0} sit wow beak={0.75 * pr(t, START + 0.3, START + 0.7)} wing={0.8 * pr(t, START + 0.5, START + 0.9)} shake={t < START ? wd(9, 'बैठा') + 0.15 : undefined} /></g></g>;
};
const S9: React.FC<{t: number}> = ({t}) => {
  const moon = wd(9, 'रात'), empty = wd(9, 'फिसलपट्टी'), ck = wd(9, 'चिकू'), sit = wd(9, 'बैठा');
  const p = go(t, [[0, 675, 655], [ck + 0.1, 840, 560, 60]]);
  return (
    <Yard t={t} when="night" shots={[[L(9) - 1, 820, 330, 1.4], [moon + 0.3, 840, 380, 1.3], [empty, 1060, 560, 1.15], [empty + 0.9, 1000, 560, 1.2], [ck, 880, 470, 1.55], [sit, 930, 450, 1.75], [START, 960, 460, 1.7], [L(10), 1060, 520, 1.45]]}
      over={<g><Moon t={t} x={570} y={mix(380, 292, pr(t, L(9), moon + 0.3))} w={150} mood={[[0, 'calm'], [sit, 'happy']]} look="right" /><NightWord t={t} /></g>}
      on={<g><Ant t={t} x={780} y={400} />{t < sit ? (t > ck - 0.6 ? <Crow t={t} x={p.x} y={p.y} s={0.9} flip={[[0, false], [ck + 0.15, true], [ck + 0.42, false]]} wow /> : null) : <Slider t={t} />}</g>}>
      <Ribbon u={t > START ? night(t) - 0.02 : 0} />
      <Tortoise t={t} x={1235} y={F + 24} shell />
    </Yard>
  );
};

/** the fruit called चीकू: round, brown, a little sandy */
const Fruit: React.FC<{w: number}> = ({w}) => (
  <g {...K} strokeWidth={5}>
    <path d={`M0 ${-w * 0.9}v${-w * 0.1}`} strokeWidth={9} />
    <ellipse cy={-w * 0.46} rx={w * 0.5} ry={w * 0.46} fill="#b57f4c" />
    <ellipse cx={-w * 0.17} cy={-w * 0.64} rx={w * 0.17} ry={w * 0.12} fill="#dcae78" stroke="none" opacity={0.8} />
    {[...Array(22)].map((_, i) => <circle key={i} cx={Math.cos(i * 2.4) * w * 0.43 * Math.sqrt(rnd(i * 3))} cy={-w * 0.46 + Math.sin(i * 2.4) * w * 0.38 * Math.sqrt(rnd(i * 3))} r={w * 0.013 + 1} fill="#7c5029" stroke="none" />)}
    <path d={`M${-w * 0.09} ${-w * 0.91}Q0 ${-w * 0.83} ${w * 0.09} ${-w * 0.91}L0 ${-w * 0.97}Z`} fill="#8a6a3a" strokeWidth={4} />
  </g>
);
/** चिकू after the sand: he looks exactly like one */
const SandCrow: React.FC<{t: number; a: number; see: number}> = ({t, a, see}) => {
  const d = t > see && t < see + 1.5 ? 1 : 0, shut = blink(t, 0.4) > 0.4 || t > see + 2.6;
  return (
    <Act t={t} x={1480} y={F + 16} w={170} h={160} show={a} hop={[a + 0.1, see + 2.5]} high={50}>
      <g stroke={NIGHTBLUE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
        <path d="M-66 -44L-128 -66L-110 -48L-132 -38L-106 -30L-118 -12L-62 -26Z" fill="#3a4068" />
        <path d="M-26 -8V2M-44 4H-8M26 -8V2M8 4H44" strokeWidth={10} />
      </g>
      <Fruit w={164} />
      <g stroke={NIGHTBLUE} strokeWidth={5} strokeLinejoin="round">
        {[-22, 30].map((x) => shut ? <path key={x} d={`M${x - 15} -94q15 -18 30 0`} fill="none" strokeWidth={7} strokeLinecap="round" /> : <g key={x}><circle cx={x} cy={-96} r={18} fill="#fff" /><circle cx={x + 2 + d * 8} cy={-94 + d * 3} r={9} fill="#151526" stroke="none" /><circle cx={x + 5 + d * 8} cy={-98} r={3.4} fill="#fff" stroke="none" /></g>)}
        <path d="M-4 -74Q34 -92 74 -62Q34 -48 -4 -58Z" fill="#c3c5d6" /><path d="M0 -64Q36 -68 72 -62" fill="none" />
      </g>
    </Act>
  );
};
const S10: React.FC<{t: number}> = ({t}) => {
  const name = wd(10, 'चीकू'), fruit = wd(10, 'पहुँचा') + 0.35, see = fruit + 0.9, last = see + 0.7, u = mix(0.02, 0.97, pr(t, last, last + 2.6)), a = curve(u);
  return (
    <Yard t={t} when="night" knocks={[LAND]} shots={[[L(10) - 1, 1000, 490, 1.5], [L(10), 1060, 520, 1.45], [LAND - 0.5, 1250, 620, 1.3], [name, 1440, 760, 1.5], [fruit + 0.6, 1470, 790, 1.7], [last, 1440, 760, 1.55], [last + 2.6, 1260, 640, 1.18]]}
      on={<g><Slider t={t} /></g>}
      over={<g>
        <Moon t={t} x={570} y={292} w={150} mood={[[0, 'happy'], [name, 'laugh']]} look="right" />
        <NightWord t={t} />
        <Name t={t} x={1500} y={760} text="चीकू" show={name - 0.05} size={130} hot="ी" hotC={LONG} />
      </g>}>
      <Ribbon u={night(t) - 0.02} />
      {t < last ? <Ant t={t} x={780} y={400} /> : <Ant t={t} x={mix(a.x - 8, 780, 1 - pr(t, last, last + 0.3))} y={mix(a.y - 15, 400, 1 - pr(t, last, last + 0.3))} a={a.a} />}
      <Tortoise t={t} x={1235} y={F + 24} shell />
      <SandCrow t={t} a={LAND + 0.2} see={see} />
      <Act t={t} x={1625} y={F + 18} w={100} h={100} drop={fruit} shade={0.9}><Fruit w={104} /></Act>
      {t > LAND - 0.05 && t < LAND + 1.3 && [...Array(34)].map((_, i) => {
        const d = t - LAND + 0.16, g = -Math.PI * (0.08 + 0.84 * rnd(i * 3.1)), v = 220 + 420 * rnd(i * 7);
        return <circle key={i} cx={1530 + Math.cos(g) * v * d} cy={920 + Math.sin(g) * v * d * 1.3 + 560 * d * d} r={(9 + 16 * rnd(i)) * Math.max(0, 1 - d / 1.4)} fill={i % 3 ? '#f2d391' : '#d9b06a'} stroke={INK} strokeWidth={2.5} />;
      })}
    </Yard>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#ffc23d', 1100, 700]},
  {C: S3, from: ['#ffd23a', 960, 300]},
  {C: S4, from: ['#ff9a4d', 960, 420]},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#ff8fb3', 1300, 300]},
  {C: S7, k: 'cut'},
  {C: S8, k: 'zoom', from: ['#ff7d6b', 960, 700]},
  {C: S9, from: ['#4b5bbd', 960, 400]},
  {C: S10, k: 'cut'},
];
