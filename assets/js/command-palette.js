import { commands } from './data.js';
import { safeUrl, openDialog, closeDialog } from './ui.js';

let initialized = false;

function normalize(value) {
  return String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/gu, '').toLocaleLowerCase('id').trim();
}

export function initCommandPalette() {
  if (initialized) return;
  const dialog = document.getElementById('command-dialog');
  const input = document.getElementById('command-search');
  const results = document.getElementById('command-results');
  const empty = document.getElementById('command-empty');
  if (!dialog || !input || !results || typeof dialog.showModal !== 'function') return;
  initialized = true;
  const entries = (Array.isArray(commands) ? commands : []).map(command => ({ ...command, href: safeUrl(command.href) })).filter(command => command.href && command.title);

  function renderResults() {
    const tokens = normalize(input.value).split(/\s+/u).filter(Boolean);
    const matches = entries.filter(command => {
      const keywords = Array.isArray(command.keywords) ? command.keywords.join(' ') : command.keywords;
      const haystack = normalize(`${command.title} ${command.subtitle || ''} ${keywords || ''}`);
      return tokens.every(token => haystack.includes(token));
    });
    const fragment = document.createDocumentFragment();
    matches.forEach(command => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'command-result';
      link.href = command.href;
      const title = document.createElement('span');
      title.className = 'command-title';
      title.textContent = command.title;
      link.append(title);
      if (command.subtitle) {
        const subtitle = document.createElement('span');
        subtitle.className = 'command-subtitle';
        subtitle.textContent = command.subtitle;
        link.append(subtitle);
      }
      link.addEventListener('click', () => closeDialog(dialog));
      item.append(link);
      fragment.append(item);
    });
    results.replaceChildren(fragment);
    if (empty) empty.hidden = matches.length > 0;
    const count = document.getElementById('command-count');
    if (count) count.textContent = `${matches.length} tujuan ditemukan`;
  }

  function showPalette(trigger) {
    input.value = '';
    renderResults();
    if (openDialog(dialog, trigger)) input.focus();
  }

  document.querySelectorAll('[data-command-open]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => showPalette(button));
  });
  input.addEventListener('input', renderResults);
  dialog.addEventListener('keydown', event => {
    const links = [...results.querySelectorAll('a[href]')];
    const index = links.indexOf(document.activeElement);
    if (event.key === 'ArrowDown' && (document.activeElement === input || index >= 0) && links.length) {
      event.preventDefault();
      links[(index + 1) % links.length].focus();
    } else if (event.key === 'ArrowUp' && (document.activeElement === input || index >= 0) && links.length) {
      event.preventDefault();
      links[index <= 0 ? links.length - 1 : index - 1].focus();
    } else if (event.key === 'Enter' && document.activeElement === input) {
      event.preventDefault();
      links[0]?.click();
    } else if (event.key === 'Home' && index >= 0) {
      event.preventDefault();
      links[0]?.focus();
    } else if (event.key === 'End' && index >= 0) {
      event.preventDefault();
      links[links.length - 1]?.focus();
    }
  });
  document.addEventListener('keydown', event => {
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k') return;
    const target = event.target;
    const editing = target instanceof HTMLElement && (target.isContentEditable || Boolean(target.closest('input, textarea, select, [role="textbox"]')));
    if (editing && target !== input) return;
    event.preventDefault();
    if (dialog.open) closeDialog(dialog);
    else showPalette(document.activeElement);
  });
  renderResults();
}
