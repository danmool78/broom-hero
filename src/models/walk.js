const allyRig=()=>rig('ally',{skin:0xf2b98a,cloth:0x2f6fd0,hat:'iron',plume:0x2f6fd0});
function walk(f,t,k){const s=Math.sin(t)*k;f.lL.rotation.x=s;f.lR.rotation.x=-s;f.aL.rotation.x=-s*.8;f.b.position.y=Math.abs(Math.cos(t))*.07*k}

