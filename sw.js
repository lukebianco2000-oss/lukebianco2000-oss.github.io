// PadelScope offline cache for the installed web app.
// Hashed build files are kept once fetched; pages and other files come from the network
// first, so a new build shows at once, and from the cache when offline. The shot solver
// (/v1/) and videos (range requests, and the user's own footage) are never cached.
const CACHE = 'padelscope-10-2ec5343f4264';
const CORE = ["/_expo/static/js/web/+not-found-7afa217038f4bcc57deb2a5dd159fca2.js", "/_expo/static/js/web/__common-cfd45c439fe8411f8dddd789809022f5.js", "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/_expo/static/js/web/_layout-206857da64af61eda6a61828ee324b1b.js", "/_expo/static/js/web/account-fdc9658ff1c21f913113c134fa2909ee.js", "/_expo/static/js/web/calibrate-8af72719f368955bf766726dea1dfd1c.js", "/_expo/static/js/web/clips-0c857ae4e1d438394bdb6096cbbbf2ed.js", "/_expo/static/js/web/coach-611a67158f36881e10184087699c9368.js", "/_expo/static/js/web/compare-1264527e7b11367acbc8763090ff1675.js", "/_expo/static/js/web/compare-78ae4bb5664d1f1cdec34a009d1e1c85.js", "/_expo/static/js/web/entry-2a3d47b4be61295be3d6c113fdf47b96.js", "/_expo/static/js/web/friends-808bca1d3d116912b20ceaa7cbfcf883.js", "/_expo/static/js/web/history-6c31a71626d8b5de9e91f1b10fb0d7b2.js", "/_expo/static/js/web/index-86088a429a09cdc86f228ec239b7473f.js", "/_expo/static/js/web/index-a1c2102eb9caaf4d238cc9da375cdff1.js", "/_expo/static/js/web/index-b39e62762a4a1d7b450da563c69258ae.js", "/_expo/static/js/web/lab-e115e00ae941c106afc858610cb88e20.js", "/_expo/static/js/web/match-7bca38bba0f876974215cfb24c864be4.js", "/_expo/static/js/web/new-9630ae86a5787ae832653c0314286023.js", "/_expo/static/js/web/profile-06f77b902fdbf061b5482e2247c36bc3.js", "/_expo/static/js/web/record-5496f60bfca056c83851281aca76e0d5.js", "/_expo/static/js/web/record-7a7166d0f6ff9e8f07c7a74899845eeb.js", "/_expo/static/js/web/sessions-ce7d7c555921769e1cbd3b44ccc2313b.js", "/_expo/static/js/web/shots-62f95d94852c5e601e1ae4e4fb790b52.js", "/_expo/static/js/web/train-6a7897dfb9bc183abc5d3253977e7b8a.js", "/assets/assets/ball.59d56f7877fd173adbfe04212fea2880.jpg", "/assets/assets/coach99/back-glass.a10077b7acc0adf2a70b073661ea6224.jpg", "/assets/assets/coach99/backhand.c2db51990e242879e0cf1f8ddab7846d.jpg", "/assets/assets/coach99/bajada.df28d696bdf4d220ec48d325f87f6200.jpg", "/assets/assets/coach99/bandeja.c3a57963a0aae9b47f460d1d8c6f612f.jpg", "/assets/assets/coach99/chiquita.0e3e1af93c0d77f7f9c6f581563221ed.jpg", "/assets/assets/coach99/forehand.60e2acc5af73f514c951fe14d116893d.jpg", "/assets/assets/coach99/lob.ac3d5c146f538512c4fbae63fdbc076a.jpg", "/assets/assets/coach99/serve.b53c6489ddef3bc65cb241d472ed4537.jpg", "/assets/assets/coach99/smash.3e900668a0784494097bb7bf3add5e48.jpg", "/assets/assets/coach99/vibora.fae598065f0ef8b808db3e3cfa5645bd.jpg", "/assets/assets/coach99/volley-backhand.e81811fc2eae24d2fcd47f50f98e3611.jpg", "/assets/assets/coach99/volley-forehand.8729bd538df93e306f37b025bbe9db5f.jpg", "/assets/assets/gear.3e5fb2c71a4a5472c8c5815f92b3b04d.jpg", "/assets/assets/loops/back-glass-big.02ae54f5e279b0a986b1ae42c797b1d1.webp", "/assets/assets/loops/back-glass.a6864e80de9535442e11ec0c7ad6cc91.webp", "/assets/assets/loops/backhand-big.14a106b3eba68990a23a9825709269d3.webp", "/assets/assets/loops/backhand.69c943e190aa5ab5fa66aab488e60a16.webp", "/assets/assets/loops/bajada-big.a32fcc076152a514f1a45a66f0e7c082.webp", "/assets/assets/loops/bajada.a503b762d1b260552ef69aa504b6ed0f.webp", "/assets/assets/loops/bandeja-big.f4f0315321c82bda58dabda374d1826d.webp", "/assets/assets/loops/bandeja.f1e0d1629077ca5105f8570477dba7ba.webp", "/assets/assets/loops/chiquita-big.a53ca6da6d06b0e3fa3c170f391d38d8.webp", "/assets/assets/loops/chiquita.7fd21af7f5d421f30dc5d8d1def9e89c.webp", "/assets/assets/loops/flight.e49e60c645c7f609c96405a446dc94ee.webp", "/assets/assets/loops/forehand-big.79d208bf8f3ae000ec492e2cf5446133.webp", "/assets/assets/loops/forehand.c1a10f088d28d0f9eb750fb7445521e0.webp", "/assets/assets/loops/lob-big.96b50a40887d661d5a86e6cee6a33834.webp", "/assets/assets/loops/lob.f02c84aef9b71762b9d552958e411c68.webp", "/assets/assets/loops/serve-big.b57a82d2860b79468b4ff72d1e624ea9.webp", "/assets/assets/loops/serve.6f57a06ee1a46cabf397df579551f7f1.webp", "/assets/assets/loops/smash-big.89800076681a50b90215c9193fbf1f58.webp", "/assets/assets/loops/smash.de79e96e3a2e8b1fd25d159ebad0b513.webp", "/assets/assets/loops/vibora-big.16faad8094322f3a39e3754c0f1b8d6b.webp", "/assets/assets/loops/vibora.32f95188aa53f8cbe7c3458a9095711b.webp", "/assets/assets/loops/volley-backhand-big.630409403de508e100cc7c0e0403c760.webp", "/assets/assets/loops/volley-backhand.617967caec05a8485bd52cf85d55d7ab.webp", "/assets/assets/loops/volley-forehand-big.3fb02825bd5a85b63bed62c16a436912.webp", "/assets/assets/loops/volley-forehand.3517e776d7b1acf5f342ff0c0a14b9bf.webp", "/assets/assets/match.6378d8dd50f3e59714672d8c1c9e9507.jpg", "/assets/node_modules/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf", "/assets/node_modules/@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ec05fba6bf4223e33f1a5402cbbf7491.ttf", "/assets/node_modules/@expo-google-fonts/manrope/800ExtraBold/Manrope_800ExtraBold.bf7f0a128c232a15714167173b998717.ttf", "/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/coach-athlete-v10.js", "/coach-player.glb"]; // populated by the mobile export
// The 3D coach. The cache name changes with these files, so a saved copy always fits the version.
const COACH = ['/coach-athlete-v10.js', '/coach-player.glb'];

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
          keys.filter((k) => k.startsWith('padelscope-') && k !== CACHE).map((k) => caches.delete(k)),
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

  if (url.pathname.startsWith('/_expo/static/') || url.pathname.startsWith('/assets/') || COACH.includes(url.pathname)) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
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
  if(req.mode!=='navigate' || !/^\/(?:|match|friends|coach|lab|sessions|session\/[^/]+(?:\/calibrate)?|record|new|profile|history|compare|clips|account|train|shots)\/?$/.test(url.pathname)) return;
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
