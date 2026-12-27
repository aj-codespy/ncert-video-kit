# Rendering in the cloud

A two-minute film is 7,200 pictures. In 4K, on your own AWS account, it takes a few minutes and costs about 20 cents (0.18 to 0.32 for the ten we noted down). A four-minute film should cost about 45 cents.

**Not proven yet:** the longest film rendered in the cloud so far is under four minutes and was not in 4K. AWS renders a film in parts, at most 200 of them; the kit now makes the parts longer for films over three minutes so that they fit. Take one long film all the way through before you start a batch of them.

1. Set up AWS permissions as described in Remotion's guide: [remotion.dev/docs/lambda/setup](https://www.remotion.dev/docs/lambda/setup).
2. Put `AWS_REGION`, `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` in `.env`, or sign in with the AWS command line first.
3. Add the cloud package:

```bash
npm install --no-save @remotion/lambda@4.0.536
```

Then add `--cloud`:

```bash
npm run film -- render light-corner --cloud
```

`look --cloud` makes the contact sheets there too. `patch <film> 24-32` re-renders only those seconds and joins them into the finished film without touching the rest. Use even seconds.

If the download drops, it goes on where it stopped. If it still fails, `fetch <film> <render>` gets the finished film again without paying twice.

No Chrome on the machine, or no way to download one? `CHROME=/path/to/chrome npm run film -- look <film>` uses the one you have.

## Two at a time

One render uses up to 180 functions at once, and three uploads at the same moment have failed. The kit therefore lets **two cloud jobs run at once on one computer** and makes the third wait. It cannot see other people: if several of you share an AWS account, agree who renders when. A new AWS account may start with a much lower limit for functions running at once; ask AWS to raise it.

## Disk space

A film in 4K is 100 to 200 MB for two minutes, and about twice that for four. The kit stops before it buys or renders anything when less than 700 MB is left, because a full disk has destroyed pictures that were just paid for.

- `npm run film -- tidy <film>` clears the bundler's cache (`node_modules/.cache/webpack`, hundreds of megabytes a film) and old stills. It never touches sheets, voice, music or finished films. With less than 6 GB free, the kit does not write that cache at all.
- **Keep only the film you are working on.** A full copy is about 200 MB and grows with every film, because each one brings its pictures; a copy with one film is about 20 MB. Several full copies side by side have filled a disk. In a copy you already have:

```bash
npm run film -- only my-film      # films/ keeps my-film, _starter and torch-chain
npm run film -- only --all        # everything back
```

  Nothing is lost: the other films stay in git, and their `work/` folders stay where they are. It refuses while another film has changes that are not committed. `new` adds its own film to a small copy by itself. After you switch to another film's branch, run `only` with that name.

- To start small, without fetching the other pictures at all:

```bash
git clone --filter=blob:none --no-checkout https://github.com/aj-codespy/ncert-video-kit && cd ncert-video-kit
git sparse-checkout set --no-cone '/*' '!/films/*' '/films/my-film/' '/films/_starter/' '/films/torch-chain/'
git checkout main && npm install
```

- Move a finished film off the computer before you render the next one.

The first render creates one Lambda function and one storage bucket in your account. While a film renders, its files sit at a public web address that nobody is told about; the kit deletes them when it finishes. The finished film stays private in your bucket until you delete it.
