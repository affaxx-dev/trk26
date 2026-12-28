window.PORTAL_DATA.modules.algopro = [
  {
    id: "home",
    isOverview: true,
    code: "Peta Algopro",
    lec: "Jobsheet 1–9",
    title: "Peta Konsep Algoritma & Pemrograman Python",
    color: "linear-gradient(135deg, #312e81 0%, #4f46e5 100%)",
    summary: "Jalur belajar lengkap dari berpikir logis & flowchart, dasar sintaks Python, percabangan (Smart Parking UTS), perulangan, list/tuple/set/dict, fungsi modular, file JSON & exception, searching, proyek StegoVault, hingga Bedah Kisi-Kisi UAS (10 butir analitis).",
    keywords: "algoritma python flowchart pseudocode variabel operator float int decimal ieee 754 overflow underflow if elif for while list dict tuple set def return print refaktoring cad geometri diagonal koordinat lambda json try except search stegovault kisi-kisi uas",
    sections: [
      {
        heading: "Peta 9 Modul Fokus, Kisi-Kisi UAS & Python Code Tracer",
        type: "table",
        headers: ["Modul", "Sumber Jobsheet", "Fokus Utama"],
        rows: [
          ["Kisi UAS", "Kisi-Kisi Resmi", "Bedah 10 butir UAS: konsep/Knuth, pseudocode, float vs int, Kode A vs B, CAD vs skrip, refaktoring, geometri & IEEE 754"],
          ["Lab AP", "Tracer Interaktif", "Simulasi baris-per-baris Python (7 preset: Kasir, Parkir, Faktorial, Dict, Scope, StegoVault, Modular & Diagonal UAS)"],
          ["AP 01", "Pengantar & JS 2 · 🎯 UAS", "Algoritma Knuth & pelanggarannya, Top-Down vs Bottom-Up, Pseudocode & Flowchart"],
          ["AP 02", "JS 3–4 · 🎯 UAS", "Anatomi Python, Variabel snake_case, Tipe Data (int vs float), Operator, Presisi IEEE 754 & f-string"],
          ["AP 03", "JS 5 & UTS", "Percabangan if/elif/else, Nested If & Bedah Kasus Smart Parking Polines"],
          ["AP 04", "JS 6", "Perulangan for/range/while, Nested Loop, break/continue & Validasi Login"],
          ["AP 05", "JS 7", "Struktur Data: list, tuple, set, dict & Database Mahasiswa"],
          ["AP 06", "JS 8 · 🎯 UAS", "Fungsi def, DRY, return vs print(), Scope, Refaktoring Modular, CAD vs Skrip, lambda, Rekursi & import"],
          ["AP 07", "JS 9 Bag. 1", "File I/O (with open r/w/a), JSON dump/load & try-except-else-finally"],
          ["AP 08", "JS 9 Bag. 2", "Algoritma Searching: Linear Search O(n) vs Binary Search O(log n)"],
          ["AP 09", "Proyek StegoVault", "Pixel RGB, Bit/Byte, Steganografi LSB, Enkripsi SHA-256 + XOR & Lossless PNG"]
        ],
        detail: "Setiap modul dirancang selaras dengan urutan praktikum Jobsheet 1–9 D4 TRK Polines, dilengkapi halaman khusus Kisi-Kisi UAS untuk persiapan ujian berbasis 10 soal analitis dosen."
      },
      {
        heading: "4 Kebiasaan Programmer Python yang Baik",
        type: "cards",
        items: [
          { title: "🧭 Rancang Sebelum Coding", body: "Pahami input -> proses -> output lewat pseudocode atau flowchart sebelum menulis sintaks." },
          { title: "🧼 Penamaan Jelas", body: "Pakai snake_case deskriptif (nilai_akhir, bukan x1) agar mudah dibaca tim." },
          { title: "🛡️ Validasi Input", body: "Selalu konversi input() dengan tepat dan lindungi program memakai try-except." },
          { title: "♻️ Prinsip DRY", body: "Pecah logika berulang menjadi fungsi def terpisah atau modul yang bisa di-import." }
        ]
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "kisi-uas",
    isBlueprint: true,
    code: "Kisi-Kisi UAS",
    lec: "10 Butir Resmi",
    title: "Bedah Kisi-Kisi & Soal Latihan UAS Algopro",
    color: "linear-gradient(135deg, #1e1b4b 0%, #4f46e5 55%, #0284c7 100%)",
    summary: "Jalur persiapan terarah berbasis 10 soal analitis resmi UAS: perbedaan algoritma/flowchart/kode, pelanggaran karakteristik Knuth, pseudocode validasi, jebakan int() vs float(), studi kasus berantai Kode A vs Kode B, return vs print(), arsitektur CAD vs skrip, refaktoring modular, desain ulang geometri, dan presisi IEEE 754.",
    keywords: "kisi-kisi uas algopro algoritma flowchart pseudocode knuth finiteness definiteness effectiveness float int ValueError truncation kode a kode b return print cad arsitektur refaktoring modular koordinat diagonal pythagoras floating point ieee 754 overflow underflow decimal fraction math isclose",
    sources: [
      { id: "ap-kisi-uas", location: "Butir 1–10", snippet: "10 butir materi dan soal latihan UAS analitis berfokus pada logika algoritmik, tipe data float, modularitas fungsi, keputusan arsitektural, geometri, dan stabilitas numerik." },
      { id: "ap-pengantar", location: "Slide 2–11", snippet: "Konsep dasar algoritma, karakteristik Knuth, dan urutan pemecahan masalah." },
      { id: "ap-js8", location: "Jobsheet 8", snippet: "Fungsi def, prinsip DRY, return vs print(), dan pemrograman modular." }
    ],
    sections: [
      {
        heading: "Peta 10 Butir Kisi-Kisi Resmi UAS",
        type: "blueprint",
        items: [
          { no: 1, title: "Konsep & Batasan Algoritma", focus: "Bedakan algoritma, flowchart, dan kode program (Python), lalu jelaskan mengapa algoritma wajib dipahami sebelum menulis sintaks bahasa tertentu.", tag: "Fondasi", target: "sec-2", targetLabel: "Buka Bahasan ↓", modId: "ap01", modLabel: "Modul AP 01 →" },
          { no: 2, title: "Karakteristik Algoritma yang Baik", focus: "Pilih 3 ciri Knuth (finiteness, definiteness, input/output, effectiveness) beserta contoh pelanggaran konkret yang membuat program gagal.", tag: "Fondasi", target: "sec-2", targetLabel: "Lihat Pelanggaran ↓", modId: "ap01", modLabel: "Modul AP 01 →" },
          { no: 3, title: "Pseudocode Luas & Keliling Persegi Panjang Bervalidasi", focus: "Tulis pseudocode menghitung L = p × l dan K = 2 × (p + l) dengan syarat validasi p > 0 dan l > 0.", tag: "Pseudocode", warn: "Judul pada file dosen tertulis 'Algoritma Menghitung Luas Segitiga', namun isi perintah jelas meminta persegi panjang (L = p × l, K = 2 × (p + l), p > 0 dan l > 0). Ikuti isi soal dan cek konfirmasi dosen saat ujian bila perlu.", target: "essay-3", targetLabel: "Lihat Pseudocode ↓", modId: "ap01", modLabel: "Modul AP 01 →" },
          { no: 4, title: "Analisis Tipe Data & Input (int vs float)", focus: "Bandingkan hasil dan risiko int(input(...)) vs float(input(...)) ketika pengguna memasukkan bilangan desimal seperti 5.5.", tag: "Jebakan Tipe Data", target: "sec-2", targetLabel: "Cek Jebakan 5.5 ↓", modId: "ap02", modLabel: "Modul AP 02 →" },
          { no: 5, title: "Perbandingan Eksekusi Langsung (Kode A) vs Fungsi (Kode B)", focus: "Analisis kelebihan, kekurangan, dan tingkat keterikatan (coupling) antara skrip linear langsung dan fungsi def hitung_luas_persegi_panjang(panjang, lebar).", tag: "Kasus Berantai 5–10", target: "sec-3", targetLabel: "Bedah Kode A vs B ↓", modId: "ap06", modLabel: "Modul AP 06 →" },
          { no: 6, title: "Analisis Nilai Kembalian (return) vs print()", focus: "Jelaskan mengapa fungsi pada Kode B harus memakai return daripada langsung mencetak dengan print() di dalam tubuh fungsi.", tag: "Kasus Berantai 5–10", target: "sec-3", targetLabel: "Bedah return vs print ↓", modId: "ap06", modLabel: "Modul AP 06 →" },
          { no: 7, title: "Pengambilan Keputusan Arsitektural (Skrip Sekali Pakai vs Pustaka CAD)", focus: "Tentukan pendekatan tepat (gaya Kode A vs Kode B) untuk skrip otomatisasi konversi 1 berkas laporan harian dibandingkan pustaka geometri aplikasi CAD.", tag: "Arsitektur · Baru", target: "sec-3", targetLabel: "Buka Analisis CAD ↓" },
          { no: 8, title: "Refaktoring Kode A ke Pendekatan Modular", focus: "Uraikan langkah memisahkan input/validasi, fungsi komputasi murni, tampilan output, serta orkestrasi main() dari Kode A.", tag: "Refaktoring · Baru", target: "sec-3", targetLabel: "Lihat Langkah ↓", modId: "lab-algopro", modLabel: "Coba di Tracer →" },
          { no: 9, title: "Keterbatasan Logika & Geometri (Koordinat & Diagonal)", focus: "Rancang ulang algoritma dan fungsi jika data yang tersedia hanya koordinat titik sudut atau panjang diagonal beserta salah satu sisi.", tag: "Geometri · Baru", target: "sec-4", targetLabel: "Lihat Kode Geometri ↓", modId: "lab-algopro", modLabel: "Trace Diagonal →" },
          { no: 10, title: "Evaluasi Edge Case & Presisi Numerik (IEEE 754)", focus: "Identifikasi risiko galat akurasi, overflow, dan underflow pada bilangan floating-point skala sangat kecil atau sangat besar serta mitigasinya di Python.", tag: "Numerik · Baru", target: "sec-5", targetLabel: "Lihat Mitigasi IEEE 754 ↓", modId: "ap02", modLabel: "Modul AP 02 →" }
        ],
        note: "Butir 5 sampai 10 membentuk satu rangkaian studi kasus yang sama (Kode A vs Kode B persegi panjang). Kuasai alur berantainya sekaligus, lalu uji ingatan lewat 10 soal esai di bagian akhir halaman ini."
      },
      {
        heading: "Fondasi Algoritma, Pelanggaran Knuth & Jebakan int(\"5.5\") (Butir 1–4)",
        type: "table",
        headers: ["Bentuk", "Sifat & Representasi", "Tujuan Utama"],
        rows: [
          ["Algoritma", "Urutan langkah logis konseptual; independen bahasa (language-agnostic)", "Menetapkan strategi penyelesaian masalah yang benar sebelum implementasi"],
          ["Pseudocode", "Notasi tekstual semi-formal (INPUT, IF, WHILE, OUTPUT) tanpa aturan sintaks ketat", "Menjembatani logika algoritma ke kode sambil mudah dibaca manusia"],
          ["Flowchart", "Diagram grafis bersimbol baku (oval, jajar genjang, kotak, belah ketupat)", "Memvisualisasikan alur kontrol, percabangan, dan titik henti secara cepat"],
          ["Kode Program (Python)", "Implementasi formal mengikuti sintaks bahasa tertentu agar dieksekusi komputer", "Menjalankan algoritma pada mesin nyata lengkap dengan tipe data & I/O"]
        ],
        detail: "Algoritma wajib dipahami terlebih dahulu sebelum menulis kode karena logika bersifat universal lintas bahasa (Python, C, Java, Go). Memulai langsung dari sintaks saat logika belum matang memicu bug terselubung, kode berbelit, dan pemborosan waktu saat harus berpindah bahasa atau memperluas fitur.",
        detailTable: {
          title: "Contoh Pelanggaran Karakteristik Algoritma Knuth & Akibatnya",
          headers: ["Karakteristik", "Makna Singkat", "Contoh Pelanggaran", "Akibat pada Program"],
          rows: [
            ["Finiteness (Berhenti)", "Selesai dalam langkah berhingga", "while percobaan < 3: lupa menaikkan percobaan += 1, atau rekursi tanpa base case", "Infinite loop (program hang) atau RecursionError hingga crash"],
            ["Definiteness (Jelas)", "Tiap instruksi tegas tanpa tafsir ganda", "Instruksi 'beri diskon jika belanja cukup banyak' atau syarat batas tumpang tindih", "Hasil berubah-ubah antar pengembang dan nilai batas salah cabang"],
            ["Input", "0 atau lebih masukan terdefinisi dengan domain valid", "Menerima panjang = -5 atau teks 'abc' tanpa validasi p > 0", "Luas bernilai negatif tak masuk akal atau program crash saat konversi"],
            ["Output", "Minimal 1 keluaran nyata sesuai tujuan", "Fungsi menghitung luas = p * l tanpa return dan tanpa cetak hasil", "Pemanggil menerima None sehingga komputasi sia-sia"],
            ["Effectiveness (Efektif)", "Langkah konkret, sederhana, dapat dikerjakan mesin", "Membagi total dengan jumlah_data yang bernilai 0 tanpa pengecekan", "ZeroDivisionError / operasi mustahil dieksekusi secara deterministik"]
          ]
        },
        detailCode: {
          title: "Pseudocode Baku Butir 3 (Luas & Keliling Persegi Panjang Bervalidasi)",
          lang: "PSEUDOCODE",
          code: "ALGORITMA Hitung_Luas_Keliling_Persegi_Panjang\nDEKLARASI\n    p, l, luas, keliling : REAL (bilangan desimal)\n\nDESKRIPSI\n    MULAI\n        INPUT p\n        INPUT l\n        IF (p > 0) AND (l > 0) THEN\n            luas     <- p * l\n            keliling <- 2 * (p + l)\n            OUTPUT \"Luas = \", luas\n            OUTPUT \"Keliling = \", keliling\n        ELSE\n            OUTPUT \"Error: Panjang dan lebar harus lebih besar dari 0!\"\n        ENDIF\n    SELESAI"
        },
        pitfalls: [
          {
            wrong: "Mengira int(input('Panjang: ')) saat user mengetik 5.5 akan membulatkan atau memotong hasilnya menjadi 5.",
            why: "input() mengembalikan string '5.5'. Di Python, int('5.5') TIDAK memotong desimal melainkan langsung CRASH dengan ValueError: invalid literal for int() with base 10: '5.5'! (Berbeda dengan int(5.5) pada objek float yang menghasilkan 5.)",
            fix: "Gunakan float(input(...)) agar bilangan bulat ('5' -> 5.0) maupun desimal ('5.5' -> 5.5) diterima tanpa crash dan tanpa kehilangan presisi (truncation), lalu bungkus dengan try-except ValueError untuk input non-angka."
          }
        ]
      },
      {
        heading: "Kode A vs Kode B, return vs print() & Arsitektur CAD vs Skrip (Butir 5–8)",
        type: "compare",
        items: [
          {
            title: "Butir 5: Eksekusi Langsung (Kode A) vs Fungsi Modular (Kode B)",
            before: "Kode A: input(), rumus panjang * lebar, dan print() terikat jadi satu urutan di top-level. Tidak bisa dipanggil ulang untuk banyak data tanpa salin-tempel dan sulit diuji otomatis.",
            after: "Kode B: logika hitung dibungkus di def hitung_luas_persegi_panjang(panjang, lebar) dengan return. Bisa dipakai ulang berkali-kali, di-import file lain, dan diuji via assert.",
            reason: "Memisahkan proses komputasi dari sumber masukan membuat kode jauh lebih mudah dirawat (DRY) dan dikembangkan."
          },
          {
            title: "Butir 6: print() di dalam fungsi vs return",
            before: "def hitung_luas(p, l): print(p * l) -> hanya mencetak ke layar dan mengembalikan None. Hasil tidak bisa dijumlahkan, disimpan ke JSON, atau dipakai oleh GUI/API.",
            after: "def hitung_luas(p, l): return p * l -> mengembalikan nilai numerik murni ke pemanggil. Pemanggil bebas mencetak, menjumlahkan beberapa bidang, atau menjalankan unit test.",
            reason: "Prinsip Separation of Concerns: fungsi kalkulasi bertanggung jawab menghitung, bukan memutuskan cara menampilkan hasil."
          },
          {
            title: "Butir 7: Keputusan Arsitektural (Skrip Sekali Pakai vs Pustaka CAD)",
            before: "Skrip otomatisasi sekali pakai (konversi 1 berkas laporan harian): pilih pendekatan eksekusi langsung (gaya Kode A). Cepat ditulis, overhead desain minimal (YAGNI), alur pendek mudah dibaca dari atas ke bawah.",
            after: "Pustaka kalkulasi geometri aplikasi CAD: wajib pendekatan fungsi modular & paket/library (gaya Kode B). Dipanggil berulang ribuan kali oleh antarmuka grafis (tanpa input()/print() konsol), harus lulus unit test ketat, dan dirawat tim jangka panjang.",
            reason: "Arsitektur harus proporsional terhadap umur pakai, frekuensi pemakaian ulang, kebutuhan pengujian, dan jumlah kontributor."
          }
        ],
        workedExample: {
          title: "4 Langkah Refaktoring Kode A Menjadi Desain Modular (Butir 8)",
          problem: "Kode A mencampur input(), kalkulasi panjang * lebar, dan print() dalam 4 baris langsung. Bagaimana memecahnya agar bersih, tervalidasi, dan aman di-import?",
          steps: [
            { label: "1. Pisahkan fungsi input & validasi", body: "Buat fungsi baca_dimensi_positif(label) yang menangani input(), konversi float(), try-except ValueError, dan loop hingga nilai > 0." },
            { label: "2. Buat pure function komputasi", body: "Pertahankan hitung_luas_persegi_panjang(panjang, lebar) yang hanya memvalidasi argumen (> 0) lalu mengembalikan return panjang * lebar tanpa I/O." },
            { label: "3. Pisahkan lapisan presentasi output", body: "Buat tampilkan_hasil(panjang, lebar, luas) agar format tampilan (misal 2 desimal atau satuan m²) mudah diubah tanpa menyentuh rumus." },
            { label: "4. Orkestrasi lewat main() + guard", body: "Hubungkan langkah 1 -> 2 -> 3 di dalam fungsi main(), lalu panggil hanya di dalam if __name__ == '__main__': agar fungsi luas tetap bisa di-import modul lain tanpa memicu prompt input()." }
          ],
          answer: "Setiap fungsi kini punya satu tanggung jawab tunggal (Single Responsibility Principle), mudah diuji terpisah, dan bebas efek samping saat di-import."
        },
        detailCode: {
          title: "Implementasi Lengkap Refaktoring Modular Kode A (Butir 8)",
          lang: "PYTHON",
          code: "def baca_dimensi_positif(label):\n    \"\"\"Lapisan Input & Validasi: memastikan input berupa float > 0.\"\"\"\n    while True:\n        try:\n            nilai = float(input(f\"Masukkan {label}: \"))\n            if nilai <= 0:\n                print(f\"Error: {label} harus lebih besar dari 0.\")\n                continue\n            return nilai\n        except ValueError:\n            print(\"Error: masukkan angka yang valid (contoh: 5.5).\")\n\ndef hitung_luas_persegi_panjang(panjang, lebar):\n    \"\"\"Pure Function: fokus komputasi murni agar reusable & testable.\"\"\"\n    if panjang <= 0 or lebar <= 0:\n        raise ValueError(\"Panjang dan lebar harus lebih besar dari 0.\")\n    return panjang * lebar\n\ndef tampilkan_hasil(panjang, lebar, luas):\n    \"\"\"Lapisan Presentasi/Output.\"\"\"\n    print(f\"Luas persegi panjang ({panjang} x {lebar}) = {luas:.2f}\")\n\ndef main():\n    panjang = baca_dimensi_positif(\"panjang\")\n    lebar = baca_dimensi_positif(\"lebar\")\n    luas = hitung_luas_persegi_panjang(panjang, lebar)\n    tampilkan_hasil(panjang, lebar, luas)\n\nif __name__ == \"__main__\":\n    main()"
        }
      },
      {
        heading: "Desain Ulang Geometri: Koordinat Titik Sudut & Diagonal + 1 Sisi (Butir 9)",
        type: "code",
        lang: "PYTHON",
        code: "import math\n\ndef hitung_luas_persegi_panjang(panjang, lebar):\n    if panjang <= 0 or lebar <= 0:\n        raise ValueError(\"Dimensi harus > 0\")\n    return panjang * lebar\n\n# Variasi 1A: 2 titik sudut berseberangan (sejajar sumbu X/Y)\ndef luas_dari_koordinat_sejajar(p1, p2):\n    panjang = abs(p2[0] - p1[0])\n    lebar = abs(p2[1] - p1[1])\n    if panjang == 0 or lebar == 0:\n        raise ValueError(\"Titik kolinear/berimpit, tidak membentuk persegi panjang\")\n    return hitung_luas_persegi_panjang(panjang, lebar)\n\n# Variasi 1B: 4 titik sudut berurutan A->B->C->D (mendukung rotasi/miring)\ndef luas_dari_4_titik(a, b, c, d):\n    ab = (b[0] - a[0], b[1] - a[1])\n    bc = (c[0] - b[0], c[1] - b[1])\n    cd = (d[0] - c[0], d[1] - c[1])\n    da = (a[0] - d[0], a[1] - d[1])\n    dot_abc = ab[0] * bc[0] + ab[1] * bc[1]\n    p, l = math.hypot(*ab), math.hypot(*bc)\n    if not (math.isclose(dot_abc, 0.0, abs_tol=1e-9)\n            and math.isclose(p, math.hypot(*cd), rel_tol=1e-9)\n            and math.isclose(l, math.hypot(*da), rel_tol=1e-9)):\n        raise ValueError(\"Keempat titik tidak membentuk persegi panjang siku-siku\")\n    return hitung_luas_persegi_panjang(p, l)\n\n# Variasi 2: panjang diagonal (d) dan satu sisi (s)\ndef luas_dari_diagonal_dan_sisi(diagonal, sisi):\n    if sisi <= 0 or diagonal <= 0 or diagonal <= sisi:\n        raise ValueError(\"Syarat geometri wajib: diagonal > sisi > 0\")\n    # Faktorisasi (d - s)*(d + s) lebih tahan overflow dibanding d**2 - s**2\n    sisi_lain = math.sqrt((diagonal - sisi) * (diagonal + sisi))\n    return hitung_luas_persegi_panjang(sisi, sisi_lain)",
        detail: "Kunci perancangan modular adalah komposisi fungsi: fungsi geometri baru bertindak sebagai adaptor untuk mengekstrak panjang dan lebar yang valid, lalu tetap memanggil ulang hitung_luas_persegi_panjang(p, l) agar rumus inti tidak diduplikasi (DRY).",
        workedExample: {
          title: "Uji 2 Variasi Input Geometri",
          problem: "Hitung luas untuk (a) koordinat sejajar sumbu (2, 1) dan (8, 5), serta (b) diagonal d = 5 dan sisi s = 3.",
          steps: [
            { label: "Koordinat (2,1) & (8,5)", body: "panjang = |8 - 2| = 6; lebar = |5 - 1| = 4. Keduanya > 0 -> panggil hitung_luas_persegi_panjang(6, 4) = 24." },
            { label: "Validasi Diagonal d=5, s=3", body: "Cek syarat geometri: s = 3 > 0 dan d = 5 > s = 3 (valid; bila d <= s langsung tolak dengan ValueError)." },
            { label: "Hitung Sisi Lain & Luas", body: "sisi_lain = sqrt((5 - 3) * (5 + 3)) = sqrt(16) = 4.0 -> panggil hitung_luas_persegi_panjang(3, 4.0) = 12.0." }
          ],
          answer: "Desain modular tetap utuh: fungsi inti luas tidak berubah, sementara setiap bentuk masukan baru cukup menambah fungsi konversi bervalidasi."
        },
        pitfalls: [
          { wrong: "Langsung menghitung math.sqrt(d**2 - s**2) tanpa memeriksa diagonal > sisi.", why: "Jika d < s, nilai di dalam akar negatif dan memicu ValueError: math domain error; jika d == s, sisi_lain = 0 (bukan persegi panjang). Selain itu d**2 mudah overflow untuk d besar (~1e200).", fix: "Validasi tegas diagonal > sisi > 0 dan gunakan faktorisasi (diagonal - sisi) * (diagonal + sisi) atau scaling sebelum kuadrat." },
          { wrong: "Menganggap rumus abs(x2 - x1) * abs(y2 - y1) berlaku untuk persegi panjang yang diputar (miring).", why: "Rumus selisih sumbu hanya benar untuk axis-aligned rectangle.", fix: "Untuk persegi panjang miring (4 titik), hitung jarak Euclidean antar titik bersebelahan memakai math.hypot() dan verifikasi sudut 90° lewat dot product == 0." }
        ]
      },
      {
        heading: "Edge Case & Presisi Numerik Floating-Point IEEE 754 di Python (Butir 10)",
        type: "table",
        headers: ["Masalah Numerik", "Penyebab (IEEE 754 binary64)", "Contoh di Python", "Mitigasi Tepat"],
        rows: [
          ["Galat Representasi Biner", "Pecahan desimal (0.1, 0.2) tak eksak di basis 2 (53-bit significand, ~15–17 digit)", "0.1 * 0.2 == 0.020000000000000004 (bukan tepat 0.02)", "decimal.Decimal('0.1') * Decimal('0.2'), fractions.Fraction, atau bandingkan pakai math.isclose()"],
          ["Overflow (Skala Sangat Besar)", "Hasil melebihi sys.float_info.max (~1.7977 × 10^308)", "1e200 * 1e200 -> inf (padahal tiap sisi masih valid!)", "decimal.Decimal (eksponen jauh lebih lebar), penskalaan satuan, domain logaritma, atau cek math.isfinite()"],
          ["Underflow (Skala Sangat Kecil)", "Hasil lebih kecil dari batas subnormal (~5 × 10^-324; normal min ~2.225 × 10^-308)", "1e-200 * 1e-200 -> 0.0 (luas meluruh jadi nol palsu!)", "decimal.Decimal, ubah ke satuan lebih kecil (nm/pm), atau hitung di skala logaritma log(p) + log(l)"],
          ["Catastrophic Cancellation", "Pengurangan dua angka besar yang hampir sama menghilangkan digit signifikan", "(1e16 + 1.0) - 1e16 == 0.0; atau d**2 - s**2 saat d ≈ s", "Faktorisasi aljabar (d - s) * (d + s), geser titik asal koordinat, atau pakai presisi tinggi Decimal"]
        ],
        detailCode: {
          title: "Mitigasi Presisi, Overflow & Underflow di Python (Butir 10)",
          lang: "PYTHON",
          code: "import math\nfrom decimal import Decimal, getcontext\nfrom fractions import Fraction\n\n# 1. Presisi desimal eksak & rentang eksponen sangat lebar\ngetcontext().prec = 50\nluas_besar = Decimal(\"1e200\") * Decimal(\"1e200\")      # 1E+400 (tidak jadi inf!)\nluas_kecil = Decimal(\"1e-200\") * Decimal(\"1e-200\")    # 1E-400 (tidak jadi 0.0!)\nluas_eksak = Decimal(\"0.1\") * Decimal(\"0.2\")          # Decimal('0.02')\n\n# 2. Aritmetika rasional eksak (tanpa galat pembulatan)\nluas_rasional = Fraction(\"1/10\") * Fraction(\"2/10\")   # Fraction(1, 50)\n\n# 3. Pengaman float biasa: cek finite/NaN & hindari '=='\ndef hitung_luas_aman(p, l):\n    if not (math.isfinite(p) and math.isfinite(l)) or p <= 0 or l <= 0:\n        raise ValueError(\"Input harus bilangan berhingga > 0\")\n    luas = p * l\n    if not math.isfinite(luas) or luas == 0.0:\n        raise OverflowError(\"Skala keluar jangkauan float; gunakan Decimal/scaling\")\n    return luas\n\n# 4. Domain logaritma untuk skala ekstrem: log10(L) = log10(p) + log10(l)\nlog10_luas = math.log10(1e200) + math.log10(1e200)     # 400.0 -> 10^400\n# 5. Perbandingan float yang aman\nsama = math.isclose(0.1 * 0.2, 0.02, rel_tol=1e-9)"
        },
        workedExample: {
          title: "Mengamankan Perkalian Skala Ekstrem 1e200 dan 1e-200",
          problem: "Pada float Python biasa, 1e200 * 1e200 menghasilkan inf dan 1e-200 * 1e-200 menjadi 0.0. Bagaimana membuktikan dan memitigasinya?",
          steps: [
            { label: "Identifikasi Batas IEEE 754", body: "float 64-bit hanya mencakup eksponen sekitar 10^-308 hingga 10^308. Eksponen hasil perkalian adalah jumlah eksponen (200 + 200 = 400 > 308 -> inf; -200 + -200 = -400 < -324 -> 0.0)." },
            { label: "Deteksi di Runtime", body: "Periksa math.isfinite(luas) untuk menangkap inf/nan dan cek luas == 0.0 saat kedua input > 0 untuk menangkap underflow diam-diam." },
            { label: "Terapkan Mitigasi Sesuai Kasus", body: "Gunakan Decimal('1e200') * Decimal('1e200') -> Decimal('1E+400') untuk akurasi & skala besar/kecil, atau normalisasi satuan (misal meter ke nanometer) / komputasi logaritma untuk simulasi ilmiah cepat." }
          ],
          answer: "Kombinasi deteksi (isfinite/underflow guard) + tipe presisi tinggi (Decimal/Fraction) atau penskalaan satuan menjaga kalkulasi ilmiah tetap akurat."
        }
      }
    ],
    flashcards: [
      { front: "Beda Algoritma, Flowchart, dan Kode Python (Butir 1)", back: "Algoritma = langkah logis abstrak (bebas bahasa); Flowchart = representasi visual bersimbol baku; Kode Python = implementasi sintaks formal yang dieksekusi mesin." },
      { front: "Mengapa pahami algoritma sebelum coding? (Butir 1)", back: "Karena logika bersifat language-agnostic: memastikan solusi benar, efisien, mudah diuji, dan dapat diterjemahkan ke bahasa apa pun tanpa terjebak bug sintaks." },
      { front: "Contoh pelanggaran Finiteness & Definiteness (Butir 2)", back: "Pelanggaran Finiteness: while tanpa update kondisi -> infinite loop (hang). Pelanggaran Definiteness: instruksi ambigu seperti batas '> 70' vs '>= 70' -> hasil tak konsisten." },
      { front: "Catatan khusus Butir 3 Kisi-Kisi UAS", back: "Judul file dosen tertulis 'Luas Segitiga', namun isi perintah meminta pseudocode luas (L=p×l) & keliling (K=2×(p+l)) persegi panjang dengan validasi p > 0 dan l > 0." },
      { front: "Apa yang terjadi saat int(input()) diberi '5.5'? (Butir 4)", back: "Bukan dibulatkan jadi 5, melainkan langsung CRASH ValueError karena input() menghasilkan string '5.5' yang tidak valid untuk int(). Pakai float(input())." },
      { front: "Keunggulan Kode B (Fungsi) dibanding Kode A (Langsung) (Butir 5)", back: "Kode B reusable (bisa dipanggil berkali-kali), testable (mudah di-assert), modular (bisa di-import), dan memisahkan komputasi dari input()/print()." },
      { front: "Mengapa return lebih tepat dari print() di fungsi? (Butir 6)", back: "return mengirim nilai hasil agar bisa diolah lanjut, disimpan, atau diuji (Separation of Concerns); print() hanya mencetak teks ke konsol lalu mengembalikan None." },
      { front: "Skrip sekali pakai vs Pustaka CAD: pilih mana? (Butir 7)", back: "Skrip konversi 1 berkas sekali pakai -> eksekusi langsung (Kode A, cepat & rendah overhead). Pustaka geometri CAD -> fungsi modular/library (Kode B, reusable, bebas I/O konsol, maintainable)." },
      { front: "Syarat wajib fungsi luas dari diagonal (d) & sisi (s) (Butir 9)", back: "Wajib validasi s > 0, d > 0, dan d > s. Hitung sisi_lain = sqrt((d - s)*(d + s)) agar tahan overflow, lalu panggil ulang hitung_luas_persegi_panjang(s, sisi_lain)." },
      { front: "Mitigasi galat presisi, overflow & underflow float Python (Butir 10)", back: "Pakai decimal.Decimal (presisi & eksponen lebar), fractions.Fraction (rasional eksak), penskalaan satuan/logaritma, math.isclose() untuk perbandingan, dan math.isfinite() untuk cek inf/nan." }
    ],
    quiz: [],
    essayHeading: "10 Soal Latihan Resmi Kisi-Kisi UAS & Kerangka Jawaban",
    essays: [
      {
        badge: "Butir 1",
        title: "Konsep & Batasan Algoritma",
        case: "Jelaskan perbedaan antara algoritma, flowchart, dan kode program (misalnya Python). Mengapa sebuah algoritma perlu dipahami terlebih dahulu sebelum menuliskannya ke dalam bahasa pemrograman tertentu?",
        points: [
          "Algoritma: rancangan urutan langkah logis dan sistematis untuk menyelesaikan masalah; bersifat konseptual dan tidak terikat bahasa pemrograman (language-agnostic).",
          "Flowchart: representasi visual dari algoritma memakai simbol standar (oval Terminator, jajar genjang Input/Output, persegi panjang Process, belah ketupat Decision) untuk memetakan alur kontrol.",
          "Kode program (Python): implementasi konkret algoritma ke dalam aturan sintaks bahasa pemrograman agar bisa dijalankan komputer.",
          "Alasan memahami algoritma lebih dulu: (1) memastikan kebenaran logika dan kasus batas sebelum terjebak error sintaks, (2) memudahkan evaluasi efisiensi dan keterbacaan, serta (3) logika yang sama dapat diterjemahkan ulang ke bahasa lain (C, Java, Python) kapan saja."
        ]
      },
      {
        badge: "Butir 2",
        title: "Karakteristik Algoritma yang Baik",
        case: "Pilih tiga karakteristik algoritma yang baik (seperti finiteness, definiteness, input/output, atau effectiveness), lalu jelaskan masing-masing beserta contoh pelanggaran yang dapat menyebabkan program gagal atau berjalan tidak sesuai harapan!",
        points: [
          "Finiteness (Berhenti): algoritma harus selesai dalam jumlah langkah terbatas. Pelanggaran: loop while n > 0 tanpa pengurangan n atau fungsi rekursif tanpa base case -> program terjebak infinite loop (hang) atau RecursionError.",
          "Definiteness (Jelas / tidak ambigu): tiap instruksi harus tegas dan hanya punya satu makna. Pelanggaran: syarat kelulusan ambigu 'nilai cukup baik' atau batas tumpang tindih (> 70 vs >= 70) -> output berbeda-beda dan nilai batas salah klasifikasi.",
          "Input/Output: menerima 0 atau lebih masukan valid dan menghasilkan minimal 1 keluaran nyata. Pelanggaran: tidak memvalidasi input dimensi <= 0 (menghasilkan luas negatif) atau fungsi tidak punya return/output sehingga hasil hilang (None).",
          "Effectiveness (Efektif — alternatif pilihan ke-4): tiap langkah cukup sederhana untuk dikerjakan secara nyata. Pelanggaran: operasi pembagian dengan nol (total / 0) yang mustahil dieksekusi -> ZeroDivisionError."
        ]
      },
      {
        badge: "Butir 3",
        title: "Algoritma Menghitung Luas & Keliling Persegi Panjang",
        case: "Buatlah algoritma sederhana dalam bentuk pseudocode untuk menghitung luas (L = p × l) dan keliling (K = 2 × (p + l)) persegi panjang dengan validasi bahwa nilai panjang (p) dan lebar (l) harus lebih besar dari nol (p > 0 dan l > 0)!",
        note: "Judul di dokumen dosen tertulis 'Algoritma Menghitung Luas Segitiga', namun isi perintah jelas meminta luas (L = p × l) dan keliling (K = 2 × (p + l)) persegi panjang dengan validasi p > 0 dan l > 0. Jawab sesuai isi perintah (persegi panjang), dan ingat rumus segitiga L = 0.5 × alas × tinggi hanya sebagai cadangan bila diralat saat ujian.",
        points: [
          "Deklarasikan variabel numerik desimal (REAL/float): p, l, luas, keliling.",
          "Baca masukan nilai p dan l dari pengguna.",
          "Lakukan validasi percabangan: IF (p > 0) AND (l > 0) THEN hitung luas <- p * l dan keliling <- 2 * (p + l), lalu tampilkan keduanya.",
          "Pada cabang ELSE (jika p <= 0 atau l <= 0), tampilkan pesan kesalahan yang jelas tanpa menjalankan perhitungan agar tidak menghasilkan luas/keliling non-positif."
        ],
        codeLang: "PSEUDOCODE",
        code: "ALGORITMA Hitung_Persegi_Panjang\nDEKLARASI\n    p, l, luas, keliling : REAL\nDESKRIPSI\n    MULAI\n        INPUT p\n        INPUT l\n        IF (p > 0) AND (l > 0) THEN\n            luas     <- p * l\n            keliling <- 2 * (p + l)\n            OUTPUT \"Luas persegi panjang = \", luas\n            OUTPUT \"Keliling persegi panjang = \", keliling\n        ELSE\n            OUTPUT \"Error: panjang (p) dan lebar (l) harus > 0!\"\n        ENDIF\n    SELESAI"
      },
      {
        badge: "Butir 4",
        title: "Analisis Tipe Data & Input (int vs float)",
        case: "Dalam program perhitungan luas persegi panjang, pengguna diminta memasukkan nilai panjang dan lebar. Jelaskan perbedaan hasil dan risiko apabila menggunakan konversi tipe data int(input(...)) dibandingkan float(input(...)), terutama jika input yang diberikan berupa bilangan desimal seperti 5.5!",
        points: [
          "Fungsi input() di Python selalu mengembalikan tipe string (str), sehingga input 5.5 masuk sebagai teks '5.5'.",
          "Risiko int(input(...)): memanggil int('5.5') TIDAK membulatkan atau memotong ke 5, melainkan langsung melempar runtime error ValueError: invalid literal for int() with base 10: '5.5' sehingga program berhenti (crash).",
          "Risiko tambahan jika dipaksa int(float('5.5')): terjadi pemotongan desimal (truncation) dari 5.5 menjadi 5, sehingga luas 5.5 × 4 = 22.0 meleset menjadi 5 × 4 = 20 (galat akurasi nyata).",
          "Keunggulan float(input(...)): menerima baik input bilangan bulat ('5' -> 5.0) maupun desimal ('5.5' -> 5.5) tanpa crash dan mempertahankan pecahan desimal; tetap perlu dibungkus try-except ValueError untuk input non-angka."
        ]
      },
      {
        badge: "Butir 5",
        title: "Perbandingan Eksekusi Langsung (Kode A) vs Fungsi (Kode B)",
        case: "Bandingkan Kode A (skrip eksekusi langsung dengan input(), perhitungan, dan print() di top-level) dengan Kode B (fungsi def hitung_luas_persegi_panjang(panjang, lebar) yang mengembalikan panjang * lebar).",
        points: [
          "Kode A (Eksekusi Langsung / Top-Level Script): sederhana dan langsung interaktif untuk satu kali pakai, tetapi input, proses, dan output saling terikat (tightly coupled). Untuk menghitung banyak persegi panjang harus mengulang kode, dan sulit diuji otomatis.",
          "Kode B (Pendekatan Fungsi Modular): menerapkan prinsip DRY (reusable), memisahkan logika perhitungan dari sumber input (bisa dari user, file JSON, database, atau GUI), mudah diuji lewat unit test (assert hitung_luas_persegi_panjang(10, 5) == 50), serta mudah di-import ke modul lain.",
          "Kelemahan kecil Kode B pada soal: argumen (10, 5) masih ditulis statis (hard-coded), tetapi mudah digabung dengan fungsi input pengguna lewat refaktoring (lihat Butir 8)."
        ],
        codeLang: "PYTHON",
        code: "# Kode A (langsung, terikat I/O)\npanjang = float(input(\"Masukkan panjang: \"))\nlebar = float(input(\"Masukkan lebar: \"))\nluas = panjang * lebar\nprint(f\"Luas persegi panjang adalah: {luas}\")\n\n# Kode B (fungsi modular, reusable & testable)\ndef hitung_luas_persegi_panjang(panjang, lebar):\n    return panjang * lebar\nhasil = hitung_luas_persegi_panjang(10, 5)\nprint(f\"Luas persegi panjang: {hasil}\")"
      },
      {
        badge: "Butir 6",
        title: "Analisis Nilai Kembalian (return) vs print()",
        case: "Mengapa pada fungsi hitung_luas_persegi_panjang(panjang, lebar) di Kode B lebih tepat menggunakan return dibandingkan langsung mencetak hasil dengan print() di dalam fungsi?",
        points: [
          "Nilai dapat diolah ulang (komposabilitas): dengan return, hasil luas bisa disimpan ke variabel, dijumlahkan untuk beberapa ruangan, dikalikan harga material, atau dikirim ke file/database/API.",
          "print() mengembalikan None: jika fungsi hanya memanggil print(), ekspresi seperti total = hitung_luas(10, 5) + hitung_luas(4, 3) akan gagal dengan TypeError (NoneType + NoneType).",
          "Pemisahan tanggung jawab (Separation of Concerns): fungsi komputasi hanya menghitung; pemanggil yang menentukan apakah hasil akan ditampilkan di terminal, GUI desktop, halaman web, atau log.",
          "Mudah diuji otomatis (testability): unit test cukup menulis assert hitung_luas_persegi_panjang(10, 5) == 50 tanpa harus menangkap aliran teks konsol (stdout)."
        ]
      },
      {
        badge: "Butir 7",
        title: "Pengambilan Keputusan Arsitektural (Skrip Sekali Pakai vs Pustaka CAD)",
        case: "Seorang pengembang membuat skrip otomatisasi sekali pakai untuk mengonversi satu berkas laporan harian, sementara tim lain membangun pustaka kalkulasi geometri untuk aplikasi CAD (Computer Aided Design). Pendekatan mana yang dipilih untuk masing-masing kasus dan apa alasannya?",
        points: [
          "Kasus 1 — Skrip otomatisasi sekali pakai (1 berkas laporan harian): pilih pendekatan eksekusi langsung / skrip linear (gaya Kode A). Alasannya: waktu pengembangan cepat, overhead abstraksi minimal (prinsip YAGNI), alur pendek langsung terbaca dari atas ke bawah, dan tidak ada kebutuhan reuse jangka panjang.",
          "Kasus 2 — Pustaka kalkulasi geometri aplikasi CAD: wajib pilih pendekatan fungsi modular / library (gaya Kode B). Alasannya: (1) fungsi dipanggil berulang di berbagai komponen CAD (reusability), (2) harus murni berbasis return tanpa input()/print() konsol karena dipakai oleh antarmuka grafis, (3) wajib mudah diuji lewat automated unit testing untuk menjamin akurasi teknik, dan (4) memudahkan kolaborasi serta pemeliharaan oleh tim."
        ]
      },
      {
        badge: "Butir 8",
        title: "Refaktoring Kode A ke Pendekatan Modular",
        case: "Uraikan langkah-langkah mengubah Kode A menjadi desain modular untuk menghitung luas persegi panjang yang menggabungkan input pengguna dan pemanggilan fungsi seperti pada Kode B, termasuk bagian mana yang sebaiknya dipisahkan ke fungsi terpisah!",
        points: [
          "Langkah 1 — Pisahkan lapisan Input & Validasi: buat fungsi khusus (mis. baca_dimensi_positif(label)) yang menangani input(), konversi float(), try-except ValueError, dan validasi nilai > 0.",
          "Langkah 2 — Ekstrak fungsi komputasi murni: pindahkan rumus ke hitung_luas_persegi_panjang(panjang, lebar) dengan return panjang * lebar (dan validasi argumen > 0) tanpa I/O.",
          "Langkah 3 — Pisahkan lapisan Output/Presentasi: buat tampilkan_hasil(panjang, lebar, luas) agar format cetak mudah diubah tanpa mengganggu logika hitung.",
          "Langkah 4 — Buat orkestrator main() + guard if __name__ == '__main__': untuk menggabungkan input -> proses -> output saat dijalankan langsung, sekaligus aman di-import oleh file lain tanpa memicu prompt input()."
        ],
        codeLang: "PYTHON",
        code: "def baca_dimensi_positif(label):\n    while True:\n        try:\n            v = float(input(f\"Masukkan {label}: \"))\n            if v > 0:\n                return v\n            print(f\"{label} harus > 0.\")\n        except ValueError:\n            print(\"Input harus berupa angka.\")\n\ndef hitung_luas_persegi_panjang(panjang, lebar):\n    if panjang <= 0 or lebar <= 0:\n        raise ValueError(\"Panjang dan lebar harus > 0\")\n    return panjang * lebar\n\ndef tampilkan_hasil(luas):\n    print(f\"Luas persegi panjang adalah: {luas}\")\n\ndef main():\n    p = baca_dimensi_positif(\"panjang\")\n    l = baca_dimensi_positif(\"lebar\")\n    tampilkan_hasil(hitung_luas_persegi_panjang(p, l))\n\nif __name__ == \"__main__\":\n    main()"
      },
      {
        badge: "Butir 9",
        title: "Keterbatasan Logika & Geometri (Koordinat & Diagonal)",
        case: "Rumus panjang × lebar pada kedua kode di soal 5 mengasumsikan nilai panjang dan lebar sudah diketahui. Jelaskan bagaimana Anda merancang ulang algoritma dan fungsi jika data yang tersedia hanya koordinat titik sudut persegi panjang atau panjang diagonal beserta salah satu sisinya!",
        points: [
          "Prinsip desain: pertahankan hitung_luas_persegi_panjang(p, l) sebagai fungsi inti, lalu buat fungsi adaptor terpisah untuk menurunkan p dan l dari bentuk input geometri baru (komposisi fungsi / DRY).",
          "Kasus A — Koordinat titik sudut sejajar sumbu (2 titik berseberangan (x1, y1) dan (x2, y2)): hitung p = abs(x2 - x1) dan l = abs(y2 - y1), validasi p > 0 dan l > 0 (tidak kolinear/berimpit), lalu panggil fungsi luas.",
          "Kasus A (lanjutan) — Persegi panjang miring (4 titik berurutan A, B, C, D): hitung panjang dua sisi bersebelahan memakai jarak Euclidean math.hypot(dx, dy), lalu validasi syarat geometri: sudut siku-siku (dot product AB·BC == 0 dengan math.isclose) dan sisi berhadapan sama panjang.",
          "Kasus B — Diagonal (d) dan satu sisi (s): validasi syarat wajib s > 0, d > 0, dan d > s (jika d <= s tolak dengan ValueError), hitung sisi_lain = math.sqrt((d - s) * (d + s)) (Pythagoras versi tahan overflow), lalu panggil hitung_luas_persegi_panjang(s, sisi_lain)."
        ],
        codeLang: "PYTHON",
        code: "import math\n\ndef luas_dari_koordinat(p1, p2):\n    p, l = abs(p2[0] - p1[0]), abs(p2[1] - p1[1])\n    if p == 0 or l == 0:\n        raise ValueError(\"Koordinat tidak membentuk persegi panjang\")\n    return hitung_luas_persegi_panjang(p, l)\n\ndef luas_dari_diagonal(d, s):\n    if s <= 0 or d <= s:\n        raise ValueError(\"Syarat geometri: diagonal harus > sisi > 0\")\n    sisi_lain = math.sqrt((d - s) * (d + s))\n    return hitung_luas_persegi_panjang(s, sisi_lain)"
      },
      {
        badge: "Butir 10",
        title: "Evaluasi Edge Case & Presisi Numerik (Floating-Point)",
        case: "Dalam komputasi ilmiah menggunakan bilangan floating-point, jelaskan potensi masalah akurasi atau overflow saat menghitung luas persegi panjang berskala sangat kecil atau sangat besar, serta strategi mitigasi yang dapat diterapkan di Python.",
        points: [
          "Galat representasi biner (IEEE 754 binary64, 53-bit significand / ~15–17 digit): angka desimal sederhana tidak eksak di biner (mis. 0.1 * 0.2 == 0.020000000000000004), sehingga perbandingan == sering salah.",
          "Overflow pada skala sangat besar: batas sys.float_info.max ≈ 1.7977e+308. Perkalian 1e200 * 1e200 langsung menjadi inf meski masing-masing sisi masih valid; pada Pythagoras d**2 juga rawan overflow perantara.",
          "Underflow pada skala sangat kecil: batas normal sys.float_info.min ≈ 2.225e-308 (subnormal ~5e-324). Perkalian 1e-200 * 1e-200 meluruh menjadi 0.0 (nol palsu).",
          "Catastrophic cancellation: pengurangan dua float besar yang nyaris sama (mis. koordinat besar berdekatan atau d**2 - s**2 saat d ≈ s) menghilangkan digit presisi.",
          "Strategi mitigasi di Python: (1) pakai modul decimal.Decimal (presisi & eksponen lebar) atau fractions.Fraction (rasional eksak), (2) penskalaan/normalisasi satuan atau komputasi dalam domain logaritma (log(L) = log(p) + log(l)), (3) cek math.isfinite() & underflow guard, (4) pakai math.isclose() alih-alih ==, serta (5) faktorisasi (d - s)*(d + s) atau math.hypot()."
        ],
        codeLang: "PYTHON",
        code: "import math\nfrom decimal import Decimal, getcontext\n\ngetcontext().prec = 50\nprint(Decimal(\"1e200\") * Decimal(\"1e200\"))    # 1E+400 (bebas overflow)\nprint(Decimal(\"1e-200\") * Decimal(\"1e-200\"))  # 1E-400 (bebas underflow)\nprint(Decimal(\"0.1\") * Decimal(\"0.2\"))        # 0.02 (presisi desimal eksak)\nprint(math.isclose(0.1 * 0.2, 0.02))          # True (perbandingan float aman)"
      }
    ]
  },
  {
    id: "lab-algopro",
    isLab: true,
    code: "Lab AP",
    lec: "Praktik Interaktif",
    title: "Python Step-by-Step Code Tracer",
    color: "linear-gradient(135deg, #4338ca 0%, #6366f1 100%)",
    summary: "Amati eksekusi Python baris demi baris (Next / Prev / Auto-Play): kotak variabel memori otomatis menyorot nilai dan tipe data yang berubah serta mencetak output ke konsol secara bertahap.",
    keywords: "lab python tracer visual eksekusi variabel kasir parkir faktorial dict scope stegovault modular diagonal uas",
    sections: [
      {
        heading: "Simulator Trace Kode Python (7 Preset Kuliah & Kisi-Kisi UAS)",
        type: "lab",
        labId: "algopro-tracer",
        detail: "Pilih salah satu preset Jobsheet 4–8, UTS Smart Parking, StegoVault LSB + XOR, atau preset Modular & Diagonal (Kisi-Kisi UAS). Klik Next/Auto-Play atau langsung klik nomor baris untuk melihat perubahan isi memori."
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "ap01",
    code: "AP 01",
    lec: "Pengantar & JS 2",
    uasFocus: "Butir 1–3 (Konsep, Knuth & Pseudocode)",
    title: "Pengantar Algoritma, Pemrograman Terstruktur & Flowchart",
    color: "linear-gradient(135deg, #3730a3 0%, #4f46e5 100%)",
    summary: "Asal kata algoritma (Al-Khwarizmi), 5 ciri algoritma menurut Knuth & contoh pelanggarannya, perbedaan algoritma/pseudocode/flowchart/kode, pendekatan Top-Down vs Bottom-Up, dan simbol baku flowchart.",
    keywords: "algoritma knuth al-khwarizmi top-down bottom-up sequential selection looping flowchart pseudocode finiteness definiteness effectiveness",
    sources: [
      { id: "ap-pengantar", location: "Slide 2–11", snippet: "Tahapan penyelesaian masalah: logika -> algoritma -> coding -> testing -> evaluasi. Ciri algoritma Knuth: berhenti, jelas, input, output, efektif." },
      { id: "ap-js2", location: "Jobsheet II", snippet: "Representasi alur logika program menggunakan simbol standar Flowchart." },
      { id: "ap-kisi-uas", location: "Butir 1–3", snippet: "Perbedaan algoritma/flowchart/kode Python, contoh pelanggaran 3 ciri algoritma Knuth, dan pseudocode luas/keliling persegi panjang bervalidasi p > 0 & l > 0." }
    ],
    sections: [
      {
        workedExample: {"title":"Uji batas kelulusan","problem":"Nilai minimal 70. Bagaimana membuktikan alur keputusan tidak melewatkan nilai batas?","steps":["Baca satu nilai lalu bandingkan dengan 70 menggunakan ≥.","Telusuri 69, 70, dan 71. Hasilnya harus gagal, lulus, lulus.","Pastikan kedua cabang menampilkan hasil dan mencapai titik selesai.","Jika operatornya >, nilai 70 akan masuk cabang mana?"]},
        heading: "5 Ciri Algoritma Menurut Donald Knuth",
        type: "chips",
        chips: [
          ["Finiteness (Berhenti)", "harus selesai dalam jumlah langkah terbatas"],
          ["Definiteness (Jelas)", "setiap instruksi tegas & tidak bermakna ganda"],
          ["Input", "memiliki nol atau lebih masukan awal"],
          ["Output", "menghasilkan minimal satu keluaran nyata"],
          ["Effectiveness (Efektif)", "setiap langkah cukup sederhana untuk dikerjakan"]
        ],
        detail: "Kata algoritma berasal dari nama matematikawan Persia Muhammad ibn Musa Al-Khwarizmi (780 M). Algoritma bersifat independen terhadap bahasa pemrograman (language-agnostic): memahami logika lebih dulu sebelum menulis kode mencegah bug rancangan dan memudahkan penerjemahan ke bahasa apa pun.",
        analogy: { title: "Resep Masak yang Terukur", body: "'Rebus air hingga mendidih 100°C selama 5 menit' bersifat definit dan efektif; 'masak secukupnya sampai pas' bukan algoritma yang baik karena ambigu." },
        detailTable: {
          title: "Algoritma vs Pseudocode vs Flowchart vs Kode Python (Kisi-Kisi UAS Butir 1)",
          headers: ["Bentuk", "Ciri Utama", "Kapan Dipakai"],
          rows: [
            ["Algoritma", "Langkah logis konseptual, bebas bahasa", "Merumuskan strategi solusi sebelum memilih bahasa"],
            ["Pseudocode", "Teks semi-formal (INPUT/IF/OUTPUT)", "Menulis struktur kontrol & validasi secara ringkas"],
            ["Flowchart", "Diagram grafis bersimbol standar", "Memvisualisasikan alur percabangan & perulangan"],
            ["Kode Python", "Sintaks formal dieksekusi komputer", "Implementasi nyata, uji otomatis, dan produksi"]
          ]
        },
        pitfalls: [
          { wrong: "Menulis loop while tanpa perubahan kondisi (melanggar Finiteness) atau batas ambigu seperti 'nilai cukup tinggi' (melanggar Definiteness).", why: "Pelanggaran Finiteness memicu infinite loop/hang, sedangkan instruksi ambigu membuat program menghasilkan keputusan tak konsisten.", fix: "Pastikan setiap loop punya kondisi henti yang tercapai dan setiap aturan memiliki ambang tegas (mis. p > 0 AND l > 0)." }
        ]
      },
      {
        heading: "3 Struktur Kontrol & Simbol Flowchart",
        type: "table",
        headers: ["Simbol / Struktur", "Bentuk / Alur", "Fungsi"],
        rows: [
          ["Terminator", "Oval / Kapsul", "Menandai Mulai (Start) dan Selesai (End)"],
          ["Input / Output", "Jajar genjang", "Membaca data masukan atau menampilkan hasil"],
          ["Process", "Persegi panjang", "Operasi hitung atau assignment variabel"],
          ["Decision", "Belah ketupat", "Percabangan kondisi (Ya / Tidak)"],
          ["Sequential / Selection / Loop", "Urut / Pilih / Ulang", "3 blok pembangun semua program terstruktur (hindari GOTO)"]
        ],
        detailPoints: [
          "Top-Down: pecah masalah besar menjadi modul-modul kecil hingga detail solusi (cocok untuk proyek terstruktur).",
          "Bottom-Up: menggabungkan prosedur kecil yang sudah ada lebih dulu (lebih sulit distandardisasi bila tanpa rancangan global)."
        ],
        pitfalls: [
          { wrong: "Menaruh rumus perhitungan di dalam simbol jajar genjang.", why: "Jajar genjang khusus Input/Output.", fix: "Taruh operasi perhitungan di dalam kotak persegi panjang (Process)." }
        ]
      }
    ],
    flashcards: [
      { front: "5 Ciri Algoritma Knuth", back: "Berhenti (finite), jelas (definite), punya input, punya output, dan efektif." },
      { front: "Belajar Memprogram vs Bahasa", back: "Memprogram = logika & strategi pemecahan masalah; Bahasa = aturan sintaks & instruksi spesifik." },
      { front: "3 Struktur Pemrograman Terstruktur", back: "Sequential (berurutan), Selection (percabangan), dan Repetition/Loop (perulangan)." },
      { front: "Simbol Decision di Flowchart", back: "Belah ketupat (diamond), memiliki minimal dua cabang keluar (True/False atau Ya/Tidak)." }
    ],
    quiz: [
      { uas: true, q: "Manakah yang BUKAN termasuk ciri algoritma menurut Donald Knuth?", opts: ["A. Berhenti (finite)","B. Tidak pernah berhenti","C. Jelas/tidak ambigu (definite)","D. Menghasilkan output"], ans: "B", exp: "Algoritma wajib berhenti setelah sejumlah langkah terbatas.", sec: 0, why: ["Finiteness (berhenti setelah langkah terbatas) justru merupakan syarat wajib algoritma Knuth.","","Definiteness (setiap langkah jelas tanpa tafsir ganda) adalah salah satu ciri inti Knuth.","Algoritma wajib menghasilkan minimal satu output dari prosesnya."] },
      { uas: true, q: "Simbol flowchart berbentuk belah ketupat digunakan untuk menyatakan...", opts: ["A. Input data","B. Proses hitung","C. Keputusan","D. Mulai/Selesai"], ans: "C", exp: "Diamond (belah ketupat) merepresentasikan selection/decision.", sec: 1, why: ["Input/output data digambarkan dengan simbol jajar genjang, bukan belah ketupat.","Proses perhitungan atau penugasan digambarkan dengan persegi panjang.","","Mulai dan selesai (terminator) digambarkan dengan bentuk oval/kapsul."] },
      { uas: true, q: "Pendekatan memecah masalah besar yang kompleks menjadi bagian-bagian kecil yang teratur disebut...", opts: ["A. GOTO","B. Brute-Force","C. Random","D. Top-Down"], ans: "D", why: ["GOTO memindahkan alur eksekusi, bukan membentuk hierarki submasalah.","Brute force mencoba kandidat solusi. Soal membahas pembagian pekerjaan.","Pemilihan acak tidak memberi struktur penyelesaian bertingkat.",""], exp: "Top-Down mengurai masalah dari gambaran besar menuju sub-masalah kecil.", sec: 0 },
      { uas: true, q: "Urutan tahapan penyelesaian masalah yang benar adalah...", opts: ["A. Coding -> Logika -> Algoritma -> Evaluasi -> Testing","B. Testing -> Coding -> Evaluasi -> Algoritma -> Logika","C. Logika -> Algoritma -> Coding -> Testing -> Evaluasi","D. Evaluasi -> Algoritma -> Coding -> Testing -> Logika"], ans: "C", exp: "Rancangan logika dan algoritma dibuat terlebih dahulu sebelum menulis kode.", sec: 0, why: ["Langsung menulis kode sebelum menyusun logika dan algoritma rawan menghasilkan kesalahan rancangan.","Testing hanya bisa dilakukan setelah kode ditulis, bukan sebelum coding.","","Evaluasi dilakukan setelah pengujian hasil program, bukan sebagai tahap pertama."] }
    ],
    essays: [
      {
        case: "Susun algoritma singkat (dan simbol flowchart yang dipakai) untuk menentukan apakah seorang mahasiswa lulus mata kuliah (nilai >= 75).",
        points: [
          "Terminator (Mulai) -> Input/Output (Baca nilai).",
          "Decision (Apakah nilai >= 75?): cabang Ya menuju Output 'Lulus', cabang Tidak menuju Output 'Tidak Lulus'.",
          "Terminator (Selesai). Pastikan kedua cabang berhenti pada titik akhir yang sama."
        ]
      }
    ]
  },
  {
    id: "ap02",
    code: "AP 02",
    lec: "JS 3–4",
    uasFocus: "Butir 4 & 10 (int vs float & IEEE 754)",
    title: "Dasar Python: Variabel, Tipe Data, Operator & I/O",
    color: "linear-gradient(135deg, #4338ca 0%, #0284c7 100%)",
    summary: "Anatomi kode Python (komentar, indentasi), tipe data dasar int/float/str/bool, jebakan int(input()) vs float(input()) untuk desimal 5.5, batas presisi IEEE 754, operator aritmetika, dan format f-string.",
    keywords: "python variabel snake_case int float str bool operator floor division modulo pangkat input casting f-string ValueError ieee 754 decimal overflow underflow",
    sources: [
      { id: "ap-js4", location: "Dasar Teori & Percobaan 1", snippet: "input() selalu mengembalikan str; wajib casting int()/float() sebelum aritmetika. Operator: +, -, *, /, //, %, **." },
      { id: "ap-buku", location: "Bab Dasar Python", snippet: "Indentasi menentukan blok kode di Python dan konvensi nama variabel memakai snake_case." },
      { id: "ap-kisi-uas", location: "Butir 4 & 10", snippet: "Risiko int(input()) vs float(input()) saat input desimal 5.5, serta presisi, overflow, dan underflow floating-point IEEE 754." }
    ],
    sections: [
      {
        heading: "Tipe Data & Operator Penting Python",
        type: "table",
        headers: ["Elemen", "Contoh", "Hasil / Catatan"],
        rows: [
          ["int / float", "80 / 82.5", "Bilangan bulat / desimal IEEE 754 (~15–17 digit, maks ~1.8e308)"],
          ["str / bool", "\"Polines\" / True", "Teks / kebenaran logika (huruf kapital awal)"],
          ["/ vs //", "7 / 2 = 3.5 | 7 // 2 = 3", "/ selalu float; // floor division (bulat bawah)"],
          ["% (modulo) & **", "7 % 2 = 1 | 2 ** 3 = 8", "Sisa bagi & perpangkatan"],
          ["Relasional", "==, !=, >, <, >=, <=", "Menghasilkan nilai bool (True/False)"],
          ["Logika", "and, or, not", "Menggabungkan beberapa kondisi boolean"]
        ],
        pitfalls: [
          { wrong: "Menulis a = input('Angka: '); print(a + 5).", why: "input() SELALU menghasilkan str; menjumlahkan str + int memicu TypeError!", fix: "Lakukan type casting: a = int(input('Angka: ')) atau float(input('Angka: '))." },
          { wrong: "Memakai int(input('Panjang: ')) ketika pengguna bisa memasukkan desimal seperti 5.5.", why: "int('5.5') TIDAK membulatkan ke 5, melainkan langsung crash ValueError karena input berupa string desimal; dan jika dipaksa int(float('5.5')) nilai 0.5 hilang (truncation).", fix: "Gunakan float(input(...)) untuk dimensi pengukuran, dan pakai decimal.Decimal atau math.isclose() saat butuh presisi ilmiah/skala ekstrem (lihat Kisi-Kisi UAS Butir 4 & 10)." },
          { wrong: "Menyamakan operator assignment = dengan pembanding ==.", why: "= mengisi nilai ke variabel, == membandingkan kesamaan.", fix: "Gunakan == di dalam ekspresi kondisi." }
        ]
      },
      {
        heading: "Worked Example: Hitung Rata-Rata & Output f-String",
        type: "code",
        lang: "PYTHON",
        code: "nama = input(\"Nama mahasiswa: \")\ntugas = float(input(\"Nilai tugas: \"))\nuts = float(input(\"Nilai UTS: \"))\nrata = (tugas + uts) / 2\nlulus = rata >= 75\nprint(f\"{nama}: rata={rata:.2f} | lulus={lulus}\")",
        workedExample: {
          title: "Trace Tipe Data & Konversi",
          problem: "Pengguna mengetik nama='Dina', tugas='80', uts='75'. Apa nilai & tipe tiap variabel?",
          steps: [
            { label: "input()", body: "Ketiga nilai awalnya masuk sebagai str ('Dina', '80', '75')." },
            { label: "float()", body: "tugas menjadi 80.0 (float) dan uts menjadi 75.0 (float)." },
            { label: "Aritmetika & Relasional", body: "rata = 155.0 / 2 = 77.5 (float); lulus = (77.5 >= 75) -> True (bool)." },
            { label: "f-string", body: "Output tercetak: Dina: rata=77.50 | lulus=True." }
          ],
          answer: "Dengan casting float(), angka desimal maupun bulat dapat dihitung tanpa TypeError."
        }
      }
    ],
    flashcards: [
      { front: "Tipe keluaran fungsi input()", back: "Selalu str (string), walau pengguna mengetik angka." },
      { front: "Perbedaan /, //, dan %", back: "/ = pembagian desimal (float), // = pembagian bulat ke bawah, % = sisa bagi (modulo)." },
      { front: "Konvensi penamaan variabel Python", back: "snake_case huruf kecil dipisah underscore, contoh: nilai_akhir, jumlah_item." },
      { front: "Fungsi f-string", back: "Menyisipkan variabel langsung ke dalam teks: f\"Total: {total:.2f}\"." }
    ],
    quiz: [
      { uas: true, q: "Berapakah hasil evaluasi ekspresi Python 17 // 5 dan 17 % 5?", opts: ["A. 2 dan 3","B. 3 dan 2","C. 4 dan 3","D. 3.4 dan 2"], ans: "B", exp: "17 dibagi 5 adalah 3 (floor division) dengan sisa 2 (modulo).", sec: 0, why: ["Urutannya tertukar: 17 // 5 menghasilkan 3 dan sisa baginya 17 % 5 adalah 2.","","5 × 4 = 20 melebihi 17 sehingga hasil bagi bulatnya bukan 4.","Operator // adalah floor division yang membulatkan ke bawah menjadi integer 3, bukan 3.4."] },
      { uas: true, q: "Jika a = input('Angka: ') dan user mengetik 10, hasil dari a + a adalah...", opts: ["A. 100","B. 20","C. Error","D. '1010'"], ans: "D", why: ["100 menyerupai hasil perkalian angka 10 dengan 10. Operator di sini adalah penjumlahan string.","20 memerlukan konversi masukan ke bilangan lebih dahulu.","Dua string dapat digabung dengan operator + sehingga tipe operand sesuai.",""], exp: "Karena input() menghasilkan string, operator + menggabungkan teks '10' + '10' menjadi '1010'.", sec: 0 },
      { uas: true, q: "Operator yang digunakan untuk menghitung 2 pangkat 4 di Python adalah...", opts: ["A. 2 ^ 4","B. 2 // 4","C. 2 ** 4","D. 2 % 4"], ans: "C", exp: "Di Python, ** adalah pangkat sedangkan ^ adalah bitwise XOR.", sec: 0, why: ["Di Python, operator ^ adalah bitwise XOR (2 ^ 4 = 6), bukan perpangkatan.","Operator // melakukan pembagian bulat ke bawah, bukan perpangkatan.","","Operator % menghitung sisa pembagian (modulo), bukan pangkat."] },
      { uas: true, q: "Di Python, blok kode di dalam if, for, atau def ditandai oleh...", opts: ["A. Titik koma ;","B. Kata kunci end","C. Kurung kurawal { }","D. Indentasi"], ans: "D", exp: "Indentasi merupakan bagian wajib sintaks Python.", sec: 1, why: ["Titik koma hanya pemisah opsional antar pernyataan dalam satu baris, bukan pembentuk blok.","Python tidak menggunakan kata kunci end untuk menutup blok seperti Ruby atau MATLAB.","Kurung kurawal { } di Python dipakai untuk dict atau set, bukan pembatas blok kode.",""] }
    ],
    essays: [
      {
        case: "Jelaskan perbedaan hasil 2 ^ 3 dengan 2 ** 3 di Python serta jebakan ketika mahasiswa dari matematika menulis rumus pangkat!",
        points: [
          "Di Python, ** adalah operator eksponen (2 ** 3 = 8).",
          "Simbol ^ di Python adalah bitwise XOR (010 ^ 011 = 001 = 1), bukan pangkat.",
          "Selalu uji ekspresi matematika yang memakai pangkat agar tidak terjadi bug logika diam-diam."
        ]
      }
    ]
  },
  {
    id: "ap03",
    code: "AP 03",
    lec: "JS 5 & UTS",
    title: "Percabangan (if / elif / else) & Studi Kasus Smart Parking",
    color: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
    summary: "Mengontrol alur keputusan tunggal, majemuk (if-elif-else), dan bersarang (nested if), lengkap dengan bedah kasus UTS Smart Parking Polines.",
    keywords: "percabangan if elif else nested if validasi smart parking uts python",
    sources: [
      { id: "ap-js5", location: "Jobsheet 5", snippet: "Percabangan tunggal, majemuk, dan nested if untuk klasifikasi nilai dan validasi akses." },
      { id: "ap-uts", location: "Tahap 1–3", snippet: "Smart Parking: username lowercase tanpa spasi, password 'parkir' + 3 digit akhir NIM; motor Rp3.000 & mobil Rp6.000 (2 jam pertama)." }
    ],
    sections: [
      {
        heading: "Pola Percabangan Python",
        type: "cards",
        items: [
          { title: "if tunggal", body: "Menjalankan blok hanya jika kondisi bernilai True." },
          { title: "if - elif - else", body: "Memilih tepat SATU cabang dari beberapa rentang nilai (berhenti di kondisi True pertama)." },
          { title: "Nested if", body: "Percabangan di dalam percabangan; cocok untuk validasi bertahap seperti cek Username lalu cek Password." }
        ],
        detail: "Urutan elif sangat menentukan! Jika mengecek nilai >= 60 sebelum nilai >= 85, maka angka 90 akan langsung masuk cabang pertama (>= 60) dan tidak pernah mencapai >= 85.",
        pitfalls: [
          { wrong: "Menulis beberapa if terpisah padahal kondisi saling eksklusif.", why: "Semua if akan dievaluasi sehingga bisa memicu lebih dari satu cabang atau salah else.", fix: "Gunakan rangkaian if -> elif -> else." },
          { wrong: "Lupa menormalkan huruf besar/kecil pada input string seperti 'ya' vs 'Ya'.", why: "Python membedakan 'ya' != 'Ya'.", fix: "Gunakan .strip().lower() sebelum membandingkan teks." }
        ]
      },
      {
        heading: "Bedah Kasus UTS: Smart Parking & Login Bersarang",
        type: "code",
        lang: "PYTHON",
        code: "username_ok = nama.replace(\" \", \"\").lower()\npassword_ok = \"parkir\" + nim[-3:]\n\nif input_user != username_ok:\n    print(\"Error: Username petugas tidak terdaftar!\")\nelse:\n    if input_pass != password_ok:\n        print(\"Error: Password salah! Akses ditolak.\")\n    else:\n        print(f\"Login Berhasil! Selamat Bertugas, {nama}.\")\n        # Lanjut tarif: Motor=3000, Mobil=6000 (2 jam awal)",
        workedExample: {
          title: "Uji Validasi & Tarif Smart Parking",
          problem: "Nama='Dina Putri', nim='43326099', login benar, kendaraan=Mobil (2), durasi=4 jam, member='Ya'.",
          steps: [
            { label: "Bentuk Kredensial Otomatis", body: "username_ok = 'dinaputri'; password_ok = 'parkir099' (3 digit terakhir NIM)." },
            { label: "Evaluasi Nested If Login", body: "Username cocok -> masuk cek password -> cocok -> akses diberikan." },
            { label: "Cek Validitas Jenis Kendaraan", body: "Jenis 2 valid (Mobil, tarif dasar 2 jam pertama = Rp6.000)." },
            { label: "Tambahan Jam & Diskon", body: "Kelebihan durasi 2 jam dihitung sesuai tarif per jam, lalu terapkan potongan member kampus." }
          ],
          answer: "Desain nested if memastikan error username dibedakan tegas dari error password."
        }
      }
    ],
    flashcards: [
      { front: "Urutan if-elif rentang nilai", back: "Urutkan dari syarat paling ketat/tertinggi ke terendah (mis. >=85, >=75, >=60, else)." },
      { front: "Tujuan Nested If di Login", back: "Memisahkan validasi username dan password agar pesan error spesifik." },
      { front: "nim[-3:] di Python", back: "Negative slicing untuk mengambil 3 karakter terakhir dari string NIM." },
      { front: "Normalisasi input string", back: "Pakai .strip().lower() agar spasi tak sengaja atau perbedaan kapital tidak menggagalkan validasi." }
    ],
    quiz: [
      { q: "Jika kondisi nilai >= 60 diletakkan SEBELUM nilai >= 85 dalam blok if-elif, apa output untuk nilai = 92?", opts: ["A. Cabang >= 60","B. SyntaxError","C. Cabang >= 85","D. Keduanya dijalankan"], ans: "A", exp: "if-elif berhenti pada kondisi True pertama yang ditemui.", sec: 0, why: ["","Urutan kondisi yang salah adalah kesalahan logika, bukan SyntaxError.","Karena 92 >= 60 sudah bernilai True di cabang pertama, cabang elif >= 85 tidak pernah diperiksa.","Dalam struktur if-elif, maksimal hanya satu cabang pertama yang bernilai True yang dijalankan."] },
      { q: "Metode string Python untuk menghapus semua spasi pada nama lalu mengubahnya menjadi huruf kecil adalah...", opts: ["A. nama.split().upper()","B. nama.strip().int()","C. nama.replace(' ', '').lower()","D. nama.cut(' ')"], ans: "C", exp: "replace(' ', '') membuang spasi dalam teks, dan lower() mengubah ke huruf kecil.", sec: 1, why: ["split() memecah string menjadi list dan upper() mengubahnya ke huruf kapital, bukan huruf kecil.","strip() hanya membuang spasi di tepi, dan string tidak memiliki metode .int().","","Tipe string Python tidak memiliki metode bawaan .cut()."] },
      { q: "Jika nim = '43326099', hasil ekspresi 'parkir' + nim[-3:] adalah...", opts: ["A. 'parkir6099'","B. Error","C. 'parkir433'","D. 'parkir099'"], ans: "D", why: ["6099 mengambil empat karakter terakhir. Batas -3 memulai tiga karakter dari akhir.","Kedua operand berupa string sehingga penggabungan sah.","433 berasal dari awal string, sedangkan indeks negatif dihitung dari ujung.",""], exp: "Indeks -3: mengambil tiga karakter terakhir dari string.", sec: 1 },
      { q: "Mengapa program perlu memeriksa if jenis not in (1, 2) sebelum menghitung tarif?", opts: ["A. Menolak input tak valid","B. Menghapus variabel jenis","C. Supaya kode lebih panjang","D. Agar float berubah ke int"], ans: "A", exp: "Validasi input menjaga keandalan program saat user salah mengetik.", sec: 1, why: ["","Pemeriksaan kondisi hanya memvalidasi nilai tanpa menghapus variabel jenis.","Validasi bukan untuk memperpanjang kode, melainkan mencegah hasil tarif salah.","Pemeriksaan keanggotaan tuple tidak mengonversi tipe data float ke integer."] }
    ],
    essays: [
      {
        case: "Sebuah mesin tiket menerima usia pengunjung dan hari ('Sabtu'/'Minggu' atau hari biasa). Jelaskan bagaimana menyusun percabangan yang rapi tanpa duplikasi logika berlebih!",
        points: [
          "Tentukan tarif dasar berdasarkan usia memakai if-elif-else (balita/anak/dewasa/lansia).",
          "Di blok terpisah setelah tarif dasar diperoleh, tambahkan biaya akhir pekan jika hari.lower() in ('sabtu', 'minggu').",
          "Pola bertahap ini mencegah kombinasi nested if berlipat yang rawan bug."
        ]
      }
    ]
  },
  {
    id: "ap04",
    code: "AP 04",
    lec: "JS 6",
    title: "Struktur Perulangan (for, while & Nested Loop)",
    color: "linear-gradient(135deg, #0369a1 0%, #4338ca 100%)",
    summary: "Memilih for vs while, memahami range(start, stop, step), nested loop untuk pola 2D, kendali break & continue, serta sistem batas percobaan login.",
    keywords: "loop perulangan for while range nested loop break continue infinite loop faktorial",
    sources: [
      { id: "ap-js6", location: "Jobsheet 6", snippet: "Latihan for/range, while control, nested loop, hitung faktorial, segitiga bintang, dan validasi login maks percobaan." }
    ],
    sections: [
      {
        workedExample: {"title":"Telusuri loop bersarang","problem":"Berapa kali perintah cetak dijalankan untuk dua baris dan tiga kolom?","steps":["Indeks baris dari range(2) adalah 0 dan 1.","Pada baris 0, range(3) menghasilkan pasangan (0,0), (0,1), (0,2).","Pada baris 1, indeks kolom kembali ke 0. Total ada enam cetakan.","Jika panjang baris kedua hanya dua, apakah rumus 2 × 3 masih berlaku?"]},
        heading: "Kapan Pakai for vs while?",
        type: "table",
        headers: ["Aspek", "for Loop", "while Loop"],
        rows: [
          ["Kapan dipilih", "Jumlah iterasi sudah pasti atau menelusuri koleksi", "Jumlah iterasi belum pasti (tergantung kondisi)"],
          ["Contoh JS 6", "Hitung faktorial 1..n, cetak pola bintang", "Validasi login hingga benar atau maks 3 percobaan"],
          ["Kendali Khusus", "range(start, stop, step) -> stop eksklusif", "Wajib update counter/kondisi agar tidak infinite loop"]
        ],
        detail: "Keyword break langsung keluar dari loop terdekat, sedangkan continue melompati sisa baris pada iterasi aktif lalu lanjut ke iterasi berikutnya.",
        pitfalls: [
          { wrong: "Menulis range(1, 5) sambil berharap angka 5 ikut diproses.", why: "Batas akhir stop pada range() bersifat eksklusif.", fix: "Gunakan range(1, n + 1) jika ingin mengikutkan n." },
          { wrong: "Lupa menambahkan percobaan += 1 di dalam loop while.", why: "Kondisi terus True selamanya (infinite loop).", fix: "Pastikan selalu ada jalur yang membuat kondisi loop berubah menjadi False." }
        ]
      },
      {
        heading: "Contoh Validasi Login Maksimal 3 Percobaan",
        type: "code",
        lang: "PYTHON",
        code: "percobaan = 0\nwhile percobaan < 3:\n    pw = input(\"Password: \")\n    if pw == \"rahasia123\":\n        print(\"Login berhasil!\")\n        break\n    percobaan += 1\n    print(f\"Salah! Sisa: {3 - percobaan}\")\nelse:\n    print(\"Akun terkunci sementara.\")",
        note: "Blok else milik while/for hanya dijalankan apabila loop berakhir normal tanpa terkena break."
      }
    ],
    flashcards: [
      { front: "range(1, 5)", back: "Menghasilkan urutan 1, 2, 3, 4 (batas akhir 5 tidak ikut / eksklusif)." },
      { front: "break vs continue", back: "break menghentikan seluruh loop; continue melewati sisa iterasi saat ini dan lanjut ke putaran berikutnya." },
      { front: "Inisialisasi faktorial vs penjumlahan", back: "Accumulator penjumlahan dimulai dari 0; accumulator perkalian (faktorial) wajib dimulai dari 1." },
      { front: "Arti else pada while/for Python", back: "Dijalankan hanya jika loop selesai penuh tanpa pernah terhenti oleh break." }
    ],
    quiz: [
      { q: "Angka apa saja yang dihasilkan oleh range(2, 10, 3)?", opts: ["A. 2, 5, 8, 11","B. 2, 3, 10","C. 3, 6, 9","D. 2, 5, 8"], ans: "D", exp: "Mulai 2, melangkah +3, berhenti sebelum 10 -> 2, 5, 8.", sec: 0, why: ["Batas stop=10 bersifat eksklusif sehingga angka 11 di luar jangkauan tidak dihasilkan.","Argumen ketiga (3) adalah langkah penambahan, bukan elemen kedua dari deret.","Deret mulai dari start=2, bukan dari 3.",""] },
      { q: "Mengapa variabel hasil untuk menghitung faktorial wajib dimulai dari 1, bukan 0?", opts: ["A. Hasil kali selalu nol","B. Agar loop lebih cepat","C. Agar bertipe float","D. Python melarang angka 0"], ans: "A", exp: "1 adalah elemen identitas perkalian.", sec: 0, why: ["","Nilai awal 0 atau 1 tidak mengubah kecepatan eksekusi loop.","Memulai dari 1 tetap menghasilkan integer, bukan float.","Python mendukung penuh angka 0 (misalnya sebagai nilai awal penjumlahan)."] },
      { q: "Pernyataan untuk langsung menghentikan perulangan saat kata kunci pencarian sudah ditemukan adalah...", opts: ["A. next","B. skip","C. break","D. continue"], ans: "C", why: ["next mengambil nilai berikutnya dari iterator dan bukan perintah keluar dari loop.","skip bukan kata kunci kontrol perulangan Python.","","continue hanya melewati sisa iterasi saat ini lalu melanjutkan perulangan."], exp: "break keluar segera dari perulangan terdekat.", sec: 1 },
      { q: "Untuk meminta input angka terus-menerus hingga user mengetik '0', struktur paling tepat adalah...", opts: ["A. while","B. if tunggal","C. tuple","D. import"], ans: "A", exp: "while ideal ketika jumlah pengulangan bergantung pada kondisi dinamis.", sec: 0, why: ["","Percabangan if tunggal hanya memeriksa kondisi sekali dan tidak mengulang permintaan input.","tuple adalah struktur data koleksi, bukan struktur kendali perulangan.","import digunakan untuk memuat modul pustaka, bukan mengulang proses."] }
    ],
    essays: [
      {
        case: "Sebuah program nested loop untuk mencetak segitiga bintang menghasilkan persegi panjang alih-alih segitiga. Kesalahan logika apa yang biasa terjadi?",
        points: [
          "Loop dalam (kolom) menggunakan batas tetap range(n), bukan bergantung pada baris aktif range(i + 1).",
          "Ubah batas loop dalam mengikuti indeks baris (i) agar jumlah bintang bertambah 1 tiap baris."
        ]
      }
    ]
  },
  {
    id: "ap05",
    code: "AP 05",
    lec: "JS 7",
    title: "Struktur Data Dasar Python: list, tuple, set & dict",
    color: "linear-gradient(135deg, #0f766e 0%, #4f46e5 100%)",
    summary: "Memilih struktur data koleksi yang tepat di Python berdasarkan keterurutan, sifat dapat diubah (mutable), izin duplikat, serta pasangan key-value untuk mini database mahasiswa.",
    keywords: "list tuple set dict mutable immutable key value append pop union intersection",
    sources: [
      { id: "ap-js7", location: "Jobsheet 7", snippet: "Demo list, set, database mahasiswa berbasis dictionary, rekap nilai ujian, dan presensi kuliah." }
    ],
    sections: [
      {
        workedExample: {"title":"Memilih struktur data","problem":"Tiga pemindaian kartu menghasilkan A, B, A. Kita perlu urutan dan jumlah peserta unik.","steps":["Simpan ['A','B','A'] sebagai list agar urutan dan pengulangan terjaga.","Bentuk set dari list tersebut. Anggotanya A dan B sehingga ada dua peserta.","Untuk menghitung frekuensi, gunakan dict dengan A bernilai 2 dan B bernilai 1.","Informasi apa yang hilang jika hanya set yang disimpan?"]},
        heading: "Perbandingan 4 Struktur Data Inti Python",
        type: "table",
        headers: ["Tipe", "Sintaks", "Urut?", "Mutable?", "Duplikat?", "Cocok Untuk"],
        rows: [
          ["list", "[10, 20, 30]", "Ya", "Ya", "Boleh", "Daftar nilai, antrean, log"],
          ["tuple", "(10, 20)", "Ya", "Tidak", "Boleh", "Koordinat, data tetap"],
          ["set", "{10, 20}", "Tidak", "Ya", "Tidak", "Data unik, cek irisan/gabungan presensi"],
          ["dict", "{\"nama\":\"Raka\"}", "Ya (3.7+)", "Ya", "Key unik", "Profil/record mahasiswa, JSON"]
        ],
        analogy: { title: "Lemari Penyimpanan Berbeda", body: "list seperti rak bernomor urut (bisa tambah/tukar), tuple seperti bingkai kaca tersegel, set seperti kantong bebas duplikat, dan dict seperti kamus berlabel indeks." },
        pitfalls: [
          { wrong: "Mengira {} membuat set kosong.", why: "Di Python, {} adalah dictionary kosong!", fix: "Gunakan set() untuk membuat set kosong." },
          { wrong: "Mengakses dict['alamat'] yang key-nya belum ada tanpa cek.", why: "Memicu KeyError dan menghentikan program.", fix: "Gunakan dict.get('alamat', 'Belum diisi')." }
        ]
      },
      {
        heading: "Operasi Praktis Mini Database Mahasiswa",
        type: "code",
        lang: "PYTHON",
        code: "kelas = [\n    {\"nim\": \"43326011\", \"nama\": \"Raka\", \"nilai\": [80, 90]},\n    {\"nim\": \"43326012\", \"nama\": \"Sinta\", \"nilai\": [88, 92]}\n]\nkelas[0][\"nilai\"].append(85)\nhadir_a = {\"Raka\", \"Sinta\", \"Budi\"}\nhadir_b = {\"Sinta\", \"Budi\", \"Dewi\"}\nprint(\"Hadir 2 hari:\", hadir_a & hadir_b)"
      }
    ],
    flashcards: [
      { front: "Mutable vs Immutable", back: "Mutable dapat diubah isinya setelah dibuat (list, dict, set); Immutable tidak dapat diubah (tuple, str)." },
      { front: "Cara membuat set kosong", back: "set() — karena {} menghasilkan dictionary kosong." },
      { front: "Operasi irisan & gabungan set", back: "a & b (intersection / irisan); a | b (union / gabungan); a - b (selisih)." },
      { front: "d.get(k, default)", back: "Membaca nilai dictionary secara aman tanpa memicu KeyError jika key belum tersedia." }
    ],
    quiz: [
      { q: "Struktur data Python yang paling cocok untuk menghilangkan duplikasi nama mahasiswa dari daftar presensi adalah...", opts: ["A. tuple","B. int","C. set","D. list"], ans: "C", why: ["Tuple dapat berisi nilai berulang meskipun isinya tidak dapat diubah.","int menyimpan satu bilangan, bukan koleksi anggota unik.","","List tetap menyimpan kemunculan ganda ketika elemen yang sama ditambahkan."], exp: "set otomatis hanya menyimpan elemen unik.", sec: 0 },
      { q: "Tipe data koleksi yang bersifat immutable (tidak dapat diubah isinya setelah dibuat) adalah...", opts: ["A. set","B. list","C. dict","D. tuple"], ans: "D", exp: "tuple bersifat immutable sehingga cocok untuk data konstan.", sec: 0, why: ["set bersifat mutable sehingga elemennya masih bisa ditambah atau dihapus.","list bersifat mutable dan isi indeksnya dapat diubah sewaktu-waktu.","dict bersifat mutable sehingga pasangan key-value bisa ditambah atau diperbarui.",""] },
      { q: "Jika data = {'nama': 'Raka'}, cara aman mengambil key 'ipk' tanpa memicu KeyError adalah...", opts: ["A. data['ipk']","B. data.pop('ipk')","C. data.get('ipk', 0.0)","D. data.find('ipk')"], ans: "C", exp: "Metode .get() mengembalikan nilai default bila key tidak ada.", sec: 1, why: ["Akses langsung data['ipk'] langsung melempar KeyError saat key tidak ditemukan.","data.pop('ipk') tanpa nilai default tetap memicu KeyError sekaligus menghapus key jika ada.","","Dictionary Python tidak memiliki metode .find() (itu metode milik string)."] },
      { q: "Hasil evaluasi type({}) di Python adalah...", opts: ["A. <class 'dict'>","B. <class 'set'>","C. <class 'list'>","D. <class 'tuple'>"], ans: "A", exp: "Kurung kurawal kosong {} membentuk dictionary; gunakan set() untuk set kosong.", sec: 0, why: ["","Set kosong wajib dibuat dengan set(), sedangkan {} selalu dibaca Python sebagai dict.","List kosong ditulis menggunakan kurung siku [], bukan kurung kurawal {}.","Tuple kosong ditulis menggunakan tanda kurung biasa (), bukan {}."] }
    ],
    essays: [
      {
        case: "Kamu diminta menyimpan rekap 30 mahasiswa (NIM, nama, kelas, list 5 nilai tugas). Mengapa kombinasi list of dict lebih baik daripada 4 list terpisah?",
        points: [
          "Data satu mahasiswa terbungkus utuh dalam 1 dictionary sehingga indeks tidak mudah bergeser/mismatch saat dihapus atau diurutkan.",
          "Mudah diserialisasi langsung ke format JSON untuk penyimpanan permanen di file (Jobsheet 9)."
        ]
      }
    ]
  },
  {
    id: "ap06",
    code: "AP 06",
    lec: "JS 8",
    uasFocus: "Butir 5–9 (Modular, CAD, Refaktoring & Geometri)",
    title: "Fungsi & Pemrograman Modular (def, Scope, Lambda, import)",
    color: "linear-gradient(135deg, #4338ca 0%, #0d9488 100%)",
    summary: "Prinsip DRY, definisi fungsi def, parameter vs argumen, return vs print, keputusan arsitektural (skrip sekali pakai vs pustaka CAD), refaktoring modular, komposisi fungsi geometri, scope, lambda, rekursi, dan import.",
    keywords: "fungsi def dry parameter argumen return print scope lokal global lambda rekursi import modul refaktoring cad separation of concerns main",
    sources: [
      { id: "ap-js8", location: "Dasar Teori & TIK", snippet: "Fungsi def mendukung prinsip DRY. Parameter berada di definisi fungsi, argumen dikirim saat pemanggilan. return mengembalikan nilai; import memisahkan modul ke file lain." },
      { id: "ap-kisi-uas", location: "Butir 5–9", snippet: "Studi kasus berantai Kode A vs Kode B, return vs print(), arsitektur skrip vs pustaka CAD, refaktoring modular, dan komposisi fungsi geometri." }
    ],
    sections: [
      {
        workedExample: {"title":"Bedakan hasil dan tampilan","problem":"Fungsi luas(p,l) dipakai untuk menghitung ongkos ubin.","steps":["Tetapkan keluaran fungsi sebagai return p*l.","Panggilan luas(4,3) menghasilkan 12. Simpan ke variabel ukuran.","Kalikan ukuran dengan tarif 50.000 per meter persegi. Totalnya Rp600.000.","Jika fungsi hanya memanggil print tanpa return, nilai apa yang diterima pemanggil?"]},
        heading: "Konsep Inti Fungsi & Modularitas",
        type: "cards",
        items: [
          { title: "♻️ Prinsip DRY", body: "Don't Repeat Yourself: bungkus kode berulang ke fungsi agar cukup diperbaiki di satu tempat." },
          { title: "🎯 Parameter vs Argumen", body: "def tambah(a, b) memakai parameter; tambah(5, 10) mengirim argumen." },
          { title: "↩️ return vs print()", body: "return mengirim nilai ke pemanggil untuk diolah lagi; print() hanya menampilkan teks lalu menghasilkan None." },
          { title: "🌐 Scope & import", body: "Variabel lokal hanya hidup di dalam fungsi; modul .py terpisah dipakai ulang lewat import." }
        ],
        detailPoints: [
          "Separation of Concerns (Kisi-Kisi UAS Butir 5–8): pisahkan fungsi input/validasi, pure function komputasi (berbasis return), dan lapisan tampilan/output, lalu bungkus orkestrasinya dalam main() dengan guard if __name__ == '__main__':.",
          "Keputusan Arsitektural: skrip otomatisasi sekali pakai (1 berkas) cukup linear agar hemat waktu, sedangkan pustaka geometri (seperti CAD) wajib modular, bebas input()/print(), dan mudah di-unit test.",
          "Komposisi fungsi (Butir 9): saat bentuk masukan berubah (koordinat atau diagonal + sisi), tulis fungsi adaptor baru yang tetap memanggil ulang fungsi inti hitung_luas_persegi_panjang(p, l)."
        ],
        pitfalls: [
          { wrong: "Menulis def luas(s): print(s*s) lalu menghitung total = luas(4) + luas(5).", why: "Fungsi tanpa return otomatis mengembalikan None; None + None memicu TypeError!", fix: "Gunakan return s * s." },
          { wrong: "Menaruh input() dan print() langsung di dalam fungsi kalkulasi perpustakaan/library.", why: "Fungsi menjadi terikat ke konsol terminal sehingga tidak bisa dipakai di GUI/CAD maupun diuji otomatis.", fix: "Terima data lewat parameter dan kirim hasil lewat return." },
          { wrong: "Fungsi rekursif tanpa base case.", why: "Fungsi memanggil dirinya sendiri tanpa henti hingga RecursionError.", fix: "Selalu sediakan kondisi berhenti seperti if n <= 1: return 1." }
        ]
      },
      {
        heading: "Contoh Default Argument, Lambda & Rekursi",
        type: "code",
        lang: "PYTHON",
        code: "def sapa(nama=\"Mahasiswa\", kelas=\"TI\"):\n    return f\"Halo {nama} ({kelas})\"\n\nkuadrat = lambda x: x ** 2\n\ndef faktorial(n):\n    if n <= 1:\n        return 1\n    return n * faktorial(n - 1)\n\nprint(sapa(kelas=\"TI-1B\"), kuadrat(5), faktorial(4))"
      }
    ],
    flashcards: [
      { front: "DRY", back: "Don't Repeat Yourself — hindari salin-tempel logika yang sama; bungkus dalam fungsi reusable." },
      { front: "return vs print()", back: "return mengembalikan hasil ke pemanggil (bisa disimpan/dihitung); print() hanya mencetak dan mengembalikan None." },
      { front: "Parameter vs Argumen", back: "Parameter adalah nama variabel di definisi fungsi; argumen adalah nilai aktual yang dikirim saat memanggil." },
      { front: "Base Case pada Rekursi", back: "Kondisi penghenti wajib agar fungsi rekursif tidak terjebak pemanggilan tak terbatas." }
    ],
    quiz: [
      { uas: true, q: "Nilai apa yang dikembalikan sebuah fungsi Python jika tidak memiliki pernyataan return?", opts: ["A. '' (string kosong)","B. False","C. 0","D. None"], ans: "D", why: ["String kosong hanya diperoleh jika dikembalikan secara eksplisit atau dari ekspresi string.","False dan None sama-sama dapat dianggap salah dalam kondisi, tetapi keduanya berbeda.","Angka 0 adalah nilai numerik, bukan hasil implisit fungsi tanpa return.",""], exp: "Secara default fungsi tanpa return mengembalikan objek None.", sec: 0 },
      { uas: true, q: "Pada kode def hitung(a, b=10):, b=10 disebut sebagai...", opts: ["A. Exception","B. Parameter baku","C. Global variable","D. Lambda"], ans: "B", exp: "Jika pemanggil tidak mengisi argumen b, Python otomatis memakai 10.", sec: 1, why: ["Exception adalah objek kesalahan saat runtime, bukan nilai default parameter fungsi.","","b berada di dalam ruang lingkup lokal parameter fungsi, bukan variabel global.","Lambda adalah fungsi anonim satu baris, bukan parameter pada definisi def."] },
      { uas: true, q: "Manakah definisi fungsi lambda satu baris untuk mengalikan x dengan 2?", opts: ["A. f = lambda x: 2*x","B. def lambda x: x*2","C. f = (x) => x * 2","D. lambda(x) = x * 2"], ans: "A", exp: "Sintaks fungsi anonim Python adalah lambda argumen: ekspresi.", sec: 1, why: ["","Kata kunci def dan lambda tidak boleh digabungkan bersamaan di Python.","Notasi panah (x) => x * 2 adalah sintaks arrow function JavaScript, bukan Python.","Lambda Python tidak memakai tanda kurung di sekitar parameter atau tanda '=' untuk tubuhnya."] },
      { uas: true, q: "Keuntungan utama memisahkan kumpulan fungsi ke file modul_akademik.py lalu memanggilnya via import adalah...", opts: ["A. Menghindari penggunaan variabel","B. Mempercepat kecepatan Wi-Fi","C. Memudahkan uji dan pakai ulang","D. Memperbesar ukuran RAM"], ans: "C", exp: "Modularitas menjaga pemisahan tanggung jawab dan memudahkan perawatan.", sec: 0, why: ["Program modular tetap menggunakan variabel seperti biasa.","Pemisahan berkas kode sama sekali tidak memengaruhi kecepatan koneksi Wi-Fi.","","Mengimpor modul tidak menambah kapasitas fisik RAM komputer."] }
    ],
    essays: [
      {
        case: "Jelaskan mengapa variabel lokal yang dibuat di dalam fungsi tidak dapat langsung diakses di luar fungsi, dan bagaimana cara aman mengambil nilainya!",
        points: [
          "Variabel lokal hidup di ruang lingkup (local scope) fungsi dan otomatis dihapus saat fungsi selesai dieksekusi.",
          "Cara aman: kembalikan nilainya memakai return lalu tampung hasilnya di variabel pemanggil, daripada mengandalkan global."
        ]
      }
    ]
  },
  {
    id: "ap07",
    code: "AP 07",
    lec: "JS 9 Bag. 1",
    title: "File I/O, JSON & Exception Handling",
    color: "linear-gradient(135deg, #1d4ed8 0%, #0f766e 100%)",
    summary: "Menyimpan data permanen ke file teks & JSON dengan context manager with open() (mode r/w/a) serta mencegah crash saat runtime dengan try-except-else-finally.",
    keywords: "file io with open r w a json dump load exception try except else finally ValueError FileNotFoundError",
    sources: [
      { id: "ap-js9", location: "Dasar Teori Bag. 1–2", snippet: "with open() memastikan file tertutup otomatis. Mode: 'r' baca, 'w' tulis/timpa, 'a' tambah akhir. try-except menangani ValueError, FileNotFoundError, dan json.JSONDecodeError." }
    ],
    sections: [
      {
        workedExample: {"title":"Membaca data pesanan","problem":"Berkas JSON berisi {\"jumlah\":3}. Harga satuan Rp8.000.","steps":["Buka berkas dalam mode baca. Tangani berkas hilang secara terpisah dari JSON rusak.","Setelah parsing, pastikan kunci jumlah ada dan nilainya bilangan bulat positif.","Hitung 3 × Rp8.000 = Rp24.000. Tampilkan pesan khusus jika jumlah tidak valid.","Mengapa nilai yang hilang tidak boleh langsung dianggap nol?"]},
        heading: "Mode Berkas & Struktur Exception Handling",
        type: "table",
        headers: ["Mode / Blok", "Perilaku", "Kasus Penggunaan"],
        rows: [
          ["'r' (read)", "Membaca file yang sudah ada (error jika tidak ada)", "Membaca database JSON / log"],
          ["'w' (write)", "Membuat baru atau MENIMPA TOTAL isi lama", "Menyimpan ulang seluruh list JSON"],
          ["'a' (append)", "Menambah baris di paling bawah tanpa hapus isi lama", "Menulis catatan log harian"],
          ["try / except", "Menangkap error spesifik (ValueError, FileNotFoundError)", "Mencegah program crash"],
          ["else / finally", "else jalan jika tanpa error; finally selalu jalan", "Konfirmasi sukses & cleanup"]
        ],
        pitfalls: [
          { wrong: "Membuka file dengan mode 'w' untuk menambah transaksi baru.", why: "Mode 'w' langsung mengosongkan isi file lama.", fix: "Gunakan 'a' untuk append teks, atau baca JSON -> append list -> simpan ulang dengan 'w'." },
          { wrong: "Memakai except: kosong tanpa menyebut tipe error.", why: "Menyembunyikan bug lain (bahkan Ctrl+C).", fix: "Tangkap exception spesifik seperti except (ValueError, FileNotFoundError) as e:." }
        ]
      },
      {
        heading: "Pola Aman Baca/Tulis JSON + try-except",
        type: "code",
        lang: "PYTHON",
        code: "import json\n\ntry:\n    with open(\"data_mhs.json\", \"r\", encoding=\"utf-8\") as f:\n        data = json.load(f)\nexcept FileNotFoundError:\n    data = []\nexcept json.JSONDecodeError:\n    print(\"File JSON rusak, mulai daftar baru.\")\n    data = []\n\nwith open(\"data_mhs.json\", \"w\", encoding=\"utf-8\") as f:\n    json.dump(data, f, indent=2, ensure_ascii=False)"
      }
    ],
    flashcards: [
      { front: "Keuntungan with open(...)", back: "Context manager otomatis menutup file dengan aman setelah blok selesai, meski terjadi error." },
      { front: "Mode 'r', 'w', 'a'", back: "'r' = baca; 'w' = tulis (menimpa isi lama); 'a' = append (tambah di akhir)." },
      { front: "json.dump vs json.load", back: "dump/dumps = Python ke JSON (serialisasi); load/loads = JSON ke Python (deserialisasi)." },
      { front: "ValueError vs FileNotFoundError", back: "ValueError saat nilai tak cocok (mis. int('abc')); FileNotFoundError saat berkas tidak ditemukan." }
    ],
    quiz: [
      { q: "Mode open() yang menghapus seluruh isi file lama saat dibuka adalah...", opts: ["A. 'rt'","B. 'r'","C. 'a'","D. 'w'"], ans: "D", why: ["rt membuka teks untuk dibaca, bukan untuk mengganti isi.","r memilih pembacaan dan tidak memotong isi lama.","a menambahkan tulisan di akhir sambil mempertahankan isi terdahulu.",""], exp: "Mode 'w' membuat file baru bila belum ada, atau mengosongkan (truncate) total isi file lama bila file sudah ada.", sec: 0 },
      { uas: true, q: "Error yang muncul saat menjalankan int('Polines') di Python adalah...", opts: ["A. ValueError","B. FileNotFoundError","C. ZeroDivisionError","D. KeyError"], ans: "A", exp: "String huruf tidak bisa dikonversi ke integer sehingga memicu ValueError.", sec: 0, why: ["","FileNotFoundError hanya muncul saat gagal membuka berkas yang tidak ada di disk.","ZeroDivisionError hanya terjadi ketika membagi angka dengan nol.","KeyError muncul saat mengakses kunci dictionary yang tidak ditemukan."] },
      { q: "Fungsi dari modul json untuk mengubah objek list/dict Python langsung ke dalam file adalah...", opts: ["A. json.parse()","B. json.dump()","C. json.open()","D. json.load()"], ans: "B", exp: "json.dump(obj, file) melakukan serialisasi langsung ke objek berkas.", sec: 1, why: ["JSON.parse() adalah fungsi JavaScript; Python memakai json.load() atau json.loads().","","Modul json tidak memiliki fungsi json.open(); berkas dibuka lewat fungsi bawaan open().","json.load() digunakan untuk membaca JSON dari file menjadi objek Python, kebalikan dari menulis."] },
      { q: "Pada blok try-except-else-finally, blok yang SELALU dieksekusi baik terjadi error maupun tidak adalah...", opts: ["A. finally","B. else","C. try","D. except"], ans: "A", exp: "Blok finally selalu berjalan di akhir untuk pembersihan sumber daya.", sec: 0, why: ["","Blok else hanya dieksekusi jika blok try selesai tanpa terjadi exception.","Blok try bisa berhenti di tengah jalan jika baris awal langsung memicu exception.","Blok except hanya dieksekusi saat terjadi exception yang cocok."] }
    ],
    essays: [
      {
        case: "Mengapa aplikasi pencatatan mahasiswa tidak cukup hanya menyimpan data di variabel list dalam RAM?",
        points: [
          "RAM bersifat volatile: seluruh data hilang begitu program ditutup atau laptop dimatikan.",
          "File teks/JSON di disk bersifat persisten sehingga data dapat dimuat ulang pada sesi berikutnya."
        ]
      }
    ]
  },
  {
    id: "ap08",
    code: "AP 08",
    lec: "JS 9 Bag. 2",
    title: "Algoritma Pencarian: Linear Search vs Binary Search",
    color: "linear-gradient(135deg, #334155 0%, #4f46e5 100%)",
    summary: "Membandingkan cara kerja, syarat data, dan kompleksitas waktu Linear Search O(n) vs Binary Search O(log n) saat mencari record di list maupun file JSON.",
    keywords: "searching linear search binary search O(n) O(log n) sorted mid low high",
    sources: [
      { id: "ap-js9", location: "TIK & Dasar Teori", snippet: "Implementasi Linear Search dan Binary Search untuk menemukan data spesifik di koleksi maupun berkas JSON." }
    ],
    sections: [
      {
        heading: "Perbandingan Linear Search vs Binary Search",
        type: "table",
        headers: ["Kriteria", "Linear Search", "Binary Search"],
        rows: [
          ["Syarat Urutan Data", "Bebas (boleh acak)", "WAJIB sudah terurut (sorted)"],
          ["Cara Kerja", "Periksa satu per satu dari awal", "Bagi dua ruang pencarian lewat indeks tengah (mid)"],
          ["Kompleksitas Terburuk", "O(n)", "O(log n)"],
          ["1.000.000 data", "Maks 1.000.000 cek", "Maks ~20 cek!"]
        ],
        analogy: { title: "Mencari Kata di Kamus Tebal", body: "Linear Search membuka halaman 1, 2, 3 satu per satu. Binary Search langsung membuka tengah kamus lalu membuang setengah bagian yang tidak mungkin berisi kata tersebut." },
        workedExample: {
          title: "Trace Binary Search Mencari Angka 42",
          problem: "Data terurut: [10, 18, 25, 33, 42, 56, 70], target = 42.",
          steps: [
            { label: "Iterasi 1", body: "low=0, high=6 -> mid=3 -> data[3]=33. Karena 42 > 33, geser low = mid + 1 = 4." },
            { label: "Iterasi 2", body: "low=4, high=6 -> mid=5 -> data[5]=56. Karena 42 < 56, geser high = mid - 1 = 4." },
            { label: "Iterasi 3", body: "low=4, high=4 -> mid=4 -> data[4]=42. DITEMUKAN di indeks 4!" }
          ],
          answer: "Ditemukan dalam 3 langkah (bandingkan dengan Linear Search yang butuh 5 langkah)."
        },
        pitfalls: [
          { wrong: "Menjalankan Binary Search pada list yang belum diurutkan.", why: "Keputusan membuang setengah bagian kiri/kanan jadi salah sehingga data yang ada pun tidak ditemukan.", fix: "Pastikan data sudah sorted berdasarkan key pencarian." }
        ]
      }
    ],
    flashcards: [
      { front: "Syarat mutlak Binary Search", back: "Data harus sudah terurut (sorted) berdasarkan atribut yang dicari." },
      { front: "Kompleksitas Linear vs Binary", back: "Linear Search O(n); Binary Search O(log n)." },
      { front: "Rumus indeks tengah mid", back: "mid = (low + high) // 2 (integer floor division)." },
      { front: "Kapan Linear Search tetap dipilih?", back: "Saat data berukuran kecil, belum terurut, atau pencarian hanya dilakukan sekali saja." }
    ],
    quiz: [
      { q: "Syarat wajib sebelum algoritma Binary Search dapat digunakan dengan benar adalah...", opts: ["A. Data harus bertipe string","B. Data sudah terurut","C. Jumlah data wajib ganjil","D. Data disimpan di file TXT"], ans: "B", exp: "Binary Search hanya valid pada koleksi terurut yang mendukung akses acak berbasis indeks (seperti list/array).", sec: 0, why: ["Binary Search bekerja pada tipe apa pun yang bisa dibandingkan (angka, string, tanggal).","","Jumlah elemen boleh genap maupun ganjil; perhitungan mid tetap berjalan normal.","Binary Search bekerja pada struktur indeks di memori, tidak harus disimpan dalam berkas TXT."] },
      { q: "Kira-kira berapa jumlah perbandingan maksimal Binary Search pada 1.024 data terurut?", opts: ["A. 512","B. 11","C. 100","D. 1.024"], ans: "B", why: ["512 adalah ukuran sisa setelah satu pembagian, bukan jumlah langkah.","","100 tidak mengikuti penyusutan ruang pencarian menjadi separuh tiap langkah.","1024 merupakan banyak elemen. Pencarian biner tidak memeriksa satu demi satu."], exp: "Rumus iterasi maksimum Binary Search: floor(log2(1024)) + 1 = 10 + 1 = 11 langkah (~10–11 perbandingan).", sec: 0 },
      { q: "Jika target < data[mid] pada data ascending, pembaruan batas yang benar adalah...", opts: ["A. high = mid + 1","B. low = mid + 1","C. high = mid - 1","D. low = 0"], ans: "C", exp: "Target berada di belahan kiri sehingga batas kanan digeser ke mid - 1.", sec: 0, why: ["high = mid + 1 justru memperlebar pencarian ke kanan padahal target ada di kiri mid.","low = mid + 1 membuang belahan kiri tempat target berada.","","Mengatur low = 0 tidak mempersempit rentang pencarian sehingga berisiko loop tak berhenti."] },
      { q: "Kompleksitas waktu kasus terburuk dari Linear Search adalah...", opts: ["A. O(1)","B. O(n)","C. O(log n)","D. O(n^2)"], ans: "B", exp: "Pada kasus terburuk semua n elemen harus diperiksa.", sec: 0, why: ["O(1) hanya tercapai jika elemen langsung ditemukan di indeks pertama (best case).","","O(log n) adalah kompleksitas Binary Search yang membelah ruang cari tiap langkah.","O(n^2) terjadi pada loop bersarang seperti bubble sort, bukan satu kali penyisiran linear."] }
    ],
    essays: [
      {
        case: "Kamu punya daftar 50 transaksi baru belum terurut dan hanya perlu mencari 1 struk hari ini. Pilih Linear Search atau sort + Binary Search?",
        points: [
          "Pilih Linear Search karena hanya dicari sekali pada 50 data (O(n) sangat cepat).",
          "Mengurutkan lebih dulu membutuhkan biaya O(n log n) sehingga justru lebih lambat kecuali pencarian akan dilakukan berulang kali."
        ]
      }
    ]
  },
  {
    id: "ap09",
    code: "AP 09",
    lec: "Proyek StegoVault",
    title: "Studi Kasus Proyek: StegoVault (LSB + SHA-256 + XOR)",
    color: "linear-gradient(135deg, #0f172a 0%, #4f46e5 100%)",
    summary: "Menggabungkan logika bitwise, kriptografi dasar, dan pengolahan citra RGB pada proyek tugas besar StegoVault: menyisipkan bit rahasia ke Least Significant Bit gambar lossless PNG.",
    keywords: "stegovault steganografi lsb rgb pixel bit byte bitwise xor sha-256 png jpg lossless lossy",
    sources: [
      { id: "ap-stego", location: "Bagian 1", snippet: "1 pixel RGB punya 3 angka 0–255 (8 bit). LSB mengubah bit paling belakang (selisih maks +/-1). Pesan dienkripsi SHA-256 + XOR dan wajib disimpan dalam format lossless PNG." }
    ],
    sections: [
      {
        workedExample: {"title":"Hitung ukuran citra RGB","problem":"Berapa banyak data warna pada gambar 100 × 80 piksel dengan 8 bit per kanal tanpa alfa?","steps":["Luas gambar adalah 8.000 piksel.","Setiap piksel memiliki tiga kanal, masing-masing satu byte.","Data warna mentah berukuran 24.000 byte. Ukuran berkas PNG dapat berbeda akibat kompresi dan metadata.","Jika kanal alfa 8 bit ditambahkan, berapa byte per piksel?"]},
        heading: "4 Konsep Inti di Balik StegoVault",
        type: "table",
        headers: ["Konsep", "Analogi", "Detail Teknis"],
        rows: [
          ["Pixel & RGB", "Titik mozaik 3 warna dasar", "Nilai R, G, B masing-masing 0–255 (8 bit)"],
          ["Bit & Byte", "1 sakelar lampu / 8 sakelar", "1 huruf ASCII ('A' = 65 = 01000001) butuh 8 channel warna"],
          ["Steganografi LSB", "Rp200.000 -> Rp200.001", "Selisih maksimal +/-1, tak terlihat mata manusia"],
          ["SHA-256 + XOR", "Kunci brankas sebelum disembunyikan", "Password di-hash SHA-256 menjadi stream byte untuk XOR pesan"],
          ["PNG (Lossless)", "Map plastik tanpa melipat dokumen", "JPG bersifat lossy sehingga menghancurkan bit LSB rahasia"]
        ],
        pitfalls: [
          { wrong: "Menyimpan gambar hasil StegoVault ke format .JPG atau mengirim lewat kompresi WhatsApp biasa.", why: "Kompresi lossy membulatkan ulang nilai pixel sehingga bit rahasia hancur total.", fix: "Selalu simpan sebagai PNG/BMP lossless dan kirim sebagai dokumen." }
        ]
      },
      {
        heading: "Rumus Bitwise Penyisipan & Ekstraksi LSB",
        type: "formula",
        equation: "Sisip: pixel_baru = (pixel & 0xFE) | bit   |   Baca: bit = pixel & 1",
        explain: "Mask 0xFE (11111110) mengosongkan bit paling belakang tanpa mengubah 7 bit teratas, lalu OR (|) mengisi bit rahasia (0 atau 1).",
        example: "pixel=200 (11001000), bit=1 -> (200 & 0xFE) | 1 = 201 (11001001)."
      }
    ],
    flashcards: [
      { front: "Kepanjangan & Arti LSB", back: "Least Significant Bit — bit paling belakang (nilai 1) yang perubahannya hanya +/-1 pada warna pixel." },
      { front: "Mengapa StegoVault memakai PNG, bukan JPG?", back: "PNG lossless (menjaga bit persis utuh), sedangkan JPG lossy (merusak bit rahasia saat dikompresi)." },
      { front: "Sifat unik operasi XOR", back: "Simetris: jika C = P ^ K, maka P = C ^ K (enkripsi dan dekripsi memakai operasi yang sama)." },
      { front: "Fungsi mask & 0xFE", back: "Mengubah bit paling kanan menjadi 0 agar siap diisi bit pesan rahasia lewat operator |." }
    ],
    quiz: [
      { q: "Berapa banyak channel warna (R/G/B) yang dibutuhkan untuk menyembunyikan 1 karakter ASCII (8 bit) memakai LSB 1-bit?", opts: ["A. 3 channel","B. 255 channel","C. 1 channel","D. 8 channel"], ans: "D", exp: "1 byte = 8 bit sehingga membutuhkan 8 channel warna (~3 pixel).", sec: 0, why: ["3 channel (1 pixel RGB) hanya menyimpan 3 bit, belum cukup untuk 1 karakter 8 bit.","255 adalah nilai intensitas maksimum tiap channel 8-bit, bukan jumlah channel per karakter.","1 channel hanya menampung 1 bit LSB, bukan 1 karakter penuh.",""] },
      { q: "Mengapa hasil gambar steganografi LSB wajib disimpan dalam format PNG?", opts: ["A. Python hanya bisa membuka PNG","B. PNG bersifat lossless sehingga nilai bit pixel tidak diubah kompresi","C. File PNG lebih kecil dari semua format","D. JPG tidak mendukung warna merah"], ans: "B", exp: "Kompresi lossy pada JPG menghancurkan bit paling belakang yang membawa pesan.", sec: 0, why: ["Python (melalui Pillow/OpenCV) bisa membuka JPG, BMP, maupun PNG.","","Berkas PNG umumnya justru lebih besar daripada JPG karena kompresinya tidak membuang data.","JPG mendukung penuh warna RGB termasuk komponen merah."] },
      { q: "Jika pixel_r = 101 dan bit pesan = 0, hasil dari (pixel_r & 0xFE) | 0 adalah...", opts: ["A. 101","B. 100","C. 102","D. 0"], ans: "B", why: ["101 masih ganjil sehingga bit satuan belum menjadi nol.","","102 memang genap, tetapi bit lain juga berubah. Operasi ini hanya mengosongkan bit satuan.","Yang disetel nol hanya satu bit, bukan seluruh nilai kanal."], exp: "0xFE mengosongkan bit terakhir (101 menjadi 100).", sec: 1 },
      { q: "Peran SHA-256 + XOR di StegoVault adalah...", opts: ["A. Mengenkripsi pesan dengan password agar tak terbaca walau LSB dibongkar","B. Mengganti format PNG ke JPG","C. Mempercepat GUI","D. Memperbesar resolusi gambar"], ans: "A", exp: "Steganografi menyembunyikan keberadaan pesan; SHA-256 + XOR melindungi isinya secara konseptual. Catatan keamanan: skema XOR ini untuk tujuan pembelajaran, bukan pengganti enkripsi produksi terautentikasi (seperti AES-GCM).", sec: 0, why: ["","SHA-256 + XOR mengolah payload pesan, bukan mengonversi format berkas gambar.","Lapisan enkripsi justru bertujuan melindungi kerahasiaan pesan, bukan mempercepat antarmuka GUI.","Resolusi piksel gambar tidak diubah oleh proses hash atau XOR."] }
    ],
    essays: [
      {
        case: "Jelaskan perbedaan Steganografi dan Kriptografi serta mengapa StegoVault menggabungkan keduanya!",
        points: [
          "Steganografi menyembunyikan keberadaan pesan di dalam media pembawa (gambar PNG); kriptografi mengacak isi pesan agar tak terbaca tanpa kunci.",
          "Jika hanya steganografi, siapa pun yang membaca bit LSB langsung melihat teks asli. Dengan enkripsi SHA-256 + XOR lebih dulu, pesan tetap aman berlapis ganda."
        ]
      }
    ]
  }
];
