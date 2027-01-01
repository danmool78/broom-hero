async function roomLink(){const c=window.claude;if(!c?.use)return null;const room=await c.use('room');if(!room)return null;let mine='',dead=false,who={},user=null;const fns=[],tell=()=>fns.forEach(f=>f());
 const names=()=>{if(user)user.profiles([...new Set(room.peers().map(p=>p.by).filter(Boolean))]).then(r=>{who=r||{};tell()}).catch(()=>{})};
 c.use('user').then(u=>{user=u;names()}).catch(()=>{});
 room.onPeers(ch=>{mine=ch.peers.find(p=>p.sameTab)?.peer||mine;if(ch.joined.length)names();tell()},()=>{dead=true;tell()});
 return{me:()=>mine,ok:()=>!dead&&!!mine,peers:()=>dead?[]:room.peers().filter(p=>p.kind=='viewer'),name:p=>String(who[p.by]?.name||'').slice(0,14),send:p=>room.presence(p).catch(()=>{}),on:f=>fns.push(f)}}
