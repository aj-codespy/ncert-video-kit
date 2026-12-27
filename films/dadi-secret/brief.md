# Brief

**Class 11 Computer Science** · `11-kecs1-02` · Encoding Schemes and Number System
Book: [Computer Science](https://ncert.nic.in/textbook.php?kecs1=0-11), Chapter 2 (Reprint 2026-27)

**The one idea.** After this film a student can explain what an encoding is, and why the same numbers can look like nonsense.

**The question.** Dadi's message arrived complete. So why can nobody read it?

**The story.** Dadi finally sends her secret laddoo recipe and it arrives as gibberish, with guests coming at seven. Her grandson follows one letter down the wire, finds the right list, and then finds that the secret itself is an empty box.

**The picture that carries it.** An encoding is a list in a book: character on the left, number on the right. A message is a row of numbers. Whoever reads it needs the same book. It is held from scene 4 to the last line.

**The wrong idea it fixes.** That a garbled message is damaged. The numbers can be perfect and the list wrong.

**Where the comparison stops.** One Unicode encoding needs two steps, not one. The list gives अ one number, its code point (0905). A second rule, UTF-8, packs that number into three smaller ones for the journey: 224, 164, 133. The narrator does not say this, but the screen shows it in scene 10. Nothing on screen may suggest that 0905 itself travels down the wire. Also, real bits are electronic states, not brass switches.

**The ending.** The film opens with a secret that nobody can read. It closes with the grandson keeping the same secret, in the words of the lesson: "You do not have the right list."

**Ideas left out.** (1) A tour of a museum of old codes, from Morse to emoji: a list, not a story. (2) A quiz between A and अ about who has the better number: funny once, and it hides why the wrong list matters.

## Four linked concepts

| Concept | Scenes |
|---|---|
| A computer stores only numbers, in binary | 2 to 4 |
| Encoding: an agreed list gives every character a number (ASCII, ISCII) | 4 to 7 |
| The right numbers read with the wrong list look like nonsense | 8, 9, 11, 12 |
| Unicode: one list for everybody; an empty box is a different problem | 10, 13 to 15 |

## The nonsense is real

This program was run with Python 3 and the official table `CP1252.TXT` from unicode.org (Public/MAPPINGS/VENDORS/MICSFT/WINDOWS). It stores Dadi's exact words with the right encoding (UTF-8) and reads them back with the wrong one (Windows-1252, the "Western" list).

```python
import sys
west = {int(a, 16): chr(int(b, 16)) for a, b in (l.split('\t')[:2] for l in open(sys.argv[1]) if l[0] == '0') if b.strip()}
for line in ['असली राज़', 'बेटा, पहले घी गरम करो।', 'घी', 'आटा', 'चीनी', '\U0001FADA']:
    sent = line.encode('utf-8')
    shown = ''.join(west[n] for n in sent)
    assert shown == sent.decode('cp1252') and shown.encode('cp1252') == sent and sent.decode('utf-8') == line
    print(line, *(f'U+{ord(c):04X}' for c in line))
    print(*sent)
    print(shown)
```

| Dadi wrote | Meaning | The numbers that travel (UTF-8) | What the laptop shows |
|---|---|---|---|
| असली राज़ | The real secret | 224 164 133 · 224 164 184 · 224 164 178 · 224 165 128 · 32 · 224 164 176 · 224 164 190 · 224 164 156 · 224 164 188 | `à¤…à¤¸à¤²à¥€ à¤°à¤¾à¤œà¤¼` |
| बेटा, पहले घी गरम करो। | Beta, first, warm the ghee. | 224 164 172 · 224 165 135 · 224 164 159 · 224 164 190 · 44 · 32 · 224 164 170 · 224 164 185 · 224 164 178 · 224 165 135 · 32 · 224 164 152 · 224 165 128 · 32 · 224 164 151 · 224 164 176 · 224 164 174 · 32 · 224 164 149 · 224 164 176 · 224 165 139 · 224 165 164 | `à¤¬à¥‡à¤Ÿà¤¾, à¤ªà¤¹à¤²à¥‡ à¤˜à¥€ à¤—à¤°à¤® à¤•à¤°à¥‹à¥¤` |
| घी | Ghee | 224 164 152 · 224 165 128 | `à¤˜à¥€` |
| आटा | Flour | 224 164 134 · 224 164 159 · 224 164 190 | `à¤†à¤Ÿà¤¾` |
| चीनी | Sugar | 224 164 154 · 224 165 128 · 224 164 168 · 224 165 128 | `à¤šà¥€à¤¨à¥€` |
| the ginger picture, U+1FADA | Ginger | 240 159 171 154 | `ðŸ«š` |

**What the narrator names is in it.** An A with a feather: `à`, 34 times, because every Hindi letter begins with number 224. A fraction of nothing: `¾` (3 times) and `¼` (once). A sign for money that no country uses: `¤`, 26 times, the generic currency sign. `¥` and `€` are there too, and those are real money, so the camera must land on `¤`.

**Do not type it, compute it.** In `scenes.tsx`: `new TextDecoder('windows-1252').decode(new TextEncoder().encode(line))`. Checked: it gives the same six lines.

**Why these words.** The first letter of the message is अ, the letter that the film follows. Windows-1252 has no character for the numbers 129, 141, 143, 144 and 157, and these words use none of them. So never garble लड्डू or any word with a joined consonant (्, whose last number is 141), nor one with ँ, ए, ऐ or झ.

**Letters that must be drawn.** `check` was run on a trial film with all of this text (deleted again), and one real frame was looked at. All the Hindi and all the other symbols come from the kit's font. Not in it: `Ÿ` `š` `‡` `†`, and `Θ` and `Ш` from scene 8. Draw these six as paths: Y with two dots, s with a small v above it, a cross with one bar, a cross with two bars, a ring with a bar, three posts on a base. The ginger and the empty box are drawings too, never a font's emoji. Arrows and the tick in the menu are paths.

## The numbers on screen

| Character | Number in the list | As switches | Where from |
|---|---|---|---|
| A | 65 | 1000001 (seven) | Chapter, Table 2.1 and Example 2.2 |
| ; | 59 | 0111011 (seven) | Unicode chart *C0 Controls and Basic Latin*: 003B |
| अ in Unicode | 0905 hexadecimal (2309) | Do not show its bits: they do not travel like that in UTF-8 | Chapter, Example 2.1 and Table 2.3; Unicode chart *Devanagari* |
| अ on its journey, UTF-8 | 224, 164, 133 | 11100000 10100100 10000101 | The program above; RFC 3629 |
| अ in ISCII | 164 | 10100100 | IS 13194:1991, Table 3: A4 |
| 200 in the Greek list | `Θ` | 11001000 | ISO 8859-7, unicode.org mapping file: C8 is 0398 |
| 200 in the Russian list | `Ш` | 11001000 | ISO 8859-5, unicode.org mapping file: C8 is 0428 |
| 200 in ISCII | प | 11001000 | IS 13194:1991, Table 3: C8 is PA |
| Ginger in Unicode | 1FADA hexadecimal (129754) | Do not show its bits | Unicode chart *Symbols and Pictographs Extended-A* |

## The facts, checked

The whole of section 2.1 was read in the book's own PDF (`textbook/pdf/kecs102.pdf`, Reprint 2026-27), pages 27 to 30. Page numbers are the book's own.

| What the film says | Where it is checked |
|---|---|
| A computer has no place for a letter, only off and on, zero and one: binary | Pp. 27 and 32 (section 2.2.2: the states of a transistor) |
| Capital A is 65, in binary 1000001 | Pp. 27 and 28, Table 2.1 and Example 2.2 |
| Turning characters into numbers with an agreed code is encoding | Pp. 27 and 28 |
| Early computers used different codes and could not talk to each other | P. 28, "In the early 1960s"; Britannica, *ASCII*; Centre for Computing History, *First edition of the ASCII standard* |
| ASCII came in the nineteen sixties | P. 28. First published on 17 June 1963 (the last two sources above) |
| Seven switches, 128 ways, enough for English | P. 28: 2 to the power 7; "character set of English language only" |
| ASCII has a number for the semicolon and none for अ | Semicolon: Unicode chart *Basic Latin*, 003B. अ: p. 28, English only |
| ISCII: one more switch, 256, the first half stays, the second half is for Indian scripts | P. 29, section 2.1.2. Not every one of the upper 128 numbers is used |
| Many countries made their own list, and the lists could not understand each other | P. 29, section 2.1.3 |
| The Greeks made a list | RFC 1947: ISO 8859-7 is equivalent to the Greek standard ELOT 928 |
| The Russians made a list | ECMA-113, 2nd edition (June 1988): ISO 8859-5 agrees completely with GOST 19768 of 1987 |
| Number 200 is one letter in Athens and another in Moscow | The two mapping files in the table above. Moscow had several lists: 200 is `Ш` in ISO 8859-5, `И` in Windows-1251 and `х` in KOI8-R (RFC 1489). In none of them is it `Θ` |
| Right numbers read with the wrong list give nonsense | P. 29, section 2.1.3; the program above; unicode.org, *Display Problems*, on garbled text |
| Unicode: the aim is a number for every character of every written language, the same on every machine | P. 29, section 2.1.3. The summary, p. 43, says "almost all", so the film says *aim* |
| The number of अ belongs to अ, and no other character may ever use it | Unicode Character Encoding Stability Policies: "Once a character is encoded, it will not be moved or removed" |
| A menu called text encoding, with Unicode in it, repairs such a message | Mozilla support: older Firefox and Thunderbird had View, Text Encoding, Unicode, and users repaired "Western" text with it. Newer versions have dropped the list, which suits a ten-year-old laptop |
| The letters join under one long line | How Devanagari is written; checked in a real frame with the kit's font |
| Nothing in the message changes when he picks another list | The program: the same numbers give both texts |
| An empty box means that the font has no picture for the character | unicode.org, *Display Problems*, on lack of font support |
| A ten-year-old laptop lacks it and a new phone has it | Ginger root, U+1FADA, came with Unicode 15.0 on 13 September 2022 (Unicode chart; `emoji-test.txt` 15.0; UTS #51) |
| An emoji is a character; ginger has its own number | The same. The film says *ginger*, not *every emoji*: some, such as flags, are made of several characters |

**Not confirmed, or bent a little**

- An up-to-date old laptop could have received the ginger picture in an update. In this story nobody has updated it.
- "Every machine" and "every written language" are the book's words for what Unicode is for. There are still scripts without a number.
- The book prints "0–128" for the values that Unicode shares with ASCII (p. 30). It must be 0 to 127, which is 128 values. The film says only "a hundred and twenty-eight ways".
- The book also says that ASCII is still the most used code. The film does not repeat it.

**For a teacher to look at.** The book calls ISCII a product of the mid 1980s. The Unicode FAQ dates it 1986 to 1988, and the Indian Standard is from 1991. The film gives no year. Is the short look at UTF-8 in scene 10 helpful or too much? And for a Hindi reader: do the six lines of the message read like a real grandmother?

## Who and where

- **The grandson**, about 20: curly hair, mint shirt, cream apron. **Dadi**, about 72: silver hair, mustard silk saree. Their glasses are drawn in code, in front of the drawn eyes, so they can slip, fog up and be pushed back
- **Guests**: aunt in sapphire blue, uncle in cream, friend in orange. The far end of the table is out of focus, so three are enough
- **In code, with faces**: the letter **अ**, a mustard tile with a small travel bag, patient; the letter **A**, a blue enamel tile, very pleased with himself; the **semicolon**, tiny, with a golden pass; **`à`**, a small a with a real feather. The **lists are books**: ASCII a slim blue book, ISCII its thicker sister, the Western list a grey-blue clerk with a monocle who is always sure and here always wrong, Unicode an enormous gold book. A **ginger root** in dark glasses
- **In code, without faces**: the brass switches with their lamps, number parcels, laptop, two phones, wall clock, menu, bowls, laddoos

## Where every picture works

| Place | Scenes |
|---|---|
| `kitchen` (and its blur) | 0, 1, 2, 11, 13, 14, 15 |
| `sitting` | 0, 1, 6, 9, 15 |
| `dining` | 1, 16 |
| `lab` | 5, 6, 7 |
| `switchhall` | 2, 3, 4, 7, 12 |
| `wire` | 2, 9, 12 |
| `library` | 4, 6, 9, 10, 14, 15 |
| `cities` | 8, 10 |

| Pose | Scenes |
|---|---|
| `puzzled` | 0, 1, 14 |
| `follow` | 2, 3, 9 |
| `press` | 11, 12, 13 |
| `ring` | 15 |
| `serve` | 16 |
| `type` | 0, 9 |
| `explain` | 15 |
| `innocent` | 1, 6, 16 |
| `aunt`, `uncle`, `friend` | 1 (in his worry), 16 |

## Movement, scene by scene

Scene number = line number in `script.txt`. **Bold** is the spoken word that starts the move. The wall clock is in every kitchen shot: five o'clock in scene 0, half past five in scene 2, six in scene 11, seven in scene 16.

- **0**
  - `sitting`, slow push in: Dadi (`type`) locks a tiny gold recipe box; on **forty** calendar pages whirl past the window and she does not move; on **secret** the key goes into her saree
  - On **sends** her finger comes down like a hammer, the phone jumps, and an envelope flies out of the window and across the garden into `kitchen`, wide: `puzzled` among bowls, clock at five
  - On **opens** close on the laptop on the island: the whole garbled message; on **cat** paw prints walk over the keys, and no cat is there
  - *Joke with the sound off: she blows on her finger like a cowboy.*
- **1**
  - `kitchen_blur`, very close, moving along the first line: on **feather** one `à` puts on its feather, on **again** all 34 do it in a wave; on **fraction** `¾` serves three quarters of an empty plate
  - On **money** `¤` rolls out as a coin, a shopkeeper's scale refuses it; on **guests** `dining`, sunny and laid, with `aunt`, `uncle` and `friend` looking at a clock and then at us
  - On **spy** `sitting` as he imagines it: `innocent` in dark glasses and a hat, and the bookshelf turns round; on **love** she straightens the hat
  - *Joke with the sound off: back in the kitchen, `puzzled` holds the laptop upside down. It does not help.*
- **2**
  - `kitchen`, low and close along the island, half past five: on **wrong** the empty bowls look at him; on **follow** `follow` steps up to the laptop, gets small and walks in through the screen
  - `wire`, gliding: on **letter** अ comes the other way with her travel bag; they bow and he falls in behind her
  - `switchhall`, from the door: on **surprise** a hotel bell; on **letter** (the second one said) अ is stopped: every niche is far too small for her, and she tries three, politely
  - *Joke with the sound off: she takes off her long top line to fit. She still does not fit.*
- **3**
  - `switchhall`, wide: on **place** empty niches as far as one can see; on **switches** a brass switch pops up in every one, in a wave to the horizon
  - Close, along one row: on **off** a switch goes down and its lamp goes out, on **on** up and lit, on **zero** and **one** the digits; on **binary** the whole wall blinks BINARY in lamps
  - On **alphabet** 26 letters fall from the ceiling into a small box of switches and stick out at the top, looking at `follow` for help
  - *Joke with the sound off: he flips one switch and, far away, a light goes on in somebody's fridge.*
- **4**
  - `library`, from above, sinking to the desk: on **list** a slim book opens; on **number** each letter takes a ticket, like people at a counter
  - On **A** he steps forward and gets 65; on **binary** a slide to `switchhall`: seven switches fall **one**, **zero**, and so on, each on its own word, lamps showing 1000001; on **Seven** a frame closes round them
  - On **encoding** the camera goes back along the whole way: A, 65, 1000001, with ENCODING over the arrow from the letter to the number
  - *Joke with the sound off: A has his 65 embroidered on a scarf at once.*
- **5**
  - `lab`, wide: on **different** each cabinet holds up its own list for A: three cabinets, three different numbers, all with question marks for the others; on **talk** they shout through tin-can telephones
  - `lab`, close on the counter: on **sixties** a guitar chord and a flower on every cabinet; on **ASCII** the slim blue book lands, and all cabinets nod together
  - On **Seven** a row of seven switches, and the count under it doubles 2, 4, 8, 16, 32, 64 and stops at 128 on **hundred**; on **English** the last seat is taken and the door shuts
  - *Joke with the sound off: one cabinet goes on nodding too long and loses a reel.*
- **6**
  - `lab` turned into a club: on **Hindi** अ walks up a red carpet to the counter; on **letter** the blue book turns its pages for her, all 128, twice
  - On **semicolon** the semicolon strolls past with a golden pass, 59; on **none** the counter bell rings and the shutter comes down softly in front of अ
  - `sitting`, slow push to her eyes: `innocent`, phone in her lap; on **nothing** silence; on **remembers** she writes one name in a very small, very old notebook, and we see how many pages it has. Behind her, out of the window, the galleries of the `library`: a gap on a shelf, waiting
  - *Joke with the sound off: the semicolon winks at अ, half its face at a time.*
- **7**
  - `lab`, other end, mango trees at the window: on **India** the thicker book ISCII is rolled in on a tea trolley; on **switch** an eighth switch is screwed on
  - `switchhall`: on **doubles** the wall unfolds like a wardrobe to twice its width, 128 becomes 256; on **first** the old half stays, the same faces in the same seats; on **second** Devanagari letters stream in and अ sits down on 164 with her bag on her knees
  - *Joke with the sound off: A finds that he has neighbours, and moves his scarf off the next seat.*
- **8**
  - `cities`, over the middle city: on **idea** a bulb over ISCII, on **everybody** bulbs all along the horizon; on **Greeks** a pan to the left, a book with an olive branch; on **Russians** a long pan to the right, a book in a fur hat
  - On **numbers** all three books give out tickets from the same upper half again. On **hundred** three doors with the same plate, 200, side by side: on **Athens** `Θ` opens, on **Moscow** `Ш` opens, and a moment later, without a word, the Indian door: प
  - *Joke with the sound off: a postman with one parcel for number 200 looks at all three doors and sits down on the parcel.*
- **9**
  - `sitting`, over her shoulder: on **left** her words leave the phone (`type`) as numbered parcels; three for अ: 224, 164, 133
  - `wire`, fast: on **safely** the parcels are ticked off one after the other by `follow`, not a scratch on them
  - `library`, close at the desk: on **list** the Western clerk turns up with his monocle; on **Right** he takes 224, looks it up with great care and hands out `à`, then 164: `¤`, then 133: `…`. On **book** the title on his back can be read, WESTERN; on **Nonsense** अ looks at the three strangers who are supposed to be her
  - *Joke with the sound off: he is so proud of them that he frames them.*
- **10**
  - `cities`, wide: on **One** (the first word after the question) the three books close and bow; on **Unicode** the gold book lands on the terrace like a stage and opens; on **every** a parade walks in from all three cities: letters, digits, a comma
  - `library`, from the dome down: on **own** each sits down on a seat with its own plate; on **machine** a phone, a laptop and an old cabinet hold up the same page
  - On **belongs** अ gets a key ring with 0905 (small print: hexadecimal). A small second step below: 0905, UTF-8, three parcels 224 164 133. On **ever** she is offered a second visitor for her seat and shakes her head
  - *Joke with the sound off: the semicolon has to queue like everybody else.*
- **11**
  - `kitchen`, wide, clock at six: on **menu** a menu falls open on the laptop: TEXT ENCODING, then Western with a tick, Greek, Russian, Unicode; on **breath** `press`, cheeks full, and the whole kitchen holds its breath, the steam too
  - On **Unicode** click. Full screen: on **feathers** all the feathers fall like snow; on **join** the letters take hands, and on **line** one top line is drawn through them with a single stroke
  - `kitchen_blur`: on **Dadi** a tiny Dadi (`innocent`) steps out from behind the words; the Hindi sentence stands still and can be read for two full seconds, with *Beta, first, warm the ghee.* small under it. The heading above it, असली राज़, gets a small *The real secret*
  - *Joke with the sound off: a feather lands on his nose and he must not sneeze.*
- **12**
  - `switchhall`, very close: on **Nothing** the lamps of 224 164 133, and a magnifying glass goes along them; on **zero** and on **one** it stops, compares before and after, and finds nothing
  - `wire`, wide, looking back at the whole way: the row of parcels does not move at all; on **changed** (the second one) the grey-blue book at its end slides out and the gold one slides in, and only the text on the screen turns. `press` lets his breath go
  - *Joke with the sound off: the inspector stamps the message NOTHING HAPPENED and goes home.*
- **13**
  - `kitchen`, close on the pan: on **Ghee** घी melts into it, on **Flour** आटा falls as a white cloud, on **Sugar** चीनी pours; the words themselves are the ingredients, `press` stirs
  - On **bottom** a long, long scroll down the message with a drum; on **secret** (the first) a red velvet curtain on the screen; on **empty** it opens: a box, a spotlight, one cough
  - *Joke with the sound off: he looks behind the laptop.*
- **14**
  - `library`, along a shelf of framed portraits: on **nonsense** the Western clerk is politely sent out; on **number** the gold book points at 1FADA, on **picture** the frame over that number is an empty box. अ has a portrait, A has three
  - `kitchen_blur`: on **old** the laptop has a small birthday cake with ten candles and a beard of dust; on **new** Dadi's phone shines so much that he (`puzzled`) needs his arm in front of his eyes
  - *Joke with the sound off: the caretaker offers a portrait of a potato instead.*
- **15**
  - Split screen, `kitchen` and `sitting`: on **calls** `ring` and `explain`; on **square** he draws it in the air and it stays there; on **ginger** she says it as if to a child, and the square between them turns round and is a ginger root
  - On **picture** we fly into her phone: the little picture, large, in its dark glasses. `library`: on **emoji** it walks to the gold book; on **number** it gets 1FADA and sits down; on **A** A moves his scarf again
  - *Joke with the sound off: it takes off the dark glasses to be recognised. It looks the same.*
- **16**
  - `dining`, wide, seven, golden evening light: `serve` with a pyramid of laddoos, gliding past `aunt`, `uncle` and `friend`; on **bite** three bites, three crumbs, and on **talking** the whole room stops, a fly too
  - Close, face to face: on **this** three faces lean in; on **grandmother** `serve` looks right, on **ceiling** `innocent` looks up, and the camera follows her eyes to the plaster ceiling, where there is really nothing to see
  - Back down, low over the table: on **tell** he bends to the friend; on **list** the smallest wink, and under the table Dadi shuts the gold recipe box with her foot
  - Ending, after the last word: the last laddoo on the plate is held up and it has a tiny empty box on it. Recap: A COMPUTER STORES NUMBERS. ENCODING = THE LIST. ASCII 128, ISCII 256, UNICODE FOR EVERYBODY. NONSENSE = WRONG LIST. EMPTY BOX = NO PICTURE
  - *Joke with the sound off: the uncle holds his laddoo up to the lamp and looks for writing.*

## Must be right

- Before scene 11 the message on every screen is the garbled one, letter for letter as in the table above. After it, the Hindi one. Never a mixture except during the change itself.
- In the change three symbols become one Hindi sign: `à¤…` becomes अ. The comma and the spaces stay where they are, because 44 and 32 mean the same in both lists.
- 0905 is the number in the Unicode list. 224 164 133 are the three numbers that travel. 164 is the seat in ISCII. Each number always carries the name of its list or of UTF-8. 164 also happens to be the middle parcel: do not make a link between the two.
- In scene 5 the numbers on the cabinets are invented: mark them with a question mark and do not put a real maker's name or code on them.
- ASCII numbers run from 0 to 127, ISCII from 0 to 255. No seat has the number 128 in ASCII or 256 in ISCII.
- Switch up and lamp lit = 1. Down and dark = 0. The same everywhere. Read from left to right.
- The empty box is a clean drawn rectangle, in the place where the ginger should be, and only in the repaired message. In the garbled one the ginger is `ðŸ«š`.
- The Western list is not stupid and not a villain. For French it would be right.
- ISCII, the Greek and the Russian list are good work. The trouble is that there are many of them.
- No real app, logo, brand or phone maker on any screen. The menu is a plain drawn one.
- Dadi is clever and in charge from beginning to end. The joke is never that old people cannot use phones: her phone is the newer one.
- `serve`, `innocent` and the guests are cut off by the front edge of the table: nobody floats over it.

## For part two

- **The voice and अ.** The narrator is an English one. Listen to scenes 6 and 10 first: अ must sound like the *a* in *about*, not like "ay" or a gap. If not, `voice dadi-secret --redo 6` (or 10).
- Hang the moves of scenes 6 and 10 on **letter** and **belongs**, as above, not on अ itself, in case the timing does not find it.
- Also listen for: Dadi, laddoo, ghee, Beta (BAY-ta), ASCII (ASS-key), ISCII (ISS-key).
- The times in the music prompt come from the estimated scene starts (film of 3:53). Compare them with `data/timing.json` before the music is made.
