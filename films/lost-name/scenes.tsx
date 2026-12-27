// "Where Did Her Name Go?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, GOLD, Glow, L, LE, Layer, Motes, Pic, Place, Rain, Rays, Recap, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, sweat, wd, type Scene, type View} from '@kit';
import {Bed, Bell, Biscuit, Bit, CLOUD, CORAL, Case, Cloudy, Dropp, EMERALD, EndDoor, Eyes, File_, Folk, Guest, Heads, Hourglass, INK, Icon, Jug, Key, Kid, LEMON, LILAC, LOCK, LadyBack, Lift, Lost, MINT, Garland, Mic, NAVY, PEACH, Paint, Pat, Poof, Brain, Timer, SKY, Samosa, Sandwich, Say, Shine, SideDoor, Sign, Snap, Snorer, Splash, Tray, Umbrella, Watch, at, life, lin, popIn, type Bow, type Feel} from './cast';

type T = {t: number};
const Z = 1e9;
/** the countdown follows the spoken words: 3:00, 2:00, and zero as he says her name */
const T3 = wd(2, 'three'),
  T2 = wd(8, 'two'),
  T0 = wd(18, 'Megha');
const left = (t: number) => Math.max(0, kf(t, [[T3 + 0.5, 180], [T2, 120], [T0, 0]], lin));
/** the watch in its corner: it hangs there while he searches */
const Dock: React.FC<T & {x?: number; y?: number; s?: number; o?: number}> = ({t, x = 1764, y = 178, s = 0.86, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <path d={`M${x} ${y - 132 * s}V-20`} stroke={INK} strokeWidth={9} />
      <path d={`M${x} ${y - 132 * s}V-20`} stroke="#eebb4a" strokeWidth={5} strokeDasharray="11 6" />
      <Watch t={t} x={x} y={y} s={s} left={left(t)} />
    </g>
  );
/** a one-frame-soft white flash on a cut */
const Flash: React.FC<T & {a: number; d?: number; o?: number}> = ({t, a, d = 0.3, o = 0.9}) => (t < a || t > a + d ? null : <rect width={1920} height={1080} fill="#fffdf2" opacity={o * (1 - (t - a) / d)} />);
/** a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; c?: string; children: any}> = ({id, x, y, p, c = '#eebb4a', children}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={p < 1 ? `url(#${id})` : undefined}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />}
    </g>
  );
/** the sticker everybody wears at a party. The five boxes stay empty for a long time */
const Sticker: React.FC<T & {x: number; y: number; s?: number; a?: number; spin?: number; word?: string; head?: string; boxes?: number}> = ({t, x, y, s = 1, a = 0, spin = 0, word, head = 'HER NAME IS', boxes = 5}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-222} y={-128} width={452} height={272} rx={34} fill="#4b3a55" opacity=".2" />
    <rect x={-226} y={-138} width={452} height={272} rx={34} fill="#fffef8" stroke={INK} strokeWidth={6} />
    <path d="M-226 -46V-104Q-226 -138 -192 -138H192Q226 -138 226 -104V-46Z" fill="url(#qGreen)" stroke={INK} strokeWidth={6} />
    <Txt x={0} y={-74} s={50}>
      {head}
    </Txt>
    {[...Array(boxes)].map((_, i) => (
      <g key={i} transform={`translate(${(i - (boxes - 1) / 2) * 82} 42)`}>
        <rect x={-35} y={-54} width={70} height={108} rx={12} fill="#eef4f7" stroke="#9fb2c0" strokeWidth={4} />
        {word ? (
          <Txt x={0} y={26} s={72} c={EMERALD}>
            {word[i]}
          </Txt>
        ) : spin > 0 ? (
          [0, 1].map((k) => {
            const q = (t * 9 + i * 0.37) % 1,
              n = Math.floor(t * 9 + i * 0.37) + k;
            return (
              <Txt key={k} x={0} y={26 + (q - k) * 70} s={62} c={NAVY} o={spin * (k ? q : 1 - q)}>
                {'QZKTBWRXOPU'[Math.floor(rnd(n * 3.1 + i * 17) * 11)]}
              </Txt>
            );
          })
        ) : (
          <rect x={-20} y={30} width={40} height={9} rx={4} fill={i === Math.floor(t * 4) % 5 ? '#ee6a5a' : '#9fb2c0'} />
        )}
      </g>
    ))}
  </g>
);
/** people of the party, standing in the room */
const Party: React.FC<T & {clap?: boolean; only?: number[]}> = ({t, clap, only}) => (
  <g>
    {[[300, 868, 0.92, 0], [455, 880, 0.98, 1], [1450, 872, 0.94, 3], [1590, 884, 0.98, 2], [640, 846, 0.82, 4], [1268, 844, 0.82, 5], [160, 905, 1.06, 7], [1762, 905, 1.06, 6]].map(([x, y, s, k], i) =>
      only && !only.includes(i) ? null : <Folk key={i} t={t} x={x} y={y} s={s} k={k} clap={clap} flip={i % 2 === 0} />,
    )}
  </g>
);

/* 0  "Look at you!" cries the woman in silver ... no idea what her name is. */
const S0: React.FC<T> = ({t}) => {
  const hug = wd(0, 'hugs'),
    B = wd(0, 'He') - 0.12,
    no = wd(0, 'absolutely'),
    nm = wd(0, 'name');
  if (t < B) {
    const v = knock(fly(t, [[0, 700, 520, 1.42], [1.5, 960, 560, 1.08], [hug - 0.5, 960, 560, 1.1], [hug + 0.35, 1060, 500, 1.42], [B, 1050, 490, 1.52]]), t, hug + 0.1, 20);
    const run = kf(t, [[0, 330], [1.4, 520], [hug - 0.75, 600], [hug + 0.1, 968]], (x) => x * x * (3 - 2 * x)),
      hop = Math.abs(Math.sin(t * 8)) * 16 * (t < hug ? 1 : 0),
      hit = pr(t, hug + 0.05, hug + 0.3, back),
      sq = t > hug ? Math.exp(-(t - hug - 0.1) * 4) * Math.sin((t - hug) * 18) * 3 : 0;
    return (
      <g>
        <Paint />
        <Place id="party" v={v} d={0.6}>
          <Party t={t} />
        </Place>
        <Motes t={t} n={24} c="#fff6d0" />
        <Layer v={v}>
          <ellipse cx={1150 + hit * 40} cy={1010} rx={170} ry={18} fill="#4b3a55" opacity=".2" />
          <Kid t={t} id="polite" x={1140 + hit * 46} y={1010} gh={800} mood={t < hug - 0.4 ? 'calm' : t < hug + 0.6 ? 'shock' : 'worry'} lx={-0.9} a={hit * 5 + sq} />
          <ellipse cx={run} cy={1022} rx={190} ry={18} fill="#4b3a55" opacity=".2" />
          <Kid t={t} id="hug" x={run} y={1022 - hop} gh={820} mood="laugh" a={mix(-3, 4, hit) + sn(t, 0.8) * 1.5} seed={0.2} />
          {t > hug && <Sparks t={t} n={7} x={860} y={250} w={420} h={260} c="#ffd23a" r={26} />}
        </Layer>
      </g>
    );
  }
  const v = fly(t, [[B, 960, 560, 1.0], [no, 1000, 520, 1.1], [LE(0) + 0.8, 1060, 470, 1.24]]);
  const pat = Math.abs(sn(t, 0.62)) * (t < no ? 1 : 0),
    stop = t > nm - 0.05;
  return (
    <g>
      <Paint />
      <Place id="party_blur" v={v} d={0.5} />
      <Layer v={v}>
        <Kid t={t} id="polite" x={1010} y={1990} gh={1760} mood={t < no ? 'calm' : stop ? 'worry' : 'shock'} lx={t < no ? 0.1 : sn(t, 0.7) > 0 ? 0.9 : -0.9} ly={stop ? -0.5 : 0} a={sn(t, 2.2) * 0.8} />
        {t > no && [0, 1].map((i) => sweat(t, 880 + i * 262, 330, 15, i))}
        <LadyBack t={t} x={680} y={700} s={1.3} />
        <Pat x={690} y={1000 - pat * 34} s={1.15} a={-6 + pat * 8} />
      </Layer>
      <Sticker t={t} x={1500} y={mix(-260, 330, pr(t, no - 0.1, no + 0.4, back))} s={1.32} a={5 + sn(t, 2.7) * 1.4} spin={stop ? 0 : 1} />
      <Flash t={t} a={B} />
    </g>
  );
};

/* 1  They met a year ago ... He would rather move to another city. */
const Bird: React.FC<T & {x: number; y: number; s?: number; i: number}> = ({t, x, y, s = 1, i}) => {
  const f = Math.sin(t * 19 + i * 2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <path d={`M-4 -4Q-30 ${-34 * f - 6} -58 ${-26 * f}Q-34 ${2} -8 10Z`} fill="#6fa8cf" />
      <ellipse rx={25} ry={16} fill={['#8fc6e6', '#ffd27a', '#f7a48e'][i % 3]} />
      <path d={`M4 -4Q34 ${-34 * f - 6} 58 ${-26 * f}Q36 2 8 10Z`} fill="#8fc6e6" />
      <circle cx={16} cy={-5} r={4} fill="#fff" />
      <circle cx={17} cy={-5} r={2} fill={INK} />
      <path d="M24 -4l13 4l-13 5z" fill="#ff9a3c" />
    </g>
  );
};
const Note: React.FC<{x: number; y: number; s?: number; a?: number; c?: string; o?: number}> = ({x, y, s = 1, a = 0, c = '#e6503f', o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 30V-40L46 -52V18" fill="none" strokeWidth={9} />
    <ellipse cx={-12} cy={31} rx={16} ry={12} fill={c} />
    <ellipse cx={34} cy={19} rx={16} ry={12} fill={c} />
  </g>
);
const Train: React.FC<T & {x: number; y: number}> = ({t, x, y}) => {
  const w = (cx: number, r = 46) => (
    <g key={cx} transform={`translate(${cx} -44) rotate(${t * 400})`}>
      <circle r={r} fill="#8a5a38" stroke={INK} strokeWidth={6} />
      <circle r={r * 0.68} fill="#ffe3a0" stroke={INK} strokeWidth={4} />
      {[0, 60, 120].map((g) => (
        <path key={g} d={`M${-r * 0.66} 0H${r * 0.66}`} stroke={INK} strokeWidth={6} transform={`rotate(${g})`} />
      ))}
      <circle r={9} fill="url(#qBrass)" stroke={INK} strokeWidth={4} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + sn(t, 0.24) * 2})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      {[...Array(6)].map((_, i) => {
        const q = (t * 0.9 + i / 6) % 1;
        return <circle key={i} cx={-560 + q * 330} cy={-440 - q * 210 + sn(t, 2, i / 6) * 10} r={24 + q * 62} fill="#fff" opacity={0.85 * (1 - q)} stroke="none" />;
      })}
      <path d="M-740 -90L-690 -190H-660V-60H-740Z" fill="#8a5a38" />
      <path d="M-586 -300V-420H-600V-450H-520V-420H-534V-300Z" fill="url(#qBrass)" />
      <rect x={-690} y={-310} width={370} height={190} rx={70} fill="url(#qGreen)" />
      <path d="M-620 -306V-124M-440 -308V-122" stroke="#eebb4a" strokeWidth={13} />
      <path d="M-470 -306Q-470 -360 -430 -360Q-390 -360 -390 -306Z" fill="url(#qBrass)" />
      <rect x={-340} y={-420} width={210} height={330} rx={10} fill="url(#qGreen)" />
      <rect x={-304} y={-380} width={138} height={110} rx={10} fill="#d9f2fb" />
      <path d="M-364 -420H-106L-124 -452H-346Z" fill="#e6503f" />
      <rect x={-700} y={-128} width={580} height={48} rx={8} fill="#c94636" />
      <g transform="translate(-690 -214)" stroke="none">
        <Eyes t={t} feel="joy" g={24} r={15} seed={3} />
      </g>
      <path d="M-124 -92H-40" strokeWidth={13} />
      {[-610, -480, -350, -210].map((q) => w(q))}
      <g>
        <path d="M-40 -250H620V-86H-40Z" fill="#fff3d6" />
        <path d="M-40 -250H620V-214H-40Z" fill="url(#qGreen)" />
        <rect x={40} y={-194} width={500} height={88} rx={14} fill="url(#qGreen)" />
        <g stroke="none">
          <Txt x={290} y={-129} s={58}>
            FAR, FAR AWAY
          </Txt>
        </g>
      </g>
      {[60, 520].map((q) => w(q, 50))}
    </g>
  );
};
const S1: React.FC<T> = ({t}) => {
  const sing = wd(1, 'singing') - 0.55,
    B = wd(1, 'So') - 0.15,
    ask = wd(1, 'could') - 0.15,
    go = wd(1, 'rather') - 0.35;
  if (t < B) {
    const v = knock(fly(t, [[L(1) - 0.4, 960, 540, 1.0], [L(1) + 1.6, 1010, 540, 1.12], [sing, 960, 520, 1.16], [B, 985, 500, 1.24]]), t, sing + 0.25, 16, 1.2);
    const s = t > wd(1, 'remembers') - 0.1,
      scr = pr(t, sing, sing + 0.2);
    return (
      <g>
        <Paint />
        <Place id="hills" v={v} d={0.6}>
          {[...Array(9)].map((_, i) => {
            const d = cl((t - sing - i * 0.06) / 1.6),
              x0 = [60, 210, 250, 1820, 1850, 380, 1500, 1640, 440][i],
              y0 = [330, 470, 560, 520, 610, 640, 610, 640, 590][i];
            return d > 0 && d < 1 ? <Bird key={i} t={t} i={i} x={x0 + (x0 < 960 ? -1 : 1) * d * 500 * (0.6 + rnd(i))} y={y0 - d * 760 + Math.sin(d * 9 + i) * 40} s={1.1 + d} /> : null;
          })}
        </Place>
        <Layer v={v}>
          <ellipse cx={760} cy={1012} rx={190} ry={17} fill="#2f5a2a" opacity=".25" />
          <ellipse cx={1290} cy={1006} rx={150} ry={16} fill="#2f5a2a" opacity=".25" />
          {s &&
            [...Array(12)].map((_, i) => {
              const q = ((t - sing) * 0.75 + rnd(i * 3)) % 1;
              return t < sing - 0.2 || q < 0 ? null : <Note key={i} x={840 + q * 860} y={430 - 230 * Math.sin(q * 2.4 + i) * (0.4 + rnd(i)) - q * 60} s={0.8 + q * 0.9} a={sn(t, 0.5, rnd(i)) * 30} c={['#e6503f', '#2f8f62', '#4a8fd0', '#f2b23a'][i % 4]} o={Math.sin(q * Math.PI) ** 0.5} />;
            })}
          <Kid t={t} id="polite" x={1290 + scr * 26} y={1006} gh={800} mood={t > sing ? 'worry' : 'happy2'} lx={-0.8} shut={t > sing + 0.5 ? 0.86 : 0} a={scr * 7 + (t > sing ? sn(t, 0.16) * 0.9 : 0)} />
          {s ? <Kid t={t} id="sing" x={760} y={1012} gh={800 * (1 + 0.02 * scr)} mood="laugh" a={sn(t, 0.9) * 2.4 - scr * 3} /> : <Kid t={t} id="hug" x={740} y={1012} gh={800} mood="laugh" a={sn(t, 1.4) * 1.5} />}
        </Layer>
        {/* the edge of an old photograph; the glass does not survive the high note */}
        <path d="M0 0H1920V1080H0ZM44 44V950H1876V44Z" fill="#fffdf6" fillRule="evenodd" />
        <path d="M44 44V950H1876V44Z" fill="none" stroke="#d9cdb8" strokeWidth={4} />
        <Txt x={960} y={1034} s={62} c={NAVY}>
          one year ago
        </Txt>
        {t > sing + 0.25 && (
          <g stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {[[0, 520], [40, 480], [95, 420], [150, 560], [205, 380], [262, 460], [318, 520]].map(([g, r], i) => {
              const p = pr(t, sing + 0.25 + i * 0.02, sing + 0.5 + i * 0.03, eo),
                X = (k: number, j: number) => 1400 + Math.cos(((g + j) * Math.PI) / 180) * r * k * p,
                Y = (k: number, j: number) => 330 + Math.sin(((g + j) * Math.PI) / 180) * r * k * p;
              return <path key={i} d={`M1400 330L${X(0.3, 9)} ${Y(0.3, 9)}L${X(0.6, -7)} ${Y(0.6, -7)}L${X(1, 4)} ${Y(1, 4)}M${X(0.6, -7)} ${Y(0.6, -7)}L${X(0.8, -24)} ${Y(0.8, -24)}`} />;
            })}
          </g>
        )}
      </g>
    );
  }
  const v = fly(t, [[B, 900, 560, 1.36], [ask - 0.2, 960, 560, 1.22], [ask + 0.4, 960, 540, 1.04], [go, 960, 540, 1.04], [go + 1.6, 1000, 520, 1.14], [LE(1) + 0.8, 1010, 520, 1.1]]);
  const tip = pr(t, B - 0.2, ask + 0.7, lin),
    train = kf(t, [[go - 0.1, 2700], [go + 0.95, 900], [go + 1.35, 900], [LE(1) + 0.9, -900]], eio),
    on = t > go + 0.9;
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={0.8}>
        {/* the name itself slips away behind his back, along the balustrade */}
        <Lost t={t} x={mix(900, 1500, tip)} y={650} s={2.1} dash go={1} pace={2.4} feel="sly" look={-0.8} o={1 - pr(t, ask + 0.4, ask + 0.7)} seed={2} />
      </Place>
      <Motes t={t} n={18} c="#fff" />
      <Layer v={v}>
        {t > ask - 0.1 && (
          <g>
            <ellipse cx={1430} cy={1010} rx={190} ry={17} fill="#4b3a55" opacity=".2" />
            <Kid t={t} id="hug" x={1430} y={1010 - Math.abs(sn(t, 1.1)) * 8} gh={800} mood="happy" flip a={-2} o={pr(t, ask - 0.1, ask + 0.15)} />
          </g>
        )}
        {!on && (
          <g>
            <ellipse cx={690} cy={1010} rx={160} ry={17} fill="#4b3a55" opacity=".2" />
            {t < ask ? <Kid t={t} id="seek" x={690} y={1010} gh={800} flip mood="worry" lx={0.5} a={sn(t, 1.1) * 2} /> : <Kid t={t} id="polite" x={690} y={1010} gh={800} mood={t > ask + 0.9 ? 'worry' : 'calm'} lx={0.9} />}
          </g>
        )}
        {on && (
          <g>
            <Kid t={t} id="polite" x={train + 290} y={1240 - Math.abs(sn(t, 0.5)) * 8} gh={800} mood="happy2" lx={0.9} a={sn(t, 0.9) * 2} />
          </g>
        )}
        <Train t={t} x={train} y={1050} />
        {on && <Case x={train + 520} y={690 + sn(t, 0.24) * 2} s={0.8} a={sn(t, 0.7) * 2} />}
      </Layer>
      <Say t={t} a={ask + 0.1} b={go - 0.05} x={385} y={170} tx={245} ty={150} s={52}>
        Sorry, what is your…
      </Say>
      {t > ask + 0.85 && t < go - 0.05 && (
        <path d={`M${40} 250L${40 + 590 * pr(t, ask + 0.85, ask + 1.05)} ${250 - 160 * pr(t, ask + 0.85, ask + 1.05)}`} stroke="#e6503f" strokeWidth={20} strokeLinecap="round" />
      )}
      <Flash t={t} a={B} />
    </g>
  );
};

/* 2  A waiter called Dev offers him a tiny samosa ... Guess which guest. */
const Badge: React.FC<{x: number; y: number; s?: number; a?: number; cover?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-62} y={-28} width={124} height={56} rx={12} fill="url(#qBrass)" stroke={INK} strokeWidth={4} />
    <rect x={-54} y={-20} width={108} height={40} rx={8} fill="#fffdf4" stroke="#9b6a1c" strokeWidth={2.4} />
    <Txt x={0} y={13} s={38} c={NAVY}>
      DEV
    </Txt>
  </g>
);
/** the waiter with his badge and a tray in his hand. The badge sits exactly on the painted one */
const Dev: React.FC<T & {x: number; y: number; gh: number; mood?: any; lx?: number; a?: number; badge?: boolean; tray?: any; hold?: boolean}> = ({t, x, y, gh, mood = 'calm', lx = 0, a = 0, badge = true, tray, hold = true}) => {
  const k = gh / 1329,
    [bx, by] = at('waiter', x, y, gh, 322, 392),
    [hx, hy] = at('waiter', x, y, gh, 606, 282);
  return (
    <g transform={`rotate(${a} ${x} ${y})`}>
      <Kid t={t} id="waiter" x={x} y={y} gh={gh} mood={mood} lx={lx} />
      {badge && <Badge x={bx} y={by} s={k * 0.92} a={-3} />}
      {hold && (
        <Tray x={hx} y={hy + 6 * k} w={330 * k}>
          {tray ?? <Samosa t={t} x={0} y={0} s={0.42} />}
        </Tray>
      )}
    </g>
  );
};
const Banner: React.FC<{x: number; y: number; word: string; sub?: string}> = ({x, y, word, sub = 'OUR GUEST OF HONOUR'}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <path d="M-330 -62Q0 -26 330 -62V72Q0 108 -330 72Z" fill="#fffaf0" stroke={INK} strokeWidth={5} />
    <path d="M-330 -62Q0 -26 330 -62V-40Q0 -4 -330 -40ZM-330 52Q0 88 330 52V72Q0 108 -330 72Z" fill="url(#qBrass)" stroke={INK} strokeWidth={3} />
    <Txt x={0} y={14} s={34} c={EMERALD}>
      {sub}
    </Txt>
    <Txt x={0} y={66} s={46} c={NAVY}>
      {word}
    </Txt>
  </g>
);
const S2: React.FC<T> = ({t}) => {
  const sam = wd(2, 'tiny') - 0.1,
    G = wd(2, 'Then') - 0.12,
    st = wd(2, 'please') - 0.12,
    who = wd(2, 'Guess') - 0.05;
  if (t < G) {
    const x = mix(-420, 640, pr(t, L(2) - 0.5, wd(2, 'waiter') + 0.35, eo));
    const [bx, by] = at('waiter', 640, 1500, 1330, 322, 392),
      [sx, sy] = at('waiter', 640, 1500, 1330, 606, 262);
    const v = fly(t, [[L(2) - 0.4, 900, 540, 1.0], [wd(2, 'called'), bx + 130, by - 60, 1.42], [wd(2, 'offers'), bx + 130, by - 60, 1.5], [sam, sx - 60, sy - 20, 2.1], [sam + 0.45, sx, sy - 56, 7.4], [G, sx, sy - 56, 8.6]]);
    const big = pr(t, sam + 0.1, sam + 0.45);
    return (
      <g>
        <Paint />
        <Place id="terrace" v={v} d={0.35} />
        <Layer v={v}>
          <Kid t={t} id="polite" x={1560} y={1560} gh={1330} mood="happy2" lx={-0.9} ly={0.2} />
          <Dev t={t} x={x} y={1500} gh={1330} mood="calm" lx={0.8} />
        </Layer>
        {big > 0 && (
          <g>
            <rect width={1920} height={1080} fill="#fff3cf" opacity={0.55 * big} />
            <Rays x={960} y={560} c="#ffd76a" o={0.9 * big} a={t * 16} n={16} />
            <Glow x={960} y={560} r={760} c="#fffbe6" o={big} />
            <Samosa t={t} x={960} y={800 - Math.abs(sn(t, 0.9)) * 24} s={mix(1.6, 4, pr(t, sam + 0.1, sam + 0.6, back))} a={sn(t, 1.4) * 4} />
            <Shine t={t} x={960} y={540} r={560} n={10} c="#ffb52e" />
          </g>
        )}
      </g>
    );
  }
  if (t < st) {
    const v = knock(fly(t, [[G, 1100, 500, 1.35], [wd(2, 'microphone'), 960, 520, 1.12], [T3 - 0.1, 960, 520, 1.08], [T3 + 0.5, 960, 500, 1.16], [st, 960, 500, 1.2]]), t, T3 + 0.1, 14);
    const gx = mix(1980, 1330, pr(t, G - 0.1, G + 0.75, back)),
      mc = at('gran', gx, 1010, 780, 44, 262);
    return (
      <g>
        <Paint />
        <Place id="party" v={v} d={0.6}>
          <Party t={t} only={[0, 1, 4, 6]} />
        </Place>
        {t > T3 - 0.15 && <Rays x={960} y={360} c="#ffe08a" o={0.6 * life(t, T3 - 0.15)} a={t * 20} n={12} r={800} />}
        <Layer v={v}>
          <ellipse cx={gx} cy={1010} rx={170} ry={17} fill="#4b3a55" opacity=".2" />
          <ellipse cx={640} cy={1010} rx={160} ry={17} fill="#4b3a55" opacity=".2" />
          <Kid t={t} id="polite" x={640} y={1010 - (t > T3 - 0.2 ? Math.abs(Math.sin((t - T3 + 0.2) * 9)) * 40 * Math.exp(-(t - T3 + 0.2) * 3) : 0)} gh={800} mood={t > wd(2, 'microphone') - 0.2 ? 'shock' : 'calm'} lx={0.9} />
          <Mic x={mc[0]} y={mc[1] + 8} s={1.5} a={-12} />
          <Kid t={t} id="gran" x={gx} y={1010} gh={780} mood={t > T3 ? 'sly' : 'calm'} lx={-0.8} a={sn(t, 2) * 1} />
        </Layer>
        {t > T3 - 0.15 && <Watch t={t} x={960} y={380} s={2.5 * popIn(t, T3 - 0.15, 0.45)} left={left(t)} feel="sly" />}
        <Flash t={t} a={G} />
      </g>
    );
  }
  const v = fly(t, [[st, 960, 420, 1.24], [who - 0.3, 960, 500, 1.06], [who + 0.4, 1230, 640, 1.28], [LE(2) + 0.8, 1250, 640, 1.36]]);
  const sp = kf(t, [[st, 960], [who - 0.1, 960], [who + 0.12, 420], [who + 0.42, 1370]]),
    sy = kf(t, [[who - 0.1, 620], [who + 0.42, 700]]);
  return (
    <g>
      <Paint />
      <Place id="stage" v={v} d={0.85}>
        <Banner x={960} y={336} word="? ? ? ? ?" />
        <Mic x={960} y={800} s={1.5} />
        <path d="M960 880V958M900 962H1020" stroke={INK} strokeWidth={13} strokeLinecap="round" />
        <path d="M960 880V958M900 962H1020" stroke="#eebb4a" strokeWidth={6} strokeLinecap="round" />
      </Place>
      <g style={{mixBlendMode: 'screen'}}>
        <polygon points={`${sp - 60},-40 ${sp + 60},-40 ${sp + 330},1120 ${sp - 330},1120`} fill="#fff2b8" opacity={0.55} />
      </g>
      <Layer v={v}>
        <Heads t={t} y={850} n={8} s={1.25} seed={3} gap={250} x0={60} />
        {t > who - 0.05 && <Glow x={1330} y={680} r={420} c="#fff3b0" />}
        <Kid t={t} id="sing" x={1330} y={1420 - pr(t, who, who + 0.4, back) * 90} gh={830} mood="laugh" a={sn(t, 0.7) * 3} />
        <Heads t={t} y={1000} n={6} s={1.5} seed={8} gap={330} x0={-20} />
      </Layer>
      {t > who && <Sparks t={t} n={8} x={1080} y={260} w={560} h={360} c="#ffd23a" r={28} />}
      <Watch t={t} x={1764} y={178} s={0.86} left={left(t)} />
      <Flash t={t} a={st} />
    </g>
  );
};

/* 3  So he shuts his eyes and goes looking ... One of them is her name. */
/** the guests of his hotel: things he has learnt */
const KNOW: [string, string, Feel][] = [['7 × 8', PEACH, 'sad'], ['HOW TO|SWIM', SKY, 'joy'], ['SMELL OF|CHALK', MINT, 'calm'], ['PI', LEMON, 'sly'], ['CYCLING', CORAL, 'joy'], ['HALF A|POEM', SKY, 'calm'], ['MY FIRST|SCHOOL', LILAC, 'calm'], ['ONE|JOKE', LEMON, 'joy'], ['CAPITAL|OF PERU', PEACH, 'shock']];
const S3: React.FC<T> = ({t}) => {
  const shut = wd(3, 'shuts'),
    B = wd(3, 'goes') + 0.25,
    hotel = wd(3, 'hotel') - 0.35,
    gs = wd(3, 'where') - 0.1,
    one = wd(3, 'One') - 0.12;
  const lid = kf(t, [[shut + 0.1, 0], [B - 0.2, 1], [B, 1], [B + 0.75, 0]]);
  const v = fly(t, [[B - 0.3, 960, 180, 1.5], [hotel, 960, 480, 1.1], [gs - 0.2, 960, 540, 1.05], [gs + 0.6, 1180, 700, 1.42], [one - 0.1, 760, 700, 1.45], [one + 0.5, 960, 640, 1.25], [LE(3) + 0.7, 960, 640, 1.4]]);
  const cv = fly(t, [[L(3) - 0.4, 960, 540, 1.0], [B, 960, 440, 1.5]]);
  const p = pr(t, one, one + 0.5, back);
  return (
    <g>
      <Paint />
      {t < B - 0.1 ? (
        <g>
          <Place id="party_blur" v={cv} d={0.6} />
          <Layer v={cv}>
            <Kid t={t} id="polite" x={960} y={1930} gh={1700} mood="calm" shut={pr(t, shut - 0.1, shut + 0.2)} a={sn(t, 2.6)} />
          </Layer>
        </g>
      ) : (
        <g>
          <Place id="lobby" v={v} d={1}>
            {t > hotel - 0.6 && t < gs + 0.4 && <Kid t={t} id="seek" x={mix(60, 560, pr(t, hotel - 0.6, gs + 0.4, lin))} y={970 - Math.abs(Math.sin(t * 6)) * 10} gh={380} mood="shock" lx={0.5} ly={-0.7} a={Math.sin(t * 6) * 2} />}
            {t < gs + 0.5 && <Bell t={t} x={960} y={985} s={1.15} feel={t > hotel ? 'joy' : 'calm'} ring={hotel + 0.1} a={pr(t, hotel + 0.4, hotel + 0.8) * 7} />}
            {t > gs - 0.3 &&
              KNOW.map(([w, c, f], i) => {
                const x0 = 300 + i * 165,
                  side = i < 4 ? -1 : 1,
                  x = x0 + (1 - pr(t, gs - 0.3, gs + 0.7 + i * 0.05, eo)) * 900 + p * side * 90 * (i === 4 ? 0 : 1) + (i === 4 ? p * 190 : 0);
                return <Guest key={i} t={t} x={x} y={920 + (i % 2) * 50} s={1.42} text={w} c={c} feel={t > one ? 'shock' : f} go={(1 - pr(t, gs + 0.5, gs + 1.1)) * 0.9} seed={i + 1} bag look={t > one ? side * -1 : -0.6} />;
              })}
            {t > one && (
              <g>
                <Glow x={930} y={860} r={260} c="#fff3b0" />
                <Lost t={t} x={930} y={990} s={1.9 * p} dash feel="calm" seed={2} />
                <Txt x={930} y={920} s={52} c="#d23b2c">
                  ?
                </Txt>
              </g>
            )}
          </Place>
          <Motes t={t} n={30} c="#fff4c4" />
          <Sign t={t} a={hotel} b={gs + 0.1} x={960} y={190} s={96} sub="your memory, open day and night">
            HOTEL MEMORY
          </Sign>
          <Dock t={t} o={pr(t, B + 0.6, B + 1)} />
        </g>
      )}
      {lid > 0 && (
        <g>
          <path d={`M-20 -20H1940V${mix(-60, 560, lid)}Q960 ${mix(-160, 700, lid)} -20 ${mix(-60, 560, lid)}Z`} fill="#e2a071" stroke={INK} strokeWidth={26} />
          <path d={`M-20 1100H1940V${mix(1140, 540, lid)}Q960 ${mix(1240, 690, lid)} -20 ${mix(1140, 540, lid)}Z`} fill="#eab084" stroke={INK} strokeWidth={10} />
          {[...Array(13)].map((_, i) => {
            const q = (i + 0.5) / 13,
              x = q * 1920,
              y = mix(mix(-60, 560, lid), mix(-110, 630, lid), 4 * q * (1 - q));
            return <path key={i} d={`M${x} ${y}q${(q - 0.5) * 70} 40 ${(q - 0.5) * 150} 84`} stroke={INK} strokeWidth={17} strokeLinecap="round" fill="none" />;
          })}
        </g>
      )}
    </g>
  );
};

/* 4  A hotel checks a guest in ... you stand at a party, smiling. */
const Stamp: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <circle cy={-112} r={24} fill="url(#qBrass)" />
    <path d="M-13 -92H13L20 -38H-20Z" fill="#a5642f" />
    <rect x={-54} y={-40} width={108} height={30} rx={8} fill="url(#qGreen)" />
    <rect x={-48} y={-12} width={96} height={12} rx={3} fill="#e6503f" />
  </g>
);
const Panel: React.FC<{i: number; x: number; on: number; grey: number; children: any}> = ({i, x, on, grey, children}) => (
  <g transform={`translate(${x} ${mix(1700, 640, on) + grey * 60}) rotate(${grey * 7})`}>
    <clipPath id={'pan' + i}>
      <path d="M-260 330V-200Q-260 -330 0 -330Q260 -330 260 -200V330Z" />
    </clipPath>
    <path d="M-286 352V-206Q-286 -358 0 -358Q286 -358 286 -206V352Z" fill="url(#qBrass)" stroke={INK} strokeWidth={6} />
    <g clipPath={`url(#pan${i})`}>
      {children}
      {grey > 0 && <rect x={-300} y={-360} width={600} height={720} fill="#e4e9ee" opacity={grey * 0.86} />}
      {grey > 0 && <path d="M-40 -340L10 -190L-60 -90L40 30L-20 150L50 340M10 -190L120 -120M40 30L160 80M-60 -90L-190 -40" stroke={INK} strokeWidth={7} fill="none" strokeLinejoin="round" opacity={grey} />}
    </g>
    <path d="M-260 330V-200Q-260 -330 0 -330Q260 -330 260 -200V330Z" fill="none" stroke={INK} strokeWidth={5} />
  </g>
);
const S4: React.FC<T> = ({t}) => {
  const inn = wd(4, 'in') - 0.05,
    B = wd(4, 'gives') - 0.15,
    C = wd(4, 'finds') - 0.35,
    call = wd(4, 'calls') - 0.6,
    D = wd(4, 'That') - 0.15,
    e = [wd(4, 'encoding'), wd(4, 'storage'), wd(4, 'retrieval')].map((x) => x - 0.2),
    fail = wd(4, 'fails') - 0.1,
    E = wd(4, 'you') - 0.1;
  if (t < B) {
    const v = knock(fly(t, [[L(4) - 0.4, 960, 560, 1.05], [inn - 0.3, 900, 690, 1.4], [B, 900, 690, 1.5]]), t, inn, 14),
      gx = mix(180, 640, pr(t, L(4) - 0.5, inn - 0.4, lin)),
      st = kf(t, [[inn - 0.6, 0], [inn - 0.1, -90], [inn, 60], [inn + 0.35, -40]]);
    return (
      <g>
        <Paint />
        <Place id="desk" v={v} d={1}>
          <Lost t={t} x={gx} y={822} s={1.9} go={1 - pr(t, inn - 0.5, inn - 0.35)} bag seed={2} look={0.8} feel={t > inn ? 'joy' : 'calm'} />
          {t > inn && (
            <g transform={`translate(${640} 750) rotate(-9)`}>
              <rect x={-64} y={-19} width={128} height={38} rx={7} fill="none" stroke="#e6503f" strokeWidth={5} />
              <Txt x={0} y={10} s={27} c="#e6503f">
                ARRIVED
              </Txt>
            </g>
          )}
          <Bell t={t} x={1010} y={822} s={1.5} look={-0.8} feel={t > inn ? 'joy' : 'calm'} arms={[-236, -92 + st * 0.62, 110, -40]} hold={<Stamp x={-236} y={-46 + st * 0.62} s={0.8} />} ring={inn} />
          <Poof t={t} a={inn} x={650} y={760} r={90} />
        </Place>
        <Dock t={t} />
      </g>
    );
  }
  if (t < C) {
    const v = fly(t, [[B, 1150, 580, 1.15], [C, 1330, 720, 1.36]]),
      w = pr(t, B - 0.1, B + 0.85, lin),
      op = kf(t, [[B - 0.1, 0.9], [B + 0.9, 0.9], [C - 0.1, 0]]);
    return (
      <g>
        <Paint />
        <Place id="corridor" v={v} d={1}>
          <SideDoor which="right" open={Math.max(op, 0.02)}>
            <Lost t={t} x={mix(1300, 1752, w)} y={mix(985, 1030, w)} s={2.1} bag go={1 - pr(t, B + 0.8, B + 0.9)} seed={2} feel="joy" />
          </SideDoor>
          {w < 0.72 && <Lost t={t} x={mix(1300, 1752, w)} y={mix(985, 1030, w)} s={2.1} bag go={1} seed={2} feel="joy" />}
          <Bell t={t} x={1330} y={1010} s={1.25} feel="calm" look={0.8} arms={[-104, -40, 124, -120]} hold={<Key x={124} y={-128} s={0.42} a={-90} bow="plain" />} />
        </Place>
        <Dock t={t} />
        <Flash t={t} a={B} />
      </g>
    );
  }
  if (t < D) {
    const v = knock(fly(t, [[C, 1100, 660, 1.35], [D, 1000, 640, 1.18]]), t, call, 9, 0.8),
      j = pr(t, call + 0.1, call + 0.75, eo);
    return (
      <g>
        <Paint />
        <Place id="desk" v={v} d={1}>
          <Bit t={t < call ? 0 : t * 1.6} x={1260} y={822} s={1.7} k={7} seed={1} feel="shock" a={t > call - 0.5 ? sn(t, 0.09) * 7 : 0} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${1180 - i * 22} ${600 - i * 34}Q1260 ${540 - i * 52} ${1340 + i * 22} ${600 - i * 34}`} stroke="#e6503f" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(sn(t, 0.3, i * 0.2))} />
          ))}
          <Bell t={t} x={930} y={822} s={1.5} look={t > call + 0.2 ? -0.8 : 0.9} feel={t > call + 0.2 ? 'joy' : 'shock'} ring={call + 0.25} arms={[-128, t > call + 0.2 ? -110 : -40, 170, -76]} />
          <Lost t={t} x={mix(100, 560, j)} y={822 - Math.sin(j * Math.PI) * 240} s={1.9} arms={1} feel="joy" seed={2} />
          <Poof t={t} a={call + 0.7} x={560} y={818} r={110} />
        </Place>
        <Dock t={t} />
        <Flash t={t} a={C} />
      </g>
    );
  }
  if (t < E) {
    const v = knock(fly(t, [[D, 960, 540, 1.03], [E, 960, 560, 1.08]]), t, fail, 26),
      g = pr(t, fail, fail + 0.3, back);
    const hop = kf(t, [[e[0], 0], [e[1] - 0.1, 0], [e[1] + 0.25, 1], [e[2] - 0.1, 1], [e[2] + 0.25, 2]]);
    return (
      <g>
        <Paint />
        <Place id="lobby" v={v} d={0.5} />
        <rect width={1920} height={1080} fill="#fffaf0" opacity=".45" />
        <Layer v={v}>
          {[0, 1, 2].map((i) => (
            <Panel key={i} i={i} x={350 + i * 610} on={pr(t, D + i * 0.1, D + 0.5 + i * 0.1, back)} grey={i === 1 ? cl(g, 0, 1.1) : 0}>
              {i === 1 ? <Pic id="corridor" x={-880} y={-420} w={1500} /> : <Pic id="desk" x={i ? -900 : -420} y={-460} w={1500} />}
              {i === 0 && <Bell t={t} x={120} y={150} s={0.9} look={-0.6} ring={e[0]} />}
              {i === 1 && <Bed x={60} y={318} s={1.15} />}
              {i === 2 && <Bit t={t} x={150} y={150} s={1.1} k={7} seed={1} a={sn(t, 0.1) * 5} />}
            </Panel>
          ))}
          <Lost t={t} x={kf(hop, [[0, 260], [1, 1040], [2, 1500]], lin)} y={kf(hop, [[0, 800], [0.5, 560], [1, 890], [1.5, 560], [2, 800]], lin) + g * 70} s={1.55} seed={2} feel={g > 0 ? 'shock' : hop > 0.95 && hop < 1.05 ? 'sleep' : hop > 1.9 ? 'joy' : 'calm'} arms={hop > 1.9 ? 1 : 0} o={g > 0 ? 1 - pr(t, fail + 0.2, fail + 0.6) : 1} />
        </Layer>
        {['ENCODING', 'STORAGE', 'RETRIEVAL'].map((w, i) => (
          <Sign key={w} t={t} a={e[i]} x={350 + i * 610} y={150} s={70} sub={['getting in', 'staying', 'getting out'][i]} c={i === 1 && t > fail ? 'red' : 'green'}>
            {w}
          </Sign>
        ))}
        <Flash t={t} a={D} />
      </g>
    );
  }
  const v = fly(t, [[E, 960, 540, 1.06], [wd(4, 'party'), 960, 520, 1.12], [LE(4) + 0.7, 900, 330, 1.75]]);
  return (
    <g>
      <Paint />
      <Place id="party_blur" v={v} d={0.5} />
      <Layer v={v}>
        {[...Array(7)].map((_, i) => (
          <Folk key={i} t={t} x={110 + i * 290} y={930} s={1.15} k={i + 2} />
        ))}
        <ellipse cx={890} cy={1050} rx={180} ry={18} fill="#4b3a55" opacity=".2" />
        <Kid t={t} id="polite" x={890} y={1050} gh={900} mood="happy2" lx={sn(t, 1.4) > 0 ? 0.9 : -0.9} />
        {[0, 1].map((i) => sweat(t, 812 + i * 158, 205, 9, i))}
        {t > wd(4, 'smiling') && <Shine t={t} x={894} y={300} r={70} n={5} />}
        <Kid t={t} id="hug" x={1390} y={1060} gh={900} mood="happy" flip a={-2 + sn(t, 1.2)} />
      </Layer>
      <Sticker t={t} x={420} y={300} s={1.1} a={-6 + sn(t, 2.7) * 1.4} />
      <Flash t={t} a={E} />
    </g>
  );
};
/** a paper label with a word on it */
const Tab: React.FC<{x: number; y: number; s?: number; k?: number; a?: number; c?: string; ink?: string; children: string}> = ({x, y, s = 60, k = 1, a = 0, c = '#fffaf0', ink = NAVY, children}) => {
  const w = children.length * s * 0.7 + s * 1.1;
  return k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}>
      <rect x={-w / 2} y={-s * 0.78} width={w} height={s * 1.56} rx={s * 0.34} fill={c} stroke={INK} strokeWidth={5} />
      <Txt x={0} y={s * 0.36} s={s} c={ink}>
        {children}
      </Txt>
    </g>
  );
};

/* 5  Everything you see and hear crowds in ... That is sensory memory. */
const CROWD = [...Array(96)].map((_, i) => {
  const row = Math.floor(rnd(i * 2.3) * 7) / 6;
  return {i, k: i === 40 ? 0 : [0, 9, 2, 5, 4, 1, 6, 0, 8, 2, 7, 5, 9][i % 13], x: 960 + (rnd(i * 5.7) - 0.5) * mix(1100, 1980, row), y: mix(866, 1048, row), s: mix(0.72, 1.5, row)};
}).sort((a, b) => a.y - b.y);
const S5: React.FC<T> = ({t}) => {
  const a = L(5) - 0.45,
    wide = wd(5, 'enormous') - 0.35,
    sw = wd(5, 'less') - 0.05,
    gone = wd(5, 'empties') - 0.1,
    sg = wd(5, 'sensory') - 0.12;
  const v = fly(t, [[a, 960, 700, 1.62], [wide, 960, 690, 1.42], [wide + 0.75, 960, 540, 1.02], [sw, 960, 540, 1.04], [gone, 960, 640, 1.08], [gone + 0.55, 960, 790, 1.5], [sg - 0.1, 960, 700, 1.3], [LE(5) + 0.7, 960, 600, 1.14]]);
  const p = pr(t, sw, gone, lin), // one second: the hand goes once round
    ang = p * 360;
  return (
    <g>
      <Paint />
      <Place id="lobby" v={v} d={1}>
        <Kid t={t} id="polite" x={410} y={962} gh={410} mood={t < sw ? 'shock' : t < gone + 0.4 ? 'worry' : 'calm'} lx={0.9} ly={0.2} a={t < sw ? sn(t, 0.5) * 2.5 : 0} />
        {CROWD.map(({i, k, x, y, s}) => {
          const b = a + 0.1 + rnd(i * 1.9) ** 0.8 * (sw - a - 1),
            q = cl((t - b) / 0.95);
          if (q <= 0) return null;
          const X = mix(960, x, q ** 1.4),
            Y = mix(858, y, q ** 1.4) - Math.sin(q * Math.PI) * 90 * rnd(i),
            g = ((Math.atan2(x - 960, 560 - y) * 180) / Math.PI + 360) % 360,
            out = p > 0 ? cl((ang - g) / 16) : 0;
          return out >= 1 ? null : <Bit key={i} t={t} x={X} y={Y - out * 50} s={s * mix(0.35, 1, q) * (1 - out)} k={k} seed={i} feel={p > 0 && ang > g - 50 ? 'shock' : undefined} />;
        })}
        {/* the last one: a pink sock */}
        {t > wide + 0.4 && <Bit t={t} x={1010} y={1000} s={1.7 * (1 - pr(t, sg - 0.55, sg - 0.35, ei))} k={3} seed={5} feel={t < gone ? 'joy' : t < gone + 0.45 ? 'sad' : 'shock'} />}
        <Poof t={t} a={sg - 0.45} x={1010} y={930} r={150} />
      </Place>
      {p > 0 && p < 1 && (
        <g>
          <path d={`M960 560L960 -900A1460 1460 0 ${ang > 180 ? 1 : 0} 1 ${960 + Math.sin((ang * Math.PI) / 180) * 1460} ${560 - Math.cos((ang * Math.PI) / 180) * 1460}Z`} fill="#fffdf2" opacity={0.28 * (1 - p * 0.5)} />
          <g transform={`rotate(${ang} 960 560)`}>
            <path d="M944 640L956 -700H964L976 640Z" fill="#e6503f" stroke={INK} strokeWidth={4} />
          </g>
          <circle cx={960} cy={560} r={30} fill="url(#qDome)" stroke={INK} strokeWidth={6} />
        </g>
      )}
      <Motes t={t} n={22} c="#fff4c4" />
      <Dock t={t} />
      <Sign t={t} a={sg} x={900} y={210} s={104} sub="everything, for less than one second">
        SENSORY MEMORY
      </Sign>
    </g>
  );
};

/* 6  Only what you pay attention to reaches the front desk ... they are gone. */
const LIST: [string, string][] = [['MILK', '#f7f3ea'], ['EGGS', PEACH], ['RICE', MINT], ['SOAP', LILAC], ['TEA', LEMON], ['SALT', SKY], ['MANGO', '#ffc46b']];
const S6: React.FC<T> = ({t}) => {
  const at0 = wd(6, 'attention') - 0.15,
    up = wd(6, 'reaches'),
    sg = wd(6, 'short-term') - 0.15,
    B = wd(6, 'It') - 0.15,
    sev = wd(6, 'seven'),
    push = wd(6, 'guests') + 0.05,
    stop = wd(6, 'Stop'),
    gone = wd(6, 'gone') - 0.05;
  if (t < B) {
    const v = fly(t, [[L(6) - 0.45, 960, 640, 1.16], [at0, 800, 700, 1.3], [up + 0.2, 860, 640, 1.28], [sg, 960, 470, 1.06], [B, 960, 480, 1.1]]);
    const j = pr(t, up - 0.1, up + 0.75, eio),
      on = pr(t, at0, at0 + 0.2),
      gx = mix(640, 900, j),
      gy = mix(1040, 822, j) - Math.sin(j * Math.PI) * 170;
    return (
      <g>
        <Paint />
        <Place id="desk" v={v} d={1}>
          <Bell t={t} x={1210} y={822} s={1.35} look={-0.9} ly={0.3} feel={t > up + 0.7 ? 'joy' : 'calm'} ring={up + 0.75} />
          {on > 0 && <polygon points={`${gx - 40},-60 ${gx + 40},-60 ${gx + 175},${gy + 14} ${gx - 175},${gy + 14}`} fill="#fff3b0" opacity={0.75 * on * (1 - pr(t, sg - 0.3, sg))} />}
          {/* the noise of the lobby stays in front of the desk, and nobody looks at it */}
          {[...Array(17)].map((_, i) => (
            <Bit key={i} t={t} x={90 + i * 112 + rnd(i) * 40 + (Math.abs(90 + i * 112 - 640) < 100 ? 230 : 0)} y={1070 + rnd(i * 4) * 26 + pr(t, sg - 0.4, sg + 0.2) * 300} s={1.25 + rnd(i * 3) * 0.3} k={[2, 9, 0, 6, 1, 5, 8, 4, 7][i % 9]} seed={i} />
          ))}
          <Guest t={t} x={gx} y={gy} s={1.95} c="#f7f3ea" text="MILK" feel={on > 0.5 ? 'joy' : 'calm'} seed={4} bag arms={j > 0 && j < 1 ? 1 : 0} go={j > 0 && j < 1 ? 1 : 0} />
        </Place>
        {on > 0 && t < up + 0.2 && (
          <Tab x={proj(v, 1060, 0)[0]} y={proj(v, 0, 470)[1]} s={92} k={life(t, at0, up + 0.2)} c="#fff6c8">
            ATTENTION
          </Tab>
        )}
        <Dock t={t} />
        <Sign t={t} a={sg} x={860} y={200} s={104} sub="the front desk">
          SHORT-TERM MEMORY
        </Sign>
      </g>
    );
  }
  const v = knock(fly(t, [[B, 1010, 690, 1.22], [sev + 0.2, 1010, 660, 1.12], [push, 1060, 660, 1.14], [push + 0.5, 1240, 720, 1.3], [stop - 0.1, 960, 640, 1.08], [gone - 0.4, 960, 660, 1.16], [LE(6) + 0.7, 960, 650, 1.1]]), t, push + 0.12, 12);
  const sh = pr(t, push - 0.05, push + 0.25, back),
    n = 30 * (1 - pr(t, stop + 0.1, gone - 0.1, lin));
  return (
    <g>
      <Paint />
      <Place id="desk" v={v} d={1}>
        <Bell t={t} x={230} y={822} s={1.3} look={0.9} feel={t < stop ? 'joy' : t < gone ? 'shock' : 'tired'} arms={t > stop - 0.05 && t < gone ? [-30, -58, 30, -58] : undefined} ring={t < stop ? push + 0.2 : -9} />
        {LIST.map(([w, c], i) => {
          const x = 470 + i * 188 + sh * 188,
            born = mix(B + 0.05, sev, i / 6),
            k = popIn(t, born, 0.25),
            last = i === 6,
            f = last ? pr(t, push + 0.1, push + 0.95, lin) : 0,
            die = pr(t, gone - 0.35 + rnd(i) * 0.4, gone + 0.1 + rnd(i) * 0.4),
            fade = pr(t, stop + 0.5 + i * 0.12, gone - 0.5, lin);
          return (
            <g key={w}>
              <Guest t={t} x={x + f * 170} y={822 - Math.sin(Math.min(1, f * 2) * Math.PI) * 60 + f * f * 620} a={f * 200} s={1.62 * k * (1 - die * 0.25)} c={c} text={w} feel={last && t > push ? 'shock' : t < stop ? 'joy' : t < gone - 0.6 ? 'sad' : 'tired'} seed={i + 20} ink={1 - fade} o={(1 - die) * mix(1, 0.55, fade)} arms={f > 0 ? 1 : 0} />
              {t < push - 0.1 && k > 0 && (
                <g transform={`translate(${x} 590) scale(${k})`}>
                  <circle r={42} fill="#fffaf0" stroke={INK} strokeWidth={5} />
                  <Txt x={0} y={20} s={56} c="#c2402f">
                    {i + 1}
                  </Txt>
                </g>
              )}
            </g>
          );
        })}
        {t > push - 0.3 && <Guest t={t} x={470} y={mix(300, 822, pr(t, push - 0.3, push, ei))} s={1.62} c={CORAL} text="A KITE" feel={t < stop + 0.4 ? 'joy' : t < gone - 0.6 ? 'sad' : 'tired'} seed={33} arms={t < push + 0.3 ? 1 : 0} ink={1 - pr(t, stop + 0.6, gone - 0.4, lin)} o={1 - pr(t, gone, gone + 0.35)} />}
        {t > gone && LIST.map((_, i) => <Poof key={i} t={t} a={gone - 0.1 + rnd(i) * 0.35} x={470 + i * 188} y={740} r={95} seed={i} />)}
      </Place>
      <Say t={t} a={B + 0.2} b={stop - 0.05} x={400} y={300} tx={-90} ty={190} s={50}>
        Milk, eggs, rice, soap…
      </Say>
      <Say t={t} a={stop + 0.05} b={gone + 0.1} x={330} y={330} tx={-40} ty={170} s={70}>
        …
      </Say>
      {t > stop + 0.05 && <Timer t={t} x={960} y={250} s={1.35 * life(t, stop + 0.05)} n={n} />}
      <Dock t={t} />
      <Flash t={t} a={B} d={0.18} />
    </g>
  );
};

/* 7  She is not there, so he goes up ... has the best suite. */
const S7: React.FC<T> = ({t}) => {
  const B = wd(7, 'so') - 0.1,
    sg = wd(7, 'long-term') - 0.15,
    C = wd(7, 'The') - 0.12,
    stay = wd(7, 'some') - 0.1,
    D = wd(7, 'An') - 0.12,
    op = wd(7, 'biscuit') - 0.2;
  if (t < B) {
    const v = fly(t, [[L(7) - 0.45, 900, 620, 1.12], [B, 960, 600, 1.22]]);
    return (
      <g>
        <Paint />
        <Place id="desk" v={v} d={1}>
          <Bell t={t} x={1230} y={822} s={1.5} look={-0.9} feel="sad" arms={[-150, -110, 150, -110]} />
        </Place>
        <Layer v={v}>
          <Kid t={t} id="seek" x={mix(500, 720, pr(t, L(7) - 0.4, B, eo))} y={1180} gh={900} mood="worry" lx={sn(t, 0.9) > 0 ? 0.9 : -0.6} a={sn(t, 0.8) * 2} />
        </Layer>
        <Dock t={t} />
      </g>
    );
  }
  if (t < C) {
    const go = kf(t, [[B, 0], [B + 0.45, 0.12], [C, 13]], (x) => x * x),
      fl = Math.floor(go);
    const v = knock(fly(t, [[B, 960, 560, 1.12], [sg, 960, 520, 1.0], [C, 960, 520, 1.04]]), t, B + 0.4, 10, 1.6);
    return (
      <g>
        <Paint />
        <Layer v={v}>
          {[-1, 0, 1, 2].map((k) => {
            const y = 40 + (go - fl - k) * 820;
            return (
              <g key={k + fl}>
                <Pic id="corridor" x={-160} y={y} w={2240} />
                <rect x={-200} y={y - 40} width={2320} height={74} fill="url(#qBrassH)" stroke={INK} strokeWidth={6} />
                <rect x={-200} y={y + 34} width={2320} height={22} fill="#4b3a55" opacity=".25" />
                <Txt x={300} y={y + 16} s={48} c={INK}>
                  {`FLOOR ${fl + k + 1}`}
                </Txt>
              </g>
            );
          })}
          <rect x={620} y={-300} width={680} height={1800} fill="#fff" opacity=".3" />
          {[-1, 1].map((d) => (
            <rect key={d} x={960 + d * 366 - 14} y={-300} width={28} height={1800} fill="url(#qBrassH)" stroke={INK} strokeWidth={4} />
          ))}
          {go > 2 && [...Array(16)].map((_, i) => <rect key={i} x={rnd(i) * 1920} y={((rnd(i * 3) + t * 2.6) % 1) * 1500 - 300} width={7} height={190} rx={3} fill="#fff" opacity={0.7} />)}
          <Lift t={t} x={960} y={1010} s={1.16} shut={1 - pr(t, B - 0.2, B)} floor={String(Math.min(99, 1 + Math.floor(go * 3)))}>
            <Kid t={t} id="polite" x={0} y={-14} gh={500} mood={t > B + 0.5 ? 'shock' : 'calm'} ly={-0.8} />
          </Lift>
        </Layer>
        <Dock t={t} />
        <Sign t={t} a={sg} x={860} y={180} s={104} sub="room for almost everything">
          LONG-TERM MEMORY
        </Sign>
        <Flash t={t} a={B} />
      </g>
    );
  }
  if (t < D) {
    const v = fly(t, [[C, 960, 540, 1.02], [stay - 0.1, 960, 500, 1.55], [stay + 0.3, 960, 660, 1.36], [D, 960, 680, 1.44]]);
    const old: [number, number, number, number, string][] = [[620, 1010, 1.9, 7, PEACH], [960, 960, 1.6, 8, LILAC], [1290, 1015, 1.95, 9, MINT]];
    return (
      <g>
        <Paint />
        <Place id="corridor" v={v} d={1}>
          {t < stay + 0.2 &&
            [...Array(14)].map((_, i) => {
              const q = (i / 14 + (t - C) * 0.12) % 1,
                k = q ** 2.2;
              return <Guest key={i} t={t} x={960 + (i % 2 ? 1 : -1) * mix(14, 560, k)} y={mix(556, 1060, k)} s={mix(0.1, 1.7, k)} c={[PEACH, SKY, MINT, LEMON, LILAC, CORAL][i % 6]} text={['7 × 8', 'HOW TO|SWIM', 'PI', 'ONE|JOKE', 'CYCLING', 'MY FIRST|SCHOOL'][i % 6]} feel={i % 3 ? 'joy' : 'calm'} go={1} seed={i} bag o={1 - pr(t, stay, stay + 0.2)} />;
            })}
          {t > stay &&
            old.map(([x, y, s, sd, c], i) => (
              <g key={i}>
                <Guest t={t} x={x} y={y} s={s * popIn(t, stay + i * 0.12)} c={c} beard cap={i === 1} feel={i === 1 ? 'joy' : t > stay + 0.9 ? 'joy' : 'sleep'} seed={sd} wave={i === 1} />
                <path d={`M${x + s * 54} ${y - 34 * s}V${y}`} stroke="#8a4d22" strokeWidth={9} strokeLinecap="round" opacity={popIn(t, stay + i * 0.12) > 0.9 && i !== 1 ? 1 : 0} />
              </g>
            ))}
        </Place>
        <Say t={t} a={wd(7, 'stay') - 0.1} b={D} x={960} y={250} tx={0} ty={300} s={56}>
          Here since nursery school!
        </Say>
        <Motes t={t} n={18} c="#fff4c4" />
        <Dock t={t} />
        <Flash t={t} a={C} />
      </g>
    );
  }
  const v = knock(fly(t, [[D, 960, 540, 1.0], [op, 960, 540, 1.05], [op + 0.7, 960, 560, 1.22], [wd(7, 'best'), 960, 560, 1.1], [LE(7) + 0.7, 960, 540, 1.18]]), t, op, 12);
  const o = pr(t, op, op + 0.45, eo);
  return (
    <g>
      <Paint />
      <Layer v={v}>
        <rect x={-200} y={-200} width={2320} height={1100} fill="#ffe9b8" />
        {[...Array(13)].map((_, i) => (
          <rect key={i} x={-160 + i * 180} y={-200} width={90} height={1100} fill="#ffdf9c" />
        ))}
        <Rays x={960} y={520} c="#fff6d0" o={0.9} a={t * 14} n={16} />
        <rect x={-200} y={880} width={2320} height={400} fill="#d8503f" />
        <path d="M-200 880H2120M-200 900H2120" stroke={INK} strokeWidth={5} />
        <ellipse cx={960} cy={960} rx={520} ry={86} fill="url(#qBrass)" stroke={INK} strokeWidth={6} />
        <ellipse cx={960} cy={944} rx={490} ry={70} fill="#fff4cf" stroke={INK} strokeWidth={4} />
        {[...Array(18)].map((_, i) => {
          const g = (i / 18) * Math.PI * 2;
          return <circle key={i} cx={960 + Math.cos(g) * 506} cy={956 + Math.sin(g) * 78} r={11} fill={(i + Math.floor(t * 5)) % 2 ? '#fff' : '#ffd45c'} stroke={INK} strokeWidth={3} />;
        })}
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${960 + d * 470} 950)`} stroke={INK} strokeWidth={5}>
            <path d="M0 0V-150" strokeWidth={14} />
            <path d="M-54 -150H54L40 -190H-40Z" fill="url(#qSilver)" />
            <ellipse cx={0} cy={-190} rx={62} ry={12} fill="#fff" />
            <path d="M-46 -194Q-40 -262 0 -262Q40 -262 46 -194Z" fill="url(#qSilver)" transform={`translate(0 ${-Math.abs(sn(t, 1.07, d * 0.1)) * 26})`} />
          </g>
        ))}
        <Biscuit t={t} x={960} y={948} s={1.55} />
        {[...Array(9)].map((_, i) => {
          const q = (t * 0.5 + rnd(i * 3)) % 1;
          return <Note key={i} x={960 + (i % 2 ? 1 : -1) * (280 + rnd(i) * 420)} y={820 - q * 640} s={1 + rnd(i * 2) * 0.7} a={sn(t, 0.9, rnd(i)) * 22} c={['#e6503f', '#2f8f62', '#4a8fd0'][i % 3]} o={Math.sin(q * Math.PI)} />;
        })}
        {/* two golden doors, and only the best suite has them */}
        {o < 1 &&
          [-1, 1].map((d) => (
            <g key={d} transform={`translate(${960 + d * 1180} 0) scale(${d * (1 - o * 0.92)} 1)`} strokeLinejoin="round">
              <rect x={-1180} y={-200} width={1180} height={1480} fill="url(#qBrassH)" stroke={INK} strokeWidth={8} />
              {[[40, 700], [780, 460]].map(([y, h], i) => (
                <rect key={i} x={-1090} y={y} width={620} height={h - 60} rx={14} fill="none" stroke="#9b6a1c" strokeWidth={10} />
              ))}
              <circle cx={-1110} cy={600} r={34} fill="url(#qDome)" stroke={INK} strokeWidth={6} />
            </g>
          ))}
        {o < 0.3 && (
          <g opacity={1 - o * 3.3}>
            <rect x={650} y={250} width={620} height={150} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={6} />
            <Txt x={960} y={350} s={78} c={NAVY}>
              BEST SUITE
            </Txt>
          </g>
        )}
        {t > wd(7, 'has') && <Kid t={t} id="polite" x={mix(-260, 250, pr(t, wd(7, 'has'), wd(7, 'has') + 0.4, back))} y={1330} gh={950} mood="shock" lx={0.9} />}
      </Layer>
      <Dock t={t} />
      <Flash t={t} a={D} d={0.2} />
    </g>
  );
};

/* 8  Psychologists call this the stage model ... two minutes left. */
const Bend: React.FC<T & {a: number; x: number; y0: number; y1: number; c: string}> = ({t, a, x, y0, y1, c}) => {
  const p = pr(t, a, a + 0.45, eio);
  if (p <= 0) return null;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[[INK, 44], [c, 30]].map(([q, w]) => (
        <g key={w} stroke={q as string} strokeWidth={w as number}>
          <path d={`M${x} ${y0}Q${x + 150} ${(y0 + y1) / 2} ${x + 26} ${y1}`} pathLength={1} strokeDasharray={`${p} 2`} />
          {p > 0.85 && <path d={`M${x + 84} ${y1 - 8}L${x + 14} ${y1 - 6}L${x + 44} ${y1 + 62}`} />}
        </g>
      ))}
    </g>
  );
};
/** the hotel cut open. 940 wide, 1000 tall, its middle at 0, 0; card = 1 shows that it is only cardboard */
const House: React.FC<T & {a: number; card?: number; lift?: number}> = ({t, a, card = 0, lift = 0}) => {
  const rooms: [string, string, number, number][] = [['corridor', 'LONG-TERM', -470, -250], ['desk', 'SHORT-TERM', -470, -236], ['lobby', 'SENSORY', -470, -300]];
  return (
    <g strokeLinejoin="round">
      {card > 0 && <path d="M-470 -350L-420 -400H520V440L470 500Z" fill="#b98a50" stroke={INK} strokeWidth={6} />}
      <path d="M-520 -330L0 -500L520 -330Z" fill={card ? 'url(#qCard)' : 'url(#qGreen)'} stroke={INK} strokeWidth={8} />
      <rect x={-490} y={-336} width={980} height={842} fill={card ? 'url(#qCard)' : 'url(#qBrass)'} stroke={INK} strokeWidth={8} />
      <Txt x={0} y={-372} s={56} c={card ? INK : '#fffaf0'}>
        HOTEL MEMORY
      </Txt>
      {rooms.map(([id, w, px, py], i) => {
        const y = -318 + i * 272,
          k = pr(t, a + (2 - i) * 0.16, a + 0.4 + (2 - i) * 0.16, back);
        return (
          <g key={id} transform={`translate(0 ${y})`}>
            <clipPath id={'hs' + id}>
              <rect x={-470} width={940} height={260} rx={8} />
            </clipPath>
            <g clipPath={`url(#hs${id})`}>
              <Pic id={id} x={px} y={py + 0} w={940} />
              {i === 0 && [0, 1, 2].map((j) => <Guest key={j} t={t} x={-120 + j * 130} y={250} s={0.9} c={[PEACH, LILAC, MINT][j]} text={['PI', '7 × 8', 'ONE|JOKE'][j]} seed={j} feel="joy" />)}
              {i === 1 && <Bell t={t} x={120} y={168} s={0.62} />}
              {i === 2 && [...Array(9)].map((_, j) => <Bit key={j} t={t} x={((j * 116 + t * 90) % 1040) - 520} y={252} s={0.8} k={j} seed={j} />)}
            </g>
            <rect x={-470} width={940} height={260} rx={8} fill="none" stroke={INK} strokeWidth={6} />
            <g transform={`translate(-300 46) scale(${k})`}>
              <rect x={-150} y={-32} width={300} height={64} rx={14} fill="url(#qGreen)" stroke={INK} strokeWidth={5} />
              <Txt x={0} y={15} s={42}>
                {w}
              </Txt>
            </g>
          </g>
        );
      })}
      {/* its lift, on a string */}
      <g transform={`translate(400 ${mix(0, 640, lift)}) rotate(${lift * 14})`}>
        <path d={`M0 -70V${-330 - lift * 640}`} stroke="#fff" strokeWidth={6} opacity={lift < 0.05 ? 1 : 0} />
        <rect x={-52} y={-70} width={104} height={150} rx={8} fill="url(#qBrassH)" stroke={INK} strokeWidth={6} />
        <path d="M-26 -60V70M0 -60V70M26 -60V70" stroke={INK} strokeWidth={4} />
      </g>
    </g>
  );
};
const S8: React.FC<T> = ({t}) => {
  const sg = wd(8, 'stage') - 0.12,
    B = wd(8, 'It') - 0.1,
    br = wd(8, 'real') - 0.05,
    fall = wd(8, 'no') - 0.1,
    C = wd(8, 'he') + 0.05,
    two = T2 - 0.12;
  if (t < C) {
    const v = knock(fly(t, [[L(8) - 0.45, 620, 760, 1.5], [wd(8, 'this'), 640, 430, 1.42], [sg, 960, 540, 1.0], [B, 960, 540, 1.0], [B + 0.7, 960, 540, 1.0], [C, 960, 530, 1.06]]), t, fall + 0.35, 16);
    const m = pr(t, B, B + 0.65, eio),
      lf = kf(t, [[fall, 0], [fall + 0.38, 1]], (x) => x * x);
    return (
      <g>
        <Paint />
        {m < 1 && (
          <g>
            <rect width={1920} height={1080} fill="#d9f0e4" />
            <Clouds t={t} y={200} n={5} c="#ffffff" o={0.8} />
          </g>
        )}
        <g opacity={m}>
          <Place id="terrace" v={v} d={0.7} />
        </g>
        <Layer v={v}>
          {m > 0 && (
            <g opacity={m}>
              <ellipse cx={560} cy={1010} rx={420} ry={26} fill="#4b3a55" opacity=".2" />
              <path d="M200 846H920L890 900H230Z" fill="#e59a52" stroke={INK} strokeWidth={6} />
              <path d="M262 900L240 1040M858 900L880 1040" stroke={INK} strokeWidth={26} />
              <path d="M262 900L240 1040M858 900L880 1040" stroke="#c97a34" strokeWidth={14} />
              <ellipse cx={1400} cy={1016} rx={170} ry={18} fill="#4b3a55" opacity=".2" />
              <Kid t={t} id="polite" x={mix(2300, 1400, pr(t, B + 0.1, B + 0.7, back))} y={1016} gh={820} mood={t > fall + 0.2 ? 'shock' : t > br ? 'calm' : 'happy2'} lx={-0.9} ly={t > br && t < fall ? -0.6 : 0.3} />
            </g>
          )}
          <g transform={`translate(${mix(500, 560, m)} ${mix(545, 545, m)}) scale(${mix(0.98, 0.6, m)}) rotate(${m * -1.5})`}>
            <House t={t} a={L(8)} card={m} lift={lf} />
          </g>
          {m <= 0 && (
            <g>
              <Bend t={t} a={wd(8, 'this')} x={1010} y0={910} y1={640} c="#ffd45c" />
              <Bend t={t} a={wd(8, 'this') + 0.35} x={1010} y0={620} y1={370} c="#7fd3a5" />
              <Txt x={1130} y={800} s={58} c={NAVY} anchor="start" o={pr(t, wd(8, 'this') + 0.2, wd(8, 'this') + 0.4)}>
                ATTENTION
              </Txt>
              <g opacity={pr(t, wd(8, 'this') + 0.55, wd(8, 'this') + 0.8)}>
                <Txt x={1130} y={490} s={58} c={NAVY} anchor="start">
                  ELABORATIVE
                </Txt>
                <Txt x={1130} y={556} s={58} c={NAVY} anchor="start">
                  REHEARSAL
                </Txt>
              </g>
            </g>
          )}
          {t > br - 0.2 && (
            <g opacity={1}>
              <g transform={`translate(1060 250) scale(${life(t, br - 0.15)})`}>
                <Brain t={t} x={0} y={0} s={1.15} feel={t > fall ? 'joy' : 'calm'} />
              </g>
            </g>
          )}
          {t > fall + 0.35 && (
            <g transform={`translate(790 960) scale(${popIn(t, fall + 0.35)}) rotate(-5)`}>
              <rect x={-190} y={-44} width={380} height={88} rx={14} fill="#e6503f" stroke={INK} strokeWidth={6} />
              <Txt x={0} y={17} s={46}>
                OUT OF ORDER
              </Txt>
            </g>
          )}
        </Layer>
        <Poof t={t} a={fall + 0.36} x={790} y={960} r={130} />
        <Sign t={t} a={sg} b={B + 0.2} x={1450} y={160} s={84} sub="Atkinson and Shiffrin, 1968">
          STAGE MODEL
        </Sign>
      </g>
    );
  }
  const v = knock(fly(t, [[C, 960, 560, 1.1], [two, 960, 560, 1.2], [LE(8) + 0.7, 960, 600, 1.3]]), t, two + 0.1, 18);
  return (
    <g>
      <Paint />
      <Place id="corridor" v={v} d={1} />
      <Rays x={960} y={440} c="#ffd98a" o={0.55} a={t * 22} n={14} r={1500} />
      <Watch t={t} x={960} y={430} s={3 * popIn(t, C, 0.4) * (1 + 0.05 * Math.exp(-Math.max(0, t - two) * 5) * (t > two ? 1 : 0))} left={left(t)} feel={t > two ? 'shock' : 'sad'} />
      <Layer v={v}>
        <Kid t={t} id="seek" x={mix(180, 560, pr(t, C, LE(8) + 0.6, lin))} y={1130 - Math.abs(Math.sin(t * 9)) * 16} gh={760} mood="worry" lx={0.8} a={Math.sin(t * 9) * 2.4} />
      </Layer>
      <Flash t={t} a={C} />
    </g>
  );
};

/* 9  First suspect: time ... it has a hole in it. */
/** the wall of a police line-up, in a very polite hotel */
const LineUp: React.FC<T & {on: number; dark?: boolean}> = ({t, on, dark = true}) => (
  <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={2520} height={1180} fill="#fdf1dc" />
    {[...Array(8)].map((_, i) => (
      <g key={i}>
        <path d={`M-300 ${760 - i * 120}H2220`} stroke="#dcc6a4" strokeWidth={i % 2 ? 4 : 8} />
        {[60].map((x) => (
          <Txt key={x} x={x} y={750 - i * 120} s={38} c="#b79a70">
            {String(100 + i * 10)}
          </Txt>
        ))}
      </g>
    ))}
    <rect x={-300} y={862} width={2520} height={30} fill="url(#qBrassH)" stroke={INK} strokeWidth={4} />
    <rect x={-300} y={892} width={2520} height={500} fill="#e9d3b0" />
    <path d="M-300 960H2220" stroke="#d6bc92" strokeWidth={5} />
    {[420, 960, 1500].map((x, i) => (
      <g key={x}>
        {i === on && <polygon points={`${x - 70},-300 ${x + 70},-300 ${x + 270},960 ${x - 270},960`} fill="#fffbe0" opacity={0.8} />}
        <ellipse cx={x} cy={964} rx={225} ry={34} fill={i === on ? '#fffdf0' : '#d9c09a'} stroke={INK} strokeWidth={5} />
        <rect x={x - 100} y={990} width={200} height={66} rx={12} fill="url(#qGreen)" stroke={INK} strokeWidth={5} />
        <Txt x={x} y={1040} s={48}>
          {`No. ${i + 1}`}
        </Txt>
        {dark && i !== on && (
          <g transform={`translate(${x} 958)`} opacity=".85">
            {i === 1 ? [-92, 0, 92].map((q, j) => <path key={q} d="M-41 -20V-88L-21 -112H21L41 -88V-20ZM-14 -20V0M14 -20V0" transform={`translate(${q} ${sn(t, 1.9, j * 0.3) * 3}) scale(1.5)`} fill="#8f8296" stroke="#6d6176" strokeWidth={5} />) : i === 0 ? (
              <path d="M-90 0V-40H-70Q-76 -150 -20 -230Q-76 -300 -74 -390H-130Q-90 -420 -76 -420Q-74 -520 0 -510Q74 -520 76 -420Q90 -420 130 -390H74Q76 -300 20 -230Q76 -150 70 -40H90V0Z" fill="#8f8296" stroke="#6d6176" strokeWidth={8} />
            ) : (
              <g fill="#8f8296" stroke="#6d6176" strokeWidth={8}>
                <path d="M-120 0V-470H120V0Z" />
                <circle cx={78} cy={-210} r={15} fill="#fdf1dc" />
              </g>
            )}
            <Txt x={0} y={i === 1 ? -70 : i ? -290 : -330} s={120} c="#fdf1dc">
              ?
            </Txt>
          </g>
        )}
      </g>
    ))}
  </g>
);
const S9: React.FC<T> = ({t}) => {
  const tm = wd(9, 'time') - 0.15,
    B = wd(9, 'Perhaps') - 0.15,
    fade = wd(9, 'fades') - 0.1,
    C = wd(9, 'That') - 0.15,
    sg = wd(9, 'trace') - 0.12,
    old = wd(9, 'oldest') - 0.1,
    D = wd(9, 'and') - 0.15,
    hole = wd(9, 'hole') - 0.05;
  if (t >= B && t < C) {
    const v = fly(t, [[B, 960, 560, 1.04], [fade, 980, 560, 1.1], [C, 990, 570, 1.2]]);
    const q = pr(t, fade - 0.2, wd(9, 'sun') + 0.5, lin);
    return (
      <g>
        <Paint />
        <Place id="terrace" v={v} d={0.6} />
        <Layer v={v}>
          <g transform={`translate(${440} ${mix(100, 300, pr(t, B, fade, eo))})`}>
            <Glow x={0} y={0} r={620} c="#fff0a0" o={0.6 + 0.4 * q} />
            <g transform={`rotate(${t * 12})`}>
              {[...Array(14)].map((_, i) => (
                <path key={i} d="M-22 -150L0 -230L22 -150Z" fill="#ffb93a" stroke={INK} strokeWidth={5} strokeLinejoin="round" transform={`rotate(${(i * 360) / 14})`} />
              ))}
            </g>
            <circle r={132} fill="#ffd84e" stroke={INK} strokeWidth={6} />
            <Eyes t={t} feel="joy" g={42} r={24} seed={3} />
          </g>
          <polygon points="470,300 560,230 1480,1010 760,1010" fill="#fff6c0" opacity={0.55 * q} />
          <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M760 960H1500L1580 1060H680Z" fill="#fff" />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M${800 + i * 190} 960H${880 + i * 190}L${850 + i * 236} 1060H${740 + i * 236}Z`} fill="#ff9c8a" strokeWidth={3} />
            ))}
          </g>
          <Guest t={t} x={1110} y={990} s={4} c={q > 0 ? `rgb(${mix(143, 250, q)} ${mix(208, 248, q)} ${mix(242, 244, q)})` : SKY} text="OLD PHONE|NUMBER" feel={q < 0.25 ? 'calm' : q < 0.65 ? 'shock' : 'tired'} seed={11} ink={1 - q * 0.93} o={1 - q * 0.42} look={-0.7} ly={-0.4} />
          {q > 0.15 &&
            [...Array(12)].map((_, i) => {
              const k = (t * 0.6 + rnd(i)) % 1;
              return (
                <Txt key={i} x={1000 + rnd(i * 2) * 260 + k * 60} y={830 - k * 330} s={40 + rnd(i * 5) * 26} c="#3c7ca0" o={Math.sin(k * Math.PI) * 0.75 * (1 - q * 0.4)}>
                  {'98107436520'[i % 11]}
                </Txt>
              );
            })}
        </Layer>
        <Dock t={t} />
        <Flash t={t} a={B} />
      </g>
    );
  }
  if (t < B) {
    const v = knock(fly(t, [[L(9) - 0.45, 1100, 560, 1.04], [tm - 0.1, 960, 560, 1.0], [tm + 0.4, 560, 640, 1.34], [B, 540, 640, 1.42]]), t, tm + 0.1, 12);
    return (
      <g>
        <Paint />
        <Layer v={v}>
          <LineUp t={t} on={t > tm ? 0 : -1} />
          {t > tm && <Hourglass t={t} x={420} y={962} s={1.55} feel={t > tm + 0.45 ? 'shock' : 'sly'} look={0.7} />}
        </Layer>
        <Dock t={t} />
        <Tab x={1200} y={330} s={130} k={popIn(t, tm)} c="#ffe07a" a={-3}>
          TIME
        </Tab>
      </g>
    );
  }
  if (t < D) {
    const v = fly(t, [[C, 700, 600, 1.12], [sg, 860, 520, 1.0], [old, 860, 540, 1.03], [old + 0.7, 860, 590, 1.08], [D, 860, 590, 1.12]]);
    return (
      <g>
        <Paint />
        <Layer v={v}>
          <LineUp t={t} on={0} />
          <Hourglass t={t} x={420} y={962} s={1.55} feel={t > old ? 'joy' : 'sad'} look={0.7} q={0.6} />
          {t > old && (
            <g transform={`translate(420 ${962 - 1.55 * 176}) scale(${1.55 * popIn(t, old)})`} strokeLinejoin="round">
              <path d="M-38 0Q-60 70 -14 116Q0 134 14 116Q60 70 38 0Q20 16 0 8Q-20 16 -38 0Z" fill="#fff" stroke={INK} strokeWidth={4} />
              <path d="M-16 24Q-20 70 -4 104M14 24Q18 66 6 100" stroke="#b9c3cf" strokeWidth={4} fill="none" />
            </g>
          )}
          <ellipse cx={1235} cy={1040} rx={190} ry={18} fill="#4b3a55" opacity=".2" />
          <Kid t={t} id="polite" x={1235} y={1040} gh={800} mood={t > old ? 'shock' : 'calm'} lx={-0.9} />
        </Layer>
        <Dock t={t} />
        <Sign t={t} a={sg} x={720} y={180} s={104} sub="unused memories fade with time">
          TRACE DECAY
        </Sign>
        <Flash t={t} a={C} />
      </g>
    );
  }
  const v = fly(t, [[D, 960, 540, 1.0], [hole, 1000, 560, 1.1], [LE(9) + 0.1, 1100, 600, 1.45], [LE(9) + 0.8, 1130, 632, 2.1]]);
  const h = pr(t, hole, hole + 0.3, back);
  return (
    <g>
      <Paint />
      <Layer v={v} d={0.4}>
        <LineUp t={t} on={0} dark={false} />
      </Layer>
      <rect width={1920} height={1080} fill="#fff" opacity=".35" />
      <Layer v={v}>
        <File_ t={t} x={960} y={mix(1500, 540, pr(t, D, D + 0.45, back))} s={1.7} a={-3} hole={0}>
          <g transform="translate(-140 -20)">
            <rect x={-96} y={-126} width={192} height={236} fill="#cfeadb" stroke={INK} strokeWidth={4} />
            <Hourglass t={t} x={0} y={96} s={0.56} feel={t > hole ? 'shock' : 'joy'} look={0.8} />
            <Txt x={0} y={152} s={30} c={NAVY}>
              TIME
            </Txt>
          </g>
          <g transform="translate(120 -146) rotate(4)">
            <rect x={-118} y={-22} width={236} height={44} rx={8} fill="none" stroke="#c2402f" strokeWidth={5} />
            <Txt x={0} y={11} s={30} c="#c2402f">
              TRACE DECAY
            </Txt>
          </g>
          {h > 0 && (
            <g transform={`translate(120 70) scale(${h})`}>
              <circle r={96} fill="#bcd6f7" stroke={INK} strokeWidth={6} />
              <path d="M-92 26A96 96 0 0 0 92 26Q0 60 -92 26Z" fill="#eaf4ff" />
              <path d="M-96 0A96 96 0 0 1 96 0" stroke="#8d6a3c" strokeWidth={9} fill="none" opacity=".5" />
            </g>
          )}
        </File_>
        {h > 0 && <g transform={`translate(${1170 + (t - hole) * 260} ${680 - 320 * (t - hole) + 1500 * (t - hole) ** 2}) rotate(${(t - hole) * 400}) scale(1.7)`}>
          <circle r={92} fill="#fffdf4" stroke={INK} strokeWidth={5} />
          <rect x={-60} y={-24} width={120} height={12} rx={6} fill="#c8d2dc" />
          <rect x={-60} y={14} width={90} height={12} rx={6} fill="#c8d2dc" />
        </g>}
      </Layer>
      <Dock t={t} />
      <Flash t={t} a={D} />
    </g>
  );
};

/* 10  People who learn something and then sleep forget less ... */
const S10: React.FC<T> = ({t}) => {
  const lea = wd(10, 'learn') - 0.1,
    slp = wd(10, 'sleep') - 0.1,
    less = wd(10, 'less') - 0.1,
    awk = wd(10, 'awake') - 0.15,
    B = wd(10, 'Nobody') - 0.15,
    C = wd(10, 'so') - 0.12,
    who = wd(10, 'whole') - 0.1;
  if (t < B) {
    const v = fly(t, [[L(10) - 0.4, 960, 540, 1.0], [slp, 940, 545, 1.02], [awk, 985, 545, 1.03], [B, 960, 540, 1.0]]);
    const C6 = [PEACH, MINT, LEMON, LILAC, CORAL, SKY, '#ffc46b', '#f7f3ea'];
    return (
      <g>
        <Paint />
        <clipPath id="nl">
          <rect x={-300} y={-300} width={1252} height={1700} />
        </clipPath>
        <clipPath id="nr">
          <rect x={968} y={-300} width={1300} height={1700} />
        </clipPath>
        <Layer v={v}>
          <g clipPath="url(#nl)">
            <Pic id="corridor" x={-480} y={-70} w={2000} />
            <rect x={-300} y={-300} width={1300} height={1700} fill="#8fb3ff" opacity={mix(0, 0.42, pr(t, slp, slp + 0.4))} />
            <g transform={`translate(160 ${mix(-200, 290, pr(t, slp, slp + 0.5, back))})`}>
              <Glow x={0} y={0} r={230} c="#fffbe0" />
              <path d="M30 -84A88 88 0 1 0 84 40A70 70 0 1 1 30 -84Z" fill="#fff3b0" stroke={INK} strokeWidth={5} />
            </g>
            {C6.map((c, i) => {
              const x = 170 + (i % 4) * 226,
                y = i < 4 ? 690 : 930,
                bed = popIn(t, slp + (i % 4) * 0.05),
                bye = i === 2 || i === 5,
                q = bye ? pr(t, less + 0.2 + i * 0.1, less + 1.8 + i * 0.1, lin) : 0,
                k = popIn(t, lea + i * 0.05);
              return (
                <g key={i}>
                  {bed > 0 && q <= 0 && (
                    <Bed x={x + 10} y={y} s={0.74 * bed} c={c}>
                      <g transform="translate(-76 -16) rotate(-82) scale(.72)">
                        <Guest t={t} x={0} y={60} s={1} c={c} text="" feel="sleep" seed={i} />
                      </g>
                    </Bed>
                  )}
                  {bed > 0 && q > 0 && <Bed x={x + 10} y={y} s={0.74} c={c} />}
                  {(bed <= 0 || q > 0) && <Guest t={t} x={x - q * 1200} y={y + 12} s={1.2 * k} c={c} feel={q > 0 ? 'tired' : 'joy'} go={q > 0 ? 1 : 0} seed={i} bag flip={q > 0} />}
                </g>
              );
            })}
          </g>
          <g clipPath="url(#nr)">
            <Pic id="corridor" x={440} y={-70} w={2000} />
            <rect x={960} y={-300} width={1300} height={1700} fill="#fff2a8" opacity={0.35} />
            {C6.map((c, i) => {
              const x = 1090 + (i % 4) * 226,
                y = i < 4 ? 690 : 930,
                bye = i !== 1 && i !== 6 && i !== 4,
                q = bye ? pr(t, less + 0.3 + rnd(i * 3) * 1.1, less + 1.9 + rnd(i * 3) * 1.1, lin) : 0,
                k = popIn(t, lea + 0.2 + i * 0.05);
              return <Guest key={i} t={t} x={x + q * 1200} y={y + 12} s={1.2 * k} c={c} feel={q > 0 ? 'joy' : t > slp ? (i % 2 ? 'shock' : 'tired') : 'joy'} go={q > 0 ? 1 : 0} seed={i} bag wave={q > 0} />;
            })}
          </g>
          <rect x={952} y={-300} width={16} height={1700} fill="url(#qBrassH)" stroke={INK} strokeWidth={4} />
        </Layer>
        <Tab x={500} y={128} s={76} k={popIn(t, slp)} c="#dfe9ff">
          SLEEP
        </Tab>
        <Tab x={1370} y={128} s={76} k={popIn(t, slp + 0.9)} c="#ffe07a">
          STAY AWAKE
        </Tab>
        <Tab x={400} y={960} s={54} k={popIn(t, less + 0.1)}>
          forget less
        </Tab>
        <Tab x={1520} y={960} s={54} k={popIn(t, awk)}>
          forget more
        </Tab>
        {t > less && (
          <Tab x={960} y={1036} s={34} k={popIn(t, less)}>
            a sketch, not measured numbers
          </Tab>
        )}
      </g>
    );
  }
  if (t < C) {
    const v = fly(t, [[B, 860, 600, 1.16], [C, 900, 640, 1.42]]);
    return (
      <g>
        <Paint />
        <Place id="desk" v={v} d={1}>
          <Snorer t={t} x={830} y={776} s={1.35} />
          <Bell t={t} x={1390} y={822} s={1.35} look={-0.9} feel="sly" arms={[-112, -34, 26, -44]} />
        </Place>
        <Say t={t} a={wd(10, 'revises')} x={1500} y={300} tx={-40} ty={210} s={66}>
          Shhh!
        </Say>
        <Dock t={t} />
        <Flash t={t} a={B} />
      </g>
    );
  }
  const v = knock(fly(t, [[C, 520, 600, 1.2], [who, 600, 600, 1.1], [LE(10) + 0.7, 760, 600, 1.08]]), t, who + 0.05, 14);
  const go = pr(t, who + 0.35, LE(10) + 1.1, lin);
  return (
    <g>
      <Paint />
      <Layer v={v}>
        <LineUp t={t} on={0} />
        <Hourglass t={t} x={420 + go * 480} y={962} s={1.55} feel={t > who ? 'joy' : 'sad'} look={0.7} go={go > 0 ? 1 : 0} bag={t > who} />
      </Layer>
      <g transform={`translate(1270 320) rotate(-7) scale(${t < who ? 0 : mix(2.2, 1, pr(t, who, who + 0.16, ei))})`}>
        <rect x={-400} y={-120} width={800} height={240} rx={26} fill="#fffaf0" stroke="#c2402f" strokeWidth={14} />
        <Txt x={0} y={-14} s={88} c="#c2402f">
          NOT THE
        </Txt>
        <Txt x={0} y={80} s={88} c="#c2402f">
          WHOLE STORY
        </Txt>
      </g>
      <Dock t={t} />
      <Flash t={t} a={C} />
    </g>
  );
};

/* 11  Second suspect: the neighbours ... He met them all today. */
/** the three who came today: nearly the same face */
const THREE: [string, string][] = [['MAYA', '#ffd3dc'], ['MALA', '#fff0b8'], ['MEERA', '#c9ecd6']];
const Three: React.FC<T & {i: number; x: number; y: number; s: number; feel?: Feel; go?: number; tag?: boolean; look?: number; a?: number; arms?: number; wave?: boolean}> = ({i, tag, ...p}) => <Guest {...p} c={THREE[i][1]} text={THREE[i][0]} bun bag tag={tag ? 'TODAY' : undefined} seed={40 + i} />;
const S11: React.FC<T> = ({t}) => {
  const nb = wd(11, 'neighbours') - 0.15,
    B = wd(11, 'Her') - 0.12,
    m1 = wd(11, 'M') - 0.08,
    C = wd(11, 'so') - 0.12,
    m2 = wd(11, 'M', 2) - 0.05,
    D = wd(11, 'Three') - 0.1,
    fly3 = wd(11, 'fly') - 0.1,
    n = [wd(11, 'Maya'), wd(11, 'Mala'), wd(11, 'Meera')].map((q) => q - 0.15),
    E = wd(11, 'He', 3) - 0.12,
    td = wd(11, 'today') - 0.15;
  if (t < B) {
    const v = fly(t, [[L(11) - 0.4, 960, 540, 1.0], [nb, 960, 560, 1.08], [B, 1000, 580, 1.3]]);
    const op = pr(t, nb, nb + 0.4, back) * 0.95;
    return (
      <g>
        <Paint />
        <Place id="corridor" v={v} d={1}>
          {(['left', 'right', 'far', 'near'] as const).map((w, i) => (
            <SideDoor key={w} which={w} open={op}>
              <Guest t={t} x={[170, 1754, 1362, 584][i]} y={[1010, 1010, 850, 812][i]} s={[2.3, 2.3, 1.1, 0.95][i]} c={[THREE[0][1], THREE[1][1], THREE[2][1], LILAC][i]} bun={i < 3} feel="sly" look={sn(t, 1.1, i * 0.2) > 0 ? 1 : -1} seed={i} />
            </SideDoor>
          ))}
        </Place>
        <Motes t={t} n={16} c="#fff4c4" />
        <Dock t={t} />
        <Tab x={900} y={150} s={92} k={popIn(t, nb)} a={-2} c="#ffe07a">
          THE NEIGHBOURS
        </Tab>
      </g>
    );
  }
  if (t < C) {
    const v = fly(t, [[B, 960, 560, 1.12], [m1, 900, 520, 1.2], [C, 880, 510, 1.32]]);
    return (
      <g>
        <Paint />
        <Place id="corridor" v={v} d={0.8} />
        <Layer v={v}>
          <Kid t={t} id="polite" x={640} y={1700} gh={1330} mood={t > m1 ? 'happy2' : 'worry'} lx={0.8} ly={-0.2} a={sn(t, 2) * 1} />
        </Layer>
        <Sticker t={t} x={1290} y={480} s={1.7} a={4 + sn(t, 2.7) * 1.2} word={t > m1 ? 'M    ' : undefined} />
        {t > m1 && <Shine t={t} x={1010} y={550} r={110} n={6} c="#ffb52e" />}
        <Dock t={t} />
        <Flash t={t} a={B} />
      </g>
    );
  }
  if (t < E) {
    const v = knock(knock(fly(t, [[C, 760, 600, 1.2], [m2, 780, 600, 1.16], [D - 0.2, 960, 560, 1.34], [fly3, 960, 540, 1.0], [n[0], 940, 560, 1.03], [n[2] + 0.2, 980, 640, 1.16], [E, 960, 660, 1.2]]), t, m2, 14), t, fly3 + 0.05, 24);
    const q = pr(t, m2, D + 0.15, (x) => 1 - (1 - x) ** 2),
      op = pr(t, fly3, fly3 + 0.28, back),
      pos: [number, number, number][] = [[560, 1010, 2.15], [1400, 1015, 2.15], [1130, 905, 1.75]],
      from: [number, number, number][] = [[170, 1000, 2.2], [1754, 1000, 2.2], [1362, 850, 1.1]];
    return (
      <g>
        <Paint />
        <Place id="corridor" v={v} d={1}>
          {t > fly3 &&
            (['left', 'right', 'far'] as const).map((w, i) => (
              <SideDoor key={w} which={w} open={op}>
                {t < n[i] && <Three t={t} i={i} x={from[i][0]} y={from[i][1]} s={from[i][2]} feel="joy" />}
              </SideDoor>
            ))}
          {t < D + 0.15 &&
            t > m2 &&
            [0, 1, 2].map((j) => {
              const k = cl(q - j * 0.07),
                hop = Math.abs(Math.sin(k * 13)) * 130 * (1 - k);
              return (
                <g key={j} opacity={j ? 0.28 / j : 1} transform={`translate(${mix(700, 960, k)} ${mix(560, 560, k) - hop + (1 - k) * k * 260}) rotate(${j ? 0 : Math.sin(k * 26) * 16 * (1 - k)}) scale(${mix(1, 0.05, k)})`}>
                  <g stroke={INK} strokeWidth={14} strokeLinejoin="round" style={{paintOrder: 'stroke'}}>
                    <Txt x={0} y={150} s={430} c="#e6503f">
                      M
                    </Txt>
                  </g>
                </g>
              );
            })}
          {n.map((a, i) => {
            const k = pr(t, a, a + 0.38, eo);
            return t < a ? null : <Three key={i} t={t} i={i} x={mix(from[i][0], pos[i][0], k)} y={mix(from[i][1], pos[i][1], k) - Math.sin(k * Math.PI) * 180} s={mix(from[i][2], pos[i][2], k)} feel="joy" wave={k > 0.95} arms={k < 1 ? 1 : 0} />;
          })}
        </Place>
        <Layer v={v}>
          {t < n[0] + 0.5 && <Kid t={t} id="call" x={mix(500, 330, pr(t, D, fly3))} y={1330 + pr(t, n[0] - 0.2, n[0] + 0.4) * 900} gh={1060} mood={t > fly3 ? 'shock' : 'worry'} lx={0.8} a={t > m2 && t < m2 + 0.6 ? -4 : sn(t, 1.7)} />}
          {t > m2 && t < m2 + 0.9 && [0, 1, 2].map((i) => <path key={i} d={`M${650 + i * 46} ${360 - i * 26}Q${720 + i * 60} 480 ${650 + i * 46} ${600 + i * 26}`} stroke="#e6503f" strokeWidth={13} strokeLinecap="round" fill="none" opacity={1 - (t - m2) / 0.9} />)}
        </Layer>
        <Dock t={t} />
        <Flash t={t} a={C} />
        <Flash t={t} a={fly3 + 0.02} o={0.6} />
      </g>
    );
  }
  const v = fly(t, [[E, 960, 700, 1.25], [td, 960, 760, 1.46], [LE(11) + 0.8, 960, 780, 1.55]]);
  return (
    <g>
      <Paint />
      <Place id="corridor" v={v} d={1}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Three t={t} i={i} x={600 + i * 330} y={1010 - Math.abs(sn(t, 0.8, i * 0.13)) * 14} s={2.6} feel="joy" look={[0.6, 0, -0.6][i]} />
            {t > td && (
              <g transform={`translate(${730 + i * 330} ${1012}) rotate(${-7 + sn(t, 0.9, i * 0.2) * 5}) scale(${popIn(t, td + i * 0.08)})`}>
                <rect x={-88} y={-28} width={176} height={58} rx={12} fill="#e6503f" stroke={INK} strokeWidth={5} />
                <Txt x={0} y={16} s={42}>
                  TODAY
                </Txt>
              </g>
            )}
          </g>
        ))}
      </Place>
      <Dock t={t} />
    </g>
  );
};

/** the microphone in his fist, under his chin */
const MicMan: React.FC<{x: number; y: number; gh: number}> = ({x, y, gh}) => {
  const [fx, fy] = at('onstage', x, y, gh, 230, 370),
    k = gh / 1329;
  return <Mic x={fx} y={fy + 26 * k} s={1.75 * k} a={-4} />;
};
/* 12  New names are getting in the way of an old one ... The real Maya waves. */
const S12: React.FC<T> = ({t}) => {
  const way = wd(12, 'getting') - 0.1,
    old = wd(12, 'old') - 0.1,
    sg = wd(12, 'interference') - 0.12,
    B = wd(12, 'Grandmother') - 0.4,
    tap = wd(12, 'tapping') - 0.1,
    C = wd(12, 'and') - 0.12,
    mo = wd(12, 'mouth'),
    my = wd(12, 'Maya') - 0.08,
    D = wd(12, 'The', 2) - 0.05,
    wv = wd(12, 'waves') - 0.15;
  if (t < B) {
    const v = knock(fly(t, [[L(12) - 0.35, 960, 760, 1.5], [way + 0.3, 960, 640, 1.22], [old, 960, 560, 1.28], [sg - 0.1, 960, 520, 1.04], [B, 960, 540, 1.1]]), t, way + 0.4, 12);
    const w = pr(t, way, way + 0.45, back);
    return (
      <g>
        <Paint />
        <Place id="corridor" v={v} d={1}>
          <EndDoor t={t} jolt={t > old && t < sg ? Math.abs(sn(t, 0.7)) : 0} glow={t > old ? 1 : 0} />
          {t > old && <Glow x={LOCK[0]} y={LOCK[1]} r={230} c="#fff3b0" />}
          {t > old && t < sg + 0.4 && (
            <g transform={`translate(1230 470) scale(${life(t, old, sg + 0.4)}) rotate(6)`}>
              <path d="M-90 -40Q-90 -60 -70 -60H70Q90 -60 90 -40V20Q90 40 70 40H-40L-96 74L-76 30Q-90 28 -90 10Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <Txt x={0} y={10} s={48} c={NAVY}>
                Hello?
              </Txt>
            </g>
          )}
          {[0, 1, 2].map((i) => (
            <Three key={i} t={t} i={i} x={960 + (i - 1) * mix(330, 176, w)} y={985 + (i === 1 ? 22 : 0)} s={2.6} feel={t > way ? (t > old ? 'sly' : 'joy') : 'calm'} arms={w} look={[1, 0, -1][i]} a={(1 - i) * -4 * w} />
          ))}
        </Place>
        <Dock t={t} />
        <Sign t={t} a={sg} x={900} y={170} s={112} sub="new memories block an old one">
          INTERFERENCE
        </Sign>
      </g>
    );
  }
  if (t < C) {
    const v = fly(t, [[B, 1020, 540, 1.12], [tap, 900, 520, 1.32], [C, 860, 510, 1.42]]);
    const k = Math.max(0, sn(t, 0.32)),
      f = at('gran', 1260, 1100, 940, 44, 262);
    return (
      <g>
        <Paint />
        <Place id="stage" v={v} d={0.7}>
          <Banner x={960} y={336} word="? ? ? ? ?" />
        </Place>
        <Layer v={v}>
          <Folk t={t} x={330} y={1130} s={1.5} k={3} />
          <Folk t={t} x={120} y={1150} s={1.6} k={6} />
          <Kid t={t} id="gran" x={1260} y={1100} gh={940} mood="happy2" lx={-0.8} a={sn(t, 0.32) * 0.5} />
          {/* a tall glass on a small table, and her spoon */}
          <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d={`M${f[0] - 190} 630V1120`} stroke={INK} strokeWidth={24} />
            <path d={`M${f[0] - 190} 630V1120`} stroke="#eebb4a" strokeWidth={13} />
            <ellipse cx={f[0] - 190} cy={622} rx={130} ry={22} fill="#fffdf8" />
            <g transform={`translate(${f[0] - 190} 620) rotate(${k > 0.9 ? -2 : 0})`}>
              <path d="M-44 -190L-32 0H32L44 -190Z" fill="#eefaff" fillOpacity=".8" />
              <path d="M-40 -130L-31 -4H31L40 -130Z" fill="#ffc46b" opacity=".9" stroke="none" />
              <path d="M-26 -170L-20 -20" stroke="#fff" strokeWidth={7} />
            </g>
            <g transform={`translate(${f[0]} ${f[1] + 8}) rotate(${-8 - k * 13})`}>
              <path d="M10 0H-96" stroke={INK} strokeWidth={17} strokeLinecap="round" />
              <path d="M10 0H-96" stroke="#dfe7ee" strokeWidth={8} strokeLinecap="round" />
              <ellipse cx={-118} cy={0} rx={32} ry={19} fill="url(#qSilver)" />
            </g>
          </g>
          {[0, 1].map((i) => {
            const q = ((t - tap) / 0.32 + i * 0.5) % 1;
            return t < tap ? null : <path key={i} d={`M${f[0] - 190 - 60 - q * 50} ${470 - q * 40}Q${f[0] - 190} ${420 - q * 90} ${f[0] - 190 + 60 + q * 50} ${470 - q * 40}`} stroke="#ffb52e" strokeWidth={10} strokeLinecap="round" fill="none" opacity={1 - q} />;
          })}
        </Layer>
        <Tab x={410} y={520} s={70} k={popIn(t, tap)} a={-6}>
          ting ting!
        </Tab>
        <Dock t={t} />
        <Flash t={t} a={B} />
      </g>
    );
  }
  if (t < D) {
    const v = knock(fly(t, [[C, 960, 560, 1.0], [mo, 900, 500, 1.2], [my, 900, 490, 1.42], [my + 0.3, 960, 520, 1.12], [D, 960, 520, 1.14]]), t, my, 18);
    return (
      <g>
        <Paint />
        <Place id="party_blur" v={v} d={0.5} />
        <Layer v={v}>
          <Kid t={t} id="onstage" x={860} y={1900} gh={1660} mood={t > my ? 'shock' : 'worry'} lx={t > my ? 0 : 0.7} a={sn(t, 1.8)} />
          <MicMan x={860} y={1900} gh={1660} />
          {[0, 1].map((i) => sweat(t, 480 + i * 330, 330, 16, i))}
        </Layer>
        <Say t={t} a={mo - 0.1} b={my} x={1390} y={360} tx={-420} ty={110} s={90}>
          Mmm…
        </Say>
        <Say t={t} a={my} x={1330} y={390} tx={-370} ty={90} s={150} c="#ffd3dc">
          Maya!
        </Say>
        <Dock t={t} />
        <Flash t={t} a={C} />
      </g>
    );
  }
  const v = fly(t, [[D, 960, 520, 1.06], [wv, 1080, 640, 1.2], [LE(12) + 0.75, 1100, 640, 1.32]]);
  const r = pr(t, wv - 0.1, wv + 0.25, back),
    w = sn(t, 0.55) * 16;
  return (
    <g>
      <Paint />
      <Place id="stage" v={v} d={0.9}>
        <Banner x={960} y={336} word="? ? ? ? ?" />
        <Kid t={t} id="onstage" x={900} y={940} gh={430} mood="shock" lx={0.6} />
        <MicMan x={900} y={940} gh={430} />
      </Place>
      <Layer v={v}>
        <Heads t={t} y={880} n={8} s={1.25} seed={3} gap={250} x0={60} />
        <g transform={`translate(1290 ${mix(1500, 1110, r)})`}>
          <g transform={`translate(66 -270) rotate(${14 + w})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
            <path d="M-26 20Q-30 -120 -18 -250H18Q30 -120 26 20Z" fill="#c58458" />
            <path d="M-32 -20Q0 -46 32 -20L34 60H-34Z" fill="#f4d06a" />
            {['#e6503f', '#4bb7e6', '#5fc98a', '#ffb52e'].map((c, i) => (
              <rect key={c} x={-25} y={-226 + i * 22} width={50} height={15} rx={7} fill={c} />
            ))}
            <path d="M-20 -244Q-34 -280 -30 -306L-36 -362Q-26 -374 -20 -360L-14 -318L-12 -384Q-2 -394 4 -384L6 -320L16 -374Q26 -382 30 -370L26 -310L38 -334Q50 -340 50 -326L32 -262Q26 -244 18 -240Z" fill="#c58458" />
          </g>
          <Folk t={t} x={0} y={100} s={1.55} k={3} />
        </g>
        <Heads t={t} y={1050} n={6} s={1.5} seed={8} gap={330} x0={-20} />
      </Layer>
      <Say t={t} a={wv + 0.15} x={1600} y={300} tx={-190} ty={130} s={80} c="#ffd3dc">
        That is me!
      </Say>
      <Dock t={t} x={220} />
      <Flash t={t} a={D} />
    </g>
  );
};

/** the cloud as a path at its place on the screen, to cut a hole with */
const CLOUDPATH = (x: number, y: number, k: number) => {
  let i = 0;
  return CLOUD.replace(/-?[\d.]+/g, (q) => String(+q * k + (i++ % 2 ? y : x)));
};
/* 13  Last suspect: the name is safe in its room, but the door will not open ... */
const S13: React.FC<T> = ({t}) => {
  const B = wd(13, 'safe') - 0.45,
    C = wd(13, 'but') - 0.05,
    no = wd(13, 'not') - 0.1,
    sg = wd(13, 'retrieval') - 0.12,
    D = wd(13, 'He') - 0.12,
    cue = wd(13, 'retrieval', 2) - 0.12,
    ks: [number, Bow][] = [[wd(13, 'place') - 0.15, 'hill'], [wd(13, 'sound') - 0.15, 'note'], [wd(13, 'anything') - 0.1, 'biscuit'], [wd(13, 'that', 2) - 0.1, 'cup']];
  if (t < B) {
    const v = fly(t, [[L(13) - 0.35, 960, 560, 1.05], [B - 0.15, LOCK[0] - 20, LOCK[1], 1.5], [B + 0.1, LOCK[0], LOCK[1], 3.4]]);
    return (
      <g>
        <Paint />
        <Layer v={v}>
          <Pic id="corridor" x={-96} y={-54} w={2112} />
          <EndDoor t={t} glow={1} />
          <Glow x={LOCK[0]} y={LOCK[1]} r={170} c="#fff3b0" o={0.8} />
        </Layer>
        <Dock t={t} />
      </g>
    );
  }
  if (t < C) {
    const v = fly(t, [[B, 700, 700, 1.3], [C, 420, 740, 1.5]]),
      k = mix(5.2, 6.6, pr(t, B, C));
    return (
      <g>
        <Paint />
        <Place id="suite" v={v} d={1}>
          <Lost t={t} x={330} y={905} s={2.1} feel="calm" ly={0.7} seed={2} />
          <g transform="translate(330 812) rotate(-3)" stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M-92 -44Q-46 -62 0 -44Q46 -62 92 -44V40Q46 22 0 40Q-46 22 -92 40Z" fill="#e6503f" />
            <path d="M0 -44V40" />
          </g>
          <circle cx={222} cy={812} r={14} fill="#fff" stroke={INK} strokeWidth={5} />
          <circle cx={438} cy={812} r={14} fill="#fff" stroke={INK} strokeWidth={5} />
          <Bit t={t} x={660} y={985} s={1.3} k={6} seed={8} feel="joy" />
        </Place>
        <Motes t={t} n={20} c="#ffffff" />
        {/* we are looking through the lock */}
        <path d={`M-20 -20H1940V1100H-20Z${CLOUDPATH(960, 560, k * 1.2)}`} fill="url(#qBrassH)" fillRule="evenodd" />
        <path d={CLOUD} transform={`translate(960 560) scale(${k * 1.2})`} fill="none" stroke={INK} strokeWidth={2.4} />
        <path d={CLOUD} transform={`translate(960 560) scale(${k * 1.24})`} fill="none" stroke="#9b6a1c" strokeWidth={3} opacity=".7" />
        <Flash t={t} a={B} d={0.2} />
      </g>
    );
  }
  if (t < D) {
    const v = knock(fly(t, [[C, 960, 560, 1.16], [no, 960, 600, 1.26], [sg, 960, 540, 1.04], [D, 960, 540, 1.08]]), t, no, 20);
    const pull = t < sg + 0.5 ? Math.abs(sn(t, 0.55)) : 0;
    return (
      <g>
        <Paint />
        <Place id="corridor" v={v} d={1}>
          <EndDoor t={t} jolt={t > wd(13, 'will') - 0.1 && t < sg + 0.2 ? 1 : 0} />
          <ellipse cx={1290} cy={1000} rx={170} ry={17} fill="#4b3a55" opacity=".22" />
          <Kid t={t} id={'polite'} x={1340} y={1000} gh={760} mood={t > sg + 0.6 ? 'worry' : 'shock'} lx={-0.8} ly={0.2} a={pull * 9} />
          {t < sg + 0.6 && [0, 1].map((i) => sweat(t, 1210 + i * 180, 250, 14, i))}
        </Place>
        <Dock t={t} />
        <Sign t={t} a={sg} x={650} y={160} s={86} c="red" sub="it is there, but he cannot reach it">
          RETRIEVAL FAILURE
        </Sign>
        <Flash t={t} a={C} />
      </g>
    );
  }
  const v = knock(fly(t, [[D, 960, 540, 1.1], [cue + 0.5, 900, 520, 1.16], [ks[0][0], 900, 540, 1.7], [LE(13) + 0.7, 920, 545, 1.85]]), t, ks[2][0] + 0.45, 8);
  return (
    <g>
      <Paint />
      <Layer v={v}>
        <Pic id="corridor" x={-96} y={-54} w={2112} />
        <EndDoor t={t} lamps={false} jolt={ks.some(([a]) => t > a + 0.35 && t < a + 0.6) ? 0.6 : 0} />
        {t < ks[0][0] && <Kid t={t} id="seek" x={620} y={1010} gh={640} mood="calm" lx={0.9} ly={-0.3} />}
        {ks.map(([a, bow], i) => {
          const p = pr(t, a - 0.1, a + 0.35, eo),
            d = t - a - 0.62,
            x = mix(300, 860, p) + (d > 0 ? -d * 160 : 0),
            y = 566 + (d > 0 ? -200 * d + 900 * d * d : 0) + (t > a + 0.33 && d < 0 ? Math.sin(t * 60) * 4 : 0);
          return t < a - 0.1 || d > 1.2 ? null : <Key key={bow} x={x} y={y} s={0.92} a={d > 0 ? d * 260 : 0} bow={bow} />;
        })}
      </Layer>
      <Dock t={t} />
      <Sign t={t} a={cue} x={860} y={170} s={120} sub="anything tied to that memory">
        RETRIEVAL CUE
      </Sign>
      {ks.slice(0, 2).map(([a], i) => (
        <Tab key={i} x={420} y={900} s={86} k={life(t, a, i ? ks[2][0] - 0.05 : ks[1][0] - 0.05)} c="#ffe07a" a={-4}>
          {['A PLACE?', 'A SOUND?'][i]}
        </Tab>
      ))}
      <Tab x={420} y={900} s={86} k={life(t, ks[2][0])} c="#ffe07a" a={-4}>
        ANYTHING?
      </Tab>
      <Flash t={t} a={D} />
    </g>
  );
};

/* 14  Then the waiter trips ... Somewhere upstairs, a lock goes click. */
const S14: React.FC<T> = ({t}) => {
  const trip = wd(14, 'trips') - 0.08,
    B = wd(14, 'whole') - 0.3,
    C = wd(14, 'goes') - 0.12,
    wet = wd(14, 'down') + 0.05,
    col = wd(14, 'collar') - 0.05,
    D = wd(14, 'Somewhere') + 0.1,
    lk = wd(14, 'lock') - 0.1,
    clk = wd(14, 'click') - 0.05;
  if (t < B) {
    const v = knock(fly(t, [[L(14) - 0.4, 960, 540, 1.04], [trip, 900, 540, 1.16], [B, 1000, 480, 1.3]]), t, trip, 18);
    const x = mix(-160, 560, pr(t, L(14) - 0.5, trip, lin)),
      f = pr(t, trip, trip + 0.55, eio),
      d = Math.max(0, t - trip - 0.12),
      [hx, hy] = at('waiter', 560, 1010, 800, 606, 282);
    return (
      <g>
        <Paint />
        <Place id="party" v={v} d={0.6}>
          <Party t={t} only={[2, 3, 5, 7]} />
        </Place>
        <Layer v={v}>
          <ellipse cx={1330} cy={1010} rx={160} ry={17} fill="#4b3a55" opacity=".2" />
          <Kid t={t} id="polite" x={1330} y={1010} gh={800} mood={t > trip + 0.4 ? 'shock' : 'worry'} lx={t > trip ? -0.9 : 0.8} ly={t > trip ? -0.4 : 0} />
          <ellipse cx={x} cy={1010} rx={150} ry={17} fill="#4b3a55" opacity=".2" />
          <Dev t={t} x={x + f * 60} y={1010 - Math.abs(Math.sin(t * 7)) * 8 * (1 - f)} gh={800} mood={t > trip ? 'shock' : 'happy2'} lx={0.8} a={f * 17} hold={t < trip} tray={<g><Jug t={t} x={-52} y={4} s={1.05} /><Samosa t={t} x={66} y={0} s={0.42} /></g>} />
          {t >= trip && (
            <g>
              <Tray x={hx + d * 330} y={hy - 330 * d + 260 * d * d} w={200} a={d * 160} />
              <Jug t={t} x={hx + 30 + d * 520} y={hy - 40 - 420 * d + 170 * d * d} s={0.66} a={d * 74} />
              <Samosa t={t} x={hx + 70 + d * 420} y={hy - 60 - 560 * d + 220 * d * d} s={0.32} a={-d * 210} steam={false} />
            </g>
          )}
        </Layer>
        <Dock t={t} />
      </g>
    );
  }
  if (t < C) {
    const p = pr(t, B, C, lin),
      v = fly(t, [[B, 960, 540, 1.0], [C, 1010, 540, 1.16]]),
      jx = mix(760, 840, p),
      jy = mix(850, 790, p),
      ja = mix(8, 58, p),
      ra = (ja * Math.PI) / 180,
      lipx = jx + 3.7 * (52 * Math.cos(ra) + 140 * Math.sin(ra)),
      lipy = jy + 3.7 * (52 * Math.sin(ra) - 140 * Math.cos(ra));
    return (
      <g>
        <Paint />
        <Place id="party_blur" v={v} d={0.8} />
        <Rays x={940} y={520} c="#ffffff" o={0.45} a={t * 5} n={12} />
        <Layer v={v}>
          <Samosa t={t} x={mix(300, 460, p)} y={mix(360, 300, p)} s={1.05} a={-30 - p * 70} face feel="shock" steam={false} />
          <g transform={`translate(${jx} ${jy}) scale(-1 1)`}>
            <Jug t={t} x={0} y={0} s={3.7} a={-ja} full={1 - p * 0.35} />
          </g>
          {[...Array(26)].map((_, i) => {
            const q = cl(p * 1.5 - rnd(i) * 0.5),
              x = mix(lipx, lipx + 60 + rnd(i * 3) * 460, q),
              y = mix(lipy, lipy - 190 + rnd(i * 7) * 620, q);
            return q <= 0 ? null : i % 5 === 0 ? <rect key={i} x={x - 36} y={y - 36} width={72} height={72} rx={15} fill="#f2fcff" stroke="#6bb7d8" strokeWidth={5} transform={`rotate(${p * 120 + i * 30} ${x} ${y})`} /> : <Dropp key={i} x={x} y={y} r={(18 + rnd(i * 5) * 34) * q} a={-60 + rnd(i) * 40} />;
          })}
        </Layer>
        <Tab x={420} y={920} s={64} k={popIn(t, B + 0.15)} a={-4} c="#dff4ff">
          ICED WATER
        </Tab>
        <Flash t={t} a={B} d={0.2} />
      </g>
    );
  }
  if (t < D) {
    const v = knock(fly(t, [[C, 960, 500, 1.05], [wet, 960, 520, 1.16], [col, 960, 500, 1.3], [D, 960, 490, 1.38]]), t, wet + 0.05, 24, 0.6);
    const w = pr(t, C - 0.05, wet + 0.1, (x) => x * x),
      on = t > wet;
    return (
      <g>
        <Paint />
        <Place id="party" v={v} d={0.6}>
          <Party t={t} only={[0, 1, 2, 3]} />
        </Place>
        <Layer v={v}>
          <Jug t={t} x={1298} y={20} s={1.5} a={-100} full={0.4} />
          <Kid t={t} id={on ? 'soaked' : 'polite'} x={960} y={1310} gh={1080} mood="shock" ly={on ? 0 : -0.9} a={on ? sn(t, 0.11) * 1.1 : 0} />
          {t < col + 0.15 && (
            <g>
              <path d={`M1108 152Q1010 120 ${960} ${mix(130, 300, w)}Q900 ${mix(140, 330, w)} 880 ${mix(130, 250, w)}Q900 90 1102 108Z`} fill="url(#qWater)" stroke="#3b8fb8" strokeWidth={6} strokeLinejoin="round" opacity={0.92 * (1 - pr(t, col - 0.1, col + 0.15))} />
              <path d={`M1080 122Q980 110 940 ${mix(130, 260, w)}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={1 - pr(t, col - 0.2, col + 0.1)} />
            </g>
          )}
          <Splash t={t} a={wet} x={960} y={260} n={54} v={900} r={17} ice />
          <Splash t={t} a={col} x={960} y={420} n={26} v={560} r={13} seed={9} />
          {on && <Samosa t={t} x={966} y={mix(-200, 256, pr(t, wet + 0.2, col + 0.05, ei))} s={0.62} a={-7} steam={false} face={t > col} feel="joy" />}
        </Layer>
        <Dock t={t} />
        <Flash t={t} a={C} d={0.2} />
      </g>
    );
  }
  const v = knock(fly(t, [[D, 960, 640, 1.3], [lk - 0.1, 960, 560, 1.1], [lk + 0.5, LOCK[0] - 40, LOCK[1], 2.1], [clk, LOCK[0] - 40, LOCK[1], 2.3], [clk + 0.75, 960, 540, 1.7]]), t, clk, 14);
  const run = pr(t, D - 0.1, lk + 0.1, lin),
    up = pr(t, wd(14, 'a', 2) - 0.15, lk + 0.35),
    kin = pr(t, lk + 0.1, clk - 0.05, eio),
    op = pr(t, clk + 0.08, clk + 0.7, eio);
  return (
    <g>
      <Paint />
      <Layer v={v}>
        <Pic id="corridor" x={-96} y={-54} w={2112} />
        <EndDoor t={t} glow={t > clk ? 1 : 0} open={op} jolt={t > clk && t < clk + 0.1 ? 0.8 : 0} plate="?" />
        {op > 0 && <Glow x={940} y={540} r={760 * op} c="#fffbe6" o={0.85 * op} />}
        {/* the water finds its own way up */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={1 - op}>
          {[['#3b8fb8', 64], ['#8fd8f5', 50], ['#e6f9ff', 14]].map(([c, w], i) => (
            <path key={i} d="M250 1010Q480 1060 660 990Q880 930 1000 905Q1062 880 1062 780V602" pathLength={1} strokeDasharray={`${run * 0.62 + up * 0.38} 2`} stroke={c as string} strokeWidth={(w as number) * 0.8} />
          ))}
          {[...Array(9)].map((_, i) => {
            const q = (t * 1.3 + rnd(i)) % 1;
            return <circle key={i} cx={mix(300, 980, q * run) + rnd(i * 3) * 30} cy={mix(1010, 920, q * run) - Math.sin(q * 3.14) * 40} r={7} fill="#e6f9ff" stroke="#3b8fb8" strokeWidth={3} />;
          })}
        </g>
        {t > lk && op < 0.5 && <Key x={mix(700, 862, kin)} y={mix(700, 560, kin)} s={0.92 * popIn(t, lk)} a={t > clk - 0.06 ? 0 : 0} bow="drop" o={1 - op * 2} />}
        {t > clk && <Shine t={t} x={LOCK[0]} y={LOCK[1]} r={130} n={9} c="#ffe28a" />}
      </Layer>
      {op > 0 && <Rays x={960} y={540} c="#fffbe6" o={0.7 * op} a={t * 14} n={16} />}
      <g transform={`translate(560 250) rotate(-6) scale(${popIn(t, clk, 0.25)})`}>
        <Tab x={0} y={0} s={150} c="#ffe07a">
          click!
        </Tab>
      </g>
      <Dock t={t} o={1 - op} />
      <Flash t={t} a={D} />
    </g>
  );
};

/* 15  Rain. A picnic in the hills ... "I am Megha. It means cloud." */
const Rug: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-270 -50H250L340 70H-360Z" fill="#fff" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${-230 + i * 130} -50H${-165 + i * 130}L${-215 + i * 175} 70H${-300 + i * 175}Z`} fill="#ee6a5a" strokeWidth={0} opacity=".8" />
    ))}
    <path d="M-290 -20H285L305 12H-315Z" fill="#ee6a5a" strokeWidth={0} opacity=".5" />
    <path d="M-270 -50H250L340 70H-360Z" fill="none" />
    <path d="M150 20L140 -90H290L280 20Z" fill="#c98a4a" />
    <path d="M150 -90Q215 -190 280 -90" fill="none" strokeWidth={13} />
    <path d="M142 -62H288M146 -30H284" stroke="#8a5a2c" strokeWidth={4} />
  </g>
);
const S15: React.FC<T> = ({t}) => {
  const B = wd(15, 'A') - 0.12,
    sing = wd(15, 'She') - 0.15,
    bur = wd(15, 'burst') - 0.08,
    C = wd(15, 'Blame') - 0.12,
    D = wd(15, 'I') - 0.15,
    nm = wd(15, 'Megha') - 0.1,
    cl2 = wd(15, 'cloud') - 0.15;
  if (t < B) {
    const v = fly(t, [[L(15) - 0.45, 960, 590, 1.35], [B, 960, 520, 1.1]]);
    return (
      <g>
        <Paint />
        <Place id="suite" v={v} d={1}>
          <g style={{mixBlendMode: 'multiply'}}>
            <ellipse cx={950} cy={230} rx={360} ry={120} fill="#b9c8dc" opacity=".6" />
          </g>
          <Rain t={t} n={70} x0={620} x1={1290} y0={300} y1={930} o={0.95} />
          {[...Array(18)].map((_, i) => {
            const q = (t * 1.2 + rnd(i)) % 1;
            return <Dropp key={i} x={650 + rnd(i * 3) * 620} y={330 + q * 600} r={13} />;
          })}
          <Lost t={t} x={960} y={960} s={2} feel="joy" arms={1} seed={2} />
        </Place>
      </g>
    );
  }
  if (t < C) {
    const v = knock(fly(t, [[B, 960, 600, 1.02], [sing, 820, 540, 1.16], [bur - 0.15, 820, 520, 1.22], [bur + 0.35, 960, 520, 1.0], [C, 980, 540, 1.08]]), t, bur, 26, 0.7);
    const r = pr(t, bur, bur + 0.25),
      cx = mix(2200, 1130, pr(t, B + 0.6, bur, eio));
    return (
      <g>
        <Paint />
        <Place id="hills" v={v} d={0.6} />
        <rect width={1920} height={1080} fill="#7f9dc4" opacity={0.2 * r} />
        <Layer v={v} d={0.8}>
          <Cloudy t={t} x={cx} y={235} s={mix(2.1, 2.45, pr(t, sing, bur, eio)) * (1 + 0.12 * Math.exp(-Math.max(0, t - bur) * 6) * (t > bur ? 1 : 0))} feel={t > bur ? 'joy' : t > sing + 0.3 ? 'shock' : 'calm'} ly={0.8} />
        </Layer>
        <Layer v={v}>
          <Rug x={1010} y={985} />
          <Sandwich t={t} x={980} y={985} s={0.62} feel={r > 0 ? 'shock' : 'joy'} />
          <ellipse cx={600} cy={1012} rx={180} ry={16} fill="#2f5a2a" opacity=".25" />
          <ellipse cx={1420} cy={1006} rx={150} ry={15} fill="#2f5a2a" opacity=".25" />
          <Kid t={t} id={r > 0 ? 'soaked' : 'polite'} x={1420} y={1006} gh={790} mood={r > 0 ? 'shock' : t > sing ? 'worry' : 'happy2'} lx={-0.8} ly={r > 0 ? -0.4 : 0} />
          <Kid t={t} id="sing" x={600} y={1012} gh={800} mood="laugh" a={sn(t, 0.9) * 2.6} />
          {t > sing &&
            t < bur + 0.2 &&
            [...Array(6)].map((_, i) => {
              const q = ((t - sing) * 0.7 + i / 6) % 1;
              return <Note key={i} x={700 + q * 230} y={370 - Math.sin(q * 2.6) * 150 + (i % 3) * 70 - 60 + sn(t, 0.7, rnd(i)) * 16} s={0.7 + q * 0.5} a={sn(t, 0.5, rnd(i)) * 26} c={['#e6503f', '#2f8f62', '#4a8fd0', '#f2b23a'][i % 4]} o={Math.sin(q * Math.PI) ** 0.5} />;
            })}
        </Layer>
        {r > 0 && (
          <g>
            <Rain t={t} n={150} o={0.9} />
            {[...Array(34)].map((_, i) => {
              const q = (t * 1.5 + rnd(i)) % 1;
              return <Dropp key={i} x={rnd(i * 3) * 1920} y={250 + q * 900} r={12 + rnd(i * 5) * 13} o={0.95} />;
            })}
          </g>
        )}
        <Flash t={t} a={B} />
        <Flash t={t} a={bur} o={0.75} />
      </g>
    );
  }
  if (t < D) {
    const v = fly(t, [[C, 900, 520, 1.1], [D, 860, 500, 1.24]]);
    return (
      <g>
        <Paint />
        <Place id="hills" v={v} d={0.6} />
        <rect width={1920} height={1080} fill="#7f9dc4" opacity={0.14} />
        <Rain t={t} n={90} o={0.7} />
        <Layer v={v}>
          <Kid t={t} id="soaked" x={1330} y={1270} gh={1060} mood="happy2" lx={-0.8} a={sn(t, 0.7) * 1.2} />
          <Kid t={t} id="hug" x={720} y={1290} gh={1080} mood="laugh" a={sn(t, 0.62) * 3} />
          <g transform={`translate(${at('hug', 720, 1290, 1080, 62, 505)[0]} ${at('hug', 720, 1290, 1080, 62, 505)[1]}) rotate(${-14 + sn(t, 0.8) * 5})`}>
            <Umbrella t={t} x={0} y={0} s={1.35} flip={pr(t, C + 0.25, C + 0.5, back)} />
          </g>
        </Layer>
        {[...Array(30)].map((_, i) => {
          const q = (t * 1.5 + rnd(i)) % 1;
          return <Dropp key={i} x={rnd(i * 3) * 1920} y={-60 + q * 1200} r={14 + rnd(i * 5) * 13} o={0.9} />;
        })}
        <Flash t={t} a={C} d={0.2} />
      </g>
    );
  }
  const v = knock(fly(t, [[D, 960, 640, 1.2], [nm, 960, 620, 1.3], [cl2 - 0.1, 960, 560, 1.1], [LE(15) + 0.7, 960, 540, 1.04]]), t, nm, 16);
  const turn = pr(t, nm - 0.22, nm + 0.12),
    face = turn < 0.5;
  return (
    <g>
      <Paint />
      <Place id="suite" v={v} d={1} />
      <Rays x={960} y={700} c="#fffbe0" o={0.65 * pr(t, nm, nm + 0.3)} a={t * 12} n={16} r={1500} />
      <Layer v={v}>
        <g transform={`translate(960 0) scale(${Math.abs(Math.cos(turn * Math.PI)) + 0.02} 1) translate(-960 0)`}>
          {face ? (
            <Guest t={t} x={960} y={1010} s={4.4} c="url(#qSilver)" bun text="" feel="calm" seed={2} />
          ) : (
            <Guest t={t} x={960} y={1010} s={4.4} c="url(#qSilver)" bun text="MEGHA" feel="joy" arms={t > nm ? 1 : 0} seed={2} />
          )}
        </g>
        {t > nm && <Sparks t={t} n={12} x={560} y={380} w={800} h={500} c="#ffd23a" r={30} />}
        {t > cl2 - 0.6 && <Cloudy t={t} x={960} y={mix(-260, 270, pr(t, cl2 - 0.55, cl2 - 0.1, back))} s={2.7} feel="joy" bow={Math.max(0, Math.sin(cl((t - cl2 - 0.1) / 0.8) * Math.PI))} />}
      </Layer>
      <Confetti t={t} a={nm} x={960} y={560} n={60} v={1300} />
      <Tab x={350} y={330} s={92} k={popIn(t, cl2 - 0.5)} a={-5} c="#ffffff">
        megha
      </Tab>
      <Tab x={1570} y={330} s={92} k={popIn(t, cl2)} a={4} c="#dfe9ff">
        = cloud
      </Tab>
      <Flash t={t} a={D} />
    </g>
  );
};

/* 16  So the name was there all along ... every extra link is another key. */
const Thread: React.FC<T & {a: number; x0: number; y0: number; x1: number; y1: number; c: string; hot?: number}> = ({t, a, x0, y0, x1, y1, c, hot = 0}) => {
  const p = pr(t, a, a + 0.4, eio),
    d = `M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.max(y0, y1) + 70 + sn(t, 2.4) * 8} ${x1} ${y1}`;
  return p <= 0 ? null : (
    <g fill="none" strokeLinecap="round">
      {hot > 0 && <path d={d} stroke="#ffe28a" strokeWidth={46} opacity={0.65 * hot} />}
      <path d={d} pathLength={1} strokeDasharray={`${p} 2`} stroke={INK} strokeWidth={19} />
      <path d={d} pathLength={1} strokeDasharray={`${p} 2`} stroke={c} strokeWidth={11} />
    </g>
  );
};
const S16: React.FC<T> = ({t}) => {
  const a = [wd(16, 'meaning') - 0.25, wd(16, 'picture') - 0.25, wd(16, 'sandwich') - 0.5],
    sg = wd(16, 'elaborative') - 0.12,
    C = wd(16, 'every') - 0.3,
    key = wd(16, 'key') - 0.1;
  if (t < C) {
    const v = fly(t, [[L(16) - 0.4, 960, 700, 1.42], [a[0] - 0.4, 960, 640, 1.3], [a[0] + 0.3, 900, 560, 1.05], [a[2] - 0.2, 960, 560, 1.05], [a[2] + 0.3, 1230, 700, 1.4], [sg - 0.5, 1230, 700, 1.4], [sg, 960, 510, 1.0], [C, 960, 520, 1.05]]);
    const hot = t > sg ? 0.6 + 0.4 * sn(t, 1) : 0;
    return (
      <g>
        <Paint />
        <Place id="suite" v={v} d={1}>
          {/* he looks in at the window */}
          <clipPath id="win">
            <circle cx={1284} cy={541} r={152} />
          </clipPath>
          {t < a[1] + 0.2 && (
            <g clipPath="url(#win)">
              <Kid t={t} id="soaked" x={1284} y={mix(1500, 1230, pr(t, L(16) + 0.1, wd(16, 'there'), back))} gh={830} mood="happy2" lx={-0.8} ly={0.3} />
              <circle cx={1284} cy={541} r={152} fill="#fff" opacity=".12" />
            </g>
          )}
        </Place>
        <Layer v={v}>
          <Thread t={t} a={a[0]} x0={880} y0={800} x1={370} y1={590} c="#7fc1e3" hot={hot} />
          <Thread t={t} a={a[1]} x0={1010} y0={740} x1={1420} y1={620} c="#ee6a5a" hot={hot} />
          <Thread t={t} a={a[2]} x0={1040} y0={900} x1={1480} y1={960} c="#ffb52e" hot={hot} />
          <Guest t={t} x={960} y={1010} s={2.9} c="url(#qSilver)" bun text="MEGHA" feel="joy" seed={2} />
          <g transform={`translate(350 520) scale(${popIn(t, a[0] + 0.25)})`}>
            <Cloudy t={t} x={0} y={0} s={1.7} feel="joy" />
            <Tab x={0} y={150} s={50} c="#dfe9ff">
              A MEANING
            </Tab>
          </g>
          <g transform={`translate(1480 640) scale(${popIn(t, a[1] + 0.25)})`}>
            <Snap id="sumb" x={0} y={-90} w={330} h={230} a={5}>
              <Pic id="hills" x={-60} y={-30} w={460} />
              <Kid t={t} id="hug" x={130} y={330} gh={270} mood="laugh" />
              <Umbrella t={t} x={214} y={150} s={0.42} flip={1} a={10} />
            </Snap>
            <Tab x={0} y={120} s={50} c="#ffd9d3">
              A PICTURE
            </Tab>
          </g>
          <g transform={`translate(1500 1000) scale(${popIn(t, a[2] + 0.25)})`}>
            <Sandwich t={t} x={0} y={-10} s={1.15} feel={t > sg ? 'joy' : 'sad'} />
          </g>
        </Layer>
        <Tab x={960} y={960} s={70} k={life(t, a[2] + 0.35, sg - 0.3)} a={-3} c="#fff1d2">
          VERY WET
        </Tab>
        <Sign t={t} a={sg} x={960} y={170} s={104} sub="tie the new thing to things you know">
          ELABORATIVE REHEARSAL
        </Sign>
      </g>
    );
  }
  const v = knock(fly(t, [[C, 960, 560, 1.06], [C + 0.4, 880, 460, 1.24], [key, 1040, 460, 1.24], [LE(16) + 0.7, 960, 520, 1.04]]), t, key, 10);
  const B7: Bow[] = ['cloud', 'umbrella', 'sandwich', 'note', 'hill', 'drop', 'cup', 'biscuit'];
  return (
    <g>
      <Paint />
      <Place id="desk" v={v} d={1}>
        <rect x={420} y={84} width={1080} height={560} rx={18} fill="#fff8ea" stroke={INK} strokeWidth={6} />
        <rect x={438} y={102} width={1044} height={524} rx={12} fill="none" stroke="#eebb4a" strokeWidth={7} />
        {B7.map((b, i) => {
          const x = 560 + (i % 4) * 268,
            y = 182 + Math.floor(i / 4) * 258,
            q = C + 0.15 + (i / 7) * (key - C - 0.15),
            k = popIn(t, q),
            sw = Math.sin(Math.max(0, t - q) * 7) * 18 * Math.exp(-Math.max(0, t - q) * 1.6);
          return (
            <g key={b}>
              <circle cx={x} cy={y - 52} r={13} fill="url(#qBrass)" stroke={INK} strokeWidth={4} />
              <Key x={x} y={y} s={0.84 * k} a={90 + sw} bow={b} />
            </g>
          );
        })}
        <Bell t={t} x={1150} y={822} s={1.1} feel="joy" ring={key} look={-0.5} ly={-0.6} arms={[-120, -120, 120, -120]} />
        <Guest t={t} x={780} y={822} s={1.4} c="url(#qSilver)" bun text="MEGHA" feel="joy" arms={t > key ? 1 : 0} seed={2} />
      </Place>
      {t > key && <Sparks t={t} n={12} x={440} y={120} w={1040} h={560} c="#ffd23a" r={28} />}
      <Tab x={960} y={1022} s={60} k={popIn(t, key)} c="#ffe07a" a={-2}>
        MORE LINKS, MORE KEYS
      </Tab>
      <Flash t={t} a={C} />
    </g>
  );
};

/* 17  You can do it on purpose ... Memory tricks like these are called mnemonics. */
const S17: React.FC<T> = ({t}) => {
  const B = wd(17, 'Give') - 0.12,
    s1 = wd(17, 'attention') - 0.15,
    s2 = wd(17, 'means') - 0.3,
    C = wd(17, 'turn') - 0.1,
    s3 = wd(17, 'silly') - 0.15,
    D = wd(17, 'Memory') - 0.15,
    sg = wd(17, 'mnemonics') - 0.18;
  const ring = (cx: number, cy: number, rx: number, ry: number, n: number, k = 1): [number, number][] => [...Array(n)].slice(0, Math.ceil(n * k)).map((_, i) => [cx + Math.cos((i / n) * 6.283 - 1.57) * rx, cy + Math.sin((i / n) * 6.283 - 1.57) * ry]);
  const steps = (
    <g>
      {([[s1, '1  ATTENTION', '#ffe07a', 330], [s2, '2  MEANING', '#dfe9ff', 900], [s3, '3  SILLY PICTURE', '#ffd3dc', 1500]] as const).map(([a, w, c, x]) => (
        <Tab key={w} x={x} y={1000} s={54} k={popIn(t, a)} c={c}>
          {w}
        </Tab>
      ))}
    </g>
  );
  if (t < B) {
    const v = fly(t, [[L(17) - 0.4, 960, 560, 1.0], [B, 1000, 600, 1.16]]);
    return (
      <g>
        <Paint />
        <Place id="terrace" v={v} d={0.8} />
        <Motes t={t} n={18} c="#fff" />
        <Layer v={v}>
          <ellipse cx={1330} cy={1000} rx={160} ry={17} fill="#4b3a55" opacity=".2" />
          <Kid t={t} id="onstage" x={1330} y={1000} gh={790} mood="happy2" />
          <MicMan x={1330} y={1000} gh={790} />
          <Three t={t} i={1} x={mix(-160, 720, pr(t, L(17) - 0.4, wd(17, 'purpose'), lin))} y={1000} s={2.7} feel="joy" go={t < wd(17, 'purpose') ? 1 : 0} wave={t > wd(17, 'purpose')} />
        </Layer>
        <Tab x={680} y={210} s={110} k={popIn(t, wd(17, 'You') - 0.1)} a={-3} c="#ffe07a">
          YOUR TURN
        </Tab>
      </g>
    );
  }
  if (t < C) {
    const v = fly(t, [[B, 960, 560, 1.12], [s1, 900, 560, 1.3], [s2 - 0.3, 900, 560, 1.24], [s2 + 0.2, 1010, 540, 1.1], [C, 1010, 540, 1.16]]);
    return (
      <g>
        <Paint />
        <Place id="terrace" v={v} d={0.6} />
        <Layer v={v}>
          {t > s1 && <polygon points="720,-200 860,-200 1090,1010 500,1010" fill="#fff6b8" opacity={0.7 * pr(t, s1, s1 + 0.25)} />}
          <Three t={t} i={1} x={790} y={950} s={4.2} feel="joy" look={0.4} />
        </Layer>
        {t > s1 && t < s2 && (
          <g transform={`translate(1430 420) scale(${life(t, s1, s2)})`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
            <path d="M-260 0Q0 -240 260 0Q0 240 -260 0Z" fill="#fff" />
            <circle cx={-60 + sn(t, 1.6) * 24} r={92} fill="#1c7a4e" />
            <circle cx={-60 + sn(t, 1.6) * 24} r={46} fill={INK} />
            <circle cx={-84 + sn(t, 1.6) * 24} cy={-30} r={20} fill="#fff" strokeWidth={0} />
            {[-2, -1, 0, 1, 2].map((i) => (
              <path key={i} d={`M${i * 82} ${-150 + Math.abs(i) * 26}l${i * 22} -56`} strokeLinecap="round" strokeWidth={13} />
            ))}
          </g>
        )}
        {t > s2 && (
          <g>
            <g transform={`translate(1400 430) scale(${popIn(t, s2)})`}>
              <ellipse rx={390} ry={270} fill="#fff" stroke={INK} strokeWidth={6} />
              <circle cx={-370} cy={250} r={38} fill="#fff" stroke={INK} strokeWidth={6} />
              <Garland pts={ring(0, -40, 190, 120, 18)} r={33} />
              <Txt x={0} y={170} s={64} c={NAVY}>
                a garland
              </Txt>
            </g>
          </g>
        )}
        {steps}
        <Flash t={t} a={B} />
      </g>
    );
  }
  const v = knock(fly(t, [[C, 960, 540, 1.0], [s3, 960, 560, 1.12], [s3 + 0.6, 960, 540, 1.04], [LE(17) + 0.6, 960, 540, 1.1]]), t, s3, 12);
  const g = pr(t, C, s3 + 0.35, lin);
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={0.8} />
      <Layer v={v}>
        <Three t={t} i={1} x={960} y={930} s={4} feel={t < s3 ? 'shock' : 'joy'} arms={1} />
        {/* a garland as long as the terrace, and all of it round her */}
        {[0, 1, 2, 3].map((k) => {
          const q = cl(g * 4 - k);
          return q > 0 ? <Garland key={k} pts={ring(960, 905 - k * 62 - (1 - q) * 80, 330 - k * 42, 62, 22, q)} r={36} /> : null;
        })}
        {t > s3 && <Garland pts={ring(966, 470 + sn(t, 1.1) * 4, 190, 48, 15)} r={36} />}
        {t > s3 && <Garland pts={[...Array(41)].map((_, i) => [i * 48, 70 + Math.abs(Math.sin((i / 40) * Math.PI * 4)) * 90] as [number, number]).slice(0, Math.ceil(41 * pr(t, s3, s3 + 0.4)))} r={t < sg - 0.2 ? 30 : 0.01} />}
        {[0, 1].map((i) => {
          const k = (t * 0.35 + i * 0.5) % 1;
          return <Bird key={i} t={t} i={i} x={mix(-100, 2020, k)} y={330 + i * 130 + sn(t, 1.4, i) * 30} s={1.2} />;
        })}
      </Layer>
      {t < sg + 0.3 && steps}
      <Tab x={1560} y={480} s={66} k={life(t, s3 + 0.35, sg)} a={5}>
        Mala? Achoo!
      </Tab>
      <Sign t={t} a={sg} x={960} y={210} s={150} sub="say it: ni-MON-iks">
        MNEMONICS
      </Sign>
      <Flash t={t} a={C} />
    </g>
  );
};

/* 18  He walks on stage, dripping ... "What is your name?" */
const Puddle: React.FC<T & {x: number; y: number; r: number}> = ({t, x, y, r}) => (
  <g>
    <ellipse cx={x} cy={y} rx={r} ry={r * 0.14} fill="#bfe8f7" stroke="#6bb7d8" strokeWidth={4} opacity=".9" />
    <ellipse cx={x - r * 0.25} cy={y - r * 0.02} rx={r * 0.4 * (0.6 + 0.4 * ((t * 1.1) % 1))} ry={r * 0.05} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - ((t * 1.1) % 1)} />
  </g>
);
const Drips: React.FC<T & {x: number; y0: number; y1: number; w: number; n?: number; r?: number}> = ({t, x, y0, y1, w, n = 9, r = 10}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * 1.25 + rnd(i * 3)) % 1;
      return <Dropp key={i} x={x + (rnd(i * 7) - 0.5) * w} y={mix(y0 + rnd(i) * (y1 - y0) * 0.6, y1, q * q)} r={r * Math.min(1, q * 6)} o={cl((1 - q) * 5)} />;
    })}
  </g>
);
const S18: React.FC<T> = ({t}) => {
  const B = wd(18, 'Please') - 0.15,
    nm = T0 - 0.08,
    C = wd(18, 'She') - 0.05,
    hg = wd(18, 'hugs') + 0.05,
    D = wd(18, 'whispers') - 0.2,
    E = wd(18, 'What') - 0.12,
    you = wd(18, 'your') - 0.1;
  if (t < B) {
    const v = fly(t, [[L(18) - 0.4, 960, 560, 1.0], [wd(18, 'dripping') - 0.2, 900, 560, 1.1], [B, 940, 540, 1.24]]);
    const x = mix(330, 860, pr(t, L(18) - 0.4, wd(18, 'dripping'), lin)),
      w = t < wd(18, 'dripping') ? 1 : 0;
    return (
      <g>
        <Paint />
        <Place id="stage" v={v} d={1}>
          <Banner x={960} y={240} word="? ? ? ? ?" />
          {[0, 1, 2, 3, 4].map((i) => (x > 420 + i * 95 ? <Puddle key={i} t={t} x={400 + i * 95} y={972 + (i % 2) * 8} r={36} /> : null))}
          <Puddle t={t} x={x} y={966} r={60 + pr(t, wd(18, 'dripping') - 0.3, B) * 130} />
          <Kid t={t} id="soaked" x={x} y={962 - Math.abs(Math.sin(t * 7)) * 9 * w} gh={620} mood="worry" lx={0.7} a={Math.sin(t * 7) * 2.4 * w} />
          <Drips t={t} x={x} y0={560} y1={960} w={230} />
        </Place>
        <Layer v={v}>
          <Heads t={t} y={1010} n={8} s={1.2} seed={3} gap={250} x0={40} />
        </Layer>
        <Dock t={t} />
      </g>
    );
  }
  if (t < C) {
    const v = knock(fly(t, [[B, 820, 520, 1.3], [nm - 0.05, 800, 500, 1.4], [nm + 0.3, 960, 520, 1.0], [C, 960, 520, 1.05]]), t, nm, 22, 0.6);
    const flip = pr(t, nm - 0.1, nm + 0.15);
    return (
      <g>
        <Paint />
        <Place id="stage" v={v} d={1}>
          <g transform={`translate(960 240) scale(1 ${Math.abs(Math.cos(flip * Math.PI))}) translate(-960 -240)`}>
            <Banner x={960} y={240} word={flip < 0.5 ? '? ? ? ? ?' : 'M E G H A'} />
          </g>
          <Puddle t={t} x={760} y={966} r={190} />
          <Kid t={t} id="onstage" x={760} y={962} gh={620} mood={t > nm ? 'laugh' : 'happy2'} lx={0.5} a={sn(t, 1.4)} />
          <MicMan x={760} y={962} gh={620} />
          <Drips t={t} x={740} y0={600} y1={960} w={180} n={6} />
          {t > nm - 0.1 && <Kid t={t} id="hug" x={mix(1500, 1220, pr(t, nm - 0.1, C, eo))} y={962} gh={610} mood="laugh" flip />}
        </Place>
        <Layer v={v}>
          <Heads t={t} y={1000} n={8} s={1.2} seed={3} gap={250} x0={40} hop={t > nm ? 26 : 0} clap={t > nm} />
        </Layer>
        <Confetti t={t} a={nm} x={480} y={420} n={90} v={1700} />
        <Confetti t={t} a={nm + 0.08} x={1440} y={420} n={90} v={1700} seed={40} />
        <Dock t={t} s={t > nm ? 1.05 : 0.86} />
        <Flash t={t} a={B} />
      </g>
    );
  }
  if (t < D) {
    const v = knock(fly(t, [[C, 960, 540, 1.05], [hg, 960, 520, 1.22], [D, 960, 500, 1.34]]), t, hg, 14);
    const r = pr(t, C - 0.2, hg, ei);
    return (
      <g>
        <Paint />
        <Place id="stage" v={v} d={0.7}>
          <Banner x={960} y={240} word="M E G H A" />
        </Place>
        <Layer v={v}>
          <Kid t={t} id="soaked" x={1150} y={1330} gh={930} mood="happy2" lx={-0.8} a={pr(t, hg, hg + 0.2, back) * 4} />
          <Kid t={t} id="hug" x={mix(300, 910, r)} y={1340} gh={940} mood="laugh" a={mix(-4, 4, r) + sn(t, 0.8)} />
          <Splash t={t} a={hg} x={1070} y={840} n={20} v={560} r={13} />
        </Layer>
        <Confetti t={t} a={nm} x={480} y={420} n={90} v={1700} life={4} />
        <Confetti t={t} a={nm + 0.08} x={1440} y={420} n={90} v={1700} seed={40} life={4} />
      </g>
    );
  }
  if (t < E) {
    const v = fly(t, [[D, 960, 540, 1.06], [E, 990, 520, 1.24]]);
    return (
      <g>
        <Paint />
        <Place id="party_blur" v={v} d={0.5} />
        <Layer v={v}>
          <Kid t={t} id="soaked" x={1260} y={1900} gh={1660} mood={t > wd(18, 'awful') ? 'worry' : 'happy2'} lx={-0.9} />
          <Kid t={t} id="whisper" x={690} y={1900} gh={1640} mood="calm" flip lx={0.9} a={sn(t, 2.2) * 0.8} />
          <Drips t={t} x={1290} y0={300} y1={1000} w={420} n={7} r={16} />
        </Layer>
        <Flash t={t} a={D} />
      </g>
    );
  }
  const v = knock(fly(t, [[E, 980, 500, 1.08], [you, 960, 500, 1.14], [LE(18) + 0.7, 960, 480, 1.3]]), t, you, 10);
  return (
    <g>
      <Paint />
      <Place id="party_blur" v={v} d={0.5} />
      <Layer v={v}>
        <Kid t={t} id="whisper" x={330} y={1720} gh={1500} mood="worry" flip lx={0.9} />
        <Kid t={t} id="soaked" x={1020} y={1760} gh={1560} mood="shock" lx={t > you ? 0 : -0.9} />
        <Drips t={t} x={1020} y0={300} y1={1000} w={420} n={7} r={16} />
      </Layer>
      <Sticker t={t} x={1510} y={mix(-300, 460, pr(t, E + 0.1, E + 0.5, back))} s={1.45} a={5 + sn(t, 2.7) * 1.4} head="HIS NAME IS" />
      <Flash t={t} a={E} />
    </g>
  );
};

/* 19  "Sagar," he says. "It means sea." ... You were looking at the samosa. */
const S19: React.FC<T> = ({t}) => {
  const B = wd(19, 'It') - 0.12,
    sea = wd(19, 'sea') - 0.2,
    C = wd(19, 'And') - 0.1,
    dr = wd(19, 'drips') + 0.1,
    D = wd(19, 'That') - 0.15,
    kp = wd(19, 'keep') - 0.12,
    E = wd(19, 'And', 2) - 0.1,
    you = wd(19, 'you') - 0.1,
    F = wd(19, 'I') - 0.15,
    wt = wd(19, 'waiters') - 0.1,
    G = wd(19, 'You', 3) - 0.12,
    sam = wd(19, 'samosa') - 0.15,
    H = LE(19) + 1.1,
    off = H + 0.75,
    RC = H + 3.7;
  if (t < B) {
    const v = fly(t, [[L(19) - 0.4, 960, 500, 1.1], [B, 1000, 490, 1.2]]),
      n = wd(19, 'Sagar') - 0.05;
    return (
      <g>
        <Paint />
        <Place id="party_blur" v={v} d={0.5} />
        <Layer v={v}>
          <Kid t={t} id="soaked" x={700} y={1700} gh={1480} mood="happy2" lx={0.5} a={sn(t, 2)} />
          <Drips t={t} x={700} y0={300} y1={1000} w={400} n={7} r={16} />
        </Layer>
        <Sticker t={t} x={1390} y={470} s={1.75} a={4 + sn(t, 2.7) * 1.2} head="HIS NAME IS" word={t > n ? 'SAGAR' : undefined} />
        {t > n && <Shine t={t} x={1390} y={520} r={420} n={9} c="#ffb52e" />}
      </g>
    );
  }
  if (t < C) {
    const v = fly(t, [[B, 960, 620, 1.12], [C, 960, 600, 1.22]]);
    const w = mix(-900, 1500, pr(t, B, C + 0.3, lin));
    const wave = (y: number, am: number, per: number, ph: number) => {
      let d = `M-200 1300`;
      for (let x = -200; x <= 2120; x += 40) d += `L${x} ${mix(1180, y, pr(x, w + 900, w + 300)) + Math.sin(x / per + t * 5 + ph) * am}`;
      return d + 'L2120 1300Z';
    };
    const gx = w + 180,
      gy = 800 + Math.sin(gx / 120 + t * 5) * 34;
    return (
      <g>
        <Paint />
        <Place id="lobby" v={v} d={1}>
          <path d={wave(760, 40, 130, 1)} fill="#7cc8e8" stroke="#3b8fb8" strokeWidth={6} />
          <path d={wave(860, 34, 120, 0)} fill="#4fb0dc" stroke="#2f7fa8" strokeWidth={6} />
          <g transform={`translate(${gx} ${gy}) rotate(${Math.cos(gx / 120 + t * 5) * 9})`}>
            <Guest t={t} x={0} y={10} s={2.3} c="#58c39a" text="SAGAR" feel="joy" arms={1} seed={9} />
            <path d="M-190 0Q0 60 200 -24Q180 44 0 52Q-150 50 -190 0Z" fill="#ffd45c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </g>
          <path d={wave(960, 26, 100, 2)} fill="#8fdcf5" stroke="#3b8fb8" strokeWidth={6} opacity=".92" />
          {/* foam along the front edge */}
          {[...Array(22)].map((_, i) => {
            const x = w + 300 + i * 27;
            return <circle key={i} cx={x} cy={mix(1180, 860, pr(x, w + 900, w + 300)) + Math.sin(x / 120 + t * 5) * 34 + 6} r={20 + rnd(i * 5) * 16} fill="#f4fcff" />;
          })}
        </Place>
        <Tab x={560} y={230} s={110} k={popIn(t, B + 0.05)} a={-4}>
          sagar
        </Tab>
        <Tab x={1280} y={230} s={110} k={popIn(t, sea)} a={3} c="#bfeaf9">
          = sea
        </Tab>
        <Flash t={t} a={B} />
      </g>
    );
  }
  if (t < D) {
    const v = fly(t, [[C, 960, 560, 1.0], [D, 960, 640, 1.16]]);
    const [sx, sy] = at('hug', 1180, 930, 2300, 560, 1290);
    return (
      <g>
        <Paint />
        <Place id="stage" v={{...v, cx: 960, cy: 800, z: 1.55}} d={1} />
        <Layer v={v}>
          <Puddle t={t} x={600} y={950} r={mix(260, 520, pr(t, C, D, lin))} />
          <Kid t={t} id="soaked" x={520} y={930} gh={2300} mood="shock" />
          <Kid t={t} id="hug" x={1230} y={930} gh={2300} mood="shock" />
          {[0, 0.45, 0.85].map((q, i) => {
            const a = dr + q - 0.35,
              k = cl((t - a) / 0.35);
            return (
              <g key={i}>
                {k > 0 && k < 1 && <Dropp x={sx + 150 + i * 60} y={mix(-100, sy - 130, k * k)} r={46} />}
                <Splash t={t} a={a + 0.35} x={sx + 150 + i * 60} y={sy - 120} n={14} v={480} r={13} seed={i * 9} />
              </g>
            );
          })}
        </Layer>
        <Tab x={1470} y={210} s={120} k={popIn(t, dr)} a={6} c="#dff4ff">
          drip.
        </Tab>
        <Flash t={t} a={C} />
      </g>
    );
  }
  if (t < E) {
    const v = knock(fly(t, [[D, 960, 640, 1.18], [kp, 900, 640, 1.34], [E, 900, 640, 1.42]]), t, kp, 14);
    const st = kf(t, [[kp - 0.6, 0], [kp - 0.12, -90], [kp, 60], [kp + 0.35, -40]]);
    return (
      <g>
        <Paint />
        <Place id="desk" v={v} d={1}>
          <Guest t={t} x={640} y={822} s={1.95} c="#58c39a" text="SAGAR" feel="joy" seed={9} arms={t > kp ? 1 : 0} />
          <Dropp x={565} y={810} r={9} />
          {t > kp && (
            <g transform="translate(640 648) rotate(-9)">
              <rect x={-92} y={-27} width={184} height={54} rx={9} fill="#fffaf0" stroke="#e6503f" strokeWidth={6} />
              <Txt x={0} y={14} s={38} c="#e6503f">
                KEEP
              </Txt>
            </g>
          )}
          {/* the manager of her hotel wears pearls */}
          <Bell t={t} x={1010} y={822} s={1.5} look={-0.8} feel={t > kp ? 'joy' : 'calm'} cap={false} arms={[-236, -150 + st * 0.5, 110, -40]} hold={<Stamp x={-236} y={-104 + st * 0.5} s={0.8} />} ring={kp} />
          <g fill="#fff" stroke={INK} strokeWidth={3}>
            {[...Array(9)].map((_, i) => (
              <circle key={i} cx={1010 + (i - 4) * 23} cy={776 + Math.cos((i - 4) * 0.36) * 14 - 6} r={9} />
            ))}
          </g>
        </Place>
        <Flash t={t} a={D} />
      </g>
    );
  }
  if (t < F) {
    const v = fly(t, [[E, 960, 540, 1.0], [you, 960, 500, 1.1], [F, 960, 480, 1.22]]);
    const l = t > you ? 0 : 1;
    return (
      <g>
        <Paint />
        <Place id="stage" v={v} d={0.6}>
          <Banner x={960} y={250} word="M E G H A" />
        </Place>
        <Layer v={v}>
          <Kid t={t} id="gran" x={1560} y={1500} gh={1180} mood={l ? 'happy2' : 'sly'} lx={-0.9 * l} />
          <Mic x={at('gran', 1560, 1500, 1180, 44, 262)[0]} y={at('gran', 1560, 1500, 1180, 44, 262)[1] + 14} s={1.9} a={-10} />
          <Kid t={t} id="whisper" x={400} y={1530} gh={1220} mood={l ? 'calm' : 'sly'} flip lx={0.9 * l} />
          <Kid t={t} id="soaked" x={980} y={1630} gh={1240} mood={l ? 'happy2' : 'calm'} lx={-0.6 * l} />
        </Layer>
        <Tab x={960} y={950} s={150} k={popIn(t, you)} a={-2} c="#ffe07a">
          YOU?
        </Tab>
        <Flash t={t} a={E} />
      </g>
    );
  }
  /** the samosa stands exactly in front of the badge */
  const dev = (sl: number, a = 0) => {
    const [bx, by] = at('waiter', 640, 1500, 1330, 322, 392);
    return (
      <g transform={`rotate(${a} 640 1300)`}>
        <Dev t={t} x={640} y={1500} gh={1330} mood={sl > 0.4 ? 'laugh' : 'happy2'} lx={t < H ? 0.2 : 0} tray={<g />} />
        <Samosa t={t} x={bx + sl * 330 + sn(t, 1.9) * 3 * (1 - sl)} y={by + 60 + sl * sl * 1000} s={1.02} a={sl * 130} steam={false} face feel={sl > 0 ? 'shock' : 'sly'} />
      </g>
    );
  };
  if (t < G) {
    const v = fly(t, [[F, 900, 540, 1.0], [wt, 800, 510, 1.16], [G, 780, 520, 1.3]]);
    return (
      <g>
        <Paint />
        <Place id="terrace" v={v} d={0.5} />
        <Layer v={v}>{dev(0)}</Layer>
        <Sticker t={t} x={1590} y={mix(-300, 400, pr(t, wt, wt + 0.4, back))} s={1.22} a={5 + sn(t, 2.7) * 1.4} head="HIS NAME IS" boxes={3} />
        <Flash t={t} a={F} />
      </g>
    );
  }
  if (t < H) {
    const v = fly(t, [[G, 960, 540, 1.0], [H, 960, 540, 1.1]]),
      k = pr(t, G, sam + 0.2, back);
    return (
      <g>
        <Paint />
        <Place id="terrace" v={v} d={0.35} />
        <rect width={1920} height={1080} fill="#fff3cf" opacity=".55" />
        <Rays x={960} y={560} c="#ffd76a" o={0.9} a={t * 16} n={16} />
        <Glow x={960} y={560} r={760} c="#fffbe6" />
        <Layer v={v}>
          <Samosa t={t} x={960} y={840 - Math.abs(sn(t, 0.9)) * 24} s={mix(1.4, 4.1, k)} a={sn(t, 1.4) * 4} face={t > sam} feel="sly" />
        </Layer>
        <Shine t={t} x={960} y={540} r={580} n={10} c="#ffb52e" />
        <Flash t={t} a={G} />
      </g>
    );
  }
  const v = fly(t, [[H, 780, 520, 1.3], [off, 740, 540, 1.36], [off + 0.9, 900, 480, 1.12], [RC, 930, 480, 1.05]]);
  const sl = pr(t, off, off + 0.6, (x) => x * x),
    bow = kf(t, [[off + 1.5, 0], [off + 2, 1], [off + 2.5, 0]]);
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={0.5} />
      <Layer v={v}>{dev(sl, bow * 7)}</Layer>
      <Sticker t={t} x={1590} y={400} s={1.22} a={5 + sn(t, 2.7) * 1.4} head="HIS NAME IS" boxes={3} word={t > off + 0.7 ? 'DEV' : undefined} />
      {t > off + 0.7 && <Shine t={t} x={1500} y={470} r={360} n={9} c="#ffb52e" />}
      <Confetti t={t} a={off + 0.7} x={1100} y={420} n={70} v={1300} />
      <Flash t={t} a={H} />
      <Recap
        t={t}
        a={RC}
        rows={['Encoding, storage, retrieval: in, stay, out', 'Attention first, or it never reaches the desk', 'Why it goes: trace decay, interference, a missing cue', 'A retrieval cue opens the door again', 'Tie a new name to a meaning and a silly picture']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fffdf6', 960, 540]},
  {C: S2, from: [SKY, 500, 500]},
  {C: S3, k: 'dis'},
  {C: S4, k: 'zoom'},
  {C: S5, k: 'zoom'},
  {C: S6, from: [LEMON, 960, 600]},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#d9f0e4', 960, 540]},
  {C: S9, k: 'zoom'},
  {C: S10, from: ['#bcd6f7', 1110, 640]},
  {C: S11, k: 'dis'},
  {C: S12, k: 'cut'},
  {C: S13, k: 'zoom'},
  {C: S14, from: ['#dff4ff', 960, 540]},
  {C: S15, from: ['#ffffff', 960, 540]},
  {C: S16, k: 'dis'},
  {C: S17, from: [MINT, 700, 600]},
  {C: S18, from: ['#1c7a4e', 960, 540]},
  {C: S19, k: 'cut'},
];
