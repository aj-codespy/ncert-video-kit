# Handoff: from a fresh copy to a finished film

**What is made, going on and still to make: https://aj-codespy.github.io/ncert-video-kit/** It updates itself ([TRACKING.md](TRACKING.md)).

For people who make videos and will keep making them with this kit, usually together with an AI coding assistant. Read this once, make one film, and you know all of it.

**What is wanted now:** films of 2 to 4 minutes for **Classes 7 to 12, every subject**. The syllabus files for Classes 1 to 6 stay in the kit, and so do the films made from them, but no new ones are planned. **Pick your next film here: [`syllabus/next-films.md`](../syllabus/next-films.md)**, one idea for every class and subject.

## 1. Set up, about half an hour

You need [Node 20+](https://nodejs.org), [ffmpeg](https://ffmpeg.org/download.html), [uv](https://docs.astral.sh/uv/getting-started/installation/), git, and about 5 GB of free disk.

```bash
git clone https://github.com/aj-codespy/ncert-video-kit && cd ncert-video-kit && npm install
npm test
npm run film -- preview moon-demo
```

All three are free. The tests take a few minutes. On a small disk keep one film at a time, `npm run film -- only my-film`: [CLOUD.md](CLOUD.md#disk-space).

**Keys** go into `.env` (copy `.env.example`). It is never committed. Nobody sends a key in a chat, a pull request or a screenshot.

| Name | For | Needed |
|---|---|---|
| `OPENROUTER_API_KEY` | pictures, narration, music | to make any film |
| `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | rendering in the cloud | only with `--cloud` |
| `ELEVENLABS_API_KEY` | a voice from your own ElevenLabs account | only if you use one |

Put a spending limit on the key itself, at the provider. The kit's own limit is per film.

## 2. What a film costs

| | 2 minutes | 3 minutes | 4 minutes |
|---|--:|--:|--:|
| Three picture sheets | $0.42 | $0.42 | $0.42 |
| Narration | 0.17 | 0.26 | 0.36 |
| Music | 0.10 | 0.10 | 0.10 |
| 4K render in the cloud | 0.21 | 0.32 | 0.44 |
| **Together** | **about $0.90** | **about $1.10** | **about $1.32** |
| Rendered on your own computer | about $0.70 | about $0.80 | about $0.90 |

The 2-minute column is measured (more than thirty films). The other two are worked out from it. A sheet made again costs another 14 cents. `script <film>` prints the estimate for your film.

`"budget"` in `film.json` is $1 for a new film, and the kit skips a purchase that could go over it (it cannot stop a cloud render). A four-minute film needs about $1.40 there: **ask whoever pays, then change it.**

## 3. The steps

| | Step | Command | Pays? | Who says yes |
|--:|---|---|---|---|
| 1 | Choose a chapter nobody has | `git fetch`, then `taken class 9` | | You |
| 2 | Start it, and claim it (next section) | `new <chapter-id> <film>` | | You |
| 3 | Read the chapter in the official book, write `brief.md` | | | |
| 4 | Write `script.txt` ([CONCEPT.md](CONCEPT.md)) | `script <film>` | | **Script: a second person, not the writer.** Then the money: whoever pays |
| 5 | Pictures | `pictures --dry`, `pictures`, `cut`, `grid` | yes | |
| 6 | Voice and word times | `voices`, `voice`, `time` | yes | You listen to every line |
| 7 | Scenes ([SCENES.md](SCENES.md)) | `check`, `look`, `preview` | | |
| 8 | Sound | `music`, `mix`, `listen` | yes | You listen to all of it |
| 9 | Review, twice ([REVIEW.md](REVIEW.md)) | `look`, `preview` | | **Pictures and movement: a second person** |
| 10 | Render in 4K | `render <film>` or `--cloud` | yes | |
| 11 | Facts and suitability | | | **A subject teacher** |
| 12 | File it | `card <film>`, `done <film>` | | The maintainer merges |

Every command starts with `npm run film --`. `status <film>` says what comes next.

The second person can be the same for 4 and 9. An AI assistant may do any of the work, but it cannot be the one who says yes. If you are alone, leave a day between writing and approving.

**Time:** the script takes a person longest and decides the most. Expect the scenes to take several rounds of building, looking and fixing. `time <film> --draft` lets you build them before the voice exists.

## 4. Several people, one syllabus

A chapter is claimed by a **pull request**, not by a message.

1. `git fetch`, then `npm run film -- taken class 9`. It lists the films in this copy and on every branch it knows. Look at the open pull requests too: work in other people's forks shows up only there.
2. `npm run film -- next class 9` shows what is still to make. `npm run film -- new <video-id> <film>` starts it from the plan, `new <chapter-id> <film>` from your own idea. It warns you when the chapter already has a film. Two films on one chapter are fine if they teach two different ideas: write the difference in the brief and fill in `"topic"` in `film.json`.
3. `npm run film -- share <film>` makes the branch `film/<film>`, commits the new folder and pushes it: the tracker shows that it is taken. Then open a **draft** pull request called `film: <film> (<chapter-id>, <topic>)`. Now it is yours.
4. Nothing new for two weeks? Anyone may ask, and then take it over.

The first one to open the pull request has the chapter. Nobody has to keep a list: GitHub reads how far every film is from its files on every branch ([TRACKING.md](TRACKING.md)).

## 5. Many films at once

This is how we make them in numbers. Writing and building need no key, so any number of AI sessions in the cloud can do them side by side. Buying needs the key, so **one person** does it, for all films.

Give each session its instructions with one line: [SCRIPT.md](SCRIPT.md) for part 1, [BUILD.md](BUILD.md) for part 3.

| Part | Who | What | Ends with a push to `film/<name>` of |
|---|---|---|---|
| **1. Write** | One cloud session per film | `new`, read the chapter, `brief.md`, `script.txt`, `pictures.json`. `script` and `pictures --dry` must pass. `time <name> --draft` gives a first length | the brief, script, `film.json`, `pictures.json` |
| **Stop** | A person | Reads the script and the picture list, and says yes | |
| **2. Buy** | The one person with the key | `pictures`, look at the sheets, `cut`, `grid`; `voice`, `time`, and again until `time` ends without a ✗; listen; `music` | `public/art/`, `data/` |
| **3. Build** | The same cloud session | `git pull`, then `cast.tsx`, `scenes.tsx`, `sounds.json`. `check`, `look`, fix, again | the scenes and the list of sounds |
| **4. Finish** | The person with the key | `git pull`, `mix`, `listen`, watch it with sound, `render` | `public/audio/mix.m4a` |

What to know about it:

- **`work/` stays with the person who bought.** It is not in git, and it holds the sheets, recordings and music. That is why the sound is mixed there, in part 4, and not in the cloud session. Keep a copy of it until the film is finished.
- The session sees when each word is spoken (`data/timing.json`), but it hears nothing. It also cannot say how the film moves. Part 4 is where a person finds out: plan for a round of corrections, sent back to the same session.
- Use **the same session** for parts 1 and 3. It knows the story and what each picture is for.
- If the script changes after part 2, only the changed lines are bought again, but the times move. The buyer runs `voice`, `time` and pushes `data/` before the session goes on.
- A cloud session gets no key. It needs Node, ffmpeg and uv, and a Chrome for `look`: Remotion fetches one if the session may use the internet, otherwise `CHROME=/path/to/chrome`. `check` works without one.
- One session, one film, one branch. It keeps its copy small with `only <name>`. On one computer, two or three sessions at once are plenty.
- Buying in a row is fine; render two at a time at most.

**Handing over a half-made film** to another buyer: give them the `work/` folder too. Without it they pay again.

## 6. Branches and pull requests

- One film, one branch, one pull request. It touches only `films/<film>/`. Changes to the kit go into their own pull request.
- **Commit:** the brief, script, `film.json`, `pictures.json`, `cast.tsx`, `scenes.tsx`, `sounds.json`, `data/`, `public/art/`, and when the film is finished `public/audio/mix.m4a` (4 to 8 MB). Without the sound file nobody else can render the film.
- **Never commit:** `.env`, `work/`, `out/`, the finished video, NCERT pages or text, names, addresses, or anything private. The repository is public.
- `done <film>`, last and after approval, writes into the film's own `film.json` that it is finished, commits the folder and pushes the branch. GitHub then marks the video as made for everybody, also before the pull request is merged.
- Finished films also exist on branches that are not merged yet: `git branch -r | grep film/`. On `main` some of those folders have only a script and a placeholder scene. Look at the branch before you think a film is unfinished.
- In the pull request write: the card (`card <film>`), the cost, what you watched and heard, what you did not, and who approved the script and the facts.

## 7. When is a film done?

- [ ] `script`, `check` and `npm test` pass, and every `?` has been thought about
- [ ] Somebody who did not write it approved the script **before** anything was bought
- [ ] Every claim has its own row in the facts table, with a source that was opened
- [ ] No line, passage or picture from a textbook
- [ ] Every sentence of the script is spoken: `time` ended without a ✗
- [ ] The first five seconds stop you, and the last line means more than the first
- [ ] Bright: `look` prints 150 or more (about 8 films in 10; the others are dark for a reason)
- [ ] The same person and the same things look the same in every scene; no picture is "hardly used"
- [ ] Watched from start to end **with sound**, twice, once on a phone
- [ ] 4K, with sound to the very end, and the length that `time` printed
- [ ] A subject teacher has seen it
- [ ] `card <film>` has nothing missing
- [ ] Where it is published, it says that the voice is AI-generated

## 8. The library card

```bash
npm run film -- card torch-chain          # to read, then as JSON
npm run --silent film -- card torch-chain --json > card.json
```

It gives title, class, subject, book, chapter, topic, concept, the common mistake the film fixes, tags, and a bucket name such as `ncert-class-8-science`: one bucket for each class and subject. Put these fields into whatever library you keep the videos in, and a search for a class, a chapter or an exam word finds the film. It is free and comes from `film.json`, `brief.md` and the syllabus, so fix it there, not in the library.

## 9. Common faults and what to do

| What you see | Why, and what helps |
|---|---|
| The film is correct and boring | The script. Nobody wants anything in it. Go back to step 3; no picture will save it |
| `Skipped ...: it could pass this film's budget` | Look at `data/spend.json`. Ask before you raise `"budget"` |
| `cut` finds the wrong number of items | Two figures touch. See `work/check/parts.jpg`, then `pictures <film> --redo <sheet>` |
| Clothes or faces change between poses | They were on two sheets, or `about` was vague. One sheet, exact clothes |
| `✗ line 16: not heard: "..."` | The narrator skipped a sentence. Run the command it prints, then `time`, until nothing is missing. Only then go on: [VOICES.md](VOICES.md#when-the-narrator-leaves-something-out) |
| A line is misread | `voice <film> --redo <line>`, then `time` and `mix` again. Still wrong? Change the word |
| `Line 4 does not say "..."` | The script changed after the scenes were written. Fix the word in `wd(...)` |
| `script.txt has changed since the time step` | `voice`, then `time`. Only the changed lines are paid for |
| A sign shows as a box or in another font | `check` names it. See "Lettering" in [SCENES.md](SCENES.md#lettering) |
| Too dark, although it says bright | Night skies and dark sheets laid over the picture. See "Bright films" in SCENES.md |
| The music stops or repeats | Read what `mix` printed, listen at that second. `music <film> --redo` costs 10 cents |
| `Less than 700 MB of disk space is left`, or `... could not be written` | `tidy <film>`, `only <film>`, move finished films away. Then run the same step again: what was paid for is still in `work/` |
| `2 cloud jobs are running already` | It waits by itself. Do not go round it: three uploads at once failed |
| `Too many functions` or a limit from AWS | Update the kit; ask AWS for a higher limit on functions running at once |
| The download of a cloud render stops | `fetch <film> <render>`: it is not paid for twice |
| One scene is wrong in the finished film | `patch <film> 24-32` (even seconds, needs the cloud) |
| `This copy has no sound file` | The maker did not commit `public/audio/mix.m4a`. Ask for it |
| The computer slows to a crawl | One heavy step at a time (render, `look`, tests) on a machine with 8 GB |

## 10. What nobody has proven yet

Be careful with these, and write here what you find out.

- **Four minutes in 4K through the cloud.** The parts of the pipeline were tried at 4 minutes with a computer voice and made-up music. The longest real film is 3:45, and it was not 4K. Take one all the way through before you start several.
- **Hindi and Sanskrit narration.** The letters on screen work; the voice was never recorded. See [VOICES.md](VOICES.md#hindi-and-sanskrit).
- **Most finished films were judged from still frames.** Their movement and sound may have faults that nobody has seen.
