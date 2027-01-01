# What is made, what is going on, what is left

Class → subject → book → chapter → **video** → **concept**. Every chapter in the syllabus tree is split into the videos that would teach it, and every video into its concepts.

```bash
npm run film -- track
```

counts all twelve classes. `track class 9` counts its subjects, and `track class 9 science` lists every video and concept. Words work too: `track photosynthesis`.

```bash
npm run film -- next class 9 science
```

shows what to make next, the most wanted first. Without a class it takes Classes 7 to 12 and mixes the subjects. Start one with the id it prints, and the title, concepts and common mistake are filled in for you:

```bash
npm run film -- new 9-iemh1-02-v3 taxi-line
```

To look through everything in the browser, with search and filters:

```bash
npm run film -- track --page tracker.html
```

## The files

| File | What is in it | Who writes it |
|---|---|---|
| `syllabus/map/class-XX.json` | the plan: videos and concepts of every chapter | people; `track --refresh` adds a place for a new film |
| `syllabus/films.json` | every film, its chapter and how far it is | `track --refresh` and `done` |
| `syllabus/concepts.csv` | one row for each concept, for a spreadsheet | the same |
| `syllabus/videos.csv` | one row for each video | the same |

A video: `id` (`9-iemh1-02-v3`: chapter, then the video), `title`, `priority` (1 High, 2 Medium, 3 Low), `rank` (only on a High video with no film when it was picked: its place in the order to make, one order for Classes 7 to 12 and one for Classes 1 to 6), `films`, `concepts`. A concept: `id` (`9-iemh1-02-c06`), `name`, `learn` (what the student can do after it), `mistake` (left out when there is no common one), `topics` (the numbers of NCERT's topics it covers), `keywords`. **Ids never change and are never used again**: films and lists point to them. Delete a video and its number stays empty.

`basis` says where a chapter's plan comes from: `topics` NCERT's section list, `read` the chapter was opened, `known` general knowledge of it, `title` the title only. The plan was written with AI and no teacher has gone through it. It tells you what to look for, not what is true: read the chapter before you write a script, and correct the plan where it is wrong.

## How far is a film?

Nobody sets a status by hand. `track --refresh` looks at the files of each film on `main` and on every branch this copy knows, and keeps the best:

| Stage | Means | Counted as |
|---|---|---|
| Made | `done` was run, or it is in your library list | made |
| Built, not finished | its own scenes and its pictures are there | in progress |
| Being built | its pictures are there | in progress |
| Script ready | its own script is there | in progress |
| Started | the folder exists | in progress |
| To make | no film yet | to make |

```bash
git fetch && npm run film -- track --refresh
```

Commit what it changes. If you keep finished videos in a library, save its list as JSON, `[{"film", "title", "chapterId", "topic", "length"}]`, and add `--library that-file.json`: those films count as made.

A film that fits no planned video gets a new one in its chapter, and the command tells you to describe its concept. Two films on one video are fine. To move a film, change `films` in the map.

## Tags

`card my-film` gives the tags for a video library, at most 20. Every video has `ncert`, `class-9`, its subject, `chapter-2`, the chapter's name, the school stage and the book, and then the words of its concepts. So one search for a class, a chapter or an exam word finds it. The two lists have the same tags for videos that are still to be made.
