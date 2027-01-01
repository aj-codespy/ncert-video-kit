# NCERT video kit

Turn an NCERT chapter into a two-to-four-minute animated lesson that a student would choose to watch: one good story, one to four linked concepts. A two-minute film costs about **90 cents**, a four-minute one about **$1.30**.

**New films are being made for Classes 7 to 12, in every subject.** The syllabus tree covers Classes 1 to 12.

**[The live tracker](https://aj-codespy.github.io/ncert-video-kit/)** shows every planned video: made, in progress, still to make, and what to make first. It updates itself.

**Going to make some? Start with [docs/HANDOFF.md](docs/HANDOFF.md):** set-up, costs, who approves what, how to claim a chapter, and when a film is done.

![Frames from the example film](docs/example.jpg)

Inside:

- **The syllabus tree.** 169 NCERT books, 1,684 chapters and 3,648 topics, each with an id you can start a film from. [Browse it](syllabus/README.md).
- **The map.** Every chapter split into the videos that would teach it, and every video into concepts with the common mistake, search words and tags. It shows what is made, in progress and still to make: `npm run film -- track`. As lists for a spreadsheet: [concepts.csv](syllabus/concepts.csv) and [videos.csv](syllabus/videos.csv). [How tracking works](docs/TRACKING.md).
- **The pipeline.** Script check, picture sheets, clean cut-outs, narration, word timing, music, sound effects, 4K rendering, and a library card for each finished film.
- **Six narrators.** American, British and Indian, each as a man and a woman. [Hear them](docs/VOICES.md). You can also use your own voice.
- **The rules for a good one.** How to find the idea, turn it into a story, write the script and judge the result: [docs/CONCEPT.md](docs/CONCEPT.md).
- **Films to learn from:**

| Film | Look at it for |
|---|---|
| `films/torch-chain` | The standard for scenes: painted places, a travelling camera, the idea itself in motion |
| `slow-winner`, `spoon-flip`, `warm-cola` | The bright look that new films have. Each is on its own branch, e.g. `git checkout origin/film/warm-cola` |
| `films/light-corner` | The longest one so far, 3:45, with several linked concepts |
| `films/moon-demo` | A 40-second one drawn only in code: runs without keys or money |

`npm run film -- taken` lists every film there is, also on other branches.

## How a film gets made

Commands do the mechanical work. The idea, the script and the scenes are written by you together with an AI coding assistant such as Claude Code. Open this folder in it and say:

> Make a three-minute film for Class 9 Science. Show me three ideas from chapters that nobody has filmed yet.

It will read [AGENTS.md](AGENTS.md), show you the idea and the script first, and ask before it spends anything.

## Set up

You need [Node 20+](https://nodejs.org), [ffmpeg](https://ffmpeg.org/download.html) and [uv](https://docs.astral.sh/uv/getting-started/installation/).

```bash
git clone https://github.com/aj-codespy/ncert-video-kit
```

```bash
cd ncert-video-kit && npm install
```

Try the free demo (no keys needed):

```bash
npm run film -- preview moon-demo
```

To make your own films, copy `.env.example` to `.env` and add an [OpenRouter](https://openrouter.ai/keys) key. Pictures, voice and music all use it.

## The steps

| Step | Command | Cost |
|---|---|--:|
| Find a chapter | `npm run film -- find class 9 motion`, and `taken` for the ones already filmed | free |
| See what is still to make | `npm run film -- next class 9 science` | free |
| Start the film | `npm run film -- new 7-gecu1-07 cold-metal`, or a video id from `next` to begin with its title and concepts filled in | free |
| Write `brief.md`, then `script.txt` | `npm run film -- script cold-metal` checks it | free |
| Choose a voice | `npm run film -- voices cold-metal` | $0.10 |
| Make the 1 to 3 picture sheets | `npm run film -- pictures cold-metal` | $0.14 each |
| Cut them out | `npm run film -- cut cold-metal` | free |
| Record the narration | `npm run film -- voice cold-metal` | $0.17–0.36 |
| Time every word | `npm run film -- time cold-metal` | free |
| Build one scene per line in `scenes.tsx` | `npm run film -- check cold-metal` | free |
| Music, then the mix | `npm run film -- music cold-metal`, then `mix` | $0.10 |
| Look at real frames | `npm run film -- look cold-metal` | free |
| Render | `npm run film -- render cold-metal` | free, or $0.20–0.45 with `--cloud` |
| Its library card: class, subject, chapter, concept, tags, bucket | `npm run film -- card cold-metal` | free |

Lost? `npm run film -- status cold-metal` says what is done and what comes next. Every film has a hard spending limit, `"budget"` in its `film.json`: $1 unless the person who pays agrees to more.

Films are 4K, and a laptop needs a long time for one. `--cloud` renders on your own AWS account, two films at a time at most: [docs/CLOUD.md](docs/CLOUD.md).

## Before you publish a film

- Have a subject teacher watch it. AI can state a wrong fact with great confidence.
- Say that the voice is AI-generated, if it is. The voice provider requires it.
- Check the current terms of the picture, voice and music services for your kind of use.

## Licences

The code is [MIT](LICENSE). It runs on [Remotion](https://www.remotion.dev/docs/license), which is free for individuals and small companies; larger companies need its paid licence.

The syllabus files hold only book, chapter and topic names, with links to the official books at [ncert.nic.in](https://ncert.nic.in/textbook.php). This project is not connected with or endorsed by NCERT.
