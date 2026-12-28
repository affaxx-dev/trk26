import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { webcrypto } from 'node:crypto';
import vm from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const host = 'https://fixture.supabase.co';
const store = () => {
  const map = new Map();
  return {
    getItem: k => map.get(k) ?? null,
    setItem: (k,v) => map.set(k, String(v)),
    removeItem: k => map.delete(k)
  };
};

// Only this in-memory transport is exposed to the scripts. No production config.
function backend() {
  const users = new Map();
  const account = id => {
    if (!users.has(id)) users.set(id,{profiles:[],user_progress:[],quiz_attempts:[]});
    return users.get(id);
  };
  const reply = value => ({ok:true,json:async()=>structuredClone(value)});
  async function fetch(url,{headers,method='GET',body}) {
    const target = new URL(url);
    assert.equal(target.origin,host);
    const data = body && JSON.parse(body);
    if (target.pathname === '/auth/v1/token') {
      const id = data.auth_code;
      assert.ok(['A','B'].includes(id) && data.code_verifier.length>=32);
      return reply({user:{id},access_token:'test-'+id,expires_in:3600});
    }
    const id = headers.Authorization?.match(/^Bearer test-([AB])$/)?.[1];
    assert.ok(id);
    if (target.pathname === '/auth/v1/logout') return reply({});
    const table = target.pathname.split('/').pop();
    if (table === 'class_leaderboard') {
      return reply([...users.values()].flatMap(u=>u.profiles).filter(p=>p.leaderboard_opt_in)
        .map(({display_name,xp_total,xp_weekly})=>({display_name,xp_total,xp_weekly})));
    }
    const db = account(id);
    assert.ok(Object.hasOwn(db,table));
    if (method==='GET') {
      assert.equal(target.searchParams.get('user_id'),'eq.'+id);
      return reply(db[table]);
    }
    assert.equal(method,'POST');
    const rows = [].concat(data);
    assert.ok(rows.every(r=>r.user_id===id));
    if (table==='profiles') db.profiles=rows;
    if (table==='quiz_attempts') db.quiz_attempts.unshift(...rows);
    if (table==='user_progress') {
      assert.ok(rows.length<=100);
      for (const row of rows) {
        const pos=db.user_progress.findIndex(x=>x.item_kind===row.item_kind && x.item_key===row.item_key);
        if(pos<0) db.user_progress.push(row);
        else db.user_progress[pos]=row;
      }
    }
    return reply({});
  }
  return {account,fetch};
}

function page(server=backend(), localStorage=store(), sessionStorage=store(), browser={}) {
  const root = {querySelectorAll:()=>[]}, overlay = {innerHTML:'', querySelector:()=>null, appendChild(){}, insertAdjacentHTML(_,html){this.innerHTML+=html;}}, listeners={}, downloads=[];
  let prints=0;
  const document = {
    documentElement:{setAttribute(){}},querySelector:()=>null,querySelectorAll:()=>[],
    addEventListener(k,fn){listeners[k]=fn;},removeEventListener(){},
    getElementById:id=>id==='appRoot'?root:(id==='portalOverlayRoot'?overlay:null),
    body:{appendChild(){},removeChild(){},classList:{add(){},remove(){},toggle(){}}},
    createElement:()=>({click(){downloads.push(this.download);},classList:{add(){},remove(){}},remove(){}})
  };
  const location={origin:'http://localhost',pathname:'/belajar/',hostname:'localhost',
    protocol:'http:',hash:'#login',search:'',assign:url=>{location.destination=new URL(url)}};
  const window = {
    document, location, print(){prints++;}, scrollTo(){}, addEventListener:(k,fn)=>{listeners[k]=fn},
    PORTAL_CLOUD_CONFIG:{supabaseUrl:host,supabaseAnonKey:'fixture',autoSyncOnLogin:false},
    fetch:server.fetch
  };
  const ctx=vm.createContext({window,document,location,localStorage,sessionStorage,
    crypto:webcrypto, TextEncoder, URLSearchParams,Blob,btoa,history:{replaceState(){location.search=''}},
    URL:class extends URL {
      static createObjectURL(blob){downloads.push(blob);return 'blob:fixture';}
      static revokeObjectURL(){}
    },
    FileReader:class {readAsText(file){this.result=file.text;this.onload();}},
    setTimeout(fn){fn();}, clearTimeout(){},
    navigator:{onLine:false,...browser}, console});
  for (const [,file] of read('index.html').matchAll(/<script src="([^"]+)"/g)) {
    if (file!=='assets/cloud-config.js') vm.runInContext(read(file),ctx,{filename:file});
  }
  const navigate=hash=>{
    location.hash=hash;
    listeners.hashchange();
    return root.innerHTML;
  };
  return {w:window,cloud:window.PortalCloud,st:window.PortalStorage, downloads, prints:()=>prints,
    click(action){
      const target={closest:sel=>sel==='[data-action]'?target:null,
        getAttribute:key=>key==='data-action'?action:null};
      listeners.click({target});
    },
    actions:window.PortalActions,location,navigate, listeners};
}

async function login(server,device,id) {
  const p=page(server,device);
  assert.ok((await p.cloud.signInWithGoogle()).redirecting);
  assert.equal(p.location.destination.searchParams.get('code_challenge_method'),'s256');
  p.location.search='?code='+id;
  const result=await p.cloud.handleAuthCallback();
  assert.ok(result.ok,result.error);
  const bound=page(server,device);
  assert.equal(bound.cloud.getStatus().user.id,id);
  return bound;
}

test('render every module, validate quiz keys and grade all nine exam banks',()=>{
  const p=page();
  const {courses,modules}=p.w.PORTAL_DATA;
  let study=0,blueprints=0,count=0,cards=0,essays=0;
  assert.equal(courses.length,9);
  for(const {id} of courses) {
    let expected=0,correct=0;
    for(const m of modules[id]) {
      const html=p.navigate('#course/'+id+'/'+m.id);
      assert.ok(html.includes('data-course-id="'+id+'"'), id+'/'+m.id);
      if(m.id==='home'||m.id.startsWith('lab-')) continue;
      assert.ok(html.includes('moduleNoteTextarea'));
      if(m.isBlueprint||m.id.startsWith('kisi-')) blueprints++;
      else study++;
      cards+=(m.flashcards||[]).length;
      essays+=(m.essays||[]).length;
      for(const q of m.quiz||[]) {
        assert.equal(q.opts.filter(o=>o[0]===q.ans).length,1,id+'/'+m.id);
        expected++;
        if(q.ans==='A')correct++;
      }
    }
    count+=expected;
    p.navigate('#exam/'+id);
    p.actions.startExam(id,'all');
    for(let i=0;i<expected;i++)p.actions.pickExamOpt(i,'A');
    p.actions.submitExam();
    const score=p.st.loadState().bestExam[id];
    assert.equal(score.total,expected);
    assert.equal(score.correct,correct);
    assert.equal(score.score,Math.round(100*correct/expected));
  }
  assert.deepEqual([study,blueprints,count,cards,essays],[80,1,343,333,90]);
  assert.equal(p.st.loadState().examHistory.length,9);
});

test('two simulated accounts on shared and separate devices, logout, leaderboard and deletion',async()=>{
  const server=backend(), shared=store(), other=store();
  const key='pti:m01';
  const a=await login(server,shared,'A');
  a.actions.onNoteInput('pti','m01','note A');
  a.actions.toggleDone('pti','m01');
  a.actions.toggleReviewFlag('pti','m01');
  a.actions.rateFlashcard('pti','m01',0,'known');
  const state=a.st.loadState();
  Object.assign(state.profile,{displayName:'Alice',leaderboardOptIn:true,optInPending:true});
  const first=await a.cloud.syncNow(state);
  assert.ok(first.ok,first.error);
  assert.equal(first.pushedRows,4);
  assert.ok((await a.cloud.signOut()).ok);
  const b=await login(server,shared,'B');
  assert.equal(b.st.loadState().notes[key],undefined);
  b.actions.onNoteInput('pti','m01','note B');
  const second=await b.cloud.syncNow(b.st.loadState());
  assert.ok(second.ok,second.error);
  assert.equal(second.pushedRows,1);
  assert.equal(second.mergedState.profile.xpTotal,0);
  const board=await b.cloud.getLeaderboard('weekly');
  assert.equal(board.rows.length,1);
  assert.equal(board.rows[0].display_name,'Alice');
  assert.ok((await b.cloud.signOut()).ok);
  const a2=await login(server,other,'A');
  const restored=await a2.cloud.syncNow(a2.st.loadState());
  assert.ok(restored.ok,restored.error);
  const back=restored.mergedState;
  assert.equal(back.notes[key],'note A');
  assert.equal(back.profile.xpTotal,20);
  assert.ok(back.done[key] && back.reviewFlags[key]);
  assert.equal(back.flashcards[key+':0'],'known');
  delete back.notes[key];
  back.itemUpdatedAt['note:'+key]=new Date(Date.now()+1000).toISOString();
  assert.ok((await a2.cloud.syncNow(back)).ok);
  const a3=await login(server,shared,'A');
  const synced=await a3.cloud.syncNow(a3.st.loadState());
  assert.ok(synced.ok,synced.error);
  assert.equal(synced.mergedState.notes[key],undefined);
  assert.equal(server.account('B').user_progress[0].item_value.v,'note B');
});

test('profile reset does not remove guest progress or the remote copy',async()=>{
  const server=backend(), local=store();
  const guest=page(server,local);
  guest.actions.onNoteInput('pti','m01','guest');
  const user=await login(server,local,'A');
  user.actions.onNoteInput('pti','m01','saved');
  assert.ok((await user.cloud.syncNow(user.st.loadState())).ok);
  user.actions.confirmResetAll();
  assert.equal(user.st.loadState().notes['pti:m01'],undefined);
  assert.equal(server.account('A').user_progress[0].item_value.v,'saved');
  await user.cloud.signOut();
  assert.equal(page(server,local).st.loadState().notes['pti:m01'],'guest');
});

test('sync retries preserve one attempt with an unchanged ISO timestamp', async()=>{
  const server=backend(), user=await login(server,store(),'A');
  user.navigate('#exam/pti');
  user.actions.startExam('pti',10);
  user.actions.submitExam();
  const state=user.st.loadState();
  for(let i=0;i<3;i++)assert.ok((await user.cloud.syncNow(state)).ok);
  assert.equal(server.account('A').quiz_attempts.length,1);
});

test('auth callback refuses missing verifier, malformed and expired state', async()=>{
  const session=store(), p=page(backend(),store(),session);
  for(const item of [null,{verifier:'short'},{verifier:'x'.repeat(40),createdAt:1},
    {verifier:'x'.repeat(40),state:'expected',createdAt:Date.now()}]) {
    session.setItem('portal_ti1a_pkce_v1',JSON.stringify(item));
    p.location.search='?code=A&state=other';
    assert.equal((await p.cloud.handleAuthCallback()).ok,false);
    assert.equal(p.cloud.getStatus().signedIn,false);
  }
});

test('simulated network interruption and retry of 201 progress rows', async()=>{
  const server=backend(), original=server.fetch;
  let writes=0;
  server.fetch=async(url,options)=>{
    if(url.includes('/user_progress') && options.method==='POST' && ++writes===2)
      throw Error('offline');
    return original(url,options);
  };
  const p=await login(server,store(),'A');
  const data=p.st.createDefaultState();
  for(let i=0;i<201;i++)data.flashcards['pti:m01:'+i]='known';
  assert.ok(p.st.saveState(data));
  assert.equal((await p.cloud.syncNow(data)).ok,false);
  assert.equal(server.account('A').user_progress.length,100);
  assert.equal(Object.keys(p.st.loadState().flashcards).length,201);
  assert.ok((await p.cloud.syncNow(p.st.loadState())).ok);
  assert.equal(server.account('A').user_progress.length,201);
});

test('print dispatch and backup download, reset and JSON restore through application actions',async()=>{
  const p=page();
  p.navigate('#course/pti/m01');
  p.click('print');
  assert.equal(p.prints(),1);
  p.actions.onNoteInput('pti','m01','synthetic backup');
  p.actions.toggleDone('pti','m01');
  p.click('export-backup');
  const [blob,name]=p.downloads;
  assert.match(name,/^portal-ti-backup-.*\.json$/);
  const text=await blob.text();
  assert.ok(!text.includes('access_token'));
  p.actions.confirmResetAll();
  assert.equal(p.st.loadState().notes['pti:m01'],undefined);
  p.actions.handleImportFile({text,size:blob.size});
  p.actions.applyImport('replace');
  assert.equal(p.st.loadState().notes['pti:m01'],'synthetic backup');
  assert.ok(p.st.loadState().done['pti:m01']);
});

test('equivalent UTC offsets must not duplicate a quiz attempt',async ()=>{
  const server=backend(), user=await login(server,store(),'A');
  user.navigate('#exam/pti');
  user.actions.startExam('pti',10);
  user.actions.submitExam();
  const data=user.st.loadState();
  assert.ok((await user.cloud.syncNow(data)).ok);
  const rows=server.account('A').quiz_attempts;
  rows[0].taken_at=rows[0].taken_at.replace('Z','+00:00');
  assert.ok((await user.cloud.syncNow(data)).ok);
  assert.equal(rows.length,1);
  const utc=Date.parse(rows[0].taken_at);
  rows[0].taken_at=new Date(utc+7*3600000).toISOString().replace('Z','+07:00');
  assert.ok((await user.cloud.syncNow(data)).ok);
  assert.equal(rows.length,1);
  data.examHistory.push({...data.examHistory[0],takenAt:new Date(utc+1).toISOString()});
  assert.ok((await user.cloud.syncNow(data)).ok);
  assert.equal(rows.length,2);
});

test('a single completion should not award XP twice after toggling',async()=>{
  const server=backend(), device=store();
  const p=await login(server,device,'A');
  p.navigate('#course/pti/m01');
  p.actions.answerModQuiz(0,'B','B');
  p.actions.resetModQuiz();
  p.actions.answerModQuiz(0,'B','B');
  assert.equal(p.st.loadState().profile.xpTotal,0);
  for(let i=0;i<3;i++)p.actions.toggleDone('pti','m01');
  const data=p.st.loadState();
  assert.equal(Object.keys(data.done).length,1);
  assert.equal(data.profile.xpTotal,20);
  assert.equal(data.profile.xpWeekly,20);
  p.actions.toggleDone('pti','m01');
  const undone=p.st.loadState();
  const backup=JSON.stringify(p.st.exportBackupPayload(undone,null));
  assert.ok((await p.cloud.syncNow(undone)).ok);
  const reloaded=page(server,device);
  reloaded.actions.toggleDone('pti','m01');
  assert.equal(reloaded.st.loadState().profile.xpTotal,20);
  reloaded.actions.handleImportFile({text:backup,size:Buffer.byteLength(backup)});
  reloaded.actions.applyImport('replace');
  assert.equal(reloaded.st.loadState().done['pti:m01'],undefined);
  reloaded.actions.toggleDone('pti','m01');
  assert.equal(reloaded.st.loadState().profile.xpTotal,20);
  const other=await login(server,store(),'A');
  await other.actions.cloudSyncNow();
  other.actions.toggleDone('pti','m01');
  assert.equal(other.st.loadState().profile.xpTotal,20);
  other.actions.toggleDone('pti','m02');
  assert.equal(other.st.loadState().profile.xpTotal,40);
  other.navigate('#exam/pti');
  other.actions.startExam('pti','all');
  for(let i=0;i<41;i++)other.actions.pickExamOpt(i,'A');
  other.actions.submitExam();
  const after=other.st.loadState();
  assert.ok(after.bestExam.pti.score>0);
  assert.equal(after.profile.xpTotal,40+2*after.bestExam.pti.score);
});

test('hub progress filter persists across reloads',async()=>{
  const server=backend(), device=store();
  const p=await login(server,device,'A');
  for(const id of ['todo','doing','done','review','all']) {
    p.actions.setHubFilter(id);
    const reload=page(server,device);
    assert.equal(reload.st.loadState().hubFilter,id);
    assert.equal(reload.w.PortalEngine.getState().hubFilter,id);
    server.account('A').profiles=[{updated_at:new Date(Date.now()+10000).toISOString()}];
    assert.equal((await reload.cloud.syncNow(reload.st.loadState())).mergedState.hubFilter,id);
  }
  assert.equal(p.st.sanitizeState({hubFilter:'invalid'}).hubFilter,'all');
});

test('release notes stay in sync with the bundle and are available offline',()=>{
  const p=page();
  const {portal,releases}=p.w.PORTAL_DATA;
  assert.equal(releases[0].version,portal.version);
  assert.equal(new Set(releases.map(entry=>entry.version)).size,releases.length);
  assert.ok(read('scripts/build-release.mjs').includes("const VERSION = '"+portal.version+"'"));
  assert.ok(read('sw.js').includes('portal-ti1a-v'+portal.version+'-'));
  for (const entry of releases) {
    assert.ok(Number.isFinite(Date.parse(entry.date)));
    assert.ok(['added','changed','fixed'].some(key=>entry[key]?.length));
  }
  assert.match(p.navigate('#course/pti/m01'),/data-action="open-release"/);
  p.click('open-release');
  const html=p.w.document.getElementById('portalOverlayRoot').innerHTML;
  for(const label of ['Baru','Peningkatan','Perbaikan','Riwayat perubahan lengkap','Mengerti']) assert.ok(html.includes(label));
  assert.ok(html.includes('v3.3.0'));
  assert.doesNotMatch(html,/Tenova Satria|Indah Rahayu/);
});

test('current release is identified before login, on the hub, in the footer and in About',()=>{
  const p=page(), version=p.w.PORTAL_DATA.portal.version;
  for(const view of ['#login','#hub']) {
    if(view==='#hub') p.actions.welcomeContinueGuest();
    const html=p.navigate(view);
    assert.ok(html.includes('class="portal-version" data-action="open-release"'));
    assert.ok(html.includes('>v'+version+'</button>'));
  }
  assert.ok(p.navigate('#course/pti/m01').includes('Yang baru · v'+version));
  p.actions.openAboutModal();
  const overlay=p.w.document.getElementById('portalOverlayRoot');
  assert.ok(overlay.innerHTML.includes('Versi aktif · v'+version));
  assert.ok(overlay.innerHTML.includes(p.w.PORTAL_DATA.releases[0].title));
});

test('show the update once on returning to the hub, never in an exam or on first visit',()=>{
  const local=store(), key='portal_ti1a_last_release';
  const first=page(backend(),local);
  first.actions.welcomeContinueGuest();
  const current=first.w.PORTAL_DATA.portal.version;
  assert.equal(local.getItem(key),current);
  assert.doesNotMatch(first.w.document.getElementById('portalOverlayRoot').innerHTML,/releaseDialog/);
  local.setItem(key,'3.3.7');
  const returning=page(backend(),local);
  const doc=returning.w.document, overlay=doc.getElementById('portalOverlayRoot');
  const byId=doc.getElementById;
  let shown=0,dialog=null;
  doc.getElementById=id=>id==='releaseDialog'?dialog:byId(id);
  overlay.insertAdjacentHTML=(_,html)=>{
    if(!html.includes('id="releaseDialog"')) return;
    assert.match(html,/Diperbarui dari 3.3.7 ke/);
    dialog={showModal(){shown++},addEventListener(){},remove(){dialog=null}};
  };
  returning.navigate('#exam/pti');
  returning.navigate('#course/pti/m01');
  assert.equal(shown,0);
  assert.equal(local.getItem(key),'3.3.7');
  returning.navigate('#hub');
  assert.equal(shown,1);
  assert.equal(local.getItem(key),current);
  returning.click('close-release');
  returning.navigate('#hub');
  assert.equal(shown,1);
  const reload=page(backend(),local);
  reload.navigate('#hub');
  assert.doesNotMatch(reload.w.document.getElementById('portalOverlayRoot').innerHTML,/releaseDialog/);
});

test('mobile module sidebar has a readable close button',()=>{
  const p=page();
  assert.match(p.navigate('#course/pti/m01'),/data-action="close-sidebar">&times; Tutup<\/button>/);
});

test('offline status waits for control and retries a failed installation on reconnect',async()=>{
  let attempts=0;
  const installing=new EventTarget();
  const serviceWorker=Object.assign(new EventTarget(),{
    async register(url,options){
      assert.equal(url,'./sw.js');
      assert.equal(options.updateViaCache,'none');
      if (++attempts===1) throw Error('offline');
      return {installing};
    }
  });
  const p=page(undefined,undefined,undefined,{serviceWorker});
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(p.navigate('#login'),/Belum siap offline/);
  p.listeners.online();
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(p.navigate('#login'),/Menyiapkan akses offline/);
  installing.state='redundant';
  installing.dispatchEvent(new Event('statechange'));
  assert.match(p.navigate('#login'),/Belum siap offline/);
  p.listeners.online();
  await new Promise(resolve=>setImmediate(resolve));
  serviceWorker.controller={};
  serviceWorker.dispatchEvent(new Event('controllerchange'));
  assert.match(p.navigate('#login'),/Siap offline tanpa wajib akun/);
  p.listeners.online();
  assert.equal(attempts,3);
});

test('A2: offline exam reload, grade once, restore submitted result and backup',async()=>{
  const local=store(), first=page(backend(),local);
  first.navigate('#exam/pti');
  first.actions.startExam('pti',10);
  first.actions.pickExamOpt(0,'A');
  first.actions.pickExamOpt(99,'Z');
  const before=first.st.loadState().examDrafts.pti;
  assert.equal(before.choices[0],'A');
  const resumed=page(backend(),local);
  assert.match(resumed.navigate('#exam/pti'),/1 \/ 10 terjawab/);
  assert.deepEqual([...resumed.st.loadState().examDrafts.pti.order],[...before.order]);
  resumed.click('export-backup');
  const blob=resumed.downloads[0], copy=page();
  copy.actions.handleImportFile({text:await blob.text(),size:blob.size});
  copy.actions.applyImport('replace');
  assert.match(copy.navigate('#exam/pti'),/1 \/ 10 terjawab/);
  resumed.actions.submitExam();
  resumed.actions.submitExam();
  const result=page(backend(),local);
  assert.match(result.navigate('#exam/pti'),/Hasil Simulasi Ujian/);
  result.actions.submitExam();
  assert.equal(result.st.loadState().examHistory.length,1);
  assert.equal(result.st.loadState().examHistory[0].correct,Number(JSON.parse(before.order[0])[4]==='A'));
});

test('A2: guest and signed-in drafts are local, segregated and survive reconnection',async()=>{
  const shared=store(), server=backend(), guest=page(server,shared);
  guest.navigate('#exam/pti');
  guest.actions.startExam('pti',10);
  guest.actions.pickExamOpt(2,'B');
  const a=await login(server,shared,'A');
  assert.equal(a.st.loadState().examDrafts.pti,undefined);
  a.navigate('#exam/pti');
  a.actions.startExam('pti',20);
  a.actions.pickExamOpt(0,'A');
  await a.actions.cloudSyncNow();
  assert.equal(a.st.loadState().examDrafts.pti.choices.length,20);
  assert.ok(!JSON.stringify(server.account('A')).includes('examDrafts'));
  await a.cloud.signOut();
  const b=await login(server,shared,'B');
  assert.equal(b.st.loadState().examDrafts.pti,undefined);
  await b.cloud.signOut();
  assert.equal(page(server,shared).st.loadState().examDrafts.pti.choices[2],'B');
});

test('A2: refresh restores last module, note and filter, stale tab cannot submit twice',()=>{
  const local=store(), a=page(backend(),local);
  a.navigate('#course/pti/m02');
  a.actions.onNoteInput('pti','m02','memo');
  a.actions.setHubFilter('review');
  const b=page(backend(),local);
  assert.match(b.navigate('#course/pti'),/memo/);
  assert.equal(b.st.loadState().hubFilter,'review');
  b.navigate('#exam/pti');
  b.actions.startExam('pti',10);
  const stale=page(backend(),local);
  stale.navigate('#exam/pti');
  b.actions.submitExam();
  stale.actions.submitExam();
  assert.equal(stale.st.loadState().examHistory.length,1);
  assert.equal(stale.w.PortalEngine.getState().examHistory.length,0);
});

test('A1: two offline devices merge distinct awards, notes and replay without duplication',async()=>{
  const server=backend(), a=await login(server,store(),'A'), b=await login(server,store(),'A');
  a.actions.toggleDone('pti','m01');
  b.actions.toggleDone('pti','m02');
  a.actions.onNoteInput('pti','m01','first');
  b.actions.onNoteInput('pti','m01','second');
  await a.actions.cloudSyncNow();
  await b.actions.cloudSyncNow();
  await b.actions.cloudSyncNow();
  const s=b.st.loadState();
  assert.equal(s.profile.xpTotal,40);
  assert.equal(s.profile.xpWeekly,40);
  assert.deepEqual([s.notes['pti:m01'],...s.noteVersions['pti:m01']].sort(),['first','second']);
});

test('A4: offline sync retries once on reconnect without losing a new local note',async()=>{
  const server=backend();
  const fetch=server.fetch;
  // Interrupt the synthetic transport after the initial login.
  let online=true;
  server.fetch=(...args)=>{if(!online)throw Error('offline'); return fetch(...args);};
  const device=store();
  const a=await login(server,device,'A');
  online=false;
  a.actions.onNoteInput('pti','m01','offline');
  await a.actions.cloudSyncNow();
  assert.equal(server.account('A').user_progress.length,0);
  a.actions.onNoteInput('pti','m01','latest');
  online=true;
  await a.listeners.online();
  assert.equal(server.account('A').user_progress[0].item_value.v,'latest');
  assert.equal(a.listeners.online(),undefined);
});

test('Cloudflare root privacy resolves the theme and icon under the portal directory',()=>{
  // Evaluate only the template helper. The build entry point writes release directories.
  const script=read('scripts/build-release.mjs');
  const helper=script.slice(script.indexOf('function buildRootPrivacyHtml('),script.indexOf('function buildBundleHtml('));
  const render=vm.runInNewContext(helper+'\nbuildRootPrivacyHtml',{
    fs:{readFileSync:read},path:{join:(_,name)=>name},PORTAL_DIR:'.'
  });
  const html=render({csp:"default-src 'self'",appSubpath:'belajar'});
  for(const file of ['assets/theme-init.js','assets/icon.svg']){
    assert.ok(html.includes('"belajar/'+file+'"'));
    assert.ok(read(file).length);
  }
  assert.doesNotMatch(html,/(src|href)="assets\//);
});

function worker(missing, {source=read('sw.js'), invalid, failWrite, maxStreams=Infinity, upgrading=false}={}) {
  const events={}, origin='http://localhost', base=origin+'/belajar/';
  const pathOf=x=>new URL(x.url||x,base).pathname;
  const items=new Map(), removed=[];
  let ready=false, claimed=false, unread=0, opened;
  const self={location:{origin},registration:{scope:base,active:upgrading},addEventListener:(name,f)=>events[name]=f,
    skipWaiting(){ready=true;},clients:{claim(){claimed=true;}}};
  const caches={
    open: async key=>{
      opened=key;
      return {put:async(k,v)=>{
        unread--;
        if(pathOf(k)===failWrite)throw Error('quota');
        items.set(pathOf(k),v);
      }};
    },
    match:async k=>items.get(pathOf(k)),keys:async()=>['portal-ti1a-v3.2.0','other'],
    delete:async key=>{
      removed.push(key);
      if(key===opened) items.clear();
    }
  };
  let offline=false;
  const fetch=async request=>{
    const key=pathOf(request);
    if(offline||key===missing)throw Error('offline');
    if(++unread>maxStreams)throw Error('too many unread response bodies');
    if(key==='/belajar/data/pti.js' && invalid)return invalid;
    const path=key.slice('/belajar/'.length)||'index.html';
    return {type:'basic',ok:true,body:read(path)};
  };
  class Request {constructor(path){this.url=new URL(path,base).href;}}
  vm.runInNewContext(source,{self,caches,fetch,Request,URL,Response});
  return {
    items, removed,
    cacheName:()=>opened,
    active:()=>ready || claimed,
    online:()=>{offline=false;},
    async setup(phases=['install','activate']){
      for(const event of phases){
        let pending;
        events[event]({waitUntil:p=>pending=p});
        await pending;
      }
      offline=true;
    },
    async get(url,method='GET',auth=false,mode='same-origin'){
      let pending;
      const request={url:new URL(url,base).href,method,mode,headers:{has:()=>auth}};
      events.fetch({request,respondWith:p=>pending=p,waitUntil(){}});
      return pending;
    }
  };
}

test('offline cache, version cleanup, external requests and authentication bypass',async()=>{
  const sw=worker();
  await sw.setup();
  assert.equal(sw.items.size,36);
  assert.deepEqual(sw.removed,['portal-ti1a-v3.2.0']);
  assert.equal((await sw.get('privacy','GET',false,'navigate')).body,read('privacy.html'));
  for(const key of sw.items.keys())assert.equal((await sw.get(key)).body,sw.items.get(key).body);
  for(const url of ['?code=test','?error=test','https://fixture.supabase.co/rest/v1/profiles'])
    assert.equal(await sw.get(url),undefined);
  assert.equal(await sw.get('index.html','GET',true),undefined);
  assert.equal(await sw.get('index.html','POST'),undefined);
});

test('precache consumes no-store bodies before exhausting connection slots',async()=>{
  const sw=worker(null,{maxStreams:4});
  await sw.setup();
  assert.equal(sw.active(),true);
  assert.equal(sw.items.size,36);
});

test('incomplete cache must not return HTML for a missing JavaScript module',async ()=>{
  const failed=worker('/belajar/data/pti.js');
  await assert.rejects(failed.setup(),/offline/);
  assert.equal(failed.active(),false);
  assert.deepEqual(failed.removed,[failed.cacheName()]);
  assert.equal(failed.items.size,0);

  // A once-complete cache can also lose an entry after activation.
  const sw=worker();
  await sw.setup();
  sw.items.delete('/belajar/data/pti.js');
  assert.equal(sw.items.size,35);
  const response=await sw.get('data/pti.js');
  assert.equal(response.status,503);
  assert.match(response.headers.get('content-type'),/^text\/plain/);
  const html=response?.body===read('index.html');
  assert.equal(html,false);
  assert.notEqual(await response.text(),read('index.html'));
  assert.equal((await sw.get('data/pti.js','GET',false,'navigate')).status,503);
  assert.equal((await sw.get('?offline','GET',false,'navigate')).body,read('index.html'));
  for(const invalid of [{ok:false,type:'basic',status:404},
    {ok:true,type:'basic',headers:new Headers({'content-type':'text/html'})}]) {
    const candidate=worker(null,{invalid});
    await assert.rejects(candidate.setup(),/Precache gagal/);
    assert.equal(candidate.active(),false);
    assert.deepEqual(candidate.removed,[candidate.cacheName()]);
    assert.equal(candidate.items.size,0);
  }
  const full=worker(null,{failWrite:'/belajar/data/pti.js'});
  await assert.rejects(full.setup(),/quota/);
  assert.equal(full.active(),false);
  assert.equal(full.removed.includes('portal-ti1a-v3.2.0'),false);
});

test('A3: update waits for old clients, serves a consistent snapshot and repairs missing files online',async()=>{
  const sw=worker(null,{upgrading:true});
  await sw.setup(['install']);
  assert.equal(sw.active(),false);
  assert.deepEqual(sw.removed,[]);
  await sw.setup(['activate']);
  assert.equal(sw.active(),true);
  assert.deepEqual(sw.removed,['portal-ti1a-v3.2.0']);
  assert.equal(await sw.get('private.json'),undefined);
  sw.items.set('/belajar/data/pti.js',{ok:true,type:'basic',body:'cached'});
  sw.online();
  assert.equal((await sw.get('data/pti.js')).body,'cached');
  sw.items.delete('/belajar/data/pti.js');
  assert.equal((await sw.get('data/pti.js')).body,read('data/pti.js'));
});

test('A3: offline hash routes share the shell without caching authentication callbacks',async()=>{
  const sw=worker();
  await sw.setup();
  for(const path of ['#exam/pti','#course/pti/m01','?source=uas#hub','index.html#exam/pti']){
    const res=await sw.get(path,'GET',false,'navigate');
    assert.equal(res?.body,read('index.html'),path);
  }
  assert.equal(await sw.get('?code=fixture#exam/pti','GET',false,'navigate'),undefined);
});

test('B2: balanced answer keys, factual fixes and safe rejection of legacy exam drafts',()=>{
  const local=store(), p=page(backend(),local);
  const {courses,modules}=p.w.PORTAL_DATA;
  const global={A:0,B:0,C:0,D:0};
  let total=0;
  for(const {id} of courses){
    const dist={A:0,B:0,C:0,D:0};
    let count=0;
    for(const m of modules[id]){
      for(const q of m.quiz||[]){
        count++; total++;
        dist[q.ans]=(dist[q.ans]||0)+1;
        global[q.ans]=(global[q.ans]||0)+1;
        const texts=q.opts.map(o=>o.replace(/^[A-D]\.\s*/,'').trim().toLowerCase());
        assert.equal(new Set(texts).size,4,id+'/'+m.id);
        assert.ok(q.q.trim() && q.exp.trim(),id+'/'+m.id);
        assert.doesNotMatch(q.q,/MenLH\/II\/1996/);
        assert.ok(!q.opts.some(o=>o.includes('/home/ti/tugas/..')),id+'/'+m.id);
      }
    }
    for(const l of ['A','B','C','D']){
      const share=dist[l]/count;
      assert.ok(share>=0.15 && share<=0.35,`${id} key ${l} out of range: ${dist[l]}/${count}`);
    }
  }
  assert.equal(total,343);
  assert.deepEqual(global,{A:86,B:84,C:86,D:87});
  assert.doesNotMatch(read('data/k3.js'),/MenLH\/II\/1996/);
  assert.doesNotMatch(read('assets/labs/lab-k3.js'),/MenLH\/II\/1996/);
  assert.match(read('data/k3.js'),/Kep-48\/MENLH\/11\/1996/);

  // A pre-B2 saved draft using outdated option ordering must alert instead of misgrading.
  const stale=p.st.createDefaultState();
  stale.examDrafts.sbd={
    order:[JSON.stringify(['s01',0,'Old SBD prompt',['A. Old A','B. Old B','C. Old C','D. Old D'],'B'])],
    choices:['B'], submitted:false
  };
  assert.ok(p.st.saveState(stale));
  const reopened=page(backend(),local);
  const html=reopened.navigate('#exam/sbd');
  assert.match(html,/Sesi tersimpan tidak cocok dengan bank soal ini/);
  assert.equal(reopened.st.loadState().examHistory.length,0);
});

test('v3.3.5: source drawer preview button, Drive preview stage, fullscreen toggle, and clean metadata',()=>{
  const local=store(), p=page(backend(),local,store(),{onLine:true});
  const overlay=p.w.document.getElementById('portalOverlayRoot');
  const html=p.navigate('#course/pti/m01');
  const m=html.match(/data-action="open-source-drawer"\s+data-src-key="([^"]+)"/);
  assert.ok(m,'module citation pill should register a source key');
  const srcKey=m[1];

  // Open source drawer from module citation pill -> must include Preview & Download
  p.actions.openSourceDrawer(srcKey);
  assert.match(overlay.innerHTML,/data-action="open-preview"/);
  assert.match(overlay.innerHTML,/uc\?export=download&id=/);

  // Open preview directly from source drawer -> must build loader, iframe, fullscreen, viewer switch
  p.actions.openPreview(srcKey);
  assert.match(overlay.innerHTML,/id="drivePreviewBackdrop"/);
  assert.match(overlay.innerHTML,/id="previewStage"/);
  assert.match(overlay.innerHTML,/id="drivePreviewFrame"/);
  assert.match(overlay.innerHTML,/allowfullscreen/);
  assert.match(overlay.innerHTML,/data-action="toggle-preview-size"/);
  assert.match(overlay.innerHTML,/data-action="switch-preview-viewer"/);
  assert.doesNotMatch(overlay.innerHTML,/loading="lazy"/);

  // About modal has valid mailto recipient and thank-you credits (only in Tentang, not in footer) without NIM
  p.actions.openAboutModal();
  assert.match(overlay.innerHTML,/mailto:akhmadmuwaffaq@gmail\.com\?subject=/);
  assert.match(overlay.innerHTML,/Tenova Satria Panjalu/);
  assert.match(overlay.innerHTML,/Indah Rahayu Novitaliani/);
  assert.doesNotMatch(html,/Tenova Satria Panjalu/);
  assert.doesNotMatch(html,/Indah Rahayu Novitaliani/);
  assert.doesNotMatch(html,/4\.33\.26\.0\./);
  assert.doesNotMatch(overlay.innerHTML,/4\.33\.26\.0\./);

  // Build release metadata has viewport-fit=cover and zero duplicated Prodi text (no footer credits on landing)
  const buildScript=read('scripts/build-release.mjs');
  assert.doesNotMatch(buildScript,/D4 TRK Prodi D4 TRK/);
  assert.doesNotMatch(read('manifest.json'),/D4 TRK Prodi D4 TRK|Komputer Prodi D4 TRK/);
  assert.match(buildScript,/viewport-fit=cover/);
  assert.match(buildScript,/apple-mobile-web-app-capable/);
  assert.doesNotMatch(buildScript,/Tenova Satria Panjalu/);
  assert.doesNotMatch(buildScript,/Indah Rahayu Novitaliani/);
});

test('TRK26: practice survives routes and reopening, resets and invalidates changed content',()=>{
  const device=store(), a=page(backend(),device);
  const path='#course/sbd/s09';
  a.navigate(path);
  a.actions.answerModQuiz(0,'C','C');
  assert.match(a.navigate('#course/sbd/s10'),/Belum dijawab/);
  assert.match(a.navigate(path),/Skor sementara: 1 \/ 1 benar/);
  const b=page(backend(),device);
  assert.match(b.navigate(path),/Skor sementara: 1 \/ 1 benar/);
  b.w.PORTAL_DATA.modules.sbd.find(m=>m.id==='s09').quiz[0].q+=' revised';
  assert.match(b.navigate(path),/Belum dijawab/);
  b.actions.resetModQuiz();
  assert.match(page(backend(),device).navigate(path),/Belum dijawab/);
});
test('TRK26: invalid practice input is discarded',()=>{
  const a=page();
  assert.equal(Object.keys(a.st.sanitizeState({modulePractice:{'sbd:s09':{version:'bad',answers:'INVALID'}}}).modulePractice).length,0);
});

test('TRK26 3.4: hub and targeted retry retain correct answers',()=>{
  const p=page(), path='#course/sbd/s09';
  p.actions.welcomeContinueGuest();
  p.navigate(path);
  p.actions.answerModQuiz(0,'D','C');
  p.actions.answerModQuiz(1,'D','D');
  const hub=p.navigate('#hub');
  assert.match(hub,/1 soal keliru/);
  assert.match(hub,/Lanjutkan bacaan/);
  assert.match(p.navigate(path),/Mengapa D keliru/);
  p.actions.retryMistakes();
  assert.match(p.navigate('#hub'),/1 soal keliru/);
  assert.match(p.navigate(path),/Coba lagi ·/);
  assert.match(p.navigate(path),/Skor sementara: 1 \/ 1 benar/);
  p.actions.answerModQuiz(0,'C','C');
  assert.doesNotMatch(p.navigate('#hub'),/1 soal keliru/);
});
test('TRK26 3.4: all study modules have detail and a recall prompt',()=>{
  const p=page();
  let total=0;
  for (const [course,mods] of Object.entries(p.w.PORTAL_DATA.modules)) for (const m of mods) {
    if(!m.quiz?.length) continue;
    total++;
    assert.ok(m.sections.some(s=>s.detail || s.analogy || s.detailParagraphs?.length || s.detailPoints?.length || s.workedExample?.steps?.length || s.pitfalls?.length || s.detailTable || s.detailCode || s.detailCompare?.length),m.id);
    assert.match(p.navigate('#course/'+course+'/'+m.id),/study-prompt/);
  }
  assert.equal(total,80);
});

test('TRK26: worked examples and actionable feedback in every course module',()=>{
  const p=page();
  let questions=0, detailed=0, longest=0, eligible=0;
  for (const [course,modules] of Object.entries(p.w.PORTAL_DATA.modules)) for(const m of modules){
    if(!m.quiz?.length)continue;
    assert.ok(m.sections.some(s=>s.workedExample?.steps?.filter(x=>(typeof x==='string'?x:x.body||x.text||x.code||'').trim()).length>=3),m.id);
    assert.ok(m.quiz.some(q=>q.why),m.id);
    const html=p.navigate('#course/'+course+'/'+m.id);
    assert.equal((html.match(/data-reason="/g)||[]).length,m.quiz.length*3,m.id);
    for (const q of m.quiz) {
      questions++;
      const opts=q.opts.map(o=>o.slice(3).trim().toLowerCase());
      assert.equal(new Set(opts).size,4,q.q);
      const lens=opts.map(o=>Array.from(o).length);
      const max=Math.max(...lens);
      if(lens.filter(n=>n===max).length===1){
        eligible++;
        if(lens['ABCD'.indexOf(q.ans)]===max)longest++;
      }
      assert.ok(q.exp.trim());
      if(!q.why)continue;
      detailed++;
      assert.equal(q.why.length,4);
      assert.equal(new Set(q.why).size,4);
      q.why.forEach((why,j)=>assert.equal(Boolean(why.trim()),q.ans!=='ABCD'[j],q.q));
    }
  }
  assert.equal(questions,343);
  assert.equal(detailed,343);
  assert.ok(eligible>200 && Math.abs(longest/eligible-.25)<.05);
});

test('TRK26 3.4.1: every question links to a valid section and renders material jump controls',()=>{
  const p=page();
  let linked=0;
  for (const [cid,mods] of Object.entries(p.w.PORTAL_DATA.modules)) {
    for (const m of mods) {
      if (!m.quiz?.length) continue;
      const html=p.navigate('#course/'+cid+'/'+m.id);
      for (const q of m.quiz) {
        assert.ok(Number.isInteger(q.sec) && q.sec>=0 && q.sec<m.sections.length, cid+'/'+m.id);
        assert.ok(html.includes(`data-action="jump-to-section" data-sec-id="sec-${q.sec+1}"`), cid+'/'+m.id);
        linked++;
      }
    }
  }
  assert.equal(linked,343);
});

test('TRK26 3.4.1: exam mistakes feed Ruang Belajar, link to sections, and clear when mastered',()=>{
  const local=store(), p=page(backend(),local);
  p.actions.welcomeContinueGuest();
  p.navigate('#exam/k3');
  p.actions.startExam('k3','all');
  // Deliberately pick wrong options on every question in k3:k01
  const k3Mods=p.w.PORTAL_DATA.modules.k3;
  const k01=k3Mods.find(m=>m.id==='k01');
  // Submit with blank/wrong choices via examDrafts inspection after submit
  p.actions.submitExam();
  const examHtml=p.navigate('#exam/k3');
  assert.match(examHtml,/data-action="jump-to-mod-section"/);
  const hubAfterExam=p.navigate('#hub');
  assert.match(hubAfterExam,/soal keliru · simulasi/);
  assert.ok(Object.keys(p.st.loadState().examMistakes).length>=4);
  // Master k3:k01 in module practice -> clears k3:k01 from examMistakes
  p.navigate('#course/k3/k01');
  k01.quiz.forEach((q,i)=>p.actions.answerModQuiz(i,q.ans,q.ans));
  assert.equal(p.st.loadState().examMistakes['k3:k01'],undefined);
});

test('TRK26 3.4.1: internal-only sources without Drive URL render clear internal reference status',()=>{
  const p=page();
  const overlay=p.w.document.getElementById('portalOverlayRoot');
  for (const path of ['#course/algopro/ap03','#course/desain/dg06']) {
    const html=p.navigate(path);
    assert.match(html,/source-internal-tag">Referensi internal<\/span>/, path);
    const m=html.match(/class="source-chip is-internal"[^>]*data-src-key="([^"]+)"/);
    assert.ok(m, 'internal source chip key in ' + path);
    p.actions.openSourceDrawer(m[1]);
    assert.match(overlay.innerHTML,/badge warn">Referensi internal<\/span>/, path);
    assert.doesNotMatch(overlay.innerHTML,/Buka di Drive/, path);
  }
});

test('TRK26 3.4.1: all 9 lab routes render mount targets and register lazy loaders',()=>{
  const p=page();
  const {courses,modules}=p.w.PORTAL_DATA;
  let labCount=0;
  for (const {id} of courses) {
    const labs=modules[id].filter(m=>m.isLab || m.id==='lab-erd' || /^lab-/.test(m.id||''));
    assert.equal(labs.length,1,'expected 1 lab in '+id);
    const html=p.navigate('#course/'+id+'/'+labs[0].id);
    if (id==='sbd') {
      assert.match(html,/class="erd-lab-mount"/);
    } else {
      const m=html.match(/data-lab-id="([^"]+)"/);
      assert.ok(m,'lab mount missing in '+id);
      assert.ok(p.w.PORTAL_LABS.has(m[1]),'lab not registered: '+m[1]);
    }
    labCount++;
  }
  assert.equal(labCount,9);
  assert.doesNotMatch(read('index.html'),/assets\/erd-lab\.js/);
});

test('TRK26: course shelf precedes the class board and preserves study links',()=>{
  const p=page();
  p.actions.welcomeContinueGuest();
  p.navigate('#course/algopro/ap01');
  const q=p.w.PORTAL_DATA.modules.algopro.find(m=>m.id==='ap01').quiz[0];
  p.actions.answerModQuiz(0,q.ans==='A'?'B':'A',q.ans);
  const hub=p.navigate('#hub');
  assert.match(hub,/class="resume-link" href="#course\/algopro\/ap01"/);
  assert.match(hub,/1 modul<\/span><\/summary>/);
  assert.match(hub,/data-action="review-module" data-hash="#course\/algopro\/ap01"/);
  assert.equal((hub.match(/class="course-heading"/g)||[]).length,9);
  assert.match(hub,/class="course-grid"[\s\S]*class="class-board"\s*>\s*<h2[^>]*>Komunitas kelas<\/h2>\s*<section id="leaderboardCard"/);
});

test('TRK26 Kisi-Kisi UAS: blueprint module renders 10 items, focus filters, and 10-question UAS exam mode',()=>{
  const p=page();
  p.actions.welcomeContinueGuest();
  const hub=p.navigate('#hub');
  assert.match(hub,/class="course-uas-pill"[^>]*data-hash="#course\/algopro\/kisi-uas"/);
  const overview=p.navigate('#course/algopro');
  assert.match(overview,/data-filter="uas"/);
  assert.match(overview,/data-hash="#course\/algopro\/kisi-uas"/);
  p.actions.setCmapFilter('uas');
  const filteredHtml=p.navigate('#course/algopro');
  assert.equal((filteredHtml.match(/class="cmap-node /g)||[]).length,3);
  // Switching to another course without uasFocus safely falls back to showing its modules
  const sbdOverview=p.navigate('#course/sbd');
  assert.ok((sbdOverview.match(/class="cmap-node /g)||[]).length>=10);

  const bp=p.navigate('#course/algopro/kisi-uas');
  assert.equal((bp.match(/class="blueprint-item"/g)||[]).length,10);
  assert.equal((bp.match(/class="essay-box"/g)||[]).length,10);
  assert.match(bp,/Butir 10/);
  assert.match(bp,/PSEUDOCODE/);
  assert.doesNotMatch(bp,/data-action="toggle-done"/);

  const examIntro=p.navigate('#exam/algopro');
  assert.match(examIntro,/data-action="start-exam" data-course-id="algopro" data-count="uas"/);
  p.actions.startExam('algopro','uas');
  const activeExam=p.navigate('#exam/algopro');
  assert.equal((activeExam.match(/data-exam-q="/g)||[]).length,10);
});
