document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';});}
 // Generate homepage carousels from the same local content database used by the listing pages.
 const carousels=[];
 document.querySelectorAll('.carousel-track[data-content-type]').forEach(track=>{
  const type=track.dataset.contentType,items=window.CONTENT_DATA?.[type]||[];
  const viewport=track.closest('.carousel-viewport'),wrap=track.closest('.carousel-wrap');
  if(!viewport||!items.length)return;
  track.innerHTML=items.map(x=>`<a class="content-card carousel-card" href="detail-konten.html?type=${type}&id=${encodeURIComponent(x.id)}"><div class="carousel-card-image"><img src="${x.image}" alt="${x.title}" loading="lazy"><span class="card-tag">${x.tag}</span></div><div class="card-body"><h3>${x.title}</h3><div class="card-meta"><i class="fa-regular fa-calendar"></i>${x.date}</div><span class="card-open">Lihat detail <i class="fa-solid fa-arrow-right"></i></span></div></a>`).join('');
  const dots=wrap.querySelector(`[data-dots-for="${track.id}"]`);
  if(dots)dots.innerHTML=items.map((x,i)=>`<button type="button" class="carousel-dot${i===0?' active':''}" data-index="${i}" aria-label="Buka slide ${i+1}" aria-current="${i===0?'true':'false'}"></button>`).join('');
  const state={track,viewport,items,index:0,dots};carousels.push(state);
  function setIndex(index){
   state.index=(index+items.length)%items.length;
   const cards=[...track.children];
   cards.forEach((card,i)=>{card.classList.toggle('is-active',i===state.index);card.classList.toggle('is-neighbor',Math.abs(i-state.index)===1||Math.abs(i-state.index)===items.length-1);});
   if(dots)[...dots.children].forEach((dot,i)=>{dot.classList.toggle('active',i===state.index);dot.setAttribute('aria-current',i===state.index?'true':'false');});
   position();
  }
  function position(){
   const cards=[...track.children];if(!cards.length)return;
   const mobile=window.matchMedia('(max-width:680px)').matches;
   const gap=mobile?12:16;
   const cardWidth=mobile?Math.min(viewport.clientWidth*.76,360):(viewport.clientWidth-2*gap)/3;
   cards.forEach(card=>{card.style.width=`${cardWidth}px`;card.style.flexBasis=`${cardWidth}px`;});
   const active=cards[state.index];const center=active.offsetLeft+active.offsetWidth/2;
   track.style.transform=`translate3d(${viewport.clientWidth/2-center}px,0,0)`;
  }
  wrap.querySelectorAll('.carousel-arrow').forEach(btn=>btn.addEventListener('click',()=>setIndex(state.index+(btn.classList.contains('next')?1:-1))));
  if(dots)dots.addEventListener('click',e=>{const dot=e.target.closest('.carousel-dot');if(dot)setIndex(Number(dot.dataset.index));});
  track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();setIndex(state.index+1)}if(e.key==='ArrowLeft'){e.preventDefault();setIndex(state.index-1)}});
  setIndex(0);
 });
 window.addEventListener('resize',()=>carousels.forEach(c=>{const cards=[...c.track.children];const active=cards[c.index];if(!active)return;const mobile=window.matchMedia('(max-width:680px)').matches,gap=mobile?12:16,w=mobile?Math.min(c.viewport.clientWidth*.76,360):(c.viewport.clientWidth-2*gap)/3;cards.forEach(el=>{el.style.width=`${w}px`;el.style.flexBasis=`${w}px`;});c.track.style.transform=`translate3d(${c.viewport.clientWidth/2-(active.offsetLeft+active.offsetWidth/2)}px,0,0)`;}));
 // Scroll reveal animations.
 const revealTargets=document.querySelectorAll('.section,.leader-card,.division-card,.content-card,.page-heading,.detail-content,.related-section');
 revealTargets.forEach(el=>el.classList.add('reveal'));
 if('IntersectionObserver'in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>observer.observe(el));
 }else revealTargets.forEach(el=>el.classList.add('is-visible'));
 // Active section in the main navigation.
 const links=[...document.querySelectorAll('.nav-links a[href^="#"]')];
 const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 if('IntersectionObserver'in window&&sections.length){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>io.observe(s));}
 // Back-to-top control.
 const backTop=document.querySelector('.back-top');
 if(backTop){const toggleTop=()=>backTop.classList.toggle('show',window.scrollY>500);window.addEventListener('scroll',toggleTop,{passive:true});toggleTop();backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
 // Subtle page entrance.
 document.body.classList.add('page-ready');
});