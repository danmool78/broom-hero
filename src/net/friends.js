/* ── 방 목록, 친구, 채팅 (웹사이트용) ──
   방 목록: 방장이 '공개'로 둔 방만 broomwar/lobby/방번호 에 잠깐 적힌다.
   친구: 같은 방에서 둘 다 누르면 친구. 두 사람의 열쇠로 둘만 아는 자리(pals)를 만들어 접속과 초대를 주고받는다. 모르는 사람은 친구 신청도, 엿보기도 못 한다.
   채팅: 방 안에서만. 공개 방에서는 정해진 말만 쓰고, 비공개 방에서는 글도 쓴다. 서버에 쌓아 두지 않는다 */
const SAY=['안녕!','같이 가자!','도와줘!','나이스!','대장 잡자!','조심해!','잠깐만!','고마워!','미안!','한 판 더!','ㅋㅋㅋ','잘 가!'],FRMAX=30,LOBT=100e3;
const RUDE=/시+\s*[발빨팔벌]|씨+\s*[발빨팔벌]|ㅅ\s*ㅂ|ㅆ\s*ㅂ|병\s*신|ㅂ\s*ㅅ|개\s*새\s*끼|새끼|좆|존나|지랄|ㅈ\s*ㄹ|꺼져|죽어라|미친\s*[놈년]|섹스|보지|자지|fuck|shit|bitch|sex/gi,PRIV=/\d[\d\s.\-]{5,}\d|https?:|www\.|\.(com|net|kr|me|gg)\b|@\w|카톡\s*아이디|[가-힣]+(동|로|길)\s*\d+/i;
const mild=t=>cleanNick(t).replace(RUDE,'♥')||'용사',cleanSay=t=>String(t??'').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim().slice(0,40).replace(RUDE,'♥');
const SOC={pub:true,asked:new Set,keys:new Map,lobby:[],pals:new Map,chat:[],last:{},n:0,off:0,inv:null,seenInv:{},mine:'',lobAt:0,lobMsg:'',key:null,keyOf:''};
try{SOC.pub=localStorage.getItem('broom-hero-pub')!='0'}catch{}
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))),un64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),hexOf=a=>[...new Uint8Array(a)].map(v=>v.toString(16).padStart(2,'0')).join(''),EC={name:'ECDH',namedCurve:'P-256'};
const srvNow=()=>Date.now()+(SOC.skew||0),sref=p=>FDB.ref('broomwar/'+p),isPub=()=>{const h=hostOf();return h?.peer==me()?SOC.pub:!!obj(h?.presence.look).pb};
// 내 열쇠: 처음 한 번 만들고 저장에 넣어 둔다
async function socKey(){if(!globalThis.crypto?.subtle)return;if(SOC.key&&SOC.keyOf==S.fk)return;if(SOC.kb)return;SOC.kb=true;try{let j=null;if(S.fk)try{j=JSON.parse(S.fk);SOC.key=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',...j},EC,true,['deriveBits'])}catch{j=null}
 if(!j){const k=await crypto.subtle.generateKey(EC,true,['deriveBits']),{x,y,d}=await crypto.subtle.exportKey('jwk',k.privateKey);SOC.key=k.privateKey;j={x,y,d};S.fk=JSON.stringify(j);save()}
 const b=t=>un64(t.replace(/-/g,'+').replace(/_/g,'/'));SOC.pk=b64([4,...b(j.x),...b(j.y)]);SOC.keyOf=S.fk;SOC.keys.clear();socTell()}catch{}SOC.kb=false}
// 상대의 열쇠로 둘만 아는 자리를 셈한다
function pairOf(pk){if(typeof pk!='string'||pk.length!=88||!SOC.key||pk==SOC.pk)return null;const o=SOC.keys.get(pk);if(o)return o.k?o:null;const q={};SOC.keys.set(pk,q);(async()=>{const his=await crypto.subtle.importKey('raw',un64(pk),EC,false,[]),s=await crypto.subtle.deriveBits({name:'ECDH',public:his},SOC.key,256);q.k=hexOf(await crypto.subtle.digest('SHA-256',s)).slice(0,40);q.s=SOC.pk<pk?'a':'b';drawParty()})().catch(()=>{});return null}
function socTell(){NET.ex={fk:SOC.pk,fa:[...SOC.asked].slice(0,4),cm:SOC.sent||[],pb:SOC.pub?1:0};tell({look:myLook()})}
/* 친구 */
const friendOf=k=>S.fr.find(f=>f.k==k);
function addPal(q,n){if(friendOf(q.k)||S.fr.length>=FRMAX)return;S.fr.push({k:q.k,s:q.s,n:mild(n)});save();toast(mild(n)+' 님과 친구가 됐어요!');SOC.mine='';palSync()}
function dropPal(f){S.fr=S.fr.filter(x=>x!=f);save();sref('pals/'+f.k).remove().catch(()=>{});palSync();drawParty()}
// 둘 다 눌렀는지 본다
function meetPals(){if(!NET.pt){SOC.asked.clear();return}for(const p of mates(NET.pt)){if(p.peer==me())continue;const k=obj(p.presence.look),q=pairOf(k.fk);if(q&&!friendOf(q.k)&&SOC.asked.has(p.peer)&&list(k.fa).includes(me()))addPal(q,nameOf(p))}}
// 서버가 막으면(규칙을 올리기 전) 1분 쉬었다가 다시 해 본다
const shut=()=>SOC.off&&performance.now()-SOC.off<6e4;
function palSync(){if(!FDB||!NET.link?.ok()||shut())return;const want=new Set(S.fr.map(f=>f.k));for(const[k,o]of SOC.pals)if(!want.has(k)){o.ref.off();o.my.onDisconnect().cancel();SOC.pals.delete(k)}
 for(const f of S.fr)if(!SOC.pals.has(f.k)){const ref=sref('pals/'+f.k),o={ref,my:ref.child(f.s),v:null};SOC.pals.set(f.k,o);ref.on('value',s=>{const v=s.val(),a=v&&obj(v[f.s=='a'?'b':'a']);
   // 친구가 나를 지웠다
   if(f.h&&!a?.n){if(NET.link.ok()&&friendOf(f.k)==f){S.fr=S.fr.filter(x=>x!=f);save();palSync();drawParty()}return}
   if(a?.n){if(mild(a.n)!=f.n||!f.h){f.n=mild(a.n);f.h=1;save()}}o.v=a||null;invSeen(f,a);drawParty()},()=>{SOC.off=performance.now();SOC.pals.delete(f.k)});SOC.mine=''}
 palTell()}
function palTell(){const r=NET.pt?NET.link.code():'',v=JSON.stringify([nick()||'용사',heroLv(),r]);if(SOC.mine==v||!S.fr.length)return;SOC.mine=v;for(const o of SOC.pals.values()){o.my.onDisconnect().update({o:false,r:''}).catch(()=>{});o.my.update({n:mild(nick()),l:heroLv(),r,o:true,t:firebase.database.ServerValue.TIMESTAMP}).catch(()=>{})}}
function invite1(f){const o=SOC.pals.get(f.k);if(!o||!NET.pt)return;o.my.child('i').set({c:NET.link.code(),t:firebase.database.ServerValue.TIMESTAMP}).catch(()=>{});o.sent=performance.now();drawParty()}
function invSeen(f,a){const i=obj(a?.i);if(typeof i.c!='string'||cleanCode(i.c).length!=6||!(srvNow()-i.t<12e4)||SOC.seenInv[f.k]==i.t)return;SOC.seenInv[f.k]=i.t;if(NET.pt&&NET.link.code()==i.c)return;SOC.inv={f,c:i.c,t:i.t};if(mode!='forge')toast(f.n+' 님이 불러요!')}
function goRoom(c){if(mode!='forge'||busy>0)return;$('invp').hidden=true;SOC.inv=null;if(NET.pt)leaveRoom();party(true);enterCode(c)}
/* 방 목록 */
function lobTell(){if(shut())return;const L=NET.link,host=NET.pt&&NET.pt==me()&&SOC.pub&&!LDU,c=host?L.code():'',n=host?mates(NET.pt).length:0,msg=host?JSON.stringify([c,n,sel,mdOut(),NET.role?1:0,nick()]):'',now=performance.now();if(msg==SOC.lobMsg&&(!host||now-SOC.lobAt<25e3))return;
 if(SOC.lobC&&SOC.lobC!=c){const r=sref('lobby/'+SOC.lobC);r.onDisconnect().cancel();r.remove().catch(()=>{});SOC.lobC=''}SOC.lobMsg=msg;SOC.lobAt=now;if(!host)return;const r=sref('lobby/'+c);if(SOC.lobC!=c)r.onDisconnect().remove().catch(()=>{});SOC.lobC=c;
 r.set({n:mild(nick()),c:n,w:clamp(sel,1,999),m:NET.md||'',p:!!NET.role,t:firebase.database.ServerValue.TIMESTAMP}).then(()=>{SOC.lobF=0},()=>{SOC.lobMsg='';if((SOC.lobF=(SOC.lobF||0)+1)>5){SOC.lobF=0;SOC.off=performance.now()}})}
function lobWatch(){const on=partyOpen()&&!NET.pt&&NET.link?.ok();if(on==!!SOC.lq||on&&shut())return;if(!on){SOC.lq.off();SOC.lq=null;SOC.lobby=[];return}
 SOC.lq=sref('lobby').orderByChild('t').limitToLast(30);SOC.lq.on('value',s=>{const a=[];s.forEach(c=>{const v=obj(c.val());if(cleanCode(c.key)==c.key)a.push({code:c.key,n:mild(v.n),c:Math.round(fin(v.c,1,TEAM,1)),w:Math.round(fin(v.w,1,999,1)),m:Object.hasOwn(MODES,v.m)?v.m:'',p:!!v.p,t:fin(v.t,0,1e15)})});SOC.lobby=a.reverse();SOC.lobNo=false;drawSoc()},()=>{SOC.off=performance.now();SOC.lq=null;SOC.lobNo=true;drawSoc()})}
/* 채팅 */
const sayOf=v=>Number.isInteger(v)?SAY[v]||'':isPub()||typeof v!='string'?'':PRIV.test(v)?'(가렸어요)':cleanSay(v);
function chatAdd(n,t,mine){if(!t)return;SOC.chat.push({n,t,mine,at:performance.now()});if(SOC.chat.length>30)SOC.chat.shift();SOC.drawn=0;if(!mine)sfx.click()}
function sayIt(v){const now=performance.now();if(!NET.pt||now-(SOC.at||0)<700)return false;if(typeof v=='string'){if(PRIV.test(v)){$('csn').textContent='전화번호나 주소는 안 돼요';return false}v=cleanSay(v);if(!v)return false}$('csn').textContent='';SOC.at=now;SOC.sent=[...(SOC.sent||[]),[++SOC.n,v]].slice(-3);socTell();chatAdd('나',sayOf(v),true);return true}
function chatRead(){if(!NET.pt){if(SOC.chat.length||SOC.sent){SOC.chat=[];SOC.sent=null;SOC.last={};SOC.drawn=0}return}for(const p of mates(NET.pt)){if(p.peer==me())continue;const a=list(obj(p.presence.look).cm).filter(x=>Array.isArray(x)&&Number.isInteger(x[0])).slice(-3),l=SOC.last[p.peer];if(l==null){SOC.last[p.peer]=Math.max(0,...a.map(x=>x[0]));continue}for(const[i,v]of a)if(i>SOC.last[p.peer]){SOC.last[p.peer]=i;chatAdd(mild(nameOf(p)),sayOf(v))}}}
function drawChat(){const now=performance.now(),war=mode=='battle'&&!!NET.role&&!!NET.pt;$('bC').hidden=!war;if(!war)$('cq').hidden=true;const live=SOC.chat.filter(c=>now-c.at<7000).slice(-3),sig=live.length+':'+SOC.chat.length+':'+(SOC.chat.at(-1)?.at||0);if(SOC.drawn==sig)return;SOC.drawn=sig;const line=c=>{const d=document.createElement('div'),b=document.createElement('b');b.textContent=c.n;d.className=c.mine?'me':'';d.append(b,' '+c.t);return d};$('ch3').replaceChildren(...live.map(line));$('chl').replaceChildren(...SOC.chat.map(line));$('chl').scrollTop=1e6}
// 말 고르는 판 하나를 모이는 방과 전쟁터에서 같이 쓴다
function chatHome(){const pub=isPub(),to=mode=='battle'?$('cq'):$('chp');if($('cbox').parentNode!=to)to.append($('cbox'));$('cin').hidden=pub}
/* 화면 */
function drawSoc(){if(!partyOpen())return;const ok=!!NET.link?.ok(),inn=!!NET.pt,host=inn&&NET.pt==me();$('lob').hidden=inn||!ok;$('frs').hidden=!ok;$('chp').hidden=!inn;$('pubb').hidden=!host;$('wl2').hidden=inn;chatHome();drawChat();
 $('pubb').setAttribute('aria-pressed',SOC.pub);$('pubb').textContent=SOC.pub?'공개 방 (누구나)':'비공개 방 (번호만)';
 const row=(t,s,btn,fn,x)=>{const li=document.createElement('li'),d=document.createElement('div'),b=document.createElement('b'),m=document.createElement('small');b.textContent=t;m.textContent=s;d.append(b,m);li.append(d);if(btn){const q=document.createElement('button');q.textContent=btn;q.disabled=!fn;q.onclick=fn;li.append(q)}if(x)li.append(x);return li},
 put=(id,a)=>{const sig=a.map(r=>r.slice(0,3).join('\n')+!!r[3]).join('\t');const e=$(id);if(e.dataset.q==sig)return;e.dataset.q=sig;e.replaceChildren(...a.map(r=>row(...r)))};
 if(!inn){const a=SOC.lobby.filter(r=>srvNow()-r.t<LOBT).slice(0,12);put('lobu',a.map(r=>[r.n+'의 방',(r.m=='duel'?'대결':(r.m=='raid'?'거대 대장 · ':'')+r.w+'. '+warName(r.w))+` · ${r.c}/${TEAM}명`+(r.p?' · 전쟁 중':''),r.c>=TEAM?'가득 참':'들어가기',r.c>=TEAM?null:()=>{audio();enterCode(r.code)}]));$('lobn').textContent=SOC.lobNo?'곧 열려요':a.length?'':'열린 방이 없어요'}
 const fr=S.fr.map(f=>{const o=SOC.pals.get(f.k),v=obj(o?.v),on=v.o===true,r=on&&cleanCode(v.r).length==6?cleanCode(v.r):'',here=inn&&r==NET.link.code();return{f,on,r,here,o,l:Math.round(fin(v.l,0,LVMAX))}}).sort((a,b)=>b.on-a.on);
 put('fru',fr.map(({f,on,r,here,o,l})=>{const sent=o?.sent&&performance.now()-o.sent<15e3;return[(l?`Lv.${l} `:'')+f.n,here?'같은 방':r?'방에 있어요':on?'접속 중':'쉬는 중',here?'':inn?on?sent?'불렀어요':'부르기':'':r?'들어가기':'',inn?sent?null:()=>{audio();invite1(f)}:()=>{audio();goRoom(r)},delBtn(f)]}));
 $('frn').textContent=fr.length?'':'방에서 친구를 맺어요';
 // 같은 방 사람 옆에 친구 맺기 단추
 if(inn)mates(NET.pt).forEach((p,i)=>{const li=$('mu').children[i];if(!li||p.peer==me())return;const k=obj(p.presence.look),q=pairOf(k.fk);if(!q)return;const b=document.createElement('button'),fr=friendOf(q.k),my=SOC.asked.has(p.peer),his=list(k.fa).includes(me());b.className='s';b.textContent=fr?'친구':my?'기다려요':his?'친구 받기':'친구 맺기';b.disabled=!!fr||my;if(his&&!my&&!fr)b.className='';b.onclick=()=>{audio();SOC.asked.add(p.peer);socTell();meetPals();drawParty()};li.append(b)})}
function delBtn(f){const b=document.createElement('button');b.className='s del';b.textContent='×';b.setAttribute('aria-label',f.n+' 친구 지우기');b.onclick=()=>{if(b.dataset.q)return dropPal(f);b.dataset.q=1;b.textContent='지우기';setTimeout(()=>{delete b.dataset.q;b.textContent='×'},3000)};return b}
function socTick(){const L=NET.link;if(!L||!FDB)return;if(!SOC.up){SOC.up=true;FDB.ref('.info/serverTimeOffset').on('value',s=>{SOC.skew=fin(s.val(),-1e12,1e12)})}
 const on=L.ok();if(on&&!SOC.on)SOC.mine=SOC.lobMsg='';SOC.on=on;if(on){socKey();palSync();lobTell()}lobWatch();chatRead();meetPals();drawChat();if(partyOpen()){if(!NET.pt||SOC.chatP!=isPub()){SOC.chatP=isPub();drawSoc()}}
 const v=SOC.inv;if(v&&srvNow()-v.t>12e4)SOC.inv=null;$('invp').hidden=!(SOC.inv&&mode=='forge'&&busy<=0);if(SOC.inv)$('invt').textContent=SOC.inv.f.n+' 님이 불러요!'}
function socStart(){document.head.append(Object.assign(document.createElement('style'),{textContent:`.soc{display:grid;gap:8px}.soc h3{margin:4px 0 0;font-size:19px;color:var(--gold)}.soc .no{margin:0;font-size:15px;color:var(--pale)}.soc .no:empty{display:none}#fru .del{min-width:44px;padding:8px 10px}#pubb{font-size:16px}#chl{max-height:150px;min-height:52px;overflow-y:auto;background:var(--deep);border:2px solid #7c2c4c;border-radius:14px;padding:8px 12px;font-size:16px;line-height:1.45;overflow-wrap:anywhere;touch-action:pan-y}#chl:empty::before{content:'인사해 보세요!';color:var(--pale)}#chl b,#ch3 b{color:var(--gold);font-weight:700}#chl .me b,#ch3 .me b{color:#8fe0ff}#cps{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#cps button{min-height:44px;padding:4px;font-size:15px;box-shadow:none}#cin{display:flex;gap:8px;margin-top:8px}#cin input{flex:1;min-width:0;min-height:46px;font:inherit;font-size:17px;color:#fff;background:var(--deep);border:2px solid #7a3a52;border-radius:12px;padding:8px 12px;user-select:text;-webkit-user-select:text}#cin button{flex:none}#csn{margin:4px 0 0;font-size:15px;color:var(--gold)}#csn:empty{display:none}#cin[hidden],#bC[hidden],#cq[hidden]{display:none}#bC{position:absolute;left:12px;top:244px;min-height:46px;pointer-events:auto}#ch3{position:absolute;left:12px;top:298px;max-width:min(62vw,340px);display:grid;gap:4px;justify-items:start;pointer-events:none}#ch3 div{background:rgba(30,4,14,.78);border-radius:12px;padding:5px 11px;font-size:16px;line-height:1.3;color:#fff;overflow-wrap:anywhere}#cq{position:absolute;z-index:4;left:50%;top:50%;transform:translate(-50%,-50%);width:min(400px,94vw);max-height:92%;overflow-y:auto;pointer-events:auto;background:#5b1431;border:3px solid var(--edge);border-radius:20px;padding:12px;box-shadow:0 0 0 2px #f0b23a}#cqx{width:100%;margin-bottom:8px;min-height:44px}@media(max-height:520px){#bC{top:184px;left:170px}#ch3{top:238px}}#hud:has(#bC:not([hidden])) #bV.tip::after{content:none}#hud.fly #bC{visibility:hidden}#invp{z-index:8}`}));
 $('mu').insertAdjacentHTML('afterend','<button id="pubb" class="s" hidden></button>');
 $('ms').insertAdjacentHTML('afterend','<div id="chp" class="soc" hidden><h3>채팅</h3><div id="chl" aria-live="polite"></div><div id="cbox"><div id="cps"></div><div id="cin"><input id="cit" maxlength="40" placeholder="할 말" aria-label="할 말" autocomplete="off"><button id="cgo" class="s">보내기</button></div><p id="csn" aria-live="polite"></p></div></div>');
 $('mx').insertAdjacentHTML('beforebegin','<div id="lob" class="soc" hidden><h3>열린 방</h3><ul id="lobu" class="pl"></ul><p id="lobn" class="no"></p></div><div id="frs" class="soc" hidden><h3>내 친구</h3><ul id="fru" class="pl"></ul><p id="frn" class="no"></p></div>');
 $('hud').insertAdjacentHTML('beforeend','<button id="bC" class="s" hidden>채팅</button><div id="ch3" aria-live="polite"></div><div id="cq" hidden><button id="cqx" class="s">닫기</button></div>');
 $('party').insertAdjacentHTML('afterend','<section id="invp" class="screen pop" role="dialog" aria-label="초대" hidden><div><h2>초대!</h2><p id="invt"></p><button id="inv1">들어가기</button><button id="inv2" class="s">나중에</button></div></section>');
 SAY.forEach((t,i)=>{const b=document.createElement('button');b.className='s';b.textContent=t;b.onclick=()=>{if(sayIt(i))$('cq').hidden=true;drawChat()};$('cps').append(b)});
 const i=$('cit'),send=()=>{if(sayIt(i.value)){i.value='';i.blur();$('cq').hidden=true}drawChat()};for(const k of['keydown','keyup'])i.addEventListener(k,e=>{e.stopPropagation();if(k=='keydown'&&e.key=='Enter'&&!e.isComposing)send()});$('cgo').onclick=send;
 $('bC').onclick=()=>{chatHome();$('cq').hidden=!$('cq').hidden};$('cqx').onclick=()=>{$('cq').hidden=true};
 $('pubb').onclick=()=>{SOC.pub=!SOC.pub;try{localStorage.setItem('broom-hero-pub',SOC.pub?'1':'0')}catch{}socTell();lobTell();drawSoc()};
 $('inv1').onclick=()=>{audio();goRoom(SOC.inv.c)};$('inv2').onclick=()=>{SOC.inv=null;$('invp').hidden=true};
 const d0=drawParty;drawParty=()=>{d0();chatRead();meetPals();drawSoc();drawChat()};
 const w0=startWar;startWar=(...a)=>{w0(...a);if($('cq')){$('cq').hidden=true;chatHome()}};
 const ex=()=>{const L=NET.link;if(!L||L.soc)return;L.soc=1;const e=L.exit;L.exit=()=>{e();SOC.asked.clear();SOC.last={};queueMicrotask(()=>{if(FDB&&L.ok())lobTell()})};L.on(()=>{if(L.ok()!=SOC.on)socTick()});SOC.key&&socTell()};setInterval(()=>{ex();socTick()},1000)}
