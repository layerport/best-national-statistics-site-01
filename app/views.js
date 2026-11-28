// views.js — one render function per hash route. Each view is plain HTML
// built from the data files, with its charts drawn by charts.js. Nothing
// here fetches anything: every figure comes from app/data/*.js.
import { YEARS, POPULATION, GDP_GROWTH, GDP_NOMINAL, GDP_PER_CAPITA_USD, INFLATION, UNEMPLOYMENT, POVERTY, LIFE_EXPECTANCY, EXPECTED_SCHOOLING, MEAN_SCHOOLING, FACTS_2024, valueInYear, changeSince } from './data/national.js';
import { PROVINCES, PROVINCE_SOURCE, NATIONAL_POPULATION_2024, shareOfNational, topFive, findProvince } from './data/provinces.js';
import { lineChart, barChart, donutChart, esc } from './charts.js';

export function fmtNum(n, decimals) {
  return Number(n).toLocaleString('en-US', { minimumFractionDigits: decimals || 0, maximumFractionDigits: decimals || 0 });
}

export function fmtSigned(n, decimals) {
  const sign = n > 0 ? '+' : '';
  return sign + fmtNum(n, decimals);
}

function sourceLine(series) {
  return `<p class="src">Source: ${esc(series.source)} · ${YEARS[0]}–${YEARS[YEARS.length - 1]}</p>`;
}

function kpiCard(series, year) {
  const v = valueInYear(series, year);
  const prev = valueInYear(series, year - 1);
  const delta = prev === undefined ? null : v - prev;
  const deltaText = delta === null ? '' : `<span class="delta">${fmtSigned(delta, 2)} vs ${year - 1}</span>`;
  return `<article class="kpi"><p class="kpi-label">${esc(series.label)}</p><p class="kpi-value">${fmtNum(v, 2)} <span class="kpi-unit">${esc(series.unit)}</span></p><p class="kpi-meta">${deltaText}</p><p class="kpi-src">${esc(series.source)}</p></article>`;
}

function yearPicker(year) {
  return `<label class="picker">Year <select id="year-select" aria-label="Choose year">${YEARS.map((y) => `<option value="${y}"${y === year ? ' selected' : ''}>${y}</option>`).join('')}</select></label>`;
}

export function viewOverview(state) {
  const year = state.year;
  const cards = [POPULATION, GDP_GROWTH, INFLATION, UNEMPLOYMENT, POVERTY, LIFE_EXPECTANCY]
    .map((s) => kpiCard(s, year)).join('');
  const top = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 8);
  return `
  <section class="hero"><p class="eyebrow">Indonesia · 38 provinces · 17,000+ islands</p>
  <h1>Indonesia in numbers</h1>
  <p class="lede">The country's people, economy, health, schooling and work — every figure with its source and year, updated from the latest official releases.</p>
  <p class="hero-facts"><strong>${fmtNum(POPULATION.values[2024], 1)} million</strong> people · <strong>${fmtNum(GDP_GROWTH.values[2024], 2)}%</strong> GDP growth · <strong>${fmtNum(POVERTY.values[2024], 2)}%</strong> in poverty · <strong>${fmtNum(LIFE_EXPECTANCY.values[2024], 2)} yrs</strong> life expectancy — all 2024, BPS.</p></section>
  <section class="controls"><h2>Headline indicators</h2>${yearPicker(year)}</section>
  <section class="kpi-grid">${cards}</section>
  <section class="panel"><h2>GDP growth, 2020–2024</h2>
  ${lineChart(GDP_GROWTH, YEARS, year)}
  ${sourceLine(GDP_GROWTH)}
  <p>Growth stayed above 5% for three straight years after the 2020 contraction of ${fmtNum(GDP_GROWTH.values[2020], 2)}%. Nominal GDP reached Rp ${fmtNum(GDP_NOMINAL.values[2024])} trillion in 2024.</p></section>
  <section class="panel"><h2>Most populous provinces</h2>
  ${barChart(top.map((p) => ({ name: p.name, value: p.population })), (v) => fmtNum(v / 1e6, 1) + 'm', null)}
  <p class="src">Source: ${esc(PROVINCE_SOURCE)}</p>
  <p><a class="btn" href="#/regions">See all provinces →</a></p></section>`;
}

export function viewPopulation(state) {
  const year = state.year;
  return `
  <section><h1>Population</h1><p class="lede">Indonesia is the world's fourth most populous country. Growth has slowed to about 1% a year as fertility falls.</p></section>
  <section class="controls"><h2>Population by year</h2>${yearPicker(year)}</section>
  <section class="kpi-grid">${kpiCard(POPULATION, year)}</section>
  <section class="panel"><h2>Population, 2020–2024</h2>
  ${lineChart(POPULATION, YEARS, year)}
  ${sourceLine(POPULATION)}
  <p>From ${fmtNum(POPULATION.values[2020], 1)} million in 2020 to ${fmtNum(POPULATION.values[2024], 1)} million in 2024 — an increase of ${fmtNum(changeSince(POPULATION, 2020, 2024), 1)} million people in four years. The 2020 Population Census counted 270.2 million.</p></section>
  <section class="panel"><h2>At a glance, 2024</h2>
  <table class="facts"><tbody>
  <tr><th>Urban share</th><td>59.2% of people live in urban areas</td><td>World Bank, 2024</td></tr>
  <tr><th>Median age</th><td>29.8 years</td><td>World Bank, 2023</td></tr>
  <tr><th>Fertility rate</th><td>2.12 births per woman</td><td>World Bank, 2024</td></tr>
  <tr><th>Density</th><td>149 people per km² of land</td><td>World Bank, 2024</td></tr>
  <tr><th>Largest province</th><td>West Java — 50.3 million people</td><td>${esc(PROVINCE_SOURCE)}</td></tr>
  </tbody></table></section>`;
}

export function viewEconomy(state) {
  const year = state.year;
  const metric = state.metric || 'growth';
  const series = metric === 'inflation' ? INFLATION : metric === 'gdp' ? GDP_NOMINAL : GDP_GROWTH;
  const title = metric === 'inflation' ? 'Inflation (CPI), 2020–2024' : metric === 'gdp' ? 'Nominal GDP, 2020–2024' : 'Real GDP growth, 2020–2024';
  return `
  <section><h1>Economy</h1><p class="lede">Southeast Asia's largest economy: Rp 22,139 trillion of output in 2024, growing 5.03% in real terms.</p></section>
  <section class="controls"><h2>Economy by year</h2>${yearPicker(year)}
  <span class="toggles" role="group" aria-label="Choose chart metric">
  <button data-metric="growth" class="${metric === 'growth' ? 'on' : ''}">GDP growth</button>
  <button data-metric="inflation" class="${metric === 'inflation' ? 'on' : ''}">Inflation</button>
  <button data-metric="gdp" class="${metric === 'gdp' ? 'on' : ''}">Nominal GDP</button>
  </span></section>
  <section class="kpi-grid">${kpiCard(GDP_GROWTH, year)}${kpiCard(GDP_NOMINAL, year)}${kpiCard(GDP_PER_CAPITA_USD, year)}${kpiCard(INFLATION, year)}</section>
  <section class="panel"><h2>${title}</h2>
  ${lineChart(series, YEARS, year)}
  ${sourceLine(series)}
  <p>Inflation fell to ${fmtNum(INFLATION.values[2024], 2)}% in 2024 after the 2022 spike of ${fmtNum(INFLATION.values[2022], 2)}%. GDP per capita reached US$ ${fmtNum(GDP_PER_CAPITA_USD.values[2024])} in 2024, up from US$ ${fmtNum(GDP_PER_CAPITA_USD.values[2020])} in 2020.</p></section>
  <section class="panel"><h2>GDP per capita, 2020–2024 (US$)</h2>
  ${barChart(YEARS.map((y) => ({ name: String(y), value: GDP_PER_CAPITA_USD.values[y] })), (v) => '$' + fmtNum(v), null)}
  <p class="src">Source: World Bank, World Development Indicators</p></section>`;
}

export function viewHealth(state) {
  const year = state.year;
  return `
  <section><h1>Health</h1><p class="lede">Indonesians born in 2024 can expect to live 74.15 years — 0.78 years longer than those born in 2020.</p></section>
  <section class="controls"><h2>Health by year</h2>${yearPicker(year)}</section>
  <section class="kpi-grid">${kpiCard(LIFE_EXPECTANCY, year)}</section>
  <section class="panel"><h2>Life expectancy at birth, 2020–2024</h2>
  ${lineChart(LIFE_EXPECTANCY, YEARS, year)}
  ${sourceLine(LIFE_EXPECTANCY)}
  <p>Life expectancy rose every year from 2020 to 2024. The Human Development Index reached 75.02 in 2024, up 0.63 points on 2023 (BPS release No. 85/11/Th.XXVII, 15 Nov 2024).</p></section>
  <section class="panel"><h2>What drives the HDI</h2>
  <table class="facts"><tbody>
  <tr><th>Life expectancy</th><td>74.15 years in 2024 (73.37 in 2020)</td><td>BPS, 2024</td></tr>
  <tr><th>Expected schooling</th><td>13.21 years in 2024</td><td>BPS, 2024</td></tr>
  <tr><th>Mean schooling</th><td>8.85 years in 2024 (age 25+)</td><td>BPS, 2024</td></tr>
  <tr><th>HDI</th><td>75.02 in 2024; 74.39 in 2023</td><td>BPS, 2024</td></tr>
  </tbody></table></section>`;
}

export function viewEducation(state) {
  const year = state.year;
  return `
  <section><h1>Education</h1><p class="lede">Schooling keeps lengthening: children starting school in 2024 can expect 13.21 years of education.</p></section>
  <section class="controls"><h2>Education by year</h2>${yearPicker(year)}</section>
  <section class="kpi-grid">${kpiCard(EXPECTED_SCHOOLING, year)}${kpiCard(MEAN_SCHOOLING, year)}</section>
  <section class="panel"><h2>Expected years of schooling, 2020–2024</h2>
  ${lineChart(EXPECTED_SCHOOLING, YEARS, year)}
  ${sourceLine(EXPECTED_SCHOOLING)}
  <p>Mean years of schooling for adults aged 25 and over rose from ${fmtNum(MEAN_SCHOOLING.values[2020], 2)} years in 2020 to ${fmtNum(MEAN_SCHOOLING.values[2024], 2)} in 2024. Adult literacy stands at 96% (UNESCO, 2020).</p></section>
  <section class="panel"><h2>Schooling in 2024</h2>
  <table class="facts"><tbody>
  <tr><th>Expected years of schooling</th><td>13.21 years</td><td>BPS, 2024</td></tr>
  <tr><th>Mean years of schooling (25+)</th><td>8.85 years</td><td>BPS, 2024</td></tr>
  <tr><th>Adult literacy (15+)</th><td>96%</td><td>UNESCO, 2020</td></tr>
  </tbody></table></section>`;
}

export function viewEmployment(state) {
  const year = state.year;
  return `
  <section><h1>Employment</h1><p class="lede">Unemployment fell below its pre-pandemic level: 4.82% in February 2024, down from 7.07% in 2020.</p></section>
  <section class="controls"><h2>Employment by year</h2>${yearPicker(year)}</section>
  <section class="kpi-grid">${kpiCard(UNEMPLOYMENT, year)}${kpiCard(POVERTY, year)}</section>
  <section class="panel"><h2>Open unemployment rate, 2020–2024</h2>
  ${lineChart(UNEMPLOYMENT, YEARS, year)}
  ${sourceLine(UNEMPLOYMENT)}
  <p>The labour market recovered steadily after 2020. The 2024 figure is the February 2024 Sakernas round.</p></section>
  <section class="panel"><h2>Poverty rate (March), 2020–2024</h2>
  ${barChart(YEARS.map((y) => ({ name: String(y), value: POVERTY.values[y] })), (v) => fmtNum(v, 2) + '%', null)}
  ${sourceLine(POVERTY)}
  <p>Poverty fell to ${fmtNum(POVERTY.values[2024], 2)}% in March 2024 — about 25.2 million people below the national poverty line (World Bank Poverty &amp; Equity Brief, Oct 2024, citing BPS).</p></section>`;
}

export function viewRegions(state) {
  const query = (state.query || '').toLowerCase();
  const sort = state.sort || 'population';
  const selected = findProvince(state.province || 'West Java') || PROVINCES[0];
  let rows = PROVINCES.filter((p) => !query || p.name.toLowerCase().includes(query) || p.capital.toLowerCase().includes(query) || p.island.toLowerCase().includes(query));
  rows = [...rows].sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : sort === 'density' ? b.density - a.density : b.population - a.population);
  const five = topFive();
  const rest = NATIONAL_POPULATION_2024 - five.reduce((a, p) => a + p.population, 0);
  const donut = donutChart(
    [...five.map((p, i) => ({ name: p.name, value: p.population, color: ['#0b6b5b', '#128a72', '#2fae8f', '#7cc9ae', '#bfe3cf'][i] })), { name: 'Other 33 provinces', value: rest, color: '#d9a441' }],
    'people', '281.6m');
  return `
  <section><h1>Regions</h1><p class="lede">Indonesia has 38 provinces across seven island groups. Java alone holds more than half the population; the table below covers the 18 largest provinces.</p></section>
  <section class="panel"><h2>Where Indonesians live — share of population, 2024</h2>${donut}
  <p class="src">Source: ${esc(PROVINCE_SOURCE)}; national total 281,603,799 (BPS, 2024). Shares computed from these figures.</p></section>
  <section class="panel"><h2>Compare a province</h2>
  <label class="picker">Province <select id="province-select" aria-label="Choose province">${PROVINCES.map((p) => `<option value="${esc(p.name)}"${p.name === selected.name ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>
  <div class="compare"><article class="kpi"><p class="kpi-label">${esc(selected.name)} — population</p><p class="kpi-value">${fmtNum(selected.population)} </p><p class="kpi-meta">${fmtNum(shareOfNational(selected), 1)}% of Indonesia · capital ${esc(selected.capital)}</p></article>
  <article class="kpi"><p class="kpi-label">${esc(selected.name)} — density</p><p class="kpi-value">${fmtNum(selected.density)} <span class="kpi-unit">people/km²</span></p><p class="kpi-meta">National average: 149 people/km² (World Bank, 2024)</p></article></div></section>
  <section class="panel"><h2>Provinces by population, mid-2024</h2>
  <div class="table-tools"><label>Search <input id="region-search" type="search" placeholder="Province, capital or island…" value="${esc(state.query || '')}"></label>
  <label>Sort <select id="region-sort" aria-label="Sort provinces"><option value="population"${sort === 'population' ? ' selected' : ''}>Population ↓</option><option value="density"${sort === 'density' ? ' selected' : ''}>Density ↓</option><option value="name"${sort === 'name' ? ' selected' : ''}>Name A–Z</option></select></label></div>
  <div class="table-wrap"><table class="data"><thead><tr><th>Province</th><th>Capital</th><th>Island</th><th>Population</th><th>Share</th><th>Area (km²)</th><th>Density</th></tr></thead>
  <tbody>${rows.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td><td>${fmtNum(p.population)}</td><td>${fmtNum(shareOfNational(p), 1)}%</td><td>${fmtNum(p.area)}</td><td>${fmtNum(p.density)}/km²</td></tr>`).join('') || '<tr><td colspan="7">No province matches that search.</td></tr>'}</tbody></table></div>
  <p class="src">Source: ${esc(PROVINCE_SOURCE)} · Showing ${rows.length} of 18 listed provinces (Indonesia has 38 in total).</p></section>`;
}

export function viewSources() {
  const rows = FACTS_2024.map((f) => `<tr><th>${esc(f.label)}</th><td>${esc(f.value)}</td><td>${esc(f.note)}</td><td>${esc(f.source)}</td></tr>`).join('');
  return `
  <section><h1>Sources &amp; methodology</h1><p class="lede">Every figure on this site comes from a published source. Figures are shown as published; shares and changes are computed from them and labelled as such.</p></section>
  <section class="panel"><h2>Headline facts and where they come from</h2>
  <div class="table-wrap"><table class="facts"><thead><tr><th>Indicator</th><th>Value</th><th>Note</th><th>Source</th></tr></thead><tbody>${rows}</tbody></table></div></section>
  <section class="panel"><h2>Publishers</h2>
  <ul class="pubs">
  <li><strong>BPS — Statistics Indonesia.</strong> Population projections and census, national accounts (GDP), consumer prices, labour force survey (Sakernas), socio-economic survey (Susenas) and the Human Development Index release. The primary source for most figures here.</li>
  <li><strong>World Bank — World Development Indicators.</strong> GDP per capita, urban share, fertility, land area and density, used where BPS does not publish the indicator in the same form.</li>
  <li><strong>UNESCO Institute for Statistics.</strong> Adult literacy, 2020.</li>
  <li><strong>World Bank Poverty &amp; Equity Brief, October 2024.</strong> Poverty headcount context, citing BPS.</li>
  </ul></section>
  <section class="panel"><h2>Methodology notes</h2>
  <ul class="notes">
  <li>Years are calendar years unless labelled otherwise (unemployment is the February round; poverty is the March round).</li>
  <li>Population figures for 2020 are the census count; later years are BPS mid-year projections.</li>
  <li>Province populations are BPS mid-2024 estimates; a few are rounded to the nearest 100,000 where only a rounded estimate was published.</li>
  <li>This site is an independent, original publication. It is not affiliated with BPS or any government body, and it copies no other statistics site's design or text.</li>
  </ul></section>`;
}
