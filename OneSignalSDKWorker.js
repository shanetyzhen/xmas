/* 12/18: keep the gift that came with a notification, so the site can show it before the sheet catches up */
self.addEventListener("push", e => {
  try {
    const d = e.data && e.data.json(), g = d && d.custom && d.custom.a && d.custom.a.g;
    if (!g || !g.to || !g.type) return;
    e.waitUntil((async () => {
      try { const c = await caches.open("xv-gifts"); await c.put("/xmas/__g/" + encodeURIComponent([g.to, g.t, g.type, g.from].join("_")), new Response(JSON.stringify(g))); } catch (x) {}
      try { (await self.clients.matchAll({ type: "window", includeUncontrolled: true })).forEach(w => w.postMessage({ xvGift: g })); } catch (x) {}
    })());
  } catch (x) {}
});
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
