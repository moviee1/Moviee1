self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(clients.claim()); });
self.addEventListener('push', function(e){
  var data = {};
  try { data = eResData(e); } catch(err){}
  function eResData(ev){ return ev.data ? ev.data.json() : {}; }
  var title = data.title || 'Moviee';
  var options = {
    body: data.body || 'New video from a creator you follow',
    icon: data.icon || '/icon-192.png',
    badge: '/icon-192.png',
    tag: data.tag || 'moviee-new-video',
    data: { url: data.url || '/home.html' }
  };
  e.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || '/home.html';
  e.waitUntil(clients.matchAll({type:'window', includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){
      var c = list[i];
      if('focus' in c){ c.focus(); if(c.navigate) c.navigate(url); return; }
    }
    if(clients.openWindow) return clients.openWindow(url);
  }));
});
