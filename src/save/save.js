/* ───────── 저장 ───────── */
const KEY='broom-hero-v1',fresh=()=>({lv:0,gold:0,ride:false,war:1,pity:0,mute:false,met:false,eq:'broom',items:{},p:'',pw:[],ov:0,arm:{lv:0,pity:0},arms:{},aeq:'base',ai:true,nomu:false,cam:0,camTip:true,pets:{},pet:'',st:{},ach:{},ttl:'',map:'field',mw:{},dq:{d:'',n:{},c:[0,0,0,0]},fl:[],ld:{},dg:{},lok:0,gd:0,ls:0,xp:0,sp:{p:0,h:0,s:0,l:0},fr:[],fk:'',mk:0});
let S=fresh(),sel=1;
// 웹사이트에서는 계정이 onSave 로 서버에도 보낸다 (net/account.js)
let onSave=()=>{};const save=()=>{S.gold=S.gold>=0?Math.min(GOLDMAX,S.gold):0;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}onSave()};
const load=d=>{try{const o=d||JSON.parse(localStorage.getItem(KEY));if(o){for(const k in S)if(typeof o[k]===typeof S[k])S[k]=o[k];
 if(!MAPS[S.map]||!Object.hasOwn(MAPS,S.map))S.map='field';S.mw=Object.fromEntries(Object.keys(MAPS).filter(k=>o.mw?.[k]).map(k=>[k,1]));
 // 안내가 생기기 전부터 하던 사람에게는 안내하지 않는다
 if(typeof o.gd!='number'&&o.met)S.gd=99;
 // 레벨이 생기기 전부터 하던 사람은 지금까지 깬 전쟁만큼 레벨을 받는다
 if(typeof o.xp!='number')S.xp=xpAt(clamp(o.war|0,1,LVMAX));
 // 갑옷이 없던 예전 저장: 무기 단계에 맞는 갑옷을 선물한다
 if(!o.arm){const t=Math.max(0,o.lv|0,...Object.values(o.items||{}).map(i=>i?.lv|0));S.arm={lv:t>=8?4:t>=4?2:0,pity:0}}}}catch{}const over=(o,top)=>o&&(o.lv|0)>=top?Math.max(0,o.ov|0):0;S.arm={lv:clamp(S.arm?.lv|0,0,AMAX),pity:Math.max(0,S.arm?.pity|0),ov:over(S.arm,AMAX)};const am={};for(const a of ASET){const o=S.arms?.[a.id];if(o)am[a.id]={lv:clamp(o.lv|0,0,AMAX),pity:Math.max(0,o.pity|0),ov:over(o,AMAX)}}S.arms=am;if(!Object.hasOwn(am,S.aeq))S.aeq='base';S.lv=clamp(S.lv|0,0,MAX);S.ov=over(S,MAX);const fix=(o,q)=>{q.pw=(Array.isArray(o.pw)?o.pw:[]).filter(k=>POW[k]);if(q.lv==MAX&&!q.pw.length)q.pw=['vib'];q.p=q.pw.includes(o.p)?o.p:q.pw[0]||'';return q};fix(S,S);const it={};for(const i of SHOP){const o=S.items?.[i.id];if(o)it[i.id]=fix(o,{lv:clamp(o.lv|0,0,MAX),pity:Math.max(0,o.pity|0),ov:over(o,MAX)})}for(const k in S.items||{})if(k.includes('+')&&item(k)){const o=S.items[k];if(o)it[k]=fix(o,{lv:clamp(o.lv|0,0,MAX),pity:Math.max(0,o.pity|0),ov:over(o,MAX)})}S.items=it;const pt={};for(const p of PETS){const o=S.pets?.[p.id];if(o)pt[p.id]={lv:Math.max(0,o.lv|0),pity:Math.max(0,o.pity|0)}}S.pets=pt;S.ride=!!pt.horse&&(S.pet=='horse'||!!S.ride);if(S.pet=='horse'||!Object.hasOwn(pt,S.pet))S.pet='';const sv={};for(const k in S.st||{})if(Number.isFinite(S.st[k]))sv[k]=Math.max(0,S.st[k]);S.st=sv;
 // 오늘의 임무와 정복한 동네
 const dq=S.dq||{},dn={};for(const k in dq.n||{})if(dq.n[k]>0)dn[k]=dq.n[k]|0;S.dq={d:String(dq.d||''),n:dn,c:[0,1,2,3].map(i=>dq.c?.[i]?1:0)};
 // 내가 깃발을 꽂은 땅 (뺏겼는지 알려 주려고 적어 둔다)
 S.ld=Object.fromEntries(Object.entries(S.ld||{}).filter(([k,v])=>/^p\d{1,2}$/.test(k)&&v>0).map(([k,v])=>[k,v|0]));
 // 땅마다 이미 경험치를 받은 방어 횟수
 S.dg=Object.fromEntries(Object.entries(S.dg||{}).filter(([k,v])=>/^p\d{1,2}$/.test(k)&&v>0&&S.ld[k]).map(([k,v])=>[k,Math.min(1e6,v|0)]));
 S.fl=(Array.isArray(S.fl)?S.fl:[]).filter(f=>f&&typeof f.n=='string'&&typeof f.k=='string'&&(f.k=='me'||Math.abs(f.la)<=80&&Math.abs(f.ln)<=180)).slice(0,80).map(f=>f.k=='me'?{n:'우리 동네',k:'me'}:{n:f.n.slice(0,20),k:f.k,la:+f.la,ln:+f.ln});
 // 친구: k 둘만 아는 자리, s 내 쪽, n 별명. fk 는 내 열쇠
 S.fr=(Array.isArray(S.fr)?S.fr:[]).filter(f=>f&&/^[0-9a-f]{40}$/.test(f.k)&&(f.s=='a'||f.s=='b')).slice(0,30).map(f=>({k:f.k,s:f.s,n:String(f.n??'').slice(0,10),h:f.h?1:0}));if(S.fk.length>300)S.fk='';
 const ac={};for(const a of ACH)if(S.ach?.[a.id])ac[a.id]=1;S.ach=ac;if(!Object.hasOwn(ac,S.ttl))S.ttl='';if(S.eq!='broom'&&!Object.hasOwn(it,S.eq))S.eq='broom';S.war=Math.max(1,S.war|0);S.gd=clamp(S.gd|0,0,99);S.ls=clamp(S.ls|0,0,CHEER);S.gold=Number.isFinite(S.gold)?clamp(Math.floor(S.gold),0,GOLDMAX):0;S.pity=clamp(S.pity|0,0,99);S.xp=Number.isFinite(S.xp)?clamp(Math.floor(S.xp),0,1e12):0;S.sp=Object.fromEntries(Object.entries(HSTAT).map(([k,h])=>[k,clamp(S.sp?.[k]|0,0,h.top||LVMAX)]));if(spLeft()<0)S.sp=fresh().sp;S.lok=S.lok?1:0;S.cam=clamp(S.cam|0,0,4)};

