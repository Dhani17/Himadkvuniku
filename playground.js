(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],spring='cubic-bezier(.2,1.5,.4,1)';
/* ---- tab ---- */
const secs=$$('main section.pg'),tabs=$$('.pg-tabs a'),hooks={};
const route=()=>{const id=location.hash.slice(1),cur=secs.find(s=>s.id===id)||secs[0];secs.forEach(s=>s.hidden=s!==cur);tabs.forEach(a=>a.classList.toggle('on',a.hash==='#'+cur.id));hooks[cur.id]?.();
 cur.animate([{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0'}],{duration:500,easing:spring})};
addEventListener('hashchange',route);
/* ---- 1 mini exhibition ---- */
const L='https://dkv.uniku.ac.id/wp-content/uploads/';
let items=[['assets/DKVest.jpg','DKVEST'],['assets/pamerun.webp','Pamerun'],['assets/chengdu.jpg','Chengdu'],['assets/rancage.jpeg','Rancage'],['assets/aidia.jpeg','Aidia'],['assets/kadkv.jpg','KADKV'],['assets/ara.jpeg','Ara'],['assets/futsal.jpg','Futsal'],[L+'2025/10/DKVEST-VI-11-1024x682.jpg','DKVEST VI'],[L+'2026/10/foto-dkvest-7.jpg','DKVEST 7']];
let ang=0,vel=0.15,hold=false;const ring=$('#ring');
const build=()=>{const n=items.length,R=Math.round(110/Math.tan(Math.PI/n))+40;
 ring.innerHTML=items.map(([s,t],i)=>`<figure data-i="${i}" style="transform:rotateY(${i*360/n}deg) translateZ(${R}px)"><img src="${s}" alt="${t}" onerror="this.remove()"><figcaption>${t}</figcaption></figure>`).join('');
 $('#flatgrid').innerHTML=items.map(([s,t])=>`<figure data-s="${s}"><img src="${s}" alt="${t}" onerror="this.remove()"><figcaption>${t}</figcaption></figure>`).join('')};
build();
(function tick(){if(!hold)ang+=vel;ring.style.transform=`translateZ(-300px) rotateY(${ang}deg)`;requestAnimationFrame(tick)})();
let sx=null;ring.onpointerdown=e=>{hold=true;sx=e.clientX;ring.setPointerCapture(e.pointerId)};
ring.onpointermove=e=>{if(sx!=null){ang+=(e.clientX-sx)*.4;sx=e.clientX}};ring.onpointerup=ring.onpointerleave=()=>{hold=false;sx=null};
const light=src=>{const d=document.body.appendChild(Object.assign(document.createElement('div'),{className:'lb',innerHTML:`<img src="${src}" alt="">`}));d.onclick=()=>d.remove()};
ring.onclick=e=>{const f=e.target.closest('figure');if(f&&Math.abs(0)<1)light(items[f.dataset.i][0])};
$('#flatgrid').onclick=e=>{const f=e.target.closest('figure');f&&light(f.dataset.s)};
$('#up').onchange=e=>{[...e.target.files].forEach(f=>items.push([URL.createObjectURL(f),f.name.replace(/\.[^.]+$/,'')]));build()};
$('#flat').onclick=()=>{const g=$('#flatgrid');g.hidden=!g.hidden;$('.ring-wrap').hidden=!g.hidden};

/* ---- karya portofolio & tugas ---- */
const K=window.KARYA||{portofolio:[],tugas:[]};
const fig=(w,cap)=>`<figure data-s="${w.src}"><img src="${w.src}" alt="${w.judul}" loading="lazy" onerror="this.parentNode.remove()"><figcaption>${w.judul}${cap?`<small>${cap}</small>`:''}</figcaption></figure>`;
const panelOf=(cardsId,panelId,data,cardHtml,head,fig2,cls)=>{const C=$(cardsId),Pn=$(panelId);let open=-1;
 C.innerHTML=data.map((d,i)=>`<button class="oc ${cls||''}" data-i="${i}">${cardHtml(d)}</button>`).join('');
 const paint=i=>{const d=data[i];Pn.innerHTML=`${head(d)}<label class="btn up">+ Tambah karya<input type="file" accept="image/*" multiple hidden></label><div class="og">${d.karya.map(fig2).join('')}</div>`;
  Pn.querySelector('input').onchange=e=>{[...e.target.files].forEach(f=>d.karya.push({judul:f.name.replace(/\.[^.]+$/,''),nama:'Kamu',src:URL.createObjectURL(f)}));paint(i)}};
 C.onclick=e=>{const b=e.target.closest('.oc');if(!b)return;const i=+b.dataset.i;[...C.children].forEach(x=>x.classList.toggle('on',x===b&&open!==i));
  if(open===i){Pn.hidden=true;open=-1;return}open=i;Pn.hidden=false;paint(i);Pn.animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:450,easing:spring});Pn.scrollIntoView({behavior:'smooth',block:'nearest'})};
 Pn.onclick=e=>{const f=e.target.closest('figure');f&&light(f.dataset.s)}};
panelOf('#pcards','#ppanel',K.portofolio,d=>`<img src="${d.karya[0]?.src||''}" alt="" onerror="this.remove()"><div><b>${d.nama}</b>Angkatan ${d.angkatan} · ${d.karya.length} karya</div>`,d=>`<h4>${d.nama}</h4><p>${d.bio||''}</p>`,w=>fig(w));
panelOf('#tcards','#tpanel',K.tugas,d=>`<b>${d.angkatan}</b><div>Angkatan ${d.angkatan} · ${d.karya.length} karya</div>`,d=>`<h4>Angkatan ${d.angkatan}</h4>`,w=>fig(w,w.nama),'yr');
/* ---- 2 brief machine ---- */
const D={'Desain Grafis':['Poster festival','Kemasan produk','Kalender meja','Cover majalah','Flyer open recruitment','Set stiker','Sampul album','Menu restoran','Poster film pendek','Totebag & merchandise'],'Ilustrasi':['Maskot brand','Ilustrasi editorial','Sampul buku anak','Set stiker','Ilustrasi peta wisata','Karakter komik','Ilustrasi kartu pos','Pola kain (pattern)','Ilustrasi infografis','Mural digital'],'Fotografi':['Foto produk','Potret komunitas','Street photography','Foto makanan','Foto arsitektur','Foto event','Seri still life','Foto fashion lokal'],'B-roll':['B-roll kafe','B-roll kampus','B-roll pasar','B-roll event','B-roll proses kerajinan','B-roll jalanan malam','B-roll olahraga','B-roll alam'],'Branding':['Identitas kopi lokal','Identitas festival','Rebranding UMKM','Identitas komunitas','Brand toko tanaman','Brand bimbel anak','Brand bank sampah','Brand klub olahraga'],'Motion Graphics':['Logo sting','Intro video','Explainer 30 detik','Lower third','Kinetic typography lirik','Iklan 15 detik','Loop media sosial','Animasi infografis'],'UI/UX':['Aplikasi pesan antar','Landing page event','Dashboard belajar','Aplikasi tabungan','Aplikasi adopsi hewan','Website portofolio','Aplikasi jadwal kuliah','Onboarding aplikasi'],'Tipografi':['Poster tipografi','Font display sederhana','Lettering kemasan','Wordmark komunitas','Kinetic type poster','Papan penunjuk jalan'],'Desain Editorial':['Majalah 8 halaman','Zine kampus','Katalog pameran','Buku resep','Laporan tahunan'],'Game & Pixel Art':['Sprite karakter','Background level','UI game sederhana','Poster turnamen','Ikon item'],'Packaging':['Kemasan kopi','Kemasan skincare','Kemasan jajanan tradisional','Kemasan merchandise','Kotak hampers']};
const P={klien:['Kedai kopi lokal','Festival kuliner desa','Komunitas pecinta tanaman','Toko buku independen','Pameran seni kampus','Bank sampah warga','Studio tato kecil','Klub sepeda lipat','Pengrajin batik','Podcast mahasiswa','Perpustakaan desa','Komunitas pecinta kucing','Koperasi petani','Bimbel anak SD','Band indie kampus','Toko thrift','Sekolah musik','Pasar tradisional'],tujuan:['Meningkatkan kesadaran merek','Mengajak orang datang ke acara','Menjelaskan produk dengan sederhana','Membangun kesan modern tapi hangat','Menaikkan penjualan akhir pekan','Merekrut anggota baru','Mengubah citra jadul jadi segar','Mengedukasi tanpa menggurui','Menggalang dana','Memperkenalkan produk baru'],audiens:['Mahasiswa 18–22 tahun','Keluarga muda','Pekerja kreatif','Warga sekitar kampus','Orang tua & anak','Pelajar SMA','Turis lokal','Pencinta musik indie','Ibu rumah tangga','Komunitas hobi'],mood:['Hangat & santai','Berani & penuh warna','Bersih & minimal','Retro & playful','Tenang & natural','Gelap & misterius','Ceria seperti anak-anak','Elegan & mewah','Kasar & DIY','Futuristik'],batasan:['Maksimal 2 warna utama','Hanya 1 jenis font','Tanpa foto stok','Harus terbaca dari 3 meter','Hanya hitam-putih + 1 aksen','Tanpa gradien','Harus bisa dicetak 1 warna','Hanya bentuk geometris','Tanpa ilustrasi manusia','Teks maksimal 10 kata'],deadline:['3 hari','1 minggu','2 minggu','Malam ini 😭','5 jam (mode rush)','Besok pagi','10 hari'],gaya:['Brutalism','Swiss/International','Memphis','Bauhaus','Risograph','Y2K','Vaporwave','Collage kertas','Flat vektor','Grainy texture','Hand-drawn','Neo-brutalist'],tone:['Santai kayak ngobrol','Tegas & profesional','Jenaka','Puitis','Informatif lugas','Penuh semangat'],format:['A3 portrait','1080×1350 (feed)','1080×1920 (story)','16:9 video','Kotak 1:1','Banner 3×1 m','Satu halaman web','Kartu 9×5,5 cm'],tantangan:['Klien minta logonya "dibesarin lagi"','Foto bahan resolusi rendah','Brief berubah di hari terakhir','Hanya boleh pakai satu font','Budget cetak sangat tipis','Klien alergi warna merah','Harus ada unsur budaya lokal','Dikerjakan tanpa referensi dulu'],kata_kunci:['hangat','berani','lokal','ritme','tekstur','kontras','playful','ruang kosong','bold','nostalgia','energi','sederhana','organik','geometris']};
let cat='Desain Grafis',brief={},locks=new Set();
const hex=()=>{const h=rnd(0,360);return[0,1,2].map(i=>`hsl(${(h+i*rnd(20,120))%360|0} ${rnd(50,90)|0}% ${rnd(40,65)|0}%)`)};
const roll=()=>{const n={bidang:cat,deliverable:pick(D[cat]),klien:pick(P.klien),tujuan:pick(P.tujuan),audiens:pick(P.audiens),mood:pick(P.mood),gaya:pick(P.gaya),tone:pick(P.tone),format:pick(P.format),kata_kunci:[...P.kata_kunci].sort(()=>Math.random()-.5).slice(0,3).join(' · '),batasan:pick(P.batasan),tantangan:pick(P.tantangan),deadline:pick(P.deadline),palet:hex()};
 Object.keys(n).forEach(k=>{if(locks.has(k)&&brief[k]&&k!=='bidang'&&k!=='deliverable')n[k]=brief[k]});brief=n;
 $('#bout').innerHTML=Object.entries(brief).map(([k,v])=>`<div class="bc${locks.has(k)?' lock':''}" data-k="${k}"><small>${k.replace('_',' ')}${locks.has(k)?' 🔒':''}</small>${k==='palet'?`<div class="sw">${v.map(c=>`<i style="background:${c}"></i>`).join('')}</div>`:`<p>${v}</p>`}</div>`).join('');
 $$('.bc').forEach((c,i)=>c.animate([{opacity:0,scale:.8,rotate:'-4deg'},{opacity:1,scale:1,rotate:'0deg'}],{duration:450,delay:i*40,easing:spring,fill:'backwards'}))};
$('#bcats').innerHTML=Object.keys(D).map(c=>`<button class="${c===cat?'on':''}">${c}</button>`).join('');
$('#bcats').onclick=e=>{if(e.target.tagName!=='BUTTON')return;cat=e.target.textContent;$$('#bcats button').forEach(b=>b.classList.toggle('on',b===e.target));locks.clear();roll()};
$('#bout').onclick=e=>{const c=e.target.closest('.bc');if(!c)return;const k=c.dataset.k;locks.has(k)?locks.delete(k):locks.add(k);c.classList.toggle('lock');c.querySelector('small').textContent=k.replace('_',' ')+(locks.has(k)?' 🔒':'')};
$('#broll').onclick=roll;
$('#bcopy').onclick=e=>{const t=Object.entries(brief).map(([k,v])=>`${k}: ${Array.isArray(v)?v.join(', '):v}`).join('\n');navigator.clipboard?.writeText(t);e.target.textContent='Tersalin ✓';setTimeout(()=>e.target.textContent='Salin brief',1500)};roll();
/* ---- 3 games ---- */
const G=[['Color Master','Tebak Warna','Samakan warna dengan roda warna.'],['Pen Tool Challenge','Pen Tool','Rapikan bentuk yang penyok.'],['Kerning Master','Kerning','Atur jarak huruf sampai pas.'],['Visual Memory','Visual Memory','Hafalkan posisi warna, lalu jawab.'],['Layout Rush','Layout Rush','Susun layout sebelum waktu habis.']];
$('#gcards').innerHTML=G.map(([t,k,d])=>`<button data-k="${k}"><b>${t}</b><span>${d}</span><span>Main →</span></button>`).join('');
$('#gcards').onclick=e=>{const b=e.target.closest('button');b&&window.HIMA_GAMES?.open(b.dataset.k)};
/* ---- 4 critique lab ---- */
const CASES=[{n:'Poster Festival',m:'<h4>FESTIVAL SENI</h4><div class="t">sabtu 12 juli · kampus</div><div class="ph"></div><div class="x">Datang dan lihat karya mahasiswa</div><span class="b">daftar</span>',flaws:[['Kontras teks terlalu rendah',1,'Teks kuning pucat di latar kuning pucat sulit dibaca. Pakai kontras minimal 4,5:1.'],['Hirarki tidak jelas',1,'Judul, tanggal, dan isi hampir sama kecil. Judul harus jadi titik masuk utama.'],['Tombol/aksi nyaris tak terlihat',1,'Ajakan bertindak harus menonjol dan mudah ditekan.'],['Jumlah warna kurang banyak',0,'Banyak warna bukan masalah. Justru kontrasnya yang bermasalah.'],['Ukuran poster terlalu kecil',0,'Ukuran bidang bukan sumber masalah di sini.']]},
{n:'Kartu Informasi',m:'<h4>Workshop Ilustrasi</h4><div class="t">Gratis untuk semua mahasiswa dan umum dan siapa saja</div><div class="x">Belajar dasar ilustrasi digital dari nol bersama mentor</div><div class="ph"></div><span class="b">ok</span>',flaws:[['Teks rata kanan untuk judul tapi pelurus lain berbeda',1,'Perataan campur membuat mata bingung. Pilih satu perataan dan konsisten.'],['Margin terlalu mepet tepi',1,'Beri ruang napas agar komposisi tidak terasa sesak.'],['Tombol tidak informatif ("ok")',1,'Label aksi sebaiknya jelas, misalnya "Daftar sekarang".'],['Font terlalu bersih dan modern',0,'Kebersihan font bukan masalah.'],['Terlalu banyak ruang kosong',0,'Di sini ruangnya justru kurang, bukan kelebihan.']]}];
let ci=0,good=false;
const showCase=()=>{const c=CASES[ci];good=false;$('#mock').innerHTML=`<div class="mk bad">${c.m}</div>`;$('#verdict').textContent='';$('#why').value='';
 $('#flaws').innerHTML=c.flaws.map(([t],i)=>`<label><input type="checkbox" data-i="${i}"> ${t}</label>`).join('')};
$('#chk').onclick=()=>{const c=CASES[ci];let hit=0,bad=0;$$('#flaws label').forEach((l,i)=>{const on=l.querySelector('input').checked,real=c.flaws[i][1];l.classList.remove('ok','no');if(on&&real){hit++;l.classList.add('ok')}else if(on){bad++;l.classList.add('no')}else if(real)l.title='Kelewat'});
 $('#verdict').textContent=`Ketemu ${hit} dari 3 masalah nyata${bad?`, ${bad} tebakan meleset`:''}.`};
$('#red').onclick=()=>{const c=CASES[ci];good=!good;const m=$('#mock .mk');m.className='mk '+(good?'good':'bad');
 if(good)$('#verdict').innerHTML=c.flaws.filter(f=>f[1]).map(f=>`• ${f[2]}`).join('<br>');$('#red').textContent=good?'Lihat versi awal':'Lihat redesign'};
$('#nxt').onclick=()=>{ci=(ci+1)%CASES.length;$('#red').textContent='Lihat redesign';showCase()};showCase();
/* ---- 5 creative tools ---- */
const tp=$('#tp'),upd=()=>{Object.assign(tp.style,{fontFamily:$('#tf').value,fontSize:$('#ts').value+'px',letterSpacing:$('#tl').value/100+'em',lineHeight:$('#th').value/100,fontWeight:700,textTransform:$('#tf').value==='Antonio'?'uppercase':'none'});tp.textContent=$('#tt').value};
['#tt','#tf','#ts','#tl','#th'].forEach(s=>$(s).oninput=upd);upd();
const hsl2hex=(h,s,l)=>{s/=100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v>.03928?((v+.055)/1.055)**2.4:v/12.92);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const cr=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return((x+.05)/(y+.05)).toFixed(1)};
const pal=()=>{const h=+$('#ph').value,m=$('#pm').value,hs={an:[0,25,50,-25,-50],co:[0,180,15,195,90],tr:[0,120,240,60,300],mo:[0,0,0,0,0]}[m];
 $('#pal').innerHTML=hs.map((d,i)=>{const c=m==='mo'?hsl2hex(h,70,20+i*15):hsl2hex((h+d+360)%360,75,55);return`<button style="background:${c};color:${lum(c)>.4?'#000':'#fff'}" data-c="${c}">${c}<span>⚫ ${cr(c,'#000000')} · ⚪ ${cr(c,'#ffffff')}</span></button>`}).join('')};
$('#pm').onchange=$('#ph').oninput=pal;$('#pr').onclick=()=>{$('#ph').value=rnd(0,360)|0;pal()};pal();
$('#pal').onclick=e=>{const b=e.target.closest('button');if(b){navigator.clipboard?.writeText(b.dataset.c);b.firstChild.textContent='Tersalin ✓'}};
/* ---- 6 wrapped ---- */
const C=window.CONTENT_DATA||{},H=window.HIMA_DATA||{divisions:{}};
const people=Object.values(H.divisions).reduce((s,d)=>s+d.members.length,0);
const S=[['bg','#bcf402','#2a1545',0,'WRAPPED','HIMA DKV 2026','Perjalanan kita tahun ini'],['bg','#9a15e4','#fff',people,'pengurus','tercatat','di struktur HIMA DKV'],['bg','#2a1545','#bcf402',Object.keys(H.divisions).length,'divisi','bergerak bareng','dari BPH sampai Danus'],['bg','#fff','#9a15e4',(C.proker||[]).length,'program kerja','sudah kami susun','ruang kolaborasi & apresiasi'],['bg','#bcf402','#2a1545',(C.articles||[]).length,'artikel','dan kabar','dari lingkungan DKV'],['bg','#9a15e4','#fff',7,'volume DKVEST','sejak 2019','Vol. 7 Metamorph, 25–26 September 2026']];
let si=0,timer;const sl=$('#sl');
$('#sbars').innerHTML=S.map(()=>'<i><b></b></i>').join('');
const go=n=>{si=(n+S.length)%S.length;const[,bg,fg,num,a,b,c]=S[si];$('#story').style.background=bg;sl.style.color=fg;$$('#sbars i').forEach((x,i)=>{x.firstChild.style.transition='none';x.firstChild.style.width=i<si?'100%':'0';x.firstChild.style.background=fg});
 sl.innerHTML=`<p>${num?'':a}</p><b>${num?0:b.length?'':''}</b><p>${num?a:b}</p><small>${num?b+' · '+c:c}</small>`;
 const nb=sl.querySelector('b');if(num){const t0=performance.now(),f=t=>{const k=Math.min((t-t0)/900,1);nb.textContent=Math.round(num*k);k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}else nb.textContent='★';
 sl.animate([{opacity:0,scale:.85},{opacity:1,scale:1}],{duration:500,easing:spring});
 const bar=$$('#sbars i')[si].firstChild;requestAnimationFrame(()=>{bar.style.transition='width 4.5s linear';bar.style.width='100%'});clearTimeout(timer);timer=setTimeout(()=>go(si+1),4500)};
$('#snext').onclick=()=>go(si+1);$('#sprev').onclick=()=>go(si-1);$('#story').onclick=e=>{if(e.target.closest('#sl')||e.target.id==='story')go(si+(e.offsetX<190?-1:1))};
hooks.wrapped=()=>go(0);hooks.exhibition=()=>{};
document.addEventListener('visibilitychange',()=>document.hidden&&clearTimeout(timer));
route();
})();
