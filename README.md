# Boost X Daily — entry for 2 December 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/adzinsyariif/boost-x-daily-1202/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/adzinsyariif/boost-x-daily-1202/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

My entry for make.fun's daily boost bounty: four posts on X, each one quoting
a different recent @makefunai post, written in my own words with the bounty
play code in every post.

The posts:

1. https://x.com/adzinsyariif/status/2127967455465320524
2. https://x.com/adzinsyariif/status/2127967601318080767
3. https://x.com/adzinsyariif/status/2127967760395489353
4. https://x.com/adzinsyariif/status/2127967896278274102

## How it works

`POSTS.json` at the repo root holds the four post addresses. `main.ts` reads
that file, checks it (1–4 unique X post addresses), canonicalizes each URL to
`https://x.com/<handle>/status/<id>`, and writes the result to the output
directory as `POSTS.json`. Nothing the program writes is scored — the house
reads the posts themselves from X.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Requires Node 22 or later. Standard library only.

## License

MIT — see `LICENSE`.
