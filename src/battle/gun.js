/* ───────── 총 쏘기 ─────────
   공격 한 번에 총은 한 발, 연발총은 세 발, 기관총은 여섯 발을 이어 쏜다. 한 발마다 가장 가까운 적을 다시 겨눈다.
   공격력은 여러 발에 나눠 싣고, 번개 같은 덤은 첫 발에만 붙는다 */
const gunPass=()=>/wave|all/.test(cw().fx)?3:1;
function gunShot(i,n){const t=near(P.x,P.z,1,13);if(t)P.face=Math.atan2(t.x-P.x,t.z-P.z);const a=P.face+(n>1?rnd(.05,-.05):0),s=Math.sin(a),c=Math.cos(a);shoot(a,{1:1.25,3:.5,6:.38}[n],i>0);
 const x=P.x+s*1.25,y=1.15+P.y,z=P.z+c*1.25;for(let j=0;j<3;j++)B.bits.add(x,y,z,s*rnd(9,3)+rnd(1,-1),rnd(1.5,-.5),c*rnd(9,3)+rnd(1,-1),j?0xffc24a:0xffffff,.12,1.1,0);
 if(n>1)B.bits.add(P.x+s*.4,y,P.z+c*.4,c*rnd(4,2),rnd(4,2.5),-s*rnd(4,2),0xe3b552,.5,.45,14);sfx.gun(n)}
function gunFire(){const n=gunN(eLv()),T0=.34*cw().iv;gunShot(0,n);for(let i=1;i<n;i++)later(i*T0/n,()=>{if(!P.dead&&!B.end&&P.roll<=0)gunShot(i,n)})}
