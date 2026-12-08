import { projects } from './data.js';
import { safeUrl } from './ui.js';

const initialized = new WeakSet();
const categories = new Set(['all', 'web', 'mobile']);

function searchable(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('id')
    .trim();
}

function revealControls(selector) {
  document.querySelectorAll(selector).forEach((element) => {
    element.hidden = false;
  });
}

function selectButton(buttons, attribute, selected) {
  buttons.forEach((button) => {
    const active = button.getAttribute(attribute) === selected;
    button.setAttribute('aria-pressed', String(active));
    button.classList.toggle('is-active', active);
  });
}

function initCatalogue() {
  const search = document.querySelector('#project-search');
  const cards = [...document.querySelectorAll('[data-project-card]')];
  if (!search || !cards.length || initialized.has(search)) return;
  initialized.add(search);

  const buttons = [...document.querySelectorAll('[data-project-filter]')];
  const count = document.querySelector('#project-count');
  const empty = document.querySelector('#project-empty');
  const resetButtons = [...document.querySelectorAll('[data-project-reset]')];
  const entries = cards.map((card) => {
    const project = projects.find((entry) => entry.id === card.dataset.projectId);
    return {
      card,
      category: searchable(project?.category || card.dataset.category),
      text: searchable(project
        ? [project.title, project.summary, ...(project.technologies || [])].join(' ')
        : card.textContent),
    };
  });
  let category = 'all';
  let countTimer;

  function applyFilters({ immediate = false } = {}) {
    const terms = searchable(search.value).split(/\s+/).filter(Boolean);
    let matches = 0;
    entries.forEach(({ card, category: cardCategory, text }) => {
      const visible = (category === 'all' || category === cardCategory)
        && terms.every((term) => text.includes(term));
      card.hidden = !visible;
      if (visible) matches += 1;
    });
    selectButton(buttons, 'data-project-filter', category);
    if (empty) empty.hidden = matches !== 0;

    window.clearTimeout(countTimer);
    const updateCount = () => {
      if (!count) return;
      const message = `${matches} karya ditemukan`;
      if (count.textContent !== message) count.textContent = message;
    };
    if (immediate) updateCount();
    else countTimer = window.setTimeout(updateCount, 180);
  }

  function restoreUrl() {
    const params = new URL(window.location.href).searchParams;
    search.value = params.get('q') || '';
    const requested = params.get('category') || 'all';
    category = categories.has(requested) ? requested : 'all';
    applyFilters({ immediate: true });
  }

  function updateUrl(method = 'replaceState') {
    const url = new URL(window.location.href);
    const query = search.value.trim();
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    if (category !== 'all') url.searchParams.set('category', category);
    else url.searchParams.delete('category');
    if (url.href === window.location.href) return;
    try {
      window.history[method](null, '', url.href);
    } catch {
      // Filtering remains available when history changes are restricted.
    }
  }

  search.addEventListener('input', () => {
    applyFilters();
    updateUrl();
  });
  search.form?.addEventListener('submit', (event) => {
    event.preventDefault();
    applyFilters({ immediate: true });
    updateUrl();
  });
  buttons.forEach((button) => button.addEventListener('click', () => {
    const value = button.dataset.projectFilter;
    if (!categories.has(value)) return;
    category = value;
    applyFilters({ immediate: true });
    updateUrl('pushState');
  }));
  resetButtons.forEach((button) => button.addEventListener('click', () => {
    search.value = '';
    category = 'all';
    applyFilters({ immediate: true });
    updateUrl('pushState');
    search.focus({ preventScroll: true });
  }));
  window.addEventListener('popstate', restoreUrl);
  revealControls('[data-project-controls], [data-project-filter], [data-project-reset], #project-search');
  restoreUrl();
}

function initTimeline() {
  const buttons = [...document.querySelectorAll('[data-timeline-filter]')];
  const items = [...document.querySelectorAll('[data-timeline-item]')];
  if (!buttons.length || !items.length || initialized.has(buttons[0])) return;
  initialized.add(buttons[0]);
  const count = document.querySelector('#timeline-count');

  function applyFilter(category, announceCount = true) {
    let matches = 0;
    items.forEach((item) => {
      const visible = category === 'all' || item.dataset.category === category;
      item.hidden = !visible;
      if (visible) matches += 1;
    });
    selectButton(buttons, 'data-timeline-filter', category);
    if (count && announceCount) {
      const name = category === 'athletics' ? 'atletik' : category === 'campus' ? 'kampus' : 'semua kategori';
      count.textContent = `${matches} catatan perjalanan · ${name}`;
    }
  }

  buttons.forEach((button) => button.addEventListener('click', () => {
    const category = button.dataset.timelineFilter;
    if (['all', 'athletics', 'campus'].includes(category)) applyFilter(category);
  }));
  revealControls('[data-timeline-controls], [data-timeline-filter]');
  applyFilter('all', false);
}

function initAcademics() {
  const buttons = [...document.querySelectorAll('[data-semester-filter]')];
  const panels = [...document.querySelectorAll('[data-semester-panel]')];
  if (!buttons.length || !panels.length || initialized.has(buttons[0])) return;
  initialized.add(buttons[0]);

  function chooseSemester(value) {
    if (!panels.some((panel) => panel.dataset.semesterPanel === value)) return;
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.semesterPanel !== value;
    });
    selectButton(buttons, 'data-semester-filter', value);
  }

  buttons.forEach((button) => button.addEventListener('click', () => {
    chooseSemester(button.dataset.semesterFilter);
  }));
  revealControls('[data-semester-controls], [data-semester-filter]');
  chooseSemester('2');
}

function initProjectLinks() {
  document.querySelectorAll('[data-project-link]').forEach((link) => {
    if (!(link instanceof HTMLAnchorElement)) return;
    const id = link.dataset.projectId || link.closest('[data-project-id]')?.dataset.projectId;
    const project = projects.find((entry) => entry.id === id);
    const kind = link.dataset.projectLink;
    const url = project && ['demo', 'repository'].includes(kind)
      ? safeUrl(project[kind], { externalOnly: true })
      : null;
    if (!url) {
      link.hidden = true;
      link.removeAttribute('href');
      return;
    }
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.hidden = false;
  });
}

export function initProjects() {
  initCatalogue();
  initTimeline();
  initAcademics();
  initProjectLinks();
}
