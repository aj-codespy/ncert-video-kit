# Brief

**Class 12 Informatics Practices** · Plotting Data using Matplotlib · `12-leip1-04`
Book: [Informatics Practices](https://ncert.nic.in/textbook.php?leip1=0-7) (Reprint 2026-27)

## What the chapter covers

- [x] Plotting using Matplotlib (4.2): the parts of a plot, `plot`, `bar`, `pie`
- [x] Customisation of Plots (4.3): title, axis labels. **This is the film's topic**
- [x] The Pandas Plot function (4.4): only the choice between line, bar and pie. The syntax is another film

The book never says where an axis should start, and `ylim` is not in its table of functions. That part comes from two official British guides to charts and from Matplotlib's own pages (section 8).

## 1. The one idea

> After this film a student can explain how a chart made only of true numbers can still mislead, and what to check first: the labels, both ends of the axis, and the kind of chart.

The steps, each one needed because the last one was not enough:

1. **Labels.** Without a title and two named axes, nobody knows what the chart shows. *But the labelled chart shows something that cannot be right.*
2. **Axes.** A bar speaks with its length, so bars start at zero. *But the next chart does start at zero, and hides a disaster.*
3. **Scale.** The top of an axis can hide a change just as well as the bottom can invent one. *But the honest bars are hard to read, and they are not allowed to zoom in.*
4. **Choosing the chart.** Bars to compare, a line for change over time. A line may leave out zero, if it says so.

## 2. The question

A thing they have seen a hundred times and never questioned: a steep chart in an advertisement. Where is its bottom?

## 3. The story

- **Who:** Anya, seventeen, who asks very short questions. Sunny, who sells cooling machines for Calm Cucumber Cooling (invented). He is not a crook: his numbers are true, he likes tall things, and he learns fast. Anya's mother, who makes chocolate. The judge. A chocolate peacock.
- **Wants:** to keep the peacock whole until the judge comes at four. It is nearly three.
- **What goes wrong, and then worse:** the chart is a mountain of nothing in particular. With labels it claims a tenfold rise, and the numbers say nine customers. When that is cleared up, Sunny obeys every rule and draws a new chart, on which the warming window looks perfectly flat. Everybody watches the chart and nobody watches the peacock.
- **The turn:** Anya chooses the chart that fits the question. The line shows not only that the window is warming but when the peacock melts, half an hour before the judge comes. Only then does somebody look at the machine.

## 4. The picture that carries it

**A bar chart is a row of towers, and the edge of the picture can cut them off anywhere.** One floor is one customer. The mountain is the top ten floors of four towers more than a thousand floors high, poking out of the clouds. To find the truth you take the lift to the ground.

The same picture carries the rest: a ceiling a thousand floors up makes everything below look flat, and at the end one bar really is a mountain, from the ground to the top.

**Where it stops being true.** It works for bars only. A line has no floors under it, so for the line the picture changes to a cable car: what you feel there is the slope. That change is the lesson of line 18.

## 5. The wrong idea it fixes

"If the numbers are right, the chart is honest." And the next one, after a student has learnt a little: "If it starts at zero, the chart is honest."

## 6. The jokes

Each one falls apart without the concept:

- Labels: without them, the mountain could be happy customers or complaints.
- Axes: Anya asks to see the bottom of a mountain, and it is a thousand floors further down.
- Scale: next to lava, everything looks cool.
- The pie: temperatures are not parts of a whole, so the only thing this pie explains is that people are hungry.
- The line: it turns round when the machine is turned round.
- The ending: a bar that looks ten times as tall because it is ten times as much.

## 7. The ending

The film opens with "This mountain is ten people high" and closes with a mountain that is one person: Sunny, who ate thirty pieces of peacock. The shape is the same as in line 0, one towering bar at the right. This time it has a title, names on both axes and a zero, and nobody has to take the lift.

## 8. The facts, checked

The chapter was read from ncert.nic.in (`leip104.pdf`, Reprint 2026-27). Page numbers are the printed ones. The wording of the film is its own. All other sources were opened too.

- **[AF]** UK Government Analysis Function, [Data visualisation: charts](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/)
- **[ONS]** UK Office for National Statistics, [Does the axis have to start at zero? Part 1, line charts](https://digitalblog.ons.gov.uk/2016/06/27/does-the-axis-have-to-start-at-zero-part-1-line-charts/)
- **[MPL]** Matplotlib 3.11 documentation: [bar](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.bar.html), [ylim](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.ylim.html)
- **[RUN]** every chart below was made with Matplotlib 3.11.2 and its axis limits were printed

| Line | What the film says | Where it is checked |
|---|---|---|
| 0, 6 | The mountain is ten people high | Table A: the axis starts at 1000 and the last bar ends at 1010 |
| 1 | It is May and chocolate does not like it | Best kept at 12 to 18 °C, softens above: [Callebaut, storage](https://www.callebaut.com/en/confectionery-shelf-life-good-storage-practices) |
| 4, 5 | A chart needs a title and names on its axes | Section 4.2, p. 107: always give a title, label the axes. Table 4.2, p. 108: `title`, `xlabel`, `ylabel` |
| 6 | Year one 1001, year four 1010 | Table A, invented |
| 6 | The last bar looks ten times as tall as the first | Table A: 10 against 1 above the cut at 1000. [RUN] |
| 8 | A thousand floors were left out | Table A: the axis starts at 1000, one floor is one customer |
| 9 | A bar speaks with its length | [ONS]: bars show data by length, lines by position. [AF], "Do not break the numerical axis on bar charts" |
| 9 | So bars start at zero | [AF], same section. **Not in the chapter** |
| 10 | Nine more customers in a thousand, not even one percent | 1010 − 1001 = 9. 9 ÷ 1001 = 0.9 % |
| 11 | In Matplotlib, bars start at zero by themselves | [MPL] bar: `bottom` is 0 by default. [RUN]: limits 0 to 1060.5 |
| 11 | One line of code sets new limits for the y axis | [MPL] ylim. [RUN]: `plt.ylim(1000, 1011)` gives the mountain, without it the four bars are nearly level |
| 12 | The new bars look flat | Table B on 0 to 1000: 30 fills 3 % of the height. [RUN] |
| 14 | A thousand degrees is for lava | Lava comes out at 800 to 1200 °C: [Wikipedia, Lava](https://en.wikipedia.org/wiki/Lava) |
| 15 | 22, 24, 26, 28, 30 degrees | Table B, invented |
| 16 | A pie shows the parts of one whole | Section 4.4.6, p. 130 |
| 16 | Five temperatures do not make a whole | Follows from it: 22 + 24 + 26 + 28 + 30 = 130 °C is the temperature of nothing |
| 17 | To see which is bigger, use bars | Section 4.4.2, p. 116: bar charts are preferred for comparisons |
| 17 | For change over time, use a line | Section 4.4.1, p. 113: growth or decline over a time interval |
| 18 | A line speaks with its shape, not its length | [ONS]: position, not length; line charts focus on change |
| 18 | It may leave out zero if it says so | [AF], "Breaking the y-axis": acceptable on a line chart when necessary, clearly marked, from a round number. [ONS] agrees. **Not in the chapter** |
| 19 | Two degrees every quarter of an hour, 34 at half past three | Table B. From 30 at 3:00, two more steps of 2 degrees. An estimate: "if it goes on" |
| 19 | At 34 degrees this chocolate melts | Well-tempered cocoa butter melts at 33.8 °C: [Wikipedia, Cocoa butter](https://en.wikipedia.org/wiki/Cocoa_butter) |
| 20 | A cooling machine the wrong way round warms the window | It carries heat out of one space and gives it off on its other side: [Wikipedia, Air conditioning](https://en.wikipedia.org/wiki/Air_conditioning). That a reversed one warms the room is worked out from this, not read there. **For a physics teacher** |
| 21 | Eighteen degrees by four | Table B, invented |
| 22 | Anya three, Sunny thirty: ten times as tall | Table C: 30 ÷ 3 = 10. [RUN]: from zero, the drawn bars are 10 to 1 |
| 23 | Ask what it shows, where it starts, where it ends | The three rules above |

**Simplified.** "Bars start at zero" is a rule of honest design, not of the software: Matplotlib will cut them without complaint. A zoomed line does look steeper than the same line from zero, so some people prefer zero there too. Real chocolate goes soft little by little and is slower to warm than the air. Our feathers droop early so that you can see it.

**Invented, and the screen says so once** (line 6, small sign: "Invented company, invented numbers"): Calm Cucumber Cooling, its customers, all temperatures, the feathers and the pieces. One search for the company name found no real one.

## 9. The numbers: one source for every chart

Put these three tables into `scenes.tsx` once, as constants, and draw **every** bar, line, tick and floor from them with one function: `y = bottom - (value - ymin) / (ymax - ymin) * height`. No bar height is ever typed by hand.

**Table A, happy customers each year.** Colour: tangerine.

| Year 1 | Year 2 | Year 3 | Year 4 |
|--:|--:|--:|--:|
| 1001 | 1003 | 1006 | 1010 |

**Table B, temperature in the shop window, °C.** Colour: raspberry pink going up, sky blue coming down.

| 2:00 | 2:15 | 2:30 | 2:45 | 3:00 | 3:15 | 3:30 | 3:45 | 4:00 |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 22 | 24 | 26 | 28 | 30 | 27 | 24 | 21 | 18 |

If nothing changes (dashed, line 19 only): 3:15 = 32, 3:30 = 34.

**Table C, pieces eaten, by person.** Colour: milk chocolate. Three feathers of twelve pieces = 36.

| Judge | Mother | Anya | Sunny |
|--:|--:|--:|--:|
| 1 | 2 | 3 | 30 |

| Lines | Chart | y axis | Code on screen |
|---|---|---|---|
| 0, 2 to 7 | A, bars | 1000 to 1011 | `plt.ylim(1000, 1011)`, only in line 11 |
| 8 to 11 | A, bars | 0 to 1060 | `plt.bar(year, customers)` |
| 12 to 14 | B to 3:00, bars | 0 to 1000 | `plt.ylim(0, 1000)`, line 14 |
| 15, 16 | B to 3:00, bars | 0 to 40 | `plt.ylim(0, 40)` |
| 17 | A as bars from zero, B as a line on 0 to 40 | from 0 | `plt.bar`, `plt.plot` |
| 18, 19 | B to 3:00, line, then dashed to 3:30 | 15 to 35, says so | `plt.ylim(15, 35)` |
| 21 | B to 4:00, line | 15 to 35, says so | |
| 22, 23 | C, bars | 0 to 32 | |

Line 5 shows `plt.title("Happy customers each year")`, `plt.xlabel("Year")`, `plt.ylabel("Happy customers")`. One call at a time, large. The narrator never reads code aloud.

Until line 4, chart A shows no title, no names and no tick numbers: that is what is wrong with it. Its first tick, 1000, appears in line 6, small and in plain sight, so that a quick student can be ahead of Anya.

## 10. Who and where

| Pose | Lines |
|---|---|
| `anyaask` | 4, 7, 13, 16, 20 |
| `anyapoint` | 6, 14, 18, 23 |
| `anyapeer` | 7, 8, 10 |
| `anyatype` | 11, 15, 17 |
| `anyarun` | 19, 20 |
| `anyawrite` | 5, 18, 22 |
| `mumsign` | 1, 3, 11, 12, 21 |
| `mumgasp` | 1, 13, 15, 19 |
| `sunshow` | 0, 2, 3, 12, 16, 23 |
| `sunshoes` | 7, 8, 10, 20 |
| `sunnote` | 5, 9, 11, 14, 18 |
| `sunpush` | 2, 21 |
| `sunfull` | 22, 23 |
| `judge` | 1, 21, 22 |

| Place | Lines |
|---|---|
| `shop` (and its blur) | 0, 2, 3, 4, 5, 6, 7, 12, 13, 18, 23 |
| `window` | 1, 2, 13, 19, 21 |
| `street` | 1, 3, 20, 21 |
| `kitchen` (and its blur) | 1, 11, 15, 16, 17, 22 |
| `clouds` | 0, 4, 6, 7, 18, 19 |
| `atrium` | 8, 9, 14 |
| `ground` | 8, 9, 10, 11, 17, 21, 23 |
| `volcano` | 12, 14 |

**In code:** everything that is a chart, and

- **The peacock**, the star. Glossy milk chocolate, light from the left, gold leaf on the crown, a calm face with half-closed eyes. A fan of 13 separate feathers. Each has one number, its droop angle, so it can sag and fall. It never complains. Feathers fall in lines 13, 16 and 19. From then on it has ten.
- **The machine:** a rounded sky-blue and white box that sits in a frame in the window glass. One side blows, one side has a grille. On top stands the mascot, a small **cucumber** with sunglasses, arms folded. He is the thermometer nobody reads: cool in line 2, one drop of sweat in line 3, a towel in line 12, a paper fan in line 16.
- **Sunny's chart:** a huge ivory board on a gold easel. In lines 0, 4, 6 and 8 we go into it, and its bars are the towers in the clouds.
- The lift, a round glass cabin. The cable car. The laptop. The order paper and pen. The pie. Pigeons with scarves. Plates and pieces. A wall clock that always follows the story.

**The clock:** 2:00 machine (line 2, shot 1). 2:50 chart A (lines 0, 2 to 11). 3:00 lines 12 to 20. 4:00 judge (line 21, last shot). 4:10 lines 22 and 23. The mountain in line 0 is what we see at 2:50, and line 1 goes back a little.

## 11. Shot plan

Line number = scene number. **Bold** is the spoken word that starts the move.

- **0** a. `clouds`: four tangerine towers rise out of the white, the last one like a peak, ten floors above the clouds; on **ten** ten tiny people stand on each other's shoulders beside it and just reach the top. b. On **chocolate shop** pull back: it is a picture on a board in the `shop`, and `sunshow` presents it. c. On **peacock** pan to the glossy peacock in the window behind him. One feather sags by a finger's width. *Joke: the topmost of the ten people waves, and has to hold on.*
- **1** a. `kitchen`, close along the marble: on **nine days** nine sunrises run past the window while feather after feather clicks into the fan, set by `mumsign`. b. `window`: on **judge** a card with 4:00 and the silhouette of `judge` in the glass. c. `street`: on **May** the sun leans over the roof like a curious neighbour. On **does not like** the peacock slides one centimetre into the shade, `mumgasp`. *Joke: the shade moves away.*
- **2** a. `window`: on **two** `sunpush` rolls the machine into its frame in the glass, clunk, the cucumber wobbles and folds his arms. We see its arrow point to the street, for half a second, without comment. b. `shop`: the clock runs to 2:50; on **unrolls** the board drops open like a sail and pushes the camera back. `sunshow`. c. On **growing** fly up along the four bars. *Joke: the chart needs a second easel for its peak.*
- **3** a. `shop`, close on the board: on **true** a gold tick lands on each bar. On **twice** a second tick on each. b. `street`, seen through the glass: on **honest** Sunny and the board shine, and a small drop runs down the cucumber. c. On **pen** `mumsign` over an order paper that says 12. Her pen is in her hair. *Joke: she looks everywhere except there.*
- **4** a. `shop`: on **question** `anyaask`, small, in front of the enormous board. b. `clouds`: on **what** we stand on the peak, a flag with nothing on it. On **no title** a signpost with empty boards turns in the wind. c. Two versions on the same towers: on **happy** the windows fill with smiling faces, on **complaints** the same faces frown. *Joke: the mountain is the same either way.*
- **5** a. `shop`: on **title** `anyawrite` puts the title across the top, `plt.title(...)` small under it. b. On **x axis** the camera runs along the bottom, Year 1 to Year 4 pop up; on **y axis** it turns and climbs the side. `sunnote` writes everything down. c. Wide: the labelled chart, still, one second. *Joke: he also writes a title on his notebook.*
- **6** a. `shop`, close: on **Year one** the first bar lights up, 1001; on **Year four** the last, 1010. The sign "Invented company, invented numbers" is in the corner. b. `clouds`: on **ten times** ten copies of the first tower's top are stacked beside the last one: they fit exactly. c. On **How** `anyapoint` at the two numbers, side by side. The lowest tick, 1000, is in plain sight. *Joke: the small tower stands on tiptoe.*
- **7** a. `clouds`: `anyaask` and `sunshoes` on a balcony of the last tower. b. On **bottom** `anyapeer` over the edge: the wall of the tower goes down into the cloud and on. c. `shop`, on **shoes** very close on two cream shoes; on **further down** one of them moves aside: in the floor under the chart there is a lift door. *Joke: the lift bell rings, very politely.*
- **8** a. `atrium`: the glass lift drops, floors race past, the counter falls from 1000, `anyapeer` with her nose on the glass, `sunshoes` looking at the ceiling. b. On **left out** we see from outside: four endless towers, a tiny lift between them, and far above a little cap of cloud. c. `ground`: on **zero** it lands, dust, the counter says 0. Hold. *Joke: at floor 500 the lift music starts again from the beginning.*
- **9** a. `ground`: on **length** a tape measure runs up one whole tower, and a second one up its neighbour. b. `atrium`: on **Cut** a white sheet of cloud slides through all four towers; only the tips are left, 1 and 10, and the tape shrinks to match. c. On **zero** the cloud is pulled out again like a tablecloth and the base line glows, 0. `sunnote`. *Joke: he keeps the cloud and folds it.*
- **10** a. `ground`, very wide: four towers to scale, side by side, practically level. `anyapeer` and `sunshoes`, tiny. b. On **hat** fly up to the top of the last one: nine floors, wearing a bowler hat. c. On **Nine** nine small people step out onto the roof and look at a crowd of a thousand on the next one; on **percent** 0.9 %. *Joke: the hat is too big.*
- **11** a. `kitchen`: `anyatype` at the laptop on the marble; `plt.bar(year, customers)`, and beside it bars growing from a line marked 0. b. On **one line** `plt.ylim(1000, 1011)` slides in underneath, and the small chart jumps into a mountain. c. On **deletes** the line of code goes; on **sits down** the mountain breathes out and settles into four level bars. `ground`: the towers sink with a sigh. `mumsign` puts her pen back. *Joke: the bowler hat floats down last.*
- **12** a. `shop`: on **learns** `sunshow`, sleeves up; the clock strikes three. b. The new board: on **Title** and **labels** they jump into place, on **zero** the 0 lands with a small bow. c. On **flat** we go in: `volcano` far below a very high sky, and along the ground five bars like doormats. `mumsign` reaches for her pen again. *Joke: the cucumber holds a towel.*
- **13** a. `shop`, everybody (`anyaask`, `mumgasp`, `sunshow`) in a row with their backs to the window, looking at the board. b. `window`, behind them, in full focus: on **feather** one feather bends, lets go and lies down on the white stage, soft as a cat. c. On **wrong** the board fills the screen, still, for the whole pause, 0 to 1000. Only the "1000" at the top is a little brighter than the rest. *Joke: the peacock covers the gap with the next feather.*
- **14** a. `atrium`: on **top** we shoot upwards past the five tiny bars, up and up, `anyapoint`. b. `volcano`: on **lava** we arrive at the tick 1000, the glow of the lava on a small white table with an ice bucket. c. On **cool** the five bars as five very relaxed guests in deckchairs beside the lava. `sunnote` fans himself with his notebook. *Joke: the ice bucket is empty.*
- **15** a. `kitchen`: `anyatype`; on **forty** the ceiling of the chart comes down like a blind, 1000 to 40, and the five bars rise with it. b. On each number its bar lights up. c. On **brothers** the bars become five brothers for a school photo, each a little taller, flash. `mumgasp` has turned towards the window. *Joke: the smallest is standing on a book, and the photographer takes it away.*
- **16** a. `kitchen`: on **pie** `sunshow` whisks a silver lid off: a round pie in five colours, 22, 24, 26, 28, 30. b. On **whole** a real cake: its slices go together into one circle. On **not make a whole** the five temperature slices refuse, they push each other off the plate. `anyaask`. c. On **hungry** four forks come in from four sides; behind them, out of focus, the second feather lies down. *Joke: the cucumber has a fork too.*
- **17** a. `kitchen`: on **question** Anya turns the laptop round, a big question mark on it. b. On **bigger** `ground`: chart A as four towers, back to back like children being measured. c. On **over time** the five bars of chart B get a dot on their heads, the bars fade away, and on **line** a ribbon runs through the dots. *Joke: the ribbon is the first thing today that is in a hurry.*
- **18** a. `clouds`: the line hangs in the sky as a cable, on 0 to 40; a cable car goes up it, hardly tilted, with `sunnote` inside. b. On **leave out zero** the lower part of the axis folds up into a small zigzag, the window closes in from 0 to 40 to 15 to 35, and the cable gets steeper: he slides to the back of the car. c. `shop`: on **fifteen** `anyawrite` puts "y axis starts at 15 °C" at the foot of the axis, `anyapoint`. *Joke: he holds on to the word "if".*
- **19** a. `clouds`: the cable car climbs, a bell at every quarter of an hour, 22 to 30. b. On **goes on** the cable becomes dashed and runs ahead to 34 at 3:30, where it meets a chocolate-coloured line marked MELTS. c. `window`: on **melts** the third feather lies down. `mumgasp`; `anyarun` starts. *Joke: the peacock has closed its eyes.*
- **20** a. `window`, very close: the cucumber, dripping, points over his shoulder at the glass. b. `street`: `anyarun` bursts out of the blue door and stops; her braid blows sideways in a cool breeze, `anyaask`. Snowflakes on the awning. c. On **scarves** three pigeons with knitted scarves on the pavement. On **back to front** the arrow on the machine that nobody read in line 2. `sunshoes`. *Joke: one pigeon has a hot chocolate.*
- **21** a. `window`: on **turn** `sunpush` turns the machine, Mother helps, `mumsign`; warm arrows swing out, cool ones swing in. b. On **line** the same turn as a match cut: the pink line bends over at 3:00 and runs down blue, 27, 24, 21, 18, over the `ground`. c. `street` through the glass: 4:00, on **judge** the `judge` bends down to the peacock, ten feathers, a card: "13 − 3". *Joke: outside, the pigeons take their scarves off.*
- **22** a. `kitchen`: on **feathers** three feathers on the marble, crack, crack, crack, 36 pieces in rows. b. On **last chart** `anyawrite`: title, both axes, 0. On **three** and **thirty** the pieces themselves stack up as bars, one tile for each piece; his goes up out of the picture and the camera has to follow. c. On **ten times** ten of Anya's bars fit into his. `sunfull`. *Joke: the judge takes hers with a knife and fork.*
- **23** a. `shop`: chart C on the easel; on **shows** the title glows, on **starts** the 0, on **ends** the top. `anyapoint`. b. `ground`: on **mountain** the four bars of pieces as towers, from the ground up, the same outline as in line 0, and a lift that goes nowhere because it is already at zero. c. On **one person** `sunfull` sits on the peak with a flag. The ten people from line 0 walk past at the bottom and look up. Recap. *Joke: the cucumber, cool again, takes off his sunglasses.*

Recap: title and labels: what does it show? · bars: start at zero · look at the top of the axis too · a line: change over time, and it says so when it zooms

## 12. Must be right

- Every chart is drawn from the three tables in section 9 with the one function there. No bar is made taller "so that you can see it": move the camera closer instead.
- Bars start at 0 in every scene, except chart A in lines 0 to 7 and its replay in lines 9 and 11. Those show the trick, and the tick at the foot says 1000.
- On the full axis the four towers of A differ by less than one percent. If they were 900 pixels high, the hat would be 8. Show that, then fly to it.
- One floor is one customer. The mountain has 1, 3, 6 and 10 floors above the clouds.
- Chart B in line 12 is honestly flat: 22 to 30 out of 1000. Do not flatten it further.
- The school-photo brothers keep the exact heights of the bars, 22 to 30, from the same floor.
- The line chart always carries its note "y axis starts at 15 °C" and the zigzag, from line 18 to line 21.
- Dots sit exactly on 2:00, 2:15 and so on, equally far apart. What has not happened yet is dashed.
- The pie in line 16 is wrong on purpose. It gets a question mark, never a tick.
- Code on screen is exactly the code in section 9. It was run. Quotation marks are straight ones, and nothing reads out `ylim`.
- Feathers: 13, then 12 (line 13), 11 (line 16), 10 (line 19). None comes back.
- In line 2 the machine's arrow points to the street, in line 21 to the peacock. Before: cool air outside, warm air inside. After: the other way round.
- The clock agrees with the time axis in every shot.
- Sunny is never stupid or a cheat. He made one tall chart, he learns, and in the end he is the honest mountain.
- The volcano is bright daylight, and nobody touches the lava. The machine is moved only after it has been switched off.
- The people sheet has 14 figures, seven over seven. If the cut finds another number, look at `parts.jpg` before paying again.
- Listen first to lines 9 and 11: "lie", "Matplotlib" and "y axis" are the words most likely to go wrong.

## 13. Ideas not used

1. Two sisters report the same exam marks to their father, one on an axis from 0 to 100 and one from 70 to 72: neat, but nobody loses anything, and there is no reason ever to draw a line.
2. A mayor's lift company sells a hill to a flat town by its chart: the best mountain joke of the three, but it ends with the bottom of the axis, and the second half of the lesson, that zero can lie too, has no place in it.

The list of next films asks for a salesman who turns one percent into a mountain and a girl who asks to see its bottom. That is kept. The peacock, the second chart and the honest mountain are ours.
