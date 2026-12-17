const input = document.querySelector('#query');
const order = document.querySelector('#sortby');
const list = document.querySelector('#catalog');
const layouts = document.querySelectorAll('[data-view]');
const count = document.querySelector('#count');
const statusMessage = document.querySelector('#results');
const empty = document.querySelector('#empty');
const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, '');
const cards = Array.from(list.children, node => ({
  node,
  name: node.querySelector('h3').textContent,
  keywords: normalize(node.querySelector('.lead').textContent)
}));

function filterApps() {
  const query = normalize(input.value.trim().replace(/balloon/i, 'baloon'));
  let hits = 0;
  for (const card of cards) {
    card.node.hidden = !card.keywords.includes(query);
    if (!card.node.hidden) hits++;
  }
  count.textContent = hits;
  empty.hidden = hits > 0;
  statusMessage.textContent = hits === 1 ? '1 app found' : hits + ' apps found';
}

function sortApps() {
  const sorted = [...cards];
  if (order.value !== 'default') {
    const direction = order.value === 'asc' ? 1 : -1;
    sorted.sort((a, b) => direction * a.name.localeCompare(b.name, 'en'));
  }
  list.append(...sorted.map(card => card.node));
}

for (const button of layouts) {
  button.addEventListener('click', () => {
    list.classList.toggle('rows', button.dataset.view === 'list');
    for (const option of layouts) option.setAttribute('aria-pressed', String(option === button));
  });
}
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && event.target === document.body) {
    event.preventDefault();
    input.focus();
  }
});
document.querySelector('#reset').addEventListener('click', () => {
  input.value = '';
  filterApps();
  input.focus();
});
input.addEventListener('input', filterApps);
order.addEventListener('change', sortApps);
window.addEventListener('pageshow', () => { sortApps(); filterApps(); });
document.documentElement.classList.add('interactive');
