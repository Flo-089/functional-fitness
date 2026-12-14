// Keep the app shell version in sync with index.html. Activate a complete update only.
const CACHE='functional-shell-1.4.0';
const ROOT=new URL('./',self.location.href);
const FILES=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})));
})()));
// No unconditional skipWaiting: a live training should not be reloaded by an update.
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')event.waitUntil(self.skipWaiting())});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('functional-shell-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url);
 if(event.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(event.request.mode==='navigate')event.respondWith(caches.open(CACHE).then(c=>c.match(FILES[0])).then(r=>r||fetch(event.request)));
 else if(FILES.includes(u.href))event.respondWith(caches.open(CACHE).then(c=>c.match(u.href)).then(r=>r||fetch(event.request)));
});
