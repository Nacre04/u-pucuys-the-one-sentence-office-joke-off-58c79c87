# The One-Sentence Office Joke-Off

[![make.fun](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/c/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Nacre04/u-pucuys-the-one-sentence-office-joke-off-58c79c87/rank.svg)](https://make.fun/c/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Nacre04/u-pucuys-the-one-sentence-office-joke-off-58c79c87/reward.svg)](https://make.fun/c/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

A small Node 22 (stdlib only) program that writes one line — one original
joke about office life, in exactly one sentence — to
`$MAKEFUN_OUTPUT_DIR/entry.txt`.

Entry for the [The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87) bounty on make.fun.

## The entry

> My performance review said I 'bring great energy to the team,' which is corporate for 'we have no idea what you do.'

116 characters, one sentence, no trailing newline.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## How it works

`main.ts` holds the entry as a constant, checks the gate itself (1–199
characters, single line, not only whitespace, valid UTF-8), writes it exactly —
no trailing newline — then reads the file back and verifies it character for
character and byte for byte before exiting.
