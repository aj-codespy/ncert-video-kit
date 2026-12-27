// "What Can You Do When the New Phone Is a Brick?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Coin, GOLD, Glow, L, LE, Motes, Place, Point, Pop, Rays, Recap, Sparks, Tag, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene} from '@kit';
import {
  Badge, Bag, Balloon, Battery, Behind, Bill, Bits, Brick, Cake, Carton, Clock, Cushion, Digits, Dust, Fan, Fig, Form, Gown, Hand, Heart, House, INKY, Lamp, Laptop, Law, Leaf, Letter, Lid, Notes, Paint, Phone, Plane, Potato, RIGHTS, Receiver, Relatives, Right6, Say, Scales, Set, Sheet, Shots, Sign, Telephone, Tick, Tin, Tower, Twinkle, Wind, at, lin, popIn,
} from './cast';

type T = {t: number};
const O = {stroke: INKY, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const TABLE = 985; // back edge of the low table at home
const hop = (t: number, per: number, h: number) => Math.abs(Math.sin((t / per) * Math.PI)) * h;

/* 0  He opens a beautiful new phone box. Inside it is a brick. */
const S0: React.FC<T> = ({t}) => {
  const lift = wd(0, 'opens') - 0.1,
    box = wd(0, 'box'),
    inn = wd(0, 'Inside') - 0.2,
    br = wd(0, 'brick');
  const up = pr(t, lift, lift + 0.8),
    Y = mix(1408, 1170, up);
  const v = fly(t, [[0, 960, 830, 1.8], [lift, 960, 680, 1.32], [box + 0.2, 930, 640, 1.2], [inn + 0.5, 960, 900, 2.6]]);
  const w = fly(t, [[inn, 960, 300, 1.7], [br - 0.35, 960, 620, 1.12], [br + 0.35, 960, 760, 1.55], [LE(0) + 1, 960, 800, 1.75]]);
  const open = pr(t, br - 0.75, br - 0.05);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s0"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="home" v={v}>
                <Behind id="0" y={TABLE}>
                  <Fig t={t} id="manopen" x={834} y={Y} gh={900} feel="happy" lx={0.4} ly={0.9} held={<Lid x={470} y={596} w={440} />} />
                </Behind>
                <Carton t={t} x={960} y={1010} w={330} open={pr(t, box - 0.35, box + 0.5)} glow={pr(t, box - 0.5, box + 0.4)} />
                <Sparks t={t} n={9} x={780} y={700} w={360} h={230} r={20} c="#fff3b0" />
              </Set>
            ),
          },
          {
            a: inn,
            k: 'iris',
            x: 960,
            y: 700,
            el: () => (
              <Set id="inbox" v={w}>
                <Glow x={960} y={840} r={520} c="#fff6c8" o={0.7} />
                <ellipse cx={972} cy={986} rx={280} ry={26} fill="#26324a" opacity={0.2} />
                <Brick t={t} x={955} y={875} w={440} ribbon shut={1 - pr(t, br + 0.15, br + 0.5)} />
                {[-1, 1].map((d) => (
                  <g key={d} transform={`translate(${960 + d * open * 640} ${1010 + open * 70}) rotate(${d * open * 34})`}>
                    <path d={`M${-d * 30} 40Q${-d * 60} -190 ${-d * 10} -300Q${d * 120} -260 ${d * 190} -290Q${d * 300} -200 ${d * 330} 40Z`} fill={d < 0 ? '#ffffff' : '#edf4fb'} {...O} strokeWidth={5} />
                    <path d={`M${d * 60} -250L${d * 110} -90L${d * 70} 20M${d * 210} -230L${d * 190} -60`} fill="none" stroke="#a9bacb" strokeWidth={5} />
                  </g>
                ))}
                <Dust t={t} a={br - 0.1} x={960} y={985} r={420} />
              </Set>
            ),
          },
        ]}
      />
      <Motes t={t} n={22} c="#ffffff" o={0.5} r={4} />
    </g>
  );
};

/* 1  It did feel heavy in the shop. Quality, he thought. He looks for the button. Where is the button? */
const S1: React.FC<T> = ({t}) => {
  const hv = wd(1, 'heavy'),
    q = wd(1, 'Quality'),
    he = wd(1, 'He', 2) - 0.1,
    but = wd(1, 'button'),
    wh = wd(1, 'Where') - 0.05,
    b2 = wd(1, 'button', 2);
  const long = pr(t, hv - 0.1, hv + 0.5, back);
  const spin = 180 * pr(t, he + 0.25, he + 0.6) + 180 * pr(t, but - 0.1, but + 0.25);
  const fx = kf(t, [[wh - 0.3, 520], [wh + 0.5, 1180], [wh + 0.8, 1120], [b2 + 0.1, 560], [b2 + 0.8, 1240]]);
  const v1 = fly(t, [[L(1) - 0.4, 960, 600, 1.06], [q, 960, 610, 1.1], [he, 900, 560, 1.22]]);
  const v2 = fly(t, [[he, 940, 640, 1.38], [but, 930, 600, 1.55], [wh, 940, 590, 1.62]]);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s1"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Set id="shop_blur" v={v1}>
                  <Fig t={t} id="shopgift" x={1270} y={1130} gh={900} feel="happy" lx={-0.8} />
                  <Fig
                    t={t}
                    id="manopen"
                    x={720}
                    y={1130}
                    gh={900}
                    feel={t > q - 0.1 ? 'proud' : t > hv ? 'shock' : 'calm'}
                    lx={t > q ? 0.8 : 0.5}
                    ly={t > hv && t < q ? 1 : 0}
                    a={t > q ? hop(t, 0.5, 1.6) : long * 3}
                    held={<Bag x={486} y={560} w={230} long={long} />}
                  />
                </Set>
                <path d="M0 0H1920V1080H0ZM960 60C420 60 110 230 110 540S420 1020 960 1020S1810 850 1810 540S1500 60 960 60Z" fillRule="evenodd" fill="#fff" opacity={0.88} />
                <path d="M960 60C420 60 110 230 110 540S420 1020 960 1020S1810 850 1810 540S1500 60 960 60Z" fill="none" stroke="#c3a9f2" strokeWidth={12} strokeDasharray="4 34" strokeLinecap="round" strokeDashoffset={t * 40} />
                <Pop t={t} a={q} b={he} x={985} y={150} s={82} c={GOLD}>
                  Quality!
                </Pop>
              </g>
            ),
          },
          {
            a: he,
            k: 'push',
            el: () => (
              <Set id="home" v={v2}>
                <Behind id="1" y={TABLE}>
                  <Fig t={t} id="manopen" x={834} y={1180} gh={900} feel="think" lx={0.5} ly={0.9} held={<Brick t={t} x={478} y={578} w={236} a={spin} lx={-0.4} ly={-0.5} />} />
                </Behind>
                <Carton t={t} x={1210} y={1022} w={260} open={1} />
                <Lid x={690} y={1022} w={250} />
              </Set>
            ),
          },
          {
            a: wh,
            k: 'cut',
            el: () => (
              <g>
                <Place id="home_blur" v={fly(t, [[wh, 960, 640, 1.5], [LE(1) + 0.6, 1000, 640, 1.65]])} />
                <path d="M-40 800H1960V1120H-40Z" fill="url(#pWood)" {...O} strokeWidth={7} />
                <path d="M0 880H700M900 940H1920M200 1010H1300" stroke="#c99e64" strokeWidth={5} opacity={0.6} />
                <ellipse cx={985} cy={872} rx={520} ry={30} fill="#26324a" opacity={0.25} />
                <Brick t={t} x={940} y={640 + sn(t, 3) * 3} w={860} lx={cl((fx - 920) / 260, -1, 1)} ly={0.6} seed={2.3} />
                {[...Array(26)].map((_, i) => {
                  const p = (t * 1.5 + rnd(i)) % 1;
                  return <circle key={i} cx={fx + 10 + (rnd(i * 3) - 0.5) * 90} cy={760 + p * p * 130} r={3 + 4 * rnd(i * 5)} fill="#dd7a5e" opacity={1 - p * 0.6} />;
                })}
                <Hand x={fx} y={742} s={1.15} a={6} />
                <Pop t={t} a={b2 - 0.1} x={960} y={170} s={96} c="#ffffff">
                  button?
                </Pop>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 2  At six o'clock his grandmother turns eighty, and he has promised the family photo. On his new phone. Everybody has heard. */
const BUB: [number, number, number][] = [[250, 250, -4], [700, 150, 3], [1190, 165, -3], [1660, 250, 4], [300, 500, 3], [1620, 510, -4], [240, 760, -3], [690, 640, 4], [1220, 650, -4], [1690, 780, 3], [560, 900, -3], [1010, 860, 2], [1430, 940, 3]];
const S2: React.FC<T> = ({t}) => {
  const e8 = wd(2, 'eighty') - 0.15,
    pro = wd(2, 'and') + 0.35,
    pho = wd(2, 'photo'),
    nw = wd(2, 'phone'),
    ev = wd(2, 'Everybody');
  const v1 = fly(t, [[L(2) - 0.4, 960, 620, 1.3], [e8, 960, 560, 1.12], [pro + 0.5, 960, 540, 1.2]]);
  const v2 = fly(t, [[pro, 860, 660, 1.18], [pho, 830, 640, 1.3], [nw, 860, 660, 1.28], [ev, 762, 500, 1.5], [LE(2) + 0.6, 762, 470, 1.8]]);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s2"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="party" v={v1}>
                <Clock x={480} y={mix(-80, 300, popIn(t, wd(2, 'six') - 0.35, 0.5))} r={86} h={6} />
                <Balloon t={t} x={1180} y={mix(1500, 330, pr(t, e8, e8 + 0.7, eo))} s={0.95} seed={0.1}>
                  8
                </Balloon>
                <Balloon t={t} x={1370} y={mix(1560, 340, pr(t, e8 + 0.12, e8 + 0.85, eo))} s={0.95} seed={0.5}>
                  0
                </Balloon>
                <Behind id="2" y={800}>
                  <Fig t={t} id="granhold" x={860} y={1240} gh={880} feel={t > e8 ? 'happy' : 'calm'} lx={t > e8 ? 0.7 : 0} ly={t > e8 ? -0.6 : 0} />
                </Behind>
                <Cake t={t} x={1180} y={836} s={0.9} />
                <Bits t={t} a={e8 + 0.2} />
              </Set>
            ),
          },
          {
            a: pro,
            k: 'push',
            el: () => (
              <Set id="home" v={v2}>
                <Clock x={1130} y={330} r={78} h={4 + pr(t, pro, LE(2), lin) * 0.1} />
                <Behind id="2b" y={TABLE}>
                  <Fig
                    t={t}
                    id="manphoto"
                    x={762}
                    y={1180}
                    gh={900}
                    feel={t > ev + 1 ? 'worry' : t > ev ? 'shock' : 'happy'}
                    lx={t > ev ? sn(t, 1.1) : t > nw - 0.2 ? 0.7 : 0}
                    ly={t > ev ? sn(t, 1.7) * 0.6 : t > nw - 0.2 ? 0.9 : 0.5}
                    held={
                      t < ev ? (
                        <g opacity={0.5 + 0.5 * Math.abs(sn(t, 1.2))}>
                          <rect x={186} y={286} width={162} height={86} rx={12} fill="#ffffff" fillOpacity={0.4} stroke="#fff" strokeWidth={5} strokeDasharray="15 10" />
                          {t > pho - 0.1 && t < pho + 0.18 && <Glow x={267} y={330} r={190} c="#ffffff" />}
                        </g>
                      ) : undefined
                    }
                  />
                </Behind>
                <Brick t={t} x={1010} y={1000} w={190} lx={-0.8} ly={-1} />
              </Set>
            ),
          },
        ]}
      />
      {BUB.map(([x, y, a], i) => {
        const p = popIn(t, ev + i * 0.13 - 0.05);
        if (p <= 0) return null;
        return (
          <g key={i} transform={`translate(${x} ${y + sn(t, 2.8, i * 0.3) * 6}) rotate(${a}) scale(${p})`}>
            <path d={x < 960 ? 'M90 40L190 118L130 30Z' : 'M-90 40L-190 118L-130 30Z'} fill="#fff" {...O} strokeWidth={6} />
            <rect x={-205} y={-84} width={410} height={168} rx={40} fill={['#fff', '#e3f2fd', '#f0e8fd', '#fff6d8'][i % 4]} {...O} strokeWidth={6} />
            {i === 11 ? (
              <g>
                <Txt x={0} y={-10} s={40} c={INKY}>
                  Thank you for
                </Txt>
                <Txt x={0} y={42} s={40} c={INKY}>
                  the lovely photo!
                </Txt>
              </g>
            ) : (
              <g>
                <Phone t={t} x={-92} y={0} w={58} a={-8} c={['#8fc9f2', '#ffe08a', '#c3a9f2'][i % 3]} />
                <Heart x={18} y={4} s={3.2 + 0.3 * sn(t, 0.9, i * 0.2)} />
                <Heart x={116} y={2} s={2.4 + 0.3 * sn(t, 0.9, i * 0.2 + 0.4)} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* 3  So he runs back to the shop. The shopkeeper points at a sign. ... Very strong body. The battery will never run out. */
const S3: React.FC<T> = ({t}) => {
  const run = wd(3, 'runs'),
    shop = wd(3, 'The', 2) - 0.15,
    sg = wd(3, 'sign') - 0.25,
    lk = wd(3, 'look') - 0.25,
    st = wd(3, 'strong'),
    bat = wd(3, 'battery');
  const mx = kf(t, [[L(3) - 0.4, -120], [run + 0.5, 620], [shop + 0.4, 1000]], lin),
    tired = pr(t, run + 0.4, shop);
  const v1 = fly(t, [[L(3) - 0.4, 700, 680, 1.35], [shop + 0.3, 980, 700, 1.5]]);
  const swing = t < sg ? 0 : 5 * Math.cos((t - sg - 0.32) * 6.5) * Math.exp(-(t - sg) * 1.6);
  const v2 = knock(fly(t, [[shop, 1240, 420, 1.75], [sg - 0.1, 1100, 420, 1.45], [sg + 0.6, 900, 430, 1.22], [wd(3, 'taken'), 900, 420, 1.32], [lk, 900, 430, 1.3]]), t, sg + 0.18, 9);
  const v3 = knock(knock(fly(t, [[lk, 920, 580, 1.5], [st, 940, 590, 1.62], [bat, 920, 570, 1.5], [LE(3) + 0.6, 920, 570, 1.42]]), t, st, 8, 0.25), t, st + 0.3, 8, 0.25);
  const kn = Math.max(0, Math.sin(cl((t - st + 0.1) / 0.6) * Math.PI * 2)) + Math.max(0, -Math.sin(cl((t - st + 0.1) / 0.6) * Math.PI * 2));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s3"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="street" v={v1}>
                <Fan t={t} x={840} y={678} s={0.62} />
                <Wind t={t} x={900} y={570} l={170} h={70} />
                <Fig t={t} id="manrun" x={mx} y={1040 - hop(t, mix(0.26, 0.4, tired), mix(34, 8, tired))} gh={600} a={mix(3, 9, tired)} feel="worry" lx={0.9} under={<Brick t={t} x={250} y={mix(500, 640, tired)} w={300} a={mix(-6, 14, tired)} />} />
                {[...Array(3)].map((_, i) => (
                  <Dust key={i} t={t} a={run + i * 0.42} x={kf(run + i * 0.42, [[L(3) - 0.4, -120], [run + 0.5, 620], [shop + 0.4, 1000]], lin) - 110} y={1036} r={90} seed={i} />
                ))}
              </Set>
            ),
          },
          {
            a: shop,
            k: 'push',
            el: () => (
              <Set id="shop" v={v2}>
                <Sign t={t} x={690} y={mix(-330, 330, pr(t, sg - 0.12, sg + 0.28, back))} w={620} a={swing} chain={300} />
                <Behind id="3" y={732}>
                  <Fig t={t} id="shopsign" x={1290} y={1150} gh={880} feel="proud" lx={-0.9} ly={-0.5} talk={t > wd(3, 'Goods') && t < LE(3) && t < wd(3, 'back', 2) + 0.4} />
                </Behind>
                <Fig t={t} id="manask" flip x={300} y={1120} gh={780} feel="shock" lx={0.7} ly={-0.8} held={<Brick t={t} x={70} y={548} w={190} lx={-0.6} ly={-0.8} />} />
              </Set>
            ),
          },
          {
            a: lk,
            k: 'left',
            el: () => (
              <Set id="shop" v={v3}>
                <Behind id="3b" y={732}>
                  <Fig t={t} id="shopgift" x={1212 - kn * 6} y={1150 + kn * 34} gh={880} feel={t > bat ? 'happy' : 'proud'} lx={-0.8} ly={0.5} talk={t > wd(3, 'Very') && t < wd(3, 'out') + 0.3} />
                </Behind>
                <Cushion x={900} y={742} w={360} />
                <Brick t={t} x={890} y={668} w={230} lx={t > bat ? 0 : t > st - 0.1 ? 0.9 : -0.7} ly={t > bat ? -1 : 0} a={kn * -2} seed={1.4} />
                {kn > 0.6 && t < st + 0.6 && <path d="M1046 548l18 -34M1080 570l36 -20M1006 540l-4 -38" {...O} strokeWidth={8} />}
                <Battery t={t} a={bat - 0.1} x={895} y={500} s={0.95} />
                <Fig t={t} id="manask" flip x={470} y={1130} gh={800} feel="worry" lx={0.8} ly={0.2} />
              </Set>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 4  He has paid, so he thinks it is his problem now. Would you? He even buys it a cover. */
const S4: React.FC<T> = ({t}) => {
  const paid = wd(4, 'paid'),
    prob = wd(4, 'problem'),
    you = wd(4, 'you'),
    home = wd(4, 'He') + 0,
    even = wd(4, 'even') - 0.3,
    cov = wd(4, 'cover');
  const tilt = pr(t, prob + 0.02, prob + 0.5, back),
    by = mix(-900, -70, pr(t, prob - 0.35, prob + 0.05, ei));
  const v1 = knock(fly(t, [[home - 0.4, 1420, 560, 1.75], [prob - 0.4, 1330, 560, 1.5], [prob + 0.35, 960, 530, 1.03], [you, 1000, 520, 1.1], [even, 1040, 500, 1.18]]), t, prob + 0.04, 18);
  const v2 = fly(t, [[even, 900, 680, 1.18], [cov - 0.2, 900, 690, 1.22], [LE(4) + 0.6, 920, 690, 1.3]]);
  const c = kf(t, [[cov - 0.45, 0], [cov - 0.05, 0.62], [cov + 0.12, 1.12], [cov + 0.26, 0.95], [cov + 0.38, 1]]);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s4"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="balance" v={v1}>
                <Clouds t={t} y={200} c="#ffffff" o={0.5} />
                <Scales
                  t={t}
                  x={960}
                  y={985}
                  s={1.12}
                  tilt={tilt}
                  left={
                    <g>
                      <Brick t={t} x={0} y={by} w={250} lx={0.9} ly={-0.8} />
                      <Dust t={t} a={prob + 0.04} x={0} y={-10} r={230} />
                    </g>
                  }
                  right={
                    <g>
                      <Fig t={t} id="mansink" x={0} y={6 - 60 * Math.sin(pr(t, prob + 0.05, prob + 0.6, lin) * Math.PI)} gh={296} feel={t > prob + 0.05 && t < prob + 0.7 ? 'shock' : 'worry'} lx={t > you - 0.3 ? 0 : -0.8} ly={t > prob ? 0.6 : 0} />
                      {[0, 1, 2, 3, 4].map((i) => {
                        const p = pr(t, paid - 0.15 + i * 0.13, paid + 0.95 + i * 0.13, lin);
                        return p <= 0 || p >= 1 ? null : <Coin key={i} x={mix(-46, -640, p)} y={-150 - Math.sin(p * Math.PI) * 230 + p * 60} r={24} f={0.3 + 0.7 * Math.abs(Math.cos(t * 8 + i))} a={p * 200} />;
                      })}
                    </g>
                  }
                />
              </Set>
            ),
          },
          {
            a: even,
            k: 'up',
            el: () => (
              <Set id="home" v={v2}>
                <Behind id="4" y={TABLE}>
                  <Fig t={t} id="manopen" x={800} y={1180} gh={900} feel={t > cov ? 'proud' : 'calm'} lx={0.5} ly={1} />
                </Behind>
                <ellipse cx={972} cy={1052} rx={150} ry={14} fill="#26324a" opacity={0.22} />
                <Brick t={t} x={965} y={1000 - 10 * Math.sin(pr(t, cov, cov + 0.3, lin) * Math.PI)} w={210} cover={c} cable={t > even + 0.3} lx={-0.5} ly={-0.6} seed={0.9} />
                <Twinkle t={t} a={cov + 0.1} x={965} y={985} r={170} />
              </Set>
            ),
          },
        ]}
      />
    </g>
  );
};

/** the table at the party, as in lines 5 and 19: twenty relatives and the grandmother */
const Family: React.FC<{t: number; rise?: (i: number) => number; laugh?: boolean; shut?: boolean; lx?: number; half?: number; gran?: any; cake?: boolean}> = ({t, rise, laugh, shut, lx = 0, half = 0, gran, cake = true}) => (
  <g>
    <Balloon t={t} x={780} y={205} s={0.72} seed={0.1}>
      8
    </Balloon>
    <Balloon t={t} x={930} y={211} s={0.72} seed={0.5}>
      0
    </Balloon>
    {half > 0 && (
      <g transform={`translate(${1090} ${214}) scale(${half})`}>
        <Balloon t={t} x={0} y={0} s={0.62} seed={0.8}>
          ½
        </Balloon>
      </g>
    )}
    <Behind id="fam" y={800}>
      <Relatives t={t} rise={rise} laugh={laugh} shut={shut} lx={lx} />
      {gran || <Fig t={t} id="granhold" x={960} y={1210} gh={790} feel="happy" shut={shut ? 1 : 0} lx={lx} />}
    </Behind>
    {cake && <Cake t={t} x={1330} y={850} s={0.6} />}
  </g>
);
/* 5  Six o'clock. Twenty relatives smile at a brick. How did it come out, asks his grandmother. Very solid, he says. */
const S5: React.FC<T> = ({t}) => {
  const tw = wd(5, 'Twenty') - 0.25,
    sm = wd(5, 'smile') - 0.05,
    br = wd(5, 'brick'),
    how = wd(5, 'How') - 0.1,
    sol = wd(5, 'solid');
  const v1 = fly(t, [[L(5) - 0.4, 960, 640, 1.35], [tw + 0.9, 960, 540, 1.03], [sm + 0.4, 960, 540, 1.1]]);
  const v3 = fly(t, [[how, 960, 560, 1.5], [sol - 0.4, 930, 540, 1.42], [LE(5) + 0.6, 900, 540, 1.55]]);
  const hide = pr(t, sol + 0.1, sol + 0.55, eio);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s5"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="party" v={v1}>
                <Family t={t} rise={(i) => popIn(t, tw + ((i * 7) % 20) * 0.045, 0.4)} />
                <Clock x={1660} y={270} r={78} h={6} />
              </Set>
            ),
          },
          {
            a: sm,
            k: 'cut',
            el: () => (
              <g>
                <Set id="party" v={fly(t, [[sm, 960, 560, 1.35], [how, 960, 560, 1.5]])}>
                  <Family t={t} laugh cake={false} />
                </Set>
                <g transform={`translate(${sn(t, 2.2) * 6} ${sn(t, 1.7) * 5 + 90 * (1 - pr(t, sm, sm + 0.35, eo))})`}>
                  <Hand x={428} y={800} s={1.25} a={16} kind="hold" />
                  <Hand x={1500} y={800} s={1.25} a={-16} kind="hold" flip />
                  <Brick t={t} x={950} y={650} w={980} lx={0} ly={0} seed={1.1} />
                  <g transform="translate(1010 250)">
                    <rect x={-9} y={-5} width={1} height={1} fill="none" />
                  </g>
                </g>
                <Say t={t} a={br - 0.05} x={1500} y={230} w={400} h={170} tx={-20} ty={190} c="#fff6d8">
                  <Txt x={0} y={30} s={88} c={INKY}>
                    Click!
                  </Txt>
                </Say>
              </g>
            ),
          },
          {
            a: how,
            k: 'push',
            el: () => (
              <Set id="party" v={v3}>
                <Behind id="5" y={800}>
                  <Relatives t={t} />
                  <Fig t={t} id="granhold" x={1190} y={1220} gh={880} feel={t > sol + 0.3 ? 'think' : 'calm'} lx={-1} ly={t > sol ? 0.4 : 0} talk={t > wd(5, 'How') && t < wd(5, 'out') + 0.35} />
                  <Fig
                    t={t}
                    id="manphoto"
                    x={770}
                    y={1240}
                    gh={960}
                    a={hide * -2}
                    feel={t > sol + 0.1 ? 'happy' : 'worry'}
                    lx={t > sol + 0.6 ? 0 : 0.9}
                    talk={t > wd(5, 'Very') && t < sol + 0.35}
                    under={hide > 0.5 ? <Brick t={t} x={mix(120, 70, hide)} y={mix(470, 590, hide)} w={250} a={-24} lx={-0.9} /> : null}
                    held={hide <= 0.5 ? <Brick t={t} x={mix(262, 100, hide * 2)} y={mix(338, 420, hide * 2)} w={176} a={-hide * 20} lx={0.8} /> : undefined}
                  />
                </Behind>
                <Cake t={t} x={1500} y={850} s={0.7} />
                <Say t={t} a={sol + 0.55} x={500} y={470} w={330} h={104} tx={10} ty={-96}>
                  <Txt x={0} y={13} s={38} c={INKY}>
                    Send it to me!
                  </Txt>
                </Say>
              </Set>
            ),
          },
        ]}
      />
      <Bits t={t} a={tw} n={26} seed={3} />
    </g>
  );
};

/* 6  She puts on her glasses. This is a brick, she says. Then she asks the best question of the day. Where is the bill? */
const Lens: React.FC<{t: number; on: number; children: (x: number, y: number) => any}> = ({on, children}) =>
  on <= 0 ? null : (
    <g opacity={on}>
      {[[165.5, 153], [228, 145]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={21.5} fill="#e9f6ff" />
          {children(x, y)}
          <path d={`M${x - 14} ${y - 6}l9 -9`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
const S6: React.FC<T> = ({t}) => {
  const gl = wd(6, 'glasses'),
    th = wd(6, 'This') - 0.25,
    br = wd(6, 'brick'),
    q = wd(6, 'question'),
    wh = wd(6, 'Where') - 0.05,
    bill = wd(6, 'bill');
  const v1 = fly(t, [[L(6) - 0.4, 900, 560, 1.05], [gl, 860, 480, 1.3], [th, 830, 430, 1.75]]);
  const poke = pr(t, br - 0.25, br, eo) - 0.35 * pr(t, br + 0.12, br + 0.45);
  const v2 = knock(fly(t, [[th, 900, 600, 1.32], [br + 0.3, 900, 590, 1.45], [q, 960, 570, 1.38], [wh, 900, 600, 1.42], [bill - 0.1, 850, 672, 3.3], [LE(6) + 1.4, 862, 660, 3.7]]), t, br, 7, 0.3);
  const quiet = t > wh;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s6"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Place id="home_blur" v={v1} />
                <Set id="home_blur" v={v1}>
                  <Fig
                    t={t}
                    id="granlook"
                    x={1010}
                    y={1790}
                    gh={1650}
                    a={mix(-3, 0, pr(t, gl - 0.5, gl))}
                    feel="think"
                    lx={-0.4}
                    ly={0.5}
                    top={
                      <Lens t={t} on={pr(t, gl + 0.05, gl + 0.3)}>
                        {(x, y) => <Brick t={t} x={x - 1} y={y + 2} w={31} />}
                      </Lens>
                    }
                  />
                </Set>
                <Twinkle t={t} a={gl} x={620} y={400} r={110} />
              </g>
            ),
          },
          {
            a: th,
            k: 'cut',
            el: () => (
              <g>
                <Set id="home" v={v2}>
                  <Behind id="6" y={TABLE}>
                    <Fig t={t} id="manopen" x={700} y={1180} gh={900} breathe={quiet ? 0 : 1} feel={t > br ? 'shock' : 'proud'} lx={t > q - 0.5 && t < wh ? 1 : 0.5} ly={t > q - 0.5 && t < wh ? 0 : 0.9} held={<Brick t={t} x={490} y={580} w={250} cover={1} cable={false} paper={pr(t, bill - 0.1, bill + 0.25, back)} lx={t > bill - 0.1 ? 0.8 : t > br - 0.3 ? 1 : -0.6} ly={t > bill - 0.1 ? -1 : 0} wide={t > bill ? 0.5 : 0} />} />
                    <Fig t={t} id="granlook" x={1058 - poke * 62} y={1118} gh={850} breathe={quiet ? 0 : 1} feel={t > q ? 'proud' : 'flat'} lx={-0.9} ly={t > q && t < wh ? -0.1 : 0.6} talk={(t > wd(6, 'This') && t < br + 0.35) || (t > wd(6, 'Where') && t < bill + 0.25)} />
                  </Behind>
                </Set>
                <Pop t={t} a={br} b={wd(6, 'Then')} x={1530} y={210} s={92} c="#ffffff">
                  a brick
                </Pop>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 7  Because paying is not the end of it. India has the Consumer Protection Act of 2019. Buy something for your own use ... with rights. */
const S7: React.FC<T> = ({t}) => {
  const pay = wd(7, 'paying'),
    end = wd(7, 'end'),
    ind = wd(7, 'India'),
    law = wd(7, 'Protection'),
    buy = wd(7, 'Buy') - 0.3,
    own = wd(7, 'own'),
    you = wd(7, 'you') - 0.1,
    con = wd(7, 'consumer', 2),
    rt = wd(7, 'rights');
  const tilt = kf(t, [[pay + 0.35, 1], [pay + 0.7, 0.86], [law, 0.86], [law + 0.5, -0.32], [law + 0.9, -0.12], [law + 1.2, -0.2]]);
  const v1 = knock(fly(t, [[L(7) - 0.4, 960, 560, 1.03], [end, 1090, 520, 1.25], [ind, 1040, 530, 1.12], [law + 0.3, 1130, 540, 1.3], [buy, 1060, 540, 1.15]]), t, law, 12);
  const v2 = fly(t, [[buy, 860, 680, 1.2], [own, 960, 700, 1.32], [you, 900, 690, 1.3]]);
  const v3 = knock(fly(t, [[you, 860, 520, 1.25], [con, 860, 500, 1.5], [rt, 900, 520, 1.45], [LE(7) + 0.6, 900, 530, 1.35]]), t, con + 0.05, 6, 0.3);
  const got = pr(t, own - 0.4, own + 0.1),
    back2 = pr(t, buy + 0.2, buy + 0.6);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s7"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Set id="balance" v={v1}>
                  <Clouds t={t} y={220} c="#ffffff" o={0.5} seed={2} />
                  <Scales
                    t={t}
                    x={960}
                    y={985}
                    s={1.12}
                    tilt={tilt}
                    left={<Brick t={t} x={0} y={-70} w={250} lx={0.9} ly={-0.6} wide={t > law ? 0.4 : 0} />}
                    right={
                      <g>
                        <Fig t={t} id="mansink" x={-76} y={4} gh={292} feel={t > law + 0.4 ? 'happy' : t > law ? 'shock' : 'worry'} lx={t > law - 0.4 ? 0.9 : 0} ly={t > law ? 0.4 : 0} />
                        {t > pay - 0.35 && (
                          <g transform={`translate(${66} ${mix(-700, -26, pr(t, pay - 0.35, pay + 0.35, ei))})`}>
                            <Coin x={0} y={0} r={52} f={0.5} />
                          </g>
                        )}
                        {t > law - 0.4 && <Law x={92} y={mix(-900, -34, pr(t, law - 0.4, law, ei))} w={210} a={-2} />}
                        <Dust t={t} a={law} x={80} y={-10} r={190} />
                      </g>
                    }
                  />
                </Set>
                <Pop t={t} a={pay} b={ind - 0.1} x={370} y={104} s={100} c={GOLD}>
                  PAID
                </Pop>
                <Pop t={t} a={end - 0.25} b={ind - 0.1} x={870} y={108} s={76} c="#ffffff">
                  is not the end
                </Pop>
                <Tag t={t} a={law + 0.25} b={buy} x={620} y={76} s={46} c="#2f5fa8">
                  Consumer Protection Act, 2019
                </Tag>
                <Tag t={t} a={wd(7, '2019')} b={buy} x={620} y={152} s={32} c="#ffffff" fg={INKY}>
                  after the 1986 Act, COPRA
                </Tag>
              </g>
            ),
          },
          {
            a: buy,
            k: 'push',
            el: () => (
              <Set id="street" v={v2}>
                <g opacity={0.9}>
                  {/* the second phone goes on a shelf, to be sold again */}
                  <Phone t={t} x={mix(980, 860, back2)} y={mix(560, 616, back2)} w={52} c="#c3a9f2" />
                </g>
                <g transform="translate(905 640)" opacity={cl(back2 * 3 - 2)}>
                  <path d="M0 0L14 -17H116V17H14Z" fill="#fff6d8" {...O} strokeWidth={4} />
                  <Txt x={64} y={8} s={22} c={INKY}>
                    for sale
                  </Txt>
                </g>
                <Fig t={t} id="manopen" x={420} y={1050} gh={620} feel={got > 0.8 ? 'happy' : 'calm'} lx={0.8} ly={got > 0.8 ? 0.7 : -0.2} held={got > 0.05 ? <Phone t={t} x={mix(960, 470, got)} y={mix(120, 520, got)} w={92} a={mix(0, 12, got)} c="#8fc9f2" /> : undefined} />
                <Point t={t} a={own + 0.1} x={516} y={740} dx={150} dy={-250} s={38}>
                  for my own use
                </Point>
                <Tick x={866} y={432} s={34 * popIn(t, own + 0.35)} />
                <Point t={t} a={buy + 0.75} x={862} y={564} dx={250} dy={-66} s={32} c="#eceff3">
                  to sell again
                </Point>
                <g transform={`translate(1290 488) scale(${popIn(t, wd(7, 'use') + 0.1)})`}>
                  <circle r={28} fill="#c9d2dc" {...O} strokeWidth={5} />
                  <path d="M-12 0H12" {...O} strokeWidth={7} />
                </g>
              </Set>
            ),
          },
          {
            a: you,
            k: 'left',
            el: () => (
              <g>
                <Set id="balance" v={v3}>
                  <Rays x={800} y={560} n={16} r={1300} c="#fff6c8" o={0.55 * pr(t, con, con + 0.4)} a={t * 7} />
                  <g transform={`translate(0 ${-14 * Math.sin(pr(t, con, con + 0.35, lin) * Math.PI)})`}>
                    <Fig t={t} id="manopen" x={800} y={1220} gh={1000} feel={t > con ? 'happy' : 'calm'} lx={t > con && t < rt ? 0.2 : 0.7} ly={t > con && t < rt ? 0.9 : 0} held={<Brick t={t} x={486} y={576} w={250} badge={t > rt - 0.1 ? 'VISITOR' : undefined} lx={t > rt ? 0.9 : -0.6} ly={t > rt ? 0.9 : -0.7} />} top={<Badge x={218} y={mix(-500, 386, pr(t, con - 0.35, con + 0.03, ei))} s={1.02} a={mix(-60, 6, pr(t, con - 0.35, con + 0.2))} />} />
                  </g>
                </Set>
                <Twinkle t={t} a={con + 0.03} x={760} y={500} r={210} />
                <Pop t={t} a={con} x={1430} y={300} s={104} c={GOLD}>
                  consumer
                </Pop>
                <Pop t={t} a={rt} x={1430} y={420} s={74} c="#ffffff">
                  with rights
                </Pop>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 8  How many? Six. To be safe ... informed ... choose ... heard ... redressal ... consumer awareness, which means knowing the other five. */
const S8: React.FC<T> = ({t}) => {
  const A = [wd(8, 'safe'), wd(8, 'informed'), wd(8, 'choose'), wd(8, 'heard'), wd(8, 'redressal'), wd(8, 'awareness')],
    six = wd(8, 'Six'),
    right = wd(8, 'right'),
    all = wd(8, 'other');
  const at6 = (i: number): [number, number] => [960 + ((i % 3) - 1) * 400, 520 + Math.floor(i / 3) * 330];
  const stops: [number, number, number, number][] = [[L(8) - 0.4, 960, 700, 1.3], [six - 0.3, 960, 690, 1.22], [six + 0.4, 960, 600, 1.06], [A[0] - 0.1, 900, 580, 1.2], [A[1], 960, 580, 1.2], [A[2] + 0.3, 1040, 580, 1.22], [A[3], 800, 640, 1.2], [A[4] + 0.3, 960, 720, 1.5], [right + 0.4, 960, 720, 1.62], [A[5], 1140, 690, 1.35], [all - 0.4, 1100, 680, 1.3], [LE(8) + 0.1, 960, 590, 1.04]];
  const lean = 5 * pr(t, A[4], A[4] + 0.4) * (1 - pr(t, right - 0.05, right + 0.35, back));
  return (
    <g>
      <Paint />
      <g transform={`rotate(${lean} 960 540) scale(${1 + Math.abs(lean) * 0.012}) `}>
        <Set id="inbox" v={fly(t, stops)}>
          <Motes t={t} n={16} c="#ffffff" o={0.6} />
          {t < six + 0.2 && (
            <g>
              <ellipse cx={968} cy={962} rx={210} ry={20} fill="#26324a" opacity={0.2} />
              <Brick t={t} x={955} y={878} w={330} lx={sn(t, 1.3)} ly={-0.8} />
              <Pop t={t} a={wd(8, 'many') - 0.1} b={six - 0.1} x={960} y={620} s={110} c="#ffffff">
                how many?
              </Pop>
            </g>
          )}
          <g transform={`translate(0 ${mix(900, 0, pr(t, six - 0.35, six + 0.25, back))})`}>
            <rect x={330} y={420} width={1260} height={620} rx={34} fill="#cfe0ef" {...O} strokeWidth={8} />
            <rect x={352} y={440} width={1216} height={580} rx={22} fill="#b7cde0" />
            {RIGHTS.map((n, i) => {
              const [x, y] = at6(i),
                o = pr(t, A[i] - 0.2, A[i] + 0.12, back),
                glow = t > all - 0.1 + i * 0.06 && i < 5 ? 1 : 0;
              return (
                <g key={n} transform={`translate(${x} ${y})`}>
                  <rect x={-186} y={-66} width={372} height={210} rx={18} fill="#8fa9c0" />
                  {o > 0 && (
                    <g>
                      <path d={`M-170 -50H170V${20 + 60 * o}H-170Z`} fill="#eef5fb" />
                      <clipPath id={'dr' + i}>
                        <rect x={-240} y={-500} width={480} height={500 + 62} />
                      </clipPath>
                      <g clipPath={`url(#dr${i})`}>
                        <Right6 t={t} i={i} a={A[i]} />
                      </g>
                    </g>
                  )}
                  <g transform={`translate(0 ${o * 62}) scale(${1 + o * 0.05})`}>
                    <rect x={-186} y={-66 + o * 60} width={372} height={210 - o * 118} rx={18} fill={glow ? '#fff3b8' : '#ffffff'} {...O} strokeWidth={6} />
                    <rect x={-44} y={o > 0.5 ? 64 : 30} width={88} height={14} rx={7} fill="url(#pSilver)" {...O} strokeWidth={4} />
                    {o > 0.6 && (
                      <Txt x={0} y={42} s={46} c={INKY}>
                        {n}
                      </Txt>
                    )}
                  </g>
                </g>
              );
            })}
          </g>
        </Set>
      </g>
      <Pop t={t} a={six - 0.05} b={A[0] - 0.3} x={960} y={230} s={150} c={GOLD}>
        6 rights
      </Pop>
      <Tag t={t} a={right - 0.6} b={wd(8, 'And')} x={960} y={546} s={52} c="#2f5fa8">
        a wrong, put right
      </Tag>
    </g>
  );
};

/* 9  So start with the right to be informed ... quality, quantity and price ... slim, light phone. The brick has not read the box. */
const S9: React.FC<T> = ({t}) => {
  const inf = wd(9, 'informed'),
    ql = wd(9, 'quality'),
    qn = wd(9, 'quantity'),
    pc = wd(9, 'price'),
    th = wd(9, 'This') - 0.25,
    sl = wd(9, 'slim'),
    li = wd(9, 'light'),
    br = wd(9, 'The', 3) - 0.2,
    nt = wd(9, 'not'),
    rd = wd(9, 'read');
  const v1 = fly(t, [[L(9) - 0.4, 960, 560, 1.3], [inf, 960, 570, 1.18], [ql, 960, 540, 1.32], [pc, 960, 620, 1.36], [th, 960, 600, 1.3]]);
  const v2 = fly(t, [[th, 960, 480, 1.02], [sl, 960, 540, 1.06], [br, 960, 600, 1.18]]);
  const v3 = fly(t, [[br, 960, 640, 1.5], [nt, 960, 650, 1.6], [LE(9) + 0.6, 930, 680, 1.8]]);
  const read = kf(t, [[br, -1], [br + 0.55, 0.9], [br + 0.65, -1], [nt + 0.35, 0.9], [rd, 0.9], [rd + 0.2, 0]], lin);
  const Row = ({a, y, h, s}: {a: number; y: number; h: string; s: string}) => {
    const p = pr(t, a - 0.05, a + 0.25);
    return (
      <g transform={`translate(960 ${y})`}>
        <rect x={-390} y={-46} width={780} height={92} rx={18} fill={p > 0 ? '#fff3b8' : '#f1f5f9'} opacity={p > 0 ? 0.4 + 0.6 * p : 1} {...O} strokeWidth={p > 0.5 ? 5 : 0} />
        <Txt x={-360} y={15} s={42} c={p > 0 ? INKY : '#9fb0c0'} anchor="start">
          {h}
        </Txt>
        <Txt x={300} y={13} s={34} c={p > 0 ? '#2f5fa8' : '#9fb0c0'} anchor="end">
          {s}
        </Txt>
        <Tick x={350} y={0} s={26 * popIn(t, a + 0.1)} />
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s9"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="inbox" v={v1}>
                <g transform={`translate(0 ${mix(-760, 0, pr(t, inf - 0.75, inf - 0.1, back))})`}>
                  <rect x={540} y={330} width={840} height={490} rx={26} fill="#fff" {...O} strokeWidth={7} />
                  <rect x={540} y={330} width={840} height={110} rx={26} fill="#2f5fa8" {...O} strokeWidth={7} />
                  <Txt x={960} y={402} s={50}>
                    The right to be informed
                  </Txt>
                  <Row a={ql} y={510} h="Quality" s="new and tested" />
                  <Row a={qn} y={620} h="Quantity" s="1 phone" />
                  <Row a={pc} y={730} h="Price" s="Rs 14,000" />
                </g>
                <ellipse cx={470} cy={962} rx={200} ry={20} fill="#26324a" opacity={0.2} />
                <Brick t={t} x={460} y={890} w={280} lx={0.9} ly={-0.8} />
              </Set>
            ),
          },
          {
            a: th,
            k: 'up',
            el: () => (
              <Set id="inbox" v={v2}>
                <clipPath id="wall9">
                  <path d="M405 -600H1530V286H1100L960 290L690 284L405 290Z" />
                </clipPath>
                <g clipPath="url(#wall9)">
                  <Fig t={t} id="manopen" x={990} y={mix(2030, 1732, pr(t, th + 0.1, th + 0.7, back))} gh={1720} feel={t > li ? 'worry' : 'happy'} lx={sn(t, 2.4) * 0.5} ly={1} sh={false} />
                </g>
                {/* the promise: a phone as thin as paper, seen from the side; the brick is not to be missed */}
                <g transform={`translate(${mix(-700, 560, pr(t, sl - 0.4, sl + 0.1, back))} 760)`}>
                  <rect x={-13} y={-160} width={26} height={320} rx={11} fill="#8fc9f2" {...O} strokeWidth={6} />
                  <path d="M-4 -140V120" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
                </g>
                <ellipse cx={1192} cy={944} rx={270} ry={24} fill="#26324a" opacity={0.2} />
                <Brick t={t} x={1180} y={840} w={420} lx={-0.9} ly={0} />
                {([[560, 26, sl + 0.05], [1180, 420, li + 0.05]] as const).map(([x, w, a]) => {
                  const p = pr(t, a, a + 0.35);
                  return p <= 0 ? null : (
                    <g key={x} {...O} strokeWidth={8}>
                      <path d={`M${x - (w / 2) * p} 984H${x + (w / 2) * p}M${x - (w / 2) * p} 964V1004M${x + (w / 2) * p} 964V1004`} fill="none" />
                    </g>
                  );
                })}
                <Pop t={t} a={sl} x={560} y={530} s={92} c={GOLD}>
                  slim
                </Pop>
                <Pop t={t} a={li} x={770} y={640} s={92} c={GOLD}>
                  light
                </Pop>
              </Set>
            ),
          },
          {
            a: br,
            k: 'cut',
            el: () => (
              <Set id="inbox" v={v3}>
                <g transform="translate(960 500)">
                  <rect x={-380} y={-130} width={760} height={230} rx={22} fill="#fff" {...O} strokeWidth={7} />
                  <rect x={-380} y={-130} width={760} height={62} rx={22} fill="#8fc9f2" {...O} strokeWidth={7} />
                  <Txt x={0} y={30} s={70} c={INKY}>
                    Slim, light phone
                  </Txt>
                  <rect x={-330} y={58} width={660} height={12} rx={6} fill="#e4ebf2" />
                  <rect x={mix(-330, 230, (read + 1) / 2)} y={58} width={100} height={12} rx={6} fill={GOLD} />
                </g>
                <ellipse cx={972} cy={934} rx={250} ry={24} fill="#26324a" opacity={0.22} />
                <g transform={`translate(960 920) scale(${1 - 0.2 * pr(t, rd + 0.3, rd + 0.7) + 0.2 * pr(t, LE(9) + 0.2, LE(9) + 0.35)} 1) translate(-960 -920)`}>
                  <Brick t={t} x={955} y={816} w={400} lx={read} ly={t > rd ? 0 : -1} shut={t > rd + 0.02 && t < rd + 0.16 ? 1 : 0} wide={t > rd + 0.3 ? 0.5 : 0} seed={1.9} />
                </g>
              </Set>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 10  But a spoken promise is hard to hold. A bill holds it still: who sold what, when, for how much. Always ask. ... fifteen-digit number. */
const S10: React.FC<T> = ({t}) => {
  const sp = wd(10, 'spoken'),
    hd = wd(10, 'hard'),
    bl = wd(10, 'bill'),
    st = wd(10, 'still'),
    who = wd(10, 'who') - 0.35,
    ask = wd(10, 'ask'),
    his = wd(10, 'His') - 0.2,
    num = wd(10, 'number');
  const ticks = [wd(10, 'who'), wd(10, 'what'), wd(10, 'when'), wd(10, 'how')].map((a) => pr(t, a - 0.05, a + 0.3, back));
  const land = bl + 0.45,
    tilt = kf(t, [[sp + 0.15, 1], [sp + 0.5, 0.94], [hd, 1], [land, 1], [land + 0.55, -0.75], [land + 0.9, -0.55], [land + 1.2, -0.62]]);
  const v1 = knock(fly(t, [[L(10) - 0.4, 1000, 520, 1.12], [hd, 1080, 470, 1.2], [bl, 1060, 480, 1.14], [land + 0.5, 960, 540, 1.04]]), t, land, 8, 0.3);
  const fl = pr(t, hd - 0.1, hd + 1.5, ei);
  const v2 = fly(t, [[who, 960, 540, 1.05], [ask, 1000, 540, 1.1], [his, 1000, 540, 1.12]], 0.7);
  const zoom = pr(t, his, his + 0.9);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s10"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="balance" v={v1}>
                <Scales
                  t={t}
                  x={960}
                  y={985}
                  s={1.12}
                  tilt={tilt}
                  left={<Brick t={t} x={0} y={-70} w={250} lx={0.9} ly={-0.7} wide={t > land ? 0.7 : 0} />}
                  right={
                    <g>
                      {t > land - 0.5 && <Bill x={0} y={mix(-900, -146, pr(t, land - 0.5, land, ei))} w={190} a={mix(20, 0, pr(t, land - 0.5, land))} />}
                      <Dust t={t} a={land} x={0} y={-4} r={190} />
                    </g>
                  }
                />
                {t > sp - 0.2 && fl < 1 && (
                  <g transform={`translate(${1486 + Math.sin(t * 2.2) * 26 * fl - 60 * fl} ${mix(mix(-60, 306, pr(t, sp - 0.2, sp + 0.15, back)), -420, fl)}) rotate(${sn(t, 1.7) * 7 * fl})`}>
                    <path d="M-40 50L-62 96L6 56Z" fill="#fff" {...O} strokeWidth={6} />
                    <ellipse rx={186} ry={74} fill="#fff" {...O} strokeWidth={6} />
                    <Txt x={0} y={-6} s={34} c={INKY}>
                      Best phone,
                    </Txt>
                    <Txt x={0} y={34} s={34} c={INKY}>
                      I promise!
                    </Txt>
                  </g>
                )}
              </Set>
            ),
          },
          {
            a: who,
            k: 'push',
            el: () => {
              const S = mix(1, 2.75, zoom),
                bx = mix(610, 960, zoom),
                by = mix(560, -440, zoom);
              return (
                <g>
                  <Place id="home_blur" v={v2} />
                  <g transform={`translate(${zoom * 900} 0)`}>
                    <Fig t={t} id="granhold" x={1400} y={1560} gh={1420} feel="happy" lx={t > ask - 0.3 ? 0 : -0.9} ly={0.1} a={t > ask - 0.2 && t < ask + 0.7 ? Math.sin((t - ask) * 9) * 1.4 : 0} held={<Tin x={219} y={520} w={250} />} />
                  </g>
                  <g opacity={1 - zoom}>
                    <Brick t={t} x={1010} y={940} w={170} a={-16} lx={-0.8} ly={-0.8} />
                  </g>
                  <Bill t={t} x={bx} y={by} w={600 * S} a={mix(-2 + sn(t, 5) * 0.6, 0, zoom)} tick={ticks} num={pr(t, his + 0.75, num - 0.05, lin)} hot={0.35 + 0.65 * pr(t, num - 0.1, num + 0.2)} />
                  {t > ask - 0.15 && t < his + 0.2 && (
                    <Pop t={t} a={ask - 0.15} b={his + 0.1} x={1390} y={92} s={72} c={GOLD}>
                      Always ask!
                    </Pop>
                  )}
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* 11  Back they go, with a letter and a copy of the bill. And the sign? ... Refusing ... is an unfair trade practice. */
const S11: React.FC<T> = ({t}) => {
  const lt = wd(11, 'letter'),
    cp = wd(11, 'copy'),
    an = wd(11, 'And', 2) - 0.2,
    cannot = wd(11, 'cannot'),
    law = wd(11, 'law'),
    ref = wd(11, 'Refusing') - 0.1,
    def = wd(11, 'defective'),
    un = wd(11, 'unfair');
  const go = (o: number) => kf(t, [[L(11) - 0.5, -260 + o], [an + 0.4, 1080 + o]], lin);
  const v1 = fly(t, [[L(11) - 0.4, 640, 690, 1.3], [an + 0.3, 1020, 690, 1.34]]);
  const land = law - 0.55;
  const v2 = knock(knock(fly(t, [[an, 760, 470, 1.3], [cannot, 800, 420, 1.35], [land, 860, 500, 1.24], [ref, 900, 540, 1.2], [def, 860, 560, 1.45], [un - 0.35, 850, 420, 1.3], [LE(11) + 0.6, 820, 380, 1.42]]), t, land, 9, 0.35), t, un + 0.05, 12, 0.4);
  const slide = kf(t, [[ref, 0], [ref + 0.45, 1], [ref + 0.8, 1], [ref + 1.15, 0], [def + 0.05, 0], [def + 0.4, 1], [un - 0.3, 1]]);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s11"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Set id="street" v={v1}>
                  <Fan t={t} x={840} y={678} s={0.62} />
                  <Wind t={t} x={900} y={570} l={170} h={70} />
                  <Fig t={t} id="manrun" x={go(-250)} y={1030 - hop(t, 0.3, 22)} gh={590} a={4} feel="flat" lx={0.9} under={<Brick t={t} x={250} y={510} w={300} a={-5} lx={0.8} />} />
                  <Fig
                    t={t}
                    id="granhold"
                    x={go(70)}
                    y={1046 - hop(t, 0.42, 9)}
                    gh={570}
                    a={sn(t, 0.84) * 1.6}
                    feel="proud"
                    lx={0.8}
                    held={
                      <g>
                        {t > cp - 0.25 && <Bill x={mix(214, 290, pr(t, cp - 0.25, cp + 0.1, back))} y={mix(520, 440, pr(t, cp - 0.25, cp + 0.1, back))} w={150} a={12} copy />}
                        <Letter x={204} y={520} w={210 + 46 * Math.sin(pr(t, lt - 0.1, lt + 0.35, lin) * Math.PI)} a={-4} />
                                              </g>
                    }
                  />
                </Set>
              </g>
            ),
          },
          {
            a: an,
            k: 'push',
            el: () => (
              <Set id="shop" v={v2}>
                <Sign t={t} x={700} y={312} w={600} chain={300} drop={pr(t, cannot - 0.1, law + 0.3, lin)} floor={527} stamp={t < un ? 0 : pr(t, un, un + 0.22, ei)} />
                <Behind id="11" y={732}>
                  <Fig t={t} id="shopsign" x={1290} y={1150} gh={880} feel={t > un ? 'shock' : t > cannot ? 'worry' : 'proud'} lx={-0.9} ly={t > law && t < un ? 0.5 : -0.5} />
                </Behind>
                <Law x={870} y={mix(-300, 768, pr(t, land - 0.35, land, ei))} w={176} />
                <Dust t={t} a={land} x={870} y={768} r={200} />
                <Brick t={t} x={mix(1080, 1120, slide)} y={718} w={120} lx={t > ref ? sn(t, 1.2) : 0.6} ly={t > ref ? 0 : -0.8} />
                <Fig t={t} id="manask" flip x={160} y={1110} gh={830} feel={t > un ? 'happy' : 'worry'} lx={0.8} ly={-0.4} />
                <Fig t={t} id="granhold" x={330} y={1130} gh={790} feel={t > un ? 'happy' : 'proud'} lx={0.8} ly={t > land ? 0 : -0.6} />
                <Point t={t} a={def} b={un - 0.15} x={1120} y={672} dx={-60} dy={-120} s={38}>
                  defective
                </Point>
              </Set>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 12  But the shopkeeper still says no. So they call the National Consumer Helpline, one nine one five. ... not a court. No answer comes. */
const S12: React.FC<T> = ({t}) => {
  const no = wd(12, 'no'),
    so = wd(12, 'So') - 0.2,
    hl = wd(12, 'Helpline'),
    K = [wd(12, 'one'), wd(12, 'nine'), wd(12, 'one', 2), wd(12, 'five')],
    fr = wd(12, 'free'),
    ps = wd(12, 'passes'),
    on = wd(12, 'on'),
    ct = wd(12, 'not'),
    na = wd(12, 'No', 2) - 0.25;
  const v1 = knock(fly(t, [[L(12) - 0.4, 960, 540, 1.08], [no, 990, 520, 1.2], [so, 990, 520, 1.25]]), t, no, 8);
  const v2 = fly(t, [[so, 925, 600, 1.12], [ps, 925, 600, 1.16]]),
    v2b = fly(t, [[so, 960, 560, 1.15], [ps, 960, 560, 1.05]]);
  const v3 = fly(t, [[na, 900, 620, 1.3], [LE(12) + 0.6, 870, 630, 1.4]]);
  const pl = pr(t, ps - 0.1, on + 0.7, eio);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s12"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Set id="shop_blur" v={v1}>
                  <Fig t={t} id="shopsign" x={1130} y={1330} gh={1080} feel="flat" lx={Math.sin((t - no) * 11) * 0.8 * (t > no - 0.5 ? 1 : 0)} a={t > no - 0.5 ? Math.sin((t - no) * 11) * 1.3 : 0} talk={t > no - 0.1 && t < no + 0.3} />
                  <g transform={`translate(0 ${mix(-620, 0, pr(t, no - 0.05, no + 0.4, ei))})`} opacity={0.97}>
                    {[...Array(6)].map((_, i) => (
                      <rect key={i} x={-120} y={-100 + i * 46} width={2200} height={46} fill={i % 2 ? '#d5e0ea' : '#e6eef5'} {...O} strokeWidth={4} />
                    ))}
                    <rect x={860} y={170} width={200} height={22} rx={9} fill="url(#pSilver)" {...O} strokeWidth={5} />
                  </g>
                </Set>
                <Pop t={t} a={no - 0.05} x={460} y={540} s={210} c="#ffffff" r={-5}>
                  No.
                </Pop>
              </g>
            ),
          },
          {
            a: so,
            k: 'push',
            el: () => (
              <g>
                <clipPath id="hl">
                  <path d="M0 0H1010L870 1080H0Z" />
                </clipPath>
                <clipPath id="hr">
                  <path d="M1010 0H1920V1080H870Z" />
                </clipPath>
                <g clipPath="url(#hl)">
                  <Set id="home" v={v2}>
                    <Behind id="12" y={TABLE}>
                      <Fig t={t} id="granhold" x={760} y={1180} gh={840} feel="calm" lx={0.8} ly={0.1} talk={t > ps - 0.8 && t < ps} />
                      <Fig t={t} id="mansink" x={490} y={1190} gh={900} feel={t > fr ? 'happy' : 'calm'} lx={0.8} />
                    </Behind>
                    <Brick t={t} x={530} y={1002} w={170} lx={0.9} ly={-0.3} />
                    <Telephone t={t} x={790} y={1045} s={0.95} off ring={0} />
                    <Receiver x={752} y={mix(960, 700, pr(t, so + 0.2, so + 0.6, back))} s={0.6} a={-4} />
                  </Set>
                </g>
                <g clipPath="url(#hr)">
                  <Set id="balance" v={v2b}>
                    <Helper t={t} x={1450} y={650} s={2.1} talk={t > hl && t < LE(12) && Math.sin(t * 1.4) > -0.4} />
                    <path d="M1000 860H1990V1140H1000Z" fill="#ffffff" {...O} strokeWidth={7} />
                    <path d="M1000 860H1990V890H1000Z" fill="#dbe8f4" {...O} strokeWidth={5} />
                  </Set>
                </g>
                <path d="M1010 0L870 1080" stroke="#fff" strokeWidth={22} />
                <path d="M1010 0L870 1080" stroke={INKY} strokeWidth={5} />
                <Tag t={t} a={hl - 0.5} x={1440} y={96} s={40} c="#2f5fa8">
                  National Consumer Helpline
                </Tag>
                {['1', '9', '1', '5'].map((d, i) => {
                  const p = popIn(t, hl - 0.2 + i * 0.05),
                    h = t > K[i] ? 1 : 0,
                    q = Math.sin(pr(t, K[i] - 0.05, K[i] + 0.22, lin) * Math.PI);
                  return (
                    <g key={i} transform={`translate(${1140 + i * 176} ${946 + q * 12}) scale(${p})`}>
                      <rect x={-76} y={-66} width={152} height={144} rx={30} fill="#8ea2b6" {...O} strokeWidth={6} />
                      <rect x={-76} y={-80 + q * 10} width={152} height={138} rx={30} fill={h ? GOLD : '#fff'} {...O} strokeWidth={6} />
                      <Txt x={0} y={30 + q * 10} s={112} c={INKY}>
                        {d}
                      </Txt>
                    </g>
                  );
                })}
                <Tag t={t} a={fr} x={1720} y={210} s={44} c="#3f9d5a">
                  toll-free
                </Tag>
                {pl > 0 && pl < 1 && <Plane x={mix(1180, -240, pl)} y={500 - Math.sin(pl * Math.PI) * 330} s={1.15} a={180 + mix(38, -34, pl)} />}
                <Tag t={t} a={ct + 0.1} x={1420} y={312} s={46} c="#ffffff" fg={INKY}>
                  helps, but is not a court
                </Tag>
              </g>
            ),
          },
          {
            a: na,
            k: 'left',
            el: () => (
              <Set id="shop" v={v3}>
                <Tower x={1080} y={762} n={9} w={210} />
                <Plane x={mix(1620, 1086, pr(t, na, na + 0.45, eo))} y={mix(360, 590, pr(t, na, na + 0.45, eo))} s={0.75} a={mix(200, 172, pr(t, na, na + 0.45))} />
                <Brick t={t} x={740} y={690} w={190} lx={0.5} ly={-0.9} />
                <Receiver x={738} y={622} s={0.68} a={-3} />
                <Notes t={t} x={830} y={590} s={0.9} />
                <Fig t={t} id="mansink" x={410} y={1130} gh={800} feel="worry" lx={0.8} ly={0.1} />
              </Set>
            ),
          },
        ]}
      />
    </g>
  );
};
/** the person at the helpline, with a headset */
const Helper: React.FC<{t: number; x: number; y: number; s: number; talk: boolean}> = ({t, x, y, s, talk}) => (
  <g transform={`translate(${x} ${y - 60 + sn(t, 3) * 3}) scale(${s}) rotate(${sn(t, 3.6) * 1.8})`} {...O} strokeWidth={4}>
    <path d="M-54 -8Q-62 -78 0 -80Q62 -78 54 -8Q62 54 48 70H-48Q-62 54 -54 -8Z" fill="#2e2726" />
    <path d="M-108 270V136Q-104 88 -34 78H34Q104 88 108 136V270Z" fill="#9ed8c0" />
    <path d="M-26 78L0 118L26 78" fill="#fff" />
    <path d="M-17 40H17V80Q0 98 -17 80Z" fill="#d89a62" />
    <path d="M-46 -20Q-46 -62 0 -62Q46 -62 46 -20V8Q42 52 0 56Q-42 52 -46 8Z" fill="#dfa46f" />
    <path d="M-48 2Q-54 -78 4 -76Q56 -74 48 2Q42 -36 10 -48Q-34 -40 -48 2Z" fill="#2e2726" />
    {[-18, 18].map((d) => (
      <g key={d}>
        <ellipse cx={d} cy={-4} rx={5.4} ry={(t * 0.9) % 3 < 0.14 ? 1 : 7} fill={INKY} strokeWidth={0} />
        <circle cx={d + 2} cy={-7} r={1.9} fill="#fff" strokeWidth={0} />
        <path d={`M${d - 9} -20Q${d} -26 ${d + 9} -20`} fill="none" />
      </g>
    ))}
    <path d="M-3 8Q3 14 6 8" fill="none" stroke="#8a5432" strokeWidth={3} />
    {talk ? <path d={`M-14 26Q0 24 14 26Q10 ${34 + 9 * Math.abs(Math.sin(t * 11))} 0 ${34 + 9 * Math.abs(Math.sin(t * 11))}Q-10 ${34 + 9 * Math.abs(Math.sin(t * 11))} -14 26Z`} fill="#fff" strokeWidth={3} /> : <path d="M-15 26Q0 38 15 26" fill="none" strokeWidth={3.6} />}
    <path d="M-52 -4Q-58 -90 0 -90Q58 -90 52 -4" fill="none" strokeWidth={13} />
    <path d="M-52 -4Q-58 -90 0 -90Q58 -90 52 -4" fill="none" stroke="#e8f0f7" strokeWidth={6} />
    <rect x={-64} y={-18} width={24} height={38} rx={10} fill="#8fc9f2" />
    <rect x={40} y={-18} width={24} height={38} rx={10} fill="#8fc9f2" />
    <path d="M-52 20Q-50 46 -20 44" fill="none" strokeWidth={5} />
    <ellipse cx={-18} cy={44} rx={8} ry={5} fill="#8fc9f2" />
  </g>
);

/* 13  So who can decide? A consumer commission. Three levels: district, state, national. A phone starts at the district. So does a brick. */
const S13: React.FC<T> = ({t}) => {
  const com = wd(13, 'consumer') - 0.05,
    lv = wd(13, 'levels'),
    D = [wd(13, 'district'), wd(13, 'state'), wd(13, 'national')],
    ph = wd(13, 'A', 2) - 0.1,
    st = wd(13, 'starts'),
    br = wd(13, 'brick');
  const v = fly(t, [[L(13) - 0.4, 420, 830, 1.95], [com - 0.2, 480, 800, 1.8], [lv - 0.3, 960, 560, 1.06], [ph, 960, 540, 1.03], [st + 0.75, 330, 820, 2.0], [LE(13) + 0.7, 330, 850, 2.25]]);
  const down = t > st - 0.1;
  const px = (x: number, y: number) => proj({...v, cx: 960 + cl(v.cx - 960, -(1050 - 960 / v.z), 1050 - 960 / v.z), cy: 540 + cl(v.cy - 540, -(588 - 540 / v.z), 588 - 540 / v.z)}, x, y);
  return (
    <g>
      <Paint />
      <Set id="terraces" v={v}>
        <Clouds t={t} y={110} c="#ffffff" o={0.55} n={3} />
        {D.map((a, i) => (
          <Glow key={i} x={[160, 1636, 962][i]} y={[830, 620, 380][i]} r={[210, 270, 330][i]} c="#fff0a0" o={0.8 * pr(t, a - 0.05, a + 0.2) * (i && down ? 1 - pr(t, st, st + 0.5) : 1)} />
        ))}
        {!down && <Brick t={t} x={584} y={992} w={86} lx={0.5} ly={-1} />}
        <Fig t={t} id="manask" flip x={440} y={1052} gh={400} feel={t < com ? 'worry' : 'calm'} lx={down ? -0.9 : 0.6} ly={down ? 0.4 : -0.9} />
        {t > st + 0.1 && (
          <g>
            <ellipse cx={250} cy={1022} rx={56} ry={7} fill="#26324a" opacity={0.25} />
            <Brick t={t} x={246} y={990} w={104} lx={t > br + 0.4 ? 0 : -0.7} ly={-0.5} />
            <g transform={`translate(${270} ${948}) rotate(10) scale(${popIn(t, br - 0.15)})`}>
              <path d="M-22 -18H22V-6A6 6 0 0 0 22 6V18H-22V6A6 6 0 0 0 -22 -6Z" fill="#fff6d8" {...O} strokeWidth={3} />
              <Txt x={0} y={9} s={26} c={INKY}>
                1
              </Txt>
            </g>
          </g>
        )}
      </Set>
      <Pop t={t} a={com} b={lv + 0.6} x={1120} y={190} s={92} c="#ffffff">
        consumer commission
      </Pop>
      {(['district', 'state', 'national'] as const).map((n, i) => {
        const [x, y] = px([170, 1636, 962][i], [690, 470, 235][i]);
        return (
          <Point key={n} t={t} a={D[i] - 0.05} b={i ? st + 0.2 : 1e9} x={x} y={y} dx={[90, 0, 0][i]} dy={[-110, -100, -96][i]} s={50} c={['#fff6d8', '#e3f2fd', '#f0e8fd'][i]}>
            {n}
          </Point>
        );
      })}
    </g>
  );
};

/* 14  He can complain where he lives, even online, without a lawyer. The brick comes too, a very calm witness. */
const S14: React.FC<T> = ({t}) => {
  const lv = wd(14, 'lives'),
    onl = wd(14, 'online'),
    law = wd(14, 'lawyer'),
    br = wd(14, 'brick') - 0.35,
    calm = wd(14, 'calm'),
    wit = wd(14, 'witness');
  const v1 = fly(t, [[L(14) - 0.4, 1240, 800, 1.35], [lv + 0.2, 800, 720, 1.2], [onl + 0.3, 760, 740, 1.3], [br, 840, 740, 1.26]]);
  const v2 = knock(fly(t, [[br, 520, 640, 1.5], [calm, 440, 690, 1.95], [LE(14) + 0.6, 400, 700, 2.1]]), t, br + 0.55, 6, 0.3);
  const path = 'M1500 1030C1300 1070 900 1062 640 1040S330 1010 178 968',
    run = kf(t, [[L(14) - 0.3, 1390], [lv, 1180], [law + 0.3, 900], [br + 0.5, 800]], lin),
    fm = pr(t, onl - 0.5, onl + 0.9),
    gown = pr(t, law + 0.25, br + 0.35, ei);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s14"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="terraces" v={v1}>
                <Clouds t={t} y={110} c="#ffffff" o={0.55} n={3} />
                <House x={1530} y={1022} s={0.95} />
                <path d={path} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeDasharray="1400" strokeDashoffset={1400 * (1 - pr(t, L(14), lv + 0.35))} opacity={0.75} />
                <path d={path} fill="none" stroke="#2f78c8" strokeWidth={8} strokeLinecap="round" strokeDasharray="2 24" opacity={pr(t, L(14) + 0.3, lv + 0.35)} />
                <Glow x={160} y={850} r={200} c="#fff0a0" o={0.8 * pr(t, lv, lv + 0.4)} />
                <Fig t={t} id="manrun" flip x={run} y={1050 - hop(t, 0.3, 18)} gh={330} a={-3} feel="happy" lx={-0.9} held={<Form x={816} y={330} w={150} a={-10} />} />
                {t > onl - 0.6 && (
                  <g transform={`translate(500 1080) scale(${popIn(t, onl - 0.6)})`}>
                    <ellipse cx={0} cy={4} rx={250} ry={16} fill="#26324a" opacity={0.2} />
                    <Laptop x={0} y={0} s={1.05} />
                  </g>
                )}
                {fm > 0 && fm < 1 && <Form x={mix(560, 170, fm)} y={900 - Math.sin(fm * Math.PI) * 60 + fm * 40} w={mix(110, 60, fm)} a={mix(20, -14, fm) + sn(t, 0.6) * 5} />}
                <Tag t={t} a={onl} b={law - 0.1} x={500} y={790} s={40} c="#2f5fa8">
                  even online
                </Tag>
                {t > law - 0.35 && (
                  <g transform={`translate(${mix(1230, 1800, gown)} ${mix(750, 640, gown)}) rotate(${22 * Math.sin(pr(t, law, law + 0.5, lin) * Math.PI)})`} opacity={popIn(t, law - 0.35) > 0 ? 1 : 0}>
                    <Gown x={0} y={0} s={0.72 * Math.max(0.01, popIn(t, law - 0.35))} a={sn(t, 1.6) * 4} />
                  </g>
                )}
              </Set>
            ),
          },
          {
            a: br,
            k: 'push',
            el: () => (
              <Set id="hearing" v={v2}>
                <ellipse cx={410} cy={808} rx={120} ry={10} fill="#26324a" opacity={0.25} />
                <Brick t={t} x={400} y={mix(300, 756, pr(t, br + 0.15, br + 0.55, ei))} w={210} lx={kf(t, [[calm - 0.3, 0.8], [calm, -0.8], [wit, 0]])} ly={0} seed={1.3} />
                <Dust t={t} a={br + 0.55} x={400} y={806} r={190} />
                {/* a glass of water, as every witness gets */}
                <g transform={`translate(560 808)`} {...O} strokeWidth={4}>
                  <path d="M-26 -78L-20 0H20L26 -78Z" fill="#eaf6fd" fillOpacity={0.8} />
                  <path d={`M-23 -50Q0 ${-50 + sn(t, 0.9) * 3} 23 -50L20 0H-20Z`} fill="#8fd0f5" />
                </g>
                <g transform={`translate(186 808) scale(${popIn(t, wit - 0.15)})`} {...O} strokeWidth={4}>
                  <path d="M-86 -44H86L98 12H-98Z" fill="#fff" />
                  <g strokeWidth={0}>
                    <Txt x={0} y={-2} s={38} c={INKY}>
                      BRICK
                    </Txt>
                  </g>
                </g>
                <Motes t={t} n={14} c="#ffffff" o={0.5} />
              </Set>
            ),
          },
        ]}
      />
    </g>
  );
};

/** the hearing room with everybody in it. The brick stands on his desk */
const Court: React.FC<{t: number; man?: any; shop?: any; pres?: any; memb?: any; desk?: any; bench?: any}> = ({t, man, shop, pres, memb, desk, bench}) => (
  <g>
    <Behind id="ct" y={610}>
      {pres || <Fig t={t} id="president" x={962} y={960} gh={690} feel="calm" />}
      {memb || <Fig t={t} id="member" x={1262} y={972} gh={690} feel="think" lx={-0.4} seed={1.7} />}
    </Behind>
    {bench}
    <Behind id="cd" y={790}>
      {man}
      {shop}
    </Behind>
    {desk}
  </g>
);
/* 15  Both sides are heard, and the shopkeeper has a good question. How do we know he did not put the brick in himself? Even the brick looks guilty. */
const S15: React.FC<T> = ({t}) => {
  const hd = wd(15, 'heard'),
    good = wd(15, 'good'),
    how = wd(15, 'How') - 0.15,
    put = wd(15, 'put'),
    him = wd(15, 'himself'),
    ev = wd(15, 'Even') - 0.1,
    gu = wd(15, 'guilty');
  const v = fly(t, [[L(15) - 0.4, 960, 540, 1.02], [hd + 0.3, 960, 540, 1.05], [good, 1200, 540, 1.25], [how + 0.5, 1300, 520, 1.4], [put - 0.3, 960, 530, 1.02], [him + 0.5, 960, 530, 1.03], [ev + 0.2, 760, 580, 1.25], [gu - 0.1, 480, 620, 1.62], [LE(15) + 1.3, 470, 640, 1.8]]);
  const lampL = pr(t, hd - 0.05, hd + 0.2),
    asks = t > how - 0.3,
    all = t > ev + 0.1;
  const b = popIn(t, put - 0.35, 0.4) * (1 - pr(t, ev - 0.2, ev + 0.05, ei));
  return (
    <g>
      <Paint />
      <Set id="hearing" v={v}>
        <Court
          t={t}
          pres={<Fig t={t} id="president" x={962} y={960} gh={690} feel={all ? 'think' : 'calm'} lx={all ? -0.9 : asks ? 0.9 : 0} ly={all ? 0.7 : 0.1} top={<Sheet />} />}
          memb={<Fig t={t} id="member" x={1262} y={972} gh={690} feel={all ? 'think' : asks ? 'think' : 'calm'} lx={all ? -0.9 : 0.8} ly={all ? 0.6 : 0} seed={1.7} />}
          man={
            asks ? (
              <Fig t={t} id="mansink" x={176} y={1130} gh={800} feel={t < him ? 'shock' : 'worry'} lx={all ? 0.8 : 0.9} ly={all ? 0.8 : 0} />
            ) : (
              <Fig t={t} id="manask" flip x={190} y={1130} gh={800} feel="calm" lx={0.8} ly={-0.4} talk={t > wd(15, 'Both') && t < hd} />
            )
          }
          shop={<Fig t={t} id={t > how - 0.25 ? 'shopsign' : 'shopgift'} x={t > how - 0.25 ? 1700 : 1650} y={1130} gh={800} feel={all ? 'think' : 'proud'} lx={-0.9} ly={all ? 0.5 : 0} talk={t > wd(15, 'How') && t < him + 0.45} />}
          desk={
            <g>
              <Lamp x={64} y={800} s={0.8} on={lampL} />
              <Lamp x={1862} y={800} s={0.8} on={lampL} />
              <Brick t={t} x={420} y={756} w={200} lx={kf(t, [[ev, 0.8], [ev + 0.3, 0.8], [gu - 0.2, -0.9], [gu + 0.3, 0.9], [gu + 0.9, -0.7]])} ly={t > gu ? 0.5 : -0.4} wide={t > gu - 0.1 ? 0.75 : 0} sweat={t > gu + 0.1 ? cl((t - gu - 0.1) / 1.3) : 0} />
            </g>
          }
        />
        {b > 0 && (
          <g transform={`translate(1040 152) scale(${b * 0.76})`}>
            <circle cx={520} cy={226} r={14} fill="#fff" {...O} strokeWidth={5} />
            <circle cx={452} cy={170} r={19} fill="#fff" {...O} strokeWidth={5} />
            <circle cx={376} cy={98} r={27} fill="#fff" {...O} strokeWidth={5} />
            <path d="M-330 40Q-390 -30 -310 -90Q-290 -180 -170 -164Q-90 -220 10 -178Q130 -216 200 -150Q330 -140 320 -50Q380 20 300 70Q250 130 140 108Q40 150 -60 114Q-200 150 -260 96Q-330 96 -330 40Z" fill="#ffffff" {...O} strokeWidth={6} />
            <g opacity={0.92}>
              <Carton t={t} x={40} y={66} w={210} open={1} />
              <Brick t={t} x={36} y={mix(-104, -6, pr(t, put, wd(15, 'in') + 0.15))} w={104} shut={1} />
              <Carton t={t} x={40} y={66} w={210} open={0.12} />
              <Hand x={92} y={mix(-126, -44, pr(t, put, wd(15, 'in') + 0.15)) - 60 * pr(t, wd(15, 'in') + 0.2, him + 0.3)} s={0.34} a={196} kind="hold" />
            </g>
            <rect x={-306} y={-120} width={610} height={214} rx={60} fill="none" stroke="#a9b6c6" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" />
            <Txt x={-196} y={44} s={150} c="#a98be0">
              ?
            </Txt>
          </g>
        )}
      </Set>
    </g>
  );
};

/* 16  Then the commission reads the bill, down to that fifteen-digit number. Every phone has its own. So where is this phone? */
const S16: React.FC<T> = ({t}) => {
  const rd = wd(16, 'reads'),
    bl = wd(16, 'bill') + 0.12,
    num = wd(16, 'number'),
    ev = wd(16, 'Every') - 0.15,
    own = wd(16, 'own'),
    so = wd(16, 'So') - 0.1,
    wh = wd(16, 'where'),
    ph = wd(16, 'phone', 2);
  const v1 = fly(t, [[L(16) - 0.4, 1000, 480, 1.6], [rd, 1010, 440, 1.9], [bl, 950, 420, 2.5]]);
  const by = kf(t, [[bl, 1210], [bl + 0.35, 1130], [num - 0.35, -420], [ev + 0.3, -440]]);
  const v3 = fly(t, [[ev, 960, 560, 1.02], [so, 960, 560, 1.1], [wh, 940, 560, 1.12], [LE(16) + 1.2, 1080, 540, 1.32]]);
  const go = pr(t, wd(16, 'its') - 0.2, own + 0.35);
  const D: [number, number][] = [...Array(15)].map((_, i) => [424 + i * 49 + Math.floor(i / 3) * 22, 300]);
  const px = 800,
    py = 640,
    ring = (i: number): [number, number] => {
      const q = (i / 15) * 1140;
      return q < 190 ? [px - 95 + q, py - 190] : q < 570 ? [px + 95, py - 190 + (q - 190)] : q < 760 ? [px + 95 - (q - 570), py + 190] : [px - 95, py + 190 - (q - 760)];
    };
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s16"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="hearing" v={v1}>
                <Court t={t} pres={<Fig t={t} id="president" x={962} y={960 - 12 * pr(t, rd - 0.2, rd + 0.2)} gh={690} feel="think" lx={-0.6} ly={0.9} top={<Sheet />} />} memb={<Fig t={t} id="member" x={1240 - 40 * pr(t, rd, rd + 0.5)} y={972} gh={690} a={-4 * pr(t, rd, rd + 0.5)} feel="think" lx={-0.9} ly={0.6} seed={1.7} />} />
              </Set>
            ),
          },
          {
            a: bl,
            k: 'up',
            el: () => (
              <g>
                <Place id="hearing" v={fly(t, [[bl, 960, 500, 1.5], [ev, 960, 620, 1.7]])} />
                <rect width={1920} height={1080} fill="#fffdf6" opacity={0.35} />
                <Bill t={t} x={960} y={by} w={1650} copy hot={0.3 + 0.7 * pr(t, num - 0.3, num)} />
              </g>
            ),
          },
          {
            a: ev,
            k: 'cut',
            el: () => (
              <Set id="balance" v={v3}>
                {/* one number belongs to one phone */}
                <g opacity={1 - 0.75 * pr(t, so, so + 0.4)}>
                  <rect x={376} y={236} width={870} height={104} rx={22} fill="#fffdf6" {...O} strokeWidth={6} />
                  <Txt x={400} y={222} s={34} c={INKY} anchor="start">
                    the copy of the bill
                  </Txt>
                </g>
                <rect x={px - 95} y={py - 190} width={190} height={380} rx={30} fill="#eef4fa" fillOpacity={0.75} stroke="#8ea2b6" strokeWidth={9} strokeDasharray="22 16" strokeDashoffset={-t * 24} />
                {t > wh - 0.1 && (
                  <g transform={`translate(${px} ${py}) scale(${popIn(t, wh - 0.1) * (1 + 0.04 * sn(t, 1.1))})`}>
                    <Txt x={0} y={74} s={210} c="#7a5cc4">
                      ?
                    </Txt>
                  </g>
                )}
                {D.map(([x, y], i) => {
                  const q = cl(go * 1.6 - i * 0.04),
                    [rx, ry] = ring(i),
                    X = mix(x, rx, q),
                    Y = mix(y, ry, q) + Math.sin(q * Math.PI) * 60;
                  return (
                    <g key={i} transform={`translate(${X} ${Y})`}>
                      <circle r={24} cy={-10} fill="#fff3b0" {...O} strokeWidth={4} />
                      <Txt x={0} y={4} s={38} c={INKY}>
                        {'001122334455667'[i]}
                      </Txt>
                    </g>
                  );
                })}
                <Point t={t} a={own - 0.1} b={so + 0.1} x={px - 128} y={py + 20} dx={-250} dy={-90} s={42}>
                  only this phone
                </Point>
                {/* the phones next to it each have another number */}
                {t < so + 0.2 &&
                  [0, 1].map((i) => (
                    <g key={i} transform={`translate(${1220 + i * 330} ${py}) scale(${popIn(t, ev + 0.1 + i * 0.2) * (1 - pr(t, so - 0.15, so + 0.1, ei))})`}>
                      <Phone t={t} x={0} y={0} w={170} c={['#c3a9f2', '#9edfc0'][i]} a={sn(t, 3, i * 0.3) * 1.5} />
                      <g transform={`translate(0 226)`}>
                        <Txt x={0} y={14} s={34} c={INKY}>
                          its own number
                        </Txt>
                      </g>
                    </g>
                  ))}
                {t > so - 0.1 && <Fig t={t} id="shopshock" x={1420} y={mix(2250, 1500, pr(t, so - 0.1, so + 0.5, eo))} gh={1230} feel={t > ph - 0.1 ? 'shock' : 'calm'} lx={t > ph - 0.1 ? sn(t, 0.9) : -0.9} ly={t > ph ? 0 : 0.2} />}
              </Set>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 17  In the shopkeeper's own drawer. Its box was in the window, with a brick inside, so that the fan could not blow it over. One busy Saturday, he sold it. */
const S17: React.FC<T> = ({t}) => {
  const dr = wd(17, 'drawer'),
    its = wd(17, 'Its') - 0.15,
    win = wd(17, 'window'),
    br = wd(17, 'brick'),
    ins = wd(17, 'inside'),
    fan = wd(17, 'fan'),
    ov = wd(17, 'over'),
    one = wd(17, 'One'),
    sat = wd(17, 'Saturday'),
    sold = wd(17, 'sold');
  const v1 = fly(t, [[L(17) - 0.4, 1240, 560, 1.3], [dr - 0.25, 1360, 590, 1.62], [its, 1380, 600, 1.72]]);
  const o = pr(t, dr - 0.3, dr + 0.15, back);
  const v2 = fly(t, [[its, 860, 620, 1.75], [br, 860, 600, 2.15], [ov, 870, 610, 1.95], [sold, 880, 620, 1.85], [LE(17) + 0.6, 800, 610, 2.1]]);
  // before the brick the wind tips the box over, twice; after it nothing moves
  const tip = kf(t, [[win - 0.25, 0], [win + 0.05, 82], [win + 0.3, 82], [win + 0.45, 0], [br - 0.6, 0], [br - 0.46, 50], [br - 0.35, 0]]);
  const heavy = t > ins - 0.1,
    hb = pr(t, br - 0.25, ins - 0.05, ei),
    lift = pr(t, sold - 0.1, sold + 0.5, ei),
    lidOn = pr(t, ins, ins + 0.3, eo);
  const bxX = 940;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s17"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="shop" v={v1}>
                <Behind id="17" y={732}>
                  <Fig t={t} id="shopshock" x={1330} y={1130} gh={860} feel="shock" lx={0.5} ly={1} />
                </Behind>
                <path d="M1262 768H1542V868H1262Z" fill="#8f7a5e" opacity={o > 0.05 ? 1 : 0} />
                {o > 0.05 && (
                  <g>
                    <path d={`M1270 775H1535L${1535 + 18 * o} ${775 + 92 * o}H${1270 - 18 * o}Z`} fill="#eef4fa" {...O} strokeWidth={4} />
                    <Glow x={1402} y={820} r={210 * o} c="#fff2a8" o={0.95} />
                    <g transform={`translate(1402 ${790 + 34 * o})`}>
                      <Phone t={t} x={0} y={0} w={44} a={90} c="#8fc9f2" />
                    </g>
                    <g transform={`translate(${1270 - 18 * o} ${775 + 80 * o}) scale(${(265 + 36 * o) / 265} 1)`}>
                      <rect x={0} y={0} width={265} height={88} rx={4} fill="url(#pWood)" {...O} strokeWidth={5} />
                      <rect x={94} y={34} width={78} height={14} rx={7} fill="url(#pSilver)" {...O} strokeWidth={4} />
                    </g>
                    <g transform={`translate(1402 ${676}) scale(${popIn(t, dr + 0.1)})`}>
                      <path d="M-14 24L0 92L14 24Z" fill="#fffdf6" {...O} strokeWidth={4} />
                      <rect x={-172} y={-26} width={344} height={52} rx={14} fill="#fffdf6" {...O} strokeWidth={5} />
                      <Digits x={0} y={11} s={29} hot={1} />
                    </g>
                  </g>
                )}
              </Set>
            ),
          },
          {
            a: its,
            k: 'iris',
            x: 960,
            y: 700,
            el: () => (
              <g>
                <Set id="street" v={v2}>
                  <Fan t={t} x={700} y={682} s={0.74} />
                  <Wind t={t} x={775} y={560} l={300} h={110} n={6} />
                  <g transform={`translate(0 ${-lift * 560})`}>
                    <g transform={`rotate(${tip} ${bxX + 62} 680) translate(${tip > 0 ? sn(t, 0.4) * 2 : 0} 0)`}>
                      <Carton t={t} x={bxX} y={664} w={130} open={heavy ? 0.1 : 1} />
                      {(t < ins + 0.05 && t > br - 0.35) || t > ov ? (
                        <g>
                          <clipPath id="bx17">
                            <rect x={bxX - 300} y={0} width={600} height={655} />
                          </clipPath>
                          <g clipPath="url(#bx17)">
                            <Brick t={t} x={bxX} y={t > ov ? mix(660, 634, pr(t, ov, ov + 0.3, back)) : mix(420, 640, hb)} w={92} lx={-1} ly={t > sold ? 0.6 : -0.3} />
                          </g>
                        </g>
                      ) : null}
                      {heavy && <Lid x={bxX} y={mix(400, t > ov ? 592 : 634, lidOn) + (t > ov ? -6 : 0)} w={134} a={t > ov ? -5 : 0} />}
                    </g>
                    {t > sold - 0.45 && <Hand x={bxX + 12} y={mix(420, 560, pr(t, sold - 0.45, sold - 0.1, eo))} s={0.62} a={184} kind="hold" sleeve="#ffffff" skin="#d89a62" />}
                  </g>
                  {t > br - 0.5 && t < ins + 0.45 && <Hand x={bxX + 4} y={mix(mix(300, 385, pr(t, br - 0.5, br - 0.25)), 600, hb) - 380 * pr(t, ins, ins + 0.4)} s={0.55} a={184} kind="hold" sleeve="#ffffff" skin="#d89a62" />}
                </Set>
                <path d="M0 0H1920V1080H0ZM90 70V1010H1830V70Z" fillRule="evenodd" fill="#ffffff" opacity={0.9} />
                <rect x={90} y={70} width={1740} height={940} rx={6} fill="none" stroke="#c3a9f2" strokeWidth={10} strokeDasharray="4 32" strokeLinecap="round" />
                <Tag t={t} a={its + 0.4} b={one - 0.1} x={420} y={150} s={42} c="#ffffff" fg={INKY}>
                  before the sale
                </Tag>
                <Tag t={t} a={sat - 0.1} x={450} y={150} s={42} c="#ffffff" fg={INKY}>
                  Saturday, 14 March
                </Tag>
                <Pop t={t} a={sold} x={1440} y={210} s={110} c={GOLD}>
                  sold!
                </Pop>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 18  Nobody was a thief. Nobody had checked. A commission can order ... repair, replace or refund. ... But that is no promise ... proof, months, appeal. */
const S18: React.FC<T> = ({t}) => {
  const th = wd(18, 'thief'),
    ch = wd(18, 'checked'),
    ac = wd(18, 'A') < ch ? wd(18, 'A', 2) : wd(18, 'A'),
    R = [wd(18, 'repair'), wd(18, 'replace'), wd(18, 'refund')],
    ph = wd(18, 'phone'),
    but = wd(18, 'But') - 0.2,
    pm = wd(18, 'promise'),
    pf = wd(18, 'proof'),
    mo = wd(18, 'months'),
    ei2 = wd(18, 'either'),
    ap = wd(18, 'appeal');
  const cA = ac - 0.15;
  const v1 = fly(t, [[L(18) - 0.4, 960, 560, 1.03], [th, 960, 570, 1.1], [ch, 960, 590, 1.15], [cA, 960, 590, 1.17]]);
  const v2 = fly(t, [[cA, 1060, 430, 1.6], [R[0], 1040, 470, 1.35], [ph, 1010, 520, 1.45], [but, 1000, 530, 1.5]]);
  const v3 = fly(t, [[but, 960, 545, 1.07], [pm + 0.5, 960, 545, 1.02], [ap, 960, 545, 1.03], [LE(18) + 0.7, 960, 550, 1.05]]);
  const pick = pr(t, ph - 0.15, ph + 0.25, back);
  const relief = pr(t, th, th + 0.5) * (1 - pr(t, ch - 0.3, ch));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s18"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="hearing" v={v1}>
                <Court
                  t={t}
                  pres={<Fig t={t} id="president" x={962} y={960} gh={690} feel="calm" lx={t > ch ? 0 : 0.6} top={<Sheet />} />}
                  man={<Fig t={t} id="mansink" x={330} y={1130 + relief * 10} gh={800} feel={t > ch - 0.1 ? 'flat' : t > th ? 'happy' : 'worry'} lx={t > ch - 0.1 ? 0.3 : 0.9} ly={t > ch - 0.1 ? 1 : 0} />}
                  shop={<Fig t={t} id="shopgift" x={1600} y={1130 + relief * 10} gh={800} feel={t > ch - 0.1 ? 'flat' : t > th ? 'calm' : 'worry'} lx={-0.9} ly={t > ch - 0.1 ? 1 : 0} />}
                  desk={
                    <g>
                      <Brick t={t} x={478} y={762} w={150} lx={-0.4} ly={t > ch ? 0.8 : 0} />
                      <Phone t={t} x={1470} y={796} w={52} a={84} c="#8fc9f2" />
                    </g>
                  }
                />
              </Set>
            ),
          },
          {
            a: cA,
            k: 'cut',
            el: () => (
              <Set id="hearing" v={v2}>
                <Court t={t} pres={<Fig t={t} id="president" x={962} y={960} gh={690} feel={t > ph ? 'happy' : 'calm'} lx={0} ly={t > R[0] ? 0.7 : 0} talk={t > ac && t < R[0] - 0.2} top={<Sheet />} />} memb={<Fig t={t} id="member" x={1262} y={972} gh={690} feel="calm" lx={-0.8} ly={t > R[0] ? 0.6 : 0} seed={1.7} />} />
                {(['repair', 'replace', 'refund'] as const).map((n, i) => {
                  const p = popIn(t, R[i] - 0.12),
                    me = i === 1,
                    y = 722 - (me ? 34 * pick : 0);
                  return p <= 0 ? null : (
                    <g key={n} transform={`translate(${710 + i * 300} ${y}) scale(${Math.abs(p) * (1 + (me ? 0.12 : -0.06) * pick)} ${p * (1 + (me ? 0.12 : -0.06) * pick)})`} >
                      {me && pick > 0 && <Glow x={0} y={0} r={230} c="#fff0a0" o={pick} />}
                      <rect x={-120} y={-118} width={240} height={250} rx={22} fill={['#e3f2fd', '#fff6d8', '#f0e8fd'][i]} {...O} strokeWidth={6} />
                      <Txt x={0} y={108} s={44} c={INKY}>
                        {n}
                      </Txt>
                      {i === 0 && (
                        <g transform={`rotate(${-35 + sn(t, 1.6) * 8})`} {...O} strokeWidth={5}>
                          <path d="M-14 -60Q-44 -78 -40 -104L-20 -90L-2 -100V-122Q30 -112 26 -78Q22 -62 14 -58V46Q0 62 -14 46Z" transform="translate(4 26)" fill="url(#pSilver)" />
                        </g>
                      )}
                      {i === 1 && <Phone t={t} x={0} y={-24} w={66} a={sn(t, 2.2) * 5} c="#8fc9f2" />}
                      {i === 2 && [0, 1, 2].map((k) => <Coin key={k} x={(k - 1) * 40} y={10 - k * 22 + sn(t, 1.8, k * 0.2) * 3} r={40} f={0.55} />)}
                      {!me && pick > 0 && <rect x={-120} y={-118} width={240} height={250} rx={22} fill="#fffaf0" opacity={cl(0.6 * pick)} />}
                    </g>
                  );
                })}
              </Set>
            ),
          },
          {
            a: but,
            k: 'up',
            el: () => (
              <Set id="terraces" v={v3}>
                <Clouds t={t} y={130} c="#ffffff" o={0.8} n={3} />
                <g transform={`translate(${mix(-900, 960, pr(t, but, pm + 0.1, eo)) + (t - pm) * 9} 150)`}>
                  <g fill="#ffffff" {...O} strokeWidth={6}>
                    <path d="M-330 60Q-400 10 -320 -40Q-300 -110 -190 -90Q-110 -150 0 -100Q120 -150 200 -86Q320 -100 330 -30Q400 20 320 60Z" />
                  </g>
                  <Txt x={0} y={20} s={70} c={INKY}>
                    no promise
                  </Txt>
                </g>
                {t > ap - 0.45 && (
                  <g>
                    <path d="M200 660C480 300 1100 380 1530 520" fill="none" stroke={INKY} strokeWidth={34} strokeLinecap="round" strokeDasharray="1500" strokeDashoffset={1500 * (1 - pr(t, ap - 0.45, ap + 0.15))} />
                    <path d="M200 660C480 300 1100 380 1530 520" fill="none" stroke={GOLD} strokeWidth={20} strokeLinecap="round" strokeDasharray="1500" strokeDashoffset={1500 * (1 - pr(t, ap - 0.45, ap + 0.15))} />
                    <path transform={`translate(1536 522) rotate(19) scale(${popIn(t, ap + 0.05)})`} d="M-30 -46L54 0L-30 46Z" fill={GOLD} {...O} strokeWidth={8} />
                  </g>
                )}
                <Fig t={t} id="manask" flip x={500} y={990} gh={450} feel="calm" lx={0.7} ly={-0.5} />
                <Fig t={t} id="shopgift" x={1380} y={990} gh={450} feel="calm" lx={-0.8} ly={-0.5} seed={1.1} />
                {t > ei2 - 0.35 && t < ap - 0.4 && [500, 1395].map((x) => <path key={x} transform={`translate(${x} ${478 - hop(t, 0.5, 18)})`} d="M-20 -26H20V0H38L0 34L-38 0H-20Z" fill="#b79bea" {...O} strokeWidth={6} />)}
                {/* proof */}
                <g transform={`translate(740 ${mix(1500, 850, pr(t, pf - 0.35, pf + 0.1, back))})`}>
                  <Bill x={0} y={-30} w={170} a={-5} copy />
                </g>
                {/* months */}
                {t > mo - 0.5 &&
                  ['1', '2', '3', '4', '5'].map((n, i) => {
                    const q = pr(t, mo - 0.5 + i * 0.13, mo + 0.9 + i * 0.22, eo);
                    return <Leaf key={n} n={n} x={mix(960, 900 + i * 74, q)} y={mix(1200, 900 - i * 62, q) + sn(t, 2.2, i * 0.2) * 7} s={0.62 * q + 0.05} a={mix(60, (i - 2) * 9, q) + sn(t, 2.6, i * 0.3) * 5} />;
                  })}
              </Set>
            ),
          },
        ]}
      />
      {t > pf - 0.1 && (
        <g>
          <Tag t={t} a={pf - 0.05} x={600} y={1036} s={42} c="#ffffff" fg={INKY}>
            needs proof
          </Tag>
          <Tag t={t} a={mo - 0.05} x={1030} y={1036} s={42} c="#ffffff" fg={INKY}>
            can take months
          </Tag>
          <Tag t={t} a={ap - 0.05} x={1540} y={1036} s={42} c="#ffffff" fg={INKY}>
            either side can appeal
          </Tag>
        </g>
      )}
    </g>
  );
};

/* 19  So they take the family photo again. His grandmother is eighty and a half. In the middle sits the brick. By now, it is family. */
const S19: React.FC<T> = ({t}) => {
  const pho = wd(19, 'photo'),
    his = wd(19, 'His') - 0.2,
    half = wd(19, 'half'),
    inn = wd(19, 'In') - 0.15,
    br = wd(19, 'brick'),
    fam = wd(19, 'family', 2);
  const v1 = fly(t, [[L(19) - 0.4, 960, 540, 1.15], [pho, 940, 520, 1.3], [his, 940, 520, 1.35]]);
  const v2 = fly(t, [[his, 1000, 540, 1.12], [half, 1080, 500, 1.1], [inn, 960, 540, 1.04]]);
  const v3 = fly(t, [[inn, 960, 560, 1.06], [br, 960, 610, 1.3], [fam, 960, 640, 1.7], [LE(19) + 0.6, 960, 650, 1.85]]);
  const flash = t > br ? Math.max(0, 1 - (t - br) / 0.4) : 0,
    snap = t > br - 0.02 && t < br + 0.9;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s19"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="party" v={v1}>
                <Behind id="19" y={800}>
                  <Fig
                    t={t}
                    id="manphoto"
                    x={940}
                    y={1300}
                    gh={1060}
                    feel={t > pho - 0.1 ? 'laugh' : 'happy'}
                    held={
                      <g transform={`translate(0 ${mix(420, 0, pr(t, L(19) - 0.3, L(19) + 0.15, back))})`}>
                        <Phone t={t} x={267} y={330} w={84} a={90} c="#8fc9f2" on={0} />
                        <rect x={190} y={296} width={154} height={68} rx={10} fill="#a9d6f5" />
                        <circle cx={212} cy={314} r={8} fill="#2a3a55" {...O} strokeWidth={3} />
                      </g>
                    }
                  />
                </Behind>
                <Cake t={t} x={1440} y={850} s={0.7} />
                <Twinkle t={t} a={pho} x={940} y={500} r={240} />
              </Set>
            ),
          },
          {
            a: his,
            k: 'push',
            el: () => (
              <Set id="party" v={v2}>
                <Family t={t} half={t < half - 0.1 ? 0 : popIn(t, half - 0.1, 0.5)} />
              </Set>
            ),
          },
          {
            a: inn,
            k: 'cut',
            el: () => (
              <g>
                <Set id="party" v={v3}>
                  <Family t={t} half={1} laugh={!snap} shut={snap} cake={false} />
                  <Cushion x={960} y={826} w={300} />
                  <Brick t={t} x={952} y={mix(420, 762, pr(t, wd(19, 'middle') - 0.2, wd(19, 'sits') + 0.1, ei))} w={186} hat wide={snap ? 1 : t > fam ? 0.15 : 0} seed={0.4} />
                </Set>
                <path d="M0 0H1920V1080H0ZM56 50V946H1864V50Z" fillRule="evenodd" fill="#fffdf6" />
                <rect x={56} y={50} width={1808} height={896} fill="none" {...O} strokeWidth={5} />
                <Txt x={960} y={1036} s={58} c={INKY} o={pr(t, fam - 0.2, fam + 0.2)}>
                  the family
                </Txt>
                <rect width={1920} height={1080} fill="#ffffff" opacity={flash} />
              </g>
            ),
          },
        ]}
      />
      <Bits t={t} a={L(19) - 0.4} n={24} seed={5} />
    </g>
  );
};

/* 20  But a week later, the shopkeeper is at their door, with a beautiful box of his own. He ordered a watch. Inside is a potato. ... a consumer too. */
const S20: React.FC<T> = ({t}) => {
  const sk = wd(20, 'shopkeeper'),
    dr = wd(20, 'door'),
    box = wd(20, 'box'),
    ord = wd(20, 'He') - 0.15,
    wa = wd(20, 'watch'),
    ins = wd(20, 'Inside'),
    po = wd(20, 'potato'),
    wh = wd(20, 'When') - 0.15,
    con = wd(20, 'consumer');
  const op = pr(t, sk - 0.35, sk + 0.35);
  const v1 = fly(t, [[L(20) - 0.4, 1300, 600, 1.25], [sk, 1480, 670, 1.55], [box, 1480, 665, 1.68], [ord, 1480, 665, 1.72]]);
  const v2 = fly(t, [[ord, 960, 620, 1.12], [ins, 960, 660, 1.24], [po + 0.2, 960, 690, 1.36], [wh, 960, 695, 1.4]]);
  const v3 = knock(fly(t, [[wh, 1080, 560, 1.4], [con, 1100, 520, 1.6], [LE(20) + 0.6, 1080, 520, 1.5]]), t, con + 0.03, 6, 0.3);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s20"
        list={[
          {
            a: 0,
            el: () => (
              <Set id="home" v={v1}>
                {op > 0 && (
                  <g>
                    <clipPath id="door">
                      <rect x={1672} y={284} width={260} height={624} />
                    </clipPath>
                    <g clipPath="url(#door)">
                      <rect x={1672} y={284} width={260} height={624} fill="#cfeaff" />
                      <path d="M1672 760Q1800 700 1932 750V908H1672Z" fill="#b9dfc0" />
                      <g transform="translate(1740 420)" fill="#fff" opacity={0.9}>
                        <ellipse rx={60} ry={20} />
                        <ellipse cx={24} cy={-16} rx={34} ry={22} />
                      </g>
                      <path d="M1672 868H1932V908H1672Z" fill="#e9e2d4" />
                    </g>
                    <path d={`M1932 284L${mix(1672, 1886, op)} ${mix(284, 254, op)}V${mix(906, 950, op)}L1932 906Z`} fill="#eef0f3" {...O} strokeWidth={5} />
                    {op > 0.9 && <Brick t={t} x={1862} y={946} w={96} lx={-0.8} ly={-0.8} />}
                    <Fig
                      t={t}
                      id="shopgift"
                      x={mix(1960, 1716, pr(t, sk - 0.15, dr, eo))}
                      y={938}
                      gh={560}
                      feel={t > box ? 'proud' : 'happy'}
                      lx={-0.9}
                      ly={t > box - 0.2 && t < ord ? 0.4 : 0}
                      held={
                        <g>
                          <Carton t={t} x={84} y={384} w={230} open={0} />
                          <Lid x={84} y={336} w={236} />
                        </g>
                      }
                    />
                  </g>
                )}
                <Behind id="20" y={TABLE}>
                  <Fig t={t} id="granhold" x={1210} y={1140} gh={800} feel={op > 0.4 ? 'happy' : 'calm'} lx={0.9} />
                </Behind>
              </Set>
            ),
          },
          {
            a: ord,
            k: 'push',
            el: () => (
              <Set id="home" v={v2}>
                <Behind id="20b" y={TABLE}>
                  <Fig t={t} id="manopen" x={690} y={1190} gh={900} feel={t > po ? 'shock' : 'happy'} lx={0.8} ly={0.8} />
                  <Fig t={t} id="shopgift" x={1270} y={1190} gh={900} feel={t > po ? 'shock' : 'proud'} lx={-0.8} ly={0.9} />
                </Behind>
                {t < ins - 0.1 && t > wa - 0.3 && (
                  <g transform={`translate(960 560) scale(${popIn(t, wa - 0.3) * (1 - pr(t, ins - 0.35, ins - 0.12, ei))})`}>
                    <circle cx={-6} cy={190} r={13} fill="#fff" {...O} strokeWidth={5} />
                    <circle cx={-22} cy={150} r={22} fill="#fff" {...O} strokeWidth={5} />
                    <ellipse rx={176} ry={124} fill="#fff" {...O} strokeWidth={7} />
                    <g {...O} strokeWidth={5}>
                      <path d="M-28 -96H28L34 96H-34Z" fill="#3a4a66" />
                      <circle r={56} fill="url(#pSilver)" />
                      <circle r={42} fill="#fff" />
                      <path d={`M0 0V-28M0 0L${24 * Math.cos(t * 2)} ${24 * Math.sin(t * 2)}`} strokeWidth={6} />
                    </g>
                  </g>
                )}
                <Carton t={t} x={960} y={1010} w={330} open={pr(t, ins - 0.15, po - 0.05)} glow={pr(t, ins - 0.1, ins + 0.3) * (1 - pr(t, po, po + 0.5))}>
                  <Potato x={0} y={-72} w={190 * (0.7 + 0.3 * pr(t, po - 0.25, po + 0.1, back))} a={-6 + 5 * sn(t, 2.4)} strap />
                </Carton>
                <Lid x={960} y={mix(948, 500, pr(t, ins - 0.25, ins + 0.35, ei))} w={340} a={-14 * pr(t, ins - 0.25, ins + 0.35)} />
                <Brick t={t} x={700} y={1024} w={150} lx={0.95} ly={t > po ? -0.3 : 0.1} wide={t > po ? 0.4 : 0} />
              </Set>
            ),
          },
          {
            a: wh,
            k: 'cut',
            el: () => (
              <g>
                <Set id="home" v={v3}>
                  <Rays x={1120} y={600} n={16} r={1300} c="#ffdf7a" o={0.45 * pr(t, con, con + 0.4)} a={t * 7} />
                  <Behind id="20c" y={TABLE}>
                    <g transform={`translate(0 ${-12 * Math.sin(pr(t, con, con + 0.35, lin) * Math.PI)})`}>
                      <Fig t={t} id="shopgift" x={1120} y={1200} gh={940} feel={t > con + 0.4 ? 'happy' : t > con ? 'shock' : 'worry'} lx={t > con - 0.2 ? 0.2 : -0.6} ly={t > con - 0.2 ? 1 : 0.8} top={<Badge x={452} y={mix(-600, 424, pr(t, con - 0.35, con + 0.03, ei))} s={1.05} a={mix(-50, 5, pr(t, con - 0.35, con + 0.2))} />} />
                    </g>
                    <Fig t={t} id="granhold" x={690} y={1170} gh={820} feel={t > con ? 'happy' : 'calm'} lx={0.9} ly={0.1} />
                  </Behind>
                </Set>
                <Twinkle t={t} a={con + 0.03} x={1150} y={560} r={210} />
                <Pop t={t} a={con} x={520} y={150} s={78} c={GOLD}>
                  a consumer too
                </Pop>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 21  His grandmother puts on her glasses. This is a potato, she says. The shopkeeper smiles, and holds up a small piece of paper. Nobody has to ask for the bill. */
const S21: React.FC<T> = ({t}) => {
  const gl = wd(21, 'glasses'),
    po = wd(21, 'potato'),
    th = wd(21, 'The') - 0.15,
    up = wd(21, 'holds'),
    pp = wd(21, 'paper'),
    no = wd(21, 'Nobody') - 0.2,
    bill = wd(21, 'bill'),
    rec = LE(21) + 1.25;
  const v1 = fly(t, [[L(21) - 0.4, 900, 560, 1.05], [gl, 860, 480, 1.3], [th, 830, 430, 1.75]]);
  const v2 = fly(t, [[th, 1000, 580, 1.2], [up, 1040, 520, 1.35], [pp, 1130, 430, 1.75], [no, 1130, 430, 1.85]]);
  const v3 = fly(t, [[no, 960, 610, 1.2], [bill, 960, 590, 1.1], [rec + 0.4, 960, 590, 1.1]]);
  const raise = pr(t, up, wd(21, 'small'), back);
  const paper = (r: number) => <Bill watch x={mix(640, 612, r)} y={mix(210, 54, r)} w={150} a={-6 + sn(t, 2.6) * 2} glow={pr(t, pp - 0.2, pp + 0.2) * 0.9} />;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s21"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Place id="home_blur" v={v1} />
                <Set id="home_blur" v={v1}>
                  <Fig
                    t={t}
                    id="granlook"
                    x={1010}
                    y={1790}
                    gh={1650}
                    a={mix(-3, 0, pr(t, gl - 0.5, gl))}
                    feel={t > po + 0.4 ? 'proud' : 'think'}
                    lx={-0.4}
                    ly={0.5}
                    talk={t > wd(21, 'This') && t < po + 0.4}
                    top={
                      <Lens t={t} on={pr(t, gl + 0.05, gl + 0.3)}>
                        {(x, y) => <Potato x={x} y={y + 1} w={31} strap />}
                      </Lens>
                    }
                  />
                </Set>
                <Twinkle t={t} a={gl} x={880} y={425} r={150} />
              </g>
            ),
          },
          {
            a: th,
            k: 'cut',
            el: () => (
              <Set id="home" v={v2}>
                <Rays x={1310} y={330} n={16} r={1200} c="#ffdf7a" o={0.45 * pr(t, pp - 0.2, pp + 0.3)} a={t * 7} />
                <Behind id="21" y={TABLE}>
                  <Fig t={t} id="granlook" x={690} y={1140} gh={820} flip feel={t > pp ? 'happy' : 'calm'} lx={0.9} ly={t > up ? -0.3 : 0} />
                  <Fig t={t} id="shopgift" x={1090} y={1190} gh={900} feel={t > wd(21, 'smiles') - 0.1 ? 'happy' : 'calm'} lx={t > up && t < pp + 0.4 ? 0.7 : -0.8} ly={t > up ? -0.3 : 0} held={raise > 0 ? <g opacity={cl(raise * 4)}>{paper(raise)}</g> : undefined} top={<Badge x={452} y={424} s={1.05} a={5} />} />
                </Behind>
                <Carton t={t} x={880} y={1022} w={250} open={1}>
                  <Potato x={0} y={-72} w={190} a={-6} strap />
                </Carton>
                <Brick t={t} x={1150} y={1024} w={150} lx={0.7} ly={-1} />
              </Set>
            ),
          },
          {
            a: no,
            k: 'push',
            el: () => {
              const show = (k: number) => pr(t, bill - 0.45 + k * 0.1, bill - 0.05 + k * 0.1, back);
              return (
                <Set id="home" v={v3}>
                  <Behind id="21c" y={TABLE}>
                    <Fig t={t} id="manphoto" x={680} y={1190 - hop(t, 0.7, 8)} gh={870} feel="laugh" held={show(0) > 0 ? <Bill x={267} y={mix(560, 300, show(0))} w={84} a={-2 + sn(t, 2.4) * 2} /> : undefined} />
                    <Fig t={t} id="granhold" x={985} y={1160 - hop(t + 0.2, 0.7, 6)} gh={800} feel="laugh" held={show(1) > 0 ? <Bill x={219} y={mix(700, 470, show(1))} w={150} a={2 + sn(t, 2.8) * 2} /> : undefined} />
                    <Fig t={t} id="shopgift" x={1290} y={1200 - hop(t + 0.35, 0.7, 8)} gh={880} feel="laugh" held={<Bill watch x={612} y={54} w={150} a={-6 + sn(t, 2.6) * 2} glow={0.4} />} top={<Badge x={452} y={424} s={1.05} a={5} />} />
                  </Behind>
                  {/* the brick has found its work: it holds the bills down */}
                  <g transform="translate(960 1052)">
                    {[-6, 4, -2].map((a, i) => (
                      <path key={i} transform={`translate(${i * 8 - 8} ${-i * 7}) rotate(${a * 0.4})`} d="M-150 0L-120 -34H130L162 0Z" fill={i % 2 ? '#eef5fb' : '#fffdf6'} {...O} strokeWidth={4} />
                    ))}
                    <Brick t={t} x={0} y={-76} w={190} lx={kf(t, [[no, -0.8], [bill, 0.8], [bill + 0.8, 0]])} ly={-0.3} />
                  </g>
                  <Carton t={t} x={660} y={1040} w={200} open={1}>
                    <Potato x={0} y={-72} w={190} a={-6} strap />
                  </Carton>
                  <Twinkle t={t} a={bill} x={960} y={560} r={420} n={11} />
                </Set>
              );
            },
          },
        ]}
      />
      <Bits t={t} a={bill} n={40} seed={9} />
      <Recap t={t} a={rec} rows={['Paying is not the end: you still have rights', 'Always ask for the bill. It is your proof', 'Complain: the shop first, then call 1915', 'Then a commission: district, state, national', 'It needs proof, can take months, no promise']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fff6d8', 960, 540]},
  {C: S2, from: ['#8fc9f2', 1000, 700]},
  {C: S3, from: ['#c3a9f2', 760, 420]},
  {C: S4, k: 'zoom'},
  {C: S5, from: ['#ffe08a', 960, 800]},
  {C: S6, k: 'dis'},
  {C: S7, from: ['#ffffff', 960, 560]},
  {C: S8, k: 'zoom'},
  {C: S9, k: 'dis'},
  {C: S10, from: ['#8fc9f2', 960, 700]},
  {C: S11, from: ['#ffe08a', 960, 600]},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#c3a9f2', 500, 700]},
  {C: S14, k: 'dis'},
  {C: S15, from: ['#ffe08a', 500, 700]},
  {C: S16, k: 'dis'},
  {C: S17, k: 'zoom'},
  {C: S18, from: ['#ffffff', 960, 540]},
  {C: S19, from: ['#ffe08a', 960, 760]},
  {C: S20, from: ['#8fc9f2', 1500, 600]},
  {C: S21, k: 'dis'},
];
