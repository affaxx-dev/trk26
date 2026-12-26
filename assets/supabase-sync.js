(function () {
  'use strict';

  const SESSION_KEY = 'portal_ti1a_cloud_session_v1';
  const PKCE_KEY = 'portal_ti1a_pkce_v1';
  const SUPABASE_URL_RE = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i;
  const KIND_TO_TS = { done: 'done', review: 'rev', flashcard: 'fc', note: 'note' };
  const TS_TO_KIND = { done: 'done', rev: 'review', fc: 'flashcard', note: 'note' };

  let lastSyncedAt = null;
  let lastError = '';
  let syncInFlight = false;

  function cfg() {
    const raw = window.PORTAL_CLOUD_CONFIG || {};
    return {
      provider: typeof raw.provider === 'string' ? raw.provider : 'supabase',
      supabaseUrl: typeof raw.supabaseUrl === 'string' ? raw.supabaseUrl.trim().replace(/\/+$/, '') : '',
      supabaseAnonKey: typeof raw.supabaseAnonKey === 'string' ? raw.supabaseAnonKey.trim() : '',
      allowedEmailDomain: typeof raw.allowedEmailDomain === 'string' ? raw.allowedEmailDomain.trim().toLowerCase().replace(/^@/, '') : '',
      autoSyncOnLogin: raw.autoSyncOnLogin !== false
    };
  }

  function validateConfig(rawCfg) {
    const c = rawCfg || cfg();
    if (!c.supabaseUrl || !c.supabaseAnonKey) {
      return { ok: false, reason: 'unconfigured' };
    }
    if (!SUPABASE_URL_RE.test(c.supabaseUrl)) {
      return { ok: false, reason: 'invalid_url' };
    }
    return { ok: true, config: c };
  }

  function isConfigured() {
    return validateConfig().ok;
  }

  function base64UrlEncode(bytes) {
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    let binary = '';
    for (let i = 0; i < arr.length; i++) binary += String.fromCharCode(arr[i]);
    const b64 = typeof btoa === 'function'
      ? btoa(binary)
      : Buffer.from(arr).toString('base64');
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function randomToken(byteLen) {
    const bytes = new Uint8Array(byteLen || 32);
    crypto.getRandomValues(bytes);
    return base64UrlEncode(bytes);
  }

  async function sha256Challenge(verifier) {
    const enc = new TextEncoder().encode(verifier);
    const digest = await crypto.subtle.digest('SHA-256', enc);
    return base64UrlEncode(new Uint8Array(digest));
  }

  function checkEmailDomain(email, allowedDomain) {
    const dom = String(allowedDomain || '').trim().toLowerCase().replace(/^@/, '');
    if (!dom) return true;
    if (typeof email !== 'string') return false;
    const lower = email.trim().toLowerCase();
    return lower.endsWith('@' + dom) && lower.length > dom.length + 1;
  }

  function readSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.access_token || !parsed.user?.id) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  function cleanDisplayName(raw) {
    return String(raw || '')
      .replace(/[\r\n\t]+/g, ' ')
      .replace(/\s*\[[^\]]+\]\s*$/, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 40);
  }

  function saveSession(sess) {
    try {
      const safe = {
        access_token: String(sess.access_token || ''),
        refresh_token: String(sess.refresh_token || ''),
        expires_at: Number(sess.expires_at || (Math.floor(Date.now() / 1000) + Number(sess.expires_in || 3600))),
        user: {
          id: String(sess.user?.id || ''),
          email: String(sess.user?.email || ''),
          name: String(sess.user?.user_metadata?.full_name || sess.user?.user_metadata?.name || sess.user?.name || '')
        }
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(safe));
      return safe;
    } catch {
      return null;
    }
  }

  function clearSession() {
    try { localStorage.removeItem(SESSION_KEY); } catch {}
    try { sessionStorage.removeItem(PKCE_KEY); } catch {}
  }

  function getStatus() {
    const v = validateConfig();
    const sess = readSession();
    return {
      configured: v.ok,
      configReason: v.ok ? 'ready' : v.reason,
      provider: v.ok ? 'supabase' : null,
      signedIn: Boolean(v.ok && sess && sess.user?.id),
      user: (v.ok && sess) ? sess.user : null,
      lastSyncedAt,
      lastError,
      syncInFlight
    };
  }

  async function apiFetch(url, opts) {
    const fn = window.fetch || fetch;
    return fn(url, opts);
  }

  function buildAuthHeaders(c, accessToken, extra) {
    const isPublishable = typeof c.supabaseAnonKey === 'string' && c.supabaseAnonKey.startsWith('sb_publishable_');
    const headers = {
      apikey: c.supabaseAnonKey,
      'Content-Type': 'application/json'
    };
    if (accessToken) {
      headers.Authorization = 'Bearer ' + accessToken;
    } else if (!isPublishable && c.supabaseAnonKey) {
      headers.Authorization = 'Bearer ' + c.supabaseAnonKey;
    }
    return Object.assign(headers, extra || {});
  }

  async function signInWithGoogle() {
    const v = validateConfig();
    if (!v.ok) {
      lastError = 'Konfigurasi Supabase belum diisi di assets/cloud-config.js.';
      return { ok: false, error: lastError };
    }
    const c = v.config;
    const verifier = randomToken(32);
    const challenge = await sha256Challenge(verifier);
    const state = randomToken(16);
    const redirectTo = location.origin + location.pathname;

    try {
      sessionStorage.setItem(PKCE_KEY, JSON.stringify({ verifier, state, createdAt: Date.now() }));
    } catch {
      lastError = 'Browser memblokir sessionStorage untuk alur login aman.';
      return { ok: false, error: lastError };
    }

    const authUrl = `${c.supabaseUrl}/auth/v1/authorize`
      + `?provider=google`
      + `&redirect_to=${encodeURIComponent(redirectTo)}`
      + `&code_challenge=${encodeURIComponent(challenge)}`
      + `&code_challenge_method=s256`;

    location.assign(authUrl);
    return { ok: true, redirecting: true };
  }

  async function handleAuthCallback() {
    const v = validateConfig();
    if (!v.ok) return { handled: false };
    const c = v.config;
    const params = new URLSearchParams(location.search || '');
    const code = params.get('code');
    const returnedState = params.get('state');
    const oauthErr = params.get('error_description') || params.get('error');
    const originalSession = readSession()?.access_token;

    const stripQuery = () => {
      try {
        history.replaceState(null, '', location.pathname + (location.hash || ''));
      } catch {}
    };

    if (oauthErr) {
      stripQuery();
      lastError = String(oauthErr).slice(0, 200);
      return { handled: true, ok: false, error: lastError };
    }
    if (!code) return { handled: false };

    let pkce = null;
    try {
      pkce = JSON.parse(sessionStorage.getItem(PKCE_KEY) || 'null');
      sessionStorage.removeItem(PKCE_KEY);
    } catch {
      pkce = null;
    }

    stripQuery();

    const maxAgeMs = 15 * 60 * 1000;
    const age = Date.now() - pkce?.createdAt;
    const isExpired = !Number.isFinite(age) || age < 0 || age > maxAgeMs;
    if (!pkce || typeof pkce.verifier !== 'string' || pkce.verifier.length < 32 || isExpired) {
      lastError = 'Validasi keamanan login (PKCE) gagal atau kedaluwarsa. Silakan coba masuk kembali.';
      return { handled: true, ok: false, error: lastError };
    }
    if (returnedState !== null && pkce.state && returnedState !== pkce.state) {
      lastError = 'Validasi keamanan login (state CSRF) gagal. Silakan coba masuk kembali.';
      return { handled: true, ok: false, error: lastError };
    }

    try {
      const res = await apiFetch(`${c.supabaseUrl}/auth/v1/token?grant_type=pkce`, {
        method: 'POST',
        headers: buildAuthHeaders(c, ''),
        body: JSON.stringify({ auth_code: code, code_verifier: pkce.verifier })
      });
      const data = await res.json();
      if (!res.ok || !data?.access_token || !data?.user?.id) {
        lastError = data?.error_description || data?.msg || 'Gagal menukar kode login Google.';
        return { handled: true, ok: false, error: lastError };
      }
      if (readSession()?.access_token !== originalSession)
        return {handled:true, ok:false, error:'Akun berubah saat masuk. Muat ulang portal.'};
      if (!checkEmailDomain(data.user.email, c.allowedEmailDomain)) {
        // Immediately revoke unauthorized domain session
        try {
          await apiFetch(`${c.supabaseUrl}/auth/v1/logout`, {
            method: 'POST',
            headers: buildAuthHeaders(c, data.access_token)
          });
        } catch {}
        lastError = `Login dibatasi khusus domain @${c.allowedEmailDomain}.`;
        return { handled: true, ok: false, error: lastError };
      }
      const saved = saveSession(data);
      if (!saved) return {handled:true, ok:false, error:'Sesi tidak dapat disimpan di browser.'};
      lastError = '';
      return { handled: true, ok: true, user: saved?.user || null };
    } catch (err) {
      lastError = 'Koneksi ke server autentikasi gagal.';
      return { handled: true, ok: false, error: lastError };
    }
  }

  async function ensureFreshSession() {
    const v = validateConfig();
    if (!v.ok) return null;
    const c = v.config;
    const sess = readSession();
    if (!sess) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (sess.expires_at > nowSec + 60) return sess;
    if (!sess.refresh_token) {
      clearSession();
      return null;
    }
    try {
      const res = await apiFetch(`${c.supabaseUrl}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: buildAuthHeaders(c, ''),
        body: JSON.stringify({ refresh_token: sess.refresh_token })
      });
      const current = readSession();
      if (current?.user.id !== sess.user.id) return null;
      if (current.access_token !== sess.access_token || current.refresh_token !== sess.refresh_token)
        return current.expires_at > nowSec + 60 ? current : null;
      if (!res.ok) {
        if (res.status === 400 || res.status === 401) clearSession();
        return null;
      }
      const data = await res.json();
      return data?.access_token && data.user?.id === sess.user.id && readSession()?.access_token === sess.access_token
        ? saveSession(data) : null;
    } catch {
      return null;
    }
  }

  async function signOut() {
    const v = validateConfig();
    const sess = readSession();
    if (v.ok && sess?.access_token) {
      try {
        await apiFetch(`${v.config.supabaseUrl}/auth/v1/logout`, {
          method: 'POST',
          headers: buildAuthHeaders(v.config, sess.access_token)
        });
      } catch {}
    }
    if (sess && readSession()?.access_token === sess.access_token) clearSession();
    if (readSession()) return {ok:false};
    lastSyncedAt = null;
    lastError = '';
    return { ok: true };
  }

  function remoteRowsToState(profileRow, progressRows, attemptRows) {
    const St = window.PortalStorage;
    const base = St.createDefaultState();
    let maxIso = null;
    const bump = (iso) => {
      if (iso && (!maxIso || Date.parse(iso) > Date.parse(maxIso))) maxIso = iso;
    };

    if (profileRow && typeof profileRow === 'object') {
      base.profile.displayName = typeof profileRow.display_name === 'string' ? profileRow.display_name : '';
      base.profile.xpTotal = profileRow.xp_total;
      base.profile.xpWeekly = profileRow.xp_weekly;
      const updated = new Date(profileRow.updated_at || NaN);
      if (Number.isFinite(updated.getTime())) base.profile.xpWeekKey = window.PortalSync.weekKey(updated);
      base.profile.leaderboardOptIn = profileRow.leaderboard_opt_in === true;
      if (profileRow.theme) base.theme = profileRow.theme;
      if (profileRow.read_mode) base.readMode = profileRow.read_mode;
      if (profileRow.updated_at) {
        base.itemUpdatedAt['profile:displayName'] = profileRow.updated_at;
        bump(profileRow.updated_at);
      }
    }

    (progressRows || []).forEach(row => {
      if (!row || typeof row !== 'object') return;
      const kind = row.item_kind;
      const key = row.item_key;
      const tsPrefix = KIND_TO_TS[kind];
      if (!tsPrefix || typeof key !== 'string') throw Error('Format progres cloud tidak valid.');
      const iso = St.validIso(row.updated_at);
      if (!iso) throw new Error('Waktu progres cloud tidak valid. Sinkronisasi dibatalkan.');
      base.itemUpdatedAt[`${tsPrefix}:${key}`] = iso;
      bump(iso);

      const box = row.item_value;
      if (kind === 'done' && St.validIso(box?.awardedAt)) base.awards[key] = St.validIso(box.awardedAt);
      if (box && typeof box === 'object' && box.deleted === true) {
        return; // tombstone: key intentionally absent with timestamp recorded
      }
      const val = (box && typeof box === 'object' && Object.prototype.hasOwnProperty.call(box, 'v')) ? box.v : box;
      if (kind === 'done' && val === true) base.done[key] = true;
      else if (kind === 'review' && val === true) base.reviewFlags[key] = true;
      else if (kind === 'flashcard' && typeof val === 'string') base.flashcards[key] = val;
      else if (kind === 'note') {
        if (typeof val !== 'string') throw new Error('Format catatan cloud tidak valid.');
        base.notes[key] = val;
      } else throw Error('Nilai progres cloud tidak valid.');
    });

    const hist = [];
    (attemptRows || []).forEach(row => {
      if (!row || typeof row !== 'object') return;
      const entry = {
        courseId: row.course_id,
        score: row.score,
        correct: row.correct,
        total: row.total,
        takenAt: row.taken_at
      };
      hist.push(entry);
      const prev = base.bestExam[entry.courseId];
      if (!prev || entry.score > prev.score) {
        base.bestExam[entry.courseId] = {
          score: entry.score,
          correct: entry.correct,
          total: entry.total,
          updatedAt: entry.takenAt
        };
      }
      bump(entry.takenAt);
    });
    base.examHistory = hist;
    base.updatedAt = maxIso || new Date(0).toISOString();
    return St.validateNotes(base, St.sanitizeState(base));
  }

  function stateToProgressRows(userId, mergedState) {
    const rows = [];
    const seen = Object.create(null);
    const pushRow = (kind, key, encodedVal, iso) => {
      const id = `${kind}|${key}`;
      if (seen[id]) return;
      if (kind === 'done' && mergedState.awards[key]) encodedVal.awardedAt = mergedState.awards[key];
      const jsonText = JSON.stringify(encodedVal);
      // PostgreSQL jsonb::text inserts one space after the colon in {"v": ...}.
      if (kind === 'note' && Array.from(jsonText).length + 1 > 5500)
        throw new Error('Catatan ' + key + ' terlalu panjang untuk cloud setelah pengodean. Pendekkan teks atau kurangi tanda kutip dan baris baru.');
      seen[id] = true;
      rows.push({
        user_id: userId,
        item_kind: kind,
        item_key: key,
        item_value: encodedVal,
        updated_at: iso || mergedState.updatedAt || new Date().toISOString()
      });
    };

    const tsMap = mergedState.itemUpdatedAt || {};
    Object.keys(mergedState.done || {}).forEach(k => pushRow('done', k, { v: true }, tsMap['done:' + k]));
    Object.keys(mergedState.reviewFlags || {}).forEach(k => pushRow('review', k, { v: true }, tsMap['rev:' + k]));
    Object.keys(mergedState.flashcards || {}).forEach(k => pushRow('flashcard', k, { v: mergedState.flashcards[k] }, tsMap['fc:' + k]));
    Object.keys(mergedState.notes || {}).forEach(k => pushRow('note', k, { v: mergedState.notes[k] }, tsMap['note:' + k]));

    // Emit explicit tombstones so deletions propagate across devices
    Object.keys(tsMap).forEach(tk => {
      const idx = tk.indexOf(':');
      if (idx === -1) return;
      const prefix = tk.slice(0, idx);
      const key = tk.slice(idx + 1);
      const kind = TS_TO_KIND[prefix];
      if (!kind) return;
      if (!seen[`${kind}|${key}`]) {
        pushRow(kind, key, { deleted: true }, tsMap[tk]);
      }
    });

    return rows;
  }

  async function sync(localState, helpers) {
    const v = validateConfig();
    if (!v.ok) {
      return { ok: false, error: 'Cloud Sync belum dikonfigurasi.' };
    }
    const c = v.config;
    const storage = window.PortalStorage;
    const owner = storage.owner;
    const checkOwner = () => {
      if (!storage.canSync(owner)) throw new Error('Akun berubah atau data lokal gagal dibaca. Muat ulang portal.');
    };
    if (!storage.canSync(owner)) return {ok:false, error:'Sinkronisasi dibatalkan. Periksa akun dan penyimpanan lokal.'};
    const sess = await ensureFreshSession();
    if (!sess) {
      if (readSession()) return {ok:false,error:'Sesi belum dapat diperbarui. Periksa koneksi lalu coba lagi.'};
      return { ok: false, error: 'Sesi Google telah berakhir. Silakan masuk kembali.' };
    }
    if (sess.user.id !== owner) return {ok:false,error:'Akun telah berubah.'};
    if (syncInFlight) {
      return { ok: false, error: 'Sinkronisasi sedang berjalan.' };
    }
    syncInFlight = true;
    const uid = encodeURIComponent(sess.user.id);
    const headers = buildAuthHeaders(c, sess.access_token);

    try {
      checkOwner();
      const progressUrl = `${c.supabaseUrl}/rest/v1/user_progress?user_id=eq.${uid}&select=*&order=item_kind,item_key`;
      const readProgress = offset => apiFetch(progressUrl + '&limit=500&offset=' + offset,
        { headers: {...headers, Prefer:'count=exact'} });
      const [pRes, prRes, qRes] = await Promise.all([
        apiFetch(`${c.supabaseUrl}/rest/v1/profiles?user_id=eq.${uid}&select=*`, { headers }),
        readProgress(0),
        apiFetch(`${c.supabaseUrl}/rest/v1/quiz_attempts?user_id=eq.${uid}&order=taken_at.desc&limit=50`, { headers })
      ]);

      if (!pRes.ok || !prRes.ok || !qRes.ok) {
        throw new Error('Gagal membaca data cloud.');
      }

      const [profiles, progressRows, attemptRows] = await Promise.all([pRes.json(), prRes.json(), qRes.json()]);
      const total = Number(prRes.headers?.get('content-range')?.split('/')[1]);
      if (total > 4000) throw Error('Progres cloud melebihi kapasitas waktu perubahan.');
      if (!Array.isArray(progressRows)) throw Error('Format progres cloud tidak valid.');
      while (progressRows.length < total) {
        checkOwner();
        const page = await readProgress(progressRows.length);
        const rows = page.ok && await page.json();
        if (!Array.isArray(rows) || !rows.length) throw Error('Pembacaan progres belum lengkap.');
        progressRows.push(...rows);
      }
      if (profiles?.length > 1 || [profiles,progressRows,attemptRows].some(rows =>
          !Array.isArray(rows) || rows.some(row => !row || (row.user_id !== undefined && row.user_id !== owner))))
        throw Error('Respons cloud tidak sesuai akun aktif.');
      if (new Set(progressRows.map(row => row.item_kind+'|'+row.item_key)).size !== progressRows.length ||
          (Number.isFinite(total) && total !== progressRows.length)) throw Error('Progres cloud berubah. Sinkronkan ulang.');
      if (attemptRows.some(row => !storage.validIso(row.taken_at)) ||
          (profiles[0]?.updated_at && !storage.validIso(profiles[0].updated_at))) throw Error('Timestamp cloud tidak valid.');
      const remoteState = remoteRowsToState(profiles[0], progressRows, attemptRows);
      const mergeFn = (helpers && typeof helpers.mergeStates === 'function')
        ? helpers.mergeStates
        : window.PortalSync.mergeStates;
      checkOwner();
      const local = storage.validateNotes(localState, storage.sanitizeState(localState));
      const merged = mergeFn(localState, remoteState);
      // This device preference has no corresponding column in profiles.
      merged.hubFilter = local.hubFilter;
      const remoteConsent = profiles[0]?.leaderboard_opt_in;
      const consentConflict = merged.profile.optInPending && merged.profile.leaderboardOptIn &&
        remoteConsent === false && (!merged.profile.consentAt || !profiles[0].updated_at ||
          Date.parse(merged.profile.consentAt) <= Date.parse(profiles[0].updated_at));
      if ((!merged.profile.optInPending || consentConflict) && typeof remoteConsent === 'boolean')
        merged.profile.leaderboardOptIn = remoteConsent;
      merged.profile.optInPending = false;
      const week = window.PortalSync.weekKey();
      if (merged.profile.xpWeekKey && merged.profile.xpWeekKey !== week) merged.profile.xpWeekly = 0;
      merged.profile.xpWeekKey = week;
      const fallbackName = cleanDisplayName(sess.user?.name || '');
      if (!String(merged.profile?.displayName || '').trim() && fallbackName) {
        merged.profile.displayName = fallbackName;
      }
      // Validate every note before the first write, including deletion markers.
      // Avoid refreshing server timestamps for unchanged progress.
      const previous = new Map(progressRows.map(r => [r.item_kind+'|'+r.item_key, r.item_value]));
      const outRows = stateToProgressRows(sess.user.id, merged).filter(row => {
        const prev = previous.get(row.item_kind+'|'+row.item_key);
        return !prev || ['v','deleted','awardedAt'].some(k => prev[k] !== row.item_value[k]);
      });

      // Push profile
      const profilePayload = {
        user_id: sess.user.id,
        display_name: merged.profile?.displayName || '',
        leaderboard_opt_in: merged.profile?.leaderboardOptIn === true,
        xp_total: Math.max(0, Number(merged.profile?.xpTotal)||0),
        xp_weekly: Math.max(0, Number(merged.profile?.xpWeekly)||0),
        theme: merged.theme,
        read_mode: merged.readMode,
        updated_at: merged.updatedAt || new Date().toISOString()
      };
      const upProf = await apiFetch(`${c.supabaseUrl}/rest/v1/profiles?on_conflict=user_id`, {
        method: 'POST',
        headers: buildAuthHeaders(c, sess.access_token, { Prefer: 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(profilePayload)
      });
      if (!upProf.ok) throw new Error('Gagal menyimpan profil ke cloud.');

      // Push progress in batches of 100
      for (let i = 0; i < outRows.length; i += 100) {
        checkOwner();
        const chunk = outRows.slice(i, i + 100);
        const upPr = await apiFetch(`${c.supabaseUrl}/rest/v1/user_progress?on_conflict=user_id,item_kind,item_key`, {
          method: 'POST',
          headers: buildAuthHeaders(c, sess.access_token, { Prefer: 'resolution=merge-duplicates,return=minimal' }),
          body: JSON.stringify(chunk)
        });
        if (!upPr.ok) throw new Error('Gagal menyinkronkan progres belajar.');
      }

      // Push new deduplicated quiz attempts
      // remoteState uses the same UTC representation as the merged history.
      const { attemptKey } = window.PortalSync;
      const remoteSeen = new Set(remoteState.examHistory.map(attemptKey));
      const newAttempts = (merged.examHistory || [])
        .filter(a => !remoteSeen.has(attemptKey(a)))
        .map(a => ({
          user_id: sess.user.id,
          course_id: a.courseId,
          score: a.score,
          correct: a.correct,
          total: a.total,
          taken_at: a.takenAt
        }));
      if (newAttempts.length) {
        checkOwner();
        const upAt = await apiFetch(`${c.supabaseUrl}/rest/v1/quiz_attempts`, {
          method: 'POST',
          headers: buildAuthHeaders(c, sess.access_token, { Prefer: 'return=minimal' }),
          body: JSON.stringify(newAttempts)
        });
        if (!upAt.ok) throw new Error('Gagal mengirim riwayat ujian baru.');
      }

      checkOwner();
      lastSyncedAt = new Date().toISOString();
      lastError = '';
      return { ok: true, consentConflict, mergedState: merged, lastSyncedAt, pushedRows: outRows.length, pushedAttempts: newAttempts.length };
    } catch (err) {
      lastError = (err && err.message) ? err.message : 'Sinkronisasi cloud gagal.';
      return { ok: false, error: lastError };
    } finally {
      syncInFlight = false;
    }
  }

  const adapter = {
    name: 'supabase',
    getStatus: () => {
      const st = getStatus();
      return { signedIn: st.signedIn, user: st.user, lastSyncedAt: st.lastSyncedAt };
    },
    sync
  };

  if (isConfigured() && window.PortalSync && typeof window.PortalSync.configure === 'function') {
    window.PortalSync.configure(adapter);
  }

  window.PortalCloud = Object.freeze({
    isConfigured,
    getStatus,
    signInWithGoogle,
    signOut,
    handleAuthCallback,
    syncNow: (localState) => sync(localState, { mergeStates: window.PortalSync.mergeStates }),
    async getLeaderboard(period='weekly') {
      const storage = window.PortalStorage;
      const failed = {ok:false, rows:[], error:'Peringkat belum tersedia. Periksa koneksi dan sesi.'};
      try {
        if (!storage.canSync(storage.owner)) return failed;
        const sess = await ensureFreshSession();
        if (!sess || sess.user.id !== storage.owner) return failed;
        const c = cfg();
        const col = period === 'weekly' ? 'xp_weekly' : 'xp_total';
        const res = await apiFetch(`${c.supabaseUrl}/rest/v1/class_leaderboard?select=display_name,xp_weekly,xp_total,best_avg,streak_days,updated_at&order=${col}.desc,updated_at.desc&limit=10`,
          {headers:buildAuthHeaders(c,sess.access_token)});
        const rows = res.ok && await res.json();
        return Array.isArray(rows) && rows.every(row => row && typeof row.display_name === 'string') &&
          storage.canSync(storage.owner) ? {ok:true,rows} : failed;
      } catch { return failed; }
    },
    _internals: {
      validateConfig,
      base64UrlEncode,
      sha256Challenge,
      checkEmailDomain,
      cleanDisplayName,
      remoteRowsToState,
      stateToProgressRows
    }
  });
})();
