function endWar(){netOver();if(B.mode){const raid=B.mode=='raid',k=raid?B.won?4:.5*(1-(B.boss?B.boss.hp/B.boss.max:1)):B.won?.3:.1,base=Math.round(reward(raid?B.n:S.war)*k),luck=raid?Math.round(base*hst('l')):0,bonus=(raid&&B.won?Math.round(base*.4*P.hp/P.max):0)+luck;S.gold+=base+bonus;save();king({luck,xp:B.xp,lup:B.lup,mode:B.mode,won:B.won,base,bonus,n:B.n});return}
 const pr=B.kills/(B.total+1);let base,bonus,pum=0,dog=0;if(B.won){base=reward(fairWar(B.n));pum=wears('pumpkin')?Math.round(base*(.15+aLv()*.02)):0;dog=S.pet=='dog'?Math.round(base*(.1+petLv('dog')*.01)):0;bonus=Math.round(base*.4*P.hp/P.max)+Math.round(B.pan||0)+pum+dog}else{base=Math.round(reward(Math.min(B.n,S.war))*.35*pr);bonus=0}
 const mapb=B.won&&!S.mw[warMap()]?Math.round(base*.5):0;if(B.won)S.mw[warMap()]=1;const luck=Math.round(base*hst('l'));bonus+=mapb+luck;const first=B.won&&B.n==S.war;S.gold+=base+bonus;if(first){S.war++;S.ls=0}else if(B.lost&&B.n==S.war&&!NET.role&&!B.land)S.ls=Math.min(CHEER,S.ls+1);save();/* 땅따먹기는 대장간에서 고른 전쟁을 바꾸지 않는다 */if(!B.land||first)sel=B.won?Math.min(S.war,B.n+1):Math.min(S.war,B.n);king({luck,xp:B.xp,lup:B.lup,mapb,map:warMap(),pum,dog,pan:B.won?Math.round(B.pan||0):0,won:B.won,base,bonus,n:B.n,first,ch:B.lost?cheer(B.n):0})}

/* ───────── 왕의 방 ───────── */
let KR;
function makeKing(){const sc=new T.Scene;sc.background=new T.Color(0x6d1a30);sc.fog=new T.Fog(0x6d1a30,16,42);lights(sc,0xffe9d8,0x7d2a3a,1.7,2.3);const q=[],st=0xd8b8a8;
 for(let x=-9;x<9;x++)for(let z=-7;z<8;z++)q.push([box(1.98,.1,1.98),(x+z)%2?0xb98a80:0xa87068,x*2+1,-.06,z*2]);
 q.push([box(3.4,.04,22),0xc3263f,0,.02,4],[box(.16,.05,22),GOLDC,-1.6,.03,4],[box(.16,.05,22),GOLDC,1.6,.03,4],[box(40,14,.5),0x8a2f45,0,7,-9]);
 for(let i=0;i<3;i++)q.push([box(8-i*1.3,.35,4.6-i*.9),i%2?st:0xe8cfc0,0,.17+i*.35,-5.4]);
 q.push([box(3.5,.03,1),0xc3263f,0,1.06,-4.4]);
 for(const s of[-1,1])for(const z of[-6,-1,4]){q.push([cyl(.55,.6,9,12),st,s*6.4,4.5,z],[box(1.6,.5,1.6),GOLDC,s*6.4,.25,z],[box(1.6,.5,1.6),GOLDC,s*6.4,8.4,z])}
 for(const x of[-4.2,4.2])q.push([plate([[-.9,0],[.9,0],[.9,-4.2],[0,-5],[-.9,-4.2]],.04),0x2f6fd0,x,7.6,-8.6],[plate([[0,.7],[.6,.2],[.4,-.6],[-.4,-.6],[-.6,.2]],.05),GOLDC,x,5.4,-8.5]);
 // 왕좌
 q.push([box(1.9,.7,1.4),GOLDC,0,1.4,-5.9],[box(1.6,.2,1.2),0xc3263f,0,1.8,-5.8],[box(1.9,2.9,.3),GOLDC,0,2.8,-6.6],[box(1.45,2.2,.32),0xc3263f,0,2.8,-6.55]);for(const s of[-1,1])q.push([box(.28,.6,1.3),GOLDC,s*.95,2,-5.8],[ball(.24),GOLDC,s*.9,4.4,-6.6],[ball(.2),GOLDC,s*.95,2.35,-5.2]);q.push([cone(.35,.7,4),GOLDC,0,4.6,-6.6]);
 // 보물 상자
 q.push([box(1.3,.7,.9),DARK,-2.3,1.4,-4.6],[box(1.4,.12,1),GOLDC,-2.3,1.1,-4.6],[box(1.3,.12,.9),DARK,-2.3,2.1,-5.1,-1.2]);for(let i=0;i<22;i++)q.push([cyl(.14,.14,.05,10),GOLDC,-2.3+rnd(.5,-.5),1.78+rnd(.15),-4.6+rnd(.3,-.3),rnd(1),0,rnd(1)]);sc.add(mesh(q));
 const f=figure(geoKing());f.g.position.set(0,1.05,-5.0);f.g.scale.setScalar(1.45);sc.add(f.g);
 const gs=[];for(const s of[-1,1])for(const z of[-3.2,-1.6]){const a=figure(allyRig(),foeWeapon('sword'));a.g.position.set(s*3.7,0,z);a.g.rotation.y=-s*PI/2;a.f=1;a.aR.rotation.x=-1.3;sc.add(a.g);gs.push(a)}
 KR={sc,f,t:0,coins:new Bits(sc,cyl(.17,.17,.06,12).rotateX(PI/2),150,new T.MeshLambertMaterial({emissive:0x6b4400})),slot:new T.Group};KR.slot.position.set(0,0,-.1);sc.add(KR.slot)}
function geoKing(){return rigs.king??=(()=>{const s=0xffc79a,r=0xa81c38,w=0xffffff,b=[[cyl(.27,.52,1,14),r,0,.6],[cyl(.53,.55,.14,14),w,0,.14],[cyl(.3,.34,.16,12),w,0,1.06],[box(.14,.8,.05),w,0,.62,.4,-.25],[ball(.34,14),s,0,1.4],[ball(.06,8),s,0,1.37,.35],[ball(.045,8),0x1b1020,-.12,1.45,.31],[ball(.045,8),0x1b1020,.12,1.45,.31],[cone(.27,.55,9),w,0,1.08,.2,PI-.25],[ball(.1,8),w,-.1,1.29,.31,0,0,.3,1.3,.6,.7],[ball(.1,8),w,.1,1.29,.31,0,0,-.3,1.3,.6,.7],[box(.15,.04,.04),w,-.13,1.54,.31],[box(.15,.04,.04),w,.13,1.54,.31],[ball(.33,12),w,0,1.45,-.07],[cyl(.37,.32,.18,12),GOLDC,0,1.72],[ball(.08,8),0x2f86ff,0,1.72,.35]];for(let i=0;i<8;i++){const t=i/8*PI*2;b.push([cone(.08,.24,4),GOLDC,Math.cos(t)*.32,1.9,Math.sin(t)*.32],[ball(.045,6),0xffffff,Math.cos(t)*.32,2.03,Math.sin(t)*.32])}
 return{b:geo(b),hu:1,A:geo([[sleeve(.13,.135,.14),r],[cyl(.15,.155,.07,12),w,0,-.35,.06,-.4],[ball(.085,10),s,0,-.43,.1]]),L:geo([[box(.2,.1,.3),DARK,0,-.42,.1]])}})()}
// 금화가 올라가는 동안 창이 흔들리지 않게, 마지막 금액이 들어갈 자리를 미리 잡아 둔다
function kgFit(t){const e=$('kg'),box=e.parentElement;e.style.cssText='';e.textContent=t;if(!e.hidden)for(let z=42;z>20&&e.offsetWidth>box.clientWidth;z-=2)e.style.fontSize=z+'px';e.style.minWidth=e.offsetWidth+'px';e.textContent='0'}
// 글자체가 늦게 도착하면 자리를 다시 잰다
document.fonts?.addEventListener?.('loadingdone',()=>{if(mode=='king'&&KR.r)kgFit(fmt(KR.r.base+KR.r.bonus))});
// 상금 내역: 이름은 왼쪽, 금액은 오른쪽에 한 줄씩
function payRows(){const e=$('kd'),a=e.textContent.split(' + ').map(s=>s.match(/^(.+) (\d\S*)$/));e.className='';if(!a.every(Boolean))return;e.className='rows';e.replaceChildren(...a.filter(m=>m[2]!='0').map(m=>{const d=document.createElement('div'),n=document.createElement('span'),v=document.createElement('b');n.textContent=m[1];v.textContent=m[2];d.append(n,v);return d}))}
function king(r){mode='king';show('king');KR.t=0;KR.r=r;KR.slot.clear();const h=KR.h=figure(heroRig(),held());h.g.rotation.y=PI;h.g.scale.setScalar(1.15);h.aR.rotation.x=-.5;KR.slot.add(h.g);KR.coins.a.forEach(a=>a.t=0);
 const g=r.base+r.bonus;let t='왕',s;if(r.intro){t='왕의 부름';s='적군이 쳐들어왔는데 무기가 다 떨어졌다! 남은 건 그 빗자루뿐이구나. 이기고 돌아오면 금화를 내리마.'}
 else if(r.mode=='duel'){t=r.won?'대결에서 이겼다!':'멋진 대결이었다';s=r.won?'친구를 이기다니 대단하구나! 상금을 받아라.':'지는 것도 배우는 것이니라. 숨을 고르고 다시 붙어 보아라.'}
 else if(r.mode=='raid'&&r.won){t='거대 대장 토벌!';s='산만 한 대장을 쓰러뜨리다니! 네 배의 상금을 내리마.'}
 else if(!r.won){t='왕의 위로';s=g?'살아 돌아왔으니 됐다. 쓰러뜨린 적만큼 금화를 주마. 무기를 강화하고 다시 나가거라.':'살아 돌아왔으니 됐다. 숨을 고르고 다시 나가거라.';if(r.ch)s+=` 내 격려로 다음에는 ${r.ch>1?'더욱 ':''}힘이 날 것이다!`}
 else if(r.first&&r.n==10){t='마왕을 물리쳤다!';s='빗자루 하나로 왕국을 구하다니! 그대의 이름은 영원히 노래로 남을 것이다. 이제 끝없는 전쟁에 도전해 보아라.'}
 else if(r.first&&bigWar(r.n)){t='큰 전쟁 승리!';s='온 나라가 걸린 큰 전쟁을 이겼구나! 상금을 한 배 반으로 내리마.'}
 else{t='왕의 상금';s=['훌륭하다! 약속한 금화를 받아라.','하하하! 적들이 꽁무니를 빼더구나. 상을 내리마!','그대 덕에 백성들이 편히 잔다. 금화를 받아라.','대장장이가 그대를 기다린다. 이 금화로 무기를 강화하거라.'][r.n%4]}
 $('kt').textContent=t;$('ks').textContent=s;$('kd').textContent=r.intro?'':r.won?`상금 ${fmt(r.base)} + 남은 체력 보너스 ${fmt(r.bonus-(r.pan||0)-(r.pum||0)-(r.dog||0)-(r.mapb||0)-(r.luck||0))}${r.luck?` + 행운 금화 ${fmt(r.luck)}`:''}${r.mapb?` + ${MAPS[r.map].n} 첫 승리 보너스 ${fmt(r.mapb)}`:''}${r.dog?` + 강아지가 찾은 금화 ${fmt(r.dog)}`:''}${r.pan?` + 프라이팬 금화 ${fmt(r.pan)}`:''}${r.pum?` + 호박 갑옷 금화 ${fmt(r.pum)}`:''}`:'위로금'+(r.luck?` ${fmt(r.base)} + 행운 금화 ${fmt(r.luck)}`:'');$('kx').hidden=!r.xp;$('kx').className=r.lup?'on':'';$('kx').textContent=r.xp?`경험치 +${fmt(r.xp)}`+(r.lup?` · 레벨 업! Lv.${heroLv()}`:''):'';const du=r.mode=='duel';if(du){$('kd').textContent=(NET.db==3&&NET.fin?NET.fin.join(' 대 ')+' · ':'')+'상금';$('ks').textContent=s+' '+winLine()+'.'}payRows();$('kag').hidden=!du;$('kan').textContent='';if(du)againTick();$('kg').hidden=!!r.intro;$('kgo').textContent=r.intro?'빗자루 들고 출전':'대장간으로';kgFit(fmt(g));view()}
function kingUp(dt){const k=KR,r=k.r,g=r.base+r.bonus;k.t+=dt;const give=g&&k.t>.5&&k.t<2.2;k.f.aR.rotation.x=lerp(k.f.aR.rotation.x,give?-2.2+Math.sin(k.t*14)*.5:r.intro?-1.4+Math.sin(k.t*3)*.25:-.3,dt*9);k.f.aL.rotation.x=-.3;k.f.b.position.y=Math.sin(k.t*2)*.02;
 if(give){k.acc=(k.acc||0)+dt*clamp(20+g/25,20,80);while(k.acc>1){k.acc--;k.coins.add(.6,2.7,-4.2,rnd(2.3,-2.5),rnd(6.5,3.5),rnd(5.2,2.6),0xffc62e,1,1,13,true)}if((k.ct=(k.ct||0)-dt)<0){k.ct=.1;sfx.coin()}}
 if(!r.intro)$('kg').textContent=fmt(g*clamp((k.t-.5)/1.7,0,1));const h=k.h;h.b.position.y=r.won&&k.t<4?Math.abs(Math.sin(k.t*6))*.25:0;h.aR.rotation.x=r.won?-2.7:-.4;h.w.rotation.x=r.won?2.7:1.1;k.coins.up(dt);
 const a=calm?0:Math.sin(k.t*.3)*.5;cam.position.set(2.8+a,tall?4.4:3.5,tall?7.6:5);cam.lookAt(.1,1.9,-3.6)}

