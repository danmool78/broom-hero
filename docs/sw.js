// 설치한 앱이 인터넷이 잠깐 끊겨도 열리게 한다.
// 게임은 늘 새것을 먼저 받고, 못 받을 때만 지난번 것을 쓴다. 계정과 방(데이터베이스)은 건드리지 않는다
const BOX='broom-hero-1',LIB=/^https:\/\/(cdn\.jsdelivr\.net\/npm\/three@|www\.gstatic\.com\/firebasejs\/|fonts\.(googleapis|gstatic)\.com\/)/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(BOX).then(c=>c.add('./')).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('broom-hero-')&&n!=BOX).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=q.url;if(q.method!='GET'||u.includes('/v.json'))return;
 const keep=(k,r)=>{if(r.ok||r.type=='opaque'){const c=r.clone();e.waitUntil(caches.open(BOX).then(b=>b.put(k,c)).catch(()=>{}))}return r};
 if(LIB.test(u)||/\.woff2$/.test(u))e.respondWith(caches.match(u).then(h=>h||fetch(q).then(r=>keep(u,r))));
 else if(u.startsWith(self.registration.scope)){const k=q.mode=='navigate'?self.registration.scope:u;e.respondWith((q.mode=='navigate'?fetch(u,{cache:'no-cache'}):fetch(q)).then(r=>keep(k,r)).catch(()=>caches.match(k).then(h=>h||Response.error())))}});
