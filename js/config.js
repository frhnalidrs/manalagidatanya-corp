/* ==========================================================================
   MANALAGI DATA — CENTRAL DATA & CONFIGURATION (SINGLE SOURCE OF TRUTH)
   Ubah nama brand, nomor WhatsApp, daftar layanan, skenario RAG, atau harga di sini.
   ========================================================================== */

window.MANALAGI_CONFIG = {
  brandName: 'Manalagi Data',
  tagline: 'Teknologi Data & AI Semanis Mangga Manalagi — Mudah Dinikmati Semua Kalangan',
  whatsappNumber: '6281234567890', // Ganti dengan nomor WhatsApp Anda (format 62...)
  whatsappDisplay: '+62 812-3456-7890',
  email: 'halo@manalagidata.id',
  location: 'Bekasi & Jakarta, Indonesia (Melayani Seluruh Indonesia)',

  // 7 Layanan Utama Konsultasi Data & AI
  services: [
    {
      id: 'analisis-data',
      number: '01',
      category: 'analytics',
      categoryLabel: 'Analitik & BI',
      title: 'Analisis Data',
      tagline: 'Ubah catatan penjualan harian jadi keputusan bisnis yang tajam.',
      description:
        'Kami membedah data transaksi, arus kas, margin produk, hingga jam ramai pelanggan agar Anda tahu persis produk mana yang paling menguntungkan dan mana yang menggerus modal.',
      deliverables: [
        'Laporan kesehatan keuangan & profitabilitas produk',
        'Analisis pola belanja & retensi pelanggan',
        'Rekomendasi strategi stok dan promo bulanan'
      ],
      umkmExample: 'Toko kelontong & kafe menemukan 20% menu penyumbang 75% profit bersih.',
      spanClass: 'bento-span-7'
    },
    {
      id: 'pembersihan-data',
      number: '02',
      category: 'engineering',
      categoryLabel: 'Data Engineering',
      title: 'Pembersihan Data',
      tagline: 'Bebaskan pembukuan dari duplikasi, salah ketik, dan format berantakan.',
      description:
        'Data dari WhatsApp, buku kas, dan Excel sering kali tidak konsisten. Kami menstandarkan format tanggal, nama pelanggan, SKU barang, dan menghapus entri ganda secara otomatis.',
      deliverables: [
        'Audit anomali & penghapusan data duplikat',
        'Standardisasi format SKU, kontak, dan akuntansi',
        'Skrip pembersihan otomatis untuk input rutin'
      ],
      umkmExample: 'Merapikan 18.000 baris data pelanggan dari 4 cabang agar siap kirim promo.',
      spanClass: 'bento-span-5'
    },
    {
      id: 'transformasi-data',
      number: '03',
      category: 'engineering',
      categoryLabel: 'Data Engineering',
      title: 'Transformasi Data',
      tagline: 'Siapkan struktur data mentah menjadi model siap hitung & siap visualisasi.',
      description:
        'Mengubah tabel mentah yang tersebar menjadi skema analitik terstruktur (Star Schema / Data Mart) sehingga perhitungan omzet, HPP, dan laba rugi berjalan dalam hitungan detik.',
      deliverables: [
        'Pemodelan tabel transaksi, stok, dan biaya operasional',
        'Otomasi rumus perhitungan HPP & margin bersih',
        'Dokumentasi kamus data yang mudah dipahami tim'
      ],
      umkmExample: 'Rekap bulanan yang biasanya memakan waktu 3 hari selesai dalam 2 menit.',
      spanClass: 'bento-span-5'
    },
    {
      id: 'integrasi-etl',
      number: '04',
      category: 'engineering',
      categoryLabel: 'Data Engineering',
      title: 'Integrasi ETL',
      tagline: 'Satukan kasir POS, marketplace, dan Google Sheets dalam satu aliran.',
      description:
        'Extract, Transform, Load (ETL) otomatis yang menarik data penjualan dari berbagai platform (POS, Shopee/Tokopedia, WhatsApp, Excel) ke satu pusat penyimpanan terpadu.',
      deliverables: [
        'Konektor otomatis POS, Spreadsheet, & database',
        'Penjadwalan sinkronisasi harian/real-time',
        'Notifikasi otomatis jika terjadi kegagalan tarik data'
      ],
      umkmExample: 'Pemilik usaha memantau 3 toko online & 2 gerai fisik dalam satu layar.',
      spanClass: 'bento-span-7'
    },
    {
      id: 'machine-learning',
      number: '05',
      category: 'ai-ml',
      categoryLabel: 'AI & Machine Learning',
      title: 'Analisis Machine Learning',
      tagline: 'Prediksi permintaan stok dan cegah pelanggan berhenti belanja.',
      description:
        'Penerapan model prediktif yang praktis dan terukur: meramalkan kebutuhan bahan baku minggu depan, mengelompokkan tipe pelanggan, hingga mendeteksi pola penurunan penjualan.',
      deliverables: [
        'Forecasting (peramalan) penjualan & kebutuhan stok',
        'Segmentasi pelanggan otomatis (RFM & Clustering)',
        'Simulasi skenario harga dan diskon berbasis data'
      ],
      umkmExample: 'Mengurangi bahan baku terbuang hingga 32% pada usaha kuliner.',
      spanClass: 'bento-span-6'
    },
    {
      id: 'ai-rag-system',
      number: '06',
      category: 'ai-ml',
      categoryLabel: 'AI & Machine Learning',
      title: 'Integrasi AI & Pembuatan RAG System',
      tagline: 'Asisten AI cerdas yang menjawab berdasarkan SOP & dokumen usaha Anda.',
      description:
        'Membangun sistem Retrieval-Augmented Generation (RAG) sehingga AI menjawab pertanyaan tim atau pelanggan secara akurat dari katalog, PDF, dan SOP Anda—tersedia dalam paket Keyword Search (hemat) maupun Semantic Search (kontekstual).',
      deliverables: [
        'Pilihan arsitektur Keyword Search RAG atau Semantic Vector RAG',
        'Integrasi dokumen PDF, katalog produk, & catatan operasional',
        'Antarmuka tanya-jawab internal atau asisten layanan pelanggan'
      ],
      umkmExample: 'Admin baru langsung bisa menjawab ratusan spesifikasi produk dalam 3 detik.',
      spanClass: 'bento-span-6',
      hasLabLink: true
    },
    {
      id: 'business-intelligence',
      number: '07',
      category: 'analytics',
      categoryLabel: 'Analitik & BI',
      title: 'Business Intelligence (BI)',
      tagline: 'Dashboard interaktif real-time yang bisa dipantau dari HP di rumah.',
      description:
        'Merancang dasbor visual (Looker Studio, Power BI, Metabase, atau Web Dashboard) yang merangkum omzet, arus kas, dan stok kritis sehingga Anda bisa pulang lebih cepat bersama keluarga.',
      deliverables: [
        'Dashboard KPI interaktif (Omzet, Laba, Arus Kas, Stok)',
        'Akses mobile-friendly kapan saja tanpa buka laptop',
        'Pelatihan singkat 1-on-1 untuk pemilik & admin usaha'
      ],
      umkmExample: 'Cek performa harian usaha sambil makan malam bersama keluarga.',
      spanClass: 'bento-span-12'
    }
  ],

  // Skenario Interaktif untuk Halaman RAG Lab (Keyword vs Semantic)
  ragScenarios: [
    {
      id: 'stok-lebaran',
      label: 'Tanya Stok & Promo Musiman',
      userQuery: 'Barang apa saja yang sering habis duluan kalau menjelang hari raya dan alternatifnya apa?',
      keywordResult: {
        method: 'Keyword Search (BM25 / TF-IDF)',
        matchedTokens: ['"barang"', '"habis"', '"hari raya"'],
        latency: '18 ms',
        accuracyScore: '64%',
        answer:
          'Ditemukan 2 dokumen mengandung kata "hari raya": Jadwal Libur Toko 2026 & Daftar Parsel Lebaran. Tidak menemukan saran produk alternatif karena dokumen stok memakai istilah "stok menipis menjelang Idul Fitri".',
        verdict: 'Cepat & sangat murah, cocok jika staf mengetik kata kunci persis seperti di dokumen.'
      },
      semanticResult: {
        method: 'Semantic Search (Vector Embeddings + Rerank)',
        matchedConcepts: ['"lonjakan permintaan musiman"', '"Idul Fitri / Lebaran"', '"produk substitusi"'],
        latency: '145 ms',
        accuracyScore: '96%',
        answer:
          'Berdasarkan riwayat penjualan 2 tahun terakhir, Sirup Marjan Cocopandan, Kaleng Biskuit Assorted, dan Minyak Goreng 2L selalu habis H-10 Idul Fitri. Alternatif dengan margin serupa yang siap stok: Paket Sirup Lokal & Biskuit Kemasan Ekonomis.',
        verdict: 'Memahami maksud & sinonim bahasa manusia meski kata yang dipakai berbeda.'
      }
    },
    {
      id: 'sop-komplain',
      label: 'Penanganan Komplain Pelanggan',
      userQuery: 'Pelanggan marah karena paket penyok di kurir, bagaimana aturan ganti ruginya?',
      keywordResult: {
        method: 'Keyword Search (BM25 / TF-IDF)',
        matchedTokens: ['"paket"', '"kurir"'],
        latency: '14 ms',
        accuracyScore: '58%',
        answer:
          'Menampilkan 4 bagian tentang "Daftar Tarif Kurir". Pasal klaim kerusakan tidak muncul karena di SOP tertulis "Prosedur Retur Barang Rusak Selama Pengiriman".',
        verdict: 'Memerlukan kecocokan kata literal agar dokumen kebijakan terpanggil.'
      },
      semanticResult: {
        method: 'Semantic Search (Vector Embeddings + Rerank)',
        matchedConcepts: ['"retur barang rusak pengiriman"', '"kompensasi pelanggan"', '"bukti unboxing"'],
        latency: '152 ms',
        accuracyScore: '97%',
        answer:
          'Sesuai SOP Layanan Pelanggan Bab 4: (1) Minta foto/video unboxing maksimal 2x24 jam, (2) Kirim unit pengganti gratis tanpa menunggu klaim ekspedisi cair untuk pesanan di bawah Rp500.000, (3) Lampirkan voucher diskon 10% untuk pesanan berikutnya.',
        verdict: 'Langsung merangkum langkah tindakan dari pasal SOP yang relevan secara kontekstual.'
      }
    },
    {
      id: 'keuangan-hpp',
      label: 'Evaluasi Margin & Bahan Baku',
      userQuery: 'Kenapa keuntungan bulan lalu turun padahal pembeli makin ramai?',
      keywordResult: {
        method: 'Keyword Search (BM25 / TF-IDF)',
        matchedTokens: ['"keuntungan"', '"bulan lalu"'],
        latency: '21 ms',
        accuracyScore: '61%',
        answer:
          'Menemukan tabel "Rekap Keuntungan Bulan Lalu: Rp18.400.000". Tidak menghubungkan dengan tabel pembelian bahan baku karena istilahnya tercatat sebagai "Kenaikan HPP Kemasan & Gula".',
        verdict: 'Menampilkan angka mentah yang mengandung kata kunci, belum menghubungkan lintas catatan.'
      },
      semanticResult: {
        method: 'Semantic Search (Vector Embeddings + Rerank)',
        matchedConcepts: ['"penurunan margin bersih"', '"kenaikan HPP bahan baku"', '"biaya promo ongkir"'],
        latency: '168 ms',
        accuracyScore: '95%',
        answer:
          'Meski jumlah transaksi naik 22%, margin bersih turun 4,8% karena dua faktor utama: (1) Kenaikan harga gula aren & kemasan cup sebesar 14% sejak tanggal 12, dan (2) Subsidi gratis ongkir pada paket bundling yang menekan laba per pesanan.',
        verdict: 'Menghubungkan laporan penjualan & catatan belanja bahan baku menjadi jawaban sebab-akibat.'
      }
    }
  ],

  // Matriks Harga 3 Segmen (UMKM / MSMEs, Individu, Korporasi)
  pricingSegments: {
    umkm: {
      badge: 'Paling Populer • Misi Utama Kami',
      name: 'UMKM / MSMEs',
      subtitle: 'Harga bersahabat seperti mangga matang di kebun sendiri—dirancang agar UMKM cepat balik modal dan pemilik punya lebih banyak waktu untuk keluarga.',
      plans: [
        {
          tier: 'Paket Rintisan',
          price: 'Rp 750 rb',
          unit: '/ proyek',
          desc: 'Untuk merapikan catatan jualan harian & melihat produk paling untung.',
          features: [
            'Pembersihan & Transformasi Data (hingga 25.000 baris)',
            'Analisis Data Profitabilitas & Arus Kas',
            '1 Dashboard Business Intelligence (Looker Studio / Sheets)',
            'Sesi pendampingan & serah terima 60 menit'
          ],
          featured: false
        },
        {
          tier: 'Paket Tumbuh + AI',
          price: 'Rp 1,9 jt',
          unit: '/ proyek',
          desc: 'Otomasi aliran data toko + Asisten AI RAG untuk mempercepat kerja harian.',
          features: [
            'Integrasi ETL otomatis (POS / Marketplace / Sheets)',
            'Dashboard BI Multi-Halaman siap pantau dari HP',
            'RAG System (Keyword Search) untuk SOP & Katalog',
            'Garansi penyesuaian & dukungan teknis 30 hari'
          ],
          featured: true
        },
        {
          tier: 'Paket Autopilot Lengkap',
          price: 'Rp 3,5 jt',
          unit: '/ proyek',
          desc: 'Prediksi stok Machine Learning + RAG Semantic AI untuk skala multi-cabang.',
          features: [
            'Semua fitur Paket Tumbuh + Prediksi Stok ML',
            'RAG System (Semantic Vector Search) pemahaman konteks',
            'Segmentasi pelanggan otomatis untuk promo tepat sasaran',
            'Pendampingan prioritas 60 hari'
          ],
          featured: false
        }
      ],
      addonRates: {
        'analisis-data': 600000,
        'pembersihan-data': 450000,
        'transformasi-data': 550000,
        'integrasi-etl': 850000,
        'machine-learning': 1350000,
        'rag-keyword': 950000,
        'rag-semantic': 1850000,
        'business-intelligence': 750000
      }
    },
    individu: {
      badge: 'Untuk Perintis, Kreator & Peneliti',
      name: 'Individu',
      subtitle: 'Solusi ringkas dan ekonomis untuk freelancer, pemilik toko online perorangan, mahasiswa riset, maupun profesional.',
      plans: [
        {
          tier: 'Sesi Rapih Data',
          price: 'Rp 450 rb',
          unit: '/ proyek',
          desc: 'Pembersihan dataset dan analisis statistik deskriptif cepat.',
          features: [
            'Pembersihan Data & Transformasi Format',
            'Analisis Data & Visualisasi Grafik Utama',
            'File bersih (.xlsx / .csv) + ringkasan temuan'
          ],
          featured: false
        },
        {
          tier: 'Asisten Riset & ML',
          price: 'Rp 1,1 jt',
          unit: '/ proyek',
          desc: 'Pemodelan Machine Learning atau asisten dokumen pribadi.',
          features: [
            'Model Prediktif / Klasifikasi Machine Learning',
            'Atau RAG System (Keyword Search) untuk catatan pribadi',
            'Penjelasan alur kerja & kode yang mudah dipelajari'
          ],
          featured: true
        },
        {
          tier: 'Personal AI & BI',
          price: 'Rp 1,8 jt',
          unit: '/ proyek',
          desc: 'Kombinasi dashboard personal & RAG Semantic Search.',
          features: [
            'Dashboard BI Interaktif Personal',
            'RAG System (Semantic Search) berbasis dokumen PDF',
            'Konsultasi 1-on-1 selama 2 minggu'
          ],
          featured: false
        }
      ],
      addonRates: {
        'analisis-data': 400000,
        'pembersihan-data': 300000,
        'transformasi-data': 350000,
        'integrasi-etl': 600000,
        'machine-learning': 900000,
        'rag-keyword': 650000,
        'rag-semantic': 1250000,
        'business-intelligence': 500000
      }
    },
    korporasi: {
      badge: 'Skala Enterprise & Multi-Departemen',
      name: 'Korporasi',
      subtitle: 'Arsitektur pipeline data terukur, tata kelola keamanan, SLA khusus, dan integrasi AI skala perusahaan.',
      plans: [
        {
          tier: 'Departmental BI & ETL',
          price: 'Rp 6,5 jt',
          unit: '/ proyek',
          desc: 'Konsolidasi data lintas divisi dan dasbor eksekutif otomatis.',
          features: [
            'Integrasi ETL Multi-Sumber (SQL, ERP, API, Cloud)',
            'Data Warehouse / Data Mart terstruktur',
            'Dashboard BI Eksekutif dengan kontrol akses peran'
          ],
          featured: false
        },
        {
          tier: 'Enterprise RAG & AI',
          price: 'Rp 12,5 jt',
          unit: '/ proyek',
          desc: 'Sistem pengetahuan internal berbasis Semantic Vector RAG.',
          features: [
            'RAG System (Semantic Search + Hybrid Reranking)',
            'Indeksasi ribuan dokumen SOP, kontrak, & kebijakan',
            'Integrasi API internal & pelatihan tim teknis'
          ],
          featured: true
        },
        {
          tier: 'Full Data & ML Suite',
          price: 'Rp 22 jt',
          unit: '/ proyek',
          desc: 'Transformasi ujung-ke-ujung dari pipeline data hingga ML produksi.',
          features: [
            'End-to-End ETL, Data Cleaning & Predictive ML',
            'Hybrid Semantic RAG + Executive BI Command Center',
            'SLA dukungan & pemeliharaan berkala 90 hari'
          ],
          featured: false
        }
      ],
      addonRates: {
        'analisis-data': 2200000,
        'pembersihan-data': 1800000,
        'transformasi-data': 2500000,
        'integrasi-etl': 3800000,
        'machine-learning': 5500000,
        'rag-keyword': 3500000,
        'rag-semantic': 6800000,
        'business-intelligence': 3200000
      }
    }
  }
};
