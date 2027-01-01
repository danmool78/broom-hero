/* ── 도시: 달리는 자동차 ── */
MAPS.city={n:'도시',tip:'자동차 조심! 악당도 치여요',th:{k:'c',sky:0x43366e,ground:0x77778c,path:0x8c8ca0,tree:0x3f9a5d,rock:0x8a8a9a,skin:0x9a86e0,cloth:0x23233f,head:'orc'}};
BUILD.city=({q,F,RO,GL,rnd,solid,room,post,X})=>{
 const RD=0x3c3c4c,SW=0xa6a6b4;F.push([box(96,.04,96),SW,0,0,0]);
 for(const z of[22,-30]){F.push([box(96,.06,8),RD,0,.01,z]);for(let i=0;i<16;i++)F.push([box(2.6,.08,.18),0xffe14a,-45+i*6,.01,z])}
 for(const x of[-21,21]){F.push([box(6,.065,96),RD,x,.01,0]);for(let i=0;i<16;i++)F.push([box(.16,.085,2.6),0xffffff,x,.01,-45+i*6])}
 for(const x of[-8,8])for(const z of[22,-30])for(let i=0;i<6;i++)F.push([box(3,.09,.7),0xf4f4f8,x,.01,z-3.2+i*1.28]);
 F.push([cyl(7,7,.1,32),0xc4b8d8,0,0,-4],[cyl(5,5,.12,32),0x9a8ac0,0,0,-4],[plate([0,1,2,3,4,5,6,7,8,9].map(i=>{const a=i*PI/5,r=i%2?1.6:3.8;return[Math.sin(a)*r,Math.cos(a)*r]}),.04),0xffd86a,0,.05,-4,-PI/2]);
 const LIT=[0xffe9a0,0xfff4cc,0x9adfff,0x5a5480,0x5a5480,0x4a4470],
  bld=(x0,x1,z0,z1,h,c,s=0)=>{solid(x0,x1,z0,z1,h,c);const x=(x0+x1)/2,z=(z0+z1)/2,w=x1-x0,d=z1-z0;q.push([box(w+.5,.5,d+.5),new T.Color(c).multiplyScalar(.7),x,h,z],[box(w*.3,1.2,d*.3),0x8a8a9a,x+w*.2,h+.7,z],[cyl(.06,.06,3,5),IRON,x-w*.3,h+1.6,z]);GL.push([ball(.16,6),0xff4a4a,x-w*.3,h+3.1,z]);
   for(let y=3.4;y<h-1;y+=2.1)for(const[n,len,ax]of[[Math.floor(w/2.2),w,0],[Math.floor(d/2.2),d,1]])for(let i=0;i<n;i++)for(const t of[-1,1]){const o=(i+.5)/n*len-len/2,k=LIT[rnd(6)|0];ax?GL.push([pane(1.1,1.2),k,x+t*(w/2+.03),y,z+o,0,t*PI/2]):GL.push([pane(1.1,1.2),k,x+o,y,z+t*(d/2+.03),0,t>0?0:PI])}
   for(const t of[-1,1]){const a=w>d?[x,z+t*(d/2+.5),0]:[x+t*(w/2+.5),z,PI/2],len=Math.min(w,d)*.8;q.push([box(len,.2,1.1),s||0xe0506a,a[0],2.5,a[1],0,a[2]]);GL.push([box(len,.9,1),0xfff0c0,a[0]-(a[2]?t*.47:0),1.5,a[1]-(a[2]?0:t*.47),0,a[2]])}};
 bld(-43,-29,-22,-10,15,0x5a6a9a);bld(-43,-29,-5,5,11,0xa8607a,0x2aa7b8);bld(-43,-29,9,16,8,0x6a8a8a,0xf0a030);bld(29,43,-22,-12,18,0x6a5a9a,0x2aa7b8);bld(29,43,-7,3,10,0x4a7a9a);bld(29,43,7,16,13,0x9a6a5a,0x7ac04a);
 bld(-43,-28,-46,-37,13,0x7a5a8a);bld(-14,-3,-46,-37,17,0x4a5a8a,0xf0a030);bld(3,14,-46,-37,12,0x8a7a6a,0x2aa7b8);bld(28,43,-46,-37,16,0x5a7a8a);bld(-43,-28,31,42,7,0x8a5a6a);bld(3,14,31,41,7,0x5a8a7a,0xf0a030);bld(28,43,31,42,8,0x7a6a9a,0x2aa7b8);
 // 편의점: 들어가면 체력이 찬다
 room(-15,-3,31,42,3.6,0xe8f4ee,-1,'편의점');RO.push([box(12.6,.4,11.6),0xdfe8e4,-9,3.9,36.5],[box(12.8,1,.5),0x2aa86a,-9,3.6,30.8]);GL.push([box(8,.5,.1),0xffffff,-9,3.6,30.5],[box(12.7,.14,.1),0xff9a3a,-9,3.1,30.5]);F.push([box(11.4,.1,10.4),0xf4f0e6,-9,.02,36.5]);
 for(const x of[-13,-5])for(const z of[35.5,38.5]){post(x,z,1.1);q.push([box(1.6,1.7,1),0xd8d8e2,x,.85,z]);for(let i=0;i<8;i++)q.push([box(.3,.34,1.1),[0xff6a6a,0xffd24a,0x6fc8ff,0x8ae06a][(i+z)%4|0],x-.57+i%4*.38,.75+(i>>2)*.6,z])}q.push([box(5,1.1,.8),0x2aa86a,-9,.55,41],[box(.6,.4,.5),0x2c2c3c,-10,1.3,41]);GL.push([box(3,1.7,.06),0xbfeaff,-5.5,1.6,41.55]);
 // 가로등, 신호등, 가로수, 벤치
 for(const x of[-15,15])for(const z of[-24,-10,4,16]){post(x,z,.25);q.push([cyl(.09,.13,5,6),0x3a3a4a,x,2.5,z],[box(1.4,.1,.16),0x3a3a4a,x-Math.sign(x)*.6,5,z]);GL.push([box(.8,.12,.34),0xfff0b0,x-Math.sign(x)*1,4.9,z])}
 for(const[x,z]of[[-16.5,17],[16.5,27],[-25.5,-35],[25.5,-25]]){post(x,z,.25);q.push([cyl(.1,.1,4.4,6),0x3a3a4a,x,2.2,z],[box(.5,1.5,.4),0x23232f,x,4.4,z]);[0xff4a4a,0x7a6a2a,0x2a7a4a].forEach((c,i)=>{for(const t of[-1,1])GL.push([ball(.16,8),c,x,4.85-i*.45,z+t*.2])})}
 for(const t of[-1,1])for(const z of[-17,-3,10]){post(t*12.5,z,.5);q.push([box(1.5,.5,1.5),0x8a7a70,t*12.5,.25,z],[cyl(.12,.16,1.6,6),DARK,t*12.5,1,z],[rock(1.1),0x3f9a5d,t*12.5,2.4,z,1,z]);q.push([box(.6,.12,2.2),0xa8693a,t*12.5,.6,z+4],[box(.5,.5,.14),IRON,t*12.5,.3,z+3.3],[box(.5,.5,.14),IRON,t*12.5,.3,z+4.7])}
 const car=(c,bus)=>{const l=bus?5.6:3.4,h=bus?2:1;return[[box(l,h,1.7),c,0,.35+h/2,0],[box(l*(bus?.94:.55),bus?.9:.75,1.5),0x2a3550,bus?0:-.15,bus?1.7:1.6,0,0,0,0,1,1,bus?1.16:1],[box(l*.5,.12,1.45),c,-.15,bus?2.4:2,0],...[-1,1].flatMap(x=>[-1,1].flatMap(z=>[[cyl(.36,.36,.25,12),0x1b1b24,x*l*.31,.36,z*.8,PI/2]])),...[-1,1].flatMap(z=>[[box(.1,.24,.34),0xfff6c0,l/2+.02,.85,z*.55],[box(.1,.2,.34),0xff3a3a,-l/2-.02,.85,z*.55]])]};
 [[20,11,0,0xf0c02a],[20,11,34,0xe0506a],[20,11,62,0x3aa0e0,1],[24,-13,10,0xffffff],[24,-13,55,0x5ac08a],[-32,12,20,0xe0703a],[-32,12,66,0x8a6ae0],[-28,-10,0,0x3ac0c0,1],[-28,-10,48,0xf0c02a]].forEach(([z,v,o,c,b])=>X.cars.push({z,v,o,l:b?2.9:1.9,g:geo(car(c,b))}))};
