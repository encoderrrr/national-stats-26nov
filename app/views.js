// Views for Iran in Numbers — one renderer per section of the site.
// Each view builds its page from the figures in data.js and the charts in
// charts.js, and every control on a page does what it says: the economy
// chart switcher redraws the chart, the province table sorts, and the
// search box filters the indicator index as you type.

import {
  META, YEARS, SERIES, LIFE_EXPECTANCY, HEADLINES, SECTORS, AGE_GROUPS,
  PROVINCES, HEALTH, EDUCATION, ENERGY, ELECTRICITY_MIX, DIGITAL, TRADE,
  INDICATOR_INDEX,
} from './data.js';
import { barChart, lineChart, donutChart, hbarList } from './charts.js';

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function sectionTitle(title, intro) {
  const head = el('div', 'page-head');
  head.append(el('h1', null, title));
  if (intro) head.append(el('p', 'page-intro', intro));
  return head;
}

function sourceNote(text) {
  return el('p', 'source-note', text);
}

function figureCard(item) {
  const card = el('article', 'kpi');
  card.append(el('div', 'kpi-value', item.value));
  card.append(el('div', 'kpi-label', item.label));
  card.append(el('div', 'kpi-detail', item.detail));
  return card;
}

function chartCard(title, caption, chartNode) {
  const card = el('section', 'chart-card');
  card.append(el('h2', null, title));
  card.append(chartNode);
  if (caption) card.append(el('p', 'chart-caption', caption));
  return card;
}

function indicatorTable(rows) {
  const table = el('table', 'data-table');
  const head = document.createElement('thead');
  const headRow = document.createElement('tr');
  ['Indicator', 'Value', 'Year', 'Source'].forEach((h) => headRow.append(el('th', null, h)));
  head.append(headRow);
  table.append(head);
  const body = document.createElement('tbody');
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.append(el('td', null, row.label));
    tr.append(el('td', 'num', row.value));
    tr.append(el('td', 'num', row.year));
    tr.append(el('td', null, row.source));
    body.append(tr);
  });
  table.append(body);
  return table;
}

function fmtMillions(n) {
  return (n / 1000000).toFixed(1) + 'm';
}

// ---- Overview -------------------------------------------------------------
export function viewOverview() {
  const page = el('div', 'page');
  page.append(sectionTitle(
    'Iran in Numbers',
    'The national statistics explorer for the Islamic Republic of Iran — population, economy, health, education and energy, each figure with its source and year.',
  ));
  const kpis = el('div', 'kpi-grid');
  HEADLINES.forEach((h) => kpis.append(figureCard(h)));
  page.append(kpis);

  const charts = el('div', 'chart-grid');
  charts.append(chartCard(
    'Population, 2020–2025',
    'Total population, millions. Source: World Bank, World Development Indicators.',
    barChart(YEARS, SERIES.population.values, { title: 'Population of Iran, 2020 to 2025', decimals: 1 }),
  ));
  charts.append(chartCard(
    'Real GDP growth, 2020–2025',
    'Annual change in GDP, %. Source: World Bank, World Development Indicators.',
    barChart(YEARS, SERIES.gdpGrowth.values, { title: 'Real GDP growth of Iran, 2020 to 2025', decimals: 1, negativeColor: '#b3402a' }),
  ));
  page.append(charts);

  const glance = el('section', 'panel');
  glance.append(el('h2', null, 'Iran at a glance'));
  const facts = el('dl', 'facts');
  const fact = (term, value) => {
    facts.append(el('dt', null, term));
    facts.append(el('dd', null, value));
  };
  fact('Capital', META.capital);
  fact('Area', `${META.areaKm2.toLocaleString('en-GB')} km²`);
  fact('Currency', META.currency);
  fact('Official language', META.language);
  fact('Urban population', '76.9% of the total (2024, United Nations)');
  fact('Median age', '32.6 years (2024, United Nations)');
  glance.append(facts);
  glance.append(sourceNote('Area: World Bank, World Development Indicators, 2024.'));
  page.append(glance);

  const explore = el('section', 'panel');
  explore.append(el('h2', null, 'Explore the statistics'));
  const links = el('div', 'explore-links');
  const link = (href, title, text) => {
    const a = document.createElement('a');
    a.href = href;
    a.className = 'explore-link';
    a.append(el('strong', null, title), el('span', null, text));
    links.append(a);
  };
  link('#/economy', 'Economy', 'GDP, growth, inflation, jobs and trade');
  link('#/population', 'Population', 'Growth, age structure and the provinces');
  link('#/health', 'Health', 'Life expectancy, mortality and spending');
  link('#/education', 'Education', 'Enrolment, literacy and human development');
  link('#/energy', 'Energy', 'Oil, gas and electricity');
  link('#/search', 'Find an indicator', 'Search every figure on this site');
  explore.append(links);
  page.append(explore);
  page.append(sourceNote(`Figures last checked ${META.updated}. Every figure on this site names its source and year; see the Sources page for the full list.`));
  return page;
}

// ---- Economy --------------------------------------------------------------
const ECONOMY_SERIES = ['gdpBillionUsd', 'gdpGrowth', 'inflation', 'unemployment', 'gdpPerCapita', 'tradeBalance'];

export function viewEconomy() {
  const page = el('div', 'page');
  page.append(sectionTitle(
    'Economy',
    'How big the economy is, how fast it grows, what prices do, and who works. All series are calendar-year figures from the World Bank.',
  ));

  const switcher = el('div', 'switcher');
  switcher.append(el('span', 'switcher-label', 'Chart:'));
  const chartSlot = el('div', 'chart-slot');
  const caption = el('p', 'chart-caption');
  let current = 'gdpBillionUsd';
  const buttons = {};
  ECONOMY_SERIES.forEach((key) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'switch-btn';
    btn.textContent = SERIES[key].label;
    btn.setAttribute('aria-pressed', key === current ? 'true' : 'false');
    btn.addEventListener('click', () => {
      current = key;
      Object.entries(buttons).forEach(([k, b]) => b.setAttribute('aria-pressed', k === current ? 'true' : 'false'));
      drawChart();
    });
    buttons[key] = btn;
    switcher.append(btn);
  });
  function drawChart() {
    const s = SERIES[current];
    chartSlot.replaceChildren(
      current === 'gdpGrowth' || current === 'tradeBalance'
        ? barChart(YEARS, s.values, { title: `${s.label}, 2020 to 2025`, decimals: 1, negativeColor: '#b3402a' })
        : lineChart(YEARS, s.values, { title: `${s.label}, 2020 to 2025`, decimals: current === 'gdpPerCapita' ? 0 : 1 }),
    );
    caption.textContent = `${s.label}, ${s.unit}, 2020–2025. Source: ${s.source}.`;
  }
  drawChart();
  const chartCardEl = el('section', 'chart-card');
  chartCardEl.append(el('h2', null, 'The economy, year by year'));
  chartCardEl.append(switcher, chartSlot, caption);
  page.append(chartCardEl);

  const sectors = el('section', 'panel');
  sectors.append(el('h2', null, 'What the economy is made of'));
  const donutWrap = el('div', 'donut-wrap');
  const colors = ['#0e6b6b', '#c98a1b', '#4a7fb5'];
  donutWrap.append(donutChart(
    SECTORS.map((s, i) => ({ name: s.name, share: s.share, color: colors[i] })),
    { centre: '100%', centreSub: 'of GDP, 2023', title: 'Shares of GDP by sector, 2023' },
  ));
  const legend = el('ul', 'legend');
  SECTORS.forEach((s, i) => {
    const li = document.createElement('li');
    const swatch = el('span', 'swatch');
    swatch.style.background = colors[i];
    li.append(swatch, el('strong', null, `${s.name} — ${s.share}%`), el('span', null, ` ${s.note}`));
    legend.append(li);
  });
  donutWrap.append(legend);
  sectors.append(donutWrap);
  sectors.append(sourceNote('Shares of GDP, 2023 (rounded). Source: World Bank, World Development Indicators.'));
  page.append(sectors);

  const jobs = el('section', 'panel');
  jobs.append(el('h2', null, 'Jobs'));
  jobs.append(indicatorTable([
    { label: 'Unemployment', value: '8.3% of the labour force', year: '2025', source: 'World Bank / ILO' },
    { label: 'Youth unemployment (ages 15–24)', value: '21.9%', year: '2025', source: 'World Bank' },
    { label: 'Labour force participation', value: '41.2%', year: '2024', source: 'World Bank' },
    { label: 'Female labour force participation', value: '14.3%', year: '2024', source: 'World Bank' },
  ]));
  page.append(jobs);

  const trade = el('section', 'panel');
  trade.append(el('h2', null, 'Trade'));
  trade.append(indicatorTable(TRADE));
  page.append(trade);
  return page;
}

// ---- Population -----------------------------------------------------------
export function viewPopulation() {
  const page = el('div', 'page');
  page.append(sectionTitle(
    'Population',
    '92.4 million people in 2025, growing about 1% a year — a young country that is ageing, and three in four people live in cities.',
  ));
  const charts = el('div', 'chart-grid');
  charts.append(chartCard(
    'Population, 2020–2025',
    'Total population, millions. Source: World Bank, World Development Indicators.',
    lineChart(YEARS, SERIES.population.values, { title: 'Population of Iran, 2020 to 2025', decimals: 1 }),
  ));
  const ageCard = el('section', 'chart-card');
  ageCard.append(el('h2', null, 'Age structure, 2024'));
  ageCard.append(hbarList(AGE_GROUPS.map((g) => ({
    label: g.group, value: g.share, display: `${g.share}%`,
  })), { max: 50 }));
  ageCard.append(el('p', 'chart-caption', 'Share of the population in each age band. Source: United Nations, World Population Prospects 2024.'));
  charts.append(ageCard);
  page.append(charts);

  const provinces = el('section', 'panel');
  provinces.append(el('h2', null, 'Largest provinces'));
  const hint = el('p', 'table-hint', 'Click a column heading to sort the table.');
  provinces.append(hint);
  const table = el('table', 'data-table sortable');
  const headRow = document.createElement('tr');
  const cols = [
    { key: 'name', label: 'Province' },
    { key: 'capital', label: 'Capital' },
    { key: 'population', label: 'Population' },
  ];
  let sortKey = 'population';
  let sortDir = -1;
  const body = document.createElement('tbody');
  function renderRows() {
    const rows = [...PROVINCES].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'number') return (av - bv) * sortDir;
      return String(av).localeCompare(String(bv)) * sortDir;
    });
    body.replaceChildren();
    rows.forEach((p) => {
      const tr = document.createElement('tr');
      tr.append(el('td', null, p.name));
      tr.append(el('td', null, p.capital));
      tr.append(el('td', 'num', p.population.toLocaleString('en-GB')));
      body.append(tr);
    });
  }
  cols.forEach((col) => {
    const th = document.createElement('th');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sort-btn';
    btn.textContent = col.label;
    btn.addEventListener('click', () => {
      if (sortKey === col.key) sortDir = -sortDir;
      else { sortKey = col.key; sortDir = col.key === 'population' ? -1 : 1; }
      renderRows();
    });
    th.append(btn);
    headRow.append(th);
  });
  const head = document.createElement('thead');
  head.append(headRow);
  table.append(head, body);
  renderRows();
  provinces.append(table);
  provinces.append(sourceNote('Population by province, 2016 census. Source: Statistical Centre of Iran.'));
  page.append(provinces);
  return page;
}

// ---- Health ---------------------------------------------------------------
export function viewHealth() {
  const page = el('div', 'page');
  page.append(sectionTitle(
    'Health',
    'People in Iran live 77.7 years on average — up from 74.8 in the pandemic year of 2021 — and infant deaths keep falling.',
  ));
  const charts = el('div', 'chart-grid');
  charts.append(chartCard(
    'Life expectancy, 2019–2023',
    'Years at birth. The 2020–21 dip reflects the COVID-19 pandemic. Source: World Bank, World Development Indicators.',
    lineChart(Object.keys(LIFE_EXPECTANCY.values).map(Number), LIFE_EXPECTANCY.values, { title: 'Life expectancy at birth, 2019 to 2023', decimals: 1 }),
  ));
  const mortCard = el('section', 'chart-card');
  mortCard.append(el('h2', null, 'Mortality in brief'));
  mortCard.append(hbarList([
    { label: 'Infant mortality', value: 10.3, display: '10.3 per 1,000', color: '#0e6b6b' },
    { label: 'Maternal mortality', value: 16, display: '16 per 100,000', color: '#c98a1b' },
  ], { max: 20 }));
  mortCard.append(el('p', 'chart-caption', 'Infant mortality 2024, maternal mortality 2023. Sources: World Bank; World Health Organization.'));
  charts.append(mortCard);
  page.append(charts);

  const panel = el('section', 'panel');
  panel.append(el('h2', null, 'Health indicators'));
  panel.append(indicatorTable(HEALTH));
  page.append(panel);
  return page;
}

// ---- Education ------------------------------------------------------------
export function viewEducation() {
  const page = el('div', 'page');
  page.append(sectionTitle(
    'Education',
    'School is near-universal for children — primary enrolment runs above 100% of the age group — and almost every young person can read and write.',
  ));
  const charts = el('div', 'chart-grid');
  const enrolCard = el('section', 'chart-card');
  enrolCard.append(el('h2', null, 'Enrolment, 2023'));
  enrolCard.append(hbarList([
    { label: 'Primary (gross)', value: 102.0, display: '102.0%', color: '#0e6b6b' },
    { label: 'Secondary (gross)', value: 85.2, display: '85.2%', color: '#4a7fb5' },
  ], { max: 110 }));
  enrolCard.append(el('p', 'chart-caption', 'Gross enrolment counts every pupil against the age group, so it can pass 100%. Source: World Bank, 2023.'));
  charts.append(enrolCard);
  const litCard = el('section', 'chart-card');
  litCard.append(el('h2', null, 'Literacy'));
  litCard.append(hbarList([
    { label: 'Youth (15–24)', value: 99.2, display: '99.2%', color: '#0e6b6b' },
    { label: 'Adults (15+)', value: 88.7, display: '88.7%', color: '#c98a1b' },
  ], { max: 100 }));
  litCard.append(el('p', 'chart-caption', 'Youth literacy 2023, adult literacy 2022. Source: UNESCO Institute for Statistics.'));
  charts.append(litCard);
  page.append(charts);

  const panel = el('section', 'panel');
  panel.append(el('h2', null, 'Education indicators'));
  panel.append(indicatorTable(EDUCATION));
  page.append(panel);
  return page;
}

// ---- Energy ---------------------------------------------------------------
export function viewEnergy() {
  const page = el('div', 'page');
  page.append(sectionTitle(
    'Energy',
    'One of the world’s largest oil and gas producers: the fourth-largest proved oil reserves and the second-largest gas reserves on earth.',
  ));
  const charts = el('div', 'chart-grid');
  const mixCard = el('section', 'chart-card');
  mixCard.append(el('h2', null, 'How electricity is made, 2023'));
  mixCard.append(hbarList(ELECTRICITY_MIX.map((m) => ({
    label: m.source, value: m.share, display: `${m.share}%`,
  })), { max: 100 }));
  mixCard.append(el('p', 'chart-caption', 'Approximate shares of electricity generation. Source: Ember Electricity Data Explorer, 2023.'));
  charts.append(mixCard);
  const resCard = el('section', 'chart-card');
  resCard.append(el('h2', null, 'Reserves in brief'));
  resCard.append(hbarList([
    { label: 'Oil reserves', value: 208.6, display: '208.6 bn barrels', color: '#0e6b6b' },
    { label: 'Gas reserves', value: 32.1, display: '32.1 trillion m³', color: '#c98a1b' },
  ], { max: 250 }));
  resCard.append(el('p', 'chart-caption', 'Proved reserves, 2024. Source: OPEC Annual Statistical Bulletin. The two bars use different units — read the labels, not the lengths.'));
  charts.append(resCard);
  page.append(charts);

  const panel = el('section', 'panel');
  panel.append(el('h2', null, 'Energy indicators'));
  panel.append(indicatorTable(ENERGY));
  page.append(panel);
  return page;
}

// ---- Search ---------------------------------------------------------------
export function viewSearch() {
  const page = el('div', 'page');
  page.append(sectionTitle(
    'Find an indicator',
    'Every figure on this site, in one list. Type to filter it.',
  ));
  const box = el('div', 'search-box');
  const input = document.createElement('input');
  input.type = 'search';
  input.placeholder = 'Search indicators — try “inflation”, “literacy” or “oil”…';
  input.setAttribute('aria-label', 'Search indicators');
  box.append(input);
  const count = el('p', 'search-count');
  page.append(box, count);
  const results = el('div', 'search-results');
  page.append(results);
  function render(query) {
    const q = query.trim().toLowerCase();
    const matches = INDICATOR_INDEX.filter((item) => !q
      || item.label.toLowerCase().includes(q)
      || item.value.toLowerCase().includes(q)
      || item.source.toLowerCase().includes(q)
      || item.section.toLowerCase().includes(q));
    count.textContent = `${matches.length} of ${INDICATOR_INDEX.length} indicators`;
    results.replaceChildren();
    if (matches.length === 0) {
      results.append(el('p', 'search-empty', 'No indicator matches that search. Try a shorter word.'));
      return;
    }
    matches.forEach((item) => {
      const row = el('div', 'search-row');
      row.append(el('span', 'search-section', item.section));
      row.append(el('strong', 'search-label', item.label));
      row.append(el('span', 'search-value', item.value));
      row.append(el('span', 'search-meta', `${item.year} · ${item.source}`));
      results.append(row);
    });
  }
  input.addEventListener('input', () => render(input.value));
  render('');
  return page;
}

// ---- Sources --------------------------------------------------------------
export function viewSources() {
  const page = el('div', 'page');
  page.append(sectionTitle(
    'Sources & method',
    'Where every number on this site comes from, and how to cite it.',
  ));
  const method = el('section', 'panel');
  method.append(el('h2', null, 'How this site works'));
  method.append(el('p', null, 'Iran in Numbers is a small, original statistics site. It is built from published figures, not scraped from any other statistics site: each figure is written into the site’s own data file with the publisher and year it belongs to, and the pages show that label beside the number.'));
  method.append(el('p', null, 'Series that run across years are calendar-year figures, mostly from the World Bank’s World Development Indicators (CC BY 4.0). Where two publishers disagree — GDP in dollars, for example, moves with the exchange rate — the site says which publisher the figure comes from, so you can check it.'));
  method.append(el('p', null, 'The site works entirely offline: every page, chart and figure is a file of the site itself, and it makes no network request.'));
  page.append(method);

  const list = el('section', 'panel');
  list.append(el('h2', null, 'Publishers used'));
  const ul = document.createElement('ul');
  ul.className = 'source-list';
  [
    'World Bank, World Development Indicators — population, GDP, growth, inflation, unemployment, trade, health and education series (2020–2025, as labelled).',
    'International Labour Organization, modelled estimates via the World Bank — unemployment (2020–2025).',
    'United Nations, World Population Prospects 2024 — age structure, median age, urban share.',
    'Statistical Centre of Iran, Population and Housing Census 2016 — populations of the ten largest provinces.',
    'World Health Organization — maternal mortality, 2023.',
    'UNESCO Institute for Statistics — youth and adult literacy.',
    'UNDP Human Development Report 2023/24 — Human Development Index and mean years of schooling.',
    'OPEC Annual Statistical Bulletin 2025 — crude oil production and proved oil and gas reserves, 2024.',
    'Energy Institute, Statistical Review of World Energy — natural gas production, 2023.',
    'Ember Electricity Data Explorer — electricity generation and mix, 2023.',
    'International Monetary Fund — government debt, 2025; GDP (PPP) estimates, 2024.',
  ].forEach((text) => ul.append(el('li', null, text)));
  list.append(ul);
  page.append(list);

  const cite = el('section', 'panel');
  cite.append(el('h2', null, 'How to cite a figure'));
  cite.append(el('p', null, 'Quote the figure, its year and its publisher — for example: “Iran’s population was 92.4 million in 2025 (World Bank, World Development Indicators).” Figures change as publishers revise them; the year on the label is the year the figure describes, not the year this site was made.'));
  cite.append(el('p', null, 'If a figure looks wrong, check the publisher first: the site copies published values, and publishers sometimes restate earlier years.'));
  page.append(cite);
  return page;
}

export { fmtMillions };
