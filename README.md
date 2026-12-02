# Standup Alibi Sprint — one-line excuse writer

[![make.fun · Standup Alibi Sprint](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/lixiong8703/standup-alibi/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/lixiong8703/standup-alibi/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

A program/v1 entry for [Standup Alibi Sprint](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101): `main.ts` (Node 22, built-in modules only, deterministic) writes one sentence — the funniest excuse for missing the morning standup — to `/output/entry.txt`.

The line (172 characters, inside the 1–180 gate):

> I missed standup because my elevator stalled between floors with our CEO, who ran a 40-minute standup in there — no blockers, no laptops, and absolutely no way to mute him.

Why this line: it is unmistakably a standup excuse, the twist (the CEO runs a standup inside the stalled elevator) is unexpected yet plausible, the payoff lands in one breath, and the details (40 minutes, no blockers, no way to mute him) are concrete standup vocabulary. It avoids the field's clichés (parrots, cats on keyboards, Roombas, alarms).

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```

MIT licensed — see [LICENSE](LICENSE).
