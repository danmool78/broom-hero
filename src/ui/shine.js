/* ───────── 무기 빛: 강화할수록 화려해진다 ─────────
   +1 가장자리 빛, +3 흐르는 무늬, +4 떠다니는 조각, +6 겹 자국, +9 세 겹 자국, 변신(+12)부터는 주제 모양 조각과 무늬.
   제작자가 꾸민 무기는 고른 빛, 몸 색, 무늬를 따른다.
   휘두르는 무기 끝에는 늘 띠 모양 자국이 남고, 강화할수록 길고 진해진다. 내 무기와 대장간 진열에만 쓴다 */
// 밝은 색은 밝은 땅에서도 보이게 진하게 바꾼다
const deep=c=>{const h={};new T.Color(c).getHSL(h);if(h.s<.25&&h.l>.6)return 0x5a9cf0;return h.l>.58?new T.Color().setHSL(h.h,Math.max(.85,h.s),.5).getHex():c};
const shineLv=()=>E.lv+E.ov,SHAPE={dragon:'fire',phoenix:'fire',lava:'fire',ice:'snow',sea:'bub',mech:'sq',flower:'leaf',skull:'fire',star:'star',bolt:'bolt',tiger:'claw',angel:'wing'},shineOf=()=>{const l=shineLv(),o=ovW(S.eq),e=o?evoOf(o):null,c=cw(S.eq,E.lv)?.c??0xffe98a,id=DSE?.id??S.eq,q=dsOf(id,DSE?Math.min(DSE.t,MAX):E.lv);if(q){const[,,t,m,,g]=[...q].map(x=>parseInt(x,36)),L=DSE?DSE.t:l,G=DCG[g][1];return{l:L,c:G,cd:deep(G),c2:DCM[m][1],k:SHAPE[EVO[t].id],pat:t%4,pw:Math.min(1,L/18)}}return{l,c,cd:deep(c),c2:e?e.m:0xffffff,k:e?SHAPE[e.id]:l>7?'star':'dot',pat:e?e.i%4:l%4,pw:Math.min(1,l/18)}};
/* 무기 겉에 한 겹 더 입히는 흐르는 빛 */
const FLOWV='attribute float ol;varying vec3 vP,vN,vE;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);vE=normalize(-m.xyz);gl_Position=projectionMatrix*m;if(ol>.5)gl_Position=vec4(0.,0.,-2.,1.);}',FLOWF=`varying vec3 vP,vN,vE;uniform float t,rim,pat,kind;uniform vec3 c;
 float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){float e=1.-abs(dot(normalize(vN),normalize(vE))),b;
 if(kind<.5)b=smoothstep(.82,1.,sin(vP.y*7.-t*3.4+n(vP.xz*6.)*2.));
 else if(kind<1.5)b=smoothstep(.8,1.,sin((vP.y+vP.x*1.4)*13.-t*3.));
 else if(kind<2.5){float q=n(vP.xy*9.+vec2(0.,-t*1.3));b=1.-smoothstep(.0,.07,abs(q-.5));}
 else{vec2 g=vP.xy*vec2(9.,7.)+vec2(0.,-t*.9);vec2 f=abs(fract(g)-.5);b=(1.-smoothstep(.14,.24,f.x+f.y))*step(.45,h(floor(g)));}
 float a=clamp(e*e*rim+b*pat,0.,1.);gl_FragColor=vec4(mix(c,vec3(1.),b*.35),a);}`;
function flowMat(s){const m=new T.ShaderMaterial({vertexShader:FLOWV,fragmentShader:FLOWF,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{t:{value:0},rim:{value:s.l?.25+s.pw*.75:0},pat:{value:s.l<3?0:.3+s.pw*.5},kind:{value:s.pat},c:{value:new T.Color(s.c)}}});return m}
function flowOn(root,s){if(!s.l)return null;const a=[],m=flowMat(s);root.traverse(o=>{if(o.isMesh&&o.material===mat)a.push(o)});for(const o of a){const k=new T.Mesh(o.geometry,m);k.renderOrder=2;o.add(k)}return m}
/* 모양이 있는 조각: 늘 카메라를 보는 작은 그림 */
const motePic={},moteTex=k=>motePic[k]??=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.translate(32,32);const P2=(...a)=>{g.beginPath();a.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.closePath();g.fill()};
 const r=g.createRadialGradient(0,0,2,0,0,31);r.addColorStop(0,'rgba(255,255,255,.55)');r.addColorStop(.5,'rgba(255,255,255,.14)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(-32,-32,64,64);g.fillStyle=g.strokeStyle='#fff';g.lineCap=g.lineJoin='round';
 if(k=='dot'){g.beginPath();g.arc(0,0,10,0,7);g.fill()}
 if(k=='star')P2(...[...Array(8)].map((_,i)=>{const R0=i%2?6:26;return[Math.sin(i*PI/4)*R0,-Math.cos(i*PI/4)*R0]}));
 if(k=='fire'){g.beginPath();g.moveTo(0,-28);g.bezierCurveTo(6,-12,19,-4,15,11);g.bezierCurveTo(12,26,-12,26,-15,11);g.bezierCurveTo(-17,0,-7,-4,-7,-13);g.bezierCurveTo(-1,-10,1,-18,0,-28);g.fill()}
 if(k=='snow'){g.lineWidth=5;for(let i=0;i<6;i++){g.rotate(PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-25);g.moveTo(-7,-20);g.lineTo(0,-13);g.lineTo(7,-20);g.stroke()}}
 if(k=='bub'){g.lineWidth=5;g.beginPath();g.arc(0,0,19,0,7);g.stroke();g.beginPath();g.arc(-7,-8,4.5,0,7);g.fill()}
 if(k=='sq'){g.lineWidth=5;g.strokeRect(-15,-15,30,30);g.fillRect(-6,-6,12,12)}
 if(k=='leaf'){g.beginPath();g.moveTo(0,-26);g.bezierCurveTo(22,-12,18,14,0,26);g.bezierCurveTo(-18,14,-22,-12,-6,-16);g.closePath();g.fill()}
 if(k=='bolt')P2([6,-28],[-15,4],[-2,4],[-8,28],[15,-6],[2,-6]);
 if(k=='claw')for(const x of[-12,0,12])P2([x-2,-24],[x+5,-2],[x-2,24],[x-4,0]);
 if(k=='wing'){g.beginPath();g.moveTo(-4,27);g.bezierCurveTo(-20,2,-8,-22,8,-28);g.bezierCurveTo(18,-8,12,12,-4,27);g.fill();g.globalCompositeOperation='destination-out';g.lineWidth=3;g.beginPath();g.moveTo(-4,26);g.quadraticCurveTo(0,0,7,-22);g.stroke()}
 // 모양 둘레에 어두운 테두리
 const o=document.createElement('canvas');o.width=o.height=64;const q=o.getContext('2d'),dk=document.createElement('canvas');dk.width=dk.height=64;const d=dk.getContext('2d');d.drawImage(c,0,0);const im=d.getImageData(0,0,64,64),D=im.data;for(let i=0;i<D.length;i+=4){D[i]=D[i+1]=D[i+2]=70;if(D[i+3]<150)D[i+3]=0}d.putImageData(im,0,0);for(let i=0;i<8;i++)q.drawImage(dk,Math.sin(i*PI/4)*3,Math.cos(i*PI/4)*3);q.drawImage(c,0,0);return new T.CanvasTexture(o)})();
class Motes{constructor(sc,n=90){this.n=n;this.a=Array.from({length:n},()=>({t:0}));this.i=0;const g=this.g=new T.BufferGeometry;for(const[k,s]of[['position',3],['col',4],['siz',2]])g.setAttribute(k,new T.BufferAttribute(new Float32Array(n*s),s).setUsage(T.DynamicDrawUsage));
  this.m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:moteTex('dot')},h:{value:600}},vertexShader:'attribute vec4 col;attribute vec2 siz;varying vec4 vC;varying float vR;uniform float h;void main(){vC=col;vR=siz.y;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(90.,siz.x*h*projectionMatrix[1][1]*.5/max(.2,-m.z));}',fragmentShader:'varying vec4 vC;varying float vR;uniform sampler2D map;void main(){vec2 p=gl_PointCoord-.5;float s=sin(vR),c=cos(vR);p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);if(max(abs(p.x),abs(p.y))>.5)discard;vec4 q=texture2D(map,vec2(p.x+.5,.5-p.y));gl_FragColor=vec4(mix(vC.rgb,vec3(1.),step(.9,q.r)*.25)*mix(.35,1.,smoothstep(.3,.95,q.r)),q.a*vC.a);}'}));this.m.frustumCulled=false;this.m.renderOrder=3;sc.add(this.m)}
 add(x,y,z,vx,vy,vz,c,t,s,gr=0,spin=0){const o=this.a[this.i=(this.i+1)%this.n];_c.set(c);Object.assign(o,{x,y,z,vx,vy,vz,r:_c.r,g:_c.g,b:_c.b,t,T:t,s,gr,a:spin?rnd(6):0,sp:spin})}
 up(dt){const{position:p,col:c,siz:s}=this.g.attributes;this.m.material.uniforms.h.value=R.domElement.height;this.a.forEach((o,i)=>{if(o.t>0){o.t-=dt;o.vy-=o.gr*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;o.a+=o.sp*dt;const k=Math.max(0,o.t/o.T);p.setXYZ(i,o.x,o.y,o.z);c.setXYZW(i,o.r,o.g,o.b,Math.min(1,k*2.2,(1-k)*7));s.setXY(i,o.s*(.55+.45*k),o.a)}else s.setXY(i,0,0)});p.needsUpdate=c.needsUpdate=s.needsUpdate=true}}
/* 무기 끝이 지나간 자리에 남는 띠 */
const TN=40;
class Trail{constructor(sc){const g=this.g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(TN*9),3).setUsage(T.DynamicDrawUsage));g.setAttribute('color',new T.BufferAttribute(new Float32Array(TN*12),4).setUsage(T.DynamicDrawUsage));const q=[];for(let i=0;i<TN-1;i++){const a=i*3;q.push(a,a+1,a+3,a+1,a+4,a+3,a+1,a+2,a+4,a+2,a+5,a+4)}g.setIndex(q);this.m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,depthWrite:false}));this.m.frustumCulled=false;this.m.renderOrder=1;this.p=[];sc.add(this.m)}
 // q: [안쪽 점, 바깥 점] 을 가운데(cx,cz) 둘레의 각도, 거리, 높이로 적는다. 사이는 부드럽게 나눠 채운다
 push(q,life){const l=this.p[0];if(l&&l.t>0){for(const k of[2,1]){const f=k/3,w=(a,b)=>{let d=a-b;d=Math.atan2(Math.sin(d),Math.cos(d));return b+d*(1-f)};this.p.unshift({a:[w(q.a[0],l.a[0]),lerp(q.a[1],l.a[1],f),lerp(q.a[2],l.a[2],f)],b:[w(q.b[0],l.b[0]),lerp(q.b[1],l.b[1],f),lerp(q.b[2],l.b[2],f)],t:life-.001*k,T:life})}this.p.sort((x,y)=>y.t-x.t)}this.p.unshift({...q,t:life,T:life});if(this.p.length>TN)this.p.length=TN}
 up(dt,cx,y0,cz,c,o){for(const q of this.p)q.t-=dt;this.p=this.p.filter(q=>q.t>0);this.m.visible=this.p.length>1;if(!this.m.visible)return;const{position:P2,color:C}=this.g.attributes;_c.set(c);for(let i=0;i<TN;i++){const q=this.p[Math.min(i,this.p.length-1)],k=q.t/q.T,e=(1-k)*.55,sp=v=>[cx+Math.sin(v[0])*v[1],y0+v[2],cz+Math.cos(v[0])*v[1]],A=sp(q.a),D=sp(q.b);for(let j=0;j<3;j++){const f=j==0?0:j==1?.72:1,g=lerp(e,1,f);P2.setXYZ(i*3+j,lerp(A[0],D[0],g),lerp(A[1],D[1],g),lerp(A[2],D[2],g));const w=j==2?.75:j==1?.15:0,al=(j==0?0:j==1?.62:1)*k*k*o;C.setXYZW(i*3+j,lerp(_c.r,1,w),lerp(_c.g,1,w),lerp(_c.b,1,w),al)}}P2.needsUpdate=C.needsUpdate=true}}
let SHN=null,SHF=null;
// 무기 모양에서 끝과 가운데를 찾는다
function tipOf(w){w.updateMatrixWorld(true);const b=new T.Box3,i=new T.Matrix4().copy(w.matrixWorld).invert(),q=new T.Box3;w.traverse(o=>{if(!o.isMesh)return;o.geometry.boundingBox||o.geometry.computeBoundingBox();b.union(q.copy(o.geometry.boundingBox).applyMatrix4(new T.Matrix4().multiplyMatrices(i,o.matrixWorld)))});const c=b.getCenter(new T.Vector3);return{tip:new T.Vector3(c.x,b.max.y,c.z),mid:new T.Vector3(c.x,lerp(Math.max(0,b.min.y),b.max.y,.38),c.z),lo:b.min.clone(),hi:b.max.clone()}}
function shineBattle(){const s=shineOf(),w=P.f.w,g=P.f.off=='glass'?P.f.gl:w;SHN={s,w:g,B,M:new Motes(B.sc),T:new Trail(B.sc),k:0,...tipOf(g)};SHN.mats=[flowOn(w,s),P.f.gl&&flowOn(P.f.gl,s),P.f.off&&P.f.off!='glass'&&flowOn(P.f.aL,{...s,l:0})].filter(Boolean)}
const _a=new T.Vector3,_b=new T.Vector3;
function shineUp(dt){const h=SHN;if(!h||h.B!==B||!P?.f)return;const s=h.s,live=!P.dead&&!B.end;if(!calm)for(const m of h.mats)m.uniforms.t.value=B.t;h.w.updateWorldMatrix(true,false);
 const sw=live&&h.w.visible&&(P.atk>=0&&P.atk<.34||P.spin>0)&&(!cw().shot||P.spin>0)&&P.f.off!='glass';
 if(sw){const pol=v=>{v.applyMatrix4(h.w.matrixWorld);const x=v.x-P.x,z=v.z-P.z;return[Math.atan2(x,z),Math.hypot(x,z),v.y]};h.T.push({a:pol(_a.copy(h.mid)),b:pol(_b.copy(h.tip))},.13+s.pw*.16)}
 h.T.up(dt,P.x,0,P.z,s.cd,.45+s.pw*.5);
 // 떠다니는 조각
 if(live&&!calm&&s.l>=4&&h.w.visible&&S.cam!=4){h.k+=dt*(2+s.pw*(sw?60:13));while(h.k>1){h.k--;_a.copy(h.mid).lerp(h.tip,rnd(1.05,-.2));_a.x+=rnd(.16,-.16);_a.z+=rnd(.16,-.16);_a.applyMatrix4(h.w.matrixWorld);const up=s.k=='snow'||s.k=='leaf'||s.k=='wing';h.M.add(_a.x,_a.y,_a.z,rnd(.5,-.5),up?rnd(.3,-.5):rnd(1.1,.3),rnd(.5,-.5),Math.random()<.3?s.c2:s.c,rnd(.9,.5),rnd(.2,.13)+s.pw*.12,0,s.k=='fire'||s.k=='bolt'?0:rnd(4,-4))}}h.M.up(dt)}
// 공격이 나가는 순간: 겹 자국과 주제 조각을 흩뿌린다
function shineHit(){const h=SHN;if(!h||h.B!==B||fair()&&0)return;const s=h.s,w=cw(),R0=w.rng+.2,sx=P.face;if(s.l>=6&&!w.shot){const t=(k,r,y,o)=>{const q=slash(w.arc<1?slashN:slashG,P.x,P.z,P.face,R0*r,k,1+P.y+y,.2+s.pw*.1,o);q.spin=w.arc<1?0:-P.side*3.4};t(s.l>11?deep(s.c2):0xffffff,.8,.22,.75);if(s.l>=9)t(s.cd,1.14,-.26,.7)}
 if(calm||s.l<4)return;const n=Math.round(3+s.pw*13);for(let i=0;i<n;i++){const a=w.shot?sx+rnd(.3,-.3):sx+rnd(1,-1)*Math.min(1.3,w.arc),d=w.shot?1:R0*rnd(1,.55),v=w.shot?rnd(6,2):rnd(3.4,1);h.M.add(P.x+Math.sin(a)*d,1+P.y+rnd(.4,-.4),P.z+Math.cos(a)*d,Math.sin(a)*v,rnd(2.2,.2),Math.cos(a)*v,i%3?s.c:s.c2,rnd(.7,.35),rnd(.34,.2)+s.pw*.16,s.k=='snow'||s.k=='wing'?1:3,rnd(7,-7))}}
// 대장간에 진열한 무기
function shineForge(){const s=FM=='w'?shineOf():null;if(SHF?.m)SHF.m.dispose();SHF=s&&{s,k:0,M:SHF?.M||new Motes(FG.sc,70),m:flowOn(FG.slot,s),b:new T.Box3};if(SHF){FG.slot.updateMatrixWorld(true);const q=FG.slot.children.at(-1);Object.assign(SHF,{w:q},tipOf(q));SHF.M.m.material.uniforms.map.value=moteTex(s.k)}}
{const s0=startWar;startWar=(...a)=>{s0(...a);shineBattle();SHN.M.m.material.uniforms.map.value=moteTex(SHN.s.k)};const c0=battleCam;battleCam=(dt,snap)=>{c0(dt,snap);if(dt)shineUp(dt)};
 const p0=putWeapon;let on;putWeapon=()=>{p0();const k=FG.on;if(k!==on||!SHF&&FM=='w'){on=k;shineForge()}};
 const f0=forgeUp;forgeUp=dt=>{f0(dt);const h=SHF;if(!h||FM!='w')return;if(h.m&&!calm)h.m.uniforms.t.value=FG.t;if(h.s.l>=2&&!calm&&!(busy>0)){h.k+=dt*(2+h.s.pw*16);h.w.updateWorldMatrix(true,false);while(h.k>1){h.k--;_a.set(rnd(h.hi.x,h.lo.x),rnd(h.hi.y,lerp(h.lo.y,h.hi.y,.35)),rnd(h.hi.z,h.lo.z)).applyMatrix4(h.w.matrixWorld);h.M.add(_a.x,_a.y,_a.z+.1,rnd(.3,-.3),rnd(.7,.15),rnd(.3,-.1),Math.random()<.3?h.s.c2:h.s.c,rnd(1.3,.7),rnd(.15,.08)+h.s.pw*.1,0,h.s.k=='fire'||h.s.k=='bolt'?0:rnd(3,-3))}}h.M.up(dt)}}
