# Review

`check` finds crashes. It cannot see that a picture is wrong. Run `look`, open every contact sheet and go through this list. Then look at anything doubtful at full size: `look <film> --at 24.5 --full`.

**Each frame**
- Is it clear in one second what this shows?
- Is anything cut off, overlapping, floating, or standing behind its own floor?
- Hands hold the thing. Feet touch the ground. Rays start and end where they should.
- Is each person the same person, in the same clothes, at the right size?
- Can the smallest word be read on a phone?

- Would it look good as a poster? If it is a person and a word on a background, build the scene again.
- Compare it with the frame before: did anything move, and did it move for a reason?

**Against the narration**
- Does the picture match the sentence being spoken, at that word?
- Does the picture claim something the script does not? (A sketch with six planets in the wrong order is a wrong fact.)
- Is the last frame before each change still sensible? That is where forgotten objects show.

**The whole film**
- First two seconds: would you stop scrolling?
- Somewhere in the middle: are you bored? Cut that line.
- Does the ending bring the opening back?
- Do all of the words in `mustSay` appear, and are they explained?

**In motion.** Stills cannot show any of this, so play the film from start to end, twice, with the sound on: `preview <film>`, or a short piece with `render <film> --part 20-40`.
- Does anything jump, slide on the floor, shake for no reason, or move too fast to follow?
- Do two scenes in a row feel the same? Is there a second where nothing happens, or where nobody could read it in time?
- Does each picture arrive *on* its word?
- Write down the second where you first thought of something else. That scene needs work.

**The sound**
- `time` must have ended without a ✗: no sentence is missing from the narration ([VOICES.md](VOICES.md#when-the-narrator-leaves-something-out)). Then follow the script with your finger while you listen, once.
- `listen` next: it says which words cannot be made out over the music. It cannot hear a flat joke, a strange stress or a jump in accent. Use headphones, then a phone speaker.
- If `mix` repeated a part of the music, listen to the second it named.
- Every sound belongs to something you see. If one annoys you the second time, it will annoy a class.

Mistakes this list has caught in finished-looking films: an object that belonged to the previous scene, a ruler that did not start at zero, "pour one" heard as "pull one", and a lamp that lit the wrong side of a face.

Fix, then look again. For a small fix after a cloud render, `patch <film> 24-32` re-renders only those seconds.

**Watch the finished file too**, not only the preview: the first ten seconds, the last ten, every scene change, and once on a phone. Say honestly in the pull request what you watched and heard and what you did not. "Checked from stills" is a fair answer; "checked" is not.

**Then a teacher.** Ask them two things: is anything wrong, and would you show it in class?
