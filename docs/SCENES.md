# Scenes

`scenes.tsx` exports `SCENES`, one per line of the script. A scene is a drawing (SVG, 1920 × 1080) that depends only on `t`, the time in seconds since the film began.

```tsx
const S1: React.FC<{t: number}> = ({t}) => {
  const hit = wd(1, 'straight');                    // the moment line 1 says "straight"
  return (
    <g>
      <Wide id="room" />
      <Kid t={t} id="girl" x={900} y={980} gh={640} mood={t > hit ? 'shock' : 'calm'} lx={0.6} />
      <Label t={t} a={hit} b={LE(1)} x={1300} y={300} c="#e0562f">STRAIGHT</Label>
    </g>
  );
};

export const SCENES: Scene[] = [{C: S0}, {C: S1, from: ['#ffd23a', 960, 600]}];
```

`from` is the colour and centre of the circle that opens into the scene; put it on whatever the viewer is looking at. Or use `k: 'zoom'`, `'dis'` (dissolve) or `'cut'`.

## The parts

| | |
|---|---|
| `wd(line, word, n)` | When a word is spoken. `n` = 2 for the second time that line says it |
| `L(i)`, `LE(i)` | When line `i` starts and ends |
| `pr(t, a, b, ease)` | 0 to 1 between two moments. `eo` arrives, `ei` leaves, `eio` moves, `back` pops |
| `kf(t, [[time, value], ...])` | A value that travels through several points |
| `mix(a, b, p)`, `cl(x)`, `sn(t, period)`, `rnd(n)` | Blend, clamp to 0–1, sway, fixed "random" |
| `Pic`, `Wide` | A cut-out; a background |
| `Cam` | Zoom and pan around a point |
| `Label`, `Tag`, `Num`, `Txt`, `Arrow`, `Cross`, `Inset`, `Recap` | Words and signs on screen |
| `Bg`, `Stars`, `Glow`, `Rays`, `Poof`, `Confetti`, `Streaks`, `Sparks` | Atmosphere |
| `Face`, `Eye`, `Grin`, `Laugh`, `Worry`, `Gritted`, `sweat` | Faces for anything: a Sun, a drop, a nail |
| `makePeople` | Turns the people sheet into actors with faces, shadows and exact hand positions |
| `INDIA`, `LANKA`, `ASIA`, `RIVERS`, `mapXY`, `PIECES` | True map outlines on one grid; `mapXY(lon, lat)` finds any town. Never draw a country from memory |

To place faces, run `grid`, open `heads.jpg` and read off `[x, y, gap]`: the point between the eyes, and half the distance between them. See `films/light-corner/cast.tsx`.

## Places with depth, and a camera that travels

A person standing in front of a flat colour looks cheap. Every scene happens **somewhere**, and the camera moves through it. `films/torch-chain` is the film to learn from: read its `scenes.tsx` and `cast.tsx` before writing your own.

```tsx
const v = fly(t, [[L(2), 960, 540, 1], [wd(2, 'wire'), 1200, 600, 1.6], [LE(2), 1200, 600, 1.7]]); // time, x, y, zoom
<Place id="street" v={v} d={0.4} />            {/* the painting, far away: moves less */}
<Layer v={v} d={0.7}>...</Layer>               {/* things behind the action */}
<Layer v={v}>...</Layer>                       {/* the action */}
<Layer v={v} d={1.4}>...</Layer>               {/* big soft shapes in front */}
```

| | |
|---|---|
| `fly`, `knock` | A camera path that never quite stops; a shake when something lands |
| `Place`, `Roll` | A painted place; one that rolls past for ever (walking, riding, following something) |
| `Lit` | Light that reveals a place (needs `"lit": true` in pictures.json) |
| `Layer`, `proj` | Things at a depth; where a point of the world is on the screen |
| `held` | The camera as a `Place` really uses it: held back where the painting ends. A label for something inside a `Place` goes to `proj(held(v), x, y)`, or it slides away from the thing it names |
| `Motes`, `Shimmer`, `Clouds`, `Rain` | Air, water, sky and weather that are always moving |
| `Pop`, `Point` | Big words that jump in; a small sign with a pointer |

## The bar

These are the things people notice when a film feels like low effort:

- **Something real happens in every scene**: a journey, a chase, a build, a crash, a transformation. A label next to a standing person is not a scene.
- **The concept itself moves.** If the line is about pressure, we see things pushing, not the word "pressure".
- **At least two shots per scene.** Change the place, the distance or the angle about every 4 to 6 seconds. Dive into things, pull back to show how big it is, follow a character through a door.
- **Painted places only.** A plain colour or an empty gradient fills the screen for at most a second, as a flash.
- **Things drawn in code match the paintings**: dark outline, light from one side (gradients), a shadow on the ground, a face if it can have one. No bare circles and rectangles.
- **People act**: they walk in, jump, lean, point, react, and swap poses on the spoken word. Nobody just stands.
- **Everything has weight**: get ready, move fast, overshoot, settle. Impacts shake the camera and raise dust.
- **One joke per scene** that you would get with the sound off.
- **One thing to look at.** Lots of life in the background, one clear star in front. After the important moment, hold for a second so that it can be read.
- **Transitions carry over**: dive into the drop, and we are inside it. No scene starts from an empty screen.

## Bright films

`"look": "bright"` in `film.json` (and on the place sheets in `pictures.json`) means a sunny film. It is the default, and about 8 films in 10 should be bright. `look` prints the brightness: the whole film must average **150 or more** of 255, and no more than one short scene may be darker than 110.

- Daylight, open sky, white and pastel walls, clear saturated colour. Shade is blue or lilac, never black or brown.
- Do not lay dark sheets, dark vignettes or night skies over the picture to make something stand out. Use a white glow, a pale burst, a soft blur of the background, or size.
- Dark navy is for outlines and lettering, not for areas. Big words: strong colour with a white edge, or navy on a white card.
- The inside of a cell, a wire or a cloud is a glowing pastel world, not a cave. Space is a clear bright blue with pale stars.
- Homes, schools, shops and clothes are modern, elegant and well kept; people are neat, stylish and at ease.

## Use every picture to the full

The sheets are the only thing a film pays for, so work them hard. `check` lists how long each picture is on screen and in how many scenes.

- Every pose and every place gets a real moment of at least three seconds. Most places should serve two or more scenes.
- One painting is many shots: wide, a slow push into a corner of it, a pan along it, a low close-up, out of focus behind a close-up (`_blur`), lit up (`_lit`). Never the same framing twice.
- Put things **into** the painting: characters stand behind its table, water runs along its floor, a drawn door opens in its wall. A picture that is only wallpaper is wasted.
- One person has many poses: swap them on spoken words, flip them, lean and squash them, crop to a big close-up for a reaction.
- When something is finished, let it stay and matter later: the glass from scene 2 is still on the table in scene 9.

## Long films

A film of three or four minutes is not a short one stretched. Twenty scenes have room for repetition, and repetition is what makes people leave.

- **Plan it as three or four short films that hand something over.** Each concept gets its own place, its own colour and its own kind of movement; the main person and one object go through all of them.
- **Change the rhythm.** After a fast scene, a quiet one. One silent second before the turn.
- **Never the same framing twice.** Write down the shot for every scene before you build, and look at the list: wide, close, from above, following, inside.
- **Bring things back.** What went wrong in minute one is still lying there in minute three.
- **Recap at most five lines**, one for each concept and one for the exam.

## Lettering

The kit carries its own fonts, so a film looks the same on every computer and in the cloud: Montserrat for English letters, digits and common signs, and Noto Sans for Devanagari (with its conjuncts), ₹ and Sanskrit in Latin letters (saṃskṛtam). Always write `fontFamily={fontFamily}` with the one from `@kit`, or use `Txt`, `Label` and `Pop`: a font name typed by hand loses the Devanagari.

They do **not** have → and ←, √, π, ≤, ≥, ≠, ∞, or raised digits above ³. `check` names any of these that your scenes use. Draw them instead: an arrow with `Arrow`, a small number raised by hand for an exponent, a root sign as a path. `Label` guesses its width from the number of letters, so look at the frame when the word is in Devanagari.

## 4K

Films are rendered at 3840x2160. Scenes are still written for a 1920x1080 screen; everything drawn in code and all lettering comes out sharp by itself. Keep a painted place below a zoom of 1.6 and a person below their own pixels, and never turn drawn things into bitmaps.

## What makes a scene good

- **Show the sentence, do not decorate it.** With the sound off, the idea should still come across.
- **One thing to look at.** If two things move, the student misses both.
- **The picture lands on the word**, not before it and not a second later.
- **Then hold.** Leave at least a second of calm after anything that has to be read.
- **Physics is real.** Rays leave from the lamp and end at the eye; shadows fall away from the light; the bigger number is drawn bigger. Work positions out with arithmetic instead of guessing.
- **Give the idea a character.** Light, a drop, a nail: a face with two moods is enough.
- **Things persist.** Let an object from one scene carry into the next instead of starting from an empty screen.
- **Few words.** A label is one to three words. Never print the narration.
- **Nothing within 60 px of the edge**, and nothing important under a label.
- **The last screen** repeats what to remember in three to five short lines (`Recap`).
