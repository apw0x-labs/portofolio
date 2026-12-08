# Interaksi lokal CODE × TRACK V6

Seluruh interaksi menggunakan berkas lokal. Tidak ada paket npm atau CDN yang harus diinstal agar website bekerja di GitHub Pages.

Fondasinya menggunakan Canvas 2D, CSS transitions dan keyframes, Web Animations API, IntersectionObserver, requestAnimationFrame, pointer events, dan dialog bawaan browser. Modul sumber ada di `assets/js/`; bundle yang digunakan halaman adalah `site.bundle.js`.

Visual pembuka memiliki mode Track/Code, kontrol Foto, serta kontrol Motion. Modul `studio.js` menambahkan perilaku untuk tampilan V6, termasuk navigasi galeri dokumentasi. Pencarian cepat, filter proyek dan pengalaman, pratinjau sertifikat, galeri dengan keyboard dan layar sentuh, serta penyusun pesan tetap tersedia. Gerakan mengikuti preferensi reduced motion.

Foto profil transparan disajikan langsung dari WebP milik pengguna. Setelah mengubah modul, CSS, gambar, atau konten, jalankan `py tools/build-local.py`. Versi URL aset dihitung dari isi berkas sehingga tidak bergantung pada nomor versi manual. Dokumen plugin versi awal tetap tersimpan di `docs/` sebagai arsip.
