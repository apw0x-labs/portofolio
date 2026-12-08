const dialogState = new WeakMap();
let statusTimer;

/** Validate URLs before applying values from configuration or search metadata. */
export function safeUrl(value, { externalOnly = false } = {}) {
  if (typeof value !== 'string') return null;
  const candidate = value.trim();
  if (!candidate || /[\u0000-\u001f\u007f\\]/u.test(candidate)) return null;
  const absolute = /^https?:\/\//iu.test(candidate);
  if (externalOnly && !absolute) return null;
  if (!absolute && (/^[a-z][a-z\d+.-]*:/iu.test(candidate) || candidate.startsWith('//'))) return null;
  try {
    const url = new URL(candidate, document.baseURI);
    if (url.protocol === 'file:') {
      // Direct local preview: allow only relative links within this website.
      const base = new URL('./', document.baseURI);
      if (externalOnly || absolute || base.protocol !== 'file:' || !url.pathname.startsWith(base.pathname)) return null;
    } else if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function announce(message) {
  const status = document.getElementById('site-status');
  if (!status || typeof message !== 'string') return;
  window.clearTimeout(statusTimer);
  status.textContent = message;
  status.classList.add('is-visible');
  statusTimer = window.setTimeout(() => status.classList.remove('is-visible'), 4500);
}

function outsideDialog(event, dialog) {
  const bounds = dialog.getBoundingClientRect();
  return event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
}

function prepareDialog(dialog) {
  if (dialogState.has(dialog)) return dialogState.get(dialog);
  const state = { trigger: null, pointerStartedOutside: false };
  dialogState.set(dialog, state);
  dialog.querySelectorAll('[data-dialog-close]').forEach(button => {
    button.addEventListener('click', () => closeDialog(dialog));
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape' && dialog.open) {
      event.preventDefault();
      closeDialog(dialog);
    }
  });
  dialog.addEventListener('pointerdown', event => {
    state.pointerStartedOutside = event.target === dialog && outsideDialog(event, dialog);
  });
  dialog.addEventListener('click', event => {
    if (state.pointerStartedOutside && event.target === dialog && outsideDialog(event, dialog)) closeDialog(dialog);
    state.pointerStartedOutside = false;
  });
  dialog.addEventListener('close', () => {
    const anotherDialog = document.querySelector('dialog[open]');
    document.documentElement.classList.toggle('has-dialog', Boolean(anotherDialog));
    if (!anotherDialog && state.trigger instanceof HTMLElement && state.trigger.isConnected) {
      state.trigger.focus({ preventScroll: true });
    }
  });
  return state;
}

export function openDialog(dialog, trigger = document.activeElement) {
  if (!(dialog instanceof HTMLDialogElement) || typeof dialog.showModal !== 'function') return false;
  const state = prepareDialog(dialog);
  if (dialog.open) return true;
  const parentDialog = trigger instanceof Element ? trigger.closest('dialog[open]') : null;
  state.trigger = parentDialog ? (dialogState.get(parentDialog)?.trigger || trigger) : trigger;
  document.querySelectorAll('dialog[open]').forEach(other => {
    if (other !== dialog) other.close();
  });
  dialog.showModal();
  document.documentElement.classList.add('has-dialog');
  return true;
}

export function closeDialog(dialog) {
  if (dialog instanceof HTMLDialogElement && dialog.open) dialog.close();
}
