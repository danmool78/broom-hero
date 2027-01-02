/* ── AI 안경: 손을 떼고 있으면 혼자서 움직이고, 쏘고, 피한다 ── */
const hasAI=()=>S.eq=='glass'&&E.lv>=AI_LV&&!fair();
function autopilot(){const e=near(P.x,P.z,1);if(!e)return;const d=Math.hypot(e.x-P.x,e.z-P.z)-e.r,o=B.boss,hit=o&&!o.dead&&o.atk>.2&&Math.hypot(o.ax-P.x,o.az-P.z)<3.8;let x=0,z=0,n=0;
 for(const u of foesIn(P.x,P.z,1.9)){const dx=P.x-u.x,dz=P.z-u.z,l=Math.hypot(dx,dz)||1,k=(u.boss?3:1)/Math.max(.5,l-u.r);x+=dx/l*k;z+=dz/l*k;n++}
 if(hit){const dx=P.x-o.ax,dz=P.z-o.az,l=Math.hypot(dx,dz)||1;x+=dx/l*6;z+=dz/l*6}
 const wy=guide(P,e);if(!n&&!hit&&(wy||d>4.5)){x=(wy?wy[0]:e.x)-P.x;z=(wy?wy[1]:e.z)-P.z}
 const l=Math.hypot(x,z);if(l>.1){const v=n?.6:.9;IN.x=x/l*v;IN.z=z/l*v}
 // 사람처럼 가끔 늦게 피한다
 const c=foesIn(P.x,P.z,1.6).length;IN.a=d<beamL()-1;if(P.gcd<=0&&(foesIn(P.x,P.z,9).length>4||o&&!o.dead&&d<10)&&Math.random()<.02)IN.g=true;if((hit||c>2)&&Math.random()<.02)IN.r=true;if(c>2&&P.scd<=0&&Math.random()<.05)IN.s=true;if(c>2&&Math.random()<.01&&!IN.j)IN.j=IN.aj=true}

