(function () {
  'use strict';

  const esc = v => (window.PortalSecurity ? window.PortalSecurity.esc(v) : String(v ?? ''));
  const safeHex = (v, fb) => (/^#[0-9a-f]{6}$/i.test(String(v || '').trim()) ? String(v).trim().toUpperCase() : fb);

  const CHECKLIST = [
    'Segmentasi Demografi (usia, pekerjaan, kelas sosial, daya beli) sudah tertulis',
    'Segmentasi Geografi (lokasi/cakupan kota/desa) sudah jelas',
    'Segmentasi Psikografi (nilai hidup, gaya hidup, hobi) & Perilaku sudah dipetakan',
    'Triangulasi Observasi (pengguna, kompetitor sejenis, pengalaman produk) dilakukan',
    'Keyword utama (2–4 kata kunci) diturunkan dari hasil riset, bukan asal tebak',
    'Representasi warna menjelaskan keterkaitan tiap warna dengan keyword merek',
    'Proporsi palet warna (mis. aturan 60–30–10) & rasio kontras WCAG lulus AA',
    'Moodboard memuat fotografi, tipografi, suasana, dan referensi kemasan/media',
    'Logo memenuhi kriteria Sederhana, Unik, Mudah Diingat',
    'Logo memenuhi kriteria Serba Guna (tetap jelas di stempel, stiker, layar kecil)',
    'Logo memenuhi kriteria Sesuai Target Masyarakat & Tahan Lama',
    'Panduan GSM (versi warna/monokrom, area aman, ukuran minimum, font) tersedia'
  ];

  const state = {
    tab: 'palette',
    baseColor: '#D62828',
    fgColor: '#3D1E10',
    bgColor: '#FFF8EB',
    harmony: 'tahu',
    typo: { headline: 40, subhead: 18, body: 14, pad: 24 },
    checks: {}
  };

  function hexToRgb(hex) {
    const h = safeHex(hex, '#000000').slice(1);
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function rgbToHex(r, g, b) {
    const c = n => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return ('#' + c(r) + c(g) + c(b)).toUpperCase();
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return [h, s * 100, l * 100];
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;
    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return rgbToHex(255 * f(0), 255 * f(8), 255 * f(4));
  }

  function relLuminance(hex) {
    const [r, g, b] = hexToRgb(hex).map(v => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrastRatio(hex1, hex2) {
    const l1 = relLuminance(hex1), l2 = relLuminance(hex2);
    const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  }

  function getPaletteSwatches() {
    if (state.harmony === 'tahu') {
      return [
        { hex: '#FFF8EB', role: 'Background (60%)', name: 'Tofu Cream' },
        { hex: '#D62828', role: 'Primary Brand', name: 'Chili Red' },
        { hex: '#F7B801', role: 'Primary Accent (30%)', name: 'Golden Crispy' },
        { hex: '#F77F00', role: 'Secondary Accent (10%)', name: 'Warm Amber' },
        { hex: '#3D1E10', role: 'Text & Outline', name: 'Deep Soy Brown' }
      ];
    }
    const [h, s, l] = rgbToHsl(...hexToRgb(state.baseColor));
    if (state.harmony === 'mono') {
      return [
        { hex: hslToHex(h, s, Math.min(94, l + 36)), role: 'Latar Terang (60%)', name: 'Tint' },
        { hex: state.baseColor, role: 'Utama (30%)', name: 'Base' },
        { hex: hslToHex(h, s, Math.max(18, l - 16)), role: 'Aksen Gelap (10%)', name: 'Shade' },
        { hex: hslToHex(h, s * 0.5, 14), role: 'Teks Kontras', name: 'Ink' }
      ];
    }
    if (state.harmony === 'analog') {
      return [
        { hex: hslToHex(h - 30, s, l), role: 'Analog -30°', name: 'Left' },
        { hex: state.baseColor, role: 'Utama (0°)', name: 'Base' },
        { hex: hslToHex(h + 30, s, l), role: 'Analog +30°', name: 'Right' },
        { hex: hslToHex(h, s * 0.25, 96), role: 'Netral (60%)', name: 'Paper' }
      ];
    }
    if (state.harmony === 'comp') {
      return [
        { hex: hslToHex(h, s * 0.2, 96), role: 'Netral (60%)', name: 'Canvas' },
        { hex: state.baseColor, role: 'Utama (30%)', name: 'Base' },
        { hex: hslToHex(h + 180, s, l), role: 'Komplementer (10%)', name: 'Opp 180°' },
        { hex: hslToHex(h, s * 0.4, 14), role: 'Teks Utama', name: 'Ink' }
      ];
    }
    if (state.harmony === 'split') {
      return [
        { hex: state.baseColor, role: 'Utama', name: 'Base' },
        { hex: hslToHex(h + 150, s, l), role: 'Split +150°', name: 'Split A' },
        { hex: hslToHex(h + 210, s, l), role: 'Split +210°', name: 'Split B' },
        { hex: hslToHex(h, s * 0.2, 96), role: 'Netral (60%)', name: 'Canvas' }
      ];
    }
    return [
      { hex: state.baseColor, role: 'Triadik 0°', name: 'Base' },
      { hex: hslToHex(h + 120, s, l), role: 'Triadik +120°', name: 'Triad A' },
      { hex: hslToHex(h + 240, s, l), role: 'Triadik +240°', name: 'Triad B' },
      { hex: hslToHex(h, s * 0.18, 96), role: 'Netral (60%)', name: 'Canvas' }
    ];
  }

  function renderPaletteTab() {
    const swatches = getPaletteSwatches();
    const ratio = contrastRatio(state.fgColor, state.bgColor);
    const ratioTxt = ratio.toFixed(2);
    const grade = ratio >= 7 ? { lbl: 'AAA (Sangat Tajam)', cls: 'pass' }
      : (ratio >= 4.5 ? { lbl: 'AA Normal (Lulus)', cls: 'pass' }
      : (ratio >= 3 ? { lbl: 'AA Teks Besar Saja', cls: 'warn' } : { lbl: 'Gagal Kontras (< 3:1)', cls: 'fail' }));
    const fgTextOnBg = ratio >= 4.5 ? state.fgColor : state.fgColor;
    const isTahu = state.harmony === 'tahu';

    return `
      <div class="plab-presets">
        <button type="button" class="plab-chip-btn ${isTahu ? 'active' : ''}" data-dg-harmony="tahu">🌶️ Preset Tahu Boss</button>
        <button type="button" class="plab-chip-btn ${state.harmony === 'mono' ? 'active' : ''}" data-dg-harmony="mono">Monokromatik</button>
        <button type="button" class="plab-chip-btn ${state.harmony === 'analog' ? 'active' : ''}" data-dg-harmony="analog">Analogus</button>
        <button type="button" class="plab-chip-btn ${state.harmony === 'comp' ? 'active' : ''}" data-dg-harmony="comp">Komplementer</button>
        <button type="button" class="plab-chip-btn ${state.harmony === 'split' ? 'active' : ''}" data-dg-harmony="split">Split-Komplementer</button>
        <button type="button" class="plab-chip-btn ${state.harmony === 'triad' ? 'active' : ''}" data-dg-harmony="triad">Triadik</button>
      </div>
      <div class="plab-toolbar">
        <label style="font-size:12.5px;font-weight:700;display:flex;align-items:center;gap:6px;">Warna Utama:
          <input type="color" data-dg-color="base" value="${esc(state.baseColor)}" aria-label="Pilih warna utama" />
          <span class="plab-mono">${esc(state.baseColor)}</span>
        </label>
        <label style="font-size:12.5px;font-weight:700;display:flex;align-items:center;gap:6px;">Teks:
          <input type="color" data-dg-color="fg" value="${esc(state.fgColor)}" aria-label="Pilih warna teks" />
          <span class="plab-mono">${esc(state.fgColor)}</span>
        </label>
        <label style="font-size:12.5px;font-weight:700;display:flex;align-items:center;gap:6px;">Latar:
          <input type="color" data-dg-color="bg" value="${esc(state.bgColor)}" aria-label="Pilih warna latar" />
          <span class="plab-mono">${esc(state.bgColor)}</span>
        </label>
      </div>
      <div class="plab-swatch-row">
        ${swatches.map(sw => `
          <div class="plab-swatch-card">
            <div class="plab-swatch-color" style="background:${esc(sw.hex)};"></div>
            <div class="plab-swatch-meta"><strong>${esc(sw.hex)}</strong><span>${esc(sw.name)} • ${esc(sw.role)}</span></div>
          </div>
        `).join('')}
      </div>
      <div class="plab-grid">
        <div class="plab-panel">
          <h4><span>📐 Proporsi Aturan 60–30–10</span></h4>
          <div class="plab-ratio-bar">
            <div class="plab-ratio-seg" style="width:60%;background:${esc(isTahu ? '#FFF8EB' : swatches[0].hex)};color:#1f2937;">60% Dominan</div>
            <div class="plab-ratio-seg" style="width:30%;background:${esc(isTahu ? '#D62828' : state.baseColor)};color:#ffffff;">30% Brand</div>
            <div class="plab-ratio-seg" style="width:10%;background:${esc(isTahu ? '#F7B801' : swatches[2].hex)};color:#1f2937;">10%</div>
          </div>
          <div style="font-size:12.5px;color:var(--muted);">60% area netral menjaga ruang napas & keterbacaan menu/poster, 30% membangun identitas merek, dan 10% aksen mengarahkan mata ke tombol CTA / harga promo.</div>
        </div>
        <div class="plab-panel">
          <h4><span>👁️ Uji Kontras WCAG 2.1</span><span class="plab-contrast-badge ${grade.cls}">${esc(ratioTxt)}:1 • ${esc(grade.lbl)}</span></h4>
          <div style="background:${esc(state.bgColor)};color:${esc(fgTextOnBg)};padding:12px 14px;border-radius:10px;border:1px solid var(--border);">
            <div style="font-size:17px;font-weight:800;">Contoh Judul Menu / Poster</div>
            <div style="font-size:13px;margin-top:3px;">Teks harga & deskripsi wajib minimal 4,5:1 agar mudah dibaca dari jarak pandang pembeli.</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderTypoTab() {
    const t = state.typo;
    const scaleRatio = (t.headline / Math.max(10, t.body)).toFixed(2);
    const hierarchyOk = t.headline >= t.subhead * 1.35 && t.subhead >= t.body * 1.15;
    return `
      <div class="plab-grid asymmetric">
        <div class="plab-panel">
          <h4><span>🎚️ Kontrol Skala Tipografi</span><span class="plab-contrast-badge ${hierarchyOk ? 'pass' : 'warn'}">${hierarchyOk ? 'Hierarki Kuat' : 'Rasio Kurang Kontras'}</span></h4>
          <label style="font-size:12.5px;display:flex;flex-direction:column;gap:4px;">Headline (${t.headline}px)
            <input type="range" min="20" max="54" value="${t.headline}" data-dg-range="headline" />
          </label>
          <label style="font-size:12.5px;display:flex;flex-direction:column;gap:4px;">Subheading (${t.subhead}px)
            <input type="range" min="14" max="28" value="${t.subhead}" data-dg-range="subhead" />
          </label>
          <label style="font-size:12.5px;display:flex;flex-direction:column;gap:4px;">Body Copy (${t.body}px)
            <input type="range" min="11" max="20" value="${t.body}" data-dg-range="body" />
          </label>
          <label style="font-size:12.5px;display:flex;flex-direction:column;gap:4px;">Ruang Napas / Padding (${t.pad}px)
            <input type="range" min="8" max="44" value="${t.pad}" data-dg-range="pad" />
          </label>
          <div style="font-size:12px;color:var(--muted);">Rasio Headline : Body = <strong>${scaleRatio}×</strong> (poster yang mudah dipindai idealnya ≥ 2,2×).</div>
        </div>
        <div class="plab-poster-preview" style="background:${esc(state.bgColor)};color:${esc(state.fgColor)};padding:${t.pad}px;">
          <div style="font-size:11px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:${esc(state.baseColor)};">PROMO SEMESTER BARU • TI</div>
          <div style="font-size:${t.headline}px;font-weight:900;line-height:1.08;">Tahu Boss Renyah!</div>
          <div style="font-size:${t.subhead}px;font-weight:700;opacity:.9;">Menjaga Resep Asli Kebumen Sejak 2022</div>
          <div style="font-size:${t.body}px;line-height:1.5;opacity:.86;">Paket hemat mahasiswa mulai Rp10.000. Buka setiap hari di Gondang, Mulawarman.</div>
          <div><span style="display:inline-block;background:${esc(state.baseColor)};color:#ffffff;font-weight:800;font-size:${Math.max(12, t.body - 1)}px;padding:7px 14px;border-radius:999px;">Pesan Sekarang</span></div>
        </div>
      </div>
    `;
  }

  function renderChecklistTab() {
    const doneCount = CHECKLIST.filter((_, i) => state.checks[i]).length;
    const pct = Math.round((doneCount / CHECKLIST.length) * 100);
    return `
      <div class="plab-status-bar">
        <span>Skor Kesiapan Client/Project Brief & GSM: <strong>${doneCount}/${CHECKLIST.length} (${pct}%)</strong></span>
        <button type="button" class="plab-chip-btn" data-dg-reset-check="1">↺ Reset Checklist</button>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:var(--success);"></div></div>
      <div class="plab-grid">
        ${CHECKLIST.map((item, i) => {
          const on = Boolean(state.checks[i]);
          return `<button type="button" class="plab-check-item ${on ? 'done' : ''}" data-dg-check="${i}" style="text-align:left;width:100%;"><span>${on ? '✅' : '⬜'}</span><span>${esc(item)}</span></button>`;
        }).join('')}
      </div>
    `;
  }

  function render(el) {
    el.innerHTML = `
      <div class="plab-shell">
        <div class="plab-tabs">
          <button type="button" class="plab-tab ${state.tab === 'palette' ? 'active' : ''}" data-dg-tab="palette">🎨 Palet Harmoni & Kontras WCAG</button>
          <button type="button" class="plab-tab ${state.tab === 'typo' ? 'active' : ''}" data-dg-tab="typo">🔤 Hierarki Tipografi Poster</button>
          <button type="button" class="plab-tab ${state.tab === 'check' ? 'active' : ''}" data-dg-tab="check">✅ Audit Brief & 6 Kriteria Logo</button>
        </div>
        ${state.tab === 'palette' ? renderPaletteTab() : (state.tab === 'typo' ? renderTypoTab() : renderChecklistTab())}
      </div>
    `;
  }

  function bindEvents(el) {
    if (el.__plabBound) return;
    el.__plabBound = true;

    el.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn || !el.contains(btn)) return;
      if (btn.hasAttribute('data-dg-tab')) {
        state.tab = btn.getAttribute('data-dg-tab');
        render(el);
      } else if (btn.hasAttribute('data-dg-harmony')) {
        state.harmony = btn.getAttribute('data-dg-harmony');
        if (state.harmony === 'tahu') {
          state.baseColor = '#D62828';
          state.fgColor = '#3D1E10';
          state.bgColor = '#FFF8EB';
        }
        render(el);
      } else if (btn.hasAttribute('data-dg-check')) {
        const i = Number(btn.getAttribute('data-dg-check'));
        state.checks[i] = !state.checks[i];
        render(el);
      } else if (btn.hasAttribute('data-dg-reset-check')) {
        state.checks = {};
        render(el);
      }
    });

    el.addEventListener('input', e => {
      const t = e.target;
      if (t.hasAttribute('data-dg-color')) {
        const k = t.getAttribute('data-dg-color');
        const hex = safeHex(t.value, '#000000');
        if (k === 'base') { state.baseColor = hex; if (state.harmony === 'tahu') state.harmony = 'comp'; }
        else if (k === 'fg') state.fgColor = hex;
        else if (k === 'bg') state.bgColor = hex;
        render(el);
      } else if (t.hasAttribute('data-dg-range')) {
        const k = t.getAttribute('data-dg-range');
        if (k in state.typo) state.typo[k] = Number(t.value);
        render(el);
      }
    });
  }

  window.PORTAL_LABS.register('dgm-studio', {
    title: 'Brand, Color & Brief Studio',
    mount(el) {
      bindEvents(el);
      render(el);
    }
  });
})();
