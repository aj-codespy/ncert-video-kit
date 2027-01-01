# For the AI assistant making a film

Work in this order. One film at a time. **Never make several films unless the person asked for several.** [docs/HANDOFF.md](docs/HANDOFF.md) has the costs, who approves what, and when a film is done.

**Scope now: new films for Classes 7 to 12 only, every subject, 2 to 4 minutes.** `npm run film -- next class 9 science` lists what to make next. `syllabus/next-films.md` has a ready story for 81 of them. If somebody asks for a lower class, say so and ask.

1. **Pick the chapter.** `git fetch`, `npm run film -- taken class 9` (also look at the open pull requests), `find <words>`, `show <id>`. Then `new <video-id> <film-name>`: an id such as `9-iemh1-02-v3` from `next` or `track` fills in the title, concepts and mistake from the plan. A chapter id works too, for an idea of your own. If it warns that the chapter has a film, yours must teach a different idea. Then `share <film>`: it pushes the branch and the team's tracker shows that somebody is on it. Fill in `topic` in `film.json`.
2. **Read the chapter itself** at the link in `brief.md`. The syllabus tree gives names, not facts. Copy no text or picture from it.
3. **Fill in `brief.md`**, following [docs/CONCEPT.md](docs/CONCEPT.md): somebody who wants something, a problem that gets worse, a turn that only the concept makes possible. Find three possible ideas, keep the best one. One row in the facts table for every claim, from a source you opened.
4. **Write `script.txt`**, one line per scene. About 280 words for 2 minutes and 600 for 4, the limit. Over two and a half minutes, list 2 to 4 linked `concepts` in `film.json`. Run `script <film>`. Fix every ✗ and think about every `?`. It counts; it cannot tell whether the story is good.
5. **Stop and show the person** the idea, the script, the voice you suggest, the expected cost (`script` prints it) and how long you will need. Go on only when they agree. A four-minute film costs more than the $1 `budget`: only the person may raise it.
6. **Pictures.** List them in `pictures.json` ([docs/PICTURES.md](docs/PICTURES.md)). Three sheets at most; draw simple things in code. Read the prompts with `pictures <film> --dry` before paying. Then `pictures`, `cut`, `grid`. Open `work/check/proof.jpg` and look at every edge.
7. **Voice.** `voice`, then `time`. The narrator sometimes skips a whole sentence without saying so: when `time` ends with a ✗, run the `voice <film> --redo <line>` it prints and `time` again, until nothing is missing. Build nothing on the times before that. `--ok <line>` is for a person who has listened, not for you.
8. **Scenes.** One per line in `scenes.tsx` ([docs/SCENES.md](docs/SCENES.md)). Read `films/torch-chain` first: that is the standard. For the bright look read `git show origin/film/warm-cola:films/warm-cola/scenes.tsx`. `time <film> --draft` lets you build scenes before the voice exists. Run `check` after every change.
9. **Sound.** `music`, write `sounds.json` ([docs/VOICES.md](docs/VOICES.md)), `mix`, `listen`.
10. **Review.** `look`, then go through [docs/REVIEW.md](docs/REVIEW.md) frame by frame. Fix, look again, and only then `render`. You see stills: ask the person to play it with sound (`preview`) before the render, and never say that you watched or heard it if you did not.
11. **Hand over** the mp4 with what it cost, what you checked and what you could not check. Give them the library card (`card <film>`). After the person approves: `done <film>`. It commits and pushes the film's folder, and the team's tracker marks the video as made. A finished film without `done` looks unfinished to everybody.

**No key in this session?** That is normal when many films are made at once ([docs/HANDOFF.md](docs/HANDOFF.md#5-many-films-at-once)). Do steps 1 to 5, list the pictures (step 6, only `--dry`), run `time <film> --draft`, push `film/<name>` and stop. A person with the key buys the pictures, voice and music and pushes `public/art/` and `data/` to your branch. Then `git pull` and do step 8, `sounds.json` and step 10 up to the render. Never invent `data/` or stand-in pictures to get further. The sound is mixed, heard and rendered by the person who bought it. Say plainly that you did not hear it.

## Rules that are never bent

- Three picture sheets at most, for a film of any length. Every pose and place is used to the full, and every line has a job.
- Bright by default (`"look": "bright"`, 150 or more in `look`), 4K, a mostly Indian, well-groomed, upper-middle-class cast in premium places. About 2 films in 10 may be darker, when the story needs it.
- Never read out, show or retell a poem, story or passage from a textbook. Teach the idea, the grammar or the author's craft with examples of your own.
- A person looks identical in every scene: all their poses come from one sheet, in the same clothes. Things too: draw a prop once and use it everywhere.
- Every moment on screen is tied to a spoken word with `wd(line, 'word')`. Never type a time in seconds.
- Everything is a function of `t`. No `Math.random()`, no CSS animation, no `Date`: they flicker in the render.
- Every fact is in the chapter or in a source you name in `brief.md`. When a drawing is not to scale, it says so.
- At most two cloud jobs at once. One heavy step at a time on a small computer. `tidy` frees disk, `only <name>` keeps just your film in the folder; never delete `work/sheets`, `work/voice` or `work/music.bin`, they were paid for.
- Keys stay in `.env`. Never print them, never commit them.
- `check` passing is not a review. Look at the pictures.
- Never a person and a label on a plain background. Painted places, a travelling camera, and the idea itself in motion.

## Where things are

- `kit/` the pipeline (`kit/film.mjs` is the command)
- `src/kit/` drawing parts every film can use; `src/Film.tsx` joins the scenes
- `films/<name>/` one film: `brief.md`, `script.txt`, `film.json`, `pictures.json`, `scenes.tsx`, `sounds.json`
- `films/<name>/work/` and `out/` are not committed
- `syllabus/` the tree; edit the `class-XX.json` files, then run `npm run film -- browse`
- `syllabus/map/` the plan: every chapter's videos and concepts. `syllabus/films.json`, `concepts.csv` and `videos.csv` are written by GitHub, never by hand or in a film's branch ([docs/TRACKING.md](docs/TRACKING.md))
- `npm test` checks all of it, for free. `FILMS=my-film npm test` is quicker while you work
- One film, one branch `film/<name>`, one pull request that touches only `films/<name>/`. Commit `public/audio/mix.m4a` with the finished film. No names, private links or tool credits
