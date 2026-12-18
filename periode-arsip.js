// Arsip kepengurusan 2022–2027. Tiap slide = poster perkenalan pengurus (nama & jabatan ada di gambar).
// Jumlah slide per divisi: tahun -> divisi -> jumlah file di assets/hima/<tahun>/<divisi>/1..n.webp
(()=>{
 const N={2022:{bph:6,keorganisasian:5,litbang:4,humas:4,medinfo:6,jasmani:5,kerohanian:4,danus:4},
  2023:{bph:4,keorganisasian:6,litbang:6,humas:6,medinfo:7,jasmani:7,danus:6},
  2024:{bph:6,keorganisasian:6,litbang:8,humas:7,medinfo:8,jasmani:6,kerohanian:6,danus:9},
  2025:{bph:6,keorganisasian:9,litbang:14,humas:8,medinfo:11,jasmani:7,kerohanian:10,danus:9}};
 const nm={bph:'BPH',keorganisasian:'Keorganisasian',litbang:'Litbang',humas:'Humas',medinfo:'Medinfo',jasmani:'Jasmani',kerohanian:'Kerohanian',danus:'Danus'};
 const NAMA={
  2022:{
   bph:["Indra Wijaya|Ketua HIMA", "Ajeng Hiasti|Bendahara I", "Wildan Faturrochman|Wakil Ketua HIMA", "Mona Tri Sundari|Sekretaris II", "M Fadhil Fahrianto|Sekretaris I", "Evi Aprizka|Bendahara II"],
   keorganisasian:["Rizandi Muhammad Firdaus|Ketua Divisi", "Reza Nurajizah|Sekretaris Divisi", "M Reyhand Fatwa F|Anggota", "Farhan Maulanna|Anggota", "Nana Rohmana|Anggota"],
   litbang:["Listiana Dewi Nur Andriani|Sekretaris Divisi", "Nurhidayat|Ketua Divisi", "Dzaky As-Shapiq|Anggota", "Aditya Cahya Pratama|Anggota"],
   humas:["Frizky Ali Santosa|Ketua Divisi", "Abdul Akmal Fahrudin|Sekretaris Divisi", "Walid El Hasan|Anggota", "Chandra Darma Putra|Anggota"],
   medinfo:["Fatimah Zahra|Jurnalistik", "Adodin Muhammad Yafis|Ketua Divisi", "Samsul Muarrif|Desain", "Sophi Sevyla Nur Aziza|Sekretaris Divisi", "Muhamad Hiqbal|Dokumentasi", "Mochammad Rafli Aryaditya|Dokumentasi"],
   jasmani:["Fajar Sidik Setiawan|Sekretaris Divisi", "Muhammad Yusuf Habibie|Anggota", "Muhammad Irfan|Anggota", "Fahmi Nugraha|Ketua Divisi", "Muhamad Faiz Nur|Anggota"],
   kerohanian:["Muhammad Rouyani|Anggota", "Anwar Nasihin|Ketua Divisi", "Rizki Pajarudin|Sekretaris Divisi", null],
   danus:["Ari Dwi Febriansyah|Anggota", "Yahya Candra Atmadin|Anggota", "Jeasya Delvino Putra|Ketua Divisi", "Epa Apriani|Sekretaris Divisi"],
  },
  2023:{
   bph:["Listiana Dewi N A & Cuci Cahyani|Bendahara I & II", "Mona Tri S & Salsa Triwani|Sekretaris I & II", "Aditya Cahya P|Wakil Ketua", "Farhan Maulana|Ketua HIMA"],
   keorganisasian:["Rizki Pajarudin|Koordinator Divisi", "Dicky Febiano I|Anggota", "Mochammad Septiandi S|Anggota", "Ahmad Rifaldi Fauzan|Anggota", "Reja Nurajizah|Anggota", "Putri Anastasia L|Anggota"],
   litbang:["Abdul Akmal F|Koordinator Divisi", "Helmy Fazrul|Anggota", "Nur Fauzi|Anggota", "Ricky Wijaya|Anggota", "Regita Putri A|Anggota", "Ananda Safa P C|Anggota"],
   humas:["Dzaky Asshafiq|Koordinator Divisi", "Chandra Darma P|Anggota", "Ari Dwi F|Anggota", "Julia Izati|Anggota", "Faruk Zaidan A|Anggota", "Tedi Mulyani|Anggota"],
   medinfo:["Muhamad Hiqbal|Koordinator Divisi", "Mochammad Rafli A|Dokumentasi", "Prasetya Anggara|Dokumentasi", "Azril Mustofa|Desain", "Fatimah Zahra|Desain", "Fachri El'Kariem|Jurnalistik", "Sophi Sevyla|Jurnalistik"],
   jasmani:["Fajar Sidiq S|Koordinator Divisi", "Muhamad Faiz|Koordinator Divisi", "Chandra Dwi L|Anggota", "Alldi Oktawidhansyah|Anggota", "Rial Muhammad K|Anggota", "Rizky Firmansyah|Anggota", "Muhammad Rouyani|Anggota"],
   danus:["Yahya Candra A|Koordinator Divisi", "Evi Aprizka|Anggota", "Muhammad Iqbal Hakim|Anggota", "Farakh Mubariz A|Anggota", "Anka Gata M|Anggota", "Gia Nurul Hikmah Sodik|Anggota"],
  },
  2024:{
   bph:["Ahmad Rifaldi Fauzan|Ketua HIMA", "Helmy Fazrul|Wakil Ketua HIMA", "Regita Putri Arienza|Sekretaris", "Tiara Oktaviani|Sekretaris II", "Julia Izati|Bendahara", "Ghinaa Sausan|Bendahara II"],
   keorganisasian:["Pawitra Nadhiriel Ilham|Koordinator Divisi", "Sera Garda Bela|Anggota", "Regia Triefatha Rizqiyanti|Anggota", "Muhammad Aliyafi|Anggota", "Tedy Mulyani|Anggota", "Salsa Triwani|Koordinator Divisi"],
   litbang:["Prasetya Anggara|Koordinator Divisi", "Ananda Safa Pradhika Chandra|Anggota", "Jenny Nusakher Basaier|Anggota", "Moch Dandi Prigandi|Anggota", "Ferdy Alif Lutfiana|Anggota", "Muhammad Irfan Mubarok|Anggota", "De Vanky|Anggota", "Nabiya Nurhasanah|Anggota"],
   humas:["Anka Gata Masya|Koordinator Divisi", "Cuci Cahyani|Anggota", "Adty Nurdiansyah|Anggota", "Munawir Firdaus|Anggota", "Elfrida Winasis|Anggota", "Putri Anasttasia Lena|Anggota", "Muhammad Faizal Akbar|Anggota"],
   medinfo:["Azril Mustofa|Koordinator Divisi", "Farahdhibah Hindasah|Jurnalistik", "Septian Nur Hikmah|Jurnalistik", "Muhammad Alfiq Haikal|Desain Grafis", "Fadly Fayzan Aziema|Desain Grafis", "Muhammad Rehan|Desain Grafis", "Nur Fauzi|Dokumentasi", "Arya Cahyadi|Dokumentasi"],
   jasmani:["Alldi Oktawidhansyah|Koordinator Divisi", "Arlen Addaruquthy|Anggota", "Aulya Hudzanifa|Anggota", "Indah Sugihhartati|Anggota", "Sifa Nur Amanah|Anggota", "Rial Muhammad Khidayatunnaza|Anggota"],
   kerohanian:["Chandra Dwi Liesmawan|Koordinator Divisi", "Rizky Firmansyah|Anggota", "Meisya Nur Awaliyah|Anggota", "Laina Atthariq Nur|Anggota", "Fauziah Retno Hartika|Anggota", "Mochammad Septiandi Susato|Anggota"],
   danus:["Farakh Mubariz Ahmad|Koordinator Divisi", "Gia Nurul Hikmah Sodik|Anggota", "Kurnia Angga Diputra|Anggota", "Amalia Sabrina|Anggota", "Muhammad Iqbal Hakim|Anggota", "Dina Aulia Rahayu|Anggota", "Muhammad Daniel Fadillah Alfaddel|Anggota", "Widi Inayah Ramadani|Anggota", "Risya Nur Herawati|Anggota"],
  },
  2025:{
   bph:["M. Irfan Mubarok|Ketua HIMA", "Pawitra Nadhiriel I.|Wakil Ketua HIMA", "Tiara Oktaviani|Sekretaris I", "Ajeng Puspita S.|Sekretaris II", "Ghinaa Sausan|Bendahara I", "Chanda Liana P.|Bendahara II"],
   keorganisasian:["Muhammad Ali Yafi|Koordinator Divisi", "Baldyan Shafwan P.|Sekretaris", "Delia Oktavia R.|Bendahara", "Sera Garda Bella|Anggota", "Regia Triefatharizqianti|Anggota", "Sifa Nur Amanah|Anggota", "Ferdy Alif Lutfiana|Anggota", "Frandyka|Anggota", "Roihanul Janni|Anggota"],
   litbang:["Fajar Yanuar Fadillah|Anggota", "Iman Nur Ramadhan|Anggota", "De Vanky|Koordinator Divisi", "Rahma Syawaliyah F.|Bendahara", "Nabiya Nurhasanah|Sekretaris", "Dede Aang Nurdiansyah|Anggota", "Nabiya Nurhasanah|Sekretaris", "Angga Anggara|Anggota", "Nurdani|Anggota", "Aditya Surya A.|Anggota", "Eef Saefuloh|Anggota", "Aditya Surya A.|Anggota", "Jenny Nusakher Basaier|Anggota", "Nashira Rizky Salamah|Anggota"],
   humas:["Adyt Nurdiansyah|PJ Humas", "Nasya Asyifahanie|Sekretaris", "Nasya Asyifahanie|Sekretaris", "Wulan Dari|Bendahara", "Rama Rizal R.|Anggota", "Raihan Rasaki C.|Anggota", "Fajar Agus S.|Anggota", "Muhammad Faizal Akbar|Anggota"],
   medinfo:["Septian Nur Hikmah|Koordinator Divisi", "Muhammad Rehan|Desain Grafis", "Fadly Fauzan A.|Desain Grafis", "Akbar Al Munawwar S. S.|Desain Grafis", "Dion Permana|Desain Grafis", "Arya Cahyadi|Dokumentasi", "Dini Fitriani|Dokumentasi", "M. Digy Fadillah|Dokumentasi", "Setiawan Arman Yadi|Dokumentasi", "Nadila|Jurnalis", "Nina S. R.|Jurnalis"],
   jasmani:["Feri Febriansyah|Anggota", "Arlen Addaruquthny|Koordinator Divisi", "Khayla Fatma A.|Sekretaris", "Ilham Kurniawan T.|Anggota", "Indah Sugihhartati|Bendahara", "Bobby Al Azhar|Anggota", "Farhan Khalif M.|Anggota"],
   kerohanian:["Munawir Firdaus|Koordinator Divisi", "Aar Ariyanti|Sekretaris", "Tiffany Kamilia|Bendahara", "Fauziah Retno H.|Anggota", "Laina Atthariq N.|Anggota", "Muhadzidzib Abiyyu T.|Anggota", "Ananda Fiergy|Anggota", "Siti Anisah|Anggota", "Muhammad Akbar F.|Anggota", "Nurfadila Septia W.|Anggota"],
   danus:["Muhammad Daniel F.A.F|Koordinator Divisi", "Dina Aulia Rahayu|Sekretaris", "Widi Inayah Ramadani|Bendahara", "Risya Nur Herawati|Anggota", "Meisya Nur Awaliyah|Anggota", "Regina Tri Damayanti|Anggota", "Muhammad Fajar A.Z|Anggota", "Ifta Fataya Maula|Anggota", "Dwi Angga B.|Anggota"],
  },
 };
 const mk=y=>({tahun:String(y),label:`${y}–${y+1}`,divisi:Object.fromEntries(Object.entries(N[y]).map(([d,n])=>[d,{short:nm[d],members:Array.from({length:n},(_,i)=>{const [nama,jabatan]=NAMA[y]?.[d]?.[i]?.split('|')??[`${nm[d]} · ${i+1}`,'Perkenalan pengurus'];return [nama,jabatan,`assets/hima/${y}/${d}/${i+1}.webp`]})}]))});
 const P=window.HIMA_PERIODE,cur=P.find(p=>p.berjalan);
 P.splice(0,P.length,...[2022,2023,2024,2025].map(mk),cur,{tahun:'2027',label:'2027–2028',divisi:{}});
 document.addEventListener('DOMContentLoaded',()=>{
  const wrap=document.getElementById('periode-cards'),panel=document.getElementById('periode-panel');if(!wrap)return;
  const c=wrap.lastElementChild;c.querySelector('small').textContent='Segera hadir';c.querySelector('span').textContent='Menyusul →';
  wrap.addEventListener('click',e=>{if(e.target.closest('.periode-card')===c)setTimeout(()=>{const p=panel.querySelector('p');if(p)p.textContent='Kepengurusan 2027–2028 segera hadir.'},0)});
  panel.addEventListener('click',e=>{const m=e.target.closest('.periode-members img');if(!m)return;
   const d=document.body.appendChild(Object.assign(document.createElement('div'),{className:'lb',innerHTML:`<img src="${m.src}" alt="${m.alt}">`}));d.onclick=()=>d.remove()});
 });
})();
