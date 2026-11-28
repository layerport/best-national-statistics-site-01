# Nusantara Stats — Indonesia in numbers

[![Best National Statistics Site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/layerport/best-national-statistics-site-01/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/layerport/best-national-statistics-site-01/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An original national statistics site for Indonesia, built as a
[make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
bounty entry. It is a static site — no build step, no network requests:
every script, stylesheet and figure ships in `app/`.

## What it covers

- **Overview** — headline indicators for a chosen year, GDP growth chart,
  most populous provinces.
- **Population** — 281.6 million people in 2024 (BPS), growth trend,
  urban share, median age, fertility.
- **Economy** — GDP growth, nominal GDP, GDP per capita, inflation, with a
  metric toggle that re-renders the chart.
- **Health** — life expectancy 74.15 years in 2024, HDI 75.02 (BPS).
- **Education** — expected and mean years of schooling, adult literacy.
- **Employment** — unemployment 4.82% (Feb 2024) and poverty 9.03%
  (Mar 2024), with trends.
- **Regions** — a province comparison tool, a share-of-population donut,
  and a searchable, sortable table of the 18 largest provinces.
- **Sources & methodology** — every figure's publisher and year.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

## License

MIT. This site is an independent publication, not affiliated with BPS or
any government body.
