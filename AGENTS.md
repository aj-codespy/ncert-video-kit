# For the AI assistant making a film

Work in this order. One film at a time. **Never make several films unless the person asked for several.**

1. **Pick the chapter.** `npm run film -- find <words>`, then `show <id>`. Then `new <id> <film-name>`.
2. **Read the chapter itself** at the link in `brief.md`. The syllabus tree gives names, not facts.
3. **Fill in `brief.md`**, following [docs/CONCEPT.md](docs/CONCEPT.md). Find three possible ideas, keep the best one.
4. **Write `script.txt`**, one line per scene. Run `script <film>`. Fix every ✗ and think about every `?`.
5. **Stop and show the person** the idea, the script, the voice you suggest, the expected cost and how long you will need. Go on only when they agree.
6. **Pictures.** List them in `pictures.json` ([docs/PICTURES.md](docs/PICTURES.md)). Three sheets at most; draw simple things in code. Read the prompts with `pictures <film> --dry` before paying. Then `pictures`, `cut`, `grid`. Open `work/check/proof.jpg` and look at every edge.
7. **Voice.** `voice`, then `time`. If a line was misread, `voice <film> --redo <line>`.
8. **Scenes.** One per line in `scenes.tsx` ([docs/SCENES.md](docs/SCENES.md)). Read `films/torch-chain` first: that is the standard. `time <film> --draft` lets you build scenes before the voice exists. Run `check` after every change.
9. **Sound.** `music`, write `sounds.json` ([docs/VOICES.md](docs/VOICES.md)), `mix`, `listen`.
10. **Review.** `look`, then go through [docs/REVIEW.md](docs/REVIEW.md) frame by frame. Fix, look again, and only then `render`.
11. **Hand over** the mp4 with what it cost, what you checked and what you could not check. After the person approves: `done <film>`.

## Rules that are never bent

- Three picture sheets at most.
- A person looks identical in every scene: all their poses come from one sheet, in the same clothes.
- Every moment on screen is tied to a spoken word with `wd(line, 'word')`. Never type a time in seconds.
- Everything is a function of `t`. No `Math.random()`, no CSS animation, no `Date`: they flicker in the render.
- Every fact is in the chapter or in a source you name in `brief.md`. When a drawing is not to scale, it says so.
- Keys stay in `.env`. Never print them, never commit them.
- `check` passing is not a review. Look at the pictures.
- Never a person and a label on a plain background. Painted places, a travelling camera, and the idea itself in motion.

## Where things are

- `kit/` the pipeline (`kit/film.mjs` is the command)
- `src/kit/` drawing parts every film can use; `src/Film.tsx` joins the scenes
- `films/<name>/` one film: `brief.md`, `script.txt`, `film.json`, `pictures.json`, `scenes.tsx`, `sounds.json`
- `films/<name>/work/` and `out/` are not committed
- `syllabus/` the tree; edit the `class-XX.json` files, then run `npm run film -- browse`
- `npm test` checks all of it, for free
