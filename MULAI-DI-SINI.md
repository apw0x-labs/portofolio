# Pakai CODE × TRACK V6

Paket sudah lengkap dan sudah dibuild. Foto profil transparan sudah terpasang; file foto dan wajahnya tetap asli.

## Memperbarui website sekarang

1. Ekstrak ZIP ini.
2. Buka folder repository **Portofolio** yang sudah kamu pakai. Simpan perubahan lokal, lalu sinkronkan dengan GitHub agar tidak bentrok dengan edit dari browser.
3. Salin **semua isi folder Portofolio-V6** ke root repository, lalu timpa file yang sama. `index.html` dan `assets` harus langsung ada di root. Pertahankan folder `.git` milik clone.
4. Commit dan push. Tidak perlu menjalankan Python lagi jika belum mengubah paket ini.
5. Tunggu deployment di tab **Actions** selesai. Pengaturan Pages untuk paket statis ini: **Deploy from a branch**, branch **main**, folder **/(root)**.
6. Buka website dan muat ulang penuh (`Ctrl + Shift + R`).

Tidak perlu menghapus repository atau membuat alamat baru. Perintah Git lengkap dan penanganan push yang tertinggal ada di `README.md`.

## Kalau nanti mengganti foto atau konten

- Foto profil: `assets/images/profile/profile.webp`.
- Data pengalaman dan sertifikat: `assets/data/content.json`.
- Foto aktivitas: `assets/images/athletics/`.
- Foto kampus: `assets/images/campus/`.
- Screenshot aplikasi: `assets/images/projects/`.

Setelah mengubahnya, jalankan di folder proyek:

```powershell
py tools/build-local.py
```

Lalu commit dan push semua file yang berubah. Build memperbarui versi gambar, CSS, dan JavaScript berdasarkan isi file. **Jangan menambahkan `?v=2` ke path foto di JSON.**

Contoh menambah pengalaman dan sertifikat tersedia di `README.md`. Hasil lompatan SEA Youth 2023 tetap berupa keterangan kecil di timeline.

## Interaksi

- **Track / Code:** mengganti suasana animasi hero.
- **Foto:** menampilkan atau menyembunyikan foto profil.
- **Motion:** mengurangi atau mengaktifkan gerakan, mengikuti preferensi aksesibilitas perangkat.
- **Galeri:** geser foto, pilih untuk memperbesar, lalu gunakan Sebelumnya/Berikutnya atau tombol panah keyboard.
- **Cari / Ctrl+K:** lompat ke proyek dan bagian website.
- **Katalog, perjalanan, akademik:** filter konten yang ingin dilihat.

Website publik berubah setelah paket diunggah dan deployment selesai.

Referensi Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
