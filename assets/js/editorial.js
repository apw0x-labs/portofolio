export function initGallery(){
 const root=document.documentElement;
 const reduced=()=>root.dataset.reducedMotion==='true'||matchMedia('(prefers-reduced-motion: reduce)').matches;
const gallery=document.querySelector('.certificate-grid');
if(gallery){
 gallery.classList.add('native-gallery');
 const nav=document.createElement('div');nav.className='gallery-controls';nav.innerHTML='<span class="gallery-help">Geser untuk melihat sertifikat</span><button class="button button-secondary gallery-prev" type="button" aria-label="Sertifikat sebelumnya">Sebelumnya</button><button class="button button-secondary gallery-next" type="button" aria-label="Sertifikat berikutnya">Berikutnya</button>';gallery.after(nav);
 const prev=nav.querySelector('.gallery-prev'),next=nav.querySelector('.gallery-next');
 const sync=()=>{if(gallery.dataset.swiperReady==='true')return;prev.disabled=gallery.scrollLeft<=2;next.disabled=gallery.scrollLeft+gallery.clientWidth>=gallery.scrollWidth-2;nav.hidden=gallery.scrollWidth<=gallery.clientWidth+2;};
 const slide=direction=>{if(gallery.dataset.swiperReady==='true')return;const item=gallery.querySelector('.certificate-card');gallery.scrollBy({left:direction*((item?.getBoundingClientRect().width||gallery.clientWidth)+16),behavior:reduced()?'instant':'smooth'});};
 prev.addEventListener('click',()=>slide(-1));next.addEventListener('click',()=>slide(1));gallery.addEventListener('scroll',sync,{passive:true});if(typeof ResizeObserver==='function')new ResizeObserver(sync).observe(gallery);sync();
}

}
