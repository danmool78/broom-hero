/* ── 친구와 대결: 공평한 대결, 3판 2승, 점수판, 한 판 더 ──
   방장이 판의 승패를 정해 s 칸으로 알린다. rd 몇 번째 판, sc 이긴 판 수, rw 방금 이긴 사람, q 쉬는 중 */
const DO={f:1,b:3},DUELT=90;Object.assign(NET,{sc:{},rem:{},rd:1,df:true,db:3,hk:''});
const needWin=()=>NET.db==3?2:1,mdOut=()=>NET.md=='duel'?'duel:'+(DO.f?1:0)+DO.b:NET.md||'',mdIn=t=>{const[m,o='']=String(t||'').split(':');return{m:Object.hasOwn(MODES,m)?m:'',f:o[0]=='1',b:o[1]=='3'?3:1}};
const duelName=(f,b)=>(f?'공평한 대결':'무기 그대로 대결')+(b==3?' · 3판 2승':' · 한 판');
const winLine=()=>{const n=S.st.duelp||0,w=S.st.duel||0,k=S.st.dstr||0;return n?`지금까지 ${fmt(n)}번 중 ${fmt(w)}번 승리${k>1?` · ${fmt(k)}연승`:''}`:''};
// 판마다 서는 자리
function duelSpot(){const q=mates(NET.pt).map(p=>p.peer).sort().indexOf(me())%4;[P.x,P.z]=[[-7,-7],[7,-7],[0,-14],[0,0]][Math.max(0,q)];P.y=0;warp(P);if(L.real)L.real.free(P);P.face=Math.atan2(-P.x,-7-P.z);P.inv=3;yaw=P.face;battleCam(0,true)}
function duelReset(){NET.rd=1;NET.sc={};NET.rw='';$('duel').hidden=B.mode!='duel';NET.hk='';if(B.mode!='duel')return;B.fair=!!NET.df;B.rest=0;if(B.fair){P.max=P.hp=100}duelSpot();say(NET.db==3?'첫 번째 판!':'준비…',2)}
// 다음 판: 모두 제자리에서 체력을 가득 채우고 다시 겨룬다
function newRound(n){NET.rd=n;B.t=0;B.go=0;B.rest=0;B.freeze=0;B.stop=0;B.sk.forEach(s=>s.done?.(true));B.sk=[];for(const s of[...B.shots,...B.mine])B.sc.remove(s.m);B.shots=[];B.mine=[];for(const r of B.rings)B.sc.remove(r.m);B.rings=[];endOff();
 Object.assign(P,{dead:undefined,hp:P.max,atk:-1,roll:0,spin:0,vy:0,slam:0,air:0,big:0,ghost:0,zoom:0,slow:0,burn:0,kx:0,kz:0,gcd:3,scd:0,rcd:0,jcd:0});P.f.g.rotation.x=P.f.s.rotation.x=0;P.f.b.rotation.set(0,0,0);P.f.g.position.y=0;
 for(const k in NET.rem){const u=NET.rem[k];u.dead=undefined;u.hp=100;u.f.g.rotation.x=0;u.burn=u.slow=0}duelSpot();say(n+'번째 판!',2);sfx.horn();netSend()}
const duelEnd=w=>{B.rest=2.8;NET.rw=w;say(w?w==me()?'이번 판 승리!':nameOf(peers().find(p=>p.peer==w)||{peer:w,presence:{}})+' 승리!':'비겼다! 다시!',2.4);w==me()?sfx.win():sfx.lose()};
// 방장: 판이 끝났는지 본다
function duelHost(dt){if(B.end)return;if(B.rest>0){B.rest-=dt;if(B.rest<=0)newRound(NET.rd+1);return}
 const R0=Object.keys(NET.rem);if(!R0.length){if(B.t>(NET.seen?1:10)){NET.win=me();finish(true)}return}
 const al=[...(P.dead?[]:[me()]),...R0.filter(k=>!NET.rem[k].dead||NET.rem[k].rr!=NET.rd)];let w;
 if(al.length<2&&B.t>3.2)w=al[0]||'';else if(B.t>=DUELT+3){const H=[[me(),P.dead?0:P.hp/P.max],...R0.map(k=>[k,NET.rem[k].dead?0:NET.rem[k].hp/100])].sort((a,b)=>b[1]-a[1]);w=H[0][1]-H[1][1]>.005?H[0][0]:''}else return;
 if(w){NET.sc[w]=(NET.sc[w]||0)+1;if(NET.sc[w]>=needWin()){NET.win=w;finish(w==me());return}}duelEnd(w)}
// 손님: 방장이 알려 준 판 번호와 점수를 따른다
function duelGuest(s){const c=obj(s.sc);NET.sc={};for(const k of Object.keys(c).slice(0,8))NET.sc[k]=Math.round(fin(c[k],0,9));if(B.end||s.e)return;const n=Math.round(fin(s.rd,1,99,1));if(n>NET.rd)newRound(n);else if(s.q&&!B.rest)duelEnd(typeof s.rw=='string'?s.rw.slice(0,64):'')}
// 대결이 끝나면 기록을 남긴다
function duelDone(w){bump('duelp');S.st.dstr=w?(S.st.dstr||0)+1:0;NET.fin=[NET.sc[me()]||0,Math.max(0,...Object.entries(NET.sc).filter(([k])=>k!=me()).map(e=>e[1]))]}
/* 위쪽 점수판 */
function duelHud(){const el=$('duel');el.hidden=B.mode!='duel';if(el.hidden)return;const R0=Object.entries(NET.rem||{}),one=R0.length==1,t=Math.max(0,Math.ceil(B.rest||B.t<3?DUELT:DUELT+3-B.t)),n=needWin(),all=[[me(),'나'],...R0.map(([k])=>[k,nameOf(peers().find(p=>p.peer==k)||{peer:k,presence:{}})])],key=JSON.stringify([all,NET.sc,t,n,NET.rd]);
 if(one)$('eb').style.width=(R0[0][1].dead?0:R0[0][1].hp)+'%';$('en').textContent=B.fair?'공평':'';if(key==NET.hk)return;NET.hk=key;el.textContent='';
 const add=(c,t)=>{const e=document.createElement('span');e.className=c;e.textContent=t;return e};all.forEach(([k,nm],i)=>{const d=document.createElement('div'),s=NET.sc[k]||0;d.append(add('dn',nm));const o=add('ds','');o.setAttribute('aria-label',s+'판 이김');for(let j=0;j<n;j++)o.append(add(j<s?'on':'',''));d.append(o);el.append(d);if(!i){const c=add('dt'+(t<=10?' hot':''),t);el.append(c)}})}
/* 한 판 더: 방에 있는 모두가 누르면 바로 다시 시작한다 */
let AGN=false;
function againTick(){const b=$('kag'),on=mode=='king'&&KR.r?.mode=='duel';if(!on){AGN=false;return}const note=$('kan');
 const h=hostOf();if(!NET.pt||h?.presence.pt!==NET.pt){if(NET.pt&&NET.pt!=me())leaveRoom('방이 닫혔어요.');b.hidden=true;note.textContent='친구가 방에서 나갔어요.';return}
 const M=mates(NET.pt),host=NET.pt==me(),rdy=p=>p.peer==me()?AGN:p.peer==NET.pt?obj(p.presence.s).ag===1:p.presence.w==='r',n=M.filter(rdy).length,run=!host&&warOf(h);b.hidden=false;
 if(AGN&&host&&M.length>1&&n==M.length){AGN=false;NET.md='duel';forge();startTogether();return}
 if(run&&!(run.tm>6)&&AGN){AGN=false;forge();enterWar(run);return}
 b.disabled=AGN;b.textContent=run?'다시 시작했어요! 들어가기':AGN?'친구를 기다려요':'한 판 더!';note.textContent=M.length<2?'친구가 방에서 나갔어요.':AGN?`${n} / ${M.length}명이 눌렀어요`:n?'친구가 한 판 더 하재요!':''}
function againOff(){if(!AGN)return;AGN=false;if(NET.pt==me())tell({s:{i:NET.sid,n:1,e:1}});else tell({w:null})}
$('kag').onclick=()=>{audio();AGN=true;if(NET.pt==me())tell({s:{i:NET.sid,n:1,e:1,ag:1}});else tell({w:'r'});againTick()};
$('dof').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.f)DO.f=+b.dataset.f;if(b.dataset.b)DO.b=+b.dataset.b;tell({md:mdOut()});drawParty()};
function drawDuelOpt(host){$('dof').hidden=!host||NET.md!='duel';for(const b of $('dof').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.f?+b.dataset.f==DO.f:+b.dataset.b==DO.b)}
