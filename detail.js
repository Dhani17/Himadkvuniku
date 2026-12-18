document.addEventListener('DOMContentLoaded',()=>{
 const params=new URLSearchParams(location.search),type=params.get('type'),id=params.get('id');
 const item=(window.CONTENT_DATA?.[type]||[]).find(x=>x.id===id);
 const $=s=>document.querySelector(s);
 if(!item||!['proker','articles'].includes(type)){
  $('#content-detail').innerHTML='<section class="detail-content"><h1>Konten tidak ditemukan</h1><p>Konten yang kamu cari belum tersedia.</p><a class="btn" href="index.html">Kembali ke Beranda</a></section>';return;
 }
 const isProgram=type==='proker';
 document.title=`${item.title} | HIMA DKV UNIKU`;
 $('#detail-back').href=isProgram?'semua-proker.html':'semua-berita.html';
 $('#detail-back span').textContent=isProgram?'Kembali ke Program':'Kembali ke Artikel';
 $('#detail-tag').textContent=item.tag;
 $('#detail-title').textContent=item.title;
 $('#detail-excerpt').textContent=item.desc;
 $('#detail-image').src=item.image;$('#detail-image').alt=item.title;
 $('#detail-meta').innerHTML=`<span><i class="fa-regular fa-calendar"></i>${item.date}</span><span><i class="fa-solid fa-tag"></i>${isProgram?'Program Kerja':'Artikel'}</span>${item.author?`<span><i class="fa-regular fa-user"></i>${item.author}</span>`:''}`;
 $('#sidebar-title').textContent=isProgram?'Tentang Program':'Publikasi HIMA DKV';
 $('#sidebar-desc').textContent=isProgram?'Informasi program, tujuan, dokumentasi, dan publikasi kegiatan.':'Berita dan informasi seputar mahasiswa, kegiatan, dan kreativitas DKV.';
 $('#sidebar-meta').innerHTML=`<span><i class="fa-regular fa-calendar"></i>${item.date}</span><span><i class="fa-solid fa-layer-group"></i>${item.tag}</span>`;
 $('#sidebar-action').href=isProgram?'semua-proker.html':'semua-berita.html';
 $('#sidebar-action').innerHTML=isProgram?'Program lainnya <i class="fa-solid fa-arrow-right"></i>':'Artikel lainnya <i class="fa-solid fa-arrow-right"></i>';
 $('#detail-body').innerHTML=(item.body||[item.desc]).map((p,i)=>`<p class="${i===0?'lead-paragraph':''}">${p}</p>`).join('');
 if(item.goals?.length){$('#goals-section').hidden=false;$('#detail-goals').innerHTML=item.goals.map(g=>`<li><i class="fa-solid fa-check"></i><span>${g}</span></li>`).join('');}
 if(item.gallery?.length){$('#gallery-section').hidden=false;$('#detail-gallery').innerHTML=item.gallery.map((src,i)=>`<button class="gallery-item" type="button" data-full="${src}" aria-label="Perbesar dokumentasi ${i+1}"><img src="${src}" alt="Dokumentasi ${item.title} ${i+1}" loading="lazy"><span><i class="fa-solid fa-expand"></i></span></button>`).join('');}
 if(item.sourceLabel){$('#source-section').hidden=false;$('#source-label').textContent=item.sourceLabel;}
 if(isProgram&&item.publications?.length){
  $('#publication-card').hidden=false;
  const icons={Instagram:'fa-brands fa-instagram',YouTube:'fa-brands fa-youtube',TikTok:'fa-brands fa-tiktok'};
  $('#publication-links').innerHTML=item.publications.map(p=>`<a href="${p.url}" target="_blank" rel="noopener"><i class="${icons[p.platform]||'fa-solid fa-arrow-up-right-from-square'}"></i>${p.platform}</a>`).join('');
 }
 const related=(window.CONTENT_DATA[type]||[]).filter(x=>x.id!==id).slice(0,3);
 $('#related-all').href=isProgram?'semua-proker.html':'semua-berita.html';
 $('#related-grid').innerHTML=related.map(x=>`<a class="content-card related-card" href="detail-konten.html?type=${type}&id=${x.id}"><img src="${x.image}" alt="${x.title}" loading="lazy"><div class="card-body"><span class="card-tag">${x.tag}</span><h3>${x.title}</h3><span class="related-more">Buka konten <i class="fa-solid fa-arrow-right"></i></span></div></a>`).join('');
 // Lightbox gallery
 document.addEventListener('click',e=>{const btn=e.target.closest('.gallery-item');if(!btn)return;const light=document.createElement('div');light.className='image-lightbox';light.innerHTML=`<button aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button><img src="${btn.dataset.full}" alt="Dokumentasi ${item.title}">`;document.body.appendChild(light);light.addEventListener('click',()=>light.remove());});
});