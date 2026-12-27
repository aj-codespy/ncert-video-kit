# Building the scenes of one film in its own session

Several films can be built at the same time, one session each. The script, voice timing, pictures and music are already made. What is left is the film itself: `films/<name>/cast.tsx`, `scenes.tsx` and `sounds.json`.

**Touch only `films/<name>/`.** Do not change the kit, the script, `film.json`, `pictures.json`, `data/` or another film. Buy nothing: no `pictures`, `voice`, `music`, `render` or `--cloud`. No keys are needed.

## The bar

A film that is only a person and a label in front of a background is thrown away, however correct it is. `films/torch-chain` is the standard. Aim to beat it.

- **Every line has at least two shots**, in the painted places, with a camera that travels for a reason and the idea itself in motion. Something new to see every second and a half.
- **People are always the painted poses**, never drawn in code. Several poses per line, changed on a word, with small life in between: breath, sway, blink. People sheets are 4K, so a pose can be 2000 px tall: set `size` in `makePeople` so that the drawn eyes suit that head, and look at every face with `--full`.
- **Everything else in code sits well in the paintings**: outline, gradients, light from one side, a shadow on the ground. No bare circles or rectangles.
- **Light is bright, warm and saturated**: glints, light shafts, drifting dust, soft shadows.
- **The film may be rendered in 4K**: keep drawn lines and words as vectors, and avoid huge full-frame blur filters, which are slow.
- **Words on screen are few, large and short.** Never over a face, never the narration again.
- **The last picture stays alive and beautiful** through the ending seconds after the voice stops.

## Get ready

```bash
npm ci
pip install -r requirements.txt    # or have uv installed
npm run film -- grid <name>        # writes work/check/heads.jpg and place_*.jpg with rulers on them
```

`look` needs a Chrome. If it cannot download one, find one that is already there (`find / -name 'headless_shell' -o -name 'chrome-headless-shell' 2>/dev/null`) and put `CHROME=/that/path` in front of the command.

## Read, in this order

1. `films/<name>/brief.md` (above all "Notes for the builder"), `script.txt` and `data/timing.json`
2. `docs/SCENES.md`, all of it. "The bar" is what the film will be judged on
3. `films/torch-chain/cast.tsx` and `scenes.tsx`: the standard to match or beat. Reuse its ways of working (shaded materials, characters with hands and moods, camera paths, dives, crowds). Do not copy its pictures
4. `src/kit/index.ts` and the files it names
5. Every picture: `work/check/heads.jpg`, all the `place_*.jpg`, and `public/art/`

## Build

1. Write down your shots first: for each line, two or three shots, what moves, which word starts it, and the joke. The plan in `brief.md` is only a starting point.
2. `cast.tsx`: the faces (read `[x, y, gap]` from `heads.jpg`), then the hero characters and props of this film, drawn in code with gradients, outlines, shadows and moods. Spend real effort here: these are what people remember.
3. `scenes.tsx`: one scene per line. After every two or three scenes run `npm run film -- check <name>` and `look <name> --at 3,5.5,8` and **open the pictures**. Fix what you see before you go on.
4. `sounds.json`: about four to six sounds per line, each on a spoken word (format in `docs/VOICES.md`; `films/torch-chain/sounds.json` is an example).
5. Types: `sed "s#films/torch-chain#films/<name>#g" tsconfig.json > tsconfig.tmp.json && npx tsc -p tsconfig.tmp.json; rm tsconfig.tmp.json`

## Review as a hard-to-please student

Look at a frame at least every second and a half of the whole film (`look <name> --at ...`, about twelve frames at a time), and at doubtful ones with `--full`. Go through `docs/REVIEW.md`. Look above all for: a face that is off the head or upside down, hands that miss what they hold, feet that float, labels on top of each other or cut off, things that pop in from nowhere, an empty or plain screen, wrong science, a frame that would bore you. Fix, then look again at the same moments. Do two full rounds.

The stills do not show movement or sound. Play the film as well (`preview <name>`), or say in your report that you could not.

If `film.json` says `"look": "bright"`, read "Bright films" in `docs/SCENES.md` first and keep the brightness that `look` prints at 150 or more.

`check` ends with the time each picture is on screen. None may be marked "hardly used".

## Hand over

Commit only `films/<name>/` (`work/` and `out/` are ignored) on your own branch and push it. A commit message says what the film is, in one line. No names, addresses or tool credits in commits, code or pull requests. Finish with a short report: the branch, what you checked, and what you are still not happy with.
