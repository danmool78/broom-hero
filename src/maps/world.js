// 카메라와 영웅 사이를 가리는 나무와 성벽은 그 부분만 뚫어 보인다
const SEE={value:new THREE.Vector4(0,0,-1,0)},propMat=new THREE.MeshLambertMaterial({vertexColors:true});
const seeThrough=s=>{s.uniforms.uSee=SEE;s.fragmentShader='uniform vec4 uSee;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
 if(uSee.w>0.){vec3 v=-vViewPosition;float t=clamp(dot(v,uSee.xyz)/dot(uSee.xyz,uSee.xyz),0.,1.),d=length(v-uSee.xyz*t);if(t<.96&&(d<uSee.w||d<uSee.w*1.5&&mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)<.5))discard;}`)};
propMat.onBeforeCompile=s=>{seeThrough(s);INK(s)};
const glowSee=new THREE.MeshBasicMaterial({vertexColors:true});glowSee.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','varying vec3 vViewPosition;\n#include <common>').replace('#include <project_vertex>','#include <project_vertex>\nvViewPosition=-mvPosition.xyz;');s.fragmentShader='varying vec3 vViewPosition;\n'+s.fragmentShader;seeThrough(s);HIDE(s)};
// 영웅 둘레로 땅을 옮겨 깐다
function roam(){const x=P.x,z=P.z;if(L.real)L.real.step(x,z);B.tiles.forEach((t,i)=>t.position.set((Math.round(x/TILE)+i%3-1)*TILE,0,(Math.round(z/TILE)+(i/3|0)-1)*TILE));if(L.rep){const a=loc(x),b=loc(z),q=B.rooms.find(r=>a>r[0]&&a<r[1]&&b>r[2]&&b<r[3]);B.roof.visible=!(q&&S.cam<3);if(q!=B.in){B.in=q;if(q&&!B.end&&mode=='battle'){const eat=!B.ate?.includes(q[4])&&!P.dead;if(eat){(B.ate??=[]).push(q[4]);P.hp=Math.min(P.max,P.hp+P.max*.4);sfx.buy()}say(q[4]+(eat?' · 체력 회복!':''),1.5)}}
  // 집이 영웅을 가리면 구멍을 크게 낸다
  const ox=x-a,oz=z-b,hid=!q&&S.cam<4&&walled(a,b,cam.position.x-ox,cam.position.z-oz);B.see=lerp(B.see??2,hid?S.cam<3?6:3:2,.12)}else{for(const t of B.tiles){const a=!Math.round(t.position.x),k=Math.round(t.position.z/TILE);t.children[2].visible=!(a&&k==0);t.children[3].visible=!(a&&k==-1)}{const h=inHall(P)?2:inCastle(P)?1:0;B.roof.visible=!(h==2&&S.cam<3);if(h!=(B.in||0)){if(h>(B.in||0)&&!B.end&&mode=='battle'){say(h==2?'왕좌의 방':'적의 성 안',1.4);sfx.horn()}B.in=h}}}B.back.position.set(x,0,z);cam.updateMatrixWorld();const v=_v.set(x,P.y+1.1+(P.flr||0),z).applyMatrix4(cam.matrixWorldInverse);SEE.value.set(v.x,v.y,v.z,S.cam==4?0:L.rep?B.see:S.cam<3&&P.z<-29&&P.z>-90&&Math.abs(P.x)<24?3:1.5)}
// 거대 대장도 문을 지날 수 있게 벽에 닿는 몸집은 줄여 잰다
const wide=u=>Math.min(u.r,1.1);
// 벽 속인지
const buried=(x,z)=>{if(L.real)return L.real.buried(x,z);if(L.rep){x=loc(x);z=loc(z)}return L.walls.some(w=>x>w[0]&&x<w[1]&&z>w[2]&&z<w[3])};
/* 아무도 벽을 지나가지 못한다: 지난번 자리에서 지금 자리까지 조금씩 옮겨 보며 벽에 막히면 거기서 멈춘다.
   빠르게 구르거나 멀리 날아가거나 기술로 순간이동해도 마찬가지다. 일부러 옮길 때는 warp 를 쓴다 */
function keep(u){if(u.gx==null){bump2(u);u.gx=u.x;u.gz=u.z;return}const dx=u.x-u.gx,dz=u.z-u.gz,n=clamp(Math.ceil(Math.hypot(dx,dz)/.3),1,120);let x=u.gx,z=u.gz;const was=buried(x,z);for(let i=0;i<n;i++){u.x=x+dx/n;u.z=z+dz/n;bump2(u);if(!was&&buried(u.x,u.z)){u.x=x;u.z=z;if(n>1)break}x=u.x;z=u.z}u.gx=u.x;u.gz=u.z}
const warp=u=>{u.gx=null};
// 나무, 바위, 성벽, 로켓은 통과하지 못하고 옆으로 비켜 간다
function bump2(u){if(L.real){L.real.push(u);return}if(B.rk&&!B.rk.away){const dx=u.x-B.rk.x,dz=u.z-B.rk.z,d=Math.hypot(dx,dz)||.01,R0=1.9+wide(u)*.8;if(d<R0){u.x+=dx/d*(R0-d)-dz/d*.02;u.z+=dz/d*(R0-d)+dx/d*.02}}if(!u.boss&&!(u.y>1.2)){const tx=Math.round(u.x/TILE),tz=Math.round(u.z/TILE),lx=u.x-tx*TILE,lz=u.z-tz*TILE;for(const w of B.walls){if(w[3]&&!tx&&tz==1-w[3])continue;const dx=lx-w[0],dz=lz-w[1],R0=w[2]+u.r*.8;if(dx>R0||dx<-R0||dz>R0||dz<-R0)continue;const d=Math.hypot(dx,dz)||.01;if(d<R0){u.x+=dx/d*(R0-d)-dz/d*.02;u.z+=dz/d*(R0-d)+dx/d*.02}}}
 if(L.rep){const ox=Math.round(u.x/TILE)*TILE,oz=Math.round(u.z/TILE)*TILE;block(u,ox,oz);return}if(u.z>-29||u.z<-84||Math.abs(u.x)>24)return;
 for(const[x,z,R1]of POSTS){const dx=u.x-x,dz=u.z-z,R0=R1+wide(u)*.7,d=Math.hypot(dx,dz)||.01;if(d<R0){u.x+=dx/d*(R0-d)-dz/d*.03;u.z+=dz/d*(R0-d)+dx/d*.03}}
 block(u,0,0)}
function block(u,ox,oz){const k=wide(u)*.9;for(const[x0,x1,z0,z1]of L.walls){const a=u.x-ox-x0+k,b=x1+k-u.x+ox,c=u.z-oz-z0+k,d=z1+k-u.z+oz,m=Math.min(a,b,c,d);if(m<=0)continue;if(m==a)u.x-=a;else if(m==b)u.x+=b;else if(m==c)u.z-=c;else u.z+=d}}
