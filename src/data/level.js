/* ───────── 용사 레벨 ─────────
   S.xp: 지금까지 모은 경험치를 모두 더한 값. 줄어들지 않으니 레벨도 내려가지 않는다
   S.sp: 능력마다 쓴 점수. 레벨이 오를 때마다 1점씩 받는다 */
const LVMAX=999,xpNeed=l=>l*(26+4*l);                  // 레벨 l 에서 다음 레벨까지. n번째 전쟁을 한 번 이기면 얻는 만큼이다
const xpAt=l=>{let s=0;for(let i=1;i<l;i++)s+=xpNeed(i);return s};
const xpOf=(n,u)=>n*(u.raid?30:u.boss?12:u.elite?3:1);  // 악당 하나를 잡으면 얻는 경험치
const HSTAT={
p:{n:'힘',i:'sword',c:'#ff7a5a',v:.04,d:k=>`공격력 +${k}%`},
h:{n:'체력',i:'heart',c:'#ff6b9a',v:.05,d:k=>`체력 +${k}%`},
s:{n:'빠르기',i:'dash',c:'#5ac8ff',v:.015,top:20,d:k=>`빠르기 +${k}%`},
l:{n:'행운',i:'star',c:'#ffc62e',v:.03,d:k=>`상금 +${k}%`}};
let hlC=[-1,1,0];
// [레벨, 이 레벨에서 모은 경험치]
function hlNow(){if(hlC[0]!=S.xp){let l=1,x=S.xp;while(l<LVMAX&&x>=xpNeed(l)){x-=xpNeed(l);l++}hlC=[S.xp,l,x]}return hlC}
const heroLv=()=>hlNow()[1],spUsed=()=>Object.keys(HSTAT).reduce((a,k)=>a+S.sp[k],0),spLeft=()=>heroLv()-1-spUsed();
// 능력 점수로 늘어난 비율 (0.2 = 20%)
const hst=k=>S.sp[k]*HSTAT[k].v;
