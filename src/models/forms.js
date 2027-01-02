/* ───────── 무기의 형태 ─────────
   강화할 때마다 색이 아니라 윤곽이 바뀐다. 무기마다 몸통 형태(V)가 여러 개 있고, 거기에 날 모양이나 테 모양(F)을 얹는다.
   어떤 형태여도 그 무기다운 것(망치 머리, 솔, 활줄, 우산살…)은 꼭 남긴다 */
// 길을 따라 흐르는 띠. f(u)=[x,y], w(u)=반 너비
function ribG(f,w,t=.06,n=16){const a=[],b=[],d=.004;for(let i=0;i<=n;i++){const u=i/n,[x,y]=f(u),[x0,y0]=f(Math.max(0,u-d)),[x1,y1]=f(Math.min(1,u+d)),l=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/l,ny=(x1-x0)/l,q=Math.max(.003,w(u));a.push([x+nx*q,y+ny*q]);b.unshift([x-nx*q,y-ny*q])}
 const o=[...a,...b];let s=0;o.forEach(([x,y],i)=>{const[v,z]=o[(i+1)%o.length];s+=x*z-v*y});if(s<0)o.reverse();const h=new T.Shape();o.forEach(([x,y],i)=>i?h.lineTo(x,y):h.moveTo(x,y));const G=new T.ExtrudeGeometry(h,{depth:t,bevelEnabled:true,bevelSize:.007,bevelThickness:.016,bevelSegments:1});G.translate(0,0,-t/2);return G}
const star2=(n,a,b)=>[...Array(n*2)].map((_,i)=>{const t=-i*PI/n,q=i%2?b:a;return[Math.sin(t)*q,Math.cos(t)*q]}),arcF=(x,y,R,a,b,ky=1)=>u=>{const t=lerp(a,b,u);return[x+Math.cos(t)*R,y+Math.sin(t)*R*ky]};
/* id 무기, e 색과 조각(evoParts), F 얹는 모양, V 몸통 형태, lo 빛을 켜지 않는 낮은 단계 */
function skel(id,e,F,V,lo){const{m,h,k,g}=e,A=[[],[],[],[]],both=f=>[-1,1].forEach(f),S=Math.sin,C=Math.cos;let p=A[0],G=lo?p:A[1];shiny(m,k,g);const dk=_c.set(m).multiplyScalar(.55).getHex();shiny(dk);
 const put=(a,...t)=>{p.push([a[0],null,...t]);if(a[1])G.push([a[1],null,...t])},bl=(x,y,len,w=.9,rz=0,z=0)=>put(e.blade,x,y,z,0,0,rz,w,len,Math.min(1,w*.85)),hd=(x,y,z,r0,rx=0,ry=0,rz=0)=>put(e.head,x,y,z,rx,ry,rz,r0),or=(x,y,z,s,a=0,t=1)=>put(e.orn,x,y,z,0,a>0?PI:0,-Math.abs(a),s*t,s,s),
  // 띠로 만든 날: 은빛 날 위에 몸색, 가운데 장식 줄
  rb=(f,w,t=.06,n=16)=>p.push([ribG(f,w,t*.55,n),SILV],[ribG(f,u=>w(u)*.74,t,n),m],[ribG(f,u=>w(u)*.24,t*1.25,n),k]),hump=(W,a=.8)=>u=>W*Math.pow(Math.max(0,S(PI*Math.min(1,u*.97+.015))),a),taper=(W,a=1.4)=>u=>W*(1-Math.pow(u,a))+.004,
  cres=(x,y,R0,H,s,dr=1,rz=0)=>p.push([crescent(R0,H,.035,s,dr),SILV,x,y,0,0,0,rz],[crescent(R0,H,.07,s,dr,.055),m,x,y,0,0,0,rz],[crescent(R0*.62,H*.56,.095,s,dr,.03),k,x,y,0,0,0,rz]),
  shaft=(y1,a=.045,y0=-.4)=>poleF(p,h,k,y0,y1,a,2+V%3),grip=(w=.28)=>{gripF(p,h,k,-.22,.18,.046);p.push([ball(.06,10),k,0,-.27]);if(w){both(s=>or(s*.03,.22,0,w,-s*(1.25-F%4*.12)));hd(0,.22,0,.08)}};
 // 칼날 12가지
 const BS=(f,y,len,w=.9)=>{f=(f%12+12)%12;if(f==0)bl(0,y,len,w*1.15);
  if(f==1)bl(0,y,len*.84,w*2.3);
  if(f==2)rb(u=>[.46*len*u*u,y+len*(u-.1*u*u)],u=>.115*w*(1-u**3)+.01*w);
  if(f==3){p.push([box(.34*w,.07,.07),k,0,y+.05]);both(s=>bl(s*.12*w,y+.05,len*.94,w*.62))}
  if(f==4)rb(u=>[.085*S(u*PI*3)*(1-u*.3),y+len*u],u=>.125*w*(1-u**3)+.004,.06,26);
  if(f==5){bl(0,y,len,w*.85);both(s=>bl(s*.06*w,y,len*.74,w*.6,-s*.42,-.01))}
  if(f==6)rb(u=>u<.62?[0,y+len*u/.62*.74]:[.2*len*(1-C((u-.62)/.38*PI*1.15)),y+len*(.74+.2*S((u-.62)/.38*PI*1.15))],u=>.095*w*(1-u**4)+.006,.06,30);
  if(f==7){const r=.17*Math.max(.6,w);p.push([new T.TorusGeometry(r,.035,6,24),k,0,y+r]);hd(0,y+r,0,r*.42);bl(0,y+r*1.9,len-r*1.9,w*.95)}
  if(f==8){const q=[];for(let i=0;i<7;i++)q.push([.085*w*(1-i*.06),i*len*.13],[.165*w*(1-i*.07),i*len*.13+len*.035]);p.push([even([...q,[0,len*1.02]],.05),m,0,y],[even([[.03*w,0],[.02*w,len*.8],[0,len*.9]],.066),k,0,y])}
  if(f==9){bl(0,y+.05,len*1.16,w*.5);p.push([new T.SphereGeometry(.15*Math.max(.7,w),16,7,0,PI*2,0,PI/2),k,0,y-.05],[ring(.15*Math.max(.7,w),.015,20),m,0,y-.05,0,PI/2])}
  if(f==10){bl(0,y,len*.62,w*.9);const r=.27*Math.max(.62,w);rb(arcF(0,y+len*.62+r*.9,r,PI*.86,PI*2.14),hump(.09*Math.max(.7,w)))}
  if(f==11){p.push([even([[.045*w,0],[.07*w,len*.1],[.21*w,len*.3],[.09*w,len*.52],[.15*w,len*.68],[0,len*1.04]],.055),m,0,y],[even([[.03*w,0],[.07*w,len*.3],[.03*w,len*.52],[.05*w,len*.66],[0,len*.9]],.072),k,0,y])}};
 // 머리 둘레에 얹는 테 12가지. y 가운데 높이, r 머리 반지름, q 크기
 const FR=(f,y,r,q=1,low=-.42)=>{f=(f%12+12)%12;if(f==0)or(0,y+r,0,.3*q);
  if(f==1)bl(0,y+r*.9,.84*q,1.05*q);
  if(f==2){const R=r+.26*q;rb(arcF(0,y+.06,R,PI*.84,PI*2.16),hump(.13*q))}
  if(f==3){bl(0,y+r*.9,.72*q,.7*q);both(s=>rb(u=>[s*(r*.5+(.34*q)*S(Math.min(1,u*1.7)*PI/2)),y+r*.75+(u<.3?u*.25*q:(.075+(u-.3)*.86)*q)],taper(.07*q,3)))}
  if(f==4){const R=r+.24*q;p.push([new T.TorusGeometry(R,.036*q+.008,8,36),k,0,y],[new T.TorusGeometry(R-.05*q,.014,6,36),m,0,y]);for(let i=0;i<4;i++){const a=i*PI/2;p.push([even([[.075*q,0],[.05*q,.12*q],[0,.34*q]],.045),m,S(a)*R,y+C(a)*R,0,0,0,-a]);if(i%2)p.push([box(R-r*.7,.035,.035),k,S(a)*(R+r*.7)/2,y])}}
  if(f==5){bl(0,y+r*.9,.56*q,.9*q);bl(0,low,.62*q,.9*q,PI)}
  if(f==6){cres(r*.5,y,r*.5+.52*q,.42*q,1,1.3);rb(u=>[-r*.7-.42*q*S(u*PI/2),y+.12*q-.3*q*u*u],taper(.085*q))}
  if(f==7)both(s=>{for(let i=0;i<3;i++)p.push([bend(u=>.085*q*S(PI*(u*.93+.06)),u=>.2*u*u,8,.045,(.98-i*.2)*q),[m,k,m][i],s*r*.62,y+r*.25-i*.09*q,-.02-i*.02,0,s<0?PI:0,-(.5+i*.42)])});
  if(f==8)for(let i=0;i<8;i++){const a=i*PI/4+(i%2?0:0),l=(i%2?.3:.5)*q;if(Math.abs(a-PI)<.1)continue;bl(S(a)*r*.86,y+C(a)*r*.86,l,(i%2?.5:.75)*q,-a)}
  if(f==9){rb(arcF(-.06,y+r-.42*q,.62*q+r*.2,PI*.62,-PI*.12),u=>.15*q*(1-u**1.5)+.005);or(-.05,y+r,0,.3*q,.9)}
  if(f==10)both(s=>{rb(u=>[s*(r*.6+.55*q*S(u*PI*.55)),y+r*.2+.62*q*u*u],taper(.1*q));rb(u=>[s*(r*.6+.4*q*S(u*PI*.55)),y-r*.2-.46*q*u*u],taper(.08*q))});
  if(f==11){p.push([cone(.17*q,.92*q,6),m,0,y+r+.42*q]);for(let i=0;i<4;i++){const u=i/4;p.push([new T.TorusGeometry(.172*q*(1-u*.92)+.01,.02*q,5,18),k,0,y+r+.02+u*.86*q,0,PI/2+.2])}}};
 const disc=(n,R,t,c,y,z=0,a=0)=>p.push([cyl(R,R,t,n),c,0,y,z,PI/2,a]);
 if(id=='broom'){const Y=1.5,hair=(n,len,sp,cu=.1,flat=1,y=Y,dir=1,sx=0)=>{for(let i=0;i<n;i++){const a=i*2.4,r=.02+.12*Math.sqrt(i/n),x=S(a)*r*1.2,z=C(a)*r*flat;p.push([bend(u=>.045*(1-u*.78),u=>cu*u*u,5,.034,len-(i%3)*.05),i%3==1?k:m,x,y,z,0,a-PI/2+(dir<0?PI:0),(dir<0?PI:0)-(.08+r*sp),1,1,1])}},cap=(y=1.42)=>p.push([cyl(.075,.15,.22,16),k,0,y,0,PI],[cyl(.16,.16,.035,16),m,0,y+.11]);V%=7;shaft(1.35);
  if(V==0){cap();hair(13,.74,1.5)}
  if(V==1){/* 부챗살 솔 */cap();for(let i=0;i<11;i++){const a=(i/10-.5)*2.1;p.push([bend(u=>.055*S(PI*(u*.8+.18)),u=>0,6,.03,.78-Math.abs(a)*.12),i%2?k:m,S(a)*.06,Y,(i%2)*.02-.01,0,0,-a])}}
  if(V==2){/* 둥근 붓 */p.push([cyl(.13,.06,.16,16),k,0,1.42]);p.push([new T.SphereGeometry(.27,18,12),m,0,1.72,0,0,0,0,1,1.15,1],[cone(.13,.42,14),k,0,2.14]);for(let i=0;i<10;i++){const a=i*PI/5;p.push([bend(u=>.03*S(PI*(u*.9+.08)),u=>.25*S(u*PI),8,.02,.66),k,S(a)*.06,1.5,C(a)*.06,0,a-PI/2])}}
  if(V==3){/* 한쪽으로 휘날리는 솔 */cap();for(let i=0;i<9;i++)p.push([bend(u=>.05*(1-u*.8),u=>.62*u*u,9,.04,.98-i*.07),i%2?k:m,(i-4)*.026,Y,(i%3-1)*.05,0,0,-.05-i*.05])}
  if(V==4){/* 양쪽 솔 */cap();hair(11,.6,1.3);p.push([cyl(.15,.075,.2,16),k,0,-.42,0,PI]);hair(9,.46,1.3,.1,1,-.5,-1)}
  if(V==5){/* 별 모양 솔 */for(let i=0;i<5;i++){const a=i*PI*.4;for(let j=-1;j<2;j++)p.push([bend(u=>.045*(1-u*.8),u=>.05*j*u,5,.035,.5-Math.abs(j)*.07),j?k:m,S(a)*.1,1.6+C(a)*.1,0,0,0,-a-j*.16])}hd(0,1.6,0,.15)}
  if(V==6){/* 세 갈래 솔 */both(s=>{p.push([cyl(.03,.04,.34,8),h,s*.13,1.42,0,0,0,-s*.8]);for(let i=0;i<6;i++)p.push([bend(u=>.036*(1-u*.8),u=>.06*u*u,5,.03,.5),i%2?k:m,s*.26,1.52,(i%3-1)*.035,0,i>2?PI:0,-s*.5+(i-2.5)*.07])});cap();hair(9,.7,1)}
  hd(0,V==5?1.6:1.43,V==5?0:.12,.085);if(F&&V!=5)FR(F,V==2?1.78:1.52,V==2?.27:.16,.85)}
 else if(id=='dagger'){for(const t of[0,2]){p=A[t];G=lo?p:A[t+1];grip(.19);BS(F,.24,.84,.78)}}
 else if(id=='katana'){const J=[20,4,6,8,12,5][V%6];gripF(p,h,k,-.3,.24,.044);p.push([cyl(.15,.15,.03,J),k,0,.27],[cyl(.11,.11,.05,16),dk,0,.27]);if(V%3==1)both(s=>or(s*.1,.27,0,.2,-s*1.35));if(V%3==2)hd(0,.27,.1,.07);if(F==9)bl(0,-.34,.7,.5,PI);BS(F,.28,1.56,F==1?.72:.86)}
 else if(id=='spear'){shaft(1.85,.04);hd(0,1.86,0,.075);if(V%3==1)both(s=>rb(u=>[s*(.03+.3*S(u*PI/2)),1.84+.3*u*u],taper(.05)));if(V%3==2)p.push([cone(.16,.36,14),0xa82636,0,1.62]);if(V%4==3)bl(0,-.46,.5,.6,PI);BS(F,1.9,.92,1)}
 else if(id=='shield'){grip(.24);BS(V,.26,1.15,.85);p=A[2];G=lo?p:A[3];const z=.16,mir=a=>[...a,...a.filter(([x])=>x).reverse().map(([x,y])=>[-x,y])].reverse(),O=[[[0,.7],[.34,.6],[.54,.56],[.52,.05],[.36,-.4],[0,-.78]],null,[[0,.62],[.56,.74],[.46,.2],[.5,-.3],[.24,-.66],[0,-.86]],[[.42,.84],[.5,.7],[.5,-.7],[.42,-.84]],[[0,.86],[.3,.32],[.66,.3],[.4,-.12],[.48,-.66],[0,-.42]],[[0,.42],[.26,.7],[.54,.62],[.62,.28],[.42,-.22],[0,-.74]],[[.18,.78],[.18,.3],[.6,.3],[.6,-.06],[.18,-.06],[.18,-.78]],[[0,.84],[.58,.42],[.58,-.42],[0,-.84]],[[0,.34],[.3,.52],[.74,.86],[.66,.2],[.36,-.3],[0,-.82]],[[.3,.66],[.64,.3],[.64,-.3],[.3,-.66]],null,[[0,.8],[.18,.36],[.56,.5],[.44,.06],[.6,-.34],[.2,-.36],[0,-.84]]][F],lay=(q,d,c,dz)=>p.push(O?[plate(mir(O.map(([x,y])=>[x*q,y*q])),d),c,0,0,z+dz]:[cyl(.62*q,.62*q,d,F==1?32:8),c,0,0,z+dz,PI/2]);lay(1,.05,k,0);lay(.9,.07,dk,.015);lay(.74,.08,m,.025);
  if(F==1)p.push([new T.TorusGeometry(.36,.02,6,30),k,0,0,z+.07]);if(F==10)for(let i=0;i<8;i++)p.push([even([[.1,0],[0,.24]],.05),m,S(i*PI/4)*.6,C(i*PI/4)*.6,z,0,0,-i*PI/4]);if(F!=6)put(e.blade,0,-.5,z+.07,0,0,0,.5,.96,.5);hd(0,.05,z+.11,.17);if(V%2)both(s=>or(s*.13,.08,z+.09,.3,-s*.95))}
 else if(id=='bow'){V%=10;p.push([cyl(.05,.05,.32,10),h,.38,0]);const P0=(s,f,w,t=.06)=>rb(u=>{const[x,y]=f(u);return[x,s*y]},w,t,18),arc=u=>[-.4+.8*C(.16+u*1.41),.8*S(.16+u*1.41)];both(s=>{p.push([cyl(.058,.058,.035,12),k,.38,s*.16]);
   if(V==0)P0(s,arc,taper(.055,2.2));
   if(V==1)P0(s,u=>[.38-.95*u*u+.42*Math.max(0,u-.6)**1.2*1.6,.12+.72*u],taper(.07,2));
   if(V==2){const q=[[.38,.12],[.3,.52],[-.4,.78]];P0(s,u=>{const i=u<.5?0:1,v=u*2-i;return[lerp(q[i][0],q[i+1][0],v),lerp(q[i][1],q[i+1][1],v)]},u=>.07*(1-u*.7));p.push([cyl(.07,.07,.09,6),k,.3,s*.52,0,PI/2])}
   if(V==3){P0(s,arc,taper(.05,2));for(let i=0;i<4;i++)p.push([bend(u=>.07*S(PI*(u*.93+.06)),u=>0,7,.035,.52-i*.08),i%2?k:m,.38-i*.07,s*(.2+i*.15),0,0,0,s<0?PI+.95-i*.08:-.95+i*.08])}
   if(V==4){P0(s,arc,taper(.045,2));P0(s,u=>[-.4+1.06*C(.2+u*1.36)*(1-.0*u),.1+.68*S(u*PI/2)],taper(.04,2));p.push([cyl(.02,.02,.24,6),k,.44,s*.3,0,0,0,PI/2])}
   if(V==5){P0(s,arc,u=>.03);bl(.34,s*.18,.78,.9,s>0?.42:PI-.42)}
   if(V==6)P0(s,u=>u<.5?[.16+.22*C(u*2*PI*1.0-.1)+.0,.14+u*.66]:[.16-.22*C((u-.5)*2*PI*.5)-.56*(u-.5)*2+.0,.47+.31*(u-.5)*2],taper(.05,3));
   if(V==7)P0(s,arc,u=>.16*(1-u**1.3)+.006,.07);
   if(V==8){P0(s,arc,taper(.06,3));P0(s,u=>[-.4+.13*S(u*PI*1.5)*(1-u*.4),.78+.13*(1-C(u*PI*1.5))*(1-u*.4)],taper(.04,2))}
   if(V==9){p.push([new T.TorusGeometry(.2,.03,6,26),k,.38,0]);P0(s,u=>[.38-.78*u,.2+.58*u],taper(.1,1.5))}
   G.push([ball(.03,7),g,-.4,s*.78])});G.push([cyl(.008,.008,1.56,4),g,-.4,0]);hd(V==9?.38:.43,0,0,.09,0,V==9?0:PI/2)}
 else if(id=='hammer'){V%=8;shaft(1.42,.055);const y=1.48,hz=(a,b,l,n,c,x=0,t=0)=>p.push([cyl(a,b,l,n),c,x,y,0,t,0,PI/2]);let r=.3;
  if(V==0){hz(.25,.25,.66,14,m);both(s=>{p.push([cyl(.32,.27,.18,14),m,s*.4,y,0,0,0,-s*PI/2]);hz(.325,.325,.035,14,k,s*.49);hz(.262,.262,.035,14,k,s*.29)})}
  if(V==1){p.push([box(1.02,.42,.42),m,0,y]);both(s=>p.push([box(.12,.54,.54),k,s*.48,y],[box(.05,.46,.46),dk,s*.56,y]))}
  if(V==2){hz(.16,.16,.5,12,dk);both(s=>{p.push([ball(.3,18),m,s*.38,y]);hz(.305,.305,.04,20,k,s*.38)})}
  if(V==3){r=.44;disc(28,.44,.34,m,y);disc(28,.46,.07,k,y);both(z=>{disc(24,.34,.03,dk,y,z*.175);p.push([new T.TorusGeometry(.36,.02,6,28),k,0,y,z*.18])})}
  if(V==4){hz(.24,.24,.3,8,dk);both(s=>p.push([cyl(.04,.25,.62,8),m,s*.44,y,0,0,0,-s*PI/2],[cyl(.26,.26,.05,8),k,s*.15,y,0,0,0,PI/2]))}
  if(V==5){hz(.3,.24,.5,6,m,-.22);hz(.31,.31,.05,6,k,-.46);rb(u=>[.05+.72*u,y+.06-.34*u*u],taper(.2,1.3),.2);hz(.26,.26,.05,6,k,.04)}
  if(V==6){r=.5;p.push([plate(star2(6,.58,.36),.3),m,0,y],[plate(star2(6,.5,.3),.35),dk,0,y],[plate(star2(6,.42,.25),.39),m,0,y])}
  if(V==7){for(const[j,w]of[[-.17,1],[.17,.78]])p.push([cyl(.17,.17,w,10),j<0?m:dk,0,y+j,0,0,0,PI/2],[cyl(.185,.185,.05,10),k,w*.44,y+j,0,0,0,PI/2],[cyl(.185,.185,.05,10),k,-w*.44,y+j,0,0,0,PI/2]);r=.36}
  both(z=>hd(0,y,z*(V==3||V==6?.2:V==1?.22:.26),.13));FR(F,y,r,.72)}
 else if(id=='mjol'||id=='axe'){const mj=id=='mjol',y=mj?1.12:1.28,q=mj?1.18:1;V%=8;poleF(p,h,k,-.42,mj?1.05:1.6,mj?.05:.046,2+V%3);const T2=(x,Y,s)=>mj&&G.push([plate(BOLT,.14),g,x,Y,0,0,0,s*.2,.6,.76,1]);
  if(V==0)both(s=>{cres(s*.04,y,.66*q,.48*q,s,1.15);T2(s*.46*q,y-.04,s)});
  if(V==1){cres(.03,y,.6*q,.5*q,1,1.9);T2(.42*q,y-.14,1);p.push([cyl(.15,.12,.28,8),m,-.2,y,0,0,0,PI/2],[cyl(.165,.165,.05,8),k,-.34,y,0,0,0,PI/2])}
  if(V==2){/* 나비: 위로 벌어진 네 날 */both(s=>{cres(s*.03,y+.1,.64*q,.34*q,s,1,s*.42);cres(s*.03,y-.14,.46*q,.26*q,s,1,-s*.42);T2(s*.44*q,y+.26*q,s)})}
  if(V==3){/* 둥근 달 */disc(36,.5*q,.035,SILV,y);disc(36,.44*q,.07,m,y);disc(30,.26*q,.1,k,y);both(s=>T2(s*.34*q,y,s))}
  if(V==4){cres(.02,y,.86*q,.36*q,1,1);T2(.6*q,y,1);bl(-.04,y,.56*q,.9,PI/2)}
  if(V==5){/* 위아래 두 겹 */for(const[j,a]of[[.24,1],[-.24,.78]])both(s=>cres(s*.03,y+j*q,.56*q*a,.24*q,s,1));both(s=>T2(s*.36*q,y+.22*q,s));p.push([cyl(.08,.08,.86*q,10),dk,0,y])}
  if(V==6){/* 반달을 통째로 세운 날 */rb(arcF(-.1,y,.62*q,-PI*.5,PI*.5),hump(.2*q,.55));for(const j of[-.3,0,.3])p.push([box(.5*q,.05,.05),k,.22*q,y+j*q]);T2(.47*q,y,1)}
  if(V==7){/* 세모로 벌어진 날 */both(s=>{const a=[[0,-.1],[.56*q,-.5*q],[.7*q,-.1*q],[.56*q,.42*q],[0,.14]],f=(n,w)=>{const o=a.map(([x,Y])=>[x*w*s,Y*w]);return[plate(s<0?o.reverse():o,n),null]};p.push([f(.035,1)[0],SILV,s*.04,y],[f(.07,.88)[0],m,s*.04,y],[f(.1,.5)[0],k,s*.04,y]);T2(s*.44*q,y-.02,s)})}
  p.push([cyl(.1,.1,.42,12),dk,0,y],[cyl(.115,.115,.05,12),k,0,y+.2],[cyl(.115,.115,.05,12),k,0,y-.2]);hd(0,y,0,.15);FR(F,y+.1,.14,V==3?1.05:.8)}
 else if(id=='staff'){V%=8;shaft(1.45,.042);const y=1.82,gem=(a,x=0,Y=y,t=1.5)=>G.push([new T.OctahedronGeometry(a,0),g,x,Y,0,0,.4,0,1,t,1]);p.push([cyl(.1,.05,.14,16),k,0,1.5]);
  if(V==0){gem(.16);for(let i=0;i<4;i++){const a=i*PI/2;p.push([bend(u=>.045*(1-u*.8),u=>.24*S(u*PI*.86),8,.035,.68),k,S(a)*.05,1.53,C(a)*.05,0,a-PI/2])}}
  if(V==1){rb(arcF(0,y+.08,.3,PI*.8,PI*2.2),hump(.1));gem(.13,0,y+.12)}
  if(V==2){gem(.16,0,y,1);for(const a of[0,1,2])p.push([new T.TorusGeometry(.3,.02,6,36),a==1?m:k,0,y,0,a*1.05,a*1.05])}
  if(V==3){for(let i=0;i<6;i++)bl(S(i*PI/3)*.1,y+.06+C(i*PI/3)*.1,.36,.5,-i*PI/3);hd(0,y+.06,0,.13)}
  if(V==4){rb(u=>{const a=-PI/2+u*PI*1.9,R=.3*(1-u*.62);return[.02+R*C(a)*1,1.84+R*S(a)]},taper(.06,3),.08,28);gem(.1,.04,1.86)}
  if(V==5){for(const[x,Y,a]of[[0,y+.18,.17],[-.2,y-.06,.1],[.2,y-.06,.1]])gem(a,x,Y,1.9);both(s=>rb(u=>[s*.24*S(u*PI/2),1.5+.28*u],taper(.045)))}
  if(V==6){p.push([plate(star2(5,.36,.16),.1),m,0,y+.06],[plate(star2(5,.24,.1),.13),k,0,y+.06]);hd(0,y+.06,0,.09)}
  if(V==7){both(s=>{for(let i=0;i<3;i++)p.push([bend(u=>.065*S(PI*(u*.93+.06)),u=>.16*u*u,8,.035,.56-i*.11),i%2?k:m,s*.05,1.56,0,0,s<0?PI:0,-(.3+i*.42)])});gem(.15,0,y+.1,1.3)}
  if([1,4,5,7,10].includes(F))FR(F==1?0:F,V==3||V==6?y:y+.05,.24,.62)}
 else if(id=='fist')for(const t of[0,2]){p=A[t];G=lo?p:A[t+1];const q=V%5;p.push([cyl(.16,.23,.3,10),dk,0,-.24],[cyl(.24,.24,.04,12),k,0,-.39],[cyl(.175,.175,.035,12),k,0,-.1]);if(q==0)p.push([cyl(.2,.17,.3,8),m,0,.06]);if(q==1)p.push([ball(.25,16),m,0,.08],[ring(.25,.02,24),k,0,.08,0,PI/2]);if(q==2)p.push([box(.42,.36,.36),m,0,.08],[box(.46,.08,.4),k,0,.16]);if(q==3)p.push([new T.DodecahedronGeometry(.27,0),m,0,.08]);if(q==4)p.push([cyl(.27,.17,.32,6),m,0,.08],[cyl(.28,.28,.04,6),k,0,.24]);
   if([0,3,8].includes(F))for(let i=-1;i<2;i++)put(e.blade,i*.12,.2,.02,0,0,-i*.09,.42,.5,.5);else if(F==1)for(let i=-1;i<2;i++)p.push([ball(.085,10),k,i*.14,.28,.02]);else if(F==2||F==6)for(let i=-1;i<2;i++)rb(u=>[i*.13+.22*u*u,.2+.6*u],taper(.045));else if(F==7)FR(7,.05,.22,.5);else if(F==10)FR(2,.26,.1,.62);else if(F==11)FR(11,.1,.14,.8);else if(F==4)FR(4,.08,.22,.42);else BS(F,.22,.72,.9);
   hd(0,-.24,.2,.1)}
 else if(id=='boom'){V%=9;const y=.35,n=[2,3,4,5,6][V]||0;if(n){const sp=n==2?1.95:PI*2/n,a0=n==2?sp/2:0;for(let i=0;i<n;i++)bl(0,y,.86,1.15-n*.08,a0-i*sp)}
  if(V==5)rb(arcF(0,y-.14,.58,-PI*.08,PI*1.08),hump(.2,.6),.07,24);
  if(V==6){p.push([new T.TorusGeometry(.5,.06,8,40),k,0,y]);for(let i=0;i<8;i++){const a=i*PI/4;p.push([bend(u=>.1*(1-u),u=>.16*u*u,7,.05,.34),m,S(a)*.52,y+C(a)*.52,0,0,0,-a])}both(s=>p.push([box(1,.05,.05),k,0,y,0,0,0,s*.7]))}
  if(V==7)both(s=>rb(u=>[s*(.06+.62*S(u*PI*.62)),y+s*(.56*u*u)],u=>.17*(1-u**1.6)+.01,.07,20));
  if(V==8)for(let i=0;i<3;i++){const a=i*PI*2/3;rb(u=>{const t=a+u*1.5,R=.1+.72*u;return[S(t)*R,y+C(t)*R]},u=>.15*(1-u**1.7)+.006,.07,18)}
  if(V<5&&F%3==1)p.push([new T.TorusGeometry(.42,.025,6,36),k,0,y]);p.push([cyl(.15,.15,.1,16),dk,0,y,0,PI/2]);hd(0,y,0,.14)}
 else if(id=='whip'){gripF(p,h,k,-.24,.24,.052);p.push([ball(.065,10),k,0,-.29]);hd(0,.27,0,.08);const q=V%6,tails=q==5?[-.34,0,.34]:q==3?[-.2,.2]:[0];for(const t0 of tails){const N=15,sc=tails.length>1?.82:1;for(let i=0;i<N;i++){const t=i/N,x=(S(t*6)*.24*(.25+t)+t0*t*1.6)*1,y=.34+t*1.55*sc,a=-C(t*6)*.5-t0,z=1.05-t*.45,c=i%4==3?k:m,ro=i%2?PI/2:0;
    if(q==0||q==3)p.push([even([[.07,0],[.075,.08],[.03,.16]],.05),c,x,y,0,0,ro,a,z]);if(q==1||q==5)p.push([ball(.06,9),i%2?k:m,x,y+.05,0,0,0,0,z]);if(q==2)p.push([even([[.02,0],[.12,.03],[0,.17]],.05),c,x,y,0,0,ro,a,z]);if(q==4)p.push([new T.TorusGeometry(.065,.022,6,12),c,x,y+.05,0,0,ro,0,z])}
   const tx=S(6)*.3+t0*1.6,ty=.34+1.55*sc;if(F%12==0||F==5||F==3)bl(tx,ty,.42,.55,.1-t0);else if(t0==0&&tails.length<2){const b=p;p=[];BS(F,0,.5,.62);b.push(...p.map(a=>{const c=[...a];c[2]=(c[2]||0)+tx;c[3]=(c[3]||0)+ty;return c}));p=b}else bl(tx,ty,.36,.5,-t0)}}
 else if(id=='scythe'){V%=7;shaft(1.8,.042);const sick=(s,R,w,y=1.84,en=1.5,dn=.8)=>rb(u=>[s*S(u*en)*R,y-(1-C(u*en))*R*dn],u=>w*(1-u**1.7)+.006,.06,20);
  if(V==0)sick(1,1.02,.15);if(V==1)both(s=>sick(s,.86,.13));if(V==2){sick(1,1,.13,1.86);sick(1,.66,.1,1.52)}
  if(V==3)rb(arcF(0,2.02,.56,PI*.95,PI*2.05),hump(.17,.7));
  if(V==4){sick(1,.95,.14);rb(u=>[-S(u*1.5)*.6,-.42+(1-C(u*1.5))*.5],u=>.11*(1-u**1.7)+.006)}
  if(V==5){rb(u=>[u*1.05,1.84+.16*S(u*PI)-.5*u*u*u],u=>.17*(1-u**2.2)+.006);for(let i=1;i<5;i++){const u=i*.18;p.push([even([[.06,0],[0,.2]],.05),k,u*1.05,1.86+.16*S(u*PI)-.5*u**3-.17*(1-u**2.2),0,0,0,PI+.15])}}
  if(V==6){for(let i=0;i<3;i++){const a=i*PI*2/3;rb(u=>{const t=a+u*1.55,R=.06+.66*S(u*PI/2);return[S(t)*R,1.9+C(t)*R]},u=>.12*(1-u**1.7)+.005,.06,18)}}
  p.push([cyl(.07,.07,.26,10),k,0,1.72]);hd(0,V==6?1.9:1.72,0,.11);if([1,2,4,5,7,11].includes(F)&&V!=3&&V!=6)FR(F,1.74,.1,.55);else if(V!=6)or(0,1.84,0,.3)}
 else if(id=='cannon'){V%=8;const tube=(x,z,r,y0,y1,f=18,c=m,fl=1.2)=>{p.push([cyl(r,r*1.14,y1-y0,f),c,x,(y0+y1)/2,z],[cyl(r*fl*1.1,r*fl,.1,f),k,x,y1,z],[cyl(r*.78,r*.78,.03,f),0x140d14,x,y1+.055,z],[cyl(r*1.16,r*1.16,.045,f),k,x,lerp(y0,y1,.5),z],[cyl(r*1.22,r*1.22,.045,f),k,x,lerp(y0,y1,.12),z])};
  if(V==0)tube(0,0,.24,-.26,.94);if(V==1)both(s=>tube(s*.2,0,.16,-.26,.96));if(V==2){for(let i=0;i<6;i++)tube(S(i*PI/3)*.19,C(i*PI/3)*.19,.075,0,1);p.push([cyl(.3,.3,.3,18),dk,0,-.1],[cyl(.3,.3,.06,18),k,0,.6]);}
  if(V==3){tube(0,0,.2,-.26,.66);p.push([new T.LatheGeometry([[.2,.62],[.24,.76],[.36,.9],[.5,.98],[.47,1],[.3,.9]].map(a=>new T.Vector2(...a)),24),m],[ring(.49,.025,30),k,0,.99,0,PI/2])}
  if(V==4)tube(0,0,.28,-.24,.84,4,m,1.1);if(V==5){tube(0,0,.13,-.26,1.28);both(s=>bl(s*.13,.2,.95,.9,-s*.05))}
  if(V==6){tube(0,0,.34,-.2,.58,24);p.push([ball(.36,20),dk,0,-.16])}if(V==7)for(const[x,z]of[[0,.14],[-.17,-.12],[.17,-.12]])tube(x,z,.13,-.26,z>0?1.04:.84);
  p.push([ball(.22,14),dk,0,-.32],[ball(.06,8),k,0,-.58],[box(.08,.28,.1),h,0,0,-.32]);hd(0,.3,V==6?.39:V==4?.24:V==5?.18:.3,.13);if([2,4,7,8,10].includes(F))FR(F,.5,.3,.55)}
 else if(id=='book'){V%=7;const c0=.5,lay=(sh,q,d,c)=>{const o=sh.map(([x,y])=>[x*q,y*q]);p.push([plate(o,d),c,.02,c0])},SH=[[[-.4,-.52],[.4,-.52],[.4,.52],[-.4,.52]],[[-.4,-.52],[.4,-.52],[.4,.3],[.28,.52],[0,.64],[-.28,.52],[-.4,.3]],[...Array(6)].map((_,i)=>[C(i*PI/3)*.58,S(i*PI/3)*.58]),[...Array(28)].map((_,i)=>[C(i*PI/14)*.55,S(i*PI/14)*.55]),[[0,-.66],[.42,-.26],[.46,.5],[.2,.44],[0,.56],[-.2,.44],[-.46,.5],[-.42,-.26]],star2(8,.64,.48).reverse()][V];
  if(V==6){/* 두루마리 */p.push([box(.86,.84,.04),0xf3ead2,0,c0],[box(.8,.03,.06),k,0,c0+.3],[box(.8,.03,.06),k,0,c0-.3]);both(s=>{p.push([cyl(.1,.1,1.02,16),m,0,c0+s*.47,0,0,0,PI/2]);both(t=>p.push([cyl(.13,.13,.05,16),k,t*.52,c0+s*.47,0,0,0,PI/2],[ball(.06,10),k,t*.6,c0+s*.47]))});both(z=>hd(0,c0,z*.05,.17))}
  else{lay(SH,1,.3,dk);lay(SH,.95,.2,0xf3ead2);p.push([plate(SH.map(([x,y])=>[x*1.03,y*1.03]),.2),0xf3ead2,.02,c0]);lay(SH,.9,.32,m);both(z=>{p.push([new T.TorusGeometry(.26,.014,5,[28,6,4,8,5][V%5]),k,.02,c0,z*.17]);hd(.02,c0,z*.15,.13)});if(V<2){p.push([cyl(.15,.15,1.04,10),dk,-.4,c0,0,0,0,0,.45,1,1]);for(const y of[.14,.5,.86])p.push([cyl(.16,.16,.03,10),k,-.4,y,0,0,0,0,.45,1,1])}p.push([box(.1,.13,.34),k,V>1?.5:.42,c0])}
  if([2,4,7,8,10].includes(F))FR(F,c0,.5,.5)}
 else if(id=='pan'){V%=7;shaft(.56,.05,-.34);const y=1.04,o=V==2?[...Array(40)].map((_,i)=>{const a=i*PI/20,R=.42+.05*C(a*8);return[C(a)*R,S(a)*R]}):V==3?[...Array(36)].map((_,i)=>{const t=-i*PI/18;return[.03*16*S(t)**3*.98,.03*(13*C(t)-5*C(2*t)-2*C(3*t)-C(4*t))]}):V==5?star2(6,.52,.36).reverse():V==6?[...Array(30)].map((_,i)=>[C(i*PI/15)*.58,S(i*PI/15)*.38]):null,n=[30,4,0,0,8,0,0][V],lay=(q,d,c,z)=>{if(o){let s=0;const a=o.map(([x,v])=>[x*q,v*q]);a.forEach(([x,v],i)=>{const[r,w]=a[(i+1)%a.length];s+=x*w-r*v});p.push([plate(s<0?a.reverse():a,d),c,0,y,z])}else p.push([cyl(.47*q,.45*q,d,n),c,0,y,z,PI/2,n==4?PI/4:0])};lay(1.05,.06,k,.02);lay(1,.13,m,0);lay(.84,.03,0x241f28,.065);hd(0,y,.08,.12);hd(0,.58,0,.07);if(F)FR(F==11?0:F,y,.46,.52,-.36)}
 else if(id=='rod'){const q=V%5;gripF(p,h,k,-.32,.28,.05);const X=q==1?u=>.34*u*u:q==2?u=>.07*S(u*PI*3):()=>0;for(let i=0;i<9;i++){const u=i/9,x=X(u),x2=X(u+1/9),l=2/9;p.push([cyl(.032-.02*(u+.11),.034-.02*u,Math.hypot(l,x2-x)+.01,8),i%3==2?k:m,(x+x2)/2,.3+(u+1/18)*2,0,0,0,-Math.atan2(x2-x,l)])}
  const tx=X(1);p.push(...(q%2?[[new T.TorusGeometry(.13,.035,8,20),k,.1,.36,0,0,PI/2],[cyl(.08,.08,.1,14),m,.1,.36,0,0,0,PI/2]]:[[cyl(.1,.1,.1,16),k,.08,.36,0,0,0,PI/2],[cyl(.11,.11,.02,16),m,.14,.36,0,0,0,PI/2],[cyl(.014,.014,.14,6),k,.2,.4,0,0,0,PI/2]]));G.push([cyl(.006,.006,1.2,4),g,tx+.28,1.76,0,0,0,.48]);const fx=tx+.57;if(q<2)p.push([new T.TorusGeometry(.085,.018,6,14,PI*1.3),k,fx,1.1,0,0,0,PI*.9]);if(q==2)both(s=>rb(u=>[fx+s*.16*S(u*PI/2),1.2-.16+.16*u*u],taper(.035)));if(q==3)p.push([plate([[0,-.2],[.1,0],[0,.16],[-.1,0]],.08),m,fx,1.14]);if(q==4)p.push([plate(star2(5,.17,.07),.06),m,fx,1.14]);hd(fx,1.24,0,.075);if(F)FR(F==5?1:F,2.28,.03,.5)}
 else if(id=='umb'){V%=7;shaft(1.5,.032,-.3);p.push([new T.TorusGeometry(.11,.03,6,12,PI),h,-.11,-.36,0,0,PI]);const can=(n,R,H,y,r0=.03)=>{for(let i=0;i<n;i++){const a=i*PI*2/n;p.push([new T.CylinderGeometry(r0,R,H,1,1,true,0,PI*2/n).toNonIndexed(),i%2?dk:m,0,y,0,0,a]);p.push([ball(.028,7),k,S(a)*R,y-H/2,C(a)*R])}p.push([cone(R*.97,H*.92,n),dk,0,y-.03])};
  if(V==0)can(10,.72,.42,1.4);if(V==1)can(8,.86,.2,1.46);if(V==2){/* 접은 우산 */p.push([cone(.19,1.1,8),m,0,.98,0,PI]);for(let i=0;i<8;i++){const a=i*PI/4;p.push([bend(u=>.05*S(PI*(u*.9+.06)),u=>.05*S(u*PI),8,.03,1.08),i%2?k:dk,S(a)*.03,.48,C(a)*.03,C(a)*.13,0,-S(a)*.13])}p.push([cyl(.13,.13,.05,14),k,0,1.02])}
  if(V==3){can(8,.74,.28,1.2);can(8,.46,.24,1.52)}if(V==4){for(let i=0;i<7;i++){const a=i*PI*2/7;p.push([bend(u=>.17*S(PI*(u*.9+.07)),u=>.16*u*u,9,.04,.86),i%2?dk:m,S(a)*.06,1.12,C(a)*.06,0,a-PI/2,-.5])}p.push([cyl(.12,.05,.14,14),k,0,1.14])}
  if(V==5){can(6,.66,.34,1.42);for(let i=0;i<6;i++){const a=i*PI/3;p.push([cone(.06,.34,6),k,S(a)*.66,1.1,C(a)*.66,PI])}}if(V==6){p.push([new T.SphereGeometry(.66,20,9,0,PI*2,0,PI/2),m,0,1.14],[ring(.66,.03,32),k,0,1.15,0,PI/2],[ring(.47,.018,28),k,0,1.6,0,PI/2])}
  p.push([cyl(.06,.1,.08,12),k,0,V==6?1.82:1.64]);FR(F==5?1:F,V==6?1.8:1.64,.06,.5)}
 else if(id=='xbow'){const q=V%6;p.push([box(.11,1.2,.13),h,0,.2],[box(.09,.3,.24),h,0,-.42,.08],[box(.04,1,.03),k,0,.35,.075],[cyl(.018,.018,.9,6),SILV,0,.55,.11],[even([[.05,0],[0,.18]],.03),k,0,1,.11]);both(s=>{const L2=(f,w,t)=>rb(u=>{const[x,y]=f(u);return[s*x,y]},w,t);let tip=[.7,.52];
   if(q==0)L2(u=>[.7*u,.76-.24*u*u],taper(.06,2));if(q==1){tip=[.66,1];L2(u=>[.66*u,.66+.34*u*u],taper(.08,2))}if(q==2)L2(u=>u<.5?[.9*u,.76+.1*u]:[.45+.5*(u-.5),.81-.58*(u-.5)],taper(.07,3));if(q==3){L2(u=>[.7*u,.8-.28*u*u],taper(.05,2));L2(u=>[.5*u,.5-.16*u*u],taper(.05,2))}if(q==4){tip=[.7,.8];for(let i=0;i<4;i++)p.push([bend(u=>.07*S(PI*(u*.93+.06)),u=>-.08*u*u,7,.04,.74-i*.14),i%2?k:m,s*.05,.78-i*.1,0,0,s<0?PI:0,-PI/2+.1+i*.0])}if(q==5){tip=[.62,.5];bl(s*.04,.74,.72,.95,-s*1.9)}
   p.push([ball(.03,8),k,s*tip[0],tip[1]]);const dx=tip[0],dy=tip[1]-.24,l=Math.hypot(dx,dy);G.push([cyl(.007,.007,l,4),g,s*dx/2,.24+dy/2,.08,0,0,-s*Math.atan2(dx,dy)])});hd(0,.74,0,.1);if(V%3==1)p.push([box(.16,.3,.2),dk,0,.52,.2],[box(.18,.04,.22),k,0,.68,.2]);if(V%3==2)p.push([cyl(.15,.15,.12,16),dk,0,.42,.16,PI/2],[cyl(.16,.16,.04,16),k,0,.42,.16,PI/2]);if(F%2)bl(0,.94,.42,.55,0,-.06)}
 else if(id=='fan'){V%=8;const y0=.12,ribs=(n,sp,f)=>{for(let i=0;i<n;i++)f((i/(n-1)-.5)*sp,i)};p.push([cyl(.04,.045,.3,8),h,0,-.02]);
  if(V==0)ribs(9,1.95,(a,i)=>p.push([plate([[-.03,.1],[.03,.1],[.13,.84],[.09,.93],[0,.96],[-.09,.93],[-.13,.84]],.008),i%2?m:dk,0,y0,-.02+i*.004,0,0,-a],[cyl(.01,.012,.9,5),k,S(a)*.5,y0+C(a)*.5,.03,0,0,-a]));
  if(V==1)ribs(7,1.7,(a,i)=>p.push([bend(u=>.13*S(PI*(u*.86+.1)),u=>0,9,.03,1.05-Math.abs(a)*.16),i%2?k:m,0,y0,-.03+i*.01,0,0,-a]));
  if(V==2){p.push([cyl(.46,.46,.03,36),m,0,.64,0,PI/2],[new T.TorusGeometry(.46,.03,8,40),k,0,.64]);ribs(7,1.5,a=>p.push([cyl(.008,.008,.8,5),k,S(a)*.4,y0+C(a)*.44,.022,0,0,-a],[cyl(.008,.008,.8,5),k,S(a)*.4,y0+C(a)*.44,-.022,0,0,-a]))}
  if(V==3){p.push([even([[.05,0],[.34,.18],[.46,.45],[.4,.75],[.2,1],[0,1.14]],.05),m,0,y0],[even([[.025,0],[.02,.8],[0,1]],.08),k,0,y0]);both(s=>{for(let i=0;i<4;i++)p.push([bend(u=>.014*(1-u*.6),u=>.1*u*u,5,.075,.36-i*.04),k,0,y0+.16+i*.19,0,0,s<0?PI:0,-.9])})}
  if(V==4)ribs(6,1.9,(a,i)=>bl(0,y0,1.02,.95,-a,i*.008));
  if(V==5){ribs(9,2.3,(a,i)=>p.push([plate([[-.03,.1],[.03,.1],[.11,.6],[0,.66],[-.11,.6]],.008),i%2?k:dk,0,y0,.03+i*.003,0,0,-a]));ribs(7,1.5,(a,i)=>p.push([plate([[-.03,.1],[.03,.1],[.13,.98],[0,1.1],[-.13,.98]],.008),i%2?m:dk,0,y0,-.03+i*.004,0,0,-a]))}
  if(V==6){rb(arcF(0,.62,.5,PI*.9,PI*2.1),hump(.2,.7),.05,24);ribs(5,1.5,a=>p.push([cyl(.01,.014,.52,5),k,S(a)*.27,y0+C(a)*.27,0,0,0,-a]))}
  if(V==7){for(let i=0;i<14;i++){const a=i*PI/7;p.push([plate([[-.02,.06],[.02,.06],[.12,.5],[0,.58],[-.12,.5]],.01),i%2?m:dk,0,.64,i%2*.012,0,0,-a])}hd(0,.64,.02,.12)}
  hd(0,.16,.05,.09);if([2,4,7].includes(F)&&V!=7&&V!=2)FR(0,.9,.2,.6)}
 else if(id=='flail'){V%=7;shaft(.72,.05);const head=(x,y,r,q)=>{if(q==0)p.push([ball(r,16),m,x,y],[new T.TorusGeometry(r*1.04,.022,6,24),k,x,y],[new T.TorusGeometry(r*1.04,.022,6,24),k,x,y,0,PI/2]);if(q==1)p.push([plate(star2(6,r*1.7,r*.9),r*.7),m,x,y],[plate(star2(6,r*1.1,r*.6),r*.9),k,x,y]);if(q==2)p.push([box(r*1.6,r*1.6,r*1.6),m,x,y,0,.5,.5],[box(r*1.66,r*.3,r*1.66),k,x,y,0,.5,.5]);if(q==3)p.push([new T.OctahedronGeometry(r*1.4,0),m,x,y,0,0,0,0,1,1.35,1],[ring(r*1.0,.025,20),k,x,y,0,PI/2])},chain=(a,n)=>{for(let i=0;i<n;i++)p.push([ring(.045,.014,10),k,S(a)*i*.1,.8+C(a)*i*.1,0,0,i%2?PI/2:0]);return[S(a)*(n*.1+.16),.8+C(a)*(n*.1+.16)]};
  if(V<3||V==6){const[x,y]=chain(0,7),q=V==6?3:V;head(x,y,.27,q);if(q==0)for(let i=0;i<12;i++){const u=1-2*(i+.5)/12,a=i*2.4,v=Math.sqrt(1-u*u);p.push([cone(.05,.16,6),k,x+v*C(a)*.32,y+u*.32,v*S(a)*.32,...(()=>{const e2=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(v*C(a),u,v*S(a))));return[e2.x,e2.y,e2.z]})()])}hd(x,y,.27,.1);if([4,7,8,10].includes(F))FR(F,y,.28,.5)}
  if(V==3)both(s=>{const[x,y]=chain(s*.4,6);head(x,y,.2,0);hd(x,y,.2,.07)});if(V==4)for(const a of[-.6,0,.6]){const[x,y]=chain(a,a?5:7);head(x,y,.16,1)}
  if(V==5){const[x,y]=chain(0,5);rb(arcF(x,y+.28,.36,PI*.85,PI*2.15),hump(.14));hd(x,y+.22,0,.12)}}
 else if(id=='lute'){V%=7;const str=(y0,y1,w=.036,z=.17)=>{for(let i=0;i<4;i++)G.push([cyl(.006,.006,y1-y0,4),g,-w+i*w*.667,(y0+y1)/2,z])},neck=(y0=1.3,l=.95)=>{p.push([box(.1,l,.07),h,0,y0,.03],[box(.17,.28,.06),dk,0,y0+l/2+.1,.01,-.25]);for(let i=0;i<4;i++)p.push([cyl(.014,.014,.12,6),k,(i%2?1:-1)*.12,y0+l/2+.03+(i>>1)*.1,.01,0,0,PI/2]);hd(0,y0+l/2+.22,0,.07)},pl=(o,t,c,z=0)=>{let s=0;o.forEach(([x,y],i)=>{const[v,w]=o[(i+1)%o.length];s+=x*w-v*y});p.push([plate(s<0?[...o].reverse():o,t),c,0,.45,z])},body=(o)=>{pl(o,.24,m);pl(o.map(([x,y])=>[x*1.05,y*1.05]),.05,k);pl(o.map(([x,y])=>[x*.84,y*.84]),.03,0xecd6a6,.125)},hole=(y=.52)=>p.push([cyl(.085,.085,.03,18),0x2a1a14,0,y,.145,PI/2],[new T.TorusGeometry(.095,.014,5,20),k,0,y,.155],[box(.2,.03,.04),k,0,.22,.155]);
  if(V==0){p.push([ball(.4,18),m,0,.45,0,0,0,0,1,1.18,.38],[cyl(.3,.3,.02,24),0xecd6a6,0,.42,.145,PI/2,0,0,1,1,1.1],[new T.TorusGeometry(.305,.014,5,28),k,0,.42,.155,0,0,0,1,1.1,1]);hole();neck();str(.25,1.75)}
  if(V==1){body([...Array(36)].map((_,i)=>{const a=i*PI/18,R=.33+.1*C(a*2+PI)*-1-.05*S(a);return[C(a)*R*.95,S(a)*(R+.12)]}));hole();neck();str(.25,1.75)}
  if(V==2){body([[0,-.3],[.42,-.52],[.2,.1],[.46,.52],[.08,.34],[-.08,.34],[-.46,.52],[-.2,.1],[-.42,-.52]]);hole(.5);neck(1.25);str(.25,1.7)}
  if(V==3){/* 리라 */p.push([cyl(.27,.33,.16,18),m,0,.34,0,PI/2],[new T.TorusGeometry(.3,.025,6,26),k,0,.34,.08]);both(s=>rb(u=>[s*(.24+.26*S(u*PI)-.06*u),.42+.98*u],u=>.055));p.push([cyl(.04,.04,.78,10),k,0,1.36,0,0,0,PI/2],[cyl(.05,.05,.5,8),h,0,-.02]);for(let i=-2;i<3;i++)G.push([cyl(.008,.008,.94,4),g,i*.08,.88,.04]);hd(0,.34,.08,.1)}
  if(V==4){/* 하프 */rb(u=>[-.34+.1*S(u*PI),.1+1.5*u],u=>.06);rb(u=>[-.34+.95*u,1.6-.5*S(u*PI*.5)+.12*S(u*PI*2)],u=>.07*(1-u*.4));rb(u=>[-.34+.95*u,.1+1.0*u*u],u=>.1*(1-u*.5),.16);p.push([cyl(.05,.05,.4,8),h,-.2,-.05]);for(let i=0;i<7;i++){const x=-.2+i*.1,u=(x+.34)/.95,y0=.1+u*u,y1=1.6-.5*S(u*PI*.5)+.12*S(u*PI*2);G.push([cyl(.006,.006,y1-y0,4),g,x,(y0+y1)/2,0])}hd(-.34,1.62,0,.09)}
  if(V==5){/* 달을 닮은 몸 */p.push([cyl(.42,.42,.2,36),m,0,.45,0,PI/2],[new T.TorusGeometry(.42,.03,8,40),k,0,.45,.08],[cyl(.35,.35,.02,32),0xecd6a6,0,.45,.105,PI/2]);rb(arcF(0,.45,.56,PI*.95,PI*2.05),hump(.12));hole();neck(1.25,.8);str(.25,1.6)}
  if(V==6){/* 긴 거문고 */p.push([box(.36,1.9,.14),m,0,.72],[box(.4,.06,.18),k,0,-.2],[box(.4,.06,.18),k,0,1.66],[box(.28,1.7,.02),0xecd6a6,0,.72,.075]);for(let i=0;i<5;i++)p.push([plate([[-.03,0],[.03,0],[0,.06]],.04),k,-.1+i*.05,.3+i*.2,.1]);str(-.1,1.6,.09,.13);hd(0,1.8,0,.08)}
  if([7,10].includes(F)&&V<3)FR(F,.45,.36,.45)}
 else if(id=='work'){V%=7;p.push([cyl(.04,.04,.5,8),h,0,-.3]);const tu=(x,z,r,y0=-.05,y1=.85,c=m,top=1)=>{p.push([cyl(r,r,y1-y0,16),c,x,(y0+y1)/2,z],[cyl(r*1.07,r*1.07,.045,16),k,x,y1-.05,z],[cyl(r*1.07,r*1.07,.045,16),k,x,y0+.07,z]);if(top)p.push([cone(r*1.05,r*1.7,16),dk,x,y1+r*.85,z]);G.push([ball(.03,6),g,x,y0-.05,z])};
  if(V==0)tu(0,0,.2);if(V==1)for(let i=0;i<3;i++){const a=i*PI*2/3+.5;tu(C(a)*.15,S(a)*.15,.125,-.05,.85,i%2?dk:m)}
  if(V==2){tu(0,0,.17,0,1);for(let i=0;i<4;i++){const a=i*PI/2;p.push([plate([[0,0],[.28,-.22],[.28,-.4],[0,-.26]].reverse(),.04),k,C(a)*.15,.3,-S(a)*.15,0,a])}}
  if(V==3){p.push([ball(.36,20),m,0,.45],[ring(.365,.025,30),k,0,.45,0,PI/2],[cyl(.1,.12,.1,14),k,0,.84],[cyl(.015,.015,.2,6),h,.02,.96,0,0,0,-.3]);G.push([ball(.05,8),g,.05,1.07])}
  if(V==4)for(let i=0;i<7;i++){const a=i*PI/3,q=i==6?0:1;tu(C(a)*.17*q,S(a)*.17*q,.08,-.05,q?.72:.98,i%2?dk:m)}
  if(V==5){tu(0,0,.14,-.05,.75,m,0);p.push([plate(star2(5,.42,.19),.14),m,0,1.06],[plate(star2(5,.28,.12),.18),k,0,1.06]);hd(0,1.06,.06,.1)}
  if(V==6){for(let i=-2;i<3;i++){const a=i*.32;p.push([cyl(.085,.07,.86,12),i%2?dk:m,S(a)*.45,.1+C(a)*.45,0,0,0,-a],[cone(.09,.18,12),k,S(a)*.96,.1+C(a)*.96,0,0,0,-a])}p.push([box(.5,.08,.2),k,0,.36])}
  hd(0,V==6?.2:.38,[.2,.28,.17,.35,.26,.14,.1][V],.1);if([7,10].includes(F))FR(7,.3,.2,.42)}
 else if(id=='club'){V%=8;gripF(p,h,k,-.34,.24,.05);p.push([ball(.07,10),k,0,-.38]);let y=1.3,z=.235;
  if(V==0){p.push([cyl(.24,.085,1.25,16),m,0,.86],[cyl(.24,.24,.05,16),k,0,1.48],[ball(.235,14),dk,0,1.49,0,0,0,0,1,.45,1]);for(let i=0;i<18;i++){const a=i*2.4,Y=.5+i*.05,r=.1+(Y-.3)*.125;p.push([ball(.03,7),k,S(a)*(r+.02),Y,C(a)*(r+.02)])}}
  if(V==1){p.push([cyl(.06,.06,1.2,10),h,0,.8]);for(let i=0;i<6;i++)p.push([plate([[.03,-.34],[.3,-.1],[.3,.14],[.03,.36]],.05),i%2?k:m,0,1.2,0,0,i*PI/3]);p.push([cyl(.1,.1,.06,12),k,0,1.58],[cone(.08,.2,10),m,0,1.7]);y=.8;z=.05}
  if(V==2){p.push([cyl(.06,.06,.9,10),h,0,.66],[ball(.34,20),m,0,1.3],[ring(.345,.025,30),k,0,1.3,0,PI/2]);for(let i=0;i<14;i++){const u=1-2*(i+.5)/14,a=i*2.4,v=Math.sqrt(1-u*u);p.push([ball(.05,8),k,v*S(a)*.34,1.3+u*.34,v*C(a)*.34])}z=.35}
  if(V==3){p.push([cyl(.05,.05,1.4,10),h,0,.9]);for(let i=0;i<6;i++)p.push([cyl(.13+i*.032,.13+i*.032,.14,18),i%2?dk:m,0,.5+i*.2],[cyl(.138+i*.032,.138+i*.032,.03,18),k,0,.5+i*.2]);y=1.5;z=.29}
  if(V==4){p.push([cyl(.27,.12,1.25,4),m,0,.88,0,0,PI/4],[cyl(.285,.27,.07,4),k,0,1.52,0,0,PI/4],[cyl(.2,.19,.05,4),k,0,.9,0,0,PI/4]);z=.2}
  if(V==5){for(let i=0;i<9;i++)p.push([cyl(.13+i*.016,.115+i*.016,.15,5),i%2?dk:m,0,.34+i*.145,0,0,i*.34]);p.push([cone(.24,.3,5),m,0,1.74,0,0,3]);z=.24}
  if(V==6){for(const[x,zz,l,t]of[[0,0,1.5,0],[.14,.05,1.05,.16],[-.14,.05,1.1,-.16],[0,-.12,.95,0],[.05,.14,.8,.05]])p.push([cyl(.0,.13,l*.3,6),x?k:m,x+t*l*.9,.28+l*.85,zz,0,0,-t],[cyl(.13,.08,l*.7,6),x?dk:m,x*.6+t*l*.35,.28+l*.35,zz,0,0,-t]);y=.8;z=.14}
  if(V==7){p.push([cyl(.09,.07,.6,10),dk,0,.5]);rb(u=>[.26*S(u*PI*1.2)*u,.7+1.0*u],u=>.2*S(PI*(u*.75+.18)),.3);y=1.05;z=.18}
  hd(0,y,z,.1);if([1,4,7,8,11].includes(F)&&V!=6)FR(F==4?0:F,1.36,.22,.5)}
 else if(id=='glass'){const q=V%8,n=[28,8,6,5,4,3][q];both(s=>{const x=s*.42;if(n){p.push([new T.TorusGeometry(.32,.045,8,n),m,x,0,0,0,0,n==28?0:PI/2],[new T.TorusGeometry(.285,.016,6,n),k,x,0,.03,0,0,n==28?0:PI/2]);G.push([cyl(.28,.28,.02,n),g,x,0,0,PI/2,0,0])}else if(q==6){p.push([plate(star2(5,.46,.25),.06),m,x,0]);G.push([plate(star2(5,.34,.18),.09),g,x,0])}else{const ca=[[.02,-.1],[.22,-.24],[.44,-.06],[.5,.3],[.24,.16],[.02,.14]].map(([a,b])=>[(a-.24)*s,b]),f=z=>ca.map(([a,b])=>[a*z,b*z]),R=z=>s<0?f(z).reverse():f(z);p.push([plate(R(1.35),.06),m,x,0]);G.push([plate(R(1),.09),g,x,0])}
   p.push([box(.03,.05,.9),h,s*.78,.06,-.44]);hd(s*.78,.1,.01,.07);if(F%4==1)or(s*.68,.26,0,.24,-s*.9);if(F%4==2)for(let i=0;i<3;i++)p.push([bend(u=>.05*S(PI*(u*.93+.06)),u=>.14*u*u,7,.03,.44-i*.09),i%2?k:m,s*.7,.16-i*.07,-.03,0,s<0?PI:0,-(.6+i*.35)]);if(F%4==3)rb(u=>[s*(.2+.5*u),.36+.2*u*u],taper(.05))});p.push([new T.TorusGeometry(.1,.022,6,12,PI),k,0,.02,0])}
 return A.map(a=>a.length?geo(a):null)}
/* 몇 번째 변신에 어떤 형태를 쓸지. 이웃한 단계는 늘 다른 윤곽이 된다 */
const FSEQ={dagger:[11,2,5,8,1,7,4,3,9,6,10,0],katana:[2,11,4,7,1,9,6,3,8,10,5,0],spear:[3,2,11,10,1,5,7,4,8,6,0,9],broom:[2,0,1,7,3,9,5,0,4,6,1,10],axe:[1,11,0,5,3,7,2,1,8,0],mjol:[1,7,11,3,0,2,5,8,1,10],shield:[2,1,4,3,8,5,10,0,11,7,6,9]},formOf=(id,n)=>{const s=FSEQ[id]||[1,7,4,2,8,3,10,11,5,6,9,0];return s[n%s.length]};
// +4부터 +11까지도 단계마다 윤곽이 다르다. 그림이 이미 단계마다 다른 무기(단검, 방패, 주먹, 지팡이, 안경, 빗자루)는 그대로 둔다
const LVF=new Set(['katana','spear','bow','hammer','axe','mjol','whip','boom','scythe','cannon','book','pan','rod','umb','xbow','fan','flail','lute','work','club']),
 LVT={4:['mech',0],5:['tiger',1],6:['angel',2],7:['phoenix',3],8:['star',4],9:['dragon',5],10:['angel',6],11:['bolt',7]},LVA={fan:[4,2,0,6,3,5,1,7],lute:[1,2,5,4,3,6,0,1],axe:[1,0,7,6,5,2,3,0],mjol:[1,4,6,1,0,7,2,5]};
function lvForm(id,l,pw){const c=pal(l),[th,i]=LVT[l],e=kitOf({id:th,m:c.m,h:c.h,k:l==11||l==7||c.k!=c.m?c.k:GOLDF,g:c.g||(l==6?0xd24a58:0x5f9fe0),L:0},'L'+l+(l==MAX?pw:''));const b=bodyOf(id,l,0);return morph(id,b,b=>skel(b,e,formOf(b,i+4),LVA[b]?.[i]??i+1,l<7))}
// 다른 무기의 몸을 빌린다. 쌍검은 작은 것 두 자루, 방패 든 검은 방패를 그대로 든다
function morph(id,b,f){const q=f(b);if(b==id)return q;if(id=='shield'){const s=f(id);return[q[0],q[1],s[2],s[3]]}if(id=='dagger'){const c=q.slice(0,2).map(g=>g&&g.clone().scale(.66,.66,.66));return[...c,...c]}return[q[0],q[1],null,null]}
