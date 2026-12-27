# Brief

**Class 12 Computer Science** · Stack · `12-lecs1-03`
Book: [Computer Science](https://ncert.nic.in/textbook.php?lecs1=0-13), Chapter 3 (Reprint 2026-27)

## What the chapter covers

- [x] Operations on Stack
- [x] Implementation of Stack in Python (`append`, `pop`, the empty check; not the whole program)
- [x] Notations for Arithmetic Expressions (postfix only)
- [ ] Conversion from Infix to Postfix Notation (left out: a film of its own)
- [x] Evaluation of Postfix Expression

## 1. The one idea

> After this film a student can explain how undo finds the last thing you did without searching: every action is pushed onto a stack, and undo pops the top.

Four linked ideas, each needed for the next:

| Concept | Lines | Hands over |
|---|---|---|
| Stack: last in, first out | 3 to 6, 8 | Undo takes the top. So how do things get there? |
| Push and pop, only at the top | 7 to 10 | One way down, and at the bottom there is nothing |
| Underflow, and `append` and `pop` in Python | 11 to 12 | What was popped is not lost: a second stack, then the plan that works (13 to 16) |
| Evaluating a postfix expression | 17 to 19 | The same pile does her sum, and a printer waits for the answer |

## 2. The question

You press undo, and it always takes back the last thing. How does it know which one that was?

## 3. The story

- **Who:** Nina, 17. Her habit: one press more than is wise.
- **Wants:** a respectable family photo on the big screen at Grandfather's eightieth birthday lunch, in ten minutes. The first thing she did to it was a joke: Grandfather's moustache, on her most serious aunt.
- **What goes wrong, and then worse:** undo takes the good work first. The moustache lies at the bottom of the pile. To reach it she loses an hour of work. She presses once too often: nothing left. She tries redo: the moustache is back, alone. And Grandfather loves it.
- **The turn:** she builds the photo again and puts the moustache on **last**. Now the joke is on top and one press away. Last in, first out has changed sides: it works for her.
- **The surprise:** it works perfectly on the screen. But Grandfather had pressed print one second earlier, and paper is not on the pile.

## 4. The picture that carries it

Inside the computer there is a grand palace kitchen. Every action is a plate, the pile of plates is the stack, and the steward is undo: calm, exact, with no opinion.

| In the film | In the computer |
|---|---|
| A plate with a picture on it | One stored action, with what is needed to reverse it |
| Putting it on the pile, taking it off | push, pop |
| The empty tray | underflow |
| The second pile | the redo stack |
| Plates with numbers | operands of a postfix expression |

**Where the comparison stops.** Real plates could be pulled from the middle, it is only unwise. In a stack push and pop have no such move at all. Many programs keep only a limited number of steps, and some also show a list of earlier steps to choose from. The film shows the plain stack of the chapter.

## 5. The wrong idea it fixes

What most students believe before watching: the computer searches through everything you did, and picks the right one. Two smaller ones: that you can take back only the first step, and that redo brings back the first thing you made.

## 6. The jokes

- **Stack:** the only thing she wants gone is the one thing undo will not touch. Each press makes the moustache look better.
- **Push and pop:** he once knew a man who pulled from the bottom. They are still sweeping.
- **Underflow:** he serves her nothing, beautifully.
- **Second stack:** redo brings back the one thing she has just got rid of.
- **Postfix:** forget the brackets and three relatives get no print. Years of phone calls.
- **The top:** undo works faultlessly, and fourteen paper moustaches arrive anyway.

## 7. The ending

The first line was a mistake: Nina gave her aunt a moustache. The last line says it again, and now the aunt has kept it.

## 8. The facts, checked

The whole chapter was read on the NCERT site (`textbook/pdf/lecs103.pdf`, Reprint 2026-27) through a page reader, not from a local copy: the figures arrived as text only. Sections are of Chapter 3 unless another source is named. All other pages were opened too.

| What the film says | Where it is checked |
|---|---|
| Undo reverses the most recent editing first (lines 3, 4, 10, 20) | Section 3.2.1, second example: a text or image editor uses a stack to keep track of changes |
| Undo does not search; it takes the plate on top and reverses it (6) | Section 3.2.1 with 3.3: elements are deleted at one end only. In the same words: Kansas State University, CC 310 textbook, "Lists": undo pops the stack to get the last action, then undoes it |
| A pile of plates, added to and taken from at the top, is a stack (5, 7) | Section 3.2, and Figure 3.1 |
| Push adds, pop removes, both only at the top (7) | Section 3.3 and 3.3.1 |
| Always last in, first out (8, 14) | Section 3.2, LIFO principle, and the chapter summary |
| Frame on last and off first; moustache on first (8) | The order of actions in line 5, run as code below |
| One way down: sky, balloons and frame go before the moustache (10) | Follows from section 3.3. Run as code below |
| Popping an empty stack is called underflow (11) | Section 3.3.1 and the chapter summary |
| A Python list can be the stack (12) | Section 3.4 |
| `append` adds at the end, `pop` takes from the end (12) | Section 3.4. Also the Python tutorial, 5.1.1 "Using Lists as Stacks" |
| Popping an empty list gives an error (12) | Python tutorial, 5.1, `list.pop`: IndexError if the list is empty. Run below. The chapter's own program never reaches it, because it checks first |
| A careful program looks first (12) | Section 3.4, functions `isEmpty` and `opPop` |
| Redo brings back what was undone last (13, 14) | Section 3.2.1: the most recent editing is redone |
| Undone actions go onto a second stack (14) | Not in the chapter, which speaks of one stack for both. Kansas State University, CIS 300, "Implementing Undo and Redo for a TextBox": two stacks. University of Washington, CSE 340, Lab 7: the same, with a table |
| A new edit clears the second pile (16, only seen) | The same two pages |
| 3 aunts and 4 uncles, 2 prints each: (3 + 4) × 2 = 14 (17, 19, 21) | Arithmetic: 7 × 2 = 14 |
| Without the brackets it is 11, three short (17) | Arithmetic: 3 + 4 × 2 = 3 + 8 = 11, and 14 − 11 = 3 |
| Postfix: the sign comes after its numbers, no brackets needed (18) | Section 3.5 and Table 3.1, where 3 \* (4 + 5) becomes 3 4 5 + \*. Ours, (3 + 4) \* 2, becomes 3 4 + 2 \* |
| Numbers are pushed; a sign pops two and pushes the result; the last plate is the answer (19) | Section 3.7, Algorithm 3.2. Run below |
| Undo cannot take back a print (21) | Not in the chapter. No source says it of printing in so many words. Microsoft Support, "Undo, redo, or repeat an action": some actions, such as commands on the File tab and saving, cannot be undone. The film gives only the plain reason: the paper is not on the pile |

## The code, run

Python 3.13. This is what line 12 shows, large, a few lines at a time:

```python
pile = []
pile.append("moustache")
pile.append("balloons")
pile.pop()          # 'balloons'
pile.pop()          # 'moustache'
pile.pop()          # IndexError: pop from empty list
```

and the careful version, which printed `underflow`:

```python
if pile:
    pile.pop()
else:
    print("underflow")
```

Postfix `3 4 + 2 *`, printed after every step: `[3]` `[3, 4]` `[7]` `[7, 2]` `[14]`. And `(3 + 4) * 2` is 14, `3 + 4 * 2` is 11. When a sign pops two, the first one off is the right-hand number: draw 3 + 4 and 7 × 2, not the other way round.

## The piles, line by line

This table is the law for every scene. It was run as a program with two lists. Bottom of the pile first, **top last**.

| Line | What happens | Undo pile | Second pile (redo) | On the photo |
|--:|---|---|---|---|
| 0 to 2 | before the first press | moustache, balloons, sky, frame | empty | all four |
| 3 | undo | moustache, balloons, sky | frame | no frame |
| 4 | undo | moustache, balloons | frame, sky | pale sky, no frame |
| 5 | look back one hour: four pushes | moustache, then balloons, sky, frame | empty | each arrives with its plate |
| 6 to 8 | explained on the look back: frame off, sky off | ends at moustache, balloons | ends at frame, sky | as after line 4 |
| 9 | nothing is pulled | moustache, balloons | frame, sky | the same |
| 10 | undo | moustache | frame, sky, balloons | moustache only |
| 10 | undo | empty | frame, sky, balloons, moustache | plain photo |
| 11 | undo: underflow | empty | frame, sky, balloons, moustache | plain photo |
| 12 | Python has its own small pile | empty | frame, sky, balloons, moustache | not seen |
| 13 | redo | moustache | frame, sky, balloons | moustache only |
| 14 | shown again slowly: the pop of line 10, the redo of line 13 | moustache | frame, sky, balloons | moustache only |
| 15 | Grandfather laughs | moustache | frame, sky, balloons | moustache only |
| 16 | undo | empty | frame, sky, balloons, moustache | plain photo |
| 16 | push balloons: the second pile is cleared away | balloons | empty | balloons |
| 16 | push sky, push frame, push moustache | balloons, sky, frame, moustache | empty | all four |
| 17 to 19 | the sum uses **another**, clean pile | balloons, sky, frame, moustache | empty | all four |
| 19, end | Grandfather presses print: no plate is made | balloons, sky, frame, moustache | empty | all four, on paper too |
| 20 to 22 | undo, once | balloons, sky, frame | moustache | no moustache, all the rest |

## 9. Who and where

**People** (one sheet, 14 drawings): Nina, cherry-red waistcoat (`ninawork`, `ninapress`, `ninashock`, `ninaplead`, `ninahide`); Grandfather, cream sherwani (`grandlaugh`, `grandstand`); the steward, powder-blue tailcoat (`stewserve`, `stewsorry`, `stewbow`); the aunt, plum saree (`auntpose`, `auntwalk`, `auntadmire`); an aunt and uncle arm in arm (`couple`).

**The moustache** is drawn once, in `cast.tsx`: large, silver, curled up at both ends. Grandfather wears it in every scene. The aunt in the photo, the moustache plate and the last scene use the same drawing. He is painted clean-shaven so that it is always this one.

**In code:** the monitor with the photo, the undo and redo buttons (plain curved arrows, no real program), one big key, the plates (white, gold line, a picture on each: moustache on red, balloons on yellow, sky on blue, frame on gold), number plates, trolley for the second pile, tray, broom and porcelain bits, order tickets, countdown clock, the family photo with its four changes, balloons, printer, prints, the big screen, seven place cards. The photo is `lawn` with `auntpose`, `grandstand` and `couple` in it. "Pale sky" is a soft white cloud layer over the painted blue one. Nina took the photo, so she is not in it.

**Voice:** `british-male`, dry and unhurried, like the steward's older brother.

### Where every picture works

| Place | Lines | Framings |
|---|---|---|
| `study` (and blur) | 2, 3, 4, 10, 11, 13, 15, 16, 17, 19, 20, 21 | wide; over the desk; close on the monitor; low along the desk to the printer; the doorway |
| `lawn` | 0, 2, 4, 10 | inside the photo: close on the aunt; wide; up into the sky |
| `hall` | 1, 17, 22 | wide with the big screen; close on the place cards; low from a table |
| `stairs` | 1, 20, 21 | from the bottom, wide; close on the steps; prints sliding down |
| `kitchen` (lit, blur) | 5, 6, 9, 11, 14 | the entrance with the light coming on; along the counter; from above |
| `plateroom` | 3, 6, 9 | rushing down the middle; empty and quiet; dust and one broom |
| `countertop` | 7, 8, 10, 12, 14, 16, 20, 21 | low, looking up the pile; level with the top; from the side |
| `pass` | 12, 17, 18, 19 | the rail with tickets; the marble shelf close |

| Pose | Lines |
|---|---|
| `ninawork` | 2, 16, 19 |
| `ninapress` | 3, 4, 10, 11, 13, 16, 20 |
| `ninashock` | 0, 4, 10, 13 |
| `ninaplead` | 9, 15 |
| `ninahide` | 20, 21, 22 |
| `grandlaugh` | 15, 17, 19, 21 |
| `grandstand` | 1, 22, and in the photo |
| `stewserve` | 5, 6, 10, 14, 16, 18, 20 |
| `stewsorry` | 6, 9, 12, 21 |
| `stewbow` | 5, 11 |
| `auntpose` | 1, 17, 20, 22, and in the photo |
| `auntwalk` | 20 |
| `auntadmire` | 22 |
| `couple` | 1, 17, 22, and in the photo |

### Shot plan

Two or three shots for each line. **Bold** is the spoken word that starts the movement.

- **0** Shot 1, `lawn`, very close: the aunt's grave face fills the screen; on **moustache** it flies in, bounces, and curls up at both ends. Shot 2, on **photo**: pull back until she is a picture on a monitor. Shot 3, on **mistake**: `ninashock` rises behind the desk. *Joke: the aunt's eyes in the photo slide down to look at it, and back.*
- **1** Shot 1, `hall`: on **eighty** two huge gold balloons, 8 and 0, bump Grandfather (`grandstand`) from both sides. Shot 2, on **screen**: tilt up to the big empty screen; a countdown starts at 10:00. Shot 3, on **aunt**: `stairs`, `auntpose` at the foot, perfectly still, while `couple` laugh beside her. *Joke: on **laughing** a party popper goes off at her shoulder. She looks at it until it takes the paper back in.*
- **2** Shot 1, `study`, time runs backwards: on **joke** `ninawork` puts the moustache on. Shot 2, `lawn`, inside the photo: on **balloons** three rise behind the family, on **blue** a pale sky is rolled up like a blind, on **frame** four gold bars slam shut and the camera shakes. Shot 3, on **only**: push in on the moustache, sitting there very pleased. *Joke: a balloon tries to float away and is quietly put back.*
- **3** Shot 1, `study`: on **undo** `ninapress`, the big key goes down. Shot 2, on **searches**: what she imagines, `plateroom`, we rush down the shelves with a magnifying glass, plates blurring past. Shot 3, on **frame**: back at the monitor, the gold bars pack themselves up and leave. *Joke: on **silly** every plate on the shelves points at another one.*
- **4** Shot 1, `study`, over the shoulder of `ninapress`: on **again** the key. Shot 2, `lawn`, up into the sky: on **sky** the blue rolls away like a carpet, pale cloud comes back. Shot 3, on **better**: slow push on the moustache, which now shines. `ninashock` reflected in the glass. On **choose** the key fills the screen, its arrow turning. *Joke: a tiny sparkle on one curl.*
- **5** Shot 1: we dive into the key, `kitchen` is dim blue for half a second, then on **kitchen** the light runs through it (`kitchen_lit`). On **steward** `stewbow`. A label: ONE HOUR AGO. Shot 2, along the counter, `stewserve`: on **plate** he draws the moustache with one stroke. Shot 3, on **Moustache**, **Balloons**, **Sky**, **Frame** four plates land, ting, ting, ting, ting, and above them a small photo changes with each. *Joke: he dusts each plate before he puts the next one on it.*
- **6** Shot 1, `plateroom`, empty: on **search** the magnifying glass from line 3 is hung on a nail. Shot 2, `kitchen_blur`: on **top** `stewserve` lifts the frame plate, and only that one; on **reverses** he turns it over and the frame leaves the little photo. Then sky, the same way. Shot 3, on **funny**: close on `stewsorry`, holding the moustache's picture next to his own lip, studying it like a spoon. *Joke: his face does not change at all.*
- **7** Shot 1, `countertop`, low: the pile stands like a tower; on **stack** the word STACK runs up beside it. Shot 2, level with the top: on **push** a plain plate comes down, PUSH; on **pop** it goes up, POP. Shot 3, on **top**: a small gold flag, TOP, sits on the pile and climbs and sinks with it. *Joke: a plate tries to enter from the side, meets a white glove, and joins the queue above.*
- **8** Shot 1, `countertop` from the side: on **last** and **first** the four plates go on in order and the top one comes off, LAST IN, FIRST OUT. Shot 2, on **frame** the gold plate jumps forward, on **moustache** we sink down the pile to the red one, squashed under everything. Shot 3, on **problem** pull back: the moustache plate looks out from under the pile. *Joke: it waves.* The pile ends as it was: moustache, balloons.
- **9** Shot 1, `kitchen`: on **politely** `ninaplead`, tiny on the counter, beside the pile. Shot 2, on **sorry**: `stewsorry`. Shot 3, on **man**: `plateroom` in soft gold memory, a gentleman's shoe, one finger, one plate pulled. We see only the noise: shelves shake, white dust. On **sweeping** one broom, going on for ever, and a small sign: YEAR 12. *Joke: a last plate rolls through the whole picture, thinks, and falls over.*
- **10** Shot 1, `countertop`: on **down** the TOP flag points down the pile. Shot 2, `lawn`: on the first **Undo** the balloons pop one, two, three, and in a corner `stewserve` takes their plate to the trolley; on the second **Undo** the moustache lets go of the aunt's lip and salutes. Shot 3, on **hour**: `study`, `ninapress` turns into `ninashock`; the photo is as grey and plain as on the first day. *Joke: the moustache leaves by the door of the photo.*
- **11** Shot 1, `study`, close, `ninapress`: on **more** the key goes down again. Shot 2, `kitchen`: on **empty** a clean ring on the marble where the pile was. Shot 3, on **underflow** the word lands under the empty ring; on **bows** `stewbow` with a silver tray; on **beautifully** he lifts the lid: nothing, on a paper doily, with a sprig of parsley. *Joke: a small silence, then one polite triangle.*
- **12** Shot 1, `countertop`: on **list** a pair of square brackets is set down, `pile = []`; on **Append** two plates slide in at the right end, and the code line stands above each. Shot 2: on **Pop** the right one leaves, then the other. The brackets turn upright for a moment: end of the list = top. Shot 3, `pass`: on **error** a red ticket on the rail, IndexError: pop from empty list. On **looks** `stewsorry` lifts a lid, looks, and puts it back: `if pile:`. *Joke: he checks a second time, just in case.*
- **13** Shot 1, `study`: on **redo** a second button lights up; `ninapress`, full of hope. Shot 2, on **back**: very close on the photo, an empty second; on **moustache** it springs back onto the aunt with a trumpet. `ninashock`. *Joke: it has combed itself.*
- **14** Shot 1, `kitchen`, two piles side by side, `stewserve` between them: slowly again, on **second** the trolley with frame, sky, balloons, and the moustache plate landing on it last. Shot 2, `countertop`, level with the top: on **top** the TOP flag sits on the moustache. Shot 3, on **again** he carries it back to the first pile. *Joke: the two flags greet each other.*
- **15** Shot 1, `study`, the doorway: on **Grandfather** he walks in, on **laughs** `grandlaugh`, pointing; his own moustache and the one on the screen, the same drawing side by side. Shot 2, on **Keep**: `ninaplead`, helpless. Shot 3, on **clock**: 6:30; on **pile** we look through the monitor into the kitchen: one plate, and the steward looks back. Hold. Her eyes go to the top of the pile. *Joke: his moustache laughs half a second longer than he does.*
- **16** Shot 1, `countertop`, `stewserve`: on **undoes** the red plate goes off; on **Balloons** the first new plate lands and the trolley with the second pile is wheeled away. Shot 2, `study`: `ninawork` fast, the photo filling up on **Sky** and **Frame**, the clock running down from 6:30 to 1:30. Shot 3, on **last**: low, from the foot of the pile up to the very top; on **moustache** the red plate comes down like a crown. On **One** `ninapress`, one finger in the air, not pressing. *Joke: the moustache plate enjoys the view.* The clock starts at 10:00 in line 1 and reaches 0:00 in line 22.
- **17** Shot 1, `study`: on **prints** `grandlaugh` beside a printer. Shot 2, `hall`: on **aunts** three place cards in plum, on **uncles** four in navy, `auntpose` and `couple` behind them; on **times** each card doubles. Shot 3, `pass`: on **eleven** a ticket, 3 + 4 × 2 = 11; on **short** three empty chairs; on **phone** seven telephones ring. *Joke: the telephones have the aunt's face.*
- **18** Shot 1, `pass`: the ticket (3 + 4) × 2 hangs on the rail; on **brackets** the brackets are unhooked like curtain rings and put in a drawer. Shot 2, on **after** the plus walks past the 4, the times goes to the end: 3 4 + 2 ×. On **postfix** the word is stamped under it. `stewserve` waits with a clean cloth. *Joke: the plus is out of breath.*
- **19** Shot 1, `pass`, the marble shelf close: on **three**, **four** two number plates land. On **Plus** both jump up, 3 + 4, a small flash, on **seven** one plate comes down. Shot 2: on **two** a plate, on **Times** both up, 7 × 2, on **fourteen** one plate with a gold rim. The sign that is being read is lit on the ticket above. Shot 3, on **answer**: `study`, `ninawork` types 14; at the edge of the picture Grandfather's finger (`grandlaugh`, cropped) comes down on a green light. Nobody mentions it. *Joke: he looks at the ceiling.*
- **20** Shot 1, `stairs`, close on the steps: on **heels** gold heels, click, click, `auntwalk`. Shot 2, `study`: on **undo** `ninapress`, the key; `countertop`: `stewserve` lifts off the red plate and nothing else trembles; the moustache is gone from the photo and balloons, sky and frame stay. Shot 3, on **funny** the aunt in the doorway (`auntpose`), `ninahide` in front of the printer; on **true** complete silence, held. *Joke: Grandfather bites his own moustache.* Behind them a small green light is blinking.
- **21** Shot 1, `study`, low along the desk: on **printer** it clears its throat; on **pressed** a quick look back at the finger in line 19, and `grandlaugh`, proud of it. Shot 2, on **Fourteen** the prints shoot out over `ninahide`'s arms; `stairs`: they slide down the steps, every one with a moustache. Shot 3, `countertop`: on **undo** she looks in; on **No** `stewsorry`; on **paper** a print floats past the pile and lands beside it, not on it. *Joke: he moves it one centimetre so that it lies straight.*
- **22** Shot 1, `hall`: the big screen shows the clean photo, balloons, sky, frame. The clock says 0:00. `auntpose`, a print in front of her; everybody has stopped breathing, `couple`, `grandstand`, `ninahide`. On **long** push in very slowly. Shot 2, on **suits** `auntadmire`, twirling an end that is not there; Grandfather bows to a colleague. On **two** she takes two and leaves twelve. Shot 3, on **kept**: she looks straight at us, and the moustache, the same drawing, pops onto her lip. It stays. Confetti. Recap. *Joke: last of all she laughs, once, quietly, and the party popper from line 1 goes off after all.*

Recap: stack: last in, first out · push and pop: only at the top · pop an empty stack: underflow · Python list: append(), pop() · postfix 3 4 + 2 × = 14

### Must be right

- The pile and the photo follow the table above in every frame. Nothing ever enters or leaves except at the top. Tell plates apart by picture **and** rim colour.
- Undone plates go onto the second pile in the order they come off. Never turn the whole pile over.
- Line 9: we never see the bottom plate of her pile move. The man is a memory.
- The sum has its own pile. Never put number plates on top of the photo's plates.
- Line 12: `append` and `pop` work at the **right** end of the list. The code on screen is exactly the code above.
- In code the sign is `*`; on tickets and in the recap it is ×.
- All 14 prints carry the moustache, balloons, sky and frame, and the 15th picture, the one on the big screen, has no moustache.
- The buttons are plain curved arrows. No key names, no menus, no real program.
- The aunt is never the joke because of her looks. The joke is a stately person and a borrowed moustache, and she has the last word.
- Bright everywhere. The half second of dim kitchen in line 5 is the only shade.
- The voice should say "aunt" the same way every time. Listen to lines 0, 20 and 22 first.

## 10. Ideas not used

1. A waiter in a grand restaurant must serve the first guest's plate, which lies at the bottom: it is the book's own pile of plates with a menu, and undo never appears.
2. A boy tidies the house backwards before his parents come home: funny, and it shows last in, first out, but nothing is ever pushed or popped, and postfix has no place in it.

The list of next films asks for a pile of plates that refuses to be pulled from the middle. It is kept, inside the computer. The book also has plates, glasses and undo as examples; the family, the photo, the steward and the sum are ours.
