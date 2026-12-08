// Procedural local artwork: no imports, textures, WebGL, or network dependency.
export function initVisualLab() {
  const stage = document.querySelector('#motion-stage');
  const canvas = stage?.querySelector('#motion-canvas');
  if (!stage || !canvas) return;
  const root = document.documentElement;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return; // CSS/SVG fallback is already animated.
  const controls = stage.querySelector('[data-visual-controls]');
  const buttons = [...stage.querySelectorAll('[data-visual]')];
  const system = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => root.dataset.reducedMotion === 'true' || system.matches;
  const TAU = Math.PI * 2;
  let width = 0, height = 0, raf = 0, last = 0, time = 0;
  let visible = true, mode = 0, blend = 0, mx = 0, my = 0, px = 0, py = 0;
  const lerp = (a,b,k) => a + (b-a)*k;
  const project = (x,y,z,angleX,angleY,angleZ=0) => {
    const cy=Math.cos(angleY), sy=Math.sin(angleY), cx=Math.cos(angleX), sx=Math.sin(angleX), cz=Math.cos(angleZ), sz=Math.sin(angleZ);
    let a=x*cy+z*sy, c=-x*sy+z*cy;
    let b=y*cx-c*sx; c=y*sx+c*cx;
    const q=a*cz-b*sz, r=a*sz+b*cz, scale=Math.min(width,height)*.178 * 5.6/(5.6-c);
    return { x:width/2+q*scale, y:height*.48+r*scale, z:c };
  };
  const line = (points,color,w=1,close=false) => {
    if (!points.length) return;
    ctx.beginPath(); ctx.moveTo(points[0].x,points[0].y);
    for(let i=1;i<points.length;i++) ctx.lineTo(points[i].x,points[i].y);
    if(close)ctx.closePath(); ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
  };
  const dot = (p,r,color) => { ctx.beginPath();ctx.arc(p.x,p.y,r,0,TAU);ctx.fillStyle=color;ctx.fill(); };
  function track(t,opacity) {
    if(opacity<.005)return;
    ctx.save();ctx.globalAlpha=opacity;
    const rx=.62+Math.sin(t*.54)*.27+py*.43, ry=t*.33+px*.72, rz=-.32+Math.sin(t*.37)*.12;
    const path = (a,lane) => {
      const rad=1.5+.48*Math.cos(a*3), bank=.65*Math.sin(a*3+.4), u=(lane-4)*.095;
      return project((rad+u*Math.cos(bank))*Math.cos(a*2),(rad+u*Math.cos(bank))*Math.sin(a*2),.65*Math.sin(3*a)+u*Math.sin(bank),rx,ry,rz);
    };
    // Draw the ribbon as small depth-sorted quads for dimensional shading.
    const segs=144, faces=[];
    for(let i=0;i<segs;i++){
      const a=i/segs*TAU,b=(i+1)/segs*TAU;
      const pts=[path(a,0),path(b,0),path(b,8),path(a,8)];
      faces.push({pts,z:pts.reduce((sum,p)=>sum+p.z,0)/4});
    }
    faces.sort((a,b)=>a.z-b.z);
    for(const {pts,z} of faces){
      const g=Math.max(18,Math.min(68,Math.round(35+z*13)));
      ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);pts.slice(1).forEach(p=>ctx.lineTo(p.x,p.y));ctx.closePath();ctx.fillStyle=`rgba(${Math.round(g*.66)},${g},${Math.round(g*.4)},.72)`;ctx.fill();
    }
    for(let l=0;l<=8;l++){
      const pts=[];for(let i=0;i<=segs;i++)pts.push(path(i/segs*TAU,l));
      const bright=l===0||l===4||l===8;
      line(pts,bright?'rgba(197,255,0,.8)':'rgba(166,191,121,.44)',bright?1.65:.75,true);
    }
    // Moving luminous runners are decorative, not athlete tracking data.
    for(let k=0;k<3;k++){
      const a=t*.72+k*TAU/3, l=k===0?0:k===1?4:8;
      const pts=[];for(let i=0;i<=30;i++)pts.push(path(a-i*.011,l));
      ctx.save();ctx.shadowColor='#c6ff00';ctx.shadowBlur=11;line(pts,'#d5ff76',2.8);dot(pts[0],3.5,'#f1ffd0');ctx.restore();
    }
    ctx.restore();
  }
  function code(t,opacity){
    if(opacity<.005)return;
    ctx.save();ctx.globalAlpha=opacity;
    const n=14, coords=[], rx=.75+py*.38, ry=.3*Math.sin(t*.4)+px*.55, rz=-.28;
    for(let j=0;j<n;j++){
      const row=[];
      for(let i=0;i<n;i++){
        const x=(i-(n-1)/2)*.29,y=(j-(n-1)/2)*.29;
        const z=.43*Math.sin(x*2.2+t*1.6)*Math.cos(y*1.8-t*.85)+.18*Math.sin((x+y)*3+t);
        row.push(project(x,y,z,rx,ry,rz));
      }
      coords.push(row);
    }
    for(let j=0;j<n;j++){
      line(coords[j],j%4===0?'rgba(198,255,0,.65)':'rgba(136,167,88,.35)',j%4===0?1.5:.75);
      line(coords.map(r=>r[j]),j%4===0?'rgba(198,255,0,.65)':'rgba(136,167,88,.35)',j%4===0?1.5:.75);
    }
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const intensity=(Math.sin(i*.7+j*.6-t*2)+1)/2;
      dot(coords[j][i],.8+intensity*1.3,`rgba(198,255,0,${.16+intensity*.74})`);
    }
    const col=Math.floor((t*3)%n),row=Math.floor((t*2)%n);
    ctx.save();ctx.shadowColor='#c6ff00';ctx.shadowBlur=12;line(coords[row],'#d8ff87',2);line(coords.map(r=>r[col]),'#d8ff87',2);dot(coords[row][col],3.2,'#efffd4');ctx.restore();ctx.restore();
  }
  function draw(){
    if(!width||!height)return;
    ctx.clearRect(0,0,width,height);
    const glow=ctx.createRadialGradient(width*.5,height*.47,0,width*.5,height*.47,Math.min(width,height)*.48);
    glow.addColorStop(0,'rgba(139,183,48,.12)');glow.addColorStop(1,'rgba(139,183,48,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
    track(time,1-blend);code(time,blend);
  }
  const canRun=()=>visible&&!document.hidden&&!reduced();
  function frame(now){
    raf=0;if(!canRun()){last=0;return;}
    const dt=last?Math.min((now-last)/1000,.045):0;last=now;time+=dt;
    const smooth=1-Math.exp(-dt*7);
    px=lerp(px,mx,smooth);py=lerp(py,my,smooth);blend=lerp(blend,mode,smooth);
    draw();raf=requestAnimationFrame(frame);
  }
  function sync(){
    if(!canRun()){cancelAnimationFrame(raf);raf=0;last=0;if(reduced()){blend=mode;px=py=mx=my=0;draw();}return;}
    if(!raf){last=0;raf=requestAnimationFrame(frame);}
  }
  function resize(){
    const r=stage.getBoundingClientRect();width=stage.clientWidth;height=stage.clientHeight;if(!width||!height)return;
    const dpr=Math.min(window.devicePixelRatio||1,1.65);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw();stage.dataset.canvasReady='true';sync();
  }
  function setMode(name){
    mode=name==='code'?1:0;stage.dataset.visualMode=name;
    buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.visual===name)));
    stage.querySelector('#visual-caption').textContent=mode?'CODE / GELOMBANG DATA':'TRACK / LINTASAN';
    stage.querySelector('#visual-description').textContent=reduced()?'Visual statis · gerakan dikurangi.':'Gerakkan pointer atau sentuh visual.';
    if(reduced()){blend=mode;draw();}else sync();
  }
  function point(event){
    if(reduced()||event.target.closest('button'))return;
    const r=stage.getBoundingClientRect();mx=Math.max(-1,Math.min(1,(event.clientX-r.left)/r.width*2-1));my=Math.max(-1,Math.min(1,(event.clientY-r.top)/r.height*2-1));
  }
  stage.addEventListener('pointermove',point,{passive:true});stage.addEventListener('pointerdown',point,{passive:true});
  const reset=()=>{mx=my=0;};stage.addEventListener('pointerleave',reset);stage.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')reset();});stage.addEventListener('pointercancel',reset);
  buttons.forEach(btn=>btn.addEventListener('click',()=>setMode(btn.dataset.visual)));
  controls.hidden=false;
  if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(stage);else window.addEventListener('resize',resize);
  if(typeof IntersectionObserver==='function')new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();}).observe(stage);
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('apw:motionchange',()=>{setMode(stage.dataset.visualMode);sync();});
  canvas.addEventListener('contextlost',()=>{cancelAnimationFrame(raf);raf=0;delete stage.dataset.canvasReady;controls.hidden=true;});
  resize();setMode('track');
}
