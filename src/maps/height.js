/* ───────── 발밑 높이 ─────────
   명소의 계단과 돌단 위에서는 사람, 말, 무기, 효과를 그만큼 들어 올려 그린다. 싸움 계산은 그대로 평평한 땅에서 하고, 그림만 올린다.
   그래서 battle 을 시작할 때 올린 만큼 내렸다가(liftOff) 끝날 때 다시 올린다(liftOn) */
const gnd=(x,z)=>L.real?.high?L.real.high(x,z):0,LIFT=new Map;
function liftOff(){for(const[o,h]of LIFT)o.position.y-=h;LIFT.clear()}
function lift(o,h){if(o&&h){o.position.y+=h;LIFT.set(o,h)}}
function liftOn(dt){if(!L.real?.high){if(P.flr)for(const u of B.units)u.flr=0;return}const at=o=>o&&lift(o,gnd(o.position.x,o.position.z));
 for(const u of B.units){const h=gnd(u.x,u.z),d=h-(u.flr||0);u.flr=Math.abs(d)>1.2?h:(u.flr||0)+clamp(d,-dt*12,dt*12);lift(u.f.g,u.flr);at(u.pet);at(u.horse)}
 if(!B.hs&&P.rd>0)lift(B.horse,P.flr);else at(B.horse);at(B.pet);for(const k of['shots','mine','slashes','rings'])for(const s of B[k])at(s.m)}
