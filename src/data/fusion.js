/* ── 무기 합치기: 아무 무기 두 개를 합친다. 첫째가 쓰는 방법, 둘째가 더해지는 힘. id 는 "첫째+둘째" ── */
const FADJ={dagger:'그림자',shield:'수호',spear:'꿰뚫는',bow:'바람',hammer:'지진',fist:'강철 주먹',whip:'뱀',boom:'회오리',scythe:'영혼',cannon:'폭발',staff:'얼음',book:'마법',pan:'황금',rod:'용궁',katana:'번개',umb:'소나기',axe:'산신령',xbow:'천 발',fan:'태풍',flail:'가시 철퇴',lute:'노래하는',work:'불꽃놀이',club:'도깨비',mjol:'천둥',gun:'연발'},
 FPRE=['갓 합친','단단한','톱니','사냥꾼의','강철','푸른 늑대','은빛 기사의','불꽃','그믐달','용의','황금빛','울림석'],FCOST=10000,FMIN=5,FUS={},MAIN=id=>id.split('+')[0];
function item(id){if(typeof id!='string')return;const i=SHOP.find(i=>i.id==id);if(i||!id.includes('+'))return i;if(FUS[id])return FUS[id];const[a,b,c]=id.split('+'),A=SHOP.find(i=>i.id==a),Q=SHOP.find(i=>i.id==b);if(!A||!Q||c||a==b||a=='glass'||b=='glass')return;
 const n=FADJ[b]+' '+A.n;return FUS[id]={...Q,...A,id,n,fuse:[a,b],price:0,mul:A.mul*1.35,crit:Math.max(A.crit||0,Q.crit||0),def:Math.min(A.def??1,Q.def??1),run:Math.max(A.run??1,Q.run??1),shot:A.shot,arc:A.arc,add:A.add,rg:A.rg,aim:A.aim,n3:A.n3,lunge:A.lunge,iv:A.iv,kb:A.kb,d:`합체 무기: ${A.n} + ${Q.n}. ${A.d} 스킬을 쓰면 두 무기의 기술이 차례로 나간다.`}}
const nmOf=(id,l)=>{const f=item(id);return f.fuse?FPRE[l]+' '+f.n:NAMES[id][l]};
const skillOf=id=>{const f=id!='broom'&&item(id);if(!f?.fuse)return SKILL[id];const[a,b]=f.fuse.map(k=>SKILL[k]);return f.sk??={n:f.n+' 합체기',b:'합체<br>기술',cd:Math.max(a.cd,b.cd)+2,f(){a.f();later(.6,()=>b.f())}}};
