/* ── +12부터의 변신: 단계마다 모양이 통째로 바뀐다 ──
   주제 12가지가 칼날, 머리, 장식의 생김새를 정하고, 무기마다 정해진 뼈대가 그 무기다운 특징을 지킨다.
   같은 주제가 다시 나올 때는 이름, 색, 칼날 배치가 다르다. n 이름, m 몸, g 빛, h 손잡이, k 장식, a 능력, d 설명 */
const EVO=[
{id:'dragon',n:['청룡','흑룡','황룡','백룡','적룡'],m:[0x1f5f8f,0x2b2a36,0xd9a441,0xe9edf1,0x9c1f30],g:[0x8fe6ff,0xff5a78,0xfff0b0,0x9cc8ff,0xffb35a],h:0x2a1a1c,k:0xe3b552,a:'용의 숨결',d:'앞에 있는 적을 불길로 휩쓴다'},
{id:'phoenix',n:['불사조','봉황','주작','태양새','삼족오'],m:[0xc9502c,0xdca03c,0xa31f33,0xecd08c,0x3a2a36],g:[0xffe3a0,0xff9ac0,0xffd070,0xffae5a,0xff6a4a],h:0x4a1a22,k:0xecc468,a:'되살아나는 불꽃',d:'주위를 불태우고 체력을 채운다'},
{id:'ice',n:['빙하','눈보라','서리 여왕','북극','만년설'],m:[0x9fcfe6,0xe3edf4,0xaab0e4,0x5f9fc0,0xc6e8e2],g:[0xe6fbff,0x8fd0ff,0xf0c8ff,0xb8ffec,0x9ae2ff],h:0x24406a,k:0xe6eef5,a:'얼음 폭발',d:'적을 얼려 아주 느리게 만든다'},
{id:'sea',n:['크라켄','심해','소용돌이','산호','해신'],m:[0x5d2f66,0x1c4a66,0x2a8088,0xd9806e,0x2f4f96],g:[0xffb8e4,0x8affd8,0xb8ffff,0xffe6b8,0xa8e2ff],h:0x1c2f4f,k:0xe4b79c,a:'바다의 소용돌이',d:'적을 한곳으로 빨아들인다'},
{id:'mech',n:['로봇','태엽','미래','자석','인공지능'],m:[0xaab6c2,0xb58544,0xe6ebf0,0xa32a35,0x3f4a5a],g:[0x7affe2,0xffe38a,0x8aa4ff,0xffffff,0xff8ad8],h:0x23282f,k:0xc2a063,a:'추적 미사일',d:'가까운 적들에게 미사일을 쏜다'},
{id:'flower',n:['장미','벚꽃','해바라기','연꽃','숲의 왕'],m:[0xa82640,0xe9a8c2,0xdca93e,0xdcc6ea,0x467f4a],g:[0xffc4d4,0xffffff,0xffc07a,0xffecb0,0xdcffa0],h:0x2f4a2a,k:0xd9bf7a,a:'꽃보라',d:'꽃잎으로 적을 베고 체력을 많이 채운다'},
{id:'skull',n:['해골','저승사자','유령 왕','미라','그림자'],m:[0xdcd3c0,0x3a3846,0xa9dccf,0xbfa672,0x292338],g:[0xa8ffb0,0xff5a68,0x8af4f4,0xffc86a,0xb98cff],h:0x241e28,k:0x9a90a8,a:'저승의 부름',d:'약해진 적을 한 번에 쓰러뜨린다'},
{id:'star',n:['별','달','은하수','혜성','우주'],m:[0xe0ba52,0xd9ddec,0x4c3a92,0x447fc4,0x23245a],g:[0xffffff,0xfff3c0,0xffb8f4,0xffe98a,0xa8ffff],h:0x25204c,k:0xf0d890,a:'별 비',d:'하늘에서 별이 쏟아진다'},
{id:'bolt',n:['번개','벼락','폭풍','뇌신','오로라'],m:[0xe0c64e,0x3c4a80,0x6f7e90,0x6a3fae,0x34997a],g:[0xffffff,0xffe98a,0xa8ecff,0xffc4ff,0xd8ffea],h:0x24305a,k:0xd9e2ea,a:'번개 사슬',d:'적에서 적으로 번개가 튄다'},
{id:'tiger',n:['호랑이','백호','흑표범','사자왕','검치호'],m:[0xd07c2c,0xe9eaef,0x2e2a34,0xb98a42,0x8c5236],g:[0xfff0b8,0x8fd4ff,0xb8ff7a,0xffa06a,0xffe8c0],h:0x2a1c18,k:0xcfa860,a:'세 줄 할퀴기',d:'앞을 세 번 크게 할퀸다'},
{id:'angel',n:['천사','하늘','새벽','구름','빛의 수호신'],m:[0xf3f0e8,0x92bcdf,0xecb7a4,0xd5deea,0xf0e0ac],g:[0xffe9a0,0xffffff,0xffb8d8,0xb8f4ff,0xffffff],h:0x8a6a34,k:0xe3b552,a:'하늘의 심판',d:'빛기둥을 내리고 잠깐 나를 지킨다'},
{id:'lava',n:['용암','화산','운석','마그마','지옥불'],m:[0x4a3432,0x6e3028,0x51485a,0x84402c,0x2c2026],g:[0xff9a4a,0xffcf5a,0xff8ae0,0xffeb96,0xff5a42],h:0x2c1a18,k:0xb0703a,a:'땅 폭발',d:'앞으로 땅이 줄지어 터진다'}],
 EVW=['깨어난','고대의','끝없는','잊힌','빛나는','거대한','분노한','신성한','운명의','마지막','첫 번째','숨겨진','되살아난','시간을 넘은','하늘을 가르는','세상을 흔드는','왕 중의 왕','꿈속의','새로 태어난','영원한'];
const evoOf=o=>{const i=(o-1)%12,T=Math.floor((o-1)/12),e=EVO[i],v=T%5,u=Math.floor(T/5),hs=c=>u?new THREE.Color(c).offsetHSL(u*.137,0,0).getHex():c;return{...e,i,T,o,nm:e.n[v],m:hs(e.m[v]),g:hs(e.g[v]),L:(i*3+T+i%2)%5,u}};
const evoName=(n,o)=>{if(!o)return n;const e=evoOf(o),w=[];for(let u=e.u;u>0;u=Math.floor((u-1)/20))w.unshift(EVW[(u-1)%20]);return[...w,e.nm+'의',n].join(' ')};
const evoNeed=o=>Math.max(3,7-Math.floor(o/10)),evoPow=o=>Math.min(6,1.4+.08*o),evoText=o=>{const e=evoOf(o);return` ${e.a}: ${evoNeed(o)}번 공격할 때마다 ${e.d}. 세기 ${Math.round(evoPow(o)*100)}%.`};

const ovName=evoName,ovHue=o=>new THREE.Color().setHSL(o*.381%1,.9,.62).getHex();
