# CODE × TRACK — Abdilah Panca Wiradhika

Portofolio statis yang mempertemukan eksplorasi teknologi dan disiplin atletik. Proyek ini menggunakan HTML semantik, CSS, serta JavaScript ES modules. Seluruh file siap diunggah ke GitHub Pages; tidak ada instalasi npm, framework, database, atau proses build wajib.

## Mulai dalam beberapa langkah

1. Ekstrak ZIP proyek.
2. Buka terminal di direktori yang berisi `index.html`.
3. Jalankan server statis:

   ```bash
   python3 -m http.server 8000
   ```

   Pada Windows, perintah yang tersedia dapat berupa:

   ```powershell
   py -m http.server 8000
   ```

4. Buka `http://localhost:8000/` di peramban.
5. Hentikan server dengan `Ctrl+C` ketika selesai.

ES modules perlu server HTTP untuk preview yang konsisten. Membuka halaman lewat `file://` dapat membuat peramban memblokir impor modul, sehingga bukan cara utama untuk menguji situs. Konten inti tetap ditulis dalam HTML dan dapat dibaca tanpa JavaScript.

## Struktur proyek

```text
portfolio-apw/
  index.html
  karya.html
  proyek-inventa.html
  proyek-libconnect.html
  404.html
  .nojekyll
  README.md
  PENGUJIAN.md
  assets/
    css/
      tokens.css
      base.css
      components.css
      pages.css
      responsive.css
    js/
      data.js
      main.js
      ui.js
      navigation.js
      preferences.js
      projects.js
      command-palette.js
      certificates.js
      contact.js
      motion.js
    images/
      avatar-apw.svg
      certificate-ibm.jpg
      certificate-generator.jpg
      certificate-forsa.jpg
    icons/
      favicon.svg
```

Ilustrasi proyek dan motif SVG dekoratif berada di markup halaman yang memakainya. Ketiga gambar sertifikat disimpan sebagai file terpisah dan dipakai ulang untuk thumbnail maupun pratinjau.

## Halaman dan pengalaman utama

| Halaman | Isi |
| --- | --- |
| `index.html` | Identitas, karya pilihan, tentang, kemampuan, perjalanan atletik dan kampus, akademik, sertifikat, FAQ, penyusun pesan |
| `karya.html` | Katalog dua proyek, pencarian, filter Web/Mobile, jumlah hasil, dan reset |
| `proyek-inventa.html` | Konteks UAS Pemrograman Visual Semester 2, fitur, alur, teknologi, dan keterbatasan Inventa |
| `proyek-libconnect.html` | Konteks proyek akhir Pemrograman Bergerak, fitur, alur, teknologi, serta batasan prototipe LibConnect Mobile |
| `404.html` | Halaman tidak ditemukan yang tetap terbaca tanpa aset eksternal |

Pencarian cepat dibuka melalui tombol **Cari** atau `Ctrl+K` / `Cmd+K`. Ketik untuk menyaring tujuan, gunakan panah untuk berpindah, `Enter` untuk membuka tujuan, dan `Escape` untuk menutup. Shortcut global tidak mengambil alih input lain ketika pengunjung sedang mengetik.

Menu seluler dan pratinjau sertifikat menggunakan native `<dialog>`. Konten utama tersedia sebagai HTML; tautan sertifikat tetap membuka gambar aslinya ketika JavaScript tidak berjalan.

## Lokasi penyuntingan

| Yang ingin diubah | Lokasi |
| --- | --- |
| Nama, bio, headline, cerita, perjalanan, dan akademik | `index.html` |
| Ringkasan kartu dan isi katalog | `index.html` dan `karya.html` |
| Narasi fitur dan batasan proyek | Halaman `proyek-*.html` terkait |
| Kontak, foto, CV, tautan sosial, tautan proyek, metadata pencarian, dan sertifikat | `assets/js/data.js` |
| Warna, spacing, radius, font, dan durasi | `assets/css/tokens.css` |
| Aturan elemen dasar dan aksesibilitas | `assets/css/base.css` |
| Tombol, kartu, navigasi, dialog, dan elemen berulang | `assets/css/components.css` |
| Komposisi bagian dan halaman | `assets/css/pages.css` |
| Penyesuaian layar kecil | `assets/css/responsive.css` |
| Judul, deskripsi, Open Graph, navigasi, dan footer halaman | Markup masing-masing halaman HTML |

**Konten inti HTML dan metadata interaktif bukan satu sumber data otomatis.** Bila judul, ringkasan, teknologi, URL, atau identitas berubah, selaraskan teks HTML yang relevan dengan `data.js`. Header dan footer juga ditulis pada setiap halaman agar navigasi dasar tetap tersedia tanpa JavaScript.

## Melengkapi data pribadi

Nilai yang belum tersedia sengaja dikosongkan di konfigurasi. Tidak ada akun, alamat email, peran proyek, nilai kuliah, atau prestasi tambahan yang dibuat untuk mengisi halaman.

### Foto

1. Simpan foto sendiri di `assets/images/`, misalnya `foto-abdilah.webp`.
2. Isi `siteConfig.photo` di `assets/js/data.js` dengan path relatif tersebut.
3. Gunakan foto persegi atau cukup lapang untuk pemotongan visual, lalu periksa tampilannya pada ponsel.

Monogram **APW** tetap menjadi tampilan cadangan sampai file foto berhasil dimuat. Monogram pada hero ditulis sebagai teks pada elemen `data-profile-monogram` di `index.html`, dengan gaya `.hero-monogram` di `assets/css/pages.css`. Ubah kedua lokasi tersebut untuk mengubah tampilannya. `avatar-apw.svg` disediakan sebagai aset monogram terpisah yang dapat digunakan pada komponen tambahan; file ini tidak otomatis mengganti hero. Jangan menggunakan foto orang lain sebagai identitas pemilik situs.

### Email dan profil sosial

Isi `siteConfig.email` dengan alamat email milik sendiri. Setelah formatnya valid, tombol **Buka aplikasi email** menyiapkan `mailto:` dengan subjek dan isi pesan yang di-encode. Email tetap dikirim melalui aplikasi email pengunjung.

Isi `siteConfig.socials.github`, `siteConfig.socials.linkedin`, dan `siteConfig.socials.instagram` dengan URL HTTPS profil yang benar. Tautan sosial ditampilkan hanya setelah nilai valid tersedia. Nilai kosong tetap aman.

### CV

1. Tambahkan PDF CV nyata, misalnya `assets/documents/cv-abdilah.pdf`.
2. Isi `siteConfig.cv` dengan path relatif PDF tersebut.
3. Periksa bahwa server mengembalikan file yang benar dan tombol dapat dibuka.

Tombol CV tampil setelah URL pada origin yang sama, dengan akhiran `.pdf`, berhasil merespons permintaan `HEAD` dan menyatakan tipe konten `application/pdf`. Pastikan server statis melayani PDF dengan tipe yang benar. Tidak ada CV yang direkonstruksi dari komentar HTML atau dari sertifikat.

### Demo dan repository proyek

Pada objek proyek terkait di `data.js`, isi `demo` dan `repository` ketika URL sebenarnya sudah tersedia. Gunakan URL HTTPS. Nilai kosong menyembunyikan tombol opsional; halaman detail tetap menyediakan konteks, fitur, teknologi, alur, dan batasan.

Peran spesifik, pekerjaan individu/kelompok, dan semester LibConnect belum diketahui. Tambahkan sebagai fakta hanya setelah datanya tersedia, lalu perbarui HTML terkait. Angkatan 2025 adalah tahun masuk dan tidak digunakan untuk menghitung semester aktif.

## Menambah atau memperbarui proyek

1. Buat halaman detail baru dengan menyalin struktur salah satu halaman proyek.
2. Isi satu H1, metadata halaman, breadcrumb, fitur, teknologi, konteks, dan batasan sesuai sumber.
3. Tambahkan metadata proyek pada array `projects` di `data.js`. Gunakan ID stabil dan kategori yang didukung.
4. Tambahkan kartu HTML pada `karya.html` dengan `data-project-card` dan `data-project-id` yang sesuai metadata.
5. Tambahkan atau ubah karya pilihan pada `index.html` bila diperlukan.
6. Tambahkan tujuan pada array `commands` bila halaman baru perlu muncul dalam pencarian cepat.
7. Selaraskan navigasi proyek sebelumnya/berikutnya.

Katalog mencari judul, ringkasan, dan teknologi. Parameter `q` serta `category` pada URL dapat dipulihkan saat URL dibuka ulang. Filter dan pencarian saling digabungkan; reset mengembalikan katalog ke keadaan awal. Kategori yang didukung adalah `all`, `web`, dan `mobile`.

Bila kategori baru ditambahkan, sesuaikan tombol filter dan kategori yang diizinkan pada `projects.js`. Gunakan ID unik untuk elemen dan hindari menyalin ID antarbagian dalam satu halaman.

## Sertifikat asli

Ketiga aset berikut diekstrak langsung dari data gambar tertanam pada HTML referensi. Byte JPEG dipertahankan, tanpa mengganti teks, nama, tanda tangan, atau desain dokumennya.

| Aset | Dimensi | Ukuran byte |
| --- | ---: | ---: |
| `certificate-ibm.jpg` | 1400 × 1082 | 156.599 |
| `certificate-generator.jpg` | 1400 × 991 | 165.471 |
| `certificate-forsa.jpg` | 1400 × 991 | 182.883 |

Pada dokumen IBM asli, nama tercetak dengan pengulangan “Wiradhika”. Gambar dipertahankan sesuai sumber. Identitas pada halaman situs tetap **Abdilah Panca Wiradhika**.

Tautan Coursera `https://coursera.org/verify/K490E6KMTGVM` dicantumkan sesuai sumber sebagai tautan dokumen; proses pembuatan situs ini tidak menyatakan bahwa verifikasi sertifikat telah dilakukan ulang.

Untuk menambah sertifikat:

1. Simpan dokumen gambar asli di `assets/images/` dengan nama yang jelas.
2. Tambahkan metadata pada array `certificates` di `data.js`.
3. Tambahkan kartu HTML pada bagian sertifikat di `index.html`.
4. Cocokkan `data-certificate-id` dengan ID pada metadata.
5. Gunakan tautan gambar nyata sebagai `href`, sertakan `width`, `height`, alt text, dan `loading="lazy"` pada thumbnail.

Pratinjau mempertahankan rasio gambar dan menyediakan akses ke gambar asli. Jangan mengubah dokumen agar terlihat memiliki penghargaan atau tanggal lain.

## Penyusun pesan dan batasannya

Formulir kontak menyusun pesan dari nama, topik, dan isi yang diisi pengunjung. Tombol **Salin pesan** menyalin teks ke clipboard; menyalin tidak mengirim pesan. Bila akses clipboard ditolak, situs mencoba cara penyalinan yang tersedia dan memberi instruksi penyalinan manual bila tetap gagal.

Nama dan isi pesan tidak disimpan ke LocalStorage. Tidak ada endpoint pengiriman, database pengunjung, API key, token, maupun integrasi email tersembunyi.

Untuk menambahkan pengiriman melalui endpoint di masa mendatang, implementasikan sendiri handler di `contact.js`, tangani validasi, status respons nyata, kegagalan jaringan, serta persetujuan dan privasi yang relevan. Kunci rahasia harus berada di layanan server, bukan di JavaScript publik. Tampilkan status berhasil hanya setelah endpoint benar-benar menerima pesan. Tidak ada sakelar endpoint yang sudah aktif dalam versi ini.

## Tema, gerakan, dan aksesibilitas

- Dark mode menjadi tampilan awal ketika tidak ada preferensi tersimpan.
- Tombol tema mengubah seluruh antarmuka dan menyimpan `apw-theme` jika penyimpanan tersedia.
- Kontrol **Kurangi gerakan** menyimpan `apw-reduced-motion` sebagai `true` atau `false`.
- Preferensi `prefers-reduced-motion: reduce` dari sistem selalu dihormati, termasuk ketika nilai manual tersimpan meminta animasi.
- Kegagalan LocalStorage tidak menghalangi navigasi maupun konten.
- Reveal menggunakan gerakan ringan dan tidak mengunci konten menjadi tidak terlihat ketika observer atau JavaScript gagal.
- Skip link, focus ring, label formulir, tombol nyata, dan dialog native menyediakan jalur navigasi keyboard.

Pengaturan tema dan gerakan adalah preferensi antarmuka. Tidak ada persentase kemampuan, status “online”, statistik pengunjung, atau keberhasilan pengiriman yang disimulasikan.

## Akurasi konten

- Inventa adalah proyek **UAS Pemrograman Visual, Semester 2** dengan HTML, CSS, JavaScript, dan LocalStorage. Login serta peran Admin/Staff dijelaskan sebagai simulasi lokal.
- LibConnect Mobile adalah **prototipe** untuk Proyek Akhir Pemrograman Bergerak, memakai Flutter, Dart, Material 3, dan SharedPreferences. Semester belum dicantumkan. Riwayat pengingat di dalam aplikasi tidak dipresentasikan sebagai push notification.
- Catatan **14,44 meter** selalu dihubungkan dengan juara 3 lompat jangkit putra pada **SEA Youth Athletics Championships ke-15, 2023**. Angka ini tidak diberi label personal best atau rekor nasional.
- Medali perunggu **ASEAN Schools Games ke-13, 2024** berada dalam konteks Indonesia, Da Nang, Vietnam.
- Tahun **2025** menunjukkan angkatan Sistem Informasi Universitas Bakrie.
- Kepanitiaan **FORSA** bertanggal 2 April 2026 dan **GENERATOR** bertanggal 16 April 2026.
- Tampilan dashboard dan ponsel diberi label **Ilustrasi antarmuka**; keduanya bukan screenshot aplikasi asli.

## Deployment ke GitHub Pages

Panduan antarmuka berikut mengacu pada dokumentasi resmi GitHub yang diperiksa pada **8 Desember 2026**:

- [Configuring a publishing source for your GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

### Publikasi dari branch

1. Buat atau pilih repository GitHub yang akan menampung portofolio.
2. Unggah **isi** direktori proyek ke lokasi publikasi. Pastikan `index.html`, `.nojekyll`, serta folder `assets` berada pada tingkat yang sama.
3. Commit perubahan ke branch yang ingin dipublikasikan, misalnya `main`.
4. Buka **Settings → Pages** pada repository.
5. Pada **Build and deployment → Source**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder **/(root)** jika file berada pada root repository. Jika memilih `/docs`, letakkan isi proyek di folder `docs`.
7. Klik **Save**, tunggu proses GitHub Pages selesai, lalu buka URL yang ditampilkan GitHub.
8. Uji beranda, seluruh halaman detail, sertifikat, dialog, tema, dan halaman tidak ditemukan pada alamat yang sudah dipublikasikan.

Jangan mengunggah ZIP tanpa mengekstraknya: GitHub Pages perlu mengakses `index.html` dan aset sebagai file biasa. File `.nojekyll` disertakan agar aset statis tidak memerlukan pemrosesan Jekyll. Pembuatan proyek ini tidak memublikasikan situs ke akun GitHub.

### Root domain dan subpath repository

| Bentuk publikasi | Contoh pola alamat |
| --- | --- |
| Project site | `https://USERNAME.github.io/NAMA-REPOSITORY/` |
| User/organization site | `https://USERNAME.github.io/` |
| Custom domain | Domain yang benar-benar dikonfigurasi pada GitHub Pages |

Pola di atas adalah contoh dokumentasi, bukan alamat publikasi aktif. Path aset dan halaman pada proyek menggunakan referensi relatif seperti `assets/css/tokens.css` dan `proyek-inventa.html`, sehingga dapat berada di subpath repository. Hindari menggantinya menjadi `/assets/...` karena awalan `/` menunjuk root domain.

Untuk menguji subpath secara lokal, jalankan server dari direktori induk lalu buka `/portfolio-apw/`. Pastikan tidak ada tautan, CSS, gambar, atau impor modul yang mencoba mengambil aset dari root domain.

### Penanganan 404 pada URL bertingkat

`404.html` menyimpan CSS dan JavaScript kecilnya sendiri sehingga tidak bergantung pada lokasi aset relatif dari URL yang salah. Secara bawaan, tombol membuka root domain dengan label yang sesuai. Dengan JavaScript, halaman mencoba menemukan `index.html` pada direktori saat ini dan direktori induknya di origin yang sama.

Beranda diterima hanya bila respons berhasil dan HTML memiliki dua penanda berikut:

```html
<meta name="portfolio-id" content="apw-code-track">
<body data-page="home">
```

Halaman 404 tidak menganggap segmen pertama URL selalu merupakan nama repository dan tidak mengalihkan pengunjung secara otomatis. Jika pencarian beranda gagal, pengunjung masih dapat membuka root domain atau memilih tautan halaman terdekat. Tanpa JavaScript, tautan root domain tetap tersedia.

Setelah base path deployment diketahui, isi `SITE_BASE_PATH` pada script di `404.html`:

```js
const SITE_BASE_PATH = '/nama-repository/';
```

Untuk publikasi pada root domain, gunakan `'/'`. Nilai default `null` menggunakan pencarian beranda di atas. Jangan mengisi nama repository contoh sebelum nama yang sebenarnya diketahui.

### Metadata setelah URL publikasi diketahui

Setiap halaman sudah memiliki judul dan deskripsi sendiri. Setelah alamat deployment final tersedia, tambahkan canonical URL dan Open Graph URL absolut yang benar pada setiap halaman. Jika menambahkan gambar sosial, buat asetnya dan gunakan URL absolut yang dapat diakses publik. Sitemap dapat dibuat setelah semua URL final diketahui. Jangan memublikasikan URL contoh sebagai canonical atau sitemap nyata.

## Pemeriksaan sebelum publikasi

Hasil pemeriksaan yang benar-benar dilakukan pada versi penyerahan tersedia di [PENGUJIAN.md](PENGUJIAN.md), termasuk matriks 50 konfigurasi layout, perilaku interaktif, dan batas pengujian. Daftar berikut adalah panduan penerimaan untuk perubahan selanjutnya; daftar ini sendiri bukan klaim bahwa semua peramban atau kondisi telah diuji.

- Buka situs melalui HTTP pada lebar 360, 390, 768, 1024, dan 1440 piksel.
- Periksa judul, paragraf, filter, dialog, dan menu agar tidak saling menutupi atau meluap horizontal.
- Coba navigasi hanya dengan keyboard, termasuk pengembalian fokus setelah dialog ditutup.
- Gabungkan query katalog dan filter kategori, uji hasil kosong, reset, muat ulang URL, serta tombol Back/Forward.
- Periksa filter Semua/Atletik/Kampus dan Semester 1/2/3/Lainnya.
- Buka ketiga gambar sertifikat, tutup dengan Escape, lalu buka gambar aslinya.
- Uji kedua tema, pengurangan gerakan, serta kondisi penyimpanan diblokir.
- Salin pesan dan pastikan status menjelaskan penyalinan, bukan pengiriman.
- Matikan JavaScript dan periksa keterbacaan konten, detail proyek, navigasi, dan gambar sertifikat.
- Jalankan dari subpath repository dan buka URL salah yang bertingkat untuk memeriksa 404.
- Pastikan semua tautan eksternal benar, file konfigurasi pribadi lengkap, dan tidak ada error script atau aset yang hilang.

Skor Lighthouse, performa jaringan produksi, pengiriman email melalui layanan eksternal, dan deployment GitHub Pages perlu diukur atau diperiksa pada lingkungan yang benar-benar digunakan. Tidak ada skor performa tertentu yang dijanjikan oleh proyek ini.
