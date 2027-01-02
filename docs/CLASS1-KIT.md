# The Class 1 kit

Ready-made people, animals, 24 places and teaching toys. `films/tall-stool/scenes.tsx` is a whole film made with it (250 lines): copy its shape. Everything is a function of `t` (seconds): no `Math.random`, no CSS animation.

```
npm run film -- pack <film> tara cat garden mango     copies what you need (a name without _ = all its pictures)
npm run film -- pack --list                           everything there is
```

## A scene you can copy

```tsx
import React from 'react';
import {L, LE, wd, type Scene} from '@kit'; // wd(line, 'word') = when it is spoken; L / LE = start / end of a line
import {Animal, CountRow, Near, Say, Stage, Thing, Who} from '@class1';
const S0: React.FC<{t: number}> = ({t}) => {
  const look = wd(0, 'look');
  return (
    <Stage t={t} place="garden" shots={[[0, 800, 600, 1.2], [look, 1000, 600, 1.35]]} front={<Near t={t} side="left" />}>
      <Who t={t} name="tara" walk={[[0, 300], [1.6, 620]]} mood={[[0, 'happy'], [look, 'wow']]} look={[1400, 700]} talk={[2, 3.4]} />
      <CountRow t={t} n={3} x={1000} id="mango" count={[look, look + 0.5, look + 1]} />
      <Animal t={t} id="cat_sit" x={1400} y={800} peek={[look, 99]} />
      <Thing t={t} id="box" x={1400} w={230} />
      <Say t={t} at={[2, 3.4]} x={1000} y={350} to={[700, 560]} text="Who is there?" />
    </Stage>
  );
};
export const SCENES: Scene[] = [{C: S0}]; // one per line. k: 'cut' | 'zoom' | 'dis', or from: ['#ffc23d', x, y] = a round window
```

The world is 1920 x 1080 and is the painting itself. `x` = the middle, `y` = the feet or the bottom (the floor of the place if you leave it out). Later in the code = in front.
**Track:** wherever it says *track*, give a value or a list `[[0, 'calm'], [3.2, 'laugh']]`: it changes at those seconds.

## Moves: everybody and everything understands these

`Who`, `Animal`, `Thing`, `Act`, `Word`, `Sign`, `TenFrame`, `Sticks`, `Rupee`, `Balance`, `Sun`, `Moon`, `Cloud`:

| prop | what it does |
|---|---|
| `t` `x` `y` | seconds, middle, bottom |
| `walk={[[1, 300], [2.5, 900]]}` | a journey `[time, x]` or `[time, x, y]`: steps, lean and turning round come by themselves. Stand still = the same x twice |
| `hop={3}` or `[3, 3.6]`, `high` | takes off at 3, lands 0.52 s later with a squash; `high` in pixels |
| `drop={2}` | falls from the sky, lands at 2 |
| `show={1}` or `[1, 4]` | pops in at 1 (and out at 4) |
| `peek={[2, 5]}` `from` | comes out at 2, hides at 5. `'down'` = from behind an edge at `y`; `'left'` `'right'` = from behind something at `x` that you draw after it |
| `shake={2}` `dance={[2, 5]}` | trembles; sways to music |
| `flip` (track) | looks left. Everybody looks right without it |
| `a` `s` `o` | tilt, size, how solid |

## Who and what

**`<Who name pose mood look talk hold holdW hat shade />`** people; size comes from the Stage (`h`), children are two thirds of a grown-up.
- `tara` `kabir`: pose `stand walk point think cheer sit reach shock` (kabir: `run`, no `shock`). `meenu`: `stand walk point laugh`. `joy`: `stand walk think cheer`. `mummy`: `stand point hips bend`. `papa`: `stand carry shock cheer`. `dadi`: `stand point laugh sit`. `dada`: `stand walk shrug sit`. `dada` in `sit` and the farmer look to the left: `flip` turns them to the right. Only `stand`: `teacher baker farmer shopkeeper driver doctor singer gardener`.
- `mood` (track): `calm happy laugh wow shock sad worry sly cross think sleepy proud`. `look` (track): `'me' 'left' 'right' 'up' 'down'` or a point `[x, y]` of the world.
- `talk={[2, 3]}` or `[[2, 3], [4, 5]]`. `hold="mango"` (track, `''` = nothing) or your own drawing around 0,0. `hat={<path .../>}` stands on the head.
- `tall('tara', h)` = height in pixels, for lines over heads.

**`<Animal id go />`** `id` (track): `cat_sit cat_walk cat_shock cat_sleep dog_sit dog_run dog_sad dog_tilt monkey_sit monkey_jump monkey_think mouse elephant elephant_sad cow hen chick duck snake camel bear tortoise crow goat`. They change to the running picture by themselves. Their faces are painted.

**`<Thing id w c text face faceAt talk />`** pictures (pack them): `mango roti bhutta laddoo jalebi birthday_cake basket gift ball teddy toy_car sapling`. Drawn (always there, `c` = colour): `stool chair book books box bucket pillow pot drum block slate sign pencil umbrella kite star leaf flower apple egg cup plate stone cap hanky`; `text` writes on `block slate sign`. `face="happy"` makes it alive, `faceAt={[0, 0.55, 0.6]}` = across, up, width in parts of the thing. `high('box', 140)` = its height: `y={960 - high('box', 140)}` stands on it.

**`<Toon t x y w mood look talk />`** a living face for your own drawing. **`<Act w h {...moves}>...</Act>`** makes your own drawing move; draw it around 0,0 = bottom middle.

**`<Stage place shots knocks air behind front dusk h floor>`**
- `shots={[[time, x, y, zoom], ...]}` zoom 1 to 2; two stops at one time = a hard cut. Never leave the camera still: give each line two or three stops.
- `place` (track) melts: `[[0, 'bedroom'], [4, 'night']]`. `knocks={[3]}` shakes. `dusk={0.6}` evening. `h` = height of a grown-up (760; 540 if towers or many people must fit).
- `behind={<Who .../>}` stands behind the counter or table. `front={<Near t={t} kind="leaves" />}` (`flowers` `grass`, `side`). `air`: `sun leaves petals birds party water rain snow stars glow dream none`.

| place | floor | free x | what is where |
|---|---|---|---|
| `living` | 960 | 420-1500 | sofa left (seat y 790), cabinet middle y 600, window right |
| `bedroom` | 985 | 440-1400 | bed left (top y 660, x 150-900), shelf, window right. Same room as night |
| `night` | 985 | 440-1400 | the bedroom at night, lamp on, moon in the window |
| `kitchen` | 1040 | 100-1650 | counter in front: top y 800-940. Put people in `behind`, things on it at y 880 (has a counter) |
| `dining` | 1040 | 440-1450 | table in front: top y 730-940, x 450-1450. People in `behind`, things on it at y 860 (has a counter) |
| `garden` | 940 | 350-1450 | lawn, flowers left, big tree right (trunk x 1800), house behind |
| `veranda` | 960 | 420-1650 | wooden swing left (seat y 690, x 30-470), arches, garden outside |
| `terrace` | 960 | 300-1600 | roof, railing y 610-770, city and a huge sky |
| `classroom` | 1040 | 200-1700 | green board x 630-1315, y 325-665: write on it. Low tables in front, top y 860 (has a counter) |
| `playground` | 960 | 700-1300 | slide left (bottom x 620, y 910), sandpit, swings right (seats x 1550 and 1720, y 790) |
| `library` | 950 | 380-1480 | round window, window seat y 660 (x 260-940), cushions on the floor |
| `lobby` | 930 | 300-1350 | lift doors x 825-1100, y 325-790, button x 1207 y 560 |
| `market` | 980 | 500-1400 | street with fruit stalls on both sides |
| `sweetshop` | 1050 | 300-1650 | glass counter: top y 632, x 300-1680. Shopkeeper in `behind`, sweets on it at y 640, customers in front at y 1050 (has a counter) |
| `toyshop` | 960 | 700-1250 | door in the middle, toy tables left and right (top y 790) |
| `fair` | 960 | 420-1380 | giant wheel behind (middle 1366, 342), tents, bunting |
| `farm_field` | 930 | 500-1450 | barn left, fence, maize right, grass in the middle |
| `pond` | 720 | 650-1200 | water from y 740 down, banks at y 700, a wooden jetty right (x 1290-1560, y 700) |
| `forest` | 930 | 420-1480 | sunny clearing, tall trees at the sides, path |
| `hills` | 980 | 300-1500 | winding road, huge sky: good for numbers and big words |
| `rain` | 960 | 500-1400 | street with puddles (y 850-1000) |
| `snow` | 950 | 400-1450 | mountain village in sunshine |
| `sunset` | 940 | 350-1550 | golden meadow |
| `skyworld` | 900 | 350-1600 | above the clouds: good for dreams and for letters and numbers |

## Teaching toys

```tsx
<TenFrame t={t} x={900} y={700} n={[[0, 8], [3, 13]]} id="laddoo" number />          // more than 10 = a second box; w, c, or draw={(i) => ...}
<Sticks t={t} x={900} y={800} n={25} tie={3} h={220} />                                // at 3 every ten loose sticks become a bundle
<CountRow t={t} n={5} x={960} y={900} id="egg" w={120} count={[1, 1.5, 2]} first={9} gap={[[0, 150], [4, 300]]} skip={[2]} /> // each hops when counted
const line = stones({from: 8, to: 13, x: 250, w: 1400, y: 820});                       // outside the JSX
<Stones t={t} line={line.line} lit={[[0, 8], [2, 9]]} trail show={0.5} />
<Animal t={t} id="hen" {...line.jump([[0, 8], [2, 9], [3, 10]])} />                     // lands on 9 at 2 s; line.x(9) = where it is
<Rupee t={t} v={10} x={600} y={800} w={150} spin={2} face="proud" />                   // coins 1 2 5 10 20
<Rupee t={t} v={20} note x={1100} y={800} w={320} />                                   // notes 10 20 50
<Balance t={t} x={960} y={950} w={760} tip={[[0, 0], [2, 1]]} left={<Thing t={t} id="mango" x={0} y={0} shade={0} />} right={...} />
<HeightLine t={t} h={[[0, tall('tara')], [2, tall('kabir')]]} x={960} w={700} show={1} ruler />
const n = ease([[0, 1], [3, 5]], t);                                                   // a number that changes smoothly
```

## Words, letters and numbers: `<Word>`

```tsx
<Word t={t} text="7" tile="blocks" face="happy" x={960} y={800} size={260} drop={1} />   // number tile with eyes
<Word t={t} text="TALLER" tile="blocks" jump={[[2, 0]]} hot={0} />                       // one letter jumps and glows
<Word t={t} text="दादी" x={960} y={600} size={260} arrive={[[3, 'ी']]} gap start={[400, 300]} /> // the sign lands at 3 in its dashed gap
<Word t={t} text={[[0, 'दादा'], [4, 'दादी']]} tile="card" hot={[[0, -1], [4, ['ी', 1]]]} />   // turns over, then the sign glows
<Word t={t} text="साँप" leave={[[2, 'ँ']]} jump={[[1, 'ँ']]} />                            // the sign hops, then falls off
<Sign t={t} sign="ि" size={240} x={500} face="sly" walk={[[0, 300], [2, 800]]} />         // a sign that walks about as a character
```

`tile`: none, `'card'`, `'blocks'`; `c` `hotC` `tileC` colours. A *part* is a number (0 = first letter), a letter `'क'`, a sign `'ी'` (everywhere), or `['ी', 1]` = only in letter 1. Letters are whole Hindi letters: `letters('बच्चा')` = ब, च्चा. Type Hindi normally, in one string: never put a sign in a text of its own (it gets a dotted ring), use `Sign`.

## Story parts

```tsx
<Say t={t} at={[2, 4]} x={900} y={220} to={[700, 430]} text="बस एक।" pic="mango" />    // `think` = thought bubble; size, w, or children
<Change t={t} at={cutAt(3)} kind="leaves" />   // whip leaves petals paper round: the SAME line last in scene 2 AND scene 3, and k: 'cut' for scene 3
<Petals t={t} a={3} x={960} y={500} kind="paper" />   <Balloons t={t} x={900} y={800} n={5} go={6} face="happy" />
<Sun t={t} x={300} y={300} mood="happy" talk={[1, 2]} />   // also <Moon/>, <Cloud rain={[2, 5]} />
<Rainbow t={t} a={2} x={960} y={760} r={680} />   <Puffs t={t} at={[1, 4]} x={600} y={400} text="Z" />   // text: Z ? ! heart note
<Falling t={t} kind="paper" n={20} />          // leaf petal snow paper
```

## Five mistakes to avoid

1. **Feet in the air.** Leave `y` out on a floor. On a thing: `y={floor - high(id, w)}`, and `shade={0}`.
2. **A wrong count or a wrong height.** Work it out from `n`, `tall()` and `high()`, then count the picture with your finger.
3. **Somebody hidden or cut off.** Stay inside "free x". With zoom z you see only 1920 / z by 1080 / z around the camera point; the view never leaves the painting. Bubbles and words in a Stage have to be inside that view too.
4. **People who only stand.** In each line: somebody moves, a mood changes on a word, eyes go to what matters (`look`), the camera travels.
5. **Too much at once.** One new thing every two to three seconds. Three moving things are enough; words on screen only if the lesson is about them.
