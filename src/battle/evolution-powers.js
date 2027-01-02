/* ── 변신 무기의 능력: 정해진 횟수만큼 공격하면 주제에 맞는 힘이 터진다 ── */
function evoHit(){const o=ovW(S.eq);if(!o||fair()||P.dead||B.end)return;if((P.ev=(P.ev||0)+1)<evoNeed(o))return;P.ev=0;const e=evoOf(o),w=evoPow(o),g=e.g,sx=Math.sin(P.face),sz=Math.cos(P.face),t=near(P.x,P.z,1,11),x=t?t.x:P.x+sx*3,z=t?t.z:P.z+sz*3,F=x=>{P.hp=Math.min(P.max,P.hp+P.max*x);B.bits.burst(P.x,1.3,P.z,0x8affc0,10,3,1,.7)},ar=(x,z,r,m,q={})=>area(x,z,r,m,{c:g,...q});
 if(e.id=='dragon'){for(let i=0;i<36;i++){const a=P.face+rnd(.5,-.5),v=rnd(18,7);B.bits.add(P.x+sx,1.3,P.z+sz,Math.sin(a)*v,rnd(2,-1),Math.cos(a)*v,i%2?g:0xffa02a,.6,2,0)}for(const u of foesIn(P.x+sx*3.5,P.z+sz*3.5,3.8)){sHit(u,w,sx*6,sz*6);u.burn=Math.max(u.burn||0,3)}noise(.5,700,.3,160)}
 else if(e.id=='phoenix'){ar(P.x,P.z,3.8,w*.9);for(const u of foesIn(P.x,P.z,3.8))u.burn=Math.max(u.burn||0,3);F(.04)}
 else if(e.id=='ice')ar(x,z,3.2,w,{slow:3.5,kb:2});
 else if(e.id=='sea')ar(x,z,4.6,w*.9,{slow:1.5,kb:-9});
 else if(e.id=='mech'){const s=[];for(let i=0;i<5;i++){const u=near(P.x,P.z,1,13,s);if(!u)break;s.push(u);later(.12*i+.1,()=>{const k=slash(laserG,(P.x+u.x)/2,(P.z+u.z)/2,0,1,g,1.2,.16,.9);k.m.rotation.y=Math.atan2(u.x-P.x,u.z-P.z);k.m.scale.set(1.4,1.4,Math.hypot(u.x-P.x,u.z-P.z));ar(u.x,u.z,1.5,w*.8);sfx.pop?.()})}}
 else if(e.id=='flower'){ar(P.x,P.z,3.6,w*.8);F(.07)}
 else if(e.id=='skull'){for(const u of foesIn(x,z,3.6))if(!u.boss&&!u.rem&&!u.pup&&u.hp<u.max*.4)hurt(u,u.hp*2+1,0,0,'#c8ffb0',true);ar(x,z,3.6,w)}
 else if(e.id=='star')for(let i=0;i<6;i++){const a=i?x+rnd(3,-3):x,b=i?z+rnd(3,-3):z;later(.1+i*.1,()=>{for(let j=0;j<6;j++)B.bits.add(a,4-j*.6,b,0,-9,0,j%2?0xffffff:g,.4,2,0);ar(a,b,1.8,w*.6)})}
 else if(e.id=='bolt'){const s=[];let a=P;for(let i=0;i<7;i++){const u=near(a.x,a.z,1,i?6:11,s);if(!u)break;s.push(u);for(let k=0;k<10;k++)B.bits.add(lerp(a.x,u.x,k/10)+rnd(.25,-.25),1.3+rnd(.4,-.3),lerp(a.z,u.z,k/10),0,0,0,g,.35,1.4,0);sHit(u,w*.85);a=u}sfx.zap()}
 else if(e.id=='tiger')for(let i=0;i<3;i++)later(.01+i*.11,()=>{const k=slash(slashG,P.x,P.z,P.face+(i-1)*.25,4,g,1+i*.25,.25,.9);k.spin=i%2?6:-6;ar(P.x+sx*2.2,P.z+sz*2.2,2.7,w*.5,{quiet:1})});
 else if(e.id=='angel'){ar(x,z,3.2,w*1.1);for(let j=0;j<14;j++)B.bits.add(x+rnd(.8,-.8),j*.5,z+rnd(.8,-.8),0,1,0,j%2?0xffffff:g,.6,2.4,0);P.inv=Math.max(P.inv,1);F(.03)}
 else for(let i=0;i<5;i++)later(.01+i*.09,()=>{ar(P.x+sx*(1.6+i*1.7),P.z+sz*(1.6+i*1.7),1.7,w*.75);B.shake=Math.max(B.shake,.12)});
 tone(520,.18,'triangle',.08,1200)}
// 변신 갑옷: 강화 10단계의 그 갑옷에 주제 색을 입히고 투구, 어깨, 날개, 가슴 장식을 새로 단다
function evoArmor(id,o){const e=evoOf(o),set=id!='base',dk=_c.set(e.m).multiplyScalar(.5).getHex();shiny(e.m,e.k,e.g);return{...rig('armor:'+id+'^'+o,{skin:SK,cloth:set?e.m:dk,trim:dk,arm:dk,cape:e.h,extra(b){if(set)ASET.find(a=>a.id==id).f(b,4,e.m,e.k);else{helmG(b,e.m,e.k);chest(b,e.m,e.k)}pauld(b,e.m,e.k,.165);b.push([ring(.225,.024,20),e.k,0,1.085,.01,PI/2],[cyl(.065,.065,.03,18),e.k,0,.56,.335,PI/2])}}),ov:o}}
// 투구에는 깃이나 옆 장식, 가슴에는 문장 하나, 팔에는 팔목 덮개. 날개는 날개가 있는 주제에만 작게 단다
function evoWear(f,o,set){const e=evoParts(o),add=(a,to,x,y,z,s,rx=0,ry=0,rz=0)=>{const g=two(a[0],a[1]);g.position.set(x,y,z);g.rotation.set(rx,ry,rz);g.scale.setScalar(s);to.add(g)};
 add(e.head,f.b,0,.9,.335,.1);if(!set){add(e.head,f.b,0,1.55,.365,.075);if(e.L%2)for(const s of[-1,1])add(e.orn,f.b,s*.37,1.56,-.02,.36,-.5,s<0?PI:0,-.3);else add(e.orn,f.b,0,1.83,.02,.42,0,PI/2,0)}
 const wg=['phoenix','angel'].includes(e.id);for(const s of[-1,1]){if(wg)for(let i=0;i<2;i++)add(e.orn,f.b,s*.13,1-i*.07,-.36,.62-i*.14,-.25,s<0?PI:0,-(.55+i*.5));const A=s<0?f.aL:f.aR,c=mesh(evoKit['a'+o]??=geo([[cyl(.098,.084,.17,14),e.m,0,-.27,.035,-.3],[ring(.1,.013,16),e.k,0,-.19,.01,PI/2-.3],[ring(.088,.013,16),e.k,0,-.35,.06,PI/2-.3]]));c.rotation.z=s*ARMZ;A.add(c)}}
const evoHeal=o=>Math.min(.015,.002+.0003*o);
const armorRig=(l,id='base')=>id=='base'?rig('armor'+l,ARMOR[l].o):rig('armor:'+id+l,setLook(id,l)),ovRig=(id,l)=>{const o=l==AMAX?ovA(id):0,r=armorRig(l,id);return o?{...evoArmor(id,o),set:id!='base'}:r},heroRig=()=>ovRig(armId(),aLv());
const armHp=(id=armId(),l=aLv())=>(1+(l+(id=='base'?0:1))*.04)*1.08**(l==AMAX?ovA(id):0),armDef=(id=armId(),l=aLv())=>(1-(l+(id=='base'?0:1))*.035)*(id=='turtle'?.88-l*.012:1)*Math.max(.5,.98**(l==AMAX?ovA(id):0));
// 갑옷 능력: 전투 중 매 순간 (뜨거운 깃털, 차가운 기운, 회복, 용의 불)
function armorPower(dt){if(P.dead||B.end||S.aeq=='base'||fair())return;const l=aLv(),w=cw();
 if(wears('cloud'))P.hp=Math.min(P.max,P.hp+P.max*(.006+.001*l)*dt);
 if(wears('ice')){for(const u of foesIn(P.x,P.z,3+l*.15))if(!u.boss)u.slow=Math.max(u.slow||0,.25);if(Math.random()<dt*14){const a=rnd(PI*2),q=rnd(3,1);B.bits.add(P.x+Math.sin(a)*q,1.4,P.z+Math.cos(a)*q,0,-.8,0,0xe6fbff,.9,1,0)}}
 if(wears('fire')){if(Math.random()<dt*16)B.bits.add(P.x+rnd(.7,-.7),rnd(1.5,.2),P.z+rnd(.7,-.7),0,2,0,Math.random()<.5?0xff8a2a:0xffd24a,.5,1.3,0);if((B.af=(B.af??.7)-dt)<=0){B.af=.7;for(const u of foesIn(P.x,P.z,3)){hurt(u,w.atk*(.22+.02*l),0,0,'#ffb35a');B.bits.burst(u.x,1,u.z,0xff7a1a,5,4)}}}
 if(wears('dragon')&&(B.af=(B.af??2)-dt)<=0){const t=near(P.x,P.z,1,6);B.af=t?4:.3;if(t){const a=Math.atan2(t.x-P.x,t.z-P.z);for(let i=0;i<40;i++){const q=a+rnd(.45,-.45),v=rnd(15,7);B.bits.add(P.x+Math.sin(a)*.6,1.5,P.z+Math.cos(a)*.6,Math.sin(q)*v,rnd(1,-2),Math.cos(q)*v,i%3?0xff7a1a:0xffe14a,.5,2,0)}noise(.5,500,.3);for(const u of foesIn(P.x,P.z,6.5)){const d=Math.atan2(u.x-P.x,u.z-P.z)-a;if(Math.cos(d)>.8)hurt(u,w.atk*(.8+.05*l),Math.sin(a)*5,Math.cos(a)*5,'#ffb35a')}}}}
