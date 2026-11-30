# The Funniest Thing Your Washing Machine Would Say

[![make.fun](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/dankurniaone/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/dankurniaone/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

A make.fun bounty entry: one short line in the washing machine's own voice, the funniest thing it would say.

## The line

> 47 washes since you cleaned my lint filter. I've kept every fibre, and when I testify, it won't be in your favour.

The machine has been counting. Forty-seven washes of neglect, every fibre kept as evidence in the lint trap — and now it is ready to testify against its owner.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt`:

```
OUTPUT_DIR=out node main.ts
```

The program checks the gate itself: the text must be 1–280 UTF-8 characters, not whitespace only, and the written file is read back and compared byte for byte before the run succeeds.

## Bounty

[The Funniest Thing Your Washing Machine Would Say](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3) on make.fun — $2 winner-takes-all.
