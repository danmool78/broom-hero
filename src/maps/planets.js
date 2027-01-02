/* ───────── 다른 행성 ─────────
   묠니르를 들고 공중에서 한 번 더 점프하면 간다 (space.js). 맵 고르기에는 안 나온다
   stars: 별이 보이는 밤하늘, grav: 떨어지는 빠르기(보통 24), far: 먼 하늘에 그릴 것, to: "화성으로" */
const planet=(id,o)=>Object.defineProperty(MAPS,id,{value:{space:1,...o}});
const farMat=new THREE.MeshBasicMaterial({vertexColors:true,fog:false});
const farBall=(id,s,x,y,z)=>{const g=makeGlobe(id);g.scale.setScalar(s);g.position.set(x,y,z);return g};
const crater=(F,x,z,r,a,b,c)=>F.push([ring(r,.35,20),a,x,0,z,PI/2,0,0,1,1,1.2],[cyl(r,r,.06,20),b,x,0,z],[cyl(r*.6,r*.6,.08,18),c,x+r*.1,0,z]);

planet('mars',{n:'화성',to:'화성으로',grav:14,th:{k:'ms',sky:0xefb080,ground:0xcf7040,path:0xa85430,tree:0x9a4a2c,rock:0xa8502e,skin:0xff9a5a,cloth:0x4a3a7a,head:'orc'},far:b=>b.add(farBall('moon',.28,40,46,-88),farBall('moon',.16,-52,38,-84),farBall('earth',.12,-16,52,-90))});
BUILD.mars=({q,F,GL,RO,rnd,solid,room,post,X})=>{const W1=0xf2ece4,BL=0x3f8fd0,OR=0xe8743a;
 for(const[x,z,r]of[[-9,-13,2.4],[8,-4,1.6],[-6,13,1.7],[11,16,2.6],[-22,-26,4],[24,22,3.6],[-38,26,4.6],[38,-38,4],[2,38,3]])crater(F,x,z,r,0xe08a58,0x9a4526,0x84381e);
 // 층층이 쌓인 바위 언덕
 const mesa=(x,z,s)=>{post(x,z,2.5*s);for(let i=0;i<5;i++)q.push([cyl((2.3-i*.22)*s,(2.6-i*.22)*s,1.15*s,9),[0xa8502e,0xc4683a,0x93432a,0xd98250,0xa8502e][i],x+(i%2?.12:-.1)*s,(.55+i*1.1)*s,z,0,i*.5])};
 for(const[x,z,s]of[[-19,-17,1],[20,-15,1.3],[-24,8,1.4],[30,6,1.1],[-14,28,1],[18,32,1.5],[-36,-34,1.7],[40,-20,1.5],[-42,0,1.3],[42,40,1.4],[-32,42,1.1],[14,-34,.8]])mesa(x,z,s);
 // 돌다리
 for(const t of[-1,1]){post(t*3.6,26,1.3);q.push([rock(1.9),0xb4582f,t*3.6,1.1,26,1,t,0,1,1.5,1],[rock(1.6),0xc4683a,t*2.8,3.6,26,t,1,0])}q.push([rock(2.2),0xa8502e,0,4.9,26,.4,.2,0,1.5,.6,.9]);
 room(-9,9,-46,-34,3.8,W1,1,'화성 기지');RO.push([box(18.6,.4,12.6),0xdcd4c8,0,4,-40],[new T.SphereGeometry(4,18,7,0,PI*2,0,PI/2),0xa8f0c8,0,4.1,-40],[box(18.8,.5,.3),OR,0,3.6,-33.8]);F.push([box(17.4,.1,11.4),0xe0d6ca,0,.02,-40],[box(3,.12,11.4),OR,0,.02,-40]);
 for(const t of[-1,1])for(let i=0;i<3;i++){const z=-37-i*3;post(t*6.6,z,.9);q.push([box(3,.6,1.4),0x6b3d22,t*6.6,.3,z]);for(let j=-1;j<2;j++)q.push([ball(.34,8),[0x5ac06a,0x7ad85a,0xff6b5a][(i+j+4)%3],t*6.6+j*.9,.85,z],[cone(.16,.5,5),0x3f9a4d,t*6.6+j*.9,1.3,z])}
 // 태양 전지판, 안테나
 for(const[x,z]of[[-27,-6],[-27,-10],[28,-8],[28,-4]]){post(x,z,.7);q.push([cyl(.08,.1,1.6,6),IRON,x,.8,z],[box(3.2,.12,2),0x23408a,x,1.8,z,.5]);GL.push([box(2.9,.13,.06),0x8ad0ff,x,1.82,z,.5])}
 post(31,-30,1.4);q.push([cyl(.5,1.2,4,10),W1,31,2,-30],[new T.SphereGeometry(2.4,16,7,0,PI*2,0,PI/2.6),W1,31,5.4,-30,2.3,0,0],[cone(.14,2,6),OR,31,6,-29]);GL.push([ball(.25,8),0xff4a4a,31,6.6,-28.3]);
 for(let i=0;i<34;i++){const x=rnd(46,-46),z=rnd(46,-46);if(Math.hypot(x,z+5)>17&&!(Math.abs(x)<11&&z<-32))q.push([rock(rnd(.8,.25)),i%2?0xa8502e:0xc4683a,x,.1,z,x,z])}
 // 모래 회오리와 탐사차
 const dust=geo([0,1,2,3,4,5].map(i=>[ring(.5+i*.34,.13+i*.02,14),[0xf0b080,0xe09a68][i%2],Math.sin(i)*.15,.4+i*.75,Math.cos(i)*.15,PI/2,.12*(i%2?1:-1)]),false);for(let i=0;i<3;i++)X.spin.push({g:dust,f:(m,t)=>{const a=t*(.1+i*.03)+i*2.1,r=20+i*8;m.position.set(Math.sin(a)*r,0,Math.cos(a*1.3)*r);m.rotation.y=t*7}});
 X.spin.push({g:geo([[box(2.4,.35,1.5),W1,0,.95,0],[box(1.9,.1,1.9),0x23408a,-.2,1.35,0],[cyl(.06,.06,1.3,6),IRON,.95,1.7,0],[box(.5,.3,.34),W1,.98,2.4,0],[ball(.1,6),0x2a2a38,1.24,2.4,0],...[-.9,0,.9].flatMap(x=>[-.9,.9].map(z=>[cyl(.4,.4,.35,10),0x3a3440,x,.4,z,PI/2]))]),f:(m,t)=>{const a=t*.14+1;m.position.set(Math.sin(a)*15,0,Math.cos(a)*15);m.rotation.y=a}})};

planet('saturn',{n:'토성',to:'토성으로',stars:1,grav:12,th:{k:'st',sky:0x2c1f52,ground:0xe6cc90,path:0xc9a564,tree:0xffd86a,rock:0xb8935a,skin:0xffe28a,cloth:0x6a3fa0,head:'skull'},
 far:b=>{const q=[];for(let i=0;i<5;i++)q.push([new T.RingGeometry(74+i*7.5,80+i*7.5,120,1),[0xf2dca8,0xcfae78,0xffeec4,0xb8945e,0xe2c48a][i],0,0,0]);const m=new T.Mesh(geo(q,false),new T.MeshBasicMaterial({vertexColors:true,fog:false,side:T.DoubleSide,transparent:true,opacity:.8,depthWrite:false}));m.rotation.set(-1.18,.24,0);m.position.y=-8;b.add(m,farBall('moon',.34,46,44,-82),farBall('neptune',.14,-50,50,-76))}});
BUILD.saturn=({q,F,GL,RO,rnd,solid,room,post,X})=>{const GD=0xffc62e,IV=0xfff0cc;
 // 줄무늬 땅
 for(let i=-5;i<6;i++)F.push([box(95.6,.05,1.6+(i&1)),[0xf4dfae,0xd4b06e][i&1],0,0,i*8.6+2]);
 const cry=(x,z,s)=>{post(x,z,.9*s);for(let i=0;i<5;i++){const a=i*1.3,l=(1.7+i%3*.8)*s;GL.push([cone(.32*s,l,5),[0xffe28a,0xffb44a,0xfff6d0][i%3],x+Math.sin(a)*.5*s,l*.4,z+Math.cos(a)*.5*s,Math.cos(a)*.35,0,-Math.sin(a)*.35])}},
  pil=(x,z,h)=>{post(x,z,.8);q.push([box(1.7,.4,1.7),GD,x,.2,z],[cyl(.5,.58,h,10),IV,x,h/2,z],[box(1.6,.4,1.6),GD,x,h,z]);GL.push([ball(.38,10),0xffe98a,x,h+.6,z]);q.push([ring(.75,.08,20),0xd9a860,x,h+.6,z,1.25])};
 for(const s of[-1,1])for(const z of[-27,-18,12,21])pil(s*9,z,4.2);for(const[x,z,h]of[[-24,-8,3],[-26,-13,4.6],[24,10,3.4],[28,7,4.8]])pil(x,z,h);
 for(const[x,z,s]of[[-16,-22,1.2],[17,-10,1],[-18,6,1.1],[18,20,1.4],[-26,30,1.5],[30,-32,1.6],[-38,-36,1.3],[40,18,1.4],[2,34,1.2],[-42,12,1.2]])cry(x,z,s);
 room(-9,9,-46,-34,4.4,IV,1,'토성 신전');RO.push([box(19,.5,13),GD,0,4.6,-40],[new T.SphereGeometry(4.4,20,8,0,PI*2,0,PI/2),0xe2b868,0,4.8,-40],[ring(6.2,.5,40),0xf6dca0,0,6.2,-40,1.45]);F.push([box(17.4,.1,11.4),0xf6e6c0,0,.04,-40],[box(3,.12,11.4),0x8a4fc0,0,.04,-40]);
 for(const t of[-1,1])for(const z of[-37,-43]){post(t*5.6,z,.7);q.push([cyl(.45,.55,4,10),IV,t*5.6,2,z],[cyl(.7,.6,.3,10),GD,t*5.6,.15,z])}post(0,-44,1.4);q.push([box(3,.7,1.6),GD,0,.35,-44]);GL.push([ball(.8,14),0xffd070,0,2,-44],[ring(1.3,.13,28),0xfff0c0,0,2,-44,1.3]);
 // 하늘에 떠다니는 고리 조각과 섬
 const chunk=geo([[rock(1.2),0xb8935a,0,0,0,1,2,0,1.3,.8,1],[rock(.7),0xe2c48a,1.1,.5,.3,2,1],[rock(.5),0xfff0cc,-1,.4,-.4]]);for(let i=0;i<7;i++)X.spin.push({g:chunk,f:(m,t)=>{const a=t*.07+i*PI*2/7,r=21+i%3*5;m.position.set(Math.sin(a)*r,7+i%3*1.6+Math.sin(t*.8+i)*.6,Math.cos(a)*r);m.rotation.set(t*.3+i,t*.2,0)}});
 const isle=geo([[cyl(2.6,2.2,.8,10),0xe6cc90,0,0,0],[cone(2.2,2.8,9),0xb8935a,0,-1.8,0,PI],[cyl(.3,.36,1.6,8),IV,0,1.2,0],[ball(.7,10),GD,0,2.3,0],[ring(1.2,.1,24),0xfff0c0,0,2.3,0,1.3]]);for(const[x,z]of[[-30,-24],[33,28],[-14,42]])X.spin.push({g:isle,f:(m,t)=>{m.position.set(x,7+Math.sin(t*.6+x)*.8,z);m.rotation.y=t*.15}})};

planet('neptune',{n:'해왕성',to:'해왕성으로',stars:1,grav:15,th:{k:'np',ice:1,sky:0x143a80,ground:0xb4e2f4,path:0x8ac4e4,tree:0x7ae0ff,rock:0x6aa8d8,skin:0x7ad0ff,cloth:0x24408a,head:'orc'},
 far:b=>{b.add(farBall('moon',.5,44,42,-80));const g=new T.PlaneGeometry(150,26,40,1),p=g.attributes.position,C=new Float32Array(p.count*4);for(let i=0;i<p.count;i++){const x=p.getX(i),up=p.getY(i)>0;p.setZ(i,-88+Math.sin(x*.09)*9);p.setY(i,(up?56:30)+Math.sin(x*.07+1)*6);_c.set(up?0x8a6aff:0x6affc0);C.set([_c.r,_c.g,_c.b,up?0:.55*Math.max(0,1-Math.abs(x)/78)],i*4)}g.setAttribute('color',new T.BufferAttribute(C,4));const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,fog:false,side:T.DoubleSide,depthWrite:false}));m.position.x=-14;b.add(m)}});
BUILD.neptune=({q,F,GL,RO,rnd,solid,room,post,X})=>{const IC=0xdff5ff,B1=0x8fd0f0;
 const spire=(x,z,s)=>{post(x,z,1.3*s);for(let i=0;i<6;i++){const a=i*1.1,l=(i?2.2+i%3*1:5.4)*s,d=i?.85*s:0;q.push([cone((i?.5:.95)*s,l,6),[0xdff5ff,0x9ad8f6,0x6ab8ea][i%3],x+Math.sin(a)*d,l*.45,z+Math.cos(a)*d,Math.cos(a)*(i?.28:0),0,-Math.sin(a)*(i?.28:0)])}GL.push([cone(.22*s,1.4*s,5),0xaaffff,x+.9*s,.6*s,z+.7*s,.3,0,-.4])};
 for(const[x,z,s]of[[-17,-18,1.1],[18,-20,1.3],[-20,5,1.2],[21,4,1],[-15,24,1.1],[16,27,1.3],[-33,-28,1.7],[36,-34,1.6],[-40,14,1.5],[41,16,1.3],[-30,40,1.2],[34,41,1.5],[3,39,1]])spire(x,z,s);
 // 얼음 호수
 for(const[x,z,r]of[[-9,-9,3],[10,10,2.6],[-26,-10,4],[28,24,4.4],[-6,31,2.6]])F.push([cyl(r+.3,r+.3,.05,22),0xf2fcff,x,0,z],[cyl(r,r,.07,22),0x5ab4e8,x,0,z],[box(r*1.1,.08,.1),0xc8f0ff,x,0,z,0,.6],[box(r*.8,.08,.1),0xc8f0ff,x+.4,0,z+.5,0,-.5]);
 // 얼음집
 for(const[x,z]of[[-31,0],[32,-6],[-34,-6]]){post(x,z,2.7);q.push([new T.SphereGeometry(2.6,14,7,0,PI*2,0,PI/2),IC,x,0,z],[cyl(1,1,1.8,12),B1,x,.5,z+2.3,PI/2],[cyl(.7,.7,1.84,12),0x1c3a6a,x,.5,z+2.32,PI/2])}
 // 물을 뿜는 구멍: 밟으면 높이 솟는다
 X.pads.push([-10,-20],[10,-16],[-12,14],[13,-2],[24,-12],[-24,20]);for(const[x,z]of X.pads){F.push([cyl(1.5,1.6,.3,18),IC,x,0,z],[cyl(1.15,1.15,.34,18),0x2a7ad0,x,0,z],[cyl(.6,.6,.36,14),0xaaffff,x,0,z]);X.spin.push({g:jetG??=geo([[cyl(.2,.5,2.2,10),0xbff4ff,0,1.1,0],[ball(.5,8),0xffffff,0,2.3,0],[ball(.32,8),0xdff8ff,.45,2,.1],[ball(.3,8),0xdff8ff,-.4,1.9,.2]],false),f:(m,t)=>{const k=Math.max(.02,Math.sin(t*1.7+x));m.position.set(x,0,z);m.scale.set(.6+k*.5,k,.6+k*.5)}})}
 room(-9,9,-46,-34,4,0xa8dcf4,1,'얼음 동굴');RO.push([box(18.6,.4,12.6),IC,0,4.2,-40]);for(let i=0;i<14;i++)RO.push([cone(.7+i%3*.3,1.6+i%4*.7,6),i%2?IC:B1,-8.4+i*1.3,5,-40+(i%3-1)*3.6]);F.push([box(17.4,.1,11.4),0xc8ecfa,0,.02,-40],[box(3,.12,11.4),0x4a9ae0,0,.02,-40]);for(const t of[-1,1]){post(t*6.4,-43,1);GL.push([cone(.6,3,6),0x8affff,t*6.4,1.4,-43],[cone(.35,1.9,6),0xc0a0ff,t*5.6,.9,-42.5,.2,0,t*.3]);post(t*6.6,-37,.9);q.push([rock(1.1),0x6ab8ea,t*6.6,.5,-37])}
 for(let i=0;i<24;i++){const x=rnd(46,-46),z=rnd(46,-46);if(Math.hypot(x,z+5)>17&&!(Math.abs(x)<11&&z<-32))q.push([rock(rnd(.7,.25)),i%2?0xdff5ff:0x8fc8ea,x,.1,z,x,z])}};
let jetG=null;

planet('venus',{n:'금성',to:'금성으로',grav:21,th:{k:'vn',sky:0xe8933a,ground:0x8a5238,path:0x6a3a2a,tree:0xff7a2a,rock:0x6a3a2c,skin:0xff6a3a,cloth:0x3a1a2a,head:'demon'},far:b=>b.add(farBall('earth',.13,34,50,-88))});
BUILD.venus=({q,F,GL,RO,rnd,solid,room,post,X})=>{const DK=0x4a2a26,BR=0x6e3e30;
 // 용암 웅덩이와 갈라진 땅
 for(const[x,z,r]of[[-10,-11,2.2],[11,-5,1.9],[-8,15,2.3],[12,19,2.6],[-28,-16,4],[30,-20,3.4],[-34,20,4.2],[34,34,4.4],[2,36,2.8]]){F.push([ring(r,.4,18),DK,x,.02,z,PI/2]);GL.push([cyl(r,r,.06,20),0xff6a1a,x,.01,z],[cyl(r*.6,r*.55,.08,16),0xffb52e,x+.2,.01,z],[cyl(r*.25,r*.25,.1,10),0xffef9a,x-.2,.01,z+.2])}
 for(let i=0;i<16;i++){const x=rnd(44,-44),z=rnd(44,-44);if(Math.hypot(x,z+4)>9&&!(Math.abs(x)<12&&z<-31)){const a=rnd(PI);for(let j=0;j<4;j++)GL.push([box(1.7,.05,.14),0xff8a2a,x+Math.sin(a)*j*1.4,.01,z+Math.cos(a)*j*1.4,0,a+PI/2+(j%2?.5:-.5)])}}
 const volc=(x,z,s)=>{post(x,z,3.2*s);q.push([cyl(1.1*s,3.4*s,4.6*s,11),BR,x,2.3*s,z],[cyl(1.15*s,1.5*s,.6*s,11),DK,x,4.5*s,z]);GL.push([cyl(.9*s,.9*s,.1,11),0xffb52e,x,4.82*s,z]);for(let i=0;i<4;i++){const a=i*1.57+x;GL.push([cyl(.13*s,.3*s,3.9*s,6),i%2?0xff6a1a:0xff9a2a,x+Math.sin(a)*1.98*s,2.75*s,z+Math.cos(a)*1.98*s,-Math.cos(a)*.47,0,Math.sin(a)*.47])}
  for(let k=0;k<3;k++)X.spin.push({g:puffG??=geo([[ball(1,9),0x6a4a46],[ball(.7,8),0x7e5a52,.8,.2,.2],[ball(.6,8),0x5a3e3c,-.7,.1,-.2]],false),f:(m,t)=>{const u=(t*.16+k/3+x*.1)%1,v=u<0?u+1:u;m.position.set(x+v*2.4,4.8*s+v*7,z);m.scale.setScalar(s*(.35+v*1.3)*Math.min(1,(1-v)*4))}})};
 for(const[x,z,s]of[[-20,-24,1.1],[22,-26,1.2],[-23,6,1],[25,8,1.3],[-38,-36,1.5],[40,-4,1.2],[-16,34,1.2],[20,40,1]])volc(x,z,s);
 const spike=(x,z,s)=>{post(x,z,.9*s);for(let i=0;i<4;i++)q.push([cone(.55*s,(3.4-i*.6)*s,5),i%2?BR:DK,x+Math.sin(i*1.7)*.6*s,(1.5-i*.25)*s,z+Math.cos(i*1.7)*.6*s,Math.cos(i*1.7)*.2,0,-Math.sin(i*1.7)*.2])};for(const[x,z,s]of[[-17,-5,1],[17,-13,1.2],[17,2,.9],[-15,23,1.1],[16,28,1.2],[-30,34,1.3],[36,20,1.1],[-42,4,1.2],[8,42,1]])spike(x,z,s);
 room(-9,9,-46,-34,4,BR,1,'용암 대장간');RO.push([box(18.8,.5,12.8),DK,0,4.2,-40],[cyl(1,1.3,3,10),BR,5.6,5.6,-43]);RO.push([cyl(.8,.8,.1,10),0xffb52e,5.6,7.12,-43]);F.push([box(17.4,.1,11.4),0x5a3830,0,.02,-40],[box(3,.12,11.4),0xa83a2a,0,.02,-40]);post(5.6,-43,1.7);q.push([box(3,2.6,2.6),DK,5.6,1.3,-43.4]);GL.push([box(1.7,1.2,.1),0xff8a2a,5.6,1,-42.05]);post(-5.6,-42,1.1);q.push([cyl(.7,.9,.8,10),0x6b3d22,-5.6,.4,-42],[box(1.9,.5,.8),IRON,-5.6,1.05,-42],[cone(.35,1,6),IRON,-6.9,1.1,-42,0,0,PI/2]);
 for(let i=0;i<24;i++){const x=rnd(46,-46),z=rnd(46,-46);if(Math.hypot(x,z+5)>17&&!(Math.abs(x)<11&&z<-32))q.push([rock(rnd(.8,.3)),i%2?DK:BR,x,.1,z,x,z])}};
let puffG=null;
