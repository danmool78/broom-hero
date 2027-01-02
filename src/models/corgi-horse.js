/* ───────── 웰시코기와 말 ─────────
   코기는 강화할수록 갑옷을 갖춰 입고, 말은 안장부터 마갑까지 갖춘다. 단계마다 조각이 다르다.
   다리는 따로 움직이므로 [몸, 날개 없음, [다리들]] 로 돌려준다. +11 위로는 주제 색(evoParts)의 갑옷을 입는다 */
const BRZ=0xb9793f,IRN=0x66758c;shiny(BRZ,IRN);
const capG=(r,t=.5,a=28)=>new T.SphereGeometry(r,a,10,0,PI*2,0,PI*t);
// 갑옷 단계표. back 등판, neck 목가리개, helm 투구, leg 다리받이, seg 겹판, pauld 어깨판, cape 망토, crest 1 깃털 2 날개 3 긴 깃털 4 왕관
const CGA=[{},{scarf:1},{strap:1},{vest:1,cap:1},{back:1,neck:1},{back:1,neck:1,helm:1},{back:1,neck:1,helm:1,leg:1},{back:1,neck:1,helm:1,leg:1,cape:1},{back:1,neck:1,helm:1,leg:1,seg:1,crest:1},{back:1,neck:1,helm:1,leg:1,cape:1,crest:2},{back:1,neck:1,helm:1,leg:1,seg:1,pauld:1,crest:3},{back:1,neck:1,helm:1,leg:1,seg:1,pauld:1,cape:1,gem:1,crest:4}];
// 꾸민 모자, 목, 등이 들어갈 자리의 원래 조각은 뺀다
const trimPet=(a,X)=>{const A={...a};if(X?.hat)A.crest=A.cap=0;if(X?.hat==1)A.helm=0;if(X?.neck)A.scarf=A.neck=0;if(X?.back)A.cape=A.wing=A.bag=0;if(X?.back==2)A.rump=0;return A};
function corgiParts(q,ev,X){const A=trimPet(CGA[q],X),C=X?.fur||0xd98b45,W=0xfff4e2,N=0x1b1020,[m,k,h]=ev||(q<4?[0x8a5a34,0xe3b552,q==1?0x2f6fd0:0xc2303c]:q<6?[IRN,0xe3b552,0x2f6b4a]:q<9?[SILV,0x4f78b8,0x27407f]:[GOLDF,0xfff6e0,0x962338]).map((c,i)=>i==2&&X?.h||i==0&&X?.m||i==1&&X?.m&&(X.m==GOLDF?0xfff6e0:GOLDF)||c),p=[],both=f=>[-1,1].forEach(f);
 // 몸: 길고 낮은 식빵 몸, 하얀 가슴과 양말, 복슬복슬한 엉덩이
 p.push([ball(.27,22),C,0,.42,-.02,0,0,0,.95,.88,1.55],[ball(.235,20),W,0,.38,.13,0,0,0,.95,.86,1.3],[ball(.17,16),W,0,.45,.34,0,0,0,1,1.1,.8],[ball(.065,12),C,0,.58,-.43]);both(s=>p.push([ball(.15,16),W,s*.085,.38,-.33,0,0,0,.9,1,.8]));
 p.push([ball(.25,24),C,0,.83,.4,0,0,0,1.06,.95,.95],[ball(.125,18),W,0,.755,.6,0,0,0,1.05,.8,1.2],[ball(.1,16),W,0,.91,.575,-.35,0,0,.5,1.5,.6],[ball(.045,12),N,0,.8,.745,0,0,0,1.15,.85,.9],[ball(.05,12),0xf08a96,0,.69,.685,.3,0,0,.75,.35,1.1]);
 both(s=>p.push([ball(.115,16),W,s*.14,.755,.5],[ball(.042,12),N,s*.115,.865,.605],[ball(.014,8),0xffffff,s*.105,.882,.642],[cone(.115,.34,18),C,s*.17,1.13,.35,0,0,-s*.22,1,1,.5],[cone(.07,.23,14),0xf3b9a8,s*.168,1.11,.385,.05,0,-s*.22,1,1,.4]));
 if(q==0&&!X?.neck)p.push([ring(.185,.028,26),0xc2303c,0,.6,.33,PI/2-.55],[ball(.045,12),GOLDF,0,.52,.5]);
 if(A.scarf)p.push([ring(.185,.04,26),h,0,.6,.33,PI/2-.55],[pl([[-.17,0],[.17,0],[0,-.24]],.025),h,0,.58,.5,-.25]);
 if(A.strap){for(const z of[.16,-.14])p.push([ring(.25,.024,28),m,0,.42,z]);p.push([ring(.185,.03,26),m,0,.6,.33,PI/2-.55],[box(.05,.03,.32),m,0,.665,.01],[ball(.04,10),k,0,.53,.5]);both(s=>p.push([box(.09,.17,.22),m,s*.3,.45,-.03],[box(.1,.06,.23),dim(m,.7),s*.305,.53,-.03],[ball(.02,8),k,s*.36,.51,-.03]))}
 const shell=(c,z,r,l,e)=>p.push([capG(r,.52),c,0,.425,z,0,0,0,1,.93,l],[ring(r,.016,30),e,0,.415,z,PI/2,0,0,1,l,1]);
 if(A.vest){shell(m,-.03,.285,1.25,k);p.push([ring(.185,.03,26),m,0,.6,.33,PI/2-.55],[ball(.04,10),k,0,.53,.5])}
 if(A.cap)p.push([capG(.262,.36),m,0,.845,.39,-.12,0,0,1.05,1,1],[ring(.24,.016,28),k,0,.94,.38,PI/2-.12]);
 if(A.back){shell(m,-.03,.29,1.35,k);if(A.seg)for(const z of[-.3,-.16,-.02])p.push([new T.TorusGeometry(.285-(z<-.2?.035:0),.017,6,20,PI),k,0,.43,z]);else p.push([box(.03,.02,.5),k,0,.69,-.05])}
 if(A.neck)p.push([ring(.19,.05,28),m,0,.6,.31,PI/2-.55],[ring(.215,.016,28),k,0,.575,.33,PI/2-.55],[pl([[-.13,.05],[.13,.05],[.1,-.1],[0,-.2],[-.1,-.1]],.035),m,0,.49,.475,-.22],[A.gem?ball(.05,14):starG(.05,.5,4,.03),A.gem?0x6ad0ff:k,0,.47,.5,-.22]);
 if(A.helm){p.push([capG(.272,.37),m,0,.845,.39,-.1,0,0,1.06,1,1],[ring(.252,.018,30),k,0,.945,.38,PI/2-.1],[pl([[-.045,.03],[0,.075],[.045,.03],[0,-.06]],.03),k,0,.985,.615,-.5]);both(s=>p.push([ball(.05,12),k,s*.255,.88,.4]))}
 if(A.pauld)both(s=>p.push([capG(.13,.5),m,s*.22,.5,.2,0,0,-s*.75,1,.9,1.1],[ring(.13,.014,20),k,s*.22,.5,.2,PI/2,-s*.75]));
 if(A.cape)p.push([bare(new T.SphereGeometry(.315,20,10,PI,PI*2,0,PI*.5)),h,0,.44,-.1,0,0,0,1,.95,1.35],[ring(.17,.02,22),k,0,.645,.17,PI/2-.8]);
 if(A.crest==1)for(let i=0;i<5;i++)p.push([ball(.055-.004*i,12),h,0,1.13-.028*i*i*.45,.44-i*.085,0,0,0,.6,1.3,1]);
 if(A.crest==2)both(s=>{for(let i=0;i<3;i++)p.push([ball(.1-.015*i,12),0xfffdf5,s*(.29+.02*i),.98+.06*i,.33-.07*i,.7,0,-s*.25,.25,1.5,.55])});
 if(A.crest==3)for(let i=0;i<6;i++)p.push([ball(.075-.005*i,14),i%2?k:h,0,1.17+.03*Math.sin(i*.6)-.012*i*i*.4,.47-i*.09,-.15*i,0,0,.5,1.6,.9]);
 if(A.crest==4)p.push([cyl(.1,.085,.06,20),k,0,1.11,.38],...[...Array(5)].map((_,i)=>[cone(.026,.09,8),k,Math.sin(i*1.257)*.085,1.17,.38+Math.cos(i*1.257)*.085]),[ball(.028,10),0xd8344a,0,1.12,.475]);
 const leg=(f)=>{const a=[[cyl(.066,.058,.2,14),f?W:C,0,-.1,0],[ball(.072,14),W,0,-.2,.025,0,0,0,1,.65,1.25]];if(A.leg)a.push([cyl(.08,.072,.1,16),m,0,-.1,0],[ring(.08,.012,16),k,0,-.055,0,PI/2]);return geo(a)};
 return[geo(p),null,[[-.13,.25,.24,leg(1)],[.13,.25,.24,leg(1)],[-.13,.25,-.26,leg(0)],[.13,.25,-.26,leg(0)]]]}
// 말: 안장 → 고삐와 가방 → 가슴판, 이마판, 목판, 엉덩이판
const HSA=[{},{sad:1},{sad:1,bri:1,bag:1},{sad:1,bri:1,cloth:1},{sad:1,bri:1,cloth:1,belt:1},{sad:1,bri:1,cloth:1,belt:1,fore:1},{sad:1,bri:1,cloth:1,chest:1,fore:1},{sad:1,bri:1,cloth:1,chest:1,fore:1,neck:1},{sad:1,bri:1,cloth:1,chest:1,fore:1,neck:1,rump:1},{sad:1,bri:1,cloth:1,chest:1,fore:1,crest:1,shoe:1},{sad:1,bri:1,cloth:1,chest:1,fore:1,neck:1,rump:1,crest:1,shoe:1},{sad:1,bri:1,cloth:1,chest:1,fore:1,neck:1,rump:1,crest:1,shoe:1,wing:1}];
function horseParts(q,ev,X){const A=trimPet(HSA[q],X),st=q/3|0,C=X?.fur||(ev?ev[3]:[0xa9703f,0x74482a,0xaab2c0,0xf4efe6][st]),M=X?.fur?(_c.set(X.fur).getHSL({}).l<.45?0xf0dcb0:dim(X.fur,.45)):ev?ev[2]:[0xf0dcb0,0x2b1d22,0x4a5264,0xe6c46a][st],N=0x1b1020,L=0x6b4028,[m,k,h]=ev||(q<6?[BRZ,GOLDF,0x2f6b4a]:q<9?[SILV,0x4f78b8,0x27407f]:[GOLDF,0xfff6e0,0x962338]).map((c,i)=>i==2&&X?.h||i==0&&X?.m||i==1&&X?.m&&(X.m==GOLDF?0xfff6e0:GOLDF)||c),mz=dim(C,.82),p=[],both=f=>[-1,1].forEach(f);
 p.push([ball(.34,26),C,0,.92,-.02,0,0,0,.86,.9,1.6],[ball(.29,22),C,0,.96,.32,0,0,0,.95,1.05,.95],[ball(.31,22),C,0,.97,-.36,0,0,0,.97,1,.95],[cyl(.135,.235,.66,22),C,0,1.28,.56,.6],[ball(.175,22),C,0,1.56,.78,.55,0,0,.88,1,1.2],[ball(.125,20),mz,0,1.43,.99,.55,0,0,.95,.9,1.35]);
 both(s=>p.push([ball(.036,12),N,s*.14,1.6,.85],[ball(.012,8),0xffffff,s*.155,1.615,.875],[ball(.018,8),N,s*.055,1.43,1.13],[cone(.05,.17,14),C,s*.085,1.77,.7,-.15,0,-s*.15,1,1,.6]));
 // 갈기와 꼬리는 한 덩어리로 흐르게 한다
 p.push([tubeG([[0,1.76,.74],[0,1.68,.57],[0,1.48,.42],[0,1.27,.26]],.085,18,10),M,0,0,0,0,0,0,.75,1,1],[ball(.075,14),M,0,1.72,.84,.6,0,0,.75,.6,1.5],[tubeG([[0,1.12,-.62],[0,1.13,-.78],[0,.95,-.92],[0,.68,-.94]],.085,18,10),M],[ball(.085,14),M,0,.66,-.94,.05,0,0,1,1.9,1]);
 const drape=(c,r,l,z,t,e)=>p.push([capG(r,t),c,0,.94,z,0,0,0,.95,.98,l],[ring(r*Math.sin(PI*t),.016,32),e,0,.94+Math.cos(PI*t)*r*.98,z,PI/2,0,0,.95,l,1]);
 if(!A.sad)drape(X?.h||0xc2303c,.345,.75,-.03,.42,0xfff1d6);
 if(A.cloth)drape(h,.352,A.rump?1:1.25,-.06,.52,k);
 if(A.sad){p.push([ball(.2,20),L,0,1.24,-.05,0,0,0,1.05,.35,1.25],[ball(.12,16),L,0,1.3,.13,0,0,0,1,.75,.4],[ball(.15,16),L,0,1.31,-.25,0,0,0,1.1,.75,.35],[ring(.318,.022,30),L,0,.93,-.03]);both(s=>p.push([box(.02,.34,.05),L,s*.335,.98,.02],[ring(.06,.016,16),k,s*.35,.77,.02,0,PI/2]))}
 if(A.bri){p.push([ring(.132,.018,22),L,0,1.455,.955,.55],[ring(.178,.018,24),L,0,1.6,.74,-.5]);both(s=>p.push([tubeG([[s*.125,1.45,.97],[s*.2,1.35,.6],[s*.1,1.33,.18]],.014,16,6),L],[ball(.03,10),k,s*.13,1.455,.95]))}
 if(A.bag)both(s=>p.push([box(.12,.24,.26),0x8a5a34,s*.34,1,-.36],[box(.13,.08,.27),L,s*.345,1.1,-.36],[ball(.022,8),k,s*.41,1.07,-.36]));
 if(A.belt)p.push([ring(.3,.03,30),L,0,1,.33,PI/2-.9],[starG(.07,.5,4,.03),k,0,.9,.6,.2]);
 if(A.chest)p.push([frontG(.325,1.25,.3,.72),m,0,.98,.33,0,0,0,.95,1,.95],[pl([[0,.1],[.07,0],[0,-.14],[-.07,0]],.03),k,0,1,.632,.1]);
 if(A.fore)p.push([pl([[-.06,.17],[.06,.17],[.075,.02],[.045,-.17],[0,-.22],[-.045,-.17],[-.075,.02]],.03),m,0,1.62,.965,-.72],[ball(.03,12),k,0,1.67,.945]);
 if(A.neck)for(let i=0;i<4;i++)p.push([new T.TorusGeometry(.155+i*.027,.034,8,22,PI*1.3),i%2?k:m,0,1.5-i*.115,.72-i*.08,PI/2-.95,0,-PI*.15+PI]);
 if(A.rump)p.push([capG(.335,.46),m,0,.97,-.36,-.25,0,0,.97,1,.97],[box(.035,.025,.4),k,0,1.3,-.4,-.25]);
 if(A.crest)for(let i=0;i<5;i++)p.push([ball(.055-.004*i,12),h,0,1.9-.016*i*i,.75-i*.075,0,0,0,.55,1.5,1]);
 if(A.wing)both(s=>{for(let i=0;i<5;i++){const a=-.35-i*.3,L=.4-.035*i;p.push([ball(1,14),i%2?0xe9eef6:0xfffdf5,s*(.37+.012*i+.1*Math.cos(a)),1.1+Math.cos(a)*L,-.3+Math.sin(a)*L,a,0,-s*.22,.03,L,.085])}p.push([ball(.075,14),k,s*.35,1.1,-.3,0,0,0,.6,1,1])});
 const leg=f=>{const a=[[cyl(.105,.068,.4,16),C,0,-.16,0],[ball(.07,14),C,0,-.36,0],[cyl(.058,.055,.3,14),st==0||st==3&&!ev?0xfff8ec:dim(C,.7),0,-.5,0],[cyl(.064,.085,.11,16),A.shoe?k:0x3a2c2a,0,-.69,.01]];if(A.shoe)a.push([cyl(.085,.072,.16,16),m,0,-.5,0],[ring(.084,.012,18),k,0,-.42,0,PI/2]);return geo(a)};
 return[geo(p),null,[[-.16,.745,.32,leg(1)],[.16,.745,.32,leg(1)],[-.17,.745,-.38,leg(0)],[.17,.745,-.38,leg(0)]]]}
// 코기와 말의 몸을 만든다. l 강화 단계
function petTwo(id,l){const code=dsOf('pet:'+id,l),X=code&&petCode(code),O=Math.max(0,l-11),ev=O&&!X&&evoParts(O),q=X?X.q:O?6+O%6:l,key=id+(X?'#'+code:l),P0=petGeo[key]??=(()=>{const c=ev&&[ev.m,ev.k,ev.g,O%2?0x3a3442:0xf1ece4];if(ev)shiny(ev.m,ev.k);const r=(id=='dog'?corgiParts:horseParts)(q,c,X);if(X){const g=petGear(id,X,X.m||GOLDF,X.h||0xc2303c);if(g.length)r[0]=both2(r[0],geo(g))}return r})(),g=new T.Group,b=new T.Group;petOld(key);b.add(mesh(P0[0]));g.add(b);g.wg=[];g.lg=P0[2].map(([x,y,z,G])=>{const h=new T.Group;h.position.set(x,y,z);h.add(mesh(G));b.add(h);return h});b.scale.setScalar(id=='dog'?O?1.35:.95+l*.03:1+Math.min(l,11)*.008);g.b=b;g.pid=id;g.lv=l;g.t=rnd(9);return g}
// 두 모양을 하나로 붙인다. geo 가 만든 것이라 속성이 같다
function both2(a,b){const g=new T.BufferGeometry;for(const k in a.attributes){const x=a.attributes[k],y=b.attributes[k],r=new x.array.constructor(x.array.length+y.array.length);r.set(x.array);r.set(y.array,x.array.length);g.setAttribute(k,new T.BufferAttribute(r,x.itemSize,x.normalized))}a.dispose();b.dispose();return g}
// 다리 움직임: 걷는 세기 k. 말이 빨리 달리면 앞다리와 뒷다리가 짝을 지어 뛴다
const petLegs=(g,k,run)=>g.lg?.forEach((h,i)=>h.rotation.x=Math.sin(g.t*(g.pid=='dog'?17:run?13:10)+(run?i<2?i*.5:PI+i*.5:i==0||i==3?0:PI))*k);
