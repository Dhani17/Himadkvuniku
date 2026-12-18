document.addEventListener('DOMContentLoaded',()=>{
 const type=document.querySelector('main[data-listing]')?.dataset.listing;
 const data=window.CONTENT_DATA?.[type]||[];
 const grid=document.getElementById('listing-grid'),search=document.getElementById('search-content'),filter=document.getElementById('filter-category');
 if(!grid||!search||!filter)return;
 [...new Set(data.map(x=>x.tag))].forEach(tag=>{const o=document.createElement('option');o.value=tag;o.textContent=tag;filter.appendChild(o);});
 const detailHref=x=>`detail-konten.html?type=${encodeURIComponent(type)}&id=${encodeURIComponent(x.id)}`;
 function render(){
  const q=search.value.trim().toLowerCase(),cat=filter.value;
  const items=data.filter(x=>(!cat||x.tag===cat)&&(`${x.title} ${x.desc} ${x.tag}`.toLowerCase().includes(q)));
  grid.innerHTML=items.length?items.map(x=>`<a class="content-card listing-card reveal is-visible" href="${detailHref(x)}"><div class="listing-image"><img src="${x.image}" alt="${x.title}" loading="lazy"><span class="card-tag">${x.tag}</span></div><div class="card-body"><h3>${x.title}</h3><p class="listing-desc">${x.desc}</p><div class="card-meta"><i class="fa-regular fa-calendar"></i>${x.date}<span class="read-more">Baca selengkapnya <i class="fa-solid fa-arrow-right"></i></span></div></div></a>`).join(''):'<div class="empty-state">Belum ada konten yang sesuai pencarian.</div>';
 }
 search.addEventListener('input',render);filter.addEventListener('change',render);render();
});