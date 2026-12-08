# Pemeriksaan CODE × TRACK V4

## Lingkungan dan batas

Chromium headless, dengan HTML, CSS, script bundle dan gambar lokal yang disisipkan ke pratinjau offline (Playwright set_content). Navigasi langsung file:// dan URL test/lokal diblokir oleh lingkungan, sehingga keduanya tidak diverifikasi end-to-end. Source bundle dirancang untuk preview file lokal, tanpa impor modul runtime. Pengujian bukan deployment nyata GitHub Pages. Safari/Firefox, ponsel fisik, Lighthouse, FPS terukur, clipboard sistem dan pemuatan sertifikat melalui URL nyata tidak diuji ulang pada V4.

## Hasil aktual

- Syntax script bundle: Node `--check` lulus.
- Canvas hero Track aktif; dua snapshot bitmap yang terpisah 350–500 ms berbeda.
- Tombol Code mengganti mode dan status pressed. Rekaman GIF berisi 30 frame browser dari mode Track dan Code.
- Tombol reduced motion menghentikan perubahan frame; setelah diaktifkan ulang frame kembali berubah. Preferensi reduced motion sistem membekukan Canvas dan menonaktifkan kontrol manual.
- Saat JS tidak dijalankan, artwork SVG fallback terlihat dan animasi CSS dash-flow terkonfigurasi.
- Timeline: filter Semua/Atletik/Kampus menghasilkan 4/2/2 entri. Kartu angka besar dihapus; 14,44 m muncul sekali dalam teks timeline 2023.
- Filter semester Lainnya dan pencarian Ctrl+K Atletik Tracker Pro berfungsi. Escape menutup command palette.
- Katalog: filter Web menghasilkan dua karya, pencarian tracker menghasilkan satu, query tidak cocok menghasilkan nol, reset mengembalikan tiga.
- Beranda, katalog, detail Inventa dan detail LibConnect: masing-masing 5 ukuran (360, 390, 768, 1024, 1440 px) × dua tema = 40 konfigurasi; tidak ada overflow horizontal terukur. Tampilan desktop hero, Code, timeline dan mobile dirender untuk tinjauan.
- Tidak ada pageerror pada pengujian tersebut. Simulasi navigasi di lingkungan offline tidak mewakili HTTP sesungguhnya. Halaman 404 lama dipertahankan tanpa perubahan runtime.

## Tes yang disarankan setelah ekstraksi

Buka index.html, coba visual Track dan Code, arahkan pointer/tap, gulir ke bawah dan kembali, coba navigasi bab, filter, tema dan dialog, serta refresh. Uji ulang melalui server HTTP atau GitHub Pages, khususnya tombol Salin pesan, sertifikat, dan tautan eksternal. Jika mengedit data.js atau modul lain, regenerasi site.bundle.js dahulu.
