// PadelScope offline cache for the installed web app.
// Hashed build files are kept once fetched; pages and other files come from the network
// first, so a new build shows at once, and from the cache when offline. The shot solver
// (/v1/) and videos (range requests, and the user's own footage) are never cached.
const CACHE = 'padelscope-10-227b0ba86275';
const CORE = ["/_expo/static/js/web/+not-found-d39469f97698f1237b5c3cad3d0d2c2f.js", "/_expo/static/js/web/__common-77919483fa58b1f63f451bd7a68f708a.js", "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/_expo/static/js/web/_layout-5453c2b6131ed31068b7f99ea4536595.js", "/_expo/static/js/web/account-5bd68dc010b14a2bab79099ff4c69d4a.js", "/_expo/static/js/web/calibrate-43d90c2e6c52cc2ebb78529075eaab7f.js", "/_expo/static/js/web/clips-141fc484e1f10d380e8e4b2ab3a8d29e.js", "/_expo/static/js/web/coach-0e4af32a175f682175bcc7cf70a37ac7.js", "/_expo/static/js/web/compare-c6267641914da448c6055d6557575ff6.js", "/_expo/static/js/web/compare-f635831ea46504b718cb5c45d41a2b2a.js", "/_expo/static/js/web/entry-3c6d05866ddf0681fba93686c8aa5a41.js", "/_expo/static/js/web/friends-38cab422faf50f6383b5ee7c66a32fc0.js", "/_expo/static/js/web/history-128647295a5edd12d3192e40707a184c.js", "/_expo/static/js/web/index-1b956fc92884422d540b90b42e372010.js", "/_expo/static/js/web/index-56826ec65a9059a96aabf41163c64929.js", "/_expo/static/js/web/index-a0052365fd9152d444a0e89a4f557b5b.js", "/_expo/static/js/web/index-ff79cec14c5ebdc09ae220c2cce09719.js", "/_expo/static/js/web/lab-d380e038a5398f25f8ef8a8763504d43.js", "/_expo/static/js/web/match-1a027a364ee9fc9c3b4b57405dc3f7c6.js", "/_expo/static/js/web/new-a075185d7128548a89db1d78d2bbb0de.js", "/_expo/static/js/web/profile-e7e6a21b9db92cdf033b5e033c0cc2f9.js", "/_expo/static/js/web/record-d73c5db1040fab47f9ac7108e891d875.js", "/_expo/static/js/web/record-fe8a1184d6503da82589d549163e6919.js", "/_expo/static/js/web/sessions-ddf465f4003e582c603f2c4349874180.js", "/_expo/static/js/web/shots-db8bd0faf20ac684fbd6e0e8ab19f33c.js", "/_expo/static/js/web/train-8e8688182c2dedbf1edfa77e1fea1932.js", "/_expo/static/js/web/try-bfe413d1f3c25407e06791e12e1571d3.js", "/_expo/static/js/web/try-db052e3f7c9b92c02ff5a74c50f2a704.js", "/assets/assets/ball.59d56f7877fd173adbfe04212fea2880.jpg", "/assets/assets/coach99/back-glass.a10077b7acc0adf2a70b073661ea6224.jpg", "/assets/assets/coach99/backhand.c2db51990e242879e0cf1f8ddab7846d.jpg", "/assets/assets/coach99/bajada.df28d696bdf4d220ec48d325f87f6200.jpg", "/assets/assets/coach99/bandeja.c3a57963a0aae9b47f460d1d8c6f612f.jpg", "/assets/assets/coach99/chiquita.0e3e1af93c0d77f7f9c6f581563221ed.jpg", "/assets/assets/coach99/forehand.60e2acc5af73f514c951fe14d116893d.jpg", "/assets/assets/coach99/lob.ac3d5c146f538512c4fbae63fdbc076a.jpg", "/assets/assets/coach99/serve.b53c6489ddef3bc65cb241d472ed4537.jpg", "/assets/assets/coach99/smash.3e900668a0784494097bb7bf3add5e48.jpg", "/assets/assets/coach99/vibora.fae598065f0ef8b808db3e3cfa5645bd.jpg", "/assets/assets/coach99/volley-backhand.e81811fc2eae24d2fcd47f50f98e3611.jpg", "/assets/assets/coach99/volley-forehand.8729bd538df93e306f37b025bbe9db5f.jpg", "/assets/assets/gear.3e5fb2c71a4a5472c8c5815f92b3b04d.jpg", "/assets/assets/loops/back-glass-big.02ae54f5e279b0a986b1ae42c797b1d1.webp", "/assets/assets/loops/back-glass.a6864e80de9535442e11ec0c7ad6cc91.webp", "/assets/assets/loops/backhand-big.14a106b3eba68990a23a9825709269d3.webp", "/assets/assets/loops/backhand.69c943e190aa5ab5fa66aab488e60a16.webp", "/assets/assets/loops/bajada-big.a32fcc076152a514f1a45a66f0e7c082.webp", "/assets/assets/loops/bajada.a503b762d1b260552ef69aa504b6ed0f.webp", "/assets/assets/loops/bandeja-big.f4f0315321c82bda58dabda374d1826d.webp", "/assets/assets/loops/bandeja.f1e0d1629077ca5105f8570477dba7ba.webp", "/assets/assets/loops/chiquita-big.a53ca6da6d06b0e3fa3c170f391d38d8.webp", "/assets/assets/loops/chiquita.7fd21af7f5d421f30dc5d8d1def9e89c.webp", "/assets/assets/loops/flight.e49e60c645c7f609c96405a446dc94ee.webp", "/assets/assets/loops/forehand-big.79d208bf8f3ae000ec492e2cf5446133.webp", "/assets/assets/loops/forehand.c1a10f088d28d0f9eb750fb7445521e0.webp", "/assets/assets/loops/lob-big.96b50a40887d661d5a86e6cee6a33834.webp", "/assets/assets/loops/lob.f02c84aef9b71762b9d552958e411c68.webp", "/assets/assets/loops/serve-big.b57a82d2860b79468b4ff72d1e624ea9.webp", "/assets/assets/loops/serve.6f57a06ee1a46cabf397df579551f7f1.webp", "/assets/assets/loops/smash-big.89800076681a50b90215c9193fbf1f58.webp", "/assets/assets/loops/smash.de79e96e3a2e8b1fd25d159ebad0b513.webp", "/assets/assets/loops/vibora-big.16faad8094322f3a39e3754c0f1b8d6b.webp", "/assets/assets/loops/vibora.32f95188aa53f8cbe7c3458a9095711b.webp", "/assets/assets/loops/volley-backhand-big.630409403de508e100cc7c0e0403c760.webp", "/assets/assets/loops/volley-backhand.617967caec05a8485bd52cf85d55d7ab.webp", "/assets/assets/loops/volley-forehand-big.3fb02825bd5a85b63bed62c16a436912.webp", "/assets/assets/loops/volley-forehand.3517e776d7b1acf5f342ff0c0a14b9bf.webp", "/assets/assets/match.6378d8dd50f3e59714672d8c1c9e9507.jpg", "/assets/node_modules/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf", "/assets/node_modules/@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ec05fba6bf4223e33f1a5402cbbf7491.ttf", "/assets/node_modules/@expo-google-fonts/manrope/800ExtraBold/Manrope_800ExtraBold.bf7f0a128c232a15714167173b998717.ttf", "/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/coach-athlete-v10.js", "/coach-player.glb"]; // populated by the mobile export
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
      for(let start=0; start<CORE.length; start+=6) {
        await Promise.all(CORE.slice(start,start+6).map(async path=>{
          if (await cache.match(path)) return;
          // The coach files keep the same name in every version, so skip any older copy the browser holds.
          const response=await fetch(path, COACH.includes(path) ? {cache:'reload'} : undefined);
          if(response.ok && !response.redirected && !response.headers.get('content-type')?.includes('text/html')) {
            await cache.put(path,response);
          }
        }));
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => (k.startsWith('padelscope-') && k !== CACHE) || (k.startsWith('bodytracker-') && k !== BODY)).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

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
        const hit = await cache.match(req);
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
    try {
      const res = await fetch(req);
      if(!res.redirected && res.status===404) return (await cache.match('/')) || res;
      return res;
    } catch {
      return (await cache.match('/')) || Response.error();
    }
  })());
});
