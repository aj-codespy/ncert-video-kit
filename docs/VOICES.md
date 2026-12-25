# Voices, music and sound

## The narrators

| Name for `film.json` | Listen |
|---|---|
| `american-male` | [american-male.mp3](voices/american-male.mp3) |
| `american-female` | [american-female.mp3](voices/american-female.mp3) |
| `british-male` | [british-male.mp3](voices/british-male.mp3) |
| `british-female` | [british-female.mp3](voices/british-female.mp3) |
| `indian-male` | [indian-male.mp3](voices/indian-male.mp3) |
| `indian-female` | [indian-female.mp3](voices/indian-female.mp3) |

These are AI voices asked to speak in an accent, so the accent can be stronger or weaker from line to line. `npm run film -- voices <film>` says your own first line in all six, for about ten cents. Change or add voices in `voices.json`.

**Your own voice:** save each line as `work/voice/00.wav`, `01.wav` and so on. The kit uses those instead.

**ElevenLabs:** put `"voice": {"elevenlabs": "<voice id>"}` in `film.json` and your key in `.env`. Only clone a voice with its owner's permission.

`"language": "hi"` makes the kit listen for Hindi. The narration steps accept it, but only English films have been made with this kit so far, and the on-screen font has no Devanagari letters yet.

## Timing

`time` trims silences, evens out the pace and loudness, and finds when every word is spoken. In `film.json`: `"speed"` (1.05 is lively), `"pauses"` (seconds after each line: `{"default": 0.7, "3": 1.1}`; give the big question a longer one) and `"ending"` (seconds of picture after the last word).

## Music

Describe it in `film.json` under `music.prompt` as a journey with times: "0-12s wonder, soft strings; 12-38s playful, pizzicato ...". `"dips"` turns it down for a line that needs quiet:

```json
"dips": [{"from": "3:how", "to": "3:end", "level": 0.35}]
```

To use your own music, save it as `work/music.bin` (any audio format).

## Sound effects

They are made by code, so there is nothing to license. Each one sits on a spoken word in `sounds.json`:

```json
[{"on": "3:waves", "plus": 0.2, "play": "bell", "with": [392, 1.4], "gain": 0.4, "pan": -0.3},
 {"on": "4:steps", "play": "pop", "times": 4, "every": 0.18}]
```

`whoosh` things that move · `pop` things that appear · `ding` `bell` an idea lands · `boom` something heavy or a refusal · `rise` before a reveal · `tick` a switch · `blub` `fizz` `splat` `slurp` liquids · `crack` `creak` `snip` materials · `wind` `growl` `shiver` mood

One or two per sentence. Scene changes get theirs automatically. `mix` keeps the voice at least 8.7 dB above everything else, and `listen` checks that every word can still be made out.
