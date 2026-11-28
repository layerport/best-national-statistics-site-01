// main.js — the router and the controls. The site is one page with hash
// routes (#/overview, #/population, #/economy, #/health, #/education,
// #/employment, #/regions, #/sources). Every nav link is a real link, and
// every control on a page re-renders that page from the data files.
import { viewOverview, viewPopulation, viewEconomy, viewHealth, viewEducation, viewEmployment, viewRegions, viewSources } from './views.js';

const ROUTES = {
  '/overview': { title: 'Overview', render: viewOverview },
  '/population': { title: 'Population', render: viewPopulation },
  '/economy': { title: 'Economy', render: viewEconomy },
  '/health': { title: 'Health', render: viewHealth },
  '/education': { title: 'Education', render: viewEducation },
  '/employment': { title: 'Employment', render: viewEmployment },
  '/regions': { title: 'Regions', render: viewRegions },
  '/sources': { title: 'Sources & methodology', render: viewSources },
};

const state = { year: 2024, metric: 'growth', province: 'West Java', query: '', sort: 'population' };

const viewEl = document.getElementById('view');
const navEl = document.getElementById('nav');

function route() {
  const hash = location.hash || '#/overview';
  const path = hash.slice(1).split('?')[0] || '/overview';
  return ROUTES[path] ? path : '/overview';
}

function render() {
  const path = route();
  const page = ROUTES[path];
  document.title = `${page.title} — Nusantara Stats`;
  viewEl.innerHTML = page.render(state);
  for (const link of navEl.querySelectorAll('a')) {
    const on = link.getAttribute('href') === '#' + path;
    link.classList.toggle('active', on);
    if (on) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  wireControls();
  window.scrollTo(0, 0);
}

// Controls are wired after every render, so they always act on the page
// the visitor is actually looking at.
function wireControls() {
  const yearSelect = document.getElementById('year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      state.year = Number(yearSelect.value);
      render();
    });
  }
  for (const btn of viewEl.querySelectorAll('[data-metric]')) {
    btn.addEventListener('click', () => {
      state.metric = btn.getAttribute('data-metric');
      render();
    });
  }
  const provinceSelect = document.getElementById('province-select');
  if (provinceSelect) {
    provinceSelect.addEventListener('change', () => {
      state.province = provinceSelect.value;
      render();
    });
  }
  const search = document.getElementById('region-search');
  if (search) {
    search.addEventListener('input', () => {
      state.query = search.value;
      render();
      const again = document.getElementById('region-search');
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
  const sort = document.getElementById('region-sort');
  if (sort) {
    sort.addEventListener('change', () => {
      state.sort = sort.value;
      render();
    });
  }
}

const menuBtn = document.getElementById('menu-btn');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const open = navEl.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}
for (const link of navEl.querySelectorAll('a')) {
  link.addEventListener('click', () => navEl.classList.remove('open'));
}

window.addEventListener('hashchange', render);
render();
