let initialized = false;
export function initMotion() {
  if(initialized)return;initialized=true;
  const root=document.documentElement;
  const reduced=()=>root.dataset.reducedMotion==='true'||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=matchMedia('(hover: hover) and (pointer: fine)');
  const progress=document.querySelector('#reading-progress');
  const rail=document.querySelector('[data-chapter-rail]');
  const chapters=rail?[...rail.querySelectorAll('a')].map(a=>({a,el:document.getElementById(a.hash.slice(1))})).filter(x=>x.el):[];
  if(rail)rail.hidden=false;
  const visuals=[...document.querySelectorAll('[data-scroll-visual]')];
  let queued=false;
  const update=()=>{
    queued=false;
    if(progress){const max=root.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;}
    let active=chapters[0];
    for(const chapter of chapters){if(chapter.el.getBoundingClientRect().top<innerHeight*.36)active=chapter;}
    for(const chapter of chapters){if(chapter===active)chapter.a.setAttribute('aria-current','location');else chapter.a.removeAttribute('aria-current');}
    for(const visual of visuals){
      if(reduced()){visual.style.removeProperty('--visual-shift');continue;}
      const r=visual.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;
      visual.style.setProperty('--visual-shift',`${Math.max(-13,Math.min(13,(innerHeight/2-r.top-r.height/2)*.065))}px`);
    }
  };
  const queue=()=>{if(!queued){queued=true;requestAnimationFrame(update);}};
  window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue,{passive:true});if(typeof ResizeObserver==='function')new ResizeObserver(queue).observe(document.body);update();
  // Native entrance animation; no initial hidden state that could strand content.
  const seen=new WeakSet(),running=new Set();let observer;
  const play=(el,options={})=>{
    if(reduced()||typeof el.animate!=='function')return;
    const a=el.animate([{opacity:.12,transform:`translateY(${options.shift||42}px)`},{opacity:1,transform:'translateY(0)'}],{duration:options.duration||820,delay:options.delay||0,easing:'cubic-bezier(.19,1,.22,1)',fill:'backwards'});
    running.add(a);const done=()=>running.delete(a);a.addEventListener('finish',done,{once:true});a.addEventListener('cancel',done,{once:true});
  };
  function reveal(){
    observer?.disconnect();running.forEach(a=>a.cancel());running.clear();if(reduced()||typeof IntersectionObserver!=='function')return;
    observer=new IntersectionObserver(entries=>{
      let stagger=0;
      for(const {target,isIntersecting} of entries){if(!isIntersecting||seen.has(target)||target.hidden)continue;seen.add(target);observer.unobserve(target);play(target,{delay:Math.min(stagger++*65,180)});}
    },{threshold:.12});
    document.querySelectorAll('[data-reveal],.detail-section,.detail-hero,.catalog-grid .project-card').forEach(el=>{if(!seen.has(el))observer.observe(el);});
  }
  reveal();
  const animated=document.querySelectorAll('.motion-stage,.motion-ticker,.showcase .project-visual');
  if(typeof IntersectionObserver==='function'){
    const pauseObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('motion-paused',!e.isIntersecting)),{rootMargin:'60px'});
    animated.forEach(el=>pauseObserver.observe(el));
  }
  const resetVisual=el=>['--tilt-x','--tilt-y','--px','--py'].forEach(k=>el.style.removeProperty(k));
  for(const el of visuals){
    el.addEventListener('pointermove',e=>{if(!fine.matches||reduced())return;const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--tilt-x',`${-y*8}deg`);el.style.setProperty('--tilt-y',`${x*8}deg`);el.style.setProperty('--px',`${(x+.5)*100}%`);el.style.setProperty('--py',`${(y+.5)*100}%`);});
    el.addEventListener('pointerleave',()=>resetVisual(el));
  }
  for(const el of document.querySelectorAll('.magnetic')){
    el.addEventListener('pointermove',e=>{if(!fine.matches||reduced())return;const r=el.getBoundingClientRect();el.style.translate=`${(e.clientX-r.left-r.width/2)*.12}px ${(e.clientY-r.top-r.height/2)*.18}px`;});
    el.addEventListener('pointerleave',()=>{el.style.translate='';});
  }
  // Filter change feedback is applied to actual visible entries, not placeholders.
  document.addEventListener('click',event=>{
    const btn=event.target.closest('[data-timeline-filter],[data-semester-filter],[data-project-filter]');if(!btn||reduced())return;
    const selector=btn.hasAttribute('data-timeline-filter')?'[data-timeline-item]:not([hidden])':btn.hasAttribute('data-semester-filter')?'[data-semester-panel]:not([hidden])':'.catalog-grid [data-project-card]:not([hidden])';
    [...document.querySelectorAll(selector)].forEach((el,i)=>play(el,{shift:14,duration:390,delay:Math.min(i*48,160)}));
  });
  document.addEventListener('apw:motionchange',()=>{visuals.forEach(resetVisual);document.querySelectorAll('.magnetic').forEach(el=>{el.style.translate='';});reveal();queue();});
}
