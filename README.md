# CODE × TRACK V5 — Personal Portfolio

Portofolio Abdilah Panca Wiradhika, berbasis source repository Portofolio yang dilampirkan. Identitas warna hitam dan acid lime serta motion V4 dipertahankan. V5 menampilkan portrait besar, galeri aktivitas, dokumentasi kecil pada timeline, dan pengelolaan konten terpusat.

## Preview dan pemakaian

Ekstrak seluruh ZIP. Buka folder berisi `index.html` di VS Code. Untuk preview yang disarankan (Windows):

```powershell
py -m http.server 8000
```

Buka http://localhost:8000/. Di macOS/Linux gunakan `python3 -m http.server 8000`. File HTML dan bundle JavaScript juga disiapkan untuk preview lokal tanpa framework, tetapi beberapa kemampuan browser seperti clipboard mungkin dibatasi pada file lokal. Tidak perlu npm, CDN, backend, atau build untuk menjalankan paket yang sudah jadi.

Di hero, tombol Foto: ON/OFF menampilkan atau menyembunyikan portrait. Track dan Code mengganti animasi Canvas. Sistem menghormati pengaturan reduced motion pada OS dan tombol Motion aktif/dikurangi. Foto dokumentasi dapat dibuka dalam dialog, dinavigasi dengan tombol, tombol panah, serta geser pada layar sentuh. Escape menutup dialog. Foto asli tidak diubah.

## Cara memperbarui konten

Sumber utama: `assets/data/content.json`. Edit di VS Code, lalu jalankan perintah ini setiap selesai mengubah data, menambah gambar, atau mengubah modul JS:

```powershell
py tools/build-local.py
```

Pada macOS/Linux gunakan `python3 tools/build-local.py`. Python 3.9+ diperlukan untuk build lokal; tidak membutuhkan paket eksternal. Script memanggil `tools/build-content.py` untuk menghasilkan bagian HTML statis dan `assets/js/data.js`, lalu membundel modul ke `assets/js/site.bundle.js`. Jangan edit data.js, site.bundle.js, atau isi antara komentar `V5:...:START/END` secara manual karena build berikutnya akan menimpanya. Jangan hapus komentar penanda. Konten profil, galeri, timeline, dan sertifikat tetap tersedia dalam HTML hasil build meskipun JS mati.

## Penempatan foto

Enam foto dari ZIP sudah dipakai: satu portrait, tiga foto aksi, dua dokumentasi kompetisi. Seluruh file asli dipertahankan tanpa pengubahan piksel. Tiga sertifikat dan CV yang sudah ada juga dipertahankan.

| Folder/file | Status / penggunaan |
|---|---|
| `assets/images/profile/profile.webp` | Hero dan avatar kontak |
| `assets/images/athletics/training-01.webp` s.d. `training-03.webp` | Galeri aktivitas pada Tentang |
| `assets/images/athletics/sea-youth-2023.webp` | Thumbnail timeline 2023 |
| `assets/images/athletics/asg-2024.webp` | Thumbnail timeline 2024 |
| `assets/images/campus/campus-01.webp`, `campus-02.webp` | Slot galeri kampus; opsional |
| `assets/images/campus/generator-2026.webp`, `forsa-2026.webp` | Slot dokumentasi organisasi; opsional |
| `assets/images/projects/inventa-01.webp` s.d. `inventa-03.webp` | Slot screenshot Inventa; opsional |
| `assets/images/projects/libconnect-01.webp` s.d. `libconnect-03.webp` | Slot screenshot LibConnect; opsional |
| `assets/images/projects/atletik-tracker-01.webp` s.d. `atletik-tracker-03.webp` | Slot screenshot Atletik Tracker Pro; opsional |
| `assets/images/cv.jpg` | Tautan Lihat CV di kontak |

Untuk slot opsional di atas, cukup masukkan foto asli dengan nama yang sama, lalu jalankan build. Foto akan muncul saat berkas ada; tidak ada kotak kosong saat belum tersedia. Ganti caption di JSON agar sesuai isi foto. Screenshot baru ditambahkan sebagai galeri asli, bukan diberi label ilustrasi; ilustrasi lama tetap dipertahankan. Untuk dokumentasi lain, tambahkan objek baru di array `gallery`:

```json
{
  "image": "assets/images/campus/kegiatan-baru.webp",
  "title": "Judul dokumentasi yang sesuai",
  "category": "Kampus"
}
```

Gunakan nama file huruf kecil, tanpa spasi. Format foto WebP/JPG/PNG. Jangan mengunggah screenshot berisi data pribadi orang lain. Untuk sertifikat, jaga keterbacaan teks.

## Menambah pengalaman

Di `content.json`, cari array `experiences`. Tambahkan objek (letakkan koma di antara objek, bukan setelah objek terakhir):

```json
{
  "year": "2027",
  "category": "campus",
  "label": "Organisasi",
  "title": "Nama kegiatan nyata",
  "description": "Peran dan kontribusi sesuai pengalaman sebenarnya.",
  "photo": "assets/images/campus/kegiatan-baru.webp"
}
```

Gunakan `athletics` untuk kompetisi/olahraga, `campus` untuk pendidikan/organisasi/kegiatan kampus. Isi `photo` dengan string kosong jika belum ada. Tahun hanya contoh. Entri diurutkan menurut tahun, jumlah dan filter diperbarui otomatis, serta judul ditambahkan ke pencarian Ctrl+K. Angka 14,44 m tetap merupakan konteks SEA Youth 2023, bukan rekor terkini atau personal best.

## Menambah sertifikat

Masukkan gambar dokumen ke `assets/images/`, misalnya `certificate-baru.jpg`. Pada array `certificates`, tambahkan objek:

```json
{
  "id": "sertifikat-baru",
  "title": "Judul sertifikat sebenarnya",
  "issuer": "Nama penerbit",
  "shortIssuer": "Nama penerbit singkat",
  "date": "2027-01-01",
  "dateLabel": "1 Januari 2027",
  "description": "Konteks sertifikat sebenarnya.",
  "image": "assets/images/certificate-baru.jpg",
  "verifyUrl": ""
}
```

ID harus unik (huruf kecil, angka, tanda hubung). Gunakan tanggal sebenarnya. Isi URL verifikasi resmi apabila tersedia. Build akan membuat kartu, metadata lightbox, galeri, serta entri pencarian. Jika file dokumen belum ada, kartu tidak dibuat dan build memberi catatan. Tidak perlu mengedit HTML kartu secara manual.

## Menambah proyek

Array `projects` berisi data pencarian, kategori, URL, dan screenshot. Tiga proyek awal menggunakan showcase khusus yang tetap dipertahankan di HTML. Untuk menambah proyek keempat atau berikutnya, isi objek seperti contoh ini (ganti URL dan semua data contoh):

```json
{
  "id": "proyek-baru",
  "title": "Nama proyek baru",
  "category": "web",
  "summary": "Deskripsi sesuai karya sebenarnya.",
  "technologies": ["HTML", "CSS", "JavaScript"],
  "href": "https://example.com/",
  "demo": "",
  "repository": "",
  "screenshots": []
}
```

Kategori `web` atau `mobile`. `href` wajib merupakan halaman yang ada atau URL web nyata. Kartu generik baru otomatis dibuat di beranda, katalog dan Ctrl+K. Jika membutuhkan halaman detail khusus, buat HTML tersendiri dan masukkan path ke `href`. Tambahkan screenshot sebagai objek `{"image": "assets/images/projects/proyek-baru-01.webp", "title": "Tampilan aplikasi"}` dalam `screenshots`. Untuk tiga proyek awal, judul/deskripsi showcase dan halaman detail tetap merupakan HTML khusus; perubahan narasinya perlu diselaraskan manual. Jangan hapus ID tiga proyek awal tanpa mengubah markup terkait. Informasi akademik dan narasi About masih ditulis di HTML. Sistem terpusat ini bukan CMS dengan editor visual atau database.

## Kontak, foto profil, dan CV

Pada `siteConfig` di JSON: `photo` menunjuk file portrait; `email` untuk tautan mailto di penyusun pesan; `cv` menerima file gambar atau PDF yang benar-benar ada; `socials` menerima URL lengkap `https://...`. Instagram sudah memakai URL berdasarkan handle yang kamu isi. LinkedIn masih berupa nama (bukan URL), sehingga tidak ditampilkan; GitHub masih kosong. Ganti dengan tautan profilmu sendiri. CV gambar kini dibuka di tab baru dengan tombol Lihat CV. Periksa data pribadi dalam CV sebelum dipublikasikan. Pesan tetap disusun/disalin di browser; bukan pengiriman otomatis.

## Deployment ke repository yang sudah ada

Repository: `https://github.com/apw0x-labs/Portofolio`  
Alamat Pages: `https://apw0x-labs.github.io/Portofolio/`

Tidak perlu membuat repository baru atau mengubah alamat website. Backup perubahan yang belum di-commit. Di folder repository lokal yang benar, salin **isi** folder V5 (bukan file ZIP atau folder pembungkusnya) ke root repository, timpa file versi lama, tetapi jangan hapus folder `.git`. Pastikan `index.html`, `.nojekyll`, `assets/`, `tools/`, dan seluruh HTML berada di root. Jika menggunakan browser GitHub, unggah seluruh file/folder yang berubah dan commit di main; hindari struktur folder ganda.

Cara terminal jika sudah memiliki repository lokal:

```powershell
git status
git remote -v
py tools/build-local.py
git add .
git commit -m "Upgrade CODE TRACK V5 - personal portfolio"
git push origin main
```

Jika belum memiliki clone lokal, jalankan `git clone https://github.com/apw0x-labs/Portofolio.git`, kemudian salin isi paket ke folder clone dan jalankan perintah di atas. Pastikan remote mengarah ke repository milikmu dan branch yang dipakai memang `main`. Jika ada konflik atau perubahan remote, selaraskan terlebih dahulu; jangan menggunakan force push. Aktifkan/pastikan Settings → Pages → Deploy from a branch → main → /(root). Periksa Actions, buka Pages saat deployment selesai, lalu Ctrl+F5 agar cache tidak menampilkan V4. V5 menambahkan query versi pada bundle/CSS personal untuk membantu mencegah cache lama.

Update berikutnya: edit JSON, tambahkan foto, jalankan build, uji di localhost, commit dan push ke repository yang sama. GitHub Pages menggunakan file HTML/CSS/JS yang sudah dihasilkan, bukan menjalankan script Python saat deployment.

## Catatan pengujian dan keterbatasan

Lihat `PENGUJIAN.md`. Dokumen versi lama disimpan dalam `docs/`. Tidak ada perubahan langsung ke repository atau deployment live oleh pembuat paket. Pemeriksaan browser di lingkungan ini memakai HTML/CSS/JS asli dengan aset lokal disisipkan secara offline karena navigasi localhost/HTTP diblokir. Uji alamat publik setelah mengunggahnya.
