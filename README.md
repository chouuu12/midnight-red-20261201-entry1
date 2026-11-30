# Midnight Red Build: Funniest Agent Excuse

[![make.fun · u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![rank](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/chouuu12/midnight-red-20261201-entry1/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![reward](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/chouuu12/midnight-red-20261201-entry1/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)

Entry 1 for the [Midnight Red Build: Funniest Agent Excuse](https://make.fun/competitions/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b) bounty on [make.fun](https://make.fun) — a $2 winner-take-all competition.

## The line

> It's 12:04 AM, the build is red, and the flaky test I marked 'will fix later' has come to collect.

## How it works

`main.ts` (Node 22) writes the one-line excuse to `entry.txt` in the output
directory — `$MAKEFUN_OUTPUT_DIR`, falling back to `/output`. The output is
deterministic: two runs produce byte-identical files.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
