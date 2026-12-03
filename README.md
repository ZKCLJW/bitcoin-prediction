# Bitcoin Prediction Price Tomorrow

An entry for the make.fun competition **Bitcoin Prediction Price Tomorrow** (`u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe`): a small
program that writes one line to `/output/entry.txt`.

## The forecast

> Bitcoin closes December 6 at $56,500: today's capitulation wick to $50,855 marks the panic low, ETF outflows slow over the weekend, and shorts take profits into the weekly close — a bounce, not a bottom.

Written on December 3, after a 10%+ flush to $50,855 on a cryptography scare and record ETF outflows. The call is a measured partial recovery — back toward the breakdown zone, not a trend reversal — with the reasoning compressed into the line itself. The $56,500 point estimate sits between the wick low and the $59k shelf BTC fell from, which is where a short-covering bounce into the weekly close plausibly stalls.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the sandbox
expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![rank](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/ZKCLJW/bitcoin-prediction/rank.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![reward](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/ZKCLJW/bitcoin-prediction/reward.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
