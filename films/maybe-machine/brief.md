# Brief

**Class 9 Mathematics** · `9-iemh1-07` · The Mathematics of Maybe: Introduction to Probability (scale of probability, theoretical and experimental probability, gambler's fallacy)
Book: [Ganita Manjari Part I](https://ncert.nic.in/textbook.php?iemh1=0-8), First Edition April 2026. The whole chapter was read, pages 155 to 173.

**The one idea.** After this film a student can explain why tails is not "due" after five heads, using four linked ideas: chance runs from 0 to 1; one out of two only works when both outcomes are equally likely; the experimental result tends towards the theoretical one over many tosses; each toss is independent.

**The question.** The coin came up heads five days in a row. Surely tails is due today?

**The picture that carries it.** The coin is a perfectly friendly person with no memory. Every toss it meets the family for the first time. Heads is always the brother's sky blue, tails is always her raspberry pink, from the first scene to the recap.

**Where the comparison stops.** The coin is not forgetful, it is metal: it never had anything to remember. The coin here is fair and tossed fairly, and landing on its edge is not counted (the machine tosses again), as in the book. Real hand tosses have a tiny lean: in a study of 350,757 flips, coins landed on the side they started on about 50.8% of the time. That does not make tails due after heads, and the film does not go into it.

**The wrong idea it fixes.** That luck keeps accounts and must pay back. Also two smaller ones: that everything with two outcomes is half and half, and that the law of large numbers works by cancelling the early lead.

**The ending.** She finally wins the toss, and the plate is empty. The chance is zero, and Grandmother, like the coin, remembers nothing.

**Ideas not used.** (1) A weather presenter on trial for saying "40 percent" when it rained: good, but it teaches only the scale. (2) A cricket captain who has lost every toss of the season: the book already uses the cricket toss, and everyone expects it.

## The facts, checked

Sections are of Chapter 7 unless another source is named.

| What the film says | Where it is checked |
|---|---|
| Probability measures how likely something is, from 0 to 1 | Sections 7.1 and 7.1.2, and the chapter summary |
| 0 is impossible, 1 is certain, most events are in between | Section 7.1.2 |
| Heads or tails is certain, 1 | Section 7.3.1: the two outcomes are the whole sample space. 1/2 + 1/2 = 1 |
| Two outcomes are not always half and half; they have to be equally likely | Section 7.2, point 2, and end-of-chapter exercise 3 |
| A fair coin is balanced, so neither side comes up more often in the long run | Section 7.2.3, box "Fair and Unbiased" |
| Theoretical probability: favourable outcomes out of all possible outcomes, no experiment needed; 1/2 for tails | Section 7.2.2; the value 1/2 is in section 7.1.1 |
| Experimental probability: times it happened divided by number of trials | Section 7.2.1 |
| With more trials the experimental value tends to get closer to the theoretical one: law of large numbers | Section 7.2.3, the paragraph before "Think and Reflect" |
| Few trials can be far off | Section 7.2.3, same paragraph |
| After a run of heads, tails is still 1/2; past flips change nothing; this is the gambler's fallacy | Section 7.2.3, box "Gambler's Fallacy" |
| Each toss is independent | Section 7.2.3, Example 6 (said there of a die), and section 7.4 (independent trials) |
| Six tosses give 64 equally likely paths, one of them all heads; after five heads two paths are left | Arithmetic: 2 × 2 × 2 × 2 × 2 × 2 = 64. The method is the tree diagram of section 7.4, which the book draws for two tosses |
| 7 of 10, 55 of 100, 510 of 1,000 heads; leads of 4, 10 and 20 | A computer simulation, see the next section. Not from the book |
| After five heads in a row: 31 times, then 16 heads and 15 tails | The same simulation |
| The lead can grow while the fraction comes closer to one half | Arithmetic on the same numbers: 7 − 3 = 4 is 0.7; 510 − 490 = 20 is 0.51 |
| Same-side lean of real tosses (only in this brief, not in the film) | Bartoš and others, *Fair coins tend to land on the same side they started*, arXiv 2310.04153 |

## The thousand tosses

The machine in the story was not built. Its results are one real run of a fair random generator, and every counter, wall of coins and list in the film must use this run:

```js
const tosses = () => { let a = 32928; return Array.from({length: 1000}, () => {
  a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296 < 0.5 ? 'H' : 'T'; }); };
```

| Tosses | Heads | Tails | Heads as a fraction | Heads ahead by |
|---|---|---|---|---|
| 10 | 7 | 3 | 0.7 | 4 |
| 100 | 55 | 45 | 0.55 | 10 |
| 1,000 | 510 | 490 | 0.51 | 20 |

- First ten: H T H T H H H T H H.
- "After five heads" counts every toss whose five tosses before it were all heads: 31 of them, 16 heads and 15 tails. The first three are tosses 64, 65 and 66. About 31 is what theory expects (995 ÷ 32).
- This run was chosen from many because its numbers are easy to say. They are ordinary for a fair coin: a lead of 20 or so in a thousand is typical. Another run would give other numbers, sometimes further from one half. Print "one run of 1,000" small in scenes 11 to 13.

## The calendar

| Day | Toss | Who gets the gulab jamun |
|---|---|---|
| 1 to 5 | heads every day | the brother |
| 6 | heads (scene 3) | the brother |
| 7, morning | the machine makes 1,000 tosses | Grandmother, quietly |
| 7, lunch | tails (scene 18) | nobody: the plate is already empty |

## Where every picture works

| Place | Scenes |
|---|---|
| `dining` (and its blur) | 0, 1, 2, 3, 6, 7, 17, 18, 19 |
| `skylight` | 0, 3, 17 |
| `workshop` | 8, 9, 10, 11, 13 |
| `veranda` | 4, 9, 14, 16 |
| `pier` | 5, 6, 7, 10, 11, 19 |
| `memory` | 2, 10, 14, 18 |
| `plaza` | 11, 12, 13 |
| `meadow` | 15, 16 |

Poses: `girlsure` 0, 2, 8, 17 · `girlshock` 3, 4, 10, 19 · `girlpeer` 4, 10, 13 · `girlbuild` 9, 11 · `girljoy` 0 (imagined), 12, 18 · `brochew` 0, 3, 16 · `brotheory` 1, 6 · `granguard` 1, 7, 12, 17, 19 · `gransneak` 9, 13, 14.

In code: the coin (gold rim, blue H side, pink T side, a sweet blank face with two dots and a small smile), the round lunch table with a white cloth, the plate with a shiny steel dome lid, the gulab jamun with a drop of syrup, fork, speech cards, day calendar, samosa, whale, the Maybe Machine (wooden spoon, spring, cog wheels, clock face as the counter), graphs, coin crowds, the 64 paths.

## Movement, scene by scene

Bold = the spoken word that starts it.

- **0** `dining`: five calendar pages flip, each with a coin landing blue: on **five** thud, thud, thud, quicker each time. On **brother** `brochew`, five empty paper cups stacking up beside him. On **today** `girlsure`. On **tails** the coin floats up into `skylight` and she sees herself in it, `girljoy` with a crown. *Joke: the fifth calendar page already has a bite in it.*
- **1** `dining`, wide, then low along the table: on **one** the lid lifts and a single gulab jamun shines like a planet. On **heads** `brotheory` in blue, on **tails** she points in pink, the coin between them bowing to both. On **Grandmother** `granguard` slides in behind the plate. *Joke: a small drop of syrup is already on her sari edge. She covers it.*
- **2** `dining`: `girlsure` marches in; the fork is laid with a ruler; on **speech** the cards unroll over the table and out of the picture. On **except** dive into the coin: `memory`, empty frames, a cricket-quiet hall. *Joke: the speech has page numbers.*
- **3** `skylight` from below: on **up** the coin rises and turns slowly against the sky; on **down** it falls straight at us; `dining` shakes, on **heads** blue. On **chews** `brochew` in huge close-up, very slow. `girlshock` behind him, out of focus. *Joke: he offers her the empty fork.*
- **4** `veranda`: on **six** six blue coins line up on the step. On **coin** `girlpeer` with a magnifying glass; the coin's face fills it, friendly. On **idea** her thought cloud taps her on the shoulder; she waves it away. *Joke: she measures the coin, weighs it, and listens to it with a stethoscope.*
- **5** `pier`: the coin rolls along; a pale rock marked 0 at the left, a golden island marked 1 at the right. On **samosa** a coin spins and lands as a samosa on the rock, which politely sinks. On **certain** a coin reaches the island, half blue, half pink. On **between** the camera glides back along the pier. *Joke: the samosa apologises.*
- **6** `pier`: she carries a pink T flag looking for its place. On **theory** `dining`: `brotheory` with a board cut exactly in half; on **half** he sets every small thing in the room down on the middle of the pier. On **whale** the window of `dining` goes blue: one enormous friendly eye. *Joke: the whale has brought flowers.*
- **7** `dining`: a very long bench, a very small napkin, `granguard` takes the extra plate away. On **equally** a balance: whale on one side, no whale on the other, it crashes down; on **balanced** the coin's two sides, perfectly level. Then `pier`: the whale's flag slides down almost to 0. *Joke on "head start": the H side leans over a starting line and is pulled back.*
- **8** `workshop`: on **one** her pink side drops into the top box of a fraction, on **two** both sides drop into the lower box; on **half** the flag is planted in the exact middle of a small pier model on the bench. `girlsure`, hands behind her back: no touching. *Joke: the coin holds a "do not touch" sign.*
- **9** `veranda`, then `workshop`: she strides off with the kitchen clock; `gransneak` crosses behind her the other way. `girlbuild`: on **spoon**, **spring** and **clock** each part jumps into place. On **Machine** the lights ring, a coin is tossed, caught, and the counter clicks to 1. *Joke: the kitchen wall has a clean round patch where the clock was.*
- **10** `workshop`: the first ten tosses, in order, land on a rail as blue and pink. On **divide** 7 slides over 10; on **seven** (the second one) a marker on `pier` stops at 0.7. On **cheat** `girlpeer` nose to nose with the coin, `girlshock`. On **never** `memory`: the coin shakes her hand. *Joke: it reads her name badge.*
- **11** `workshop`: ten coins whisper to each other on **gossip**. On **hundred** the camera pulls up to `plaza` with a hundred, on **thousand** all thousand. A line graph runs along `pier`: 0.7, 0.55, 0.51, its wobbles getting smaller around the 0.5 line. `girlbuild` oils the machine, which is steaming gently. *Joke: the spoon wears a tiny towel.*
- **12** `plaza`: `girljoy`, then on **no** she stops in the air. On **four** four extra blue coins stand among ten, huge. On **twenty** twenty extra blue coins stand among a thousand, and we have to look for them. Two bars: the lead grows, the share of the crowd shrinks. On **paid** `granguard` closes an empty account book. *Joke: one blue coin waves so that we can find it.*
- **13** `plaza` seen as one long row: a pink-rimmed frame slides along and stops at every five blue coins in a row; 31 following coins jump out into two piles. `workshop`: on **sixteen** and **fifteen** the piles stand side by side on the bench, `girlpeer` between them. On **shrug** the coin shrugs. Behind the window `gransneak`. *Joke: the piles compare heights like brothers.*
- **14** `veranda`: a scoreboard, and the coin asleep in front of it. On **independent** the thread that joins the tossed coins is snipped, and each floats off alone. On **first** `memory`: the coin enters, amazed, for the seventh time, with the same small suitcase. `gransneak` passes with a covered plate. *Joke: the visitor book has seven lines, all "What a lovely place!"*
- **15** `meadow`: on **sixty-four** paths branch 2, 4, 8, 16, 32, 64 up the hill, pink and blue. On **one** the single all-blue path lights up. On **walked** she is already five forks up, and all the paths she did not take fade. On **two** only one blue and one pink path are left in front of her, exactly the same width. *Joke: the coin is sitting at the last fork with a picnic.*
- **16** `meadow` to `veranda`: she hands the coin a bill; on **fallacy** a stamp comes down. On **dessert** `brochew` with an empty cup, not sorry at all. *Joke: the coin reads the bill, turns it over, and admires the paper.*
- **17** `dining`: the same shot as scene 2, now calm. `girlsure` with just the fork, `granguard` in her place, looking at the ceiling. On **half** ½ stands quietly on the table. On **up** `skylight`: the coin turns, held at the top. *Joke: the speech cards are now a paper boat.*
- **18** `dining`: on **tails** pink. `girljoy`, confetti. On **due** the old idea is offered to her on a tray and she declines it. On **one half** day one and day seven side by side, the same ½. On **bows** both bow. `memory`: the coin adds nothing to any frame. *Joke: they bow at the same time and bump heads.*
- **19** `dining`: on **lid** the lid rises, light, choir, and one drop of syrup. On **hungry** a quick look back: the three moments when `gransneak` crossed behind the action. On **zero** `pier`: her pink flag slides along to the rock at 0, which politely sinks. `girlshock`, then she laughs. On **remembers** `granguard` and the coin side by side, the same sweet blank smile. Recap. *Joke: the coin has a drop of syrup on its chin.*

Recap: 0 impossible, 1 certain · equally likely: favourable ÷ possible · more tosses: closer to ½ · each toss is independent.

## Must be right

- All coin counts come from the code above. Never invent a sequence. In scene 13 the frame stops only where the run really has five heads.
- Heads blue, tails pink, always. H and T are written on the coin; no real currency, no rupee sign, no state emblem.
- The six tosses of days 1 to 6 are heads; day 7 is tails. The thousand machine tosses are separate from them.
- Scene 12: the lead gets **bigger**, the fraction gets closer to ½. Both must be visible at once. Never show tails catching up.
- Scene 11: the graph wobbles and may cross 0.5 before it settles. "Tend to" is part of the law: do not draw a smooth slide.
- Scene 15: exactly 64 ends, six forks from bottom to top, all ends equally likely. After five heads both remaining ends count 1 in 64 from the start and 1 in 2 from where she stands.
- Scene 7: the whale flag goes close to 0 but not onto it. Print no number for the whale.
- Scene 18 must not look as if tails came because it was owed. Heads was just as likely.
- Nothing is ever bet: no money, no cards, no casino pictures. The toss only settles whose turn it is for a sweet.
- Grandmother is seen near the plate at least three times before scene 19, never pointed out by the voice.
- Mains power and the machine never meet: it runs on a spring.
- Friendly to everyone. The brother won fairly, and in the last shot he shares.
