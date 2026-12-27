# Brief

**Which Lockers Stay Open?** · `8-hegp1-01` · Perfect squares and the odd number of factors

The chapter: `https://ncert.nic.in/textbook/pdf/hegp101.pdf`. The narrator's voice is called merchant.

**The one idea.** After this film a student can explain why a number's factors come in pairs, why only a perfect square has an odd number of factors (its square root is paired with itself), and so why, in the hundred-locker game, exactly the ten perfect squares end up open.

**The question.** A cake is hidden in locker thirty-six, and a hundred people are about to flip the doors in a pattern nobody has ever worked out. Which doors will be open at the end, and where can a cake hide so that the headmistress opens it with her own hands?

**The picture that carries it.** One long corridor of a hundred numbered lockers, doors flipping like piano keys. Factors are dance partners: each factor finds the partner it multiplies with, and in a perfect square one factor has to dance alone.

**The wrong idea it fixes.** That factors pile up at random and some numbers just "happen" to have an odd count; that every number's factors pair off neatly; that you have to play the whole game to know how it ends.

**The ending.** Mrs Rao, number one hundred, walks past nine open doors and opens the only one that is hers: locker one hundred, with the thirty-six candles from the first shot. She knows at once that Tara tried thirty-six first. She invented Locker Day, and for thirty-six years she has waited for a student to work it out.

**The look.** BRIGHT. A grand, sunlit heritage school on its last day of term: sandstone, cream walls, chequered floors, marigold garlands. Premium, elegant settings and well-dressed people. Palette: royal blue, magenta silk, marigold, coral, warm sandstone, cream and polished teak; bright Indian morning sunshine.

## The facts, checked

The chapter could not be opened from this session (the NCERT site is blocked here). A search of the chapter shows that it opens with a puzzle of a hundred lockers and a hundred people who each toggle every locker in their own count. Each mathematical claim below was checked by direct calculation; rows that depend on the wording of the chapter are marked.

| What the film says | Where it is checked |
|---|---|
| The locker game: a hundred lockers start shut; person k flips every k-th locker (opens a shut one, shuts an open one) | Chapter 1, Square Numbers, the opening locker puzzle. TO CHECK in the chapter (seen only in search results) |
| A locker is flipped once by each person whose number is a factor of the locker's number | Calculated; follows from the rule. TO CHECK in the chapter |
| A locker ends up open exactly when it is flipped an odd number of times | Calculated (starts shut; each flip changes it). Search results of the chapter show the same statement |
| Factors of 12 are 1, 2, 3, 4, 6, 12 (six of them); pairs 1x12, 2x6, 3x4 | Calculated |
| Factors of 36 are 1, 2, 3, 4, 6, 9, 12, 18, 36 (nine); 6x6 is the unpaired pair | Calculated |
| Factors come in pairs whose product is the number; a factor is paired with itself only when the number is a perfect square | Calculated; chapter 1, Square Numbers. TO CHECK in the chapter |
| Only perfect squares have an odd number of factors | Calculated (pairing argument); chapter 1, Square Numbers. TO CHECK in the chapter |
| The factor paired with itself is the square root (6 for 36, 9 for 81, 10 for 100) | Calculated; chapter 1, Square Numbers, square roots. TO CHECK in the chapter |
| 4 = 2x2, 81 = 9x9, 100 = 10x10 | Calculated |
| After all hundred people, exactly ten lockers are open: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 | Calculated by simulating the game |
| There are ten perfect squares from 1 to 100, because 10x10 = 100 | Calculated |
| Factors of 100 are 1, 2, 4, 5, 10, 20, 25, 50, 100 (nine); the first eight are under 100, so after person 99 locker 100 has been flipped eight times and is shut; person 100 flips only locker 100 | Calculated by simulating the game |
| After person 99, nine doors are open (1, 4, ... 81) | Calculated by simulating the game |
| From person 51 on, each person flips exactly one locker (twice their number is over 100) | Calculated |
| 97 is prime; locker 97 is flipped only by persons 1 and 97 | Calculated; primes have exactly two factors, chapter 1. TO CHECK in the chapter |
| Locker Day, the school, Tara, Dev and Mrs Rao are invented | Story |

## The painted pictures

People: `tara_panic`, `tara_count`, `tara_run`, `tara_watch`, `dev_bang`, `rao_walk`, `rao_smile`. Places: `corridor`, `gate`, `study`, `lawn`, `ballroom`, `classroom`, `pantry`, `clocktower`. What each one shows is in `pictures.json`.

## Movement, scene by scene

A starting point; make it better. Scene number = line number in `script.txt`.

- **0** Close on a shut brass locker door marked 36; it swings open on "hidden": a cake with thirty-six unlit candles; candles count up on "Thirty-six candles". Cut to `gate` on "last day": garlands sway, the clock tower. On "Locker Day" a school bell clangs and the camera whips round to `corridor`. Joke: one locker of a hundred has a cake in it, and it is the one with a bow.
- **1** `corridor`, very wide side shot: a hundred locker doors drawn in code, all shut, numbers 1 to 100. `dev_bang` slides along on "opens every door"; doors fly open in a wave timed to "Bang, bang, bang"; a counter races to 100 on "A hundred times". Joke: the last door wobbles and stays open with a tiny creak.
- **2** `classroom`: a strip of twelve doors on the board; student two's footprints hop every second door on "every second", student three's every third on "every third", doors flipping. On "Which doors end up open?" the board fills with a question mark of doors. On "Nobody has ever asked" a hundred students shrug in silhouette at once.
- **3** `lawn`: `rao_walk` strolls under the canopy, a badge reads 100 on "number one hundred". Cut to the corridor from Mrs Rao's eye at the far end, telephoto: locker 36 open, the cake glowing like a lighthouse on "see it from the far end". `tara_panic` pops in at the edge.
- **4** `pantry`: `dev_bang` flings a cupboard door on "practising"; copper pots ring; on "very good at bang" a second cupboard falls open on its own. Cut to `clocktower`: the big hand jumps on "ten minutes"; `tara_run` crosses the gears.
- **5** `classroom`, straight on: `tara_count` at the board; locker 12 alone; on "Who touches it?" student badges 1 to 12 line up; on each spoken factor its badge lights and steps forward: one, two, three, four, six, twelve; the rest grey out on "Its factors".
- **6** Close-up of locker 12 only: the door flips on each of "Open, shut, open, shut, open, shut", a tally of six. On "even" a small sign SHUT; on "odd" a counter-example door swings open. Joke: locker 12's door looks bored.
- **7** `ballroom`, wide: the factors of 12 as dancers in badges; on "One and twelve", "Two and six", "Three and four" each pair takes hands and waltzes off. On "Tara relaxes" `tara_watch` slumps against a mirror; a cushion arrives.
- **8** `ballroom`, low dolly round the floor: the factors of 36 pair off on each spoken pair; on "And six. With six." a single 6 stands under the chandelier, holds out a hand to its own reflection in the mirror, and waltzes alone; a tally hits 9 on "Nine factors". On "Tara stops relaxing" the cushion is snatched away.
- **9** `study`: `rao_smile` portrait on the wall (a framed photo drawn in code using her pose); squares built from dots on the desk: 2x2 on "two times two", 9x9 on "nine times nine"; the diagonal dot glows on "square root". Each square's corner dot becomes a lone dancer.
- **10** `corridor`, the camera rises to a high top-down view of all hundred lockers: on "One, four, nine, sixteen" those doors glow open in order, then the rest at speed to 100. On "ten worst doors" the 36 door wears a spotlight and a cake-shaped warning sign.
- **11** `clocktower`, inside the gears: `tara_count` lit by a beam on "idea"; locker 100 floats up with nine badges orbiting it: 1, 2, 4, 5, 10, 20, 25, 50, 100. On "Eight flips" eight badges tick off and the door ends shut; on "hers alone" badge 100 turns the magenta of Mrs Rao's saree.
- **12** `corridor`, tracking shot at floor height: `tara_run` carries the cake from 36 to 100 on "the cake moves"; a row of students winks on "in on it but her". `dev_bang` opens a hundred doors on "with joy". On "After student fifty" a lone student badge walks the whole corridor end to end, flips one door, bows, on "great dignity".
- **13** `gate`, then back inside: locker 97 shown as a lonely door with a tiny clock; a visitor at the start on "Student one", a long hold, then student 97 on "student ninety-seven"; dust settles on "very quiet morning". On "nine doors stand open" a slow pan shows doors 1, 4, ... 81 open and 100 shut; `tara_watch` holds her breath.
- **14** `corridor` from behind Mrs Rao: `rao_walk` passes nine open doors on "past nine open doors"; on "touch one" her hand opens 100: thirty-six candles. On "Six times six" cut to `rao_smile` straight on. On "invented Locker Day" pull out through the window to the whole school; on "work it out" the candles light, one by one, to thirty-six.

## Notes for the builder

The hundred lockers, their numbers, the doors, the cake and candles, the badges, the factor dancers, the dot squares, the clock hands, the counters and tallies are all drawn in code. Nothing else is painted: one locker design, used everywhere. Door states must be true at every moment the game is shown: compute them from the rule (door n open after person k exactly when the count of factors of n up to k is odd), never by hand. The candles stay unlit until the last word (a cake in a shut locker is not lit). In scene 12 the game is shown fast; it may skip people, but every door shown must be in the right state for the person shown. Persons and students are the same thing: ninety-nine students, then Mrs Rao as number one hundred. Distances in the corridor are not to scale (a hundred real lockers would be far longer); write "not to scale" small in the top-down view of scene 10.
