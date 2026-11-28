// national.js — Indonesia's headline indicators, 2020–2024.
// Every value below was checked against a published source before it was
// written here; each series names its source and the year it covers, and the
// Sources page lists the publisher for every figure on this site.
export const YEARS = [2020, 2021, 2022, 2023, 2024];

// Population, millions, mid-year. Source: BPS (Statistics Indonesia),
// population projection 2020–2050; 2024: 281.6 million.
export const POPULATION = {
  label: 'Population',
  unit: 'million people',
  source: 'BPS, Population Projection 2020–2050',
  values: { 2020: 270.2, 2021: 272.3, 2022: 274.9, 2023: 278.7, 2024: 281.6 },
};

// Real GDP growth, percent year on year. Source: BPS national accounts.
export const GDP_GROWTH = {
  label: 'Real GDP growth',
  unit: '% per year',
  source: 'BPS, National Accounts (GDP release, Feb 2025)',
  values: { 2020: -2.07, 2021: 3.69, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
};

// Nominal GDP, trillion rupiah. Source: BPS; 2024: Rp22,139 trillion.
export const GDP_NOMINAL = {
  label: 'Nominal GDP',
  unit: 'Rp trillion',
  source: 'BPS, National Accounts (GDP release, Feb 2025)',
  values: { 2020: 15443, 2021: 16977, 2022: 19588, 2023: 20892, 2024: 22139 },
};

// GDP per capita, current US dollars. Source: World Bank, WDI.
export const GDP_PER_CAPITA_USD = {
  label: 'GDP per capita',
  unit: 'US$',
  source: 'World Bank, World Development Indicators',
  values: { 2020: 3872, 2021: 4293, 2022: 4726, 2023: 4860, 2024: 4933 },
};

// Consumer-price inflation, annual average, percent. Source: BPS.
export const INFLATION = {
  label: 'Inflation (CPI, annual average)',
  unit: '% per year',
  source: 'BPS, Consumer Price Index',
  values: { 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
};

// Open unemployment rate, percent of labour force. Source: BPS Sakernas.
// 2024 figure is February 2024.
export const UNEMPLOYMENT = {
  label: 'Open unemployment rate',
  unit: '% of labour force',
  source: 'BPS, National Labour Force Survey (Sakernas)',
  values: { 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.82 },
};

// Poverty headcount, percent of population, March each year. Source: BPS.
export const POVERTY = {
  label: 'Poverty rate (March)',
  unit: '% of population',
  source: 'BPS, National Socio-Economic Survey (Susenas)',
  values: { 2020: 9.78, 2021: 10.14, 2022: 9.54, 2023: 9.36, 2024: 9.03 },
};

// Health and education indicators, 2020–2024. Sources: BPS Human
// Development Index release No. 85/11/Th.XXVII (15 Nov 2024) and UNESCO.
export const LIFE_EXPECTANCY = {
  label: 'Life expectancy at birth',
  unit: 'years',
  source: 'BPS, Human Development Index 2024 release',
  values: { 2020: 73.37, 2021: 73.46, 2022: 73.7, 2023: 73.93, 2024: 74.15 },
};

export const EXPECTED_SCHOOLING = {
  label: 'Expected years of schooling',
  unit: 'years',
  source: 'BPS, Human Development Index 2024 release',
  values: { 2020: 12.98, 2021: 13.08, 2022: 13.1, 2023: 13.15, 2024: 13.21 },
};

export const MEAN_SCHOOLING = {
  label: 'Mean years of schooling (age 25+)',
  unit: 'years',
  source: 'BPS, Human Development Index 2024 release',
  values: { 2020: 8.48, 2021: 8.54, 2022: 8.69, 2023: 8.77, 2024: 8.85 },
};

// Single-year headline facts for 2024, each with its source.
export const FACTS_2024 = [
  { label: 'Population', value: '281.6 million', note: '4th largest in the world', source: 'BPS, 2024' },
  { label: 'Nominal GDP', value: 'Rp 22,139 trillion', note: 'US$ 1.40 trillion', source: 'BPS, 2024' },
  { label: 'GDP per capita', value: 'Rp 78.62 million', note: 'US$ 4,960', source: 'BPS, 2024' },
  { label: 'Human Development Index', value: '75.02', note: 'up 0.63 points on 2023', source: 'BPS, 2024' },
  { label: 'Life expectancy', value: '74.15 years', note: 'at birth', source: 'BPS, 2024' },
  { label: 'Adult literacy', value: '96%', note: 'adults aged 15 and over', source: 'UNESCO, 2020' },
  { label: 'Urban population', value: '59.2%', note: 'of the total population', source: 'World Bank, 2024' },
  { label: 'Fertility rate', value: '2.12', note: 'births per woman', source: 'World Bank, 2024' },
  { label: 'Land area', value: '1,916,907 km²', note: '14th largest country by area', source: 'World Bank, 2024' },
  { label: 'Population density', value: '149 people/km²', note: 'of land area', source: 'World Bank, 2024' },
  { label: 'Median age', value: '29.8 years', note: 'half the population is younger', source: 'World Bank, 2023' },
  { label: 'Provinces', value: '38', note: 'first-level divisions', source: 'BPS, 2024' },
];

// How to read a series: the year selector on every page re-renders the
// cards and charts for the chosen year, so one page answers "what was it
// in 2021?" as well as "what is it now?".
export function valueInYear(series, year) {
  return series.values[year];
}

export function changeSince(series, fromYear, toYear) {
  const a = series.values[fromYear];
  const b = series.values[toYear];
  if (a === undefined || b === undefined) return null;
  return b - a;
}
