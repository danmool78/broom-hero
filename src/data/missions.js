/* ───────── 오늘의 임무: 날마다 세 가지. 날짜로 고르니 모두에게 같은 임무가 나온다 ───────── */
// [세는 것, 몇 번(쉬움, 어려움), 글]. 세는 것은 bump 이름과 같다
const DAILY=[
 [['kill',[40,80],g=>`악당 ${g}명 쓰러뜨리기`],['win',[2,3],g=>`전쟁 ${g}번 이기기`]],
 [['skill',[10,20],g=>`무기 스킬 ${g}번 쓰기`],['gift',[2,4],g=>`하늘에서 온 선물 상자 ${g}개 열기`],['up',[2,4],g=>`강화 ${g}번 해 보기`]],
 [...[['village','한옥 마을'],['city','도시'],['park','놀이공원'],['harbor','해적 항구'],['moon','달나라']].map(([k,n])=>['w_'+k,[1,1],()=>n+'에서 전쟁 이기기']),['raid',[1,1],()=>'거대 대장 쓰러뜨리기'],['folk',[4,4],g=>`한옥 마을에서 갇힌 주민 ${g}명 구하기`]]];
const dayKey=(d=new Date)=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),dayRand=(s,i)=>{let h=2166136261;for(const c of s+'#'+i)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return((h^h>>>15)>>>0)/4294967296};
// 오늘 기록. 날이 바뀌면 새로 시작한다. n 센 수, c 받은 상금 (마지막은 세 가지를 다 했을 때)
const today=()=>{const d=dayKey();if(S.dq.d!=d)S.dq={d,n:{},c:[0,0,0,0]};return S.dq};
const daily=(d=dayKey())=>DAILY.map((l,i)=>{const[k,g,t]=l[dayRand(d,i)*l.length|0],n=g[dayRand(d,i+9)*2|0];return{k,g:n,t:t(n)}});
const dayN=m=>Math.min(m.g,today().n[m.k]||0),dayGold=i=>Math.max(50,Math.round(reward(S.war)*(i==3?1:.4)/10)*10),dayAll=()=>daily().every((m,i)=>today().c[i]);
const dayReady=()=>daily().filter((m,i)=>!today().c[i]&&dayN(m)>=m.g).length+(dayAll()&&!today().c[3]?1:0);
function dayBump(k,n){const q=today(),a=q.n[k]||0;q.n[k]=a+n;const m=daily().find(m=>m.k==k);if(m&&a<m.g&&a+n>=m.g)dayDone(m)}
