/* ───────── 우주 여행 ─────────
   달 → 지구: 달나라에서 시작한 곳부터 SKYD 만큼 가면 빛나는 선이 있고, 그 너머에서 점프한다
   지구 → 달: 지구에 서 있는 로켓 옆에서 점프한다
   묠니르: 공중에서 한 번 더 점프하면 아스가르드로, 거기서 또 하면 다른 행성으로 차례차례 간다. 진짜 동네와 땅따먹기에서도 된다
   악당과 병사, 잡은 수, 체력은 그대로 따라온다. 같이 싸울 때는 방장이 정하고 모두 함께 간다 */
const SKYD=100,FLY=2.5,DROP=1.5,RK0=[6,-3],RKR=3.4;
MAPS.moon.to='달로';MAPS.moon.grav=10;
Object.defineProperty(MAPS,'earth',{value:{n:'지구',to:'지구로',th:THEMES[0],make:()=>field(1)}}); // 맵 고르기에는 안 나온다
const PLS=['asgard','mars','saturn','neptune','venus','earth'],canLand=id=>id=='moon'||PLS.includes(id);
// 상금과 임무에서는 처음에 고른 맵에서 이긴 것으로 친다
const warMap=()=>B.home||B.map;
const moonWay=()=>Math.hypot(P.x,P.z-5),canTrip=()=>B.mode!='duel'&&!B.end&&!B.trip&&!B.lms;
const hasMjol=()=>S.eq.split('+').includes('mjol'),canMjol=()=>hasMjol()&&canTrip()&&B.t>(B.tc||0);
const rkWay=()=>B.rk&&!B.rk.away?Math.max(0,Math.hypot(P.x-B.rk.x,P.z-B.rk.z)-RKR):1e9;
const nextStar=()=>{const i=PLS.indexOf(B.map);return PLS[(i+1)%PLS.length]};
$('mini').insertAdjacentHTML('afterend','<b id="far" hidden></b>');
// 새 전쟁이 시작될 때마다
function spaceReset(){NET.ask=0;NET.asks={};$('hud').classList.remove('fly');$('white').style.opacity=0;B.home=Object.keys(MAPS).includes(B.map)||B.map=='real'?B.map:B.map=='earth'?'moon':'field';if(B.mode!='duel')spaceSet()}
// 달의 빛나는 선, 지구의 로켓
function spaceSet(){B.near=0;if(B.map=='earth'){B.rk={m:rocketMesh(),x:RK0[0],z:RK0[1]};B.rk.m.position.set(B.rk.x,0,B.rk.z);B.sc.add(B.rk.m)}if(B.map!='moon')return;
 const q=[[new T.RingGeometry(SKYD,SKYD+.7,180).rotateX(-PI/2),0x8affff,0,.07,0],[new T.RingGeometry(SKYD+1.3,SKYD+1.6,180).rotateX(-PI/2),0x3fa8ff,0,.07,0]];
 for(let i=0;i<72;i++){const a=i*PI/36,x=Math.sin(a)*(SKYD+.4),z=Math.cos(a)*(SKYD+.4);q.push([cyl(.16,.24,1.5,8),0xe6eaf4,x,.75,z],[ball(.34,10),i%2?0x8affff:0xffe98a,x,1.75,z]);
  for(let j=0;j<2;j++)q.push([plate([[0,1],[.9,0],[.9,-.5],[0,.5],[-.9,-.5],[-.9,0]],.05),0x8affff,Math.sin(a+PI/72)*(SKYD+3+j*1.6),.1,Math.cos(a+PI/72)*(SKYD+3+j*1.6),PI/2,0,-a-PI/72])}
 B.gate=mesh(geo(q,false),glowMat,false);B.gate.position.z=5;B.sc.add(B.gate)}
let rocketG=null,flameG=null;
function rocketMesh(){rocketG??=geo([[cyl(1.9,2.1,.3,16),0x6a6c80,0,.15,0],[cyl(1.05,1.3,5,16),0xffffff,0,3.9,0],[cone(1.05,2.1,16),0xe0403a,0,7.45,0],[cyl(1.32,.95,.8,14),IRON,0,1.1,0],[cyl(1.14,1.18,.45,16),0xe0403a,0,5.1,0],[cyl(1.24,1.28,.3,16),0xffc62e,0,2.4,0],[ring(.5,.1,18),GOLDC,0,4.2,1.1],[ball(.45,12),0x8ae0ff,0,4.2,1.02,0,0,0,1,1,.4],[ball(.14,8),0xffe14a,0,8.55,0],...[0,1,2,3].map(i=>[plate([[0,0],[1.35,-1.5],[1.35,-2.5],[0,-1.7]],.16),0xe0403a,Math.cos(i*PI/2+.78)*1.05,2.9,-Math.sin(i*PI/2+.78)*1.05,0,i*PI/2+.78])]);
 flameG??=geo([[cone(.8,2.8,10),0xff7a1a,0,-1,0,PI],[cone(.5,1.9,10),0xffd24a,0,-.6,0,PI],[cone(.25,1.1,8),0xffffff,0,-.3,0,PI]],false);const g=new T.Group,m=mesh(rocketG),f=mesh(flameG,glowMat,false);m.castShadow=true;f.visible=false;f.position.y=.7;g.add(m,f);g.fl=f;return g}
// 달에 내려 준 로켓은 다시 날아간다. 서 있는 로켓은 가끔 김을 뿜는다
function spaceTick(dt){const r=B.rk;if(!r)return;if(r.away){r.away+=dt;const k=Math.max(0,r.away-1);r.m.fl.visible=true;r.m.fl.scale.y=.8+Math.random()*.5;r.m.position.y=k*k*9;if(k<1.5)B.bits.add(r.x+rnd(.8,-.8),.3+r.m.position.y,r.z+rnd(.8,-.8),rnd(3,-3),rnd(1),rnd(3,-3),0xffffff,.6,1.5,0);if(k>2.4){B.sc.remove(r.m);B.rk=null}}else if(Math.random()<dt*5)B.bits.add(r.x+rnd(1.6,-1.6),.3,r.z+rnd(1.6,-1.6),rnd(.6,-.6),1.3,rnd(.6,-.6),0xffffff,.8,1.2,0)}
function spaceHud(){const mj=canMjol(),moon=B.map=='moon'&&canTrip(),d=moon?Math.ceil(Math.max(0,SKYD-moonWay())):B.rk&&!B.rk.away&&canTrip()?Math.ceil(rkWay()):-1,up=mj&&P.y>.2&&!P.slam,go=up?'우주로!':d==0&&P.y<=0?(moon?'지구로!':'달로!'):'점프',
  t=d==0?(moon?'점프! 지구로!':'점프! 달로!'):mj&&(d<0||d>=SKYD)?'점프 두 번! '+MAPS[nextStar()].n:d>0?(moon?'지구까지 ':'로켓까지 ')+d+'m':'',key=go+t;if(key!=B.hkey){B.hkey=key;const e=$('far'),b=$('bJ');e.hidden=!t;e.textContent=t;e.classList.toggle('on',!d||t.includes('두 번'));b.classList.toggle('sky',go!='점프');b.children[1].textContent=go}
 if(moon&&d>0&&d<=50&&B.near<1){B.near=1;say('지구까지 50m!',1.4)}if(!d&&B.near<2){B.near=2;say(moon?'점프하면 지구로!':'점프하면 달로!',2.4);sfx.up()}if(mj&&!B.mjt&&B.t>5){B.mjt=1;say('점프 두 번! '+MAPS[nextStar()].to+'!',2.6)}}
// 점프를 눌렀을 때. 날아가기 시작하면 참. 손님은 방장에게 부탁한다: 1 지구로, 2 다른 행성으로, 3 달로
const askTrip=k=>{if(NET.role=='guest'){NET.an=(NET.an||0)+1;NET.ask=NET.an*10+k;return false}return tripFor(k)};
function tripFor(k,who){if(!canTrip())return false;const to=k==1?B.map=='moon'&&'earth':k==3?B.map=='earth'&&'moon':k==2&&B.t>(B.tc||0)&&nextStar();if(!to)return false;tripGo(to,who);return true}
const skyJump=()=>canTrip()&&(B.map=='moon'&&moonWay()>=SKYD?askTrip(1):rkWay()<=0&&askTrip(3)),starJump=()=>canMjol()&&askTrip(2);
// 친구의 부탁은 한 번씩만 들어준다
function heardAsk(p,e){if(!Number.isInteger(e)||NET.asks[p.peer]===e)return;NET.asks[p.peer]=e;tripFor(e%10,nameOf(p))}
function tripGo(to,who=''){skillsOff();endOff();clearIn();for(const s of[...B.shots,...B.mine,...B.balls])B.sc.remove(s.m);B.shots=[];B.mine=[];B.balls=[];for(const r of B.rings){r.fn=null;r.t=0}if(B.gift)B.gift.t=0;if(B.rk?.away){B.sc.remove(B.rk.m);B.rk=null}
 if(P.dead){P.dead=undefined;P.hp=P.max*.6}Object.assign(P,{atk:-1,roll:0,spin:0,vy:0,slam:0,air:0,top:0,kx:0,kz:0,inv:9});P.f.g.rotation.x=P.f.s.rotation.x=0;P.f.b.rotation.set(0,0,0);B.freeze=0;B.stop=0;
 const rk=B.map=='earth'&&to=='moon'&&!!B.rk,mj=!rk&&hasMjol();if(rk){P.x=B.rk.x;P.z=B.rk.z;P.y=0;warp(P);P.f.g.visible=false}
 // 가려는 별과, 올라갈수록 까매지는 우주
 let e=B.back.earth;if(!e||to!='earth'){if(e)e.visible=false;e=makeGlobe(to);B.back.add(e)}const back=[...B.back.children],sh=new T.Mesh(new T.SphereGeometry(126,24,14),new T.MeshBasicMaterial({color:0x0a0d24,side:T.BackSide,transparent:true,opacity:0,fog:false,depthWrite:false})),st=starField(122);st.material.opacity=0;sh.renderOrder=-8;B.back.add(sh,st);
 B.trip={t:0,y:P.y,to,rk,mj,e,sh,st,low:back.filter(o=>o!=e&&o.renderOrder!=-9),sky:B.sc.fog.color.clone()};P.face=Math.atan2(-34,-92);$('hud').classList.add('fly');
 say((who?'다 같이 ':'')+MAPS[to].to+(who?'!':' 출발!'),1.8);B.bits.burst(P.x,.3,P.z,B.th.path,30,9,1.6);wave(5,mj?0xffe98a:0x8affff,.6);if(mj)for(const[x,z]of[[0,0],[2,1],[-2,1]])bolt(P.x+x,P.z+z);tone(180,2.2,'sawtooth',.07,1500);noise(2.2,500,.22,3200)}
// 바탕만 갈아 끼우고, 움직이는 것은 모두 옮긴다
function toMap(to){const old=B.sc,from=B.map;B.gone?.();if($('osm'))$('osm').hidden=true;const fix=new Set(B.fix);if(B.gate){old.remove(B.gate);B.gate.geometry.dispose();B.gate=null}if(B.rk&&!B.trip.rk){old.remove(B.rk.m);B.rk=null}if(B.folk){for(const f of B.folk)old.remove(f.f.g,f.c,f.m);B.folk=null}const mv=old.children.filter(o=>!fix.has(o));TILE=MAPS[to].tile||96;const F=MAPS[to].make?MAPS[to].make():town(B.n,to);
 for(const o of fix)o.traverse(m=>{if(m.isLight)m.dispose?.();m.geometry?.dispose()});Object.assign(B,{X:undefined,rooms:undefined,in:undefined,see:undefined,ate:undefined,gone:undefined,shut:undefined,place:undefined},F,{map:to,fix:[...F.sc.children]});for(const o of mv)B.sc.add(o);MINI.b=null;NET.ask=0;const keepRk=B.rk;spaceSet();if(keepRk)B.rk=keepRk;
 const i=NET.role?Math.max(0,mates(NET.pt).map(p=>p.peer).sort().indexOf(me())):0;P.x=[0,-3,3,-6][i%4];P.z=5;P.face=PI;warp(P);$('wn').textContent=B.n+'. '+MAPS[to].n;
 for(const u of B.units){if(u==P)continue;if(u.rem){u.x=u.tx=0;u.z=u.tz=5}else for(let j=0;j<14;j++){const a=rnd(PI*2),d=u.team?rnd(21,14):rnd(7,3.5);u.x=Math.sin(a)*d;u.z=5+Math.cos(a)*d;if(clear(u.x,u.z))break}u.px=u.x;u.pz=u.z;u.tgt=null;u.way=null;u.atk=-1;u.kx=u.kz=0;warp(u);u.f.g.position.x=u.x;u.f.g.position.z=u.z}if(B.pet){const q=petSpot(P);B.pet.position.set(q.x,0,q.z)}}
function tripUp(dt){const q=B.trip,f=P.f;q.t+=dt;const a=q.t/FLY,b=(q.t-FLY)/DROP;if(a>=1&&!q.on){q.on=1;toMap(q.to);noise(1.5,2600,.25,300);say(MAPS[q.to].n+'!',1.3)}
 P.y=a<1?q.y+36*a*a:38*(q.rk?Math.max(0,1-b)**2:Math.max(0,1-b*b));$('white').style.opacity=a<1?clamp((a-.82)/.18,0,1):clamp(1-b*2.2,0,1);f.g.position.set(P.x,P.y,P.z);f.g.rotation.y=P.face;if(q.rk){f.g.visible=false;const m=B.rk.m;m.position.set(P.x,P.y,P.z);m.fl.visible=true;m.fl.scale.y=.9+Math.random()*.5;B.rk.x=P.x;B.rk.z=P.z}
 // 주먹(묠니르는 망치)을 뻗고 날아가고, 빙글빙글 돌며 떨어진다
 f.aR.rotation.x=-2.9;f.w.rotation.x=q.mj?3:.4;f.aL.rotation.x=a<1?.35:-2.6;f.lL.rotation.x=.25+Math.sin(q.t*16)*.15;f.lR.rotation.x=.25-Math.sin(q.t*16)*.15;f.s.rotation.x=a<1?.3*Math.min(1,a*3):PI*4*Math.min(1,b);
 if(q.mj&&a<.9&&(q.z=(q.z||0)-dt)<=0){q.z=.16;B.bits.burst(P.x+rnd(.4,-.4),P.y+2.6,P.z,0xbfe8ff,5,6,1)}
 for(let i=0;i<3;i++)B.bits.add(P.x+rnd(.5,-.5),P.y+(a<1||q.rk?rnd(.3,-.4):rnd(2.4,1)),P.z+rnd(.5,-.5),rnd(.6,-.6),a<1||q.rk?-4:5,rnd(.6,-.6),q.rk?[0xffffff,0xffc62e,0xff7a1a][i]:a<1?[q.mj?0x6fb8ff:0x8affff,0xffffff,0xffe98a][i]:[0xff7a1a,0xffc62e,0xffffff][i],.6,1.4,0);B.bits.up(dt);
 if(b<1)return;B.trip=null;B.tc=B.t+4;f.s.rotation.x=0;f.g.visible=true;f.g.position.y=P.y=P.vy=0;P.atk=-1;P.inv=2;P.jcd=.4;clearIn();$('hud').classList.remove('fly');$('white').style.opacity=0;B.shake=q.rk?.2:.6;sfx.boom();say(MAPS[q.to].n+' 도착!',2);if(q.rk){P.z+=2.6;warp(P);f.g.position.z=P.z;B.rk.away=.01}
 wave(9,0xffc62e,.7);slash(fullG,P.x,P.z,0,5,0xffffff,.2,.5,.95).grow=5;B.bits.burst(P.x,.3,P.z,B.th.path,44,10,1.9);if(q.mj)bolt(P.x,P.z);else B.bits.burst(P.x,.5,P.z,0xff8a2a,26,8,1.5)}
// 날아오르는 동안의 카메라: 등 뒤에서 커지는 별을 본다. 떨어질 때는 늘 보던 시점
function tripCam(dt){const q=B.trip,a=q.t/FLY;if(a>=1){battleCam1(dt,!q.cut);q.cut=1;if(q.rk)P.f.g.visible=false;return}const v=S.cam;S.cam=0;battleCam1(0,true);S.cam=v;const k=a*a*(3-2*a),e=q.e,hx=Math.sin(P.face),hz=Math.cos(P.face),in1=Math.min(1,a*4);
 e.scale.setScalar(1+4.2*a*a*a);e.rotation.y=a*.5;e.position.set(-34,lerp(25,P.y+6,k),-92);const dark=clamp(a*2.2-.2,0,1);q.sh.material.opacity=q.st.material.opacity=dark;B.sc.fog.color.copy(q.sky).lerp(_c.set(0x0a0d24),dark);B.sc.background.copy(B.sc.fog.color);if(B.map!='moon')for(const o of q.low)o.position.y=(o.y0??=o.position.y)-90*a*a;
 _v.copy(cam.position);const d=(tall?8.5:7)*(q.rk?1.7:1),u=q.rk?4:0;cam.position.set(lerp(_v.x,P.x-hx*d,in1),lerp(_v.y,P.y+1.2+u,in1),lerp(_v.z,P.z-hz*d,in1));cam.lookAt(P.x+hx*30*in1,lerp(P.y+1,P.y+4.5+u,in1),P.z+hz*30*in1);if(q.rk)P.f.g.visible=false;roam()}
const battleCam1=battleCam;battleCam=(dt,snap)=>{if(B.trip&&!snap)tripCam(dt);else battleCam1(dt,snap)};
function starField(r,n=500){const s=[];for(let i=0;i<n;i++){const a=rnd(PI*2),y=rnd(1,-.15),k=Math.sqrt(Math.max(0,1-y*y));s.push(Math.sin(a)*k*r,y*r,Math.cos(a)*k*r)}const v=new T.BufferGeometry;v.setAttribute('position',new T.Float32BufferAttribute(s,3));return new T.Points(v,new T.PointsMaterial({color:0xffffff,size:1.8,sizeAttenuation:false,fog:false,transparent:true}))}
/* 별 모양: 작은 세모로 나눈 공에 바다와 땅, 줄무늬, 구덩이를 칠하고 구름이나 고리, 은은한 빛을 두른다 */
const globeG={},GLOW={earth:[.45,.8,1],mars:[1,.6,.4],saturn:[1,.85,.5],neptune:[.4,.6,1],venus:[1,.7,.3],asgard:[1,.85,.45]};
function makeGlobe(id){const sun=new T.Vector3(.45,.55,.7).normalize(),wv=(x,y,z)=>Math.sin(x*2.1+1.3+Math.sin(y*2.7)*.8)*Math.cos(y*2.3-.4)+Math.sin(z*2.6+x*1.7+.7)*.8+Math.sin(x*5.3+y*4.1)*Math.cos(z*4.7+1)*.38,
  paint=(g,f)=>{g=g.index?g.toNonIndexed():g;const p=g.attributes.position,C=new Float32Array(p.count*3),c=new T.Vector3;for(let i=0;i<p.count;i+=3){c.set(0,0,0);for(let j=0;j<3;j++)c.add(_v.fromBufferAttribute(p,i+j));c.normalize();_c.set(f(c)).multiplyScalar(.62+.46*Math.max(0,c.dot(sun)));for(let j=0;j<3;j++)_c.toArray(C,(i+j)*3)}g.setAttribute('color',new T.BufferAttribute(C,3));return g},
  band=(c,a,n,w)=>a[Math.abs(Math.floor((c.y+Math.sin(c.x*5+c.z*3)*w+1.2)*n))%a.length],pit=c=>{let m=9;for(let i=0;i<22;i++){const y=1-2*(i+.5)/22,a=i*2.399,r=Math.sqrt(1-y*y);m=Math.min(m,Math.hypot(c.x-Math.sin(a)*r,c.y-y,c.z-Math.cos(a)*r)/(.13+i%4*.045))}return m},
  LOOK={earth:c=>{const h=wv(c.x,c.y,c.z),a=Math.abs(c.y)+h*.04;return a>.9?0xffffff:h>1.25?0xa98a5c:h>.85?0x3fa04e:h>.42?0x66c35a:h>.33?0xf2dc9a:h>.1?0x46b4ee:0x2a86dc},
   moon:c=>{const m=pit(c);return m<.72?0x8a8ca2:m<1?0xd8dae6:wv(c.x,c.y,c.z)>.6?0xa2a4b8:0xbcbece},
   mars:c=>{const h=wv(c.x,c.y,c.z),m=pit(c);return Math.abs(c.y)+h*.04>.9?0xfff2e6:m<.6?0x8e3d22:h>.9?0x9a4526:h>.4?0xb8552e:h>-.3?0xd4723e:0xe89258},
   saturn:c=>band(c,[0xf2dca8,0xe0bc7c,0xffeec4,0xcfa464,0xf0d296,0xd9b06e],9,.02),
   neptune:c=>{const q=Math.hypot(c.x+.2,(c.y+.25)*1.8,c.z-.95);return q<.3?0x1c3a9a:band(c,[0x3a78e8,0x4f92f4,0x2f62d4,0x6ab0ff,0x3a78e8],7,.05)},
   venus:c=>band(c,[0xf2b04a,0xe0903a,0xffd07a,0xd87a30,0xf6c060],8,.13)};
 const G=globeG[id]??=(()=>{if(id=='asgard')return[asgardIsle()];const g=new T.IcosahedronGeometry(13,16);if(id=='earth'){const p=g.attributes.position;for(let i=0;i<p.count;i++){_v.fromBufferAttribute(p,i).normalize();const k=13+Math.max(0,Math.min(.55,(wv(_v.x,_v.y,_v.z)-.35)*.5));p.setXYZ(i,_v.x*k,_v.y*k,_v.z*k)}}
  const out=[paint(g,LOOK[id])];if(id=='earth'){const q=[];for(let i=0;i<26;i++){const y=1-2*(i+.5)/26,a=i*2.399+.6,r=Math.sqrt(1-y*y);if(Math.abs(y)>.86)continue;const n=3+i%3;for(let j=0;j<n;j++){const b=a+(j-n/2)*.13;q.push([new T.IcosahedronGeometry(1.25-Math.abs(j-n/2+.5)*.32,1),0xffffff,Math.sin(b)*r*14.1,y*14.1+Math.sin(j*2+i)*.35,Math.cos(b)*r*14.1])}}out.push(paint(geo(q,false),()=>0xffffff))}
  if(id=='saturn')out.push(geo([0,1,2,3,4].map(i=>[new T.RingGeometry(16.4+i*2.1,18.2+i*2.1,80),[0xf2dca8,0xcfae78,0xffeec4,0xb8945e,0xe2c48a][i],0,0,0,-1.25,.22]),false));return out})(),g=new T.Group;
 G.forEach((v,i)=>g.add(new T.Mesh(v.clone(),id=='saturn'&&i?ringMat:farMat)));const w=GLOW[id];if(w)g.add(new T.Mesh(new T.SphereGeometry(15.2,40,24),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.BackSide,vertexShader:'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:`varying vec3 n;varying vec3 v;void main(){float k=clamp(dot(n,v),0.,1.);gl_FragColor=vec4(${w.map(x=>x.toFixed(2))},pow(k,1.6)*1.5);}`})));return g}
const ringMat=new THREE.MeshBasicMaterial({vertexColors:true,fog:false,side:THREE.DoubleSide});
