// PadelScope offline cache for the installed web app.
// Hashed build files are kept once fetched. Pages open from the saved copy, without waiting for the
// network. The browser looks for a new sw.js at every open; it saves the new build in the background, and
// the next open shows it. The shot solver
// (/v1/) and videos (range requests, and the user's own footage) are never cached.
const CACHE = 'padelscope-10-d3fd5753293d';
const CORE = ["/_expo/static/js/web/+not-found-d39469f97698f1237b5c3cad3d0d2c2f.js", "/_expo/static/js/web/__common-49ab236cd2581007257121cc13460fb8.js", "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/_expo/static/js/web/_layout-447f7dc3c7682cb45a6ea983dd227407.js", "/_expo/static/js/web/account-5bd68dc010b14a2bab79099ff4c69d4a.js", "/_expo/static/js/web/calibrate-a47331242c0bee87400e0be971a31ddd.js", "/_expo/static/js/web/clips-50f4230b987bdae257bf621a41af7147.js", "/_expo/static/js/web/coach-d829b17896dca5ba20c4e7c1079b9777.js", "/_expo/static/js/web/compare-2545375bf713c20cf079fb5d55fb0df4.js", "/_expo/static/js/web/compare-fa82cce460153a6b2ebbe8a5fd68faa0.js", "/_expo/static/js/web/entry-7d2c6e40e9cc0c7dcdf4783213a6e90b.js", "/_expo/static/js/web/friends-eed3252bdf94d079bb5ca88e4a5545d2.js", "/_expo/static/js/web/history-326b9295470c212b784cf7f5b3ae1d30.js", "/_expo/static/js/web/index-6557516a9c29cdd3c1ed516d4e98c868.js", "/_expo/static/js/web/index-7b073002e53bd7ed6109823f7df90711.js", "/_expo/static/js/web/index-b449bd2925673821eaff0a2c50b577a5.js", "/_expo/static/js/web/index-bd7732e22d28c2608412205582cad169.js", "/_expo/static/js/web/index-e05ea0fa1e5fb3e82bd10c844d176734.js", "/_expo/static/js/web/index-ff1d823f48a849b8cfeed9ca1a31ebe4.js", "/_expo/static/js/web/lab-eeaa8c610f97e837e3dd093ab05307de.js", "/_expo/static/js/web/match-13ce7a42f5739dfd881a96b2bef17ab4.js", "/_expo/static/js/web/new-12ab9546f941427ceea3d20af73e1528.js", "/_expo/static/js/web/profile-19efb4f4c0e4d15d7c3b886fb02c763f.js", "/_expo/static/js/web/record-3cb03ec32566438dfebe81434b0ce40f.js", "/_expo/static/js/web/record-842b2339f764086af10b1ceffe76e46a.js", "/_expo/static/js/web/sessions-456b4ad3716c7fd41daa9142282b43c3.js", "/_expo/static/js/web/shots-5f2525434b9e448f4a340cb4ccb8544c.js", "/_expo/static/js/web/train-66df56a53bd246536eddc3502794a2e9.js", "/_expo/static/js/web/try-bfe413d1f3c25407e06791e12e1571d3.js", "/_expo/static/js/web/try-df8a36a9cfe63a818e616430279f01e8.js", "/assets/assets/ball.59d56f7877fd173adbfe04212fea2880.jpg", "/assets/assets/coach99/back-glass.a10077b7acc0adf2a70b073661ea6224.jpg", "/assets/assets/coach99/backhand.c2db51990e242879e0cf1f8ddab7846d.jpg", "/assets/assets/coach99/bajada.df28d696bdf4d220ec48d325f87f6200.jpg", "/assets/assets/coach99/bandeja.c3a57963a0aae9b47f460d1d8c6f612f.jpg", "/assets/assets/coach99/chiquita.0e3e1af93c0d77f7f9c6f581563221ed.jpg", "/assets/assets/coach99/forehand.60e2acc5af73f514c951fe14d116893d.jpg", "/assets/assets/coach99/lob.ac3d5c146f538512c4fbae63fdbc076a.jpg", "/assets/assets/coach99/serve.b53c6489ddef3bc65cb241d472ed4537.jpg", "/assets/assets/coach99/smash.3e900668a0784494097bb7bf3add5e48.jpg", "/assets/assets/coach99/vibora.fae598065f0ef8b808db3e3cfa5645bd.jpg", "/assets/assets/coach99/volley-backhand.e81811fc2eae24d2fcd47f50f98e3611.jpg", "/assets/assets/coach99/volley-forehand.8729bd538df93e306f37b025bbe9db5f.jpg", "/assets/assets/example-match.27f1323c98719455b7567295c0bcddb1.jpg", "/assets/assets/gear.3e5fb2c71a4a5472c8c5815f92b3b04d.jpg", "/assets/assets/loops/back-glass-big.02ae54f5e279b0a986b1ae42c797b1d1.webp", "/assets/assets/loops/back-glass.a6864e80de9535442e11ec0c7ad6cc91.webp", "/assets/assets/loops/backhand-big.14a106b3eba68990a23a9825709269d3.webp", "/assets/assets/loops/backhand.69c943e190aa5ab5fa66aab488e60a16.webp", "/assets/assets/loops/bajada-big.a32fcc076152a514f1a45a66f0e7c082.webp", "/assets/assets/loops/bajada.a503b762d1b260552ef69aa504b6ed0f.webp", "/assets/assets/loops/bandeja-big.f4f0315321c82bda58dabda374d1826d.webp", "/assets/assets/loops/bandeja.f1e0d1629077ca5105f8570477dba7ba.webp", "/assets/assets/loops/chiquita-big.a53ca6da6d06b0e3fa3c170f391d38d8.webp", "/assets/assets/loops/chiquita.7fd21af7f5d421f30dc5d8d1def9e89c.webp", "/assets/assets/loops/flight.e49e60c645c7f609c96405a446dc94ee.webp", "/assets/assets/loops/forehand-big.79d208bf8f3ae000ec492e2cf5446133.webp", "/assets/assets/loops/forehand.c1a10f088d28d0f9eb750fb7445521e0.webp", "/assets/assets/loops/lob-big.96b50a40887d661d5a86e6cee6a33834.webp", "/assets/assets/loops/lob.f02c84aef9b71762b9d552958e411c68.webp", "/assets/assets/loops/serve-big.b57a82d2860b79468b4ff72d1e624ea9.webp", "/assets/assets/loops/serve.6f57a06ee1a46cabf397df579551f7f1.webp", "/assets/assets/loops/smash-big.89800076681a50b90215c9193fbf1f58.webp", "/assets/assets/loops/smash.de79e96e3a2e8b1fd25d159ebad0b513.webp", "/assets/assets/loops/vibora-big.16faad8094322f3a39e3754c0f1b8d6b.webp", "/assets/assets/loops/vibora.32f95188aa53f8cbe7c3458a9095711b.webp", "/assets/assets/loops/volley-backhand-big.630409403de508e100cc7c0e0403c760.webp", "/assets/assets/loops/volley-backhand.617967caec05a8485bd52cf85d55d7ab.webp", "/assets/assets/loops/volley-forehand-big.3fb02825bd5a85b63bed62c16a436912.webp", "/assets/assets/loops/volley-forehand.3517e776d7b1acf5f342ff0c0a14b9bf.webp", "/assets/assets/match.f9e8df430a96c36f64779510aee68375.jpg", "/assets/node_modules/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf", "/assets/node_modules/@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ec05fba6bf4223e33f1a5402cbbf7491.ttf", "/assets/node_modules/@expo-google-fonts/manrope/800ExtraBold/Manrope_800ExtraBold.bf7f0a128c232a15714167173b998717.ttf", "/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/coach-athlete-v10.js", "/coach-player.glb"]; // populated by the mobile export
// The 3D coach. The cache name changes with these files, so a saved copy always fits the version.
const COACH = ['/coach-athlete-v10.js', '/coach-player.glb'];
// The body tracker: about 20 MB unpacked, so it is saved only once someone uses it, and new versions of the app
// keep it. Raise the number when the files in public/body change.
const BODY = 'bodytracker-1';

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const root = await fetch('/', {cache:'reload'});
      if (!root.ok || root.redirected || !(await root.clone().text()).includes('/_expo/static/')) {
        throw new Error('Waiting for PadelScope sign-in');
      }
      await cache.put('/',root);
      // Save the recording and coach routes even before the first visit.
      for(let start=0; start<CORE.length; start+=4) {
        await Promise.all(CORE.slice(start,start+4).map(async path=>{
          if (await cache.match(path)) return;
          // A name with a hash never changes, so a copy saved by the version before is still right.
          const kept=COACH.includes(path) ? undefined : await caches.match(path);
          if(kept) return cache.put(path,kept);
          // The coach files keep the same name in every version, so ask whether the browser's copy is still the
          // newest. Low priority: whatever the open page needs goes first.
          const response=await fetch(path, {priority:'low', ...(COACH.includes(path) ? {cache:'no-cache'} : {})});
          if(response.ok && !response.redirected && !response.headers.get('content-type')?.includes('text/html')) {
            await cache.put(path,response);
          }
        }));
      }
      await self.skipWaiting();
    })(),
  );
});

// Copies of the app from older versions, oldest first.
const older = async () => (await caches.keys()).filter((k) => k.startsWith('padelscope-') && k !== CACHE);

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // A page that is open now is still the version before, and may yet need a file of its own. That copy
      // goes at the next open (see tidy).
      const old = (await older()).slice(0, -1);
      const trackers = (await caches.keys()).filter((k) => k.startsWith('bodytracker-') && k !== BODY);
      await Promise.all([...old, ...trackers].map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

/** Removes the version before, once no other page is open that could be using it. */
async function tidy(event) {
  const pages = await self.clients.matchAll({type:'window', includeUncontrolled:true});
  if (pages.some((p) => ![event.clientId, event.resultingClientId, event.replacesClientId].includes(p.id))) return;
  await Promise.all((await older()).map((k) => caches.delete(k)));
}

// The first page may finish loading before the worker controls it. Save just
// the app assets it actually loaded so the next launch can be offline.
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'warm' || !Array.isArray(event.data.paths)) return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const paths = [...new Set(event.data.paths)].slice(0, 60);
      await Promise.allSettled(
        paths.map(async (path) => {
          const url = new URL(path, self.location.origin);
          if (
            url.origin !== self.location.origin ||
            !/^\/(?:_expo\/static|assets)\/.*\.(?:js|ttf|woff2?|png|jpg|css)$/.test(url.pathname)
          )
            return;
          if (!(await cache.match(url))) await cache.add(url);
        }),
      );
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (
    url.pathname.startsWith('/v1/') ||
    req.headers.has('range') ||
    /\.(webm|mp4|mov|m4v)$/i.test(url.pathname)
  )
    return;

  if (url.pathname.startsWith('/_expo/static/') || url.pathname.startsWith('/assets/') || url.pathname.startsWith('/body/') || COACH.includes(url.pathname)) {
    event.respondWith(
      caches.open(url.pathname.startsWith('/body/') ? BODY : CACHE).then(async (cache) => {
        // A page that was open during an update may still ask for a file of the version before.
        const hashed = /^\/(?:_expo\/static|assets)\//.test(url.pathname);
        const hit = (await cache.match(req)) || (hashed ? await caches.match(req) : undefined);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok && !res.redirected && !res.headers.get('content-type')?.includes('text/html')) await cache.put(req, res.clone());
        return res;
      }),
    );
    return;
  }

  // Never cache login screens, callbacks, private API traffic or arbitrary links.
  if(req.mode!=='navigate' || !/^\/(?:|match|friends|coach|lab|sessions|session\/[^/]+(?:\/calibrate)?|record|new|profile|history|compare|clips|account|train|try|shots)\/?$/.test(url.pathname)) return;
  event.respondWith((async()=>{
    const cache = await caches.open(CACHE);
    const saved = await cache.match('/');
    if(saved) {
      event.waitUntil(tidy(event));
      return saved;
    }
    return fetch(req);
  })());
});
