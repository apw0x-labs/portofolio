# Pembaruan CODE × TRACK V6

## Perubahan utama

- Komposisi baru dengan warna hitam dan lime yang sudah dipilih.
- Foto profil memakai WebP transparan yang dilampirkan. Wajah dan isi foto tidak digambar ulang.
- Penyajian portrait diperbarui agar transparansinya menyatu dengan halaman.
- Tampilan karya, dokumentasi, dan interaksi diperbarui, dengan dukungan layar kecil serta reduced motion.
- Data pengalaman, sertifikat, aktivitas, CV, dan tiga proyek awal tetap digunakan. Hasil SEA Youth 2023 tetap menjadi keterangan singkat.

## Perbaikan masalah foto lama

V5 memberi bingkai portrait latar gelap, garis, dan bayangan kotak melalui CSS. Transparansi gambar saja tidak menghilangkan dekorasi tersebut. V6 menyesuaikan penyajian portrait dan memakai file transparan terbaru yang diberikan.

V6 juga memakai versi URL berdasarkan hash isi aset. Mengganti `profile.webp` lalu menjalankan build menghasilkan URL baru tanpa perlu mengganti nama berkas. URL stylesheet dan bundle mengikuti isi berkas hasil build.

Jangan menambahkan `?v=...` ke path di `content.json`. Path sumber tetap seperti `assets/images/profile/profile.webp`; query versi ditambahkan pada keluaran build saja.

## Cara memasang

1. Sinkronkan clone dengan GitHub sebelum menyalin paket. Simpan perubahan lokal ke commit, lalu jalankan `git pull --rebase origin main` pada working tree yang bersih.
2. Salin **isi** folder paket ke root repository, timpa file yang sama, dan pertahankan `.git`.
3. Paket sudah dibuild. Jika mengubah data atau aset lagi, jalankan `py tools/build-local.py`.
4. Commit dan push ke branch GitHub Pages. Tunggu deployment selesai, lalu buka website.

Tidak perlu menghapus repository, membuat alamat website baru, atau force push. Panduan lengkap foto, pengalaman, sertifikat, dan deployment tersedia di `README.md`.
