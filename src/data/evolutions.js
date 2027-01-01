/* ── +12부터의 변신: 단계마다 모양이 통째로 바뀐다 ──
   주제 12가지가 칼날, 머리, 장식의 생김새를 정하고, 무기마다 정해진 뼈대가 그 무기다운 특징을 지킨다.
   같은 주제가 다시 나올 때는 이름, 색, 칼날 배치가 다르다. n 이름, m 몸, g 빛, h 손잡이, k 장식, a 능력, d 설명 */
const EVO=[
{id:'dragon',n:['청룡','흑룡','황룡','백룡','적룡'],m:[0x2f78b8,0x3a3648,0xe0a020,0xeef2f6,0xc0283a],g:[0x6fe8ff,0xff3a6a,0xfff08a,0x7ab8ff,0xffa02a],h:0x3a1a1c,k:0xffd24a,a:'용의 숨결',d:'앞에 있는 적을 불길로 휩쓴다'},
{id:'phoenix',n:['불사조','봉황','주작','태양새','삼족오'],m:[0xff6a2a,0xffb52e,0xd8263a,0xffe08a,0x4a3040],g:[0xffe98a,0xff6ab0,0xffc02a,0xff8a2a,0xff3a2a],h:0x7a1a24,k:0xffe14a,a:'되살아나는 불꽃',d:'주위를 불태우고 체력을 채운다'},
{id:'ice',n:['빙하','눈보라','서리 여왕','북극','만년설'],m:[0x8fd8ff,0xe6f6ff,0xa8b0ff,0x5ab0d8,0xc8fff4],g:[0xe6fbff,0x6fc0ff,0xffc8ff,0xaaffea,0x7ad8ff],h:0x2a4a7a,k:0xffffff,a:'얼음 폭발',d:'적을 얼려 아주 느리게 만든다'},
{id:'sea',n:['크라켄','심해','소용돌이','산호','해신'],m:[0x8a3a8a,0x1f5a7a,0x2aa0a0,0xff7a6a,0x3a62c0],g:[0xffa0e0,0x5affc8,0xaaffff,0xffe0a0,0x8ad8ff],h:0x1c2f4f,k:0xffb0a0,a:'바다의 소용돌이',d:'적을 한곳으로 빨아들인다'},
{id:'mech',n:['로봇','태엽','미래','자석','인공지능'],m:[0xb8c4d0,0xc98f3a,0xf0f4f8,0xd8323a,0x4a5668],g:[0x4affd8,0xffe14a,0x6a8aff,0xffffff,0xff5ac8],h:0x23282f,k:0x6a7684,a:'추적 미사일',d:'가까운 적들에게 미사일을 쏜다'},
{id:'flower',n:['장미','벚꽃','해바라기','연꽃','숲의 왕'],m:[0xd8284a,0xffa8cc,0xffc62e,0xf4d8ff,0x5fb04a],g:[0xffb0c8,0xffffff,0xff9a2a,0xffe98a,0xc8ff6a],h:0x3f6a2a,k:0x5fb04a,a:'꽃보라',d:'꽃잎으로 적을 베고 체력을 많이 채운다'},
{id:'skull',n:['해골','저승사자','유령 왕','미라','그림자'],m:[0xf2ead8,0x4a4658,0xc8fff0,0xd8bf88,0x2c2440],g:[0x7aff6a,0xff3a4a,0x5affff,0xffb52e,0xb06bff],h:0x2c2430,k:0x6a6078,a:'저승의 부름',d:'약해진 적을 한 번에 쓰러뜨린다'},
{id:'star',n:['별','달','은하수','혜성','우주'],m:[0xffd94a,0xe6e8f4,0x6a4ac0,0x4fa0ff,0x2a2a6a],g:[0xffffff,0xfff3a0,0xff9af0,0xffe14a,0x8affff],h:0x2a2460,k:0xffe98a,a:'별 비',d:'하늘에서 별이 쏟아진다'},
{id:'bolt',n:['번개','벼락','폭풍','뇌신','오로라'],m:[0xffe14a,0x4a5a9a,0x7a8a9a,0x8a4ad8,0x3ad8a0],g:[0xffffff,0xffe14a,0x8fe8ff,0xffb0ff,0xd8ffea],h:0x24305a,k:0xdfe8f0,a:'번개 사슬',d:'적에서 적으로 번개가 튄다'},
{id:'tiger',n:['호랑이','백호','흑표범','사자왕','검치호'],m:[0xff9a2a,0xf6f6fa,0x38323e,0xd8a04a,0xb86a3a],g:[0xfff0a0,0x6fc8ff,0xa0ff4a,0xff6a2a,0xffe8c0],h:0x2a1c18,k:0x2a2024,a:'세 줄 할퀴기',d:'앞을 세 번 크게 할퀸다'},
{id:'angel',n:['천사','하늘','새벽','구름','빛의 수호신'],m:[0xffffff,0x9ad0ff,0xffc0a8,0xe0e8f4,0xfff0b0],g:[0xffe98a,0xffffff,0xff9ac8,0x9af0ff,0xffffff],h:0xd8a840,k:0xffd94a,a:'하늘의 심판',d:'빛기둥을 내리고 잠깐 나를 지킨다'},
{id:'lava',n:['용암','화산','운석','마그마','지옥불'],m:[0x5a3430,0x8a3a2a,0x6a5a68,0xa8482a,0x2c1a20],g:[0xff7a1a,0xffc02a,0xff5ad0,0xffe86a,0xff2a1a],h:0x2c1a18,k:0x3a2624,a:'땅 폭발',d:'앞으로 땅이 줄지어 터진다'}],
 EVW=['깨어난','고대의','끝없는','잊힌','빛나는','거대한','분노한','신성한','운명의','마지막','첫 번째','숨겨진','되살아난','시간을 넘은','하늘을 가르는','세상을 흔드는','왕 중의 왕','꿈속의','새로 태어난','영원한'];
const evoOf=o=>{const i=(o-1)%12,T=Math.floor((o-1)/12),e=EVO[i],v=T%5,u=Math.floor(T/5),hs=c=>u?new THREE.Color(c).offsetHSL(u*.137,0,0).getHex():c;return{...e,i,T,o,nm:e.n[v],m:hs(e.m[v]),g:hs(e.g[v]),L:(i*3+T+i%2)%5,u}};
const evoName=(n,o)=>{if(!o)return n;const e=evoOf(o),w=[];for(let u=e.u;u>0;u=Math.floor((u-1)/20))w.unshift(EVW[(u-1)%20]);return[...w,e.nm+'의',n].join(' ')};
const evoNeed=o=>Math.max(3,7-Math.floor(o/10)),evoPow=o=>Math.min(6,1.4+.08*o),evoText=o=>{const e=evoOf(o);return` ${e.a}: ${evoNeed(o)}번 공격할 때마다 ${e.d}. 세기 ${Math.round(evoPow(o)*100)}%.`};

const ovName=evoName,ovHue=o=>new THREE.Color().setHSL(o*.381%1,.9,.62).getHex();
