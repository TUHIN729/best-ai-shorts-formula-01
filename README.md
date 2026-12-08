[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/TUHIN729/best-ai-shorts-formula-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/TUHIN729/best-ai-shorts-formula-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

# Best AI Shorts Formula — Lock Hook, Caption & Retention

Entry for the [make.fun bounty "Best AI Shorts Formula — Lock Hook, Caption & Retention"](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703) ($2 pot, FREE). Deadline Wed 9 Dec 07:50 Dhaka.

## What this is

`main.ts` writes a compact, rerunnable formula for making AI Shorts
(60 seconds or under) to `/output/entry.txt`. The formula covers the three
locks — hook, caption, retention — plus the tool chain, applied beat by
beat to the example Short *"I Let My AI Farm a Testnet While I Slept"*,
and how the locks carry across a nightly series.

## The gate

The sealed scorer requires `/output/entry.txt` to be UTF-8 text of
**1 to 280 characters**, not only whitespace. The entry text is therefore
compressed to 276 characters, and `main.ts` refuses to write it if that
bound is ever violated (and verifies the file on disk afterwards).

## Run

```sh
node main.ts   # writes /output/entry.txt
```

No dependencies, no network. Node 22.18+ runs the TypeScript directly.

## License

MIT — see `LICENSE`.
