# What is made, what is going on, what is left

**The live tracker, the same for everybody: https://aj-codespy.github.io/ncert-video-kit/**

GitHub keeps it up to date (`.github/workflows/tracker.yml`). Nobody marks anything by hand:

| You do | The tracker shows |
|---|---|
| `npm run film -- share my-film` after `new`, and whenever you like | in progress: somebody is on it |
| any push to a film's branch | how far the film is |
| `npm run film -- done my-film`, after the film is approved | made |
| file the film in the team's video library with its [card](HANDOFF.md#8-the-library-card) | made, when the library is connected (below) |

A push counts within a few minutes, the library is looked at about every 15 minutes. An open page loads the new version by itself. Your own copy of the lists is as new as your last `git pull`.

Only branches of this repository count, so everybody in the team needs write access to it (Settings, Collaborators). A film in somebody's fork counts once its pull request is merged.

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
| `syllabus/map/class-XX.json` | the plan: videos and concepts of every chapter | people; GitHub adds a place for a new film |
| `syllabus/films.json` | every film, its chapter and how far it is | GitHub |
| `syllabus/concepts.csv` | one row for each concept, for a spreadsheet | the same |
| `syllabus/videos.csv` | one row for each video | the same |

A video: `id` (`9-iemh1-02-v3`: chapter, then the video), `title`, `priority` (1 High, 2 Medium, 3 Low), `rank` (only on a High video with no film when it was picked: its place in the order to make, one order for Classes 7 to 12 and one for Classes 1 to 6), `films`, `concepts`. A concept: `id` (`9-iemh1-02-c06`), `name`, `learn` (what the student can do after it), `mistake` (left out when there is no common one), `topics` (the numbers of NCERT's topics it covers), `keywords`. **Ids never change and are never used again**: films and lists point to them. Delete a video and its number stays empty.

`basis` says where a chapter's plan comes from: `topics` NCERT's section list, `read` the chapter was opened, `known` general knowledge of it, `title` the title only. The plan was written with AI and no teacher has gone through it. It tells you what to look for, not what is true: read the chapter before you write a script, and correct the plan where it is wrong.

## Connect the video library

Films that were never pushed here, only filed in the library, count too when three secrets are set (Settings, Secrets and variables, Actions): `LIBRARY_API`, `LIBRARY_USER` and `LIBRARY_PASSWORD`. Use an account made only for this, not a person's own. Without them only the branches count.

A library film counts when it has the tag `ncert` and its card: the description starts `NCERT Class 6 Social Science · <book> · Chapter 13: <chapter>. Topic: ... Concept: ...`, or the tags hold the class, chapter number and subject. The planned video's id as a tag (`6-fees1-13-v1`, `card` adds it) makes the match exact. Otherwise it goes to the planned video of that chapter with the most words in common, and to a new one when none is clearly the nearest: look at those now and then. Nothing about the library is written here except title, chapter, topic and length.

## How far is a film?

`track --refresh` looks at the files of each film on `main` and on every branch this copy knows, and keeps the best:

| Stage | Means | Counted as |
|---|---|---|
| Made | `done` was run on any branch, or it is in the library | made |
| Built, not finished | its own scenes and its pictures are there | in progress |
| Being built | its pictures are there | in progress |
| Script ready | its own script is there | in progress |
| Started | the folder exists | in progress |
| To make | no film yet | to make |

GitHub runs it. To try it here: `git fetch && npm run film -- track --refresh`, and do not commit what it changes in `syllabus/`. Made stays made: to take it back, change `stage` in `syllabus/films.json` on `main` and remove `done` from the film's `film.json`.

If you keep finished videos in a library, save its list as JSON, `[{"film", "title", "chapterId", "topic", "length"}]`, and add `--library that-file.json`: those films count as made.

A film that fits no planned video gets a new one in its chapter, and the command tells you to describe its concept. Two films on one video are fine. To move a film, change `films` in the map.

## Tags

`card my-film` gives the tags for a video library, at most 20. Every video has `ncert`, `class-9`, its subject, `chapter-2`, the chapter's name, the school stage and the book, and then the words of its concepts. So one search for a class, a chapter or an exam word finds it. The two lists have the same tags for videos that are still to be made.
