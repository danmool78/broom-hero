/* ── 앱 설치 (웹사이트용): 안드로이드는 버튼을 누르면 바로 설치 창이 뜬다. 아이폰은 방법을 알려 준다 ── */
let askInstall=null;
const isApp=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1,isDroid=/Android/.test(navigator.userAgent),inTalk=/KAKAOTALK|Instagram|FBAN|FBAV|NAVER|Line\//i.test(navigator.userAgent);
function drawInstall(){$('inst').hidden=isApp()||!(askInstall||isIOS||isDroid)}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();askInstall=e;if($('inst'))drawInstall()});
addEventListener('appinstalled',()=>{askInstall=null;$('inst').hidden=true;$('insp').hidden=true});
async function install(){if(askInstall){const a=askInstall;askInstall=null;a.prompt();await a.userChoice.catch(()=>{});drawInstall();return}
 $('inst1').textContent=inTalk?(isIOS?'사파리':'크롬')+'에서 열어 주세요. 여기 메뉴에서 "다른 브라우저로 열기"를 누르면 돼요. 그다음 앱 설치를 다시 눌러요.':isIOS?'1. 화면의 공유 버튼(네모에서 화살표가 나오는 그림)을 눌러요.\n2. "홈 화면에 추가"를 눌러요.\n3. "추가"를 누르면 아이콘이 생겨요.':'1. 크롬의 오른쪽 위 점 세 개를 눌러요.\n2. "홈 화면에 추가"나 "앱 설치"를 눌러요.\n벌써 설치했다면 홈 화면에서 아이콘을 찾아 보세요.';$('insp').hidden=false}
function installStart(){$('acct').insertAdjacentHTML('afterend','<button id="inst" class="s" hidden>앱 설치</button>');$('party').insertAdjacentHTML('afterend','<section id="insp" class="screen pop" style="z-index:9" hidden><div><h2>앱 설치</h2><p id="inst1" style="white-space:pre-line"></p><p>앱에서는 한 번 더 로그인해 주세요. 그래야 하던 게임이 이어져요.</p><button id="inst2">알았어요</button></div></section>');
 $('inst').onclick=()=>{audio();install()};$('inst2').onclick=()=>{$('insp').hidden=true};drawInstall();if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});newStart()}
/* ── 새 버전 알아차리기: 켤 때, 앱으로 돌아올 때, 5분마다 v.json 을 본다. 싸우는 중이나 방 안에서는 묻지 않는다 ── */
const VER='__VERSION__';let newVer='',laterVer='',verT=-1e9,touched=false;
async function lookVer(){if(newVer&&newVer!=VER||performance.now()-verT<20000)return drawVer();verT=performance.now();try{const r=await fetch('v.json?'+Date.now(),{cache:'no-store'});if(r.ok)newVer=String((await r.json()).v||'')}catch{}drawVer()}
function drawVer(){if(!newVer||newVer==VER||newVer==laterVer||NET.pt||busy>0||mode!='title'&&mode!='forge'||document.hidden)return;
 // 막 켠 첫 화면이면 묻지 않고 한 번만 바로 바꾼다
 let once=true;try{once=sessionStorage.getItem('newv')==newVer;if(!once)sessionStorage.setItem('newv',newVer)}catch{}
 if(!once&&!touched&&mode=='title')return getNew();$('newp').hidden=false}
async function getNew(){$('new1').disabled=true;save();try{const r=await fetch(location.href.split('#')[0],{cache:'reload'});await r.text()}catch{}location.reload()}
function newStart(){$('party').insertAdjacentHTML('afterend','<section id="newp" class="screen pop" style="z-index:9" hidden><div><h2>새 버전!</h2><p>게임이 새로워졌어요. 하던 게임은 그대로 이어져요.</p><button id="new1">지금 바꾸기</button><button id="new2" class="s">나중에</button></div></section>');
 $('new1').onclick=getNew;$('new2').onclick=()=>{laterVer=newVer;$('newp').hidden=true};addEventListener('pointerdown',()=>{touched=true},{once:true,capture:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)lookVer()});addEventListener('pageshow',e=>{if(e.persisted)lookVer()});setInterval(()=>{if(performance.now()-verT>3e5)lookVer();else drawVer()},15000);lookVer()}
