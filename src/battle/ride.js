/* ───────── 말 타기 ─────────
   말은 펫과 따로다. S.ride 면 전쟁에서 타고 다니고, 펫도 함께 온다. 강화할수록 끝없이 빨라지지만 조금씩 덜 늘어난다. 공정한 대결에서는 타지 않는다.
   B.hs: 없음 타고 있음, 1 내려서 걷는 중, 2 말을 부르는 중. g.mt 는 올라타는 동안 0→1 */
const horseUp=l=>.25+.04*Math.min(l,11)+.5*Math.max(0,l-11)/(Math.max(0,l-11)+30),RIDEH=.74;
const horseOn=()=>!!(S.ride&&S.pets.horse);
const canRide=()=>!!B?.horse&&B.mode!='duel'&&!fair(),riding=()=>canRide()&&!P.dead&&!B.hs,/* 너무 빠르면 조종하기 힘들다: 13을 넘는 빠르기는 조금만 더해진다 */rideRun=sp=>{if(!riding())return sp;const v=sp*(1+horseUp(B.horse.lv));return v>13?Math.min(17,13+(v-13)*.4):v};
// 타기, 내리기 단추
function rideKey(){if(!canRide()||P.dead||B.end||B.trip||paused)return;const g=B.horse;if(B.hs==2){B.hs=1;return}if(B.hs){B.hs=2;tone(1500,.12,'sine',.1,2300);setTimeout(()=>tone(2200,.16,'sine',.1,1500),110);return}
 // 말 옆으로 뛰어내린다
 B.hs=1;{P.y=Math.max(0,P.y)+(P.rd||.01);P.vy=Math.max(P.vy,3.5);P.kx+=Math.cos(P.face)*9;P.kz-=Math.sin(P.face)*9}g.b.rotation.x=0;sfx.jump()}
function drawRide(){const b=$('bH'),h=!canRide(),t=B.hs==2?'오는 중':B.hs?'타기':'내리기';if(b.hidden!=h)b.hidden=h;if($('bHn').textContent!=t)$('bHn').textContent=t}
// 탄 사람을 말 위에 앉힌다. on 이 아니면 땅에 내린다
function seat(u,g,on,dt){const f=u.f;if(!on){if(u.rd){u.rd=0;f.s.position.y=.8;f.lL.rotation.z=f.lR.rotation.z=0}return}
 const k=f.g.scale.x,x=u.x-g.position.x,z=u.z-g.position.z,v=Math.hypot(x,z)/Math.max(dt,.001),run=v>1.2;u.rd=RIDEH*g.b.scale.x;g.t+=dt*(run?clamp(v/9,.8,1.5):1);g.position.set(u.x,u.y||0,u.z);g.rotation.y=f.g.rotation.y;g.scale.setScalar(k);g.gal=lerp(g.gal||0,run?1:0,Math.min(1,dt*10));
 const hop=Math.abs(Math.sin(g.t*6.5))*.09*g.gal;petLegs(g,(u.y>.2?.5:.75)*g.gal,v>8);g.b.position.y=hop;g.b.rotation.x=u.y>.2?-.18:Math.sin(g.t*13)*.035*g.gal;
 f.s.position.y=.8+u.rd+hop;f.s.rotation.x=0;f.b.position.y=0;f.lL.rotation.set(-.55,0,-.62);f.lR.rotation.set(-.55,0,.62)}
// 달리는 말에 부딪힌 악당은 튕겨 나간다
function rideUp(g,dt){const x=g.position.x,z=g.position.z,on=riding();
 if(!on){seat(P,g,false,dt);g.mt=0;g.scale.setScalar(1);g.position.y=Math.max(0,g.position.y-dt*9);const come=B.hs==2&&canRide()&&!P.dead;petWalk(g,come?P:petSpot(P,-1),dt,come?15:7);if(come&&P.y<=0&&P.roll<=0&&Math.hypot(P.x-g.position.x,P.z-g.position.z)<1.7){B.hs=0;g.mt=.001;sfx.jump()}return}
 // 올라타는 동안은 말이 다가서고 사람이 포물선을 그리며 뛰어오른다
 if(g.mt>0&&g.mt<1){g.mt=Math.min(1,g.mt+dt*3.2);const q=g.mt;seat(P,g,true,dt);g.position.x=lerp(x,P.x,q);g.position.z=lerp(z,P.z,q);P.rd*=q;P.f.s.position.y=.8+P.rd+Math.sin(q*PI)*.55;P.f.lL.rotation.z*=q;P.f.lR.rotation.z*=q;return}seat(P,g,true,dt);
 const v=Math.hypot(P.x-x,P.z-z)/Math.max(dt,.001);if(B.end||v<3||P.y>1)return;if(Math.random()<dt*v*1.4)B.bits.add(P.x-Math.sin(P.face)*.6,.15,P.z-Math.cos(P.face)*.6,rnd(1,-1),rnd(2,.6),rnd(1,-1),B.th.path,.45,.9,6);
 for(const u of foesIn(P.x+Math.sin(P.face)*.7,P.z+Math.cos(P.face)*.7,1))if(!(u.tram>B.t)){u.tram=B.t+.9;const dx=u.x-P.x,dz=u.z-P.z,l=Math.hypot(dx,dz)||1;hurt(u,cw().atk*petAtk(g.lv),dx/l*7,dz/l*7,'#ffe0b0');B.bits.burst(u.x,.8,u.z,0xfff0d0,6,4)}}
