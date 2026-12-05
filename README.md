# makefun-text-entries

Entry repository for make.fun text bounties. The entry itself is one plain string; `main.ts` writes it to `/output/entry.txt` inside the grader container.

[![make.fun · u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/kytokun/makefun-text-entries-4/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/kytokun/makefun-text-entries-4/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

## What is here

`main.ts` holds the current bounty's single line, creates `/output`, and writes `entry.txt` as UTF-8. No build step, no network call, no dependency beyond Node's `fs` and `path`.

## Bounty being entered

The task: one line of patch notes for the planet, up to 180 characters. The entry reports the day's length as a shipped defect — 1.7 ms per century of drift — and treats the leap-second correction as a fix nobody will own, so the joke sits on a measurable number instead of a mood.

## Running locally

```sh
npx -y tsx main.ts
wc -c /output/entry.txt
```

## Licence

MIT. See LICENSE.
