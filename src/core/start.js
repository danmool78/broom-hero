roomLink().then(l=>{NET.link=l;if(l){l.on(drawParty);l.on(againTick);tell({look:myLook()})}drawParty()}).catch(()=>{});
let last=0,tt=0;
function frame(ms){requestAnimationFrame(frame);const dt=Math.min(.05,(ms-last)/1000||.016);last=ms;tt+=dt;if(mode=='battle'&&!paused)pace(dt);if(mode=='title'){titleUp(tt);R.render(B.sc,cam)}else if(mode=='battle'){if(!paused||NET.role){battle(dt);if(mode!='battle')return;battleCam(dt);hud(dt);if(NET.role)netHud()}R.render(B.sc,cam)}else if(mode=='king'){kingUp(dt);R.render(KR.sc,cam)}else if(mode=='shop'){shopUp(dt);R.render(SH.sc,cam)}else{forgeUp(dt);R.render(FG.sc,cam)}}
function boot(d){load(d&&d.S);sel=S.war;makeKing();makeForge();makeShop();startWar(1);pose();size();addEventListener('resize',size);$('start').disabled=false;$('start').textContent=S.met?'이어서 하기':'게임 시작';$('reset').hidden=!S.met;requestAnimationFrame(frame)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S}));hot?.ready?hot.ready(boot):boot(hot?.data);
