window.PORTAL_DATA.modules.desain = [
  {
    id: "home",
    isOverview: true,
    code: "Peta DGM",
    lec: "Materi 1–10 + Brief",
    title: "Peta Konsep Desain Grafis & Multimedia",
    color: "linear-gradient(135deg, #9f1239 0%, #e11d48 100%)",
    summary: "Panduan lengkap Desain Grafis & Multimedia D4 TRK Polines: dasar vektor & CorelDRAW, Kerangka Kerja Desain (Double Diamond & Design Thinking), Tipografi/Poster/Infografis, Client & Project Brief (UMKM Tahu Boss), Perancangan Logo & GSM, hingga Analisis Kemasan Ritel.",
    keywords: "desain grafis coreldraw vektor rgb cmyk double diamond design thinking segmentasi moodboard tipografi poster client brief project brief logo gsm kemasan von restorff",
    sections: [
      {
        heading: "Peta 6 Modul Fokus & Studio Brand/Color/Brief",
        type: "table",
        headers: ["Modul", "Sumber Materi", "Inti Kompetensi"],
        rows: [
          ["Lab DGM", "Studio Interaktif", "Palet Harmoni + Kontras WCAG 2.1, Hierarki Tipografi Poster & Audit Checklist Brief/Logo"],
          ["DG 01", "Praktikum CorelDRAW", "Vektor vs Raster, RGB vs CMYK, shortcut Ctrl+N/F8/F11, outline & shadow"],
          ["DG 02", "Kerangka Desain & Ideate", "Double Diamond, 4 segmentasi audiens, triangulasi observasi, Design Thinking 5 fase"],
          ["DG 03", "Poster & Infografis", "Hierarki tipografi, aturan proporsi warna 60–30–10, komposisi poster & infografis"],
          ["DG 04", "Brief & Tahu Boss", "Perbedaan Client Brief vs Project Brief serta studi kasus rebranding UMKM Tahu Boss"],
          ["DG 05", "Materi Logo", "Etimologi, 7 jenis logo, fungsi, 6 kriteria logo unggul & Graphic Standard Manual"],
          ["DG 06", "Analisis Kemasan", "Planogram eye-level, color blocking, pencahayaan, strategi harga & Von Restorff Effect"]
        ]
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "lab-dgm",
    isLab: true,
    code: "Lab DGM",
    lec: "Praktik Interaktif",
    title: "Brand, Color & Brief Studio",
    color: "linear-gradient(135deg, #be123c 0%, #f43f5e 100%)",
    summary: "Uji harmoni warna (Monokromatik hingga Triadik & preset UMKM Tahu Boss), hitung rasio kontras WCAG 2.1 secara akurat, atur hierarki tipografi poster secara live, dan audit kesiapan brief/logo dengan checklist 12 poin.",
    keywords: "lab dgm palet warna wcag kontras tipografi poster brief logo gsm tahu boss 60-30-10",
    sections: [
      {
        heading: "Studio Interaktif Desain & Branding",
        type: "lab",
        labId: "dgm-studio",
        detail: "Gunakan preset Tahu Boss untuk memeriksa rasio kontras teks Cokelat Tua (#3D1E10) di atas latar Krem Tahu (#FFF8EB) serta aturan proporsi 60–30–10."
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "dg01",
    code: "DG 01",
    lec: "Praktikum 1",
    title: "Desain Vektor, RGB vs CMYK & CorelDRAW Dasar",
    color: "linear-gradient(135deg, #be123c 0%, #9333ea 100%)",
    summary: "Perbedaan grafis vektor vs raster, pemilihan mode warna RGB (digital) vs CMYK (cetak), serta alur kerja dan pintasan dasar CorelDRAW.",
    keywords: "vektor raster coreldraw rgb cmyk dpi ctrl+n f8 f11 fountain fill shadow outline",
    sources: [
      { id: "dgm-corel", location: "Langkah 1–9", snippet: "Membuat kanvas 1080×1350 px RGB (media digital), Ctrl+N, Text Tool (F8), Edit Fill / Fountain Fill (F11), shadow & outline transparan." }
    ],
    sections: [
      {
        workedExample: {"title":"Logo untuk layar dan cetak","problem":"Satu logo dipakai sebagai avatar kecil dan spanduk besar.","steps":["Simpan bentuk utama sebagai kurva vektor agar dapat diubah ukurannya.","Ekspor salinan RGB sesuai ukuran avatar. Periksa apakah garis tipis masih terlihat.","Untuk cetak, ikuti profil warna yang diminta percetakan dan periksa hasil uji cetak.","Mengapa mengubah PNG kecil ke format berkas vektor saja tidak menambah detail?"]},
        heading: "Vektor vs Raster & Mode Warna RGB vs CMYK",
        type: "table",
        headers: ["Aspek", "Vektor (CDR/SVG/AI)", "Raster / Bitmap (JPG/PNG)"],
        rows: [
          ["Pembentuk", "Persamaan kurva & titik matematis", "Susunan pixel (kotak warna)"],
          ["Saat Diperbesar", "Tetap tajam tanpa batas ukuran", "Pecah/buram bila melebihi resolusi"],
          ["Cocok Untuk", "Logo, ikon, poster tipografi, banner cetak", "Foto kamera, tekstur kompleks"],
          ["Mode Warna", "RGB = layar/digital (1080×1350 px) • CMYK = mesin cetak fisik (spanduk/kemasan)", "Resolusi layar 72–96 PPI; cetak 300 DPI"]
        ],
        pitfalls: [
          { wrong: "Merancang banner cetak menggunakan mode warna RGB neon lalu langsung dikirim ke percetakan.", why: "Warna RGB lebih luas (gamut) daripada tinta CMYK sehingga hasil cetak sering tampak kusam/berubah.", fix: "Gunakan CMYK untuk media cetak dan RGB untuk media digital/sosmed." }
        ]
      },
      {
        heading: "Shortcut CorelDRAW dari Praktikum 1",
        type: "chips",
        chips: [
          ["Ctrl + N", "dokumen baru (atur ukuran & RGB/CMYK)"],
          ["F8", "Text Tool untuk mengetik tipografi"],
          ["F11", "Edit Fill / Fountain Fill (termasuk elliptical gradient)"],
          ["Klik kanan ×", "menghapus outline objek/teks"],
          ["Shadow Tool", "memberi bayangan kedalaman visual"]
        ]
      }
    ],
    flashcards: [
      { front: "Kelebihan utama grafis Vektor", back: "Tetap tajam berapa pun diperbesar karena tersusun dari rumus kurva matematis, bukan pixel." },
      { front: "RGB vs CMYK", back: "RGB (Red-Green-Blue) untuk layar digital; CMYK (Cyan-Magenta-Yellow-Key/Black) untuk percetakan." },
      { front: "Shortcut F8 & F11 di CorelDRAW", back: "F8 mengaktifkan Text Tool; F11 membuka dialog Edit Fill / Fountain Fill (gradien)." },
      { front: "Ukuran poster portrait IG (Praktikum 1)", back: "1080 × 1350 pixel (rasio 4:5) dalam mode warna RGB." }
    ],
    quiz: [
      { q: "Format dan jenis grafis terbaik untuk menyerahkan file master logo UMKM agar bisa dicetak di stiker kecil hingga papan nama raksasa adalah...", opts: ["A. Vektor (SVG/CDR/PDF)","B. Bitmap resolusi rendah (JPG)","C. Screenshot layar","D. GIF animasi"], ans: "A", exp: "Grafis vektor tidak pecah saat diskalakan ke ukuran berapa pun.", sec: 0, why: ["","Bitmap resolusi rendah (JPG) akan pecah dan berpiksel ketika diperbesar ke ukuran spanduk raksasa.","Screenshot layar hanya raster resolusi layar dan kehilangan ketajaman cetak.","GIF animasi terbatas 256 warna dan tidak dirancang sebagai master logo cetak."] },
      { q: "Saat membuat desain khusus unggahan media sosial (1080×1350 px), mode warna yang paling tepat adalah...", opts: ["A. Grayscale","B. Duotone","C. RGB","D. CMYK"], ans: "C", why: ["Grayscale hanya menyediakan tingkat abu-abu sehingga warna penuh hilang.","Duotone membatasi palet ke dua warna dasar, bukan seluruh warna layar.","","CMYK memodelkan tinta cetak. Media yang dituju adalah layar."], exp: "Media digital berbasis cahaya layar memakai mode warna RGB.", sec: 0 },
      { q: "Tombol pintas (shortcut) di CorelDRAW untuk membuka menu Edit Fill / gradien warna adalah...", opts: ["A. F11","B. F8","C. F2","D. F5"], ans: "A", exp: "F11 membuka Edit Fill (termasuk Fountain Fill), sedangkan F8 untuk Text Tool.", sec: 1, why: ["","F8 mengaktifkan Text Tool untuk menulis teks, bukan membuka Edit Fill.","F2 mengaktifkan Zoom Tool sekali pakai di CorelDRAW.","F5 mengaktifkan Freehand Tool untuk menggambar garis bebas."] },
      { q: "Mengapa desain berwarna biru elektrik cerah di layar RGB tampak sedikit redup saat dicetak di spanduk?", opts: ["A. Resolusi dokumen terlalu rendah sehingga piksel warna biru saling menyatu","B. Jenis font yang digunakan terlalu tipis untuk dicetak pada permukaan vinyl","C. Gamut warna tinta CMYK lebih sempit dibandingkan cakupan warna layar RGB","D. Berkas desain diekspor sebagai vektor SVG alih-alih format raster JPEG"], ans: "C", exp: "Sebagian warna RGB terang tidak dapat direproduksi sama persis oleh tinta CMYK.", sec: 0, why: ["Resolusi rendah memengaruhi ketajaman tepi, bukan pergeseran kecerahan gamut warna biru elektrik.","Ketebalan font tidak mengubah kecerahan spektrum warna tinta biru.","","Ekspor vektor SVG justru menjaga ketajaman bentuk; penurunan kecerahan disebabkan konversi gamut warna."] }
    ],
    essays: [
      {
        case: "Jelaskan mengapa laporan praktikum logo wajib memisahkan file master vektor (CDR/SVG) dan file ekspor raster (PNG transparan)!",
        points: [
          "File master vektor menjaga kurva dan teks tetap dapat disunting ulang dan dicetak tanpa pecah di segala ukuran.",
          "File PNG transparan memudahkan klien langsung menempelkan logo pada presentasi, media sosial, atau dokumen Word."
        ]
      }
    ]
  },
  {
    id: "dg02",
    code: "DG 02",
    lec: "Materi Kerangka & Ideate",
    title: "Kerangka Desain, Segmentasi Audiens & Design Thinking",
    color: "linear-gradient(135deg, #be123c 0%, #ea580c 100%)",
    summary: "Model Double Diamond (Discover, Define, Develop, Deliver), 4 dimensi segmentasi audiens, Triangulasi Observasi -> Keyword -> Moodboard, serta 5 fase Design Thinking Stanford dan teknik Brainstorming/Mind Map.",
    keywords: "double diamond discover define develop deliver segmentasi demografi geografi psikografi perilaku triangulasi design thinking emphatise ideate prototype test mind map",
    sources: [
      { id: "dgm-kerangka", location: "Slide 3–19", snippet: "Double Diamond, segmentasi 4 aspek (Demografi, Geografi, Psikografi, Perilaku), Audience/Product Board, Triangulasi Observasi, Keyword -> Moodboard, Design Thinking Stanford, Brainstorming & Mind Map." },
      { id: "dgm-ideate", location: "Modul Ideate", snippet: "Pengembangan gagasan kreatif dan eksplorasi solusi alternatif berbasis masalah pengguna." }
    ],
    sections: [
      {
        workedExample: {"title":"Uji masalah sebelum mendesain","problem":"Mahasiswa sering salah memilih ruang praktikum pada poster.","steps":["Amati cara pembaca mencari lokasi. Pisahkan fakta salah ruang dari dugaan warna kurang menarik.","Rumuskan masalah spesifik lalu buat dua tata letak dengan lokasi berbeda.","Uji dengan tugas yang sama. Bandingkan waktu menemukan ruang dan jumlah jawaban benar.","Mengapa memilih poster paling disukai belum menjawab masalah awal?"]},
        heading: "Model Double Diamond & 5 Fase Design Thinking",
        type: "flow",
        steps: [
          { title: "1. Discover / Empathise", body: "Riset pengguna & observasi lapangan tanpa asumsi.", pill: "Temuan" },
          { title: "2. Define", body: "Sintesis masalah inti, persona & keyword visual.", pill: "Masalah" },
          { title: "3. Develop / Ideate", body: "Brainstorming, Mind Map, sketsa & opsi konsep.", pill: "Solusi" },
          { title: "4. Deliver / Prototype+Test", body: "Buat prototipe murah, uji coba & iterasi.", pill: "Iterasi" }
        ],
        detail: "Slide Kerangka Desain menegaskan Design Thinking bersifat non-linear dan berulang: hasil uji coba (Test) dapat membawa desainer kembali menyempurnakan definisi masalah maupun prototipe."
      },
      {
        heading: "4 Dimensi Segmentasi Audiens (Mengenal Pasar)",
        type: "cards",
        items: [
          { title: "👤 Demografi", body: "Usia, gender, pendapatan, pendidikan, pekerjaan, kelas sosial, jumlah keluarga." },
          { title: "🗺️ Geografi", body: "Tempat tinggal, kota/pinggir kota/pedesaan, ukuran kota." },
          { title: "💭 Psikografi", body: "Sikap, nilai hidup, gaya hidup, hobi, cara pandang." },
          { title: "🛒 Perilaku", body: "Siklus pengguna, skenario penggunaan, pertimbangan manfaat." }
        ],
        detailPoints: [
          "Triangulasi Observasi menggabungkan 3 sudut: (1) mengenal pengguna, (2) mengamati produk/jasa sejenis (kompetitor), dan (3) mengalami produk/jasa secara langsung.",
          "Temuan triangulasi disaring menjadi Keyword (kata kunci) yang mengarahkan kurasi visual di Moodboard."
        ]
      }
    ],
    flashcards: [
      { front: "4 Tahap Double Diamond", back: "Discover (Research), Define (Synthesis), Develop (Ideation), dan Deliver (Implementation)." },
      { front: "5 Fase Design Thinking Stanford", back: "Empathise, Define, Ideate, Prototype, dan Test (sifat non-linear / berulang)." },
      { front: "4 Dimensi Segmentasi Audiens", back: "Demografi, Geografi, Psikografi, dan Perilaku." },
      { front: "3 Sudut Triangulasi Observasi", back: "Mengenal pengguna, mengamati produk/jasa sejenis, dan mengalami langsung produk/jasa." }
    ],
    quiz: [
      { q: "Tahap Double Diamond yang berfokus menyintesis temuan riset menjadi rumusan masalah yang jelas adalah...", opts: ["A. Define","B. Deliver","C. Print","D. Discover"], ans: "A", why: ["","Deliver berfokus pada penyelesaian dan penyampaian solusi setelah masalah dirumuskan.","Print adalah kegiatan produksi, bukan tahap baku Double Diamond.","Discover memperluas pengumpulan temuan sebelum tim menyaringnya menjadi rumusan masalah."], exp: "Define menyaring temuan mentah dari fase Discover menjadi problem statement.", sec: 0 },
      { q: "Gaya hidup, hobi, sikap, dan nilai hidup audiens termasuk dalam dimensi segmentasi...", opts: ["A. Hardware","B. Psikografi","C. Geografi","D. Demografi"], ans: "B", exp: "Psikografi memetakan aspek psikologis dan gaya hidup konsumen.", sec: 1, why: ["Hardware bukan kategori dimensi segmentasi audiens dalam riset desain.","","Geografi mengelompokkan audiens berdasarkan lokasi wilayah seperti kota atau iklim.","Demografi mencakup data objektif seperti usia, jenis kelamin, pendidikan, dan pendapatan."] },
      { q: "Manakah urutan yang benar dari 5 fase Design Thinking menurut Stanford?", opts: ["A. Test -> Prototype -> Ideate -> Define -> Empathize","B. Ideate -> Define -> Empathize -> Prototype -> Test","C. Define -> Test -> Empathize -> Ideate -> Prototype","D. Empathize -> Define -> Ideate -> Prototype -> Test"], ans: "D", exp: "Menurut model Stanford Design Thinking: Empathize -> Define -> Ideate -> Prototype -> Test.", sec: 0, why: ["Urutan ini terbalik; pengujian dilakukan setelah purwarupa dibuat, bukan di awal.","Ideate dan Define tidak bisa dilakukan sebelum memahami pengguna lewat Empathize.","Pengujian tidak dilakukan sebelum memahami pengguna dan menghasilkan ide/purwarupa.",""] },
      { q: "Apa fungsi utama merumuskan 'Keyword' setelah melakukan triangulasi observasi?", opts: ["A. Menghapus seluruh catatan observasi kompetitor yang dinilai kurang relevan","B. Menjadi jembatan inspirasi yang mengarahkan warna, tipografi, dan moodboard","C. Menetapkan tarif jasa desain akhir beserta jadwal pengiriman barang klien","D. Mengganti judul laporan akhir serta mempermudah pengarsipan file PDF proyek"], ans: "B", exp: "Keyword memastikan arah visual selaras dengan temuan riset.", sec: 0, why: ["Observasi kompetitor tetap disimpan sebagai pembanding, bukan dihapus oleh Keyword.","","Tarif jasa dan logistik pengiriman berada di dokumen penawaran/kontrak, bukan fungsi Keyword.","Keyword memandu arah estetika visual, bukan sekadar penamaan berkas PDF."] }
    ],
    essays: [
      {
        case: "Mengapa desainer tidak boleh langsung melompat ke tahap menggambar logo di CorelDRAW sebelum melakukan Empathise dan Define?",
        points: [
          "Tanpa riset audiens dan kompetitor, desain hanya berdasar selera pribadi desainer dan berisiko tidak relevan dengan pasar.",
          "Iterasi konsep di tahap Define/sketsa jauh lebih cepat dan murah dibanding merevisi karya final yang sudah jadi."
        ]
      }
    ]
  },
  {
    id: "dg03",
    code: "DG 03",
    lec: "Materi Poster & Infografis",
    title: "Tipografi, Komposisi Poster, Aturan 60–30–10 & Infografis",
    color: "linear-gradient(135deg, #e11d48 0%, #f59e0b 100%)",
    summary: "Prinsip hierarki visual pada poster (Headline/Subhead/Body/CTA), keseimbangan ruang napas, aturan proporsi warna 60–30–10, dan penyajian data ringkas dalam infografis.",
    keywords: "tipografi poster hierarki visual kontras wcag 60-30-10 infografis whitespace",
    sources: [
      { id: "dgm-poster", location: "Materi Poster", snippet: "Prinsip kejelasan pesan, hierarki ukuran teks, fokus visual, dan keterbacaan jarak jauh pada poster." },
      { id: "dgm-infog", location: "Referensi Infografis", snippet: "Visualisasi poin data, urutan bernomor, persentase, dan alur visual agar informasi cepat dipindai." },
      { id: "dgm-brief-tahu", location: "Slide 5", snippet: "Penerapan proporsi 60% netral (#FFF8EB), 30% identitas (#D62828 & #F7B801), dan 10% aksen (#F77F00)." }
    ],
    sections: [
      {
        workedExample: {"title":"Atur penekanan poster","problem":"Poster acara harus menonjolkan tanggal pendaftaran.","steps":["Gunakan latar dominan yang tenang dan satu warna pendukung untuk kelompok informasi.","Batasi warna aksen pada tanggal dan aksi utama. Proporsi 60–30–10 hanya panduan awal.","Lihat poster dalam ukuran kecil dan tanpa warna. Jika tanggal hilang, ubah ukuran atau bobot huruf.","Apakah aksen masih efektif bila semua elemen memakai warna yang sama?"]},
        heading: "Prinsip Poster & Aturan Warna 60–30–10",
        type: "cards",
        items: [
          { title: "60% Dominan Netral", body: "Menjadi latar dan ruang napas agar teks mudah dibaca (contoh menu Tahu Boss: #FFF8EB)." },
          { title: "30% Warna Identitas", body: "Membangun karakter utama merek pada header/judul (Merah #D62828 & Kuning #F7B801)." },
          { title: "10% Warna Aksen", body: "Menyorot elemen penting seperti tombol CTA, badge promo, atau ikon kunci." },
          { title: "Hierarki Tipografi", body: "Headline paling besar & tegas, subhead penjelas, body ringkas, CTA mudah dilihat." }
        ],
        pitfalls: [
          { wrong: "Mengisi setiap sudut poster dengan teks penuh dan lebih dari 4 jenis font berbeda.", why: "Mata audiens kebingungan menentukan titik mulai membaca dan gagal menangkap pesan dalam 3 detik.", fix: "Batasi 2–3 keluarga font dan pertahankan ruang kosong (whitespace)." }
        ]
      }
    ],
    flashcards: [
      { front: "Aturan Warna 60–30–10", back: "60% latar netral dominan, 30% warna sekunder/identitas brand, 10% warna aksen (CTA/sorotan)." },
      { front: "Rasio Kontras WCAG AA (Teks Normal)", back: "Minimal 4,5:1 antara warna teks dan warna latar (AAA = minimal 7:1)." },
      { front: "Tujuan Whitespace (Ruang Kosong)", back: "Bukan ruang terbuang, melainkan ruang napas visual untuk meningkatkan keterbacaan & fokus." },
      { front: "Fungsi Infografis", back: "Merangkum data, urutan langkah, atau statistik menjadi visual yang jauh lebih cepat dipindai dibanding paragraf." }
    ],
    quiz: [
      { q: "Pada aturan warna 60–30–10 untuk desain daftar menu UMKM, porsi 60% sebaiknya diisi oleh...", opts: ["A. Garis tepi tebal","B. Warna neon berkedip","C. Semua warna pelangi","D. Latar netral"], ans: "D", exp: "Porsi dominan netral menjaga kebersihan visual dan keterbacaan harga.", sec: 0, why: ["Garis tepi tebal tidak mengisi porsi bidang latar dominan 60%.","Warna neon berlebihan melelahkan mata dan mengganggu keterbacaan daftar menu.","Memakai semua warna pelangi merusak hierarki dan menghilangkan fokus pembaca.",""] },
      { q: "Rasio kontras minimum standar WCAG 2.1 level AA untuk teks ukuran normal adalah...", opts: ["A. 4,5 : 1","B. 1,5 : 1","C. 2,0 : 1","D. 12 : 1"], ans: "A", why: ["","Pada rasio 1,5 banding 1, selisih terang teks dan latar masih jauh di bawah ambang.","Dua banding satu masih di bawah persyaratan untuk teks normal maupun besar.","Dua belas banding satu melampaui persyaratan, tetapi yang diminta adalah batas minimum."], exp: "WCAG AA menetapkan kontras minimal 4,5:1 untuk teks biasa dan 3:1 untuk teks besar.", sec: 0 },
      { q: "Jumlah keluarga font ideal dalam satu poster agar tetap konsisten dan rapi umumnya adalah...", opts: ["A. 7–8 font berbeda","B. Acak per kalimat","C. 1 jenis saja semua sama ukuran","D. 2–3 keluarga huruf"], ans: "D", exp: "Membatasi font menjaga kohesi visual sekaligus memberi variasi hierarki.", sec: 0, why: ["Terlalu banyak keluarga font membuat poster tampak berantakan dan tidak konsisten.","Mengganti font secara acak tiap kalimat menghilangkan hierarki visual.","Satu ukuran seragam untuk semua teks membuat judul dan detail sulit dibedakan.",""] },
      { q: "Mengapa elemen promo atau tombol aksi (CTA) diberi porsi warna 10% yang kontras?", opts: ["A. Agar kontras judul utama dan seluruh paragraf isi dapat dikurangi drastis","B. Agar warna promo tetap tersamar di latar belakang dan tidak mendominasi mata","C. Agar langsung menarik perhatian mata secara terarah sebagai focal point","D. Agar pemakaian tinta CMYK pada mesin cetak offset menjadi jauh lebih hemat"], ans: "C", exp: "Aksen langka lebih menonjol dibanding jika seluruh halaman memakai warna terang.", sec: 0, why: ["Kontras judul dan paragraf isi tetap harus tinggi demi keterbacaan WCAG.","Elemen CTA justru harus menonjol dan mudah ditemukan, bukan tersamar.","","Porsi 10% adalah prinsip psikologi fokus visual, bukan semata penghematan tinta offset."] }
    ],
    essays: [
      {
        case: "Pada desain banner pinggir jalan Tahu Boss, mengapa proporsi warna merah & kuning justru boleh dibalik menjadi dominan dibandingkan pada daftar menu?",
        points: [
          "Konteks pandang berbeda: banner pinggir jalan perlu mencolok dan menarik perhatian pengendara dari jarak jauh dalam hitungan detik.",
          "Daftar menu dibaca dari jarak dekat dengan banyak teks harga sehingga butuh latar krem netral 60% agar tidak melelahkan mata."
        ]
      }
    ]
  },
  {
    id: "dg04",
    code: "DG 04",
    lec: "Studi Kasus Brief",
    title: "Client Brief vs Project Brief & Rebranding Tahu Boss",
    color: "linear-gradient(135deg, #d97706 0%, #be123c 100%)",
    summary: "Membedakan dokumen Client Brief (kebutuhan & mandat klien) dengan Project Brief (penerjemahan strategis oleh desainer) memakai studi kasus UMKM Tahu Boss, Athaya Kids, dan Misha Story.",
    keywords: "client brief project brief tahu boss umkm moodboard keyword rebranding",
    sources: [
      { id: "dgm-brief-tahu", location: "Slide 2–8", snippet: "Tahu Boss: kepribadian 'kekeluargaan', wajib pertahankan warna merah & nama, target mahasiswa Rp10.000, keyword: Kekeluargaan, Otentik & Gurih, Merakyat & Juara." },
      { id: "dgm-brief-athaya", location: "Dokumen Client Brief", snippet: "Contoh format pengumpulan data profil klien, produk, target pasar, dan mandat visual UMKM." },
      { id: "dgm-brief-misha", location: "Client & Project Brief", snippet: "Transisi sistematis dari dokumen Client Brief ke strategi visual Project Brief." }
    ],
    sections: [
      {
        detail: "Client brief mencatat tujuan dan batasan dari klien. Project brief menerjemahkannya menjadi keluaran, kriteria penerimaan dan cara menguji rancangan.",
        workedExample: {"title":"Mengubah permintaan menjadi keputusan desain","problem":"Pemilik tahu ingin kemasannya mudah dikenali dan warna merah tetap dipakai. Apa yang perlu diserahkan?","steps":["Pisahkan tujuan (mudah dikenali) dari batasan (merah wajib ada).","Rumuskan keluaran, misalnya dua rancangan kemasan pada ukuran cetak sebenarnya. Gunakan posisi nama yang berbeda.","Letakkan tiap rancangan di antara produk pembanding. Catat apakah pembaca mengenali merek tanpa petunjuk."]},
        pitfalls: ["Jangan menganggap pilihan tim tentang ukuran huruf sebagai permintaan asli klien."],
        heading: "Perbedaan Client Brief vs Project Brief",
        type: "table",
        headers: ["Aspek", "Client Brief", "Project Brief"],
        rows: [
          ["Pembuat / Sudut Pandang", "Data mentah & kebutuhan langsung dari pemilik bisnis/klien", "Terjemahan kreatif & rencana eksekusi oleh desainer"],
          ["Isi Utama", "Profil usaha, masalah, target pasar, mandat wajib/pantangan, tenggat", "Keyword, makna warna, color palette HEX/RGB, moodboard, konsep & sketsa"],
          ["Contoh (Tahu Boss)", "Pantang menghilangkan warna merah; tampil kekeluargaan & ramah mahasiswa", "Palet #D62828, #F7B801, #F77F00, #FFF8EB, #3D1E10 + karakter tahu berjas & dasi"]
        ]
      },
      {
        heading: "Pelajaran Nyata Studi Kasus Tahu Boss",
        type: "cards",
        items: [
          { title: "01 Kekeluargaan", body: "Warm & approachable untuk mahasiswa perantau di Gondang/Mulawarman." },
          { title: "02 Otentik & Gurih", body: "Tradisi perajin Kebumen ('Menjaga Resep') & rasa kuat dibanding kompetitor." },
          { title: "03 Merakyat & Juara", body: "Kesan 'Boss' percaya diri namun harga tetap bersahabat (~Rp10.000)." }
        ]
      }
    ],
    flashcards: [
      { front: "Client Brief", back: "Dokumen informasi kebutuhan, profil, masalah, target pasar, dan batasan langsung dari klien." },
      { front: "Project Brief", back: "Terjemahan strategis desainer berisi keyword, representasi warna, palet, moodboard, hingga konsep sketsa." },
      { front: "Mandat Wajib Rebranding Tahu Boss", back: "Mempertahankan nama 'Tahu Boss', warna merah (mengingatkan pelanggan lama), dan eksistensi karakter logo." },
      { front: "Mengapa butuh 4 pilar Moodboard?", back: "Menyatukan arahan visual fotografi produk, suasana outlet, gaya tipografi, dan kemasan agar tim satu visi." }
    ],
    quiz: [
      { q: "Dokumen yang berisi daftar mandat klien seperti 'pantang menghilangkan warna merah' dan target daya beli berasal dari tahap...", opts: ["A. Final Print","B. Export SVG","C. Billing","D. Client Brief"], ans: "D", why: ["Final print adalah hasil akhir setelah pengarahan dan pengerjaan.","Ekspor SVG menentukan format berkas keluaran, bukan permintaan awal klien.","Billing merinci tagihan, bukan tujuan komunikasi atau batas desain.",""], exp: "Mandat dan batasan bisnis digali dari wawancara dalam Client Brief.", sec: 0 },
      { q: "Elemen berikut yang termasuk isi khas dari Project Brief (bukan sekadar wawancara mentah klien) adalah...", opts: ["A. Keyword, palet kode HEX/RGB, moodboard, serta konsep sketsa logo","B. Daftar lengkap harga jual produk dan profil anggaran belanja pemilik","C. Jadwal pencetakan kemasan, alamat vendor, dan laporan arus kas awal","D. Rekaman utuh wawancara klien dan keluhan harian operasional toko"], ans: "A", exp: "Project Brief menerjemahkan kebutuhan klien ke keputusan desain konkret.", sec: 0, why: ["","Harga jual dan profil anggaran adalah informasi mentah bisnis di tahap Client Brief.","Jadwal cetak, alamat vendor, dan arus kas termasuk dokumen operasional/produksi, bukan Project Brief kreatif.","Rekaman wawancara mentah adalah bahan awal dari klien sebelum diolah desainer."] },
      { q: "Dalam kasus Tahu Boss, alasan strategis tetap mempertahankan warna merah adalah...", opts: ["A. Memenuhi kewajiban aturan pemerintah untuk label kemasan makanan ringan","B. Meniru secara identik seluruh warna dan identitas visual pesaing terdekatnya","C. Menghindari penggunaan warna dingin agar tinta cetak satu warna lebih murah","D. Menjaga pengenalan merek lama serta psikologi selera makan dan rasa pedas"], ans: "D", exp: "Rebranding yang baik tidak memutus memori visual pelanggan setia.", sec: 1, why: ["Tidak ada kewajiban regulasi pemerintah yang mengharuskan kemasan tahu memakai warna merah.","Desain rebranding justru harus tampil berbeda dari pesaing, bukan meniru identik.","Pemilihan merah didasarkan pada ekuitas merek dan psikologi pangan, bukan sekadar biaya tinta satu warna.",""] },
      { q: "Apa fungsi utama Mood Board sebelum mulai menggambar vektor final?", opts: ["A. Menggantikan seluruh aset logo vektor final untuk kebutuhan cetak spanduk","B. Menetapkan spesifikasi ukuran kertas, gramasi cetak, dan biaya distribusi akhir","C. Menyamakan rasa visual, warna, fotografi, dan gaya tipografi bersama klien","D. Merangkum transkrip wawancara mentah serta struktur harga kompetitor pasar"], ans: "C", exp: "Moodboard mencegah revisi besar akibat salah persepsi gaya visual.", sec: 1, why: ["Mood Board adalah referensi arah gaya, bukan aset produksi cetak akhir.","Spesifikasi gramasi kertas dan biaya distribusi masuk ke dokumen spesifikasi produksi cetak.","","Transkrip wawancara dan harga pasar adalah dokumen riset/Client Brief, bukan Mood Board."] }
    ],
    essays: [
      {
        case: "Seorang pemilik kafe meminta 'logo yang keren saja' tanpa data target pasar. Pertanyaan kunci apa yang harus kamu gali untuk menyusun Client Brief?",
        points: [
          "Keunggulan unik produk (USP), kepribadian brand yang diinginkan, dan kompetitor utama di sekitar lokasi.",
          "Target audiens (usia, daya beli, gaya hidup), elemen wajib/pantangan, media cetak/digital utama, dan tenggat rilis."
        ]
      }
    ]
  },
  {
    id: "dg05",
    code: "DG 05",
    lec: "Materi Logo",
    title: "Perancangan Logo: 7 Jenis, Fungsi, 6 Kriteria & GSM",
    color: "linear-gradient(135deg, #9f1239 0%, #4338ca 100%)",
    summary: "Etimologi logo (Yunani 'logos'), 7 jenis logo (Letter Mark, Wordmark, Pictorial, Combination, Abstrak, Maskot, Lambang), 5 fungsi, 6 kriteria logo unggul, dan peran Graphic Standard Manual (GSM).",
    keywords: "logo logos logotype lettermark wordmark pictorial combination abstrak maskot lambang kriteria sederhana unik gsm",
    sources: [
      { id: "dgm-logo", location: "Slide 2–23", snippet: "Logos = budi/pikiran/akal/kata. Jenis: Letter Mark, Wordmark, Pictorial, Combination, Abstrak, Maskot, Lambang. 6 Kriteria: Sederhana, Unik, Mudah diingat, Serba guna, Sesuai masyarakat, Tahan lama." }
    ],
    sections: [
      {
        workedExample: {"title":"Uji logo satu warna","problem":"Logo bergantung pada dua bidang berbeda warna yang saling bersentuhan.","steps":["Buat simulasi logo dalam satu tinta. Amati apakah kedua bidang menyatu.","Tambahkan ruang negatif sebagai pemisah lalu uji kembali pada ukuran stempel.","Catat versi satu warna, ukuran minimum dan ruang aman dalam pedoman identitas.","Mengapa tampilan bagus pada layar besar belum cukup?"]},
        heading: "7 Jenis Logo & Contoh Nyatanya (Slide 4–12)",
        type: "table",
        headers: ["Jenis Logo", "Ciri Utama", "Contoh Brand"],
        rows: [
          ["Letter Mark (Monogram)", "Inisial 2–4 huruf dari nama panjang", "CNN, HBO, NASA, IBM"],
          ["Wordmark", "Seluruh nama brand dengan tipografi unik", "Disney, Coca-Cola, Facebook"],
          ["Pictorial Mark", "Ikon/simbol grafis representatif", "Nike, Apple, Twitter"],
          ["Combination Mark", "Gabungan teks + simbol/abstrak/maskot", "Doritos, Burger King, Lacoste"],
          ["Logo Abstrak", "Bentuk geometris non-harfiah", "Adidas, BP, Pepsi"],
          ["Maskot", "Karakter ramah & cerah (daya tarik keluarga)", "KFC (Kolonel Sanders), Alfamart (Albi)"],
          ["Lambang (Emblem)", "Teks terkurung di dalam segel/lencana", "Komunitas, kampus, otomotif, instansi"]
        ]
      },
      {
        heading: "6 Kriteria Logo Unggul & Fungsi GSM",
        type: "chips",
        chips: [
          ["1. Sederhana", "cepat dikenali & tidak rumit"],
          ["2. Unik", "berbeda jelas dari kompetitor"],
          ["3. Mudah Diingat", "melekat tanpa penjelasan panjang"],
          ["4. Serba Guna", "tajam di stempel, faktur, akrilik, favicon"],
          ["5. Sesuai Masyarakat", "mencerminkan nilai/posisi brand"],
          ["6. Tahan Lama", "tak mudah basi mengikuti tren sesaat"]
        ],
        detail: "Graphic Standard Manual (GSM) membakukan aturan pemakaian logo: rasio grid, clear space (ruang aman), ukuran cetak minimum, kode warna (HEX/RGB/CMYK), tipografi resmi, serta larangan distorsi (melarang meregangkan/mengganti warna sembarangan)."
      }
    ],
    flashcards: [
      { front: "Asal kata Logo", back: "Bahasa Yunani kuno 'Logos' (budi, pikiran, akal, kata) serta istilah 'logotype'." },
      { front: "Letter Mark vs Wordmark", back: "Letter Mark memakai inisial 2–4 huruf (NASA/IBM); Wordmark memakai nama penuh brand (Disney/Coca-Cola)." },
      { front: "6 Kriteria Logo (Materi Logo)", back: "Sederhana, Unik, Mudah diingat, Serba guna, Sesuai dengan masyarakat, dan Tahan lama." },
      { front: "Isi penting GSM", back: "Aturan clear space, ukuran minimum, variasi warna/monokrom, palet resmi, tipografi, dan contoh penggunaan salah." }
    ],
    quiz: [
      { q: "Logo IBM, CNN, dan NASA yang menggunakan 2–4 huruf inisial termasuk jenis...", opts: ["A. Maskot","B. Monogram","C. Abstrak","D. Wordmark"], ans: "B", why: ["Maskot memakai figur atau karakter sebagai identitas.","","Logo abstrak bertumpu pada bentuk simbolis. Petunjuk soal berupa inisial.","Wordmark umumnya menampilkan nama secara utuh. Contoh soal menonjolkan singkatan."], exp: "Monogram/Letter Mark meringkas nama panjang menjadi inisial.", sec: 0 },
      { q: "Kriteria logo yang menuntut logo tetap jelas saat dicetak di stempel kecil, faktur hitam-putih, maupun papan akrilik disebut...", opts: ["A. Serba Guna (Versatile)","B. Eksklusif","C. Rumit","D. Musiman"], ans: "A", exp: "Logo serba guna fleksibel di berbagai ukuran dan media.", sec: 1, why: ["","Eksklusif berarti tampak khas dan tidak mudah tertukar dengan pesaing, bukan soal fleksibilitas media.","Logo yang rumit justru hancur detailnya saat diperkecil ke stempel atau faktur.","Logo yang baik dirancang tahan lama (timeless), bukan sekadar mengikuti tren musiman."] },
      { q: "Mengapa karakter maskot seperti Kolonel Sanders (KFC) atau Albi (Alfamart) efektif untuk branding ritel/F&B?", opts: ["A. Mampu menggantikan kebutuhan panduan warna dan tipografi resmi perusahaan","B. Memudahkan pencetakan satu warna pada ukuran stempel kecil di bawah 5 mm","C. Menjamin seluruh elemen visual otomatis lolos standar aksesibilitas kontras","D. Membangun karakter ceria, akrab, dan menarik perhatian segmen keluarga/anak"], ans: "D", exp: "Maskot seperti Kolonel Sanders (KFC) dan Albi si lebah (Alfamart) menghadirkan sosok ramah sebagai duta visual brand (catatan: logotype teks utama Alfamart tetap dipakai bersama maskotnya).", sec: 0, why: ["Maskot tetap memerlukan panduan warna, jarak aman, dan tipografi resmi di dalam GSM.","Detail karakter maskot justru lebih sulit direduksi di stempel super kecil dibanding ikon sederhana.","Pemakaian maskot tidak otomatis menjamin rasio kontras warna memenuhi standar aksesibilitas.",""] },
      { q: "Dokumen panduan resmi yang menjaga agar logo tidak ditarik gepeng atau diubah warnanya sembarangan oleh percetakan disebut...", opts: ["A. Creative Mood Board Deck (CMBD)","B. Graphic Standard Manual (GSM)","C. Print Production Work Order (PPWO)","D. Software Requirements Specification (SRS)"], ans: "B", exp: "GSM membakukan identitas visual di seluruh media.", sec: 1, why: ["Mood Board hanya menyelaraskan arah visual awal sebelum desain final dibakukan.","","Work Order hanya surat perintah kerja produksi cetak, bukan panduan standar merek.","SRS adalah dokumen spesifikasi kebutuhan perangkat lunak, bukan panduan identitas visual."] }
    ],
    essays: [
      {
        case: "Sebuah logo UMKM penuh gradasi 8 warna dan garis tipis sangat halus. Kriteria logo mana yang dilanggar dan bagaimana perbaikannya?",
        points: [
          "Melanggar kriteria Sederhana, Mudah Diingat, dan Serba Guna (detail tipis dan gradasi hilang saat disablon 1 warna atau diperkecil menjadi ikon profil).",
          "Perbaikan: sederhanakan menjadi bentuk solid berani, sediakan versi 1 warna (monokrom hitam/putih), dan uji pada ukuran 16–32 px."
        ]
      }
    ]
  },
  {
    id: "dg06",
    code: "DG 06",
    lec: "Laporan Kemasan",
    title: "Analisis Kemasan Produk & Psikologi Visual Ritel",
    color: "linear-gradient(135deg, #be123c 0%, #0f766e 100%)",
    summary: "Strategi Point of Purchase pada rak minimarket: Planogram Eye-Level Placement, Color Blocking, Lighting, Pricing Strategy, dan teori kognitif Von Restorff Effect.",
    keywords: "kemasan planogram eye-level color blocking lighting pricing strategy von restorff effect ritel",
    sources: [
      { id: "dgm-kemasan", location: "Bagian A–B", snippet: "Observasi chiller minimarket: zona emas eye-level, color blocking, pantulan LED, label promo kuning, dan Von Restorff Effect (tampil beda dari category norms)." }
    ],
    sections: [
      {
        detail: "Perbedaan visual menarik perhatian karena konteks di sekitarnya. Kontras dengan pesaing dan keterbacaan nama produk perlu diuji secara terpisah.",
        workedExample: {"title":"Menguji kemasan di rak","problem":"Di rak penuh kopi cokelat, kaleng biru terlihat lebih dulu. Apakah rancangan itu berhasil?","steps":["Buat dua versi dengan tata letak sama. Ubah hanya warna kaleng agar pengaruh warna dapat diamati.","Acak posisi setiap versi di rak. Tanyakan produk mana yang terlihat pertama, lalu minta pembaca menyebut merek dan varian.","Jika kaleng menarik perhatian tetapi namanya keliru dibaca, pertahankan pembeda warna dan uji lagi hierarki tulisan."]},
        pitfalls: ["Terlihat paling cepat tidak membuktikan orang memahami produk atau ingin membelinya."],
        heading: "5 Teknik Visual Ritel & Efek Von Restorff",
        type: "cards",
        items: [
          { title: "👁️ Eye-Level Placement", body: "Rak tengah sejajar mata = zona emas konversi tertinggi (tanpa menunduk/berjinjit)." },
          { title: "🟦 Color Blocking", body: "Pengelompokan merek/ukuran membentuk blok warna rapi agar otak cepat memindai." },
          { title: "💡 Lighting (LED)", body: "Pantulan cahaya pada kaleng metalik menciptakan kesan dingin, segar, dan premium." },
          { title: "🏷️ Pricing Strategy", body: "Label harga kuning mencolok memicu urgensi visual terhadap promo." },
          { title: "⚡ Von Restorff Effect", body: "Kemasan yang kontras keluar dari warna aman kategori (mis. biru muda di tengah cokelat kopi) paling cepat dilihat & diingat.", highlight: true }
        ]
      }
    ],
    flashcards: [
      { front: "Zona Emas Planogram", back: "Rak sejajar mata (eye-level) karena minim usaha fisik konsumen dan memiliki tingkat perhatian tertinggi." },
      { front: "Color Blocking di Rak", back: "Menyusun produk sejenis dalam blok warna homogen agar cepat dipindai mata." },
      { front: "Von Restorff Effect (Isolation Effect)", back: "Objek yang secara visual berbeda mencolok dari lingkungan sekitarnya jauh lebih mudah diperhatikan dan diingat." },
      { front: "Category Norms Warna Kopi", back: "Warna aman dominan seperti cokelat, hitam, atau krem; keluar dari norma dapat menciptakan pembeda kuat." }
    ],
    quiz: [
      { q: "Di deretan minuman kopi bernuansa cokelat gelap, satu kaleng biru muda langsung mencuri perhatian pertama. Fenomena ini dijelaskan oleh...", opts: ["A. Waterfall","B. De Morgan Law","C. Von Restorff Effect","D. Pareto 80/20"], ans: "C", why: ["Waterfall membahas urutan pengerjaan proyek, bukan persepsi visual.","Hukum De Morgan membahas operasi logika.","","Pareto membahas konsentrasi hasil pada sebagian faktor, bukan daya tarik objek yang berbeda."], exp: "Von Restorff Effect menyatakan elemen unik di tengah keseragaman lebih mudah menarik perhatian dan diingat.", sec: 0 },
      { q: "Area rak yang disebut 'zona emas' dalam penataan planogram ritel adalah...", opts: ["A. Lantai paling bawah","B. Rak setinggi mata","C. Rak paling tinggi","D. Belakang gudang"], ans: "B", exp: "Posisi sejajar mata menghasilkan visibilitas dan konversi tertinggi.", sec: 0, why: ["Rak paling bawah memerlukan pembeli menunduk sehingga visibilitasnya rendah.","","Rak paling atas sulit dijangkau dan sering terlewat dari garis pandang alami.","Belakang gudang adalah area penyimpanan stok, bukan area pajang pengunjung."] },
      { q: "Tujuan penggunaan teknik Color Blocking pada etalase lemari pendingin adalah...", opts: ["A. Mengurangi pantulan cahaya lampu lemari pendingin pada botol kemasan kaca","B. Memudahkan otak pengunjung memindai kategori dan merek secara lebih cepat","C. Menyamaratakan seluruh warna kemasan agar tampak seragam dari kejauhan","D. Menyamarkan batas antara satu merek dan merek kompetitor di rak yang sama"], ans: "B", exp: "Blok warna teratur mempercepat pencarian visual pelanggan.", sec: 0, why: ["Color Blocking tidak berkaitan dengan optik pantulan cahaya pada pintu kaca.","","Blok warna justru membedakan tiap merek/varian ke kelompok kontras, bukan menyeragamkan semuanya.","Color Blocking memperjelas batas visual antarmerek agar pelanggan mudah membedakannya."] },
      { q: "Fungsi label harga kuning menyala di antara label putih standar adalah...", opts: ["A. Menggantikan fungsi logo merek utama pada setiap rak penjualan toko","B. Menurunkan tingkat kontras teks sehingga harga normal lebih menonjol","C. Menciptakan urgensi perhatian cepat pada produk promo harga khusus","D. Menyesuaikan warna rak display agar serasi dengan warna botol minuman"], ans: "C", exp: "Kontras warna label promo menandai penawaran spesial secara instan.", sec: 0, why: ["Label harga hanya penanda promosi penjualan, tidak menggantikan logo merek.","Label kuning kontras justru menaikkan perhatian pada harga promo, bukan menonjolkan harga normal.","","Warna kuning menyala sengaja dibuat kontras terhadap rak, bukan disamakan warnanya."] }
    ],
    essays: [
      {
        case: "Kamu merancang kemasan produk teh botol baru yang akan bersaing di rak minimarket penuh warna hijau dan cokelat. Bagaimana menerapkan Von Restorff Effect secara bijak?",
        points: [
          "Pilih aksen warna pembeda yang tetap relevan dengan rasa produk (mis. putih bersih dengan aksen oranye/biru dingin) agar tidak tampak asing atau tidak enak.",
          "Pastikan hierarki nama merek, varian rasa, dan klaim utama tetap terbaca jelas dalam 2 detik dari jarak pandang lorong."
        ]
      }
    ]
  }
];
