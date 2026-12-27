(function () {
  'use strict';

  // Pin this document to its initial owner, including during asynchronous logout.
  const SESSION_KEY = 'portal_ti1a_cloud_session_v1';
  const LEGACY_STATE = 'portal_ti1a_state_v1';
  const LEGACY_ERD = 'portal_ti1a_erd_lab_v1';
  function sessionOwner() {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      return session?.access_token && session.user?.id ? String(session.user.id) : '';
    } catch { return null; }
  }
  const owner = sessionOwner();
  const suffix = owner ? ':user:' + owner : ':guest';
  const STORAGE_KEY = LEGACY_STATE + suffix;
  const ERD_STORAGE_KEY = LEGACY_ERD + suffix;
  const ENTRY_MODE_KEY = 'portal_ti1a_entry_v1' + suffix;
  const blocked = new Set();
  // Compare against the exact bytes opened by this tab, not the device clock.
  const opened = new Map();
  function unchanged(key) {
    try { return !opened.has(key) || opened.get(key) === localStorage.getItem(key); }
    catch { return false; }
  }
  function write(key, value) {
    if (!unchanged(key)) return false;
    localStorage.setItem(key, value);
    opened.set(key, value);
    return true;
  }
  function hasLegacy() {
    try { return Boolean(localStorage.getItem(LEGACY_STATE) || localStorage.getItem(LEGACY_ERD)); }
    catch { return false; }
  }
  function readLegacy() {
    const portal = JSON.parse(localStorage.getItem(LEGACY_STATE) || '{"notes":{}}');
    const erdLab = JSON.parse(localStorage.getItem(LEGACY_ERD) || 'null');
    return parseAndValidateBackup(JSON.stringify({app: 'portal-ti1a', portal, erdLab}));
  }
  const SCHEMA_VERSION = 2;
  const MAX_BACKUP_BYTES = 8 * 1024 * 1024;
  const MAX_NOTE_LEN = 5000;
  const MAX_NOTES_COUNT = 200;
  const MAX_HISTORY = 50;
  const MAX_NAME_LEN = 40;
  const MAX_DONE_FLAGS = 500;
  const MAX_FLASHCARDS = 3000;
  const MAX_LAST_MOD = 50;
  const MAX_BEST_EXAM = 50;
  const MAX_ITEM_TS = 4000;

  const VALID_THEMES = ['light', 'paper', 'mint', 'dark', 'nord', 'obsidian'];
  const VALID_READ_MODES = ['summary', 'detail'];
  const VALID_HUB_FILTERS = Object.freeze(['all', 'todo', 'doing', 'done', 'review']);
  const VALID_FC_RATINGS = ['again', 'unsure', 'known'];

  const MOD_KEY_RE = /^[a-z0-9_-]{1,32}:[a-z0-9_-]{1,64}$/i;
  const FC_KEY_RE = /^[a-z0-9_-]{1,32}:[a-z0-9_-]{1,64}:\d{1,4}$/i;
  const ID_RE = /^[a-z0-9_-]{1,32}$/i;
  const MOD_ID_RE = /^[a-z0-9_-]{1,64}$/i;
  const ITEM_TS_KEY_RE = /^(done|note|fc|rev):[a-z0-9_-]{1,32}:[a-z0-9_-]{1,64}(:\d{1,4})?$/i;
  const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?(?:Z|[+-]\d{2}:\d{2})$/;

  function sec() {
    if (window.PortalSecurity) return window.PortalSecurity;
    throw new Error('[PortalStorage] PortalSecurity belum dimuat.');
  }

  function validIso(raw) {
    if (typeof raw !== 'string') return null;
    const t = raw.trim();
    if (!ISO_DATE_RE.test(t)) return null;
    const date = t.slice(0,10);
    const day = Date.parse(date + 'T00:00:00Z');
    if (!Number.isFinite(day) || new Date(day).toISOString().slice(0,10) !== date ||
        Number(t.slice(11,13)) > 23) return null;
    const ms = Date.parse(t);
    return Number.isFinite(ms) ? new Date(ms).toISOString() : null;
  }

  function createDefaultState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      updatedAt: null,
      itemUpdatedAt: {},
      profile: { displayName: '' },
      theme: window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
      readMode: 'summary',
      hubFilter: 'all',
      globalQuery: '',
      sidebarCollapsed: false,
      done: {},
      bestExam: {},
      examHistory: [],
      lastStudy: "", lastMod: {}, modulePractice: {}, examMistakes: {},
      flashcards: {},
      reviewFlags: {},
      notes: {}, noteVersions: {}, examDrafts: {}, awards: {}
    };
  }

  function sanitizeSingleLine(raw, maxLen) {
    return sec().sanitizeText(raw, maxLen * 2).replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen);
  }

  function sanitizeFlagMap(rawMap, keyRe, maxCount) {
    const out = {};
    if (!rawMap || typeof rawMap !== 'object' || Array.isArray(rawMap)) return out;
    const keys = Object.keys(rawMap);
    let count = 0;
    for (let i = 0; i < keys.length && count < maxCount; i++) {
      const k = keys[i];
      if (!keyRe.test(k)) continue;
      if (rawMap[k] === true) {
        out[k] = true;
        count++;
      }
    }
    return out;
  }

  function sanitizeState(raw) {
    const S = sec();
    const clean = S.stripDangerousKeys(raw);
    const src = (clean && typeof clean === 'object' && !Array.isArray(clean)) ? clean : {};
    const out = createDefaultState();

    out.schemaVersion = SCHEMA_VERSION;
    out.updatedAt = validIso(src.updatedAt);

    if (src.theme && VALID_THEMES.indexOf(src.theme) !== -1) {
      out.theme = src.theme;
    }
    if (src.readMode && VALID_READ_MODES.indexOf(src.readMode) !== -1) {
      out.readMode = src.readMode;
    }
    if (src.hubFilter && VALID_HUB_FILTERS.indexOf(src.hubFilter) !== -1) {
      out.hubFilter = src.hubFilter;
    }
    out.globalQuery = typeof src.globalQuery === 'string'
      ? sanitizeSingleLine(src.globalQuery, 120)
      : '';
    out.sidebarCollapsed = Boolean(src.sidebarCollapsed);

    if (src.profile && typeof src.profile === 'object' && !Array.isArray(src.profile)) {
      out.profile.displayName = sanitizeSingleLine(src.profile.displayName || '', MAX_NAME_LEN);
      out.profile.leaderboardOptIn = src.profile.leaderboardOptIn === true;
      out.profile.optInPending = src.profile.optInPending === true;
      out.profile.consentAt = validIso(src.profile.consentAt);
      out.profile.xpTotal = Math.max(0, Math.min(10000000, Number(src.profile.xpTotal) || 0));
      out.profile.xpWeekly = Math.max(0, Math.min(1000000, Number(src.profile.xpWeekly) || 0));
      const week = src.profile.xpWeekKey;
      if (typeof week === 'string' && /^\d{4}-\d\d-\d\d$/.test(week) && validIso(week+'T00:00:00Z') &&
          new Date(week).getUTCDay() === 1) out.profile.xpWeekKey = week;
      else out.profile.xpWeekKey = '';
    }

    for (const [key, value] of Object.entries(src.awards || {})) {
      if (MOD_KEY_RE.test(key) && validIso(value)) out.awards[key] = validIso(value);
    }
    for (const [key, versions] of Object.entries(src.noteVersions || {})) {
      if (MOD_KEY_RE.test(key) && Array.isArray(versions))
        out.noteVersions[key] = [...new Set(versions.filter(v => typeof v === 'string' && v.trim() && v.length <= MAX_NOTE_LEN))];
    }
    for (const [id, draft] of Object.entries(src.examDrafts || {})) {
      if (!ID_RE.test(id) || !Array.isArray(draft?.order) || !draft.order.length || draft.order.length > 1000 ||
          !draft.order.every(q => typeof q === 'string' && q.length <= 10000) ||
          !Array.isArray(draft.choices) || draft.choices.length !== draft.order.length ||
          !draft.choices.every(c => c === null || /^[A-Z]$/.test(c))) continue;
      out.examDrafts[id] = {order:draft.order, choices:draft.choices, submitted:draft.submitted === true};
    }

    out.done = sanitizeFlagMap(src.done, MOD_KEY_RE, MAX_DONE_FLAGS);
    out.reviewFlags = sanitizeFlagMap(src.reviewFlags, MOD_KEY_RE, MAX_DONE_FLAGS);

    if (src.flashcards && typeof src.flashcards === 'object' && !Array.isArray(src.flashcards)) {
      const fcKeys = Object.keys(src.flashcards);
      let count = 0;
      for (let i = 0; i < fcKeys.length && count < MAX_FLASHCARDS; i++) {
        const k = fcKeys[i];
        const v = src.flashcards[k];
        if (FC_KEY_RE.test(k) && VALID_FC_RATINGS.indexOf(v) !== -1) {
          out.flashcards[k] = v;
          count++;
        }
      }
    }

    if (src.notes && typeof src.notes === 'object' && !Array.isArray(src.notes)) {
      const nKeys = Object.keys(src.notes);
      let count = 0;
      for (let i = 0; i < nKeys.length && count < MAX_NOTES_COUNT; i++) {
        const k = nKeys[i];
        if (!MOD_KEY_RE.test(k)) continue;
        if (typeof src.notes[k] !== 'string') continue;
        const txt = S.sanitizeText(src.notes[k], MAX_NOTE_LEN);
        if (txt.trim()) {
          out.notes[k] = txt;
          count++;
        }
      }
    }

    for (const [key,draft] of Object.entries(src.modulePractice || {}).slice(0,300)) {
      if (!/^[a-z0-9_-]{1,40}:[a-z0-9_-]{1,40}$/i.test(key)) continue;
      if (/^[a-f0-9]{1,8}$/.test(String(draft?.version)) && typeof draft?.answers === 'string' && /^[A-E?-]{0,100}$/.test(draft.answers)) {
        out.modulePractice[key] = { version: String(draft.version), answers: draft.answers };
      }
    }
    for (const [key,cnt] of Object.entries(src.examMistakes || {}).slice(0,300)) {
      if (!/^[a-z0-9_-]{1,40}:[a-z0-9_-]{1,40}$/i.test(key)) continue;
      const n = Math.round(S.clampNumber(cnt, 1, 100, 0));
      if (n > 0) out.examMistakes[key] = n;
    }
    if (typeof src.lastStudy === 'string' && /^[a-z0-9_-]{1,40}:[a-z0-9_-]{1,40}$/i.test(src.lastStudy)) out.lastStudy = src.lastStudy;
    if (src.lastMod && typeof src.lastMod === 'object' && !Array.isArray(src.lastMod)) {
      const lKeys = Object.keys(src.lastMod);
      let count = 0;
      for (let i = 0; i < lKeys.length && count < MAX_LAST_MOD; i++) {
        const k = lKeys[i];
        const v = src.lastMod[k];
        if (ID_RE.test(k) && typeof v === 'string' && MOD_ID_RE.test(v)) {
          out.lastMod[k] = v;
          count++;
        }
      }
    }

    if (src.bestExam && typeof src.bestExam === 'object' && !Array.isArray(src.bestExam)) {
      const bKeys = Object.keys(src.bestExam);
      let count = 0;
      for (let i = 0; i < bKeys.length && count < MAX_BEST_EXAM; i++) {
        const k = bKeys[i];
        const item = src.bestExam[k];
        if (!ID_RE.test(k) || !item || typeof item !== 'object' || Array.isArray(item)) continue;
        const total = Math.round(S.clampNumber(item.total, 1, 1000, 0));
        if (total < 1) continue;
        const correct = Math.round(S.clampNumber(item.correct, 0, total, 0));
        const score = Math.round(S.clampNumber(item.score, 0, 100, Math.round((correct / total) * 100)));
        out.bestExam[k] = {
          score,
          correct,
          total,
          updatedAt: validIso(item.updatedAt) || out.updatedAt || null
        };
        count++;
      }
    }

    if (Array.isArray(src.examHistory)) {
      const hist = [];
      for (let i = 0; i < src.examHistory.length; i++) {
        const h = src.examHistory[i];
        if (!h || typeof h !== 'object' || Array.isArray(h)) continue;
        if (typeof h.courseId !== 'string' || !ID_RE.test(h.courseId)) continue;
        const total = Math.round(S.clampNumber(h.total, 1, 1000, 0));
        if (total < 1) continue;
        const correct = Math.round(S.clampNumber(h.correct, 0, total, 0));
        const score = Math.round(S.clampNumber(h.score, 0, 100, Math.round((correct / total) * 100)));
        const takenAt = validIso(h.takenAt) || new Date(0).toISOString();
        hist.push({ courseId: h.courseId, score, correct, total, takenAt });
      }
      hist.sort((a, b) => Date.parse(b.takenAt) - Date.parse(a.takenAt));
      out.examHistory = hist.slice(0, MAX_HISTORY);
    }

    if (src.itemUpdatedAt && typeof src.itemUpdatedAt === 'object' && !Array.isArray(src.itemUpdatedAt)) {
      // Keep completion history even when other progress reaches the timestamp limit.
      const tKeys = Object.keys(src.itemUpdatedAt);
      if (tKeys.length > MAX_ITEM_TS) {
        tKeys.sort((a, b) => Number(b.startsWith('done:')) - Number(a.startsWith('done:')));
      }
      let count = 0;
      for (let i = 0; i < tKeys.length && count < MAX_ITEM_TS; i++) {
        const k = tKeys[i];
        if (!ITEM_TS_KEY_RE.test(k) && k !== 'profile:displayName') continue;
        const ts = validIso(src.itemUpdatedAt[k]);
        if (ts) {
          out.itemUpdatedAt[k] = ts;
          count++;
        }
      }
    }

    return out;
  }

  function sanitizeErdState(raw) {
    const S = sec();
    const clean = S.stripDangerousKeys(raw);
    if (!clean || typeof clean !== 'object' || Array.isArray(clean)) return null;
    if (!Array.isArray(clean.entities) || !Array.isArray(clean.rels)) return null;

    const validSyms = ['#', '*', 'o'];
    const validOpts = ['may', 'must'];
    const validCards = ['1', 'M'];

    const entities = [];
    const seenIds = Object.create(null);
    for (let i = 0; i < clean.entities.length && entities.length < 40; i++) {
      const e = clean.entities[i];
      if (!e || typeof e !== 'object' || Array.isArray(e)) continue;
      if (typeof e.id !== 'string' || !ID_RE.test(e.id) || seenIds[e.id]) continue;
      const name = sanitizeSingleLine(e.name || 'ENTITAS', 40) || 'ENTITAS';
      const x = Math.round(S.clampNumber(e.x, 0, 660, 40));
      const y = Math.round(S.clampNumber(e.y, 0, 400, 40));
      const attrs = [];
      if (Array.isArray(e.attrs)) {
        for (let j = 0; j < e.attrs.length && attrs.length < 30; j++) {
          const a = e.attrs[j];
          if (!a || typeof a !== 'object' || Array.isArray(a)) continue;
          const sym = validSyms.indexOf(a.sym) !== -1 ? a.sym : '*';
          const aName = sanitizeSingleLine(a.name || '', 40);
          if (!aName) continue;
          const aType = sanitizeSingleLine(a.type || 'VARCHAR2(50)', 30) || 'VARCHAR2(50)';
          attrs.push({ sym, name: aName, type: aType });
        }
      }
      seenIds[e.id] = true;
      entities.push({ id: e.id, name, x, y, attrs });
    }

    const rels = [];
    const seenRelIds = Object.create(null);
    for (let i = 0; i < clean.rels.length && rels.length < 80; i++) {
      const r = clean.rels[i];
      if (!r || typeof r !== 'object' || Array.isArray(r)) continue;
      if (typeof r.id !== 'string' || !ID_RE.test(r.id) || seenRelIds[r.id]) continue;
      if (typeof r.from !== 'string' || typeof r.to !== 'string') continue;
      if (!seenIds[r.from] || !seenIds[r.to] || r.from === r.to) continue;
      seenRelIds[r.id] = true;
      rels.push({
        id: r.id,
        from: r.from,
        to: r.to,
        verbAB: sanitizeSingleLine(r.verbAB || 'terhubung dengan', 40) || 'terhubung dengan',
        verbBA: sanitizeSingleLine(r.verbBA || 'dimiliki oleh', 40) || 'dimiliki oleh',
        optA: validOpts.indexOf(r.optA) !== -1 ? r.optA : 'may',
        optB: validOpts.indexOf(r.optB) !== -1 ? r.optB : 'must',
        cardA: validCards.indexOf(r.cardA) !== -1 ? r.cardA : '1',
        cardB: validCards.indexOf(r.cardB) !== -1 ? r.cardB : 'M'
      });
    }

    return {
      label: sanitizeSingleLine(clean.label || 'Kanvas ERD', 60) || 'Kanvas ERD',
      entities,
      rels
    };
  }

  function validateNotes(raw, safe) {
    if (Object.entries(raw.notes || {}).some(([k, v]) => safe.notes[k] !== v))
      throw new Error('Catatan tidak valid atau melebihi kapasitas. Data asli tetap dipertahankan.');
    for (const name of ['done','flashcards','reviewFlags','lastMod','bestExam','examDrafts','noteVersions','awards']) {
      if (Object.keys(raw[name] || {}).some(k =>
        !Object.hasOwn(safe[name], k) && !(['done','reviewFlags'].includes(name) && raw[name][k] === false)))
        throw new Error('Data tidak valid atau melebihi kapasitas: ' + name);
    }
    if (Object.values(raw.itemUpdatedAt || {}).some(ts => !validIso(ts)) ||
        (Array.isArray(raw.examHistory) && raw.examHistory.some(e => e?.takenAt && !validIso(e.takenAt))))
      throw new Error('Timestamp tidak valid. Periksa waktu perubahan pada data asli.');
    if (Object.entries(raw.noteVersions || {}).some(([k,v]) => !Array.isArray(v) || v.length !== safe.noteVersions[k]?.length))
      throw new Error('Versi catatan tidak valid.');
    if (Object.keys(raw.itemUpdatedAt || {}).length > MAX_ITEM_TS)
      throw new Error('Kapasitas waktu perubahan terlampaui.');
    return safe;
  }

  function loadState() {
    try {
      const rawText = localStorage.getItem(STORAGE_KEY);
      if (!opened.has(STORAGE_KEY)) opened.set(STORAGE_KEY, rawText);
      if (rawText === null) return createDefaultState();
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) ||
          !['profile', 'done', 'notes', 'flashcards', 'bestExam'].some(k =>
            parsed[k] && typeof parsed[k] === 'object' && !Array.isArray(parsed[k]))) throw Error();
      return validateNotes(parsed, sanitizeState(parsed));
    } catch {
      blocked.add(STORAGE_KEY);
      return createDefaultState();
    }
  }

  function saveState(state) {
    try {
      if (blocked.has(STORAGE_KEY) || owner === null || owner !== sessionOwner()) return null;
      const safe = sanitizeState(state);
      validateNotes(state, safe);
      safe.updatedAt = new Date().toISOString();
      if (!write(STORAGE_KEY, JSON.stringify(safe))) return null;
      return safe.updatedAt;
    } catch (err) {
      console.warn('[PortalStorage] Gagal menyimpan state:', err);
      return null;
    }
  }

  function completeDiagram(raw, clean) {
    return clean && clean.entities.length === raw.entities.length && clean.rels.length === raw.rels.length &&
      clean.entities.every((e,i) => e.attrs.length === (raw.entities[i].attrs?.length || 0));
  }

  function loadErdState(fallback) {
    try {
      const rawText = localStorage.getItem(ERD_STORAGE_KEY);
      if (!opened.has(ERD_STORAGE_KEY)) opened.set(ERD_STORAGE_KEY, rawText);
      if (rawText !== null) {
        const parsed = JSON.parse(rawText);
        const clean = sanitizeErdState(parsed);
        if (completeDiagram(parsed, clean)) return clean;
        blocked.add(ERD_STORAGE_KEY);
      }
    } catch { blocked.add(ERD_STORAGE_KEY); }
    return fallback ? sanitizeErdState(fallback) : null;
  }

  function saveErdState(erdState) {
    try {
      if (blocked.has(ERD_STORAGE_KEY) || owner === null || owner !== sessionOwner()) return false;
      const clean = sanitizeErdState(erdState);
      if (!completeDiagram(erdState, clean)) return false;
      if (!write(ERD_STORAGE_KEY, JSON.stringify(clean))) return false;
      return true;
    } catch (err) {
      console.warn('[PortalStorage] Gagal menyimpan state ERD:', err);
      return false;
    }
  }

  function exportBackupPayload(portalState, erdState) {
    return {
      app: 'portal-ti1a',
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      portal: sanitizeState(portalState),
      erdLab: erdState ? sanitizeErdState(erdState) : null
    };
  }

  function parseAndValidateBackup(rawText, byteSize) {
    if (typeof rawText !== 'string' || !rawText.trim()) {
      return { ok: false, error: 'File backup kosong atau tidak dapat dibaca.' };
    }
    const size = Math.max(byteSize || 0, new TextEncoder().encode(rawText).length);
    if (size > MAX_BACKUP_BYTES || rawText.length > MAX_BACKUP_BYTES) {
      return { ok: false, error: 'Ukuran file backup melebihi batas aman 8 MiB.' };
    }
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return { ok: false, error: 'Format JSON tidak valid atau file rusak.' };
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'Struktur backup tidak dikenali.' };
    }

    const clean = sec().stripDangerousKeys(parsed);
    let rawPortal = null;
    let rawErd = null;
    let exportedAt = null;

    if (clean.app === 'portal-ti1a' && clean.portal && typeof clean.portal === 'object') {
      rawPortal = clean.portal;
      rawErd = clean.erdLab || null;
      exportedAt = validIso(clean.exportedAt);
    } else if (
      (clean.done && typeof clean.done === 'object') ||
      (clean.notes && typeof clean.notes === 'object') ||
      (clean.flashcards && typeof clean.flashcards === 'object') ||
      (clean.bestExam && typeof clean.bestExam === 'object')
    ) {
      rawPortal = clean;
    } else {
      return { ok: false, error: 'File ini bukan backup TRK26 yang valid.' };
    }

    if (Array.isArray(rawPortal) || !['profile','done','notes','flashcards','bestExam'].some(k =>
      rawPortal[k] && typeof rawPortal[k] === 'object' && !Array.isArray(rawPortal[k]))) return {ok:false, error:'Format progres tidak valid.'};
    const portal = sanitizeState(rawPortal);
    try { validateNotes(rawPortal, portal); }
    catch (err) { return {ok:false, error:err.message}; }
    const erdLab = rawErd ? sanitizeErdState(rawErd) : null;
    if (rawErd && !completeDiagram(rawErd, erdLab)) return {ok:false, error:'Diagram ERD tidak valid.'};

    return {
      ok: true,
      portal,
      erdLab,
      summary: {
        doneCount: Object.keys(portal.done).length,
        notesCount: Object.keys(portal.notes).length,
        fcCount: Object.keys(portal.flashcards).length,
        examCount: portal.examHistory.length + Object.keys(portal.bestExam).length,
        reviewCount: Object.keys(portal.reviewFlags).length,
        hasErd: Boolean(erdLab),
        exportedAt
      }
    };
  }

  // Roll back the portal bytes if the second write fails.
  function saveImport(portal, diagram) {
    try {
      const before = localStorage.getItem(STORAGE_KEY);
      const ts = saveState(portal);
      if (!ts) return null;
      if (diagram && !saveErdState(diagram)) {
        if (!unchanged(STORAGE_KEY)) return null;
        if (before === null) localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, before);
        opened.set(STORAGE_KEY, before);
        return null;
      }
      return ts;
    } catch { return null; }
  }

  function loadEntryMode() {
    try {
      const val = localStorage.getItem(ENTRY_MODE_KEY);
      return (val === 'guest' || val === 'google') ? val : '';
    } catch {
      return '';
    }
  }

  function saveEntryMode(mode) {
    try {
      if (mode === 'guest' || mode === 'google') {
        localStorage.setItem(ENTRY_MODE_KEY, mode);
      } else {
        localStorage.removeItem(ENTRY_MODE_KEY);
      }
      return true;
    } catch {
      return false;
    }
  }

  function clearAllStorage() {
    try {
      if (owner === null || owner !== sessionOwner()) return false;
      if (!unchanged(STORAGE_KEY) || !unchanged(ERD_STORAGE_KEY)) return false;
      for (const key of [STORAGE_KEY, ERD_STORAGE_KEY, ENTRY_MODE_KEY]) localStorage.removeItem(key);
      opened.clear();
      blocked.clear();
      return true;
    } catch { return false; }
  }

  window.PortalStorage = Object.freeze({
    owner, SESSION_KEY, sessionOwner, hasLegacy, readLegacy,
    canSync: id => Boolean(id && id === owner && id === sessionOwner() && !blocked.has(STORAGE_KEY) && unchanged(STORAGE_KEY)),
    validIso, unchanged, completeDiagram,
    readFailed: () => blocked.size > 0,
    STORAGE_KEY,
    ERD_STORAGE_KEY,
    ENTRY_MODE_KEY,
    SCHEMA_VERSION,
    MAX_BACKUP_BYTES,
    MAX_NOTE_LEN,
    MAX_NOTES_COUNT,
    MAX_HISTORY,
    MAX_NAME_LEN,
    VALID_THEMES,
    VALID_HUB_FILTERS,
    createDefaultState,
    sanitizeState, validateNotes,
    sanitizeErdState,
    loadState,
    saveState,
    loadErdState,
    saveErdState,
    saveImport, loadEntryMode,
    saveEntryMode,
    exportBackupPayload,
    parseAndValidateBackup,
    clearAllStorage
  });
})();
