// Iran in Numbers — the figures behind the site.
//
// Every number here is a real published figure, each labelled with its
// source and year where it is shown. The bulk of the series comes from the
// World Bank's World Development Indicators (CC BY 4.0); the remaining
// figures name their own publisher. Where a value is rounded for display,
// the exact value lives in the series below.

export const META = {
  country: 'Iran',
  countryFull: 'Islamic Republic of Iran',
  capital: 'Tehran',
  currency: 'Iranian rial (IRR)',
  language: 'Persian (Farsi)',
  areaKm2: 1648195,
  areaSource: 'World Bank, World Development Indicators, 2024',
  updated: '28 November 2026',
};

// Yearly series, 2020–2025. Source: World Bank, World Development Indicators.
export const YEARS = [2020, 2021, 2022, 2023, 2024, 2025];

export const SERIES = {
  gdpBillionUsd: {
    label: 'GDP, current US$',
    unit: 'US$ billion',
    source: 'World Bank, World Development Indicators',
    values: { 2020: 280.9, 2021: 407.4, 2022: 422.7, 2023: 457.5, 2024: 475.3, 2025: 362.7 },
  },
  gdpGrowth: {
    label: 'Real GDP growth',
    unit: '% per year',
    source: 'World Bank, World Development Indicators',
    values: { 2020: 4.4, 2021: 4.1, 2022: 4.4, 2023: 5.3, 2024: 3.7, 2025: -2.8 },
  },
  gdpPerCapita: {
    label: 'GDP per capita, current US$',
    unit: 'US$',
    source: 'World Bank, World Development Indicators',
    values: { 2020: 3203, 2021: 4605, 2022: 4721, 2023: 5049, 2024: 5190, 2025: 3924 },
  },
  inflation: {
    label: 'Consumer price inflation',
    unit: '% per year (annual average)',
    source: 'World Bank, World Development Indicators',
    values: { 2020: 30.6, 2021: 43.4, 2022: 43.5, 2023: 44.6, 2024: 32.5, 2025: 42.2 },
  },
  unemployment: {
    label: 'Unemployment, ILO modelled estimate',
    unit: '% of labour force',
    source: 'World Bank / International Labour Organization',
    values: { 2020: 9.7, 2021: 9.3, 2022: 9.1, 2023: 8.1, 2024: 8.1, 2025: 8.3 },
  },
  population: {
    label: 'Total population',
    unit: 'million people',
    source: 'World Bank, World Development Indicators',
    values: { 2020: 87.7, 2021: 88.5, 2022: 89.5, 2023: 90.6, 2024: 91.6, 2025: 92.4 },
  },
  tradeBalance: {
    label: 'Trade balance, goods and services',
    unit: 'US$ billion',
    source: 'World Bank, World Development Indicators',
    values: { 2020: -20.0, 2021: 5.6, 2022: 9.4, 2023: -7.1, 2024: -23.6, 2025: -31.7 },
  },
};

// Life expectancy, 2019–2023. Source: World Bank, World Development Indicators.
// The 2020–21 dip reflects the COVID-19 pandemic.
export const LIFE_EXPECTANCY = {
  label: 'Life expectancy at birth',
  unit: 'years',
  source: 'World Bank, World Development Indicators',
  values: { 2019: 76.7, 2020: 75.8, 2021: 74.8, 2022: 76.9, 2023: 77.7 },
};

// Headline indicators shown on the overview page.
export const HEADLINES = [
  { key: 'population', value: '92.4m', label: 'Population', detail: '2025 · World Bank', series: 'population', year: 2025 },
  { key: 'gdp', value: '$362.7bn', label: 'GDP', detail: '2025 · World Bank', series: 'gdpBillionUsd', year: 2025 },
  { key: 'gdpPerCapita', value: '$3,924', label: 'GDP per person', detail: '2025 · World Bank', series: 'gdpPerCapita', year: 2025 },
  { key: 'inflation', value: '42.2%', label: 'Inflation', detail: '2025 average · World Bank', series: 'inflation', year: 2025 },
  { key: 'unemployment', value: '8.3%', label: 'Unemployment', detail: '2025 · ILO estimate', series: 'unemployment', year: 2025 },
  { key: 'lifeExpectancy', value: '77.7 yrs', label: 'Life expectancy', detail: '2023 · World Bank', series: null, year: 2023 },
];

// Shares of GDP by sector, 2023 (rounded). Source: World Bank, World Development Indicators.
export const SECTORS = [
  { name: 'Services', share: 52, note: 'About half of the economy' },
  { name: 'Industry', share: 37, note: 'Includes oil, gas and manufacturing' },
  { name: 'Agriculture', share: 11, note: 'Farming, forestry and fishing' },
];

// Age structure, 2024. Source: United Nations, World Population Prospects 2024.
export const AGE_GROUPS = [
  { group: '0–14 years', share: 23 },
  { group: '15–24 years', share: 14 },
  { group: '25–54 years', share: 45 },
  { group: '55–64 years', share: 10 },
  { group: '65+ years', share: 8 },
];

// Largest provinces by population, 2016 census.
// Source: Statistical Centre of Iran, Population and Housing Census 2016.
export const PROVINCES = [
  { name: 'Tehran', population: 13267637, capital: 'Tehran' },
  { name: 'Razavi Khorasan', population: 6434501, capital: 'Mashhad' },
  { name: 'Isfahan', population: 5120850, capital: 'Isfahan' },
  { name: 'Fars', population: 4851274, capital: 'Shiraz' },
  { name: 'Khuzestan', population: 4710509, capital: 'Ahvaz' },
  { name: 'East Azerbaijan', population: 3909652, capital: 'Tabriz' },
  { name: 'Mazandaran', population: 3283582, capital: 'Sari' },
  { name: 'West Azerbaijan', population: 3265219, capital: 'Urmia' },
  { name: 'Kerman', population: 3164718, capital: 'Kerman' },
  { name: 'Gilan', population: 2530696, capital: 'Rasht' },
];

// Health indicators. Each names its source and year.
export const HEALTH = [
  { label: 'Life expectancy at birth', value: '77.7 years', year: '2023', source: 'World Bank' },
  { label: 'Infant mortality', value: '10.3 per 1,000 live births', year: '2024', source: 'World Bank' },
  { label: 'Maternal mortality', value: '16 per 100,000 live births', year: '2023', source: 'World Health Organization' },
  { label: 'Health spending', value: '6.0% of GDP', year: '2023', source: 'World Bank' },
  { label: 'Physicians', value: '1.6 per 1,000 people', year: '2021', source: 'World Bank' },
  { label: 'Hospital beds', value: '1.7 per 1,000 people', year: '2021', source: 'World Bank' },
];

// Education indicators. Each names its source and year.
export const EDUCATION = [
  { label: 'Primary school enrolment (gross)', value: '102.0%', year: '2023', source: 'World Bank' },
  { label: 'Secondary school enrolment (gross)', value: '85.2%', year: '2023', source: 'World Bank' },
  { label: 'Youth literacy (ages 15–24)', value: '99.2%', year: '2023', source: 'UNESCO Institute for Statistics' },
  { label: 'Adult literacy (ages 15+)', value: '88.7%', year: '2022', source: 'UNESCO Institute for Statistics' },
  { label: 'Mean years of schooling', value: '10.6 years', year: '2023', source: 'UNDP Human Development Report' },
  { label: 'Human Development Index', value: '0.780 (rank 76 of 193)', year: '2023/24', source: 'UNDP Human Development Report' },
];

// Energy indicators. Each names its source and year.
export const ENERGY = [
  { label: 'Electricity generated', value: '≈ 374 TWh', year: '2023', source: 'Ember Electricity Data Explorer' },
  { label: 'Crude oil production', value: '3.3 million barrels/day', year: '2024', source: 'OPEC Annual Statistical Bulletin' },
  { label: 'Proved crude oil reserves', value: '208.6 billion barrels', year: '2024', source: 'OPEC Annual Statistical Bulletin' },
  { label: 'Natural gas production', value: '≈ 252 billion m³', year: '2023', source: 'Energy Institute Statistical Review' },
  { label: 'Proved natural gas reserves', value: '32.1 trillion m³', year: '2024', source: 'OPEC Annual Statistical Bulletin' },
  { label: 'Renewables share of electricity', value: '≈ 1%', year: '2023', source: 'Ember Electricity Data Explorer' },
];

// Electricity generation mix, 2023 (approximate shares). Source: Ember.
export const ELECTRICITY_MIX = [
  { source: 'Natural gas', share: 81 },
  { source: 'Oil', share: 10 },
  { source: 'Hydropower', share: 7 },
  { source: 'Other renewables', share: 1 },
  { source: 'Nuclear & other', share: 1 },
];

// Digital life indicators. Source: World Bank, World Development Indicators.
export const DIGITAL = [
  { label: 'People using the internet', value: '85.3%', year: '2024', source: 'World Bank' },
  { label: 'Mobile phone subscriptions', value: '174 per 100 people', year: '2024', source: 'World Bank' },
  { label: 'Fixed broadband subscriptions', value: '12.1 per 100 people', year: '2024', source: 'World Bank' },
];

// Trade indicators. Source: World Bank, World Development Indicators.
export const TRADE = [
  { label: 'Exports of goods and services', value: '23.6% of GDP', year: '2024', source: 'World Bank' },
  { label: 'Imports of goods and services', value: '28.5% of GDP', year: '2024', source: 'World Bank' },
  { label: 'Trade balance', value: '−$31.7 billion', year: '2025', source: 'World Bank' },
  { label: 'Government debt', value: '35.6% of GDP', year: '2025', source: 'International Monetary Fund' },
];

// Every indicator on the site, for the search page. One line each:
// label, value, year, source, section.
export const INDICATOR_INDEX = [
  ...HEADLINES.map((h) => ({ label: h.label, value: h.value, year: String(h.year), source: 'World Bank', section: 'Overview' })),
  { label: 'GDP (PPP)', value: '$1.49 trillion', year: '2024', source: 'IMF / CIA World Factbook estimate', section: 'Economy' },
  { label: 'GDP per capita (PPP)', value: '$16,200', year: '2024', source: 'IMF / CIA World Factbook estimate', section: 'Economy' },
  { label: 'Youth unemployment (ages 15–24)', value: '21.9%', year: '2025', source: 'World Bank', section: 'Economy' },
  { label: 'Labour force participation', value: '41.2%', year: '2024', source: 'World Bank', section: 'Economy' },
  { label: 'Urban population', value: '76.9% of total', year: '2024', source: 'United Nations', section: 'Population' },
  { label: 'Median age', value: '32.6 years', year: '2024', source: 'United Nations', section: 'Population' },
  { label: 'Population growth', value: '1.05% per year', year: '2024', source: 'World Bank', section: 'Population' },
  ...HEALTH.map((h) => ({ label: h.label, value: h.value, year: h.year, source: h.source, section: 'Health' })),
  ...EDUCATION.map((e) => ({ label: e.label, value: e.value, year: e.year, source: e.source, section: 'Education' })),
  ...ENERGY.map((e) => ({ label: e.label, value: e.value, year: e.year, source: e.source, section: 'Energy' })),
  ...DIGITAL.map((d) => ({ label: d.label, value: d.value, year: d.year, source: d.source, section: 'Digital' })),
  ...TRADE.map((t) => ({ label: t.label, value: t.value, year: t.year, source: t.source, section: 'Trade' })),
];
