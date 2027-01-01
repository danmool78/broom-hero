const FORT=layout(CASTLE,POSTS,NAV,false);
function field(n){L=FORT;const th=THEMES[(n-1)%5],sc=new T.Scene;sc.background=new T.Color(th.sky);sc.fog=new T.Fog(th.sky,34,95);const sun=lights(sc,0xffffff,th.ground,n%5?1.5:1.9,n%5?2.4:2);
 // 같이 싸우는 친구와 나무 자리가 같도록 전쟁 번호로 정해지는 무작위 값을 쓴다
 let sd=n*7919+17;const rnd=(a=1,b=0)=>{sd=sd*16807%2147483647;return b+(a-b)*sd/2147483647},tiles=[],walls=[],hill=()=>0;
 let g=new T.PlaneGeometry(TILE,TILE,40,40);g.rotateX(-PI/2);g=g.toNonIndexed();const p=g.attributes.position,C=new Float32Array(p.count*3);
 const a=new T.Color(th.ground),b=new T.Color(th.path),U=PI*2/TILE,way=(x,z)=>Math.abs(x+Math.sin(z*U*3)*2.5)<2.6||Math.abs(z-38+Math.sin(x*U*2)*3)<2;
 for(let i=0;i<p.count;i+=3){const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3;_c.copy(a).lerp(b,way(x,z)?.75:0).multiplyScalar(rnd(1.04,.93));for(let j=0;j<3;j++)_c.toArray(C,(i+j)*3)}
 g.setAttribute('color',new T.BufferAttribute(C,3));g.computeVertexNormals();
 let q=[];const tree=(x,z,s)=>{const y=hill(x,z)-.1,k=(n-1)%5;if(k==2)q.push([cyl(.28,.32,2.4),th.tree,x,y+1.2*s,z,0,0,0,s],[cyl(.17,.17,.9),th.tree,x+.55*s,y+1.5*s,z,0,0,0,s],[cyl(.13,.13,.6),th.tree,x+.33*s,y+1.15*s,z,0,0,PI/2,s]);
  else if(k==4)q.push([cyl(.06,.3,3.2,6),th.tree,x,y+1.6*s,z,0,0,.1,s],[cyl(.03,.12,1.5,5),th.tree,x+.5*s,y+2*s,z,0,0,-.9,s],[cyl(.03,.1,1.2,5),th.tree,x-.4*s,y+1.7*s,z,0,0,.9,s]);
  else if(k==1)q.push([cyl(.16,.25,1.6,6),DARK,x,y+.8*s,z,0,0,0,s],[rock(1.25),th.tree,x,y+2.4*s,z,rnd(3),rnd(3),0,s],[rock(.85),0xf08a2a,x+.8*s,y+2*s,z+.3,rnd(3),0,0,s]);
  else{q.push([cyl(.16,.24,1,6),DARK,x,y+.5*s,z,0,0,0,s]);for(let i=0;i<3;i++)q.push([cone(1.35-i*.33,1.5,7),k==3&&i?0xffffff:th.tree,x,y+(1.5+i*.85)*s,z,0,i,0,s])}};
 // 처음 싸우는 자리와 성 앞은 비워 둔다
 const q0=q,qa=[],qb=[],zone=(x,z)=>Math.abs(x)>24?0:z<-29?1:z>11?2:0,into=(x,z)=>{q=[q0,qa,qb][zone(x,z)]},open=(x,z,m)=>Math.abs(x)<AX+m&&z>-30&&z<AZ1+14,spot=m=>{for(let k=0;k<20;k++){const x=rnd(TILE/2-1,1-TILE/2),z=rnd(TILE/2-1,1-TILE/2);if(!open(x,z,m)&&!way(x,z)&&!walls.some(w=>Math.hypot(w[0]-x,w[1]-z)<w[2]+1.6))return[x,z]}};
 for(let i=0;i<58;i++){const c=spot(3);if(c){const k=rnd(1.5,.8);into(c[0],c[1]);tree(c[0],c[1],k);walls.push([c[0],c[1],.3*k,zone(c[0],c[1])])}}
 for(let i=0;i<26;i++){const c=spot(2);if(c){const R0=rnd(1.3,.3);into(c[0],c[1]);q.push([rock(R0),th.rock,c[0],R0*.2,c[1],rnd(3),rnd(3),0,1,.8,1]);if(R0>.5)walls.push([c[0],c[1],R0*.85,zone(c[0],c[1])])}}
 q=q0;
 for(let i=0;i<190;i++){const x=rnd(TILE/2,-TILE/2),z=rnd(TILE/2,-TILE/2);into(x,z);q.push([cone(.05,rnd(.35,.18),3),new T.Color(th.ground).multiplyScalar(rnd(1.25,.7)),x,.1,z,rnd(.3,-.3),0,rnd(.3,-.3)])}
 const pg=[q0,qa,qb].map(a=>geo(a));for(let i=0;i<9;i++){const t=new T.Group,gm=mesh(g,mat,false);gm.receiveShadow=true;t.add(gm,...pg.map(a=>{const pm=mesh(a,propMat);pm.castShadow=pm.receiveShadow=true;return pm}));t.position.set((i%3-1)*TILE,0,((i/3|0)-1)*TILE);tiles.push(t);sc.add(t)}
 // 먼 산은 늘 저 멀리에 있다
 const hills=[];for(let i=0;i<24;i++){const t=i*PI/12+rnd(.12,-.12);hills.push([cone(rnd(20,11),rnd(30,16),5),new T.Color(th.rock).lerp(new T.Color(th.sky),.55),Math.sin(t)*80,4,Math.cos(t)*80,0,rnd(3)])}
 const back=new T.Group;back.add(mesh(geo(hills,false),mat,false));heaven(back,th.sky,true);sc.add(back);q=[];
 // 적의 성
 const w=new T.Color(th.rock).multiplyScalar(.9),w2=w.clone().multiplyScalar(.8),fl=w.clone().lerp(new T.Color(0xffffff),.18),rf=(n-1)%5==4?0xff5a1a:0x6b2f7a,GL=[],RO=[],wall=(x0,x1,z0,z1,h)=>{q.push([box(x1-x0,h,z1-z0),w,(x0+x1)/2,h/2,(z0+z1)/2])},
  teeth=(x0,x1,z0,z1,h)=>{const L=Math.hypot(x1-x0,z1-z0),m=Math.round(L/2);for(let i=0;i<=m;i++)q.push([box(1,.8,1),w2,lerp(x0,x1,i/m),h+.4,lerp(z0,z1,i/m)])},
  tower=(x,z,h,k=1)=>q.push([cyl(1.9*k,2.15*k,h,10),w,x,h/2,z],[cyl(2.3*k,2*k,.9,10),w2,x,h,z],[cone(2.5*k,3.2*k,10),rf,x,h+2*k,z],[box(.35,.9,4.1*k),0x2c0816,x,h*.65,z]),
  torch=(x,z,y=2.4)=>{q.push([cyl(.06,.09,.8,6),DARK,x,y-.4,z],[cyl(.16,.08,.18,8),IRON,x,y,z]);GL.push([cone(.15,.5,6),0xff8a2a,x,y+.32,z],[cone(.08,.3,6),0xffe98a,x,y+.28,z+.03])},
  flag=(x,y,z,ry=0)=>q.push([plate([[-.6,0],[.6,0],[.6,-2],[0,-2.6],[-.6,-2]],.03),rf,x,y,z,0,ry],[box(1.5,.12,.12),GOLDC,x,y+.05,z,0,ry],[rock(.25),GOLDC,x,y-1,z,0,ry,0,1,1,.5]);
 for(const[x0,x1,z0,z1,h]of CASTLE)wall(x0,x1,z0,z1,h);
 // 바닥: 마당의 돌, 붉은 융단, 왕좌의 방
 const FL=[];FL.push([box(36,.06,46),fl,0,0,-56],[box(3,.1,46),0xa81c38,0,0,-55.5],[box(3.5,.08,46),GOLDC,0,0,-55.5],[box(20.6,.1,17.6),w2,0,.0,-69.5],[box(3,.14,17.6),0xa81c38,0,0,-69.5]);
 for(let i=0;i<60;i++)FL.push([box(rnd(2.2,1),.08,rnd(1.6,.8)),new T.Color(fl).multiplyScalar(rnd(1.06,.9)),rnd(17,2.5)*(i%2?1:-1),0,rnd(-35,-78)]);
 // 앞문: 아치, 올려진 쇠창살, 활짝 열린 문짝
 q.push([box(4.8,1.6,1.6),w,0,4.9,-33],[box(5.4,.5,2),w2,0,4.05,-33]);for(const t of[-1,1]){q.push([box(.16,3.6,2.1),0x6b3d22,t*2.1,1.8,-35],[box(.2,.16,2.1),IRON,t*2.08,.9,-35],[box(.2,.16,2.1),IRON,t*2.08,2.8,-35]);for(let i=0;i<2;i++)q.push([cone(.09,.5,5),IRON,t*(.6+i),3.6,-33,PI]);tower(t*4.2,-33,7.5,.8);tower(t*18,-33,9.5);tower(t*18,-79,9.5);torch(t*2.9,-34.1);torch(t*2.9,-31.9);flag(t*9.5,4.6,-34,0);flag(t*9.5,4.6,-32,0);teeth(t*6,t*16.5,-33,-33,5.2);teeth(t*18,t*18,-35.5,-76.5,5.2)}
 teeth(-16,11.5,-79,-79,5.2);q.push([box(4.4,1.2,1.6),w,14.5,4.6,-79]);
 // 마당: 우물, 석상, 상자, 과녁
 q.push([cyl(1.3,1.4,.9,12),w2,-10,.45,-46],[cyl(1,1,.1,12),0x3f8fd0,-10,.88,-46],[cyl(.08,.08,2.4),0x6b3d22,-11.1,1.9,-46],[cyl(.08,.08,2.4),0x6b3d22,-8.9,1.9,-46],[cone(1.7,1,4),rf,-10,3.5,-46,0,PI/4]);
 for(const[x,z]of[[-5,-41],[5,-41],[-5,-52],[5,-52]]){q.push([box(1.5,.9,1.5),w2,x,.45,z],[cyl(.34,.5,1.3,8),fl,x,1.5,z],[ball(.36,10),fl,x,2.45,z],[cone(.3,.5,6),fl,x,2.95,z],[box(.12,1.9,.12),fl,x+.55,1.8,z+.2],[plate([[-.3,0],[.3,0],[.2,-.6],[0,-.8],[-.2,-.6]],.1),fl,x-.45,2,z+.3])}
 for(const[x,z,k]of[[13,-41,1],[14.4,-41.3,.8],[13.5,-42.4,.9]])q.push([box(1.3*k,1.3*k,1.3*k),0x8a5a34,x,.65*k,z,0,k*2],[box(1.36*k,.14,1.36*k),0x5a3420,x,.65*k,z,0,k*2]);q.push([box(1,1,1),0x9a6a3c,13.5,1.75,-41.5,0,.5]);
 for(const z of[-48,-52])q.push([cyl(.9,.9,.2,16),0xf2e6c8,15.5,1.5,z,0,0,PI/2],[cyl(.6,.6,.24,16),0xc3263f,15.5,1.5,z,0,0,PI/2],[cyl(.25,.25,.28,16),0xffd24a,15.5,1.5,z,0,0,PI/2],[cyl(.07,.07,1.5),0x6b3d22,15.6,.5,z]);
 // 왕좌의 방: 기둥, 횃불, 긴 식탁, 계단, 왕좌. 지붕은 따로 두어 안에 들어가면 걷는다
 q.push([box(4.8,1.4,1),w,0,5.3,-61],[box(5.2,.3,1.3),GOLDC,0,4.55,-61]);for(const t of[-1,1]){for(const z of POSTZ)q.push([cyl(.45,.5,5.4,10),fl,t*6,2.7,z],[cyl(.7,.5,.4,10),GOLDC,t*6,5.4,z],[cyl(.5,.7,.35,10),w2,t*6,.18,z]);for(const z of[-64.5,-69,-73.5]){torch(t*9.9,z,3);flag(t*10.3,5,z-2,PI/2)}torch(t*2.9,-59.9,3);flag(t*7,5.2,-60,0);teeth(t*3,t*11,-61,-61,6)
  q.push([box(1.5,.14,7),0x8a5a34,t*9.3,.95,-69],[box(.2,.9,.2),DARK,t*9.3,.45,-66.3],[box(.2,.9,.2),DARK,t*9.3,.45,-71.7]);for(let i=0;i<5;i++)q.push(i%2?[cyl(.13,.1,.25,8),GOLDC,t*9.2,1.15,-66.4-i*1.2]:[ball(.2,8),[0xff8a2a,0xd8283a,0x6fc04a][i/2],t*9.4,1.15,-66.4-i*1.2])}
 FL.push([box(8,.24,3.6),fl,0,.1,-76],[box(6,.5,2.6),fl,0,.2,-76.6]);q.push([box(1.9,.5,1.4),0xa81c38,0,.8,-76.8],[box(2.2,3.2,.35),GOLDC,0,2,-77.5],[box(1.6,2.4,.4),0xa81c38,0,2,-77.4],[box(.3,.9,1.4),GOLDC,-1.05,1.1,-76.8],[box(.3,.9,1.4),GOLDC,1.05,1.1,-76.8]);for(let i=-2;i<3;i++)q.push([cone(.16,.7-Math.abs(i)*.1,5),GOLDC,i*.45,3.9,-77.5]);GL.push([rock(.22),0xff3a5a,0,3.35,-77.25]);
 for(let i=0;i<5;i++)GL.push([plate([[-.45,0],[.45,0],[.45,1.5],[0,2.1],[-.45,1.5]],.05),[0x6fc8ff,0xff8ab0,0xffe98a,0x9affb0,0xc89aff][i],-7+i*3.5+(i>2?.0:0),i==2?4.3:2.6,-78.1]);
 RO.push([box(23,.4,19),w2,0,6.2,-70]);for(const t of[-1,1])RO.push([box(12.6,.4,19.6),rf,t*5.7,8.4,-70,0,0,-t*.4]);for(const z of[-60.8,-79.2])RO.push([plate([[-11,0],[11,0],[0,4.6]],.3),w,0,6.3,z]);
 // 깃발
 for(const[z,c]of[[7,0x2f6fd0],[1,0x2f6fd0],[-15,rf],[-22,rf]])for(const s of[-1,1]){const x=s*(AX+1);q.push([cyl(.07,.07,4.2),DARK,x,2.1,z],[plate([[0,0],[1.25,0],[.95,-.45],[1.25,-.9],[0,-.9]],.03),c,x,4,z,0,s>0?PI:0],[ball(.13),GOLDC,x,4.25,z])}
 const fort=mesh(q,propMat);fort.castShadow=fort.receiveShadow=true;const roof=mesh(RO,propMat),lamp=mesh(GL,glowMat);roof.castShadow=roof.receiveShadow=true;roof.userData.keep=lamp.castShadow=false;const floor=mesh(geo(FL,false),mat,false);floor.receiveShadow=true;sc.add(fort,roof,lamp,floor);return{sc,sun,th,tiles,walls,back,roof}}
