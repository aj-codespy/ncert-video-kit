# Brief

**Class 12 Computer Science** · `12-lecs1-06` · Searching: Linear search and binary search

**The one idea.** After this film a student can compare linear and binary search, and explain why binary search needs sorted data and only about twenty looks for a million items.

**The question.** How many times can you cut a million in half before one is left?

**The picture that carries it.** Two librarians, one million books, and a queen whose tea is getting cold.

**The wrong idea it fixes.** That a computer finds things fast only because it is fast; that binary search works on any list.

**The ending.** Book two hundred and nineteen. Is this it? No.

**The look.** BRIGHT. Sunlit, saturated, generous colour in every scene; no grey, no dim rooms. Premium, elegant settings and well-dressed people. Palette: royal plum, honey gold, peach, robin-egg blue, ivory and tomato; bright storybook palace.

## The facts, checked

| What the film says | Where it is checked |
|---|---|
| Linear search compares every element from the start: at least 1, at most n comparisons | Chapter 6, section 6.2 |
| Binary search compares with the middle of a sorted list and drops half each time | Chapter 6, section 6.3 |
| Looking up a word in a dictionary | Chapter 6, section 6.3 |
| 2 to the power 20 is 1,048,576, so 20 looks are enough for a million | calculated |
| 1,000,000 seconds is 11.6 days | calculated |
| Book 731,406 is found at the 20th look or sooner by always taking the middle of 1 to 1,000,000 | computed by the builder with the algorithm of section 6.3 |

## The painted pictures

People: `queen_sit`, `queen_demand`, `queen_read`, `lal_look`, `lal_walk`, `bina_skate`, `bina_stop`, `bina_give`. Places: `throne`, `shelf`, `hall`, `balcony`, `bookroad`, `mess`, `reading`, `mapview`. What each one shows is in `pictures.json`.

## Movement, scene by scene

A starting point; make it better. Scene number = line number in `script.txt`.

- **0** fly through a skyscape of shelves to one teacup; steam curls into the number 731,406; a ruby ring taps.
- **1** Lal, one candle of patience; book 1, 2, 3; each gets a little NO stamp and is thanked.
- **2** the endless row of books; his footprints; a lottery wheel stops on "last"; he nods.
- **3** the row stretches to the horizon; eleven suns rise and set; the tea grows ice skaters.
- **4** wheels! wind turns pages as she passes; Lal's beard floats; she brakes in a shower of sparks at a red ribbon: the middle.
- **5** the library from above as one long glowing bar, 1 to 1,000,000; the left half sighs, folds up and goes to sleep.
- **6** the bar left: 500,001 to 1,000,000; the right part folds; a counter: looks 2; Lal: book 9.
- **7** the three steps as a rhythm: look, throw, again; the bar halves in time with the music.
- **8** the number is cut by golden scissors: 1,000,000, 500,000, 250,000, 125,000 ...; the cuts go on by themselves while the question hangs.
- **9** the number 20, very small and very proud, alone in the middle of a huge screen.
- **10** a second library lands beside the first; Lal looks at it for a long time; Bina holds up one finger.
- **11** chaos: Bina asks a middle book; it points in all directions; she falls in behind Lal, tiny steps, skates squeaking.
- **12** books fly into order like birds landing on a wire; a dictionary opens at Z: a zebra looks up.
- **13** the last cuts: 4, 2, 1; the bar is one book; she slides over the throne room floor to one knee; steam still curls.
- **14** the queen reads the title, looks at us, takes a very slow sip; pull back through the endless hall to a tiny blue figure and his voice.

## Notes for the builder

The bar of one million books is the main diagram: draw it in code and compute every step of the real binary search for 731,406 (lowest 1, highest 1,000,000, middle rounded down) so that every number shown is true; the counter must end at the real number of looks (20 or fewer, and the script says twenty: show the full count of the algorithm, and if it is smaller, show "at most 20"). Book numbers are drawn on ribbons. Lal's counter runs on through the whole film, one book a second, and reaches 219 at the end of the last line.

## What the painted pictures really show

- The queen and Bina have blank faces: draw eyes, brows and mouth. In `bina_skate` she is in profile (nose at the right): one eye only. Lal is painted with nose, brows, glasses and beard: draw only his eyes behind the glasses.
- Bina skates to the right in `bina_skate` and points to the left in `bina_stop`. `queen_sit` has no chair: put a throne you draw behind her, or stand her on the gold carpet of `throne`.
- `bookroad` is one long street of giant books running to the horizon on the right: the best stage for "one million books", for cutting it in half, and for Lal at the far left.
- `mapview` is an empty cream board with a gold frame, for the number line and the halving. `reading` has a big open blank book in front: the pages are yours to write on.
