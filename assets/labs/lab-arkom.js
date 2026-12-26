(function () {
  'use strict';

  const esc = v => (window.PortalSecurity ? window.PortalSecurity.esc(v) : String(v ?? ''));
  const DIGITS = '0123456789ABCDEF';

  const BASE_PRESETS = [
    { label: '0,84375₁₀ (Tugas)', val: '0,84375', base: 10 },
    { label: '5,625₁₀ (Tugas)', val: '5,625', base: 10 },
    { label: 'AF3,79₁₆ (Tugas)', val: 'AF3,79', base: 16 },
    { label: '13,293₁₀ (UTS)', val: '13,293', base: 10 },
    { label: '110001111₂ (UTS)', val: '110001111', base: 2 },
    { label: 'EF₁₆ (UTS)', val: 'EF', base: 16 }
  ];

  const GATES = {
    AND: { label: 'AND (A · B)', expr: 'A · B', fn: (a, b) => a & b, inputs: 2 },
    OR: { label: 'OR (A + B)', expr: 'A + B', fn: (a, b) => a | b, inputs: 2 },
    NOT: { label: 'NOT (A\')', expr: "A'", fn: (a) => (a ? 0 : 1), inputs: 1 },
    NAND: { label: 'NAND ((A·B)\')', expr: "(A · B)'", fn: (a, b) => ((a & b) ? 0 : 1), inputs: 2 },
    NOR: { label: 'NOR ((A+B)\')', expr: "(A + B)'", fn: (a, b) => ((a | b) ? 0 : 1), inputs: 2 },
    XOR: { label: 'XOR (A ⊕ B)', expr: 'A ⊕ B', fn: (a, b) => a ^ b, inputs: 2 },
    XNOR: { label: 'XNOR ((A⊕B)\')', expr: "(A ⊕ B)'", fn: (a, b) => ((a ^ b) ? 0 : 1), inputs: 2 },
    CIRCUIT: { label: "f(x,y) = xy + x'y", expr: "x·y + x'·y (= y)", fn: (x, y) => (x & y) | ((x ? 0 : 1) & y), inputs: 2 }
  };

  const state = {
    tab: 'base',
    inputVal: 'AF3,79',
    base: 16,
    gate: 'XOR',
    inA: 1,
    inB: 0
  };

  function parseToDecimal(rawStr, base) {
    const clean = String(rawStr || '').trim().toUpperCase().replace(',', '.');
    if (!clean) return { ok: false, error: 'Masukkan bilangan terlebih dahulu.' };
    if (clean.split('.').length > 2) return { ok: false, error: 'Tanda koma/titik pecahan maksimal satu.' };
    const [intPart = '0', fracPart = ''] = clean.split('.');
    const validSet = DIGITS.slice(0, base);
    for (const ch of intPart + fracPart) {
      if (!validSet.includes(ch)) {
        return { ok: false, error: `Digit "${ch}" tidak valid untuk basis ${base}.` };
      }
    }
    const intVal = intPart ? parseInt(intPart, base) : 0;
    if (!Number.isSafeInteger(intVal) || intVal > 1e12) {
      return { ok: false, error: 'Nilai bilangan bulat terlalu besar (maks 10¹²).' };
    }
    let fracVal = 0;
    for (let i = 0; i < fracPart.length; i++) {
      fracVal += DIGITS.indexOf(fracPart[i]) / Math.pow(base, i + 1);
    }
    return { ok: true, intVal, fracVal, intStr: intPart || '0', fracStr: fracPart };
  }

  function convertIntWithSteps(n, targetBase) {
    if (n === 0) return { str: '0', steps: [{ q: 0, div: targetBase, next: 0, rem: '0' }] };
    let cur = n;
    const steps = [];
    const digits = [];
    while (cur > 0) {
      const rem = cur % targetBase;
      const next = Math.floor(cur / targetBase);
      steps.push({ q: cur, div: targetBase, next, rem: DIGITS[rem] });
      digits.unshift(DIGITS[rem]);
      cur = next;
    }
    return { str: digits.join(''), steps };
  }

  function convertFracWithSteps(frac, targetBase, maxDigits = 10) {
    if (frac === 0) return { str: '', steps: [], repeating: false };
    let cur = frac;
    const steps = [];
    const digits = [];
    const seen = new Map();
    let repeating = false;
    for (let i = 0; i < maxDigits && cur > 1e-12; i++) {
      const key = cur.toFixed(10);
      if (seen.has(key)) {
        repeating = true;
        break;
      }
      seen.set(key, i);
      const prod = Number((cur * targetBase).toPrecision(12));
      const d = Math.floor(prod + 1e-12);
      const rem = Number(Math.max(0, prod - d).toPrecision(12));
      steps.push({ cur: Number(cur.toPrecision(10)), mult: targetBase, prod, digit: DIGITS[d], rem });
      digits.push(DIGITS[d]);
      cur = rem;
    }
    return { str: digits.join(''), steps, repeating: repeating || cur > 1e-12 };
  }

  function formatFull(intStr, fracStr) {
    return fracStr ? `${intStr},${fracStr}` : intStr;
  }

  function groupBits(binStr, size, padLeft) {
    if (!binStr) return '';
    const rem = binStr.length % size;
    const padded = rem === 0 ? binStr : (padLeft ? '0'.repeat(size - rem) + binStr : binStr + '0'.repeat(size - rem));
    return padded.match(new RegExp(`.{1,${size}}`, 'g')).join(' ');
  }

  function renderBaseTab() {
    const parsed = parseToDecimal(state.inputVal, state.base);
    let cardsHtml = '';
    let stepsHtml = '';

    if (!parsed.ok) {
      cardsHtml = `<div class="import-error">${esc(parsed.error)}</div>`;
    } else {
      const binI = convertIntWithSteps(parsed.intVal, 2);
      const binF = convertFracWithSteps(parsed.fracVal, 2, 12);
      const octI = convertIntWithSteps(parsed.intVal, 8);
      const octF = convertFracWithSteps(parsed.fracVal, 8, 8);
      const hexI = convertIntWithSteps(parsed.intVal, 16);
      const hexF = convertFracWithSteps(parsed.fracVal, 16, 8);
      const decTotal = parsed.fracVal > 0
        ? String(Number((parsed.intVal + parsed.fracVal).toPrecision(12))).replace('.', ',')
        : String(parsed.intVal);

      const results = [
        { b: 10, label: 'Desimal (Basis 10)', val: decTotal },
        { b: 2, label: 'Biner (Basis 2)', val: formatFull(binI.str, binF.str) + (binF.repeating ? '…' : '') },
        { b: 8, label: 'Oktal (Basis 8)', val: formatFull(octI.str, octF.str) + (octF.repeating ? '…' : '') },
        { b: 16, label: 'Heksadesimal (Basis 16)', val: formatFull(hexI.str, hexF.str) + (hexF.repeating ? '…' : '') }
      ];

      cardsHtml = `
        <div class="plab-base-grid">
          ${results.map(r => `
            <div class="plab-base-card ${r.b === state.base ? 'source' : ''}">
              <div class="plab-base-lbl">${esc(r.label)}${r.b === state.base ? ' • Asal' : ''}</div>
              <div class="plab-base-val">${esc(r.val)}</div>
            </div>
          `).join('')}
        </div>
      `;

      const stepInt = state.base === 10 ? binI : convertIntWithSteps(parsed.intVal, state.base === 2 ? 16 : 2);
      const stepIntTarget = state.base === 10 ? 2 : (state.base === 2 ? 16 : 2);
      const stepFrac = binF;
      stepsHtml = `
        <div class="plab-grid">
          <div class="plab-panel">
            <h4><span>➗ Pembagian Berulang Bulat (→ Basis ${stepIntTarget})</span></h4>
            <div style="overflow-x:auto;">
              <table class="plab-step-table">
                <thead><tr><th>Nilai</th><th>÷ ${stepIntTarget}</th><th>Hasil</th><th>Sisa</th></tr></thead>
                <tbody>
                  ${stepInt.steps.map(s => `<tr><td>${s.q}</td><td>${s.div}</td><td>${s.next}</td><td><strong>${esc(s.rem)}</strong></td></tr>`).join('')}
                </tbody>
              </table>
            </div>
            <div style="font-size:12px;color:var(--muted);">Baca sisa dari <strong>bawah ke atas</strong> → <strong class="plab-mono">${esc(stepInt.str)}</strong></div>
          </div>
          <div class="plab-panel">
            <h4><span>✖️ Perkalian Berulang Pecahan (→ Biner)</span></h4>
            ${stepFrac.steps.length ? `
              <div style="overflow-x:auto;">
                <table class="plab-step-table">
                  <thead><tr><th>Pecahan</th><th>× 2</th><th>Hasil</th><th>Digit</th></tr></thead>
                  <tbody>
                    ${stepFrac.steps.map(s => `<tr><td>${s.cur}</td><td>2</td><td>${s.prod}</td><td><strong>${esc(s.digit)}</strong></td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div style="font-size:12px;color:var(--muted);">Baca digit dari <strong>atas ke bawah</strong> → <strong class="plab-mono">0,${esc(stepFrac.str)}${stepFrac.repeating ? '…' : ''}</strong></div>
            ` : `<div style="font-size:12.5px;color:var(--muted);">Tidak ada bagian pecahan. Coba preset <code>0,84375₁₀</code> atau <code>AF3,79₁₆</code> untuk melihat langkah pecahan.</div>`}
            <div class="note-bar" style="margin-top:4px;">
              <strong>Kelompok 3-bit (Oktal):</strong> <span class="plab-mono">${esc(groupBits(binI.str, 3, true))}${binF.str ? ' , ' + esc(groupBits(binF.str, 3, false)) : ''}</span><br />
              <strong>Kelompok 4-bit (Heksa):</strong> <span class="plab-mono">${esc(groupBits(binI.str, 4, true))}${binF.str ? ' , ' + esc(groupBits(binF.str, 4, false)) : ''}</span>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="plab-presets">
        ${BASE_PRESETS.map((p, i) => `<button type="button" class="plab-chip-btn" data-ak-preset="${i}">${esc(p.label)}</button>`).join('')}
      </div>
      <div class="plab-toolbar">
        <input class="plab-input plab-mono" type="text" data-ak-input value="${esc(state.inputVal)}" placeholder="Contoh: 5,625 atau AF3,79" style="flex:1;min-width:170px;" aria-label="Bilangan asal" />
        <select class="plab-select" data-ak-base aria-label="Basis asal">
          <option value="2" ${state.base === 2 ? 'selected' : ''}>Biner (Basis 2)</option>
          <option value="8" ${state.base === 8 ? 'selected' : ''}>Oktal (Basis 8)</option>
          <option value="10" ${state.base === 10 ? 'selected' : ''}>Desimal (Basis 10)</option>
          <option value="16" ${state.base === 16 ? 'selected' : ''}>Heksa (Basis 16)</option>
        </select>
      </div>
      ${cardsHtml}
      ${stepsHtml}
    `;
  }

  function renderGateSvg(gateKey, a, b, outVal) {
    const colA = a ? 'var(--success)' : 'var(--muted)';
    const colB = b ? 'var(--success)' : 'var(--muted)';
    const colO = outVal ? 'var(--success)' : 'var(--muted)';
    const g = GATES[gateKey];
    const isOne = g.inputs === 1;
    const isCircuit = gateKey === 'CIRCUIT';

    if (isCircuit) {
      const nA = a ? 0 : 1;
      const t1 = a & b;
      const t2 = nA & b;
      const colNA = nA ? 'var(--success)' : 'var(--muted)';
      const colT1 = t1 ? 'var(--success)' : 'var(--muted)';
      const colT2 = t2 ? 'var(--success)' : 'var(--muted)';
      return `
        <svg viewBox="0 0 420 170" width="100%" style="max-width:420px;height:auto;" aria-label="Rangkaian logika f(x,y) = xy + x'y">
          <text x="14" y="42" fill="var(--text)" font-size="13" font-weight="700">x=${a}</text>
          <text x="14" y="128" fill="var(--text)" font-size="13" font-weight="700">y=${b}</text>
          <line x1="50" y1="38" x2="175" y2="38" stroke="${colA}" stroke-width="3.5" />
          <path d="M88,38 L88,100 L105,100" fill="none" stroke="${colA}" stroke-width="3" />
          <polygon points="105,88 105,112 132,100" fill="var(--surface-2)" stroke="var(--text)" stroke-width="2" />
          <circle cx="136" cy="100" r="4" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
          <line x1="140" y1="100" x2="175" y2="100" stroke="${colNA}" stroke-width="3.5" />
          <line x1="50" y1="124" x2="175" y2="124" stroke="${colB}" stroke-width="3.5" />
          <path d="M150,124 L150,58 L175,58" fill="none" stroke="${colB}" stroke-width="3" />
          <rect x="175" y="24" width="60" height="48" rx="10" fill="var(--surface-2)" stroke="var(--text)" stroke-width="2" />
          <text x="205" y="53" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">AND</text>
          <rect x="175" y="88" width="60" height="48" rx="10" fill="var(--surface-2)" stroke="var(--text)" stroke-width="2" />
          <text x="205" y="117" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">AND</text>
          <path d="M235,48 L268,48 L268,72 L292,72" fill="none" stroke="${colT1}" stroke-width="3.5" />
          <path d="M235,112 L268,112 L268,94 L292,94" fill="none" stroke="${colT2}" stroke-width="3.5" />
          <rect x="292" y="58" width="58" height="50" rx="16" fill="var(--surface-2)" stroke="var(--text)" stroke-width="2" />
          <text x="321" y="88" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">OR</text>
          <line x1="350" y1="83" x2="385" y2="83" stroke="${colO}" stroke-width="4" />
          <circle cx="395" cy="83" r="10" fill="${outVal ? 'var(--success)' : 'var(--surface-2)'}" stroke="${colO}" stroke-width="2.5" />
          <text x="395" y="88" text-anchor="middle" fill="${outVal ? '#fff' : 'var(--text)'}" font-size="12" font-weight="800">${outVal}</text>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 340 130" width="100%" style="max-width:340px;height:auto;" aria-label="Diagram gerbang logika ${esc(gateKey)}">
        ${isOne ? `
          <text x="16" y="70" fill="var(--text)" font-size="14" font-weight="700">A = ${a}</text>
          <line x1="68" y1="65" x2="128" y2="65" stroke="${colA}" stroke-width="4" />
        ` : `
          <text x="16" y="48" fill="var(--text)" font-size="14" font-weight="700">A = ${a}</text>
          <line x1="68" y1="43" x2="128" y2="43" stroke="${colA}" stroke-width="4" />
          <text x="16" y="92" fill="var(--text)" font-size="14" font-weight="700">B = ${b}</text>
          <line x1="68" y1="87" x2="128" y2="87" stroke="${colB}" stroke-width="4" />
        `}
        <rect x="128" y="28" width="96" height="74" rx="18" fill="var(--surface-2)" stroke="var(--text)" stroke-width="2.5" />
        <text x="176" y="70" text-anchor="middle" fill="var(--text)" font-size="16" font-weight="800">${esc(gateKey)}</text>
        <line x1="224" y1="65" x2="282" y2="65" stroke="${colO}" stroke-width="4" />
        <circle cx="298" cy="65" r="14" fill="${outVal ? 'var(--success)' : 'var(--surface-2)'}" stroke="${colO}" stroke-width="3" />
        <text x="298" y="70" text-anchor="middle" fill="${outVal ? '#fff' : 'var(--text)'}" font-size="14" font-weight="800">${outVal}</text>
      </svg>
    `;
  }

  function renderGatesTab() {
    const g = GATES[state.gate];
    const outVal = g.inputs === 1 ? g.fn(state.inA) : g.fn(state.inA, state.inB);
    const rows = g.inputs === 1
      ? [[0], [1]]
      : [[0, 0], [0, 1], [1, 0], [1, 1]];

    return `
      <div class="plab-presets">
        ${Object.keys(GATES).map(k => `<button type="button" class="plab-chip-btn ${state.gate === k ? 'active' : ''}" data-ak-gate="${k}">${esc(GATES[k].label)}</button>`).join('')}
      </div>
      <div class="plab-grid asymmetric">
        <div class="plab-panel">
          <h4><span>🔌 Diagram Live</span><span class="status-chip">${esc(g.expr)}</span></h4>
          <div class="plab-gate-stage">
            ${renderGateSvg(state.gate, state.inA, state.inB, outVal)}
            <div class="plab-toolbar">
              <button type="button" class="plab-switch-btn ${state.inA ? 'on' : ''}" data-ak-toggle="A">${state.gate === 'CIRCUIT' ? 'x' : 'A'} = ${state.inA}</button>
              ${g.inputs === 2 ? `<button type="button" class="plab-switch-btn ${state.inB ? 'on' : ''}" data-ak-toggle="B">${state.gate === 'CIRCUIT' ? 'y' : 'B'} = ${state.inB}</button>` : ''}
              <span class="plab-led ${outVal ? 'on' : ''}">● OUT = ${outVal}</span>
            </div>
          </div>
        </div>
        <div class="plab-panel">
          <h4><span>📋 Tabel Kebenaran Live</span></h4>
          <table class="plab-truth-table">
            <thead><tr><th>${state.gate === 'CIRCUIT' ? 'x' : 'A'}</th>${g.inputs === 2 ? `<th>${state.gate === 'CIRCUIT' ? 'y' : 'B'}</th>` : ''}<th>OUT</th></tr></thead>
            <tbody>
              ${rows.map(r => {
                const res = g.inputs === 1 ? g.fn(r[0]) : g.fn(r[0], r[1]);
                const active = g.inputs === 1 ? (r[0] === state.inA) : (r[0] === state.inA && r[1] === state.inB);
                return `<tr class="${active ? 'active' : ''}"><td>${r[0]}</td>${g.inputs === 2 ? `<td>${r[1]}</td>` : ''}<td><strong>${res}</strong></td></tr>`;
              }).join('')}
            </tbody>
          </table>
          ${state.gate === 'CIRCUIT' ? `<div class="note-bar" style="margin-top:0;">Dengan aljabar Boolean: xy + x'y = y(x + x') = y(1) = y. Bandingkan kolom OUT dengan kolom y!</div>` : ''}
        </div>
      </div>
    `;
  }

  function render(el) {
    el.innerHTML = `
      <div class="plab-shell">
        <div class="plab-tabs">
          <button type="button" class="plab-tab ${state.tab === 'base' ? 'active' : ''}" data-ak-tab="base">🔢 Konverter Bilangan & Pecahan</button>
          <button type="button" class="plab-tab ${state.tab === 'gates' ? 'active' : ''}" data-ak-tab="gates">⚡ Lab Gerbang Logika</button>
        </div>
        ${state.tab === 'base' ? renderBaseTab() : renderGatesTab()}
      </div>
    `;
  }

  function bindEvents(el) {
    if (el.__plabBound) return;
    el.__plabBound = true;

    el.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn || !el.contains(btn)) return;
      if (btn.hasAttribute('data-ak-tab')) {
        state.tab = btn.getAttribute('data-ak-tab');
        render(el);
      } else if (btn.hasAttribute('data-ak-preset')) {
        const p = BASE_PRESETS[Number(btn.getAttribute('data-ak-preset'))];
        if (p) { state.inputVal = p.val; state.base = p.base; render(el); }
      } else if (btn.hasAttribute('data-ak-gate')) {
        state.gate = btn.getAttribute('data-ak-gate');
        render(el);
      } else if (btn.hasAttribute('data-ak-toggle')) {
        const w = btn.getAttribute('data-ak-toggle');
        if (w === 'A') state.inA ^= 1;
        else if (w === 'B') state.inB ^= 1;
        render(el);
      }
    });

    el.addEventListener('input', e => {
      if (e.target.hasAttribute('data-ak-input')) {
        const pos = e.target.selectionStart;
        state.inputVal = e.target.value;
        render(el);
        const ni = el.querySelector('[data-ak-input]');
        if (ni) { ni.focus(); try { ni.setSelectionRange(pos, pos); } catch {} }
      }
    });

    el.addEventListener('change', e => {
      if (e.target.hasAttribute('data-ak-base')) {
        state.base = Number(e.target.value) || 10;
        render(el);
      }
    });
  }

  window.PORTAL_LABS.register('arkom-digital', {
    title: 'Konverter Bilangan & Lab Gerbang Logika',
    mount(el) {
      bindEvents(el);
      render(el);
    }
  });
})();
