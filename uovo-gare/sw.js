/* Un Altro Giro!: i file del gioco arrivano sempre freschi dalla rete; se la rete manca o non risponde in 4 secondi si usa la copia.
   I file pesanti (modelli, musiche, motore) si leggono dalla copia e basta: cambiando uno di questi va aumentata V. */
const V='giro-v1',LEGGERI=['./','t/','stile.css','font/caratteri.css','mondo.js','pers.js','kart.js','corse.js','domande.js','nuove.js','rete.js','telefoni.js','gioco.js','app.webmanifest'];
const PESANTI=['three.min.js','animali.js','arredi.js','lib/mqtt.min.js','lib/qrcode.js','font/lilita.woff2','font/nunito.woff2','img/suolo.webp','img/legno.webp','icone/icona-180.png','icone/icona-192.png','sfx.mp3','mare.mp3','isola2.mp3','sfida2.mp3','vittoria2.mp3','g-bossa.mp3','g-lofi.mp3','g-reggaeton.mp3','g-synthwave.mp3','g-techhouse.mp3'];
const pes=new Set(PESANTI.map(u=>new URL(u,location.href).pathname)),nudo=u=>u.origin+u.pathname;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(LEGGERI.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('giro-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* a gioco gia aperto la pagina chiede il resto: un file alla volta, per non rubare rete */
self.addEventListener('message',e=>{if(e.data==='tutto')e.waitUntil((async()=>{const c=await caches.open(V);for(const u of PESANTI)try{if(!await c.match(u))await c.add(u)}catch(x){}})())});
const copia=async k=>(await caches.open(V)).match(k),tieni=async(k,x)=>{try{await(await caches.open(V)).put(k,x)}catch(e){}};let lenta=0;
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;const k=nudo(u);
 if(pes.has(u.pathname)){e.respondWith(copia(k).then(x=>x||fetch(r).then(y=>{if(y.status===200)e.waitUntil(tieni(k,y.clone()));return y})));return}
 const rete=fetch(r.mode==='navigate'?r:new Request(r,{cache:'no-cache'})).then(x=>{if(x.status>=500)throw 0;if(x.status===200)e.waitUntil(tieni(k,x.clone()));return x});rete.catch(()=>{});
 e.respondWith(Promise.race([rete,new Promise((_,no)=>setTimeout(()=>{lenta=Date.now();no()},Date.now()-lenta<20000?600:4000))]).catch(()=>copia(k).then(x=>x||rete)))});
