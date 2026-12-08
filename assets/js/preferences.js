import { siteConfig } from './data.js';
import { announce } from './ui.js';

const THEME_KEY = 'apw-theme';
const MOTION_KEY = 'apw-reduced-motion';
let initialized = false;

function readPreference(key) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}

function savePreference(key, value) {
  try { window.localStorage.setItem(key, value); } catch { /* Preferences still apply to this page. */ }
}

export function initPreferences() {
  if (initialized) return;
  initialized = true;
  const root = document.documentElement;
  const themeButtons = [...document.querySelectorAll('[data-theme-toggle]')];
  const motionButtons = [...document.querySelectorAll('[data-motion-toggle]')];
  const systemMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const storedTheme = readPreference(THEME_KEY);
  const defaultTheme = siteConfig.preferences?.theme === 'light' ? 'light' : 'dark';
  let theme = ['dark', 'light'].includes(storedTheme) ? storedTheme : defaultTheme;
  const storedMotion = readPreference(MOTION_KEY);
  let manualMotion = ['true', 'false'].includes(storedMotion)
    ? storedMotion === 'true'
    : (typeof siteConfig.preferences?.reducedMotion === 'boolean' ? siteConfig.preferences.reducedMotion : null);

  function applyTheme() {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    const action = theme === 'dark' ? 'Mode terang' : 'Mode gelap';
    themeButtons.forEach(button => {
      button.hidden = false;
      button.setAttribute('aria-label', `Aktifkan ${action.toLocaleLowerCase('id')}`);
      button.setAttribute('title', `Aktifkan ${action.toLocaleLowerCase('id')}`);
      const label = button.querySelector('[data-theme-label]');
      if (label) label.textContent = action;
    });
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === 'dark' ? '#080808' : '#F2F2EB';
    document.dispatchEvent(new CustomEvent('apw:themechange', { detail: { theme } }));
  }

  function applyMotion() {
    const reduced = systemMotion.matches || manualMotion === true;
    root.dataset.reducedMotion = String(reduced);
    motionButtons.forEach(button => {
      button.hidden = false;
      button.disabled = systemMotion.matches;
      button.setAttribute('aria-pressed', String(reduced));
      const label = button.querySelector('[data-motion-label]');
      const text = reduced ? 'Motion dikurangi' : 'Motion aktif';
      if (label) label.textContent = text;
      else button.textContent = text;
      button.setAttribute('aria-label', reduced ? 'Aktifkan gerakan dekoratif' : 'Kurangi gerakan dekoratif');
      if (systemMotion.matches) button.title = 'Pengaturan sistem meminta gerakan minimal.';
      else button.removeAttribute('title');
    });
    document.dispatchEvent(new CustomEvent('apw:motionchange', { detail: { reduced } }));
  }

  themeButtons.forEach(button => button.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    savePreference(THEME_KEY, theme);
    applyTheme();
    announce(`Mode ${theme === 'dark' ? 'gelap' : 'terang'} aktif.`);
  }));
  motionButtons.forEach(button => button.addEventListener('click', () => {
    if (systemMotion.matches) return;
    manualMotion = !(root.dataset.reducedMotion === 'true');
    savePreference(MOTION_KEY, String(manualMotion));
    applyMotion();
    announce(manualMotion ? 'Gerakan dekoratif dikurangi.' : 'Gerakan dekoratif diaktifkan.');
  }));
  systemMotion.addEventListener('change', applyMotion);
  window.addEventListener('storage', event => {
    if (event.key === THEME_KEY || event.key === null) {
      theme = ['dark', 'light'].includes(event.newValue) ? event.newValue : defaultTheme;
      applyTheme();
    }
    if (event.key === MOTION_KEY || event.key === null) {
      manualMotion = ['true', 'false'].includes(event.newValue) ? event.newValue === 'true' : null;
      applyMotion();
    }
  });
  applyTheme();
  applyMotion();
}
