/* ───────── 대장이 던지는 것 ─────────
   멀리 있는 빨간 원에는 반드시 무언가 날아와 떨어진다. 빨간 원이 터지는 순간에 땅에 닿는다
   [조각들, 꼬리 색, 빛나는지, 앞을 보고 나는지(아니면 빙글빙글 돈다)] */
const flameP=(y=0,k=1)=>[[cone(.3*k,.8*k,7),0xff6a1a,0,y+.3*k],[cone(.2*k,.5*k,7),0xffc62e,0,y+.2*k,.14*k],[ball(.3*k,10),0xff8a2a,0,y]];
const THROWS={
rock:()=>[[[rock(.42),0x8f8890],[rock(.24),0x756d78,.24,.16,.1],[rock(.2),0xa9a2aa,-.24,-.12,.12]],0xb8a898],
axe:()=>[[[cyl(.05,.05,1.1,7),WOOD,0,0],...[-1,1].map(s=>[plate([[.04,.16],[.4,.34],[.46,0],[.4,-.1],[.04,.02]],.07),STEEL,0,.28,0,0,s<0?PI:0]),[ball(.08,7),GOLDC,0,.56]],0xffe0a0],
skull:()=>[[[ball(.36,12),0xf2eee0,0,.06],[box(.34,.2,.3),0xf2eee0,0,-.24,.05],...[-1,1].map(s=>[ball(.1,8),0x2c1a30,s*.14,.04,.28]),[cone(.05,.1,4),0x2c1a30,0,-.1,.35],...[-1,0,1].map(i=>[box(.03,.12,.03),0x2c1a30,i*.09,-.28,.2])],0xd8b8ff],
ice:()=>[[[cone(.24,.8,6),0xbfeaff,0,.3],[cone(.24,.45,6),0x8fd0f5,0,-.3,0,PI],[cone(.12,.5,5),0xe8f9ff,.2,.1,.06,0,0,-.5],[cone(.1,.4,5),0xe8f9ff,-.18,.06,.1,0,0,.5]],0xd6f6ff,0,1],
fire:()=>[flameP(),0xff8a2a,1],
orb:()=>[[[ball(.28,12),0x9a5aff],[ball(.16,10),0xf0dcff,.06,.08,.16],[ring(.42,.045,18),0xd8b0ff,0,0,0,1.1],[ring(.42,.045,18),0xd8b0ff,0,0,0,-.5,.6]],0xb06bff,1],
// 동네 대장
haetae:()=>[[...flameP(.42,.7),[cyl(.12,.34,.46,12),0xffc62e,0,0],[ring(.34,.05,16),0xd98a1a,0,-.22,0,PI/2],[ball(.1,8),0xa8621a,0,-.3]],0xff8a2a],
dokkaebi:()=>[[[cyl(.4,.4,.13,16),0xffc62e,0,0,0,PI/2],[ring(.36,.05,20),0xe08a14,0,0,.05],[ring(.36,.05,20),0xe08a14,0,0,-.05],[box(.17,.17,.18),0xa85a10]],0xffe14a],
kraken:()=>[[[ball(.38,12),0x3a1a6a],[ball(.2,9),0x5a2f9a,.26,.16,.06],[ball(.16,9),0x5a2f9a,-.26,-.1,.1],[ball(.09,8),0xe6d4ff,.1,.2,.3]],0x6a3ab8],
volcano:()=>[[[rock(.42),0x4a3a44],[rock(.3),0xff6a1a,.13,.12,.12],[rock(.22),0xffc62e,-.18,-.08,.18],[cone(.24,.7,6),0xff6a1a,0,.5]],0xff6a1a],
robot:()=>[[[ball(.26,12),0xeafcff],[ring(.4,.055,20),0x4ae0ff],[ring(.4,.055,20),0xff5ac8,0,0,0,PI/2],[ring(.4,.055,20),0x4ae0ff,0,0,0,0,PI/2]],0x4ae0ff,1],
clock:()=>[[[cyl(.34,.34,.14,16),0xd9982a,0,0,0,PI/2],...[...Array(8)].map((_,i)=>{const a=i*PI/4;return[box(.16,.16,.14),0xffc62e,Math.sin(a)*.39,Math.cos(a)*.39,0,0,0,-a]}),[cyl(.2,.2,.17,14),0xfff6e0,0,0,0,PI/2],[box(.03,.17,.2),0x2c1a30,0,.07],[box(.12,.03,.2),0x2c1a30,.05,0]],0xffe98a],
gladiator:()=>[[[cyl(.045,.045,1.5,7),WOOD,0,-.2],[cone(.13,.42,4),STEEL,0,.74],[cyl(.08,.08,.1,8),GOLDC,0,.5],[cone(.14,.3,5),0xe2382e,0,-.85]],0xff8a7a,0,1],
pharaoh:()=>[[[ball(.34,12),0x1f9ab0,0,0,0,0,0,0,1,.7,1.25],[ball(.17,10),0xffc62e,0,.02,.42],...[-1,1].flatMap(s=>[[plate([[0,0],[.6,.22],[.72,.02],[.5,-.18],[0,-.14]],.05),0xffc62e,0,.12,0,PI/2,s<0?PI:0],[box(.24,.04,.04),0xd9982a,s*.34,-.12,.25]])],0xffd98a],
statue:()=>[[[cone(.2,.66,10),0x5fb89a,0,-.4,0,PI],[cyl(.28,.2,.14,12),0xffc62e,0,0],...flameP(.28,.8)],0x8affc0],
singer:()=>[[[ball(.23,12),0xff5ac8,-.22,-.34,0,0,0,.4,1.2,.9,.9],[ball(.23,12),0xff5ac8,.34,-.22,0,0,0,.4,1.2,.9,.9],[box(.07,.8,.07),0xffffff,-.02,.06],[box(.07,.8,.07),0xffffff,.54,.18],[box(.63,.17,.09),0xffe14a,.26,.5,0,0,0,.2]],0xff9ae0],
dragon:()=>[[...flameP(),[ring(.44,.05,16),0xffe98a,0,0,0,PI/2]],0xffb52e,1],
elephant:()=>[[[ball(.28,12),0xd9a55a,0,.22],[ball(.3,12),0xd9a55a,0,-.2],[cyl(.2,.2,.3,10),0xc28a42],...[-1,0,1].map(i=>[ball(.06,6),0xa8702e,i*.15,-.2+Math.abs(i)*.06,.26]),[ball(.06,6),0xa8702e,0,.24,.26]],0xe8cfa0],
book:()=>[[[box(.72,.92,.1),0xff6a8a],[box(.66,.86,.13),0xfffdf2,.02],[box(.3,.07,.15),0xe2382e,-.08,.2,0,0,0,.7],[box(.3,.07,.15),0xe2382e,-.08,.2,0,0,0,-.7],...[0,1,2].map(i=>[box(.44,.04,.15),0x8a90b0,0,-.08-i*.12])],0xffffff],
slugger:()=>[[[ball(.36,16),0xffffff],...[-1,1].map(s=>[ring(.27,.03,18),0xe2382e,s*.23,0,0,0,PI/2])],0xffffff],
train:()=>[[[rock(.4),0x3a3440],[rock(.2),0xff7a1a,.2,.14,.14],[rock(.16),0xffc62e,-.2,.08,.18],[rock(.2),0x524a5a,-.1,-.24,.1]],0xd8d0e0],
rocket:()=>[MSL(-.55,1.1),0xffb06a,0,1],
cat:()=>[[[ball(.3,12),0x6ab8f0,0,0,0,0,0,0,.62,1.5,.95],[ball(.24,10),0xe8f6ff,0,-.02,.1,0,0,0,.6,1.45,.85],[plate([[0,0],[.3,-.32],[0,-.2],[-.3,-.32]],.06),0x3a86d0,0,-.38,0,0,PI/2],...[-1,1].map(s=>[ball(.055,7),0x1b1020,s*.14,.26,.12]),[plate([[0,-.14],[.24,-.06],[0,.2]],.05),0x3a86d0,0,0,-.22,0,PI/2]],0xbfe6ff]};
// 누가 던지는지에 따라 고른다
function throwOf(u){if(u.kind=='mage')return'orb';if(u.lord)return THROWS[u.lord]?u.lord:'rock';if(!u.boss)return'rock';return B.th.k===3||B.th.ice?'ice':{goblin:'rock',orc:'axe',skull:'skull',demon:'fire'}[B.th.head]||'rock'}
// 빨간 원 r 로 물건을 던진다. 몸에 닿을 만큼 가까운 원은 직접 내려치는 것이라 던지지 않는다
function lob(u,r){const x=r.m.position.x,z=r.m.position.z,far=Math.hypot(x-u.x,z-u.z);if(far<u.r+1.9)return;
 const k=throwOf(u),q=THROWS[k]=Array.isArray(THROWS[k])?THROWS[k]:THROWS[k](),g=foeWeapons['throw-'+k]??=geo(q[0]),F=Math.min(r.t,clamp(.4+far*.035,.5,.85)),s0=clamp(r.s*.62,.9,2.2)*(u.boss?1:.8),H=1.4+far*.2;let m=null,a,px=0,py=0,pz=0;
 r.mv=t=>{if(t<=0){if(m)B.sc.remove(m);m=null;return}if(t>F)return;
  if(!m){m=mesh(g,q[2]?glowMat:mat);m.castShadow=false;m.scale.setScalar(s0);B.sc.add(m);a=Math.atan2(x-u.x,z-u.z);px=u.x+Math.sin(a)*u.r*.8;pz=u.z+Math.cos(a)*u.r*.8;py=Math.min(7,1.5*u.sc);if(!u.dead)u.f.aR.rotation.x=-2.9;if(gate('lob',110))noise(.16,900,.14,300)}
  const k=1-t/F,y=lerp(py,.3,k)+Math.sin(k*PI)*H;m.position.set(lerp(px,x,k),y,lerp(pz,z,k));
  if(q[3]){const vy=.3-py+Math.cos(k*PI)*PI*H;m.quaternion.setFromUnitVectors(_up,_v.set(x-px,vy,z-pz).normalize())}else m.rotation.set(k*9,a,0,'YXZ');
  B.bits.add(m.position.x+rnd(.15,-.15),y+rnd(.15,-.15),m.position.z,0,.4,0,q[1],.38,1.5*s0,1)}}
const _up=new T.Vector3(0,1,0);
// fn 안에서 생긴 빨간 원마다 u 가 물건을 던진다
function casting(u,fn){const n=B.rings.length;fn();for(const r of B.rings.slice(n))if(!r.mv)lob(u,r)}
// 내려치는 힘이 땅을 타고 간다
const quake=(u,x,z)=>{const a=Math.atan2(x-u.x,z-u.z);slash(slashG,u.x,u.z,a,Math.hypot(x-u.x,z-u.z)+2.6,B.th.path,.25,.4,.9);for(let i=1;i<6;i++)B.bits.burst(lerp(u.x,x,i/5),.2,lerp(u.z,z,i/5),B.th.path,4,4,1.3)};
