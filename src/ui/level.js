/* ───────── 용사 레벨: 전쟁터에서 오르기, 능력 고르기 화면 ───────── */
function gainXp(u,k=1){if(B.mode=='duel')return;const a=heroLv(),n=xpOf(NET.role?B.n:Math.min(B.n,S.war),u)*k;S.xp=Math.min(1e12,S.xp+n);B.xp=(B.xp||0)+n;const b=heroLv();if(b>a)heroUp(b)}
function heroUp(l){B.lup=(B.lup||0)+1;if(!P.dead)P.hp=P.max;$('hlb').classList.remove('up');void $('hlb').offsetWidth;$('hlb').classList.add('up');
 say('레벨 업! Lv.'+l,1.8);for(const[R0,c,t]of[[3.2,0xffe14a,.5],[2,0xffffff,.35]])slash(fullG,P.x,P.z,0,R0,c,.25,t,.95).grow=R0;
 for(let i=0;i<36;i++){const a=i/36*PI*2;B.bits.add(P.x+Math.sin(a)*1.1,.2+i%6*.15,P.z+Math.cos(a)*1.1,Math.sin(a)*.6,6+i%5,Math.cos(a)*.6,i%3?0xffd24a:0xfff6c8,.9,1.5,4)}
 [523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.28,'triangle',.13,f),i*85))}
function xpHud(){const[,l,x]=hlNow();$('hlb').textContent='Lv.'+l;$('xpb').style.width=Math.min(1,x/xpNeed(l))*100+'%'}
const pc1=v=>+(v*100).toFixed(1);
function drawLv(){const[,l,x]=hlNow(),n=spLeft(),b=$('lvb');$('lvn').textContent='Lv.'+l;$('lvx').style.width=x/xpNeed(l)*100+'%';$('lvs').textContent=n?`점수 ${n}점!`:'능력 보기';b.classList.toggle('hot',n>0);b.disabled=busy>0;if($('hlv').hidden)return;
 $('hlt').textContent='용사 Lv.'+l;$('hlx').style.width=x/xpNeed(l)*100+'%';$('hli').textContent=l>=LVMAX?'가장 높은 레벨이에요!':`다음 레벨까지 경험치 ${fmt(xpNeed(l)-x)}`;$('hlp').textContent=n?`올릴 수 있는 점수 ${n}점`:'점수를 모두 썼어요';$('hlp').className=n?'on':'';
 $('hll').replaceChildren(...Object.entries(HSTAT).map(([k,h])=>{const li=document.createElement('li'),e=document.createElement('em'),d=document.createElement('div'),t=document.createElement('b'),s=document.createElement('small'),q=document.createElement('button'),v=S.sp[k],full=h.top&&v>=h.top;
  e.style.cssText=`--ic:var(--i-${h.i});--c:${h.c}`;t.textContent=h.n+(v?' '+v:'');s.textContent=h.d(pc1(v*h.v))+(full?'':n?` → ${pc1((v+1)*h.v)}%`:'');q.textContent=full?'다 올림':'올리기';q.id='hl-'+k;q.dataset.k=k;q.disabled=!n||full;d.append(t,s);li.append(e,d,q);return li}));
 $('hlr').hidden=!spUsed()}
$('hll').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k||spLeft()<1||HSTAT[k].top&&S.sp[k]>=HSTAT[k].top)return;S.sp[k]++;save();sfx.up();drawForge();($('hl-'+k).disabled?$('hlc'):$('hl-'+k)).focus({preventScroll:true})};
$('hlr').onclick=()=>{S.sp=fresh().sp;save();sfx.buy();drawForge()};
$('lvb').onclick=()=>{audio();if(busy>0)return;$('hlv').hidden=false;drawLv();$('hlc').focus({preventScroll:true})};$('hlc').onclick=()=>{$('hlv').hidden=true;$('lvb').focus({preventScroll:true})};
