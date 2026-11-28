// Iran in Numbers — the router.
//
// The whole site is one page with hash routes: #/ for the overview and
// #/economy, #/population, #/health, #/education, #/energy, #/search and
// #/sources for the sections. Every route is a link in the header, so the
// back button, bookmarks and the phone menu all work, and a route nobody
// knows falls back to the overview instead of a blank page.

import {
  viewOverview, viewEconomy, viewPopulation, viewHealth,
  viewEducation, viewEnergy, viewSearch, viewSources,
} from './views.js';

const ROUTES = {
  '': viewOverview,
  '/': viewOverview,
  '/economy': viewEconomy,
  '/population': viewPopulation,
  '/health': viewHealth,
  '/education': viewEducation,
  '/energy': viewEnergy,
  '/search': viewSearch,
  '/sources': viewSources,
};

const NAV = [
  ['#/', 'Overview'],
  ['#/economy', 'Economy'],
  ['#/population', 'Population'],
  ['#/health', 'Health'],
  ['#/education', 'Education'],
  ['#/energy', 'Energy'],
  ['#/search', 'Find an indicator'],
  ['#/sources', 'Sources'],
];

function render() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1);
  const view = ROUTES[path] || viewOverview;
  const app = document.getElementById('app');
  app.replaceChildren(view());
  document.querySelectorAll('.nav-link').forEach((link) => {
    const active = link.getAttribute('href') === `#${path}` || (path === '/' && link.getAttribute('href') === '#/');
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

const nav = document.getElementById('nav');
NAV.forEach(([href, label]) => {
  const a = document.createElement('a');
  a.href = href;
  a.className = 'nav-link';
  a.textContent = label;
  nav.appendChild(a);
});

window.addEventListener('hashchange', render);
render();
