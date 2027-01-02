/* ───────── 달에서 지구로 ─────────
   달나라에서 시작한 곳부터 SKYD 만큼 가면 빛나는 선이 있다. 그 너머에서 점프하면 우주를 날아 지구에 떨어진다.
   악당과 병사, 잡은 수, 체력은 그대로 따라온다. 같이 싸울 때는 방장이 정하고 모두 함께 간다 */
const SKYD=100,FLY=2.5,DROP=1.5;
Object.defineProperty(MAPS,'earth',{value:{n:'지구',th:THEMES[0],make:()=>field(1)}}); // 맵 고르기에는 안 나온다
// 상금과 임무에서는 달에서 이긴 것으로 친다
const warMap=()=>B.map=='earth'?'moon':B.map;
const moonWay=()=>Math.hypot(P.x,P.z-5),canTrip=()=>B.map=='moon'&&B.mode!='duel'&&!B.end&&!B.trip;
$('mini').insertAdjacentHTML('afterend','<b id="far" hidden></b>');
// 새 전쟁이 시작될 때마다
function spaceReset(){NET.ask=0;$('hud').classList.remove('fly');$('white').style.opacity=0;B.near=0;if(B.map!='moon'||B.mode=='duel')return;
 const q=[[new T.RingGeometry(SKYD,SKYD+.7,180).rotateX(-PI/2),0x8affff,0,.07,0],[new T.RingGeometry(SKYD+1.3,SKYD+1.6,180).rotateX(-PI/2),0x3fa8ff,0,.07,0]];
 for(let i=0;i<72;i++){const a=i*PI/36,x=Math.sin(a)*(SKYD+.4),z=Math.cos(a)*(SKYD+.4);q.push([cyl(.16,.24,1.5,8),0xe6eaf4,x,.75,z],[ball(.34,10),i%2?0x8affff:0xffe98a,x,1.75,z]);
  for(let j=0;j<2;j++)q.push([plate([[0,1],[.9,0],[.9,-.5],[0,.5],[-.9,-.5],[-.9,0]],.05),0x8affff,Math.sin(a+PI/72)*(SKYD+3+j*1.6),.1,Math.cos(a+PI/72)*(SKYD+3+j*1.6),PI/2,0,-a-PI/72])}
 B.gate=mesh(geo(q,false),glowMat,false);B.gate.position.z=5;B.sc.add(B.gate)}
function spaceHud(){const on=B.map=='moon'&&B.mode!='duel'&&!B.end,d=on?Math.max(0,Math.ceil(SKYD-moonWay())):-1;if(d==B.farD)return;B.farD=d;const e=$('far'),b=$('bJ');e.hidden=!on;e.textContent=d?'지구까지 '+d+'m':'점프! 지구로!';e.classList.toggle('on',!d);b.classList.toggle('sky',!d);b.children[1].textContent=d?'점프':'지구로!';
 if(d>0&&d<=50&&B.near<1){B.near=1;say('지구까지 50m!',1.4)}if(!d&&B.near<2){B.near=2;say('점프하면 지구로!',2.4);sfx.up()}}
// 점프를 눌렀을 때. 날아가기 시작하면 참
function skyJump(){if(!canTrip()||moonWay()<SKYD)return false;if(NET.role=='guest'){NET.ask=1;return false}tripGo();return true}
function tripGo(who=''){skillsOff();endOff();clearIn();for(const s of[...B.shots,...B.mine])B.sc.remove(s.m);B.shots=[];B.mine=[];for(const r of B.rings){r.fn=null;r.t=0}if(B.gift)B.gift.t=0;
 if(P.dead){P.dead=undefined;P.hp=P.max*.6}Object.assign(P,{atk:-1,roll:0,spin:0,vy:0,slam:0,air:0,top:0,kx:0,kz:0,inv:9});P.f.g.rotation.x=P.f.s.rotation.x=0;P.f.b.rotation.set(0,0,0);B.freeze=0;B.stop=0;
 B.trip={t:0,y:P.y};P.face=Math.atan2(-34,-92);$('hud').classList.add('fly');say(who?'다 같이 지구로!':'지구로 출발!',1.8);B.bits.burst(P.x,.3,P.z,B.th.path,30,9,1.6);wave(5,0x8affff,.6);tone(180,2.2,'sawtooth',.07,1500);noise(2.2,500,.22,3200)}
// 바탕만 지구로 갈아 끼우고, 움직이는 것은 모두 옮긴다
function toEarth(){const old=B.sc,fix=new Set(B.fix);if(B.gate){old.remove(B.gate);B.gate.geometry.dispose();B.gate=null}const mv=old.children.filter(o=>!fix.has(o));TILE=MAPS.earth.tile||96;const F=MAPS.earth.make();
 for(const o of fix)o.traverse(m=>{if(m.isLight)m.dispose?.();m.geometry?.dispose()});Object.assign(B,{X:undefined,rooms:undefined,in:undefined,see:undefined},F,{map:'earth',fix:[...F.sc.children]});for(const o of mv)B.sc.add(o);MINI.b=null;
 const i=NET.role?Math.max(0,mates(NET.pt).map(p=>p.peer).sort().indexOf(me())):0;P.x=[0,-3,3,-6][i%4];P.z=5;P.face=PI;warp(P);$('wn').textContent=B.n+'. 지구';
 for(const u of B.units){if(u==P)continue;if(u.rem){u.x=u.tx=0;u.z=u.tz=5}else for(let j=0;j<14;j++){const a=rnd(PI*2),d=u.team?rnd(21,14):rnd(7,3.5);u.x=Math.sin(a)*d;u.z=5+Math.cos(a)*d;if(clear(u.x,u.z))break}u.px=u.x;u.pz=u.z;u.tgt=null;u.way=null;u.atk=-1;u.kx=u.kz=0;warp(u);u.f.g.position.x=u.x;u.f.g.position.z=u.z}if(B.pet){const q=petSpot(P);B.pet.position.set(q.x,0,q.z)}}
function tripUp(dt){const q=B.trip,f=P.f;q.t+=dt;const a=q.t/FLY,b=(q.t-FLY)/DROP;if(a>=1&&!q.on){q.on=1;toEarth();noise(1.5,2600,.25,300);say('지구다!',1.3)}
 P.y=a<1?q.y+36*a*a:38*Math.max(0,1-b*b);$('white').style.opacity=a<1?clamp((a-.82)/.18,0,1):clamp(1-b*2.2,0,1);f.g.position.set(P.x,P.y,P.z);f.g.rotation.y=P.face;
 // 주먹을 뻗고 날아가고, 빙글빙글 돌며 떨어진다
 f.aR.rotation.x=-2.9;f.w.rotation.x=.4;f.aL.rotation.x=a<1?.35:-2.6;f.lL.rotation.x=.25+Math.sin(q.t*16)*.15;f.lR.rotation.x=.25-Math.sin(q.t*16)*.15;f.s.rotation.x=a<1?.3*Math.min(1,a*3):PI*4*Math.min(1,b);
 for(let i=0;i<3;i++)B.bits.add(P.x+rnd(.5,-.5),P.y+(a<1?rnd(.3,-.4):rnd(2.4,1)),P.z+rnd(.5,-.5),rnd(.6,-.6),a<1?-4:5,rnd(.6,-.6),a<1?[0x8affff,0xffffff,0xffe98a][i]:[0xff7a1a,0xffc62e,0xffffff][i],.6,1.4,0);B.bits.up(dt);
 if(b<1)return;B.trip=null;f.s.rotation.x=0;f.g.position.y=P.y=P.vy=0;P.atk=-1;P.inv=2;P.jcd=.4;clearIn();$('hud').classList.remove('fly');$('white').style.opacity=0;B.shake=.6;sfx.boom();say('지구 도착!',2);wave(9,0xffc62e,.7);slash(fullG,P.x,P.z,0,5,0xffffff,.2,.5,.95).grow=5;B.bits.burst(P.x,.3,P.z,B.th.path,44,10,1.9);B.bits.burst(P.x,.5,P.z,0xff8a2a,26,8,1.5)}
// 달에서 날아오르는 동안의 카메라: 등 뒤에서 커지는 지구를 본다. 떨어질 때는 늘 보던 시점
function tripCam(dt){const q=B.trip,a=q.t/FLY;if(a>=1){battleCam1(dt,!q.cut);q.cut=1;return}const v=S.cam;S.cam=0;battleCam1(0,true);S.cam=v;const k=a*a*(3-2*a),e=B.back.earth,hx=Math.sin(P.face),hz=Math.cos(P.face),in1=Math.min(1,a*4);
 e.scale.setScalar(1+4.2*a*a*a);e.rotation.y=a*.5;e.position.set(-34,lerp(25,P.y+6,k),-92);_v.copy(cam.position);const d=tall?8.5:7;cam.position.set(lerp(_v.x,P.x-hx*d,in1),lerp(_v.y,P.y+1.2,in1),lerp(_v.z,P.z-hz*d,in1));cam.lookAt(P.x+hx*30*in1,lerp(P.y+1,P.y+4.5,in1),P.z+hz*30*in1);roam()}
const battleCam1=battleCam;battleCam=(dt,snap)=>{if(B.trip&&!snap)tripCam(dt);else battleCam1(dt,snap)};

/* 지구: 작은 세모로 나눈 공에 바다, 땅, 모래, 산, 얼음을 칠하고 구름과 푸른 빛을 두른다 */
let earthG=null;
function makeEarth(){const sun=new T.Vector3(.45,.55,.7).normalize(),wv=(x,y,z)=>Math.sin(x*2.1+1.3+Math.sin(y*2.7)*.8)*Math.cos(y*2.3-.4)+Math.sin(z*2.6+x*1.7+.7)*.8+Math.sin(x*5.3+y*4.1)*Math.cos(z*4.7+1)*.38,
  paint=(g,f)=>{g=g.index?g.toNonIndexed():g;const p=g.attributes.position,C=new Float32Array(p.count*3),c=new T.Vector3;for(let i=0;i<p.count;i+=3){c.set(0,0,0);for(let j=0;j<3;j++)c.add(_v.fromBufferAttribute(p,i+j));c.normalize();_c.set(f(c)).multiplyScalar(.62+.46*Math.max(0,c.dot(sun)));for(let j=0;j<3;j++)_c.toArray(C,(i+j)*3)}g.setAttribute('color',new T.BufferAttribute(C,3));return g};
 if(!earthG){const ball0=new T.IcosahedronGeometry(13,16),p=ball0.attributes.position;
  for(let i=0;i<p.count;i++){_v.fromBufferAttribute(p,i).normalize();const h=wv(_v.x,_v.y,_v.z),k=13+Math.max(0,Math.min(.55,(h-.35)*.5));p.setXYZ(i,_v.x*k,_v.y*k,_v.z*k)}
  const land=paint(ball0,c=>{const h=wv(c.x,c.y,c.z),a=Math.abs(c.y)+h*.04;return a>.9?0xffffff:h>1.25?0xa98a5c:h>.85?0x3fa04e:h>.42?0x66c35a:h>.33?0xf2dc9a:h>.1?0x46b4ee:0x2a86dc});
  const q=[];for(let i=0;i<26;i++){const y=1-2*(i+.5)/26,a=i*2.399+.6,r=Math.sqrt(1-y*y);if(Math.abs(y)>.86)continue;const n=3+i%3;for(let j=0;j<n;j++){const b=a+(j-n/2)*.13,x=Math.sin(b)*r*14.1,z=Math.cos(b)*r*14.1,s=(1.25-Math.abs(j-n/2+.5)*.32);q.push([new T.IcosahedronGeometry(s,1),0xffffff,x,y*14.1+Math.sin(j*2+i)*.35,z])}}
  earthG={land,cloud:paint(geo(q,false),()=>0xffffff)}}
 const m=new T.MeshBasicMaterial({vertexColors:true,fog:false}),g=new T.Group,halo=new T.Mesh(new T.SphereGeometry(15.2,40,24),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.BackSide,vertexShader:'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n;varying vec3 v;void main(){float k=clamp(dot(n,v),0.,1.);gl_FragColor=vec4(.45,.8,1.,pow(k,1.6)*1.5);}'}));
 g.add(halo,new T.Mesh(earthG.land.clone(),m),new T.Mesh(earthG.cloud.clone(),m));return g}
