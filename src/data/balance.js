// 안경: +3부터 레이저, AI_LV부터 혼자서 싸운다
const AI_LV=7,glassText=l=>(l<3?'얼굴에 쓰면 눈에서 눈부신 빛이 나간다.':'눈에서 나간 레이저가 줄지어 선 적을 모두 꿰뚫는다.')+' 안경 벗기 스킬을 쓰면 눈에서 엄청 굵은 레이저가 쏟아진다.'+(l>=AI_LV?' AI가 주인공을 혼자서 움직이며 싸운다. 전쟁터에서 AI 버튼으로 끄고 켤 수 있다.':'');
const FX={fire:'불꽃',bolt:'번개',wave:'검기',all:'불꽃, 번개, 검기'};
const CHANCE=[1,.95,.9,.8,.7,.6,.5,.45,.4,.35,.3];       // 강화 성공 확률
// 무기, 갑옷, 펫, 말이 모두 같은 규칙을 쓴다. n 은 화면에 보이는 강화 숫자
const cost=n=>Math.min(GOLDMAX,Math.round(8*1.5**Math.min(n,11)*1.42**Math.max(0,n-11))*10);   // 강화 비용
const OVC=.6,OVA=1.35;                                // +11부터의 성공 확률, 한 단계마다 늘어나는 공격력
// 용사 레벨보다 GAPOK 넘게 높은 장비와 펫은 강화가 잘 안 된다. 한 단계 더 높을 때마다 확률이 0.85배, 아무리 낮아도 0.2배
const GAPOK=3,lvGap=n=>Math.max(0,n-heroLv()-GAPOK),gapF=n=>Math.max(.2,.85**lvGap(n));
const upOdds=(n,pity)=>Math.min(1,((CHANCE[n]??OVC)+pity*.1)*gapF(n));
// 실패한 뒤의 확률이 지금보다 몇 % 오르는지. 한 단계 내려가는 것까지 셈한다
const pityUp=(next,ch)=>Math.max(1,Math.round(next*100)-Math.round(ch*100));
function gapNote(n){const g=lvGap(n),e=$('gapn');e.hidden=!g;if(g)e.textContent=`레벨보다 높아 확률↓ · Lv.${n-GAPOK}부터 원래대로`}
// +12부터는 실패하면 한 단계 내려간다. +15, +20처럼 5칸마다 있는 안전한 곳에서는 내려가지 않는다
const canFall=n=>n>11&&n%5!=0;
// 실패: 내려갔으면 내려간 숫자를 돌려준다. 펫과 말은 ov 없이 lv 만 쓴다
function upFail(a){const n=a.lv+(a.ov||0);a.pity++;if(!canFall(n))return 0;a.ov>0?a.ov--:a.lv--;return n-1}
// +20으로, +21로
const toLv=n=>`+${n}${[0,3,6].includes(n%10)?'으로':'로'}`;
function riskNote(n,pity){const e=$('risk'),ch=upOdds(n,pity),f=canFall(n)&&ch<1,p=' (다음 확률 +'+pityUp(upOdds(f?n-1:n,pity+1),ch)+'%)';gapNote(n);e.hidden=false;e.className=f?'down':'safe';e.textContent=ch>=1?'이번에는 꼭 성공해요!':f?`실패하면 ${toLv(n-1)} 내려가요${p}`:n>11?`안전한 곳! 안 내려가요${p}`:`실패해도 안 내려가요${p}`}
