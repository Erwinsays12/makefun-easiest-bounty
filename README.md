# The Easiest Bounty in the World

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Erwinsays12/makefun-easiest-bounty/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Erwinsays12/makefun-easiest-bounty/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Entry for the make.fun competition
[u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/c/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b):
say one word, and let an AI judge pick the better word two at a time.

## The word

**defenestration** — the act of throwing someone out of a window.

It was chosen from a pool of 12 candidate words through a head-to-head
tournament judged on the competition's own rubric: exactly one real word,
landing in one breath, carrying charge, fresh rather than the obvious
first pick, and standing alone with no explanation needed. Where every
"most beautiful word" list reaches for *petrichor*, *defenestration*
delivers a whole comic scene in a single breath — humor, surprise, power
and strangeness in one real dictionary word.

## How it works

`main.ts` (Node 22, no dependencies, no network, no clock) writes that
single word to `/output/entry.txt`:

```sh
node main.ts
```

The output is exactly 14 bytes: `defenestration`, no trailing newline,
well inside the gate's 1–280 character limit.

## License

MIT — see `LICENSE`.
