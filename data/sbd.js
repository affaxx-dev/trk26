window.PORTAL_DATA.modules.sbd = [
  {
    id: "home",
    isOverview: true,
    code: "Peta SBD",
    lec: "Database 1",
    title: "Peta Konsep Sistem Basis Data (14 Modul Sesuai RPS & Oracle Academy)",
    color: "linear-gradient(135deg, #065f46 0%, #0d9488 100%)",
    summary: "Panduan belajar lengkap mata kuliah Database 1 (432-241-107, Wiktasari, S.T., M.Kom) yang dipecah menjadi 14 modul fokus mengikuti RPS 16 pertemuan dan Oracle Academy DD + DP, lengkap dengan Lab Praktik ERD interaktif.",
    keywords: "sbd sistem basis data database 1 oracle academy dd dp erd sql select join subquery dml ddl constraints tcl views sequence index synonym privileges regexp",
    sources: [
      { id: "sbd-rps", location: "Pertemuan 1–16", snippet: "Struktur 14 modul Database 1 (DD + DP) sesuai RPS D4 TRK Polines." },
      { id: "sbd-schema", location: "Skema APEX", snippet: "Skema HR, DJs on Demand, Global Fast Foods, dan World Factbook." }
    ],
    sections: [
      {
        heading: "Peta 14 Modul Fokus (Paruh 1: Database Design • Paruh 2: SQL Programming)",
        type: "table",
        headers: ["Modul", "Fokus Bahasan (RPS & Oracle Academy)", "Inti Materi"],
        rows: [
          ["Lab ERD", "Praktik Interaktif ERD & Generator SQL", "Kanvas Drag & Drop, Crow's Foot, ERDish otomatis, Generate DDL"],
          ["Modul 01", "Mg 1 • Pengantar Database & Data Modeling", "Data vs Informasi, DBMS, Information Requirements, Conceptual vs Physical"],
          ["Modul 02", "Mg 2 • Entity, Attribute, UID & Dasar ERD", "Entity vs Instance, simbol # * o, Optionality, Cardinality, ERDish"],
          ["Modul 03", "Mg 3 • Matrix, Subtype, Arc & Business Rules", "Matrix Diagram, Supertype–Subtype, Exclusive Arc, Structural vs Procedural"],
          ["Modul 04", "Mg 4 • CRUD Matrix, Historical Data & Readability", "Validasi CRUD, Historical Time/Price Modeling, Drawing Conventions"],
          ["Modul 05", "Mg 5 • Relational Concepts, Normalisasi & Mapping", "PK/FK/UK, Entity & Referential Integrity, 1NF–3NF, Basic/Rel/Subtype Mapping"],
          ["Modul 06", "Mg 6 • SQL Retrieval: SELECT, WHERE & ORDER BY", "Alias, ||, DISTINCT, BETWEEN/IN/LIKE/IS NULL, prioritas operator, Quality Query"],
          ["Modul 07", "Mg 7 • Single-Row Functions & Konversi", "DUAL, Character, Number, Date, TO_CHAR/TO_DATE, NVL/NVL2/COALESCE/CASE"],
          ["Modul 08", "Mg 7 • Group Functions, GROUP BY & HAVING", "SUM/AVG/COUNT/STDDEV, aturan GROUP BY, WHERE vs HAVING, ROLLUP/CUBE"],
          ["Modul 09", "Mg 9 • Multi-Table JOINs (ANSI SQL)", "CROSS, NATURAL, USING, ON, 3-Table Join, Nonequijoin, LEFT/RIGHT/FULL OUTER"],
          ["Modul 10", "Mg 10 • Self-Join, Hierarchical & Subqueries", "Self-Join, START WITH/CONNECT BY, IN/ANY/ALL, NOT IN+NULL, EXISTS, WITH"],
          ["Modul 11", "Mg 11–12 • DML: INSERT, UPDATE, DELETE & MERGE", "INSERT subquery, UPDATE/DELETE correlated, FOR UPDATE, DEFAULT, MERGE, Multi-Table"],
          ["Modul 12", "DP 13–14 • DDL & 5 Constraints Oracle", "Tipe data Oracle, CREATE/ALTER/DROP/TRUNCATE, PK/FK/UK/CHECK/NOT NULL, CASCADE"],
          ["Modul 13", "Mg 13–14 • Transactions (TCL) & Views + Top-N", "ACID, COMMIT/ROLLBACK/SAVEPOINT, Implicit Commit, Simple/Complex View, ROWNUM"],
          ["Modul 14", "Mg 15 • Sequences, Indexes, Synonyms, DCL & RegExp", "NEXTVAL/CURRVAL, Gaps, Function-Based Index, Public Synonym, GRANT/REVOKE, REGEXP_LIKE"]
        ],
        detail: "Setiap modul kini berdiri sendiri per topik inti agar nyaman dipakai belajar dari nol maupun review bertahap menjelang UTS (Modul 01–08) dan UAS (Modul 09–14)."
      },
      {
        heading: "Skema Tabel Praktikum Oracle Academy (SQL_Schema.sql)",
        type: "cards",
        items: [
          { title: "👔 HR Schema", body: "employees, departments, jobs, job_history, job_grades, locations, countries, regions." },
          { title: "🎧 DJs on Demand", body: "d_clients, d_events, d_packages, d_themes, d_venues, d_partners, d_cds, d_songs, d_play_list_items." },
          { title: "🍔 Global Fast Foods", body: "f_customers, f_orders, f_order_lines, f_food_items, f_staffs, f_shifts, f_shift_assignments." },
          { title: "🌍 World Factbook", body: "wf_countries, wf_world_regions, wf_currencies, wf_languages, wf_spoken_languages." }
        ],
        detail: "Keempat skema ini merupakan basis data standar praktikum Oracle Academy di APEX; gunakan nama tabel dan kolomnya saat berlatih menulis query."
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "lab-erd",
    code: "Lab ERD",
    lec: "Praktik Interaktif",
    title: "Lab Praktik Membuat ERD & Generator Oracle SQL",
    color: "linear-gradient(135deg, #0d9488 0%, #2563eb 100%)",
    summary: "Kanvas interaktif untuk praktik membuat Entity Relationship Diagram (notasi Oracle Barker / Crow's Foot): tambah entitas & atribut (#, *, o), seret posisi kotak, hubungkan relasi (Optionality & Cardinality), validasi kalimat ERDish otomatis, hingga generate skrip CREATE TABLE Oracle SQL!",
    keywords: "lab praktik erd builder interaktif drag drop crow foot erdish generate sql ddl create table",
    sections: [
      {
        heading: "Kanvas ERD Interaktif (Drag & Drop + ERDish + SQL Mapping)",
        type: "erd-lab",
        preset: "gas",
        detail: "Gunakan preset Toko Gas & Air Mineral, HR Oracle Academy, atau Perpustakaan Kampus (M:M) untuk mencoba langsung, atau klik Kosongkan untuk membuat ERD tugasmu dari nol. Saat ada relasi M:M, tab Generate Oracle SQL DDL otomatis memecahnya menjadi Intersection Table sesuai aturan Modul 05!"
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "s01",
    code: "Modul 01",
    lec: "DD 1–2 (Mg 1)",
    title: "Pengantar Basis Data & Data Modeling",
    color: "linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)",
    summary: "Memahami perbedaan data vs informasi, peran DBMS dan basis data relasional dalam sistem informasi, analisis kebutuhan informasi, serta perbedaan Conceptual vs Physical Data Model.",
    keywords: "data informasi dbms rdbms database modeling information requirements conceptual model physical model sdlc",
    sources: [
      { id: "sbd-dd1", location: "Section 1", snippet: "Perbedaan data vs informasi, peran DBMS/RDBMS, dan pemodelan konseptual menuju fisik." },
      { id: "sbd-rps", location: "Minggu 1", snippet: "Pengantar basis data dan analisis Information Requirements." }
    ],
    sections: [
      {
        heading: "Data vs Informasi & Peran RDBMS",
        type: "cards",
        items: [
          { title: "🧱 Data (Fakta Mentah)", body: "Nilai mentah tanpa konteks, misal angka '43326099', '85', atau teks 'TI'." },
          { title: "💡 Informasi (Data Bermakna)", body: "Data yang telah diolah, dikelompokkan, dan diberi konteks sehingga mendukung keputusan bisnis." },
          { title: "🗄️ Database & RDBMS", body: "Kumpulan data terorganisir yang dikelola perangkat lunak RDBMS (Oracle, PostgreSQL, MySQL) dalam bentuk tabel berelasi." },
          { title: "🎯 Mengapa Data Modeling?", body: "Menjadi cetak biru bersama antara pengguna bisnis dan programmer sebelum satu baris kode pun ditulis." }
        ],
        detail: "Tanpa data modeling yang matang, sistem informasi rentan mengalami duplikasi data, laporan tidak konsisten, dan biaya revisi yang sangat mahal di tahap produksi.",
        analogy: { title: "Denah Rumah Sebelum Cor Semen", body: "Conceptual ERD adalah sketsa tata ruang bersama pemilik rumah; Physical Model adalah gambar kerja struktur listrik/pipa; sedangkan Build DDL adalah tahap mengecor fondasi di lahan nyata." },
        pitfalls: [
          { wrong: "Langsung menulis CREATE TABLE tanpa menggambar Conceptual ERD.", why: "Aturan bisnis yang salah baru ketahuan setelah aplikasi jalan dan tabel berisi ribuan baris.", fix: "Validasi kebutuhan informasi & ERD dengan klien dulu sebelum masuk tahap Physical Design." }
        ]
      },
      {
        heading: "4 Tahap Siklus Perancangan Basis Data",
        type: "flow",
        steps: [
          { title: "1. Strategy & Analysis", body: "Wawancara pengguna & kumpulkan Information Requirements + Business Rules.", pill: "Kebutuhan" },
          { title: "2. Conceptual Modeling", body: "Gambar ERD (Entity, Attribute, Relationship) yang bebas dari vendor DBMS.", pill: "ERD" },
          { title: "3. Physical Design", body: "Petakan ERD menjadi Table Diagram: tabel, kolom, tipe data, PK, FK, & indeks.", pill: "Mapping" },
          { title: "4. Build & Implement", body: "Eksekusi DDL/DML di Oracle/SQL untuk membangun & mengisi database nyata.", pill: "SQL / APEX" }
        ],
        note: "Prinsip utama: memperbaiki kesalahan pada tahap Conceptual (gambar ERD) jauh lebih cepat dan murah dibanding mengubah struktur tabel yang sudah terisi ribuan data.",
        detailPoints: [
          "Conceptual Data Model fokus pada 'APA' (what) yang dibutuhkan bisnis dan mudah dibaca oleh klien non-teknis.",
          "Physical Data Model fokus pada 'BAGAIMANA' (how) data disimpan secara teknis di mesin DBMS tertentu (misal tipe VARCHAR2(50) dan NUMBER(8,2) di Oracle)."
        ],
        workedExample: {
          title: "Mengubah Keluhan Klinik Manual menjadi Information Requirements",
          problem: "Klinik kecil masih mencatat kunjungan pasien di buku kertas sehingga rekam medis lama sering hilang.",
          steps: [
            { label: "Gali Pertanyaan Data", body: "Data wajib apa yang membedakan pasien & dokter (NIK, SIP, nama, jadwal)?" },
            { label: "Gali Aturan Relasi", body: "Apakah satu pasien boleh berkunjungan berkali-kali dengan dokter berbeda?" },
            { label: "Gali Kebutuhan Laporan", body: "Laporan rutin apa yang diperlukan pemilik (kunjungan per dokter, stok obat menipis, omzet harian)?" }
          ],
          answer: "Daftar kebutuhan ini menjadi bahan baku langsung untuk menggambar Conceptual ERD di Modul 02."
        }
      },
      {
        heading: "Perbandingan Conceptual Model vs Physical Model",
        type: "table",
        headers: ["Aspek", "Conceptual Data Model (ERD)", "Physical Data Model (Table Diagram)"],
        rows: [
          ["Fokus Utama", "Kebutuhan informasi & aturan bisnis", "Implementasi teknis pada DBMS spesifik"],
          ["Objek Utama", "Entity (tunggal), Attribute, UID, Relationship", "Table (jamak), Column, Primary Key, Foreign Key"],
          ["Tipe Data & Panjang", "Belum ditentukan secara teknis", "Wajib ditentukan (VARCHAR2, NUMBER, DATE, dll.)"],
          ["Target Pembaca", "Pemilik bisnis, analis, dan desainer", "Database Administrator (DBA) & Programmer"]
        ],
        detail: "Di Oracle Academy, tahap Conceptual dimodelkan dengan ERD (notasi Barker), lalu ditransformasikan menjadi Physical Model melalui aturan mapping."
      }
    ],
    flashcards: [
      { front: "Data vs Informasi", back: "Data adalah fakta mentah tak berkonteks; Informasi adalah data yang sudah diolah dan bermakna bagi pengambilan keputusan." },
      { front: "Conceptual Data Model", back: "Model tingkat tinggi (ERD) yang menangkap kebutuhan bisnis tanpa terikat produk/vendor DBMS tertentu." },
      { front: "Physical Data Model", back: "Rancangan teknis spesifik DBMS yang memuat tabel, kolom, tipe data, PK/FK, constraint, dan indeks." },
      { front: "Information Requirements", back: "Daftar informasi yang harus mampu dihasilkan oleh sistem untuk mendukung aktivitas pengguna dan bisnis." }
    ],
    quiz: [
      { q: "Manakah pernyataan yang paling tepat membedakan Data dan Informasi?", opts: ["A. Data hanya berupa angka hasil hitung, sedangkan Informasi hanya berupa teks laporan naratif","B. Informasi hanya disimpan di harddisk server, sedangkan Data hanya disimpan di memori sementara","C. Data adalah fakta mentah, sedangkan Informasi adalah data yang telah diolah sehingga bermakna","D. Data dan Informasi adalah dua istilah sinonim yang memiliki definisi dan fungsi persis sama"], ans: "C", exp: "Informasi terbentuk ketika data mentah diberi konteks, diolah, atau diagregasi untuk mendukung keputusan.", sec: 0, why: ["Data dapat berupa teks, tanggal, atau simbol, sedangkan informasi juga dapat berbentuk angka agregat.","Keduanya dapat berada di memori maupun disk; perbedaannya ada pada pengolahan dan makna.","","Data dan informasi berbeda tingkat pemrosesan; data mentah baru menjadi informasi setelah diolah."] },
      { q: "Mengapa Conceptual Data Model (ERD) dibuat terlebih dahulu sebelum menulis perintah CREATE TABLE?", opts: ["A. Agar ukuran file database lebih kecil","B. Untuk menentukan merek server yang dibeli","C. Karena SQL tidak mendukung pembuatan tabel tanpa ERD","D. Memvalidasi kebutuhan sebelum implementasi"], ans: "D", exp: "ERD menjadi sarana komunikasi yang jelas dengan pengguna bisnis sehingga salah paham dapat diperbaiki sejak dini.", sec: 1, why: ["ERD merancang struktur logis bisnis, bukan langsung mengecilkan ukuran berkas fisik database.","Pemilihan merek server adalah keputusan infrastruktur, bukan tujuan pembuatan Conceptual ERD.","SQL secara teknis tetap bisa menjalankan CREATE TABLE tanpa menggambar ERD terlebih dahulu.",""] },
      { q: "Manakah elemen berikut yang merupakan ciri dari Physical Data Model (bukan Conceptual Model)?", opts: ["A. Tipe kolom VARCHAR2(50)","B. Kalimat ERDish","C. Entity dan Relationship","D. Unique Identifier (#)"], ans: "A", why: ["","Kalimat ERDish menyatakan aturan hubungan dalam bahasa bisnis.","Entitas dan hubungan dapat digambarkan sebelum memilih DBMS.","UID konseptual mengidentifikasi suatu entitas tanpa menentukan tipe kolom penyimpanan."], exp: "Tipe data spesifik DBMS, kolom tabel, serta Foreign Key baru muncul pada Physical Data Model.", sec: 2 },
      { q: "Istilah RDBMS merupakan singkatan dari...", opts: ["A. Rapid Data Backup Management System","B. Relational Database Management System","C. Remote Data Binary Modeling Software","D. Real-time Distributed Base Management Server"], ans: "B", exp: "RDBMS adalah sistem manajemen basis data relasional yang menyimpan data dalam bentuk tabel-tabel berelasi.", sec: 0, why: ["Huruf R berarti Relational, bukan Rapid Data Backup.","","RDBMS mengelola data dalam relasi tabel, bukan perangkat lunak pemodelan biner jarak jauh.","Singkatan resminya adalah Relational Database Management System, bukan Distributed Base Server."] },
      { q: "Siapakah audiens utama yang perlu diajak memvalidasi Conceptual Data Model?", opts: ["A. Vendor perangkat keras","B. Hanya pengguna akhir internet","C. Hanya teknisi jaringan","D. Pengguna bisnis / klien dan analis sistem"], ans: "D", exp: "Conceptual model dirancang cukup sederhana agar pemilik proses bisnis dapat memverifikasi aturan usahanya.", sec: 2, why: ["Vendor perangkat keras tidak menentukan aturan proses bisnis di dalam model konseptual.","Pengguna akhir internet umum tidak mengetahui seluruh aturan internal organisasi.","Teknisi jaringan menangani konektivitas, bukan validasi aturan entitas dan relasi bisnis.",""] }
    ],
    essays: [
      {
        case: "Sebuah klinik kecil ingin beralih dari pencatatan buku manual ke sistem basis data. Sebutkan 4 contoh Information Requirements yang perlu kamu gali dari pemilik klinik sebelum menggambar ERD!",
        points: [
          "Data apa saja yang wajib dicatat untuk setiap pasien baru dan dokter yang bertugas?",
          "Apakah satu pasien bisa berobat berkali-kali dengan dokter berbeda, dan apakah riwayat rekam medis lama harus disimpan?",
          "Bagaimana aturan pencatatan resep obat dan biaya tindakan dalam satu kunjungan?",
          "Laporan harian/bulanan apa yang dibutuhkan pemilik klinik (misal jumlah kunjungan per dokter, stok obat menipis, total pendapatan)?"
        ]
      }
    ]
  },
  {
    id: "s02",
    code: "Modul 02",
    lec: "DD 2–3 (Mg 2)",
    title: "Entity, Attribute, UID, Relationship & ERDish",
    color: "linear-gradient(135deg, #0d9488 0%, #059669 100%)",
    summary: "Mengidentifikasi entitas dan instance, memberi simbol atribut Oracle Barker (#, *, o), membaca Optionality & Cardinality dengan notasi Crow's Foot, dan memvalidasi relasi dua arah lewat ERDish.",
    keywords: "entity instance attribute mandatory optional uid volatile derived relationship optionality cardinality crow foot erdish",
    sources: [
      { id: "sbd-dd2", location: "Section 2", snippet: "Entity, instance, atribut (# UID, * Mandatory, o Optional), serta volatile/derived attribute." },
      { id: "sbd-dd3", location: "Section 3", snippet: "Optionality, Cardinality, Crow's Foot Barker, dan kalimat validasi ERDish dua arah." }
    ],
    sections: [
      {
        heading: "Entity, Instance & Simbol Atribut Oracle ERD",
        type: "table",
        headers: ["Elemen / Simbol", "Makna", "Aturan & Contoh"],
        rows: [
          ["Entity", "Objek/konsep penting bisnis yang datanya disimpan", "Kata benda TUNGGAL & KAPITAL: MAHASISWA, PRODUK, PESANAN"],
          ["Instance", "Satu contoh nyata/spesifik dari sebuah entitas", "Entitas MAHASISWA → Instance: 'Rina Pratama'"],
          ["# (UID)", "Unique Identifier — pengenal unik tiap instance", "#nim, #employee_id (tidak boleh duplikat)"],
          ["* (Mandatory)", "Atribut WAJIB memiliki nilai", "*nama_lengkap, *tanggal_lahir"],
          ["o (Optional)", "Atribut BOLEH kosong (NULL)", "o nomor_fax, o komisi"],
          ["Volatile / Derived", "Nilai mudah berubah / hasil hitungan atribut lain", "Umur (dari tgl_lahir) sebaiknya TIDAK disimpan sebagai atribut statis"]
        ],
        detail: "Composite UID terjadi jika satu atribut saja belum cukup unik sehingga perlu gabungan dua atribut (atau kombinasi atribut + relasi ber-bar / barred relationship)."
      },
      {
        heading: "Membaca Relasi: Optionality, Cardinality & ERDish",
        type: "cards",
        items: [
          { title: "➖ Optionality (Wajib vs Opsional)", body: "Garis penuh (solid) = MUST BE (wajib). Garis putus-putus (dashed) = MAY BE (opsional)." },
          { title: "🐾 Cardinality (Jumlah)", body: "Garis tunggal = one and only one (1). Kaki gagak (crow's foot) = one or more (M)." },
          { title: "🗣️ Template ERDish", body: "Each [Entity A] [MUST BE / MAY BE] [verb] [one and only one / one or more] [Entity B]." },
          { title: "🔀 3 Derajat Relasi", body: "1:1 (One-to-One), 1:M (One-to-Many — paling umum), dan M:M (Many-to-Many — wajib dipecah di Physical Mapping)." }
        ],
        detailPoints: [
          "Cara membaca garis Barker: mulai dari Entitas A → lihat jenis garis yang dekat dengan A (putus = may be, penuh = must be) → baca nama relasi → lihat ujung garis di sisi B (tunggal = one and only one, crow's foot = one or more) → sebut Entitas B.",
          "Setiap relasi WAJIB dibaca dua arah (A → B dan B → A) untuk menguji apakah aturan bisnis sudah benar-benar pas."
        ]
      },
      {
        heading: "Contoh Kasus Membaca ERDish Dua Arah",
        type: "flow",
        steps: [
          { title: "Arah 1: DEPARTMENT → EMPLOYEE", body: "Garis dekat DEPT putus-putus; ujung di EMP bercabang crow's foot.", pill: "MAY BE ... one or more" },
          { title: "Kalimat ERDish 1", body: "Each DEPARTMENT may be composed of one or more EMPLOYEES.", pill: "Boleh kosong staf" },
          { title: "Arah 2: EMPLOYEE → DEPARTMENT", body: "Garis dekat EMP penuh; ujung di DEPT garis tunggal.", pill: "MUST BE ... one and only one" },
          { title: "Kalimat ERDish 2", body: "Each EMPLOYEE must be assigned to one and only one DEPARTMENT.", pill: "Wajib 1 departemen" }
        ],
        note: "Coba praktikkan langsung membaca dan menggambar relasi ini di menu 'Lab ERD' pada sidebar sebelah kiri!",
        analogy: { title: "Label Kartu Perpustakaan", body: "Entity adalah jenis formulir (Anggota, Buku); Instance adalah satu lembar formulir yang sudah diisi atas nama Rina; UID (#) adalah nomor kartu unik agar dua orang bernama sama tidak tertukar." },
        workedExample: {
          title: "Menulis & Memvalidasi ERDish Dua Arah Toko Gas",
          problem: "Susun kalimat ERDish untuk relasi antara PELANGGAN dan TRANSAKSI.",
          steps: [
            { label: "Arah 1 (PELANGGAN → TRANSAKSI)", body: "Tanya: bolehkah pelanggan belum pernah membeli? Ya → putus-putus (may be). Boleh berkali-kali? Ya → crow's foot (one or more)." },
            { label: "Arah 2 (TRANSAKSI → PELANGGAN)", body: "Tanya: wajibkah tiap nota punya pemilik? Ya → garis penuh (must be). Tepat satu pemilik? Ya → garis tunggal (one and only one)." },
            { label: "Kalimat ERDish Final", body: "Each PELANGGAN may place one or more TRANSAKSI. Each TRANSAKSI must be placed by one and only one PELANGGAN." }
          ],
          answer: "Uji dua arah memastikan tidak ada optionality atau cardinality yang terbalik."
        },
        pitfalls: [
          { wrong: "Menyimpan atribut Usia/Umur sebagai kolom wajib pada entitas MAHASISWA.", why: "Nilainya berubah setiap tahun (volatile/derived) sehingga data cepat basi.", fix: "Simpan tanggal_lahir lalu hitung usia secara dinamis saat query dijalankan." }
        ]
      }
    ],
    flashcards: [
      { front: "Simbol #, *, o di Oracle ERD", back: "# = Unique Identifier (UID), * = Mandatory (wajib diisi), o = Optional (boleh kosong)." },
      { front: "Garis Putus vs Garis Penuh", back: "Putus-putus (dashed) = Optional (MAY BE); Penuh (solid) = Mandatory (MUST BE)." },
      { front: "Aturan Penamaan Entitas", back: "Kata benda TUNGGAL (singular) dan huruf KAPITAL, misal EMPLOYEE (bukan EMPLOYEES)." },
      { front: "Volatile / Derived Attribute", back: "Atribut yang nilainya sering berubah atau dapat dihitung dari atribut lain (misal Umur dari Tanggal Lahir)." }
    ],
    quiz: [
      { q: "Pada notasi Oracle ERD, tanda bintang (*) di depan sebuah atribut berarti...", opts: ["A. Atribut wajib","B. Atribut hasil hitungan","C. Primary Key","D. Atribut opsional"], ans: "A", exp: "Simbol * menandakan Mandatory, o menandakan Optional, dan # menandakan Unique Identifier (UID).", sec: 0, why: ["","Atribut turunan tidak ditandai bintang (*); bintang menunjukkan kewajiban isi (mandatory).","Unique Identifier/Primary Key ditandai simbol pagar (#), bukan bintang (*).","Atribut opsional ditandai lingkaran kecil (o), bukan bintang (*)."] },
      { q: "Penamaan entitas yang benar sesuai konvensi Oracle Academy ERD adalah...", opts: ["A. CUSTOMERS","B. CUSTOMER","C. MEMBELI","D. TBL_CUST_01"], ans: "B", exp: "Nama entitas di Conceptual ERD selalu menggunakan kata benda tunggal (singular) dan huruf kapital.", sec: 0, why: ["CUSTOMERS berbentuk jamak (plural), padahal nama entitas konseptual harus tunggal (singular).","","MEMBELI adalah kata kerja (lebih cocok untuk nama relasi), bukan kata benda nama entitas.","TBL_CUST_01 bergaya nama tabel fisik dengan prefiks teknis, bukan nama entitas konseptual."] },
      { q: "Jika garis relasi di dekat entitas PELANGGAN berbentuk putus-putus dan ujungnya di entitas PESANAN berbentuk kaki gagak (crow's foot), maka kalimat ERDish-nya adalah...", opts: ["A. Each PELANGGAN must place one or more PESANAN","B. Each PELANGGAN may place one and only one PESANAN","C. Each PELANGGAN must place one and only one PESANAN","D. Each PELANGGAN may place one or more PESANAN"], ans: "D", exp: "Putus-putus = may (optional), crow's foot = one or more (many). Ini menunjukkan arah baca PELANGGAN → PESANAN; ERDish lengkap tetap menyertakan arah baca sebaliknya (PESANAN → PELANGGAN).", sec: 1, why: ["Kata 'must' mewakili garis utuh (mandatory), sedangkan garis dekat PELANGGAN putus-putus.","'one and only one' mewakili ujung garis tunggal, bukan kaki gagak (crow's foot).","Keduanya terbalik: garis putus-putus berarti 'may' dan crow's foot berarti 'one or more'.",""] },
      { q: "Manakah yang termasuk contoh Instance dari entitas MATA_KULIAH?", opts: ["A. DOSEN","B. Sistem Basis Data","C. kode_mk","D. SKS"], ans: "B", why: ["DOSEN adalah entitas lain, bukan satu mata kuliah tertentu.","","kode_mk adalah nama atribut, bukan contoh mata kuliah.","SKS adalah atribut yang menyatakan bobot mata kuliah."], exp: "'Sistem Basis Data' adalah satu anggota spesifik (instance) dari entitas MATA_KULIAH, sedangkan kode_mk dan SKS adalah atribut.", sec: 0 },
      { q: "Mengapa atribut 'Usia' sebaiknya tidak disimpan sebagai kolom permanen jika 'Tanggal_Lahir' sudah disimpan?", opts: ["A. Usia berubah seiring waktu","B. Karena angka usia terlalu besar","C. Karena SQL tidak bisa menyimpan angka","D. Karena usia wajib menjadi UID"], ans: "A", exp: "Menyimpan atribut turunan/volatile menyebabkan data cepat basi dan harus terus di-update setiap hari.", sec: 0, why: ["","Angka usia sangat kecil (1-3 digit) sehingga sama sekali tidak membebani kapasitas integer.","SQL mendukung penuh penyimpanan dan perhitungan tipe angka.","Usia tidak unik sehingga tidak pernah layak dijadikan UID."] },
      { q: "Relasi antara satu entitas dengan dirinya sendiri (misal EMPLOYEE mengelola EMPLOYEE lain) disebut...", opts: ["A. Intersection Entity","B. Supertype","C. Recursive Relationship (Pig's Ear)","D. Exclusive Arc"], ans: "C", exp: "Relasi yang menghubungkan entitas ke dirinya sendiri disebut Recursive Relationship (sering disebut pig's ear).", sec: 1, why: ["Intersection Entity dibuat untuk memecah relasi M:M antara dua entitas berbeda.","Supertype adalah entitas induk untuk mengelompokkan beberapa subtype, bukan relasi ke diri sendiri.","","Exclusive Arc menyatakan pilihan relasi saling meniadakan ke dua atau lebih entitas berbeda."] }
    ],
    essays: [
      {
        case: "Sebuah toko gas & air mineral memiliki entitas PELANGGAN, TRANSAKSI, dan PRODUK. Satu pelanggan boleh tidak pernah atau berkali-kali bertransaksi; satu transaksi wajib milik tepat satu pelanggan. Tuliskan atribut minimal (#, *, o) untuk PELANGGAN dan TRANSAKSI serta 2 kalimat ERDish relasinya!",
        points: [
          "PELANGGAN: #id_pelanggan, *nama, *no_hp, o alamat.",
          "TRANSAKSI: #id_transaksi, *tgl_transaksi, *metode_bayar.",
          "ERDish 1: Each PELANGGAN may place one or more TRANSAKSI.",
          "ERDish 2: Each TRANSAKSI must be placed by one and only one PELANGGAN."
        ]
      }
    ]
  },
  {
    id: "s03",
    code: "Modul 03",
    lec: "DD 4 (Mg 3)",
    title: "Matrix Diagram, Supertype–Subtype, Arc & Business Rules",
    color: "linear-gradient(135deg, #0284c7 0%, #0d9488 100%)",
    summary: "Menemukan relasi tersembunyi lewat Matrix Diagram, merancang hirarki Supertype–Subtype yang valid, memodelkan Exclusive Arc dan Non-Transferability, serta membedakan Structural vs Procedural Business Rules.",
    keywords: "matrix diagram supertype subtype mutually exclusive exhaustive arc exclusive or non transferable structural procedural business rules",
    sources: [
      { id: "sbd-dd4", location: "Section 4", snippet: "Matrix Diagram, aturan Mutually Exclusive & Exhaustive pada Supertype–Subtype, Exclusive Arc, dan Business Rules." }
    ],
    sections: [
      {
        heading: "Supertype–Subtype: Konsep & 2 Aturan Emas",
        type: "cards",
        items: [
          { title: "🧬 Supertype (Induk)", body: "Menampung atribut & relasi yang dimiliki bersama oleh semua kelompok (contoh: PEMBAYARAN: #id, *tgl, *jumlah)." },
          { title: "🌿 Subtype (Anak)", body: "Menampung atribut/relasi spesifik kelompok tertentu (contoh: TUNAI, TRANSFER_BANK, QRIS)." },
          { title: "✅ Mutually Exclusive", body: "Satu instance Supertype HANYA boleh masuk ke tepat satu Subtype pada satu waktu." },
          { title: "✅ Exhaustive", body: "SELURUH instance Supertype wajib tercakup dalam salah satu Subtype (tambahkan subtype 'LAINNYA' bila perlu)." }
        ],
        detail: "Subtype mewarisi (inherit) semua atribut, UID, dan relasi milik Supertype. Jangan memecah menjadi subtype jika tidak ada perbedaan atribut atau relasi yang nyata.",
        analogy: { title: "Keluarga Kendaraan", body: "Supertype KENDARAAN menyimpan nomor rangka & merek yang dimiliki semua unit; Subtype MOTOR dan TRUK hanya menyimpan atribut khasnya (misal jumlah as roda truk) tanpa mengulang kolom umum." },
        pitfalls: [
          { wrong: "Menggambar aturan 'Diskon 15% khusus hari Jumat' sebagai garis relasi ERD.", why: "Itu adalah Procedural Business Rule berbasis logika waktu dan syarat nilai.", fix: "Tulis Procedural Rule di dokumentasi terpisah untuk diterapkan di kode aplikasi atau trigger." }
        ]
      },
      {
        heading: "Structural vs Procedural Business Rules",
        type: "table",
        headers: ["Kategori Aturan", "Karakteristik", "Cara Implementasi", "Contoh"],
        rows: [
          ["Structural Business Rule", "Mengatur struktur data, kepemilikan, & relasi antar-entitas", "Digambar langsung di ERD (cardinality, optionality, subtype, arc)", "Setiap kelas praktikum wajib memiliki tepat satu asisten"],
          ["Procedural Business Rule", "Mengatur alur proses, batas waktu, atau syarat logika bertahap", "Didokumentasikan terpisah; diimplementasikan di kode program / trigger", "Mahasiswa baru boleh mengajukan cuti setelah menempuh 2 semester"]
        ],
        detail: "Pemisahan ini penting agar ERD tetap bersih dan realistis—tidak memaksakan aturan prosedural rumit ke dalam garis diagram."
      },
      {
        heading: "Matrix Diagram, Exclusive Arc & Transferability",
        type: "chips",
        chips: [
          ["Matrix Diagram", "Matriks baris × kolom seluruh entitas untuk memeriksa apakah ada pasangan entitas yang lupa dihubungkan"],
          ["Exclusive Arc (XOR)", "Garis busur melengkung yang memotong 2+ relasi: satu instance hanya boleh berelasi ke Entitas A ATAU B, bukan keduanya"],
          ["Non-Transferable (◆)", "Simbol berlian kecil pada garis relasi: setelah terhubung, relasi tidak boleh dipindah ke instance lain (misal: nota tidak bisa pindah pelanggan)"],
          ["Barred Relationship (|)", "Garis palang tegak lurus pada relasi yang menandakan UID entitas induk ikut menjadi bagian UID entitas anak"]
        ],
        detailPoints: [
          "Semua relasi dalam satu Exclusive Arc wajib memiliki optionality yang sama (semuanya mandatory atau semuanya optional).",
          "Contoh Exclusive Arc: sebuah ASET_KAMPUS ditanggungjawabkan kepada seorang DOSEN atau sebuah LABORATORIUM, tetapi tidak keduanya sekaligus."
        ],
        workedExample: {
          title: "Merancang Pembayaran Multi-Metode (Supertype–Subtype)",
          problem: "Ekspedisi menerima Tunai, Transfer Bank, dan E-Wallet dengan atribut unik berbeda.",
          steps: [
            { label: "Kumpulkan Atribut Bersama", body: "Taruh #id_bayar, *tgl_bayar, dan *nominal di Supertype PEMBAYARAN." },
            { label: "Pisah Atribut Spesifik", body: "Buat Subtype TUNAI (*uang_diterima), TRANSFER_BANK (*nama_bank, *no_rekening), dan E_WALLET (*penyedia, *no_hp)." },
            { label: "Uji Exhaustive & Exclusive", body: "Tambahkan subtype LAINNYA bila mungkin ada metode baru agar 100% transaksi tercakup tepat satu subtype." }
          ],
          answer: "Desain ini menghilangkan puluhan kolom NULL tak relevan yang muncul bila semua atribut dipaksa dalam satu tabel datar."
        }
      }
    ],
    flashcards: [
      { front: "Mutually Exclusive & Exhaustive", back: "2 syarat wajib Subtype: tidak boleh masuk 2 subtype sekaligus (exclusive) dan semua instance harus masuk salah satu subtype (exhaustive)." },
      { front: "Exclusive Arc", back: "Notasi busur untuk relasi XOR (hanya boleh terhubung ke salah satu dari dua/lebih entitas tujuan)." },
      { front: "Structural vs Procedural Rule", back: "Structural digambar langsung di ERD; Procedural dicatat terpisah dan diterapkan lewat logika aplikasi/trigger." },
      { front: "Non-Transferable (◆)", back: "Relasi permanen yang tidak boleh dialihkan ke instance entitas lain setelah dibuat." }
    ],
    quiz: [
      { q: "Dua aturan yang wajib dipenuhi saat merancang Supertype–Subtype adalah...", opts: ["A. Recursive dan Transferable","B. Mutually Exclusive dan Exhaustive","C. Redundant dan Optional","D. Volatile dan Composite"], ans: "B", exp: "Mutually Exclusive mencegah keanggotaan ganda, dan Exhaustive memastikan tidak ada instance yang tak punya subtype.", sec: 0, why: ["Recursive dan Transferable adalah sifat garis relasi, bukan aturan desain Supertype-Subtype.","","Desain subtype justru menghindari redundansi dan mewajibkan setiap instance masuk satu subtype.","Volatile dan Composite berkaitan dengan sifat atribut dan kunci, bukan aturan subtype."] },
      { q: "Aturan 'Diskon 15% hanya diberikan jika total belanja di atas Rp500.000 pada hari Jumat' termasuk...", opts: ["A. Structural Business Rule","B. Cardinality Rule","C. Procedural Business Rule","D. Mapping Rule"], ans: "C", exp: "Syarat kondisi berbasis nilai belanja dan hari merupakan aturan proses (Procedural Business Rule).", sec: 1, why: ["Structural Business Rule dapat digambarkan langsung pada diagram ERD, sedangkan syarat diskon hari Jumat tidak.","Cardinality Rule hanya menentukan jumlah maksimum hubungan antar entitas (1 atau banyak).","","Mapping Rule adalah aturan konversi ERD ke tabel fisik, bukan aturan promo transaksi."] },
      { q: "Sebuah SERTIFIKAT dapat diterbitkan untuk seorang MAHASISWA atau seorang DOSEN, tetapi tidak pernah untuk keduanya sekaligus. Notasi ERD yang tepat adalah...", opts: ["A. Recursive Relationship","B. Exclusive Arc","C. Matrix Diagram","D. Many-to-Many"], ans: "B", why: ["Relasi rekursif menghubungkan entitas dengan entitas sejenis, bukan dua pilihan penerima.","","Matriks membantu mencatat pasangan entitas, tetapi tidak dengan sendirinya menyatakan larangan memilih keduanya.","M:M membahas banyaknya pasangan. Kasus ini menuntut pilihan yang saling meniadakan."], exp: "Exclusive Arc memodelkan hubungan OR eksklusif antar beberapa entitas.", sec: 2 },
      { q: "Fungsi utama membuat Matrix Diagram pada tahap analisis ERD adalah...", opts: ["A. Mengatur warna ERD","B. Menghitung jumlah baris tabel","C. Menggantikan Primary Key","D. Memastikan tidak ada relasi penting antar-entitas yang terlewat"], ans: "D", exp: "Matrix Diagram menyilangkan setiap entitas dengan entitas lainnya untuk mengidentifikasi semua relasi bisnis yang relevan.", sec: 2, why: ["Matrix Diagram tidak berhubungan dengan estetika pewarnaan diagram.","Jumlah baris data baru diketahui saat implementasi, bukan tujuan Matrix Diagram.","Matrix Diagram memetakan hubungan antar entitas, bukan menggantikan Primary Key.",""] },
      { q: "Tanda wajik/berlian (◆) pada garis relasi antara RESI_PENGIRIMAN dan PELANGGAN berarti...", opts: ["A. Resi tidak boleh dipindahkan ke pelanggan lain setelah dibuat (Non-Transferable)","B. Resi boleh dipindah ke pelanggan lain kapan saja","C. Relasi bersifat opsional","D. Relasi berjenis Many-to-Many"], ans: "A", exp: "Simbol diamond (◆) menyatakan relasi non-transferable.", sec: 2, why: ["","Relasi yang boleh dipindah tidak diberi tanda diamond (◆).","Sifat opsional dinyatakan dengan garis putus-putus, bukan simbol berlian (◆).","Many-to-Many ditandai kaki gagak di kedua ujung garis, bukan simbol berlian."] }
    ],
    essays: [
      {
        case: "Sebuah perusahaan ekspedisi menerima pembayaran melalui Tunai, Transfer Bank (butuh nama_bank & no_rekening), dan E-Wallet (butuh penyedia & no_hp). Rancang Supertype–Subtype-nya dan sebutkan 1 Structural Rule serta 1 Procedural Rule untuk kasus ini!",
        points: [
          "Supertype: PEMBAYARAN (#id_bayar, *tgl_bayar, *nominal).",
          "Subtype: TUNAI (*uang_diterima, *kembalian), TRANSFER_BANK (*nama_bank, *no_rekening), E_WALLET (*penyedia, *no_hp), plus LAINNYA bila perlu exhaustive.",
          "Structural Rule: Each PEMBAYARAN must be made for one and only one PENGIRIMAN.",
          "Procedural Rule: Pembayaran via Transfer Bank otomatis batal jika tidak diverifikasi dalam 24 jam."
        ]
      }
    ]
  },
  {
    id: "s04",
    code: "Modul 04",
    lec: "DD 8 (Mg 4)",
    title: "CRUD Analysis, Historical Data, Time/Price & Drawing Conventions",
    color: "linear-gradient(135deg, #0369a1 0%, #0284c7 100%)",
    summary: "Memvalidasi kelengkapan ERD menggunakan CRUD Matrix, merancang penyimpanan data historis (riwayat jabatan, perubahan harga, & waktu), serta menerapkan standar kerapian (Drawing Conventions).",
    keywords: "crud matrix validasi erd historical data start_date end_date price history time modeling drawing conventions readability",
    sources: [
      { id: "sbd-dd8", location: "Section 8", snippet: "Validasi CRUD Matrix, pemodelan data historis (start_date/end_date), riwayat harga, dan Drawing Conventions." }
    ],
    sections: [
      {
        heading: "CRUD Matrix: Uji Kelayakan Desain ERD",
        type: "table",
        headers: ["Huruf", "Fungsi Bisnis", "Pertanyaan Validasi pada Setiap Entitas"],
        rows: [
          ["C (Create)", "Membuat data baru", "Proses bisnis apa yang membuat instance entitas ini? (Jika tak ada → entitas tak berguna!)"],
          ["R (Read)", "Membaca / laporan", "Siapa yang membaca data ini? (Jika tak pernah dibaca → buat apa disimpan?)"],
          ["U (Update)", "Mengubah data", "Atribut mana yang boleh diubah dan oleh proses apa?"],
          ["D (Delete)", "Menghapus / arsip", "Apakah data boleh dihapus permanen atau cukup dinonaktifkan (soft delete)?"]
        ],
        detail: "Dalam CRUD Matrix, baris berisi daftar Proses Bisnis (misal: Pendaftaran Mahasiswa, Input KRS, Cetak Transkrip) dan kolom berisi daftar Entitas. Setiap kolom entitas idealnya minimal memiliki satu C dan satu R."
      },
      {
        heading: "Pemodelan Historical Data, Time & Price Changes",
        type: "cards",
        items: [
          { title: "📅 Riwayat Waktu (Historical Data)", body: "Jika perubahan perlu dilacak (misal riwayat jabatan/gaji karyawan), buat entitas riwayat dengan #start_date dan o end_date." },
          { title: "💰 Perubahan Harga (Price History)", body: "Jangan hanya mengandalkan harga di tabel PRODUK! Simpan harga_saat_transaksi di DETAIL_NOTA atau buat entitas RIWAYAT_HARGA." },
          { title: "⏱️ Atribut end_date Opsional", body: "Untuk status/harga yang sedang berlaku saat ini, nilai end_date dibiarkan kosong (NULL) hingga digantikan periode baru." },
          { title: "🚫 Hindari Overlap Waktu", body: "Pastikan secara aturan bisnis tidak ada dua rentang waktu aktif bersamaan untuk produk/karyawan yang sama." }
        ],
        detail: "Di skema Oracle HR, tabel JOB_HISTORY (employee_id, start_date, end_date, job_id, department_id) adalah contoh nyata penerapan Historical Data Modeling.",
        analogy: { title: "Label Harga di Struk Lama", body: "Struk belanja bulan lalu tetap menampilkan harga lama meski hari ini barang di rak naik harga—itulah alasan riwayat harga harus disimpan per transaksi atau per periode waktu." },
        workedExample: {
          title: "Melacak Perubahan Harga Menu Kopi per Tanggal",
          problem: "Kedai kopi rutin mengubah harga setiap bulan dan ingin audit omzet masa lalu tetap akurat.",
          steps: [
            { label: "Pisah Entitas Harga", body: "Buat MENU (#id_menu, *nama_menu) dan RIWAYAT_HARGA (#start_date + barred FK id_menu, o end_date, *harga_berlaku)." },
            { label: "Catat Periode Aktif", body: "Harga yang sedang berlaku sekarang memiliki end_date = NULL." },
            { label: "Query Harga pada Tanggal T", body: "Cari baris dengan T BETWEEN start_date AND NVL(end_date, SYSDATE).", code: "SELECT harga_berlaku FROM riwayat_harga\nWHERE id_menu = 10 AND :tgl BETWEEN start_date AND NVL(end_date, SYSDATE);", lang: "Oracle SQL" }
          ],
          answer: "Perubahan harga baru tidak akan merusak laporan keuangan periode sebelumnya."
        },
        pitfalls: [
          { wrong: "Menetapkan end_date sebagai Mandatory (*) pada tabel riwayat.", why: "Harga atau jabatan yang sedang aktif saat ini belum tahu kapan berakhirnya.", fix: "Set end_date sebagai Optional (o / NULL) sampai periode tersebut digantikan." }
        ]
      },
      {
        heading: "Drawing Conventions (Standar Kerapian / Readability ERD)",
        type: "chips",
        chips: [
          ["Hindari Garis Silang", "Susun ulang posisi entitas agar garis relasi tidak saling bertabrakan atau membentuk labirin"],
          ["Dead Crow's Foot", "Arahkan kaki gagak (crow's foot) secara konsisten (umumnya ke atas/kiri atau ke arah entitas bervolume transaksi tinggi)"],
          ["Ukuran Kotak Proporsional", "Jangan terlalu sempit sampai nama atribut terpotong, jangan terlalu renggang hingga sulit dibaca"],
          ["Entitas Bervolume Tinggi", "Kelompokkan entitas inti yang banyak berelasi (seperti TRANSAKSI atau EMPLOYEE) di area tengah agar garis pendek"]
        ],
        detail: "ERD yang benar secara logika tetapi berantakan secara visual tetap berisiko disalahpahami saat review bersama klien maupun tim developer."
      }
    ],
    flashcards: [
      { front: "CRUD Matrix", back: "Tabel validasi antara Proses Bisnis (baris) dan Entitas (kolom) untuk memastikan setiap entitas memiliki operasi Create, Read, Update, Delete." },
      { front: "Solusi Perubahan Harga Produk", back: "Simpan harga_saat_transaksi pada detail nota atau buat entitas RIWAYAT_HARGA dengan start_date dan end_date." },
      { front: "Mengapa end_date Bersifat Optional?", back: "Karena data/harga/jabatan yang masih aktif berlaku saat ini belum memiliki tanggal berakhir (bernilai NULL)." },
      { front: "Tujuan Drawing Conventions", back: "Menjaga keterbacaan (readability) ERD dengan meminimalkan garis menyilang dan arah relasi yang konsisten." }
    ],
    quiz: [
      { q: "Saat menyusun CRUD Matrix, ditemukan sebuah entitas LOG_AKTIVITAS yang hanya memiliki tanda 'C' dan tidak pernah memiliki tanda 'R' di proses mana pun. Apa artinya?", opts: ["A. Entitas tersebut wajib langsung dihapus dari model ERD tanpa mengevaluasi kebutuhan audit sistem","B. Entitas tersebut harus selalu diubah menjadi subtype dari entitas pengguna utama di dalam diagram","C. Desain basis data sudah optimal karena entitas log memang tidak perlu pernah dibaca atau diaudit ulang","D. Log dibuat tanpa proses baca yang tercatat. Periksa kebutuhan laporan dan kelengkapan matriks."], ans: "D", exp: "Setiap entitas idealnya minimal memiliki proses Create dan Read; ketiadaan Read menandakan ada laporan terlewat atau entitas mubazir.", sec: 0, why: ["Menghapus langsung tanpa mengecek kebutuhan audit bisa menghilangkan fitur pelacakan penting.","Ketiadaan proses Read tidak otomatis berarti entitas harus dijadikan subtype pengguna.","Log yang tidak pernah dibaca menandakan celah spesifikasi laporan atau kebutuhan yang belum dicatat.",""] },
      { q: "Jika harga Gas Elpiji 3kg naik dari Rp18.000 menjadi Rp20.000 hari ini, apa risiko terbesar bila nota transaksi hanya mengambil harga langsung dari tabel PRODUK?", opts: ["A. Primary Key menjadi duplikat","B. Tabel PRODUK menjadi error","C. Omzet lampau ikut naik","D. Pelanggan tidak bisa membeli lagi"], ans: "C", exp: "Tanpa menyimpan harga historis / harga saat transaksi, perubahan harga terbaru akan merusak keakuratan laporan keuangan masa lalu.", sec: 1, why: ["Perubahan harga di tabel PRODUK tidak menggandakan Primary Key nota transaksi.","Tabel PRODUK tetap valid secara sintaks; masalahnya adalah integritas data laporan historis.","","Pelanggan tetap bisa bertransaksi, hanya saja histori nilai penjualan lama menjadi tidak akurat."] },
      { q: "Pada entitas RIWAYAT_JABATAN (employee_id, start_date, end_date, job_id), mengapa atribut `end_date` dimodelkan sebagai Optional (o)?", opts: ["A. Karena tanggal berakhir tidak selalu tersedia saat entitas dibuat secara acak","B. Karena atribut end_date berfungsi sebagai Primary Key komposit bersama employee_id","C. Karena setiap riwayat jabatan wajib menyimpan nilai teks sebelum dikonversi ke DATE","D. Jabatan aktif belum memiliki tanggal akhir"], ans: "D", exp: "Pada model konseptual RIWAYAT_JABATAN yang mencakup jabatan aktif berjalan, end_date bernilai NULL hingga selesai. Catatan: berbeda dengan tabel fisik HR Oracle JOB_HISTORY yang hanya menyimpan riwayat selesai sehingga kolom END_DATE bertipe NOT NULL.", sec: 1, why: ["Alasan opsionalnya jelas secara bisnis (jabatan masih berjalan), bukan karena data dibuat acak.","Primary Key tidak boleh bernilai NULL; jika opsional, end_date bukan bagian dari PK.","Atribut tanggal langsung dimodelkan bertipe tanggal, bukan teks sementara.",""] },
      { q: "Aturan kerapian ERD (Drawing Conventions) menyarankan hal berikut, KECUALI...", opts: ["A. Menempatkan entitas dengan banyak relasi di area sentral","B. Menyamakan arah orientasi crow's foot secara konsisten","C. Menyembunyikan seluruh nama relasi agar diagram kosong","D. Meminimalkan garis relasi yang saling menyilang"], ans: "C", exp: "Nama relasi sangat penting untuk membaca ERDish dan tidak boleh disembunyikan.", sec: 2, why: ["Menaruh entitas padat relasi di tengah memang dianjurkan agar garis tidak semrawut.","Menyamakan orientasi crow's foot (misalnya ke kiri/atas) meningkatkan keterbacaan ERD.","","Meminimalkan garis bersilangan adalah prinsip utama kerapian tata letak ERD."] },
      { q: "Contoh tabel bawaan pada skema HR Oracle Academy yang menerapkan pemodelan data historis adalah...", opts: ["A. LOCATIONS","B. REGIONS","C. COUNTRIES","D. JOB_HISTORY"], ans: "D", why: ["LOCATIONS menyimpan informasi lokasi, bukan periode penempatan pegawai.","REGIONS adalah daftar wilayah.","COUNTRIES mendata negara dan tidak mencatat perubahan jabatan per pegawai.",""], exp: "JOB_HISTORY mencatat perpindahan jabatan dan departemen karyawan berdasarkan start_date dan end_date.", sec: 1 }
    ],
    essays: [
      {
        case: "Sebuah kedai kopi sering mengadakan promo perubahan harga menu setiap awal bulan. Rancang pemodelan entitas MENU dan RIWAYAT_HARGA (lengkapi atribut #, *, o) agar sistem bisa menampilkan harga yang berlaku pada tanggal berapa pun di masa lalu!",
        points: [
          "Entitas MENU: #id_menu, *nama_menu, *kategori.",
          "Entitas RIWAYAT_HARGA: #start_date (bagian composite UID bersama relasi barred ke MENU), o end_date, *harga_berlaku.",
          "Relasi: Each MENU must have one or more RIWAYAT_HARGA; Each RIWAYAT_HARGA must be for one and only one MENU.",
          "Untuk mengecek harga di tanggal T, sistem mencari baris dengan T BETWEEN start_date AND NVL(end_date, SYSDATE)."
        ]
      }
    ]
  },
  {
    id: "s05",
    code: "Modul 05",
    lec: "DD 6 & 9 (Mg 5)",
    title: "Relational Concepts, Normalisasi (1NF–3NF) & Physical Mapping",
    color: "linear-gradient(135deg, #047857 0%, #10b981 100%)",
    summary: "Menguasai kunci relasional (Candidate, Primary, Foreign, Unique Key), Entity & Referential Integrity, proses normalisasi 1NF–3NF untuk mencegah anomali, serta teknik mapping ERD ke Physical Table.",
    keywords: "relational table primary key foreign key candidate key unique key entity referential integrity normalisasi 1nf 2nf 3nf anomali mapping intersection single table two table",
    sources: [
      { id: "sbd-dd6", location: "Section 6", snippet: "UID, Primary/Foreign Key, integritas relasional, serta tahapan normalisasi 1NF, 2NF, dan 3NF." },
      { id: "sbd-dd9", location: "Section 9", snippet: "Aturan Physical Mapping untuk relasi 1:M, M:M (Intersection Table), 1:1, dan Supertype–Subtype." }
    ],
    sections: [
      {
        heading: "Kunci (Keys) & Integritas Basis Data Relasional",
        type: "table",
        headers: ["Konsep", "Definisi", "Aturan Wajib"],
        rows: [
          ["Candidate Key", "Atribut/gabungan unik yang layak menjadi PK", "Unik & minimal; 1 dipilih jadi PK, sisanya jadi Alternate/Unique Key"],
          ["Primary Key (PK)", "Pengenal unik utama tiap baris dalam tabel", "Entity Integrity: TIDAK BOLEH NULL & TIDAK BOLEH duplikat"],
          ["Foreign Key (FK)", "Kolom yang merujuk PK/UK tabel lain (atau diri sendiri)", "Referential Integrity: nilai FK harus cocok di induk atau NULL"],
          ["Unique Key (UK)", "Kolom bernilai unik tetapi bukan PK utama", "Contoh: email, no_ktp (di Oracle boleh berisi NULL)"]
        ],
        detail: "Entity Integrity menjamin tidak ada baris 'hantu' tanpa identitas; Referential Integrity menjamin tidak ada baris anak yatim (orphan record) yang merujuk ke induk fiktif."
      },
      {
        heading: "Tahapan Normalisasi (1NF → 2NF → 3NF)",
        type: "flow",
        steps: [
          { title: "1NF (Atomik)", body: "Setiap sel berisi 1 nilai tunggal. Hilangkan multivalued & repeating group.", pill: "No Repeating Group" },
          { title: "2NF (Full Dependency)", body: "Sudah 1NF + hilangkan Partial Dependency pada Composite Primary Key.", pill: "No Partial Dep" },
          { title: "3NF (Direct Dependency)", body: "Sudah 2NF + hilangkan Transitive Dependency (non-key bergantung pada non-key).", pill: "No Transitive Dep" }
        ],
        note: "Normalisasi mencegah redundansi dan 3 anomali data: Insert Anomaly, Update Anomaly, serta Delete Anomaly.",
        detailPoints: [
          "Pelanggaran 1NF: kolom telepon berisi '0812xxx, 0856xxx' dalam satu sel.",
          "Pelanggaran 2NF: tabel KRS(nim, kode_mk, nama_mk, nilai) — nama_mk hanya bergantung pada kode_mk, bukan pada gabungan (nim, kode_mk).",
          "Pelanggaran 3NF: tabel PEGAWAI(id_peg, nama, id_dept, nama_dept) — nama_dept bergantung pada id_dept (bukan PK)."
        ],
        analogy: { title: "Merapikan Lemari Berkas", body: "Normalisasi seperti memisahkan kartu identitas mahasiswa, katalog mata kuliah, dan lembar nilai agar saat satu nama mata kuliah berubah, cukup diubah di satu tempat tanpa menyisir ratusan lembar." },
        workedExample: {
          title: "Normalisasi Tabel PINJAM (1NF → 2NF → 3NF)",
          problem: "PINJAM(no_pinjam, tgl, nim, nama_mhs, daftar_buku[isbn, judul_buku, lama_pinjam]).",
          steps: [
            { label: "1NF — Atomik", body: "Pecah repeating group daftar_buku agar setiap sel tunggal; Composite PK menjadi (no_pinjam, isbn)." },
            { label: "2NF — Hapus Partial Dependency", body: "Pisahkan judul_buku ke BUKU(isbn PK, judul_buku), tgl/nim/nama_mhs ke PINJAM(no_pinjam PK, ...), dan sisakan DETAIL_PINJAM(no_pinjam, isbn, lama_pinjam)." },
            { label: "3NF — Hapus Transitive Dependency", body: "Pindahkan nama_mhs ke MAHASISWA(nim PK, nama_mhs) sehingga PINJAM hanya menyimpan FK nim." }
          ],
          answer: "Insert, Update, dan Delete Anomaly seluruhnya hilang pada struktur 3NF."
        },
        pitfalls: [
          { wrong: "Menaruh Foreign Key di sisi 'One' pada relasi 1:M.", why: "Satu departemen punya banyak karyawan sehingga tidak mungkin menampung daftar ID karyawan dalam satu sel atomik.", fix: "Selalu letakkan FK di sisi Many (crow's foot)." }
        ]
      },
      {
        heading: "Aturan Physical Mapping: Conceptual ERD → Tabel Fisik",
        type: "table",
        headers: ["Elemen ERD", "Hasil Physical Mapping", "Catatan Teknis"],
        rows: [
          ["Entity (Tunggal)", "Table (Jamak, misal EMPLOYEES)", "Attribute → Column; # → PK; * → NOT NULL; o → NULL"],
          ["Relasi 1:M", "FK diletakkan di sisi MANY (crow's foot)", "Jika sisi M wajib (solid), kolom FK menjadi NOT NULL"],
          ["Relasi M:M", "Buat Intersection Table baru di tengah", "Memuat 2 FK dari kedua tabel induk (sering jadi Composite PK)"],
          ["Relasi 1:1", "FK diletakkan di satu sisi + constraint UNIQUE", "Biasanya di sisi yang wajib (mandatory)"],
          ["Supertype–Subtype", "Single-Table (1 tabel + kolom diskriminator) ATAU Two-Table (tabel per subtype)", "Single-Table cocok jika atribut subtype sedikit; Two-Table cocok jika atribut subtype banyak & sangat berbeda"]
        ],
        detail: "Pada Single-Table Subtype Mapping, atribut khusus subtype diubah menjadi opsional (NULL) di tabel fisik, ditambah kolom diskriminator dan CHECK constraint."
      }
    ],
    flashcards: [
      { front: "Entity vs Referential Integrity", back: "Entity Integrity: PK wajib unik & NOT NULL. Referential Integrity: nilai FK wajib ada di PK induk atau NULL." },
      { front: "2NF vs 3NF", back: "2NF menghapus Partial Dependency (ketergantungan sebagian pada composite PK); 3NF menghapus Transitive Dependency (non-key → non-key)." },
      { front: "Mapping Relasi 1:M & M:M", back: "1:M menaruh FK di sisi Many; M:M dipecah memakai Intersection Table." },
      { front: "3 Anomali Data", back: "Insert Anomaly (tak bisa tambah data tanpa data lain), Update Anomaly (ubah data jadi tak konsisten), Delete Anomaly (hapus 1 data ikut hilangkan data penting lain)." }
    ],
    quiz: [
      { q: "Saat memetakan relasi 1:M antara PRODI (1) dan MAHASISWA (M), kolom Foreign Key `id_prodi` diletakkan di tabel...", opts: ["A. PRODI","B. MAHASISWA","C. Kedua tabel","D. Tabel baru PRODI_MHS"], ans: "B", exp: "Pada relasi 1:M, Foreign Key selalu diletakkan pada tabel di sisi Many (MAHASISWA).", sec: 2, why: ["PRODI berada di sisi One (1); menaruh FK mahasiswa di PRODI hanya bisa menunjuk satu mahasiswa.","","Meletakkan FK di kedua tabel menciptakan ketergantungan melingkar dan duplikasi.","Tabel penghubung hanya dibutuhkan untuk relasi Many-to-Many, bukan 1:M."] },
      { q: "Tabel `DETAIL_ORDER(id_order, id_produk, nama_produk, qty)` dengan Composite PK `(id_order, id_produk)` melanggar bentuk normal...", opts: ["A. 3NF saja","B. Sudah 3NF","C. 1NF","D. 2NF (Partial Dependency)"], ans: "D", why: ["Pelanggaran sudah muncul pada ketergantungan sebagian kunci, sebelum pemeriksaan 3NF.","Ketergantungan nama produk pada sebagian kunci menggagalkan syarat menuju 3NF.","Atribut bernilai tunggal tetap dapat memenuhi 1NF meskipun ada ketergantungan parsial.",""], exp: "Dengan asumsi tabel sudah memenuhi 1NF, nama_produk hanya bergantung pada id_produk (sebagian dari PK komposit), bukan pada keseluruhan (id_order, id_produk) — ini pelanggaran 2NF (Partial Dependency).", sec: 1 },
      { q: "Ketergantungan `nim → kode_dosen_wali → nama_dosen_wali` dalam satu tabel MAHASISWA merupakan pelanggaran...", opts: ["A. Pelanggaran 3NF karena terdapat ketergantungan transitif antar kolom non-kunci","B. Pelanggaran Entity Integrity karena atribut kode dosen wali berpotensi menyimpan NULL","C. Pelanggaran 1NF karena terdapat nilai ganda atau atribut bernilai jamak di satu kolom","D. Pelanggaran 2NF karena bergantung sebagian pada kunci utama komposit di tabel tersebut"], ans: "A", exp: "Atribut non-key (nama_dosen_wali) bergantung pada atribut non-key lainnya (kode_dosen_wali).", sec: 1, why: ["","Entity Integrity melarang Primary Key bernilai NULL, bukan soal ketergantungan antar kolom non-kunci.","Pelanggaran 1NF terjadi jika satu sel memuat nilai jamak/berulang, bukan ketergantungan transitif.","Pelanggaran 2NF hanya terjadi pada tabel dengan Composite PK, sedangkan di sini PK tunggal (nim)."] },
      { q: "Cara baku memetakan relasi Many-to-Many (M:M) antara MAHASISWA dan UKM menjadi tabel fisik adalah...", opts: ["A. Menaruh FK di kedua tabel","B. Menyimpan daftar UKM dipisahkan koma di satu kolom","C. Menggabungkan menjadi satu tabel","D. Tabel penghubung dengan dua foreign key"], ans: "D", exp: "Relasi M:M selalu dipecah menjadi dua relasi 1:M lewat Intersection Table.", sec: 2, why: ["Menaruh satu FK di tiap tabel tidak bisa menampung banyak UKM per mahasiswa sekaligus.","Daftar dipisahkan koma dalam satu sel melanggar 1NF (tidak atomik).","Menggabungkan kedua entitas ke satu tabel menimbulkan redundansi berat dan anomali DML.",""] },
      { q: "Konsekuensi atribut khusus subtype saat menggunakan metode Single-Table Subtype Mapping adalah...", opts: ["A. Semua atribut khusus dibuat opsional (NULL) disertai kolom diskriminator","B. Atribut khusus dihapus","C. Dibuat tabel terpisah untuk setiap atribut","D. Semua atribut khusus wajib NOT NULL"], ans: "A", exp: "Karena satu tabel menampung semua subtype, atribut spesifik subtype lain harus dibolehkan NULL.", sec: 2, why: ["","Atribut khusus subtype tetap harus disimpan agar informasi spesifik tiap subtype tidak hilang.","Membuat tabel terpisah per atribut bukan cara kerja Single-Table Subtype Mapping.","Jika semua atribut khusus dibuat NOT NULL, baris dari subtype lain akan selalu ditolak saat INSERT."] },
      { q: "Jika menghapus satu baris transaksi sekaligus menyebabkan hilangnya satu-satunya catatan data pelanggan, kejadian tersebut disebut...", opts: ["A. Referential Integrity","B. Delete Anomaly","C. Insert Anomaly","D. Update Anomaly"], ans: "B", exp: "Delete Anomaly terjadi saat penghapusan suatu entitas secara tidak sengaja ikut menghapus informasi entitas lain yang tersimpan di tabel sama.", sec: 1, why: ["Referential Integrity adalah aturan konsistensi kunci asing, bukan nama anomali kehilangan data.","","Insert Anomaly adalah ketidakmampuan menambah data baru tanpa data entitas lain yang belum ada.","Update Anomaly adalah ketidakkonsistenan data akibat sebagian salinan gagal diperbarui."] }
    ],
    essays: [
      {
        case: "Normalisasikan tabel belum normal berikut dari 1NF → 2NF → 3NF: PINJAM(no_pinjam, tgl, nim, nama_mhs, daftar_buku[isbn, judul_buku, lama_pinjam]).",
        points: [
          "1NF: pecah repeating group daftar_buku agar tiap sel atomik dengan Composite PK (no_pinjam, isbn).",
          "2NF: hilangkan partial dependency → PINJAM(no_pinjam PK, tgl, nim, nama_mhs), BUKU(isbn PK, judul_buku), DETAIL_PINJAM(no_pinjam FK, isbn FK, lama_pinjam).",
          "3NF: hilangkan transitive dependency nama_mhs dari PINJAM → MAHASISWA(nim PK, nama_mhs), sehingga PINJAM hanya menyimpan nim sebagai FK."
        ]
      }
    ]
  },
  {
    id: "s06",
    code: "Modul 06",
    lec: "DP 1–3 & 11-1 (Mg 6)",
    title: "SQL Retrieval: SELECT, WHERE, Operator & ORDER BY",
    color: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)",
    summary: "Menulis query pengambilan data yang akurat, memahami perilaku NULL dalam aritmetika, operator pembanding (BETWEEN, IN, LIKE, IS NULL), prioritas logika NOT–AND–OR, pengurutan ORDER BY, dan Quality Query Results.",
    keywords: "sql select where order by between in like is null distinct alias concatenation priority not and or quality query",
    sources: [
      { id: "sbd-dp1", location: "DP Section 1–3", snippet: "Pengambilan data SQL SELECT, operator perbandingan, penanganan NULL, dan pengurutan hasil ORDER BY." }
    ],
    sections: [
      {
        heading: "Anatomi Query SELECT, Alias, Concatenation & DISTINCT",
        type: "code",
        lang: "Oracle SQL — SELECT, Filter & Sorting",
        code: `SELECT DISTINCT department_id,
       employee_id,
       first_name || ' ' || last_name AS "Nama Lengkap",
       salary,
       salary * 12 AS gaji_tahunan
FROM   employees
WHERE  department_id IN (50, 80, 90)
  AND  salary BETWEEN 5000 AND 15000
  AND  last_name LIKE '_a%'
  AND  commission_pct IS NOT NULL
ORDER BY department_id ASC, gaji_tahunan DESC NULLS LAST;`,
        note: "Urutan prioritas operator logika: NOT dieksekusi pertama → lalu AND → terakhir OR. Selalu beri tanda kurung () saat mencampur AND dan OR!",
        detailPoints: [
          "Tanda kutip tunggal ('...') dipakai untuk literal string dan tanggal; tanda kutip ganda (\"...\") dipakai untuk alias kolom yang mengandung spasi atau huruf besar-kecil persis.",
          "Operator aritmetika dengan NULL selalu menghasilkan NULL (misal 5000 + NULL = NULL).",
          "Klausa ORDER BY boleh menggunakan nama kolom, alias dari SELECT, atau nomor posisi kolom (misal ORDER BY 3 DESC)."
        ]
      },
      {
        heading: "Operator Pembanding Penting di Klausa WHERE",
        type: "table",
        headers: ["Operator", "Kegunaan", "Contoh & Jebakan Umum"],
        rows: [
          ["BETWEEN a AND b", "Rentang nilai inklusif (a dan b ikut masuk)", "salary BETWEEN 5000 AND 10000 (batas bawah WAJIB di kiri)"],
          ["IN (v1, v2, ...)", "Cocok dengan salah satu nilai dalam daftar", "department_id IN (10, 20, 50)"],
          ["LIKE 'pola'", "Pencocokan pola string (% = 0+ huruf, _ = tepat 1 huruf)", "last_name LIKE 'S%' (case-sensitive di Oracle!)"],
          ["IS NULL / IS NOT NULL", "Mengecek nilai kosong", "JANGAN pakai = NULL karena selalu menghasilkan UNKNOWN (0 baris)"],
          ["ESCAPE '\\'", "Mencari karakter literal % atau _ di dalam teks", "job_id LIKE 'SA\\_%' ESCAPE '\\'"]
        ],
        detail: "Ensuring Quality Query Results (DP 11-1): selalu uji query dengan memeriksa apakah ada duplikat tak diinginkan (DISTINCT), apakah nilai NULL ikut hilang karena filter, dan apakah urutan sorting sudah sesuai permintaan bisnis.",
        analogy: { title: "Saringan Beras & Label Keranjang", body: "WHERE adalah saringan yang membuang baris tak sesuai syarat; AS alias adalah stiker nama yang rapi di keranjang hasil; ORDER BY menata urutan tumpukan sebelum diserahkan ke pengguna." },
        workedExample: {
          title: "Menghindari Bug Prioritas AND/OR & Literal Underscore",
          problem: "Tampilkan pegawai dept 50 atau 80 dengan gaji > 7000 dan job_id berakhiran literal '_REP'.",
          steps: [
            { label: "Bungkus OR dengan Kurung", body: "Tanpa tanda kurung, AND dievaluasi duluan sehingga seluruh pegawai dept 50 ikut lolos meski gaji < 7000." },
            { label: "Escape Karakter Wildcard", body: "Tanda _ pada LIKE berarti 1 huruf apa saja; gunakan ESCAPE '\\' agar dicocokkan sebagai underscore asli." },
            { label: "Query Final", body: "Tambahkan ORDER BY salary DESC di baris paling akhir.", code: "SELECT last_name, job_id, salary\nFROM employees\nWHERE (department_id = 50 OR department_id = 80)\n  AND salary > 7000\n  AND job_id LIKE '%\\_REP' ESCAPE '\\'\nORDER BY salary DESC;", lang: "Oracle SQL" }
          ],
          answer: "Query bebas jebakan prioritas operator dan tidak salah mencocokkan 'AREP' atau 'XREP'."
        },
        pitfalls: [
          { wrong: "Menulis WHERE manager_id = NULL untuk mencari CEO.", why: "Perbandingan '=' terhadap NULL selalu menghasilkan UNKNOWN.", fix: "Selalu gunakan IS NULL atau IS NOT NULL." }
        ]
      }
    ],
    flashcards: [
      { front: "Prioritas Operator Logika", back: "NOT → AND → OR. Gunakan tanda kurung () untuk memaksa urutan evaluasi yang diinginkan." },
      { front: "Wildcard LIKE (% dan _)", back: "% mewakili nol atau banyak karakter; _ mewakili tepat satu karakter." },
      { front: "Kutip Tunggal vs Kutip Ganda", back: "'Teks' untuk literal string/tanggal; \"Alias Kolom\" untuk alias dengan spasi atau huruf case-sensitive." },
      { front: "BETWEEN Inklusif", back: "BETWEEN 100 AND 200 mencakup 100 dan 200, dan nilai terkecil harus selalu ditulis lebih dulu." }
    ],
    quiz: [
      { q: "Jika `commission_pct` bernilai NULL dan `salary` = 8000, berapakah hasil ekspresi `salary + (salary * commission_pct)`?", opts: ["A. 8000","B. 0","C. Error kompilasi","D. NULL"], ans: "D", why: ["8000 baru diperoleh bila komisi kosong diganti nol sebelum dihitung.","NULL menyatakan nilai tidak diketahui, bukan angka nol.","Ekspresi aritmetika valid. Nilai yang tidak diketahui memengaruhi hasil, bukan sintaks.",""], exp: "Operasi aritmetika apa pun yang melibatkan NULL akan menghasilkan NULL.", sec: 0 },
      { q: "Pola LIKE yang benar untuk mencari `last_name` yang huruf ketiganya adalah 'r' (huruf kecil) adalah...", opts: ["A. LIKE '__r%'","B. LIKE '_r%'","C. LIKE 'r__%'","D. LIKE '%r%'"], ans: "A", exp: "Dua underscore (__) mewakili tepat 2 karakter pertama, diikuti 'r' sebagai huruf ketiga, lalu % untuk sisanya.", sec: 1, why: ["","Satu underscore (_r%) mencari huruf 'r' di posisi kedua, bukan ketiga.","Pola 'r__%' mencari kata yang diawali huruf 'r' dengan minimal tiga karakter.","Pola '%r%' mencocokkan huruf 'r' di posisi mana saja, tidak khusus huruf ketiga."] },
      { q: "Pada `WHERE dept_id = 50 OR dept_id = 80 AND salary > 10000`, tanpa tanda kurung kondisi mana yang dievaluasi lebih dulu?", opts: ["A. Error sintaks","B. dept_id = 50 OR dept_id = 80","C. dept_id = 80 AND salary > 10000","D. Kiri ke kanan murni"], ans: "C", exp: "Operator AND memiliki prioritas lebih tinggi daripada OR.", sec: 1, why: ["Klausa tersebut valid secara sintaks SQL karena operator AND dan OR memiliki aturan prioritas baku.","OR berprioritas lebih rendah daripada AND sehingga tidak dievaluasi sebelum AND tanpa tanda kurung.","","SQL tidak mengevaluasi campuran AND/OR murni dari kiri ke kanan tanpa memperhatikan prioritas."] },
      { q: "Mengapa `WHERE manager_id = NULL` tidak pernah mengembalikan baris karyawan yang tidak punya manajer?", opts: ["A. Hasil = NULL adalah UNKNOWN","B. Karena manager_id bertipe angka","C. Karena harus pakai `LIKE NULL`","D. Karena Oracle melarang NULL di WHERE"], ans: "A", exp: "NULL berarti nilai tidak diketahui, sehingga tidak bisa dibandingkan dengan tanda sama dengan (=).", sec: 1, why: ["","Tipe angka tidak menghalangi pengujian NULL; yang salah adalah operator '=' alih-alih IS NULL.","Operator LIKE khusus pencocokan pola string, bukan untuk menguji NULL.","Oracle mengizinkan pengujian NULL di WHERE selama memakai operator IS NULL atau IS NOT NULL."] },
      { q: "Dalam Oracle SQL, secara default posisi nilai NULL saat diurutkan dengan `ORDER BY kolom ASC` berada di...", opts: ["A. Dihapus dari hasil","B. Di tengah","C. Di akhir","D. Paling atas (pertama)"], ans: "C", exp: "Di Oracle, secara default NULL dianggap nilai terbesar sehingga muncul di akhir pada ASC dan di awal pada DESC (bisa diubah dengan NULLS FIRST / NULLS LAST).", sec: 0, why: ["ORDER BY hanya mengurutkan baris tanpa pernah menghapus baris yang bernilai NULL.","Oracle menempatkan NULL pada ujung urutan (akhir pada ASC), tidak pernah di tengah.","","Posisi paling atas pada Oracle terjadi pada pengurutan DESC, bukan ASC default."] }
    ],
    essays: [
      {
        case: "Tulis query Oracle SQL untuk menampilkan `employee_id`, `last_name`, `job_id`, dan `salary` bagi karyawan yang bekerja di departemen 50 atau 80 DAN memiliki gaji di atas 7000, dengan `job_id` mengandung karakter underscore literal `_REP`, urut dari gaji terbesar!",
        points: [
          "SELECT employee_id, last_name, job_id, salary FROM employees",
          "WHERE (department_id = 50 OR department_id = 80) AND salary > 7000",
          "  AND job_id LIKE '%\\_REP' ESCAPE '\\'",
          "ORDER BY salary DESC;"
        ]
      }
    ]
  },
  {
    id: "s07",
    code: "Modul 07",
    lec: "DP 4–5 (Mg 7)",
    title: "Single-Row Functions: Character, Number, Date, Conversion & NULL",
    color: "linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)",
    summary: "Mengolah data per baris secara presisi menggunakan tabel DUAL, fungsi teks, angka, tanggal, konversi tipe data eksplisit (TO_CHAR/TO_DATE/TO_NUMBER), serta penanganan NULL dan logika bersyarat (NVL, NVL2, COALESCE, CASE, DECODE).",
    keywords: "single row functions dual lower upper initcap substr instr length lpad rpad trim replace round trunc mod sysdate months_between add_months to_char to_date to_number nvl nvl2 nullif coalesce case decode",
    sources: [
      { id: "sbd-dp4", location: "DP Section 4–5", snippet: "Fungsi teks, angka, tanggal, konversi TO_CHAR/TO_DATE, NVL/NVL2/COALESCE, dan logika bersyarat CASE." }
    ],
    sections: [
      {
        heading: "Katalog 5 Kelompok Single-Row Functions Oracle",
        type: "table",
        headers: ["Kelompok", "Fungsi Utama", "Contoh & Output"],
        rows: [
          ["Character", "LOWER, UPPER, INITCAP, CONCAT, SUBSTR, LENGTH, INSTR, LPAD/RPAD, TRIM, REPLACE", "SUBSTR('Polines', 1, 4) → 'Poli'; INSTR('Polines', 'i') → 4; LPAD(50, 5, '0') → '00050'"],
          ["Number", "ROUND(n, d), TRUNC(n, d), MOD(m, n)", "ROUND(45.926, 2) → 45.93; TRUNC(45.926, 2) → 45.92; MOD(17, 5) → 2"],
          ["Date", "SYSDATE, MONTHS_BETWEEN, ADD_MONTHS, NEXT_DAY, LAST_DAY, ROUND/TRUNC(date)", "ADD_MONTHS(SYSDATE, 3) → 3 bulan ke depan; LAST_DAY(SYSDATE) → akhir bulan ini"],
          ["Conversion", "TO_CHAR(date/num, fmt), TO_DATE(str, fmt), TO_NUMBER(str, fmt)", "TO_CHAR(salary, '$99,999.00') → '$12,000.00'"],
          ["NULL & Kondisi", "NVL(a,b), NVL2(a,b,c), NULLIF(a,b), COALESCE(a,b,c...), CASE, DECODE", "COALESCE(comm, bonus, 0) ambil nilai pertama yang non-NULL"]
        ],
        detail: "Single-Row Functions menerima 1 baris masukan dan mengembalikan tepat 1 nilai keluaran untuk setiap baris. Fungsi-fungsi ini dapat disarang (nested) dan dievaluasi dari dalam ke luar."
      },
      {
        heading: "Contoh Praktis: Date, Konversi, NVL2 & CASE",
        type: "code",
        lang: "Oracle SQL — Single-Row Functions & CASE",
        code: `SELECT INITCAP(last_name) AS nama,
       TO_CHAR(hire_date, 'DD Mon YYYY') AS tgl_masuk,
       ROUND(MONTHS_BETWEEN(SYSDATE, hire_date) / 12, 1) AS masa_kerja_thn,
       NVL2(commission_pct, 'Ada Komisi', 'Tanpa Komisi') AS status_komisi,
       CASE
         WHEN salary >= 10000 THEN 'Grade A'
         WHEN salary >= 6000  THEN 'Grade B'
         ELSE 'Grade C'
       END AS kategori_gaji
FROM   employees;`,
        note: "Tabel dummy DUAL (misal: SELECT ROUND(15.78, 1) FROM dual;) milik user SYS digunakan untuk menguji fungsi tanpa perlu mengakses tabel data.",
        detailPoints: [
          "Format tanggal TO_CHAR populer: YYYY (4 digit tahun), MM (bulan angka), MON (Dec), MONTH (December), DD (tanggal), DAY (Saturday), fm (menghilangkan spasi ekstra/nol di depan).",
          "Format RR vs YY pada TO_DATE: RR secara cerdas menebak abad 1900 vs 2000 untuk input tahun 2 digit (misal '95' → 1995), sedangkan YY selalu memakai abad saat ini (2095).",
          "CASE adalah standar ANSI SQL yang mendukung operator rentang (>, BETWEEN, IN), sedangkan DECODE khas Oracle hanya untuk perbandingan sama dengan (=)."
        ],
        analogy: { title: "Mesin Stempel Per Berkas", body: "Single-Row Function memproses satu baris lalu menghasilkan satu keluaran tepat untuk baris itu—seperti mesin stempel yang memformat tiap surat satu per satu tanpa menggabungkannya." },
        workedExample: {
          title: "Membangun Kode Karyawan & Kategori Gaji dengan CASE",
          problem: "Buat kode dari 3 huruf awal last_name (kapital) + tahun masuk, lalu hitung gaji baru (+10% IT_PROG, +5% SA_REP).",
          steps: [
            { label: "Potong & Kapitalkan Nama", body: "Ambil SUBSTR(last_name, 1, 3) lalu bungkus UPPER(...)." },
            { label: "Ekstrak Tahun Masuk", body: "Gunakan TO_CHAR(hire_date, 'YYYY') dan gabung dengan operator ||." },
            { label: "Terapkan CASE", body: "Selesaikan dengan ekspresi CASE agar standar ANSI dan mudah dibaca.", code: "SELECT UPPER(SUBSTR(last_name,1,3)) || TO_CHAR(hire_date,'YYYY') AS kode,\n       CASE job_id WHEN 'IT_PROG' THEN salary*1.10 WHEN 'SA_REP' THEN salary*1.05 ELSE salary END AS gaji_baru\nFROM employees;", lang: "Oracle SQL" }
          ],
          answer: "Fungsi bersarang selalu dievaluasi dari bagian paling dalam ke luar."
        },
        pitfalls: [
          { wrong: "Mengira indeks SUBSTR di Oracle dimulai dari 0 seperti Python.", why: "SQL Oracle berbasis 1-indexed sehingga posisi 1 adalah huruf pertama.", fix: "SUBSTR('DATABASE', 5, 4) menghasilkan 'BASE', bukan 'ASE'." }
        ]
      }
    ],
    flashcards: [
      { front: "ROUND vs TRUNC", back: "ROUND membulatkan angka ke digit terdekat; TRUNC memotong digit langsung tanpa pembulatan." },
      { front: "NVL vs NVL2 vs NULLIF", back: "NVL(a,b) ganti NULL dgn b; NVL2(a,b,c) jika a≠NULL→b else c; NULLIF(a,b) jika a=b→NULL else a." },
      { front: "Fungsi Tabel DUAL", back: "Tabel bawaan Oracle berisi 1 baris 1 kolom untuk menjalankan ekspresi/fungsi seperti SELECT SYSDATE FROM dual;" },
      { front: "CASE vs DECODE", back: "CASE (ANSI SQL) mendukung kondisi rentang (>, BETWEEN); DECODE (khusus Oracle) hanya untuk pencocokan sama dengan (=)." }
    ],
    quiz: [
      { q: "Berapakah hasil dari `ROUND(45.926, -1)` dan `TRUNC(45.926, 1)` di Oracle SQL?", opts: ["A. 50 dan 45.0","B. 50 dan 45.9","C. 46 dan 45.9","D. 40 dan 46.0"], ans: "B", exp: "Argumen -1 pada ROUND membulatkan ke puluhan terdekat (45.926 → 50); TRUNC(..., 1) memotong ke 1 desimal (45.9).", sec: 0, why: ["TRUNC(45.926, 1) mempertahankan satu digit di belakang koma (45.9), bukan memotong ke 45.0.","","ROUND(45.926, -1) membulatkan ke puluhan terdekat (50), bukan satuan terdekat (46).","45.926 lebih dekat ke 50 daripada 40, dan TRUNC tidak melakukan pembulatan ke atas menjadi 46.0."] },
      { q: "Apa hasil dari `SUBSTR('DATABASE', 5, 4)`?", opts: ["A. 'BASE'","B. 'DATA'","C. 'ATAB'","D. 'ASE'"], ans: "A", exp: "Indeks di Oracle dimulai dari 1: karakter ke-5 adalah 'B', diambil 4 karakter → 'BASE'.", sec: 0, why: ["","'DATA' adalah hasil SUBSTR('DATABASE', 1, 4), bukan mulai dari posisi ke-5.","'ATAB' dimulai dari karakter ke-2, bukan karakter ke-5.","'ASE' hanya 3 karakter mulai posisi ke-6 (kesalahan umum mengira indeks Oracle mulai dari 0)."] },
      { q: "Fungsi `NVL2(commission_pct, salary * 1.1, salary)` akan mengembalikan...", opts: ["A. Selalu NULL","B. Error karena beda tipe data","C. salary * 1.1 jika commission_pct TIDAK NULL, dan salary jika NULL","D. salary * 1.1 jika commission_pct NULL"], ans: "C", exp: "NVL2(expr1, expr2, expr3) mengembalikan expr2 jika expr1 NOT NULL, dan expr3 jika expr1 NULL.", sec: 1, why: ["NVL2 justru dibuat untuk mengganti kemungkinan NULL dengan salah satu dari dua ekspresi hasil.","Kedua cabang hasil (salary * 1.1 dan salary) bertipe NUMBER yang sama sehingga tidak error.","","Kebalikannya: argumen kedua dikembalikan bila argumen pertama TIDAK NULL, bukan saat NULL."] },
      { q: "Apa hasil dari `NULLIF(LENGTH('Budi'), LENGTH('Andi'))`?", opts: ["A. NULL","B. TRUE","C. 4","D. 0"], ans: "A", why: ["","NULLIF bukan operator pembanding yang mengembalikan Boolean.","4 adalah panjang kedua nama. NULLIF masih harus membandingkan kedua hasil tersebut.","NULLIF tidak mengurangkan dua nilai yang sama."], exp: "Kedua panjang string sama-sama 4; karena kedua argumen sama, NULLIF mengembalikan NULL.", sec: 0 },
      { q: "Dalam konversi tanggal `TO_CHAR(hire_date, 'fmDD Month YYYY')`, fungsi awalan `fm` (fill mode) adalah...", opts: ["A. Mengubah bahasa ke Indonesia","B. Menghapus padding spasi dan nol","C. Mengubah format ke huruf kapital semua","D. Menampilkan jam dan menit"], ans: "B", exp: "Fill mode (fm) membuang padding spasi di nama bulan dan leading zero pada tanggal/bulan.", sec: 1, why: ["Pengaturan bahasa bulan diatur lewat parameter NLS_DATE_LANGUAGE, bukan awalan fm.","","Huruf kapital ditentukan oleh penulisan format 'MONTH', bukan awalan fm.","Jam dan menit ditampilkan dengan elemen HH24:MI, bukan fm."] },
      { q: "Ekspresi tanggal `SYSDATE + 7` di Oracle menghasilkan...", opts: ["A. 7 hari dari sekarang","B. 7 bulan dari sekarang","C. Error tipe data","D. 7 jam dari sekarang"], ans: "A", exp: "Penambahan/pengurangan angka bulat pada tipe DATE di Oracle beroperasi dalam satuan HARI.", sec: 1, why: ["","Untuk menambah bulan di Oracle dipakai fungsi ADD_MONTHS(SYSDATE, 7), bukan + 7.","Oracle secara alami mendukung aritmetika DATE + NUMBER dalam satuan hari tanpa error.","Untuk menambah 7 jam dipakai SYSDATE + 7/24, bukan + 7."] }
    ],
    essays: [
      {
        case: "Tulis query menggunakan fungsi string dan tanggal untuk membuat kode karyawan dari 3 huruf pertama `last_name` (huruf besar semua) digabung tahun masuk (`YYYY`), serta tampilkan gaji baru dengan ekspresi CASE (+10% jika job_id 'IT_PROG', +5% jika 'SA_REP', selain itu tetap)!",
        points: [
          "SELECT UPPER(SUBSTR(last_name, 1, 3)) || TO_CHAR(hire_date, 'YYYY') AS kode_peg,",
          "       last_name, salary,",
          "       CASE job_id WHEN 'IT_PROG' THEN salary * 1.10 WHEN 'SA_REP' THEN salary * 1.05 ELSE salary END AS gaji_baru",
          "FROM employees;"
        ]
      }
    ]
  },
  {
    id: "s08",
    code: "Modul 08",
    lec: "DP 8–9 (Mg 7)",
    title: "Group Functions, GROUP BY, HAVING, ROLLUP & CUBE",
    color: "linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)",
    summary: "Mengolah ringkasan laporan lintas baris dengan fungsi agregasi (AVG, SUM, MIN, MAX, COUNT, STDDEV, VARIANCE), aturan ketat GROUP BY dan HAVING, urutan eksekusi SQL, serta subtotal otomatis dengan ROLLUP & CUBE.",
    keywords: "group functions avg sum min max count distinct stddev variance group by having rollup cube grouping sets",
    sources: [
      { id: "sbd-dp8", location: "DP Section 8–9", snippet: "Fungsi agregasi, perilaku terhadap NULL, perbedaan WHERE vs HAVING, serta ROLLUP & CUBE." }
    ],
    sections: [
      {
        heading: "Perilaku Group Functions terhadap NULL & Tipe Data",
        type: "table",
        headers: ["Fungsi Grup", "Tipe Data yang Didukung", "Perilaku terhadap NULL"],
        rows: [
          ["SUM, AVG, STDDEV, VARIANCE", "Hanya NUMBER", "Mengabaikan NULL (gunakan NVL jika NULL harus dihitung sebagai 0)"],
          ["MIN, MAX", "NUMBER, VARCHAR2, DATE", "Mengabaikan NULL"],
          ["COUNT(*)", "Semua tipe (hitung baris)", "Menghitung SEMUA baris termasuk NULL & duplikat"],
          ["COUNT(kolom)", "Semua tipe", "Hanya menghitung baris di mana kolom TIDAK NULL"],
          ["COUNT(DISTINCT kolom)", "Semua tipe", "Menghitung jumlah nilai UNIK yang tidak NULL"]
        ],
        detail: "Hati-hati pada AVG(commission_pct): jika hanya 35 dari 107 karyawan yang punya komisi, Oracle membagi total komisi dengan 35 (bukan 107). Jika ingin rata-rata seluruh karyawan, wajib tulis AVG(NVL(commission_pct, 0))."
      },
      {
        heading: "Urutan Eksekusi Logis SQL & Perbedaan WHERE vs HAVING",
        type: "flow",
        steps: [
          { title: "1. FROM", body: "Ambil tabel sumber.", pill: "Sumber" },
          { title: "2. WHERE", body: "Saring baris mentah (TAK BOLEH ada fungsi agregasi!).", pill: "Filter Baris" },
          { title: "3. GROUP BY", body: "Kelompokkan baris berdasarkan kolom kunci.", pill: "Grup" },
          { title: "4. HAVING", body: "Saring grup berdasarkan hasil fungsi agregasi.", pill: "Filter Grup" },
          { title: "5. SELECT → ORDER BY", body: "Tampilkan kolom & urutkan hasil akhir.", pill: "Output" }
        ],
        note: "Aturan Emas GROUP BY: setiap kolom di daftar SELECT yang tidak berada di dalam fungsi agregasi WAJIB dicantumkan di klausa GROUP BY (jika tidak → ORA-00979)."
      },
      {
        heading: "Contoh SQL: GROUP BY, HAVING, ROLLUP & CUBE",
        type: "code",
        lang: "Oracle SQL — Agregasi, HAVING & ROLLUP",
        code: `-- 1. Laporan rata-rata gaji per departemen di atas 7000
SELECT department_id,
       COUNT(*) AS jml_karyawan,
       ROUND(AVG(salary), 2) AS rata_gaji,
       MAX(salary) AS gaji_tertinggi
FROM   employees
WHERE  department_id IS NOT NULL
GROUP BY department_id
HAVING AVG(salary) > 7000
ORDER BY rata_gaji DESC;

-- 2. Subtotal hirarkis & Grand Total otomatis dengan ROLLUP
SELECT department_id, job_id, SUM(salary) AS total_gaji
FROM   employees
GROUP BY ROLLUP(department_id, job_id);`,
        note: "ROLLUP(a, b) menghasilkan 3 level agregasi: (a, b), (a), dan () grand total. CUBE(a, b) menghasilkan semua 4 kombinasi: (a, b), (a), (b), dan ().",
        analogy: { title: "Rekap Absensi per Kelas", body: "GROUP BY mengelompokkan lembar absen berdasarkan kelas; HAVING memilih kelas yang jumlah hadirnya > 20; sedangkan ROLLUP menambahkan baris subtotal di bawah tiap jurusan dan grand total di paling akhir." },
        workedExample: {
          title: "Memperbaiki Error ORA-00934 (Fungsi Grup di WHERE)",
          problem: "Query `SELECT department_id, COUNT(*) FROM employees WHERE COUNT(*) >= 3 GROUP BY department_id;` gagal dijalankan.",
          steps: [
            { label: "Cek Urutan Eksekusi SQL", body: "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY." },
            { label: "Diagnosa Masalah", body: "Saat WHERE berjalan, baris belum dikelompokkan sehingga COUNT(*) belum ada." },
            { label: "Pindahkan ke HAVING", body: "Ganti WHERE menjadi HAVING tepat sesudah GROUP BY.", code: "SELECT department_id, COUNT(*) AS jml\nFROM employees\nGROUP BY department_id\nHAVING COUNT(*) >= 3\nORDER BY department_id;", lang: "Oracle SQL" }
          ],
          answer: "Aturan cepat: syarat baris biasa di WHERE; syarat hasil agregasi di HAVING."
        },
        pitfalls: [
          { wrong: "Mengira AVG(commission_pct) otomatis membagi dengan jumlah seluruh karyawan.", why: "Semua fungsi grup selain COUNT(*) mengabaikan baris NULL.", fix: "Bungkus dengan NVL(commission_pct, 0) bila ingin baris NULL ikut dihitung sebagai 0." }
        ]
      }
    ],
    flashcards: [
      { front: "WHERE vs HAVING", back: "WHERE menyaring baris sebelum dikelompokkan (tanpa fungsi grup); HAVING menyaring grup setelah GROUP BY (pakai fungsi grup)." },
      { front: "COUNT(*) vs COUNT(col)", back: "COUNT(*) hitung semua baris termasuk NULL; COUNT(col) hanya hitung baris yang kolomnya bukan NULL." },
      { front: "ROLLUP vs CUBE", back: "ROLLUP buat subtotal hirarkis kanan-ke-kiri; CUBE buat subtotal untuk seluruh kombinasi silang kolom." },
      { front: "AVG dengan NULL", back: "AVG mengabaikan NULL; bungkus kolom dengan NVL(col, 0) jika baris NULL ingin ikut menjadi pembagi." }
    ],
    quiz: [
      { q: "Query `SELECT department_id, job_id, AVG(salary) FROM employees GROUP BY department_id;` akan gagal karena...", opts: ["A. Klausa GROUP BY mewajibkan penulisan ORDER BY secara eksplisit di baris akhir query","B. Kolom `job_id` ada di SELECT tetapi tidak dimasukkan ke dalam klausa GROUP BY","C. Fungsi agregat AVG tidak dapat digabungkan dengan klausa GROUP BY pada Oracle SQL","D. Setiap query dengan fungsi agregat wajib selalu menyertakan klausa HAVING tambahan"], ans: "B", exp: "Semua kolom non-agregasi pada SELECT wajib masuk ke dalam klausa GROUP BY.", sec: 1, why: ["Klausa ORDER BY selalu opsional dan tidak diwajibkan oleh GROUP BY.","","AVG adalah fungsi grup yang justru dirancang untuk bekerja bersama GROUP BY.","HAVING hanya perlu ditulis jika ingin menyaring hasil kelompok agregasi."] },
      { q: "Manakah fungsi agregasi yang DAPAT digunakan pada kolom bertipe DATE atau VARCHAR2?", opts: ["A. SUM dan AVG","B. STDDEV dan VARIANCE","C. MIN dan MAX","D. AVG dan MAX"], ans: "C", exp: "MIN, MAX, dan COUNT mendukung semua tipe data; SUM, AVG, STDDEV, dan VARIANCE khusus tipe NUMBER.", sec: 0, why: ["SUM dan AVG hanya bekerja pada nilai numerik (NUMBER), tidak bisa untuk teks atau tanggal.","STDDEV dan VARIANCE menghitung simpangan statistik numerik sehingga gagal pada VARCHAR2/DATE.","","MAX memang mendukung tanggal/teks, tetapi AVG hanya berlaku untuk tipe NUMBER."] },
      { q: "Untuk menyaring departemen yang memiliki jumlah karyawan lebih dari 5 orang, klausa yang benar adalah...", opts: ["A. HAVING COUNT(*) > 5","B. GROUP BY COUNT(*) > 5","C. ORDER BY COUNT(*) > 5","D. WHERE COUNT(*) > 5"], ans: "A", exp: "Syarat yang mengandung fungsi grup wajib diletakkan pada klausa HAVING.", sec: 1, why: ["","GROUP BY hanya menyebutkan kolom pengelompokan, bukan syarat perbandingan seperti > 5.","ORDER BY mengurutkan hasil akhir, bukan menyaring kelompok.","WHERE dieksekusi sebelum pengelompokan sehingga melarang pemakaian fungsi agregat COUNT(*)."] },
      { q: "Sebuah tabel berisi 12 baris; 4 baris memiliki kolom `bonus` bernilai NULL. Berapakah hasil `COUNT(*)` dan `COUNT(bonus)`?", opts: ["A. 8 dan 12","B. 12 dan 12","C. 12 dan 8","D. 8 dan 8"], ans: "C", why: ["Urutannya terbalik. Tanda bintang menghitung baris, bukan hanya bonus yang terisi.","Hitungan kedua mengabaikan empat bonus yang bernilai NULL.","","COUNT(*) tetap menghitung empat baris yang bonusnya kosong."], exp: "COUNT(*) menghitung 12 baris penuh; COUNT(bonus) mengabaikan 4 NULL sehingga menghasilkan 8.", sec: 0 },
      { q: "Perbedaan hasil antara `GROUP BY ROLLUP(a, b)` dan `GROUP BY CUBE(a, b)` adalah...", opts: ["A. CUBE tidak menghasilkan grand total","B. ROLLUP menghasilkan subtotal (a,b), (a), dan grand total; CUBE menambahkan subtotal untuk (b) juga","C. ROLLUP hanya boleh 1 kolom","D. Keduanya selalu menghasilkan baris yang persis sama"], ans: "B", exp: "CUBE menghasilkan seluruh 2^n kombinasi subtotal (termasuk subtotal kolom b secara mandiri).", sec: 2, why: ["Baik ROLLUP maupun CUBE sama-sama menghasilkan baris grand total di akhir.","","ROLLUP dapat menerima banyak kolom untuk membuat subtotal berjenjang.","Pada dua kolom (a, b), CUBE menghasilkan lebih banyak baris karena menyertakan subtotal berdasarkan b saja."] }
    ],
    essays: [
      {
        case: "Jelaskan mengapa query berikut salah dan tuliskan perbaikannya: `SELECT department_id, COUNT(employee_id) FROM employees WHERE COUNT(employee_id) >= 3 GROUP BY department_id ORDER BY department_id;`",
        points: [
          "Kesalahan: fungsi grup COUNT(employee_id) diletakkan di klausa WHERE (WHERE dieksekusi sebelum GROUP BY sehingga tidak boleh berisi fungsi agregasi).",
          "Perbaikan: pindahkan kondisi ke klausa HAVING setelah GROUP BY.",
          "Query benar: SELECT department_id, COUNT(employee_id) FROM employees GROUP BY department_id HAVING COUNT(employee_id) >= 3 ORDER BY department_id;"
        ]
      }
    ]
  },
  {
    id: "s09",
    code: "Modul 09",
    lec: "DP 6–7 (Mg 9)",
    title: "Multi-Table JOINs: Cross, Natural, USING, ON, Outer & Nonequijoin",
    color: "linear-gradient(135deg, #0891b2 0%, #0284c7 100%)",
    summary: "Menggabungkan data dari dua hingga banyak tabel menggunakan standar ANSI SQL:1999: CROSS JOIN, NATURAL JOIN, USING, ON, 3-Table Join, Nonequijoin (rentang nilai), serta LEFT, RIGHT, dan FULL OUTER JOIN.",
    keywords: "join cross join cartesian product natural join using on equijoin nonequijoin inner join left outer right outer full outer 3 table join",
    sources: [
      { id: "sbd-dp6", location: "DP Section 6–7", snippet: "ANSI SQL JOIN: CROSS, NATURAL, USING, ON, Nonequijoin, serta LEFT/RIGHT/FULL OUTER JOIN." }
    ],
    sections: [
      {
        heading: "Perbandingan Lengkap 6 Jenis JOIN ANSI SQL",
        type: "table",
        headers: ["Tipe JOIN", "Cara Kerja", "Aturan & Jebakan Wajib Tahu"],
        rows: [
          ["CROSS JOIN", "Cartesian Product (setiap baris A × setiap baris B)", "A(10 baris) × B(5 baris) = 50 baris"],
          ["NATURAL JOIN", "Otomatis mencocokkan SEMUA kolom bernama sama di kedua tabel", "Kolom join TIDAK BOLEH diberi alias/prefix; hati-hati bila ada banyak kolom bernama sama (misal manager_id & department_id)"],
          ["JOIN ... USING(col)", "Mencocokkan kolom bernama sama yang dipilih secara eksplisit", "Kolom di dalam USING dilarang memakai qualifier tabel (misal e.department_id → ERROR!)"],
          ["JOIN ... ON(cond)", "Paling fleksibel: beda nama kolom, 3+ tabel, dan Nonequijoin", "Wajib pakai alias tabel pada kolom yang sama namanya agar tidak 'column ambiguously defined'"],
          ["Nonequijoin", "Join memakai operator selain `=` (misal BETWEEN ... AND ...)", "Contoh klasik Oracle: employees ↔ job_grades"],
          ["LEFT / RIGHT / FULL OUTER", "Mempertahankan baris yang tidak punya pasangan di sisi kiri, kanan, atau keduanya", "Kolom dari sisi tanpa pasangan diisi NULL"]
        ],
        detail: "Aturan jumlah kondisi join: untuk menggabungkan N tabel tanpa Cartesian Product yang tak disengaja, diperlukan minimal (N - 1) kondisi join."
      },
      {
        heading: "Contoh SQL: 3-Table Join, Outer Join & Nonequijoin",
        type: "code",
        lang: "Oracle SQL — Beragam Teknik JOIN",
        code: `-- 1. Join 3 tabel dengan ON + LEFT OUTER JOIN
SELECT e.last_name, d.department_name, l.city
FROM   employees e
LEFT OUTER JOIN departments d ON (e.department_id = d.department_id)
LEFT OUTER JOIN locations l   ON (d.location_id = l.location_id);

-- 2. JOIN dengan USING (perhatikan: department_id TANPA alias!)
SELECT e.last_name, department_id, d.department_name
FROM   employees e
JOIN   departments d USING (department_id);

-- 3. Nonequijoin (cocokkan gaji ke rentang job_grades)
SELECT e.last_name, e.salary, j.grade_level
FROM   employees e
JOIN   job_grades j ON (e.salary BETWEEN j.lowest_sal AND j.highest_sal);`,
        note: "Di Oracle sintaks lama, Outer Join kadang memakai tanda (+), namun standar modern yang diujikan di RPS & Oracle Academy adalah ANSI SQL (LEFT/RIGHT/FULL OUTER JOIN).",
        analogy: { title: "Menyandingkan Daftar Hadir & Nilai", body: "INNER JOIN hanya mencetak mahasiswa yang hadir di kedua daftar; LEFT OUTER JOIN mencetak semua nama dari daftar kiri meski belum punya nilai di daftar kanan (diisi kosong/NULL)." },
        workedExample: {
          title: "Mengapa Join ON Lebih Aman daripada NATURAL JOIN",
          problem: "Tampilkan last_name, department_name, dan city pegawai di Seattle memakai 3 tabel.",
          steps: [
            { label: "Identifikasi Risiko NATURAL JOIN", body: "employees dan departments sama-sama memiliki department_id DAN manager_id, sehingga NATURAL JOIN mencocokkan keduanya dan membuang banyak baris." },
            { label: "Tentukan Jumlah Kondisi Join", body: "3 tabel membutuhkan minimal 3 - 1 = 2 kondisi join eksplisit dengan klausa ON." },
            { label: "Tulis Query 3 Tabel", body: "Beri alias e, d, l lalu saring city = 'Seattle'.", code: "SELECT e.last_name, d.department_name, l.city\nFROM employees e\nJOIN departments d ON (e.department_id = d.department_id)\nJOIN locations l ON (d.location_id = l.location_id)\nWHERE l.city = 'Seattle';", lang: "Oracle SQL" }
          ],
          answer: "JOIN ... ON memberi kendali penuh dan mencegah penyaringan tersembunyi akibat kesamaan nama kolom lain."
        },
        pitfalls: [
          { wrong: "Menulis e.department_id saat menggunakan JOIN ... USING(department_id).", why: "Oracle melarang qualifier/alias pada kolom yang disebut di klausa USING.", fix: "Tulis department_id polos tanpa prefix tabel di SELECT maupun WHERE." }
        ]
      }
    ],
    flashcards: [
      { front: "Aturan Qualifier pada USING", back: "Kolom yang dipakai di klausa USING(col) TIDAK BOLEH diberi prefix/alias tabel di SELECT maupun WHERE." },
      { front: "Nonequijoin", back: "Join yang kondisinya memakai operator rentang/ketidaksamaan seperti BETWEEN, >, atau < (contoh: employees dan job_grades)." },
      { front: "Jumlah Minimum Kondisi JOIN", back: "Menggabungkan N tabel memerlukan minimal (N - 1) kondisi join agar tidak terjadi Cartesian Product." },
      { front: "FULL OUTER JOIN", back: "Menggabungkan hasil INNER JOIN plus seluruh baris tak berpasangan dari tabel kiri MAUPUN tabel kanan." }
    ],
    quiz: [
      { why: ["15 hanya menghitung X. Setiap baris X juga berpasangan dengan empat baris Y.","4 hanya menghitung Y. Setiap baris Y digunakan oleh kelima belas baris X.","","19 berasal dari penjumlahan. Susun kisi 15 baris dan 4 kolom untuk menghitung pasangan."], q: "Tabel X punya 15 baris dan Tabel Y punya 4 baris. Berapakah jumlah baris hasil `SELECT * FROM X CROSS JOIN Y`?", opts: ["A. 15 baris","B. 4 baris","C. 60 baris","D. 19 baris"], ans: "C", exp: "CROSS JOIN menghasilkan Cartesian Product: 15 × 4 = 60 baris.", sec: 0 },
      { why: ["Alias satu huruf sah untuk kolom lain, misalnya e.last_name.","Di dalam USING, tulis nama kolom bersama tanpa awalan tabel.","Jenis join menentukan baris yang dipertahankan, bukan cara menulis kolom USING.",""], q: "Mengapa query `SELECT e.last_name, e.department_id, d.department_name FROM employees e JOIN departments d USING (department_id);` error di Oracle?", opts: ["A. Alias satu huruf tidak diizinkan untuk tabel yang memakai klausa USING","B. Nama kolom di dalam USING perlu diberi awalan tabel yang menjadi sumber data","C. Kolom dengan nama sama hanya bisa dipilih jika kedua tabel memakai OUTER JOIN","D. Kolom bersama hasil USING harus ditulis tanpa awalan e. di SELECT"], ans: "D", exp: "Oracle melarang qualifier tabel pada kolom yang disebut di dalam klausa USING.", sec: 0 },
      { why: ["INNER hanya mempertahankan baris yang cocok.","RIGHT mempertahankan semua departemen di sisi kanan, bukan semua karyawan.","","NATURAL JOIN biasa memerlukan kecocokan kolom senama. Karyawan tanpa departemen akan hilang."], q: "Untuk menampilkan SEMUA karyawan termasuk karyawan baru yang `department_id`-nya masih NULL (dengan tabel `employees` di sisi kiri), join yang tepat adalah...", opts: ["A. INNER JOIN","B. RIGHT OUTER JOIN","C. LEFT OUTER JOIN","D. NATURAL JOIN"], ans: "C", exp: "LEFT OUTER JOIN menjaga seluruh baris tabel kiri (`employees`) tetap tampil walau tidak punya pasangan di kanan.", sec: 0 },
      { why: ["","Pasangan tanpa syarat dihasilkan oleh CROSS JOIN.","Tidak ada pembatas baris otomatis. Periksa kolom yang namanya sama.","NULL di kolom yang tidak dibandingkan tidak menggugurkan satu baris."], q: "Mengapa `NATURAL JOIN` antara tabel `employees` dan `departments` sering memberi hasil lebih sedikit daripada yang diharapkan?", opts: ["A. Join memeriksa kecocokan department_id sekaligus manager_id","B. NATURAL JOIN berperilaku seperti Cartesian Product yang mengalikan baris kedua tabel","C. NATURAL JOIN membatasi keluaran secara bawaan hanya pada sepuluh baris data pertama","D. NATURAL JOIN secara otomatis menyaring keluar semua baris yang memiliki kolom bertipe NULL"], ans: "A", exp: "NATURAL JOIN mencocokkan semua kolom bernama identik; karyawan yang manajernya bukan kepala departemennya otomatis gugur!", sec: 0 },
      { why: ["Enam menghubungkan setiap pasangan tabel. Rantai A–B–C–D sudah cukup.","Dua hubungan belum dapat menghubungkan empat tabel.","Empat hubungan dapat membentuk siklus. Pertanyaannya meminta jumlah minimum.",""], q: "Empat tabel membentuk rantai A–B–C–D. Setiap pasangan bertetangga membutuhkan satu kondisi JOIN. Berapa kondisi yang diperlukan?", opts: ["A. 6 kondisi","B. 2 kondisi","C. 4 kondisi","D. 3 kondisi"], ans: "D", exp: "Rumus N - 1: 4 tabel membutuhkan minimal 3 kondisi join.", sec: 1 }
    ],
    essays: [
      {
        case: "Tulis query ANSI SQL 3 tabel untuk menampilkan `last_name`, `department_name`, dan `city` bagi semua karyawan yang bekerja di kota 'Seattle', termasuk penjelasan mengapa kita memakai `ON` dan bukan `NATURAL JOIN`!",
        points: [
          "Query: SELECT e.last_name, d.department_name, l.city FROM employees e JOIN departments d ON (e.department_id = d.department_id) JOIN locations l ON (d.location_id = l.location_id) WHERE l.city = 'Seattle';",
          "Alasan memakai ON (bukan NATURAL JOIN): tabel employees dan departments memiliki dua kolom bernama sama (department_id dan manager_id), sehingga NATURAL JOIN akan salah mencocokkan manager_id juga."
        ]
      }
    ]
  },
  {
    id: "s10",
    code: "Modul 10",
    lec: "DP 6 & 10 (Mg 10)",
    title: "Self-Join, Hierarchical Query & Subqueries",
    color: "linear-gradient(135deg, #6d28d9 0%, #8b5cf6 100%)",
    summary: "Menguasai Self-Join pada satu tabel, penelusuran struktur pohon (START WITH & CONNECT BY PRIOR), serta Single-Row, Multiple-Row (IN/ANY/ALL), Correlated Subquery (EXISTS), dan WITH Clause (CTE).",
    keywords: "self join hierarchical query start with connect by prior level subquery single row multiple row in any all not in null correlated exists with cte",
    sources: [
      { id: "sbd-dp10", location: "DP Section 10", snippet: "Single-row/multiple-row subquery, jebakan NOT IN + NULL, Correlated Subquery (EXISTS), dan WITH Clause." }
    ],
    sections: [
      {
        heading: "Self-Join & Hierarchical Query (Organisasi Bertingkat)",
        type: "code",
        lang: "Oracle SQL — Self-Join & Hierarchical Tree",
        code: `-- 1. Self-Join (Menampilkan Karyawan beserta Nama Manajernya)
SELECT w.last_name AS karyawan, NVL(m.last_name, 'TOP BOSS') AS manajer
FROM   employees w
LEFT JOIN employees m ON (w.manager_id = m.employee_id);

-- 2. Hierarchical Query Top-Down (CEO → Manajer → Staf)
SELECT LPAD(' ', 2*(LEVEL-1)) || last_name AS struktur_org,
       employee_id, manager_id, LEVEL
FROM   employees
START WITH manager_id IS NULL
CONNECT BY PRIOR employee_id = manager_id;`,
        note: "PRIOR di sisi employee_id (PRIOR employee_id = manager_id) berjalan Top-Down (atasan → bawahan). Dibalik (PRIOR manager_id = employee_id) berjalan Bottom-Up (bawahan → atasan).",
        detailPoints: [
          "START WITH menentukan titik awal (root) pohon. Pseudo-column LEVEL bernilai 1 untuk root, 2 untuk anak langsungnya, dst.",
          "Menyaring satu cabang pohon beserta seluruh bawahannya diletakkan di klausa CONNECT BY (bukan WHERE, karena WHERE hanya membuang 1 node tanpa memotong bawahannya)."
        ]
      },
      {
        heading: "4 Jenis Subquery & Aturan Operatornya",
        type: "cards",
        items: [
          { title: "1️⃣ Single-Row Subquery", body: "Mengembalikan maks 1 baris. Pakai =, >, >=, <, <=, <>. Jika >1 baris → error ORA-01427!" },
          { title: "🔢 Multiple-Row (IN, ANY, ALL)", body: "IN = cocok salah satu; < ANY = kurang dari maks; > ANY = lebih dari min; < ALL = kurang dari min; > ALL = lebih dari maks." },
          { title: "⚠️ Jebakan NOT IN + NULL", body: "Jika hasil inner query mengandung satu saja NULL, maka `WHERE col NOT IN (subquery)` selalu mengembalikan 0 baris!" },
          { title: "🔄 Correlated & WITH (CTE)", body: "Correlated subquery merujuk kolom outer query (sering memakai EXISTS / NOT EXISTS). WITH Clause membuat tabel sementara yang rapi." }
        ],
        detail: "Untuk menghindari jebakan NOT IN saat ada NULL, selalu tambahkan `WHERE col IS NOT NULL` di dalam inner query, atau ganti dengan operator `NOT EXISTS`."
      },
      {
        heading: "Contoh SQL: Correlated Subquery & WITH Clause (CTE)",
        type: "code",
        lang: "Oracle SQL — Correlated Subquery & CTE",
        code: `-- 1. Correlated Subquery: gaji di atas rata-rata departemennya sendiri
SELECT e.last_name, e.department_id, e.salary
FROM   employees e
WHERE  e.salary > (SELECT AVG(salary)
                   FROM   employees
                   WHERE  department_id = e.department_id);

-- 2. WITH Clause (Common Table Expression)
WITH dept_avg AS (
  SELECT department_id, AVG(salary) AS avg_sal
  FROM   employees
  GROUP BY department_id
)
SELECT e.last_name, e.salary, ROUND(d.avg_sal, 2) AS rata_dept
FROM   employees e
JOIN   dept_avg d ON (e.department_id = d.department_id)
WHERE  e.salary > d.avg_sal;`,
        note: "Pairwise vs Non-Pairwise Multiple-Column Subquery: `WHERE (manager_id, dept_id) IN (SELECT ...)` mencocokkan pasangan persis secara bersamaan (pairwise).",
        analogy: { title: "Pertanyaan di Dalam Pertanyaan", body: "Subquery seperti bertanya ke teman terlebih dahulu ('berapa rata-rata gaji departemen ini?') lalu memakai jawaban itu untuk menyaring daftar akhir." },
        workedExample: {
          title: "Menghindari Jebakan NOT IN + NULL pada Daftar Non-Manajer",
          problem: "Query `WHERE employee_id NOT IN (SELECT manager_id FROM employees)` mengembalikan 0 baris.",
          steps: [
            { label: "Temukan Penyebab", body: "Baris CEO memiliki manager_id = NULL. Evaluasi `id != NULL` menghasilkan UNKNOWN sehingga seluruh query gagal lolos." },
            { label: "Perbaikan 1 — Filter IS NOT NULL", body: "Buang nilai NULL di dalam inner query." },
            { label: "Perbaikan 2 — Gunakan NOT EXISTS", body: "NOT EXISTS aman otomatis terhadap nilai NULL dan biasanya lebih cepat.", code: "SELECT e.last_name FROM employees e\nWHERE NOT EXISTS (\n  SELECT 1 FROM employees m WHERE m.manager_id = e.employee_id\n);", lang: "Oracle SQL" }
          ],
          answer: "Selalu curigai NULL setiap kali menulis operator NOT IN pada subquery."
        },
        pitfalls: [
          { wrong: "Menggunakan '=' pada subquery yang ternyata mengembalikan lebih dari satu baris.", why: "Operator single-row akan memicu ORA-01427.", fix: "Gunakan IN, ANY, atau ALL jika inner query berpotensi mengembalikan banyak baris." }
        ]
      }
    ],
    flashcards: [
      { front: "Top-Down vs Bottom-Up CONNECT BY", back: "Top-Down: PRIOR employee_id = manager_id. Bottom-Up: PRIOR manager_id = employee_id." },
      { front: "Jebakan NOT IN + NULL", back: "Jika subquery mengandung NULL, x NOT IN (...) mengevaluasi ke UNKNOWN dan mengembalikan 0 baris." },
      { front: "< ANY vs > ALL", back: "< ANY artinya lebih kecil dari nilai MAKSIMUM; > ALL artinya lebih besar dari nilai MAKSIMUM." },
      { front: "Correlated Subquery", back: "Subquery yang mereferensikan kolom outer query dan dievaluasi berulang sekali untuk tiap kandidat baris outer query." }
    ],
    quiz: [
      { q: "Pada Hierarchical Query Oracle, klausa `CONNECT BY PRIOR manager_id = employee_id` menelusuri hirarki ke arah...", opts: ["A. Top-down (atasan ke bawahan)","B. Acak","C. Dari bawahan ke atasan","D. Hanya menampilkan LEVEL 1"], ans: "C", exp: "PRIOR pada manager_id mengambil manager_id baris saat ini untuk dicari sebagai employee_id induknya (naik ke atas / bottom-up). Bentuk ini ekuivalen dengan penulisan di slide DP 6-4 hal. 20: CONNECT BY employee_id = PRIOR manager_id.", sec: 0, why: ["Top-down (atasan ke bawahan) memakai PRIOR di sisi employee_id: CONNECT BY PRIOR employee_id = manager_id.","Penelusuran hirarki selalu deterministik mengikuti arah kunci PRIOR, tidak acak.","","Klausa ini tetap melacak semua tingkat ke atas sampai akar puncak, tidak berhenti di LEVEL 1."] },
      { q: "Jika sebuah subquery mengembalikan daftar `(100, 102, NULL)`, berapakah baris yang dikembalikan oleh `SELECT last_name FROM employees WHERE employee_id NOT IN (subquery)`?", opts: ["A. Hanya karyawan dengan ID NULL","B. 0 baris (no rows selected)","C. Semua baris tabel","D. Semua karyawan kecuali 100 dan 102"], ans: "B", exp: "Karena evaluasi `id != NULL` adalah UNKNOWN, keseluruhan kondisi NOT IN tidak pernah TRUE.", sec: 1, why: ["Baris bernilai NULL pun menghasilkan perbandingan UNKNOWN dengan NULL sehingga tidak lolos.","","Kehadiran satu NULL di daftar NOT IN menggagalkan seluruh syarat, bukan meloloskan semua baris.","Secara intuitif banyak yang mengira 100 dan 102 saja yang tersaring, padahal NULL membuat hasil 0 baris."] },
      { q: "Kondisi `salary < ANY (4000, 7000, 11000)` setara dengan...", opts: ["A. salary = 7000","B. salary < 4000","C. salary < 11000","D. salary > 11000"], ans: "C", why: ["ANY dengan operator kurang dari tidak mencari kesamaan dengan nilai tengah.","Batas terkecil mengharuskan gaji lebih kecil dari semua nilai. Contohnya 5000 masih memenuhi ANY.","","Nilai di atas 11000 tidak lebih kecil dari satu pun anggota daftar."], exp: "Lebih kecil dari SALAH SATU nilai artinya cukup lebih kecil dari nilai tertingginya (11000).", sec: 1 },
      { q: "Apa yang terjadi jika operator `=` digunakan pada subquery yang ternyata mengembalikan 4 baris?", opts: ["A. Oracle memilih baris pertama","B. Oracle menjumlahkan keempat baris","C. Mengembalikan NULL","D. Galat banyak baris (ORA-01427)"], ans: "D", exp: "Operator single-row (=, >, <) hanya menerima 0 atau 1 baris.", sec: 1, why: ["Oracle tidak secara diam-diam memilih baris pertama ketika hasil subquery jamak.","Operator '=' hanya membandingkan nilai, tidak pernah menjumlahkan baris otomatis.","Query gagal dengan galat eksekusi ORA-01427, bukan mengembalikan NULL.",""] },
      { q: "Kelebihan utama menggunakan `WITH` Clause (CTE) pada query agregasi kompleks adalah...", opts: ["A. Menggantikan fungsi COMMIT dan ROLLBACK secara otomatis di akhir blok SELECT kompleks","B. Menamai hasil antara sehingga logika lebih mudah dibaca dan dirujuk ulang","C. Membuat tabel permanen baru di disk agar hasil agregasi tersimpan lintas sesi pengguna","D. Menghapus kebutuhan Primary Key dan constraint relasional pada seluruh tabel yang digabung"], ans: "B", exp: "WITH Clause meningkatkan keterbacaan dan dapat dimaterialisasi/dievaluasi sekali oleh optimizer ketika blok query yang sama dirujuk berulang kali (bila dirujuk sekali, Oracle dapat melakukan inline).", sec: 2, why: ["WITH Clause adalah bagian dari query SELECT dan tidak pernah mengelola transaksi COMMIT/ROLLBACK.","","CTE hanya hidup selama satu eksekusi query, bukan tabel permanen di disk.","CTE tidak mengubah atau menghapus constraint maupun Primary Key tabel sumber."] }
    ],
    essays: [
      {
        case: "Tulis query untuk menampilkan semua karyawan yang BUKAN merupakan manajer siapa pun, dengan menghindari jebakan NULL pada kolom `manager_id`!",
        points: [
          "Cara 1 (NOT IN aman): SELECT last_name FROM employees WHERE employee_id NOT IN (SELECT manager_id FROM employees WHERE manager_id IS NOT NULL);",
          "Cara 2 (NOT EXISTS): SELECT e.last_name FROM employees e WHERE NOT EXISTS (SELECT 1 FROM employees m WHERE m.manager_id = e.employee_id);",
          "Penjelasan: tanpa filter `IS NOT NULL` pada NOT IN, nilai NULL milik CEO akan membuat seluruh hasil query menjadi kosong."
        ]
      }
    ]
  },
  {
    id: "s11",
    code: "Modul 11",
    lec: "DP 12 (Mg 11–12 & 15)",
    title: "DML Lengkap: INSERT, UPDATE, DELETE, DEFAULT, MERGE & Multi-Table Insert",
    color: "linear-gradient(135deg, #be123c 0%, #e11d48 100%)",
    summary: "Mengubah data secara aman dengan INSERT (VALUES & subquery), UPDATE/DELETE (termasuk correlated subquery & efek PK/FK), kunci baris FOR UPDATE, DEFAULT, MERGE (Upsert), serta Multi-Table INSERT ALL dan FIRST.",
    keywords: "dml insert update delete default merge upsert multi table insert all first for update correlated update integrity",
    sources: [
      { id: "sbd-dp12", location: "DP Section 12", snippet: "Perintah DML INSERT, UPDATE, DELETE, DEFAULT, MERGE (Upsert), serta Multi-Table INSERT ALL dan FIRST." }
    ],
    sections: [
      {
        heading: "INSERT, UPDATE, DELETE & Keamanan Modifikasi Data",
        type: "code",
        lang: "Oracle SQL — INSERT, UPDATE, DELETE & FOR UPDATE",
        code: `-- 1. INSERT eksplisit + DEFAULT + konversi tanggal
INSERT INTO copy_emp (employee_id, last_name, hire_date, department_id)
VALUES (301, 'Budi Santoso', TO_DATE('19-12-2026', 'DD-MM-YYYY'), DEFAULT);

-- 2. INSERT dari subquery (TANPA kata kunci VALUES!)
INSERT INTO sales_reps (id, name, salary)
SELECT employee_id, last_name, salary FROM employees WHERE job_id LIKE '%REP%';

-- 3. UPDATE dengan subquery (WAJIB periksa klausa WHERE!)
UPDATE copy_emp
SET    salary = (SELECT salary FROM employees WHERE employee_id = 100)
WHERE  employee_id = 301;

-- 4. Kunci baris sebelum diedit agar tidak tertimpa sesi lain
SELECT employee_id, salary FROM copy_emp WHERE department_id = 50 FOR UPDATE;`,
        note: "Kesalahan paling fatal di DML adalah menjalankan UPDATE atau DELETE tanpa klausa WHERE — seluruh isi tabel akan langsung terubah atau terhapus!",
        detailPoints: [
          "Nilai NULL dapat dimasukkan secara implisit (tidak menyebut nama kolom di daftar INSERT) atau eksplisit (menulis kata kunci NULL di VALUES).",
          "DELETE baris induk yang masih dipakai oleh FK tabel anak akan ditolak Oracle (ORA-02292: child record found), kecuali FK memiliki ON DELETE CASCADE atau SET NULL.",
          "UPDATE juga bisa dilakukan dengan correlated subquery untuk menyinkronkan kolom berdasarkan tabel lain."
        ]
      },
      {
        heading: "MERGE (Upsert) & Multi-Table INSERT (ALL vs FIRST)",
        type: "code",
        lang: "Oracle SQL — MERGE & Conditional Multi-Table INSERT",
        code: `-- 1. MERGE: UPDATE jika sudah ada, INSERT jika belum ada
MERGE INTO copy_emp c
USING employees e ON (c.employee_id = e.employee_id)
WHEN MATCHED THEN
  UPDATE SET c.salary = e.salary, c.department_id = e.department_id
WHEN NOT MATCHED THEN
  INSERT (employee_id, last_name, salary)
  VALUES (e.employee_id, e.last_name, e.salary);

-- 2. Conditional INSERT FIRST (berhenti pada cabang WHEN pertama yang TRUE)
INSERT FIRST
  WHEN salary > 10000 THEN INTO high_sal VALUES (employee_id, salary)
  WHEN salary > 5000  THEN INTO mid_sal  VALUES (employee_id, salary)
  ELSE                     INTO low_sal  VALUES (employee_id, salary)
SELECT employee_id, salary FROM employees;`,
        note: "Perbedaan penting: INSERT ALL mengevaluasi SEMUA kondisi WHEN sehingga 1 baris bisa masuk ke beberapa tabel sekaligus; INSERT FIRST berhenti pada kondisi WHEN pertama yang cocok!",
        analogy: { title: "Loket Sortir Paket", body: "INSERT FIRST seperti jalur sortir eksklusif (paket besar langsung belok ke rak atas dan tidak dicek lagi); INSERT ALL menyalin paket ke setiap rak yang syaratnya terpenuhi." },
        workedExample: {
          title: "Mengelompokkan Gaji Karyawan Tanpa Duplikasi",
          problem: "Masukkan gaji > 10000 ke gaji_tinggi, > 5000 ke gaji_menengah, dan sisanya ke gaji_dasar.",
          steps: [
            { label: "Uji Risiko INSERT ALL", body: "Karyawan bergaji 12000 memenuhi >10000 DAN >5000 sehingga terduplikasi ke dua tabel." },
            { label: "Gunakan INSERT FIRST", body: "Urutkan batas tertinggi lebih dulu agar baris berhenti pada cabang pertama yang TRUE." },
            { label: "Cek Hasil", body: "Setiap karyawan dijamin masuk tepat satu tabel kategori gaji.", code: "INSERT FIRST\n  WHEN salary > 10000 THEN INTO gaji_tinggi VALUES (employee_id, salary)\n  WHEN salary > 5000  THEN INTO gaji_menengah VALUES (employee_id, salary)\n  ELSE                     INTO gaji_dasar VALUES (employee_id, salary)\nSELECT employee_id, salary FROM employees;", lang: "Oracle SQL" }
          ],
          answer: "INSERT FIRST menjaga kategori tetap mutually exclusive."
        },
        pitfalls: [
          { wrong: "Menulis kata kunci VALUES pada INSERT berbasis subquery.", why: "Sintaks Oracle menolak VALUES jika data diambil dari SELECT.", fix: "Langsung tulis INSERT INTO target SELECT ... FROM sumber." }
        ]
      }
    ],
    flashcards: [
      { front: "INSERT dengan Subquery", back: "Menyalin banyak baris dari tabel lain menggunakan `INSERT INTO target SELECT ...` TANPA kata kunci VALUES." },
      { front: "MERGE Statement", back: "Perintah DML gabungan (Upsert): melakukan UPDATE saat baris cocok (WHEN MATCHED) dan INSERT saat belum ada (WHEN NOT MATCHED)." },
      { front: "INSERT ALL vs INSERT FIRST", back: "INSERT ALL mengecek semua cabang WHEN (1 baris bisa masuk >1 tabel); INSERT FIRST berhenti di cabang WHEN pertama yang TRUE." },
      { front: "SELECT ... FOR UPDATE", back: "Mengunci baris terpilih (row-level lock) agar sesi lain tidak dapat mengubahnya hingga transaksi di-COMMIT atau ROLLBACK." }
    ],
    quiz: [
      { q: "Saat menyalin baris dari tabel `employees` ke `emp_archive` dengan subquery, sintaks yang benar adalah...", opts: ["A. INSERT VALUES INTO emp_archive SELECT * FROM employees;","B. INSERT INTO emp_archive VALUES (SELECT * FROM employees);","C. INSERT INTO emp_archive SELECT * FROM employees;","D. COPY FROM employees TO emp_archive;"], ans: "C", exp: "INSERT berbasis subquery tidak menggunakan kata kunci VALUES.", sec: 0, why: ["Kata kunci VALUES diletakkan sebelum tabel tujuan dan tidak dipakai untuk subquery INSERT.","Penulisan VALUES sebelum subquery memicu error sintaks di Oracle SQL.","","COPY FROM bukan perintah DML standar SQL untuk menyalin baris antar tabel."] },
      { q: "Jika karyawan bergaji 12.000 diproses oleh `INSERT ALL WHEN salary > 10000 INTO t1 WHEN salary > 5000 INTO t2 SELECT ...`, ke tabel mana saja baris tersebut masuk?", opts: ["A. Hanya t1","B. t1 dan t2","C. Hanya t2","D. Tidak masuk ke mana pun"], ans: "B", why: ["Syarat kedua juga terpenuhi. INSERT ALL tidak berhenti setelah kondisi pertama.","","Gaji 12000 juga melewati ambang 10000 sehingga t1 ikut menerima baris.","Kedua perbandingan bernilai benar untuk 12000."], exp: "INSERT ALL mengevaluasi semua klausa WHEN; karena 12.000 > 10.000 dan > 5.000, ia masuk ke keduanya. Gunakan INSERT FIRST jika hanya ingin masuk t1.", sec: 1 },
      { q: "Fungsi perintah `MERGE` dalam Oracle SQL adalah...", opts: ["A. Menghapus baris duplikat saja","B. Menggantikan fungsi JOIN","C. UPDATE bila cocok, INSERT bila belum ada","D. Menggabungkan dua tabel menjadi satu tabel permanen baru"], ans: "C", exp: "MERGE (Upsert) sangat efisien untuk sinkronisasi data gudang/tabel salinan.", sec: 1, why: ["MERGE menyinkronkan data baru dan perubahan, bukan sekadar menghapus duplikat.","MERGE adalah perintah DML pengubah data, sedangkan JOIN untuk membaca gabungan tabel.","","MERGE memodifikasi tabel target eksisting, bukan membentuk tabel struktur baru."] },
      { q: "Apa yang terjadi jika Anda menjalankan `DELETE FROM departments WHERE department_id = 50;` padahal masih ada karyawan di departemen 50 dan FK tidak memakai ON DELETE CASCADE?", opts: ["A. Ditolak karena ada baris anak","B. Tabel departments terhapus","C. Karyawan departemen 50 ikut terhapus","D. department_id karyawan otomatis jadi 0"], ans: "A", exp: "Referential Integrity melindungi data anak agar tidak menjadi yatim.", sec: 0, why: ["","DELETE hanya menghapus baris data, bukan menghapus struktur tabel, apalagi di sini ditolak FK.","Baris anak hanya ikut terhapus jika FK secara eksplisit didefinisikan dengan ON DELETE CASCADE.","Oracle tidak mengubah nilai FK anak menjadi 0; bahkan ON DELETE SET NULL hanya mengisi NULL bila diizinkan."] },
      { q: "Klausa yang ditambahkan pada perintah SELECT untuk mengunci baris sebelum dimodifikasi oleh sesi kita adalah...", opts: ["A. WITH READ ONLY","B. WITH CHECK OPTION","C. FOR UPDATE","D. CASCADE"], ans: "C", exp: "SELECT ... FOR UPDATE memasang kunci baris sampai transaksi diakhiri.", sec: 0, why: ["WITH READ ONLY dipakai pada definisi View untuk melarang DML, bukan mengunci baris SELECT.","WITH CHECK OPTION menjaga syarat WHERE pada View, bukan memasang lock baris.","","CASCADE dipakai pada constraint/penghapusan objek berelasi, bukan klausa penguncian baris."] }
    ],
    essays: [
      {
        case: "Jelaskan kapan sebaiknya menggunakan `INSERT FIRST` dibanding `INSERT ALL` pada proses pengelompokan gaji karyawan ke 3 tabel (`gaji_tinggi`, `gaji_menengah`, `gaji_dasar`), dan berikan contoh sintaks singkatnya!",
        points: [
          "Gunakan INSERT FIRST karena setiap karyawan hanya boleh masuk ke SATU kategori tabel saja (mutually exclusive).",
          "Jika memakai INSERT ALL dengan kondisi `> 10000` dan `> 5000`, karyawan bergaji 12000 akan terduplikasi di dua tabel sekaligus.",
          "Sintaks: INSERT FIRST WHEN salary > 10000 THEN INTO gaji_tinggi ... WHEN salary > 5000 THEN INTO gaji_menengah ... ELSE INTO gaji_dasar ... SELECT ... FROM employees;"
        ]
      }
    ]
  },
  {
    id: "s12",
    code: "Modul 12",
    lec: "DP 13–14 (DDL & Constraints)",
    title: "DDL (CREATE, ALTER, DROP, TRUNCATE) & 5 Constraints Oracle",
    color: "linear-gradient(135deg, #c2410c 0%, #ea580c 100%)",
    summary: "Membangun dan mengubah struktur tabel menggunakan DDL, memahami tipe data Oracle, perbedaan DELETE vs TRUNCATE vs DROP, serta menerapkan 5 Constraints (NOT NULL, UNIQUE, PK, FK, CHECK) di Column/Table-Level.",
    keywords: "ddl create table alter drop truncate rename flashback recyclebin constraints not null unique primary key foreign key check on delete cascade set null cascade constraints",
    sources: [
      { id: "sbd-dp13", location: "DP Section 13", snippet: "Tipe data Oracle, CREATE TABLE, ALTER, DROP, TRUNCATE, dan Recycle Bin." },
      { id: "sbd-dp14", location: "DP Section 14", snippet: "5 Constraints Oracle (NOT NULL, UNIQUE, PK, FK, CHECK) pada Column-Level dan Table-Level." }
    ],
    sections: [
      {
        heading: "5 Jenis Constraints di Oracle SQL (DP Section 14)",
        type: "table",
        headers: ["Constraint", "Fungsi", "Level Definisi", "Aturan & Opsi Penting"],
        rows: [
          ["NOT NULL", "Melarang nilai NULL pada kolom", "HANYA Column-Level", "Tidak bisa didefinisikan di Table-Level!"],
          ["UNIQUE", "Nilai kolom harus unik (boleh NULL)", "Column & Table-Level", "Otomatis membuat Unique Index"],
          ["PRIMARY KEY", "Unik + NOT NULL (maks 1 per tabel)", "Column & Table-Level", "Composite PK (2+ kolom) WAJIB di Table-Level"],
          ["FOREIGN KEY", "Merujuk PK/UK tabel induk", "Column & Table-Level", "ON DELETE CASCADE (hapus anak) atau ON DELETE SET NULL (set FK jadi NULL)"],
          ["CHECK", "Memvalidasi kondisi tiap baris", "Column & Table-Level", "Dilarang merujuk SYSDATE, USER, NEXTVAL, atau subquery"]
        ],
        detail: "Gunakan nama constraint yang deskriptif (misal `emp_dept_fk`, `emp_sal_chk`) agar saat terjadi error pelanggaran data, pesan error Oracle langsung menunjukkan aturan mana yang dilanggar."
      },
      {
        heading: "Contoh DDL Lengkap: CREATE TABLE, Constraints & ALTER TABLE",
        type: "code",
        lang: "Oracle SQL — DDL & Constraints",
        code: `CREATE TABLE mahasiswa (
  nim         VARCHAR2(15) CONSTRAINT mhs_pk PRIMARY KEY,
  nama        VARCHAR2(60) CONSTRAINT mhs_nama_nn NOT NULL,
  email       VARCHAR2(80) CONSTRAINT mhs_email_uk UNIQUE,
  ipk         NUMBER(3,2)  CONSTRAINT mhs_ipk_chk CHECK (ipk BETWEEN 0 AND 4),
  tgl_daftar  DATE         DEFAULT SYSDATE
);

CREATE TABLE krs (
  id_krs   NUMBER(8)    CONSTRAINT krs_pk PRIMARY KEY,
  nim      VARCHAR2(15) NOT NULL,
  kode_mk  VARCHAR2(10) NOT NULL,
  CONSTRAINT krs_mhs_fk FOREIGN KEY (nim)
    REFERENCES mahasiswa(nim) ON DELETE CASCADE
);

-- Mengubah struktur tabel & menghapus tabel berelasi
ALTER TABLE mahasiswa ADD (no_hp VARCHAR2(15));
ALTER TABLE mahasiswa MODIFY (nama VARCHAR2(100));
DROP TABLE mahasiswa CASCADE CONSTRAINTS;`,
        note: "Untuk menambah constraint NOT NULL pada kolom yang sudah ada, gunakan `ALTER TABLE ... MODIFY (kolom NOT NULL)`, bukan `ADD CONSTRAINT`!"
      },
      {
        heading: "Perbedaan Krusial: DELETE vs TRUNCATE vs DROP",
        type: "table",
        headers: ["Perintah", "Kategori", "Hapus Struktur?", "Bisa di-ROLLBACK?", "Catatan Oracle"],
        rows: [
          ["DELETE FROM tbl", "DML", "Tidak (bisa pakai WHERE)", "YA (sebelum COMMIT)", "Lebih lambat untuk jutaan baris karena mencatat undo log"],
          ["TRUNCATE TABLE tbl", "DDL", "Tidak (kosongkan semua baris)", "TIDAK (auto-commit)", "Sangat cepat & langsung membebaskan ruang penyimpanan"],
          ["DROP TABLE tbl", "DDL", "YA (struktur + data hilang)", "TIDAK (auto-commit)", "Masuk Recycle Bin (bisa dipulihkan via FLASHBACK TABLE ... TO BEFORE DROP kecuali pakai PURGE)"]
        ],
        detail: "Semua perintah DDL (CREATE, ALTER, DROP, TRUNCATE, RENAME) secara otomatis memicu Implicit COMMIT.",
        analogy: { title: "Menghapus Isi Laci vs Membongkar Lemari", body: "DELETE mengambil lembar kertas satu per satu (bisa dibatalkan); TRUNCATE membalik laci hingga kosong seketika (tanpa undo); DROP membongkar seluruh lemari dan memindahkannya ke gudang Recycle Bin." },
        workedExample: {
          title: "Menambah Constraint NOT NULL & FK Berelasi dengan Aman",
          problem: "Kolom no_hp sudah ada tetapi perlu diwajibkan terisi, dan hapus induk mahasiswa harus ikut menghapus KRS terkait.",
          steps: [
            { label: "Pastikan Tidak Ada NULL", body: "Isi atau bersihkan dulu baris no_hp yang masih kosong agar ALTER tidak ditolak." },
            { label: "Ubah dengan MODIFY", body: "NOT NULL tidak memakai ADD CONSTRAINT; gunakan ALTER TABLE ... MODIFY." },
            { label: "Pasang ON DELETE CASCADE", body: "Tambahkan opsi cascade pada FK tabel anak krs.", code: "ALTER TABLE mahasiswa MODIFY (no_hp CONSTRAINT mhs_hp_nn NOT NULL);\nALTER TABLE krs ADD CONSTRAINT krs_mhs_fk FOREIGN KEY (nim) REFERENCES mahasiswa(nim) ON DELETE CASCADE;", lang: "Oracle SQL" }
          ],
          answer: "Setiap perubahan DDL langsung auto-commit sehingga tidak bisa di-ROLLBACK."
        },
        pitfalls: [
          { wrong: "Menulis CHECK (tgl_lahir < SYSDATE) pada definisi tabel.", why: "SYSDATE nilainya berubah tiap detik (non-deterministik).", fix: "Validasi tanggal dinamis menggunakan trigger atau logika aplikasi, bukan CHECK constraint." }
        ]
      }
    ],
    flashcards: [
      { front: "Constraint Khusus Column-Level", back: "NOT NULL adalah satu-satunya constraint yang HANYA dapat didefinisikan pada Column-Level." },
      { front: "Larangan pada CHECK Constraint", back: "Tidak boleh merujuk SYSDATE, USER, CURRVAL/NEXTVAL, ROWNUM, atau subquery." },
      { front: "ON DELETE CASCADE vs SET NULL", back: "CASCADE ikut menghapus baris anak saat induk dihapus; SET NULL mempertahankan baris anak dengan mengisi FK menjadi NULL." },
      { front: "DROP TABLE ... CASCADE CONSTRAINTS", back: "Menghapus tabel induk sekaligus memutus constraint Foreign Key dari tabel anak yang merujuknya." }
    ],
    quiz: [
      { q: "Constraint mana yang HANYA dapat ditulis di Column-Level dan tidak boleh di Table-Level?", opts: ["A. UNIQUE","B. NOT NULL","C. FOREIGN KEY","D. PRIMARY KEY"], ans: "B", why: ["UNIQUE dapat ditulis sebagai batasan tabel, misalnya untuk kombinasi dua kolom.","","FOREIGN KEY dapat dideklarasikan pada tingkat tabel dengan menyebut kolom perujuk.","PRIMARY KEY dapat mencakup beberapa kolom sehingga tidak terbatas pada deklarasi inline."], exp: "NOT NULL wajib ditulis langsung di samping definisi kolom (Column-Level).", sec: 0 },
      { q: "Manakah definisi CHECK constraint berikut yang akan DITOLAK oleh Oracle?", opts: ["A. CHECK (tgl_lahir < SYSDATE)","B. CHECK (harga_jual >= harga_beli)","C. CHECK (harga > 0)","D. CHECK (gender IN ('L', 'P'))"], ans: "A", exp: "SYSDATE bersifat non-deterministik (berubah tiap detik) sehingga dilarang di dalam CHECK constraint.", sec: 0, why: ["","Perbandingan antar dua kolom di baris yang sama (harga_jual >= harga_beli) valid di Table-Level CHECK.","Syarat deterministik sederhana seperti harga > 0 sepenuhnya diizinkan oleh Oracle.","Daftar nilai tetap menggunakan IN ('L', 'P') valid dan sering dipakai pada CHECK constraint."] },
      { q: "Untuk membuat Composite Primary Key yang terdiri dari 2 kolom `(id_order, id_produk)`, di level mana constraint tersebut wajib ditulis?", opts: ["A. Column-Level di kedua kolom","B. Tidak bisa dibuat di Oracle","C. Table-Level","D. Di dalam klausa WHERE"], ans: "C", exp: "Constraint yang melibatkan lebih dari satu kolom wajib didefinisikan pada Table-Level.", sec: 1, why: ["Menulis PRIMARY KEY di dua kolom terpisah ditolak karena satu tabel hanya boleh punya satu PK.","Oracle mendukung penuh Composite Primary Key sampai beberapa kolom sekaligus.","","Klausa WHERE dipakai untuk menyaring baris query, bukan mendefinisikan constraint tabel."] },
      { q: "Apa efek `DROP TABLE employees PURGE;` di Oracle?", opts: ["A. Hanya mengosongkan baris seperti TRUNCATE","B. Hanya menghapus constraint-nya","C. Memindahkan tabel ke Recycle Bin","D. Menghapus tabel tanpa Recycle Bin"], ans: "D", exp: "Opsi PURGE melewati Recycle Bin sehingga ruang langsung dilepas dan tabel tidak bisa dikembalikan dengan FLASHBACK.", sec: 2, why: ["DROP TABLE menghapus struktur sekaligus data tabel, bukan hanya mengosongkan baris seperti TRUNCATE.","Perintah ini menghapus seluruh tabel, bukan sekadar constraint-nya.","Tanpa PURGE memang masuk Recycle Bin, tetapi kata kunci PURGE sengaja melewati Recycle Bin.",""] },
      { q: "Bagaimana cara menambahkan constraint NOT NULL pada kolom `no_hp` yang sudah ada di tabel `mahasiswa`?", opts: ["A. ALTER TABLE mahasiswa MODIFY (no_hp CONSTRAINT mhs_hp_nn NOT NULL);","B. CREATE NOT NULL ON mahasiswa(no_hp);","C. ALTER TABLE mahasiswa ADD CONSTRAINT mhs_hp_nn NOT NULL (no_hp);","D. UPDATE mahasiswa SET no_hp NOT NULL;"], ans: "A", exp: "Penambahan NOT NULL pada kolom eksisting menggunakan ALTER TABLE ... MODIFY.", sec: 1, why: ["","Tidak ada sintaks CREATE NOT NULL di Oracle DDL.","NOT NULL tidak bisa ditambahkan dengan ADD CONSTRAINT di level tabel; harus memakai MODIFY.","UPDATE mengubah isi nilai baris, bukan menambah constraint skema kolom."] }
    ],
    essays: [
      {
        case: "Jelaskan perbedaan perilaku antara `DELETE FROM copy_emp;`, `TRUNCATE TABLE copy_emp;`, dan `DROP TABLE copy_emp;` dari sisi struktur tabel, performa, dan kemampuan dibatalkan (ROLLBACK/FLASHBACK)!",
        points: [
          "DELETE (DML): menghapus baris (bisa pakai WHERE), struktur tetap ada, bisa di-ROLLBACK sebelum COMMIT.",
          "TRUNCATE (DDL): menghapus semua baris sekaligus dengan cepat & membebaskan storage, struktur tetap ada, tidak bisa di-ROLLBACK karena auto-commit.",
          "DROP (DDL): menghapus struktur tabel beserta seluruh datanya, tidak bisa di-ROLLBACK, tetapi di Oracle masih bisa dipulihkan dari Recycle Bin menggunakan FLASHBACK TABLE ... TO BEFORE DROP (jika tanpa PURGE)."
        ]
      }
    ]
  },
  {
    id: "s13",
    code: "Modul 13",
    lec: "DP 15 & 18 (Mg 13–14)",
    title: "Transactions (TCL) & Views + Top-N Analysis",
    color: "linear-gradient(135deg, #7c3aed 0%, #9333ea 100%)",
    summary: "Menjaga keutuhan transaksi dengan ACID dan TCL (COMMIT, ROLLBACK, SAVEPOINT, Implicit Commit), serta membangun Simple/Complex Views, aturan DML pada View (WITH CHECK OPTION / READ ONLY), dan Inline View untuk Top-N Analysis.",
    keywords: "tcl transaction acid commit rollback savepoint implicit commit views simple complex with check option with read only inline view top n rownum",
    sources: [
      { id: "sbd-dp15", location: "DP Section 15", snippet: "Simple/Complex Views, DML restriction, WITH CHECK OPTION, WITH READ ONLY, dan Inline View Top-N." },
      { id: "sbd-dp18", location: "DP Section 18", snippet: "Prinsip ACID, COMMIT/ROLLBACK/SAVEPOINT, dan Implicit COMMIT akibat DDL/DCL." }
    ],
    sections: [
      {
        heading: "Siklus Transaksi (TCL) & Prinsip ACID",
        type: "flow",
        steps: [
          { title: "1. Mulai Otomatis", body: "Transaksi dimulai saat perintah DML pertama (INSERT/UPDATE/DELETE) dijalankan.", pill: "Start" },
          { title: "2. SAVEPOINT sp1", body: "Buat penanda sementara di tengah rangkaian DML panjang.", pill: "Checkpoint" },
          { title: "3. ROLLBACK TO sp1", body: "Batalkan perubahan hanya sampai sp1 (perubahan sebelum sp1 tetap aman).", pill: "Batal Parsial" },
          { title: "4. COMMIT / ROLLBACK", body: "COMMIT simpan permanen ke disk; ROLLBACK batalkan seluruh transaksi.", pill: "End" }
        ],
        note: "Implicit COMMIT terjadi otomatis saat mengeksekusi perintah DDL (CREATE/ALTER/DROP/TRUNCATE), DCL (GRANT/REVOKE), atau keluar normal dari aplikasi. Crash sistem memicu Implicit ROLLBACK.",
        detailPoints: [
          "ACID: Atomicity (semua berhasil atau semua batal), Consistency (tetap patuh constraint), Isolation (sesi lain belum melihat data sebelum COMMIT), Durability (tetap tersimpan meski listrik mati setelah COMMIT).",
          "Contoh nyata: transfer rekening (kurangi saldo A + tambah saldo B) wajib satu transaksi; jika tahap kedua gagal, tahap pertama otomatis di-ROLLBACK."
        ]
      },
      {
        heading: "Simple View vs Complex View & Pembatasan DML",
        type: "table",
        headers: ["Aspek", "Simple View", "Complex View"],
        rows: [
          ["Jumlah Tabel", "1 tabel saja", "1 atau lebih tabel (JOIN)"],
          ["Fungsi Grup / GROUP BY / DISTINCT", "Tidak ada", "Boleh ada"],
          ["Operasi DML (INSERT/UPDATE/DELETE)", "Umumnya BISA dilakukan", "TIDAK selalu bisa (sering ditolak jika ada GROUP BY, DISTINCT, ROWNUM, atau ekspresi hitung)"],
          ["Opsi Proteksi", "WITH CHECK OPTION (tolak DML yg melanggar WHERE view)", "WITH READ ONLY (tolak seluruh DML; hanya boleh SELECT)"]
        ],
        detail: "View adalah jendela virtual yang hanya menyimpan query SELECT di Data Dictionary (USER_VIEWS)—tidak menggandakan penyimpanan data fisik—sangat berguna untuk menyederhanakan query kompleks dan menyembunyikan kolom sensitif (seperti gaji)."
      },
      {
        heading: "Contoh SQL: CREATE OR REPLACE VIEW & Top-N Analysis",
        type: "code",
        lang: "Oracle SQL — Views & Top-N Inline View",
        code: `-- 1. Membuat View dengan proteksi WITH CHECK OPTION
CREATE OR REPLACE VIEW emp_dept50_v AS
  SELECT employee_id, last_name, department_id
  FROM   employees
  WHERE  department_id = 50
WITH CHECK OPTION CONSTRAINT emp_dept50_ck;

-- 2. Top-N Analysis: 5 karyawan dengan gaji tertinggi (Inline View)
SELECT ROWNUM AS peringkat, last_name, salary
FROM   (SELECT last_name, salary
        FROM   employees
        ORDER BY salary DESC)
WHERE  ROWNUM <= 5;`,
        note: "Mengapa ORDER BY harus di dalam Inline View? Karena Oracle memberi nomor ROWNUM SEBELUM mengurutkan hasil (ORDER BY)!",
        analogy: { title: "Draft Dokumen & Tombol Save", body: "DML seperti mengedit dokumen belum tersimpan; SAVEPOINT adalah bookmark sementara; ROLLBACK menutup tanpa simpan; COMMIT menekan Ctrl+S; sedangkan perintah DDL tiba-tiba memaksa auto-save seluruh draft." },
        workedExample: {
          title: "Menghitung Top-5 Gaji Tertinggi yang Akurat",
          problem: "Mencari 5 karyawan bergaji tertinggi di Oracle tanpa tertipu urutan ROWNUM.",
          steps: [
            { label: "Hindari Salah Kaprah", body: "WHERE ROWNUM <= 5 di luar tanpa subquery akan memotong 5 baris acak lebih dulu baru mengurutkannya." },
            { label: "Urutkan di Dalam Inline View", body: "Jalankan SELECT ... ORDER BY salary DESC di dalam klausa FROM." },
            { label: "Saring ROWNUM di Luar", body: "Setelah terurut rapi, ambil 5 baris teratas dengan WHERE ROWNUM <= 5.", code: "SELECT ROWNUM AS rank, last_name, salary\nFROM (SELECT last_name, salary FROM employees ORDER BY salary DESC)\nWHERE ROWNUM <= 5;", lang: "Oracle SQL" }
          ],
          answer: "Urutan eksekusi Oracle wajib dipahami agar hasil Top-N tidak meleset."
        },
        pitfalls: [
          { wrong: "Mengira ROLLBACK TO sp1 tetap bisa dipakai setelah menjalankan ALTER TABLE.", why: "DDL memicu Implicit COMMIT yang langsung menutup transaksi dan menghapus semua savepoint.", fix: "Selesaikan dan verifikasi transaksi DML dulu sebelum menjalankan DDL/DCL." }
        ]
      }
    ],
    flashcards: [
      { front: "Implicit COMMIT", back: "COMMIT otomatis yang terjadi setiap kali menjalankan perintah DDL (CREATE/ALTER/DROP/TRUNCATE) atau DCL (GRANT/REVOKE)." },
      { front: "WITH CHECK OPTION", back: "Opsi pada View yang menolak INSERT/UPDATE jika baris hasil perubahan tidak lagi memenuhi kondisi WHERE milik view tersebut." },
      { front: "WITH READ ONLY", back: "Opsi pada View yang melarang segala perintah DML (INSERT, UPDATE, DELETE) melalui view tersebut." },
      { front: "Aturan Top-N Analysis Oracle", back: "Urutkan dulu dengan ORDER BY di dalam Inline View (subquery FROM), baru saring `WHERE ROWNUM <= N` di outer query." }
    ],
    quiz: [
      { q: "Anda menjalankan INSERT, lalu `SAVEPOINT s1`, lalu UPDATE, lalu `ALTER TABLE copy_emp ADD (x NUMBER)`, lalu `ROLLBACK TO s1`. Apa hasilnya?", opts: ["A. Perubahan UPDATE dibatalkan ke titik s1, sedangkan baris dari perintah INSERT tetap bertahan","B. Seluruh transaksi INSERT, UPDATE, dan perubahan struktur ALTER TABLE dibatalkan bersama","C. Hanya baris INSERT pertama yang dibatalkan, sedangkan ALTER TABLE dan UPDATE tetap aktif","D. Error karena ALTER TABLE (DDL) memicu Implicit COMMIT yang menghapus savepoint s1"], ans: "D", exp: "Perintah DDL memicu Implicit COMMIT sehingga seluruh perubahan sebelumnya sudah permanen dan savepoint s1 tidak berlaku lagi.", sec: 0, why: ["Savepoint s1 sudah hangus tepat saat perintah DDL ALTER TABLE memicu Implicit COMMIT.","DDL tidak bisa di-rollback dan transaksi sebelum DDL sudah otomatis permanen ter-commit.","Baik INSERT maupun UPDATE sebelum DDL sudah otomatis tersimpan permanen saat ALTER TABLE berjalan.",""] },
      { q: "Jika pengguna A menjalankan `UPDATE employees SET salary = 99999 WHERE employee_id = 100;` tetapi BELUM melakukan COMMIT, apa yang dilihat pengguna B saat menjalankan `SELECT salary FROM employees WHERE employee_id = 100;`?", opts: ["A. Nilai NULL sementara hingga pengguna A menyelesaikan perintah COMMIT atau ROLLBACK","B. Error deadlock langsung muncul karena baris yang sama sedang dibaca oleh sesi lain","C. Nilai gaji lama sebelum diubah pengguna A tetap terlihat (Read Consistency / Isolation)","D. Nilai gaji baru 99999 langsung terlihat oleh pengguna B sebelum transaksi commit selesai"], ans: "C", exp: "Prinsip Isolation (Read Consistency) di Oracle memastikan pengguna lain tetap melihat snapshot data lama hingga pengguna A melakukan COMMIT.", sec: 0, why: ["Oracle tidak menyembunyikan data menjadi NULL selama baris sedang diubah oleh sesi lain.","Pembacaan SELECT tidak memblokir penulis maupun memicu deadlock di Oracle.","","Perubahan yang belum di-COMMIT tidak bocor ke sesi lain (tidak ada dirty read di Oracle)."] },
      { q: "Mengapa query `SELECT ROWNUM, last_name, salary FROM employees WHERE ROWNUM <= 3 ORDER BY salary DESC;` SALAH untuk mencari 3 gaji tertinggi?", opts: ["A. Pembatasan jumlah baris teratas di Oracle wajib ditulis memakai HAVING, bukan klausa WHERE","B. Pseudocolumn ROWNUM dilarang tampil pada daftar klausa SELECT secara bersamaan dengan kolom tabel","C. Klausa ORDER BY pada Oracle tidak mendukung pengurutan menurun (DESC) untuk kolom numerik","D. Tiga baris dipilih sebelum diurutkan sehingga hasil belum tentu tiga nilai teratas"], ans: "D", exp: "ROWNUM diberikan sebelum ORDER BY sehingga urutannya belum tersortir; pengurutan wajib dilakukan di dalam Inline View (atau FETCH FIRST 3 ROWS ONLY) terlebih dahulu.", sec: 2, why: ["HAVING hanya menyaring hasil GROUP BY, bukan untuk membatasi ROWNUM.","ROWNUM boleh ditampilkan di klausa SELECT bersamaan dengan kolom tabel lainnya.","ORDER BY DESC mendukung penuh pengurutan angka dari besar ke kecil.",""] },
      { q: "View `v_sales` dibuat dengan `WHERE department_id = 80 WITH CHECK OPTION`. Jika user mencoba `UPDATE v_sales SET department_id = 50 WHERE employee_id = 150;`, maka Oracle akan...", opts: ["A. Memindahkan karyawan ke departemen 50","B. Menolak perubahan departemen","C. Menghapus karyawan 150","D. Mengubah definisi view otomatis"], ans: "B", exp: "WITH CHECK OPTION mencegah perubahan yang menyebabkan baris keluar dari cakupan view.", sec: 1, why: ["Perubahan ke departemen 50 melanggar syarat WHERE department_id = 80 sehingga diblokir.","","Penolakan constraint view menghasilkan error transaksi, tidak menghapus data karyawan.","View tidak pernah mengubah definisi WHERE-nya sendiri akibat perintah UPDATE."] },
      { q: "Operasi DELETE melalui sebuah View akan DITOLAK jika definisi View tersebut mengandung salah satu hal berikut, KECUALI...", opts: ["A. WHERE pada satu tabel","B. Klausa GROUP BY","C. Kata kunci DISTINCT","D. Fungsi grup (SUM, AVG)"], ans: "A", why: ["","GROUP BY membuat satu baris hasil dapat mewakili banyak baris asal.","DISTINCT dapat menyatukan beberapa baris identik sehingga pemetaan untuk DELETE tidak langsung.","Agregasi menyajikan hasil perhitungan, bukan baris asal individual."], exp: "Dengan asumsi view tidak dibuat dengan opsi WITH READ ONLY, simple view dengan klausa WHERE biasa tetap mendukung DML (DELETE), sedangkan GROUP BY, DISTINCT, atau fungsi grup melarangnya.", sec: 1 }
    ],
    essays: [
      {
        case: "Simulasikan transaksi transfer saldo Rp500.000 dari Rekening A ke Rekening B dengan SAVEPOINT, dan jelaskan langkah apa yang terjadi jika proses penambahan saldo ke Rekening B gagal di tengah jalan!",
        points: [
          "Langkah 1: UPDATE rekening SET saldo = saldo - 500000 WHERE no_rek = 'A';",
          "Langkah 2: SAVEPOINT setelah_debit;",
          "Langkah 3: UPDATE rekening SET saldo = saldo + 500000 WHERE no_rek = 'B';",
          "Jika Langkah 3 berhasil → jalankan COMMIT; agar permanen. Jika gagal → jalankan ROLLBACK; penuh agar saldo Rekening A kembali utuh (Atomicity)."
        ]
      }
    ]
  },
  {
    id: "s14",
    code: "Modul 14",
    lec: "DP 16–17 (Mg 15)",
    title: "Sequences, Indexes, Synonyms, Privileges (DCL) & Regular Expressions",
    color: "linear-gradient(135deg, #9333ea 0%, #db2777 100%)",
    summary: "Menguasai objek database pendukung performa & otomasi (Sequences, Indexes, Synonyms), manajemen hak akses keamanan (System vs Object Privileges, GRANT/REVOKE), serta pencocokan pola teks tingkat lanjut dengan Regular Expressions.",
    keywords: "sequence nextval currval cache cycle gaps user_sequences index btree function based synonym private public privileges dcl grant revoke admin option grant option regexp_like regexp_replace regexp_instr",
    sources: [
      { id: "sbd-dp16", location: "DP Section 16", snippet: "Sequences (NEXTVAL/CURRVAL/gaps), B-Tree & Function-Based Indexes, serta Private/Public Synonyms." },
      { id: "sbd-dp17", location: "DP Section 17", snippet: "System vs Object Privileges (GRANT/REVOKE, cascade) dan Regular Expressions Oracle." }
    ],
    sections: [
      {
        heading: "Sequences, Indexes & Synonyms (DP Section 16)",
        type: "table",
        headers: ["Objek Database", "Fungsi Utama", "Aturan & Fakta Wajib Ujian"],
        rows: [
          ["SEQUENCE", "Generator angka unik otomatis (biasanya untuk Primary Key)", "WAJIB panggil NEXTVAL dulu dalam satu sesi sebelum boleh memanggil CURRVAL; cek setting di USER_SEQUENCES"],
          ["Sequence Gaps", "Loncatan angka pada urutan sequence", "Normal terjadi akibat: (1) ROLLBACK, (2) Sistem crash (nilai di CACHE hilang), (3) Dipakai bersama beberapa tabel"],
          ["INDEX", "Mempercepat pencarian data (SELECT) dengan pointer fisik", "Otomatis dibuat pada PK & UNIQUE; buat manual pada kolom yang sering di WHERE/JOIN, tetapi hindari berlebihan pada tabel yang sering DML"],
          ["Function-Based Index", "Indeks berbasis ekspresi/fungsi, misal `UPPER(last_name)`", "Memungkinkan Oracle tetap memakai indeks saat query menulis `WHERE UPPER(last_name) = 'KING'`"],
          ["SYNONYM", "Nama alias pendek untuk objek (terutama milik skema lain)", "Private Synonym: hanya milik pembuatnya. Public Synonym: dibuat DBA & bisa diakses semua user"]
        ],
        detail: "Index mempercepat SELECT, tetapi sedikit memperlambat INSERT/UPDATE/DELETE karena Oracle harus ikut memperbarui struktur indeks setiap data berubah."
      },
      {
        heading: "Privileges (DCL: GRANT & REVOKE) + Regular Expressions (DP Section 17)",
        type: "code",
        lang: "Oracle SQL — Sequence, Index, Synonym, DCL & RegExp",
        code: `-- 1. Sequence & pemakaiannya
CREATE SEQUENCE order_seq START WITH 1000 INCREMENT BY 1 CACHE 20 NOCYCLE;
INSERT INTO orders (order_id, order_date) VALUES (order_seq.NEXTVAL, SYSDATE);
SELECT order_seq.CURRVAL FROM dual;

-- 2. Function-Based Index & Public Synonym
CREATE INDEX emp_upper_lname_idx ON employees(UPPER(last_name));
CREATE PUBLIC SYNONYM emp FOR hr.employees;

-- 3. Object Privileges & Pencabutan (REVOKE bersifat CASCADE!)
GRANT SELECT, UPDATE (salary) ON employees TO budi WITH GRANT OPTION;
REVOKE UPDATE ON employees FROM budi;

-- 4. Regular Expressions (cari nama diawali 'St' diikuti 'e' atau 'a')
SELECT last_name FROM employees WHERE REGEXP_LIKE(last_name, '^St(e|a)');`,
        note: "Bedakan System Privileges (CREATE TABLE, CREATE VIEW → diteruskan dengan WITH ADMIN OPTION, REVOKE TIDAK cascade) vs Object Privileges (SELECT, INSERT, UPDATE → diteruskan dengan WITH GRANT OPTION, REVOKE BERSIFAT cascade)!",
        detailPoints: [
          "Fungsi RegExp utama Oracle: REGEXP_LIKE (cocokkan pola di WHERE), REGEXP_INSTR (posisi pola), REGEXP_SUBSTR (ekstrak teks cocok pola), REGEXP_REPLACE (ganti teks cocok pola), REGEXP_COUNT (hitung jumlah kecocokan).",
          "Metakarakter RegExp dasar: `^` (awal string), `$` (akhir string), `.` (1 karakter apa saja), `*` (0+), `+` (1+), `?` (0 atau 1), `|` (OR), `[0-9]` (rentang digit)."
        ],
        analogy: { title: "Daftar Isi Buku & Nomor Antrean", body: "Index adalah daftar isi di belakang buku yang langsung menunjuk halaman; Sequence adalah mesin nomor antrean otomatis (nomor yang batal dipanggil tidak pernah dipakai ulang sehingga wajar melompat)." },
        workedExample: {
          title: "Melacak Efek REVOKE Cascade pada Grant vs Admin Option",
          problem: "User A memberi izin ke B, lalu B meneruskan ke C; kemudian A mencabut izin dari B.",
          steps: [
            { label: "Skenario Object Privilege (WITH GRANT OPTION)", body: "A: GRANT SELECT ON employees TO B WITH GRANT OPTION → B ke C → A: REVOKE SELECT FROM B." },
            { label: "Efek Object Privilege", body: "Hak SELECT milik C IKUT TERCABUT otomatis (bersifat cascade)." },
            { label: "Skenario System Privilege (WITH ADMIN OPTION)", body: "DBA memberi CREATE TABLE WITH ADMIN OPTION ke B → B ke C → DBA mencabut dari B: hak C TETAP AKTIF (tidak cascade)." }
          ],
          answer: "Bedakan tegas: Object Privilege = GRANT OPTION (REVOKE cascade); System Privilege = ADMIN OPTION (tidak cascade)."
        },
        pitfalls: [
          { wrong: "Memanggil sequence.CURRVAL pada sesi baru sebelum memanggil NEXTVAL.", why: "Sesi belum pernah mengambil nilai sequence sehingga muncul ORA-08002.", fix: "Panggil sequence.NEXTVAL minimal satu kali dalam sesi sebelum membaca CURRVAL." }
        ]
      }
    ],
    flashcards: [
      { front: "NEXTVAL vs CURRVAL", back: "NEXTVAL menghasilkan angka berikutnya; CURRVAL membaca angka terakhir sesi ini (gagal jika NEXTVAL belum pernah dipanggil di sesi tersebut)." },
      { front: "3 Penyebab Sequence Gaps", back: "Transaksi di-ROLLBACK, sistem crash (nilai CACHE hilang), atau satu sequence dipakai banyak tabel sekaligus." },
      { front: "WITH GRANT OPTION vs WITH ADMIN OPTION", back: "GRANT OPTION untuk Object Privileges (REVOKE cascade ke penerima turunan); ADMIN OPTION untuk System Privileges (REVOKE tidak cascade)." },
      { front: "Function-Based Index", back: "Indeks pada hasil ekspresi seperti UPPER(last_name) agar query ber-fungsi di klausa WHERE tetap berjalan cepat." }
    ],
    quiz: [
      { q: "Pada sesi Oracle yang baru dibuka, Anda langsung menjalankan `SELECT emp_seq.CURRVAL FROM dual;` tanpa memanggil NEXTVAL lebih dulu. Apa yang terjadi?", opts: ["A. Otomatis menaikkan sequence","B. Mengembalikan angka 0","C. Mengembalikan START WITH sequence","D. Galat CURRVAL (ORA-08002)"], ans: "D", exp: "CURRVAL baru memiliki nilai setelah NEXTVAL dipanggil minimal sekali dalam sesi tersebut.", sec: 0, why: ["CURRVAL hanya membaca nilai terakhir sesi, tidak pernah menaikkan sequence secara otomatis.","Sequence tidak mengembalikan nilai default 0 sebelum inisialisasi NEXTVAL di sesi aktif.","Nilai START WITH baru muncul ketika NEXTVAL dipanggil untuk pertama kali.",""] },
      { q: "Manakah penyebab terjadinya loncatan angka (Sequence Gaps) pada Oracle Sequence?", opts: ["A. Pemakaian klausa SELECT biasa tanpa melakukan pengambilan nilai NEXTVAL dari objek sequence","B. Rollback setelah NEXTVAL atau hilangnya nilai cache saat gangguan","C. Penambahan constraint Primary Key tunggal pada kolom integer target di dalam tabel utama","D. Pengaturan parameter NOCYCLE yang menghentikan penomoran otomatis ketika mencapai batas maksimum"], ans: "B", exp: "Oracle tidak mengembalikan angka sequence yang sudah diambil meski transaksi dibatalkan (ROLLBACK).", sec: 0, why: ["SELECT biasa tanpa mengakses NEXTVAL tidak mengonsumsi nomor sequence sama sekali.","","Primary Key hanya menegakkan keunikan kolom, tidak menyebabkan loncatan nilai sequence.","NOCYCLE menghentikan sequence dengan error saat batas maksimum tercapai, bukan membuat celah di tengah."] },
      { q: "User A memberi `GRANT SELECT ON employees TO B WITH GRANT OPTION`, lalu User B meneruskannya ke User C. Jika User A menjalankan `REVOKE SELECT ON employees FROM B`, apa yang terjadi pada hak akses User C?", opts: ["A. User C menjadi pemilik tabel","B. Perintah REVOKE ditolak","C. User C tetap bisa SELECT","D. Hak dari B ikut dicabut"], ans: "D", exp: "Pencabutan Object Privilege yang diberikan dengan WITH GRANT OPTION selalu bersifat cascade.", sec: 1, why: ["Pencabutan hak akses tidak pernah memindahkan kepemilikan tabel kepada User C.","User A sebagai pemberi awal berhak penuh mencabut Object Privilege dari User B.","Sifat tetap bertahan hanya berlaku pada System Privilege (WITH ADMIN OPTION), bukan Object Privilege.",""] },
      { q: "Sebaliknya, jika DBA memberi System Privilege `GRANT CREATE TABLE TO B WITH ADMIN OPTION`, lalu B meneruskan ke C, dan DBA mencabutnya dari B (`REVOKE CREATE TABLE FROM B`), maka hak User C...", opts: ["A. Menjadi Public Synonym","B. Tetap aktif","C. Ikut tercabut","D. Berubah menjadi READ ONLY"], ans: "B", why: ["Sinonim adalah nama alternatif objek. Pencabutan hak tidak membuat sinonim.","","Mekanisme pencabutan berantai hak objek tidak diterapkan begitu saja pada hak sistem di contoh ini.","CREATE TABLE tidak berubah menjadi hak membaca setelah pemberi awal kehilangan haknya."], exp: "Pencabutan System Privilege (WITH ADMIN OPTION) TIDAK bersifat cascade.", sec: 1 },
      { q: "Kapan sebaiknya kita membuat Function-Based Index seperti `CREATE INDEX idx_up ON employees(UPPER(last_name));`?", opts: ["A. Pencarian rutin memakai UPPER(last_name)","B. Jika tabel hanya berisi 5 baris","C. Jika tabel sering di-TRUNCATE setiap menit","D. Untuk menggantikan Foreign Key"], ans: "A", exp: "B-tree index biasa pada kolom polos tidak dipakai saat kolom dibungkus fungsi di klausa WHERE; Function-Based Index menyelesaikan masalah tersebut.", sec: 0, why: ["","Pada tabel sangat kecil seperti 5 baris, pemindaian penuh tabel lebih cepat daripada memakai index.","Tabel yang selalu dikosongkan dan kecil tidak mendapat manfaat berarti dari index berbasis fungsi.","Index mempercepat pencarian, bukan menegakkan integritas relasional seperti Foreign Key."] },
      { q: "Pola Regular Expression pada `REGEXP_LIKE(no_hp, '^08[0-9]{8,11}$')` artinya...", opts: ["A. Diakhiri angka 08","B. Hanya boleh berisi tepat 8 karakter","C. Mengandung angka 08 di mana saja","D. 08 diikuti 8–11 digit, tanpa tambahan"], ans: "D", exp: "^ menandai awal, 08 literal, [0-9]{8,11} berarti 8–11 digit, dan $ menandai akhir string.", sec: 1, why: ["Tanda ^ memaksa '08' berada di awal string, bukan di akhir.","Pola tersebut menuntut 2 digit '08' ditambah 8-11 digit (total 10-13 digit), bukan tepat 8 karakter.","Adanya jangkar ^ dan $ memastikan seluruh string cocok, bukan sekadar memuat '08' di tengah.",""] }
    ],
    essays: [
      {
        case: "Jelaskan mengapa kita TIDAK disarankan membuat terlalu banyak Index pada sebuah tabel transaksi yang menerima ribuan INSERT/UPDATE per menit, dan sebutkan 2 kondisi yang justru sangat ideal untuk dibuatkan Index!",
        points: [
          "Alasan jangan berlebihan: setiap INSERT, UPDATE, atau DELETE memaksa Oracle memperbarui seluruh struktur indeks tabel tersebut sehingga performa DML melambat dan memakan ruang penyimpanan ekstra.",
          "Kondisi ideal 1: kolom yang sangat sering digunakan di klausa WHERE atau kondisi JOIN pada tabel berukuran besar.",
          "Kondisi ideal 2: kolom yang memiliki banyak nilai unik (high cardinality) atau banyak nilai NULL sementara query hanya mengambil sebagian kecil baris (< 2–4% tabel)."
        ]
      }
    ]
  }
];
