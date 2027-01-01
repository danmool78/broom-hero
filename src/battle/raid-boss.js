/* ── 거대 대장: 바닥에 빨간 원으로 예고하고 크게 친다 ── */
function raidAI(u,dt){const H=B.units.filter(v=>(v.hero||v.rem)&&!v.dead),f=u.f;if(!H.length)return;let t=H[0];for(const v of H)if(Math.hypot(v.x-u.x,v.z-u.z)<Math.hypot(t.x-u.x,t.z-u.z))t=v;
 if(!u.rage&&u.hp<u.max*.5){u.rage=1;say(bossTitle()+' 분노!',1.4);sfx.roar();wave2(u,10,0xff2038)}
 const dx=t.x-u.x,dz=t.z-u.z,d=Math.hypot(dx,dz)||1;u.face=Math.atan2(dx,dz);let mv=0;
 if(u.atk>=0){u.atk+=dt;f.aR.rotation.x=f.aL.rotation.x=u.atk<1?lerp(-.5,-2.9,u.atk):lerp(-2.9,-.2,Math.min(1,(u.atk-1)*5));if(u.atk>1.4)u.atk=-1}
 else{f.aR.rotation.x=lerp(f.aR.rotation.x,-.5,dt*6);if(d>u.r+4){mv=1;const w=guide(u,t),ex=w?w[0]-u.x:dx,ez=w?w[1]-u.z:dz,l=Math.hypot(ex,ez)||1;u.x+=ex/l*u.spd*dt;u.z+=ez/l*u.spd*dt}if((u.cd-=dt)<=0){u.cd=u.rage?1.1:2;u.atk=0;const k=u.pt=((u.pt??-1)+1)%4;
  casting(u,()=>{if(k==0)spell(u.x,u.z,u.r+4.5,1.3,u.dmg*1.2,0);
  else if(k==1)for(const v of H)spell(v.x,v.z,3,1.1,u.dmg,0);
  else if(k==2){for(let i=0;i<(u.rage?12:8);i++){const v=H[i%H.length];spell(v.x+rnd(7,-7),v.z+rnd(7,-7),2,.9+i*.13,u.dmg*.8,0)}}
  else for(let i=0;i<7;i++)spell(u.x+dx/d*(u.r+1+i*2.6),u.z+dz/d*(u.r+1+i*2.6),1.9,.8+i*.12,u.dmg,0)})}}
 if(mv){u.wt+=dt*u.spd*.9;walk(f,u.wt,.5)}else walk(f,u.wt+=dt,.05);
 u.sm=(u.sm??6)-dt;if(u.sm<=0){u.sm=u.rage?5:8;if(B.units.filter(v=>v.team&&!v.dead).length<10)for(let i=0;i<4;i++)foe(u.z+rnd(5,-5),i?'std':pickKind(B.n),'call',u.x+(i%2?1:-1)*rnd(6,3))}}
const bossTitle=()=>(B.mode=='raid'?'거대 ':'')+bossName(B.n);

