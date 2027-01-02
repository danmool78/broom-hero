/* ── 진짜 동네 맵 (웹사이트용) ──
   위도와 경도를 받아 그 둘레의 길, 물, 숲, 건물 자료(OpenStreetMap, OpenFreeMap 이 나눠 줌)로 맵을 짓는다.
   자료에 건물이 없는 곳은 길을 따라 집과 가게를 채운다. 같은 곳은 누가 열어도 똑같이 나온다(씨앗이 자리로 정해진다).
   걸어가면 옆 동네를 이어 짓고, 멀어진 곳은 버린다.
   내 위치로 만든 곳(me)은 저장하지도, 친구에게 보내지도 않는다 */
const RK=.8,CS=48,MAPSRC='https://tiles.openfreemap.org/planet',DEG=PI/180; // RK: 1m 를 게임에서 몇 칸으로, CS: 한 조각의 크기
// 유명한 곳. 땅따먹기의 땅 번호는 이 차례대로 p0, p1, … 이라서, 새로운 곳은 꼭 맨 뒤에 더한다. ko 는 한옥이 많은 곳, kr 은 우리나라
const PLACES=[{n:'경복궁',la:37.57755,ln:126.97689,ko:1,kr:1},
 {n:'전주 한옥마을',la:35.8149,ln:127.1526,ko:1,kr:1},
 {n:'강남역',la:37.49794,ln:127.02762,kr:1},
 {n:'해운대',la:35.15975,ln:129.16035,kr:1},
 {n:'금오공대',la:36.1457,ln:128.3936,kr:1},
 {n:'에펠탑',la:48.85745,ln:2.29515},
 {n:'타임스스퀘어',la:40.758,ln:-73.9855},
 {n:'빅벤',la:51.50055,ln:-0.12535},
 {n:'성산일출봉',la:33.4625,ln:126.9365,kr:1},
 {n:'남산타워',la:37.5512,ln:126.9882,kr:1},
 {n:'롯데월드타워',la:37.5125,ln:127.1025,kr:1},
 {n:'잠실야구장',la:37.5122,ln:127.0719,kr:1},
 {n:'여의도',la:37.5219,ln:126.9245,kr:1},
 {n:'홍대입구',la:37.5563,ln:126.9236,kr:1},
 {n:'수원 화성',la:37.2819,ln:127.0136,ko:1,kr:1},
 {n:'인천 차이나타운',la:37.4752,ln:126.6177,kr:1},
 {n:'남이섬',la:37.7905,ln:127.5256,kr:1},
 {n:'속초 해수욕장',la:38.1905,ln:128.6033,kr:1},
 {n:'대전역',la:36.3323,ln:127.4342,kr:1},
 {n:'동대구역',la:35.8797,ln:128.6286,kr:1},
 {n:'불국사',la:35.7901,ln:129.332,ko:1,kr:1},
 {n:'부산역',la:35.1152,ln:129.0413,kr:1},
 {n:'아시아문화전당',la:35.1468,ln:126.9202,kr:1},
 {n:'여수 밤바다',la:34.7392,ln:127.7357,kr:1},
 {n:'콜로세움',la:41.8902,ln:12.4922},
 {n:'피라미드',la:29.9773,ln:31.1325},
 {n:'자유의 여신상',la:40.6892,ln:-74.0445},
 {n:'오페라하우스',la:-33.8572,ln:151.2152},
 {n:'도쿄타워',la:35.6586,ln:139.7454},
 {n:'자금성',la:39.9163,ln:116.3972},
 {n:'타지마할',la:27.1738,ln:78.0421},
 {n:'개선문',la:48.8738,ln:2.295},
 {n:'금문교',la:37.8078,ln:-122.475},
 // th: 그곳에만 나오는 부하의 모습. only: 짐승 없이 사람 모양 부하만
 {n:'평양',la:39.0365,ln:125.7307,kr:1,th:{k:'rr',skin:0xe23a2c,cloth:0x3c2a3a,only:1}}];PLACES.forEach((p,i)=>p.id='p'+i);
let PL=PLACES[0],WORLD=null;
Object.defineProperty(MAPS,'real',{value:{n:'진짜 동네',tip:'빛나는 곳으로!',tile:1e7,th:{k:'r',sky:0xa6dcff,ground:0x8ccb5e,path:0xe2c48c,tree:0x4fae54,rock:0x9aa0a8,skin:0x6fb04a,cloth:0x7a4426,head:'goblin'}}});
/* 지도 조각(벡터 타일) 풀기 */
function readTile(buf){const b=new Uint8Array(buf),out={},TD=new TextDecoder,D=new DataView(buf);let p=0;
 const num=()=>{let v=0,m=1,c;do{c=b[p++];v+=(c&127)*m;m*=128}while(c&128);return v},zz=n=>n%2?-(n+1)/2:n/2,each=(end,f)=>{while(p<end){const k=num(),w=k&7,id=k>>>3;if(w==2){const l=num(),e=p+l;f(id,e);p=e}else if(w==0)f(id,0,num());else{const s=p;p+=w==1?8:4;f(id,0,w==1?D.getFloat64(s,true):D.getFloat32(s,true))}}},str=e=>TD.decode(b.subarray(p,e));
 each(b.length,(id,end)=>{if(id!=3)return;const ks=[],vs=[],fs=[];let name='',ext=4096;each(end,(id,e,v)=>{if(id==1)name=str(e);else if(id==2)fs.push([p,e]);else if(id==3)ks.push(str(e));else if(id==5)ext=v;else if(id==4){let x=null;each(e,(i,e2,n)=>{x=i==1?str(e2):i==6?zz(n):n});vs.push(x)}});
  out[name]=fs.map(([s,e])=>{const t={};let type=0;const R=[];p=s;each(e,(id,e2,v)=>{if(id==3)type=v;else if(id==2){while(p<e2){const k=num();t[ks[k]]=vs[num()]}}else if(id==4){let x=0,y=0,r;while(p<e2){const c=num(),n=c>>>3;if((c&7)==7)continue;for(let i=0;i<n;i++){x+=zz(num());y+=zz(num());if((c&7)==1)R.push(r=[]);r.push([x/ext,y/ext])}}}});return{t,type,R}})});return out}
let tileAt=null;const tileBox=new Map;
async function pull(u,as){const c=new AbortController,t=setTimeout(()=>c.abort(),20000);try{const r=await fetch(u,{signal:c.signal});if(r.status==404||r.status==204)return as=='json'?null:new ArrayBuffer(0);if(!r.ok)throw Error(r.status);return await r[as]()}finally{clearTimeout(t)}}
function getTile(x,y){const k=x+'/'+y;if(!tileBox.has(k)){const q=(async()=>{tileAt??=(await pull(MAPSRC,'json')).tiles[0];return readTile(await pull(tileAt.replace('{z}',14).replace('{x}',x).replace('{y}',y),'arrayBuffer'))})();tileBox.set(k,q);q.catch(()=>{tileBox.delete(k);tileAt=null});while(tileBox.size>9)tileBox.delete(tileBox.keys().next().value)}return tileBox.get(k)}
/* 도형 셈 */
const inside=(r,x,z)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if(a[1]>z!=b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c},
 segD=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);return[Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t),a[0]+dx*t,a[1]+dz*t]},
 areaOf=r=>{let a=0;for(let i=0,j=r.length-1;i<r.length;j=i++)a+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return a/2},
 boxOf=r=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const[x,z]of r){if(x<a)a=x;if(x>b)b=x;if(z<c)c=z;if(z>d)d=z}return[a,b,c,d]},
 hash=(a,b,c=0)=>{let h=Math.imul(a|0,73856093)^Math.imul(b|0,19349663)^Math.imul(c|0,83492791);h=Math.imul(h^h>>>15,2246822519);h=Math.imul(h^h>>>13,3266489917);return((h^h>>>16)>>>0)/4294967296},dice=s=>{s=(s*2147483646|0)+1;return(a=1,b=0)=>{s=s*16807%2147483647;return b+(a-b)*s/2147483647}};
// 도형을 꼭 맞게 감싸는 비스듬한 네모: 가운데 x,z 길이 w(긴 쪽),d 기울기 a
function snug(r){let m=null;const E=r.map((p,i)=>{const q=r[(i+1)%r.length];return[Math.hypot(q[0]-p[0],q[1]-p[1]),Math.atan2(q[1]-p[1],q[0]-p[0])]}).sort((a,b)=>b[0]-a[0]).slice(0,10);for(const[,a]of E){const c=Math.cos(a),s=Math.sin(a),[x0,x1,z0,z1]=boxOf(r.map(([x,z])=>[x*c+z*s,z*c-x*s])),A=(x1-x0)*(z1-z0);if(!m||A<m.A-.01){const u=(x0+x1)/2,v=(z0+z1)/2;m={A,x:u*c-v*s,z:u*s+v*c,w:x1-x0,d:z1-z0,a}}}if(m.d>m.w){const t=m.w;m.w=m.d;m.d=t;m.a+=PI/2}return m}
const corners=(o,g=0)=>{const c=Math.cos(o.a),s=Math.sin(o.a),w=o.w/2+g,d=o.d/2+g;return[[-w,-d],[w,-d],[w,d],[-w,d]].map(([x,z])=>[o.x+x*c-z*s,o.z+x*s+z*c])};
// 길: [폭(m), 색, 테두리] 작은 길부터 그린다
const ROADS={path:[2.6,'#e3c68e','#b08f5a'],track:[3.4,'#d6b078','#a5814e'],service:[5,'#c9c4c4','#8a8288'],minor:[7.5,'#aaa8b4','#5f5a6c'],tertiary:[10,'#9492a4','#565166'],secondary:[13,'#8a889c','#504b62'],primary:[16,'#85839a','#4c475e'],trunk:[18,'#807e96','#48435a'],motorway:[20,'#7c7a92','#443f56']},RORD=Object.keys(ROADS),rkind=c=>ROADS[c]?c:({busway:'service',raceway:'minor',pedestrian:'path'})[c];
const LANDS={wood:'#66b552',forest:'#66b552',grass:'#9ad868',farmland:'#dcc978',wetland:'#8ccfa4',sand:'#f4dfa0',rock:'#b9b3ae',ice:'#eaf7ff',residential:'#dcc896',suburb:'#dcc896',neighbourhood:'#dcc896',commercial:'#d8bda6',retail:'#e2b79c',industrial:'#cfc9cf',school:'#a6d66c',university:'#9dd668',college:'#9dd668',kindergarten:'#ffe08f',hospital:'#f6dcdc',cemetery:'#a8cf94',pitch:'#62c05c',stadium:'#62c05c',playground:'#ffcf86',military:'#b9bd8a',park:'#8fd863',railway:'#b8ada6',parking:'#b9b6c0'},GREEN=new Set(['wood','forest','grass','wetland','park','cemetery','pitch','stadium','playground','sand','rock','ice']);
// 다각형을 곧은 선(a 에서 n 쪽이 바깥)으로 잘라 안쪽 조각들만 돌려준다. ㄷ자나 ㅁ자도 조각조각 바르게 나뉜다
function slice(p,ax,az,nx,nz){const D=p.map(([x,z])=>{const d=(x-ax)*nx+(z-az)*nz;return Math.abs(d)<1e-6?1e-6:d});if(D.every(d=>d<0))return[p];if(D.every(d=>d>0))return[];
 const V=[],X=[];p.forEach((a,i)=>{const j=(i+1)%p.length;V.push({q:a,d:D[i]});if(D[i]*D[j]<0){const t=D[i]/(D[i]-D[j]),q=[a[0]+(p[j][0]-a[0])*t,a[1]+(p[j][1]-a[1])*t],v={q,d:0,x:1,s:q[0]*-nz+q[1]*nx};V.push(v);X.push(v)}});
 X.sort((a,b)=>a.s-b.s);for(let i=0;i+1<X.length;i+=2){X[i].o=X[i+1];X[i+1].o=X[i]}
 const out=[],n=V.length,done=new Set;V.forEach((v,i)=>{if(!(v.d<0)||done.has(v))return;const r=[];let k=i;for(let g=0;g<n*2;g++){const u=V[k];if(u.d<0){if(done.has(u))break;done.add(u);r.push(u.q);k=(k+1)%n}else{r.push(u.q);if(!u.o)break;r.push(u.o.q);k=(V.indexOf(u.o)+1)%n}}if(r.length>2)out.push(r)});return out}
/* 담으로 꽉 막힌 곳(궁궐이나 성)에서 시작하면 나가는 길목의 담을 잘라 문을 낸다. 자리로 정해지니 누구에게나 같은 문이다 */
function openGates(w,bld){const R1=105,N=R1*2+1,G=new Uint8Array(N*N),at=(i,j)=>j*N+i,X=i=>i-R1+.5,Z0=5,Z=j=>j-R1+.5+Z0;
 for(let turn=0;turn<7;turn++){for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=X(i),z=Z(j),a=Math.round(x/CS),b=Math.round(z/CS),d=cellData(w,a,b);G[at(i,j)]=d.G[Math.min(CS-1,Math.floor(z-b*CS+CS/2))*CS+Math.min(CS-1,Math.floor(x-a*CS+CS/2))]}
  // 몸 너비만큼 넓혀 본 막힌 칸
  const W=new Uint8Array(N*N);for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++)W[at(i,j)]=G[at(i,j)]|G[at(i+1,j)]|G[at(i-1,j)]|G[at(i,j+1)]|G[at(i,j-1)];
  const C=new Int32Array(N*N).fill(1e9),from=new Int32Array(N*N).fill(-1),B0=[],add=(k,c,f)=>{if(c<C[k]){C[k]=c;from[k]=f;(B0[c]??=[]).push(k)}};let st=at(R1,R1);/* 벽에 붙어 시작하면 바로 옆 빈자리로 비켜 선다 */for(let i=0;i<300&&W[st];i++){const r=i*.05,t=i*2.4,k=at(Math.round(R1+Math.sin(t)*r),Math.round(R1+Math.cos(t)*r));if(!W[k])st=k}add(st,0,-1);let end=-1;
  for(let c=0;c<B0.length&&end<0;c++)for(const k of B0[c]||[]){if(C[k]!=c)continue;const i=k%N,j=k/N|0;if(Math.hypot(i-R1,j-R1)>R1-3){end=k;break}for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=at(i+a,j+b);add(q,c+(W[q]?30:1),k)}}
  const way=[];for(let k=end;k>=0;k=from[k])way.unshift(k);const a0=way.findIndex(k=>W[k]);if(a0<0)return;let a1=a0;for(let i=a0;i<way.length&&i-a1<3;i++)if(W[way[i]])a1=i;const run=way.slice(a0,a1+1).map(k=>[X(k%N),Z(k/N|0)]);
  // 시작한 자리에서 제일 가까운 담부터 연다
  const m=run[run.length>>1],cs=new Set,near=new Set;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const c=w.cell(Math.round(m[0]/CS)+i,Math.round(m[1]/CS)+j);cs.add(c);for(const b of c.b)near.add(b)}
  const hit=[...near].filter(b=>b.k!='mark'&&run.some(([x,z])=>inside(b.p,x,z)||b.p.some((q,i)=>segD(x,z,q,b.p[(i+1)%b.p.length])[0]<1.7)));
  let e=null;for(const b of hit)b.p.forEach((q,i)=>{const r=b.p[(i+1)%b.p.length],L0=Math.hypot(r[0]-q[0],r[1]-q[1]),d=segD(m[0],m[1],q,r)[0]-Math.min(L0,12)*.25;if(L0>3&&(!e||d<e.d))e={d,dx:(r[0]-q[0])/L0,dz:(r[1]-q[1])/L0}});
  if(!e){const a=run[0],b=run.at(-1),l=Math.hypot(a[0]-b[0],a[1]-b[1])||1;e={dx:-(b[1]-a[1])/l||1,dz:(b[0]-a[0])/l||0}}
  const H=2.7,{dx,dz}=e,g={x:m[0],z:m[1],dx,dz,h:0,t:2};
  for(const b of hit){const t=b.p.map(([x,z])=>Math.abs((x-g.x)*-dz+(z-g.z)*dx)),s=Math.abs(run[0][0]-run.at(-1)[0])+Math.abs(run[0][1]-run.at(-1)[1]);g.t=Math.max(g.t,Math.min(10,s,2*Math.max(...t)));const c0=w.cell(Math.round(b.x/CS),Math.round(b.z/CS));if(!b.k)kindOf(w,c0,b);if(!b.own)g.h=Math.max(g.h,b.h);
   for(const c of w.cells.values()){const i=c.b.indexOf(b);if(i>=0){c.b.splice(i,1);c.d=null}}if(b==w.castle)w.castle=null;
   for(const s of[1,-1])for(const p of slice(b.p,g.x+dx*H*s,g.z+dz*H*s,-dx*s,-dz*s)){const A=Math.abs(areaOf(p));if(A<5)continue;bld({p,A,o:snug(p),m:b.m,sd:b.sd,cut:1})}}
  g.v=hit.length;w.gates.push(g);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)w.cell(Math.round(g.x/CS)+i,Math.round(g.z/CS)+j).d=null}}
/* 세계 하나: 한곳의 지도 자료를 게임 자리로 옮겨 칸마다 담아 둔다 */
async function makeWorld(pl){const U=40075016.7*Math.cos(pl.la*DEG)*RK,Z=16384;let ox=(pl.ln+180)/360,oz=(1-Math.asinh(Math.tan(pl.la*DEG))/PI)/2;const cells=new Map,have=new Set,wait=new Set,S0=Math.round(pl.la*2e4)*7+Math.round(pl.ln*2e4);
 // 유명한 곳은 명소 바로 앞에서 시작한다
 const pr=!pl.me&&PLACES.find(p=>Math.abs(p.la-pl.la)<1e-4&&Math.abs(p.ln-pl.ln)<1e-4),own=pr&&LMK.all[pr.id];if(own){ox=(own.at[1]+180)/360;oz=(1-Math.asinh(Math.tan(own.at[0]*DEG))/PI)/2+lmFront(own)/U}
 const around=(x,z,r)=>{const a=[];for(let i=Math.floor((ox+(x-r)/U)*Z);i<=Math.floor((ox+(x+r)/U)*Z);i++)for(let j=Math.floor((oz+(z-r)/U)*Z);j<=Math.floor((oz+(z+r)/U)*Z);j++)a.push([i,j]);return a};
 const first=await Promise.all(around(0,0,330).map(async([x,y])=>[x,y,await getTile(x,y)])),tf=(x,y)=>([a,b])=>[((x+a)/Z-ox)*U,((y+b)/Z-oz)*U];
 // 가장 가까운 길 위에서 시작한다
 if(!own){let m=[220,0,0];for(const[x,y,t]of first)for(const f of t.transportation||[]){const k=rkind(f.t.class);if(!k||f.t.brunnel=='tunnel'||['motorway','trunk'].includes(k))continue;for(const r of f.R){const q=r.map(tf(x,y));for(let i=1;i<q.length;i++){const d=segD(0,0,q[i-1],q[i]);d[0]+=({path:12,track:20,service:10})[k]||0;if(d[0]<m[0])m=d}}}ox+=m[1]/U;oz+=m[2]/U}
 const cell=(cx,cz)=>{const k=cx+','+cz;let c=cells.get(k);if(!c)cells.set(k,c={b:[],r:new Set,l:[],w:[],rl:[],p:[]});return c},span=([a,b,c,d],g,f)=>{for(let i=Math.round((a-g)/CS);i<=Math.round((b+g)/CS);i++)for(let j=Math.round((c-g)/CS);j<=Math.round((d+g)/CS);j++)f(cell(i,j))};
 const w={pl,cells,cell,S0,n:0,castle:null,real:0,gates:[],own:own?.id,lm:null};w.lm=lmNear(w,ox,oz,U);
 function add(tx,ty,t){have.add(tx+'/'+ty);const F=tf(tx,ty),mine=([a,b])=>a>=0&&a<1&&b>=0&&b<1;
  const polys=(f,fn)=>{let P0=null;for(const r of f.R){if(r.length<3)continue;if(areaOf(r)>0){P0&&fn(P0);P0=[r]}else P0?.push(r)}P0&&fn(P0)};
  for(const[L0,o]of[['landcover',0],['landuse',1],['park',2]])for(const f of t[L0]||[]){if(f.type!=3)continue;const k=L0=='park'?'park':LANDS[f.t.class]?f.t.class:LANDS[f.t.subclass]?f.t.subclass:'';if(k)polys(f,P0=>{const R=P0.map(r=>r.map(F)),a={k,R,o:o+(k=='pitch'||k=='playground'?2:0)};span(boxOf(R[0]),0,c=>c.l.push(a))})}
  for(const f of t.water||[])if(f.type==3&&f.t.brunnel!='tunnel')polys(f,P0=>{const R=P0.map(r=>r.map(F));span(boxOf(R[0]),2,c=>c.w.push(R))});
  for(const f of t.waterway||[])if(f.type==2&&f.t.brunnel!='tunnel')for(const r of f.R){const p=r.map(F),o={p,w:(f.t.class=='river'?9:f.t.class=='canal'?6:3)*RK};span(boxOf(p),4,c=>c.rl.push(o))}
  for(const f of t.transportation||[]){if(f.type!=2||f.t.brunnel=='tunnel')continue;const rail=f.t.class=='rail'||f.t.class=='transit',k=rail?'rail':rkind(f.t.class);if(!k)continue;for(const r of f.R){const p=r.map(F),o={p,k,w:(rail?4:ROADS[k][0])*RK,tx,ty,id:w.n++};for(let i=1;i<p.length;i++)span(boxOf([p[i-1],p[i]]),12,c=>c.r.add(o))}}
  for(const f of t.building||[]){if(f.type!=3||f.t.hide_3d)continue;polys(f,P0=>{const r=P0[0].map(q=>q),m=[0,0];for(const q of r){m[0]+=q[0]/r.length;m[1]+=q[1]/r.length}if(!mine(m))return;let p=r.map(F);if(Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<.05)p.pop();if(p.length<3)return;const A=Math.abs(areaOf(p));if(A<7)return;const[a,b,c,d]=boxOf(p);if(a<4&&b>-4&&c<5&&d>-4&&(inside(p,0,0)||p.some((q,i)=>segD(0,0,q,p[(i+1)%p.length])[0]<3)))return;
    if(w.lm.length&&([...p,[(a+b)/2,(c+d)/2]].some(q=>inLm(w,q[0],q[1]))||w.lm.some(o=>inside(p,o.x,o.z)||Math.hypot((a+b)/2-o.x,(c+d)/2-o.z-(o.l.cz||0))<(o.l.clr||0))))return;const o=snug(p);bld({p,A,o,m:+f.t.render_height||5,sd:hash(Math.round(o.x*4),Math.round(o.z*4),S0)})})}
  for(const f of t.poi||[]){if(f.type!=1)continue;const q=f.R[0]?.[0];if(!q||!mine(q))continue;const[x,z]=F(q);cell(Math.round(x/CS),Math.round(z/CS)).p.push({x,z,k:f.t.class,s:f.t.subclass,n:cleanName(f.t['name:ko']||f.t.name)})}}
 const bld=b=>{b.bb=boxOf(b.p);b.x=b.o.x;b.z=b.o.z;w.real++;span(b.bb,2,c=>c.b.push(b))};
 first.forEach(t=>add(...t));
 for(const{l,x,z}of w.lm){for(const[a,b,W0,d,r]of l.hit){const o=d==null?{x:x+a,z:z+b,w:W0*2,d:W0*2,a:0}:{x:x+a,z:z+b,w:W0,d,a:-(r||0)};o.A=o.w*o.d;const p=d==null?[...Array(12)].map((_,i)=>[x+a+Math.sin(i*PI/6)*W0,z+b+Math.cos(i*PI/6)*W0]):corners(o);bld({p,A:o.A,o,m:l.h,h:l.h,sd:.5,k:'mark'})}w.real-=l.hit.length;
  if(l.g!==''){const x0=x-l.s[0]-3,x1=x+l.s[0]+3,z0=z-l.s[1]-3,z1=z+lmFront(l)+5,a={k:'plaza',g:l.g||'#dccba6',R:[[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]],o:9};span([x0,x1,z0,z1],1,c=>c.l.push(a))}}
 // 가까이에서 제일 큰 건물은 적의 성이 된다
 {const s=new Set;let n=0;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(const b of cell(i,j).b)if(b.k!='mark')s.add(b);for(const b of s){n++;const d=Math.hypot(b.x,b.z);if(d>24&&d<130&&b.A>150&&b.A<2600&&b.A/b.o.A>.6&&b.A>(w.castle?.A||0))w.castle=b}w.town=n>70;if(w.castle){const c=w.castle;c.own=1;c.p=corners(c.o);c.bb=boxOf(corners(c.o,2));span(c.bb,2,q=>{if(!q.b.includes(c))q.b.push(c)})}}
 w.ready=(x,z)=>around(x,z,CS/2+1).every(([a,b])=>have.has(a+'/'+b));
 w.more=(x,z)=>{for(const[a,b]of around(x,z,300)){const k=a+'/'+b;if(have.has(k)||wait.has(k))continue;wait.add(k);getTile(a,b).then(t=>{add(a,b,t);wait.delete(k)},()=>setTimeout(()=>wait.delete(k),8000))}};
 w.at=(x,z)=>{const mx=ox+x/U,my=oz+z/U;return{la:Math.atan(Math.sinh(PI*(1-2*my)))/DEG,ln:mx*360-180}};
 w.tile=(x,z)=>[Math.floor((ox+x/U)*Z),Math.floor((oz+z/U)*Z)];w.ko=PLACES.some(p=>p.ko&&Math.hypot((p.la-pl.la)*111,(p.ln-pl.ln)*88)<.9);openGates(w,bld);/* 그 자리 건물의 높이 */w.high=(x,z)=>{let h=0;for(const b of cell(Math.round(x/CS),Math.round(z/CS)).b)if(b.k!='mark'){const q=b.own?b.bb:boxOf(b.p);if(x>q[0]-2&&x<q[1]+2&&z>q[2]-2&&z<q[3]+2&&(b.own||inside(b.p,x,z)))h=Math.max(h,b.own?30:(b.h||b.m||9)+5)}return h};return w}
const cleanName=t=>String(t??'').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/g,'').trim().slice(0,14);
const landAt=(c,x,z)=>{let m=null;for(const a of c.l)if((!m||a.o>=m.o)&&inside(a.R[0],x,z)&&!a.R.slice(1).some(r=>inside(r,x,z)))m=a;return m?.k||''},wetAt=(c,x,z)=>!c.l.some(a=>a.k=='plaza'&&inside(a.R[0],x,z))&&(c.w.some(R0=>inside(R0[0],x,z)&&!R0.slice(1).some(r=>inside(r,x,z)))||c.rl.some(o=>o.p.some((q,i)=>i&&segD(x,z,o.p[i-1],q)[0]<o.w/2))),
 roadAt=(c,x,z,g=0)=>{for(const o of c.r)for(let i=1;i<o.p.length;i++)if(segD(x,z,o.p[i-1],o.p[i])[0]<o.w/2+g)return true;return false};
/* 땅 그림: 색을 칠한 게임 지도 */
function paint(g,w,cs,x0,z0,size,px,mini){const k=px/size,X=x=>(x-x0)*k,Y=z=>(z-z0)*k,uniq=f=>[...new Set(cs.flatMap(f))],trace=(P0,shut)=>{g.beginPath();for(const r of P0){r.forEach(([x,z],i)=>i?g.lineTo(X(x),Y(z)):g.moveTo(X(x),Y(z)));if(shut)g.closePath()}},line=(p,c,t)=>{trace([p]);g.strokeStyle=c;g.lineWidth=t*k;g.stroke()};
 g.lineJoin=g.lineCap='round';g.fillStyle=w.town?'#d0bf98':'#86c754';g.fillRect(0,0,px,px);
 const spots=(a,c,st)=>{for(let i=Math.floor(x0/st)-1;i<=(x0+size)/st+1;i++)for(let j=Math.floor(z0/st)-1;j<=(z0+size)/st+1;j++){const h=hash(i,j,w.S0);if(h>a)continue;const x=(i+hash(i,j,1))*st,z=(j+hash(i,j,2))*st,r=st*(.25+hash(i,j,3)*.5);g.fillStyle=c[h*997%c.length|0];g.beginPath();for(let q=0;q<7;q++){const t=q/7*PI*2,e=r*(.75+hash(i,j,9+q)*.4);g.lineTo(X(x+Math.sin(t)*e*1.3),Y(z+Math.cos(t)*e))}g.fill()}};
 if(!mini)spots(.6,['rgba(255,255,210,.16)','rgba(40,90,30,.1)','rgba(40,90,30,.07)'],7);const LAWN=new Set(['school','university','college','hospital']);
 for(const a of uniq(c=>c.l).sort((a,b)=>a.o-b.o)){if(a.k=='plaza')continue;trace(a.R,1);g.fillStyle=LANDS[a.k];g.fill('evenodd');if(mini)continue;g.save();trace(a.R,1);g.clip('evenodd');
  if(a.k=='wood'||a.k=='forest')spots(.9,['rgba(30,90,40,.2)','rgba(190,240,110,.18)'],6);
  else if(a.k=='grass'||a.k=='park'||LAWN.has(a.k)&&a.k!='hospital')spots(.6,['rgba(255,255,190,.22)','rgba(40,120,40,.13)'],6);
  else if(a.k=='farmland'){g.strokeStyle='rgba(150,110,40,.35)';g.lineWidth=.7*k;for(let q=Math.floor((x0+z0)/2.2)*2.2-size;q<x0+z0+size*2;q+=2.2){g.beginPath();g.moveTo(X(q-z0+3),Y(z0-3));g.lineTo(X(q-z0-size-3),Y(z0+size+3));g.stroke()}}
  else if(a.k=='pitch'||a.k=='stadium'){g.fillStyle='rgba(255,255,255,.13)';for(let q=Math.floor(x0/8)*8;q<x0+size;q+=8)g.fillRect(X(q),0,4*k,px);trace(a.R,1);g.strokeStyle='#fff';g.lineWidth=.9*k;g.stroke()}
  else if(['residential','commercial','retail','hospital','industrial'].includes(a.k)){g.strokeStyle='rgba(120,80,50,.1)';g.lineWidth=.12*k;for(let q=Math.floor(x0/3)*3;q<x0+size;q+=3){g.beginPath();g.moveTo(X(q),0);g.lineTo(X(q),px);g.stroke()}for(let q=Math.floor(z0/3)*3;q<z0+size;q+=3){g.beginPath();g.moveTo(0,Y(q));g.lineTo(px,Y(q));g.stroke()}}g.restore()}
 const wet=uniq(c=>c.w),rl=uniq(c=>c.rl);for(const[c,t]of[['#f5e3a8',3.2],['#e9fbff',1.5]]){g.strokeStyle=c;g.lineWidth=t*k;for(const R0 of wet){trace(R0,1);g.stroke()}for(const o of rl)line(o.p,c,o.w+t)}
 for(const R0 of wet){trace(R0,1);g.fillStyle='#48bdea';g.fill('evenodd')}for(const o of rl)line(o.p,'#48bdea',o.w);
 if(!mini)for(const R0 of wet){g.save();trace(R0,1);g.clip('evenodd');g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=.22*k;for(let i=Math.floor(x0/6)-1;i<=(x0+size)/6;i++)for(let j=Math.floor(z0/4)-1;j<=(z0+size)/4;j++)if(hash(i,j,5)<.45){const x=(i+hash(i,j,6))*6,z=(j+hash(i,j,7))*4;g.beginPath();g.moveTo(X(x),Y(z));g.quadraticCurveTo(X(x+.7),Y(z-.6),X(x+1.4),Y(z));g.quadraticCurveTo(X(x+2.1),Y(z+.6),X(x+2.8),Y(z));g.stroke()}g.restore()}
 for(const a of uniq(c=>c.l))if(a.k=='plaza'){trace(a.R,1);g.fillStyle=a.g;g.fill();if(mini)continue;g.save();trace(a.R,1);g.clip();const[u0,u1,v0,v1]=boxOf(a.R[0]);g.strokeStyle='rgba(120,80,50,.13)';g.lineWidth=.14*k;g.beginPath();if(a.g=='#dccba6'){for(let q=u0;q<u1;q+=2.4){g.moveTo(X(q),Y(v0));g.lineTo(X(q),Y(v1))}for(let q=v0;q<v1;q+=2.4){g.moveTo(X(u0),Y(q));g.lineTo(X(u1),Y(q))}}g.stroke();g.restore();trace(a.R,1);g.strokeStyle='rgba(90,60,40,.35)';g.lineWidth=.5*k;g.stroke()}
 const roads=uniq(c=>[...c.r]).sort((a,b)=>RORD.indexOf(a.k)-RORD.indexOf(b.k)||a.id-b.id),big=o=>RORD.indexOf(o.k)>3;
 g.lineCap='butt';for(const o of roads)if(o.k=='rail'){line(o.p,'#a4968c',o.w);g.setLineDash([.5*k,1.1*k]);line(o.p,'#6b4630',o.w*.8);g.setLineDash([]);line(o.p,'#4a4a58',1.7);line(o.p,'#a4968c',1.2)}g.lineCap='round';
 for(const o of roads)if(big(o)){line(o.p,'#8d7a68',o.w+3.9);line(o.p,'#f0e2c2',o.w+3.3)}
 for(const o of roads)if(o.k!='rail')line(o.p,ROADS[o.k][2],o.w+.6);for(const o of roads)if(o.k!='rail')line(o.p,ROADS[o.k][1],o.w);
 if(!mini){g.lineCap='butt';for(const o of roads){if(big(o)){g.setLineDash([2.2*k,2.2*k]);line(o.p,o.w>10?'#ffd84a':'#fff',.3);g.setLineDash([])}else if(o.k=='minor'){g.setLineDash([1.4*k,2.6*k]);line(o.p,'rgba(255,255,255,.55)',.2);g.setLineDash([])}else if(o.k=='path'){g.setLineDash([.15*k,1.3*k]);line(o.p,'rgba(140,100,50,.35)',o.w*.9);g.setLineDash([])}}g.lineCap='round'}
 const B0=uniq(c=>c.b);if(mini){for(const b of B0){trace([b.p],1);g.fillStyle=b.own?'#d93b54':'#fff3dc';g.fill();g.strokeStyle='#5b1431';g.lineWidth=1.3;g.stroke()}}else for(const b of B0){trace([b.p],1);g.strokeStyle='rgba(50,25,40,.28)';g.lineWidth=2*k;g.stroke()}}
/* 한 조각의 속: 부딪히는 집과 나무, 채워 넣은 집, 빛나는 곳 */
const WALLC=[0xffe3b8,0xffc9a8,0xcfe8ff,0xfff3dc,0xd9f0c0,0xf6cfe0,0xe6dcff],ROOFC=[0xd9503f,0xe07a30,0x3f86c8,0x4a9a5e,0x9a5ac0,0xc0395a],TOWERC=[0x7fa6d8,0xe0a58a,0xa9b8cc,0xd9c49a,0x8fc0b8,0xc69ac0,0xb8c2d8];
function kindOf(w,c,b){const r=b.sd,z=landAt(c,b.x,b.z),full=b.A/b.o.A;b.k=b.own?'castle':w.ko&&b.A<420&&full>.6&&b.m<12?'hanok':z=='industrial'&&full>.7?'depot':b.A<130&&full>.72&&b.m<11?(z=='retail'||z=='commercial'||r>.72?'shop':'house'):'block';
 const m=b.m;b.ko=w.ko&&b.k=='block'&&m<14;b.h=b.ko?3.8:b.own?9:b.k=='hanok'?3.2:b.k=='depot'?5+r*2:b.k=='block'?m!=5?clamp(m*RK<13?m*RK:13+(m*RK-13)*.25,3.6,30):b.A<130?4+r*3:5+r*(w.town?11:6):b.k=='shop'?3.5:r>.5?5.4:3.2;if(b.k!='block')b.p=corners(b.o,b.own?0:-.05)}
function cellData(w,cx,cz){const c=w.cell(cx,cz);if(c.d)return c.d;const X0=cx*CS,Z0=cz*CS,rn=dice(hash(cx,cz,w.S0+3)),H=CS/2,lots=[],posts=[],trees=[],lamps=[],spots=[];for(const b of c.b)if(!b.k)kindOf(w,c,b);
 const segs=[];for(const o of c.r)for(let i=1;i<o.p.length;i++)segs.push([o.p[i-1],o.p[i],o]);
 const gate=(x,z,g)=>w.gates.some(o=>Math.hypot(o.x-x,o.z-z)<o.t/2+5+g),free=(x,z,g)=>!gate(x,z,g)&&!inLm(w,x,z,g)&&!segs.some(([a,b,o])=>segD(x,z,a,b)[0]<o.w/2+g)&&![...c.b,...lots].some(b=>x>b.bb[0]-g&&x<b.bb[1]+g&&z>b.bb[2]-g&&z<b.bb[3]+g&&(inside(b.p,x,z)||b.p.some((q,i)=>segD(x,z,q,b.p[(i+1)%b.p.length])[0]<g)))&&!posts.some(p=>Math.hypot(p[0]-x,p[1]-z)<g+p[2]),inme=(x,z,g)=>Math.abs(x-X0)<H-g&&Math.abs(z-Z0)<H-g;
 // 건물 자료가 드문 곳은 길을 따라 집과 가게를 짓는다
 for(const[a,b,o]of segs){const q=RORD.indexOf(o.k),L0=Math.hypot(b[0]-a[0],b[1]-a[1]);if(q<2||q>6||L0<5)continue;const ang=Math.atan2(b[1]-a[1],b[0]-a[0]),n=Math.max(1,Math.floor(L0/11));for(let i=0;i<n;i++)for(const s of[-1,1]){const t=(i+.5)/n,W0=hash(a[0]*9+i,a[1]*9,s),we=6.5+W0*3,de=5.5+hash(b[0]*9,i,s)*2,off=o.w/2+(q>3?2.6:1.3)+de/2,x=lerp(a[0],b[0],t)-Math.sin(ang)*off*s,z=lerp(a[1],b[1],t)+Math.cos(ang)*off*s;
   if(!inme(x,z,6.2)||Math.hypot(x,z)<11)continue;const[tx,ty]=w.tile(x,z);if(tx!=o.tx||ty!=o.ty)continue;const k=landAt(c,x,z);if(GREEN.has(k)||wetAt(c,x,z))continue;if(W0*997%1>({residential:.95,commercial:.95,retail:.95,industrial:.8,farmland:.14,school:.25,university:.25,hospital:.3}[k]??(w.town?.5:q>3?.35:.6)))continue;
   const l={x,z,A:we*de,o:{x,z,w:we,d:de,a:ang+(s>0?PI:0),A:we*de},m:5,sd:hash(x*7,z*7,w.S0)};l.p=corners(l.o);if(![[x,z],...l.p].every(([x,z])=>free(x,z,1.1)))continue;l.k=w.ko?'hanok':k=='industrial'?'depot':k=='commercial'||k=='retail'||q>3?'shop':'house';l.h=l.k=='depot'?4.5:l.k=='shop'?3.5:l.sd>.5?5.4:3.2;l.bb=boxOf(l.p);lots.push(l)}}
 if(w.castle)for(const[x,z]of corners(w.castle.o))if(Math.abs(x-X0)<H+3&&Math.abs(z-Z0)<H+3)posts.push([x,z,2.1]);
 // 가게, 병원, 학교는 좋은 일이 생기는 자리
 const KS={hospital:'heal',pharmacy:'heal',doctors:'heal',clinic:'heal',school:'run',college:'run',kindergarten:'run',grocery:'shop',shop:'shop',bakery:'shop',restaurant:'shop',cafe:'shop',fast_food:'shop',ice_cream:'shop',bank:'gold',attraction:'gold',castle:'gold',museum:'gold',monument:'gold',place_of_worship:'gold',playground:'pad',park:'pad',garden:'pad',swimming:'pad'},near0=new Set;
 for(const p of c.p){const k=KS[p.k]||KS[p.s];if(!k||spots.length>2||near0.has(k))continue;let ok=null;for(let r=0;r<11&&!ok;r+=1.2)for(let i=0;i<10;i++){const x=p.x+Math.sin(i*.63+r)*r,z=p.z+Math.cos(i*.63+r)*r;if(inme(x,z,2)&&Math.hypot(x,z)>9&&free(x,z,k=='pad'?1.7:1.5)&&!wetAt(c,x,z)){ok=[x,z];break}}if(ok){near0.add(k);spots.push({x:ok[0],z:ok[1],k,n:p.n,id:cx+','+cz+k});if(k!='pad')posts.push([...ok,.95])}}
 for(const[a,b,o]of segs){if(RORD.indexOf(o.k)<4)continue;const L0=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let i=8;i<L0;i+=15)for(const s of[-1,1]){const x=a[0]+Math.cos(an)*i-Math.sin(an)*s*(o.w/2+1.2),z=a[1]+Math.sin(an)*i+Math.cos(an)*s*(o.w/2+1.2);if(lamps.length>9||!inme(x,z,.5)||Math.hypot(x,z)<6||!free(x,z,.45))continue;if(i%2==s>0){lamps.push([x,z,an+(s>0?0:PI)]);posts.push([x,z,.25])}else{trees.push([x,z,.85,0]);posts.push([x,z,.35])}}}
 for(let i=0;i<46&&trees.length<24;i++){const x=X0+rn(H-1,1-H),z=Z0+rn(H-1,1-H),k=landAt(c,x,z),r=rn();if(r>({wood:.95,forest:.95,park:.5,grass:.28,cemetery:.4,farmland:.04,residential:.3,wetland:.3,school:.35,university:.4,college:.4}[k]??(k?.06:w.town?.12:.32))||Math.hypot(x,z)<8||!free(x,z,1.1)||wetAt(c,x,z))continue;trees.push([x,z,rn(1.35,.85),k=='wood'||k=='forest'?rn()<.55?1:0:rn()<.12?2:0]);posts.push([x,z,.4])}
 // 길 찾기에 쓰는 막힌 칸
 const all=[...c.b,...lots],G=new Uint8Array(CS*CS),M=.55;for(const b of all){const i0=Math.max(0,Math.floor(b.bb[0]-X0+H-1)),i1=Math.min(CS-1,Math.ceil(b.bb[1]-X0+H+1)),j0=Math.max(0,Math.floor(b.bb[2]-Z0+H-1)),j1=Math.min(CS-1,Math.ceil(b.bb[3]-Z0+H+1));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=X0-H+i+.5,z=Z0-H+j+.5;if(!G[j*CS+i]&&(inside(b.p,x,z)||b.p.some((q,n)=>segD(x,z,q,b.p[(n+1)%b.p.length])[0]<M)))G[j*CS+i]=1}}
 for(const[x,z,r]of posts)for(let j=Math.floor(z-r-Z0+H);j<=z+r-Z0+H;j++)for(let i=Math.floor(x-r-X0+H);i<=x+r-X0+H;i++)if(i>=0&&j>=0&&i<CS&&j<CS&&Math.hypot(X0-H+i+.5-x,Z0-H+j+.5-z)<r+.3)G[j*CS+i]=1;
 return c.d={all,lots,posts,trees,lamps,spots,G}}
/* 집 짓기. 비스듬한 자리 o 안에서 (x 옆, y 위, z 앞) 으로 놓는다 */
function raise(b,X0,Z0,q,F,GL){if(b.k=='mark')return;const o=b.o,ca=Math.cos(o.a),sa=Math.sin(o.a),r=b.sd,w=o.w,d=o.d,h=b.h,put=(A,g,c,x,y,z,ry=0,sx=1,sy=sx,sz=sx)=>A.push([g,c,o.x-X0+x*ca-z*sa,y,o.z-Z0+x*sa+z*ca,0,ry-o.a,0,sx,sy,sz]),pk=(a,n=1)=>a[Math.abs(r*7919*n)%a.length|0],win=(x,y,z,ry,W0=1,H0=1.1)=>{put(GL,pane(W0+.3,H0+.3),0xffffff,x+Math.sin(ry)*.04,y,z+Math.cos(ry)*.04,ry);put(GL,pane(W0,H0),pk([0x8fdcff,0xffe9a0,0xa8e4ff],x+y+9),x+Math.sin(ry)*.07,y,z+Math.cos(ry)*.07,ry)},gable=(W0,D0,H0)=>{const g=plate([[-D0/2,0],[D0/2,0],[0,H0]],W0);g.rotateY(PI/2);return g};
 if(b.k=='house'){const wc=pk(WALLC),rc=pk(ROOFC,3);put(q,box(w+.3,.5,d+.3),0xb7a594,0,.25,0);put(q,box(w,h,d),wc,0,h/2,0);if(h>4)put(q,box(w+.15,.2,d+.15),0xffffff,0,2.9,0);put(q,gable(w+1,d+1.3,d*.42),rc,0,h,0);put(q,box(.7,1.9,.7),0xa8604a,w*.28,h+d*.3,-d*.12);
   put(q,box(1.3,2.1,.16),pk([0x8a4a2a,0x2f6f9a,0xb03a4a],5),0,1.3,-d/2-.02);put(q,box(1.9,.18,.9),rc,0,2.6,-d/2-.4);for(const s of[-1,1]){win(s*w*.3,1.9,-d/2,PI);win(s*w*.28,1.9,d/2,0);win(s*w/2,1.9,0,s*PI/2);if(h>4){win(s*w*.28,4.2,-d/2,PI);win(s*w*.28,4.2,d/2,0)}put(q,ball(.55,7),0x4fae54,s*w*.3,.4,-d/2-.5,0,1.3,.9,1)}}
 else if(b.k=='hanok'){put(q,box(w+.6,.5,d+.6),0xa8a498,0,.2,0);put(q,box(w,h-.4,d),0xf7eed8,0,h/2+.2,0);put(q,box(w+.1,.3,d+.1),0x7a4426,0,h-.1,0);const n=clamp(Math.round(w/3),1,7);for(let i=0;i<=n;i++)for(const s of[-1,1])put(q,box(.3,h,.3),0x7a4426,-w/2+w*i/n,h/2,s*d/2);for(let i=0;i<n;i++)for(const s of[-1,1]){const x=-w/2+w*(i+.5)/n;put(GL,pane(w/n-.9,1.8),0xffe9b8,x,1.7,s*(d/2+.06),s>0?0:PI);put(q,box(.08,1.8,.1),0x7a4426,x,1.7,s*(d/2+.05));put(q,box(w/n-.9,.08,.1),0x7a4426,x,1.9,s*(d/2+.05))}const H0=clamp(d*.28,1.4,3.4);put(q,giwa(w+2,d+2.2,H0),0x3f4c5a,0,h+.1,0);put(q,box(w*.94,.42,.55),0x2c3642,0,h+.1+H0,0);for(const s of[-1,1])put(q,box(.35,.9,.6),0x2c3642,s*w*.47,h+.3+H0,0)}
 else if(b.k=='shop'){const wc=pk(WALLC,2),c=pk([0xe0475a,0x2aa7b8,0xf0a030,0x5ab04a,0x8a62d0],3);put(q,box(w,h,d),wc,0,h/2,0);put(q,box(w+.4,.45,d+.4),c,0,h+.1,0);put(q,box(w*.72,.95,.25),c,0,h+.75,-d/2+.1);put(GL,pane(w*.6,.5),0xfff6d8,0,h+.77,-d/2-.05,PI);const n=Math.max(4,Math.round(w/1));for(let i=0;i<n;i++)put(q,box(w/n,.14,1.5),i%2?0xffffff:c,-w/2+w*(i+.5)/n,2.65,-d/2-.65);win(-w*.2,1.35,-d/2,PI,w*.42,1.5);put(q,box(1.3,2.1,.14),0x7a4426,w*.3,1.05,-d/2);for(const s of[-1,1])win(s*w/2,1.9,0,s*PI/2,1.3);win(0,1.9,d/2,0,1.6);put(q,box(1.1,.7,.9),0x9a9aaa,w*.25,h+.6,d*.2)}
 else if(b.k=='depot'){const c=pk([0x8fa8b8,0xc08a5a,0x9ab08a,0xb8a0a0]);put(q,box(w,h,d),c,0,h/2,0);put(q,gable(w+.6,d+.8,Math.min(2.6,d*.16)),pk([0x5a6a7a,0xa84a3a,0x4a6a5a],2),0,h,0);const n=clamp(Math.round(w/6),1,6);for(let i=0;i<n;i++){const x=-w/2+w*(i+.5)/n;put(q,box(3,3,.16),0xe8e2d4,x,1.5,-d/2);for(let j=0;j<4;j++)put(q,box(3,.08,.24),0xa8a294,x,.6+j*.65,-d/2);win(x,h-.9,d/2,0,1.8,.8)}for(let i=0;i<3;i++)put(q,box(1,1,1),0xb5793c,w/2+.8,.5+(i==2?1:0),(i%2)*1.1-.5)}
 else{const p=b.p.map(([x,z])=>[x-b.x,z-b.z]),own=b.own,c=own?0x6a5f78:b.ko?0xf3e6cc:pk(TOWERC),sg=areaOf(p)>0?1:-1,ext=(P0,H0)=>{const s=new T.Shape;P0.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));const g=new T.ExtrudeGeometry(s,{depth:H0,bevelEnabled:false});g.rotateX(-PI/2);return g},bx=b.x-X0,bz=b.z-Z0,grow=k=>p.map(([x,z])=>[x*(1+k/Math.max(3,Math.hypot(x,z))),z*(1+k/Math.max(3,Math.hypot(x,z)))]);
   q.push([ext(p,h),c,bx,0,bz],[ext(grow(b.ko?1.1:.35),.7),b.ko?0x3f4c5a:_c.set(c).multiplyScalar(own?.75:.8).getHex(),bx,h-.35,bz],[ext(grow(.3),.5),own?0x4a4258:0x8a8090,bx,0,bz]);let panes=0;
   p.forEach((a,i)=>{const e=p[(i+1)%p.length],dx=e[0]-a[0],dz=e[1]-a[1],L0=Math.hypot(dx,dz);if(L0<2.6)return;const nx=dz/L0*sg,nz=-dx/L0*sg,ry=Math.atan2(nx,nz),mx=(a[0]+e[0])/2,mz=(a[1]+e[1])/2,fl=Math.max(1,Math.floor((h-1.2)/2.9)),n=Math.min(7,Math.floor(L0/2.7)),pn=(W0,H0,c,t,y,g=.07)=>GL.push([pane(W0,H0),c,bx+mx+dx/L0*t+nx*g,y,bz+mz+dz/L0*t+nz*g,0,ry,0]);
    if(own){for(let t=-L0/2+1;t<L0/2;t+=2.1)q.push([box(1.1,1.1,.8),0x857a95,bx+mx+dx/L0*t,h+.7,bz+mz+dz/L0*t,0,ry]);for(let t=-L0/2+4;t<L0/2-3;t+=6){pn(.9,2.2,0xff9a3a,t,4.6);q.push([box(1.7,3.4,.1),0xc3263f,bx+mx+dx/L0*(t+3)+nx*.1,5,bz+mz+dz/L0*(t+3)+nz*.1,0,ry])}return}
    for(let f=0;f<fl;f++){const y=1.9+f*2.9;if(y>h-.9)break;if(panes>110||L0>24){pn(L0-1,1.3,b.ko?0xffe9b8:0x8fd0f4,0,y);panes++}else for(let j=0;j<n;j++){const t=((j+.5)/n-.5)*L0;pn(1.75,1.6,0xffffff,t,y,.05);pn(1.4,1.3,b.ko||hash(i*9+j,f,r*999)<.3?0xffe9a0:0x86cdf6,t,y);panes++}}});
   if(own){for(const[x,z]of corners(o)){const X=x-X0,Y=z-Z0;q.push([cyl(2,2.3,12,10),0x7a6f88,X,6,Y],[cyl(2.5,2.2,1,10),0x5a5068,X,12.2,Y],[cone(2.8,4.4,10),0xb0283e,X,14.9,Y],[cyl(.06,.06,2,5),IRON,X,18,Y],[box(1.5,.8,.06),0xffc62e,X+.8,18.5,Y])}put(q,box(4.4,5,.5),0x3a2a38,0,2.5,-d/2-.1);put(q,box(3.4,4.2,.7),0x6b3d22,0,2.1,-d/2-.1);for(const s of[-1,1])put(GL,ball(.4,7),0xff9a3a,s*3,3.6,-d/2-.5)}
   else if(!b.ko){// 옥상 물건은 네 귀퉁이가 모두 지붕 위일 때만 놓는다. ㄱ자나 ㅁ자 건물은 가운데가 비어 있다
    const s=Math.min(3,d*.3),on=(x,z,k)=>[[-k,-k],[k,-k],[k,k],[-k,k],[0,0]].every(([i,j])=>inside(b.p,o.x+(x+i)*ca-(z+j)*sa,o.z+(x+i)*sa+(z+j)*ca));if(on(w*.12,0,s/2))put(q,box(s,1.4,s*.8),0x9a93a4,w*.12,h+1,0);if(h>10&&on(-w*.16,d*.1,.9))put(q,cyl(.9,.9,1.6,10),0x5f9ad0,-w*.16,h+1.1,d*.1);if(h>16&&on(-w*.05,-d*.12,.3)){put(q,cyl(.07,.1,4,5),IRON,-w*.05,h+2.4,-d*.12);put(GL,ball(.22,6),0xff4a4a,-w*.05,h+4.5,-d*.12)}if(r>.5&&on(w*.05,-d*.22,.6))put(q,box(1.1,.8,1.1),0xe4e4ee,w*.05,h+.7,-d*.22)}}}
const SPOTS={heal:{c:0xff6a8a,t:'체력이 가득!'},shop:{c:0xffa63a,t:'체력 회복!'},run:{c:0x5ab4ff,t:'발이 빨라졌어요!'},gold:{c:0xffd84a,t:'보물 상자!'}};
// 담에 낸 문: 한옥 마을과 궁궐은 기와 얹은 대문, 다른 곳은 돌 아치
function gateway(o,ko,X,Y,q,GL){const ry=Math.atan2(-o.dz,o.dx),t=o.t+.8,h=Math.max(4.2,o.h+.5),put=(A,g,c,x,y,z,r=0)=>A.push([g,c,X+x*o.dx-z*o.dz,y,Y+x*o.dz+z*o.dx,0,ry+r]),c=ko?0xb8402e:0xcfc4b4;
 for(const s of[-1,1]){for(const e of[-1,1]){put(q,box(.6,h,.6),c,s*2.55,h/2,e*(t/2));put(q,box(.9,.5,.9),0xa8a498,s*2.55,.25,e*(t/2));if(ko)put(q,box(1.15,2.7,.12),0x8a3324,s*1.9,1.5,e*(t/2+.1),0);put(GL,ball(.3,8),0xffc65a,s*2.55,h-.9,e*(t/2+.55))}put(q,box(.35,h,t),ko?0xf3e6cc:0xb9ae9e,s*2.7,h/2,0)}
 for(const e of[-1,1]){put(q,box(5.7,.55,.45),ko?0x2f7f6a:c,0,h-.2,e*(t/2));if(ko){for(let i=-2;i<3;i++)put(q,box(.4,.3,.5),0xffc65a,i*1,h-.2,e*(t/2+.02));put(q,box(1.9,.8,.14),0x23283a,0,h-.15,e*(t/2+.32));put(GL,pane(1.5,.45),0xffd98a,0,h-.15,e*(t/2+.4),e>0?0:PI)}}
 if(ko){put(q,giwa(7.6,t+2.4,1.5),0x3f4c5a,0,h+.1,0);put(q,box(7.1,.42,.55),0x2c3642,0,h+1.6,0);for(const s of[-1,1])put(q,box(.35,.9,.6),0x2c3642,s*3.5,h+1.8,0)}
 else{put(q,box(6.4,.8,t+.7),0xb9ae9e,0,h+.3,0);for(let i=-2;i<3;i++)for(const e of[-1,1])put(q,box(.8,.7,.5),c,i*1.35,h+1,e*t/2)}}
function grow1(w,cx,cz,lite){const c=w.cell(cx,cz),d=cellData(w,cx,cz),X0=cx*CS,Z0=cz*CS,H=CS/2,g=new T.Group,q=[],F=[],GL=[],px=lite?384:512,cv=document.createElement('canvas');cv.width=cv.height=px;paint(cv.getContext('2d'),w,[c],X0-H,Z0-H,CS,px);
 {const g2=cv.getContext('2d'),k=px/CS;g2.strokeStyle='rgba(50,25,40,.28)';g2.lineWidth=2*k;for(const b of d.lots){g2.beginPath();b.p.forEach(([x,z])=>g2.lineTo((x-X0+H)*k,(z-Z0+H)*k));g2.closePath();g2.stroke()}for(const[x,z,s]of d.trees){g2.fillStyle='rgba(40,70,30,.2)';g2.beginPath();g2.arc((x-X0+H)*k,(z-Z0+H)*k,1.1*s*k,0,7);g2.fill()}}
 const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;const pg=new T.PlaneGeometry(CS,CS);pg.rotateX(-PI/2);const gm=new T.Mesh(pg,new T.MeshLambertMaterial({map:tx}));gm.receiveShadow=true;g.add(gm);
 for(const b of[...c.b.filter(b=>Math.round(b.x/CS)==cx&&Math.round(b.z/CS)==cz),...d.lots])raise(b,X0,Z0,q,F,GL);for(const o of w.gates)if(o.v&&Math.round(o.x/CS)==cx&&Math.round(o.z/CS)==cz)gateway(o,w.ko,o.x-X0,o.z-Z0,q,GL);
 for(const[x,z,s,k]of d.trees){const X=x-X0,Y=z-Z0,r=hash(x*9,z*9),G=[0x56b84e,0x6cc84a,0x3fa052][r*3|0];if(k==1)q.push([cyl(.18,.28,1.4*s,6),0x7a4a2a,X,.7*s,Y],[cone(1.5*s,2.2*s,7),0x3f9a50,X,2.1*s,Y],[cone(1.15*s,1.9*s,7),0x4cac58,X,3.4*s,Y],[cone(.75*s,1.5*s,7),0x62c068,X,4.5*s,Y]);else{const P0=k==2?[0xffa9c6,0xffc4d8]:[G,_c.set(G).multiplyScalar(1.15).getHex()];q.push([cyl(.18,.3,2*s,6),0x7a4a2a,X,s,Y],[rock(1.35*s),P0[0],X,2.9*s,Y,r,r*6],[rock(.95*s),P0[1],X+.8*s,2.5*s,Y+.3*s,1,r*5],[rock(.85*s),P0[1],X-.5*s,3.7*s,Y-.2*s,r,2])}}
 for(const[x,z,a]of d.lamps){const X=x-X0,Y=z-Z0;q.push([cyl(.09,.14,4.4,6),0x4a4658,X,2.2,Y],[box(1.3,.12,.16),0x4a4658,X+Math.sin(a)*.5,4.4,Y-Math.cos(a)*.5,0,-a+PI/2]);GL.push([ball(.28,7),0xfff0b0,X+Math.sin(a)*1,4.25,Y-Math.cos(a)*1])}
 const rn=dice(hash(cx,cz,w.S0+8));for(let i=0;i<110;i++){const x=rn(H,-H),z=rn(H,-H),k=landAt(c,X0+x,Z0+z);if(w.town&&!GREEN.has(k)||k&&!GREEN.has(k)&&!['farmland','residential','school','university','college'].includes(k)||['sand','pitch','rock','ice'].includes(k)||roadAt(c,X0+x,Z0+z,.2)||wetAt(c,X0+x,Z0+z))continue;if(i%4)F.push([cone(.08,rn(.55,.28),3),k=='farmland'?0xc9a63a:0x5aa83e,x,.14,z,rn(.3,-.3),0,rn(.3,-.3)]);else F.push([cyl(.02,.02,.3,3),0x4a9a3a,x,.15,z],[rock(.17),[0xffffff,0xffd84a,0xff8ab0,0xb08aff][rn()*4|0],x,.34,z])}
 for(const s of d.spots){const X=s.x-X0,Y=s.z-Z0;if(s.k=='pad'){F.push([cyl(1.5,1.6,.3,20),0x2f6fd0,X,0,Y],[cyl(1.2,1.2,.34,20),0x23233f,X,0,Y],[cyl(.5,.5,.36,16),0xffc62e,X,0,Y]);continue}
  if(s.k=='heal')q.push([cyl(1.1,1.25,.6,12),0xe8e4ec,X,.3,Y],[cyl(.95,.95,.1,12),0x6fdcff,X,.6,Y],[cyl(.2,.3,1.4,8),0xe8e4ec,X,1,Y],[box(.3,1,.3),0xff4a6a,X,2.2,Y],[box(1,.3,.3),0xff4a6a,X,2.2,Y]);
  else if(s.k=='shop'){q.push([box(1.8,1,1),0xb5793c,X,.5,Y],[cyl(.06,.06,2.4,5),0xffffff,X-.8,1.2,Y],[cyl(.06,.06,2.4,5),0xffffff,X+.8,1.2,Y]);for(let i=0;i<6;i++)q.push([box(.36,.14,1.5),i%2?0xffffff:0xff7a3a,X-.9+i*.36,2.45,Y]);for(let i=0;i<4;i++)q.push([ball(.19,7),[0xff4a5a,0xffd84a,0x5ac85a,0xff8ad0][i],X-.6+i*.4,1.15,Y])}
  else if(s.k=='run')q.push([cyl(.09,.12,4,6),0x8a5a30,X,2,Y],[box(1.7,1.1,.08),0x3f8be8,X+.9,3.4,Y],[box(1.7,.25,.1),0xffffff,X+.9,3.4,Y],[cyl(.5,.6,.4,8),0x9a93a4,X,.2,Y]);
  else q.push([box(1.4,.7,.9),0x9a5a2a,X,.45,Y],[cyl(.45,.45,1.4,10),0xb56a34,X,.8,Y,0,0,PI/2],[box(1.5,.16,1),0xffd24a,X,.78,Y],[box(.3,.4,.12),0xffd24a,X,.75,Y-.5])}
 const P0=mesh(geo(q),propMat),f=mesh(geo(F,false),mat,false),l=mesh(geo(GL,false),glowSee,false);P0.castShadow=P0.receiveShadow=true;g.add(P0,f,l);g.sp=[];
 for(const s of d.spots)if(s.k!='pad'){const o=SPOTS[s.k],m=mesh([[ring(1.7,.1,28),o.c,0,.12,0,PI/2],[cone(.4,.7,4),o.c,0,4.1,0,PI]],glowMat,false);m.position.set(s.x-X0,0,s.z-Z0);g.add(m);g.sp.push([s,m])}
 g.position.set(X0,0,Z0);g.end=()=>{tx.dispose();gm.material.dispose();g.traverse(o=>o.geometry?.dispose())};return g}
/* 싸움터로 쓰기: 벽, 길 찾기, 이어 짓기 */
MAPS.real.make=(n,map)=>{const w=WORLD,th={...MAPS.real.th,...PL.th},sc=new T.Scene;sc.background=new T.Color(th.sky);sc.fog=new T.Fog(th.sky,42,96);const sun=lights(sc,0xffffff,th.ground,1.55,2.4),back=new T.Group,made=new Map,X={cars:[],pads:[],guns:[],cages:[],spin:[]},used=new Set,lite=matchMedia('(pointer:coarse)').matches;heaven(back,th.sky,true);sc.add(back);
 const dat=(x,z)=>{const a=Math.round(x/CS),b=Math.round(z/CS);return w.ready(a*CS,b*CS)?cellData(w,a,b):null},shut=(x,z)=>{const a=Math.round(x/CS),b=Math.round(z/CS),d=w.cells.get(a+','+b)?.d||dat(x,z);if(!d)return 0;const i=Math.min(CS-1,Math.floor(x-a*CS+CS/2)),j=Math.min(CS-1,Math.floor(z-b*CS+CS/2));return d.G[j*CS+i]};
 const see=(ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz),n=Math.ceil(l/.7);for(let i=1;i<n;i++){const t=i/n;if(l*t<.9||l*(1-t)<.9)continue;if(shut(ax+dx*t,az+dz*t))return true}return false};
 const build=(a,b)=>{const g=grow1(w,a,b,lite);made.set(a+','+b,g);sc.add(g);for(const s of cellData(w,a,b).spots)if(s.k=='pad')X.pads.push([s.x,s.z]);for(const q of g.sp)if(used.has(q[0].id))q[1].visible=false};
 // 가까이 있는 명소만 세운다
 const lmG=new Map,lmUp=(x,z)=>{for(const o of w.lm){const d=Math.hypot(o.x-x,o.z-z);let g=lmG.get(o);if(!g&&d<165){g=LMK.build(o.l);g.position.set(o.x,0,o.z);sc.add(g);lmG.set(o,g);break}if(g&&d>210){sc.remove(g);g.end();lmG.delete(o)}else if(g?.sp&&!calm)g.sp.rotation.z=performance.now()*.00012}};
 let ck='';const step=(x,z)=>{lmUp(x,z);const a=Math.round(x/CS),b=Math.round(z/CS);let m=null,md=1e9;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const k=a+i+','+(b+j);if(made.has(k))continue;const d=Math.hypot((a+i)*CS-x,(b+j)*CS-z);if(d<md&&w.ready((a+i)*CS,(b+j)*CS)){md=d;m=[a+i,b+j]}}if(m)build(...m);if(ck!=a+','+b){ck=a+','+b;w.more(x,z);for(const[k,g]of made){const[i,j]=k.split(',').map(Number);if(Math.abs(i-a)>3||Math.abs(j-b)>3){sc.remove(g);g.end();made.delete(k);X.pads=X.pads.filter(p=>Math.round(p[0]/CS)!=i||Math.round(p[1]/CS)!=j)}}}
  for(const g of made.values())for(const[s,o]of g.sp){if(!o.visible)continue;o.rotation.y+=.02;o.children;if(mode=='battle'&&!P.dead&&!B.end&&Math.hypot(P.x-s.x,P.z-s.z)<2.3){used.add(s.id);o.visible=false;const q=SPOTS[s.k];let t=q.t;if(s.k=='heal')P.hp=P.max;if(s.k=='shop')P.hp=Math.min(P.max,P.hp+P.max*.35);if(s.k=='run')P.zoom=12;if(s.k=='gold')t+=' 금화 '+fmt(mapGold(.06))+'개';B.bits.burst(s.x,1.6,s.z,q.c,26,7,1.4);sfx.up();say((s.n?s.n+' · ':'')+t,1.8)}}
  if(mode=='battle'&&!(P.y>0)&&!calm&&Math.random()<.25){const c=w.cell(a,b);if((c.w.length||c.rl.length)&&wetAt(c,x,z)&&!roadAt(c,x,z))B.bits.burst(x,.2,z,0xe9fbff,4,3,.9)}};
 // 벽과 나무에 부딪히면 옆으로 비켜 간다
 const push=u=>{const d=dat(u.x,u.z);if(!d)return;const k=wide(u)*.9;if(!u.boss&&!(u.y>1.2))for(const[x,z,r]of d.posts){const dx=u.x-x,dz=u.z-z,R0=r+u.r*.8,l=Math.hypot(dx,dz)||.01;if(l<R0){u.x+=dx/l*(R0-l)-dz/l*.02;u.z+=dz/l*(R0-l)+dx/l*.02}}
  for(const b of d.all){if(u.x<b.bb[0]-k||u.x>b.bb[1]+k||u.z<b.bb[2]-k||u.z>b.bb[3]+k)continue;let m=[1e9];for(let i=0;i<b.p.length;i++){const s=segD(u.x,u.z,b.p[i],b.p[(i+1)%b.p.length]);if(s[0]<m[0])m=s}const I=inside(b.p,u.x,u.z);if(!I&&m[0]>=k)continue;const l=m[0]||.01,s=I?-1:1;u.x=m[1]+(u.x-m[1])/l*k*s;u.z=m[2]+(u.z-m[2])/l*k*s}};
 const clear=(x,z,m=.8)=>!shut(x,z)&&!shut(x+m,z)&&!shut(x-m,z)&&!shut(x,z+m)&&!shut(x,z-m),free=u=>{const x=u.x,z=u.z;for(let i=0;i<160;i++){const r=i*.14,a=i*2.4;u.x=x+Math.sin(a)*r;u.z=z+Math.cos(a)*r;if(clear(u.x,u.z,.6))return}u.x=x;u.z=z};
 // 목표에서 물결처럼 퍼뜨린 거리를 따라 모퉁이를 돌아 찾아간다
 const N=76,fl=new WeakMap,Q=new Int32Array(N*N),field0=t=>{let f=fl.get(t);if(f&&B.t-f.t<.6&&B.t>=f.t)return f;f??={d:new Uint16Array(N*N),g:new Uint8Array(N*N)};f.t=B.t+rnd(.1);f.x=Math.floor(t.x)-N/2;f.z=Math.floor(t.z)-N/2;for(let j=0;j<N;j++)for(let i=0;i<N;i++)f.g[j*N+i]=shut(f.x+i+.5,f.z+j+.5);f.d.fill(65535);let h=0,e=0;const c=N/2;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const k=(c+j)*N+c+i;if(!i&&!j||!f.g[k]){f.d[k]=1;Q[e++]=k}}while(h<e){const k=Q[h++],i=k%N,v=f.d[k]+1;for(const[o,ok]of[[1,i<N-1],[-1,i>0],[N,k<N*N-N],[-N,k>=N]])if(ok&&f.d[k+o]==65535&&!f.g[k+o]){f.d[k+o]=v;Q[e++]=k+o}}fl.set(t,f);return f};
 const guide=(u,t)=>{if(u.way&&B.t<u.wayT&&Math.hypot(u.way[0]-u.x,u.way[1]-u.z)>.5)return u.way;u.wayT=B.t+rnd(.4,.25);if(!see(u.x,u.z,t.x,t.z))return u.way=null;const f=field0(t);let i=Math.floor(u.x)-f.x,j=Math.floor(u.z)-f.z,w0=null;if(i<1||j<1||i>N-2||j>N-2)return u.way=null;let v=f.g[j*N+i]?65535:f.d[j*N+i];for(let s=0;s<9;s++){let m=v,mi=0,mj=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const x=i+a,y=j+b;if(x<0||y<0||x>=N||y>=N)continue;const k=y*N+x;if(f.g[k]||f.d[k]>=m||a&&b&&(f.g[j*N+x]||f.g[y*N+i]))continue;m=f.d[k];mi=a;mj=b}if(!mi&&!mj)break;i+=mi;j+=mj;v=m;const p=[f.x+i+.5,f.z+j+.5];if(s&&see(u.x,u.z,...p))break;w0=p}return u.way=w0};
 // 계단과 돌단의 높이
 const UPS=w.lm.flatMap(o=>(o.l.up||[]).map(([x,z,W0,d,h0,h1])=>[o.x+x-W0/2,o.x+x+W0/2,o.z+z-d/2,o.z+z+d/2,h0,h1])),high=UPS.length?(x,z)=>{let h=0;for(const u of UPS)if(x>=u[0]&&x<=u[1]&&z>=u[2]&&z<=u[3])h=Math.max(h,u[5]==null?u[4]:lerp(u[5],u[4],(z-u[2])/(u[3]-u[2])));return h}:null;
 L={real:{high,buried:(x,z)=>!!dat(x,z)?.all.some(b=>x>b.bb[0]&&x<b.bb[1]&&z>b.bb[2]&&z<b.bb[3]&&inside(b.p,x,z)),step,push,clear,free,guide,walled:see},rep:true,walls:[],nav:[],navd:[],box:[0,0,0,0]};for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(w.ready(i*CS,j*CS))build(i,j);w.more(0,0);
 return{sc,sun,th,tiles:[],walls:[],back,roof:{},rooms:[],X,place:w.pl.me?null:[+w.pl.la.toFixed(5),+w.pl.ln.toFixed(5)],shut:()=>{for(const g of[...made.values(),...lmG.values()])g.end()},gone:()=>{for(const g of[...made.values(),...lmG.values()]){sc.remove(g);g.end()}made.clear();lmG.clear()}}};
