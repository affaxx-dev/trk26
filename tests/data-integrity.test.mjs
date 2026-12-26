import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Each context represents a new page. No production configuration or network.
function page(db = new Map(), user = '', remote = {}) {
  const session = 'portal_ti1a_cloud_session_v1';
  if (user) db.set(session, JSON.stringify({
    user: { id: user }, access_token: 'fixture', expires_at: 4102444800
  }));
  const writes = [];
  const nodes = { appRoot: {}, noteSaveStatus: {}, restoreErd: {checked:false} };
  const localStorage = {
    getItem: k => db.get(k) ?? null,
    setItem: (k,v) => db.set(k,v),
    removeItem: k => db.delete(k)
  };
  const context = vm.createContext({
    localStorage, sessionStorage: {removeItem() {}}, TextEncoder, URLSearchParams,
    location: {search:'',hash:'#login',protocol:'http:',hostname:'localhost'},
    document: {
      documentElement:{setAttribute() {}}, getElementById: id => nodes[id],
      querySelector: () => null, querySelectorAll: () => [], addEventListener() {}
    },
    FileReader: class {
      readAsText(file) { this.result = file.text; this.onload(); }
    },
    window: {
      addEventListener() {},
      PORTAL_CLOUD_CONFIG: {
        supabaseUrl:'https://fixture.supabase.co', supabaseAnonKey:'fixture', autoSyncOnLogin:false
      },
      async fetch(url, options) {
        assert.ok(url.startsWith('https://fixture.supabase.co/'));
        const table = url.split('/').pop().split('?')[0];
        if (options.method === 'POST') writes.push([table, JSON.parse(options.body || 'null')]);
        return {ok:true, json:async () => remote[table] || []};
      }
    }
  });
  function load(file) {
    vm.runInContext(readFileSync(new URL('../assets/'+file+'.js', import.meta.url),'utf8'), context, {filename:file});
  }
  for (const file of ['security','storage','sync','supabase-sync']) load(file);
  const w = context.window;
  return {db, session, nodes, writes, localStorage, w, st:w.PortalStorage,
    sync:w.PortalSync, cloud:w.PortalCloud,
    app() { load('erd-lab'); load('app'); return w.PortalActions; }};
}
const diagram = label => ({label, entities:[], rels:[]});
const note = 'pti:m1';

test('R01: replay, week boundary and local consent', () => {
  const {sync,st} = page();
  const a = st.createDefaultState();
  Object.assign(a.profile,{xpTotal:75,xpWeekly:25,leaderboardOptIn:true,xpWeekKey:'2026-12-14'});
  const b = sync.mergeStates(a,{});
  assert.equal(b.profile.xpTotal,75);
  assert.equal(b.profile.xpWeekly,25);
  assert.equal(b.profile.leaderboardOptIn,true);
  assert.equal(sync.mergeStates(a,a).profile.xpTotal,75);
  const next = sync.mergeStates(a,{profile:{xpWeekKey:'2026-12-21',xpWeekly:4,xpTotal:80}});
  assert.equal(next.profile.xpWeekly,4);
  assert.equal(next.profile.xpTotal,80);
  assert.equal(sync.mergeStates({},a).profile.leaderboardOptIn,false);
});

test('R01: read cloud XP, preserve opt-in and propagate explicit opt-out', async () => {
  const {cloud,st,writes} = page(new Map(),'A',{profiles:[{
    xp_total:120,xp_weekly:30,leaderboard_opt_in:true,updated_at:new Date().toISOString().replace('Z','+00:00')
  }]});
  const a = st.createDefaultState();
  const result = await cloud.syncNow(a);
  assert.ok(result.ok,result.error);
  assert.equal(writes[0][1].xp_total,120);
  assert.equal(writes[0][1].xp_weekly,30);
  assert.equal(writes[0][1].leaderboard_opt_in,true);
  Object.assign(a.profile,{leaderboardOptIn:false,optInPending:true});
  assert.equal((await cloud.syncNow(a)).mergedState.profile.optInPending,false);
  assert.equal(writes[1][1].leaderboard_opt_in,false);
});

test('R02: large UTF-8 backup round trip and byte limit', () => {
  const {st} = page();
  const data = st.createDefaultState();
  for(let i=0;i<200;i++) data.notes['pti:m'+i]='界'.repeat(5000);
  const raw = JSON.stringify(st.exportBackupPayload(data,null),null,2);
  assert.ok(Buffer.byteLength(raw)>524288);
  const parsed = st.parseAndValidateBackup(raw);
  assert.ok(parsed.ok,parsed.error);
  assert.deepEqual(parsed.portal.notes,data.notes);
  const limit = raw+' '.repeat(st.MAX_BACKUP_BYTES-Buffer.byteLength(raw));
  assert.ok(st.parseAndValidateBackup(limit).ok);
  assert.equal(st.parseAndValidateBackup(limit+' ',1).ok,false);
});

test('R03: legacy, guest, A, B, logout and stale tab', async () => {
  const db = new Map([['portal_ti1a_state_v1',JSON.stringify({notes:{[note]:'legacy'}})]]);
  const guest = page(db);
  assert.equal(guest.st.readLegacy().portal.notes[note],'legacy');
  assert.equal(guest.st.loadState().notes[note],undefined);
  guest.st.saveState({notes:{[note]:'guest'}});
  const a = page(db,'A');
  assert.equal(a.st.loadState().notes[note],undefined);
  const progress = a.st.createDefaultState();
  progress.notes[note]='private A';
  a.st.saveState(progress);
  a.st.saveErdState(diagram('A'));
  await a.cloud.signOut();
  assert.equal(page(db).st.loadState().notes[note],'guest');
  const b = page(db,'B');
  assert.equal(b.st.loadErdState(null),null);
  assert.equal(b.st.loadState().notes[note],undefined);
  assert.equal((await a.cloud.syncNow(progress)).ok,false);
  assert.equal(a.writes.length,1); // logout only
  assert.equal(a.st.saveState(progress),null);
  assert.ok((await b.cloud.syncNow(b.st.loadState())).ok);
  assert.ok(!JSON.stringify(b.writes).includes('private A'));
  assert.equal(page(db,'A').st.loadState().notes[note],'private A');
});

test('R03: session switch during cloud read cancels writes', async () => {
  const a = page(new Map(),'A');
  const promise = a.cloud.syncNow(a.st.createDefaultState());
  await Promise.resolve();
  page(a.db,'B');
  assert.equal((await promise).ok,false);
  assert.equal(a.writes.length,0);
});

test('R04: immediate save, quota failure, retry and corrupted JSON', () => {
  const p = page();
  const actions = p.app();
  actions.onNoteInput('pti','m1','saved');
  assert.equal(p.st.loadState().notes[note],'saved');
  const write = p.localStorage.setItem;
  p.localStorage.setItem = () => {throw Error('quota');};
  actions.onNoteInput('pti','m1','retry');
  assert.match(p.nodes.noteSaveStatus.textContent,/Belum tersimpan/);
  assert.equal(p.st.loadState().notes[note],'saved');
  p.localStorage.setItem = write;
  actions.onNoteInput('pti','m1','retry');
  assert.equal(p.st.loadState().notes[note],'retry');
  p.db.set(p.st.STORAGE_KEY,'{');
  p.st.loadState();
  assert.equal(p.st.saveState(p.st.createDefaultState()),null);
  assert.equal(p.db.get(p.st.STORAGE_KEY),'{');
});

test('R05: ERD requires separate selection for merge and replace', () => {
  for (const mode of ['merge','replace']) {
    const p = page();
    p.st.saveErdState(diagram('original'));
    const actions = p.app();
    const text = JSON.stringify(p.st.exportBackupPayload({},diagram('backup')));
    for(const checked of [false,true]) {
      actions.handleImportFile({text,size:text.length});
      p.nodes.restoreErd.checked=checked;
      actions.applyImport(mode);
      assert.equal(p.st.loadErdState(null).label,checked?'backup':'original');
      assert.equal(p.w.ERDLab.getState().label,checked?'backup':'original');
    }
  }
});

test('R05: failed diagram write rolls back portal', () => {
  const p = page();
  p.st.saveState({notes:{[note]:'original'}});
  const before = p.db.get(p.st.STORAGE_KEY);
  const write = p.localStorage.setItem;
  p.localStorage.setItem = (k,v) => {
    if(k===p.st.ERD_STORAGE_KEY) throw Error('quota');
    write(k,v);
  };
  assert.equal(p.st.saveImport({},diagram('new')),null);
  assert.equal(p.db.get(p.st.STORAGE_KEY),before);
});

test('R06: escaped notes stop all writes, valid notes and explicit deletions still sync', async () => {
  const p = page(new Map(),'A');
  const data = p.st.createDefaultState();
  data.itemUpdatedAt['note:'+note]=new Date().toISOString();
  data.notes[note]='"\n'.repeat(2500);
  const result = await p.cloud.syncNow(data);
  assert.equal(result.ok,false);
  assert.match(result.error,/terlalu panjang/);
  assert.equal(p.writes.length,0);
  data.notes[note]='a'.repeat(5000);
  assert.ok((await p.cloud.syncNow(data)).ok);
  assert.equal(p.writes[1][1][0].item_value.v,data.notes[note]);
  delete data.notes[note];
  assert.ok((await p.cloud.syncNow(data)).ok);
  assert.equal(p.writes[3][1][0].item_value.deleted,true);
});

test('R04: late cloud response cannot replace a newer edit', async () => {
  const p = page(new Map(),'A');
  const actions = p.app();
  const request = actions.cloudSyncNow();
  actions.onNoteInput('pti','m1','newer edit');
  await request;
  assert.equal(p.w.PortalEngine.getState().notes[note],'newer edit');
  assert.equal(p.st.loadState().notes[note],'newer edit');
});

test('R06: capacity overflow cannot generate tombstones', async () => {
  const user_progress = Array.from({length:201},(_,i) => ({
    item_kind:'note',item_key:'pti:m'+i,item_value:{v:'keep'},updated_at:new Date().toISOString()
  }));
  const p = page(new Map(),'A',{user_progress});
  const result = await p.cloud.syncNow(p.st.createDefaultState());
  assert.equal(result.ok,false);
  assert.match(result.error,/kapasitas/);
  assert.equal(p.writes.length,0);
});

test('R02/R04: malformed backups and blocked storage do not report success', () => {
  const p = page();
  assert.equal(p.st.parseAndValidateBackup('{"app":"portal-ti1a","portal":{}}').ok,false);
  assert.equal(p.st.parseAndValidateBackup('{"app":"portal-ti1a","portal":{"notes":{}},"erdLab":{}}').ok,false);
  p.localStorage.getItem = () => {throw Error('blocked');};
  assert.equal(p.st.saveState(p.st.loadState()),null);
  assert.ok(p.st.readFailed());
  assert.equal(p.st.clearAllStorage(),false);
});

test('A1: merge distinct module awards, overlapping awards and repeated snapshots',()=>{
  const {sync,st}=page();
  const make=id=>{
    const s=st.createDefaultState(), ts=new Date();
    Object.assign(s.profile,{xpTotal:120,xpWeekly:20,xpWeekKey:sync.weekKey(ts)});
    s.awards[id]=ts.toISOString();
    s.done[id]=true;
    return s;
  };
  const a=make('pti:m01'),b=make('pti:m02');
  const both=sync.mergeStates(a,b);
  assert.equal(both.profile.xpTotal,140);
  assert.equal(both.profile.xpWeekly,40);
  assert.equal(sync.mergeStates(both,a).profile.xpTotal,140);
  assert.equal(sync.mergeStates(a,a).profile.xpTotal,120);
  assert.equal(sync.mergeStates(a,{profile:{xpWeekly:60}}).profile.xpWeekly,60);
});

test('A1: note variants survive merge, backup and replay',()=>{
  const {sync,st}=page();
  const a={notes:{[note]:'local'}}, b={notes:{[note]:'remote'},itemUpdatedAt:{['note:'+note]:'2026-12-21T03:04:00+07:00'}};
  const merged=sync.mergeStates(a,b);
  assert.equal(merged.notes[note],'remote');
  const restored=st.parseAndValidateBackup(JSON.stringify(st.exportBackupPayload(merged,null)));
  assert.ok(restored.ok);
  assert.deepEqual([...sync.mergeStates(restored.portal,a).noteVersions[note]],['local']);
});

test('A1: stale tabs cannot overwrite progress, diagram or reset a newer tab',()=>{
  const db=new Map(),first=page(db), stale=page(db);
  for(const p of [first,stale]){p.st.loadState();p.st.loadErdState(null);}
  assert.ok(first.st.saveState({notes:{[note]:'latest'}}));
  assert.ok(first.st.saveErdState(diagram('latest')));
  assert.equal(stale.st.saveState({notes:{[note]:'stale'}}),null);
  assert.equal(stale.st.saveErdState(diagram('stale')),false);
  assert.equal(stale.st.clearAllStorage(),false);
  assert.equal(page(db).st.loadErdState(null).label,'latest');
  assert.equal(page(db).st.loadState().notes[note],'latest');
});

test('A1: real calendar dates, fractional UTC offsets and invalid diagram imports',()=>{
  const {st}=page();
  assert.equal(st.validIso('2024-02-29T07:00:00.123456+07:00'),'2024-02-29T00:00:00.123Z');
  for (const bad of ['2025-02-29T00:00:00Z','2026-04-31T00:00:00Z','2026-02-01T24:00:00Z','not a date']){
    assert.equal(st.validIso(bad),null);
    assert.equal(st.parseAndValidateBackup(JSON.stringify({notes:{},itemUpdatedAt:{['note:'+note]:bad}})).ok,false);
  }
  const broken={app:'portal-ti1a',portal:{notes:{}},erdLab:{entities:[{id:'x'},{id:'x'}],rels:[]}};
  assert.equal(st.parseAndValidateBackup(JSON.stringify(broken)).ok,false);
});

test('A4: stale opt-in cannot undo revocation and a later explicit opt-in is honored',async()=>{
  const p=page(new Map(),'A',{profiles:[{user_id:'A',leaderboard_opt_in:false,updated_at:'2026-12-24T00:00:00Z'}]});
  const s=p.st.createDefaultState();
  Object.assign(s.profile,{leaderboardOptIn:true,optInPending:true,consentAt:'2026-12-23T23:59:59Z'});
  assert.ok((await p.cloud.syncNow(s)).consentConflict);
  assert.equal(p.writes[0][1].leaderboard_opt_in,false);
  s.profile.consentAt='2026-12-24T00:00:01Z';
  assert.ok((await p.cloud.syncNow(s)).ok);
  assert.equal(p.writes[1][1].leaderboard_opt_in,true);
});

test('A4: reject foreign account, malformed progress, invalid time before any upload',async()=>{
  for(const remote of [{profiles:[{user_id:'B'}]}, {user_progress:{}},
      {user_progress:[{item_kind:'note',item_key:note,item_value:{deleted:true},updated_at:'invalid'}]}]){
    const p=page(new Map(),'A',remote);
    assert.equal((await p.cloud.syncNow(p.st.createDefaultState())).ok,false);
    assert.equal(p.writes.length,0);
  }
});

test('A4: paginated progress, no timestamp churn, partial response aborts writes',async()=>{
  for(const fail of [false,true]){
    const p=page(new Map(),'A'), original=p.w.fetch;
    p.w.fetch=async(url,opts)=>{
      if(!url.includes('user_progress?user_id'))return original(url,opts);
      const offset=Number(new URL(url).searchParams.get('offset'));
      return {ok:!(fail&&offset),headers:{get:()=>offset+'-'+offset+'/2'},json:async()=>[{
        user_id:'A',item_kind:'note',item_key:'pti:m'+offset,item_value:{v:'memo'},updated_at:'2026-12-20T00:00:00Z'
      }]};
    };
    const result=await p.cloud.syncNow(p.st.createDefaultState());
    assert.equal(result.ok,!fail);
    if(fail)assert.equal(p.writes.length,0);
    else {assert.equal(result.pushedRows,0);assert.equal(Object.keys(result.mergedState.notes).length,2);}
  }
});

test('A4: expired session refresh, transient failure, revoked token and leaderboard offline',async()=>{
  for(const status of [200,401,503]){
    const p=page(new Map(),'A'), original=p.w.fetch;
    p.db.set(p.session,JSON.stringify({user:{id:'A'},expires_at:1,access_token:'old',refresh_token:'fixture'}));
    p.w.fetch=async(url,opts)=>url.includes('grant_type=refresh_token')?
      {ok:status===200,status,json:async()=>({user:{id:'A'},access_token:'fresh',refresh_token:'fixture',expires_in:3600})}:original(url,opts);
    assert.equal((await p.cloud.syncNow(p.st.createDefaultState())).ok,status===200);
    assert.equal(p.db.has(p.session),status!==401);
    if(status!==200)assert.equal(p.writes.length,0);
    p.w.fetch=async()=>{throw Error('offline');};
    assert.equal((await p.cloud.getLeaderboard()).ok,false);
  }
});

test('leaderboard display name falls back to cleaned Google account name and preserves custom edits',async()=>{
  const p=page(new Map(),'A');
  assert.equal(p.cloud._internals.cleanDisplayName('  MAHASISWA   CONTOH [TI]  '),'MAHASISWA CONTOH');
  assert.equal(p.cloud._internals.cleanDisplayName('X'.repeat(55)).length,40);

  p.db.set(p.session,JSON.stringify({
    user:{id:'A',name:'MAHASISWA CONTOH [TI]'},
    expires_at:Math.floor(Date.now()/1000)+3600,
    access_token:'fixture-token',
    refresh_token:'fixture'
  }));
  const r1=await p.cloud.syncNow(p.st.createDefaultState());
  assert.equal(r1.ok,true);
  assert.equal(r1.mergedState.profile.displayName,'MAHASISWA CONTOH');
  assert.equal(p.writes.at(-1)[1].display_name,'MAHASISWA CONTOH');

  const edited=p.st.createDefaultState();
  edited.profile.displayName='Let Tenova Cook';
  edited.itemUpdatedAt['profile:displayName']=new Date(Date.now()+1000).toISOString();
  const r2=await p.cloud.syncNow(edited);
  assert.equal(r2.ok,true);
  assert.equal(r2.mergedState.profile.displayName,'Let Tenova Cook');
  assert.equal(p.writes.at(-1)[1].display_name,'Let Tenova Cook');
});
