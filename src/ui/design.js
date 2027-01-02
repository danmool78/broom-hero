/* ───────── 무기 꾸미기 화면 (제작자만) ─────────
   무기와 강화 단계를 고르고, 몸통, 날, 무늬, 색을 조립한다. 여러 개를 꾸민 뒤 한꺼번에 게임에 넣는다 */
let dzCan=()=>false,dzSend=async()=>{},dzT='v',dzQ=0,dzPic={},dzBusy=false,dzNo=false;
// 아직 안 넣은 디자인은 기기에 적어 둔다
const DZKEY='broom-hero-draft',dzKeep=()=>{try{localStorage.setItem(DZKEY,JSON.stringify(DSE.d))}catch{}},dzLoad=()=>{const r={};try{for(const[k,c]of Object.entries(JSON.parse(localStorage.getItem(DZKEY)||'{}'))){const[id,t]=k.split('/');if(DSP[id]&&/^\d{1,2}$/.test(t)&&t<=DSTOP&&(c===''||dsOk(id,c))&&c!=(LOOKS[id]?.[t]??''))r[id+'/'+t]=c}}catch{}return r};
const DZN={katana:['손잡이','날'],spear:['손잡이','날'],dagger:['','날'],fist:['몸통','날'],shield:['칼','방패'],gun:['몸통','총구']},dzId=()=>DSE.id+'/'+DSE.t,dzL=()=>Math.min(DSE.t,MAX),dzNow=()=>dsOf(DSE.id,dzL()),dzLeft=()=>Object.keys(DSE.d).length;
// 아직 안 꾸민 단계는 그 단계에 어울리는 조합에서 시작한다
const dzBase=()=>{const d=DSP[DSE.id],t=DSE.t;return dzNow()||d[0][t%d[0].length]+d[1][t%d[1].length]+DA[t%12]+'001'};
const dzParts=()=>{const d=DSP[DSE.id];return{v:d[0],f:d[2]?.includes(dzBase()[0])||d[1].length<2?'':d[1],t:DA}};
const dzPrev=()=>{for(let t=DSE.t-1;t>=0;t--){const c=DSE.d[DSE.id+'/'+t]??LOOKS[DSE.id]?.[t];if(c)return c}return''};
function design(){if(busy>0||FM!='w'||!dzCan())return;const id=MAIN(S.eq),t=Math.min(DSTOP,E.lv+E.ov);dzNo=false;DSE={id,t,d:dzLoad()};dzPic={};dzT='v';$('forge').classList.add('dz');$('dz').hidden=false;$('fp').scrollTop=0;dzDraw();$('dzh').focus({preventScroll:true})}
function dzEnd(){if(!DSE)return;DSE=null;dzQ++;dzPic={};$('dz').hidden=true;$('forge').classList.remove('dz');if(mode=='forge'){putWeapon();drawForge()}}
// 게임에 이미 있는 모습과 같아지면 바꾼 목록에서 뺀다
function dzSet(c){if(!DSE||dzBusy)return;if(c==(LOOKS[DSE.id]?.[DSE.t]??''))delete DSE.d[dzId()];else DSE.d[dzId()]=c;dzKeep();dzDraw()}
function dzMove(w,t){if(dzBusy)return;const K=Object.keys(DSP);DSE.id=K[(K.indexOf(DSE.id)+w+K.length)%K.length];DSE.t=clamp(DSE.t+t,0,DSTOP);if(w)dzT='v';$('dzg').scrollTop=0;dzPic={};dzDraw()}
const dzPut=(i,x)=>{const c=[...dzBase()];c[i]=x;return c.join('')};
function dzDraw(){putWeapon();const P0=dzParts(),now=dzNow(),c=dzBase(),g=$('dzg'),q=++dzQ,l=dzL(),n=dzLeft(),N=DZN[DSE.id]||['몸통','장식'];if(dzT!='c'&&P0[dzT].length<2)dzT=P0.f.length>1?'f':'t';
 $('dzh').textContent=DSE.id=='broom'?'빗자루':item(DSE.id).n;$('dzn').textContent=`+${DSE.t} ${DSE.t>MAX?evoOf(DSE.t-MAX).nm:cwBase(DSE.id,l,'vib').n}`;$('dzm').disabled=!DSE.t;$('dzp').disabled=DSE.t>=DSTOP;
 [...$('dzt').children].forEach((b,i)=>{const k=b.dataset.t;if(i<2)b.textContent=N[i];b.hidden=k!='c'&&P0[k].length<2;b.setAttribute('aria-pressed',k==dzT)});$('dzo').disabled=!now;$('dzl').disabled=!dzPrev();$('dzs').disabled=!n||dzBusy;$('dzs').textContent=dzBusy?'넣는 중…':n&&dzNo?`디자인 복사 (${n}개)`:n?`게임에 넣기 (${n}개)`:'게임에 넣기';
 const y=g.dataset.t==dzT?g.scrollTop:0;g.dataset.t=dzT;g.className=dzT=='c'?'c':'';const E0=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
 if(dzT=='c'){g.replaceChildren(...[['몸',DCM,3],['장식',DCK,4],['빛',DCG,5]].map(([n,L,i])=>{const r=E0('div','cr');r.setAttribute('role','group');r.setAttribute('aria-label',n+' 색');r.append(E0('b','',n),...L.map(([nm,h],j)=>{const b=E0('button'),x=j.toString(36);b.style.setProperty('--c','#'+h.toString(16).padStart(6,'0'));b.setAttribute('aria-label',nm);b.title=nm;b.setAttribute('aria-pressed',!!now&&c[i]==x);b.onclick=()=>{audio();dzSet(dzPut(i,x))};return b}));return r}));return}
 const i='vft'.indexOf(dzT),todo=[];g.replaceChildren(...[...P0[dzT]].map((x,j)=>{const b=E0('button'),k=dzPut(i,x),m=E0('img');m.alt='';if(dzPic[k])m.src=dzPic[k];else todo.push([m,k]);b.append(m,E0('small','',dzT=='t'?DTH[j]:N[i]+' '+(j+1)));b.setAttribute('aria-pressed',!!now&&c[i]==x);b.onclick=()=>{audio();dzSet(k)};return b}));g.scrollTop=y;
 // 그림은 하나씩 그려서 화면이 멈추지 않게 한다
 const next=()=>{if(q!=dzQ||!DSE||!todo.length)return;const[m,k]=todo.shift(),id=dzId(),has=id in DSE.d,was=DSE.d[id];DSE.d[id]=k;try{m.src=dzPic[k]=snap(DSE.id,l,'vib')}finally{if(has)DSE.d[id]=was;else delete DSE.d[id]}setTimeout(next,8)};setTimeout(next,8)}
function dzRandom(){const d=DSP[DSE.id],r=s=>s[Math.random()*s.length|0],n=k=>(Math.random()*k|0).toString(36);let c;do c=r(d[0])+r(d[1])+r(DA)+n(DCM.length)+n(DCK.length)+n(DCG.length);while(c==dzNow());dzSet(c)}
async function dzCopy(){const t='무기 디자인: '+Object.entries(DSE.d).map(([k,c])=>k+'='+(c||'원래대로')).join(' ');try{await navigator.clipboard.writeText(t);toast('복사했어요! Claude 대화에 붙여넣어 주세요',5000)}catch{prompt('길게 눌러 복사하세요',t)}}
async function dzSave(){if(dzBusy||!DSE)return;if(dzNo)return dzCopy();const q=DSE,d={...q.d};dzBusy=true;dzDraw();let t='모두의 게임에 들어갔어요!';try{await dzSend(d);for(const k in d){const[id,s]=k.split('/');(LOOKS[id]??={})[s]=d[k];if(!d[k])delete LOOKS[id][s];if(q.d[k]===d[k])delete q.d[k]}if(DSE==q)dzKeep();sfx.up()}catch(e){dzNo=/PERMISSION/i.test(e?.code||e?.message||'');t=dzNo?'디자인을 복사해서 Claude에게 보내 주세요. 대신 넣어 줘요!':'못 넣었어요. 인터넷을 확인하고 다시 눌러 주세요';sfx.fail()}dzBusy=false;toast(t,3500);if(DSE)dzDraw()}
$('dsb').onclick=()=>{audio();design()};$('dzx').onclick=()=>{if(!dzBusy)dzEnd()};$('dzs').onclick=()=>{audio();dzSave()};$('dzr').onclick=()=>{audio();dzRandom()};$('dzo').onclick=()=>{audio();dzSet('')};$('dzl').onclick=()=>{audio();dzSet(dzPrev())};
$('dza').onclick=()=>dzMove(-1,0);$('dzb').onclick=()=>dzMove(1,0);$('dzm').onclick=()=>dzMove(0,-1);$('dzp').onclick=()=>dzMove(0,1);
$('dzt').onclick=e=>{const b=e.target.closest('button');if(b){audio();dzT=b.dataset.t;dzDraw()}};
