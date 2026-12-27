(function () {
  'use strict';

  const _registry = Object.create(null);
  const _lazyPaths = Object.create(null);
  const _loadingScripts = Object.create(null);
  const SAFE_LAB_PATH_RE = /^assets\/(?:labs\/[a-z0-9_-]+|erd-lab|labs\.bundle)\.js$/i;
  const SAFE_LAB_ID_RE = /^[a-z0-9_-]{1,40}$/i;

  function getBundleOverridePath() {
    const p = document.documentElement && document.documentElement.getAttribute
      ? document.documentElement.getAttribute('data-labs-bundle')
      : '';
    return p && SAFE_LAB_PATH_RE.test(p) ? p : '';
  }

  function esc(s) {
    if (window.PortalSecurity && typeof window.PortalSecurity.esc === 'function') {
      return window.PortalSecurity.esc(s);
    }
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadScriptOnce(relPath) {
    if (_loadingScripts[relPath]) return _loadingScripts[relPath];
    _loadingScripts[relPath] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = relPath;
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => {
        delete _loadingScripts[relPath];
        reject(new Error('Gagal memuat skrip lab: ' + relPath));
      };
      document.head.appendChild(s);
    });
    return _loadingScripts[relPath];
  }

  function mountSingle(el) {
    if (!el || el.getAttribute('data-lab-mounted') === '1') return;
    const labId = el.getAttribute('data-lab-id') || '';
    if (!SAFE_LAB_ID_RE.test(labId)) {
      el.innerHTML = `<div class="note-bar">⚠️ ID lab tidak valid.</div>`;
      return;
    }

    let opts = {};
    const rawOpts = el.getAttribute('data-lab-opts');
    if (rawOpts) {
      try {
        const parsed = JSON.parse(rawOpts);
        opts = (window.PortalSecurity && parsed && typeof parsed === 'object')
          ? window.PortalSecurity.stripDangerousKeys(parsed)
          : parsed;
      } catch (err) {
        console.warn('[PORTAL_LABS] Gagal parse opsi lab:', labId, err);
      }
    }

    const lab = _registry[labId];
    if (lab && typeof lab.mount === 'function') {
      el.setAttribute('data-lab-mounted', '1');
      try {
        lab.mount(el, opts);
      } catch (err) {
        console.error('[PORTAL_LABS] Error saat mount lab:', labId, err);
        el.innerHTML = `<div class="note-bar">⚠️ Lab <strong>${esc(labId)}</strong> gagal dimuat.</div>`;
      }
      return;
    }

    const lazyPath = getBundleOverridePath() || _lazyPaths[labId];
    if (lazyPath) {
      el.setAttribute('data-lab-mounted', 'loading');
      el.innerHTML = `<div class="note-bar">⏳ Memuat lab interaktif <strong>${esc(labId)}</strong>...</div>`;
      loadScriptOnce(lazyPath)
        .then(() => {
          el.removeAttribute('data-lab-mounted');
          const loaded = _registry[labId];
          if (loaded && typeof loaded.mount === 'function') {
            el.setAttribute('data-lab-mounted', '1');
            loaded.mount(el, opts);
          } else {
            el.innerHTML = `<div class="note-bar">⚠️ Skrip lab <strong>${esc(labId)}</strong> tidak mendaftarkan modulnya.</div>`;
          }
        })
        .catch(err => {
          console.error('[PORTAL_LABS]', err);
          el.removeAttribute('data-lab-mounted');
          el.innerHTML = `<div class="note-bar">⚠️ Lab <strong>${esc(labId)}</strong> gagal diunduh.</div>`;
        });
      return;
    }

    el.innerHTML = `<div class="note-bar">🧩 Lab interaktif <strong>${esc(labId)}</strong> belum terdaftar.</div>`;
  }

  window.PORTAL_LABS = {
    _registry,
    register(id, config) {
      if (!SAFE_LAB_ID_RE.test(id || '') || !config || typeof config.mount !== 'function') {
        console.warn('[PORTAL_LABS] Registrasi lab tidak valid:', id);
        return false;
      }
      _registry[id] = Object.assign({ id }, config);
      return true;
    },
    registerLazy(id, scriptRelPath) {
      if (!SAFE_LAB_ID_RE.test(id || '')) {
        console.warn('[PORTAL_LABS] ID lab lazy tidak valid:', id);
        return false;
      }
      if (typeof scriptRelPath !== 'string' || !SAFE_LAB_PATH_RE.test(scriptRelPath)) {
        console.warn('[PORTAL_LABS] Path lab lazy ditolak demi keamanan:', scriptRelPath);
        return false;
      }
      _lazyPaths[id] = scriptRelPath;
      return true;
    },
    get(id) {
      return id ? _registry[id] || null : null;
    },
    has(id) {
      return Boolean(id && (_registry[id] || _lazyPaths[id]));
    },
    list() {
      return Object.keys(_registry).map(k => _registry[k]);
    },
    mountAll(rootEl) {
      const scope = rootEl || document;
      const nodes = scope.querySelectorAll('[data-lab-id]');
      nodes.forEach(mountSingle);
    },
    mountErdAll(rootEl) {
      const scope = rootEl || document;
      const nodes = scope.querySelectorAll ? scope.querySelectorAll('.erd-lab-mount') : [];
      if (!nodes.length) return;
      if (window.ERDLab && typeof window.ERDLab.mountAll === 'function') {
        window.ERDLab.mountAll();
        return;
      }
      const scriptPath = getBundleOverridePath() || 'assets/erd-lab.js';
      nodes.forEach(el => {
        if (el.getAttribute('data-erd-mounted') === '1') return;
        el.innerHTML = `<div class="note-bar">⏳ Memuat lab interaktif <strong>ERD Studio</strong>...</div>`;
      });
      loadScriptOnce(scriptPath)
        .then(() => {
          if (window.ERDLab && typeof window.ERDLab.mountAll === 'function') {
            window.ERDLab.mountAll();
          }
        })
        .catch(err => {
          console.error('[PORTAL_LABS] ERD load error:', err);
          nodes.forEach(el => {
            el.innerHTML = `<div class="note-bar">⚠️ Lab <strong>ERD Studio</strong> gagal diunduh.</div>`;
          });
        });
    }
  };

  // Phase 2-3 lazy lab registrations
  window.PORTAL_LABS.registerLazy('pti-studio', 'assets/labs/lab-pti.js');
  window.PORTAL_LABS.registerLazy('k3-studio', 'assets/labs/lab-k3.js');
  window.PORTAL_LABS.registerLazy('so-terminal', 'assets/labs/lab-so.js');
  window.PORTAL_LABS.registerLazy('algopro-tracer', 'assets/labs/lab-algopro.js');
  window.PORTAL_LABS.registerLazy('arkom-digital', 'assets/labs/lab-arkom.js');
  window.PORTAL_LABS.registerLazy('matdis-studio', 'assets/labs/lab-matdis.js');
  window.PORTAL_LABS.registerLazy('dgm-studio', 'assets/labs/lab-dgm.js');
  window.PORTAL_LABS.registerLazy('bindo-klinik', 'assets/labs/lab-bindo.js');
})();
