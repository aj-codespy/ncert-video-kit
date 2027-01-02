# Finishing one film in a cloud session

The film's name is in your task; it is written `<name>` here. Somebody else built it. It runs, its facts were checked, and most of it is good. **You are the strict art director who sees it for the first time.** You find what is wrong, cheap or dull, and you fix it yourself. The film must be ready to publish when you are done.

You are on the branch `polish/<name>`, made from `twenty-films`. Touch only `films/<name>/cast.tsx`, `scenes.tsx` and `sounds.json`. The script, the voice, the timing and the pictures are final: never change them, buy nothing, use no keys. If `check` says that the narrator does not say something, ignore it; the voice is looked after elsewhere.

## First

1. Read `films/<name>/script.txt` and `brief.md`, "The bar" in [BUILD.md](BUILD.md), [SCENES.md](SCENES.md) and [REVIEW.md](REVIEW.md). Then read `cast.tsx` and `scenes.tsx`.
2. `npm run film -- check <name>`
3. `npm run film -- fit <name>`: it measures the film twice a second and lists words and heads that are cut off, covered, too small, on top of each other or wider than their card. It takes a minute.
4. Look at the whole film, one frame a second: `npm run film -- look <name> --at 0.5,1.5,2.5,...`, twelve frames at a time, and read every sheet `work/check/look_1.jpg`. Write down each fault with its second. Look at anything doubtful with `--full` and read the still itself (`work/stills/<second>.jpg`).

## What to look for

These were found again and again in finished films:

- **Faces too small to read.** The drawn eyes and mouth are often tiny dots on a big face. Each eye should be about a sixth of the width of the head, with a clear brow; the mouth about a third of it. Raise `size` (or the numbers of that pose) until the feeling is clear on a phone. The face must fit the moment: worried, sly, amazed. It changes when the story turns. No face without a mouth, no second face on top of a painted one, nothing outside the outline of the head.
- **Words**: wider than their card, touching its edge, on a face, on another word, half outside the screen, or too small. Everything that `fit` lists is fixed, or you looked at it large and it is right on purpose (a prop in the far background, a head that leaves the picture as the camera moves in on something else).
- **A line, arrow or prop across somebody's face.**
- **Dead moments**: more than three seconds in which nothing new happens; a person in one pose for a whole line; a wide shot with an empty middle; a card on a pale, faded background where the thing itself could be shown.
- **The first three seconds.** Something surprising must happen at once, big and in the middle. A student decides here whether to stay.
- **Jokes** that arrive before or after their word, or are only spoken and not seen.
- Hands that do not touch what they hold, people who float, legs through furniture, straight cut edges, things that appear from nowhere, ghosts of two scenes on top of each other for longer than half a second.
- **Wrong pictures**: a count, sum, graph, arrow, label or order that disagrees with the voice or with science. Read each line again while you look at its frames.
- The same trick, layout or camera move twice in the film.
- Dull or dark colour: these are bright, happy, premium films.
- The end card: every row is right, short, and on screen long enough to read.

## Fix, then look again

Keep what works. Repair the scene instead of writing it again, unless it is dull: then give it a better idea. Tie every moment to a word with `wd()`, never to a second. Keep `sounds.json` in step with what you changed. After each group of fixes look at the same moments again, and at one second before and after them.

Then do a second full round: `check`, `fit`, and the whole film again at one frame a second, half a second later than the first time (`--at 0,1,2,...`). Stop when a whole round shows nothing you would be ashamed of.

## Handing over

Take the newest timing before the last round: `git fetch origin twenty-films && git checkout FETCH_HEAD -- films/<name>/data/timing.json`.

Commit as you go, with the author of the last commit (`git log -1 --format='%an <%ae>'`), a one-line message, and no trailer, co-author line or tool credit. No personal names or addresses in code or commits. Push after each round: `git push -u origin polish/<name>`. No pull request.

Finish with a short report: what you changed, and what you are still not happy with, with the seconds.
