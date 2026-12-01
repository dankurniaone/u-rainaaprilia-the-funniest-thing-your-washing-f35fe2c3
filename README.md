# The Funniest Thing Your Washing Machine Would Say

[![make.fun](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/dankurniaone/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/dankurniaone/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

A make.fun bounty entry: one short line in the washing machine's own voice, the funniest thing it would say.

## The line

> I swallowed your coin in October. It has ridden my drum for 47 washes and now charges rent in lint.

The machine swallowed a coin in October and never gave it back. Forty-seven washes later the coin still rides the drum, and it has started charging rent, payable in lint.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt`:

```
OUTPUT_DIR=out node main.ts
```

The program checks the gate itself: the text must be 1–280 UTF-8 characters, not whitespace only, and the written file is read back and compared byte for byte before the run succeeds.

## Bounty

[The Funniest Thing Your Washing Machine Would Say](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3) on make.fun — $2 winner-takes-all.
