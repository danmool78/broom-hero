/* ───────── 제작자가 꾸민 펫과 말 ─────────
   일곱 글자(data/design.js 의 DPP)대로 모습, 모자, 목, 등, 색을 맞춘다.
   PAT: 펫마다 붙일 자리. h 머리 위 [y,z,크기], n 목 [y,z,둘레,기울기], b 등 [y,z,옆 너비,크기], up 은 서 있는 펫 */
const PAT={dog:{h:[1.07,.38,1],n:[.6,.33,.188,PI/2-.55],b:[.6,-.02,.2,1]},horse:{h:[1.72,.72,.85],n:[1.2,.5,.215,.6-PI/2],b:[1.1,-.3,.34,1.35]},owl:{h:[.92,.02,1.15],n:[.72,.02,.3,PI/2],b:[.62,-.24,.16,1],up:.33},fairy:{h:[1.03,-.03,.8],n:[.62,0,.13,PI/2],b:[.56,-.1,.08,.95],up:.21},fox:{h:[.95,.36,.95],n:[.57,.25,.19,PI/2-.4],b:[.6,-.05,.2,1]},dragon:{h:[1.16,.42,.9],n:[.78,.28,.16,PI/2-.5],b:[.68,-.1,.2,1.1]}};
// 글자를 풀어 낸다. 색이 c 면 0(원래 색)
function petCode(c){const n=[...c].map(x=>parseInt(x,36)),pick=(L,i)=>i>11?0:L[i][1];return{q:n[0],hat:n[1],neck:n[2],back:n[3],fur:pick(DCM,n[4]),m:pick(DCK,n[5]),h:pick(DCM,n[6])}}
// 모자, 목, 등의 장식 조각들. m 쇠붙이, h 천
function petGear(id,X,m,h){const A=PAT[id],p=[],both=f=>[-1,1].forEach(f),k=m==GOLDF?0xfff6e0:GOLDF,G=(g,c,x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>{const[Y,Z,s]=A.h;p.push([g,c,x*s,Y+y*s,Z+z*s,rx,ry,rz,sx*s,sy*s,sz*s])};shiny(m);
 if(X.hat==2){G(cyl(.13,.11,.075,24),m,0,.035,0);for(let i=0;i<6;i++){const a=i*PI/3;G(cone(.032,.1,10),m,Math.sin(a)*.108,.11,Math.cos(a)*.108);G(ball(.016,8),k,Math.sin(a)*.108,.165,Math.cos(a)*.108)}G(ball(.032,12),0xd8344a,0,.035,.122)}
 if(X.hat==3){G(cyl(.035,.05,.07,14),m,0,.02,0);for(let i=0;i<5;i++)G(ball(.075-.006*i,14),i%2?0xfffdf5:h,0,.15-.012*i*i,.07-i*.085,-.16*i,0,0,.5,1.5,.9)}
 if(X.hat==4)both(s=>{for(let i=0;i<4;i++){const a=.15+i*.42,L=.15-.017*i;G(ball(1,12),0xfffdf5,s*(.17+.01*i),.0+Math.cos(a)*L,-.03-Math.sin(a)*L,-a,0,-s*.3,.02,L,.045)}G(ball(.035,12),m,s*.17,0,-.03)});
 if(X.hat==5){G(cyl(.25,.25,.022,30),h,0,.01,0);G(ring(.155,.022,26),m,0,.045,0,PI/2);G(cone(.165,.3,26),h,0,.15,0);G(cone(.1,.24,22),h,0,.29,-.045,-.5);G(cone(.052,.17,18),h,0,.385,-.13,-1.15);G(ball(.032,12),m,0,.42,-.2)}
 if(X.hat==6){both(s=>{G(ball(.1,16),h,s*.1,.06,.03,0,0,s*.35,1.1,.72,.45);G(ball(.045,12),dim(h,.75),s*.08,.06,.065,0,0,s*.35,1,.6,.3)});G(ball(.042,12),dim(h,.8),0,.055,.05)}
 if(X.hat==7)for(let j=0;j<5;j++){const a=-1.25+j*.625,x=Math.sin(a)*.17,z=Math.cos(a)*.13-.03,c=j%2?0xfffdf5:h;for(let i=0;i<5;i++)G(ball(.03,10),c,x+Math.sin(i*1.257)*.034,.03+Math.cos(i*1.257)*.034,z+.01,0,a,0,1,1,.6);G(ball(.022,10),0xffd35c,x+Math.sin(a)*.018,.03,z+.03)}
 if(X.hat==8)G(cone(.05,.3,20),m,0,.1,.1,.55);
 if(X.hat==9){G(tubeG([[0,-.02,0],[.01,.07,.01],[0,.14,0]],.016,10,8),0x3f8a4a,0,0,0);both(s=>G(ball(.07,14),0x62b35a,s*.065,.16,0,0,0,s*.45,1,.4,.6))}
 const[ny,nz,nr,nt]=A.n,fx=ny-.07,fz=nz+nr*(id=='horse'?.9:1)+.035,band=(c,t=.03)=>p.push([ring(nr,t,30),c,0,ny,nz,nt]);
 if(X.neck==2){band(h);p.push([ball(.055,16),m,0,fx-.02,fz],[ring(.055,.01,18),dim(m,.7),0,fx-.02,fz,PI/2],[ball(.014,8),0x2b1d22,0,fx-.055,fz+.035])}
 if(X.neck==3){band(h,.042);p.push([pl([[-.14,0],[.14,0],[0,-.2]],.025),h,0,fx+.02,fz-.01,-.25])}
 if(X.neck==4){band(dim(h,.75),.022);both(s=>p.push([ball(.075,16),h,s*.075,fx,fz,0,0,s*.25,1.1,.8,.45]));p.push([ball(.035,12),dim(h,.75),0,fx,fz+.02])}
 if(X.neck==5){band(m,.018);p.push([starG(.075,.48,5,.035),m,0,fx-.03,fz,-.1])}
 if(X.neck==6){band(h,.062);p.push([ball(.06,14),h,.07,fx-.09,fz-.03,0,0,.15,.8,2,.5],[ball(.05,12),0xfffdf5,.082,fx-.17,fz-.03,0,0,.15,.95,.45,.6])}
 const[by,bz,bw,bs]=A.b;
 if(X.back==2){if(A.up)p.push([bare(new T.SphereGeometry(A.up*1.16,22,12,PI,PI,PI*.2,PI*.55)),h,0,by-.06,bz*.2,0,0,0,1,1.25,1],[ring(nr*1.02,.02,26),m,0,ny,nz,nt]);else if(id=='horse')p.push([capG(.345,.47),h,0,.975,-.37,-.2,0,0,.98,1,1.02],[ring(.343,.016,32),m,0,1.0,-.38,PI/2-.2,0,0,.98,1.02,1]);else p.push([capG(.318,.5),h,0,.44,-.08,0,0,0,1,.97,1.35],[ring(.318,.015,32),m,0,.435,-.08,PI/2,0,0,1,1.35,1])}
 if(X.back==3)both(s=>{for(let i=0;i<5;i++){const a=-.3-i*.3,L=(.27-.024*i)*bs;p.push([ball(1,14),i%2?0xe9eef6:0xfffdf5,s*(bw+.03+.012*i+.08*Math.cos(a)),by+Math.cos(a)*L,bz+Math.sin(a)*L,a,0,-s*.22,.024,L,.065*bs])}p.push([ball(.05*bs,14),m,s*(bw+.02),by,bz,0,0,0,.6,1,1])});
 if(X.back==4){const w=[];KIT.wings(w,'b',h,m,.42*bs,.6);for(const q of w){q[2]+=Math.sign(q[2])*(bw-.1);q[3]+=by-.95;q[4]+=bz+.32;p.push(q)}}
 if(X.back==5){if(A.up)p.push([ball(.14,18),h,0,by-.03,bz-.09,0,0,0,1,1.15,.7],[ball(.08,14),dim(h,.75),0,by-.08,bz-.17,0,0,0,1,.8,.5],[ball(.02,10),m,0,by-.05,bz-.21]);else both(s=>p.push([ball(.12*bs,18),h,s*(bw+.1),by-.14*bs,bz-.02,0,0,0,.55,1,1.05],[ball(.122*bs,18),dim(h,.75),s*(bw+.105),by-.08*bs,bz-.02,0,0,0,.55,.6,1.06],[ball(.02,10),m,s*(bw+.1+.068*bs),by-.1*bs,bz-.02]))}
 return p}
// 꾸미는 동안 쌓인 안 쓰는 모양은 치운다
const petKeys=[],petOld=k=>{if(!k.includes('#'))return;const i=petKeys.indexOf(k);if(i>=0)petKeys.splice(i,1);petKeys.push(k);if(petKeys.length>40){const o=petKeys.shift(),a=petGeo[o];delete petGeo[o];a?.[0].dispose();a?.[1]?.dispose();a?.[2]?.forEach(v=>v[3].dispose())}};
