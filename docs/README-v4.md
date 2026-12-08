# CODE × TRACK V4 — Abdilah Panca Wiradhika

Portofolio statis mahasiswa Sistem Informasi Universitas Bakrie sekaligus atlet PPLM DKI Jakarta. V4 mempertahankan identitas hitam dan acid lime, tiga karya dan dokumen sertifikat, dengan motion lokal yang tidak bergantung CDN.

## Cara membuka

1. Ekstrak **seluruh** ZIP (jangan membuka index.html dari aplikasi ZIP).
2. Buka `index.html` dari folder `code-track-v4` menggunakan browser. V4 memuat `assets/js/site.bundle.js`, yaitu script klasik yang disiapkan agar tidak terhambat CORS impor ES modules pada `file://`. CSS, Canvas dan aset lokal tidak memerlukan internet. Beberapa fungsi browser, seperti clipboard dan pemeriksaan CV, dapat memiliki pembatasan tambahan pada file lokal.
3. Cara yang direkomendasikan untuk pengujian penuh di Windows: buka terminal pada folder yang berisi `index.html`, jalankan `py -m http.server 8000`, lalu buka `http://localhost:8000/`. Di macOS/Linux gunakan `python3 -m http.server 8000`.

Jika motion tidak bergerak, periksa tombol **Motion aktif / Motion dikurangi** di bawah hero atau footer. Pengaturan sistem `prefers-reduced-motion` tetap dihormati; jika sistem meminta gerakan minimal, tombol dinonaktifkan. Pastikan JavaScript diizinkan. CSS dan SVG fallback tetap tersedia tanpa JavaScript. Saat tab tidak terlihat atau canvas keluar viewport, loop Canvas dihentikan sementara.

## Apa yang baru pada V4

- Headline masuk bertahap saat load, dengan gerakan awal berbasis CSS.
- Visual Track (pita lintasan 3D yang diproyeksikan ke Canvas 2D) dan Code (gelombang data geometris), dengan rotasi, partikel penanda dekoratif, crossfade mode, dan respons mouse/sentuhan. Bukan WebGL atau data atletik langsung.
- Marquee, indikator scroll, parallax ringan, magnetic button, tilt/spotlight, floating mockup, dan reveal berbasis viewport.
- Navigasi lompat proyek dan indikator bab aktif desktop; kontrol filter beranimasi.
- Prestasi SEA Youth 2023 kini satu entri timeline biasa. Catatan 14,44 m hanya muncul sebagai teks keterangan prestasi tersebut, bukan personal best atau rekor terkini.
- Tautan Atletik Tracker Pro tetap pada beranda, katalog dan pencarian cepat. Visualnya merupakan ilustrasi tematik, bukan screenshot situs.
- Preferensi dark/light, reduced motion, menu seluler, Ctrl+K, katalog, sertifikat dan penyusun pesan tetap tersedia.

## Struktur penting

```text
code-track-v4/
  index.html
  karya.html
  proyek-inventa.html
  proyek-libconnect.html
  404.html
  .nojekyll
  assets/
    css/                # tokens, base, components, pages, responsive, editorial, motion-v4
    js/
      data.js           # konfigurasi dan metadata
      main.js           # inisialisasi fitur
      motion.js         # reveal, scroll, tilt, magnetic, chapter rail
      visual-lab.js     # Canvas Track / Code
      editorial.js      # native gallery
      preferences.js    # tema dan pengurangan gerakan
      site.bundle.js    # script klasik hasil bundle, dipakai halaman HTML
      ...               # modul katalog, dialog, kontak, navigasi
    images/             # tiga sertifikat asli dan ilustrasi
    icons/
  tools/build-local.py  # regenerasi bundle dari modul sumber (Python standar)
  docs/                 # dokumentasi versi terdahulu; tidak dieksekusi
  PLUGIN.md
  PENGUJIAN.md
```

## Pengembangan dan konfigurasi

Edit `assets/js/data.js` untuk nama (jika perlu), `email`, `photo`, `cv`, `socials`, URL demo/repository dan metadata pencarian. Gunakan data nyata. Foto dan CV lokal diletakkan dalam `assets/images/` atau folder aset yang sesuai, dengan path relatif. CV otomatis hanya ditampilkan setelah pemeriksaan HTTP berhasil. Jika mengubah data atau modul JS, **jalankan kembali** `python tools/build-local.py` (atau `py tools/build-local.py` di Windows), lalu unggah bundle yang baru. Tidak ada npm atau build wajib untuk penggunaan paket yang sudah jadi.

Konten semantik utama tetap ada di HTML. Saat menambah proyek, sinkronkan showcase `index.html`, katalog `karya.html`, dan objek `projects`/`commands` di `data.js`. Sertifikat memakai `certificates` di data.js serta gambar dan metadata HTML. Jangan menulis klaim fitur atau hasil yang belum terbukti. Detail lebih lengkap mengenai data dan halaman lama tersedia di `docs/README-v1.md`; instruksi runtime V4 di README ini menggantikan instruksi ES modules/CDN lama.

Pesan hanya dirakit dan disalin di browser. Setelah email diisi, tautan mailto tersedia. Tidak ada backend atau pengiriman otomatis. Situs Atletik Tracker Pro belum diverifikasi aksesnya di lingkungan pembuatan; tautan asli dipertahankan.

## GitHub Pages

Unggah **isi** folder `code-track-v4` ke root repository (pastikan `index.html`, `.nojekyll`, semua halaman, dan `assets/` tersedia). Pilih Settings → Pages → Deploy from a branch, branch yang digunakan (biasanya `main`) dan `/(root)`. Simpan lalu buka URL Pages saat deployment selesai. Jika website lama sudah diterbitkan, ganti file lama dengan versi lengkap V4, bukan hanya index.html. Lakukan hard refresh (`Ctrl+F5`) atau buka tab incognito untuk menghindari cache versi lama. Path aset relatif mendukung subpath repository. `404.html` memiliki logika base path versi lama; jika perlu, atur `SITE_BASE_PATH` sesuai repository.

## Pengujian

Lihat PENGUJIAN.md untuk hasil aktual, batasan, dan pemeriksaan yang belum dilakukan. Situs belum diterbitkan ke GitHub Pages dalam pengerjaan ini.
