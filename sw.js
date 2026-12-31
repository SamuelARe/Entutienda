var V="entutienda-v2";
var ASSETS=["./","index.html","manifest.json","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(ASSETS);}));self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));}));self.clients.claim();});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin||/\.mp4$/.test(u.pathname))return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put("index.html",cp);});}return res;}).catch(function(){return caches.match("index.html");}));return;}
 e.respondWith(caches.match(r).then(function(h){return h||fetch(r).then(function(res){if(res&&res.status===200&&u.pathname.indexOf("/img/")>=0){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp);});}return res;});}));});
