const C='didi-v1',F=['./','index.html','three.min.js','GLTFLoader.js','manifest.webmanifest'];
oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
