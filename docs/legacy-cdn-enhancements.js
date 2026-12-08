// Optional, version-pinned CDN upgrades. A CDN failure never disables local controls.
const cdn='https://cdn.jsdelivr.net/npm/';
const root=document.documentElement;
const reduced=()=>root.dataset.reducedMotion==='true'||matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer:fine) and (hover:hover)');
const load=path=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=cdn+path;s.async=true;s.onload=resolve;s.onerror=reject;document.head.append(s);});
const style=path=>new Promise((resolve,reject)=>{const l=document.createElement('link');l.rel='stylesheet';l.href=cdn+path;l.onload=resolve;l.onerror=reject;document.head.append(l);});
const status=Object.create(null);window.apwEnhancementStatus=status;
const optional=(name,fn)=>{status[name]='loading';Promise.resolve().then(fn).then(v=>status[name]=v===false?'not applicable':'active').catch(()=>{status[name]='fallback';});};
optional('Lucide',async()=>{
 const icons=[...document.querySelectorAll('[data-icon-fallback]')];if(!icons.length)return false;
 await load('lucide@0.468.0/dist/umd/lucide.min.js');if(!window.lucide?.createIcons)throw Error('Lucide unavailable');
 icons.forEach(svg=>{const i=document.createElement('i');i.setAttribute('data-lucide',svg.dataset.iconFallback);i.className='icon';i.setAttribute('aria-hidden','true');svg.replaceWith(i);});window.lucide.createIcons();
});
optional('GSAP',async()=>{
 await load('gsap@3.13.0/dist/gsap.min.js');const gsap=window.gsap;if(!gsap)throw Error('GSAP unavailable');
 const results=await Promise.allSettled([load('gsap@3.13.0/dist/ScrollTrigger.min.js'),load('gsap@3.13.0/dist/SplitText.min.js'),load('lenis@1.3.4/dist/lenis.min.js')]);
 const {ScrollTrigger,SplitText,Lenis}=window;
 for(const plugin of [ScrollTrigger,SplitText])if(plugin)gsap.registerPlugin(plugin);
 status.ScrollTrigger=ScrollTrigger?'active':'fallback';status.SplitText=SplitText?'active':'fallback';status.Lenis=Lenis?'available':'fallback';
 let ctx,split,lenis,tick,initial=true;
 const setup=()=>{ctx?.revert();split?.revert();split=null;lenis?.destroy();lenis=null;if(tick)gsap.ticker.remove(tick);tick=null;if(reduced())return;
 ctx=gsap.context(()=>{
  const h=document.querySelector('.hero h1');if(h&&SplitText&&initial&&scrollY<80&&!location.hash){split=new SplitText(h,{type:'chars',aria:'auto'});gsap.from(split.chars,{y:10,opacity:.55,stagger:.028,duration:.55,clearProps:'transform,opacity',onComplete:()=>{split?.revert();split=null;}});}
  if(ScrollTrigger){gsap.utils.toArray('.section-head h2,.showcase .project-body,.record-value').forEach(el=>{gsap.from(el,{y:24,opacity:.5,duration:.85,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},clearProps:'transform,opacity'});});}
 });
 if(Lenis&&fine.matches){lenis=new Lenis({anchors:false,smoothWheel:true});if(ScrollTrigger)lenis.on('scroll',ScrollTrigger.update);tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);status.Lenis='active';}
 initial=false;};setup();document.addEventListener('apw:motionchange',setup);
});
optional('Vanilla Tilt',async()=>{
 const els=[...document.querySelectorAll('.showcase .project-visual,.catalog-grid .project-visual')];if(!els.length)return false;
 await load('vanilla-tilt@1.8.1/dist/vanilla-tilt.min.js');const setup=()=>{els.forEach(el=>el.vanillaTilt?.destroy());if(!reduced()&&fine.matches)window.VanillaTilt.init(els,{max:3,speed:650,scale:1.01,gyroscope:false});};setup();document.addEventListener('apw:motionchange',setup);
});
optional('Three.js',async()=>{
 const host=document.querySelector('.kinetic-stage');if(!host||!fine.matches||reduced())return false;
 const T=await import(cdn+'three@0.170.0/build/three.module.js');if(reduced())return false;
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.domElement.className='hero-webgl';renderer.domElement.setAttribute('aria-hidden','true');host.prepend(renderer.domElement);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.1,100);camera.position.set(0,0,8.8);const group=new T.Group();scene.add(group);
 const points=(t,u)=>{const r=1.65+.52*Math.cos(3*t),bank=.65*Math.sin(3*t+.5);return new T.Vector3((r+u*Math.cos(bank))*Math.cos(2*t),(r+u*Math.cos(bank))*Math.sin(2*t),.6*Math.sin(3*t)+u*Math.sin(bank));};
 const pos=[],idx=[],steps=260;for(let i=0;i<=steps;i++){const t=i/steps*Math.PI*2;for(const u of [-.42,.42])pos.push(...points(t,u).toArray());if(i<steps){const j=i*2;idx.push(j,j+1,j+2,j+1,j+3,j+2);}}
 const surface=new T.BufferGeometry();surface.setAttribute('position',new T.Float32BufferAttribute(pos,3));surface.setIndex(idx);surface.computeVertexNormals();group.add(new T.Mesh(surface,new T.MeshStandardMaterial({color:0x313b24,metalness:.55,roughness:.42,side:T.DoubleSide})));
 for(let j=0;j<7;j++){const line=[];for(let i=0;i<=steps;i++)line.push(points(i/steps*Math.PI*2,-.42+.84*j/6));const curve=new T.CatmullRomCurve3(line);const tube=new T.TubeGeometry(curve,steps,j===0||j===6?.012:.006,5,false);group.add(new T.Mesh(tube,new T.MeshBasicMaterial({color:j===0||j===3||j===6?0xc6ff00:0x9ea992})));}
 scene.add(new T.HemisphereLight(0xe8ffc3,0x141a0c,2.2));const key=new T.DirectionalLight(0xffffff,2.5);key.position.set(1,2,4);scene.add(key);group.rotation.set(.55,-.23,-.15);
 let mx=0,my=0,visible=true,frame=0,disposed=false;const resize=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();};const ro=new ResizeObserver(resize);ro.observe(host);resize();const io=new IntersectionObserver(([e])=>visible=e.isIntersecting);io.observe(host);
 const move=e=>{const r=host.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;};const leave=()=>{mx=my=0;};host.addEventListener('pointermove',move);host.addEventListener('pointerleave',leave);
 const stop=()=>{if(disposed)return;disposed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',leave);group.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});renderer.dispose();renderer.domElement.remove();delete host.dataset.renderer;};
 const render=()=>{if(disposed)return;frame=requestAnimationFrame(render);if(!visible||document.hidden||reduced())return;group.rotation.x+=(.55+my*.32-group.rotation.x)*.055;group.rotation.y+=(-.23+mx*.4-group.rotation.y)*.055;renderer.render(scene,camera);host.dataset.renderer='webgl';};
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();stop();status['Three.js']='fallback';});document.addEventListener('apw:motionchange',()=>{if(reduced())stop();});render();
});
optional('Swiper',async()=>{
 const grid=document.querySelector('.certificate-grid');if(!grid)return false;await Promise.all([load('swiper@11.2.10/swiper-bundle.min.js'),style('swiper@11.2.10/swiper-bundle.min.css')]);if(!window.Swiper)throw Error('Swiper unavailable');
 const controls=document.querySelector('.gallery-controls');const prev=controls?.querySelector('.gallery-prev'),next=controls?.querySelector('.gallery-next');if(!controls||!prev||!next)return false;
 const wrapper=document.createElement('div');wrapper.className='swiper-wrapper';[...grid.children].forEach(el=>{el.classList.add('swiper-slide');wrapper.append(el);});grid.classList.remove('native-gallery');grid.classList.add('swiper','enhanced-gallery');grid.append(wrapper);grid.dataset.swiperReady='true';controls.hidden=false;prev.disabled=false;next.disabled=false;
 try{const swiper=new window.Swiper(grid,{slidesPerView:1.12,spaceBetween:16,speed:reduced()?0:350,watchOverflow:true,breakpoints:{768:{slidesPerView:2.1},1100:{slidesPerView:3}},navigation:{prevEl:prev,nextEl:next},on:{lock(){controls.hidden=true;},unlock(){controls.hidden=false;}}});document.addEventListener('apw:motionchange',()=>{swiper.params.speed=reduced()?0:350;});}catch(e){[...wrapper.children].forEach(el=>{el.classList.remove('swiper-slide');grid.append(el);});wrapper.remove();grid.classList.remove('swiper','enhanced-gallery');grid.classList.add('native-gallery');delete grid.dataset.swiperReady;throw e;}
});
optional('PhotoSwipe',async()=>{
 const dialog=document.querySelector('#certificate-dialog');if(!dialog)return false;const [{default:PhotoSwipe}]=await Promise.all([import(cdn+'photoswipe@5.4.4/dist/photoswipe.esm.js'),style('photoswipe@5.4.4/dist/photoswipe.css')]);
 const img=dialog.querySelector('#certificate-image');const btn=document.createElement('button');btn.type='button';btn.className='button button-secondary';btn.textContent='Zoom interaktif';dialog.querySelector('.certificate-dialog-foot')?.append(btn);btn.addEventListener('click',()=>{if(!img.complete||!img.naturalWidth)return;dialog.close();const ps=new PhotoSwipe({dataSource:[{src:img.src,width:img.naturalWidth,height:img.naturalHeight,alt:img.alt}],showHideAnimationType:reduced()?'none':'fade'});ps.init();});
});
