# Wallpaper Kalender

Kalender bulanan dengan 12 tema warna, tipografi besar, dan bayangan diagonal. Buka langsung di browser untuk menjelajahi bulan atau ekspor satu tahun kalender menjadi 12 wallpaper PNG.

![Pratinjau Januari 2027 dengan latar merah dan lengkungan perak](docs/preview.png)

## Buka di browser

Unduh atau kloning repositori, lalu buka `wallpaper.html` di browser. Semua gaya dan logika kalender tersedia dalam satu berkas. Pratinjau bisa digunakan secara offline tanpa instalasi atau server lokal.

Tampilan awal adalah **Januari 2027**. Bulan berubah secara manual dan tidak mengikuti tanggal perangkat.

| Tombol | Fungsi |
| --- | --- |
| ← | Bulan sebelumnya |
| → | Bulan berikutnya |

Navigasi melewati batas tahun. Misalnya, tekan → dari Desember 2027 untuk membuka Januari 2028. Muat ulang halaman untuk kembali ke bulan awal.

Untuk memilih bulan awal, tambahkan parameter di akhir alamat berkas, misalnya `wallpaper.html?year=2028&month=2` untuk Februari 2028. Gunakan angka 1–12 untuk bulan.

## Ekspor PNG

Ekspor menggunakan Node.js, pnpm, dan Chromium dari Playwright. Proyek ini diuji dengan Node.js 22.23.4 dan pnpm 12.31.0.

Jalankan sekali dari direktori proyek untuk memasang dependensi dan browser.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
```

Untuk membuat semua wallpaper, jalankan perintah berikut.

```sh
pnpm run generate
```

Generator menyimpan 12 gambar **2560 × 1664 piksel** di folder `output/`, dari `1.png` untuk Januari hingga `12.png` untuk Desember. Ekspor ulang menimpa gambar dengan nama yang sama. Git mengabaikan folder ini.

## Kustomisasi

| Pengaturan | Lokasi |
| --- | --- |
| Tahun ekspor | Ubah `YEAR` di `generate.mjs`. Nilai awalnya 2027. |
| Ukuran PNG | Ubah `width` dan `height` pada `viewport` di `generate.mjs`. |
| Warna bulanan | Ubah pasangan warna bayangan dan cahaya di `THEMES` dalam `wallpaper.html`. |

Pilihan bulan di browser hanya berlaku untuk pratinjau. Generator selalu mengekspor semua bulan pada tahun yang ditentukan oleh `YEAR`.
