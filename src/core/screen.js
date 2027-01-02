/* ───────── 화면 ───────── */
const R=new T.WebGLRenderer({canvas:$('c'),antialias:true,alpha:true});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const cam=new T.PerspectiveCamera(50,1,.1,160);let W=1,H=1,tall=false;
// 느린 기기에서는 선명함을 한 단계씩 낮춰서 끊기지 않게 한다
const SHARP=[1.75,1.3,1];let sharp=0,slowN=0,slowT=0;
function pace(dt){slowT+=dt;if(++slowN<120)return;const a=slowT/slowN;slowN=slowT=0;if(a>.03&&sharp<SHARP.length-1){sharp++;size()}}
function size(){W=innerWidth||1;H=innerHeight||1;tall=W<H;R.setPixelRatio(Math.min(devicePixelRatio||1,SHARP[sharp]));R.setSize(W,H,false);cam.aspect=W/H;view()}
function view(){cam.clearViewOffset();cam.fov=tall?62:48;if(mode=='forge'||mode=='shop'){const p=$(mode=='shop'?'sp':'fp').getBoundingClientRect();p.width<W*.9?cam.setViewOffset(W,H,p.width/2,0,W,H):cam.setViewOffset(W,H,0,p.height/2,W,H)}else if(mode=='king')cam.setViewOffset(W,H,0,$('king').firstElementChild.offsetHeight*.42,W,H);cam.updateProjectionMatrix()}
function lights(sc,sky,gr,i=1.5,sun=2.4){sc.add(new T.HemisphereLight(sky,gr,i));const d=new T.DirectionalLight(0xfff0d8,sun);d.position.set(8,16,9);d.castShadow=true;d.shadow.mapSize.set(1024,1024);const c=d.shadow.camera;c.left=c.bottom=-19;c.right=c.top=19;c.far=55;d.shadow.bias=-.0015;d.shadow.normalBias=.03;sc.add(d,d.target);return d}

// 작은 조각(불꽃, 먼지, 금화)을 한꺼번에 그리는 통
class Bits{constructor(sc,g,n,m){this.m=new T.InstancedMesh(g,m||new T.MeshBasicMaterial,n);this.m.frustumCulled=false;this.a=Array.from({length:n},()=>({t:0}));this.i=0;sc.add(this.m);for(let i=0;i<n;i++)this.m.setColorAt(i,_c.set(0xffffff));this.up(0)}
 add(x,y,z,vx,vy,vz,c,t=.6,s=1,gr=14,keep=false){const i=this.i=(this.i+1)%this.a.length;this.a[i]={x,y,z,vx,vy,vz,t,T:t,s,gr,keep,r:rnd(6),q:rnd(9,3)};this.m.setColorAt(i,_c.set(c));this.m.instanceColor.needsUpdate=true}
 burst(x,y,z,c,n=8,v=5,s=1,t=.5){for(let i=0;i<n;i++){const a=rnd(PI*2),k=rnd(v,v*.3);this.add(x,y,z,Math.cos(a)*k,rnd(v),Math.sin(a)*k,c,rnd(t,t*.5),s)}}
 up(dt){this.a.forEach((p,i)=>{let s=0;if(p.t>0){if(!p.keep)p.t-=dt;p.vy-=p.gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<.06&&p.vy<0){p.y=.06;p.vy*=-.35;p.vx*=.5;p.vz*=.5;if(Math.abs(p.vy)<.6){p.vy=0;p.q*=.5}}p.r+=p.q*dt;s=p.keep?p.s:p.s*Math.min(1,p.t/p.T*2)}
  this.m.setMatrixAt(i,_m.compose(_v.set(p.x||0,(p.y||0)+(s&&this.gy?this.gy(p.x,p.z):0),p.z||0),_q.setFromEuler(_e.set(p.r||0,p.keep?0:(p.r||0)*.7,0)),_s.setScalar(s)))});this.m.instanceMatrix.needsUpdate=true}}

