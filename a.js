
// ==== やせるバディ 新しい画面（UI2・2026/12/1） ====
// デザインはChatGPTの実装セット（00_Claude_UI仕様.md・preview）どおり。データと保存はこれまでの仕組みをそのまま使う。
(function(){
const U2={v:null,prev:'home',txt:{d:null,t:null,n:''},res:null,hd:null,wr:'7'};window.U2=U2;
const IC={
home:'<path d="m3 10 9-7 9 7M5 9v11h5v-6h4v6h5V9"/>',
hist:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
scale:'<rect x="3" y="4" width="18" height="16" rx="4"/><path d="M7 9q5-3 10 0l-2 4H9Zm5 4 2-3"/>',
plan:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
cam:'<path d="M5 7h3l2-3h4l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3"/>',
pen:'<path d="m4 16-1 5 5-1L21 7l-4-4ZM14 6l4 4"/>',
gear:'<path d="m10 3-1 3-3 1-3-1-1 4 3 2v2l-2 2 2 4 3-1 2 1 1 2 4-1 1-3 2-1 3 1 1-4-3-2V9l2-2-2-3-3 1-2-1-1-2Z"/><circle cx="12" cy="12" r="3"/>',
back:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>',
meal:'<path d="M3 12h18a8 8 0 0 1-7 8h-4a8 8 0 0 1-7-8Zm3 0a5 5 0 0 1 6-5 4 4 0 0 1 6 5M9 21h6"/>',
check:'<path d="m5 12 4 4L19 6"/>',trash:'<path d="M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
fq:'<path d="M12 3a9 9 0 0 0-8 13l-1 5 5-2a9 9 0 1 0 4-16Z"/><path d="M9 9a3 3 0 1 1 4 3l-1 1m0 3h.01"/>',
dine:'<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18m13-18c-4 2-6 6-6 11h6m0-11v18"/>',
ai:'<rect x="3" y="8" width="18" height="12" rx="5"/><path d="M12 8V5M8 13h.01m8 0h.01M9 16q3 2 6 0"/><circle cx="12" cy="4" r="1"/>',
cmt:'<path d="M4 4h16a1 1 0 0 1 1 1v11H9l-5 4v-4H3V5a1 1 0 0 1 1-1Zm3 5h10m-10 4h7"/>',
trend:'<path d="M4 4v16h16M7 15l4-4 4 2 5-6"/>',
recipe:'<path d="M3 10h18v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Zm2-3h14M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M1 12h2m18 0h2"/>',
video:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3Z"/>',
bell:'<path d="M12 3a5 5 0 0 0-5 5v3c0 2-1 4-2 6h14c-1-2-2-4-2-6V8a5 5 0 0 0-5-5Zm-2 17a2 2 0 0 0 4 0"/>',
calc:'<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8 6h8v3H8Zm0 7h1m6 0h1m-8 4h1m6 0h1"/>'};
const ic=(k,s)=>'<svg class="u2i" width="'+(s||24)+'" height="'+(s||24)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>';
const BUD='<svg width="120" height="76" viewBox="0 0 120 76" aria-hidden="true"><g stroke="#17372D" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path fill="#FFFDF4" d="M14 69v-9c0-13 10-23 25-23h11c12 0 20 8 23 18l-6 14Z"/><circle fill="#FFFDF4" cx="43" cy="28" r="18"/><path fill="none" d="M34 26q2-3 4 0m10 0q2-3 4 0m-13 6q4 5 8 0"/><path fill="#C9E88D" d="M60 69v-8c0-9 7-17 17-17h10c8 0 16 7 16 17v8Z"/><circle fill="#C9E88D" cx="81" cy="36" r="14"/><path fill="none" d="M74 35q2-2 3 0m8 0q2-2 3 0m-10 5q3 3 6 0m16-17 5-4m-9 0 2-5m4 14 6-1"/></g></svg>';
const LOGO='https://everybuddy-gym.com/yaseru-buddy/logo.png';
const prem=()=>PRANK[subPlan().plan]>=PRANK.full;
const fmt=n=>Math.round(+n||0).toLocaleString();const fmt1=n=>(Math.round((+n||0)*10)/10).toLocaleString(undefined,{minimumFractionDigits:1,maximumFractionDigits:1});
const r1x=n=>Math.round((+n||0)*10)/10;
const jd=s=>{const d=new Date(s+'T00:00:00');return d.getFullYear()+'年'+(d.getMonth()+1)+'月'+d.getDate()+'日'};
const jdw=s=>{const d=new Date(s+'T00:00:00');return jd(s)+'（'+'日月火水木金土'[d.getDay()]+'）'};
const addDay=(s,n)=>{const d=new Date(s+'T00:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayTot=dt=>{const t={k:0,p:0,f:0,c:0};meals.filter(m=>m.date===dt).forEach(m=>{t.k+=+m.k||0;t.p+=+m.p||0;t.f+=+m.f||0;t.c+=+m.c||0});return t};
const evt=n=>{try{google.script.run.withFailureHandler(function(){}).evLog(TOKEN,n)}catch(e){}};window.u2evt=evt;
const curType=()=>{const h=new Date().getHours();return h<3?'s':h<10?'b':h<15?'l':h<23?'d':'s'};

// ---- 枠（上の帯・下のタブ・画面の入れ物） ----
function frame(){
 if(document.getElementById('u2v'))return;
 const m=document.querySelector('main');
 const hd=document.createElement('header');hd.id='u2hd';hd.innerHTML='<div id="u2hl"><div class="u2brand"><img src="'+LOGO+'" alt="" width="40" height="40"><b>やせるバディ</b></div></div><div class="u2hr"><button type="button" class="u2ib" aria-label="設定" onclick="show(\'u2set\')">'+ic('gear')+'</button><span id="u2bell"></span></div>';
 m.insertBefore(hd,m.firstChild);
 const v=document.createElement('div');v.id='u2v';m.appendChild(v);
 const nv=document.createElement('nav');nv.id='u2nav';
 nv.innerHTML=[['home','ホーム','home'],['hist','履歴','hist'],['wt','体重','scale'],['plan','プラン','plan']].map(x=>'<button type="button" data-u="'+x[0]+'">'+ic(x[2])+'<span>'+x[1]+'</span></button>').join('');
 nv.querySelectorAll('button').forEach(b=>b.onclick=()=>{const a=document.activeElement;try{a&&a.blur&&a.blur()}catch(e){}show(b.dataset.u==='home'?'home':'u2'+b.dataset.u)});
 document.body.appendChild(nv);
 let tries=0;const mv=setInterval(function(){const b=document.getElementById('bellB'),s=document.getElementById('u2bell');if(b&&s&&b.parentNode!==s){s.appendChild(b)}if(++tries>40||(b&&b.parentNode===s))clearInterval(mv)},250);
}
const OLD=['home','add','sug','goal','trend','tk'];
const VIEWS={};
let oldShow=null;
const TABS=['u2home','u2hist','u2wt','u2plan'],TABNAME={u2home:'',u2hist:'履歴',u2wt:'体重',u2plan:'プラン'};
const mainEl=()=>document.querySelector('main');
// 画面の行き来：ボタンで先へ進むと「来た道」を覚え、左上・端末・ブラウザの「戻る」で開いた元へ戻る（スクロール位置も戻す）
const newShow=function(t){
 if(t==='home')t='u2home';
 {const RD={goal:'u2gset',add:'u2rec',sug:'u2sug',trend:'u2trend'};if(RD[t])t=RD[t]}
 const v=document.getElementById('u2v'),M=mainEl(),back=!!U2.bk;U2.bk=false;const drop=!back&&window.u2ovDrop&&u2ovDrop();U2.sp=U2.sp||{};U2.st=U2.st||[];
 const same=U2.v===t;if(U2.v&&M)U2.sp[U2.v]=M.scrollTop;
 if(!back&&!same){if(TABS.includes(t))U2.st=[];else if(U2.v&&!drop){U2.st.push(U2.v);try{history.pushState({u2:U2.st.length},'')}catch(e){}}}
 const keep=same?(M?M.scrollTop:0):(back?(U2.sp[t]||0):0);
 if(VIEWS[t]){
  OLD.forEach(x=>{const e=document.getElementById(x);if(e)e.hidden=true});
  v.hidden=false;U2.v=t;window.CUR=t==='u2home'?'home':t;
  const tab=({u2home:'home',u2hist:'hist',u2wt:'wt',u2plan:'plan'})[t]||'';
  document.querySelectorAll('#u2nav button').forEach(b=>b.classList.toggle('on',b.dataset.u===tab));
  document.documentElement.classList.toggle('u2sub',!TABS.includes(t));
  const hl=document.getElementById('u2hl');if(hl&&TABS.includes(t))hl.innerHTML=t==='u2home'?'<div class="u2brand"><img src="'+LOGO+'" alt="" width="40" height="40"><b>やせるバディ</b></div>':'<b class="u2htt">'+TABNAME[t]+'</b>';
  v.innerHTML=VIEWS[t]();const b=BIND[t];if(b)b();
  if(M)M.scrollTop=keep;return;
 }
 v.hidden=true;document.documentElement.classList.add('u2sub');U2.v=t;
 document.querySelectorAll('#u2nav button').forEach(b=>b.classList.remove('on'));
 oldShow(t);if(M)M.scrollTop=keep;
 const e=document.getElementById(t);const addBk=()=>{if(e&&!e.hidden&&!document.getElementById('u2bk_'+t)){const b=document.createElement('div');b.id='u2bk_'+t;b.className='u2top u2oldtop';b.innerHTML='<button type="button" class="u2ib" aria-label="戻る">'+ic('back')+'</button><h1>'+({add:'食事・体重の記録',sug:'今日の提案',goal:'目標・カロリーの目安',trend:'推移',tk:'バディAI相談'}[t]||'')+'</h1><span class="u2ib"></span>';b.firstChild.onclick=()=>u2back(U2.prev||'home');e.insertBefore(b,e.firstChild)}};addBk();
 // 古い画面が自分で描き直したとき（提案のシートを閉じたときなど）も「戻る」を付け直す
 if(e&&!e._u2bkObs){e._u2bkObs=new MutationObserver(()=>{if(U2.v===t)addBk()});e._u2bkObs.observe(e,{childList:true})}
};
window.u2back=function(fb){if(U2.st&&U2.st.length){try{history.back();return}catch(e){}}U2.bk=true;show(fb||'home')};
window.addEventListener('popstate',function(){if(!document.documentElement.classList.contains('ui2'))return;if(window.u2ovPop&&u2ovPop())return;if(U2.st&&U2.st.length){const p=U2.st.pop();U2.bk=true;show(p==='u2home'?'home':p)}});
const BIND={};
const top_=(title,back)=>'<div class="u2top">'+(back?'<button type="button" class="u2ib" aria-label="戻る" onclick="u2back(\''+back+'\')">'+ic('back')+'</button>':'<span class="u2ib"></span>')+'<h1>'+title+'</h1><span class="u2ib"></span></div>';

// ---- ホーム ----
// 合意（12/1 ChatGPTと）：今日の数字 → 今週のゴール＋今日の一歩 → 記録ボタン。下に今日の食事（最大3件）・新改の今日の食事・体脂肪率・トレーナーから・遺伝子検査・紹介・ヘルプ
const r1h=n=>Math.round((+n||0)*10)/10;
const md=s=>(+String(s).slice(5,7))+'/'+(+String(s).slice(8,10));
// 今日の一歩（スモールステップ）：段階1 1回記録 → 段階2 3食記録 → 段階3 目安の中（終わった日だけ数える）。週5日で翌週一段上げ・下げない
function stWeek(){const pl=(typeof myPlan==='function')?myPlan():null,c=pl&&pl.current;if(c)return {a:c.start,b:c.due};const t=today(),d=new Date(t+'T00:00:00'),w=(d.getDay()+6)%7,a=addDay(t,-w);return {a:a,b:addDay(a,6)}}
function stGet(){const q=ld('eb_prof',{})||{};return Object.assign({lv:1,wk:null,we:null,done:[],skip:'',cel:'',wcel:'',up:''},q.st||{})}
function stPut(st){const q=ld('eb_prof',{})||{};q.st=st;sv('eb_prof',q)}
function stOk(d,lv){const ms=meals.filter(m=>m.date===d);if(lv===1)return ms.length>0;if(lv===2)return ['b','l','d'].every(t=>ms.some(m=>m.type===t));if(lv===3){const st=stGet();return !!(goal&&goal.k)&&d<today()&&st.done.indexOf(d)>=0&&dayTot(d).k<=goal.k}return false}
function stCount(a,b,lv){let n=0;for(let d=a;d<=b&&d<=today();d=addDay(d,1))if(stOk(d,lv))n++;return n}
function stTick(){const st=stGet(),w=stWeek();let ch=false;
 if(st.wk!==w.a){if(st.wk&&st.we){const n=stCount(st.wk,st.we,st.lv);if(n>=5&&st.lv<3&&!(st.lv===2&&!(goal&&goal.k))){st.lv++;st.up=w.a}}st.wk=w.a;st.we=w.b;ch=true}
 if(st.done.length>40){st.done=st.done.slice(-40);ch=true}
 if(ch)stPut(st);return st}
function stLine(st,w){const td=today(),ms=meals.filter(m=>m.date===td);
 if(st.lv===1){const ok=ms.length>0;return ok?'今日の一歩：記録できました ✓':'今日の一歩：食事を1回記録する'}
 if(st.lv===2){const n=['b','l','d'].filter(t=>ms.some(m=>m.type===t)).length;return '今日の一歩：3食を記録　'+n+'/3'+(n===3?' ✓':'')}
 return '今日の一歩：今日の目安の中で過ごす'}
window.u2stDone=function(d){const st=stGet();if(st.done.indexOf(d)<0)st.done.push(d);
 // 前の週の最終日を翌朝に確かめた場合も、その週に数えて段階を見直す
 if(st.wk&&d<st.wk&&st.lv<3){const pa=addDay(st.wk,-7),pb=addDay(st.wk,-1);if(!st.up||st.up!==st.wk){if(stCount(pa,pb,st.lv)>=5){st.lv++;st.up=st.wk}}}
 stPut(st);show('home')};
window.u2stSkip=function(d){const st=stGet();st.skip=d;stPut(st);show('home')};
function goalBox(st){const pl=(typeof myPlan==='function')?myPlan():null,c=pl&&pl.current;if(!c)return '';
 const w=stWeek(),ar=pl.dir<0?'未満':'超え';
 const ds=Object.keys(wts||{}).filter(d=>d>=c.start&&d<=today()).sort(),lw=ds.length?+wts[ds[ds.length-1]]:null;
 const dist=c.ok?'達成！':(lw==null?'今週の体重を記録しましょう':'あと'+r1h(Math.max(0,pl.dir<0?lw-c.clear:c.clear-lw)).toFixed(1)+' kg');
 const n=st.lv===3?stCount(w.a,addDay(today(),-1),3):stCount(w.a,w.b,st.lv);
 return '<button type="button" class="u2card u2row u2wk" onclick="show(\'u2goalw\')"><span class="u2rt"><b>今週のゴール　'+c.target+' kg'+ar+'（'+dist+'）</b><small>'+stLine(st,w)+'　·　'+(st.lv===3?'昨日までに':'今週')+n+'日達成</small></span>'+ic('next',20)+'</button>'}
function celBox(st,inDone){const pl=(typeof myPlan==='function')?myPlan():null,c=pl&&pl.current,w=stWeek();if(!c)return '';
 const n=st.lv===3?stCount(w.a,addDay(today(),-1),3):stCount(w.a,w.b,st.lv);
 let t='',s='';
 if(c.ok&&st.wcel!==w.a){t='今週のゴール達成！';s='今週のベスト '+c.best+' kg';U2.cel='w'}
 else if(n>=5&&st.cel!==w.a){t='今週の一歩を'+n+'日達成！';s=(st.lv<3&&!(st.lv===2&&!(goal&&goal.k)))?'来週は、次の一歩へ。':'この調子で続けましょう。';U2.cel='s'}
 else if(st.up&&st.up===w.a&&st.upc!==w.a){t='一歩レベルアップ';s='今週の一歩：'+stLine(st,w).replace('今日の一歩：','');U2.cel='u'}
 if(!t)return '';
 /* 12/2 お祝いは1回見せたら見たことにする（次に開いたときは出さない） */try{const s2=stGet();if(U2.cel==='w')s2.wcel=w.a;else if(U2.cel==='s')s2.cel=w.a;else if(U2.cel==='u')s2.upc=w.a;stPut(s2)}catch(e){}
 /* 12/2 ホームでは画面に重ねて約3秒だけ出す（並びに高さを足さない）。保存完了画面では結果の下に添える */
 if(!inDone){const T=t,Sb=s;setTimeout(function(){try{u2celToast(T,Sb)}catch(e){}},300);return ''}
 return '<div class="u2card u2center u2cel"><div class="u2ok">'+ic('check',32)+'</div><h2>'+t+'</h2><p>'+s+'</p></div>'}
window.u2celToast=function(t,s){const o0=document.getElementById('u2celt');if(o0)o0.remove();const o=document.createElement('div');o.id='u2celt';o.className='u2celt';o.setAttribute('role','status');o.setAttribute('aria-live','polite');o.innerHTML='<span class="u2celti">'+ic('check',22)+'</span><span class="u2celtt"><b>'+esc(t)+'</b><small>'+esc(s)+'</small></span>';document.body.appendChild(o);requestAnimationFrame(function(){requestAnimationFrame(function(){o.classList.add('on')})});setTimeout(function(){o.classList.remove('on');setTimeout(function(){o.remove()},400)},3300)};
window.u2celOk=function(){const st=stGet(),w=stWeek();if(U2.cel==='w')st.wcel=w.a;else if(U2.cel==='s')st.cel=w.a;else if(U2.cel==='u')st.upc=w.a;stPut(st);U2.cel=null;show('home')};
VIEWS.u2home=function(){
 U2.prev='home';
 const td=today(),t=dayTot(td),g=goal&&goal.k?goal:null,pl=(typeof planSum==='function'?planSum():{})||{};
 const left=g?Math.round(g.k-t.k-(pl.k||0)):null;
 const nums=g?'<div class="u2two"><div><div class="u2lb">今日食べた</div><div class="u2n30">'+fmt(t.k)+'<small>kcal</small></div></div><div class="u2left">'+(left<0?'<div class="u2lb">今日の目安より</div><div class="u2n30">'+fmt(-left)+'<small>kcal 多い</small></div>':'<div class="u2lb">今日の残り</div><div class="u2n44">'+fmt(left)+'<small>kcal</small></div>')+'</div></div>'
  :'<div class="u2lb">今日食べた</div><div class="u2n44 u2c">'+fmt(t.k)+'<small>kcal</small></div>';
 const pfc='<div class="u2pfc">'+[['たんぱく質',t.p],['脂質',t.f],['炭水化物',t.c]].map(x=>'<div><div class="u2lb">'+x[0]+'</div><div class="u2n22">'+fmt1(x[1])+'<small>g</small></div></div>').join('')+'</div>';
 let badge='';try{if(pl.k){const n=planGet().map(id=>(PSTY.find(x=>x[0]===id)||[])[1]).concat(BOOT.busyRes&&BOOT.busyRes.k?[BOOT.busyRes.n]:[]).filter(Boolean).join('・');badge='<button type="button" class="u2link" onclick="u2grp(\'plan\')"><span>今日の予定：'+esc(n)+'（約'+fmt(pl.k)+'kcalを先に引いています）</span>'+ic('next',20)+'</button>'}}catch(e){}
 const cta=g?'<button type="button" class="u2link" onclick="show(\'u2cal\')"><span>カロリーの目安を確認</span>'+ic('next',20)+'</button>':'<button type="button" class="u2link" onclick="show(\'u2cal\')"><span>今日の残りがわかるようにする</span>'+ic('next',20)+'</button>';
 const nxt=g?'<div class="u2card"><button type="button" class="u2link" onclick="u2evt(\'next_tap\');show(\'u2next\')"><span>次に食べるものを探す</span>'+ic('next',20)+'</button></div>':'';
 const P=prem(),st=stTick();
 const bPhoto='<button type="button" id="u2ph" class="'+(P?'u2b1':'u2b2')+'">'+ic('cam')+'<span>写真で記録</span>'+(P?'':'<em class="u2tag">プレミアム</em>')+'</button>';
 const bTxt='<button type="button" class="'+(P?'u2b2':'u2b1')+'" onclick="show(\'u2txt\')">'+ic('pen')+'<span>文字で記録</span></button>';
 const bW='<button type="button" class="u2b2 u2b3" onclick="show(\'u2wrec\')">'+ic('scale')+'<span>体重を記録</span></button>';
 const bAlb='<button type="button" class="u2b2" onclick="u2album()"><span>アルバムから選ぶ</span>'+(P?'':'<em class="u2tag">プレミアム</em>')+'</button>';
 // 段階3：今日の記録を終える／昨日の確認（前日分だけ）
 let fin='';const y=addDay(td,-1);
 if(st.lv===3&&g){if(meals.some(m=>m.date===y)&&st.done.indexOf(y)<0&&st.skip!==y)fin='<div class="u2card"><b>昨日の食事は、これですべて記録できましたか？</b><div class="u2acts"><button type="button" class="u2b1" onclick="u2stDone(\''+y+'\')">すべて記録した</button><button type="button" class="u2b2" onclick="U2.hm=0;U2.hd=\''+y+'\';show(\'u2hist\')">まだ追加する</button><button type="button" class="u2b2" onclick="u2stSkip(\''+y+'\')">あとで</button></div></div>';
  if(meals.some(m=>m.date===td)&&st.done.indexOf(td)<0)fin+='<button type="button" class="u2b2 u2big" onclick="u2stDone(\''+td+'\')">この日の記録を終える</button>'}
 const ai='<button type="button" class="u2link" onclick="'+(P?'show(\'tk\')':'U2.want=\'ai\';show(\'u2trial\')')+'"><span>バディAIに相談する'+(P?'':'　<em class="u2tag">プレミアム</em>')+'</span>'+ic('next',20)+'</button>';
 const ms=meals.filter(m=>m.date===td),ord={b:0,l:1,d:2,s:3},so=ms.slice().sort((a,b)=>ord[a.type]-ord[b.type]);
 const rows=ms.length?'<h2 class="u2h2">今日の食事</h2>'+so.slice(0,3).map(m=>'<button type="button" class="u2row" onclick="U2.hm=0;U2.hd=\''+m.date+'\';show(\'u2hist\')"><span class="u2rico">'+ic('meal')+'</span><span class="u2rt"><b>'+TY[m.type]+'</b><small>'+esc(m.name)+'</small></span><span class="u2rk">'+fmt(m.k)+'<small>kcal</small></span>'+ic('next',20)+'</button>').join('')+(ms.length>3?'<button type="button" class="u2link" onclick="U2.hm=0;U2.hd=\''+td+'\';show(\'u2hist\')"><span>今日の食事をすべて見る（'+ms.length+'件）</span>'+ic('next',20)+'</button>':''):'';
 // 新改の今日の食事（公開がある日だけ）
 let shk='';try{const S=BOOT.shk;if(S&&S.on&&(S.today||[]).length){const TN={b:'朝食',l:'昼食',d:'夕食',s:'間食'};shk='<h2 class="u2h2">新改の今日の食事</h2><div class="u2card">'+S.today.slice().sort((a,b)=>(ord[a.t]||0)-(ord[b.t]||0)).map(x=>'<div class="u2kv"><span>'+(TN[x.t]||'')+'　'+esc(x.n)+'</span><b>'+fmt(x.k)+'<small>kcal</small></b></div>').join('')+(S.memo?'<p class="u2sub2">新改のひと言：'+esc(S.memo)+'</p>':'')+'</div>'}}catch(e){}
 // 体脂肪率（記録したことがある人だけ・測定日つき）
 let bf='';try{const B=ld('eb_bf',{})||{},bd=Object.keys(B).sort().pop();if(bd)bf='<button type="button" class="u2row" onclick="show(\'u2wt\')"><span class="u2rt"><b>前回の体脂肪率　'+B[bd]+' %</b><small>'+jd(bd)+'</small></span>'+ic('next',20)+'</button>'}catch(e){}
 let msg='';try{if((BOOT.msgs||[]).length)msg='<button type="button" class="u2row" onclick="cmtOpen()"><span class="u2rico">'+ic('cmt')+'</span><span class="u2rt"><b>トレーナーから新着メッセージ</b></span>'+ic('next',20)+'</button>'}catch(e){}
 const foot='<div class="u2card">'+[['遺伝子検査について見る',"show('u2gene')"],['友だちに紹介する',"show('u2ref')"],['ヘルプ・サポート',"show('u2help')"]].map(x=>'<button type="button" class="u2link" onclick="'+x[1]+'"><span>'+x[0]+'</span>'+ic('next',20)+'</button>').join('')+'</div><p class="u2sub2 u2center">カロリー・栄養の数字は、食品データやAIによる推定値です</p>';
 return '<section class="u2pad">'+celBox(st)+'<div class="u2card u2sum">'+nums+pfc+badge+cta+'</div>'+goalBox(st)+fin+'<div class="u2acts">'+(P?bPhoto+bAlb+bTxt:bTxt+bPhoto+bAlb)+bW+'</div>'+nxt+rows+shk+bf+msg+foot+'</section>';
};
BIND.u2home=function(){const b=document.getElementById('u2ph');if(b)b.onclick=photoGo;
 // 「次に食べるものを探す」を残すか決めるため、ホームを見た人を1日1回だけ記録（2週間）
 try{const k='u2hv_'+today();if(!localStorage.getItem(k)){localStorage.setItem(k,'1');evt('home_view')}}catch(e){}};
// 今週のゴールの詳細（週ごとの目標・最終目標・ペース・前日までの記録）
VIEWS.u2goalw=function(){U2.prev='u2goalw';const pl=(typeof myPlan==='function')?myPlan():null,c=pl&&pl.current;if(!c)return top_('今週のゴール','home')+'<section class="u2pad"><div class="u2empty">体重の目標を決めると、週ごとのゴールが出ます。</div><button type="button" class="u2b1 u2big" onclick="show(\'u2wgoal\')">体重の目標を決める</button></section>';
 const ar=pl.dir<0?'未満':'超え',ds=Object.keys(wts||{}).filter(d=>d>=c.start&&d<=today()).sort(),lw=ds.length?+wts[ds[ds.length-1]]:null;
 const nx=pl.list.filter(x=>x.week>=c.week&&x.week<c.week+2);
 return top_('今週のゴール','home')+'<section class="u2pad"><div class="u2card u2left2"><div class="u2n44">'+c.target+'<small>kg'+ar+'</small></div><div class="u2lb">'+(c.ok?'達成！':(lw==null?'今週の体重を記録しましょう':'あと '+r1h(Math.max(0,pl.dir<0?lw-c.clear:c.clear-lw)).toFixed(1)+' kg'))+'</div><div class="u2kv"><span>第'+c.week+'週／全'+pl.weeks+'週</span><b>'+md(c.start)+'〜'+md(c.due)+'</b></div></div>'+
 '<h2 class="u2h2">今後の2週間のプラン</h2><div class="u2card">'+nx.map(x=>'<div class="u2kv"><span>第'+x.week+'週　'+md(x.start)+'〜'+md(x.due)+'</span><b>'+x.target+'<small>kg'+ar+'</small></b></div>').join('')+'</div>'+
 '<div class="u2card"><button type="button" class="u2link" onclick="show(\'u2wgoal\')"><span>最終目標を見る（'+md(pl.endDate)+'までに'+pl.finalTarget+'kg）</span>'+ic('next',20)+'</button><button type="button" class="u2link" onclick="show(\'u2pace\')"><span>ダイエットのペース</span>'+ic('next',20)+'</button></div>'+
 '<h2 class="u2h2">前日までの記録</h2><button type="button" class="u2row" onclick="U2.hm=0;U2.hd=\''+addDay(today(),-1)+'\';show(\'u2hist\')"><span class="u2rico">'+ic('cal')+'</span><span class="u2rt"><b>昨日</b><small>記録を確認する</small></span>'+ic('next',20)+'</button></section>'};
// 次に食べるものを探す（今日の提案・食べたいもので探す・プレミアムの提案）
VIEWS.u2next=function(){U2.prev='u2next';const t=dayTot(today()),g=goal&&goal.k?goal:null,pl=(typeof planSum==='function'?planSum():{})||{},P=prem();const left=g?Math.round(g.k-t.k-(pl.k||0)):null;
 const pr=(n,f)=>'<button type="button" class="u2row" onclick="u2evt(\'next_use\');'+(P?f:'U2.want=\'sug\';show(\'u2trial\')')+'"><span class="u2rt"><b>'+n+(P?'':'　<em class="u2tag">プレミアム</em>')+'</b></span>'+ic('next',20)+'</button>';
 return top_('次に食べるものを探す','home')+'<section class="u2pad">'+(g?'<div class="u2card u2two"><div><div class="u2lb">今日の残り</div><div class="u2n30">'+fmt(Math.max(0,left))+'<small>kcal</small></div></div><div><div class="u2lb">目標：'+fmt(g.k)+' kcal</div><div class="u2lb">摂取：'+fmt(t.k)+' kcal</div></div></div>':'')+
 '<button type="button" class="u2row" onclick="u2evt(\'next_use\');show(\'u2sug\')"><span class="u2rt"><b>今日の提案</b><small>残りのカロリーに合わせたメニューを提案します</small></span>'+ic('next',20)+'</button>'+
 '<button type="button" class="u2row" onclick="u2evt(\'next_use\');u2grp(\'fs\')"><span class="u2rt"><b>食べたいもので探す</b><small>食べたい料理でメニューを探せます</small></span>'+ic('next',20)+'</button>'+
 pr('これ、食べていい？（食べる前に写真で確認）',"U2.okb='u2next';show('u2ok')")+pr('家で作るなら3案',"u2grp('home')")+pr('外食ナビ',"u2grp('navi')")+pr('今日の予定（外食・飲み会）を入れる',"u2grp('plan')")+'</section>'};
// 今日の提案（残りのカロリーに合わせた食事・間食・スイーツ・飲み物・お店のメニュー。中身はこれまでの提案をそのまま使う）
VIEWS.u2sug=function(){U2.prev='u2sug';const t=dayTot(today()),g=goal&&goal.k?goal:null,pl=(typeof planSum==='function'?planSum():{})||{};const left=g?Math.round(g.k-t.k-(pl.k||0)):null;
 let x=null;try{x=sugCtx()}catch(e){}
 const cnt=k=>{try{const n=sugPick(k,x).length;return n?'候補 '+n+'つ':'今の残りでは候補なし'}catch(e){return ''}};
 const row=(k,n,s)=>'<button type="button" class="u2row" onclick="u2evt(\'next_use\');u2grp(\''+k+'\')"><span class="u2rt"><b>'+n+'</b>'+(s?'<small>'+s+'</small>':'')+'</span>'+ic('next',20)+'</button>';
 if(!g)return top_('今日の提案','u2next')+'<section class="u2pad"><div class="u2card"><p class="u2sub2" style="margin-top:0">カロリーの目安を入れると、残りに合わせた提案が出ます。</p><button type="button" class="u2b1 u2big" style="width:100%" onclick="show(\'u2cal\')">カロリーの目安を入れる</button></div></section>';
 return top_('今日の提案','u2next')+'<section class="u2pad"><div class="u2card u2two"><div><div class="u2lb">今日の残り</div><div class="u2n30">'+fmt(Math.max(0,left))+'<small>kcal</small></div></div><div><div class="u2lb">目標：'+fmt(g.k)+' kcal</div><div class="u2lb">摂取：'+fmt(t.k)+' kcal</div></div></div>'+
 '<h2 class="u2h2">食事・間食の候補</h2>'+row('meal','食事',cnt('meal'))+row('snack','軽い間食',cnt('snack'))+row('sweet','スイーツ',cnt('sweet'))+row('drink','飲み物',cnt('drink'))+row('eo','お店のメニュー','残りに収まる公式メニュー')+'</section>'};
// 遺伝子検査（内容・料金は本部の基本情報どおり）
VIEWS.u2gene=function(){U2.prev='u2gene';const line=(BOOT.lineId||'@906txuva'),lu='https:'+'/'+'/line.me/R/oaMessage/'+encodeURIComponent(line)+'/?'+encodeURIComponent('遺伝子検査について知りたいです。');
 return top_('遺伝子検査','home')+'<section class="u2pad"><div class="u2card"><b>検査について</b><p class="u2sub2">糖代謝・タンパク質・脂質代謝のリスクがわかる遺伝子検査です。結果は約2週間で届き、オンラインか店頭で説明します。結果を入れると、食事で特に気をつける栄養がアプリでわかります。</p><div class="u2kv"><span>店頭</span><b>33,000<small>円</small></b></div><div class="u2kv"><span>郵送（遠隔）</span><b>34,000<small>円</small></b></div><a class="u2b1 u2big" href="'+lu+'" target="_blank" rel="noopener" onclick="try{window.top.postMessage({ebOpen:this.href},\'*\')}catch(e){}">検査について問い合わせる</a></div>'+
 '<div class="u2card"><b>検査を受けた方</b><p class="u2sub2">お手元に結果がある方は、こちらから入力できます。</p>'+(typeof geneCard==='function'?(function(){const o=window.GENE_BOTTOM;window.GENE_BOTTOM=1;let h='';try{h=geneCard()}catch(e){}window.GENE_BOTTOM=o;return h})():'')+'</div></section>'};
// 友だちに紹介する
VIEWS.u2ref=function(){U2.prev='u2ref';return top_('友だちに紹介する','home')+'<section class="u2pad"><div class="u2card"><p class="u2sub2">一緒に始めると続けやすくなります。あなた専用の紹介リンクを、LINEで友だちに送れます。</p><button type="button" class="u2b1 u2big" onclick="refShare(this)">LINEで友だちに紹介する</button><div id="refOut"></div></div></section>'};
// ヘルプ・サポート
VIEWS.u2help=function(){U2.prev='u2help';return top_('ヘルプ・サポート','home')+'<section class="u2pad"><div class="u2card">'+[['困ったとき（記録のしかた・保存・写真）','sosOpen()'],['公式LINEで相談する','openSupport()']].map(x=>'<button type="button" class="u2link" onclick="'+x[1]+'"><span>'+x[0]+'</span>'+ic('next',20)+'</button>').join('')+'</div>'+(typeof A2H!=='undefined'&&A2H.link?'<div class="u2card">'+A2H.link()+'</div>':'')+(typeof importHtml==='function'?'<div class="u2card">'+importHtml()+'</div>':'')+'</section>'};
BIND.u2help=function(){try{A2H.bind()}catch(e){}try{bindImport()}catch(e){}};
function photoGo(){u2pick(true)}
// 写真で記録：カメラ（cap=true）／アルバムから選ぶ（cap=false）。無料はお試しの案内へ
function u2pick(cap){
 if(!prem()){U2.want='photo';show('u2trial');return}
 evt(cap?'cam_tap':'album_tap');
 const id=cap?'u2cam':'u2alb';let i=document.getElementById(id);
 if(!i){i=document.createElement('input');i.type='file';i.accept='image/*';if(cap)i.setAttribute('capture','environment');i.id=id;i.hidden=true;document.body.appendChild(i);
  i.onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;u2photoRun(f)}}
 i.value='';i.click();
}
window.u2album=function(){u2pick(false)};
// 古い画面の中の決まった場所へ移動（表示を待ってからその場所まで送る）
window.u2jump=function(v,id){U2.prev=U2.v||'home';show(v);let n=0;const t=setInterval(function(){const e=document.getElementById(id);if(e||++n>50){clearInterval(t);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})}},100)};
// トレーニング動画（一覧を読み込んでから開く）
// 古い「提案」の中の項目を、その場の下から開く（plan=今日の予定 fs=食べたいもので探す home=自炊 navi=外食ナビ）
window.u2vid=async function(){try{if(typeof VIDS!=='undefined'&&VIDS===null)VIDS=await run('videoList',TOKEN)}catch(e){}try{vidOpen()}catch(e){u2toast('動画を開けませんでした。もう一度お試しください')}};
window.u2photo=photoGo;

// ---- 文字で記録 ----
VIEWS.u2txt=function(){
 const s=U2.txt;if(!s.d||s.d>today())s.d=today();if(!s.t)s.t=curType();
 if(!Array.isArray(s.rows)||!s.rows.length){const L=String(s.n||'').split(/[、,\n]/).map(x=>x.trim()).filter(Boolean).slice(0,15);s.rows=L.length?L.map(n=>({n:n.slice(0,40),a:''})):[{n:'',a:''}]}
 return top_('文字で記録','home')+'<section class="u2pad u2form">'+
 '<label class="u2lab" for="u2d">日付</label><div class="u2inwrap"><input id="u2d" type="date" max="'+today()+'" value="'+s.d+'"></div>'+
 '<div class="u2lab">食事の種類</div><div class="u2seg" role="radiogroup">'+Object.keys(TY).map(k=>'<button type="button" role="radio" aria-checked="'+(k===s.t)+'" data-t="'+k+'" class="'+(k===s.t?'on':'')+'">'+TY[k]+'</button>').join('')+'</div>'+
 (s.bulk?'<label class="u2lab" for="u2n">食べたもの</label><div class="u2help">料理名と量を入力</div><textarea id="u2n" rows="5" placeholder="例：おにぎり1個、ゆで卵1個">'+esc(s.n||'')+'</textarea><div id="u2msg" class="u2err" role="alert"></div><button type="button" class="u2more" id="u2tmode">1品ずつ入力</button>'
 :'<div class="u2lab">食べたもの</div><div id="u2trs"></div><div id="u2msg" class="u2err" role="alert"></div><button type="button" class="u2more" id="u2tmode">まとめて入力</button>')+
 '<div class="u2foot u2fst"><button type="button" id="u2calc" class="u2b1 u2big" style="width:100%">計算する</button><button type="button" class="u2tl u2self" id="u2self">数字を自分で入力する</button></div></section>';
};
function u2trows(){const s=U2.txt,w=$i('u2trs');if(!w)return;const many=s.rows.length>1;
 w.innerHTML=s.rows.map((r,i)=>'<div class="u2fi"><label class="u2fil" for="u2tn'+i+'">料理名</label><input id="u2tn'+i+'" type="text" data-ti="'+i+'" data-tk="n" value="'+esc(r.n||'')+'" placeholder="例：おにぎり" maxlength="40"><div class="u2err u2te" id="u2te'+i+'" role="alert"></div><label class="u2fil" for="u2ta'+i+'">量（わかる範囲で）</label><input id="u2ta'+i+'" type="text" data-ti="'+i+'" data-tk="a" value="'+esc(r.a||'')+'" placeholder="例：1袋、200g、お茶碗1杯" maxlength="30">'+(many?'<button type="button" class="u2tdel" data-del="'+i+'" aria-label="'+(i+1)+'品目を削除">削除</button>':'')+'</div>').join('')+
 (s.rows.length<15?'<button type="button" class="u2tadd" id="u2tadd">'+ic('plus',20)+'<span>料理を追加</span></button>':'');
 w.querySelectorAll('[data-ti]').forEach(el=>el.oninput=()=>{s.rows[+el.dataset.ti][el.dataset.tk]=el.value;const e=$i('u2te'+el.dataset.ti);if(e)e.textContent='';const m=$i('u2msg');if(m)m.textContent=''});
 w.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const i=+b.dataset.del,r=s.rows[i];if(((r.n||'').trim()||(r.a||'').trim())&&!confirm((r.n||'').trim()?'「'+r.n.trim()+'」を削除しますか？':'この料理を削除しますか？'))return;s.rows.splice(i,1);if(!s.rows.length)s.rows=[{n:'',a:''}];u2trows();const f=$i('u2tn'+Math.min(i,s.rows.length-1));if(f)f.focus()});
 const a=$i('u2tadd');if(a)a.onclick=()=>{if(s.rows.length>=15)return;s.rows.push({n:'',a:''});u2trows();const f=$i('u2tn'+(s.rows.length-1));if(f){f.focus();f.scrollIntoView({block:'center'})}};
}
BIND.u2txt=function(){
 const s=U2.txt;evt('txt_open');
 document.getElementById('u2d').onchange=e=>{const v=e.target.value;s.d=v&&v<=today()?v:today()};
 document.querySelectorAll('.u2seg button').forEach(b=>b.onclick=()=>{s.t=b.dataset.t;document.querySelectorAll('.u2seg button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)})});
 const n=document.getElementById('u2n');if(n)n.oninput=()=>{s.n=n.value};
 u2trows();
 $i('u2tmode').onclick=()=>{if(s.bulk){s.bulk=0;s.rows=null}else{s.n=s.rows.filter(r=>(r.n||'').trim()||(r.a||'').trim()).map(r=>(r.n||'').trim()+(r.a||'').trim()).join('、');s.bulk=1}const y=scrollY;show('u2txt');scrollTo(0,y)};
 document.getElementById('u2calc').onclick=u2calc;
 $i('u2self').onclick=()=>{let nm='';if(s.bulk)nm=String(s.n||'').split(/[、,\n]/)[0]||'';else{const r=(s.rows||[]).find(r=>(r.n||'').trim());nm=r?r.n:''}U2.ne={name:String(nm).trim().slice(0,40),back:'u2txt'};evt('self_open');show('u2nedit')};
 if(U2.tfoc!=null){const f=$i('u2tn'+Math.min(U2.tfoc,(s.rows||[]).length-1))||$i('u2n');U2.tfoc=null;if(f){f.focus();f.scrollIntoView({block:'center'})}}
};
async function u2calc(){
 const s=U2.txt,msg=document.getElementById('u2msg'),btn=document.getElementById('u2calc');let n,noA=null;
 if(s.bulk){n=(s.n||'').trim();if(!n){msg.textContent='食べたものを入力してください。';return}}
 else{const F=[];let bad=-1;s.rows.forEach((r,i)=>{const a=(r.n||'').trim(),b=(r.a||'').trim();if(!a&&!b)return;if(!a&&bad<0)bad=i;F.push({n:a,a:b})});
  if(!F.length){const e=$i('u2te0');if(e)e.textContent='料理名を入力してください';const f=$i('u2tn0');if(f)f.focus();return}
  if(bad>=0){const e=$i('u2te'+bad);if(e)e.textContent='料理名を入力してください';const f=$i('u2tn'+bad);if(f)f.focus();return}
  n=F.map(r=>r.n+r.a).join('、');noA=F.map(r=>!r.a);if(!noA.some(Boolean))noA=null;U2.tF=F}
 msg.textContent='';
 let items=null,src='';
 try{const d=dictCalc(n,'');if(d&&!d.miss.length){items=d.items.map(x=>u2mk({name:x.name,amount:x.amount,k:+x.kcal,p:+x.p,f:+x.f,c:+x.c,src:'e'}));src='dict'}}catch(e){}
 if(!items){
  btn.disabled=true;btn.textContent='計算しています…';
  try{const r=await run('aiMeal',TOKEN,n,'');
   const it=Array.isArray(r&&r.items)?r.items.filter(x=>x&&typeof x==='object').slice(0,15):[];
   const ok=x=>Number.isFinite(+x)&&+x>=0&&+x<5000;
   if(!it.length||!it.every(x=>ok(x.kcal)&&ok(x.p)&&ok(x.f)&&ok(x.c)))throw new Error('うまく計算できませんでした。書き方を変えて、もう一度お試しください。');
   items=it.map(x=>u2mk({name:String(x.name||'').slice(0,40),amount:String(x.amount||'').slice(0,30),k:+x.kcal,p:+x.p,f:+x.f,c:+x.c,src:'e'}));src='ai';
  }catch(e){btn.disabled=false;btn.textContent='計算する';const m=String(e&&e.message||'').replace(/^Error:\s*/,'');if(/^PLAN:/.test(m)){show('u2lim');return}msg.textContent=m||'うまくいきませんでした。通信の良いところで、もう一度お試しください。';return}
 }
 if(noA){const F=U2.tF||[];items.forEach((x,i)=>{const e=noA.length===items.length?noA[i]:F.some(f=>!f.a&&f.n&&(String(x.n).indexOf(f.n)>=0||f.n.indexOf(String(x.n))>=0));if(e)x.ae=1})}
 U2.res={items:items,src:src,date:s.d,type:s.t,name:n};evt('calc_ok');show('u2res');
}

// ---- 12/6 食事の数字を自分で直す（ChatGPT仕様・新改さんOK） ----
// 料理1つ＝{n:料理名,q:食べた量,u:単位,q0:基準の量,b:{k,p,f,c}基準の量での数字（null=未入力）,s:出どころ4文字（k,p,f,cの順 e=推定 l=栄養成分表示 m=自分で入力 -=未入力）}
const NK=['k','p','f','c'],NKL={k:'カロリー',p:'たんぱく質',f:'脂質',c:'炭水化物'},NKU={k:'kcal',p:'g',f:'g',c:'g'};
function u2qparse(a){a=String(a||'').normalize('NFKC');let m=a.match(/(\d+(?:\.\d+)?)\s*(g|ml|mL|グラム)/);if(m&&+m[1]>0)return {q:+m[1],u:m[2]==='グラム'?'g':m[2]};
 m=a.match(/(\d+(?:\.\d+)?)\s*([^\d\s()（）、,]{0,4})/);if(m&&+m[1]>0)return {q:+m[1],u:m[2]||'人前'};
 const h=/半/.test(a),r=a.replace(/半分?/,'').trim();return {q:h?0.5:1,u:(r||'人前').slice(0,6)}}
function u2mk(o){const qu=+o.q>0?{q:+o.q,u:o.u||'人前'}:u2qparse(o.amount),b={};
 NK.forEach(k=>{const v=o[k];b[k]=(v===''||v==null||!Number.isFinite(+v))?null:+v});
 const x={n:String(o.name||'').slice(0,40),q:qu.q,u:qu.u,q0:qu.q,b:b,s:NK.map(k=>b[k]==null?'-':(o.src||'e')).join('')};
 if(o.ph)x.ph=o.ph;if(o.st)x.st=o.st;if(o.ae)x.ae=1;return x}
function u2iv(x,k){const v=x&&x.b?x.b[k]:null;if(v==null||!Number.isFinite(+v))return null;return +x.q0>0?v*(+x.q)/(+x.q0):+v}
function u2itot(L){const t={k:0,p:0,f:0,c:0,mi:'',e:false,h:{}};(L||[]).forEach(x=>{NK.forEach(k=>{const v=u2iv(x,k);if(v==null){if(t.mi.indexOf(k)<0)t.mi+=k}else{t[k]+=v;t.h[k]=1}});if(/e/.test(x.s||''))t.e=true});return t}
function u2isrc(x){const st=new Set(String(x.s||'').replace(/-/g,'').split('').filter(Boolean));
 if(st.has('m'))return st.size>1?'一部を自分で修正':'自分で入力';if(st.has('l')&&st.size===1)return x.st||'栄養成分表示';return '推定値'}
const u2r2=v=>Math.round((+v||0)*100)/100;
function u2icomp(L){return (L||[]).map(x=>{const o={n:x.n,q:u2r2(x.q),u:x.u,q0:u2r2(x.q0),b:{},s:x.s};NK.forEach(k=>{o.b[k]=x.b[k]==null?null:Math.round(x.b[k]*1000)/1000});if(x.ph)o.ph=x.ph;if(x.st)o.st=x.st;return o})}
function u2icard(x,i,pre){const k=u2iv(x,'k');
 const sm=[x.ph&&x.ph.length?'写真'+x.ph.join('・'):'',u2isrc(x),x.ae?'量は推定':''].filter(Boolean).join(' · ');
 return '<div class="u2it u2ic"><b id="u2in'+pre+i+'">'+esc(x.n)+'</b><small>'+esc(sm)+'</small>'+
 '<div class="u2iqr"><span class="u2iql"><label class="u2qlb" for="u2iq'+pre+i+'">食べた量</label><input id="u2iq'+pre+i+'" class="u2iqi" data-iq="'+i+'" inputmode="decimal" value="'+u2r2(x.q)+'"><span class="u2iqu">'+esc(x.u)+'</span></span>'+
 '<span class="u2rk" id="u2ik'+pre+i+'">'+(k==null?'—':fmt(k)+'<small>kcal</small>')+'</span></div>'+
 '<div class="u2err u2ie" id="u2ie'+pre+i+'" role="alert"></div>'+
 '<div class="u2ilk"><button type="button" class="u2tl" data-inum="'+i+'">数字を直す</button><button type="button" class="u2tl" data-inam="'+i+'">料理名を直す</button></div></div>'}
function u2totIn(t){const pf=[['たんぱく質','p'],['脂質','f'],['炭水化物','c']];
 return (t.e?'<em class="u2est">推定値</em>':'')+'<div class="u2totk"><span class="u2lb">合計</span><span class="u2n44">'+fmt(t.k)+'<small>kcal</small></span></div><div class="u2pfc">'+
 pf.map(x=>'<div><div class="u2lb">'+x[0]+'</div><div class="u2n22">'+(t.h&&!t.h[x[1]]?'<span class="u2nun">未入力</span>':fmt1(t[x[1]])+'<small>g</small>')+'</div></div>').join('')+'</div>'+
 (t.mi?'<p class="u2imi">一部未入力（'+t.mi.split('').map(k=>NKL[k]).join('・')+'）</p>':'')}
function u2ibind(L,pre,o){const tot=()=>{const e=$i(o.tot);if(e)e.innerHTML=u2totIn(u2itot(L))};
 document.querySelectorAll('[data-iq]').forEach(el=>el.oninput=()=>{const i=+el.dataset.iq,x=L[i],v=u2num(el.value),e=$i('u2ie'+pre+i);
  if(!(v>0)){e.textContent=String(el.value).trim()===''?'食べた量を入力してください':'0より大きい数字を入力してください';x.bad=1;return}
  e.textContent='';x.bad=0;x.q=v;const k=u2iv(x,'k'),ke=$i('u2ik'+pre+i);if(ke)ke.innerHTML=k==null?'—':fmt(k)+'<small>kcal</small>';tot();if(o.chg)o.chg()});
 document.querySelectorAll('[data-inum]').forEach(b=>b.onclick=()=>{U2.ne={L:L,i:+b.dataset.inum,back:o.view};show('u2nedit')});
 document.querySelectorAll('[data-inam]').forEach(b=>b.onclick=()=>{const i=+b.dataset.inam;if(o.name)return o.name(i);u2iname(L,i,pre,o)})}
// 料理名をその場で直す（写真・履歴）
function u2iname(L,i,pre,o){const b=$i('u2in'+pre+i);if(!b||b.tagName!=='B')return;const x=L[i],w=document.createElement('input');
 w.type='text';w.maxLength=40;w.value=x.n;w.className='u2inm';w.setAttribute('aria-label','料理名');b.replaceWith(w);w.focus();
 const done=()=>{const v=w.value.trim();if(v)x.n=v.slice(0,40);const nb=document.createElement('b');nb.id='u2in'+pre+i;nb.textContent=x.n;w.replaceWith(nb);if(o.chg)o.chg()};
 w.onblur=done;w.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();w.blur()}}}
function u2ichk(L){let bad=-1;(L||[]).forEach((x,i)=>{if(bad<0&&(x.bad||!(+x.q>0)))bad=i});return bad}

// ---- 食事の数字を直す／数字を自分で入力する ----
const NEB={eat:'食べた分',pk:'1袋・<wbr>1個・<wbr>1食あたり',g100:'100gあたり'};
VIEWS.u2nedit=function(){const S=U2.ne;if(!S)return VIEWS.home();
 if(!S.init){S.init=1;S.bs=S.bs||'eat';S.pu=S.pu||'袋';S.v={k:'',p:'',f:'',c:''};S.v0={};
  if(S.L){const x=S.L[S.i];if(!x){U2.ne=null;return VIEWS.home()}S.name=x.n;S.q=String(u2r2(x.q));S.u=x.u;NK.forEach(k=>{const v=u2iv(x,k);S.v[k]=v==null?'':String(k==='k'?Math.round(v):r1x(v))});S.v0=Object.assign({},S.v)}
  else{S.q=S.q||'';S.u=S.u||'g'}}
 const isNew=!S.L,bs=S.bs,lb=bs==='eat'?'（食べた分）':bs==='pk'?'（1'+S.pu+'あたり）':'（100gあたり）';
 const qlab=bs==='eat'?'食べた量（わかれば）':bs==='pk'?'食べた'+S.pu+'の数':'食べたグラム数';
 const units=bs==='eat'?(()=>{const a=['g','個','袋','杯','人前','ml'];if(S.u&&a.indexOf(S.u)<0)a.unshift(S.u);return a})():null;
 return top_(isNew?'数字を自分で入力':'食事の数字を直す',S.back||'u2txt')+'<section class="u2pad u2form">'+
 (isNew?fld('u2nn','料理名',S.name||'',{im:'text',ph:'例：サラダチキン'}):'<div class="u2nnm"><span class="u2lb">料理名</span><b>'+esc(S.name)+'</b></div>')+
 '<div class="u2lab">表示の基準</div><div class="u2seg u2nbs" role="radiogroup">'+Object.keys(NEB).map(k=>'<button type="button" role="radio" aria-checked="'+(k===bs)+'" data-nb="'+k+'" class="'+(k===bs?'on':'')+'">'+NEB[k]+'</button>').join('')+'</div>'+
 (bs==='pk'?'<div class="u2chips u2npu">'+['袋','個','食'].map(u=>'<button type="button" class="'+(u===S.pu?'on':'')+'" data-npu="'+u+'" aria-pressed="'+(u===S.pu)+'">1'+u+'あたり</button>').join('')+'</div>':'')+
 '<label class="u2lab" for="u2nq">'+qlab+'</label><div class="u2nqr"><input id="u2nq" inputmode="decimal" value="'+esc(S.q||'')+'" placeholder="'+(bs==='pk'?'例：0.5':bs==='g100'?'例：75':'例：1')+'">'+
 (units?'<select id="u2nu" aria-label="単位">'+units.map(u=>'<option'+(u===S.u?' selected':'')+'>'+esc(u)+'</option>').join('')+'</select>':'<span class="u2iqu">'+(bs==='pk'?S.pu:'g')+'</span>')+'</div><div class="u2err" id="u2neq" role="alert"></div>'+
 NK.map(k=>'<label class="u2lab" for="u2nv'+k+'">'+NKL[k]+lb+(k==='k'?'':'<small class="u2nopt">わかれば</small>')+'</label><div class="u2nqr"><input id="u2nv'+k+'" data-nv="'+k+'" inputmode="decimal" value="'+esc(S.v[k])+'"><span class="u2iqu">'+NKU[k]+'</span></div><div class="u2err" id="u2ne'+k+'" role="alert"></div>').join('')+
 '<div class="u2ncv" id="u2ncv" aria-live="polite"></div><div id="u2msg" class="u2err" role="alert"></div>'+
 '<div class="u2foot u2fst"><button type="button" id="u2nsv" class="u2b1 u2big" style="width:100%">'+(isNew?'確認する':'この料理に反映')+'</button></div></section>'};
function u2ncalc(S){const qv=u2num(S.q),bs=S.bs,o={ok:true,err:{}};
 if(bs==='eat'){o.q=qv>0?qv:(S.L?+S.L[S.i].q:1);if(String(S.q).trim()!==''&&!(qv>0))o.err.q='0より大きい数字を入力してください';o.u=S.u||'人前';o.q0=o.q}
 else{if(!(qv>0))o.err.q=String(S.q).trim()===''?(bs==='pk'?'食べた'+S.pu+'の数を入力してください':'食べたグラム数を入力してください'):'0より大きい数字を入力してください';o.q=qv>0?qv:0;o.u=bs==='pk'?S.pu:'g';o.q0=bs==='pk'?1:100}
 o.b={};o.s='';const old=S.L?S.L[S.i]:null;
 NK.forEach((k,j)=>{const raw=String(S.v[k]==null?'':S.v[k]).trim(),v=u2num(raw);
  if(raw===''){if(k==='k'&&!old){o.err.k='カロリーを入力してください'}
   const ov=old?u2iv(old,k):null;if(old&&ov!=null&&o.q>0){o.b[k]=ov*o.q0/o.q;o.s+=old.s[j]}else{if(k==='k'&&old)o.err.k='カロリーを入力してください';o.b[k]=null;o.s+='-'}return}
  if(!(v>=0&&v<10000)){o.err[k]='0以上の数字を入力してください';o.b[k]=null;o.s+='-';return}
  if(old&&bs==='eat'&&raw===String(S.v0[k])){const ov=u2iv(old,k);o.b[k]=ov==null?v:ov*o.q0/o.q;o.s+=old.s[j];return}
  o.b[k]=v;o.s+='m'});
 o.ok=!Object.keys(o.err).length;return o}
BIND.u2nedit=function(){const S=U2.ne;if(!S)return;
 const cv=()=>{const o=u2ncalc(S),e=$i('u2ncv');if(!e)return;if(!(o.q>0)||o.b.k==null){e.textContent='';return}
  const x={q:o.q,q0:o.q0,b:o.b};e.textContent='食べた分 '+fmt(u2iv(x,'k'))+' kcal'+['p','f','c'].map(k=>{const v=u2iv(x,k);return v==null?'':'　'+NKL[k]+' '+fmt1(v)+' g'}).join('')};
 const nn=$i('u2nn');if(nn)nn.oninput=()=>{S.name=nn.value;$i('u2msg').textContent=''};
 const q=$i('u2nq');q.oninput=()=>{S.q=q.value;$i('u2neq').textContent='';cv()};
 const u=$i('u2nu');if(u)u.onchange=()=>{S.u=u.value};
 document.querySelectorAll('[data-nv]').forEach(el=>el.oninput=()=>{S.v[el.dataset.nv]=el.value;$i('u2ne'+el.dataset.nv).textContent='';cv()});
 document.querySelectorAll('[data-nb]').forEach(b=>b.onclick=()=>{if(S.bs===b.dataset.nb)return;S.bs=b.dataset.nb;if(S.bs!=='eat'){S.q='';NK.forEach(k=>S.v[k]='')}else if(S.L){const x=S.L[S.i];S.q=String(u2r2(x.q));S.u=x.u;S.v=Object.assign({},S.v0)}show('u2nedit')});
 document.querySelectorAll('[data-npu]').forEach(b=>b.onclick=()=>{S.pu=b.dataset.npu;show('u2nedit')});
 cv();
 $i('u2nsv').onclick=()=>{const o=u2ncalc(S);let f=null;
  if(!S.L&&!String(S.name||'').trim()){$i('u2msg').textContent='料理名を入力してください。';f=f||$i('u2nn')}
  if(o.err.q){$i('u2neq').textContent=o.err.q;f=f||q}
  NK.forEach(k=>{if(o.err[k]){$i('u2ne'+k).textContent=o.err[k];f=f||$i('u2nv'+k)}});
  if(f){f.focus();f.scrollIntoView({block:'center'});return}
  const x={n:S.L?S.L[S.i].n:String(S.name).trim().slice(0,40),q:o.q,u:o.u,q0:o.q0,b:o.b,s:o.s};
  if(S.L){const old=S.L[S.i];if(old.ph)x.ph=old.ph;if(old.st)x.st=old.st;S.L[S.i]=x;const bk=S.back;U2.ne=null;u2back(bk);setTimeout(()=>u2toast('「'+x.n+'」の数字を直しました'),50);return}
  const t=U2.txt||{};U2.res={items:[x],src:'me',date:t.d||today(),type:t.t||curType(),name:x.n};U2.ne=null;evt('self_ok');show('u2res')}};

// ---- 計算結果（料理ごとのカード・量をその場で直す） ----
VIEWS.u2res=function(){
 const R=U2.res;if(!R)return VIEWS.u2txt();
 return top_('計算結果','u2txt')+'<section class="u2pad"><h2 class="u2h2">記録する内容を確認</h2><div class="u2card u2list u2plist">'+
 R.items.map((x,i)=>u2icard(x,i,'r')).join('')+'</div>'+
 '<div class="u2card u2tot" id="u2rtot">'+u2totIn(u2itot(R.items))+'</div>'+
 '<div id="u2msg" class="u2err" role="alert"></div><div class="u2foot u2fst u2fcol"><button type="button" id="u2save" class="u2b1 u2big">この内容で保存</button></div></section>';
};
BIND.u2res=function(){const R=U2.res;if(!R)return;
 u2ibind(R.items,'r',{tot:'u2rtot',view:'u2res',name:i=>{U2.tfoc=i;show('u2txt')}});
 document.getElementById('u2save').onclick=function(){
 const R=U2.res;if(!R)return;const bad=u2ichk(R.items);if(bad>=0){u2err('食べた量を確認してください。');const f=$i('u2iqr'+bad);if(f)f.focus();return}
 const first=!meals.length,t=u2itot(R.items);
 const m={id:'m'+Date.now(),date:R.date,name:R.items.map(x=>x.n).join('、').slice(0,80)||R.name,type:R.type,k:Math.round(t.k),p:r1x(t.p),f:r1x(t.f),c:r1x(t.c),est:t.e,it:u2icomp(R.items)};if(t.mi)m.mi=t.mi;
 meals.push(m);sv(K.meals,meals);evt(first?'save_first':'save');
 U2.txt={d:null,t:null,n:''};U2.last=m;U2.res=null;
 if(first||!(goal&&goal.k))show('u2done');else{show('home');u2toast('「'+m.name+'」を'+TY[m.type]+'に保存しました')}
}};

// ---- 1食目の記録完了 ----
VIEWS.u2done=function(){
 const m=U2.last||{},t=dayTot(m.date||today()),g=goal&&goal.k;
 return '<div class="u2top"><button type="button" class="u2tb" onclick="show(\'home\')">'+ic('back')+'<span>ホームへ</span></button></div><section class="u2pad u2center">'+
 '<div class="u2ok">'+ic('check',32)+'</div><h1 class="u2big1">'+(meals.length<=1?'1食目を記録しました':'記録しました')+'</h1>'+
 '<div class="u2card u2left2"><div class="u2lb">'+(m.date===today()||!m.date?'今日食べた量':jd(m.date)+'に食べた量')+'</div><div class="u2n44">'+fmt(t.k)+'<small>kcal</small></div>'+
 [['たんぱく質',t.p],['脂質',t.f],['炭水化物',t.c]].map(x=>'<div class="u2kv"><span>'+x[0]+'</span><b>'+fmt1(x[1])+'<small>g</small></b></div>').join('')+'</div>'+
 (g?'':'<div class="u2promo"><b>今日の残りを知りたい方へ</b>'+BUD+'<button type="button" class="u2b1 u2big" onclick="show(\'u2cal\')">今日の残りがわかるようにする</button></div>')+
 (function(){try{return celBox(stTick(),1)}catch(e){return ''}})()+'<button type="button" class="u2b1 u2big u2done1" onclick="show(\'home\')">ホームへ</button></section>';
};

// ---- カード登録のあと（?go=photo）：最初に「カメラを開く」 ----
VIEWS.u2cam=function(){
 return '<section class="u2pad u2center u2full"><div class="u2camb">'+ic('cam',40)+'</div><h1 class="u2big1">'+(prem()?'お試しが始まりました':'写真で記録')+'</h1><p class="u2sub2">さっそく、いま食べるものを撮ってみましょう</p><button type="button" class="u2b1 u2big" onclick="u2photo()">'+ic('cam')+'<span>カメラを開く</span></button><button type="button" class="u2b2 u2big" onclick="show(\'home\')">ホームに戻る</button></section>';
};
// ---- 無料計算の上限 ----
VIEWS.u2lim=function(){
 const lim=BOOT.freeLimit||3,used=!!subPlan().trialUsed;
 return '<section class="u2pad u2center u2full">'+'<div class="u2bigic">'+ic('calc',64)+'</div><h1 class="u2big1">今日の無料計算を<br>使い切りました</h1><p class="u2sub2">無料のAI計算は1日'+lim+'回です<br>次回は明日使えます</p>'+
 '<button type="button" class="u2b1 u2big" onclick="'+(used?'show(\'u2plan\')':'show(\'u2trial\')')+'">'+(used?'月280円のプランを見る':'7日間無料で試す')+'</button>'+(used?'':'<div class="u2sub2">終了後は月280円</div>')+
 '<button type="button" class="u2b2 u2big" onclick="U2.hm=0;U2.hd=today();show(\'u2hist\')">今日の記録を見る</button></section>';
};

// ---- お試しの案内（写真を選んだ無料の人） ----
VIEWS.u2trial=function(){
 const used=!!subPlan().trialUsed;evt('trial_view');
 return top_('','home')+'<section class="u2pad u2center">'+'<div class="u2camb">'+ic('cam',40)+'</div>'+
 '<h1 class="u2big1">'+(used?'月280円で写真記録':'7日間無料で試す')+'</h1><p class="u2sub2">写真を撮るだけで、食事を記録</p>'+
 (used?'<div class="u2price"><div><span>月額</span><b>280<small>円</small></b></div></div>':'<div class="u2price"><div><span>最初の7日間</span><b>0<small>円</small></b></div><div><span>8日目から</span><b><small>月</small>280<small>円</small></b></div><p>解約しない場合は自動継続</p></div>')+
 '<ul class="u2chk"><li>'+ic('check',20)+'解約は「プラン」から</li><li>'+ic('check',20)+'解約しても記録は残ります</li><li>'+ic('check',20)+'カード情報はSquareが管理し、やせるバディには保存されません</li></ul>'+
 '<button type="button" class="u2b1 u2big" onclick="u2evt(\'card_open\');trStart(this)">Squareで登録して'+(used?'始める':'試す')+'</button><button type="button" class="u2b2 u2big" onclick="show(\'u2txt\')">文字で記録する</button></section>';
};

// ---- 履歴 ----
VIEWS.u2hist=function(){
 const d=U2.hd&&U2.hd<=today()?U2.hd:today();U2.hm=0;U2.hd=d;
 const ms=meals.filter(m=>m.date===d),ord={b:0,l:1,d:2,s:3};
 return '<section class="u2pad"><h2 class="u2h2">食事一覧</h2><div class="u2dnav"><button type="button" class="u2sq" aria-label="前の日" onclick="U2.hm=0;U2.hd=\''+addDay(d,-1)+'\';show(\'u2hist\')">'+ic('back')+'</button><label class="u2dbox">'+jdw(d)+ic('cal',20)+'<input type="date" max="'+today()+'" value="'+d+'" onchange="if(this.value){U2.hm=0;U2.hd=this.value;show(\'u2hist\')}"></label><button type="button" class="u2sq" aria-label="次の日" '+(d>=today()?'disabled':'')+' onclick="U2.hm=0;U2.hd=\''+addDay(d,1)+'\';show(\'u2hist\')">'+ic('next')+'</button></div>'+
 (ms.length?ms.slice().sort((a,b)=>ord[a.type]-ord[b.type]).map(m=>'<div class="u2card u2hrow" id="h_'+m.id+'"><button type="button" class="u2row u2rowin" onclick="U2.op=U2.op===\''+m.id+'\'?null:\''+m.id+'\';show(\'u2hist\')"><span class="u2rico">'+ic('meal')+'</span><span class="u2rt"><b>'+TY[m.type]+'</b><small>'+esc(m.name)+'</small></span><span class="u2rk">'+fmt(m.k)+'<small>kcal</small></span>'+ic('next',20)+'</button>'+
  (U2.op===m.id?'<div class="u2hdet"><div class="u2pfc u2pfcs">'+[['たんぱく質',m.p],['脂質',m.f],['炭水化物',m.c]].map(x=>'<div><div class="u2lb">'+x[0]+'</div><div class="u2n22">'+fmt1(x[1])+'<small>g</small></div></div>').join('')+'</div><div class="u2foot2"><button type="button" class="u2b2" onclick="U2.eid=\''+m.id+'\';show(\'u2medit\')">'+ic('pen',20)+'編集する</button><button type="button" class="u2b2 u2del" onclick="U2.dq=\''+m.id+'\';show(\'u2hist\')">'+ic('trash',20)+'削除する</button></div>'+
  (U2.dq===m.id?'<div class="u2conf"><b>この記録を削除しますか？</b><div class="u2foot2"><button type="button" class="u2b2" onclick="U2.dq=null;show(\'u2hist\')">戻る</button><button type="button" class="u2b1 u2red" onclick="u2del(\''+m.id+'\')">削除する</button></div></div>':'')+'</div>':'')+'</div>').join(''):'<div class="u2card u2empty">この日の記録はまだありません。</div>')+u2histMore()+'</section>';
};
// ---- これ、食べていい？（新しい画面。判定は今までの仕組み okCheck を使う） ----
VIEWS.u2ok=function(){U2.prev='u2ok';
 return top_('これ、食べていい？',U2.okb||'u2next')+'<section class="u2pad"><div class="u2card"><p class="u2sub2">食べる前に写真を撮ると、今日の残りに収まるかを判定します。</p><label class="u2lab" for="okD">どの日の分として判定する？</label><div class="u2inwrap"><input type="date" id="okD" value="'+today()+'" max="'+today()+'"></div><p class="u2sub2">夜中0時を過ぎて食べるときは、前の日を選んでください。</p>'+
 '<div class="u2acts"><button type="button" class="u2b1" onclick="u2okPick(true)">'+ic('cam')+'<span>写真を撮って判定する</span></button><button type="button" class="u2b2" onclick="u2okPick(false)"><span>アルバムから選ぶ</span></button></div><div id="okOut"></div></div></section>'};
window.u2okPick=function(cap){if(!prem()){U2.want='ok';show('u2trial');return}const id=cap?'u2okc':'u2oka';let i=document.getElementById(id);if(!i){i=document.createElement('input');i.type='file';i.accept='image/*';if(cap)i.setAttribute('capture','environment');i.id=id;i.hidden=true;document.body.appendChild(i);i.onchange=e=>{const f=e.target.files&&e.target.files[0];if(f)okCheck(f)}}i.value='';i.click()};
// ---- 履歴の下の入口（食事の推移・運動・コメント・トレーナーに報告） ----
const member=()=>{try{return !!subPlan().member}catch(e){return false}};
function u2histMore(){const P=prem(),row=(n,s,f)=>'<button type="button" class="u2link" onclick="'+f+'"><span>'+n+(s?'<small class="u2lsub">'+s+'</small>':'')+'</span>'+ic('next',20)+'</button>';
 return '<div class="u2card">'+row('食事の推移','カロリー・PFC・平均',"show('u2trend')")+'</div><div class="u2card">'+row('運動・筋トレの履歴','',"show('u2ex')")+row('コメント・レポート'+(P?'':'　<em class="u2tag">プレミアム</em>'),'週1コメント・月1レポート',P?'cmtOpen()':"U2.want='cmt';show('u2trial')")+(member()?row('トレーナーに相談する','',"show('u2rep')"):'')+'</div>'}
VIEWS.u2trend=function(){return histTrend()};
// トレーナーに報告（連携済みの人。文面は今までの仕組みで作る）
VIEWS.u2rep=function(){U2.prev='u2rep';return top_('トレーナーに報告','u2hist')+'<section class="u2pad">'+(typeof shareHtml==='function'?shareHtml():'')+'</section>'};
BIND.u2rep=function(){try{bindShare()}catch(e){}};
// ---- 体重（最新の体重・前回の体脂肪率 → 体重を記録 → 推移 → 目標などの入口） ----
VIEWS.u2wt=function(){
 U2.prev='u2wt';wts=ld('eb_w',{});const B=ld('eb_bf',{})||{},ds=Object.keys(wts).sort(),last=ds[ds.length-1],cur=last?wts[last]:null,bd=Object.keys(B).sort().pop();
 const n=U2.wr==='30'?30:7,row=(t,f,r)=>'<button type="button" class="u2link" onclick="'+f+'"><span>'+t+'</span>'+(r?'<b class="u2lr">'+r+'</b>':'')+ic('next',20)+'</button>';
 const pl=(typeof myPlan==='function')?myPlan():null,c=pl&&pl.current;
 return '<section class="u2pad"><div class="u2card"><div class="u2two"><div><div class="u2lb">最新の体重</div><div class="u2n30">'+(cur!=null?cur:'—')+'<small>kg</small></div></div><div><div class="u2lb">前回の体脂肪率</div><div class="u2n30">'+(bd?B[bd]:'—')+'<small>%</small></div></div></div>'+(bd?'<p class="u2sub2">体脂肪率の測定日：'+md(bd)+'</p>':'')+'<button type="button" class="u2b1 u2big" onclick="show(\'u2wrec\')">'+ic('scale')+'<span>体重を記録</span></button></div>'+
 '<div class="u2card"><h2 class="u2h2" style="margin-top:0">体重の推移</h2><div class="u2seg u2seg2">'+[['7','7日'],['30','30日']].map(r=>'<button type="button" class="'+(String(n)===r[0]?'on':'')+'" onclick="U2.wr=\''+r[0]+'\';show(\'u2wt\')">'+r[1]+'</button>').join('')+'</div>'+u2line(wts,n,'kg','体重')+row('体脂肪率の推移',"show('u2fat')")+'</div>'+
 '<div class="u2card">'+row('今週のゴール',"show('u2goalw')",c?c.target+'kg'+(pl.dir<0?'未満':'超え'):'')+row('体重の目標',"show('u2wgoal')",pl?pl.finalTarget+'kg':'')+row('過去の体重をまとめて入力',"show('u2bulk')")+row('体重の公開設定',"show('u2priv')")+'</div></section>';
};
// 体脂肪率の推移
VIEWS.u2fat=function(){U2.prev='u2fat';const B=ld('eb_bf',{})||{},n=U2.fr==='90'?90:30,bd=Object.keys(B).sort().pop();
 return top_('体脂肪率の推移','u2wt')+'<section class="u2pad"><div class="u2card"><div class="u2lb">前回の体脂肪率</div><div class="u2n30">'+(bd?B[bd]:'—')+'<small>%</small></div>'+(bd?'<p class="u2sub2">測定日：'+jd(bd)+'</p>':'<p class="u2sub2">体重を記録するときに、体脂肪率もいっしょに入れられます。</p>')+'</div><div class="u2card"><div class="u2seg u2seg2">'+[['30','30日'],['90','90日']].map(r=>'<button type="button" class="'+(String(n)===r[0]?'on':'')+'" onclick="U2.fr=\''+r[0]+'\';show(\'u2fat\')">'+r[1]+'</button>').join('')+'</div>'+u2line(B,n,'%','体脂肪率')+'</div><p class="u2sub2">体脂肪率は体の水分で大きく変わります。同じ時間帯に測ると、変化がわかりやすくなります。</p></section>'};
// ---- プラン（契約 → プレミアムで使える機能 → プランとお支払い） ----
VIEWS.u2plan=function(){
 U2.prev='u2plan';const p=subPlan(),P=prem();
 const mdj=s=>s?(+String(s).slice(5,7))+'月'+(+String(s).slice(8,10))+'日':'';
 const st=P?(p.why==='trial'?'無料お試し中':'やせるバディプレミアム'):'無料プラン';
 const rows=P&&p.why==='trial'&&p.until?'<div class="u2kv"><span>無料期間の終了</span><b>'+mdj(p.until)+'</b></div><div class="u2kv"><span>初回請求日</span><b>'+mdj(addDay(String(p.until).slice(0,10),1))+'</b></div>':'';
 const F=[['cam','写真で記録',"u2photo()"],['fq','これ食べていい？',"U2.okb='u2plan';show('u2ok')"],['cal','今日の予定',"u2grp('plan')"],['dine','外食ナビ',"u2grp('navi')"],['ai','バディAI相談',"show('tk')"],['cmt','週1コメント',"cmtOpen()"],['trend','月1ふりかえり',"cmtOpen()"],['recipe','MYレシピ',"recOpen()"],['video','トレーニング動画',"u2vid()"]];
 return '<section class="u2pad"><div class="u2stat">'+st+'</div>'+
 (rows||P?'<div class="u2card">'+rows+(P?'<div class="u2kv"><span>月額</span><b class="u2n30">280<small>円</small></b></div>':'')+'</div>':'')+
 (P?'<button type="button" class="u2b2 u2big" onclick="myPage()">解約手続きへ</button><p class="u2sub2">解約後も記録は残ります</p>':'<button type="button" class="u2b2 u2big u2tl" onclick="show(\'u2trial\')"><span>'+(p.trialUsed?'月280円のプランを見る':'7日間無料で試す')+'</span>'+ic('next',20)+'</button>')+
 '<h2 class="u2h2">'+(P?'プレミアムの機能':'プレミアムで使える機能')+'</h2><div class="u2grid">'+F.map(f=>'<button type="button" class="u2tile" onclick="'+(P?f[2]:"show('u2trial')")+'">'+(P?'':'<span class="u2lk">'+ic('lock',18)+'</span>')+ic(f[0],32)+'<span>'+f[1]+'</span></button>').join('')+'</div></section>';
};
// ---- 設定（歯車） ----
VIEWS.u2set=function(){U2.prev='u2set';const row=(t,f)=>'<button type="button" class="u2link" onclick="'+f+'"><span>'+t+'</span>'+ic('next',20)+'</button>';
 return top_('設定','home')+'<section class="u2pad"><div class="u2card">'+row('目標と設定',"show('u2gset')")+row('マイページ','myPage()')+row('体重の公開設定',"show('u2priv')")+row('専用リンク・LINE連携','myPage()')+row('健康オプション','myPage()')+row('遺伝子検査について見る',"show('u2gene')")+row('友だちに紹介する',"show('u2ref')")+row('ヘルプ・サポート',"show('u2help')")+row('お知らせ',"(function(){var b=document.getElementById('bellB');if(b)b.click()})()")+'</div></section>'};
// ---- グラフの部品 ----
function u2line(map,n,unit,lab){const from=addDay(today(),-(n-1)),pts=Object.keys(map||{}).sort().filter(d=>d>=from&&d<=today());
 if(pts.length<2)return '<div class="u2empty">'+(pts.length?'2日分以上の記録でグラフが出ます。':'この期間の記録はありません。')+'</div>';
 const v=pts.map(d=>+map[d]),mn=Math.floor(Math.min(...v)-.5),mx=Math.ceil(Math.max(...v)+.5),W=320,H=180,L=34,B=22,T=8;
 const x=d=>L+(W-L-8)*((new Date(d)-new Date(from))/864e5)/(n-1),y=k=>T+(H-T-B)*(1-(k-mn)/((mx-mn)||1));
 const grid=[0,1,2,3,4].map(i=>{const k=mn+(mx-mn)*i/4;return '<line x1="'+L+'" x2="'+(W-8)+'" y1="'+y(k)+'" y2="'+y(k)+'" stroke="#DCE7DF"/><text x="'+(L-4)+'" y="'+(y(k)+4)+'" text-anchor="end">'+r1x(k).toFixed(1)+'</text>'}).join('');
 const P=pts.map(d=>x(d)+','+y(+map[d])).join(' ');
 const lb=[pts[0],pts[Math.floor(pts.length/2)],pts[pts.length-1]].filter((d,i,a)=>a.indexOf(d)===i).map(d=>'<text x="'+x(d)+'" y="'+(H-4)+'" text-anchor="middle">'+md(d)+'</text>').join('');
 return '<div class="u2lb" style="margin-top:12px">'+lab+'（'+unit+'）</div><svg viewBox="0 0 '+W+' '+H+'" class="u2chart" role="img" aria-label="'+lab+'のグラフ">'+grid+'<polyline fill="none" stroke="#096347" stroke-width="2.5" points="'+P+'"/>'+pts.map(d=>'<circle cx="'+x(d)+'" cy="'+y(+map[d])+'" r="3.5" fill="#fff" stroke="#096347" stroke-width="2"/>').join('')+lb+'</svg>'}
function u2bars(days,val){const W=320,H=180,L=40,B=22,T=8,vs=days.map(val),mx0=Math.max(...vs,0);if(!mx0)return '<div class="u2empty">この期間の食事の記録はありません。</div>';const st0=Math.ceil(mx0/4/100)*100,mx=st0*4,bw=(W-L-8)/days.length;
 const y=k=>T+(H-T-B)*(1-k/mx);const grid=[0,1,2,3,4].map(i=>{const k=mx*i/4;return '<line x1="'+L+'" x2="'+(W-8)+'" y1="'+y(k)+'" y2="'+y(k)+'" stroke="#DCE7DF"/><text x="'+(L-4)+'" y="'+(y(k)+4)+'" text-anchor="end">'+fmt(k)+'</text>'}).join('');
 const bars=days.map((d,i)=>vs[i]?'<rect x="'+(L+i*bw+bw*.18)+'" y="'+y(vs[i])+'" width="'+(bw*.64)+'" height="'+(y(0)-y(vs[i]))+'" fill="#096347" rx="2"/>':'').join('');
 const step=Math.ceil(days.length/7),lb=days.map((d,i)=>i%step===0||i===days.length-1?'<text x="'+(L+i*bw+bw/2)+'" y="'+(H-4)+'" text-anchor="middle">'+md(d)+'</text>':'').join('');
 return '<svg viewBox="0 0 '+W+' '+H+'" class="u2chart" role="img" aria-label="摂取カロリーのグラフ">'+grid+bars+lb+'</svg>'}
// ---- 履歴：食事一覧／食事の推移 ----
function u2hseg(){return '<div class="u2seg">'+[[0,'食事一覧'],[1,'食事の推移']].map(r=>'<button type="button" class="'+((U2.hm||0)===r[0]?'on':'')+'" onclick="U2.hm='+r[0]+';show(\'u2hist\')">'+r[1]+'</button>').join('')+'</div>'}
function histTrend(){U2.prev='u2trend';const n=+(U2.hp||7),days=[];for(let i=n-1;i>=0;i--)days.push(addDay(today(),-i));
 const tot=days.map(d=>dayTot(d)),rec=tot.filter(t=>t.k>0),cnt=rec.length,av=k=>cnt?rec.reduce((a,t)=>a+t[k],0)/cnt:0;
 let often='';try{const f=(typeof trtFit==='function')?trtFit():null;if(f&&f.L&&f.L.length)often='<h2 class="u2h2">よく食べるもの</h2><div class="u2card">'+f.L.map(o=>'<div class="u2kv"><span>'+esc(o.n)+'</span><b>'+fmt(o.k)+'<small>kcal・'+o.c+'回</small></b></div>').join('')+'</div>'}catch(e){}
 const P=prem();
 return top_('食事の推移','u2hist')+'<section class="u2pad">'+
 '<div class="u2seg u2seg2">'+[['7','7日'],['14','14日'],['30','1か月']].map(r=>'<button type="button" class="'+(String(n)===r[0]?'on':'')+'" onclick="U2.hp=\''+r[0]+'\';show(\'u2trend\')">'+r[1]+'</button>').join('')+'</div>'+
 '<div class="u2card u2two" style="margin-top:12px"><div><div class="u2lb">記録した日の平均</div><div class="u2n30">'+(cnt?fmt(av('k')):'—')+'<small>kcal</small></div></div><div><div class="u2lb">'+n+'日中'+cnt+'日を記録</div></div></div>'+
 '<div class="u2card"><div class="u2lb">'+md(days[0])+'〜'+md(days[n-1])+'の摂取カロリー（kcal）</div>'+u2bars(days,d=>dayTot(d).k)+
 '<div class="u2lb" style="margin-top:12px">PFCの平均（記録した日の平均）</div><div class="u2pfc">'+[['たんぱく質','p'],['脂質','f'],['炭水化物','c']].map(x=>'<div><div class="u2lb">'+x[0]+'</div><div class="u2n22">'+(cnt?fmt(av(x[1])):'—')+'<small>g</small></div></div>').join('')+'</div>'+
 '<button type="button" class="u2link" onclick="show(\'u2gene\')"><span>遺伝子検査について見る</span>'+ic('next',20)+'</button></div>'+often+
 '</section>'}
// ---- 運動・筋トレの履歴（直近30日） ----
VIEWS.u2ex=function(){U2.prev='u2ex';const L=(ld('eb_ex',[])||[]).filter(x=>x&&x.date>=addDay(today(),-29)).sort((a,b)=>a.date<b.date?1:-1),ds=[...new Set(L.map(x=>x.date))];
 return top_('運動・筋トレの履歴','u2hist')+'<section class="u2pad"><button type="button" class="u2b1 u2big" style="width:100%;margin-bottom:16px" onclick="show(\'u2exrec\')">運動を記録</button>'+(ds.length?ds.map(d=>{const it=L.filter(x=>x.date===d),tk=it.reduce((a,x)=>a+(+x.k||0),0);return '<h2 class="u2h2">'+jdw(d)+'（合計 約'+fmt(tk)+'kcal）</h2><div class="u2card">'+it.map(x=>'<div class="u2kv"><span>'+esc(x.name)+'　'+(+x.min||0)+'分</span><b>約'+fmt(x.k)+'<small>kcal</small></b></div>').join('')+'</div>'}).join(''):'<div class="u2card u2empty">この30日の運動の記録はありません。</div>')+
 '<p class="u2sub2">消費カロリーは目安です。1日の食べてよい量には足していません。</p><button type="button" class="u2card u2row" onclick="ibExport()"><span class="u2rt"><b>IRON BUDDYに書き出す</b><small>体重・体脂肪率・目標・食事（直近60日）を引き継げます</small></span>'+ic('next',20)+'</button></section>'};
// ---- 今週のゴール → ダイエットのペース（体重・週の体重平均・体脂肪率・ペース） ----
VIEWS.u2pace=function(){U2.prev='u2pace';wts=ld('eb_w',{});const B=ld('eb_bf',{})||{};
 const wd=Object.keys(wts).sort(),lw=wd.length?+wts[wd[wd.length-1]]:null,bd=Object.keys(B).sort(),lb=bd.length?B[bd[bd.length-1]]:null;
 const avgR=(a,b)=>{const v=wd.filter(d=>d>=a&&d<=b).map(d=>+wts[d]);return v.length?v.reduce((x,y)=>x+y,0)/v.length:null};
 const w=stWeek(),wa=avgR(w.a,today()),t=today(),a0=avgR(addDay(t,-6),t);let pace=null;
 for(let k=3;k>=1&&pace==null;k--){const ak=avgR(addDay(t,-6-7*k),addDay(t,-7*k));if(a0!=null&&ak!=null)pace=(a0-ak)/k}
 const mode=U2.pm||'w';
 const box=(l,v,u)=>'<div class="u2card" style="margin:0"><div class="u2lb">'+l+'</div><div class="u2n30">'+v+'<small>'+u+'</small></div></div>';
 return top_('ダイエットのペース','u2goalw')+'<section class="u2pad"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">'+
 box('最新の体重',lw!=null?lw:'—','kg')+box('今週の体重平均',wa!=null?r1h(wa).toFixed(1):'—','kg')+box('体脂肪率',lb!=null?lb:'—','%')+box('ペース（週平均）',pace!=null?(pace>0?'+':'')+r1h(pace).toFixed(1):'—','kg')+'</div>'+
 '<div class="u2seg u2seg2">'+[['w','体重'],['b','体脂肪率']].map(r=>'<button type="button" class="'+(mode===r[0]?'on':'')+'" onclick="U2.pm=\''+r[0]+'\';show(\'u2pace\')">'+r[1]+'</button>').join('')+'</div>'+
 '<div class="u2card" style="margin-top:12px">'+(mode==='w'?u2line(wts,14,'kg','体重'):u2line(B,30,'%','体脂肪率'))+'</div>'+
 '<p class="u2sub2">ペースは、直近7日の体重の平均と、それより前の週の平均を比べた1週間あたりの変化です。</p></section>'};
window.u2del=function(id){const m=meals.find(x=>x.id===id);meals=meals.filter(x=>x.id!==id);sv(K.meals,meals);try{if(m)run('delMeal',TOKEN,id).catch(function(){})}catch(e){}U2.dq=null;U2.op=null;show('u2hist');u2toast('削除しました')};

// ---- 体重 ----
VIEWS.u2wrec=function(){
 const d=U2.wd&&U2.wd<=today()?U2.wd:today();U2.wd=d;wts=ld('eb_w',{});bfs=ld('eb_bf',{})||{};
 return top_('体重を記録',U2.prev==='u2wt'?'u2wt':'home')+'<section class="u2pad u2form u2wrecv"><div class="u2center">'+ic('scale',64)+'</div>'+
 '<label class="u2lab" for="u2wd">日付</label><div class="u2inwrap"><input id="u2wd" type="date" max="'+today()+'" value="'+d+'"></div>'+
 '<label class="u2lab" for="u2wv">体重</label><div class="u2unit"><input id="u2wv" inputmode="decimal" placeholder="例：65.2" value="'+(wts[d]??'')+'"><span>kg</span></div><div id="u2msg" class="u2err" role="alert"></div>'+
 '<label class="u2lab u2blab" for="u2bv">体脂肪率<small>（任意）</small></label><div class="u2unit u2bunit"><input id="u2bv" inputmode="decimal" placeholder="例：23.5" value="'+(bfs[d]??'')+'"><span>%</span></div><div id="u2bmsg" class="u2err" role="alert"></div>'+
 '<div class="u2foot u2fst"><button type="button" id="u2wsv" class="u2b1 u2big" style="width:100%">保存する</button></div></section>';
};
BIND.u2wrec=function(){
 const W=$i('u2wv'),F=$i('u2bv'),m1=$i('u2msg'),m2=$i('u2bmsg'),b=$i('u2wsv');
 W.oninput=()=>{m1.textContent=''};F.oninput=()=>{m2.textContent='';m1.textContent=''};
 $i('u2wd').onchange=e=>{const v=e.target.value;U2.wd=v&&v<=today()?v:today();W.value=wts[U2.wd]??'';F.value=(bfs||{})[U2.wd]??''};
 b.onclick=()=>{const ws=String(W.value).normalize('NFKC').trim(),fs=String(F.value).normalize('NFKC').trim();m1.textContent='';m2.textContent='';
  if(!ws&&!fs){m1.textContent='体重か体脂肪率を入力してください';W.focus();return}
  const v=Math.round(parseFloat(ws)*10)/10,f=Math.round(parseFloat(fs)*10)/10;
  if(ws&&!(v>=20&&v<=300)){m1.textContent='体重を数字で入力してください（例：65.2）。';W.focus();return}
  if(fs&&!(f>=3&&f<=70)){m2.textContent='体脂肪率は3〜70%で入力してください';F.focus();return}
  b.disabled=true;b.textContent='保存中…';const d=U2.wd;
  if(ws){wts=ld('eb_w',{})||{};wts[d]=v;sv('eb_w',wts)}
  if(fs){bfs=ld('eb_bf',{})||{};bfs[d]=f;sv('eb_bf',bfs)}
  const back=U2.prev==='u2wt'?'u2wt':'home';U2.wd=null;show(back);u2toast(ws&&fs?'体重と体脂肪率を記録しました':ws?'体重を記録しました':'体脂肪率を記録しました')};
};

// ---- プラン（今回は仮。プラン画面・プレミアム機能の一覧は次の作業で仕上げる） ----

function u2toast(t){let o=document.getElementById('u2toast');if(o)o.remove();o=document.createElement('div');o.id='u2toast';o.setAttribute('role','status');o.textContent=t;document.body.appendChild(o);setTimeout(()=>{try{o.remove()}catch(e){}},2600)}
window.u2toast=u2toast;


// ---- 12/1 古い画面も同じ開き方にする（下から出る・ふわっと出るをやめ、見出しと左上の「戻る」を持つ1枚の画面で開く） ----
// 対象：提案のシート・コメント・動画・マイページ・ヘルプ・書き出し・プランの案内・お知らせ・MYレシピ・PFC・解約・保存できました・新改の記録
const OVT={cmtv:'コメント・レポート',myv:'マイページ',sosM:'ヘルプ・サポート',ibv:'IRON BUDDYに書き出す',upsell:'プランのご案内',bellv:'お知らせ',recv:'MYレシピ',pfcv:'PFCの目安',prq:'プランの変更・解約',svDone:'食事を記録しました',shkv:'新改の記録'};
const OVF={sgSheet:1,rvSheet:1,vidv:1};
const OVL=[];U2.ovl=OVL;U2.ovIgn=0;
const isUi2=()=>document.documentElement.classList.contains('ui2');
const CLOSE_RE=/^[\s←✕×]*(閉じる|もどる|戻る|一覧に戻る)\s*$/;
function ovTitle(o){const id=o.id;
 if(id==='sgSheet'||id==='rvSheet'){const k=o.dataset.k||'';try{if(k==='navi')return '外食ナビ';if(k==='home')return '家で作るなら3案';if(typeof SGL!=='undefined'&&SGL[k])return SGL[k][1]}catch(e){}}
 if(OVT[id])return OVT[id];
 const h=o.querySelector('b,h2,h3');return h?h.textContent.replace(/^[^\p{L}\p{N}]+/u,'').trim():'';}
function ovAdopt(o,push){
 if(o.dataset.u2a)return;o.dataset.u2a='1';
 o.classList.add('u2pg');
 const inner=[...o.children].find(c=>c.tagName==='DIV')||o.firstElementChild;if(inner)inner.classList.add('u2pgin');
 const t=ovTitle(o);
 const cb=[...o.querySelectorAll('button')].find(b=>CLOSE_RE.test(b.textContent));
 if(cb){cb.dataset.u2close='1';const p=cb.parentElement;if(p&&p!==inner&&p!==o&&p.children.length<=3&&!p.classList.contains('card')){p.classList.add('u2hide')}else cb.classList.add('u2hide')}
 // 中身の見出し（上の帯と同じ文字）は二重にしない
 if(o.id!=='vidv'){const h=o.querySelector('b,h2');if(h&&t&&h.textContent.indexOf(t.slice(0,4))>=0&&!h.closest('.u2hide'))h.classList.add('u2hide')}
 if(o.id==='vidv'){const b=o.querySelector('b');if(b&&b.closest('div')&&b.closest('div').querySelector('#vidb'))b.closest('div').classList.add('u2hide')}
 const hd=document.createElement('div');hd.className='u2top u2pgtop';hd.innerHTML='<button type="button" class="u2ib" aria-label="戻る">'+ic('back')+'</button><h1>'+esc(t)+'</h1><span class="u2ib"></span>';
 hd.firstChild.onclick=()=>{try{history.back()}catch(e){ovClose()}};
 o.insertBefore(hd,o.firstChild);o.scrollTop=0;
 if(push){OVL.push({id:o.id,el:o});U2.st=U2.st||[];U2.st.push(U2.v||'u2home');try{history.pushState({u2ov:o.id},'')}catch(e){}}
}
// 一番上の画面を閉じる（履歴はもう1つ戻った状態）
function ovClose(){const L=OVL.pop();if(!L)return false;if(U2.st&&U2.st.length)U2.st.pop();const o=L.el;if(!o||!o.isConnected)return true;
 if(o.id==='sgSheet'&&window.sgClose){try{sgClose(true)}catch(e){o.remove()}return true}
 if(o.id==='rvSheet'&&window.rvClose){try{rvClose(true)}catch(e){o.remove()}return true}
 const cb=o.querySelector('[data-u2close]');if(cb){cb.click();if(o.isConnected&&!/vidb/.test(cb.id))o.remove()}else o.remove();return true}
window.u2ovPop=function(){if(U2.ovIgn>0){U2.ovIgn--;return true}if(OVL.length){ovClose();return true}return false};
// 古い画面を開くボタンから別の画面へ進んだときは、開いていた画面を閉じる（履歴はそのまま使う）
window.u2ovDrop=function(){if(!OVL.length)return false;OVL.splice(0).forEach(L=>{try{L.el.remove()}catch(e){}});return true};
new MutationObserver(function(recs){if(!isUi2())return;
 recs.forEach(r=>{r.removedNodes.forEach(n=>{if(!n.id)return;const k=OVL.findIndex(L=>L.el===n);if(k<0)return;const now=document.getElementById(n.id);
  if(now&&now!==n){OVL[k].el=now;ovAdopt(now,false);return}
  // 画面が自分で閉じた（保存した・送った など）→ 開いたときに足した履歴を1つ戻す
  OVL.splice(k,1);if(U2.st&&U2.st.length)U2.st.pop();U2.ovIgn++;try{history.back()}catch(e){U2.ovIgn--}})});
 recs.forEach(r=>{r.addedNodes.forEach(n=>{if(n.nodeType!==1||!n.id)return;if(!(OVT[n.id]||OVF[n.id]))return;if(n.dataset.u2a)return;
  const top=OVL[OVL.length-1];if(top&&top.id===n.id&&!top.el.isConnected){top.el=n;ovAdopt(n,false)}else ovAdopt(n,true)})});
}).observe(document.body,{childList:true});
// 提案の項目（今日の予定・食べたいもので探す・自炊・外食ナビ）は、古い「提案」画面を出さずに直接開く
window.u2grp=function(k){U2.prev=U2.v||'home';if(!(typeof goal!=='undefined'&&goal)){show('sug');return}try{sug()}catch(e){}let n=0;const t=setInterval(function(){const ready=k==='navi'?typeof window.eoOpen==='function'&&document.getElementById('sgTop'):(window._sgG&&window._sgG[k]&&window._sgG[k].length);if(ready||++n>60){clearInterval(t);if(ready)try{sgOpen(document.createElement('div'),k)}catch(e){}else{show('sug')}}},50)};
// お知らせのベルを、ほかのアイコンと同じ線の絵にする
setInterval(function(){const b=document.getElementById('bellB');if(!b||!isUi2())return;const tn=[...b.childNodes].find(x=>x.nodeType===3&&x.textContent.indexOf('🔔')>=0);if(tn){const s=document.createElement('i');s.className='u2bellic';s.innerHTML=ic('bell');b.replaceChild(s,tn)}},500);


// ==== 12/1 古い「記録」「目標」画面をなくし、ChatGPTの見本（weightGoal・calorieGuide・bulkWeight・privacy・exercise・detail/edit・photo/confirm）どおりの新しい画面にする。計算・保存はこれまでの仕組みをそのまま使う ====
const u2num=v=>{const n=parseFloat(String(v==null?'':v).normalize('NFKC').replace(/[^\d.\-]/g,''));return Number.isFinite(n)?n:NaN};
const lastW=()=>{const w=ld('eb_w',{})||{},ds=Object.keys(w).sort();return ds.length?+w[ds[ds.length-1]]:null};
const fld=(id,lab,val,o)=>{o=o||{};return '<label class="u2lab" for="'+id+'">'+lab+'</label>'+(o.unit?'<div class="u2unit u2us"><input id="'+id+'" '+(o.type?'type="'+o.type+'"':'inputmode="'+(o.im||'decimal')+'"')+' value="'+esc(val==null?'':String(val))+'"'+(o.ph?' placeholder="'+o.ph+'"':'')+(o.max?' max="'+o.max+'"':'')+(o.min?' min="'+o.min+'"':'')+'><span>'+o.unit+'</span></div>':'<div class="u2inwrap"><input id="'+id+'" '+(o.type?'type="'+o.type+'"':'inputmode="'+(o.im||'decimal')+'"')+' value="'+esc(val==null?'':String(val))+'"'+(o.ph?' placeholder="'+o.ph+'"':'')+(o.max?' max="'+o.max+'"':'')+(o.min?' min="'+o.min+'"':'')+'></div>')};
const sel=(id,lab,opts,val)=>'<label class="u2lab" for="'+id+'">'+lab+'</label><div class="u2inwrap"><select id="'+id+'">'+opts.map(x=>'<option value="'+x[0]+'"'+(String(x[0])===String(val)?' selected':'')+'>'+x[1]+'</option>').join('')+'</select></div>';
const lnk=(t,f,r)=>'<button type="button" class="u2link" onclick="'+f+'"><span>'+t+'</span>'+(r?'<b class="u2lr">'+r+'</b>':'')+ic('next',20)+'</button>';
const $i=id=>document.getElementById(id);
const u2err=t=>{const m=$i('u2msg');if(m)m.textContent=t||''};

// ---- 体重の目標（今の体重・目標体重・いつまでに → 保存／あとで設定） ----
VIEWS.u2wgoal=function(){U2.prev='u2wgoal';const q=ld('eb_prof',null)||{},w=lastW()!=null?lastW():(q.w||'');
 const tw=q.tw?q.tw:(q.dk&&q.w?Math.round((+q.w+(+q.dk))*10)/10:''),cd=q.cd!=null&&q.cd!==''?q.cd:new Date(Date.parse(today()+'T00:00:00Z')).getUTCDay();
 return top_('体重の目標','u2wt')+'<section class="u2pad u2form">'+
 fld('u2gw','今の体重',w,{unit:'kg',ph:'例：65.2'})+fld('u2gt','目標体重',tw,{unit:'kg',ph:'例：60.0'})+fld('u2gd','いつまでに',q.due||'',{type:'date',min:addD(today(),7)})+
 sel('u2gc','週のゴールの曜日（毎週この曜日までに、その週の目標を切ります）',[0,1,2,3,4,5,6].map(i=>[String(i),WD[i]+'曜日']),String(cd))+
 sel('u2gr','目標に届かなかった週は',[['keep','次の週の目標はそのまま'],['replan','残りの期間で目標を引き直す']],q.rp||'keep')+
 '<p class="u2sub2">体重は、いつも同じ体重計・同じ時間帯で測りましょう。</p><div id="u2msg" class="u2err" role="alert"></div>'+
 '<div class="u2foot u2fst"><button type="button" id="u2gsv" class="u2b1 u2big">目標を保存</button><button type="button" class="u2b2 u2big" id="u2gkeep">体重を維持する（目標体重を決めない）</button><button type="button" class="u2b2 u2big" onclick="u2back(\'u2wt\')">あとで設定</button></div></section>'};
function u2saveProf(q){const op=ld('eb_prof',null);q=Object.assign({},op||{},q);
 if(op&&op.sd&&String(op.sd).slice(0,10)<today()&&(+op.tw>0||+op.dk)){q.sd=String(op.sd).slice(0,10);q.sw=+op.sw>0?+op.sw:+op.w;q.ad=today();q.otw=+op.tw>0?+op.tw:Math.round((+op.w+(+op.dk))*10)/10;q.odue=op.due||''}else{q.sd=today();delete q.sw;delete q.ad;delete q.otw;delete q.odue}
 sv('eb_prof',q);return q}
BIND.u2wgoal=function(){
 $i('u2gsv').onclick=()=>{const w=Math.round(u2num($i('u2gw').value)*10)/10,tw=Math.round(u2num($i('u2gt').value)*10)/10,due=$i('u2gd').value,days=due?Math.round((Date.parse(due+'T00:00:00Z')-Date.parse(today()+'T00:00:00Z'))/864e5):0;
  if(!(w>=30&&w<=200))return u2err('今の体重を入力してください（例：65.2）。');
  if(!(tw>=30&&tw<=200))return u2err('目標体重を入力してください（例：60.0）。');
  if(tw===w)return u2err('目標体重は、今の体重と違う数字にしてください。');
  if(!due||days<7||days>728)return u2err('「いつまでに」は、今日から1週間以上先〜2年以内の日付を選んでください。');
  if(wts[today()]==null&&lastW()!==w){wts[today()]=w;sv('eb_w',wts)}
  u2saveProf({w:w,tw:tw,due:due,dk:Math.round((tw-w)*10)/10,wk:Math.round(days/7*10)/10,cd:+$i('u2gc').value,rp:$i('u2gr').value==='replan'?'replan':'keep'});
  U2.calNew=1;show('u2cal');u2toast('体重の目標を保存しました。カロリーの目安を確認してください')};
 $i('u2gkeep').onclick=()=>{const w=Math.round(u2num($i('u2gw').value)*10)/10;if(!(w>=30&&w<=200))return u2err('今の体重を入力してください（例：65.2）。');
  u2saveProf({w:w,tw:'',due:'',dk:0,wk:8});U2.calNew=1;show('u2cal');u2toast('体重を維持する目標にしました')};
};

// ---- カロリーの目安（性別・生年月日・身長・活動量 → 計算 → 1日の目安を保存） ----
const ACT3=[['1.2','座って過ごす時間が長い'],['1.375','移動や立ち仕事などで日中よく動く'],['1.55','体を使う仕事や運動が多い']];
VIEWS.u2cal=function(){U2.prev='u2cal';const q=ld('eb_prof',null)||{},w=lastW()!=null?lastW():(q.w||''),g=goal;
 const acts=ACT3.slice();if(q.act&&!acts.some(a=>a[0]===String(q.act))){const h=HB_ACT.find(a=>a[0]===String(q.act));if(h)acts.push(h)}
 const P=U2.calP;
 return top_('カロリーの目安',U2.calNew?'u2wt':'home')+'<section class="u2pad u2form">'+
 (g&&!P?'<div class="u2card"><div class="u2lb">いまの1日の目安</div><div class="u2n30">'+fmt(g.k)+'<small>kcal</small></div><div class="u2pfc">'+[['たんぱく質',g.p],['脂質',g.f],['炭水化物',g.c]].map(x=>'<div><div class="u2lb">'+x[0]+'</div><div class="u2n22">'+fmt1(x[1])+'<small>g</small></div></div>').join('')+'</div></div>':'')+
 sel('u2cs','性別',(q.sex?[]:[['','選択してください']]).concat([['f','女性'],['m','男性']]),q.sex||'')+
 fld('u2cb','生年月日',q.bd||'',{type:'date',max:today()})+(q.bd?'':fld('u2ca','年齢（生年月日を入れない場合）',q.age||'',{unit:'歳',im:'numeric',ph:'例：40'}))+
 fld('u2ch','身長',q.h||'',{unit:'cm',im:'numeric',ph:'例：160'})+fld('u2cw','体重',w,{unit:'kg',ph:'例：60.0'})+
 '<fieldset class="u2fs"><legend class="u2lab">ふだんの1日は、どれに近いですか？</legend>'+acts.map(a=>'<label class="u2radio"><input type="radio" name="u2act" value="'+a[0]+'"'+(String(q.act||'')===a[0]?' checked':'')+'><span>'+a[1]+'</span></label>').join('')+'</fieldset>'+
 '<div id="u2msg" class="u2err" role="alert"></div><div class="u2foot u2fst"><button type="button" id="u2ccalc" class="u2b1 u2big">目安を計算する</button></div>'+
 (P?'<div class="u2card" id="u2cres"><h2 class="u2h2" style="margin-top:0">計算した1日の目安</h2>'+fld('gk','カロリー',P.k,{unit:'kcal',im:'numeric'})+fld('gp','たんぱく質',P.p,{unit:'g',im:'numeric'})+fld('gf','脂質',P.f,{unit:'g',im:'numeric'})+fld('gc','炭水化物',P.c,{unit:'g',im:'numeric'})+'<p class="u2sub2">'+P.note+'</p><div id="u2msg2" class="u2err" role="alert"></div><button type="button" id="u2csv" class="u2b1 u2big" style="width:100%">この目安で保存</button></div>':'')+
 '<div class="u2card">'+lnk('PFCの目安（たんぱく質・脂質・炭水化物の割合）',"pfcOpen()")+lnk('体重の目標',"show('u2wgoal')")+'</div>'+
 '<p class="u2sub2">ハリス・ベネディクト式（改訂版）で基礎代謝を出し、活動量と体重の目標から1日の目安を計算します。推定式の目安で、医療的な判断ではありません。実際の体重の変化を見ながら、トレーナーが調整します。</p></section>'};
BIND.u2cal=function(){U2.calNew=0;
 const b=$i('u2cb');if(b)b.onchange=()=>{};
 $i('u2ccalc').onclick=()=>{const op=ld('eb_prof',null)||{},sex=$i('u2cs').value,bd=$i('u2cb').value,age=bd?ageOf(bd):u2num(($i('u2ca')||{}).value),h=u2num($i('u2ch').value),w=Math.round(u2num($i('u2cw').value)*10)/10,a=document.querySelector('input[name=u2act]:checked');
  if(!sex)return u2err('性別を選んでください。');
  if(!(age>=15&&age<=90))return u2err('生年月日（または年齢）を入力してください。');
  if(!(h>=120&&h<=220))return u2err('身長を入力してください（例：160）。');
  if(!(w>=30&&w<=200))return u2err('体重を入力してください（例：60.0）。');
  if(!a)return u2err('ふだんの1日に近いものを選んでください。');
  let dk=+op.dk||0,wk=+op.wk||8;if(+op.tw>0&&op.due){dk=Math.round((+op.tw-w)*10)/10;const days=Math.round((Date.parse(op.due+'T00:00:00Z')-Date.parse(today()+'T00:00:00Z'))/864e5);wk=days>0?Math.round(days/7*10)/10:wk;if(days<7){dk=0}}
  // 体重の目標（始めた日の体重・期間）はここでは変えない。計算だけ今の体重と残りの期間で行う
  const q=Object.assign({},op,{sex:sex,bd:bd||op.bd||'',age:age,h:h,act:a.value});if(!(+op.w>0))q.w=w;sv('eb_prof',q);
  if(wts[today()]==null&&lastW()!==w){wts[today()]=w;sv('eb_w',wts)}
  const bmr=sex==='m'?88.362+13.397*w+4.799*h-5.677*age:447.593+9.247*w+3.098*h-4.330*age,tdee=bmr*parseFloat(a.value),adj=dk?dk*7200/(wk*7):0,k=Math.round((tdee+adj)/10)*10;
  const PR_=pfcR(),p=Math.round(k*PR_[0]/100/4),f=Math.round(k*PR_[1]/100/9),c=Math.round(k*PR_[2]/100/4);
  const mo=Math.abs(dk)/(wk*7)*30,warn=dk&&mo>w*0.03?'1か月あたり約'+mo.toFixed(1)+'kg（体重の'+(mo/w*100).toFixed(1)+'%）のペースです。1か月に体重の3%を超えるペースは、リバウンドのリスクが高まります。体重の目標の日付を先にすることを検討してください。':'';
  U2.calP={k:k,p:p,f:f,c:c,note:(warn?warn+'<br>':'')+'基礎代謝 約'+fmt(bmr)+'kcal → ふだんの消費 約'+fmt(tdee)+'kcal → 目安 '+fmt(k)+'kcal（'+(dk?(op.due?mdw(op.due)+'までに':'')+dk+'kg＝1日'+Math.round(adj)+'kcal':'体重を維持')+'）。PFCの割合 '+PR_.join('：')+'。数字は手で直せます。'};
  show('u2cal');setTimeout(()=>{const r=$i('u2cres');if(r)r.scrollIntoView({block:'start'})},50)};
 const s=$i('u2csv');if(s)s.onclick=()=>{const n={k:Math.round(u2num($i('gk').value)),p:Math.round(u2num($i('gp').value)),f:Math.round(u2num($i('gf').value)),c:Math.round(u2num($i('gc').value))},m=$i('u2msg2');
  if(!(n.k>=1000)){m.textContent='1日1,000kcal未満は設定できません。';return}
  if(![n.p,n.f,n.c].every(x=>x>=0)){m.textContent='たんぱく質・脂質・炭水化物を数字で入れてください。';return}
  const d=Math.abs(pfcKcal(n)-n.k);if(d>n.k*0.1){m.textContent='たんぱく質・脂質・炭水化物の合計は'+pfcKcal(n)+'kcalで、カロリーとの差が10%を超えています。調整してください。';return}
  const first=!goal;goal=n;sv(K.goal,goal);U2.calP=null;show('home');u2toast(n.k<1200?'保存しました。低めの設定なので、トレーナーと確認してください':'1日の目安を保存しました');if(first)try{setTimeout(A2H.auto,900)}catch(e){}};
};

// ---- 過去の体重をまとめて入力（直近14日） ----
VIEWS.u2bulk=function(){U2.prev='u2bulk';wts=ld('eb_w',{});const ds=[];for(let i=1;i<=14;i++)ds.push(addDay(today(),-i));
 return top_('過去の体重をまとめて入力','u2wt')+'<section class="u2pad u2form"><p class="u2sub2">入れた日だけ保存します。入っている数字を消すと、その日の記録を消します。</p>'+
 ds.map(d=>fld('u2b_'+d,jdw(d),wts[d]!=null?wts[d]:'',{unit:'kg',ph:'—'})).join('')+
 '<div id="u2msg" class="u2err" role="alert"></div><div class="u2foot u2fst"><button type="button" id="u2bsv" class="u2b1 u2big">まとめて保存</button></div></section>'};
BIND.u2bulk=function(){$i('u2bsv').onclick=()=>{let n=0,del=0;const bad=[];
 document.querySelectorAll('[id^=u2b_]').forEach(el=>{const d=el.id.slice(4),s=String(el.value).trim();
  if(!s){if(wts[d]!=null){delete wts[d];del++;try{google.script.run.delWeight(TOKEN,d)}catch(e){}}return}
  const v=Math.round(u2num(s)*10)/10;if(!(v>=30&&v<=250)){bad.push(jd(d));return}if(wts[d]!==v){wts[d]=v;n++}});
 if(bad.length)return u2err(bad.join('・')+' の体重を、30〜250kgの数字で入れてください。');
 if(n||del)sv('eb_w',wts);u2back('u2wt');setTimeout(()=>u2toast(n||del?(n?n+'日分を保存しました':'')+(del?(n?'・':'')+del+'日分を消しました':''):'変更はありませんでした'),50)}};

// ---- 体重の公開設定 ----
VIEWS.u2priv=function(){U2.prev='u2priv';const on=!!(BOOT&&BOOT.wsec);
 return top_('体重の公開設定','u2wt')+'<section class="u2pad"><div class="u2card"><label class="u2chk"><input type="checkbox" id="u2ws"'+(on?' checked':'')+'><b>体重をトレーナーに見せない</b></label><p class="u2sub2">オンにすると、トレーナーの画面には体重の数字が出ません。ただしサポートのために、「今週の目標まであと○kg」「最終目標まであと○kg」「予定より○週間早いペース」など、目標との差とペースはトレーナーに伝わります。アプリの中では、今までどおり自分の体重を見られます。</p><div id="u2msg" class="u2sub2" role="status"></div></div></section>'};
BIND.u2priv=function(){const c=$i('u2ws');c.onchange=async()=>{const v=c.checked;c.disabled=true;$i('u2msg').textContent='保存しています…';try{await run('setWeightSecret',TOKEN,v);BOOT.wsec=v;$i('u2msg').textContent=v?'オンにしました。トレーナーには体重の数字が出ません。':'オフにしました。'}catch(e){c.checked=!v;$i('u2msg').textContent=errMsg(e)}c.disabled=false}};

// ---- 運動を記録（日付・運動・時間 → 保存。消費カロリーは目安で、食べてよい量には足さない） ----
VIEWS.u2exrec=function(){U2.prev='u2exrec';const d=U2.exd&&U2.exd<=today()?U2.exd:today();U2.exd=d;exs=ld('eb_ex',[])||[];
 const cats=[...new Set(EXL.map(x=>x[2]))],td=exs.filter(x=>x.date===d);
 return top_('運動を記録','u2ex')+'<section class="u2pad u2form">'+fld('u2xd','日付',d,{type:'date',max:today()})+
 '<label class="u2lab" for="u2xs">運動</label><div class="u2inwrap"><select id="u2xs"><option value="">選択してください</option>'+cats.map(c=>'<optgroup label="'+esc(c)+'">'+EXL.map((x,i)=>x[2]===c?'<option value="'+i+'"'+(String(U2.exs)===String(i)?' selected':'')+'>'+esc(x[0])+'</option>':'').join('')+'</optgroup>').join('')+'<option value="other">リストにない運動を入力する</option></select></div>'+
 '<div id="u2xo" hidden>'+fld('u2xn','運動の名前','',{im:'text',ph:'例：ボルダリング'})+'<button type="button" id="u2xai" class="u2b2 u2big" style="width:100%">近い運動を探す</button><p id="u2xao" class="u2sub2"></p></div>'+
 fld('u2xm','時間（分）','',{unit:'分',im:'numeric',ph:'例：30'})+'<p id="u2xp" class="u2sub2"></p>'+
 '<p class="u2sub2">筋トレは動いている時間だけを入れてください（目安：1セット＝約1分）。種類が変わるときは分けて入れてください。消費カロリーは目安で、1日の食べてよい量には足していません。</p>'+
 '<div id="u2msg" class="u2err" role="alert"></div><div class="u2foot u2fst"><button type="button" id="u2xsv" class="u2b1 u2big">保存する</button></div>'+
 '<h2 class="u2h2">'+(d===today()?'今日':jd(d))+'の運動</h2><div class="u2card">'+(td.length?td.map(x=>'<div class="u2kv"><span>'+esc(x.name)+'　'+x.min+'分</span><b>約'+fmt(x.k)+'<small>kcal</small></b></div>').join(''):'<p class="u2sub2" style="margin:0">まだ記録がありません。</p>')+'</div></section>'};
BIND.u2exrec=function(){let cus=null;const pick=()=>{const v=$i('u2xs').value;if(v==='other')return cus;if(v==='')return null;const x=EXL[+v];return {name:x[0],mets:x[1]}};
 const upd=()=>{const p=pick(),m=u2num($i('u2xm').value),e=$i('u2xp');if(!exW()){e.textContent='体重を記録すると、消費カロリーの目安が出ます。';return}e.textContent=p&&m>0?p.mets+'メッツ × 体重'+exW()+'kg × '+m+'分 → 約'+exK(p.mets,m)+'kcal':''};
 $i('u2xd').onchange=e=>{const v=e.target.value;U2.exd=v&&v<=today()?v:today();U2.exs=$i('u2xs').value;show('u2exrec')};
 $i('u2xs').onchange=()=>{$i('u2xo').hidden=$i('u2xs').value!=='other';upd()};$i('u2xm').oninput=upd;
 $i('u2xai').onclick=async()=>{const b=$i('u2xai'),n=$i('u2xn').value.trim();if(!n){$i('u2xao').textContent='運動の名前を入力してください。';return}b.disabled=true;$i('u2xao').textContent='探しています…';try{const r=await run('aiMets',TOKEN,n);cus={name:n+'（'+r.name+'として計算）',mets:r.mets};$i('u2xao').textContent='「'+r.name+'」（'+r.mets+'メッツ）として計算します。'}catch(e){cus=null;$i('u2xao').textContent=errMsg(e)}b.disabled=false;upd()};
 $i('u2xsv').onclick=()=>{const p=pick(),m=u2num($i('u2xm').value);if(!p)return u2err($i('u2xs').value==='other'?'「近い運動を探す」を押してください。':'運動を選んでください。');if(!(m>0&&m<=600))return u2err('時間を分で入力してください（例：30）。');
  exs.push({id:'x'+Date.now(),date:U2.exd||today(),name:p.name,mets:p.mets,min:Math.round(m),k:exW()?exK(p.mets,m):0});sv('eb_ex',exs);U2.exs='';show('u2exrec');u2toast(p.name.replace(/（.*$/,'')+' '+Math.round(m)+'分を記録しました')};upd();
};

// ---- 食事の編集（日付・区分・料理名・数字 → 保存）。履歴の「編集する」から ----
VIEWS.u2medit=function(){U2.prev='u2medit';const m=meals.find(x=>String(x.id)===String(U2.eid));if(!m)return top_('食事を編集する','u2hist')+'<section class="u2pad"><div class="u2card u2empty">この記録は見つかりませんでした。</div></section>';
 if(Array.isArray(m.it)&&m.it.length){if(!U2.me||U2.me.id!==m.id)U2.me={id:m.id,d:m.date,t:m.type,n:m.name,L:JSON.parse(JSON.stringify(m.it))};const E=U2.me;
  return top_('食事を編集する','u2hist')+'<section class="u2pad u2form"><div class="u2card u2list u2plist">'+E.L.map((x,i)=>u2icard(x,i,'h')).join('')+'</div><div class="u2card u2tot" id="u2htot">'+u2totIn(u2itot(E.L))+'</div>'+fld('u2ed','日付',E.d,{type:'date',max:today()})+
  '<div class="u2lab">食事の種類</div><div class="u2seg" role="radiogroup">'+Object.keys(TY).map(k=>'<button type="button" role="radio" aria-checked="'+(k===E.t)+'" data-t="'+k+'" class="'+(k===E.t?'on':'')+'">'+TY[k]+'</button>').join('')+'</div>'+fld('u2en','食べたもの',E.n,{im:'text'})+
  '<div id="u2msg" class="u2err" role="alert"></div><div class="u2foot u2fst"><button type="button" id="u2esv" class="u2b1 u2big">保存する</button></div></section>'}
 return top_('食事を編集する','u2hist')+'<section class="u2pad u2form">'+fld('u2ed','日付',m.date,{type:'date',max:today()})+
 '<div class="u2lab">食事の種類</div><div class="u2seg" role="radiogroup">'+Object.keys(TY).map(k=>'<button type="button" role="radio" aria-checked="'+(k===m.type)+'" data-t="'+k+'" class="'+(k===m.type?'on':'')+'">'+TY[k]+'</button>').join('')+'</div>'+
 fld('u2en','食べたもの',m.name,{im:'text'})+fld('u2ek','カロリー',m.k,{unit:'kcal',im:'numeric'})+fld('u2ep','たんぱく質',m.p,{unit:'g'})+fld('u2ef','脂質',m.f,{unit:'g'})+fld('u2ec','炭水化物',m.c,{unit:'g'})+
 '<p class="u2sub2">カロリーは推定値です。量を変えたときは、数字も合わせて直してください。</p><div id="u2msg" class="u2err" role="alert"></div><div class="u2foot u2fst"><button type="button" id="u2esv" class="u2b1 u2big">保存する</button></div></section>'};
BIND.u2medit=function(){const m0=meals.find(x=>String(x.id)===String(U2.eid));
 if(m0&&U2.me&&U2.me.id===m0.id&&Array.isArray(m0.it)&&m0.it.length){const E=U2.me;
  u2ibind(E.L,'h',{tot:'u2htot',view:'u2medit'});
  $i('u2ed').onchange=e=>{E.d=e.target.value};$i('u2en').oninput=e=>{E.n=e.target.value};
  document.querySelectorAll('.u2seg button').forEach(b=>b.onclick=()=>{E.t=b.dataset.t;document.querySelectorAll('.u2seg button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)})});
  $i('u2esv').onclick=()=>{const m=meals.find(x=>String(x.id)===String(E.id));if(!m)return;const d=$i('u2ed').value,n=$i('u2en').value.trim();
   if(!d||d>today())return u2err('今日までの日付を選んでください。');if(!n)return u2err('食べたものを入力してください。');const bad=u2ichk(E.L);if(bad>=0){const f=$i('u2iqh'+bad);if(f)f.focus();return u2err('食べた量を確認してください。')}
   const t=u2itot(E.L);Object.assign(m,{date:d,type:E.t,name:n.slice(0,80),k:Math.round(t.k),p:r1x(t.p),f:r1x(t.f),c:r1x(t.c),est:t.e,it:u2icomp(E.L)});if(t.mi)m.mi=t.mi;else delete m.mi;
   sv(K.meals,meals);U2.me=null;U2.hd=d;U2.op=m.id;u2back('u2hist');setTimeout(()=>u2toast('「'+m.name+'」を直しました'),50)};return}
 let t=(m0||{}).type;
 document.querySelectorAll('.u2seg button').forEach(b=>b.onclick=()=>{t=b.dataset.t;document.querySelectorAll('.u2seg button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)})});
 const s=$i('u2esv');if(s)s.onclick=()=>{const m=meals.find(x=>String(x.id)===String(U2.eid));if(!m)return;const d=$i('u2ed').value,n=$i('u2en').value.trim(),k=u2num($i('u2ek').value),p=u2num($i('u2ep').value),f=u2num($i('u2ef').value),c=u2num($i('u2ec').value);
  if(!d||d>today())return u2err('今日までの日付を選んでください。');if(!n)return u2err('食べたものを入力してください。');if(![k,p,f,c].every(x=>x>=0&&x<10000))return u2err('数字を正しく入力してください。');
  Object.assign(m,{date:d,type:t,name:n.slice(0,80),k:Math.round(k),p:r1x(p),f:r1x(f),c:r1x(c)});sv(K.meals,meals);U2.hd=d;U2.op=m.id;u2back('u2hist');setTimeout(()=>u2toast('「'+m.name+'」を直しました'),50)}};

// ---- 写真で記録：撮った／選んだ写真を読み取り → 食事内容の確認 → 保存 ----
VIEWS.u2phres=function(){U2.prev='u2phres';const R=U2.ph||{};
 if(R.busy)return top_('写真から計算','home')+'<section class="u2pad">'+u2phImgs(R)+'<div class="u2card u2wait"><span class="u2spin"></span><div><b>AIが写真を読み取り中です</b><p class="u2sub2" style="margin:4px 0 0">10〜20秒ほどお待ちください。画面はこのままで大丈夫です。</p></div></div></section>';
 if(R.err)return top_('写真を読み取れませんでした','home')+'<section class="u2pad">'+u2phImgs(R)+'<div class="u2card"><p class="u2sub2" style="margin:0">'+esc(R.err)+'</p></div><div class="u2foot">'+(R.retry?'<button type="button" class="u2b1 u2big" onclick="u2phRetry()">もう一度読み取る</button>':'')+'<button type="button" class="'+(R.retry?'u2b2':'u2b1')+' u2big" onclick="u2photo()">もう一度撮る</button><button type="button" class="u2b2 u2big" onclick="u2album()">アルバムから選ぶ</button><button type="button" class="u2b2 u2big" onclick="show(\'u2txt\')">文字で記録する</button></div></section>';
 R.items=(R.items||[]).map(x=>{if(x&&x.b)return x;const lb=/ラベル|栄養成分/.test(String(x.src||'')),g=+x.g>0?+x.g:0;const y=u2mk({name:x.name,k:+x.k,p:+x.p||0,f:+x.f||0,c:+x.c||0,src:lb?'l':'e',q:g||1,u:g?'g':'人前',ph:x.ph,st:lb?String(x.src||''):''});if(+x.q>0&&+x.q0>0)y.q=y.q0*(+x.q)/(+x.q0);return y});
 const it=R.items,bad=it.some(x=>{const k=x.b.k;return k==null||!Number.isFinite(k)||k<=0}),s=u2itot(it);
 if(!R.d||R.d>today())R.d=today();if(!R.t)R.t=curType();
 return top_('食事内容の確認','home')+'<section class="u2pad u2form">'+u2phImgs(R)+
 '<div class="u2card u2list u2plist">'+it.map((x,i)=>u2icard(x,i,'p')).join('')+'</div>'+
 (bad?'<div class="u2card u2warnc"><b>量やカロリーを読み取れなかった料理があります</b><p class="u2sub2">量を確認して直すか、文字で記録してください。0kcalのまま保存はできません。</p></div>':'')+(R.note?'<p class="u2sub2">'+esc(R.note)+'</p>':'')+
 '<div class="u2card u2tot" id="u2ptot">'+(bad?'<div class="u2totk"><span class="u2lb">合計</span><span class="u2n44">未確定</span></div>':u2totIn(s))+'</div>'+
 fld('u2pd','日付',R.d,{type:'date',max:today()})+'<div class="u2lab">食事の種類</div><div class="u2seg" role="radiogroup">'+Object.keys(TY).map(k=>'<button type="button" role="radio" aria-checked="'+(k===R.t)+'" data-t="'+k+'" class="'+(k===R.t?'on':'')+'">'+TY[k]+'</button>').join('')+'</div>'+
 fld('u2pn','料理名',R.name||it.map(x=>x.n).join('、').slice(0,80),{im:'text'})+
 '<div id="u2msg" class="u2err" role="alert"></div>'+(bad?'<div class="u2foot u2fst"><button type="button" class="u2b1 u2big" style="width:100%" onclick="U2.txt={d:null,t:null,n:\''+esc(it.map(x=>x.n).join('、')).replace(/'/g,'')+'\'};show(\'u2txt\')">文字で記録する</button><button type="button" class="u2b2 u2big" style="width:100%" onclick="u2photo()">撮り直す</button><button type="button" id="u2psv" class="u2b2 u2big" style="width:100%" disabled aria-disabled="true">この内容で保存（量を確認してください）</button></div>':'<div class="u2foot u2fst u2fcol"><button type="button" id="u2psv" class="u2b1 u2big">この内容で保存</button><button type="button" class="u2b2 u2big" onclick="'+(R.urls?'u2album()':'u2photo()')+'">'+(R.urls?'写真を選び直す':'撮り直す')+'</button></div>')+'</section>'};
BIND.u2phres=function(){const R=U2.ph||{};if(R.busy||R.err||!R.items)return;
 const sum=()=>u2itot(R.items),nmAuto=!R.name,nmSync=()=>{if(nmAuto&&!R.nmT){const e=$i('u2pn');if(e)e.value=R.items.map(x=>x.n).join('、').slice(0,80)}};
 u2ibind(R.items,'p',{tot:'u2ptot',view:'u2phres',chg:nmSync});
 $i('u2pd').onchange=e=>{const v=e.target.value;R.d=v&&v<=today()?v:today()};$i('u2pn').oninput=e=>{R.name=e.target.value;R.nmT=1};
 document.querySelectorAll('.u2seg button').forEach(b=>b.onclick=()=>{R.t=b.dataset.t;document.querySelectorAll('.u2seg button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)})});
 $i('u2psv').onclick=()=>{const n=($i('u2pn').value||'').trim(),s=sum();if(!n)return u2err('料理名を入力してください。');if(!(s.k>0)||u2ichk(R.items)>=0||R.items.some(x=>x.b.k==null))return u2err('量を確認してください。カロリーが0のままでは保存できません。');const first=!meals.length;
  const m={id:'m'+Date.now(),date:R.d||today(),name:n.slice(0,80),type:R.t||curType(),k:Math.round(s.k),p:r1x(s.p),f:r1x(s.f),c:r1x(s.c),est:s.e,it:u2icomp(R.items)};if(s.mi)m.mi=s.mi;
  meals.push(m);sv(K.meals,meals);evt(first?'save_first':'save');evt('photo_save');U2.last=m;U2.ph=null;
  if(first||!(goal&&goal.k))show('u2done');else{show('home');u2toast('「'+m.name+'」を'+TY[m.type]+'に保存しました')}}};
async function u2photoRun(f){
 const url=URL.createObjectURL(f);U2.ph={busy:1,url:url};show('u2phres');
 const shrink=()=>new Promise((ok,ng)=>{const im=new Image();im.onload=()=>{const m=896,sc=Math.min(1,m/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*sc);cv.height=Math.round(im.height*sc);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);ok(cv.toDataURL('image/jpeg',0.75).split(',')[1])};im.onerror=ng;im.src=url});
 try{const b=await shrink();const r=await run('aiPhoto',TOKEN,b,'image/jpeg','','','');
  if(!r||!r.items||!r.items.length){U2.ph={err:'食べ物を見つけられませんでした。別の角度から撮るか、食べたものを文字で入力してください。',url:url}}
  else U2.ph={url:url,items:r.items.map(x=>Object.assign({},x,{q0:x.g>0?x.g:1,q:x.g>0?x.g:1})),note:r.note||'',d:today(),t:curType()};evt('photo_ok');
 }catch(e){const m=String(e&&e.message||'').replace(/^Error:\s*/,'');if(/^PLAN:/.test(m)){U2.ph=null;show('u2lim');return}U2.ph={err:errMsg(e),url:url}}
 if(U2.v==='u2phres')show('u2phres');
}


// ==== 12/1 ChatGPTの見本 01修正版〜05修正版（ホーム・プラン・記録・目標と設定・PFC・週ごとの目標・候補一覧・お知らせ・コメント）どおりに作り直す ====
Object.assign(IC,{
img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/>',
dna:'<path d="M7 3c0 6 10 6 10 12v6M17 3c0 6-10 6-10 12v6M8 7h8M8 17h8"/>',
users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 15c3 0 5 2 5 5"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7v.5m0 3h.01"/>',
run:'<circle cx="15" cy="4.5" r="2"/><path d="m6 21 3-6 3 2 1-5 3 3h3M8 11l3-3 3 1"/>',
flag:'<path d="M5 21V4m0 0h11l-2 4 2 4H5"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="m4 20 16-16"/>',
pie:'<path d="M12 3a9 9 0 1 0 9 9h-9Z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15Z"/>',
leg:'<path d="M14 4a5 5 0 0 1 2 9l-5 5a2 2 0 1 1-3-3l5-5a5 5 0 0 1 1-6Z"/>',
drop:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11Z"/>',
bowl:'<path d="M3 11h18a9 9 0 0 1-18 0Zm6-4c0-2 6-2 6 0"/>',
doc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h4"/>',
minus:'<path d="M5 12h14"/>',plus:'<path d="M12 5v14M5 12h14"/>'});
const TYI={b:'bowl',l:'meal',d:'bowl',s:'meal'};
const lrow=(icn,t,f,r)=>'<button type="button" class="u2lr2" onclick="'+f+'">'+(icn?'<span class="u2lri">'+ic(icn)+'</span>':'')+'<span class="u2lrt">'+t+'</span>'+(r?'<b class="u2lrv">'+r+'</b>':'')+ic('next',20)+'</button>';

function u2stg(td){const ms=meals.filter(m=>m.date===td),w=ld('eb_w',{})||{},ex=(ld('eb_ex',[])||[]).filter(x=>x&&x.date===td);
 const cell=(lb,on,go,off)=>'<button type="button" class="u2st'+(on?' on':'')+'" onclick="'+go+'" aria-label="'+lb+' '+(on?'記録済み':off)+'">'+ic(on?'check':'plus',20)+'<span><b>'+lb+'</b><small>'+(on?'記録済み':off)+'</small></span></button>';
 const hs="U2.hm=0;U2.hd='"+td+"';show('u2hist')";
 return '<div class="u2stg">'+[['b','朝食','記録する'],['l','昼食','記録する'],['d','夕食','記録する'],['s','間食','食べたときに']].map(x=>{const on=ms.some(m=>m.type===x[0]);return cell(x[1],on,on?hs:"U2.txt.d='"+td+"';U2.txt.t='"+x[0]+"';show('u2txt')",x[2])}).join('')+'</div><div class="u2stg">'+
 cell('体重',w[td]!=null&&w[td]!=='',"U2.wd='"+td+"';show('u2wrec')",'記録する')+cell('運動',ex.length>0,"U2.exd='"+td+"';show('u2exrec')",'運動したときに')+'</div>'}
// ---- ホーム（01修正版：今日の数字と週のゴールを1枚に → 記録 → 今日の食事 → 新改の今日の食事 → 体脂肪率 → 遺伝子検査・紹介・ヘルプ） ----
VIEWS.u2home=function(){
 U2.prev='home';const td=today(),t=dayTot(td),g=goal&&goal.k?goal:null,pl=(typeof planSum==='function'?planSum():{})||{},P=prem(),st=stTick();
 const left=g?Math.round(g.k-t.k-(pl.k||0)):null;
 /* 12/2 今日の数字：残りを大きく・小さい円・PFCは「あと何g」と細いバー（ChatGPT仕様・新改さん承認） */
 const r1g=v=>{const x=Math.round((+v||0)*10)/10;return (x%1===0?x.toFixed(0):x.toFixed(1))};
 const kOver=left!=null&&left<0,kFr=g?Math.max(0,Math.min(1,(g.k-left)/g.k)):0;
 const ring=g?'<svg class="u2rg" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16" fill="none" stroke="#DCE7DF" stroke-width="4"/><circle cx="18" cy="18" r="16" fill="none" stroke="'+(kOver?'#875000':'#096347')+'" stroke-width="4" stroke-linecap="butt" stroke-dasharray="'+(kOver?100.53:(kFr*100.53).toFixed(2))+' 100.53" transform="rotate(-90 18 18)"/></svg>':'';
 const topv=g?(kOver?'<div class="u2kl">目安を超えた量</div><div class="u2kv2 ov">'+fmt(-left)+'<small>kcal</small></div>':left===0?'<div class="u2kl">今日の残り</div><div class="u2kv2 u2eq">目安と同じ</div>':'<div class="u2kl">今日の残り</div><div class="u2kv2">'+fmt(left)+'<small>kcal</small></div>'):'<div class="u2kl">食べた量</div><div class="u2kv2">'+fmt(t.k)+'<small>kcal</small></div>';
 const nums='<div class="u2ktop"><h2 class="u2ct">今日の数字</h2>'+(g?'<button type="button" class="u2kbox" onclick="show(\'u2cal\')" aria-label="カロリーの目安を確認・変更する">'+ring+'<span class="u2kt">'+topv+'</span></button>':'<div class="u2kbox">'+topv+'</div>')+'</div>';
 const PF=[['たんぱく質',t.p,goal&&goal.p,1],['脂質',t.f,goal&&goal.f],['炭水化物',t.c,goal&&goal.c]];
 const pfc='<div class="u2pr">'+PF.map(function(x){const a=Math.round((+x[1]||0)*10)/10,G=+x[2]>0?Math.round(+x[2]):0;
  if(!G)return '<div class="u2pri"><div class="u2prh"><span class="u2prl">'+x[0]+'</span><span class="u2prv">'+r1g(a)+' g</span></div></div>';
  const d=Math.round((G-a)*10)/10,pct=Math.max(0,Math.min(100,a/G*100));
  if(x[3]&&d<=0)return '<div class="u2pri"><div class="u2prh"><span class="u2prl">'+x[0]+'</span><span class="u2prv ok">'+ic('check',14)+'目標達成</span></div><div class="u2prb ok" role="img" aria-label="'+x[0]+' 目標達成"><i style="width:100%"></i></div></div>';
  const ov=d<0,tx=d===0?'目標と同じ':ov?r1g(-d)+' g 超過':'あと'+r1g(d)+' g';
  return '<div class="u2pri"><div class="u2prh"><span class="u2prl">'+x[0]+'</span><span class="u2prv'+(ov?' ov':'')+'">'+tx+'</span></div><div class="u2prb'+(ov?' ov':'')+'" role="img" aria-label="'+x[0]+' '+tx.replace(/ /g,'')+'"><i style="width:'+(ov||d===0?100:pct)+'%"></i></div></div>'}).join('')+'</div>';
 const dRow=(l,a,G,u)=>'<div class="u2dr"><span>'+l+'</span><span>'+a+(G?' / 目標 '+G:'')+' '+u+'</span></div>';
 const det='<div class="u2det"'+(U2.pfo?'':' hidden')+'>'+dRow('カロリー',fmt(t.k),g?fmt(g.k):'','kcal')+PF.map(x=>dRow(x[0],r1g(x[1]),+x[2]>0?fmt(Math.round(+x[2])):'','g')).join('')+(pl.k?'<p class="u2sub2" style="margin:6px 0 0">今日の予定の約'+fmt(pl.k)+'kcalを先に引いています</p>':'')+'</div>';
 const dbtn='<button type="button" class="u2dbtn" aria-expanded="'+(U2.pfo?'true':'false')+'" onclick="U2.pfo=!U2.pfo;const d=this.previousElementSibling;d.hidden=!U2.pfo;this.setAttribute(\'aria-expanded\',U2.pfo);this.firstChild.textContent=U2.pfo?\'食べた量と目標を閉じる\':\'食べた量と目標を見る\'"><span>'+(U2.pfo?'食べた量と目標を閉じる':'食べた量と目標を見る')+'</span>'+ic('next',16)+'</button>';
 let lines='';const pl2=(typeof myPlan==='function')?myPlan():null,c=pl2&&pl2.current;
 if(c){const ar=pl2.dir<0?'未満':'超え',ds=Object.keys(wts||{}).filter(d=>d>=c.start&&d<=td).sort(),lw=ds.length?+wts[ds[ds.length-1]]:null,dist=c.ok?'達成！':(lw==null?'今週の体重を記録しましょう':'あと'+r1h(Math.max(0,pl2.dir<0?lw-c.clear:c.clear-lw)).toFixed(1)+' kg');
  lines+='<button type="button" class="u2gl" onclick="show(\'u2goalw\')"><b>今週のゴール</b><span>'+c.target+' kg'+ar+'（'+dist+'）</span></button>'}
 {const sl=stLine(st,stWeek()),k=sl.indexOf('：');lines+='<div class="u2gl u2gl0"><b>'+(k>0?sl.slice(0,k):'今日の一歩')+'</b><span>'+(k>0?sl.slice(k+1):sl)+'</span></div>'}
 let badge='';try{if(pl.k){const n=planGet().map(id=>(PSTY.find(x=>x[0]===id)||[])[1]).concat(BOOT.busyRes&&BOOT.busyRes.k?[BOOT.busyRes.n]:[]).filter(Boolean).join('・');badge='<button type="button" class="u2gl" onclick="u2grp(\'plan\')"><b>今日の予定</b><span>'+esc(n)+'</span></button>'}}catch(e){}
 const setg=g?'':'<button type="button" class="u2line u2lineg" onclick="show(\'u2cal\')"><span>今日の残りがわかるようにする</span>'+ic('next',18)+'</button>';
 const card='<div class="u2card u2sum u2sum2">'+nums+pfc+det+dbtn+setg+'</div>';
 const gls='<div class="u2gls" id="u2gls">'+lines+badge+'</div>';
 // 段階3：昨日の確認・この日の記録を終える
 let fin='';const y=addDay(td,-1);
 if(st.lv===3&&g){if(meals.some(m=>m.date===y)&&st.done.indexOf(y)<0&&st.skip!==y)fin='<div class="u2card"><b>昨日の食事は、これですべて記録できましたか？</b><div class="u2acts"><button type="button" class="u2b1" onclick="u2stDone(\''+y+'\')">すべて記録した</button><button type="button" class="u2b2" onclick="U2.hm=0;U2.hd=\''+y+'\';show(\'u2hist\')">まだ追加する</button><button type="button" class="u2b2" onclick="u2stSkip(\''+y+'\')">あとで</button></div></div>';
  if(meals.some(m=>m.date===td)&&st.done.indexOf(td)<0)fin+='<button type="button" class="u2b2 u2big" onclick="u2stDone(\''+td+'\')">この日の記録を終える</button>'}
 const prm=P?'<button type="button" id="u2ph" class="u2b1 u2big u2main">'+ic('cam')+'<span>写真で記録</span></button>':'<button type="button" class="u2b1 u2big u2main" onclick="show(\'u2txt\')">'+ic('pen')+'<span>文字で記録</span></button>';
 const tag=P?'':'<em class="u2tag">プレミアム</em>';
 const list='<div class="u2card u2list2">'+(P?'':lrow('cam','写真で記録'+tag,'u2photo()'))+lrow('img','アルバムから選ぶ'+tag,'u2album()')+(P?lrow('pen','文字で記録',"show('u2txt')"):'')+lrow('scale','体重を記録',"show('u2wrec')")+(g?lrow('meal','次に食べるものを探す',"u2evt('next_tap');show('u2next')"):'')+'</div>';
 const ms=meals.filter(m=>m.date===td),ord={b:0,l:1,d:2,s:3},types=Object.keys(TY).filter(k=>ms.some(m=>m.type===k)).sort((a,b)=>ord[a]-ord[b]);
 const meal='<div class="u2card"><h2 class="u2ct">今日の記録</h2>'+u2stg(td)+(types.length?types.map(k=>{const kk=ms.filter(m=>m.type===k).reduce((a,m)=>a+(+m.k||0),0);return '<button type="button" class="u2lr2" onclick="U2.hm=0;U2.hd=\''+td+'\';show(\'u2hist\')"><span class="u2lri">'+ic(TYI[k]||'meal')+'</span><span class="u2lrt">'+TY[k]+'</span><b class="u2lrv">'+fmt(kk)+' <small>kcal</small></b>'+ic('next',20)+'</button>'}).join('')+'<button type="button" class="u2more" onclick="U2.hm=0;U2.hd=\''+td+'\';show(\'u2hist\')">今日の食事をすべて見る'+ic('next',18)+'</button>':'<p class="u2sub2" style="margin:0">まだ記録がありません。</p>')+'</div>';
 let shk='';try{const S=BOOT.shk;if(S&&S.on&&(S.today||[]).length){shk='<div class="u2card"><h2 class="u2ct">新改の今日の食事</h2>'+S.today.slice().sort((a,b)=>(ord[a.t]||0)-(ord[b.t]||0)).map(x=>'<div class="u2lr2 u2lrs"><span class="u2lri">'+ic('bowl')+'</span><span class="u2lrt">'+esc(x.n)+'</span><b class="u2lrv">'+fmt(x.k)+' <small>kcal</small></b></div>').join('')+(S.memo?'<p class="u2sub2">新改のひと言：'+esc(S.memo)+'</p>':'')+'</div>'}}catch(e){}
 let bf='';try{const B=ld('eb_bf',{})||{},bd=Object.keys(B).sort().pop();if(bd)bf='<button type="button" class="u2card u2bf" onclick="show(\'u2fat\')"><span><b class="u2ct">前回の体脂肪率</b><small>'+jd(bd)+'</small></span><span class="u2n30">'+B[bd]+'<small>%</small></span></button>'}catch(e){}
 let msg='';try{if((BOOT.msgs||[]).length)msg='<div class="u2card u2list2">'+lrow('cmt','トレーナーから新着メッセージ','cmtOpen()')+'</div>'}catch(e){}
 const foot='<div class="u2card u2list2">'+lrow('dna','遺伝子検査',"show('u2gene')")+lrow('users','友だちに紹介する',"show('u2ref')")+lrow('help','ヘルプ・サポート',"show('u2help')")+'</div><p class="u2sub2 u2center">カロリーは推定値です</p>';
 setTimeout(function(){try{const bt=document.querySelector('#u2v .u2main')||document.querySelector('.u2main'),gl=document.getElementById('u2gls');if(!bt||!gl)return;const mn=bt.closest('main'),nv=document.getElementById('u2nav');let lim=window.visualViewport?visualViewport.height:innerHeight;if(mn)lim=Math.min(lim,mn.getBoundingClientRect().bottom);else if(nv)lim-=nv.getBoundingClientRect().height;if(bt.getBoundingClientRect().bottom>lim){gl.parentNode.insertBefore(bt,gl);if(bt.getBoundingClientRect().bottom>lim){const cd=document.querySelector('.u2sum2'),pr=cd&&cd.querySelector('.u2pr');if(cd&&pr){const box=document.createElement('div');box.className='u2card u2pfc2';[pr,cd.querySelector('.u2det'),cd.querySelector('.u2dbtn')].forEach(x=>{if(x)box.appendChild(x)});bt.parentNode.insertBefore(box,bt.nextSibling);cd.insertAdjacentElement('afterend',bt);cd.classList.add('u2split')}}}}catch(e){}},0);
 return '<section class="u2pad">'+celBox(st)+card+gls+fin+prm+list+meal+shk+bf+msg+foot+'</section>';
};

// ---- プラン（01修正版：プランのカード → プレミアムで使える機能のタイル） ----
VIEWS.u2plan=function(){
 U2.prev='u2plan';const p=subPlan(),P=prem();
 const mdj=s=>s?(+String(s).slice(5,7))+'月'+(+String(s).slice(8,10))+'日':'';
 const st=P?(p.why==='trial'?'無料お試し中':'やせるバディプレミアム'):'無料プラン';
 const rows=P&&p.why==='trial'&&p.until?'<div class="u2kv"><span>無料期間の終了</span><b>'+mdj(p.until)+'</b></div><div class="u2kv"><span>初回請求日</span><b>'+mdj(addDay(String(p.until).slice(0,10),1))+'</b></div>':'';
 const F=[['cam','写真で記録',"u2photo()"],['fq','これ食べていい？',"U2.okb='u2plan';show('u2ok')"],['cal','今日の予定',"u2grp('plan')"],['dine','外食ナビ',"u2grp('navi')"],['ai','バディAI相談',"show('tk')"],['cmt','週1コメント',"U2.ck='weekly';show('u2cmt')"],['trend','月1レポート',"U2.ck='monthly';show('u2cmt')"],['recipe','MYレシピ',"recOpen()"],['video','トレーニング動画',"u2vid()"]];
 return '<section class="u2pad"><div class="u2pcard"><h2>'+st+'</h2>'+
 (P?rows+'<div class="u2kv"><span>月額</span><b>280<small>円</small></b></div><button type="button" class="u2b2 u2big" onclick="myPage()">解約手続きへ</button><p class="u2sub2">解約後も記録は残ります</p>':'<button type="button" class="u2b1 u2big" onclick="show(\'u2trial\')">'+(p.trialUsed?'月280円のプランを見る':'7日間無料で試す')+'</button><p class="u2sub2">'+(p.trialUsed?'解約後も記録は残ります':'終了後 月280円')+'</p>')+'</div>'+
 '<h2 class="u2h2">'+(P?'プレミアムの機能':'プレミアムで使える機能')+'</h2><div class="u2grid">'+F.map(f=>'<button type="button" class="u2tile" onclick="'+(P?f[2]:"show('u2trial')")+'">'+(P?'':'<span class="u2lk">'+ic('lock',18)+'</span>')+ic(f[0],32)+'<span>'+f[1]+'</span></button>').join('')+'</div></section>';
};

// ---- 記録（02：日付 → いつもの表示／新しい表示 → 体重・食事・運動 → 今日食べたもの） ----
VIEWS.u2rec=function(){U2.prev='u2rec';const d=U2.rd&&U2.rd<=today()?U2.rd:today();U2.rd=d;let mode='list';try{mode=localStorage.getItem('u2recv')||'list'}catch(e){}
 const go=[['scale','体重を記録',"U2.wd='"+d+"';show('u2wrec')"],['meal','食事を記録',"U2.txt.d='"+d+"';show('u2txt')"],['run','運動を記録',"U2.exd='"+d+"';show('u2exrec')"]];
 const ms=meals.filter(m=>m.date===d),ord={b:0,l:1,d:2,s:3};
 return top_('記録','home')+'<section class="u2pad"><div class="u2dbar"><button type="button" class="u2ib" aria-label="前の日" onclick="U2.rd=\''+addDay(d,-1)+'\';show(\'u2rec\')">'+ic('back')+'</button><b>'+md(d)+'（'+'日月火水木金土'[new Date(d+'T00:00:00').getDay()]+'）</b><button type="button" class="u2ib" aria-label="次の日" '+(d>=today()?'disabled':'')+' onclick="U2.rd=\''+addDay(d,1)+'\';show(\'u2rec\')">'+ic('next')+'</button></div>'+
 '<div class="u2seg u2seg2">'+[['list','いつもの表示'],['tile','新しい表示']].map(x=>'<button type="button" class="'+(mode===x[0]?'on':'')+'" onclick="try{localStorage.setItem(\'u2recv\',\''+x[0]+'\')}catch(e){}show(\'u2rec\')">'+x[1]+'</button>').join('')+'</div>'+
 (mode==='tile'?'<div class="u2grid u2grid3">'+go.map(x=>'<button type="button" class="u2tile" onclick="'+x[2]+'">'+ic(x[0],32)+'<span>'+x[1]+'</span></button>').join('')+'</div>':'<div class="u2card u2list2">'+go.map(x=>lrow(x[0],x[1],x[2])).join('')+'</div>')+
 '<div class="u2card u2mh"><h2 class="u2mht">'+(d===today()?'今日':md(d))+'食べたもの</h2>'+(ms.length?ms.slice().sort((a,b)=>ord[a.type]-ord[b.type]).map(m=>'<button type="button" class="u2fl" onclick="U2.eid=\''+m.id+'\';show(\'u2medit\')"><b>'+TY[m.type]+'</b><span>'+esc(m.name)+'</span><em>'+fmt(m.k)+' <small>kcal</small></em></button>').join(''):'<p class="u2sub2" style="margin:12px 16px">まだ記録がありません。</p>')+'</div></section>'};

// ---- 目標と設定（02：1日の目標 → 体重の目標・カロリーの目安・PFC・週ごとの目標・体重の公開設定） ----
VIEWS.u2gset=function(){U2.prev='u2gset';const g=goal,pl=(typeof myPlan==='function')?myPlan():null,on=!!(BOOT&&BOOT.wsec);
 return top_('目標と設定','home')+'<section class="u2pad">'+(g?'<div class="u2pcard u2gk"><div class="u2ct">1日の目標</div><div class="u2n44">'+fmt(g.k)+'<small>kcal</small></div><div class="u2pfc3"><span>P <b>'+fmt(g.p)+'</b>g</span><span>F <b>'+fmt(g.f)+'</b>g</span><span>C <b>'+fmt(g.c)+'</b>g</span></div></div>':'<div class="u2card"><p class="u2sub2" style="margin:0">カロリーの目安を入れると、1日の目標が出ます。</p></div>')+
 '<div class="u2card u2list2">'+lrow('scale','体重の目標',"show('u2wgoal')",pl?pl.finalTarget+' kg':'')+lrow('meal','カロリーの目安',"show('u2cal')",g?fmt(g.k)+' kcal':'')+(g?lrow('pie','PFCバランスの調整',"show('u2pfc')"):'')+lrow('cal','週ごとの目標',"show('u2goalw')")+
 '<label class="u2lr2 u2sw"><span class="u2lri">'+ic('eye')+'</span><span class="u2lrt">体重をトレーナーに見せない</span><input type="checkbox" id="u2ws"'+(on?' checked':'')+' role="switch"><i></i></label></div><p id="u2msg" class="u2sub2" role="status"></p></section>'};
BIND.u2gset=function(){const c=$i('u2ws');if(c)c.onchange=async()=>{const v=c.checked;c.disabled=true;$i('u2msg').textContent='保存しています…';try{await run('setWeightSecret',TOKEN,v);BOOT.wsec=v;$i('u2msg').textContent=v?'オンにしました。トレーナーには体重の数字が出ません（目標との差とペースは伝わります）。':'オフにしました。'}catch(e){c.checked=!v;$i('u2msg').textContent=errMsg(e)}c.disabled=false}};

// ---- PFCバランスの調整（03：1日の目標 → 目的 → たんぱく質・脂質・炭水化物 → 保存） ----
const PFCP=[['初期設定',15,25,60],['一般',20,25,55],['減量',30,20,50],['筋肥大',25,20,55],['アスリート（筋力）',25,25,50],['アスリート（持久）',15,20,65]];
VIEWS.u2pfc=function(){U2.prev='u2pfc';const g=goal||{k:0,p:0,f:0,c:0};if(!U2.pf)U2.pf={p:g.p,f:g.f,c:g.c};const v=U2.pf,k=g.k||1,cur=pfcR();
 const row=(id,icn,n,gv,kc)=>'<div class="u2pr"><span class="u2lri">'+ic(icn)+'</span><span class="u2prt"><b>'+n+'</b><small>'+fmt(gv*kc)+' kcal（'+Math.round(gv*kc/k*100)+'%）</small></span><span class="u2unit u2q"><input id="u2p'+id+'" inputmode="numeric" value="'+gv+'" aria-label="'+n+'"><span>g</span></span><span class="u2pm"><button type="button" class="u2ib" aria-label="'+n+'を減らす" onclick="U2.pf.'+id+'=Math.max(0,(+U2.pf.'+id+'||0)-1);show(\'u2pfc\')">'+ic('minus',20)+'</button><button type="button" class="u2ib" aria-label="'+n+'を増やす" onclick="U2.pf.'+id+'=(+U2.pf.'+id+'||0)+1;show(\'u2pfc\')">'+ic('plus',20)+'</button></span></div>';
 return top_('PFCバランスの調整','u2gset')+'<section class="u2pad"><div class="u2pcard u2gk"><div class="u2ct">1日の目標</div><div class="u2n44">'+fmt(g.k)+'<small>kcal</small></div></div>'+
 '<div class="u2chips">'+PFCP.map((x,i)=>'<button type="button" class="'+(cur[0]===x[1]&&cur[1]===x[2]&&cur[2]===x[3]&&U2.pfi==null||U2.pfi===i?'on':'')+'" onclick="U2.pfi='+i+';U2.pf={p:Math.round('+k+'*'+x[1]+'/400),f:Math.round('+k+'*'+x[2]+'/900),c:Math.round('+k+'*'+x[3]+'/400)};show(\'u2pfc\')">'+x[0]+'</button>').join('')+'</div>'+
 '<div class="u2card">'+row('p','leg','たんぱく質',+v.p||0,4)+row('f','drop','脂質',+v.f||0,9)+row('c','bowl','炭水化物',+v.c||0,4)+'</div>'+
 '<p class="u2sub2">合計 '+fmt((+v.p||0)*4+(+v.f||0)*9+(+v.c||0)*4)+' kcal（1日の目標との差が10%以内なら保存できます）</p><div id="u2msg" class="u2err" role="alert"></div><div class="u2foot"><button type="button" id="u2pfsv" class="u2b1 u2big">保存する</button></div></section>'};
BIND.u2pfc=function(){['p','f','c'].forEach(id=>{const e=$i('u2p'+id);if(e)e.onchange=()=>{U2.pf[id]=Math.max(0,Math.round(u2num(e.value)||0));show('u2pfc')}});
 $i('u2pfsv').onclick=()=>{if(!goal)return;const n={k:goal.k,p:+U2.pf.p||0,f:+U2.pf.f||0,c:+U2.pf.c||0};const d=Math.abs(pfcKcal(n)-n.k);if(d>n.k*0.1)return u2err('合計は'+pfcKcal(n)+'kcalで、1日の目標との差が10%を超えています。調整してください。');
  if(U2.pfi!=null){const x=PFCP[U2.pfi];try{localStorage.setItem('eb_pfc',JSON.stringify([x[1],x[2],x[3]]))}catch(e){}}
  goal=n;sv(K.goal,goal);U2.pf=null;U2.pfi=null;u2back('u2gset');setTimeout(()=>u2toast('PFCバランスを保存しました'),50)}};

// ---- 週ごとの目標（03：今週のゴール → 週の一覧で今週を強調 → 体重の目標・ダイエットのペース） ----
VIEWS.u2goalw=function(){U2.prev='u2goalw';const pl=(typeof myPlan==='function')?myPlan():null,c=pl&&pl.current;
 if(!c)return top_('週ごとの目標','home')+'<section class="u2pad"><div class="u2card u2empty">体重の目標を決めると、週ごとのゴールが出ます。</div><button type="button" class="u2b1 u2big" onclick="show(\'u2wgoal\')">体重の目標を決める</button></section>';
 const ar=pl.dir<0?'未満':'超え',ds=Object.keys(wts||{}).filter(d=>d>=c.start&&d<=today()).sort(),lw=ds.length?+wts[ds[ds.length-1]]:null;
 const L=pl.list.filter(x=>x.week>=c.week-2&&x.week<=c.week+2);
 return top_('週ごとの目標','home')+'<section class="u2pad"><div class="u2pcard u2wg"><div class="u2ct">今週のゴール</div><div class="u2wgn">'+ic('flag',40)+'<span class="u2n60">'+c.target+'</span><small>kg'+ar+'</small></div><div class="u2wgs">第'+c.week+'週／全'+pl.weeks+'週　·　'+(c.ok?'達成！':(lw==null?'今週の体重を記録しましょう':'あと '+r1h(Math.max(0,pl.dir<0?lw-c.clear:c.clear-lw)).toFixed(1)+' kg'))+'</div></div>'+
 '<div class="u2card u2tbl"><div class="u2tr u2th"><span>週</span><span>期間</span><span>目標体重</span></div>'+L.map(x=>'<div class="u2tr'+(x.week===c.week?' on':'')+'"><span>第'+x.week+'週</span><span>'+md(x.start)+'〜'+md(x.due)+'</span><span><b>'+x.target+'</b> kg'+ar+'</span></div>').join('')+'</div>'+
 '<div class="u2card u2list2">'+lrow('scale','体重の目標',"show('u2wgoal')",md(pl.endDate)+'までに'+pl.finalTarget+'kg')+lrow('trend','ダイエットのペース',"show('u2pace')")+'</div></section>'};

// ---- 候補一覧（04：今日の残り → 料理名・量・目安kcal・たんぱく質の行）。食事・軽い間食・スイーツ・飲み物 ----
const CAT={meal:'食事',snack:'軽い間食',sweet:'スイーツ',drink:'飲み物'};
VIEWS.u2cand=function(){const k=U2.ck2||'meal';U2.prev='u2cand';let x=null;try{x=sugCtx()}catch(e){}
 if(!x)return top_(CAT[k],'u2sug')+'<section class="u2pad"><div class="u2card u2empty">カロリーの目安を入れると、候補が出ます。</div></section>';
 const L=sugPick(k,x),ai=(typeof sugAI!=='undefined'&&sugAI[k])||null,lim=k==='meal'?x.r.k:x.light;
 U2.cl=L.concat(ai&&ai.items||[]);const it=i=>'<button type="button" class="u2cr" onclick="U2.cdi='+U2.cl.indexOf(i)+';show(\'u2cdet\')"><span class="u2cri">'+ic(k==='drink'?'drop':'bowl',32)+'</span><span class="u2crt"><b>'+esc(i.name)+'</b><small>目安　<em>'+fmt(i.k)+'</em> kcal</small><small>たんぱく質　'+i.p+' g・脂質　'+i.f+' g</small>'+(i.why?'<small>'+esc(i.why)+'</small>':'')+'</span>'+ic('next',20)+'</button>';
 return top_(CAT[k],'u2sug')+'<section class="u2pad"><div class="u2rbar">今日の残り<b>'+fmt(Math.max(0,x.r.k))+'</b>kcal</div>'+
 '<div class="u2card u2clist">'+(L.length?L.map(it).join(''):'<p class="u2sub2" style="margin:0">'+(x.none&&k!=='drink'?'今日は残りがほとんどないので、お休みしましょう。':'今の残りに収まる候補は、リストにありません。')+'</p>')+'</div>'+
 (ai?(ai.loading?'<div class="u2card u2wait"><span class="u2spin"></span><b>AIが考えています…</b></div>':ai.err?'<p class="u2err">'+esc(ai.err)+'</p>':'<h2 class="u2h2">AIのアイデア</h2><div class="u2card u2clist">'+(ai.items.length?ai.items.map(it).join(''):'<p class="u2sub2" style="margin:0">条件に合う案が出ませんでした。</p>')+'</div><p class="u2sub2">栄養値は目安です。商品の裏の表示も確かめてください。</p>'):'')+
 (!x.none&&lim>=30&&!(ai&&ai.loading)?'<button type="button" class="u2b2 u2big" style="width:100%" onclick="u2candAI(\''+k+'\')">AIごはん提案を見る</button>':'')+
 '<p class="u2sub2">候補を押すと、量や栄養の目安を確認できます。</p></section>'};
// 候補の詳細（料理名・量・推定kcal → 食べたら「この食事を記録する」）。本人が確認して保存するまでは食事に加えない
VIEWS.u2cdet=function(){U2.prev='u2cdet';const i=(U2.cl||[])[U2.cdi],k=U2.ck2||'meal';if(!i)return top_('候補の詳細','u2cand')+'<section class="u2pad"><div class="u2card u2empty">候補が見つかりませんでした。</div></section>';
 let x=null;try{x=sugCtx()}catch(e){}const after=x?Math.round(x.r.k-i.k):null;
 return top_('候補の詳細','u2cand')+'<section class="u2pad"><div class="u2card"><div class="u2cdh"><span class="u2cri">'+ic(k==='drink'?'drop':'bowl',40)+'</span><h2 class="u2ct">'+esc(i.name)+'</h2></div>'+
 '<div class="u2kv"><span>推定カロリー</span><b>'+fmt(i.k)+'<small>kcal</small></b></div><div class="u2pfc u2pfcl">'+[['たんぱく質',i.p],['脂質',i.f],['炭水化物',i.c]].map(y=>'<div><div class="u2lb">'+y[0]+'</div><div class="u2n22">'+fmt1(y[1])+'<small>g</small></div></div>').join('')+'</div>'+(i.why?'<p class="u2sub2">'+esc(i.why)+'</p>':'')+'</div>'+
 (after!=null?'<div class="u2rbar">食べたあとの今日の残り<b>'+fmt(after)+'</b>kcal</div>':'')+'<p class="u2sub2">カロリーは推定値です。食べたあとに記録してください。</p>'+
 '<div class="u2foot"><button type="button" class="u2b1 u2big" onclick="U2.txt={d:null,t:null,n:\''+esc(i.name).replace(/'/g,'')+'\'};show(\'u2txt\')">この食事を記録する</button><button type="button" class="u2b2 u2big" onclick="u2back(\'u2cand\')">候補の一覧に戻る</button></div></section>'};
window.u2candAI=function(k){try{sugMore(k)}catch(e){return}show('u2cand');let n=0;const t=setInterval(()=>{const a=sugAI[k];if(!a||!a.loading||++n>120){clearInterval(t);if(U2.v==='u2cand')show('u2cand')}},500)};
const _u2grp=window.u2grp;window.u2grp=function(k){if(CAT[k]&&goal){U2.ck2=k;show('u2cand');return}_u2grp(k)};

// ---- お知らせ（05修正版：日付・見出し・本文） ----
VIEWS.u2news=function(){U2.prev='u2news';const n=BOOT.notices||[],m=U2.newsM||[];
 return top_('お知らせ','home')+'<section class="u2pad"><div class="u2card u2news">'+
 m.map(x=>'<article><div class="u2nd">'+esc(x.at||'')+'</div><h2>トレーナーから</h2><p>'+esc(x.text)+'</p></article>').join('')+
 n.map(x=>'<article><div class="u2nd">'+esc(x.at||'')+'</div><h2>'+esc(x.title||'')+'</h2><p>'+esc(x.text||'')+'</p></article>').join('')+
 (!m.length&&!n.length?'<p class="u2sub2" style="margin:0">お知らせはありません。</p>':'')+'</div></section>'};
window.u2newsOpen=function(){const n=BOOT.notices||[],m=BOOT.msgs||[];U2.newsM=m.slice();try{if(n.length)localStorage.setItem('eb_ntc',n[0].id)}catch(e){}if(m.length){BOOT.msgs=[];run('readMessages',TOKEN).catch(()=>{})}const b=document.getElementById('bellB');if(b){const d=b.querySelector('span');if(d)d.remove()}show('u2news')};
setInterval(function(){const b=document.getElementById('bellB');if(b&&isUi2()&&!b.dataset.u2n){b.dataset.u2n='1';b.onclick=u2newsOpen}},500);

// ---- コメント・レポート（05修正版：週1コメント／月1レポートを切り替え → 最新を読みやすく → 過去のコメント） ----
const u2dj=d=>{const m=String(d||'').match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);return m?m[1]+'年'+(+m[2])+'月'+(+m[3])+'日':String(d||'')};
const u2paras=t=>String(t||'').split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean).map(p=>'<p>'+esc(p)+'</p>').join('');
VIEWS.u2cmt=function(){U2.prev='u2cmt';const k=U2.ck||'weekly',L=(BOOT.hist||[]).filter(x=>(x.kind||'weekly')===k).slice().sort((a,b)=>String(b.at||'')<String(a.at||'')?-1:1),a=L[0],old=L.slice(1);
 return top_('コメント・レポート','home')+'<section class="u2pad u2cmtv"><div class="u2seg u2seg2">'+[['weekly','週1コメント'],['monthly','月1レポート']].map(x=>'<button type="button" class="'+(k===x[0]?'on':'')+'" onclick="U2.ck=\''+x[0]+'\';U2.cold=0;show(\'u2cmt\')">'+x[1]+'</button>').join('')+'</div>'+
 (a?'<div class="u2card u2mh"><div class="u2cmh">'+ic('doc')+'<span>'+esc(u2dj(a.at))+'</span><h2>'+(k==='weekly'?'今週の振り返り':'今月の振り返り')+'</h2></div><div class="u2cmb">'+u2paras(a.text)+'</div></div>':'<div class="u2card u2empty">'+(k==='weekly'?'週1コメント':'月1レポート')+'はまだ届いていません。</div>')+
 (old.length?(U2.cold?'<h2 class="u2h2">過去の'+(k==='weekly'?'コメント':'レポート')+'</h2>'+old.map(x=>'<div class="u2card"><div class="u2nd">'+esc(u2dj(x.at))+'</div><div class="u2cmb">'+u2paras(x.text)+'</div></div>').join(''):'<div class="u2card u2list2">'+lrow('','過去の'+(k==='weekly'?'コメント':'レポート')+'を見る（'+old.length+'件）',"U2.cold=1;show('u2cmt')")+'</div>'):'')+'</section>'};
window.cmtOpen=function(){show('u2cmt')};


// ==== 12/1 残りの古い画面の中身もそろえる：見出しや按钮の絵文字をなくす・行の高さと文字の大きさを仕様にそろえる・食べたいもので探す／自炊には今日の残りを上に出す・バディAIに発言者の名前 ====
const EMO=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{2190}-\u{21FF}\u{2700}-\u{27BF}]\s?/gu;
const U2TXT=[['Every Buddyの遺伝子検査を受けた方は、結果を入れると、食事で特に気をつける栄養が分かります。','遺伝子検査を受けた方は、お手元の結果を入力できます。'],['受けた','検査結果を入力する'],['まだ受けていない','検査について見る']];
function u2noEmo(root){try{root.querySelectorAll&&root.querySelectorAll('#geneCard p,#geneCard button').forEach(e=>{U2TXT.forEach(t=>{if(e.childNodes.length===1&&e.textContent.trim()===t[0])e.textContent=t[1]})});const ib=root.querySelector&&root.querySelector('#ibCopy'),ic2=root.querySelector&&root.querySelector('#ibCode');if(ib&&ic2&&(!ic2.value||/作成しています/.test(ic2.value))){ib.disabled=true;if(!ic2.value)ic2.value='コードを作成中…'}}catch(e){}try{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const L=[];let n;while(n=w.nextNode()){const p=n.parentElement;if(!p)continue;if(p.closest('.tk-b,.u2cmb,.u2news p,textarea,[contenteditable]'))continue;if(!p.closest('b,h1,h2,h3,button,label,summary,a,legend,strong,th,option'))continue;if(EMO.test(n.nodeValue)){EMO.lastIndex=0;L.push(n)}EMO.lastIndex=0}L.forEach(t=>{t.nodeValue=t.nodeValue.replace(EMO,'').replace(/^\s+/,'')})}catch(e){}}
function u2watch(el){if(!el||el._u2w)return;el._u2w=1;u2noEmo(el);let tm=0;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>u2noEmo(el),30)}).observe(el,{childList:true,subtree:true,characterData:false})}
// 古い画面（バディAIなど）と、1枚の画面で開いた古い中身を見張る
setInterval(function(){if(!isUi2())return;['tk','sug','add','goal','trend','u2v'].forEach(id=>{const e=document.getElementById(id);if(e&&!e.hidden)u2watch(e)});document.querySelectorAll('.u2pg').forEach(o=>{u2watch(o);
 if((o.id==='sgSheet')&&(o.dataset.k==='fs'||o.dataset.k==='home'||o.dataset.k==='plan')&&!o.querySelector('.u2rbar')){try{const x=sugCtx(),t=o.querySelector('.u2pgtop');if(t)t.insertAdjacentHTML('afterend','<div class="u2rbar u2rbar2">今日の残り<b>'+fmt(Math.max(0,x.r.k))+'</b>kcal</div>')}catch(e){}}
 if(o.id==='sosM')o.classList.add('u2sos');
 // マイページ（見本profile）：公開設定は「体重の公開設定」の画面と同じものなので、行にして同じ画面へ
 if(o.id==='myv'&&!o.querySelector('#u2myws')){const hd=o.querySelector('#myHide');const c=hd&&hd.closest('.card');if(c){c.classList.add('u2hide');c.insertAdjacentHTML('afterend','<div class="card u2list2" id="u2myws">'+lrow('eye','体重の公開設定',"show('u2priv')",BOOT.wsec?'トレーナーに非表示':'トレーナーに表示')+'</div>')}}
 if(o.id==='recv')o.classList.add('u2recv');if(o.id==='myv')o.classList.add('u2myv')})
 {const tk=document.getElementById('tk');if(tk&&!tk.hidden){const w=document.createTreeWalker(tk,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.nodeValue.indexOf('Every Buddyのトレーナーの考え方')>=0)n.nodeValue='バディAIが、記録した食事・体重を見ながら、食事や記録のお悩みにお答えします。'}}}
 // バディAI：トレーナーに報告（連携済みの人だけ）
 const tf=document.querySelector('#tk .tk-form');if(tf&&!document.getElementById('u2tkrep')&&member()){tf.insertAdjacentHTML('beforebegin','<button type="button" id="u2tkrep" class="u2tkrep" onclick="show(\'u2rep\')">トレーナーに相談する</button>')}
},400);

// ---- 起動（テスト用：?ui=2 で新しい画面。まだ本番の全員には出さない） ----
function start(){if(window.show===newShow)return;evt('ui2_on');oldShow=window.show;window.show=newShow;document.documentElement.classList.add('ui2');frame();try{window.top.postMessage('eb-ready','*')}catch(e){}if(!document.getElementById('consent')||document.getElementById('consent').hidden){if(U2.go==='photo'){evt('back_from_card');show('u2cam')}else show('home')}}
function on(){try{if(localStorage.getItem('ebUI2')==='1')return true}catch(e){}return !!BOOT.ui2}
// 12/2 ストアアプリ（Android）の中では、月280円の申し込み・解約をGoogle Playの定期購入で行う（Squareには進まない）
(function(){
 const isApp=()=>!!(window.EBPay&&window.EBPay.buy);
 const busy=t=>{let o=document.getElementById('gpBusy');if(!t){if(o)o.remove();return}if(!o){o=document.createElement('div');o.id='gpBusy';o.setAttribute('role','status');o.style.cssText='position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:24px';document.body.appendChild(o)}o.innerHTML='<div class="u2card" style="max-width:360px;width:100%;text-align:center"><b>'+esc(t)+'</b></div>'};
 const done=r=>{BOOT.plan=r;busy('');try{show('home')}catch(e){}try{u2toast(r&&r.why==='trial'?'お試しを始めました':'やせるバディプレミアムになりました')}catch(e){}};
 async function gpBuy(){
  if(!isApp())return false;
  busy('Google Playの画面を開いています…');
  let t='';
  try{t=await window.EBPay.buy()}catch(e){const m=String((e&&e.message)||e);
   if(/cancel/i.test(m)){busy('');return true}
   try{t=await window.EBPay.restore()}catch(e2){}
   if(!t){busy('');alert('購入できませんでした。時間をおいてもう一度お試しください。');return true}}
  if(!t){busy('');return true}
  busy('購入を確かめています…');
  try{done(await run('gpVerify',TOKEN,t))}catch(e){busy('');alert(errMsg(e))}
  return true;
 }
 window.gpRestore=async function(){if(!isApp())return;busy('購入を確かめています…');try{const t=await window.EBPay.restore();if(!t){busy('');alert('このGoogleアカウントの購入が見つかりませんでした。');return}done(await run('gpVerify',TOKEN,t))}catch(e){busy('');alert(errMsg(e))}};
 try{const _tr=trStart;trStart=function(b){if(isApp()){gpBuy();return}return _tr.apply(this,arguments)}}catch(e){}
 try{const _cx=sqCx;sqCx=function(){if(isApp()||(subPlan()||{}).gp){if(window.EBPay&&window.EBPay.manage)window.EBPay.manage();else window.open('https://play.google.com/store/account/subscriptions','_blank');return}return _cx.apply(this,arguments)}}catch(e){}
 // アプリの中では、Squareの言葉をGoogle Playの言葉にかえる
 const SWAP=[['Squareで登録して試す','Google Playで登録して試す'],['Squareで登録して始める','Google Playで登録して始める'],['カード情報はSquareが管理し、やせるバディには保存されません','お支払いはGoogle Playで行います。やせるバディにカード情報は届きません'],['カードを登録する','Google Playで登録する']];
 setInterval(()=>{if(!isApp())return;document.querySelectorAll('button,li,p,small,b,span').forEach(el=>{if(el.children.length>2)return;SWAP.forEach(([a,b])=>{if(el.textContent.indexOf(a)>=0){el.childNodes.forEach(n=>{if(n.nodeType===3&&n.nodeValue.indexOf(a)>=0)n.nodeValue=n.nodeValue.split(a).join(b)})}})})},600);
})();
// 12/1 起動データの差しかえ：前回のデータで先に開いたあと、サーバーの新しいデータが届いたら合わせる（古い一覧で上書きして記録を消さない）
(function(){
 const SK={goal:'eb_goal',meals:'eb_meals',weights:'eb_w',prof:'eb_prof',ex:'eb_ex',bf:'eb_bf'},KS=Object.keys(SK).map(x=>SK[x]);
 const cp=x=>x==null?x:JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const BASE={};Object.keys(SK).forEach(bk=>{BASE[SK[bk]]=cp(BOOT[bk])});
 const obj3=(b,l,s)=>{if(l==null||typeof l!=='object')return s==null?l:s;if(s==null||typeof s!=='object')return l;b=b&&typeof b==='object'?b:{};const o={};new Set([...Object.keys(l),...Object.keys(s),...Object.keys(b)]).forEach(k=>{const lc=!same(l[k],b[k]);if(lc){if(k in l)o[k]=l[k]}else if(k in s)o[k]=s[k]});return o};
 const arr3=(b,l,s)=>{l=Array.isArray(l)?l:[];s=Array.isArray(s)?s:[];const B={};(Array.isArray(b)?b:[]).forEach(x=>{if(x&&x.id!=null)B[x.id]=x});const S={};s.forEach(x=>{if(x&&x.id!=null)S[x.id]=x});const L={};
  const out=l.map(x=>{if(!x||x.id==null)return x;L[x.id]=1;if(S[x.id]&&B[x.id]&&same(x,B[x.id]))return S[x.id];return x});
  s.forEach(x=>{if(!x||x.id==null||L[x.id])return;if(b&&B[x.id])return;out.push(x)});return out};
 const mrg=(k,b,l,s)=>(k==='eb_meals'||k==='eb_ex')?arr3(b,l,s):obj3(b,l,s);
 const reload=()=>{try{goal=ld(K.goal,null)}catch(e){}try{meals=ld(K.meals,[])}catch(e){}try{wts=ld('eb_w',{})}catch(e){}try{bfs=ld('eb_bf',{})}catch(e){}try{exs=ld('eb_ex',[])}catch(e){}};
 let done=!window.__fromCache;const Q={},op=push;
 if(!done){try{KS.forEach(k=>{if(pend[k]){clearTimeout(pend[k]);Q[k]=1}})}catch(e){}}
 push=function(k,v,n){if(KS.indexOf(k)>=0&&MEM[k]!==undefined)v=cp(MEM[k]);if(!done&&KS.indexOf(k)>=0){Q[k]=1;try{localStorage.setItem(PK(k),JSON.stringify({t:Date.now(),v:v}))}catch(e){}return}return op(k,v,n)};
 // 前回の保存が送れていなかったとき（スマホに一時保存した食事）は、サーバーの食事と合わせてから送る（消した食事はサーバーにも消した印が残る）
 try{if(done&&!same(MEM.eb_meals,BASE.eb_meals)){MEM.eb_meals=arr3(null,MEM.eb_meals,BASE.eb_meals);reload()}}catch(e){}
 window.__fresh=function(b){try{
  Object.keys(b).forEach(k=>{if(!(k in SK)&&k!=='home'&&k!=='liff')BOOT[k]=b[k]});
  // 開いた直後の週1回の目標カロリーの計算（autoGoal）が古いデータで動いていたら、その結果は捨てて、新しいデータでやり直す
  let agRe=false;try{const lp=MEM.eb_prof,bp=BASE.eb_prof;if(lp&&bp&&lp.agw!==bp.agw){lp.agw=bp.agw;if(!same(MEM.eb_goal,BASE.eb_goal))MEM.eb_goal=cp(BASE.eb_goal);agRe=true}}catch(e){}
  const send=[];let ch=false;
  Object.keys(SK).forEach(bk=>{const k=SK[bk];let s=b[bk];if(s==null)s=(bk==='meals'||bk==='ex')?[]:(bk==='weights'||bk==='bf')?{}:s;
   const l=MEM[k],r=same(l,BASE[k])?cp(s):mrg(k,BASE[k],l,s);if(!same(r,l)){MEM[k]=r;ch=true}if(!same(r,s))send.push(k);BOOT[bk]=cp(s)});
  if(ch||agRe)reload();done=true;
  if(agRe){try{autoGoal()}catch(e){}ch=true}
  new Set([...send,...Object.keys(Q)]).forEach(k=>{if(MEM[k]!==undefined)op(k,cp(MEM[k]))});
  if(ch&&document.documentElement.classList.contains('ui2')&&['u2home','u2hist','u2rec','u2wt','u2trend','u2plan'].indexOf(U2.v)>=0){const a=document.activeElement;if(!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)))show(U2.v)}
 }catch(e){done=true}};
})();
// 12/1 開いた直後はスマホに保存した前回のデータで判断するため、新しいデータが届いたときにもう一度判断する
try{const of=window.__fresh;window.__fresh=function(b){let r;try{r=of&&of.apply(this,arguments)}catch(x){}try{if(b&&b.ui2){try{localStorage.setItem('ebUI2','1')}catch(x){}}if(on())start()}catch(x){}return r}}catch(e){}
// 12/1 速く開く版（GitHub Pagesのa.html）には google.script.url がないので、URLは自分で読む
if(!(window.google&&google.script&&google.script.url)){try{const q=new URLSearchParams(location.search);U2.go=q.get('go')||'';if(q.get('ui')==='2')localStorage.setItem('ebUI2','1');if(q.get('ui')==='1')localStorage.removeItem('ebUI2')}catch(e){}}
// ==== 12/2 トレーナーに相談する・トレーナー用の入口・画面の表示サイズ（ChatGPT仕様・新改さん承認） ====
const u2staff=()=>!!BOOT.staff;
/* 12/2 管理画面は本番のURLで開く（サーバーが返すURLは編集用（/dev）になることがあり、スマホでは開けない） */const u2exec=()=>'https://script.google.com/macros/s/AKfycbxjLxl6tyj0fFTrCKf3-d8ReBc0rVXJRxFEuKSR3YIDKj9j9WpFZKnoqp6VvL_buvZ-/exec';
window.u2admin=function(cid){const u=u2exec()+'?t='+encodeURIComponent(TOKEN)+'&staff=1'+(cid?'&cid='+encodeURIComponent(cid):'');evt('admin_open');try{if(typeof openExt==='function'){openExt(u);return}}catch(e){}window.open(u,'_blank')};
// お客様：トレーナーに相談する
VIEWS.u2rep=function(){U2.prev='u2rep';const keep=U2.rqKeep||'';return top_('トレーナーに相談する','u2hist')+'<section class="u2pad"><p class="u2rqd">食事や記録について、担当トレーナーに質問できます。</p><label class="u2rql" for="u2rq">質問を書く</label><textarea id="u2rq" class="u2rqt" maxlength="1000" placeholder="外食が続く日は、何を意識するといいですか？">'+esc(keep)+'</textarea><p id="u2rqm" class="u2sub2" role="status" aria-live="polite"></p><button type="button" class="u2b1 u2big" id="u2rqs">質問を送る</button></section>'};
BIND.u2rep=function(){const b=document.getElementById('u2rqs');if(!b)return;b.onclick=async function(){const q=document.getElementById('u2rq'),m=document.getElementById('u2rqm'),t=q.value.trim();if(!t){m.textContent='質問を書いてください。';return}U2.rqKeep=q.value;b.disabled=true;m.textContent='送っています…';try{await run('sendReport',TOKEN,'【トレーナーに相談】\n'+t);evt('ask_send');q.value='';U2.rqKeep='';m.textContent='担当トレーナーに質問を送りました'}catch(e){m.textContent=errMsg(e)+'（書いた文は残っています。もう一度「質問を送る」を押してください）'}b.disabled=false}};
// 画面の表示サイズ（100%・115%・130%）：画面全体を拡大し、拡大後のサイズで並びを計算する
const ZK='ebZoom';const u2z=()=>{try{const z=+localStorage.getItem(ZK);return z===1.15||z===1.3?z:1}catch(e){return 1}};
window.u2zoomApply=function(z){try{document.documentElement.style.zoom=z&&z!==1?String(z):''}catch(e){}};
u2zoomApply(u2z());
VIEWS.u2zoom=function(){U2.prev='u2zoom';const z=u2z();return top_('画面の表示サイズ','u2set')+'<section class="u2pad"><div class="u2card u2zl" role="radiogroup" aria-label="画面の表示サイズ">'+[[1,'標準','100%'],[1.15,'大きめ','115%'],[1.3,'さらに大きく','130%']].map(x=>'<button type="button" role="radio" aria-checked="'+(z===x[0])+'" class="u2zo'+(z===x[0]?' on':'')+'" onclick="u2zoomSet('+x[0]+')"><span>'+x[1]+'<small>（'+x[2]+'）</small></span>'+(z===x[0]?ic('check',20):'')+'</button>').join('')+'</div><p class="u2sub2">文字・ボタン・余白をまとめて大きくします。</p></section>'};
window.u2zoomSet=function(z){try{if(z===1)localStorage.removeItem(ZK);else localStorage.setItem(ZK,String(z))}catch(e){}u2zoomApply(z);evt('zoom_'+String(z).replace('.','_'));show('u2zoom')};
// 設定（歯車）：表示サイズ（全員）・管理画面（トレーナーだけ）
try{const _set=VIEWS.u2set;VIEWS.u2set=function(){let h=_set.apply(this,arguments);const row=(t,f)=>'<button type="button" class="u2link" onclick="'+f+'"><span>'+t+'</span>'+ic('next',20)+'</button>';h=h.replace('<div class="u2card">','<div class="u2card">'+(u2staff()?row('管理画面（トレーナー用）','u2admin()'):'')+row('画面の表示サイズ',"show('u2zoom')"));return h}}catch(e){}
// トレーナー：今日声をかける人（ホームは3人まで・すべて見るで8人）
const u2stfRow=x=>'<button type="button" class="u2stfr" onclick="u2admin(\''+esc(x.id||'')+'\')"><span class="u2stft"><b>'+esc(x.n)+'さん</b><small>'+(x.k==='ask'?'<em class="u2stfa">相談</em>':'')+esc(x.w)+'</small></span>'+ic('next',20)+'</button>';
function u2stfDraw(r){const el=document.getElementById('u2stf');if(!el)return;if(!r||!r.list||!r.list.length){el.innerHTML='';return}
 el.innerHTML='<div class="u2stfc"><h2 class="u2ct">今日声をかける人</h2>'+r.list.slice(0,3).map(u2stfRow).join('')+'<button type="button" class="u2b2 u2stfall" onclick="show(\'u2stfall\')">すべて見る</button></div>'}
VIEWS.u2stfall=function(){U2.prev='u2stfall';const r=U2.stf&&U2.stf.r;const L=(r&&r.list)||[];return top_('今日声をかける人','home')+'<section class="u2pad"><div class="u2stfc">'+(L.length?L.map(u2stfRow).join(''):'<p class="u2sub2" style="margin:0">今日は声をかける人はいません。</p>')+'</div><button type="button" class="u2b2 u2big" onclick="u2admin()">管理画面を開く</button></section>'};
window.u2stfLoad=function(){if(!u2staff())return;const el=document.getElementById('u2stf');if(!el)return;if(U2.stf&&Date.now()-U2.stf.t<3e5){u2stfDraw(U2.stf.r);return}
 try{run('staffToday',TOKEN).then(r=>{U2.stf={t:Date.now(),r:r};u2stfDraw(r)}).catch(()=>{})}catch(e){}};
try{const _vh=VIEWS.u2home;VIEWS.u2home=function(){let h=_vh.apply(this,arguments);
  if(u2staff()){const a=h.indexOf('u2main');const e=a>0?h.indexOf('</button>',a):-1;if(e>0)h=h.slice(0,e+9)+'<div id="u2stf"></div>'+h.slice(e+9)}
  try{if(member())h=h.replace('<h2 class="u2ct">今日の記録</h2>','<h2 class="u2ct">今日の記録</h2><button type="button" class="u2ask" onclick="show(\'u2rep\')">トレーナーに相談する'+ic('next',18)+'</button>')}catch(e){}
  return h};
 const _bh=BIND.u2home;BIND.u2home=function(){const r=_bh?_bh.apply(this,arguments):undefined;try{u2stfLoad()}catch(e){}return r}}catch(e){}
// 12/2 「友だちに紹介する」は今週のゴールの詳細画面に置く（ChatGPT仕様）
try{const _gw=VIEWS.u2goalw;VIEWS.u2goalw=function(){let h=_gw.apply(this,arguments);const k=h.lastIndexOf('</section>');const add='<div class="u2card u2list2"><button type="button" class="u2lr2" onclick="show(\'u2ref\')"><span class="u2lrt">友だちに紹介する</span>'+ic('next',20)+'</button></div>';return k>0?h.slice(0,k)+add+h.slice(k):h+add}}catch(e){}
// ==== 12/2 アルバムから最大4枚をまとめて読み取る（ChatGPT仕様・新改さん承認）。カメラは今までどおり1枚 ====
const PH_MAX=4;
const u2shrink=f=>new Promise((ok,ng)=>{const url=URL.createObjectURL(f),im=new Image();im.onload=()=>{const m=896,sc=Math.min(1,m/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*sc);cv.height=Math.round(im.height*sc);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);ok(cv.toDataURL('image/jpeg',0.75).split(',')[1])};im.onerror=ng;im.src=url});
window.u2album=function(){
 if(!prem()){U2.want='photo';show('u2trial');return}
 evt('album_tap');let i=document.getElementById('u2alb4');
 if(!i){i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=true;i.id='u2alb4';i.hidden=true;document.body.appendChild(i);
  i.onchange=e=>{const fs=[...(e.target.files||[])];if(fs.length)u2albGot(fs)}}
 i.value='';i.click()};
async function u2albGot(fs){
 const n=fs.length;
 /* 12/2 4枚以内は待たせずにすぐ読み取りへ（残り枚数はサーバーが読み取る前に確かめ、足りなければ選び直しの案内を返す） */
 if(n===1){u2photoRun(fs[0]);return}
 if(n<=PH_MAX){u2photosRun(fs);return}
 U2.phsel={k:'chk',n:n};show('u2phsel');
 let left=null;try{const r=await Promise.race([run('photoLeft',TOKEN),new Promise(ok=>setTimeout(()=>ok(null),6000))]);if(r!=null&&Number.isFinite(+r))left=+r}catch(e){}
 if(left===0){U2.phsel={k:'zero'};show('u2phsel');return}
 if(left!=null&&left<PH_MAX&&n>left){U2.phsel={k:'left',left:left,n:n};show('u2phsel');return}
 if(n>PH_MAX){U2.phsel={k:'max',n:n};show('u2phsel');return}
 if(n===1){u2photoRun(fs[0]);return}
 u2photosRun(fs)}
VIEWS.u2phsel=function(){U2.prev='u2phsel';const s=U2.phsel||{};
 if(s.k==='chk')return top_('写真を選ぶ','home')+'<section class="u2pad"><div class="u2card u2wait"><span class="u2spin"></span><div><b>選んだ写真を確かめています</b></div></div></section>';
 const h=s.k==='zero'?'今日の写真読み取りは上限の50枚に達しました':s.k==='left'?'今日はあと'+s.left+'枚読み取れます':'一度に選べるのは'+PH_MAX+'枚まで';
 const p=s.k==='zero'?'あしたまた写真で記録できます。今日は文字で記録できます。':s.k==='left'?s.n+'枚選ばれています。'+s.left+'枚以内で選び直してください。':s.n+'枚選ばれています。'+PH_MAX+'枚以内で選び直してください。';
 return top_('写真を選ぶ','home')+'<section class="u2pad"><div class="u2card u2phselc"><h2>'+h+'</h2><p>'+p+'</p></div>'+(s.k==='zero'?'<button type="button" class="u2b1 u2big" onclick="show(\'home\')">戻る</button>':'<button type="button" class="u2b1 u2big" onclick="u2album()">写真を選び直す</button>')+'</section>'};
async function u2photosRun(fs){
 U2.phFiles=fs;const urls=fs.map(f=>URL.createObjectURL(f));U2.ph={busy:1,urls:urls};show('u2phres');
 try{const bs=await Promise.all(fs.map(u2shrink));const r=await run('aiPhotos',TOKEN,bs);
  if(!r||!r.items||!r.items.length){U2.ph={err:'食べ物を見つけられませんでした。別の写真を選ぶか、食べたものを文字で入力してください。',urls:urls,retry:1}}
  else U2.ph={urls:urls,items:r.items.map(x=>Object.assign({},x,{q0:x.g>0?x.g:1,q:x.g>0?x.g:1})),note:r.note||'',d:today(),t:curType()};evt('photos_ok_'+fs.length);
 }catch(e){const m=String(e&&e.message||'').replace(/^Error:\s*/,'');if(/^PLAN:/.test(m)){U2.ph=null;show('u2lim');return}
  const lm=m.match(/今日はあと(\d+)枚読み取れます/);if(lm){U2.ph=null;U2.phsel={k:'left',left:+lm[1],n:fs.length};show('u2phsel');return}
  if(/上限の\d+枚に達しました/.test(m)){U2.ph=null;U2.phsel={k:'zero'};show('u2phsel');return}
  U2.ph={err:errMsg(e),urls:urls,retry:1}}
 if(U2.v==='u2phres')show('u2phres')}
window.u2albGot=u2albGot;window.u2phRetry=function(){if(U2.phFiles&&U2.phFiles.length)u2photosRun(U2.phFiles)};
window.u2phZoom=function(i){const R=U2.ph||{},u=(R.urls||[])[i]||R.url;if(!u)return;const o=document.createElement('div');o.className='u2phz';o.setAttribute('role','dialog');o.setAttribute('aria-label','写真'+(i+1));o.innerHTML='<img src="'+u+'" alt="写真'+(i+1)+'"><button type="button" class="u2b2">閉じる</button>';o.onclick=()=>o.remove();document.body.appendChild(o)};
window.u2phImgs=function(R){if(R.urls&&R.urls.length)return '<div class="u2phg">'+R.urls.map((u,i)=>'<button type="button" class="u2pht" onclick="u2phZoom('+i+')" aria-label="写真'+(i+1)+'を大きく見る"><img src="'+u+'" alt=""><b>'+(i+1)+'</b></button>').join('')+'</div>';return R.url?'<img class="u2phimg" src="'+R.url+'" alt="">':''};
// ==== 12/3 ヒートマップ用：画面ごとに、どのボタンが押されたかを数える（まとめて送る。名前や数字の入ったボタンは種類だけ記録） ====
const TAPQ=[];
function tapFlush(){if(!TAPQ.length)return;const q=TAPQ.splice(0,TAPQ.length);try{const p=run('evBatch',TOKEN,q);if(p&&p.catch)p.catch(function(){})}catch(x){}}
document.addEventListener('click',function(e){try{if(!document.documentElement.classList.contains('ui2'))return;const b=e.target.closest&&e.target.closest('button,a,[role=button],[role=radio],label');if(!b)return;
 let t=String(b.getAttribute('aria-label')||b.textContent||'').replace(/\s+/g,'').slice(0,24);
 if(!t||/さん|[0-9０-９]/.test(t))t='['+(String(b.className||b.tagName).split(' ')[0]||'btn')+']';
 TAPQ.push([String(U2.v||'home'),t,Date.now()]);if(TAPQ.length>=30)tapFlush()}catch(x){}},true);
setInterval(tapFlush,60000);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')tapFlush()});
// 12/1 LINEの中などで場所の取得が返ってこない場合にそなえ、すぐにも判断する
try{if(on())start()}catch(e){}
try{google.script.url.getLocation(function(l){const p=(l&&l.parameter)||{};U2.go=p.go||'';if(p.ui==='2')try{localStorage.setItem('ebUI2','1')}catch(e){}if(p.ui==='1')try{localStorage.removeItem('ebUI2')}catch(e){}if(on())start()})}catch(e){if(on())start()}
})();
