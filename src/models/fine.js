/* ───────── 고급스러운 마감: 금속, 날, 보석, 장식 ─────────
   원칙: 한 물건에 색은 셋까지(몸, 금속 테, 보석 하나). 가시와 떠다니는 조각은 쓰지 않는다. 빛은 가는 선으로만 넣는다. */
const shiny=(...c)=>c.forEach(x=>x!=null&&METAL.add(x)),GOLDF=0xe3b552,SILV=0xdfe6ee,GOLDL=0xf4dca0;
shiny(STEEL,IRON,GOLDC,GOLDF,SILV,GOLDL);
/* 가운데가 솟은 날. s: [왼쪽 x, 오른쪽 x, y] 를 아래에서 위로, t: 솟은 두께 */
function edgeG(s,t=.055,r=.5){const q=[],W=Math.max(...s.map(a=>a[1]-a[0]))||1,P0=s.map(([a,b,y])=>[[a,y,0],[lerp(a,b,r),y,t*Math.sqrt(Math.min(1,(b-a)/W*1.15))],[b,y,0]]),F=(a,b,c)=>q.push(...a,...b,...c),N=([x,y,z])=>[x,y,-z];
 const four=(a,b,c,d)=>{F(a,b,c);F(a,c,d);F(N(a),N(c),N(b));F(N(a),N(d),N(c))};
 for(let i=0;i<P0.length-1;i++){const[a,b,c]=P0[i],[d,e,f]=P0[i+1];four(a,b,e,d);four(b,c,f,e)}
 const[a,b,c]=P0[0];F(a,N(b),b);F(b,N(b),c);const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(q),3));g.computeVertexNormals();return g}
// 좌우가 같은 날 [너비, 높이], 휘어진 날(너비 함수, 휨 함수)
const even=(e,t)=>edgeG(e.map(([w,y])=>[-w,w,y]),t),bend=(w,c,n=9,t=.05,len=1)=>edgeG([...Array(n+1)].map((_,i)=>{const u=i/n,a=c(u),b=Math.max(0,w(u));return[a-b,a+b,u*len]}),t);
// 날을 따라 흐르는 가는 빛줄기
const vein=(s,w=.016,t=.07,a=.08,b=.82)=>{const H=s.at(-1)[2];return edgeG(s.filter(q=>q[2]>=H*a&&q[2]<=H*b).map(([l,r,y])=>{const c=(l+r)/2;return[c-w,c+w,y]}).concat([[(s.at(-1)[0]+s.at(-1)[1])/2,(s.at(-1)[0]+s.at(-1)[1])/2,H*b+.05]]),t)};
// 도끼날: 부드러운 초승달. R0 너비, H 반 높이, d 두께, s 방향, k 안쪽으로 줄이기
function crescent(R0,H,d,s=1,drop=1,k=0){const a=[],q=(p0,p1,p2,n=6)=>{for(let i=0;i<n;i++){const u=i/n;a.push([(1-u)**2*p0[0]+2*u*(1-u)*p1[0]+u*u*p2[0],(1-u)**2*p0[1]+2*u*(1-u)*p1[1]+u*u*p2[1]])}},e=k*.5;
 const B=[0,-.13+e],C=[R0*.66-k,-H*drop+k],D=[R0*.66-k,H-k],A=[0,.13-e];q(B,[R0*.42,-.12+e],C);for(let i=0;i<=8;i++){const t=-1+i/4;a.push([(R0-k)*(.66+.34*Math.cos(t*PI/2)),t<0?t*(H*drop-k):t*(H-k)])}q(D,[R0*.42,.12-e],A);a.push(A);
 const o=a.filter((p,i)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.004).map(([x,y])=>[x*s,y]);return plate(s<0?o.reverse():o,d)}
// 보석: 깎은 면이 보이게 납작한 결정
const gemG=(()=>{const g=new T.CylinderGeometry(.62,1,.5,8,1),p=[],h=g.toNonIndexed();h.rotateX(PI/2);h.translate(0,0,.25);h.computeVertexNormals();return h})();
// 문장: 얇은 테 안에 보석 하나. 양쪽에서 보인다. n 테의 각, d 테 장식 수
function medal(p,x,y,z,r,c,{n=18,k=GOLDF,pts=0,rx=0,ry=0,rz=0,two=1}={}){shiny(c,k);const e=new T.Euler(rx,ry,rz),v=new T.Vector3,at=(a,b,q=0)=>{v.set(a,b,q).applyEuler(e);return[x+v.x,y+v.y,z+v.z]};
 p.push([new T.TorusGeometry(r*.84,r*.17,6,n),k,...at(0,0),rx,ry,rz],[gemG,c,...at(0,0),rx,ry,rz,r*.72,r*.72,r*.95]);if(two)p.push([gemG,c,...at(0,0),rx,ry+PI,rz,r*.72,r*.72,r*.95]);
 for(let i=0;i<pts;i++){const a=i*PI*2/pts;p.push([even([[r*.16,0],[r*.13,r*.25],[0,r*.62]],r*.1),k,...at(Math.sin(a)*r*.9,Math.cos(a)*r*.9),rx,ry,rz-a])}}
// 손잡이: 가죽 위에 금속 줄. 위아래에 마감 고리
function gripF(p,h,k,y0=-.24,y1=.2,a=.048){p.push([cyl(a*.94,a*1.04,y1-y0,10),h,0,(y0+y1)/2]);const n=Math.max(2,Math.round((y1-y0)/.11));for(let i=0;i<n;i++)p.push([ring(a*1.05,.009,10),k,0,y0+(i+.5)*(y1-y0)/n,0,PI/2+.3]);p.push([cyl(a*1.3,a*1.3,.035,12),k,0,y1],[cyl(a*1.3,a*1.3,.035,12),k,0,y0])}
// 긴 자루: 어두운 나무에 금속 테 셋과 물미
function poleF(p,h,k,y0,y1,a=.045,bands=2){p.push([cyl(a*.92,a,y1-y0,10),h,0,(y0+y1)/2],[cyl(a*1.25,a*1.25,.16,10),k,0,y1-.06],[cyl(a*1.25,a*.9,.16,10),k,0,y0],[cone(a*.9,.14,8),k,0,y0-.14,0,PI]);for(let i=0;i<bands;i++)p.push([cyl(a*1.16,a*1.16,.04,10),k,0,lerp(y0+.3,y1-.35,bands>1?i/(bands-1):.5)])}
