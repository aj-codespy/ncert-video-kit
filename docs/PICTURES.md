# Pictures: one to three sheets

Pictures are bought by the sheet, so many things go on each one, and the kit cuts them apart. A sheet of five people costs the same as a picture of one, and everyone on it is drawn in the same style and at the same scale.

- **Sheet 1, people:** every pose of every person. The same person must never be split over two sheets.
- **Sheet 2, places:** four backgrounds in one 4K picture.
- **Sheet 3, props:** only things too detailed to draw in code.

Draw in code whatever is geometric or has to move or change: arrows, rays, molecules, labels, the Sun, graphs, liquids, simple characters. It is free, sharp at any size, and it can act.

**A sheet costs about 14 cents at 4K. Three is the limit for a film of any length**, because a film gets better when it uses its pictures harder, not when it has more of them.

## Three sheets for a four-minute film

Twenty scenes and more have to live on one people sheet and two place sheets. That is enough if you plan it:

- **People:** 8 poses in two rows (`"rows": 2`). Choose poses that work for several lines: one that walks, one that points, one that is shocked, one that gives up, one that wins.
- **Places:** 2 sheets of 4 = 8 places. Four are the real world of the story, four are the world of the idea (inside the wire, above the map, in the machine). Give two or three of them `"lit"` and one `"blur"`: those extra versions are free.
- **Everything else in code:** props, animals, crowds, vehicles, weather, the hero of the concept.
- Write a small table in the brief: every place with the lines it serves, every pose with its lines. In four minutes each place needs about 30 seconds on screen, in two or three scenes that do not look alike. `check` counts it afterwards.

## pictures.json

```json
{
 "palette": "clear sky blue, sunny yellow, fresh leaf green, coral, crisp white, navy for small accents",
 "look": "bright",
 "sheets": [
  {"name": "people", "kind": "people", "key": "green", "shadows": true, "peel": 0.6,
   "refs": ["kit/style/people.jpg"],
   "about": "The girl is the same Indian girl of about twelve in every pose, always wearing a golden-yellow blazer over a white top, navy trousers and white sneakers.",
   "items": [
    {"name": "girl", "draw": "the girl, standing straight, facing the viewer, arms relaxed a little away from her sides"},
    {"name": "wave", "draw": "the same girl, one arm raised straight up, the other relaxed"}]},
  {"name": "places", "kind": "places", "grid": "2x2", "items": [
    {"name": "room", "draw": "a modern living room on a sunny morning seen straight on, a wide EMPTY pale wall in the centre"},
    {"name": "sea", "draw": "..."}, {"name": "lab", "draw": "..."}, {"name": "street", "draw": "..."}]}
 ]}
```

| Field | Meaning |
|---|---|
| `key` | Background colour that is cut away: `green`, or `magenta` when anything on the sheet is green |
| `rows` | How many rows the items stand in. Names go left to right, top row first |
| `shadows` | Also makes a dark silhouette of each item, for cast shadows |
| `peel` | Shaves a thin dark outline off. Try 0.6 for people, leave it out for props |
| `refs` | Pictures whose drawing style is copied. `kit/style/people.jpg` keeps people alike from film to film |
| `look`: `"bright"` | **The default for new films** (at the top of the file, for all sheets): deep, detailed places in full daylight, elegant modern settings, and an Indian, well-groomed cast unless `about` says otherwise. Pair it with `"look": "bright"` in `film.json` |
| `look`: `"rich"` | On a places sheet: the same depth with darker, cinematic light. For about 2 films in 10, when the story needs night |
| `lit` | On a place: also makes `<name>_lit`, the same place full of light, for `Lit` (a lamp, dawn, a reveal) |
| `blur` | On a place: `9` also makes `<name>_blur`, for a far layer behind fast movement |
| `size` | `2K` or `4K`. Places are 4K unless you say otherwise |
| `inset` | On a place: trims more of the edge if a dividing line still shows (0.016 is normal, try 0.03) |

The kit adds the style, the flat background, the blank faces and the "no text" rules by itself. See them with `--dry`.

## Getting it right the first time

- Describe clothes once, in `about`, and exactly. Vague clothes change from pose to pose.
- Say which way people face and what each hand does. Leave a gap between arms and body.
- Ask for backgrounds with a wide **empty** middle, where the action goes. No people in them.
- Cast people students would like to be: mostly Indian, upper middle class, well groomed, beautifully dressed, at ease. Places are premium too: bright homes, good schools, cafés, labs, travel. Vary them from film to film; some can be outside India. Never make poverty the scenery of a joke.
- **Identical in every scene** means face, hair, height, clothes and shoes, and the same for things: the same glass, the same bicycle. Draw a prop once in `cast.tsx` and use that one everywhere.
- Faces come blank on purpose. The kit draws them, so they can blink, look and react.

## The cut

`cut` works out the true colour and the true transparency of each edge pixel, which is why there is no green rim. It then says how much background colour is left (above 8 is visible) and warns when an item came out small. **Open `work/check/proof.jpg`** and look at hair, fingers and gaps on all three colours.

If it finds the wrong number of items, `work/check/parts.jpg` shows what it saw. Usually two items touch: make the sheet again with `--redo <sheet>`.

Never enlarge a picture past its own pixels. If something must fill the screen, give it more room on the sheet.

`grid` writes pictures with a ruler on them: `heads.jpg` for placing faces, `place_<name>.jpg` for knowing where the floor is.
