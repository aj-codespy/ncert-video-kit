# Brief

**Class 11 Mathematics** · Permutations and Combinations · `11-kemh1-06`
Book: [Mathematics](https://ncert.nic.in/textbook.php?kemh1=0-14) (Reprint 2026-27)

## What the chapter covers

- [x] Fundamental Principle of Counting (6.2)
- [x] Permutations (6.3): different objects in a row, factorials, and keeping some of them apart
- [x] Combinations (6.4): why you divide by r!
- Not in this film: repeated letters (ROOT), repetition allowed, round tables, the identities of nCr

## 1. The one idea

After this film a student can look at a counting question and ask: "If two of them swap places, has anything changed?" If yes, it is a permutation. If no, it is a combination, and the list of orders must be divided by the orders inside each group.

The steps, each needed for the next:

1. One choice after another: multiply. (But how far does that go? So:)
2. Seven people in a row: 7! = 5040. Order matters: a permutation. (But two of them refuse to sit together. So:)
3. Count the orders with the two together, 1440, and take them away: 3600. (But somebody must choose one, and three people are to do it. So:)
4. For a team, the order does not matter. 210 ordered lists, each team six times: 35. A combination.

## 2. The question

Everybody has stood in front of a camera while a family argues about who goes where. How many ways are there really, and why is it never a few?

## 3. The story

- **Who:** Tara, seventeen, with a camera and very good manners. Seven relatives. Grandfather, a retired engineer with one habit: he makes a complete list of everything. A small crab who wants a chair.
- **Wants:** one family photograph by the sea before the sun goes down. She has forty minutes.
- **What goes wrong, and then worse:** Grandfather wants to try every order. He expects 49. It is 5040, three and a half days. Dev and Leela will not sit together because of a lunch box, which ought to help, and saves one day. Then everybody wants to pick the order. Three people shall pick, and Grandfather starts writing 210 cards.
- **The turn:** Tara sees that he has written every team six times. 35 cards. She also counts that five of them put Dev and Leela in one team, and one of these five comes out of the hat. The two enemies have to decide the seating together, behind one closed door.
- **The surprise:** they come out and want to sit side by side. That is one of the 1440 "disasters" everybody threw away, and the number is already worked out.

## 4. The picture that carries it

One chair is one place in the row, one relative is one object. The seven chairs stay from the first line to the last. Each relative has one strong colour, and that colour stands for them everywhere: as a person, as a small wooden peg doll on the table, as a stripe on a card, as a dot in a very small photograph.

**Where it stops being true.** People in a row are all different, so every swap counts. Two identical chairs may be swapped and nobody sees it, so chairs are never counted. A row has a left and a right end: a photograph and its mirror image are two different orders. Round a table that would be another sum, so nobody in this film ever sits round a table.

## 5. The wrong idea it fixes

"Order always matters", or "it never does". Before that: "seven people and seven chairs is seven times seven". And one more: that a rule such as "those two apart" makes the counting harder. It gets easy when you count the forbidden ones.

## 6. The jokes

Each one falls apart without the maths:

- Multiplying: forty-two ways already, and five chairs are still empty.
- Factorial: the exclamation mark is fair.
- Subtracting: to keep two people apart, first you tie them together. Eleven years of silence have saved this family exactly one day (1440 minutes).
- Combination: Grandfather has written out every team six times, very neatly.
- Chance: one in seven. Better, if you look first.
- The end: one more chair, 40,320 ways, and it takes them two seconds.

## 7. The ending

First line: seven chairs, and nobody is sitting down. Last line: one chair more than there was room for, and everybody just moves up. The number is eight times bigger than the one that frightened them, and it does not matter any more, because now they want to sit together.

## 8. The facts, checked

The chapter was read as text from the official file, `ncert.nic.in/textbook/pdf/kemh106.pdf` (Reprint 2026-27), all of it, printed pages 100 to 124. Page numbers are the printed ones. The wording and the examples of the film are its own.

Every number was worked out twice: by hand, and by a small program that writes out all the orders of seven names and counts them ("listed").

| Line | What the film says | Where it is checked |
|---|---|---|
| 1 | The sun goes down at six by the sea | Panaji, Goa: sunset between 6:02 and 6:05 pm in the first eleven days of November 2026 (timeanddate.com, Panaji, November 2026); earliest of the year 6:01 pm on 21 November (sunrise-sunset.org). Both read as search extracts. The film names no place and no date |
| 3 | Seven times seven is forty-nine | 7 × 7 = 49. It is the wrong answer on purpose: it is the number of pairs of one person and one chair |
| 4 | Seven for the first chair; six are left for the second, whoever took the first | The way of "filling vacant places" in Example 1, p. 102, there with 4 letters |
| 5 | Two chairs: seven times six, forty-two ways, five chairs still empty | 7 × 6 = 42 and 7 − 2 = 5. Listed: 42 |
| 5 | One choice after another: multiply. This is the fundamental principle of counting | Section 6.2, p. 102, where it is also called the multiplication principle |
| 6 | Five, four, three, two, and one for the last chair | Theorem 1 and its proof, p. 105, with n = 7, r = 7 |
| 6 | A seven with an exclamation mark, said "seven factorial" | Section 6.3.2, p. 105: n! is read "n factorial" |
| 7 | It is five thousand and forty | Example 5 (ii), p. 106: 7! = 5040. By hand 7 × 6 = 42, × 5 = 210, × 4 = 840, × 3 = 2520, × 2 = 5040, × 1 = 5040. Listed: 5040 |
| 7 | At one a minute, three and a half days | 5040 ÷ 60 = 84 hours, 84 ÷ 24 = 3.5 days, day and night |
| 8 | They are all different: a swap makes a new photograph | p. 104: "the order of writing the letters is important". Listed: no order comes twice |
| 8 | An arrangement where the order matters is called a permutation | Definition 1, p. 105: an arrangement in a definite order |
| 10 | Count the forbidden ones and take them away | Example 14 (ii), p. 112: all, minus those with the vowels together |
| 10, 11 | Tie the two together and count them as one: six things, six factorial, seven hundred and twenty | Example 14 (i), p. 112: treat them as a single object. 6! = 720 |
| 11 | Inside the ribbon two orders, so times two | Same example, there times 3! for three vowels. Here 2! = 2. Listed: Dev on the left of Leela in 720 of them |
| 12 | One thousand four hundred and forty with the two side by side | 720 × 2 = 1440. Listed: 1440 |
| 12 | Three thousand six hundred with the two apart | 5040 − 1440 = 3600. Listed: 3600. Second way, as in Example 24, p. 122: seat the other five (5! = 120), put the two into two of the six gaps (6 × 5 = 30), 120 × 30 = 3600 |
| 12 | Two and a half days; exactly one day saved | 3600 ÷ 60 = 60 hours = 2.5 days. 1440 minutes = 24 hours = 1 day. At one photograph a minute without a break |
| 14 | Seven, six, five: two hundred and ten cards | 7 × 6 × 5 = 210, Theorem 1, p. 105, with n = 7, r = 3. Listed: 210 |
| 15 | On chairs a new order is a new photograph; in a team it is the same team | Section 6.4, pp. 114-115: the team of X and Y is the team of Y and X |
| 16 | Three names have three factorial orders: six | 3! = 6, p. 105. Written out in section 9 |
| 16 | Every team is on his list six times; divide by six: thirty-five | Theorem 5, p. 116: nPr = nCr × r!. 210 ÷ 6 = 35. Listed: 35 teams, each exactly 6 times |
| 17 | A choice where the order does not matter is called a combination | Section 6.4, p. 115: "In a combination, the order is not important" |
| 17 | The swap test | Worked out from Definition 1 and section 6.4; the chapter does not give it as a test. True here because all the people are different |
| 18 | Only five cards have both Dev and Leela | The third name is one of the other five. Listed: 5 |
| 18 | One in seven | 5 ÷ 35 = 1 ÷ 7, if the card is drawn without looking. Not in this chapter as a chance, only the counting |
| 20 | The disasters are the ones they want now: 1440 | Same number as in line 12 |
| 22 | Eight people in a row: forty thousand three hundred and twenty | 8! = 8 × 5040 = 40,320. Listed: 40,320. This is for eight people without any rule. If Dev and Leela stay together it is 2 × 7! = 10,080; the film does not say so |

**Invented for the story:** the family, the quarrel, the lunch box, the crab, one photograph a minute.

**Simplified:** the chapter writes nPr and nCr. The film shows 7 × 6 × 5 and "divide by 3!" and does not say the letters. The recap may show `210 / 3! = 35`.

## 9. Numbers and places for the screen, worked out

**The chairs.** Seven chairs, 230 px from middle to middle: x = 270, 500, 730, 960, 1190, 1420, 1650. With eight people, 205 px: x = 242.5, 447.5, 652.5, 857.5, 1062.5, 1267.5, 1472.5, 1677.5. Moving up is therefore a real move: everybody slides, and the row grows by only 55 px.

**The wall of photographs** (`gallery`) shows the numbers truly. One tiny photograph is one minute. One column is 60 photographs, one hour. 84 columns × 60 = 5040. A gap after every 24 columns, so we see day, day, day, half a day. The disasters are sorted into one block of 24 columns: 24 × 60 = 1440, exactly one of the days. When it goes, 60 columns × 60 = 3600 are left. At 15 px a photograph the wall is 1260 × 900 px without the gaps.

**The huts** (`prom`): seven doors in seven colours. Behind each door six smaller doors, in the six other colours. 7 × 6 = 42.

**The cards** (`tabletop`): 210 = 35 rows of 6, each row one team in its six orders. The six slide into one pile: 35 cards, laid out as 7 columns of 5. The five cards with both cobalt and raspberry are one column: one in seven.

**The six orders of Kabir (K), Anu (A), Grandmother (G):** KAG, KGA, AKG, AGK, GKA, GAK.

**The five teams with Dev and Leela:** with Grandmother, Grandfather, Rhea, Kabir, Anu.

**The clock:** 5:20 line 1. 5:25 line 3. 5:35 line 9. 5:40 line 13. 5:45 line 14. 5:50 line 18. 5:51 to 5:54 behind the door, line 19. 5:55 lines 20 and 21. 5:59 line 22, and at the click the Sun touches the sea. A drawn Sun stands lower each time we see the horizon. The sky stays bright and golden; no dusk.

**The first and last order.** First line, from left to right as we see them: Dev, Grandmother, Kabir, Rhea, Grandfather, Anu, Leela. The two are as far apart as a row allows. Last picture: Grandmother, Rhea, Dev, Leela, Tara, Anu, Kabir, Grandfather.

## 10. Who and where

**People, cut-outs, all on one sheet.** Seven relatives sitting, seen from the front, are needed for the photograph and do most of the work. When they stand behind the chairs we use the same drawings: the backs of the chairs hide them from the waist down. So nobody needs a second drawing, except the four who act.

**Nobody walks with a sitting drawing.** The seven sitting ones are only ever shown on a chair, or cut off at the waist: behind the backs of the chairs, behind a table, behind the lower half of the boathouse door, or in a close shot. Running is done behind the chairs, heads only. In the group lines 0, 1, 13, 21 and 22 all seven are there, also where the shot plan does not name them.

| Pose | Who | Colour | Lines |
|---|---|---|---|
| `granny` | Grandmother | lilac | 0, 1, 4, 13, 15, 21, 22 |
| `grandpa` | Grandfather | cream | 0, 1, 13, 21, 22 |
| `dev` | Uncle Dev | cobalt | 0, 1, 13, 19, 20, 21, 22 |
| `leela` | Aunt Leela | raspberry | 0, 1, 13, 19, 20, 21, 22 |
| `rhea` | Aunt Rhea | sky blue | 0, 1, 8, 13, 21, 22 |
| `kabir` | Kabir, 22 | tangerine | 0, 1, 4, 8, 13, 15, 21, 22 |
| `anu` | Anu, 8 | yellow | 0, 1, 6, 8, 13, 15, 18, 19, 21, 22 |
| `shoot` | Tara | navy | 1, 2, 21 |
| `tell` | Tara | navy | 1, 5, 10, 12, 13, 14, 16, 17, 20 |
| `reach` | Tara | navy | 15, 18 |
| `tarasit` | Tara | navy | 22 |
| `plan` | Grandfather | cream | 2, 3, 7, 9, 14, 16 |
| `devsulk`, `leelasulk` | Dev, Leela | | 9, 10, 11, 12, 18 |

| Place | Lines and framings |
|---|---|
| `terrace` (and its blur) | 0 wide; 1 low, behind Tara; 4 close along the chairs; 8 through the camera; 9 two far ends; 13 whole row; 15 three chairs; 21 running; 22 slow push to the click |
| `sunroom` (and its blur) | 2 wide; 3 close; 7 Grandfather alone; 14 hat stand; 16 low; 17 split in two |
| `boathouse` | 19 wide, then the door close; 20 in front of it |
| `shore` | 1 Sun and clock; 9 the lunch box long ago; 13 the fishermen; 21 the Sun, very low |
| `prom` | 4 one door; 5 all the doors from far; 6 along the wall |
| `gallery` (and its blur) | 2 empty wall; 3 forty-nine frames; 7 the whole wall; 12 one day falls away; 20 the fallen day comes back |
| `tabletop` | 6 peg dolls; 10 peg dolls and ribbon; 11 pairs; 14, 15, 16 cards; 18 the hat |
| `sand` | 3 the clock drawn in the sand; 5 the tree of choices; 11 the row from above; 17 the two groups; 22 the row from above |

**In code:** the seven chairs (white cane, rounded back, one shadow each), the camera on its three legs, the peg dolls, ribbon, cards, hat, pencil, lunch box, Leela's bag, the hut doors, the tiny photographs, the boathouse door in two halves, clock, Sun, the fishing boat with two tiny fishermen, the crab, all numbers.

**The peg dolls:** honey-coloured wood, a round head with the hair shape of the person, the body in the person's colour, two dots for eyes. They can hop, bow, turn their backs and be offended.

**The crab** is coral-orange, the size of a shoe, and walks only sideways, which is just right along a row of chairs. He tries a chair whenever one is free and never says anything.

**The lunch box** is round, steel, two layers, a clip, with a small dent. **Leela's bag** is a big cream bag. From line 1 on, one steel edge looks out of it, and whenever somebody looks, she turns the bag round. Nobody in the film mentions it. The viewer may find it.

## 11. Shot plan

Scene number = line number in `script.txt`. **Bold** = the spoken word that starts a move.

- **0** a. `terrace`, very low along the seats: on **chairs** seven chairs land one after the other in a perfect row, 1 to 7, small thuds, dust. b. Wide: on **relatives** seven heads pop up behind the seven backs, in their colours. c. On **nobody** each one puts a hand-sized cushion on a chair and points at somebody else; on **Why** close on one empty chair: the crab climbs onto it and is lifted off. *Joke: the only one who wants to sit is not invited.*
- **1** a. `shore`: the Sun with a small round clock face, on **past** the hand clicks to 5:20; it slides one notch towards the sea. b. `terrace`, low, from behind `shoot`: her camera screen shows the row; on **photograph** a white frame snaps round it, still empty at the bottom. On **six** a dotted Sun waits on the horizon. c. On **anywhere** `tell` opens her hand, and all seven change places behind the chairs at once, like a card shuffle. On **Never** she lowers the hand slowly. *Joke: in the shuffle Leela's bag passes us, and something steel looks out of it.*
- **2** a. `sunroom`: on **engineer** `plan` steps in; a folding ruler, a spirit level and three pencils unfold out of his jacket by themselves. b. `gallery`: on **every** the huge wall is empty; one tiny photograph of the row flies up and hangs in the top corner. On **order** two peg colours in it change places: a second one. c. `terrace`: `shoot` looks up from the camera, then at the Sun, on **choose**. *Joke: the spirit level shows that the sea is straight. He is pleased with it.*
- **3** a. `sunroom`, close: on **Seven** `plan` writes 7 × 7 in the air with a pencil, neat as print. b. `gallery`: on **forty** exactly 49 photographs jump onto the wall in a perfect 7 by 7 square; it looks tiny and tidy, and he dusts it. c. `sand` from above: a clock drawn in the sand, on **hurry** its hand runs 49 little marks and goes past the Sun at 40. On **right** back to him, chin up, hold: the camera waits for the viewer. *Joke: one photograph hangs a hair crooked. He corrects that.*
- **4** a. `terrace`, close along the chairs: a soft light on **first** chair; on **Seven** the seven colours queue behind it. On **Grandmother** `granny` floats down and sits; the other six step to **second**. b. `prom`: seven doors in seven colours; on **second** the lilac door opens, and six smaller doors stand behind it, every colour but lilac. c. On **Kabir** the tangerine door opens instead: six again, every colour but tangerine; `kabir` sits on the chair, `granny` waits. On **again** all seven doors tremble. *Joke: Grandmother and Kabir swap politely, bowing to each other in the air.*
- **5** a. `prom`, camera flying back: on **add** a pale 7 + 6 stands in the sand and is washed away by a small wave; on **multiply** all seven doors open at once, six and six and six. b. `sand`, from above: seven lines run out from one point, each splits into six; on **forty** the 42 ends light up in a wave. c. `terrace`: on **empty** two people sit, five chairs stand there and yawn. On **principle** the words FUNDAMENTAL PRINCIPLE OF COUNTING unroll as a beach towel over their backs; `tell` presents it. *Joke: the crab counts the empty chairs on its claws and hopes.*
- **6** a. `tabletop`: a small row of seven slots; peg dolls hop in one by one, and under them 7 × 6 stands already; on **five**, **four**, **three**, **two** a number drops with each doll. b. On **last** only the yellow one is left; `anu` big behind the table, looks left, looks right, the doll takes the only slot, a 1 drops. c. `prom`, along the wall: on **exclamation** the seven numbers fold together like a fan into a big 7, and a mark bounces in beside it; on **factorial** the crab uses its dot as a football. *Joke: Anu's doll bows as if it had been a free choice.*
- **7** a. `sunroom`: the mark lands on **fair** and everything on the shelf jumps a little. b. `gallery`: on **thousand** the wall fills, column after column, 84 × 60; the camera flies backwards and still does not see the end, then it does. On **days** three day blocks and a half one light up in turn: 1, 2, 3, ½. c. `sunroom`, close on `plan`: his pencil has stopped; on **lunch** he takes one bite of an imaginary sandwich and puts it away. *Joke: his 49 are still there in the corner, seven by seven, very small.*
- **8** a. `gallery`, very close: two photographs side by side look the same; on **different** the frames turn to each other suspiciously. b. `terrace` through the camera screen: `anu`, `kabir`, `rhea`; on **swap** Anu and Rhea change seats in a clean arc, click, a new photograph drops out. c. On **order** the row lights up from left to right; on **permutation** the word stands under it, one letter group for each chair, held for a second. *Joke: Kabir, in the middle, has not moved and is in both pictures. He is proud of that.*
- **9** a. `terrace`, wide: on **fewer** `plan` lifts a finger, hopeful; the camera glides along the whole row, from `devsulk` at one end to `leelasulk` at the other, both looking out to sea. b. `shore`, in pastel, eleven years ago: two peg dolls, cobalt and raspberry, on a picnic cloth; on **borrowed** the lunch box walks from one to the other. c. On **spoken** the cloth tears in the middle, calmly, and eleven little calendar suns pass over the two dolls, back to back. *Joke: on the way back we see her bag. The steel edge looks out. She turns the bag round.*
- **10** a. `tabletop`: Dev's and Leela's dolls try all the places in the row; on **apart** they are apart again and again, and `tell`, big behind the table, loses count. b. On **disasters** the two land side by side; the other five lean away. On **count** she smiles and holds up a ribbon. c. On **tie** a raspberry-and-cobalt ribbon whips round the two dolls and makes a perfect bow. *Joke: they are more offended than ever, in one direction.*
- **11** a. `terrace`, imagined, soft white edge: `devsulk` and `leelasulk` back to back in one big satin bow; on **angry** both huff at the same moment. b. `sand`, from above: on **Six** five dolls and one double doll in a row; the double one changes places through the row; 6! = 720 counts up. c. `tabletop`, close: on **left** the cobalt doll is on the left; the bow spins once; on **she** the raspberry one is. On **two** the row of six doubles like a playing card, 720 and 720. *Joke: after the spin both are dizzy and lean on each other for half a second.*
- **12** a. `gallery`: on **disasters** one day of the wall, 24 columns, turns raspberry and cobalt; 5040 − 1440. b. On **away** the whole block slides off the wall and lands on the floor with a polite thud; on **peaceful** the other 60 columns close up and glow. 3600. c. `terrace`: on **silence** `devsulk` and `leelasulk`, far apart; between them, on **one** a single calendar page comes down like a leaf. `tell` catches it and has no idea where to put it. *Joke: the fallen day stays on the gallery floor. We need it again.*
- **13** a. `terrace`: Sun visibly lower, 5:40; `tell` holds up one finger on **one**, a tiny peaceful photograph above it. b. On **pick** all seven, behind the chairs, each lift a different photograph; seven frames bump into each other like shields. c. `shore`: calm water, a small boat, two tiny fishermen; on **fishermen** both turn their heads to the house at the same moment. *Joke: the crab is in the boat and has turned as well.*
- **14** a. `terrace`: on **Three** three soft lights travel along the row behind `tell`; wherever one stops, all the neighbours lean into it. b. `sunroom`: `plan` blows dust off a straw hat, sharpens a pencil; c. `tabletop`: on **first** a card gets one stripe from seven colours, on **second** one from six, on **third** one from five. On **ten** the cards pour across the table: 210. *Joke: the pencil is by now as short as a tooth.*
- **15** a. `tabletop`: two cards slide out of the pile: tangerine, yellow, lilac; yellow, lilac, tangerine. On **Wait** `reach` has them, one in each hand; everything stops. b. `terrace`: on **chairs** three chairs with `kabir`, `anu`, `granny`; they swap, click, and swap, click: two different photographs. c. On **team** close, from the waist up: the three put their heads together in one ring of light, and swap as before; on **same** the photograph is stamped with exactly the same picture. *Joke: Kabir still poses for each one.*
- **16** a. `tabletop`: on **orders** the six cards of this team lie in a fan: KAG, KGA, AKG, AGK, GKA, GAK as stripes; 3! = 6. b. From above, 35 rows of six; on **every** all rows light up together, six and six and six. `sunroom`: `plan` looks at his very short pencil. c. `tabletop`: on **Divide** each row of six claps together into one card, a quick clatter; 210 / 3! = 35, seven columns of five. `tell` holds the last one. *Joke: the 175 cards that are left over become a paper hat for the crab.*
- **17** a. `sand`, from above: on **combination** three dolls stand in a ring drawn in the sand; they change places, the ring stays the same. b. On **row** seven dolls stand in a line on small chairs; PERMUTATION; on **team** the ring again; COMBINATION. c. `sunroom` as a split picture, a row on the left and a team on the right, `tell` between them; on **swap** the same two dolls swap on both sides. On **changed** everything stops and all the dolls look at the viewer. Hold. *Joke: the dolls lean forward a little, waiting.*
- **18** a. `tabletop`: on **hat** 35 cards jump in. On **five** five of them glow through the straw, cobalt beside raspberry. b. `reach`: on **pulls** her hand goes in, her face looks innocently at the sky; one card has a neatly folded corner. c. On **Dev** `devsulk`, on **Leela** `leelasulk` in two half screens, both turn to us in shock; on **Anu** `anu` pops up between them, delighted. On **seven** seven columns of five, one of them glowing. *Joke: on **look** the camera glides to the folded corner. Tara covers it with her thumb.*
- **19** a. `boathouse`, wide. The door is drawn in code in two halves, and the lower half is shut. Behind it, from the waist up, `dev` at one edge, `leela` at the other, as far apart as it allows, `anu` on tiptoe between them. On **door** the upper half swings shut. b. Close on the closed door, on **quiet** nothing; the crab puts an ear to it. A clock runs from 5:51 to 5:54. c. On **comes** the upper half opens, light; `dev` behind the lunch box, held up in front of him; on **empty** the lid rises: eight round sweets in a ring. *Joke: Leela's bag is suddenly flat.*
- **20** a. `boathouse`: `dev` and `leela` side by side behind the lower half of the door, shoulder to shoulder; on **together** both nod. b. `terrace`, blurred: five faces drop on **disaster**; Grandfather's pencil breaks. c. `gallery`: the fallen day is still on the floor; on **counted** `tell` whistles, and it gets up and jumps back onto the wall, glowing, 1440, while the 3600 politely step aside. *Joke: it wears the ribbon with the bow.*
- **21** a. `shore`: the Sun a finger above the sea, 5:55. b. `terrace`: on **run** seven heads race along behind the backs of the chairs like musical chairs, the crab gets carried; on **sit** seven thumps, chairs shake, Dev and Leela in the middle, side by side. c. `shoot`, close, from behind her: on **smiling** the frame turns to gold; on **three** 1, 2, her finger comes down. *Joke: Kabir has already been smiling since line 8.*
- **22** a. `terrace`: on **Wait** the finger stops in the air. `granny`, close: her first words in the film. On **chair** the camera swings to the empty place where Tara would be. b. `sand`, from above: on **Eight** an eighth doll steps up; 7! opens, an 8 clicks in front of it: 40,320 rolls up; on **nobody** the number shrugs and walks off into the sea. c. `terrace`, wide: on **moves** all seven slide, 230 px becomes 205, an eighth chair hops in, `tarasit` lands between Leela and Anu. The Sun touches the sea. The crab, on the camera, presses the button. Click: the picture freezes in a white frame, eight people, and hangs alone on the big wall. Recap: 7 × 6 × 5 × 4 × 3 × 2 × 1 = 5040 · Row: order matters, permutation · Team: divide by 3!, combination. *Joke: in the photograph one crab claw is in front of the lens.*

## 12. Must be right

- Always a row. Never a round table, never a circle of seats. The ring in lines 15 and 17 is a team standing together, and has no chairs.
- Each number on the wall is a true count: 84 columns of 60, 24 of them for the disasters, 49 for his guess, 35 rows of 6 cards, 7 columns of 5, 42 doors.
- Behind a door the six smaller doors are the six other colours, never the colour of the door.
- The same two people are swapped on both sides in line 17.
- When Dev and Leela are "apart", at least one chair with somebody on it is between them.
- In every shot of lines 12 to 21 the fallen day is on the gallery floor.
- Eight sweets for eight people.
- Colours and hair of the peg dolls match the people. Anu is always the smallest.
- Seated people are seen from the front. Behind a chair they are hidden from the waist down; no floating laps.
- The ribbon is a soft bow, imagined, and nobody is hurt or pulled.
- Any raised sign, such as a minus or a times, must exist in the kit's letters. The kit has no raised small letters, so nPr and nCr are not written.

## 13. Risks for the person who buys

- Fourteen people on one sheet, seven over seven. If the cut finds another number, look at `parts.jpg` before paying again.
- Look first at the sitting ones: all from the front, nobody with a chair drawn under them, Anu clearly smaller. Then at Dev, Leela, Grandfather and Tara: same clothes and hair in both or all four drawings.
- Rhea's dress is pale sky blue. If its edge turns green in `proof.jpg`, that is the place to look.
- The voice: names are Tara, Kabir, Anu, Dev, Leela. Listen to "forty-two ways already" and to the three long numbers in lines 7, 12 and 22.

## 14. Ideas not used

1. A wedding planner with seven chairs on a stage (the idea in the list). `three-bosses` is already a wedding on a clock, and a planner can simply give orders. In a family nobody can.
2. A suitcase with a number lock whose owner remembers the digits but not the order: the "combination lock" that is really a permutation lock. One very good joke, but it starts the way the chapter starts, and it has no place for a team of three.
