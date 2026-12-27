# Brief

**Class 7 Mathematics** · A Tale of Three Intersecting Lines · `7-gegp1-07`
Book: [Ganita Prakash Part I](https://ncert.nic.in/textbook.php?gegp1=0-8) (Reprint 2026-27)

The film covers section 7.2, "Constructing a Triangle When its Sides are Given", from "Are Triangles Possible for any Lengths?" to its Conclusion (printed pages 148 to 160). Angles, altitudes and types of triangles are other films.

## 1. The one idea

After this film a student can say, without building anything, whether three lengths can make a triangle, and explain why.

The steps, each needed for the next:

1. Three lengths do not always meet.
2. The direct way between two points is the shortest way.
3. So the two shorter sides together must be longer than the longest: the triangle inequality.
4. Exactly equal gives a flat line, not a triangle.

## 2. The question

A tent, a gate, a roof: triangles are everywhere, so three sticks must surely always make one. Why do these three refuse?

## 3. The story

- **Who:** Ira, twelve, who looks before she speaks. Veer, her grown-up brother, who speaks before he looks. A dachshund with one idea.
- **Wants:** a tent that stands before it rains, in one hour.
- **What goes wrong, and then worse:** the poles are buried. The three sticks do not meet. Another order does not help. Veer fetches a longer stick, and the gap gets three times bigger. Then the ends do meet, and the tent is flat.
- **The turn:** they do not need more stick, they need a shorter longest side. The dog's one bad habit, burying things, is exactly the tool for it.

## 4. The picture that carries it

One dog is the unit of length. Every length in the film is a whole number of dogs, so every gap is one too, and the dog can lie down in it to check.

**Where it stops being true.** No real dog lies perfectly straight. Nose to tail, stretched out, he is one unit by decree. The only thing that matters is that all three sticks are measured with the same dog, as the book asks for the same unit.

**The side is the part between the corners.** The giant stick stays eight dogs long all the time. What is inside the hill does not count: the side of the triangle runs from the loop on the left to the loop at the foot of the bank. The script says "one dog of the giant disappears", never "it is cut". A viewer may say that they could simply slide the knot along the stick. Quite right: it is the same thing, the side gets shorter.

## 5. The wrong idea it fixes

"Any three sticks make a triangle." And its cousin: if it does not close, take a longer stick.

A second trap: checking the wrong pair. Eight and three are more than four, and that proves nothing. Check the longest.

## 6. The jokes

Each one falls apart without the maths:

- One: the gap is never smaller than one dog, so the dog lies down in it. It fits.
- Two: the dog takes the direct way to a biscuit. He has understood the theorem and wants no credit.
- Three: a longer stick makes the gap three dogs, and they only have one.
- Four: exactly equal is a tent for a pancake.

## 7. The ending

The viewer does the sum for Veer's 2, 5 and 9 before Ira does. She has stopped building and tying: she adds, and makes room. Then the first line comes home. The tunnel that made the triangle ends at the buried poles, and nobody needs them any more.

## 8. The facts, checked

The chapter was read from ncert.nic.in (`gegp107.pdf`, Reprint 2026-27): its text, and its figures on pages 151 to 159. The numbers are printed pages. The wording of the film is its own.

| Line | What the film says | Where it is checked |
|---|---|---|
| 1 | "Any three sticks make a triangle" is wrong | Section 7.2, "Are Triangles Possible for any Lengths?", p. 151 |
| 3 | 3 + 4 + 8 = 15 dogs of measuring | Worked out |
| 4 | 3, 4 and 8 do not meet | Section 7.2, p. 151 (sides of 3 cm, 4 cm and 8 cm), and Figure it Out 1, p. 154 |
| 5 | Another order does not help | Section 7.2, Math Talk, p. 153, asks it as a question. Worked out: the condition compares lengths, not places |
| 5 | The gap is never smaller than one dog | Worked out: 8 - (3 + 4) = 1. Also tested by computer with each stick as the base and the other two at every angle in steps of 0.9 degrees: 1 each time |
| 7 | The direct way is always the shortest way | Section 7.2, "Triangle Inequality", pp. 151-152: tent, tree and pole |
| 8 | In any triangle, two sides together are longer than the third | Section 7.2, pp. 152-154: direct and roundabout path |
| 9 | Along the giant 8, the way round 7, so such a triangle cannot exist | The argument of p. 153, there with 10, 15 and 30 |
| 10 | The two shorter sides together must be longer than the longest | "Case 3" and "Conclusion", p. 159 |
| 10 | This is the triangle inequality | Definition on p. 154: each length smaller than the sum of the other two |
| 10 | Checking the longest is enough | "Why do we not need to check the other two sides?", p. 155, and the hint on p. 154. Reason: a shorter side is never longer than the longest side alone, so the longest plus anything beats it |
| 11 | With a stick of ten the gap is three | Worked out: 10 - 7 = 3 |
| 13, 14 | 3 + 4 = 7 exactly gives a line, not a triangle | "Case 1: Circles touch each other at a point", pp. 157-158. The point is on the base |
| 16 | 3, 4 and 6 make a triangle; the two curves cross | Figure it Out 1(b), p. 156; "Case 3", pp. 157-159 |
| 18 | 2, 5 and 9 do not | Worked out: 2 + 5 = 7, less than 9, so "Case 2", p. 158 |

**Left out on purpose:** that a triangle, once made, keeps its shape. It is true, but this chapter does not say it, so the film does not either.

**Invented for the story:** the people, the dog, the hill, how quickly he digs.

**Why the dog does not chew the stick shorter.** Vets warn against it: splinters, choking, wounds in the mouth ([Blue Cross, *Are sticks safe for dogs?*](https://www.bluecross.org.uk/advice/dog/dogs-and-sticks)). He digs and people push. He never has a stick or a pole in his mouth, anywhere in the film.

## 9. Lengths and places, worked out

`u` is one dog in pixels. Within one shot everything uses the same `u`: sticks, gaps and dog. The left short stick is always 3 and the right one always 4. Left end of the base = 0, heights measured up from the base.

| Base | Lines | What happens | Tips |
|---|---|---|---|
| 8 | 4, 9 | Do not meet | Lying flat: 3-stick reaches x = 3, 4-stick reaches x = 4. Gap 1 |
| 10 | 11 | Do not meet | x = 3 and x = 6. Gap 3 |
| 7 | 13, 14 | Meet on the base | Both at x = 3, height 0 |
| 6 | 16 to 19 | Triangle | Apex x = 2.417, height 1.778. Angles 36.3° on the left, 26.4° on the right, 117.3° at the top |
| 9, with 2 and 5 | 17, 18 | Do not meet | x = 2 and x = 4. Gap 2 |

**Line 5, base 3.** The 4-stick is tied to the left end, the giant to the right end. The best they can do is lie flat to the left: the 4-stick ends at x = -4 and the giant at x = -5. Gap 1. Same with base 4 (3-stick to x = -3, giant to x = -4).

**The giant and the bank.** The foot of the bank is at x = 8 when the giant lies in front of it. Its right loop stays at the bank all the time and the stick slides through it. Left end at 0, then 1, then 2. In the hill: 0, then 1, then 2 dogs. Outside plus inside is always 8. The apex stands at x = 4.417 from the first left end.

**The poles** lie 2.2 dogs inside the bank. After the first dig the tunnel stops 1.2 dogs short of them, after the second 0.2.

**People.** One dog is about 60 cm. Ira is 2.4 dogs tall, Veer 2.9. The tent is 6 dogs wide and 1.78 high: 3.6 m by 1.07 m. That is why it is not a tall tent. Inside: Veer at x = 2.1 with his head down, Ira at x = 3.3, dog at x = 4 to 5.

**Good sizes for `u`:** 170 for the whole of 8 with people (1360 px), 150 for the ten, 110 when the giant stands upright, 280 for the finished tent.

**The clock.** 4:00 line 0. 4:10 sticks found. 4:15 first try. 4:25 Veer leaves, cloud appears. 4:35 the rule. 4:40 the ten. 4:45 first dig. 4:52 second dig, first drop. 4:55 triangle. 5:00 rain, line 18. Any clock on screen follows this.

## 10. Who and where

| Pose | Lines |
|---|---|
| `gasp` | 0, 9, 14 |
| `kneel` | 3, 14, 17 |
| `think` | 6, 9, 12, 15 |
| `show` | 7, 8, 10, 11, 15 |
| `sit` | 17, 18, 19 |
| `cheer` | 13, 16 |
| `sure` | 1, 5 |
| `tie` | 3, 4, 17 |
| `push` | 5, 13, 15 |
| `carry` | 2, 6, 11 |
| `shrug` | 0, 4, 11, 14 |
| `squeeze` | 18, 19 |

| Place | Lines |
|---|---|
| `meadow` (and its blur) | 0, 1, 3, 4, 5, 6, 7, 9, 11, 12, 13, 14, 15, 16, 17, 18 |
| `forest` | 2, 6, 11 |
| `valley` | 0, 6, 15, 18 |
| `above` | 5, 7, 8 |
| `burrow` | 0, 12, 13, 15, 19 |
| `peaks` | 1, 8, 10 |
| `desk` | 10, 14, 16 |
| `den` | 18, 19 |

**In code:** the dog, the cloud, all sticks, rope loops, the raspberry tent cloth, tent pegs, biscuits, the tunnel and the flying earth, the buried bundle of poles, curves, numbers, rain, pancake.

**The dog** is the star, so spend the most effort on him: glossy chestnut, long ears that say everything, short legs, a raspberry collar with a round tag. He needs seven states: stretched flat (exactly one `u`, nose tip to tail tip), trotting, sitting, digging, walking past with dignity, embarrassed (ear over one eye), muddy. A soft shadow always under him.

**The cloud** is small, pale lilac-grey and extremely punctual: round glasses, a wristwatch, no malice. It is lighter than the hills, so the picture stays bright. Gentle rain only, no thunder or lightning: they are on a hill next to a tree.

**The sticks** are honey-coloured wood with bark, light on one side. The giant has a face, two sleepy eyes and a flat mouth, and does not care. The two short ones are eager and polite and always try their best.

**Colours that keep their meaning:** direct way raspberry, way round cobalt blue. Never the other way about. In the sticks scenes the giant gets a thin raspberry line and the short two a cobalt one when they are compared.

## 11. Shot plan

Scene number = line number in `script.txt`. **Bold** = the spoken word that starts a move.

- **0** a. `meadow`, very low, right behind a wildly digging dog: earth flies at the camera on **buried**. He pats it flat and puts a flower on top. b. `burrow`: the camera dives through the grass; the bundle of poles lies among old treasures (a sock, a tennis ball, one of Veer's shoes) and he turns his back to it. c. `meadow` wide: on **rain** the raspberry cloth sinks to the ground like a tired balloon with `gasp` and `shrug` beside it; over the `valley` one tiny grey dot. *Joke: he sits on the flower and looks the other way. The viewer knows where the poles are for the whole film. Nobody asks.*
- **1** a. `meadow`: cloth over Ira's head like a ghost; on **triangle** its front lifts by itself into a glowing triangle, then drops. b. On **Easy** `sure` steps in, low camera, hands on hips. On **any three sticks** we go into his imagination, `peaks`: sticks of every size leap together into perfect triangles, a parade. c. On **usually** back in `meadow`, the last imaginary triangle falls over behind him. *Joke: he does not turn round.*
- **2** a. `forest` rolling past, `carry` striding, a longer stick at every tree. b. On **measuring tape** the rucksack is turned out: four kinds of snacks, a chess set, a small trumpet. c. On **dog** close-up, he looks up from the snacks. On **nose** a line starts at his nose, on **tail** it ends at the tail tip: he stretches flat with a soft click, and "1 dog" lands under him. *Joke: he breathes in to be exact.*
- **3** a. `meadow`, side-on: he measures the first stick like a caterpillar, three stamps, `kneel` marks each one. b. On **four** quick, four stamps, `tie` counts on his fingers. c. On **giant** the camera flies along the third stick, one to **eight**, and the end is still out of the picture until the last stamp. On **fifteen biscuits** a neat row of 3 + 4 + 8 = 15 biscuits, counted by the dog, then by us. *Joke: he pushes the fifteenth into line with his nose.*
- **4** a. `meadow`, wide, `u` = 170: the giant thuds down on **lays**, dust; `tie` pulls the two loops tight. b. Close on the two short sticks, upright, shaking hands with the air. On **lean** they bow to each other. c. On **lie down** they are flat on the giant, tips at 3 and 4; the camera slides into the gap and stops. `shrug`. *Joke: the two tips strain like fingers that nearly touch.*
- **5** a. `meadow`, `u` = 110: the sticks change places, the 3 at the bottom, the giant towering out of the picture; `push` against it. On **firmly** `sure` gives it a talk, and it yawns. b. `above`: on **always a gap** three quick tries from above, base 3, base 4, base 8. Each time the same gap, glowing. c. On **checks** close-up: the dog walks in, turns round once, lies down in the gap. Nose touches one tip, tail the other. A small ding. *Joke: he falls asleep in it.*
- **6** a. `meadow`: on **longer** `carry` marches out of the left side, `think` stays, looking at the gap. b. `forest`: he passes a perfectly good stick, then a better one, looking up at the tallest tree. c. `valley`: on **cloud** two glasses rise behind the far hill, then the whole small cloud; on **watch** it checks its wrist and nods. *Joke: it is early, so it waits politely behind the hill.*
- **7** a. `meadow`, low, under the tree: one biscuit in a sunbeam, a choir of ants looking at it. b. `above`, map view: on **round by the basket** a cobalt path with little paw prints draws itself along two sides; on **why would he** the dog, a tiny arrow with ears, shoots straight along the raspberry line. c. On **shortest** the biscuit is gone, and both paths straighten into two bars, one under the other: the raspberry one is shorter. `show` has seen it. *Joke: the ants are still on the way round.*
- **8** a. `above`: the three path lines lift off the grass and turn into one triangle. b. `peaks`: on **any triangle** its corners wander: thin, fat, leaning, tall. On **each side** each one in turn glows raspberry, the other two cobalt. c. Two live bars at the edge, always calculated from the corners on screen: the cobalt one shrinks, comes close, and never gets as short as the raspberry one. On **Always** it tries once more, very hard. `show` in front. *Joke: the cobalt bar holds in its stomach.*
- **9** a. `meadow`, along the giant: raspberry line, counting up to **eight**. b. The two short sticks light up cobalt end to end, 3 and 4 make **seven**; laid under the giant they stop one dog early. c. On **Nonsense** a triangle made of these three numbers tries to stand up out of the grass, its corner tears open, it lies down again. `think` turns to `gasp`. On **embarrassed** close-up: the dog puts an ear over his eye. *Joke: the giant looks at his own feet.*
- **10** a. `desk`: on **rule** a drawn triangle on white paper; the two shorter sides fold down and lie end to end in cobalt over the longest one. On **longer than** they stick out past its end. b. `peaks`: the words TRIANGLE INEQUALITY roll in on a little wooden cart between the mountains, `show` presenting. c. Three small scales for 3, 4, 6: 3 against 4 + 6 and 4 against 3 + 6 tip at once and go home; on **longest** only 6 against 3 + 4 stays and gets the close-up. *Joke: the two easy scales leave early with their coats on.*
- **11** a. `forest` to `meadow`: the tip of a stick enters. Then more stick. Then more. Then `carry`, beaming, at the far end; it sweeps a hat stand of ferns with it. b. `meadow`, `u` = 150: the ten lies down in place of the giant; tips at 3 and 6. `show` points, `shrug`. c. On **only have one** one dog walks into a gap for three. He lies down, slides along, lies down, slides along. *Joke: two dotted dogs beside him, unavailable.*
- **12** a. `meadow`: the ten rolls away downhill, the giant rolls back. On **shorter giant** he opens one eye. `think`. b. On **saw** a dotted saw hangs in the air and pops. c. On **idea** slow push into the dog's face, one ear rises, light comes on. We go into his head: `burrow`, a museum of buried things, every frame shows him digging. On **only idea** the camera pulls back past a hundred of the same picture. *Joke: one empty frame at the end, shaped like the giant.*
- **13** a. `burrow`, side-on: he digs in from the left, a round tunnel grows, exactly one dog long. The poles lie 1.2 dogs further on. b. `meadow`: `push` leans on the giant's left end; on **disappears** it slides through the loop into the bank, and a ruler of dogs counts 8, 7. The left loop has moved, the right one has not. c. On **exactly equal** two bars, 3 + 4 and 7, slide together edge to edge. `cheer` hangs in the air, waiting. *Joke: she stays up there until the question is over.*
- **14** a. `meadow`, close: the two tips come nearer, nose to nose, on **lower** and lower. On **meet** they touch, a tiny kiss, flat on the giant at x = 3. b. The cloth floats down over it: perfectly flat, `kneel` lifts a corner, `gasp`. On **line** `desk`: the three points on one straight line in ink. c. On **pancake** `meadow`: a pancake with a sleeping mask slides under the cloth and is very happy. `shrug`. *Joke: it turns off its light.*
- **15** a. `meadow`: on **equal** the bars from scene 13 again, `show` shakes her head. `valley`: on **river** the cloud steps across from bank to bank, holding up its trousers. b. On **drop** close-up on Veer's nose, plop. On **Dig!** `burrow`: earth flies, the tunnel grows by one more dog and stops a whisker from the poles. c. `meadow`: `push`, `think` holds the loop; the counter goes 7, **six**. *Joke: the dog leans on something hard in the earth, frowns, and is called away.*
- **16** a. `meadow`, low, big sky: on **swings** the two short sticks go up on the left and right. b. `desk`, from above: the same picture as in the book, base 6, two pencil curves with radius 3 and 4 growing towards each other; on **cross** a glowing point. Match cut on that point. c. `meadow`: on **touch** the two tips click together at the apex, a ring of light, the sticks hug. `cheer`. On **triangle** the camera flies through it. *Joke: the giant smiles for the first time.*
- **17** a. `meadow`: on **Cloth** the raspberry cloth billows over the frame and runs back to the ground, pegs hop in, `kneel` ties. On **tall** Veer's head beside it: it comes up to his belt. b. On **Building** whip pan to `tie`, his own three sticks and a drawing of a palace. c. On **two**, **five**, **nine** each stick lands to scale with its number. On **Your turn** everything stops: `sit`, dog and cloud all look straight at the viewer. Hold in silence. *Joke: the cloud points to its watch.*
- **18** a. On **seven** 2 and 5 slide end to end under the 9 and stop two dogs early. His sticks lie down; two dotted dogs fit in the gap. b. `den`, close on `sit`: she counts on two hands, does not get up. On **room** she moves one cushion. Through the front, drawn in code as the exact 3-4-6 triangle, `meadow` and the wet palace. c. `valley`, then `meadow`: on **rain** the cloud opens a tiny tap, exactly at five. Veer dives in, `squeeze`. *Joke: the cushion is dog-sized.*
- **19** a. `den`: all in a row, rain on the cloth. On **three sticks** the frame glows; on **beat** 3 + 4 lies down over 6 and sticks out by one dog. b. `burrow`: on **here is the dog** a muddy nose breaks through the last bit of earth: the bundle of poles rolls out on **tent poles**. He pushes it along with his nose, up into the light. c. `den`: he sits down on his cushion between them, enormously proud. Nobody says a word. Recap in the tent's own triangle: 3 4 8 gap, 3 4 7 line, 3 4 6 triangle. *Joke: Veer looks at the poles, opens his mouth, and Ira is already adding them up.*

## 12. Must be right

- Work out every stick from its length and its angle. Nothing is stretched to make a scene fit. Change `u` for the whole shot instead.
- A dog in a gap is exactly as long as the gap: nose tip on one stick, tail tip on the other.
- Ends never meet with 8, 9 or 10. With 7 they meet on the base and nowhere else. No small opening in between "to make it readable".
- Two sides against the third are always compared as bars from the same left edge, in the same `u`.
- The recap and scene 10 show both facts: longer makes a triangle, equal makes a line.
- The two curves are parts of circles round the ends of the base, radius 3 and radius 4.
- "The dog, one unit" is only shown when he is stretched flat. Sitting or trotting he is shorter, and nobody measures with him then.
- The opening of the tent in `den` is the 3-4-6 triangle, seen from inside: mirrored, so the 3-side is on the right.
- The dog digs with his paws, moves the poles with his nose, and has no wood in his mouth.
- The people sheet has twelve items, six over six. If the cut finds another number, look at `parts.jpg` before paying again.

## 13. Ideas not used

1. A school orchestra has lost its triangle one hour before the concert, and the player must make a new one from three steel rods. Funny, but a real one has an open corner, which spoils the maths.
2. A signpost claims that three villages are 10, 15 and 30 km apart, and a taxi driver proves that it is lying. A good argument, but nothing to build, and no way to show that equal is flat.
