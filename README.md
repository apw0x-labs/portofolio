# CODE × TRACK V6

Portofolio Abdilah Panca Wiradhika. Warna hitam dan lime dipertahankan, dengan komposisi baru, foto profil transparan, dan interaksi untuk menjelajahi karya serta dokumentasi.

**Paket siap diunggah ke GitHub Pages.** HTML, CSS, gambar, dan JavaScript hasil build sudah disertakan. Tidak perlu npm, server aplikasi, atau CDN. Foto profil memakai berkas WebP yang diberikan, tanpa menggambar ulang wajah atau mengubah pikselnya.

## Preview di komputer

Ekstrak ZIP, buka folder yang langsung berisi `index.html` dan `assets/` di VS Code, lalu jalankan:

```powershell
py -m http.server 8000
```

Buka `http://localhost:8000/`. Pada macOS/Linux, gunakan `python3` sebagai pengganti `py`. File HTML juga dapat dibuka langsung, tetapi localhost lebih sesuai untuk memeriksa navigasi dan clipboard.

Foto dan konten utama tetap tersedia jika JavaScript dimatikan. Galeri, pencarian, filter, dialog, dan gerakan memerlukan JavaScript. Track/Code mengganti visual pembuka, Foto menampilkan atau menyembunyikan portrait, dan kontrol Motion mengatur gerakan. Galeri dokumentasi dapat digeser atau dijelajahi dengan tombol Sebelumnya/Berikutnya. Pilih foto untuk memperbesar; tombol panah berpindah foto, Escape menutup dialog. Preferensi reduced motion tetap dihormati.

## Upload ke repository yang sama

Repository: `https://github.com/apw0x-labs/Portofolio`  
Website: `https://apw0x-labs.github.io/Portofolio/`

Gunakan repository yang sudah ada. **Salin isi folder paket**, bukan ZIP atau folder pembungkusnya, ke folder repository lokal. Struktur akhirnya:

```text
Portofolio/
  index.html
  karya.html
  proyek-inventa.html
  proyek-libconnect.html
  404.html
  .nojekyll
  assets/
  tools/
```

### Jika sudah punya clone lokal

Sebelum menyalin paket, periksa keadaan repository:

```powershell
git status
```

Jika ada perubahan lokal yang perlu disimpan, commit perubahan itu terlebih dahulu. Setelah working tree bersih, ambil perubahan terbaru:

```powershell
git pull --rebase origin main
```

Jika muncul konflik, selesaikan file yang ditandai dan jalankan `git rebase --continue` sebelum melanjutkan. Setelah sinkron, salin seluruh isi paket V6 ke root repository, timpa file lama, dan pertahankan folder `.git`.

Paket yang belum diedit lagi sudah siap di-commit:

```powershell
git add .
git commit -m "Update CODE TRACK V6"
git push origin main
```

Jika push ditolak karena ada commit baru di GitHub, jalankan `git pull --rebase origin main` setelah perubahan lokal sudah di-commit, selesaikan konflik jika ada, lalu ulangi push. Jangan menghapus repository atau memakai force push.

### Jika belum punya clone lokal

Di lokasi baru yang belum berisi folder bernama `Portofolio`, jalankan:

```powershell
git clone https://github.com/apw0x-labs/Portofolio.git
cd Portofolio
```

Salin isi paket ke clone tersebut, lalu gunakan perintah commit dan push di atas. Alternatifnya, gunakan **Add file → Upload files** di GitHub untuk mengunggah isi paket ke root repository.

Pada **Settings → Pages**, pastikan sumber publikasi memakai branch `main` dan folder `/(root)` jika repository memakai deployment dari branch. Periksa hasil deployment di **Actions**, lalu buka website. GitHub Pages menyajikan hasil build dari repository; tidak menjalankan Python untuk paket ini.

## Mengganti foto tanpa masalah versi lama

Foto profil berada di `assets/images/profile/profile.webp`, digunakan pada bagian pembuka dan identitas kontak. Timpa dengan WebP yang benar-benar memiliki transparansi. Mengganti ekstensi JPG menjadi WebP tidak membuat latarnya transparan.

Setelah mengganti foto, CSS, JavaScript, atau data, jalankan:

```powershell
py tools/build-local.py
```

Build memberi setiap aset versi berdasarkan **isi berkas**. Jika foto diganti walaupun namanya sama, URL gambar hasil build berubah otomatis. URL CSS dan JavaScript juga diperbarui. Commit dan unggah hasil build bersama aset yang diganti.

**Di `assets/data/content.json`, tetap gunakan path polos:**

```json
"photo": "assets/images/profile/profile.webp"
```

Jangan menambahkan `?v=2` pada nilai JSON. Validator path lokal menolak query tersebut. Akhiran versi hanya dibuat pada HTML dan data runtime. Cara lama menambahkan query langsung ke `photo` tidak cocok dengan generator proyek ini.

Jika foto sudah benar di repository tetapi halaman masih lama, pastikan commit terbaru selesai dideploy dan hasil build ikut diunggah, kemudian muat ulang penuh halaman. Build tidak memaksa tab yang masih memuat HTML lama untuk memperbarui dirinya sendiri.

## Tempat foto lainnya

| Berkas atau folder | Penggunaan |
| --- | --- |
| `assets/images/athletics/training-01.webp` sampai `training-03.webp` | Galeri aktivitas |
| `assets/images/athletics/sea-youth-2023.webp` | Dokumentasi pengalaman 2023 |
| `assets/images/athletics/asg-2024.webp` | Dokumentasi pengalaman 2024 |
| `assets/images/campus/` | Foto kampus dan organisasi; opsional |
| `assets/images/projects/` | Screenshot proyek; opsional |
| `assets/images/certificate-*.jpg` | Dokumen sertifikat |
| `assets/images/cv.jpg` | CV; dapat diganti PDF dengan path JSON yang sesuai |

Foto kampus dan screenshot yang belum tersedia tidak dibuat menjadi kotak kosong. Nama slot dapat dilihat pada array `gallery` dan `projects` di JSON. Tambahkan foto dengan nama tersebut, ubah caption agar sesuai, lalu jalankan build.

Untuk dokumentasi lain, tambahkan objek pada array `gallery`:

```json
{
  "image": "assets/images/campus/kegiatan-baru.webp",
  "title": "Nama kegiatan sebenarnya",
  "category": "Kampus"
}
```

## Menambah pengalaman

Di `assets/data/content.json`, tambahkan objek pada array `experiences`. Beri koma di antara objek, tanpa koma setelah objek terakhir:

```json
{
  "year": "2027",
  "category": "campus",
  "label": "Organisasi",
  "title": "Nama kegiatan sebenarnya",
  "description": "Peran dan kontribusi yang ingin diceritakan.",
  "photo": "assets/images/campus/kegiatan-baru.webp"
}
```

Tahun di atas hanya contoh. Kategori menerima `campus` atau `athletics`. Gunakan `"photo": ""` jika belum ada dokumentasi. Build mengurutkan perjalanan menurut tahun dan memperbarui jumlah, filter, serta pencarian. Hasil 14,44 m tetap ditulis sebagai keterangan SEA Youth 2023, tanpa menjadikannya klaim personal best.

## Menambah sertifikat

Masukkan gambar sertifikat ke `assets/images/`, lalu tambahkan objek pada array `certificates`:

```json
{
  "id": "sertifikat-baru",
  "title": "Judul sertifikat sebenarnya",
  "issuer": "Nama penerbit",
  "shortIssuer": "Nama penerbit singkat",
  "date": "2027-01-01",
  "dateLabel": "1 Januari 2027",
  "description": "Keterangan singkat sertifikat.",
  "image": "assets/images/certificate-baru.jpg",
  "verifyUrl": ""
}
```

Ganti contoh dengan data sebenarnya. ID harus unik, memakai huruf kecil, angka, dan tanda hubung. Isi `verifyUrl` dengan URL resmi jika tersedia. Setelah build, kartu, pratinjau dokumen, dan pencarian diperbarui. Jika gambar belum ada, kartu tidak ditampilkan dan build memberi catatan.

## Proyek dan kontak

Array `projects` menerima kategori `web` atau `mobile`. Proyek baru memerlukan `id` unik, `title`, `summary`, array `technologies`, serta `href` yang menunjuk halaman lokal yang ada atau URL web. Gunakan string kosong untuk `demo` dan `repository` yang belum tersedia. Isi `screenshots` dengan objek `image` dan `title`, atau array kosong.

Proyek tambahan mendapat kartu dan entri pencarian otomatis. Tiga proyek awal memiliki showcase HTML khusus; perubahan narasinya perlu diselaraskan pada halaman terkait. Jangan menghapus ID ketiganya tanpa menyesuaikan markup. Narasi tentang diri dan akademik masih diedit pada HTML.

Pada `siteConfig`, isi `email`, `cv`, dan `socials` sesuai kebutuhan. Tautan sosial memerlukan URL lengkap. LinkedIn yang masih berisi nama saja tidak ditampilkan; GitHub masih belum diisi. Penyusun pesan menyiapkan teks, membuka aplikasi email, atau menyalin pesan; tidak mengirim otomatis.

## Aturan build

Python 3.9 atau lebih baru, hanya standard library. Jalankan perintah yang sama setiap kali konten atau aset berubah:

```powershell
py tools/build-local.py
```

Build menghasilkan bagian HTML bertanda `V5:...:START/END`, `assets/js/data.js`, dan `assets/js/site.bundle.js`, lalu memperbarui versi URL aset. Penanda V5 sengaja dipertahankan agar data lama tetap kompatibel. Jangan mengedit hasil generate atau menghapus penandanya; edit JSON dan modul sumber.

Lihat `UPDATE-V6.md` untuk ringkasan perubahan dan `PENGUJIAN.md` untuk pemeriksaan paket. File ZIP tidak mengubah website publik sebelum diunggah ke repository dan dideploy.
