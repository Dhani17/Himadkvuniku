HIMA DKV UNIKU — WEBSITE STATIS (PEMBARUAN KONTEN INTERNAL)
===========================================================

CARA MENJALANKAN
1. Ekstrak folder HIMA_DKV_Website.
2. Buka index.html di browser, atau jalankan server lokal:
   python -m http.server 8000
3. Buka http://localhost:8000

PERUBAHAN PADA VERSI INI
- Artikel dan program kerja sekarang dibuka di halaman detail lokal: detail-konten.html.
- Tidak ada pengalihan kartu artikel/proker ke website DKV UNIKU.
- Website DKV UNIKU hanya menjadi referensi informasi untuk materi yang disusun ulang di halaman HIMA.
- Halaman semua-proker.html dan semua-berita.html menampilkan seluruh item, pencarian, dan filter kategori.
- Setiap kartu memiliki ID konten yang berbeda sehingga dapat dibuka masing-masing.
- Detail program kerja berisi penjelasan, tujuan, dokumentasi, serta tombol kanal publikasi.
- Detail artikel berisi isi artikel, gambar, dokumentasi, sumber informasi (jika tersedia), dan konten terkait.
- Carousel berpusat pada kartu aktif; kartu tengah lebih besar, kartu tetangga lebih kecil.
- Tombol panah dan indikator titik terhubung ke indeks slide yang sama.
- Ditambahkan animasi reveal saat scroll, hover kartu, transisi carousel, animasi masuk halaman, dan tombol kembali ke atas.

EDIT KONTEN
- content-data.js: data program kerja dan artikel.
- Setiap item memiliki id unik, title, tag, date, image, desc, body, gallery.
- Daftar program disusun mengacu pada informasi program yang tersedia di laman HIMA DKV, tetapi perlu dikonfirmasi kembali untuk periode kepengurusan terbaru.
- Program kerja juga memiliki goals dan publications.
- Ganti URL di publications dengan tautan publikasi spesifik per kegiatan jika sudah tersedia.
- Tombol Instagram dan TikTok pada detail proker saat ini mengarah ke profil resmi HIMA, bukan postingan spesifik. Ganti URL di content-data.js dengan tautan publikasi tiap program jika sudah tersedia.
- Renderer mendukung platform Instagram, YouTube, dan TikTok. Untuk menambahkan YouTube, tambahkan objek {"platform":"YouTube","url":"URL_KANAL_ATAU_VIDEO"} ke publications pada item program terkait. URL YouTube resmi belum dimasukkan karena belum terverifikasi.
- Data artikel ICONEXION dan pameran Dion Permana ditulis sebagai konten lokal berdasarkan informasi yang dirujuk dari Prodi DKV UNIKU; lengkapi dan verifikasi kembali sebelum dipublikasikan.
- Konten magang/kompetisi dan beberapa proker adalah contoh struktur konten, bukan pengumuman aktif.

STRUKTUR
- index.html             Beranda utama
- detail-konten.html     Template halaman detail artikel/proker
- detail.js              Renderer halaman detail
- semua-proker.html      Daftar program kerja
- semua-berita.html      Daftar artikel/informasi
- listing.js             Pencarian dan filter daftar konten
- content-data.js        Data seluruh artikel dan program kerja
- script.js              Carousel, animasi, navigasi, dan interaksi umum
- data.js                Data divisi dan anggota
- division.js             Renderer halaman detail divisi
- style.css              Gaya dan responsive layout
- assets/                Foto dan aset website

CATATAN
- Statistik di hero (30+, 30+, 2018, 100+) adalah angka contoh.
- Nama pada kartu kepengurusan inti masih placeholder dan perlu diperbarui.
- Periksa kembali ejaan nama anggota dan kecocokan foto sebelum publikasi.
- Website masih frontend statis; CMS/Admin Dashboard dan penyimpanan data belum dibuat.
- Font Poppins dan ikon Font Awesome menggunakan CDN sehingga membutuhkan koneksi internet.
