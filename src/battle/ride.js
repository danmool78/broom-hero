/* ───────── 말 타기 ─────────
   말은 펫과 따로다. S.ride 면 전쟁에서 타고 다니고, 펫도 함께 온다. 강화할수록 끝없이 빨라지지만 조금씩 덜 늘어난다. 공정한 대결에서는 타지 않는다 */
const horseUp=l=>.3+.06*Math.min(l,11)+1.1*Math.max(0,l-11)/(Math.max(0,l-11)+30),RIDEH=.74;
const horseOn=()=>!!(S.ride&&S.pets.horse);
const riding=()=>!!B?.horse&&!P.dead&&B.mode!='duel'&&!fair(),rideRun=sp=>riding()?Math.min(21,sp*(1+horseUp(B.horse.lv))):sp;
// 탄 사람을 말 위에 앉힌다. on 이 아니면 땅에 내린다
function seat(u,g,on,dt){const f=u.f;if(!on){if(u.rd){u.rd=0;f.s.position.y=.8;f.lL.rotation.z=f.lR.rotation.z=0}return}
 const k=f.g.scale.x,x=u.x-g.position.x,z=u.z-g.position.z,v=Math.hypot(x,z)/Math.max(dt,.001),run=v>1.2;u.rd=RIDEH*g.b.scale.x;g.t+=dt*(run?clamp(v/9,.8,1.5):1);g.position.set(u.x,u.y||0,u.z);g.rotation.y=f.g.rotation.y;g.scale.setScalar(k);g.gal=lerp(g.gal||0,run?1:0,Math.min(1,dt*10));
 const hop=Math.abs(Math.sin(g.t*6.5))*.09*g.gal;petLegs(g,(u.y>.2?.5:.75)*g.gal,v>8);g.b.position.y=hop;g.b.rotation.x=u.y>.2?-.18:Math.sin(g.t*13)*.035*g.gal;
 f.s.position.y=.8+u.rd+hop;f.s.rotation.x=0;f.b.position.y=0;f.lL.rotation.set(-.55,0,-.62);f.lR.rotation.set(-.55,0,.62)}
// 달리는 말에 부딪힌 악당은 튕겨 나간다
function rideUp(g,dt){const x=g.position.x,z=g.position.z,on=riding();seat(P,g,on,dt);if(!on){petWalk(g,petSpot(P,-1),dt,7);return}
 const v=Math.hypot(P.x-x,P.z-z)/Math.max(dt,.001);if(B.end||v<3||P.y>1)return;if(Math.random()<dt*v*1.4)B.bits.add(P.x-Math.sin(P.face)*.6,.15,P.z-Math.cos(P.face)*.6,rnd(1,-1),rnd(2,.6),rnd(1,-1),B.th.path,.45,.9,6);
 for(const u of foesIn(P.x+Math.sin(P.face)*.7,P.z+Math.cos(P.face)*.7,1))if(!(u.tram>B.t)){u.tram=B.t+.9;const dx=u.x-P.x,dz=u.z-P.z,l=Math.hypot(dx,dz)||1;hurt(u,cw().atk*petAtk(g.lv),dx/l*7,dz/l*7,'#ffe0b0');B.bits.burst(u.x,.8,u.z,0xfff0d0,6,4)}}
