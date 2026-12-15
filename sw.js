self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const meet=e.notification.data&&e.notification.data.meet;
  e.waitUntil((async()=>{
    if(meet){await self.clients.openWindow(meet);return}
    const cs=await self.clients.matchAll({type:"window",includeUncontrolled:true});
    for(const c of cs){if("focus"in c){await c.focus();return}}
    await self.clients.openWindow(self.registration.scope);
  })());
});
