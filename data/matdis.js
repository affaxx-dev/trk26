window.PORTAL_DATA.modules.matdis = [
  {
    id: "home",
    isOverview: true,
    code: "Peta Matdis",
    lec: "M1–M12 + Tree",
    title: "Peta Konsep Matematika Diskrit (Logika, Himpunan, Kripto, Graf & Pohon)",
    color: "linear-gradient(135deg, #5b21b6 0%, #7c3aed 100%)",
    summary: "Panduan lengkap Matematika Diskrit D4 TRK Polines mengikuti Roadmap 5 Fase kuliah: Logika & Penalaran (M1–M4), Himpunan/Relasi/Fungsi (M5–M7), Cybersecurity & Kriptografi (M8–M10), hingga Teori Graf Semarang (M12) & Pohon Huffman/LCA.",
    keywords: "matematika diskrit logika proposisi tabel kebenaran de morgan himpunan relasi fungsi injektif surjektif bijektif cybersecurity kriptografi caesar atbash vigenere rail fence graf dijkstra bfs dfs huffman lca",
    sections: [
      {
        heading: "Peta 8 Modul Fokus & Studio Interaktif Matdis",
        type: "table",
        headers: ["Modul", "Pertemuan / Fase", "Inti Bahasan"],
        rows: [
          ["Lab MD", "Studio Interaktif", "Tabel Kebenaran (parser aman), 4 Cipher M9–M10 & Mini Graf Semarang"],
          ["MD 01", "M1–M2 • Think Discretely", "Proposisi, 6 operator logika & Logic Map pembelian komputer/AI"],
          ["MD 02", "M3–M4 • Think Discretely", "Tabel kebenaran, De Morgan, Modus Ponens/Tollens & 16 kartu kasus"],
          ["MD 03", "M5 • Model the Data", "Himpunan & operasinya (∩, ∪, -, Aᶜ, ∅) pada Data Map Marketplace"],
          ["MD 04", "M6 • Model the Data", "Relasi R ⊆ A×B, tabel, diagram panah, graf & matriks relasi"],
          ["MD 05", "M7 • Model the Data", "Fungsi f: A→B, uji fungsi, Injektif/Surjektif/Bijektif (Marketplace & AI)"],
          ["MD 06", "M8 • Count & Secure", "Cybersecurity, 4 pilar keamanan, 6 ancaman & batas kriptografi"],
          ["MD 07", "M9–M10 • Count & Secure", "Kriptografi & 4 Cipher Klasik: Caesar, Atbash, Vigenère, Rail Fence"],
          ["MD 08", "M12 & Tree • Connect", "Graf Semarang (7 simpul, 11 sisi, 7 algoritma) + Pohon Huffman & LCA"]
        ]
      },
      {
        heading: "Benang Merah Matematika Diskrit di Informatika",
        type: "cards",
        items: [
          { title: "🧠 Logika (M1–M4)", body: "Dasar kondisi if-else, validasi login, dan verifikasi aturan bisnis." },
          { title: "🗂️ Himpunan & Fungsi (M5–M7)", body: "Dasar pemodelan tabel database, query JOIN, dan pemetaan unik ID." },
          { title: "🔐 Kriptografi (M8–M10)", body: "Aritmetika modulo melindungi pesan instan, HTTPS, mobile banking, dan OTP." },
          { title: "🗺️ Graf & Pohon (M12+)", body: "Dasar routing jaringan, GPS terpendek, kompresi file Huffman, dan indeks hierarki." }
        ]
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "lab-matdis",
    isLab: true,
    code: "Lab MD",
    lec: "Praktik Interaktif",
    title: "Studio Logika, Kriptografi & Mini Graf Semarang",
    color: "linear-gradient(135deg, #6d28d9 0%, #a855f7 100%)",
    summary: "Tiga alat praktik offline dalam satu layar: generator tabel kebenaran (parser murni tanpa eval), simulator 4 cipher klasik M9–M10 lengkap dengan kisi Rail Fence, dan visualizer rute Graf Kota Semarang (BFS/DFS/Dijkstra).",
    keywords: "lab matdis tabel kebenaran tautologi caesar atbash vigenere rail fence graf semarang dijkstra bfs dfs",
    sections: [
      {
        heading: "Lab Interaktif Matematika Diskrit",
        type: "lab",
        labId: "matdis-studio",
        detail: "Coba ekspresi De Morgan ¬(P ∧ Q) ↔ (¬P ∨ ¬Q) di tab Tabel Kebenaran, uji enkripsi/dekripsi di tab 4 Cipher, dan bandingkan rute BFS vs Dijkstra dari Tembalang (A) ke Lawang Sewu (G) di tab Graf Semarang."
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "md01",
    code: "MD 01",
    lec: "M1–M2 (Fase 1)",
    title: "Proposisi, Operator Logika & Logic Map",
    color: "linear-gradient(135deg, #7c3aed 0%, #9333ea 100%)",
    summary: "Membedakan pernyataan bernilai benar/salah (proposisi) dari kalimat bukan proposisi, 6 operator logika (¬, ∧, ∨, ⊕, →, ↔), dan pemetaannya ke skenario Logic Map pembelian komputer & AI.",
    keywords: "proposisi operator logika negasi konjungsi disjungsi xor implikasi biimplikasi logic map",
    sources: [
      { id: "md-m2", location: "Hal 1–5", snippet: "Roadmap 5 Fase; pengantar proposisi P/Q/R, 6 operator logika, Logic Map My Computer Purchase, dan Logic Map Use of AI in Learning." }
    ],
    sections: [
      {
        workedExample: {"title":"Uji implikasi","problem":"Jika tugas dikumpulkan, sistem mengirim tanda terima. Kapan pernyataan ini salah?","steps":["Tetapkan p sebagai tugas dikumpulkan dan q sebagai tanda terima dikirim.","Periksa kejadian p benar dan q salah. Janji sistem dilanggar.","Pada tiga kombinasi lainnya p → q bernilai benar dalam logika proposisional.","Apakah q benar selalu membuktikan p benar?"]},
        heading: "6 Operator Logika Wajib Hafal",
        type: "table",
        headers: ["Operator", "Simbol", "Kapan Bernilai True (T)?", "Contoh Konteks TI"],
        rows: [
          ["NOT (Negasi)", "¬P", "Saat P bernilai False", "Akun tidak diblokir (¬P)"],
          ["AND (Konjungsi)", "P ∧ Q", "Keduanya T", "Username benar ∧ Password benar"],
          ["OR (Disjungsi inklusif)", "P ∨ Q", "Minimal salah satu T", "Login password ∨ Login Google/OTP"],
          ["XOR (Eksklusif OR)", "P ⊕ Q", "Tepat salah satu T (tidak keduanya)", "Pilih kirim Reguler ⊕ Instan"],
          ["Implikasi", "P → Q", "False hanya jika P=T dan Q=F", "Jika bayar berhasil → pesanan diproses"],
          ["Biimplikasi", "P ↔ Q", "Keduanya sama (T-T atau F-F)", "Selesai ↔ barang diterima & transaksi lunas"]
        ],
        analogy: { title: "Sakelar Listrik Rumah", body: "AND ibarat 2 sakelar seri (keduanya harus nyala agar lampu menyala), OR ibarat 2 sakelar paralel (cukup salah satu nyala), sedangkan XOR ibarat sakelar tangga (lampu menyala saat keduanya berlawanan)." },
        pitfalls: [
          { wrong: "Menganggap P → Q bernilai False saat P bernilai False.", why: "Dalam logika klasik, implikasi hanya dilanggar apabila premis (P) benar tetapi akibat (Q) gagal terjadi.", fix: "Jika P=F, nilai P → Q selalu True (vacuously true)." }
        ]
      },
      {
        heading: "Proposisi vs Bukan Proposisi",
        type: "cards",
        items: [
          { title: "✅ Proposisi (T/F jelas)", body: "\"2 + 3 = 5\" (T), \"Password akun salah\" (T/F), \"Server aktif\" (T/F)." },
          { title: "❌ Bukan Proposisi", body: "Kalimat tanya (\"Sudah login?\"), perintah (\"Tutup aplikasi!\"), atau opini kabur tanpa konteks." }
        ]
      }
    ],
    flashcards: [
      { front: "Definisi Proposisi", back: "Kalimat deklaratif yang bernilai tegas True (benar) atau False (salah), tetapi tidak keduanya." },
      { front: "OR (∨) vs XOR (⊕)", back: "OR benar jika salah satu atau keduanya benar; XOR benar hanya jika tepat salah satu yang benar." },
      { front: "Kapan Implikasi P → Q bernilai FALSE?", back: "Hanya satu kondisi: ketika P benar (T) dan Q salah (F)." },
      { front: "Kapan Biimplikasi P ↔ Q bernilai TRUE?", back: "Ketika nilai kebenaran P dan Q sama (keduanya T atau keduanya F)." }
    ],
    quiz: [
      { q: "Manakah kalimat berikut yang merupakan proposisi dalam logika matematika?", opts: ["A. Tutup pintu laboratorium!","B. Apakah server sedang aktif?","C. 1 byte terdiri dari 8 bit.","D. Semoga ujian hari ini mudah."], ans: "C", exp: "Proposisi adalah kalimat berita bernilai benar atau salah secara tegas.", sec: 1, why: ["Kalimat perintah tidak memiliki nilai kebenaran True atau False sehingga bukan proposisi.","Kalimat tanya menanyakan informasi dan tidak bernilai benar/salah.","","Kalimat harapan/doa tidak dapat ditentukan nilai kebenarannya secara logis."] },
      { q: "Jika P = True dan Q = True, nilai kebenaran dari P ⊕ Q (XOR) adalah...", opts: ["A. Tidak terdefinisi","B. Tergantung R","C. True","D. False"], ans: "D", exp: "XOR hanya True jika tepat salah satu operand bernilai True.", sec: 0, why: ["Operator XOR selalu terdefinisi tegas untuk semua pasangan nilai True/False.","Ekspresi P ⊕ Q hanya bergantung pada P dan Q, tidak melibatkan variabel R.","True ⊕ True bernilai False karena keduanya sama-sama benar (eksklusif).",""] },
      { q: "Kombinasi nilai P dan Q yang membuat implikasi P → Q bernilai False adalah...", opts: ["A. P=T, Q=F","B. P=T, Q=T","C. P=F, Q=F","D. P=F, Q=T"], ans: "A", why: ["","Saat keduanya benar, konsekuen terpenuhi.","Saat P salah, implikasi tidak dilanggar sekalipun Q salah.","P salah tidak memunculkan kasus pelanggaran. Q pun benar."], exp: "Janji 'Jika P maka Q' hanya diingkari saat P terpenuhi tetapi Q gagal.", sec: 0 },
      { q: "Pada kasus 'Mahasiswa memilih tepat satu metode kirim: Reguler atau Instan', operator yang tepat adalah...", opts: ["A. AND (∧)","B. XOR (⊕)","C. OR inklusif (∨)","D. NOT (¬)"], ans: "B", exp: "XOR melarang keduanya dipilih bersamaan sekaligus mewajibkan salah satu.", sec: 0, why: ["AND (∧) mewajibkan kedua metode dipilih bersamaan, bertentangan dengan syarat tepat satu.","","OR inklusif (∨) tetap bernilai benar jika keduanya dipilih sekaligus.","NOT (¬) adalah operator negasi tunggal pada satu proposisi, bukan pemilih antara dua opsi."] }
    ],
    essays: [
      {
        case: "Terjemahkan aturan login berikut ke simbol logika: 'User dapat mengakses dashboard hanya jika (username & password cocok) ATAU (login Google valid), DAN akun tidak sedang diblokir.'",
        points: [
          "Misal: U = username cocok, P = password cocok, G = login Google valid, B = akun diblokir, A = akses dashboard.",
          "Ekspresi kondisi: ((U ∧ P) ∨ G) ∧ (¬B) → A.",
          "Penggunaan tanda kurung memastikan evaluasi OR diselesaikan sebelum AND dengan ¬B."
        ]
      }
    ]
  },
  {
    id: "md02",
    code: "MD 02",
    lec: "M3–M4 (Fase 1)",
    title: "Tabel Kebenaran, Hukum De Morgan & Penalaran Logis",
    color: "linear-gradient(135deg, #6d28d9 0%, #4f46e5 100%)",
    summary: "Menguji ekspresi majemuk lewat tabel kebenaran (tautologi/kontradiksi/kontingensi), menyederhanakan syarat dengan Hukum De Morgan, serta menarik kesimpulan valid (Modus Ponens & Tollens).",
    keywords: "tabel kebenaran tautologi kontradiksi kontingensi de morgan modus ponens modus tollens 16 kartu kasus",
    sources: [
      { id: "md-m2", location: "Hal 2", snippet: "M3 menguji ekspresi majemuk & De Morgan; M4 membahas penalaran logis, Modus Ponens, Modus Tollens, dan aturan inferensi." },
      { id: "md-m34", location: "Hal 1–3", snippet: "16 Kartu Kasus (8 pembelian online & 8 pemanfaatan AI) memakai template analisis proposisi, operator, tabel kebenaran, dan Logic Map." }
    ],
    sections: [
      {
        heading: "Tautologi, Kontradiksi, Kontingensi & De Morgan",
        type: "cards",
        items: [
          { title: "🟢 Tautologi", body: "Semua baris tabel kebenaran bernilai True (contoh: P ∨ ¬P)." },
          { title: "🔴 Kontradiksi", body: "Semua baris tabel kebenaran bernilai False (contoh: P ∧ ¬P)." },
          { title: "🟡 Kontingensi", body: "Hasil bercampur antara True dan False (contoh: P → Q)." },
          { title: "⚖️ Hukum De Morgan", body: "¬(P ∧ Q) ≡ ¬P ∨ ¬Q  dan  ¬(P ∨ Q) ≡ ¬P ∧ ¬Q." }
        ],
        workedExample: {
          title: "Menyederhanakan Kondisi If dengan De Morgan",
          problem: "Dalam kode program tertulis: if not (login_ok and aktif):. Bagaimana bentuk ekuivalennya?",
          steps: [
            { label: "Identifikasi pola", body: "Bentuknya adalah ¬(P ∧ Q) dengan P = login_ok, Q = aktif." },
            { label: "Terapkan De Morgan", body: "Tanda negasi masuk ke tiap variabel dan operator ∧ dibalik menjadi ∨." },
            { label: "Hasil ekuivalen", body: "if (not login_ok) or (not aktif):" }
          ],
          answer: "Kedua kondisi menghasilkan nilai kebenaran identik pada seluruh 4 kombinasi baris tabel."
        }
      },
      {
        heading: "2 Aturan Inferensi Utama (Penalaran Valid)",
        type: "table",
        headers: ["Aturan", "Premis", "Kesimpulan Valid"],
        rows: [
          ["Modus Ponens", "1) Jika P maka Q   2) P benar", "∴ Q benar"],
          ["Modus Tollens", "1) Jika P maka Q   2) Q salah (¬Q)", "∴ P salah (¬P)"]
        ],
        pitfalls: [
          { wrong: "Menyimpulkan dari 'Jika hujan jalan basah' dan 'jalan basah' bahwa 'pasti hujan'.", why: "Ini sesat pikir (affirming the consequent); jalan bisa basah karena disiram.", fix: "Inferensi valid hanya lewat Modus Ponens (P benar -> Q benar) atau Modus Tollens (¬Q -> ¬P)." }
        ]
      }
    ],
    flashcards: [
      { front: "Hukum De Morgan 1 & 2", back: "¬(P ∧ Q) ≡ ¬P ∨ ¬Q dan ¬(P ∨ Q) ≡ ¬P ∧ ¬Q." },
      { front: "Jumlah baris tabel n variabel", back: "2ⁿ baris (2 variabel = 4 baris, 3 variabel = 8 baris, 4 variabel = 16 baris)." },
      { front: "Modus Ponens vs Tollens", back: "Ponens: P→Q, P ⊢ Q. Tollens: P→Q, ¬Q ⊢ ¬P." },
      { front: "Tautologi", back: "Ekspresi majemuk yang selalu bernilai True pada semua kemungkinan kombinasi input." }
    ],
    quiz: [
      { q: "Berapa banyak baris tabel kebenaran untuk ekspresi dengan 3 variabel proposisi (P, Q, R)?", opts: ["A. 8 baris","B. 6 baris","C. 16 baris","D. 4 baris"], ans: "A", exp: "2³ = 8 kombinasi nilai kebenaran.", sec: 0, why: ["","Jumlah baris mengikuti 2ⁿ (2³ = 8), bukan 2 × 3 = 6.","16 baris berlaku untuk 4 variabel proposisi (2⁴), bukan 3 variabel.","4 baris hanya cukup untuk 2 variabel proposisi (2²)."] },
      { q: "Bentuk ekuivalen dari ¬(P ∨ Q) menurut Hukum De Morgan adalah...", opts: ["A. P → Q","B. ¬P ∨ ¬Q","C. P ∧ Q","D. ¬P ∧ ¬Q"], ans: "D", why: ["Jika P dan Q benar, implikasi benar sementara negasi disjungsi salah.","Menegasikan kedua operand saja belum cukup. Operator penghubung juga harus berubah.","Konjungsi ini benar saat keduanya benar, justru kebalikan dari kondisi yang dicari.",""], exp: "Negasi masuk ke dalam kurung dan membalik ∨ menjadi ∧.", sec: 0 },
      { q: "Premis: 'Jika password benar maka user masuk. User gagal masuk.' Kesimpulan valid menurut Modus Tollens adalah...", opts: ["A. Password benar","B. Password salah","C. User sudah logout","D. Server mati"], ans: "B", exp: "P→Q dan ¬Q menghasilkan kesimpulan ¬P.", sec: 1, why: ["Jika password benar (P), menurut premis user pasti masuk (Q), bertentangan dengan fakta gagal masuk.","","Premis tidak menyatakan kondisi logout; user justru gagal masuk sejak awal.","Server mati adalah asumsi tambahan di luar premis logis yang diberikan."] },
      { q: "Ekspresi majemuk yang SELALU bernilai True untuk setiap baris tabel kebenaran disebut...", opts: ["A. Tautologi","B. Kontingensi","C. Disjungsi","D. Kontradiksi"], ans: "A", exp: "Tautologi bernilai T di seluruh baris.", sec: 0, why: ["","Kontingensi memiliki campuran nilai True dan False di dalam tabel kebenarannya.","Disjungsi adalah nama operasi logika OR (∨), bukan klasifikasi hasil seluruh tabel.","Kontradiksi adalah ekspresi yang selalu bernilai False di seluruh baris."] }
    ],
    essays: [
      {
        case: "Mengapa ekspresi ¬(P ∧ Q) ↔ (¬P ∨ ¬Q) tergolong tautologi? Jelaskan maknanya bagi programmer saat merefaktor kondisi if!",
        points: [
          "Karena kedua sisi menghasilkan nilai T/F identik di keempat baris tabel kebenaran, operator ↔ selalu bernilai T.",
          "Programmer dapat mengubah logika negasi kompleks menjadi bentuk lebih mudah dibaca tanpa mengubah perilaku program."
        ]
      }
    ]
  },
  {
    id: "md03",
    code: "MD 03",
    lec: "M5 (Fase 2)",
    title: "Himpunan & Operasinya (Studi Kasus Marketplace)",
    color: "linear-gradient(135deg, #4f46e5 0%, #0284c7 100%)",
    summary: "Konsep himpunan, semesta U, himpunan kosong ∅, dan 5 operasi himpunan (irisan ∩, gabungan ∪, selisih -, komplemen Aᶜ) untuk menyaring data produk marketplace.",
    keywords: "himpunan set semesta irisan gabungan selisih komplemen kosong venn marketplace",
    sources: [
      { id: "md-m57", location: "Hal 1–3", snippet: "Data Map Marketplace memodelkan Seller (A), Produk (B), Kategori (C), Pembayaran (D), Pesanan (E), Status (F) dengan operasi ∩, ∪, -, ∅, dan komplemen." }
    ],
    sections: [
      {
        heading: "Operasi Himpunan pada Data Produk",
        type: "table",
        headers: ["Operasi", "Simbol", "Makna Filter Marketplace"],
        rows: [
          ["Irisan", "A ∩ B", "Produk yang memenuhi syarat A DAN B sekaligus"],
          ["Gabungan", "A ∪ B", "Semua produk di A ATAU B (tanpa duplikat)"],
          ["Selisih", "A − B", "Produk di A tetapi TIDAK ada di B"],
          ["Komplemen", "Aᶜ", "Semua produk di semesta U yang BUKAN anggota A"],
          ["Himpunan Kosong", "∅", "Tidak ada produk yang memenuhi kriteria gabungan tersebut"]
        ],
        workedExample: {
          title: "Filter Bertahap Marketplace (M5 Hal. 3)",
          problem: "U = {Smartphone, Tablet, Smartwatch, Earphone, SSD, Printer, Running Shoes, Backpack}. A = Electronics {Smartphone, Tablet, Smartwatch, Earphone, SSD, Printer}, B = Official Store {Smartphone, Tablet, SSD, Running Shoes}, C = Diskon >= 20% {Smartphone, Smartwatch, Earphone, Printer, Running Shoes}, D = Rating >= 4,8 {Smartphone, Tablet, Smartwatch, Backpack}. Hitung A ∩ B ∩ C ∩ D!",
          steps: [
            { label: "Langkah 1: A ∩ B", body: "Produk Electronics dari Official Store = {Smartphone, Tablet, SSD}." },
            { label: "Langkah 2: (A ∩ B) ∩ C", body: "Saring yang diskon >= 20% = {Smartphone}." },
            { label: "Langkah 3: Hasil ∩ D", body: "Cek apakah Smartphone punya rating >= 4,8: YA! Hasil akhir = {Smartphone}." }
          ],
          answer: "Hanya 1 produk yang memenuhi seluruh 4 filter sekaligus: {Smartphone}."
        }
      }
    ],
    flashcards: [
      { front: "Irisan (∩) vs Gabungan (∪)", back: "Irisan mengambil anggota yang ADA di keduanya (logika AND); Gabungan menyatukan semua anggota (logika OR)." },
      { front: "Selisih A − B", back: "Anggota yang hanya berada di A dan tidak termasuk di B." },
      { front: "Komplemen Aᶜ", back: "Seluruh elemen dalam semesta pembicaraan U yang bukan anggota A." },
      { front: "Himpunan Kosong (∅)", back: "Himpunan yang tidak memiliki satu pun anggota (|∅| = 0)." }
    ],
    quiz: [
      { q: "Jika A = {1, 2, 3} dan B = {3, 4, 5}, maka hasil A ∩ B adalah...", opts: ["A. ∅","B. {3}","C. {1, 2, 3, 4, 5}","D. {1, 2}"], ans: "B", exp: "Irisan memuat elemen yang sama di kedua himpunan.", sec: 0, why: ["Kedua himpunan berbagi anggota 3 sehingga irisannya tidak kosong (∅).","","{1, 2, 3, 4, 5} adalah hasil gabungan A ∪ B, bukan irisan A ∩ B.","{1, 2} adalah selisih A − B, bukan anggota persekutuan keduanya."] },
      { q: "Simbol untuk himpunan produk yang termasuk Electronics TETAPI bukan Official Store adalah...", opts: ["A. A ∪ B","B. A ∩ B","C. Bᶜ","D. A − B"], ans: "D", exp: "Selisih A − B mengambil anggota A di luar B.", sec: 0, why: ["A ∪ B menggabungkan seluruh Electronics dan seluruh Official Store.","A ∩ B justru hanya mengambil Electronics yang merupakan Official Store.","Bᶜ mengambil semua produk non-Official Store termasuk kategori di luar Electronics.",""] },
      { q: "Pada studi kasus M5 Marketplace, hasil (A ∩ B ∩ C ∩ D) adalah...", opts: ["A. ∅","B. {Smartphone}","C. {Backpack}","D. {Tablet, SSD}"], ans: "B", exp: "Hanya Smartphone yang masuk keempat himpunan kriteria.", sec: 0, why: ["Masih ada satu produk (Smartphone) yang memenuhi keempat kriteria sehingga tidak kosong.","","Backpack tidak termasuk kategori Electronics pada studi kasus marketplace M5.","Tablet dan SSD gagal memenuhi salah satu dari empat kriteria himpunan."] },
      { q: "Dalam pemrograman Python, tipe data bawaan yang langsung merepresentasikan himpunan tanpa duplikat adalah...", opts: ["A. int","B. list","C. set","D. tuple"], ans: "C", why: ["int mewakili satu bilangan bulat, bukan kumpulan anggota.","List menyimpan urutan dan mengizinkan duplikasi.","","Tuple tidak dapat diubah, tetapi dua elemennya boleh sama."], exp: "set mendukung operator &, |, dan - persis seperti operasi himpunan.", sec: 0 }
    ],
    essays: [
      {
        case: "Bagaimana operasi himpunan dapat diterapkan saat menyusun filter pencarian di aplikasi e-commerce atau query SQL?",
        points: [
          "Filter 'Kategori Elektronik DAN Diskon >= 20%' setara irisan (AND / INTERSECT).",
          "Filter 'Merek A ATAU Merek B' setara gabungan (OR / UNION); pengecualian kategori setara selisih (EXCEPT / NOT IN)."
        ]
      }
    ]
  },
  {
    id: "md04",
    code: "MD 04",
    lec: "M6 (Fase 2)",
    title: "Relasi & 4 Bentuk Representasi",
    color: "linear-gradient(135deg, #0284c7 0%, #7c3aed 100%)",
    summary: "Konsep relasi biner R ⊆ A × B sebagai pasangan berurutan (x, y) dan 4 cara menyajikannya: tabel, diagram panah, graf berarah, dan matriks relasi 0/1.",
    keywords: "relasi pasangan berurutan kartesian diagram panah tabel graf matriks relasi",
    sources: [
      { id: "md-m57", location: "Hal 1 & 4", snippet: "Relasi menghubungkan anggota dari dua himpunan (R ⊆ A×B): Seller->Produk, Produk->Kategori, Pesanan->Pembayaran, Pesanan->Status." }
    ],
    sections: [
      {
        workedExample: {"title":"Dari pasangan ke matriks","problem":"A = {a,b}, B = {1,2,3}, R = {(a,2),(b,1),(b,3)}.","steps":["Urutkan baris a,b dan kolom 1,2,3.","Baris a menjadi [0,1,0]. Baris b menjadi [1,0,1].","Jumlah tiga angka 1 sesuai tiga pasangan di R. Baca setiap posisi kembali untuk memeriksa urutannya.","Apa arti angka 0 pada baris b kolom 2?"]},
        heading: "4 Cara Menyajikan Relasi R ⊆ A × B",
        type: "cards",
        items: [
          { title: "1. Pasangan Berurutan", body: "R = {(Andi, Laptop), (Budi, Monitor)} — bentuk formal matematis." },
          { title: "2. Tabel Relasi", body: "Dua kolom (Asal, Tujuan); menjadi dasar tabel penghubung database." },
          { title: "3. Diagram Panah", body: "Panah dari anggota himpunan A ke pasangan di himpunan B." },
          { title: "4. Matriks & Graf", body: "Matriks 0/1 (1 jika berelasi, 0 jika tidak) dan panah antar simpul graf." }
        ],
        detail: "Dalam satu relasi bebas, satu anggota di A boleh terhubung ke lebih dari satu anggota di B (contoh: Samsung Official Store menjual Smartphone dan Tablet)."
      }
    ],
    flashcards: [
      { front: "Notasi Relasi R ⊆ A × B", back: "Relasi R adalah himpunan bagian dari hasil kali Kartesian A×B berupa pasangan berurutan (x, y)." },
      { front: "Arti angka 1 di Matriks Relasi M[i][j]", back: "Menyatakan bahwa elemen ke-i pada domain berelasi dengan elemen ke-j pada kodomain." },
      { front: "Perbedaan pasangan (a,b) dan (b,a)", back: "Berbeda karena pasangan berurutan memperhatikan urutan (kiri = asal, kanan = tujuan)." },
      { front: "Contoh relasi 1-ke-banyak di M6", back: "Seller → Produk: satu toko menjual beberapa produk berbeda." }
    ],
    quiz: [
      { q: "Jika |A| = 3 dan |B| = 4, berapakah jumlah maksimum pasangan berurutan pada relasi A × B?", opts: ["A. 7","B. 9","C. 64","D. 12"], ans: "D", why: ["Penjumlahan menghitung total ukuran dua himpunan, bukan pasangan yang mungkin.","Sembilan memakai tiga pilihan untuk kedua komponen. Komponen kedua punya empat pilihan.","Enam puluh empat melampaui banyak posisi dalam matriks tiga kali empat.",""], exp: "Hasil kali Kartesian memiliki |A| × |B| = 3 × 4 = 12 pasangan.", sec: 0 },
      { q: "Dalam matriks relasi biner, nilai 0 pada baris i dan kolom j berarti...", opts: ["A. Nilai tak terhingga","B. Pasangan tidak ada","C. Matriks rusak","D. Terdapat 2 panah"], ans: "B", exp: "1 menandakan ada relasi, 0 menandakan tidak ada relasi.", sec: 0, why: ["Matriks relasi biner hanya berisi 0 atau 1, tidak pernah melambangkan tak terhingga.","","Angka 0 adalah nilai normal dalam matriks relasi, bukan tanda kerusakan data.","Relasi biner hanya mencatat ada (1) atau tidak ada (0) hubungan, bukan jumlah 2 panah."] },
      { q: "Pada studi kasus M6 Marketplace, mengapa relasi Seller → Produk boleh memuat (Samsung, Smartphone) sekaligus (Samsung, Tablet)?", opts: ["A. Karena matriks wajib persegi","B. Karena itu wajib fungsi bijektif","C. Karena tidak ada himpunan B","D. Satu asal boleh ke banyak tujuan"], ans: "D", exp: "Relasi umum tidak membatasi satu asal harus tepat satu tujuan.", sec: 0, why: ["Matriks relasi tidak wajib berbentuk persegi bila |A| dan |B| berbeda.","Fungsi bijektif justru melarang satu elemen asal dipetakan ke dua tujuan sekaligus.","Himpunan tujuan B tetap ada (berisi Smartphone, Tablet, dan produk lain).",""] },
      { q: "Bentuk penyajian relasi yang paling langsung mencerminkan struktur baris-kolom pada basis data relasional adalah...", opts: ["A. Kalimat puisi","B. Diagram venn","C. Tabel Relasi","D. Flowchart"], ans: "C", exp: "Tabel relasi memetakan setiap pasangan (x, y) sebagai satu baris record.", sec: 0, why: ["Kalimat puisi bukan bentuk representasi formal relasi maupun struktur basis data.","Diagram Venn menggambarkan himpunan dan irisannya, bukan tabel baris-kolom record.","","Flowchart menggambarkan alur langkah algoritma, bukan struktur tabel data."] }
    ],
    essays: [
      {
        case: "Mengapa pemetaan Seller → Produk tetap sah sebagai Relasi tetapi belum tentu sah sebagai Fungsi?",
        points: [
          "Relasi tidak membatasi jumlah panah keluar dari setiap anggota A.",
          "Fungsi mewajibkan setiap anggota domain memiliki TEPAT SATU pasangan di kodomain; satu seller yang menjual 2 produk melanggar syarat tersebut."
        ]
      }
    ]
  },
  {
    id: "md05",
    code: "MD 05",
    lec: "M7 (Fase 2)",
    title: "Fungsi (Domain, Kodomain, Range) & Sifat Injektif/Surjektif/Bijektif",
    color: "linear-gradient(135deg, #7c3aed 0%, #db2777 100%)",
    summary: "Uji apakah suatu relasi adalah fungsi f: A→B, membedakan Domain, Kodomain, dan Range, serta mengklasifikasikan fungsi Injektif, Surjektif, dan Bijektif.",
    keywords: "fungsi domain kodomain range injektif satu-satu surjektif onto bijektif korespondensi",
    sources: [
      { id: "md-m57", location: "Hal 5–9", snippet: "Setiap anggota domain wajib tepat satu pasangan di kodomain. Klasifikasi: Injektif (output unik), Surjektif (kodomain terpetakan semua), Bijektif (keduanya)." }
    ],
    sections: [
      {
        workedExample: {"title":"Uji fungsi ke kategori","problem":"A={1,2,3}, B={x,y}. Fungsi mengirim 1 ke x, 2 ke x dan 3 ke y.","steps":["Setiap anggota A mempunyai tepat satu tujuan, jadi pemetaan ini fungsi.","Dua anggota berbeda menuju x. Fungsi tidak injektif.","Semua anggota B mendapat pasangan, jadi fungsi surjektif tetapi tidak bijektif.","Jika z ditambahkan ke kodomain tanpa mengubah pemetaan, sifat mana yang hilang?"]},
        heading: "Klasifikasi 3 Jenis Fungsi (Kasus Marketplace M7)",
        type: "table",
        headers: ["Jenis Fungsi", "Syarat Utama", "Contoh Marketplace M7", "Kodomain Tersisa?"],
        rows: [
          ["Injektif (1-ke-1)", "Input berbeda → output berbeda", "Toko → Kategori unik (tidak ada 2 toko sama)", "Boleh ada sisa"],
          ["Surjektif (Onto)", "Semua anggota kodomain terpakai (Range = Kodomain)", "Banyak Produk → semua Kategori terisi", "TIDAK boleh ada sisa"],
          ["Bijektif", "Sekaligus Injektif DAN Surjektif", "Metode Pembayaran → Kode Metode unik (M01..M04)", "TIDAK ada sisa & 1-ke-1"]
        ],
        pitfalls: [
          { wrong: "Mengira banyak panah menuju satu anggota kodomain berarti bukan fungsi.", why: "Aturan fungsi hanya memeriksa panah KELUAR dari domain, bukan panah masuk ke kodomain.", fix: "Jika tiap anggota domain punya tepat 1 panah keluar, tetap sah sebagai fungsi (hanya bukan injektif)." }
        ]
      },
      {
        heading: "Contoh Proyek Video AI (M7 Hal. 8)",
        type: "callout",
        tone: "info",
        title: "Analisis Pembagian 8 Tahap (T1–T8) ke 6 Alat AI",
        body: "CapCut dipakai pada 3 tahap berbeda (T6, T7, T8), sedangkan semua 6 AI terpakai minimal 1 kali. Maka pemetaan f: B → A adalah FUNGSI, bersifat SURJEKTIF (ya), namun TIDAK INJEKTIF dan TIDAK BIJEKTIF."
      }
    ],
    flashcards: [
      { front: "Domain vs Kodomain vs Range", back: "Domain = himpunan asal; Kodomain = himpunan tujuan penuh; Range = bagian kodomain yang benar-benar mendapat pasangan." },
      { front: "Syarat relasi menjadi Fungsi", back: "Setiap anggota domain harus memiliki TEPAT SATU pasangan di kodomain (tidak bercabang, tidak jomblo)." },
      { front: "Injektif vs Surjektif", back: "Injektif = tidak ada 2 input berbagi output sama; Surjektif = seluruh kodomain terpetakan." },
      { front: "Fungsi Bijektif", back: "Gabungan Injektif + Surjektif (korespondensi satu-satu, memiliki fungsi invers)." }
    ],
    quiz: [
      { q: "Relasi f: A→B dari 4 Produk ke 3 Kategori (semua kategori terisi produk, ada 2 produk di Electronics) bersifat...", opts: ["A. Injektif saja","B. Bijektif","C. Bukan fungsi","D. Surjektif (Onto), tidak injektif"], ans: "D", exp: "Semua kodomain terpetakan (surjektif), tetapi 2 input berbagi 1 output (bukan injektif).", sec: 0, why: ["Dua produk masuk ke kategori Electronics yang sama sehingga sifat injektif (satu-ke-satu) gugur.","Fungsi bijektif harus injektif sekaligus surjektif, padahal di sini tidak injektif.","Setiap produk tepat punya satu kategori sehingga tetap merupakan fungsi yang sah.",""] },
      { q: "Syarat wajib agar sebuah fungsi memiliki sifat Injektif (satu-ke-satu) adalah...", opts: ["A. Input berbeda, hasil berbeda","B. Jumlah panah bebas","C. Semua kodomain harus terpakai","D. Domain harus kosong"], ans: "A", exp: "Pada fungsi injektif, input berbeda wajib menghasilkan output berbeda.", sec: 0, why: ["","Jumlah panah dari satu elemen domain harus tepat satu agar tergolong fungsi.","Semua kodomain terpakai adalah definisi fungsi surjektif (onto), bukan injektif.","Fungsi injektif berlaku pada domain tak kosong selama tidak ada dua input berbagi output sama."] },
      { q: "Himpunan semua anggota kodomain yang benar-benar mendapatkan panah pasangan disebut...", opts: ["A. Domain","B. Kartesian","C. Matriks","D. Range (daerah hasil)"], ans: "D", why: ["Domain berisi asal panah, bukan tujuan yang mendapat pasangan.","Produk Kartesius berisi pasangan terurut, bukan hanya nilai keluaran.","Matriks adalah cara menyajikan relasi, bukan himpunan keluaran aktual.",""], exp: "Range ⊆ Kodomain berisi output aktual hasil pemetaan.", sec: 0 },
      { q: "Jika |A| = 4 dan |B| = 4 serta f memetakan tiap metode bayar ke tepat satu kode unik tanpa sisa, f adalah...", opts: ["A. Relasi kosong","B. Bijektif","C. Tidak terpetakan","D. Bukan fungsi"], ans: "B", exp: "Injektif sekaligus surjektif = bijektif.", sec: 0, why: ["Keempat metode bayar terpetakan semuanya sehingga bukan relasi kosong.","","Setiap anggota domain maupun kodomain memiliki tepat satu pasangan tanpa sisa.","Aturan pemetaan tunggal untuk setiap elemen domain justru memenuhi definisi fungsi."] }
    ],
    essays: [
      {
        case: "Mengapa pasangan NIM → Mahasiswa di basis data akademik wajib dirancang sebagai fungsi injektif (bahkan bijektif terhadap mahasiswa aktif)?",
        points: [
          "Satu NIM hanya boleh merujuk tepat satu mahasiswa (menjamin keunikan/Primary Key).",
          "Tidak boleh dua mahasiswa berbagi satu NIM yang sama agar data nilai dan transkrip tidak tertukar."
        ]
      }
    ]
  },
  {
    id: "md06",
    code: "MD 06",
    lec: "M8 (Fase 3)",
    title: "Cybersecurity & Hubungannya dengan Kriptografi",
    color: "linear-gradient(135deg, #1e293b 0%, #7c3aed 100%)",
    summary: "Memahami 4 pilar keamanan informasi (Kerahasiaan, Integritas, Keaslian, Ketersediaan), 6 ancaman umum, 4 lingkup cybersecurity, dan mengapa kriptografi bukan satu-satunya solusi.",
    keywords: "cybersecurity kerahasiaan integritas keaslian ketersediaan phishing malware firewall antivirus kriptografi",
    sources: [
      { id: "md-m8", location: "Hal 1–4", snippet: "Cybersecurity lebih luas daripada kriptografi: mencakup User, Network, Application, dan Data Security. Antivirus, firewall, akses, dan edukasi bukan kriptografi." }
    ],
    sections: [
      {
        workedExample: {"title":"Tentukan tujuan perlindungan","problem":"Nilai kuliah hanya boleh dibaca pemiliknya, tetap akurat dan tersedia saat dibutuhkan.","steps":["Pembatasan siapa yang boleh membaca berkaitan dengan kerahasiaan.","Pencegahan perubahan nilai tanpa izin berkaitan dengan integritas.","Akses saat dibutuhkan berkaitan dengan ketersediaan. Ketiganya perlu dinilai terpisah.","Jika layanan mati tetapi nilai tetap utuh, tujuan mana yang terganggu?"]},
        heading: "4 Pilar Keamanan Informasi (M8 Hal. 1)",
        type: "cards",
        items: [
          { title: "🔒 Kerahasiaan", body: "Confidentiality: data tak dapat dibaca pihak tak berwenang." },
          { title: "🧾 Integritas", body: "Integrity: data tidak diubah secara ilegal saat dikirim/disimpan." },
          { title: "🪪 Keaslian", body: "Authenticity: data berasal dari sumber/pengirim yang benar." },
          { title: "⏱️ Ketersediaan", body: "Availability: data selalu dapat diakses pihak berhak saat dibutuhkan." }
        ]
      },
      {
        heading: "Lingkup Cybersecurity vs Apa yang Bukan Kriptografi",
        type: "table",
        headers: ["Lingkup", "Fokus Perlindungan", "Contoh Kontrol"],
        rows: [
          ["User Security", "Perilaku & kesadaran pengguna", "Password kuat, 2FA, anti-phishing"],
          ["Network Security", "Jaringan & jalur komunikasi", "Firewall, VPN, deteksi intrusi"],
          ["Application Security", "Keamanan kode & sistem", "Pengujian celah, validasi input"],
          ["Data Security", "Perlindungan data inti", "Enkripsi (kriptografi), manajemen kunci, backup"]
        ],
        pitfalls: [
          { wrong: "Menyamakan Firewall atau Antivirus sebagai algoritma kriptografi.", why: "M8 menegaskan firewall mengatur lalu lintas dan antivirus mendeteksi malware — keduanya bagian cybersecurity, namun BUKAN kriptografi.", fix: "Kriptografi adalah teknik matematis (enkripsi, dekripsi, hash, tanda tangan digital)." }
        ]
      }
    ],
    flashcards: [
      { front: "4 Pilar Keamanan M8", back: "Kerahasiaan (Confidentiality), Integritas (Integrity), Keaslian (Authenticity), dan Ketersediaan (Availability)." },
      { front: "Cybersecurity vs Kriptografi", back: "Cybersecurity adalah payung luas (teknologi, kebijakan, perilaku); Kriptografi adalah salah satu teknologi matematis di dalamnya." },
      { front: "4 Hal yang BUKAN Kriptografi", back: "Antivirus, Firewall, Manajemen akses, dan Edukasi kesadaran pengguna." },
      { front: "Contoh ancaman M8", back: "Peretasan akun, phishing, malware/virus, kebocoran data pribadi, penyadapan jaringan, akses ilegal." }
    ],
    quiz: [
      { q: "Pilar keamanan yang memastikan data tidak diubah tanpa izin selama pengiriman adalah...", opts: ["A. Usability","B. Availability","C. Integrity","D. Scalability"], ans: "C", why: ["Usability menilai kemudahan penggunaan.","Availability menilai apakah layanan tersedia saat diperlukan.","","Scalability berkaitan dengan kemampuan melayani pertumbuhan beban."], exp: "Integrity menjaga keutuhan data dari modifikasi tidak sah.", sec: 0 },
      { q: "Manakah yang termasuk bagian dari cybersecurity tetapi BUKAN merupakan kriptografi?", opts: ["A. Edukasi antiphishing","B. Enkripsi AES","C. Tanda tangan digital","D. Fungsi hash SHA-256"], ans: "A", exp: "Firewall dan edukasi bukan teknik matematis kriptografi.", sec: 1, why: ["","Enkripsi AES adalah algoritma kriptografi simetris untuk kerahasiaan data.","Tanda tangan digital adalah mekanisme kriptografi asimetris untuk keaslian dan integritas.","SHA-256 adalah fungsi hash kriptografis satu arah."] },
      { q: "Melindungi pengguna dengan password kuat dan autentikasi dua faktor (2FA) termasuk lingkup...", opts: ["A. Graphics Security","B. Storage Layout","C. Power Supply","D. User Security"], ans: "D", exp: "User Security fokus pada perilaku, akun, dan kesadaran pengguna.", sec: 1, why: ["Graphics Security bukan kategori keamanan informasi untuk manajemen akun dan 2FA.","Storage Layout mengatur tata letak penyimpanan disk, bukan autentikasi pengguna.","Power Supply adalah perangkat keras pemasok listrik, bukan keamanan identitas.",""] },
      { q: "Mengapa kriptografi saja tidak cukup untuk melindungi sebuah sistem kampus?", opts: ["A. Phishing masih mungkin","B. Hanya bekerja di Linux","C. Kriptografi selalu lambat","D. Tidak bisa dipakai di internet"], ans: "A", exp: "Keamanan butuh pertahanan berlapis (teknologi, kebijakan, dan perilaku).", sec: 1, why: ["","Kriptografi bekerja lintas sistem operasi (Windows, Linux, macOS, mobile).","Algoritma kriptografi modern dengan akselerasi perangkat keras berjalan sangat cepat.","Justru internet sangat mengandalkan kriptografi (seperti TLS/HTTPS) setiap saat."] }
    ],
    essays: [
      {
        case: "Sebuah web sudah memakai HTTPS (enkripsi), namun admin tetap terkena kebocoran akun setelah mengklik link login palsu. Lapisan mana yang gagal?",
        points: [
          "Lapisan User Security gagal akibat serangan phishing/social engineering.",
          "Enkripsi HTTPS hanya mengamankan jalur komunikasi, bukan memvalidasi apakah pengguna mengklik situs palsu; solusinya edukasi + MFA/2FA."
        ]
      }
    ]
  },
  {
    id: "md07",
    code: "MD 07",
    lec: "M9–M10 (Fase 3)",
    title: "Kriptografi Dasar & 4 Cipher Klasik",
    color: "linear-gradient(135deg, #6d28d9 0%, #2563eb 100%)",
    summary: "Memahami 5 komponen kriptografi (Plaintext, Ciphertext, Enkripsi, Dekripsi, Kunci), 10 penerapan nyata sehari-hari, serta rumus 4 cipher klasik: Caesar, Atbash, Vigenère, dan Rail Fence.",
    keywords: "kriptografi plaintext ciphertext enkripsi dekripsi kunci caesar atbash vigenere rail fence mod 26",
    sources: [
      { id: "md-m9", location: "Slide 1–7", snippet: "10 contoh aplikasi kriptografi; 4 aspek keamanan (Confidentiality, Integrity, Authenticity, Authentication); rumus Caesar C=(P+3) mod 26." },
      { id: "md-m10", location: "Hal 1–4", snippet: "Cipher klasik lanjutan: Atbash (pencerminan alfabet), Vigenère (kunci kata berulang), dan Rail Fence (transposisi zigzag)." }
    ],
    sections: [
      {
        heading: "5 Elemen Proses Kriptografi",
        type: "flow",
        steps: [
          { title: "1. Plaintext", body: "Pesan asli terbaca (mis. HALO).", pill: "Input" },
          { title: "2. Enkripsi + Kunci", body: "Algoritma matematis mengacak pesan.", pill: "C = E(P, K)" },
          { title: "3. Ciphertext", body: "Teks sandi acak (mis. KDOR).", pill: "Terkirim" },
          { title: "4. Dekripsi + Kunci", body: "Mengembalikan pesan asli.", pill: "P = D(C, K)" }
        ]
      },
      {
        heading: "Rumus 4 Cipher Klasik (M9–M10)",
        type: "table",
        headers: ["Cipher", "Tipe", "Rumus Enkripsi / Aturan", "Contoh Nyata"],
        rows: [
          ["Caesar", "Substitusi monoalfabet", "C = (P + k) mod 26", "HALO (k=3) → KDOR"],
          ["Atbash", "Substitusi cermin", "C = 25 − P (A↔Z, B↔Y)", "KAMPUS → PZNKFH"],
          ["Vigenère", "Substitusi polialfabet", "Cᵢ = (Pᵢ + Kᵢ) mod 26 (kunci berulang)", "Kunci kata mengatasi frekuensi tunggal"],
          ["Rail Fence", "Transposisi (acak posisi)", "Tulis zigzag di r rel, baca per baris", "BELAJAR (2 rel) → BLJREAA"]
        ],
        workedExample: {
          title: "Caesar Cipher Shift +3 (M9 Slide 6)",
          problem: "Enkripsi kata HALO memakai k = 3 (A=0 .. Z=25).",
          steps: [
            { label: "H (7)", body: "(7 + 3) mod 26 = 10 → K" },
            { label: "A (0)", body: "(0 + 3) mod 26 = 3 → D" },
            { label: "L (11)", body: "(11 + 3) mod 26 = 14 → O" },
            { label: "O (14)", body: "(14 + 3) mod 26 = 17 → R" }
          ],
          answer: "Ciphertext = KDOR. Dekripsi tinggal menggeser mundur: (C − 3) mod 26."
        },
        pitfalls: [
          { wrong: "Menghitung dekripsi (A − 3) mod 26 menjadi angka negatif (-3) tanpa membungkus +26.", why: "Sisa bagi di beberapa bahasa pemrograman mempertahankan tanda minus.", fix: "Selalu hitung (C − k + 26) mod 26 agar indeks selalu berada di 0–25." }
        ]
      }
    ],
    flashcards: [
      { front: "Rumus Caesar Cipher (A=0..Z=25)", back: "Enkripsi: C = (P + k) mod 26; Dekripsi: P = (C − k + 26) mod 26." },
      { front: "Prinsip Atbash Cipher", back: "Substitusi cermin alfabet: A↔Z, B↔Y, C↔X (C = 25 − P). Tidak butuh kunci tambahan." },
      { front: "Substitusi vs Transposisi", back: "Substitusi mengganti huruf (Caesar/Atbash/Vigenère); Transposisi mengacak urutan posisi huruf (Rail Fence)." },
      { front: "Kenapa Caesar tidak aman dipakai nyata?", back: "Hanya punya 25 kemungkinan pergeseran sehingga sangat mudah dipecahkan dengan brute-force atau analisis frekuensi." }
    ],
    quiz: [
      { q: "Hasil enkripsi huruf 'Y' (indeks 24) dengan Caesar Cipher pergeseran k = 3 adalah...", opts: ["A. A","B. C","C. B","D. Z"], ans: "C", exp: "(24 + 3) mod 26 = 27 mod 26 = 1, yaitu huruf B.", sec: 1, why: ["A berindeks 0 (hasil geser +2 dari Y), kurang satu langkah dari pergeseran k = 3.","C berindeks 2 (hasil geser +4 dari Y), berlebih satu langkah.","","Z berindeks 25 (hanya bergeser +1 dari Y)."] },
      { q: "Manakah cipher klasik yang termasuk teknik TRANSPOSISI (bukan substitusi)?", opts: ["A. Atbash Cipher","B. Rail Fence Cipher","C. Vigenère Cipher","D. Caesar Cipher"], ans: "B", why: ["Atbash mengganti identitas huruf, sedangkan transposisi mempertahankan hurufnya.","","Vigenère termasuk substitusi polialfabetik. Yang berubah adalah simbol pada posisi itu.","Caesar menggeser nilai huruf di alfabet, bukan memindahkan posisinya di dalam teks."], exp: "Rail Fence mempertahankan huruf asli namun mengacak urutannya secara zigzag.", sec: 1 },
      { q: "Pada Atbash Cipher (C = 25 − P), enkripsi huruf 'A' (0) dan 'C' (2) menghasilkan...", opts: ["A. Y dan W","B. B dan D","C. Z dan X","D. M dan N"], ans: "C", exp: "25−0 = 25 (Z) dan 25−2 = 23 (X).", sec: 1, why: ["Y (24) dan W (22) adalah cerminan dari B (1) dan D (3), bukan A (0) dan C (2).","B dan D hanya menggeser maju +1 seperti Caesar, bukan pembalikan alfabet Atbash.","","M dan N berada di tengah alfabet (12 dan 13), bukan cerminan A dan C."] },
      { q: "Alasan utama Vigenère lebih tahan daripada Caesar terhadap analisis frekuensi sederhana adalah...", opts: ["A. Huruf yang sama bisa terenkripsi jadi huruf berbeda sesuai posisi kunci","B. Tidak memakai matematika","C. Hanya memakai angka","D. Panjang pesan dipotong"], ans: "A", exp: "Vigenère memakai kunci kata berulang (polialfabet).", sec: 1, why: ["","Vigenère tetap memakai aritmetika modulo 26 terhadap indeks huruf dan kunci.","Vigenère mengenkripsi huruf alfabet, bukan khusus angka.","Panjang ciphertext Vigenère sama dengan panjang plaintext tanpa pemotongan."] }
    ],
    essays: [
      {
        case: "Jelaskan mengapa enkripsi klasik seperti Caesar atau Atbash hanya cocok untuk edukasi dasar, bukan untuk mengamankan mobile banking!",
        points: [
          "Atbash tidak punya kunci rahasia sama sekali; Caesar hanya punya 25 kunci yang dapat diuji brute-force dalam hitungan milidetik.",
          "Sistem modern seperti HTTPS/banking memakai algoritma kuat seperti AES, RSA, atau ECC dengan ruang kunci sangat besar."
        ]
      }
    ]
  },
  {
    id: "md08",
    code: "MD 08",
    lec: "M12 & Tree (Fase 4)",
    title: "Teori Graf (Proyek Semarang) & Pohon (Huffman & LCA)",
    color: "linear-gradient(135deg, #4338ca 0%, #0d9488 100%)",
    summary: "Pemodelan jaringan jalan Kota Semarang menjadi graf berbobot (7 simpul, 11 sisi), perbandingan 7 algoritma graf (BFS, DFS, Dijkstra, A*, Floyd-Warshall, Prim, Kruskal), serta pengantar Pohon Huffman Coding & LCA.",
    keywords: "graf simpul sisi dijkstra a* bfs dfs floyd-warshall prim kruskal mst tree pohon huffman lca semarang",
    sources: [
      { id: "md-m12", location: "Slide Utama", snippet: "Teori Graf & Penerapannya pada permodelan jaringan dan algoritma lintasan/pohon merentang minimum." },
      { id: "md-graf-doc", location: "Bagian 1–2", snippet: "Graf Semarang: V=7 (Tembalang..Lawang Sewu), E=11 sisi (termasuk e11 C-D 4,7 km), 7 algoritma graf." },
      { id: "md-tree-pdf", location: "Hal 1–3", snippet: "Tantangan Plus: Huffman Coding (rasio kompresi teks) dan LCA (Lowest Common Ancestor) pada dataset tree 100–5.000 node." }
    ],
    sections: [
      {
        workedExample: {"title":"Bandingkan dua rute","problem":"Graf contoh memiliki bobot A–B 4, A–C 1 dan C–B 2. Cari jalur termurah dari A ke B.","steps":["Jarak awal dari A ke B adalah 4 dan ke C adalah 1.","Melalui C, biaya menuju B menjadi 1 + 2 = 3. Perbarui jarak B dari 4 ke 3.","Jalur A–C–B lebih murah walaupun melewati lebih banyak sisi.","Jika bobot C–B dinaikkan menjadi 5, rute mana yang dipilih?"]},
        heading: "7 Algoritma Graf pada Proyek Semarang (V=7, E=11)",
        type: "table",
        headers: ["Algoritma", "Tujuan Utama", "Kompleksitas / Catatan"],
        rows: [
          ["BFS", "Rute dengan jumlah sisi (transit) paling sedikit", "O(V + E), pakai Queue"],
          ["DFS", "Penelusuran jalur mendalam", "O(V + E), pakai Stack / Rekursi"],
          ["Dijkstra", "Rute terpendek bobot non-negatif dari 1 sumber", "A → C → D → G = 12,9 km"],
          ["A* (A-Star)", "Rute terpendek dipercepat heuristik jarak lurus", "f(n) = g(n) + h(n)"],
          ["Floyd–Warshall", "Rute terpendek SEMUA pasangan simpul", "O(V³), matriks jarak"],
          ["Prim & Kruskal", "Minimum Spanning Tree (MST): hubungkan semua simpul termurah", "Prim tumbuh dari simpul; Kruskal urut sisi"]
        ],
        pitfalls: [
          { wrong: "Mengira BFS selalu menghasilkan rute dengan total km paling pendek pada graf berbobot.", why: "BFS mengabaikan bobot km; ia hanya meminimalkan jumlah lompatan sisi.", fix: "Gunakan Dijkstra atau A* saat sisi memiliki bobot jarak/waktu/biaya." }
        ]
      },
      {
        heading: "Pohon (Tree): Huffman Coding & LCA",
        type: "cards",
        items: [
          { title: "🗜️ Huffman Coding", body: "Kompresi data lossless: karakter paling sering muncul diberi kode biner paling pendek (prefix-free tree)." },
          { title: "🌳 LCA (Lowest Common Ancestor)", body: "Mencari leluhur bersama terdekat dari dua simpul A dan B di dalam pohon (diuji pada 100 hingga 5.000 node)." }
        ],
        detail: "Dalam dataset Tantangan Plus Huffman, semakin besar teks dengan distribusi huruf tidak merata, rasio kompresi terlihat jelas dibanding fixed-length ASCII 8-bit."
      }
    ],
    flashcards: [
      { front: "BFS vs Dijkstra", back: "BFS mencari jalur dengan sedikit sisi (tanpa bobot); Dijkstra mencari total bobot terkecil (non-negatif)." },
      { front: "Rumus fungsi evaluasi A*", back: "f(n) = g(n) + h(n), di mana g = jarak tempuh aktual, h = estimasi heuristik ke tujuan." },
      { front: "MST (Prim vs Kruskal)", back: "Minimum Spanning Tree menghubungkan semua V simpul memakai V−1 sisi tanpa siklus dan total bobot minimum." },
      { front: "Prinsip Huffman Coding", back: "Frekuensi tinggi mendapat kode bit pendek, frekuensi rendah mendapat kode bit panjang (tanpa kehilangan data)." }
    ],
    quiz: [
      { q: "Pada graf Semarang berbobot jarak km, algoritma yang PALING tepat untuk rute terpendek dari Tembalang (A) ke Lawang Sewu (G) adalah...", opts: ["A. DFS","B. Dijkstra / A*","C. Atbash","D. BFS"], ans: "B", exp: "Dijkstra dan A* memperhitungkan bobot sisi (km) secara akurat, dengan syarat seluruh bobot sisi bernilai non-negatif.", sec: 0, why: ["DFS menelusuri sedalam mungkin tanpa memperhitungkan bobot jarak terpendek.","","Atbash adalah cipher kriptografi klasik, bukan algoritma pencarian rute graf.","BFS mencari jumlah langkah sisi paling sedikit, bukan total jarak km terkecil pada graf berbobot."] },
      { q: "Berapa jumlah sisi dalam sebuah Minimum Spanning Tree (MST) untuk graf terhubung dengan V = 7 simpul?", opts: ["A. 11","B. 5","C. 6","D. 7"], ans: "C", why: ["Sebelas dapat mencakup sisi tambahan graf asal. Pohon merentang harus bebas siklus.","Lima sisi hanya cukup untuk menghubungkan enam simpul dalam satu pohon.","","Tujuh sisi dalam graf terhubung dengan tujuh simpul akan membentuk siklus."], exp: "Setiap pohon dengan V simpul selalu memiliki tepat V − 1 sisi (7 − 1 = 6).", sec: 0 },
      { q: "Pada Huffman Coding, karakter yang paling sering muncul di dalam teks akan memperoleh...", opts: ["A. Kode biner paling pendek","B. Kode biner paling panjang","C. Dihapus permanen","D. Kode acak tetap 8 bit"], ans: "A", exp: "Menempatkan karakter berfrekuensi lebih tinggi dekat akar pohon meminimalkan total bit (berlaku selama frekuensinya unik / tidak seri dengan karakter lain).", sec: 1, why: ["","Kode paling panjang justru diberikan kepada karakter yang paling jarang muncul.","Huffman Coding bersifat lossless sehingga tidak pernah menghapus karakter dari teks.","Kode tetap 8 bit (ASCII) tidak melakukan kompresi berbasis frekuensi."] },
      { q: "Struktur data bantu utama yang dipakai algoritma BFS adalah...", opts: ["A. Dictionary kosong","B. Tuple","C. Queue (FIFO)","D. Stack (LIFO)"], ans: "C", exp: "BFS menjelajah lapis demi lapis menggunakan antrean Queue (First-In First-Out).", sec: 0, why: ["Dictionary hanya dipakai bila butuh peta nilai, bukan antrean pemrosesan lapis BFS.","Tuple bersifat immutable sehingga tidak dapat dipakai mengantrekan simpul dinamis.","","Stack (LIFO) adalah struktur data untuk DFS, bukan BFS."] }
    ],
    essays: [
      {
        case: "Mengapa pada graf Semarang rute A → C → D → G (12,9 km) lebih dipilih Dijkstra dibanding A → B → D → G (14,8 km) walau keduanya sama-sama 3 sisi?",
        points: [
          "Kedua rute sama-sama berjumlah 3 sisi (seri di BFS).",
          "Dijkstra menjumlahkan bobot aktual: A-C(6,1)+C-D(4,7)+D-G(2,1) = 12,9 km, lebih hemat 1,9 km dibanding jalur melalui Banyumanik."
        ]
      }
    ]
  }
];
