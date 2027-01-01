const T=THREE,$=i=>document.getElementById(i),PI=Math.PI,rnd=(a=1,b=0)=>b+Math.random()*(a-b),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,fmt=n=>{if(n<1e8)return Math.round(n).toLocaleString('ko-KR');const U=['억','조','경','해','자','양','구','간','정'];let i=0,v=n/1e8;while(v>=1e4&&i<U.length-1){v/=1e4;i++}return(v<1e4?v.toFixed(v<100?1:0):v.toExponential(1).replace('e+','×10^'))+U[i]};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

