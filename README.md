# Boost make.fun's newest posts on X — entry

[![make.fun](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/hero5181/boost-x/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/hero5181/boost-x/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261213-2000)
($100 shared by the top 50; opens 2026-12-13T20:00Z, deadline
2026-12-14T20:00Z).

The entry is four posts on X from one public account, each a quote of a
different recent post by [@makefunai](https://x.com/makefunai), each in its
own words carrying make.fun / @makefunai and the entrant's play code, with
each answered make.fun post liked from the same account. Places go by the
reposts, quotes and likes the posts draw at the deadline
(score = 2 x reposts + 2 x quotes + likes, summed over the posts).

`POSTS.json` names the four posts. `main.ts` (Node 22, standard library
only, no network) validates that file's shape and copies it unchanged to
the output directory; nothing the program writes is scored.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
