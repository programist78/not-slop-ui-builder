const vacancies = [
  {
    id: 'backend', name: 'Backend Engineer', stage: 'Offer', waiting: 5,
    progress: 'Two final interviews are complete. The offer is awaiting approval.',
    action: 'Approve the offer', owner: 'Head of Engineering',
    deadline: 'By Friday, December 11', date: '2026-12-11'
  },
  {
    id: 'analyst', name: 'Data Analyst', stage: 'Interview', waiting: null,
    progress: 'The recruiter has confirmed interview times with the candidates.',
    action: 'Run the first interview', owner: 'Head of Analytics',
    deadline: 'Wednesday, December 9', date: '2026-12-09'
  },
  {
    id: 'account', name: 'Account Manager', stage: 'Screening', waiting: null,
    progress: 'Applications are in. The team is reviewing them for introductory calls.',
    action: 'Shortlist candidates for a call', owner: 'Recruiter',
    deadline: 'Thursday, December 10', date: '2026-12-10'
  }
];
const tbody = document.querySelector('#vacancies');
const detail = document.querySelector('#vacancy-detail');
const allButton = document.querySelector('#filter-all');
const waitingButton = document.querySelector('#filter-waiting');
const results = document.querySelector('#results');
let selected = vacancies[0];
let waitingOnly = false;

function renderBoard(focusSelection = false) {
  const visible = vacancies.filter(vacancy => !waitingOnly || vacancy.waiting);
  if (!visible.includes(selected)) selected = visible[0];
  tbody.innerHTML = visible.map(vacancy => `
    <tr class="${vacancy === selected ? 'selected' : ''}">
      <th scope="row"><button type="button" data-id="${vacancy.id}" aria-pressed="${vacancy === selected}">${vacancy.name}<span aria-hidden="true">›</span></button></th>
      <td>${vacancy.stage}</td>
      <td>${vacancy.waiting ? `<span class="wait-tag">${vacancy.waiting} days</span>` : '<span aria-label="No decision pending">—</span>'}</td>
    </tr>`).join('');
  detail.innerHTML = `
    <h3>${selected.name}</h3>
    <p>${selected.progress}</p>
    <dl>
      <div><dt>Next step</dt><dd>${selected.action}</dd></div>
      <div><dt>Owner</dt><dd>${selected.owner}</dd></div>
      <div><dt>Due</dt><dd><time datetime="${selected.date}">${selected.deadline}</time></dd></div>
    </dl>`;
  if (focusSelection) tbody.querySelector('[aria-pressed="true"]').focus();
}

function setFilter(onlyWaiting) {
  waitingOnly = onlyWaiting;
  allButton.setAttribute('aria-pressed', String(!onlyWaiting));
  waitingButton.setAttribute('aria-pressed', String(onlyWaiting));
  results.textContent = onlyWaiting ? 'Showing 1 of 3 roles' : 'Showing all 3 roles';
  renderBoard();
}

allButton.addEventListener('click', () => setFilter(false));
waitingButton.addEventListener('click', () => setFilter(true));
tbody.addEventListener('click', event => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;
  selected = vacancies.find(vacancy => vacancy.id === button.dataset.id);
  renderBoard(true);
});
setFilter(false);
