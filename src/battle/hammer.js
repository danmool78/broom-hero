/* ───────── 묠니르 던지기 ─────────
   한 번에 하나만 날아간다. 가까운 적을 차례로 찾아다니며 때리고 손으로 돌아온다. 돌아오는 길의 적도 맞는다.
   손에 돌아와야 다시 던질 수 있고, 날아간 동안 누른 공격은 돌아오자마자 나간다 */
const hamOut=()=>cw().shot=='mjol'&&B.mine.some(s=>s.k=='mjol'),
 // 찾아다니며 때리는 수: 망치, 폭풍도끼, 오딘의 도끼로 바뀔 때마다 늘어난다
 hamN=()=>[6,9,12][mjolForm(E.lv)]+Math.min(6,Math.floor(E.ov/3))+(/wave|all/.test(cw().fx)?2:0);
// 하나뿐인 대신 처음 맞는 적과 대장에게는 훨씬 세다
const hamMul=(s,u)=>eLv()>=9?u.boss||s.hit.length<2?4:2.6:u.boss||s.hit.length<2?2.2:1;
function hamFly(s,dt){const q=s.m.position;s.fly-=dt;
 if(s.orb){if(P.spin>0&&!P.dead){s.a+=dt*17;s.r=Math.min(3.6,s.r+dt*14);q.set(P.x+Math.sin(s.a)*s.r,1.1+P.y,P.z+Math.cos(s.a)*s.r);s.t=5;return true}s.orb=false;s.left=0}
 if(!s.back){const t=s.left>0&&s.fly>0&&near(q.x,q.z,1,s.hit.length?8:12,s.hit);
  if(t&&Math.hypot(t.x-P.x,t.z-P.z)<17){const d=Math.hypot(t.x-q.x,t.z-q.z);s.a=Math.atan2(t.x-q.x,t.z-q.z);s.v=Math.min(25,Math.max(4,d/dt))}
  else if(s.hit.length||s.fly<1.9){s.back=true;s.hit=[]}}
 if(s.back){const d=Math.hypot(P.x-q.x,P.z-q.z);s.a=Math.atan2(P.x-q.x,P.z-q.z);s.v=Math.min(30,Math.max(4,d/dt));s.t=d<.9?0:5}
 B.bits.add(q.x,q.y,q.z,rnd(1,-1),rnd(1,-.5),rnd(1,-1),s.w.c,.3,.8,0);return false}
// 회전 공격: 망치 하나가 나를 빙빙 돌며 둘레를 친다
function hamSpin(){let s=B.mine.find(s=>s.k=='mjol');if(!s){shoot(P.face,.8);s=B.mine.at(-1)}if(!s.orb)Object.assign(s,{orb:true,back:false,r:1,hit:[]});
 for(const u of foesIn(P.x,P.z,4.6))strike(u,eLv()>=9?1.5:1);slash(fullG,P.x,P.z,P.face,4.6,cw().c,.9+P.y,.25,.5)}
