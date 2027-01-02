/* ───────── 갑옷 조각 ─────────
   상점 갑옷은 투구, 가슴, 어깨, 허리, 망토, 장화 조각을 단계마다 다르게 짝지어 만든다.
   한 벌에 색은 셋까지: c 몸, k 금속 테, d 그늘(몸 색을 어둡게). 벌마다 다른 상징은 armor-sets.js 에서 붙인다 */
const dim=(c,f=.6)=>new T.Color(c).multiplyScalar(f).getHex();
// 판: 점 순서가 어느 쪽이든 겉면이 바깥을 본다
const pl=(o,t)=>{let s=0;o.forEach(([x,y],i)=>{const[v,w]=o[(i+1)%o.length];s+=x*w-v*y});return plate(s<0?[...o].reverse():o,t)},flip=o=>o.map(([x,y])=>[-x,y]);
// 몸 둘레 각도 a 자리에 바깥을 보게 세운다. tl 만큼 아래가 벌어진다
const at=(g,a,r,y,tl=0)=>{const q=g.clone();if(tl)q.rotateX(-tl);q.translate(0,0,r);q.rotateY(a);q.translate(0,y,0);return q};
const tubeG=(p,r,n=20,s=6)=>new T.TubeGeometry(new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v))),n,r,s);
// 앞이 트인 둥근 껍질 / 앞쪽만 있는 껍질. o 는 트인 반각
const shellG=(r,o,a,b)=>new T.SphereGeometry(r,26,9,PI/2+o,PI*2-o*2,a*PI,(b-a)*PI),frontG=(r,o,a,b)=>new T.SphereGeometry(r,16,8,PI/2-o,o*2,a*PI,(b-a)*PI);
const onS=(r,a,t)=>[Math.sin(a)*Math.sin(t*PI)*r,Math.cos(t*PI)*r,Math.cos(a)*Math.sin(t*PI)*r];
const starG=(r,q=.45,n=5,d=.03)=>pl([...Array(n*2)].map((_,i)=>{const a=i*PI/n,v=i%2?r*q:r;return[Math.sin(a)*v,Math.cos(a)*v]}),d);
const moonG=(r,d=.04,k=.62)=>{const a=[],n=12;for(let i=0;i<=n;i++){const t=-2.35+4.7*i/n;a.push([Math.sin(t)*r,-Math.cos(t)*r])}for(let i=n-1;i>0;i--){const t=-2.35+4.7*i/n;a.push([Math.sin(t)*r*.8,-Math.cos(t)*r*k+r*.14])}return pl(a,d)};
const leafG=(w,h,t=.03)=>even([[w*.25,0],[w*.85,h*.28],[w,h*.48],[w*.6,h*.78],[0,h]],t),blazeG=(w,h,q=.25,t=.05)=>bend(u=>w*Math.sin(PI*(u*.8+.2)),u=>h*q*Math.sin(u*PI*1.3)*.6,9,t,h);
const boltG=(s=1,d=.03)=>pl([[.05,.3],[-.13,-.03],[-.02,-.03],[-.07,-.3],[.14,.06],[.02,.06]].map(([x,y])=>[x*s,y*s]),d);
// 테두리를 그리지 않는 조각
const bare=g=>{g.setAttribute('ol',new T.BufferAttribute(new Float32Array(g.attributes.position.count),1));return g};
// 공 모양 위에 붙는 줄무늬: 각도 a0→a1, 높이 t0→t1 로 흐르며 끝이 가늘어진다
function stripeG(r,a0,t0,a1,t1,w){const q=[],n=8,P0=[...Array(n+1)].map((_,i)=>{const u=i/n,h=w*Math.sin(PI*Math.min(1,u*.85+.15))*.5,a=lerp(a0,a1,u),t=lerp(t0,t1,u);return[onS(r,a,t-h),onS(r,a,t+h)]});for(let i=0;i<n;i++){const[a,b]=P0[i],[c,d]=P0[i+1];for(const f of a1>a0?[[a,b,d],[a,d,c]]:[[a,d,b],[a,c,d]])f.forEach(v=>q.push(...v))}const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(q),3));g.computeVertexNormals();return bare(g)}
const HY=1.41;
const KIT={
 // 투구: 1 두건, 2 반구 투구, 3 볼가리개 투구, 4 목가리개 투구, 5 입가리개, 6 얼굴을 다 가린 투구, 7 머리띠 왕관, 8 챙 넓은 모자, 9 고깔모자
 head(b,h,c,k,d,g){const H=(o,t,e,r=.385,rim=k)=>{b.push([new T.SphereGeometry(r,26,7,0,PI*2,0,t*PI),c,0,HY,-.02],[shellG(r,o,t,e),c,0,HY,-.02]);if(rim!=null){const p=[];for(let i=0;i<4;i++)p.push(onS(r,-o,lerp(e,t,i/3)));for(let i=1;i<6;i++)p.push(onS(r,lerp(-o,o,i/6),t-.02*Math.sin(i/6*PI)));for(let i=0;i<4;i++)p.push(onS(r,o,lerp(t,e,i/3)));b.push([tubeG(p,.02,34),rim,0,HY,-.02])}},ridge=(r=.395,a=.1,z=1.15)=>b.push([tubeG([...Array(9)].map((_,i)=>{const t=-a*PI*3+i/8*z*PI*.8;return[0,Math.cos(t)*r,-Math.sin(t)*r]}),.022,18),k,0,HY,-.02]);
  if(h==1)H(1,.33,.78);
  if(h==2||h==4)b.push([shellG(.366,1.1,.34,.86),d,0,HY,-.02]);
  if(h==2){b.push([new T.SphereGeometry(.39,26,9,0,PI*2,0,PI*.44),c,0,HY,-.015],[cyl(.392,.398,.06,26),k,0,HY+.075,-.015],[even([[.035,0],[.03,.13],[.045,.2]],.02),k,0,HY-.06,.375]);ridge(.395,.03,.62)}
  if(h==3){H(.72,.37,.8);ridge();both(s=>b.push([cyl(.05,.05,.025,16),k,s*.382,HY+.01,-.02,0,0,PI/2]))}
  if(h==4){b.push([new T.SphereGeometry(.39,26,9,0,PI*2,0,PI*.45),c,0,HY,-.015],[cyl(.394,.4,.055,26),k,0,HY+.07,-.015]);for(let i=0;i<3;i++)b.push([new T.CylinderGeometry(.395+i*.055,.44+i*.055,.085,24,1,true,.85,PI*2-1.7),i%2?d:c,0,HY+.02-i*.075,-.02]);both(s=>b.push([pl([[0,-.02],[.13,.05],[.15,.15],[.02,.12]].map(([x,y])=>[x*s,y]),.02),k,s*.33,HY+.02,.24,0,s*.5,0]))}
  if(h==5){H(.95,.36,.78);b.push([frontG(.368,.95,.55,.84),d,0,HY-.01,-.012])}
  if(h==6){b.push([ball(.385,24),c,0,HY,-.015],[frontG(.391,1.02,.4,.54),0x14161e,0,HY,-.015],[frontG(.396,.95,.56,.86),k,0,HY,-.015],[frontG(.4,.6,.6,.84),c,0,HY,-.015]);both(s=>b.push([frontG(.398,.2,.445,.5),g,0,HY,-.015,0,s*.42,0]));ridge(.398,.1,1.05)}
  if(h==7){H(1.02,.33,.76,.38,null);b.push([cyl(.392,.392,.075,28),k,0,HY+.16,-.02]);for(let i=0;i<5;i++){const a=(i-2)*.42,v=i==2?.2:i%2?.13:.1;b.push([at(even([[.05,0],[.03,v*.5],[0,v]],.02),a,.385,HY+.19,.0),k,0,0,-.02])}b.push([gemG,g,0,HY+.165,.36,0,0,0,.05,.05,.06])}
  if(h==8){const B=[[0,.3],[.2,.3],[.27,.26],[.31,.03],[.36,0],[.56,-.03],[.6,-.015],[.58,.01],[.37,.03]].map(p=>new T.Vector2(...p));b.push([shellG(.365,1.1,.3,.72),d,0,HY,-.03],[new T.LatheGeometry(B.slice(1,7).reverse(),28),c,0,HY+.14,-.02,-.1],[new T.CircleGeometry(.205,20).rotateX(-PI/2),c,0,HY+.44,-.05,-.1],[new T.LatheGeometry([[.59,-.02],[.3,-.01]].map(p=>new T.Vector2(...p)),28),d,0,HY+.13,-.02,-.1],[cyl(.318,.328,.06,26),k,0,HY+.2,-.025,-.1]);b.splice(-2,1)}
  if(h==9)H(1,.33,.74,.375,null)},
 // 가슴: 1 조끼, 2 겹판, 3 흉갑, 4 영웅 흉갑, 5 긴 앞자락, 6 비늘, 7 엇깃
 torso(b,t,c,k,d){
  if(t==1)b.push([new T.CylinderGeometry(.262,.352,.55,24,1,true,.32,PI*2-.64),d,0,.8],[ring(.25,.028,22),k,0,1.065,0,PI/2],[box(.03,.5,.02),k,.1,.8,.312,-.15,.3],[box(.03,.5,.02),k,-.1,.8,.312,-.15,-.3]);
  if(t==2){for(let i=0;i<4;i++)b.push([cyl(.25+i*.024,.285+i*.028,.125,26),i%2?d:c,0,1.02-i*.112],[ring(.286+i*.028,.011,26),k,0,.958-i*.112,0,PI/2]);b.push([ring(.222,.032,20),k,0,1.085,0,PI/2])}
  if(t==3)chest(b,c,k);
  if(t==4){chest(b,c,k);b.push([cyl(.2,.315,.1,24),k,0,1.045,.01]);both(s=>b.push([bend(u=>.055*Math.sin(PI*(u*.85+.12)),u=>.07*u*u,8,.03,.34),k,s*.03,.72,.325,-.12,s<0?PI:0,-.42]))}
  if(t==5){b.push([pl([[-.15,.02],[.15,.02],[.19,-.74],[0,-.86],[-.19,-.74]],.012),k,0,1.03,.3,-.11],[pl([[-.125,0],[.125,0],[.155,-.72],[0,-.81],[-.155,-.72]],.012),c,0,1.025,.325,-.11],[ring(.228,.034,20),k,0,1.08,0,PI/2])}
  if(t==6){for(let i=0;i<4;i++)for(let j=0;j<11;j++){const a=(j-5+(i%2)*.5)*.33;if(Math.abs(a)<1.75)b.push([at(new T.CylinderGeometry(.062,.062,.02,8).rotateX(PI/2),a,.268+i*.022,.99-i*.1,-.15),(i+j)%3?c:d])}b.push([ring(.226,.034,20),k,0,1.08,0,PI/2])}
  if(t==7)both(s=>b.push([box(.085,.56,.03),s>0?k:d,s*.045,.86,s>0?.318:.3,-.15,0,s*.52]))},
 // 어깨: 1 둥근 덧댐, 2 겹어깨, 3 층층 어깨판, 4 위로 솟은 어깨, 5 털 어깨, 6 큰 둥근 어깨
 shoulder(b,s,c,k,d){
  if(s==1)pads(b,c,.15,k);if(s==2)pauld(b,c,k,.17);
  if(s==3)both(t=>{for(let i=0;i<3;i++)b.push([pl([[-.17,.045],[-.13,.065],[.13,.065],[.17,.045],[.18,-.06],[-.18,-.06]],.02),i%2?d:c,t*(.375+i*.035),1.09-i*.1,0,0,t*PI/2,0,1,1,1],[box(.33,.018,.05),k,t*(.38+i*.035),1.045-i*.1,0,0,PI/2]);b.push([ball(.13,14),c,t*.335,1.1,0,0,0,-t*.3,1,.55,1.25])});
  if(s==4)both(t=>b.push([ball(.155,16),c,t*.35,1.06,0,0,0,-t*.4,1.05,.72,1.05],[bend(u=>.1*(1-u)**.7+.004,u=>.16*u*u,9,.06,.42),c,t*.36,1.05,0,0,t<0?PI:0,-.95],[bend(u=>.035*(1-u)**.7,u=>.16*u*u,9,.09,.4),k,t*.37,1.055,0,0,t<0?PI:0,-.95],[ring(.15,.017,20),k,t*.365,1.02,0,PI/2,t*.45]));
  if(s==5){for(let i=0;i<22;i++){const a=i*PI/11,o=i%2;b.push([at(new T.ConeGeometry(.075,.24,5).rotateX(PI),a,.275+o*.035,1.02-o*.035,-.55),o?c:k])}b.push([new T.TorusGeometry(.235,.075,8,22),k,0,1.075,0,PI/2])}
  if(s==6)both(t=>b.push([ball(.2,18),c,t*.375,1.06,0,0,0,-t*.25,1,.92,1],[ring(.19,.022,24),k,t*.385,1.015,0,PI/2,t*.25],[cyl(.085,.085,.03,18),k,t*.565,1.09,0,0,0,PI/2-t*.15],[cyl(.055,.055,.045,18),d,t*.566,1.09,0,0,0,PI/2-t*.15]))},
 // 허리: 1 띠, 2 짧은 판 넷, 3 긴 앞뒤 자락, 4 판 치마, 5 긴 옷자락, 6 뾰족한 잎 치마
 waist(b,w,c,k,d){const S=(a,g,y=.58,r=.335,q=.28)=>b.push([at(g,a,r,y,q),c]);
  if(w)b.push([cyl(.338,.345,.085,26),w==1?k:d,0,.575]);
  if(w==1)b.push([ball(.06,10),k,.16,.575,.3],[pl([[-.04,0],[.04,0],[.06,-.3],[-.03,-.26]],.012),k,.17,.55,.33,-.12,0,.12],[pl([[-.035,0],[.035,0],[.03,-.22],[-.05,-.24]],.012),k,.13,.55,.345,-.12,0,-.2]);
  else if(w)b.push([cyl(.055,.055,.03,[20,6,8][w%3]),k,0,.575,.345,PI/2]);
  if(w==2)for(const a of[-1.25,-.42,.42,1.25])b.push([at(pl([[-.11,.02],[.11,.02],[.115,-.15],[0,-.22],[-.115,-.15]],.014),a,.34,.54,.3),c],[at(pl([[-.03,.01],[.03,.01],[.03,-.13],[0,-.17],[-.03,-.13]],.02),a,.352,.54,.3),k]);
  if(w==3)for(const a of[0,PI]){b.push([at(pl([[-.15,0],[.15,0],[.17,-.36],[0,-.44],[-.17,-.36]],.01),a,.335,.55,.1),k],[at(pl([[-.125,0],[.125,0],[.14,-.34],[0,-.4],[-.14,-.34]],.014),a,.345,.55,.1),c])}
  if(w==4)for(let i=0;i<8;i++){const a=i*PI/4+PI/8;for(let j=0;j<2;j++)b.push([at(pl([[-.115-j*.02,.06],[.115+j*.02,.06],[.13+j*.02,-.07],[-.13-j*.02,-.07]],.014),a,.35+j*.045,.49-j*.11,.35),j?d:c]);b.push([at(box(.27,.02,.05),a,.425,.315,.35),k])}
  if(w==5)b.push([new T.CylinderGeometry(.335,.49,.42,28,1,true),c,0,.36],[ring(.49,.022,30),k,0,.155,0,PI/2],[bare(new T.CylinderGeometry(.325,.478,.41,28,1,true).scale(-1,1,1)),d,0,.36]);
  if(w==6)for(let i=0;i<9;i++){const a=i*PI*2/9;b.push([at(pl([[-.11,.03],[.11,.03],[.12,-.1],[0,-.31],[-.12,-.1]],.014),a,.35,.53,.32),i%2?d:c])}},
 // 망토: 주름이 잡힌 천. 1 짧은 것, 2 긴 것
 cloak(b,n,c,k,d){if(!n)return;const L=n==1?.5:.9,W=n==1?.34:.5,nx=14,ny=8,q=[],F=(u,v)=>{const a=(u-.5)*2;return[a*lerp(.3,W,v),1.08-v*L,-.275-v*(n==1?.2:.32)-Math.cos(a*PI*2.5)*.028*v+Math.abs(a)**2.5*.1]};
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const a=F(i/nx,j/ny),e=F((i+1)/nx,j/ny),f=F((i+1)/nx,(j+1)/ny),g=F(i/nx,(j+1)/ny);for(const t of[[a,e,f],[a,f,g]])t.forEach(v=>q.push(...v))}
  const mk=o=>{const p=new Float32Array(o),g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(p,3));g.setIndex([...Array(p.length/3).keys()]);const h=g.toNonIndexed();h.computeVertexNormals();return h},r=[];for(let i=0;i<q.length;i+=9)for(const j of[0,2,1])r.push(q[i+j*3],q[i+j*3+1],q[i+j*3+2]+.014);
  b.push([mk(q),c],[mk(r),d],[tubeG([...Array(nx+1)].map((_,i)=>F(i/nx,1)),.016,28),k]);both(s=>b.push([cyl(.055,.055,.03,16),k,s*.2,1.06,.2,PI/2-.3,0,-s*.3]))},
 // 날개: f 깃털, b 박쥐 날개. s 크기
 wings(b,kind,c,e,s=1,ry=.35){const A={f:[[0,-.08],[.03,.14],[.18,.36],[.42,.52],[.72,.58],[1,.5],[.86,.36],[.92,.2],[.72,.18],[.74,0],[.55,.02],[.54,-.16],[.37,-.1],[.33,-.26],[.17,-.17]],b:[[0,-.06],[.1,.26],[.38,.6],[.52,.62],[1.02,.52],[.86,.32],[.84,.06],[.64,.16],[.52,-.12],[.35,.06],[.17,-.18]]}[kind];
  both(t=>{const P0=A.map(([x,y])=>[x*t*s,y*s]);b.push([pl(P0,.015),c,t*.12,.95,-.32,0,t*ry]);if(kind=='f')for(const z of[-.3,-.345])b.push([pl(P0.map(([x,y])=>[x*.68,y*.72+.05*s]),.005),e,t*.13,.95,z,0,t*ry]);else{for(const[x,y]of[[.98,.51],[.83,.1],[.53,-.06]])b.push([tubeG([[.1*t*s,.24*s,0],[.4*t*s,.56*s,0],[x*t*s,y*s,0]],.05*s+.01,8,5),e,t*.12,.95,-.32,0,t*ry]);b.push([tubeG([[0,-.05*s,0],[.1*t*s,.25*s,0],[.45*t*s,.62*s,0]],.055*s+.01,8,6),e,t*.12,.95,-.32,0,t*ry])}})},
 // 팔과 다리: 1 목장화와 팔목띠, 2 정강이받이와 팔받이, 3 무릎과 팔꿈치까지
 limbs(g,c,k,d){const A=[],G=[];if(g==1){A.push([cyl(.1,.088,.1,14),d,0,-.3,.045,-.35]);G.push([cyl(.122,.128,.17,14),d,0,-.31],[ring(.124,.02,16),k,0,-.225,0,PI/2])}
  if(g>1){A.push([cyl(.106,.086,.2,16),c,0,-.265,.035,-.32],[ring(.106,.014,16),k,0,-.172,.005,PI/2-.32],[ring(.089,.014,16),k,0,-.355,.065,PI/2-.32]);G.push([cyl(.132,.122,.25,16),c,0,-.25],[ring(.133,.016,18),k,0,-.13,0,PI/2],[box(.215,.1,.2),c,0,-.435,.125],[box(.22,.03,.21),k,0,-.475,.125])}
  if(g>2){A.push([ball(.088,12),k,0,-.14,-.04,0,0,0,1,1,.8],[cyl(.128,.12,.06,16),c,0,-.035]);G.push([ball(.088,12),k,0,-.1,.09,0,0,0,1,1.1,.7])}return[A,G]}};
/* 한 벌: 줄 글자는 차례로 투구, 가슴, 어깨, 허리, 망토, 팔다리, 윤기(m 온몸, k 테만, - 없음) */
function wearSet(A,l,q,R0,sy=l){const[H,t,s,w,m,g,z]=R0||A.r[l],[c,k,d=dim(c)]=q||A.p[l],X={c,k,d,g:q?.[3]||A.g?.[l]||0xffe98a};if(z=='m'||q&&!R0)shiny(c,k,d);else if(z=='k')shiny(k);const[arm,leg]=KIT.limbs(+g,c,k,d);
 return{head:+H==6||A.hid?.includes(sy)?'helm':0,nose:+H==5,skin:A.sk||ASKIN,hand:+g>2?d:null,cloth:c,arm:A.ac?.[l]??c,trim:A.lc?.[l]??d,more:arm,leg,extra(b){KIT.head(b,+H,c,k,d,X.g);KIT.torso(b,+t,c,k,d);KIT.shoulder(b,+s,c,k,d);KIT.waist(b,+w,c,k,d);const cc=A.cc?.[l]??d;KIT.cloak(b,[0,1,2,0,0,2,2][m],cc,k,dim(cc,.7));if(m>2)KIT.wings(b,m%2?'f':'b',c,k,.85);if(sy<11)A.f(b,sy,X)}}}
/* 제작자가 꾸민 갑옷: 열 글자(data/design.js)대로 조각을 맞춘다 */
const ARB={id:'base',n0:'낡은 앞치마',p:[[0x3f7fc9,0xfff1d6],[0x8a5a34,0x4a2c1a],[0x8996a1,0xcfd9e2],[0x6b4a34,0xc9ccd4],[0xb8c4d0,GOLDF,0xa82636],[0xc98f3e,GOLDL,0x9a1c28],[0xa81c28,GOLDF,0x23202a],[0x1f2030,0xa81c28],[0xf0cb6a,0xfffaf0,0x2f6f94],[0x34304a,0xa79cc0,0x4a2060],[0xe9edf2,GOLDF,0x1f6a70]],r:['8000000-','1100010-','3600010-','2150020-','3322220m','3323220m','4334020k','5700010-','3322320m','6322230m','6322030m'],f:()=>{}};
const arSet=id=>id=='base'?ARB:ASET.find(a=>a.id==id),arVl=t=>t>AMAX?[10,8,9,7,6][(t-AMAX)%5]:t,arPal=(id,t)=>{if(t<=AMAX)return arSet(id).p[t];const e=evoOf(t-AMAX);return[e.m,id=='steel'?SILV:e.k]};
const arBase=(id,t)=>{const r=arSet(id).r[arVl(t)];return r.slice(0,6)+(id=='base'?'b':arVl(t).toString(36))+'ccc'};
function arLook(id,t,code){const n=[...code].map(x=>parseInt(x,36)),A=arSet(id),l=arVl(t),p=arPal(id,t),c=n[7]>11?p[0]:DCM[n[7]][1],k=n[8]>11?p[1]:DCK[n[8]][1],g=n[9]>11?0:DCG[n[9]][1];return wearSet({...A,ac:n[7]>11?A.ac:0,lc:n[7]>11?A.lc:0,cc:n[7]>11&&t<=AMAX?A.cc:0},l,[c,k,n[7]>11&&p[2]||dim(c),g],n.slice(0,6).join('')+(l>3||t>AMAX?'m':'-'),n[6])}
const arKeys=[],arRig=(id,t,code)=>{const k='armor:'+id+'~'+t+code,i=arKeys.indexOf(k);if(i>=0)arKeys.splice(i,1);arKeys.push(k);const r=rig(k,arLook(id,t,code));
 // 꾸미는 동안 쌓인 안 쓰는 모양은 치운다
 if(arKeys.length>40){const q=arKeys.shift(),o=rigs[q];delete rigs[q];if(o)[o.b,o.A,o.L].forEach(g=>g?.dispose())}return r};
