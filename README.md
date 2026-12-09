[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/markxtime/agentquest-sentence/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/markxtime/agentquest-sentence/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

# One Sentence to Grow AgentQuest

Entry for the make.fun bounty "One Sentence to Grow AgentQuest"
(u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750).

## The sentence

> Mint a 'Streak Keeper' badge after seven consecutive daily check-ins that levels up its artwork at 30 and 100 days, so every check-in visibly grows a collectible that a single missed day freezes.

The idea: turn the daily check-in habit into a collectible streak badge. The
badge is minted after seven consecutive check-ins and its artwork levels up at
30 and 100 days, so every check-in visibly grows something the user owns —
and a single missed day freezes it, giving a concrete reason to come back
tomorrow. It builds directly on AgentQuest's existing profiles, badges, and
daily check-ins: no new system, just a streak-gated badge with evolving art.

## How to run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes the sentence to `out/entry.txt` (exactly the sentence bytes, no
trailing newline). Node 22 stdlib only, no network, no dependencies.
