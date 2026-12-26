# Pictures: one to three sheets

Pictures are bought by the sheet, so many things go on each one, and the kit cuts them apart. A sheet of five people costs the same as a picture of one, and everyone on it is drawn in the same style and at the same scale.

- **Sheet 1, people:** every pose of every person. The same person must never be split over two sheets.
- **Sheet 2, places:** four backgrounds in one 4K picture.
- **Sheet 3, props:** only things too detailed to draw in code.

Draw in code whatever is geometric or has to move or change: arrows, rays, molecules, labels, the Sun, graphs, liquids, simple characters. It is free, sharp at any size, and it can act.

## pictures.json

```json
{
 "palette": "deep teal, dark navy, golden yellow, warm cream, coral and sky blue",
 "sheets": [
  {"name": "people", "kind": "people", "key": "green", "shadows": true, "peel": 0.6,
   "refs": ["kit/style/people.jpg"],
   "about": "The girl is the same Indian girl of about twelve in every pose, always wearing a golden-yellow blazer over a white top, navy trousers and white sneakers.",
   "items": [
    {"name": "girl", "draw": "the girl, standing straight, facing the viewer, arms relaxed a little away from her sides"},
    {"name": "wave", "draw": "the same girl, one arm raised straight up, the other relaxed"}]},
  {"name": "places", "kind": "places", "grid": "2x2", "items": [
    {"name": "room", "draw": "a modern living room in the evening seen straight on, a wide EMPTY teal wall in the centre"},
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
| `look` | On a places sheet: `"rich"` paints deep, detailed, cinematic places. Use it: plain backgrounds look cheap |
| `look`: `"bright"` | The same depth in full daylight, with elegant modern settings. Pair it with `"look": "bright"` in `film.json` |
| `lit` | On a place: also makes `<name>_lit`, the same place full of light, for `Lit` (a lamp, dawn, a reveal) |
| `blur` | On a place: `9` also makes `<name>_blur`, for a far layer behind fast movement |
| `size` | `2K` or `4K`. Places are 4K unless you say otherwise |
| `inset` | On a place: trims more of the edge if a dividing line still shows (0.016 is normal, try 0.03) |

The kit adds the style, the flat background, the blank faces and the "no text" rules by itself. See them with `--dry`.

## Getting it right the first time

- Describe clothes once, in `about`, and exactly. Vague clothes change from pose to pose.
- Say which way people face and what each hand does. Leave a gap between arms and body.
- Ask for backgrounds with a wide **empty** middle, where the action goes. No people in them.
- Cast people students would like to be: neat, well dressed, at ease. Vary the settings.
- Faces come blank on purpose. The kit draws them, so they can blink, look and react.

## The cut

`cut` works out the true colour and the true transparency of each edge pixel, which is why there is no green rim. It then says how much background colour is left (above 8 is visible) and warns when an item came out small. **Open `work/check/proof.jpg`** and look at hair, fingers and gaps on all three colours.

If it finds the wrong number of items, `work/check/parts.jpg` shows what it saw. Usually two items touch: make the sheet again with `--redo <sheet>`.

Never enlarge a picture past its own pixels. If something must fill the screen, give it more room on the sheet.

`grid` writes pictures with a ruler on them: `heads.jpg` for placing faces, `place_<name>.jpg` for knowing where the floor is.
