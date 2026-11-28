// Network-only: do not cache private data or stale application versions.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
// Push subscription and delivery will be implemented in a later version.
