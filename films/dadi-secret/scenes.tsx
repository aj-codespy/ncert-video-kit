// "Why Did Dadi's Secret Arrive as Nonsense?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, GOLD, Glow, L, LE, Place, Poof, Pop, Rays, Recap, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Arr, Bonk, Book, Bowl, Box, Bulb, CORAL, CW, Cake, Card, Clock, Door, Envelope, Feather, Flower, Frame, G, GINGER, Ginger, Halo, INK, KeyI, Laddoo, Lamps, Laptop, MUST, MW, Mail, Msg, Mug, NAVY, NICHES, Niche, Open, Paint, Parcel, Paw, Phone, PhoneMsg, Pyramid, Seats, RH, ROWS, RecipeBox, SK, SLOTS, Shade, Stand, Sw, TEAL, Tick, Ticket, Tile, Txt, Wall, Who, bits, lin, popIn, pt, show, speak, west, type Mood2} from './cast';
import {Cities, Close, DeskTop, Dining, Hall, Kitchen, Lab, Library, Shots, Sitting, Wire, track, type T} from './sets';

const arc = (p: number, a: [number, number], b: [number, number], h: number): [number, number] => [mix(a[0], b[0], p), mix(a[1], b[1], p) - Math.sin(p * Math.PI) * h];

/* 0  For forty years, his grandmother has kept her laddoo recipe a secret ... as if a cat has walked across the keyboard. */
const S0: React.FC<T> = ({t}) => {
  const forty = wd(0, 'forty'),
    kept = wd(0, 'kept'),
    secret = wd(0, 'secret'),
    today = wd(0, 'Today'),
    sends = wd(0, 'sends') + 0.1,
    fly2 = wd(0, 'him') + 0.05,
    opens = wd(0, 'opens') + 0.1,
    msg = wd(0, 'message') + 0.2,
    cat = wd(0, 'cat');
  const DX = 1010,
    DY = 1012,
    GH = 860;
  const sit = () => {
    const v = knock(fly(t, [[0, 900, 600, 1.16], [secret, 960, 620, 1.36], [today, 980, 600, 1.42], [sends + 0.3, 940, 590, 1.42], [fly2 + 0.5, 700, 540, 1.24]]), t, sends, 14);
    const [px, py] = pt('type', 172, 470, DX, DY, GH),
      jump = t > sends ? Math.abs(Math.sin(cl((t - sends) / 0.5) * Math.PI)) * 44 : 0,
      ph = popIn(t, today, 0.4),
      e = pr(t, sends + 0.05, fly2 + 0.55, eio),
      [ex, ey] = arc(e, [px, py - 90], [330, 330], 130),
      k = pr(t, secret - 0.1, secret + 0.6, eio),
      [kx, ky] = arc(k, [744, 740], [DX + 40, 620], 120);
    return (
      <Sitting t={t} v={v}>
        {/* a small table for the recipe box */}
        <g strokeLinejoin="round" stroke={INK} strokeWidth={5}>
          <ellipse cx={742} cy={1010} rx={92} ry={12} fill="#3b2c4a" opacity={0.2} stroke="none" />
          <path d="M700 838L684 1010M786 838L802 1010" strokeWidth={16} strokeLinecap="round" />
          <path d="M700 838L684 1010M786 838L802 1010" stroke="#b98357" strokeWidth={8} strokeLinecap="round" />
          <rect x={640} y={816} width={206} height={24} rx={10} fill="#d3a071" />
        </g>
        <RecipeBox x={743} y={816} s={1.05} open={1 - pr(t, 1.7, kept, ei)} lock={pr(t, kept, kept + 0.2, ei)} />
        {/* forty years of calendar pages */}
        {t < secret + 1.2 &&
          [...Array(22)].map((_, i) => {
            const q = (t - forty + 0.55 - i * 0.12) / 1.5;
            if (q <= 0 || q >= 1) return null;
            const x = mix(1660, 250, q),
              y = 300 + rnd(i) * 420 - Math.sin(q * Math.PI) * 190 * rnd(i * 3);
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${q * 420 * (rnd(i * 5) - 0.4) + i * 30}) scale(${0.7 + rnd(i * 7) * 0.5} ${0.35 + 0.8 * Math.abs(Math.cos(q * 9 + i))})`} stroke={INK} strokeWidth={4}>
                <rect x={-44} y={-52} width={88} height={104} rx={7} fill="#fffdf6" />
                <rect x={-44} y={-52} width={88} height={26} rx={7} fill={[CORAL, TEAL, MUST][i % 3]} />
                <Txt x={0} y={32} s={46} c={NAVY}>
                  {String(((i * 7) % 28) + 1)}
                </Txt>
              </g>
            );
          })}
        <Shade x={DX} y={DY} w={150} />
        <Who t={t} id="type" x={DX} y={DY - (t > sends && t < sends + 0.5 ? 0 : 0)} gh={GH} feel={t > sends + 0.35 ? 'happy' : t > sends - 0.3 ? 'stern' : t > secret ? 'sly' : 'calm'} ly={t > sends - 0.4 && t < sends + 0.5 ? 0.8 : 0.1} lx={-0.7} sq={Math.sin(cl((t - sends + 0.12) / 0.45) * Math.PI) * 0.05} />
        {k < 1 && t > secret - 0.7 && <KeyI x={kx} y={ky} s={1.1 * popIn(t, secret - 0.7) * (1 - pr(t, secret + 0.4, secret + 0.6))} a={k * 300} />}
        {ph > 0 && <Phone id="s0" x={px + 6} y={py - 50 - jump} w={62 * ph} a={-8 + jump * 0.3}><PhoneMsg t={t} /></Phone>}
        {t > sends && t < sends + 0.35 && <Sparks t={t} n={9} x={px - 90} y={py - 210} w={180} h={160} c="#ffb52e" r={22} />}
        {e > 0 && e < 1 && <Envelope x={ex} y={ey} s={mix(0.5, 1.05, Math.sin(e * Math.PI)) * mix(1, 0.6, e)} a={-20 + e * 24} />}
        {e > 0.05 && e < 1 && [1, 2, 3].map((i) => {
          const [a, b] = arc(Math.max(0, e - i * 0.05), [px, py - 90], [330, 330], 130);
          return <circle key={i} cx={a} cy={b} r={11 - i * 2.4} fill="#fff" opacity={0.8} />;
        })}
      </Sitting>
    );
  };
  const kit = () => {
    const v = fly(t, [[fly2, 1000, 520, 1.06], [opens, 1000, 560, 1.14], [msg, 1100, 640, 1.4]]),
      e = pr(t, fly2 + 0.1, opens + 0.05, eio),
      [ex, ey] = arc(e, [1010, 240], [1240, 745], 70);
    return (
      <Kitchen
        t={t} v={v} h={17}
        back={<Who t={t} id="puzzled" x={870} y={1290} gh={960} feel={t > opens ? 'shock' : 'happy'} lx={0.9} ly={0.3} />}
        top={
          <g>
            <Bowl t={t} x={520} y={905} s={0.86} mood="happy" lx={0.6} seed={1} />
            <Bowl t={t} x={690} y={918} s={0.72} mood="calm" lx={0.8} seed={2} fill="#fff6e0" />
            <DeskTop t={t} id="k0" x={1260} clock="5:00" msg={t > opens ? undefined : null} />
            {e < 1 && t > fly2 + 0.05 && <Envelope x={ex} y={ey} s={mix(0.45, 1, e) * (1 - pr(t, opens - 0.1, opens + 0.1))} a={12 - e * 20} />}
            {t > opens && t < opens + 0.6 && <Sparks t={t} n={14} x={1090} y={590} w={340} h={300} c="#ffb52e" r={30} />}
          </g>
        }
      />
    );
  };
  const near = () => {
    const v = fly(t, [[msg, 960, 470, 1.02], [cat, 960, 520, 1.0], [LE(0) + 0.8, 960, 470, 1.06]]);
    const paws = [...Array(9)].map((_, i) => ({a: cat + i * 0.17, x: 520 + i * 108, y: (i % 2 ? 846 : 900) + 6}));
    return (
      <Close t={t} v={v}>
        <Laptop id="c0" x={960} y={1010} w={1180} keys={(n) => {
          const c = n % 12, r = Math.floor(n / 12), kx = 960 + (-39 * 12 + c * 78 + 35) * 1.07, ky = 1010 + (-138 + r * 25) * 1.07;
          return paws.some((p) => t > p.a && t < p.a + 0.3 && Math.abs(p.x - kx) < 62 && Math.abs(p.y - ky) < 42) ? 1 : 0;
        }}>
          <Mail t={t} clock="5:00" msg={<Msg t={t} />} />
        </Laptop>
        {paws.map((p, i) => <Paw key={i} x={p.x} y={p.y} s={1.05 * popIn(t, p.a, 0.18)} a={80} o={0.92} />)}
      </Close>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="0" list={[{a: 0, C: sit}, {a: fly2 + 0.05, C: kit, by: 'iris', x: 690, y: 380, d: 0.45}, {a: msg, C: near, by: 'iris', x: 1100, y: 560, d: 0.5}]} />
    </g>
  );
};

/* 1  An A with a feather in its hat ... Is Dadi a spy? She would love that. */
const S1: React.FC<T> = ({t}) => {
  const fea = wd(1, 'feather') - 0.1,
    again = wd(1, 'again') - 0.1,
    frac = wd(1, 'fraction') - 0.35,
    noth = wd(1, 'nothing'),
    sign = wd(1, 'sign') - 0.25,
    no = wd(1, 'no'),
    guests = wd(1, 'guests') - 0.4,
    seven = wd(1, 'seven'),
    code = wd(1, 'Is') - 0.2,
    spy = wd(1, 'Is', 2) - 0.25,
    spyw = wd(1, 'spy'),
    love = wd(1, 'love');
  const K = 1.5; // the message on the glass, 1.5 times its own size
  const X0 = 180,
    Y0 = 230;
  const where = (row: number, ch: string, n = 0): [number, number] => {
    let c = 0;
    for (const s of SLOTS[row]) for (let k = 0; k < s.g.length; k++) if (s.g[k] === ch && c++ === n) return [X0 + (s.at + k + 0.5) * CW * K, Y0 + (row * RH + 62) * K];
    return [960, 540];
  };
  const A = where(0, 'à'),
    F = where(0, '¾'),
    M = where(1, '¤', 3);
  const text = () => {
    const v = fly(t, [[L(1) - 0.4, A[0] + 260, A[1] + 60, 1.7], [fea + 0.2, A[0] + 130, A[1] + 30, 2.1], [again, A[0] + 300, A[1] + 120, 1.5], [again + 0.9, 1380, 760, 0.72], [frac, 1500, 720, 0.86], [frac + 0.7, 1650, 960, 1.12], [sign, 1690, 980, 1.2], [sign + 0.7, 1990, 1000, 1.2], [guests + 0.5, 2020, 1000, 1.3]]);
    const wave = (n: number) => (n === 0 ? popIn(t, fea, 0.45) : popIn(t, again + n * 0.028, 0.4));
    const roll = pr(t, sign + 0.55, sign + 1.15, eio),
      sx = 2250,
      sy = 1210;
    return (
      <g>
        <Place id="kitchen_blur" v={{cx: 1000, cy: 560, z: 1.2}} d={1} />
        <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
          <rect x={40} y={20} width={2660} height={1560} rx={50} fill="url(#qLap)" stroke={INK} strokeWidth={9} />
          <rect x={95} y={75} width={2550} height={1450} rx={20} fill="#fdfefe" stroke={INK} strokeWidth={9} />
          <path d="M1700 80H2640V900Z" fill="#dff0fb" opacity={0.5} />
          <g transform={`translate(${X0} ${Y0}) scale(${K})`}>
            <Msg t={t} feat={wave} big={(ch, r, at) => (r === 0 && ch === '¾' && at < 20 ? show(t, frac + 0.3, sign, 0.4) : 0)} />
          </g>
          {/* three quarters of an empty plate */}
          {t > frac + 0.3 && t < guests + 0.6 && (() => {
            const q = pr(t, frac + 0.3, noth - 0.35, eio),
              [x, y] = arc(q, F, [1400, 1300], 60);
            return (
              <g>
                <G ch="¾" x={x} y={y} s={mix(78, 300, q)} c="#d6452f" edge="#ffffff" />
                <g transform={`translate(1810 1240) scale(${1.15 * popIn(t, noth - 0.5, 0.45)})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
                  <ellipse cy={66} rx={150} ry={14} fill="#3b2c4a" opacity={0.18} stroke="none" />
                  <path d="M0 0L150 0A150 62 0 1 1 0 -62Z" fill="url(#qWhite)" />
                  <path d="M0 0L92 0A92 36 0 1 1 0 -36Z" fill="#eaf2fa" strokeWidth={3.4} />
                  <path d="M0 0L150 0A150 62 0 0 0 0 -62Z" fill="none" strokeDasharray="10 12" transform="translate(16 -14)" strokeWidth={4} />
                </g>
              </g>
            );
          })()}
          {/* a coin that no shop wants */}
          {t > sign + 0.3 && (
            <g>
              <g transform={`translate(${sx + 90} ${sy}) scale(${1.15 * popIn(t, sign + 0.35)})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
                <ellipse cy={64} rx={150} ry={14} fill="#3b2c4a" opacity={0.18} stroke="none" />
                <path d="M-100 62Q-96 12 -52 8H52Q96 12 100 62Z" fill="url(#qTeal)" />
                <circle cy={38} r={0} />
                <path d="M-14 8V-26H14V8Z" fill="url(#qBrass)" />
                <path d={`M-118 ${-34 - (t > no - 0.1 ? 30 * Math.sin(cl((t - no + 0.1) / 0.3) * Math.PI) : 0)}Q0 -6 118 ${-34 - (t > no - 0.1 ? 30 * Math.sin(cl((t - no + 0.1) / 0.3) * Math.PI) : 0)}Q0 -52 -118 -34Z`} fill="url(#qBrass)" />
                <g stroke="none"><Mug t={t} x={0} y={30} r={28} mood={t > no ? 'sad' : 'calm'} ly={-0.8} /></g>
              </g>
              {(() => {
                const back2 = pr(t, no, no + 0.75, eo),
                  [cx, cy] = t < no ? arc(roll, M, [sx + 90, sy - 100], 110) : arc(back2, [sx + 90, sy - 100], [sx - 160, sy + 14], 230),
                  r = 58 * popIn(t, sign + 0.3);
                return (
                  <g transform={`translate(${cx} ${cy}) rotate(${roll * 360 - back2 * 720}) scale(${r / 50})`}>
                    <circle r={50} fill="url(#qGold)" stroke={INK} strokeWidth={5} />
                    <circle r={39} fill="none" stroke="#b97a10" strokeWidth={4} />
                    <G ch="¤" s={70} y={25} c="#7a4a08" />
                  </g>
                );
              })()}
            </g>
          )}
        </g>
      </g>
    );
  };
  const table = () => {
    const v = fly(t, [[guests, 960, 560, 1.08], [code, 960, 600, 1.2]]),
      look = t > seven - 0.05;
    return (
      <Dining t={t} v={v} back={
        <g>
          <Who t={t} id="aunt" x={440} y={1230} gh={760} feel={look ? 'stern' : 'calm'} lx={look ? 0 : 0.9} ly={look ? 0.1 : -0.7} seed={1} flip />
          <Who t={t} id="uncle" x={1480} y={1230} gh={770} feel={look ? 'stern' : 'calm'} lx={look ? 0 : -0.9} ly={look ? 0.1 : -0.5} seed={2} />
          <Who t={t} id="friend" x={1190} y={1200} gh={740} feel={look ? 'think' : 'calm'} lx={look ? 0 : -0.9} ly={look ? 0.1 : -0.6} seed={3} />
        </g>
      }>
        <Clock x={760} y={560} r={104} h={mix(17, 19, pr(t, guests + 0.1, seven, eio))} ring={t > seven && t < seven + 0.6 ? 1 : 0} t={t} />
      </Dining>
    );
  };
  const kit = () => (
    <Kitchen t={t} v={fly(t, [[code, 1000, 560, 1.32], [spy + 0.4, 980, 540, 1.42]])} h={17.1}
      back={<Who t={t} id="puzzled" x={860} y={1290} gh={960} feel="think" lx={0.9} ly={0.35} a={sn(t, 1.6) * 2} />}
      top={<DeskTop t={t} id="k1" x={1240} clock="5:06" flip={pr(t, code + 0.1, code + 0.65, back)} />} />
  );
  const spyshot = () => {
    const turn = pr(t, spyw - 0.1, spyw + 0.75, eio),
      sx = Math.cos(turn * Math.PI);
    return (
      <Sitting t={t} v={fly(t, [[spy, 960, 640, 1.12], [love, 940, 560, 1.32], [LE(1) + 0.8, 940, 520, 1.42]])}>
        {/* her bookcase turns round */}
        <g transform={`translate(700 950) scale(${Math.abs(sx) < 0.04 ? 0.04 : sx} 1)`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
          <rect x={-190} y={-640} width={380} height={640} fill={sx > 0 ? '#c99866' : '#9db7d0'} />
          {sx > 0
            ? [0, 1, 2, 3].map((r) => (
                <g key={r}>
                  <rect x={-168} y={-622 + r * 154} width={336} height={134} fill="#8f6340" strokeWidth={4} />
                  {[...Array(9)].map((_, i) => <rect key={i} x={-160 + i * 36} y={-590 + r * 154 + rnd(i + r * 9) * 22} width={31} height={102 - rnd(i + r * 9) * 22} fill={['#ef6a55', '#2f9aa0', '#e3a21a', '#6d8fc4', '#fff1d0'][Math.floor(rnd(i * 3 + r) * 5)]} strokeWidth={3} />)}
                </g>
              ))
            : (
              <g transform="scale(-1 1)">
                <rect x={-164} y={-610} width={328} height={270} rx={12} fill="#dff6ee" />
                <circle cy={-475} r={112} fill="#a8e6cf" strokeWidth={4} />
                <circle cy={-475} r={70} fill="none" strokeWidth={3} />
                <circle cy={-475} r={30} fill="none" strokeWidth={3} />
                <path d="M0 -475L0 -587A112 112 0 0 1 79 -554Z" fill="#fff" opacity={0.7} strokeWidth={3} transform={`rotate(${t * 160} 0 -475)`} />
                <Laddoo x={46} y={-510} r={17} />
                <Laddoo x={-54} y={-440} r={17} />
                {[...Array(12)].map((_, i) => <circle key={i} cx={-130 + (i % 6) * 52} cy={-280 + Math.floor(i / 6) * 60} r={17} fill={sn(t, 0.7, i * 0.23) > 0 ? ['#ff8a70', '#ffd84a', '#7fe0a8'][i % 3] : '#eef3f8'} strokeWidth={4} />)}
                <rect x={-150} y={-160} width={300} height={120} rx={12} fill="#eef3f8" />
                <path d={`M-140 -100${[...Array(14)].map((_, i) => `l20 ${(i % 2 ? 1 : -1) * (14 + 30 * Math.abs(sn(t, 0.8, i * 0.17)))}`).join('')}`} fill="none" stroke={CORAL} strokeWidth={5} />
              </g>
            )}
        </g>
        <Shade x={1080} y={1012} w={150} />
        <Who t={t} id="innocent" x={1080} y={1012} gh={890} feel={t > love - 0.1 ? 'sly' : 'calm'} sun={popIn(t, spyw - 0.35, 0.4)} hat={popIn(t, spyw - 0.55, 0.4)} a={t > love ? Math.sin(cl((t - love) / 0.5) * Math.PI) * -3 : 0} />
      </Sitting>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="1" list={[{a: 0, C: text}, {a: guests, C: table, by: 'push', d: 0.45}, {a: code, C: kit, by: 'iris', x: 960, y: 560, d: 0.45}, {a: spy, C: spyshot, by: 'iris', x: 860, y: 400, d: 0.5, c: '#ffd23a'}]} />
    </g>
  );
};

/* 2  No. To find out what went wrong, we have to follow one letter down the wire ... A computer cannot store a letter. */
const S2: React.FC<T> = ({t}) => {
  const wrong = wd(2, 'wrong'),
    follow = wd(2, 'follow') - 0.2,
    down = wd(2, 'down') - 0.05,
    wire = wd(2, 'wire') - 0.35,
    here = wd(2, 'here') - 0.1,
    sur = wd(2, 'surprise'),
    comp = wd(2, 'computer'),
    cannot = wd(2, 'cannot'),
    letter = wd(2, 'letter', 2);
  const kit = () => {
    const dive = pr(t, down - 0.05, wire + 0.35, ei),
      v = fly(t, [[L(2) - 0.4, 860, 640, 1.24], [wrong, 880, 650, 1.34], [follow, 950, 620, 1.2], [down, 1050, 650, 1.32], [wire + 0.4, 1210, 720, 1.6]]),
      sh = pr(t, down - 0.35, down + 0.1, eio), // he gets small behind the island ...
      wk = pr(t, down + 0.1, wire + 0.35, lin), // ... and walks over it into the screen
      gh = mix(mix(960, 230, sh), 130, wk),
      fx = mix(mix(890, 960, sh), 1250, wk),
      fy = mix(mix(1290, 824, sh), 806, wk) - Math.abs(Math.sin(wk * 14)) * 10;
    return (
      <g>
        <Kitchen t={t} v={v} h={17.5}
          back={wk === 0 && (t < follow ? <Who t={t} id="puzzled" x={870} y={1290} gh={960} feel="worry" lx={t > wrong - 0.2 ? -0.7 : 0.8} ly={0.5} /> : <Who t={t} id="follow" x={sh > 0 ? fx : 870 + pr(t, follow, down - 0.35) * 20} y={sh > 0 ? fy : 1290 - Math.abs(Math.sin((t - follow) * 7)) * 12} gh={gh} feel="calm" lx={0.9} />)}
          top={
            <g>
              {[[480, 902, 0.86], [660, 922, 0.78], [990, 926, 0.74]].map(([x, y, s], i) => (
                <Bowl key={i} t={t} x={x} y={y - (t > wrong && t < wrong + 0.35 ? Math.sin(((t - wrong) / 0.35) * Math.PI) * 22 : 0)} s={s} seed={i + 1} mood={t > wrong ? 'sad' : 'calm'} lx={t > wrong ? (i === 2 ? -0.7 : 0.8) : 0} fill={i === 1 ? '#fff6e0' : undefined} />
              ))}
              <DeskTop t={t} id="k2" x={1240} clock="5:30" over={wk > 0 && <Halo x={500} y={380} r={420 * dive} />} />
              {wk > 0 && <Who t={t} id="follow" x={fx} y={fy} gh={gh} feel="calm" lx={0.9} />}
            </g>
          }
        />
        <circle cx={proj(v, 1240, 740)[0]} cy={proj(v, 1240, 740)[1]} r={dive * 500} fill="#fff" opacity={dive * 0.9} />
      </g>
    );
  };
  const tube = () => {
    const meet = wire + 0.95,
      q = kf(t, [[wire, 0.62], [meet, 0.17], [meet + 0.45, 0.17], [here + 0.9, 0.5]]),
      [ax, ay, as] = track(q),
      bow = Math.sin(cl((t - meet + 0.1) / 0.6) * Math.PI),
      after = pr(t, meet + 0.45, here + 0.9, eio),
      [bx, by, bs] = track(mix(0.06, 0.36, after));
    return (
      <Wire t={t} v={fly(t, [[wire, 1040, 700, 1.5], [meet, 960, 700, 1.32], [here + 0.7, 1060, 680, 1.5]])}>
        {after > 0.5 && <Tile t={t} x={ax} y={ay} s={as * 1.5} ch="अ" skin="must" mood="happy" bag go={1} lx={0.5} />}
        <Who t={t} id="follow" x={mix(620, bx - 20, after)} y={mix(1068, by, after)} gh={mix(760, 760 * bs, after)} feel="happy" a={bow * 9} lx={0.8} />
        {after <= 0.5 && <Tile t={t} x={ax + 120 * (1 - after)} y={ay} s={as * 1.75} ch="अ" skin="must" mood="happy" bag go={t > meet && t < meet + 0.45 ? 0 : 1} bow={-bow} lx={-0.8} />}
      </Wire>
    );
  };
  const tries: [number, number, number, number][] = [[comp - 0.1, 560, 640, 0], [comp + 0.75, 560, 640, 180], [letter - 0.55, 560, 640, -90]];
  const hall = () => {
    const at = (c: number) => popIn(t, c, 0.3),
      v = fly(t, [[here, 960, 560, 1.03], [sur + 0.3, 930, 600, 1.12], [comp, 860, 640, 1.3], [LE(2) + 0.7, 820, 640, 1.38]]);
    const slam = tries.map(([a]) => Math.sin(cl((t - a - 0.25) / 0.3) * Math.PI)),
      turn = kf(t, tries.map(([a, , , r], i) => [a + 0.05, r] as [number, number]).flatMap((x, i) => (i ? [[x[0], tries[i - 1][3]], [x[0] + 0.25, x[1]]] : [x])) as [number, number][]),
      push = slam.reduce((s, x) => s + x, 0),
      walk = pr(t, here + 0.1, comp - 0.1, eio);
    return (
      <g>
        <Hall t={t} v={v}>
          {/* the front desk of the hall, with its bell */}
          <g strokeLinejoin="round" stroke={INK} strokeWidth={5}>
            <path d="M1090 940h330l22 118h-374Z" fill="url(#qWhite)" />
            <rect x={1072} y={918} width={366} height={26} rx={8} fill="url(#qGold)" />
            <g transform={`translate(1300 918) rotate(${t > sur && t < sur + 0.5 ? sn(t, 0.09) * 6 : 0})`}>
              <path d="M-36 -8A36 36 0 0 1 36 -8Z" fill="url(#qGold)" />
              <rect x={-44} y={-10} width={88} height={11} rx={5} fill="#8a5a12" />
              <circle cy={-48 + (t > sur - 0.05 && t < sur + 0.12 ? 6 : 0)} r={7} fill="#8a5a12" />
            </g>
            <Card x={1184} y={870} w={150} s={48} c="#a02c1b">
              0 or 1
            </Card>
          </g>
          {t > sur && t < sur + 0.6 && <circle cx={1300} cy={880} r={40 + (t - sur) * 260} fill="none" stroke="#ffd23a" strokeWidth={9 * (1 - (t - sur) / 0.6)} />}
          <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M130 780L116 1046M432 780L446 1046" stroke="#b97a10" strokeWidth={16} strokeLinecap="round" />
            <rect x={76} y={532} width={410} height={256} rx={14} fill="url(#qWhite)" />
          </g>
          <g transform="translate(380 660)">
            <Niche x={0} y={0} w={168} h={210} />
          </g>
          <g transform="translate(180 660)">
            <Niche x={0} y={0} w={168} h={210} />
          </g>
          <Shade x={1270 - 30} y={1052} w={0} />
          <Who t={t} id="follow" x={mix(1500, 930, walk)} y={1040} gh={620} flip feel={t > cannot ? 'worry' : 'calm'} lx={-0.8} />
          <g transform={`rotate(${turn} 600 672)`}><Tile t={t} x={mix(1300, 600, walk) - push * 86} y={1046 - (t > comp - 0.1 ? 250 * at(comp - 0.1) : 0) - 0} s={1.28} ch="अ" skin="must" mood={t > letter ? 'sad' : t > cannot ? 'shock' : 'calm'} bag={t < comp + 0.7} go={walk < 1 ? 1 : 0} lx={-0.9} a={-push * 6} arms={[t > comp ? 1 : 0, t > comp ? 0.7 : 0]} legs /></g>
          {t > comp - 0.1 && (
            <g strokeLinejoin="round" stroke={INK} strokeWidth={5} transform={`translate(600 1046) scale(1 ${at(comp - 0.1)})`}>
              <path d="M-84 0V-230M84 0V-230" strokeWidth={17} strokeLinecap="round" />
              <path d="M-84 0V-230M84 0V-230" stroke="#d3a071" strokeWidth={8} strokeLinecap="round" />
              <rect x={-104} y={-252} width={208} height={22} rx={8} fill="#d3a071" />
              <path d="M-80 -80H80M-80 -150H80" stroke="#b98357" strokeWidth={12} />
            </g>
          )}
          {tries.map(([a], i) => <Bonk key={i} t={t} a={a + 0.36} x={492} y={690} r={70} />)}
          {t > comp + 0.7 && (
            <g strokeLinejoin="round" stroke={INK} strokeWidth={4} transform={`translate(760 1044) scale(${at(comp + 0.7)})`}>
              <path d="M-13 -44Q-13 -58 0 -58Q13 -58 13 -44" fill="none" />
              <rect x={-38} y={-48} width={76} height={50} rx={7} fill="#b5563c" />
              <path d="M-16 -48v50M16 -48v50" stroke="#ffd98a" />
            </g>
          )}
        </Hall>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="2" list={[{a: 0, C: kit}, {a: wire + 0.3, C: tube, by: 'iris', x: 1100, y: 640, d: 0.5}, {a: here + 0.55, C: hall, by: 'iris', x: 1220, y: 600, d: 0.5}]} />
    </g>
  );
};

/* 3  It has no place to put one. All it has is switches ... So how do you keep an alphabet in a box of switches? */
const DOTS: Record<string, string[]> = {
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  I: ['111', '010', '010', '010', '010', '010', '111'],
  N: ['10001', '11001', '10101', '10101', '10011', '10001', '10001'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
};
const SIGN = [0, 1, 2, 3, 4, 5, 6].map((r) => [...'BINARY'].map((c) => DOTS[c][r]).join('0'));
const S3: React.FC<T> = ({t}) => {
  const no = wd(3, 'no'),
    place = wd(3, 'place'),
    put = wd(3, 'put'),
    sw = wd(3, 'switches') - 0.15,
    off = wd(3, 'off'),
    on = wd(3, 'on'),
    zero = wd(3, 'zero'),
    one = wd(3, 'one', 2),
    bin = wd(3, 'binary') - 0.1,
    so = wd(3, 'So') - 0.25,
    alpha = wd(3, 'alphabet') - 0.25,
    box = wd(3, 'box');
  const wide = () => {
    const far = t > bin - 0.6,
      v = far ? fly(t, [[bin - 0.6, 960, 560, 1.3], [so + 0.4, 960, 500, 1.1]]) : fly(t, [[L(3) - 0.4, 900, 620, 1.35], [place + 0.4, 960, 560, 1.05], [off, 760, 600, 1.4]]);
    return (
      <Hall t={t} v={v}>
        {NICHES.map(([x, y, w, h, c], i) => {
          const a = sw + c * 0.13 + (i % 7) * 0.02,
            lit = far ? (sn(t, 0.55, rnd(i)) > 0 ? 1 : 0) : t > a + 0.35 && sn(t, 1.2, rnd(i * 3)) > -0.2 ? 1 : 0;
          return <Sw key={i} x={x + (x < 960 ? 5 : -5)} y={y + h * 0.16} s={h / 250} on={lit} pop={far ? 1 : popIn(t, a, 0.3)} />;
        })}
        {/* far away the lamps go on for ever */}
        {[...Array(60)].map((_, i) => {
          const d = i % 2,
            c = Math.floor(i / 2) % 6,
            r = Math.floor(i / 12);
          return (far || t > sw + 0.9) && <circle key={i} cx={d ? 1392 - c * 30 : 552 + c * 30} cy={560 + r * 58 + c * (r - 1) * -5} r={5.4 - c * 0.5} fill={sn(t, 0.8, rnd(i)) > 0 ? '#ffc93a' : '#c4d0e2'} />;
        })}
        <Shade x={960} y={1010} w={90} />
        <Who t={t} id="follow" x={mix(900, 960, pr(t, L(3), sw))} y={1012} gh={430} feel={t > sw ? 'shock' : 'calm'} lx={0.7} ly={-0.5} />
        {/* the letter tries one wall, then the other */}
        {!far && (
          <Tile t={t} x={kf(t, [[L(3), 1130], [no - 0.3, 1130], [no, 560], [place - 0.3, 560], [place + 0.05, 1370], [put + 0.1, 1370], [put + 0.55, 1190]], eio)} y={kf(t, [[L(3), 1012], [no - 0.3, 1012], [no, 700], [place - 0.3, 700], [place - 0.12, 600], [place + 0.05, 700], [put + 0.1, 700], [put + 0.55, 1012]], eio)} s={0.95} ch="अ" skin="must" mood={t > sw ? 'shock' : t > put ? 'sad' : t > no ? 'shock' : 'calm'} bag lx={t < place - 0.3 ? -0.8 : 0.8} ly={-0.5} a={t > no && t < put + 0.1 ? sn(t, 0.3) * 9 : 0} />
        )}
        <Bonk t={t} a={no} x={500} y={620} r={80} />
        <Bonk t={t} a={place + 0.05} x={1430} y={620} r={80} />
        {far && (
          <g transform={`translate(960 ${mix(-200, 330, pr(t, bin - 0.45, bin + 0.15, back))})`}>
            <path d="M-330 -100V-420M330 -100V-420" stroke={INK} strokeWidth={9} />
            <rect x={-428} y={-118} width={856} height={236} rx={26} fill="url(#qGold)" stroke={INK} strokeWidth={6} />
            <rect x={-408} y={-99} width={816} height={198} rx={16} fill="#f7fbff" stroke={INK} strokeWidth={4} />
            {SIGN.map((row, r) => [...row].map((q, c) => {
              const lit = q === '1' && t > bin + (c / row.length) * 0.3 && !(t > bin + 0.45 && t < bin + 0.55);
              return <circle key={r + '_' + c} cx={(c - (row.length - 1) / 2) * 24} cy={(r - 3) * 25.5} r={10.4} fill={lit ? '#ff9d1f' : '#dbe5f0'} stroke={lit ? '#a8430c' : '#b7c6d8'} strokeWidth={2.4} />;
            }))}
          </g>
        )}
      </Hall>
    );
  };
  const row = () => {
    const v = fly(t, [[off - 0.4, 960, 560, 0.92], [zero, 960, 540, 1.04], [bin - 0.4, 960, 540, 1.12]]);
    return (
      <g>
        <rect width={1920} height={1080} fill="#eef3fb" />
        <g transform={`translate(960 540) scale(${v.z}) rotate(${v.r}) translate(${-v.cx} ${-v.cy})`}>
          <Wall y={540} w={250} h={430} x0={-184} n={9} rows={3} row={(i, r) => {
            const me = r === 1 && i === 3, me2 = r === 1 && i === 4,
              s = me ? kf(t, [[off - 0.12, 1], [off + 0.05, 0]], lin) : me2 ? kf(t, [[on - 0.12, 0], [on + 0.05, 1]], lin) : sn(t, 1.4, rnd(i * 3 + r)) > 0 ? 1 : 0;
            return <Sw x={0} y={me || me2 ? -20 : 30} s={me || me2 ? 1.32 : 1.25} on={s} digit={(me && t > zero - 0.05) || (me2 && t > one - 0.05)} />;
          }} />
          {[[659, off, 'OFF', zero, NAVY], [945, on, 'ON', one, '#c2410c']].map(([x, a, w], i) => (
            <Card key={i} x={x as number} y={236} w={i ? 168 : 196} s={70} k={popIn(t, a as number)} c={i ? '#c2410c' : NAVY}>
              {w as string}
            </Card>
          ))}
          {[[659, zero], [945, one]].map(([x, a], i) => t > a && t < a + 0.55 && <circle key={i} cx={x} cy={684} r={60 + (t - a) * 190} fill="none" stroke="#ef6a55" strokeWidth={14 * (1 - (t - a) / 0.55)} />)}
        </g>
      </g>
    );
  };
  const crate = () => {
    const v = knock(fly(t, [[so, 960, 560, 1.04], [alpha, 960, 580, 1.16], [LE(3) + 0.7, 960, 620, 1.3]]), t, box, 9);
    const BX = 1130,
      BY = 1000;
    return (
      <Hall t={t} v={v}>
        <Shade x={BX} y={BY + 6} w={270} />
        <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <path d={`M${BX - 230} ${BY - 200}L${BX - 200} ${BY - 246}H${BX + 260}L${BX + 230} ${BY - 200}Z`} fill="#7a5636" />
        </g>
        {[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((ch, i) => {
          const a = alpha + 0.05 + rnd(i * 3) * 0.75,
            q = cl((t - a) / 0.42),
            col = i % 9,
            rw = Math.floor(i / 9),
            tx = BX - 190 + col * 48 + rw * 10,
            ty = BY - 210 - rw * 62 - rnd(i) * 26,
            y = mix(-160, ty, q * q) + (q >= 1 ? -Math.abs(Math.sin(cl((t - a - 0.42) / 0.3) * Math.PI)) * 26 : 0);
          return t < a ? null : (
            <g key={i} transform={`translate(${tx} ${y}) rotate(${(rnd(i * 7) - 0.5) * 50 + (1 - q) * 160})`}>
              <rect x={-31} y={-62} width={62} height={76} rx={12} fill={SK[['blue', 'pink', 'mint', 'white', 'must'][i % 5]][0]} stroke={INK} strokeWidth={4} />
              <G ch={ch} s={44} y={4} c={SK[['blue', 'pink', 'mint', 'white', 'must'][i % 5]][1]} />
              {[-11, 11].map((d) => <g key={d}><circle cx={d} cy={-44} r={8} fill="#fff" stroke={INK} strokeWidth={2.4} /><circle cx={d - 3} cy={-43} r={4} fill={INK} /></g>)}
            </g>
          );
        })}
        <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <path d={`M${BX - 240} ${BY - 204}H${BX + 236}V${BY}H${BX - 240}Z`} fill="#dcae70" />
          <path d={`M${BX - 240} ${BY - 34}H${BX + 236}M${BX - 240} ${BY - 176}H${BX + 236}`} stroke="#a87440" strokeWidth={5} />
        </g>
        {[...Array(6)].map((_, i) => <Sw key={i} x={BX - 192 + i * 76} y={BY - 86} s={0.66} on={sn(t, 1.1, rnd(i)) > 0 ? 1 : 0} />)}
        <Shade x={700} y={1030} w={130} />
        <Who t={t} id="follow" x={690} y={1034} gh={760} feel={t > alpha + 0.4 ? 'worry' : 'calm'} lx={0.8} ly={t < box ? -0.8 : 0} />
      </Hall>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="3" list={[{a: 0, C: wide}, {a: off - 0.4, C: row, by: 'iris', x: 400, y: 620, d: 0.4}, {a: bin - 0.5, C: wide, by: 'iris', x: 960, y: 540, d: 0.45}, {a: so, C: crate, by: 'push', d: 0.45}]} />
    </g>
  );
};

/* 4  You make a list, and give every character a number. Capital A is sixty-five ... this is called encoding. */
const ASC: [string, string][] = [['A', '65'], ['B', '66'], ['C', '67'], ['D', '68'], ['a', '97'], ['7', '55'], ['?', '63'], [',', '44']];
const S4: React.FC<T> = ({t}) => {
  const list = wd(4, 'list') - 0.1,
    give = wd(4, 'give'),
    num = wd(4, 'number'),
    cap = wd(4, 'Capital') - 0.1,
    six = wd(4, 'sixty-five'),
    bin = wd(4, 'In') - 0.1,
    seven = wd(4, 'Seven'),
    turn = wd(4, 'Turning') - 0.35,
    chars = wd(4, 'characters'),
    nums = wd(4, 'numbers'),
    enc = wd(4, 'encoding');
  const ones = [wd(4, 'one'), ...[1, 2, 3, 4, 5].map((n) => wd(4, 'zero', n)), wd(4, 'one', 2)];
  const desk = () => {
    const v = fly(t, [[L(4) - 0.4, 960, 260, 1.5], [list + 0.5, 960, 700, 1.22], [cap, 960, 700, 1.24], [six, 900, 700, 1.38], [bin + 0.5, 880, 700, 1.44]]);
    const q: [string, string, string, number][] = [['B', 'pink', '66', 1], ['a', 'mint', '97', 2], ['7', 'white', '55', 3], ['?', 'red', '63', 4], [',', 'teal', '44', 5]];
    const step = pr(t, cap, cap + 0.5, back);
    return (
      <Library t={t} v={v}>
        <Open x={1010} y={900} s={0.98} k="ascii" rows={ASC} open={pr(t, list, list + 0.5, back)} hot={0} hotP={t > six - 0.1 ? 1 : 0} note="THE LIST" flick={(t - list) / 0.5} />
        {q.map(([ch, sk, n, i]) => {
          const a = give + (i - 1) * 0.24,
            x = [0, 1420, 1580, 1735, 420, 270][i],
            come = pr(t, L(4) + 0.1 + i * 0.09, give + 0.1, eo),
            from = i < 4 ? 2100 : -200;
          return (
            <g key={ch}>
              <Tile t={t} x={mix(from, x, come)} y={i % 2 ? 985 : 955} s={1.02} ch={ch} skin={sk} mood={t > a ? 'happy' : 'calm'} go={come < 1 ? 1 : 0} arms={[0, 0]} lx={i < 4 ? -0.7 : 0.7} seed={i} />
              <Ticket x={x} y={mix(560, 655, pr(t, a, a + 0.3, back)) - (i % 2 ? 0 : 30)} n={n} s={0.72 * popIn(t, a, 0.3)} a={(i % 3) * 5 - 5} />
            </g>
          );
        })}
        <Tile t={t} x={mix(600, 570, step)} y={mix(940, 1010, step)} s={mix(1, 1.42, step)} ch="A" skin="blue" mood={t > six ? 'proud' : 'happy'} lx={t > six ? 0 : 0.6} arms={[0, t > six - 0.1 ? 1 : 0]} />
        <Ticket x={742} y={742} n="65" s={1.2 * popIn(t, six - 0.05)} a={8} />
      </Library>
    );
  };
  const row = () => {
    const v = fly(t, [[bin, 760, 560, 0.94], [ones[3], 1010, 540, 1.02], [ones[6], 1010, 540, 1.02], [seven + 0.2, 960, 540, 1], [turn + 0.5, 960, 560, 1.05]]);
    const fr = pr(t, seven, seven + 0.4, eio);
    return (
      <g>
        <rect width={1920} height={1080} fill="#eef3fb" />
        <g transform={`translate(960 540) scale(${v.z}) rotate(${v.r}) translate(${-v.cx} ${-v.cy})`}>
          <Wall y={520} w={204} h={440} x0={960 - 6 * 236} n={13} rows={3} row={(i, r) => {
            const k = i - 3;
            if (r !== 1 || k < 0 || k > 6) return null;
            const a = ones[k] - 0.08,
              on = bits(65, 7)[k];
            return <Sw x={0} y={-10} s={1.42} pop={popIn(t, a - 0.05, 0.22)} on={on ? pr(t, a + 0.02, a + 0.12, lin) : 0} digit={t > a + 0.06} />;
          }} />
          {ones.map((a, k) => <Bonk key={k} t={t} a={a} x={960 + (k - 3) * 236} y={345} r={90} c={k % 6 ? '#8ea6c6' : '#ffb52e'} />)}
          {fr > 0 && <rect x={130} y={280} width={1660} height={478} rx={34} fill="none" stroke="#ef5a43" strokeWidth={15} pathLength={1} strokeDasharray={`${fr} 1`} />}
          <Card x={960} y={204} w={640} s={78} k={popIn(t, seven - 0.05)} c="#a02c1b">
            7 switches
          </Card>
          <rect x={-300} y={800} width={2600} height={500} fill="#fbfdff" />
          <rect x={-300} y={796} width={2600} height={16} fill="url(#qGold)" stroke="#6d4a16" strokeWidth={4} />
          <Tile t={t} x={300} y={1030} s={0.94} ch="A" skin="blue" mood="proud" scarf={popIn(t, ones[0] - 0.3, 0.5)} lx={0.7} ly={-0.5} arms={[0, t > seven ? 1 : 0]} />
        </g>
      </g>
    );
  };
  const way = () => {
    const v = fly(t, [[turn, 420, 700, 1.4], [nums, 900, 680, 1.2], [enc, 960, 640, 1.05], [LE(4) + 0.7, 960, 640, 1.1]]);
    return (
      <Library t={t} v={v}>
        <Halo x={960} y={800} r={960} ry={300} o={0.75} />
        <Tile t={t} x={330} y={990} s={1.7} ch="A" skin="blue" mood="happy" scarf={1} lx={0.8} arms={[0, 0]} />
        <Arr x0={500} y0={790} x1={mix(520, 760, 1)} y1={790} p={pr(t, chars + 0.2, nums, eio)} w={20} />
        <Ticket x={930} y={790} n="65" list="ASCII" s={1.6 * popIn(t, nums - 0.05)} />
        <Arr x0={1080} y0={790} x1={1230} y1={790} p={pr(t, nums + 0.25, nums + 0.7, eio)} w={20} />
        {t > nums + 0.6 && <g transform={`translate(1520 760) scale(${popIn(t, nums + 0.6)})`}>
          <rect x={-272} y={-76} width={544} height={196} rx={26} fill="#fffdf6" stroke={INK} strokeWidth={6} />
          <Lamps n={65} k={7} x={0} y={-10} r={27} digits />
        </g>}
        {t > enc - 0.05 && <g transform={`translate(640 ${mix(300, 500, popIn(t, enc - 0.05, 0.4))})`}>
          <path d="M-250 120Q-10 20 250 120" stroke={INK} strokeWidth={0} fill="none" />
          <Card x={0} y={0} w={620} s={96} c="#fff" bg="#d6452f">
            ENCODING
          </Card>
          <path d="M-26 82H26L0 128Z" fill="#d6452f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>}
      </Library>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="4" list={[{a: 0, C: desk}, {a: bin, C: row, by: 'push', d: 0.45}, {a: turn, C: way, by: 'iris', x: 330, y: 800, d: 0.5}]} />
    </g>
  );
};

/* 5  In the early days, different computers used different lists ... ASCII ... a hundred and twenty-eight ways. Enough for English. */
const Cans: React.FC<{t: number; a: number}> = ({t, a}) => {
  const p = pr(t, a, a + 0.5, eo),
    sag = 90 + sn(t, 0.35) * 22;
  return p <= 0 ? null : (
    <g strokeLinejoin="round" stroke={INK} strokeWidth={5}>
      <path d={`M380 640Q960 ${640 + sag * 2} 1560 610`} stroke="#fff" strokeWidth={10} fill="none" pathLength={1} strokeDasharray={`${p} 1`} />
      <path d={`M380 640Q960 ${640 + sag * 2} 1560 610`} stroke="#a02c1b" strokeWidth={5} fill="none" pathLength={1} strokeDasharray={`${p} 1`} />
      {[[362, 640, 14], [1578, 610, -14]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r + sn(t, 0.3, i / 2) * 4})`}>
          <rect x={-42} y={-38} width={84} height={76} rx={8} fill="url(#qGrey)" />
          <rect x={-42} y={-18} width={84} height={34} fill="url(#qRed)" />
        </g>
      ))}
    </g>
  );
};
const Bubble: React.FC<{x: number; y: number; k: number; flip?: boolean; s?: number; children: string}> = ({x, y, k, flip, s = 90, children}) =>
  k <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d={`M-120 -60Q-120 -110 -60 -110H60Q120 -110 120 -60V0Q120 50 60 50H${flip ? 40 : 0}L${flip ? 70 : -70} 104L${flip ? 0 : -40} 50H-60Q-120 50 -120 0Z`} fill="#fffdf6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <Txt x={0} y={4} s={s} c="#d6452f">
        {children}
      </Txt>
    </g>
  );
const Smile: React.FC<{x: number; y: number; s: number; m: Mood2}> = ({x, y, s, m}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none">
    {m === 'happy' ? <path d="M-26 -8Q0 -2 26 -8Q20 22 0 22Q-20 22 -26 -8Z" fill="#8d2a2a" strokeLinejoin="round" /> : m === 'shock' ? <ellipse rx={12} ry={15} fill="#8d2a2a" /> : <path d={m === 'sad' ? 'M-22 10Q0 -12 22 10' : 'M-22 0H22'} />}
  </g>
);
const S5: React.FC<T> = ({t}) => {
  const diff = wd(5, 'different') - 0.1,
    lists = wd(5, 'lists'),
    not = wd(5, 'not'),
    talk = wd(5, 'talk') - 0.35,
    nine = wd(5, 'In', 2) - 0.2,
    six = wd(5, 'sixties'),
    asc = wd(5, 'ASCII'),
    sev = wd(5, 'Seven') - 0.15,
    hund = wd(5, 'hundred'),
    en = wd(5, 'Enough') - 0.35,
    eng = wd(5, 'English');
  const lab = () => {
    const nod = asc + 0.1,
      late = t > nine,
      v0 = late
        ? knock(fly(t, [[nine, 960, 600, 1.05], [six, 960, 620, 1.12], [asc, 960, 660, 1.26], [sev + 0.5, 960, 690, 1.36]]), t, asc, 18)
        : fly(t, [[L(5) - 0.4, 400, 560, 1.36], [diff, 440, 560, 1.36], [diff + 1.1, 560, 560, 1.36], [lists - 0.7, 1500, 560, 1.36], [lists + 0.3, 1500, 560, 1.38], [talk + 0.4, 960, 540, 1.04], [nine + 0.4, 960, 540, 1.08]]);
    const m: Mood2 = late ? (t > nod ? 'happy' : 'calm') : t > not ? 'sad' : 'calm';
    const cards: [number, number, string, number][] = [[210, 250, 'A = 12 ?', diff], [470, 330, 'A = 90 ?', diff + 0.45], [1640, 330, 'A = 7 ?', lists - 0.55]];
    const drop = t < asc ? pr(t, asc - 0.35, asc, ei) : 1;
    return (
      <Lab t={t} v={v0} front={null}>
        <Smile x={139} y={578} s={1.2} m={m} />
        <Smile x={275} y={584} s={0.95} m={m} />
        <Smile x={1794} y={560} s={1} m={m} />
        {/* A goes from one cabinet to the next with his 65, and nobody knows it */}
        {!late && (() => {
          const x = kf(t, [[L(5) - 0.3, 330], [diff + 0.2, 560], [diff + 1.0, 640], [lists - 0.5, 1330]], (q) => q);
          return <Tile t={t} x={x} y={905} s={1.05} ch="A" skin="blue" scarf={1} mood={t > lists - 0.4 ? 'sad' : t > diff + 0.3 ? 'shock' : 'proud'} lx={t > lists - 0.6 ? 0.8 : t > diff ? -0.8 : 0.5} ly={-0.5} go={(t > L(5) && t < diff + 0.2) || (t > diff + 1 && t < lists - 0.5) ? 1 : 0} />;
        })()}
        {!late && cards.map(([x, y, s, a], i) => (
          <g key={i}>
            <path d={i === 0 ? 'M190 300L150 340' : i === 1 ? 'M400 370L310 420' : 'M1700 380L1760 440'} stroke={INK} strokeWidth={6} opacity={popIn(t, a) > 0.9 ? 1 : 0} strokeLinecap="round" />
            <g transform={`translate(${x} ${y}) rotate(${[-4, 3, 4][i] + sn(t, 2, i * 0.3)}) scale(${popIn(t, a)})`}>
              <rect x={-128} y={-60} width={256} height={112} rx={14} fill="url(#qPaper)" stroke={INK} strokeWidth={6} />
              <rect x={-128} y={-60} width={256} height={26} rx={12} fill={[CORAL, TEAL, MUST][i]} stroke={INK} strokeWidth={5} />
              <Txt x={0} y={30} s={51} c={NAVY}>
                {s}
              </Txt>
            </g>
          </g>
        ))}
        {!late && <Cans t={t} a={talk} />}
        {!late && <Bubble x={560} y={600} k={popIn(t, not)}>{'?!'}</Bubble>}
        {!late && <Bubble x={1370} y={570} k={popIn(t, not + 0.25)} flip>{'??'}</Bubble>}
        {late && [[90, 260], [214, 330], [330, 380], [440, 420], [620, 420], [1290, 540], [1480, 560], [1560, 575], [1700, 440], [1830, 430], [1690, 560]].map(([x, y], i) => <Flower key={i} x={x} y={y} s={1.15 * popIn(t, nine + 0.15 + i * 0.07)} c={['#ff8fb0', '#ffb347', '#b79af0', '#fff'][i % 4]} a={sn(t, 2, i * 0.13) * 14} />)}
        {late && t < asc - 0.3 && (
          <g transform={`translate(960 ${1000}) scale(${popIn(t, nine + 0.55)}) rotate(${-24 + sn(t, 0.45) * 6})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <rect x={-13} y={-400} width={26} height={240} rx={6} fill="#8a5a38" />
            <path d="M-20 -440h40l-6 48h-28Z" fill="#5c3c22" />
            <path d="M0 -190Q70 -200 58 -130Q52 -104 78 -70Q92 10 0 10Q-92 10 -78 -70Q-52 -104 -58 -130Q-70 -200 0 -190Z" fill="url(#qMust)" />
            <circle cy={-104} r={25} fill="#33231a" />
            <path d="M-26 -34H26" strokeWidth={12} />
            <path d="M-7 -390V-36M0 -390V-36M7 -390V-36" stroke="#fff6d8" strokeWidth={2.4} />
            <Flower x={-50} y={-50} s={0.6} />
          </g>
        )}
        {t > asc - 0.35 && t < asc && [0, 1, 2].map((i) => <path key={i} d={`M${880 + i * 80} ${mix(-300, 640, drop) - 60}v-160`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}
        {t > asc - 0.35 && <Book t={t} x={960} y={mix(-260, 1012, drop)} s={1.55} k="ascii" mood={t > asc + 0.15 ? 'happy' : 'calm'} arms={[t > asc + 0.15 ? 1 : 0, t > asc + 0.15 ? 1 : 0]} sq={t > asc ? Math.sin(cl((t - asc) / 0.35) * Math.PI) * 0.18 : 0} />}
        <Bonk t={t} a={asc} x={960} y={1000} r={250} c="#ffb52e" n={14} />
      </Lab>
    );
  };
  const count = () => {
    const at = (i: number) => mix(sev + 0.35, hund + 0.05, i / 6),
      n = [0, 1, 2, 3, 4, 5, 6].filter((i) => t > at(i)).length,
      v = fly(t, [[sev, 960, 560, 1.05], [hund, 960, 540, 1.22], [en + 0.4, 960, 540, 1.28]]),
      bump = n ? Math.sin(cl((t - at(n - 1)) / 0.25) * Math.PI) : 0,
      state = Math.floor(t * 9) % 128;
    return (
      <Hall t={t} v={v}>
        <Halo x={960} y={560} r={860} ry={420} o={0.8} />
        <rect x={330} y={850} width={1260} height={34} rx={12} fill="url(#qGold)" stroke={INK} strokeWidth={6} />
        <path d="M430 884V1080M1490 884V1080" stroke={INK} strokeWidth={26} />
        <path d="M430 884V1080M1490 884V1080" stroke="#d9a93f" strokeWidth={14} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <Sw key={i} x={960 + (i - 3) * 164} y={758} s={1.42} pop={popIn(t, at(i) - 0.08, 0.22)} on={(state >> (6 - i)) & 1} />)}
        <g transform={`translate(960 ${430}) scale(${1 + bump * 0.16})`}>
          <G ch={n ? String(2 ** n) : ''} s={250} y={90} c="#d6452f" edge="#fff" />
        </g>
        <Card x={960} y={262} w={860} s={56} k={popIn(t, hund + 0.45)} c={NAVY}>
          2 × 2 × 2 × 2 × 2 × 2 × 2
        </Card>
      </Hall>
    );
  };
  const seats = () => {
    const v = fly(t, [[en, 960, 560, 1.05], [LE(5) + 0.7, 960, 545, 1.1]]),
      gate = pr(t, eng + 0.15, eng + 0.55, eio);
    return (
      <Library t={t} v={v}>
        <Halo x={960} y={540} r={1000} ry={560} o={0.7} />
        <Seats x={960 - 8 * 76} y={222} c={76} pop={(n) => popIn(t, en + 0.05 + (n / 128) * 1, 0.25)} />
        <Card x={960} y={142} w={400} s={62} c="#1c4a86">ASCII</Card>
        <Tile t={t} x={mix(120, 190, pr(t, en, eng, eo))} y={1000} s={1.2} ch="A" skin="blue" mood="proud" scarf={1} lx={0.6} ly={-0.4} />
        <g transform={`translate(960 920) rotate(${mix(-90, 0, back(gate))} -180 0) scale(${gate > 0 ? 1 : 0})`}>
          <Card x={0} y={0} w={500} s={62} c="#fff" bg="#2f9e6a">FULL HOUSE</Card>
        </g>
      </Library>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="5" list={[{a: 0, C: lab}, {a: sev, C: count, by: 'iris', x: 960, y: 760, d: 0.4}, {a: en, C: seats, by: 'push', d: 0.4}]} />
    </g>
  );
};

/* 6  But Dadi writes in Hindi ... ASCII has a number for the semicolon. It has none for her. She says nothing, but she remembers it. */
const S6: React.FC<T> = ({t}) => {
  const hin = wd(6, 'Hindi'),
    looks = wd(6, 'looks') - 0.1,
    lett = wd(6, 'letter'),
    list = wd(6, 'list'),
    asc = wd(6, 'ASCII') - 0.1,
    semi = wd(6, 'semicolon'),
    none = wd(6, 'none'),
    she = wd(6, 'She', 2) - 0.3,
    noth = wd(6, 'nothing'),
    rem = wd(6, 'remembers');
  const club = () => {
    const v = fly(t, [[L(6) - 0.4, 960, 600, 1.08], [hin, 960, 720, 1.36], [lett + 0.6, 860, 740, 1.42], [asc, 960, 700, 1.24], [semi, 1010, 720, 1.34], [none, 1030, 720, 1.42], [she + 0.4, 1060, 720, 1.5]]),
      w = pr(t, L(6), looks, eio),
      sm = pr(t, asc, none - 0.1, lin),
      shut = pr(t, none - 0.05, none + 0.75, eio);
    return (
      <Lab t={t} v={v}>
        {/* the lab as a club: carpet, ropes, lights */}
        <path d="M885 770H1035L1230 968H690Z" fill="url(#qRed)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M905 770L735 968M1015 770L1185 968" stroke="#ffd98a" strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${420 + i * 360} 60L${420 + i * 360 + sn(t, 2.6, i * 0.23) * 240 - 90} 900h180Z`} fill={['#ff9db8', '#ffe27a', '#9fe3ff', '#c7b2ff'][i]} opacity={0.2} />)}
        {[[-1, 640, 950, 1], [1, 1280, 950, 1], [-1, 830, 790, 0.5], [1, 1090, 790, 0.5]].map(([, x, y, k], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${k})`} stroke={INK} strokeWidth={5}>
            <rect x={-9} y={-190} width={18} height={190} fill="url(#qGold)" />
            <circle cy={-200} r={18} fill="url(#qGold)" />
            <ellipse rx={38} ry={11} fill="url(#qGold)" />
          </g>
        ))}
        {[[640, 770, 830, 698], [1280, 770, 1090, 698]].map(([a, b, c, d], i) => <g key={i} fill="none"><path d={`M${a} ${b}Q${(a + c) / 2} ${b + 60} ${c} ${d}`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M${a} ${b}Q${(a + c) / 2} ${b + 60} ${c} ${d}`} stroke="#b83a55" strokeWidth={12} strokeLinecap="round" /></g>)}
        <Tile t={t} x={960} y={mix(790, 962, w)} s={mix(0.45, 1.42, w)} ch="अ" skin="must" bag mood={shut > 0.3 ? 'sad' : t > asc ? 'calm' : 'happy'} go={w < 1 ? 1 : 0} lx={w < 1 ? 0 : sm > 0 && sm < 1 ? mix(1, -1, sm) : -0.9} ly={w < 1 ? 0 : 0.2} />
        {/* the semicolon, a regular guest */}
        {sm > 0 && sm < 1 && <Tile t={t} x={mix(1640, 380, sm)} y={966} s={0.86} ch=";" skin="pink" mood={t > semi + 0.35 ? 'wink' : 'happy'} pass={popIn(t, semi - 0.35)} go={1} pace={2.2} lx={-0.6} flip />}
        {/* the shutter comes down in front of her */}
        {shut > 0 && (
          <g>
            <clipPath id="shut"><rect x={790} y={560} width={340} height={408} /></clipPath>
            <g clipPath="url(#shut)">
              <g transform={`translate(0 ${mix(-420, 0, shut)})`} stroke={INK} strokeWidth={4}>
                <rect x={798} y={556} width={324} height={410} fill="#e6edf5" />
                {[...Array(10)].map((_, i) => <path key={i} d={`M798 ${594 + i * 40}H1122`} stroke="#9db0c8" strokeWidth={5} />)}
                <rect x={798} y={944} width={324} height={22} fill="url(#qGrey)" />
              </g>
            </g>
            <rect x={782} y={534} width={356} height={40} rx={10} fill="url(#qGrey)" stroke={INK} strokeWidth={5} opacity={popIn(t, none - 0.15)} />
            <Card x={960} y={750} w={292} s={48} k={popIn(t, none + 0.55)} c="#a02c1b">0 to 127</Card>
          </g>
        )}
        <Open x={560} y={1006} s={0.62} k="ascii" note="ASCII" rows={ASC} flick={t > lett - 0.1 && t < asc + 0.2 ? ((t - lett + 0.1) * 2.3) % 1 : 0} hot={-1} />
        <g transform={`translate(1450 1006) rotate(${t > none && t < none + 0.45 ? sn(t, 0.09) * 6 : 0})`} stroke={INK} strokeWidth={5}>
          <path d="M-42 -8A42 42 0 0 1 42 -8Z" fill="url(#qGold)" />
          <rect x={-50} y={-10} width={100} height={12} rx={5} fill="#8a5a12" />
          <circle cy={-54} r={7} fill="#8a5a12" />
        </g>
        <Bonk t={t} a={none - 0.02} x={1450} y={966} r={80} c="#ffb52e" />
      </Lab>
    );
  };
  const home = () => {
    const v = fly(t, [[she, 1000, 560, 1.2], [noth, 1000, 470, 1.5], [rem - 0.1, 990, 480, 1.52], [rem + 0.5, 940, 585, 1.13], [LE(6) + 0.8, 930, 590, 1.16]]),
      wr = pr(t, rem + 0.1, rem + 0.75, lin);
    return (
      <Sitting t={t} v={v}>
        <Shade x={1050} y={1012} w={150} />
        <Who t={t} id="innocent" x={1050} y={1012} gh={900} feel={t > rem ? 'sly' : 'stern'} lx={t > rem ? -0.8 : 0} ly={t > rem ? 0.6 : 0} />
        <g strokeLinejoin="round" stroke={INK} strokeWidth={5}>
          <path d="M690 868L672 1010M800 868L818 1010" strokeWidth={16} strokeLinecap="round" />
          <path d="M690 868L672 1010M800 868L818 1010" stroke="#b98357" strokeWidth={8} strokeLinecap="round" />
          <rect x={590} y={844} width={312} height={26} rx={10} fill="#d3a071" />
          {/* a very old, very full notebook */}
          <g transform="translate(746 842) rotate(-1)">
            <path d="M-128 0Q-60 -16 0 -4Q60 -16 128 0V-170Q60 -188 0 -174Q-60 -188 -128 -170Z" fill="#a5522f" transform="translate(0 4)" />
            <path d="M-118 -8Q-60 -22 0 -8V-172Q-60 -186 -118 -168Z" fill="url(#qPaper)" />
            <path d="M118 -8Q60 -22 0 -8V-172Q60 -186 118 -168Z" fill="url(#qPaper)" />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-102 ${-146 + i * 27}q20 -7 40 0t40 -2`} fill="none" stroke="#8aa0bb" strokeWidth={4} />)}
            {[0, 1, 2, 3, 4].map((i) => <path key={'x' + i} d={`M-106 ${-146 + i * 27}H-18`} fill="none" stroke="#d6452f" strokeWidth={3} />)}
            <g stroke="none">
              <clipPath id="ink"><rect x={8} y={-170} width={104 * wr} height={90} /></clipPath>
              <g clipPath="url(#ink)"><Txt x={60} y={-112} s={34} c="#a02c1b">ASCII</Txt></g>
            </g>
            <path d="M118 -168l12 4V-2l-12 -6M130 -164l10 5V4l-10 -6" fill="#efdcb2" strokeWidth={3} />
            <g transform={`translate(${12 + 100 * wr} ${-112 + sn(t, 0.16) * 7}) rotate(24)`} opacity={t > rem - 0.05 ? 1 : 0}>
              <path d="M0 0L-7 -22V-120H9V-22Z" fill="url(#qMust)" />
              <path d="M0 0L-4 -12H5Z" fill={INK} />
            </g>
          </g>
        </g>
      </Sitting>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="6" list={[{a: 0, C: club}, {a: she, C: home, by: 'iris', x: 960, y: 420, d: 0.45}]} />
    </g>
  );
};

/* 7  So India made a longer list, called ISCII. One more switch doubles the room ... The second half is for Indian scripts. */
const S7: React.FC<T> = ({t}) => {
  const longer = wd(7, 'longer'),
    isc = wd(7, 'ISCII'),
    has = wd(7, 'has') - 0.15,
    sw = wd(7, 'switch'),
    dbl = wd(7, 'doubles') - 0.1,
    two = wd(7, 'two'),
    fifty = wd(7, 'fifty-six'),
    first = wd(7, 'first'),
    same = wd(7, 'same'),
    second = wd(7, 'second') - 0.05,
    ind = wd(7, 'Indian');
  const lab = () => {
    const v = knock(fly(t, [[L(7) - 0.4, 1200, 620, 1.3], [longer, 1130, 700, 1.36], [isc, 1090, 710, 1.44], [has + 0.5, 1080, 700, 1.5]]), t, longer + 0.35, 8),
      r = pr(t, L(7) - 0.2, longer + 0.35, eo),
      x = mix(2050, 1240, r);
    return (
      <Lab t={t} v={v}>
        <Book t={t} x={820} y={940} s={1.35} k="ascii" mood={t > longer + 0.3 ? 'shock' : 'happy'} lx={0.9} />
        <g transform={`translate(${x} 950)`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <ellipse cy={6} rx={210} ry={16} fill="#3b2c4a" opacity={0.2} stroke="none" />
          <path d="M-150 -140V-16M150 -140V-16M210 -230L150 -140" fill="none" strokeWidth={14} />
          <rect x={-176} y={-150} width={352} height={24} rx={8} fill="url(#qGold)" />
          <rect x={-160} y={-50} width={320} height={16} rx={6} fill="url(#qGold)" />
          {[-140, 140].map((q) => <g key={q} transform={`translate(${q} -10) rotate(${-x})`}><circle r={20} fill="#3d3a55" /><path d="M-18 0H18M0 -18V18" stroke="#fff" strokeWidth={4} /></g>)}
          {/* tea, because it is a tea trolley */}
          <g transform="translate(96 -50)"><path d="M-30 -40H26Q24 0 0 0H-6Q-28 0 -30 -40Z" fill="#fffdf6" /><path d="M26 -32q18 0 14 14q-4 10 -20 8" fill="none" /></g>
        </g>
        <Book t={t} x={x - 40} y={802} s={1.4} k="iscii" mood={t > isc ? 'proud' : 'happy'} lx={-0.6} arms={[t > isc - 0.05 ? 1 : 0, t > isc - 0.05 ? 1 : 0]} legs={false} />
        
        <Card x={820} y={570} w={250} s={50} k={popIn(t, isc + 0.1)} c="#1c4a86">0 to 127</Card>
        <Card x={1210} y={446} w={270} s={60} k={popIn(t, isc + 0.45)} c="#1a655a">0 to 255</Card>
      </Lab>
    );
  };
  const row = () => {
    const v = knock(fly(t, [[has, 960, 540, 0.98], [sw, 800, 540, 1.12], [dbl + 0.4, 900, 540, 1.02]]), t, sw + 0.1, 12),
      scr = pr(t, sw - 0.35, sw + 0.1, ei),
      state = Math.floor(t * 9);
    return (
      <g>
        <rect width={1920} height={1080} fill="#eef3fb" />
        <g transform={`translate(960 540) scale(${v.z}) rotate(${v.r}) translate(${-v.cx} ${-v.cy})`}>
          <Wall y={540} w={186} h={440} x0={960 - 3.5 * 222 - 3 * 222} n={14} rows={3} row={(i, r) => {
            const k = i - 3;
            if (r !== 1 || k < 1 || k > 7) return null;
            return <Sw x={0} y={0} s={1.36} on={(state >> (7 - k)) & 1} />;
          }} />
          <g transform={`translate(${960 - 3.5 * 222} ${mix(180, 540, scr)}) rotate(${(1 - scr) * -540})`}>
            <Sw x={0} y={0} s={1.36 * popIn(t, has + 0.1)} on={t > sw + 0.1 ? 1 : 0} />
          </g>
          <Bonk t={t} a={sw + 0.1} x={960 - 3.5 * 222} y={540} r={170} n={12} />
          <rect x={960 - 3.5 * 222 - 104} y={308} width={208} height={464} rx={20} fill="none" stroke="#ef5a43" strokeWidth={15} opacity={popIn(t, sw + 0.15)} />
          <Card x={960 - 3.5 * 222} y={232} w={250} s={76} k={popIn(t, sw + 0.15)} c="#a02c1b">8th</Card>
        </g>
      </g>
    );
  };
  const wall = () => {
    const un = pr(t, dbl + 0.1, dbl + 0.85, eio),
      sit = ind + 0.35,
      v = fly(t, [[dbl, 560, 560, 1.3], [dbl + 0.9, 960, 540, 1.03], [first, 960, 540, 1.03], [first + 0.4, 700, 540, 1.16], [second, 760, 540, 1.14], [second + 0.5, 1120, 540, 1.1], [ind, 1150, 540, 1.13], [LE(7) + 0.8, 1160, 520, 1.3]]),
      C = 53,
      X1 = 960 - 16 * C - 24,
      X2 = 960 + 24,
      Y = 380;
    const [sx, sy] = [X2 + (164 - 128) % 16 * C + C / 2, Y + Math.floor((164 - 128) / 16) * C + C / 2],
      jump = pr(t, sit - 0.35, sit + 0.05, eio),
      [ax, ay] = arc(jump, [1540, 1010], [sx, sy + 62], 160);
    return (
      <Hall t={t} v={v}>
        <Halo x={960} y={590} r={1100} ry={420} o={0.75} />
        <Seats x={X1} y={Y} c={C} />
        {un > 0 && (
          <g transform={`translate(${X2 - 24} 0) scale(${un} 1) translate(${-(X2 - 24)} 0)`}>
            <Seats x={X2} y={Y} c={C} first={128} tone="must" pop={(n) => (n === 164 ? 0 : pr(t, second + ((n - 160) / 96) * 0.95, second + ((n - 160) / 96) * 0.95 + 0.45, eo))} from={(n) => [500 + rnd(n) * 700, -420 + rnd(n * 3) * 260]} />
          </g>
        )}
        <Card x={X1 + 8 * C} y={318} w={330} s={52} c="#1c4a86">0 to 127</Card>
        <Card x={X2 + 8 * C} y={318} w={370} s={52} k={popIn(t, dbl + 0.85) * (t > dbl + 0.8 ? 1 : 0)} c="#a86d0c">128 to 255</Card>
        {t > two - 0.1 && (
          <g transform={`translate(960 208) scale(${popIn(t, two - 0.1)})`}>
            <G ch={t < fifty - 0.15 ? '2 × 128' : '256'} s={150} y={50} c="#d6452f" edge="#fff" />
          </g>
        )}
        {t > first - 0.1 && <rect x={X1 - 26} y={Y - 26} width={C * 16 + 52} height={C * 8 + 52} rx={26} fill="none" stroke="#2f9e6a" strokeWidth={14} opacity={popIn(t, first - 0.1) * (1 - pr(t, second + 0.3, second + 0.6))} />}
        {t > same - 0.1 && t < second + 1.1 && <g transform={`translate(${X1 + 8 * C} ${Y + 8 * C + 66}) scale(${popIn(t, same - 0.1)})`}><circle r={46} fill="#43b581" stroke={INK} strokeWidth={5} /><path d="M-21 1l15 17l28 -35" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
        <Tile t={t} x={330} y={1040} s={1.05} ch="A" skin="blue" mood={t > second ? 'shock' : 'proud'} scarf={1} lx={t > second ? 1 : 0} ly={-0.4} />
        <Tile t={t} x={ax} y={ay} s={mix(1.15, 0.72, jump)} ch="अ" skin="must" mood="happy" bag lx={-0.5} go={0} arms={[0, jump > 0.9 ? 1 : 0]} />
        <Card x={sx} y={sy - 118} w={270} s={44} k={popIn(t, sit)} c="#8a5606">ISCII 164</Card>
      </Hall>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="7" list={[{a: 0, C: lab}, {a: has, C: row, by: 'iris', x: 960, y: 500, d: 0.45}, {a: dbl, C: wall, by: 'push', d: 0.45}]} />
    </g>
  );
};

/* 8  It was a good idea. But everybody had it ... Number two hundred was one letter in Athens, and quite another in Moscow. */
const S8: React.FC<T> = ({t}) => {
  const good = wd(8, 'good'),
    ev = wd(8, 'everybody'),
    gr = wd(8, 'Greeks') - 0.15,
    ru = wd(8, 'Russians') - 0.2,
    all = wd(8, 'all') - 0.1,
    nums = wd(8, 'numbers'),
    n2 = wd(8, 'Number') - 0.35,
    ath = wd(8, 'Athens'),
    mos = wd(8, 'Moscow');
  const world = () => {
    const v = fly(t, [[L(8) - 0.4, 960, 640, 1.5], [good + 0.5, 960, 620, 1.42], [ev + 0.2, 960, 560, 1.04], [gr - 0.2, 900, 580, 1.08], [gr + 0.5, 540, 660, 1.5], [ru - 0.1, 560, 660, 1.5], [ru + 0.75, 1420, 660, 1.5], [all - 0.1, 1420, 650, 1.45], [nums, 960, 600, 1.04], [n2 + 0.4, 960, 590, 1.08]]);
    const T200 = (x: number, i: number) => <Ticket x={x} y={600} n="200" s={1.05 * popIn(t, nums - 0.1 + i * 0.13)} a={[-6, 3, 7][i]} />;
    return (
      <Cities t={t} v={v}>
        {[[180, 520], [330, 690], [620, 640], [770, 500], [900, 560], [1160, 330], [1330, 560], [1500, 600], [1640, 440], [1790, 300], [1710, 640], [460, 560]].map(([x, y], i) => <Bulb key={i} x={x} y={y} s={0.72 * popIn(t, ev - 0.1 + i * 0.07) * (1 - pr(t, gr - 0.1, gr + 0.3))} />)}
        <Book t={t} x={960} y={1035} s={1.45} k="iscii" mood={t > ev + 0.3 && t < all ? 'shock' : 'happy'} lx={t > ru ? 0.9 : t > gr ? -0.9 : 0} arms={[0, t > good - 0.1 && t < ev ? 1 : 0]} bulb={show(t, good - 0.1, gr, 0.3)} />
        <Book t={t} x={mix(-120, 440, pr(t, gr - 0.1, gr + 0.6, eo))} y={1035} s={1.45} k="greek" mood="happy" go={t < gr + 0.6 ? 1 : 0} lx={0.5} arms={[t > gr + 0.5 ? 1 : 0, 0]} bulb={show(t, gr + 0.45, all, 0.3)} />
        <Book t={t} x={mix(2050, 1500, pr(t, ru + 0.05, ru + 0.8, eo))} y={1035} s={1.45} k="rus" mood="happy" go={t < ru + 0.8 ? 1 : 0} lx={-0.5} arms={[0, t > ru + 0.7 ? 1 : 0]} bulb={show(t, ru + 0.65, all, 0.3)} />
        {T200(440, 0)}
        {T200(970, 1)}
        {T200(1500, 2)}
      </Cities>
    );
  };
  const doors = () => {
    const v = fly(t, [[n2, 960, 700, 1.08], [ath - 0.3, 760, 690, 1.24], [ath + 0.6, 760, 690, 1.24], [mos - 0.3, 1240, 690, 1.22], [LE(8) + 0.8, 1120, 690, 1.12]]),
      o = (a: number) => pr(t, a - 0.12, a + 0.3, back),
      ind = wd(8, 'was', 2);
    return (
      <Cities t={t} v={v}>
        <Halo x={960} y={760} r={1000} ry={420} o={0.45} />
        {([[430, 'Athens', ath, 'url(#qBlue)', 'Θ', 'white', '0'], [960, 'Delhi', ind, 'url(#qTeal)', 'प', 'must', '1'], [1490, 'Moscow', mos, 'url(#qRed)', 'Ш', 'red', '2']] as [number, string, number, string, string, string, string][]).map(([x, name, a, c, ch, sk, id]) => (
          <g key={name}>
            <Shade x={x} y={1040} w={210} />
            <Door id={id} x={x} y={1040} s={1.02} n="200" name={name} open={o(a)} c={c}>
              <Tile t={t} x={0} y={-16} s={1.32} ch={ch} skin={sk} mood="happy" arms={[0, t > a + 0.2 ? 1 : 0]} seed={x} />
            </Door>
          </g>
        ))}
        {/* the postman with one parcel for number 200 */}
        {(() => {
          const x = kf(t, [[n2, 700], [ath, 690], [ath + 0.7, 690], [mos, 1225]]),
            sit = t > mos + 0.05,
            look = t < ath ? -0.8 : t < mos - 0.4 ? 0.9 : 0.8;
          return (
            <g>
              {sit && <Parcel x={x} y={1062} s={0.94} n="200" list="" />}
              <g transform={`translate(${x} ${sit ? 962 : 1064}) scale(0.94)`}>
                <Tile t={t} x={0} y={0} s={1} ch="" skin="mint" mood={sit ? 'sad' : 'calm'} lx={look} go={t > ath + 0.7 && !sit ? 1 : 0} sit={sit} />
                <g transform={`translate(0 ${sit ? -166 : -202})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                  <path d="M-58 4Q-60 -46 0 -48Q60 -46 58 4Z" fill="url(#qBlue)" />
                  <rect x={-60} y={-6} width={120} height={16} rx={6} fill="#1c3f6e" />
                  <path d="M20 8Q70 4 84 18Q50 26 14 20Z" fill="#1c3f6e" />
                  <circle cy={-24} r={10} fill="#ffd23a" />
                </g>
                {!sit && <Parcel x={0} y={-40} s={0.72} n="200" list="" />}
              </g>
            </g>
          );
        })()}
      </Cities>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="8" list={[{a: 0, C: world}, {a: n2, C: doors, by: 'push', d: 0.5}]} />
    </g>
  );
};

/* 9  And there is our crime. Dadi's words left home as numbers ... wrong list. Right numbers, wrong book, so: nonsense. */
const S9: React.FC<T> = ({t}) => {
  const words = wd(9, 'words') - 0.15,
    crime = wd(9, 'crime'),
    left = wd(9, 'left'),
    num = wd(9, 'numbers'),
    ev = wd(9, 'Every') - 0.35,
    safe = wd(9, 'safely'),
    but = wd(9, 'But') - 0.25,
    looked = wd(9, 'looked'),
    list = wd(9, 'list'),
    right = wd(9, 'Right'),
    book = wd(9, 'book'),
    non = wd(9, 'nonsense');
  const N = ['224', '164', '133'];
  const home = () => {
    const v = fly(t, [[L(9) - 0.4, 960, 590, 1.1], [words, 960, 600, 1.16], [num, 920, 600, 1.14], [ev + 0.4, 800, 560, 1.22]]),
      DX = 1240,
      [px, py] = pt('type', 172, 470, DX, 1012, 900),
      out = pr(t, words, left - 0.05, back),
      split = popIn(t, left + 0.05, 0.4),
      go = pr(t, num - 0.05, ev + 0.4, ei);
    return (
      <Sitting t={t} v={v}>
        <Shade x={DX} y={1012} w={150} />
        <Who t={t} id="type" x={DX} y={1012} gh={900} feel={t > left ? 'happy' : 'calm'} lx={-0.8} ly={0.2} />
        <Phone id="s9" x={px + 4} y={py - 60} w={78} a={-6}><PhoneMsg t={t} /></Phone>
        {/* the evidence, pinned to the wall */}
        {t > crime - 0.05 && t < words + 0.5 && (
          <g transform={`translate(770 ${mix(-160, 470, popIn(t, crime - 0.05, 0.4))}) rotate(${-4 + sn(t, 1.4) * 2}) scale(${1 - pr(t, words + 0.1, words + 0.45, ei)})`}>
            <rect x={-250} y={-130} width={500} height={270} rx={12} fill="#fffdf6" stroke={INK} strokeWidth={6} />
            <circle cy={-108} r={17} fill="#d6452f" stroke={INK} strokeWidth={5} />
            <Txt x={0} y={-36} s={46} c="#a02c1b">EVIDENCE</Txt>
            {['à', '¤', '…'].map((c, i) => <G key={c} ch={c} x={-120 + i * 120} y={84} s={124} />)}
          </g>
        )}
        {t > words && split < 0.6 && <Tile t={t} x={mix(px, 830, out)} y={mix(py, 1010, out)} s={mix(0.2, 1.5, out)} ch="अ" skin="must" mood="happy" bag lx={-0.7} />}
        {split > 0.3 && N.map((n, i) => {
          const q = cl(go * 1.35 - i * 0.12),
            [x, y] = arc(q, [620 + i * 200, 1012], [330, 380], 140);
          return <Parcel key={n} x={x} y={y} s={1.32 * split * mix(1, 0.3, q)} n={n} a={q * -14} />;
        })}
        {t > left && go < 0.3 && <Card x={820} y={780} w={330} s={48} k={popIn(t, left + 0.2) * (1 - pr(t, num - 0.1, num + 0.2))} c="#a02c1b">अ in UTF-8</Card>}
      </Sitting>
    );
  };
  const tube = () => {
    const v = fly(t, [[ev, 1010, 700, 1.4], [safe, 960, 720, 1.26], [but + 0.4, 940, 720, 1.3]]);
    const run = pr(t, ev, safe - 0.1, (x) => 1 - (1 - x) * (1 - x));
    return (
      <Wire t={t} v={v}>
        {[...Array(8)].map((_, k) => {
          const i = 7 - k,
            q = cl(mix(0.75, 0.0, run) + i * 0.15 + 0.02),
            [x, y, z] = track(q);
          return <Parcel key={i} x={x + (i % 2 ? 60 : -50) * z} y={y} s={z * 1.55} n={['224', '164', '133', '224', '164', '184', '224', '164'][i]} tick={popIn(t, wd(9, 'Every') + 0.25 + i * 0.12, 0.25)} />;
        })}
        <Who t={t} id="follow" x={470} y={1090} gh={760} feel="happy" lx={0.9} ly={0.3} />
        {t > safe - 0.05 && <g transform={`translate(1290 500) scale(${popIn(t, safe - 0.05)})`}><circle r={104} fill="#43b581" stroke={INK} strokeWidth={8} /><path d="M-48 2l34 38l64 -78" stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
      </Wire>
    );
  };
  const at = [looked - 0.1, looked + 0.55, list - 0.2],
    odd = ['à', '¤', '…'];
  const desk = () => {
    const n = at.filter((a) => t > a).length,
      v = knock(fly(t, [[but, 820, 720, 1.4], [looked, 900, 740, 1.34], [list + 0.2, 1040, 740, 1.2], [right - 0.1, 700, 760, 1.3], [book, 900, 740, 1.24], [non, 1310, 760, 1.36], [LE(9) + 0.8, 1360, 760, 1.44]]), t, book, 12),
      hot = n ? n - 1 : -1;
    return (
      <Library t={t} v={v}>
        <Open x={980} y={920} s={0.86} k="west" note="WESTERN LIST" rows={[['à', '224'], ['¤', '164'], ['…', '133'], ['A', '65'], ['é', '233'], ['£', '163'], ['½', '189'], ['ç', '231']]} hot={t < right ? hot : -1} />
        <Book t={t} x={500} y={950} s={1.62} k="west" mood={t > book + 0.1 ? 'shock' : t > at[2] ? 'proud' : 'sure'} lx={t > book ? 0.9 : n ? 0.8 : -0.4} ly={n && t < right ? 0.2 : 0} arms={[0, n && t < right ? 1 : 0]} />
        {N.map((q, i) => {
          const come = pr(t, but + i * 0.12, but + 0.6 + i * 0.12, eo);
          return <Parcel key={q} x={mix(-100, 330 + i * 190, come)} y={1062} s={1.16} n={q} tick={popIn(t, right + 0.1 + i * 0.14, 0.25)} />;
        })}
        {odd.map((ch, i) => (
          <g key={ch}>
            {t > at[i] && (
              <Tile t={t} x={mix(980, 1440 + i * 170, pr(t, at[i], at[i] + 0.55, eo))} y={mix(800, 970, pr(t, at[i], at[i] + 0.55, eo)) - Math.sin(cl((t - at[i]) / 0.55) * Math.PI) * 130} s={1.16 * popIn(t, at[i], 0.4)} ch={ch} skin={['pink', 'mint', 'white'][i]} mood={i === 0 ? 'proud' : 'calm'} lx={-0.8} seed={i}>
                {i === 0 && <Feather x={-6} y={-196} s={0.78} a={-14 + sn(t, 1.7) * 6} />}
              </Tile>
            )}
          </g>
        ))}
        {t > non - 0.35 && (
          <g transform={`translate(1610 ${mix(300, 862, popIn(t, non - 0.35, 0.4))})`} fill="none" strokeLinejoin="round">
            <rect x={-278} y={-150} width={556} height={270} rx={12} stroke={INK} strokeWidth={34} />
            <rect x={-278} y={-150} width={556} height={270} rx={12} stroke="#f3c13a" strokeWidth={22} />
            <Card x={0} y={-150} w={440} s={60} c="#fff" bg="#d6452f">NONSENSE</Card>
          </g>
        )}
        {t > right - 0.1 && <Tile t={t} x={mix(1500, 1200, pr(t, right - 0.1, right + 0.5, eo))} y={1064} s={1.2} ch="अ" skin="must" bag mood={t > non - 0.2 ? 'shock' : 'sad'} lx={0.9} ly={-0.4} arms={[0, t > non - 0.1 ? 1 : 0]} />}
        <Cross9 t={t} a={book - 0.05} x={980} y={740} />
      </Library>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="9" list={[{a: 0, C: home}, {a: ev, C: tube, by: 'iris', x: 480, y: 330, d: 0.45}, {a: but, C: desk, by: 'iris', x: 640, y: 700, d: 0.45}]} />
    </g>
  );
};
const Cross9: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) =>
  t < a ? null : (
    <g transform={`translate(${x} ${y}) scale(${popIn(t, a)})`}>
      <circle r={112} fill="#e5484d" stroke={INK} strokeWidth={8} />
      <path d="M-46 -46L46 46M46 -46L-46 46" stroke="#fff" strokeWidth={28} strokeLinecap="round" />
    </g>
  );

/* 10  The cure? One list for everybody. Unicode ... The number of अ belongs to अ. No other character may ever use it. */
const FOLK: [string, string, string][] = [['A', 'blue', '0041'], ['अ', 'must', '0905'], ['Θ', 'white', '0398'], ['字', 'red', '5B57'], [';', 'pink', '003B'], ['Ш', 'mint', '0428'], ['அ', 'teal', '0B85'], ['ع', 'pink', '0639'], ['ก', 'white', '0E01'], ['অ', 'blue', '0985']];
const S10: React.FC<T> = ({t}) => {
  const one = wd(10, 'One'),
    uni = wd(10, 'Unicode'),
    every = wd(10, 'every') - 0.2,
    has = wd(10, 'has') - 0.45,
    own = wd(10, 'own'),
    same = wd(10, 'the', 3) - 0.2,
    mach = wd(10, 'machine'),
    the = wd(10, 'The', 4) - 0.15,
    bel = wd(10, 'belongs'),
    other = wd(10, 'No') - 0.1,
    ever = wd(10, 'ever');
  const city = () => {
    const land = uni + 0.02,
      v = knock(fly(t, [[L(10) - 0.4, 960, 640, 1.3], [one + 0.6, 960, 640, 1.22], [uni, 960, 580, 1.08], [every + 0.5, 960, 600, 1.12], [has + 0.4, 960, 640, 1.26]]), t, land, 22),
      bow = Math.sin(cl((t - one + 0.05) / 0.9) * Math.PI),
      fall = pr(t, land - 0.4, land, ei),
      side = pr(t, uni - 0.75, uni - 0.25, eio),
      hop = t > land ? Math.sin(cl((t - land) / 0.35) * Math.PI) * 60 : 0;
    return (
      <Cities t={t} v={v}>
        {t > land && <g opacity={cl((t - land) * 3)}><Rays x={1090} y={640} c="#fff4b8" o={0.5} a={t * 9} r={1000} /></g>}
        {([['greek', 520, 250], ['iscii', 960, 530], ['rus', 1400, 1670]] as ['greek' | 'iscii' | 'rus', number, number][]).map(([k, a, b], i) => <Book key={k} t={t} x={mix(a, b, side)} y={1020 - hop} s={mix(1.4, 1.2, side)} k={k} mood={t > uni - 0.3 && t < land + 0.5 ? 'shock' : 'happy'} bow={i === 2 ? -bow : bow} lx={t > uni - 0.6 ? (i === 2 ? -0.9 : 0.9) : 0} ly={t > uni - 0.5 && t < land ? -0.9 : 0} go={side > 0 && side < 1 ? 1 : 0} />)}
        {t > land - 0.4 && t < land && [0, 1, 2, 3].map((i) => <path key={i} d={`M${900 + i * 130} ${mix(-500, 300, fall)}v-240`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.85} />)}
        {t > land - 0.4 && <Book t={t} x={1090} y={mix(-300, 1012, fall)} s={2.05} k="uni" mood="happy" arms={[t > land + 0.2 ? 1 : 0, t > land + 0.2 ? 1 : 0]} sq={t > land ? Math.sin(cl((t - land) / 0.4) * Math.PI) * 0.14 : 0} />}
        <Bonk t={t} a={land} x={1090} y={960} r={420} n={16} c="#ffb52e" d={0.6} />
        {/* a parade from every city */}
        {FOLK.concat([[',', 'mint', '']]).map(([ch, sk], i) => {
          const x = i % 2 ? 2100 + i * 95 - (t - every) * 400 : -180 - i * 95 + (t - every) * 400;
          return t > every - 0.3 && x > -200 && x < 2150 ? <Tile key={ch} t={t} x={x} y={1066 - (i % 2 ? 26 : 0)} s={1.02} ch={ch} skin={sk} mood="happy" go={1} seed={i} lx={i % 2 ? -0.7 : 0.7} arms={[i % 3 ? 0 : 1, 0]} /> : null;
        })}
      </Cities>
    );
  };
  const places = () => {
    const v = fly(t, [[has, 960, 330, 1.4], [has + 0.6, 960, 640, 1.08], [own + 0.5, 960, 680, 1.12], [same + 0.5, 960, 690, 1.16]]);
    return (
      <Library t={t} v={v}>
        {FOLK.map(([ch, sk, n], i) => {
          const back2 = i > 4,
            k = i % 5,
            x = (back2 ? 465 : 300) + k * 330,
            y = back2 ? 790 : 1045,
            a = has + 0.45 + ((k * 2 + (back2 ? 0 : 1)) % 10) * 0.09;
          return { back2, el: (
            <g key={ch}>
              <Stand x={x} y={y} h={back2 ? 96 : 124} w={back2 ? 158 : 200} n={n} lit={show(t, own - 0.3 + i * 0.05, own + 0.35 + i * 0.05, 0.2)} />
              <Tile t={t} x={x} y={y - (back2 ? 106 : 136) - mix(420, 0, pr(t, a, a + 0.4, ei))} s={(back2 ? 0.84 : 1.06) * (t > a ? 1 : 0)} ch={ch} skin={sk} mood={t > own ? 'happy' : 'calm'} seed={i} arms={[0, t > own + i * 0.05 ? 1 : 0]} />
            </g>
          )};
        }).sort((a, b) => Number(b.back2) - Number(a.back2)).map((q) => q.el)}
      </Library>
    );
  };
  const page = (s: number) => (
    <g transform={`scale(${s})`}>
      <G ch="अ" x={0} y={30} s={210} c="#c27f10" />
      <Txt x={0} y={126} s={92} c="#a02c1b">0905</Txt>
      <Txt x={0} y={166} s={32} c="#7a4a08">UNICODE</Txt>
    </g>
  );
  const machines = () => {
    const v = fly(t, [[same, 960, 640, 1.06], [mach + 0.6, 960, 660, 1.16]]);
    return (
      <Lab t={t} v={v}>
        <Halo x={960} y={760} r={900} ry={330} o={0.6} />
        <Laptop id="m10" x={520} y={1040} w={560}><rect width={1000} height={625} fill="#fdfefe" />{t > same + 0.35 && <g transform={`translate(500 300) scale(${popIn(t, same + 0.35)})`}>{page(1.7)}</g>}</Laptop>
        <Phone id="p10" x={1010} y={800} w={250} t={t}>{t > same + 0.6 && <g transform={`scale(${popIn(t, same + 0.6)})`}>{page(1.05)}</g>}</Phone>
        {/* an old cabinet with a paper strip */}
        <g transform="translate(1440 1040)" stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <ellipse cy={4} rx={210} ry={18} fill="#3b2c4a" opacity={0.2} stroke="none" />
          <rect x={-180} y={-560} width={360} height={560} rx={18} fill="url(#qMint)" />
          <rect x={-158} y={-538} width={316} height={150} rx={10} fill="#eef3f8" />
          {[-78, 78].map((d) => <g key={d} transform={`translate(${d} -464) rotate(${t * 90})`}><circle r={60} fill="url(#qWhite)" /><circle r={14} fill="#33414a" />{[0, 120, 240].map((a) => <path key={a} d="M0 -22L15 -50A52 52 0 0 0 -15 -50Z" fill="#33414a" transform={`rotate(${a})`} strokeWidth={3} />)}</g>)}
          <rect x={-150} y={-366} width={300} height={24} rx={8} fill="#33414a" />
          <g transform={`translate(0 -354) scale(1 ${cl(popIn(t, same + 0.85))})`}><path d="M-128 0V306l21 -18l21 18l21 -18l21 18l21 -18l21 18l21 -18l21 18l21 -18l21 18l21 -18l25 18V0Z" fill="#fffdf6" /><g stroke="none" transform="translate(0 126)">{page(0.88)}</g></g>
        </g>
      </Lab>
    );
  };
  const alone = () => {
    const v = fly(t, [[the, 640, 640, 1.42], [bel, 700, 650, 1.36], [other - 0.3, 960, 680, 1.14], [ever, 900, 690, 1.16], [LE(10) + 0.8, 880, 690, 1.2]]),
      no = t > other + 0.5 && t < ever + 0.55 ? sn(t, 0.42) : 0,
      visit = pr(t, other, other + 0.75, eo) - pr(t, ever + 0.2, ever + 0.95, ei),
      row = (i: number) => popIn(t, bel + 0.75 + i * 0.14);
    return (
      <Library t={t} v={v}>
        <Stand x={660} y={1000} h={190} w={330} n="0905" list="UNICODE" lit={show(t, bel - 0.05, bel + 0.8)} />
        <Tile t={t} x={660 + no * 5} y={788} s={1.62} ch="अ" skin="must" mood={t > other + 0.35 && t < ever + 0.5 ? 'sure' : 'happy'} lx={t > other ? no * 0.9 - 0.2 : 0} a={no * 3} arms={[0, t > bel - 0.05 ? 1 : 0]}>
          {t > bel - 0.1 && (
            <g transform={`translate(84 -196) scale(${popIn(t, bel - 0.1)}) rotate(${96 + sn(t, 0.9) * 12})`}>
              <KeyI x={34} y={0} s={0.95} />
            </g>
          )}
        </Tile>
        {/* the second step: how the number travels */}
        <Arr x0={860} y0={905} x1={1080} y1={905} p={pr(t, bel + 0.5, bel + 0.9, eio)} w={17} />
        <g transform={`translate(1360 720) scale(${row(0)})`}><Card x={0} y={0} w={560} s={44}>on its journey: UTF-8</Card></g>
        {N10.map((n, i) => <Parcel key={n} x={1190 + i * 172} y={962} s={1.18 * row(i + 1)} n={n} />)}
        {visit > 0.01 && <Tile t={t} x={mix(-160, 370, visit)} y={1020} s={1.36} ch="à" skin="pink" mood={t > ever ? 'sad' : 'happy'} lx={0.9} ly={-0.5} go={visit > 0.98 ? 0 : 1} flip={t > ever + 0.3}><Feather x={-6} y={-196} s={0.78} a={-14 + sn(t, 1.7) * 6} /></Tile>}
        {t > ever - 0.15 && t < ever + 1 && <g transform="translate(410 600) scale(0.72)"><Cross9 t={t} a={ever - 0.15} x={0} y={0} /></g>}
      </Library>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="10" list={[{a: 0, C: city}, {a: has, C: places, by: 'iris', x: 1050, y: 640, d: 0.5, c: '#ffd23a'}, {a: same, C: machines, by: 'push', d: 0.45}, {a: the, C: alone, by: 'iris', x: 960, y: 640, d: 0.45}]} />
    </g>
  );
};
const N10 = ['224', '164', '133'];

/* 11  Six o'clock. He finds a small menu called text encoding ... The letters join hands under one long line. And there is Dadi. */
const MENU = ['Western', 'Greek', 'Russian', 'Unicode'];
const Menu: React.FC<{t: number; a: number; pick: number; sel: number}> = ({t, a, pick, sel}) => {
  const p = pr(t, a, a + 0.35, eo),
    on = t > pick ? 3 : 0;
  return p <= 0 ? null : (
    <g transform="translate(440 74)" strokeLinejoin="round">
      <clipPath id="mnu"><rect x={-10} y={-4} width={560} height={540 * p} /></clipPath>
      <g clipPath="url(#mnu)">
        <rect x={6} y={8} width={520} height={496} rx={14} fill="#3b2c4a" opacity={0.2} />
        <rect x={0} y={0} width={514} height={490} rx={14} fill="#fffdf6" stroke={INK} strokeWidth={5} />
        <rect x={0} y={0} width={514} height={86} rx={14} fill="#1c4a86" stroke={INK} strokeWidth={5} />
        <Txt x={257} y={58} s={46}>Text encoding</Txt>
        {MENU.map((m, i) => (
          <g key={m} transform={`translate(0 ${98 + i * 97})`}>
            {sel === i && <rect x={12} y={2} width={490} height={88} rx={12} fill={t > pick ? '#ffd84a' : '#d7ebfb'} stroke={t > pick ? '#d6452f' : '#8fc4f2'} strokeWidth={5} />}
            <Txt x={112} y={66} s={56} c={NAVY} anchor="start">{m}</Txt>
            {on === i && <Tick x={58} y={46} s={1.5} />}
          </g>
        ))}
      </g>
    </g>
  );
};
const Page: React.FC<{v: View; children: any}> = ({v, children}) => (
  <g>
    <Place id="kitchen_blur" v={{cx: 1000, cy: 560, z: 1.2}} d={1} />
    <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
      <rect x={10} y={-10} width={1900} height={1100} rx={50} fill="url(#qLap)" stroke={INK} strokeWidth={9} />
      <rect x={52} y={32} width={1816} height={1016} rx={20} fill="#fdfefe" stroke={INK} strokeWidth={9} />
      <path d="M1180 36H1864V640Z" fill="#dff0fb" opacity={0.5} />
      {children}
    </g>
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const finds = wd(11, 'finds'),
    menu = wd(11, 'menu') - 0.1,
    text = wd(11, 'text'),
    holds = wd(11, 'holds') - 0.1,
    pick = wd(11, 'Unicode'),
    fea = wd(11, 'feathers'),
    fall = wd(11, 'fall') - 0.15,
    join = wd(11, 'join') - 0.05,
    line = wd(11, 'long') - 0.25,
    dadi = wd(11, 'And', 2) - 0.05,
    beta = wd(11, 'Beta');
  const kit = () => {
    const v = fly(t, [[L(11) - 0.4, 900, 520, 1.1], [finds, 960, 560, 1.2], [menu + 0.4, 1080, 640, 1.36]]);
    return (
      <Kitchen t={t} v={v} h={18} ring={t < L(11) + 0.9 ? 1 : 0}
        back={<Who t={t} id="press" x={846} y={1330} gh={960} feel="think" lx={0.9} ly={0.6} />}
        top={
          <g>
            <Bowl t={t} x={480} y={902} s={0.86} seed={1} lx={0.8} />
            <Bowl t={t} x={650} y={922} s={0.74} seed={2} lx={0.8} fill="#fff6e0" />
            <DeskTop t={t} id="k11" x={1250} w={430} clock="6:00" over={<Menu t={t} a={menu} pick={1e9} sel={-1} />} />
          </g>
        } />
    );
  };
  const close = () => {
    const v = fly(t, [[text - 0.4, 960, 540, 1.02], [holds, 960, 560, 1.06], [pick, 1060, 540, 1.14], [fea, 1230, 500, 1.6]]),
      cur = pr(t, text + 0.2, holds + 0.7, eio),
      sel = Math.min(3, Math.floor(cur * 3.99));
    return (
      <Close t={t} v={v} bv={{cx: 900, cy: 560, z: 1.2}}>
        <Laptop id="c11" x={1240} y={1040} w={1000}>
          <Mail t={t} clock="6:00" msg={<Msg t={t} />}><Menu t={t} a={text - 2} pick={pick} sel={t > text + 0.2 ? sel : 0} />
            <path d="M0 0V54l14 -11l10 22l12 -6l-10 -21h18Z" transform={`translate(${mix(700, 860, cur)} ${mix(230, 500, cur) + (t > pick - 0.05 && t < pick + 0.1 ? 8 : 0)}) scale(1.25)`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </Mail>
        </Laptop>
        <Who t={t} id="press" x={286} y={1716 + (t > pick - 0.06 && t < pick + 0.12 ? 9 : 0)} gh={1480} feel={t > holds + 0.1 ? 'puff' : 'think'} lx={0.9} ly={0.35} shut={0} />
      </Close>
    );
  };
  const X0 = 148,
    Y0 = 96;
  const change = () => {
    const v = fly(t, [[fea - 0.4, 960, 540, 1.0], [join, 960, 540, 1.02], [line, 780, 540, 1.1], [dadi, 730, 420, 1.3], [beta, 690, 420, 1.42], [LE(11) + 1, 690, 425, 1.48]]),
      open = pr(t, dadi, dadi + 0.5, eio) * 86,
      conv = (r: number, at: number) => pr(t, fall + 0.15 + r * 0.07 + at * 0.018, fall + 0.5 + r * 0.07 + at * 0.018, lin),
      jn = (r: number) => pr(t, join + r * 0.08, join + 0.95 + r * 0.08, lin),
      ln = (r: number) => (t < line + r * 0.1 ? 0 : t < line + 0.45 + r * 0.1 ? pr(t, line + r * 0.1, line + 0.45 + r * 0.1, eio) : 1 + pr(t, line + 1.1 + r * 0.08, line + 1.7 + r * 0.08, lin)),
      D = popIn(t, dadi + 0.25, 0.5);
    let k = 0;
    const feathers = SLOTS.flatMap((s, r) => s.filter((q) => q.g[0] === 'à').map((q) => ({x: X0 + (q.at + 0.5) * CW, y: Y0 + r * RH + 50, n: k++, at: q.at, r})));
    const M = (hide: (r: number) => boolean) => <Msg t={t} conv={conv} join={jn} line={ln} feat={() => (t < fall ? 1 : 0)} hide={hide} />;
    return (
      <Page v={v}>
        {/* she comes out from behind the words */}
        <clipPath id="win11"><rect x={52} y={32} width={1816} height={1016} rx={20} /></clipPath>
        {D > 0 && <g clipPath="url(#win11)"><Halo x={1050} y={620} r={420 * D} /><Who t={t} id="innocent" x={mix(560, 1060, D)} y={1130} gh={900} feel="happy" lx={-0.5} talk={speak(t, beta, LE(11))} a={(1 - D) * -8} /></g>}
        <g transform={`translate(${X0} ${Y0})`}>{M((r) => r > 2)}</g>
        <g transform={`translate(${X0} ${Y0 + open})`} opacity={1 - 0.55 * pr(t, dadi, dadi + 0.5)}>{M((r) => r < 3)}</g>
        {t > fall && feathers.map((f) => {
          const a = fall + f.n * 0.022 + rnd(f.n) * 0.12,
            d = t - a;
          if (d < 0) return <Feather key={f.n} x={f.x - 1} y={f.y} s={0.62} a={-28} />;
          const y = f.y + 150 * d * d + 130 * d,
            x = f.x + sn(d, 1.5, rnd(f.n * 3)) * 46;
          return y > 1080 ? null : <Feather key={f.n} x={x} y={y} s={0.62} a={-28 + sn(d, 1.5, rnd(f.n * 3) + 0.25) * 60} />;
        })}
        {t > dadi + 0.45 && <Txt x={X0 + 450} y={Y0 + 82} s={38 } c="#a86d0c" anchor="start" o={popIn(t, dadi + 0.45)}>The real secret</Txt>}
        {t > beta - 0.2 && (
          <g transform={`translate(${X0} ${Y0 + 3 * RH + 42})`} opacity={cl((t - beta + 0.2) * 4)}>
            <rect x={-16} y={-44} width={604} height={66} rx={16} fill="#fff1c9" stroke={INK} strokeWidth={4} />
            <Txt x={286} y={3} s={38} c="#7a4a08">Beta, first, warm the ghee.</Txt>
          </g>
        )}
      </Page>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="11" list={[{a: 0, C: kit}, {a: text - 0.35, C: close, by: 'iris', x: 1200, y: 560, d: 0.45}, {a: pick + 0.45, C: change, by: 'iris', x: 1300, y: 520, d: 0.45}]} />
    </g>
  );
};

/* 12  Nothing in the message has changed. Not one zero. Not one one. He only changed the list he was reading with. */
const S12: React.FC<T> = ({t}) => {
  const beau = wd(12, 'beautiful'),
    noth = wd(12, 'Nothing'),
    chg = wd(12, 'changed'),
    zero = wd(12, 'zero'),
    one = wd(12, 'one', 3),
    he = wd(12, 'He') - 0.2,
    chg2 = wd(12, 'changed', 2),
    list = wd(12, 'list');
  const NN = [224, 164, 133];
  const px = (k: number) => 560 + k * 172,
    py = (r: number) => 270 + r * 280;
  // where the glass stops: a zero of 164 (row 1, place 1) and a one of 133 (row 2, place 5)
  const near = () => {
    const v = fly(t, [[L(12) - 0.4, 960, 540, 1.0], [beau, 960, 540, 1.03], [zero - 0.4, 960, 540, 1.05], [zero + 0.1, 860, 540, 1.24], [one - 0.4, 960, 620, 1.18], [he + 0.4, 1180, 680, 1.28]]),
      gx = kf(t, [[beau, 1980], [noth, px(0)], [chg + 0.3, px(7)], [chg + 0.7, px(4)], [zero - 0.1, px(1)], [one - 0.75, px(1)], [one - 0.1, px(5)]]),
      gy = kf(t, [[beau, 40], [noth, py(0)], [chg + 0.3, py(0)], [zero - 0.1, py(1)], [one - 0.75, py(1)], [one - 0.1, py(2)]]);
    const wall = (
      <g>
          {NN.map((n, r) => (
            <g key={n}>
              <rect x={-600} y={py(r) + 134} width={3200} height={14} fill="#c9d5e8" />
              {bits(n, 8).map((b, k) => (
                <g key={k}>
                  <Niche x={px(k)} y={py(r)} w={152} h={250}>
                    <Sw x={0} y={-12} s={0.72} on={b} digit />
                  </Niche>
                </g>
              ))}
              <Parcel x={300} y={py(r) + 128} s={1.42} n={String(n)} />
              <Niche x={1980} y={py(r)} w={152} h={250} />
            </g>
          ))}
      </g>
    );
    return (
      <g>
        <rect width={1920} height={1080} fill="#eef3fb" />
        <g transform={`translate(960 540) scale(${v.z}) rotate(${v.r}) translate(${-v.cx} ${-v.cy})`}>
          <rect x={-600} y={-500} width={3200} height={2200} fill="#eef3fb" />
          {wall}
          <Card x={300} y={86} w={300} s={44} c="#a02c1b">अ in UTF-8</Card>
          {t > beau && (
            <g transform={`translate(${gx} ${gy})`} strokeLinecap="round">
              <path d="M88 88L190 200" stroke={INK} strokeWidth={42} />
              <path d="M88 88L190 200" stroke="#b5563c" strokeWidth={28} />
              <clipPath id="mag12"><circle r={118} /></clipPath>
              <g clipPath="url(#mag12)"><rect x={-130} y={-130} width={260} height={260} fill="#eef3fb" /><g transform={`scale(1.3) translate(${-gx} ${-gy - 14})`}>{wall}</g></g>
              <circle r={124} fill="none" stroke={INK} strokeWidth={26} />
              <circle r={124} fill="none" stroke="#f3c13a" strokeWidth={15} />
              <path d="M-80 -46A92 92 0 0 1 -30 -88" stroke="#fff" strokeWidth={13} fill="none" />
            </g>
          )}
          {[[zero, 1, 1], [one, 5, 2]].map(([a, k, r], i) => t > a && <Card key={i} x={px(k) + 210} y={py(r) - 100} w={210} s={52} k={show(t, a, i ? 1e9 : one - 0.6)} c="#2f9e6a">same</Card>)}
          {t > chg - 0.05 && t < zero - 0.2 && (
            <g transform={`translate(1160 560) rotate(-7) scale(${mix(1.7, 1, pr(t, chg - 0.05, chg + 0.15, ei))})`} opacity={cl((t - chg + 0.05) * 9) * (1 - pr(t, zero - 0.45, zero - 0.2))}>
              <rect x={-560} y={-88} width={1120} height={176} rx={22} fill="#fffdf6" opacity={0.92} />
              <rect x={-560} y={-88} width={1120} height={176} rx={22} fill="none" stroke="#2f9e6a" strokeWidth={15} />
              <Txt x={0} y={32} s={92} c="#2f9e6a">NOTHING CHANGED</Txt>
            </g>
          )}
        </g>
      </g>
    );
  };
  const swap = () => {
    const v = fly(t, [[he, 960, 660, 1.12], [chg2 - 0.1, 1100, 660, 1.18], [list + 0.3, 1140, 650, 1.22], [LE(12) + 0.8, 1090, 640, 1.16]]),
      out = pr(t, chg2 - 0.4, chg2 + 0.05, ei),
      inn = pr(t, chg2 + 0.15, chg2 + 0.7, back),
      done = t > chg2 + 0.6;
    return (
      <Wire t={t} v={v} still>
        <rect x={-300} y={1000} width={2700} height={300} fill="url(#qWhite)" stroke={INK} strokeWidth={5} />
        <rect x={-300} y={992} width={2700} height={24} fill="url(#qGold)" stroke={INK} strokeWidth={5} />
        <Who t={t} id="press" x={360} y={1000} gh={700} feel={done ? 'laugh' : 'puff'} lx={0.9} ly={done ? 0 : 0.3} />
        {NN.map((n, i) => <Parcel key={n} x={740 + i * 150} y={994} s={1.04} n={String(n)} />)}
        <Arr x0={1130} y0={930} x1={1190} y1={930} p={1} w={15} />
        <g opacity={1 - out}><Book t={t} x={1320} y={994 + out * -520} s={1.12} k="west" mood="calm" a={out * 24} legs={false} lx={0.6} /></g>
        {inn > 0 && <Book t={t} x={1330} y={994 - (1 - inn) * 640} s={0.98} k="uni" mood="happy" legs={false} lx={0.7} />}
        <Arr x0={1490} y0={870} x1={1550} y1={870} p={1} w={15} />
        <Bonk t={t} a={chg2 + 0.55} x={1330} y={860} r={200} n={12} c="#ffb52e" />
        <g transform="translate(1690 994)" strokeLinejoin="round" stroke={INK} strokeWidth={6}>
          <path d="M-60 0L-40 -50H40L60 0Z" fill="url(#qLap)" />
          <rect x={-136} y={-290} width={272} height={246} rx={16} fill="url(#qLap)" />
          <rect x={-118} y={-272} width={236} height={210} rx={8} fill="#fdfefe" />
          <g stroke="none">
            {!done ? ['à', '¤', '…'].map((c, i) => <G key={c} ch={c} x={-66 + i * 66} y={-142} s={76} />) : <g transform={`translate(0 -122) scale(${popIn(t, chg2 + 0.6)})`}><G ch="अ" s={156} c="#c27f10" /></g>}
          </g>
        </g>
      </Wire>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="12" list={[{a: 0, C: near}, {a: he, C: swap, by: 'iris', x: 1000, y: 700, d: 0.45}]} />
    </g>
  );
};
/* 13  Ghee. Flour. Sugar. And at the very bottom, the secret itself. The secret is a small empty box. */
const Pan: React.FC<{t: number; x: number; y: number; ghee: number; flour: number; sugar: number; stir: number; children?: any}> = ({t, x, y, ghee, flour, sugar, stir, children}) => {
  const a = t * 5 * stir;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <path d="M-250 40H250L232 62H-232Z" fill="#33414a" />
      <ellipse cy={36} rx={170} ry={14} fill="#ff8a4a" opacity={0.75 + 0.2 * sn(t, 0.9)} stroke="none" />
      <path d="M196 -30L420 -64Q440 -62 438 -46L204 -4Z" fill="#6d4a36" />
      <path d="M-215 -34Q-205 40 -130 42H130Q205 40 215 -34Z" fill="url(#qGrey)" />
      <ellipse cy={-34} rx={216} ry={56} fill="#c4ccd6" />
      <ellipse cy={-26} rx={190} ry={43} fill="#8d97a3" stroke="none" />
      {ghee > 0 && <ellipse cy={-26} rx={186 * ghee} ry={42 * ghee} fill={flour > 0.5 ? '#eebb5c' : '#ffd23a'} stroke="none" />}
      {ghee > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${Math.cos(a + i * 2.1) * 120 * ghee} ${-26 + Math.sin(a + i * 2.1) * 26 * ghee}q30 -12 56 4`} stroke="#fff3b8" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.85} />)}
      {flour > 0 && [...Array(18)].map((_, i) => <ellipse key={i} cx={Math.cos(a * 0.8 + i * 2.4) * (30 + rnd(i) * 135)} cy={-28 + Math.sin(a * 0.8 + i * 2.4) * (6 + rnd(i) * 28)} rx={15 * flour} ry={8 * flour} fill={i % 2 ? '#d99a35' : '#f7dc9a'} stroke="none" />)}
      {sugar > 0 && [...Array(16)].map((_, i) => <path key={i} d="M-6 0L0 -7L6 0L0 7Z" transform={`translate(${Math.cos(a * 0.8 + i * 1.7) * (20 + rnd(i * 3) * 150)} ${-30 + Math.sin(a * 0.8 + i * 1.7) * (4 + rnd(i * 3) * 30)}) scale(${sugar * (0.8 + 0.5 * Math.abs(sn(t, 0.8, rnd(i))))})`} fill="#fff" strokeWidth={2} />)}
      {ghee > 0.4 && [0, 1, 2, 3].map((i) => {
        const q = (t * 0.5 + i / 4) % 1;
        return <path key={'s' + i} d={`M${-90 + i * 60} ${-80 - q * 190}q${22 * sn(t, 1.6, i * 0.3)} -26 0 -52`} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.75 * Math.sin(q * Math.PI)} />;
      })}
      {children}
    </g>
  );
};
const S13: React.FC<T> = ({t}) => {
  const ghee = wd(13, 'Ghee'),
    flour = wd(13, 'Flour'),
    sugar = wd(13, 'Sugar'),
    and = wd(13, 'And') - 0.3,
    bottom = wd(13, 'bottom'),
    secret = wd(13, 'secret'),
    empty = wd(13, 'empty') - 0.1,
    box = wd(13, 'box');
  const PX = 1300,
    PY = 864;
  const pan = () => {
    const v = fly(t, [[L(13) - 0.4, 1130, 660, 1.26], [ghee + 0.3, 1140, 670, 1.32], [and + 0.4, 1160, 680, 1.42]]),
      [hx, hy] = pt('press', 672, 560, 830, 1330, 960),
      g = pr(t, ghee - 0.15, ghee + 0.25, ei),
      f = pr(t, flour - 0.15, flour + 0.25, ei),
      z = pr(t, sugar - 0.15, sugar + 0.2, ei),
      st = t * 5,
      sx = PX - 60 + Math.cos(st) * 74,
      sy = PY - 34 + Math.sin(st) * 18;
    return (
      <Kitchen t={t} v={v} h={18.25} back={<Who t={t} id="press" x={830} y={1330} gh={960} feel="happy" lx={0.9} ly={0.7} />}
        top={
          <g>
            <Pan t={t} x={PX} y={PY} ghee={pr(t, ghee + 0.2, ghee + 0.9, eo)} flour={popIn(t, flour + 0.3)} sugar={popIn(t, sugar + 0.25)} stir={1} />
            <path d={`M${hx} ${hy}L${sx} ${sy}`} stroke={INK} strokeWidth={26} strokeLinecap="round" />
            <path d={`M${hx} ${hy}L${sx} ${sy}`} stroke="#c98a4a" strokeWidth={15} strokeLinecap="round" />
            {/* the words are the ingredients */}
            {g < 1 && <g transform={`translate(${PX} ${mix(480, PY - 60, g)})`}><rect x={-120} y={-150} width={240} height={150} rx={22} fill="url(#qMust)" stroke={INK} strokeWidth={6} /><Txt x={0} y={-46} s={116} c="#5a2f06">घी</Txt></g>}
            {g >= 1 && t < ghee + 0.75 && <g transform={`translate(${PX} ${PY - 44}) scale(${1 + pr(t, ghee + 0.25, ghee + 0.75) * 0.5} ${1 - pr(t, ghee + 0.25, ghee + 0.75)})`}><rect x={-120} y={-150} width={240} height={150} rx={22} fill="url(#qMust)" stroke={INK} strokeWidth={6} /><Txt x={0} y={-46} s={116} c="#5a2f06">घी</Txt></g>}
            {t > flour - 0.2 && f < 1 && <G ch="आटा" x={PX} y={mix(480, PY - 60, f)} s={150} c="#fffdf6" edge={INK} />}
            {t > flour + 0.2 && t < flour + 1.1 && [...Array(22)].map((_, i) => {
              const q = pr(t, flour + 0.2, flour + 1.1, eo),
                an = Math.PI * (1 + (i + 0.5) / 22);
              return <circle key={i} cx={PX + Math.cos(an) * q * (150 + rnd(i) * 190)} cy={PY - 60 + Math.sin(an) * q * (90 + rnd(i * 3) * 150)} r={20 + rnd(i * 5) * 32} fill="#fff" stroke="#d9cdb8" strokeWidth={3} opacity={1 - q} />;
            })}
            {t > sugar - 0.2 && z < 1 && <G ch="चीनी" x={PX} y={mix(470, 560, z)} s={130} c="#bfe3fb" edge={INK} />}
            {t > sugar && t < sugar + 0.9 && [...Array(34)].map((_, i) => {
              const q = ((t - sugar) * 2.2 + rnd(i)) % 1;
              return <path key={i} d="M-9 0L0 -11L9 0L0 11Z" transform={`translate(${PX - 120 + rnd(i * 3) * 240} ${mix(540, PY - 50, q * q)}) rotate(${q * 200})`} fill="#fff" stroke="#7fa9c8" strokeWidth={3} />;
            })}
          </g>
        } />
    );
  };
  const deep = () => {
    const v = fly(t, [[and, 960, 560, 1.0], [bottom, 975, 560, 1.03], [secret + 0.4, 985, 550, 1.05], [empty, 1000, 550, 1.08], [box + 0.2, 1240, 530, 1.4], [LE(13) + 0.1, 1240, 530, 1.42], [LE(13) + 0.55, 1160, 470, 0.98]]),
      LONG = 2700,
      sc = pr(t, and + 0.15, secret - 0.1, eio) * LONG,
      open = pr(t, empty, empty + 0.6, eio),
      peek = pr(t, LE(13) + 0.25, LE(13) + 0.65, back),
      shake = t > secret + 0.3 && t < empty ? sn(t, 0.16) * 4 : 0;
    return (
      <Close t={t} v={v} bv={{cx: 900, cy: 560, z: 1.2}}>
        {peek > 0 && <Who t={t} id="puzzled" x={1500} y={mix(1900, 1370, peek)} gh={1360} feel="shock" lx={-0.7} ly={0.9} />}
        <Laptop id="d13" x={1240} y={1070} w={1080}>
          <rect width={1000} height={625} fill="#fdfefe" />
          <g transform={`translate(0 ${-sc})`}>
            <g transform="translate(60 -210) scale(0.95)"><Msg t={t} conv={() => 1} join={() => 1} hide={(r) => r < 3 || r > 5} /></g>
            {[...Array(9)].map((_, i) => <path key={i} d={`M450 ${640 + i * 200}l50 46l50 -46`} stroke="#8fb4d8" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
            {[['still going', 940], ['nearly', 1740]].map(([m, y]) => <Txt key={m} x={680} y={Number(y)} s={40} c="#8fa7bf" anchor="start">{m as string}</Txt>)}
          </g>
          <rect x={974} y={86} width={14} height={526} rx={7} fill="#e2eaf2" />
          <rect x={974} y={86 + (sc / LONG) * 440} width={14} height={86} rx={7} fill="#8fa7bf" />
          {/* the stage */}
          <g transform={`translate(0 ${LONG - sc})`}>
            <rect width={1000} height={625} fill="#fbe9c6" />
            <path d="M500 -40L180 625H820Z" fill="#fff" opacity={0.75 * open} />
            <ellipse cx={500} cy={545} rx={300} ry={36} fill="#e6c98e" />
            <Box x={500} y={390} s={250} />
            {[0, 1].map((k) => (
              <g key={k} transform={k ? 'translate(1000 0) scale(-1 1)' : undefined}>
                <g transform={`scale(${1 - open * 0.8} 1)`}>
                  <path d={`M0 0H506V625H0Z`} fill="url(#qRed)" stroke={INK} strokeWidth={6} />
                  {[...Array(7)].map((_, i) => <path key={i} d={`M${40 + i * 72 + shake} 0Q${52 + i * 72 - shake} 320 ${36 + i * 72 + shake * 2} 625`} stroke="#7a2422" strokeWidth={13} fill="none" opacity={0.5} />)}
                </g>
              </g>
            ))}
            <path d="M0 0H1000V74Q917 124 833 74Q750 124 667 74Q583 124 500 74Q417 124 333 74Q250 124 167 74Q83 124 0 74Z" fill="url(#qGold)" stroke={INK} strokeWidth={6} />
          </g>
        </Laptop>
        {peek <= 0 && <Who t={t} id="puzzled" x={mix(310, 60, pr(t, LE(13) + 0.05, LE(13) + 0.3, ei))} y={mix(1650, 2100, pr(t, LE(13) + 0.05, LE(13) + 0.3, ei))} gh={1420} feel={t > box - 0.1 ? 'shock' : t > secret ? 'happy' : 'think'} lx={0.9} ly={0.2} />}
      </Close>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="13" list={[{a: 0, C: pan}, {a: and, C: deep, by: 'iris', x: 1240, y: 520, d: 0.45}]} />
    </g>
  );
};

/* 14  Not nonsense this time. A box means: I know the number, but I have no picture for it. His laptop is ten years old ... */
const S14: React.FC<T> = ({t}) => {
  const non = wd(14, 'nonsense'),
    abox = wd(14, 'box') - 0.2,
    num = wd(14, 'number'),
    pic = wd(14, 'picture'),
    his = wd(14, 'His') - 0.15,
    ten = wd(14, 'ten'),
    dadi = wd(14, "Dadi's") - 0.1,
    neu = wd(14, 'new');
  const GX = 1530;
  const wall = () => {
    const v = fly(t, [[L(14) - 0.4, 760, 620, 1.12], [non + 0.4, 800, 600, 1.16], [abox + 0.5, 1330, 590, 1.36], [num, 1290, 610, 1.36], [pic, 1420, 620, 1.4], [his + 0.4, 1440, 630, 1.36]]),
      go = pr(t, non - 0.1, non + 1.0, ei),
      pot = pr(t, pic + 0.25, pic + 0.65, back);
    const P: [string, string, string][] = [['A', 'url(#qBlue)', '0041'], ['अ', 'url(#qMust)', '0905'], ['字', 'url(#qRed)', '5B57']];
    return (
      <Library t={t} v={v}>
        <path d="M-100 286H2100" stroke={INK} strokeWidth={18} />
        <path d="M-100 286H2100" stroke="url(#qGold)" strokeWidth={10} />
        {P.map(([ch, c, n], i) => (
          <Frame key={ch} x={330 + i * 330} y={480} n={n} a={sn(t, 3.4, i * 0.3) * 0.8}>
            <rect x={-97} y={-112} width={194} height={224} fill={c} />
            <G ch={ch} x={0} y={58} s={166} c={i === 1 ? '#5a2f06' : '#fff'} />
          </Frame>
        ))}
        <Frame x={GX} y={480} w={230} h={240} n="1FADA" lit={show(t, num - 0.1, pic + 1.5)} a={sn(t, 3.4, 0.9) * 0.8}>
          <Box x={0} y={0} s={150 * (1 + 0.12 * Math.sin(cl((t - pic) / 0.5) * Math.PI))} />
        </Frame>
        <Card x={GX} y={742} w={212} s={32} c="#7a4a08">UNICODE</Card>
        {t > num && <g transform={`translate(${GX + 128} 606) scale(${popIn(t, num)})`}><circle r={36} fill="#43b581" stroke={INK} strokeWidth={5} /><path d="M-15 1l11 12l20 -25" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
        {/* the polite Western clerk may go home, with his three strangers */}
        {go < 1 && ['à', '¤', '…'].map((ch, i) => <Tile key={ch} t={t} x={mix(680 + i * 150, -700 + i * 150, go)} y={1030} s={0.95} ch={ch} skin={['pink', 'mint', 'white'][i]} mood="sad" lx={-0.8} go={go > 0 ? 1 : 0} seed={i} flip={go > 0} />)}
        {go < 1 && <Book t={t} x={mix(460, -900, go)} y={1020} s={1.36} k="west" mood={t > non ? 'sad' : 'calm'} bow={Math.sin(cl((t - non + 0.45) / 0.5) * Math.PI)} lx={-0.7} go={go > 0 ? 1 : 0} />}
        <Book t={t} x={mix(2300, 1130, pr(t, abox - 0.1, abox + 0.6, eo))} y={1014} s={1.06} k="uni" mood={t > pic ? 'sad' : t > num - 0.2 ? 'proud' : 'calm'} lx={0.8} ly={-0.5} arms={[0, t > num - 0.2 ? 1 : 0]} go={t > abox - 0.1 && t < abox + 0.55 ? 1 : 0} />
        {/* the caretaker has a potato to offer */}
        {pot > 0 && (
          <Tile t={t} x={mix(2250, 1760, pot)} y={1010} s={1.05} ch=";" skin="pink" mood="happy" lx={-0.8} ly={-0.5} arms={[1, 1]}>
            <g transform="translate(0 -300)">
              <rect x={-92} y={-86} width={184} height={150} rx={8} fill="url(#qGold)" stroke={INK} strokeWidth={6} />
              <rect x={-74} y={-68} width={148} height={114} fill="#fffdf6" stroke={INK} strokeWidth={4} />
              <path d="M-46 0Q-52 -40 -10 -40Q46 -46 50 -4Q46 34 0 30Q-42 32 -46 0Z" fill="#c99a5e" stroke={INK} strokeWidth={5} />
              <path d="M-20 -14v2M14 -16v2M-14 10Q0 18 14 8M28 4l5 3M-32 8l5 2" stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />
            </g>
          </Tile>
        )}
      </Library>
    );
  };
  const old = () => {
    const v = fly(t, [[his, 860, 560, 1.12], [ten + 0.4, 860, 520, 1.24], [dadi + 0.5, 985, 560, 1.0], [neu, 1000, 560, 1.03], [LE(14) + 0.8, 1020, 560, 1.06]]),
      inn = pr(t, dadi, dadi + 0.6, back),
      sh = pr(t, neu - 0.15, neu + 0.3, eio);
    return (
      <Close t={t} v={v}>
        <g transform={`rotate(${t > ten && t < neu ? sn(t, 0.32) * 0.4 : 0} 900 1000)`}>
          <Laptop id="o14" x={930} y={1050} w={800} dust={pr(t, his + 0.1, his + 0.5)}>
            <Mail t={t} clock="6:20" msg={<Msg t={t} conv={() => 1} join={() => 1} />} />
          </Laptop>
          <g transform={`translate(930 ${mix(-60, 392, pr(t, ten - 0.3, ten + 0.05, ei))})`}><Cake t={t} x={0} y={0} s={0.86} /></g>
          {/* and a beard of dust */}
          <path d="M700 902Q720 972 770 950Q800 1010 850 966Q890 1040 940 972Q990 1030 1030 960Q1080 1000 1110 942Q1150 960 1160 902Z" fill="#d8d0c3" stroke="#8f8678" strokeWidth={5} opacity={pr(t, ten + 0.3, ten + 0.7) * 0.96} />
        </g>
        {inn > 0 && <Phone id="n14" x={mix(2300, 1640, inn)} y={560 + sn(t, 2.4) * 8} w={330} a={5} t={t} shine={sh}><PhoneMsg t={t} /></Phone>}
        <Who t={t} id="puzzled" x={270} y={1700} gh={1460} feel={t > neu - 0.1 ? 'shock' : t > ten ? 'worry' : 'think'} lx={0.9} ly={0.1} />
      </Close>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="14" list={[{a: 0, C: wall}, {a: his, C: old, by: 'push', d: 0.45}]} />
    </g>
  );
};

/* 15  So he calls her. Dadi, the secret ingredient, a square? It is ginger, she says ... An emoji is a character too. */
const S15: React.FC<T> = ({t}) => {
  const calls = wd(15, 'calls'),
    dadi = wd(15, 'Dadi'),
    sq = wd(15, 'square'),
    it = wd(15, 'It'),
    gin = wd(15, 'ginger'),
    says = wd(15, 'says'),
    sent = wd(15, 'I') - 0.1,
    pic = wd(15, 'picture'),
    an = wd(15, 'An') - 0.2,
    emo = wd(15, 'emoji'),
    chr = wd(15, 'character'),
    num = wd(15, 'number'),
    like = wd(15, 'like');
  const call = () => {
    const heT = speak(t, dadi, sq + 0.45),
      sheT = speak(t, it, gin + 0.4),
      z = mix(1.24, 1.36, pr(t, L(15), sent, eio)),
      turn = pr(t, gin - 0.15, gin + 0.3, eio),
      draw = pr(t, sq - 0.25, sq + 0.35, eio);
    const wob = (k: number) => [...Array(24)].map((_, i) => `${i ? 'L' : 'M'}${830 + i * 11.3} ${212 + k * 8 + Math.sin(i * 0.9 - t * 16) * 15 * (heT + sheT > 0 ? 1 : 0.25)}`).join('');
    return (
      <g>
        <clipPath id="hl"><path d="M0 0H1010L910 1080H0Z" /></clipPath>
        <clipPath id="hr"><path d="M1010 0H1920V1080H910Z" /></clipPath>
        <g clipPath="url(#hl)">
          <g transform="translate(-500 0)">
            <Kitchen t={t} v={{cx: 900, cy: 600, z}} h={18.4} ring={t < dadi - 0.2 ? 1 : 0}
              back={<Who t={t} id="ring" x={870} y={1290} gh={960} feel={t > gin ? 'shock' : t > dadi ? 'worry' : 'think'} lx={t > sq - 0.3 ? 0.9 : 0.3} ly={t > sq - 0.3 ? -0.3 : 0} talk={heT} />}
              top={<g><Bowl t={t} x={600} y={905} s={0.8} seed={1} lx={0.8} /><Bowl t={t} x={1140} y={905} s={0.8} seed={3} lx={-0.8} fill="#fff6e0" /></g>} />
          </g>
        </g>
        <g clipPath="url(#hr)">
          <g transform="translate(470 0)">
            <Sitting t={t} v={{cx: 990, cy: 600, z: z - 0.06}}>
              <Shade x={1010} y={1012} w={150} />
              <Who t={t} id="explain" x={1010} y={1012} gh={890} feel={t > gin ? 'happy' : t > sq ? 'think' : 'happy'} lx={t > sq && t < it ? -0.9 : -0.4} talk={sheT} />
            </Sitting>
          </g>
        </g>
        <path d="M1010 -10L910 1090" stroke={INK} strokeWidth={26} />
        <path d="M1010 -10L910 1090" stroke="#fff" strokeWidth={16} />
        <rect x={810} y={150} width={300} height={124} rx={62} fill="#fffdf6" stroke={INK} strokeWidth={6} />
        <path d={wob(0)} stroke={heT > 0 ? '#2f9e6a' : '#d6452f'} strokeWidth={9} fill="none" strokeLinecap="round" />
        {t > sq - 0.25 && (
          <g transform={`translate(958 ${480 + sn(t, 2) * 8})`}>
            <Halo x={0} y={0} r={250} />
            {turn < 0.5 ? (
              <g transform={`scale(${Math.cos(turn * Math.PI)} 1)`}>
                <path d="M-95 -95H95V95H-95Z" pathLength={1} strokeDasharray={`${draw} 1`} fill="#fff" fillOpacity={draw} stroke={NAVY} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" />
              </g>
            ) : (
              <g transform={`scale(${Math.cos((1 - turn) * Math.PI)} 1)`}><Ginger t={t} x={0} y={10} s={1.5} mood="proud" /></g>
            )}
          </g>
        )}
        <Bonk t={t} a={gin + 0.25} x={958} y={480} r={320} n={12} c="#ffb52e" />
        <g transform={`scale(1)`} opacity={cl((t - calls + 0.1) * 5) * (1 - cl((t - dadi + 0.1) * 5))}>
          <Card x={960} y={330} w={260} s={50} c="#2f9e6a" a={sn(t, 0.2) * 3}>RING</Card>
        </g>
      </g>
    );
  };
  const phone = () => {
    const v = fly(t, [[sent, 960, 540, 1.03], [pic, 960, 560, 1.1], [an + 0.5, 980, 560, 1.16]]),
      out = pr(t, pic - 0.35, pic + 0.1, back),
      z = mix(1, 1.18, pr(t, sent, pic, eio));
    return (
      <Sitting t={t} v={v}>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#fff6df" opacity={0.45} />
        <Halo x={960} y={560} r={700} />
        <g transform={`translate(960 560) scale(${z}) translate(-960 -560)`}>
          <Phone id="b15" x={820} y={560} w={380} a={-4} t={t}><PhoneMsg t={t} ginger={out <= 0} /></Phone>
          {out > 0 && <Ginger t={t} x={mix(735, 1150, out)} y={mix(858, 560, out)} s={mix(0.5, 1.75, out)} mood="proud" lift={show(t, pic + 0.35, pic + 0.95, 0.2)} />}
        </g>
      </Sitting>
    );
  };
  const club = () => {
    const v = fly(t, [[an, 760, 660, 1.2], [chr, 980, 660, 1.14], [num, 1130, 660, 1.3], [like - 0.1, 1100, 670, 1.24], [LE(15) - 0.3, 760, 660, 1.36], [LE(15) + 0.8, 740, 660, 1.4]]),
      walk = pr(t, an + 0.1, chr + 0.1, (x) => x),
      up = pr(t, chr + 0.5, num - 0.05, eio),
      gx = mix(-150 + walk * 1010, 1230, up),
      [, gy] = arc(up, [0, 930], [0, 756], 150),
      like2 = t > like - 0.05;
    return (
      <Library t={t} v={v}>
        <Book t={t} x={1610} y={1010} s={1.66} k="uni" mood="happy" arms={[t > num - 0.2 ? 1 : 0, 0]} lx={-0.8} />
        <Stand x={1230} y={1000} h={130} w={230} n="1FADA" lit={show(t, num - 0.05, num + 0.9)} list="UNICODE" />
        <Stand x={860} y={1000} h={130} w={210} n="0905" list="UNICODE" />
        <Stand x={510} y={1000} h={130} w={210} n="0041" list="UNICODE" lit={show(t, like + 0.1, LE(15) + 0.9)} />
        <Tile t={t} x={860} y={858} s={1.16} ch="अ" skin="must" mood="happy" lx={gx < 860 ? -0.8 : 0.8} arms={[0, t > num ? 1 : 0]} />
        <Tile t={t} x={510} y={858} s={1.16} ch="A" skin="blue" scarf={like2 ? 1 + Math.sin(cl((t - like) / 0.7) * Math.PI) * 0.3 : 1} mood={like2 ? 'proud' : gx > 200 ? 'happy' : 'shock'} lx={0.8} arms={[0, like2 ? 1 : 0]} />
        <Ginger t={t} x={gx} y={gy} s={1.06} legs mood={t > num ? 'happy' : 'proud'} go={up < 0.01 ? 1 : 0} lx={0.7} arms={t > num - 0.1 ? 1 : 0} />
        <Bonk t={t} a={num} x={1230} y={760} r={250} n={11} c="#ffb52e" />
        <Tag15 t={t} a={emo} />
      </Library>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="15" list={[{a: 0, C: call}, {a: Math.max(sent, says + 0.3), C: phone, by: 'iris', x: 1420, y: 520, d: 0.45}, {a: an, C: club, by: 'iris', x: 1120, y: 560, d: 0.45}]} />
    </g>
  );
};
const Tag15: React.FC<{t: number; a: number}> = ({t, a}) => <Card x={860} y={478} w={700} s={52} k={popIn(t, a)}>an emoji is a character</Card>;

/* 16  Seven o'clock. The guests take one bite, and stop talking ... But you do not have the right list. */
const Bla: React.FC<{t: number; x: number; y: number; k: number; c: string}> = ({t, x, y, k, c}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 0.7, x) * 5}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-92 -62H92Q112 -62 112 -42V24Q112 44 92 44H-6L-40 82L-36 44H-92Q-112 44 -112 24V-42Q-112 -62 -92 -62Z" fill="#fffdf6" stroke={INK} strokeWidth={6} />
      {[0, 1].map((i) => <path key={i} d={`M-78 ${-24 + i * 34}q13 -16 26 0t26 0t26 0t26 0t26 0`} stroke={c} strokeWidth={9} fill="none" strokeDashoffset={-t * 90} strokeDasharray="46 13" />)}
    </g>
  );
const S16: React.FC<T> = ({t}) => {
  const guests = wd(16, 'guests'),
    take = wd(16, 'take'),
    bite = wd(16, 'bite'),
    stop = wd(16, 'stop'),
    what = wd(16, 'What') - 0.15,
    ask = wd(16, 'ask'),
    he = wd(16, 'He') - 0.25,
    looks = wd(16, 'looks'),
    gm = wd(16, 'grandmother'),
    she = wd(16, 'She'),
    looks2 = wd(16, 'looks', 2),
    ceil = wd(16, 'ceiling'),
    tell = wd(16, 'I') - 0.15,
    you = wd(16, 'you'),
    but = wd(16, 'But'),
    list = wd(16, 'list'),
    end = LE(16) + 0.35;
  const GH = 780,
    FY = 1236;
  const room = () => {
    const v = fly(t, [[L(16) - 0.4, 960, 560, 1.04], [guests, 960, 600, 1.1], [bite + 0.2, 1080, 620, 1.18], [stop, 1080, 620, 1.2], [what - 0.05, 1120, 630, 1.24], [what + 0.4, 1330, 650, 1.5], [ask, 1290, 660, 1.6], [he, 1240, 660, 1.56], [he + 0.5, 440, 650, 1.5], [gm, 380, 650, 1.56], [she + 0.2, 330, 640, 1.6], [ceil - 0.05, 320, 600, 1.58], [ceil + 0.45, 420, 220, 1.6], [tell, 460, 220, 1.6], [tell + 0.55, 780, 650, 1.42], [but, 740, 650, 1.46], [list, 620, 670, 1.5], [end + 0.4, 520, 680, 1.56]]);
    const came = pr(t, L(16) - 0.2, guests - 0.1, eio),
      bx = mix(-260, 500, came),
      down = pr(t, guests - 0.1, guests + 0.35, eio),
      [hx, hy] = pt('serve', 20, 560, bx, FY, GH, true),
      [px, py] = arc(down, [hx - 10, hy - 6], [955, 1012], 60),
      hush = t > stop,
      lean = pr(t, what, what + 0.6, eio) * (1 - pr(t, he, he + 0.5)),
      bend = pr(t, tell, tell + 0.5, eio);
    const eat = (i: number) => pr(t, take + i * 0.12, bite - 0.12 + i * 0.12, eio);
    const mouths: [number, number][] = [pt('friend', 196, 222, 1120, FY, GH), pt('aunt', 172, 214, 1450, FY, GH), pt('uncle', 176, 226, 1710, FY, GH)];
    const bob = (i: number) => (hush ? 0 : Math.abs(sn(t, 0.55, i * 0.3)) * -8);
    const flyT = Math.min(t, stop + 0.05);
    const gEye = (i: number) => (t > he ? -0.9 : hush && t < what ? 0 : i ? -0.8 : -0.9);
    return (
      <Dining t={t} v={v}
        back={
          <g>
            <Who t={t} id="innocent" x={250} y={FY + 20} gh={GH - 20} feel={t > list - 0.1 ? 'sly' : t > looks2 && t < tell ? 'calm' : 'happy'} lx={t > looks2 - 0.1 && t < tell + 0.2 ? 0.2 : 0.8} ly={t > looks2 - 0.1 && t < tell + 0.2 ? -1 : 0} />
            <Who t={t} id="aunt" x={1450} y={FY + bob(1)} gh={GH} feel={hush && t < what ? 'shock' : t > what ? 'think' : 'happy'} a={lean * -5} lx={gEye(1)} />
            <Who t={t} id="uncle" x={1710} y={FY + bob(2)} gh={GH + 30} feel={hush && t < what ? 'shock' : t > what ? 'think' : 'happy'} a={lean * -7} lx={gEye(2)} />
            <Who t={t} id="friend" x={1120} y={FY + bob(0)} gh={GH - 10} feel={hush && t < what ? 'shock' : t > but ? 'worry' : t > what ? 'think' : 'happy'} a={lean * -6 + (t > tell ? -3 * bend : 0)} lx={gEye(0)} ly={t > tell ? -0.2 : 0} talk={speak(t, what + 0.15, ask - 0.5)} />
            <Who t={t} id="serve" flip x={bx + bend * 70} y={FY} gh={GH + 20} feel={t > list - 0.1 ? 'sly' : t > ceil && t < tell ? 'worry' : t > looks && t < gm + 0.4 ? 'think' : 'happy'} lx={t > looks - 0.15 && t < tell ? -0.9 : 0.8} ly={t > ceil + 0.2 && t < tell ? -0.9 : 0} a={bend * 4} wink={t > list - 0.1 && t < list + 0.5 ? 1 : 0} talk={Math.max(speak(t, tell + 0.15, you + 0.35), speak(t, but, LE(16)))} />
          </g>
        }
        top={
          <g>
            <Pyramid x={px} y={py} r={34} n={5} miss={t > take + 0.24 ? 3 : t > take + 0.12 ? 2 : t > take ? 1 : 0} />
            {[0, 1, 2].map((i) => {
              const q = eat(i);
              if (t < take + i * 0.12 || q >= 1) return null;
              const [x, y] = arc(q, [955, 700], mouths[i], 120);
              return <Laddoo key={i} x={x} y={y} r={mix(34, 20, q)} seed={i} />;
            })}
            {[0, 1, 2].map((i) => t > bite + i * 0.1 && t < bite + 0.8 && [0, 1, 2, 3].map((k) => {
              const d = t - bite - i * 0.1;
              return <circle key={i + '-' + k} cx={mouths[i][0] + (k - 1.5) * 90 * d - 10} cy={mouths[i][1] + 24 + 700 * d * d - (40 + 60 * rnd(k)) * d} r={7 * cl(d * 7)} fill="#e0a23a" stroke={INK} strokeWidth={2.5} />;
            }))}
            {[[1010, 360, '#e0567a'], [1390, 330, '#3f86cf'], [1690, 345, '#8a6ac0']].map(([x, y, c], i) => <Bla key={i} t={t} x={x as number} y={y as number} c={c as string} k={show(t, guests - 0.5 + i * 0.14, stop - 0.02 + i * 0.05, 0.3)} />)}
            {/* a fly, which stops too */}
            {t > guests && t < he + 0.5 && (
              <g transform={`translate(${1260 + sn(flyT, 1.7) * 120} ${520 + sn(flyT, 0.9, 0.2) * 60})`} stroke={INK} strokeWidth={3}>
                <ellipse cx={-7} cy={-9} rx={11} ry={6} fill="#dff0fb" transform={`rotate(${hush ? 30 : sn(t, 0.09) * 30 + 30})`} />
                <ellipse cx={8} cy={-9} rx={11} ry={6} fill="#dff0fb" transform={`rotate(${hush ? -30 : sn(t, 0.09) * -30 - 30})`} />
                <ellipse rx={11} ry={8} fill="#4a4a5a" />
                <circle cx={9} cy={-3} r={4} fill="#fff" />
              </g>
            )}
            {t > ask - 1.0 && t < he + 0.3 && <Bla2 t={t} x={1010} y={400} k={popIn(t, what + 0.35)} />}
            {/* she keeps the box, and the box is shut */}
            <RecipeBox x={345} y={1064} s={0.95} open={1 - pr(t, list, list + 0.18, ei)} lock={t > list + 0.16 ? 1 : 0} />
            <Bonk t={t} a={list + 0.16} x={345} y={1010} r={150} n={9} c="#ffb52e" />
            {t > ceil - 0.2 && t < tell + 0.4 && <Gecko t={t} x={640} y={168} />}
            {t > list - 0.12 && t < list + 0.7 && <g transform={`translate(${pt('serve', 318, 150, 570, FY, GH + 20, true)[0] + 34} ${pt('serve', 318, 150, 570, FY, GH + 20, true)[1] - 20}) scale(${popIn(t, list - 0.1, 0.2)})`}><path d="M0 -24L6 -6L24 0L6 6L0 24L-6 6L-24 0L-6 -6Z" fill="#ffd23a" stroke={INK} strokeWidth={4} /></g>}
          </g>
        } />
    );
  };
  const last = () => {
    const z = mix(1, 1.08, pr(t, end, end + 3)),
      b = popIn(t, end + 0.45, 0.4);
    return (
      <g>
        <Place id="dining" v={{cx: 960, cy: 600, z: 1.5}} d={1} />
        <rect width={1920} height={1080} fill="#fff1d0" opacity={0.6} />
        <Rays x={960} y={560} c="#fff" o={0.55} a={t * 8} r={1300} />
        <g transform={`translate(960 560) scale(${z})`}>
          <Halo x={0} y={0} r={620} />
          <path d="M-330 226H330Q300 300 0 300Q-300 300 -330 226Z" fill="url(#qGold)" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <Laddoo x={0} y={-10} r={250} seed={2} />
          {[...Array(70)].map((_, i) => {
            const g = i * 2.4,
              q = 14 + 218 * Math.sqrt((i + 0.5) / 70);
            return <path key={i} d="M-15 5A15 15 0 0 0 15 5" transform={`translate(${Math.cos(g) * q} ${Math.sin(g) * q - 10}) rotate(${rnd(i) * 60 - 30})`} stroke="#a8620f" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.55} />;
          })}
          <g transform={`rotate(-5) scale(${b})`}><Box x={0} y={-10} s={170} /></g>
        </g>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="16" list={[{a: 0, C: room}, {a: end, C: last, by: 'iris', x: 960, y: 640, d: 0.5}]} />
      <Confetti t={t} a={end + 0.5} x={960} y={420} n={80} v={1500} life={3} />
      <Recap t={t} a={end + 2.0} rows={['A computer stores only numbers.', 'Encoding: the list with a number for each character.', 'ASCII 128, ISCII 256, Unicode for everybody.', 'Nonsense: right numbers, wrong list.', 'Empty box: known number, no picture.']} />
    </g>
  );
};
const Bla2: React.FC<{t: number; x: number; y: number; k: number}> = ({t, x, y, k}) => (
  <g transform={`translate(${x} ${y}) scale(${k}) rotate(${sn(t, 1.1) * 4})`}>
    <circle r={66} fill="#fffdf6" stroke={INK} strokeWidth={6} />
    <Txt x={0} y={34} s={96} c="#d6452f">?</Txt>
  </g>
);
const Gecko: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y}) rotate(${-14 + sn(t, 1.3) * 3})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M40 0Q90 ${sn(t, 1) * 16} 120 -14`} stroke={INK} strokeWidth={16} fill="none" /><path d={`M40 0Q90 ${sn(t, 1) * 16} 120 -14`} stroke="#9fcf8a" strokeWidth={9} fill="none" />
    <path d="M-20 -10l-16 -20M24 -10l14 -20M-20 10l-16 20M24 10l14 20" stroke={INK} strokeWidth={15} />
    <path d="M-20 -10l-16 -20M24 -10l14 -20M-20 10l-16 20M24 10l14 20" stroke="#9fcf8a" strokeWidth={8} />
    <ellipse rx={48} ry={16} fill="#9fcf8a" />
    <ellipse cx={-52} rx={24} ry={18} fill="#9fcf8a" />
    {[-1, 1].map((d) => <g key={d}><circle cx={-56} cy={d * 11} r={8} fill="#fff" /><circle cx={-54} cy={d * 11 + 2} r={3.6} fill={INK} stroke="none" /></g>)}
  </g>
);
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fdfefe', 760, 420]},
  {C: S2, from: ['#ffd23a', 900, 500]},
  {C: S3, from: ['#ffffff', 560, 600]},
  {C: S4, from: ['#8fc4f2', 1130, 700]},
  {C: S5, from: ['#fff0b4', 640, 500]},
  {C: S6, from: ['#f59ab0', 960, 700]},
  {C: S7, from: ['#9fe3d8', 800, 700]},
  {C: S8, from: ['#ffe066', 1160, 560]},
  {C: S9, from: ['#ffe9bd', 1000, 700]},
  {C: S10, from: ['#ffe066', 1300, 600]},
  {C: S11, from: ['#ffd23a', 700, 500]},
  {C: S12, from: ['#fff0b4', 700, 500]},
  {C: S13, from: ['#ffd23a', 1200, 700]},
  {C: S14, from: ['#fbe9c6', 1100, 560]},
  {C: S15, from: ['#fff3c4', 1500, 540]},
  {C: S16, from: ['#ffd9a0', 900, 600]},
];
