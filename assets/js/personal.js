import { safeUrl, openDialog } from './ui.js';

export function initPersonal() {
  const stage = document.querySelector('#motion-stage');
  const portrait = stage?.querySelector('[data-portrait]');
  const toggle = stage?.querySelector('[data-portrait-toggle]');
  const root = document.documentElement;
  const reduced = () => root.dataset.reducedMotion === 'true' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (stage && portrait && toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const show = portrait.hidden;
      portrait.hidden = !show;
      toggle.setAttribute('aria-pressed', String(show));
      toggle.textContent = show ? 'Foto: ON' : 'Foto: OFF';
      stage.toggleAttribute('data-portrait-hidden', !show);
    });
    const reset = () => { portrait.style.removeProperty('--portrait-x'); portrait.style.removeProperty('--portrait-y'); };
    stage.addEventListener('pointermove', event => {
      if (reduced() || event.pointerType !== 'mouse') return;
      const r = stage.getBoundingClientRect();
      portrait.style.setProperty('--portrait-x', `${((event.clientX-r.left)/r.width-.5)*12}px`);
      portrait.style.setProperty('--portrait-y', `${((event.clientY-r.top)/r.height-.5)*10}px`);
    }, {passive:true});
    stage.addEventListener('pointerleave', reset);
    document.addEventListener('apw:motionchange', reset);
  }
  const dialog = document.querySelector('#photo-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const title = dialog.querySelector('#photo-dialog-title');
  const image = dialog.querySelector('#photo-dialog-image');
  const count = dialog.querySelector('#photo-dialog-count');
  const original = dialog.querySelector('#photo-dialog-original');
  const prev = dialog.querySelector('[data-photo-prev]');
  const next = dialog.querySelector('[data-photo-next]');
  const groups = new Map();
  let active = [], index = 0, startX = null;
  document.querySelectorAll('[data-photo-open]').forEach(link => {
    const url = safeUrl(link.getAttribute('href'));
    if (!url) return;
    const key = link.dataset.photoGroup || 'all';
    if (!groups.has(key)) groups.set(key,[]);
    const list = groups.get(key);
    const entry = {url, title:link.dataset.photoTitle || 'Dokumentasi',link};
    list.push(entry);
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      active = list; index = active.indexOf(entry); render(); openDialog(dialog,link);
    });
  });
  function render() {
    const entry = active[index]; if (!entry) return;
    title.textContent = entry.title; image.src = entry.url; image.alt = entry.title; original.href = entry.url;
    count.textContent = `${index+1} / ${active.length}`;
    prev.disabled = next.disabled = active.length <= 1;
    if (!reduced() && typeof image.animate === 'function') image.animate([{opacity:.3},{opacity:1}],{duration:250});
  }
  function move(step) {if(active.length>1){index=(index+step+active.length)%active.length;render();}}
  prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowLeft'?-1:1);}
  });
  image.addEventListener('pointerdown',event=>{if(event.pointerType==='touch')startX=event.clientX;});
  image.addEventListener('pointerup',event=>{if(startX!==null&&Math.abs(event.clientX-startX)>45)move(event.clientX>startX?-1:1);startX=null;});
  image.addEventListener('pointercancel',()=>{startX=null;});
  dialog.addEventListener('close',()=>{startX=null;});
}
