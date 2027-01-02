// E: 지금 들고 있는 무기의 강화 단계. cw: 그 무기의 능력치
const E={get o(){return S.eq=='broom'?S:S.items[S.eq]},get lv(){return this.o.lv},set lv(v){this.o.lv=v},get ov(){return this.o.ov||0},set ov(v){this.o.ov=v},get pity(){return this.o.pity},set pity(v){this.o.pity=v},get p(){return this.o.p||''},set p(v){this.o.p=v},get pw(){return this.o.pw??=[]},set pw(v){this.o.pw=v}};
// 꾸미기 화면에서는 고른 단계의 모습을 보여 준다
let DSE=null,LOOKS={};const ovW=id=>{if(DSE?.id==id)return Math.max(0,DSE.t-MAX);const o=id=='broom'?S:S.items[id];return o&&o.lv==MAX?o.ov||0:0},ovA=id=>{if(DSE?.id=='ar'+id)return Math.max(0,DSE.t-AMAX);const o=id=='base'?S.arm:S.arms[id];return o&&o.lv==AMAX?o.ov||0:0};
const CW={};
const skT=id=>` 스킬: ${skillOf(id).n}.`;
// 공평한 대결: 모두 5단계 무기와 기본 갑옷의 힘으로 겨룬다. 모습은 그대로 둔다
const FAIR=5,fair=()=>mode=='battle'&&!!B?.fair,eLv=()=>fair()?FAIR:E.lv;
// 힘과 빠르기 점수를 더한다
const CWH=new WeakMap;
function cw(id=S.eq,l=E.lv,p=pOf(id)){if(fair())return cwBase(id,FAIR,'');const w=cwGear(id,l,p),a=S.sp.p,s=S.sp.s;if(!w||!a&&!s)return w;let c=CWH.get(w);if(!c||c.a!=a||c.s!=s)CWH.set(w,c={a,s,w:{...w,atk:Math.round(w.atk*(1+hst('p'))),iv:w.iv/(1+hst('s'))}});return c.w}
function cwGear(id,l,p){if(l>MAX)return;const o=l==MAX?ovW(id):0;if(!o)return cwBase(id,l,p);return CW[id+p+'^'+o]??=(()=>{const w=cwBase(id,l,p);return{...w,atk:Math.round(w.atk*OVA**o),n:evoName(id=='broom'?'빗자루':(item(id).ev||item(id).n),o),c:evoOf(o).g,iv:w.iv*Math.max(.7,.985**o),rng:w.shot?w.rng:Math.round((w.rng+Math.min(1.5,.05*o))*10)/10,cdm:Math.max(.5,.98**o),d:w.d+evoText(o)}})()}
function cwBase(id,l,p){const key=id+l+(l==MAX?p:'');return CW[key]??=(()=>{let b=WEAPONS[l];const Q=b.pow&&POW[p],nm=n=>Q?n.replace('울림석',Q.n):n,end=Q?' 깨어난 능력: '+Q.d:'';if(Q)b={...b,pow:p,c:Q.g};if(id=='broom')return{iv:1,arc:1.25,kb:1,def:1,run:1,...b,n:nm(b.n),d:b.d+skT(id)+end};const i=item(id),fx=b.fx&&i.shot?FX[b.fx].replace('검기',i.shot=='mjol'?'더 많은 적을 때리기':i.shot=='gun'?'적을 꿰뚫는 총알':'세 발 동시 발사'):FX[b.fx];return{def:1,run:1,...i,...(MAIN(id)=='mjol'&&{zap:1+mjolForm(l)}),fx:b.fx,pow:b.pow,c:i.shot=='ice'&&!Q?0x9fe8ff:b.c,n:nm(nmOf(id,l)),atk:Math.round(b.atk*i.mul),rng:i.shot?i.rg||10:Math.round((b.rng+i.add)*10)/10,d:(id=='glass'?glassText(l):id=='mjol'?i.d+' '+mjolText(l):id=='gun'?i.d+' '+gunText(l):i.d)+''+(fx?' 특수 효과: '+fx+'.':'')+(id=='glass'?'':skT(id))+end}})()}

