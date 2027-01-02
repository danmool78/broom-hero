/* ───────── 무기 모양: 빗자루에서 시작해 조금씩 변한다 (손잡이가 원점, 위가 끝) ───────── */
const WOOD=0xa8693a,DARK=0x6b3d22,STRAW=0xe8b848,STEEL=0xcfd9e2,IRON=0x7d8a96,GOLDC=0xecb844;
function bristles(y,c,c2){const a=[];for(let i=0;i<14;i++){const t=i/14*PI*2,r=i%2?.11:.17;a.push([cone(.055,.62,5),i%3?c:c2,Math.cos(t)*r,y,Math.sin(t)*r*.6,Math.sin(t)*.22+PI,0,Math.cos(t)*.3])}return a}
const sides2=f=>[-1,1].forEach(f),weaponGeo=[];let curP='vib';const pal=l=>l==MAX?POW[curP]:TI[l];
function buildWeapon(l){const p=[],g=[],stick=(len,c=WOOD,r=.045)=>p.push([cyl(r,r,len),c,0,len/2-.35]);
 if(l<=3){stick(1.55,l?DARK:WOOD);p.push([cyl(.07,.19,.24,10),l?IRON:DARK,0,1.22,0,PI,0,0,1,1,.7],...bristles(1.6,STRAW,0xc98f2e));
  if(l)p.push([cyl(.2,.2,.07,12),STEEL,0,1.36,0,0,0,0,1,1,.7],[ball(.07),STEEL,0,-.36]);else p.push([ring(.17,.025),0xc3263f,0,1.4,0,PI/2,0,0,1,.7,1]);
  if(l==2)for(let i=0;i<10;i++){const t=i/10*PI*2;p.push([cone(.04,.3,5),STEEL,Math.cos(t)*.26,1.45+i%3*.14,Math.sin(t)*.2,0,-t,-PI/2])}
  if(l==3)p.push([plate([[-.15,0],[0,.75],[.15,0],[0,-.12]],.04),STEEL,0,1.75],[cyl(.2,.2,.07,12),STEEL,0,1.48,0,0,0,0,1,1,.7])}
 if(l==4){stick(1.9,DARK,.05);p.push([box(.7,.1,.1),IRON,0,1.55],[ball(.08),STEEL,0,-.38]);for(const x of[-.3,0,.3])p.push([cyl(.035,.05,.5),STEEL,x,1.8],[cone(.09,.28,4),STEEL,x,x?2.13:2.2])}
 const sword=(w,h,c,gc,hc,gm,l0=6)=>{gripF(p,hc,gc,-.24,.24,.048);p.push([ball(.07,10),gc,0,-.3],[blade(l0,w,h),c,0,.3]);sides2(s=>p.push([bend(u=>.045*(1-u*.65),u=>(l0==6?.02:.16)*u*u,7,.045,w*2.6),gc,0,.27,0,0,s<0?PI:0,-PI/2+.08]));medal(p,0,.27,0,.08,gm,{k:gc})};
 if(l==5){stick(1.8,DARK,.05);sides2(s=>p.push([crescent(.5,.36,.03,s,1.15),STEEL,s*.05,1.3],[crescent(.34,.24,.06,s,1.15,.03),IRON,s*.05,1.3]));p.push([cyl(.08,.08,.36,10),IRON,0,1.3],[even([[.05,0],[.07,.08],[0,.3]],.04),STEEL,0,1.52],[ball(.07),IRON,0,-.36],[cyl(.058,.058,.05,10),IRON,0,.3])}
 if(l==6){sword(.13,1.5,0xe9eff5,GOLDC,0x1f3d70,0x3f7fc8);p.push([even([[.03,0],[.03,.8],[0,.95]],.064),0xb3c3d2,0,.4])}
 if(l==7){shiny(0x43302f,0xb5633a);sword(.17,1.45,0x43302f,0xb5633a,0x241a1c,0xff9a4a,7);g.push([even([[.022,0],[.03,.3],[.014,.6],[.02,.9],[0,1.15]],.085),0xff9a4a,0,.42])}
 if(l==8){shiny(0xa82636);p.push([cyl(.062,.062,2.1,14),0xa82636,0,.7]);for(const y of[-.28,1.68])p.push([cyl(.085,.085,.34,16),GOLDC,0,y],[cyl(.097,.097,.04,16),GOLDL,0,y-.17],[cyl(.097,.097,.04,16),GOLDL,0,y+.17],[cyl(.09,.09,.03,16),0xa82636,0,y]);p.push([ball(.085,12),GOLDL,0,1.87,0,0,0,0,1,.5,1]);for(const y of[.1,.4,1,1.3])p.push([cyl(.068,.068,.025,14),GOLDC,0,y]);g.push([cyl(.0655,.0655,.03,16),0xa8f0ff,0,1.45],[cyl(.0655,.0655,.03,16),0xa8f0ff,0,-.05])}
 if(l==9){shiny(0x8c2036,0xd9b98a);sword(.155,1.6,0x8c2036,0xd9b98a,0x2a0f18,0xffe08a,9);g.push([even([[.014,0],[.018,.5],[0,1.3]],.082),0xffb4c0,0,.5]);p.push([even([[.06,0],[.075,.1],[0,.34]],.075),0xd9b98a,0,.32])}
 if(l>9){const H=l==11,Q=H?POW[curP]:{g:0x9af0ff,h:0xf3ebdc,m:0xf0cb6a,k:GOLDC};shiny(Q.g,Q.m,Q.k);poleF(p,Q.h,Q.k,-.42,1.32,.046,3);p.push([cyl(.075,.16,.24,H?8:18),Q.k,0,1.42,0,PI],[cyl(.17,.17,.035,H?8:18),Q.m,0,1.54],[cyl(.11,.11,.03,H?8:18),Q.m,0,1.38]);for(let i=0;i<17;i++){const a=i*2.4,r0=.015+i*.0078;p.push([bend(u=>.045*(1-u*.8),u=>.1*u*u,5,.035,.78-(i%3)*.05),i%3==1?Q.k:Q.m,Math.sin(a)*r0*1.1,1.5,Math.cos(a)*r0,0,a-PI/2,-.1-r0*1.5])}
  for(const z of[-1,1])medal(p,0,1.44,z*.11,.1,Q.g,{k:H?Q.k:GOLDL,n:H?8:20,two:0,ry:z<0?PI:0});sides2(s=>{for(let i=0;i<(H?2:3);i++)p.push([bend(u=>.05*Math.sin(PI*(u*.94+.05)),u=>(H?.05:.13)*u*u,7,.03,.44-i*.1),H?Q.k:0xfffaf0,s*.1,1.4-i*.03,0,0,s<0?PI:0,-(.75+i*.38)])});g.push([cyl(.0505,.0505,.02,12),Q.g,0,.18],[cyl(.0505,.0505,.02,12),Q.g,0,.72],[cyl(.172,.172,.012,H?8:18),Q.g,0,1.565])}
 return[geo(p),g.length?geo(g):null]}

function weapon(l,pw=pOf('broom')){let q;if(l==MAX){curP=pw;q=shopGeo['broom11'+pw]??=buildWeapon(l)}else q=weaponGeo[l]??=buildWeapon(l);const o=new T.Group;o.add(mesh(q[0]));if(q[1])o.add(mesh(q[1],glowMat));return o}
// 단계마다 다른 장식 문양
function emblem(l,q,Q,x,y,z,a=1){const{m,k,g}=pal(l),r=.15*a;shiny(k,g);
 if(l<3)q.push([cyl(r*.8,r*.8,.05,[4,10,6][l]),k,x,y,z,PI/2],[cyl(r*.45,r*.45,.07,[4,10,6][l]),l?m:DARK,x,y,z,PI/2]);
 else medal(q,x,y,z,r,g||[0xb0643a,0xaebccb,0x3f7fc8,0xc8323f][l-3],{k:l==10||l==4?k:l>5&&l<10?k:k,n:[18,4,8,20,6,4,20,24,6][l-3],pts:[0,4,0,0,0,4,0,8,6][l-3]})}
const sidesOf=f=>[-1,1].forEach(f);
