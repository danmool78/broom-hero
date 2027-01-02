/* ───────── 제작자가 꾸민 무기 모습 나누기 (웹사이트용) ─────────
   broomwar/looks/무기/단계 = 여섯 글자. 누구나 읽고, 제작자 계정만 고친다(서버 규칙이 지킨다) */
const MAKER='c21bedefd5b849bbb992cfe3',LOOKKEY='broom-hero-looks';
function looksStart(){const put=o=>{LOOKS=looksMix(o);if(mode=='forge'&&busy<=0){putWeapon();if(DSE)dzDraw();else drawForge()}};
 // 지난번에 받은 모습으로 먼저 시작한다
 try{put(JSON.parse(localStorage.getItem(LOOKKEY)||'{}'))}catch{}
 dzCan=()=>!!ACC&&rankMe?.id==MAKER;
 dzSend=async d=>{const m=rankMe;if(m?.id!=MAKER)throw 0;await slow(FDB.ref('broomwar').update({['rankkeys/'+m.id]:{k:m.key,x:Date.now()},...Object.fromEntries(Object.entries(d).map(([k,c])=>['looks/'+k,c||null]))}))};
 let on=false,was=false;setInterval(()=>{if(FDB&&!on&&NET.link?.ok()){on=true;FDB.ref('broomwar/looks').on('value',s=>{const v=s.val()||{};put(v);try{localStorage.setItem(LOOKKEY,JSON.stringify(looksFix(v)))}catch{}},()=>{})}
  if(ACC&&accReady&&!rankMe&&NET.link?.ok())rankFind().catch(()=>{});const c=dzCan();if(c!=was){was=c;if(!c)dzEnd();if(mode=='forge'&&busy<=0)drawForge()}},1000)}
