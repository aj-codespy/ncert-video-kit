# Brief

**Class 12 Biology** · `12-lebo1-06` · Evolution: Natural selection

**The one idea.** After this film a student can explain natural selection with the peppered moths, and say why single moths did not change.

**The question.** Almost all the moths were pale. Seventy years later almost all were black. Who did it?

**The picture that carries it.** A detective solves a crime in which nobody did anything on purpose.

**The wrong idea it fixes.** That animals change themselves because they need to; that the individual evolves; that evolution makes things better in general.

**The ending.** Nobody painted the moths. The birds were only choosing breakfast.

**The look.** BRIGHT. Sunlit, saturated, generous colour in every scene; no grey, no dim rooms. Premium, elegant settings and well-dressed people. Palette: fresh birch white, moss teal, honey gold, plum, sky blue and robin red; misty bright mornings.

## The facts, checked

| What the film says | Where it is checked |
|---|---|
| 1850s: more white-winged moths; 1920: more dark-winged moths, after industrialisation | Chapter 6, section 6.3, Fig. 6.4 |
| Soot darkened the trunks; predators picked out the moths that did not match; lichens do not grow in polluted air | Chapter 6, section 6.3 |
| In rural areas dark moths stayed few | Chapter 6, section 6.3 |
| The same happens with pesticide-resistant insects and antibiotic-resistant bacteria | Chapter 6, section 6.3 |
| Darwin and Wallace | Chapter 6, section 6.1 |
| A dark moth was already recorded in Manchester in 1848; one generation a year; after clean air laws the pale form came back | L. M. Cook and I. J. Saccheri, The peppered moth and industrial melanism, Heredity 110 (2013) |
| The dark colour is inherited, caused by one gene | A. E. van't Hof and others, Nature 534 (2016) |

## The painted pictures

People: `enter`, `magnify`, `think`, `ask`, `wash`, `hide`, `aha`, `close`. Places: `palewood`, `sootwood`, `museum`, `town`, `bark_light`, `bark_dark`, `field`, `cleanwood`. What each one shows is in `pictures.json`.

## Movement, scene by scene

A starting point; make it better. Scene number = line number in `script.txt`.

- **0** a stack of pinned "wanted" sketches of pale moths turns black one by one, like a flick book, 1850 to 1920; tiny wet paint brush, question mark.
- **1** boots on the path; the magnifying glass passes over chimneys, smoke, bark; a moth sneezes a puff of soot.
- **2** a tiny bath, tiny towel; still black; a row of small black children, all with the same towel; a gene glows inside them as a bead.
- **3** a dream in a thought bubble: a moth with a pot of paint and a beret, posing.
- **4** interview lamp (soft, bright), a chair the size of a coin; the moth stares, forgets, tries to eat the lamp.
- **5** drawer after drawer glides open; pale rows like stamps; the glass stops at the last corner: one dark moth, dated before the smoke.
- **6** the paint brush on her evidence board is crossed out; pale moths vanish from the row, one, one, one, leaving gaps; the dark ones stay.
- **7** blue dawn turning gold; two landings on bark; the pale one like a lamp; the dark one only an outline for one second; a shadow with a beak.
- **8** a robin, napkin tucked in, eyes like opera glasses; it picks what it sees; the missed one has a pram of dark babies.
- **9** a wall of 100 moths, one row per year: pale squares go out, dark squares fill in, computed; the wood behind slowly darkens.
- **10** two old letters cross at sea (Darwin, Wallace); then one single moth held in time: 1 day, 5 days, the same colour; the crowd behind it changes.
- **11** split screen: black bark and pale bark, the same two moths; the winner is different on each side.
- **12** rain washes the picture; chimneys rest; lichen blooms like flowers; the wall of 100 runs back to pale.
- **13** a sprayer passes over a field: nearly all fall asleep, three survivors shrug; next year the field is theirs; the same with bacteria in a dish.
- **14** the notebook closes; a pale moth lands on her plum coat and shines; she turns the coat's pale lining out, and it disappears.

## Notes for the builder

The moths, the robin and the wall of a hundred moths are drawn in code. The numbers on the wall must be computed from a simple rule and labelled "a model". Moths are peppered: pale with black specks, or all dark; the pattern should match the bark so well that the hiding really works on screen. The bird is charming, never cruel: a moth just goes out like a light.

## What the painted pictures really show

- The detective has painted round glasses and brows but no eyes and no mouth: draw small eyes behind the lenses and a mouth. In `think` her hand covers her mouth, in `hide` the binoculars cover her eyes: draw nothing there.
- `magnify` holds a big magnifying glass, lens up and to the right: when it shows a moth, draw the moth inside that lens, larger.
- `palewood` and `sootwood` are the same path with the same trees, before and after the soot: cut or wipe from one to the other with the camera still. `cleanwood` is a similar path in new green.
- `bark_light` and `bark_dark` are close-ups of bark, for moths that are hard to see. `bark_dark` still has a few pale lichens and moss on it: lay soot over them (dark, soft, following the bark), because in the sooty years the lichens were gone.
- No moth is painted anywhere: you draw every moth, always the same shape, pale peppered or black, with wings that open and close.
