/* ── 한옥 마을: 갇힌 주민 구하기 ── */
MAPS.village={n:'한옥 마을',tip:'갇힌 주민 4명을 구해 주세요!',th:{k:'v',sky:0xc4e6f2,ground:0x9cc268,path:0xdcc89c,tree:0xffa9c6,rock:0x9a9a92,skin:0x4f8fd0,cloth:0xc98a2a,head:'demon'}};
BUILD.village=({q,F,RO,GL,rnd,solid,room,post,X})=>{
 const W0=0xf5ecd8,PL=0x7a4426,TL=0x3f4c5a,ST=0xa8a498;
 F.push([box(6,.06,96),0xdcc89c,0,0,0],[box(96,.05,5),0xdcc89c,0,0,23]);for(let i=0;i<70;i++)F.push([cyl(rnd(.55,.3),.5,.08,6),new T.Color(0xbcb4a2).multiplyScalar(rnd(1.1,.9)),rnd(2.6,-2.6),.01,rnd(47,-47)]);
 const roof=(a,x,y,z,w,d,h,c=TL)=>{a.push([giwa(w,d,h),c,x,y,z],[giwa(w*.96,.5,.1),0x2c3642,x,y+h+.12,z]);const n=Math.round(w/1.2);for(let i=0;i<=n;i++){const k=i/n*2-1;a.push([giwa(.16,d,h,0),0x2f3a47,x+k*(w/2-.1),y+.14+.55*k**4,z])}},
  hanok=(x,z,w,d,c)=>{solid(x-w/2,x+w/2,z-d/2,z+d/2,0);q.push([box(w+1,.5,d+1),ST,x,.2,z],[box(w,2.8,d),W0,x,1.8,z],[box(w+.1,.3,d+.1),PL,x,3.1,z]);for(let i=0;i<=3;i++)for(const t of[-1,1])q.push([box(.3,3,.3),PL,x-w/2+w*i/3,1.9,z+t*d/2]);
   for(let i=0;i<3;i++)for(const t of[-1,1]){const X0=x-w/3+w/3*i,Z=z+t*(d/2+.06);q.push([box(w/3-.9,2,.08),0xffe9b8,X0,1.6,Z]);for(let j=-1;j<2;j++)q.push([box(.07,2,.14),PL,X0+j*.5,1.6,Z],[box(w/3-.9,.07,.14),PL,X0,1.6+j*.6,Z])}roof(q,x,3.3,z,w+2.4,d+2.6,2,c)},
  choga=(x,z)=>{solid(x-3.4,x+3.4,z-2.6,z+2.6,0);q.push([box(6.8,2.4,5.2),0xd9b98a,x,1.2,z],[box(1.3,1.9,.1),PL,x,.95,z+2.62],[box(1.1,.9,.1),0xffe9b8,x+2,1.5,z+2.62],[ball(1,14),0xe0b95a,x,2.3,z,0,0,0,4.5,1.9,3.8]);for(const t of[-1,1])q.push([cyl(.09,.09,8,5),0xa8803a,x,3.2,z+t*1.6,0,0,PI/2])},
  fence=(x0,x1,z0,z1)=>{solid(x0,x1,z0,z1,1.3,0xd0bd9a);q.push([box(x1-x0+.5,.25,z1-z0+.5),TL,(x0+x1)/2,1.4,(z0+z1)/2])},
  lamp=(x,z,c)=>{post(x,z,.25);q.push([cyl(.07,.1,3,6),PL,x,1.5,z],[box(1,.08,.08),PL,x+.4,2.9,z]);GL.push([cyl(.24,.24,.3,8),c?0xff5a5a:0x4f8fff,x+.8,2.5,z],[cyl(.24,.24,.3,8),c?0x4f8fff:0xff5a5a,x+.8,2.2,z])},
  cherry=(x,z,s)=>{post(x,z,.35*s);q.push([cyl(.16,.3,2,6),DARK,x,1*s,z,0,0,.08,s]);for(const[a,b,c,r]of[[0,2.8,0,1.3],[1,2.4,.3,.9],[-.9,2.5,-.3,1],[.1,3.5,-.2,.8]])q.push([rock(r),[0xffa9c6,0xffc4d8,0xff94b8][r*10%3|0],x+a*s,b*s,z+c*s,r,a,0,s])};
 hanok(-32,-15,12,8);hanok(-33,8,10,8,0x4f4a56);hanok(33,-13,12,8);hanok(32,9,10,7);hanok(-30,-38,11,7);hanok(31,-38,11,7,0x4f4a56);choga(-27,37);choga(28,38);choga(-13,38);choga(13,38);
 // 큰 기와집: 안에 들어갈 수 있다
 room(-9,9,-44,-33,4,W0,1,'큰 기와집');roof(RO,0,4.1,-38.5,21,13.6,2.8);for(const x of[-8.6,-4.3,4.3,8.6])q.push([cyl(.22,.25,4,8),0x9a2f2a,x,2,-32.9]);F.push([box(17.6,.14,10.6),0xb9793f,0,0,-38.5]);
 q.push([box(6,2,.1),0xffe9b8,0,2.2,-43.5],[ball(.6,12),0xff6a4a,1.6,2.8,-43.42,0,0,0,1,1,.1],[cone(1.4,1.2,4),0x5a8a7a,-1,1.9,-43.4,0,0,0,1,1,.06],[box(2.6,.2,1.6),PL,0,.75,-40.5],[box(1.4,.25,1.2),0xc3263f,0,.2,-42],[cyl(.25,.15,.4,8),0x8fc0b0,-.7,1.05,-40.5],[cyl(.12,.1,.14,8),W0,.5,.92,-40.4]);post(0,-40.5,1.3);for(const t of[-1,1])q.push([box(1.6,2.2,.9),0x8a4a2a,t*6.6,1.1,-42.8],[box(1.5,.08,1),GOLDC,t*6.6,1.2,-42.8]);
 for(const t of[-1,1]){fence(t*22-.3,t*22+.3,-20,-11);fence(t*22-.3,t*22+.3,-5,12);fence(t*33-9,t*33+9,27.5,28.1);lamp(t*4,-27,t>0);lamp(t*4,18,t<0);lamp(t*17,20,t>0);cherry(t*18,-26,1.3);cherry(t*20,16,1.2);cherry(t*42,-26,1.1);cherry(t*41,20,1);cherry(t*19,-44,1.1);cherry(t*42,42,1.2);cherry(t*6,45,.9)}
 // 장독대, 우물, 정자
 for(const[x,z]of[[-25,-4],[25,-3],[-41,-4]])for(let i=0;i<7;i++){const a=i*2.4,r=i*.28;q.push([ball(.45,10),[0x6b3a24,0x7a4630][i%2],x+Math.sin(a)*r,.45,z+Math.cos(a)*r,0,0,0,1,1.15],[cyl(.3,.34,.12,10),0x4a2818,x+Math.sin(a)*r,1,z+Math.cos(a)*r])}for(const[x,z]of[[-25,-4],[25,-3],[-41,-4]])post(x,z,1.9);
 post(40,0,2.6);q.push([cyl(2.6,2.8,.6,6),ST,40,.3,0],[cone(3.4,1.8,6),TL,40,4,0],[ball(.25),GOLDC,40,5,0]);for(let i=0;i<6;i++)q.push([cyl(.13,.13,2.8,6),0x9a2f2a,40+Math.cos(i*PI/3)*2.1,1.9,Math.sin(i*PI/3)*2.1]);
 // 솟을대문
 for(const t of[-1,1])solid(t*4-.5,t*4+.5,29.5,30.5,4.4,0x9a2f2a);roof(q,0,4.5,30,11.5,3.6,1.3);
 X.cages.push([-39,-25],[39,-26],[-41,16],[41,10],[-20,43],[20,43],[0,-46.3],[-20,32])};
