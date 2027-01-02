/* ── 이어서 하기 (웹사이트용): 창을 내린 사이에 폰이 게임을 꺼 버려도, 다시 켜면 하던 곳에서 이어진다 ──
   2초마다, 그리고 창을 내릴 때 하던 곳을 이 기기에만 적어 둔다. 내 위치(우리 동네)는 적지 않는다 */
const RKEY='broom-hero-now',RMAX=6*36e5;let resumed=false;
function nowAt(){if(mode=='title')return null;const o={t:Date.now(),m:mode=='shop'?'shop':'forge',a:ACC?.id||'',sel,rm:NET.pt&&NET.pt!=me()?NET.link?.code()||'':''};
 if(mode!='battle'||NET.role||NET.pt||B.mode=='duel'||B.map=='real'&&(PL.me||!PL.id))return o;
 if(B.end)return B.won?0:o;if(P.dead||B.trip)return 0;
 return{...o,m:'battle',n:B.n,md:B.mode,mp:B.map,pl:B.map=='real'?PL.id:'',k:B.kills,hp:P.hp/P.max,x:P.x,z:P.z,c:P.gcd,s:P.scd,xp:B.xp||0,b:B.boss?Math.max(.01,B.boss.hp/B.boss.max):0}}
// 0 이면 먼저 적어 둔 것을 그대로 둔다
function keepNow(){if(!resumed)return;const o=nowAt();if(o===0)return;try{o?localStorage.setItem(RKEY,JSON.stringify(o)):localStorage.removeItem(RKEY)}catch{}}
function readNow(){try{const o=JSON.parse(localStorage.getItem(RKEY));return o&&typeof o=='object'&&Date.now()-o.t<RMAX&&o.t<=Date.now()+6e4&&o.a===(ACC?.id||'')&&S.met?o:null}catch{return null}}
function backIn(o){const num=(v,a,b,d)=>Number.isFinite(v)?clamp(v,a,b):d;
 B.intro=0;B.lms=null;$('hud').classList.remove('lmshow');$('lmt').hidden=true;B.xp=num(o.xp,0,1e12,0);P.hp=P.max*num(o.hp,.05,1,1);P.gcd=num(o.c,0,60,3);P.scd=num(o.s,0,60,0);if(!L.real&&clear(num(o.x,-400,400,0),num(o.z,-400,400,5))){P.x=num(o.x,-400,400,0);P.z=num(o.z,-400,400,5);warp(P)}
 const out=u=>{B.sc.remove(u.f.g);B.units.splice(B.units.indexOf(u),1)};
 if(o.b>0){for(const u of B.units.filter(u=>u.team&&!u.boss))out(u);B.kills=B.spawned=B.total;if(!B.boss)spawnBoss();B.boss.hp=B.boss.max*num(o.b,.01,1,1);if(Math.hypot(P.x-B.boss.x,P.z-B.boss.z)<6){P.x=0;P.z=5;warp(P)}}
 else if(!B.mode){B.kills=Math.floor(num(o.k,0,B.total,0));const e=B.units.filter(u=>u.team);while(e.length>B.total-B.kills)out(e.pop());B.spawned=B.kills+e.length}
 for(const u of B.units){u.f.g.position.x=u.x;u.f.g.position.z=u.z}battleCam(0,true);hud(0);pause(true);toast('계속하기를 눌러요!',5000)}
async function resumeGo(o){const num=Math.floor(o.n);sel=clamp(Math.floor(o.sel)||S.war,1,S.war);forge();
 if(o.m=='shop')return shop();if(o.rm){party(true);const t0=Date.now(),t=setInterval(()=>{if(NET.pt||mode!='forge'||Date.now()-t0>15000)clearInterval(t);else if(NET.link?.ok()){clearInterval(t);enterCode(o.rm)}},300);return}
 if(o.m!='battle'||!(num>=1&&(num<=S.war||o.mp=='real'&&S.lok&&num<=999))||!MAPS[o.mp]||!['','raid'].includes(o.md))return;
 if(o.mp=='real'){const p=PLACES.find(p=>p.id===o.pl);if(!p)return;PL=p;WORLD=loadedAt()?WORLD:null;if(ACC&&S.lok&&!LAND)try{await landLoad()}catch{}if(mode!='forge'||num>S.war&&!(LAND&&num>=landMin(p)))return}
 const b=B;go(num,o.md,o.mp);const t0=Date.now(),t=setInterval(()=>{if(B!=b&&mode=='battle'){clearInterval(t);backIn(o)}else if(Date.now()-t0>30000)clearInterval(t)},o.mp=='real'?60:0)}
function resumeStart(){
 // 내 기록을 다 불러온 다음, 첫 화면을 아직 안 지났으면 이어 간다. 초대 링크로 왔으면 친구 방이 먼저다
 const t=setInterval(()=>{if(mode!='title'||invite){clearInterval(t);resumed=true;return}if($('start').disabled)return;clearInterval(t);const o=readNow();resumed=true;if(o)try{resumeGo(o)}catch{forge()}},60);
 setInterval(keepNow,2000);const off=()=>{if(mode!='title'&&resumed){save();keepNow()}};document.addEventListener('visibilitychange',()=>{if(document.hidden)off()});addEventListener('pagehide',off);
 // 아이폰은 창을 내린 사이에 그림판(WebGL)을 거둬 가기도 한다. 3초 안에 안 돌아오면 다시 켜서 이어 간다
 let lost=0;const c=$('c');c.addEventListener('webglcontextlost',()=>{lost=performance.now();clearIn();if(mode=='battle')pause(true)});c.addEventListener('webglcontextrestored',()=>{lost=0});
 setInterval(()=>{if(!lost||document.hidden||R.getContext().isContextLost()==false)return;if(performance.now()-lost<3000)return;let n=0;try{n=+sessionStorage.getItem('glr')||0;if(Date.now()-n<60000)return;sessionStorage.setItem('glr',Date.now())}catch{return}off();location.reload()},1000)}
