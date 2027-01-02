// Where the faces, feet and hands of the ready-made people are, in the pixels of each picture.
// foot = [x, y] between the feet; e = [x, y, gap] the point between the eyes and half the distance between them; r = size of an eye;
// k = degrees the head leans; turn = how far the face is turned (-1 left, 1 right); side = profile, one eye;
// m = [dx, dy, width] of the mouth from e (false = a mouth is painted already); b = false: brows are painted; n = false: a nose is painted;
// ears: cheek = false where a beard or a moustache is; hand = [x, y] of the hand that holds things; say = [dx, dy, w] a mouth that opens over the painted one
export type FaceSpot = {
  foot: [number, number];
  e: [number, number, number];
  r: number;
  k?: number;
  turn?: number;
  side?: boolean;
  m?: [number, number, number] | false;
  b?: boolean;
  n?: boolean;
  cheek?: boolean;
  hand: [number, number];
  say?: [number, number, number];
  /** the far eye: [x, y, how narrow] when it does not sit at e + gap */
  far?: [number, number, number];
};
export type PersonInfo = {
  /** how tall, 1 = a grown-up man */
  tall: number;
  /** height of the standing picture in pixels: gives the scale for all poses */
  px: number;
  skin: string;
  hair: string;
  lash?: boolean;
  /** wears glasses: the red cheeks sit below them */
  specs?: boolean;
  /** how this person walks when there is no walking picture */
  poses: Record<string, FaceSpot>;
};
const SKIN = '#dc9560',
  DARK = '#3a2018',
  NAVY = '#1f2136';
export const CAST = {
  tara: {
    tall: 0.66, px: 1265, skin: SKIN, hair: DARK, lash: true,
    poses: {
      stand: {foot: [318, 1265], e: [322, 262, 60], r: 25, hand: [608, 840]},
      walk: {foot: [340, 1242], e: [455, 238, 0], r: 24, side: true, m: [16, 86, 40], hand: [645, 735]},
      point: {foot: [328, 1264], e: [402, 250, 56], r: 25, turn: 0.5, hand: [800, 335]},
      think: {foot: [278, 1265], e: [266, 246, 56], r: 25, k: 12, turn: -0.4, m: [0, 76, 36], hand: [215, 400]},
      cheer: {foot: [454, 1245], e: [484, 245, 56], r: 25, k: -10, turn: 0.4, hand: [815, 120]},
      sit: {foot: [318, 995], e: [318, 264, 60], r: 25, hand: [317, 800]},
      reach: {foot: [234, 1254], e: [325, 206, 0], r: 24, side: true, k: -24, m: [14, 84, 38], hand: [610, 175]},
      shock: {foot: [422, 1253], e: [444, 246, 56], r: 25, k: 9, turn: -0.5, hand: [810, 410]},
    },
  },
  kabir: {
    tall: 0.66, px: 1255, skin: SKIN, hair: NAVY,
    poses: {
      stand: {foot: [247, 1255], e: [248, 246, 50], r: 23, hand: [455, 800]},
      walk: {foot: [340, 1234], e: [432, 222, 0], r: 22, side: true, m: [14, 80, 38], hand: [607, 720]},
      point: {foot: [264, 1248], e: [310, 236, 47], r: 23, turn: 0.5, hand: [700, 300]},
      think: {foot: [224, 1256], e: [196, 240, 49], r: 23, k: -14, turn: 0.3, m: [0, 68, 32], hand: [217, 370]},
      cheer: {foot: [436, 1233], e: [450, 238, 48], r: 23, k: -9, turn: 0.4, hand: [750, 80]},
      sit: {foot: [303, 935], e: [303, 248, 50], r: 23, hand: [303, 720]},
      reach: {foot: [218, 1269], e: [293, 208, 0], r: 22, side: true, k: -25, m: [12, 80, 36], hand: [603, 150]},
      run: {foot: [510, 1155], e: [694, 232, 0], r: 22, side: true, k: 9, m: [14, 80, 38], hand: [857, 415]},
    },
  },
  meenu: {
    tall: 0.62, px: 1315, skin: SKIN, hair: DARK, lash: true,
    poses: {
      stand: {foot: [318, 1315], e: [312, 300, 62], r: 26, hand: [684, 190]},
      walk: {foot: [470, 1283], e: [548, 292, 57], r: 25, turn: 0.5, hand: [800, 555]},
      point: {foot: [331, 1309], e: [400, 290, 57], r: 25, turn: 0.5, hand: [794, 380]},
      laugh: {foot: [380, 1213], e: [192, 290, 56], r: 25, k: -12, turn: -0.4, hand: [352, 677]},
    },
  },
  joy: {
    tall: 0.65, px: 1330, skin: SKIN, hair: DARK, specs: true,
    poses: {
      stand: {foot: [319, 1330], e: [320, 291, 80], r: 25, m: [0, 94, 50], hand: [587, 874]},
      walk: {foot: [361, 1317], e: [460, 278, 45], r: 25, turn: 0.5, m: [8, 98, 46], far: [508, 272, 0.42], hand: [639, 815]},
      think: {foot: [287, 1331], e: [248, 296, 80], r: 25, k: -11, m: [4, 92, 42], hand: [139, 440]},
      cheer: {foot: [408, 1273], e: [373, 268, 77], r: 25, k: 11, turn: -0.3, m: [2, 94, 50], hand: [777, 235]},
    },
  },
  dadi: {
    tall: 0.9, px: 1313, skin: '#d28d5f', hair: '#9a9ba0', lash: true,
    poses: {
      stand: {foot: [215, 1313], e: [215, 152, 36], r: 15, hand: [220, 725]},
      point: {foot: [246, 1315], e: [278, 149, 32], r: 15, turn: 0.5, hand: [600, 400]},
      laugh: {foot: [239, 1309], e: [287, 148, 33], r: 15, turn: 0.4, m: false, n: false, hand: [633, 395]},
      sit: {foot: [400, 1179], e: [236, 151, 32], r: 15, turn: 0.5, hand: [540, 605]},
    },
  },
  dada: {
    tall: 0.97, px: 1321, skin: '#cf8a5c', hair: '#ffffff',
    poses: {
      stand: {foot: [248, 1321], e: [250, 165, 42], r: 14, b: false, n: false, m: false, cheek: false, say: [0, 76, 36], hand: [455, 640]},
      walk: {foot: [368, 1313], e: [366, 158, 33], r: 13, b: false, n: false, m: false, cheek: false, turn: 0.5, far: [401, 156, 0.8], say: [3, 75, 30], hand: [580, 720]},
      shrug: {foot: [467, 1317], e: [446, 163, 41], r: 14, k: -4, b: false, n: false, m: false, cheek: false, hand: [845, 330]},
      sit: {foot: [226, 1209], e: [414, 158, 33], r: 13, b: false, n: false, m: false, cheek: false, turn: -0.5, far: [379, 156, 0.8], say: [-3, 73, 30], hand: [97, 625]},
    },
  },
  mummy: {
    tall: 0.95, px: 1311, skin: SKIN, hair: NAVY, lash: true,
    poses: {
      stand: {foot: [237, 1311], e: [238, 176, 37], r: 16, hand: [434, 757]},
      point: {foot: [276, 1315], e: [306, 176, 33], r: 16, turn: 0.5, hand: [650, 375]},
      hips: {foot: [300, 1304], e: [254, 176, 36], r: 16, k: -8, hand: [413, 587]},
      bend: {foot: [195, 1216], e: [445, 190, 34], r: 16, k: 10, turn: 0.4, hand: [584, 610]},
    },
  },
  papa: {
    tall: 1, px: 1322, skin: SKIN, hair: NAVY,
    poses: {
      stand: {foot: [251, 1322], e: [252, 158, 38], r: 15, m: [0, 69, 30], cheek: false, hand: [446, 798]},
      carry: {foot: [346, 1303], e: [335, 156, 33], r: 15, turn: 0.5, m: [16, 67, 26], cheek: false, hand: [600, 590]},
      shock: {foot: [300, 1301], e: [226, 148, 34], r: 15, k: -18, turn: 0.4, m: false, cheek: false, hand: [566, 205]},
      cheer: {foot: [346, 1309], e: [347, 160, 38], r: 15, m: false, cheek: false, hand: [575, 59]},
    },
  },
  teacher: {tall: 0.95, px: 1245, skin: '#d08555', hair: NAVY, lash: true, poses: {stand: {foot: [299, 1245], e: [359, 162, 32], r: 15, turn: 0.5, hand: [694, 90]}}},
  baker: {tall: 1.06, px: 1307, skin: '#d08555', hair: NAVY, poses: {stand: {foot: [495, 1307], e: [535, 268, 42], r: 17, turn: 0.5, hand: [945, 395]}}},
  farmer: {tall: 0.98, px: 1282, skin: '#d08555', hair: NAVY, lash: true, poses: {stand: {foot: [230, 1282], e: [188, 208, 33], r: 15, turn: -0.35, hand: [310, 616]}}},
  shopkeeper: {tall: 0.97, px: 1254, skin: '#d08555', hair: '#3a3540', poses: {stand: {foot: [389, 1254], e: [390, 162, 40], r: 15, m: [0, 84, 30], n: true, cheek: false, hand: [706, 684]}}},
  driver: {tall: 0.99, px: 1289, skin: '#d08555', hair: NAVY, lash: true, poses: {stand: {foot: [335, 1289], e: [335, 212, 38], r: 15, hand: [506, 784]}}},
  doctor: {tall: 1.01, px: 1301, skin: '#d08555', hair: NAVY, poses: {stand: {foot: [270, 1301], e: [290, 160, 33], r: 15, turn: 0.5, hand: [629, 345]}}},
  singer: {tall: 1, px: 1287, skin: '#d08555', hair: NAVY, poses: {stand: {foot: [434, 1287], e: [474, 178, 34], r: 15, k: -5, turn: 0.5, hand: [880, 148]}}},
  gardener: {tall: 0.9, px: 1230, skin: '#c97c50', hair: '#55503f', poses: {stand: {foot: [200, 1197], e: [478, 190, 32], r: 12, k: 15, turn: 0.5, b: false, n: false, m: false, cheek: false, far: [508, 196, 0.7], hand: [600, 645]}}},
} satisfies Record<string, PersonInfo>;
export type Name = keyof typeof CAST;

/** how big the animals are (height of the picture, 1 = a grown-up man) and how they move along */
export const ANIMALS: Record<string, {tall: number; gait: 'step' | 'waddle' | 'run' | 'slide'}> = {
  cat_sit: {tall: 0.3, gait: 'run'}, cat_walk: {tall: 0.29, gait: 'waddle'}, cat_shock: {tall: 0.29, gait: 'run'}, cat_sleep: {tall: 0.17, gait: 'slide'},
  dog_sit: {tall: 0.34, gait: 'run'}, dog_run: {tall: 0.31, gait: 'run'}, dog_sad: {tall: 0.17, gait: 'slide'}, dog_tilt: {tall: 0.34, gait: 'waddle'},
  monkey_sit: {tall: 0.38, gait: 'run'}, monkey_jump: {tall: 0.4, gait: 'run'}, monkey_think: {tall: 0.44, gait: 'waddle'},
  mouse: {tall: 0.16, gait: 'run'}, elephant: {tall: 0.78, gait: 'waddle'}, elephant_sad: {tall: 0.74, gait: 'waddle'}, cow: {tall: 0.82, gait: 'waddle'},
  hen: {tall: 0.28, gait: 'waddle'}, chick: {tall: 0.17, gait: 'waddle'}, duck: {tall: 0.2, gait: 'waddle'}, snake: {tall: 0.34, gait: 'slide'}, camel: {tall: 1.1, gait: 'waddle'},
  bear: {tall: 0.62, gait: 'waddle'}, tortoise: {tall: 0.24, gait: 'waddle'}, crow: {tall: 0.22, gait: 'run'}, goat: {tall: 0.5, gait: 'waddle'},
};
/** how wide the ready-made things are on screen unless you say so */
export const THINGS: Record<string, number> = {
  mango: 120, roti: 190, bhutta: 170, laddoo: 90, jalebi: 120, birthday_cake: 230, basket: 260, gift: 190, ball: 130, teddy: 170, toy_car: 210, sapling: 120,
};
export type PlaceInfo = {floor: number; air: string; free: [number, number]; counter?: string; h?: number; note: string};
/** the painted places: y of the floor to stand on, x range that is empty, what moves in the air, and the front edge of a table or counter */
export const PLACES: Record<string, PlaceInfo> = {
  living: {floor: 960, air: 'sun', free: [420, 1500], note: 'sofa left (seat y 790), cabinet middle y 600, window right'},
  bedroom: {floor: 985, air: 'sun', free: [440, 1400], note: 'bed left (top y 660, x 150-900), shelf, window right. Same room as night'},
  night: {floor: 985, air: 'stars', free: [440, 1400], note: 'the bedroom at night, lamp on, moon in the window'},
  kitchen: {floor: 1040, air: 'sun', free: [100, 1650], counter: 'M-100 800H1625L1790 905V1140H-100Z', note: 'counter in front: top y 800-940. Put people in `behind`, things on it at y 880'},
  dining: {floor: 1040, air: 'sun', free: [440, 1450], counter: 'M715 728H1255L1490 945V1140H410V945Z', note: 'table in front: top y 730-940, x 450-1450. People in `behind`, things on it at y 860'},
  garden: {floor: 940, air: 'leaves', free: [350, 1450], note: 'lawn, flowers left, big tree right (trunk x 1800), house behind'},
  veranda: {floor: 960, air: 'petals', free: [420, 1650], note: 'wooden swing left (seat y 690, x 30-470), arches, garden outside'},
  terrace: {floor: 960, air: 'birds', free: [300, 1600], note: 'roof, railing y 610-770, city and a huge sky'},
  classroom: {floor: 1040, air: 'sun', free: [200, 1700], counter: 'M700 835H1225V1140H700Z', note: 'green board x 630-1315, y 325-665: write on it. Low tables in front, top y 860'},
  playground: {floor: 960, air: 'leaves', free: [700, 1300], note: 'slide left (bottom x 620, y 910), sandpit, swings right (seats x 1550 and 1720, y 790)'},
  library: {floor: 950, air: 'sun', free: [380, 1480], note: 'round window, window seat y 660 (x 260-940), cushions on the floor'},
  lobby: {floor: 930, air: 'sun', free: [300, 1350], note: 'lift doors x 825-1100, y 325-790, button x 1207 y 560'},
  market: {floor: 980, air: 'birds', free: [500, 1400], note: 'street with fruit stalls on both sides'},
  sweetshop: {floor: 1050, air: 'sun', free: [300, 1650], counter: 'M270 1010V770Q300 640 420 632H1600Q1700 640 1700 760V1140H270Z', note: 'glass counter: top y 632, x 300-1680. Shopkeeper in `behind`, sweets on it at y 640, customers in front at y 1050'},
  toyshop: {floor: 960, air: 'sun', free: [700, 1250], note: 'door in the middle, toy tables left and right (top y 790)'},
  fair: {floor: 960, air: 'party', free: [420, 1380], note: 'giant wheel behind (middle 1366, 342), tents, bunting'},
  farm_field: {floor: 930, air: 'leaves', free: [500, 1450], note: 'barn left, fence, maize right, grass in the middle'},
  pond: {floor: 720, h: 540, air: 'water', free: [650, 1200], note: 'water from y 740 down, banks at y 700, a wooden jetty right (x 1290-1560, y 700)'},
  forest: {floor: 930, air: 'leaves', free: [420, 1480], note: 'sunny clearing, tall trees at the sides, path'},
  hills: {floor: 980, air: 'birds', free: [300, 1500], note: 'winding road, huge sky: good for numbers and big words'},
  rain: {floor: 960, air: 'rain', free: [500, 1400], note: 'street with puddles (y 850-1000)'},
  snow: {floor: 950, air: 'snow', free: [400, 1450], note: 'mountain village in sunshine'},
  sunset: {floor: 940, air: 'glow', free: [350, 1550], note: 'golden meadow'},
  skyworld: {floor: 900, air: 'dream', free: [350, 1600], note: 'above the clouds: good for dreams and for letters and numbers'},
};
