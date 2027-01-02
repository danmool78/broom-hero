/* ───────── 3D 도구: 여러 도형을 한 덩어리로 합친다 ───────── */
const mat=ink(new T.MeshLambertMaterial({vertexColors:true})),glowMat=noInk(new T.MeshBasicMaterial({vertexColors:true})),white=noInk(new T.MeshBasicMaterial({color:0xffffff})),red=noInk(new T.MeshBasicMaterial({color:0xff6a6a}));
const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,s=8)=>new T.CylinderGeometry(a,b,h,s),cone=(r,h,s=8)=>new T.ConeGeometry(r,h,s),ball=(r,s=12)=>new T.SphereGeometry(r,s,Math.ceil(s*.7)),rock=r=>new T.IcosahedronGeometry(r,0),ring=(r,t,s=16)=>new T.TorusGeometry(r,t,6,s);
// 금속 색: 이 색으로 칠한 조각은 윤기가 난다 (ol 값 .3)
const METAL=new Set;
function plate(pts,d){const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:1});g.translate(0,0,-d/2);return g}
const _m=new T.Matrix4,_q=new T.Quaternion,_e=new T.Euler,_v=new T.Vector3,_s=new T.Vector3,_c=new T.Color,_n=new T.Matrix3;
// 숨겨 둔 아주 작은 조각과 풀잎(세모 뿔)에는 테두리를 두지 않는다
const lined=g=>{if(!g.boundingSphere)g.computeBoundingSphere();return g.boundingSphere.radius>.02&&!(g.type=='ConeGeometry'&&g.parameters.radialSegments<4)};
// line: 테두리 껍질을 함께 만들지
function geo(parts,line=true){let n=0;const gs=parts.map(([g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx])=>{if(line&&!g.attributes.ol&&lined(g)){g=g.clone();g.setAttribute('sw',new T.BufferAttribute(swell(g),3))}const k=g.index?g.toNonIndexed():g.clone();k.applyMatrix4(_m.compose(_v.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(sx,sy,sz)));const w=k.attributes.sw;if(w){_n.getNormalMatrix(_m);for(let i=0;i<w.count;i++){_v.fromBufferAttribute(w,i).applyNormalMatrix(_n);w.setXYZ(i,_v.x,_v.y,_v.z)}}n+=k.attributes.position.count*(w?2:1);return[k,c]});
 const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),O=new Float32Array(n);let o=0;
 for(const[k,c]of gs){P.set(k.attributes.position.array,o);N.set(k.attributes.normal.array,o);if(c==null)C.set(k.attributes.color.array,o);else{_c.set(c);for(let i=0;i<k.attributes.position.count;i++)_c.toArray(C,o+i*3)}const m=k.attributes.position.count*3;if(k.attributes.ol)O.set(k.attributes.ol.array,o/3);else if(METAL.has(c))O.fill(.3,o/3,(o+m)/3);o+=m;
  // 껍질: 같은 점을 반대 순서로 한 번 더 넣는다
  const w=k.attributes.sw;if(w){const a=k.attributes.position.array;for(let i=0;i<m;i+=9)for(let v=0;v<3;v++)for(let j=0;j<3;j++){const s=i+(2-v)*3+j,d=o+i+v*3+j;P[d]=a[s];N[d]=w.array[s];C[d]=C[o-m+s]}O.fill(1,o/3,(o+m)/3);o+=m}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(C,3));g.setAttribute('ol',new T.BufferAttribute(O,1));return g}
function mesh(g,m=mat,cast=true){const o=new T.Mesh(Array.isArray(g)?geo(g,m!==glowMat):g,m);o.customDepthMaterial=shadeMat;o.castShadow=cast&&m===mat;o.receiveShadow=m===mat;return o}
/* ── 하늘: 지평선은 안개 색, 위로 갈수록 짙어진다. 낮에는 구름이 뜬다 ── */
function heaven(back,sky,cloud){const g=new T.SphereGeometry(135,24,14),p=g.attributes.position,C=new Float32Array(p.count*3),a=new T.Color(sky),h={};a.getHSL(h);const b=new T.Color().setHSL(h.h,Math.min(1,h.s*1.1),h.l*(cloud?.62:.45)),w=new T.Color(0xffffff);
 for(let i=0;i<p.count;i++){const y=clamp(p.getY(i)/135,0,1);_c.copy(a).lerp(b,Math.min(1,y*1.7)).toArray(C,i*3)}g.setAttribute('color',new T.BufferAttribute(C,3));
 const d=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false}));d.renderOrder=-9;back.add(d);
 if(cloud){const q=[];for(let i=0;i<11;i++){const t=i*PI/5.5+(i%3)*.2,R0=112,y=26+i*7%19,s=1+i*5%4*.22;for(let k=-2;k<3;k++)q.push([ball(1,9),_c.copy(w).lerp(a,.12+.1*(k&1)).getHex(),Math.sin(t)*R0+Math.cos(t)*k*6.5*s,y+(k&1),Math.cos(t)*R0-Math.sin(t)*k*6.5*s,0,t,0,(7-Math.abs(k)*1.4)*s,(4.6-Math.abs(k)*1.2)*s,3])}
  const m=mesh(geo(q,false),new T.MeshBasicMaterial({vertexColors:true,fog:false}),false);m.renderOrder=-8;back.add(m)}
 back.children.forEach(m=>m.frustumCulled=false)}
