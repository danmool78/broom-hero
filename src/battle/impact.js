/* ───────── 타격 효과 ─────────
   맞은 자리에 작은 별이 잠깐 터지고, 적이 살짝 움찔하고, 쓰러질 때 조금 밀려난다. 과하지 않게 한다: 별은 IMPN 개까지, 화면은 더 흔들지 않는다 */
const IMPN=10,starHit=(()=>{const s=new T.Shape,n=7;for(let i=0;i<n*2;i++){const a=i*PI/n,r=i%2?.34:i%4?.78:1;s[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}return new T.ShapeGeometry(s)})();
function impact(u,c,big){if(u.hero||u.ht>B.t)return;u.ht=B.t+.09;u.sq=1;const I=B.imp??=impMake(),p=I.a[I.i=(I.i+1)%IMPN],dx=P.x-u.x,dz=P.z-u.z,l=Math.hypot(dx,dz)||1,s=u.sc||1;
 Object.assign(p,{t:.13,gh:u.flr||0,x:u.x+dx/l*u.r*.7+rnd(.15,-.15),y:1.05*s+rnd(.2,-.2),z:u.z+dz/l*u.r*.7,s:(big?.62:.42)*Math.min(1.5,s),r:rnd(PI),c:c=='#fff'||!c?'#ffdf7a':c})}
function impMake(){const M=(c,o)=>{const m=new T.InstancedMesh(starHit,new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthTest:false,depthWrite:false,side:T.DoubleSide}),IMPN);m.frustumCulled=false;m.renderOrder=o<1?4:4.5;for(let i=0;i<IMPN;i++)m.setColorAt(i,_c.set(0xffffff));B.sc.add(m);return m};return{i:0,a:Array.from({length:IMPN},()=>({t:0})),o:M(0xffffff,.9),w:M(0xffffff,1)}}
// 쓰러진 적은 맞은 쪽 반대로 조금 밀려난다. 벽은 지나가지 못한다
function knock(u){if(u.boss||u.rem||u.hero||!u.team)return;const dx=u.x-P.x,dz=u.z-P.z,l=Math.hypot(dx,dz)||1;u.kn=[dx/l*4.5,dz/l*4.5]}
function impactUp(dt){for(const u of B.units){if(u.sq>0){u.sq=Math.max(0,u.sq-dt*7);const q=u.sq*(u.boss?.04:.13);u.f.s.scale.set(1+q,1-q,1+q)}
  if(u.dead>0&&u.kn){const k=Math.exp(-6*dt);u.x+=u.kn[0]*dt;u.z+=u.kn[1]*dt;u.kn[0]*=k;u.kn[1]*=k;keep(u);u.f.g.position.x=u.x;u.f.g.position.z=u.z}}
 const I=B.imp;if(!I)return;I.a.forEach((p,i)=>{let s=0;if(p.t>0){p.t-=dt;const q=clamp(p.t/.13,0,1);s=p.s*(q>.7?(1-q)/.3:q/.7)}_q.setFromAxisAngle(_s.set(0,0,1),p.r||0).premultiply(cam.quaternion);_v.set(p.x||0,(p.y||0)+(p.gh||0),p.z||0);I.o.setMatrixAt(i,_m.compose(_v,_q,_s.setScalar(s)));I.w.setMatrixAt(i,_m.compose(_v,_q,_s.setScalar(s*.55)));if(s)I.o.setColorAt(i,_c.set(p.c))});I.o.instanceMatrix.needsUpdate=I.w.instanceMatrix.needsUpdate=I.o.instanceColor.needsUpdate=true}
