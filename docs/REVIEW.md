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

**The sound**
- `listen` first. Then use your own ears: a flat joke, a strange stress, a jump in accent.

Mistakes this list has caught in finished-looking films: an object that belonged to the previous scene, a ruler that did not start at zero, "pour one" heard as "pull one", and a lamp that lit the wrong side of a face.

Fix, then look again. For a small fix after a cloud render, `patch <film> 24-32` re-renders only those seconds.

**Then a teacher.** Ask them two things: is anything wrong, and would you show it in class?
