/* ───────── 총 쏘기 ─────────
   공격 한 번에 총은 한 발, 연발총은 세 발, 기관총은 여섯 발을 이어 쏜다. 한 발마다 가장 가까운 적을 다시 겨눈다.
   공격력은 여러 발에 나눠 싣고, 번개 같은 덤은 첫 발에만 붙는다 */
const gunPass=()=>/wave|all/.test(cw().fx)?3:1;
function gunShot(i,n){if(ammoOn()&&S.gold<ammoCost()){ammoPay();return}const t=near(P.x,P.z,1,13);if(t)P.face=Math.atan2(t.x-P.x,t.z-P.z);const a=P.face+(n>1?rnd(.05,-.05):0),s=Math.sin(a),c=Math.cos(a);shoot(a,{1:1.25,3:.5,6:.38}[n],i>0);
 const x=P.x+s*1.25,y=1.15+P.y,z=P.z+c*1.25;for(let j=0;j<3;j++)B.bits.add(x,y,z,s*rnd(9,3)+rnd(1,-1),rnd(1.5,-.5),c*rnd(9,3)+rnd(1,-1),j?0xffc24a:0xffffff,.12,1.1,0);
 if(n>1)B.bits.add(P.x+s*.4,y,P.z+c*.4,c*rnd(4,2),rnd(4,2.5),-s*rnd(4,2),0xe3b552,.5,.45,14);sfx.gun(n)}
/* 기관총(+8부터)은 총알 한 발에 (강화 레벨 x 10) 금화. 가진 금화에서 바로 뺀다. 금화가 떨어지면 총알이 나가지 않는다. 돈은 shoot 에서 뺀다(회전 공격과 기술도 함께) */
const ammoCost=()=>(E.lv+E.ov)*10,ammoOn=()=>cw().shot=='gun'&&eLv()>=8;
function ammoPay(){if(!ammoOn())return true;if(S.gold<ammoCost()){if(!B.dry){B.dry=1;say('총알 살 금화가 없어요!',2);sfx.click()}return false}S.gold-=ammoCost();B.dry=0;return true}
function gunFire(){const n=gunN(eLv()),T0=.34*cw().iv;gunShot(0,n);for(let i=1;i<n;i++)later(i*T0/n,()=>{if(!P.dead&&!B.end&&P.roll<=0)gunShot(i,n)})}
