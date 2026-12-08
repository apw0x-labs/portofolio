# Pemeriksaan CODE × TRACK V6

Tanggal: 9 Desember 2026 (WIB). Sumber: ZIP terbaru pemilik dan WebP transparan yang dilampirkan. Pemeriksaan berlaku untuk paket V6, bukan bukti deployment website publik.

## Foto dan transparansi

- Foto profil dalam ZIP sumber sama dengan WebP transparan yang dilampirkan. Kotak gelap berasal dari CSS `.profile-portrait` V5: background, border, shadow, serta pseudo-element overlay.
- Berkas profil V6 identik byte demi byte dengan lampiran. SHA-256: `39eba6da05649b77bf545258ea4e4139fcd5fbffafc88d654dbee3e007ae5aa7`.
- Dimensi 1122 × 1402, WebP RGBA; alpha minimum 0, maksimum 255. Ada 830.544 piksel sepenuhnya transparan. Tidak ada penggambaran ulang, retouch, atau filter pada wajah.
- Computed style browser: background figure `rgba(0, 0, 0, 0)`, border `0px`, box-shadow `none`, object-fit gambar `contain`. Gambar berhasil dimuat.
- Foto atletik, sertifikat, dan CV dari ZIP sumber tetap dipertahankan.

## Interaksi yang dicoba di browser

| Area | Hasil |
| --- | --- |
| Track / Code | Visual, teks pendamping, dan status tombol berubah |
| Foto ON / OFF | Foto tampil dan tersembunyi sesuai tombol |
| Animasi aktif | Dua tangkapan area hero pada waktu berbeda memiliki piksel berbeda |
| Motion dikurangi | Dua tangkapan area yang sama tetap identik setelah gerakan dihentikan |
| Tema terang / gelap | Kedua tema tampil dan tombol berubah sesuai keadaan |
| Galeri foto | Foto terbuka, Berikutnya berpindah dari 1 ke 2; Escape menutup |
| Galeri HP | Berikutnya menggeser galeri; menu HP membuka dan menutup |
| Filter perjalanan | Kampus menampilkan dua catatan yang benar |
| Sertifikat | Pratinjau IBM terbuka dengan gambar dan tautan asli berversi |
| Pencarian cepat | Flutter menemukan LibConnect Mobile |
| Pencarian katalog | Flutter menyisakan kartu LibConnect Mobile |
| Detail proyek | Tautan LibConnect membuka halaman detail yang sesuai |
| Penyusun pesan | Salin pesan menampilkan status berhasil; tidak mengirim pesan |

Tidak ditemukan error aplikasi berawalan `CODE × TRACK` selama pemeriksaan. Pesan internal ekstensi browser tidak berasal dari kode website.

## Tata letak

Beranda, katalog, Inventa, dan LibConnect diperiksa pada viewport responsif 360, 768, dan 1280 px. Beranda, galeri, menu, serta detail LibConnect juga diperiksa secara visual pada 390 px. Tampilan desktop diperiksa pada lebar browser 1363 px. Halaman 404 diperiksa pada 360 px.

Tidak ada overflow horizontal halaman setelah layout selesai menyesuaikan ukuran. Galeri foto dan sertifikat sengaja memiliki area geser sendiri. Pemeriksaan HP memakai viewport iframe di browser desktop; belum mencakup perangkat iOS/Android fisik.

## Build dan versi aset

- Full build berhasil memakai Python standard library; bundle lolos `node --check`.
- Build berulang menghasilkan byte yang sama untuk tujuh keluaran generate.
- Penggantian foto dengan nama sama diuji pada salinan sementara. URL foto, metadata JavaScript, bundle, dan URL bundle berubah mengikuti hash isi.
- JSON dan foto sumber tidak dimodifikasi oleh build. Foto lainnya tetap identik selama percobaan.
- Audit awal: 5 halaman, 207 referensi lokal, 95 fragment HTML. Tidak ada file hilang, target fragment hilang, atau ID ganda. Referensi diperiksa lagi setelah perapian akhir.
- URL aset berversi cocok dengan hash file. Seluruh 14 modul tersambung; studio termuat sebelum main.

## Batas pemeriksaan

- Paket belum di-push dan belum dideploy ke GitHub Pages dari sesi ini.
- Konten utama, foto, dan tautan tersedia pada HTML statis. Pemeriksaan tanpa JavaScript dilakukan pada sumber, bukan emulasi browser tanpa JavaScript.
- Tautan keluar yang sudah ada dipertahankan; ketersediaan website eksternal tidak dijadikan klaim baru.
- LinkedIn masih berisi nama, bukan URL lengkap, sehingga tautannya disembunyikan. Build memberi catatan yang sesuai.
- Dokumen V5 di folder docs adalah catatan historis, bukan hasil pemeriksaan V6.
