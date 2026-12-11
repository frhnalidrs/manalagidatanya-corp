# Manalagi Data — Modular Multi-Page Website

Website resmi jasa konsultasi data, keuangan, Business Intelligence, Machine Learning, dan AI RAG System (**Manalagi Data**) dengan tema gelap **Warm Obsidian** yang terinspirasi dari buah mangga Manalagi.

## Struktur Proyek Modular

```text
manalagi-data/
├── index.html          # Halaman 1: Beranda, Simulator Waktu Keluarga, & Filosofi Mangga Manalagi
├── layanan.html        # Halaman 2: Katalog 7 Layanan Data & AI (Bento Grid + Filter)
├── rag-lab.html        # Halaman 3: Laboratorium RAG System (Keyword Search vs Semantic Search)
├── harga.html          # Halaman 4: Harga 3 Segmen (UMKM, Individu, Korporasi) + Kalkulator
├── konsultasi.html     # Halaman 5: Konsultasi Usaha & Pratinjau Brief WhatsApp
├── css/
│   ├── theme.css       # Variabel warna (Design Tokens), tipografi, & utilitas global
│   └── components.css  # Navbar kapsul, kartu pebble organik, animasi scroll-reveal, & footer
├── js/
│   ├── config.js       # Pusat data (Nama brand, nomor WA, 7 layanan, skenario RAG, harga)
│   ├── core.js         # Logika bersama (Injeksi brand, menu aktif, mobile drawer, IntersectionObserver)
│   └── pages.js        # Logika interaktif spesifik per halaman
└── README.md
```

## Cara Menjalankan & Mengedit
1. Ekstrak folder `manalagi-data` ke komputer Anda.
2. Buka folder di **Visual Studio Code** (atau langsung klik ganda `index.html` di browser—tidak butuh build tools atau server rumit).
3. Untuk mengganti nomor WhatsApp, email, atau harga paket, cukup edit file `js/config.js` dan perubahan otomatis berlaku di seluruh 5 halaman.
