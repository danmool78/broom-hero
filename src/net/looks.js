/* ───────── 제작자가 꾸민 무기 모습 나누기 (웹사이트용) ─────────
   broomwar/looks/무기/단계 = 여섯 글자. 누구나 읽고, 제작자 계정만 고친다(서버 규칙이 지킨다) */
const MAKER='c21bedefd5b849bbb992cfe3',LOOKKEY='broom-hero-looks';
// 제작자가 부탁한 대로 제작자의 저장을 한 번씩만 고친다. mk 는 몇 번째 부탁까지 했는지
// 3: 총을 1강으로, 4: 금화 0과 빗자루 +0 (원래 값은 bk 에 적어 두어 되돌릴 수 있다)
function makerGift(){const t=[];if(S.mk<3){S.items.gun={lv:1,pity:0,ov:0,pw:[],p:''};S.eq='gun';t.push('총은 1강')}
 S.bk={gold:S.gold,lv:S.lv,ov:S.ov,p:S.p,pw:S.pw,pity:S.pity};Object.assign(S,{gold:0,lv:0,ov:0,p:'',pw:[],pity:0,mk:4});t.push('금화는 0, 빗자루는 +0');save();FM='w';forge();toast(t.join(', ')+'으로 맞췄어요',6000)}
function looksStart(){const put=o=>{LOOKS=looksMix(o);if(mode=='forge'&&busy<=0){putWeapon();if(DSE)dzDraw();else drawForge()}};
 // 지난번에 받은 모습으로 먼저 시작한다
 try{put(JSON.parse(localStorage.getItem(LOOKKEY)||'{}'))}catch{}
 dzCan=()=>!!ACC&&rankMe?.id==MAKER;
 dzSend=async d=>{const m=rankMe;if(m?.id!=MAKER)throw 0;await slow(FDB.ref('broomwar').update({['rankkeys/'+m.id]:{k:m.key,x:Date.now()},...Object.fromEntries(Object.entries(d).map(([k,c])=>['looks/'+k,c||null]))}))};
 let on=false,was=false;setInterval(()=>{if(FDB&&!on&&NET.link?.ok()){on=true;FDB.ref('broomwar/looks').on('value',s=>{const v=s.val()||{};put(v);try{localStorage.setItem(LOOKKEY,JSON.stringify(looksFix(v)))}catch{}},()=>{})}
  if(ACC&&accReady&&!rankMe&&NET.link?.ok())rankFind().catch(()=>{});const c=dzCan();if(c&&!accLate&&!(S.mk>=4)&&mode=='forge'&&busy<=0&&!NET.pt&&!LDU&&!DSE)makerGift();if(c!=was){was=c;if(!c)dzEnd();if(mode=='forge'&&busy<=0)drawForge()}},1000)}
