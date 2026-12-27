# Brief

**Class 11 Economics** · Measures of Central Tendency · `11-kest1-05`
Book: [Statistics for Economics](https://ncert.nic.in/textbook.php?kest1=0-8) (Reprint 2026-27), [Chapter 5](https://ncert.nic.in/textbook/pdf/kest105.pdf), pages 58 to 73

**How Did One Billionaire Make the Whole Bus Rich?** 23 scenes, 594 words, about 4 minutes, about $1.31 (budget 2).

## What the chapter covers

- [x] Arithmetic Mean (the idea and the direct method; not the assumed mean, step deviation or grouped data)
- [x] Median (ungrouped data, also with an even number of values; not quartiles or grouped data)
- [x] Mode (counting, also for things that are not numbers; not the formula for grouped data)
- [x] Relative Position of Arithmetic Mean, Median and Mode (who moves when one extreme value arrives)

## 1. The one idea

After this film a student can explain why one extreme value drags the mean away while the median and the mode stay where they are, and which of the three answers which question.

The steps, each one needed for the next (also in `film.json`):

1. **Mean.** The total, shared out equally. Fair, so a price can hang on it.
2. **But** it uses every number, so one extreme value drags it to a place where nobody is.
3. **So** ask for the middle of the line instead: the median. It does not care how far away the end is.
4. **But** tea flavours have no total and no line. So count: the mode. And for the number of samosas only the mean will do.

## 2. The question

A billionaire gets on a bus, and the average passenger is rich. Nobody has one rupee more than before. How?

## 3. The story

- **Who:** Zoya, a tour guide who keeps her promises, and Mrs Pinto, who runs the fairest tea house in the hills.
- **Wants:** hot tea for nine cold passengers, in the fifteen minutes before the bus leaves.
- **What goes wrong, and then worse:** the price of tea hangs on the average income of the bus. A billionaire's car breaks down, he gets a lift, and tea jumps from ₹40 to ₹10,036. It is cash only, and he never carries any. Leaving him out would be unfair, and Mrs Pinto will not have it.
- **The turn:** Zoya stops asking "how much?" and asks "who is in the middle?" The median has not moved, and tea is ₹40 again.
- **Then once more:** one pot, three flavours. Neither mean nor median can help. Counting hands can. And the mean, which looked guilty, turns out to be the only one that can tell the cook how many samosas to fry.

## 4. The picture that carries it

**A staircase up a mountain.** One step is ten thousand rupees a month. Nine slips stand on steps 2 to 6. The billionaire's slip stands on step 10,000, above the clouds.

**Three flags, like triplets.** The same small enamel flag three times, with a face and two short legs: MEAN is cherry red, MEDIAN cobalt blue, MODE honey yellow. They begin on step 4 and are taken for one and the same.

- **MEAN** is tied to every single slip by a thin red thread. That is what "uses every number" looks like. When one slip goes far away, its thread drags the flag along.
- **MEDIAN** has no threads. It only looks left and right and stands in the middle of the line.
- **MODE** carries a small counter, click, click, and goes where the crowd is.

**Where the comparison stops.** The staircase shows amounts of money, not how good or important anybody is. Nobody climbs it to "become" somebody. All ten slips are the same size and stand in the same white cup. For the mode of the flavours and for the samosas we leave the stairs: they are not amounts of money.

## 5. The wrong idea it fixes

"The average is what a normal person has." And its opposite, which is also wrong: "The mean is a bad average." The mean is right every time in this film. It answers a different question.

## 6. The jokes

- **Mean:** the average passenger lives past step one thousand. We go and visit. There is only a goat.
- **Extreme value:** everybody is a crorepati on average, "and the cash has not heard the news".
- **Median:** pay him ten times more, and he is still just the last in line.
- **Mode:** Mrs Pinto once took the average of ginger, lemon and rose. It tasted like a wet garden.
- **All of them:** two samosas each, on average, and nobody had two.

## 7. The ending

The first image is a man getting on a bus. The last line is "who else is on the bus". By then the student knows why it matters. Without a word, the goat gets on as well: the average passenger has finally arrived.

## 8. The numbers

All incomes are invented, in rupees a month. The words INVENTED FIGURES stand small on the screen in scene 3.

| | Slips | Total | Shared by | Mean | Median | Mode | Tea (mean or median ÷ 1,000) |
|---|---|--:|--:|--:|--:|--:|--:|
| **Before** | 20,000 · 30,000 · 30,000 · 40,000 · 40,000 · 40,000 · 50,000 · 50,000 · 60,000 | 3,60,000 | 9 | 40,000 | 40,000 (the 5th) | 40,000 (three times) | ₹40 |
| **After** | the same nine, and 10,00,00,000 | 10,03,60,000 | 10 | **1,00,36,000** | 40,000 (5th and 6th are both 40,000) | 40,000 (three times) | mean: **₹10,036**; median: ₹40 |
| **If he earned ten times more** | the same nine, and 100,00,00,000 | 100,03,60,000 | 10 | 10,00,36,000 | 40,000 | 40,000 | mean: ₹1,00,036; median: ₹40 |

- **Steps** (amount ÷ 10,000): 2, 3, 3, 4, 4, 4, 5, 5, 6. The mean before: step 4. The billionaire: step 10,000. The mean after: step 1,003.6, about a tenth of the way up.
- **Is he a billionaire?** Ten crore a month is 120 crore a year: more than a billion rupees (100 crore) every year.
- **Hands:** ginger 5, lemon 3, rose 2. Together 10.
- **Samosas:** nine people had 1, one had 11. Together 20. Mean 2, median 1, mode 1.

Worked out with a small Python program (`statistics.mean`, `median`, `multimode`), not in the head. The deviations from the mean add up to zero both times.

## 9. The facts, checked

The chapter was read in full in the official PDF, through a page reader. One page (64, where the median begins) came out garbled there; its text was read in two copies of the same chapter (SATHEE, IIT Kanpur, and the 2023-24 print). The sources outside the chapter (NIST, OpenStax, von Hippel) were read in extracts, at the passages named here, not from cover to cover.

| What the film says | Line | Where it is checked |
|---|---|---|
| The average passenger earns more than a crore after he gets on | 0, 7 | Worked out above: ₹1,00,36,000 |
| Tea costs one rupee for every thousand the average passenger earns | 2 | Invented rule of the story. 40,000 → ₹40; 1,00,36,000 → ₹10,036 |
| Nine slips: one on step two, two on three, three on four, two on five, one on six | 3 | Invented figures, table above. 1 + 2 + 3 + 2 + 1 = 9 |
| Arithmetic mean: add everything up, divide by how many there are | 4, 6 | Chapter 5, section 2, page 59 |
| The mean of the nine is forty thousand, step four; tea is forty rupees | 4 | Worked out above: 3,60,000 ÷ 9 |
| With ten crore more, divided by ten, tea is ten thousand and thirty-six rupees | 6 | Worked out above: 10,03,60,000 ÷ 10 = 1,00,36,000 |
| The mean is what each would get if the money were shared equally | 9 | Chapter 5, page 59: the total divided by the number of observations. "Shared equally" is the same sum in our words |
| The sum is not wrong | 9 | Worked out above; the mean stays a correct mean when a value is extreme |
| His slip is on step ten thousand; the mean is past step one thousand | 10 | Worked out above: 10,00,00,000 ÷ 10,000, and 1,003.6 |
| The mean uses every number, so one extreme value can drag it along | 10, 21 | Chapter 5, page 63: "arithmetic mean is affected by extreme values. Any large value, on either end, can push it up or down"; section 7, page 70 |
| The mean can be a value that nobody has | 11, 20 | Seen in our own list; also chapter 5, example 1, page 60: marks 40, 50, 55, 78, 58, mean 56.2 |
| You cannot leave a true value out only because it is extreme | 12 | Not in the chapter. NIST/SEMATECH e-Handbook of Statistical Methods, 1.3.5.17 and 1.3.5.17.3: without a reason to think the point is wrong "it should not be deleted without careful consideration". A wrong entry may go; his is true |
| Median: put the values in order and take the middle one | 13, 14 | Chapter 5, section 3, pages 64 and 65 |
| With ten values, the fifth and the sixth, and halfway between them | 14 | Chapter 5, page 65: with an even number, "the arithmetic mean of the two middle values"; example 6 |
| A bigger largest value does not change the median | 15 | Chapter 5, section 3, page 64: "it remains unaffected if, say, the size of the largest value increases"; worked out above |
| With an extreme income in the list, the median says more about a typical person | 16 | Chapter 5, section 7, page 70: "Median is a better summary for such data"; OpenStax, *Introductory Statistics*, section 2.5, example with one income of 5,000,000 among 49 of 30,000 |
| Flavours cannot be added and divided | 17 | OpenStax, *Principles of Data Science*, section 3.1: the mean and the median are for numbers only |
| The mode is what turns up most often; it also works for things that are not numbers | 18 | Chapter 5, section 5, page 68, and section 7, page 70; OpenStax, *Introductory Statistics*, section 2.5, note with colours |
| Two each on average, ten guests, so twenty; the mean gives you the total back | 19 | From the definition on page 59: total = mean × number. For guests to come it is an estimate; here it fits exactly |
| Two each on average, nobody had two, nine had one, one had eleven | 20 | Worked out above: 9 × 1 + 11 = 20; 20 ÷ 10 = 2 |
| At first all three stood on step four | 21 | Worked out above: mean 40,000, median 40,000, mode 40,000 |
| They answer three different questions, so ask which average it is | 21, 22 | Chapter 5, section 1, page 59 (the farmer's three questions), and section 7, page 70: choose the average for the purpose |

**Two places where the chapter needs care. A teacher should look at both.**

- Section 6 (page 70) says the median is *always* between the mean and the mode. That is a rule of thumb, not a law: P. von Hippel, "Mean, Median, and Skew: Correcting a Textbook Rule", *Journal of Statistics Education* 13(2), 2005; OpenStax, section 2.6, says "often". In our list the median and the mode are even equal. So the film shows who moves, and never says "always between".
- Exercise 2(i) gives the **median** as the best average for qualitative data, but section 7 says "Mode is generally used to describe the qualitative data". Flavours have no order, so only the mode can work here. The film follows section 7.

**Made up:** the tea house and its rule, all incomes, the billionaire and his buttons, the hands, the samosas, the goat.

**Not checked:** no Class 11 teacher has read it yet.

## 10. Who and where

Same face, hair and clothes in every drawing.

- **Zoya**, the guide, 23: curly black bob, honey-yellow hairband, cherry-red quilted jacket, ivory roll-neck, navy trousers. Habit: holds up her tour flag even when nobody is lost.
- **Mrs Pinto**, tea house owner, 60: silver-white waves, long cobalt-blue tunic, yellow shawl. Habit: turns her price sign with great ceremony.
- **The billionaire**, about 50, invented, and he looks like nobody we know: a cloud of salt-and-pepper curls, coral glasses, plum velvet suit with six huge pearl buttons. Habit: perfect manners. He has no name in the film. He is never greedy or mean, only not used to the world.
- **The lady** in the camel coat and **the young man** in the yellow jumper: two of the nine passengers.
- **The other seven** are always the same seven woolly hats, wrapped up to the eyes in scarves, with mittens that match: red, blue, yellow, white with a pompom, lilac, striped, one with ear flaps. Drawn in code: eyes, never a whole face.

**In code:** ten identical white cups with faces and short legs, each carrying one folded slip like a sail; the three flags; the stairs; the price sign; the teapot; the cherry-red bus with a friendly face; the long plum-coloured car and a second one like it; the goat; buttons; a round clock with a fifteen-minute slice; the big pot and three smaller tea packets; samosas; clouds.

| Place | Scenes |
|---|---|
| `coach` | 0, 5, 12, 22 |
| `hilltop` | 0, 1, 5, 8, 22 |
| `tearoom` (and its blur) | 2, 4, 6, 7, 8, 9, 12, 13, 14, 15, 16, 20 |
| `kitchen` | 17, 18, 19 |
| `slope` | 3, 4, 10, 16, 21 |
| `meadow` | 10, 11, 22 |
| `summit` | 10, 15 |
| `mountain` | 1, 10, 11, 21 |

| Pose | Scenes |
|---|---|
| `zoyaguide` | 1, 5, 11, 16, 22 |
| `zoyathink` | 2, 9, 13 |
| `zoyawalk` | 8, 11, 12, 13, 14 |
| `richhail` | 0, 5, 15, 22 |
| `richsorry` | 8, 12, 16, 20 |
| `richsit` | 0, 5, 12, 22 |
| `pintosign` | 2, 4, 6, 16 |
| `pintoshock` | 12, 19 |
| `pintotaste` | 17, 18 |
| `pintotray` | 9, 19, 20 |
| `ladypurse` | 1, 7, 16, 20 |
| `mancheer` | 1, 7, 16, 20 |

**Voice.** `indian-male` at 1.05, dry and warm: the film is full of lakhs, crores and rupees. Listen to: "crore", "ten thousand and thirty-six", "Mrs Pinto", the pause before "Just a goat".

## 11. Movement, scene by scene

Scene number = line number in `script.txt`, from 0. **Bold** = the spoken word that starts it. `names` are painted places and poses. Times are guesses from before the voice existed. Where the finished `scenes.tsx` differs from this plan, `scenes.tsx` is right; the shots that changed are corrected here.

**0** · 0:00, 11 s
- `hilltop`, low and close to the road: `richhail`, polished ivory shoes first, steps up into the red bus on **billionaire**. The bus sinks a little and looks surprised.
- `coach`, wide: `richsit` in the third row, seven woolly hats turn to him. On **average** a gold glow runs along the row from seat to seat; on **crore** a small card pops up over every hat: ₹1,00,36,000.
- Close on one mitten: on **tea** it opens. Two coins. On **How** the camera dives between them, and the clock runs backwards.
- *Joke: the bus tries to stand up straighter, because it is rich now.*

**1** · 0:12, 10 s
- `mountain`, very wide: the tiny red bus puffs along the foot of the mountain on **bus**; its breath makes small clouds on **cold**.
- `hilltop`: the bus stops, the door folds open. `zoyaguide` jumps out on **Zoya**, flag up. The passengers come out behind her in a neat row: the lady, the young man and seven hats, with a counter to nine on **nine**.
- Close: on **fifteen** the round clock drops onto the bus's roof with a red slice of fifteen minutes. On **sixteen** the bus gives one short, strict honk.
- *Joke: one pompom is still shaking after everybody else has stopped.*

**2** · 0:23, 12 s
- `tearoom`, wide, camera comes in through the door: `pintosign` straightens a blank price sign on **fairest**, one millimetre.
- `tearoom_blur`, close on the counter: on **write** nine pencils move behind nine raised hands; on **names** a name on a slip is rubbed out by a very polite eraser. The slips fly into a teapot.
- The sign fills the screen: on **one** a coin ₹1 stands next to a stack ₹1,000; on **average** a seat with a question mark appears: whose income?
- *Joke: `zoyathink` looks under the teapot for the catch.*

**3** · 0:35, 10 s
- `slope`, wide: nine white cups march out of the teapot, each with its slip like a sail. The stone stairs unfold from left to right like a fan, step numbers 1 to 7 on them. ₹10,000 stands on the first step. Small: INVENTED FIGURES.
- Close, moving up with the cups: they hop on their steps exactly on **two**, **three**, **four**, **five**, **six**. The pile on step four is three cups wide.
- *Joke: the cup on step six looks at the view for a moment, then sees how far the stairs go on.*

**4** · 0:46, 11 s
- `slope`: on **adds** the nine cups pour into one glass teapot: ₹3,60,000. On **equally** it pours back nine levels that are exactly the same. Each cup floats to step four on **Forty**.
- On **mean** the first enamel flag, red, climbs up and plants itself: MEAN. Thin red threads run from it to every cup. For one second two more flags just like it stand beside it, half hidden.
- `tearoom`: on **costs** the sign turns: ₹40. `pintotray` crosses the picture; on **kettle** a first ribbon of steam.
- *Joke: the kettle clears its throat before it sings.*

**5** · 0:58, 10 s
- `hilltop`, wide: on **long** a plum car drives in, and in, and in. It is longer than the picture. On **cough** one small puff; on **dies** the whole car sinks onto its tyres and one hubcap rolls away.
- Close: `richhail` on **owner**, `zoyaguide` points him to the bus with her flag. On **buttons** the camera dives into one of his pearl buttons, and we see a shirt, a cardigan, a coat, all with that button, on **wearing** the row of hats look down at themselves.
- `coach`: he is `richsit` in the third row, seat belt on, hands folded. Nobody has told him that this is a tea stop.
- *Joke: the hubcap comes back, bows, and lies down.*

**6** · 1:08, 10 s
- `tearoom_blur`, close: on **tenth** a tenth cup, the same as the others, walks up with its slip. The slip unfolds, and unfolds: ₹10,00,00,000 on **crore**.
- On **adds** the glass teapot fills until the lid dances. On **divides** ten spouts, ten equal levels, up to the ceiling. The number: ₹1,00,36,000.
- `tearoom`: `pintosign` turns the sign on **sign**; it needs three turns to stop. ₹10,036 on **ten** (2). One silent second: the kettle stops singing.
- *Joke: she gives the comma a little polish.*

**7** · 1:19, 10 s
- `tearoom`, wide and golden: on **rich** confetti, `mancheer` jumps, the seven hats wear tiny paper crowns, the camera circles.
- On **purses** everything stops in the air. `ladypurse`, close: we look up out of the purse at her face. Two notes and a button inside.
- Inside the purse: on **cash** a ₹50 note with a small sleepy face; on **news** it shrugs and turns over.
- *Joke: the paper crowns come down very slowly.*

**8** · 1:29, 6 s
- `tearoom_blur`, close: `richsorry`, and on **money** both his pockets turn out by themselves: one moth, one pearl button.
- `hilltop`, wide: on **other** a second plum car glides past, going the wrong way, six gloved hands waving six wallets out of its windows. Gone.
- *Joke: the moth is wearing a tiny bow tie.*

**9** · 1:36, 11 s
- `tearoom`: on **wrong** `zoyathink` goes over the sum on the sign with a magnifying glass; on **perfect** a round gold tick stamps itself on it.
- `tearoom_blur`, along the counter: on **shared** ten cups stand in a row under ten golden piles of exactly the same height, one crore and a bit each. It is lovely. The piles are see-through, like a wish.
- On **sharing** nine piles pop like soap bubbles; only the tenth is real, and it has gone back to its cup.
- *Joke: one cup keeps its hands up for a moment, just in case.*

**10** · 1:48, 10 s
- `slope` to `mountain`: on **step** the camera flies back until the whole staircase is seen, a thin line up the mountain. All nine cups are in one tiny circle at its foot.
- `summit`: on **clouds** we come up through the white. The tenth cup stands alone on the last step, 10,000, very politely, scarf blowing.
- `mountain`: on **every** all ten threads of the red flag light up; on **drag** the long one goes tight, and MEAN is pulled off its feet, up and up, past a stone marked 1,000 on **thousand** (2). MEDIAN and MODE, on step four, watch it go. Drawn to scale.
- *Joke: MEAN holds on to its hat. It has only just got the hat.*

**11** · 1:58, 6 s, then a pause
- `mountain`: the camera climbs the stairs behind `zoyawalk` on **go**, out of breath, step after step.
- `meadow`, wide: on **Nobody** an empty landing, wind, grass, the red flag. Zoya waves to no one. Hold.
- Close: on **goat** a goat puts its head into the picture from below, with half a flower. It looks at us as if we were late.
- *Joke: the goat. It is wearing a name badge: AVERAGE.*

**12** · 2:06, 11 s
- `tearoom`: `zoyathink` slides the tenth cup off the end of the counter with one finger on **out**; `pintoshock` on **shocked**, palm up, and the cup stops on her hand.
- `coach`: three quick looks at him, `richsit`, closer each time: on **cold** blue nose, on **polite** he lets a fly have the window seat, on **bus** he strokes the armrest, delighted, his first bus.
- `tearoom`: on **delete** a giant pink eraser comes in over `richsorry`; Mrs Pinto takes it away and puts it in her drawer. The clock: ten minutes left.
- *Joke: the fly says thank you.*

**13** · 2:18, 9 s
- `tearoom_blur`, close: `zoyathink` at **much**, a gold ₹ over her head bursts; on **middle** a small blue light goes on.
- `tearoom`, along the counter: on **line** ten cups shuffle into order, the same distance apart, the smallest number on the left. The biggest is simply number ten.
- On **both** `zoyawalk` comes from the left and her mirror image from the right, one finger each. Cup by cup sits down: 1 and 10, 2 and 9, 3 and 8, 4 and 7.
- *Joke: cup ten sits down as neatly as if it had been asked to dinner.*

**14** · 2:28, 8 s
- `tearoom_blur`, very close: `zoyawalk` and her mirror image stop, one finger each. On **fifth** and **sixth** the last two cups look at each other. Both slips open on **Both**: ₹40,000 and ₹40,000.
- Pull back along the counter: on **halfway** a blue thread between them, and at its middle ₹40,000. On **median** the blue flag plants itself there: MEDIAN. Five cups before it, five after it.
- *Joke: the two cups look at each other: you too?*

**15** · 2:37, 9 s
- Along the counter to the right end: `richhail` behind cup ten, greeting everybody. On **ten** its slip unrolls: ₹1,00,00,00,000.
- `summit`: the cup shoots up far past the last step, through a second layer of clouds, on **still** cut back to `tearoom`: it is standing in the same place in the line. Number ten.
- On **head** the blue flag, close, looking straight ahead, while cup ten waves at it. Its eyes close slowly. A nap.
- *Joke: up there, the cup says good morning to an astronaut's glove.*

**16** · 2:46, 9 s
- `slope`: on **typical** step four, and the blue flag exactly there with the crowd.
- `tearoom`: on **turns** `pintosign` flips the sign, one turn, done: ₹40 on **Forty**. On **cheer** `mancheer`, and seven hats fly up; `ladypurse` closes her purse with a click.
- Close: on **borrows** two fingers and a plum velvet sleeve; `zoyaguide` lays four ten-rupee notes on his palm. `richsorry` holds out his hand for them.
- *Joke: he holds one note up to the light. So this is it.*

**17** · 2:55, 11 s
- `kitchen`, wide: on **Five** the clock slides in, a thin red slice. On **pot** one huge pot lands on the plate, bang. On **Ginger**, **lemon**, **rose** three tea packets step forward with three small sounds.
- Close: on **add** the red MEAN flag arrives, puffing, holding a plus sign and a ÷10. It tries to stack the packets. They fall over.
- On **once** a memory in a soft white frame: `pintotaste`, one sip. On **garden** a snail and a wet leaf come out of the cup, under a small rain cloud of their own.
- *Joke: the snail asks for sugar.*

**18** · 3:06, 8 s
- `kitchen`, seen over the hats: on **hands** ten mittens and sleeves go up. On **two** two pink petals land on hands, on **three** three lemon slices, on **five** five pieces of ginger. Five are clearly a crowd.
- On **often** the yellow flag clicks its counter and plants itself in the biggest crowd: MODE on **mode**. On **Ginger** (2) the ginger packet dives into the pot, `pintotaste` nods, steam fills the screen.
- *Joke: the plum sleeve went up for ginger, very straight, like in school. It is his first vote about tea.*

**19** · 3:15, 11 s
- `kitchen`: on **useless** the red flag sits on a flour bag, very small. On **cook** `pintoshock` steps between it and us.
- On **two** a plate with two samosas; on **Ten** ten plates; on **fry** two samosas land on each: a grid of 2 × 10. On **total** the red flag pulls its threads together and holds all twenty, proud: 2 × 10 = 20.
- `pintotray` carries out the mountain of samosas.
- *Joke: one samosa has a face, and is proud to be an average.*

**20** · 3:27, 7 s, then a pause
- `tearoom`, wide: `pintotray` sets down the tray; on **eaten** a cloud of crumbs, then an empty tray. On **average** the red flag puts a card on it: 2 EACH.
- Slow, along the plates from left to right: on **nobody** each plate shows its crumbs. One, one, one, `ladypurse`, one, ... on **eleven** the last plate, and behind it `richsorry`. His pile of eleven tiny paper cases is taller than the teapot.
- *Joke: two small cards join in at the end: MEDIAN 1, MODE 1. *

**21** · 3:35, 10 s
- `slope`, the same framing as in scene 4: on **mean**, **median** and **mode** the three flags take their old places on step four, arm in arm, on **triplets** they blink together.
- On **extreme** the tenth cup walks through the picture, says sorry, and goes up. The thread: MEAN is off, out of the picture; the other two watch. Then it stands on its own step, 1,003.6, marked as not to scale.
- On **questions** each holds up its own card. MEAN: SHARED EQUALLY? MEDIAN: WHO IS IN THE MIDDLE? MODE: WHAT IS MOST COMMON?
- *Joke: the cup says sorry on its way through.*

**22** · 3:46, 8 s, then about 7 s to the end
- `hilltop`: honk. `zoyaguide` counts everybody in on **average**. On **which** the three flags look at each other out of three windows. `richhail` gives Zoya one pearl button for the forty rupees.
- `coach`, a slow walk along the aisle: on **who** hat, hat, the billionaire, hat; on **bus** the last seat: the goat, seat belt on, eating the old sign. 0,036 is left of it.
- `meadow`, wide: the bus drives away below, then the recap: mean = the total, shared equally · median = the middle of the line · mode = the most common · one extreme value drags the mean.
- *Joke: the average passenger has finally got on the bus.*

## 12. Must be right

- **Every number is in the table in section 8.** Write amounts the Indian way: ₹1,00,36,000, not ₹10,036,000. The price is ₹10,036 and the average income is ₹1,00,36,000: never swap them.
- `slope`: steps are equal in height and width, cups on 2, 3, 3, 4, 4, 4, 5, 5, 6. MEAN, MEDIAN and MODE all on 4.
- `mountain`: to scale. Bottom step = 0, top = 10,000. The mean is at 0.10036 of the way up, the nine cups are inside the first pixel or two, so they get a circle with a magnifier, marked as such. The step stones in `summit`, `meadow` and `slope` are close-ups.
- The red flag moves **only** when a slip is added or changed. The blue and the yellow flag stay on step four from scene 4 to the end when they stand for incomes. In scene 15, "ten times more", MEAN would move again (to step 10,003.6): keep it out of that picture.
- In the line of cups (13 to 15) the distance between cups is equal. It shows order, not amount. That is the point.
- The tea levels are honest: nine pours add up to the pot, and the pot shares out the same amount again.
- Who wrote which slip is never shown, except the tenth. No cup is sad, dusty or smaller. No joke about earning less. No pity, no charity: the passengers are well off, and all they lack is ten thousand rupees **in cash** for one tea.
- He pays Zoya back with one of six buttons in scene 22, so his jacket has five and a loose thread from then on (cover it in code). The button in his pocket in scene 8 is a spare one.
- Scene 7: the notes are drawn plain, with a number and a small face, not as copies of real banknotes.
- Seven hats + the lady + the young man = nine passengers. With the billionaire ten. Zoya, Mrs Pinto and the driver are not counted, and do not eat samosas on screen.
- Hands in scene 18: the nine and the billionaire, 5 + 3 + 2.
- Scene 9: the ten equal piles are see-through. Nothing on screen says that he ought to share, or that he ought not to. It is a question about sums.
- Never print or say that the median is *always* between the mean and the mode, or that the mean is wrong.

## 13. Ideas not used

- **The average shoe.** A shop orders five hundred pairs in the average size, 7.3, and nobody can buy one. Very good for the mode, but the extreme value has nothing to do in it.
- **The average river.** A team wades through a river that is "on average" knee-deep. A strong picture for the mean, but an old joke that students know, dangerous to copy, and there is no place in it for the mode.
