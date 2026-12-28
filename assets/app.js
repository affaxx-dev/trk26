(function () {
  'use strict';

  const DATA = window.PORTAL_DATA || { portal: {}, courses: [], modules: {}, sources: {} };
  DATA.portal = DATA.portal || {};
  DATA.sources = DATA.sources || {};

  const S = window.PortalSecurity;
  const St = window.PortalStorage;
  const Sync = window.PortalSync;
  const Cloud = window.PortalCloud;
  let offlineStatus = 'Mode tamu tanpa wajib akun';

  const PORTAL_META = Object.assign({
    title: 'TRK26',
    kelas: 'Prodi D4 TRK • Polines',
    semester: 'Semester 1 (Ganjil 2026/2027)',
    version: '3.4.0',
    creator: { name: 'Akhmad Muwaffaq', role: 'D4 TRK Polines', githubUrl: '', linkedinUrl: '' }
  }, DATA.portal);

  const THEMES = [
    { id: 'light', name: 'Siang Polines', short: 'Siang', icon: '☀️', scheme: 'light', metaColor: '#2563eb', vibe: 'Biru segar, kontras jelas', swatches: ['#f1f5fb', '#ffffff', '#2563eb'] },
    { id: 'paper', name: 'Kertas Hangat', short: 'Kertas', icon: '📜', scheme: 'light', metaColor: '#b45309', vibe: 'Sepia nyaman baca lama', swatches: ['#f6f1e7', '#fffdf8', '#b45309'] },
    { id: 'mint', name: 'Matcha Fokus', short: 'Matcha', icon: '🌿', scheme: 'light', metaColor: '#0f766e', vibe: 'Hijau tenang, adem di mata', swatches: ['#eef7f3', '#ffffff', '#0f766e'] },
    { id: 'dark', name: 'Malam Polines', short: 'Malam', icon: '🌙', scheme: 'dark', metaColor: '#111b2e', vibe: 'Biru navy klasik', swatches: ['#09101d', '#111b2e', '#60a5fa'] },
    { id: 'nord', name: 'Nord Arktik', short: 'Nord', icon: '❄️', scheme: 'dark', metaColor: '#2e3440', vibe: 'Abu dingin rendah silau', swatches: ['#242933', '#2e3440', '#88c0d0'] },
    { id: 'obsidian', name: 'Obsidian Neon', short: 'Obsidian', icon: '🟣', scheme: 'dark', metaColor: '#11111c', vibe: 'Hitam pekat ungu neon', swatches: ['#08080e', '#11111c', '#a78bfa'] }
  ];

  function hasAuthCallbackInUrl() {
    try {
      const sp = new URLSearchParams(location.search || '');
      return sp.has('code') || sp.has('error');
    } catch {
      return false;
    }
  }

  let state = St.loadState();
  let entryMode = (typeof St.loadEntryMode === 'function') ? St.loadEntryMode() : '';
  let authCallbackPending = hasAuthCallbackInUrl();
  let route = { view: 'hub', courseId: null, modId: null };
  let examSession = null;
  let modQuizState = {};
  let pendingRetry = new Set();
  let retryDestination = '';
  let fcFilter = 'all';
  let themePopoverOpen = false;
  let dataModalOpen = false;
  let aboutModalOpen = false;
  const releaseKey = 'portal_ti1a_last_release';
  const returningReader = Boolean(entryMode || St.owner);
  let releaseChecked = false;
  let lbInfoOpen = false;
  let previewSourceKey = null;
  let previewMaximized = false;
  let previewViewerMode = 'drive';
  let previewLoadTimer = null;
  let previewFsHandler = null;
  let pendingSwRegistration = null;

  function parseDriveFileId(rawUrl) {
    const url = S.safeExternalUrl(rawUrl || '');
    if (!url) return null;
    const mFile = url.match(/^https:\/\/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]{10,})(?:\/|$|[?#])/);
    if (mFile) return mFile[1];
    const mOpen = url.match(/^https:\/\/drive\.google\.com\/open\?(?:[^#]*&)?id=([A-Za-z0-9_-]{10,})(?:&|$|#)/);
    if (mOpen) return mOpen[1];
    const mDocs = url.match(/^https:\/\/docs\.google\.com\/(?:document|presentation|spreadsheets)\/d\/([A-Za-z0-9_-]{10,})(?:\/|$|[?#])/);
    if (mDocs) return mDocs[1];
    return null;
  }

  function buildPreviewIframeUrl(fileId, mode) {
    if (!fileId) return '';
    if (mode === 'gview') {
      const dl = encodeURIComponent(`https://drive.google.com/uc?export=download&id=${fileId}`);
      return `https://docs.google.com/gview?embedded=true&url=${dl}`;
    }
    return `https://drive.google.com/file/d/${fileId}/preview`;
  }
  let leaderboardRows = [];
  let leaderboardPeriod = 'weekly';
  let leaderboardLoading = false;
  let leaderboardLoaded = false;
  let leaderboardLastUpdated = null;
  let leaderboardSignature = '';
  let leaderboardPollTimer = null;
  const LEADERBOARD_POLL_MS = 15000;

  function patchLeaderboardDom() {
    const existing = document.getElementById('leaderboardCard');
    if (!existing) return false;
    const tpl = document.createElement('div');
    tpl.innerHTML = renderLeaderboardCard().trim();
    const next = tpl.firstElementChild;
    if (!next) return false;
    existing.replaceWith(next);
    return true;
  }

  function makeLeaderboardSig(rows) {
    return JSON.stringify({
      p: leaderboardPeriod,
      opt: Boolean(state.profile?.leaderboardOptIn),
      name: getEffectiveDisplayName(),
      xt: Number(state.profile?.xpTotal || 0),
      xw: Number(state.profile?.xpWeekly || 0),
      rows: (rows || []).map(r => [r.display_name, Number(r.xp_weekly || 0), Number(r.xp_total || 0)])
    });
  }

  function shouldPollLeaderboard() {
    if (route.view !== 'hub') return false;
    if (!isCloudSignedIn() || !Cloud || typeof Cloud.getLeaderboard !== 'function') return false;
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return false;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
    return true;
  }

  function ensureLeaderboardPolling() {
    if (typeof setInterval !== 'function' || typeof clearInterval !== 'function') return;
    if (!shouldPollLeaderboard()) {
      if (leaderboardPollTimer) {
        clearInterval(leaderboardPollTimer);
        leaderboardPollTimer = null;
      }
      return;
    }
    if (!leaderboardPollTimer) {
      leaderboardPollTimer = setInterval(() => {
        if (!shouldPollLeaderboard()) {
          clearInterval(leaderboardPollTimer);
          leaderboardPollTimer = null;
          return;
        }
        Actions.loadLeaderboard(true);
      }, LEADERBOARD_POLL_MS);
    }
  }

  function cleanLbName(raw) {
    if (Cloud && Cloud._internals && typeof Cloud._internals.cleanDisplayName === 'function') {
      return Cloud._internals.cleanDisplayName(raw);
    }
    return String(raw || '').replace(/[\r\n\t]+/g, ' ').replace(/\s*\[[^\]]+\]\s*$/, '').replace(/\s+/g, ' ').trim().slice(0, 40);
  }
  function getEffectiveDisplayName() {
    const edited = String(state.profile?.displayName || '').trim();
    if (edited) return edited;
    const accName = Cloud && Cloud.getStatus ? cleanLbName(Cloud.getStatus().user?.name || '') : '';
    return accName || 'Mahasiswa TI';
  }
  function getInitials(name) {
    const parts = String(name || 'TI').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'TI';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  const currentWeekKey = Sync.weekKey;
  function ensureWeeklyXp() {
    const profile = state.profile;
    const key = currentWeekKey();
    if (profile.xpWeekKey === key) return;
    if (profile.xpWeekKey) profile.xpWeekly = 0;
    profile.xpWeekKey = key;
  }
  let pendingImport = null;
  let importError = '';
  let resetConfirmPending = false;
  let activeSourceKey = null;
  let currentSourcesMap = Object.create(null);
  let currentWorkedMap = Object.create(null);
  let workedProgress = Object.create(null);
  let pendingScrollTarget = null;
  let toastTimer = null;
  let saveFailed = false;
  let revision = 0;
  let retrySync = false;
  let cmapState = { query: '', filter: 'all', view: 'mindmap', selectedId: null };
  let materialsState = { query: '', courseId: 'all', type: 'all' };
  let sidebarScrollTop = {};
  let navListScrollTop = {};
  let scrollRafId = null;
  let lastRenderViewKey = '';
  let lastRenderCourseId = '';
  let lastRenderModId = '';
  let viewTransitionTimer = null;

  function esc(v) { return S.esc(v); }
  function safeColor(v, fb) { return S.safeCssColor(v, fb); }
  function safeGrad(v, fb) { return S.safeCssGradient(v, fb); }

  function saveState() {
    revision++;
    const ts = St.saveState(state);
    saveFailed = !ts;
    if (ts) state.updatedAt = ts;
    else showToast('⚠️ Perubahan belum tersimpan. Unduh backup sebelum menutup halaman.');
    return Boolean(ts);
  }

  function touchItem(prefix, key) {
    state.itemUpdatedAt = state.itemUpdatedAt || {};
    const id = `${prefix}:${key}`;
    state.itemUpdatedAt[id] = new Date(Math.max(Date.now(), (Date.parse(state.itemUpdatedAt[id]) || 0) + 1)).toISOString();
  }

  function setEntryMode(mode) {
    entryMode = (mode === 'guest' || mode === 'google') ? mode : '';
    if (!St.saveEntryMode(entryMode)) showToast('Mode masuk hanya berlaku sementara. Penyimpanan gagal.');
  }

  function isCloudSignedIn() {
    return Boolean(Cloud && typeof Cloud.isConfigured === 'function' && Cloud.isConfigured() && Cloud.getStatus().signedIn);
  }

  function shouldShowWelcomeLogin() {
    return !isCloudSignedIn() && !entryMode;
  }

  function getThemeMeta(id) {
    return THEMES.find(t => t.id === id) || THEMES[0];
  }

  function applyTheme() {
    const meta = getThemeMeta(state.theme);
    state.theme = meta.id;
    document.documentElement.setAttribute('data-theme', meta.id);
    document.documentElement.setAttribute('data-scheme', meta.scheme);
    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', meta.metaColor);
  }

  function getCourse(id) {
    return DATA.courses.find(c => c.id === id);
  }

  function getModules(courseId) {
    return DATA.modules[courseId] || [];
  }

  function isLabModule(m) {
    if (!m) return false;
    return Boolean(
      m.isLab ||
      m.id === 'lab-erd' ||
      /^lab-/.test(m.id || '') ||
      (m.sections || []).some(s => s.type === 'lab' || s.type === 'erd-lab')
    );
  }

  function isBlueprintModule(m) {
    if (!m) return false;
    return Boolean(m.isBlueprint || m.id === 'kisi-uas' || /^kisi-/.test(m.id || ''));
  }

  function getStudyModules(courseId) { return getModules(courseId).filter(m => !m.isOverview && !isLabModule(m) && !isBlueprintModule(m)); }
  function getLabModules(courseId) { return getModules(courseId).filter(m => !m.isOverview && isLabModule(m)); }
  function getBlueprintModules(courseId) { return getModules(courseId).filter(m => !m.isOverview && isBlueprintModule(m)); }
  function matchesHubProgressFilter(stats, filter) {
    if (filter === 'todo') return stats.totalMods === 0 || stats.doneMods === 0;
    if (filter === 'doing') return stats.doneMods > 0 && stats.doneMods < stats.totalMods;
    if (filter === 'done') return stats.totalMods > 0 && stats.doneMods === stats.totalMods;
    if (filter === 'review') return stats.reviewMods > 0;
    return true;
  }
  function getCourseStats(courseId) {
    const mods = getModules(courseId), studyMods = getStudyModules(courseId), labCount = getLabModules(courseId).length;
    const totalMods = studyMods.length;
    const doneMods = studyMods.filter(m => state.done[`${courseId}:${m.id}`]).length;
    const reviewMods = studyMods.filter(m => state.reviewFlags[`${courseId}:${m.id}`]).length;
    const totalQuiz = mods.reduce((sum, m) => sum + ((m.quiz && m.quiz.length) || 0), 0);
    const totalEssay = mods.reduce((sum, m) => sum + ((m.essays && m.essays.length) || (m.essay ? 1 : 0)), 0);
    return { totalMods, doneMods, reviewMods, labCount, hasLab: labCount > 0, totalQuiz, totalEssay };
  }

  function getGlobalStats() {
    let totalMods = 0, doneMods = 0, totalQuiz = 0, readyCourses = 0;
    DATA.courses.forEach(c => {
      if (c.status === 'ready') readyCourses++;
      const s = getCourseStats(c.id);
      totalMods += s.totalMods;
      doneMods += s.doneMods;
      totalQuiz += s.totalQuiz;
    });
    const pct = totalMods ? Math.round((doneMods / totalMods) * 100) : 0;
    return { totalMods, doneMods, totalQuiz, readyCourses, pct };
  }

  function copyText(text) {
    const str = String(text ?? '');
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(str).then(() => true).catch(() => fallbackCopy(str));
    }
    return Promise.resolve(fallbackCopy(str));
  }

  function fallbackCopy(str) {
    try {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function resolvePathForCopy(relPath) {
    if (!relPath) return '';
    const safeRel = S.safeRelPath(relPath);
    if (!safeRel) return String(relPath);
    try {
      const base = location.href.split('#')[0].split('?')[0];
      const u = new URL(safeRel, base);
      if (u.protocol === 'file:') {
        let p = decodeURIComponent(u.pathname);
        if (/^\/[a-zA-Z]:/.test(p)) p = p.slice(1);
        return p.replace(/\//g, '\\');
      }
      return decodeURIComponent(u.href);
    } catch {
      return String(relPath);
    }
  }

  function prefersReducedMotion() {
    try {
      return Boolean(typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch {
      return false;
    }
  }

  function spawnMiniBurst(anchorEl, color) {
    if (prefersReducedMotion() || typeof requestAnimationFrame !== 'function') return;
    if (!anchorEl || typeof anchorEl.getBoundingClientRect !== 'function' || !document.body) return;
    const rect = anchorEl.getBoundingClientRect();
    if (!rect.width && !rect.height) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const host = document.createElement('div');
    host.className = 'fx-burst';
    host.style.left = `${cx}px`;
    host.style.top = `${cy}px`;
    const palette = [color || 'var(--primary)', '#22c55e', '#f59e0b', '#38bdf8', '#a855f7'];
    const count = 10;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'fx-dot';
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.35 - 0.175);
      const dist = 26 + Math.random() * 28;
      dot.style.setProperty('--dx', `${Math.round(Math.cos(angle) * dist)}px`);
      dot.style.setProperty('--dy', `${Math.round(Math.sin(angle) * dist - 8)}px`);
      dot.style.setProperty('--dot-color', palette[i % palette.length]);
      host.appendChild(dot);
    }
    document.body.appendChild(host);
    setTimeout(() => { if (host.parentNode) host.remove(); }, 680);
  }

  function animateStatNumbers(container) {
    if (!container || prefersReducedMotion() || typeof requestAnimationFrame !== 'function') return;
    const nodes = container.querySelectorAll ? container.querySelectorAll('[data-count-to]') : [];
    nodes.forEach(el => {
      const target = Number(el.getAttribute('data-count-to'));
      if (!Number.isFinite(target) || target <= 0) return;
      const prefix = el.getAttribute('data-count-prefix') || '';
      const suffix = el.getAttribute('data-count-suffix') || '';
      const start = performance.now ? performance.now() : Date.now();
      const duration = 560;
      const tick = (now) => {
        const curTime = typeof now === 'number' ? now : Date.now();
        const t = Math.min(1, Math.max(0, (curTime - start) / duration));
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  let revealObserver = null;
  function initScrollReveal(root, allowReveal) {
    if (!root || !root.classList) return;
    if (revealObserver && typeof revealObserver.disconnect === 'function') {
      revealObserver.disconnect();
      revealObserver = null;
    }
    if (!allowReveal || prefersReducedMotion() || typeof IntersectionObserver !== 'function') {
      root.classList.remove('motion-ready');
      return;
    }
    const items = root.querySelectorAll ? Array.from(root.querySelectorAll('.reveal-sec')) : [];
    if (!items.length) {
      root.classList.remove('motion-ready');
      return;
    }
    root.classList.add('motion-ready');
    const vh = (typeof window !== 'undefined' && window.innerHeight) ? window.innerHeight : 800;
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver?.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -36px 0px', threshold: 0.04 });
    items.forEach(el => {
      const rect = typeof el.getBoundingClientRect === 'function' ? el.getBoundingClientRect() : null;
      if (rect && rect.top < vh * 0.96) el.classList.add('is-visible');
      else revealObserver.observe(el);
    });
  }

  function showToast(msg) {
    const overlay = document.getElementById('portalOverlayRoot');
    if (!overlay) return;
    if (saveFailed && !msg.includes('Backup JSON')) msg = St.unchanged(St.STORAGE_KEY)
      ? '⚠️ Perubahan belum tersimpan. Unduh backup sebelum menutup halaman.'
      : '⚠️ Data berubah di tab lain. Unduh backup lalu muat ulang.';
    const old = overlay.querySelector('.portal-toast');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'portal-toast';
    el.textContent = msg;
    overlay.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (!el.parentNode) return;
      if (prefersReducedMotion()) {
        el.remove();
      } else {
        el.classList.add('leaving');
        setTimeout(() => { if (el.parentNode) el.remove(); }, 220);
      }
    }, 2000);
  }

  // ================= SOURCE NORMALIZATION =================
  function inferSourceType(fileName, explicitType) {
    if (explicitType) return String(explicitType).toUpperCase();
    const ext = String(fileName || '').split('.').pop().toLowerCase();
    if (ext === 'pptx' || ext === 'ppt') return 'PPT';
    if (ext === 'pdf') return 'PDF';
    if (ext === 'docx' || ext === 'doc') return 'DOCX';
    if (ext === 'md' || ext === 'txt') return 'MD';
    if (ext === 'html' || ext === 'htm') return 'HTML';
    if (ext === 'xlsx' || ext === 'xls' || ext === 'csv') return 'XLS';
    return 'FILE';
  }

  function sourceIcon(type) {
    const t = String(type || '').toUpperCase();
    if (t === 'PPT' || t === 'PPTX') return '📊';
    if (t === 'PDF') return '📘';
    if (t === 'DOCX' || t === 'DOC') return '📝';
    if (t === 'MD') return '📓';
    if (t === 'HTML') return '🌐';
    return '📄';
  }

  function lookupCourseSource(courseId, idOrFile) {
    if (!idOrFile) return null;
    const map = DATA.sources && DATA.sources[courseId];
    if (!map) return null;
    if (Array.isArray(map)) {
      return map.find(s => s.id === idOrFile || s.file === idOrFile) || null;
    }
    if (Object.prototype.hasOwnProperty.call(map, idOrFile)) {
      return Object.assign({ id: idOrFile }, map[idOrFile]);
    }
    const hitKey = Object.keys(map).find(k => map[k] && (map[k].id === idOrFile || map[k].file === idOrFile));
    return hitKey ? Object.assign({ id: hitKey }, map[hitKey]) : null;
  }

  function normalizeSources(raw, courseId) {
    if (!raw) return [];
    const list = Array.isArray(raw) ? raw : [raw];
    return list
      .filter(Boolean)
      .map(item => {
        if (typeof item === 'string') {
          const reg = lookupCourseSource(courseId, item);
          const file = (reg && reg.file) || item;
          return {
            id: (reg && reg.id) || item,
            title: (reg && reg.title) || file,
            file,
            type: inferSourceType(file, reg && reg.type),
            location: (reg && reg.location) || '',
            snippet: (reg && reg.snippet) || '',
            relPath: (reg && reg.relPath) || '',
            url: (reg && (reg.url || reg.driveUrl)) || '',
            accessNote: (reg && reg.accessNote) || ''
          };
        }
        const reg = lookupCourseSource(courseId, item.id || item.file);
        const file = item.file || (reg && reg.file) || item.title || '';
        return {
          id: item.id || (reg && reg.id) || file,
          title: item.title || (reg && reg.title) || file,
          file,
          type: inferSourceType(file, item.type || (reg && reg.type)),
          location: item.location || item.page || item.slide || (reg && reg.location) || '',
          snippet: item.snippet || (reg && reg.snippet) || '',
          relPath: item.relPath || (reg && reg.relPath) || '',
          url: item.url || item.driveUrl || (reg && (reg.url || reg.driveUrl)) || '',
          accessNote: item.accessNote || (reg && reg.accessNote) || ''
        };
      })
      .filter(s => s.title || s.file);
  }

  function registerSourceForRender(srcObj, courseId) {
    const key = `src_${Object.keys(currentSourcesMap).length}`;
    currentSourcesMap[key] = Object.assign({ courseId }, srcObj);
    return key;
  }

  function renderSourceChips(rawSources, courseId) {
    const normalized = normalizeSources(rawSources, courseId);
    if (!normalized.length) return '';
    return normalized.map(src => {
      const key = registerSourceForRender(src, courseId);
      const label = src.location ? `${src.title} • ${src.location}` : src.title;
      const hasUrl = Boolean(S.safeExternalUrl(src.url || ''));
      const isInternal = !hasUrl;
      return `
        <button class="source-chip${isInternal ? ' is-internal' : ''}" type="button" data-action="open-source-drawer" data-src-key="${esc(key)}" title="${isInternal ? 'Referensi internal (ringkasan tersedia di modul ini): ' : 'Lihat detail sumber: '}${esc(label)}">
          <span>${sourceIcon(src.type)}</span>
          <span class="source-chip-text">${esc(label)}</span>
          ${isInternal ? '<span class="source-internal-tag">Referensi internal</span>' : ''}
        </button>
      `;
    }).join('');
  }

  function findRelatedBySource(courseId, src) {
    if (!courseId || !src) return [];
    const targetId = src.id;
    const targetFile = src.file;
    const matches = [];
    getModules(courseId).forEach(m => {
      const modSrcs = normalizeSources(m.sources || m.source, courseId);
      const hitMod = modSrcs.find(s => (targetId && s.id === targetId) || (targetFile && s.file === targetFile));
      if (hitMod) {
        matches.push({
          modId: m.id,
          modCode: m.code,
          modTitle: m.title,
          secId: '',
          heading: 'Rujukan Utama Modul',
          location: hitMod.location || ''
        });
      }
      (m.sections || []).forEach((sec, si) => {
        const sSrcs = normalizeSources(sec.sources || sec.source, courseId);
        const hit = sSrcs.find(s => (targetId && s.id === targetId) || (targetFile && s.file === targetFile));
        if (hit) {
          matches.push({
            modId: m.id,
            modCode: m.code,
            modTitle: m.title,
            secId: `sec-${si + 1}`,
            heading: sec.heading,
            location: hit.location || ''
          });
        }
      });
    });
    return matches;
  }

  function collectCourseSources(courseId) {
    const byKey = new Map();
    const add = (src) => {
      const k = src.id || src.file || src.title;
      if (!k) return;
      if (!byKey.has(k)) byKey.set(k, { src, count: 0 });
      byKey.get(k).count++;
    };
    const reg = DATA.sources && DATA.sources[courseId];
    if (reg) {
      const items = Array.isArray(reg)
        ? reg
        : Object.keys(reg).map(k => Object.assign({ id: k }, reg[k]));
      items.forEach(item => {
        normalizeSources(item, courseId).forEach(s => {
          const k = s.id || s.file || s.title;
          if (!byKey.has(k)) byKey.set(k, { src: s, count: 0 });
        });
      });
    }
    getModules(courseId).forEach(m => {
      normalizeSources(m.sources || m.source, courseId).forEach(add);
      (m.sections || []).forEach(sec => {
        normalizeSources(sec.sources || sec.source, courseId).forEach(add);
      });
    });
    return Array.from(byKey.values());
  }

  function renderSourceDrawerHtml(src, srcKey) {
    const cid = src.courseId || route.courseId;
    const related = findRelatedBySource(cid, src);
    const validUrl = S.safeExternalUrl(src.url || '');
    const driveId = parseDriveFileId(validUrl);
    const key = srcKey || activeSourceKey || registerSourceForRender(src, cid);
    const validRel = S.safeRelPath(src.relPath || '');
    const isLocalFile = S.isLocalFileContext();
    const showLocalBtn = Boolean(validRel && isLocalFile);
    const showWebUnlinkedNote = Boolean(!isLocalFile && !validUrl);
    const metaCopyText = validUrl
      ? validUrl
      : (showLocalBtn ? resolvePathForCopy(src.relPath) : (src.file || src.title));

    return `
      <div class="source-backdrop" id="sourceBackdrop" data-backdrop-close="source">
        <div class="source-drawer" role="dialog" aria-modal="true" aria-label="Detail Sumber Materi">
          <div class="source-drawer-head">
            <div>
              <div class="source-drawer-badges">
                <span class="badge info">${sourceIcon(src.type)} ${esc(src.type)}${src.location ? ` • ${esc(src.location)}` : ''}</span>
                ${!validUrl ? '<span class="badge warn">Referensi internal</span>' : ''}
              </div>
              <h3>${esc(src.title)}</h3>
              <div class="source-drawer-meta">${esc(src.file || 'Berkas sumber materi')}</div>
            </div>
            <button class="source-close-btn" type="button" data-action="close-source-drawer" aria-label="Tutup">✕</button>
          </div>
          ${src.snippet ? `
            <div class="source-snippet">
              <div class="source-snippet-label">Cuplikan Inti</div>
              ${esc(src.snippet)}
            </div>
          ` : ''}
          <div class="source-actions">
            ${validUrl && driveId ? `<button class="btn primary sm" type="button" data-action="open-preview" data-src-key="${esc(key)}">Preview</button>` : ''}
            ${validUrl ? `<a class="btn ${driveId ? 'soft' : 'primary'} sm" href="${esc(validUrl)}" target="_blank" rel="noopener noreferrer">Buka di Drive</a>` : ''}
            ${driveId ? `<a class="btn soft sm" href="https://drive.google.com/uc?export=download&id=${esc(driveId)}" target="_blank" rel="noopener noreferrer">Download</a>` : ''}
            ${validUrl ? `<button class="btn soft sm" type="button" data-action="copy-source-url">Salin Link</button>` : ''}
            ${showLocalBtn ? `<a class="btn soft sm" href="${esc(validRel)}" target="_blank" rel="noopener noreferrer">Buka File Lokal</a>` : ''}
            ${showLocalBtn ? `<button class="btn soft sm" type="button" data-action="copy-source-path">Salin Path</button>` : ''}
          </div>
          ${showWebUnlinkedNote ? `
            <div class="source-cloud-note">
              🔒 <strong>Referensi internal (tanpa tautan Drive publik).</strong> ${esc(src.accessNote && !/^Khusus akun kampus/i.test(src.accessNote) ? src.accessNote : 'Inti materi sudah dirangkum pada modul ini; berkas tugas/catatan asli tidak dipublikasikan demi menjaga privasi dan hak cipta.')}
            </div>
          ` : ''}
          <div class="source-meta-url">${esc(metaCopyText)}</div>
          ${related.length ? `
            <div>
              <div style="font-size:12px;font-weight:800;margin-bottom:7px;">🔗 Bagian yang Merujuk Sumber Ini (${related.length})</div>
              <div class="source-related-list">
                ${related.slice(0, 12).map(r => `
                  <button class="source-related-item" type="button"
                    data-action="jump-source-ref"
                    data-course-id="${esc(cid)}"
                    data-mod-id="${esc(r.modId)}"
                    data-sec-id="${esc(r.secId || '')}">
                    <span><strong>${esc(r.modCode)}</strong> - ${esc(r.heading)}${r.location ? ` <span style="color:var(--muted);">(${esc(r.location)})</span>` : ''}</span>
                    <span style="color:var(--primary);font-weight:700;">→</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // ================= DATA, PROFIL & BACKUP MODAL =================
  function formatDateId(iso) {
    if (!iso) return 'Tidak tercatat';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'Tidak tercatat';
    try {
      return d.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
    } catch {
      return iso;
    }
  }

  function renderCloudHeaderControl(compact) {
    if (!Cloud || typeof Cloud.isConfigured !== 'function' || !Cloud.isConfigured()) return '';
    const cs = Cloud.getStatus();
    const sz = compact ? ' sm' : '';
    if (!cs.signedIn) {
      return `<button type="button" class="btn soft${sz} local-status" data-action="cloud-sign-in" title="Masuk Google untuk sinkronisasi progres lintas perangkat">Masuk Google</button>`;
    }
    const label = cs.user?.name || cs.user?.email || 'Akun Google';
    return `
      <span class="cloud-pill" title="Terhubung: ${esc(cs.user?.email || label)}">☁️ ${esc(label)}</span>
      <button type="button" class="btn soft${sz}" data-action="cloud-sync-now" title="Sinkronkan progres dengan cloud">🔄 Sinkron</button>
    `;
  }

  function renderDataModalHtml() {
    const syncInfo = Sync ? Sync.getStatus() : { mode: 'local', signedIn: false };
    const cloudInfo = (Cloud && typeof Cloud.getStatus === 'function')
      ? Cloud.getStatus()
      : { configured: false, signedIn: false, user: null, lastSyncedAt: null, lastError: '' };
    const doneCount = Object.keys(state.done || {}).length;
    const fcCount = Object.keys(state.flashcards || {}).length;
    const notesCount = Object.keys(state.notes || {}).length;
    const examCount = (state.examHistory || []).length;
    const bestCount = Object.keys(state.bestExam || {}).length;

    return `
      <div class="modal-backdrop" id="dataModalBackdrop" data-backdrop-close="data">
        <div class="data-modal" role="dialog" aria-modal="true" aria-label="Data, Profil & Backup Portal">
          <div class="data-modal-head">
            <div>
              <h3>⚙️ Data, Profil & Backup</h3>
              <p>Kelola nama panggilan lokal, cadangan progres belajar, dan status penyimpanan.</p>
            </div>
            <button class="source-close-btn" type="button" data-action="close-data-modal" aria-label="Tutup">✕</button>
          </div>

          <div class="modal-section">
            <div class="modal-section-title">
              <span>👤 Profil Lokal (Opsional)</span>
              <span class="status-chip">Disimpan di browser ini</span>
            </div>
            <div class="modal-row">
              <input id="profileDisplayNameInput" class="modal-input" type="text" maxlength="40"
                placeholder="Nama panggilan (misal: Budi)" value="${esc(state.profile?.displayName || '')}" />
              <button type="button" class="btn primary sm" data-action="save-profile-name">💾 Simpan Nama</button>
            </div>
            <p class="data-modal-note">Kosongkan bila ingin memakai nama akun Google secara otomatis di papan peringkat.</p>
          </div>

          <div class="modal-section">
            <div class="modal-section-title">
              <span>☁️ Status Penyimpanan & Sinkronisasi</span>
              <span class="status-chip ${cloudInfo.signedIn ? 'ok' : ''}">
                ${cloudInfo.signedIn ? 'Cloud Terhubung' : (cloudInfo.configured ? 'Siap Masuk Google' : 'Offline-First (Lokal)')}
              </span>
            </div>
            <div class="modal-stat-grid">
              <div class="modal-stat"><strong>${doneCount}</strong><span>Modul Selesai</span></div>
              <div class="modal-stat"><strong>${fcCount}</strong><span>Flashcard</span></div>
              <div class="modal-stat"><strong>${notesCount}</strong><span>Catatan</span></div>
              <div class="modal-stat"><strong>${examCount || bestCount}</strong><span>${examCount ? 'Riwayat Ujian' : 'Skor Terbaik'}</span></div>
            </div>
            ${cloudInfo.lastError ? `<div class="cloud-error-box" style="margin-top:8px;">⚠️ ${esc(cloudInfo.lastError)}</div>` : ''}
            ${cloudInfo.configured ? (
              cloudInfo.signedIn ? `
                <div class="modal-row" style="margin-top:8px;justify-content:space-between;">
                  <span class="data-modal-note">Akun: <strong>${esc(cloudInfo.user?.email || cloudInfo.user?.name || 'Google')}</strong> • Sinkron terakhir: <strong>${esc(formatDateId(cloudInfo.lastSyncedAt || syncInfo.lastSyncedAt))}</strong></span>
                  <div class="modal-row">
                    <button type="button" class="btn primary sm" data-action="cloud-sync-now">🔄 Sinkronkan Sekarang</button>
                    <button type="button" class="btn sm" data-action="cloud-sign-out">Keluar</button>
                  </div>
                </div>
              ` : `
                <div class="modal-row" style="margin-top:8px;">
                  <button type="button" class="btn primary sm" data-action="cloud-sign-in">🔐 Masuk dengan Google</button>
                  <span class="data-modal-note">Mode tamu tetap berjalan penuh tanpa login.</span>
                </div>
              `
            ) : `
              <p class="data-modal-note">
                Progres tersimpan otomatis di perangkat ini. <strong>Offline-First (Lokal) • Adapter Supabase PKCE Siap Diaktifkan</strong>: isi <code>assets/cloud-config.js</code> mengikuti panduan <code>docs/DEPLOY_DAN_CLOUD_SYNC.md</code> untuk mengaktifkan Google Sign-In & Cloud DB.
              </p>
            `}
          </div>

          <div class="modal-section">
            <div class="modal-section-title">
              <span>💾 Backup & Pulihkan Progres (.json)</span>
              <span class="status-chip">Maks 8 MiB</span>
            </div>
            <div class="modal-row">
              <button type="button" class="btn primary sm" data-action="export-backup">⬇️ Unduh Backup (.json)</button>
              <label class="btn soft sm import-file-label" for="importBackupInput">
                ⬆️ Pilih File Backup (.json)
              </label>
              <input id="importBackupInput" class="import-file-input" type="file" accept=".json,application/json" data-change-action="import-file" />
            </div>
            <p class="data-modal-note">Data tamu dan tiap akun terpisah. Untuk memindahkan progres, unduh backup lalu impor di akun tujuan.</p>
            ${St.owner && St.hasLegacy() ? '<p class="data-modal-note">Data lokal versi lama belum terhubung ke akun. Untuk memeriksanya, buka menu Data dalam mode tamu.</p>' : ''}
            ${!St.owner && St.hasLegacy() ? '<button type="button" class="btn soft sm" data-action="legacy-preview">Pulihkan data lokal versi lama</button>' : ''}
            ${importError ? `<div class="import-error">⚠️ ${esc(importError)}</div>` : ''}
            ${pendingImport ? `
              <div class="import-preview">
                <strong>📦 Pratinjau Backup Valid</strong>
                <div>Diekspor: <strong>${esc(formatDateId(pendingImport.summary.exportedAt))}</strong></div>
                <div>Isi: ${pendingImport.summary.doneCount} modul selesai • ${pendingImport.summary.fcCount} flashcard • ${pendingImport.summary.notesCount} catatan • ${pendingImport.summary.examCount} data ujian${pendingImport.summary.hasErd ? ' • termasuk kanvas ERD' : ''}</div>
                ${pendingImport.erdLab ? '<label><input type="checkbox" id="restoreErd"> Ganti diagram ERD lokal dengan diagram backup (berlaku untuk kedua pilihan)</label>' : ''}
                <div class="modal-row">
                  <button type="button" class="btn primary sm" data-action="apply-import-merge">🔀 Gabungkan (Merge)</button>
                  <button type="button" class="btn soft sm" data-action="apply-import-replace">📥 Timpa Progres (Replace)</button>
                  <button type="button" class="btn sm" data-action="cancel-import">Batal</button>
                </div>
              </div>
            ` : ''}
          </div>

          <div class="modal-section" id="modalPrivacySection">
            <p><a href="privacy.html">Buka Kebijakan Privasi lengkap</a></p>
            <div class="modal-section-title"><span>🛡️ Privasi & Keamanan</span></div>
            <ul class="privacy-list">
              <li>Pada mode tamu, seluruh progres, flashcard, catatan, dan kanvas ERD hanya disimpan lokal di browser perangkatmu. Sinkronisasi cloud (Supabase) hanya aktif jika kamu memilih masuk dengan akun Google.</li>
              <li>File backup JSON divalidasi ketat (batas 8 MiB, filter skema, perlindungan polusi objek) sebelum diimpor.</li>
              <li>Tampilan memakai kebijakan keamanan ketat (CSP tanpa skrip inline) serta escaping penuh pada seluruh teks dan input.</li>
              <li>Materi kelas publik ditautkan ke arsip Google Drive hanya-lihat (tanpa minta izin), sedangkan berkas tugas/laporan pribadi tidak dipublikasikan.</li>
            </ul>
          </div>

          <div class="modal-section danger-zone">
            <div class="modal-section-title"><span>🗑️ Reset Progres Lokal</span></div>
            ${resetConfirmPending ? `
              <div class="modal-inline-confirm">
                <span>Hapus progres dan ERD lokal profil aktif? Data cloud tetap ada dan bisa kembali saat sinkronisasi. Unduh backup dulu.</span>
                <div class="modal-row">
                  <button type="button" class="btn danger sm" data-action="confirm-reset-all">Ya, Hapus Semua</button>
                  <button type="button" class="btn sm" data-action="cancel-reset-all">Batal</button>
                </div>
              </div>
            ` : `
              <div class="modal-row">
                <span class="data-modal-note" style="flex:1;">Hapus progres lokal profil aktif saja. Data cloud dan profil lain tetap ada.</span>
                <button type="button" class="btn danger sm" data-action="ask-reset-all">🗑️ Reset Progres Lokal</button>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }

  function syncOverlayModal() {
    const overlay = document.getElementById('portalOverlayRoot');
    if (!overlay) return;
    const prev = document.getElementById('dataModalBackdrop');
    if (prev) prev.remove();
    if (dataModalOpen) {
      overlay.insertAdjacentHTML('beforeend', renderDataModalHtml());
    }
  }

  // ================= FOOTER =================
  function normalizeMaterialType(type) {
    const t = String(type || '').toUpperCase();
    if (t === 'PDF') return 'pdf';
    if (t === 'PPT' || t === 'PPTX') return 'ppt';
    if (t === 'DOC' || t === 'DOCX') return 'docx';
    return 'other';
  }

  function getCourseDriveCount(courseId) {
    const reg = DATA.sources && DATA.sources[courseId];
    if (!reg) return 0;
    const items = Array.isArray(reg) ? reg : Object.values(reg);
    return items.filter(s => s && Boolean(S.safeExternalUrl(s.url || s.driveUrl || ''))).length;
  }

  function collectAllPublicMaterials() {
    const publicItems = [];
    let privateCount = 0;
    DATA.courses.forEach(c => {
      const reg = DATA.sources && DATA.sources[c.id];
      if (!reg) return;
      const rawItems = Array.isArray(reg)
        ? reg
        : Object.keys(reg).map(k => Object.assign({ id: k }, reg[k]));
      rawItems.forEach(item => {
        normalizeSources(item, c.id).forEach(src => {
          const validUrl = S.safeExternalUrl(src.url || '');
          if (validUrl) {
            const refCount = findRelatedBySource(c.id, src).length;
            publicItems.push({
              course: c,
              src: Object.assign({}, src, { url: validUrl }),
              typeBucket: normalizeMaterialType(src.type),
              refCount
            });
          } else {
            privateCount++;
          }
        });
      });
    });
    return { publicItems, privateCount };
  }

  // Release notes live outside #appRoot so background sync cannot close the dialog.
  const releaseGroups = [
    ['added', 'Baru', 'M12 5v14M5 12h14'],
    ['changed', 'Peningkatan', 'M4 17l6-6 4 4 6-9M13 6h7v7'],
    ['fixed', 'Perbaikan', 'M5 12l5 5L20 7']
  ];

  function releaseDate(entry) {
    return new Date(entry.date+'T12:00:00Z').toLocaleDateString('id-ID',
      { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' });
  }

  function releaseItems(entry, compact = false) {
    return releaseGroups.map(([key, label, icon]) => {
      const items = entry[key];
      if (!items?.length) return '';
      const list = `<ul>${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
      const heading = `<span class="release-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${icon}"/></svg></span>${label}`;
      if (key === 'fixed' && !compact) {
        return `<details class="release-group fixed"><summary>${heading}
          <span class="release-toggle"><span>Tampilkan ${items.length} perbaikan</span><span>Sembunyikan perbaikan</span></span>
          </summary>${list}</details>`;
      }
      return `<section class="release-group ${key}"><h3>${heading}</h3>${list}</section>`;
    }).join('');
  }

  function showReleaseNotes(previous = '') {
    const entries = DATA.releases || [];
    const current = entries[0];
    const overlay = document.getElementById('portalOverlayRoot');
    if (!current || current.version !== PORTAL_META.version || !overlay || document.getElementById('releaseDialog')) return;
    const from = entries.slice(1).find(r => r.version === previous);
    const versionText = from ? `Diperbarui dari ${esc(from.version)} ke ${esc(current.version)}` : `Versi aktif · v${esc(current.version)}`;
    overlay.insertAdjacentHTML('beforeend', `
      <dialog id="releaseDialog" class="release-dialog" aria-labelledby="releaseTitle" aria-modal="true">
        <header>
          <div><h2 id="releaseTitle" tabindex="-1" autofocus>Yang baru di TRK26</h2>
          <div class="release-meta"><span>${versionText}</span><time datetime="${esc(current.date)}">${releaseDate(current)}</time></div></div>
          <button type="button" class="release-x" data-action="close-release" aria-label="Tutup catatan rilis">×</button>
        </header>
        <div class="release-scroll" id="releaseLatest">${releaseItems(current)}</div>
        <div class="release-scroll release-history" id="releaseHistory" hidden>
          ${entries.map((item,i)=>`<details ${i ? '' : 'open'}>
            <summary><span>v${esc(item.version)}</span><strong>${esc(item.title)}</strong><time datetime="${esc(item.date)}">${releaseDate(item)}</time></summary>
            ${releaseItems(item,true)}
          </details>`).join('')}
        </div>
        <footer>
          <button type="button" class="release-link" data-action="toggle-history" aria-controls="releaseHistory" aria-expanded="false">Riwayat perubahan lengkap</button>
          <button type="button" class="btn primary" data-action="close-release">Mengerti</button>
        </footer>
      </dialog>`);
    const dialog = document.getElementById('releaseDialog');
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open','');
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) closeReleaseNotes();
    });
    dialog.addEventListener('cancel', e => { e.preventDefault(); closeReleaseNotes(); });
    document.body.classList.add('release-open');
    rememberRelease();
  }

  function closeReleaseNotes() {
    const dialog = document.getElementById('releaseDialog');
    if (!dialog) return;
    dialog.close?.();
    dialog.remove();
    document.body.classList.remove('release-open');
  }

  function toggleReleaseHistory(button) {
    const history = document.getElementById('releaseHistory');
    if (!history) return;
    const show = history.hidden;
    history.hidden = !show;
    document.getElementById('releaseLatest').hidden = show;
    const heading = document.getElementById('releaseTitle');
    heading.textContent = show ? 'Riwayat perubahan lengkap' : 'Yang baru di TRK26';
    button.textContent = show ? '← Kembali ke ringkasan' : 'Riwayat perubahan lengkap';
    button.setAttribute('aria-expanded', String(show));
    heading.focus({preventScroll:true});
  }

  function rememberRelease() {
    try { localStorage.setItem(releaseKey, PORTAL_META.version); } catch { /* Optional device preference. */ }
  }

  function checkRelease() {
    if (releaseChecked || route.view !== 'hub' || authCallbackPending || St.readFailed()) return;
    releaseChecked = true;
    let seen;
    try { seen = localStorage.getItem(releaseKey); } catch { return; }
    if (!seen && !returningReader) return rememberRelease();
    if (seen === PORTAL_META.version) return;
    // A tab on an older cached version must not overwrite a newer version marker.
    if (seen && !DATA.releases?.some(item => item.version === seen)) return;
    showReleaseNotes(seen);
  }

  function renderVersionBadge() {
    const version = esc(PORTAL_META.version);
    return `<button type="button" class="portal-version" data-action="open-release" aria-haspopup="dialog"
      aria-label="Versi aktif ${version}. Buka catatan rilis" title="Yang baru di versi ${version}">v${version}</button>`;
  }

  function renderFooter(showStatus = false) {
    return `
      <footer class="portal-footer">
        <div class="portal-footer-brand"><a href="/" aria-label="Kembali ke Hub TRK26"><strong>TRK26 \u00b7 D4 TRK Polines</strong></a>${showStatus ? '<span role="status" id="offlineStatus">'+esc(offlineStatus)+'</span>' : ''}</div>
        <nav class="portal-footer-links" aria-label="Tautan portal">
          <a class="footer-link-btn" href="/">Beranda</a>
          <button type="button" class="footer-link-btn" data-action="go" data-hash="#materi">Akses Materi</button>
          <button type="button" class="footer-link-btn" data-action="open-release">Yang baru · v${esc(PORTAL_META.version)}</button>
          <button type="button" class="footer-link-btn" data-action="open-about-modal">Tentang</button>
          <a class="footer-link-btn" href="privacy.html">Privasi</a>
        </nav>
      </footer>`;
  }

  // ================= THEME PICKER =================
  function renderThemePicker() {
    const cur = getThemeMeta(state.theme);
    const lightThemes = THEMES.filter(t => t.scheme === 'light');
    const darkThemes = THEMES.filter(t => t.scheme === 'dark');
    const renderOpt = (t) => `
      <button type="button" class="theme-opt ${t.id === cur.id ? 'active' : ''}" data-theme-opt="${esc(t.id)}"
        data-action="set-theme" data-theme-id="${esc(t.id)}">
        <span class="theme-swatch-bar" aria-hidden="true">
          <span style="background:${t.swatches[0]};"></span>
          <span style="background:${t.swatches[1]};"></span>
          <span style="background:${t.swatches[2]};"></span>
        </span>
        <span class="theme-opt-meta">
          <span class="theme-opt-name">${t.icon} ${esc(t.name)}</span>
          <span class="theme-opt-vibe">${esc(t.vibe)}</span>
        </span>
        <span class="theme-check">${t.id === cur.id ? '✓' : ''}</span>
      </button>
    `;

    return `
      <div class="theme-picker-wrap">
        <button type="button" class="btn theme-trigger" id="themeTriggerBtn"
          data-action="toggle-theme-popover"
          title="Ganti tema warna (Alt+T)">
          <span class="theme-dots" aria-hidden="true">
            <span class="theme-dot" style="background:${cur.swatches[0]};"></span>
            <span class="theme-dot" style="background:${cur.swatches[2]};"></span>
          </span>
          <span class="theme-trigger-label">${cur.icon} ${esc(cur.short)}</span>
          <span style="font-size:10px;opacity:.7;">▾</span>
        </button>
        ${themePopoverOpen ? `
          <div class="theme-popover" id="themePopover" role="menu">
            <div class="theme-popover-head">
              <strong>🎨 Pilih Tema Belajar</strong>
              <span>Pintasan: Alt+T</span>
            </div>
            <div>
              <div class="theme-group-label">☀️ Tema Terang</div>
              <div class="theme-grid">${lightThemes.map(renderOpt).join('')}</div>
            </div>
            <div>
              <div class="theme-group-label">🌙 Tema Gelap</div>
              <div class="theme-grid">${darkThemes.map(renderOpt).join('')}</div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function syncThemePickerUI() {
    const cur = getThemeMeta(state.theme);
    const trigger = document.getElementById('themeTriggerBtn');
    if (trigger) {
      const dots = trigger.querySelectorAll('.theme-dot');
      if (dots[0]) dots[0].style.background = cur.swatches[0];
      if (dots[1]) dots[1].style.background = cur.swatches[2];
      const lbl = trigger.querySelector('.theme-trigger-label');
      if (lbl) lbl.textContent = `${cur.icon} ${cur.short}`;
    }
    document.querySelectorAll('.theme-opt').forEach(btn => {
      const active = btn.getAttribute('data-theme-opt') === cur.id;
      btn.classList.toggle('active', active);
      const chk = btn.querySelector('.theme-check');
      if (chk) chk.textContent = active ? '✓' : '';
    });
  }

  function closeThemePopoverDom() {
    themePopoverOpen = false;
    const pop = document.getElementById('themePopover');
    if (pop) pop.remove();
  }

  // ================= ROUTING =================
  function parseHash() {
    const h = (location.hash || '#hub').replace(/^#/, '');
    const parts = h.split('/').filter(Boolean);
    if (parts[0] === 'course' && parts[1]) {
      const c = getCourse(parts[1]);
      if (c && c.status === 'ready') {
        const mods = getModules(c.id);
        const modId = parts[2] || state.lastMod[c.id] || (mods[0] && mods[0].id);
        route = { view: 'course', courseId: c.id, modId };
        const studying = mods.some(m => m.id === modId && m.quiz?.length);
        const studyKey = c.id + ':' + modId;
        if (state.lastMod[c.id] !== modId || (studying && state.lastStudy !== studyKey)) {
          if (studying) state.lastStudy = studyKey;
          state.lastMod[c.id] = modId;
          saveState();
        }
        return;
      }
    }
    if (parts[0] === 'exam' && parts[1]) {
      const c = getCourse(parts[1]);
      if (c && c.status === 'ready') {
        route = { view: 'exam', courseId: c.id, modId: null };
        return;
      }
    }
    if (parts[0] === 'materi' || parts[0] === 'materials') {
      const cid = (parts[1] && getCourse(parts[1])) ? parts[1] : 'all';
      materialsState.courseId = cid;
      route = { view: 'materials', courseId: cid === 'all' ? null : cid, modId: null };
      return;
    }
    if (parts[0] === 'login' || parts[0] === 'masuk') {
      route = { view: 'login', courseId: null, modId: null };
      return;
    }
    if (shouldShowWelcomeLogin()) {
      route = { view: 'login', courseId: null, modId: null };
      return;
    }
    route = { view: 'hub', courseId: null, modId: null };
  }

  function go(hash) {
    if (location.hash === hash) {
      parseHash();
      render();
    } else {
      location.hash = hash;
    }
  }

  window.addEventListener('hashchange', () => {
    const hadPendingTarget = Boolean(pendingScrollTarget);
    closeReleaseNotes();
    parseHash();
    modQuizState = {};
    fcFilter = 'all';
    workedProgress = Object.create(null);
    activeSourceKey = null;
    themePopoverOpen = false;
    render();
    const startRetry = retryDestination === location.hash && route.view === 'course';
    retryDestination = '';
    if (startRetry) {
      Actions.retryMistakes();
      const first = pendingRetry.size ? Math.min(...pendingRetry) : -1;
      const target = first >= 0
        ? document.querySelector('[data-mod-q="'+first+'"]')
        : document.getElementById('sec-quiz');
      if (target) {
        target.querySelector('button')?.focus({preventScroll:true});
        target.scrollIntoView({block:'center',behavior:'instant'});
      }
    }
    ensureLeaderboardPolling();
    if (shouldPollLeaderboard()) Actions.loadLeaderboard(true);
    if (!startRetry && !hadPendingTarget && !pendingScrollTarget) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  });

  // ================= READING PROGRESS & SCROLL-SPY =================
  function updateScrollParallax(scrollTopNow) {
    const docStyle = document.documentElement && document.documentElement.style;
    if (!docStyle || typeof docStyle.setProperty !== 'function') return;
    if (prefersReducedMotion()) {
      docStyle.setProperty('--scroll-y', '0px');
      docStyle.setProperty('--hero-parallax', '0px');
      return;
    }
    const clamped = Math.min(2400, Math.max(0, Number(scrollTopNow) || 0));
    docStyle.setProperty('--scroll-y', `${clamped.toFixed(1)}px`);
    docStyle.setProperty('--hero-parallax', `${Math.min(22, clamped * 0.045).toFixed(1)}px`);
  }

  function updateReadingProgressAndSpy() {
    const scrollTopNow = window.scrollY || document.documentElement?.scrollTop || 0;
    updateScrollParallax(scrollTopNow);
    const isScrolled = scrollTopNow > 16;
    const stickyShell = document.querySelector('.reader-sticky-shell');
    if (stickyShell?.classList) stickyShell.classList.toggle('is-scrolled', isScrolled);
    document.querySelectorAll('.hub-shell .topbar').forEach(tb => {
      if (tb.classList) tb.classList.toggle('is-scrolled', isScrolled);
    });

    const bar = document.getElementById('readingProgressBar');
    const fill = document.getElementById('readingProgressFill');
    if (bar && fill) {
      if (route.view === 'course' || route.view === 'exam') {
        bar.classList.add('visible');
        const c = getCourse(route.courseId);
        fill.style.background = safeColor(c && c.accent, 'var(--primary)');
        const doc = document.documentElement;
        const scrollTop = window.scrollY || doc.scrollTop || 0;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        const ratio = Math.max(0, Math.min(1, scrollTop / max));
        fill.style.transform = `scaleX(${ratio.toFixed(4)})`;
      } else {
        bar.classList.remove('visible');
        fill.style.transform = 'scaleX(0)';
      }
    }

    if (route.view !== 'course') return;
    const jumpBar = document.getElementById('jumpBar');
    if (!jumpBar) return;
    const targets = Array.from(document.querySelectorAll('[data-jump-target]'));
    if (!targets.length) return;
    const threshold = 165;
    let activeId = targets[0].id;
    for (let i = 0; i < targets.length; i++) {
      const rect = targets[i].getBoundingClientRect();
      if (rect.top <= threshold) activeId = targets[i].id;
      else break;
    }
    jumpBar.querySelectorAll('.jump-pill').forEach(btn => {
      const isAct = btn.getAttribute('data-jump-btn') === activeId;
      btn.classList.toggle('active', isAct);
      if (isAct && typeof btn.scrollIntoView === 'function') {
        const left = btn.offsetLeft - jumpBar.clientWidth / 2 + btn.clientWidth / 2;
        jumpBar.scrollLeft = Math.max(0, left);
      }
    });
  }

  window.addEventListener('scroll', () => {
    if (scrollRafId) return;
    scrollRafId = requestAnimationFrame(() => {
      scrollRafId = null;
      updateReadingProgressAndSpy();
    });
  }, { passive: true });

  // ================= GLOBAL ACTIONS =================
  // Restore against the current bank only. Never use an imported answer key for grading.
  function explainChoice(q, letter) {
    const j = q.opts.findIndex(o => o.trim()[0] === letter);
    if (j < 0 || letter === q.ans) return '';
    const reason = q.why?.[j];
    return reason
      ? '<strong>Mengapa '+esc(letter)+' keliru?</strong> '+esc(reason)
      : '<strong>Pilihanmu</strong> '+esc(q.opts[j])+'<br><strong>Bandingkan dengan</strong> '+esc(q.opts.find(o => o.trim()[0] === q.ans));
  }

  function examPool(courseId) {
    return getModules(courseId).flatMap(m => (m.quiz || []).map((q,i) => ({
      ...q, modId: m.id, modCode: m.code, modTitle: m.title, ref: JSON.stringify([m.id,i,q.q,q.opts,q.ans])
    })));
  }

  function focusSectionWithHighlight(secId) {
    if (!secId) return false;
    const el = document.getElementById(secId);
    if (!el) return false;
    if (typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
    const detailBtn = el.querySelector && el.querySelector('[data-action="toggle-detail-box"]');
    const collapse = el.querySelector && el.querySelector('.detail-drawer .collapse-wrap');
    if (detailBtn && collapse && collapse.classList && !collapse.classList.contains('open')) {
      Actions.toggleDetailBox(detailBtn);
    }
    if (el.classList) {
      el.classList.remove('sec-highlight-pulse');
      void el.offsetWidth;
      el.classList.add('sec-highlight-pulse');
      setTimeout(() => el.classList && el.classList.remove('sec-highlight-pulse'), 2200);
    }
    return true;
  }

  function rememberExam() {
    const {courseId,questions,answers,submitted} = examSession;
    state.examDrafts[courseId] = {
      order:questions.map(q => q.ref), choices:questions.map((_,i) => answers[i] || null), submitted
    };
    return saveState();
  }

  function restoreExam(courseId) {
    const draft = state.examDrafts[courseId];
    if (!draft) return null;
    const bank = new Map(examPool(courseId).map(q => [q.ref,q]));
    const answers = {};
    const questions = draft.order.map((ref,i) => {
      const q = bank.get(ref);
      bank.delete(ref);
      const choice = draft.choices[i];
      if (choice) {
        if (!q?.opts.some(o => o.trim()[0] === choice)) return null;
        answers[i] = choice;
      }
      return q;
    });
    if (questions.some(q => !q)) return null;
    return {courseId,questions,answers,submitted:draft.submitted};
  }

  const Actions = {
    go,
    toggleTheme() {
      const meta = getThemeMeta(state.theme);
      this.setTheme(meta.scheme === 'dark' ? 'light' : 'dark');
    },
    setTheme(id) {
      const meta = getThemeMeta(id);
      state.theme = meta.id;
      saveState();
      applyTheme();
      syncThemePickerUI();
      closeThemePopoverDom();
      showToast(`${meta.icon} Tema: ${meta.name}`);
    },
    toggleThemePopover(btnEl) {
      themePopoverOpen = !themePopoverOpen;
      const wrap = btnEl ? btnEl.closest('.theme-picker-wrap') : document.querySelector('.theme-picker-wrap');
      if (wrap) wrap.outerHTML = renderThemePicker();
      else render();
    },
    setReadMode(mode) {
      if (mode !== 'summary' && mode !== 'detail') return;
      state.readMode = mode;
      saveState();
      render();
    },
    setHubFilter(f) {
      if (!St.VALID_HUB_FILTERS.includes(f)) return;
      state.hubFilter = f;
      saveState();
      if (route.view === 'hub' && patchHubFilterDom()) return;
      render();
    },
    onGlobalSearch(val) {
      state.globalQuery = S.sanitizeText(val, 120);
      renderHubSearchResults();
    },
    toggleSidebar(forceClose) {
      const sb = document.getElementById('sidebar');
      if (!sb) return;
      if (forceClose === true) sb.classList.remove('open');
      else sb.classList.toggle('open');
      document.body.classList.toggle('sidebar-locked', sb.classList.contains('open')); 
    },
    toggleDesktopSidebar() {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      saveState();
      const appEl = document.querySelector && document.querySelector('.reader-app');
      if (appEl && appEl.classList) {
        appEl.classList.toggle('sb-collapsed', state.sidebarCollapsed);
        const topBtn = document.querySelector('#readerMain .desktop-sb-btn');
        if (topBtn) topBtn.textContent = state.sidebarCollapsed ? '◨ Buka Menu' : '◧ Fokus';
        return;
      }
      render();
    },
    toggleDone(courseId, modId, btnEl) {
      const key = `${courseId}:${modId}`;
      let justCompleted = false;
      let earnedXp = false;
      if (state.done[key]) {
        delete state.done[key];
      } else {
        // Undo keeps the done timestamp locally, in backups and in cloud tombstones.
        // Any previous toggle means the first completion already earned its bonus.
        if (!state.itemUpdatedAt['done:' + key] && !state.awards[key]) {
          state.awards[key] = new Date().toISOString();
          ensureWeeklyXp();
          state.profile.xpTotal = (state.profile.xpTotal || 0) + 20;
          state.profile.xpWeekly = (state.profile.xpWeekly || 0) + 20;
          earnedXp = true;
        }
        state.done[key] = true;
        justCompleted = true;
      }
      touchItem('done', key);
      saveState();
      if (justCompleted) {
        const c = getCourse(courseId);
        spawnMiniBurst(btnEl, safeColor(c && c.accent, 'var(--success)'));
        showToast(earnedXp ? '🎉 Modul selesai • +20 XP!' : '✅ Modul ditandai selesai');
      }
      if (patchReaderStatusDom(courseId, modId)) return;
      render();
    },
    toggleReviewFlag(courseId, modId) {
      const key = `${courseId}:${modId}`;
      if (state.reviewFlags[key]) {
        delete state.reviewFlags[key];
        showToast('Tanda "Perlu Diulang" dilepas');
      } else {
        state.reviewFlags[key] = true;
        showToast('🔖 Ditandai "Perlu Diulang"');
      }
      touchItem('rev', key);
      saveState();
      if (patchReaderStatusDom(courseId, modId)) return;
      render();
    },
    filterCourseNav(val) {
      const q = (val || '').trim().toLowerCase();
      document.querySelectorAll('#navList .nav-item').forEach(btn => {
        const hay = btn.getAttribute('data-hay') || '';
        btn.style.display = (!q || hay.includes(q)) ? 'flex' : 'none';
      });
    },
    jumpTo(targetId) {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    toggleDetailBox(btn) {
      const wrap = btn.nextElementSibling;
      if (!wrap) return;
      const isOpen = wrap.classList.toggle('open');
      const openLabel = btn.getAttribute('data-open-label') || '📖 Buka Penjelasan Detail';
      btn.textContent = isOpen ? '🔽 Sembunyikan Detail' : openLabel;
    },
    nextWorkedStep(weKey) {
      const we = currentWorkedMap[weKey];
      if (!we) return;
      const total = (we.steps || []).length;
      workedProgress[weKey] = Math.min(total, (workedProgress[weKey] ?? 1) + 1);
      const box = document.querySelector(`[data-worked-key="${weKey}"]`);
      if (box) box.outerHTML = renderWorkedExampleHtml(we, weKey);
    },
    revealAllWorkedSteps(weKey) {
      const we = currentWorkedMap[weKey];
      if (!we) return;
      workedProgress[weKey] = (we.steps || []).length;
      const box = document.querySelector(`[data-worked-key="${weKey}"]`);
      if (box) box.outerHTML = renderWorkedExampleHtml(we, weKey);
    },
    resetWorkedSteps(weKey) {
      const we = currentWorkedMap[weKey];
      if (!we) return;
      workedProgress[weKey] = 1;
      const box = document.querySelector(`[data-worked-key="${weKey}"]`);
      if (box) box.outerHTML = renderWorkedExampleHtml(we, weKey);
    },
    toggleCompareCard(btn) {
      const wrap = btn.nextElementSibling;
      if (!wrap) return;
      const open = wrap.classList.toggle('open');
      btn.textContent = open ? '🙈 Sembunyikan Perbaikan' : '🔍 Cek Diagnosis & Perbaikan';
    },
    openPreview(srcKey, viewerOverride) {
      const src = currentSourcesMap[srcKey];
      if (!src) return;
      const url = S.safeExternalUrl(src.url || '');
      const fileId = parseDriveFileId(url);
      previewSourceKey = srcKey;
      previewViewerMode = viewerOverride || 'drive';
      previewMaximized = false;
      const overlay = document.getElementById('portalOverlayRoot');
      if (!overlay) return;
      if (previewLoadTimer) { clearTimeout(previewLoadTimer); previewLoadTimer = null; }
      overlay.querySelector('#drivePreviewBackdrop')?.remove();
      const offline = !navigator.onLine;
      const dlUrl = fileId ? `https://drive.google.com/uc?export=download&id=${fileId}` : (url || '#');
      const iframeUrl = fileId ? buildPreviewIframeUrl(fileId, previewViewerMode) : '';
      const altViewerLabel = previewViewerMode === 'drive' ? 'Viewer Alternatif' : 'Viewer Drive';
      const metaLine = [src.type, src.file].filter(Boolean).join(' • ');

      overlay.insertAdjacentHTML('beforeend', `
        <div class="preview-backdrop" id="drivePreviewBackdrop" data-backdrop-close="preview">
          <section class="preview-modal" id="drivePreviewModal" role="dialog" aria-modal="true" aria-labelledby="previewModalTitle">
            <header class="preview-header">
              <div class="preview-title-wrap">
                <strong id="previewModalTitle">${esc(src.title)}</strong>
                ${metaLine ? `<span class="preview-subtitle">${esc(metaLine)}</span>` : ''}
              </div>
              <div class="preview-head-actions">
                <button type="button" class="preview-icon-btn" id="previewFsBtn" data-action="toggle-preview-size" aria-pressed="false" title="Layar penuh (Fullscreen)">⛶ Fullscreen</button>
                <button type="button" class="preview-icon-btn preview-close-btn" data-action="close-preview" aria-label="Tutup pratinjau">Tutup ✕</button>
              </div>
            </header>
            <nav class="preview-toolbar" aria-label="Tindakan dokumen">
              <a class="btn primary sm" href="${esc(dlUrl)}" target="_blank" rel="noopener noreferrer">Download</a>
              <a class="btn sm" href="${esc(url || '#')}" target="_blank" rel="noopener noreferrer">Buka di Drive</a>
              ${fileId && !offline ? `<button type="button" class="btn sm" id="previewViewerSwitchBtn" data-action="switch-preview-viewer" title="Ganti viewer jika pratinjau tidak muncul">${altViewerLabel}</button>` : ''}
              ${fileId && !offline ? `<button type="button" class="btn sm" data-action="reload-preview" title="Muat ulang pratinjau">↻ Muat Ulang</button>` : ''}
              <button type="button" class="btn sm" data-action="copy-source-url">Salin Link</button>
            </nav>
            ${offline ? `
              <div class="preview-fallback">
                <p><strong>Sedang offline.</strong> Pratinjau Google Drive memerlukan koneksi internet, sedangkan modul, flashcard, kuis, dan lab tetap bisa dipakai offline.</p>
              </div>
            ` : fileId ? `
              <div class="preview-stage" id="previewStage">
                <div class="preview-loader" id="previewLoader" role="status" aria-live="polite">
                  <div class="preview-spinner" aria-hidden="true"></div>
                  <div class="preview-loader-text">Memuat pratinjau dokumen…</div>
                  <div class="preview-slow-hint" id="previewSlowHint" hidden>
                    Pratinjau tampak lama atau kosong (sering terjadi di browser yang memblokir cookie pihak ketiga)?
                    <div class="preview-slow-actions">
                      <button type="button" class="btn primary sm" data-action="switch-preview-viewer">Coba ${altViewerLabel}</button>
                      <a class="btn soft sm" href="${esc(url || '#')}" target="_blank" rel="noopener noreferrer">Buka di Drive</a>
                    </div>
                  </div>
                </div>
                <iframe
                  id="drivePreviewFrame"
                  title="Pratinjau ${esc(src.title)}"
                  src="${esc(iframeUrl)}"
                  allow="fullscreen; autoplay"
                  allowfullscreen
                ></iframe>
              </div>
            ` : `
              <div class="preview-fallback">
                <p>Pratinjau langsung tidak tersedia untuk tautan ini. Gunakan tombol <strong>Buka di Drive</strong> atau <strong>Download</strong> di atas.</p>
              </div>
            `}
          </section>
        </div>
      `);

      document.body.classList.add('preview-locked');

      const frame = document.getElementById('drivePreviewFrame');
      const stage = document.getElementById('previewStage');
      const slowHint = document.getElementById('previewSlowHint');
      if (frame && stage) {
        frame.addEventListener('load', () => {
          stage.classList.add('is-loaded');
          if (previewLoadTimer) { clearTimeout(previewLoadTimer); previewLoadTimer = null; }
        }, { once: true });
        previewLoadTimer = setTimeout(() => {
          if (slowHint && !stage.classList.contains('is-loaded')) {
            slowHint.hidden = false;
          }
        }, 4500);
      }

      if (previewFsHandler) {
        document.removeEventListener('fullscreenchange', previewFsHandler);
        document.removeEventListener('webkitfullscreenchange', previewFsHandler);
      }
      previewFsHandler = () => {
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        const backdrop = document.getElementById('drivePreviewBackdrop');
        const modal = document.getElementById('drivePreviewModal');
        const btn = document.getElementById('previewFsBtn');
        if (!backdrop || !modal) return;
        if (!fsEl && previewMaximized && document._portalUsedNativeFs) {
          previewMaximized = false;
          document._portalUsedNativeFs = false;
          backdrop.classList.remove('is-fullscreen');
          modal.classList.remove('maximized');
          if (btn) {
            btn.textContent = '⛶ Fullscreen';
            btn.setAttribute('aria-pressed', 'false');
          }
        }
      };
      document.addEventListener('fullscreenchange', previewFsHandler);
      document.addEventListener('webkitfullscreenchange', previewFsHandler);
    },
    closePreview() {
      if (previewLoadTimer) { clearTimeout(previewLoadTimer); previewLoadTimer = null; }
      if (previewFsHandler) {
        document.removeEventListener('fullscreenchange', previewFsHandler);
        document.removeEventListener('webkitfullscreenchange', previewFsHandler);
        previewFsHandler = null;
      }
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (fsEl) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (typeof exit === 'function') {
          try { Promise.resolve(exit.call(document)).catch(() => {}); } catch {}
        }
      }
      document._portalUsedNativeFs = false;
      previewMaximized = false;
      document.getElementById('drivePreviewBackdrop')?.remove();
      document.body.classList.remove('preview-locked');
      previewSourceKey = null;
    },
    togglePreviewSize() {
      const backdrop = document.getElementById('drivePreviewBackdrop');
      const modal = document.getElementById('drivePreviewModal');
      const btn = document.getElementById('previewFsBtn');
      if (!backdrop || !modal) return;
      const entering = !previewMaximized;
      previewMaximized = entering;
      backdrop.classList.toggle('is-fullscreen', entering);
      modal.classList.toggle('maximized', entering);
      if (btn) {
        btn.textContent = entering ? '⤢ Keluar' : '⛶ Fullscreen';
        btn.setAttribute('aria-pressed', entering ? 'true' : 'false');
      }
      if (entering) {
        const req = backdrop.requestFullscreen || backdrop.webkitRequestFullscreen;
        if (typeof req === 'function') {
          try {
            const p = req.call(backdrop);
            document._portalUsedNativeFs = true;
            if (p && typeof p.catch === 'function') {
              p.catch(() => { document._portalUsedNativeFs = false; });
            }
          } catch {
            document._portalUsedNativeFs = false;
          }
        }
      } else {
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        if (fsEl) {
          const exit = document.exitFullscreen || document.webkitExitFullscreen;
          if (typeof exit === 'function') {
            try { Promise.resolve(exit.call(document)).catch(() => {}); } catch {}
          }
        }
        document._portalUsedNativeFs = false;
      }
    },
    switchPreviewViewer() {
      if (!previewSourceKey) return;
      const nextMode = previewViewerMode === 'drive' ? 'gview' : 'drive';
      const wasMax = previewMaximized;
      this.openPreview(previewSourceKey, nextMode);
      if (wasMax) this.togglePreviewSize();
      showToast(nextMode === 'gview' ? 'Beralih ke Google Docs Viewer' : 'Beralih ke Google Drive Preview');
    },
    reloadPreview() {
      const frame = document.getElementById('drivePreviewFrame');
      const stage = document.getElementById('previewStage');
      const slowHint = document.getElementById('previewSlowHint');
      if (!frame || !previewSourceKey) return;
      const src = currentSourcesMap[previewSourceKey];
      const fileId = parseDriveFileId(src?.url || '');
      if (!fileId) return;
      if (stage) stage.classList.remove('is-loaded');
      if (slowHint) slowHint.hidden = true;
      frame.src = buildPreviewIframeUrl(fileId, previewViewerMode);
      frame.addEventListener('load', () => {
        if (stage) stage.classList.add('is-loaded');
      }, { once: true });
    },
    openAboutModal() {
      aboutModalOpen = true;
      document.getElementById('portalOverlayRoot')?.querySelector('#aboutBackdrop')?.remove();
      document.getElementById('portalOverlayRoot')?.insertAdjacentHTML('beforeend', `
        <div class="about-backdrop" id="aboutBackdrop" data-backdrop-close="about">
          <section class="about-modal" role="dialog" aria-modal="true" aria-labelledby="aboutTitle">
            <header>
              <h2 id="aboutTitle">Tentang Portal</h2>
              <button type="button" class="btn sm" data-action="close-about-modal">Tutup ✕</button>
            </header>
            <p>Portal belajar mandiri untuk 9 mata kuliah Semester 1 Prodi D4 TRK Polines: ringkasan ujian, uraian sesuai topik, flashcard 3D, simulasi ujian, dan 9 lab praktik interaktif.</p>
            <div class="about-release">
              <strong>Versi aktif · v${esc(PORTAL_META.version)}</strong>
              ${DATA.releases?.[0] ? `<span>${esc(DATA.releases[0].title)} · ${releaseDate(DATA.releases[0])}</span>` : ''}
              <button type="button" class="release-link" data-action="open-release">Lihat yang baru →</button>
            </div>
            <h3>Cara kerja</h3>
            <p>Portal dapat dipasang di layar utama HP (PWA). Modul, kuis, flashcard, dan lab tetap bisa dipakai offline. Berkas serta pratinjau Drive memerlukan internet. Login Google opsional untuk sinkronisasi progres.</p>
            <h3>Kredit</h3>
            <dl class="about-credits">
              <div class="about-credit-row">
                <dt>Pengembang</dt>
                <dd><strong>Akhmad Muwaffaq</strong> · D4 TRK Polines</dd>
              </div>
              <div class="about-credit-row">
                <dt>Terima Kasih</dt>
                <dd><strong>Tenova Satria Panjalu</strong> &amp; <strong>Indah Rahayu Novitaliani</strong></dd>
              </div>
            </dl>
            <p><a href="privacy.html">Kebijakan Privasi</a> · <a href="mailto:akhmadmuwaffaq@gmail.com?subject=Portal%20Belajar%20TI%20-%20Laporan%20Error">Lapor error / koreksi soal</a></p>
          </section>
        </div>
      `);
    },
    closeAboutModal() {
      aboutModalOpen = false;
      document.getElementById('aboutBackdrop')?.remove();
    },
    openLbInfoModal() {
      const overlay = document.getElementById('portalOverlayRoot');
      if (!overlay) return;
      overlay.querySelector('#lbInfoBackdrop')?.remove();
      lbInfoOpen = true;
      const gs = getGlobalStats();
      const maxModXp = gs.totalMods * 20;
      const maxExamXp = DATA.courses.length * 200;
      overlay.insertAdjacentHTML('beforeend', `
        <div class="about-backdrop" id="lbInfoBackdrop" data-backdrop-close="lb-info">
          <section class="about-modal lb-info-modal" role="dialog" aria-modal="true" aria-labelledby="lbInfoTitle">
            <header>
              <h2 id="lbInfoTitle">🏆 Cara Kerja Papan Semangat</h2>
              <button type="button" class="btn sm" data-action="close-lb-info" aria-label="Tutup">Tutup ✕</button>
            </header>
            <p class="lb-info-intro">Papan Semangat menampilkan 10 peserta teratas yang menyalakan opsi <strong>Tampilkan namaku</strong>. XP dihitung otomatis dari progres belajarmu.</p>

            <h3>Cara Mendapatkan XP</h3>
            <table class="lb-info-table">
              <thead>
                <tr><th>Aktivitas</th><th>Poin XP</th><th>Aturan</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Selesai 1 modul</strong></td>
                  <td class="lb-info-xp">+20 XP</td>
                  <td>Sekali per modul (${gs.totalMods} modul · maks ${maxModXp.toLocaleString('id-ID')} XP). Uncheck lalu centang ulang tidak menambah XP.</td>
                </tr>
                <tr>
                  <td><strong>Naikkan skor terbaik Simulasi Ujian</strong></td>
                  <td class="lb-info-xp">+2 XP / poin</td>
                  <td>Dihitung dari selisih kenaikan skor terbaik (${DATA.courses.length} matkul · maks ${maxExamXp.toLocaleString('id-ID')} XP). Skor awal 80 = +160 XP; naik ke 90 = +20 XP.</td>
                </tr>
                <tr>
                  <td><strong>Ulang ujian skor sama / turun</strong></td>
                  <td class="lb-info-xp">+0 XP</td>
                  <td>Tidak mengurangi XP, tetapi juga tidak menambah XP baru.</td>
                </tr>
              </tbody>
            </table>

            <h3>Periode, Urutan &amp; Live</h3>
            <ul>
              <li><strong>Mingguan:</strong> direset ke 0 setiap masuk minggu baru (<strong>Senin</strong>) saat progres akun disinkronkan.</li>
              <li><strong>Keseluruhan (Total):</strong> akumulasi semua XP dan tidak pernah direset.</li>
              <li><strong>Posisi seri:</strong> diurutkan berdasarkan pembaruan profil terbaru.</li>
              <li><strong>Pembaruan live:</strong> papan diperbarui otomatis tiap <strong>15 detik</strong> saat berada di halaman utama, serta langsung saat kembali ke tab atau selesai sinkron.</li>
            </ul>

            <h3>Nama Tampilan &amp; Privasi</h3>
            <ul>
              <li><strong>Nama tampil:</strong> otomatis memakai nama akun Google bersih (tanpa tag <code>[TI]</code>) jika belum diubah. Klik <strong>Ubah nama</strong> kapan saja untuk memakai nama panggilan (maks. 40 karakter).</li>
              <li><strong>Privasi:</strong> email, catatan pribadi, riwayat flashcard, dan progres detail tidak pernah ditampilkan ke orang lain. Matikan sakelar kapan saja untuk menyembunyikan namamu dari papan.</li>
            </ul>

            <div class="lb-info-note">
              <strong>Tips sinkronisasi:</strong> progres offline tetap tersimpan di perangkatmu dan otomatis ikut masuk ke papan setelah terhubung ke internet &amp; disinkronkan.
            </div>
          </section>
        </div>
      `);
    },
    closeLbInfoModal() {
      lbInfoOpen = false;
      document.getElementById('lbInfoBackdrop')?.remove();
    },
    openSourceDrawer(srcKey) {
      const src = currentSourcesMap[srcKey];
      if (!src) return;
      activeSourceKey = srcKey;
      const overlay = document.getElementById('portalOverlayRoot');
      if (!overlay) return;
      const prev = document.getElementById('sourceBackdrop');
      if (prev) prev.remove();
      overlay.insertAdjacentHTML('beforeend', renderSourceDrawerHtml(src, srcKey));
    },
    closeSourceDrawer() {
      activeSourceKey = null;
      const prev = document.getElementById('sourceBackdrop');
      if (prev) prev.remove();
    },
    copyActiveSourcePath() {
      const src = activeSourceKey ? currentSourcesMap[activeSourceKey] : null;
      if (!src) return;
      const val = resolvePathForCopy(src.relPath || src.file || src.title);
      copyText(val).then(ok => {
        showToast(ok ? '📋 Path sumber tersalin' : 'Gagal menyalin path');
      });
    },
    copyActiveSourceUrl() {
      const key = previewSourceKey || activeSourceKey;
      const src = key ? currentSourcesMap[key] : null;
      if (!src) return;
      const validUrl = S.safeExternalUrl(src.url || '');
      if (!validUrl) return;
      copyText(validUrl).then(ok => {
        showToast(ok ? '🔗 Tautan Drive tersalin' : 'Gagal menyalin tautan');
      });
    },
    jumpToSourceRef(courseId, modId, secId) {
      this.closeSourceDrawer();
      pendingScrollTarget = secId || null;
      if (route.view === 'course' && route.courseId === courseId && route.modId === modId) {
        if (secId) {
          focusSectionWithHighlight(secId);
          pendingScrollTarget = null;
        }
      } else {
        go(`#course/${courseId}/${modId}`);
      }
    },
    jumpToSection(secId) {
      focusSectionWithHighlight(secId);
    },
    jumpToModSection(courseId, modId, secId) {
      if (!courseId || !modId) return;
      examSession = null;
      pendingScrollTarget = secId || null;
      if (route.view === 'course' && route.courseId === courseId && route.modId === modId) {
        if (secId) {
          focusSectionWithHighlight(secId);
          pendingScrollTarget = null;
        }
      } else {
        go(`#course/${courseId}/${modId}`);
      }
    },
    openDataModal(focusSection) {
      dataModalOpen = true;
      importError = '';
      resetConfirmPending = false;
      syncOverlayModal();
      if (focusSection === 'privacy') {
        requestAnimationFrame(() => {
          const el = document.getElementById('modalPrivacySection');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      } else if (focusSection === 'profile') {
        requestAnimationFrame(() => {
          const inp = document.getElementById('profileDisplayNameInput');
          if (inp) {
            inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
            inp.focus();
            if (typeof inp.select === 'function') inp.select();
          }
        });
      }
    },
    closeDataModal() {
      dataModalOpen = false;
      pendingImport = null;
      importError = '';
      resetConfirmPending = false;
      syncOverlayModal();
    },
    saveProfileName() {
      const inp = document.getElementById('profileDisplayNameInput');
      const cleaned = S.sanitizeText(inp ? inp.value : '', St.MAX_NAME_LEN)
        .replace(/[\r\n\t]+/g, ' ')
        .trim();
      state.profile = state.profile || { displayName: '' };
      state.profile.displayName = cleaned;
      state.itemUpdatedAt = state.itemUpdatedAt || {};
      state.itemUpdatedAt['profile:displayName'] = new Date().toISOString();
      if (!saveState()) return;
      render();
      syncOverlayModal();
      showToast(cleaned ? `👤 Halo, ${cleaned}!` : 'Nama akan mengikuti akun Google saat sinkron');
      if (isCloudSignedIn() && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
        Actions.cloudSyncNow(true);
      }
    },
    exportBackup() {
      const erdState = (window.ERDLab && typeof window.ERDLab.getState === 'function')
        ? window.ERDLab.getState()
        : St.loadErdState(null);
      const payload = St.exportBackupPayload(state, erdState);
      if (erdState && !St.completeDiagram(erdState,payload.erdLab)) return showToast('Backup JSON gagal. Diagram tidak lengkap.');
      try { St.validateNotes(state, payload.portal); }
      catch (err) { return showToast('Backup JSON gagal. ' + err.message); }
      // Compact output keeps valid near-limit backups inside the same import budget.
      const json = JSON.stringify(payload);
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      if (blob.size > St.MAX_BACKUP_BYTES || !St.parseAndValidateBackup(json, blob.size).ok)
        return showToast('Backup JSON tidak dapat dipulihkan. Periksa ukuran dan isi data.');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const day = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `portal-ti-backup-${day}.json`;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('⬇️ Unduhan backup JSON dimulai. Periksa file sebelum reset.');
    },
    handleImportFile(file) {
      pendingImport = null;
      importError = '';
      if (!file) { syncOverlayModal(); return; }
      if (file.size > St.MAX_BACKUP_BYTES) {
        importError = 'Ukuran file backup melebihi batas aman 8 MiB.';
        syncOverlayModal();
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const res = St.parseAndValidateBackup(String(reader.result || ''), file.size);
        if (!res.ok) {
          importError = res.error;
          pendingImport = null;
        } else {
          importError = '';
          pendingImport = res;
        }
        syncOverlayModal();
      };
      reader.onerror = () => {
        importError = 'Gagal membaca file backup dari perangkat.';
        pendingImport = null;
        syncOverlayModal();
      };
      reader.readAsText(file, 'utf-8');
    },
    applyImport(mode) {
      if (!pendingImport) return;
      let next;
      try {
        next = mode === 'merge' ? Sync.mergeStates(state, pendingImport.portal) : St.sanitizeState(pendingImport.portal);
      } catch (err) {
        importError = err.message;
        return syncOverlayModal();
      }
      // A backup cannot grant permission to publish the current account.
      next.profile.leaderboardOptIn = state.profile.leaderboardOptIn === true;
      next.profile.optInPending = state.profile.optInPending === true;
      next.profile.consentAt = state.profile.consentAt;
      const diagram = document.getElementById('restoreErd')?.checked ? pendingImport.erdLab : null;
      const ts = St.saveImport(next, diagram);
      if (!ts) {
        importError = 'Pemulihan gagal disimpan. Periksa kapasitas penyimpanan browser.';
        return syncOverlayModal();
      }
      state = next;
      state.updatedAt = ts;
      revision++;
      saveFailed = false;
      if (diagram) window.ERDLab?.setState(diagram, false);
      pendingImport = null;
      importError = '';
      applyTheme();
      render();
      syncOverlayModal();
      showToast(mode === 'merge' ? '🔀 Progres berhasil digabungkan' : '📥 Progres berhasil dipulihkan');
    },
    cancelImport() {
      pendingImport = null;
      importError = '';
      syncOverlayModal();
    },
    askResetAll() {
      resetConfirmPending = true;
      syncOverlayModal();
    },
    cancelResetAll() {
      resetConfirmPending = false;
      syncOverlayModal();
    },
    confirmResetAll() {
      if (!St.clearAllStorage()) return showToast('Reset gagal. Periksa penyimpanan browser.');
      revision++;
      saveFailed = false;
      state = St.createDefaultState();
      if (window.ERDLab && typeof window.ERDLab.resetState === 'function') {
        window.ERDLab.resetState();
      }
      modQuizState = {};
      fcFilter = 'all';
      examSession = null;
      dataModalOpen = false;
      pendingImport = null;
      importError = '';
      resetConfirmPending = false;
      setEntryMode('');
      applyTheme();
      parseHash();
      render();
      syncOverlayModal();
      showToast('🗑️ Progres lokal profil aktif telah direset');
    },
    copyCode(btn) {
      const code = btn.closest('.code-wrap')?.querySelector('pre')?.innerText || '';
      copyText(code).then(ok => {
        if (!ok) return;
        const old = btn.textContent;
        btn.textContent = '✅ Tersalin';
        setTimeout(() => (btn.textContent = old), 1400);
      });
    },
    flipCard(el) {
      const back = el.classList.toggle('flipped');
      el.querySelector('.fc-face-front').inert = back;
      el.querySelector('.fc-face-back').inert = !back;
      el.querySelector('.flip-key').setAttribute('aria-pressed', String(back));
    },
    rateFlashcard(courseId, modId, cardIdx, rating, btnEl) {
      if (!['again', 'unsure', 'known'].includes(rating)) return;
      const key = `${courseId}:${modId}:${cardIdx}`;
      const becomingKnown = state.flashcards[key] !== 'known' && rating === 'known';
      if (state.flashcards[key] === rating) delete state.flashcards[key];
      else state.flashcards[key] = rating;
      touchItem('fc', key);
      saveState();
      if (becomingKnown) spawnMiniBurst(btnEl, '#22c55e');
      refreshFlashcardsSection();
    },
    setFlashcardFilter(f) {
      if (!['all', 'todo', 'unsure', 'known'].includes(f)) return;
      fcFilter = f;
      refreshFlashcardsSection();
    },
    resetFlashcardRatings(courseId, modId) {
      const prefix = `${courseId}:${modId}:`;
      Object.keys(state.flashcards).forEach(k => {
        if (k.startsWith(prefix)) {
          delete state.flashcards[k];
          touchItem('fc', k);
        }
      });
      saveState();
      fcFilter = 'all';
      refreshFlashcardsSection();
      showToast('Status hafalan flashcard direset');
    },
    onNoteInput(courseId, modId, val) {
      const key = `${courseId}:${modId}`;
      const safeVal = S.sanitizeText(val, St.MAX_NOTE_LEN);
      const present = Boolean(safeVal.trim());
      if (present) state.notes[key] = safeVal;
      else delete state.notes[key];
      touchItem('note', key);
      const saved = saveState();
      const st = document.getElementById('noteSaveStatus');
      if (st) st.textContent = !saved ? '⚠️ Belum tersimpan' : present ? '✅ Tersimpan otomatis di browser' : 'Belum ada catatan';
      syncSidebarNoteIndicator(courseId, modId, present);
    },
    clearNote(courseId, modId) {
      const key = `${courseId}:${modId}`;
      delete state.notes[key];
      touchItem('note', key);
      const saved = saveState();
      const ta = document.getElementById('moduleNoteTextarea');
      if (ta) ta.value = '';
      const st = document.getElementById('noteSaveStatus');
      if (st) st.textContent = saved ? 'Catatan dihapus' : '⚠️ Penghapusan belum tersimpan';
      syncSidebarNoteIndicator(courseId, modId, false);
    },
    answerModQuiz(qIdx, choice, correct) {
      if (modQuizState[qIdx]) return;
      pendingRetry.delete(Number(qIdx));
      modQuizState[qIdx] = { choice, correct };
      persistPractice();
      const item = document.querySelector(`[data-mod-q="${qIdx}"]`);
      if (!item) return;
      item.querySelector('.retry-label')?.remove();
      item.querySelectorAll('.opt-btn').forEach(b => {
        const letter = b.getAttribute('data-letter');
        if (letter === correct) {
          b.classList.add('correct');
          if (choice === correct) {
            b.classList.add('anim-pop');
            spawnMiniBurst(b, '#22c55e');
            setTimeout(() => b.classList.remove('anim-pop'), 300);
          }
        }
        if (letter === choice && choice !== correct) {
          b.classList.add('wrong', 'anim-shake');
          setTimeout(() => b.classList.remove('anim-shake'), 320);
        }
      });
      item.querySelector('.quiz-exp')?.classList.add('show');
      item.querySelectorAll('[data-reason]').forEach(n => n.hidden = n.dataset.reason !== choice);
      const reflection = item.querySelector('.think-again');
      if (reflection) reflection.hidden = choice === correct;
      const retry = document.getElementById('retryMistakes');
      if (retry && choice !== correct) retry.hidden = false;
      updateModQuizScore();
    },
    retryMistakes() {
      let first;
      for (const [i,v] of Object.entries(modQuizState)) {
        if (v.choice !== v.correct) {
          first ??= i;
          pendingRetry.add(Number(i));
          delete modQuizState[i];
        }
      }
      if (first == null) return;
      persistPractice();
      render();
      document.querySelector('[data-mod-q="'+first+'"] button')?.focus();
    },
    resetModQuiz() {
      pendingRetry.clear();
      modQuizState = {};
      persistPractice();
      render();
    },
    toggleEssay(btn) {
      const ans = btn.nextElementSibling;
      const shown = ans.classList.toggle('show');
      btn.textContent = shown ? '🙈 Sembunyikan Kerangka' : '👀 Lihat Kerangka Jawaban';
    },
    startExam(courseId, count) {
      const isUasMode = count === 'uas';
      const rawPool = examPool(courseId);
      const pool = isUasMode ? rawPool.filter(q => q.uas) : rawPool;
      if (!pool.length || (!isUasMode && count !== 'all' && !(Number(count) > 0))) return;
      if (state.examDrafts[courseId] && !state.examDrafts[courseId].submitted &&
          !window.confirm('Ganti sesi yang belum selesai? Unduh backup terlebih dahulu untuk menyimpan jawaban.')) return;
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const selected = count === 'all'
        ? pool
        : isUasMode
          ? pool.slice(0, Math.min(10, pool.length))
          : pool.slice(0, Math.min(Number(count), pool.length));
      examSession = { courseId, questions: selected, answers: {}, submitted: false, mode: isUasMode ? 'uas' : String(count) };
      rememberExam();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    pickExamOpt(qIdx, letter) {
      if (!examSession || examSession.submitted) return;
      if (!Number.isInteger(qIdx) || !examSession.questions[qIdx]?.opts.some(o => o.trim()[0] === letter)) return;
      examSession.answers[qIdx] = letter;
      const saved = rememberExam();
      const wrap = document.querySelector(`[data-exam-q="${qIdx}"]`);
      if (wrap) {
        wrap.querySelectorAll('.opt-btn').forEach(b => {
          b.classList.toggle('selected', b.getAttribute('data-letter') === letter);
        });
      }
      const answered = Object.keys(examSession.answers).length;
      const statusEl = document.getElementById('examProgressText');
      if (statusEl) statusEl.textContent = `${answered} / ${examSession.questions.length} terjawab${saved ? '' : ' · Belum tersimpan'}`;
    },
    submitExam() {
      if (!examSession || examSession.submitted) return;
      if (!St.unchanged(St.STORAGE_KEY) || St.sessionOwner() !== St.owner)
        return showToast('Data atau akun berubah. Muat ulang sebelum mengumpulkan.');
      examSession.submitted = true;
      let correct = 0;
      state.examMistakes = state.examMistakes || {};
      const modWrong = Object.create(null);
      const modSeen = Object.create(null);
      examSession.questions.forEach((q, i) => {
        const mKey = q.modId ? `${examSession.courseId}:${q.modId}` : '';
        if (mKey) modSeen[mKey] = true;
        if (examSession.answers[i] === q.ans) {
          correct++;
        } else if (mKey) {
          modWrong[mKey] = (modWrong[mKey] || 0) + 1;
        }
      });
      Object.keys(modSeen).forEach(mKey => {
        if (modWrong[mKey]) state.examMistakes[mKey] = modWrong[mKey];
        else delete state.examMistakes[mKey];
      });
      const total = examSession.questions.length;
      const score = total ? Math.round((correct / total) * 100) : 0;
      const nowIso = new Date().toISOString();
      const prev = state.bestExam[examSession.courseId];
      if (!prev || score >= prev.score) {
        const increase = Math.max(0, score - (prev?.score || 0)) * 2; ensureWeeklyXp(); state.profile=state.profile||{}; state.profile.xpTotal=(state.profile.xpTotal||0)+increase; state.profile.xpWeekly=(state.profile.xpWeekly||0)+increase;
        state.bestExam[examSession.courseId] = { score, correct, total, updatedAt: nowIso };
      }
      state.examHistory = Array.isArray(state.examHistory) ? state.examHistory : [];
      state.examHistory.unshift({ courseId: examSession.courseId, score, correct, total, takenAt: nowIso });
      state.examHistory = state.examHistory.slice(0, St.MAX_HISTORY);
      rememberExam();
      render();
      if (score >= 80) {
        const bigEl = document.querySelector('.exam-score-big');
        spawnMiniBurst(bigEl, '#4ade80');
        showToast(`🏆 Hebat! Skor ${score}%`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    exitExam(courseId) {
      if (examSession?.submitted) {
        delete state.examDrafts[courseId];
        saveState();
      }
      examSession = null;
      go(`#course/${courseId}`);
    },
    setCmapQuery(val) {
      cmapState.query = val || '';
      const wrap = document.getElementById('cmapContainer');
      if (wrap) {
        const c = getCourse(route.courseId);
        const mods = getModules(route.courseId);
        const st = getCourseStats(route.courseId);
        const pct = st.totalMods ? Math.round((st.doneMods / st.totalMods) * 100) : 0;
        wrap.outerHTML = renderConceptMap(c, mods, st, pct);
        const inp = document.getElementById('cmapSearchInput');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      }
    },
    setCmapFilter(f) {
      cmapState.filter = f;
      render();
    },
    setCmapView(v) {
      cmapState.view = v;
      render();
    },
    selectCmapNode(modId) {
      cmapState.selectedId = modId;
      render();
    },
    setMaterialsQuery(val) {
      materialsState.query = S.sanitizeText(val, 120);
      refreshMaterialsResults();
    },
    setMaterialsCourse(cid) {
      materialsState.courseId = (cid && cid !== 'all' && getCourse(cid)) ? cid : 'all';
      route.courseId = materialsState.courseId === 'all' ? null : materialsState.courseId;
      const targetHash = materialsState.courseId === 'all' ? '#materi' : `#materi/${materialsState.courseId}`;
      try {
        history.replaceState(null, '', location.pathname + targetHash);
      } catch {
        location.hash = targetHash;
      }
      render();
    },
    setMaterialsType(t) {
      if (!['all', 'pdf', 'ppt', 'docx', 'other'].includes(t)) return;
      materialsState.type = t;
      render();
    },
    resetMaterialsFilter() {
      materialsState = { query: '', courseId: 'all', type: 'all' };
      route.courseId = null;
      try {
        history.replaceState(null, '', location.pathname + '#materi');
      } catch {
        location.hash = '#materi';
      }
      render();
    },
    copyDirectUrl(rawUrl) {
      const valid = S.safeExternalUrl(rawUrl || '');
      if (!valid) return;
      copyText(valid).then(ok => {
        showToast(ok ? '🔗 Tautan Drive tersalin' : 'Gagal menyalin tautan');
      });
    },
    cloudSignIn() {
      if (!Cloud || !Cloud.isConfigured()) {
        showToast('Cloud Sync belum dikonfigurasi');
        return;
      }
      if (saveFailed) return showToast('Simpan progres lokal dahulu.');
      Cloud.signInWithGoogle().then(res => {
        if (res && !res.ok && res.error) {
          showToast(res.error);
          syncOverlayModal();
        }
      });
    },
    loadLeaderboard(silent = false) {
      if (!Cloud || typeof Cloud.getLeaderboard !== 'function' || leaderboardLoading) return;
      leaderboardLoading = true;
      if (!silent) {
        if (!patchLeaderboardDom()) render();
      }
      return Cloud.getLeaderboard(leaderboardPeriod).then(r => {
        leaderboardLoading = false;
        leaderboardLoaded = true;
        if (r && r.ok && Array.isArray(r.rows)) {
          const nextSig = makeLeaderboardSig(r.rows);
          leaderboardLastUpdated = new Date();
          const changed = nextSig !== leaderboardSignature || !silent;
          leaderboardRows = r.rows;
          leaderboardSignature = nextSig;
          if (changed) {
            if (!patchLeaderboardDom() && route.view === 'hub') render();
          } else {
            const stamp = document.getElementById('lbLastUpdated');
            if (stamp) stamp.textContent = formatLbTime(leaderboardLastUpdated);
          }
        } else {
          if (!silent) {
            if (!patchLeaderboardDom() && route.view === 'hub') render();
            showToast((r && r.error) || 'Gagal memuat peringkat');
          }
        }
      }).catch(() => {
        leaderboardLoading = false;
        if (!silent) {
          if (!patchLeaderboardDom() && route.view === 'hub') render();
          showToast('Gagal memuat peringkat');
        }
      });
    },
    cloudSyncNow(silent = false) {
      if (!Cloud || !Cloud.isConfigured()) return;
      if (saveFailed) return showToast('Simpan perubahan lokal sebelum sinkronisasi.');
      if (!silent) showToast('☁️ Menyinkronkan progres...');
      const start = revision;
      return Cloud.syncNow(state).then(res => {
        if (St.sessionOwner() !== St.owner) return checkAccount();
        if (!res?.ok || !res.mergedState) {
          if (typeof navigator !== 'undefined' && navigator.onLine === false) retrySync = true;
          syncOverlayModal();
          return showToast(res?.error || 'Sinkronisasi gagal');
        }
        retrySync = false;
        if (revision !== start) return showToast('Data berubah selama sinkronisasi. Sinkronkan lagi.');
        state = St.sanitizeState(res.mergedState);
        if (!saveState()) return;
        applyTheme();
        render();
        syncOverlayModal();
        if (route.view === 'hub' && Cloud?.getLeaderboard) Actions.loadLeaderboard(true);
        if (res.consentConflict) showToast('Izin peringkat berbeda. Publikasi dinonaktifkan. Periksa pilihan Anda.');
        else if (!silent) showToast('✅ Sinkronisasi cloud selesai');
      });
    },
    welcomeGoogleLogin() {
      if (!Cloud || typeof Cloud.isConfigured !== 'function' || !Cloud.isConfigured()) {
        showToast('Cloud Sync belum dikonfigurasi');
        return;
      }
      if (S.isLocalFileContext()) {
        showToast('Login Google hanya aktif di web (https/localhost). Gunakan Mode Tamu.');
        return;
      }
      Actions.cloudSignIn();
    },
    welcomeContinueGuest() {
      if (authCallbackPending || St.owner) return showToast('Periksa sesi Google sebelum masuk mode tamu.');
      const inp = document.getElementById('welcomeDisplayNameInput');
      if (inp) {
        const cleaned = S.sanitizeText(inp.value, St.MAX_NAME_LEN)
          .replace(/[\r\n\t]+/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        state.profile = state.profile || { displayName: '' };
        if (cleaned !== state.profile.displayName) {
          state.profile.displayName = cleaned;
          state.itemUpdatedAt = state.itemUpdatedAt || {};
          state.itemUpdatedAt['profile:displayName'] = new Date().toISOString();
          saveState();
        }
      }
      setEntryMode('guest');
      route = { view: 'hub', courseId: null, modId: null };
      if (location.hash === '#login' || location.hash === '#masuk') {
        try {
          history.replaceState(null, '', location.pathname + '#hub');
        } catch {
          location.hash = '#hub';
        }
      }
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const activeName = state.profile && state.profile.displayName ? state.profile.displayName : '';
      showToast(activeName ? `Halo, ${activeName}! Mode tamu aktif` : 'Mode tamu aktif • selamat belajar!');
    },
    cloudSignOut() {
      if (!Cloud) return;
      if (saveFailed && !window.confirm('Ada perubahan yang belum tersimpan. Keluar dan tinggalkan perubahan tersebut?')) return;
      Cloud.signOut().then(result => {
        if (!result.ok) return showToast('Sesi masih aktif. Muat ulang dan coba lagi.');
        location.reload();
      });
    }
  };
  window.PortalActions = Actions;

  function syncSidebarNoteIndicator(courseId, modId, hasNote) {
    const btn = document.querySelector(`#navList .nav-item[data-mod-id="${modId}"]`);
    if (!btn) return;
    let ind = btn.querySelector('.nav-note-ind');
    if (hasNote && !ind) {
      let wrap = btn.querySelector('.nav-indicators');
      if (!wrap) {
        wrap = document.createElement('span');
        wrap.className = 'nav-indicators';
        const qpill = btn.querySelector('.nav-qpill');
        btn.insertBefore(wrap, qpill || null);
      }
      ind = document.createElement('span');
      ind.className = 'nav-note-ind';
      ind.title = 'Memiliki catatan pribadi';
      ind.textContent = '📝';
      wrap.appendChild(ind);
    } else if (!hasNote && ind) {
      ind.remove();
    }
  }

  function updateModQuizScore() {
    const el = document.getElementById('modQuizScore');
    if (!el) return;
    const vals = Object.values(modQuizState);
    const total = Number(el.getAttribute('data-total') || 0);
    if (!vals.length) {
      el.textContent = `Belum dijawab (0 / ${total})`;
      return;
    }
    const correct = vals.filter(v => v.choice === v.correct).length;
    el.textContent = `Skor sementara: ${correct} / ${vals.length} benar (dari ${total} soal)`;
  }

  function refreshFlashcardsSection() {
    const sec = document.getElementById('sec-flashcards');
    if (!sec || route.view !== 'course') return;
    const mods = getModules(route.courseId);
    const mod = mods.find(m => m.id === route.modId);
    if (!mod || !(mod.flashcards && mod.flashcards.length)) return;
    const num = sec.getAttribute('data-sec-num') || '';
    sec.outerHTML = renderFlashcards(mod.flashcards, num, route.courseId, mod.id, true);
  }

  // ================= OPTIONAL WELCOME / LOGIN RENDER =================
  function renderWelcomeLoginView() {
    const gs = getGlobalStats();
    const labCount = DATA.courses.filter(c => getCourseStats(c.id).hasLab).length;
    const doneCount = Object.keys(state.done || {}).length;
    const notesCount = Object.keys(state.notes || {}).length;
    const fcCount = Object.keys(state.flashcards || {}).length;
    const localProgressExists = (doneCount + notesCount + fcCount + (state.examHistory || []).length) > 0;
    const cloudConfigured = Boolean(Cloud && typeof Cloud.isConfigured === 'function' && Cloud.isConfigured());
    const cloudInfo = cloudConfigured ? Cloud.getStatus() : { configured: false, signedIn: false, user: null, lastError: '' };
    const isFile = S.isLocalFileContext();
    const googleLogoSvg = `<svg class="welcome-google-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.2-1.4 3.5-5.5 3.5-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 2.8 14.6 1.9 12 1.9 6.5 1.9 2 6.4 2 11.9s4.5 10 10 10c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.3-.2-1.9H12z"/>
      <path fill="#34A853" d="M3.2 7.3l3.2 2.4c.9-2.2 3-3.8 5.6-3.8 1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 2.8 14.6 1.9 12 1.9c-3.9 0-7.2 2.2-8.8 5.4z"/>
      <path fill="#FBBC05" d="M12 21.9c2.5 0 4.7-.8 6.3-2.3l-3-2.5c-.8.6-1.9 1-3.3 1-2.6 0-4.7-1.7-5.5-4.1l-3.2 2.5c1.6 3.2 4.9 5.4 8.7 5.4z"/>
      <path fill="#4285F4" d="M21.6 12.1c0-.7-.1-1.3-.2-1.9H12v3.9h5.5c-.3 1.4-1.1 2.5-2.2 3.2l3 2.5c1.8-1.7 3.3-4.2 3.3-7.7z"/>
    </svg>`;

    let panelContent = '';
    if (authCallbackPending) {
      panelContent = `
        <div class="welcome-panel-head">
          <h2>⏳ Memverifikasi Login Google...</h2>
          <p>Mohon tunggu sebentar selagi kami menyelesaikan verifikasi aman dari Google.</p>
        </div>
        <button type="button" class="btn soft btn-guest-continue" data-action="welcome-continue-guest">Lanjut Tanpa Login</button>
      `;
    } else if (cloudInfo.signedIn) {
      const displayLabel = cloudInfo.user?.name || cloudInfo.user?.email || 'Akun Google';
      panelContent = `
        <div class="welcome-panel-head">
          <span class="status-chip ok">☁️ Cloud Sync Aktif</span>
          <h2>Sudah Masuk sebagai ${esc(displayLabel)}</h2>
          <p>${esc(cloudInfo.user?.email || 'Progres belajar tersinkron otomatis ke akun Google ini.')}</p>
        </div>
        <button type="button" class="btn primary btn-guest-continue" data-action="go" data-hash="#hub">Buka Hub Portal</button>
        <button type="button" class="btn soft btn-guest-continue" data-action="cloud-sign-out">Keluar dari Akun Google</button>
      `;
    } else {
      panelContent = `
        <div class="welcome-panel-head">
          <span class="welcome-kicker">Akses Opsional</span>
          <h2>Mulai Belajar</h2>
          <p>Masuk dengan Google agar progres dan catatan tersinkron lintas perangkat, atau langsung belajar sebagai tamu tanpa akun.</p>
        </div>
        ${cloudInfo.lastError ? `<div class="cloud-error-box">⚠️ ${esc(cloudInfo.lastError)}</div>` : ''}
        ${localProgressExists ? `
          <div class="welcome-local-pill">💾 Progres lokal tersimpan (${doneCount} modul, ${fcCount} flashcard, ${notesCount} catatan) tetap terpisah dari akun Google. Gunakan backup dan impor untuk memindahkannya.</div>
        ` : ''}
        ${cloudConfigured ? `
          <div class="welcome-option-block">
            <button type="button" class="btn-google-login" data-action="welcome-google-login"${isFile ? ' disabled aria-disabled="true"' : ''}>
              ${googleLogoSvg}
              <span>Masuk dengan Google</span>
            </button>
            <span class="welcome-helper">${isFile
              ? 'Login Google aktif saat dibuka lewat web (https:// atau localhost). Mode tamu tetap bisa dipakai offline sekarang.'
              : 'Simpan progres, flashcard, catatan, dan skor ujian ke cloud.'}</span>
          </div>
          <div class="welcome-divider"><span>atau</span></div>
        ` : ''}
        <div class="welcome-option-block">
          <input id="welcomeDisplayNameInput" class="modal-input welcome-name-input" type="text" maxlength="40"
            placeholder="Nama panggilan (opsional, boleh kosong)"
            value="${esc(state.profile?.displayName || '')}"
            data-enter-action="welcome-continue-guest" />
          <button type="button" class="btn primary btn-guest-continue" data-action="welcome-continue-guest">🚀 Lanjut Tanpa Login (Mode Tamu)</button>
          <span class="welcome-helper">Akses penuh seluruh materi, kuis, dan lab. Kamu tetap bisa masuk Google kapan saja lewat tombol di pojok kanan atas.</span>
        </div>
        <p class="welcome-foot-note">Login bersifat opsional • <a href="privacy.html">Kebijakan Privasi</a></p>
      `;
    }

    return `
      <div class="welcome-shell main-view-enter">
        <header class="welcome-topbar">
          <div class="hub-brand">
            <div class="hub-logo"><img src="assets/icon.svg" alt="" width="44" height="44" /></div>
            <div>
              <div class="portal-title-row"><strong>${esc(PORTAL_META.title)}</strong>${renderVersionBadge()}</div>
              <p>${esc(PORTAL_META.kelas)}</p>
            </div>
          </div>
          <div class="topbar-group">
            ${renderThemePicker()}
          </div>
        </header>

        <section class="welcome-card" aria-label="Halaman Selamat Datang dan Login Opsional">
          <div class="welcome-showcase">
            <span class="hero-badge">${esc(PORTAL_META.semester)}</span>
            <h2>Belajar Lebih Rapi, Lintas Perangkat.</h2>
            <p>Ringkasan ujian, uraian mendalam, latihan soal, dan lab praktik dalam satu tempat yang ringan dan tetap jalan saat offline.</p>
            <div class="welcome-metrics">
              <div class="welcome-metric"><strong>${gs.readyCourses}/${DATA.courses.length}</strong><span>Matkul Aktif</span></div>
              <div class="welcome-metric"><strong>${gs.totalMods}</strong><span>Modul Belajar</span></div>
              <div class="welcome-metric"><strong>${gs.totalQuiz}</strong><span>Soal PG</span></div>
              <div class="welcome-metric"><strong>${labCount}</strong><span>Lab Interaktif</span></div>
            </div>
            <ul class="welcome-benefits">
              <li><span>✓</span><span id="offlineStatus" role="status">${offlineStatus}</span></li>
              <li><span>✓</span><span>Mode Ringkas &amp; Detail sesuai topik</span></li>
              <li><span>✓</span><span>Cloud Sync opsional lintas HP &amp; laptop</span></li>
            </ul>
          </div>
          <div class="welcome-panel">
            ${panelContent}
          </div>
        </section>
      </div>
    `;
  }

  // ================= ILLUSTRATED HERO ART, AMBIENT THEMES & COURSE GLYPHS (OFFLINE SVG) =================
  function renderCourseGlyph(course, size = 16, cls = 'course-glyph-ico') {
    if (course && course.glyph) {
      return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${esc(course.glyph)}"/></svg>`;
    }
    return esc((course && course.icon) || '');
  }

  function renderAmbientConstellation(courseId) {
    switch (courseId) {
      case 'pti': // Jaringan informasi, globe, cloud & node konektivitas
        return `<g stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="118" cy="210" r="62" opacity=".72"/><ellipse cx="118" cy="210" rx="28" ry="62" opacity=".62"/><path d="M56 210h124M66 180h104M66 240h104" opacity=".55"/>
          <path d="M180 210h54l26-26h32" opacity=".65"/><circle cx="295" cy="184" r="4"/>
          <path d="M1268 185a28 28 0 0 1 52-10 22 22 0 0 1 36 18 20 20 0 0 1-6 39h-92a22 22 0 0 1-4-43 26 26 0 0 1 14-4z" opacity=".75"/>
          <path d="M1290 232v44m-24-44v28l-22 22m48-50v28l24 24" opacity=".58"/>
          <circle cx="1290" cy="280" r="4"/><circle cx="1244" cy="282" r="4"/><circle cx="1338" cy="284" r="4"/>
          <path d="M76 660l46-32 54 24 40-44M1248 690l52-40 58 28 42-34" opacity=".62"/>
          <circle cx="76" cy="660" r="5"/><circle cx="122" cy="628" r="5"/><circle cx="176" cy="652" r="5"/><circle cx="216" cy="608" r="4"/>
          <circle cx="1248" cy="690" r="5"/><circle cx="1300" cy="650" r="5"/><circle cx="1358" cy="678" r="5"/><circle cx="1400" cy="644" r="4"/>
        </g>
        <g fill="currentColor">
          <path class="amb-star s1" d="M210 132l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
          <path class="amb-star s2" d="M1200 135l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/>
          <path class="amb-star s3" d="M1330 560l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
          <path class="amb-star s4" d="M110 515l2.5 7.5 7.5 2.5-7.5 2.5-2.5 7.5-2.5-7.5-7.5-2.5 7.5-2.5z"/>
        </g>`;
      case 'k3': // Perisai K3, matriks risiko HIRADC 5x5 & chevron keselamatan
        return `<g stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
          <path d="M116 146l56 22v42c0 36-24 62-56 76-32-14-56-40-56-76v-42z" opacity=".75"/>
          <path d="M96 212l15 15 28-30" stroke-width="2.2" opacity=".8"/>
          <rect x="1238" y="152" width="120" height="120" rx="10" opacity=".62"/>
          <path d="M1268 152v120m30-120v120m30-120v120M1238 182h120m-120 30h120m-120 30h120" opacity=".42"/>
          <path d="M46 640l24-24m0 24l24-24m0 24l24-24m0 24l24-24M1270 704l24-24m0 24l24-24m0 24l24-24m0 24l24-24" stroke-width="2" opacity=".52"/>
          <path d="M116 544l46 78H70z" opacity=".65"/><path d="M116 574v22" stroke-width="2.2"/><circle cx="116" cy="608" r="2.2" fill="currentColor"/>
          <circle cx="1328" cy="596" r="46" stroke-dasharray="6 6" opacity=".55"/>
          <path d="M1328 568v56m-28-28h56" opacity=".55"/>
        </g>
        <g fill="currentColor">
          <path class="amb-star s1" d="M214 176l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
          <path class="amb-star s2" d="M1196 244l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="amb-star s3" d="M1370 508l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </g>`;
      case 'sbd': // Silinder basis data, ERD entity-relationship & SQL JOIN
        return `<g stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
          <ellipse cx="114" cy="176" rx="48" ry="16" opacity=".78"/>
          <path d="M66 176v82c0 9 21 16 48 16s48-7 48-16v-82M66 204c0 9 21 16 48 16s48-7 48-16M66 232c0 9 21 16 48 16s48-7 48-16" opacity=".68"/>
          <rect x="1224" y="154" width="84" height="52" rx="8" opacity=".72"/><path d="M1224 174h84" opacity=".55"/>
          <rect x="1318" y="244" width="84" height="52" rx="8" opacity=".72"/><path d="M1318 264h84" opacity=".55"/>
          <path d="M1308 180h46v64m-10-12l10 12 10-12" opacity=".62"/>
          <circle cx="102" cy="642" r="38" opacity=".65"/><circle cx="144" cy="642" r="38" opacity=".65"/>
          <rect x="1250" y="612" width="114" height="84" rx="10" opacity=".62"/>
          <path d="M1250 638h114M1288 638v58M1250 666h114" opacity=".46"/>
        </g>
        <g fill="currentColor">
          <path class="amb-star s1" d="M196 154l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
          <path class="amb-star s2" d="M1188 214l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="amb-star s3" d="M1360 554l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
          <path class="amb-star s4" d="M128 532l2.5 7.5 7.5 2.5-7.5 2.5-2.5 7.5-2.5-7.5-7.5-2.5 7.5-2.5z"/>
        </g>`;
      case 'algopro': // Kode </>, blok flowchart, decision diamond & perulangan
        return `<g stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M88 184l-26 24 26 24m56-48l26 24-26 24m-18-56l-18 64" stroke-width="2" opacity=".78"/>
          <rect x="1264" y="142" width="90" height="32" rx="16" opacity=".68"/>
          <path d="M1309 174v24m0 0l36 28-36 28-36-28z" opacity=".75"/>
          <path d="M1345 226h32v56h-68m0-28v28" opacity=".6"/>
          <rect x="1269" y="282" width="80" height="30" rx="6" opacity=".68"/>
          <path d="M74 606c-16 0-16 14-16 26s-12 18-12 18 12 6 12 18 0 26 16 26m104-88c16 0 16 14 16 26s12 18 12 18-12 6-12 18 0 26-16 26" stroke-width="1.8" opacity=".62"/>
          <path d="M98 634h56m-56 20h40m-40 20h52" opacity=".5"/>
          <path d="M1260 660a44 44 0 1 1 36 43m-8-14l8 14-14 8" opacity=".65"/>
        </g>
        <g fill="currentColor">
          <path class="amb-star s1" d="M198 150l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
          <path class="amb-star s2" d="M1214 198l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="amb-star s3" d="M1374 568l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </g>`;
      case 'so': // Terminal Linux $_, pohon proses, pipeline & kernel
        return `<g stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
          <rect x="52" y="156" width="136" height="94" rx="12" opacity=".72"/>
          <path d="M52 180h136" opacity=".52"/>
          <circle cx="70" cy="168" r="3"/><circle cx="82" cy="168" r="3"/><circle cx="94" cy="168" r="3"/>
          <path d="M72 204l14 12-14 12m24 0h38" stroke-width="2" opacity=".78"/>
          <circle cx="1312" cy="166" r="14" opacity=".75"/>
          <path d="M1312 180v28m0 0l-44 26m44-26l44 26m-44-26v32" opacity=".62"/>
          <rect x="1250" y="234" width="36" height="24" rx="6" opacity=".68"/>
          <rect x="1294" y="240" width="36" height="24" rx="6" opacity=".68"/>
          <rect x="1338" y="234" width="36" height="24" rx="6" opacity=".68"/>
          <circle cx="118" cy="642" r="46" opacity=".58"/><circle cx="118" cy="642" r="24" stroke-dasharray="5 5" opacity=".72"/>
          <path d="M1254 636h124m-124 24h92m-92 24h110" stroke-width="1.8" opacity=".55"/>
        </g>
        <g fill="currentColor">
          <path class="amb-star s1" d="M214 176l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
          <path class="amb-star s2" d="M1214 178l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="amb-star s3" d="M1344 554l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </g>`;
      case 'arkom': // Chip CPU, jalur PCB bus, pin memori & gerbang logika
        return `<g stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
          <rect x="76" y="168" width="84" height="84" rx="12" opacity=".76"/>
          <rect x="98" y="190" width="40" height="40" rx="6" opacity=".65"/>
          <path d="M94 148v20m24-20v20m24-20v20M94 252v20m24-20v20m24-20v20M56 186h20m-20 24h20m-20 24h20M160 186h20m-20 24h20m-20 24h20" opacity=".72"/>
          <path d="M1248 176h36c24 0 38 14 38 30s-14 30-38 30h-36zM1222 192h26m-26 28h26m74-14h42" stroke-width="1.6" opacity=".72"/>
          <path d="M40 600h58l30 30h44l24-24h28M1240 676h64l28-28h60" opacity=".62"/>
          <circle cx="40" cy="600" r="4"/><circle cx="224" cy="606" r="4"/><circle cx="1240" cy="676" r="4"/><circle cx="1392" cy="648" r="4"/>
          <path d="M68 672h18v-24h24v24h24v-24h24v24h18" opacity=".58"/>
        </g>
        <g fill="currentColor">
          <path class="amb-star s1" d="M214 144l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
          <path class="amb-star s2" d="M1200 148l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="amb-star s3" d="M1354 554l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </g>`;
      case 'matdis': // Graf berbobot, pohon biner & diagram Venn himpunan
        return `<g stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
          <path d="M72 224l42-64 56 36-32 68-66-40m42-64l24 104m-66-40l98-28" opacity=".68"/>
          <circle cx="72" cy="224" r="7" fill="currentColor" opacity=".5"/><circle cx="114" cy="160" r="7" fill="currentColor" opacity=".5"/>
          <circle cx="170" cy="196" r="7" fill="currentColor" opacity=".5"/><circle cx="138" cy="264" r="7" fill="currentColor" opacity=".5"/>
          <path d="M1310 156l-44 48m44-48l44 48m-44 0l-28 48m-16-48l28 48m16-48l42 48" opacity=".66"/>
          <circle cx="1310" cy="156" r="6"/><circle cx="1266" cy="204" r="6"/><circle cx="1354" cy="204" r="6"/>
          <circle cx="1238" cy="252" r="5"/><circle cx="1294" cy="252" r="5"/><circle cx="1396" cy="252" r="5"/>
          <circle cx="102" cy="634" r="42" opacity=".62"/><circle cx="144" cy="634" r="42" opacity=".62"/><circle cx="123" cy="598" r="42" opacity=".52"/>
          <path d="M1260 660l32-54 32 54m-50-18h36M1352 608v52m0-52h30m-30 26h24m-24 26h30" stroke-width="1.8" opacity=".58"/>
        </g>
        <g fill="currentColor">
          <path class="amb-star s1" d="M214 150l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
          <path class="amb-star s2" d="M1210 162l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="amb-star s3" d="M1364 532l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </g>`;
      case 'desain': // Kurva Bezier dengan handle vektor, grid tipografi & lingkaran warna
        return `<g stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
          <path d="M52 246C72 154 154 154 186 226" stroke-width="1.9" opacity=".78"/>
          <path d="M52 246l36-86m98 66l-32-72" stroke-dasharray="4 4" opacity=".62"/>
          <rect x="46" y="240" width="12" height="12" rx="2"/><rect x="180" y="220" width="12" height="12" rx="2"/>
          <circle cx="88" cy="160" r="5"/><circle cx="154" cy="154" r="5"/>
          <circle cx="1286" cy="204" r="42" opacity=".64"/><circle cx="1334" cy="204" r="42" opacity=".54"/><circle cx="1310" cy="242" r="42" opacity=".48"/>
          <path d="M72 678l36-92 36 92m-58-30h44" stroke-width="2" opacity=".66"/>
          <path d="M54 576h18m-18 0v18m108-18h-18m18 0v18M54 694h18m-18 0v-18m108 18h-18m18 0v-18" opacity=".52"/>
          <path d="M1252 672C1278 604 1344 604 1384 656" stroke-width="1.8" opacity=".68"/>
          <rect x="1246" y="666" width="10" height="10" rx="2"/><rect x="1378" y="650" width="10" height="10" rx="2"/>
        </g>
        <g fill="currentColor">
          <path class="amb-star s1" d="M210 144l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
          <path class="amb-star s2" d="M1214 148l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="amb-star s3" d="M1354 558l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </g>`;
      case 'bindo': // Buku terbuka, tanda petik editorial, ujung pena & garis manuskrip
        return `<g stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
          <path d="M118 176c-22-14-48-14-68-4v82c20-10 46-10 68 4 22-14 48-14 68-4v-82c-20-10-46-10-68 4zm0 0v82" opacity=".76"/>
          <path d="M68 196h34m-34 18h30m36-18h34m-34 18h30" opacity=".54"/>
          <path d="M1284 182c-16 0-26 12-26 28 0 12 8 20 18 20 8 0 14-6 14-14 0-7-5-12-12-12-3 0-6 1-8 3 2-10 8-16 18-18zm52 0c-16 0-26 12-26 28 0 12 8 20 18 20 8 0 14-6 14-14 0-7-5-12-12-12-3 0-6 1-8 3 2-10 8-16 18-18z" opacity=".62"/>
          <path d="M84 662l56-56 20 20-56 56-28 8zM132 614l20 20" opacity=".7"/>
          <path d="M1248 614h116m-116 24h94m-94 24h108m-108 24h76" stroke-width="1.6" opacity=".56"/>
        </g>
        <g fill="currentColor">
          <path class="amb-star s1" d="M214 148l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
          <path class="amb-star s2" d="M1208 158l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="amb-star s3" d="M1354 556l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </g>`;
      default: // Default TRK26 hub: sirkuit & bintang
        return `<g class="ambient-trace" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M40 160h76l34-34h52M1400 220h-84l-32 32h-48M64 680h62l28-28v-42M1384 740h-72l-30-30h-46"/>
          <circle cx="40" cy="160" r="3.5"/><circle cx="202" cy="126" r="3.5"/>
          <circle cx="1400" cy="220" r="3.5"/><circle cx="1236" cy="252" r="3.5"/>
          <circle cx="64" cy="680" r="3.5"/><circle cx="1384" cy="740" r="3.5"/>
        </g>
        <g class="ambient-stars" fill="currentColor">
          <path class="amb-star s1" d="M180 280l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
          <path class="amb-star s2" d="M1270 150l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/>
          <path class="amb-star s3" d="M1320 580l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
          <path class="amb-star s4" d="M120 520l2.5 7.5 7.5 2.5-7.5 2.5-2.5 7.5-2.5-7.5-7.5-2.5 7.5-2.5z"/>
        </g>`;
    }
  }

  let lastAmbientCourseKey = null;
  function syncCourseAtmosphere(courseId) {
    const key = courseId || '';
    const el = document.documentElement;
    if (el && typeof el.setAttribute === 'function') {
      if (key) el.setAttribute('data-course', key);
      else if (typeof el.removeAttribute === 'function') el.removeAttribute('data-course');
    }
    if (key === lastAmbientCourseKey) return;
    lastAmbientCourseKey = key;
    const svg = document.querySelector && document.querySelector('.ambient-constellation');
    if (svg) svg.innerHTML = renderAmbientConstellation(key);
  }

  function renderCourseHeroArt(courseId) {
    switch (courseId) {
      case 'pti':
        return `<svg class="hero-art hero-art-reader" viewBox="0 0 320 200" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.45)" stroke-width="1.5">
            <path d="M18 112h44l22-22h20M302 142h-36l-22-22M236 40l18-18h40"/>
            <circle cx="18" cy="112" r="3.5"/><circle cx="296" cy="22" r="3.5"/><circle cx="304" cy="142" r="3.5"/>
          </g>
          <g class="art-float">
            <circle cx="168" cy="104" r="56" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.62)" stroke-width="2.2"/>
            <ellipse cx="168" cy="104" rx="26" ry="56" stroke="rgba(255,255,255,0.52)" stroke-width="1.8"/>
            <path d="M112 104h112M122 78h92M122 130h92" stroke="rgba(255,255,255,0.46)" stroke-width="1.6"/>
            <path d="M204 66a16 16 0 0 1 30-5 13 13 0 0 1 20 11 12 12 0 0 1-3 23h-52a13 13 0 0 1-2-25 14 14 0 0 1 7-4z" fill="rgba(255,255,255,0.28)" stroke="#fff" stroke-width="1.8"/>
            <circle cx="114" cy="68" r="6" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
            <circle cx="222" cy="142" r="6" fill="#fbbf24" stroke="#fff" stroke-width="2"/>
          </g>
          <path class="art-star s1" fill="#ffc879" d="m140 10 4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/>
          <path class="art-star s2" fill="#ffc879" d="m282 70 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </svg>`;
      case 'k3':
        return `<svg class="hero-art hero-art-reader" viewBox="0 0 320 200" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.42)" stroke-width="1.5">
            <path d="M22 120h44l20-20M298 136h-36l-20-20M234 40l18-18h40"/>
            <circle cx="22" cy="120" r="3.5"/><circle cx="294" cy="22" r="3.5"/>
          </g>
          <g class="art-float">
            <path d="M168 32l62 24v46c0 40-26 68-62 82-36-14-62-42-62-82V56z" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.72)" stroke-width="2.4"/>
            <path d="M168 50l46 18v34c0 28-18 48-46 58-28-10-46-30-46-58V68z" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.38)" stroke-width="1.5"/>
            <path d="m146 106 16 16 32-34" stroke="#fde047" stroke-width="6"/>
          </g>
          <path class="art-star s1" fill="#fde68a" d="m106 24 4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/>
          <path class="art-star s2" fill="#fde68a" d="m268 78 3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
        </svg>`;
      case 'sbd':
        return `<svg class="hero-art hero-art-reader" viewBox="0 0 320 200" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.44)" stroke-width="1.5">
            <path d="M22 106h48M226 106h44l16-16M240 44l16-16h38"/>
            <circle cx="22" cy="106" r="3.5"/><circle cx="296" cy="28" r="3.5"/>
          </g>
          <g class="art-float">
            <ellipse cx="144" cy="58" rx="48" ry="17" fill="rgba(255,255,255,0.28)" stroke="#fff" stroke-width="2.2"/>
            <path d="M96 58v84c0 10 21 17 48 17s48-7 48-17V58" fill="rgba(255,255,255,0.15)" stroke="#fff" stroke-width="2.2"/>
            <path d="M96 86c0 10 21 17 48 17s48-7 48-17M96 114c0 10 21 17 48 17s48-7 48-17" stroke="rgba(255,255,255,0.68)" stroke-width="1.8"/>
            <rect x="206" y="76" width="66" height="52" rx="10" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.75)" stroke-width="1.8"/>
            <path d="M206 94h66M192 102h14m-6-6l6 6-6 6" stroke="#a7f3d0" stroke-width="2"/>
          </g>
          <path class="art-star s1" fill="#ffc879" d="m118 14 4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="art-star s2" fill="#ffc879" d="m282 132 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </svg>`;
      case 'so':
        return `<svg class="hero-art hero-art-reader" viewBox="0 0 320 200" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.4)" stroke-width="1.5">
            <path d="M16 116h42l20-20M298 140h-34l-20-20"/>
            <circle cx="16" cy="116" r="3.5"/><circle cx="300" cy="140" r="3.5"/>
          </g>
          <g class="art-float" transform="rotate(-4 166 102)">
            <rect x="78" y="38" width="174" height="124" rx="16" fill="rgba(15,23,42,0.52)" stroke="rgba(255,255,255,0.58)" stroke-width="2.2"/>
            <path d="M78 66h174" stroke="rgba(255,255,255,0.34)" stroke-width="1.6"/>
            <circle cx="98" cy="52" r="4" fill="#fb7185"/><circle cx="112" cy="52" r="4" fill="#fbbf24"/><circle cx="126" cy="52" r="4" fill="#34d399"/>
            <path d="m100 92 16 12-16 12" stroke="#34d399" stroke-width="4"/>
            <rect x="128" y="99" width="66" height="10" rx="5" fill="rgba(255,255,255,0.78)"/>
            <rect x="100" y="130" width="96" height="8" rx="4" fill="rgba(56,189,248,0.65)"/>
            <rect x="202" y="128" width="12" height="12" rx="2" fill="#34d399"/>
          </g>
          <path class="art-star s1" fill="#ffc879" d="m144 10 4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/>
          <path class="art-star s2" fill="#ffc879" d="m278 62 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </svg>`;
      case 'arkom':
        return `<svg class="hero-art hero-art-reader" viewBox="0 0 320 200" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.45)" stroke-width="1.5">
            <path d="M18 98h48M256 98h46M236 40l18-18h40M302 146h-34l-18-18"/>
            <circle cx="18" cy="98" r="3.5"/><circle cx="296" cy="22" r="3.5"/><circle cx="304" cy="146" r="3.5"/>
          </g>
          <g class="art-float">
            <rect x="114" y="46" width="108" height="108" rx="18" fill="rgba(255,255,255,0.16)" stroke="#fff" stroke-width="2.4"/>
            <rect x="140" y="72" width="56" height="56" rx="10" fill="rgba(255,255,255,0.28)" stroke="#7dd3fc" stroke-width="2"/>
            <path d="M138 26v20m30-20v20m30-20v20M138 154v20m30-20v20m30-20v20M94 70h20m-20 30h20m-20 30h20M222 70h20m-20 30h20m-20 30h20" stroke="#fff" stroke-width="2.8"/>
            <circle cx="168" cy="100" r="10" fill="#fde047"/>
          </g>
          <path class="art-star s1" fill="#ffc879" d="m88 22 4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="art-star s2" fill="#ffc879" d="m274 74 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </svg>`;
      case 'matdis':
        return `<svg class="hero-art hero-art-reader" viewBox="0 0 320 200" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.4)" stroke-width="1.5">
            <path d="M18 112h40l22-22M296 142h-36l-20-20"/>
            <circle cx="18" cy="112" r="3.5"/><circle cx="298" cy="142" r="3.5"/>
          </g>
          <g class="art-float">
            <path d="M106 134 156 52l78 24-28 78-100-20m50-82 50 102M106 134l128-58" stroke="rgba(255,255,255,0.58)" stroke-width="2.4"/>
            <path d="M106 134 156 52l78 24" stroke="#fde047" stroke-width="3.4"/>
            <circle cx="106" cy="134" r="12" fill="#c084fc" stroke="#fff" stroke-width="2.4"/>
            <circle cx="156" cy="52" r="13" fill="#fde047" stroke="#fff" stroke-width="2.4"/>
            <circle cx="234" cy="76" r="12" fill="#38bdf8" stroke="#fff" stroke-width="2.4"/>
            <circle cx="206" cy="154" r="11" fill="rgba(255,255,255,0.35)" stroke="#fff" stroke-width="2.2"/>
          </g>
          <path class="art-star s1" fill="#ffc879" d="m94 26 4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="art-star s2" fill="#ffc879" d="m274 114 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </svg>`;
      case 'desain':
        return `<svg class="hero-art hero-art-reader" viewBox="0 0 320 200" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.44)" stroke-width="1.5">
            <path d="M26 150C74 44 218 44 274 134" stroke-width="2.6" stroke="#fff"/>
            <path d="M26 150l54-92m194 76l-52-84" stroke-dasharray="5 5"/>
          </g>
          <g class="art-float">
            <rect x="20" y="144" width="12" height="12" rx="2" fill="#fff"/>
            <rect x="268" y="128" width="12" height="12" rx="2" fill="#fff"/>
            <circle cx="80" cy="58" r="6" fill="#fde047"/><circle cx="222" cy="50" r="6" fill="#fde047"/>
            <circle cx="148" cy="126" r="28" fill="rgba(251,113,133,0.42)" stroke="#fff" stroke-width="2"/>
            <circle cx="182" cy="126" r="28" fill="rgba(251,191,36,0.36)" stroke="#fff" stroke-width="2"/>
            <path d="m164 78 26 30-16 14-30-26 6-22z" fill="#fff" opacity=".92"/>
          </g>
          <path class="art-star s1" fill="#fde68a" d="m138 14 4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
          <path class="art-star s2" fill="#fde68a" d="m282 64 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </svg>`;
      case 'bindo':
        return `<svg class="hero-art hero-art-reader" viewBox="0 0 320 200" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.42)" stroke-width="1.5">
            <path d="M18 110h42l20-20M298 142h-36l-18-18"/>
            <circle cx="18" cy="110" r="3.5"/><circle cx="300" cy="142" r="3.5"/>
          </g>
          <g class="art-float" transform="rotate(-5 168 106)">
            <path d="M76 54q44-12 92 16v104q-46-24-92-14z" fill="rgba(255,255,255,0.92)"/>
            <path d="M168 70q48-28 92-16v106q-46-10-92 14z" fill="rgba(220,252,231,0.88)"/>
            <path d="M92 84h54m-54 16h48m-48 16h52m-52 16h34M184 86h54m-54 16h48m-48 16h40" stroke="#15803d" stroke-width="3.6" opacity=".62"/>
            <path fill="#f59e0b" d="M180 144l12-5v42l-6-4-6 7z"/>
            <path d="m224 128 36-36 12 12-36 36-18 6z" fill="#fde047" stroke="#14532d" stroke-width="2"/>
          </g>
          <path class="art-star s1" fill="#fde68a" d="m146 8 4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/>
          <path class="art-star s2" fill="#fde68a" d="m282 68 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        </svg>`;
      case 'algopro':
      default:
        return `<svg class="hero-art hero-art-reader" viewBox="0 0 340 220" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <g stroke="#cfc8ff" opacity=".52" stroke-width="1.5">
            <path d="M4 105h42l28-28h30M327 153h-32l-28-28M244 45l21-21h42M121 55 91 25H48"/>
            <circle cx="46" cy="25" r="4"/><circle cx="310" cy="24" r="4"/><circle cx="330" cy="153" r="4"/>
          </g>
          <g class="art-float" transform="rotate(-7 170 110)">
            <path fill="#8172ed" d="M53 69q62-22 117 9 55-31 117-9v127q-63-17-117 8-54-25-117-8z"/>
            <path fill="#c5befe" d="M61 60q51-20 109 10 58-30 109-10v126q-57-16-109 11-52-27-109-11z"/>
            <path fill="#fff" d="M67 49q49-12 103 18v122q-50-29-103-16z"/>
            <path fill="#eae8ff" d="M170 67q54-30 103-18v124q-53-13-103 16z"/>
            <path stroke="#6350cb" stroke-width="5" d="m103 76-12 9 12 11m26-15 11 12-11 8m-9-29-9 32"/>
            <path stroke="#aba5e5" stroke-width="4" d="M87 118q27-3 61 10m-61 8q27-3 61 10m-61 8q20-2 37 3m75-20q28-11 54-10m-54 27q20-8 37-9"/>
            <path stroke="#7365cf" stroke-width="3" d="m202 103 22-29 25 25z"/>
            <g fill="#6350cb" stroke="#fff" stroke-width="2"><circle cx="202" cy="103" r="7"/><circle cx="224" cy="74" r="7"/><circle cx="249" cy="99" r="7"/></g>
            <path fill="#ffb45f" d="M184 160l13-6v49l-7-5-6 9z"/>
          </g>
          <path class="art-star s1" fill="#ffc879" d="m151 6 5 15 15 5-15 5-5 15-5-15-15-5 15-5z"/>
          <path class="art-star s2" fill="#ffc879" d="m308 73 3 10 10 3-10 3-3 10-3-10-10-3 10-3z"/>
        </svg>`;
    }
  }

  function renderHeroArt(variant, courseId) {
    if (variant === 'reader' && courseId) {
      return renderCourseHeroArt(courseId);
    }
    if (variant === 'exam') {
      return `<svg class="hero-art hero-art-exam" viewBox="0 0 320 200" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
        <g stroke="currentColor" opacity=".42" stroke-width="1.5">
          <path d="M12 102h46l24-24h26M308 142h-36l-24-24M228 42l20-20h44M106 46 82 22H42"/>
          <circle cx="40" cy="22" r="3.5"/><circle cx="294" cy="22" r="3.5"/><circle cx="310" cy="142" r="3.5"/>
        </g>
        <g class="art-float" transform="rotate(-5 168 104)">
          <rect x="86" y="34" width="156" height="134" rx="18" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
          <rect x="102" y="54" width="124" height="16" rx="8" fill="rgba(255,255,255,0.28)"/>
          <circle cx="116" cy="94" r="10" fill="#34d399"/>
          <path d="m112 94 3 3 6-6" stroke="#0f172a" stroke-width="2.5"/>
          <rect x="134" y="88" width="84" height="10" rx="5" fill="rgba(255,255,255,0.78)"/>
          <circle cx="116" cy="126" r="10" fill="rgba(255,255,255,0.24)" stroke="rgba(255,255,255,0.6)" stroke-width="2"/>
          <rect x="134" y="120" width="66" height="10" rx="5" fill="rgba(255,255,255,0.52)"/>
          <rect x="102" y="148" width="48" height="8" rx="4" fill="#fbbf24"/>
        </g>
        <path class="art-star s1" fill="#ffc879" d="m146 8 4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/>
        <path class="art-star s2" fill="#ffc879" d="m282 68 3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
      </svg>`;
    }
    if (variant === 'materials') {
      return `<svg class="hero-art hero-art-materials" viewBox="0 0 320 200" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
        <g stroke="currentColor" opacity=".4" stroke-width="1.5">
          <path d="M18 112h42l22-22h28M302 138h-34l-24-24M236 44l18-18h40"/>
          <circle cx="18" cy="112" r="3.5"/><circle cx="296" cy="26" r="3.5"/><circle cx="304" cy="138" r="3.5"/>
        </g>
        <g class="art-float" transform="rotate(-4 166 108)">
          <path d="M84 62a14 14 0 0 1 14-14h42l14 14h78a14 14 0 0 1 14 14v72a14 14 0 0 1-14 14H98a14 14 0 0 1-14-14V62z" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.48)" stroke-width="2"/>
          <rect x="104" y="82" width="122" height="12" rx="6" fill="rgba(255,255,255,0.75)"/>
          <rect x="104" y="106" width="92" height="10" rx="5" fill="rgba(255,255,255,0.48)"/>
          <rect x="104" y="128" width="68" height="10" rx="5" fill="#fbbf24"/>
        </g>
        <path class="art-star s1" fill="#ffc879" d="m142 12 4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/>
        <path class="art-star s2" fill="#ffc879" d="m278 72 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
      </svg>`;
    }
    const cls = variant === 'study' ? 'hero-art hero-art-study' : 'hero-art hero-art-reader';
    return `<svg class="${cls}" viewBox="0 0 340 220" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
      <g stroke="#cfc8ff" opacity=".52" stroke-width="1.5">
        <path d="M4 105h42l28-28h30M327 153h-32l-28-28M244 45l21-21h42M121 55 91 25H48"/>
        <circle cx="46" cy="25" r="4"/><circle cx="310" cy="24" r="4"/><circle cx="330" cy="153" r="4"/>
      </g>
      <g class="art-float" transform="rotate(-7 170 110)">
        <path fill="#8172ed" d="M53 69q62-22 117 9 55-31 117-9v127q-63-17-117 8-54-25-117-8z"/>
        <path fill="#c5befe" d="M61 60q51-20 109 10 58-30 109-10v126q-57-16-109 11-52-27-109-11z"/>
        <path fill="#fff" d="M67 49q49-12 103 18v122q-50-29-103-16z"/>
        <path fill="#eae8ff" d="M170 67q54-30 103-18v124q-53-13-103 16z"/>
        <path stroke="#6350cb" stroke-width="5" d="m103 76-12 9 12 11m26-15 11 12-11 8m-9-29-9 32"/>
        <path stroke="#aba5e5" stroke-width="4" d="M87 118q27-3 61 10m-61 8q27-3 61 10m-61 8q20-2 37 3m75-20q28-11 54-10m-54 27q20-8 37-9"/>
        <path stroke="#7365cf" stroke-width="3" d="m202 103 22-29 25 25z"/>
        <g fill="#6350cb" stroke="#fff" stroke-width="2"><circle cx="202" cy="103" r="7"/><circle cx="224" cy="74" r="7"/><circle cx="249" cy="99" r="7"/></g>
        <path fill="#ffb45f" d="M184 160l13-6v49l-7-5-6 9z"/>
      </g>
      <path class="art-star s1" fill="#ffc879" d="m151 6 5 15 15 5-15 5-5 15-5-15-15-5 15-5z"/>
      <path class="art-star s2" fill="#ffc879" d="m308 73 3 10 10 3-10 3-3 10-3-10-10-3 10-3z"/>
    </svg>`;
  }

  // ================= HUB RENDER =================
  function studyGuide() {
    let recent = '';
    const reviews = [];
    for (const c of DATA.courses) for (const m of getStudyModules(c.id)) {
      const key = c.id + ':' + m.id;
      const href = '#course/' + esc(c.id) + '/' + esc(m.id);
      const title = esc(m.title);
      const code = esc(c.code);
      if (key === state.lastStudy) recent = `
        <a class="resume-link" href="${href}">
          <span><small>Lanjutkan bacaan · ${code}</small><strong>${title}</strong></span>
          <span class="resume-arrow" aria-hidden="true">Lanjut baca →</span>
        </a>`;
      const d = state.modulePractice?.[key];
      let practiceErrors = 0;
      if (d && m.quiz && d.version === practiceVersion(m.quiz)) {
        practiceErrors = m.quiz.filter((q,i) => d.answers[i] && d.answers[i] !== '-' && d.answers[i] !== q.ans).length;
      }
      const examErrors = Number(state.examMistakes?.[key] || 0);
      const errors = practiceErrors + examErrors;
      if (errors) {
        const sourceTag = practiceErrors && examErrors
          ? 'kuis & simulasi'
          : (examErrors ? 'simulasi' : '');
        reviews.push({ errors, href, title, code, sourceTag });
      }
    }
    reviews.sort((a,b)=>b.errors-a.errors);
    return `<section class="study-guide has-hero-art">
      ${renderHeroArt('study')}
      <div class="study-main"><span class="study-kicker">${esc(PORTAL_META.semester)} · ${esc(PORTAL_META.title)}</span><h1>Ruang belajar</h1>
        ${recent || '<p>Pilih mata kuliah untuk mulai membaca, lalu coba kuis di akhir modul.</p><a class="start-link" href="#materi">Jelajahi arsip materi →</a>'}
      </div>
      ${reviews.length ? `<details open class="study-review">
        <summary>Perlu dipelajari lagi <span>${reviews.length} modul</span></summary>
        <ul>${reviews.map(r=>`<li><button type="button" class="review-action" data-action="review-module" data-hash="${r.href}"><span><b>${r.code}</b> · ${r.title}<em>Ulang soal →</em></span><small>${r.errors} soal keliru${r.sourceTag ? ' · ' + r.sourceTag : ''}</small></button></li>`).join('')}</ul>
      </details>` : `<div class="study-tip"><strong>${recent?'Coba tanpa catatan':'Tips belajar'}</strong><p>Tutup catatan, jelaskan satu konsep dengan kata-katamu sendiri, lalu cek lewat kuis.</p></div>`}
    </section>`;
  }

  function renderHub() {
    ensureWeeklyXp();
    const filteredCourses = DATA.courses.filter(c => {
      const x = getCourseStats(c.id);
      return matchesHubProgressFilter(x, state.hubFilter);
    });
    const displayName = state.profile && state.profile.displayName ? state.profile.displayName : '';
    const subtitle = displayName
      ? `Halo, ${displayName} • ${PORTAL_META.kelas}`
      : PORTAL_META.kelas;

    return `
      <div class="hub-shell main-view-enter">
        <header class="hub-nav">
          <div class="hub-brand">
            <div class="hub-logo"><img src="assets/icon.svg" alt="" width="44" height="44" /></div>
            <div>
              <div class="portal-title-row"><strong>${esc(PORTAL_META.title)}</strong>${renderVersionBadge()}</div>
              <p>${esc(subtitle)}</p>
            </div>
          </div>
          <div class="topbar-group">
            <div class="mode-switch" title="Mode baca default saat membuka modul">
              <button type="button" class="mode-btn ${state.readMode === 'summary' ? 'active' : ''}" data-action="set-read-mode" data-mode="summary">⚡ Ringkas</button>
              <button type="button" class="mode-btn ${state.readMode === 'detail' ? 'active' : ''}" data-action="set-read-mode" data-mode="detail">📖 Detail</button>
            </div>
            <button type="button" class="btn soft" data-action="go" data-hash="#materi" title="Buka semua arsip materi Google Drive kelas">📂 Akses Materi</button>
            ${renderThemePicker()}
            ${renderCloudHeaderControl(false)}
            <button type="button" class="btn soft" data-action="open-data-modal" title="Profil, backup JSON, dan privasi">⚙️ Data</button>
          </div>
        </header>

        ${studyGuide()}

        <div class="hub-controls">
          <div class="global-search-wrap">
            <input class="global-search" id="globalSearchInput" type="search"
              value="${esc(state.globalQuery)}"
              placeholder="🔍 Cari topik 9 matkul (chmod, Python, Biner, Dijkstra, EYD)..."
              data-input-action="global-search" />
          </div>
          <div class="filter-pills">
            <button type="button" class="pill-btn ${state.hubFilter === 'all' ? 'active' : ''}" data-action="set-hub-filter" data-filter="all">Semua (${DATA.courses.length})</button>
            ${[['todo','Belum Dimulai'],['doing','Sedang Dipelajari'],['done','Selesai'],['review','Perlu Diulang']].map(([f,label])=>{const n=DATA.courses.filter(c=>matchesHubProgressFilter(getCourseStats(c.id),f)).length;return `<button type="button" class="pill-btn ${state.hubFilter===f?'active':''}" data-action="set-hub-filter" data-filter="${f}">${label} (${n})</button>`}).join('')}
          </div>
        </div>

        <div id="globalSearchBox"></div>

        <section class="course-grid">
          ${filteredCourses.map(c => renderCourseCard(c)).join('')}
        </section>
        <div class="class-board"><h2 class="board-label">Komunitas kelas</h2>${renderLeaderboardCard()}</div>
        ${renderFooter(true)}
      </div>
    `;
  }

  function formatLbTime(d) {
    if (!d || !(d instanceof Date) || Number.isNaN(d.getTime())) return 'Live';
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return `Live • ${hh}:${mm}:${ss}`;
  }

  function renderLeaderboardCard() {
    const signedIn = Boolean(Cloud && Cloud.getStatus && Cloud.getStatus().signedIn);
    if (!signedIn) {
      return `
        <section id="leaderboardCard" class="card leaderboard-card leaderboard-guest reveal-sec">
          <div class="leaderboard-guest-info">
            <div class="lb-trophy" aria-hidden="true">🏆</div>
            <div>
              <h3>Papan Semangat Kelas</h3>
              <p>Mode tamu tetap bisa belajar penuh. Masuk Google untuk melihat peringkat kelas dan menyimpan progres lintas perangkat.</p>
            </div>
          </div>
          <div class="lb-head-actions">
            <button type="button" class="btn soft sm" data-action="open-data-modal">Masuk Google</button>
            <button type="button" class="lb-help-btn" data-action="open-lb-info" aria-label="Cara kerja dan aturan XP Papan Semangat" title="Cara kerja & aturan XP">?</button>
          </div>
        </section>
      `;
    }

    const optIn = Boolean(state.profile?.leaderboardOptIn);
    const myName = getEffectiveDisplayName();
    const myXpTotal = Number(state.profile?.xpTotal || 0);
    const myXpWeekly = Number(state.profile?.xpWeekly || 0);
    const activeXp = leaderboardPeriod === 'weekly' ? myXpWeekly : myXpTotal;
    const isSelfRow = (rowName) => String(rowName || '').trim().toLowerCase() === myName.toLowerCase();
    const meIdx = leaderboardRows.findIndex(r => isSelfRow(r.display_name));

    const rankBadge = (i) => {
      if (i === 0) return '<span class="lb-rank medal" aria-label="Peringkat 1">🥇</span>';
      if (i === 1) return '<span class="lb-rank medal" aria-label="Peringkat 2">🥈</span>';
      if (i === 2) return '<span class="lb-rank medal" aria-label="Peringkat 3">🥉</span>';
      return `<span class="lb-rank num">${i + 1}</span>`;
    };

    const listHtml = leaderboardRows.length
      ? leaderboardRows.slice(0, 10).map((r, i) => {
          const xpVal = leaderboardPeriod === 'weekly' ? Number(r.xp_weekly || 0) : Number(r.xp_total || 0);
          const selfClass = isSelfRow(r.display_name) ? ' is-self' : '';
          const topClass = i < 3 ? ` lb-top-${i + 1}` : '';
          return `
            <li class="lb-row${selfClass}${topClass}">
              <div class="lb-row-left">
                ${rankBadge(i)}
                <span class="lb-avatar" aria-hidden="true">${esc(getInitials(r.display_name))}</span>
                <span class="lb-name">${esc(r.display_name)}${selfClass ? ' <span class="lb-you-badge">Kamu</span>' : ''}</span>
              </div>
              <span class="lb-xp">${xpVal} XP</span>
            </li>
          `;
        }).join('')
      : `<li class="lb-empty">${leaderboardLoading ? 'Memuat peringkat kelas...' : 'Belum ada peserta yang tampil. Klik <strong>Muat Ulang</strong> atau aktifkan sakelar di atas.'}</li>`;

    let selfText = '';
    if (!optIn) {
      selfText = `Privat • ${activeXp} XP`;
    } else if (meIdx >= 0) {
      const myRowXp = leaderboardPeriod === 'weekly'
        ? Number(leaderboardRows[meIdx].xp_weekly || 0)
        : Number(leaderboardRows[meIdx].xp_total || 0);
      selfText = `#${meIdx + 1} • ${myRowXp} XP`;
    } else {
      selfText = `Di luar 10 besar • ${activeXp} XP`;
    }

    return `
      <section id="leaderboardCard" class="card leaderboard-card">
        <div class="leaderboard-head">
          <div class="leaderboard-title-wrap">
            <div class="lb-trophy" aria-hidden="true">🏆</div>
            <div>
              <div class="lb-heading-line">
                <h3>Papan Semangat Kelas</h3>
                <span class="lb-live-pill" title="Diperbarui otomatis setiap 15 detik">
                  <span class="lb-live-dot" aria-hidden="true"></span>
                  <span id="lbLastUpdated">${esc(formatLbTime(leaderboardLastUpdated))}</span>
                </span>
              </div>
              <p class="leaderboard-sub">${leaderboardPeriod === 'weekly' ? 'Skor mingguan' : 'Akumulasi keseluruhan'} teman yang ikut tampil • otomatis diperbarui</p>
            </div>
          </div>
          <div class="lb-head-actions">
            <button type="button" class="btn sm lb-refresh-btn" data-action="refresh-leaderboard" title="Segarkan sekarang"${leaderboardLoading ? ' disabled' : ''}>
              ${leaderboardLoading ? 'Memuat…' : '↻'}
            </button>
            <button type="button" class="lb-help-btn" data-action="open-lb-info" aria-label="Cara kerja dan aturan XP Papan Semangat" title="Cara kerja & aturan XP">?</button>
          </div>
        </div>

        <div class="leaderboard-optin${optIn ? ' is-on' : ''}">
          <div class="lb-optin-copy">
            <div class="lb-optin-title">
              <span class="lb-status-dot" aria-hidden="true"></span>
              <strong>Tampilkan namaku di Papan Peringkat</strong>
            </div>
            <div class="lb-optin-meta">
              ${optIn
                ? `Tampil sebagai <strong>${esc(myName)}</strong> • <button type="button" class="lb-edit-link" data-action="open-data-modal" data-focus="profile">Ubah nama</button>`
                : 'Privat • hanya kamu yang dapat melihat XP-mu'}
            </div>
          </div>
          <label class="lb-switch" title="${optIn ? 'Sembunyikan namaku dari peringkat' : 'Tampilkan namaku di peringkat'}">
            <input type="checkbox" role="switch" aria-label="Tampilkan namaku di Papan Peringkat" aria-checked="${optIn ? 'true' : 'false'}" data-action="leaderboard-optin"${optIn ? ' checked' : ''} />
            <span class="lb-slider" aria-hidden="true"></span>
          </label>
        </div>

        <div class="leaderboard-meta-bar">
          <div class="leaderboard-xp-pills">
            <span class="lb-xp-pill"><span>Total</span><strong>${myXpTotal} XP</strong></span>
            <span class="lb-xp-pill"><span>Minggu ini</span><strong>${myXpWeekly} XP</strong></span>
          </div>
          <div class="leaderboard-tabs" role="tablist" aria-label="Periode Papan Peringkat">
            <button type="button" role="tab" aria-selected="${leaderboardPeriod === 'weekly' ? 'true' : 'false'}" class="lb-tab${leaderboardPeriod === 'weekly' ? ' active' : ''}" data-action="leaderboard-period" data-period="weekly">Mingguan</button>
            <button type="button" role="tab" aria-selected="${leaderboardPeriod === 'total' ? 'true' : 'false'}" class="lb-tab${leaderboardPeriod === 'total' ? ' active' : ''}" data-action="leaderboard-period" data-period="total">Keseluruhan</button>
          </div>
        </div>

        <ol class="leaderboard-list">${listHtml}</ol>

        <div class="leaderboard-self">
          <span class="lb-self-label">Posisimu</span>
          <strong class="lb-self-val">${esc(selfText)}</strong>
        </div>
      </section>
    `;
  }

  function renderCourseCard(c) {
    const st = getCourseStats(c.id);
    const pct = st.totalMods ? Math.round((st.doneMods / st.totalMods) * 100) : 0;
    const best = state.bestExam[c.id];
    const isReady = c.status === 'ready';
    const driveCnt = getCourseDriveCount(c.id);
    const bpMods = getBlueprintModules(c.id);

    return `
      <article class="course-card reveal-sec" data-course-card data-course-hash="#course/${esc(c.id)}">
        <div class="course-body">
          <div class="course-heading" style="--ink:${safeColor(c.accent)}">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${esc(c.glyph)}"/></svg>
            <div><strong class="course-code">${esc(c.code)}</strong><h3>${esc(c.name)}</h3></div>
          </div>
          <p class="course-desc">${esc(c.searchHint || c.desc)}</p>
          ${isReady ? `
            ${bpMods.length ? `<button type="button" class="course-uas-pill" data-action="go" data-hash="#course/${esc(c.id)}/${esc(bpMods[0].id)}">🎯 ${esc(bpMods[0].code || 'Kisi-Kisi UAS')} tersedia →</button>` : ''}
            <small>${st.totalQuiz} soal · ${st.labCount} lab${st.reviewMods ? ' · ' + st.reviewMods + ' ditandai' : ''}${best ? ' · Terbaik ' + best.score + '%' : ''}</small>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;">
                <span style="color:var(--muted);">Progres modul</span>
                <strong>${st.doneMods}/${st.totalMods} modul</strong>
              </div>
              <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${safeColor(c.accent)};"></div></div>
            </div>
            <div class="course-actions">
              <button type="button" class="btn primary course-main-action" data-action="go" data-hash="#course/${esc(c.id)}">Buka Modul</button>
              <button type="button" class="btn soft" data-action="go" data-hash="#exam/${esc(c.id)}">Simulasi Ujian</button>
              ${driveCnt > 0 ? `<button type="button" class="btn course-drive-btn" data-action="go" data-hash="#materi/${esc(c.id)}" title="Akses ${driveCnt} berkas Google Drive ${esc(c.code)}">Drive</button>` : ''}
            </div>
          ` : `
            <div class="course-actions">
              <button type="button" class="btn" disabled>Menunggu Pengisian Materi</button>
            </div>
          `}
        </div>
      </article>
    `;
  }

  function renderHubSearchResults() {
    const box = document.getElementById('globalSearchBox');
    if (!box) return;
    const q = (state.globalQuery || '').trim().toLowerCase();
    if (!q) {
      box.innerHTML = '';
      return;
    }
    const hits = [];
    DATA.courses.filter(c => c.status === 'ready').forEach(c => {
      getModules(c.id).forEach(m => {
        const hay = `${c.name} ${c.code} ${m.code} ${m.lec} ${m.title} ${m.summary} ${m.keywords || ''} ${(m.sections || []).map(s => s.heading + ' ' + (s.detail || '') + ' ' + (s.analogy || '')).join(' ')}`.toLowerCase();
        if (hay.includes(q)) hits.push({ course: c, mod: m, rank: m.title.toLowerCase().includes(q) ? 0 : m.isOverview ? 2 : 1 });
      });
    });

    if (!hits.length) {
      box.innerHTML = `<div class="search-results"><strong>Hasil pencarian "${esc(q)}":</strong> <span style="color:var(--muted);">Belum ada modul yang cocok di mata kuliah aktif.</span></div>`;
      return;
    }

    box.innerHTML = `
      <div class="search-results">
        <div style="font-size:13.5px;font-weight:700;">Ditemukan ${hits.length} modul untuk "${esc(q)}"</div>
        ${hits.sort((a,b) => a.rank - b.rank).map(h => `
          <a class="search-hit" href="#course/${esc(h.course.id)}/${esc(h.mod.id)}">
            <div>
              <div class="search-hit-course">${renderCourseGlyph(h.course, 14)}<span>${esc(h.course.name)} • ${esc(h.mod.code)}</span></div>
              <div style="font-weight:700;font-size:14px;">${esc(h.mod.title)}</div>
              <div style="font-size:12.5px;color:var(--muted);">${esc(h.mod.summary.slice(0, 110))}...</div>
            </div>
            <span class="btn sm soft">Buka →</span>
          </a>
        `).join('')}
      </div>
    `;
  }

  // ================= COURSE READER RENDER =================
  function buildJumpTargets(mod) {
    const items = [];
    (mod.sections || []).forEach((sec, idx) => {
      const short = (sec.heading || `Bagian ${idx + 1}`).split('(')[0].trim();
      const label = short.length > 22 ? short.slice(0, 21) + '…' : short;
      items.push({ id: `sec-${idx + 1}`, label: `${idx + 1}. ${label}` });
    });
    if (mod.flashcards && mod.flashcards.length) items.push({ id: 'sec-flashcards', label: '🃏 Flashcard' });
    if (mod.quiz && mod.quiz.length) items.push({ id: 'sec-quiz', label: '📝 Kuis' });
    const essayList = mod.essays || (mod.essay ? [mod.essay] : []);
    if (essayList.length) items.push({ id: 'sec-essays', label: '✍️ Esai' });
    if (!mod.isOverview) items.push({ id: 'sec-notes', label: '📓 Catatan' });
    return items;
  }

  function renderCourseReader() {
    const course = getCourse(route.courseId);
    const mods = getModules(course.id);
    const idx = Math.max(0, mods.findIndex(m => m.id === route.modId));
    const mod = mods[idx] || mods[0];
    const st = getCourseStats(course.id);
    const pct = st.totalMods ? Math.round((st.doneMods / st.totalMods) * 100) : 0;
    const modKey = `${course.id}:${mod.id}`;
    const isDone = !!state.done[modKey];
    const isFlagged = !!state.reviewFlags[modKey];

    const prev = idx > 0 ? mods[idx - 1] : null;
    const next = idx < mods.length - 1 ? mods[idx + 1] : null;
    const jumpTargets = !mod.isOverview ? buildJumpTargets(mod) : [];
    const heroSourcesHtml = renderSourceChips(mod.sources || mod.source, course.id);

    let secNum = 1;

    return `
      <div class="reader-app ${state.sidebarCollapsed ? 'sb-collapsed' : ''}">
        <div class="sidebar-backdrop" data-action="close-sidebar"></div><aside class="sidebar" id="sidebar">
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn" style="flex:1;" data-action="go" data-hash="#hub">← Hub</button>
            <button type="button" class="btn desktop-sb-btn" title="Tutup menu kiri (Ctrl+B)" data-action="toggle-desktop-sidebar">◧ Tutup</button>
            <button type="button" class="btn mobile-sb-close" data-action="close-sidebar">&times; Tutup</button>
          </div>
          <div class="sb-course-head" style="background:${safeGrad(course.gradient)}">
            <span class="sb-course-code">${renderCourseGlyph(course, 15)} ${esc(course.code)}</span>
            <h2>${esc(course.name)}</h2>
            <span>${st.totalMods} modul • ${st.totalQuiz} soal PG</span>
          </div>
          <input class="search-box" type="search" placeholder="🔍 Filter modul di matkul ini..." data-input-action="course-nav-filter" />
          <div class="progress-card">
            <div style="display:flex;justify-content:space-between;margin-bottom:5px;">
              <strong>Progres Matkul</strong>
              <span>${st.doneMods}/${st.totalMods} (${pct}%)</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${safeColor(course.accent)};"></div></div>
          </div>
          <button type="button" class="btn primary" data-action="go" data-hash="#exam/${esc(course.id)}">🎯 Simulasi Ujian (${st.totalQuiz} Soal)</button>
          <button type="button" class="btn soft" data-action="go" data-hash="#materi/${esc(course.id)}">📂 Akses Materi ${esc(course.code)} (${getCourseDriveCount(course.id)})</button>
          <div class="nav-list" id="navList">
            ${(() => {
              let stepNo = 0;
              return mods.map(m => {
                const hay = esc(`${m.code} ${m.lec} ${m.title} ${m.summary} ${m.keywords || ''}`.toLowerCase());
                const k = `${course.id}:${m.id}`;
                const done = !!state.done[k];
                const flagged = !!state.reviewFlags[k];
                const hasNote = Boolean(state.notes[k] && state.notes[k].trim());
                const isLab = isLabModule(m);
                const isBp = isBlueprintModule(m);
                let badge = '🗺️';
                if (isBp) badge = '🎯';
                else if (isLab) badge = '🧩';
                else if (!m.isOverview) {
                  stepNo++;
                  badge = done ? '✓' : String(stepNo);
                }
                const qLen = (m.quiz || []).length;
                return `
                  <button type="button" class="nav-item ${m.id === mod.id ? 'active' : ''} ${done ? 'is-done' : ''} ${isBp ? 'is-blueprint' : ''}" data-hay="${hay}" data-mod-id="${esc(m.id)}"
                    data-action="go" data-hash="#course/${esc(course.id)}/${esc(m.id)}" data-close-sb="1">
                    <span class="nav-badge ${done ? 'done' : ''} ${m.isOverview || isLab || isBp ? 'icon' : ''}">${badge}</span>
                    <div class="nav-meta">
                      <span class="nav-code">${esc(m.code)} • ${esc(m.lec)}</span>
                      <span class="nav-title">${esc(m.title)}</span>
                    </div>
                    <span class="nav-indicators">
                      ${m.uasFocus ? `<span class="nav-uas-pill" title="Masuk Kisi-Kisi UAS: ${esc(m.uasFocus)}">UAS</span>` : ''}
                      ${flagged ? `<span title="Perlu diulang">🔖</span>` : ''}
                      ${hasNote ? `<span class="nav-note-ind" title="Memiliki catatan pribadi">📝</span>` : ''}
                    </span>
                    ${qLen ? `<span class="nav-qpill">${qLen}</span>` : ''}
                  </button>
                `;
              }).join('');
            })()}
          </div>
        </aside>

        <main class="main main-view-enter" id="readerMain">
          <div class="reader-sticky-shell">
            <div class="topbar">
              <div class="topbar-group">
                <button type="button" class="btn mobile-menu-btn" data-action="toggle-sidebar">☰ Modul</button>
                <button type="button" class="btn desktop-sb-btn" title="Buka/tutup menu kiri (Ctrl+B)" data-action="toggle-desktop-sidebar">
                  ${state.sidebarCollapsed ? '◨ Buka Menu' : '◧ Fokus'}
                </button>
                ${!mod.isOverview && !isBlueprintModule(mod) ? `
                  <button type="button" class="btn sm ${isDone ? 'success' : ''}" data-action="toggle-done" data-course-id="${esc(course.id)}" data-mod-id="${esc(mod.id)}">
                    ${isDone ? '✅ Selesai' : '☐ Tandai Selesai'}
                  </button>
                  <button type="button" class="btn sm ${isFlagged ? 'warn-active' : ''}" data-action="toggle-review-flag" data-course-id="${esc(course.id)}" data-mod-id="${esc(mod.id)}" title="Tandai modul yang masih perlu diulang">
                    ${isFlagged ? '🔖 Perlu Diulang' : '🔖 Ulang'}
                  </button>
                ` : ''}
              </div>
              <div class="topbar-group">
                <div class="mode-switch" title="Ganti tingkat kedalaman materi">
                  <button type="button" class="mode-btn ${state.readMode === 'summary' ? 'active' : ''}" data-action="set-read-mode" data-mode="summary">⚡ Ringkas</button>
                  <button type="button" class="mode-btn ${state.readMode === 'detail' ? 'active' : ''}" data-action="set-read-mode" data-mode="detail">📖 Detail</button>
                </div>
                ${renderThemePicker()}
                ${renderCloudHeaderControl(true)}
                <button type="button" class="btn soft sm" data-action="open-data-modal" title="Profil, backup JSON, dan privasi">⚙️ Data</button>
                <button type="button" class="btn soft sm" data-action="print">🖨️ PDF</button>
              </div>
            </div>
            ${jumpTargets.length >= 2 ? `
              <nav class="jump-bar" id="jumpBar" aria-label="Lompat cepat bagian modul">
                <span class="jump-label">Lompat:</span>
                ${jumpTargets.map((jt, i) => `
                  <button type="button" class="jump-pill ${i === 0 ? 'active' : ''}" data-jump-btn="${esc(jt.id)}" data-action="jump-to" data-target="${esc(jt.id)}">${esc(jt.label)}</button>
                `).join('')}
              </nav>
            ` : ''}
          </div>

          <header class="hero has-hero-art" style="background:${safeGrad(mod.color || course.gradient)}">
            ${renderHeroArt('reader', course.id)}
            <div class="hero-badges">
              <span class="hero-badge">${renderCourseGlyph(course, 14)} ${esc(course.code)}</span>
              <span class="hero-badge">${esc(mod.code)} • ${esc(mod.lec)}</span>
              <span class="hero-badge">Mode: ${state.readMode === 'detail' ? '📖 Detail Lengkap' : '⚡ Rangkuman Cepat'}</span>
              ${isBlueprintModule(mod) ? `<span class="hero-badge hero-badge-uas">🎯 Jalur Fokus UAS</span>` : ''}
              ${mod.uasFocus ? `<span class="hero-badge hero-badge-uas">🎯 Fokus UAS · ${esc(mod.uasFocus)}</span>` : ''}
              ${isFlagged ? `<span class="hero-badge" data-flag-badge="1" style="background:rgba(251,191,36,0.32);">🔖 Perlu Diulang</span>` : ''}
            </div>
            <h2>${esc(mod.title)}</h2>
            <p>${esc(mod.summary)}</p>
            ${heroSourcesHtml ? `<div class="hero-sources">${heroSourcesHtml}</div>` : ''}
          </header>

          ${mod.quiz?.length ? '<aside class="study-prompt"><strong>Coba jelaskan tanpa melihat catatan</strong><p>'+esc(mod.flashcards?.[0]?.front || mod.title)+'</p><details><summary>Bandingkan jawabanmu</summary><p>'+esc(mod.flashcards?.[0]?.back || mod.summary)+'</p></details></aside>' : ''}
          ${mod.isOverview ? renderConceptMap(course, mods, st, pct) : ''}

          ${(mod.sections || []).map((sec, si) => renderSection(sec, secNum++, `sec-${si + 1}`, course.id)).join('')}

          ${(mod.flashcards && mod.flashcards.length) ? renderFlashcards(mod.flashcards, secNum++, course.id, mod.id) : ''}

          ${(mod.quiz && mod.quiz.length) ? renderModuleQuiz(mod.quiz, secNum++) : ''}

          ${renderModuleEssays(mod, secNum, !!(mod.essays?.length || mod.essay))}

          ${!mod.isOverview ? renderPersonalNotes(course.id, mod.id) : ''}

          <div class="footer-nav">
            <div>${prev ? `<button type="button" class="btn" data-action="go" data-hash="#course/${esc(course.id)}/${esc(prev.id)}">← ${esc(prev.code)}: ${esc(prev.title)}</button>` : ''}</div>
            <div>${next ? `<button type="button" class="btn primary" data-action="go" data-hash="#course/${esc(course.id)}/${esc(next.id)}">${esc(next.code)}: ${esc(next.title)} →</button>` : `<button type="button" class="btn primary" data-action="go" data-hash="#exam/${esc(course.id)}">🎯 Mulai Simulasi Ujian →</button>`}</div>
          </div>

          ${renderFooter()}
        </main>
      </div>
    `;
  }

  // ================= 5-LAYER DETAIL ENGINE =================
  function hasSectionDetail(sec) {
    return Boolean(
      sec.detail ||
      (sec.detailParagraphs && sec.detailParagraphs.length) ||
      (sec.detailPoints && sec.detailPoints.length) ||
      sec.analogy ||
      sec.workedExample ||
      (sec.pitfalls && sec.pitfalls.length) ||
      sec.detailTable ||
      sec.detailCode ||
      (sec.detailCompare && sec.detailCompare.length)
    );
  }

  function renderTableHtml(tbl) {
    if (!tbl || !tbl.headers || !tbl.rows) return '';
    return `
      <div class="table-wrap"><table>
        <thead><tr>${tbl.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${tbl.rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? '<strong>' + esc(c) + '</strong>' : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>
    `;
  }

  function renderCodeHtml(block) {
    if (!block) return '';
    const code = typeof block === 'string' ? block : block.code;
    const lang = typeof block === 'string' ? 'CODE' : (block.lang || 'CODE');
    const note = typeof block === 'string' ? '' : (block.note || '');
    return `
      <div class="code-wrap">
        <div class="code-bar">
          <span>${esc(lang)}</span>
          <button class="btn sm" type="button" data-action="copy-code">📋 Salin</button>
        </div>
        <pre>${esc(code)}</pre>
      </div>
      ${note ? `<div class="note-bar">${esc(note)}</div>` : ''}
    `;
  }

  function renderCompareCardsHtml(items) {
    if (!items || !items.length) return '';
    return `
      <div class="compare-grid">
        ${items.map(it => `
          <div class="compare-card">
            ${it.label ? `<div style="font-size:11.5px;font-weight:800;color:var(--primary);">${esc(it.label)}</div>` : ''}
            <div class="compare-before">
              <div class="compare-before-label">❌ Sebelum / Kurang Tepat</div>
              ${esc(it.before || it.wrong || '')}
            </div>
            <button type="button" class="btn soft sm compare-reveal-btn" data-action="toggle-compare">🔍 Cek Diagnosis & Perbaikan</button>
            <div class="collapse-wrap">
              <div class="collapse-inner">
                <div class="compare-after">
                  <div class="compare-after-label">✅ Sesudah / Perbaikan</div>
                  ${esc(it.after || it.right || '')}
                </div>
                ${(it.note || it.reason) ? `<div class="compare-note">💡 ${esc(it.note || it.reason)}</div>` : ''}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderWorkedExampleHtml(we, weKey) {
    const steps = we.steps || [];
    const total = steps.length;
    const visibleCount = Math.max(1, Math.min(total, workedProgress[weKey] ?? 1));
    const shownSteps = steps.slice(0, visibleCount);
    const doneAll = visibleCount >= total;

    return `
      <div class="detail-worked" data-worked-key="${esc(weKey)}">
        <div class="worked-header">
          <div>
            <div class="detail-label" style="margin-bottom:2px;">🧪 Contoh bertahap</div>
            ${we.title ? `<div class="worked-title">${esc(we.title)}</div>` : ''}
          </div>
          <span class="worked-progress">Langkah ${visibleCount} / ${total}</span>
        </div>
        ${(we.problem || we.intro) ? `<div class="worked-problem"><strong>Kasus:</strong> ${esc(we.problem || we.intro)}</div>` : ''}
        <div class="worked-steps">
          ${shownSteps.map((st, idx) => {
            const label = typeof st === 'string' ? `Langkah ${idx + 1}` : (st.label || `Langkah ${idx + 1}`);
            const body = typeof st === 'string' ? st : (st.body || st.text || '');
            const code = typeof st === 'object' && st.code ? st.code : '';
            const codeLang = typeof st === 'object' && st.lang ? st.lang : 'CONTOH';
            const note = typeof st === 'object' && st.note ? st.note : '';
            return `
              <div class="worked-step">
                <div class="worked-step-head">
                  <span class="worked-step-num">${idx + 1}</span>
                  <span class="worked-step-label">${esc(label)}</span>
                </div>
                <div class="worked-step-body">${esc(body)}</div>
                ${code ? renderCodeHtml({ code, lang: codeLang }) : ''}
                ${note ? `<div class="worked-step-note">${esc(note)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
        ${doneAll && (we.answer || we.summary) ? `<div class="worked-answer">✅ <strong>Kesimpulan:</strong> ${esc(we.answer || we.summary)}</div>` : ''}
        ${total > 1 ? `
          <div class="worked-controls">
            ${!doneAll ? `<button type="button" class="btn primary sm" data-action="next-worked" data-we-key="${esc(weKey)}">▶ Langkah Berikutnya (${visibleCount + 1}/${total})</button>` : ''}
            ${!doneAll ? `<button type="button" class="btn soft sm" data-action="reveal-worked" data-we-key="${esc(weKey)}">Buka Semua</button>` : ''}
            ${visibleCount > 1 ? `<button type="button" class="btn sm" data-action="reset-worked" data-we-key="${esc(weKey)}">↺ Ulangi</button>` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderDetailDrawer(sec) {
    if (!hasSectionDetail(sec)) return '';
    const isDetailMode = state.readMode === 'detail';
    const layerHints = [];
    if (sec.detail || sec.detailParagraphs?.length || sec.detailPoints?.length) layerHints.push('Uraian');
    if (sec.analogy) layerHints.push('Analogi');
    if (sec.workedExample?.steps?.length) layerHints.push('Contoh Langkah');
    if (sec.pitfalls?.length) layerHints.push('Jebakan Ujian');
    if (sec.detailTable || sec.detailCode || sec.detailCompare?.length) layerHints.push('Lampiran');
    const openLabel = `📖 Buka Detail${layerHints.length > 1 ? ` (${layerHints.join(' • ')})` : ''}`;

    const parasHtml = (sec.detailParagraphs && sec.detailParagraphs.length)
      ? sec.detailParagraphs.map(p => `<p>${esc(p)}</p>`).join('')
      : '';
    const pointsHtml = (sec.detailPoints && sec.detailPoints.length)
      ? `<ul>${sec.detailPoints.map(p => `<li>${esc(p)}</li>`).join('')}</ul>`
      : '';
    const textHtml = sec.detail ? `<p>${esc(sec.detail)}</p>` : '';

    let workedHtml = '';
    if (sec.workedExample && Array.isArray(sec.workedExample.steps) && sec.workedExample.steps.length) {
      const weKey = `we_${Object.keys(currentWorkedMap).length}`;
      currentWorkedMap[weKey] = sec.workedExample;
      workedHtml = renderWorkedExampleHtml(sec.workedExample, weKey);
    }

    const analogyHtml = sec.analogy ? `
      <div class="detail-analogy">
        <div class="detail-label">💡 Analogi Nyata</div>
        <div>${typeof sec.analogy === 'string'
          ? esc(sec.analogy)
          : `${sec.analogy.title ? `<strong>${esc(sec.analogy.title)}:</strong> ` : ''}${esc(sec.analogy.body || sec.analogy.text || '')}`}</div>
      </div>
    ` : '';

    const pitfallsHtml = (sec.pitfalls && sec.pitfalls.length) ? `
      <div class="detail-pitfalls">
        <div class="detail-label">⚠️ Jebakan Ujian & Salah Kaprah</div>
        <div class="pitfall-list">
          ${sec.pitfalls.map(pf => {
            if (typeof pf === 'string') return `<div class="pitfall-item"><span>• ${esc(pf)}</span></div>`;
            const wrongTxt = pf.wrong || pf.trap || '';
            return `
              <div class="pitfall-item">
                ${wrongTxt ? `<div class="pitfall-wrong">❌ ${esc(wrongTxt)}</div>` : ''}
                ${pf.why ? `<div class="pitfall-why">🔍 ${esc(pf.why)}</div>` : ''}
                ${pf.fix ? `<div class="pitfall-fix">✅ ${esc(pf.fix)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

    const extraTableHtml = sec.detailTable ? `
      <div class="detail-extra-block">
        <div class="detail-extra-title">📋 ${esc(sec.detailTable.title || 'Tabel Referensi Lengkap')}</div>
        ${renderTableHtml(sec.detailTable)}
      </div>
    ` : '';

    const extraCodeHtml = sec.detailCode ? `
      <div class="detail-extra-block">
        <div class="detail-extra-title">💻 ${esc(sec.detailCode.title || 'Contoh Skrip Beranotasi')}</div>
        ${renderCodeHtml(sec.detailCode)}
      </div>
    ` : '';

    const extraCompareHtml = (sec.detailCompare && sec.detailCompare.length) ? `
      <div class="detail-extra-block">
        <div class="detail-extra-title">🔁 Perbandingan Sebelum vs Sesudah</div>
        ${renderCompareCardsHtml(sec.detailCompare)}
      </div>
    ` : '';

    return `
      ${!isDetailMode ? `<button type="button" class="detail-toggle" data-open-label="${esc(openLabel)}" data-action="toggle-detail-box">${esc(openLabel)}</button>` : ''}
      <div class="collapse-wrap ${isDetailMode ? 'open' : ''}">
        <div class="collapse-inner">
          <div class="detail-box">
            <div class="detail-stack">
              ${(textHtml || parasHtml || pointsHtml) ? `
                <div>
                  <div class="detail-label">📖 Penjelasan Mendalam</div>
                  ${textHtml}
                  ${parasHtml}
                  ${pointsHtml}
                </div>
              ` : ''}
              ${analogyHtml}
              ${workedHtml}
              ${pitfallsHtml}
              ${extraTableHtml}
              ${extraCodeHtml}
              ${extraCompareHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSection(sec, num, secId, courseId) {
    let inner = '';
    if (sec.type === 'flow') {
      inner = `<div class="flow">${sec.steps.map(st => `
        <div class="flow-step">
          <h4>${esc(st.title)}</h4>
          <p>${esc(st.body)}</p>
          ${st.pill ? `<span class="pill">${esc(st.pill)}</span>` : ''}
        </div>`).join('')}</div>`;
      if (sec.note) inner += `<div class="note-bar">${esc(sec.note)}</div>`;
    } else if (sec.type === 'cards') {
      inner = `<div class="grid-cards">${sec.items.map(it => `
        <div class="mini-card ${it.highlight ? 'highlight' : ''}">
          <h4>${esc(it.title)}</h4>
          <p>${esc(it.body)}</p>
        </div>`).join('')}</div>`;
    } else if (sec.type === 'chips') {
      inner = `<div class="chips">${sec.chips.map(([k, v]) => `
        <div class="chip"><strong>${esc(k)}:</strong> ${esc(v)}</div>`).join('')}</div>`;
    } else if (sec.type === 'table') {
      inner = renderTableHtml(sec);
    } else if (sec.type === 'code') {
      inner = renderCodeHtml(sec);
    } else if (sec.type === 'formula') {
      inner = `
        <div class="formula-box">
          <div class="formula-eq">${esc(sec.equation)}</div>
          <div style="font-size:13.5px;color:var(--text);">${esc(sec.explain)}</div>
          ${sec.example ? `<div style="margin-top:8px;font-size:13px;color:var(--muted);"><strong>Contoh:</strong> ${esc(sec.example)}</div>` : ''}
        </div>
      `;
    } else if (sec.type === 'callout') {
      const tone = ['info', 'warn', 'success', 'danger'].includes(sec.tone) ? sec.tone : 'info';
      inner = `<div class="callout-box ${tone}">${sec.title ? `<strong>${esc(sec.title)}</strong><div style="margin-top:4px;">` : ''}${esc(sec.body || '')}${sec.title ? '</div>' : ''}</div>`;
    } else if (sec.type === 'compare') {
      inner = renderCompareCardsHtml(sec.items || []);
    } else if (sec.type === 'blueprint') {
      inner = `<ol class="blueprint-list">${(sec.items || []).map((it, idx) => {
        const numLabel = it.no != null ? it.no : (idx + 1);
        const modHash = it.modId ? `#course/${courseId}/${it.modId}` : '';
        return `
          <li class="blueprint-item">
            <span class="blueprint-num">${esc(numLabel)}</span>
            <div class="blueprint-body">
              <div class="blueprint-head">
                <strong>${esc(it.title || '')}</strong>
                ${it.tag ? `<span class="blueprint-tag">${esc(it.tag)}</span>` : ''}
              </div>
              ${it.focus ? `<p class="blueprint-focus">${esc(it.focus)}</p>` : ''}
              ${it.warn ? `<div class="blueprint-warn">⚠️ ${esc(it.warn)}</div>` : ''}
              ${(modHash || it.target) ? `
                <div class="blueprint-actions">
                  ${it.target ? `<button type="button" class="btn soft sm" data-action="jump-to" data-target="${esc(it.target)}">${esc(it.targetLabel || 'Lihat Bahasan ↓')}</button>` : ''}
                  ${modHash ? `<button type="button" class="btn sm" data-action="go" data-hash="${esc(modHash)}">${esc(it.modLabel || 'Buka Modul Terkait →')}</button>` : ''}
                </div>
              ` : ''}
            </div>
          </li>
        `;
      }).join('')}</ol>`;
      if (sec.note) inner += `<div class="note-bar">${esc(sec.note)}</div>`;
    } else if (sec.type === 'erd-lab') {
      inner = `<div class="erd-lab-mount" data-erd-preset="${esc(sec.preset || 'gas')}"></div>`;
    } else if (sec.type === 'lab') {
      const optsAttr = sec.options ? ` data-lab-opts="${esc(JSON.stringify(sec.options))}"` : '';
      inner = `<div class="portal-lab-mount" data-lab-id="${esc(sec.labId || '')}"${optsAttr}></div>`;
    }

    const sourcesHtml = renderSourceChips(sec.sources || sec.source, courseId);

    return `
      <section class="card reveal-sec" id="${esc(secId)}" data-jump-target="1">
        <div class="sec-head">
          <div class="sec-head-left">
            <span class="sec-num">${num}</span>
            <span>${esc(sec.heading)}</span>
          </div>
          ${sourcesHtml ? `<div class="sec-sources">${sourcesHtml}</div>` : ''}
        </div>
        ${inner}
        ${renderDetailDrawer(sec)}
      </section>
    `;
  }

  // ================= 3D FLASHCARDS WITH SELF-RATING =================
  function renderFlashcards(cards, num, courseId, modId, keepVisible = false) {
    let known = 0, unsure = 0, again = 0, unrated = 0;
    const decorated = cards.map((fc, idx) => {
      const status = state.flashcards[`${courseId}:${modId}:${idx}`] || '';
      if (status === 'known') known++;
      else if (status === 'unsure') unsure++;
      else if (status === 'again') again++;
      else unrated++;
      return { fc, idx, status };
    });

    const visible = decorated.filter(item => {
      if (fcFilter === 'todo') return item.status !== 'known';
      if (fcFilter === 'unsure') return item.status === 'unsure';
      if (fcFilter === 'known') return item.status === 'known';
      return true;
    });

    const pct = cards.length ? Math.round((known / cards.length) * 100) : 0;
    const statusLabel = (s) => s === 'known' ? '🟢 Paham' : s === 'unsure' ? '🟡 Ragu' : s === 'again' ? '🔴 Belum' : 'Baru';

    return `
      <section class="card reveal-sec${keepVisible ? ' is-visible' : ''}" id="sec-flashcards" data-jump-target="1" data-sec-num="${esc(num)}">
        <div class="sec-head">
          <div class="sec-head-left"><span class="sec-num">${num}</span><span>Flashcard 3D & Evaluasi Hafalan</span></div>
          <button type="button" class="btn sm" data-action="reset-fc" data-course-id="${esc(courseId)}" data-mod-id="${esc(modId)}">↺ Reset Status</button>
        </div>
        <div class="fc-toolbar">
          <div class="fc-mastery-wrap">
            <div class="fc-mastery-text">Paham <strong>${known}/${cards.length}</strong> (${pct}%) • Ragu ${unsure} • Belum ${again + unrated}</div>
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:var(--success);"></div></div>
          </div>
          <div class="filter-pills">
            <button type="button" class="pill-btn sm ${fcFilter === 'all' ? 'active' : ''}" data-action="set-fc-filter" data-filter="all">Semua (${cards.length})</button>
            <button type="button" class="pill-btn sm ${fcFilter === 'todo' ? 'active' : ''}" data-action="set-fc-filter" data-filter="todo">Belum Hafal (${cards.length - known})</button>
            <button type="button" class="pill-btn sm ${fcFilter === 'unsure' ? 'active' : ''}" data-action="set-fc-filter" data-filter="unsure">Ragu (${unsure})</button>
            <button type="button" class="pill-btn sm ${fcFilter === 'known' ? 'active' : ''}" data-action="set-fc-filter" data-filter="known">Paham (${known})</button>
          </div>
        </div>
        ${visible.length ? `
          <div class="fc-grid">
            ${visible.map(({ fc, idx, status }) => `
              <div class="fc-scene">
                <div class="fc-card-3d" data-action="flip-card">
                  <button type="button" class="flip-key" aria-label="Balik kartu: ${esc(fc.front)}" aria-pressed="false"></button>
                  <div class="fc-face fc-face-front ${status ? 'fc-rated-' + esc(status) : ''}">
                    <div class="fc-top-row">
                      <span style="font-size:11px;font-weight:700;color:var(--muted);">Kartu #${idx + 1}</span>
                      <span class="fc-status-pill ${esc(status)}">${statusLabel(status)}</span>
                    </div>
                    <div class="fc-front">${esc(fc.front)}</div>
                    <div class="fc-hint">👆 Klik untuk balik & uji ingatan</div>
                  </div>
                  <div class="fc-face fc-face-back" inert>
                    <div class="fc-back">${esc(fc.back)}</div>
                    <div class="fc-rate-row">
                      <button type="button" class="fc-rate-btn again ${status === 'again' ? 'active' : ''}" data-action="rate-flashcard" data-course-id="${esc(courseId)}" data-mod-id="${esc(modId)}" data-fc-idx="${idx}" data-rating="again">🔴 Belum</button>
                      <button type="button" class="fc-rate-btn unsure ${status === 'unsure' ? 'active' : ''}" data-action="rate-flashcard" data-course-id="${esc(courseId)}" data-mod-id="${esc(modId)}" data-fc-idx="${idx}" data-rating="unsure">🟡 Ragu</button>
                      <button type="button" class="fc-rate-btn known ${status === 'known' ? 'active' : ''}" data-action="rate-flashcard" data-course-id="${esc(courseId)}" data-mod-id="${esc(modId)}" data-fc-idx="${idx}" data-rating="known">🟢 Paham</button>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `<div class="note-bar">🎉 Tidak ada kartu di filter ini. Bagus sekali!</div>`}
      </section>
    `;
  }

  // Invalidate practice if a question, option order or answer changes.
  function practiceVersion(quiz) {
    let stamp = 2166136261;
    for (const c of JSON.stringify(quiz)) stamp = Math.imul(stamp ^ c.charCodeAt(0), 16777619);
    return (stamp >>> 0).toString(16);
  }

  function persistPractice() {
    const quiz = getModules(route.courseId).find(m => m.id === route.modId)?.quiz;
    if (!quiz) return;
    const key = route.courseId + ':' + route.modId;
    if (!pendingRetry.size && !Object.keys(modQuizState).length) delete state.modulePractice[key];
    else state.modulePractice[key] = {
      version: practiceVersion(quiz),
      answers: quiz.map((_,i) => modQuizState[i]?.choice || (pendingRetry.has(i) ? '?' : '-')).join('')
    };
    const vals = Object.values(modQuizState);
    if (vals.length === quiz.length && !pendingRetry.size && vals.every(v => v.choice === v.correct)) {
      if (state.examMistakes && state.examMistakes[key]) delete state.examMistakes[key];
    }
    saveState();
  }

  function renderModuleQuiz(quiz, num) {
    pendingRetry = new Set();
    modQuizState = {};
    const activeMod = getModules(route.courseId).find(m => m.id === route.modId);
    const modSections = activeMod?.sections || [];
    const draft = state.modulePractice?.[route.courseId + ':' + route.modId];
    if (draft?.version === practiceVersion(quiz)) quiz.forEach((q,i) => {
      const choice = draft.answers[i];
      if (choice === '?') pendingRetry.add(i);
      if (q.opts.some(o => o.trim()[0] === choice)) modQuizState[i] = { choice, correct:q.ans };
    });
    const answeredVals = Object.values(modQuizState);
    const correctCnt = answeredVals.filter(v => v.choice === v.correct).length;
    const scoreText = answeredVals.length
      ? `Skor sementara: ${correctCnt} / ${answeredVals.length} benar (dari ${quiz.length} soal)`
      : `Belum dijawab (0 / ${quiz.length})`;

    return `
      <section class="card reveal-sec" id="sec-quiz" data-jump-target="1">
        <div class="quiz-head-bar">
          <div class="sec-head-left"><span class="sec-num">${num}</span><span>Latihan Soal Pilihan Ganda (${quiz.length} Soal)</span></div>
          <div class="topbar-group">
            <span id="modQuizScore" data-total="${quiz.length}" style="font-size:12.5px;font-weight:700;color:var(--primary);">${scoreText}</span>
            <button id="retryMistakes" type="button" class="btn sm" data-action="retry-mistakes" ${answeredVals.some(v=>v.choice!==v.correct)?'':'hidden'}>Latih lagi yang keliru</button>
            <button type="button" class="btn sm" data-action="reset-mod-quiz">🔄 Ulangi Kuis</button>
          </div>
        </div>
        ${quiz.map((q, qi) => {
          const st = modQuizState[qi];
          const secIdx = Number.isInteger(q.sec) && modSections[q.sec] ? q.sec : -1;
          const secId = secIdx >= 0 ? `sec-${secIdx + 1}` : '';
          const secHeading = secIdx >= 0 ? (modSections[secIdx].heading || `Bagian ${secIdx + 1}`) : '';
          return `
            <div class="quiz-item" data-mod-q="${qi}">
              <p class="quiz-q">
                ${pendingRetry.has(qi) ? '<strong class="retry-label">Coba lagi · </strong>' : ''}${qi + 1}. ${esc(q.q)}</p>
              <div class="quiz-opts">
                ${q.opts.map(o => {
                  const letter = o.trim().charAt(0);
                  let cls = 'opt-btn';
                  if (st) {
                    if (letter === st.correct) cls += ' correct';
                    else if (letter === st.choice && st.choice !== st.correct) cls += ' wrong';
                  }
                  return `<button type="button" class="${cls}" data-letter="${esc(letter)}" data-action="answer-mod-quiz" data-q-idx="${qi}" data-choice="${esc(letter)}" data-correct="${esc(q.ans)}">${esc(o)}</button>`;
                }).join('')}
              </div>
              <div class="quiz-exp ${st ? 'show' : ''}" aria-live="polite">
                ${q.opts.map(option => {
                  const letter = option.trim()[0];
                  const reason = explainChoice(q,letter);
                  return reason ? '<p data-reason="'+letter+'" '+(st?.choice===letter?'':'hidden')+'>'+reason+'</p>' : '';
                }).join('')}
                <strong>Jawaban: ${esc(q.ans)}.</strong> ${esc(q.exp)}
                <p class="think-again" ${!st || st.choice === st.correct ? 'hidden' : ''}>Sebelum mengulang, jelaskan dengan bahasamu sendiri mengapa pilihanmu berbeda dari jawaban yang tepat.</p>
                ${secId ? `<div class="quiz-mat-link-row"><button type="button" class="btn soft sm quiz-mat-link" data-action="jump-to-section" data-sec-id="${esc(secId)}">📖 Lihat bagian materi: ${esc(secHeading)} ↑</button></div>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </section>
    `;
  }

  function renderModuleEssays(mod, num, hasEssays) {
    const list = mod.essays || (mod.essay ? [mod.essay] : []);
    if (!hasEssays || !list.length) return '';
    return `
      <section class="card reveal-sec" id="sec-essays" data-jump-target="1">
        <div class="sec-head">
          <div class="sec-head-left"><span class="sec-num">${num}</span><span>${esc(mod.essayHeading || `Latihan Essay & Studi Kasus (${list.length} Kasus)`)}</span></div>
        </div>
        ${list.map((es, i) => `
          <div class="essay-box" id="essay-${i + 1}">
            ${(es.title || es.badge) ? `
              <div class="essay-head-row">
                ${es.badge ? `<span class="essay-badge">${esc(es.badge)}</span>` : ''}
                ${es.title ? `<strong>${esc(es.title)}</strong>` : ''}
              </div>
            ` : ''}
            <p style="margin-top:0"><strong>${es.title ? 'Soal:' : `Kasus ${list.length > 1 ? (i + 1) : ''}:`}</strong> ${esc(es.case)}</p>
            ${es.note ? `<div class="essay-note">⚠️ ${esc(es.note)}</div>` : ''}
            <button type="button" class="btn primary sm" data-action="toggle-essay">👀 Lihat Kerangka Jawaban</button>
            <div class="essay-ans">
              <strong>Poin Kunci Jawaban:</strong>
              <ol>${es.points.map(p => `<li>${esc(p)}</li>`).join('')}</ol>
              ${es.code ? renderCodeHtml({ code: es.code, lang: es.codeLang || 'PYTHON' }) : ''}
            </div>
          </div>
        `).join('')}
      </section>
    `;
  }

  function renderPersonalNotes(courseId, modId) {
    const key = `${courseId}:${modId}`;
    const val = state.notes[key] || '';
    return `
      <section class="card reveal-sec" id="sec-notes" data-jump-target="1">
        <div class="sec-head">
          <div class="sec-head-left">
            <span class="sec-num">📝</span>
            <span>Catatan Pribadi Modul Ini</span>
          </div>
        </div>
        ${state.noteVersions[key]?.length ? `<details><summary>Versi catatan lain hasil penggabungan (lokal)</summary>${state.noteVersions[key].map(text => `<pre style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(text)}</pre>`).join('')}</details>` : ''}
        <textarea id="moduleNoteTextarea" class="notes-textarea" maxlength="${St.MAX_NOTE_LEN}"
          placeholder="Tulis rumus cepat, pertanyaan untuk dosen, atau poin yang sering keliru di sini... (tersimpan otomatis di browser)"
          data-input-action="module-note" data-course-id="${esc(courseId)}" data-mod-id="${esc(modId)}">${esc(val)}</textarea>
        <div class="notes-footer">
          <span class="notes-status" id="noteSaveStatus">${saveFailed ? '⚠️ Belum tersimpan' : val.trim() ? '✅ Tersimpan otomatis di browser' : 'Belum ada catatan'}</span>
          <div class="notes-actions">
            <button type="button" class="btn sm" data-action="clear-note" data-course-id="${esc(courseId)}" data-mod-id="${esc(modId)}">🗑️ Hapus Catatan</button>
          </div>
        </div>
      </section>
    `;
  }

  // ================= EXAM SIMULATOR RENDER =================
  function renderExamView() {
    const course = getCourse(route.courseId);
    const st = getCourseStats(course.id);
    const best = state.bestExam[course.id];
    const bpMods = getBlueprintModules(course.id);
    const uasPoolCount = examPool(course.id).filter(q => q.uas).length;

    examSession = restoreExam(course.id);
    if (!examSession) {
      return `
        <div class="hub-shell main-view-enter" style="max-width:860px;">
          <div class="hub-nav">
            <button type="button" class="btn" data-action="go" data-hash="#course/${esc(course.id)}">← Kembali ke Materi ${esc(course.code)}</button>
            <div class="topbar-group">
              ${bpMods.length ? `<button type="button" class="btn soft sm" data-action="go" data-hash="#course/${esc(course.id)}/${esc(bpMods[0].id)}">🎯 Kisi-Kisi UAS</button>` : ''}
              ${renderThemePicker()}
              <button type="button" class="btn soft sm" data-action="open-data-modal">⚙️ Data</button>
              <button type="button" class="btn" data-action="go" data-hash="#hub">🏠 Hub Utama</button>
            </div>
          </div>
          <header class="hero has-hero-art" style="background:${safeGrad(course.gradient)}">
            ${renderHeroArt('exam')}
            <div class="hero-badges">
              <span class="hero-badge">${renderCourseGlyph(course, 14)} Simulasi Ujian</span>
              <span class="hero-badge">Bank Soal: ${st.totalQuiz} PG</span>
              ${uasPoolCount >= 10 ? `<span class="hero-badge hero-badge-uas">🎯 ${uasPoolCount} Soal Fokus Kisi-Kisi</span>` : ''}
              ${best ? `<span class="hero-badge">🏆 Skor Terbaik: ${best.score}%</span>` : ''}
            </div>
            <h2>Simulasi Ujian - ${esc(course.name)}</h2>
            <p>Soal diambil acak dari seluruh modul yang tersedia di mata kuliah ini. Setelah selesai dikumpulkan, kamu langsung mendapat skor akhir beserta pembahasan tiap nomor.</p>
          </header>
          <section class="card">
            ${state.examDrafts[course.id] ? '<p role="alert">Sesi tersimpan tidak cocok dengan bank soal ini. Unduh backup sebelum memulai sesi baru.</p>' : ''}
            <h3 style="margin-top:0;">Pilih Jumlah Soal Latihan</h3>
            <div class="grid-cards">
              ${uasPoolCount >= 10 ? `
                <div class="mini-card highlight">
                  <h4>🎯 Fokus Kisi-Kisi UAS (10 Soal)</h4>
                  <p>Diambil khusus dari ${uasPoolCount} soal yang selaras dengan kisi-kisi resmi UAS.</p>
                  <button type="button" class="btn primary" style="margin-top:10px;width:100%;" data-action="start-exam" data-course-id="${esc(course.id)}" data-count="uas">Mulai Fokus Kisi-Kisi (10)</button>
                </div>
              ` : ''}
              <div class="mini-card">
                <h4>⚡ Pemanasan (10 Soal)</h4>
                <p>Cocok untuk cek pemahaman cepat dalam 5 menit.</p>
                <button type="button" class="btn primary" style="margin-top:10px;width:100%;" data-action="start-exam" data-course-id="${esc(course.id)}" data-count="10">Mulai 10 Soal</button>
              </div>
              <div class="mini-card">
                <h4>📘 Paket Standar (20 Soal)</h4>
                <p>Cakupan lebih merata lintas bab seperti pola kuis besar.</p>
                <button type="button" class="btn primary" style="margin-top:10px;width:100%;" data-action="start-exam" data-course-id="${esc(course.id)}" data-count="20">Mulai 20 Soal</button>
              </div>
              <div class="mini-card highlight">
                <h4>🔥 Ujian Lengkap (${st.totalQuiz} Soal)</h4>
                <p>Uji seluruh bank soal dari semua bab tanpa terkecuali.</p>
                <button type="button" class="btn primary" style="margin-top:10px;width:100%;" data-action="start-exam" data-course-id="${esc(course.id)}" data-count="all">Mulai Semua (${st.totalQuiz})</button>
              </div>
            </div>
          </section>
          ${renderFooter()}
        </div>
      `;
    }

    const total = examSession.questions.length;
    const answered = Object.keys(examSession.answers).length;
    let correct = 0;
    if (examSession.submitted) {
      examSession.questions.forEach((q, i) => {
        if (examSession.answers[i] === q.ans) correct++;
      });
    }
    const score = total ? Math.round((correct / total) * 100) : 0;

    return `
      <div class="hub-shell main-view-enter" style="max-width:900px;">
        <div class="topbar">
          <div class="topbar-group">
            <button type="button" class="btn" data-action="exit-exam" data-course-id="${esc(course.id)}">← Keluar Simulasi</button>
            <strong class="exam-top-course">${renderCourseGlyph(course, 16)} ${esc(course.name)}</strong>
          </div>
          <div class="topbar-group">
            <span id="examProgressText" style="font-size:13px;font-weight:700;color:var(--primary);">${answered} / ${total} terjawab${saveFailed ? ' · Belum tersimpan' : ''}</span>
            ${renderThemePicker()}
            ${!examSession.submitted
              ? `<button type="button" class="btn primary" data-action="submit-exam">✅ Kumpulkan & Nilai</button>`
              : `<button type="button" class="btn primary" data-action="start-exam" data-course-id="${esc(course.id)}" data-count="${total}">🔄 Acak Ulang</button>`}
          </div>
        </div>

        ${examSession.submitted ? `
          <div class="exam-result-card">
            <div>
              <div style="font-size:12px;text-transform:uppercase;opacity:.85;font-weight:700;">Hasil Simulasi Ujian</div>
              <div class="exam-score-big${score >= 80 ? ' celebrate' : ''}" data-count-to="${score}" data-count-suffix="%">${score}%</div>
              <div style="font-size:14px;margin-top:4px;">Benar <strong>${correct}</strong> dari <strong>${total}</strong> soal • ${score >= 80 ? 'Mantap, siap ujian!' : score >= 65 ? 'Cukup baik, cek lagi nomor yang salah.' : 'Perlu review ulang modul yang masih merah.'}</div>
            </div>
            <div class="topbar-group">
              <button type="button" class="btn" data-action="start-exam" data-course-id="${esc(course.id)}" data-count="${total}">🔄 Coba Lagi</button>
              <button type="button" class="btn" data-action="exit-exam" data-course-id="${esc(course.id)}">📚 Kembali ke Materi</button>
            </div>
          </div>
        ` : ''}

        <section class="card">
          ${examSession.questions.map((q, i) => {
            const picked = examSession.answers[i];
            return `
              <div class="quiz-item" data-exam-q="${i}">
                <div style="font-size:11.5px;font-weight:700;color:var(--primary);margin-bottom:4px;">${esc(q.modCode)} • ${esc(q.modTitle)}</div>
                <p class="quiz-q">${i + 1}. ${esc(q.q)}</p>
                <div class="quiz-opts">
                  ${q.opts.map(o => {
                    const letter = o.trim().charAt(0);
                    let cls = 'opt-btn';
                    if (!examSession.submitted && picked === letter) cls += ' selected';
                    if (examSession.submitted) {
                      if (letter === q.ans) cls += ' correct';
                      else if (picked === letter && picked !== q.ans) cls += ' wrong';
                    }
                    return `<button type="button" class="${cls}" data-letter="${esc(letter)}" data-action="pick-exam-opt" data-q-idx="${i}" data-choice="${esc(letter)}">${esc(o)}</button>`;
                  }).join('')}
                </div>
                ${examSession.submitted ? (() => {
                  const targetMod = getModules(course.id).find(m => m.id === q.modId || m.code === q.modCode);
                  const secIdx = Number.isInteger(q.sec) && targetMod?.sections?.[q.sec] ? q.sec : 0;
                  const secId = targetMod?.sections?.[secIdx] ? `sec-${secIdx + 1}` : '';
                  const secHeading = targetMod?.sections?.[secIdx]?.heading || q.modTitle;
                  const jumpBtn = targetMod
                    ? `<div class="quiz-mat-link-row"><button type="button" class="btn soft sm quiz-mat-link" data-action="jump-to-mod-section" data-course-id="${esc(course.id)}" data-mod-id="${esc(targetMod.id)}" data-sec-id="${esc(secId)}">📖 Pelajari di ${esc(q.modCode)}: ${esc(secHeading)} →</button></div>`
                    : '';
                  return `<div class="quiz-exp show">${picked === q.ans ? '✅' : '❌'} ${picked && picked !== q.ans ? '<p>'+explainChoice(q,picked)+'</p>' : ''}<strong>Kunci: ${esc(q.ans)}.</strong> ${esc(q.exp)}${jumpBtn}</div>`;
                })() : ''}
              </div>
            `;
          }).join('')}
        </section>
      </div>
    `;
  }

  // ================= CONCEPT MAP & SOURCE INDEX =================
  function renderConceptMap(course, mods, st, pct) {
    const contentMods = getStudyModules(course.id);
    const labMods = getLabModules(course.id);
    const bpMods = getBlueprintModules(course.id);
    const nextUnread = contentMods.find(m => !state.done[`${course.id}:${m.id}`]) || contentMods[0];
    const reviewCount = contentMods.filter(m => state.reviewFlags[`${course.id}:${m.id}`]).length;
    const uasCount = contentMods.filter(m => Boolean(m.uasFocus)).length;
    const activeFilter = (cmapState.filter === 'uas' && !uasCount) ? 'all' : cmapState.filter;

    const q = (cmapState.query || '').trim().toLowerCase();
    const filtered = contentMods.filter(m => {
      const k = `${course.id}:${m.id}`;
      const done = !!state.done[k];
      const flagged = !!state.reviewFlags[k];
      if (activeFilter === 'done' && !done) return false;
      if (activeFilter === 'todo' && done) return false;
      if (activeFilter === 'review' && !flagged) return false;
      if (activeFilter === 'uas' && !m.uasFocus) return false;
      if (!q) return true;
      const secText = (m.sections || []).map(s => s.heading || '').join(' ');
      const hay = `${m.code} ${m.lec} ${m.title} ${m.summary} ${m.keywords || ''} ${m.uasFocus || ''} ${secText}`.toLowerCase();
      return hay.includes(q);
    });

    let activeMod = filtered.find(m => m.id === cmapState.selectedId) || filtered[0] || contentMods[0];
    if (activeMod) cmapState.selectedId = activeMod.id;

    const half = Math.ceil(filtered.length / 2);
    const leftNodes = filtered.slice(0, half);
    const rightNodes = filtered.slice(half);

    const renderNodeBtn = (m, idxGlobal) => {
      const k = `${course.id}:${m.id}`;
      const done = !!state.done[k];
      const flagged = !!state.reviewFlags[k];
      const isSel = activeMod && activeMod.id === m.id;
      const qCnt = (m.quiz || []).length;
      const fcCnt = (m.flashcards || []).length;
      const accent = safeColor(course.accent);
      return `
        <button type="button" class="cmap-node ${done ? 'done' : ''} ${isSel ? 'selected' : ''}"
          data-action="select-cmap-node" data-mod-id="${esc(m.id)}"
          data-dbl-action="go" data-hash="#course/${esc(course.id)}/${esc(m.id)}"
          title="Klik untuk pratinjau cepat • Klik ganda untuk langsung buka">
          <div class="cmap-node-top">
            <span class="cmap-step-num" style="background:${done ? 'var(--success)' : accent}">${done ? '✓' : idxGlobal}</span>
            <span class="cmap-node-code">${esc(m.code)} • ${esc(m.lec)}</span>
          </div>
          <div class="cmap-node-title">${esc(m.title)}</div>
          <div class="cmap-node-meta">
            <span>📝 ${qCnt} PG</span>
            ${fcCnt ? `<span>🃏 ${fcCnt} Kartu</span>` : ''}
            ${m.uasFocus ? `<span class="cmap-uas-tag">🎯 Fokus UAS</span>` : ''}
            ${flagged ? `<span>🔖 Ulang</span>` : ''}
          </div>
        </button>
      `;
    };

    const previewHtml = activeMod ? `
      <div class="cmap-preview">
        <div class="cmap-preview-head">
          <div>
            <span class="cmap-preview-badge" style="background:${safeColor(course.accent)}">${esc(activeMod.code)} • ${esc(activeMod.lec)}</span>
            <h3>${esc(activeMod.title)}</h3>
          </div>
          <div class="topbar-group">
            <button type="button" class="btn sm ${state.done[`${course.id}:${activeMod.id}`] ? 'success' : ''}"
              data-action="toggle-done" data-course-id="${esc(course.id)}" data-mod-id="${esc(activeMod.id)}">
              ${state.done[`${course.id}:${activeMod.id}`] ? '✅ Selesai' : '☐ Tandai'}
            </button>
            <button type="button" class="btn primary sm" data-action="go" data-hash="#course/${esc(course.id)}/${esc(activeMod.id)}">🚀 Buka Modul →</button>
          </div>
        </div>
        <p class="cmap-preview-summary">${esc(activeMod.summary)}</p>
        <div class="cmap-topics-label">📌 Pokok Bahasan di Modul Ini:</div>
        <div class="cmap-topic-pills">
          ${(activeMod.sections || []).map(s => `
            <span class="cmap-topic-pill" data-action="go" data-hash="#course/${esc(course.id)}/${esc(activeMod.id)}">✦ ${esc(s.heading)}</span>
          `).join('')}
        </div>
      </div>
    ` : '';

    const courseSources = collectCourseSources(course.id);
    const sourceIndexHtml = courseSources.length ? `
      <div class="source-index-wrap">
        <div class="cmap-topics-label">📚 Indeks Sumber Materi (${courseSources.length} berkas terhubung)</div>
        <div class="source-index-grid">
          ${courseSources.map(({ src, count }) => {
            const key = registerSourceForRender(src, course.id);
            const hasUrl = Boolean(S.safeExternalUrl(src.url || ''));
            return `
              <button type="button" class="source-index-card${hasUrl ? '' : ' is-internal'}" data-action="open-source-drawer" data-src-key="${esc(key)}">
                <strong>${sourceIcon(src.type)} ${esc(src.title)}</strong>
                <span>${esc(src.type)} • ${hasUrl ? (count ? `${count} rujukan bagian` : 'Daftar pustaka matkul') : 'Referensi internal'}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    ` : `
      <div class="source-index-wrap">
        <div class="cmap-topics-label">📚 Sumber Materi Mata Kuliah</div>
        <div class="note-bar" style="margin-top:0;">${esc(course.sourceInfo)} - sitasi klik-buka per sub-bab akan ditambahkan pada pembaruan konten berikutnya.</div>
      </div>
    `;

    return `
      <section class="card cmap-card" id="cmapContainer">
        <div class="cmap-header">
          <div>
            <div class="cmap-kicker">🗺️ PETA KONSEP INTERAKTIF</div>
            <h3 style="margin:2px 0 0;font-size:18px;">Jelajahi Alur Materi ${esc(course.name)}</h3>
          </div>
          <div class="topbar-group">
            ${bpMods.map(bp => `<button type="button" class="btn primary sm" data-action="go" data-hash="#course/${esc(course.id)}/${esc(bp.id)}">🎯 ${esc(bp.code || 'Kisi-Kisi UAS')}</button>`).join('')}
            ${nextUnread ? `<button type="button" class="btn ${bpMods.length ? 'soft' : 'primary'} sm" data-action="go" data-hash="#course/${esc(course.id)}/${esc(nextUnread.id)}">▶ Lanjut: ${esc(nextUnread.code)}</button>` : ''}
            ${labMods.map(lab => `<button type="button" class="btn soft sm" data-action="go" data-hash="#course/${esc(course.id)}/${esc(lab.id)}">${esc(lab.code || 'Lab Praktik')}</button>`).join('')}
            <button type="button" class="btn sm" data-action="go" data-hash="#exam/${esc(course.id)}">🎯 Simulasi Ujian</button>
          </div>
        </div>

        <div class="cmap-controls">
          <input id="cmapSearchInput" class="cmap-search" type="search"
            placeholder="Cari konsep (misal: ${esc(course.searchHint || course.code)})"
            value="${esc(cmapState.query)}"
            data-input-action="cmap-search" />
          <div class="filter-pills">
            <button type="button" class="pill-btn ${activeFilter === 'all' ? 'active' : ''}" data-action="set-cmap-filter" data-filter="all">Semua (${contentMods.length})</button>
            ${uasCount ? `<button type="button" class="pill-btn ${activeFilter === 'uas' ? 'active' : ''}" data-action="set-cmap-filter" data-filter="uas">🎯 Fokus UAS (${uasCount})</button>` : ''}
            <button type="button" class="pill-btn ${activeFilter === 'todo' ? 'active' : ''}" data-action="set-cmap-filter" data-filter="todo">Belum (${contentMods.length - contentMods.filter(m => state.done[`${course.id}:${m.id}`]).length})</button>
            <button type="button" class="pill-btn ${activeFilter === 'done' ? 'active' : ''}" data-action="set-cmap-filter" data-filter="done">Selesai (${contentMods.filter(m => state.done[`${course.id}:${m.id}`]).length})</button>
            <button type="button" class="pill-btn ${activeFilter === 'review' ? 'active' : ''}" data-action="set-cmap-filter" data-filter="review">🔖 Perlu Diulang (${reviewCount})</button>
          </div>
          <div class="mode-switch">
            <button type="button" class="mode-btn ${cmapState.view === 'mindmap' ? 'active' : ''}" data-action="set-cmap-view" data-view="mindmap">🗺️ Mind Map</button>
            <button type="button" class="mode-btn ${cmapState.view === 'grid' ? 'active' : ''}" data-action="set-cmap-view" data-view="grid">🗂️ Kartu</button>
          </div>
        </div>

        ${filtered.length === 0 ? `
          <div class="note-bar">Tidak ada modul yang cocok dengan filter atau kata kunci tersebut. Coba hapus kata kunci pencarian.</div>
        ` : cmapState.view === 'mindmap' ? `
          <div class="cmap-mindmap">
            <div class="cmap-branch left">
              ${leftNodes.map((m, i) => renderNodeBtn(m, i + 1)).join('')}
            </div>
            <div class="cmap-hub-col">
              <div class="cmap-hub-node" style="background:${safeGrad(course.gradient)}">
                <div class="cmap-hub-icon">${renderCourseGlyph(course, 30, 'course-glyph-ico cmap-hub-svg')}</div>
                <div class="cmap-hub-code">${esc(course.code)}</div>
                <div class="cmap-hub-pct">${pct}% Selesai</div>
                <div class="cmap-hub-sub">${st.doneMods}/${st.totalMods} Modul Materi${st.labCount ? ` - ${st.labCount} Lab terpisah` : ''} - ${st.totalQuiz} Soal</div>
              </div>
              <div class="cmap-hub-tip">Klik node untuk pratinjau • Klik ganda untuk langsung belajar</div>
            </div>
            <div class="cmap-branch right">
              ${rightNodes.map((m, i) => renderNodeBtn(m, half + i + 1)).join('')}
            </div>
          </div>
          ${previewHtml}
        ` : `
          <div class="cmap-grid">
            ${filtered.map((m, i) => {
              const k = `${course.id}:${m.id}`;
              const done = !!state.done[k];
              return `
                <div class="cmap-grid-card ${done ? 'done' : ''}" data-action="go" data-hash="#course/${esc(course.id)}/${esc(m.id)}">
                  <div class="cmap-node-top">
                    <span class="cmap-step-num" style="background:${done ? 'var(--success)' : safeColor(course.accent)}">${done ? '✓' : i + 1}</span>
                    <span class="cmap-node-code">${esc(m.code)} • ${esc(m.lec)}</span>
                    ${m.uasFocus ? `<span class="cmap-uas-tag">🎯 Fokus UAS</span>` : ''}
                  </div>
                  <h4>${esc(m.title)}</h4>
                  <p>${esc(m.summary)}</p>
                  <div class="cmap-topic-pills" style="margin-top:auto;">
                    ${(m.sections || []).slice(0, 3).map(s => `<span class="cmap-mini-tag">${esc(s.heading)}</span>`).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}

        ${sourceIndexHtml}
      </section>
    `;
  }

  // ================= MATERIALS CATALOG (#materi) =================
  function buildMaterialsFilterData(publicItems) {
    const courseScoped = materialsState.courseId === 'all'
      ? publicItems
      : publicItems.filter(it => it.course.id === materialsState.courseId);

    const typeCounts = { all: courseScoped.length, pdf: 0, ppt: 0, docx: 0, other: 0 };
    courseScoped.forEach(it => { typeCounts[it.typeBucket] = (typeCounts[it.typeBucket] || 0) + 1; });

    const q = (materialsState.query || '').trim().toLowerCase();
    const matched = courseScoped.filter(it => {
      if (materialsState.type !== 'all' && it.typeBucket !== materialsState.type) return false;
      if (!q) return true;
      const hay = `${it.src.title} ${it.src.file} ${it.src.type} ${it.course.code} ${it.course.name}`.toLowerCase();
      return hay.includes(q);
    });

    return { matched, typeCounts };
  }

  function renderMaterialsListHtml(publicItems, privateCount, matched) {
    const hasFilter = Boolean(materialsState.query.trim() || materialsState.courseId !== 'all' || materialsState.type !== 'all');
    const isLocalFile = S.isLocalFileContext();

    if (!matched.length) {
      return `
        <div class="materials-summary-bar">
          <span id="materialsCountBadge">Menampilkan <strong>0</strong> dari <strong>${publicItems.length}</strong> berkas publik</span>
          ${hasFilter ? `<button type="button" class="btn sm soft" data-action="reset-mat-filter">↺ Reset Filter</button>` : ''}
        </div>
        <div class="card materials-empty">
          <div style="font-size:32px;margin-bottom:6px;">🔎</div>
          <strong>Belum ada materi yang cocok</strong>
          <p>Coba ubah kata kunci pencarian, tipe berkas, atau pilih mata kuliah lain.</p>
          <button type="button" class="btn primary sm" data-action="reset-mat-filter">↺ Tampilkan Semua Materi</button>
        </div>
      `;
    }

    const grouped = new Map();
    matched.forEach(it => {
      if (!grouped.has(it.course.id)) grouped.set(it.course.id, { course: it.course, items: [] });
      grouped.get(it.course.id).items.push(it);
    });

    const groupsHtml = Array.from(grouped.values()).map(({ course, items }) => `
      <section class="card materials-group">
        <div class="materials-group-head">
          <div class="materials-group-title">
            <span class="materials-course-badge" style="background:${safeGrad(course.gradient)}">${renderCourseGlyph(course, 14)} ${esc(course.code)}</span>
            <div>
              <h3>${esc(course.name)}</h3>
              <span>${items.length} berkas siap dibuka</span>
            </div>
          </div>
          <button type="button" class="btn soft sm" data-action="go" data-hash="#course/${esc(course.id)}">📚 Buka Modul →</button>
        </div>
        <div class="materials-list">
          ${items.map(({ src, refCount }) => {
            const srcKey = registerSourceForRender(src, course.id);
            const validUrl = S.safeExternalUrl(src.url || '');
            const validRel = S.safeRelPath(src.relPath || '');
            const showLocal = Boolean(isLocalFile && validRel);
            return `
              <article class="material-card">
                <div class="material-card-main">
                  <div class="material-meta-row">
                    <span class="material-type-pill">${sourceIcon(src.type)} ${esc(src.type)}</span>
                    ${refCount > 0 ? `<button type="button" class="material-ref-tag" data-action="open-source-drawer" data-src-key="${esc(srcKey)}">Rujukan modul (${refCount})</button>` : ''}
                  </div>
                  <div class="material-title">${esc(src.title)}</div>
                  <div class="material-file">${esc(src.file || '')}</div>
                </div>
                <div class="material-actions">
                  ${validUrl ? `<button type="button" class="btn primary sm" data-action="open-preview" data-src-key="${esc(srcKey)}">Preview</button><a class="btn sm" href="${esc(validUrl)}" target="_blank" rel="noopener noreferrer">Buka Drive</a>` : ''}
                  <button type="button" class="btn soft sm" data-action="open-source-drawer" data-src-key="${esc(srcKey)}" title="Lihat detail &amp; modul terkait">ℹ️ Detail</button>
                  ${validUrl ? `<button type="button" class="btn sm" data-action="copy-direct-url" data-url="${esc(validUrl)}" title="Salin tautan Google Drive" aria-label="Salin tautan Google Drive">🔗</button>` : ''}
                  ${showLocal ? `<a class="btn sm" href="${esc(validRel)}" target="_blank" rel="noopener noreferrer" title="Buka berkas lokal">📂 Lokal</a>` : ''}
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    `).join('');

    return `
      <div class="materials-summary-bar">
        <span class="materials-online-note">Pratinjau dan unduhan Drive membutuhkan internet; modul dan latihan tetap tersedia offline.</span>
        <span id="materialsCountBadge">Menampilkan <strong>${matched.length}</strong> dari <strong>${publicItems.length}</strong> berkas publik</span>
        ${hasFilter ? `<button type="button" class="btn sm soft" data-action="reset-mat-filter">↺ Reset Filter</button>` : ''}
      </div>
      <div class="materials-groups">
        ${groupsHtml}
      </div>
      ${privateCount > 0 ? `
        <div class="note-bar materials-private-note">
          ℹ️ ${privateCount} berkas tugas/laporan pribadi ber-NIM tidak dipublikasikan ke Drive umum.
        </div>
      ` : ''}
    `;
  }

  function refreshMaterialsResults() {
    const box = document.getElementById('materialsResultsBox');
    if (!box || route.view !== 'materials') return;
    syncCourseAtmosphere(materialsState.courseId && materialsState.courseId !== 'all' ? materialsState.courseId : '');
    currentSourcesMap = Object.create(null);
    const { publicItems, privateCount } = collectAllPublicMaterials();
    const { matched } = buildMaterialsFilterData(publicItems);
    box.innerHTML = renderMaterialsListHtml(publicItems, privateCount, matched);
  }

  function renderMaterialsView() {
    const { publicItems, privateCount } = collectAllPublicMaterials();
    const { matched, typeCounts } = buildMaterialsFilterData(publicItems);
    const folderUrl = S.safeExternalUrl(PORTAL_META.driveFolderUrl || '');
    const perCourseCount = Object.create(null);
    publicItems.forEach(it => { perCourseCount[it.course.id] = (perCourseCount[it.course.id] || 0) + 1; });
    const coursesWithFiles = DATA.courses.filter(c => (perCourseCount[c.id] || 0) > 0).length;

    return `
      <div class="hub-shell main-view-enter">
        <header class="hub-nav">
          <div class="topbar-group">
            <button type="button" class="btn" data-action="go" data-hash="#hub">← Hub Utama</button>
            <div class="materials-top-title">
              <strong>📂 Akses Materi</strong>
              <span>Arsip Google Drive TI</span>
            </div>
          </div>
          <div class="topbar-group">
            ${renderThemePicker()}
            ${renderCloudHeaderControl(false)}
            <button type="button" class="btn soft" data-action="open-data-modal" title="Profil, backup JSON, dan privasi">⚙️ Data</button>
          </div>
        </header>

        <section class="materials-hero has-hero-art">
          ${renderHeroArt('materials')}
          <div class="materials-hero-grid">
            <div>
              <span class="hero-badge">Arsip Google Drive • Akses Lihat Tanpa Minta Izin</span>
              <h2>Akses Materi &amp; Berkas Kuliah</h2>
              <p>Semua slide PPT, modul PDF, jobsheet, dan bahan praktikum dari ${coursesWithFiles} mata kuliah dalam satu tempat.</p>
              ${folderUrl ? `
                <div class="materials-hero-actions">
                  <a class="btn materials-hero-btn" href="${esc(folderUrl)}" target="_blank" rel="noopener noreferrer">☁️ Buka Folder Induk Google Drive ↗</a>
                  <button type="button" class="btn materials-hero-ghost" data-action="copy-direct-url" data-url="${esc(folderUrl)}">🔗 Salin Link Folder</button>
                </div>
              ` : ''}
            </div>
            <div class="hub-stats">
              <div class="stat-box">
                <div class="stat-val">${publicItems.length}</div>
                <div class="stat-lbl">Berkas Publik</div>
              </div>
              <div class="stat-box">
                <div class="stat-val">${coursesWithFiles}</div>
                <div class="stat-lbl">Mata Kuliah</div>
              </div>
              <div class="stat-box">
                <div class="stat-val">100%</div>
                <div class="stat-lbl">Bebas Minta Akses</div>
              </div>
            </div>
          </div>
        </section>

        <section class="materials-controls" aria-label="Filter dan pencarian materi">
          <div class="materials-toolbar-row">
            <input id="materialsSearchInput" class="global-search" type="search"
              value="${esc(materialsState.query)}"
              placeholder="🔍 Cari judul materi, nama file, atau matkul (misal: OHSAS, Oracle, Linux, Dijkstra)..."
              data-input-action="materials-search" />
            <div class="filter-pills">
              <button type="button" class="pill-btn ${materialsState.type === 'all' ? 'active' : ''}" data-action="set-mat-type" data-type="all">Semua Tipe (${typeCounts.all})</button>
              <button type="button" class="pill-btn ${materialsState.type === 'pdf' ? 'active' : ''}" data-action="set-mat-type" data-type="pdf">📘 PDF (${typeCounts.pdf})</button>
              <button type="button" class="pill-btn ${materialsState.type === 'ppt' ? 'active' : ''}" data-action="set-mat-type" data-type="ppt">📊 PPT/PPTX (${typeCounts.ppt})</button>
              <button type="button" class="pill-btn ${materialsState.type === 'docx' ? 'active' : ''}" data-action="set-mat-type" data-type="docx">📝 DOCX (${typeCounts.docx})</button>
              <button type="button" class="pill-btn ${materialsState.type === 'other' ? 'active' : ''}" data-action="set-mat-type" data-type="other">🌐 Lainnya (${typeCounts.other})</button>
            </div>
          </div>
          <div class="filter-pills materials-course-pills">
            <button type="button" class="pill-btn sm ${materialsState.courseId === 'all' ? 'active' : ''}" data-action="set-mat-course" data-course-id="all">Semua (${publicItems.length})</button>
            ${DATA.courses.map(c => {
              const cnt = perCourseCount[c.id] || 0;
              if (!cnt) return '';
              return `<button type="button" class="pill-btn sm ${materialsState.courseId === c.id ? 'active' : ''}" data-action="set-mat-course" data-course-id="${esc(c.id)}">${renderCourseGlyph(c, 14)} ${esc(c.code)} (${cnt})</button>`;
            }).join('')}
          </div>
        </section>

        <div id="materialsResultsBox">
          ${renderMaterialsListHtml(publicItems, privateCount, matched)}
        </div>

        ${renderFooter()}
      </div>
    `;
  }

  function patchHubFilterDom() {
    const grid = document.querySelector && document.querySelector('.course-grid');
    const pills = document.querySelector && document.querySelectorAll ? document.querySelectorAll('.filter-pills .pill-btn') : null;
    if (!grid || !pills || !pills.length) return false;
    pills.forEach(btn => {
      const f = btn.getAttribute && btn.getAttribute('data-filter');
      if (btn.classList) btn.classList.toggle('active', f === state.hubFilter);
    });
    const filteredCourses = DATA.courses.filter(c => {
      const x = getCourseStats(c.id);
      return matchesHubProgressFilter(x, state.hubFilter);
    });
    grid.innerHTML = filteredCourses.map(c => renderCourseCard(c)).join('');
    return true;
  }

  function patchCourseSidebarStatus(courseId, focusModId) {
    const sb = document.getElementById('sidebar');
    if (!sb || sb.getAttribute('data-course-id') !== courseId) return false;
    const course = getCourse(courseId);
    const mods = getModules(courseId);
    const st = getCourseStats(courseId);
    const pct = st.totalMods ? Math.round((st.doneMods / st.totalMods) * 100) : 0;

    const progCard = sb.querySelector && sb.querySelector('.progress-card');
    if (progCard) {
      const span = progCard.querySelector('span');
      if (span) span.textContent = `${st.doneMods}/${st.totalMods} (${pct}%)`;
      const fill = progCard.querySelector('.progress-fill');
      if (fill && fill.style) fill.style.width = `${pct}%`;
    }

    let stepNo = 0;
    mods.forEach(m => {
      const k = `${courseId}:${m.id}`;
      const done = !!state.done[k];
      const flagged = !!state.reviewFlags[k];
      const hasNote = Boolean(state.notes[k] && state.notes[k].trim());
      const isLab = isLabModule(m);
      const isBp = isBlueprintModule(m);
      let badge = '🗺️';
      if (isBp) badge = '🎯';
      else if (isLab) badge = '🧩';
      else if (!m.isOverview) {
        stepNo++;
        badge = done ? '✓' : String(stepNo);
      }
      const btn = sb.querySelector && sb.querySelector(`.nav-item[data-mod-id="${m.id}"]`);
      if (!btn) return;
      if (btn.classList) {
        btn.classList.toggle('active', m.id === focusModId);
        btn.classList.toggle('is-done', done);
      }
      const badgeEl = btn.querySelector('.nav-badge');
      if (badgeEl) {
        badgeEl.className = `nav-badge ${done ? 'done' : ''} ${m.isOverview || isLab || isBp ? 'icon' : ''}`;
        badgeEl.textContent = badge;
      }
      const indEl = btn.querySelector('.nav-indicators');
      if (indEl) {
        indEl.innerHTML = `${m.uasFocus ? `<span class="nav-uas-pill" title="Masuk Kisi-Kisi UAS: ${esc(m.uasFocus)}">UAS</span>` : ''}${flagged ? '<span title="Perlu diulang">🔖</span>' : ''}${hasNote ? '<span class="nav-note-ind" title="Memiliki catatan pribadi">📝</span>' : ''}`;
      }
    });
    return true;
  }

  function patchReaderStatusDom(courseId, modId) {
    if (route.view !== 'course' || route.courseId !== courseId || route.modId !== modId) return false;
    const mod = getModules(courseId).find(m => m.id === modId);
    if (!mod || mod.isOverview || isBlueprintModule(mod)) return false;
    const main = document.getElementById('readerMain');
    if (!main || !main.querySelector) return false;
    const key = `${courseId}:${modId}`;
    const isDone = !!state.done[key];
    const isFlagged = !!state.reviewFlags[key];

    const doneBtn = main.querySelector('[data-action="toggle-done"]');
    if (doneBtn && doneBtn.classList) {
      doneBtn.classList.toggle('success', isDone);
      doneBtn.textContent = isDone ? '✅ Selesai' : '☐ Tandai Selesai';
    }
    const flagBtn = main.querySelector('[data-action="toggle-review-flag"]');
    if (flagBtn && flagBtn.classList) {
      flagBtn.classList.toggle('warn-active', isFlagged);
      flagBtn.textContent = isFlagged ? '🔖 Perlu Diulang' : '🔖 Ulang';
    }
    const heroBadges = main.querySelector('.hero-badges');
    if (heroBadges) {
      const existing = Array.from(heroBadges.querySelectorAll('[data-flag-badge]'));
      if (isFlagged && !existing.length) {
        const badge = document.createElement('span');
        badge.className = 'hero-badge';
        badge.setAttribute('data-flag-badge', '1');
        badge.style.background = 'rgba(251,191,36,0.32)';
        badge.textContent = '🔖 Perlu Diulang';
        heroBadges.appendChild(badge);
      } else if (!isFlagged && existing.length) {
        existing.forEach(b => b.remove());
      }
    }
    return patchCourseSidebarStatus(courseId, modId);
  }

  function patchCourseReaderDom(freshHtml, courseId, modId) {
    const appEl = document.querySelector && document.querySelector('.reader-app');
    const existingMain = document.getElementById('readerMain');
    const existingSb = document.getElementById('sidebar');
    if (!appEl || !existingMain || !existingSb || existingSb.getAttribute('data-course-id') !== courseId) return false;
    const tpl = document.createElement('template');
    if (!('content' in tpl)) return false;
    tpl.innerHTML = freshHtml.trim();
    const nextApp = tpl.content.querySelector('.reader-app');
    const nextMain = tpl.content.querySelector('#readerMain');
    if (!nextApp || !nextMain) return false;
    appEl.classList.toggle('sb-collapsed', nextApp.classList.contains('sb-collapsed'));
    existingMain.innerHTML = nextMain.innerHTML;
    existingMain.classList.remove('main-view-enter');
    patchCourseSidebarStatus(courseId, modId);
    return true;
  }

  // ================= MAIN RENDER =================
  function render() {
    applyTheme();
    currentSourcesMap = Object.create(null);
    currentWorkedMap = Object.create(null);

    const viewKey = `${route.view}:${route.view === 'course' || route.view === 'exam' || route.view === 'materials' ? (route.courseId || '') : ''}`;
    const isViewChange = viewKey !== lastRenderViewKey;
    const isSameCourse = route.view === 'course' && lastRenderViewKey === viewKey && lastRenderCourseId === route.courseId;

    const prevSb = document.getElementById('sidebar');
    const prevNav = document.getElementById('navList');
    const prevCourse = prevSb && prevSb.getAttribute('data-course-id');
    if (prevCourse) {
      sidebarScrollTop[prevCourse] = prevSb.scrollTop;
      if (prevNav) navListScrollTop[prevCourse] = prevNav.scrollTop;
    }

    const root = document.getElementById('appRoot');
    if (root && root.classList) {
      clearTimeout(viewTransitionTimer);
      if (isViewChange) {
        root.classList.add('view-transition');
        viewTransitionTimer = setTimeout(() => {
          root.classList.remove('view-transition');
        }, 380);
      } else {
        root.classList.remove('view-transition');
      }
    }

    if (route.view === 'login') {
      root.innerHTML = renderWelcomeLoginView();
    } else if (route.view === 'materials') {
      root.innerHTML = renderMaterialsView();
    } else if (route.view === 'course') {
      const freshCourseHtml = renderCourseReader();
      const patched = isSameCourse && patchCourseReaderDom(freshCourseHtml, route.courseId, route.modId);
      if (!patched) {
        root.innerHTML = freshCourseHtml;
        const newSb = document.getElementById('sidebar');
        const newNav = document.getElementById('navList');
        if (newSb) {
          newSb.setAttribute('data-course-id', route.courseId);
          if (sidebarScrollTop[route.courseId] !== undefined) {
            newSb.scrollTop = sidebarScrollTop[route.courseId];
          }
        }
        if (newNav && navListScrollTop[route.courseId] !== undefined) {
          newNav.scrollTop = navListScrollTop[route.courseId];
        }
      }
      if (window.PORTAL_LABS) {
        window.PORTAL_LABS.mountAll(root);
        if (typeof window.PORTAL_LABS.mountErdAll === 'function') window.PORTAL_LABS.mountErdAll(root);
        else if (window.ERDLab) window.ERDLab.mountAll();
      } else if (window.ERDLab) {
        window.ERDLab.mountAll();
      }

      if (pendingScrollTarget) {
        const targetId = pendingScrollTarget;
        pendingScrollTarget = null;
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => focusSectionWithHighlight(targetId));
        } else {
          focusSectionWithHighlight(targetId);
        }
      }
    } else if (route.view === 'exam') {
      root.innerHTML = renderExamView();
    } else {
      root.innerHTML = renderHub();
      renderHubSearchResults();
    }

    lastRenderViewKey = viewKey;
    lastRenderCourseId = route.courseId || '';
    lastRenderModId = route.modId || '';

    const activeAtmosphere = (route.view === 'course' || route.view === 'exam')
      ? (route.courseId || '')
      : (route.view === 'materials' && materialsState.courseId && materialsState.courseId !== 'all' ? materialsState.courseId : '');
    syncCourseAtmosphere(activeAtmosphere);

    updateReadingProgressAndSpy();
    initScrollReveal(root, true);
    if (isViewChange || (route.view === 'exam' && examSession && examSession.submitted)) {
      animateStatNumbers(root);
    }
    checkRelease();
  }

  // Subtle pointer spotlight on cards & gentle parallax on hero art (desktop pointer only)
  let pointerRaf = 0;
  let lastPointerTarget = null;
  let lastPointerX = 0;
  let lastPointerY = 0;
  document.addEventListener('pointermove', (e) => {
    if (prefersReducedMotion() || typeof requestAnimationFrame !== 'function') return;
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const card = e.target && e.target.closest ? e.target.closest('.course-card, .mini-card, .material-card, .has-hero-art') : null;
    if (!card || !card.style || typeof card.getBoundingClientRect !== 'function') return;
    lastPointerTarget = card;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    if (pointerRaf) return;
    pointerRaf = requestAnimationFrame(() => {
      pointerRaf = 0;
      const el = lastPointerTarget;
      if (!el || !el.isConnected) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const rx = lastPointerX - rect.left;
      const ry = lastPointerY - rect.top;
      el.style.setProperty('--mx', `${rx.toFixed(0)}px`);
      el.style.setProperty('--my', `${ry.toFixed(0)}px`);
      if (el.classList && el.classList.contains('has-hero-art')) {
        const px = ((rx / rect.width) - 0.5) * 14;
        const py = ((ry / rect.height) - 0.5) * 10;
        el.style.setProperty('--px', `${px.toFixed(1)}px`);
        el.style.setProperty('--py', `${py.toFixed(1)}px`);
      }
    });
  }, { passive: true });

  // ================= DELEGATED EVENT LISTENERS (ZERO INLINE JS) =================
  document.addEventListener('click', e => {
    const courseCard = e.target.closest && e.target.closest('[data-course-card]');
    if (courseCard && !e.target.closest('button,a,input,select,textarea,[data-action]') && !String(window.getSelection?.() || '').trim()) {
      Actions.go(courseCard.getAttribute('data-course-hash') || '#hub');
      return;
    }
    // Backdrop close checks
    const backdropEl = e.target && e.target.getAttribute ? e.target : null;
    if (backdropEl && backdropEl.getAttribute('data-backdrop-close') === 'source') {
      Actions.closeSourceDrawer();
      return;
    }
    if (backdropEl && backdropEl.getAttribute('data-backdrop-close') === 'data') {
      Actions.closeDataModal();
      return;
    }
    if (backdropEl && backdropEl.getAttribute('data-backdrop-close') === 'lb-info') {
      Actions.closeLbInfoModal();
      return;
    }
    if (backdropEl && backdropEl.getAttribute('data-backdrop-close') === 'preview') {
      Actions.closePreview();
      return;
    }
    if (backdropEl && backdropEl.getAttribute('data-backdrop-close') === 'about') {
      Actions.closeAboutModal();
      return;
    }

    const el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (el) {
      const action = el.getAttribute('data-action');
      switch (action) {
        case 'go':
          if (el.classList.contains('course-main-action') && String(window.getSelection?.() || '').trim()) return;
          if (el.getAttribute('data-close-sb') === '1') Actions.toggleSidebar(true);
          Actions.go(el.getAttribute('data-hash') || '#hub');
          break;
        case 'set-theme':
          Actions.setTheme(el.getAttribute('data-theme-id'));
          break;
        case 'toggle-theme-popover':
          e.stopPropagation();
          Actions.toggleThemePopover(el);
          break;
        case 'set-read-mode':
          Actions.setReadMode(el.getAttribute('data-mode'));
          break;
        case 'set-hub-filter':
          Actions.setHubFilter(el.getAttribute('data-filter'));
          break;
        case 'close-sidebar': Actions.toggleSidebar(true); break;
        case 'toggle-sidebar':
          Actions.toggleSidebar();
          break;
        case 'toggle-desktop-sidebar':
          Actions.toggleDesktopSidebar();
          break;
        case 'toggle-done':
          Actions.toggleDone(el.getAttribute('data-course-id'), el.getAttribute('data-mod-id'), el);
          break;
        case 'toggle-review-flag':
          Actions.toggleReviewFlag(el.getAttribute('data-course-id'), el.getAttribute('data-mod-id'));
          break;
        case 'jump-to':
          Actions.jumpTo(el.getAttribute('data-target'));
          break;
        case 'toggle-detail-box':
          Actions.toggleDetailBox(el);
          break;
        case 'next-worked':
          Actions.nextWorkedStep(el.getAttribute('data-we-key'));
          break;
        case 'reveal-worked':
          Actions.revealAllWorkedSteps(el.getAttribute('data-we-key'));
          break;
        case 'reset-worked':
          Actions.resetWorkedSteps(el.getAttribute('data-we-key'));
          break;
        case 'toggle-compare':
          Actions.toggleCompareCard(el);
          break;
        case 'open-preview': Actions.openPreview(el.getAttribute('data-src-key')); break;
        case 'close-preview': Actions.closePreview(); break;
        case 'toggle-preview-size': Actions.togglePreviewSize(); break;
        case 'switch-preview-viewer': Actions.switchPreviewViewer(); break;
        case 'reload-preview': Actions.reloadPreview(); break;
        case 'apply-sw-update':
          if (pendingSwRegistration && pendingSwRegistration.waiting) {
            pendingSwRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
          } else {
            location.reload();
          }
          break;
        case 'dismiss-sw-update':
          document.getElementById('swUpdateBar')?.remove();
          break;
        case 'open-release': showReleaseNotes(); break;
        case 'close-release': closeReleaseNotes(); break;
        case 'toggle-history': toggleReleaseHistory(el); break;
        case 'open-about-modal': Actions.openAboutModal(); break;
        case 'close-about-modal': Actions.closeAboutModal(); break;
        case 'open-lb-info': Actions.openLbInfoModal(); break;
        case 'close-lb-info': Actions.closeLbInfoModal(); break;
        case 'leaderboard-optin': {
          state.profile = state.profile || { displayName: '' };
          state.profile.leaderboardOptIn = el.checked;
          state.profile.optInPending = true;
          state.profile.consentAt = new Date().toISOString();
          if (el.checked && !String(state.profile.displayName || '').trim()) {
            const accName = Cloud && Cloud.getStatus ? cleanLbName(Cloud.getStatus().user?.name || '') : '';
            if (accName) {
              state.profile.displayName = accName;
              touchItem('profile', 'displayName');
            }
          }
          if (saveState()) Actions.cloudSyncNow();
          else render();
          break;
        }
        case 'leaderboard-period':
          leaderboardPeriod = el.getAttribute('data-period') === 'total' ? 'total' : 'weekly';
          if (isCloudSignedIn() && Cloud?.getLeaderboard) {
            patchLeaderboardDom();
            Actions.loadLeaderboard(false);
          } else {
            render();
          }
          break;
        case 'refresh-leaderboard':
          Actions.loadLeaderboard(false);
          break;
        case 'open-source-drawer':
          Actions.openSourceDrawer(el.getAttribute('data-src-key'));
          break;
        case 'close-source-drawer':
          Actions.closeSourceDrawer();
          break;
        case 'copy-source-path':
          Actions.copyActiveSourcePath();
          break;
        case 'copy-source-url':
          Actions.copyActiveSourceUrl();
          break;
        case 'jump-source-ref':
          Actions.jumpToSourceRef(
            el.getAttribute('data-course-id'),
            el.getAttribute('data-mod-id'),
            el.getAttribute('data-sec-id')
          );
          break;
        case 'jump-to-section':
          Actions.jumpToSection(el.getAttribute('data-sec-id'));
          break;
        case 'jump-to-mod-section':
          Actions.jumpToModSection(
            el.getAttribute('data-course-id'),
            el.getAttribute('data-mod-id'),
            el.getAttribute('data-sec-id')
          );
          break;
        case 'open-data-modal':
          Actions.openDataModal(el.getAttribute('data-focus'));
          break;
        case 'close-data-modal':
          Actions.closeDataModal();
          break;
        case 'save-profile-name':
          Actions.saveProfileName();
          break;
        case 'legacy-preview':
          if (!St.owner && window.confirm('Data versi lama tidak memiliki penanda pemilik. Lanjutkan hanya jika data ini milik Anda.')) {
            try {
              const legacy = St.readLegacy();
              pendingImport = legacy.ok ? legacy : null;
              importError = legacy.error || '';
            } catch { importError = 'Data lama tidak dapat dibaca.'; }
            syncOverlayModal();
          }
          break;
        case 'export-backup':
          Actions.exportBackup();
          break;
        case 'apply-import-merge':
          Actions.applyImport('merge');
          break;
        case 'apply-import-replace':
          Actions.applyImport('replace');
          break;
        case 'cancel-import':
          Actions.cancelImport();
          break;
        case 'ask-reset-all':
          Actions.askResetAll();
          break;
        case 'confirm-reset-all':
          Actions.confirmResetAll();
          break;
        case 'cancel-reset-all':
          Actions.cancelResetAll();
          break;
        case 'copy-code':
          Actions.copyCode(el);
          break;
        case 'flip-card':
          Actions.flipCard(el);
          break;
        case 'rate-flashcard':
          e.stopPropagation();
          Actions.rateFlashcard(
            el.getAttribute('data-course-id'),
            el.getAttribute('data-mod-id'),
            Number(el.getAttribute('data-fc-idx')),
            el.getAttribute('data-rating'),
            el
          );
          break;
        case 'set-fc-filter':
          Actions.setFlashcardFilter(el.getAttribute('data-filter'));
          break;
        case 'reset-fc':
          Actions.resetFlashcardRatings(el.getAttribute('data-course-id'), el.getAttribute('data-mod-id'));
          break;
        case 'clear-note':
          Actions.clearNote(el.getAttribute('data-course-id'), el.getAttribute('data-mod-id'));
          break;
        case 'answer-mod-quiz':
          Actions.answerModQuiz(
            Number(el.getAttribute('data-q-idx')),
            el.getAttribute('data-choice'),
            el.getAttribute('data-correct')
          );
          break;
        case 'review-module':
          retryDestination = el.getAttribute('data-hash');
          go(retryDestination);
          break;
        case 'retry-mistakes': Actions.retryMistakes(); break;
        case 'reset-mod-quiz':
          Actions.resetModQuiz();
          break;
        case 'toggle-essay':
          Actions.toggleEssay(el);
          break;
        case 'start-exam':
          Actions.startExam(el.getAttribute('data-course-id'), el.getAttribute('data-count'));
          break;
        case 'pick-exam-opt':
          Actions.pickExamOpt(Number(el.getAttribute('data-q-idx')), el.getAttribute('data-choice'));
          break;
        case 'submit-exam':
          Actions.submitExam();
          break;
        case 'exit-exam':
          Actions.exitExam(el.getAttribute('data-course-id'));
          break;
        case 'set-cmap-filter':
          Actions.setCmapFilter(el.getAttribute('data-filter'));
          break;
        case 'set-cmap-view':
          Actions.setCmapView(el.getAttribute('data-view'));
          break;
        case 'select-cmap-node':
          Actions.selectCmapNode(el.getAttribute('data-mod-id'));
          break;
        case 'set-mat-course':
          Actions.setMaterialsCourse(el.getAttribute('data-course-id'));
          break;
        case 'set-mat-type':
          Actions.setMaterialsType(el.getAttribute('data-type'));
          break;
        case 'reset-mat-filter':
          Actions.resetMaterialsFilter();
          break;
        case 'copy-direct-url':
          Actions.copyDirectUrl(el.getAttribute('data-url'));
          break;
        case 'welcome-google-login':
          Actions.welcomeGoogleLogin();
          break;
        case 'welcome-continue-guest':
          Actions.welcomeContinueGuest();
          break;
        case 'cloud-sign-in':
          Actions.cloudSignIn();
          break;
        case 'cloud-sync-now':
          Actions.cloudSyncNow();
          break;
        case 'cloud-sign-out':
          Actions.cloudSignOut();
          break;
        case 'print':
          window.print();
          break;
      }
      return;
    }

    if (themePopoverOpen && !e.target.closest('.theme-picker-wrap')) {
      closeThemePopoverDom();
    }
  });

  // Mouse-tracking spotlight sheen on course cards (desktop pointers only, zero layout thrash)
  let spotlightRaf = null;
  document.addEventListener('pointermove', e => {
    if (!e || e.pointerType === 'touch' || prefersReducedMotion() || typeof requestAnimationFrame !== 'function') return;
    const card = e.target && e.target.closest ? e.target.closest('.course-card') : null;
    if (!card) return;
    if (spotlightRaf) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    spotlightRaf = requestAnimationFrame(() => {
      spotlightRaf = null;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      card.style.setProperty('--mx', `${Math.round(clientX - rect.left)}px`);
      card.style.setProperty('--my', `${Math.round(clientY - rect.top)}px`);
    });
  }, { passive: true });

  document.addEventListener('dblclick', e => {
    const el = e.target.closest ? e.target.closest('[data-dbl-action]') : null;
    if (!el) return;
    if (el.getAttribute('data-dbl-action') === 'go') {
      Actions.go(el.getAttribute('data-hash') || '#hub');
    }
  });

  document.addEventListener('input', e => {
    const el = e.target && e.target.getAttribute ? e.target : null;
    if (!el) return;
    const act = el.getAttribute('data-input-action');
    if (act === 'global-search') Actions.onGlobalSearch(el.value);
    else if (act === 'course-nav-filter') Actions.filterCourseNav(el.value);
    else if (act === 'module-note') Actions.onNoteInput(el.getAttribute('data-course-id'), el.getAttribute('data-mod-id'), el.value);
    else if (act === 'cmap-search') Actions.setCmapQuery(el.value);
    else if (act === 'materials-search') Actions.setMaterialsQuery(el.value);
  });

  document.addEventListener('change', e => {
    const el = e.target && e.target.getAttribute ? e.target : null;
    if (!el) return;
    if (el.getAttribute('data-change-action') === 'import-file') {
      const f = el.files && el.files[0];
      Actions.handleImportFile(f);
      el.value = '';
    }
  });

  window.addEventListener('keydown', e => {
    if (document.getElementById('releaseDialog')) {
      if (e.key === 'Escape') { e.preventDefault(); closeReleaseNotes(); }
      return;
    }
    if (e.key === 'Enter' && e.target && e.target.getAttribute && e.target.getAttribute('data-enter-action') === 'welcome-continue-guest') {
      e.preventDefault();
      Actions.welcomeContinueGuest();
      return;
    }
    if (e.key === 'Escape') {
      if (previewSourceKey) {
        if (previewMaximized && !(document.fullscreenElement || document.webkitFullscreenElement)) {
          Actions.togglePreviewSize();
        } else {
          Actions.closePreview();
        }
        return;
      }
      if (aboutModalOpen) {
        Actions.closeAboutModal();
        return;
      }
      if (lbInfoOpen) {
        Actions.closeLbInfoModal();
        return;
      }
      if (dataModalOpen) {
        Actions.closeDataModal();
        return;
      }
      if (activeSourceKey) {
        Actions.closeSourceDrawer();
        return;
      }
      if (themePopoverOpen) {
        closeThemePopoverDom();
        return;
      }
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b' && route.view === 'course') {
      e.preventDefault();
      Actions.toggleDesktopSidebar();
    } else if (e.altKey && e.key.toLowerCase() === 't') {
      e.preventDefault();
      const idx = THEMES.findIndex(t => t.id === state.theme);
      const next = THEMES[(idx + 1) % THEMES.length];
      Actions.setTheme(next.id);
    }
  });

  window.PortalEngine = {
    themes: THEMES,
    rerender: render,
    getState: () => state
  };

  function checkAccount() {
    const current = St.sessionOwner();
    if (current !== null && current !== St.owner) location.reload();
  }
  window.addEventListener('storage', event => {
    if (!event.key || event.key === St.SESSION_KEY) checkAccount();
  });
  window.addEventListener('pageshow', checkAccount);
  window.addEventListener('online', () => {
    ensureLeaderboardPolling();
    if (shouldPollLeaderboard()) Actions.loadLeaderboard(true);
    if (!retrySync || saveFailed || !St.canSync(St.owner)) return;
    retrySync = false;
    return Actions.cloudSyncNow(true);
  });
  document.addEventListener('visibilitychange', () => {
    ensureLeaderboardPolling();
    if (shouldPollLeaderboard()) Actions.loadLeaderboard(true);
  });
  window.addEventListener('focus', () => {
    ensureLeaderboardPolling();
    if (shouldPollLeaderboard()) Actions.loadLeaderboard(true);
  });
  window.addEventListener('beforeunload', event => {
    if (!saveFailed || St.sessionOwner() !== St.owner) return;
    event.preventDefault();
    event.returnValue = true;
  });
  window.addEventListener('portal-erd-save-error', () => showToast('⚠️ Diagram belum tersimpan di browser.'));
  parseHash();
  render();
  if (St.readFailed()) showToast('Data lokal tidak terbaca. Penimpaan data yang rusak diblokir.');
  else if (!St.owner && St.hasLegacy()) showToast('Data versi lama tersedia di menu Data.');

  // Optional Supabase Google Sign-In PKCE callback & auto-sync (only when configured)
  if (Cloud && typeof Cloud.isConfigured === 'function' && Cloud.isConfigured()) {
    Cloud.handleAuthCallback().then(res => {
      authCallbackPending = false;
      if (res && res.handled) {
        if (res.ok) {
          // Recreate all in-memory state, including ERD, under the new account.
          if (route.view === 'login') history.replaceState(null, '', location.pathname + '#hub');
          return location.reload();
        } else if (res.error) {
          render();
          showToast('⚠️ ' + res.error);
          syncOverlayModal();
        }
      } else if (Cloud.getStatus().signedIn) {
        setEntryMode('google');
        ensureLeaderboardPolling();
        if (shouldPollLeaderboard()) Actions.loadLeaderboard(true);
        if (window.PORTAL_CLOUD_CONFIG?.autoSyncOnLogin !== false) {
          Actions.cloudSyncNow(true);
        }
      } else if (route.view === 'login') {
        render();
      }
    });
  } else {
    authCallbackPending = false;
  }

  // Register Service Worker only on secure/local web origins (never file://)
  if (
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')
  ) {
    const sw = navigator.serviceWorker;
    let retryNeeded = false;
    function updateOfflineStatus(message) {
      offlineStatus = message;
      const label = document.getElementById('offlineStatus');
      if (label) label.textContent = message;
    }
    function checkController() {
      if (sw.controller) {
        retryNeeded = false;
        updateOfflineStatus('Siap offline tanpa wajib akun');
      }
    }
    function failedInstall() {
      retryNeeded = true;
      if (!sw.controller) updateOfflineStatus('Belum siap offline. Sambungkan internet dan muat ulang.');
    }
    function showSwUpdateBar(registration) {
      pendingSwRegistration = registration;
      if (document.getElementById('swUpdateBar')) return;
      const overlay = document.getElementById('portalOverlayRoot');
      if (!overlay) return;
      overlay.insertAdjacentHTML('beforeend', `
        <div class="sw-update-bar" id="swUpdateBar" role="status" aria-live="polite">
          <span>Versi baru Portal tersedia.</span>
          <div class="sw-update-actions">
            <button type="button" class="btn primary sm" data-action="apply-sw-update">Muat Ulang</button>
            <button type="button" class="btn sm" data-action="dismiss-sw-update" aria-label="Nanti saja">Nanti</button>
          </div>
        </div>
      `);
    }
    let swReloading = false;
    async function registerPortalSw() {
      retryNeeded = false;
      if (sw.controller) checkController();
      else updateOfflineStatus('Menyiapkan akses offline…');
      try {
        const registration = await sw.register('./sw.js', { updateViaCache: 'none' });
        if (registration.waiting && sw.controller) {
          showSwUpdateBar(registration);
        }
        if (typeof registration.addEventListener === 'function') {
          registration.addEventListener('updatefound', () => {
            const nextWorker = registration.installing;
            if (!nextWorker) return;
            nextWorker.addEventListener('statechange', () => {
              if (nextWorker.state === 'installed' && sw.controller) {
                showSwUpdateBar(registration);
              } else if (nextWorker.state === 'redundant') {
                failedInstall();
              }
            });
          });
        }
        const installing = registration.installing;
        if (installing) {
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && sw.controller) showSwUpdateBar(registration);
            if (installing.state === 'redundant') failedInstall();
          });
        } else if (!registration.active && !registration.waiting) {
          failedInstall();
        }
        checkController();
      } catch {
        failedInstall();
      }
    }
    sw.addEventListener('controllerchange', () => {
      checkController();
      if (pendingSwRegistration && !swReloading) {
        swReloading = true;
        location.reload();
      }
    });
    window.addEventListener('online', () => {
      if (retryNeeded) registerPortalSw();
    });
    registerPortalSw();
    // One bounded recovery after an interrupted first install, even if no online event fires.
    if (typeof window.setTimeout === 'function') window.setTimeout(async () => {
      if (sw.controller || navigator.onLine === false) return;
      try {
        const reg = await sw.getRegistration();
        if (!reg || (!reg.installing && !reg.active && !reg.waiting)) await registerPortalSw();
      } catch { failedInstall(); }
    }, 5500);
  }
})();



