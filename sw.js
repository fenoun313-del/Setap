const C='setab-v5',FILES=['./','index.html','app.js','manifest.json','logo.png','dome.png','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('setab-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 const sameOrigin=u.origin===self.location.origin;
 e.respondWith(fetch(e.request).then(r=>{
  if(sameOrigin&&(r.ok||r.type==='opaque')){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}
  return r;
 }).catch(()=>caches.match(e.request,{ignoreSearch:true})))
});
