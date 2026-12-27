window.PORTAL_DATA.modules.pti = [
  {
    id: "home",
    isOverview: true,
    code: "Peta UAS",
    lec: "Lec 1–14",
    title: "Peta Konsep & Cheat Sheet UAS PTI",
    color: "linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)",
    summary: "Ringkasan cepat hubungan seluruh sistem informasi (TPS, ERP, CRM, SCM, MIS, DSS, BI), strategi menjawab soal Pilihan Ganda dan Essay Problem Solving, serta tautan ke Lab Arsitektur PTI interaktif.",
    keywords: "uas cheat sheet tps erp crm scm mis dss bi peta sistem lab pti",
    sections: [
      {
        heading: "Peta Cepat Hubungan Antar-Sistem Bisnis & Lab",
        type: "table",
        headers: ["Sistem / Modul", "Fokus Utama", "Pengguna Utama", "Contoh Output"],
        rows: [
          ["Lab PTI", "Praktik pemetaan sistem, Cloud & BI", "Seluruh mahasiswa TI", "Skor kasus sistem, Shared Responsibility, 4 analitik"],
          ["TPS", "Mencatat transaksi rutin harian (real-time / batch)", "Staf operasional", "Struk kasir, slip gaji, faktur"],
          ["ERP", "Integrasi proses & database lintas divisi", "Seluruh organisasi", "Sinkronisasi stok, keuangan, HR"],
          ["CRM", "Mengelola hubungan & interaksi pelanggan", "Marketing, Sales, CS", "Riwayat beli, tiket komplain"],
          ["SCM", "Aliran bahan baku hingga barang ke konsumen", "Logistik & Pengadaan", "Jadwal kirim, stok pemasok"],
          ["MIS", "Laporan rutin & terstruktur dari data internal", "Manajer menengah", "Scheduled, Demand, Exception, Drill-down"],
          ["DSS", "Analisis & simulasi keputusan semi/tidak terstruktur", "Manajer taktis & strategis", "Simulasi what-if, optimasi rute"],
          ["BI", "Ubah data historis & real-time jadi insight visual", "Eksekutif & Analis", "Dashboard KPI, 4 tipe analitik"]
        ],
        detail: "Dalam organisasi modern, sistem-sistem ini bekerja berjenjang dari bawah ke atas: TPS menangkap data mentah transaksi, ERP menyatukannya lintas divisi, MIS menghasilkan laporan rutin, sementara DSS dan BI membantu pimpinan mengambil keputusan strategis.",
        detailPoints: [
          "Data operasional di TPS (OLTP) diekstrak melalui proses ETL menuju Data Warehouse untuk keperluan analitik (OLAP) di BI.",
          "CRM berorientasi ke sisi hilir (pelanggan), sedangkan SCM berorientasi ke sisi hulu hingga pengiriman (pemasok dan logistik)."
        ]
      },
      {
        heading: "Strategi Menjawab Soal Essay (Problem Solving)",
        type: "cards",
        items: [
          { title: "1. Identifikasi Masalah", body: "Tunjuk akar masalah memakai istilah kuliah (mis. data tidak accurate/timely, silo antar-divisi, skalabilitas kurang)." },
          { title: "2. Pilih Teknologi Tepat", body: "Cocokkan masalah dengan sistem spesifik (ERP untuk integrasi, Exception Report untuk alarm cacat, Hybrid Cloud untuk data sensitif + promo)." },
          { title: "3. Jelaskan Dampak & Risiko", body: "Tutup jawaban dengan manfaat bisnis (efisiensi, keunggulan kompetitif Porter) dan mitigasi risiko (keamanan, pelatihan user)." }
        ],
        detail: "Dosen PTI menilai ketepatan pemetaan antara gejala masalah bisnis dengan konsep/teknologi yang tepat, bukan sekadar definisi hafalan."
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "lab-pti",
    isLab: true,
    code: "Lab PTI",
    lec: "Praktik Interaktif",
    title: "Lab Arsitektur Sistem Bisnis, Cloud & BI Analytics",
    color: "linear-gradient(135deg, #1d4ed8 0%, #0ea5e9 100%)",
    summary: "Simulasi interaktif untuk memetakan kasus bisnis ke sistem informasi & strategi Porter, merancang arsitektur Cloud beserta matriks Shared Responsibility, dan melatih alur ETL serta 4 tipe analitik BI.",
    keywords: "lab pti interaktif tps erp crm mis dss bi porter cloud iaas paas saas hybrid shared responsibility etl",
    sections: [
      {
        heading: "Studio Interaktif Arsitektur PTI",
        type: "lab",
        labId: "pti-studio",
        detail: "Gunakan ketiga tab untuk menguji pemahaman studi kasus mirip soal essay UAS: mulai dari pemetaan TPS–BI, rekomendasi Cloud NIST, hingga klasifikasi analitik Descriptive sampai Prescriptive."
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "m01",
    code: "Modul 01",
    lec: "Lec 1–2",
    title: "Overview of Information Systems (IS)",
    color: "linear-gradient(135deg, #1d4ed8 0%, #0284c7 100%)",
    summary: "Transformasi data menjadi informasi dan pengetahuan, karakteristik informasi bernilai, 6 komponen CBIS, dan strategi keunggulan kompetitif Porter.",
    keywords: "data information knowledge feedback accuracy cbis hardware software database network people procedures porter cost leadership differentiation focus",
    sources: [
      { id: "pti-lec1-2", location: "Slide IS Overview", snippet: "Sistem informasi mengolah data menjadi informasi dan pengetahuan dengan mekanisme feedback, 6 komponen CBIS, serta 3 strategi kompetitif Porter." }
    ],
    sections: [
      {
        heading: "Alur Data → Information → Knowledge & Feedback",
        type: "flow",
        steps: [
          { title: "1. Data (Input)", body: "Fakta mentah tanpa konteks.", pill: "80, 90, 75, 85" },
          { title: "2. Processing", body: "Hitung, sortir, organisir data.", pill: "Hitung rata-rata" },
          { title: "3. Information", body: "Data bermakna & terstruktur.", pill: "Rata-rata = 82,5" },
          { title: "4. Knowledge", body: "Penilaian untuk bertindak.", pill: "Pertahankan metode" }
        ],
        note: "Feedback mengevaluasi output untuk memperbaiki input atau proses agar kinerja sistem terus meningkat.",
        detail: "Sistem informasi adalah sekumpulan komponen yang saling terkait untuk mengumpulkan (input), memanipulasi (processing), menyimpan, menyebarkan data/informasi (output), dan menyediakan mekanisme umpan balik (feedback) demi mencapai tujuan organisasi.",
        detailPoints: [
          "Data mentah tidak punya makna keputusan sampai diolah dengan aturan dan konteks tertentu.",
          "Knowledge adalah pemahaman tentang aturan, pola, dan hubungan dari informasi yang dipakai untuk memilih tindakan terbaik.",
          "Tanpa feedback, kesalahan pada input atau proses akan terus berulang tanpa koreksi."
        ],
        analogy: {
          title: "Koki & Pencicip Masakan",
          body: "Bahan mentah (garam, sayur, bawang) adalah Data; proses memasak adalah Processing; hidangan jadi adalah Information; keputusan menambah resep andalan adalah Knowledge; sedangkan koreksi dari pencicip rasa adalah Feedback."
        },
        workedExample: {
          title: "Merancang Transformasi Data → Keputusan di Minimarket",
          problem: "Minimarket memiliki catatan struk harian berupa angka acak kode barang dan jumlah terjual. Bagaimana mengubahnya menjadi keputusan stok?",
          steps: [
            { label: "Tangkap Data Mentah", body: "Barcode scanner membaca SKU 899123 dan qty=2 saat pelanggan membayar di kasir." },
            { label: "Processing", body: "Sistem menjumlahkan seluruh transaksi hari itu per kategori barang dan membandingkannya dengan stok gudang." },
            { label: "Hasilkan Information", body: "Muncul ringkasan: 'Susu UHT terjual 48 kotak, sisa stok 6 kotak (cukup < 1 hari)'." },
            { label: "Knowledge & Feedback", body: "Manajer memesan ulang 60 kotak (Knowledge) lalu mengevaluasi minggu depan apakah stok aman tanpa kedaluwarsa (Feedback)." }
          ],
          answer: "Nilai sistem informasi muncul ketika data transaksi otomatis berubah menjadi keputusan pengadaan yang tepat waktu dan terukur."
        }
      },
      {
        heading: "Karakteristik Informasi Bernilai (Valuable Information)",
        type: "chips",
        chips: [
          ["Accurate", "bebas dari kesalahan"],
          ["Complete", "memuat semua fakta penting"],
          ["Timely", "tersedia tepat waktu saat dibutuhkan"],
          ["Relevant", "sesuai kebutuhan pengambil keputusan"],
          ["Reliable & Verifiable", "dapat dipercaya & diverifikasi"],
          ["Accessible & Secure", "mudah diakses pihak berwenang, aman dari penyalahgunaan"]
        ],
        detail: "Nilai informasi sangat bergantung pada seberapa besar informasi tersebut membantu pengambil keputusan mencapai target. Informasi yang sangat akurat tetapi terlambat datang (tidak timely) kehilangan nilainya untuk keputusan mendesak.",
        pitfalls: [
          { wrong: "Menganggap informasi akurat selalu otomatis bernilai tinggi.", why: "Laporan akurat tetapi datang seminggu setelah tenggat keputusan tetap gagal mencegah kerugian.", fix: "Selalu uji gabungan karakteristik utama: Accurate, Complete, Relevant, dan Timely." }
        ]
      },
      {
        heading: "6 Komponen CBIS (Computer-Based Information System)",
        type: "cards",
        items: [
          { title: "💻 Hardware", body: "Perangkat fisik input, proses, simpan, dan output (PC, server, scanner)." },
          { title: "🧩 Software", body: "Program komputer pengolah data (OS, aplikasi kasir, ERP)." },
          { title: "🗄️ Database", body: "Kumpulan fakta dan informasi terorganisir agar cepat dicari & diolah." },
          { title: "🌐 Networks", body: "Internet (publik), Intranet (internal perusahaan), Extranet (mitra terbatas)." },
          { title: "👥 People ⭐", body: "Komponen terpenting: user, analis sistem, developer, manajer.", highlight: true },
          { title: "📋 Procedures", body: "Strategi, kebijakan, SOP, dan aturan penggunaan sistem." }
        ],
        detail: "People dianggap elemen paling krusial dalam CBIS karena teknologi secanggih apa pun tidak akan menghasilkan nilai bisnis jika tidak dioperasikan, dikelola, dan didukung oleh manusia yang terlatih serta SOP (Procedures) yang jelas.",
        pitfalls: [
          { wrong: "Menyamakan Intranet dengan Extranet pada soal jaringan CBIS.", why: "Keduanya memakai teknologi web, tetapi cakupan penggunanya berbeda.", fix: "Ingat: Intranet khusus internal organisasi; Extranet membuka akses terbatas untuk pemasok/mitra eksternal." }
        ]
      },
      {
        heading: "Strategi Keunggulan Kompetitif (Michael Porter)",
        type: "cards",
        items: [
          { title: "💰 Cost Leadership", body: "Menekan biaya operasional agar harga paling kompetitif. Contoh: Walmart." },
          { title: "✨ Differentiation", body: "Menawarkan keunikan, kualitas, atau inovasi berbeda. Contoh: Apple." },
          { title: "🎯 Focus (Niche)", body: "Menyasar segmen pasar spesifik secara mendalam. Contoh: Tesla (tahap awal EV mewah)." }
        ],
        detail: "Sistem informasi berperan langsung dalam strategi Porter: otomatisasi rantai pasok menurunkan biaya (Cost Leadership), analitik pelanggan menciptakan produk unik (Differentiation), dan CRM menargetkan segmen khusus secara presisi (Focus)."
      }
    ],
    flashcards: [
      { front: "CBIS", back: "Computer-Based Information System: gabungan Hardware, Software, Database, Networks, People, dan Procedures." },
      { front: "Intranet vs Extranet", back: "Intranet = jaringan internal perusahaan. Extranet = jaringan internal yang dibuka terbatas bagi mitra/pemasok." },
      { front: "Feedback", back: "Output yang dikembalikan untuk mengevaluasi dan memperbaiki input maupun proses sistem." },
      { front: "Porter Cost Leadership", back: "Strategi bersaing dengan menekan biaya produksi/operasional serendah mungkin." }
    ],
    quiz: [
      { q: "Nilai rata-rata kelas yang dihitung dari daftar nilai mentah siswa merupakan contoh dari...", opts: ["A. Raw Data","B. Hardware","C. Information","D. Procedures (prosedur)"], ans: "C", exp: "Data mentah yang telah diproses menjadi bermakna disebut Information.", sec: 0, why: ["Raw data masih berupa daftar nilai mentah sebelum diolah menjadi rata-rata.","Hardware merujuk pada perangkat keras fisik komputer, bukan hasil pengolahan data.","","Prosedur adalah aturan atau langkah kerja operasional, bukan angka hasil pengolahan."] },
      { q: "Karakteristik informasi bernilai yang memastikan informasi bebas dari kesalahan adalah...", opts: ["A. Accessibility","B. Accuracy","C. Simplicity","D. Flexibility"], ans: "B", exp: "Accuracy berarti informasi akurat dan bebas dari kesalahan (error-free).", sec: 1, why: ["Accessibility mengukur kemudahan akses informasi oleh pengguna berwenang, bukan kebebasan dari galat.","","Simplicity berkaitan dengan ringkas dan tidak berbelitnya penyajian, bukan ketepatan isi.","Flexibility menilai apakah informasi dapat dipakai lintas keperluan, bukan keakuratannya."] },
      { q: "Apa tujuan utama feedback dalam sistem informasi?", opts: ["A. Membatasi akses user","B. Menghapus data lama","C. Mengganti hardware","D. Memperbaiki kinerja"], ans: "D", exp: "Feedback mengevaluasi output untuk perbaikan kinerja sistem agar tujuan tercapai.", sec: 0, why: ["Pembatasan akses adalah tugas kontrol keamanan dan otorisasi, bukan fungsi feedback.","Penghapusan data lama termasuk manajemen arsip penyimpanan, bukan evaluasi kinerja.","Penggantian hardware adalah pemeliharaan fisik, bukan umpan balik dari output sistem.",""] },
      { q: "Komponen CBIS yang dianggap paling menentukan keberhasilan penerapan sistem informasi adalah...", opts: ["A. People","B. Hardware","C. Cable","D. Printer"], ans: "A", why: ["","Perangkat keras memproses masukan, tetapi manusia menentukan tujuan penggunaannya.","Kabel hanya menjadi jalur pengiriman sinyal.","Printer menyajikan keluaran dan tidak menilai manfaat informasi."], exp: "People (pengguna, pengembang, manajer) adalah elemen terpenting dalam CBIS.", sec: 2 },
      { q: "Jaringan internal perusahaan yang dibuka sebagian untuk mitra pemasok terpilih disebut...", opts: ["A. Intranet","B. Darknet","C. Extranet","D. Internet"], ans: "C", exp: "Extranet memperluas akses Intranet secara aman kepada mitra bisnis eksternal.", sec: 2, why: ["Intranet hanya dipakai untuk kalangan internal perusahaan tanpa akses mitra eksternal.","Darknet adalah jaringan tersembunyi khusus anonimitas, bukan jaringan bisnis bagi pemasok.","","Internet bersifat publik terbuka bagi siapa saja, bukan akses terbatas bagi mitra terpilih."] }
    ],
    essays: [
      {
        case: "Sebuah minimarket masih mencatat penjualan dan stok di buku tulis sehingga kasir sering salah hitung dan stok barang laris sering habis mendadak. Rancang solusi berbasis CBIS!",
        points: [
          "Analisis masalah: informasi manual tidak accurate dan tidak timely.",
          "Solusi sistem: terapkan TPS (POS kasir real-time) + MIS (laporan produk terlaris & stok menipis).",
          "6 Komponen CBIS: Hardware (PC + barcode scanner), Software (POS), Database (SKU & stok), Network (Wi-Fi/cloud), People (pelatihan kasir), Procedures (SOP scan barang & tutup kasir).",
          "Keunggulan kompetitif: menekan kerugian selisih stok (Cost Leadership) dan layanan lebih cepat."
        ]
      }
    ]
  },
  {
    id: "m02",
    code: "Modul 02",
    lec: "Lec 3",
    title: "Introduction to Digital Economy",
    color: "linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)",
    summary: "Konsep ekonomi digital, 3 komponen utama, kerangka S.M.A.R.T. Economy, perbandingan dengan ekonomi tradisional, serta peluang dan risiko siber.",
    keywords: "digital economy smart social mobile apps real-time trusted globalization cybercrime fraud e-business infrastructure e-commerce digital divide",
    sources: [
      { id: "pti-lec3", location: "Slide Digital Economy", snippet: "3 komponen ekonomi digital (E-Business Infrastructure, E-Business, E-Commerce) dan kerangka S.M.A.R.T. (Social, Mobile, Apps, Real-Time, Trusted)." }
    ],
    sections: [
      {
        heading: "3 Komponen Utama Digital Economy",
        type: "cards",
        items: [
          { title: "1. E-Business Infrastructure", body: "Hardware, software, jaringan telekomunikasi, dan SDM TI sebagai fondasi." },
          { title: "2. E-Business", body: "Seluruh proses bisnis organisasi (internal & eksternal) yang berjalan lewat jaringan." },
          { title: "3. E-Commerce", body: "Aktivitas jual-beli barang dan jasa secara daring melalui platform digital." }
        ],
        detail: "E-Commerce adalah bagian dari E-Business. E-Business mencakup proses lebih luas seperti kolaborasi internal, manajemen rantai pasok, dan layanan pelanggan digital, sedangkan E-Commerce fokus pada transaksi jual-beli.",
        analogy: {
          title: "Mal Fisik vs Gerai Kasir",
          body: "E-Business Infrastructure adalah listrik, jalan, dan gedung mal; E-Business adalah seluruh operasional internal termasuk gudang dan staf; E-Commerce adalah etalase serta transaksi jual-beli dengan pengunjung."
        },
        pitfalls: [
          { wrong: "Menganggap E-Commerce lebih luas daripada E-Business.", why: "E-Commerce hanya mencakup aktivitas transaksi beli-jual, bukan seluruh proses operasional internal.", fix: "Ingat hierarkinya: Infrastructure → E-Business (luas) → E-Commerce (subset jual-beli)." }
        ]
      },
      {
        heading: "Konsep S.M.A.R.T. Economy",
        type: "chips",
        chips: [
          ["S (Social)", "pemasaran & komunitas lewat media sosial"],
          ["M (Mobile)", "transaksi & akses via perangkat bergerak"],
          ["A (Apps)", "ekosistem aplikasi layanan cepat"],
          ["R (Real-Time)", "transaksi & data berlangsung seketika"],
          ["T (Trusted)", "keamanan transaksi, ulasan & transparansi"]
        ],
        detail: "Kelima elemen S.M.A.R.T. menjadi pendorong utama pertumbuhan ekonomi digital modern karena menurunkan hambatan transaksi dan meningkatkan kecepatan adopsi konsumen.",
        workedExample: {
          title: "Transformasi UMKM Batik ke Pasar Ekspor dengan S.M.A.R.T.",
          problem: "Perajin batik hanya berjualan di pasar lokal setiap akhir pekan dan khawatir terkena penipuan pembayaran internasional.",
          steps: [
            { label: "Social & Mobile", body: "Bangun komunitas dan katalog foto ramah HP di media sosial agar pembeli luar kota mudah menemukan motif." },
            { label: "Apps & Real-Time", body: "Masuk ke marketplace/aplikasi dengan sinkronisasi stok langsung sehingga motif terbatas tidak terjual ganda." },
            { label: "Trusted", body: "Aktifkan rekening bersama (escrow), payment gateway resmi, 2FA, dan tampilkan ulasan pembeli terverifikasi." }
          ],
          answer: "Pendekatan S.M.A.R.T. lengkap membuka jangkauan global sekaligus menekan risiko fraud dan sengketa transaksi."
        }
      },
      {
        heading: "Ekonomi Tradisional vs. Ekonomi Digital",
        type: "table",
        headers: ["Aspek", "Ekonomi Tradisional", "Ekonomi Digital"],
        rows: [
          ["Basis operasi", "Fisik, tatap muka, dokumen kertas", "Komputasi digital & jaringan elektronik"],
          ["Jangkauan pasar", "Terbatas wilayah geografis", "Global lintas batas (Globalization)"],
          ["Kecepatan", "Lambat, terikat jam buka", "Real-time, aktif 24/7"],
          ["Pembayaran", "Uang tunai / cek fisik", "Dompet digital, transfer elektronik, QRIS"]
        ],
        detailPoints: [
          "Peluang utama: akses pasar global bagi UMKM, efisiensi biaya distribusi, dan inovasi model bisnis berbasis data.",
          "Tantangan utama: kejahatan siber (cybercrime & fraud), isu privasi data, serta kesenjangan digital (digital divide)."
        ]
      }
    ],
    flashcards: [
      { front: "S.M.A.R.T. Economy", back: "Social, Mobile, Apps, Real-Time, Trusted." },
      { front: "Digital Divide", back: "Kesenjangan akses internet, perangkat, dan literasi digital antarwilayah atau kelompok masyarakat." },
      { front: "E-Business vs E-Commerce", back: "E-Business mencakup seluruh proses bisnis digital; E-Commerce fokus pada transaksi jual-beli daring." }
    ],
    quiz: [
      { q: "Dalam konsep S.M.A.R.T. Economy, huruf 'M' merujuk pada...", opts: ["A. Marketing","B. Management","C. Manufacturing","D. Mobile"], ans: "D", why: ["Marketing adalah kegiatan pemasaran, bukan unsur M pada rumusan di modul.","Management menjelaskan pengelolaan, bukan akses lewat perangkat bergerak.","Manufacturing berkaitan dengan produksi barang, bukan mobilitas.",""], exp: "S.M.A.R.T. Economy = Social, Mobile, Apps, Real-Time, Trusted.", sec: 1 },
      { q: "Tiga komponen utama dari digital economy adalah...", opts: ["A. E-business infrastructure, e-business, dan e-commerce","B. Pertanian, manufaktur, dan transportasi","C. Hardware, listrik, dan konstruksi","D. Marketing, akuntansi, dan HR"], ans: "A", exp: "Tiga pilar ekonomi digital adalah infrastruktur e-business, proses e-business, dan transaksi e-commerce.", sec: 0, why: ["","Pertanian, manufaktur, dan transportasi adalah sektor ekonomi tradisional, bukan tiga pilar ekonomi digital.","Hardware, listrik, dan konstruksi hanya aspek fisik pendukung, belum mencakup proses bisnis dan transaksi digital.","Marketing, akuntansi, dan HR adalah fungsi divisi perusahaan, bukan komponen pembentuk digital economy."] },
      { q: "Kesenjangan akses terhadap infrastruktur internet dan literasi teknologi antarwilayah dikenal sebagai...", opts: ["A. Disintermediation","B. Scalability","C. Globalization","D. Digital Divide"], ans: "D", exp: "Digital Divide adalah jurang ketimpangan akses dan kemampuan memanfaatkan teknologi digital.", sec: 2, why: ["Disintermediation berarti pemangkasan perantara distribusi, bukan ketimpangan akses teknologi.","Scalability adalah kemampuan sistem menambah kapasitas saat trafik naik.","Globalization merujuk pada perluasan pasar lintas negara, bukan jurang akses internet.",""] },
      { q: "Huruf 'T' pada S.M.A.R.T. Economy menekankan pentingnya...", opts: ["A. Teleconference","B. Trusted (keamanan & kepercayaan)","C. Traditional","D. Hardware Terminal"], ans: "B", exp: "Trusted mencakup keamanan pembayaran, reputasi/ulasan, dan transparansi transaksi.", sec: 1, why: ["Teleconference hanyalah sarana rapat jarak jauh, bukan unsur akronim S.M.A.R.T. Economy.","","Ekonomi digital justru bertransformasi melampaui pola tradisional.","Hardware Terminal merujuk pada perangkat ujung fisik, bukan prinsip kepercayaan transaksi."] }
    ],
    essays: [
      {
        case: "Sebuah UMKM batik lokal ingin menembus pasar ekspor lewat internet tetapi khawatir terkena penipuan transaksi online. Bagaimana strategi transformasinya?",
        points: [
          "Terapkan S.M.A.R.T.: promosikan di media sosial (Social), katalog ramah HP (Mobile), jual di marketplace global/aplikasi (Apps), sinkronisasi stok langsung (Real-Time), gunakan verifikasi resmi (Trusted).",
          "Mitigasi risiko cybercrime: gunakan payment gateway resmi / escrow, aktifkan 2FA, dan edukasi tim tentang phishing."
        ]
      }
    ]
  },
  {
    id: "m03",
    code: "Modul 03",
    lec: "Lec 4",
    title: "Digital Infrastructure for E-Business & E-Commerce",
    color: "linear-gradient(135deg, #4338ca 0%, #6366f1 100%)",
    summary: "4 komponen inti infrastruktur digital (Hardware, Software/Middleware, Networks, Databases) serta tantangan keamanan, skalabilitas, dan pemulihan bencana.",
    keywords: "infrastructure server hdd ssd middleware cms lan wan cloud rdbms sql nosql data warehouse pci dss gdpr scalability disaster recovery",
    sources: [
      { id: "pti-lec4", location: "Slide Digital Infrastructure", snippet: "Komponen Hardware, Software/Middleware, Networks, Databases (SQL/NoSQL), serta kepatuhan PCI DSS, Scalability, dan Disaster Recovery." }
    ],
    sections: [
      {
        heading: "4 Komponen Inti Infrastruktur Digital",
        type: "cards",
        items: [
          { title: "🖥️ Hardware", body: "Server (fisik/VM), perangkat pengguna (laptop, HP), dan storage (HDD kapasitas besar, SSD cepat)." },
          { title: "🔗 Software & Middleware", body: "OS (Linux/Windows), Middleware (penghubung antar aplikasi seperti DB, payment gateway, CRM), serta CMS/Analytics." },
          { title: "📡 Networks", body: "Wired (Ethernet/fiber-optic), Wireless (Wi-Fi/seluler), LAN (lokal), WAN (antarwilayah), dan Cloud Networks." },
          { title: "🗃️ Databases", body: "Relational/SQL (tabel terstruktur), NoSQL (data tak terstruktur seperti medsos/sensor), dan Data Warehouse (analitik)." }
        ],
        detail: "Middleware berperan seperti penerjemah di balik layar agar aplikasi toko daring, sistem pembayaran, dan gudang yang dibangun dengan teknologi berbeda tetap bisa bertukar data secara sinkron.",
        analogy: {
          title: "Penerjemah & Jalan Tol",
          body: "Middleware adalah penerjemah simultan di ruang rapat yang menerjemahkan bahasa aplikasi kasir ke bahasa payment gateway dan gudang agar tidak terjadi salah paham data."
        }
      },
      {
        heading: "Tantangan Implementasi & Solusinya",
        type: "table",
        headers: ["Tantangan", "Fokus Penanganan"],
        rows: [
          ["Security & Privacy", "Firewall, enkripsi, autentikasi, kepatuhan regulasi (GDPR / UU PDP)"],
          ["Scalability & Performance", "Kapasitas server siap menangani lonjakan trafik (flash sale)"],
          ["Integration & Interoperability", "Hubungkan sistem berbeda dengan Middleware / API"],
          ["Payment Processing", "Standar keamanan kartu pembayaran (PCI DSS)"],
          ["Business Continuity & Disaster Recovery", "Backup rutin & rencana pemulihan agar bisnis tetap jalan saat gangguan"]
        ],
        detailPoints: [
          "PCI DSS (Payment Card Industry Data Security Standard) wajib dipatuhi merchant yang memproses data kartu kredit/debit.",
          "Disaster Recovery Plan (DRP) menentukan seberapa cepat sistem dan data harus pulih setelah bencana atau serangan siber."
        ],
        workedExample: {
          title: "Audit Arsitektur Web Toko Saat Flash Sale Tanggal Kembar",
          problem: "Situs e-commerce down saat trafik naik 10× lipat dan data stok web tidak sinkron dengan gudang.",
          steps: [
            { label: "Diagnosa Skalabilitas", body: "Satu server fisik tunggal gagal menampung lonjakan request; pindahkan ke Cloud Networks dengan auto-scaling." },
            { label: "Diagnosa Integrasi", body: "Database web dan gudang berjalan terpisah; pasang Middleware/API agar pemotongan stok terjadi real-time." },
            { label: "Pengamanan & Pemulihan", body: "Pastikan payment gateway memenuhi PCI DSS, aktifkan backup otomatis lintas lokasi, dan uji Disaster Recovery Plan." }
          ],
          answer: "Skalabilitas menangani lonjakan pengunjung, middleware menyamakan stok, dan PCI DSS + DRP menjaga kepercayaan transaksi."
        },
        pitfalls: [
          { wrong: "Menyimpan data feed media sosial atau log sensor mentah ke tabel kaku tanpa alasan.", why: "Skema data semi/tidak terstruktur sering berubah sehingga kurang fleksibel jika dipaksakan di satu struktur tabel ketat.", fix: "Gunakan NoSQL untuk data tak terstruktur dan RDBMS/SQL untuk transaksi keuangan yang menuntut konsistensi ketat." }
        ]
      }
    ],
    flashcards: [
      { front: "Middleware", back: "Perangkat lunak penghubung yang menjembatani komunikasi antar-aplikasi atau database yang berbeda." },
      { front: "PCI DSS", back: "Standar keamanan industri kartu pembayaran untuk melindungi data transaksi kartu kredit/debit." },
      { front: "SQL vs NoSQL", back: "SQL = relasional/tabel terstruktur ketat; NoSQL = fleksibel untuk data semi/tidak terstruktur (log, medsos)." }
    ],
    quiz: [
      { q: "Komponen software yang berfungsi menjembatani komunikasi antar aplikasi berbeda (mis. web toko dengan payment gateway & CRM) disebut...", opts: ["A. Middleware","B. Operating System","C. Firewall","D. Compiler"], ans: "A", exp: "Middleware menghubungkan dan mengintegrasikan berbagai aplikasi atau layanan yang berbeda.", sec: 0, why: ["","Operating System mengelola perangkat keras pada satu mesin, bukan menjembatani integrasi antar aplikasi bisnis.","Firewall berfungsi menyaring lalu lintas jaringan demi keamanan, bukan mengintegrasikan layanan aplikasi.","Compiler menerjemahkan kode sumber program ke kode mesin, bukan penghubung aplikasi saat berjalan."] },
      { q: "Jenis database yang paling cocok untuk menyimpan data tidak terstruktur atau semi-terstruktur (mis. feed media sosial & log sensor) adalah...", opts: ["A. Pita magnetik","B. NoSQL","C. ROM","D. Spreadsheet"], ans: "B", exp: "NoSQL dirancang fleksibel untuk data tidak terstruktur dan semi-terstruktur.", sec: 0, why: ["Pita magnetik adalah media backup sekuensial berkecepatan rendah, bukan database analitik modern.","","ROM adalah memori baca permanen di perangkat keras, bukan sistem manajemen basis data.","Spreadsheet cocok untuk tabel kecil terstruktur, bukan volume besar data tak terstruktur."] },
      { q: "Standar keamanan internasional khusus untuk pemrosesan data kartu pembayaran elektronik adalah...", opts: ["A. BIOS","B. ISO 9001","C. JPEG","D. PCI DSS"], ans: "D", why: ["BIOS menangani inisialisasi perangkat komputer.","ISO 9001 membahas sistem manajemen mutu secara umum.","JPEG adalah format kompresi citra, bukan standar pengelolaan data pembayaran.",""], exp: "PCI DSS mengatur keamanan penyimpanan, pemrosesan, dan transmisi data kartu pembayaran.", sec: 1 },
      { q: "Kemampuan infrastruktur untuk menambah kapasitas saat terjadi lonjakan pengunjung promo disebut...", opts: ["A. Redundancy","B. Scalability","C. Latency","D. Depreciation"], ans: "B", exp: "Scalability adalah kemampuan sistem menyesuaikan kapasitas menghadapi perubahan beban trafik.", sec: 1, why: ["Redundancy adalah duplikasi komponen untuk cadangan saat gangguan, bukan penyesuaian kapasitas trafik.","","Latency adalah jeda waktu respons jaringan atau sistem, bukan kemampuan ekspansi kapasitas.","Depreciation adalah penyusutan nilai aset dalam akuntansi, bukan sifat infrastruktur TI."] }
    ],
    essays: [
      {
        case: "Situs e-commerce sering down saat promo tanggal kembar dan data stok web tidak cocok dengan gudang. Berikan solusi infrastruktur digitalnya!",
        points: [
          "Skalabilitas: gunakan Cloud Networks dengan auto-scaling agar kapasitas server otomatis naik saat trafik melonjak.",
          "Integrasi: pasang Middleware/API untuk menyinkronkan database web e-commerce dengan sistem gudang secara real-time.",
          "Keamanan & Pemulihan: terapkan standar PCI DSS untuk pembayaran, backup otomatis, dan rencana Disaster Recovery."
        ]
      }
    ]
  },
  {
    id: "m04",
    code: "Modul 04",
    lec: "Lec 5–6",
    title: "Hardware and Software",
    color: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 100%)",
    summary: "Anatomi CPU & memori, penyimpanan enterprise (SAN, Storage as a Service), System vs Application Software, Sphere of Influence, serta IS Architecture.",
    keywords: "alu control unit register clock speed ghz ram rom san nas storage as a service system software os utility proprietary off-the-shelf ea sa ta",
    sources: [
      { id: "pti-lec5-6", location: "Slide Hardware & Software", snippet: "Struktur CPU (ALU/CU/Register), hierarki RAM/ROM/SAN, klasifikasi software (Proprietary vs Off-the-Shelf), dan arsitektur EA/SA/TA." }
    ],
    sections: [
      {
        heading: "Anatomi Hardware & Enterprise Storage",
        type: "cards",
        items: [
          { title: "⚙️ CPU (Processing)", body: "ALU (hitung & logika), Control Unit (atur instruksi), Register (memori super cepat). Clock speed dalam GHz." },
          { title: "🧠 Memory", body: "RAM (volatile: SRAM, DRAM, DDR, hilang saat listrik mati) vs ROM (non-volatile: instruksi booting)." },
          { title: "💾 Enterprise Storage", body: "SAN (Storage Area Network, jaringan khusus kecepatan tinggi) & Storage as a Service (sewa lewat internet)." }
        ],
        detail: "Register berada langsung di dalam CPU dengan kecepatan akses tertinggi namun kapasitas terkecil, disusul Cache, RAM, lalu penyimpanan sekunder (SSD/HDD/SAN).",
        analogy: {
          title: "Meja Kerja & Lemari Arsip",
          body: "Register adalah kertas di tangan Anda saat menghitung; RAM adalah meja kerja (cepat dijangkau tapi bersih saat lampu dimatikan); sedangkan SSD/SAN adalah lemari arsip permanen di gudang."
        },
        pitfalls: [
          { wrong: "Mengira RAM menyimpan berkas permanen ketika komputer dimatikan.", why: "RAM bersifat volatile sehingga seluruh isinya hilang saat aliran listrik terputus.", fix: "Pastikan dokumen disimpan ke penyimpanan non-volatile (SSD/HDD/Cloud Storage)." }
        ]
      },
      {
        heading: "Klasifikasi Software & Sphere of Influence",
        type: "table",
        headers: ["Kategori", "Jenis / Lingkup", "Penjelasan & Contoh"],
        rows: [
          ["System Software", "OS, Utility, Middleware", "Mengelola hardware, memori, file, jaringan, UI (Windows, Linux, antivirus)"],
          ["Application Software", "Proprietary vs Off-the-Shelf", "Proprietary = dibuat khusus milik sendiri; Off-the-Shelf = beli jadi (MS Word)"],
          ["Sphere of Influence", "Personal / Workgroup / Enterprise", "Individu (Personal), tim/divisi (Workgroup), seluruh perusahaan (Enterprise/ERP)"]
        ],
        detailPoints: [
          "Off-the-Shelf lebih cepat diterapkan dan murah di awal, tetapi kurang fleksibel untuk proses bisnis yang sangat unik.",
          "Proprietary memberi keunggulan kompetitif unik, namun butuh biaya pengembangan dan pemeliharaan berkelanjutan."
        ],
        workedExample: {
          title: "Menentukan Storage & Software Saat Startup Tumbuh 20×",
          problem: "Startup berkembang dari 10 menjadi 200 karyawan; berkas kerja tersebar di laptop pribadi dan sering hilang.",
          steps: [
            { label: "Identifikasi Sphere of Influence", body: "Kebutuhan bergeser dari Personal menjadi Workgroup dan Enterprise." },
            { label: "Pilih Penyimpanan Terpusat", body: "Migrasi dari drive lokal ke Storage as a Service (cloud) atau SAN/NAS dengan backup otomatis harian." },
            { label: "Pilih Strategi Software", body: "Gunakan kolaborasi Off-the-Shelf agar langsung produktif, hemat biaya pemeliharaan, dan tidak membangun dari nol." }
          ],
          answer: "Kombinasi Cloud Storage + aplikasi Off-the-Shelf Enterprise menyelesaikan masalah kehilangan data dengan waktu adopsi tercepat."
        }
      },
      {
        heading: "IS Architecture (EA, SA, TA)",
        type: "chips",
        chips: [
          ["Enterprise Architecture (EA)", "cetak biru strategis TI seluruh organisasi"],
          ["Solution Architecture (SA)", "desain fungsionalitas untuk proyek/solusi spesifik"],
          ["Technology Architecture (TA)", "kerangka hardware, software & jaringan pendukung"]
        ],
        detail: "EA menyelaraskan visi bisnis dengan teknologi perusahaan, SA menerjemahkannya ke desain solusi spesifik, dan TA menentukan perangkat keras, OS, serta jaringan yang dipakai."
      }
    ],
    flashcards: [
      { front: "ALU vs Control Unit", back: "ALU melakukan operasi aritmatika & logika; Control Unit mengatur aliran instruksi dan koordinasi komponen CPU." },
      { front: "Volatile vs Non-Volatile", back: "Volatile (RAM) kehilangan data saat daya mati; Non-Volatile (ROM/SSD/HDD) menyimpan data secara permanen." },
      { front: "SAN", back: "Storage Area Network: jaringan berkecepatan tinggi khusus yang menghubungkan server ke perangkat penyimpanan enterprise." }
    ],
    quiz: [
      { q: "Fungsi utama Operating System (OS) adalah...", opts: ["A. Membuat desain grafis","B. Mengganti database","C. Mengedit dokumen teks saja","D. Mengelola sumber daya"], ans: "D", exp: "OS adalah System Software utama yang mengelola hardware, memori, file, jaringan, dan aplikasi.", sec: 1, why: ["Pembuatan desain grafis adalah tugas perangkat lunak aplikasi kreatif, bukan fungsi inti sistem operasi.","OS menyediakan lingkungan bagi DBMS berjalan, bukan menggantikan fungsi basis data.","Penyuntingan dokumen teks dilakukan oleh aplikasi pengolah kata, bukan tugas utama OS.",""] },
      { q: "Software yang dikembangkan secara khusus dan dimiliki sepenuhnya oleh satu perusahaan disebut...", opts: ["A. Proprietary software","B. Middleware","C. Open-source software","D. Utility software"], ans: "A", exp: "Proprietary software adalah perangkat lunak berhak milik eksklusif/tertutup — bisa dikembangkan sendiri (custom/in-house) maupun dibeli sebagai produk komersial berlisensi (COTS tertutup).", sec: 1, why: ["","Middleware adalah penghubung antar perangkat lunak, bukan kategori kepemilikan lisensi.","Open-source membuka kode sumber untuk dipakai dan dimodifikasi publik, bukan milik tertutup satu perusahaan.","Utility software adalah alat bantu pemeliharaan sistem seperti antivirus atau kompresi file."] },
      { q: "Bagian CPU yang bertugas menjalankan perhitungan matematika dan perbandingan logika adalah...", opts: ["A. ROM","B. ALU","C. SSD","D. Bus"], ans: "B", why: ["ROM menyimpan instruksi atau data yang bertahan tanpa daya.","","SSD berfungsi sebagai penyimpanan sekunder.","Bus membawa data dan sinyal antarbagian komputer."], exp: "ALU (Arithmetic Logic Unit) menangani operasi aritmatika dan logika.", sec: 0 },
      { q: "Cetak biru strategis TI yang mencakup penyelarasan bisnis dan sistem di seluruh organisasi adalah...", opts: ["A. Personal Sphere","B. RAM","C. Arsitektur TI perusahaan","D. Utility Software"], ans: "C", exp: "EA mendefinisikan struktur strategis sistem informasi di level seluruh organisasi.", sec: 2, why: ["Personal Sphere hanya mencakup perangkat dan aplikasi milik satu individu, bukan seluruh organisasi.","RAM adalah memori kerja sementara pada perangkat keras komputer.","","Utility Software hanya alat bantu pemeliharaan komputer, bukan cetak biru strategis organisasi."] }
    ],
    essays: [
      {
        case: "Startup tumbuh dari 10 ke 200 karyawan; file kerja tersebar di laptop masing-masing dan sering hilang. Rekomendasikan solusi storage dan software-nya!",
        points: [
          "Storage: migrasi dari penyimpanan lokal ke Storage as a Service (cloud) atau SAN/NAS terpusat dengan backup otomatis.",
          "Software: gunakan aplikasi kolaborasi Off-the-Shelf level Workgroup/Enterprise (mis. Microsoft 365 / Google Workspace) agar cepat diadopsi dan hemat biaya dibanding membuat Proprietary software dari nol."
        ]
      }
    ]
  },
  {
    id: "m05",
    code: "Modul 05",
    lec: "Lec 7–8",
    title: "E-Commerce, M-Commerce & Enterprise Systems",
    color: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
    summary: "Model B2B, B2C, C2C, M-Commerce, keamanan SSL/TLS & CA, Transaction Processing System (Batch vs OLTP), serta integrasi ERP, CRM, dan SCM.",
    keywords: "b2b b2c c2c disintermediation m-commerce ssl tls https ca tps batch processing oltp erp crm scm",
    sources: [
      { id: "pti-lec7-8", location: "Slide Enterprise Systems", snippet: "Model E-Commerce (B2B/B2C/C2C), keamanan SSL/TLS & CA, TPS (Batch vs OLTP), serta pilar ERP, CRM, dan SCM." }
    ],
    sections: [
      {
        heading: "Model E-Commerce & Keamanan Transaksi",
        type: "table",
        headers: ["Model", "Penjelasan & Ciri", "Contoh"],
        rows: [
          ["B2B", "Antarperusahaan, volume besar, negosiasi panjang", "Pabrik beli bahan baku dari pemasok"],
          ["B2C", "Perusahaan langsung ke konsumen akhir (disintermediation)", "Toko ritel online menjual ke pembeli"],
          ["C2C", "Antarkonsumen difasilitasi platform pihak ketiga", "Individu jual HP bekas di marketplace"],
          ["M-Commerce", "Transaksi bisnis memakai perangkat nirkabel/mobile", "Belanja & bayar lewat aplikasi HP"]
        ],
        detail: "Disintermediation adalah pemangkasan perantara (distributor/agen) sehingga produsen bisa menjual langsung ke konsumen akhir dengan biaya lebih rendah.",
        pitfalls: [
          { wrong: "Menyebut penjualan barang bekas antar-individu di marketplace sebagai B2C.", why: "Meski lewat aplikasi perusahaan marketplace, penjual dan pembeli aslinya sama-sama konsumen.", fix: "Klasifikasikan sebagai C2C (Consumer-to-Consumer)." }
        ]
      },
      {
        heading: "TPS: Batch Processing vs. OLTP",
        type: "cards",
        items: [
          { title: "📦 Batch Processing", body: "Transaksi dikumpulkan dulu lalu diproses sekaligus pada jadwal tertentu (ada jeda waktu, mis. payroll bulanan)." },
          { title: "⚡ OLTP (Online Transaction Processing)", body: "Transaksi diproses seketika secara real-time (mis. kasir, booking tiket pesawat)." },
          { title: "🔒 Keamanan Web", body: "Enkripsi SSL/TLS (HTTPS) + sertifikat digital terverifikasi dari Certificate Authority (CA)." }
        ],
        detail: "TPS adalah tulang punggung data operasional. Kesalahan di TPS akan merembet ke laporan MIS dan keputusan manajemen.",
        analogy: {
          title: "Kirim Surat Kolektif vs Telepon Langsung",
          body: "Batch Processing seperti menumpuk seluruh amplop lalu mengantarnya sekaligus jam 5 sore; OLTP seperti sambungan telepon langsung yang langsung memotong stok tiket saat tombol pesan ditekan."
        }
      },
      {
        heading: "Tiga Pilar Enterprise Systems",
        type: "cards",
        items: [
          { title: "🏢 ERP", body: "Enterprise Resource Planning: mengintegrasikan proses bisnis & database lintas divisi (keuangan, HR, produksi, gudang)." },
          { title: "🤝 CRM", body: "Customer Relationship Management: mengelola interaksi pelanggan (marketing, sales, layanan purna jual)." },
          { title: "🚚 SCM", body: "Supply Chain Management: mengatur aliran bahan baku dari pemasok hingga produk jadi ke tangan pelanggan." }
        ],
        detail: "ERP menghapus 'silo' (data terpisah antar-departemen) dengan satu basis data terpadu.",
        workedExample: {
          title: "Memecahkan Keterlambatan Pengiriman & Keluhan Pelanggan",
          problem: "Sales menjual barang yang ternyata habis bahan bakunya, sementara tiket komplain tercecer di WhatsApp staf.",
          steps: [
            { label: "Pasang ERP", body: "Satukan database penjualan, produksi, dan keuangan agar stok produk terlihat sama di seluruh divisi." },
            { label: "Hubungkan SCM", body: "Pantau stok pemasok dan aktifkan peringatan pengadaan ulang bahan baku sebelum habis." },
            { label: "Rapikan dengan CRM", body: "Rekam seluruh tiket keluhan dan riwayat transaksi pelanggan dalam satu sistem layanan purna jual." }
          ],
          answer: "ERP menyatukan internal, SCM memperkuat hulu (pemasok), dan CRM mengurus hilir (pelanggan)."
        }
      }
    ],
    flashcards: [
      { front: "Disintermediation", back: "Penghilangan perantara distribusi sehingga produsen menjual langsung ke konsumen." },
      { front: "Batch vs OLTP", back: "Batch = kumpul dulu baru proses berkala; OLTP = proses transaksi langsung real-time." },
      { front: "Certificate Authority (CA)", back: "Pihak ketiga tepercaya yang menerbitkan dan memverifikasi sertifikat digital SSL/TLS." }
    ],
    quiz: [
      { q: "Seseorang menjual smartphone bekas kepada individu lain melalui marketplace online. Ini adalah contoh...", opts: ["A. ERP","B. C2C","C. B2B","D. B2C"], ans: "B", why: ["ERP menyatukan proses bisnis, bukan klasifikasi pihak yang bertransaksi.","","B2B mengharuskan kedua pihak berstatus pelaku bisnis.","Pada B2C, penjual merupakan bisnis. Penjual dalam kasus ini individu."], exp: "Transaksi antarindividu (konsumen ke konsumen) lewat perantara platform adalah C2C.", sec: 0 },
      { q: "Sistem perusahaan yang berfokus mengelola aliran bahan baku dari pemasok hingga pengiriman ke pelanggan adalah...", opts: ["A. SCM","B. CRM","C. TPS","D. MIS"], ans: "A", exp: "Supply Chain Management (SCM) mengelola seluruh rantai pasok barang dan jasa.", sec: 2, why: ["","CRM berfokus pada pengelolaan hubungan, layanan, dan retensi pelanggan, bukan alur bahan baku pemasok.","TPS mencatat transaksi operasional harian satu per satu, bukan mengatur seluruh rantai pasok.","MIS menghasilkan laporan rutin bagi manajer, bukan mengelola distribusi bahan baku."] },
      { q: "Pemrosesan gaji karyawan yang dikumpulkan selama satu bulan lalu dijalankan sekaligus di akhir bulan termasuk...", opts: ["A. Real-Time Analytics","B. Batch Processing","C. Virtual Reality","D. OLTP"], ans: "B", exp: "Batch processing menumpuk transaksi lalu memprosesnya serentak pada waktu tertentu.", sec: 1, why: ["Real-Time Analytics mengolah aliran data seketika, bukan menumpuk transaksi sampai akhir bulan.","","Virtual Reality adalah teknologi simulasi 3D imersif, tidak berkaitan dengan pemrosesan transaksi gaji.","OLTP memproses tiap transaksi segera saat terjadi, bukan secara berkelompok terjadwal."] },
      { q: "Protokol enkripsi yang melindungi data transaksi di browser (ditandai gembok HTTPS) adalah...", opts: ["A. SSL/TLS","B. DNS","C. FTP","D. SMTP"], ans: "A", exp: "SSL/TLS mengenkripsi komunikasi antara browser pengguna dan server web.", sec: 0, why: ["","DNS hanya menerjemahkan nama domain menjadi alamat IP tanpa mengenkripsi isi transaksi.","FTP standar mengirim berkas tanpa enkripsi dan bukan protokol pengaman HTTPS di browser.","SMTP adalah protokol pengiriman surel, bukan enkripsi sesi transaksi web."] }
    ],
    essays: [
      {
        case: "Perusahaan manufaktur sering telat kirim karena tim sales tidak tahu stok bahan baku habis dan keluhan pelanggan tercecer. Sistem enterprise apa yang perlu diterapkan?",
        points: [
          "ERP: menyatukan database penjualan, gudang, dan produksi agar stok terlihat real-time lintas divisi.",
          "SCM: memantau persediaan bahan baku dan mengotomatisasi pemesanan ke pemasok.",
          "CRM: mencatat riwayat transaksi serta melacak penyelesaian komplain pelanggan secara terpusat."
        ]
      }
    ]
  },
  {
    id: "m06",
    code: "Modul 06",
    lec: "Lec 9–10",
    title: "MIS & Decision Support System (DSS)",
    color: "linear-gradient(135deg, #b45309 0%, #f59e0b 100%)",
    summary: "Klasifikasi keputusan, 5 fase problem-solving, model DM (Optimization/Satisficing/Heuristics), komponen & jenis DSS, serta 4 jenis laporan MIS.",
    keywords: "strategic operational programmed nonprogrammed intelligence design choice implementation monitoring optimization satisficing heuristics dss mis scheduled demand exception drill-down",
    sources: [
      { id: "pti-lec9-10", location: "Slide MIS & DSS", snippet: "5 fase problem-solving, model keputusan Optimization/Satisficing/Heuristics, komponen DSS, dan 4 laporan MIS (Scheduled, Demand, Exception, Drill-Down)." }
    ],
    sections: [
      {
        heading: "5 Fase Decision-Making & Problem-Solving",
        type: "flow",
        steps: [
          { title: "1. Intelligence", body: "Identifikasi masalah / peluang.", pill: "DM Fase 1" },
          { title: "2. Design", body: "Buat & uji alternatif solusi.", pill: "DM Fase 2" },
          { title: "3. Choice", body: "Pilih satu tindakan terbaik.", pill: "DM Fase 3" },
          { title: "4–5. Implement & Monitor", body: "Terapkan lalu evaluasi hasil.", pill: "Problem-Solving" }
        ],
        note: "Model Keputusan: Optimization (cari solusi terbaik), Satisficing (solusi cukup baik), Heuristics (pedoman praktis / rule of thumb).",
        detail: "Decision-Making mencakup 3 fase awal (Intelligence, Design, Choice). Ketika ditambah fase Implementation dan Monitoring, siklus lengkapnya disebut Problem-Solving.",
        pitfalls: [
          { wrong: "Menyamakan Decision-Making dengan Problem-Solving penuh.", why: "Decision-Making berhenti di pemilihan opsi (Choice), belum termasuk eksekusi dan evaluasi.", fix: "Tambahkan Implementation dan Monitoring untuk melengkapi siklus Problem-Solving." }
        ]
      },
      {
        heading: "Klasifikasi Keputusan & Komponen DSS",
        type: "cards",
        items: [
          { title: "🧭 Strategic vs Operational", body: "Strategic = jangka panjang & jarang (masuk pasar baru). Operational = jangka pendek & rutin (isi stok)." },
          { title: "⚙️ Programmed vs Nonprogrammed", body: "Programmed = aturan jelas, mudah otomatis (reorder otomatis). Nonprogrammed = tak biasa, semi/tidak terstruktur." },
          { title: "🧩 3 Komponen DSS", body: "Data Management + Model Management + User Interface Management. Jenis: Data-Driven, Model-Driven, Knowledge-Driven." }
        ],
        detail: "DSS unggul pada keputusan semi-terstruktur dan tidak terstruktur (nonprogrammed), misalnya simulasi what-if perubahan harga bahan baku atau pemilihan lokasi cabang baru.",
        analogy: {
          title: "Simulator Penerbangan",
          body: "DSS seperti simulator kokpit bagi manajer: Anda bebas menguji skenario cuaca ekstrem (what-if kenaikan bahan baku) tanpa merusak operasional perusahaan nyata."
        }
      },
      {
        heading: "4 Jenis Laporan Output MIS",
        type: "table",
        headers: ["Jenis Laporan", "Cara Kerja", "Contoh"],
        rows: [
          ["Scheduled Report", "Dihasilkan berkala (harian/mingguan/bulanan)", "Laporan penjualan akhir bulan, Key-indicator harian"],
          ["Demand Report", "Dibuat hanya ketika diminta", "Laporan absensi karyawan periode tertentu"],
          ["Exception Report", "Muncul otomatis saat melewati ambang batas / kondisi tak biasa", "Cacat produksi > batas, stok menipis, faktur telat"],
          ["Drill-Down Report", "Menampilkan data makin rinci bertingkat", "Penjualan negara → provinsi → kota → produk"]
        ],
        detail: "Key-Indicator Report adalah variasi Scheduled Report yang meringkas metrik kritis harian bagi eksekutif di awal hari kerja.",
        workedExample: {
          title: "Memilih Laporan MIS & DSS untuk Manajer Pabrik",
          problem: "Manajer ingin alarm otomatis saat cacat > 3% sekaligus simulasi laba bila harga bahan naik 10%.",
          steps: [
            { label: "Kebutuhan Alarm Cacat", body: "Keputusan bersifat terstruktur berbasis ambang batas (trigger point 3%) → gunakan MIS Exception Report." },
            { label: "Kebutuhan Simulasi Laba", body: "Keputusan bersifat nonprogrammed & membutuhkan uji variabel → gunakan Model-Driven DSS." },
            { label: "Tindak Lanjut Akar Masalah", body: "Bila alarm berbunyi, buka Drill-Down Report dari pabrik → lini → shift → mesin untuk menemukan penyebab." }
          ],
          answer: "Exception Report mendeteksi anomali, Drill-Down melacak lokasi rincinya, dan DSS mensimulasikan skenario keputusan."
        }
      }
    ],
    flashcards: [
      { front: "Exception Report", back: "Laporan MIS yang muncul otomatis hanya ketika suatu metrik melewati ambang batas (trigger point)." },
      { front: "Satisficing Model", back: "Model pengambilan keputusan yang memilih solusi pertama yang 'cukup baik' memenuhi kriteria, bukan selalu yang paling optimal." },
      { front: "Drill-Down Report", back: "Laporan MIS yang memungkinkan manajer menelusuri data dari ringkasan umum hingga detail paling rinci." }
    ],
    quiz: [
      { q: "Sebuah supermarket memesan barang otomatis saat stok menyentuh batas minimum. Jenis keputusan ini adalah...", opts: ["A. Nonprogrammed decision","B. Programmed decision","C. Strategic decision","D. Unstructured decision"], ans: "B", exp: "Keputusan berulang dengan aturan pasti yang mudah diotomatisasi adalah Programmed decision.", sec: 1, why: ["Nonprogrammed decision dipakai untuk masalah baru yang rumit tanpa aturan baku sebelumnya.","","Strategic decision menyangkut arah jangka panjang organisasi, bukan pemesanan stok harian otomatis.","Unstructured decision tidak memiliki rumus pasti sehingga sulit diotomatisasi penuh."] },
      { q: "Perusahaan ingin menerima laporan HANYA jika tingkat cacat produksi melewati batas wajar. Laporan yang dipakai adalah...", opts: ["A. Annual report","B. Demand report","C. Scheduled report","D. Exception report"], ans: "D", exp: "Exception report terpicu otomatis ketika kondisi tidak normal/melewati ambang batas.", sec: 2, why: ["Annual report terbit setahun sekali secara menyeluruh, bukan dipicu oleh ambang cacat produksi.","Demand report dibuat hanya ketika manajer memintanya secara manual.","Scheduled report terbit berkala (harian/mingguan) baik kondisi normal maupun menyimpang.",""] },
      { q: "Pada fase mana dalam pengambilan keputusan masalah atau peluang diidentifikasi?", opts: ["A. Implementation stage","B. Design stage","C. Intelligence stage","D. Choice stage"], ans: "C", exp: "Intelligence stage adalah tahap pertama untuk mengenali dan mendefinisikan masalah/peluang.", sec: 0, why: ["Implementation stage adalah tahap menerapkan solusi yang sudah dipilih ke lapangan.","Design stage merancang berbagai alternatif solusi setelah masalah selesai diidentifikasi.","","Choice stage memilih alternatif terbaik dari rancangan yang telah disusun."] },
      { q: "Model pengambilan keputusan yang mengandalkan pedoman praktis atau 'rule of thumb' disebut...", opts: ["A. Heuristics","B. Optimization","C. Batching","D. Normalization"], ans: "A", why: ["","Optimasi mencari hasil terbaik menurut fungsi tujuan dan batasan.","Batching mengelompokkan pekerjaan untuk diproses bersama.","Normalisasi menata struktur data dan tidak menghasilkan pedoman keputusan praktis."], exp: "Heuristics menggunakan aturan praktis/pengalaman untuk mencari solusi baik secara cepat.", sec: 1 }
    ],
    essays: [
      {
        case: "Manajer pabrik ingin (a) mendapat alarm otomatis jika cacat produk > 3%, dan (b) mensimulasikan dampak kenaikan harga bahan baku terhadap laba tahun depan. Sistem apa yang dipakai?",
        points: [
          "Untuk (a): gunakan MIS dengan Exception Report yang diberi trigger point 3% agar peringatan muncul otomatis.",
          "Untuk (b): gunakan Model-Driven DSS berbasis model finansial untuk melakukan simulasi skenario (what-if analysis)."
        ]
      }
    ]
  },
  {
    id: "m07",
    code: "Modul 07",
    lec: "Lec 11",
    title: "IT Development & SDLC",
    color: "linear-gradient(135deg, #be123c 0%, #f43f5e 100%)",
    summary: "Opsi akuisisi SI (COTS, In-House, Outsource), peran tim proyek, tahapan Waterfall SDLC, Usability Testing & UAT, serta Prototyping & RAD.",
    keywords: "cots in-house outsource project manager sdlc waterfall planning feasibility analysis srs design implementation usability testing uat prototyping rad",
    sources: [
      { id: "pti-lec11", location: "Slide IT Development", snippet: "Akuisisi SI (COTS/In-House/Outsource), fase Waterfall SDLC (Feasibility, SRS, Design, Go-Live), Usability Testing, UAT, dan Prototyping." }
    ],
    sections: [
      {
        heading: "3 Opsi Akuisisi Sistem Informasi",
        type: "table",
        headers: ["Opsi", "Kelebihan Utama", "Risiko / Tantangan"],
        rows: [
          ["COTS (Beli Jadi)", "Teruji, terbukti, langsung siap pakai", "Integrasi dengan sistem lain bisa sulit"],
          ["Develop In-House", "Kontrol penuh atas fitur/tampilan & fleksibel", "Butuh waktu, biaya, dan SDM teknis internal"],
          ["Outsource", "Akses keahlian teknis & alat dari pihak ketiga", "Risiko menyerahkan proyek mission-critical ke pihak luar"]
        ],
        detail: "COTS (Commercial Off-The-Shelf) cocok untuk proses standar seperti akuntansi umum, sementara Develop In-House dipilih bila sistem menjadi pembeda strategis bisnis."
      },
      {
        heading: "Tahapan Traditional SDLC (Waterfall)",
        type: "flow",
        steps: [
          { title: "1. Planning", body: "Masalah, ruang lingkup, jadwal, kelayakan.", pill: "Output: Feasibility Report" },
          { title: "2. Analysis", body: "Kumpulkan & validasi kebutuhan user.", pill: "Output: SRS" },
          { title: "3. Design", body: "Desain aplikasi, DB, jaringan, UI.", pill: "Output: Design Doc" },
          { title: "4. Implementation", body: "Coding, integrasi, Usability, UAT, instalasi.", pill: "Go-Live!" }
        ],
        note: "Non-Tradisional: Prototyping (buat versi awal → kumpulkan feedback user → perbaiki berulang) & RAD (Rapid Application Development).",
        detail: "Waterfall bersifat sekuensial (satu tahap selesai baru lanjut tahap berikutnya), sehingga cocok bila kebutuhan sudah sangat jelas di awal, tetapi kaku terhadap perubahan.",
        analogy: {
          title: "Bangun Jembatan vs Maket Rumah",
          body: "Waterfall seperti membangun jembatan beton (satu tahap terkunci sebelum tahap berikutnya); Prototyping seperti membuat maket rumah dari kardus agar klien mudah memberi revisi sebelum cor semen."
        },
        workedExample: {
          title: "Memilih Metode Pengembangan Aplikasi Pemesanan Klien",
          problem: "Klien UMKM masih sering mengubah alur promo dan tampilan menu di tengah proyek.",
          steps: [
            { label: "Evaluasi Risiko Waterfall", body: "Jika memakai Waterfall, perubahan di fase Implementation memaksa bongkar ulang SRS dan Design." },
            { label: "Pilih Prototyping Iteratif", body: "Buat prototipe UI interaktif cepat lalu uji bersama klien tiap minggu untuk mengunci kebutuhan." },
            { label: "Validasi Sebelum Go-Live", body: "Jalankan Usability Testing untuk kemudahan pakai dan akhiri dengan UAT sebagai tanda terima resmi." }
          ],
          answer: "Prototyping mencegah pembengkakan biaya akibat revisi mendadak, sementara UAT memastikan sistem benar-benar siap dirilis."
        }
      },
      {
        heading: "Pengujian Penting Sebelum Go-Live",
        type: "cards",
        items: [
          { title: "🖱️ Usability Testing", body: "Menguji seberapa mudah & intuitif sistem dipakai oleh pengguna asli untuk mencapai tujuannya." },
          { title: "✅ User Acceptance Testing (UAT)", body: "Pengujian akhir oleh user/klien sebelum go-live untuk memastikan sistem memenuhi kebutuhan dan layak diterima." },
          { title: "👨‍💼 Project Manager", body: "Bertanggung jawab mengoordinasikan orang dan sumber daya agar proyek selesai tepat waktu dan sesuai anggaran." }
        ],
        detail: "UAT adalah gerbang persetujuan resmi dari klien/pengguna sebelum sistem dipindahkan ke lingkungan produksi.",
        pitfalls: [
          { wrong: "Menukar keluaran fase Planning (Feasibility Report) dengan Analysis (SRS).", why: "Planning menilai layak tidaknya proyek secara biaya/teknis; Analysis merinci kebutuhan fungsional sistem.", fix: "Ingat pasangan: Planning → Feasibility Report, Analysis → SRS." }
        ]
      }
    ],
    flashcards: [
      { front: "SRS", back: "Software Requirements Specification: dokumen hasil fase Analysis yang merinci seluruh kebutuhan sistem." },
      { front: "UAT", back: "User Acceptance Testing: uji terima akhir oleh pengguna/klien sebelum aplikasi go-live." },
      { front: "Prototyping", back: "Pendekatan SDLC iteratif dengan membuat versi awal aplikasi untuk mengumpulkan umpan balik user." }
    ],
    quiz: [
      { q: "Pada fase SDLC mana kebutuhan pengguna dikumpulkan dan dianalisis hingga menghasilkan dokumen SRS?", opts: ["A. Implementation","B. Analysis","C. Design","D. Maintenance"], ans: "B", exp: "Fase Analysis mengumpulkan, menganalisis, dan memvalidasi kebutuhan ke dalam dokumen SRS.", sec: 1, why: ["Implementation adalah tahap penulisan kode dan pemasangan sistem, bukan penggalian kebutuhan awal.","","Design menyusun arsitektur teknis, antarmuka, dan basis data berdasarkan SRS yang sudah disepakati.","Maintenance dilakukan setelah sistem berjalan untuk perbaikan bug dan penyesuaian."] },
      { q: "Tim membuat versi awal aplikasi, meminta masukan pengguna, lalu memperbaikinya berulang kali. Pendekatan ini adalah...", opts: ["A. COTS","B. Outsourcing","C. Prototyping","D. Waterfall"], ans: "C", why: ["COTS berarti memakai produk siap beli. Kasus ini menekankan pengujian versi awal.","Outsourcing menjawab siapa yang mengerjakan, bukan cara meminta umpan balik.","","Waterfall menekankan tahapan berurutan. Petunjuk soal adalah memperbaiki purwarupa melalui umpan balik."], exp: "Prototyping membangun prototipe awal lalu menyempurnakannya secara iteratif berdasarkan feedback.", sec: 0 },
      { q: "Pengujian akhir oleh pengguna/klien sebelum sistem resmi diluncurkan (go-live) disebut...", opts: ["A. Unit Testing","B. Stress Testing","C. Feasibility Study","D. User Acceptance Testing (UAT)"], ans: "D", exp: "UAT memastikan sistem memenuhi seluruh kebutuhan bisnis dan layak diterima klien.", sec: 2, why: ["Unit Testing menguji fungsi atau modul kecil secara terpisah oleh pengembang, bukan validasi akhir klien.","Stress Testing menguji ketahanan sistem di bawah beban puncak ekstrem.","Feasibility Study dilakukan di awal proyek untuk menilai kelayakan, bukan pengujian sebelum go-live.",""] },
      { q: "Keluaran utama dari fase Planning dalam SDLC tradisional adalah...", opts: ["A. Sertifikat SSL","B. Laporan Penjualan","C. Studi kelayakan","D. Kode Sumber"], ans: "C", exp: "Fase Planning mengevaluasi kelayakan teknis, ekonomi, dan jadwal dalam Feasibility Report.", sec: 1, why: ["Sertifikat SSL dipasang saat deployment keamanan server, bukan keluaran fase perencanaan.","Laporan Penjualan adalah output operasional bisnis, bukan dokumen fase Planning SDLC.","","Kode Sumber baru dihasilkan pada fase Implementation setelah perencanaan dan desain selesai."] }
    ],
    essays: [
      {
        case: "Klien ingin aplikasi pemesanan baru tetapi desain dan alur kebutuhannya masih sering berubah. Model SDLC apa yang cocok dan pengujian apa yang wajib dilakukan sebelum rilis?",
        points: [
          "Model SDLC: pilih Prototyping (bukan Waterfall yang kaku), agar klien dapat mencoba versi awal dan memberi revisi secara iteratif.",
          "Pengujian wajib: Usability Testing (pastikan antarmuka mudah dipakai) dan User Acceptance Testing / UAT (validasi akhir klien sebelum go-live)."
        ]
      }
    ]
  },
  {
    id: "m08",
    code: "Modul 08",
    lec: "Lec 12",
    title: "Business Intelligence & Data Analytics",
    color: "linear-gradient(135deg, #047857 0%, #10b981 100%)",
    summary: "Tujuan BI & Dashboard, BI vs MIS, arsitektur ETL → Data Warehouse (OLTP vs OLAP), serta 4 tipe analitik (Descriptive, Diagnostic, Predictive, Prescriptive).",
    keywords: "business intelligence bi dashboard kpi etl extract transform load data warehouse oltp olap descriptive diagnostic predictive prescriptive",
    sources: [
      { id: "pti-lec12", location: "Slide Business Intelligence", snippet: "Pipeline ETL ke Data Warehouse (OLTP vs OLAP) dan 4 tingkat analitik: Descriptive, Diagnostic, Predictive, Prescriptive." }
    ],
    sections: [
      {
        heading: "Arsitektur BI: ETL → Data Warehouse → Dashboard",
        type: "flow",
        steps: [
          { title: "1. Operational Data", body: "Sumber transaksi harian (OLTP).", pill: "Real-time" },
          { title: "2. ETL Process", body: "Extract, Transform (cleaning), Load.", pill: "Integrasi" },
          { title: "3. Data Warehouse", body: "Simpan data historis terpadu (OLAP).", pill: "Analitik" },
          { title: "4. BI Dashboard", body: "Visualisasi KPI & tren (Power BI).", pill: "Actionable Insights" }
        ],
        note: "OLTP fokus pada transaksi harian cepat; OLAP fokus pada analisis multidimensi atas data historis di Data Warehouse.",
        detail: "Proses Transform dalam ETL sangat penting karena data dari banyak cabang sering punya format tanggal, mata uang, atau penamaan produk yang tidak seragam sehingga harus dibersihkan sebelum masuk Data Warehouse.",
        analogy: {
          title: "Pabrik Pengolahan Air Bersih",
          body: "OLTP adalah air baku dari berbagai sungai cabang; ETL adalah instalasi penyaringan dan penyesuaian standar; Data Warehouse adalah tandon air bersih terpusat; Dashboard BI adalah keran siap minum di rumah eksekutif."
        },
        pitfalls: [
          { wrong: "Menjalankan kueri analisis berat langsung di database kasir (OLTP) saat jam sibuk.", why: "Kueri analitik memindai jutaan baris sehingga bisa melambatkan transaksi pembayaran pelanggan.", fix: "Pisahkan beban: pindahkan data historis lewat ETL ke Data Warehouse khusus OLAP." }
        ]
      },
      {
        heading: "4 Tipe Analisis BI (Wajib Hafal)",
        type: "table",
        headers: ["Tipe Analitik", "Pertanyaan Kunci", "Contoh Kasus"],
        rows: [
          ["Descriptive", "Apa yang terjadi?", "Analisis penjualan tahun lalu untuk tahu produk terlaris & demografi"],
          ["Diagnostic", "Mengapa itu terjadi?", "Mencari penyebab penjualan turun 20% bulan lalu"],
          ["Predictive", "Apa yang akan terjadi?", "Estimasi permintaan bulan depan atau prediksi churn pelanggan"],
          ["Prescriptive", "Apa yang harus dilakukan?", "Rekomendasi rute pengiriman termurah atau optimasi stok"]
        ],
        detail: "Semakin ke bawah (Descriptive → Prescriptive), tingkat kompleksitas analitik dan nilai strategisnya bagi pengambilan keputusan semakin tinggi.",
        workedExample: {
          title: "Rangkaian 4 Analitik Mengatasi Penurunan Omzet 15%",
          problem: "Jaringan supermarket mencatat omzet turun 15% kuartal lalu dan ingin menyiapkan promo efektif kuartal depan.",
          steps: [
            { label: "Descriptive & Diagnostic", body: "Tarik data ETL ke Warehouse untuk melihat cabang mana yang turun (Descriptive) lalu korelasikan dengan stok kosong/harga pesaing (Diagnostic)." },
            { label: "Predictive", body: "Gunakan pola historis untuk memperkirakan produk mana yang permintaannya melonjak saat libur kuartal depan." },
            { label: "Prescriptive", body: "Hitung kombinasi diskon dan alokasi stok optimal agar margin kembali naik pada Dashboard KPI." }
          ],
          answer: "Keempat analitik saling melengkapi: memahami masa lalu, mencari sebab, memprediksi tren, dan merekomendasikan aksi."
        }
      }
    ],
    flashcards: [
      { front: "ETL", back: "Extract (ambil dari sumber), Transform (bersihkan & seragamkan), Load (muat ke Data Warehouse)." },
      { front: "OLTP vs OLAP", back: "OLTP = Online Transaction Processing (harian); OLAP = Online Analytical Processing (analisis historis)." },
      { front: "Prescriptive Analytics", back: "Analitik tingkat tertinggi yang merekomendasikan tindakan optimal terbaik." }
    ],
    quiz: [
      { q: "Apa kepanjangan ETL dalam Business Intelligence?", opts: ["A. Explore, Track, Learn","B. Extract, Transform, Load","C. Evaluate, Transfer, Link","D. Execute, Test, Launch"], ans: "B", exp: "ETL = Extract (ambil), Transform (bersihkan/ubah format), Load (muat ke Data Warehouse).", sec: 0, why: ["Explore, Track, Learn bukan tahapan arsitektur pemindahan data ke Data Warehouse.","","Evaluate, Transfer, Link bukan istilah standar proses integrasi data BI.","Execute, Test, Launch lebih dekat ke siklus rilis aplikasi, bukan pipeline ETL."] },
      { q: "Perusahaan logistik memakai analisis data untuk merekomendasikan rute pengiriman terbaik demi menekan biaya. Ini adalah...", opts: ["A. Descriptive analytics","B. Diagnostic analytics","C. Predictive analytics","D. Prescriptive analytics"], ans: "D", exp: "Prescriptive analytics memberikan rekomendasi tindakan optimal.", sec: 1, why: ["Descriptive analytics hanya merangkum apa yang sudah terjadi di masa lalu.","Diagnostic analytics menelusuri penyebab suatu kejadian, belum merekomendasikan rute terbaik.","Predictive analytics memperkirakan kemungkinan yang akan terjadi, bukan menentukan langkah optimal.",""] },
      { q: "Analisis data untuk menjawab pertanyaan 'Mengapa penjualan cabang A turun 20% bulan lalu?' termasuk...", opts: ["A. Predictive","B. Prescriptive","C. Diagnostic","D. Descriptive"], ans: "C", exp: "Diagnostic analytics menggali akar penyebab suatu kejadian.", sec: 1, why: ["Predictive memproyeksikan tren masa depan, bukan menyelidiki penyebab penurunan bulan lalu.","Prescriptive menyarankan tindakan terbaik, bukan sekadar mencari akar masalah.","","Descriptive hanya menampilkan fakta bahwa penjualan turun 20%, tanpa menjawab mengapa."] },
      { q: "Basis data terpusat yang menyimpan data historis terpadu dari berbagai sumber untuk keperluan analitik disebut...", opts: ["A. Compiler","B. Cache","C. BIOS","D. Data Warehouse"], ans: "D", why: ["Compiler menerjemahkan kode sumber.","Cache menampung data untuk mempercepat akses, bukan menyatukan riwayat bisnis.","BIOS berperan saat komputer mulai bekerja.",""], exp: "Data Warehouse menampung data historis hasil ETL untuk dianalisis dengan OLAP/BI.", sec: 0 }
    ],
    essays: [
      {
        case: "Jaringan supermarket mengalami penurunan penjualan 15% kuartal lalu dan ingin mencegahnya terulang sekaligus menentukan promo paling efektif. Jelaskan langkah BI-nya!",
        points: [
          "Integrasikan data transaksi semua cabang melalui proses ETL ke Data Warehouse.",
          "Terapkan 4 analitik berurutan: Descriptive (cabang/produk mana turun), Diagnostic (cari akar penyebab), Predictive (ramal tren kuartal depan), dan Prescriptive (rekomendasi promo & alokasi stok optimal).",
          "Sajikan KPI pemantauan di BI Dashboard secara real-time."
        ]
      }
    ]
  },
  {
    id: "m09",
    code: "Modul 09",
    lec: "Lec 13",
    title: "Cloud Computing",
    color: "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)",
    summary: "5 karakteristik NIST, 3 model layanan (IaaS, PaaS, SaaS), 4 model deployment (Public, Private, Hybrid, Community), dan model harga cloud.",
    keywords: "cloud computing nist on-demand ubiquitous resource pooling rapid elasticity measured service iaas paas saas public private hybrid community pricing subscription",
    sources: [
      { id: "pti-lec13", location: "Slide Cloud Computing", snippet: "5 karakteristik NIST, perbandingan IaaS/PaaS/SaaS, 4 model deployment (Public/Private/Hybrid/Community), serta model biaya On-Demand vs Subscription." }
    ],
    sections: [
      {
        heading: "5 Karakteristik Utama Cloud (NIST)",
        type: "chips",
        chips: [
          ["On-Demand Self-Service", "alokasi sumber daya otomatis tanpa campur tangan manusia"],
          ["Ubiquitous Network Access", "akses kapan saja lewat internet & perangkat standar"],
          ["Resource Pooling", "sumber daya gabungan melayani banyak pelanggan (multi-tenant)"],
          ["Rapid Elasticity", "kapasitas otomatis naik/turun cepat saat lonjakan trafik"],
          ["Measured Service", "pemakaian diukur & ditagih transparan (pay-per-use)"]
        ],
        detail: "Kelima karakteristik ini ditetapkan oleh NIST (National Institute of Standards and Technology) sebagai syarat suatu layanan disebut Cloud Computing sejati."
      },
      {
        heading: "3 Model Layanan Cloud (IaaS, PaaS, SaaS)",
        type: "table",
        headers: ["Model", "Yang Disediakan", "Contoh"],
        rows: [
          ["IaaS (Infrastructure)", "VM, storage, jaringan; kontrol penuh OS & server", "AWS EC2, Google Compute Engine, Azure VM"],
          ["PaaS (Platform)", "Platform bangun & deploy kode tanpa kelola infrastruktur", "Google App Engine, AWS Elastic Beanstalk, Azure App Service"],
          ["SaaS (Software)", "Aplikasi siap pakai berbasis langganan lewat internet", "Microsoft 365, Gmail, Google Drive, Salesforce"]
        ],
        detail: "Semakin ke atas (IaaS → PaaS → SaaS), tanggung jawab teknis pengguna semakin berkurang karena lebih banyak lapisan dikelola penyedia cloud.",
        analogy: {
          title: "Pizza Homemade vs Pesan Antar",
          body: "IaaS seperti menyewa dapur lengkap tetapi Anda tetap mengatur kompor dan memasak sendiri; PaaS seperti memakai adonan & oven siap pakai tinggal pilih topping (kode aplikasi); SaaS seperti memesan pizza matang langsung disantap."
        },
        pitfalls: [
          { wrong: "Menyamakan Community Cloud dengan Public Cloud karena sama-sama dipakai banyak pihak.", why: "Public terbuka untuk umum; Community dibatasi untuk kelompok organisasi yang punya regulasi/misi sama.", fix: "Jika soal menyebut 'beberapa rumah sakit berbagi regulasi kesehatan', jawab Community Cloud." }
        ]
      },
      {
        heading: "4 Model Deployment & Pricing",
        type: "cards",
        items: [
          { title: "🌍 Public vs Private", body: "Public = untuk umum (biaya awal rendah, AWS/GCP). Private = khusus 1 organisasi (keamanan & regulasi ketat, mis. bank)." },
          { title: "🔀 Hybrid vs Community", body: "Hybrid = gabung public + private (fleksibel). Community = dipakai bersama organisasi dengan misi/regulasi sama." },
          { title: "💳 Pricing Models", body: "On-Demand (bayar sesuai pemakaian tanpa komitmen) vs Subscription-Based (biaya tetap bulanan/tahunan)." }
        ],
        detail: "Hybrid Cloud adalah kompromi paling populer di perbankan dan pemerintahan: data rahasia tetap di Private Cloud, sementara aplikasi publik menikmati skalabilitas Public Cloud.",
        workedExample: {
          title: "Merancang Arsitektur Cloud untuk Bank Saat Promo Hari Raya",
          problem: "Bank wajib menjaga data rekening secara ketat tetapi butuh portal promo publik yang tahan lonjakan trafik 15× lipat.",
          steps: [
            { label: "Pisahkan Beban Data", body: "Data rekening inti dan audit disimpan di Private Cloud dengan akses terbatas." },
            { label: "Tangani Lonjakan Promo", body: "Portal promo publik ditempatkan di Public Cloud untuk memanfaatkan Rapid Elasticity → arsitektur menjadi Hybrid Cloud." },
            { label: "Pilih Layanan & Harga", body: "Deploy portal lewat PaaS agar tim fokus pada kode, dan gunakan On-Demand pricing supaya biaya tinggi hanya muncul saat hari raya." }
          ],
          answer: "Kombinasi Hybrid Cloud + PaaS + On-Demand menyeimbangkan keamanan regulasi dan efisiensi biaya. Uji langsung di tab Arsitek Cloud pada Lab PTI!"
        }
      }
    ],
    flashcards: [
      { front: "Rapid Elasticity", back: "Kemampuan cloud menambah atau mengurangi kapasitas komputasi secara cepat dan otomatis sesuai beban." },
      { front: "IaaS vs PaaS vs SaaS", back: "IaaS = sewa server/VM; PaaS = platform coding/deploy; SaaS = aplikasi siap pakai." },
      { front: "Hybrid Cloud", back: "Gabungan Private Cloud (data sensitif) dan Public Cloud (skalabilitas tinggi)." }
    ],
    quiz: [
      { q: "Platform belanja online otomatis menambah kapasitas server saat promo besar. Karakteristik cloud apa ini?", opts: ["A. Rapid elasticity","B. Resource pooling","C. Measured service","D. Ubiquitous network access"], ans: "A", exp: "Rapid elasticity memungkinkan sumber daya bertambah/berkurang otomatis mengikuti permintaan.", sec: 0, why: ["","Resource pooling berarti berbagi kolam sumber daya fisik bagi banyak penyewa, bukan skalabilitas otomatis.","Measured service berkaitan dengan pencatatan pemakaian untuk tagihan bayar-sesuai-pakai.","Ubiquitous network access merujuk pada akses layanan lewat jaringan dari berbagai perangkat."] },
      { q: "Developer ingin membangun dan men-deploy aplikasi tanpa mengurus server/OS di bawahnya. Model paling cocok adalah...", opts: ["A. SaaS","B. MIS","C. IaaS","D. PaaS"], ans: "D", why: ["SaaS menyediakan aplikasi siap pakai. Pengembang dalam soal masih membuat aplikasi sendiri.","MIS merupakan jenis sistem informasi, bukan lapisan layanan komputasi awan.","IaaS menyediakan infrastruktur, sedangkan pengembang masih mengelola lingkungan sistemnya.",""], exp: "Platform as a Service (PaaS) menyediakan platform runtime sehingga developer cukup fokus pada kode.", sec: 1 },
      { q: "Gmail dan Google Docs yang langsung dipakai pengguna lewat browser termasuk model layanan...", opts: ["A. SaaS","B. On-Premise","C. IaaS","D. PaaS"], ans: "A", exp: "SaaS menyediakan aplikasi siap pakai melalui internet.", sec: 1, why: ["","On-Premise dipasang dan dikelola langsung pada server lokal organisasi sendiri.","IaaS hanya menyewakan server virtual, jaringan, dan penyimpanan mentah, bukan aplikasi siap pakai.","PaaS menyediakan platform bagi developer membangun aplikasi, bukan aplikasi akhir untuk pengguna."] },
      { q: "Model deployment cloud yang dipakai bersama oleh beberapa rumah sakit dengan standar regulasi yang sama disebut...", opts: ["A. Public Cloud","B. Private Cloud","C. Community Cloud","D. Personal Cloud"], ans: "C", exp: "Community Cloud berbagi infrastruktur bagi beberapa organisasi dengan kepentingan/regulasi serupa.", sec: 2, why: ["Public Cloud terbuka untuk umum lintas industri tanpa pembatasan komunitas regulasi.","Private Cloud digunakan eksklusif oleh satu organisasi saja, bukan gabungan beberapa rumah sakit.","","Personal Cloud adalah penyimpanan pribadi skala individu, bukan model deployment standar NIST."] }
    ],
    essays: [
      {
        case: "Sebuah bank harus menjaga data nasabah dengan regulasi ketat, namun juga ingin portal promo publik yang tahan lonjakan trafik hari raya. Rekomendasikan arsitektur cloud-nya!",
        points: [
          "Deployment: gunakan Hybrid Cloud, data nasabah sensitif di Private Cloud (keamanan & kepatuhan tinggi), portal promo di Public Cloud (memanfaatkan Rapid Elasticity).",
          "Layanan & Harga: pakai PaaS untuk deploy portal lebih cepat dan On-Demand pricing agar biaya ekstra hanya dibayar saat masa promo."
        ]
      }
    ]
  },
  {
    id: "m10",
    code: "Modul 10",
    lec: "Lec 14",
    title: "Immersive Technology (VR, AR, MR & XR)",
    color: "linear-gradient(135deg, #6d28d9 0%, #ec4899 100%)",
    summary: "Perbedaan VR, AR, MR, dan XR, 5 karakteristik utama Virtual Reality, serta penerapannya di pendidikan, kesehatan, ritel, dan industri.",
    keywords: "immersive technology vr virtual reality ar augmented reality mr mixed reality xr extended reality immersion realism interactivity haptic pokemon go hololens",
    sources: [
      { id: "pti-lec14", location: "Slide Immersive Technology", snippet: "Perbandingan VR, AR, MR, dan payung XR beserta 5 karakteristik kunci VR termasuk umpan balik haptik." }
    ],
    sections: [
      {
        heading: "Perbandingan 4 Jenis Immersive Technology",
        type: "table",
        headers: ["Jenis", "Cara Kerja", "Contoh Nyata"],
        rows: [
          ["VR (Virtual Reality)", "Menempatkan user sepenuhnya di dunia 3D simulasi (menutup dunia nyata)", "Simulasi laboratorium virtual, pelatihan bedah/pilot"],
          ["AR (Augmented Reality)", "Menambahkan lapisan digital (teks/3D) di atas dunia nyata real-time", "Pokémon GO, coba sofa virtual IKEA di ruang tamu asli"],
          ["MR (Mixed Reality)", "Gabungkan dunia nyata & virtual: objek virtual merespons & bisa diinteraksi langsung", "Microsoft HoloLens 2 (HP xRServices), industri kapal DSME"],
          ["XR (Extended Reality)", "Istilah payung (umbrella term) yang mencakup VR, AR, dan MR", "Seluruh spektrum teknologi imersif"]
        ],
        detail: "Perbedaan utama AR dan MR: pada AR, objek digital hanya ditumpangkan (overlay) di atas tampilan nyata, sedangkan pada MR objek digital memahami geometri ruang nyata dan dapat diinteraksi langsung.",
        analogy: {
          title: "Stiker Kaca vs Meja Hologram",
          body: "AR seperti menempel stiker transparan di kaca kamera; MR seperti meja hologram yang sadar letak dinding dan bisa diputar langsung dengan tangan di atas mesin asli; VR seperti masuk ke ruang bioskop 360° penuh."
        },
        pitfalls: [
          { wrong: "Mengira aplikasi kamera filter wajah atau coba sofa virtual termasuk MR.", why: "Objek hanya ditumpangkan (overlay) tanpa berinteraksi penuh dengan geometri fisik mesin/ruang.", fix: "Filter dan pratinjau sofa lewat kamera HP termasuk AR; headset pemetaan ruang interaktif seperti HoloLens termasuk MR." }
        ]
      },
      {
        heading: "5 Karakteristik Kunci Virtual Reality (VR)",
        type: "chips",
        chips: [
          ["Immersion", "masuk sepenuhnya ke dunia 3D digital"],
          ["Realism", "tracking gerak kepala, tangan & tubuh secara natural"],
          ["Interactivity", "manipulasi objek real-time dengan controller/gerak"],
          ["Computer-Generated", "lingkungan dirender real-time mengikuti aksi user"],
          ["Multi-Sensory", "umpan balik visual, audio, hingga haptik (getaran)"]
        ],
        detail: "Umpan balik haptik (sarung tangan/controller bergetar) membuat simulasi pelatihan medis atau industri terasa jauh lebih nyata dan aman tanpa risiko fisik.",
        workedExample: {
          title: "Memilih Teknologi Imersif untuk Kampus Teknik & Teknisi",
          problem: "Mahasiswa perlu berlatih merakit panel tegangan tinggi dengan aman, sedangkan teknisi lapangan butuh panduan langsung di mesin asli.",
          steps: [
            { label: "Kebutuhan Pelatihan Berisiko Tinggi", body: "Mahasiswa belum boleh menyentuh arus nyata → pilih VR dengan controller haptik agar simulasi 3D terasa realistis tanpa bahaya." },
            { label: "Kebutuhan Panduan di Mesin Asli", body: "Teknisi harus melihat dunia nyata sekaligus panah instruksi yang menempel pada baut → pilih MR (headset HoloLens)." },
            { label: "Klasifikasi Payung Teknologi", body: "Kedua program tersebut dirangkum dalam payung besar XR (Extended Reality)." }
          ],
          answer: "Gunakan VR untuk simulasi tertutup tanpa risiko dan MR untuk pemeliharaan kolaboratif di objek nyata."
        }
      }
    ],
    flashcards: [
      { front: "XR (Extended Reality)", back: "Istilah payung yang mencakup seluruh teknologi imersif: VR, AR, dan MR." },
      { front: "AR vs MR", back: "AR menumpangkan lapisan digital di atas dunia nyata; MR menggabungkan dan membuat objek virtual berinteraksi dengan objek nyata." },
      { front: "Haptic Feedback", back: "Umpan balik sentuhan/getaran pada perangkat VR untuk meningkatkan pengalaman multi-sensori." }
    ],
    quiz: [
      { q: "Pelanggan memakai aplikasi smartphone untuk melihat bagaimana sofa virtual terlihat di ruang tamunya yang asli. Ini adalah...", opts: ["A. Augmented Reality","B. Business Intelligence","C. Cloud Computing","D. Virtual Reality (VR)"], ans: "A", exp: "AR menambahkan objek digital di atas tampilan dunia nyata melalui kamera smartphone.", sec: 0, why: ["","Business Intelligence adalah analitik data dan dashboard keputusan bisnis, bukan visualisasi objek 3D kamera.","Cloud Computing adalah layanan komputasi jarak jauh, bukan teknologi tampilan imersif di ruang tamu.","VR membenamkan pengguna penuh ke dunia buatan sehingga pemandangan ruang tamu asli tertutup."] },
      { q: "Apa yang dimaksud dengan Extended Reality (XR)?", opts: ["A. Layanan cloud storage","B. Teknologi khusus game online","C. Payung bagi VR, AR, dan MR","D. Metode menambah RAM"], ans: "C", exp: "XR adalah umbrella term untuk seluruh teknologi imersif (VR, AR, dan MR).", sec: 0, why: ["Penyimpanan awan termasuk Cloud Computing, bukan definisi Extended Reality.","XR juga dipakai luas di pelatihan medis, industri, dan arsitektur, tidak terbatas pada game online.","","Penambahan memori RAM adalah peningkatan hardware, tidak terkait dengan XR."] },
      { q: "Teknologi imersif yang menempatkan pengguna sepenuhnya ke dalam simulasi 3D dan menutup pandangan dunia nyata adalah...", opts: ["A. VR","B. AR","C. MIS","D. SQL"], ans: "A", why: ["","AR menambahkan unsur digital sambil mempertahankan pandangan dunia nyata.","MIS menyajikan informasi untuk manajemen.","SQL digunakan untuk berinteraksi dengan basis data."], exp: "Virtual Reality (VR) membenamkan pengguna penuh dalam lingkungan 3D buatan komputer.", sec: 0 },
      { q: "Microsoft HoloLens 2 yang memungkinkan objek virtual menempel dan merespons mesin fisik adalah contoh...", opts: ["A. IaaS","B. Traditional Economy","C. Mixed Reality (MR)","D. Batch Processing"], ans: "C", exp: "MR memadukan dunia nyata dan virtual secara interaktif.", sec: 0, why: ["IaaS adalah model infrastruktur cloud, bukan perangkat tampilan imersif.","Traditional Economy adalah konsep ekonomi fisik non-digital, tidak berhubungan dengan HoloLens.","","Batch Processing adalah pengolahan transaksi berkala secara serentak, bukan realitas campuran."] }
    ],
    essays: [
      {
        case: "Fakultas teknik ingin melatih mahasiswa merakit mesin bertegangan tinggi tanpa risiko bahaya, sementara teknisi lapangan butuh panduan virtual yang menempel langsung pada mesin asli. Teknologi apa yang tepat?",
        points: [
          "Pelatihan mahasiswa: gunakan Virtual Reality (VR) agar mahasiswa berlatih di simulasi 3D penuh secara aman dan berulang.",
          "Panduan teknisi lapangan: gunakan Mixed Reality (MR) dengan headset (seperti HoloLens) agar komponen virtual menempel dan merespons mesin fisik secara real-time."
        ]
      }
    ]
  }
];
