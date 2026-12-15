const C='dd-iptv-v4';
const FILES=['.','index.html','hls.min.js','qrcode.min.js','tdtspain.m3u','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return; // listas y canales: siempre de red
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
