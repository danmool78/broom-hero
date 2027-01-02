/* ───────── 땅 주인과 진짜 대결 (웹사이트용) ─────────
   남의 땅에 도전하면 주인에게 알린다. 주인이 게임을 켜 놓았으면 3분까지 기다렸다가 강화한 무기 그대로 3판 2승을 겨룬다.
   주인이 없거나, 맡기거나, 3분 안에 안 나오면 늘 하던 대로 주인의 모습을 한 대장과 싸운다.
   broomwar/call/주인번호 = {p 땅, n 도전자 별명, b 도전자 번호, c 방 번호(끝나면 빈칸), x, t}
   broomwar/callok/주인번호 = {v 1 보았다 2 간다 3 맡긴다, x, t 어느 도전에 대한 답인지} */
const LDWAIT=180e3,LDSEE=6e3;let LDU=null,ldCall=null,ldRef=null,ldSeen=0,ldQuiet=0,ldOff=0;const ldSkip=new Map;
async function ldWrite(o){const m=rankMe;if(!m)throw 0;for(let i=0;;i++)try{const x=Date.now();await slow(FDB.ref('broomwar').update({['rankkeys/'+m.id]:{k:m.key,x},...o(x)}));return}catch(e){if(i>1)throw e;await new Promise(r=>setTimeout(r,120))}}
const ldTell=c=>{const q=LDU;return ldWrite(x=>({['call/'+q.oid]:{p:q.p.id,n:mild(rankName()),b:rankMe.id,c,x,t:firebase.database.ServerValue.TIMESTAMP}}))};
/* 도전하는 쪽 */
async function ldAsk(p,n){const was=LAND[p.id],q=LDU={host:1,p,n,was,oid:was.id,t0:performance.now(),st:'ask'};$('land').hidden=true;ldDraw();
 try{await rankFind();const c=pick(6,ABC);if(!await NET.link.enter(c)||LDU!=q)throw 0;q.code=c;NET.md='duel';q.do=[DO.f,DO.b];DO.f=0;DO.b=3;NET.pt=me();NET.note='';tell({pt:NET.pt,w:sel,md:mdOut(),s:null});await ldTell(c);
  if(LDU!=q)return;q.t1=performance.now();q.ref=FDB.ref('broomwar/callok/'+q.oid);let call=0;const cr=await slow(FDB.ref('broomwar/call/'+q.oid).get());call=cr.val()?.t;if(LDU!=q)return;
  q.ref.on('value',s=>{const v=s.val();if(LDU!=q||v?.t!==call)return;if(v.v==3){ldPlain('주인이 깃발 용사에게 맡겼어요!');ldSkip.set(q.oid,performance.now())}else{if(v.v==2&&q.st!='come')q.t2=performance.now();q.st=v.v==2?'come':'wait';ldDraw()}},()=>ldPlain())}catch{if(LDU==q){ldOff=performance.now();ldPlain()}}}
function ldClose(){const q=LDU;if(!q)return;q.ref?.off();if(q.do)[DO.f,DO.b]=q.do;if(q.host&&q.code)ldTell('').catch(()=>{});LDU=null;NET.md='';if(NET.pt)leaveRoom();$('ldu').hidden=true}
// 기다리지 않고 늘 하던 싸움으로
function ldPlain(t){const q=LDU;if(!q||q.st=='go')return;ldClose();if(mode!='forge')return;if(t)toast(t,3500);landGo(q.p,q.n)}
function landGo(p,n){S.lok=1;PL=p;S.map='real';save();$('land').hidden=true;drawForge();go(n)}
function ldDraw(){const q=LDU,on=!!q?.host&&q.st!='go'&&mode=='forge';$('ldu').hidden=!on;if(!on)return;const s=Math.max(0,Math.ceil((LDWAIT-performance.now()+(q.t1||q.t0))/1000));$('lduh').textContent=q.p.n;$('ldut').textContent=q.st=='ask'?'땅 주인이 있는지 살펴보는 중…':q.st=='come'?`${mild(q.was.n)} 용사가 오고 있어요!`:`${mild(q.was.n)} 용사가 접속해 있어요! 직접 나오길 기다려요.`;$('lduc').textContent=q.st=='wait'?`${s/60|0}:${String(s%60).padStart(2,'0')}`:'';$('ldup').hidden=q.st=='ask'}
/* 지키는 쪽 */
const ldFree=()=>['forge','shop','battle','king'].includes(mode)&&!document.hidden;
function ldListen(){const id=ACC&&accReady&&rankMe&&Object.keys(S.ld).length&&NET.link?.ok()?rankMe.id:'';if(ldRef&&ldRef.key!==id){ldRef.off();ldRef=null;ldCall=null}if(!id||ldRef||ldOff&&performance.now()-ldOff<6e5)return;const r=ldRef=FDB.ref('broomwar/call/'+id);r.on('value',s=>{const v=obj(s.val());ldCall=cleanCode(v.c)===v.c&&v.c.length==6&&S.ld[v.p]&&PLACES.some(p=>p.id==v.p)?{...v,n:mild(v.n)}:null;ldTick()},()=>{ldRef=null;ldOff=performance.now()})}
const ldSay=v=>{const t=ldCall.t;return ldWrite(x=>({['callok/'+rankMe.id]:{v,x,t}})).catch(()=>{})};
function ldTick(){const q=LDU,now=performance.now();if(q?.host&&q.st!='go'){if(mates(NET.pt).length>1&&NET.pt)ldFight();else if(q.st=='ask'?now-(q.t1||q.t0+9e3)>LDSEE:q.st=='come'?now-q.t2>25e3:now-q.t1>LDWAIT)ldPlain(q.st=='ask'?'땅 주인이 쉬고 있어요. 바로 싸워요!':'주인이 오지 않았어요. 바로 싸워요!')}ldDraw();
 ldListen();const c=ldCall,live=c&&srvNow()-c.t<LDWAIT&&ldSeen!=-c.t;if(live&&ldSeen!=c.t&&ldFree()){ldSeen=c.t;if(NET.pt||LDU||now<ldQuiet){ldSeen=-c.t;ldSay(3);if(now>=ldQuiet)toast(`${c.n} 용사가 내 땅에 도전했어요! 깃발 용사가 대신 막아요`,5000)}else{ldSay(1);sfx.horn();if(mode=='battle'||mode=='king')toast(`${c.n} 용사가 내 땅에 도전했어요! 이 싸움이 끝나면 막으러 갈 수 있어요`,5000)}}
 // 강화하거나 상점에 있을 때도 바로 뜬다
 const on=live&&ldSeen==c.t&&(mode=='forge'||mode=='shop')&&!NET.pt&&!LDU;$('ldi').hidden=!on;if(on){$('ldit').textContent=`${c.n} 용사가 ${PLACES.find(p=>p.id==c.p).n} 땅을 노려요!`;const s=Math.max(0,Math.ceil((LDWAIT-srvNow()+c.t)/1000));$('ldig').textContent=LAND?.[c.p]?ldGearTxt(LAND[c.p].g):'';$('ldic').textContent=`${s/60|0}:${String(s%60).padStart(2,'0')}`}}
function ldGuard(){const c=ldCall;if(!c)return;audio();
 // 망치질이 끝나면 간다
 if(busy>0){ldSay(2);$('ldi1').textContent='강화가 끝나면 가요…';setTimeout(ldGuard,200);return}$('ldi1').textContent='직접 막기';if(DSE)dzEnd();if(mode=='shop')forge();ldSeen=-c.t;ldSay(2);$('ldi').hidden=$('land').hidden=true;LDU={host:0,st:'go',n0:c.n,p:PLACES.find(p=>p.id==c.p),t0:performance.now()};goRoom(c.c)}
function ldLeave(){ldSeen=-ldCall.t;ldQuiet=performance.now()+6e5;ldSay(3);$('ldi').hidden=true}
/* 지킬 때는 깃발을 꽂을 때의 레벨과 무기, 갑옷으로만 싸운다. 그동안 저장에는 진짜 것이 적히게 한다(toJSON) */
const ldKeep=['eq','lv','ov','p','pw','pity','items','arm','arms','aeq','xp','sp'];let ldReal=null;
const ldGear=g=>{const k=landSee(g),id=item(k.eq)?.id||'broom',lv=clamp(k.lv|0,0,MAX),al=clamp(k.al|0,0,AMAX),a=ASET.find(a=>a.id==k.aeq)?.id||'base';return{id,lv,a,al,ov:lv==MAX?Math.max(0,k.ov|0):0,ao:al==AMAX?Math.max(0,k.ao|0):0,p:PK.includes(k.p)?k.p:lv==MAX?'vib':'',hl:k.hl,sp:k.sp}};
const ldGearTxt=g=>{const k=ldGear(g);return`${k.id=='broom'?'빗자루':item(k.id).n} +${k.lv+k.ov}${k.hl?` · Lv.${k.hl}`:''}`};
function ldWear(g,top=LVMAX){if(ldReal)return;const k=ldGear(g);
 // 낮은 땅에서는 그 땅의 레벨까지만 쓴다. 레벨을 적기 전에 꽂은 깃발은 지금 레벨로 싸운다
 if(!k.hl){k.hl=heroLv();k.sp=[S.sp.p,S.sp.h,S.sp.s]}if(k.hl>top){k.sp=k.sp.map(v=>Math.floor(v*top/k.hl));k.hl=top}const w={lv:k.lv,ov:k.ov,pity:0,p:k.p,pw:k.p?[k.p]:[]},a={lv:k.al,pity:0,ov:k.ao},f=fresh();ldReal=Object.fromEntries(ldKeep.map(i=>[i,S[i]]));const real=ldReal;
 Object.assign(S,{eq:k.id,lv:f.lv,ov:0,p:'',pw:[],pity:0,items:k.id=='broom'?{}:{[k.id]:w},arm:k.a=='base'?a:f.arm,arms:k.a=='base'?{}:{[k.a]:a},aeq:k.a});if(k.id=='broom')Object.assign(S,w);
 {S.xp=xpAt(k.hl);S.sp={p:k.sp[0]||0,h:k.sp[1]||0,s:Math.min(HSTAT.s.top,k.sp[2]||0),l:0}}Object.defineProperty(S,'toJSON',{configurable:true,value(){return{...this,...real}}})}
function ldStrip(){if(!ldReal)return;Object.assign(S,ldReal);delete S.toJSON;ldReal=null}
/* 싸움 */
function ldFight(){const q=LDU;q.st='go';q.ref?.off();$('ldu').hidden=true;S.lok=1;S.map='real';PL=q.p;audio();startTogether()}
function landDuelStart(){document.head.append(Object.assign(document.createElement('style'),{textContent:"#ldu,#ldi{z-index:7;text-align:center}#lduc,#ldic{font:400 40px/1.1 'Bagel Fat One','Malgun Gothic',sans-serif;color:var(--gold)}#lduc:empty{display:none}#ldu p,#ldi p{font-size:17px;line-height:1.45}"}));
 $('land').insertAdjacentHTML('afterend','<section id="ldu" class="screen pop" role="dialog" aria-label="땅 주인 기다리기" hidden><div><h2 id="lduh"></h2><p id="ldut" role="status"></p><b id="lduc"></b><p id="ldup">강화한 무기 그대로 3판 2승! 주인은 깃발을 꽂을 때의 힘으로 싸워요.</p><button id="ldux" class="s">그만두기</button></div></section><section id="ldi" class="screen pop" role="dialog" aria-label="내 땅에 온 도전" hidden><div><h2>도전이다!</h2><p id="ldit"></p><b id="ldic"></b><p id="ldig"></p><p>깃발을 꽂을 때의 레벨과 무기로 싸워요. 3판 2승, 지면 땅을 뺏겨요.</p><button id="ldi1">직접 막기</button><button id="ldi2" class="s">깃발 용사에게 맡기기</button></div></section>');
 $('ldux').onclick=()=>{ldClose();landOpen()};$('ldi1').onclick=ldGuard;$('ldi2').onclick=ldLeave;
 const g0=$('ldgo').onclick;$('ldgo').onclick=()=>{const o=landP&&LAND?.[landP.id],t=o&&ldSkip.get(o.id),now=performance.now();if(!ACC||!o||landOver(landP)||landMine(o)||landOld(o)||NET.pt||LDU||!NET.link?.ok()||ldOff&&now-ldOff<6e5||t&&now-t<6e5){g0();return}audio();ldAsk(landP,landN)};
 const sw=startWar;startWar=(n,m='',map='field')=>{if(LDU&&!LDU.host&&m=='duel'&&LAND?.[LDU.p.id])ldWear(LAND[LDU.p.id].g,landLv(LDU.p).m);else ldStrip();sw(n,m,map);if(LDU&&m=='duel'){B.ldu=LDU;if(LDU.host)B.land={p:LDU.p,n:LDU.n,was:LDU.was}}};
 // 상대가 맵을 다 불러올 때까지 기다렸다가 첫 판을 시작한다
 const dh=duelHost;duelHost=dt=>{const q=B.ldu;if(q&&!q.met){if(Object.keys(NET.rem).length){q.met=1;if(B.t>1)newRound(1)}else if(B.t<40){B.go=1;say('땅 주인을 기다려요…',.5);return}}dh(dt)};
 const over=()=>Object.values(NET.sc||{}).some(v=>v>=needWin());
 const f0=finish;finish=w=>{const q=B.ldu;if(q&&!B.end){q.done=over();if(q.host&&!q.done){B.land=null;ldSkip.set(q.oid,performance.now());landTxt='땅 주인이 떠나 버렸구나. 다시 도전하면 바로 싸울 수 있다!'}else if(q.host&&!w)landTxt='땅 주인이 직접 지켜 냈구나. 힘을 길러 다시 오너라!'}f0(w)};
 const k0=king;king=r=>{ldStrip();k0(r);const q=B?.ldu;if(!q||r.mode!='duel')return;$('kt').textContent=r.won&&q.done?q.host?'땅을 차지했다!':'땅을 지켰다!':q.done?q.host?'아쉽다!':'땅을 뺏겼다!':'대결이 끊겼다';$('ks').textContent=q.host?landTxt:!q.done?'도전한 용사가 떠나서 땅은 그대로다.':r.won?`${q.n0} 용사를 물리치고 ${q.p.n}의 깃발을 지켰구나!`:`${q.n0} 용사가 ${q.p.n}의 새 주인이 됐다. 다시 찾으러 가자!`};
 const a0=againTick;againTick=()=>{if(B?.ldu&&mode=='king'){$('kag').hidden=true;$('kan').textContent='';return}a0()};
 const fo=forge;forge=(...a)=>{ldStrip();const r=fo(...a);if(LDU?.st=='go'&&B?.ldu){ldClose();landLoad().then(drawLand).catch(()=>{})}return r};
 const dp=drawParty;drawParty=()=>{dp();const q=LDU;if(q&&!q.host&&!NET.role&&!NET.pt&&!webBusy&&mode=='forge'&&performance.now()-q.t0>1500){LDU=null;if(partyOpen())party(false);toast('도전한 용사가 이미 떠났어요',3500)}};
 setInterval(()=>{if(NET.link&&FDB){ldTick();if(LDU&&!LDU.host&&mode=='forge')drawParty()}},500)}
