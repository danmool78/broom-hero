/* ── 펫: 네 번 크게 자라고, 그 사이에도 단계마다 이름과 모습이 바뀐다 ── */
const PETS=[{id:'dog',n:['강아지','사냥개','날개 늑대개','지옥문 지킴이'],c:0xc98a4a,price:500,d:'달려가서 악당을 문다. 이기면 금화를 더 물어 온다.'},
{id:'owl',n:['아기 부엉이','숲 부엉이','달빛 부엉이','지혜의 부엉이'],c:0x9a7a5a,price:1500,d:'멀리 있는 악당에게 깃털을 쏜다.'},
{id:'fairy',n:['반딧불이','빛 요정','숲 요정','요정 여왕'],c:0x8affc0,price:3000,d:'내 체력을 계속 채워 준다.'},
{id:'fox',n:['아기 여우','세 꼬리 여우','여섯 꼬리 여우','구미호'],c:0xff8a3a,price:6000,d:'여우불을 던져 악당을 태운다.'},
{id:'dragon',n:['아기 용','꼬마 용','푸른 용','용왕'],c:0x4ab06a,price:15000,d:'불을 뿜어 모여 있는 악당을 한꺼번에 태운다.'}],PTP=['','튼튼한 ','날쌘 '];
const petOf=id=>PETS.find(p=>p.id===id),petLv=id=>S.pets[id]?.lv??0,petName=(id,l)=>l>11?evoName(petOf(id).n[3],l-11):PTP[l%3]+petOf(id).n[l/3|0],petAtk=l=>.4+.06*l+Math.max(0,l-11)*.06,lvCost=l=>cost(Math.min(l,11),Math.max(0,l-11));
