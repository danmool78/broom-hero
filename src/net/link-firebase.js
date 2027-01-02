/* ── 웹사이트용 연결: Firebase Realtime Database ──
   broomwar/rooms/방번호/내번호/칸 에 글자로 적는다. 바뀐 칸만 보낸다.
   방은 번호를 아는 사람만 들어올 수 있고, 창을 닫으면 내 자리는 저절로 지워진다 */
const FIRE=__FIREBASE_CONFIG__,SDK='https://www.gstatic.com/firebasejs/10.14.1/firebase-',ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const pick=(n,abc)=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>abc[v%abc.length]).join('');
const NICK='broom-hero-name',cleanNick=t=>String(t??'').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/g,'').trim().slice(0,10);
const nick=()=>{try{return cleanNick(localStorage.getItem(NICK))}catch{return''}};
const cleanCode=t=>String(t||'').toUpperCase().replace(/[^A-Z2-9]/g,'').slice(0,6);
let invite=cleanCode(new URLSearchParams(location.search).get('room'));if(invite.length!=6)invite='';
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
// FDB: 데이터베이스. 계정도 함께 쓴다
let FDB=null;const setNick=t=>{t=cleanNick(t);try{localStorage.setItem(NICK,t)}catch{}$('wn2').value=t;tell({nm:t||'용사'})};
async function roomLink(){if(!FIRE.databaseURL)return null;await script(SDK+'app-compat.js');await script(SDK+'database-compat.js');
 const db=FDB=firebase.initializeApp(FIRE).database(),mine=pick(12,'abcdefghijklmnopqrstuvwxyz0123456789'),fns=[],tell=()=>fns.forEach(f=>f());
 let on=false,code='',room=null,seat=null,all=[],seen={},my={nm:JSON.stringify(nick()||'용사')},out={},due=false;
 // 내 칸 가운데 달라진 것만 한꺼번에 보낸다
 const flush=()=>{due=false;if(!seat)return;const o=out;out={};if(Object.keys(o).length)seat.update(o).catch(()=>{})};
 const sitDown=()=>{seat.onDisconnect().remove();seat.update({...my}).catch(()=>{})};
 db.ref('.info/connected').on('value',s=>{on=!!s.val();if(on&&seat)sitDown();tell();if(on)queueMicrotask(()=>NET.link&&accSync())});
 fns.push(()=>{if(on&&!accReady&&NET.link)accSync()});
 const read=s=>{const v=s.val()||{},old=seen;seen={};all=Object.keys(v).slice(0,8).map(id=>{const was=old[id]||{raw:{},p:{}},raw=v[id]&&typeof v[id]=='object'?v[id]:{},p={};for(const k in raw){if(was.raw[k]===raw[k])p[k]=was.p[k];else try{p[k]=JSON.parse(raw[k])}catch{}}seen[id]={raw,p};return{peer:id,presence:p,kind:'viewer'}});tell()};
 const L={me:()=>mine,ok:()=>on,code:()=>code,peers:()=>all,name:p=>cleanNick(p.presence.nm),on:f=>fns.push(f),
  send(d){for(const k in d){const v=d[k]==null?null:JSON.stringify(d[k]);if((my[k]??null)===v)continue;if(v===null)delete my[k];else my[k]=v;out[k]=v}if(!due){due=true;queueMicrotask(flush)}},
  async enter(c){L.exit();code=c;const r=room=db.ref('broomwar/rooms/'+c);const s=await r.get();if(room!==r)return false;read(s);seat=r.child(mine);out={};sitDown();r.on('value',read,()=>{});return true},
  exit(){if(!room)return;room.off();if(seat){seat.onDisconnect().cancel();seat.remove().catch(()=>{})}room=seat=null;code='';all=[];seen={};out={}}};
 return L}
// 방 만들기와 들어가기
async function makeRoom(){const L=NET.link;if(!L?.ok()||webBusy)return;webBusy=true;try{await L.enter(pick(6,ABC));openRoom()}catch{webNote('방을 만들지 못했어요. 조금 뒤에 다시 눌러 주세요.')}webBusy=false;drawParty()}
async function enterCode(c){const L=NET.link;c=cleanCode(c);if(c.length!=6){webNote('방 번호 여섯 글자를 적어 주세요.');return}if(!L?.ok()||webBusy)return;webBusy=true;try{await L.enter(c);const h=L.peers().find(p=>p.presence.pt===p.peer&&p.peer!=L.me());if(!h){L.exit();webNote('그런 방이 없어요. 번호를 다시 확인해 주세요.')}else if(mates(h.peer).length>=TEAM){L.exit();webNote('방이 가득 찼어요. (최대 '+TEAM+'명)')}else joinRoom(h.peer)}catch{L.exit();webNote('들어가지 못했어요. 인터넷을 확인해 주세요.')}webBusy=false;drawParty()}
let webBusy=false;const webNote=t=>{NET.note=t;drawParty()};
const inviteUrl=()=>location.origin+location.pathname+'?room='+NET.link.code();
async function sendInvite(){const url=inviteUrl(),b=$('wi2');try{if(navigator.share){await navigator.share({title:document.title,text:'같이 싸우자! 방 번호 '+NET.link.code(),url});return}await navigator.clipboard.writeText(url);b.textContent='복사했어요!'}catch(e){if(e?.name=='AbortError')return;b.textContent=url}setTimeout(()=>b.textContent='친구 초대하기',2500)}
function webParty(){const L=NET.link,ok=!!L?.ok(),inn=!!NET.pt;$('wj').hidden=inn||!ok;$('wr2').hidden=!inn;$('mm').hidden=inn||!ok;$('mm').disabled=$('wg').disabled=webBusy;if(inn)$('wc').textContent=L.code()}
function webStart(){accStart();installStart();rankStart();placeStart();lordStart();landStart();lmStart();socStart();landDuelStart();looksStart();resumeStart();const n=$('wn2'),c=$('wq');n.value=nick();for(const e of[n,c])for(const k of['keydown','keyup'])e.addEventListener(k,v=>v.stopPropagation());
 n.onchange=()=>{setNick(n.value);onSave();titleBtn()};c.oninput=()=>c.value=cleanCode(c.value);$('mm').onclick=makeRoom;$('wg').onclick=()=>{audio();enterCode(c.value)};c.onkeydown=e=>{if(e.key=='Enter')$('wg').click()};$('wi2').onclick=sendInvite;
 // 초대 링크로 오면 바로 친구 방으로 간다
 if(invite){const go0=$('start').onclick;$('start').textContent='친구 방에 들어가기';$('start').onclick=()=>{if(!invite){go0();return}audio();S.met=true;save();forge();party(true);const c=invite,t0=Date.now(),t=setInterval(()=>{if(NET.link?.ok()){clearInterval(t);invite='';history.replaceState(null,'',location.pathname);enterCode(c)}else if(Date.now()-t0>20000){clearInterval(t);invite='';webNote('연결이 안 돼요. 인터넷을 확인하고 방 번호 '+c+'를 적어 주세요.')}},200)}}}
