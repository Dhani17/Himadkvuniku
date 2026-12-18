document.addEventListener('DOMContentLoaded',()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const $$=s=>[...document.querySelectorAll(s)];
 const spring='cubic-bezier(.2,1.5,.4,1)';
 const watch=(els,fn,t=.15)=>{const o=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{o.unobserve(e.target);fn(e.target,i)}),{threshold:t});els.forEach(el=>o.observe(el))};
 // muncul berurutan saat di-scroll
 watch($$('.section-title,.section-kicker,.intro-card,.profile-right>*,.leader-card,.division-card,.stat,.member-card,.periode-card,.listing-card,.related-card,.sidebar-card,.gallery-item,.photo-grid figure,.page-heading h1,.detail-hero h1'),(el,i)=>el.animate([{opacity:0,translate:'0 36px'},{opacity:1,translate:'0 0'}],{duration:800,delay:Math.min(i*80,600),easing:spring,fill:'backwards'}),.1);
 $$('.ribbon path').forEach(p=>p.setAttribute('pathLength','1'));
 watch($$('.ribbon'),el=>el.classList.add('draw'),0);
 // angka statistik naik, berakhir di teks asli
 watch($$('.stat strong'),el=>{const text=el.textContent,n=parseInt(text),from=n>1000?n-30:0,t0=performance.now();
  const step=t=>{const k=Math.min((t-t0)/1500,1);el.textContent=k<1?Math.round(from+(n-from)*k):text;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
 // progress bar + parallax pita
 const bar=document.body.appendChild(Object.assign(document.createElement('div'),{className:'progress'}));
 const onScroll=()=>{bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`;
  $$('.ribbon').forEach(r=>r.style.translate=`0 ${r.parentElement.getBoundingClientRect().top*.12}px`)};
 addEventListener('scroll',onScroll,{passive:true});onScroll();
 // kartu miring ikut kursor
 const cards='.periode-card,.leader-card,.division-card,.content-card,.member-card';let last;
 const reset=()=>{if(last){last.style.rotate=last.style.scale='';last=null}};
 document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(document.body.classList.contains('editing')){last=null;return}const c=e.target.closest(cards+':not([data-edited])');if(c!==last)reset();if(!c)return;last=c;
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5;c.style.rotate=`${x*5}deg`;c.style.scale='1.04'});
 // stiker bisa diseret
 $$('.sticker').forEach(s=>{let sx,sy,x=0,y=0;
  s.onpointerdown=e=>{s.setPointerCapture(e.pointerId);sx=e.clientX-x;sy=e.clientY-y};
  s.onpointermove=e=>{if(document.body.classList.contains('editing')||!s.hasPointerCapture(e.pointerId))return;x=e.clientX-sx;y=e.clientY-sy;s.style.translate=`${x}px ${y}px`}});
 // partikel kursor + confetti klik
 const busy=()=>document.body.classList.contains('editing')||document.querySelector('.game.open');
 const spark=(x,y,dx,dy,i,ms)=>{const b=document.body.appendChild(document.createElement('i'));b.className='burst';
  b.style.cssText=`left:${x-6}px;top:${y-6}px;background:var(${i%2?'--lime':'--purple'});border-radius:${i%3?'50%':'3px'}`;
  b.animate([{translate:'0 0',scale:1,opacity:1},{translate:`${dx}px ${dy}px`,scale:.2,rotate:'220deg',opacity:0}],{duration:ms,easing:'ease-out'}).onfinish=()=>b.remove()};
 let lastT=0,n=0;
 document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||busy()||e.timeStamp-lastT<35)return;lastT=e.timeStamp;spark(e.clientX,e.clientY,Math.random()*40-20,20+Math.random()*30,n++,700)});
 document.addEventListener('click',e=>{if(!e.detail||busy())return;for(let i=0;i<12;i++){const a=i*Math.PI/6;spark(e.clientX,e.clientY,Math.cos(a)*70,Math.sin(a)*70,i,600)}});
 // carousel jalan sendiri, berhenti saat disentuh
 $$('.carousel-wrap').forEach(w=>{let hold=false,seen=false;
  w.onpointerenter=w.onfocusin=w.ontouchstart=()=>hold=true;w.onpointerleave=w.onfocusout=()=>hold=false;
  new IntersectionObserver(([e])=>seen=e.isIntersecting).observe(w);
  setInterval(()=>{if(seen&&!hold&&!document.body.classList.contains('editing'))w.querySelector('.carousel-arrow.next')?.click()},3500)});
});
