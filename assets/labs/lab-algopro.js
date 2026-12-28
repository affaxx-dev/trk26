(function () {
  'use strict';

  const esc = v => (window.PortalSecurity ? window.PortalSecurity.esc(v) : String(v ?? ''));

  const PRESETS = [
    {
      id: 'kasir',
      label: 'Kasir Diskon (JS 4)',
      code: [
        'harga = 50000',
        'qty = 3',
        'subtotal = harga * qty',
        'diskon = 0.1 * subtotal',
        'total = subtotal - diskon',
        'print(f"Total: Rp{int(total)}")'
      ],
      steps: [
        { line: 0, vars: { harga: ['int', '50000'] }, changed: ['harga'], out: '', note: 'Menyimpan harga satuan ke variabel bertipe int.' },
        { line: 1, vars: { harga: ['int', '50000'], qty: ['int', '3'] }, changed: ['qty'], out: '', note: 'Menyimpan jumlah barang ke variabel qty.' },
        { line: 2, vars: { harga: ['int', '50000'], qty: ['int', '3'], subtotal: ['int', '150000'] }, changed: ['subtotal'], out: '', note: 'Perkalian 50000 * 3 menghasilkan 150000.' },
        { line: 3, vars: { harga: ['int', '50000'], qty: ['int', '3'], subtotal: ['int', '150000'], diskon: ['float', '15000.0'] }, changed: ['diskon'], out: '', note: 'Hasil kali dengan float 0.1 otomatis bertipe float.' },
        { line: 4, vars: { harga: ['int', '50000'], qty: ['int', '3'], subtotal: ['int', '150000'], diskon: ['float', '15000.0'], total: ['float', '135000.0'] }, changed: ['total'], out: '', note: 'Subtotal dikurangi diskon = 135000.0.' },
        { line: 5, vars: { harga: ['int', '50000'], qty: ['int', '3'], subtotal: ['int', '150000'], diskon: ['float', '15000.0'], total: ['float', '135000.0'] }, changed: [], out: 'Total: Rp135000', note: 'f-string mencetak nilai total setelah dikonversi int().' }
      ]
    },
    {
      id: 'parkir',
      label: 'Smart Parking (UTS)',
      code: [
        'jenis = 1  # Motor',
        'durasi = 5',
        'member = "Ya"',
        'tarif = 3000 if jenis == 1 else 6000',
        'if durasi > 2:',
        '    tarif += (durasi - 2) * 2000',
        'if member == "Ya":',
        '    tarif = int(tarif * 0.8)',
        'print("Bayar:", tarif)'
      ],
      steps: [
        { line: 0, vars: { jenis: ['int', '1'] }, changed: ['jenis'], out: '', note: 'Jenis 1 mewakili Motor (tarif dasar Rp3.000).' },
        { line: 1, vars: { jenis: ['int', '1'], durasi: ['int', '5'] }, changed: ['durasi'], out: '', note: 'Durasi parkir 5 jam (melebihi 2 jam pertama).' },
        { line: 2, vars: { jenis: ['int', '1'], durasi: ['int', '5'], member: ['str', '"Ya"'] }, changed: ['member'], out: '', note: 'Status stiker member kampus aktif.' },
        { line: 3, vars: { jenis: ['int', '1'], durasi: ['int', '5'], member: ['str', '"Ya"'], tarif: ['int', '3000'] }, changed: ['tarif'], out: '', note: 'Kondisi jenis == 1 bernilai True, tarif dasar = 3000.' },
        { line: 4, vars: { jenis: ['int', '1'], durasi: ['int', '5'], member: ['str', '"Ya"'], tarif: ['int', '3000'] }, changed: [], out: '', note: 'Evaluasi cabang durasi > 2 (5 > 2 -> True).' },
        { line: 5, vars: { jenis: ['int', '1'], durasi: ['int', '5'], member: ['str', '"Ya"'], tarif: ['int', '9000'] }, changed: ['tarif'], out: '', note: 'Tambahan 3 jam * 2000 = 6000; tarif menjadi 9000.' },
        { line: 6, vars: { jenis: ['int', '1'], durasi: ['int', '5'], member: ['str', '"Ya"'], tarif: ['int', '9000'] }, changed: [], out: '', note: 'Evaluasi member == "Ya" -> True.' },
        { line: 7, vars: { jenis: ['int', '1'], durasi: ['int', '5'], member: ['str', '"Ya"'], tarif: ['int', '7200'] }, changed: ['tarif'], out: '', note: 'Diskon member 20%: 9000 * 0.8 = 7200.' },
        { line: 8, vars: { jenis: ['int', '1'], durasi: ['int', '5'], member: ['str', '"Ya"'], tarif: ['int', '7200'] }, changed: [], out: 'Bayar: 7200', note: 'Total tarif akhir dicetak ke konsol.' }
      ]
    },
    {
      id: 'faktorial',
      label: 'Loop Faktorial (JS 6)',
      code: [
        'n = 4',
        'hasil = 1',
        'for i in range(1, n + 1):',
        '    hasil = hasil * i',
        'print("4! =", hasil)'
      ],
      steps: [
        { line: 0, vars: { n: ['int', '4'] }, changed: ['n'], out: '', note: 'Inisialisasi batas atas perulangan n = 4.' },
        { line: 1, vars: { n: ['int', '4'], hasil: ['int', '1'] }, changed: ['hasil'], out: '', note: 'Accumulator perkalian dimulai dari 1 (bukan 0).' },
        { line: 2, vars: { n: ['int', '4'], hasil: ['int', '1'], i: ['int', '1'] }, changed: ['i'], out: '', note: 'Iterasi 1: range(1, 5) menghasilkan i = 1.' },
        { line: 3, vars: { n: ['int', '4'], hasil: ['int', '1'], i: ['int', '1'] }, changed: ['hasil'], out: '', note: 'hasil = 1 * 1 = 1.' },
        { line: 2, vars: { n: ['int', '4'], hasil: ['int', '1'], i: ['int', '2'] }, changed: ['i'], out: '', note: 'Iterasi 2: i naik menjadi 2.' },
        { line: 3, vars: { n: ['int', '4'], hasil: ['int', '2'], i: ['int', '2'] }, changed: ['hasil'], out: '', note: 'hasil = 1 * 2 = 2.' },
        { line: 2, vars: { n: ['int', '4'], hasil: ['int', '2'], i: ['int', '3'] }, changed: ['i'], out: '', note: 'Iterasi 3: i naik menjadi 3.' },
        { line: 3, vars: { n: ['int', '4'], hasil: ['int', '6'], i: ['int', '3'] }, changed: ['hasil'], out: '', note: 'hasil = 2 * 3 = 6.' },
        { line: 2, vars: { n: ['int', '4'], hasil: ['int', '6'], i: ['int', '4'] }, changed: ['i'], out: '', note: 'Iterasi 4 terakhir: i = 4 (angka 5 eksklusif).' },
        { line: 3, vars: { n: ['int', '4'], hasil: ['int', '24'], i: ['int', '4'] }, changed: ['hasil'], out: '', note: 'hasil = 6 * 4 = 24.' },
        { line: 4, vars: { n: ['int', '4'], hasil: ['int', '24'], i: ['int', '4'] }, changed: [], out: '4! = 24', note: 'Loop selesai dan hasil faktorial dicetak.' }
      ]
    },
    {
      id: 'dict',
      label: 'List & Dict Mhs (JS 7)',
      code: [
        'mhs = {"nama": "Raka", "nilai": [80, 90]}',
        'mhs["nilai"].append(85)',
        'rata = sum(mhs["nilai"]) / len(mhs["nilai"])',
        'print(mhs["nama"], "->", round(rata, 2))'
      ],
      steps: [
        { line: 0, vars: { mhs: ['dict', '{"nama":"Raka","nilai":[80,90]}'] }, changed: ['mhs'], out: '', note: 'Dictionary menyimpan string dan nested list.' },
        { line: 1, vars: { mhs: ['dict', '{"nama":"Raka","nilai":[80,90,85]}'] }, changed: ['mhs'], out: '', note: 'Metode .append(85) menambah item ke akhir list.' },
        { line: 2, vars: { mhs: ['dict', '{"nama":"Raka","nilai":[80,90,85]}'], rata: ['float', '85.0'] }, changed: ['rata'], out: '', note: 'sum([80,90,85]) = 255 dibagi len = 3 -> 85.0.' },
        { line: 3, vars: { mhs: ['dict', '{"nama":"Raka","nilai":[80,90,85]}'], rata: ['float', '85.0'] }, changed: [], out: 'Raka -> 85.0', note: 'Menampilkan nilai rata-rata yang sudah dibulatkan.' }
      ]
    },
    {
      id: 'scope',
      label: 'Fungsi & Scope (JS 8)',
      code: [
        'bonus = 10  # variabel global',
        'def hitung(nilai):',
        '    lokal = nilai + bonus',
        '    return lokal',
        'akhir = hitung(75)',
        'print("Akhir:", akhir)'
      ],
      steps: [
        { line: 0, vars: { bonus: ['int (global)', '10'] }, changed: ['bonus'], out: '', note: 'Variabel global tersedia untuk dibaca di dalam fungsi.' },
        { line: 1, vars: { bonus: ['int (global)', '10'], hitung: ['function', '<fn hitung(nilai)>'] }, changed: ['hitung'], out: '', note: 'Python mendefinisikan fungsi tanpa langsung menjalankannya.' },
        { line: 4, vars: { bonus: ['int (global)', '10'], hitung: ['function', '<fn hitung(nilai)>'], nilai: ['int (lokal)', '75'] }, changed: ['nilai'], out: '', note: 'Pemanggilan hitung(75) mengirim argumen 75 ke parameter nilai.' },
        { line: 2, vars: { bonus: ['int (global)', '10'], hitung: ['function', '<fn hitung(nilai)>'], nilai: ['int (lokal)', '75'], lokal: ['int (lokal)', '85'] }, changed: ['lokal'], out: '', note: 'Variabel lokal dihitung dari 75 + 10 = 85.' },
        { line: 3, vars: { bonus: ['int (global)', '10'], hitung: ['function', '<fn hitung(nilai)>'], nilai: ['int (lokal)', '75'], lokal: ['int (lokal)', '85'] }, changed: [], out: '', note: 'return mengirim nilai 85 kembali ke pemanggil (bukan sekadar print).' },
        { line: 4, vars: { bonus: ['int (global)', '10'], hitung: ['function', '<fn hitung(nilai)>'], akhir: ['int', '85'] }, changed: ['akhir'], out: '', note: 'Frame lokal hilang, nilai 85 disimpan di variabel akhir.' },
        { line: 5, vars: { bonus: ['int (global)', '10'], hitung: ['function', '<fn hitung(nilai)>'], akhir: ['int', '85'] }, changed: [], out: 'Akhir: 85', note: 'Output akhir dicetak tanpa mengakses variabel lokal secara langsung.' }
      ]
    },
    {
      id: 'stego',
      label: 'StegoVault LSB + XOR',
      code: [
        'pixel_r = 200          # 11001000',
        'pesan_byte = ord("A")  # 65 (01000001)',
        'key_byte = 0x5A        # 90 (01011010)',
        'cipher = pesan_byte ^ key_byte',
        'bit_rahasia = (cipher >> 0) & 1',
        'pixel_baru = (pixel_r & 0xFE) | bit_rahasia',
        'print("R:", pixel_r, "->", pixel_baru)'
      ],
      steps: [
        { line: 0, vars: { pixel_r: ['int', '200 (11001000)'] }, changed: ['pixel_r'], out: '', note: 'Channel merah pixel PNG bernilai 200 (bit terakhir = 0).' },
        { line: 1, vars: { pixel_r: ['int', '200 (11001000)'], pesan_byte: ['int', '65 (01000001)'] }, changed: ['pesan_byte'], out: '', note: 'Karakter ASCII "A" diubah menjadi kode angka 65.' },
        { line: 2, vars: { pixel_r: ['int', '200 (11001000)'], pesan_byte: ['int', '65 (01000001)'], key_byte: ['int', '90 (01011010)'] }, changed: ['key_byte'], out: '', note: 'Satu byte kunci hasil hash SHA-256.' },
        { line: 3, vars: { pixel_r: ['int', '200 (11001000)'], pesan_byte: ['int', '65 (01000001)'], key_byte: ['int', '90 (01011010)'], cipher: ['int', '27 (00011011)'] }, changed: ['cipher'], out: '', note: 'XOR: 01000001 ^ 01011010 = 00011011 (27). Bisa dibalik dengan XOR kunci sama.' },
        { line: 4, vars: { pixel_r: ['int', '200 (11001000)'], pesan_byte: ['int', '65 (01000001)'], key_byte: ['int', '90 (01011010)'], cipher: ['int', '27 (00011011)'], bit_rahasia: ['int', '1'] }, changed: ['bit_rahasia'], out: '', note: 'Mask & 1 mengambil bit paling kanan (LSB) dari cipher.' },
        { line: 5, vars: { pixel_r: ['int', '200 (11001000)'], pesan_byte: ['int', '65 (01000001)'], key_byte: ['int', '90 (01011010)'], cipher: ['int', '27 (00011011)'], bit_rahasia: ['int', '1'], pixel_baru: ['int', '201 (11001001)'] }, changed: ['pixel_baru'], out: '', note: '0xFE mengosongkan bit akhir lalu OR | 1 menyisipkan bit rahasia. Beda warna hanya +1!' },
        { line: 6, vars: { pixel_r: ['int', '200 (11001000)'], pesan_byte: ['int', '65 (01000001)'], key_byte: ['int', '90 (01011010)'], cipher: ['int', '27 (00011011)'], bit_rahasia: ['int', '1'], pixel_baru: ['int', '201 (11001001)'] }, changed: [], out: 'R: 200 -> 201', note: 'Wajib disimpan lossless (PNG) agar perubahan +1 tidak rusak oleh kompresi JPG.' }
      ]
    },
    {
      id: 'uas-modular',
      label: 'Modular & Diagonal (UAS)',
      code: [
        'import math',
        'def hitung_luas(p, l):',
        '    return p * l',
        'def luas_dari_diagonal(d, s):',
        '    if s <= 0 or d <= s: raise ValueError("d harus > s > 0")',
        '    sisi_lain = math.sqrt((d - s) * (d + s))',
        '    return hitung_luas(s, sisi_lain)',
        'hasil = luas_dari_diagonal(5.0, 3.0)',
        'print(f"Luas = {hasil:.1f}")'
      ],
      steps: [
        { line: 0, vars: { math: ['module', '<module math>'] }, changed: ['math'], out: '', note: 'Mengimpor modul standar math untuk akar kuadrat (sqrt).' },
        { line: 1, vars: { math: ['module', '<module math>'], hitung_luas: ['function', '<fn hitung_luas(p, l)>'] }, changed: ['hitung_luas'], out: '', note: 'Mendefinisikan pure function hitung_luas: hanya menghitung dan mengembalikan nilai lewat return.' },
        { line: 3, vars: { math: ['module', '<module math>'], hitung_luas: ['function', '<fn hitung_luas(p, l)>'], luas_dari_diagonal: ['function', '<fn luas_dari_diagonal(d, s)>'] }, changed: ['luas_dari_diagonal'], out: '', note: 'Mendefinisikan fungsi pembungkus geometri yang akan memanggil ulang hitung_luas (DRY).' },
        { line: 7, vars: { d: ['float (lokal)', '5.0'], s: ['float (lokal)', '3.0'] }, changed: ['d', 's'], out: '', note: 'Memanggil luas_dari_diagonal(5.0, 3.0) dengan masukan bertipe float.' },
        { line: 4, vars: { d: ['float (lokal)', '5.0'], s: ['float (lokal)', '3.0'] }, changed: [], out: '', note: 'Validasi geometri lolos: s = 3.0 > 0 dan diagonal d = 5.0 > s = 3.0.' },
        { line: 5, vars: { d: ['float (lokal)', '5.0'], s: ['float (lokal)', '3.0'], sisi_lain: ['float (lokal)', '4.0'] }, changed: ['sisi_lain'], out: '', note: 'Faktorisasi (5-3)*(5+3) = 2*8 = 16 -> sqrt(16) = 4.0 (lebih tahan overflow dibanding d**2 - s**2).' },
        { line: 2, vars: { p: ['float (lokal)', '3.0'], l: ['float (lokal)', '4.0'] }, changed: ['p', 'l'], out: '', note: 'Komposisi fungsi: hitung_luas(3.0, 4.0) mengembalikan 12.0 lewat return (bukan print).' },
        { line: 6, vars: { d: ['float (lokal)', '5.0'], s: ['float (lokal)', '3.0'], sisi_lain: ['float (lokal)', '4.0'] }, changed: [], out: '', note: 'luas_dari_diagonal meneruskan nilai return 12.0 ke pemanggil.' },
        { line: 7, vars: { hasil: ['float', '12.0'] }, changed: ['hasil'], out: '', note: 'Nilai 12.0 tertampung di variabel hasil dan siap diolah ulang atau diuji dengan assert.' },
        { line: 8, vars: { hasil: ['float', '12.0'] }, changed: [], out: 'Luas = 12.0', note: 'Lapisan output terpisah dari komputasi: print() hanya dijalankan di pemanggil.' }
      ]
    }
  ];

  const state = {
    presetId: 'kasir',
    stepIdx: 0,
    playing: false,
    speedMs: 1200,
    timerId: null
  };

  function getPreset() {
    return PRESETS.find(p => p.id === state.presetId) || PRESETS[0];
  }

  function stopAuto(el) {
    state.playing = false;
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    if (el) {
      const btn = el.querySelector('[data-ap-play]');
      if (btn) btn.textContent = '▶ Auto-Play';
    }
  }

  function startAuto(el) {
    stopAuto(el);
    state.playing = true;
    state.timerId = setInterval(() => {
      if (!el.isConnected) {
        stopAuto(null);
        return;
      }
      const p = getPreset();
      if (state.stepIdx < p.steps.length - 1) {
        state.stepIdx++;
        render(el);
      } else {
        stopAuto(el);
      }
    }, state.speedMs);
  }

  function render(el) {
    const p = getPreset();
    const step = p.steps[state.stepIdx] || p.steps[0];
    const outs = p.steps.slice(0, state.stepIdx + 1).map(s => s.out).filter(Boolean);
    const varKeys = Object.keys(step.vars);

    el.innerHTML = `
      <div class="plab-shell">
        <div class="plab-presets">
          ${PRESETS.map(it => `<button type="button" class="plab-chip-btn ${it.id === p.id ? 'active' : ''}" data-ap-preset="${esc(it.id)}">${esc(it.label)}</button>`).join('')}
        </div>

        <div class="plab-toolbar">
          <button type="button" class="btn sm" data-ap-reset="1">⏮ Reset</button>
          <button type="button" class="btn sm" data-ap-prev="1" ${state.stepIdx <= 0 ? 'disabled' : ''}>◀ Prev</button>
          <button type="button" class="btn primary sm" data-ap-next="1" ${state.stepIdx >= p.steps.length - 1 ? 'disabled' : ''}>▶ Next</button>
          <button type="button" class="btn soft sm" data-ap-play="1">${state.playing ? '⏸ Pause' : '▶ Auto-Play'}</button>
          <select class="plab-select" data-ap-speed="1" aria-label="Kecepatan Auto-Play">
            <option value="600" ${state.speedMs === 600 ? 'selected' : ''}>Cepat (0,6 dtk)</option>
            <option value="1200" ${state.speedMs === 1200 ? 'selected' : ''}>Normal (1,2 dtk)</option>
            <option value="2000" ${state.speedMs === 2000 ? 'selected' : ''}>Lambat (2,0 dtk)</option>
          </select>
          <span class="status-chip">Langkah ${state.stepIdx + 1} / ${p.steps.length}</span>
        </div>

        <div class="plab-grid asymmetric">
          <div class="plab-panel">
            <h4><span>🐍 Kode Python (Klik baris untuk lompat)</span></h4>
            <div class="plab-code-box">
              ${p.code.map((ln, idx) => `
                <div class="plab-code-line ${step.line === idx ? 'active' : ''}" data-ap-line="${idx}">
                  <span class="plab-ln">${idx + 1}</span>
                  <span>${esc(ln)}</span>
                </div>
              `).join('')}
            </div>
            <div class="note-bar" style="margin-top:0;">💡 <strong>Baris ${step.line + 1}:</strong> ${esc(step.note)}</div>
          </div>

          <div class="plab-panel">
            <h4><span>📦 Variabel Memori</span><span style="font-size:11.5px;color:var(--muted);">${varKeys.length} aktif</span></h4>
            <div class="plab-var-grid">
              ${varKeys.length ? varKeys.map(k => {
                const [tp, val] = step.vars[k];
                const ch = step.changed.includes(k);
                return `
                  <div class="plab-var-card ${ch ? 'changed' : ''}">
                    <div class="plab-var-name">${esc(k)}</div>
                    <div class="plab-var-type">${esc(tp)}</div>
                    <div class="plab-var-val">${esc(val)}</div>
                  </div>
                `;
              }).join('') : '<div style="font-size:12px;color:var(--muted);">Belum ada variabel.</div>'}
            </div>
            <h4 style="margin-top:4px;"><span>🖥️ Konsol Output</span></h4>
            <div class="plab-console">${outs.length ? esc(outs.join('\n')) : '(belum ada output)'}</div>
          </div>
        </div>
      </div>
    `;
  }

  function bindEvents(el) {
    if (el.__plabBound) return;
    el.__plabBound = true;

    el.addEventListener('click', e => {
      const presetBtn = e.target.closest('[data-ap-preset]');
      if (presetBtn) {
        stopAuto(el);
        state.presetId = presetBtn.getAttribute('data-ap-preset');
        state.stepIdx = 0;
        render(el);
        return;
      }
      const lineEl = e.target.closest('[data-ap-line]');
      if (lineEl) {
        const lineNo = Number(lineEl.getAttribute('data-ap-line'));
        const p = getPreset();
        const found = p.steps.findIndex(s => s.line === lineNo);
        if (found >= 0) {
          stopAuto(el);
          state.stepIdx = found;
          render(el);
        }
        return;
      }
      const btn = e.target.closest('button');
      if (!btn || !el.contains(btn)) return;
      const p = getPreset();
      if (btn.hasAttribute('data-ap-reset')) {
        stopAuto(el);
        state.stepIdx = 0;
        render(el);
      } else if (btn.hasAttribute('data-ap-prev')) {
        stopAuto(el);
        state.stepIdx = Math.max(0, state.stepIdx - 1);
        render(el);
      } else if (btn.hasAttribute('data-ap-next')) {
        stopAuto(el);
        state.stepIdx = Math.min(p.steps.length - 1, state.stepIdx + 1);
        render(el);
      } else if (btn.hasAttribute('data-ap-play')) {
        if (state.playing) {
          stopAuto(el);
        } else {
          if (state.stepIdx >= p.steps.length - 1) state.stepIdx = 0;
          startAuto(el);
          render(el);
        }
      }
    });

    el.addEventListener('change', e => {
      if (e.target.hasAttribute('data-ap-speed')) {
        state.speedMs = Number(e.target.value) || 1200;
        if (state.playing) startAuto(el);
      }
    });
  }

  window.PORTAL_LABS.register('algopro-tracer', {
    title: 'Python Step-by-Step Code Tracer',
    mount(el) {
      bindEvents(el);
      render(el);
    }
  });
})();
