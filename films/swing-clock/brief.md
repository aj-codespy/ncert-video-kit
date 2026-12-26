# Brief

**Class 7 Science** · `7-gecu1-08` · Measurement of Time and Motion: The simple pendulum

**The one idea.** After this film a student can explain what a time period is, and that only the length of a pendulum changes it.

**The question.** Big push or tiny push: who comes back first?

**The picture that carries it.** Two flower-roped swings of the same length under one giant tree, one wide and one gentle, always coming home together.

**The wrong idea it fixes.** That a bigger push or a heavier weight makes a pendulum take a different time.

**The ending.** She finds out she has been sitting on a clock.

**The look.** BRIGHT. Sunlit, saturated, generous colour in every scene; no grey, no dim rooms. Premium, elegant settings and well-dressed people. White or cream text panels are welcome; dark navy backgrounds only for space. Palette: sky blue, cherry red, blossom pink, ivory, warm gold and fresh green; bright, elegant, sunlit.

## The facts, checked

| What the film says | Where it is checked |
|---|---|
| Galileo watched a lamp in a church and timed it with his pulse: same time for each swing | Chapter 8, Know a scientist |
| Pendulum, oscillation, time period | Chapter 8, section 8.1.1 |
| Time period depends on length, not on the mass of the bob | Chapter 8, Think like a scientist |
| A longer pendulum is slower | Chapter 8, activity with different lengths |
| Shadows, water, sand and candles told the time; the ghatika bowl sank in 24 minutes | Chapter 8, section 8.1 and Fascinating facts |
| Huygens, 1656; early pendulum clocks gained or lost about 10 seconds a day | Chapter 8, Know a scientist; Dive deeper |
| Atomic clocks lose one second in millions of years | Chapter 8, Dive deeper |
| The counter beside the atom runs at the real rate of a caesium clock: 9,192,631,770 ticks a second | the SI definition of the second (BIPM, The International System of Units) |
| The equal time is nearly exact for gentle swings; the screen says so | general physics; the chapter says "moved slightly to one side" |

## The painted pictures

People: `out`, `back`, `wonder`, `cheer`, `calm`, `pushing`, `pulse`, `eureka`. Places: `park`, `church`, `lobby`, `courtyard`, `workshop`, `gears`, `atomlab`, `skyhigh`. What each one shows is in `pictures.json`.

## Movement, scene by scene

A starting point; make it better. Scene number = line number in `script.txt`.

- **0** camera swings WITH the first swing over the whole garden; then side view: equal ropes measured by a ribbon; two pushes, one huge, one tiny.
- **1** real pendulum motion (same period, different amplitude, caption: gentle swings); a line at the middle flashes every time both cross it together; petals puff each time; she looks across, offended.
- **2** match cut from swing to a great lamp on a long chain in the cathedral; sunbeams slide; he looks up, fingers on his wrist; a red heartbeat line runs across the frame.
- **3** wide arc, then small arc; the same 4 heartbeats under each, stacked over each other to compare.
- **4** a clean golden pendulum in the garden; the path draws itself A to B to A; labels pendulum, oscillation; a ring clock fills once per time period.
- **5** three equal strings: a pearl, an iron ball, then the branch groans and a happy elephant (code or silhouette, dressed for a wedding) swings in; all in step.
- **6** she turns a big brass crank: string longer, swing slow and stately, up through the clouds; shorter, quick as a sparrow; a slider shows length and time period.
- **7** the royal courtyard: shadow stick, sand glass, candle with marks, then the bowl fills and sinks, GONG; 24 min.
- **8** the workshop: a pendulum clicks into a clock and the gears wake up one after another; camera goes inside; -10 s / +10 s on a tiny dial; applause of ticking.
- **9** zoom from gear to atom: a glowing atom trembles inside glass; a counter with huge numbers runs; around it moon, waves, heart, swing all repeat.
- **10** the garden at golden hour; the two swings; pull back: the tree is the case of a giant clock, the swings its pendulum, the palace its face; tick; tock.

## Notes for the builder

Use real pendulum motion everywhere: angle = A * cos(2 * pi * t / T), T from the square root of the length, small angles, slow at the ends and fast in the middle; both swings share one T and only A differs. The ropes run from the painted branch to the fists of the girl; use `out` on the forward half, `back` on the return, and tilt her with the rope. `calm` is her friend on the second swing. The elephant is a friendly code-drawn giant in wedding dress, not a grey blob: outline, gradients, ears that follow late. Say on screen once: "true for gentle swings". The last picture, where the garden turns out to be a huge clock with the swing as its pendulum, is the reason for the film.
