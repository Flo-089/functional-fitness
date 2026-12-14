// Versioned, scoped shell. Consume each body before fetching the next file.
const RELEASE='1.9.2';
const ROOT=new URL('./',self.location.href);
const PREFIX='functional-shell-'+encodeURIComponent(ROOT.pathname)+'-';
const CACHE=PREFIX+RELEASE;
const FILES=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(x=>new URL(x,ROOT).href);
async function readFile(url){
 const r=await fetch(new Request(url,{cache:'no-store'}));
 if(!r.ok||r.redirected)throw Error('Shell incomplete');
 const bytes=await r.arrayBuffer();
 if(!bytes.byteLength)throw Error('Shell incomplete: empty response');
 const headers=new Headers(r.headers);headers.delete('content-encoding');headers.delete('content-length');return new Response(bytes,{status:200,headers});
}
async function verifyHTML(r){if(!(await r.clone().text()).includes(`<meta name="functional-release" content="${RELEASE}">`))throw Error('HTML/worker release mismatch')}
async function verifyManifest(r){const m=await r.clone().json();if(m.scope!=='./'||m.start_url!=='./'||!Array.isArray(m.icons)||!m.icons.length||!m.icons.every(i=>FILES.includes(new URL(i.src,ROOT).href)))throw Error('Manifest mismatch')}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const responses=[];for(const url of FILES)responses.push(await readFile(url));
 await verifyHTML(responses[0]);await verifyManifest(responses[1]);
 const cache=await caches.open(CACHE);
 try{for(let i=0;i<FILES.length;i++)await cache.put(FILES[i],responses[i])}catch(e){await caches.delete(CACHE);throw e}
})()));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')event.waitUntil((async()=>{
 const clients=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>new URL(c.url).pathname.startsWith(ROOT.pathname));
 if(clients.length>1){event.source?.postMessage({type:'UPDATE_BLOCKED'});return}
 await self.skipWaiting();
})())});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
async function fromShell(url){
 const cache=await caches.open(CACHE),saved=await cache.match(url);if(saved)return saved;
 try{
  // Refill only from a matching release; never mix a new HTML version with an old worker.
  const html=await readFile(FILES[0]);await verifyHTML(html);
  const r=url===FILES[0]?html:await readFile(url);if(url===FILES[1])await verifyManifest(r);
  // Network content is still usable if cache persistence fails.
  try{await cache.put(url,r.clone())}catch{}
  return r;
 }catch{return new Response('Offline-Paket fehlt oder Server-Version stimmt nicht überein. Online erneut öffnen und Update prüfen.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
}
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url);
 if(event.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(event.request.mode==='navigate')event.respondWith(fromShell(FILES[0]));
 else if(FILES.includes(u.href))event.respondWith(fromShell(u.href));
});
