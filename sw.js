const C='dryfire-v27';
const FILES=['./','./index.html','./help.html','./sync.html','./manifest.json','./icon-192.png','./icon-512.png','./xlsx.mini.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==self.location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return; /* sync and other outside requests go straight to the network */
  const isIndex=/\/(index\.html)?$/.test(u.pathname),isPage=isIndex||/\.html$/.test(u.pathname)||r.mode==='navigate';
  if(isPage){
    /* network first for pages so new versions show right away; cached copy when offline. Each page is cached under its own name. */
    const key=isIndex?'./index.html':'./'+u.pathname.split('/').pop();
    e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp))}return res}).catch(()=>caches.match(key).then(h=>h||caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok&&(r.url.startsWith(self.location.origin)||r.url.includes('fonts.g'))){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));
});
