const F=['./','index.html','manifest.json','icoon.png','grepen.js','instrumenten.js','lessen.js','airs.js'];
oninstall=e=>e.waitUntil(caches.open('m3').then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open('m3').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)));
