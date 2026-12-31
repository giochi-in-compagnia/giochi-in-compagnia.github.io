/* Carte in compagnia: la pagina si prende sempre fresca dalla rete; se la rete manca o non risponde in 4 secondi parte la copia di riserva */
const V='carte-v14',BASE=['./','altri.js?v=11','altri-vista.js?v=11','nuovi.js?v=2','font/caprasimo.woff2','font/figtree.woff2','lib/mqtt.min.js','lib/qrcode.js','app.webmanifest','icone/icona-180.png','icone/icona-192.png','img/legno.webp','img/legno-v.webp','img/panno.webp','img/tela.webp','img/venature.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('carte-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const copia=r=>caches.open(V).then(c=>c.match(r));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate'){const rete=fetch(r).then(x=>{if(!x.ok)throw 0;const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put('./',y)));return x});rete.catch(()=>{});
  e.respondWith(Promise.race([rete,new Promise((_,no)=>setTimeout(no,4000))]).catch(()=>copia('./').then(x=>x||rete)))}
 else e.respondWith(copia(r).then(x=>x||fetch(r)))});
