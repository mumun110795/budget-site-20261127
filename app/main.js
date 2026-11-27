// Hearth & Ledger — the router. One page, five views, hash routes; each view
// is its own module, loaded the first time its link is followed, so the first
// load stays small.

const ROUTES = {
  '/': { title: 'Overview', load: () => import('./views-overview.js'), render: 'renderOverview' },
  '/planner': { title: 'Planner', load: () => import('./views-planner.js'), render: 'renderPlanner' },
  '/tracker': { title: 'Tracker', load: () => import('./views-tracker.js'), render: 'renderTracker' },
  '/goals': { title: 'Goals', load: () => import('./views-goals.js'), render: 'renderGoals' },
  '/bills': { title: 'Bills', load: () => import('./views-bills.js'), render: 'renderBills' },
};

const viewRoot = document.getElementById('view');
const navLinks = document.querySelectorAll('[data-route]');

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] ? hash : '/';
}

async function show() {
  const path = currentPath();
  const route = ROUTES[path];
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.route === path));
  document.title = `Hearth & Ledger — ${route.title}`;
  const module = await route.load();
  module[route.render](viewRoot);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', show);
show();
