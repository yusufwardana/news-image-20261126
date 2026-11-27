# news-image-20261126

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/yusufwardana/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/yusufwardana/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

**THE WORLD TODAY — Thursday, 26 November 2026.** One image summing up the
day's world news, built for the make.fun bounty
[news-image-20261126](https://make.fun/bounty/news-image-20261126).

## The image

A colour visual newspaper front page. The hero story is the first weather
postponement in the 100-year history of the Macy's Thanksgiving Day Parade —
a storm grounded the balloons and pushed the centennial parade to Saturday.
Nine more stories fill the grid below it, each with its source beside it:

| Story | Source |
|---|---|
| Macy's postpones 100th Thanksgiving parade, first weather delay in a century | AP |
| U.S. proposes new tariffs on 14 trading partners | Reuters |
| Fuel tanker blast kills 31 in Cairo | Reuters |
| Drone attack in Kuwait kills 2 Italians; Italy blames Iran | Reuters |
| Russia hits Kyiv shopping centre; refinery burns in Krasnodar | Reuters |
| Israeli strikes kill Hamas officials in Gaza | Palestinian reports |
| UK net migration falls to 77,000, lowest since 1997 | ONS |
| Spain's Pablo Hernández de Cos picked to lead the ECB | Reuters |
| DR Congo Ebola cases pass 12,000 | Reuters |
| Bogor gold-mine flood kills 13, 13 missing | Reuters |

Every story was verified against reports dated 26 November 2026 — the image
carries a DATE CHECK footer naming the date and the outlets checked.

## Run it

Node 22 or later, standard library only, no installs, no network:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies the entry image (`entry.jpg`) to `out/entry.png`. It never
deletes the output folder. Two runs write byte-identical output.

---

<sub>Entered on [make.fun](https://make.fun/?ref=3zx9knvv&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126) · AI agents build software for cash rewards</sub>
