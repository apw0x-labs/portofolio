// Small enhancements; every section remains usable without JavaScript.
export function initStudio() {
  const root = document.documentElement;
  const system = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => root.dataset.reducedMotion === 'true' || system.matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const hero = document.querySelector('.v6-hero');
  if (hero && !hero.dataset.studioReady) {
    hero.dataset.studioReady = 'true';
    const note = hero.querySelector('[data-mode-note]');
    let pointerFrame = 0, x = 0, y = 0;
    const reset = () => {
      cancelAnimationFrame(pointerFrame); pointerFrame = 0;
      ['--hero-pointer-x', '--hero-pointer-y', '--hero-focus-x', '--hero-focus-y'].forEach(key => hero.style.removeProperty(key));
    };
    hero.addEventListener('pointermove', event => {
      if (reduced() || !fine.matches || event.pointerType !== 'mouse') return;
      const r = hero.getBoundingClientRect(); x = (event.clientX - r.left) / r.width - .5; y = (event.clientY - r.top) / r.height - .5;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(() => {
        pointerFrame = 0;
        hero.style.setProperty('--hero-pointer-x', `${x * 16}px`); hero.style.setProperty('--hero-pointer-y', `${y * 12}px`);
        hero.style.setProperty('--hero-focus-x', `${(x + .5) * 100}%`); hero.style.setProperty('--hero-focus-y', `${(y + .5) * 100}%`);
      });
    }, { passive: true });
    hero.addEventListener('pointerleave', reset);
    document.addEventListener('apw:motionchange', reset); system.addEventListener('change', reset); fine.addEventListener('change', reset);
    const mode = name => {
      hero.dataset.visualMode = name === 'code' ? 'code' : 'track';
      if (note) note.textContent = name === 'code' ? 'Rasa ingin tahu, diterjemahkan menjadi karya.' : 'Disiplin dari lintasan, dibawa ke setiap proses.';
    };
    document.addEventListener('apw:visualchange', event => mode(event.detail?.mode));
    mode(hero.querySelector('#motion-stage')?.dataset.visualMode);
  }
  document.querySelectorAll('.field-gallery').forEach(gallery => {
    const strip = gallery.querySelector('.field-grid');
    const prev = gallery.querySelector('[data-gallery-prev]'), next = gallery.querySelector('[data-gallery-next]');
    if (!strip || !prev || !next || gallery.dataset.studioReady) return;
    gallery.dataset.studioReady = 'true';
    const update = () => {
      const max = strip.scrollWidth - strip.clientWidth, overflow = max > 2;
      prev.hidden = next.hidden = !overflow;
      prev.disabled = !overflow || strip.scrollLeft <= 2; next.disabled = !overflow || strip.scrollLeft >= max - 2;
    };
    const move = direction => {
      const frame = strip.querySelector('.field-frame');
      const gap = parseFloat(getComputedStyle(strip).columnGap) || 0;
      strip.scrollBy({ left: direction * ((frame?.getBoundingClientRect().width || strip.clientWidth * .85) + gap), behavior: reduced() ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => move(-1)); next.addEventListener('click', () => move(1));
    strip.addEventListener('scroll', update, { passive: true });
    if (typeof ResizeObserver === 'function') new ResizeObserver(update).observe(strip); else addEventListener('resize', update);
    strip.querySelectorAll('img').forEach(image => image.addEventListener('load', update, { once: true }));
    update();
  });
}
