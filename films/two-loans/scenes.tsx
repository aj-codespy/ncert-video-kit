// "Why Did One Loan Help and the Other Hurt?"  One scene per line of script.txt.
import React from 'react';
import {CoinBurst, Confetti, Recap, GOLD, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Rays, Sparks, Streaks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Balance, Bubble, Bug, Burst, Calendar, Cash, Chai, Cloud, Cushion, Deed, Envelope, Frame, GheeTin, Hand, HANDS, INK, IVORY, Laddoo, Ledger, Loop, MAROON, MARIGOLD, NAVY, Net,
  OrderSlip, Oven, Padlock, Paint, Paper, Petals, Plant, PriceTag, FUCHSIA, SAFFRON, Sack, Scooter, Shadow, Shield, ShopSign, Sold, Sprayer, SweetBox, TermCard, Tower, Umbrella, Watch, Who, Word,
  feetFor, lin, popIn, spot, win, type Id, type Mood,
} from './cast';

type T = {t: number};

/** a painted place with things pinned to it (children use the place's own 1920 x 1080 grid) */
const Set: React.FC<{id: string; v: View; children?: any; blur?: number}> = ({id, v, children, blur = 0}) => (
  <g>
    <Place id={id} v={v} d={1}>
      {children}
    </Place>
    {blur > 0 && <rect width={1920} height={1080} fill="#fff8ec" opacity={blur} />}
  </g>
);
/** a head in a photo frame: the pose is placed so its face sits in the middle of the frame */
const FaceIn: React.FC<{t: number; id: Id; px: number; py: number; h: number; y: number; mood?: Mood; lx?: number}> = ({t, id, px, py, h, y, mood, lx}) => {
  const [fx, fy] = feetFor(id, px, py, 0, y, h);
  return <Who t={t} id={id} x={fx} y={fy} h={h} mood={mood} lx={lx} shadow={0} />;
};
/** a counter that rolls up to n */
const fmt = (n: number) => {
  const s = Math.round(n).toString();
  if (s.length <= 3) return s;
  const last = s.slice(-3),
    rest = s.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last;
};

/* 0  Dadi has one rule ... Why? */
const S0: React.FC<T> = ({t}) => {
  const one = wd(0, 'one'),
    emb = wd(0, 'embroidered'),
    nev = wd(0, 'Never'),
    bor = wd(0, 'borrow'),
    mon = wd(0, 'money'),
    last = wd(0, 'Last'),
    broke = wd(0, 'broke'),
    rich = wd(0, 'richer'),
    land = wd(0, 'land'),
    why = wd(0, 'Why');
  const v = knock(
    fly(t, [[0, 1020, 470, 1.5], [one, 1010, 500, 1.4], [emb - 0.2, 1000, 600, 1.12], [emb + 0.6, 440, 700, 1.78], [last - 0.2, 450, 690, 1.78], [last + 0.8, 1300, 600, 1.3], [land + 0.3, 1330, 600, 1.32], [why - 0.3, 1200, 600, 1.08], [LE(0) + 1, 1180, 590, 1.12]]),
    t, broke + 0.2, 6);
  // the cushion: on the sofa, then up into a close-up while the rule is stitched
  const up = pr(t, emb - 0.1, emb + 0.7, eio) * (1 - pr(t, last - 0.3, last + 0.5, eio));
  const letters = t < nev ? 0 : t < bor ? 5 * pr(t, nev, nev + 0.4, lin) : t < mon ? 5 + 6 * pr(t, bor, bor + 0.45, lin) : 11 + 5 * pr(t, mon, mon + 0.45, lin);
  const tip = pr(t, broke, broke + 0.35, back);
  const coin = popIn(t, rich, 0.4),
    drain = pr(t, land, land + 1.4, eio);
  const wag = t < emb ? sn(t, 0.55) * 3 : 0;
  // the two photo frames, up close, from "Last season" until just before "Why?"
  const fr = pr(t, last - 0.25, last + 0.45, eio) * (1 - pr(t, why - 0.55, why - 0.05, eio));
  return (
    <g>
      <Paint />
      <Set id="haveli" v={v}>
        <Glow x={560} y={420} r={420} c="#fff1c4" o={0.5 + 0.1 * sn(t, 3)} />
        {/* the photo frames on the side table */}
        <Frame x={1730} y={618} w={104} tip={tip} id="fr0">
          <FaceIn t={t} id="meera_talk" px={362} py={165} h={560} y={-62} mood={t > rich ? 'happy' : t > broke ? 'sly' : 'happy'} lx={-0.4} />
        </Frame>
        <Frame x={1850} y={618} w={104} tip={tip * 0.8} id="fr1">
          <FaceIn t={t} id="arjun_stand" px={460} py={175} h={500} y={-62} mood={t > land ? 'worry' : 'calm'} />
        </Frame>
        {coin > 0 && (
          <g transform={`translate(1730 ${520 - coin * 60}) scale(${coin})`}>
            <Glow x={0} y={0} r={90} c="#fff2a0" />
            <g transform={`scale(${Math.cos(t * 6)} 1)`}>
              <circle r={36} fill="url(#gGold)" stroke={INK} strokeWidth={4} />
              <Txt x={0} y={13} s={36} c={INK}>
                ₹
              </Txt>
            </g>
          </g>
        )}
        {drain > 0 && (
          <g transform="translate(1850 470)" opacity={1 - pr(t, why, why + 0.3)}>
            <path d="M-50 0L0 -26L50 0L0 26Z" fill="#7cc24a" stroke={INK} strokeWidth={3} />
            <path d={`M-50 0L0 -26L50 0L0 26Z`} fill="#c89a5a" stroke={INK} strokeWidth={3} transform={`scale(${drain})`} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${-20 + i * 20} ${30 + drain * 50 * (1 + i * 0.3)}l0 16`} stroke="#7cc24a" strokeWidth={6} strokeLinecap="round" opacity={1 - drain} />
            ))}
          </g>
        )}
        <Sparks t={t} n={6} x={1680} y={440} w={120} h={140} r={coin * 16} c="#fff6b0" />
        {/* the cushion, waiting on the sofa */}
        {up < 0.02 && <Cushion t={t} x={300} y={700} r={68} a={-8} letters={letters} />}
        {/* Dadi */}
        <Who t={t} id="dadi_point" x={1180} y={1030} h={820} mood={t > why - 0.2 ? 'shock' : t > broke ? 'worry' : 'proud'} lx={t > last ? 0.8 : -0.2} a={wag} talk={t < emb ? 0.6 : 0} seed={0.2} />
        {t > one - 0.1 && t < emb + 0.5 && (() => {
          const [fx, fy] = spot('dadi_point', 1180, 1030, 820, ...HANDS.dadi_point);
          return (
            <g opacity={1 - pr(t, emb, emb + 0.4)}>
              <Glow x={fx} y={fy - 20} r={70 * popIn(t, one - 0.1)} c="#fff2a0" />
              <Rays x={fx - 210} y={fy + 20} r={230 * popIn(t, one)} n={14} c="#fff3b0" o={0.75} a={t * 12} />
              <Burst t={t} x={fx - 210} y={fy + 20} a={one} r={200} />
              <g transform={`translate(${fx - 210} ${fy + 90}) scale(${popIn(t, one, 0.45)}) rotate(${-8 + sn(t, 0.6) * 4})`}>
                <Word x={0} y={0} s={210} c={GOLD} edge={MAROON}>
                  1
                </Word>
              </g>
              <Sparks t={t} n={8} x={fx - 320} y={fy - 120} w={220} h={220} c="#fff6b0" r={14 * popIn(t, one)} />
            </g>
          );
        })()}
      </Set>
      {up > 0.02 && (
        <g opacity={cl(up * 4)}>
          <Motes t={t} n={22} c="#fff6d0" o={0.6 * up} r={5} />
          <Cushion t={t} x={mix(300 * 1 + 0, 960, up)} y={mix(700, 560, up)} r={mix(100, 340, up)} a={mix(-8, -2, up) + sn(t, 3.5) * 1.2} letters={letters} needle={t > nev - 0.3 && t < last} />
        </g>
      )}
      {fr > 0 && (
        <g opacity={cl(fr * 3)}>
          <rect width={1920} height={1080} fill="#fff6e4" opacity={0.12} />
          <g transform={`translate(0 ${(1 - fr) * 500})`}>
            <path d="M-20 820H1940V1100H-20Z" fill="url(#gWood)" stroke={INK} strokeWidth={6} />
            <path d="M-20 836H1940" stroke="#f2c48a" strokeWidth={8} opacity={0.7} />
            <Frame x={720} y={840} w={300} tip={tip} id="frB0">
              <FaceIn t={t} id="meera_talk" px={362} py={165} h={1615} y={-179} mood={t > rich ? 'joy' : t > broke ? 'sly' : 'happy'} lx={0.4} />
            </Frame>
            <Frame x={1200} y={840} w={300} tip={tip * 0.8} id="frB1">
              <FaceIn t={t} id="arjun_stand" px={460} py={175} h={1442} y={-179} mood={t > land ? 'worry' : 'calm'} lx={-0.3} />
            </Frame>
            <CoinBurst t={t} a={rich} x={720} y={380} n={26} v={700} g={1600} up={1.1} r={26} />
            {t > rich && <Sparks t={t} n={8} x={560} y={200} w={320} h={260} c="#fff6b0" r={20} />}
            {t > land - 0.1 && (
              <g transform={`translate(1200 ${330}) scale(${1.9 * popIn(t, land - 0.1)})`}>
                <path d="M-60 0L0 -32L60 0L0 32Z" fill="#7cc24a" stroke={INK} strokeWidth={3} />
                <path d="M-60 0L0 -32L60 0L0 32Z" fill="#c89a5a" stroke={INK} strokeWidth={3} transform={`scale(${drain})`} />
                {[0, 1, 2, 3].map((i) => (
                  <ellipse key={i} cx={-30 + i * 20} cy={30 + drain * 60 * (1 + i * 0.3)} rx={6} ry={10} fill="#7cc24a" stroke={INK} strokeWidth={2} opacity={1 - drain} />
                ))}
              </g>
            )}
          </g>
        </g>
      )}
      <Pop t={t} a={why} x={1420} y={200} s={150} c={GOLD} edge={MAROON}>
        WHY?
      </Pop>
    </g>
  );
};

/* 1  Meera makes sweets in Jaipur, and talks fast ... Fifty thousand rupees. */
const S1: React.FC<T> = ({t}) => {
  const sw = wd(1, 'sweets'),
    fast = wd(1, 'fast'),
    wed = wd(1, 'wedding'),
    box = wd(1, 'boxes'),
    month = wd(1, 'month'),
    ghee = wd(1, 'ghee'),
    now = wd(1, 'now'),
    fifty = wd(1, 'Fifty'),
    rup = wd(1, 'rupees');
  const v = knock(
    fly(t, [[L(1) - 0.3, 1700, 560, 1.3], [L(1) + 0.35, 1000, 600, 1.12], [wed - 0.3, 960, 600, 1.1], [wed + 0.5, 760, 505, 1.3], [month + 0.6, 790, 490, 1.34], [ghee + 0.1, 1250, 500, 1.3], [fifty, 1320, 438, 1.5], [LE(1) + 1, 1330, 424, 1.56]]),
    t, ghee + 0.45, 18);
  const whip = 1 - pr(t, L(1) - 0.2, L(1) + 0.5);
  const MX = 980,
    MY = 1010,
    H = 900;
  const [mx, my] = spot('meera_talk', MX, MY, H, 352, 214);
  const slip = pr(t, wed - 0.1, wed + 0.6, eo);
  const [hx, hy] = spot('meera_talk', MX, MY, H, ...HANDS.meera_talk_l);
  const drop = pr(t, ghee - 0.05, ghee + 0.45, ei),
    sq = t > ghee + 0.45 ? Math.exp(-(t - ghee - 0.45) * 7) * Math.sin((t - ghee - 0.45) * 30) * 0.12 : 0;
  const zeros = t < fifty ? 0 : Math.min(4, Math.floor((t - fifty) / 0.22) + 1);
  const price = t < fifty ? '₹ ?' : ['₹5', '₹50', '₹500', '₹5,000', '₹50,000'][zeros];
  return (
    <g>
      <Paint />
      <Set id="kitchen" v={v}>
        {/* laddoos fill the brass pans on the stove as she talks */}
        {[...Array(14)].map((_, i) => {
          const p = popIn(t, sw + i * 0.12);
          const bx = i < 7 ? 345 : 590,
            j = i % 7;
          return p > 0 ? <Laddoo key={i} x={bx + (j - 3) * 26 + (j % 2) * 8} y={600 - Math.floor(j / 3) * 18 - p * 6} r={18 * p} /> : null;
        })}
        <Who t={t} id="meera_talk" x={MX} y={MY - Math.sin(Math.PI * cl((t - fifty - 0.9) / 0.4)) * 30} h={H} a={-4 * win(t, wed, ghee, 0.4)} mood={t > fifty ? 'shock' : 'happy'} lx={t > ghee ? 1 : -0.6} talk={t < fifty ? 1 : 0} seed={0.7} />
        {/* the talk, too fast to read: dots pour out of her */}
        {t > L(1) + 0.3 && t < wed + 0.2 &&
          [...Array(12)].map((_, i) => {
            const q = (t * (t > fast ? 2.4 : 1.2) + i / 12) % 1;
            return <circle key={i} cx={mx - 40 - q * 360} cy={my - 30 - q * 160 + Math.sin(q * 9 + i) * 26} r={10 + 6 * Math.sin(q * Math.PI)} fill={i % 3 ? '#fff' : MARIGOLD} stroke={NAVY} strokeWidth={3} opacity={Math.sin(q * Math.PI)} />;
          })}
        {/* the order slip flies into her hand */}
        {slip > 0 && <OrderSlip x={mix(-300, hx + 60, slip)} y={mix(200, hy + 120, slip) + sn(t, 2) * 4} s={0.62} a={mix(-40, -8, slip)} signed={pr(t, box, box + 0.8)} />}
        {t > month - 0.1 && t < ghee + 0.4 && <rect x={-86} y={54} width={172 * pr(t, month - 0.1, month + 0.3)} height={24} rx={5} fill={FUCHSIA} opacity={0.3} transform={`translate(${hx + 60} ${hy + 120 + sn(t, 2) * 4}) rotate(-8)`} />}
        {/* the ghee tin lands on the counter */}
        {t > ghee - 0.1 && (
          <g>
            <GheeTin x={1330} y={mix(-200, 590, drop)} s={0.62} sq={sq} />
            {drop >= 1 && <Poof t={t} a={ghee + 0.45} x={1330} y={590} r={110} n={10} c="#fff6e4" />}
            {t > now && <PriceTag t={t} x={1420} y={470} s={0.72} text={price} c={zeros >= 4 ? '#ff8a6a' : MARIGOLD} a={sn(t, 1.4) * 8 + (zeros >= 4 ? Math.exp(-(t - fifty - 0.9) * 4) * 14 * Math.sin(t * 20) : 0)} />}
          </g>
        )}
      </Set>
      <g opacity={whip}>
        <Streaks t={t} n={18} v={2600} c="#fff" o={0.6} />
      </g>
      <Pop t={t} a={fast} b={wed} x={560} y={170} s={84} c="#fff" edge={FUCHSIA} r={-4}>
        talks fast
      </Pop>
    </g>
  );
};

/* 2  Her brother Arjun grows groundnuts, and rarely talks ... Same sum. Same week. */
const S2: React.FC<T> = ({t}) => {
  const rare = wd(2, 'rarely'),
    seed = wd(2, 'seed'),
    fine = wd(2, 'fine'),
    money = wd(2, 'Money'),
    later = wd(2, 'later'),
    cred = wd(2, 'credit'),
    same = wd(2, 'Same'),
    week = wd(2, 'week');
  const v = fly(t, [[L(2) - 0.5, 960, 300, 1.25], [L(2) + 1.8, 900, 570, 1.2], [seed, 980, 590, 1.26], [money - 0.3, 1000, 600, 1.12], [cred, 1000, 600, 1.08], [same, 1000, 590, 1.1]]);
  const AX = 740,
    AY = 1015,
    H = 820;
  const [px, py] = spot('arjun_stand', AX, AY, H, ...HANDS.arjun_palm);
  const fly1 = pr(t, money, money + 0.8, eo),
    back1 = pr(t, wd(2, 'paid') - 0.1, later + 0.4, eio);
  const split = pr(t, same - 0.15, same + 0.45, eio);
  const [mxh] = spot('arjun_stand', AX, AY, H, 460, 240);
  return (
    <g>
      <Paint />
      <g>
        <Set id="field" v={v}>
          <Who t={t} id="arjun_stand" x={AX} y={AY} h={H} a={-4 * win(t, fine - 0.1, money, 0.3)} mood={t > fine ? 'happy' : 'calm'} lx={t > money ? 0.8 : -0.3} seed={0.3} />
          {/* one lonely speech dot */}
          {t > rare && t < seed + 0.3 && <Bubble x={mxh + 130} y={AY - H + 30} w={90} h={60} p={popIn(t, rare)} tx={-50} ty={60}><circle cx={0} cy={0} r={9} fill={NAVY} /></Bubble>}
          {/* the seed sack and its tag */}
          {t > seed - 0.2 && (
            <g>
              <Sack x={1200} y={mix(860, 1010, pr(t, seed - 0.2, seed + 0.2, ei))} s={0.95} full={1} />
              <Txt x={1200} y={mix(810, 960, pr(t, seed - 0.2, seed + 0.2, ei))} s={34} c={INK}>
                SEED
              </Txt>
              <PriceTag t={t} x={1260} y={790} s={0.62} text="₹50,000" />
            </g>
          )}
          {t > fine - 0.1 && t < money && (
            <Bubble x={mxh + 190} y={AY - H + 50} w={190} h={84} p={popIn(t, fine - 0.1)} tx={-90} ty={70}>
              <Txt x={0} y={16} s={44} c={NAVY}>
                fine.
              </Txt>
            </Bubble>
          )}
          {/* money now ... paid back later */}
          {t > money - 0.1 && (
            <g opacity={1 - split}>
              <path d={`M300 300Q${mix(300, 420, fly1)} 200 ${mix(300, px - 6, fly1)} ${mix(300, py - 60, fly1)}`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
              <path d={`M300 300Q${mix(300, 420, fly1)} 200 ${mix(300, px - 6, fly1)} ${mix(300, py - 60, fly1)}`} stroke={MARIGOLD} strokeWidth={18} fill="none" strokeLinecap="round" />
              <Tower x={px + 10} y={py - 10} n={8 * fly1} r={38} gap={9} />
              <Word x={300} y={250} s={64} c={MAROON} o={fly1}>
                NOW
              </Word>
              {back1 > 0 && (
                <g>
                  <path d={`M${px + 60} ${py + 60}Q1100 1000 1450 960T1700 820`} stroke={NAVY} strokeWidth={14} strokeDasharray="4 30" strokeLinecap="round" fill="none" pathLength={1000} strokeDashoffset={0} opacity={back1} />
                  <Calendar x={1720} y={720} w={190} text="LATER" a={6} c={SAFFRON} />
                </g>
              )}
            </g>
          )}
        </Set>
      </g>
      <Pop t={t} a={cred} b={same - 0.1} x={1340} y={250} s={130} c={GOLD} edge={MAROON}>
        CREDIT
      </Pop>
      {/* same sum, same week: the kitchen slides in on the left */}
      {split > 0 && (
        <g>
          <clipPath id="split2">
            <path d={`M0 0H${mix(-200, 1010, split)}L${mix(-200, 910, split)} 1080H0Z`} />
          </clipPath>
          <g clipPath="url(#split2)">
            <Set id="kitchen" v={{cx: 760, cy: 600, z: 1.2}}>
              <Who t={t} id="meera_talk" x={560} y={1010} h={860} mood="happy" lx={0.8} talk={0.5} seed={0.7} />
              <PriceTag t={t} x={330} y={470} s={0.62} text="₹50,000" />
            </Set>
          </g>
          <path d={`M${mix(-200, 1010, split)} 0L${mix(-200, 910, split)} 1080`} stroke="#fff" strokeWidth={18} />
          <path d={`M${mix(-200, 1010, split)} 0L${mix(-200, 910, split)} 1080`} stroke={MARIGOLD} strokeWidth={8} />
          {t > week - 0.1 && (
            <g transform={`translate(960 900) scale(${popIn(t, week - 0.1)})`}>
              <rect x={-330} y={-60} width={660} height={120} rx={30} fill={IVORY} stroke={INK} strokeWidth={6} />
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <g key={i}>
                  {i === 2 && <circle cx={-270 + i * 90} cy={0} r={40} fill={FUCHSIA} />}
                  <Txt x={-270 + i * 90} y={16} s={44} c={i === 2 ? '#fff' : INK}>
                    {d}
                  </Txt>
                </g>
              ))}
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* 3  Meera goes to a bank ... That guarantee is called collateral. */
const S3: React.FC<T> = ({t}) => {
  const what = wd(3, 'What'),
    off = wd(3, 'off'),
    oven = wd(3, 'oven'),
    sc = wd(3, 'scooter'),
    op = wd(3, 'opinions'),
    keeps = wd(3, 'keeps'),
    sell = wd(3, 'sell'),
    fails = wd(3, 'fails'),
    coll = wd(3, 'collateral');
  const walk = pr(t, L(3) - 0.3, L(3) + 2.2, eo);
  const MX = mix(300, 860, walk),
    MY = 1010,
    H = 860;
  const v = knock(
    fly(t, [[L(3) - 0.4, 520, 535, 1.3], [L(3) + 2.2, 900, 575, 1.18], [oven - 0.3, 960, 560, 1.08], [keeps - 0.4, 1060, 600, 1.2], [keeps + 0.3, 1120, 560, 1.36], [sell - 0.3, 760, 460, 1.4], [fails + 0.4, 760, 460, 1.45], [coll - 0.2, 1040, 560, 1.22], [LE(3) + 1, 1060, 560, 1.26]]),
    t, keeps + 0.25, 10);
  const bob = Math.abs(Math.sin(t * 7)) * 10 * (walk < 1 ? 1 : 0);
  const [hx, hy] = spot('meera_talk', MX, MY, H, ...HANDS.meera_talk_l, true);
  const icons = [oven, sc, op];
  const slide = pr(t, keeps - 0.6, keeps + 0.1, eio);
  const lock = t > keeps + 0.05 ? 0 : 1;
  const icoOut = pr(t, keeps - 0.8, keeps - 0.4);
  return (
    <g>
      <Paint />
      <Set id="bank" v={v}>
        <Glow x={760} y={300} r={420} c="#fff7d8" o={0.35} />
        {/* the counter's drawer and lock */}
        {t > keeps - 0.8 && (
          <g>
            <Paper x={mix(hx + 60, 1290, slide)} y={mix(hy - 40, 540, slide)} w={mix(140, 90, slide)} a={mix(-10, 4, slide)} title="SCOOTER" lines={3} c={MAROON} />
            {slide >= 1 && <Padlock x={1290} y={548} s={0.6 * popIn(t, keeps)} open={0} glow={pr(t, coll, coll + 0.3) * (0.7 + 0.3 * sn(t, 0.5))} />}
          </g>
        )}
        <Who t={t} id="meera_talk" x={MX} y={MY - bob} h={H} flip={t > keeps - 0.6} mood={t > fails ? 'worry' : t > op ? 'proud' : t > what ? 'sly' : 'happy'} lx={t > keeps - 0.6 ? 0.8 : 0.6} talk={t > oven - 0.2 && t < keeps ? 0.8 : 0} seed={0.7} />
        {/* what if the wedding is called off? */}
        {t > what - 0.1 && t < oven && (
          <Bubble x={1360} y={300} w={330} h={220} p={popIn(t, what - 0.1) * (1 - pr(t, oven - 0.3, oven))} tx={-60} ty={170} think>
            <g transform={`translate(0 40) rotate(${pr(t, off, off + 0.5, ei) * 70} 70 0)`}>
              <path d="M-80 0V-110M80 0V-110" stroke={INK} strokeWidth={14} strokeLinecap="round" />
              <path d="M-80 0V-110M80 0V-110" stroke={FUCHSIA} strokeWidth={8} strokeLinecap="round" />
              <path d="M-96 -110Q0 -190 96 -110" stroke={SAFFRON} strokeWidth={22} fill="none" strokeLinecap="round" strokeDasharray="2 22" />
              <path d="M-100 0H100" stroke={INK} strokeWidth={10} strokeLinecap="round" />
            </g>
          </Bubble>
        )}
        {/* what she owns */}
        {icons.map((a, i) => {
          const p = popIn(t, a) * (i === 1 ? 1 : 1 - icoOut);
          if (p <= 0) return null;
          const x = [1080, 1330, 1580][i] - (i === 1 ? slide * 0 : 0),
            y = 330 + sn(t, 2.4, i * 0.3) * 8;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${p * (i === 1 ? 1 - slide : 1)})`}>
              <circle r={110} fill="#fff" opacity=".85" stroke={NAVY} strokeWidth={5} />
              {i === 0 && <Oven x={0} y={70} s={0.45} />}
              {i === 1 && <Scooter t={t} x={0} y={66} s={0.42} />}
              {i === 2 && (
                <g transform={`rotate(${sn(t, 0.18) * 6})`}>
                  <Bubble x={0} y={-6} w={150} h={110}>
                    <Txt x={0} y={26} s={78} c="#e8452f">
                      !!
                    </Txt>
                  </Bubble>
                </g>
              )}
            </g>
          );
        })}
      </Set>
      {/* her scooter, parked outside: the bank may sell it */}
      {t > sell - 0.3 && t < coll + 0.2 && (
        <g transform={`translate(400 330) scale(${popIn(t, sell - 0.3) * (1 - pr(t, coll - 0.2, coll + 0.2, ei))})`}>
          <clipPath id="ins3">
            <circle r={230} />
          </clipPath>
          <circle r={244} fill="#fff" stroke={NAVY} strokeWidth={6} />
          <g clipPath="url(#ins3)">
            <g transform="translate(-960 -540)">
              <Set id="bank" v={{cx: 560, cy: 360, z: 1.5}} />
            </g>
            <Scooter t={t} x={0} y={150} s={0.62} tag={pr(t, sell, sell + 0.5, back)} />
          </g>
          <g transform="translate(0 280)">
            <rect x={-130} y={-40} width={260} height={80} rx={40} fill={NAVY} />
            <Txt x={0} y={16} s={44} c="#fff">
              outside
            </Txt>
          </g>
        </g>
      )}
      <Pop t={t} a={coll} x={1300} y={170} s={110} c={GOLD} edge={MAROON}>
        COLLATERAL
      </Pop>
    </g>
  );
};

/* 4  Then the small print ... make up the terms of credit. */
const TERMS = [
  {w: 'Interest', title: 'INTEREST', note: 'a year', icon: 'pct', c: '#e8452f'},
  {w: 'collateral', title: 'COLLATERAL', note: 'scooter papers', icon: 'lock', c: FUCHSIA},
  {w: 'papers', title: 'PAPERS', note: 'every page', icon: 'sign', c: '#3e55b8'},
  {w: 'repayment', title: 'REPAYMENT', note: 'in 1 month', icon: 'cal', c: SAFFRON},
];
const S4: React.FC<T> = ({t}) => {
  const print = wd(4, 'print'),
    tw = wd(4, 'Twelve'),
    sig = wd(4, 'signature'),
    page = wd(4, 'page'),
    rep = wd(4, 'Repay'),
    int = wd(4, 'Interest'),
    terms = wd(4, 'terms');
  // shot 1: Meera behind the counter reading; shot 2: the contract fills the screen; shot 3: four cards
  const v = fly(t, [[L(4) - 0.4, 1150, 520, 1.15], [print, 1180, 470, 1.4], [int, 1180, 470, 1.45], [LE(4) + 1, 1100, 520, 1.3]]);
  const close = pr(t, print - 0.2, print + 0.5, eio) * (1 - pr(t, int - 0.5, int, eio));
  const MX = 1180,
    MY = 1060,
    H = 940;
  const [lx, ly] = spot('meera_read', MX, MY, H, ...HANDS.meera_read_l),
    [rx, ry] = spot('meera_read', MX, MY, H, ...HANDS.meera_read_r);
  const scroll = kf(t, [[sig - 0.2, 0], [page + 0.3, -620], [rep, -760]]);
  const deal = (i: number) => pr(t, wd(4, TERMS[i].w) - 0.05, wd(4, TERMS[i].w) + 0.45, eo);
  const stack = pr(t, terms - 0.2, terms + 0.5, eio);
  return (
    <g>
      <Paint />
      <Set id="bank" v={v} blur={0.25 * close + 0.35 * pr(t, int - 0.3, int + 0.3)}>
        <Who t={t} id="meera_read" x={MX} y={MY} h={H} mood={t > tw ? 'worry' : 'calm'} ly={0.6} lx={0.3} seed={0.7} />
        <g transform={`translate(${(lx + rx) / 2} ${(ly + ry) / 2 + 6}) rotate(${sn(t, 3) * 1.5})`}>
          <rect x={-(rx - lx) / 2 - 6} y={-66} width={rx - lx + 12} height={132} rx={5} fill="url(#gPaper)" stroke={INK} strokeWidth={3} />
          {[...Array(5)].map((_, i) => (
            <path key={i} d={`M${-(rx - lx) / 2 + 12} ${-46 + i * 22}H${i % 3 === 2 ? 0 : (rx - lx) / 2 - 12}`} stroke="#c9b48c" strokeWidth={5} strokeLinecap="round" />
          ))}
        </g>
        <Over id="ov4" at={[[lx, ly, 34], [rx, ry, 30]]}>
          <Who t={t} id="meera_read" x={MX} y={MY} h={H} mood={t > tw ? 'worry' : 'calm'} ly={0.6} lx={0.3} seed={0.7} shadow={0} />
        </Over>
      </Set>
      {/* the contract, up close: a long page that scrolls */}
      {close > 0 && (
        <g opacity={cl(close * 3)} transform={`translate(1130 ${mix(1400, 560, close)}) rotate(${-3 + sn(t, 4) * 0.6})`}>
          <rect x={-410 + 16} y={-500 + 18} width={820} height={1000} rx={16} fill="#3a2a20" opacity=".2" />
          <clipPath id="c4">
            <rect x={-410} y={-500} width={820} height={1000} rx={16} />
          </clipPath>
          <rect x={-410} y={-500} width={820} height={1000} rx={16} fill="url(#gPaper)" stroke={INK} strokeWidth={8} />
          <g clipPath="url(#c4)">
            <g transform={`translate(0 ${scroll})`}>
              <Txt x={0} y={-400} s={56} c={NAVY}>
                LOAN AGREEMENT
              </Txt>
              {[...Array(30)].map((_, i) => (
                <path key={i} d={`M-330 ${-330 + i * 52}H${i % 4 === 3 ? 60 : 330}`} stroke="#d9c8a6" strokeWidth={10} strokeLinecap="round" />
              ))}
              {t > tw - 0.1 && (
                <g transform={`translate(0 -190) scale(${popIn(t, tw - 0.1)})`}>
                  <rect x={-310} y={-70} width={620} height={130} rx={20} fill="#fff2b0" stroke="#e8452f" strokeWidth={6} />
                  <Txt x={0} y={22} s={78} c="#e8452f">
                    12% A YEAR
                  </Txt>
                </g>
              )}
              {[0, 1, 2, 3].map((i) => (
                <g key={i} transform={`translate(0 ${120 + i * 240})`}>
                  <rect x={-330} y={-60} width={660} height={110} rx={16} fill={t > sig + i * 0.35 ? '#e8f0ff' : 'none'} />
                  <path d="M-250 20H250" stroke={NAVY} strokeWidth={4} />
                  <Txt x={-290} y={30} s={34} c={NAVY}>
                    X
                  </Txt>
                  <path d="M-200 10q30 -50 60 -10t50 -10t40 6t70 -24" stroke={NAVY} strokeWidth={7} fill="none" strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - pr(t, sig + i * 0.35, sig + i * 0.35 + 0.4))} />
                  {i === 2 && <rect x={-330} y={-250} width={660} height={120} fill="url(#gPaper)" />}
                </g>
              ))}
              {t > rep - 0.1 && (
                <g transform={`translate(0 1150) scale(${popIn(t, rep - 0.1)})`}>
                  <rect x={-330} y={-70} width={660} height={130} rx={20} fill="#ffe2c0" stroke={SAFFRON} strokeWidth={6} />
                  <Txt x={0} y={22} s={64} c="#c0650a">
                    REPAY IN 1 MONTH
                  </Txt>
                </g>
              )}
            </g>
          </g>
        </g>
      )}
      <Pop t={t} a={print} b={tw + 0.4} x={420} y={460} s={68} c="#fff" edge={NAVY} r={-5}>
        the small print
      </Pop>
      {/* the four terms, dealt like cards, then stacked */}
      {TERMS.map((c, i) => {
        const p = deal(i);
        if (p <= 0) return null;
        const x = mix(mix(1800, 300 + i * 440, p), 1450 + i * 14, stack),
          y = mix(mix(1300, 600, p), 600 - i * 10, stack),
          a = mix(mix(30, (i - 1.5) * 4, p), (i - 1.5) * 3, stack);
        return <TermCard key={i} x={x} y={y} s={mix(0.95, 0.9, stack)} a={a} c={c.c} title={c.title} note={c.note} icon={c.icon} />;
      })}
      {stack > 0 && (
        <g transform={`translate(960 ${960 + (1 - stack) * 30}) scale(${popIn(t, terms + 0.2)})`}>
          <rect x={-420} y={-80} width={840} height={150} rx={40} fill={NAVY} stroke="#fff" strokeWidth={8} />
          <Txt x={0} y={22} s={78} c={GOLD}>
            TERMS OF CREDIT
          </Txt>
        </g>
      )}
    </g>
  );
};

/** the same person drawn again, clipped to small circles: puts their fingers back in front of what they hold */
const Over: React.FC<{id: string; at: [number, number, number][]; children: any}> = ({id, at, children}) => (
  <g>
    <clipPath id={id}>
      {at.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} />
      ))}
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

/* 5  Arjun skips the bank ... A formality, he says, kindly. */
const S5: React.FC<T> = ({t}) => {
  const skips = wd(5, 'skips'),
    town = wd(5, 'town'),
    forms = wd(5, 'forms'),
    but = wd(5, 'But'),
    door = wd(5, 'door'),
    tea = wd(5, 'tea'),
    cash = wd(5, 'cash'),
    ten = wd(5, 'ten'),
    keeps = wd(5, 'keeps'),
    land = wd(5, 'land'),
    form = wd(5, 'formality'),
    kind = wd(5, 'kindly');
  const walk = pr(t, L(5) - 0.3, but + 0.4, eio);
  const AX = mix(1700, 860, walk),
    AY = 1000,
    H = 820;
  const bob = walk > 0 && walk < 1 ? Math.abs(Math.sin(t * 6.5)) * 12 : 0;
  const v = fly(t, [[L(5) - 0.4, 1350, 600, 1.2], [but - 0.2, 1100, 620, 1.12], [door, 700, 580, 1.25], [cash, 720, 560, 1.2], [keeps - 0.2, 760, 530, 1.24], [kind, 720, 530, 1.24], [LE(5) + 1, 660, 560, 1.2]]);
  const open = pr(t, door - 0.2, door + 0.5, eo) * (1 - pr(t, kind + 0.2, kind + 1.2, eio));
  const [px, py] = spot('arjun_stand', AX, AY - bob, H, ...HANDS.arjun_palm);
  const cup = pr(t, tea - 0.1, tea + 0.8, eio),
    money = pr(t, cash, cash + 0.8, eio);
  const reach = kf(t, [[land - 0.6, 0], [land, 1], [land + 0.5, 1], [land + 1.3, 0]]);
  const take = t > land + 0.5;
  // where the deed starts: Arjun's pocket; where the hand meets it
  const [kx, ky] = spot('arjun_stand', AX, AY, H, 600, 760);
  const dx = take ? mix(kx - 60, 420, pr(t, land + 0.5, land + 1.3, eio)) : mix(kx, kx - 60, pr(t, land - 0.6, land, eo)),
    dy = take ? mix(ky - 60, 640, pr(t, land + 0.5, land + 1.3, eio)) : mix(ky, ky - 60, pr(t, land - 0.6, land, eo));
  const pile = pr(t, forms - 0.2, forms + 1.2, eo);
  return (
    <g>
      <Paint />
      <Set id="lane" v={v}>
        {/* the blue door opens: the cool inside, then the door swings in */}
        {open > 0 && (
          <g>
            <defs>
              <linearGradient id="room5" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#9a5e34" />
                <stop offset=".35" stopColor="#f0b868" />
                <stop offset="1" stopColor="#c0783a" />
              </linearGradient>
            </defs>
            <rect x={352} y={356} width={192} height={420} fill="url(#room5)" stroke={INK} strokeWidth={4} />
            <path d="M352 700H544V776H352Z" fill="#a8602a" opacity=".6" />
            <Glow x={450} y={480} r={160} c="#fff2c0" o={0.7} />
            {/* a marigold toran across the doorway, and a brass lamp glowing inside */}
            <path d="M462 620q-26 30 -10 56h20q16 -26 -10 -56z" fill="url(#gGold)" stroke={INK} strokeWidth={3} />
            <Glow x={462} y={600} r={50} c="#fff2a0" o={0.8 + 0.15 * sn(t, 0.7)} />
            <path d="M472 588q-10 -16 0 -24q10 8 0 24z" fill="#ffb02e" />
            {[...Array(9)].map((_, i) => (
              <circle key={i} cx={360 + i * 22} cy={364 + Math.sin((i / 8) * Math.PI) * 26} r={11} fill={i % 2 ? '#ffc21a' : '#f39a1e'} stroke={INK} strokeWidth={2.5} />
            ))}
            <path d={`M352 356L${mix(544, 420, open)} ${mix(356, 336, open)}V${mix(776, 796, open)}L352 776Z`} fill="#3f7fc2" stroke={INK} strokeWidth={5} />
            <path d={`M362 380L${mix(530, 410, open)} ${mix(380, 362, open)}V${mix(560, 566, open)}L362 560Z`} fill="none" stroke="#2a5a92" strokeWidth={5} />
          </g>
        )}
        {/* the kindly hand from the doorway */}
        {t > tea - 0.1 && <Chai t={t} x={mix(450, px + 10, cup)} y={mix(560, py - 6, cup) - Math.sin(cup * Math.PI) * 80} s={0.55} />}
        {t > cash && money < 1 && <Cash x={mix(450, spot('arjun_stand', AX, AY, H, 512, 455)[0], money)} y={mix(600, spot('arjun_stand', AX, AY, H, 512, 455)[1], money) - Math.sin(money * Math.PI) * 120} s={mix(0.4, 0.2, money)} label="" />}
        <Who t={t} id="arjun_stand" x={AX} y={AY - bob - Math.sin(Math.PI * cl((t - tea) / 0.5)) * 30} h={H} mood={t > form ? 'happy' : t > tea ? 'happy' : 'calm'} lx={walk < 1 ? -0.8 : -0.6} a={-6 * win(t, kind - 0.2, kind + 1.2, 0.3) + 3 * win(t, keeps, land, 0.3)} sq={-0.02 * win(t, land, land + 0.6, 0.2)} seed={0.3} />
        <clipPath id="door5">
          <rect x={424} y={0} width={2000} height={1200} />
        </clipPath>
        <g clipPath="url(#door5)">
          {reach > 0 && <Hand x={take ? dx - 83 : mix(300, dx - 110, reach)} y={dy} s={0.55} grip={take ? 1 : 0} arm={900} />}
          {t > keeps - 0.2 && <Deed x={dx} y={dy} s={0.42 * popIn(t, keeps - 0.2) * (1 - pr(t, land + 1.0, land + 1.3))} a={-10} />}
        </g>
        {money >= 1 && (() => {
          const [qx, qy] = spot('arjun_stand', AX, AY - bob, H, 512, 455);
          return <Cash x={qx} y={qy} s={0.2} a={-80} label="" />;
        })()}
        {t > ten - 0.2 && t < keeps && (
          <g transform={`translate(${AX + 260} 300) scale(${popIn(t, ten - 0.2) * (1 - pr(t, keeps - 0.3, keeps))})`}>
            <Watch x={0} y={0} r={110} p={cl((t - ten + 0.2) / 1.3) * (10 / 60)} />
            <Word x={0} y={180} s={60} c={NAVY}>
              10 MIN
            </Word>
          </g>
        )}
        {t > form && <Word x={AX + 300} y={360} s={56} c={FUCHSIA} o={pr(t, form, form + 0.3) * (1 - pr(t, kind + 1.4, kind + 1.8))} r={-4}>
          “a formality”
        </Word>}
      </Set>
      {/* the bank, far away in town, wanting forms */}
      {t > skips - 0.1 && t < but + 0.2 && (
        <g transform={`translate(560 330) scale(${popIn(t, skips - 0.1) * (1 - pr(t, but - 0.2, but + 0.2, ei))})`}>
          <clipPath id="ins5">
            <circle r={230} />
          </clipPath>
          <circle r={242} fill="#fff" stroke={NAVY} strokeWidth={6} />
          <g clipPath="url(#ins5)">
            <g transform="translate(-960 -560) scale(1)">
              <Set id="bank" v={{cx: 1300, cy: 520, z: 1.25}} />
            </g>
            {[...Array(18)].map((_, i) => {
              const p = cl(pile * 18 - i);
              return p > 0 ? <Paper key={i} x={-60 + (i % 3) * 60 + rnd(i) * 20} y={180 - Math.floor(i / 3) * 52 - (1 - p) * 200} w={90} a={(rnd(i * 3) - 0.5) * 30} title="FORM" lines={3} /> : null;
            })}
          </g>
          {t > town && (
            <g transform={`translate(0 290) scale(${popIn(t, town)})`}>
              <rect x={-120} y={-40} width={240} height={80} rx={40} fill={NAVY} />
              <Txt x={0} y={16} s={44} c="#fff">
                in town
              </Txt>
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* 6  Meera's month is loud ... Credit made her bigger. */
const S6: React.FC<T> = ({t}) => {
  const loud = wd(6, 'loud'),
    guests = wd(6, 'guests'),
    nin = wd(6, 'ninety'),
    uncle = wd(6, 'uncle'),
    rest = wd(6, 'rest'),
    pays = wd(6, 'pays'),
    lakh = wd(6, 'lakh'),
    rep = wd(6, 'repays'),
    int = wd(6, 'interest'),
    sc = wd(6, 'scooter'),
    back6 = wd(6, 'back'),
    cred = wd(6, 'Credit'),
    big = wd(6, 'bigger');
  const kit = pr(t, cred - 0.4, cred + 0.2, eio);
  const stride = pr(t, L(6) - 0.3, guests + 0.4, eio);
  const MX = mix(240, 620, stride),
    MY = 1010,
    H = 860;
  const bob = stride > 0 && stride < 1 ? Math.abs(Math.sin(t * 7)) * 12 : 0;
  const v = knock(fly(t, [[L(6) - 0.4, 700, 600, 1.25], [guests, 900, 600, 1.12], [uncle - 0.3, 1130, 575, 1.2], [rest + 0.4, 1150, 572, 1.2], [lakh, 960, 560, 1.1], [rep, 820, 575, 1.2], [cred - 0.4, 760, 565, 1.22]]), t, lakh, 12);
  const [hx, hy] = spot('meera_carry', MX, MY - bob, H, ...HANDS.meera_carry),
    [tx, ty] = spot('meera_talk', MX + 40, MY, H, ...HANDS.meera_talk_l, true);
  const carried = Math.min(5, 2 + Math.floor(Math.max(0, t - L(6)) / 0.5));
  const eaten = t < guests ? 0 : Math.round(490 * pr(t, guests, nin + 0.3, lin));
  const left = 500 - eaten - (t > uncle + 0.4 ? 10 : 0);
  const grab = kf(t, [[uncle - 0.4, 0], [uncle + 0.1, 1], [uncle + 0.4, 1], [rest + 0.6, 0]]);
  const sum = pr(t, rep + 0.15, rep + 0.6, eo),
    wq = pr(t, int - 0.15, int + 0.25, eo),
    away = pr(t, int + 0.4, int + 1.1, ei);
  const paper = pr(t, sc, back6 + 0.3, eio);
  return (
    <g>
      <Paint />
      {kit < 1 && (
        <Set id="wedding" v={v}>
          <Petals t={t} n={16} />
          {/* fairy lights flash with the music */}
          {[...Array(10)].map((_, i) => (
            <Glow key={i} x={60 + i * 120} y={90 + Math.sin(i * 0.8) * 40} r={30 + 14 * Math.abs(sn(t, 0.45, i * 0.2))} c={i % 2 ? '#fff2a0' : '#ffb3d6'} o={t > loud ? 0.9 : 0.4} />
          ))}
          {/* the pile of boxes on the lawn, eaten away */}
          {[...Array(15)].map((_, i) => {
            const row = i < 5 ? 0 : i < 9 ? 1 : i < 12 ? 2 : i < 14 ? 3 : 4,
              k = [0, 5, 9, 12, 14][row],
              j = i - k,
              n = [5, 4, 3, 2, 1][row];
            const share = Math.ceil((left / 500) * 15);
            if (15 - i > share && !(t > uncle - 0.1 && t < uncle + 0.4 && i < 1)) return null;
            return <SweetBox key={i} x={1240 + (j - (n - 1) / 2) * 104} y={760 - row * 46} w={100} />;
          })}
          {/* the counter of boxes eaten */}
          {t > guests - 0.1 && t < pays && (
            <g transform={`translate(1240 380) scale(${popIn(t, guests - 0.1) * (1 - pr(t, pays - 0.3, pays))})`}>
              <rect x={-170} y={-70} width={340} height={140} rx={30} fill={IVORY} stroke={INK} strokeWidth={6} />
              <SweetBox x={-110} y={30} w={80} />
              <Txt x={40} y={28} s={78} c={MAROON}>
                {String(eaten + (t > uncle + 0.4 ? 10 : 0))}
              </Txt>
            </g>
          )}
          {/* the groom's uncle helps himself */}
          {grab > 0 && (
            <g>
              <Hand x={mix(2100, 1400, grab)} y={700} s={0.7} a={180} grip={t > uncle + 0.1 ? 1 : 0} plump sleeve="#ffe08a" arm={950} />
              {t > uncle + 0.1 && <SweetBox x={mix(2100, 1400, grab) - 90} y={712} w={100} a={sn(t, 0.3) * 6} />}
            </g>
          )}
          {t < pays ? (
            <Who t={t} id="meera_carry" x={MX} y={MY - bob} h={H} mood={t > uncle + 0.2 ? 'shock' : 'happy'} lx={0.6} seed={0.7} />
          ) : (
            <Who t={t} id="meera_talk" x={MX + 40} y={MY - Math.sin(Math.PI * cl((t - lakh) / 0.45)) * 40} h={H} flip mood={t > back6 ? 'joy' : t > rep ? 'proud' : 'happy'} lx={0.5} ly={-0.5} talk={t > rep && t < back6 ? 0.6 : 0} seed={0.7} />
          )}
          {/* the tower she carries, sitting on her forearms */}
          {t < pays &&
            [...Array(t < guests + 0.6 ? Math.min(5, carried) : 2)].map((_, i) => <SweetBox key={i} x={hx + 20 + sn(t, 1.4, i * 0.1) * i * 0.8} y={hy - 8 - i * 30 - (1 - popIn(t, L(6) + (i - 2) * 0.5)) * 40} w={130} a={sn(t, 0.7, i * 0.2) * 1.2} />)}
          {t < pays && <Over id="ov6" at={[[hx + 60, hy - 4, 34]]}><Who t={t} id="meera_carry" x={MX} y={MY - bob} h={H} shadow={0} seed={0.7} /></Over>}
          {/* one lakh rains down */}
          <CoinBurst t={t} a={lakh} x={1000} y={-60} n={46} v={500} g={1400} up={-0.3} r={30} />
          {t > lakh && t < rep + 0.2 && (
            <g transform={`translate(1250 330) scale(${0.8 * popIn(t, lakh) * (1 - pr(t, rep - 0.2, rep + 0.2))})`}>
              <rect x={-250} y={-70} width={500} height={140} rx={30} fill="url(#gGold)" stroke={INK} strokeWidth={6} />
              <Txt x={0} y={28} s={80} c={MAROON}>
                ₹1,00,000
              </Txt>
            </g>
          )}
          {/* she pays back */}
          {sum > 0 && away < 1 && (
            <g transform={`translate(${mix(1250, 2400, away)} ${mix(330, 160, away)}) scale(${0.8 * sum}) rotate(${away * 10})`}>
              <rect x={-mix(210, 330, wq)} y={-80} width={mix(420, 660, wq)} height={160} rx={34} fill={IVORY} stroke={INK} strokeWidth={6} />
              <Txt x={mix(0, -90, wq)} y={26} s={66} c={NAVY}>
                ₹50,000
              </Txt>
              <Txt x={190} y={26} s={66} c="#e8452f">
                {wq > 0.5 ? '+ ₹500' : ''}
              </Txt>
            </g>
          )}
          {paper > 0 && (
            <g>
              <Paper x={mix(2100, tx, paper)} y={mix(200, ty - 70, paper) - Math.sin(paper * Math.PI) * 150} w={110} a={mix(30, -8, paper) + (1 - paper) * 360} title="SCOOTER" lines={3} c={MAROON} />
              {paper > 0.6 && <Padlock x={tx - 110} y={ty - 40} s={0.5 * (1 - pr(t, back6 + 0.6, back6 + 1.1))} open={pr(t, back6, back6 + 0.3)} />}
            </g>
          )}
        </Set>
      )}
      {/* credit made her bigger: back in the kitchen, with a bigger sign and a second oven */}
      {kit > 0 && (
        <g opacity={kit}>
          <Set id="kitchen" v={fly(t, [[cred - 0.4, 1000, 520, 1.3], [LE(6) + 1, 960, 540, 1.12]])}>
            <Oven x={1560} y={820} s={popIn(t, big - 0.1) * 0.9} glow={0.8} />
            <Who t={t} id="meera_talk" x={1120} y={1010} h={880} mood="proud" lx={-0.6} ly={-0.6} seed={0.7} />
            <ShopSign t={t} x={560} y={250} s={mix(0.6, 1.05, pr(t, big - 0.2, big + 0.5, back))} big={pr(t, big, big + 0.4)} />
            <Confetti t={t} a={big} x={560} y={250} n={60} v={1100} life={2.6} />
          </Set>
        </g>
      )}
    </g>
  );
};

/* 7  Arjun's season is quiet ... Nobody did anything wrong. */
const S7: React.FC<T> = ({t}) => {
  const green = wd(7, 'green'),
    pests = wd(7, 'pests'),
    sp1 = wd(7, 'sprays'),
    sp2 = wd(7, 'again'),
    half = wd(7, 'half'),
    lost = wd(7, 'lost'),
    nob = wd(7, 'Nobody');
  const v = fly(t, [[L(7) - 0.4, 600, 520, 1.25], [green, 760, 600, 1.3], [pests, 900, 660, 1.4], [sp2 + 0.4, 1000, 650, 1.42], [lost, 960, 640, 1.2], [nob, 1000, 660, 1.26], [LE(7) + 1, 1010, 660, 1.27]], t > nob ? 0.2 : 1);
  const grow = 0.35 + 0.65 * pr(t, L(7) + 0.5, green + 0.6, eo);
  const dry = pr(t, half - 0.3, lost + 0.5, eio);
  const AX = 1260,
    AY = 1030,
    H = 860;
  const [rx, ry] = spot('arjun_kneel', AX, AY, H, ...HANDS.arjun_kneel_r);
  const mist = (a: number) => (t > a && t < a + 0.9 ? Math.sin(((t - a) / 0.9) * Math.PI) : 0);
  const bugs = pr(t, pests, pests + 1.2, eo) * (1 - pr(t, nob - 0.4, nob + 0.4));
  // the sun crosses the sky: a season in a few seconds
  const sun = pr(t, L(7), lost, lin);
  return (
    <g>
      <Paint />
      <Set id="field" v={v}>
        <g transform={`translate(${mix(200, 1500, sun)} ${300 - Math.sin(sun * Math.PI) * 180})`}>
          <Glow x={0} y={0} r={200} c="#fff6c8" />
          <circle r={56} fill="#fff3a0" stroke="#ffd23a" strokeWidth={8} />
        </g>
        {/* drying: the painted rows turn straw-coloured */}
        <rect x={-100} y={640} width={2200} height={460} fill="#d9a83a" opacity={dry * 0.42} style={{mixBlendMode: 'multiply'}} />
        {[...Array(12)].map((_, i) => (
          <Plant key={i} t={t} x={180 + i * 150 + (i % 2) * 30} y={1000 + (i % 3) * 22} s={1.3} life={i % 2 ? 1 - dry : 1 - dry * (i % 4 === 0 ? 1 : 0.4)} grow={grow} seed={i * 0.37} />
        ))}
        {/* falling leaves */}
        {dry > 0.1 &&
          [...Array(10)].map((_, i) => {
            const q = ((t - half) * 0.5 + rnd(i)) % 1;
            return <ellipse key={i} cx={200 + rnd(i * 3) * 1500 + Math.sin(q * 6 + i) * 30} cy={880 + q * 200} rx={10} ry={6} fill="#e8c24a" stroke="#8a6a1a" strokeWidth={2} opacity={dry * (1 - q)} transform={`rotate(${q * 300})`} />;
          })}
        {bugs > 0 &&
          [...Array(7)].map((_, i) => <Bug key={i} t={t} x={mix(-200, 260 + i * 140, bugs) + sn(t, 1.4, i * 0.3) * 10} y={990 + (i % 3) * 26} s={0.9} seed={i} mood={t > sp1 && t < sp1 + 0.6 ? 'shock' : 'munch'} />)}
        <Who t={t} id="arjun_kneel" x={AX} y={AY} h={H} mood={t > lost ? 'sad' : t > pests ? 'worry' : 'calm'} ly={0.6} lx={-0.4} seed={0.3} />
        {t > pests + 0.4 && t < nob && <Sprayer t={t} x={rx - 6} y={ry - 20} s={0.55} mist={Math.max(mist(sp1), mist(sp2))} a={-20} />}
        {t > pests + 0.4 && t < nob && <Over id="ov7" at={[[rx, ry - 8, 26]]}><Who t={t} id="arjun_kneel" x={AX} y={AY} h={H} shadow={0} seed={0.3} /></Over>}
      </Set>
      {t > half && t < nob - 0.2 && (
        <g transform={`translate(400 260) scale(${popIn(t, half)})`}>
          <circle r={110} fill={IVORY} stroke={INK} strokeWidth={6} />
          <path d={`M0 0L0 -100A100 100 0 1 1 ${Math.sin(Math.PI * 2 * 0.55) * 100} ${-Math.cos(Math.PI * 2 * 0.55) * 100}Z`} fill="#d9a83a" stroke={INK} strokeWidth={4} />
          <path d={`M0 0L${Math.sin(Math.PI * 2 * 0.55) * 100} ${-Math.cos(Math.PI * 2 * 0.55) * 100}A100 100 0 0 1 0 -100Z`} fill="#7cc24a" stroke={INK} strokeWidth={4} />
          <Word x={0} y={170} s={50} c={MAROON}>
            more than half lost
          </Word>
        </g>
      )}
    </g>
  );
};

/* 8  But the pests were not Arjun's worst problem ... Five per cent. A month. */
const S8: React.FC<T> = ({t}) => {
  const not = wd(8, 'not'),
    hid = wd(8, 'hid'),
    end = wd(8, 'end'),
    five = wd(8, 'Five'),
    mon = wd(8, 'month');
  const close = pr(t, hid - 0.3, hid + 0.6, eio);
  const v = fly(t, [[L(8) - 0.4, 1080, 620, 1.55], [not, 1060, 640, 1.58], [hid - 0.3, 1010, 680, 1.6]]);
  const lv = knock(fly(t, [[hid, 900, 560, 1.0], [five - 0.2, 760, 520, 1.15], [mon - 0.3, 1020, 560, 1.3], [mon + 0.3, 1060, 560, 1.75], [LE(8) + 1, 1060, 560, 1.85]], 0.4), t, mon, 14);
  const tiny = pr(t, mon - 0.1, mon + 0.4, back);
  return (
    <g>
      <Paint />
      {close < 1 && (
        <Set id="lane" v={v}>
          <Ledger t={t} x={1000} y={690} s={0.22} a={-6} />
          <Bug t={t} x={1100} y={652} s={1.3} flip mood={t > not ? 'shrug' : 'munch'} />
          {t > not && (
            <Bubble x={1170} y={560} w={110} h={70} p={popIn(t, not)} tx={-30} ty={60}>
              <Txt x={0} y={18} s={50} c={NAVY}>
                ?!
              </Txt>
            </Bubble>
          )}
        </Set>
      )}
      {close > 0 && (
        <g opacity={cl(close * 4)}>
          <Set id="lane" v={{cx: 1000, cy: 690, z: 1.55}} blur={0.28} />
          <Layer v={lv}>
            <Ledger t={t} x={960} y={560} s={1.5} a={-3} tiny={tiny} ring={pr(t, mon + 0.2, mon + 0.9)} />
            {/* the end of the line is folded under: it flips open on "month" */}
            {(() => {
              const op = pr(t, mon - 0.3, mon + 0.05, ei),
                lift = op > 0 ? 0 : Math.abs(sn(t, 0.9)) * 0.04 * pr(t, end - 0.3, end + 0.3);
              if (op >= 1) return null;
              const k = 1 - op - lift;
              return (
                <g transform="translate(960 560) rotate(-3) scale(1.5)">
                  <g transform={`translate(300 0) scale(${k} 1) translate(-300 0)`}>
                    <rect x={30} y={8} width={270} height={190} fill="#f6eed2" stroke={INK} strokeWidth={5} />
                    <rect x={30} y={8} width={34} height={190} fill="#e2d5ae" opacity={0.8} />
                    {[0, 1, 2].map((i) => (
                      <path key={i} d={`M70 ${68 + i * 56}H290`} stroke="#bcd3e6" strokeWidth={3} />
                    ))}
                  </g>
                  <rect x={300 - 270 * k - 30} y={8} width={30} height={190} fill="#5a3418" opacity={0.12 * k} />
                </g>
              );
            })()}
          </Layer>
          {t > mon && <Burst t={t} x={1200} y={560} a={mon} r={420} c="#e8452f" />}
        </g>
      )}
    </g>
  );
};

/* 9  Every month, two thousand five hundred rupees more ... he would owe eighty thousand. */
const S9: React.FC<T> = ({t}) => {
  const every = wd(9, 'Every'),
    mul = wd(9, 'Multiply'),
    six = wd(9, 'sixty'),
    meera = wd(9, 'Meera'),
    tw = wd(9, 'twelve', 2),
    five = wd(9, 'five', 2),
    price = wd(9, 'price'),
    ow = wd(9, 'owe'),
    eighty = wd(9, 'eighty');
  // twelve months tick by from "Every" to just after "twelve"; one coin = 500 rupees
  const m = cl(Math.floor(pr(t, every, mul + 0.7, lin) * 12 + (t > every ? 1 : 0)), 0, 12);
  const v = fly(t, [[L(9) - 0.4, 960, 600, 1.12], [mul, 920, 560, 1.12], [meera, 1060, 600, 1.2], [five, 960, 560, 1.08], [ow, 960, 540, 1.04], [LE(9) + 1, 960, 520, 1.04]]);
  const copies = pr(t, five - 0.1, price + 0.3, eio);
  const GAP = 8.4,
    BASE = 900;
  const owe = pr(t, eighty - 0.1, eighty + 0.4, back);
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v}>
        <Glow x={1000} y={260} r={500} c="#fff1c0" o={0.6} />
        {/* his tower: 5 coins a month */}
        <Tower t={t} x={760} y={BASE} n={m * 5} r={74} gap={GAP} wob={t > ow ? 0.6 : 0.15} />
        {/* her tower: 1 coin a month */}
        <Tower t={t} x={1180} y={BASE} n={m} r={74} gap={GAP} c="rose" />
        {/* five of hers make one of his */}
        {copies > 0 &&
          [0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${mix(0, 1400 - 1180, copies)} ${mix(0, -i * 12 * GAP, copies)})`} opacity={cl(copies * 3)}>
              <Tower t={t} x={1180} y={BASE} n={12} r={74} gap={GAP} c="rose" />
            </g>
          ))}
        {copies > 0 && <Word x={1400} y={BASE + 70} s={44} c={MAROON} o={copies}>5 × hers</Word>}
        <Word x={760} y={BASE + 70} s={44} c={NAVY}>Arjun</Word>
        <Word x={1180} y={BASE + 70} s={44} c={FUCHSIA}>Meera</Word>
        {t > six && (
          <g transform={`translate(760 ${330 - (t > ow ? 0 : 0)}) scale(${popIn(t, six) * (1 - pr(t, eighty - 0.3, eighty))})`}>
            <rect x={-190} y={-60} width={380} height={120} rx={30} fill="#e8452f" stroke="#fff" strokeWidth={6} />
            <Txt x={0} y={22} s={62} c="#fff">60% a year</Txt>
          </g>
        )}
        {t > tw && (
          <g transform={`translate(1130 690) scale(${popIn(t, tw) * (1 - pr(t, eighty - 0.3, eighty))})`}>
            <rect x={-190} y={-60} width={380} height={120} rx={30} fill={FUCHSIA} stroke="#fff" strokeWidth={6} />
            <Txt x={0} y={22} s={62} c="#fff">12% a year</Txt>
          </g>
        )}
        <Who t={t} id="arjun_stand" x={330} y={1040} h={760} mood={t > ow ? 'shock' : t > six ? 'worry' : 'calm'} lx={0.9} ly={-0.5} seed={0.3} />
        <Who t={t} id="meera_talk" x={1640} y={1040} h={760} mood={t > five ? 'worry' : 'calm'} lx={-0.9} ly={-0.3} flip={false} seed={0.7} />
      </Set>
      {/* the month counter */}
      {t > every - 0.1 && t < six && (
        <g transform={`translate(960 140) scale(${popIn(t, every - 0.1) * (1 - pr(t, six - 0.3, six))})`}>
          <rect x={-350} y={-62} width={720} height={124} rx={34} fill={IVORY} stroke={INK} strokeWidth={6} />
          <Txt x={-150} y={24} s={64} c={NAVY}>
            {'month ' + m}
          </Txt>
          <Txt x={190} y={24} s={64} c="#e8452f">
            {'+₹2,500'}
          </Txt>
        </g>
      )}
      <Pop t={t} a={five} b={eighty - 0.2} x={960} y={150} s={96} c={GOLD} edge={MAROON}>
        5 times the price
      </Pop>
      {owe > 0 && (
        <g transform={`translate(960 210) scale(${owe})`}>
          <rect x={-600} y={-90} width={1200} height={180} rx={40} fill={IVORY} stroke={INK} strokeWidth={8} />
          <Txt x={-270} y={26} s={64} c={NAVY}>50,000 + 30,000</Txt>
          <Txt x={310} y={30} s={90} c="#e8452f">= ₹80,000</Txt>
        </g>
      )}
    </g>
  );
};

/* 10  Half a harvest cannot pay that ... That is called a debt trap. */
const S10: React.FC<T> = ({t}) => {
  const half = wd(10, 'Half'),
    so = wd(10, 'So'),
    ag1 = wd(10, 'again'),
    ag2 = wd(10, 'again', 2),
    sold = wd(10, 'sold'),
    a3 = wd(10, 'loan', 2) - 0.25,
    way = wd(10, 'way'),
    trap = wd(10, 'trap'),
    debt = wd(10, 'debt');
  const wide = pr(t, so - 0.3, so + 0.6, eio);
  const v = fly(t, [[L(10) - 0.4, 820, 640, 1.3], [so - 0.3, 880, 650, 1.28], [so + 0.7, 960, 640, 1.05], [a3, 960, 650, 1.08], [trap, 960, 720, 1.22], [LE(10) + 1, 960, 720, 1.26]]);
  const turn = (t - so) * (t > a3 ? 0.55 : 0.28);
  const shrink = pr(t, a3, trap, eio);
  const plots: [number, number, number][] = [[520, 840, ag1], [1400, 820, ag2], [1250, 660, sold]];
  const dream = wide * (1 - pr(t, a3 - 0.2, a3 + 0.4));
  return (
    <g>
      <Paint />
      <Set id="field" v={v}>
        {/* half a harvest against what he owes */}
        <g opacity={1 - pr(t, so + 0.2, so + 0.6)}>
          <Sack x={760} y={1010} s={1.1} full={0.45} />
          <Txt x={760} y={800} s={44} c={INK}>
            half a harvest
          </Txt>
          <g transform={`translate(1130 ${1010}) scale(${popIn(t, half)})`}>
            <rect x={-150} y={-420} width={300} height={420} rx={20} fill={IVORY} stroke={INK} strokeWidth={6} />
            <rect x={-150} y={-420} width={300} height={80} rx={20} fill="#e8452f" stroke={INK} strokeWidth={6} />
            <Txt x={0} y={-366} s={40} c="#fff">
              OWED
            </Txt>
            <Txt x={0} y={-200} s={56} c="#e8452f">
              ₹80,000
            </Txt>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M-100 ${-120 + i * 34}H100`} stroke="#d9c8a6" strokeWidth={8} strokeLinecap="round" />
            ))}
          </g>
          <Who t={t} id="arjun_stand" x={380} y={1030} h={760} mood="worry" lx={0.8} seed={0.3} />
        </g>
        {/* the loop that would follow: new loan, old loan, new loan */}
        {wide > 0 && (
          <g opacity={wide}>
            <Loop t={t} x={960} y={mix(780, 820, shrink)} rx={mix(680, 330, shrink)} ry={mix(240, 150, shrink)} turn={turn} close={pr(t, debt - 0.2, trap + 0.2)} />
            {plots.map(([x, y, a], i) => (
              <g key={i}>
                {t > a && <rect x={x - 140} y={y - 60} width={280} height={120} fill="#c89a5a" opacity={0.45 * pr(t, a, a + 0.5)} style={{mixBlendMode: 'multiply'}} />}
                <Sold x={x} y={y + 40} s={0.8} p={popIn(t, a)} />
              </g>
            ))}
            {t > a3 - 0.3 && <Who t={t} id="arjun_stand" x={960} y={850} h={mix(300, 420, shrink)} mood={t > way ? 'shock' : 'worry'} lx={sn(t, 0.8) * 0.9} seed={0.3} />}
            {[0, 1].map((i) => {
              const g = turn * Math.PI * 2 + i * Math.PI + 0.5,
                rx = mix(680, 330, shrink),
                ry = mix(240, 150, shrink);
              return (
                <g key={i} transform={`translate(${960 + Math.cos(g) * rx} ${mix(780, 820, shrink) + Math.sin(g) * ry - 70})`} opacity={1 - pr(t, debt - 0.3, debt)}>
                  <rect x={-120} y={-34} width={240} height={68} rx={34} fill={i ? IVORY : '#e8452f'} stroke={INK} strokeWidth={5} />
                  <Txt x={0} y={14} s={38} c={i ? '#e8452f' : '#fff'}>
                    {i ? 'old loan' : 'new loan'}
                  </Txt>
                </g>
              );
            })}
          </g>
        )}
      </Set>
      {/* a dream frame: this is what would happen */}
      {dream > 0 && (
        <g opacity={dream}>
          <rect x={40} y={40} width={1840} height={1000} rx={60} fill="none" stroke="#fff" strokeWidth={26} strokeDasharray="1 46" strokeLinecap="round" />
          <g transform="translate(220 120)">
            <rect x={-140} y={-44} width={280} height={88} rx={44} fill={NAVY} />
            <Txt x={0} y={16} s={46} c="#fff">
              what if...
            </Txt>
          </g>
        </g>
      )}
      <Pop t={t} a={debt} x={960} y={120} s={130} c="#fff" edge="#c2261e">
        DEBT TRAP
      </Pop>
      {t > so + 0.3 && (
        <Txt x={1680} y={1030} s={34} c={NAVY} o={0.85 * pr(t, so + 0.3, so + 0.8)}>
          not to scale
        </Txt>
      )}
    </g>
  );
};

/* 11  So was Meera just lucky? ... The risk, and the support. */
const S11: React.FC<T> = ({t}) => {
  const lucky = wd(11, 'lucky'),
    notq = wd(11, 'Not'),
    her = wd(11, 'Her'),
    month = wd(11, 'month'),
    order = wd(11, 'order'),
    his = wd(11, 'His'),
    pests = wd(11, 'pests'),
    weather = wd(11, 'weather'),
    months = wd(11, 'months'),
    sup1 = wd(11, 'support'),
    decides = wd(11, 'decides'),
    risk = wd(11, 'risk'),
    sup2 = wd(11, 'support', 2);
  const v = fly(t, [[L(11) - 0.4, 1360, 520, 1.42], [her - 0.4, 1300, 530, 1.38], [her + 0.5, 960, 600, 1.06], [sup1, 1150, 640, 1.2], [decides, 960, 600, 1.06], [LE(11) + 1, 960, 590, 1.1]]);
  const scale = pr(t, her - 0.4, her + 0.5, eio);
  const heavy = pr(t, his, months + 0.3, eio),
    net = pr(t, sup2 - 0.2, sup2 + 0.6, eo);
  const tilt = (-6 + 22 * heavy - 10 * net) * scale + sn(t, 1.6) * 1.2;
  const [cx, cy] = [1580, 250];
  const BY = 360,
    g = (tilt * Math.PI) / 180,
    rpx = 820 + Math.cos(g) * 360 * 0.82,
    rpy = BY + Math.sin(g) * 360 * 0.82 + 290 * 0.82;
  return (
    <g>
      <Paint />
      <Set id="terrace" v={v}>
        <Glow x={1000} y={300} r={600} c="#fff1c0" o={0.5} />
        <Who t={t} id="meera_talk" x={mix(1400, 1660, scale)} y={1050 - Math.sin(Math.PI * cl((t - notq) / 0.45)) * 36} h={mix(900, 760, scale)} a={-5 * win(t, decides, LE(11) + 1, 0.4)} mood={t > notq ? 'sly' : 'happy'} lx={-0.7} ly={-0.3} talk={t < notq + 0.8 ? 0.6 : 0} seed={0.7} />
        {/* lucky? a four-leaf clover, then not quite */}
        {t > lucky - 0.2 && t < her && (
          <g transform={`translate(${cx - 480} ${cy + 60}) scale(${popIn(t, lucky - 0.2) * (1 - pr(t, her - 0.3, her))}) rotate(${sn(t, 1) * 8})`}>
            <Glow x={0} y={0} r={130} c="#e8ffd0" />
            {[0, 90, 180, 270].map((g) => (
              <path key={g} d="M0 0C-40 -20 -40 -70 0 -56C40 -70 40 -20 0 0Z" fill="url(#gLeaf)" stroke="#2a5a1a" strokeWidth={5} transform={`rotate(${g})`} />
            ))}
            <path d="M0 0Q20 50 6 90" stroke="#2a5a1a" strokeWidth={8} fill="none" strokeLinecap="round" />
            {t > notq && <path d="M-90 -90L90 90" stroke="#e8452f" strokeWidth={20 * pr(t, notq, notq + 0.25)} strokeLinecap="round" />}
          </g>
        )}
        {scale > 0 && (
          <g opacity={cl(scale * 2)}>
            <Balance
              x={820}
              y={mix(1100, BY, scale)}
              s={0.82}
              tilt={tilt}
              left={
                <g>
                  {t > month - 0.1 && <Calendar x={-70} y={-90} w={140} text="1" sub="MONTH" a={-6} c={FUCHSIA} />}
                  {t > order - 0.1 && <OrderSlip x={60} y={-90} s={0.38 * popIn(t, order - 0.1)} a={8} />}
                </g>
              }
              right={
                <g>
                  {t > his && <Calendar x={-90} y={-90} w={140} text="6" sub="MONTHS" a={4} c={SAFFRON} />}
                  {t > pests - 0.1 && <Bug t={t} x={40} y={-30} s={1.3 * popIn(t, pests - 0.1)} mood="munch" />}
                  {t > weather - 0.1 && <Cloud t={t} x={40} y={-190} s={0.7 * popIn(t, weather - 0.1)} rain={1} />}
                </g>
              }
            />
            {/* under his pan: nothing, then the net */}
            {t > sup1 - 0.2 && net < 1 && (
              <g opacity={pr(t, sup1 - 0.2, sup1 + 0.2) * (1 - net)}>
                <path d={`M${rpx - 140} ${rpy + 60}q35 -30 70 0t70 0t70 0t70 0`} stroke="#e8452f" strokeWidth={6} fill="none" strokeDasharray="10 12" />
                <Word x={rpx} y={rpy + 140} s={46} c="#e8452f">
                  no support
                </Word>
              </g>
            )}
            <Net x={rpx} y={rpy + 70} w={340} p={net} />
          </g>
        )}
      </Set>
      {t > risk - 0.1 && (
        <g transform={`translate(1200 150) scale(${popIn(t, risk - 0.1)})`}>
          <rect x={-150} y={-56} width={300} height={112} rx={30} fill="#e8452f" stroke="#fff" strokeWidth={7} />
          <Txt x={0} y={22} s={64} c="#fff">
            RISK
          </Txt>
        </g>
      )}
      {t > sup2 - 0.1 && (
        <g transform={`translate(1200 290) scale(${popIn(t, sup2 - 0.1)})`}>
          <rect x={-210} y={-56} width={420} height={112} rx={30} fill="#3e9a3a" stroke="#fff" strokeWidth={7} />
          <Txt x={0} y={22} s={64} c="#fff">
            SUPPORT
          </Txt>
        </g>
      )}
    </g>
  );
};

/* 12  Meera reads his terms twice ... and the land papers come home. */
const S12: React.FC<T> = ({t}) => {
  const twice = wd(12, 'twice'),
    dadi = wd(12, 'Dadi'),
    banned = wd(12, 'banned'),
    lends = wd(12, 'lends'),
    no = wd(12, 'no'),
    paid = wd(12, 'paid'),
    land = wd(12, 'land'),
    home = wd(12, 'home');
  const v = knock(fly(t, [[L(12) - 0.4, 1120, 500, 1.45], [twice + 0.6, 1100, 520, 1.42], [dadi - 0.2, 560, 600, 1.3], [banned + 0.5, 540, 600, 1.32], [lends - 0.2, 960, 600, 1.1], [paid, 960, 620, 1.12], [land, 870, 580, 1.15], [LE(12) + 1, 860, 580, 1.18]]), t, home, 10);
  const MX = 1120,
    MY = 1040,
    H = 880;
  const [lx, ly] = spot('meera_read', MX, MY, H, ...HANDS.meera_read_l),
    [rx, ry] = spot('meera_read', MX, MY, H, ...HANDS.meera_read_r);
  const flick = t > L(12) + 0.4 && t < twice + 0.8 ? (Math.floor((t - L(12)) * 2.2) % 2 ? 0.9 : -0.9) : 0.2;
  const AX = 1480,
    AY = 1040;
  const [px, py] = spot('arjun_stand', AX, AY, H, ...HANDS.arjun_palm);
  const env = pr(t, lends, no + 0.3, eio),
    cashOut = pr(t, paid - 0.2, paid + 0.8, ei),
    deed = pr(t, land - 0.1, home + 0.1, eio);
  const showRead = t < lends - 0.2;
  return (
    <g>
      <Paint />
      <Set id="haveli" v={v}>
        <Cushion t={t} x={300} y={700} r={68} a={-8} glow={win(t, dadi - 0.1, lends, 0.4)} />
        {t > dadi - 0.2 && t < lends - 0.3 && (
          <g opacity={win(t, dadi - 0.2, lends - 0.3, 0.3)}>
            <Word x={250} y={520} s={42} c="#3e9a3a">
              lend?
            </Word>
            <Word x={250} y={572} s={42} c="#3e9a3a">
              not banned
            </Word>
          </g>
        )}
        {showRead ? (
          <g>
            <Who t={t} id="meera_read" x={MX} y={MY} h={H} mood={t > twice ? 'sly' : 'worry'} lx={flick} ly={0.6} seed={0.7} />
            <Ledger t={t} x={(lx + rx) / 2} y={(ly + ry) / 2 - 40} s={((rx - lx) + 30) / 600} a={sn(t, 3) * 2} tiny={1} />
            <Over id="ov12" at={[[lx, ly, 30], [rx, ry, 28]]}>
              <Who t={t} id="meera_read" x={MX} y={MY} h={H} shadow={0} seed={0.7} />
            </Over>
          </g>
        ) : (
          <Who t={t} id="meera_talk" x={mix(MX, 900, pr(t, lends - 0.3, lends + 0.4))} y={MY} h={H} flip mood={t > home ? 'joy' : 'proud'} lx={0.6} talk={t > lends && t < no + 0.6 ? 0.7 : 0} seed={0.7} />
        )}
        {t > dadi - 0.3 && t < lends + 0.4 && <Who t={t} id="dadi_point" x={mix(-300, 640, popIn(t, dadi - 0.3, 0.5)) - pr(t, lends - 0.2, lends + 0.4, ei) * 900} y={1050} h={880} mood="sly" lx={-1} seed={0.2} />}
        {t > lends - 0.4 && <Who t={t} id="arjun_stand" x={mix(2200, AX, pr(t, lends - 0.4, lends + 0.3, eo))} y={AY} h={H} mood={t > land ? 'happy' : 'calm'} lx={-0.8} seed={0.3} />}
        {/* the envelope: no interest */}
        {env > 0 && <Envelope x={mix(1060, px + 30, env)} y={mix(560, py - 40, env) - Math.sin(env * Math.PI) * 160} s={0.5} a={mix(-10, 6, env)} text="0%" />}
        {/* the moneylender is paid: the cash flies off down the lane */}
        {t > paid - 0.2 && cashOut < 1 && <Cash x={mix(px + 40, 2200, cashOut)} y={mix(py, 200, cashOut)} s={0.4} a={cashOut * 40} label="" />}
        {/* the land papers come home, onto the table */}
        {deed > 0 && (
          <g>
            <Deed x={mix(2100, 728, deed)} y={mix(200, 760, deed) - Math.sin(deed * Math.PI) * 200} s={0.42} a={mix(60, -6, deed) + (1 - deed) * 360} />
            {deed >= 1 && <Sparks t={t} n={10} x={620} y={660} w={220} h={140} c="#fff6b0" r={18} />}
            <Burst t={t} x={728} y={760} a={home + 0.1} r={200} />
          </g>
        )}
      </Set>
    </g>
  );
};

/* 13  So next season, Arjun goes to the cooperative bank ... Next time, ask Meera. */
const S13: React.FC<T> = ({t}) => {
  const goes = wd(13, 'goes'),
    formal = wd(13, 'formal'),
    watched = wd(13, 'watched'),
    less = wd(13, 'less'),
    insured = wd(13, 'insured'),
    four = wd(13, 'four'),
    words = ['Next', 'time', 'ask', 'Meera'].map((w, i) => wd(13, w, i === 0 ? 2 : 1)),
    meera = wd(13, 'Meera');
  const walk = pr(t, goes - 0.6, formal - 0.2, eio);
  const AX = mix(300, 760, walk),
    AY = 1010,
    H = 780;
  const bob = walk > 0 && walk < 1 ? Math.abs(Math.sin(t * 6.5)) * 12 : 0;
  const v = fly(t, [[L(13) - 0.4, 700, 640, 1.3], [goes + 0.6, 900, 580, 1.15], [watched, 960, 470, 1.12], [less, 820, 600, 1.2], [insured, 860, 600, 1.16], [four, 900, 600, 1.12], [LE(13) + 1, 900, 600, 1.15]]);
  const [px, py] = spot('arjun_stand', AX, AY - bob, H, ...HANDS.arjun_palm);
  const shrink = pr(t, less - 0.2, less + 0.6, ei);
  const stroll = pr(t, four, LE(13) + 0.4, eo);
  return (
    <g>
      <Paint />
      <Set id="coop" v={v}>
        <Glow x={956} y={600} r={380} c="#fff8dc" o={0.55 + 0.1 * sn(t, 2)} />
        {/* the cooperative bank's own sign over the door */}
        {t > wd(13, 'cooperative') - 0.2 && t < formal && (
          <g transform={`translate(1250 ${440 + sn(t, 3) * 2}) scale(${popIn(t, wd(13, 'cooperative') - 0.2, 0.45) * (1 - pr(t, formal - 0.5, formal - 0.1, ei))})`} strokeLinejoin="round">
            <path d="M-120 -44L-90 -92M120 -44L90 -92" stroke={INK} strokeWidth={5} />
            <rect x={-200} y={-46} width={400} height={92} rx={20} fill="url(#gIndigo)" stroke={NAVY} strokeWidth={6} />
            <rect x={-186} y={-34} width={372} height={68} rx={14} fill="none" stroke="#cfe0ff" strokeWidth={3} strokeDasharray="8 7" />
            <Txt x={0} y={16} s={46} c="#fff">
              CO-OP BANK
            </Txt>
            <Sparks t={t} n={6} x={-200} y={-80} w={400} h={160} c="#ffffff" r={14 * (1 - pr(t, wd(13, 'cooperative') + 0.4, wd(13, 'cooperative') + 1.6))} />
          </g>
        )}
        {/* FORMAL SECTOR banner across the porch */}
        {t > formal - 0.2 && (
          <g transform={`translate(1160 ${300}) scale(${popIn(t, formal - 0.2) * (1 - pr(t, four - 0.3, four, ei))} 1)`}>
            <path d="M-330 -50H330L300 0L330 50H-330L-300 0Z" fill="#3e55b8" stroke={NAVY} strokeWidth={6} />
            <Txt x={0} y={20} s={56} c="#fff">
              FORMAL SECTOR
            </Txt>
          </g>
        )}
        {t > watched - 0.2 && <Shield t={t} x={1478} y={560} s={0.76 * popIn(t, watched - 0.2) * (1 - pr(t, four - 0.3, four, ei))} look={sn(t, 1.6)} />}
        {/* the old 5% a month, shrinking away */}
        {t > less - 0.6 && shrink < 1 && (
          <g transform={`translate(${AX + 382} ${AY - H * 0.6}) scale(${(1 - shrink) * popIn(t, less - 0.6)}) rotate(${shrink * 40})`}>
            <rect x={-170} y={-60} width={340} height={120} rx={26} fill="#e8452f" stroke="#fff" strokeWidth={6} />
            <Txt x={0} y={20} s={52} c="#fff">
              5% a month
            </Txt>
          </g>
        )}
        {t > less + 0.4 && t < four && (
          <g transform={`translate(${AX + 345} ${AY - H * 0.6}) scale(${popIn(t, less + 0.4)})`}>
            <rect x={-150} y={-56} width={300} height={112} rx={26} fill="#3e9a3a" stroke="#fff" strokeWidth={6} />
            <Txt x={0} y={20} s={52} c="#fff">
              far less
            </Txt>
          </g>
        )}
        {/* the crop, insured */}
        {t > insured - 0.6 && (
          <g>
            <g transform="translate(1120 1000)">
              <rect x={-130} y={-30} width={260} height={50} rx={14} fill="#a8602a" stroke={INK} strokeWidth={5} />
              {[-80, -26, 28, 82].map((d, i) => (
                <Plant key={i} t={t} x={d} y={-24} s={0.9 * popIn(t, insured - 0.6 + i * 0.08)} seed={i} />
              ))}
              <Umbrella x={0} y={-40} s={1.1} open={pr(t, insured - 0.1, insured + 0.4, back)} />
            </g>
            {t > insured + 0.2 && t < four + 0.2 && (
              <Word x={1120} y={690} s={46} c={SAFFRON} o={win(t, insured + 0.2, four + 0.2)}>
                insured
              </Word>
            )}
          </g>
        )}
        <Who t={t} id="arjun_stand" x={AX} y={AY - bob} h={H} mood={t > four ? 'proud' : 'happy'} lx={t > meera ? 0.9 : t > watched && t < less ? 0.5 : 0} ly={t > watched && t < less ? -0.8 : 0} talk={t > words[0] - 0.1 && t < meera + 0.5 ? 1 : 0} seed={0.3} />
        {/* four whole words */}
        {words.map((w, i) =>
          t > w - 0.05 ? (
            <Bubble key={i} x={AX + [-470, -270, 200, 440][i]} y={310 - (i % 2) * 60} w={[200, 190, 160, 230][i]} h={92} p={popIn(t, w - 0.05)} tx={i < 2 ? 60 : -20} ty={90}>
              <Txt x={0} y={18} s={50} c={i === 3 ? FUCHSIA : NAVY}>
                {['Next', 'time,', 'ask', 'Meera.'][i]}
              </Txt>
            </Bubble>
          ) : null,
        )}
        {/* and here she comes, with sweets */}
        {t > four - 0.2 && (
          <g>
            <Who t={t} id="meera_carry" x={mix(1500, 1620, stroll) + (1 - popIn(t, four - 0.2, 0.6)) * 600} y={1015 - Math.abs(Math.sin(t * 7)) * 10} h={H} mood={t > meera ? 'joy' : 'happy'} flip lx={0.6} seed={0.7} />
            {(() => {
              const [bx, by] = spot('meera_carry', mix(1500, 1620, stroll) + (1 - popIn(t, four - 0.2, 0.6)) * 600, 1015 - Math.abs(Math.sin(t * 7)) * 10, H, ...HANDS.meera_carry, true);
              return [0, 1, 2].map((i) => <SweetBox key={i} x={bx - 20} y={by - 6 - i * 28} w={120} a={sn(t, 0.7, i * 0.2)} />);
            })()}
          </g>
        )}
      </Set>
      <Pop t={t} a={four} b={words[0] - 0.1} x={1325} y={130} s={66} c="#fff" edge={NAVY} r={-3}>
        four whole words!
      </Pop>
    </g>
  );
};

/* 14  Dadi hears it all, and takes out her needle ... there are terms and conditions. */
const S14: React.FC<T> = ({t}) => {
  const needle = wd(14, 'needle'),
    cush = wd(14, 'cushion'),
    very = wd(14, 'very'),
    edge = wd(14, 'edge'),
    terms = wd(14, 'terms'),
    end = LE(14);
  const v = fly(t, [[L(14) - 0.4, 960, 560, 1.05], [needle, 1200, 520, 1.3], [cush - 0.2, 1240, 560, 1.36], [cush + 0.6, 1240, 560, 1.4], [end + 8, 1260, 560, 1.46]]);
  const DX = 1270,
    DY = 1010,
    H = 900;
  const [ax, ay] = spot('dadi_sew', DX, DY, H, ...HANDS.dadi_sew_l),
    [bx, by] = spot('dadi_sew', DX, DY, H, ...HANDS.dadi_sew_r);
  const close = pr(t, cush - 0.2, cush + 0.6, eio);
  const stitch = pr(t, very - 0.2, edge + 0.6, lin);
  const lens = pr(t, terms - 0.3, terms + 0.4, eo);
  const pull = sn(t, 0.9);
  return (
    <g>
      <Paint />
      <Set id="haveli" v={v} blur={0.3 * close}>
        <Glow x={560} y={420} r={420} c="#fff1c4" o={0.55} />
        <Cushion t={t} x={300} y={700} r={68} a={-8} />
        <Who t={t} id="dadi_sew" x={DX} y={DY} h={H} mood={t > terms ? 'sly' : 'happy'} lx={0.8} ly={0.4} seed={0.2} />
        {t > needle - 0.1 && (
          <g opacity={popIn(t, needle - 0.1)}>
            <path d={`M${ax} ${ay}Q${(ax + bx) / 2} ${(ay + by) / 2 + 30 + pull * 14} ${bx} ${by}`} stroke={MAROON} strokeWidth={3} fill="none" />
            <path d={`M${bx - 4} ${by + 4}L${bx + 46} ${by - 46}`} stroke="#57626b" strokeWidth={6} strokeLinecap="round" />
            <path d={`M${bx - 4} ${by + 4}L${bx + 46} ${by - 46}`} stroke="#eef3f6" strokeWidth={3} strokeLinecap="round" />
            <Glow x={bx + 46} y={by - 46} r={40} c="#ffffff" o={0.6 + 0.3 * sn(t, 0.5)} />
          </g>
        )}
        <Over id="ov14" at={[[bx, by, 22]]}>
          <Who t={t} id="dadi_sew" x={DX} y={DY} h={H} shadow={0} seed={0.2} />
        </Over>
      </Set>
      {close > 0 && (
        <g opacity={cl(close * 3)}>
          <Motes t={t} n={26} c="#fff6d0" o={0.7} r={5} />
          <Petals t={t} n={10} o={0.8} />
          <Cushion t={t} x={mix(300, 960, close)} y={mix(700, 560 + sn(t, 5) * 6, close)} r={mix(90, 380, close)} a={-2 + sn(t, 4.5) * 1.5} edge={stitch} needle={t > very - 0.2 && t < edge + 0.6} />
          {lens > 0 && (
            <g transform={`translate(${mix(1900, 1160, lens)} ${mix(1000, 790, lens)}) rotate(-20)`}>
              <circle r={150} fill="#fff" opacity=".2" />
              <clipPath id="lens14">
                <circle r={140} />
              </clipPath>
              <g clipPath="url(#lens14)">
                <circle r={140} fill={IVORY} opacity={0.92} />
                <g transform="rotate(20)">
                  <Txt x={0} y={-12} s={40} c={MAROON}>
                    terms and
                  </Txt>
                  <Txt x={0} y={40} s={40} c={MAROON}>
                    conditions
                  </Txt>
                </g>
              </g>
              <circle r={146} fill="none" stroke="url(#gGold)" strokeWidth={22} />
              <circle r={146} fill="none" stroke={INK} strokeWidth={3} />
              <rect x={-20} y={150} width={40} height={180} rx={18} fill="url(#gWood)" stroke={INK} strokeWidth={5} />
            </g>
          )}
        </g>
      )}
      <Recap
        t={t}
        a={end + 1.6}
        rows={['Credit: money now, paid back later.', 'Terms: interest, collateral, papers, repayment.', 'Risk and support decide if credit helps.', 'A loan to pay a loan is a debt trap.', 'Formal credit costs less; the RBI watches it.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#a6e36a', 960, 600]},
  {C: S3, from: ['#fff6e4', 960, 540]},
  {C: S4, from: ['#fff6e4', 1200, 520]},
  {C: S5, from: ['#3e55b8', 960, 600]},
  {C: S6, from: ['#ff7ab8', 960, 600]},
  {C: S7, k: 'dis'},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#ffc21a', 960, 540]},
  {C: S10, from: ['#e8452f', 960, 540]},
  {C: S11, from: ['#fff6e4', 960, 540]},
  {C: S12, from: ['#ff7ab8', 960, 600]},
  {C: S13, from: ['#9fd6ff', 960, 540]},
  {C: S14, from: ['#ffc21a', 960, 600]},
];
