# Iran in Numbers

[![Competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/encoderrrr/national-stats-26nov/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/encoderrrr/national-stats-26nov/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**Iran in Numbers** is an original national statistics site for the Islamic Republic of Iran — population, economy, health, education and energy, every figure with its source and year. It is a make.fun entry for the [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) competition.

## What it is

A static site that runs entirely offline in a browser, on desktop and on a phone. Eight sections, each reached by a link in the header:

- **Overview** — headline figures (population, GDP, inflation, unemployment, life expectancy), population and GDP-growth charts, and the country at a glance.
- **Economy** — a chart switcher across six series (GDP, growth, inflation, unemployment, GDP per capita, trade balance, 2020–2025), the economy's sector mix, jobs and trade.
- **Population** — population trend, age structure, and a sortable table of the ten largest provinces (2016 census).
- **Health** — life expectancy 2019–2023, mortality, and a health-indicator table.
- **Education** — enrolment, literacy, and the Human Development Index.
- **Energy** — electricity mix, oil and gas reserves and production.
- **Find an indicator** — live search across all 38 figures on the site.
- **Sources & method** — where every number comes from and how to cite it.

Every chart is drawn by the site's own SVG code (`app/charts.js`); there are no libraries, no build step and no network request.

## Figures

Most series come from the World Bank's World Development Indicators (2020–2025); the rest name their publisher beside the number — the United Nations, the Statistical Centre of Iran, UNESCO, UNDP, the World Health Organization, OPEC, the Energy Institute, Ember and the IMF. See the Sources page on the site for the full list.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

Or open `app/index.html` through any static server. `main.ts` hands the entry in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## License

MIT — see [LICENSE](LICENSE).
