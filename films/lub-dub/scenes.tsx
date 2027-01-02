// "What Is Your Heart Slamming Shut?"  One scene per line of script.txt.
// The heart is a grand four-room hotel. Drawn straight on like a textbook diagram: the RIGHT side of the heart is on the LEFT of the screen.
import React from 'react';
import {GOLD, Glow, Pic, Shimmer, Inset, L, LE, Layer, Motes, Place, Pop, Rays, Roll, Sparks, Streaks, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  BEAT, Beats, Bose, ChestPiece, Drum, Fist, FloorDoor, Form, Frame, Guest, Heart, INK, Lung, Jug, LAMP, MoonDoor, Paint, PathArrow, Phone, Plaque, Puff, RUBY, Ring, SAPH, Shade, Stamp, Steth, Tally, Tara, Trace, Trolley, Twinkle, WallDoor, Wobble, boseAt, taraAt, thump,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;
const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
const hide = (t: number, a: number, b: number) => (t < a || t > b ? 0 : pr(t, a, a + 0.3, back) * (1 - pr(t, b - 0.25, b, ei)));

/* ---------- the suite at two in the morning ---------- */
const SUITE_LAMPS: [number, number, number][] = [[460, 560, 90], [1350, 540, 110], [960, 140, 190], [427, 400, 60], [1650, 400, 60], [1655, 360, 50]];
const FAIRY: [number, number][] = [...Array(26)].map((_, i) => {
  const u = i / 25;
  return [mix(540, 1480, u), 205 + Math.sin(u * Math.PI * 6) * 12 + Math.abs(Math.sin(u * Math.PI * 3)) * 14] as [number, number];
});
const Night: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#ffe6c0" opacity={0.16} style={{mixBlendMode: 'screen'}} />
    
    {SUITE_LAMPS.map(([x, y, r], i) => (
      <Glow key={i} x={x} y={y} r={r * (1 + 0.04 * sn(t, 2.1, i * 0.3))} c="#ffd98a" o={0.7} />
    ))}
    {FAIRY.map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={5} fill="#fff4c0" opacity={0.5 + 0.5 * Math.abs(sn(t, 1.6, i * 0.13))} />
    ))}
  </g>
);

/* ---------- the house: the heart's four rooms (positions on place_house.jpg) ---------- */
export const H = {
  vlX: 468, vrX: 1447, vY: 562, vW: 250, // the ceiling doors: tricuspid (screen left) and bicuspid (screen right)
  up: 528, down: 1046, // floors of the upper and lower rooms
  vcX: 822, pvX: 1093, // doors into the atria: vena cava (left), pulmonary veins (right)
  paX: 630, paY: 962, aoX: 1575, aoY: 1010, // exits: pulmonary artery (arch), aorta (grand door)
};
/** walk a guest along a list of points [x, y] at a steady pace; returns position and whether it is falling */
const walk = (u: number, pts: [number, number][]): [number, number] => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])),
    tot = seg.reduce((a, b) => a + b, 0);
  let d = cl(u) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) {
      const q = seg[i] ? d / seg[i] : 0;
      return [mix(pts[i][0], pts[i + 1][0], q), mix(pts[i][1], pts[i + 1][1], q)];
    }
    d -= seg[i];
  }
  return pts[pts.length - 1];
};
const SideTags: React.FC<{t: number; a: number; b?: number}> = ({t, a, b = 1e9}) => (
  <g>
    <Plaque x={260} y={150} s={34} p={hide(t, a, b)} c="#e9f0ff" fg={SAPH}>
      RIGHT side
    </Plaque>
    <Plaque x={1660} y={150} s={34} p={hide(t, a + 0.15, b)} c="#ffe9ec" fg={RUBY}>
      LEFT side
    </Plaque>
  </g>
);

/* 0  Somebody is knocking. At two in the morning, Tara rings the front desk ... She has counted four thousand. */
const TX0 = 1080,
  TY0 = 1052,
  TH0 = 760;
const S0: React.FC<T> = ({t}) => {
  const tara = wd(0, 'Tara'),
    th = wd(0, 'thump'),
    four = wd(0, 'four');
  const v = fly(t, [
    [0, 1530, 330, 1.6],
    [tara - 0.5, 1470, 360, 1.55],
    [tara + 0.6, 1130, 600, 1.18],
    [th + 0.4, 1110, 610, 1.24],
    [four - 0.8, 1230, 560, 1.22],
    [LE(0) + 0.8, 1260, 540, 1.3],
  ]);
  const kv = knock(v, t, th, 6);
  const j = thump(t, 0.5);
  const [px, py] = taraAt('tara_phone', TX0, TY0, TH0, 158, 212);
  const n = Math.round(kf(t, [[four - 1.5, 0], [four, 300], [four + 0.7, 4000]], (x) => x * x));
  return (
    <g>
      <Paint />
      <Place id="suite" v={kv} d={1}>
        <Night t={t} />
        <Frame x={1610} y={262} w={160} h={118} jump={j} a={-2} />
        <Beats t={t} a={0.5} x={1610} y={262} r={170} c="#fff3c4" />
        <Puff t={t} a={0.5 + Math.floor(Math.max(0, t - 0.5) / BEAT) * BEAT} x={1610} y={352} r={40} n={6} seed={Math.floor(t / BEAT)} />
        {t > th + 1 && t < four - 1.2 &&
          [0, 1, 2].map((i) => {
            const k = Math.floor((t - 0.5) / BEAT) - i,
              q = (t - 0.5 - k * BEAT) / (BEAT * 3);
            const x = 1200 + rnd(k * 1.7) * 600,
              y = 420 + rnd(k * 2.3) * 360;
            return (
              <text key={k} x={x} y={y - q * 50} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44 * (0.8 + 0.4 * pr(q, 0, 0.15, back))} fill="#ffe8a8" stroke={INK} strokeWidth={7} paintOrder="stroke" opacity={1 - q} transform={`rotate(${(rnd(k) - 0.5) * 20} ${x} ${y})`}>
                thump
              </text>
            );
          })}
        {/* the hotel notepad where she keeps count */}
        <g transform={`translate(1450 300) rotate(${3 + sn(t, 4) * 0.6}) scale(${popIn(t, four - 1.6, 0.45)})`}>
          <rect x={-10} y={-10} width={330} height={420} rx={10} fill="#3a1018" opacity={0.2} />
          <rect x={-16} y={-16} width={330} height={420} rx={10} fill="url(#gIvory)" stroke={INK} strokeWidth={4} />
          <rect x={-16} y={-16} width={330} height={56} rx={10} fill={RUBY} stroke={INK} strokeWidth={4} />
          <text x={149} y={24} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#fff6dc">
            THUMPS
          </text>
          <g transform="translate(14 60) scale(0.72)">
            <g transform="scale(1 1)">
              {[...Array(1)].map((_, i) => (
                <g key={i}>
                  <TallyDark n={Math.min(n, 200)} />
                </g>
              ))}
            </g>
          </g>
        </g>
      </Place>
      <Layer v={kv}>
        <Shade x={TX0} y={TY0} w={170} />
        {t < four - 1.6 ? (
          <g>
            <Tara t={t} id="tara_phone" x={TX0} y={TY0} gh={TH0} a={t > th - 0.2 ? -j * 1.2 : 0} mood={t > th - 0.2 ? 'worry' : 'calm'} lx={0.5} ly={-0.1} seed={0.3} />
            <g transform={`rotate(${t > th - 0.2 ? -j * 1.2 : 0} ${TX0} ${TY0})`}>
              <Phone x={px + 4} y={py} s={1.05} a={-18} glow={t > tara ? 1 : 0.3} />
            </g>
          </g>
        ) : (
          <Tara t={t} id="tara_count" x={TX0} y={TY0} gh={TH0} mood={t > four ? 'sly' : 'calm'} lx={0.8} ly={-0.3} seed={0.3} />
        )}
        {t > tara && t < tara + 1.2 && [0, 1, 2].map((i) => <Ring key={i} t={t} a={tara + i * 0.25} x={px} y={py - 20} r={90} c="#bfe2ff" w={6} />)}
      </Layer>
      <Pop t={t} a={th} b={th + 1.5} x={1400} y={210} s={110} c="#ffe08a" r={-6}>
        THUMP
      </Pop>
      <Pop t={t} a={four + 0.1} x={1080} y={330} s={110} c="#ffffff" r={-5}>
        4000
      </Pop>
      <Pop t={t} a={0.4} b={wd(0, 'two') - 0.1} x={900} y={820} s={120} c="#ffe08a" r={-4}>
        knock... knock...
      </Pop>
      <Pop t={t} a={wd(0, 'two')} b={tara + 0.2} x={760} y={900} s={72} c="#e8f0ff">
        2:00 am
      </Pop>
    </g>
  );
};
/** dark tally for the pale notepad: neat gates of five */
const TallyDark: React.FC<{n: number}> = ({n}) => {
  const out = [];
  for (let i = 0; i < n; i++) {
    const g = Math.floor(i / 5),
      jj = i % 5,
      gx = (g % 6) * 66,
      gy = Math.floor(g / 6) * 72;
    if (gy > 420) break;
    out.push(
      jj < 4 ? (
        <path key={i} d={`M${gx + jj * 12} ${gy}v48`} stroke="#1d2a5a" strokeWidth={5} strokeLinecap="round" />
      ) : (
        <path key={i} d={`M${gx - 6} ${gy + 38}L${gx + 44} ${gy + 8}`} stroke={RUBY} strokeWidth={5} strokeLinecap="round" />
      ),
    );
  }
  return <g>{out}</g>;
};

/* 1  Mr Bose, the night manager, comes up at once ... So who is knocking? */
const Vacant: React.FC<{t: number; p: number; x: number; y: number; w: number; h: number; bed?: boolean; tag?: number}> = ({t, p, x, y, w, h, bed, tag = 1}) =>
  p <= 0 ? null : (
    <g>
      <defs>
        <linearGradient id={`vr${x}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff0cc" />
          <stop offset="1" stopColor="#f6d49a" />
        </linearGradient>
        <linearGradient id={`vn${x}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3a3f86" />
          <stop offset="1" stopColor="#9a6aa8" />
        </linearGradient>
        <linearGradient id={`vf${x}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#b8323f" />
          <stop offset="1" stopColor="#8a1f2e" />
        </linearGradient>
      </defs>
      {/* wall, wainscot and a ruby carpet */}
      <rect x={x} y={y} width={w} height={h} fill={`url(#vr${x})`} />
      {[0.18, 0.5, 0.82].map((q) => (
        <path key={q} d={`M${x + w * q} ${y}V${y + h * 0.7}`} stroke="#e8c88a" strokeWidth={3} opacity={0.6} />
      ))}
      <rect x={x} y={y + h * 0.58} width={w} height={h * 0.12} fill="#f0d6a8" stroke="#c99a5a" strokeWidth={3} />
      <rect x={x} y={y + h * 0.7} width={w} height={h * 0.3} fill={`url(#vf${x})`} />
      <path d={`M${x + 10} ${y + h * 0.76}H${x + w - 10}M${x + 10} ${y + h * 0.95}H${x + w - 10}`} stroke="#f0b84a" strokeWidth={4} opacity={0.8} />
      {/* a tall window on the festive city at night */}
      <g transform={`translate(${x + w * 0.62} ${y + h * 0.1})`}>
        <rect x={-6} y={-6} width={w * 0.34 + 12} height={h * 0.34 + 12} rx={6} fill="url(#gGold)" stroke={INK} strokeWidth={3} />
        <rect width={w * 0.34} height={h * 0.34} fill={`url(#vn${x})`} />
        {[...Array(7)].map((_, i) => (
          <rect key={i} x={4 + i * w * 0.045} y={h * 0.34 - 30 - rnd(i + 3) * 70} width={w * 0.04} height={100} fill="#4a3a6a" />
        ))}
        {[...Array(10)].map((_, i) => (
          <rect key={'l' + i} x={8 + rnd(i * 4) * w * 0.28} y={h * 0.2 + rnd(i * 7) * h * 0.12} width={5} height={6} fill="#ffe48a" opacity={0.6 + 0.4 * Math.abs(sn(t, 2 + rnd(i), rnd(i)))} />
        ))}
        <path d={`M${w * 0.17} 0V${h * 0.34}M0 ${h * 0.17}H${w * 0.34}`} stroke="#c99a5a" strokeWidth={4} />
      </g>
      {/* a wall lamp, lit for a guest who is not there */}
      <Glow x={x + w * 0.25} y={y + h * 0.26} r={w * 0.6} c="#fff1c4" o={0.9} />
      <path d={`M${x + w * 0.25 - 18} ${y + h * 0.26 + 10}H${x + w * 0.25 + 18}L${x + w * 0.25 + 10} ${y + h * 0.26 - 22}H${x + w * 0.25 - 10}Z`} fill="#fff6d8" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      {bed && (
        <g transform={`translate(${x + w * 0.55} ${y + h * 0.9})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
          <ellipse cx={0} cy={6} rx={w * 0.5} ry={14} fill="#3a1018" opacity={0.25} stroke="none" />
          <path d={`M${-w * 0.42} -140V-250Q${-w * 0.42} -300 ${-w * 0.2} -300Q0 -330 ${w * 0.2} -300Q${w * 0.42} -300 ${w * 0.42} -250V-140Z`} fill="url(#gWood)" />
          <path d={`M${-w * 0.3} -160V-240Q0 -280 ${w * 0.3} -240V-160Z`} fill="#c2213e" opacity={0.85} />
          <rect x={-w * 0.46} y={-150} width={w * 0.92} height={112} rx={16} fill="url(#gIvory)" />
          <path d={`M${-w * 0.46} -112H${w * 0.46}V-76H${-w * 0.46}Z`} fill={RUBY} />
          <path d={`M${-w * 0.46} -88H${w * 0.46}`} stroke="#f0b84a" strokeWidth={3} />
          <rect x={-w * 0.36} y={-190} width={w * 0.32} height={48} rx={20} fill="#fffaf0" />
          <rect x={w * 0.04} y={-190} width={w * 0.32} height={48} rx={20} fill="#fffaf0" />
          <path d={`M${-w * 0.42} -38V0M${w * 0.42} -38V0`} strokeWidth={8} stroke="#7a4a2a" />
          {/* a folded towel swan: a perfectly made bed */}
          <path d={`M${w * 0.02} -150q-16 -2 -12 -16q8 -8 26 -2q2 -20 -6 -30q10 -2 12 12q2 14 -4 24q14 6 8 12Z`} fill="#fff" strokeWidth={2} />
        </g>
      )}
      {/* the door leaf, swung in against the wall */}
      <path d={`M${x} ${y}L${x + w * 0.22 * (1 - p) + 6} ${y + 20}L${x + w * 0.22 * (1 - p) + 6} ${y + h - 20}L${x} ${y + h}Z`} fill="url(#gWood)" stroke={INK} strokeWidth={3} />
      <path d={`M${x} ${y}L${x + w * (1 - p * 0.78)} ${y}L${x + w * (1 - p * 0.78)} ${y + h}L${x} ${y + h}Z`} fill="url(#gWood)" stroke={INK} strokeWidth={3} opacity={1 - p} />
      <rect x={x - 8} y={y - 8} width={w + 16} height={h + 8} fill="none" stroke="#8a5a2a" strokeWidth={12} />
      <Plaque x={x + w * 0.5} y={y + h * 0.5} s={32} p={pr(p, 0.6, 1, back) * tag} a={sn(t, 2.2) * 4}>
        EMPTY
      </Plaque>
    </g>
  );
const S1: React.FC<T> = ({t}) => {
  const bose = wd(1, 'Bose'),
    up = wd(1, 'comes'),
    left = wd(1, 'left'),
    right = wd(1, 'right'),
    who = wd(1, 'who');
  const v = fly(t, [
    [L(1) - 0.4, 1150, 560, 1.12],
    [up + 1.2, 1050, 600, 1.2],
    [left - 0.5, 700, 600, 1.12],
    [left + 0.6, 430, 580, 1.26],
    [right - 0.6, 600, 600, 1.15],
    [right + 0.5, 1380, 600, 1.2],
    [who - 0.2, 1060, 640, 1.3],
    [LE(1) + 0.8, 1040, 600, 1.38],
  ]);
  const bx = mix(2150, 1180, pr(t, bose - 0.4, up + 1.3, eo)),
    walking = t < up + 1.3,
    by = 1060 - (walking ? Math.abs(Math.sin((t - bose) * 6)) * 6 : 0);
  return (
    <g>
      <Paint />
      <Place id="corridor" v={v} d={1}>
        <rect x={-400} y={-400} width={2800} height={1900} fill="#ffe6c0" opacity={0.16} style={{mixBlendMode: 'screen'}} />
        
        {[[22, 205], [740, 420], [880, 420], [1075, 55], [1200, 260], [1265, 350], [1300, 410], [1540, 450], [1870, 210]].map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={110 + 10 * sn(t, 2, i * 0.2)} c="#ffd98a" o={0.75} />
        ))}
        <Vacant t={t} p={pr(t, left - 0.15, left + 0.5, back)} x={160} y={152} w={224} h={820} bed tag={1 - pr(t, right - 0.3, right)} />
        {/* the right-hand room: its door opens and lamplight spills on the carpet */}
        <g opacity={pr(t, right - 0.15, right + 0.4)}>
          <path d="M1566 270L1606 300V780L1566 800Z" fill="#ffe6b0" />
          <path d="M1566 800L1606 780L1500 1080H1250Z" fill="#fff1c4" opacity={0.5} />
          <Plaque x={1480} y={560} s={30} p={pr(t, right + 0.1, right + 0.5, back)} a={sn(t, 2.4) * 4}>
            EMPTY
          </Plaque>
        </g>
        {/* Tara's door, still thumping */}
        <Beats t={t} a={L(1)} x={818} y={520} r={120} c="#fff3c4" />
        <Plaque x={818} y={250} s={26} p={hide(t, L(1), up + 0.8)}>
          ROOM 72
        </Plaque>
      </Place>
      <Layer v={v}>
        <Shade x={bx} y={1060} w={150} />
        <Bose
          t={t}
          id={t > who - 0.3 ? 'bose_listen' : t > left - 0.1 ? 'bose_show' : 'bose_bow'}
          x={bx}
          y={by}
          gh={780}
          flip={t > who - 0.3 || (t > right - 0.2 && t < who - 0.3)}
          a={walking ? 2 : 0}
          lean={walking ? 0 : 1}
        />
      </Layer>
      <Pop t={t} a={wd(1, 'never')} b={left - 0.6} x={640} y={200} s={62} c="#e8f0ff">
        (whispers)
      </Pop>
      <Pop t={t} a={who} x={760} y={170} s={96} c="#ffe08a" r={-3}>
        who?
      </Pop>
    </g>
  );
};

/* 2  He fetches the stethoscope ... Under it, each thump is two ... And it is a very well run hotel. */
const BX2 = 760,
  BY2 = 1140,
  TX2 = 1260,
  TY2 = 1140,
  GH2 = 980;
const S2: React.FC<T> = ({t}) => {
  const st = wd(2, 'stethoscope'),
    under = wd(2, 'Under'),
    two = wd(2, 'two'),
    low = wd(2, 'low'),
    sharp = wd(2, 'sharp'),
    heart = wd(2, 'heart'),
    hotel = wd(2, 'hotel');
  const boxShot = t < under - 0.2;
  const ears = boseAt('bose_listen', BX2, BY2, GH2, 505, 165);
  const chest = taraAt('tara_chest', TX2, TY2, GH2, 248, 330, true);
  const ear = t > heart - 0.3 ? chest : [chest[0] + 70, chest[1] + 55] as [number, number]; // on her chest in both poses
  const v = boxShot
    ? fly(t, [[L(2) - 0.4, 1640, 470, 1.45], [st, 1660, 480, 1.55], [under - 0.2, 1620, 500, 1.6]])
    : fly(t, [[under - 0.2, 1000, 620, 1.05], [low, 1020, 600, 1.1], [heart - 0.4, 1100, 560, 1.18], [hotel - 0.5, chest[0], chest[1], 1.6], [hotel + 0.4, chest[0], chest[1], 3]]);
  const lid = pr(t, st - 0.5, st, back);
  const sx = mix(1660, 1660, 0),
    rise = pr(t, st - 0.2, st + 0.5, back);
  const g = pr(t, hotel - 0.1, hotel + 0.5, ei);
  return (
    <g>
      <Paint />
      <Place id="suite" v={v} d={1}>
        <Night t={t} o={1 - g} />
        <Frame x={1610} y={262} w={160} h={118} jump={thump(t, L(2))} a={-2} />
        {/* the first aid box on the wall */}
        <g transform="translate(1690 560)">
          <rect x={-104} y={-86} width={208} height={172} rx={16} fill="#3a1018" opacity={0.2} />
          <rect x={-110} y={-92} width={208} height={172} rx={16} fill="url(#gIvory)" stroke={INK} strokeWidth={5} />
          <rect x={-96} y={-78} width={180} height={144} rx={8} fill="#f3e2c8" />
          <g transform={`translate(-110 -92) scale(${Math.cos(lid * 1.3)} 1) skewY(${-lid * 8})`}>
            <rect x={0} y={0} width={208} height={172} rx={16} fill="url(#gIvory)" stroke={INK} strokeWidth={5} />
            <path d="M84 36h36v26h26v36h-26v26h-36v-26h-26v-36h26Z" fill={RUBY} stroke={INK} strokeWidth={3} />
          </g>
        </g>
        {boxShot && t > st - 0.3 && (
          <g transform={`translate(${sx} ${560 - rise * 210}) rotate(${sn(t, 1.4) * 6}) scale(0.8)`}>
            <Glow x={0} y={0} r={200} c="#fff6d0" o={rise * 0.8} />
            <Steth e={[-60, -80]} c={[40, 120]} s={1.3} sag={60} />
          </g>
        )}
        {boxShot && <Twinkle t={t} pts={[[1560, 380], [1780, 330], [1720, 440]]} r={22 * rise} />}
      </Place>
      {!boxShot && (
        <Layer v={v}>
          <Shade x={BX2} y={BY2 - 70} w={200} />
          <Shade x={TX2} y={TY2 - 70} w={180} />
          <Steth e={ears} c={ear} s={1.5} sag={180} />
          {/* the tube runs under his cupped hand to the ear */}
          <Bose t={t} id="bose_listen" x={BX2} y={BY2} gh={GH2} lean={0.8} />
          <Tara t={t} id={t > heart - 0.3 ? 'tara_chest' : 'tara_count'} x={TX2} y={TY2} gh={GH2} flip mood={t > heart - 0.3 ? 'happy2' : t > two ? 'shock' : 'calm'} lx={t > heart ? 0 : -0.6} ly={0.4} seed={0.6} />
          <ChestPiece x={ear[0]} y={ear[1]} s={1.5} />
          <Glow x={ear[0]} y={ear[1]} r={140 + 40 * thump(t, under)} c="#ffd0d6" o={0.6 * pr(t, under, under + 0.5)} />
        </Layer>
      )}
      {!boxShot && (
        <g opacity={pr(t, under, under + 0.4) * (1 - pr(t, hotel - 0.6, hotel - 0.2))}>
          <rect x={240} y={880} width={1440} height={170} rx={30} fill="#fff8ec" opacity={0.9} stroke={INK} strokeWidth={4} />
          <Trace x={300} y={975} w={1320} p={pr(t, under + 0.2, two - 0.1, lin)} kind={t < two ? 'lub' : 'both'} amp={0.75} c={RUBY} />
          <Plaque x={300 + 1320 * 0.3} y={850} s={40} p={popIn(t, low)} c="#fff4dc">
            low
          </Plaque>
          <Plaque x={300 + 1320 * 0.62} y={850} s={40} p={popIn(t, sharp)} c="#fff4dc">
            sharp
          </Plaque>
        </g>
      )}
      {!boxShot && (
        <Pop t={t} a={heart} b={hotel - 0.3} x={1590} y={250} s={90} c="#ffd0d6" r={-4}>
          your heart
        </Pop>
      )}
      {g > 0 && <circle cx={960} cy={540} r={1200} fill="#fff1e6" opacity={g * 0.85} />}
    </g>
  );
};

/* ---------- the house set: the painting, its doors, and things pinned to it ---------- */
const HouseSet: React.FC<{
  t: number;
  v: View;
  tri?: number;
  bi?: number;
  pa?: number;
  ao?: number;
  sq?: number;
  wob?: number;
  lower?: any;
  children?: any;
  glow?: [number, number, number, number, number][];
}> = ({t, v, tri = 1, bi = 1, pa = 0, ao = 0, sq = 0, wob = 0, lower, children, glow = []}) => {
  const k = `translate(960 1080) scale(${1 - 0.05 * sq} ${1 - 0.09 * sq}) translate(-960 -1080)`;
  return (
    <Place id="house" v={v} d={1}>
      {[[552, 255], [1365, 255], [570, 720], [1360, 720], [720, 540], [1197, 540], [1090, 802], [1485, 802]].map(([x, y], i) => (
        <Glow key={i} x={x} y={y} r={80 + 8 * sn(t, 2.3, i * 0.17)} c="#fff0c0" o={0.55} />
      ))}
      {glow.map(([x, y, w, h, o], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx={8} fill="#fff6d0" fillOpacity={o * 0.4} stroke="#ffb52e" strokeWidth={16} strokeOpacity={o} />
      ))}
      {sq > 0 && (
        <g>
          <clipPath id="lowerRooms">
            <rect x={-100} y={585} width={2120} height={600} />
          </clipPath>
          <g clipPath="url(#lowerRooms)">
            <g transform={k}>
              <Pic id="house" x={-96} y={-54} w={2112} />
            </g>
          </g>
        </g>
      )}
      <g transform={sq > 0 ? k : undefined}>
        <MoonDoor x={H.paX} y={H.paY} r={118} open={pa} wob={wob} />
        <g>
          <path d={`M${H.aoX - 110} ${H.aoY}V${H.aoY - 110}A110 140 0 0 1 ${H.aoX + 110} ${H.aoY - 110}V${H.aoY}Z`} fill="#7a2a3a" stroke={INK} strokeWidth={4} />
          <Glow x={H.aoX} y={H.aoY - 90} r={150} c="#fff1c4" o={ao * 0.9} />
          {[-1, 1].map((d) => (
            <rect key={d} x={H.aoX + d * 130 - 14} y={H.aoY - 230} width={28} height={230} rx={6} fill="url(#gGold)" stroke={INK} strokeWidth={3} />
          ))}
          <path d={`M${H.aoX - 160} ${H.aoY - 230}H${H.aoX + 160}L${H.aoX} ${H.aoY - 300}Z`} fill="url(#gGold)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <MoonDoor x={H.aoX} y={H.aoY} r={100} open={ao} wob={wob} />
        </g>
        {lower}
      </g>
      <FloorDoor x={H.vlX} y={H.vY} w={H.vW} open={tri} wob={wob * 6} />
      <FloorDoor x={H.vrX} y={H.vY} w={H.vW} open={bi} wob={wob * 6} cusps={2} />
      {children}
    </Place>
  );
};
const ROOMS = {ra: [40, 60, 880, 470], la: [995, 60, 905, 470], rv: [40, 600, 880, 470], lv: [995, 600, 905, 470]} as const;
const rg = (r: readonly number[], o: number): [number, number, number, number, number] => [r[0], r[1], r[2], r[3], o];

/* 3  It sits between your lungs, tilted to the left, the size of your fist. Four rooms ... and they never check out. */
const S3: React.FC<T> = ({t}) => {
  const sits = wd(3, 'sits'),
    lungs = wd(3, 'lungs'),
    tilt = wd(3, 'tilted'),
    size = wd(3, 'size'),
    four = wd(3, 'Four'),
    small = wd(3, 'small'),
    atria = wd(3, 'atria'),
    big = wd(3, 'big'),
    vent = wd(3, 'ventricles'),
    guests = wd(3, 'guests'),
    never = wd(3, 'never');
  const intoHouse = pr(t, four - 0.2, four + 0.9, eio);
  const v = fly(t, [
    [L(3) - 0.4, 960, 560, 1.04],
    [four, 960, 540, 1.08],
    [guests - 0.6, 960, 540, 1.04],
    [guests + 0.5, 520, 820, 1.45],
    [LE(3) + 0.8, 560, 840, 1.55],
  ]);
  const hs = mix(1, 3.2, intoHouse),
    hx = mix(960, 960, intoHouse),
    hy = mix(560, 600, intoHouse);
  const tiltA = mix(-24, 0, pr(t, tilt, tilt + 0.8, back));
  const lungIn = pr(t, lungs - 0.5, lungs + 0.2, eo);
  const glowUp = hide(t, small - 0.1, big - 0.1),
    glowDn = hide(t, big - 0.1, guests - 0.3),
    all4 = hide(t, four, small - 0.1);
  // guests stroll in through the arch and fill the room
  const G = [0, 1, 2, 3, 4].map((i) => {
    const a = guests - 0.3 + i * 0.45,
      u = pr(t, a, a + 2.4, lin);
    return {i, x: mix(H.paX, 220 + i * 140, u), y: H.down, go: u > 0 && u < 1 ? 1 : 0, o: t > a ? 1 : 0, s: mix(0.55, 1, pr(t, a, a + 0.6))};
  });
  const sitter = pr(t, never - 0.2, never + 0.3, eio),
    unpack = pr(t, wd(3, 'check') - 0.1, wd(3, 'out') + 0.3, back);
  return (
    <g>
      <Paint />
      <HouseSet t={t} v={v} tri={1} bi={1} glow={[rg(ROOMS.ra, Math.max(glowUp, all4)), rg(ROOMS.la, Math.max(glowUp, all4)), rg(ROOMS.rv, Math.max(glowDn, all4)), rg(ROOMS.lv, Math.max(glowDn, all4))]}>
        {G.map((g) => (
          <Guest key={g.i} t={t} x={g.x} y={g.y} r={44 * g.s} ox={0.1} feel={t > never ? 'joy' : undefined} go={g.go} seed={g.i + 3} flip={g.x > H.paX} o={g.o} bag={g.i === 2} />
        ))}
        {/* the one who unpacks: never checking out */}
        <g opacity={pr(t, never - 0.4, never)}>
          <g transform={`translate(780 ${H.down})`}>
            <rect x={-60} y={-46} width={120} height={46} rx={8} fill="url(#gRoseGold)" stroke={INK} strokeWidth={3} />
            <g transform={`translate(-60 -46) rotate(${-unpack * 100})`}>
              <rect x={0} y={-10} width={120} height={14} rx={6} fill="url(#gRoseGold)" stroke={INK} strokeWidth={3} />
            </g>
            {[0, 1, 2].map((i) => {
              const q = pr(t, wd(3, 'out') + i * 0.2, wd(3, 'out') + 0.6 + i * 0.2, eo);
              return q <= 0 ? null : (
                <g key={i} transform={`translate(${-30 + i * 40 + q * (i - 1) * 70} ${-50 - q * (90 - Math.abs(i - 1) * 30)}) rotate(${q * (i - 1) * 30})`}>
                  <path d="M-20 -12h40l-6 30h-28Z" fill={['#f2668b', '#fff', '#ffd36a'][i]} stroke={INK} strokeWidth={2.5} />
                </g>
              );
            })}
            <Guest t={t} x={-10} y={-40 - sitter * 4} r={44} ox={0.1} feel="joy" seed={11} arms={unpack} />
          </g>
        </g>
        <Plaque x={960} y={112} s={44} p={hide(t, atria, big + 1.2)} c="#fff4dc">
          ATRIA
        </Plaque>
        <Plaque x={960} y={640} s={44} p={hide(t, vent, guests + 0.2)} c="#fff4dc">
          VENTRICLES
        </Plaque>
        <Plaque x={470} y={170} s={30} p={hide(t, atria + 0.15, big + 1.2)} c="#fff4dc">
          atrium
        </Plaque>
        <Plaque x={1450} y={170} s={30} p={hide(t, atria + 0.3, big + 1.2)} c="#fff4dc">
          atrium
        </Plaque>
        <Plaque x={300} y={700} s={34} p={hide(t, guests + 0.2, LE(3) + 2)} c="#fff4dc">
          guests = blood
        </Plaque>
        <text x={880} y={650} textAnchor="end" fontFamily={fontFamily} fontWeight={700} fontSize={24} fill={INK} opacity={pr(t, guests, guests + 0.4)}>
          not to scale
        </text>
        <SideTags t={t} a={four + 0.3} b={guests - 0.4} />
      </HouseSet>
      {/* the chest: the heart between two lungs, then it opens into the house */}
      {intoHouse < 1 && (
        <g opacity={1 - intoHouse}>
          <rect x={-100} y={-100} width={2120} height={1280} fill="#fff4e8" opacity={0.62} />
          <ellipse cx={960} cy={580} rx={720} ry={420} fill="#ffe4dc" opacity={0.85} />
          <ellipse cx={960} cy={580} rx={720} ry={420} fill="none" stroke="#f2b8b0" strokeWidth={10} opacity={0.7} />
          <Rays x={960} y={540} c="#ffe2c4" o={0.5} a={t * 3} />
          {[-1, 1].map((d) => (
            <Lung key={d} x={960 + d * mix(1000, 400, lungIn)} y={580} s={1.05} flip={d > 0} o={lungIn} breath={sn(t, 3)} />
          ))}
          <Plaque x={960 - 520} y={200} s={36} p={hide(t, lungs, four)}>
            lung
          </Plaque>
          <Plaque x={960 + 520} y={200} s={36} p={hide(t, lungs + 0.1, four)}>
            lung
          </Plaque>
          <Heart x={hx - mix(0, 170, pr(t, size - 0.2, size + 0.4) * (1 - intoHouse))} y={hy + 20} s={0.7 * hs * popIn(t, sits - 0.2, 0.5)} a={tiltA} beat={thump(t, sits)} />
          <g opacity={pr(t, size, size + 0.4)} transform={`translate(${mix(1240, 1150, pr(t, size, size + 0.5, eo))} 610)`}>
            <Fist x={0} y={0} s={1.2} />
            <Plaque x={0} y={-250} s={36} p={popIn(t, size + 0.2)}>
              your fist
            </Plaque>
          </g>
          <Plaque x={1180} y={860} s={34} p={hide(t, tilt + 0.2, size)}>
            tilted to the left
          </Plaque>
        </g>
      )}
    </g>
  );
};

/* the path of a tired guest through the right side: in by the vena cava, down through the tricuspid door, out by the pulmonary artery */
const RIGHT_PATH: [number, number][] = [[H.vcX, H.up], [H.vlX + 40, H.up], [H.vlX + 40, H.up + 10], [H.vlX + 40, H.down], [H.paX, H.down], [H.paX, H.down - 1]];
const LEFT_PATH: [number, number][] = [[H.pvX, H.up], [H.vrX - 40, H.up], [H.vrX - 40, H.up + 10], [H.vrX - 40, H.down], [H.aoX, H.down], [H.aoX, H.down - 1]];
/** a guest on a path: u = 0..1; falls straight down the drop; shrinks into the far door at the end */
const onPath = (u: number, P: [number, number][]) => {
  const [x, y] = walk(u, P),
    falling = y > H.up + 12 && y < H.down - 2,
    endIn = cl((u - 0.93) / 0.07);
  return {x, y, falling, s: 1 - endIn * 0.6, o: 1 - cl((u - 0.97) / 0.03)};
};

/* 4  But there is a house rule. Every guest goes round twice. Tired guests ... A rooftop spa. Breathing only. */
const S4: React.FC<T> = ({t}) => {
  const rule = wd(4, 'rule'),
    twice = wd(4, 'twice'),
    tired = wd(4, 'Tired'),
    arrive = wd(4, 'arrive'),
    down = wd(4, 'Downstairs'),
    pulm = wd(4, 'pulmonary'),
    lungs = wd(4, 'lungs'),
    roof = wd(4, 'rooftop'),
    breathe = wd(4, 'Breathing');
  const onRoof = t > roof - 0.35;
  const v = onRoof
    ? fly(t, [[roof - 0.35, 820, 700, 1.25], [breathe, 900, 680, 1.32], [LE(4) + 1, 940, 640, 1.3]])
    : fly(t, [
        [L(4) - 0.4, 1440, 300, 1.55],
        [twice, 1420, 300, 1.6],
        [tired - 0.3, 760, 300, 1.4],
        [arrive + 0.6, 620, 360, 1.45],
        [down + 0.3, 520, 700, 1.25],
        [pulm, 560, 800, 1.42],
        [roof - 0.35, 620, 860, 1.6],
      ]);
  const guests = [0, 1, 2, 3].map((i) => {
    const a = arrive - 0.6 + i * 0.55;
    return {i, a, u: pr(t, a, pulm + 0.6 + i * 0.35, lin)};
  });
  return (
    <g>
      <Paint />
      {!onRoof && (
        <HouseSet t={t} v={v} tri={1} bi={1} pa={pr(t, pulm - 0.6, pulm, back)}>
          {/* the house rule, framed on the wall of the upper right room (the left atrium) */}
          <g transform={`translate(1300 300) rotate(${sn(t, 3.3) * 0.8}) scale(${popIn(t, rule - 0.4, 0.5) * (1 - pr(t, tired + 0.2, tired + 0.6, ei))})`}>
            <rect x={-170} y={-120} width={340} height={230} rx={12} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
            <rect x={-150} y={-100} width={300} height={190} rx={8} fill="#fffaf0" />
            <text x={0} y={-48} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={RUBY}>
              HOUSE RULE
            </text>
            <text x={0} y={10} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={INK} opacity={pr(t, wd(4, 'Every') - 0.1, wd(4, 'Every') + 0.3)}>
              go round
            </text>
            <text x={0} y={72} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill={RUBY} transform={`translate(0 ${72}) scale(${popIn(t, twice)}) translate(0 ${-72})`}>
              TWICE
            </text>
          </g>
          <Shade x={1690} y={H.up} w={70} />
          <Bose t={t} id="bose_show" x={1690} y={H.up + 4} gh={330} lean={0.6} />
          {guests.map(({i, u}) => {
            const p = onPath(u, RIGHT_PATH);
            return u <= 0 ? null : <Guest key={i} t={t} x={p.x} y={p.y} r={42 * p.s} ox={0} feel={p.falling ? 'shock' : 'tired'} go={p.falling ? 0 : 1} pace={1.6} seed={i + 20} flip={p.x < H.vcX && p.y < H.up + 5} o={p.o} arms={p.falling ? 1 : 0} />;
          })}
          <g transform={`translate(${H.paX} ${760 - 10 * sn(t, 0.8)}) scale(${popIn(t, pulm - 0.3)})`}>
            <path d="M-40 40V-10H-80L0 -80L80 -10H40V40Z" fill={LAMP} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </g>
          <Plaque x={H.paX} y={630} s={34} p={hide(t, pulm, roof)}>
            PULMONARY ARTERY
          </Plaque>
          <Plaque x={560} y={260} s={34} p={hide(t, tired + 0.1, down)} c="#e9f0ff" fg={SAPH}>
            short of oxygen
          </Plaque>
          <Plaque x={H.vcX} y={330} s={30} p={hide(t, arrive, down + 0.4)}>
            way in
          </Plaque>
          <SideTags t={t} a={tired - 0.2} b={roof - 0.5} />
        </HouseSet>
      )}
      {onRoof && (
        <g>
          <Place id="roof" v={v} d={1}>
            <Motes t={t} n={26} c="#ffffff" o={0.6} r={4} />
            <Shimmer2 t={t} />
            {[0, 1, 2, 3].map((i) => {
              const a = roof - 0.3 + i * 0.18,
                x = mix(300 - i * 130, 640 + i * 150, pr(t, a, a + 1.3, eo)),
                br = pr(t, breathe - 0.2 + i * 0.1, breathe + 0.6 + i * 0.1),
                inh = Math.sin(br * Math.PI) * 0.12;
              return (
                <g key={i}>
                  <Guest t={t} x={x} y={960 + (i % 2) * 30} r={52 * (1 + inh)} ox={br} feel={br > 0.6 ? 'joy' : br > 0 ? 'sleep' : 'tired'} go={t < a + 1.3 ? 1 : 0} seed={i + 20} towel={i % 2 === 0} />
                  {br > 0 && br < 1 && [0, 1, 2].map((k) => <circle key={k} cx={x - 40 + k * 40} cy={850 - br * 120 - k * 10} r={9 - k * 2} fill="#fff" opacity={0.8 * (1 - br)} />)}
                </g>
              );
            })}
          </Place>
          <Pop t={t} a={roof} x={960} y={140} s={92} c="#ffffff" edge="#2a6a8a">
            THE LUNGS
          </Pop>
          <text x={1860} y={1040} textAnchor="end" fontFamily={fontFamily} fontWeight={700} fontSize={30} fill="#1d3a5a" opacity={pr(t, breathe, breathe + 0.5)}>
            blue and red: textbook colours. Real oxygen-poor blood is dark red.
          </text>
        </g>
      )}
    </g>
  );
};
const Shimmer2: React.FC<{t: number}> = ({t}) => (
  <g>
    {[...Array(30)].map((_, i) => {
      const life = Math.abs(sn(t, 2.4 + rnd(i) * 2, rnd(i * 9))),
        w = (30 + 90 * rnd(i * 2)) * (0.4 + 0.6 * life);
      return <rect key={i} x={1250 + rnd(i * 5) * 650 + sn(t, 5, rnd(i)) * 20 - w / 2} y={800 + rnd(i * 3) * 260} width={w} height={4} rx={2} fill="#ffffff" opacity={0.6 * life} />;
    })}
  </g>
);

/* the figure of eight: two loops through one heart. th 0..2pi: up the left to the lungs, down the right, down-left to the body, up the right */
const eight = (th: number): [number, number] => [960 - 330 * Math.sin(2 * th), 560 - 400 * Math.sin(th)];
const Eight: React.FC<{t: number; p: number; go: number}> = ({t, p, go}) => {
  const seg = (a: number, b: number, c: string) => {
    const pts = [...Array(41)].map((_, i) => eight(mix(a, b, i / 40)).map((q) => q.toFixed(1)).join(',')).join(' ');
    return (
      <g key={a}>
        <polyline points={pts} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
        <polyline points={pts} fill="none" stroke={c} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  };
  const P = Math.PI;
  const k = p * 2 * P;
  return (
    <g>
      {seg(0, Math.min(k, P / 2), '#6f9bf0')}
      {k > P / 2 && seg(P / 2, Math.min(k, P), '#ff6f86')}
      {k > P && seg(P, Math.min(k, 1.5 * P), '#ff6f86')}
      {k > 1.5 * P && seg(1.5 * P, Math.min(k, 2 * P), '#6f9bf0')}
      {go > 0 &&
        [...Array(10)].map((_, i) => {
          const th = (((t * 0.5 + i / 10) % 1) * 2 * P),
            [x, y] = eight(th),
            red = th > P / 2 && th < 1.5 * P;
          return <Guest key={i} t={t} x={x} y={y + 34} r={34} ox={red ? 1 : 0} seed={i + 40} o={go} />;
        })}
      <Heart x={960} y={575} s={0.32} beat={thump(t, 0)} />
    </g>
  );
};

/* 5  Fresh again, they come back by the pulmonary veins ... Two loops. Double circulation. */
const S5: React.FC<T> = ({t}) => {
  const back_ = wd(5, 'back'),
    veins = wd(5, 'veins'),
    leave = wd(5, 'leave'),
    aorta = wd(5, 'aorta'),
    body = wd(5, 'body'),
    home = wd(5, 'home'),
    service = wd(5, 'service'),
    two = wd(5, 'Two'),
    dbl = wd(5, 'Double');
  const shot = t < back_ - 0.1 ? 0 : t < aorta + 0.2 ? 1 : t < two - 0.3 ? 2 : 3;
  const v =
    shot === 0
      ? fly(t, [[L(5) - 0.4, 940, 660, 1.3], [back_ - 0.1, 700, 680, 1.34]])
      : shot === 1
        ? fly(t, [[back_ - 0.1, 1400, 240, 1.5], [veins + 0.5, 1300, 380, 1.4], [leave, 1440, 700, 1.3], [aorta + 0.2, 1560, 840, 1.5]])
        : shot === 2
          ? fly(t, [[aorta + 0.2, 1350, 700, 1.3], [body, 1000, 720, 1.22], [service, 480, 700, 1.35], [two - 0.3, 420, 680, 1.4]])
          : fly(t, [[two - 0.3, 960, 560, 1.02], [LE(5) + 1, 960, 540, 1.06]]);
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <g>
          <Place id="roof" v={v} d={1}>
            <Shimmer2 t={t} />
            {[0, 1, 2, 3].map((i) => (
              <Guest key={i} t={t} x={640 + i * 150 - pr(t, wd(5, 'come'), back_ + 0.3, ei) * 700} y={960 + (i % 2) * 30} r={52} ox={1} feel="joy" seed={i + 20} towel={i % 2 === 0} go={t > wd(5, 'come') ? 1 : 0} flip up={Math.abs(sn(t, 0.6, i * 0.2)) * 10} />
            ))}
          </Place>
          <Pop t={t} a={L(5)} x={960} y={150} s={92} c="#ffd0d6" edge={INK}>
            fresh again
          </Pop>
        </g>
      )}
      {shot === 1 && (
        <HouseSet t={t} v={v} tri={1} bi={1} ao={pr(t, leave, leave + 0.5, back)}>
          {[0, 1, 2, 3].map((i) => {
            const a = back_ - 0.3 + i * 0.5,
              u = pr(t, a, aorta + 0.1 + i * 0.3, lin),
              p = onPath(u, LEFT_PATH);
            return u <= 0 ? null : <Guest key={i} t={t} x={p.x} y={p.y} r={42 * p.s} ox={1} feel={p.falling ? 'shock' : 'fresh'} go={p.falling ? 0 : 1} seed={i + 20} o={p.o} arms={p.falling ? 1 : 0} />;
          })}
          <Plaque x={H.pvX} y={320} s={32} p={hide(t, veins - 0.3, leave)}>
            PULMONARY VEINS
          </Plaque>
          <Plaque x={H.aoX} y={700} s={40} p={popIn(t, aorta - 0.1)}>
            AORTA
          </Plaque>
          <Plaque x={1660} y={150} s={34} p={hide(t, wd(5, 'left') - 0.2, aorta + 0.4)} c="#ffe9ec" fg={RUBY}>
            LEFT side
          </Plaque>
        </HouseSet>
      )}
      {shot === 2 && (
        <Place id="avenue" v={v} d={1}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = aorta + 0.2 + i * 0.35,
              u = pr(t, a, service + 0.4 + i * 0.25, lin),
              x = mix(1900, 250, u),
              ox = cl((x - 700) / 900);
            return u <= 0 || u >= 1 ? null : <Guest key={i} t={t} x={x} y={u > 0.92 ? mix(900, 770, (u - 0.92) / 0.08) : 900 + (i % 2) * 40} r={50 * (u > 0.92 ? mix(1, 0.6, (u - 0.92) / 0.08) : 1)} ox={ox} go={1} pace={2} seed={i + 30} flip />;
          })}
          <Plaque x={1500} y={300} s={40} p={hide(t, body - 0.2, home)}>
            the body
          </Plaque>
          <Glow x={248} y={650} r={160} c="#fff1c4" o={pr(t, home, service)} />
          <Plaque x={248} y={470} s={36} p={popIn(t, wd(5, 'vena'))}>
            VENA CAVA
          </Plaque>
        </Place>
      )}
      {shot === 3 && (
        <g>
          <Place id="avenue" v={v} d={1} />
          <rect width={1920} height={1080} fill="#fff6ea" opacity={0.6} />
          <ellipse cx={960} cy={560} rx={820} ry={500} fill="#fffaf2" opacity={0.75} />
          <Eight t={t} p={pr(t, two - 0.3, wd(5, 'loops') + 0.4, eio)} go={pr(t, dbl - 0.4, dbl)} />
          <Plaque x={960} y={100} s={38} p={popIn(t, two)}>
            LUNGS
          </Plaque>
          <Plaque x={960} y={1010} s={38} p={popIn(t, two + 0.2)}>
            BODY
          </Plaque>
          <Pop t={t} a={dbl} x={1500} y={560} s={74} c="#ffffff" edge={RUBY} r={-4}>
            double
          </Pop>
          <Pop t={t} a={dbl + 0.3} x={1500} y={660} s={66} c="#ffffff" edge={RUBY} r={-4}>
            circulation
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 6  A wall called the septum keeps tired and fresh apart. So what is making the noise? */
const S6: React.FC<T> = ({t}) => {
  const wall = wd(6, 'wall'),
    sept = wd(6, 'septum'),
    so = wd(6, 'So'),
    noise = wd(6, 'noise');
  const v = fly(t, [[L(6) - 0.4, 960, 860, 1.5], [sept, 960, 840, 1.58], [so - 0.2, 1100, 800, 1.5], [noise, 1260, 780, 1.55], [LE(6) + 1, 1280, 780, 1.58]]);
  const gl = pr(t, sept - 0.2, sept + 0.3) * (0.7 + 0.3 * sn(t, 0.8));
  const fr = popIn(t, so - 0.3, 0.5);
  return (
    <g>
      <Paint />
      <HouseSet t={t} v={v}>
        <rect x={930} y={40} width={58} height={1040} fill="#fff7d8" opacity={gl * 0.7} />
        <Glow x={959} y={800} r={260} c="#fff3c4" o={gl * 0.8} />
        {[0, 1, 2].map((i) => {
          const peek = Math.max(0, sn(t, 1.6, i * 0.33)),
            x = 860 - i * 90 + peek * 30;
          return <Guest key={'b' + i} t={t} x={x} y={H.down} r={46} ox={0} feel={peek > 0.5 ? 'peek' : 'tired'} seed={i + 50} a={peek * 8} />;
        })}
        {[0, 1, 2].map((i) => (
          <Guest key={'r' + i} t={t} x={1060 + i * 95} y={H.down} r={46} ox={1} feel="fresh" seed={i + 60} flip arms={i === 0 ? 0.6 + 0.4 * sn(t, 0.5) : 0} />
        ))}
        <Plaque x={959} y={700} s={44} p={popIn(t, sept)}>
          SEPTUM
        </Plaque>
        {/* a portrait of Tara hangs over the mirror: still awake, still puzzled */}
        {fr > 0 && (
          <g transform={`translate(1290 770) scale(${fr}) rotate(${sn(t, 2.6) * 1.5})`}>
            <clipPath id="portrait">
              <ellipse rx={110} ry={140} />
            </clipPath>
            <ellipse rx={128} ry={158} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
            <g clipPath="url(#portrait)">
              <g transform="translate(-260 -200) scale(0.26)">
                <Pic id="suite" x={0} y={0} w={2112} />
              </g>
              <Tara t={t} id="tara_count" x={-10} y={470} gh={560} mood="worry" lx={0.5} ly={-0.4} seed={0.8} />
            </g>
            <ellipse rx={110} ry={140} fill="none" stroke="#fff3c4" strokeWidth={4} />
          </g>
        )}
      </HouseSet>
      <Pop t={t} a={noise - 0.2} x={1380} y={170} s={84} c="#ffe08a" r={-4}>
        the noise?
      </Pop>
    </g>
  );
};

/* ---------- the hall: one big room that can squeeze ---------- */
const HALL_LAMPS: [number, number][] = [[440, 330], [1490, 330], [660, 500], [1265, 500], [240, 620], [410, 690], [800, 690], [1115, 690], [1500, 690]];
const HallSet: React.FC<{t: number; v: View; sq?: number; arrows?: boolean; children?: any}> = ({t, v, sq = 0, arrows = true, children}) => {
  // the squeeze: the whole room draws in (the camera's zoom stands in for the walls moving)
  const w: View = {...v, z: v.z * (1 - 0.07 * sq)};
  return (
    <g>
      <Place id="hall" v={w} d={1}>
        {HALL_LAMPS.map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={90 + 10 * sn(t, 2.2, i * 0.21)} c="#fff0c0" o={0.6} />
        ))}
        <Motes t={t} n={30} c="#fff6d8" o={0.6} r={4} />
        {children}
      </Place>
      {arrows && sq > 0.02 &&
        [-1, 1].map((d) => (
          <g key={d} opacity={sq} strokeLinecap="round" fill="none">
            {[380, 620].map((y) => (
              <g key={y}>
                <path d={`M${960 + d * 900} ${y}l${-d * 60} 40l${d * 60} 40`} stroke={INK} strokeWidth={18} opacity={0.5} />
                <path d={`M${960 + d * 900} ${y}l${-d * 60} 40l${d * 60} 40`} stroke="#fff" strokeWidth={10} />
              </g>
            ))}
          </g>
        ))}
    </g>
  );
};
const Speaker: React.FC<{x: number; y: number; p: number; off?: boolean}> = ({x, y, p, off}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <circle r={86} fill="#fffaf0" />
      <path d="M-46 -20H-20L14 -50V50L-20 20H-46Z" fill={LAMP} />
      {off ? <path d="M30 -26L70 26M70 -26L30 26" stroke={RUBY} strokeWidth={10} /> : <path d="M30 -30Q50 0 30 30M44 -46Q76 0 44 46" fill="none" />}
    </g>
  );

/* 7  Every door here opens one way only. Push from behind ... The squeeze is silent. The noise is the doors. */
const DX = 852,
  DW = 226,
  DH = 370,
  DB = 880;
const S7: React.FC<T> = ({t}) => {
  const door = wd(7, 'door'),
    push1 = wd(7, 'Push'),
    swings = wd(7, 'swings'),
    push2 = wd(7, 'Push', 2),
    front = wd(7, 'front'),
    slams = wd(7, 'slams'),
    valves = wd(7, 'valves'),
    surprise = wd(7, 'surprise'),
    squeeze = wd(7, 'squeeze'),
    silent = wd(7, 'silent'),
    noise = wd(7, 'noise'),
    doors = wd(7, 'doors', 2);
  const v0 = fly(t, [
    [L(7) - 0.4, 960, 600, 1.02],
    [push1 - 0.3, 960, 640, 1.12],
    [push1 + 0.3, 960, 730, 1.42],
    [slams + 0.4, 960, 740, 1.45],
    [valves, 960, 680, 1.25],
    [surprise, 960, 600, 1.02],
    [noise - 0.1, 960, 620, 1.05],
    [noise + 0.3, 960, 700, 1.3],
    [LE(7) + 1, 960, 700, 1.34],
  ]);
  const v = knock(knock(knock(v0, t, slams, 18), t, noise, 22), t, doors, 18);
  const open = Math.max(pr(t, swings - 0.5, swings, back) * (1 - pr(t, swings + 0.9, swings + 1.3, eio)), 0);
  const slam = t > slams && t < slams + 0.5 ? 1 - (t - slams) / 0.5 : 0;
  const slam2 = Math.max(t > noise && t < noise + 0.5 ? 1 - (t - noise) / 0.5 : 0, t > doors && t < doors + 0.5 ? 1 - (t - doors) / 0.5 : 0);
  // the squeeze: two slow silent pulses
  const sq = t < squeeze - 0.1 ? 0 : t < noise ? Math.max(0, Math.sin(((t - squeeze + 0.1) / 1.1) * Math.PI)) : Math.max(0, Math.sin(((t - noise) / 0.55) * Math.PI)) * 0.6;
  // guest 1 comes through from behind; guest 2 runs at the door from the front and bounces
  const g1 = pr(t, swings - 0.3, swings + 1.2, eo),
    g2run = pr(t, push2 - 0.2, slams, ei),
    g2back = pr(t, slams, slams + 0.6, eo);
  return (
    <g>
      <Paint />
      <HallSet t={t} v={v} sq={sq}>
        <WallDoor x={DX} y={DB} w={DW} h={DH} open={open} shake={Math.max(slam, slam2)} />
        <Plaque x={DX + DW / 2} y={DB - DH - 60} s={34} p={hide(t, door, valves - 0.2)}>
          ONE WAY
        </Plaque>
        <g transform={`translate(${DX + DW / 2} ${DB + 70}) scale(${hide(t, wd(7, 'opens'), valves - 0.2)})`}>
          <path d="M-60 -16H20V-44L70 0L20 44V16H-60Z" fill={LAMP} stroke={INK} strokeWidth={5} strokeLinejoin="round" transform="rotate(90)" />
        </g>
        {g1 > 0 && <Guest t={t} x={mix(DX + DW / 2, DX + DW / 2 - 260, g1)} y={mix(DB - 6, DB + 110, g1)} r={mix(40, 62, g1)} ox={1} feel="joy" go={g1 < 1 ? 1 : 0} seed={70} flip o={pr(t, swings - 0.3, swings)} />}
        {t > push2 - 0.4 && (
          <Guest t={t} x={mix(mix(1500, DX + DW / 2 + 40, g2run), DX + DW / 2 + 260, g2back)} y={DB + 90} r={62} ox={1} feel={t > slams ? 'shock' : 'push'} go={t < slams ? 1 : 0} pace={3} seed={71} flip a={t > slams ? -12 * (1 - g2back) : 0} />
        )}
        <Puff t={t} a={slams} x={DX + DW / 2} y={DB - 10} r={130} />
        <Wobble t={t} a={slams} x={DX + DW / 2} y={DB - DH / 2} s={1.6} />
        <Puff t={t} a={noise} x={DX + DW / 2} y={DB - 10} r={150} seed={3} />
        <Wobble t={t} a={noise} x={DX + DW / 2} y={DB - DH / 2} s={1.8} />
        <Wobble t={t} a={doors} x={DX + DW / 2} y={DB - DH / 2} s={1.8} />
        <Ring t={t} a={noise} x={DX + DW / 2} y={DB - DH / 2} r={500} c="#fff3c4" w={16} life={0.9} />
        <Ring t={t} a={doors} x={DX + DW / 2} y={DB - DH / 2} r={420} c="#fff3c4" w={12} life={0.8} />
        <Plaque x={DX + DW / 2} y={DB - DH - 70} s={46} p={hide(t, valves - 0.1, surprise + 0.3)}>
          DOORS = VALVES
        </Plaque>
      </HallSet>
      <Speaker x={1580} y={260} p={hide(t, silent - 0.3, noise - 0.1)} off />
      <Pop t={t} a={silent} b={noise - 0.1} x={1580} y={420} s={70} c="#ffffff" edge={SAPH}>
        silent
      </Pop>
      <Pop t={t} a={squeeze} b={noise - 0.1} x={380} y={200} s={70} c="#ffd0d6" edge={INK}>
        squeeze
      </Pop>
      <Pop t={t} a={slams} b={slams + 1.2} x={1300} y={300} s={110} c="#ffe08a" r={-6}>
        SLAM!
      </Pop>
      <Pop t={t} a={noise} x={1450} y={250} s={120} c="#ffe08a" r={-6}>
        BANG!
      </Pop>
    </g>
  );
};

/* 8  Watch one beat. The big rooms downstairs squeeze ... Tricuspid on the right, bicuspid on the left. That is lub. */
const S8: React.FC<T> = ({t}) => {
  const watch = wd(8, 'Watch'),
    squeeze = wd(8, 'squeeze'),
    rush = wd(8, 'rush'),
    bang = wd(8, 'bang'),
    tri = wd(8, 'Tricuspid'),
    bi = wd(8, 'bicuspid'),
    lub = wd(8, 'lub');
  const v0 = fly(t, [
    [L(8) - 0.4, 960, 560, 1.03],
    [squeeze - 0.3, 960, 600, 1.06],
    [squeeze + 0.4, 560, 760, 1.42],
    [bang + 0.3, 540, 720, 1.5],
    [tri - 0.1, 700, 640, 1.2],
    [bi, 960, 580, 1.04],
    [LE(8) + 1, 960, 560, 1.06],
  ]);
  const v = knock(v0, t, bang, 22);
  const sq = pr(t, squeeze - 0.3, squeeze + 0.5, back);
  const shut = t < rush ? 1 : t < bang ? mix(1, 0.35, pr(t, rush, bang, ei)) : 0;
  const wob = t > bang && t < bang + 0.8 ? Math.sin((t - bang) * 40) * (1 - (t - bang) / 0.8) * 2 : 0;
  const up = pr(t, rush - 0.3, bang, eio),
    bounce = t > bang ? Math.abs(Math.sin((t - bang) * 7)) * 30 * Math.exp(-(t - bang) * 2.5) : 0;
  const lower = (
    <g>
      {[0, 1, 2, 3, 4].map((i) => {
        const x0 = 180 + i * 140,
          x = mix(x0, H.vlX - 100 + (i % 3) * 100, up),
          y = mix(H.down, 700 + Math.floor(i / 3) * 90, up) + bounce;
        return <Guest key={'b' + i} t={t} x={x} y={y} r={44} ox={0} feel={t > bang ? 'shock' : up > 0 ? 'push' : 'tired'} go={up > 0 && up < 1 ? 1 : 0} seed={i + 80} arms={up} flip={x0 > H.vlX} />;
      })}
      {[0, 1, 2, 3, 4].map((i) => {
        const x0 = 1120 + i * 130,
          x = mix(x0, H.vrX - 100 + (i % 3) * 100, up),
          y = mix(H.down, 700 + Math.floor(i / 3) * 90, up) + bounce;
        return <Guest key={'r' + i} t={t} x={x} y={y} r={44} ox={1} feel={t > bang ? 'shock' : up > 0 ? 'push' : 'fresh'} go={up > 0 && up < 1 ? 1 : 0} seed={i + 90} arms={up} flip={x0 > H.vrX} />;
      })}
    </g>
  );
  return (
    <g>
      <Paint />
      <HouseSet t={t} v={v} tri={shut} bi={shut} sq={sq} wob={wob} lower={lower}>
        <Puff t={t} a={bang} x={H.vlX} y={H.vY} r={160} />
        <Puff t={t} a={bang} x={H.vrX} y={H.vY} r={160} seed={4} />
        <Wobble t={t} a={bang} x={H.vlX} y={H.vY} s={1.5} />
        <Wobble t={t} a={bang} x={H.vrX} y={H.vY} s={1.5} />
        <Plaque x={H.vlX} y={H.vY - 90} s={44} p={popIn(t, tri)} c="#e9f0ff" fg={SAPH}>
          TRICUSPID
        </Plaque>
        <Plaque x={H.vrX} y={H.vY - 90} s={44} p={popIn(t, bi)} c="#ffe9ec" fg={RUBY}>
          BICUSPID
        </Plaque>
        <Plaque x={260} y={240} s={34} p={hide(t, tri, LE(8) + 2)} c="#e9f0ff" fg={SAPH}>
          RIGHT side
        </Plaque>
        <Plaque x={1660} y={240} s={34} p={hide(t, bi, LE(8) + 2)} c="#ffe9ec" fg={RUBY}>
          LEFT side
        </Plaque>
      </HouseSet>
      <Plaque x={960} y={110} s={40} p={hide(t, watch, squeeze - 0.2)}>
        one beat
      </Plaque>
      <Pop t={t} a={squeeze} b={rush + 0.4} x={960} y={1000} s={76} c="#ffd0d6" edge={INK}>
        squeeze!
      </Pop>
      <Pop t={t} a={bang} b={tri - 0.1} x={540} y={240} s={110} c="#ffe08a" r={-5}>
        BANG!
      </Pop>
      {t > lub - 0.6 && (
        <g opacity={pr(t, lub - 0.6, lub - 0.2)}>
          <rect x={360} y={820} width={1200} height={200} rx={30} fill="#fff8ec" opacity={0.92} stroke={INK} strokeWidth={4} />
          <Trace x={400} y={920} w={1120} p={pr(t, lub - 0.5, lub + 0.4, lin)} kind="lub" amp={0.9} c={RUBY} />
        </g>
      )}
      <Pop t={t} a={lub} x={960} y={720} s={150} c="#ffffff" edge={RUBY}>
        LUB
      </Pop>
    </g>
  );
};

/* 9  Now the only way is out, through the semilunar valves ... Bang. The semilunar valves shut. That is dub. */
const MX = 1735,
  MY = 898,
  MR = 140;
const S9: React.FC<T> = ({t}) => {
  const out = wd(9, 'out'),
    semi = wd(9, 'semilunar'),
    relax = wd(9, 'relax'),
    outside = wd(9, 'outside'),
    fall = wd(9, 'fall'),
    bang = wd(9, 'Bang'),
    shut = wd(9, 'shut'),
    dub = wd(9, 'dub');
  const v0 = fly(t, [
    [L(9) - 0.4, 1400, 770, 1.5],
    [semi, 1460, 750, 1.55],
    [relax, 1400, 720, 1.4],
    [outside, 1560, 790, 1.55],
    [fall, 1580, 790, 1.58],
    [shut, 1600, 760, 1.4],
    [dub - 0.5, 1100, 640, 1.08],
    [LE(9) + 1, 1080, 620, 1.1],
  ]);
  const v = knock(v0, t, bang, 22);
  const sq = 1 - pr(t, relax - 0.3, relax + 0.6, back);
  const open = t < out - 0.3 ? 0 : t < bang ? pr(t, out - 0.3, out + 0.1, back) * (1 - pr(t, fall, bang, ei) * 0.7) : 0;
  const wob = t > bang && t < bang + 0.8 ? Math.sin((t - bang) * 40) * (1 - (t - bang) / 0.8) * 3 : 0;
  return (
    <g>
      <Paint />
      <HallSet t={t} v={v} sq={sq} arrows={false}>
        {[...Array(12)].map((_, i) => ({i, y: 990 + (i % 3) * 45})).sort((p, q) => p.y - q.y).map(({i, y: y0}) => {
          const a = L(9) - 0.4 + i * 0.32,
            u = pr(t, a, a + 1.7, ei),
            ret = pr(t, outside + (i % 4) * 0.1, fall + 0.3, eio),
            x = mix(980 + ((i * 3) % 4) * 120, 1890 + (i % 3) * 30, u) - ret * (120 + (i % 4) * 30),
            y = mix(y0, MY + 4, u),
            s = mix(1.3, 0.8, u);
          const out_ = u >= 1;
          const hop = out_ && t > outside && t < bang + 0.2 ? Math.abs(Math.sin((t * 2.6 + i * 0.37) * Math.PI)) * 120 : 0;
          const bounced = t > bang ? Math.abs(Math.sin((t - bang) * 6)) * 20 * Math.exp(-(t - bang) * 2) : 0;
          return u <= 0 ? null : <Guest key={i} t={t} x={x + bounced} y={y} r={44 * s} ox={1} feel={t > bang && out_ ? 'shock' : t > outside && out_ ? 'push' : 'joy'} go={(u > 0 && u < 1) || (t > outside && t < bang) ? 1 : 0} pace={3} seed={i + 100} flip={t > outside && out_} up={hop} />;
        })}
        <MoonDoor x={MX} y={MY} r={MR} open={open} wob={wob} />
        <Puff t={t} a={bang} x={MX} y={MY - 40} r={170} />
        <Wobble t={t} a={bang} x={MX} y={MY - 100} s={1.6} />
        <Plaque x={MX} y={MY - MR * 1.2 - 60} s={38} p={hide(t, semi - 0.1, relax + 0.4)}>
          SEMILUNAR VALVES
        </Plaque>
        <Plaque x={MX} y={MY - MR * 1.2 - 60} s={38} p={hide(t, wd(9, 'semilunar', 2) - 0.1, dub - 0.5)}>
          SEMILUNAR VALVES
        </Plaque>
        <text x={MX} y={MY - MR * 1.2 - 120} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={28} fill={INK} opacity={hide(t, semi + 0.4, relax + 0.4)}>
          half-moon doors
        </text>
      </HallSet>
      <Pop t={t} a={relax} b={fall} x={520} y={220} s={78} c="#e8f0ff" edge={SAPH}>
        relax...
      </Pop>
      <Pop t={t} a={bang} b={dub - 0.6} x={1250} y={250} s={120} c="#ffe08a" r={-6}>
        BANG!
      </Pop>
      {t > dub - 0.7 && (
        <g opacity={pr(t, dub - 0.7, dub - 0.3)}>
          <rect x={260} y={820} width={1400} height={200} rx={30} fill="#fff8ec" opacity={0.92} stroke={INK} strokeWidth={4} />
          <Trace x={300} y={920} w={1320} p={1} kind="both" amp={0.75} c="#c98a9a" />
          <Trace x={300} y={920} w={1320} p={pr(t, dub - 0.6, dub + 0.3, lin)} kind="both" amp={0.75} c={RUBY} />
        </g>
      )}
      <Pop t={t} a={dub - 0.4} x={300 + 1320 * 0.3} y={730} s={100} c="#ffffff" edge={RUBY}>
        lub
      </Pop>
      <Pop t={t} a={dub} x={300 + 1320 * 0.62} y={730} s={130} c="#ffffff" edge={RUBY}>
        DUB
      </Pop>
    </g>
  );
};

/* 10  So a heartbeat is not a drum ... because a door that shuts badly makes a whoosh instead of a bang. */
const GX = 1050,
  GY = 990;
const S10: React.FC<T> = ({t}) => {
  const not = wd(10, 'not'),
    drum = wd(10, 'drum'),
    hotel = wd(10, 'hotel'),
    nobody = wd(10, 'nobody'),
    wrong = wd(10, 'wrong'),
    doctors = wd(10, 'Doctors'),
    steth = wd(10, 'stethoscope'),
    badly = wd(10, 'badly'),
    whoosh = wd(10, 'whoosh'),
    bang = wd(10, 'bang');
  const v = fly(t, [
    [L(10) - 0.4, 690, 640, 1.3], // the tilted camera needs room: the painting ends at y = 1134
    [drum + 0.8, 760, 635, 1.25],
    [hotel, 980, 620, 1.2],
    [wrong + 0.5, 1050, 635, 1.24],
    [doctors, 1180, 640, 1.25],
    [badly, 1170, 660, 1.34],
    [LE(10) + 1, 1160, 660, 1.38],
  ]);
  const tilt = mix(-4, 3, pr(t, hotel - 0.5, doctors, eio));
  const tx = pr(t, drum - 0.4, drum + 0.3, eo),
    away = pr(t, drum + 0.5, hotel + 0.6, ei),
    trolleyX = mix(-300, 560, tx) + away * 1600,
    lift = pr(t, drum, drum + 0.5, back);
  const gap = t > badly ? 0.12 + 0.04 * sn(t, 0.12) : 0;
  const gateOpen = t < badly - 0.4 ? Math.max(0, Math.sin(((t - hotel) / 1.1) * Math.PI)) * (t > hotel && t < wrong ? 1 : 0) : t < badly ? 0.6 : gap;
  const ears = boseAt('bose_listen', 1400, 1090, 820, 505, 165, true);
  return (
    <g>
      <Paint />
      <g transform={`rotate(${tilt} 960 540)`}>
        <Place id="lobby" v={v} d={1}>
          {[[420, 480], [850, 480], [1515, 470], [1380, 600], [1860, 600], [960, 140]].map(([x, y], i) => (
            <Glow key={i} x={x} y={y} r={90 + 8 * sn(t, 2.1, i * 0.3)} c="#fff2c4" o={0.6} />
          ))}
          <Shaft t={t} x={260} y={120} a={-38} />
        <Shaft t={t} x={700} y={160} a={-38} />
          <Motes t={t} n={24} c="#fff8e0" o={0.6} r={4} />
          {t < hotel + 1 && (
            <g>
              <Shade x={trolleyX + (lift > 0 ? 0 : 0)} y={985} w={220} />
              {t > drum - 0.4 && <Trolley x={trolleyX} y={985} s={0.9} t={t} go={t < drum + 0.3 || t > drum + 0.5 ? 1 : 0} />}
              <Drum x={t > drum ? trolleyX : 560} y={mix(860, 860 - 80 * 0.9, lift)} s={0.9} a={t > drum + 0.5 ? sn(t, 0.3) * 3 : 0} />
              {t < drum && <path d="M440 900L470 985M680 900L650 985M560 920V985" stroke={INK} strokeWidth={10} strokeLinecap="round" />}
              <g transform={`translate(560 820) scale(${hide(t, not, drum + 0.3)})`} stroke={RUBY} strokeWidth={34} strokeLinecap="round">
                <path d="M-150 -150L150 150M150 -150L-150 150" />
              </g>
            </g>
          )}
          {/* a one-way gate in the lobby, and guests who go through it the right way */}
          <MoonDoor x={GX} y={GY} r={80} open={gateOpen} wob={t > badly ? 1 : 0} />
          {[0, 1, 2].map((i) => {
            const a = hotel - 0.2 + i * 0.4,
              u = pr(t, a, a + 2.2, lin);
            return u <= 0 || u >= 1 ? null : <Guest key={i} t={t} x={mix(1500, 650, u)} y={GY + 4} r={46} ox={1} go={1} seed={i + 110} flip />;
          })}
          {t > nobody - 0.2 && t < doctors && <Guest t={t} x={mix(800, GX - 120, pr(t, nobody - 0.2, wrong, ei))} y={GY + 4} r={46} ox={0} feel={t > wrong ? 'shock' : 'push'} go={t < wrong ? 1 : 0} seed={115} a={t > wrong ? -10 : 0} />}
          <Puff t={t} a={wrong} x={GX - 80} y={GY - 40} r={80} />
          {/* the whoosh: blue mist leaks back through the gap */}
          {t > whoosh - 0.3 &&
            [...Array(14)].map((_, i) => {
              const q = (t * 0.9 + i / 14) % 1;
              return <circle key={i} cx={GX - 40 + q * 260} cy={GY - 60 - Math.sin(q * 6 + i) * 30} r={10 + q * 26} fill="#8fb0ff" opacity={0.55 * (1 - q) * pr(t, whoosh - 0.3, whoosh + 0.3)} />;
            })}
        </Place>
        <Layer v={v}>
          {t > doctors - 0.5 && (
            <g opacity={pr(t, doctors - 0.5, doctors)}>
              <Shade x={1400} y={1090} w={190} />
              <Steth e={ears} c={[GX + 70, GY - 70]} s={1.3} sag={120} />
              <Bose t={t} id="bose_listen" x={1400} y={1090} gh={820} flip lean={0.8} />
              <ChestPiece x={GX + 70} y={GY - 70} s={1.3} />
            </g>
          )}
        </Layer>
      </g>
      <Plaque x={1230} y={170} s={40} p={hide(t, hotel, doctors - 0.3)}>
        ONE WAY ONLY
      </Plaque>
      {t > whoosh - 0.7 && (
        <g opacity={pr(t, whoosh - 0.7, whoosh - 0.4)}>
          <rect x={160} y={90} width={760} height={180} rx={30} fill="#fff8ec" opacity={0.92} stroke={INK} strokeWidth={4} />
          <Trace x={200} y={180} w={680} p={pr(t, whoosh - 0.4, whoosh + 0.8, lin)} kind="whoosh" amp={1.1} c={SAPH} />
        </g>
      )}
      <Pop t={t} a={whoosh} x={540} y={360} s={100} c="#e8f0ff" edge={SAPH}>
        whoosh
      </Pop>
      <Pop t={t} a={bang} x={540} y={490} s={60} c="#ffffff" edge={INK} r={-4}>
        instead of BANG
      </Pop>
    </g>
  );
};

/* a soft shaft of sunlight from a window */
const Shaft: React.FC<{t: number; x: number; y: number; a: number; w?: number; l?: number}> = ({t, x, y, a, w = 240, l = 1300}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={0.32 + 0.06 * sn(t, 4.1, x / 500)}>
    <defs>
      <linearGradient id={`sh${Math.round(x)}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity=".9" />
        <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d={`M${-w / 2} 0H${w / 2}L${w} ${l}H${-w}Z`} fill={`url(#sh${Math.round(x)})`} />
  </g>
);

/* ---------- the clock room ---------- */
const CX = 960,
  CY = 435;
const Knot: React.FC<{t: number; x: number; y: number; s: number; a?: number}> = ({t, x, y, s, a = 0}) => {
  const b = thump(t, a);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + b * 0.12)})`}>
      <Glow x={0} y={0} r={170} c="#ffd0c0" o={0.6 + 0.4 * b} />
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} rx={58} ry={24} fill="none" stroke={INK} strokeWidth={22} transform={`rotate(${i * 45 + t * 10})`} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={'c' + i} rx={58} ry={24} fill="none" stroke={i % 2 ? '#ff8a9a' : '#ffc4a0'} strokeWidth={14} transform={`rotate(${i * 45 + t * 10})`} />
      ))}
      <circle r={22} fill="#fff4dc" stroke={INK} strokeWidth={5} />
    </g>
  );
};
const MiniHouse: React.FC<{t: number; a: number}> = ({t, a}) => {
  const b = thump(t, a),
    o = 1 - Math.min(1, b * 1.3);
  return (
    <g transform="scale(0.24) translate(-960 -540)">
      <Pic id="house" x={-96} y={-54} w={2112} />
      <FloorDoor x={H.vlX} y={H.vY} w={H.vW} open={o} />
      <FloorDoor x={H.vrX} y={H.vY} w={H.vW} open={o} cusps={2} />
      <MoonDoor x={H.paX} y={H.paY} r={118} open={1 - o} />
      <MoonDoor x={H.aoX} y={H.aoY} r={100} open={1 - o} />
    </g>
  );
};

/* 11  But who keeps time? The doorman lives in the top corner of the right atrium ... so the heart is myogenic. */
const S11: React.FC<T> = ({t}) => {
  const who = wd(11, 'who'),
    doorman = wd(11, 'doorman'),
    top = wd(11, 'top'),
    atrium = wd(11, 'atrium'),
    knot = wd(11, 'knot'),
    sino = wd(11, 'sinoatrial'),
    pace = wd(11, 'pacemaker'),
    nobody = wd(11, 'Nobody'),
    beat = wd(11, 'beat'),
    myo = wd(11, 'myogenic');
  const inHouse = t > doorman + 0.1 && t < knot - 0.2;
  const v = inHouse
    ? fly(t, [[doorman + 0.1, 700, 420, 1.1], [top, 420, 320, 1.4], [atrium, 300, 260, 1.6], [knot - 0.2, 300, 260, 1.62]])
    : fly(t, [
        [L(11) - 0.4, 960, 600, 1.02],
        [doorman, CX, CY + 40, 1.4],
        [knot - 0.2, CX, CY + 20, 1.5],
        [sino + 0.5, CX, CY + 40, 1.42],
        [nobody - 0.4, 1100, 560, 1.12],
        [nobody + 0.6, 1400, 640, 1.35],
        [beat + 0.3, 1380, 620, 1.3],
        [myo - 0.4, 1150, 560, 1.12],
        [LE(11) + 1, 1120, 560, 1.15],
      ]);
  const kn = popIn(t, knot - 0.1, 0.6);
  const bx = 1790,
    by = 1050;
  return (
    <g>
      <Paint />
      {inHouse ? (
        <HouseSet t={t} v={v}>
          <g transform={`translate(150 170) scale(${popIn(t, top - 0.3)})`}>
            <circle r={60} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
            <circle r={44} fill="#fffaf0" stroke={INK} strokeWidth={3} />
            <path d={`M0 0L0 -32M0 0L${Math.sin(t * 2) * 26} ${-Math.cos(t * 2) * 26}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <Beats t={t} a={top} x={0} y={0} r={160} c="#fff3c4" />
          </g>
          <Plaque x={380} y={330} s={40} p={popIn(t, atrium - 0.2)} c="#e9f0ff" fg={SAPH}>
            right atrium
          </Plaque>
          <Plaque x={330} y={100} s={30} p={popIn(t, top)}>
            top corner
          </Plaque>
        </HouseSet>
      ) : (
        <Place id="clock" v={v} d={1}>
          <Shaft t={t} x={60} y={60} a={-28} />
          <Shaft t={t} x={1860} y={60} a={28} />
          <Motes t={t} n={30} c="#fff8e0" o={0.7} r={4} />
          {/* the second hand ticks round */}
          <g transform={`translate(${CX} ${CY}) rotate(${Math.floor(t) * 6 + pr(t % 1, 0, 0.15, back) * 6})`}>
            <path d="M0 40V-250" stroke={RUBY} strokeWidth={8} strokeLinecap="round" />
            <circle r={16} fill="url(#gGold)" stroke={INK} strokeWidth={4} />
          </g>
          {kn > 0 && (
            <g>
              {[0, 1].map((i) => (
                <g key={i}>
                  <Ring t={t} a={knot + Math.floor((t - knot) / BEAT) * BEAT - i * BEAT} x={CX} y={CY} r={1300} c="#fff3c4" w={26} life={1.4} />
                </g>
              ))}
              <Knot t={t} x={CX} y={CY} s={kn} a={knot} />
            </g>
          )}
          <Plaque x={CX} y={CY + 250} s={40} p={hide(t, sino - 0.1, nobody - 0.3)}>
            SINOATRIAL NODE
          </Plaque>
          <Plaque x={CX} y={CY - 260} s={30} p={hide(t, wd(11, 'special') - 0.1, nobody - 0.3)}>
            special muscle
          </Plaque>
          {/* the doorman's stool: nobody on it */}
          <Glow x={1485} y={800} r={200} c="#fff6d0" o={pr(t, nobody - 0.2, nobody + 0.4)} />
          <Shade x={bx} y={by} w={150} />
          <Bose t={t} id={t > myo - 0.2 ? 'bose_bow' : 'bose_show'} x={bx} y={by} gh={720} lean={0.5} o={pr(t, nobody - 0.9, nobody - 0.4)} />
          <Plaque x={1485} y={700} s={34} p={hide(t, nobody + 0.2, myo - 0.5)}>
            nobody here
          </Plaque>
        </Place>
      )}
      <Inset t={t} a={pace} b={myo - 0.4} x={340} y={700} r={210} id="mini" bg="#f6e6d0">
        <MiniHouse t={t} a={knot} />
      </Inset>
      <Plaque x={340} y={440} s={44} p={hide(t, pace + 0.1, myo - 0.4)}>
        PACEMAKER
      </Plaque>
      <Pop t={t} a={who} b={doorman} x={960} y={110} s={84} c="#ffe08a">
        who keeps time?
      </Pop>
      <Pop t={t} a={beat} b={myo - 0.3} x={760} y={200} s={70} c="#ffffff" edge={RUBY}>
        starts in the muscle
      </Pop>
      <Pop t={t} a={myo} x={760} y={200} s={110} c="#ffffff" edge={RUBY} r={-3}>
        MYOGENIC
      </Pop>
    </g>
  );
};

/* ---------- the lobby desk ---------- */
const Key: React.FC<{t: number; x: number; y: number; p: number; label: string; c?: string; seed?: number; w?: number}> = ({t, x, y, p, label, c = RUBY, seed = 0, w = label.length * 26 + 50}) => {
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${mix(y + 380, y, p)}) rotate(${sn(t, 1.7, seed) * 5 * p})`} opacity={cl(p * 3)}>
      <circle r={12} fill="url(#gGold)" stroke={INK} strokeWidth={4} />
      <path d="M0 12V70" stroke="url(#gGold)" strokeWidth={10} />
      <path d="M0 12V70" stroke={INK} strokeWidth={2} opacity={0.4} />
      <g transform="translate(0 70)">
        <rect x={-w / 2} y={0} width={w} height={92} rx={26} fill={c} stroke={INK} strokeWidth={5} />
        <rect x={-w / 2 + 10} y={10} width={w - 20} height={72} rx={18} fill="none" stroke="#ffd98a" strokeWidth={3} />
        <text x={0} y={62} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={48} fill="#fff6dc">
          {label}
        </text>
      </g>
    </g>
  );
};
const DESK_CLIP = 'M1296 668H2016V1100H1296Z';
const DeskFront: React.FC = () => (
  <g>
    <clipPath id="desk">
      <path d={DESK_CLIP} />
    </clipPath>
    <g clipPath="url(#desk)">
      <Pic id="lobby" x={-96} y={-54} w={2112} />
    </g>
  </g>
);

/* 12  How hard does it work? Tara counts. Seventy-two beats a minute ... about five litres a minute, the cardiac output. */
const S12: React.FC<T> = ({t}) => {
  const counts = wd(12, 'counts'),
    s72 = wd(12, 'Seventy-two'),
    minute = wd(12, 'minute'),
    cycle = wd(12, 'cycle'),
    eight = wd(12, 'eight'),
    vent = wd(12, 'ventricle'),
    seventy = wd(12, 'seventy'),
    stroke = wd(12, 'stroke'),
    five = wd(12, 'five'),
    output = wd(12, 'output');
  const v = fly(t, [
    [L(12) - 0.4, 1000, 600, 1.04],
    [counts, 1100, 580, 1.12],
    [s72 + 0.5, 1350, 470, 1.3],
    [eight + 0.4, 1420, 470, 1.36],
    [vent, 1420, 560, 1.35],
    [stroke + 0.3, 1440, 600, 1.5],
    [five - 0.4, 1300, 560, 1.15],
    [LE(12) + 1, 1260, 560, 1.12],
  ]);
  const cup = pr(t, seventy - 0.4, wd(12, 'beat') + 0.2, eio);
  const fing = Math.floor(cl((t - counts) / 0.35, 0, 5));
  return (
    <g>
      <Paint />
      <Place id="lobby" v={v} d={1}>
        {[[420, 480], [850, 480], [1515, 470], [1380, 600], [1860, 600], [960, 140]].map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={90 + 8 * sn(t, 2.1, i * 0.3)} c="#fff2c4" o={0.6} />
        ))}
        <Shaft t={t} x={260} y={120} a={-38} />
        <Shaft t={t} x={700} y={160} a={-38} />
        <Motes t={t} n={24} c="#fff8e0" o={0.6} r={4} />
        {/* a brass key rail */}
        <path d="M1280 300H1900" stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <path d="M1280 300H1900" stroke="url(#gGold)" strokeWidth={12} strokeLinecap="round" />
        <Key t={t} x={1400} y={300} p={pr(t, s72 - 0.2, s72 + 0.5, back)} label="72 / min" seed={1} />
        <Key t={t} x={1630} y={300} p={pr(t, eight - 0.3, eight + 0.4, back)} label="0.8 s" c={SAPH} seed={2} />
        <Key t={t} x={1836} y={300} p={pr(t, seventy - 0.2, seventy + 0.5, back)} label="70 mL" c="#2a7a5a" seed={3} w={206} />
        {/* one beat of 0.8 s: a heart that thumps under the key */}
        <g opacity={hide(t, cycle - 0.2, vent)}>
          <Heart x={1630} y={580} s={0.2} beat={thump(t, cycle)} />
          <Beats t={t} a={cycle} x={1630} y={580} r={100} c="#fff3c4" />
        </g>
        <Shade x={1050} y={1040} w={160} />
        <Tara t={t} id={t > vent - 0.2 ? 'tara_chest' : 'tara_count'} x={1050} y={1040} gh={780} mood={t > five - 0.1 ? 'shock' : t > vent - 0.2 ? 'calm' : t > eight ? 'sly' : 'calm'} lx={t > five ? 0.5 : 0.8} ly={t > vent - 0.2 && t < five ? 0.2 : -0.5} seed={0.4} />
        {/* the jugs stand on the desk */}
        <g>
          {t < five - 0.2 && <Jug x={1520} y={692} s={0.72 * popIn(t, seventy - 0.5)} fill={cup * 0.95} />}
          {t > five - 0.3 &&
            [0, 1, 2, 3, 4].map((i) => <Jug key={i} x={1360 + i * 125} y={692} s={0.62 * popIn(t, five - 0.3 + i * 0.12)} fill={pr(t, five + i * 0.12, five + 0.5 + i * 0.12)} label="1 L" />)}
        </g>
        <DeskFront />
        <Plaque x={1500} y={760} s={36} p={hide(t, stroke - 0.1, five - 0.4)} c="#e8f6ee" fg="#1f5a42">
          STROKE VOLUME
        </Plaque>
        <Plaque x={1610} y={760} s={40} p={popIn(t, output - 0.2)}>
          CARDIAC OUTPUT
        </Plaque>
        <Plaque x={1610} y={850} s={34} p={popIn(t, output + 0.2)} c="#fff8ec">
          70 mL x 72 = 5040 mL
        </Plaque>
      </Place>
      {t > counts && t < s72 && (
        <Pop t={t} a={counts + 0.1} b={s72} x={380} y={180} s={110} c="#ffffff" edge={INK}>
          {String(fing * 12 + 12)}
        </Pop>
      )}
      <Pop t={t} a={five} b={output - 0.3} x={470} y={170} s={110} c="#ffd0d6" edge={RUBY} r={-3}>
        5 litres!
      </Pop>
    </g>
  );
};

/* 13  That is roughly all your blood, every minute ... Mr Bose finds this very moving. */
const Sign: React.FC<{t: number; x: number; y: number; spin: number}> = ({t, x, y, spin}) => {
  const a = Math.PI + spin * Math.PI * 5,
    k = Math.cos(a),
    open = k > 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-50 -90L0 -130L50 -90" stroke={INK} strokeWidth={4} fill="none" />
      <circle cy={-130} r={7} fill="url(#gGold)" stroke={INK} strokeWidth={2} />
      <g transform={`scale(${Math.abs(k) + 0.02} 1) rotate(${sn(t, 2.2) * 2})`}>
        <rect x={-120} y={-90} width={240} height={110} rx={16} fill={open ? '#2a7a5a' : RUBY} stroke={INK} strokeWidth={5} />
        <text y={-14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill="#fff6dc">
          {open ? 'OPEN' : 'CLOSED'}
        </text>
      </g>
    </g>
  );
};
const S13: React.FC<T> = ({t}) => {
  const all = wd(13, 'all'),
    every = wd(13, 'every'),
    nerves = wd(13, 'Nerves'),
    hormones = wd(13, 'hormones'),
    speed = wd(13, 'speed'),
    run = wd(13, 'run'),
    never = wd(13, 'never'),
    closed = wd(13, 'closed'),
    since = wd(13, 'since'),
    bose = wd(13, 'Bose'),
    moving = wd(13, 'moving');
  const stop = run + 1.3;
  const X = t < stop ? kf(t, [[L(13) - 0.4, -9200], [nerves, -8500], [speed, -7700], [run, -2300], [stop, 0]], lin) : 0;
  const fast = pr(t, speed - 0.3, speed + 0.3) * (1 - pr(t, run + 0.2, stop));
  const boseShot = t > bose - 0.4;
  const v = boseShot ? fly(t, [[bose - 0.4, 1240, 620, 1.3], [LE(13) + 1, 1200, 600, 1.38]]) : fly(t, [[L(13) - 0.4, 960, 600, 1.08], [run, 960, 620, 1.12], [stop + 0.3, 520, 640, 1.35], [bose - 0.4, 540, 640, 1.4]]);
  const per = mix(BEAT, 0.45, fast);
  return (
    <g>
      <Paint />
      {!boseShot ? (
        <g>
          <Roll id="avenue" x={-X} v={v} d={1} />
          {t > stop - 0.2 && (
            <Place id="avenue" v={v} d={1} op={0}>
              <Sign t={t} x={248} y={500} spin={pr(t, never - 0.3, closed + 0.3, eo)} />
              <Plaque x={248} y={810} s={30} p={popIn(t, since - 0.1)}>
                since before birth
              </Plaque>
            </Place>
          )}
          <Layer v={v}>
            {t < stop + 0.6 &&
              [0, 1, 2, 3, 4, 5].map((i) => (
                <Guest key={i} t={t} x={(t < stop ? 300 : 300 + (t - stop) * 900) + i * 220} y={960 + (i % 2) * 40} r={52} ox={i % 2} go={1} pace={mix(1.8, 4.2, fast)} seed={i + 130} a={fast * 10} />
              ))}
          </Layer>
          {fast > 0.05 && <Streaks t={t} n={20} v={2600} c="#ffffff" o={0.5 * fast} y0={250} y1={1000} />}
          {/* every minute: a stopwatch sweeps once */}
          <g transform={`translate(240 220) scale(${hide(t, all - 0.2, nerves)})`}>
            <rect x={-18} y={-150} width={36} height={30} rx={8} fill="url(#gGold)" stroke={INK} strokeWidth={4} />
            <circle r={120} fill="#fffaf0" stroke={INK} strokeWidth={8} />
            <path d={`M0 0V-100A100 100 0 ${pr(t, all, every + 0.5, lin) > 0.5 ? 1 : 0} 1 ${Math.sin(pr(t, all, every + 0.5, lin) * 6.283) * 100} ${-Math.cos(pr(t, all, every + 0.5, lin) * 6.283) * 100}Z`} fill="#ffb0bc" />
            <path d={`M0 0L${Math.sin(pr(t, all, every + 0.5, lin) * 6.283) * 96} ${-Math.cos(pr(t, all, every + 0.5, lin) * 6.283) * 96}`} stroke={RUBY} strokeWidth={8} strokeLinecap="round" />
            <circle r={12} fill={INK} />
          </g>
          <Pop t={t} a={all} b={nerves} x={1100} y={200} s={74} c="#ffffff" edge={RUBY}>
            all your blood
          </Pop>
          <Pop t={t} a={every} b={nerves} x={1100} y={300} s={64} c="#ffffff" edge={RUBY}>
            every minute
          </Pop>
          {/* the beat speeds up: a heart in the corner, nerves and hormones knocking at it */}
          <g opacity={hide(t, nerves - 0.2, never - 0.4)}>
            <circle cx={1660} cy={250} r={150} fill="#fffaf0" opacity={0.9} stroke={INK} strokeWidth={5} />
            <Heart x={1660} y={262} s={0.36} beat={thump(t, nerves, per)} />
            <Beats t={t} a={nerves} x={1660} y={250} r={230} c="#fff3c4" per={per} />
            <Plaque x={1440} y={110} s={34} p={popIn(t, nerves)}>
              nerves
            </Plaque>
            <Plaque x={1660} y={440} s={34} p={popIn(t, hormones)}>
              hormones
            </Plaque>
          </g>
          <Pop t={t} a={speed} b={never - 0.4} x={760} y={200} s={110} c="#ffe08a" r={-5}>
            faster!
          </Pop>
          <Pop t={t} a={never} b={bose - 0.4} x={960} y={160} s={86} c="#ffffff" edge="#2a7a5a">
            never closed
          </Pop>
        </g>
      ) : (
        <g>
          <Place id="avenue" v={v} d={1}>
            <Motes t={t} n={24} c="#ffffff" o={0.6} r={4} />
            <Shade x={1240} y={1010} w={170} />
            <Bose t={t} id="bose_bow" x={1240} y={1012} gh={760} lean={0.8} />
            {(() => {
              const [ex, ey] = boseAt('bose_bow', 1240, 1012, 760, 118, 205);
              const q = ((t - moving + 0.4) * 0.8) % 1;
              return t > moving - 0.4 ? (
                <g>
                  <path transform={`translate(${ex} ${ey + q * 70}) scale(${9 * Math.min(1, q * 4)})`} opacity={q > 0.8 ? (1 - q) * 5 : 1} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#bfe6ff" stroke={INK} strokeWidth={0.12} />
                  <Twinkle t={t} pts={[[ex - 30, ey - 40], [ex + 40, ey - 10]]} r={18} />
                </g>
              ) : null;
            })()}
          </Place>
          <Pop t={t} a={moving} x={520} y={300} s={90} c="#ffd0d6" edge={RUBY} r={-3}>
            *sniff*
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 14  Tara lies down and listens. In the morning, her complaint form is at the desk ... Please never fix it. */
const S14: React.FC<T> = ({t}) => {
  const lies = wd(14, 'lies'),
    morning = wd(14, 'morning'),
    problem = wd(14, 'Problem'),
    knocking = wd(14, 'Knocking'),
    cause = wd(14, 'Cause'),
    doors = wd(14, 'Doors'),
    action = wd(14, 'Action'),
    please = wd(14, 'Please'),
    fix = wd(14, 'fix'),
    end = LE(14);
  const night = t < morning - 0.3;
  const v = night
    ? fly(t, [[L(14) - 0.4, 560, 640, 1.5], [morning - 0.3, 760, 560, 1.18]])
    : fly(t, [[morning - 0.3, 1420, 560, 1.5], [problem, 1380, 600, 1.45], [please, 1380, 600, 1.4], [fix + 0.3, 1370, 600, 1.45], [end + 1.5, 1100, 560, 1.05], [end + 7, 1090, 560, 1.07]]);
  const kv = knock(v, t, fix + 0.1, 14);
  const fld = (a: number, b: number) => pr(t, a, b, lin);
  return (
    <g>
      <Paint />
      {night ? (
        <Place id="suite" v={v} d={1}>
          <Night t={t} />
          <Frame x={1610} y={262} w={160} h={118} jump={thump(t, L(14)) * 0.5} a={-2} />
          <Beats t={t} a={L(14)} x={560} y={600} r={200} c="#ffe6ee" />
          <Tara t={t} id="tara_sleep" x={520} y={762} gh={760} mood="calm" shut={1} seed={0.2} />
          {[0, 1, 2].map((i) => {
            const q = (t * 0.45 + i / 3) % 1;
            return (
              <text key={i} x={300 + q * 60} y={520 - q * 120} fontFamily={fontFamily} fontWeight={800} fontSize={40 + q * 30} fill="#ffffff" stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={Math.sin(q * Math.PI)}>
                z
              </text>
            );
          })}
        </Place>
      ) : (
        <Place id="lobby" v={kv} d={1}>
          <Shaft t={t} x={260} y={120} a={-38} />
          <Shaft t={t} x={700} y={160} a={-38} />
          {[[420, 480], [850, 480], [1515, 470], [1380, 600], [1860, 600], [960, 140]].map(([x, y], i) => (
            <Glow key={i} x={x} y={y} r={90 + 8 * sn(t, 2.1, i * 0.3)} c="#fff2c4" o={0.6} />
          ))}
          <Motes t={t} n={30} c="#fff8e0" o={0.7} r={4} />
          <Shade x={1840} y={1040} w={150} />
          <Bose t={t} id="bose_bow" x={1840} y={1044} gh={760} lean={0.6} />
          <DeskFront />
          <Form
            x={1330}
            y={520}
            s={0.66}
            a={-2 + sn(t, 6) * 0.4}
            fields={[
              ['PROBLEM', 'Knocking all night', fld(knocking - 0.1, cause - 0.3)],
              ['CAUSE', 'Doors, closing perfectly', fld(doors - 0.1, action - 0.3)],
              ['ACTION REQUESTED', 'Please never fix it', fld(please - 0.1, fix + 0.3)],
            ]}
          />
          <Stamp x={1440} y={815} s={0.56} p={pr(t, fix + 0.1, fix + 0.4)} />
          <Beats t={t} a={fix + 0.4} x={1330} y={540} r={420} c="#ffe6ee" per={BEAT * 1.4} />
          {/* the house rules, framed on the lobby wall */}
          {t > end + 0.6 && (
            <g transform={`translate(600 470) scale(${popIn(t, end + 0.6, 0.6) * 0.8}) rotate(${sn(t, 5) * 0.5})`}>
              <rect x={-474} y={-300} width={960} height={600} rx={20} fill="#3a1018" opacity={0.2} />
              <rect x={-480} y={-306} width={960} height={600} rx={20} fill="url(#gGold)" stroke={INK} strokeWidth={6} />
              <rect x={-456} y={-282} width={912} height={552} rx={12} fill="#fffaf0" />
              <text x={0} y={-212} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill={RUBY}>
                HOUSE RULES
              </text>
              {['Atria up, ventricles down', 'Valves are one-way doors', 'Lub: tricuspid + bicuspid shut', 'Dub: semilunar valves shut', 'Right to lungs, left to body'].map((r, i) => (
                <text key={i} x={-420} y={-130 + i * 88} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={i === 2 || i === 3 ? RUBY : INK} opacity={pr(t, end + 1 + i * 0.45, end + 1.4 + i * 0.45)}>
                  {r}
                </text>
              ))}
            </g>
          )}
        </Place>
      )}
      <Pop t={t} a={morning} b={problem} x={430} y={960} s={80} c="#ffe08a">
        the next morning
      </Pop>
      {/* meanwhile, upstairs, she is still asleep */}
      <Plaque x={400} y={290} s={36} p={hide(t, morning + 0.3, action)} c="#e9f0ff" fg={SAPH}>
        still asleep
      </Plaque>
      <Inset t={t} a={morning + 0.2} b={action} x={400} y={560} r={230} id="sleepy" bg="#f6e6d0">
        <g transform="translate(-280 -510)">
          <g transform="translate(-60 -40) scale(1.15)">
            <Pic id="suite" x={-96} y={-54} w={2112} />
          </g>
          <Tara t={t} id="tara_sleep" x={520} y={700} gh={760} mood="calm" shut={1} seed={0.2} />
        </g>
      </Inset>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fff3c4', 1610, 250]},
  {C: S2, k: 'dis'},
  {C: S3, k: 'dis'},
  {C: S4, k: 'dis'},
  {C: S5, k: 'dis'},
  {C: S6, k: 'dis'},
  {C: S7, from: ['#ffe08a', 1290, 770]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#fff3c4', 960, 560]},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#e8f0ff', 1050, 990]},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#ffd0d6', 760, 200]},
  {C: S14, k: 'dis'},
];
