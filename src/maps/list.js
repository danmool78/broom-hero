/* ───────── 맵: 한옥 마을, 도시, 놀이공원, 해적 항구, 달나라 ─────────
   한 칸(96×96)을 지어 사방으로 이어 붙인다. 그래서 끝없이 걸어도 마을과 도시가 이어진다.
   L 은 지금 맵의 벽과 길. rep 이면 벽이 칸마다 되풀이된다 */
// 맵마다 자기 파일에서 MAPS(이름, 색)와 BUILD(짓는 방법)에 자기를 적어 넣는다
const MAPS={field:{n:'성'}},BUILD={};
function layout(walls,posts,nav,rep){const d=nav.map(a=>nav.map(()=>1e9)),o={walls,posts,nav,navd:d,rep,box:[Math.min(...walls.map(w=>w[0])),Math.max(...walls.map(w=>w[1])),Math.min(...walls.map(w=>w[2])),Math.max(...walls.map(w=>w[3]))]};L=o;const n=nav.length;
 for(let i=0;i<n;i++)for(let j=i;j<n;j++)if(!walled(...nav[i],...nav[j]))d[i][j]=d[j][i]=Math.hypot(nav[i][0]-nav[j][0],nav[i][1]-nav[j][1]);
 for(let k=0;k<n;k++)for(let i=0;i<n;i++){const a=d[i][k];if(a<1e8)for(let j=0;j<n;j++){const b=a+d[k][j];if(b<d[i][j])d[i][j]=b}}return o}
const LAY={},loc=v=>v-Math.round(v/TILE)*TILE;
// 벽이나 집 속이 아닌 빈 곳인지
function clear(x,z,m=.8){if(L.real)return L.real.clear(x,z,m);if(L.rep){x=loc(x);z=loc(z)}return!L.walls.some(w=>x>w[0]-m&&x<w[1]+m&&z>w[2]-m&&z<w[3]+m)}
// 기와지붕: 처마 끝이 살짝 올라간다
function giwa(w,d,h,up=.7){const g=new T.BoxGeometry(w,.24,d,w>1?10:1,1,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.abs(p.getX(i))/(w/2),b=Math.abs(p.getZ(i))/(d/2);p.setY(i,p.getY(i)+h*Math.pow(Math.max(0,1-b),1.4)+up*a**4*(.3+.7*b))}g.computeVertexNormals();return g}
const pane=(w,h)=>new T.PlaneGeometry(w,h);
