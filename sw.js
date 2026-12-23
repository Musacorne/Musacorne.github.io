const F=['./','index.html','manifest.json','icoon.png','grepen.json','instrumenten.json','lessen.json',...['les1a','les2a','les2b','extra1','extra2'].map(a=>`airs/${a}.musicxml`)];
oninstall=e=>e.waitUntil(caches.open('m1').then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open('m1').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)));
