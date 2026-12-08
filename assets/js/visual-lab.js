// Local, transparent canvas artwork. The portrait remains an untouched image.
export function initVisualLab() {
  const stage = document.querySelector('#motion-stage');
  const canvas = stage?.querySelector('#motion-canvas');
  if (!stage || !canvas || stage.dataset.visualInitialized) return;
  let ctx;
  try { ctx = canvas.getContext('2d', { alpha: true }); } catch { return; }
  if (!ctx) return;
  stage.dataset.visualInitialized = 'true';
  const root = document.documentElement;
  const controls = stage.querySelector('[data-visual-controls]');
  const buttons = [...stage.querySelectorAll('[data-visual]')];
  const system = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = () => root.dataset.reducedMotion === 'true' || system.matches;
  const TAU = Math.PI * 2;
  let width = 0, height = 0, raf = 0, last = 0, time = .7, lost = false;
  let visible = true, mode = 0, blend = 0, mx = 0, my = 0, px = 0, py = 0;
  const color = alpha => `rgba(${root.dataset.theme === 'light' ? '79,103,13' : '198,255,0'},${alpha})`;
  const stroke = (points, ink, weight = 1) => {
    ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    ctx.strokeStyle = ink; ctx.lineWidth = weight; ctx.stroke();
  };
  function track(opacity) {
    if (opacity < .005) return;
    ctx.save(); ctx.globalAlpha = opacity;
    const angle = -.43 + Math.sin(time * .19) * .025 + px * .025;
    const c = Math.cos(angle), s = Math.sin(angle);
    const point = (a, lane) => {
      const x = Math.cos(a) * width * (.39 + lane * .035);
      const y = Math.sin(a) * height * (.235 + lane * .025);
      return { x: width * .51 + x * c - y * s + px * 9, y: height * .48 + x * s + y * c + py * 9 };
    };
    for (let lane = 0; lane < 5; lane++) {
      const path = Array.from({ length: 97 }, (_, i) => point(i / 96 * TAU, lane));
      stroke(path, color(lane === 0 || lane === 4 ? .38 : .21), lane === 0 ? 1.25 : .8);
    }
    // Travelling traces suggest running lanes without competing with the portrait.
    for (let runner = 0; runner < 2; runner++) {
      const a = time * .42 + runner * Math.PI + .6, lane = runner ? 4 : 1;
      for (let segment = 0; segment < 14; segment++) {
        stroke([point(a - segment * .026, lane), point(a - (segment + 1) * .026, lane)], color((1 - segment / 14) * .9), 2);
      }
      const head = point(a, lane);
      ctx.beginPath(); ctx.arc(head.x, head.y, 2.4, 0, TAU); ctx.fillStyle = color(.95); ctx.fill();
    }
    ctx.restore();
  }
  function code(opacity) {
    if (opacity < .005) return;
    ctx.save(); ctx.globalAlpha = opacity;
    const n = 11, grid = [];
    for (let j = 0; j < n; j++) {
      const row = [];
      for (let i = 0; i < n; i++) {
        const x = (i - 5) * width * .085, y = (j - 5) * height * .055;
        const wave = Math.sin(i * .62 + time * .7) * Math.cos(j * .48 - time * .38) * height * .032;
        row.push({ x: width * .5 + x + y * .24 + px * 10, y: height * .48 + y - x * .23 + wave + py * 10 });
      }
      grid.push(row);
    }
    for (let k = 0; k < n; k++) {
      stroke(grid[k], color(k % 3 ? .18 : .32), .85);
      stroke(grid.map(row => row[k]), color(k % 3 ? .18 : .32), .85);
    }
    const scan = (time * .65) % (n - 1), col = Math.floor(scan), mix = scan - col;
    stroke(grid.map(row => ({ x: row[col].x + (row[col + 1].x - row[col].x) * mix, y: row[col].y + (row[col + 1].y - row[col].y) * mix })), color(.7), 1.7);
    for (let j = 0; j < n; j += 2) for (let i = 0; i < n; i += 2) {
      ctx.beginPath(); ctx.arc(grid[j][i].x, grid[j][i].y, 1.7, 0, TAU); ctx.fillStyle = color(.5); ctx.fill();
    }
    ctx.restore();
  }
  function draw() {
    if (!width || !height || lost) return;
    ctx.clearRect(0, 0, width, height); track(1 - blend); code(blend);
  }
  const canRun = () => visible && !document.hidden && !reduced() && !lost;
  function frame(now) {
    raf = 0; if (!canRun()) { last = 0; return; }
    const dt = last ? Math.min((now - last) / 1000, .05) : 0; last = now; time += dt;
    const ease = 1 - Math.exp(-dt * 5);
    px += (mx - px) * ease; py += (my - py) * ease; blend += (mode - blend) * ease;
    draw(); raf = requestAnimationFrame(frame);
  }
  function sync() {
    if (!canRun()) {
      cancelAnimationFrame(raf); raf = last = 0;
      if (reduced()) { blend = mode; px = py = mx = my = 0; draw(); }
    } else if (!raf) raf = requestAnimationFrame(frame);
  }
  function resize() {
    width = stage.clientWidth; height = stage.clientHeight; if (!width || !height) return;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(); stage.dataset.canvasReady = 'true'; sync();
  }
  function setMode(name) {
    const selected = name === 'code' ? 'code' : 'track'; mode = selected === 'code' ? 1 : 0;
    stage.dataset.visualMode = selected;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.visual === selected)));
    const caption = stage.querySelector('#visual-caption'), description = stage.querySelector('#visual-description');
    if (caption) caption.textContent = mode ? 'CODE / RASA INGIN TAHU' : 'TRACK / DISIPLIN';
    if (description) description.textContent = mode ? 'Ide kecil, kemungkinan baru.' : 'Terus bergerak. Terus bertumbuh.';
    document.dispatchEvent(new CustomEvent('apw:visualchange', { detail: { mode: selected } }));
    if (reduced()) { blend = mode; draw(); } else sync();
  }
  stage.addEventListener('pointermove', event => {
    if (reduced() || !fine.matches || event.pointerType !== 'mouse' || event.target.closest('button')) return;
    const r = stage.getBoundingClientRect();
    mx = Math.max(-1, Math.min(1, (event.clientX - r.left) / r.width * 2 - 1));
    my = Math.max(-1, Math.min(1, (event.clientY - r.top) / r.height * 2 - 1));
  }, { passive: true });
  stage.addEventListener('pointerleave', () => { mx = my = 0; });
  buttons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.visual)));
  if (controls) controls.hidden = false;
  if (typeof ResizeObserver === 'function') new ResizeObserver(resize).observe(stage); else addEventListener('resize', resize);
  if (typeof IntersectionObserver === 'function') new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(stage);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('apw:motionchange', sync); system.addEventListener('change', sync);
  document.addEventListener('apw:themechange', draw);
  canvas.addEventListener('contextlost', () => { lost = true; sync(); delete stage.dataset.canvasReady; if (controls) controls.hidden = true; });
  canvas.addEventListener('contextrestored', () => { lost = false; resize(); if (controls) controls.hidden = false; });
  resize(); setMode(stage.dataset.visualMode);
}
