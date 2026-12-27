# Brief

**Class 12 Mathematics** · `12-lemh2-07` · Probability (conditional probability, multiplication rule, total probability, Bayes' theorem)
Book: [Mathematics Part II](https://ncert.nic.in/textbook.php?lemh2=0-7) (Reprint 2026-27). The printed section numbers in this chapter start with 13.

**The one idea.** After this film a student can explain why a detector that is right nine times in ten can say "fake" and still probably be wrong, and can work out how probably with whole numbers of things.

**The question.** The machine is right nine times out of ten. It says Great-Grandfather is a fake. So how can he probably be real?

**The picture that carries it.** One crowd of a thousand portraits walking down two roads to the same beep. Road one: fake, and caught. Road two: real, and unlucky. The portraits have faces, legs and pride. A portrait stands for one equally likely outcome, a road for a product, the beep for the event we already know. It is held from the first line to the last; the stall is the same picture with a different crowd.

**Where the comparison stops.** Real days wobble: 9, 99 and 108 are averages, and the script says "on an average day". The rates, one fake in a hundred and nine in ten, are invented for this story, not facts about any museum or machine. Great-Grandfather is treated as a portrait picked at random from the thousand, before anybody looks behind the frame.

**The wrong idea it fixes.** That "nine in ten fakes get a beep" is the same as "nine in ten beeps are fakes". It is P(beep | fake) mistaken for P(fake | beep), with the size of the honest crowd forgotten.

**The ending.** Line 0: the machine looks at Great-Grandfather and says one word. Last line: it looks at Grandmother and says the same word, and now the student knows the first thing to ask. How many grandmothers are fake?

**Ideas not used.** (1) A fake-saffron tester in a spice shop: the numbers work, but threads of saffron have no feelings, so nobody is wronged. (2) A school bag scanner that beeps at lunch boxes: funny, but it turns students into suspects. A real disease was avoided on purpose: the book already does that, and it is not a joke.

## The numbers, worked out twice

First with fractions, then by counting a thousand portraits one by one in a small program. Both agree.

| | Museum | Stall |
|---|---|---|
| Portraits | 1,000 | 1,000 |
| Fake, real | 10, 990 | 500, 500 |
| Fake and beeped | 10 × 9/10 = **9** | 500 × 9/10 = **450** |
| Fake and missed | 1 (the duke with the wristwatch) | 50 |
| Real and beeped | 990 × 1/10 = **99** | 500 × 1/10 = **50** |
| Real and quiet | 891 | 450 |
| All beeps | 9 + 99 = **108** | 450 + 50 = **500** |
| P(fake, given a beep) | 9/108 = **1/12**, about 8.3% | 450/500 = **9/10** |
| P(real, given a beep) | 99/108 = **11/12** | 50/500 = 1/10 |

With fractions: 1/100 × 9/10 = 9/1000, and 99/100 × 1/10 = 99/1000. Sum 108/1000. Then (9/1000) ÷ (108/1000) = 1/12.

## The facts, checked

The chapter was read on 27 December 2026 from the NCERT site through a web reading service, because this machine would not accept the site's security certificate directly. The text came through whole; some printed fractions were scrambled, so those formulas were read together with their worked examples and the summary. Every page read says Reprint 2026-27.

| What the film says | Where it is checked |
|---|---|
| Conditional probability is the chance of one event once another is known to have happened | Section 13.2, opening example and Definition 1; Summary |
| Knowing the beep means looking only at those who got one | Section 13.2: the known event becomes the new, smaller sample space |
| P(beep given fake) and P(fake given beep) are different questions with different answers | Section 13.5, opening paragraph on "reverse probability"; Example 18 gives 0.9 one way and about 0.083 the other |
| Chance of both = chance of the first × chance of the second given the first | Section 13.3, multiplication rule of probability, Example 8 |
| Adding the products over every road gives the total probability | Section 13.5.2, theorem of total probability, Example 15. "Real" and "fake" are a partition (13.5.1): every portrait is exactly one of them |
| Bayes' theorem: one road divided by the sum of all roads, going from what happened back to its cause | Section 13.5, Bayes' Theorem and the remark after it, where it is called the formula for the probability of causes |
| A very good test can still give mostly false alarms when the thing is rare | Section 13.5, Example 18, and Exercise 13.3, question 5. The film uses its own story and its own numbers |
| All counts and fractions | The table above |
| One fake in a hundred, nine in ten, half the stall, every person and painting | Invented for the story, and meant to look invented |

Nothing in the script is left unchecked. Not covered on purpose: independent events (section 13.4).

## Exam words

`mustSay` in `film.json`: conditional probability, multiplication rule, total probability, Bayes' theorem. On screen only, in small cards: P(beep | fake) = 9/10, P(fake | beep) = 1/12, and once, in scene 14, the formula with words in place of letters.

## Who and where

- **Tara**, 17: marigold blazer, white top, navy trousers. Wants Great-Grandfather on the wall by seven.
- **Mr Sen**, the director: lilac suit, coral bow tie. Polite, and too quick with a percentage.
- **Grandmother**: coral silk sari, pearls. Never raises her voice.
- **Great-Grandfather**: a portrait. Coral turban, cream coat. Code draws his gold frame, his face and his magnificent moustache, which does the acting: it bristles, droops and salutes.
- **In code:** the detector (a small round-eyed machine on one wheel, with a lamp on its head and a great opinion of itself), all other portraits (one drawing with many hats, collars, skin tones, hair and moustaches, plus frame and little legs), the dukes, the cat, the admiral, the duke with the wristwatch, the van, clocks, cards, the bill.

## Where every picture works

| Place | Scenes |
|---|---|
| `hall` | 0, 2, 3, 9, 16, 19 |
| `gallery` (and its blur) | 1, 5, 9, 17, 19 |
| `rejectroom` | 3, 7, 11, 13, 15 |
| `stall` | 16, 17 |
| `yard` | 6, 8, 10, 12, 14 |
| `machine` | 2, 4, 10, 14 |
| `office` | 15, 18 |
| `oldstudio` | 11, 18 |

Poses: `tarahold` 1, 2, 3 · `tarathink` 4, 6, 7, 13 · `tararun` 7, 15 · `tarapoint` 8, 12, 14, 17 · `directorproud` 1, 3, 9 · `directorlook` 15, 18 · `grandmother` 1, 19 · `greatgrand` 0, 1, 3, 7, 11, 13, 18, 19.

## Movement, scene by scene

Scene number = line number in `script.txt`, from 0. Bold = the spoken word that starts it.

- **0** `hall`: the detector rolls right up to `greatgrand` in his frame, eye to eye. On **fake** a gold lamp, a beep, his moustache shoots out sideways. On **nine** ten little lamps light, one stays off. On **wrong** the camera dives into the lens. *Joke: his moustache faints before he does.*
- **1** Everything runs backwards on **back**. `gallery`: hundreds of small portraits hop up on to the wall, one gap left in the middle. On **Tara** `tarahold` carries him in, `directorproud` welcomes. On **Grandmother** the clock shows seven and `grandmother` appears in a thought above the gap. *Joke: he checks his moustache in the shiny frame next door.*
- **2** `hall`: on **ten** ten fakes roll past, nine beeps, then on **real** ten real ones, nine nods and one beep. `machine`: inside, a cog stamps yes and no. On **medal** it pins a biscuit to its own chest. *Joke: the biscuit falls off, it eats it.*
- **3** `hall`: on **beep** the gold lamp again, `tarahold` freezes. On **ninety** a big 90% card falls on `directorproud`, who likes it. On **reject** the frame slides down a ramp into `rejectroom`. On **van** a clock shows five, and a van icon parks at six. *Joke: he salutes on the way down, very slowly.*
- **4** `machine`: two cards on two scales. On **fake** the card "fake → beep?" fills to 9 of 10. On **beeped** the arrow swings round, "beep → fake?", and stays empty. `tarathink` stands between them. *Joke: the machine reads both cards and points proudly at the wrong one.*
- **5** `gallery`: on **duke** a row of dukes, moustaches rising one after another like a wave. On **every** the camera follows a moustache along the row, and on **cat** we pull out: a cat, in a ruff. *Joke: the cat accepts a bow.*
- **6** `yard`: a thousand small portraits in the square. On **another** a gate falls and only those with a gold lamp stay in colour, the rest step back and turn pale. The card P(fake | beep) builds with "known" under the right half. On **meet** `tarathink`, then she sets off. *Joke: one quiet portrait tries to sneak in, and is sent back.*
- **7** `rejectroom`: `tararun` throws the door open. On **hundred** 108 portraits turn to look, all at once. On **ten** a museum ledger: "fakes expected: 10". On **who** a slow pan along offended faces, ending on `greatgrand`. *Joke: they all tut in canon.*
- **8** `yard`, left road: on **hundred** ten fakes step out of the thousand. On **nine** nine walk under the arch and beep. On **multiply** 1/100 and 9/10 stand on the road like two milestones and roll together into 9/1000. `tarapoint`. *Joke: a fake has his name tag on upside down.*
- **9** `yard` to `hall`: on **tenth** the duke strolls past the machine, which bows. On **wristwatch** a very big close-up. `gallery`: on **compliments** guests' speech bubbles with hearts, `directorproud` admires him. *Joke: the watch beeps the hour, he coughs over it.*
- **10** `yard`, right road: on **ninety** 990 real portraits pour in, the ground shakes. `machine`: on **one** every tenth portrait gets a gold lamp, tick, tick. On **crowd** the camera rises: the small leftovers alone fill the square. On **ninety-nine** the counter stops. *Joke: the counter needs a sit-down.*
- **11** `rejectroom`: on **admiral** he writes with a quill, his frame rocking like a ship. On **page** `greatgrand` dictates, and we see his memory for a moment, `oldstudio`, where he once sat still for nineteen days. *Joke: the complaint already reaches the floor.*
- **12** `yard`, whole: both roads at once. On **nine** nine coral portraits, on **ninety-nine** ninety-nine blue ones, meet under the one arch. On **adding** 9/1000 + 99/1000 = 108/1000 as two streams into one glass counter. *Joke: a traffic policeman portrait has the time of his life.*
- **13** `gallery`: on **eight** the 108 line up as twelve blocks of nine. On **nine** exactly one block turns coral. On **twelve** eleven blocks step forward together, `greatgrand` in front. *Joke: the coral block whistles and looks at the ceiling.*
- **14** `yard`: on **take** the left road lifts off the ground and becomes the top of a fraction; on **divide** both roads become the bottom: 9 over 9 + 99. On **backwards** `machine`: the camera flies from the lamp back along the wire, out through the lens, to the portrait. *Joke: portraits walk backwards politely, saying sorry.*
- **15** `rejectroom` door: on **van** the van's nose slides in, five to six. On **runs** `tararun` with her sums, into `office`. On **reads** `directorlook` over the desk. On **sits** he drops behind it. On **useless** the machine in the doorway, lamp dimmed, biscuit in hand. *Joke: the van driver portrait hoots and is ashamed.*
- **16** `stall`: on **take** the machine is wheeled out. On **half** the thousand split down the middle, 500 and 500. On **four hundred** and **fifty** the beeped ones stack up as ten blocks of fifty, nine coral, one blue. *Joke: the grandest king on the stall has a moustache that turns out to be painted on.*
- **17** `stall` and `gallery`, split screen: same machine, same beep, two crowds; on **common** the shares 1 in 100 and 1 in 2 grow under them, `tarapoint`. On **wet** a drop of paint runs off a very old king's nose. *Joke: he sucks it back up.*
- **18** `office`: on **again** the gold lamp becomes a magnifying glass. On **behind** `directorlook` turns the frame round. On **bill** the paper unrolls; `oldstudio`: the painter holds out the bill, and Great-Grandfather on his chair studies the ceiling. On **paid** back to `greatgrand` in the frame, moustache slowly down. *Joke: the bill has interest added in very small writing.*
- **19** `gallery`: clock at seven, `greatgrand` hops into the gap. `grandmother` meets him, close and quiet, for two full seconds. `hall`: on **machine** it rolls up to her, on **word** the lamp lights up. She looks at it. On **grandmothers** the lamp goes out by itself. Recap. *Joke: beside them the duke checks his wristwatch: well past seven.*

## Must be right

- Counts are exact wherever a crowd is shown: 1,000 as 54 × 20 less the gap left for Great-Grandfather, 10 fakes, 990 real, 9 and 99 beeps, 108 as twelve blocks of nine, the stall as 500 beeps in ten blocks of fifty. One function in code gives every portrait its number, its truth and its lamp, and every scene uses it.
- Great-Grandfather is real from the first frame: he is always one of the 99, never coral.
- Coral always means fake, blue always means real, a lit gold lamp always means a beep. A lit lamp never stands for "fake".
- The duke with the wristwatch is fake and has no lamp. He is not among the 108, and he has a moustache.
- In scene 2 the ten fakes give nine beeps and the ten real ones exactly one.
- In scene 3 the 90% card is Mr Sen's mistake. It is crossed out in scene 13, and never shown as an answer for the museum.
- P(fake | beep): the known thing stands to the right of the bar.
- A small note in scenes 7 and 12: "average numbers".
- The bill, not the 1 in 12, proves he is real. The sum only shows that the beep alone does not prove him fake.
- Friendly to the machine. It did nothing wrong; it was asked the wrong question.
- Drawn moustaches, faces and frames only on pictures we make ourselves: no copies of real paintings, and no real people, museums or companies.
