import { openDialog, closeDialog } from './ui.js';

let initialized = false;

function normalizedPath(path) {
  return path.replace(/index\.html$/u, '').replace(/\/$/u, '');
}

export function initNavigation() {
  if (initialized) return;
  initialized = true;
  const header = document.querySelector('.site-header');
  if (header) {
    const syncHeaderOffset = () => document.documentElement.style.setProperty('--header-offset', `${Math.ceil(header.getBoundingClientRect().height)}px`);
    syncHeaderOffset();
    window.addEventListener('resize', syncHeaderOffset, { passive: true });
    if (typeof window.ResizeObserver === 'function') new ResizeObserver(syncHeaderOffset).observe(header);
  }
  const menu = document.getElementById('mobile-menu');
  const menuButtons = [...document.querySelectorAll('[data-menu-open]')];
  if (menu && typeof menu.showModal === 'function') {
    menuButtons.forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => {
        if (openDialog(menu, button)) menuButtons.forEach(item => item.setAttribute('aria-expanded', 'true'));
      });
    });
    menu.addEventListener('close', () => menuButtons.forEach(button => button.setAttribute('aria-expanded', 'false')));
    menu.querySelectorAll('a[href]').forEach(link => link.addEventListener('click', () => closeDialog(menu)));
  }

  const currentPath = normalizedPath(window.location.pathname);
  const sectionLinks = [];
  document.querySelectorAll('[data-nav-link]').forEach(link => {
    let target;
    try { target = new URL(link.href, document.baseURI); } catch { return; }
    if (normalizedPath(target.pathname) !== currentPath || target.origin !== window.location.origin) return;
    if (!target.hash) {
      link.setAttribute('aria-current', 'page');
      link.classList.add('is-active');
      return;
    }
    let id;
    try { id = decodeURIComponent(target.hash.slice(1)); } catch { return; }
    const section = document.getElementById(id);
    if (section) sectionLinks.push({ link, section });
  });
  if (!sectionLinks.length) return;
  const sections = [...new Set(sectionLinks.map(entry => entry.section))];
  let queued = false;
  function updateActiveSection() {
    queued = false;
    const header = document.querySelector('.site-header');
    const threshold = (header?.getBoundingClientRect().height || 80) + 100;
    let active = null;
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= threshold) active = section;
    });
    sectionLinks.forEach(({ link, section }) => {
      const selected = section === active;
      link.classList.toggle('is-active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function queueUpdate() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(updateActiveSection);
  }
  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate, { passive: true });
  window.addEventListener('hashchange', queueUpdate);
  updateActiveSection();
}
