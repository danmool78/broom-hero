/* ───────── 사람과 괴물 ───────── */
const rigs={};
// 팔: 둥근 어깨에서 손목으로 갈수록 가늘어지고, 팔꿈치부터 살짝 앞으로 굽는다
const sleeve=(a=.112,e=.09,w=.07)=>{const g=new T.LatheGeometry([[0,-.37],[w*.9,-.37],[w,-.34],[(e+w)/2,-.26],[e,-.17],[(a+e)/2,-.07],[a,.01],[a*.82,.075],[a*.45,.112],[0,.122]].map(p=>new T.Vector2(...p)),10),p=g.attributes.position;for(let i=0;i<p.count;i++){const d=Math.max(0,-.12-p.getY(i));p.setZ(i,p.getZ(i)+d*d*1.1)}g.computeVertexNormals();return g};
const armOf=(c,cuff,skin)=>geo([[sleeve(),c],[cyl(.079,.083,.055,10),cuff,0,-.345,.055,-.45],[ball(.084,10),skin,0,-.435,.095,-.45,0,0,.92,1.12,.86]]);
function rig(key,o){return rigs[key]??=(()=>{const{skin,cloth,head,arm=cloth,hat,trim=DARK}=o,b=[[cyl(.24,.33,.62,10),cloth,0,.78],[cyl(.335,.34,.09,10),trim,0,.56],[ball(.34,14),skin,0,1.38]],eye=head=='skull'?0x2c0816:0x1b1020;
 const E=(x,y,z,r=.05)=>b.push([ball(r,8),eye,x,y,z]);
 if(head=='skull'){E(-.13,1.4,.28,.085);E(.13,1.4,.28,.085);b.push([box(.3,.13,.2),skin,0,1.13,.17],[box(.24,.03,.02),eye,0,1.14,.28])}
 else if(head=='orc'||head=='demon'||head=='goblin'){const y=0xffe14a;b.push([ball(.075,8),y,-.13,1.43,.28],[ball(.075,8),y,.13,1.43,.28]);E(-.12,1.43,.345,.035);E(.12,1.43,.345,.035);b.push([box(.2,.05,.06),trim,-.14,1.54,.3,0,0,-.35],[box(.2,.05,.06),trim,.14,1.54,.3,0,0,.35]);
  if(head=='goblin')for(const s of[-1,1])b.push([cone(.11,.5,5),skin,s*.48,1.45,0,0,0,-s*1.35]);b.push([ball(.08,8),skin,0,1.34,.34]);
  if(head!='goblin')for(const s of[-1,1])b.push([cone(.04,.16,5),0xfff6e0,s*.1,1.25,.31]);
  if(head=='demon')for(const s of[-1,1])b.push([cone(.09,.42,6),0x2a1420,s*.24,1.74,0,0,0,-s*.4])}
 else if(head!='helm'){E(-.12,1.4,.31);E(.12,1.4,.31);b.push([ball(.05,8),skin,0,1.32,.34])}
 if(hat=='straw')b.push([ball(.35,12),DARK,0,1.46,-.05,0,0,0,1,.95,1],[cyl(.56,.6,.05,16),STRAW,0,1.6,0,-.15],[cyl(.24,.34,.24,12),STRAW,0,1.73,-.02,-.15],[cyl(.345,.35,.07,12),0xc3263f,0,1.65,-.01,-.15]);
 if(hat=='iron'||hat=='hero'){const m=hat=='hero'?GOLDC:STEEL;b.push([new T.SphereGeometry(.38,14,7,0,PI*2,0,PI*.5),m,0,1.45],[cyl(.395,.395,.08,14),hat=='hero'?0xffffff:IRON,0,1.46],[box(.06,.2,.05),m,0,1.4,.37]);if(o.plume)b.push([cone(.1,.5,6),o.plume,0,1.98,-.1,-.5],[ball(.11,8),o.plume,0,1.86,-.02]);b.push([ball(.17,10),m,-.33,1.04],[ball(.17,10),m,.33,1.04])}
 if(hat=='wizard')b.push([cyl(.5,.55,.05,14),trim,0,1.6],[cone(.33,.85,10),trim,0,2.02,-.05,-.15],[cyl(.335,.345,.09,12),GOLDC,0,1.67]);
 if(hat=='mask')b.push([ball(.355,12),0x1a1424,0,1.4,-.03],[box(.5,.13,.1),skin,0,1.43,.3],[box(.2,.05,.06),0xff3a50,-.13,1.44,.34],[box(.2,.05,.06),0xff3a50,.13,1.44,.34],[box(.1,.5,.05),0xc3263f,.1,1.15,-.36,-.4]);
 if(hat=='bone')b.push([cone(.06,.5,5),0xfff6e0,-.3,1.72,0,0,0,.5],[cone(.06,.5,5),0xfff6e0,.3,1.72,0,0,0,-.5],[ball(.09),0x5affa0,0,1.66,.27]);
 if(hat=='spike')b.push([cyl(.3,.38,.14,8),IRON,0,1.62],[cone(.1,.3,6),IRON,0,1.82]);
 if(hat=='crown'){b.push([cyl(.34,.31,.16,10,1),GOLDC,0,1.68]);for(let i=0;i<6;i++){const t=i/6*PI*2;b.push([cone(.07,.2,4),GOLDC,Math.cos(t)*.29,1.84,Math.sin(t)*.29])}}
 if(o.cape)b.push([plate([[-.25,0],[.25,0],[.42,-.85],[-.42,-.85]],.02),o.cape,0,1.1,-.3,.22]);
 if(o.apron)b.push([box(.36,.5,.04),0xfff1d6,0,.72,.3,-.14]);
 o.extra?.(b);const A=armOf(arm,new T.Color(arm).multiplyScalar(.72).getHex(),skin),L=geo([[cyl(.12,.1,.4),trim,0,-.2],[box(.2,.13,.32),0x2c1a20,0,-.42,.05]]);return{b:geo(b),A,L,hu:1}})()}
// 사람 모양이 아닌 악당
function beast(k,th){return rigs[k+th.skin]??=(()=>{const c=th.skin,d=new T.Color(c).multiplyScalar(.55),Y=0xffe14a,W=0xffffff,no=geo([[box(.01,.01,.01),DARK]]);
 if(k=='wolf')return{b:geo([[ball(.34,12),d,0,.72,-.05,0,0,0,.85,.85,1.5],[ball(.3,12),d,0,.9,.42],[cone(.17,.42,8),c,0,.84,.78,PI/2],[ball(.06),0x1b1020,0,.88,.98],[cone(.09,.26,4),d,-.16,1.2,.36],[cone(.09,.26,4),d,.16,1.2,.36],[ball(.05),Y,-.13,1,.66],[ball(.05),Y,.13,1,.66],[cone(.1,.6,6),c,0,.95,-.68,-2.2],[cone(.03,.12,4),W,-.08,.72,.84,PI],[cone(.03,.12,4),W,.08,.72,.84,PI],...[0,1,2].map(i=>[cone(.07,.25,4),c,0,1.05,.1-i*.22,-.5])]),A:geo([[cyl(.09,.06,.5),d,0,-.24],[ball(.09),c,0,-.47,.03]]),L:geo([[cyl(.1,.06,.5),d,0,-.24],[ball(.09),c,0,-.47,.03]])};
 if(k=='slime')return{b:geo([[new T.SphereGeometry(.55,16,10,0,PI*2,0,PI*.62),c,0,.24],[ball(.16),new T.Color(c).lerp(new T.Color(W),.5),-.2,.62,.2],[ball(.1),W,-.17,.5,.46],[ball(.1),W,.17,.5,.46],[ball(.055),0x1b1020,-.17,.5,.54],[ball(.055),0x1b1020,.17,.5,.54],[box(.24,.05,.05),0x1b1020,0,.3,.56],[cone(.04,.1,4),W,-.07,.28,.58,PI]]),A:no,L:no};
 if(k=='bat'){const w=geo([[plate([[0,.12],[.45,.3],[.95,.1],[.75,-.1],[.6,-.3],[.42,-.12],[.25,-.28],[0,-.14]],.03),d]]);return{b:geo([[ball(.28,12),0x3a2a48,0,.9],[cone(.1,.3,4),0x3a2a48,-.15,1.2],[cone(.1,.3,4),0x3a2a48,.15,1.2],[ball(.06),0xff3a50,-.1,.95,.25],[ball(.06),0xff3a50,.1,.95,.25],[cone(.03,.14,4),W,-.06,.78,.25,PI],[cone(.03,.14,4),W,.06,.78,.25,PI]]),A:w,L:no}}
 const s=new T.Color(th.rock).multiplyScalar(.85),G0=0xff7a1a;return{b:geo([[rock(.62),s,0,1.05,0,.3,.2],[rock(.34),s,0,1.68,.08],[ball(.07),G0,-.12,1.7,.36],[ball(.07),G0,.12,1.7,.36],[box(.1,.5,.06),G0,.05,1.05,.58,0,0,.4],[box(.08,.3,.06),G0,-.15,.95,.58,0,0,-.6],[rock(.32),th.ground,-.5,1.35,0],[rock(.32),th.ground,.5,1.35,0]]),A:geo([[rock(.2),s,0,-.12],[rock(.3),s,0,-.52]]),L:geo([[rock(.24),s,0,-.15],[box(.34,.22,.42),s,0,-.38,.05]])}})()}
const foeWeapons={};
const foeWeapon=k=>{const o=mesh(foeWeapons[k]??=geo(k=='none'?[[box(.01,.01,.01),DARK]]:k=='fire'||k=='totem'?[[cyl(.045,.05,1.5),DARK,0,.35],k=='fire'?[rock(.19),0xff5a2a,0,1.2]:[ball(.17),0xfff6e0,0,1.2],[ring(.2,.03),k=='fire'?GOLDC:0x5affa0,0,1.05,0,PI/2]]:k=='sword'?[[cyl(.04,.04,.3),DARK],[box(.3,.06,.08),GOLDC,0,.16],[plate([[-.07,0],[-.06,.75],[0,.9],[.06,.75],[.07,0]],.03),STEEL,0,.18]]:k=='bow'?[[new T.TorusGeometry(.5,.035,5,12,PI),DARK,0,0,0,0,PI/2,-PI/2],[cyl(.01,.01,1),0xffffff]]:k=='club'?[[cyl(.13,.06,1),DARK,0,.4],[cone(.05,.16,5),STEEL,.15,.75,0,0,0,-1.5],[cone(.05,.16,5),STEEL,-.15,.6,0,0,0,1.5]]:[[cyl(.045,.045,1.1),DARK,0,.35],[plate([[0,-.1],[.34,-.26],[.4,.02],[.34,.28],[0,.12]],.04),STEEL,0,.75]]));return o};
// 팔이 붙는 자리와 옆으로 벌어진 정도
const ARMX=.315,ARMZ=.2,HANDX=Math.sin(ARMZ)*.44;
function figure(r,w){const g=new T.Group,b=new T.Group;b.add(mesh(r.b));
 // s: 몸 한가운데를 축으로 도는 통. 구를 때 몸과 다리가 함께 돈다
 const s=new T.Group,in0=new T.Group;s.position.y=.8;in0.position.y=-.8;s.add(in0);g.add(s);in0.add(b);const ax=r.hu?ARMX:.4,part=(ge,x,y,to)=>{const p=new T.Group,m=mesh(ge);p.position.set(x,y,0);if(r.hu&&to==b)m.rotation.z=Math.sign(x)*ARMZ;p.add(m);to.add(p);return p};
 const f={g,b,s,aL:part(r.A,-ax,1.03,b),aR:part(r.A,ax,1.03,b),lL:part(r.L,-.15,.48,in0),lR:part(r.L,.15,.48,in0),w:new T.Group};f.w.position.set(r.hu?HANDX:0,-.44,r.hu?.09:.04);f.w.rotation.x=1.1;if(w)for(const o of[w].flat())if(o){if(o.face){b.add(o);f.gl=o;f.off='glass'}else if(o===w||o===w[0])f.w.add(o);else{const h=new T.Group,sh=MAIN(S.eq)=='shield';h.position.set((sh?-.1:0)-(r.hu?HANDX:0),sh?-.3:-.44,.09);h.rotation.x=sh?.6:MAIN(S.eq)=='fist'?PI:1.3;h.add(o);f.aL.add(h);f.off=MAIN(S.eq)}}f.aR.add(f.w);if(r.ov)evoWear(f,r.ov,r.set);return f}
