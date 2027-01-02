/* ───────── 제작자가 꾸민 무기의 모습 ───────── */
// DSE: 꾸미는 중 {id 무기, t 단계, d 아직 게임에 안 넣은 모습들}
LOOKS=looksMix();const dsGeos=new Map,dsOf=(id,l)=>{const ar=id.startsWith('armor'),pt=id.startsWith('pet:'),m=pt?'pt'+id.slice(4):ar?'ar'+(id.slice(6)||'base'):MAIN(id),t=l+(pt?0:ar?l==AMAX?ovA(m.slice(2)):0:l==MAX?ovW(id):0),d=DSE?.d[m+'/'+t];return d??LOOKS[m]?.[t]??''};
function dsGeo(id,c,l){id=MAIN(id);const lo=l<7,key=id+c+(lo?'-':''),old=dsGeos.get(key);if(old){dsGeos.delete(key);dsGeos.set(key,old);return old}
 const[V,F,t,m,k,g]=[...c].map(x=>parseInt(x,36)),M=DCM[m][1],dark=_c.set(M).getHSL({}).l<.35,e=kitOf({id:EVO[t].id,m:M,k:DCK[k][1],g:DCG[g][1],h:dark?0x4a3026:0x2b1d22,L:0},'D'+c.slice(2)),q=skel(id,e,F,V,lo);dsGeos.set(key,q);
 // 오래 안 쓴 모양은 치운다
 if(dsGeos.size>48){const[k0,a]=dsGeos.entries().next().value;dsGeos.delete(k0);a.forEach(g=>g?.dispose())}const ks=Object.keys(evoKit).filter(k=>k[0]=='D');if(ks.length>40)delete evoKit[ks[0]];return q}
// 빗자루는 단계마다 만드는 곳이 달라서 한곳에서 고른다
const broomObj=(l,pw)=>{const c=dsOf('broom',l),O=l==MAX?ovW('broom'):0;return c?two(...dsGeo('broom',c,l)):O?two(...evo('broom',O)):weapon(l,pw)};
