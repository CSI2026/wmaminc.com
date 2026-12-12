// WMAMinc TeamChat — phone notifications. This file only shows notifications and opens the right chat when one is tapped.
// It does not store or change any pages (no offline copies), so people always get the newest TeamChat.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function(e){
  var d = {}; try{ d = e.data ? e.data.json() : {}; }catch(x){ d = { title:'TeamChat', body:e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'TeamChat', { body:d.body || '', icon:'/teamchat/teamchat-192.png', badge:'/teamchat/teamchat-192.png',
    tag:d.tag || 'tc', renotify:true, data:{ url:d.url || '/teamchat/' } }));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close(); var url = (e.notification.data && e.notification.data.url) || '/teamchat/';
  e.waitUntil(self.clients.matchAll({ type:'window', includeUncontrolled:true }).then(function(list){
    for(var i = 0; i < list.length; i++){ var c = list[i]; if(c.url.indexOf(self.location.origin + '/teamchat') === 0 && 'focus' in c){ c.postMessage({ tcOpen:url }); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
