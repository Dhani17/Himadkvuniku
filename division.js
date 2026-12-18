document.addEventListener('DOMContentLoaded',()=>{
 const key=document.querySelector('main[data-division]')?.dataset.division;
 const data=window.HIMA_DATA?.divisions?.[key];if(!data)return;
 document.title=`${data.short} | HIMA DKV UNIKU`;
 document.querySelector('.division-short').textContent=data.short;
 document.querySelector('.division-title').textContent=data.short==='BPH'?'Badan Pengurus Harian':data.title;
 document.querySelector('.division-description').textContent=data.desc;
 const img=document.querySelector('.detail-structure');
 img.src='assets/'+data.structure;
 img.alt=`Dokumentasi struktur ${data.title} periode 2026`;
 const grid=document.getElementById('member-grid');
 grid.innerHTML=data.members.map(([name,role,photo])=>{
   const initials=name.split(' ').filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase();
   const portrait=photo
     ? `<img class="member-photo" src="${photo}" alt="Foto ${name}" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">`
     : '';
   return `<article class="member-card">
     <div class="member-photo-wrap">
       ${portrait}
       <div class="member-photo-fallback" ${photo?'hidden':''}>${initials}</div>
     </div>
     <div class="member-info">
       <span class="member-role">${role}</span>
       <h3>${name}</h3>
       <p>HIMA DKV</p>
     </div>
   </article>`;
 }).join('');
});