# Finishing one film in a cloud session

The film's name is in your task; it is written `<name>` here. Its script, voice, pictures, scenes and sound are all finished and were reviewed twice. What is missing is the last render in 4K. Buy nothing, use no keys, do not use AWS, and do not stop to ask.

1. `git fetch origin finish-films && git checkout finish-films`, then install: `npm ci`, and `ffmpeg` if it is missing. If the browser for rendering is missing, `npx remotion browser ensure`. The films' sound arrives on this branch a few films at a time: if `films/<name>/public/audio/mix.m4a` is not there yet, run `git pull origin finish-films` again every minute, for up to forty minutes. Install the packages while you wait.
2. `npm run film -- check <name>` must pass.
3. Look before you render: `npm run film -- look <name> --at $(seq -s, 1 3 LENGTH)`, where LENGTH is the whole number `length` in `data/timing.json`, and look at every frame on the sheets it makes. The film was approved, so leave the design alone. Repair only what a viewer would call a mistake: a wrong number, word or fact, a label over a face, a head or a word cut off by the edge, a person with two faces or no face, something missing that the voice speaks about. Small matters of taste stay as they are. Keep `data/timing.json` and the sound as they are.
4. Render in the background, because it takes half an hour or more, and wait for it: `nohup npm run film -- render <name> > /tmp/render.txt 2>&1 &`. It works in pieces of ten seconds, and goes on where it was if it stops. Look at `/tmp/render.txt` every few minutes. Do not end your turn before it is finished.
5. Check the file in `films/<name>/out/`: 3840 x 2160, 60 frames a second, the length in `data/timing.json`, with sound. Take a frame for every five seconds out of the finished file and look at them. A piece with a mistake: repair it, then `npm run film -- render <name> --only 24-32`.
6. `npm run film -- deliver <name>` puts it on the branch `out/<name>`. Check that the branch is there.
7. If you changed anything in `films/<name>/`, commit only that folder with a one-line message (same author name and email as the last commit, no trailers) and push it to `fix/<name>`. Never push to `main` or `finish-films`.

Done means: the film is on `out/<name>`. Finish with a short report: what you repaired, what you are not happy with, and the seconds where somebody should look.
