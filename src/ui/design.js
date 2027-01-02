/* ───────── 무기와 갑옷 꾸미기 화면 (제작자만) ─────────
   무기와 강화 단계를 고르고, 몸통, 날, 무늬, 색을 조립한다. 여러 개를 꾸민 뒤 한꺼번에 게임에 넣는다 */
let dzCan=()=>false,dzSend=async()=>{},dzT='v',dzQ=0,dzPic={},dzBusy=false,dzNo=false;
// 아직 안 넣은 디자인은 기기에 적어 둔다
const DZKEY='broom-hero-draft',dzKeep=()=>{try{localStorage.setItem(DZKEY,JSON.stringify(DSE.d))}catch{}},dzLoad=()=>{const r={};try{for(const[k,c]of Object.entries(JSON.parse(localStorage.getItem(DZKEY)||'{}'))){const[id,t]=k.split('/');if((DSP[id]||isAr(id))&&/^\d{1,2}$/.test(t)&&t<=DSTOP&&(c===''||dsOk(id,c))&&c!=(LOOKS[id]?.[t]??''))r[id+'/'+t]=c}}catch{}return r};
const DZN={katana:['손잡이','날'],spear:['손잡이','날'],dagger:['','날'],fist:['몸통','날'],shield:['칼','방패'],gun:['몸통','총구']},dzId=()=>DSE.id+'/'+DSE.t,dzAr=()=>isAr(DSE.id),dzA=()=>DSE.id.slice(2),dzSid=()=>dzAr()?dzA()=='base'?'armor':'armor:'+dzA():DSE.id,dzL=()=>Math.min(DSE.t,dzAr()?AMAX:MAX),dzNow=()=>dsOf(dzSid(),dzL()),dzLeft=()=>Object.keys(DSE.d).length;
// 아직 안 꾸민 단계는 그 단계에 어울리는 조합에서 시작한다
const dzBase=()=>{if(dzAr())return dzNow()||arBase(dzA(),DSE.t);const d=DSP[DSE.id],t=DSE.t;return dzNow()||d[0][t%d[0].length]+d[1][t%d[1].length]+DA[t%12]+'001'};
// 고르는 칸들: k 이름표, n 보이는 이름, o 고를 글자들, i 몇째 글자, s 글자마다 이름
const dzTabs=()=>{const abc=n=>DA.slice(0,n);if(dzAr())return[...DAP.map(([n,s],i)=>({k:'a'+i,n,o:i==6&&dzA()=='base'?'':abc(s.length),i,s})),{k:'c',n:'색'}];const d=DSP[DSE.id],N=DZN[DSE.id]||['몸통','장식'];return[{k:'v',n:N[0],o:d[0],i:0},{k:'f',n:N[1],o:d[2]?.includes(dzBase()[0])?'':d[1],i:1},{k:'t',n:'무늬',o:DA,i:2,s:DTH},{k:'c',n:'색'}].filter(t=>t.k=='c'||t.o.length>1)},dzName=()=>dzAr()?dzA()=='base'?'기본 갑옷':ASET.find(a=>a.id==dzA()).n0:DSE.id=='broom'?'빗자루':item(DSE.id).n;
const dzPrev=()=>{for(let t=DSE.t-1;t>=0;t--){const c=DSE.d[DSE.id+'/'+t]??LOOKS[DSE.id]?.[t];if(c)return c}return''};
function design(){if(busy>0||FM=='p'||!dzCan())return;const ar=FM=='a',id=ar?'ar'+armId():MAIN(S.eq),t=Math.min(DSTOP,ar?aLv()+ovA(armId()):E.lv+E.ov);dzNo=false;DSE={id,t,d:dzLoad()};dzPic={};dzT='';$('forge').classList.add('dz');$('dz').hidden=false;$('fp').scrollTop=0;dzDraw();$('dzh').focus({preventScroll:true})}
function dzEnd(){if(!DSE)return;DSE=null;dzQ++;dzPic={};$('dz').hidden=true;$('forge').classList.remove('dz');if(mode=='forge'){putWeapon();drawForge()}}
// 게임에 이미 있는 모습과 같아지면 바꾼 목록에서 뺀다
function dzSet(c){if(!DSE||dzBusy)return;if(c==(LOOKS[DSE.id]?.[DSE.t]??''))delete DSE.d[dzId()];else DSE.d[dzId()]=c;dzKeep();dzDraw()}
function dzMove(w,t){if(dzBusy)return;const K=dzAr()?DSA.map(a=>'ar'+a):Object.keys(DSP);DSE.id=K[(K.indexOf(DSE.id)+w+K.length)%K.length];DSE.t=clamp(DSE.t+t,0,DSTOP);if(w&&!dzAr())dzT='';$('dzg').scrollTop=0;dzPic={};dzDraw()}
const dzPut=(i,x)=>{const c=[...dzBase()];c[i]=x;return c.join('')};
function dzDraw(){putWeapon();const ar=dzAr(),Q=dzTabs(),now=dzNow(),c=dzBase(),g=$('dzg'),q=++dzQ,l=dzL(),n=dzLeft(),cur=Q.find(t=>t.k==dzT&&t.o!='')||Q[0];dzT=cur.k;
 $('dzh').textContent=dzName();$('dzn').textContent=`+${DSE.t} ${ar?aName(dzA(),l):DSE.t>MAX?evoOf(DSE.t-MAX).nm:cwBase(DSE.id,l,'vib').n}`;$('dzm').disabled=!DSE.t;$('dzp').disabled=DSE.t>=DSTOP;
 const E0=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},T0=$('dzt');T0.className=ar?'ar':'';
 const ks=Q.filter(t=>t.o!='');if(T0.dataset.k!=ks.map(t=>t.k+t.n).join()){T0.dataset.k=ks.map(t=>t.k+t.n).join();T0.replaceChildren(...ks.map(t=>{const b=E0('button','',t.n);b.dataset.t=t.k;return b}))}for(const b of T0.children)b.setAttribute('aria-pressed',b.dataset.t==dzT);
 $('dzo').disabled=!now;$('dzl').disabled=!dzPrev();$('dzs').disabled=!n||dzBusy;$('dzs').textContent=dzBusy?'넣는 중…':n&&dzNo?`디자인 복사 (${n}개)`:n?`게임에 넣기 (${n}개)`:'게임에 넣기';
 const y=g.dataset.t==dzT?g.scrollTop:0;g.dataset.t=dzT;g.className=dzT=='c'?ar?'c ar':'c':'';
 if(dzT=='c'){const at=ar?7:3,pal=ar&&arPal(dzA(),DSE.t);g.replaceChildren(...[['몸',DCM],[ar?'테':'장식',DCK],['빛',DCG]].map(([n,L],ci)=>{const i=at+ci,r=E0('div','cr');r.setAttribute('role','group');r.setAttribute('aria-label',n+' 색');const sw=(nm,h,x)=>{const b=E0('button');b.style.setProperty('--c','#'+h.toString(16).padStart(6,'0'));b.setAttribute('aria-label',nm);b.title=nm;b.setAttribute('aria-pressed',(ar||!!now)&&c[i]==x);b.onclick=()=>{audio();dzSet(dzPut(i,x))};return b};r.append(E0('b','',n),...L.map(([nm,h],j)=>sw(nm,h,j.toString(36))));if(ar){const b=sw('원래 색',pal[ci]??0xffe98a,'c');b.textContent='원래';b.className='og';r.append(b)}return r}));return}
 const{i,o,s:nm}=cur,todo=[];g.replaceChildren(...[...o].map((x,j)=>{const b=E0('button'),k=dzPut(i,x),m=E0('img');m.alt='';if(dzPic[k])m.src=dzPic[k];else todo.push([m,k]);b.append(m,E0('small','',nm?nm[j]:cur.n+' '+(j+1)));b.setAttribute('aria-pressed',(ar||!!now)&&c[i]==x);b.onclick=()=>{audio();dzSet(k)};return b}));g.scrollTop=y;
 // 그림은 하나씩 그려서 화면이 멈추지 않게 한다
 const next=()=>{if(q!=dzQ||!DSE||!todo.length)return;const[m,k]=todo.shift(),id=dzId(),has=id in DSE.d,was=DSE.d[id];DSE.d[id]=k;try{m.src=dzPic[k]=snap(dzSid(),l,'vib')}finally{if(has)DSE.d[id]=was;else delete DSE.d[id]}setTimeout(next,8)};setTimeout(next,8)}
function dzRandom(){if(dzAr()){const n=k=>(Math.random()*k|0).toString(36);let c;do c=DAP.map(([,s],i)=>i==6&&dzA()=='base'?'b':i==6?dzBase()[6]:n(s.length)).join('')+n(DCM.length)+n(DCK.length)+n(DCG.length);while(c==dzNow());return dzSet(c)}const d=DSP[DSE.id],r=s=>s[Math.random()*s.length|0],n=k=>(Math.random()*k|0).toString(36);let c;do c=r(d[0])+r(d[1])+r(DA)+n(DCM.length)+n(DCK.length)+n(DCG.length);while(c==dzNow());dzSet(c)}
const dzText=()=>'디자인: '+Object.entries(DSE.d).map(([k,c])=>k+'='+(c||'원래대로')).join(' '),dzDone='복사했어요! Claude 대화에 붙여넣어 주세요';
async function dzCopy(){const t=dzText();try{await navigator.clipboard.writeText(t);toast(dzDone,5000)}catch{prompt('길게 눌러 복사하세요',t)}}
// 아이폰은 누른 그 순간에만 복사할 수 있어서, 보내기 전에 먼저 복사해 둔다. 서버가 안 받아도 한 번만 누르면 된다
async function dzSave(){if(dzBusy||!DSE)return;if(dzNo)return dzCopy();const q=DSE,d={...q.d};let cp=null;try{cp=navigator.clipboard.writeText(dzText()).then(()=>true,()=>false)}catch{}dzBusy=true;dzDraw();let t='모두의 게임에 들어갔어요!';try{await dzSend(d);for(const k in d){const[id,s]=k.split('/');(LOOKS[id]??={})[s]=d[k];if(!d[k])delete LOOKS[id][s];if(q.d[k]===d[k])delete q.d[k]}if(DSE==q)dzKeep();sfx.up()}catch(e){dzNo=/PERMISSION/i.test(e?.code||e?.message||'');t=dzNo?await cp?dzDone:'디자인 복사를 한 번 더 눌러 주세요':'못 넣었어요. 인터넷을 확인하고 다시 눌러 주세요';sfx.fail()}dzBusy=false;toast(t,3500);if(DSE)dzDraw()}
$('dsb').onclick=()=>{audio();design()};$('dzx').onclick=()=>{if(!dzBusy)dzEnd()};$('dzs').onclick=()=>{audio();dzSave()};$('dzr').onclick=()=>{audio();dzRandom()};$('dzo').onclick=()=>{audio();dzSet('')};$('dzl').onclick=()=>{audio();dzSet(dzPrev())};
$('dza').onclick=()=>dzMove(-1,0);$('dzb').onclick=()=>dzMove(1,0);$('dzm').onclick=()=>dzMove(0,-1);$('dzp').onclick=()=>dzMove(0,1);
$('dzt').onclick=e=>{const b=e.target.closest('button');if(b){audio();dzT=b.dataset.t;dzDraw()}};
