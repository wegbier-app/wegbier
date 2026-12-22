/* wegbier service worker: the app opens and the saved crawl keeps working with a weak or no connection.
   - The page itself: network first, so a new version shows up straight away; the last copy when offline.
   - The translations (i18n/): network first too, so they always match the page they came with.
   - Our own files (images, sights data) and the map libraries and fonts: from the cache, refreshed in the background.
   - Map tiles: cached as you look at them (up to TILE_MAX), so the parts of the map you saw stay there offline.
   - Everything else (routing, geocoding, Wikidata, stats) always goes to the network. */
var V='wegbier-v1',TILES='wegbier-tiles-v1',TILE_MAX=1500;
var CORE=['./','index.html','manifest.webmanifest','img/icon-192.png','img/icon-512.png','img/intro-poster.jpg'];
var LIB=/^https:\/\/(cdnjs\.cloudflare\.com|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
var TILE=/^https:\/\/(tiles\.openfreemap\.org|tile\.openstreetmap\.org)\//;
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V&&k!==TILES}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
function fresh(req,name){
  return caches.open(name).then(function(c){return c.match(req).then(function(hit){
    var net=fetch(req).then(function(r){if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r}).catch(function(){return hit});
    return hit||net;
  })});
}
var trimming=false;
function trimTiles(){if(trimming)return;trimming=true;caches.open(TILES).then(function(c){return c.keys().then(function(ks){var extra=ks.length-TILE_MAX;return Promise.all(ks.slice(0,Math.max(0,extra)).map(function(k){return c.delete(k)}))})}).then(function(){trimming=false},function(){trimming=false})}
self.addEventListener('fetch',function(e){
  var req=e.request;if(req.method!=='GET')return;
  var url=req.url,same=url.indexOf(self.registration.scope)===0;
  /* other pages in the folder, such as about/, go straight to the network and never replace the app's offline copy */
  var path=same?url.slice(self.registration.scope.length).split(/[?#]/)[0]:null;
  if(same&&path!==''&&path!=='index.html'&&(req.mode==='navigate'||/\/$|\.html$/.test(path)))return;
  if(req.mode==='navigate'||(same&&/\/(index\.html)?(\?.*)?$/.test(url))){
    e.respondWith(fetch(req).then(function(r){var cp=r.clone();caches.open(V).then(function(c){c.put('index.html',cp)});return r}).catch(function(){return caches.match('index.html')}));
    return;
  }
  if(same&&/^i18n\//.test(path)){e.respondWith(caches.open(V).then(function(c){return fetch(req).then(function(r){if(r.ok)c.put(req,r.clone());return r}).catch(function(){return c.match(req).then(function(hit){return hit||Response.error()})})}));return}
  if(same&&!/\.mp4(\?|$)/.test(url)){e.respondWith(fresh(req,V));return}
  if(LIB.test(url)){e.respondWith(fresh(req,V));return}
  if(TILE.test(url)){e.respondWith(fresh(req,TILES).then(function(r){trimTiles();return r}));return}
});
