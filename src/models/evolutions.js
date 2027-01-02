/* 주제마다 세 조각을 만든다. blade: 위로 길이 1인 날, head: 반지름 1인 문장(양쪽에서 보인다), orn: 위로 길이 1인 가는 장식.
   동물이나 괴물을 그대로 붙이지 않고, 날의 선과 테의 모양으로만 주제를 드러낸다 */
const evoKit={};
const evoParts=o=>kitOf(evoOf(o),o);
function kitOf(e,key){return evoKit[key]??=(()=>{const{id,m,k,g}=e,mk=f=>{const p=[],G=[];f(p,G);return[geo(p),G.length?geo(G):null]},S=Math.sin;shiny(m,k,g);
 // 날의 좌우 윤곽 [왼쪽, 오른쪽, 높이]
 const cur=(w,c,n=10,len=1.05)=>[...Array(n+1)].map((_,i)=>{const u=i/n,a=c(u),b=i==n?0:Math.max(.004,w(u));return[a-b,a+b,u*len]}),sym=e=>e.map(([w,y])=>[-w,w,y]);
 const B={dragon:[[-.1,.09,0],[-.09,.1,.14],[-.08,.12,.34],[-.05,.15,.5],[-.09,.16,.53],[-.03,.17,.62],[.02,.19,.78],[.08,.2,.92],[.21,.21,1.08]],
  phoenix:cur(u=>.05+.1*S(PI*Math.min(1,u*.86+.1)),u=>.05*S(u*PI*1.7)),
  ice:sym([[.09,0],[.14,.16],[.1,.3],[.105,.72],[0,1.08]]),
  sea:cur(u=>.1*(1-u**4),u=>.045*S(u*PI*3)),
  mech:sym([[.12,0],[.12,.5],[.09,.55],[.09,.8],[0,1.04]]),
  flower:sym([[.05,0],[.1,.12],[.14,.32],[.135,.5],[.09,.75],[0,1.06]]),
  skull:[[-.11,.09,0],[-.07,.07,.13],[-.1,.09,.26],[-.1,.07,.55],[-.11,.03,.8],[-.13,-.13,1.08]],
  star:sym([[.055,0],[.06,.1],[.12,.17],[.06,.25],[.075,.6],[0,1.14]]),
  bolt:[[-.09,.1,0],[-.06,.13,.34],[-.13,.07,.4],[-.1,.09,.68],[-.05,.13,.72],[.03,.03,1.08]],
  tiger:cur(u=>.115*(1-u**1.8),u=>.2*u*u-.02),
  angel:sym([[.06,0],[.13,.2],[.095,.24],[.12,.48],[.085,.52],[.09,.74],[0,1.08]]),
  lava:[[-.12,.12,0],[-.16,.14,.24],[-.12,.15,.4],[-.14,.11,.62],[-.1,.12,.82],[.02,.02,1.04]]}[id];
 // 가는 장식: 가드, 어깨, 투구 깃에 쓴다
 const one=(w,c,t=.05,len=1)=>bend(w,c,8,t,len),horn=u=>.085*(1-u)+.004,leaf=u=>.1*S(PI*(u*.94+.05)),
  O={dragon:[[one(horn,u=>.24*u*u),k]],phoenix:[[one(leaf,u=>.16*u*u),m],[one(leaf,u=>.1*u*u,.04,.66),k,.07,0,.02,0,0,-.4]],ice:[[even([[.06,0],[.085,.2],[0,1]],.06),k],[even([[.05,0],[.06,.14],[0,.55]],.05),m,.07,0,.01,0,0,-.45]],
   sea:[[one(u=>.085*(1-u*.9),u=>.2*S(u*PI*.9)*u),k]],mech:[[even([[.085,0],[.085,.62],[.045,.72],[.045,1]],.06),m],[box(.05,.34,.15),k,0,.3]],flower:[[one(leaf,u=>.12*u*u),m],[cyl(.012,.016,.7,5),k,.02,.34,.05,0,0,-.05]],
   skull:[[one(u=>.06*(1-u)+.004,u=>-.1*S(u*PI)),k]],star:[[even([[.03,0],[.07,.3],[.025,.45],[0,1]],.05),k]],bolt:[[edgeG([[-.07,.07,0],[-.02,.12,.4],[-.1,.04,.44],[.02,.02,1]],.05),k]],tiger:[[one(u=>.08*(1-u**1.6)+.003,u=>.22*u*u),k]],
   angel:[[one(leaf,u=>.1*u*u),m],[one(leaf,u=>.1*u*u,.045,.78),m,.06,0,.02,0,0,-.34],[one(leaf,u=>.1*u*u,.04,.52),k,.1,0,.04,0,0,-.7]],lava:[[edgeG([[-.08,.08,0],[-.1,.06,.3],[-.03,.1,.6],[.06,.06,1]],.06),k]]}[id];
 const nS={dragon:18,phoenix:24,ice:6,sea:24,mech:8,flower:20,skull:5,star:20,bolt:4,tiger:18,angel:28,lava:7}[id];
 return{...e,blade:mk((p,G)=>{p.push([edgeG(B,.05),m]);G.push([vein(B,.011,.058,.06,.8),g]);p.push([edgeG(B.slice(0,3).map(([a,b,y])=>[a*.62,b*.62,y*.8]).concat([[0,0,.3]]),.066),k])}),
  head:mk(p=>{medal(p,0,0,0,1,g,{k,n:nS});p.push([new T.TorusGeometry(.56,.05,5,nS),m,0,0,.26],[new T.TorusGeometry(.56,.05,5,nS),m,0,0,-.26]);
   if(id=='flower'||id=='star'){const n=id=='star'?5:6;for(let i=0;i<n;i++){const a=i*PI*2/n;p.push(id=='star'?[even([[.22,0],[0,.62]],.14),k,S(a)*.88,Math.cos(a)*.88,0,0,0,-a]:[even([[.1,0],[.3,.26],[.2,.5],[0,.6]],.1),m,S(a)*.86,Math.cos(a)*.86,0,0,0,-a])}}
   else if(id=='angel'||id=='phoenix')[-1,1].forEach(s=>{for(let i=0;i<3;i++)p.push([bend(u=>.12*S(PI*(u*.94+.05)),u=>.16*u*u,7,.08,1.15-i*.25),i%2?k:m,s*.82,.1-i*.22,0,0,s<0?PI:0,-(.75+i*.35)])});
   else if(id=='dragon'||id=='tiger')[-1,1].forEach(s=>p.push([bend(u=>.13*(1-u)+.01,u=>-.3*u*u,7,.1,.95),k,s*.6,.62,0,0,s<0?PI:0,-.5]))}),
  orn:mk(p=>p.push(...O))}})()}
// 모양은 forms.js 가 만든다
function evo(id,o){id=MAIN(id);return shopGeo[id+'^'+o]??=(()=>{const t=Math.floor((o-1)/12),n=o-1+t*3;return skel(id,evoParts(o),formOf(id,n),id=='gun'?4+(n+t)%8:n+t,0)})()}

const two=(a,b)=>{const o=new T.Group;o.add(mesh(a));if(b)o.add(mesh(b,glowMat));return o};
// 손에 드는 모양
const partsOf=(id,l,pw)=>{const d=dsOf(id,l);if(d)return dsGeo(id,d,l);const o=l==MAX?ovW(id):0;return o?evo(id,o):shopParts(id,l,pw)};
function held(){const id=S.eq,O=ovW(id);if(id=='broom')return[broomObj(S.lv)];const[a,b,c,d]=partsOf(id,E.lv),w=mix(two(a,b),id,E.lv,pOf(id),O);if(id=='glass'){w.face=1;w.scale.setScalar(.42);w.position.set(0,1.42,.4);return[w]}if(['bow','gun'].includes(MAIN(id)))w.rotation.y=-PI/2;const h=new T.Group;h.add(w);return[h,c&&two(c,d)]}
// 진열하는 모양
function shown(id,l,pw=pOf(id)){if(id.startsWith('pet:'))return petMesh(id.slice(4),l);if(id.startsWith('armor')){const a=id.slice(6)||'base',f=figure(ovRig(a,l));f.aL.rotation.z=-.25;f.aR.rotation.z=.25;return f.g}const O=l==MAX?ovW(id):0;if(id=='broom')return broomObj(l,pw);const[a,b,c,d]=partsOf(id,l,pw),o=mix(two(a,b),id,l,pw,O);if(c){const e=two(c,d);if(MAIN(id)=='dagger'){o.children.forEach(m=>{m.rotation.z=-.5;m.position.x=.12});e.rotation.z=.5;e.position.set(-.12,0,.1)}else if(MAIN(id)=='fist'){o.position.x=.34;e.position.x=-.34}else{e.position.set(0,.45,.12);e.scale.setScalar(.85)}const g=new T.Group;g.add(o,e);return g}const g=new T.Group;g.add(o);return g}

