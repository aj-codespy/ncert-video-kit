# Brief

**Class 11 Informatics Practices** · `11-keip1-08` · Introduction to Structured Query Language (SQL)
Book: [Informatics Practices](https://ncert.nic.in/textbook.php?keip1=0-8), Chapter 8 (Reprint 2026-27)

**The one idea.** After this film a student can write one SELECT query with exact conditions, and can explain why a computer returns what was said and not what was meant.

**The question.** How do you find one guest in ten thousand with one sentence?

**The story.** A red and gold shoe lands in the Maharani's cake. Her daughter Tara must find its owner before the last song, or wash ten thousand plates. The palace clerk knows every guest but only answers exact questions. She learns to ask, gets down to twelve guests, and none of them is the owner: the owner's shoe size was never written down. The turn is IS NULL, and the owner is the grandmother who offered to help in the first minute.

**The picture that carries it.** The clerk is the database program. His guest list is the table, a sentence to him is a query, his silver tray is the result. It is held from scene 2 to the end.

**Where the comparison stops.** A real database is software, not a person: it has no patience and no opinion. Scene 4 says aloud that he is only our picture of it. On screen the prompt is `mysql>`, so that the student sees the real thing too. How the program searches is not shown as a fact: the bridge in scene 8 is a picture of *what* WHERE decides, not of how fast or in what order MySQL reads rows.

**The wrong idea it fixes.** "The computer knows what you meant." It is broken four times: the missing semicolon, SELECT * without WHERE, "red AND gold", and the empty box that nobody mentions.

**The jokes.** One for each concept, and each stops working without it. Table and semicolon: the clerk waits politely, pen in the air. WHERE: nobody said which guests, so all ten thousand arrive. AND: a silver tray with nobody on it, beautifully arranged. NULL: he left forty guests out, and she never asked. The plates bring the missing WHERE back.

**The ending.** The first image returns: a second shoe, the same cake. Now nobody needs a query. Before that, the Maharani makes Tara's first mistake: "the guests", with no condition, so all ten thousand wash up.

**Ideas left out.** (1) A canteen robot that brings every dish on the menu because nobody said WHERE: one joke, and it ends at concept two. (2) A detective who questions a witness in SQL: funny for a minute, but nothing gets worse, and NULL has no reason to be there.

**Not the fairy tale.** No prince, no glass, no midnight, no wedding, no step-family, no trying on of a shoe to win somebody. The shoe is a borrowed dancing shoe, its owner is seventy-five, and she kicked it off on purpose.

## Four linked concepts

| Concept | Scenes | Why the next one is needed |
|---|---|---|
| A table: rows and columns | 3 | The answer is in there, but he does not take hints |
| SELECT, FROM and WHERE | 5 to 9 | One condition still leaves a crowd |
| AND, OR and IN | 10 to 13 | Twelve are left, and all twelve are wrong |
| NULL and IS NULL | 14 to 18 | All four are used in one sentence in scene 18 |

## The facts, checked

The chapter was downloaded from the NCERT site (`textbook/pdf/keip108.pdf`, Reprint 2026-27) and read. Page numbers are the book's own. "Our table" is the guest list further down: its numbers belong to the story, but every one is a real result, not a guess.

| What the film says | Where it is checked |
|---|---|
| A table has rows and columns; each row is a record, columns describe its features | Summary, p. 168; section 8.3, p. 145 (relation = table, attribute = column) |
| SQL is Structured Query Language, a query language used by database systems such as MySQL | Section 8.2, p. 144 |
| A question in SQL is a query | Section 8.6, p. 156: commands that state the data required are called queries, and SELECT is also called the query statement. The word "question" is ours |
| SELECT the columns you want, FROM their table | Section 8.6.1, syntax box, p. 157 |
| SELECT * gives every column | Summary, p. 169: data from all the attributes of that table |
| Without a semicolon nothing happens yet | Section 8.2.1, pp. 144-145: always end with `;`, and until then the prompt changes to `->` and waits for the next line |
| No WHERE: all ten thousand guests come | Section 8.6.1, p. 157: WHERE is optional. Our table, query 1: 10000 rows |
| WHERE sets a condition; the row stays if it is true | Section 8.6.2 (D), p. 160, and Summary, p. 169. PostgreSQL manual, *Comparison Functions and Operators*, for a comparison that is neither true nor false |
| WHERE Size = 5 leaves 1250 guests | Our table, query 2 |
| You say what you want, not how to find it | Section 8.2, p. 144 |
| Colour = 'Red' AND Colour = 'Gold' finds nobody | Our table, query 3: 0 rows. The chapter has AND, OR and NOT on p. 161, but not this mistake |
| He checks one row at a time; AND needs both to be true in the same row | Section 8.6.2 (D), Example 8.4, p. 161, and query 3. "One at a time" is the way to think about it, not a claim about how MySQL works inside |
| OR: either one is enough | Example 8.7, p. 162, and Activity 8.8, p. 161 |
| IN with a list is a shorter way to write the same OR | Section 8.6.2 (E), p. 162: the same query rewritten with IN |
| The same two thousand guests | Our table, queries 4 and 5: 2000 rows each, and the same rows |
| Size 5, red or gold, East Lawn: twelve | Our table, query 6: 12 rows |
| Forty boxes are empty | Our table, query 8: 40 rows |
| NULL is a missing or unknown value, and not zero | Section 8.6.2 (G), p. 164; Table 8.2, p. 146 |
| Size = 5 leaves out the rows where Size is NULL | Not said in the chapter. PostgreSQL manual, same page: an ordinary comparison with a null gives null, neither true nor false. MariaDB documentation, *NULL Values*: `99 = NULL` gives NULL. Our table, query 2: none of the 40 is in the answer |
| Size = NULL finds nobody, because two unknown things cannot be called equal | Not said in the chapter. PostgreSQL manual, same page, says exactly this; MariaDB, *NULL Values*; W3Schools, *MySQL NULL Values*. Our table, query 7: 0 rows |
| IS NULL is the right way to ask | Section 8.6.2 (G), p. 164, Example 8.11 |
| One sentence finds one row, guest number one | Our table, query 9: 1 row, GuestNo 1 |

**Not checked, and why it matters.** MySQL's own online manual refused to open from here, so the two NULL rules rest on the PostgreSQL, MariaDB and W3Schools pages and on running the queries in MySQL itself.

**For a teacher to look at.** (1) The chapter always writes a condition with one space around `=`, or none; we use one space everywhere. (2) A query with no matching rows prints `Empty set`; the film shows it as an empty tray with those two words.

## The table, the queries and the real results

Built and run in **MySQL 8.0.46** and in **SQLite 3.55.0**. All nine queries gave the same rows in both. The guests are invented.

First rows, and the last, exactly as MySQL prints them:

```
+---------+---------------+------+--------+------+
| GuestNo | GName         | Size | Colour | Lawn |
+---------+---------------+------+--------+------+
|       1 | Suhasini Devi | NULL | Red    | East |
|       2 | Diya Mehta    |    5 | Red    | East |
|       3 | Kabir Bose    |    6 | Red    | East |
|       4 | Meher Iyer    |    7 | Red    | East |
|       5 | Rohan Kaul    |    8 | Red    | East |
|       6 | Anjali Pillai |    9 | Red    | East |
|       7 | Farhan Sethi  |   10 | Red    | East |
|       8 | Ishita Gogoi  |    3 | Red    | East |
     ...
|   10000 | Tenzin Pillai |    3 | Orange | West |
+---------+---------------+------+--------+------+
```

| # | Scene | The query, exactly as it stands on screen | Rows |
|--:|--:|---|--:|
| 1 | 6, 7 | `SELECT * FROM GUEST;` | 10000 |
| 2 | 8 | `SELECT GName FROM GUEST WHERE Size = 5;` | 1250 |
| 3 | 10, 11 | `SELECT GName FROM GUEST WHERE Colour = 'Red' AND Colour = 'Gold';` | 0 |
| 4 | 12 | `SELECT GName FROM GUEST WHERE Colour = 'Red' OR Colour = 'Gold';` | 2000 |
| 5 | 12 | `SELECT GName FROM GUEST WHERE Colour IN ('Red', 'Gold');` | 2000 |
| 6 | 13 | `SELECT GName FROM GUEST WHERE Size = 5 AND Colour IN ('Red', 'Gold') AND Lawn = 'East';` | 12 |
| 7 | 17 | `SELECT GName FROM GUEST WHERE Size = NULL;` | 0 |
| 8 | 17 | `SELECT GName FROM GUEST WHERE Size IS NULL;` | 40 |
| 9 | 18, 19 | `SELECT GName FROM GUEST WHERE Size IS NULL AND Colour IN ('Red', 'Gold') AND Lawn = 'East';` | 1 |

Query 6, the twelve (GuestNo and Colour added here for the drawing; all are size 5, East): 2 Diya Mehta Red, 42 Uma Iyer Gold, 82 Naina Pillai Red, 122 Farhan Gogoi Gold, 162 Aarav Kapadia Red, 202 Tenzin Mirza Gold, 242 Manav Joshi Red, 282 Anjali Shetty Gold, 322 Gurleen Verma Red, 362 Samar Rao Gold, 402 Lakshmi Bose Red, 442 Rohan Kaul Gold.

Query 9, the answer:

```
+---------------+
| GName         |
+---------------+
| Suhasini Devi |
+---------------+
1 row in set (0.00 sec)
```

Other counts that may be drawn: 480 guests on the East Lawn, 3020 North, 3000 South, 3500 West; ten colours, 1000 guests each; the 40 with no size are guests 1, 251, 501 and so on, every 250th. Only guests 1 and 251 of them were on the East Lawn, and 251 has blue shoes.

<details><summary>The SQL that builds the 10,000 rows, to run it again</summary>

```sql
CREATE TABLE GUEST(
  GuestNo INT,
  GName VARCHAR(30) NOT NULL,
  Size INT,
  Colour VARCHAR(10) NOT NULL,
  Lawn VARCHAR(10) NOT NULL,
  PRIMARY KEY (GuestNo));
CREATE TABLE D(d INT);
INSERT INTO D VALUES (0),(1),(2),(3),(4),(5),(6),(7),(8),(9);
CREATE TABLE F(i INT, w VARCHAR(15));
INSERT INTO F VALUES (0,'Aarav'),(1,'Diya'),(2,'Kabir'),(3,'Meher'),(4,'Rohan'),(5,'Anjali'),(6,'Farhan'),
 (7,'Ishita'),(8,'Joseph'),(9,'Kavya'),(10,'Lakshmi'),(11,'Manav'),(12,'Naina'),(13,'Omkar'),(14,'Pooja'),
 (15,'Rehana'),(16,'Samar'),(17,'Tenzin'),(18,'Uma'),(19,'Varun'),(20,'Yamini'),(21,'Zubin'),(22,'Gurleen');
CREATE TABLE L(i INT, w VARCHAR(15));
INSERT INTO L VALUES (0,'Rao'),(1,'Mehta'),(2,'Bose'),(3,'Iyer'),(4,'Kaul'),(5,'Pillai'),(6,'Sethi'),
 (7,'Gogoi'),(8,'Nair'),(9,'Kapadia'),(10,'Lobo'),(11,'Mirza'),(12,'Bedi'),(13,'Joshi'),(14,'Dutta'),
 (15,'Shetty'),(16,'Rana'),(17,'Verma'),(18,'Kulkarni');
INSERT INTO GUEST
SELECT n + 1, CONCAT(F.w, ' ', L.w),
  3 + (n + 1) % 8,
  CASE FLOOR(n / 8) % 10 WHEN 0 THEN 'Red' WHEN 1 THEN 'Blue' WHEN 2 THEN 'Green' WHEN 3 THEN 'Silver'
    WHEN 4 THEN 'Pink' WHEN 5 THEN 'Gold' WHEN 6 THEN 'White' WHEN 7 THEN 'Black' WHEN 8 THEN 'Purple' ELSE 'Orange' END,
  CASE WHEN n < 480 THEN 'East' WHEN n < 3500 THEN 'North' WHEN n < 6500 THEN 'South' ELSE 'West' END
FROM (SELECT a.d + 10 * b.d + 100 * c.d + 1000 * e.d AS n FROM D a, D b, D c, D e) AS N, F, L
WHERE F.i = n % 23 AND L.i = n % 19;
UPDATE GUEST SET Size = NULL WHERE GuestNo % 250 = 1;
UPDATE GUEST SET GName = 'Suhasini Devi' WHERE GuestNo = 1;
```

</details>

## The clue

The owner is in plain sight from the start. In scene 3 the list shows guest 1 in the top row, with an **empty** Size box, for at least two seconds and with nothing pointing at it. Scene 15 comes back to the same row. In scene 2 Grandmother stands behind the long table, so her feet are hidden; in scenes 0 and 1 a small patch of lemon-yellow silk leaves the picture just after the shoe arrives.

## Who and where

Four people from one sheet: Tara, the clerk, Grandmother (Suhasini Devi), the Maharani. In code: **the shoe** (a red dancing shoe, pointed toe, gold embroidery and a gold bow; drawn once, used everywhere), the cake, the silver tray, the pen, the paper strip with the queries, the row cards, and all other guests: small round dancers, different in hair, height and clothes, and never in red and gold together except the shoes that the table gives them.

| Place | Scenes |
|---|---|
| `lawn` | 0, 1, 7, 9, 13, 18, 21, 22 |
| `cakes` | 0, 1, 2, 19, 20, 21, 22 |
| `cakes_blur` | 0, 1, 19, 20 |
| `gate` | 3, 11, 16, 20 |
| `office` | 2, 4, 5, 6, 10, 12, 17, 18 |
| `grid` | 3, 5, 9, 11, 13, 15 |
| `doors` | 7, 9, 14 |
| `bridge` | 8, 12, 13, 16 |
| `blank`, `blank_lit` | 14, 15, 16, 17, 18 |

| Pose | Scenes |
|---|---|
| `run` | 1, 2, 13, 18 |
| `order` | 4, 6, 8, 10, 12, 13, 17, 18 |
| `shock` | 0, 1, 7, 10, 19 |
| `count` | 9, 11, 14, 15, 16 |
| `wait` | 4, 5, 6, 11, 16, 21 |
| `tray` | 10, 12, 17, 19 |
| `stride` | 2, 7, 9, 13, 21 |
| `lift` | 2 (cut off by the table), 19, 20 |
| `kick` | 3 (far away, from behind, feet hidden by the crowd), 20, 22 |
| `queen` | 1, 21, 22 |

## Movement, scene by scene

Scene number = the line of `script.txt`, counted from 0. **Bold** is the spoken word that starts a move.

- **0** `lawn`, wide: dancers whirl, the shoe turns in the air in slow motion. On **lands** `cakes`: splat, cream flies, the camera shakes. On **gold** a close-up over `cakes_blur`: cream slides off the red and gold; on **five** the 5 on its sole; on **nobody** the camera looks inside: empty. *Joke: one sugar bird on the cake now wears the bow.*
- **1** `lawn` from high up: on **thousand** the camera pulls back until the 100 x 100 dancers fill it. `cakes`: on **Find** `queen`, on **wash** a tower of plates rises beside `shock`, out of the top of the picture. On **how** `run`, plates still wobbling. *Joke: the plate at the top arrives late.*
- **2** `cakes`: on **help** `lift` behind the long table, one hand up like a pupil. On **Not** `run` goes past her and her hand comes down. `office`: on **clerk** `stride` crosses the room with a pile of cards that never leans. On **exact** he straightens one card by a hair. *Joke: Grandmother takes a piece of cake from beside the shoe.*
- **3** `gate`: on **shoes** a quick morning shot, pairs fly from the shelves to guests. `grid`: on **row** one guest is folded flat into a long card and slides into the wall; the row lights up. On **column** a light falls down one column; on **name**, **size**, **colour**, **lawn** each heading in turn: GName, Size, Colour, Lawn, with GuestNo first. ROW, COLUMN, table name GUEST. Guest 1 is at the top, Size empty. *Joke: a tall guest has to be folded twice.*
- **4** `office`: on **Whose** `order` holds up the shoe, cream dripping. On **blinks** `wait`, close: one blink, nothing else. On **picture** the wall behind him turns for a moment into a screen with `mysql>` on it. On **hints** she points at the shoe, then at her foot, then hops. *Joke: his eyes follow the drop of cream, not the hint.*
- **5** `office`: on **SQL** three gold-free silver letters drop on the desk and open into Structured Query Language. On **query** a paper strip rolls out. `grid`: on **columns** two columns slide forward out of the wall; on **FROM** the whole wall is labelled GUEST. SELECT and FROM stay on the strip. *Joke: he irons the paper strip first.*
- **6** `office`: on **star** `order`, `SELECT * FROM GUEST` types itself. On **nothing** full silence, `wait`, pen in the air; a fly crosses; the prompt below shows `->`. On **semicolon** the camera creeps up to the empty place at the end of the line. *Joke: the fly sits down on the pen and waits too.*
- **7** close: on **adds** a semicolon lands like a stamp. `doors`: on **burst** the crowd pours in, wave after wave, `shock` is carried along on top. 10000 rows. On **meant** a thought bubble with one guest and a shoe; on **said** the strip, word for word. `lawn` is empty: one balloon. *Joke: `stride` ticks each of them off, delighted.*
- **8** `bridge`: on **WHERE** the arch gets the word on it, on **condition** `Size = 5` below it. On **row** cards walk through one by one: 6 drops through a flap into a soft cloud, 5 goes on. On **stays** a second 5. On **leaves** pull back: 1250 rows, twelve and a half blocks of a hundred. *Joke: a size 6 breathes in and tries again.*
- **9** `doors`: the 1250, still a crowd, `count` in the middle of it. On **how** `lawn` and `grid`: she draws a clever route on a map and holds it out; on **want** he folds it into a boat. On **Finding** `stride` is already gone, only dust. *Joke: the boat has the word HOW? on its sail.*
- **10** `office`: on **red** and **gold** the shoe turns and shows both colours. On **AND** `order`, query 3 types itself. On **tray** `tray` glides in under a silver cover; on **nobody** the cover lifts: a doily, a sprig, an empty place card. Small: Empty set. *Joke: he adjusts the doily.*
- **11** `gate`: on **row** two cards, one Red, one Gold, each with a single Colour box. `grid`: on **both** two lamps over one row, `Colour = 'Red'` on, `Colour = 'Gold'` off, then the other way round on the next row; never both. On **same** `count` tries to press two cards into one. *Joke: the two cards are too polite to say no.*
- **12** `bridge`: on **OR** the arch gets two doors side by side, Red and Gold cards both walk through. 2000 rows. `office`: on **shorter** the long query is squeezed from both ends into the short one, IN ('Red', 'Gold'). On **Same** the two crowds are laid on each other and fit exactly. On **breath** `order` breathes out. *Joke: the letters that were squeezed out are swept up.*
- **13** `bridge`: three arches in a row; on **five**, **Colour**, **East** each one lights up. The crowd gets thinner at every arch: 10000, 1250, 250, 12. On **flew** a dotted line from `lawn` back to the cake. On **twelve** `grid`: only twelve rows are bright. On **song** the band stands up. *Joke: at the last arch a guest from the West Lawn puts on a false moustache.*
- **14** `doors`: twelve guests in a line; on **fits** the shoe hops from foot to foot, twelve pings. On **two** the camera travels along 24 shoes; `count` goes back to check. On **How** silence, `blank`: the space after the twelfth guest is empty, and the shoe stands in it. *Joke: guest nine lifts a foot to be helpful and falls over.*
- **15** `grid`: the camera dives into the Size column, 6, 7, 8, and on **empty** into an empty box: we are in `blank`. On **Forty** forty niches light up. On **NULL** the word appears, soft. On **zero** a 0 walks in, very sure of itself, and is shown out. MISSING / UNKNOWN. *Joke: the zero takes its hat and leaves.*
- **16** `bridge`: a card with an empty Size box stands at the arch `Size = 5`. The lamp turns neither green nor red. On **out** it goes down the flap with the others. `blank`: the forty of them, playing cards. On **tell** `gate` far behind, `wait` in front, `count` staring at him. *Joke: he opens his mouth, then remembers that nobody asked.*
- **17** `office`: on **equals** query 7; on **Empty** `tray`, cover, nothing, the same doily. On **two** `blank`: two closed boxes side by side; is the same thing in both? A scale hangs still between them. On **IS** the words IS NULL turn like a key, and `blank_lit`: every niche fills with light, forty rows. *Joke: the clerk has already ironed the strip.*
- **18** `lawn`: the band's last chorus, `run`. `office`, one slow push in on `order`: query 9 grows phrase by phrase on the spoken words, **SELECT**, **FROM**, **WHERE**, **Colour**, **Lawn**; the wrong ideas of the film fall off it. On **semicolon** all of them, clerk and fly, look at her; she sets it down with one finger. `blank_lit` flashes behind. *Joke: the fly nods.*
- **19** close: on **row** one card on the silver `tray`: Suhasini Devi. On **one** the 1. `cakes_blur`: on **slowly** `shock` turned round to face us, and behind her, out of focus, something lemon yellow. On **Grandmother** `lift`, sharp; on **shoe** the camera goes down: one red and gold shoe; on **toes** five toes, which wave. *Joke: they wave one after the other.*
- **20** `gate`, this morning: on **asked** a gate-keeper drawn in code holds out a pen, on **business** the pen comes back and the Size box stays empty. `cakes`: on **help** `lift` again, the same raised hand as in scene 2. Then `kick`, how it happened. The Maharani silently holds up a card: 10. *Joke: Grandmother bows to the jury.*
- **21** `cakes`: on **plates** the tower. On **guests** `queen`, on **which** `wait` with his pen up: `WHERE` hangs empty on the strip and nobody fills it. On **ask** `lawn`: ten thousand guests in rubber gloves, foam to the horizon, `stride` handing out sponges. *Joke: the band washes the tuba.*
- **22** `lawn`: on **one** the camera flies over ten thousand foam-covered guests straight to one. On **exactly** query 9 as a banner of bunting. On **kicks** `kick`: the second shoe goes up. On **cake** `cakes`: splat, the two shoes stand side by side, a pair at last; `queen` takes a spoon. Recap: SELECT columns / FROM table / WHERE condition / AND, OR, IN / IS NULL. *Joke: the clerk brings the missing WHERE on a tray, too late.*

## Must be right

- Every query on screen is one of the nine above, letter for letter: capitals for the SQL words, straight single quotes round text, no quotes round numbers, a semicolon at the end. In scene 6 only, the semicolon is missing until line 7 adds it.
- The Size box of guest 1 is empty in scene 3 and in scene 15. When it has a word in it, the word is NULL, in grey.
- The row counts are the ones in the table. If a crowd is drawn as dots, count the dots: 10000 = 100 x 100, 1250 = 12 and a half hundreds, 2000 = 20 hundreds, 40, 12, 1.
- Scene 13: after Size = 5 there are 1250, after the colours 250, after the East Lawn 12.
- AND never shows a row with two colours. Each row has exactly one Colour box.
- A row with NULL is not marked false at `Size = 5`. The answer is unknown, and only rows that are true stay.
- Columns run down, rows run across. GuestNo is a column as well: it is on the screen, the voice names the other four.
- The shoe is the same in every scene: red with gold, size 5, a **left** shoe in the cake. In scene 19 she wears the **right** one. In scene 22 the right one flies, and her feet are both bare. The left foot is bare in every shot before that.
- In the table her colour is Red: the gate wrote one colour for a two-coloured shoe. That is why IN is needed.
- The twelve all wear two shoes: six pairs written Red, six written Gold, all the same model as the shoe in the cake.
- The clerk never shows how he searches. He leaves, he comes back.
- Until scene 19 nothing points at Grandmother: no zoom, no sound, no look.
- Everybody is treated kindly. Nobody jokes about anybody's size, age or feet.
- SQL may be said as letters or as "sequel"; listen to lines 5, 15 and 17 when the voice arrives, and to *Maharani* in 0 and 21.
