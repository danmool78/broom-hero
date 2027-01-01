/* ───────── 처음 하는 사람 안내 ─────────
   S.gd 는 지금 배우는 단계다. 0~3 은 첫 전쟁, 4~5 는 대장간, GDEND 면 다 배웠다.
   그 단계의 일을 직접 해 보면 다음으로 넘어간다 */
const GDEND=99,GDT=matchMedia('(hover:none)').matches||'ontouchstart' in window,GD={on:-1,t:0,ok:0,m:0,a:0};
const GDS=[
 {w:'battle',at:'gdst',t:()=>GDT?'여기를 누른 채로 밀면 움직여요':'W A S D 키로 움직여요',go:dt=>{if(P.man>0&&(IN.x||IN.z))GD.m+=dt},ok:()=>GD.m>.7},
 {w:'battle',at:'bA',t:()=>GDT?'공격! 세 번 눌러 보세요':'J 키나 마우스로 공격! 세 번 해 보세요',go:()=>{const a=P.atk>=0?P.atk:9;if(a<GD.a&&a<9)GD.m++;GD.a=a},ok:()=>GD.m>=3},
 {w:'battle',at:'bR',t:()=>GDT?'위험할 때 누르면 굴러서 피해요':'위험할 땐 Shift 키로 굴러서 피해요',ok:()=>P.roll>0},
 {w:'battle',t:()=>'악당을 모두 물리치면 대장이 나와요. 대장을 이기면 왕이 금화를 줘요!',ok:()=>GD.t>6},
 {w:'forge',at:()=>S.gold>=cost(0)?'up':'go',t:()=>S.gold>=cost(0)?'상금으로 빗자루를 강화해 봐요!':'한 번 더 싸워서 금화를 모아요',ok:()=>S.st.up>0&&!(busy>0)},
 {w:'forge',at:'go',t:()=>'잘했어요! 더 세진 무기로 다음 전쟁에 나가요',ok:()=>false}];
// 배우는 동안에는 악당이 기다려 준다
const gdHold=()=>S.gd<2&&mode=='battle'&&!B.mode&&!NET.role;
function gdEnd(gift){S.gd=GDEND;if(gift){S.gold+=100;toast('안내를 다 배웠어요! 선물로 금화 100개',4500)}save();gdHide();if(mode=='battle')drawView()}
function gdHide(){GD.on=-1;$('gd').hidden=$('gdr').hidden=$('gdst').hidden=true;document.body.classList.toggle('gd',S.gd<4)}
function guideUp(dt){if(S.gd>=GDS.length){if(GD.on>=0)gdHide();return}
 if(S.gd>3&&S.st.up>0&&S.gd!=5&&GD.on!=4){gdEnd();return}
 const s=GDS[S.gd];
 if(S.gd==5&&mode=='battle'){gdEnd(true);return}
 // 첫 전쟁을 안내 중간에 끝내면 대장간 안내로 넘어간다
 if(mode=='forge'&&s.w=='battle'&&S.war>1){S.gd=4;save();return}
 const quiet=mode!=s.w||paused||NET.pt||mode=='battle'&&(B.end||B.mode||P.dead||B.t<1.2)||document.querySelector('.pop:not([hidden])');
 if(quiet){if(!$('gd').hidden||!$('gdr').hidden)gdHide();return}
 const at=typeof s.at=='function'?s.at():s.at;
 if(GD.on!=S.gd){GD.on=S.gd;GD.t=GD.ok=GD.m=0;GD.a=9;document.body.classList.toggle('gd',S.gd<4);$('gd').hidden=false;$('gd').classList.remove('good');$('gdst').hidden=at!='gdst'||!GDT;if(mode=='forge'){const f=$('fp');if(f.scrollHeight>f.clientHeight)$(at).scrollIntoView({block:'center'})}}
 GD.t+=dt;s.go?.(dt);
 if(GD.ok>0){if((GD.ok-=dt)<=0){if(S.gd==3&&S.st.up>0)gdEnd();else{S.gd++;GD.on=-1;save()}return}}
 else if(s.ok()){GD.ok=s.at&&S.gd<4?.7:.01;if(s.at){$('gd').classList.add('good');sfx.buy()}}
 const g=$('gd'),t=GD.ok>.1?'좋아요!':s.t();if($('gdt').textContent!=t)$('gdt').textContent=t;
 const e=at&&!(at=='gdst'&&!GDT)?$(at):null,r=e?.getBoundingClientRect(),w=g.offsetWidth,h=g.offsetHeight,X=innerWidth,ring=$('gdr');
 let x=(X-w)/2,y=mode=='battle'?innerHeight*.3:innerHeight*.2;
 if(r){const cx=r.left+r.width/2;let T0=r.top;if(at=='bA'||at=='bR')for(const b of $('pads').children)T0=Math.min(T0,b.getBoundingClientRect().top);const up=T0-h-24>56;x=clamp(cx-w/2,10,X-w-10);y=up?T0-h-20:r.bottom+24;g.style.setProperty('--tx',clamp(cx-x,26,w-26)+'px');g.dataset.d=up?'down':'up';ring.hidden=at=='gdst';ring.style.cssText=`left:${r.left-7}px;top:${r.top-7}px;width:${r.width+14}px;height:${r.height+14}px;border-radius:${at=='bA'||at=='bR'?'50%':'24px'}`}else{ring.hidden=true;g.dataset.d=''}
 g.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`}
$('gds').onclick=()=>{gdEnd();if(mode=='battle')$('c').focus({preventScroll:true})};$('gdre').onclick=()=>{S.gd=0;GD.on=-1;save();pause(false)};
