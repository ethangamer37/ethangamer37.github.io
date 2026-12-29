oninstall=()=>skipWaiting();
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(n=>caches.delete(n)))).then(()=>clients.claim()));
onfetch=e=>e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.match(e.request).then(r=>r||Response.error())));
