// Dekorasi tambahan: marquee, pita, stiker. Konten asli tidak disentuh.
(()=>{
 const msg='<span>Bersama Berkarya, Membangun Kreativitas ✦ HIMA DKV Universitas Kuningan ✦ #KreatifTakTerbatas ✦</span>';
 document.body.insertAdjacentHTML('afterbegin',`<div class="marquee" aria-hidden="true"><div>${msg.repeat(8)}</div></div>`);
 const d='M30 300C150 20 330 40 360 190S520 380 590 190 700 40 790 90';
 const ribbon=c=>`<svg class="ribbon" viewBox="0 0 800 400" aria-hidden="true"><path d="${d}" stroke="#000" stroke-width="54"/><path d="${d}" stroke="${c}" stroke-width="52"/></svg>`;
 document.querySelectorAll('.section,.page-heading,.detail-hero').forEach(s=>s.insertAdjacentHTML('afterbegin',ribbon(s.matches('.section-paper,.page-heading')?'var(--lime)':'var(--purple)')));
 const stick=(sel,icon,css,cls='')=>document.querySelector(sel)?.insertAdjacentHTML('beforeend',`<i class="sticker ${cls} fa-solid ${icon}" style="${css}" aria-hidden="true"></i>`);
 stick('.hero','fa-pen-nib','left:3%;top:4px;rotate:-12deg');
 stick('.hero','fa-palette','right:3%;top:40px;rotate:10deg','s2');
 stick('#proker','fa-rocket','right:4%;top:20px;rotate:-10deg','s2');
 stick('#artikel','fa-bolt','right:4%;top:20px;rotate:12deg','s2');
 stick('#pengurus','fa-star','right:8%;top:24px;rotate:14deg','s2');
})();
