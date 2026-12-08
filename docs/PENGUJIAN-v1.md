# Catatan pengujian CODE × TRACK

Tanggal pemeriksaan: **8 Desember 2026**.

Proyek diserahkan sebagai website statis dalam lima halaman. Pemeriksaan berikut dilakukan terhadap berkas yang disertakan, melalui server HTTP lokal dan browser Chromium. Situs belum diterbitkan ke GitHub Pages.

## Hasil yang telah diperiksa

| Area | Pemeriksaan | Hasil |
| --- | --- | --- |
| Struktur HTML | Lima halaman, satu H1 per halaman, ID unik, label formulir, referensi ARIA, alt dan dimensi gambar | Lulus pemeriksaan statis |
| Tautan dan aset | 191 referensi halaman, anchor, aset, metadata, dan impor modul | Tidak ada target lokal yang hilang |
| Sintaks JavaScript | Seluruh 10 modul ES diperiksa dengan parser Node | Tidak ada kesalahan sintaks |
| Fakta | Identitas, konteks proyek, teknologi, prestasi, tahun, dan sertifikat dibandingkan dengan prompt serta HTML referensi | Sesuai sumber; tidak ada peran proyek, semester aktif, atau metrik bisnis yang direka |
| Sertifikat | Tiga JPEG diekstrak dan dibandingkan byte demi byte dengan gambar tertanam pada HTML asli | Identik; tidak direkonstruksi atau diedit |
| Layout | 5 halaman × 5 lebar × 2 tema = 50 konfigurasi | Tidak ada overflow horizontal yang terukur |
| Ukuran layar | 360, 390, 768, 1024, dan 1440 CSS px | Semua ukuran masuk dalam matriks pemeriksaan |
| Tema | Mode gelap/terang, perubahan label, serta muat ulang halaman | Pilihan tersimpan dan diterapkan kembali saat storage tersedia |
| Katalog | Pencarian “Flutter” + kategori Web, kategori Mobile, query tanpa hasil, dan reset | Irisan filter benar; hasil 0/1/2 sesuai kondisi |
| URL katalog | Muat ulang URL dengan `q=Flutter&category=mobile` | Input, kategori, dan satu hasil LibConnect dipulihkan |
| Command palette | Tombol Cari, Ctrl+K, pencarian Flutter, panah, Enter, Escape | Berfungsi; Enter membuka halaman yang dipilih |
| Shortcut dalam input | Ctrl+K saat menulis pesan | Palet situs tidak mengambil alih input tersebut |
| Fokus dialog | Escape dan Tab/Shift+Tab pada dialog sertifikat; pengembalian fokus | Fokus tetap berada pada dialog, lalu kembali ke pemicu setelah ditutup |
| Menu ponsel | Lebar 360 px, buka/tutup, Escape, pemilihan tautan, `aria-expanded` | Berfungsi |
| Timeline | Filter Kampus | Hanya peristiwa 2025 dan 2026 yang tampil; jumlah 2 |
| Akademik | Semester 1, 2, 3, dan Lainnya | Panel sesuai pilihan; empty state tidak menyatakan semester belum ditempuh |
| Lightbox | Pratinjau FORSA dan GENERATOR, gambar asli, Escape, tampilan ponsel | Gambar terbuka dengan rasio yang dipertahankan; tautan gambar asli tersedia |
| Salin pesan | Isi nama, topik, dan pesan; salin lalu baca clipboard | Teks lengkap cocok dan status tidak mengklaim pengiriman |
| Cadangan clipboard | Simulasi Clipboard API ditolak dan cadangan otomatis gagal | Pratinjau dibuka, seluruh teks dipilih, petunjuk salin manual ditampilkan |
| Email terkonfigurasi | Fixture terpisah memakai alamat contoh `.test`; karakter `&`, `?`, `#`, serta baris baru | Tombol muncul dan subjek/isi di-encode; tidak ada email yang dikirim |
| Tanpa JavaScript | Beranda dalam iframe yang memblokir script | Identitas, dua proyek, empat peristiwa, seluruh panel akademik, dan navigasi cadangan tetap tersedia |
| Storage diblokir | Simulasi akses LocalStorage melempar `SecurityError` | Halaman dan kontrol tema tetap bekerja; tidak menjanjikan persistensi |
| Observer tidak tersedia | Simulasi `IntersectionObserver` tidak tersedia | Konten reveal tetap terlihat, tanpa error inisialisasi setelah perbaikan |
| Gerakan | Kontrol manual dan muat ulang; simulasi preferensi sistem meminta pengurangan gerakan | Pilihan manual tersimpan; preferensi sistem membatasi gerakan |
| Teks diperbesar | Beranda 360 px dengan ukuran teks dasar 200% | Tidak ada overflow horizontal setelah penyesuaian reflow |
| Subpath | Navigasi dan aset pada `/portfolio-apw/` | Berfungsi tanpa path aset yang terikat root domain |
| 404 bertingkat | Dokumen 404 pada direktori bertingkat di root dan di subpath repository | Beranda yang benar ditemukan pada kedua kasus |
| Console aplikasi | Fitur normal dan fixture kegagalan yang diuji setelah perbaikan | Tidak ditemukan error JavaScript aplikasi pada pemeriksaan akhir |

## Catatan layout dan kontras

Matriks responsif menggunakan viewport iframe yang dikontrol dalam browser. Lebar dokumen dibandingkan dengan lebar area tampilnya. Pemeriksaan ini mengukur overflow horizontal; tinjauan visual tambahan dilakukan pada desktop, ponsel, menu, halaman proyek, tema terang, dan dialog sertifikat. Ini bukan pengujian pada perangkat fisik.

Perhitungan rasio kontras dilakukan untuk token teks utama, teks sekunder, cyan, violet, dan mint terhadap tiga permukaan solid yang digunakan. Rasio terendah pada pasangan tersebut adalah **5,67:1**. Tombol utama memiliki rasio **12,75:1** pada tema gelap dan **6,61:1** pada tema terang. Perhitungan tersebut tidak merupakan sertifikasi aksesibilitas keseluruhan situs; gambar dokumen asli, ilustrasi dekoratif, dan setiap kemungkinan keadaan interaksi tidak termasuk dalam klaim rasio minimum tersebut.

Audit statis menandai tautan root domain di 404 sebagai pengecualian yang disengaja. Halaman 404 awalnya menawarkan root domain dengan label yang jujur; pencarian beranda kemudian menggunakan penanda situs. Perilaku pada URL bertingkat diperiksa di browser dan menemukan beranda yang benar. `SITE_BASE_PATH` dapat diisi setelah nama repository atau domain diketahui.

## Batas pemeriksaan

- Belum ada skor Lighthouse yang diukur atau diklaim.
- Belum dilakukan pengujian manual memakai screen reader atau pengujian lintas Safari/Firefox.
- Penolakan storage, clipboard, observer yang tidak tersedia, dan preferensi gerakan sistem menggunakan fixture pengujian terpisah. Fixture dan alamat email contoh tidak masuk dalam paket website.
- Tombol CV, foto pribadi, URL sosial, demo, dan repository belum diuji dengan aset pribadi karena datanya belum tersedia. Implementasi memvalidasi nilai sebelum menampilkannya; CV memerlukan PDF nyata yang dilayani server dengan tipe yang benar.
- Tautan Coursera dipertahankan dari sumber. Sertifikat tidak diklaim telah diverifikasi ulang melalui layanan penerbit.
- GitHub Pages dan domain publik belum diaktifkan. Uji URL publik kembali setelah mengunggah proyek.

## Data yang masih perlu diisi pemilik

Foto, alamat email, profil GitHub/LinkedIn/Instagram, PDF CV, tautan demo dan repository, serta peran spesifik pada proyek masih kosong. Semester LibConnect tetap “belum dicantumkan”. Semua lokasi pengisian dijelaskan pada [README](README.md).

Konfigurasi, fixture uji, atau hasil pemeriksaan tidak pernah dipakai untuk membuat klaim bahwa formulir sudah mengirim pesan, bahwa aplikasi memiliki backend produksi, atau bahwa ada data pengguna nyata.
