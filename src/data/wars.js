/* 숫자는 가상 용사(걸음마, 초보, 보통, 잘하는 사람)가 처음부터 100번 해 본 결과로 맞췄다 */
const bigWar=n=>n%5==0;                                // 5번째마다 큰 전쟁: 대장이 세고 상금이 1.5배
const reward=n=>Math.min(GOLDMAX,Math.round(10*1.45**(n-1)*(bigWar(n)?1.5:1))*10);        // 왕의 상금
// 전체 난이도. 1보다 작으면 적의 체력과 때리는 힘이 그만큼 줄어든다
const EASY=.9;
const enemyHp=n=>EASY*24*1.38**(n-1)*(n>10?1.35:1)*(1+.025*(n-1))*.99**Math.max(0,n-60),enemyDmg=n=>EASY*(4+1.6*(n-1)+.07*(n-1)**2)*(3-2*Math.exp(-(n-1)/7))*1.08**Math.max(0,n-12)*(1+.018*(n-1))*.97**Math.max(0,n-20);   // 13번째 전쟁부터는 무한 강화에 맞춰 더 세진다. 뒤쪽 괄호는 용사 레벨에 맞춘 것이다. 20번 뒤로는 추천 무기로 열 번에 예닐곱 번은 이기게 조금씩 덜 아프다
// 대장이 아닌 악당은 갈수록 더 튼튼하다(6번째 전쟁부터 1.5배). 오래 버티는 만큼 한 방은 조금 약하다
const tough=n=>1+Math.min(.5,.1*(n-1)),soft=n=>1-.3*(tough(n)-1);
// 악당 종류. from: 몇 번째 전쟁부터 나오는지, w: 얼마나 자주 나오는지, hp/dmg: 배율
const KIND={std:{n:'졸병',from:1,w:5,hp:1,dmg:1,spd:3.4,rng:1.5},bow:{n:'궁수',from:2,w:2,hp:.7,dmg:1,spd:3.4,rng:9},
wolf:{n:'늑대',from:2,w:2,hp:.6,dmg:.8,spd:6.2,rng:1.4,r:.5},big:{n:'덩치',from:3,w:1.4,hp:2.6,dmg:1.7,spd:2.5,rng:2,sc:1.45,r:.65},slime:{n:'슬라임',from:3,w:1.6,hp:1.1,dmg:.9,spd:2.8,rng:1.4,sc:1.2,r:.55},
shield:{n:'방패병',from:4,w:1.6,hp:1,dmg:1,spd:2.9,rng:1.5},bat:{n:'박쥐',from:5,w:2,hp:.5,dmg:.7,spd:5.2,rng:1.3},bomb:{n:'폭탄병',from:5,w:1.3,hp:.8,dmg:2.4,spd:4.6,rng:1.6},
heal:{n:'주술사',from:6,w:1,hp:1,dmg:0,spd:3,rng:8},mage:{n:'마법사',from:7,w:1.2,hp:.8,dmg:1.25,spd:3,rng:9},ninja:{n:'암살자',from:8,w:1.5,hp:.9,dmg:1.3,spd:5,rng:1.5},golem:{n:'골렘',from:9,w:.8,hp:5,dmg:1.9,spd:1.9,rng:2.4,sc:1.35,r:.95}};
// 쓰러뜨릴 때마다 채우는 체력: 한 전쟁을 다 합쳐도 처음 체력의 60%쯤
const killHeal=()=>Math.min(.03,.6/(B.total||20));
// 왕의 격려: 가장 높은 전쟁에서 연달아 지면 질 때마다 힘이 세진다. 바로 아래 전쟁에서도 받는다 (혼자 할 때만)
const CHEER=10,fairWar=n=>Math.min(n,S.war+2),/* 내 실력보다 훨씬 높은 땅에 도전했을 때 상금과 경험치는 여기까지만 */cheer=n=>!NET.role&&n>=S.war-1&&n<=S.war?Math.min(CHEER,S.ls):0;
const newKinds=n=>Object.keys(KIND).filter(k=>n>1&&KIND[k].from==n),hard=n=>'★'.repeat(Math.min(5,Math.ceil(n/2)))+(n>10?' +'+(n-10):'');
const WARS=[['고블린 들판','고블린 대장'],['단풍 숲의 습격','도끼 오크'],['해골 사막','해골 장군'],['얼음 골짜기','얼음 거인'],['용암 성문','불꽃 악마'],['고블린의 복수','고블린 왕'],['붉은 숲의 오크 군단','오크 대족장'],['저주받은 사막','해골 황제'],['눈보라 요새','서리 군주'],['마왕성','마왕']];
const THEMES=[
{k:0,sky:0x8fd3f5,ground:0x7cc254,path:0xd9bf7e,tree:0x3f9a4d,rock:0x9aa3a8,skin:0x6fbf3a,cloth:0x7a4a2a,head:'goblin'},
{k:1,sky:0xffc79a,ground:0xc98a3e,path:0xe6c48a,tree:0xd9481f,rock:0x9a7f72,skin:0x8a9c4a,cloth:0x5a2f3c,head:'orc'},
{k:2,sky:0xffe0a3,ground:0xe8bf6f,path:0xf5dca0,tree:0x5f9a4a,rock:0xc98f55,skin:0xf2eee0,cloth:0x6b3fa0,head:'skull'},
{k:3,sky:0xbfe6ff,ground:0xeaf5fb,path:0xc5dfee,tree:0x3d7f86,rock:0x8fb3cc,skin:0x6aa9dd,cloth:0x2f4f86,head:'orc'},
{k:4,sky:0x8a2a2a,ground:0x54323a,path:0x8a4a3a,tree:0x2e1a22,rock:0x3a2430,skin:0xd9352a,cloth:0x2a1420,head:'demon'}];
const warName=n=>n<=10?WARS[n-1][0]:'끝없는 전쟁 '+(n-10),bossName=n=>WARS[(n-1)%10][1];

