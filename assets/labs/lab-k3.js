(function () {
  'use strict';

  const esc = v => (window.PortalSecurity ? window.PortalSecurity.esc(v) : String(v ?? ''));

  const HIRADC_PRESETS = [
    { id: 'lpg', label: 'LPG & Kompor Kos', l: 3, s: 4, hazard: 'Kebocoran selang LPG dan api terbuka di dapur kos berventilasi sempit.' },
    { id: 'floor', label: 'Lantai Mandi Licin', l: 4, s: 3, hazard: 'Genangan air sabun di lantai keramik tanpa keset anti-slip.' },
    { id: 'cable', label: 'Kabel Stop Kontak Menumpuk', l: 3, s: 4, hazard: 'Terminal listrik bertumpuk di jalur jalan rawan tersandung & korsleting.' },
    { id: 'oli', label: 'Genangan Oli Bengkel', l: 4, s: 3, hazard: 'Tumpahan oli di lantai bengkel tanpa rambu dan sepatu anti-slip memicu terpeleset.' },
    { id: 'ergo', label: 'Ergonomi Lab Komputer', l: 2, s: 2, hazard: 'Postur duduk membungkuk & tinggi monitor kurang pas selama praktikum panjang.' }
  ];

  const CONTROLS = [
    { id: 'elim', label: '1. Elimination (Hapus Bahaya)', weight: 0.85, desc: 'Menghilangkan sumber bahaya dari desain kerja.' },
    { id: 'sub', label: '2. Substitution (Ganti Lebih Aman)', weight: 0.65, desc: 'Mengganti alat/bahan berbahaya (mis. kabel SNI, bahan non-toksik).' },
    { id: 'eng', label: '3. Engineering Controls (Isolasi/Guard)', weight: 0.50, desc: 'Cable tray, ventilasi, katup pemutus otomatis, pelindung mesin.' },
    { id: 'adm', label: '4. Administration (SOP & Inspeksi)', weight: 0.30, desc: 'Aturan larangan sambung terminal, jadwal cek rutin, rambu.' },
    { id: 'trn', label: '5. Training (Pelatihan K3)', weight: 0.22, desc: 'Simulasi APAR, briefing keselamatan & kesadaran bahaya.' },
    { id: 'ppe', label: '6. PPE / APD (Pertahanan Terakhir)', weight: 0.15, desc: 'Sepatu safety, sarung tangan, helm (tidak menghapus sumber bahaya).' }
  ];

  const SOAC_CASES = [
    {
      id: 'bengkel',
      label: 'Teknisi Bengkel Terpeleset Oli',
      stages: [
        { k: '1. Lack of Control', d: 'Belum ada SOP pembersihan tumpahan oli berkala & pengawasan lemah.' },
        { k: '2. Basic Causes', d: 'Mesin bocor belum diservis, pencahayaan kurang, teknisi terburu-buru.' },
        { k: '3. Immediate Causes', d: 'Genangan oli di lantai & berjalan tanpa sepatu anti-slip.' },
        { k: '4. Incident', d: 'Kontak tubuh terpeleset ke lantai dan tangan terbentur rangka mesin.' },
        { k: '5. Loss', d: 'Cedera rawat 5 hari (People) dan penundaan order pelanggan (Process).' }
      ]
    },
    {
      id: 'lab',
      label: 'Korsleting Lab Komputer',
      stages: [
        { k: '1. Lack of Control', d: 'Tidak ada inspeksi instalasi kelistrikan berkala & aturan beban stop kontak.' },
        { k: '2. Basic Causes', d: 'Pengadaan terminal murah non-SNI & kebiasaan mencabut kabel tergesa.' },
        { k: '3. Immediate Causes', d: 'Steker menumpuk panas di atas jalur jalan mahasiswa.' },
        { k: '4. Incident', d: 'Busur api/korsleting membakar isolasi kabel dekat meja komputer.' },
        { k: '5. Loss', d: 'Bahaya luka bakar/asap (People), kerusakan PC lab (Property), praktikum berhenti (Process).' }
      ]
    }
  ];

  const NOISE_ZONES = [
    { name: 'Ruang Terbuka Hijau (RTH)', max: 50 },
    { name: 'Perumahan, RS, Sekolah & Ibadah', max: 55 },
    { name: 'Pemerintahan & Cagar Budaya', max: 60 },
    { name: 'Perkantoran & Perdagangan', max: 65 },
    { name: 'Industri & Transportasi', max: 70 }
  ];

  const AI_CASES = [
    {
      id: 'a1',
      title: 'Deepfake Manipulasi Politik',
      desc: 'Klien meminta model sintesis suara & wajah untuk menyebarkan pernyataan palsu kandidat saat kampanye.',
      ans: 'reject',
      cite: 'Pasal 5 melarang deepfake penipuan, pencemaran nama baik, dan manipulasi politik.'
    },
    {
      id: 'a2',
      title: 'Pengawasan Wajah Massal Tanpa Izin',
      desc: 'Pemasangan kamera pengenal wajah warga di ruang publik tanpa dasar hukum maupun transparansi retensi data.',
      ans: 'reject',
      cite: 'Pasal 5 melarang pengawasan massal ilegal; melanggar UU PDP No. 27/2022.'
    },
    {
      id: 'a3',
      title: 'Deteksi Dini Penyakit Paru (Rontgen)',
      desc: 'Sistem AI membantu dokter menyaring citra rontgen untuk mempercepat diagnosis awal pasien.',
      ans: 'assess',
      cite: 'Pasal 4: termasuk AI berisiko tinggi (kesehatan) sehingga wajib uji dampak, akurasi, dan pengawasan dokter.'
    },
    {
      id: 'a4',
      title: 'AI Seleksi Lamaran Kerja',
      desc: 'Model otomatis memberi skor pelamar dari data historis yang ternyata timpang terhadap gender tertentu.',
      ans: 'assess',
      cite: 'Pasal 4 & nilai Keadilan: memengaruhi akses kerja sehingga wajib audit bias dan penilaian dampak sebelum dipakai.'
    },
    {
      id: 'a5',
      title: 'Chatbot Jadwal Ruang Kuliah',
      desc: 'Bot publik menjawab jadwal ruangan & tautan kalender akademik kampus tanpa mengumpulkan data sensitif.',
      ans: 'allow',
      cite: 'Risiko rendah; tetap terapkan Transparansi bahwa jawaban berasal dari sistem otomatis (SE Menkominfo No. 9/2023).'
    }
  ];

  const AI_VERDICTS = [
    { id: 'reject', label: '🚫 Wajib Ditolak (Pasal 5)' },
    { id: 'assess', label: '⚖️ Uji Dampak Risiko Tinggi (Pasal 4)' },
    { id: 'allow', label: '✅ Layak + Transparansi' }
  ];

  const state = {
    tab: 'hiradc',
    l: 3,
    s: 4,
    hazardText: HIRADC_PRESETS[0].hazard,
    activeControls: { eng: true },
    soacCase: 'bengkel',
    brokenStage: 0,
    directCost: 10,
    noiseDb: 58,
    aiPicks: {}
  };

  function riskBand(score) {
    if (score >= 16) return { label: 'Ekstrem', cls: 'ext', badge: 'err' };
    if (score >= 10) return { label: 'Tinggi', cls: 'high', badge: 'warn' };
    if (score >= 5) return { label: 'Sedang', cls: 'med', badge: 'info' };
    return { label: 'Rendah', cls: 'low', badge: 'ok' };
  }

  function calcResidualScore(initialScore) {
    let remaining = 1;
    let onlyPpe = true;
    let anySelected = false;
    CONTROLS.forEach(c => {
      if (state.activeControls[c.id]) {
        anySelected = true;
        if (c.id !== 'ppe') onlyPpe = false;
        remaining *= (1 - c.weight);
      }
    });
    const raw = anySelected ? Math.max(1, Math.round(initialScore * remaining)) : initialScore;
    return { residual: raw, onlyPpe: anySelected && onlyPpe, anySelected };
  }

  function renderHiradcTab() {
    const initial = state.l * state.s;
    const initBand = riskBand(initial);
    const { residual, onlyPpe } = calcResidualScore(initial);
    const resBand = riskBand(residual);
    const rows = [5, 4, 3, 2, 1];
    const cols = [1, 2, 3, 4, 5];

    return `
      <div class="plab-presets">
        <span style="font-size:12px;font-weight:700;color:var(--muted);align-self:center;">Preset Bahaya:</span>
        ${HIRADC_PRESETS.map(p => {
          const active = state.l === p.l && state.s === p.s && state.hazardText === p.hazard;
          return `<button type="button" class="plab-chip-btn ${active ? 'active' : ''}" data-k3-preset="${esc(p.id)}">${esc(p.label)} (${p.l}×${p.s})</button>`;
        }).join('')}
      </div>

      <div class="plab-grid asymmetric">
        <div class="plab-panel">
          <h4>
            <span>📊 Matriks Risiko HIRADC 5×5</span>
            <span class="plab-badge ${initBand.badge}">Awal: ${initial} (${initBand.label})</span>
          </h4>
          <div style="font-size:12.5px;color:var(--muted);">${esc(state.hazardText)}</div>
          <div class="plab-matrix-scroll">
            <table class="plab-matrix-table" aria-label="Matriks risiko 5 kali 5">
              <thead>
                <tr>
                  <th>L \\ S</th>
                  ${cols.map(c => `<th>S=${c}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => `
                  <tr>
                    <th>L=${r}</th>
                    ${cols.map(c => {
                      const val = r * c;
                      const b = riskBand(val);
                      const sel = state.l === r && state.s === c;
                      return `<td><button type="button" class="plab-mx-btn ${b.cls} ${sel ? 'selected' : ''}" data-k3-cell="${r}x${c}" title="Likelihood ${r} × Severity ${c} = ${val} (${b.label})">${val}</button></td>`;
                    }).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div style="font-size:11.5px;color:var(--muted);">Skala: 1–4 Rendah (Hijau) • 5–9 Sedang (Kuning) • 10–15 Tinggi (Oranye) • 16–25 Ekstrem (Merah).</div>
        </div>

        <div class="plab-panel">
          <h4>
            <span>🛡️ 6 Tingkat Hierarki Pengendalian</span>
            <span class="plab-badge ${resBand.badge}">Sisa: ${residual} (${resBand.label})</span>
          </h4>
          <div class="plab-status-bar">
            <span>Risiko Awal <strong>${initial}</strong> → Risiko Sisa <strong>${residual}</strong></span>
            <strong>Turun ${initial - residual} poin</strong>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${CONTROLS.map(c => {
              const on = Boolean(state.activeControls[c.id]);
              return `
                <label class="plab-check-item ${on ? 'done' : ''}">
                  <input type="checkbox" data-k3-ctrl="${esc(c.id)}" ${on ? 'checked' : ''} />
                  <div>
                    <strong>${esc(c.label)}</strong>
                    <div style="font-size:11.5px;color:var(--muted);">${esc(c.desc)}</div>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
          ${onlyPpe ? `<div class="callout-box warn" style="padding:9px 11px;font-size:12.5px;">⚠️ <strong>Peringatan Ujian:</strong> PPE/APD adalah pertahanan terakhir (efektivitas paling rendah). Kombinasikan dengan kontrol di atasnya (Elimination/Substitution/Engineering/Administration).</div>` : ''}
        </div>
      </div>
    `;
  }

  function renderSoacTab() {
    const curCase = SOAC_CASES.find(c => c.id === state.soacCase) || SOAC_CASES[0];
    const hiddenLow = state.directCost * 5;
    const hiddenHigh = state.directCost * 10;

    return `
      <div class="plab-panel">
        <h4>
          <span>🧱 Simulator Domino SOAC (Klik Tahap untuk Memutus Rantai)</span>
          ${state.brokenStage > 0
            ? `<span class="plab-badge ok">Diputus di Tahap ${state.brokenStage} → Loss Dicegah!</span>`
            : `<span class="plab-badge err">Rantai Utuh → Kecelakaan Terjadi</span>`}
        </h4>
        <div class="plab-presets">
          ${SOAC_CASES.map(c => `
            <button type="button" class="plab-chip-btn ${state.soacCase === c.id ? 'active' : ''}" data-k3-soac-case="${esc(c.id)}">${esc(c.label)}</button>
          `).join('')}
          <button type="button" class="plab-chip-btn" data-k3-break="0">↺ Reset Rantai</button>
        </div>
        <div class="plab-domino-row">
          ${curCase.stages.map((st, idx) => {
            const num = idx + 1;
            let cls = 'fallen';
            let tag = 'Jatuh';
            if (state.brokenStage > 0) {
              if (num === state.brokenStage) { cls = 'broken'; tag = '✓ Diputus'; }
              else if (num > state.brokenStage) { cls = 'saved'; tag = '🛡 Aman'; }
            }
            return `
              <button type="button" class="plab-domino-card ${cls}" data-k3-break="${num}">
                <span class="plab-badge ${cls === 'broken' ? 'ok' : cls === 'saved' ? 'info' : 'err'}">${tag}</span>
                <strong>${esc(st.k)}</strong>
                <span style="color:var(--muted);line-height:1.35;">${esc(st.d)}</span>
              </button>
            `;
          }).join('')}
        </div>
        <div class="note-bar" style="margin-top:0;">
          Prinsip OHSAS 18001: memutus rantai pada <strong>Tahap 1 (Lack of Control)</strong> atau <strong>Tahap 2 (Basic Causes)</strong> jauh lebih efektif dibanding menyalahkan pekerja di Tahap 3.
        </div>
      </div>

      <div class="plab-panel">
        <h4>
          <span>🧊 Kalkulator Fenomena Gunung Es (Ice Rock Phenomenon)</span>
          <span class="plab-badge info">Rasio $10 terlihat : $50+ tersembunyi</span>
        </h4>
        <label class="plab-mini-lbl">Biaya Terlihat / Diasuransikan (Medis & Kompensasi): <strong>$${state.directCost}</strong> (dalam ribuan / skala contoh)
          <input type="range" min="5" max="100" step="5" value="${state.directCost}" data-k3-cost="1" />
        </label>
        <div class="plab-ice-bar">
          <div class="plab-ice-tip">$${state.directCost}</div>
          <div class="plab-ice-hid">$${hiddenLow}–$${hiddenHigh}+ Tersembunyi</div>
        </div>
        <div class="plab-grid three">
          <div class="plab-status-bar" style="flex-direction:column;align-items:flex-start;">
            <span style="font-size:11.5px;">Biaya Terlihat (Medis)</span>
            <strong>$${state.directCost}</strong>
          </div>
          <div class="plab-status-bar" style="flex-direction:column;align-items:flex-start;">
            <span style="font-size:11.5px;">Estimasi Tersembunyi (5ז10×)</span>
            <strong>$${hiddenLow} – $${hiddenHigh}</strong>
          </div>
          <div class="plab-status-bar" style="flex-direction:column;align-items:flex-start;">
            <span style="font-size:11.5px;">Total Dampak Ekonomi</span>
            <strong>$${state.directCost + hiddenLow} – $${state.directCost + hiddenHigh}</strong>
          </div>
        </div>
        <div style="font-size:12.5px;color:var(--muted);">Komponen tersembunyi: kerusakan alat/gedung, penundaan jadwal produksi, waktu investigasi, biaya hukum, lembur pengganti, hingga hilangnya reputasi (loss of goodwill).</div>
      </div>
    `;
  }

  function renderEthicsTab() {
    let score = 0;
    let answered = 0;
    AI_CASES.forEach(ac => {
      if (state.aiPicks[ac.id]) {
        answered++;
        if (state.aiPicks[ac.id] === ac.ans) score++;
      }
    });

    return `
      <div class="plab-panel">
        <h4>
          <span>🔊 Uji Baku Tingkat Kebisingan (Kep-48/MENLH/11/1996)</span>
          <span class="plab-badge info">${state.noiseDb} dB(A)</span>
        </h4>
        <label class="plab-mini-lbl">Geser intensitas kebisingan di lokasi kerja: <strong>${state.noiseDb} dB(A)</strong>
          <input type="range" min="40" max="85" step="1" value="${state.noiseDb}" data-k3-noise="1" />
        </label>
        <div class="plab-zone-grid">
          ${NOISE_ZONES.map(z => {
            const ok = state.noiseDb <= z.max;
            return `
              <div class="plab-zone-card ${ok ? 'ok' : 'over'}">
                <div style="display:flex;justify-content:space-between;gap:6px;align-items:center;">
                  <strong>${esc(z.name)}</strong>
                  <span class="plab-badge ${ok ? 'ok' : 'err'}">${ok ? 'Aman' : 'Melebihi'}</span>
                </div>
                <span style="color:var(--muted);">Batas maks: <strong>${z.max} dB(A)</strong></span>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="plab-status-bar">
        <span>Audit 5 kasus berdasarkan <strong>Kode Etik AI/ML Engineer</strong> (UU PDP No. 27/2022 & SE Menkominfo No. 9/2023).</span>
        <strong>Skor Audit: ${score} / ${AI_CASES.length} (${answered} dijawab)</strong>
      </div>

      <div class="plab-grid">
        ${AI_CASES.map(ac => {
          const picked = state.aiPicks[ac.id] || '';
          const ok = picked && picked === ac.ans;
          return `
            <div class="plab-panel">
              <h4>
                <span>${esc(ac.title)}</span>
                ${picked ? `<span class="plab-badge ${ok ? 'ok' : 'err'}">${ok ? '✓ Tepat' : '✕ Tinjau Ulang'}</span>` : ''}
              </h4>
              <p style="margin:0;font-size:13px;color:var(--muted);">${esc(ac.desc)}</p>
              <div class="plab-presets">
                ${AI_VERDICTS.map(v => `
                  <button type="button" class="plab-chip-btn ${picked === v.id ? 'active' : ''}" data-k3-ai-pick="${esc(ac.id)}" data-k3-ai-val="${esc(v.id)}">${esc(v.label)}</button>
                `).join('')}
              </div>
              ${picked ? `<div class="note-bar" style="margin-top:0;">${esc(ac.cite)}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function render(el) {
    el.innerHTML = `
      <div class="plab-shell">
        <div class="plab-tabs" role="tablist">
          <button type="button" class="plab-tab ${state.tab === 'hiradc' ? 'active' : ''}" data-k3-tab="hiradc">📊 HIRADC 5×5 & Hierarki</button>
          <button type="button" class="plab-tab ${state.tab === 'soac' ? 'active' : ''}" data-k3-tab="soac">🧱 Domino SOAC & Gunung Es</button>
          <button type="button" class="plab-tab ${state.tab === 'ethics' ? 'active' : ''}" data-k3-tab="ethics">⚖️ Kebisingan & Etika AI/ML</button>
        </div>
        ${state.tab === 'hiradc' ? renderHiradcTab() : state.tab === 'soac' ? renderSoacTab() : renderEthicsTab()}
      </div>
    `;
  }

  function bindEvents(el) {
    if (el.getAttribute('data-k3-bound') === '1') return;
    el.setAttribute('data-k3-bound', '1');

    el.addEventListener('click', e => {
      const t = e.target.closest('button');
      if (!t) return;

      if (t.hasAttribute('data-k3-tab')) {
        state.tab = t.getAttribute('data-k3-tab');
        render(el);
      } else if (t.hasAttribute('data-k3-preset')) {
        const p = HIRADC_PRESETS.find(item => item.id === t.getAttribute('data-k3-preset'));
        if (p) {
          state.l = p.l;
          state.s = p.s;
          state.hazardText = p.hazard;
          render(el);
        }
      } else if (t.hasAttribute('data-k3-cell')) {
        const parts = t.getAttribute('data-k3-cell').split('x');
        state.l = Math.max(1, Math.min(5, Number(parts[0])));
        state.s = Math.max(1, Math.min(5, Number(parts[1])));
        render(el);
      } else if (t.hasAttribute('data-k3-soac-case')) {
        state.soacCase = t.getAttribute('data-k3-soac-case');
        state.brokenStage = 0;
        render(el);
      } else if (t.hasAttribute('data-k3-break')) {
        state.brokenStage = Number(t.getAttribute('data-k3-break'));
        render(el);
      } else if (t.hasAttribute('data-k3-ai-pick')) {
        const id = t.getAttribute('data-k3-ai-pick');
        state.aiPicks[id] = t.getAttribute('data-k3-ai-val');
        render(el);
      }
    });

    el.addEventListener('change', e => {
      const t = e.target;
      if (t.hasAttribute('data-k3-ctrl')) {
        state.activeControls[t.getAttribute('data-k3-ctrl')] = Boolean(t.checked);
        render(el);
      }
    });

    el.addEventListener('input', e => {
      const t = e.target;
      if (t.hasAttribute('data-k3-cost')) {
        state.directCost = Number(t.value);
        render(el);
      } else if (t.hasAttribute('data-k3-noise')) {
        state.noiseDb = Number(t.value);
        render(el);
      }
    });
  }

  window.PORTAL_LABS.register('k3-studio', {
    title: 'Lab HIRADC 5×5, Domino SOAC, Kebisingan & Etika AI',
    mount(el) {
      bindEvents(el);
      render(el);
    }
  });
})();
