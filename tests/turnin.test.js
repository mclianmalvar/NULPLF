// "Report a found item" notices: students tell the Security Office, only staff post the item.
const {makeEnv}=require('./gas-mock');
const env=makeEnv(),G=env.ctx;let ok=true;const check=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)ok=false};
const post=o=>JSON.parse(G.doPost({postData:{contents:JSON.stringify(o)}}).content);
G.doGet({parameter:{}});const salt='s4lt';Object.assign(env.props,{STAFF_USER:'admin',STAFF_SALT:salt,STAFF_HASH:G.hash_(salt+'OfficePass2026')});
check(!!env.sheets.Turnins,'setup made the Turnins tab');
const base={action:'turnin',item:'Black umbrella',cat:'umbrella',place:'Room 204',date:'2026-11-30',desc:'Foldable',name:'Lia Cruz',studentNo:'2025-200001',contact:'lia@example.edu',consent:true};
check(post({...base,consent:false}).error==='no_consent','a notice needs consent');
check(post({...base,studentNo:'12'}).error==='missing_fields','a notice needs a real student number');
const r=post(base);check(r.ok&&/^TI-[0-9A-F]{8}$/.test(r.tid),'student sent a found-item notice: '+r.tid);
check(env.mail.some(m=>/Found item on the way: Black umbrella/.test(m.subject)),'staff got an email about the notice');
check(post({action:'turnin',...base}).ok,'a second notice works');
const items0=JSON.parse(G.doGet({parameter:{action:'items'}}).content).items.length;
check(items0===0,'a notice does NOT post an item: the board is still empty');
const s1=post({action:'status',tids:[r.tid]});check(s1.turnins[r.tid].status==='pending','student sees the notice as pending');
check(!JSON.stringify(s1).includes('lia@example.edu'),'the status answer has no personal details');
const login=post({action:'login',user:'admin',password:'OfficePass2026'});
const staff=(op,b)=>post({action:'staff',op,token:login.token,...b});
check(post({action:'staff',op:'claims',token:'guess'}).error==='login_expired','only staff can read notices');
const list=staff('claims').turnins;check(list.length===2&&list[0].name==='Lia Cruz'&&list[0].cat==='Umbrella','staff see both notices with the student details');
const p=staff('post',{item:{name:'Black umbrella',cat:'Umbrella',place:'Library',date:'2026-11-30',desc:'Foldable'},tid:r.tid});
check(p.ok&&p.item.tag==='LF-0101','staff posted the item from the notice as LF-0101');
const s2=post({action:'status',tids:[r.tid]});check(s2.turnins[r.tid].status==='posted'&&s2.turnins[r.tid].tag==='LF-0101','student sees "posted" with the tag');
const other=staff('claims').turnins.find(t=>t.tid!==r.tid);
check(staff('dismiss',{tid:other.tid}).ok&&staff('claims').turnins.find(t=>t.tid===other.tid).status==='dismissed','staff can dismiss a notice');
// 30-day clean-up
const row=env.sheets.Turnins.data.findIndex(x=>x&&x[0]===r.tid);const col=12; // decidedAt column in TURNIN_COLS
env.sheets.Turnins.data[row][col]=new Date(Date.now()-31*864e5).toISOString();
staff('claims');const t=staff('claims').turnins.find(x=>x.tid===r.tid);
check(t.purged&&!t.name&&!t.studentNo&&!t.contact&&t.tag==='LF-0101','student details deleted 30 days after the notice closed');
for(let i=0;i<5;i++)post({...base,studentNo:'2025-200009',item:'Pen '+i});
check(post({...base,studentNo:'2025-200009'}).error==='too_many','one student can have at most 5 open notices');
console.log(ok?'ALL PASSED':'SOME FAILED');
