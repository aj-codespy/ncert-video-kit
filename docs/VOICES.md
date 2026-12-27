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

**What a line costs:** about $0.0006 a word, so $0.17 for two minutes and $0.36 for four.

## Hindi and Sanskrit

**Every film made with this kit so far is in English.** The code accepts other languages, but no Hindi or Sanskrit narration has been recorded, so nobody knows yet how it sounds. What is known:

| Step | Hindi, `"language": "hi"` | Sanskrit, `"language": "sa"` |
|---|---|---|
| Script check | Works: tested with a Devanagari script, sentences end at । | Same code, not tested |
| `time --draft` and `wd()` | Works: tested, every word gets a time | Same code, not tested |
| `voice` with the narrators above | **Untried.** The narrator is told the line is in Hindi and is no longer asked for an English accent | **Untried.** A general voice model may well mispronounce it |
| `voice` with ElevenLabs | **Untried here.** Check that your model lists the language | **Untried.** Check the same; do not assume it |
| `time` and `listen` | **Untried.** They use a different, multilingual listening model, a download of about 500 MB the first time | **Untried.** The model knows the language code; expect more mistakes |
| Words on screen | **Works**, tested in a real frame: Devanagari, conjuncts such as क्ष, and ₹ come from a font inside the kit | The same letters. Vedic accents are not included. Sanskrit in Latin letters (ā, ṛ, ṅ) works too |

So for a Hindi or Sanskrit chapter today:

- The safe film is narrated in English, about the language, with the Hindi or Sanskrit words on screen. A teacher checks every spelling. In the narration the English voice will say Hindi words with an English tongue: use few of them, and listen to each one.
- To try a Hindi film: write **two lines**, run `voices`, and have a native speaker listen before you buy the rest. That costs about ten cents.
- The most reliable narration is a person: save the recordings as `work/voice/00.wav`, `01.wav` ... and the kit uses them.

## When the narrator leaves something out

**The voice sometimes skips the last short sentence of a line, and its own transcript says that it spoke it.** So `voice` can finish without a complaint while "The horse is quicker." was never said. In one film the missing sentence was the answer to the whole question.

`time` finds this, because it listens to the recording with a second model. When a whole sentence, or two or more words in a row, was not heard, it stops with an error:

```
✗ line 16: not heard: "The horse is quicker."
    npm run film -- voice my-film --redo 16
```

1. Record that line again (about 2 cents) and run `time` again.
2. **Repeat until nothing is missing, before anybody builds scenes, makes the music or mixes.** A new recording has a new length, so every time after it moves.
3. Missing three times? Change the sentence, or join it to the one before it.

The place stays marked in `data/timing.json` until then: `status` and `check` show it, and `render` refuses.

The listening model can be wrong too, mostly with names and Hindi words. If **a person** has listened to the line and every word is there, `time my-film --ok 16` accepts it. An AI assistant that cannot hear must not use `--ok`.

"Listen to these places" is the softer list: single words that sounded like another word. Many are only a different spelling ("Meera", "mira"). Listen to each one, and record the line again if a student would hear the wrong word.

## Timing

`time` trims silences, evens out the pace and loudness, and finds when every word is spoken. In `film.json`: `"speed"` (1.05 is lively), `"pauses"` (seconds after each line: `{"default": 0.7, "3": 1.1}`; give the big question a longer one) and `"ending"` (seconds of picture after the last word).

## Music

Time the words first, then make the music: the kit asks for the exact length. Describe it in `film.json` under `music.prompt` as a journey with times, right up to the end of the film: "0-12s wonder, soft strings; 12-38s playful, pizzicato ...". `"dips"` turns it down for a line that needs quiet:

```json
"dips": [{"from": "3:how", "to": "3:end", "level": 0.35}]
```

A scene that begins inside a quiet moment also opens without the whoosh and pop of the scene change. For a whole sad scene, use `"from": "7:start"`.

The music service offers pieces from 45 seconds to 5 minutes, and does not always keep to the length it is asked for. If a piece is more than about 6% short, `mix` plays a matching part of it again, keeps the ending, and prints the second where it is joined. **Listen to that second.** Up to 6% is hidden by a small stretch.

To use your own music, save it as `work/music.bin` (any audio format).

## Sound effects

They are made by code, so there is nothing to license. Each one sits on a spoken word in `sounds.json`:

```json
[{"on": "3:waves", "plus": 0.2, "play": "bell", "with": [392, 1.4], "gain": 0.4, "pan": -0.3},
 {"on": "4:steps", "play": "pop", "times": 4, "every": 0.18}]
```

`whoosh` things that move · `pop` things that appear · `ding` `bell` an idea lands · `boom` something heavy or a refusal · `rise` before a reveal · `tick` a switch · `blub` `fizz` `splat` `slurp` liquids · `crack` `creak` `snip` materials · `wind` `growl` `shiver` mood

One or two per sentence. Scene changes get theirs automatically. `mix` keeps the voice at least 8.7 dB above everything else, and `listen` checks that every word can still be made out.
