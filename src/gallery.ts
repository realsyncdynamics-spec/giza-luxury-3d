const cards = Array.from(document.querySelectorAll<HTMLElement>('.template-card'));
const filters = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
const search = document.querySelector<HTMLInputElement>('#template-search');
const status = document.querySelector<HTMLElement>('#result-count');
const empty = document.querySelector<HTMLElement>('#empty-state');
let category = 'all';

const normalize = (value: string) => value.toLocaleLowerCase('de-DE')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');

function updateResults() {
  const terms = normalize(search?.value.trim() ?? '').split(/\s+/).filter(Boolean);
  let count = 0;
  for (const card of cards) {
    const text = normalize(`${card.dataset.search ?? ''} ${card.dataset.category ?? ''}`);
    const visible = (category === 'all' || card.dataset.category === category)
      && terms.every(term => text.includes(term));
    card.hidden = !visible;
    if (visible) count += 1;
  }
  for (const filter of filters) filter.setAttribute('aria-pressed', String(filter.dataset.filter === category));
  if (status) status.textContent = `${count} ${count === 1 ? 'Vorlage' : 'Vorlagen'}`;
  if (empty) empty.hidden = count !== 0;
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    category = filter.dataset.filter ?? 'all';
    updateResults();
  });
}
search?.addEventListener('input', updateResults);
document.querySelector('#reset-filters')?.addEventListener('click', () => {
  category = 'all';
  if (search) search.value = '';
  updateResults();
  filters[0]?.focus();
});
const tools = document.querySelector<HTMLElement>('#catalog-tools');
if (tools) tools.hidden = false;
updateResults();
