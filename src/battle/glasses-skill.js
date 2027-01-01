/* ───────── 전투 계산 ───────── */
// 점프: 높이 1을 넘으면 맞지 않는다. 공중에서 공격하면 내려찍는다
/* ── 안경 벗기: 안경을 벗어 들면 눈에서 굵은 레이저가 쏟아진다. 보통 적은 닿는 순간 쓰러진다 ── */
const OFF_T=2,OFF_L=17,bigG=new T.CylinderGeometry(1,1,1,18,1,true),tipG=new T.CylinderGeometry(1,.12,1,18,1,true);for(const g of[bigG,tipG]){g.translate(0,.5,0);g.rotateX(PI/2)}
const offW=()=>1.35+eLv()*.09;
function glassesOff(){P.off=OFF_T;P.otk=0;P.atk=-1;P.spin=0;P.f.b.rotation.y=0;const t=near(P.x,P.z,1,OFF_L);if(t)P.face=Math.atan2(t.x-P.x,t.z-P.z);
 const c=cw().pow?cw().c:[0xffe98a,0xffe98a,0xffc04a,0xff5a4a,0xff8a2a,0x5fd0ff,0x6aff8a,0x3affd0,0x6a9cff,0xffa01a,0xffe14a][E.lv],g=new T.Group;
 for(const[k,C,o]of[[1,c,.4],[.68,c,.75],[.36,0xffffff,1]])for(const G0 of[tipG,bigG]){const m=new T.Mesh(G0,new T.MeshBasicMaterial({color:C,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide}));m.userData.k=k;m.userData.tip=G0==tipG;g.add(m)}
 P.beam=g;B.sc.add(g);say('안경 벗기!',1.1);sfx.boom();tone(140,OFF_T,'sawtooth',.13,520);tone(700,OFF_T,'square',.03,1500);noise(OFF_T,700,.22)}
function endOff(){P.off=0;if(P.beam){B.sc.remove(P.beam);P.beam.children.forEach(m=>m.material.dispose());P.beam=null}const g=P.f.gl;if(g){g.position.set(0,1.42,.4);g.rotation.set(0,0,0)}}
// face0: 이번 순간 전의 방향. 레이저를 쏘는 동안에는 몸을 천천히 돌린다
function offSkill(dt,face0){if(!(P.off>0))return;P.off-=dt;if(P.off<=0||P.dead){endOff();return}
 let want=P.face;if(!(IN.x||IN.z)){const t=near(P.x,P.z,1,OFF_L);want=t?Math.atan2(t.x-P.x,t.z-P.z):face0}const d=Math.atan2(Math.sin(want-face0),Math.cos(want-face0));P.face=face0+clamp(d,-2.2*dt,2.2*dt);
 const f=P.f,sx=Math.sin(P.face),sz=Math.cos(P.face),age=OFF_T-P.off,w=offW()*(P.big>0?1.5:1),k=Math.min(1,age/.18,P.off/.2)*(1+Math.sin(B.t*55)*.06),y=P.y+1.42*(P.big>0?2:1),c=P.beam.children[0].material.color.getHex();
 f.g.rotation.y=P.face;f.aR.rotation.x=-2.9;f.aR.rotation.z=.35;f.aL.rotation.x=-.3;if(f.gl){f.gl.position.set(.62,2.1,.1);f.gl.rotation.set(-.5,0,.4)}
 P.beam.position.set(P.x+sx*.3,y,P.z+sz*.3);P.beam.rotation.set(.03,P.face,0,'YXZ');for(const m of P.beam.children){const q=m.userData,R0=Math.max(.01,w*q.k*k);if(q.tip)m.scale.set(R0,R0,1.3);else{m.position.z=1.3;m.scale.set(R0,R0,OFF_L-1.3)}}
 B.shake=Math.max(B.shake,.16);for(let i=0;i<3;i++){const q=rnd(OFF_L,1),e=rnd(w,-w);B.bits.add(P.x+sx*q+sz*e,rnd(2,.3),P.z+sz*q-sx*e,sx*9,rnd(4,0),sz*9,i?c:0xffffff,.4,1.5,2)}
 if((P.otk-=dt)<=0){P.otk=.1;for(const u of[...B.units]){if(!u.team||u.dead)continue;const dx=u.x-P.x,dz=u.z-P.z,a=dx*sx+dz*sz;if(a>-.2&&a<OFF_L+u.r&&Math.abs(dx*sz-dz*sx)<w+u.r){hurt(u,u.boss?cw().atk*.45:u.hp*2+1,sx*(u.boss?2:12),sz*(u.boss?2:12),'#fff3a0',!u.boss);B.bits.burst(u.x,1,u.z,c,6,7)}}}}
