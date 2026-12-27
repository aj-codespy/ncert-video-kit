// The things of this film: the ladle, the dinners, the rule book and everything else that is held, eaten, rung or voted on.
import React from 'react';
import {Glow, Pop, Txt as KTxt, blink, cl, fontFamily, mix, pr, rnd, sn, type P} from '@kit';
import {COBALT, CORAL, CREAM, G, GOLD, K, MUSTARD, NAVY, PINK, PURPLE, lin} from './cast';

/** plain lettering that never inherits an outline */
export const Txt: React.FC<React.ComponentProps<typeof KTxt>> = (p) => (
  <g stroke="none">
    <KTxt {...p} />
  </g>
);
const ST = {stroke: K, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
/** colours that shade the round things; one <Defs/> in every scene */
export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="nGold" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#d98d12" />
      <stop offset=".32" stopColor="#ffe48a" />
      <stop offset=".55" stopColor="#ffc42e" />
      <stop offset="1" stopColor="#c67a0c" />
    </linearGradient>
    <radialGradient id="nBowl" cx=".5" cy=".4" r=".72">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".55" stopColor="#ffcf45" />
      <stop offset="1" stopColor="#d98d12" />
    </radialGradient>
    <linearGradient id="nSilver" x1="0" x2="1" y1="0" y2=".35">
      <stop offset="0" stopColor="#aebcc8" />
      <stop offset=".28" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#d7e0e7" />
      <stop offset=".78" stopColor="#9fb0be" />
      <stop offset="1" stopColor="#dfe8ee" />
    </linearGradient>
    <radialGradient id="nGourd" cx=".36" cy=".26" r=".9">
      <stop offset="0" stopColor="#f0fbc8" />
      <stop offset=".5" stopColor="#bfe08a" />
      <stop offset="1" stopColor="#7fae4c" />
    </radialGradient>
    <linearGradient id="nDosa" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe3a0" />
      <stop offset=".45" stopColor="#f2b455" />
      <stop offset="1" stopColor="#c0762a" />
    </linearGradient>
    <linearGradient id="nRed" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e2504c" />
      <stop offset="1" stopColor="#a92a30" />
    </linearGradient>
    <linearGradient id="nBlue" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#2f6fd0" />
      <stop offset=".3" stopColor="#6aa2ee" />
      <stop offset="1" stopColor="#1e4b9c" />
    </linearGradient>
    <linearGradient id="nWood" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#b77a45" />
      <stop offset="1" stopColor="#7e4a25" />
    </linearGradient>
    <linearGradient id="nPurple" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a673c9" />
      <stop offset="1" stopColor="#6b3a90" />
    </linearGradient>
    <linearGradient id="nCloth" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf7" />
      <stop offset="1" stopColor="#e9dfce" />
    </linearGradient>
  </defs>
);
/** an exam word */
export const Word: React.FC<{t: number; a: number; b?: number; x?: number; y?: number; s?: number; c?: string; edge?: string; r?: number; children: string}> = ({x = 960, y = 150, s = 92, c = '#fff', edge = NAVY, ...q}) => <Pop {...q} x={x} y={y} s={s} c={c} edge={edge} />;
export {fontFamily};

/* ---- the golden ladle: bowl centre at 0,0, handle down to y = 860; as tall as Tia ---- */
export type Who = 'none' | 'tia' | 'leela' | 'bunty' | 'chef' | 'five' | 'all' | 'judge';
const Mini: React.FC<{who: Who}> = ({who}) => {
  if (who === 'none') return null;
  if (who === 'five')
    return (
      <g>
        {[-52, -26, 0, 26, 52].map((x, i) => (
          <g key={x} transform={`translate(${x} ${Math.abs(x) * 0.12})`}>
            <ellipse rx={13} ry={17} fill="#d99762" stroke="#8a4a14" strokeWidth={2.5} />
            <path d="M-13 -5Q-13 -20 0 -20Q13 -20 13 -5Z" fill="#2a1f1a" />
            <path d="M-12 -4H12V3H3L0 -2L-3 3H-12Z" fill="#231a38" />
            <path d={`M-4 9h8`} stroke="#8a4a14" strokeWidth={2.5} opacity={i % 2 ? 1 : 0.6} />
          </g>
        ))}
      </g>
    );
  if (who === 'all')
    return (
      <g>
        {[...Array(90)].map((_, i) => {
          const r = 76 * Math.sqrt((i + 0.5) / 90),
            g = i * 2.39996;
          return (
            <g key={i} transform={`translate(${Math.cos(g) * r} ${Math.sin(g) * r})`}>
              <circle r={6.4} fill={['#d99762', '#c98650', '#e2a878', '#b87645'][i % 4]} />
              <path d="M-6.4 -1Q-6 -7 0 -7Q6 -7 6.4 -1Z" fill="#2a1f1a" />
            </g>
          );
        })}
      </g>
    );
  const hair = who === 'judge' ? '#c9c6c0' : '#2a1f1a';
  return (
    <g stroke="#8a4a14" strokeWidth={3} strokeLinejoin="round">
      {who === 'tia' && <path d="M-44 34Q-54 -48 0 -52Q54 -48 44 34Z" fill={hair} />}
      <ellipse rx={30} ry={37} cy={2} fill="#dc9962" />
      {who === 'leela' && <path d="M-32 4Q-36 -46 0 -46Q36 -46 32 4Q24 -22 0 -32Q-24 -22 -32 4Z" fill={hair} />}
      {who === 'tia' && (
        <>
          <path d="M-31 -4Q-28 -42 2 -40Q32 -42 31 -4Q16 -12 8 -26Q-8 -8 -31 -4Z" fill={hair} />
          <path d="M-34 -14Q0 -54 34 -14" fill="none" stroke="#fff" strokeWidth={7} />
        </>
      )}
      {(who === 'bunty' || who === 'judge') && <path d="M-32 -2Q-42 -50 -6 -46Q14 -62 38 -40Q36 -20 31 -2Q26 -24 6 -22Q-22 -20 -32 -2Z" fill={hair} />}
      {who === 'chef' && <path d="M-31 -14V-34Q-52 -58 -20 -60Q0 -78 20 -60Q52 -58 31 -34V-14Q0 -22 -31 -14Z" fill="#fff" />}
      <g stroke="none" fill="#2a1710">
        <ellipse cx={-11} cy={2} rx={4} ry={5} />
        <ellipse cx={11} cy={2} rx={4} ry={5} />
      </g>
      <path d={who === 'bunty' ? 'M-9 18Q4 22 12 14' : 'M-10 16Q0 24 10 16'} fill="none" stroke="#7a1530" />
    </g>
  );
};
export const Ladle: React.FC<{x?: number; y?: number; s?: number; a?: number; who?: Who; t?: number; turn?: number; glow?: number; o?: number}> = ({x = 0, y = 0, s = 1, a = 0, who = 'none', t = 0, turn = 1, glow = 0, o = 1}) => (
  <G x={x} y={y} s={s} a={a} o={o}>
    {glow > 0 && <Glow x={0} y={0} r={330} c="#fff0a0" o={0.85 * glow} />}
    <g {...ST} strokeWidth={6}>
      <path d="M-15 92L-11 806Q-12 836 -34 838Q-60 836 -54 806L-72 806Q-80 860 -32 862Q12 862 13 806L15 92Z" fill="url(#nGold)" />
      <path d="M-26 86H26L20 128H-20Z" fill="url(#nGold)" />
      <ellipse cy={250} rx={19} ry={9} fill="#ffe48a" />
      <ellipse cy={690} rx={17} ry={8} fill="#ffe48a" />
      <g transform={`scale(${turn} 1)`}>
        <circle r={106} fill="url(#nGold)" />
        <circle r={88} fill="url(#nBowl)" strokeWidth={4} />
      </g>
    </g>
    <g transform={`scale(${turn} 1)`}>
      <Mini who={who} />
      <path d="M-66 -34A74 74 0 0 1 -10 -73" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity=".9" />
      <path d={`M30 70A76 76 0 0 0 66 38`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5 + 0.3 * sn(t, 2.2)} />
    </g>
  </G>
);

/* ---- the scoop: bitter gourd ice cream, a proud and sensitive person ---- */
const BUMPS = [...Array(26)].map((_, i) => {
  const g = i * 2.39996,
    r = 84 * Math.sqrt((i + 0.5) / 26);
  return [Math.cos(g) * r, Math.sin(g) * r * 0.92 - 6, 11 + rnd(i) * 8];
});
export const Scoop: React.FC<{t: number; x: number; y: number; s?: number; a?: number; f?: 'proud' | 'hurt' | 'happy' | 'none'; lx?: number; ly?: number; bow?: number; dish?: boolean}> = ({t, x, y, s = 1, a = 0, f = 'proud', lx = 0, ly = 0, bow = 0, dish = true}) => (
  <G x={x} y={y} s={s} a={a}>
    <g {...ST}>
      {dish && (
        <>
          <ellipse cy={176} rx={120} ry={15} fill="#5a4530" opacity=".22" stroke="none" />
          <path d="M-16 90H16L22 150Q74 156 74 170Q0 184 -74 170Q-74 156 -22 150Z" fill="url(#nSilver)" />
        </>
      )}
      <g transform={`rotate(${bow * 22} 0 60) translate(0 ${sn(t, 2.4) * 1.5})`}>
        <G x={58} y={-86} a={24}>
          <path d="M-24 40L-30 -78Q0 -92 30 -78L24 40Z" fill="#eebb70" />
          <path d="M-27 -50H28M-26 -20H27M-25 10H25M-8 -82V38M12 -82V38" strokeWidth={3} stroke="#b9772f" />
        </G>
        <path d="M-100 34Q-122 -10 -98 -48Q-84 -100 -30 -104Q10 -126 50 -98Q100 -78 100 -28Q120 10 98 38Q60 66 0 64Q-60 66 -100 34Z" fill="url(#nGourd)" />
        {BUMPS.map(([bx, by, r], i) => (
          <g key={i}>
            <ellipse cx={bx} cy={by} rx={r} ry={r * 0.8} fill="#a5cf6a" stroke="none" opacity=".75" />
            <ellipse cx={bx - r * 0.2} cy={by - r * 0.25} rx={r * 0.55} ry={r * 0.36} fill="#eefac8" stroke="none" opacity=".85" />
          </g>
        ))}
        {f !== 'none' && (
          <g>
            {[-1, 1].map((d) => {
              const b = blink(t, 0.3);
              return (
                <g key={d} transform={`translate(${d * 34} -26)`}>
                  {b > 0.8 ? (
                    <path d="M-15 0q15 10 30 0" fill="none" />
                  ) : (
                    <>
                      <ellipse rx={17} ry={f === 'hurt' ? 21 : 18} fill="#fff" strokeWidth={4} />
                      <circle cx={lx * 7} cy={ly * 7 + 1} r={f === 'hurt' ? 11 : 9} fill="#2a1710" stroke="none" />
                      <circle cx={lx * 7 + 4} cy={ly * 7 - 4} r={3.6} fill="#fff" stroke="none" />
                      {f === 'proud' && <path d="M-18 -7Q0 -20 18 -7L18 -20H-18Z" fill="#a5cf6a" stroke="none" />}
                    </>
                  )}
                  <path d={f === 'hurt' ? `M${-16 * d} -34L${16 * d} -24` : f === 'proud' ? `M${-16 * d} -24L${16 * d} -32` : 'M-15 -28Q0 -38 15 -28'} strokeWidth={7} stroke="#4d7a2c" fill="none" />
                </g>
              );
            })}
            <path d={f === 'hurt' ? `M-16 22Q-8 8 0 14T16 20` : f === 'happy' ? 'M-24 8Q0 36 24 8Z' : 'M-18 12Q4 24 22 4'} fill={f === 'happy' ? '#7a1530' : 'none'} />
          </g>
        )}
      </g>
      {dish && (
        <>
          <path d="M-128 34Q-122 104 0 106Q122 104 128 34Q60 58 0 56Q-60 58 -128 34Z" fill="url(#nSilver)" />
          <path d="M-104 56Q-90 82 -48 90" stroke="#fff" strokeWidth={8} fill="none" />
        </>
      )}
    </g>
  </G>
);
/** a silver plate cover; 0,0 is the middle of its rim */
export const Cloche: React.FC<{x: number; y: number; s?: number; a?: number; o?: number; glass?: boolean}> = ({x, y, s = 1, a = 0, o = 1, glass}) => (
  <G x={x} y={y} s={s} a={a} o={o}>
    <g {...ST}>
      <circle cy={-196} r={20} fill={glass ? '#e9f6fb' : 'url(#nSilver)'} />
      <path d="M-160 0Q-160 -178 0 -178Q160 -178 160 0Z" fill={glass ? '#dff3fa' : 'url(#nSilver)'} fillOpacity={glass ? 0.45 : 1} />
      <path d="M-124 -22Q-120 -130 -40 -152" stroke="#fff" strokeWidth={13} fill="none" opacity=".9" />
      <rect x={-174} y={-10} width={348} height={20} rx={10} fill={glass ? '#eef8fc' : 'url(#nSilver)'} />
    </g>
  </G>
);

/* ---- food, about 100 wide, middle at 0,0 ---- */
export type Dish = 'gourd' | 'soup' | 'curry' | 'crisps' | 'scoop' | 'pizza' | 'dosa' | 'noodles' | 'toast' | 'cake' | 'truffle' | 'peanut' | 'pea' | 'smell';
export const Food: React.FC<{d: Dish; x?: number; y?: number; s?: number; a?: number; t?: number; o?: number}> = ({d, x = 0, y = 0, s = 1, a = 0, t = 0, o = 1}) => (
  <G x={x} y={y} s={s} a={a} o={o}>
    <g {...ST} strokeWidth={4.5}>
      {d === 'gourd' && (
        <>
          <path d="M-62 14Q-40 -34 10 -30Q48 -28 64 -8Q40 26 -6 28Q-44 30 -62 14Z" fill="url(#nGourd)" />
          {[...Array(12)].map((_, i) => <ellipse key={i} cx={-42 + (i % 6) * 16 + (i > 5 ? 6 : 0)} cy={i > 5 ? 10 : -10} rx={6} ry={5} fill="#8dbb58" stroke="none" />)}
          <path d="M64 -8Q74 -16 80 -26" fill="none" />
        </>
      )}
      {(d === 'soup' || d === 'curry') && (
        <>
          <path d="M-60 -10Q-52 44 0 44Q52 44 60 -10Z" fill="#fffdf6" />
          <ellipse cy={-10} rx={60} ry={19} fill={d === 'soup' ? '#a9d26c' : '#d98c3a'} />
          {[-26, 0, 24].map((q, i) => (
            <g key={q} transform={`translate(${q} ${-11 + (i % 2) * 5}) rotate(${i * 40})`}>
              <ellipse rx={12} ry={7} fill="#c5e58e" strokeWidth={3} />
              <circle r={3} fill="#7fae4c" stroke="none" />
            </g>
          ))}
        </>
      )}
      {d === 'crisps' && [...Array(9)].map((_, i) => (
        <g key={i} transform={`translate(${-40 + (i % 5) * 20 + (i > 4 ? 10 : 0)} ${i > 4 ? -16 : 12}) rotate(${i * 37})`}>
          <path d="M-18 0L-10 -11L2 -14L14 -9L18 3L9 12L-6 13Z" fill="#b5cf6b" strokeWidth={3.5} />
          <circle r={4.5} fill="#6d9440" stroke="none" />
        </g>
      ))}
      {d === 'pizza' && (
        <>
          <path d="M-46 -34Q0 -58 46 -34L4 52Q0 58 -4 52Z" fill="#ffd66a" />
          <path d="M-50 -30Q0 -56 50 -30Q54 -44 44 -48Q0 -70 -44 -48Q-54 -44 -50 -30Z" fill="#d99a4a" />
          <circle cx={-14} cy={-22} r={9} fill="#d8473f" strokeWidth={3} />
          <circle cx={14} cy={-12} r={9} fill="#d8473f" strokeWidth={3} />
          <circle cx={-1} cy={18} r={8} fill="#d8473f" strokeWidth={3} />
        </>
      )}
      {d === 'dosa' && (
        <>
          <path d="M-84 6Q-84 -26 -54 -26L76 -34Q92 -20 88 6Q86 24 72 26L-58 32Q-84 30 -84 6Z" fill="url(#nDosa)" />
          <path d="M-72 4Q-70 -14 -56 -12Q-44 -8 -48 6Q-54 14 -60 6" fill="none" strokeWidth={4} />
          <path d="M-30 -20Q10 -26 60 -24" stroke="#fff0c8" strokeWidth={6} fill="none" opacity=".8" />
          {[-10, 14, 38, 60].map((q, i) => <ellipse key={q} cx={q} cy={i % 2 ? 6 : -4} rx={9} ry={4} fill="#a8591d" stroke="none" opacity=".55" />)}
        </>
      )}
      {d === 'noodles' && (
        <>
          <path d="M-58 -4Q-50 46 0 46Q50 46 58 -4Z" fill="#5fb7c9" />
          <path d="M-54 0Q-60 -34 -20 -34Q0 -50 24 -34Q60 -32 54 0Q0 14 -54 0Z" fill="#ffd98a" />
          <path d="M-42 -8Q-30 -34 -10 -12T24 -14T46 -8M-34 -20Q-12 -36 2 -20T38 -22M-48 0Q-20 -10 0 0T48 -2" fill="none" stroke="#c98a2c" strokeWidth={4} />
          <path d="M12 -40L56 -92M24 -36L72 -84" strokeWidth={8} />
          <path d="M12 -40L56 -92M24 -36L72 -84" strokeWidth={3} stroke="#d98a5a" />
          <path d="M-26 -30l12 -8M-2 -36l12 6" stroke="#4c9a4a" strokeWidth={6} />
        </>
      )}
      {d === 'toast' && (
        <>
          <path d="M-44 -24Q-60 -50 -28 -54H28Q60 -50 44 -24V42Q42 50 34 50H-34Q-42 50 -44 42Z" fill="#c98a45" />
          <path d="M-34 -22Q-46 -42 -24 -44H24Q46 -42 34 -22V40H-34Z" fill="#f3d199" strokeWidth={3} />
          <path d="M-18 -26l8 8M8 -4l8 8M-16 14l8 8M14 -30l6 6" stroke="#c98a45" strokeWidth={4} />
        </>
      )}
      {d === 'truffle' && (
        <>
          <path d="M-44 8Q-52 -26 -24 -34Q-4 -50 20 -36Q50 -30 46 4Q44 34 8 36Q-34 38 -44 8Z" fill="#4a3128" />
          {[...Array(11)].map((_, i) => <circle key={i} cx={-30 + rnd(i) * 60} cy={-22 + rnd(i * 3) * 44} r={4} fill="#7b5a48" stroke="none" />)}
          <path d="M-26 -18Q-14 -32 4 -32" stroke="#b99480" strokeWidth={6} fill="none" />
        </>
      )}
      {d === 'scoop' && (
        <>
          <path d="M20 -20L36 -74L58 -66L42 -10Z" fill="#eebb70" />
          <path d="M-46 6Q-52 -46 0 -48Q52 -46 46 6Z" fill="url(#nGourd)" />
          {[...Array(9)].map((_, i) => <ellipse key={i} cx={-32 + (i % 5) * 16} cy={i > 4 ? -26 : -8} rx={6} ry={5} fill="#8dbb58" stroke="none" />)}
          <path d="M-56 4H56Q50 44 0 44Q-50 44 -56 4Z" fill="url(#nSilver)" />
        </>
      )}
      {d === 'pea' && (
        <>
          <circle r={20} fill="#8cc63f" />
          <circle cx={-6} cy={-7} r={5} fill="#e5f7b8" stroke="none" />
        </>
      )}
      {d === 'peanut' && <PeanutShape />}
    </g>
  </G>
);
const PeanutShape: React.FC = () => (
  <>
    <path d="M-58 0Q-58 -32 -26 -30Q-4 -28 4 -20Q18 -34 38 -28Q62 -20 60 4Q56 32 28 28Q12 26 2 16Q-10 30 -32 28Q-58 26 -58 0Z" fill="#e2b26c" />
    <path d="M-46 -8Q-30 -20 -8 -12M-48 6Q-28 -2 -6 6M-38 18Q-24 12 -10 16M14 -14Q34 -22 50 -8M12 2Q32 -6 52 6M16 14Q32 8 44 16" fill="none" stroke="#a8702c" strokeWidth={3.4} />
  </>
);
/** Bunty's cake: seven storeys */
export const Cake: React.FC<{x: number; y: number; s?: number; a?: number; n?: number; t?: number}> = ({x, y, s = 1, a = 0, n = 7, t = 0}) => (
  <G x={x} y={y} s={s} a={a}>
    <g {...ST}>
      <ellipse cy={4} rx={190} ry={16} fill="url(#nSilver)" />
      {[...Array(n)].map((_, i) => {
        const w = 330 - i * 40,
          Y = -i * 62,
          lean = sn(t, 1.6, i * 0.05) * i * 1.2;
        return (
          <g key={i} transform={`translate(${lean} ${Y})`}>
            <rect x={-w / 2} y={-62} width={w} height={62} rx={9} fill={i % 2 ? '#fbe3ea' : '#7a4630'} />
            <path d={`M${-w / 2} -56${[...Array(Math.round(w / 30))].map((_, k, A) => `q${w / A.length / 2} ${26 + (k % 2) * 12} ${w / A.length} 0`).join('')}V-62H${-w / 2}Z`} fill={i % 2 ? '#e7889f' : '#fff3e2'} strokeWidth={4} />
            <rect x={-w / 2 + 8} y={-24} width={10} height={16} rx={5} fill="#fff" opacity=".5" stroke="none" />
          </g>
        );
      })}
      <g transform={`translate(${sn(t, 1.6, n * 0.05) * n * 1.2} ${-n * 62})`}>
        <circle cy={-18} r={20} fill="#d8323c" />
        <path d="M2 -36Q8 -62 26 -66" fill="none" />
        <circle cx={-7} cy={-24} r={5} fill="#fff" stroke="none" opacity=".8" />
      </g>
    </g>
  </G>
);
/** the dosa as long as a boat; 0,0 is its middle at the water line */
export const DosaBoat: React.FC<{t: number; x: number; y: number; s?: number; a?: number; len?: number; engine?: number}> = ({t, x, y, s = 1, a = 0, len = 620, engine = 0}) => (
  <G x={x} y={y} s={s} a={a}>
    <g {...ST} strokeWidth={6}>
      {engine > 0 && (
        <G x={-len / 2 - 26} y={-20 + sn(t, 0.12) * 3 * engine}>
          <rect x={-46} y={-86} width={66} height={62} rx={14} fill="#eef3f7" />
          <path d="M-34 -66H8M-34 -50H8" strokeWidth={4} stroke="#7b8fa0" />
          <path d="M-20 -24H0V70H-20Z" fill="#9fb0be" />
          {[0, 1, 2].map((i) => <circle key={i} cx={-60 - ((t * 60 + i * 26) % 78)} cy={-90 - ((t * 60 + i * 26) % 78) * 0.4} r={9 + ((t * 60 + i * 26) % 78) * 0.16} fill="#fff" strokeWidth={3} opacity={1 - ((t * 60 + i * 26) % 78) / 90} />)}
        </G>
      )}
      <path d={`M${-len / 2} 6Q${-len / 2 - 14} -92 ${-len / 2 + 74} -96L${len / 2 - 40} -112Q${len / 2 + 40} -96 ${len / 2 + 34} -20Q${len / 2 + 24} 46 ${len / 2 - 60} 50L${-len / 2 + 60} 56Q${-len / 2 + 4} 50 ${-len / 2} 6Z`} fill="url(#nDosa)" />
      <path d={`M${-len / 2 + 14} 0Q${-len / 2 + 12} -58 ${-len / 2 + 62} -58Q${-len / 2 + 104} -48 ${-len / 2 + 92} -6Q${-len / 2 + 74} 24 ${-len / 2 + 46} 6Q${-len / 2 + 34} -20 ${-len / 2 + 60} -26`} fill="none" />
      <path d={`M${-len / 2 + 130} -80Q0 -92 ${len / 2 - 40} -90`} stroke="#fff3cf" strokeWidth={13} fill="none" opacity=".8" />
      {[...Array(11)].map((_, i) => <ellipse key={i} cx={-len / 2 + 150 + rnd(i) * (len - 210)} cy={-60 + rnd(i * 5) * 84} rx={14 + rnd(i * 2) * 16} ry={6 + rnd(i * 4) * 4} fill="#a8591d" stroke="none" opacity=".42" />)}
      <path d={`M${len / 2 - 44} -108Q${len / 2 - 70} -30 ${len / 2 - 60} 46`} fill="none" strokeWidth={4} opacity=".5" />
    </g>
  </G>
);
/** a serving bowl for a table: chutney (white) or lentil soup (orange) */
export const Bowl: React.FC<{x: number; y: number; s?: number; k: 'chutney' | 'dal'}> = ({x, y, s = 1, k}) => (
  <G x={x} y={y} s={s}>
    <g {...ST}>
      <path d="M-56 -10Q-48 46 0 46Q48 46 56 -10Z" fill="url(#nSilver)" />
      <ellipse cy={-10} rx={56} ry={17} fill={k === 'dal' ? '#e08a2c' : '#fffdf6'} />
      {[-20, 4, 24].map((q, i) => <path key={q} d={`M${q} ${-12 + (i % 2) * 5}l8 -4`} stroke={k === 'dal' ? '#4c9a4a' : '#6aa84f'} strokeWidth={5} />)}
    </g>
  </G>
);
/** a plate seen from the side, with something on it */
export const Dinner: React.FC<{x: number; y: number; s?: number; d?: Dish; a?: number; rim?: string; ds?: number; children?: any}> = ({x, y, s = 1, d, a = 0, rim = '#bcd9ea', ds = 1, children}) => (
  <G x={x} y={y} s={s} a={a}>
    <ellipse cy={12} rx={118} ry={20} fill="#5a4530" opacity=".2" />
    <ellipse rx={116} ry={24} fill={rim} {...ST} />
    <ellipse cy={-3} rx={92} ry={16} fill="#fffdf8" stroke={K} strokeWidth={3} />
    {d && <Food d={d} y={-30 * ds} s={ds} />}
    {children}
  </G>
);

/* ---- crown, chair, book, bell, pot ---- */
/** nobody's real crown; 0,0 is the middle of its lower edge */
export const Crown: React.FC<{x?: number; y?: number; s?: number; a?: number; o?: number}> = ({x = 0, y = 0, s = 1, a = 0, o = 1}) => (
  <G x={x} y={y} s={s} a={a} o={o}>
    <g {...ST}>
      <path d="M-70 0L-84 -72L-44 -36L-26 -96L0 -42L26 -96L44 -36L84 -72L70 0Q0 16 -70 0Z" fill="url(#nGold)" />
      <path d="M-70 -4Q0 12 70 -4L73 -20Q0 -4 -73 -20Z" fill="#ffe48a" strokeWidth={4} />
      {[[-84, -76], [-26, -100], [26, -100], [84, -76]].map(([X, Y]) => <circle key={X} cx={X} cy={Y} r={9} fill="#ffe48a" strokeWidth={4} />)}
    </g>
  </G>
);
/** a big armchair; 0,0 is the floor under its middle, the seat is 100 * s above it (units: s = 1 is a chair for gh = 1335) */
export const Chair: React.FC<{x: number; y: number; s?: number; c?: 'nPurple' | 'plain'; back?: number}> = ({x, y, s = 1, c = 'nPurple', back: bk = 1}) => (
  <G x={x} y={y} s={s}>
    <g {...ST} strokeWidth={9}>
      <ellipse rx={380} ry={36} fill="#5a4530" opacity=".2" stroke="none" />
      <path d="M-250 -10L-236 -330H-190L-200 -10ZM250 -10L236 -330H190L200 -10Z" fill="url(#nWood)" />
      {bk > 0 && (
        <>
          <path d="M-270 -420Q-300 -1010 -160 -1060Q-60 -1150 0 -1150Q60 -1150 160 -1060Q300 -1010 270 -420Z" fill="url(#nWood)" />
          <path d="M-222 -430Q-246 -950 -130 -1000Q-50 -1080 0 -1080Q50 -1080 130 -1000Q246 -950 222 -430Z" fill={c === 'plain' ? '#e9e0cf' : `url(#${c})`} />
          {[[-110, -900], [0, -960], [110, -900], [-110, -720], [0, -780], [110, -720], [0, -600]].map(([X, Y]) => <circle key={X + '_' + Y} cx={X} cy={Y} r={11} fill="#000" opacity=".22" stroke="none" />)}
        </>
      )}
      <path d="M-290 -330Q-300 -450 -240 -452H240Q300 -450 290 -330Q0 -300 -290 -330Z" fill={c === 'plain' ? '#f3ebdc' : `url(#${c})`} />
      <path d="M-294 -340Q0 -308 294 -340L286 -290Q0 -262 -286 -290Z" fill="url(#nWood)" />
      {bk > 0 && <path d="M-286 -450V-610Q-340 -630 -326 -668Q-280 -690 -248 -650L-240 -450ZM286 -450V-610Q340 -630 326 -668Q280 -690 248 -650L240 -450Z" fill="url(#nWood)" />}
    </g>
  </G>
);
/** the rule book lying shut: 0,0 is the middle of its lower edge; it is 100 % red outside and cobalt inside */
export const BookFlat: React.FC<{t: number; x: number; y: number; w?: number; h?: number; sq?: number; say?: number; dent?: number; fx?: number}> = ({t, x, y, w = 560, h = 210, sq = 0, say = 0, dent = 0, fx = 40}) => {
  const H = h * (1 - sq * 0.22),
    b = h * 0.17;
  return (
    <G x={x} y={y}>
      <g {...ST} strokeWidth={6}>
        <ellipse cy={4} rx={w * 0.56} ry={18} fill="#5a4530" opacity=".25" stroke="none" />
        <path d={`M${-w / 2 + 20} ${-b}H${w / 2 - 14}Q${w / 2 - 34} ${-H / 2} ${w / 2 - 14} ${-H + b}H${-w / 2 + 20}Z`} fill={CREAM} />
        {[...Array(7)].map((_, i) => {
          const Y = -b - ((i + 1) / 8) * (H - 2 * b);
          return <path key={i} d={`M${-w / 2 + 30} ${Y}H${w / 2 - 30}`} stroke={COBALT} strokeWidth={3.4} opacity=".6" />;
        })}
        <rect x={-w / 2} y={-b} width={w} height={b} rx={9} fill="url(#nRed)" />
        <path d={dent ? `M${-w / 2} ${-H}H${-w * 0.2}Q0 ${-H + b * 2.6 * dent} ${w * 0.2} ${-H}H${w / 2}V${-H + b}H${w * 0.2}Q0 ${-H + b + b * 2.6 * dent} ${-w * 0.2} ${-H + b}H${-w / 2}Z` : `M${-w / 2 + 8} ${-H}H${w / 2 - 8}Q${w / 2} ${-H} ${w / 2} ${-H + 9}V${-H + b}H${-w / 2}V${-H + 9}Q${-w / 2} ${-H} ${-w / 2 + 8} ${-H}Z`} fill="url(#nRed)" />
        <path d={`M${-w / 2 - 4} ${-H + 4}Q${-w / 2 - 34} ${-H / 2} ${-w / 2 - 4} -4H${-w / 2 + 34}Q${-w / 2 + 12} ${-H / 2} ${-w / 2 + 34} ${-H + 4}Z`} fill="url(#nRed)" />
        {say > 0 && (
          <g transform={`translate(${fx - 40} 0)`}>
            {[-1, 1].map((d) => (
              <g key={d} transform={`translate(${d * 34 + 40} ${-H * 0.6})`}>
                <ellipse rx={15} ry={15 * (1 - blink(t, 0.6) * 0.9)} fill="#fff" strokeWidth={4} />
                <circle cy={-3} r={7} fill={NAVY} stroke="none" />
                <path d={`M${-14 * d} -26L${14 * d} -20`} stroke={NAVY} strokeWidth={6} />
              </g>
            ))}
            <path d={`M18 ${-H * 0.34}H62L${60 + sn(t, 0.5) * 6} ${-H * 0.34 + 74 * say}L${40 + sn(t, 0.5) * 6} ${-H * 0.34 + 58 * say}L${20 + sn(t, 0.5) * 6} ${-H * 0.34 + 74 * say}Z`} fill={COBALT} />
          </g>
        )}
      </g>
    </G>
  );
};
/** the rule book standing, front cover towards us; 0,0 is the middle of its lower edge */
export const BookUp: React.FC<{t: number; x: number; y: number; s?: number; a?: number; open?: number; face?: boolean}> = ({t, x, y, s = 1, a = 0, open = 0, face = true}) => (
  <G x={x} y={y} s={s} a={a}>
    <g {...ST} strokeWidth={7}>
      <path d="M-190 0V-520H214V0Z" fill="#8f2229" />
      <path d="M-180 -10V-508H204V-10Z" fill={CREAM} />
      {[...Array(9)].map((_, i) => <path key={i} d={`M-140 ${-450 + i * 48}H${150 - (i % 3) * 40}`} stroke={COBALT} strokeWidth={9} />)}
      {[0, 1, 2].map((i) => {
        const p = (t * 0.7 + i / 3) % 1;
        return open > 0.5 ? <path key={i} d={`M-180 -508Q${mix(80, -230, p)} ${-560 - Math.sin(p * 3.14) * 40} ${mix(204, -520, p)} ${-508 - Math.sin(p * 3.14) * 20}V-10Q${mix(80, -230, p)} ${-60 - Math.sin(p * 3.14) * 30} -180 -10Z`} fill="#fff" strokeWidth={4} /> : null;
      })}
      <g transform={`translate(-190 0) scale(${1 - open * 1.55} 1) translate(190 0)`}>
        <path d="M-190 0V-520Q-190 -532 -176 -532H200Q214 -532 214 -518V-14Q214 0 200 0Z" fill="url(#nRed)" />
        <path d="M-160 0V-532" strokeWidth={5} opacity=".5" />
        {open < 0.64 && (
          <>
            <rect x={-132} y={-490} width={316} height={150} rx={12} fill={CREAM} strokeWidth={5} />
            <Txt x={26} y={-424} s={62} c={COBALT}>RULE</Txt>
            <Txt x={26} y={-362} s={62} c={COBALT}>BOOK</Txt>
          </>
        )}
        {face && open < 0.64 && (
          <g transform="translate(26 -210)">
            {[-1, 1].map((d) => (
              <g key={d} transform={`translate(${d * 46} 0)`}>
                <ellipse rx={22} ry={26 * (1 - blink(t, 0.6) * 0.9)} fill="#fff" strokeWidth={5} />
                <circle cx={4} r={11} fill={NAVY} stroke="none" />
                <path d="M-22 -40Q0 -52 22 -40" stroke={CREAM} strokeWidth={9} fill="none" />
              </g>
            ))}
            <path d="M-26 52Q0 74 26 52" fill="none" stroke={CREAM} strokeWidth={9} />
          </g>
        )}
      </g>
    </g>
  </G>
);
/** the dinner bell with its rope (0,0 is where the rope is held); the bell hangs up and to the side */
export const BigBell: React.FC<{t: number; x: number; y: number; s?: number; swing?: number; small?: boolean}> = ({x, y, s = 1, swing = 0}) => (
  <G x={x} y={y} s={s} a={swing}>
    <g {...ST} strokeWidth={6}>
      <path d="M-14 -30Q0 -44 14 -30" fill="none" />
      <path d="M-92 118Q-70 90 -66 30Q-62 -30 0 -32Q62 -30 66 30Q70 90 92 118Q0 144 -92 118Z" fill="url(#nSilver)" />
      <path d="M-92 118Q0 144 92 118L88 100Q0 124 -88 100Z" fill="#e8eef2" />
      <path d="M-44 60Q-42 0 -20 -10" stroke="#fff" strokeWidth={11} fill="none" />
      <circle cx={-swing * 1.5} cy={144} r={17} fill="#8fa1af" />
    </g>
  </G>
);
/** the round blue soup pot; 0,0 is the middle of its rim */
export const Pot: React.FC<{x?: number; y?: number; s?: number; a?: number; children?: any; front?: any; k?: number}> = ({x = 0, y = 0, s = 1, a = 0, children, k = 1}) => (
  <G x={x} y={y} s={s} a={a}>
    <g {...ST}>
      <ellipse rx={104} ry={26 * k} fill="#16376f" />
      {children}
      <path d={`M-104 0Q-132 118 -60 150H60Q132 118 104 0Q60 ${26 * k} 0 ${26 * k}Q-60 ${26 * k} -104 0Z`} fill="url(#nBlue)" />
      <path d="M-108 34Q-142 30 -138 62Q-132 78 -108 74M108 34Q142 30 138 62Q132 78 108 74" fill="none" strokeWidth={15} />
      <path d="M-108 34Q-142 30 -138 62Q-132 78 -108 74M108 34Q142 30 138 62Q132 78 108 74" fill="none" stroke="#4d86d8" strokeWidth={6} />
      <path d="M-84 40Q-90 90 -58 122" stroke="#fff" strokeWidth={10} fill="none" opacity=".6" />
    </g>
  </G>
);
/** a voting slip with a drawing; always the same size */
export const Slip: React.FC<{x: number; y: number; s?: number; a?: number; d?: Dish; o?: number; turn?: number; back?: boolean; who?: string}> = ({x, y, s = 1, a = 0, d, o = 1, turn = 1, back}) => (
  <G x={x} y={y} s={s} a={a} o={o} sx={turn}>
    <rect x={-56} y={-68} width={120} height={144} rx={6} fill="#5a4530" opacity=".18" />
    <rect x={-60} y={-74} width={120} height={148} rx={6} fill="#fffef9" {...ST} strokeWidth={4} />
    {!back && d && <Food d={d} s={0.62} />}
    {!back && <path d="M-34 52H34" stroke="#cfd8e6" strokeWidth={6} strokeLinecap="round" />}
  </G>
);
/** a flag on a pole; 0,0 is the foot of the pole */
export const Flag: React.FC<{t: number; x: number; y: number; n: number; s?: number; c?: string; a?: number; wet?: boolean; d?: Dish}> = ({t, x, y, n, s = 1, c = '#fff', a = 0, wet, d}) => {
  const w = wet ? 0 : sn(t, 1.3, n * 0.17) * 9;
  return (
    <G x={x} y={y} s={s} a={a}>
      <g {...ST}>
        <path d="M-6 0V-250H6V0Z" fill="url(#nWood)" />
        <circle cy={-256} r={11} fill="#fff" />
        {wet ? (
          <path d={`M6 -240Q46 -236 56 -190Q70 -140 48 -104Q40 -136 28 -112Q24 -150 6 -138Z`} fill={c} />
        ) : (
          <path d={`M6 -240Q50 ${-256 + w} 90 ${-240 - w}T168 ${-242 + w}L150 ${-190 + w}L168 ${-134 + w}Q130 ${-148 - w} 90 ${-134 - w}T6 -136Z`} fill={c} />
        )}
        <Txt x={wet ? 34 : 78} y={(wet ? -164 : -162) - w * 0.4} s={wet ? 46 : 74} c={c === '#fff' ? COBALT : '#fff'}>{n}</Txt>
        {d && <Food d={d} x={78} y={-300} s={0.7} />}
      </g>
      {wet && [0, 1, 2].map((i) => {
        const p = (t * 0.9 + i / 3) % 1;
        return <path key={i} transform={`translate(${26 + i * 12} ${-100 + p * 96}) scale(8)`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#6fc3ea" opacity={1 - p} />;
      })}
    </G>
  );
};
/** the man from table six on his ring, seen from behind */
export const RingMan: React.FC<{t: number; x: number; y: number; s?: number; a?: number; toe?: number; hat?: boolean}> = ({t, x, y, s = 1, a = 0, toe = 0, hat = true}) => (
  <G x={x} y={y + sn(t, 3.2) * 6} s={s} a={a + sn(t, 4.1) * 3}>
    <g {...ST}>
      <ellipse cy={44} rx={190} ry={36} fill="#fff" opacity=".45" stroke="none" />
      <g transform="translate(0 -64)">
        {[-1, 1].map((d) =>
          [0, 1, 2, 3, 4].map((k) => <ellipse key={d + '_' + k} cx={d * (34 + k * 17)} cy={-6 + k * 5 - (k === 0 ? 8 : 0) - toe * 16 * Math.abs(sn(t, 0.5, k * 0.12))} rx={k === 0 ? 12 : 8.5} ry={k === 0 ? 18 : 13} fill="#c98650" strokeWidth={4} />),
        )}
      </g>
      <ellipse rx={176} ry={62} fill="#ffd84a" />
      <path d="M-176 0Q-172 56 0 62Q172 56 176 0Q160 32 0 36Q-160 32 -176 0Z" fill="#e0a61e" strokeWidth={4} />
      <ellipse cy={-8} rx={96} ry={27} fill="#4db4d8" />
      <path d="M-74 6Q-84 -52 -40 -62H40Q84 -52 74 6Q0 26 -74 6Z" fill="#c98650" />
      <path d="M-150 -14Q-170 -40 -120 -52L-62 -40L-70 -8ZM150 -14Q170 -40 120 -52L62 -40L70 -8Z" fill="#c98650" />
      <path d="M-22 -80H22V-54H-22Z" fill="#c98650" />
      <path d="M-46 -84Q-52 -150 0 -154Q52 -150 46 -84Q0 -64 -46 -84Z" fill="#1f1a1a" />
      {hat && (
        <>
          <path d="M60 -92Q92 -92 90 -130V-214" fill="none" strokeWidth={21} />
          <path d="M60 -92Q92 -92 90 -130V-214" fill="none" stroke="#f0803c" strokeWidth={12} />
          <ellipse cy={-126} rx={116} ry={25} fill="#ecc77c" />
          <path d="M-60 -130Q-62 -206 0 -208Q62 -206 60 -130Q0 -112 -60 -130Z" fill="#f4d690" />
          <path d="M-61 -136Q0 -116 61 -136L62 -154Q0 -136 -62 -154Z" fill="#3aa89a" strokeWidth={4} />
        </>
      )}
    </g>
  </G>
);

/* ---- walls and paper ---- */
/** a wooden picture frame; children are drawn with 0,0 in its middle */
export const Frame: React.FC<{x: number; y: number; w?: number; h?: number; a?: number; s?: number; lit?: number; bg?: string; children?: any; o?: number; id: string}> = ({x, y, w = 260, h = 330, a = 0, s = 1, lit = 1, bg = '#fff6e4', children, o = 1, id}) => (
  <G x={x} y={y} s={s} o={o}>
    <g transform={`translate(0 ${-h / 2 - 50}) rotate(${a}) translate(0 ${h / 2 + 50})`}>
      <path d={`M${-w * 0.3} ${-h / 2 - 16}L0 ${-h / 2 - 50}L${w * 0.3} ${-h / 2 - 16}`} fill="none" stroke={K} strokeWidth={4} />
      <circle cy={-h / 2 - 50} r={8} fill="#fff" stroke={K} strokeWidth={4} />
      <rect x={-w / 2 - 14} y={-h / 2 - 8} width={w + 44} height={h + 40} rx={8} fill="#4a3560" opacity=".16" />
      <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={9} fill="url(#nWood)" {...ST} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} {...ST} strokeWidth={4} />
      <clipPath id={id}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {lit < 1 && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#8c7fb0" opacity={(1 - lit) * 0.6} />}
      <path d={`M${-w / 2 + 14} ${h * 0.1}L${-w / 2 + 14} ${-h / 2 + 14}H${w * 0.05}`} stroke="#fff" strokeWidth={5} fill="none" opacity=".55" />
    </g>
  </G>
);
/** a round clock: h = hours as a number (17.5 = half past five) */
export const Clock: React.FC<{x: number; y: number; r?: number; h: number; c?: string; ring?: number}> = ({x, y, r = 100, h, c = COBALT, ring = 0}) => (
  <G x={x} y={y} s={r / 100} a={ring ? Math.sin(ring * 60) * 5 : 0}>
    <g {...ST}>
      <circle cx={5} cy={10} r={112} fill="#5a4530" opacity=".2" stroke="none" />
      <circle r={112} fill={c} />
      <circle r={94} fill="#fffdf6" strokeWidth={4} />
      {[...Array(12)].map((_, i) => <path key={i} d={`M0 -${i % 3 ? 82 : 86}V-${i % 3 ? 74 : 68}`} transform={`rotate(${i * 30})`} strokeWidth={i % 3 ? 4 : 8} />)}
      <path d="M0 10V-44" transform={`rotate(${(h % 12) * 30})`} strokeWidth={12} />
      <path d="M0 14V-68" transform={`rotate(${(h % 1) * 360})`} strokeWidth={7} />
      <circle r={9} fill={CORAL} strokeWidth={4} />
    </g>
  </G>
);
/** a tear-off calendar leaf */
export const Leaf: React.FC<{x: number; y: number; s?: number; a?: number; children: string; sub?: string; c?: string; o?: number}> = ({x, y, s = 1, a = 0, children, sub, c = COBALT, o = 1}) => (
  <G x={x} y={y} s={s} a={a} o={o}>
    <rect x={-124} y={-92} width={260} height={210} rx={14} fill="#5a4530" opacity=".2" />
    <rect x={-130} y={-100} width={260} height={210} rx={14} fill="#fffef9" {...ST} />
    <path d="M-130 -34V-86Q-130 -100 -116 -100H116Q130 -100 130 -86V-34Z" fill={c} {...ST} />
    {[-70, 70].map((q) => <rect key={q} x={q - 8} y={-120} width={16} height={38} rx={8} fill="#fff" {...ST} strokeWidth={4} />)}
    <Txt x={0} y={-50} s={34}>{sub || 'DAY'}</Txt>
    <Txt x={0} y={52} s={children.length > 8 ? 32 : children.length > 7 ? 40 : children.length > 5 ? 47 : 52} c={NAVY}>{children}</Txt>
  </G>
);
/** a library ticket on a string: lent, not given */
export const Ticket: React.FC<{x: number; y: number; s?: number; a?: number; stamp?: number}> = ({x, y, s = 1, a = 0, stamp = 0}) => (
  <G x={x} y={y} s={s} a={a}>
    <g {...ST}>
      <path d="M-96 0L-66 -52H176V96H-66L-96 40Z" fill="#fff3d2" />
      <circle cx={-62} cy={20} r={12} fill="#fff" strokeWidth={4} />
      <Txt x={64} y={6} s={56} c={COBALT}>LENT</Txt>
      <path d="M-20 34H150" stroke="#d8c08c" strokeWidth={5} />
      {stamp > 0 && (
        <G x={66} y={62} s={2 - stamp} a={-6} o={stamp}>
          <rect x={-88} y={-22} width={176} height={44} rx={7} fill="none" stroke="#d8323c" strokeWidth={5} />
          <Txt x={0} y={11} s={28} c="#d8323c">BACK: SAT</Txt>
        </G>
      )}
    </g>
  </G>
);
/** a menu card with a drawing at the top and one below */
export const Menu: React.FC<{x: number; y: number; s?: number; a?: number; top?: Dish; low?: Dish; children?: any}> = ({x, y, s = 1, a = 0, top, low, children}) => (
  <G x={x} y={y} s={s} a={a}>
    <rect x={-142} y={-212} width={300} height={440} rx={14} fill="#5a4530" opacity=".2" />
    <rect x={-150} y={-220} width={300} height={440} rx={14} fill="#fffaf0" {...ST} strokeWidth={6} />
    <rect x={-132} y={-202} width={264} height={404} rx={8} fill="none" stroke={COBALT} strokeWidth={4} />
    <Txt x={0} y={-146} s={46} c={COBALT}>MENU</Txt>
    {top && <Food d={top} y={-48} s={1.15} />}
    <path d="M-80 26H80M-56 46H56" stroke="#cfd8e6" strokeWidth={8} strokeLinecap="round" />
    {low && <Food d={low} y={128} s={1.15} />}
    {children}
  </G>
);
/** a big soft cloth-covered table edge in front of people; y = its top */
export const Cloth: React.FC<{y?: number; x0?: number; x1?: number; h?: number}> = ({y = 940, x0 = -200, x1 = 2120, h = 400}) => (
  <g>
    <path d={`M${x0} ${y + 40}Q${(x0 + x1) / 2} ${y + 30} ${x1} ${y + 40}V${y + h}H${x0}Z`} fill="url(#nCloth)" />
    <path d={`M${x0} ${y}H${x1}V${y + 62}H${x0}Z`} fill="#fffdf8" />
    <path d={`M${x0} ${y}H${x1}`} stroke="#c9b48f" strokeWidth={5} />
    <path d={`M${x0} ${y + 62}H${x1}`} stroke="#d9c8a8" strokeWidth={4} />
    {[...Array(Math.ceil((x1 - x0) / 150))].map((_, i) => <path key={i} d={`M${x0 + 70 + i * 150} ${y + 70}q${rnd(i) * 26 - 13} 90 ${rnd(i * 3) * 30 - 15} ${h}`} stroke="#d9cbb0" strokeWidth={6 + rnd(i * 7) * 8} fill="none" opacity=".55" />)}
  </g>
);
/** curls of scent or steam */
export const Curl: React.FC<{t: number; x: number; y: number; h?: number; c?: string; o?: number; w?: number}> = ({t, x, y, h = 130, c = '#fff', o = 0.75, w = 13}) => (
  <g fill="none" stroke={c} strokeLinecap="round" strokeWidth={w} opacity={o}>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.45 + i / 3) % 1,
        X = x + (i - 1) * 40;
      return <path key={i} opacity={Math.sin(p * Math.PI)} d={`M${X} ${y - p * 50}q${20 + 8 * sn(t, 2)} ${-h * 0.25} 0 ${-h * 0.5}t0 ${-h * 0.5}`} />;
    })}
  </g>
);
export const Tick: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <G x={x} y={y} s={s}>
    <circle r={48} fill="#3aa845" stroke={K} strokeWidth={5} />
    <path d="M-22 2L-6 20L24 -16" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </G>
);
/** the two serious objects of line 14 */
export const Scales: React.FC<{x: number; y: number; s?: number; tilt?: number; left?: any; right?: any; shut?: number}> = ({x, y, s = 1, tilt = 0, left, right, shut = 0}) => {
  const g = (tilt * Math.PI) / 180,
    L = 420,
    dx = Math.cos(g) * L,
    dy = Math.sin(g) * L;
  const pan = (X: number, Y: number, kid: any, d: number) => (
    <g transform={`translate(${X} ${Y}) rotate(${shut * d * 80})`}>
      <path d="M0 0L-170 250M0 0L170 250" strokeWidth={5} fill="none" />
      {kid}
      <path d="M-190 250H190Q150 320 0 322Q-150 320 -190 250Z" fill="url(#nSilver)" />
    </g>
  );
  return (
    <G x={x} y={y} s={s}>
      <g {...ST} strokeWidth={6}>
        <path d="M-14 0H14L20 520H-20Z" fill="url(#nSilver)" />
        <path d="M-160 560Q-150 516 -20 510H20Q150 516 160 560Z" fill="url(#nSilver)" />
        {pan(-dx, -dy, left, 1)}
        {pan(dx, dy, right, -1)}
        <path d={`M${-dx} ${-dy}L${dx} ${dy}`} strokeWidth={26} />
        <path d={`M${-dx} ${-dy}L${dx} ${dy}`} strokeWidth={14} stroke="#cdd8e0" />
        <circle r={30} fill={COBALT} />
      </g>
    </G>
  );
};
/** a peanut that is leaving, with luggage */
export const PeanutGuy: React.FC<{t: number; x: number; y: number; s?: number; i: number; walk?: boolean; back?: boolean; sad?: boolean; bag?: boolean; look?: number}> = ({t, x, y, s = 1, i, walk = true, sad = true, bag = true, look = 1}) => {
  const q = walk ? sn(t, 0.5, i * 0.21) : 0;
  return (
    <G x={x} y={y - Math.abs(q) * 9} s={s} a={q * 5}>
      <g {...ST}>
        <path d={`M-12 -6L${-12 + q * 16} 34h12M12 -6L${12 - q * 16} 34h12`} fill="none" strokeWidth={7} />
        <g transform="translate(0 -62) rotate(-90) scale(1.05)">
          <PeanutShape />
        </g>
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 11 + 3 * look} -88)`}>
            <ellipse rx={8} ry={10} fill="#fff" strokeWidth={3} />
            <circle cx={look * 3} cy={2} r={4.4} fill="#2a1710" stroke="none" />
          </g>
        ))}
        <path d={sad ? 'M-6 -62Q4 -70 13 -62' : 'M-6 -68Q4 -58 13 -68'} fill="none" strokeWidth={4} />
        {bag && (
          <g transform={`translate(${-44 * look} ${-20 + q * 4})`}>
            <path d="M-9 -20Q0 -34 9 -20" fill="none" strokeWidth={6} />
            <rect x={-26} y={-20} width={52} height={38} rx={6} fill={['#c96a4a', '#3aa89a', '#6f8bb0', '#a9b85a'][i % 4]} />
            <path d="M-12 -20V18M12 -20V18" strokeWidth={4} stroke="#fff" opacity=".6" />
          </g>
        )}
      </g>
    </G>
  );
};
export const Suitcase: React.FC<{x: number; y: number; s?: number; c: string; a?: number}> = ({x, y, s = 1, c, a = 0}) => (
  <G x={x} y={y} s={s} a={a}>
    <g {...ST}>
      <path d="M-22 -118V-152H22V-118" fill="none" strokeWidth={9} />
      <rect x={-66} y={-122} width={132} height={110} rx={14} fill={c} />
      <path d="M-34 -122V-12M34 -122V-12" stroke="#fff" strokeWidth={7} opacity=".5" />
      <circle cx={-40} cy={-6} r={11} fill="#4a4a55" />
      <circle cx={40} cy={-6} r={11} fill="#4a4a55" />
      <path d="M0 -84L20 -72V-44H-20V-72Z" fill="#fff" strokeWidth={3} />
    </g>
  </G>
);
/** a cobalt line drawn along the floor: the rules */
export const Line: React.FC<{d: string; p?: number; w?: number; glow?: number}> = ({d, p = 1, w = 20, glow = 0.35}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} pathLength={1} strokeDasharray={`${p} 2`} stroke="#8fc0ff" strokeWidth={w * 2.6} opacity={p > 0 ? glow : 0} />
    <path d={d} pathLength={1} strokeDasharray={`${p} 2`} stroke={COBALT} strokeWidth={w} opacity={p > 0 ? 1 : 0} />
    <path d={d} pathLength={1} strokeDasharray={`${p} 2`} stroke="#a9ccff" strokeWidth={w * 0.25} opacity={p > 0 ? 0.9 : 0} />
  </g>
);

/* ---- shots inside a scene ---- */
export type Shot = {a: number; r: (t: number) => any; k?: 'iris' | 'whip' | 'whipl' | 'down' | 'up' | 'cut'; x?: number; y?: number; c?: string; d?: number};
/** plays one shot after another; each opens in its own way over the one before, starting at its time `a` */
export const Shots: React.FC<{t: number; id: string; list: Shot[]}> = ({t, id, list}) => {
  let i = 0;
  list.forEach((s, k) => {
    if (t >= s.a) i = k;
  });
  const S = list[i],
    d = S.d ?? (S.k === 'iris' || !S.k ? 0.55 : 0.4),
    p = i && S.k !== 'cut' ? pr(t, S.a, S.a + d) : 1;
  if (p >= 1) return <g>{S.r(t)}</g>;
  const old = list[i - 1].r(t),
    now = S.r(t);
  if (S.k === 'whip' || S.k === 'whipl' || S.k === 'down' || S.k === 'up') {
    const X = S.k === 'whip' ? 1920 : S.k === 'whipl' ? -1920 : 0,
      Y = S.k === 'down' ? 1080 : S.k === 'up' ? -1080 : 0;
    return (
      <g>
        <g transform={`translate(${-X * p} ${-Y * p})`}>{old}</g>
        <g transform={`translate(${X * (1 - p)} ${Y * (1 - p)})`}>
          <clipPath id={`sh${id}${i}`}>
            <rect width={1920} height={1080} />
          </clipPath>
          <g clipPath={`url(#sh${id}${i})`}>{now}</g>
        </g>
      </g>
    );
  }
  const x = S.x ?? 960,
    y = S.y ?? 540,
    R = p * 2150;
  return (
    <g>
      {old}
      <clipPath id={`sh${id}${i}`}>
        <circle cx={x} cy={y} r={R} />
      </clipPath>
      <g clipPath={`url(#sh${id}${i})`}>{now}</g>
      <circle cx={x} cy={y} r={R} fill="none" stroke={S.c ?? '#fff'} strokeWidth={40 * (1 - p) + 8} />
    </g>
  );
};
export type Pt = P;
export {MUSTARD, PURPLE, PINK, GOLD, cl, lin};

/** a painted portrait for a frame: Leela's father, his mother, and the next in line */
export const Bust: React.FC<{who: 'grandma' | 'father' | 'baby'; t: number}> = ({who, t}) => {
  const g = who === 'grandma',
    b = who === 'baby',
    hair = g ? '#c9c6c0' : '#2a2322',
    bl = blink(t, g ? 0.2 : 0.7) > 0.7;
  return (
    <g {...ST} transform={b ? 'translate(0 14) scale(.9)' : undefined}>
      {g && <circle cy={-92} r={30} fill={hair} />}
      <path d="M-118 190Q-120 66 -52 48H52Q120 66 118 190Z" fill={b ? '#e8f0f6' : 'url(#nPurple)'} />
      {g && <path d="M-60 50Q20 100 40 190H92Q70 90 6 46Z" fill="#e9dcf4" />}
      {!g && !b && <path d="M-24 48L0 96L24 48Z" fill="#fff" />}
      <path d="M-20 28H20V58Q0 74 -20 58Z" fill="#d08d58" />
      {g && <path d="M-60 18Q-74 -84 0 -86Q74 -84 60 18Z" fill={hair} />}
      <path d="M-50 -22Q-52 42 0 50Q52 42 50 -22Q46 -66 0 -68Q-46 -66 -50 -22Z" fill="#d99762" />
      {b ? <path d="M-8 -68Q-2 -92 16 -84Q8 -78 8 -66Z" fill={hair} /> : g ? <path d="M-52 -14Q-46 -58 0 -62Q46 -58 52 -14Q58 -84 0 -84Q-58 -84 -52 -14Z" fill={hair} /> : <path d="M-54 -14Q-62 -90 0 -90Q62 -90 54 -14Q46 -52 10 -50Q-40 -44 -54 -14Z" fill={hair} />}
      {[-1, 1].map((d) => (bl ? <path key={d} d={`M${d * 20 - 8} -8q8 6 16 0`} fill="none" strokeWidth={4} /> : <ellipse key={d} cx={d * 20} cy={-8} rx={b ? 8 : 6} ry={b ? 10 : 8} fill="#2a1710" stroke="none" />))}
      {g && <path d="M-34 -8a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M6 -8a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M-6 -8H6" fill="none" strokeWidth={4} />}
      <path d={b ? 'M-12 18Q0 32 12 18' : 'M-12 20Q0 28 12 20'} fill="none" strokeWidth={4.5} stroke="#7a1530" />
      {b && (
        <G x={76} y={86} a={14 + sn(t, 0.7) * 9}>
          <path d="M-6 0V-70H6V0Z" fill="#fff" />
          <circle cy={-92} r={26} fill="#79bde6" />
          <circle cy={-92} r={10} fill="#fff" />
          <ellipse cy={0} rx={17} ry={14} fill="#d99762" />
        </G>
      )}
    </g>
  );
};
export const Vase: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M-34 -150Q-30 -120 -58 -84Q-82 -30 -44 0H44Q82 -30 58 -84Q30 -120 34 -150Z" fill="#fdfbff" {...ST} />
    <path d="M-60 -70Q0 -50 60 -70M-66 -44Q0 -22 66 -44" fill="none" stroke="#8fb0e0" strokeWidth={7} />
    <path d="M-40 -34Q-42 -62 -30 -84" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
  </G>
);
/** something thrown: where it is t seconds after `a`, on an arc `h` high */
export const arc = (t: number, a: number, d: number, A: P, B: P, h: number): {p: P; q: number} => {
  const q = cl((t - a) / d);
  return {p: [mix(A[0], B[0], q), mix(A[1], B[1], q) - Math.sin(q * Math.PI) * h], q};
};
