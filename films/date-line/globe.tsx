// The Earth of this film: soft, simplified land on a true sphere. No country borders anywhere, on purpose.
// North is up. lon = the longitude that faces us, tilt = how far north we look from (90 = from above the North Pole).
import React from 'react';
import {cl, rnd, sn} from '@kit';

const D = Math.PI / 180;
type V3 = [number, number, number];
export type G = {x: number; y: number; R: number; lon: number; tilt: number};
const vec = (lon: number, lat: number): V3 => [Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D), Math.cos(lat * D) * Math.cos(lon * D)];
/** from the Earth's own frame to the viewer's: x right, y up, z towards us */
const turn = (g: G) => {
  const c = Math.cos(g.lon * D),
    s = Math.sin(g.lon * D),
    ct = Math.cos(g.tilt * D),
    st = Math.sin(g.tilt * D);
  return ([a, b, d]: V3): V3 => {
    const x = a * c - d * s,
      z = a * s + d * c;
    return [x, b * ct - z * st, b * st + z * ct];
  };
};
/** where a place is on the screen; z > 0 means it is on the side that faces us. h = height above the ground */
export const gp = (g: G, lon: number, lat: number, h = 1): V3 => {
  const [x, y, z] = turn(g)(vec(lon, lat));
  return [g.x + x * g.R * h, g.y - y * g.R * h, z];
};

/* ---- land, as rough outlines [longitude, latitude] that are then rounded off ---- */
const E: [number, number][] = [[-5.5,36],[-9,37],[-9,43],[-2,43.5],[-1.5,46],[-4.5,48.3],[1.5,50.5],[5,53],[8,54],[8,57],[10.5,57.5],[10.5,54.5],[14,54],[19,54.5],[21,57.5],[24,59],[30,60],[22.5,60],[21.5,63],[25,65.5],[22,65.8],[17.5,62],[18.5,60],[16,56.5],[12.5,56],[11,59],[7,58],[5,61],[11,64.5],[16,69],[25,71],[32,69.8],[41,67],[38,64.5],[44,66],[46,68],[55,68.5],[60,69.5],[68,68.5],[70,73],[80,73.5],[95,76],[104,77.5],[113,74],[130,71],[140,72.5],[155,71],[170,70],[180,69],[190,66],[180,64.5],[177,62.5],[165,60],[163,57],[157,51],[155.5,57],[160,61],[155,59],[143,59.5],[136,55],[141,53],[140,48],[133,43],[128.5,40],[129.3,36],[126.5,34.5],[126,38],[121.5,40],[118,39],[122.3,37],[119.5,35],[122,31],[120,26.5],[114,22.5],[108.5,21.5],[106,19],[109,13],[107,10.5],[105,9],[103,11],[100.5,13.5],[99.5,10],[103,4.5],[104,1.5],[101,3],[98.5,8],[98,13],[97,17],[94,16],[94,19],[91.5,22.5],[88,21.7],[86.8,20.5],[82,16.5],[80,13.5],[79.8,10.3],[77.5,8.1],[76,10.5],[74.5,14.5],[72.8,19],[72.6,21.5],[70.5,20.9],[69,22.3],[67,24.8],[61.5,25.2],[57,26.8],[54,26.6],[51,28],[48.5,30],[50,27],[51.3,25],[54,24.2],[56.3,26],[59.5,22.5],[55,17.5],[45,12.8],[43,13],[42.5,16.5],[39,21.5],[35,28],[34.5,31.3],[35.8,35],[36,36.8],[30.5,36.5],[27,37],[26.5,40],[29,41.2],[35,42],[41,41.2],[38,44.5],[39,47],[34,45],[33,46.3],[30.5,46],[28,43.5],[28,41.6],[26,40.8],[23.5,40.3],[24,38],[22.5,36.6],[21,38.5],[19.5,41.5],[14,45],[12.5,44],[16,41.5],[18.3,40],[16.5,39.7],[16,38],[15.5,40],[11,42.5],[8.8,44.4],[4,43.4],[3,42],[0,39.5],[-0.5,38],[-2,36.8]];
const LAND: [number, number][][] = [
  E,
  [[-6,35.5],[0,36],[10,37],[11,33.5],[15,32],[20,31.5],[25,31.5],[32,31],[34,27.5],[37,21.5],[39,16],[43,11.5],[51,11.5],[48,5],[42,-1.5],[39.5,-6],[40.5,-14],[35,-20],[35,-24],[32.5,-28],[27,-33.5],[20,-34.8],[17.5,-31],[14.5,-22],[12,-16],[13.5,-9],[9,-1],[9.5,4],[4,6],[-2,5],[-8,4.5],[-13,8.5],[-17,14.5],[-16.5,20],[-13,27],[-10,30]],
  [[49.5,-12.5],[50.3,-16],[47,-25],[44,-24],[44.3,-17]],
  [[-5.5,50],[1.3,51.3],[0.3,53],[-2,55.8],[-2,57.6],[-5,58.5],[-5.5,56],[-3,54],[-4.5,52.5]],
  [[-6.2,52.3],[-6,55],[-9.5,54],[-10,52]],
  [[-22,64],[-14,64.8],[-16,66.4],[-23,66]],
  [[80,9.6],[81.8,7.5],[80.5,6],[79.8,8]],
  [[130,31.5],[132,34],[136,33.8],[140.5,35.5],[141.8,39.5],[141,41.3],[139.5,38.5],[136.5,36.8],[132.5,35.3],[130,33.3]],
  [[140.2,41.8],[143.5,42.2],[145.2,43.5],[141.7,45.3]],
  [[95.3,5.6],[98.5,3.8],[103.5,-0.5],[106,-3],[105.5,-5.8],[102,-4],[98.5,0.5]],
  [[105.3,-6.5],[110,-6.7],[114.4,-7.8],[114,-8.6],[108,-7.8]],
  [[109,1.5],[113,3.5],[117,6.8],[119,5],[117.5,1],[116,-3.8],[111.5,-3.2]],
  [[119.5,-5],[119.5,0],[121,1],[124.8,1.3],[121,0.2],[123,-1],[121.5,-2],[122.5,-5],[121,-4]],
  [[131,-1],[134.5,-0.8],[138,-1.7],[145,-4.5],[150.5,-10.3],[146,-8.5],[143,-9],[138,-8],[133,-4]],
  [[120.5,18.3],[122.2,18],[121.5,14.3],[124,12.5],[126.3,7],[123,8],[120,14]],
  [[114,-22],[118,-20.5],[122,-18],[126,-14],[130,-12],[136,-12],[136,-15],[140,-17.5],[142.3,-11],[145.5,-15],[149,-20.5],[153,-26],[153,-30.5],[150,-37],[146.5,-38.8],[140.5,-38],[137.5,-34],[132,-32],[124,-33.3],[118,-35],[115,-34],[115.5,-30]],
  [[145,-41],[148,-41],[147,-43.5]],
  [[173,-35],[175.5,-37],[178,-37.8],[175.5,-41.5],[173.8,-39.3]],
  [[172.7,-40.6],[174,-41.8],[171,-44.5],[168.5,-46.5],[167,-45.5],[171,-42]],
  [[-168,65.7],[-162,66.5],[-166,68.5],[-156,71.2],[-141,69.6],[-128,70],[-115,68],[-108,68],[-95,68],[-94,71.5],[-85,69.5],[-82,67.5],[-87,64.5],[-94,61],[-93,58.5],[-85,55.5],[-82,53],[-80,51.3],[-79,54.5],[-77,57.5],[-78,62],[-70,61],[-66,58.5],[-62,58],[-56,52.5],[-60,50],[-66,50],[-65,47.5],[-61,46],[-66,44],[-70,43.5],[-70.5,41.7],[-74,40.5],[-76,37],[-76,35],[-81,31.5],[-80.3,26],[-81.3,25.5],[-82.8,28.5],[-84.5,30],[-90,29.3],[-95,29],[-97.5,26],[-97.5,21.5],[-95,18.5],[-91,18.6],[-90.3,21],[-87,21.3],[-88,16],[-83.3,15],[-83.5,11],[-81,8.9],[-78.5,9.4],[-77.5,8.3],[-80,7.3],[-83,8.3],[-86,11.5],[-92,14.5],[-96,15.8],[-102,17.8],[-105.5,20.3],[-107,24],[-112.5,30],[-114.5,31.5],[-109.7,23],[-112,25.5],[-115,29],[-117.2,32.7],[-121,35],[-124,40],[-124,46.5],[-123,49],[-129,52.5],[-134,58],[-141,60],[-148,60.5],[-152,59.5],[-158,56.5],[-163,54.8],[-157.5,58.5],[-163,60],[-165,63]],
  [[-77.5,8.9],[-75,11],[-71.5,12.3],[-68,11],[-62,10.5],[-57,6],[-51.5,4.5],[-50,0],[-44,-2.5],[-38,-4],[-35,-7],[-37.5,-12],[-39,-17.5],[-41,-22],[-48,-25.5],[-49,-29],[-53.5,-34],[-57,-35],[-57.5,-38],[-62,-39],[-65,-42],[-66,-47],[-69,-51],[-68,-54.5],[-72,-53.5],[-75.5,-48],[-73.5,-40],[-71.5,-30],[-70.3,-18.5],[-76,-14],[-81,-5.5],[-80,-1],[-78.5,2],[-77.8,6]],
  [[-62,66],[-65,63],[-72,64.5],[-78,70],[-88,73],[-80,73.5],[-70,70.5]],
  [[-117,71],[-105,69],[-105,73],[-113,73]],
  [[-84.5,22],[-80,23],[-74.5,20.2],[-77.5,20]],
  [[-74,19],[-70,19.8],[-68.5,18.4],[-72,18]],
  [[52,71],[57,71],[68,76.8],[60,76]],
];
const ICE: [number, number][][] = [
  [[-45,60],[-40,65],[-25,69],[-20,74],[-18,80],[-32,83.5],[-60,82],[-68,76.5],[-58,75],[-53,69],[-52,64.5]],
  [[-88,77],[-75,79],[-62,82.5],[-85,82.5],[-92,80.5]],
  [...Array(24)].map((_, i) => [-180 + i * 15, [-78,-77,-74,-73,-73,-72,-70,-75,-76,-72,-70,-70,-69,-69,-67,-67,-68,-66,-66,-66,-66,-67,-70,-76][i]] as [number, number]),
];
const LAKE: [number, number][][] = [[[50,45],[53,46.5],[53,42],[53.5,37.5],[50,37.5],[49.5,41],[47.5,43.5]]];

const norm = ([a, b, c]: V3): V3 => {
  const l = Math.hypot(a, b, c) || 1;
  return [a / l, b / l, c / l];
};
const lerp = (a: V3, b: V3, q: number): V3 => norm([a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, a[2] + (b[2] - a[2]) * q]);
/** cut the corners once, and add points on long edges so that they bend with the ball */
const soft = (ring: [number, number][]): V3[] => {
  const p = ring.map(([a, b]) => vec(a, b)),
    out: V3[] = [];
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length],
      d = Math.acos(cl(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)) / D,
      n = Math.max(1, Math.ceil(d / 5));
    for (let k = 0; k <= n; k++) out.push(lerp(a, b, 0.22 + (0.56 * k) / n));
  });
  return out;
};
const cap = (lon: number, lat: number, r: number, wide = 1): V3[] => [...Array(20)].map((_, i) => vec(lon + (Math.cos((i / 20) * Math.PI * 2) * r * wide) / Math.max(0.3, Math.cos(lat * D)), lat + Math.sin((i / 20) * Math.PI * 2) * r));
const LANDV = LAND.map(soft),
  ICEV = ICE.map(soft),
  LAKEV = LAKE.map(soft);
const SAND = [cap(2, 23, 9, 1.7), cap(24, 23, 8, 1.3), cap(47, 22, 7), cap(62, 40, 6, 1.6), cap(100, 42, 6, 2), cap(132, -25, 8, 1.6), cap(-110, 34, 6), cap(20, -24, 6), cap(-69, -28, 5)],
  SAND2 = [cap(10, 22, 5, 3), cap(47, 21, 4), cap(132, -25, 5, 1.7), cap(102, 42, 3, 2.4)],
  WOOD = [cap(-62, -5, 11, 1.2), cap(21, 1, 8, 1.3), cap(100, 60, 6, 6), cap(-95, 54, 6, 3), cap(104, 15, 6), cap(113, 0, 6), cap(78, 19, 5, 1), cap(140, -5, 6)],
  SNOW = [cap(100, 74, 6, 4), cap(-100, 72, 6, 4), cap(86, 33.5, 2.4, 4), cap(20, 69, 3, 3)];
const CLOUD = [...Array(22)].map((_, i) => ({lon: rnd(i * 3.7) * 360, lat: (rnd(i * 5.3) - 0.5) * 120, r: 2.4 + rnd(i * 2.1) * 3, w: 2 + rnd(i * 9.1) * 2.4}));

const inside = (lon: number, lat: number) =>
  LAND.some((R) => {
    let q = false;
    for (let i = 0, j = R.length - 1; i < R.length; j = i++) if (R[i][1] > lat !== R[j][1] > lat && lon < ((R[j][0] - R[i][0]) * (lat - R[i][1])) / (R[j][1] - R[i][1]) + R[i][0]) q = !q;
    return q;
  });
const TOWNS = [...Array(900)].map((_, i) => [rnd(i * 1.31) * 360 - 170, rnd(i * 2.17) * 95 - 35] as [number, number]).filter(([a, b]) => b < 58 && inside(a, b)).slice(0, 130);
const TOWNV = TOWNS.map(([a, b]) => vec(a, b));

/** one closed shape on the ball; the part behind the edge is folded onto the edge */
const shape = (g: G, rings: V3[][]) => {
  const f = turn(g);
  let d = '';
  for (const ring of rings) {
    const p = ring.map(f);
    if (!p.some((q) => q[2] > 0)) continue;
    d += 'M' + p.map(([x, y, z]) => {
      const l = z < 0 ? 1 / (Math.hypot(x, y) || 1) : 1;
      return (g.x + x * l * g.R).toFixed(1) + ' ' + (g.y - y * l * g.R).toFixed(1);
    }).join('L') + 'Z';
  }
  return d;
};
/** a line from pole to pole. at = its longitude at each latitude; p0..p1 = how much of it is drawn, from the north down */
export const poleLine = (g: G, at: number | ((lat: number) => number), p0 = 0, p1 = 1, h = 1) => {
  let d = '',
    pen = false;
  const n = typeof at === 'number' ? 60 : 180;
  for (let i = 0; i <= n; i++) {
    const lat = 90 - 180 * (p0 + ((p1 - p0) * i) / n),
      [x, y, z] = gp(g, typeof at === 'number' ? at : at(lat), lat, h);
    if (z < -0.01) {
      pen = false;
      continue;
    }
    d += (pen ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    pen = true;
  }
  return d;
};
export const parallel = (g: G, lat: number, a: number, b: number, h = 1) => {
  let d = '',
    pen = false;
  for (let i = 0; i <= 60; i++) {
    const [x, y, z] = gp(g, a + ((b - a) * i) / 60, lat, h);
    if (z < 0) {
      pen = false;
      continue;
    }
    d += (pen ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    pen = true;
  }
  return d;
};
/** the part of the ball where the Sun is lower than k (k = 0: exactly the dark half) */
const dark = (g: G, sun: number, k: number) => {
  const s = turn(g)(vec(sun, 0)),
    q = Math.hypot(s[0], s[1]);
  if (q < 0.02) return '';
  const u = [s[0] / q, s[1] / q],
    w = [-u[1], u[0]],
    m = Math.sqrt(1 - k * k),
    c = (-k * s[2]) / (m * q);
  if (c > 1 || c < -1) return '';
  const f = Math.acos(c),
    pts: string[] = [];
  const put = (x: number, y: number) => pts.push((g.x + x * g.R * 1.004).toFixed(1) + ' ' + (g.y - y * g.R * 1.004).toFixed(1));
  let last: [number, number] = [0, 0],
    first: [number, number] = [0, 0];
  for (let i = 0; i <= 40; i++) {
    const a = -f + (2 * f * i) / 40,
      along = k * q - m * Math.cos(a) * s[2],
      side = m * Math.sin(a);
    const P: [number, number] = [along * u[0] + side * w[0], along * u[1] + side * w[1]];
    if (!i) first = P;
    last = P;
    put(...P);
  }
  // back along the edge, on the side away from the Sun
  const away = Math.atan2(-u[1], -u[0]),
    near = (a: number) => away + Math.atan2(Math.sin(a - away), Math.cos(a - away)),
    a1 = near(Math.atan2(last[1], last[0])),
    a0 = near(Math.atan2(first[1], first[0]));
  for (let i = 0; i <= 40; i++) put(Math.cos(a1 + ((a0 - a1) * i) / 40), Math.sin(a1 + ((a0 - a1) * i) / 40));
  return 'M' + pts.join('L') + 'Z';
};

export const Globe: React.FC<{t: number; g: G; id: string; sun?: number | null; grid?: number; line?: (lon: number) => number; gc?: string; halo?: boolean; children?: any}> = ({t, g, id, sun = null, grid = 0, line, gc = '#e9fbff', halo = true, children}) => {
  const {x, y, R} = g,
    land = shape(g, LANDV),
    ice = shape(g, ICEV),
    s = sun === null ? null : turn(g)(vec(sun, 0)),
    lx = s ? 0.5 + s[0] * 0.28 : 0.38,
    ly = s ? 0.42 - s[1] * 0.28 : 0.3,
    k = R / 400,
    big = Math.min(k, 1.6);
  const f = turn(g),
    N = R > 800 ? 44 : 16;
  return (
    <g>
      <defs>
        <radialGradient id={id + 'h'}>
          <stop offset=".8" stopColor="#8fe9ff" stopOpacity=".75" />
          <stop offset=".88" stopColor="#4fb4e0" stopOpacity=".3" />
          <stop offset="1" stopColor="#2a6fa8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id + 'o'} gradientUnits="userSpaceOnUse" cx={x + (lx - 0.5) * 2 * R} cy={y + (ly - 0.5) * 2 * R} r={R * 1.6}>
          <stop offset="0" stopColor="#6fd3e0" />
          <stop offset=".35" stopColor="#2b9dbd" />
          <stop offset=".75" stopColor="#176a94" />
          <stop offset="1" stopColor="#0c3f68" />
        </radialGradient>
        <radialGradient id={id + 'l'} gradientUnits="userSpaceOnUse" cx={x + (lx - 0.5) * 2 * R} cy={y + (ly - 0.5) * 2 * R} r={R * 1.6}>
          <stop offset="0" stopColor="#c3dd7c" />
          <stop offset=".5" stopColor="#86b85c" />
          <stop offset="1" stopColor="#4a8752" />
        </radialGradient>
        <clipPath id={id + 'c'}>
          <circle cx={x} cy={y} r={R} />
        </clipPath>
        <clipPath id={id + 'd'}>
          <path d={land || 'M0 0'} />
        </clipPath>
        <radialGradient id={id + 'e'}>
          <stop offset=".72" stopColor="#0a2148" stopOpacity="0" />
          <stop offset=".95" stopColor="#0a2148" stopOpacity=".34" />
          <stop offset="1" stopColor="#0a2148" stopOpacity=".5" />
        </radialGradient>
      </defs>
      {halo && <circle cx={x} cy={y} r={R * 1.2} fill={`url(#${id}h)`} />}
      <circle cx={x} cy={y} r={R} fill={`url(#${id}o)`} />
      <g clipPath={`url(#${id}c)`}>
        <path d={land} fill="none" stroke="#a8f0ec" strokeWidth={20 * big} strokeLinejoin="round" opacity=".28" />
        <path d={land} fill="none" stroke="#c9fbf2" strokeWidth={9 * big} strokeLinejoin="round" opacity=".4" />
        <path d={land} fill={`url(#${id}l)`} />
        <g clipPath={`url(#${id}d)`}>
          <path d={shape(g, WOOD)} fill="#3f8a4c" opacity=".55" />
          <path d={shape(g, SAND)} fill="#ecc777" opacity=".6" />
          <path d={shape(g, SAND2)} fill="#f8dc9a" opacity=".6" />
          <path d={shape(g, SNOW)} fill="#f4fbff" opacity=".75" />
        </g>
        <path d={land} fill="none" stroke="#1d4a3c" strokeWidth={2.6 * big} strokeLinejoin="round" />
        <path d={shape(g, LAKEV)} fill="#2b9dbd" stroke="#1d4a3c" strokeWidth={2 * big} />
        <path d={ice} fill="#f3fbff" stroke="#3f7391" strokeWidth={2.6 * big} strokeLinejoin="round" />
        {/* all lines of longitude, 15 degrees apart: 360 / 24 */}
        {grid > 0 && [...Array(24)].map((_, i) => {
          const L = i * 15 - 180,
            p = line ? line(L) : 1;
          return p <= 0 ? null : <path key={i} d={poleLine(g, L, 0, p)} fill="none" stroke={gc} strokeWidth={3.2 * big} strokeLinecap="round" opacity={0.75 * grid} />;
        })}
        <g fill="#ffffff" opacity=".5">
          {CLOUD.map((c, i) => (
            <path key={i} d={shape(g, [cap(c.lon + t * 0.5, c.lat, c.r * 0.5, c.w * 1.5), cap(c.lon + t * 0.5 - c.r * 0.6, c.lat + c.r * 0.5, c.r * 0.55, 1.6)])} opacity={0.55 + 0.35 * rnd(i)} />
          ))}
        </g>
        {sun !== null && [...Array(N)].map((_, i) => <path key={i} d={dark(g, sun, -0.24 + (i * 0.37) / N)} fill="#071238" opacity={1 - Math.pow(0.27, 1 / N)} />)}
        {s && TOWNV.map((n, i) => {
          const p = f(n),
            h = p[0] * s[0] + p[1] * s[1] + p[2] * s[2];
          return p[2] < 0.12 || h > -0.08 ? null : <circle key={i} cx={x + p[0] * R} cy={y - p[1] * R} r={(1.6 + 1.6 * rnd(i)) * Math.min(k, 2.2)} fill="#ffdf8a" opacity={cl(-h * 5) * (0.65 + 0.35 * sn(t, 1.6 + rnd(i) * 2, rnd(i * 3)))} />;
        })}
        <circle cx={x} cy={y} r={R} fill={`url(#${id}e)`} />
      </g>
      <circle cx={x} cy={y} r={R} fill="none" stroke="#0a2440" strokeWidth={5 * Math.min(big, 1.3)} />
      {children}
    </g>
  );
};
