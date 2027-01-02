let sayT=0;function say(t,d=1.6){$('msg').textContent=t;$('msg').style.opacity=1;sayT=d}
/* 피해 숫자: 가까이 있는 같은 종류의 적들이 맞은 것만 한 덩어리로 더해서 "+34만" 처럼 짧게 보여 준다. 화면에 NUMTOP 덩어리까지만 뜬다.
   kd 적의 종류. 둘레 NUMR 안에서 합치고, 대장과 대결 상대와 나는 따로. a 는 덩어리가 살아 있던 시간 */
const NUMTOP=6,NUMR=2.8,NUMLIFE=1.2,NUM=[];for(let i=0;i<14;i++){const e=document.createElement('b');$('nums').append(e);NUM.push({e,t:0})}
const tiny=n=>n>=1e4&&n<1e8?(n<1e5?Math.floor(n/1e3)/10:fmt(Math.floor(n/1e4)))+'만':fmt(n);
function num(u,v,c,big){const own=u.hero?c=='#8affa8'?'heal':'me':u.boss||u.rem?u:null,on=NUM.filter(k=>k.t>0),d=k=>Math.hypot(k.x-u.x,k.z-u.z),kd=u.kind||'';let k;
 if(own)k=on.find(k=>k.own==own&&k.a<NUMLIFE);else{const L=on.filter(k=>!k.own).sort((a,b)=>d(a)-d(b)),f=L.filter(k=>k.a<NUMLIFE);k=f.find(k=>k.kd==kd&&d(k)<NUMR);if(!k&&L.length>=NUMTOP)k=f.find(k=>k.kd==kd)||f[0]||L[0]}
 if(k&&k.a<NUMLIFE){k.v+=v;if(!own){k.x=lerp(k.x,u.x,.12);k.z=lerp(k.z,u.z,.12)}}else{k=k||NUM.reduce((a,b)=>b.t<a.t?b:a);Object.assign(k,{own,kd,v,a:0,big:false,x:u.x,z:u.z})}
 impact(u,c,big);k.y=(u.hero?2.1:2.3)*u.sc+(u.rd||0)+(u.flr||0);k.t=.8;k.pop=1;k.big=k.big||!!big;k.c=c;k.new=true}
// 글자는 화면마다 한 번만 바꾼다
function numUp(k,dt,put){k.t-=dt;k.a+=dt;k.pop=Math.max(0,k.pop-dt*8);if(k.t<.4)k.y+=dt*1.6;if(k.new){k.new=false;const s=(k.own=='me'?'-':'+')+tiny(Math.max(1,k.v));if(k.e.textContent!=s)k.e.textContent=s;k.e.style.color=k.c;k.e.style.fontSize=(k.big?24:19)+'px'}
 _v.set(k.x,k.y,k.z).project(cam);const px=(_v.x+1)/2*W,w=k.e.textContent.length*(k.big?7.5:6);let py=(1-_v.y)/2*H;
 // 먼저 놓인 숫자와 겹치면 위로 비킨다. 정해진 횟수만 살핀다(소수점 오차나 아주 먼 값 때문에 끝없이 돌면 게임이 멈춘다)
 for(let n=0;n<8;n++){const q=put.find(q=>Math.abs(q[0]-px)<q[2]+w&&Math.abs(q[1]-py)<24.5);if(!q)break;py=q[1]-25}put.push([px,py,w]);
 k.e.style.transform=`translate(${px}px,${py}px) translate(-50%,-50%) scale(${1+(calm?0:k.pop*k.pop*.3)})`;k.e.style.opacity=k.t>0&&_v.z<1?Math.min(1,k.t*4):0}
// 내가 쓰러뜨린 적에게서 얻는 것: 프라이팬 금화, 능력 모으기, 체력
function credit(u){bump('kill');gainXp(u);if(cw().gold&&!u.self&&!P.dead){B.pan=(B.pan||0)+reward(B.n)*cw().gold;B.bits.burst(u.x,1.2,u.z,0xffc62e,5,5,1);sfx.coin()}if(!u.boss&&!P.dead){if(charge('meteor'))meteors();if(charge('giant')){P.big=6;say('거인 변신!',1.2);sfx.boom()}}if(!P.dead&&!u.self)P.hp=Math.min(P.max,P.hp+P.max*killHeal())}
function hurt(u,d,kx=0,kz=0,c='#fff',big){if(u.dead||u.hp<=0||B.end&&u.hero)return;if(u.hero){if(u.roll>0||u.ghost>0||u.inv>0||u.y>1)return;if(B.rest>0||armorGuard())return;d*=(fair()?1:armDef())*cw().def*(cw().pow=='mirror'?.5:1)*(u.big>0?.5:1)/(1+.3*(B.cheer||0))}if(u.rem){if(B.mode=='duel'){if(P.dead||B.t<3||B.rest>0)return;u.od=(u.od||0)+Math.min(4,d/(fair()?WEAPONS[FAIR].atk:cw().atk));u.flash=.09;if(c)num(u,d,c,big)}else if(u.y<=1){u.dm+=d;u.flash=.09}return}if(!NET.quiet){if(u.team&&c&&wears('tiger'))d*=1.12+aLv()*.02;if(u.kind=='shield'&&u.team)d*=.5;if(u.raid)d=Math.min(d,u.max*.06)}if(u.pup){if(!u.team)return;(u.out??=[0,0,0,0])[0]+=d;u.my=B.t;u.flash=.09;u.hp=Math.max(1,u.hp-d);u.kx+=kx*(u.boss?.12:.6);u.kz+=kz*(u.boss?.12:.6);if(c)num(u,d,c,big);return}u.hp-=d;u.flash=.09;const k=u.boss?.12:u.kind=='golem'?.15:u.kind=='big'||u.kind=='shield'?.5:1;u.kx+=kx*k;u.kz+=kz*k;
 if(u.hero){num(u,d,'#ff8a95');sfx.hurt();B.shake=.25;if(wears('hedge'))spikes();if(u.hp>0){if(charge('vib'))release();if(cw().pow=='mirror')reflect()}else if(cw().pow=='phoenix'&&!B.rev)rebirth()}else if(c)num(u,d,c,big);
 if(u.hp<=0){u.hp=0;u.dead=.9;knock(u);if(u.team){sfx.pop();if(!u.mini)B.kills++;if(!NET.quiet)credit(u);if(u.kind=='slime'&&!u.mini&&!B.end)for(const t of[-1,1])foe(u.z,'slime','slime',u.x+t*.8);}B.bits.burst(u.x,1*u.sc,u.z,u.team?B.th.skin:0x2f6fd0,u.boss?50:9,u.boss?9:5,u.boss?2:1);
  if(u.hero)NET.role?fall():finish(false);else if(u.boss)finish(true)}}
// 울림석: 맞으면서 모은 에너지를 한꺼번에 내보낸다. 보통 적은 바로 쓰러지고 대장은 큰 피해를 입는다
function release(){B.freed=(B.freed||0)+1;for(const[R0,t]of[[VIB_R,.55],[VIB_R*.7,.4]]){const k=slash(fullG,P.x,P.z,0,R0,0xb06bff,t*1.2,t,.95);k.grow=R0}B.bits.burst(P.x,1.1,P.z,0xb06bff,45,13,1.5,.7);B.bits.burst(P.x,1.1,P.z,0xffffff,20,9,1,.6);sfx.boom();tone(180,.6,'sawtooth',.1,1400);say('울림석 에너지 방출!',1.2);
 for(const u of[...B.units])if(u.team&&!u.dead){const dx=u.x-P.x,dz=u.z-P.z,l=Math.hypot(dx,dz)||1;if(l-u.r<VIB_R)hurt(u,u.rem?cw().atk*2:u.boss?u.max*.25:u.hp*2+1,dx/l*16,dz/l*16,'#d9b8ff',true)}B.shake=.5}
