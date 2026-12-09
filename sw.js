const V='australie-v10';const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// réseau d'abord (pour recevoir les mises à jour), cache si hors connexion
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
// ---------- Notifications ----------
async function resume(){try{const r=await (await caches.open('australie-data')).match('/__resume');return r?await r.json():null}catch(e){return null}}
self.addEventListener('push',e=>{e.waitUntil((async()=>{
 let type='dimanche';try{type=e.data.json().type||type}catch(x){}
 const s=await resume();let title,body;
 if(type==='dimanche'){title='Bilan du dimanche'+(s&&s.prenom?', '+s.prenom:'');
  body=s?`Cette semaine : ${s.faites} démarche${s.faites>1?'s':''} faite${s.faites>1?'s':''}. À venir : ${s.semaine}.`+(s.retard?` En retard : ${s.retard}.`:'')+(s.prochaine?` Prochaine : ${s.prochaine}`:''):'Ouvre ton app pour faire le point de la semaine.'}
 else if(type==='test'){title='Notifications activées ✅';body='Tu recevras ton bilan le dimanche matin et un rappel le mercredi soir.'}
 else{title='Petit rappel';body=s&&s.prochaine?`Prochaine étape : ${s.prochaine}`+(s.retard?` (${s.retard} en retard)`:''):'Une démarche à cocher cette semaine ?'}
 await self.registration.showNotification(title,{body,icon:'icon-192.png',badge:'icon-192.png',tag:'australie-'+type,data:{url:'./'}})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{for(const c of l)if('focus' in c)return c.focus();return clients.openWindow('./')}))});
