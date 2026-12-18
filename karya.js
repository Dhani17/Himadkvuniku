// DATA CONTOH. Ganti nama, judul, dan foto sesuai karya asli (foto taruh di assets/).
const A=['assets/pamerun.webp','assets/DKVest.jpg','assets/chengdu.jpg','assets/rancage.jpeg','assets/aidia.jpeg','assets/kadkv.jpg','assets/ara.jpeg','assets/futsal.jpg'];
const mk=(o,n,t)=>Array.from({length:n},(_,i)=>({judul:`${t} ${i+1}`,src:A[(o+i)%A.length]}));
window.KARYA={
 portofolio:[
  {nama:'Nama Mahasiswa 1',angkatan:'2022',bio:'Contoh profil: ilustrator dan desainer poster.',karya:mk(0,4,'Poster')},
  {nama:'Nama Mahasiswa 2',angkatan:'2023',bio:'Contoh profil: fotografer dan videografer.',karya:mk(2,5,'Foto')},
  {nama:'Nama Mahasiswa 3',angkatan:'2024',bio:'Contoh profil: branding dan UI/UX.',karya:mk(4,3,'Identitas')}],
 tugas:[2022,2023,2024,2025].map((a,k)=>({angkatan:String(a),karya:mk(k*2,5,'Tugas').map((x,i)=>({...x,nama:`Nama Mahasiswa ${i+1}`}))}))
};
