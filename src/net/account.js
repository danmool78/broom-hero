/* ───────── 계정 (웹사이트용): 아이디, 비밀번호, 닉네임 ─────────
   비밀번호는 저장하지도 보내지도 않는다. 아이디와 비밀번호로 긴 열쇠를 만들고, 그 열쇠 자리에 게임 기록을 둔다.
   열쇠를 모르면 기록을 읽을 수도 고칠 수도 없다. 그래서 비밀번호를 잊으면 아무도 찾아 줄 수 없다.
   broomwar/ids/아이디표시 = true            이미 있는 아이디인지 본다
   broomwar/saves/열쇠 = {r 저장 번호, d 게임 기록, n 닉네임}   r 은 꼭 1씩 커진다. 그래서 오래된 기기가 새 기록을 덮지 못한다 */
const ACCK='broom-hero-acct',hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
// ACC: {id, k 열쇠, r 마지막으로 맞춘 저장 번호, q 아직 못 보낸 것이 있는지}
let ACC=null,accV='in',accBusy=false,accT=0,accSend=false,accReady=false,accMsg='',accGot=null,accLate=null;
try{const a=JSON.parse(localStorage.getItem(ACCK));if(a&&/^[0-9a-f]{64}$/.test(a.k)&&typeof a.id=='string')ACC={id:a.id.slice(0,12),k:a.k,r:Math.max(0,a.r|0),q:a.q?1:0}}catch{}
const keepAcc=()=>{try{ACC?localStorage.setItem(ACCK,JSON.stringify(ACC)):localStorage.removeItem(ACCK)}catch{}};
const accId=t=>String(t).normalize('NFC').trim().toLowerCase(),played=()=>S.met&&(S.war>1||S.gold>0||S.lv>0||Object.keys(S.items).length>0);
const idMark=async id=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('broom-hero id '+id)));
async function accKey(id,pw){const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(pw.normalize('NFC')),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('broom-hero save '+id),iterations:300000},k,256))}
const saveRef=k=>FDB.ref('broomwar/saves/'+k),packS=()=>JSON.stringify(S),unpack=v=>{try{const o=JSON.parse(v.d);return o&&typeof o=='object'&&!Array.isArray(o)?o:null}catch{return null}};
const slow=(p,ms=12000)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(Error('slow')),ms))]);

// 기록 바꿔 끼우기: 소리 설정은 이 기기 것을 그대로 둔다
function useSave(o){const{mute,nomu}=S;S=fresh();if(o)load(o);S.mute=mute;S.nomu=nomu;sel=S.war;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}
 if(mode=='forge'||mode=='shop')forge();else if(mode=='title'){startWar(1);B.bits.up(0);pose();titleBtn()}tell({look:myLook()})}
function titleBtn(){const b=$('start');b.disabled=!!ACC&&!accReady;b.textContent=b.disabled?'내 기록 불러오는 중…':invite?'친구 방에 들어가기':S.met?'이어서 하기':'게임 시작';$('reset').hidden=!S.met;$('acct').textContent=ACC?(nick()||ACC.id)+'님 계정':'로그인 / 가입'}

// 저장할 때마다 불린다. 조금 모았다가 한 번에 보낸다
onSave=()=>{if(!ACC)return;if(!ACC.q){ACC.q=1;keepAcc()}clearTimeout(accT);accT=setTimeout(accPush,3000)};
async function accPush(){clearTimeout(accT);if(!ACC?.q||accSend||!accReady||accLate||!NET.link?.ok())return;accSend=true;const a=ACC,d=packS();a.q=0;
 try{await saveRef(a.k).set({r:a.r+1,d,n:nick()});a.r++;if(ACC===a)keepAcc()}
 catch(e){a.q=1;if(ACC===a&&/PERMISSION/i.test(e?.code||e?.message||''))await accPull(true).catch(()=>{})}
 accSend=false;if(ACC?.q)accT=setTimeout(accPush,5000);if(!$('acc').hidden)drawAcc()}
// 서버 기록이 더 새것이면 가져온다
async function accPull(other){const a=ACC,v=(await slow(saveRef(a.k).get())).val();if(ACC!==a)return;if(!v){a.r=0;a.q=1;return}
 if(v.r>a.r){const o=unpack(v);if(o){accLate={o,r:v.r,n:v.n,other};accApply()}else a.r=v.r}}
// 싸우는 중에는 바꾸지 않고, 대장간으로 돌아온 다음 바꾼다
function accApply(){if(!accLate||!ACC||mode=='battle'||mode=='king'||busy>0)return;const l=accLate;accLate=null;ACC.r=l.r;ACC.q=0;keepAcc();try{localStorage.setItem(KEY+'-before',packS())}catch{}if(l.n)setNick(l.n);useSave(l.o);if(l.other){accMsg='다른 기기에서 한 기록이 더 새것이라 불러왔어요.';account(true)}}
setInterval(()=>{accApply();accPush()},2500);document.addEventListener('visibilitychange',()=>{if(document.hidden)accPush()});
// 게임을 켰을 때 한 번: 서버 기록과 맞춘다
async function accSync(){if(accReady)return;if(ACC)try{await accPull()}catch{}accReady=true;titleBtn();accPush()}

const BADPW=['123456','1234567','12345678','123456789','1234567890','password','qwerty','qwer1234','asdfgh','abcdef','abc123'];
async function accGo(){if(accBusy)return;const up=accV=='up',id=accId($('ai').value),pw=$('aw').value,nn=cleanNick($('an').value),no=t=>{accMsg=t;drawAcc()};
 if(!/^[a-z0-9가-힣_]{2,12}$/.test(id))return no('아이디는 한글, 영어, 숫자로 2~12글자예요.');
 if(up){if(pw.length<6)return no('비밀번호는 여섯 글자보다 짧으면 안 돼요.');if(pw.toLowerCase()==id||BADPW.includes(pw.toLowerCase())||/^(.)\1+$/.test(pw))return no('너무 쉬운 비밀번호예요. 다른 걸로 해 주세요.');if(pw!=$('aw2').value)return no('비밀번호 두 개가 서로 달라요.');if(!nn)return no('게임에서 쓸 닉네임을 적어 주세요.')}else if(!pw)return no('비밀번호를 적어 주세요.');
 if(!crypto.subtle||!NET.link?.ok())return no('인터넷에 연결되지 않았어요. 조금 뒤에 다시 해 주세요.');
 accBusy=true;no(up?'만드는 중…':'확인하는 중…');
 try{const[m,k]=await Promise.all([idMark(id),accKey(id,pw)]),mark=FDB.ref('broomwar/ids/'+m),has=(await slow(mark.get())).val();
  if(up){if(has)throw'이미 있는 아이디예요. 다른 아이디를 골라 주세요.';
   const d=packS();await slow(FDB.ref('broomwar').update({['ids/'+m]:true,['saves/'+k]:{r:1,d,n:nn}}));ACC={id,k,r:1,q:packS()==d?0:1};setNick(nn);accIn('계정을 만들었어요! 지금까지 한 것도 저장했어요.')}
  else{if(!has)throw'없는 아이디예요. 처음이면 가입을 눌러 주세요.';const v=(await slow(saveRef(k).get())).val();if(!v)throw'비밀번호가 달라요.';const o=unpack(v);if(!o)throw'저장된 기록을 읽지 못했어요.';
   accGot={id,k,r:v.r,o,n:v.n};if(played())accV='pick';else accTake(true)}}
 catch(e){accMsg=typeof e=='string'?e:'잘 안 됐어요. 인터넷을 확인하고 다시 해 주세요.'}
 accBusy=false;drawAcc()}
function accIn(t){accReady=true;accV='me';accMsg=t;keepAcc();for(const i of['aw','aw2'])$(i).value='';titleBtn()}
// cloud: 계정의 기록으로 할지, 이 기기의 기록으로 할지
function accTake(cloud){const g=accGot;accGot=null;if(!g)return;ACC={id:g.id,k:g.k,r:g.r,q:cloud?0:1};if(g.n)setNick(g.n);if(cloud){try{localStorage.setItem(KEY+'-before',packS())}catch{}useSave(g.o)}accIn('로그인했어요!');accPush();drawAcc()}
async function accOut(){if(accBusy)return;accBusy=true;accMsg='저장하고 나가는 중…';drawAcc();for(let i=0;i<20&&ACC.q;i++){await accPush();if(ACC.q)await new Promise(r=>setTimeout(r,250))}accBusy=false;
 if(ACC.q||accSend){accMsg='아직 저장하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.';drawAcc();return}
 ACC=null;keepAcc();setNick('');useSave(null);accV='in';accMsg='로그아웃했어요. 기록은 계정에 그대로 있어요.';titleBtn();drawAcc()}

function account(v){if(busy>0)return;$('acc').hidden=!v;if(v){if(accV=='me'&&!ACC)accV='in';if(ACC)accV='me';drawAcc()}else{accMsg='';accGot=null;if(accV=='pick')accV='in';for(const i of['aw','aw2'])$(i).value=''}}
const aboutS=s=>`${Math.max(1,s.war|0)}번째 전쟁, 금화 ${fmt(Math.max(0,s.gold|0))}`;
function drawAcc(){const v=accV,f=v=='in'||v=='up';$('ah').textContent=v=='me'?(nick()||ACC.id)+'님':v=='pick'?'어느 게임으로 할까요?':v=='up'?'계정 만들기':'로그인';$('am').textContent=accMsg||(v=='me'?ACC.q?'저장하는 중…':'모두 저장했어요. 다른 기기에서도 로그인하면 이어서 할 수 있어요.':v=='pick'?'이 기기에도 하던 게임이 있어요. 하나를 고르면 다른 하나는 사라져요.':'로그인하면 다른 기기에서도 이어서 할 수 있어요.');
 $('af').hidden=!f;$('at').hidden=!f;for(const[i,k]of[['ati','in'],['atu','up']])$(i).setAttribute('aria-pressed',v==k);for(const i of['al2','al3','ahint'])$(i).hidden=v!='up';$('aw').autocomplete=v=='up'?'new-password':'current-password';$('as').textContent=v=='up'?'가입하기':'로그인하기';$('as').disabled=$('ao').disabled=accBusy;
 $('ap').hidden=v!='pick';if(v=='pick'&&accGot){$('ap1').lastChild.textContent=aboutS(accGot.o);$('ap2').lastChild.textContent=aboutS(S)}
 $('ame').hidden=v!='me';if(v=='me'){$('aid').textContent=ACC.id;if(document.activeElement!=$('an2'))$('an2').value=nick()}}
function accStart(){document.head.append(Object.assign(document.createElement('style'),{textContent:`#acc{z-index:9}#acc input{width:100%;min-height:46px;font:inherit;font-size:17px;color:#fff;background:var(--deep);border:2px solid #7a3a52;border-radius:12px;padding:8px 12px;user-select:text;-webkit-user-select:text;touch-action:auto}#acc input:focus{outline:0;border-color:var(--gold)}#acc label{font-size:15px;color:var(--pale);display:grid;gap:3px}#af,#ame,#ap{display:grid;gap:11px}#acc small{font-size:14px;color:var(--gold);word-break:keep-all}#at{display:flex;gap:6px;background:var(--deep);border-radius:14px;padding:5px}#at button{flex:1;min-height:44px;background:none;box-shadow:none;color:var(--pale)}#at [aria-pressed=true]{background:#fff;color:var(--ink)}#ap button{display:grid;gap:2px}#ap small{color:inherit}#ap2{background:#fff;box-shadow:0 5px 0 #c9a3ae}#title .row #acct{font-size:17px;min-height:60px;padding:10px 20px}`}));
 $('party').insertAdjacentHTML('afterend','<section id="acc" class="screen pop" hidden><div><h2 id="ah"></h2><p id="am" role="status"></p><div id="at"><button id="ati">로그인</button><button id="atu">가입</button></div><form id="af"><label>아이디<input id="ai" name="username" maxlength="12" autocomplete="username" autocapitalize="none" spellcheck="false"></label><label>비밀번호<input id="aw" name="password" type="password" maxlength="64"></label><label id="al2">비밀번호 한 번 더<input id="aw2" type="password" maxlength="64" autocomplete="new-password"></label><label id="al3">닉네임 (진짜 이름은 쓰지 마세요)<input id="an" maxlength="10" autocomplete="off"></label><small id="ahint">비밀번호를 잊으면 찾을 수 없으니 꼭 적어 두세요. 다른 곳에서 쓰는 비밀번호는 쓰지 마세요.</small><button id="as" type="submit"></button></form><div id="ap"><button id="ap1">계정에 저장된 게임<small></small></button><button id="ap2">이 기기에서 하던 게임<small></small></button></div><div id="ame"><p>아이디: <b id="aid"></b></p><label>닉네임<input id="an2" maxlength="10" autocomplete="off"></label><button id="ao" class="s">로그아웃</button></div><button id="ax" class="r">닫기</button></div></section>');
 $('reset').insertAdjacentHTML('beforebegin','<button id="acct" class="s"></button>');$('snd').insertAdjacentHTML('afterend','<button id="acct2" class="s">계정</button>');
 for(const e of $('acc').querySelectorAll('input'))for(const k of['keydown','keyup'])e.addEventListener(k,v=>v.stopPropagation());
 $('acct').onclick=$('acct2').onclick=()=>account(true);$('ax').onclick=()=>account(false);const tab=v=>()=>{if(accBusy)return;accV=v;accMsg='';if(v=='up'&&!$('an').value)$('an').value=nick();drawAcc()};$('ati').onclick=tab('in');$('atu').onclick=tab('up');
 $('af').onsubmit=e=>{e.preventDefault();accGo()};$('ap1').onclick=()=>accTake(true);$('ap2').onclick=()=>accTake(false);$('ao').onclick=accOut;$('an2').onchange=()=>{setNick($('an2').value);$('an2').value=nick();onSave();titleBtn();drawAcc()};
 // 인터넷이 없어도 게임은 할 수 있게 기다리다 만다
 if(ACC)setTimeout(()=>{if(!accReady)titleBtn2()},7000)}
// 서버에 아직 닿지 못했지만 이 기기의 기록으로 시작한다. 나중에 연결되면 accSync 가 맞춘다
function titleBtn2(){titleBtn();$('start').disabled=false;$('start').textContent=S.met?'이어서 하기':'게임 시작'}
