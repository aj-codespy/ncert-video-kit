# Writing one film in its own session

Several films can be written at the same time, one session each. This session makes the four files that everything else depends on: `films/<name>/brief.md`, `script.txt`, `film.json` and `pictures.json`. Voice, pictures and music are bought later, by someone else. **Buy nothing, use no keys, and touch only `films/<name>/`.** Do not change `title`, `chapter`, `voice`, `look`, `speed`, `budget` or `ending` in `film.json` unless your brief says so (a better title is welcome).

## The bar

The film must be so entertaining that a student who is not being tested watches it to the end and tells a friend about it, and so exact that a teacher would show it. It is a story first: a person who wants something, something in the way, and an idea from the chapter that is the only way through. Read these four scripts before you write. They are the level to beat: `films/gold-ghost`, `films/sea-twice`, `films/planet-agent`, `films/dull-photo` (`script.txt` and `brief.md` of each).

What makes them work:

- **Line 0 is a hook with a joke or a danger in it**, in the first two sentences. Never a definition, a greeting or a rhetorical "have you ever wondered".
- **Real characters with one strong wish.** Give each a manner of speaking. They speak in the narration itself ("How hard can it be? says Mr Khanna").
- **Deadpan.** The narrator says absurd things calmly and moves on. No joke is explained. About one real laugh every two lines.
- **The idea turns the story.** Take the science, maths or history out and the plot must fall apart.
- **A surprise in the middle** that breaks what the viewer was sure of.
- **Things grow from line to line.** Each line answers the last question and opens the next.
- **The last line brings back the first picture**, and now it means something else. It is the best line of the film. It may be funny or it may be moving; it is never a summary.
- **Warm.** Nobody poor, foreign, fat, slow or frightened is the joke. Where people really suffered, say so plainly in one honest line and do not joke there.

## Get ready

```bash
npm ci
ls films                            # films that exist already: do not repeat their stories, jokes or last lines
npm run film -- script gold-ghost   # shows what the checker prints
```

**Read the chapter itself.** The code is in your brief: `curl -sL --max-time 120 -o /tmp/ch.pdf https://ncert.nic.in/textbook/pdf/<code>.pdf`, then `pdftotext` or `python3 -m pip install pypdf`. If the site cannot be reached from here, try your web tools, then good sources (a university, a museum, an encyclopaedia, the original paper), and mark each fact that you could not see in the chapter with "TO CHECK in the chapter" in the table. Never put text copied from the book, or the book itself, in the repository.

## Write

1. **Five ideas.** Write five different stories in one sentence each in your own notes. The seed in the brief is one of them: use it, twist it or beat it. Throw away the ones a student could guess from the title. Keep the one that is funniest *and* teaches best.
2. **The script**, `script.txt`. One line is one scene: **15 lines, 430 to 520 words, at most 2,800 characters**, which is about three minutes. Follow [CONCEPT.md](CONCEPT.md) for the sound of it. It is read aloud by one narrator, so:
   - write numbers as words the way they are said ("three thousand joules", "zero point three"); no symbols, brackets, abbreviations, quotation marks or stage directions;
   - no word that is read wrongly in English; spell a hard name the way it is said only if it is not wrong on screen;
   - mostly short sentences, some very short. No tongue-twisters. No dashes.
   - the exam words arrive as the answer to something.
3. **Read it as three people**: a bored fifteen-year-old (where do I leave?), a strict teacher (what is not quite true?), a comedian (which joke is only nearly funny?). Rewrite every line that one of them stops at. Do this twice. Run `npm run film -- script <name>`: no ✗, and think about each `?`.
4. **The facts.** Every number, date, name, "first", "only", "always" and every quotation goes into the table with its page, section or source. If you cannot find where it is written, take it out of the script. If a famous story is a legend, the script says so ("the story goes"). Calculate each sum again.
5. **The pictures**, `pictures.json`: exactly three sheets, in the format of `films/lift-elephant/pictures.json` (copy its settings and the style text at the end of `about` word for word).
   - `people`: 7 poses in 2 rows, all people of the film on this one sheet, at one scale. Choose the poses the story needs, and say for each which way the person faces and what each hand does. Two or three people at the most, or one person and an animal. Clothes: exact, elegant and colourful; **no green, turquoise or teal** on anyone (that colour is cut away). Hands hold nothing small: small objects are drawn in code and put into the hand. Never two people in one item.
   - `places` and `worlds`: four backgrounds each, named with one short word, side-on or straight on, each with a wide EMPTY area where the action goes, **no people, no words**. Bright daylight, or a warm festive evening with lots of light. Eight clearly different places, in rich, elegant settings.
   - No name may be used twice. Check with `npm run film -- pictures <name> --dry`.
6. **`film.json`**: fill in `concepts` (3 to 5 short phrases), `mustSay` (4 to 6 exam words that are really spoken in the script) and `music.prompt` (one sentence like the one in `films/lift-elephant/film.json`: mood, instruments, tempo, key, how it changes through the story, "No vocals.").
7. **`brief.md`**: the same headings as `films/lift-elephant/brief.md` up to "Notes for the builder". "Movement, scene by scene" needs one bullet per script line, with two or three shots, what moves, on which word, and the visual joke. No two scenes may use the same shot. Say in the notes what is drawn in code, what is not to scale, and what is simplified. Leave out "What the painted pictures really show".

## Check

`npm run film -- script <name>` has no ✗; 15 lines, 15 bullets, 7 poses, 8 places; the word count and the character count fit; every `mustSay` word is in the script; all JSON files can be read; the facts table is complete.

## Hand over

This session can read the repository but probably cannot push. Commit on your own branch (author as in the last commit, one line, no trailer or tool credit, no personal names or addresses). Then print the files so that they can be collected:

```bash
cd films/<name> && sha256sum brief.md script.txt film.json pictures.json && tar cz brief.md script.txt film.json pictures.json | base64 -w0 > /tmp/film.b64; wc -c /tmp/film.b64
```

and one separate Bash call for each piece of 20,000 characters, one after another, in order, with nothing else in the output (`head -c 20000 /tmp/film.b64`, `tail -c +20001 /tmp/film.b64 | head -c 20000`, and so on). Finish with a short report: the last line of the film, which facts still have to be checked in the chapter, and what you are not yet happy with.
