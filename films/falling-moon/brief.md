# Brief

**Class 11 Physics** · `11-keph1-07` · Gravitation: Orbits, gravitation and escape speed

**The one idea.** After this film a student can explain that an orbit is a fall that keeps missing, and use the inverse square law for the Moon.

**The question.** Nothing holds the Moon up. So why does it not fall?

**The picture that carries it.** The fastest bowler in history bowls a ball forwards, and hits the stumps behind her.

**The wrong idea it fixes.** That there is no gravity in space; that something must hold the Moon up or push it along.

**The ending.** Eighty-five minutes later she steps to the left, and the stumps behind her explode.

**The look.** BRIGHT. Sunlit, saturated, generous colour in every scene; no grey, no dim rooms. Premium, elegant settings and well-dressed people. Palette: electric cobalt, hot coral, lemon, white, cricket-ball red and aqua; brilliant, high-contrast daylight above the clouds.

## The facts, checked

| What the film says | Where it is checked |
|---|---|
| Every mass attracts every other: force grows with both masses and falls as the square of the distance | Chapter 7, section 7.3 |
| The Moon is 3.84 x 10^8 m away and goes round in 27.3 days | Chapter 7, Example 7.5 |
| A satellite near the Earth takes about 85 minutes per turn | Chapter 7, section 7.9 |
| Escape speed 11.2 km/s | Chapter 7, section 7.8 |
| Weightlessness in a satellite is free fall, not absence of gravity | Chapter 7, Points to Ponder 4 |
| A body falls about 5 m in its first second; the surface drops about 5 m in 8 km | calculated: g/2 = 4.9 m; 8,000^2 / (2 x 6,371,000) = 5.0 m |
| The Moon is 60 Earth radii away, so it falls 4.9 m / 3,600 = 1.4 mm in a second while moving 1 km | calculated |
| At 400 km up gravity is (6371/6771)^2 = 0.89 of its surface value; the Moon is over 4 billion years old | calculated; NASA Science, Moon: Facts |

## The painted pictures

People: `run`, `leap`, `release`, `stand`, `watch`, `eat`, `float`, `step`. Places: `peak`, `stadium`, `plain`, `clouds`, `earthspace`, `moonland`, `station`, `orchard`. What each one shows is in `pictures.json`.

## Movement, scene by scene

A starting point; make it better. Scene number = line number in `script.txt`.

- **0** stadium roar; run-up in slow motion; she points forwards; the camera swings round to three stumps behind her back; silence.
- **1** the pale day Moon hangs on nothing: a pair of scissors tries the empty space above it, nothing to cut.
- **2** three balls, three speeds, side by side like a strobe photograph: different lengths, same drop at the same instants; a level line proves it.
- **3** the word 5 m becomes a measuring rod next to every ball.
- **4** the flat plain is pulled back until it bends; a straight steel ruler 8 km long touches at one end and hangs 5 m over the other.
- **5** two identical 5 m rods meet, look at each other, shake hands.
- **6** she climbs through clouds, past an aeroplane, into starry blue; pads on; the last breath of air falls off the ball like dust.
- **7** ride with the ball: the ground keeps leaning away; dotted line of straight path, small arrows down; the first loop round the globe closes in light.
- **8** two masses as heavy cushions; a spring of force: x2, then distance x2 and the spring weakens to a quarter; the formula writes itself once.
- **9** a ladder of 60 Earth radii to the Moon; the apple drops 5 m; the Moon drops 1.4 mm: shown with a coin's thickness.
- **10** the tiny drop and the 1 km sideways step repeat and repeat and become a perfect circle; 27.3 days tick.
- **11** the Moon, a serene face, falls with eyes closed, whistling, past the Earth, again.
- **12** inside the station Tanvi, a sandwich and the ball drift together; cutaway outside: everything falls along the same curve.
- **13** one ball leaves the picture for ever, waves; she tucks another into her pocket marked FINAL.
- **14** peak: sandwich crumbs, watch, tiny step; a red dot on the horizon behind her; stumps burst in slow motion, bails spin like satellites; she does not turn round.

## Notes for the builder

Everything drawn in code must obey the physics: equal drops at equal times, an orbit computed on a circle, the globe large. Say "not to scale" when the Earth, the Moon and the mountain share a picture. The ball is a red cricket ball with a white seam and a determined little face. Space is bright cobalt with pale stars, not black. The orbit is real only without air: line 6 says so.

## What the painted pictures really show

- Her face is blank in every pose: draw eyes, brows and mouth. In `run` she is almost in profile.
- The ball is in her hand in `run` (low, left) and `leap` (high, left). In `release` both hands are empty: your ball leaves from the lower right fist.
- `peak` is a cricket ground on top of a very high mountain above the clouds: the cannon-ball mountain of the thought experiment. `clouds` shows the round edge of the Earth. `stadium` and `orchard` both have a small painted Moon in the sky, upper right: never draw a second one there; point the camera at the painted one, or crop it out.
- `station` has a round window with the Earth's edge in it: she floats in front of it with `float`.
- `plain` and `orchard` have a few dark grass strokes in a bottom corner that can look like a signature: keep the bottom 4% out of frame.
