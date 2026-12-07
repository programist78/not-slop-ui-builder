const difference = document.querySelector('#difference');
const rows = [...document.querySelectorAll('.supply tbody tr')];
const details = document.querySelector('#shipment-details');
let selectedRow = rows[0];

function selectShipment(row) {
  selectedRow = row;
  for (const candidate of rows) {
    const isSelected = candidate === row;
    const button = candidate.querySelector('button');
    candidate.toggleAttribute('data-selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;
  }
  const [id, , expected, received, delta] = [...row.cells].map(cell => cell.textContent.trim());
  const status = row.dataset.delta === '0' ? 'Quantities match' : `Difference ${delta}`;
  details.children[0].textContent = id;
  details.children[1].textContent = `Expected ${expected} · received ${received}`;
  details.children[2].textContent = status;
}

for (const row of rows) {
  const button = row.querySelector('button');
  row.addEventListener('click', event => {
    selectShipment(row);
    if (event.target !== button) button.focus({ preventScroll: true });
  });
  button.addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const visible = rows.filter(candidate => !candidate.hidden);
    const index = visible.indexOf(row);
    const nextIndex = {
      ArrowDown: Math.min(index + 1, visible.length - 1),
      ArrowUp: Math.max(index - 1, 0),
      Home: 0,
      End: visible.length - 1
    }[event.key];
    button.tabIndex = -1;
    const next = visible[nextIndex].querySelector('button');
    next.tabIndex = 0;
    next.focus();
  });
}

difference.addEventListener('change', () => {
  for (const row of rows) {
    row.hidden = difference.checked && row.dataset.delta === '0';
  }
  selectShipment(selectedRow.hidden ? rows.find(row => !row.hidden) : selectedRow);
});

selectShipment(selectedRow);

const date = document.querySelector('#date-filter');
const topic = document.querySelector('#topic-filter');
const exhibits = [...document.querySelectorAll('.exhibits li')];
const empty = document.querySelector('#catalogue-empty');
const status = document.querySelector('#catalogue-status');

function filterExhibits() {
  let matches = 0;
  for (const exhibit of exhibits) {
    const dateMatches = !date.value || date.value === exhibit.dataset.date;
    const topicMatches = !topic.value || topic.value === exhibit.dataset.topic;
    exhibit.hidden = !(dateMatches && topicMatches);
    if (!exhibit.hidden) matches += 1;
  }
  empty.hidden = matches > 0;
  status.textContent = matches ? `${matches} ${matches === 1 ? 'exhibition' : 'exhibitions'} shown.` : 'No exhibitions match these filters.';
}

date.addEventListener('change', filterExhibits);
topic.addEventListener('change', filterExhibits);
document.querySelector('#reset').addEventListener('click', () => {
  date.value = '';
  topic.value = '';
  filterExhibits();
  date.focus();
});
