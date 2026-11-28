self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let p={};try{p=e.data?.json()||{}}catch{}e.waitUntil(self.registration.showNotification(p.title||'Papia Home',{body:p.body||'Un nouveau message',icon:'./icon-192.png',data:{url:'./'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const url=new URL('./',self.registration.scope).href;const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});const c=list.find(c=>c.url.startsWith(url));if(c)return c.focus();return self.clients.openWindow(url)})());});
