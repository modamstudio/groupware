/* 모담 스튜디오 — 알림(푸시) 서비스워커. 알림 내용은 회사 웹앱에서 이 기기 몫만 가져온다. */
var API = 'https://script.google.com/macros/s/AKfycbwT67YzBapiR_dDnKjnjLAIbRzZRsEh2b8Rzd3q5e6auFDiVa5GvggeZZYNMC9s5QMZ/exec';
var ICON = 'upload-a762fcbaa16aa960.png';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }
self.addEventListener('push', function (e) {
  e.waitUntil((async function () {
    var items = [];
    try {
      var sub = await self.registration.pushManager.getSubscription();
      if (sub) {
        var h = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(sub.endpoint)));
        var r = await fetch(API + '?pushmsg=1&h=' + h + '&t=' + Date.now(), { cache: 'no-store', credentials: 'omit' });
        var j = await r.json();
        items = (j && j.items) || [];
      }
    } catch (err) {}
    if (!items.length) items = [{ id: 'modam', title: '모담 스튜디오', body: '새 알림이 있습니다. 앱을 열어 확인하여 주십시오.', screen: '' }];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      await self.registration.showNotification(String(it.title || '모담 스튜디오'), {
        body: String(it.body || ''), icon: ICON, badge: ICON, tag: String(it.id || 'modam'),
        data: { screen: String(it.screen || '') }
      });
    }
  })());
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var screen = (e.notification.data && e.notification.data.screen) || '';
  if (!/^[a-z]*$/.test(screen)) screen = '';
  e.waitUntil((async function () {
    var list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (new URL(c.url).origin === self.location.origin) {
        try { await c.focus(); } catch (err) {}
        if (screen) c.postMessage({ type: 'modam-go', screen: screen });
        return;
      }
    }
    await self.clients.openWindow('./' + (screen ? '?go=' + screen : ''));
  })());
});
