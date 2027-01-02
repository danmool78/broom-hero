/* ───────── 소리 ───────── */
let AC,nb,BUS,live=0;
// 소리 길: 효과음(fx)과 음악(mu)을 따로 섞고, 울림(rv)을 조금 더해 내보낸다
function wire(){const c=AC,o=c.createDynamicsCompressor(),all=c.createGain(),fx=c.createGain(),mu=c.createGain(),rv=c.createConvolver(),wet=c.createGain();o.threshold.value=-14;o.ratio.value=6;o.release.value=.18;
 const n=c.sampleRate*1.7|0,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const a=b.getChannelData(k);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n)**3.2}rv.buffer=b;wet.gain.value=.32;fx.gain.value=1.5;mu.gain.value=.5;
 fx.connect(all);mu.connect(all);rv.connect(wet).connect(all);all.connect(o).connect(c.destination);
 nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;BUS={all,fx,mu,rv}}
// 아이폰은 무음 스위치가 켜져 있으면 웹 소리를 끈다. 게임 소리는 나게 하고, 소리를 껐을 때는 다른 앱의 음악을 막지 않는다
const loud=()=>{try{if(navigator.audioSession)navigator.audioSession.type=S.mute?'ambient':'playback'}catch{}};
const audio=()=>{loud();try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();wire();setInterval(conduct,60)}if(!document.hidden)AC.resume()}catch{}};
// 전화나 다른 앱 때문에 소리가 멈췄으면 다음에 화면을 만질 때 다시 켠다
for(const e of['touchend','pointerup','click','keydown'])addEventListener(e,()=>{if(AC&&AC.state!='running')audio()},true);
const canFx=()=>AC&&!S.mute&&live<46,env=(g,t,v,d,a=.003)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(0,t+a,d*.3);g.gain.linearRampToValueAtTime(0,t+d*1.35)},track=o=>{live++;o.onended=()=>live--};
function tone(f,d=.15,type='square',v=.08,to=f,at=0,wet=.25){if(!canFx())return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain(),q=AC.createBiquadFilter(),w=AC.createGain(),k=1+rnd(.02,-.02);o.type=type;o.frequency.setValueAtTime(f*k,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,to*k),t+d);q.type='lowpass';q.frequency.value=type=='square'||type=='sawtooth'?3800:12000;env(g,t,v,d);w.gain.value=wet;o.connect(q).connect(g).connect(BUS.fx);g.connect(w).connect(BUS.rv);track(o);o.start(t);o.stop(t+d*1.35+.02)}
function noise(d=.12,f=1200,v=.15,to=f,type='bandpass',at=0,Q=1){if(!canFx())return;const t=AC.currentTime+at,o=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain(),w=AC.createGain();o.buffer=nb;q.type=type;q.Q.value=Q;q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(Math.max(30,to),t+d);env(g,t,v,d);w.gain.value=.2;o.connect(q).connect(g).connect(BUS.fx);g.connect(w).connect(BUS.rv);track(o);o.start(t,Math.random()*.6,d*1.35)}
// 쇠 소리: 어긋난 배음 여러 개를 겹친다
const metal=(f,v,d=.3)=>[1,2.76,5.4,8.93].forEach((k,i)=>tone(f*k,d/(1+i*.5),'sine',v/(1+i*.8),f*k*.995));
const played={},gate=(k,ms)=>{const t=performance.now();if(t-(played[k]??-1e4)<ms)return false;played[k]=t;return true};
const HEAVY=['hammer','axe','flail','club','mjol','pan'],BLADE=['dagger','katana','scythe','spear','shield'];
const sfx={
swing(){if(!gate('sw',50))return;const k=mode=='battle'?cw().shot:0;if(k=='gun')return;if(k=='arrow'){tone(210,.13,'triangle',.22,90);noise(.1,2600,.18,900)}else if(k=='ice'){metal(1500,.05,.35);noise(.25,5200,.1,2200)}else if(k=='star'||k=='laser')return;else if(HEAVY.includes(MAIN(S.eq)))noise(.3,260,.9,620),noise(.2,700,.3,300);else{noise(.17,700,.55,2400);if(BLADE.includes(MAIN(S.eq)))noise(.14,5200,.07,7600)}},
hit(){if(!gate('hit',35))return;const h=HEAVY.includes(MAIN(S.eq));noise(.07,2400,.35,500);tone(h?120:170,h?.2:.12,'sine',h?.5:.34,h?42:60);noise(h?.16:.08,320,.45,110,'lowpass');if(BLADE.includes(MAIN(S.eq)))metal(rnd(1100,900),.045,.16);if(MAIN(S.eq)=='pan')metal(430,.12,.5)},
hurt(){if(!gate('hu',90))return;tone(190,.22,'sawtooth',.13,75);noise(.12,500,.35,160);tone(95,.18,'sine',.35,45)},
gun(n=6){if(!gate('gun',45))return;const q=n>3?.6:1;noise(.05,3200,.5*q,900);noise(.14*q+.04,600,.55*q,90,'lowpass');tone(n>3?210:170,.09,'square',.1*q,60)},
coin(){if(!gate('co',45))return;tone(1319,.07,'triangle',.11);tone(1976,.32,'triangle',.11,1976,.06,.5);tone(3951,.2,'sine',.03,3951,.06)},
anvil(){metal(rnd(640,600),.17,.75);noise(.03,5200,.5,3000);tone(130,.12,'sine',.45,60)},
// 팡파르: 전쟁 승리, 강화 성공, 물건 사기
win(){[[392,0,.16],[523,.16,.16],[659,.32,.16],[784,.48,.5],[659,.82,.14],[784,.96,.9]].forEach(([f,a,d])=>{tone(f,d+.15,'sawtooth',.1,f,a,.6);tone(f*1.005,d+.15,'sawtooth',.07,f*1.005,a);tone(f/2,d+.15,'triangle',.14,f/2,a)});[523,659,1047].forEach(f=>tone(f,1.2,'triangle',.08,f,.96,.8));for(const a of[0,.48,.96])noise(.5,6500,.09,4000,'highpass',a)},
up(){[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,.45,'triangle',.13,f,i*.07,.8));[262,392,523].forEach(f=>tone(f,1.1,'sawtooth',.05,f,.42,.7));noise(1,3000,.13,9000,'highpass');metal(1046,.05,1.3)},
buy(){sfx.coin();[659,784,988,1319].forEach((f,i)=>tone(f,.28,'triangle',.11,f,.1+i*.08,.5))},
lose(){[[392,0],[370,.28],[330,.56],[247,.84]].forEach(([f,a],i)=>{tone(f,i>2?1.1:.34,'sawtooth',.08,f*.985,a,.7);tone(f/2,i>2?1.1:.34,'triangle',.16,f/2,a)})},
fail(){tone(220,.28,'sawtooth',.1,140);tone(165,.5,'sawtooth',.1,95,.2);noise(.4,900,.18,200)},
boom(){if(!gate('bo',60))return;noise(.06,3000,.4,800);noise(.75,420,.85,50,'lowpass');tone(110,.55,'sine',.65,28);noise(.5,1400,.1,300,'bandpass',.08)},
zap(){if(!gate('za',50))return;noise(.05,7000,.4,3000,'highpass');noise(.3,3600,.28,700);tone(1900,.14,'sawtooth',.07,120);tone(70,.35,'sine',.35,35,.03)},
pop(){if(!gate('po',40))return;tone(420,.13,'triangle',.18,90);noise(.14,1500,.22,350)},
jump(){tone(230,.2,'sine',.24,640);noise(.16,500,.16,1700)},land(){tone(120,.1,'sine',.3,50);noise(.1,300,.3,120,'lowpass')},roll(){noise(.3,350,.6,1100);noise(.2,1400,.1,500,'bandpass',.1)},
roar(){tone(95,1,'sawtooth',.28,42,0,.7);tone(101,1,'sawtooth',.24,45,0,.7);tone(64,1.1,'square',.15,36);noise(1,420,.5,140)},
skill(){noise(.4,500,.3,4200);tone(330,.35,'sawtooth',.07,1320,0,.6);tone(660,.4,'triangle',.1,1760,.05,.6);tone(80,.4,'sine',.4,40,.12)},
horn(){for(const[f,a,d]of[[220,0,.5],[330,.38,1]])for(const k of[1,1.006,.5])tone(f*k,d+.25,'sawtooth',.045,f*k,a,.6);for(const a of[0,.38,.57,.76])tone(90,.3,'sine',.28,40,a)},
click(){tone(880,.05,'triangle',.09,620);noise(.02,4200,.1)}};
