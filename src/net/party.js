const NET={link:null,pt:'',role:'',sid:0,acc:0,seq:0,got:{},note:''},TEAM=4,HZ=.08;
const KC=['ally','boss',...Object.keys(KIND).filter(k=>k!='boss')],fin=(v,a,b,d=0)=>Number.isFinite(v)?clamp(v,a,b):d,list=v=>Array.isArray(v)?v:[],obj=v=>v&&typeof v=='object'&&!Array.isArray(v)?v:{};
const peers=()=>NET.link?NET.link.peers():[],me=()=>NET.link?.me()||'',mates=h=>peers().filter(p=>p.presence.pt===h),hostOf=()=>peers().find(p=>p.peer==NET.pt),warOf=p=>{const s=obj(p?.presence.s);return Number.isInteger(s.i)&&!s.e&&s.i!=NET.left?s:null};
const nameOf=p=>NET.link.name(p)||'용사 '+p.peer.slice(0,3),tell=d=>NET.link?.send(d);
const myLook=()=>({eq:S.eq,lv:E.lv,p:E.p,aeq:S.aeq,al:aLv(),ov:E.ov,ao:ovA(armId()),pe:S.pet,pl:petLv(S.pet),ti:S.ttl,dw:S.st.duel||0,hl:heroLv(),...NET.ex});
const lvTag=p=>{const l=Math.round(fin(obj(p?.presence.look).hl,0,LVMAX));return l?`Lv.${l} `:''};
// 다른 사람의 무기와 갑옷으로 영웅을 만든다. 받은 값은 아는 것만 쓴다
function lookOf(k){k=obj(k);const o=S,ff=B?.fair;if(B)B.fair=false;const lv=Math.round(fin(k.lv,0,MAX)),al=Math.round(fin(k.al,0,AMAX)),ov=lv==MAX?Math.round(fin(k.ov,0,9999)):0,ao=al==AMAX?Math.round(fin(k.ao,0,9999)):0;try{S=fresh();const id=item(k.eq)?.id,p=PK.includes(k.p)?k.p:'',a=ASET.find(a=>a.id===k.aeq)?.id;if(id){S.eq=id;S.items[id]={lv,pity:0,p,pw:[],ov}}else{S.lv=lv;S.p=p;S.ov=ov}if(a){S.aeq=a;S.arms[a]={lv:al,pity:0,ov:ao}}else S.arm={lv:al,pity:0,ov:ao};return{rig:heroRig(),wp:held(),w:{...cw()},lv:lv+ov,pet:petOf(k.pe)?petMesh(k.pe,Math.round(fin(k.pl,0,9999))):null}}finally{S=o;if(B)B.fair=ff}}
function openRoom(){NET.pt=me();NET.note='';tell({pt:NET.pt,w:sel,md:mdOut(),s:null});drawParty()}
function joinRoom(h){if(mates(h).length>=TEAM)return;NET.pt=h;NET.note='';tell({pt:h,s:null});drawParty()}
function leaveRoom(t=''){NET.pt='';NET.note=t;NET.role='';tell({pt:null,w:null,s:null,u:null,r:null,dm:null,h:null,o:null,fz:null,ch:null,pv:null});drawParty()}
function startTogether(){NET.role='host';NET.sid=1+Math.random()*1e9|0;NET.df=DO.f;NET.sc={};NET.rd=1;NET.db=DO.b;NET.mul=1+.7*(Math.min(TEAM,mates(NET.pt).length)-1);go(sel,NET.md||'');netReset()}
function enterWar(s){NET.role='guest';NET.sid=s.i;NET.df=s.f===1;NET.sc={};NET.rd=1;NET.db=s.b===3?3:1;tell({w:null});go(Math.round(fin(s.n,1,999,1)),['raid','duel'].includes(s.m)?s.m:'',typeof s.mp=='string'&&Object.hasOwn(MAPS,s.mp)?s.mp:'field');netReset()}
function netReset(){Object.assign(NET,{acc:0,got:{},rem:{},dm:0,atk:0,sk:0,out:{},fz:0,ch:[],rings:{},q:-1,qt:performance.now()});B.ids=0;B.freeze=0;P.id=0;duelReset();NET.win='';NET.seen=false;tell({look:myLook(),pv:null,o:null,ch:null,fz:null,u:null,r:null,dm:null});netSend()}
