import { countries } from './data.js';
import { list, detail, compare, missing } from './views.js';

const app = document.getElementById('app');
let curQuery = '';
let curRegion = 'All';

function render() {
  window.__shotReady = false;
  const hash = location.hash;

  if (hash.startsWith('#/country/')) {
    const slug = decodeURIComponent(hash.slice('#/country/'.length));
    const found = countries.find(c => c.slug === slug);
    document.title = found ? `${found.name} Statistics | GlobalStat` : 'Not Found | GlobalStat';
    app.innerHTML = found ? detail(found) : missing();
  } else if (hash === '#/compare') {
    document.title = 'Comparative Rankings | GlobalStat';
    app.innerHTML = compare(countries);
  } else {
    document.title = 'Global Sovereign Statistics Observatory | GlobalStat';
    app.innerHTML = list(countries, curQuery, curRegion);

    const searchInput = document.getElementById('stats-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        curQuery = e.target.value;
        app.innerHTML = list(countries, curQuery, curRegion);
        bindControls();
      });
    }

    bindControls();
  }

  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function bindControls() {
  const searchInput = document.getElementById('stats-search');
  if (searchInput) {
    searchInput.focus();
    searchInput.selectionStart = searchInput.selectionEnd = searchInput.value.length;
    searchInput.addEventListener('input', (e) => {
      curQuery = e.target.value;
      app.innerHTML = list(countries, curQuery, curRegion);
      bindControls();
    });
  }

  const pills = document.querySelectorAll('.pill');
  pills.forEach(p => {
    p.addEventListener('click', () => {
      curRegion = p.dataset.region;
      app.innerHTML = list(countries, curQuery, curRegion);
      bindControls();
    });
  });
}

window.addEventListener('hashchange', render);
render();
