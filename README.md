# Late Again: Funniest One-Line Excuse

[![make.fun · u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/hotlinebro/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c-0b0bb2/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/hotlinebro/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c-0b0bb2/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

Entry for the [make.fun](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c) bounty **u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c** — the funniest one-line excuse for being late to work (max 159 characters).

## The entry

> Sorry I'm late, boss — my bed filed for custody of me this morning, so I stayed to lose the first hearing in person.

116 characters. The excuse is said straight to the boss with a straight face: the plain truth is he could not get out of bed, the next step is staying to lose the hearing, and the twist — the bed filing for custody — is a line colleagues would repeat. No alarm, no traffic, no dog.

## How it works

`main.ts` (Node 22, no dependencies) writes the excuse to `/output/entry.txt` after a self-check gate that mirrors the sealed gate in `RULES.txt`: UTF-8 text, 1–159 characters, not only whitespace, single line — plus a content guard against the banned template words and the tired alarm/traffic/dog premises — then verifies the file on disk by reading it back.

Run it:

```sh
node main.ts
cat /output/entry.txt
```
