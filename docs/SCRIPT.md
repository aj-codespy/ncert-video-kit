# Part one: the story, the script and the picture list, in its own session

For a session that prepares one film. The film's branch `film/<film>` already holds the empty template. Nothing is bought here. [BUILD.md](BUILD.md) is for building the scenes, later, in the same session.

## Get ready

`git fetch origin && git checkout film/<film>`, merge `origin/main` if it is newer, then `npm ci`. Commit and push your work to that branch only.

## Read, in this order

`AGENTS.md`, [CONCEPT.md](CONCEPT.md), [PICTURES.md](PICTURES.md), [SCENES.md](SCENES.md), the entry for this chapter in `syllabus/map/` and, if there is one, in `syllabus/next-films.json`, `films/torch-chain/script.txt` (the standard) and `films/spoon-flip/pictures.json` (a model picture list). Then the chapter itself, at the link in the film's `brief.md`.

## Write

1. **`brief.md`**: three possible stories; keep the funniest one that teaches most. A facts table where every spoken claim has the chapter or a good named source. A list "Must be right" for whoever draws the scenes.
2. **`script.txt`**: 3 to 4 minutes, one line per scene, about 18 to 24 lines and 520 to 600 words. One story with a real problem, a surprise and a payoff, 3 or 4 linked concepts, simple English, dry and kind jokes. No line ends on a one-word sentence: the voice tends to drop it.
3. **`film.json`**: `topic` spelled as `npm run film -- show <chapter>` prints it, 2 to 4 linked `concepts`, `budget` 2.
4. **The shot plan** in `brief.md`: two or three shots for each line, saying what moves, which spoken word starts it, and the joke. Something new on screen every few seconds, every place used in more than one framing.
5. **`pictures.json`**: three sheets at most, one with all the people in all their poses and two with places. No text, logos or real people. Simple props and diagrams are drawn in code.

The look: bright (about 8 out of 10), elegant places, well-groomed, good-looking, mostly Indian people in modern clothes, each person identical in every drawing.

If the newest edition of the book no longer covers the topic in this chapter, say so in the report and use the nearest topic that `show` lists.

## Check

`npm run film -- script <film>` and `npm run film -- pictures <film> --dry`. Fix every ✗ and think about every `?`.

## Limits

- Buy nothing: no `voice`, `music` or `render`, and no `pictures` without `--dry`. Build no scenes yet.
- Commit only `films/<film>/`, with a one-line message. No names, addresses, co-author or "generated with" lines, and no session links. No pull request.

Finish with a short report: the story in two sentences, and the facts you could not confirm.
