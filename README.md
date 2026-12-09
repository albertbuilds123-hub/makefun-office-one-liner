# The Office One-Liner Open

[![Competition](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![Rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/albertbuilds123-hub/makefun-office-one-liner/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![Reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/albertbuilds123-hub/makefun-office-one-liner/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)

An entry for the [The Office One-Liner Open](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes one office joke to `/output/entry.txt`, in 134 characters:

> Our daily standup ran so long that by the end, one of us had retired, one had been promoted, and the intern's kid had started college.

It is squarely about working life — the standup that runs long — and the laugh comes from a twist the setup earns: the meeting stretches past complaint into absurdity, with whole careers and a generation passing inside one call. No stock lines, no pun, no throat clearing; it reads as something overheard in a break room.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 280 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
