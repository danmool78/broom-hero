/* ───────── 전장 ───────── */
// 전쟁이 시작되는 곳. 이동 범위는 막지 않는다
const AX=15,AZ0=-24,AZ1=9,FARX=1e6;let B=null,TILE=96; // TILE: 이어 붙이는 한 칸. 진짜 동네 맵은 이어 붙이지 않아 아주 크게 둔다
/* ── 적의 성: 앞문(0,-33)으로 들어가면 마당, 그 안쪽 문(0,-61)은 왕좌의 방, 뒷문은 (14.5,-79) ──
   CASTLE 벽 [x0,x1,z0,z1,높이], POSTS 둥근 장애물 [x,z,반지름], NAV 악당이 벽을 돌아갈 때 거치는 곳 */
const CASTLE=[[-18,-2.4,-33.8,-32.2,5.2],[2.4,18,-33.8,-32.2,5.2],[-18.8,-17.2,-79.8,-32.2,5.2],[17.2,18.8,-79.8,-32.2,5.2],[-18,12.4,-79.8,-78.2,5.2],[16.6,18,-79.8,-78.2,5.2],[-11,-2.4,-61.5,-60.5,6],[2.4,11,-61.5,-60.5,6],[-11.5,-10.5,-79,-60.5,6],[10.5,11.5,-79,-60.5,6]],POSTZ=[-64.5,-69,-73.5],
 POSTS=[[-10,-46,1.4],[-5,-41,.9],[5,-41,.9],[-5,-52,.9],[5,-52,.9],[13.7,-41.6,1.3],[0,-77,1.4],...[-18,18].flatMap(x=>[[x,-33,2.1],[x,-79,2.1]]),...[-1,1].flatMap(t=>[...POSTZ.map(z=>[t*6,z,.5]),[t*4.3,-33,1.7],...[-66.5,-68,-69.5,-71].map(z=>[t*9.3,z,1.2])])],
 NAV=[[0,-29.8],[0,-36.5],[0,-57.5],[0,-64],[14.5,-75],[14.5,-82.5],[-22,-29.5],[22,-29.5],[-22,-83],[22,-83],[14.5,-57.5],[-14.5,-57.5]];
const inCastle=u=>Math.abs(u.x)<17.5&&u.z<-33&&u.z>-79,inHall=u=>Math.abs(u.x)<11&&u.z<-61&&u.z>-79;
// 두 곳을 잇는 곧은 길을 성벽이 막는지
function walled(ax,az,bx,bz){if(L.real)return L.real.walled(ax,az,bx,bz);const e=L.box;if(ax<e[0]&&bx<e[0]||ax>e[1]&&bx>e[1]||az<e[2]&&bz<e[2]||az>e[3]&&bz>e[3])return false;const dx=bx-ax,dz=bz-az,m=.25;for(const[x0,x1,z0,z1]of L.walls){let a=0,b=1;if(Math.abs(dx)<1e-6){if(ax<x0-m||ax>x1+m)continue}else{const p=(x0-m-ax)/dx,q=(x1+m-ax)/dx;a=Math.max(a,Math.min(p,q));b=Math.min(b,Math.max(p,q))}if(Math.abs(dz)<1e-6){if(az<z0-m||az>z1+m)continue}else{const p=(z0-m-az)/dz,q=(z1+m-az)/dz;a=Math.max(a,Math.min(p,q));b=Math.min(b,Math.max(p,q))}if(a<b)return true}return false}
let L;
// 벽이 막고 있으면 가장 가까운 문을, 아니면 null 을 돌려준다
function guide(u,t){if(L.real)return L.real.guide(u,t);const ox=L.rep?Math.round(t.x/TILE)*TILE:0,oz=L.rep?Math.round(t.z/TILE)*TILE:0,ux=u.x-ox,uz=u.z-oz,tx=t.x-ox,tz=t.z-oz;if(!walled(ux,uz,tx,tz)){u.way=null;return null}if(u.way&&B.t<u.wayT)return u.way;u.wayT=B.t+rnd(.45,.3);let best=1e8,w=null;const N=L.nav,e=[];N.forEach((p,j)=>{if(!walled(tx,tz,...p))e.push([j,Math.hypot(tx-p[0],tz-p[1])])});N.forEach((p,i)=>{const d0=Math.hypot(ux-p[0],uz-p[1]);if(d0<.6||d0>=best||walled(ux,uz,...p))return;for(const[j,q]of e){const d=d0+L.navd[i][j]+q;if(d<best){best=d;w=p}}});return u.way=w&&[w[0]+ox,w[1]+oz]}
