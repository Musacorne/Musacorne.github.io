const F=['./','index.html','manifest.json','icoon.png','grepen.js','instrumenten.js','lessen.js','airs.js','versieringen.js','fase3.js','fase4.js','fase5.js','fase6.js'];
oninstall=e=>e.waitUntil(caches.open('m8').then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open('m8').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)));
