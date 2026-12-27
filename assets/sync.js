(function () {
  'use strict';

  let activeAdapter = null;
  let lastSyncedAt = null;

  function toMs(iso) {
    if (!iso || typeof iso !== 'string') return 0;
    const n = Date.parse(iso);
    return Number.isFinite(n) ? n : 0;
  }

  function mergeTimestampedMap(localMap, remoteMap, localTs, remoteTs, prefix) {
    const out = {};
    const outTs = {};
    const keys = Object.create(null);
    Object.keys(localMap || {}).forEach(k => { keys[k] = true; });
    Object.keys(remoteMap || {}).forEach(k => { keys[k] = true; });

    Object.keys(keys).forEach(k => {
      const tsKey = `${prefix}:${k}`;
      const lHas = Object.prototype.hasOwnProperty.call(localMap || {}, k);
      const rHas = Object.prototype.hasOwnProperty.call(remoteMap || {}, k);
      const lTime = toMs(localTs && localTs[tsKey]);
      const rTime = toMs(remoteTs && remoteTs[tsKey]);

      let pickRemote = false;
      if (lHas && rHas) {
        pickRemote = rTime > lTime;
      } else if (!lHas && rHas) {
        // Keep remote value unless local explicitly recorded a newer deletion timestamp
        pickRemote = rTime >= lTime;
      } else if (lHas && !rHas) {
        // Keep local value unless remote explicitly recorded a newer deletion timestamp
        pickRemote = rTime > lTime;
      }

      if (pickRemote) {
        if (rHas) out[k] = remoteMap[k];
        if (remoteTs && remoteTs[tsKey]) outTs[tsKey] = remoteTs[tsKey];
      } else {
        if (lHas) out[k] = localMap[k];
        if (localTs && localTs[tsKey]) outTs[tsKey] = localTs[tsKey];
      }
    });

    // Preserve explicit newer deletion timestamps
    const allTsKeys = Object.assign({}, localTs || {}, remoteTs || {});
    Object.keys(allTsKeys).forEach(tk => {
      if (!tk.startsWith(`${prefix}:`)) return;
      if (outTs[tk]) return;
      const lt = toMs(localTs && localTs[tk]);
      const rt = toMs(remoteTs && remoteTs[tk]);
      if (lt || rt) {
        outTs[tk] = rt >= lt ? remoteTs[tk] : localTs[tk];
      }
    });

    return { map: out, ts: outTs };
  }

  function weekKey(date = new Date()) {
    const monday = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7);
    return monday.toISOString().slice(0, 10);
  }

  // Both inputs pass through PortalStorage.validIso before comparison.
  function attemptKey({courseId, takenAt, score, total}) {
    return `${courseId}|${takenAt}|${score}|${total}`;
  }

  function mergeStates(localRaw, remoteRaw) {
    const St = window.PortalStorage;
    const local = St.validateNotes(localRaw || {}, St.sanitizeState(localRaw));
    const remote = St.validateNotes(remoteRaw || {}, St.sanitizeState(remoteRaw));
    const lTs = local.itemUpdatedAt || {};
    const rTs = remote.itemUpdatedAt || {};
    const merged = St.createDefaultState();

    const lGlobal = toMs(local.updatedAt);
    const rGlobal = toMs(remote.updatedAt);
    const newer = rGlobal > lGlobal ? remote : local;

    merged.theme = newer.theme;
    merged.lastStudy = local.lastStudy || remote.lastStudy;
    merged.modulePractice = {...local.modulePractice};
    merged.examMistakes = {...local.examMistakes};
    merged.readMode = newer.readMode;
    merged.hubFilter = newer.hubFilter;
    merged.sidebarCollapsed = newer.sidebarCollapsed;
    merged.updatedAt = new Date(Math.max(lGlobal, rGlobal, Date.now())).toISOString();

    // Only new, traceable module awards can safely be combined across devices.
    for (const source of [local,remote]) {
      for (const [key,ts] of Object.entries(source.awards)) {
        if (!merged.awards[key] || ts < merged.awards[key]) merged.awards[key] = ts;
      }
    }
    const count = (s,week) => Object.values(s.awards).filter(ts => !week || weekKey(new Date(ts)) === week).length;
    // Legacy counters are snapshots. Never add two anonymous balances together.
    const a = local.profile, b = remote.profile;
    const week = [a.xpWeekKey, b.xpWeekKey].filter(k => /^\d{4}-\d\d-\d\d$/.test(k)).sort().pop() || '';
    const points = p => !p.xpWeekKey || p.xpWeekKey === week ? p.xpWeekly || 0 : 0;
    function combinedXP(period, value) {
      const residual = s => Math.max(0, value(s.profile) - count(s,period)*20);
      return Math.max(value(a),value(b),count(merged,period)*20 + Math.min(residual(local),residual(remote)));
    }
    Object.assign(merged.profile, {
      xpTotal: combinedXP('', p => p.xpTotal || 0),
      xpWeekKey: week, xpWeekly: week ? combinedXP(week, points) : Math.max(points(a),points(b)),
      consentAt: a.consentAt,
      leaderboardOptIn: a.leaderboardOptIn === true,
      optInPending: a.optInPending === true
    });

    // Profile displayName (LWW)
    const lNameTs = toMs(lTs['profile:displayName']) || lGlobal;
    const rNameTs = toMs(rTs['profile:displayName']) || rGlobal;
    if (rNameTs > lNameTs && remote.profile.displayName) {
      merged.profile.displayName = remote.profile.displayName;
      merged.itemUpdatedAt['profile:displayName'] = rTs['profile:displayName'] || remote.updatedAt || merged.updatedAt;
    } else {
      merged.profile.displayName = local.profile.displayName || remote.profile.displayName || '';
      const keptTs = lTs['profile:displayName'] || rTs['profile:displayName'];
      if (keptTs) merged.itemUpdatedAt['profile:displayName'] = keptTs;
    }

    const doneM = mergeTimestampedMap(local.done, remote.done, lTs, rTs, 'done');
    const revM = mergeTimestampedMap(local.reviewFlags, remote.reviewFlags, lTs, rTs, 'rev');
    const fcM = mergeTimestampedMap(local.flashcards, remote.flashcards, lTs, rTs, 'fc');
    const noteM = mergeTimestampedMap(local.notes, remote.notes, lTs, rTs, 'note');

    merged.done = doneM.map;
    merged.reviewFlags = revM.map;
    merged.flashcards = fcM.map;
    if (Object.keys(noteM.map).length > St.MAX_NOTES_COUNT)
      throw new Error('Gabungan catatan melebihi kapasitas. Tidak ada data yang digabung.');
    merged.notes = noteM.map;
    // Keep alternate text locally, including conflicts with a newer deletion.
    for (const source of [local,remote]) {
      for (const key of new Set([...Object.keys(source.notes), ...Object.keys(source.noteVersions)])) {
        const variants = new Set([...(merged.noteVersions[key] || []), ...(source.noteVersions[key] || [])]);
        if (source.notes[key] && source.notes[key] !== merged.notes[key]) variants.add(source.notes[key]);
        if (variants.size) merged.noteVersions[key] = [...variants];
      }
      for (const [course,draft] of Object.entries(source.examDrafts)) {
        if (merged.examDrafts[course] && JSON.stringify(merged.examDrafts[course]) !== JSON.stringify(draft))
          throw new Error('Sesi ujian berbeda. Simpan backup dan selesaikan sesi sebelum menggabungkan.');
        merged.examDrafts[course] = draft;
      }
    }
    Object.assign(merged.itemUpdatedAt, doneM.ts, revM.ts, fcM.ts, noteM.ts);

    // lastMod: fill missing from remote, prefer newer global
    merged.lastMod = Object.assign({}, rGlobal > lGlobal ? local.lastMod : remote.lastMod, rGlobal > lGlobal ? remote.lastMod : local.lastMod);

    // bestExam: always keep highest score (tie -> newer)
    const examCourses = Object.create(null);
    Object.keys(local.bestExam || {}).forEach(c => { examCourses[c] = true; });
    Object.keys(remote.bestExam || {}).forEach(c => { examCourses[c] = true; });
    Object.keys(examCourses).forEach(c => {
      const lb = local.bestExam[c];
      const rb = remote.bestExam[c];
      if (lb && !rb) merged.bestExam[c] = lb;
      else if (!lb && rb) merged.bestExam[c] = rb;
      else if (rb.score > lb.score) merged.bestExam[c] = rb;
      else if (lb.score > rb.score) merged.bestExam[c] = lb;
      else merged.bestExam[c] = toMs(rb.updatedAt) >= toMs(lb.updatedAt) ? rb : lb;
    });

    // examHistory: deduplicate by courseId + takenAt + score, newest first
    const seen = Object.create(null);
    const combined = [];
    (local.examHistory || []).concat(remote.examHistory || []).forEach(item => {
      const key = attemptKey(item);
      if (seen[key]) return;
      seen[key] = true;
      combined.push(item);
    });
    combined.sort((a, b) => toMs(b.takenAt) - toMs(a.takenAt));
    merged.examHistory = combined.slice(0, St.MAX_HISTORY);

    return St.validateNotes(merged, St.sanitizeState(merged));
  }

  function configure(adapter) {
    if (!adapter || typeof adapter !== 'object') return false;
    if (typeof adapter.name !== 'string' || typeof adapter.sync !== 'function') return false;
    activeAdapter = adapter;
    return true;
  }

  function getStatus() {
    if (!activeAdapter) {
      return {
        mode: 'local',
        provider: null,
        signedIn: false,
        user: null,
        lastSyncedAt
      };
    }
    const extra = typeof activeAdapter.getStatus === 'function' ? activeAdapter.getStatus() : {};
    return {
      mode: 'cloud',
      provider: activeAdapter.name,
      signedIn: Boolean(extra.signedIn),
      user: extra.user || null,
      lastSyncedAt: extra.lastSyncedAt || lastSyncedAt
    };
  }

  async function syncNow(localState) {
    if (!activeAdapter) {
      return {
        ok: true,
        mode: 'local',
        message: 'Berjalan dalam mode penyimpanan lokal.'
      };
    }
    const result = await activeAdapter.sync(localState, { mergeStates });
    if (result && result.ok) {
      lastSyncedAt = new Date().toISOString();
    }
    return result;
  }

  window.PortalSync = Object.freeze({
    getStatus,
    weekKey, mergeStates, attemptKey,
    configure,
    syncNow
  });
})();
