// "Why Is It Hot When the Sun Is Far Away?"  One scene per line of script.txt.
import React from 'react';
import {Cross, Glow, L, LE, Layer, Motes, Place, Point, Poof, Pop, Recap, Roll, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Act, at, Ball, Bat, Board, Breath, Card, Cone, ConeGuy, CORAL, DayBar, Earth, FireBowl, Flap, Folded, foot, Gauge, Glove, Hat, INKY, Iris, Knife, leanOf, Low, MANGO, onGlobe, orbit, Page, Paint, Park, Pat, popIn, Protractor, Puddle, Ribbon, RollNeck, Roo, Roof, Scale, ScoopBall, Shade, Soup, Space, Stopwatch, Sun, SUMMER, Sweat, Tape, TEAL, TH, thick, THICK, Thickness, TILT, Toast, Trolley, Whip, WINTER} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** million kilometres from the Sun on day d of the year */
const dist = (d: number) => 149.6 * (1 - 0.0167 * Math.cos(((d - 3) / 365.25) * Math.PI * 2));
const MAY = 135,
  JUNE = 172,
  JULY = 186,
  DEC = 355,
  JAN = 368;
/** quick little steps while a picture of a person is moved along */
const steps = (p: number, n: number, h = 22) => -Math.abs(Math.sin(cl(p) * n * Math.PI)) * h;

/* 0  It is the middle of May. Your ice cream lasted eleven seconds. And the Earth is almost as far from the Sun as it ever gets. */
const BX = 820,
  BY = 1012,
  BH = 700;
const S0: React.FC<T> = ({t}) => {
  const may = wd(0, 'May') - 0.1,
    go = wd(0, 'ice') - 0.1,
    end = wd(0, 'seconds') + 0.2,
    up = wd(0, 'And') - 0.12,
    alm = wd(0, 'almost'),
    far = wd(0, 'far');
  const [hx, hy] = at('melt', BX, BY, BH, 64, 410);
  const secs = 11 * pr(t, go, end, lin),
    melt = pr(t, 1.2, end, lin),
    fall = pr(t, end, end + 0.42, ei),
    sx = hx - 24 - fall * 46,
    sy = mix(hy - 153, 985, fall);
  let v = fly(t, [[0, hx + 70, hy - 110, 1.6], [1.0, hx + 90, hy - 100, 1.55], [may + 0.1, 960, 545, 1.05], [go, 975, 540, 1.06], [end - 0.2, 940, 540, 1.12], [end + 0.45, 850, 640, 1.22], [up + 0.5, 850, 640, 1.26]]);
  v = knock(v, t, end + 0.42, 16);
  const sv = fly(t, [[up, 1500, 560, 1.25], [up + 0.6, 1450, 560, 1.2], [far - 0.3, 700, 560, 1.12], [far + 0.6, 940, 560, 1.03], [LE(0) + 0.8, 960, 560, 1.0]]);
  const len = pr(t, up + 0.45, far + 0.1, eio),
    val = mix(147.1, dist(MAY), pr(t, up + 0.5, far + 0.2, back)),
    ex = 400;
  return (
    <g>
      <Paint />
      <Whip
        t={t}
        a={up}
        dy={-1}
        dx={0}
        from={
          <Roof t={t} v={v} soft={1 - pr(t, 1.0, 1.7)}>
            <Layer v={v}>
              <Cone t={t} x={hx} y={hy} s={1.05} a={-4 + sn(t, 2.6) * 2} melt={melt} scoop={t < end} mood={secs > 6 ? 'shock' : secs > 1.5 ? 'worry' : 'happy2'} lx={secs > 1 ? -0.2 : 0.7} ly={secs > 3 ? 0.7 : 0} />
              <Act t={t} id="melt" x={BX} y={BY} gh={BH} mood={t > end ? 'shock' : t > go + 0.5 ? 'worry' : 'happy2'} lx={t > end ? -0.4 : -0.8} ly={t > end ? 0.8 : 0.3} since={end} a={sn(t, 2.9) * 0.7} />
              {t > end && t < end + 0.42 && (
                <g transform={`translate(${sx} ${sy}) rotate(${-fall * 200}) scale(1.05)`}>
                  <ScoopBall t={t} melt={0.9} mood="shock" />
                </g>
              )}
              <Puddle t={t} x={sx - 10} y={1006} s={pr(t, end + 0.4, end + 0.7, back) * 0.92} mood={t > end + 1 ? 'happy2' : 'shock'} />
              <Poof t={t} a={end + 0.4} x={sx} y={985} r={130} n={12} c="#ffd968" />
              <Sweat t={t} x={BX + 92} y={BY - 610} s={1.1} />
              <Sweat t={t} x={BX - 62} y={BY - 590} s={0.9} seed={0.5} />
              {t < go + 0.05 && <Page t={t} x={1300} y={360 - 700 * (1 - pr(t, may - 0.25, may + 0.1, back))} s={1.5 * (1 - pr(t, go - 0.2, go + 0.05, ei))} text="MAY" a={sn(t, 2) * 2} />}
              <Stopwatch t={t} x={1300} y={420} r={168} v={secs} p={popIn(t, go)} a={sn(t, 1.4) * 3} ring={t > end ? cl(1.2 - (t - end) * 1.6) : 0} />
            </Layer>
          </Roof>
        }
        to={
          <Space t={t} v={sv}>
            <Layer v={sv}>
              <Tape t={t} a={[1392, 560]} b={[ex + 128, 560]} p={len} w={40} run={len * 900} box={0} />
              <Sun t={t} x={1580} y={560} r={205} mood="sly" lx={-0.8} ly={0} shades={1} />
              <Earth t={t} x={ex} y={560 + sn(t, 4) * 8} r={132} el={12} light={orbit(MAY, 1, 12).light} mood={t > far ? 'shock' : 'calm'} lx={0.9} ly={-0.1} />
              {t > far - 0.2 && <Card text="151 million km" x={930} y={470} p={popIn(t, far - 0.2)} s={62} />}
              <Gauge t={t} x={930} y={840} v={val} w={820} p={popIn(t, up + 0.5)} />
            </Layer>
            <Pop t={t} a={alm - 0.05} x={960} y={190} s={104} c="#ef4f3f" edge="#ffffff" r={-3}>
              almost as far as it gets
            </Pop>
            <Scale o={pr(t, up + 0.5, up + 0.9)} />
          </Space>
        }
      />
    </g>
  );
};

/* 1  So why is it hot? Move away from a fire, and you cool down. Summer should come when we are closest. */
const S1: React.FC<T> = ({t}) => {
  const hot = wd(1, 'hot'),
    away = wd(1, 'away') - 0.12,
    cool = wd(1, 'cool'),
    th = wd(1, 'Summer') - 0.42,
    near = wd(1, 'closest'),
    end = LE(1) + 0.9;
  const back1 = pr(t, away, away + 1.0, eio),
    lean = pr(t, L(1) + 0.4, hot + 0.3),
    x = mix(mix(700, 830, lean), 420, back1),
    warm = lean * (1 - back1);
  const v = fly(t, [[L(1) - 0.4, 790, 520, 1.34], [hot, 860, 560, 1.22], [away, 880, 560, 1.18], [away + 1.0, 890, 560, 1.06], [th + 0.4, 860, 560, 1.12]]);
  const p = pr(t, th, near + 0.1, (q) => q * q * (3 - 2 * q)),
    bx = mix(-60, 850, p),
    gy = 925,
    tx = bx + 343;
  const sv = knock(fly(t, [[th, 760, 640, 1.22], [near - 0.3, 1000, 590, 1.1], [near + 0.3, 1010, 545, 1.03], [end, 1040, 545, 1.06]]), t, near + 0.1, 14);
  const drop = pr(t, wd(1, 'when'), near + 0.05, back);
  return (
    <g>
      <Paint />
      <Roof t={t} v={v} heat={0.8} sunX={1560}>
        <Layer v={v}>
          <Glow x={1150} y={760} r={620} c="#ffb05a" o={0.5 + 0.05 * sn(t, 0.7)} />
          <FireBowl t={t} x={1190} y={1012} s={1.3} mood={t > away + 0.8 ? 'worry' : 'happy2'} lx={-0.8} reach={back1 * -1.0} />
          <Act t={t} id="doubt" x={x} y={BY + steps(back1, 4)} gh={700} mood={t > cool ? 'happy2' : t > hot ? 'worry' : 'sly'} lx={t > hot && t < away ? 0 : 0.8} ly={0} a={warm * 6 - back1 * (1 - pr(t, away + 0.9, away + 1.3)) * 7} since={away + 1} />
          <g style={{mixBlendMode: 'soft-light'}}>
            <Glow x={x + 70} y={BY - 420} r={380} c="#ff8a2a" o={warm} />
          </g>
          {warm > 0.4 && [0, 1].map((i) => <Sweat key={i} t={t} x={x - 74 + i * 190} y={BY - 640 + i * 16} s={1.2} seed={i * 0.33} />)}
          {t > cool - 0.1 && [0, 1, 2, 3, 4].map((i) => {
            const q = ((t - cool) * 0.8 + i * 0.2) % 1;
            return <path key={i} d="M0 -20V20M-17 -10L17 10M17 -10L-17 10" stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`translate(${260 + i * 84 + sn(t, 2, i) * 10} ${430 - q * 160}) rotate(${t * 60 + i * 40}) scale(${0.6 + 0.5 * rnd(i)})`} opacity={Math.sin(q * Math.PI)} />;
          })}
        </Layer>
      </Roof>
      <Pop t={t} a={wd(1, 'why')} b={away} x={930} y={120} s={130} c="#ef4f3f" edge="#ffffff" r={-3}>
        so why hot?
      </Pop>
      <Pop t={t} a={away} b={cool - 0.05} x={900} y={170} s={96} c="#ef4f3f" edge="#ffffff">
        away from a fire
      </Pop>
      <Pop t={t} a={cool} b={th + 0.1} x={900} y={170} s={130} c="#1687c9" edge="#ffffff">
        cooler!
      </Pop>
      <Iris x={700} y={600} p={pr(t, th, th + 0.55, ei)}>
        <Space t={t} v={sv} seed={3}>
          <Layer v={sv}>
            <path d={`M-900 ${gy + 14}H1500Q1560 ${gy + 14} 1560 ${gy + 30}T1500 ${gy + 50}H-900Z`} fill="#fff" opacity={0.75} />
            {[...Array(16)].map((_, i) => (
              <rect key={i} x={-300 + i * 120} y={gy + 27} width={56} height={9} rx={5} fill="#7cc8e4" />
            ))}
            <Sun t={t} x={1690} y={510} r={250} mood={t > near ? 'worry' : 'calm'} lx={-0.8} ly={0.2} />
            <Trolley x={tx} y={gy + 20} roll={p * 900} s={0.97}>
              <Earth t={t} x={0} y={-243} r={126} spin={-100} light={[1, 0.15, 0.3]} mood={t > near + 0.3 ? 'worry' : 'calm'} lx={t > near - 0.6 ? 0 : 0.8} ly={0} arms={[[-24, 74], [24, 74]]} />
            </Trolley>
            <Act t={t} id="walk" x={bx} y={gy + 20} gh={640} mood={t > near ? 'happy' : 'calm'} go={1 - pr(t, near - 0.1, near + 0.2)} pace={2.3} a={5 * (1 - pr(t, near, near + 0.3))} />
            <Board x={960} y={mix(-330, 170, drop)} text="SUMMER" a={sn(t, 1.5) * 3 * cl(1.6 - (t - near))} s={1.25} rope={500} />
            {t > near + 0.2 && [0, 1].map((i) => <Sweat key={i} t={t} x={tx - 80 + i * 170} y={gy - 300} s={1.2} seed={i * 0.5} />)}
            <Poof t={t} a={near + 0.05} x={tx} y={gy + 10} r={150} n={9} c="#ffffff" />
          </Layer>
          <Card text="his theory" x={330} y={150} a={-5} s={58} c="#fff" bg={TEAL} p={popIn(t, th + 0.35)} />
          <Scale x={260} y={1026} />
        </Space>
      </Iris>
    </g>
  );
};

/* 2  But we are farthest in early July, and closest in early January, when you live in a sweater. */
const S2: React.FC<T> = ({t}) => {
  const jul = wd(2, 'July'),
    clo = wd(2, 'closest'),
    jan = wd(2, 'January') + 0.1,
    park = wd(2, 'live') - 0.5,
    flat = wd(2, 'sweater') - 0.12;
  const day = kf(t, [[L(2) - 0.3, 124], [jul - 0.25, JULY], [clo - 0.35, JULY + 1], [jan - 0.15, JAN]]),
    R = 392,
    cy = 560,
    o = orbit(day, R, 90, 960, cy),
    a = Math.atan2(cy - o.y, o.x - 960);
  const v = fly(t, [[L(2) - 0.4, 960, 560, 1.02], [jul, 830, 550, 1.12], [clo - 0.2, 860, 550, 1.1], [clo + 0.7, 960, 580, 1.04], [jan, 1090, 550, 1.12], [park + 0.4, 1100, 550, 1.14]]);
  const hat: 'sun' | 'wool' | null = t > jul - 0.12 && t < clo + 0.1 ? 'sun' : t > jan - 0.12 ? 'wool' : null,
    hp = hat === 'sun' ? popIn(t, jul - 0.12) * (1 - pr(t, clo - 0.1, clo + 0.1)) : popIn(t, jan - 0.12);
  const card = (x: number, k: number, name: string, word: string, km: string, c: string) => (
    <g>
      <Page t={t} x={x} y={mix(-300, 400, pr(t, k - 0.3, k + 0.12, back))} text={name} a={sn(t, 2.6, x) * 1.6} s={1.35} c={c} />
      <Card text={km} x={x} y={650} p={popIn(t, k)} s={50} />
      <Card text={word} x={x} y={752} p={popIn(t, k + 0.12)} s={46} c="#fff" bg={c} />
    </g>
  );
  const pv = knock(fly(t, [[park, 700, 560, 1.18], [flat, 860, 580, 1.08], [LE(2) + 0.8, 900, 580, 1.12]]), t, flat, 22);
  const k = pr(t, flat - 0.3, flat, ei);
  return (
    <g>
      <Paint />
      <Whip
        t={t}
        a={park}
        dx={1}
        from={
          <Space t={t} v={v} seed={8}>
            <Layer v={v}>
              <circle cx={960} cy={cy} r={R} fill="none" stroke="#fff" strokeWidth={15} opacity=".85" />
              <circle cx={960} cy={cy} r={R} fill="none" stroke="#ef8f3f" strokeWidth={5} strokeDasharray="22 17" strokeDashoffset={-t * 30} strokeLinecap="round" />
              <Tape t={t} a={[960 + Math.cos(a) * 144, cy - Math.sin(a) * 144]} b={[o.x - Math.cos(a) * 102, o.y + Math.sin(a) * 102]} box={0} w={30} run={dist(day) * 60} />
              <Sun t={t} x={960} y={cy} r={132} mood="happy2" lx={Math.cos(a)} ly={-Math.sin(a)} />
              <Earth t={t} x={o.x} y={o.y} r={94} spin={t * 40} light={[-Math.cos(a), -Math.sin(a), 0.2]} mood={t > jan ? 'sly' : 'happy2'} lx={t > jan ? 0 : -Math.cos(a)} north={hat} nh={hp} />
            </Layer>
            {card(270, jul, 'JULY', 'farthest', '152 million km', CORAL)}
            {card(1650, jan, 'JANUARY', 'closest', '147 million km', TEAL)}
            <Card text="almost a circle" x={960} y={252} s={36} p={popIn(t, L(2) + 0.6)} />
            <Scale x={1690} y={1030} />
          </Space>
        }
        to={
          <Park t={t} v={pv}>
            <Layer v={pv}>
              <Shade id="shiver" x={610} y={1010} gh={690} kx={-0.9} ky={-0.05} />
              <Act t={t} id="shiver" x={610} y={1010} gh={690} mood={t > flat ? 'sly' : 'worry'} lx={t > flat ? 0.9 : 0} ly={t > flat ? 0.3 : 0} a={sn(t, 0.16) * 0.7} since={park} />
              <Breath t={t} x={590} y={492} dir={-1} />
              {/* the board from his theory falls on its back */}
              <g transform={`translate(1230 985)`}>
                <ellipse rx={270} ry={18 + 30 * k} fill="#5b6fa8" opacity=".24" />
                <g transform={`scale(1 ${mix(1, 0.2, k) + Math.abs(Math.sin(cl((t - flat) / 0.3) * Math.PI)) * 0.06})`}>
                  <path d="M-130 0V-170M130 0V-170" stroke={INKY} strokeWidth={26} strokeLinecap="round" />
                  <path d="M-130 0V-170M130 0V-170" stroke="#d99a55" strokeWidth={14} strokeLinecap="round" />
                  <Board x={0} y={-230} text="SUMMER" s={1.45} a={mix(sn(t, 0.5) * 2, 0, k)} />
                </g>
              </g>
              {[0, 1, 2].map((i) => (
                <Poof key={i} t={t} a={flat} x={1050 + i * 180} y={985} r={130} n={9} c="#fff6e4" seed={i} />
              ))}
            </Layer>
            <Page t={t} x={1640} y={250} text="JANUARY" s={1.25} a={3 + sn(t, 2) * 1.5} c={TEAL} />
          </Park>
        }
      />
    </g>
  );
};

/** two places at once. p = how far the right one has come in */
const X0 = 1010,
  X1 = 910;
const Split: React.FC<{p: number; left: any; right: any; over?: any}> = ({p, left, right, over}) => {
  const d = (1 - p) * 1150;
  return (
    <g>
      {left}
      {p > 0 && (
        <g>
          <clipPath id="split">
            <path d={`M${X0 + d} -20H1960V1100H${X1 + d}Z`} />
          </clipPath>
          <g clipPath="url(#split)">{right}</g>
          <path d={`M${X0 + d} -20L${X1 + d} 1100`} stroke={INKY} strokeWidth={22} />
          <path d={`M${X0 + d} -20L${X1 + d} 1100`} stroke="#fff" strokeWidth={13} />
        </g>
      )}
      {over}
    </g>
  );
};
/* 3  In December, while you shiver in Delhi, people in Australia play cricket in the summer sun. Same Earth. Same distance. Opposite season. */
const S3: React.FC<T> = ({t}) => {
  const delhi = wd(3, 'Delhi'),
    aus = wd(3, 'people') - 0.15,
    hit = wd(3, 'cricket') - 0.02,
    land = wd(3, 'sun') + 0.28,
    same = wd(3, 'Same') - 0.18,
    d2 = wd(3, 'Same', 2),
    opp = wd(3, 'Opposite') - 0.32,
    late = t > opp;
  const p = pr(t, aus, aus + 0.55, back);
  const v = fly(t, [[L(3) - 0.4, 560, 560, 1.42], [delhi, 590, 540, 1.5], [aus, 620, 550, 1.4], [aus + 0.6, 960, 560, 1.06], [LE(3) + 0.8, 960, 560, 1.08]]);
  const gx = mix(560, 590, pr(t, aus, aus + 0.6));
  const cv = fly(t, [[aus, 1000, 560, 1.12], [hit, 960, 560, 1.05], [LE(3) + 0.8, 960, 550, 1.09]]);
  const boyY = 985 - (t > hit ? Math.abs(Math.sin(((t - hit) / 0.8) * Math.PI)) * 90 * (late ? 0.8 : cl(1.6 - (t - hit) * 0.5, 0.25, 1)) + 26 : 0),
    wow = at('wow', 1290, boyY, 600, 776, 96),
    wk = at('walk', 1260, 985, 600, 520, 706);
  // the ball: bowled from the right, hit up and over the split, on to her scarf
  const inn = pr(t, hit - 0.55, hit, lin),
    out = pr(t, hit, land, lin),
    [scx, scy] = at('shiver', gx, 1012, 690, 200, 250),
    bx = t < hit ? mix(1640, 1400, inn) : mix(1400, scx, out),
    by = t < hit ? mix(690, 700, inn) + Math.sin(inn * Math.PI) * -40 : mix(700, scy, out) - Math.sin(out * Math.PI) * 560,
    bounce = t > land ? Math.abs(Math.sin(((t - land) / 0.5) * Math.PI)) * 60 * cl(1 - (t - land) * 0.8) : 0;
  const el = 6,
    er = 300,
    ex = 1330,
    ey = 560,
    spin = -137 + (t - same) * 2,
    town = (lat: number, lon: number): [number, number] => {
      const q = onGlobe(lat, lon, spin, el);
      return [ex + q[0] * er, ey - q[1] * er];
    },
    D = town(28.6, 77.2),
    A = town(-26, 134);
  const sv = fly(t, [[same, 1200, 560, 1.25], [d2 - 0.1, 980, 560, 1.06], [opp + 0.4, 960, 560, 1.03]]);
  const climb = late ? pr(t, opp + 0.35, opp + 0.9, back) - 0.5 * pr(t, LE(3) - 0.05, LE(3) + 0.25) : 0;
  const scene = (
    <Split
      p={late ? 1 : p}
      left={
        <Park t={t} v={v}>
          <Layer v={v}>
            {!late && (
              <g>
                <Shade id="shiver" x={gx} y={1012} gh={690} kx={-0.9} ky={-0.05} />
                <Act t={t} id="shiver" x={gx} y={1012} gh={690} mood={t > land - 0.25 ? 'shock' : 'worry'} lx={t > hit ? 0.8 : 0} ly={t > hit ? -0.7 : 0} a={sn(t, 0.16) * 0.8} since={land} />
                <Breath t={t} x={gx - 20} y={496} dir={-1} />
              </g>
            )}
          </Layer>
        </Park>
      }
      right={
        <g>
          <Place id="cricket" v={cv} d={1}>
            <Sun t={t} x={1590} y={150} r={62} mood="happy2" lx={-0.5} ly={0.7} shades={1} />
            <Flap t={t} x={1920 - ((t * 120) % 1300)} y={330} c="#fff" s={1.2} />
          </Place>
          <Layer v={cv}>
            <Roo t={t} x={1690} y={985} s={0.92} mood={t > hit ? 'laugh' : 'happy2'} lx={-0.8} hands={t > hit ? pr(t, hit, hit + 0.3, back) : Math.sin(cl((t - hit + 0.95) / 0.5) * Math.PI)} up={t > hit ? Math.abs(Math.sin(((t - hit) / 0.6) * Math.PI)) * 40 : 0} />
            <ellipse cx={1290} cy={988} rx={120} ry={13} fill="#2a5a3a" opacity=".22" />
            {t < hit ? (
              <g>
                <Act t={t} id="walk" x={1260} y={985} gh={600} mood="happy2" go={1 - pr(t, hit - 0.5, hit - 0.3)} pace={1.8} sh={0} />
                <Bat x={wk[0]} y={wk[1]} a={mix(150, 118, pr(t, hit - 0.3, hit, ei))} s={0.95} />
              </g>
            ) : (
              <g>
                <Bat x={wow[0]} y={wow[1] + 4} a={-24 + sn(t, 0.8) * 8} s={0.92} />
                <Act t={t} id="wow" x={1290} y={boyY} gh={600} mood="laugh" sh={0} since={hit} a={sn(t, 1.3) * 3} />
              </g>
            )}
            {t > hit - 0.03 && <Poof t={t} a={hit - 0.02} x={1400} y={700} r={110} n={9} c="#fff" />}
          </Layer>
        </g>
      }
      over={
        <g>
          {!late && t > hit - 0.6 && t < same + 0.6 && <Ball x={bx} y={by - bounce} r={24} a={t * 500} />}
          {!late && <Poof t={t} a={land} x={scx} y={scy} r={110} n={9} c="#ffd5cc" />}
          {late && (
            <g>
              {/* she would like to move to the other half */}
              <ellipse cx={mix(560, 920, climb)} cy={1022} rx={110} ry={13} fill="#2a3f7a" opacity=".2" />
              <Act t={t} id="shiver" x={mix(560, 920, climb)} y={1020 + steps(climb, 3, 30)} gh={690} mood="happy2" lx={0.9} a={climb * 12} sh={0} />
            </g>
          )}
        </g>
      }
    />
  );
  return (
    <g>
      <Paint />
      {scene}
      <Page t={t} x={kf(t, [[aus, 1380], [aus + 0.5, 200]])} y={late ? -400 : 270} text="DECEMBER" s={kf(t, [[aus, 1.4], [aus + 0.5, 1.1]])} a={sn(t, 2.2) * 2} c={TEAL} />
      <Card text="Delhi" x={1380} y={520} s={74} p={t < aus ? popIn(t, delhi) : 0} />
      <Card text="Australia" x={1740} y={330} s={50} p={late ? 0 : popIn(t, wd(3, 'Australia'))} />
      {late && (
        <g>
          <Board x={400} y={mix(-160, 150, pr(t, opp + 0.15, opp + 0.5, back))} text="WINTER" s={1.2} bg="url(#dTeal)" rope={300} a={sn(t, 1.9) * 1.5} />
          <Board x={1250} y={mix(-160, 150, pr(t, opp + 0.3, opp + 0.65, back))} text="SUMMER" s={1.2} rope={300} a={sn(t, 1.7, 0.4) * 1.5} />
        </g>
      )}
      {t > same && t < opp + 0.55 && (
        <g>
          <Iris x={scx + 40} y={scy} p={pr(t, same, same + 0.5, ei) * (1 - pr(t, opp, opp + 0.45, eo))}>
            <Space t={t} v={sv} seed={5}>
              <Layer v={sv}>
                <Sun t={t} x={290} y={560} r={215} mood="happy2" lx={0.8} />
                <Earth t={t} x={ex} y={ey} r={er} el={el} spin={spin} light={orbit(DEC, 1, el).light} />
                {[D, A].map((q, i) => (
                  <g key={i}>
                    <Tape t={t} a={[520, i ? 640 : 470]} b={[q[0] - 14, q[1]]} w={34} box={0} p={pr(t, d2 - 0.2, d2 + 0.25, eo)} run={-t * 60} text={t > d2 + 0.2 ? '147 million km' : undefined} />
                    <circle cx={q[0]} cy={q[1]} r={17} fill={i ? MANGO : CORAL} stroke={INKY} strokeWidth={6} />
                  </g>
                ))}
                <Card text="Delhi" x={D[0] + 150} y={D[1] - 40} s={48} p={popIn(t, same + 0.45)} />
                <Card text="Australia" x={A[0] + 175} y={A[1] + 50} s={48} p={popIn(t, same + 0.55)} />
              </Layer>
              <Pop t={t} a={wd(3, 'Earth')} b={d2 - 0.05} x={960} y={150} s={120} c="#1687c9" edge="#ffffff">
                same Earth
              </Pop>
              <Pop t={t} a={d2} x={960} y={150} s={120} c="#ef4f3f" edge="#ffffff">
                same distance
              </Pop>
              <Scale />
            </Space>
          </Iris>
        </g>
      )}
    </g>
  );
};

/* 4  It is not the distance. It is the tilt. The Earth spins around its axis, and all year long, that axis leans the same way. */
const S4: React.FC<T> = ({t}) => {
  const no = wd(4, 'distance'),
    tl = wd(4, 'tilt') - 0.05,
    spins = wd(4, 'spins') - 0.55,
    ax = wd(4, 'axis') - 0.1,
    wide = wd(4, 'year') + 0.05,
    same = wd(4, 'same') - 0.1;
  const deck = t < tl ? sn(t, 5) * 0.8 : 15 * pr(t, tl, tl + 0.5, back),
    slide = pr(t, tl + 0.1, spins + 0.5, ei) * 700;
  const v = fly(t, [[L(4) - 0.4, 960, 600, 1.12], [no, 960, 600, 1.16], [spins + 0.5, 960, 600, 1.2]]);
  // the big globe, with somebody who likes things straight
  const pull = pr(t, ax + 0.45, ax + 0.85, eio),
    let_ = ax + 0.98,
    wob = t > let_ ? Math.exp(-(t - let_) * 4.5) * Math.cos((t - let_) * 17) : 0,
    tilt = t > let_ ? TILT - 17 * wob : TILT - 17 * pull,
    gv = fly(t, [[spins, 960, 560, 1.5], [spins + 0.7, 960, 560, 1.12], [wide + 0.4, 960, 540, 1.04]]),
    gr = 285,
    gx = 900,
    gy = 610,
    kx = gx + Math.sin((tilt * Math.PI) / 180) * gr * 1.44,
    ky = gy - Math.cos((tilt * Math.PI) / 180) * gr * 1.44;
  const lap = pr(t, wide + 0.1, same + 0.1, (q) => q * q * (3 - 2 * q)),
    day = DEC - 12 + lap * 377,
    EL = 24,
    R = 690,
    cy = 610,
    now = orbit(day, R, EL, 960, cy),
    wv = fly(t, [[wide, 960, 580, 1.2], [wide + 0.8, 960, 560, 1.0], [LE(4) + 0.8, 960, 555, 1.04]]),
    flash = t > same ? 0.6 + 0.4 * Math.abs(sn(t, 0.9)) : 0;
  const stops = ([[355, 'December', 0.0, 180], [445, 'March', 0.27, -135], [537, 'June', 0.52, 180], [631, 'September', 0.77, 150]] as [number, string, number, number][]).map(([d, name, k, dy]) => {
    const o = orbit(d, R, EL, 960, cy);
    return {o, name, dy, p: popIn(t, wide + 0.1 + k * (same - wide)), d};
  });
  const g = leanOf(TILT, EL);
  const ray = (x: number, y: number, r: number, p: number) => (
    <g transform={`translate(${x} ${y}) rotate(${g}) scale(${p})`} opacity={0.9}>
      <path d={`M0 ${-r * 1.5}V${-r * 1.5 - 78}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" />
      <path d={`M0 ${-r * 1.5}V${-r * 1.5 - 70}M-20 ${-r * 1.5 - 54}L0 ${-r * 1.5 - 82}L20 ${-r * 1.5 - 54}`} stroke={flash > 0.5 ? CORAL : '#f39a2c'} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
  const ghost = (s: (typeof stops)[number]) => (
    <g key={s.name}>
      {s.p > 0 && ray(s.o.x, s.o.y, 94 * s.o.k, s.p)}
      <Earth t={t} x={s.o.x} y={s.o.y} r={94 * s.o.k * Math.max(0, s.p)} el={EL} spin={s.d * 40} light={s.o.light} pole={1} poleGlow={flash} />
    </g>
  );
  const mover = lap < 1 && <Earth t={t} x={now.x} y={now.y} r={106 * now.k} el={EL} spin={t * 160} light={now.light} pole={1} poleGlow={1} mood="happy2" lx={0.4} />;
  return (
    <g>
      <Paint />
      {t < spins + 0.6 && (
        <g transform={`translate(960 640) rotate(${deck}) scale(1.24) translate(-960 -640)`}>
          <g style={{filter: 'blur(7px)'}}>
            <Place id="globetop" v={v} d={0.5} />
          </g>
          <rect x={-300} y={-300} width={2600} height={1700} fill="#eefaff" opacity={0.3} />
          <Layer v={v}>
            <g transform="translate(0 40)">
              <rect x={-400} y={940} width={2800} height={260} fill="#fdf3dd" />
              <path d="M-400 940H2400" stroke={INKY} strokeWidth={6} />
              <path d="M-400 966H2400" stroke="#e9d6b0" strokeWidth={8} />
              {[...Array(12)].map((_, i) => (
                <path key={i} d={`M${-200 + i * 220} 970L${-300 + i * 240} 1200`} stroke="#e9d6b0" strokeWidth={6} />
              ))}
            </g>
            <Ball x={330 + slide * 1.35} y={962} r={34} a={slide * 1.7} />
            <g transform={`translate(${1130 + slide * 0.9} 980) rotate(${-deck * 0.2})`}>
              <path d="M-44 -78H44L32 0H-32Z" fill="url(#dCoral)" stroke={INKY} strokeWidth={6} strokeLinejoin="round" />
              {[-34, -12, 12, 34].map((a, i) => (
                <path key={a} d="M0 -76Q-22 -140 0 -200Q22 -140 0 -76Z" fill={i % 2 ? '#4fae5a' : '#7ccf6a'} stroke={INKY} strokeWidth={5} transform={`rotate(${a + sn(t, 2, i * 0.2) * 3 - deck * 0.5} 0 -70)`} />
              ))}
            </g>
            <Act t={t} id="doubt" x={640 + slide * 0.12} y={984} gh={640} mood={t > tl ? 'shock' : 'sly'} lx={t > tl ? 0.4 : 0.6} a={-deck * 1.25 + (t > tl ? sn(t, 0.7) * 3 : 0)} since={tl} />
          </Layer>
        </g>
      )}
      {t < tl && (
        <g>
          <Tape t={t} a={[850, 330]} b={[1740, 330]} w={100} box={0} p={pr(t, L(4) - 0.1, no - 0.1, eo)} run={t * 80} />
          <Card text="distance" x={1270} y={330} s={100} p={popIn(t, no - 0.25)} />
          <Cross t={t} a={no + 0.12} x={1640} y={330} s={112} />
        </g>
      )}
      <Pop t={t} a={tl} b={spins + 0.3} x={1260} y={330} s={220} c="#ef4f3f" edge="#ffffff" r={15 * pr(t, tl + 0.1, tl + 0.5, back)}>
        TILT!
      </Pop>
      <Iris x={960} y={560} p={pr(t, spins, spins + 0.55, ei)}>
        {t < wide + 0.6 && (
          <Space t={t} v={gv} seed={2}>
            <Layer v={gv}>
              <Protractor x={gx} y={gy} r={500} v={tilt} p={pr(t, ax - 0.15, ax + 0.25)} />
              <Earth t={t} x={gx} y={gy} r={gr} tilt={tilt} spin={(t - spins) * 95} light={[1, 0, 0.35]} dark={0.5} pole={pr(t, spins + 0.3, ax - 0.2, back)} poleGlow={pr(t, ax - 0.1, ax + 0.2)} mood={t > ax + 0.45 && t < let_ + 0.5 ? 'worry' : 'happy2'} lx={0.3} ly={t > ax + 0.45 ? -0.8 : 0} />
              {/* which way it turns */}
              <g transform={`translate(${gx} ${gy}) rotate(${tilt})`} opacity={pr(t, spins + 0.5, spins + 0.8) * (1 - pr(t, ax + 0.3, ax + 0.5))}>
                <path d="M-150 352A150 34 0 0 0 150 352" stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" />
                <path d="M-150 352A150 34 0 0 0 150 352M118 340L152 350L142 386" stroke={CORAL} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="40 16" strokeDashoffset={-t * 170} />
              </g>
              {pull > 0 && <Glove x={mix(1500, kx, pr(t, ax + 0.2, ax + 0.45, eo)) + (t > let_ ? 260 * pr(t, let_, let_ + 0.4, eo) : 0)} y={ky - (t > let_ ? 460 * pr(t, let_, let_ + 0.4, eo) : 0) - 200 * (1 - pr(t, ax + 0.2, ax + 0.45, eo))} a={t > let_ ? 24 : 10} s={0.8} grip={t > let_ ? 0 : 1} />}
            </Layer>
            <Point t={t} a={ax} b={wide} x={proj(gv, gx - Math.sin((tilt * Math.PI) / 180) * gr * 1.36, 0)[0]} y={proj(gv, 0, gy + Math.cos((tilt * Math.PI) / 180) * gr * 1.36)[1]} dx={-400} dy={-190} s={84} c="#ffe9a8">
              axis
            </Point>
            <Card text={`leans ${Math.abs(tilt).toFixed(1)}°`} x={1530} y={430} s={64} p={popIn(t, ax + 0.2)} a={3} />
          </Space>
        )}
        <Iris x={900} y={600} p={pr(t, wide, wide + 0.55, ei)}>
          <Space t={t} v={wv} seed={6}>
            <Layer v={wv}>
              <ellipse cx={960} cy={cy} rx={R} ry={R * Math.sin((EL * Math.PI) / 180)} fill="none" stroke="#fff" strokeWidth={13} opacity=".85" />
              <ellipse cx={960} cy={cy} rx={R} ry={R * Math.sin((EL * Math.PI) / 180)} fill="none" stroke="#ef8f3f" strokeWidth={5} strokeDasharray="22 17" />
              {stops.filter((s) => !s.o.front).map(ghost)}
              {stops.map((s) => (
                <Card key={s.name} text={s.name} x={s.o.x + (s.name === 'September' ? 270 : s.name === 'March' ? -210 : 0)} y={s.o.y + (s.name === 'March' ? 0 : s.name === 'September' ? 40 : 162)} s={36} p={Math.max(0, s.p)} />
              ))}
              {!now.front && mover}
              <Sun t={t} x={960} y={cy} r={138} mood="happy2" lx={(now.x - 960) / 700} ly={(now.y - cy) / 400} />
              {stops.filter((s) => s.o.front).map(ghost)}
              {now.front && mover}
            </Layer>
            <Pop t={t} a={same} x={960} y={76} s={92} c="#ef4f3f" edge="#ffffff">
              always the same way
            </Pop>
            <Scale />
          </Space>
        </Iris>
      </Iris>
    </g>
  );
};

/* 5  As we circle the Sun, the two halves take turns. In June ... leans towards the Sun. In December, it leans away. That hardly changes the distance. It changes how the light lands. */
const FAR = 1500;
const S5: React.FC<T> = ({t}) => {
  const hv = wd(5, 'halves') - 0.1,
    turn = wd(5, 'turns'),
    june = wd(5, 'June') - 0.42,
    our = wd(5, 'our'),
    nor = wd(5, 'northern'),
    tow = wd(5, 'towards'),
    go = wd(5, 'In', 2) - 0.05,
    dec = wd(5, 'December') + 0.35,
    awy = wd(5, 'away'),
    that = wd(5, 'That') - 0.1,
    ds = wd(5, 'distance'),
    lands = wd(5, 'changes', 2) - 0.45;
  // first: travelling along the path
  const EL = 24,
    R = 700,
    dA = mix(66, 158, pr(t, L(5) - 0.3, june + 0.5, lin)),
    oA = orbit(dA, R, EL, 960, 620),
    v1 = fly(t, [[L(5) - 0.4, 960, 540, 1.15], [hv, oA.x + 120, oA.y + 60, 1.7], [june + 0.5, oA.x + 120, oA.y + 60, 1.8]]);
  const hat = pr(t, hv + 0.1, hv + 0.5, back);
  // then: close to the Earth, from June to December
  const EB = 6,
    glide = pr(t, go, dec + 0.1, eio),
    dB = mix(JUNE, DEC, glide),
    oB = orbit(dB, FAR, EB, 960, 560),
    off = mix(330, -330, glide),
    out = pr(t, that, that + 0.5, eio),
    base = {cx: oB.x + off, cy: mix(oB.y + 10, 560, out), z: 1};
  const v2: View = {cx: mix(base.cx, 1560, out) + sn(t, 7) * 8, cy: base.cy + sn(t, 5.5) * 5, z: mix(1 + 0.05 * pr(t, june, tow), 0.8, out), r: sn(t, 9) * 0.25};
  const inJune = glide < 0.5,
    swap = Math.abs(glide - 0.5) * 2, // hats shrink and swap half way
    hs = glide <= 0 || glide >= 1 ? 1 : cl(swap * 1.3 - 0.3);
  const er = 285,
    halo = pr(t, nor - 0.1, nor + 0.3) * 0.5 + 0.5;
  const rays = (lit: number) =>
    [-0.82, -0.55, -0.27, 0, 0.27, 0.55, 0.82].map((q, i) => {
      const xs = 960 + lit * Math.sqrt(430 * 430 - q * q * er * er),
        xe = oB.x - lit * (Math.sqrt(1 - q * q) * er + 14),
        y = oB.y + q * er;
      return (
        <g key={i} opacity={glide > 0 && glide < 1 ? 0 : 0.95}>
          <path d={`M${xs} ${y}H${xe}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity=".55" />
          <path d={`M${xs} ${y}H${xe}`} stroke="#ffb01f" strokeWidth={8} strokeLinecap="round" strokeDasharray="52 30" strokeDashoffset={-t * 330} />
          <path d={`M${xe + lit * -4} ${y}l${-lit * 26} -17M${xe + lit * -4} ${y}l${-lit * 26} 17`} stroke="#ffb01f" strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    });
  const eastD = onGlobe(28.6, 0, 0, EB),
    dx = oB.x + eastD[0] * er,
    dy = oB.y - eastD[1] * er;
  const N = (s: number): [number, number] => {
    const q = onGlobe(s * 38, -58, 0, EB);
    return [oB.x + q[0] * er, oB.y - q[1] * er];
  };
  // last: the same light on a round world
  const wv = fly(t, [[lands, 1100, 600, 1.04], [LE(5) + 0.8, 1110, 640, 1.13]]),
    C: [number, number] = [1060, 1520],
    RR = 900,
    bw = 150,
    b2 = 50,
    down = pr(t, lands + 0.35, wd(5, 'light') + 0.1, ei),
    onC = (a: number, h = 0): [number, number] => [C[0] + Math.sin((a * Math.PI) / 180) * (RR + h), C[1] - Math.cos((a * Math.PI) / 180) * (RR + h)];
  const beam = (a: number, c: string, o: number) => {
    const x = onC(a)[0],
      yy = (q: number) => C[1] - Math.sqrt(RR * RR - (q - C[0]) ** 2),
      x0 = x - bw / 2,
      x1 = x + bw / 2,
      f = (y: number) => mix(-200, y, down);
    const s0 = (Math.asin((x0 - C[0]) / RR) * 180) / Math.PI,
      s1 = (Math.asin((x1 - C[0]) / RR) * 180) / Math.PI,
      [ax, ay] = onC(s0, 4),
      [bx, by] = onC(s1, 4),
      hit = pr(t, wd(5, 'light') + 0.05, wd(5, 'light') + 0.4, back);
    return (
      <g key={a}>
        {hit > 0 && (
          <g>
            <path d={`M${ax} ${ay}A${RR + 4} ${RR + 4} 0 0 1 ${bx} ${by}`} stroke={INKY} strokeWidth={54 * hit} strokeLinecap="round" fill="none" />
            <path d={`M${ax} ${ay}A${RR + 4} ${RR + 4} 0 0 1 ${bx} ${by}`} stroke={c} strokeWidth={41 * hit} strokeLinecap="round" fill="none" />
          </g>
        )}
        <path d={`M${x0} -200V${f(yy(x0))}L${x1} ${f(yy(x1))}V-200Z`} fill="#fff0a0" opacity={o} />
        {[0.12, 0.37, 0.63, 0.88].map((q, i) => {
          const xx = x0 + q * bw;
          return <path key={i} d={`M${xx} -200V${f(yy(xx)) - 26}m-13 -20l13 20l13 -20`} stroke="#f59a17" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60 26" strokeDashoffset={-t * 340} fill="none" />;
        })}
      </g>
    );
  };
  const [px, py] = onC(-25);
  return (
    <g>
      <Paint />
      {t < june + 0.6 && (
        <Space t={t} v={v1} seed={6}>
          <Layer v={v1}>
            <ellipse cx={960} cy={620} rx={R} ry={R * Math.sin((EL * Math.PI) / 180)} fill="none" stroke="#fff" strokeWidth={11} opacity=".85" />
            <ellipse cx={960} cy={620} rx={R} ry={R * Math.sin((EL * Math.PI) / 180)} fill="none" stroke="#ef8f3f" strokeWidth={4} strokeDasharray="22 17" />
            <Earth t={t} x={oA.x} y={oA.y} r={104} el={EL} spin={t * 60} light={oA.light} pole={1} halves={pr(t, hv, hv + 0.3)} belt={pr(t, hv, hv + 0.3)} north={t > hv + 0.1 ? (t < turn ? 'wool' : 'sun') : null} nh={hat * (t < turn ? 1 : popIn(t, turn)) * 0.95} mood={t > turn ? 'happy2' : 'calm'} lx={0.5} ly={0.4} />
            <Sun t={t} x={960} y={620} r={140} mood="happy2" lx={(oA.x - 960) / 500} ly={-0.6} />
          </Layer>
          <Card text="north" x={420} y={330} s={62} c="#7a4a00" bg="#ffe08a" p={popIn(t, hv + 0.1)} a={-4} />
          <Card text="south" x={420} y={800} s={62} c="#fff" bg="#8b6be0" p={popIn(t, hv + 0.3)} a={3} />
        </Space>
      )}
      <Iris x={760} y={560} p={pr(t, june, june + 0.5, ei)} c="#ffffff">
        <Space t={t} v={{...v2, cx: 960 + (v2.cx - 960) * 0.3}} seed={9}>
          <Layer v={v2}>
            {!inJune || glide === 0 ? null : <Sun t={t} x={960} y={560} r={430} mood="happy2" lx={-0.4} ly={0.2} />}
            {(glide === 0 || glide > 0.5) && <Sun t={t} x={960} y={560} r={430} mood="happy2" lx={inJune ? -0.8 : 0.8} ly={0.1} />}
            {(glide <= 0 || glide >= 1) && (out < 0.5 || true) && rays(inJune ? -1 : 1).map((r) => (out > 0 ? React.cloneElement(r, {opacity: 0.95 * (1 - out)}) : r))}
            <Earth t={t} x={oB.x} y={oB.y} r={er} el={EB} spin={t * 24} light={oB.light} dark={0.5} pole={0.85} poleGlow={halo} halves={0.75} belt={1} north={inJune ? 'sun' : 'wool'} south={inJune ? 'wool' : 'sun'} nh={hs * 0.85} sh={hs * 0.85} mood={inJune ? (t > tow - 0.1 ? 'laugh' : 'happy2') : t > awy - 0.3 ? 'worry' : 'calm'} lx={inJune ? 0.8 : -0.6} />
            {out > 0 && (
              <g>
                {[1, -1].map((s) => (
                  <Tape key={s} t={t} a={[1380, 560 - s * 100]} b={[N(s)[0] - 10, N(s)[1]]} w={42} box={0} p={pr(t, that + 0.25, ds - 0.1, eo)} run={-t * 60} text={t > ds - 0.15 ? '147 million km' : undefined} />
                ))}
              </g>
            )}
          </Layer>
          {t < go + 0.1 && (
            <g>
              <Page t={t} x={185} y={200} text="JUNE" s={1.12 * popIn(t, june + 0.3)} a={-3} />
              <Point t={t} a={nor - 0.1} b={go} x={proj(v2, dx, dy)[0]} y={proj(v2, dx, dy)[1]} dx={610} dy={-300} s={52} c="#ffe9a8">
                northern hemisphere
              </Point>
              {t > our - 0.1 && t < nor - 0.1 && <Point t={t} a={our - 0.1} x={proj(v2, dx, dy)[0]} y={proj(v2, dx, dy)[1]} dx={610} dy={-300} s={52} c="#ffe9a8">our half</Point>}
              <Pop t={t} a={tow - 0.15} b={go + 0.05} x={1130} y={985} s={92} c="#ef4f3f" edge="#ffffff">
                leans towards the Sun
              </Pop>
            </g>
          )}
          {t > go + 0.3 && t < that + 0.2 && (
            <g>
              <Page t={t} x={1760} y={190} text="DECEMBER" s={1.02 * popIn(t, dec - 0.2)} a={3} c={TEAL} />
              <Pop t={t} a={awy - 0.2} b={that + 0.1} x={960} y={985} s={96} c="#1687c9" edge="#ffffff">
                leans away
              </Pop>
            </g>
          )}
          <Pop t={t} a={ds - 0.1} x={960} y={88} s={92} c="#ef4f3f" edge="#ffffff">
            distance hardly changes
          </Pop>
          <Scale x={210} />
        </Space>
      </Iris>
      <Iris x={1300} y={560} p={pr(t, lands, lands + 0.5, ei)}>
        <g style={{filter: 'blur(7px)'}}>
          <Place id="globetop" v={wv} d={0.5} />
        </g>
        <Layer v={wv}>
          <circle cx={C[0]} cy={C[1]} r={RR + 30} fill="#fff" opacity=".4" />
          <circle cx={C[0]} cy={C[1]} r={RR} fill="#8fd46c" stroke={INKY} strokeWidth={8} />
          <circle cx={C[0]} cy={C[1]} r={RR - 34} fill="#79c45c" />
          <circle cx={C[0]} cy={C[1]} r={RR - 70} fill="url(#cOcean)" />
          {[[-22, 0.8], [12, 1.1], [36, 0.7]].map(([a, s], i) => {
            const [x, y] = onC(a, -190);
            return <ellipse key={i} cx={x} cy={y} rx={150 * s} ry={64 * s} fill="#a6e07f" transform={`rotate(${a + 8} ${x} ${y})`} />;
          })}
          {[-52, -46, -40, -12, 14, 20, 27, 34, 66].map((a, i) => {
            const [x, y] = onC(a, -4),
              s = 0.8 + 0.5 * rnd(i * 3);
            return (
              <g key={a} transform={`translate(${x} ${y}) rotate(${a + sn(t, 3, i * 0.2) * 2}) scale(${s})`} stroke={INKY} strokeWidth={5}>
                <path d="M-7 0L-5 -46H5L7 0Z" fill="#b57a45" />
                <path d="M0 -140Q44 -136 42 -92Q48 -44 0 -42Q-48 -44 -42 -92Q-44 -136 0 -140Z" fill={i % 3 ? '#4fb860' : '#f0a53a'} />
              </g>
            );
          })}
          {beam(0, '#ff9a17', 0.8)}
          {beam(b2, '#ffd97a', 0.62)}
          <Act t={t} id="point" x={px} y={py + 8} gh={470} mood={t > wd(5, 'light') ? 'happy2' : 'calm'} lx={0.8} ly={-0.6} a={-14} since={lands + 0.3} sh={0} />
          <Card text="small patch" x={onC(0)[0] + 10} y={onC(0)[1] + 92} s={44} p={popIn(t, wd(5, 'lands') - 0.1)} />
          <Card text="wide patch" x={onC(b2)[0] - 150} y={onC(b2)[1] + 60} s={44} p={popIn(t, wd(5, 'lands') + 0.15)} />
        </Layer>
        <Pop t={t} a={wd(5, 'how')} x={650} y={960} s={92} c="#ef4f3f" edge="#ffffff" r={-2}>
          how light lands
        </Pop>
      </Iris>
    </g>
  );
};

/* 6  Think of sunlight as butter. In summer, the midday Sun is high ... All the butter lands on a small piece of toast. */
const TX = 960,
  TY = 950, // where the toast stands on the table
  FAR_SUN = 700,
  SL = foot(SUMMER) * 1.1,
  WL = foot(WINTER) * 1.1;
const sunAt = (alt: number, x = TX): [number, number] => [x + FAR_SUN * Math.cos((alt * Math.PI) / 180), TY - TH - 27 - FAR_SUN * Math.sin((alt * Math.PI) / 180)];
/** the breakfast table, with air and steam that move */
const Table: React.FC<{t: number; v: View; children?: any; glow?: number}> = ({t, v, children, glow = 1}) => (
  <Place id="breakfast" v={v} d={1}>
    {[0, 1].map((i) => {
      const q = (t * 0.42 + i * 0.5) % 1;
      return <path key={i} d={`M${1520 + i * 30} ${500 - q * 90}q18 -18 0 -36t0 -36`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8 * Math.sin(q * Math.PI)} />;
    })}
    <Flap t={t} x={520 + ((t * 70) % 800)} y={300 + sn(t, 3) * 20} c="#5f88b0" s={0.8} />
    <Glow x={960} y={900} r={760} c="#fff3b8" o={0.35 * glow} />
    {children}
  </Place>
);
const S6: React.FC<T> = ({t}) => {
  const bu = wd(6, 'butter') - 0.05,
    tab = wd(6, 'summer') - 0.35,
    high = wd(6, 'high'),
    li = wd(6, 'light') - 0.15,
    dn = wd(6, 'down') + 0.05,
    all = wd(6, 'All'),
    lnd = wd(6, 'lands') + 0.25,
    small = wd(6, 'small'),
    end = LE(6) + 0.8;
  const k = pr(t, bu - 0.1, bu + 0.45);
  // riding down a stream of light
  const rv = fly(t, [[L(6) - 0.4, 700, 420, 1.12], [bu, 1080, 560, 1.22], [tab + 0.5, 1240, 700, 1.42]], 1.4),
    al = 147;
  const dir = [-Math.cos((al * Math.PI) / 180), Math.sin((al * Math.PI) / 180)];
  const ride = (u: number, side: number): [number, number] => [1000 + dir[0] * u - dir[1] * side, 620 + dir[1] * u + dir[0] * side];
  const bv = knock(
    fly(t, [[tab, 1080, 380, 1.5], [high - 0.4, 1030, 500, 1.12], [li, 1010, 530, 1.05], [dn, 980, 620, 1.14], [all + 0.2, 965, 760, 1.45], [lnd + 0.7, 965, 780, 1.55], [end, 990, 790, 1.5]]),
    t, lnd + 0.62, 18);
  const [sx, sy] = sunAt(SUMMER),
    head = pr(t, li, dn, ei),
    kb = pr(t, all - 0.1, all + 0.35),
    tail = pr(t, all + 0.45, lnd + 0.25, ei),
    bt = THICK * pr(t, all, lnd + 0.25, lin),
    jumpT = lnd + 0.62,
    down = pr(t, lnd + 0.1, jumpT, ei),
    d = t - jumpT,
    hop = t > jumpT ? Math.abs(Math.sin((d / 0.62) * Math.PI)) * 96 * cl(1.25 - d * 0.22, 0.5, 1) : 0,
    sag = pr(t, all + 0.2, lnd + 0.2) * 0.5 + (t > jumpT ? 0.5 + 0.4 * Math.max(0, 1 - hop / 26) : 0);
  const top = TY - TH - 24 - bt + sag * 16;
  return (
    <g>
      <Paint />
      {t < tab + 0.6 && (
        <g>
          <Place id="sunbeams" v={rv} d={0.6} />
          <Motes t={t} n={34} c="#ffffff" o={0.9} r={5} vx={150} vy={95} />
          <Layer v={rv}>
            <Ribbon t={t} x={2300} y1={2000} alt={al} k={k} w={330} len={3300} />
            {([[-560, 60, 58, 1], [-330, -76, 66, 2], [330, 84, 62, 3], [560, -62, 54, 4]] as const).map(([u, sd, r, i]) => {
              const [x, y] = ride(u + sn(t, 2.1, i * 0.3) * 40, sd + sn(t, 1.4, i * 0.2) * 16);
              return <Pat key={i} t={t} x={x} y={y} r={r} k={pr(t, bu + i * 0.07, bu + 0.4 + i * 0.07, back)} seed={i} mood={i % 2 ? 'laugh' : 'happy2'} a={8} />;
            })}
            <Pat t={t} x={ride(0, 0)[0] + sn(t, 2.4) * 22} y={ride(0, 0)[1] - 34 + sn(t, 1.7) * 14 - Math.sin(cl((t - bu) / 0.5) * Math.PI) * 110} r={128} k={pr(t, bu, bu + 0.4, back)} mood={t > bu ? 'laugh' : 'happy2'} a={6} lx={0.6} ly={0.3} />
          </Layer>
          <Pop t={t} a={wd(6, 'sunlight') - 0.1} b={bu - 0.02} x={620} y={860} s={130} c="#f08a00" edge="#ffffff" r={-3}>
            sunlight
          </Pop>
          <Pop t={t} a={bu} b={tab + 0.2} x={620} y={860} s={170} c="#f08a00" edge="#ffffff" r={-3}>
            butter!
          </Pop>
        </g>
      )}
      <Iris x={1240} y={420} p={pr(t, tab, tab + 0.5, ei)}>
        <Table t={t} v={bv}>
          {/* how high the Sun stands */}
          {t > high - 0.3 && t < all + 0.4 && (
            <g opacity={pr(t, high - 0.3, high) * (1 - pr(t, all, all + 0.4))}>
              <path d={`M${TX + 330} ${TY - TH - 27}A330 330 0 0 0 ${TX + 330 * Math.cos((SUMMER * Math.PI) / 180)} ${TY - TH - 27 - 330 * Math.sin((SUMMER * Math.PI) / 180)}`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" />
              <path d={`M${TX + 330} ${TY - TH - 27}A330 330 0 0 0 ${TX + 330 * Math.cos((SUMMER * Math.PI) / 180)} ${TY - TH - 27 - 330 * Math.sin((SUMMER * Math.PI) / 180)}`} stroke={CORAL} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="24 16" strokeDashoffset={t * 60} />
            </g>
          )}
          <Toast t={t} x={TX} y={TY} len={SL} butter={bt > 0 ? [foot(SUMMER), bt] : undefined} sag={sag} mood={t > small - 0.2 ? 'happy2' : t > all ? 'shock' : 'calm'} lx={0} ly={t > li && t < all + 0.5 ? -0.8 : t > jumpT ? -0.7 : 0} />
          <Ribbon t={t} x={TX} y1={TY - TH - 27 - bt * 0.9} alt={SUMMER} k={kb} len={FAR_SUN} head={head} tail={tail} />
          <Sun t={t} x={sx} y={sy + 10} r={126} mood={t > li ? 'laugh' : 'happy2'} lx={-0.2} ly={0.7} />
          {t > lnd + 0.05 && <Act t={t} id="wow" x={TX + 6} y={mix(200, top + 6, down) - hop} gh={330} mood="laugh" a={sn(t, 1.24) * 5} since={jumpT} sh={0} />}
          <Poof t={t} a={jumpT} x={TX} y={top + 6} r={150} n={9} c="#fff2a0" />
          <Thickness x={TX + SL / 2 + 46} y={TY - TH + 2} h={bt} p={pr(t, small + 0.2, small + 0.55, back)} text="thick" />
          {t > small && <Point t={t} a={small} x={TX - SL / 2 + 16} y={TY - 34} dx={-190} dy={-66} s={36}>small toast</Point>}
        </Table>
        <Card text="midday, in summer" x={440} y={170} s={56} p={popIn(t, tab + 0.6) * (1 - pr(t, all - 0.1, all + 0.1))} a={-3} c="#fff" bg={CORAL} />
        <Pop t={t} a={high - 0.1} b={li + 0.3} x={1440} y={300} s={104} c="#ef4f3f" edge="#ffffff">
          Sun high
        </Pop>
        <Pop t={t} a={wd(6, 'straight') - 0.1} b={all} x={400} y={640} s={96} c="#f08a00" edge="#ffffff">
          straight down
        </Pop>
      </Iris>
    </g>
  );
};

/* 7  In winter, the light comes in at a slant. Same butter, bigger piece of toast. Spread thin. Now you need the sweater. */
const S7: React.FC<T> = ({t}) => {
  const sl = wd(7, 'slant'),
    sameB = wd(7, 'Same') - 0.05,
    big = wd(7, 'bigger') - 0.1,
    spr = wd(7, 'toast') - 0.15,
    thin = wd(7, 'thin'),
    park = wd(7, 'Now') - 0.3,
    sw = wd(7, 'sweater') - 0.35;
  const X = 1160;
  const alt = mix(SUMMER, WINTER, pr(t, L(7) + 0.1, wd(7, 'light') + 0.1)),
    [sx, sy] = sunAt(alt, X),
    head = pr(t, wd(7, 'comes') - 0.1, sl + 0.05, ei),
    kb = pr(t, sameB, sameB + 0.4),
    tail = pr(t, big + 0.25, big + 0.8, ei),
    grow = pr(t, big, big + 0.4, back),
    th = thick(WINTER),
    bt = th * pr(t, sameB + 0.2, big + 0.75, lin),
    len = mix(SL, WL, grow),
    reach = mix(SL * 0.96, foot(WINTER), grow);
  const v = fly(t, [[L(7) - 0.4, 1130, 560, 1.1], [sl, 1090, 600, 1.1], [big, 1060, 680, 1.18], [spr + 0.4, 960, 740, 1.26], [park + 0.4, 950, 760, 1.32]]);
  const gp = pr(t, spr + 0.6, thin + 0.65, (q) => q * q * (3 - 2 * q)),
    gx = mix(X - 150, X + 70, gp),
    gy = TY - TH - 22 - th;
  const kn = at('spread', gx, gy, 300, 779, 566);
  const pv = fly(t, [[park, 760, 560, 1.12], [park + 0.6, 800, 540, 1.24], [LE(7) + 0.8, 850, 450, 1.52]]),
    pull = pr(t, sw, sw + 0.4, back);
  return (
    <g>
      <Paint />
      {t < park + 0.6 && (
        <g>
          <Table t={t} v={v} glow={0.7}>
            <Sun t={t} x={sx} y={sy} r={112} mood={t > sameB ? 'happy2' : 'calm'} lx={-0.7} ly={0.6} />
            {/* last summer's toast is still on the table */}
            <Toast t={t} x={450} y={TY} len={SL} butter={[foot(SUMMER), THICK]} sag={0.8} mood={t > big ? 'sly' : 'happy2'} lx={0.8} ly={0} seed={3} />
            <Toast t={t} x={X} y={TY} len={len} butter={bt > 0 ? [reach, bt] : undefined} mood={t > spr ? 'worry' : t > big ? 'shock' : t > sl ? 'calm' : 'happy2'} lx={t > sl && t < big ? 0.8 : -0.6} ly={t > sl && t < big ? -0.7 : 0} />
            <Ribbon t={t} x={X} y1={TY - TH - 25 - bt * 0.8} alt={WINTER} k={kb} len={FAR_SUN} head={head} tail={tail} />
            {head > 0 && tail < 1 && <Sun t={t} x={sx} y={sy} r={112} mood={t > sameB ? 'happy2' : 'calm'} lx={-0.7} ly={0.6} glow={0} />}
            {t > spr && (
              <g>
                <Act t={t} id="spread" x={gx} y={gy + 6 - (1 - pr(t, spr, spr + 0.3, ei)) * 700 + steps(gp, 4, 9)} gh={300} mood={t > thin + 0.4 ? 'worry' : 'calm'} lx={0.6} ly={0.8} since={spr + 0.3} sh={0} />
                {t > spr + 0.28 && <Knife x={kn[0]} y={kn[1]} a={28 + sn(t, 0.5) * 5} s={0.62} />}
                {t > spr + 0.28 && gp < 0.93 && <path d={`M${kn[0] + 30} ${gy + 2}q${16 + 18 * (1 - gp)} ${-46 * (1 - gp) - 6} ${64 - 20 * gp} 0Z`} fill="url(#dButter)" stroke={INKY} strokeWidth={4} strokeLinejoin="round" />}
                <Poof t={t} a={spr + 0.28} x={gx} y={gy} r={90} n={7} c="#fff2a0" />
              </g>
            )}
            <Thickness x={450 + SL / 2 + 44} y={TY - TH + 2} h={THICK} p={pr(t, wd(7, 'Spread'), wd(7, 'Spread') + 0.35, back)} text="thick" />
            <Thickness x={X + WL / 2 + 44} y={TY - TH - 6} h={th} p={pr(t, thin - 0.1, thin + 0.25, back)} text="thin" c={TEAL} />
          </Table>
          <Card text="midday, in winter" x={440} y={170} s={56} p={popIn(t, L(7) + 0.35) * (1 - pr(t, big, big + 0.2))} a={-3} c="#fff" bg={TEAL} />
          <Pop t={t} a={sl - 0.05} b={sameB} x={600} y={440} s={110} c="#1687c9" edge="#ffffff" r={-6}>
            at a slant
          </Pop>
          <Pop t={t} a={sameB} b={big} x={600} y={420} s={110} c="#f08a00" edge="#ffffff">
            same butter
          </Pop>
          <Pop t={t} a={big} b={wd(7, 'Spread') - 0.05} x={530} y={420} s={104} c="#ef4f3f" edge="#ffffff">
            bigger toast
          </Pop>
          <Pop t={t} a={wd(7, 'Spread')} b={park + 0.3} x={600} y={220} s={130} c="#1687c9" edge="#ffffff">
            spread thin
          </Pop>
        </g>
      )}
      <Iris x={1100} y={640} p={pr(t, park, park + 0.5, ei)}>
        <Park t={t} v={pv}>
          <Layer v={pv}>
            <Ribbon t={t} x={960} y1={1060} alt={WINTER} k={0} w={560} len={1900} o={0.42} ink={0} />
            <Shade id="shiver" x={860} y={1010} gh={690} kx={-1.28} ky={-0.03} o={0.3} />
            <Act t={t} id="shiver" x={860} y={1010} gh={690} mood={pull > 0.4 ? 'worry' : 'calm'} lx={pull > 0.4 ? 0.7 : 0} ly={pull > 0.4 ? -0.2 : 0} a={sn(t, 0.16) * 0.8 * (1 - pull * 0.6)} since={sw} />
            <RollNeck t={t} x={860} y={1010} gh={690} p={pull} />
            {pull < 0.3 && <Breath t={t} x={842} y={494} dir={-1} />}
          </Layer>
          <Pop t={t} a={sw} x={1440} y={330} s={130} c="#f08a00" edge="#ffffff" r={3}>
            sweater!
          </Pop>
        </Park>
      </Iris>
    </g>
  );
};

/* 8  In summer, the northern hemisphere gets longer days, too. In Delhi, June has nearly fourteen hours of daylight. December has about ten. Thicker butter, for longer. */
const HZ = 975;
type ArcT = {rx: number; ry: number};
const JA: ArcT = {rx: 700, ry: 790},
  DA: ArcT = {rx: 520, ry: (790 * WINTER) / 85};
const arcAt = (a: ArcT, q: number): [number, number] => [960 - Math.cos(q * Math.PI) * a.rx, HZ + 8 - Math.sin(q * Math.PI) * a.ry];
const arcPath = (a: ArcT, q: number) => 'M' + [...Array(41)].map((_, i) => arcAt(a, (i / 40) * q).map((n) => n.toFixed(1)).join(' ')).join('L');
const S8: React.FC<T> = ({t}) => {
  const zoom = wd(8, 'longer') - 0.1,
    j14 = wd(8, 'fourteen'),
    dusk = wd(8, 'daylight') + 0.15,
    dec = wd(8, 'December') - 0.3,
    ten = wd(8, 'ten'),
    both = wd(8, 'Thicker') - 0.25,
    lon = wd(8, 'longer', 2) - 0.1;
  const q1 = pr(t, L(8) - 0.2, dusk + 0.25, lin),
    q2 = pr(t, dec + 0.1, both - 0.05, lin),
    winter = pr(t, dec - 0.15, dec + 0.35);
  const v = fly(t, [[L(8) - 0.4, 560, 760, 1.55], [zoom - 0.3, 700, 720, 1.45], [zoom + 0.9, 960, 560, 1.04], [both, 960, 560, 1.04], [LE(8) + 0.8, 960, 580, 1.09]], 0.7);
  const [ax, ay] = arcAt(JA, q1),
    [bx, by] = arcAt(DA, q2),
    wx = mix(330, 1330, pr(t, L(8) - 0.3, dec + 0.3, lin)),
    last = t > both;
  const panel = (x: number, name: string, h: number, say: string, c: string, a: number, sayAt: number) => (
    <g>
      <Card text={name} x={x} y={mix(-160, 96, pr(t, a, a + 0.35, back))} s={58} c="#fff" bg={c} />
      <DayBar x={x} y={mix(-160, 192, pr(t, a + 0.05, a + 0.4, back))} h={h} w={450} />
      <Card text={say} x={x} y={282} s={46} p={popIn(t, sayAt)} />
    </g>
  );
  const band = (a: ArcT, q: number, w: number, o: number) => (
    <g opacity={o}>
      <path d={arcPath(a, q)} stroke={INKY} strokeWidth={w + 12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={arcPath(a, q)} stroke="#ffd93b" strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={arcPath(a, q)} stroke="#fff6b8" strokeWidth={w * 0.3} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${-w * 0.2})`} />
    </g>
  );
  const pb = pr(t, both, both + 0.45),
    pl = pr(t, lon - 0.35, lon + 0.35);
  return (
    <g>
      <Paint />
      <Place id="horizon" v={v} d={1}>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#ffe3c4" opacity={0.3 * winter * (1 - pr(t, both, both + 0.4))} />
        <clipPath id="sky">
          <rect x={-100} y={-60} width={2120} height={HZ + 60} />
        </clipPath>
        <g clipPath="url(#sky)">
          <path d={arcPath(JA, 1)} stroke="#fff" strokeWidth={8} strokeDasharray="4 24" strokeLinecap="round" fill="none" opacity={0.9} />
          {!last && <path d={arcPath(JA, q1)} stroke="#ffd23a" strokeWidth={12} strokeLinecap="round" fill="none" opacity={mix(1, 0.45, winter)} />}
          {winter > 0 && !last && (
            <g opacity={winter}>
              <path d={arcPath(DA, 1)} stroke="#fff" strokeWidth={8} strokeDasharray="4 24" strokeLinecap="round" fill="none" />
              <path d={arcPath(DA, q2)} stroke={TEAL} strokeWidth={12} strokeLinecap="round" fill="none" />
            </g>
          )}
          {last && (
            <g>
              {band(JA, pb, 26, 1)}
              {band(DA, pb, 26 / 1.6, 1)}
              {[0, 1].map((i) => {
                const a = i ? DA : JA,
                  // both suns set off together; the winter one is home first
                  raw = ((t - both) / 1.5) * (i ? 13.97 / 10.3 : 1),
                  [x, y0] = arcAt(a, cl(raw)),
                  y = y0 + cl((raw - 1) * 3) * 170;
                return <Sun key={i} t={t} x={x} y={y} r={i ? 52 : 66} mood={i ? 'worry' : 'laugh'} />;
              })}
            </g>
          )}
          {!last && t < dusk + 0.5 && <Sun t={t} x={ax} y={ay + pr(t, dusk + 0.1, dusk + 0.5, ei) * 130} r={84} mood={q1 > 0.35 && q1 < 0.7 ? 'laugh' : 'happy2'} lx={0.5} ly={0.4} shades={q1 > 0.3 ? pr(q1, 0.3, 0.36, back) : 0} />}
          {!last && winter > 0 && <Sun t={t} x={bx} y={by + (1 - pr(t, dec, dec + 0.35, eo)) * 110} r={66} mood={q2 > 0.62 ? 'worry' : 'calm'} lx={q2 < 0.35 ? 0.4 : Math.sin(((q2 - 0.35) / 0.27) * Math.PI * 2) * -1} ly={0.1} />}
        </g>
        <Flap t={t} x={200 + ((t * 80) % 1700)} y={420 + sn(t, 3) * 30} c="#fff" />
        <Flap t={t + 0.4} x={120 + ((t * 80) % 1700)} y={460 + sn(t, 3, 0.2) * 30} c="#fff" s={0.8} />
      </Place>
      <Layer v={v}>
        {t < dec + 0.4 && (
          <g opacity={1 - pr(t, dec - 0.1, dec + 0.12)}>
            <Shade id="walk" x={wx} y={1052} gh={400} kx={mix(-0.5, 0.5, q1)} ky={-0.08} o={0.22} />
            <Act t={t} id="walk" x={wx} y={1052} gh={400} mood={q1 > 0.7 ? 'happy' : 'calm'} pace={1.5} lx={0.4} ly={0} />
          </g>
        )}
        {t > dec + 0.12 && !last && (
          <g transform={`translate(960 1052) scale(${popIn(t, dec + 0.12)}) translate(-960 -1052)`}>
            <Shade id="shiver" x={960} y={1052} gh={340} kx={mix(-1.6, 1.6, q2)} ky={-0.05} o={0.26 * winter} />
            <Act t={t} id="shiver" x={960} y={1052} gh={340} mood={q2 > 0.62 ? 'shock' : 'calm'} lx={q2 > 0.6 ? 0.5 : -0.3} ly={0} a={sn(t, 0.16) * 0.8} since={dec} />
          </g>
        )}
        {last && (
          <g>
            <g transform={`translate(620 1050) scale(${popIn(t, both + 0.1)})`}>
              <Toast t={t} x={0} y={0} len={SL} butter={[foot(SUMMER), THICK]} sag={0.8} mood="laugh" />
            </g>
            <g transform={`translate(1250 1050) scale(${popIn(t, both + 0.25)})`}>
              <Toast t={t} x={0} y={0} len={WL} butter={[foot(WINTER), thick(WINTER)]} mood="worry" lx={-0.8} seed={2} />
              <Knife x={at('spread', 30, 0, 210, 779, 566)[0]} y={at('spread', 30, 0, 210, 779, 566)[1] - TH - 14 - thick(WINTER)} a={30 + sn(t, 0.5) * 7} s={0.46} />
              <Act t={t} id="spread" x={30} y={-TH - 14 - thick(WINTER)} gh={210} mood="worry" lx={0.6} ly={0.8} a={sn(t, 0.7) * 2} sh={0} />
            </g>
          </g>
        )}
      </Layer>
      {panel(275, 'June', 13.97 * q1, 'nearly 14 hours', CORAL, zoom + 0.5, j14)}
      {panel(1645, 'December', 10.3 * q2, 'about 10 hours', TEAL, dec, ten - 0.25)}
      <Pop t={t} a={zoom} b={wd(8, 'June') + 0.1} x={990} y={436} s={120} c="#ef4f3f" edge="#ffffff">
        longer days
      </Pop>
      <Pop t={t} a={both + 0.2} b={lon - 0.15} x={960} y={480} s={96} c="#f08a00" edge="#ffffff">
        thicker butter
      </Pop>
      {pl > 0 && (
        <Pop t={t} a={lon} x={960} y={480} s={120} c="#ef4f3f" edge="#ffffff">
          for longer!
        </Pop>
      )}
    </g>
  );
};

/* 9  One trip around the Sun is a revolution. A tilted Earth, and one revolution, make a year of seasons. Stand it up straight, and summer and winter would almost vanish. */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const S9: React.FC<T> = ({t}) => {
  const go = wd(9, 'trip') - 0.1,
    rev = wd(9, 'revolution'),
    eq = wd(9, 'tilted') - 0.35,
    plus = wd(9, 'one', 2),
    yr = wd(9, 'year') - 0.15,
    st = wd(9, 'Stand') - 0.35,
    up = wd(9, 'straight') + 0.05,
    split = wd(9, 'summer') - 0.42,
    alm = wd(9, 'almost') - 0.1;
  const EL = 24,
    R = 690,
    cy = 600,
    lap = pr(t, go, rev + 0.55, (q) => q * q * (3 - 2 * q)),
    day = 1 + lap * 365.25 + Math.max(0, t - eq) * 130,
    o = orbit(day, R, EL, 960, cy),
    small = pr(t, eq, eq + 0.55);
  const v = fly(t, [[L(9) - 0.4, 1150, 560, 1.2], [go + 0.7, 960, 555, 1.0], [st + 0.6, 960, 560, 1.02]]);
  const earth = <Earth t={t} x={o.x} y={o.y} r={118 * o.k} el={EL} spin={t * 150} light={o.light} pole={1} poleGlow={0.7} mood="happy2" lx={(960 - o.x) / 800} />;
  const trail = 'M' + [...Array(73)].map((_, i) => orbit(1 + (i / 72) * lap * 365.25, R, EL, 960, cy)).map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('L');
  const sq = Math.sin((EL * Math.PI) / 180);
  const orbitArt = (
    <g>
      <ellipse cx={960} cy={cy} rx={R} ry={R * sq} fill="none" stroke="#fff" strokeWidth={13} opacity=".85" />
      <path d={trail} stroke={INKY} strokeWidth={25} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.85} />
      <path d={trail} stroke="#ffc21f" strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {!o.front && earth}
      <Sun t={t} x={960} y={cy} r={138} mood={lap >= 1 ? 'laugh' : 'happy2'} lx={(o.x - 960) / 700} ly={(o.y - cy) / 400} />
      {o.front && earth}
      {small < 0.6 &&
        MONTHS.map((m, i) => {
          const q = orbit(15 + i * 30.4, R + 140, EL, 960, cy),
            on = lap * 12 > i + 0.4;
          return <Card key={m} text={m} x={q.x + (q.x - 960) * 0.03} y={q.y + (q.front ? 96 : -52)} s={34} p={(on ? 1 + 0.18 * Math.max(0, 1 - Math.abs(lap * 12 - i - 0.6)) : 0.82) * (1 - small * 1.6)} c={on ? '#fff' : INKY} bg={on ? CORAL : '#fffdf5'} />;
        })}
    </g>
  );
  // the wheel of the year: June on the left, December on the right, as on the path
  const wr = 268 * popIn(t, yr, 0.45),
    wa = angleOfDay(day);
  const wedge = (id: string, a: number, px: number, py: number, s: number) => {
    const c = 'w' + id + a,
      g = (d: number) => `${(Math.cos((d * Math.PI) / 180) * wr).toFixed(1)} ${(-Math.sin((d * Math.PI) / 180) * wr).toFixed(1)}`;
    return (
      <g key={c}>
        <clipPath id={c}>
          <path d={`M0 0L${g(a - 45)}A${wr} ${wr} 0 0 0 ${g(a + 45)}Z`} />
        </clipPath>
        <g clipPath={`url(#${c})`}>
          <g transform={`scale(${s * (wr / 268)}) translate(${-px} ${-py})`}>
            <Place id={id} v={{cx: 960, cy: 540, z: 1}} d={0} />
          </g>
        </g>
        <path d={`M0 0L${g(a - 45)}M0 0L${g(a + 45)}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      </g>
    );
  };
  // standing it up
  const lift = pr(t, st + 0.45, up + 0.05, eio),
    tilt = TILT * (1 - lift),
    gr = 290,
    gx = 960,
    gy = 620,
    sv = knock(fly(t, [[st, 960, 560, 1.16], [up, 960, 560, 1.04], [split + 0.5, 960, 560, 1.08]]), t, up + 0.05, 16),
    kx = gx + Math.sin((tilt * Math.PI) / 180) * gr * 1.44,
    ky = gy - Math.cos((tilt * Math.PI) / 180) * gr * 1.44,
    hin = pr(t, st + 0.15, st + 0.45, eo);
  // two halves of the year, turned mild
  const mild = pr(t, alm - 0.1, alm + 0.5),
    meet = pr(t, split + 0.45, alm + 0.35),
    lv = fly(t, [[split, 960, 560, 1.05], [LE(9) + 0.8, 960, 570, 1.12]]),
    flip = (a: string, x: number, bg: string) => {
      const q = cl((t - alm) / 0.4),
        k = Math.abs(Math.cos(q * Math.PI));
      return (
        <g transform={`translate(${x} ${mix(-200, 165, pr(t, split + 0.15, split + 0.5, back))}) scale(1 ${Math.max(0.03, k)})`}>
          <Board x={0} y={0} text={q < 0.5 ? a : 'MILD'} s={1.25} bg={q < 0.5 ? bg : 'url(#dButter)'} c={q < 0.5 ? '#fff' : INKY} />
        </g>
      );
    },
    shake = t > alm + 0.35 ? sn(t, 0.42) * 16 : 0,
    hand: [number, number] = [960, 715 + shake];
  return (
    <g>
      <Paint />
      {t < st + 0.6 && (
        <Space t={t} v={v} seed={6}>
          <g transform={`translate(${mix(0, 860, small)} ${mix(0, 560, small)}) scale(${mix(1, 0.3, small)}) translate(${mix(0, -960, small)} ${mix(0, -cy, small)})`}>
            <Layer v={{...v, cx: mix(v.cx, 960, small), cy: mix(v.cy, 540, small), z: mix(v.z, 1, small)}}>{orbitArt}</Layer>
          </g>
          <Pop t={t} a={rev - 0.05} b={eq + 0.05} x={960} y={92} s={96} c="#ef4f3f" edge="#ffffff">
            one revolution = one year
          </Pop>
          {small > 0 && (
            <g>
              <Earth t={t} x={310} y={560} r={150 * popIn(t, eq + 0.25)} spin={t * 40} light={[1, 0, 0.3]} dark={0.5} pole={1} poleGlow={0.8} mood="happy2" lx={0.6} />
              <Card text="tilt" x={310} y={850} s={66} p={popIn(t, eq + 0.35)} />
              <Txt x={560} y={612} s={150 * popIn(t, plus - 0.25)} c="#ffffff">
                +
              </Txt>
              <Card text="one revolution" x={860} y={850} s={56} p={popIn(t, plus)} />
              <Txt x={1150} y={612} s={150 * popIn(t, yr - 0.25)} c="#ffffff">
                =
              </Txt>
              <g opacity={pr(t, eq + 0.4, eq + 0.7) * (1 - pr(t, yr, yr + 0.2))} transform="translate(1575 550)">
                <circle r={250} fill="#fff" fillOpacity=".25" stroke="#fff" strokeWidth={12} strokeDasharray="38 26" strokeDashoffset={t * -40} strokeLinecap="round" />
                <Txt x={0} y={84} s={230 + sn(t, 1.3) * 12} c="#ffffff">
                  ?
                </Txt>
              </g>
              {wr > 1 && (
                <g transform="translate(1575 550)">
                  <circle r={wr + 26} fill="#fff" opacity=".8" />
                  {wedge('terrace', 180, 640, 640, 0.62)}
                  {wedge('horizon', 90, 960, 1190, 0.6)}
                  {wedge('winterpark', 0, 1180, 640, 0.6)}
                  {wedge('horizon', 270, 620, 570, 0.55)}
                  <circle r={wr} fill="none" stroke={INKY} strokeWidth={8} />
                  <circle r={46} fill="url(#cSun)" stroke="#d9730d" strokeWidth={5} />
                  <Earth t={t} x={Math.cos(wa) * (wr + 14)} y={-Math.sin(wa) * (wr + 14)} r={46} spin={t * 150} light={[-Math.cos(wa), -Math.sin(wa), 0.15]} pole={1} />
                  <Card text="summer" x={-140} y={24} s={38} p={popIn(t, yr + 0.35)} c="#fff" bg={CORAL} />
                  <Card text="winter" x={148} y={24} s={38} p={popIn(t, yr + 0.45)} c="#fff" bg={TEAL} />
                </g>
              )}
              <Card text="a year of seasons" x={1575} y={922} s={56} p={popIn(t, wd(9, 'seasons') - 0.15)} />
              <Pop t={t} a={eq + 0.3} x={960} y={130} s={96} c="#ef4f3f" edge="#ffffff">
                why we have seasons
              </Pop>
            </g>
          )}
          <Scale x={250} y={1030} />
        </Space>
      )}
      <Iris x={320} y={560} p={pr(t, st, st + 0.5, ei)}>
        <Space t={t} v={sv} seed={2}>
          <Layer v={sv}>
            <Protractor x={gx} y={gy} r={505} v={tilt} p={1} />
            <Earth t={t} x={gx} y={gy} r={gr} tilt={tilt} spin={t * 60} light={[1, 0, 0.35]} dark={0.5} pole={1} poleGlow={1} mood={t > up ? 'shock' : 'worry'} lx={t > up ? 0 : 0.4} ly={t > up ? 0 : -0.8} />
            <Glove x={mix(1500, kx, hin)} y={ky - 260 * (1 - hin)} a={10 - 8 * lift} s={0.8} />
            {t > up && t < up + 0.8 && <Sparks t={t} n={10} x={gx - 170} y={gy - 560} w={340} h={240} r={34} c="#fff" />}
          </Layer>
          <Card text={`tilt ${tilt.toFixed(1)}°`} x={1530} y={440} s={68} p={popIn(t, st + 0.4)} a={3} />
          <Pop t={t} a={up} b={split + 0.4} x={330} y={500} s={110} c="#ef4f3f" edge="#ffffff">
            what if
          </Pop>
          <Pop t={t} a={up + 0.15} b={split + 0.4} x={330} y={640} s={110} c="#ef4f3f" edge="#ffffff">
            no tilt?
          </Pop>
        </Space>
        <Iris x={960} y={560} p={pr(t, split, split + 0.5, ei)}>
          <Split
            p={1}
            left={
              <Roof t={t} v={lv} heat={1 - mild} sunX={815}>
                <rect width={1920} height={1080} fill="#fff1d6" opacity={0.48 * mild} />
              </Roof>
            }
            right={
              <Park t={t} v={lv}>
                <rect width={1920} height={1080} fill="#fff1d6" opacity={0.48 * mild} />
              </Park>
            }
            over={
              <g>
                {flip('SUMMER', 460, 'url(#dCoral)')}
                {flip('WINTER', 1450, 'url(#dTeal)')}
                {/* two sellers with nothing left to sell */}
                <ConeGuy t={t} x={mix(-160, 735, meet)} y={925 + steps(meet, 6, 24)} s={1.25} mood={t > alm + 0.35 ? 'worry' : 'happy2'} lx={0.9} hand={meet < 1 ? [100, -120] : [(hand[0] - 735) / 1.25, (hand[1] - 925) / 1.25]} />
                <Soup t={t} x={mix(2080, 1215, meet)} y={925 + steps(meet, 6, 24)} s={1.25} mood={t > alm + 0.35 ? 'worry' : 'happy2'} lx={-0.9} hand={meet < 1 ? [-150, -110] : [(hand[0] - 1215) / 1.25, (hand[1] - 925) / 1.25]} />
                <Earth t={t} x={960} y={410} r={118 * popIn(t, split + 0.35)} tilt={0} spin={t * 60} light={[1, 0, 0.3]} dark={0.4} pole={1} mood="calm" />
              </g>
            }
          />
          <Pop t={t} a={alm + 0.15} x={960} y={1010} s={104} c="#ef4f3f" edge="#ffffff">
            almost no seasons
          </Pop>
        </Iris>
      </Iris>
    </g>
  );
};
const angleOfDay = (d: number) => ((d + 10) / 365.25) * Math.PI * 2;

/* 10  When your ice cream melts in May, be patient. By January, you will be four million kilometres closer to the Sun. Bring a sweater. */
const S10: React.FC<T> = ({t}) => {
  const may = wd(10, 'May'),
    pat = wd(10, 'be') - 0.2,
    t1 = pat + 0.85,
    t2 = wd(10, 'January') + 0.12,
    fourA = wd(10, 'will') - 0.25,
    num = wd(10, 'four'),
    clo = wd(10, 'closer') + 0.1,
    park = wd(10, 'Bring') - 0.38,
    sw = wd(10, 'sweater') - 0.05,
    count = sw + 0.75;
  const [hx, hy] = at('melt', BX, BY, BH, 64, 410);
  const av = fly(t, [[L(10) - 0.4, 800, 470, 1.34], [may, 760, 460, 1.55], [pat + 0.4, 760, 460, 1.6]]);
  const melt = pr(t, wd(10, 'cream'), pat + 0.3, lin);
  // walking through the months
  const roll = (t - pat) * 620,
    wv = fly(t, [[pat, 900, 600, 1.12], [t1, 960, 570, 1.04], [fourA + 0.5, 980, 570, 1.08]]),
    m = cl((t - pat - 0.35) / (t2 - pat - 0.2)) * 8,
    mi = Math.floor(m),
    walkX = mix(760, 940, pr(t, pat, fourA, lin)),
    wh = at('walk', walkX, 1016, 660, 520, 700),
    wbob = Math.abs(Math.sin(t * 1.9 * Math.PI)) * 4;
  // riding the Earth
  const zip = pr(t, num - 0.1, clo, eio),
    val = mix(151.2, 147.1, zip),
    ex = mix(1470, 1330, zip),
    ez = fly(t, [[fourA, 1000, 560, 1.12], [fourA + 0.6, 960, 560, 1.03], [park + 0.4, 930, 560, 1.07]]),
    eg = 185,
    ey = 690,
    rh = at('melt', ex - 14, ey - eg + 6, 240, 64, 410);
  // together
  const PX = 560,
    PG = 700,
    pv = fly(t, [[park, 900, 560, 1.16], [park + 0.7, 900, 565, 1.06], [count, 850, 560, 1.08], [count + 2.4, 800, 520, 1.2]]),
    ph = at('melt', PX, 1012, PG, 64, 410),
    palm = at('cosy', 1240, 1012, PG, 92, 372),
    secs = t < count ? 11 * pr(t, park + 0.5, count - 0.1, lin) : 11 + (t - count) / 0.62,
    offer = pr(t, sw - 0.1, sw + 0.35, back);
  return (
    <g>
      <Paint />
      {t < pat + 0.6 && (
        <g>
          <Place id="terrace_blur" v={av} d={0.8}>
            <Sun t={t} x={1200} y={230} r={80} mood="sly" shades={1} />
          </Place>
          <Motes t={t} n={24} c="#ffffff" o={0.8} r={5} />
          <Layer v={av}>
            <Cone t={t} x={hx} y={hy} s={1.05} a={-4 + sn(t, 2.6) * 2} melt={melt} mood={melt > 0.45 ? 'shock' : melt > 0.1 ? 'worry' : 'happy2'} lx={0.6} ly={melt > 0.3 ? 0.7 : 0} />
            <Act t={t} id="melt" x={BX} y={BY} gh={BH} mood={melt > 0.2 ? 'worry' : 'happy2'} lx={-0.8} ly={0.3} a={sn(t, 2.9) * 0.8} sh={0} />
            <Sweat t={t} x={BX + 92} y={BY - 610} s={1.1} />
            <Sweat t={t} x={BX - 62} y={BY - 590} s={0.9} seed={0.5} />
          </Layer>
          <Page t={t} x={1560} y={mix(-260, 670, pr(t, may - 0.35, may, back))} text="MAY" s={1.7} a={sn(t, 2) * 2} />
        </g>
      )}
      {t > pat && t < fourA + 0.6 && (
        <Iris x={960} y={600} p={pr(t, pat, pat + 0.45, ei)}>
          <Whip
            t={t}
            a={t2 - 0.1}
            d={0.4}
            from={
              <Whip
                t={t}
                a={t1 - 0.1}
                d={0.4}
                from={<Roll id="terrace_blur" x={roll} v={wv} d={0.6} />}
                to={
                  <g>
                    <Roll id="sunbeams" x={roll * 0.8} v={wv} d={0.8} />
                  </g>
                }
              />
            }
            to={
              <g>
                <Roll id="winterpark" x={roll * 0.7 - 620} v={wv} d={0.9} />
                <Low />
              </g>
            }
          />
          <Layer v={wv} d={1}>
            {/* posts with the names of the months go by */}
            {MONTHS.slice(4).concat(['Jan']).map((n, i) => {
              const x = 1080 + i * 700 - m * 700;
              return x < -300 || x > 2300 ? null : (
                <g key={n} transform={`translate(${x} 1030)`}>
                  <path d="M0 0V-300" stroke={INKY} strokeWidth={24} strokeLinecap="round" />
                  <path d="M0 0V-300" stroke="#d99a55" strokeWidth={13} strokeLinecap="round" />
                  <Board x={0} y={-330} text={n.toUpperCase()} s={0.95} bg={i < 3 ? 'url(#dCoral)' : i < 6 ? 'url(#dButter)' : 'url(#dTeal)'} c={i >= 3 && i < 6 ? INKY : '#fff'} />
                </g>
              );
            })}
            <Cone t={t} x={wh[0] - 4} y={wh[1] - wbob + 14} s={0.92} a={12} melt={cl(0.7 - (t - pat) * 0.35)} mood={t > t2 ? 'happy2' : 'calm'} lx={0.6} />
            <Act t={t} id="walk" x={walkX} y={1016} gh={660} mood={t > t2 + 0.3 ? 'shock' : 'happy'} pace={1.9} />
          </Layer>
          <Pop t={t} a={pat + 0.25} b={t2} x={960} y={150} s={120} c="#ef4f3f" edge="#ffffff">
            be patient
          </Pop>
          <Page t={t} x={1610} y={230} text={(MONTHS[(4 + mi) % 12] || 'Jan').toUpperCase()} s={1.35} turn={m >= 8 ? 1 : Math.max(0.08, Math.abs(Math.cos((m - mi - 0.5) * Math.PI) ** 0.4) || 0.08)} c={mi >= 7 ? TEAL : CORAL} a={2} />
        </Iris>
      )}
      <Iris x={960} y={560} p={pr(t, fourA, fourA + 0.45, ei)}>
        {t < park + 0.6 && (
          <Space t={t} v={ez} seed={4}>
            <Layer v={ez}>
              <Tape t={t} a={[620, ey]} b={[ex - eg - 6, ey]} w={46} box={0} run={-zip * 900} />
              <Sun t={t} x={400} y={ey - 90} r={mix(232, 239, zip)} mood="happy2" lx={0.9} />
              {zip > 0 && zip < 1 && [0, 1, 2, 3, 4].map((i) => <rect key={i} x={ex + 210 + rnd(i) * 60} y={ey - 150 + i * 70} width={90 + 80 * rnd(i * 3)} height={9} rx={5} fill="#fff" opacity={Math.sin(zip * Math.PI)} />)}
              <Earth t={t} x={ex} y={ey} r={eg} spin={t * 26} light={[-1, 0.1, 0.2]} dark={0.5} mood={zip > 0.1 ? 'laugh' : 'happy2'} lx={-0.8} arms={[[-128, -34], [122, 40]]} />
              <Cone t={t} x={rh[0]} y={rh[1]} s={0.41} mood="happy2" />
              <Act t={t} id="melt" x={ex - 14} y={ey - eg + 6} gh={240} mood={zip > 0.1 ? 'shock' : 'calm'} lx={-0.6} a={-zip * (1 - zip) * 12} sh={0} />
            </Layer>
            <Card text={`${Math.round(val)} million km`} x={870} y={530} s={56} p={popIn(t, fourA + 0.3)} />
            <Pop t={t} a={num} x={960} y={96} s={108} c="#ef4f3f" edge="#ffffff">
              4 million km closer!
            </Pop>
            <Gauge t={t} x={960} y={985} v={val} w={760} p={popIn(t, fourA + 0.25)} />
            <Scale x={1700} y={1030} />
          </Space>
        )}
        <Iris x={960} y={560} p={pr(t, park, park + 0.5, ei)}>
          <Park t={t} v={pv}>
            <Layer v={pv}>
              <Shade id="melt" x={PX} y={1012} gh={PG} kx={-1.2} ky={-0.03} o={0.24} />
              <Shade id="cosy" x={1240} y={1012} gh={PG} kx={-1.2} ky={-0.03} o={0.24} />
              <g transform={`translate(${ph[0]} ${ph[1]})`}>
                <Cone t={t} x={0} y={0} s={1.05} a={-4 + sn(t, 0.17) * 1.2} mood={t > count ? 'laugh' : 'happy2'} lx={0.5} />
                <g transform="translate(-14 -196) rotate(-8) scale(.62)">
                  <Hat kind="wool" />
                </g>
              </g>
              <Act t={t} id="melt" x={PX} y={1012} gh={PG} mood={t > count + 0.4 ? 'worry' : 'shock'} lx={t > count ? -0.8 : 0.9} ly={t > count ? -0.2 : 0} a={sn(t, 0.16) * 0.9} since={park + 0.2} />
              <Breath t={t} x={PX + 92} y={448} dir={1} />
              <Folded t={t} x={palm[0] - 20} y={palm[1] - 2 + (1 - offer) * -500} s={0.78} a={sn(t, 2.2) * 2} />
              <Act t={t} id="cosy" x={1240} y={1012} gh={PG} mood={t > sw ? 'happy2' : 'sly'} lx={-0.9} ly={0} since={sw} />
              <Stopwatch t={t} x={850} y={300} r={138} v={secs} c={TEAL} p={popIn(t, park + 0.45)} a={sn(t, 1.4) * 3} />
            </Layer>
            <Card text="still not melting" x={1500} y={190} s={60} p={popIn(t, count + 0.5) * (1 - pr(t, LE(10) + 1.8, LE(10) + 2.05))} a={3} />
          </Park>
        </Iris>
      </Iris>
      <Recap
        t={t}
        a={LE(10) + 2.1}
        rows={[
          'Summer is not about distance.',
          'The axis always leans the same way.',
          'In June, our half leans towards the Sun.',
          'Straighter light on less ground means more heat.',
          'Tilt + one revolution = a year of seasons.',
        ]}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd23a', 700, 420]},
  {C: S2, from: ['#ffffff', 1200, 560]},
  {C: S3, from: ['#ffc21f', 620, 480]},
  {C: S4, from: ['#ffffff', 960, 500]},
  {C: S5, from: ['#ffd23a', 960, 600]},
  {C: S6, from: ['#fff3b8', 900, 600]},
  {C: S7, from: ['#ffe04e', 960, 760]},
  {C: S8, from: ['#bfe9ff', 860, 420]},
  {C: S9, from: ['#ffd23a', 960, 600]},
  {C: S10, from: ['#ffffff', 960, 560]},
];
