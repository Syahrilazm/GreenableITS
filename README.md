# EcoNusa Website

EcoNusa adalah template website statis open-source untuk informasi lingkungan, pengelolaan lingkungan, IPAL, teknologi hijau, energi terbarukan, konservasi air, dan pengelolaan sampah.

## Struktur Folder

```text
econusa-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── lib/
│   ├── eco-data.js
│   └── eco-utils.js
├── img/
│   ├── favicon.svg
│   ├── logo.svg
│   ├── hero-environment.svg
│   ├── ipal-diagram.svg
│   └── tech-green.svg
├── .nojekyll
├── LICENSE
└── README.md
```

## Cara Menjalankan di Komputer

Buka file `index.html` langsung di browser, atau jalankan server lokal sederhana:

```bash
python -m http.server 8080
```

Lalu buka:

```text
http://localhost:8080
```

## Cara Upload ke GitHub Pages

1. Buat repository baru, misalnya `econusa-website`.
2. Upload semua file dan folder dalam project ini.
3. Masuk ke `Settings` > `Pages`.
4. Pada `Build and deployment`, pilih `Deploy from a branch`.
5. Pilih branch `main` dan folder `/root`.
6. Klik `Save`.

URL akan berbentuk:

```text
https://username.github.io/econusa-website/
```

## Cara Mengedit Artikel

Edit file:

```text
lib/eco-data.js
```

Tambahkan objek baru ke array `articles`.

Contoh:

```js
{
  title: "Judul artikel baru",
  category: "IPAL",
  date: "2026-05-02",
  summary: "Ringkasan artikel.",
  link: "#ipal"
}
```

## Cara Mengganti Gambar

Ganti file di folder `img/` dengan nama file yang sama, atau ubah path gambar di `index.html`.

## Lisensi

MIT License. Bebas digunakan, dimodifikasi, dan dikembangkan.
