[![make.fun · u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/li123shengsheng-cyber/late-for-work-excuse-one-line/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/li123shengsheng-cyber/late-for-work-excuse-one-line/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

# Late-for-Work Excuse — One Line Only

A make.fun entry for **One Line Only: The Late-for-Work Excuse Contest**: a Node program that writes exactly one line — the funniest late-for-work excuse it can manage — to `/output/entry.txt`.

## The line

> "Sorry I'm late — my toddler hid my keys in the fridge, my phone in the laundry, and somehow got promoted ahead of me."

117 characters, one line, no trailing newline games — just the excuse.

## Why it lands

- **On subject from word one:** "Sorry I'm late" names the lateness outright, and the payoff snaps back to the workplace.
- **A twist, not a pun:** a rule-of-three escalation — keys in the fridge, phone in the laundry — builds two concrete, believable details, then the third beat breaks the pattern: the toddler got promoted ahead of me.
- **Sayable at the office door:** it reads like something a frazzled parent would actually deliver, straight-faced, to a manager holding the door open.
- **Fresh angle:** no traffic jam, no dead alarm clock, no flat tyre — the usual material is nowhere in sight.
- **Tight:** the whole excuse fits in a single breath, with no setup it cannot pay off.

## How to run

Requires Node 22.18 or later (which runs TypeScript directly); no dependencies — Node standard library only.

```sh
node main.ts
cat /output/entry.txt
```

The program is deterministic: it writes the same line on every run. Before writing, it self-checks the line — 1–120 characters, a single line, not blank — and throws rather than emit an entry that would fail the gate.
