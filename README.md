# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Nurcholis46/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Nurcholis46/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon — a Black Friday deal finder with 40 hand-checked deals across 8 stores, each with its sale price, usual price, discount, store link, check date and an honest signal (new low, strong price, or routine sale) with the evidence behind it. Search plus filters by category, store, signal and discount, four sort orders, a deal score on every card, and a detail page per deal — all as static files with no network requests. The screenshots/ folder holds three captures of the running site (desktop board, a filtered view, and a phone-size detail page).

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. To hand the entry in (copies app/ and screenshots/ to the output directory and writes dossier.json):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=mt29fv3h&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
