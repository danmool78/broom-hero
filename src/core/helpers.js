const T=THREE,$=i=>document.getElementById(i),PI=Math.PI,rnd=(a=1,b=0)=>b+Math.random()*(a-b),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,UNIT=['억','조','경','해','자','양','구','간','정','재','극','항하사','아승기','나유타','불가사의','무량대수'],
 // 금화는 9999무량대수까지 모을 수 있다. 억부터는 네 자리마다 이름을 바꿔 짧게 쓴다
 GOLDMAX=9999e68,fmt=n=>{if(n<1e8)return Math.round(n).toLocaleString('ko-KR');let i=0,v=Math.min(n,GOLDMAX)/1e8;while(v>=1e4&&i<UNIT.length-1){v/=1e4;i++}v*=1+1e-12;return(v<100?Math.floor(v*10)/10:Math.floor(v))+UNIT[i]};
// 머리말의 금화: 좁은 화면에서 옆 단추를 밀어내지 않게 큰 수는 짧게 (1,234만)
const purse=n=>n>=1e6&&n<1e8?fmt(Math.floor(n/1e4))+'만':fmt(n);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

