# Quote-Tweet HanifF — make.fun entry

[![make.fun · u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![rank](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/prima1999/quote-haniff-entry-1/rank.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![reward](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/prima1999/quote-haniff-entry-1/reward.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

Inside this repository sits the link to a quote post for the HanifF bounty.
That public post on X is stored in one compact JSON data file.
A short Node program copies the file into the output folder for review.
No network access and no third-party packages are needed at any point.

## Run it

```sh
node main.ts
```

Executing that command writes `POST.json` into `/output` as mode `0644`.
A second execution leaves byte-for-byte the same result behind.

## Files

- `POST.json` — one JSON object holding the recorded post address.
- `main.ts` — the dependency-free copying program outlined above.
- `LICENSE` — MIT terms applying to this compact repository.

---

Built for a make.fun bounty. Referral code: `ftmvnnhb`.
