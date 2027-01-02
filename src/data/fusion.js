/* ── 무기 합치기: 아무 무기 두 개를 합친다. 첫째가 쓰는 방법, 둘째가 더해지는 힘. id 는 "첫째+둘째" ── */
const FADJ={dagger:'그림자',shield:'수호',spear:'꿰뚫는',bow:'바람',hammer:'지진',fist:'강철 주먹',whip:'뱀',boom:'회오리',scythe:'영혼',cannon:'폭발',staff:'얼음',book:'마법',pan:'황금',rod:'용궁',katana:'번개',umb:'소나기',axe:'산신령',xbow:'천 발',fan:'태풍',flail:'가시 철퇴',lute:'노래하는',work:'불꽃놀이',club:'도깨비',mjol:'천둥'},
 FPRE=['갓 합친','단단한','톱니','사냥꾼의','강철','푸른 늑대','은빛 기사의','불꽃','그믐달','용의','황금빛','울림석'],FCOST=10000,FMIN=5,FUS={},MAIN=id=>id.split('+')[0];
function item(id){if(typeof id!='string')return;const i=SHOP.find(i=>i.id==id);if(i||!id.includes('+'))return i;if(FUS[id])return FUS[id];const[a,b,c]=id.split('+'),A=SHOP.find(i=>i.id==a),Q=SHOP.find(i=>i.id==b);if(!A||!Q||c||a==b||a=='glass'||b=='glass')return;
 const n=FADJ[b]+' '+A.n;return FUS[id]={...Q,...A,id,n,fuse:[a,b],price:0,mul:A.mul*1.35,crit:Math.max(A.crit||0,Q.crit||0),def:Math.min(A.def??1,Q.def??1),run:Math.max(A.run??1,Q.run??1),shot:A.shot,arc:A.arc,add:A.add,rg:A.rg,aim:A.aim,n3:A.n3,lunge:A.lunge,iv:A.iv,kb:A.kb,d:`합체 무기: ${A.n} + ${Q.n}. ${A.d} 스킬을 쓰면 두 무기의 기술이 차례로 나간다.`}}
/* ── 변신: 강화하다 보면 아예 다른 무기 모양이 된다. 싸우는 방법은 그대로다 ──
   +5, +7, +9 그리고 +12부터. +12부터는 네 번에 한 번 제 모습으로 돌아온다. 주먹과 안경은 몸에 끼는 것이라 그대로 둔다 */
const BODYN={axe:'도끼',spear:'창',scythe:'낫',katana:'칼',hammer:'망치',staff:'지팡이',flail:'철퇴',umb:'우산',club:'방망이',broom:'빗자루',xbow:'쇠뇌',cannon:'대포',lute:'비파',bow:'활',fan:'부채',book:'책',work:'폭죽'},
 MORM=['axe','spear','scythe','katana','hammer','staff','flail','umb','club','broom'],MORR=['xbow','staff','cannon','bow','lute','book','umb','work','fan'],MORT=['bow','staff','cannon','book','xbow','fan','lute','work','umb'],
 bodyOf=(i0,l,o)=>{const id=MAIN(i0);if(id=='fist'||id=='glass'||!o&&(id=='broom'||id=='mjol'||![5,7,9].includes(l))||o&&o%4==0)return id;
  const f=SHOP.find(a=>a.id==id),nm=id=='broom'?'빗자루':f.ev||f.n,q=(MORT.includes(id)&&id!='umb'?MORR:MORM).filter(b=>b!=id&&!nm.endsWith(BODYN[b])&&!(id=='mjol'&&b=='hammer')),h=id.length*3+id.charCodeAt(0);return q[(h+(o?o-1-(o>>2)+3:(l-5)/2))%q.length]},
 // 변신했을 때 앞에 붙는 말: 원래 무기가 무엇이었는지 알려 준다
 BODYK={dagger:'쌍둥이',shield:'방패',spear:'긴',axe:'쌍날',hammer:'거대',scythe:'저승',staff:'얼음',club:'도깨비',flail:'사슬',mjol:'오딘',book:'마법',fist:'주먹'},
 bodyK=id=>{if(id=='broom')return'빗자루';const f=item(id),m=MAIN(id),k=BODYK[m]||SHOP.find(a=>a.id==m).n;return f.fuse?FADJ[f.fuse[1]]+' '+k:k},
 bodyNm=(id,l,o)=>{const b=bodyOf(id,l,o);return b==MAIN(id)?'':bodyK(id)+' '+BODYN[b]};
const nmOf=(id,l)=>{const f=item(id),b=bodyNm(id,l,0);return b?FPRE[l]+' '+b:f.fuse?FPRE[l]+' '+f.n:NAMES[id][l]};
const skillOf=id=>{const f=id!='broom'&&item(id);if(!f?.fuse)return SKILL[id];const[a,b]=f.fuse.map(k=>SKILL[k]);return f.sk??={n:f.n+' 합체기',b:'합체<br>기술',cd:Math.max(a.cd,b.cd)+2,f(){a.f();later(.6,()=>b.f())}}};
