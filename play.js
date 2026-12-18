document.addEventListener('DOMContentLoaded',()=>{
const $=(s,r=document)=>r.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const add=(h,p=document.body)=>{p.insertAdjacentHTML('beforeend',h);return p.lastElementChild};
const dock=add('<div class="dock"><button class="mode"><i class="fa-solid fa-pen-ruler"></i>Mode Desain</button><button class="mode alt"><i class="fa-solid fa-gamepad"></i>Mini Games</button></div>');
/* ===== MODE DESAIN (tersimpan di browser pengunjung saja) ===== */
const themes={Asli:['#bcf402','#9a15e4','#2a1545'],Riso:['#ffd731','#e0325a','#1d2a6d'],Bauhaus:['#ffd731','#d6361f','#141414'],Mint:['#8ff0c4','#5c4ade','#10302b']};
const fonts={Antonio:'Antonio',Serif:'Georgia',Mono:'monospace',Marker:'"Comic Sans MS",cursive'};
const KEY='hima-desain4:'+location.pathname,editing=()=>document.body.classList.contains('editing');
let st={t:{},stk:[]},hist=[],sel=null;
try{st=JSON.parse(localStorage.getItem(KEY))||st}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
const snap=()=>{hist.push(JSON.stringify(st));if(hist.length>50)hist.shift()};
const els=$$('.section-title,.section-kicker,.intro-card,.profile-right,.leader-card,.division-card,.btn,.stat,.page-heading h1,.detail-hero h1,.member-card,.sticker');
const base=()=>({x:0,y:0,r:0,s:1,z:0});
const val=el=>el.stk||st.t[el.i]||(st.t[el.i]=base());
const paint=el=>{const v=el.stk||st.t[el.i]||base(),on=el.stk||st.t[el.i];
 Object.assign(el.style,{translate:on?`${v.x}px ${v.y}px`:'',rotate:on?v.r+'deg':'',scale:on?v.s:'',zIndex:v.z||''});
 if(on){el.dataset.edited=1;if(getComputedStyle(el).position==='static')el.style.position='relative'}else delete el.dataset.edited};
const box=add('<div class="sel"><i class="rot" title="Putar"></i><i class="siz" title="Skala"></i></div>');
const bar=add('<div class="bar"><div class="row props"></div><div class="row tools"></div><small>Klik elemen. Geser = pindah, bulatan atas = putar, kotak sudut = skala. Panah = geser 1px, Ctrl+Z = undo.</small></div>');
const props=$('.props',bar),tools=$('.tools',bar);
const inputs=[['X','x',1],['Y','y',1],['Putar°','r',1],['Skala %','s',100]].map(([label,k,m])=>{const i=$('input',add(`<label>${label}<input type="number"></label>`,props));
 i.onchange=()=>{if(!sel)return;snap();val(sel)[k]=k==='s'?Math.max(.2,i.value/m):+i.value;update()};return[i,k,m]});
const frame=()=>{box.style.display=sel&&editing()?'block':'none';if(!sel)return;const r=sel.getBoundingClientRect(),v=val(sel),w=sel.offsetWidth*v.s,h=sel.offsetHeight*v.s;
 Object.assign(box.style,{left:r.left+r.width/2-w/2+'px',top:r.top+r.height/2-h/2+'px',width:w+'px',height:h+'px',rotate:v.r+'deg'});
 inputs.forEach(([i,k,m])=>i.value=Math.round(v[k]*m))};
const update=()=>{if(sel)paint(sel);frame();save()};
const select=el=>{sel=el;frame()};
const track=(e,move)=>{e.preventDefault();e.stopPropagation();snap();const t=e.currentTarget;t.setPointerCapture(e.pointerId);t.onpointermove=m=>{move(m);update()};t.onpointerup=t.onpointercancel=()=>t.onpointermove=null};
const mover=(e,el)=>{const v=val(el),x=v.x-e.clientX,y=v.y-e.clientY;track(e,m=>{v.x=x+m.clientX;v.y=y+m.clientY})};
const center=()=>{const r=sel.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
box.onpointerdown=e=>mover(e,sel);
$('.rot',box).onpointerdown=e=>{const[cx,cy]=center(),v=val(sel);track(e,m=>{const a=Math.atan2(m.clientY-cy,m.clientX-cx)*180/Math.PI+90;v.r=m.shiftKey?Math.round(a/15)*15:Math.round(a)})};
$('.siz',box).onpointerdown=e=>{const[cx,cy]=center(),v=val(sel),s=v.s,d=Math.hypot(e.clientX-cx,e.clientY-cy)||1;track(e,m=>v.s=Math.max(.2,Math.min(5,s*Math.hypot(m.clientX-cx,m.clientY-cy)/d)))};
const bind=el=>{el.classList.add('ed');el.addEventListener('pointerdown',e=>{if(!editing())return;select(el);mover(e,el)})};
els.forEach((el,i)=>{el.i=i;bind(el)});
let mine=[];
const sticker=s=>{const el=add(`<span class="mine" style="left:${s.left}px;top:${s.top}px">${s.t}</span>`);el.stk=s;mine.push(el);bind(el);paint(el);return el};
const render=()=>{const th=themes[st.theme];['--lime','--purple','--deep'].forEach((n,i)=>th?document.documentElement.style.setProperty(n,th[i]):document.documentElement.style.removeProperty(n));
 st.font?document.documentElement.style.setProperty('--display',fonts[st.font]):document.documentElement.style.removeProperty('--display');
 mine.forEach(e=>e.remove());mine=[];els.forEach(paint);st.stk.forEach(sticker);select(null);save()};
const btn=(label,fn,p=tools)=>{const b=add(`<button class="pb">${label}</button>`,p);b.onclick=fn;return b};
const act=fn=>()=>{if(!sel)return;snap();fn(val(sel));update()};
const remove=()=>{if(!sel)return;snap();sel.stk?st.stk.splice(st.stk.indexOf(sel.stk),1):delete st.t[sel.i];render()};
const undo=()=>{if(hist.length){st=JSON.parse(hist.pop());render()}};
const place=s=>{snap();st.stk.push(s);select(sticker(s));save()};
btn('↶ Undo',undo);btn('Ke depan',act(v=>v.z=(v.z||1)+1000));btn('Ke belakang',act(v=>v.z=1));
btn('Duplikat stiker',()=>{if(sel?.stk)place({...sel.stk,x:sel.stk.x+30,y:sel.stk.y+30})});
btn('Hapus / kembalikan',remove);
Object.keys(themes).forEach(n=>btn('● '+n,()=>{snap();st.theme=n;render()}));
Object.keys(fonts).forEach(n=>btn('Aa '+n,()=>{snap();st.font=n;render()}));
['✨','🎨','✏️','📐','👁️','🔥'].forEach(t=>btn(t,()=>place({...base(),t,left:innerWidth/2,top:scrollY+innerHeight/3})));
btn('↺ Reset semua',()=>{snap();st={t:{},stk:[]};render()});
render();
dock.children[0].onclick=()=>{dock.children[0].classList.toggle('on',document.body.classList.toggle('editing'));select(null)};
document.addEventListener('click',e=>{if(editing()&&e.target.closest('.ed,.sel')){e.preventDefault();e.stopPropagation()}},true);
addEventListener('scroll',frame,{passive:true});addEventListener('resize',frame);
addEventListener('keydown',e=>{if(!editing()||e.target.matches('input'))return;
 if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();return undo()}
 if(!sel)return;if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();return remove()}
 const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();const k=e.shiftKey?10:1;act(v=>{v.x+=d[0]*k;v.y+=d[1]*k})()});
/* ===== MINI GAMES ===== */
const game=add('<div class="game" role="dialog" aria-label="Mini games"><div class="marquee" aria-hidden="true"><div>'+'<span>Tebak Warna ✦ Pen Tool ✦ Kerning ✦ HIMA DKV</span>'.repeat(12)+'</div></div><h2>MINI GAMES</h2><nav></nav><div class="stage"></div></div>'),nav=$('nav',game),stage=$('.stage',game);
const close=()=>game.classList.remove('open');
let level=1,current;
const result=(el,n,key)=>{let best=n;try{best=Math.max(n,+localStorage.getItem('hima-best-'+key)||0);localStorage.setItem('hima-best-'+key,best)}catch{}
 el.innerHTML=`<b>0%</b><div class="meter"><i></i></div><p>${n>=90?'Mata dewa!':n>=70?'Cakep, dikit lagi!':'Revisi, kak 😭'} Rekor: ${best}%</p><button class="mode">Soal baru</button><small>atau geser lagi lalu Submit ulang</small>`;
 const num=$('b',el),t0=performance.now(),tick=t=>{const k=Math.max(0,Math.min(1,(t-t0)/800));num.textContent=Math.round(n*k)+'%';if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);
 requestAnimationFrame(()=>$('.meter i',el).style.width=n+'%');$('button',el).onclick=()=>current();
 if(n>=80)for(let i=0;i<40;i++){const c=add('<i class="conf"></i>',game);c.style.cssText=`left:${Math.random()*100}%;background:var(${i%2?'--lime':'--purple'})`;c.animate([{translate:'0 0'},{translate:`${Math.random()*80-40}px 105vh`,rotate:'600deg'}],{duration:1200+Math.random()*900}).onfinish=()=>c.remove()}
 el.scrollIntoView({block:'nearest',behavior:'smooth'})};
const rnd=(a,b)=>a+Math.random()*(b-a);
function color(){
 const hsl=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return[f(0),f(8),f(4)]};
 const lab=c=>{const[r,g,b]=c.map(v=>(v/=255)>.04045?((v+.055)/1.055)**2.4:v/12.92);const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;
  const x=f((r*.4124+g*.3576+b*.1805)/.95047),y=f(r*.2126+g*.7152+b*.0722),z=f((r*.0193+g*.1192+b*.9505)/1.08883);return[116*y-16,500*(x-y),200*(y-z)]};
 const target=hsl(rnd(0,360),rnd(.4,1),rnd(.35,.7));let h=0,s=0;
 stage.innerHTML=`<p>Samain warna kiri pakai roda warna.</p><div class="sw"><i style="background:rgb(${target})"></i><i></i></div><canvas width="240" height="240"></canvas><label>Terang <input type="range" min="10" max="90" value="50"></label><button class="pb">Submit</button><div class="score"></div>`;
 const c=$('canvas',stage),x=c.getContext('2d'),l=$('input',stage),mine=$$('.sw i')[1];
 const img=x.createImageData(240,240);for(let i=0;i<57600;i++){const dx=i%240-120,dy=(i/240|0)-120,d=Math.hypot(dx,dy);if(d<=120)img.data.set([...hsl((Math.atan2(dy,dx)*180/Math.PI+360)%360,d/120,.5),255],i*4)}x.putImageData(img,0,0);
 const cur=()=>hsl(h,s,l.value/100),show=()=>mine.style.background=`rgb(${cur()})`;
 c.onpointerdown=c.onpointermove=e=>{if(!e.buttons)return;const r=c.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;h=(Math.atan2(dy,dx)*180/Math.PI+360)%360;s=Math.min(1,Math.hypot(dx,dy)/(r.width/2));show()};
 if(!level){const t=(Math.max(...target)+Math.min(...target))/510;l.value=Math.round(t*100);l.parentNode.hidden=true}l.oninput=show;show();
 $('button',stage).onclick=()=>{const a=lab(target),b=lab(cur());result($('.score',stage),Math.round(Math.max(0,100-Math.hypot(...a.map((v,i)=>v-b[i])))),'warna')};
}
function pen(){
 const shapes=[
  [200,60,277,60,340,123,340,200,340,277,277,340,200,340,123,340,60,277,60,200,60,123,123,60],
  [200,120,230,50,350,60,350,150,350,230,260,290,200,340,140,290,50,230,50,150,50,60,170,50],
  [100,60,140,60,170,60,200,60,300,60,330,130,330,200,330,270,300,340,200,340,170,340,140,340,100,340,100,250,100,150]];
 shapes.push([200,70,240,130,320,190,320,250,320,310,270,340,200,340,130,340,80,310,80,250,80,190,160,130],
  [200,60,200,60,340,60,340,60,340,220,260,340,200,340,140,340,60,220,60,60,60,60,200,60],
  [200,50,220,160,240,180,350,200,240,220,220,240,200,350,180,240,160,220,50,200,160,180,180,160]);
 const blob=()=>{const N=4+(Math.random()*2|0),A=[...Array(N)].map((_,i)=>{const t=i/N*Math.PI*2,r=rnd(100,150);return[200+r*Math.cos(t),200+r*Math.sin(t)]});
  return A.flatMap((p,i)=>{const q=A[(i+1)%N],u=A[(i+N-1)%N],w=A[(i+2)%N];return[...p,p[0]+(q[0]-u[0])/6,p[1]+(q[1]-u[1])/6,q[0]-(w[0]-p[0])/6,q[1]-(w[1]-p[1])/6].map(Math.round)})};
 const raw=[...(Math.random()<.5?blob():shapes[Math.random()*shapes.length|0])];if(raw.length%6)raw.push(...raw.slice(0,2));
 const T=[];for(let i=0;i+1<raw.length;i+=2)T.push([raw[i],raw[i+1]]);
 while(T.length%3)T.pop();
 const P=T.map(p=>[...p]),n=P.length;
 [...Array(n/3).keys()].sort(()=>Math.random()-.5).slice(0,level+2).forEach(k=>{const m=30+level*15,dx=rnd(-m,m),dy=rnd(-m,m);[-1,0,1].forEach(o=>{const p=P[(k*3+o+n)%n];p[0]+=dx;p[1]+=dy})});
 const d=a=>`M${a[0]}`+a.map((_,i)=>i%3?'':`C${a[i+1]} ${a[i+2]} ${a[(i+3)%n]}`).join('')+'Z';
 stage.innerHTML=`<p>Bentuknya penyok! Geser titik & handle sampai pas sama garis putus-putus.</p><svg class="board" viewBox="0 0 400 400"><path d="${d(T)}" fill="none" stroke="#999" stroke-dasharray="6"/><path id="me" fill="#bcf40266" stroke="#9a15e4" stroke-width="3"/><g></g></svg><button class="pb">Submit</button><div class="score"></div>`;
 const svg=$('svg',stage),me=$('#me',svg),g=$('g',svg);let held=null;
 const draw=()=>{me.setAttribute('d',d(P));g.innerHTML=P.map((p,i)=>{const a=P[i%3==1?i-1:i%3==2?(i+1)%n:i];return(i%3?`<line x1="${a[0]}" y1="${a[1]}" x2="${p[0]}" y2="${p[1]}" stroke="#9a15e4"/>`:'')+`<circle data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="${i%3?6:9}" fill="${i%3?'#fff':'#2a1545'}" stroke="#000"/>`}).join('')};draw();
 svg.onpointerdown=e=>{const i=e.target.dataset.i;if(i!=null){held=+i;svg.setPointerCapture(e.pointerId)}};
 svg.onpointerup=()=>held=null;
 svg.onpointermove=e=>{if(held==null)return;const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()),dx=q.x-P[held][0],dy=q.y-P[held][1];
  (held%3?[held]:[(held-1+n)%n,held,held+1]).forEach(i=>{P[i][0]+=dx;P[i][1]+=dy});draw()};
 $('button',stage).onclick=()=>{const pts=el=>{const L=el.getTotalLength();return[...Array(150)].map((_,i)=>el.getPointAtLength(L*i/150))};
  const a=pts(me),b=pts($('path',svg)),far=(u,v)=>u.reduce((s,p)=>s+Math.min(...v.map(q=>Math.hypot(p.x-q.x,p.y-q.y))),0)/u.length;
  result($('.score',stage),Math.round(Math.max(0,100-Math.max(0,(far(a,b)+far(b,a))/2-1.5)*6)),'pen')};
}
function kern(){
 const word='KREATIF VISUAL DESAIN WARNA POSTER LAYOUT SKETSA BRAND IKON GRID KANVAS ILUSTRASI MOCKUP PALET TIPOGRAFI KOMIK ANIMASI FOTO'.split(' ')[Math.random()*18|0];
 stage.innerHTML=`<p>Rapikan kerning-nya. Huruf pertama & terakhir terkunci.</p><div class="board"><div class="kern"></div></div><button class="pb">Submit</button><div class="score"></div>`;
 const k=$('.kern',stage);k.style.zoom=Math.min(1,(innerWidth-40)/480);
 document.fonts.load('700 110px Antonio').catch(()=>{}).then(()=>{
  const x=document.createElement('canvas').getContext('2d');x.font='700 110px Antonio,sans-serif';
  const start=(480-x.measureText(word).width)/2,ideal=[...word].map((_,i)=>start+x.measureText(word.slice(0,i)).width),pos=[...ideal];
  [...word].forEach((ch,i)=>{const b=add(`<b>${ch}</b>`,k),fixed=!i||i==word.length-1;if(!fixed)pos[i]+=rnd(-1,1)*(8+level*7);b.style.left=pos[i]+'px';if(fixed){b.style.opacity=.5;return}
   b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);const sx=e.clientX,p=pos[i],z=+k.style.zoom;b.onpointermove=m=>{pos[i]=p+(m.clientX-sx)/z;b.style.left=pos[i]+'px'};b.onpointerup=()=>b.onpointermove=null}});
  $('button',stage).onclick=()=>{const err=pos.reduce((s,p,i)=>s+Math.abs(p-ideal[i]),0)/(word.length-2);result($('.score',stage),Math.round(Math.max(0,100-err*5)),'kern')};
 });
}

function memory(){
 const my=stage.dataset.t=Date.now(),alive=()=>stage.dataset.t==my,wait=ms=>new Promise(r=>setTimeout(r,ms));
 const cols=Array.from({length:9},()=>`hsl(${rnd(0,360)|0} ${rnd(60,95)|0}% ${rnd(40,65)|0}%)`);
 stage.innerHTML='<p class="hint">Hafalkan posisi warnanya!</p><div class="mem"></div><div class="opts"></div><div class="score"></div>';
 const g=$('.mem',stage),o=$('.opts',stage),hint=$('.hint',stage),sc=$('.score',stage);
 g.innerHTML=cols.map(c=>`<i style="background:${c}"></i>`).join('');
 (async()=>{await wait([5000,3500,2200][level]);if(!alive())return;
  g.querySelectorAll('i').forEach(i=>{i.style.background='#ddd';i.textContent='?'});let ok=0;
  for(let q=0;q<4;q++){const k=Math.random()*9|0,cell=g.children[k];cell.style.outline='4px solid #000';hint.textContent=`Soal ${q+1}/4: warna kotak bertanda?`;
   const opts=[k,...[...Array(9).keys()].filter(x=>x!=k).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
   const pick=await new Promise(res=>{o.innerHTML=opts.map(x=>`<button class="sq" data-k="${x}" style="background:${cols[x]}"></button>`).join('');o.onclick=e=>e.target.dataset.k&&res(+e.target.dataset.k)});
   if(!alive())return;if(pick==k)ok++;cell.style.background=cols[k];cell.textContent='';await wait(500);if(!alive())return;cell.style.outline='';cell.style.background='#ddd';cell.textContent='?'}
  o.innerHTML='';hint.textContent='';result(sc,ok*25,'memory')})();
}
function layoutRush(){
 const my=stage.dataset.t=Date.now();
 const T=[[[20,16,280,64],[20,96,280,150],[20,262,280,70],[20,348,120,38]],[[20,16,130,38],[20,70,280,64],[160,150,140,150],[20,150,128,150]],[[20,300,280,80],[20,16,280,200],[20,228,280,56],[180,340,120,38]]][Math.random()*3|0];
 const names=['JUDUL','GAMBAR','TEKS','TOMBOL'];
 stage.innerHTML='<p class="hint">Susun blok ke slot garis putus-putus. Waktu: <b>30</b>s</p><div class="lay"></div><button class="pb">Submit</button><div class="score"></div>';
 const L=$('.lay',stage),hint=$('b',stage),btnS=$('button',stage),sc=$('.score',stage),B=[];
 T.forEach(([x,y,w,h],i)=>add(`<span class="slot" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${names[i]}</span>`,L));
 T.forEach(([,,w,h],i)=>{const b=add(`<b class="blk" style="width:${w}px;height:${h}px;left:${rnd(0,320-w)}px;top:${rnd(0,400-h)}px">${names[i]}</b>`,L);B.push(b);
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);const dx=e.clientX-b.offsetLeft,dy=e.clientY-b.offsetTop;b.style.zIndex=9;
   b.onpointermove=m=>{b.style.left=Math.max(0,Math.min(320-w,Math.round((m.clientX-dx)/5)*5))+'px';b.style.top=Math.max(0,Math.min(400-h,Math.round((m.clientY-dy)/5)*5))+'px'};b.onpointerup=()=>b.onpointermove=null}});
 let t=30,done=false;const end=()=>{if(done)return;done=true;clearInterval(iv);const d=B.reduce((s,b,i)=>s+Math.hypot(b.offsetLeft-T[i][0],b.offsetTop-T[i][1]),0)/4;result(sc,Math.round(Math.max(0,100-d*.7)),'layout')};
 const iv=setInterval(()=>{if(stage.dataset.t!=my){clearInterval(iv);return}hint.textContent=--t;if(!t)end()},1000);btnS.onclick=end;
}
const list=[['Tebak Warna',color],['Pen Tool',pen],['Kerning',kern],['Visual Memory',memory],['Layout Rush',layoutRush]];
list.forEach(([n,fn])=>{const b=btn(n,()=>{$$('.game nav .game-tab').forEach(x=>x.classList.toggle('on',x===b));current=()=>{fn();stage.animate([{opacity:0,translate:'0 30px',rotate:'-2deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:450,easing:'cubic-bezier(.16,1,.3,1)'})};current()},nav);b.classList.add('game-tab')});
const lv=btn('Level: Normal',()=>{level=(level+1)%3;lv.textContent='Level: '+['Santai','Normal','Dewa'][level];current()},nav);
btn('✕ Tutup',close,nav);
window.HIMA_GAMES={open:n=>{game.classList.add('open');[...nav.querySelectorAll('.game-tab')].find(b=>b.textContent===n)?.click()}};
dock.children[1].onclick=()=>{game.classList.add('open');nav.firstChild.click()};
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
});
