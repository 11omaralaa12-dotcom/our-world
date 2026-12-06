importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyAvR12gLPHjG_l8OdjtQxCkMZILhNdtK00",authDomain:"our-game-8bca4.firebaseapp.com",databaseURL:"https://our-game-8bca4-default-rtdb.firebaseio.com",projectId:"our-game-8bca4",storageBucket:"our-game-8bca4.firebasestorage.app",messagingSenderId:"835643253510",appId:"1:835643253510:web:0d86a82942be2a088ff487"});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(p=>{
  const d=p.data||{};
  return self.registration.showNotification(d.title||'Our Secret Place',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'osp',renotify:true,dir:'rtl',lang:'ar',data:{view:d.view||'home'}});
});
const CACHE='osp-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','monogram.jpg','paper.jpg']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const view=(e.notification.data||{}).view||'home';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const c of list){if('focus' in c){c.postMessage({view});return c.focus()}}
    return self.clients.openWindow('./?v='+view);
  }));
});
