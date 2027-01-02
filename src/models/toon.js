/* ───────── 그림 느낌: 만화 같은 빛과 테두리 ─────────
   테두리는 도형마다 뒤집힌 껍질을 한 겹 더 두고(geo 가 만든다), 그릴 때 그 껍질만 살짝 부풀려서 만든다.
   껍질 점은 ol 값이 1이다. 테두리를 그리지 않는 재질에서는 점 하나로 오그라들어 보이지 않는다. */
// LINE 굵기(거리 1에 대한 비율), LINEC 테두리 색이 원래 색에서 남기는 양, RIM 가장자리 빛
const LINE=.0026,LINEC=.2,RIM=.3;
// 빛: 밝은 쪽과 그늘이 부드럽게 둘로 나뉜다
THREE.ShaderChunk.lights_lambert_pars_fragment=THREE.ShaderChunk.lights_lambert_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );','float dotNL=saturate(dot(geometryNormal,directLight.direction));dotNL=dotNL*.45+.5*smoothstep(.06,.34,dotNL);');
const HIDE=s=>{s.vertexShader='attribute float ol;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nif(ol>.5)gl_Position=vec4(0.,0.,-2.,1.);')};
const INK=s=>{s.vertexShader='attribute float ol;varying float vOl;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 vOl=ol;if(ol>.5){mvPosition.xyz+=normalize(normalMatrix*objectNormal)*clamp(-mvPosition.z*${LINE},.006,.06);gl_Position=projectionMatrix*mvPosition;}`);
 s.fragmentShader='varying float vOl;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`if(vOl>.5)outgoingLight=vColor*${LINEC}+vec3(.018,.006,.02);else{float e=1.-saturate(dot(normal,normalize(vViewPosition)));outgoingLight+=diffuseColor.rgb*e*e*e*${RIM};
  if(vOl>.1){/* 금속 윤기: 위는 밝은 하늘, 가운데는 어두운 띠, 그 사이에 가는 반짝임 */float h=reflect(-normalize(vViewPosition),normal).y;outgoingLight=outgoingLight*(.62+.55*smoothstep(-.25,.55,h))+(diffuseColor.rgb*.55+.2)*(smoothstep(.3,.42,h)-smoothstep(.5,.72,h))*.7;}}
 #include <opaque_fragment>`)};
const ink=m=>{m.onBeforeCompile=INK;return m},noInk=m=>{m.onBeforeCompile=HIDE;return m};
// 그림자를 만들 때는 껍질을 뺀다
const shadeMat=noInk(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}));
// 같은 자리에 있는 점들의 방향을 평균 내서, 모서리에서도 테두리가 끊기지 않게 한다
function swell(g){const p=g.attributes.position.array,n=g.attributes.normal.array,M=new Map,o=new Float32Array(n.length),key=i=>Math.round(p[i]*1e3)+1e5+(Math.round(p[i+1]*1e3)+1e5)*2e5+(Math.round(p[i+2]*1e3)+1e5)*4e10;
 for(let i=0;i<p.length;i+=3){const k=key(i);let a=M.get(k);if(!a)M.set(k,a=[0,0,0,[]]);if(a[3].every(q=>q[0]*n[i]+q[1]*n[i+1]+q[2]*n[i+2]<.999)){a[3].push([n[i],n[i+1],n[i+2]]);a[0]+=n[i];a[1]+=n[i+1];a[2]+=n[i+2]}}
 for(let i=0;i<p.length;i+=3){const a=M.get(key(i)),l=Math.hypot(a[0],a[1],a[2]);for(let j=0;j<3;j++)o[i+j]=l>.01?a[j]/l:n[i+j]}return o}
