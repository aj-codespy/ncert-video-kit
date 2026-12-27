# Building one film in a cloud session

Many films are built at the same time, one session each. The film's name is in your task; it is written `<name>` here.

**You are on the branch `film/<name>`**, made from the base branch `twenty-films`: the script, the voice timing, the pictures and the guides are there, not on `main`. The session can read the repository but probably cannot push to it. Do not spend time on that. Commit on your local branch as you go.

**Follow [BUILD.md](BUILD.md) exactly, from start to finish, without stopping to ask.** Read what it lists, above all `films/<name>/brief.md` with its "Notes for the builder" and "The fact check", and `films/torch-chain`, the approved standard. Look at every painted picture yourself before you plan the shots: they are what they are, and may differ a little from the plan in the brief. Write `cast.tsx`, `scenes.tsx` and `sounds.json`. Check, and look at the frames in two full review rounds.

**Timing.** `data/timing.json` says when each word is spoken. If it is not on the base branch yet, run `npm run film -- time <name> --draft` and start building: scenes are tied to words, never to seconds, so nothing changes when the real timing comes. Before each review round, take the newest one: `git fetch origin twenty-films && git checkout FETCH_HEAD -- films/<name>/data/timing.json` (an error means it is still not there; then try again later). Do not finish on a draft while the real one can still come: do the other work first, and if it is not there at the very end, say so in your report.

These films are about three minutes long and are meant to show the best this kit can do: a story a student laughs at and tells a friend about, in bright, premium, consistent pictures that never stand still. Because the film is long, keep surprising: no two scenes may use the same shot, layout or trick, and the idea must build from scene to scene. The shot plan in the brief is a starting point; improve it.

## What went wrong in earlier films

Look for these in your own frames, with `--full`:

- a label, card or badge on top of a face or another label, or cut off by the edge of the screen
- words too small to read on a phone: on screen, letters should be at least 40 px high
- a thick outline that closes up small letters: give small words no outline
- a person in front of a table who should be behind it, or behind it with their legs showing through
- a hand that does not touch what it holds; a sleeve or arm cut off in a straight line where something covers it
- a big empty area in a wide shot: move the camera closer
- a sum, count or graph on screen that disagrees with the voice
- the same pose for a whole line
- two faces on one head: most poses are painted without a face, but some came with painted brows, a mouth, closed eyes or a whole face. Look at each pose large, and draw only what is missing

## Rules

Buy nothing and use no keys. Touch only `films/<name>/`. Commit with the same author name and email as the last commit on the base branch (`git log -1 --format='%an <%ae>'`), with a one-line message and no trailer, co-author line or tool credit. No personal names or addresses in code or commits. Do not open a pull request.

## Done means

Every line of the script has a scene that meets "The bar" in BUILD.md; `npm run film -- check <name>` and the type check pass; you have looked at a frame for at least every 1.5 seconds of the film in both rounds and fixed what you saw; everything is committed.

## Handing over

Try `git push -u origin film/<name>` once. If it is refused, print the finished files, so that they can be collected from the session:

```bash
F=films/<name>; tar cz $F/cast.tsx $F/scenes.tsx $F/sounds.json | base64 -w0 > /tmp/film.b64; sha256sum $F/cast.tsx $F/scenes.tsx $F/sounds.json; wc -c /tmp/film.b64
```

Then one separate Bash call for each piece of 20000 characters, strictly one after another (never in parallel), in order, with nothing else in the output: `head -c 20000 /tmp/film.b64`, `tail -c +20001 /tmp/film.b64 | head -c 20000`, and so on until the end.

Do this once when about half of the scenes are finished too, so that nothing is lost if the session ends early.

Finish with a short report: what you checked, and what you are still not happy with.
