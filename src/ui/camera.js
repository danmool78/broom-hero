const look=new T.Vector3;
// 시점: 앞의 셋은 늘 같은 쪽을 보고, 등 뒤와 내 눈은 영웅이 보는 쪽으로 부드럽게 돈다
const VIEWS=['기본','멀리','위에서','등 뒤','1인칭'];let yaw=PI;
function nextView(v=(S.cam+1)%VIEWS.length){S.cam=v;S.camTip=false;save();yaw=P.face;drawView();say('시점: '+VIEWS[S.cam],1);battleCam(0,true)}
function drawView(){$('bV').innerHTML='시점 바꾸기 (V)<small>지금: '+VIEWS[S.cam]+'</small>';$('bV').classList.toggle('tip',S.camTip);$('pv').textContent='시점 바꾸기 (지금: '+VIEWS[S.cam]+')';}
// 1인칭은 옆까지 보이게 넓게 본다. 세로 화면은 옆이 좁아서 더 넓힌다
const fovOf=me=>me?tall?EYE[1]:EYE[0]:tall?62:48,EYE=[66,86];
function setFov(f){if(cam.fov!=f){cam.fov=f;cam.updateProjectionMatrix()}}
function battleCam(dt,snap){const v=S.cam,k=snap?1:1-Math.exp(-6*dt);B.shake=Math.max(0,B.shake-dt);const s=calm?0:B.shake,j=()=>rnd(s,-s)*.6,me=v==4&&!P.dead;setFov(snap?fovOf(me):Math.abs(cam.fov-fovOf(me))<.1?fovOf(me):lerp(cam.fov,fovOf(me),k));
 // 내 눈 시점에서는 내 몸을 감추고 팔과 무기만 보여 준다
 for(const c of P.f.b.children)c.visible=!me||c==P.f.aL||c==P.f.aR;P.f.lL.visible=P.f.lR.visible=!me;const gr=P.f.w.grip||[0,0],as=me&&tall?.5:1,ws=me?(tall?.34:.45):1,mx=tall?.36:.66,my=tall?.98:1.1,mz=tall?.92:.55;P.f.aR.scale.setScalar(as);P.f.aL.scale.setScalar(as);P.f.w.scale.setScalar(ws/as);P.f.w.rotation.z=me?0:gr[1];P.f.aR.position.set(me?mx-gr[0]*ws:ARMX,me?my:1.03,me?mz:0);P.f.aL.position.set(me?-mx-(tall?.12:0):-ARMX,me?my:1.03,me?mz:0);if(me&&tall&&P.spin<=0)P.f.b.rotation.y=clamp(P.f.b.rotation.y,-.35,.35);
 if(v<3){const[h,b]=[tall?[16,13.2]:[12.2,12.6],tall?[24,18]:[19,18],tall?[30,2]:[24,2]][v];look.x=lerp(look.x,P.x,k);look.z=lerp(look.z,P.z-(v==2?1:2.2)-(B.mode=='raid'?3.5:0),k);const fa=B.mode=='raid'?1.45:1;const up=Math.max(0,P.y-2.5)*.8+(P.flr||0);cam.position.set(look.x+j(),h*fa+up+j(),look.z+b*fa+(v==2?0:1.5));cam.lookAt(look.x,(B.mode=='raid'&&v<2?2.6:.6)+up,look.z)}
 else{look.x=P.x;look.z=P.z;if(snap)yaw=P.face;else yaw+=Math.sin(P.face-yaw)*Math.min(1,dt*(v==4?4:2.4));const sx=Math.sin(yaw),sz=Math.cos(yaw),q=P.big>0?1.8:1;
  if(me){cam.position.set(P.x-sx*.45+j()*.3,(P.flr||0)+P.y+2*q+(P.rd||0)*q+j()*.3,P.z-sz*.45);cam.lookAt(P.x+sx*6,(P.flr||0)+P.y+1.15*q+(P.rd||0)*q*.6,P.z+sz*6)}
  else{const d=(tall?7.6:6.4)*q;const cy=(P.flr||0)+P.y*.6+(tall?5:3.9)*q;/* 계단을 내려올 때 카메라가 뒤쪽 계단에 닿지 않게 띄운다 */B.cl=lerp(B.cl||0,Math.max(0,gnd(P.x-sx*d,P.z-sz*d)+2.2-cy),k);cam.position.set(P.x-sx*d+j(),cy+B.cl+j(),P.z-sz*d);cam.lookAt(P.x+sx*4,(P.flr||0)+1.1+Math.max(0,P.y-2)*.6,P.z+sz*4)}}
 // 카메라 바로 앞을 가리는 악당과 병사는 잠깐 감춘다
 for(const u of B.units)if(u!=P){const dx=u.x-P.x,dz=u.z-P.z,bk=-(dx*Math.sin(yaw)+dz*Math.cos(yaw)),sd=Math.abs(dx*Math.cos(yaw)-dz*Math.sin(yaw));u.f.g.visible=!(me&&!u.team&&!u.rem&&Math.hypot(dx,dz)<2.2)&&!(v>2&&bk>(me?-.35:1.1)*(u.boss?0:1)&&bk<8&&sd<(me?1:2.6)+u.r)}
 B.sun.position.set(look.x+8,16,look.z+9);B.sun.target.position.set(look.x,0,look.z-3);roam()}
