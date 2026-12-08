# Pengujian V5

Sumber: ZIP repository Portofolio-main yang dilampirkan. Semua 10 berkas WebP/JPG di source (portrait, dokumentasi, tiga sertifikat, CV) terverifikasi byte-identik. Tidak ada foto tambahan buatan atau data pengalaman rekaan dalam paket akhir.

## Hasil yang benar-benar diperiksa

- Chromium headless offline, menggunakan markup, CSS dan bundle JS asli; stylesheet dan gambar disisipkan sebagai data lokal, localStorage ditiru dalam harness. Navigasi HTTP lokal dan domain uji diblokir oleh kebijakan browser (ERR_BLOCKED_BY_ADMINISTRATOR).
- Portrait dimuat, canvas berubah antarframe, toggle Foto ON/OFF dan mode Code berfungsi; galeri tiga foto membuka dialog, tombol Next dan ArrowRight mengubah foto, Escape menutup dialog.
- Filter timeline Atletik menampilkan dua peristiwa dengan foto. Sertifikat dapat membuka/menutup dialog. Link CV gambar tersedia.
- Pencarian katalog Flutter menghasilkan satu kartu. Empat halaman utama, lima viewport (360, 390, 768, 1024, 1440) dan dua tema diperiksa: 40 kombinasi, tidak ditemukan overflow horizontal atau uncaught pageerror pada pengujian tersebut.
- Media query reduced-motion menghentikan perubahan canvas. Tanpa JS, portrait dan tiga foto galeri tetap tersedia.
- Node --check pada site.bundle.js berhasil. Dua kali build menghasilkan output yang identik. 197 referensi href/src lokal termasuk fragmen diperiksa, tidak ada target hilang; tidak ditemukan ID HTML ganda.
- Percobaan penambahan data dalam salinan sementara: satu pengalaman, satu sertifikat, satu proyek, satu foto kampus, dan satu screenshot menghasilkan kartu dan metadata baru. Data uji tidak masuk paket akhir.

## Belum diperiksa

- Deployment GitHub Pages langsung, akses file:// dan HTTP localhost melalui browser biasa di perangkat pengguna, performa Lighthouse, perangkat fisik, Safari/Firefox, gestur swipe fisik, keterbacaan data pribadi dalam CV, URL Instagram/LinkedIn, dan situs eksternal Atletik Tracker Pro.
- 404 bawaan tidak diubah; pemeriksaan V5 berfokus pada empat halaman utama dan referensi statis 404, bukan navigasi 404 live.

Preview PNG menunjukkan hasil render Chromium offline. Efek inti tidak bergantung pada jaringan, dan file ZIP memuat hasil build siap dipublikasikan.
