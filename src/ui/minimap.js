/* ───────── 작은 지도 ─────────
   지금 맵을 하늘에서 한 번 찍어 두고(shoot), 그 위에 악당과 친구를 점으로 그린다.
   멀리 걸어가거나 새 동네가 지어지면 다시 찍는다 */
const MINI={g:$('mini').getContext('2d'),pic:document.createElement('canvas'),cam:new T.OrthographicCamera(-1,1,1,-1,1,240),b:null,x:0,z:0,t:0,at:0},MR=42,MA=84; // MR: 지도에 보이는 거리, MA: 찍어 두는 거리
function miniShot(){const m=MINI,c=m.cam,a=W/H,k=a<1?[MA,MA/a]:[MA*a,MA];[c.left,c.right,c.top,c.bottom]=[-k[0],k[0],k[1],-k[1]];c.position.set(P.x,120,P.z);c.up.set(0,0,-1);c.lookAt(P.x,0,P.z);c.updateProjectionMatrix();
 // 움직이는 것과 하늘은 감추고, 안개와 그림자는 잠깐 치운다
 const f=B.sc.fog,f0=f&&[f.near,f.far],sun=B.sun,s0=sun.position.clone(),t0=sun.target.position.clone(),hid=[B.back,B.b1,B.b2,B.bits?.m,B.gift?.m,...B.units.flatMap(u=>[u.f.g,u.pet])].filter(o=>o&&o.visible),roof=B.roof.visible,see=SEE.value.w;
 for(const o of hid)o.visible=false;if(f){f.near=1e5;f.far=2e5}sun.position.x+=900;sun.target.position.x+=900;B.roof.visible=true;SEE.value.w=0;
 R.render(B.sc,c);const e=R.domElement,n=Math.min(e.width,e.height);m.pic.width=m.pic.height=384;m.pic.getContext('2d').drawImage(e,(e.width-n)/2,(e.height-n)/2,n,n,0,0,384,384);
 for(const o of hid)o.visible=true;if(f)[f.near,f.far]=f0;sun.position.copy(s0);sun.target.position.copy(t0);B.roof.visible=roof;SEE.value.w=see;m.b=B;m.x=P.x;m.z=P.z;m.at=B.t;m.n=B.sc.children.length}
function miniMap(dt){const m=MINI;if((m.t-=dt)>0&&m.b==B)return;m.t=.1;const e=m.g.canvas,px=Math.round(e.clientWidth*Math.min(2,devicePixelRatio||1));if(!px)return;if(e.width!=px)e.width=e.height=px;
 if(m.b!=B||Math.hypot(P.x-m.x,P.z-m.z)>MA-MR-4||L.real&&B.t-m.at>4&&m.n!=B.sc.children.length)miniShot();
 // 등 뒤와 1인칭 시점에서는 내가 보는 쪽이 위가 되게 돌린다
 const g=m.g,c=px/2,k=c/MR,rot=S.cam>2?yaw-PI:0,cs=Math.cos(rot),sn=Math.sin(rot),to=(x,z)=>{const a=(x-P.x)*k,b=(z-P.z)*k;return[a*cs-b*sn,a*sn+b*cs]},u1=px/104;
 g.setTransform(1,0,0,1,c,c);g.clearRect(-c,-c,px,px);g.save();g.beginPath();g.arc(0,0,c-2*u1,0,7);g.clip();g.fillStyle='#'+B.sc.background.getHexString();g.fillRect(-c,-c,px,px);g.rotate(rot);const s=MA*2*k;g.drawImage(m.pic,(m.x-P.x)*k-s/2,(m.z-P.z)*k-s/2,s,s);g.fillStyle='rgba(255,246,225,.16)';g.fillRect(-c*2,-c*2,px*2,px*2);g.restore();
 const dot=(x,z,r,col,far=true)=>{let[a,b]=to(x,z);const d=Math.hypot(a,b),R0=c-(r+3)*u1,out=d>R0;if(out){if(!far)return;a*=R0/d;b*=R0/d;r*=.72}g.beginPath();g.arc(a,b,r*u1,0,7);g.fillStyle=col;g.fill();g.lineWidth=1.2*u1;g.strokeStyle=col=='#7cc4ff'?'#123a66':'#fff';g.stroke();return[a,b]};
 if(B.gift){const[a,b]=to(B.gift.x,B.gift.z),w=3.4*u1;if(Math.hypot(a,b)<c-6*u1){g.fillStyle='#ffe14a';g.strokeStyle='#260612';g.lineWidth=1.3*u1;g.fillRect(a-w,b-w,w*2,w*2);g.strokeRect(a-w,b-w,w*2,w*2);g.fillStyle='#ff5a7a';g.fillRect(a-w*.28,b-w,w*.56,w*2)}}
 for(const f of B.folk||[])if(!f.ok)dot(P.x+loc(f.x-P.x),P.z+loc(f.z-P.z),3.4,'#ff9ad0');
 for(const u of B.units)if(!u.dead&&!u.hero&&!u.team&&!u.rem)dot(u.x,u.z,2.6,'#7cc4ff',false);
 for(const u of B.units)if(!u.dead&&u.team&&!u.boss&&!u.rem)dot(u.x,u.z,2.9,'#f0213c');
 for(const u of B.units)if(!u.dead&&u.rem)dot(u.x,u.z,4,u.team?'#f0213c':'#1f86ff');
 if(B.boss&&!B.boss.dead){const q=dot(B.boss.x,B.boss.z,6.2,'#d4142c');g.save();g.translate(...q);g.scale(u1,u1);g.beginPath();for(const[x,y]of[[-3.6,2.4],[-4,-2.2],[-1.8,0],[0,-3.2],[1.8,0],[4,-2.2],[3.6,2.4]])g.lineTo(x,y);g.closePath();g.fillStyle='#ffe14a';g.fill();g.restore()}
 // 나: 바라보는 쪽을 가리키는 화살표
 g.save();g.rotate(PI-P.face+rot);g.scale(u1,u1);g.beginPath();g.moveTo(0,-7.5);g.lineTo(5.6,5.6);g.lineTo(0,2.8);g.lineTo(-5.6,5.6);g.closePath();g.fillStyle='#fff';g.strokeStyle='#260612';g.lineWidth=2.2;g.lineJoin='round';g.stroke();g.fill();g.restore()}
