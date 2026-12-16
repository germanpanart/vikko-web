// Service worker mínimo: permite mostrar notificaciones del sistema desde la caja.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick",e=>{e.notification.close();
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs)if(c.url.includes("/caja"))return c.focus();return self.clients.openWindow("/caja.html")}))});
