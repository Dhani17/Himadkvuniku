// ISI PERIODE DI SINI. Foto: taruh di assets/, tulis alamatnya.
// Contoh arsip: divisi:{ bph:{short:'BPH', members:[['Nama','Ketua','assets/arsip/foto.jpg']]} }
window.HIMA_PERIODE=[
 {tahun:'2024',label:'2024–2025',divisi:{}},
 {tahun:'2025',label:'2025–2026',divisi:{}},
 {tahun:'2026',label:'2026–2027',berjalan:true,divisi:window.HIMA_DATA?.divisions||{}}
];
document.addEventListener('DOMContentLoaded',()=>{
 const wrap=document.getElementById('periode-cards'),panel=document.getElementById('periode-panel');if(!wrap)return;
 const pop=el=>el.animate([{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0'}],{duration:500,easing:'cubic-bezier(.2,1.5,.4,1)',fill:'backwards'});
 wrap.innerHTML=HIMA_PERIODE.map((p,i)=>`<button class="periode-card${p.berjalan?' now':''}" data-i="${i}" aria-expanded="false"><small>${p.berjalan?'Periode berjalan':'Arsip'}</small><b>${p.tahun}</b><strong>Kepengurusan ${p.label}</strong><span>Lihat struktur →</span></button>`).join('');
 const open=p=>{const keys=Object.keys(p.divisi);panel.hidden=false;
  panel.innerHTML=`<h3>Struktur ${p.label}</h3>`+(keys.length?`<div class="periode-tabs">${keys.map(k=>`<button data-k="${k}">${p.divisi[k].short}</button>`).join('')}</div><div class="periode-members"></div>`:'<p>Data periode ini belum diisi.</p>');
  const show=k=>{panel.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
   const g=panel.querySelector('.periode-members');
   g.innerHTML=p.divisi[k].members.map(([n,r,f])=>`<article class="member-card">${f?`<img src="${f}" alt="Foto ${n}">`:''}<strong>${n}</strong><small>${r}</small></article>`).join('');
   [...g.children].forEach((c,i)=>c.animate([{opacity:0,scale:.7,rotate:'-6deg'},{opacity:1,scale:1,rotate:'0deg'}],{duration:500,delay:i*50,easing:'cubic-bezier(.2,1.5,.4,1)',fill:'backwards'}))};
  panel.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>show(b.dataset.k));if(keys.length)show(keys[0]);pop(panel)};
 wrap.onclick=e=>{const c=e.target.closest('.periode-card');if(!c)return;const was=c.getAttribute('aria-expanded')==='true';
  [...wrap.children].forEach(x=>x.setAttribute('aria-expanded',x===c&&!was));
  if(was){panel.hidden=true;return}open(HIMA_PERIODE[c.dataset.i]);panel.scrollIntoView({behavior:'smooth',block:'nearest'})};
});
