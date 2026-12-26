(function () {
  'use strict';

  const esc = v => (window.PortalSecurity ? window.PortalSecurity.esc(v) : String(v ?? ''));

  const CASES = [
    {
      label: 'Catatan #14 (Koherensi)',
      source: 'Catatan Bab 3.2',
      tokens: ['Saya', 'sudah baca', 'buku itu', 'hingga tamat.'],
      badIdx: 1,
      cat: 'Koherensi (Aspek + Kata Kerja Tanggap)',
      fix: 'sudah membaca',
      why: 'Keterangan aspek "sudah" tidak boleh langsung menempel pada bentuk pasif "baca". Perbaikan: "Saya sudah membaca buku itu..." atau "Sudah saya baca buku itu...".'
    },
    {
      label: 'Catatan #12 (Koherensi)',
      source: 'Catatan Bab 3.2',
      tokens: ['Banyak para penderita korban', 'perang yang', 'mengalami goncangan jiwa.'],
      badIdx: 0,
      cat: 'Koherensi (Makna Tumpang Tindih / Pleonasme)',
      fix: 'Banyak korban',
      why: '"Banyak", "para", "penderita", dan "korban" saling menumpuk jamak dan makna.'
    },
    {
      label: 'Catatan #11 (Preposisi)',
      source: 'Catatan Bab 3.2',
      tokens: ['Tindakannya', 'membahayakan', 'bagi', 'manusia.'],
      badIdx: 2,
      cat: 'Koherensi (Salah Kata Depan)',
      fix: '(hapus "bagi")',
      why: 'Verba transitif "membahayakan" langsung diikuti objek tanpa kata depan "bagi".'
    },
    {
      label: 'Catatan #25 (Paralelisme)',
      source: 'Catatan Bab 3.5',
      tokens: ['Tahap akhir meliputi', 'pengecatan,', 'memasang penerangan,', 'pengujian air,', 'dan pengaturan ruang.'],
      badIdx: 2,
      cat: 'Paralelisme (Bentuk Kata Tidak Sejajar)',
      fix: 'pemasangan penerangan,',
      why: 'Unsur lain memakai bentuk nomina (pe-...-an), sehingga "memasang" wajib disetarakan menjadi "pemasangan".'
    },
    {
      label: 'Catatan #28 (Paralelisme)',
      source: 'Catatan Bab 3.5',
      tokens: ['Pekerjaannya meliputi', 'pembelian buku,', 'membuat katalog,', 'dan mengaturnya.'],
      badIdx: 1,
      cat: 'Paralelisme (Campur Nomina & Verba)',
      fix: 'membeli buku, (atau ubah semua jadi nomina)',
      why: 'Pilih satu kelas kata konsisten: semua nomina (pembelian, pembuatan, pengaturan) atau semua verba (membeli, membuat, mengatur).'
    },
    {
      label: 'Catatan #33 (Penalaran)',
      source: 'Catatan Bab 3.6',
      tokens: ['Dalam musibah itu', 'banyak korban meninggal dunia,', 'tetapi mereka tidak melapor', 'pada camat setempat.'],
      badIdx: 2,
      cat: 'Penalaran (Logika Tidak Masuk Akal)',
      fix: 'keluarga korban melapor',
      why: 'Korban yang sudah meninggal dunia secara logika tidak mungkin melapor kepada camat.'
    },
    {
      label: 'TikTok #1 (EYD Kata & Tanda)',
      source: 'Tugas Analisis Ejaan',
      tokens: ['kemaren liat', 'di video lain,', 'ada ibu2 warga', 'Deket Situ.'],
      badIdx: 2,
      cat: 'EYD Bab II (Kata Ulang)',
      fix: 'ada ibu-ibu warga',
      why: 'Penulisan kata ulang resmi wajib menggunakan tanda hubung ("ibu-ibu"), bukan angka 2.'
    },
    {
      label: 'TikTok #3 (Awalan di-)',
      source: 'Tugas Analisis Ejaan',
      tokens: ['Yang salah motor,', 'tetapi yang', 'di salahin', 'mobil.'],
      badIdx: 2,
      cat: 'EYD Bab II (Imbuhan Pasif di-)',
      fix: 'disalahkan',
      why: 'Awalan pasif di- ditulis SERANGKAI dengan kata dasarnya dan gunakan akhiran baku -kan.'
    },
    {
      label: 'TikTok #4 (Preposisi di)',
      source: 'Tugas Analisis Ejaan',
      tokens: ['Jelas-jelas yang salah motor.', 'Mobil sudah', 'd jalurnya', 'saat mengerem.'],
      badIdx: 2,
      cat: 'EYD Bab II (Kata Depan di)',
      fix: 'di jalurnya',
      why: 'Kata depan penunjuk tempat "di" ditulis lengkap dan DIPISAH dari kata benda berikutnya.'
    },
    {
      label: 'TikTok #8 (Preposisi & Koma)',
      source: 'Tugas Analisis Ejaan',
      tokens: ['Saya mau', 'kesana', 'besok pagi', 'untuk memberi patok.'],
      badIdx: 1,
      cat: 'EYD Bab II (Preposisi ke)',
      fix: 'ke sana',
      why: 'Kata depan penunjuk arah "ke" harus dipisah dari kata tempat ("ke sana", "di sana").'
    }
  ];

  const ORDER_SETS = {
    makalah: {
      title: 'Sistematika Makalah (6 Bagian • Bab 5.2)',
      items: ['Judul', 'Abstrak', 'Pendahuluan', 'Tubuh Utama', 'Penutup', 'Daftar Pustaka']
    },
    proposal: {
      title: 'Pemetaan Proposal Ilmiah (7 Unsur • Bab 7.2)',
      items: [
        'Latar belakang masalah (BAB I)',
        'Perumusan masalah (BAB I)',
        'Tujuan & kegunaan (BAB I)',
        'Tinjauan pustaka & landasan teoretis (BAB II)',
        'Metodologi penelitian (BAB III)',
        'Administrasi penelitian (RAB & jadwal)',
        'Daftar pustaka / referensi (Rujukan BAB I–III)'
      ]
    }
  };

  const KBBI_ITEMS = [
    { q: 'Miniatur karya ilmiah (150–250 kata, struktur IMRaD + kata kunci) di awal artikel jurnal.', ans: 'Abstrak', exp: 'Abstrak bersifat self-contained untuk penyaringan & pengindeksan ilmiah.' },
    { q: 'Tulisan pengantar oleh penulis buku/naskah sendiri berisi tujuan penulisan & ucapan terima kasih.', ans: 'Prakata', exp: 'Menurut KBBI, Prakata (Preface) ditulis oleh penulisnya sendiri — hati-hati jangan tertukar dengan catatan awal.' },
    { q: 'Sambutan singkat di awal buku yang ditulis oleh pihak ketiga (pejabat, pembimbing, atau pakar).', ans: 'Kata Pengantar', exp: 'Menurut KBBI, Kata Pengantar (Foreword) ditulis oleh orang lain di luar penulis utama.' },
    { q: 'Pemendekan buku atau bab secara proporsional (10–20% panjang asli) tanpa format IMRaD atau kata kunci.', ans: 'Ringkasan', exp: 'Ringkasan mempertahankan urutan ide pokok asli dan fleksibel untuk teks umum/bisnis.' },
    { q: 'Dipakai di basis data IEEE Xplore / Scopus / SINTA agar pembaca langsung tahu metode & hasil penelitian.', ans: 'Abstrak', exp: 'Abstrak adalah ringkasan ilmiah standar untuk temu kembali informasi.' },
    { q: 'Membantu mahasiswa membuat resume 1 bab buku tebal sebelum ujian.', ans: 'Ringkasan', exp: 'Resume kuliah mengikuti alur linier bab asli sehingga tergolong ringkasan.' }
  ];

  const state = {
    tab: 'klinik',
    caseIdx: 0,
    pickedIdx: null,
    solved: {},
    orderMode: 'makalah',
    orderList: ['Daftar Pustaka', 'Pendahuluan', 'Abstrak', 'Penutup', 'Judul', 'Tubuh Utama'],
    orderChecked: false,
    kbbiAnswers: {}
  };

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    if (a.every((v, i) => v === arr[i]) && a.length > 1) {
      [a[0], a[1]] = [a[1], a[0]];
    }
    return a;
  }

  function renderKlinikTab() {
    const c = CASES[state.caseIdx];
    const solvedCnt = Object.keys(state.solved).length;
    const isHit = state.pickedIdx === c.badIdx;
    const isWrong = state.pickedIdx !== null && state.pickedIdx !== c.badIdx;

    return `
      <div class="plab-status-bar">
        <span>Soal <strong>${state.caseIdx + 1}/${CASES.length}</strong> • ${esc(c.label)}</span>
        <span class="status-chip ${solvedCnt === CASES.length ? 'ok' : ''}">Terdiagnosis: ${solvedCnt}/${CASES.length}</span>
      </div>
      <div class="plab-panel">
        <h4><span>Klik frasa/kata yang BERMASALAH:</span><span style="font-size:11.5px;color:var(--muted);">${esc(c.source)}</span></h4>
        <div class="plab-sentence-box">
          ${c.tokens.map((tok, i) => {
            let cls = '';
            if (state.pickedIdx !== null && i === c.badIdx && isHit) cls = 'hit-ok';
            else if (state.pickedIdx === i && isWrong) cls = 'hit-err';
            return `<button type="button" class="plab-token-btn ${cls}" data-bi-tok="${i}">${esc(tok)}</button>`;
          }).join('')}
        </div>
        ${isHit ? `
          <div class="callout-box success">
            <strong>✅ Tepat! ${esc(c.cat)}</strong>
            <div style="margin-top:4px;"><strong>Perbaikan baku:</strong> <code>${esc(c.fix)}</code></div>
            <div style="margin-top:4px;">${esc(c.why)}</div>
          </div>
        ` : (isWrong ? `<div class="callout-box warn"><strong>Belum tepat.</strong> Coba periksa kembali frasa lain yang melanggar kaidah ${esc(c.cat.split('(')[0].trim())}.</div>` : `<div class="note-bar" style="margin-top:0;">Pilih satu potongan teks di atas untuk melihat diagnosis dan bentuk bakunya.</div>`)}
        <div class="plab-toolbar" style="justify-content:space-between;">
          <button type="button" class="btn sm" data-bi-case="${Math.max(0, state.caseIdx - 1)}" ${state.caseIdx === 0 ? 'disabled' : ''}>← Kasus Sebelumnya</button>
          <div class="plab-presets">
            ${CASES.map((_, i) => `<button type="button" class="plab-chip-btn ${i === state.caseIdx ? 'active' : ''}" data-bi-case="${i}">${state.solved[i] ? '✓' : ''}${i + 1}</button>`).join('')}
          </div>
          <button type="button" class="btn primary sm" data-bi-case="${Math.min(CASES.length - 1, state.caseIdx + 1)}" ${state.caseIdx === CASES.length - 1 ? 'disabled' : ''}>Berikutnya →</button>
        </div>
      </div>
    `;
  }

  function renderOrderTab() {
    const target = ORDER_SETS[state.orderMode];
    let correctCnt = 0;
    state.orderList.forEach((it, i) => { if (it === target.items[i]) correctCnt++; });
    return `
      <div class="plab-toolbar">
        <button type="button" class="plab-chip-btn ${state.orderMode === 'makalah' ? 'active' : ''}" data-bi-omode="makalah">Makalah (6 bagian)</button>
        <button type="button" class="plab-chip-btn ${state.orderMode === 'proposal' ? 'active' : ''}" data-bi-omode="proposal">Proposal Ilmiah (7 unsur)</button>
        <button type="button" class="btn soft sm" data-bi-shuffle="1">🔀 Acak</button>
        <button type="button" class="btn primary sm" data-bi-check-order="1">✅ Periksa Urutan</button>
      </div>
      <div class="plab-panel">
        <h4><span>${esc(target.title)}</span>${state.orderChecked ? `<span class="status-chip ${correctCnt === target.items.length ? 'ok' : ''}">${correctCnt}/${target.items.length} benar</span>` : ''}</h4>
        <div class="plab-order-list">
          ${state.orderList.map((item, i) => {
            const cls = state.orderChecked ? (item === target.items[i] ? 'ok' : 'bad') : '';
            return `
              <div class="plab-order-item ${cls}">
                <span><strong>${i + 1}.</strong> ${esc(item)}</span>
                <span style="display:flex;gap:4px;">
                  <button type="button" class="btn sm" data-bi-move="${i}:-1" ${i === 0 ? 'disabled' : ''} aria-label="Naikkan">↑</button>
                  <button type="button" class="btn sm" data-bi-move="${i}:1" ${i === state.orderList.length - 1 ? 'disabled' : ''} aria-label="Turunkan">↓</button>
                </span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderKbbiTab() {
    const opts = ['Abstrak', 'Ringkasan', 'Kata Pengantar', 'Prakata'];
    const rightCnt = KBBI_ITEMS.filter((it, i) => state.kbbiAnswers[i] === it.ans).length;
    const ansCnt = Object.keys(state.kbbiAnswers).length;
    return `
      <div class="plab-status-bar">
        <span>Uji Cepat KBBI (Abstrak/Ringkasan & Kata Pengantar/Prakata)</span>
        <span class="status-chip ${rightCnt === KBBI_ITEMS.length ? 'ok' : ''}">Skor: ${rightCnt}/${ansCnt || KBBI_ITEMS.length}</span>
      </div>
      <div class="plab-grid">
        ${KBBI_ITEMS.map((it, i) => {
          const picked = state.kbbiAnswers[i];
          const ok = picked === it.ans;
          return `
            <div class="plab-panel">
              <div style="font-size:13px;font-weight:700;color:var(--text);">${i + 1}. ${esc(it.q)}</div>
              <div class="plab-presets">
                ${opts.map(op => {
                  let cls = '';
                  if (picked) {
                    if (op === it.ans) cls = 'active';
                  }
                  return `<button type="button" class="plab-chip-btn ${cls}" data-bi-kbbi="${i}:${esc(op)}">${esc(op)}</button>`;
                }).join('')}
              </div>
              ${picked ? `<div style="font-size:12px;color:${ok ? 'var(--success)' : 'var(--danger)'};"><strong>${ok ? '✅ Benar' : `❌ Kurang tepat (jawaban: ${it.ans})`}</strong> — ${esc(it.exp)}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function render(el) {
    el.innerHTML = `
      <div class="plab-shell">
        <div class="plab-tabs">
          <button type="button" class="plab-tab ${state.tab === 'klinik' ? 'active' : ''}" data-bi-tab="klinik">🩺 Klinik Kalimat Efektif & EYD</button>
          <button type="button" class="plab-tab ${state.tab === 'order' ? 'active' : ''}" data-bi-tab="order">📑 Urutkan Makalah & Proposal</button>
          <button type="button" class="plab-tab ${state.tab === 'kbbi' ? 'active' : ''}" data-bi-tab="kbbi">📚 Uji KBBI (Prakata & Abstrak)</button>
        </div>
        ${state.tab === 'klinik' ? renderKlinikTab() : (state.tab === 'order' ? renderOrderTab() : renderKbbiTab())}
      </div>
    `;
  }

  function bindEvents(el) {
    if (el.__plabBound) return;
    el.__plabBound = true;

    el.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn || !el.contains(btn)) return;
      if (btn.hasAttribute('data-bi-tab')) {
        state.tab = btn.getAttribute('data-bi-tab');
        render(el);
      } else if (btn.hasAttribute('data-bi-tok')) {
        const idx = Number(btn.getAttribute('data-bi-tok'));
        state.pickedIdx = idx;
        if (idx === CASES[state.caseIdx].badIdx) state.solved[state.caseIdx] = true;
        render(el);
      } else if (btn.hasAttribute('data-bi-case')) {
        state.caseIdx = Number(btn.getAttribute('data-bi-case'));
        state.pickedIdx = null;
        render(el);
      } else if (btn.hasAttribute('data-bi-omode')) {
        state.orderMode = btn.getAttribute('data-bi-omode');
        state.orderList = shuffleArray(ORDER_SETS[state.orderMode].items);
        state.orderChecked = false;
        render(el);
      } else if (btn.hasAttribute('data-bi-shuffle')) {
        state.orderList = shuffleArray(ORDER_SETS[state.orderMode].items);
        state.orderChecked = false;
        render(el);
      } else if (btn.hasAttribute('data-bi-check-order')) {
        state.orderChecked = true;
        render(el);
      } else if (btn.hasAttribute('data-bi-move')) {
        const [idxS, dirS] = btn.getAttribute('data-bi-move').split(':');
        const idx = Number(idxS), next = idx + Number(dirS);
        if (next >= 0 && next < state.orderList.length) {
          const tmp = state.orderList[idx];
          state.orderList[idx] = state.orderList[next];
          state.orderList[next] = tmp;
          state.orderChecked = false;
          render(el);
        }
      } else if (btn.hasAttribute('data-bi-kbbi')) {
        const raw = btn.getAttribute('data-bi-kbbi');
        const sep = raw.indexOf(':');
        const idx = Number(raw.slice(0, sep));
        const ans = raw.slice(sep + 1);
        state.kbbiAnswers[idx] = ans;
        render(el);
      }
    });
  }

  window.PORTAL_LABS.register('bindo-klinik', {
    title: 'Klinik Kalimat Efektif, EYD & Sistematika',
    mount(el) {
      bindEvents(el);
      render(el);
    }
  });
})();
