# Rendering in the cloud

A four-minute film at 60 frames a second is 13,500 pictures. On your own AWS account it takes a few minutes and costs about ten cents.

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

For a 4K film, keep every pixel of the painted sheets first, then draw everything at twice the size:

```bash
npm run film -- cut light-corner --4k
npm run film -- render light-corner --cloud --4k
npm run film -- cut light-corner
```

The film is saved beside the normal one as `light-corner-4k.mp4`. The last line puts the small pictures back, which are the ones to commit.

If the download drops, it goes on where it stopped. If it still fails, `fetch <film> <render>` gets the finished film again without paying twice.

No Chrome on the machine, or no way to download one? `CHROME=/path/to/chrome npm run film -- look <film>` uses the one you have.

The first render creates one Lambda function and one storage bucket in your account. While a film renders, its files sit at a public web address that nobody is told about; the kit deletes them when it finishes. The finished film stays private in your bucket until you delete it.
