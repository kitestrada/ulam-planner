const C="ulam-v5",P="ulam-photos";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"]).then(()=>c.add("family.jpg").catch(()=>{}))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==P).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
  if(u.hostname==="upload.wikimedia.org"){e.respondWith(caches.open(P).then(c=>c.match(e.request.url).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request.url,n.clone());return n}))));return}
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request.url,{cache:"no-cache"}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
