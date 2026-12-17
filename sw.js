// يخزّن ملفات التطبيق على الجهاز عشان يشتغل بدون إنترنت. البيانات نفسها في IndexedDB وما تمر من هنا.
const C='nostalgia-app-9c492e8d',F=["./", "arabic-400.woff2", "arabic-500.woff2", "arabic-600.woff2", "arabic-700.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png", "latin-400.woff2", "latin-500.woff2", "latin-600.woff2", "latin-700.woff2", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nostalgia-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
