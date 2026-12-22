// PadelScope offline cache for the installed web app.
// Hashed build files are kept once fetched; pages and other files come from the network
// first, so a new build shows at once, and from the cache when offline. The shot solver
// (/v1/) and videos (range requests, and the user's own footage) are never cached.
const CACHE = 'padelscope-10-c97a2f10fd65';
const CORE = ["/_expo/static/js/web/+not-found-7afa217038f4bcc57deb2a5dd159fca2.js", "/_expo/static/js/web/__common-3046b3931c041ffad55a521e0235f0fe.js", "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/_expo/static/js/web/_layout-206857da64af61eda6a61828ee324b1b.js", "/_expo/static/js/web/account-fdc9658ff1c21f913113c134fa2909ee.js", "/_expo/static/js/web/calibrate-80c853bf58e965cecdea2d26cd6d23fc.js", "/_expo/static/js/web/clips-0c857ae4e1d438394bdb6096cbbbf2ed.js", "/_expo/static/js/web/coach-98b5aa9a9b4e74d878aabf895cb7875c.js", "/_expo/static/js/web/compare-2f90a1afc881fd5f3bf9f9d0dcd07e3b.js", "/_expo/static/js/web/compare-aeb43d0d0c24f45b23752379186864f7.js", "/_expo/static/js/web/entry-02c630f1bf329c802bc7b9d05bdd5362.js", "/_expo/static/js/web/friends-e509375989938906296cdbb03a3cae3b.js", "/_expo/static/js/web/history-8de9dfcfd2cb687da367fd90f4391a58.js", "/_expo/static/js/web/index-68abad3b85025963a33064f800fdfb85.js", "/_expo/static/js/web/index-9166a3c5145bbebbfba9aa4515c1e9f6.js", "/_expo/static/js/web/index-c4972b1f22c26a6f70558e78047171f1.js", "/_expo/static/js/web/lab-51d02cb6b8642b304f7a8a43fd194b84.js", "/_expo/static/js/web/match-91362739ed56d1a2d111b1b6728ce8cf.js", "/_expo/static/js/web/new-c189f72fdfe5e3b79e76607e1899d913.js", "/_expo/static/js/web/profile-a38c49e9081ae1668d1d6baa39a8fa58.js", "/_expo/static/js/web/record-31c10432a7ccaa00957b8bb8a5ab5182.js", "/_expo/static/js/web/record-e2e29efb6eb9f18d6ff24eb0eed366ab.js", "/_expo/static/js/web/sessions-b9f528457e3310424c4b87275fb420a2.js", "/_expo/static/js/web/shots-3507bd89a372e41a1cecfbe08c1406c0.js", "/_expo/static/js/web/train-ef694a4a1be735e9e323690d1c351b82.js", "/assets/assets/coach99/back-glass.a10077b7acc0adf2a70b073661ea6224.jpg", "/assets/assets/coach99/backhand.c2db51990e242879e0cf1f8ddab7846d.jpg", "/assets/assets/coach99/bajada.df28d696bdf4d220ec48d325f87f6200.jpg", "/assets/assets/coach99/bandeja.c3a57963a0aae9b47f460d1d8c6f612f.jpg", "/assets/assets/coach99/chiquita.0e3e1af93c0d77f7f9c6f581563221ed.jpg", "/assets/assets/coach99/forehand.60e2acc5af73f514c951fe14d116893d.jpg", "/assets/assets/coach99/lob.ac3d5c146f538512c4fbae63fdbc076a.jpg", "/assets/assets/coach99/serve.b53c6489ddef3bc65cb241d472ed4537.jpg", "/assets/assets/coach99/smash.3e900668a0784494097bb7bf3add5e48.jpg", "/assets/assets/coach99/vibora.fae598065f0ef8b808db3e3cfa5645bd.jpg", "/assets/assets/coach99/volley-backhand.e81811fc2eae24d2fcd47f50f98e3611.jpg", "/assets/assets/coach99/volley-forehand.8729bd538df93e306f37b025bbe9db5f.jpg", "/assets/assets/gear.3e5fb2c71a4a5472c8c5815f92b3b04d.jpg", "/assets/assets/loops/back-glass-big.3ae7adc486a8d98d6ba468f190a465ce.webp", "/assets/assets/loops/back-glass.c03f14e2b4b8b1ab435b7f9ef3d22943.webp", "/assets/assets/loops/backhand-big.917250cfd7346005d81f4fb605334626.webp", "/assets/assets/loops/backhand.d4e3b0f626f516b64649f28155c34e3c.webp", "/assets/assets/loops/bajada-big.239509cdb40ecf1688d073c576552e8d.webp", "/assets/assets/loops/bajada.169111f322462bb4ab5bd983b7f1f761.webp", "/assets/assets/loops/bandeja-big.5e43e60be5caa28f51107cf1a861fa7b.webp", "/assets/assets/loops/bandeja.63e02fb2a5fb4c644b63bf540fc9e8db.webp", "/assets/assets/loops/chiquita-big.bace37510524c3299f66cf9615274ac0.webp", "/assets/assets/loops/chiquita.2823becdbfed3cb35cbe3a5c1a4f7b56.webp", "/assets/assets/loops/flight.e49e60c645c7f609c96405a446dc94ee.webp", "/assets/assets/loops/forehand-big.1ed236d9d9cead7f576f9a42d89465e8.webp", "/assets/assets/loops/forehand.652116a8c666a28354f063835204522e.webp", "/assets/assets/loops/lob-big.b03136c9b091f2cfc63902ef723294c5.webp", "/assets/assets/loops/lob.40dcf8f36f0d411b1e9922b71ea7baf5.webp", "/assets/assets/loops/serve-big.8c8f6ba8d91da730325e70cad61c2ee2.webp", "/assets/assets/loops/serve.513ac13c3e9bbe177dfc8e32651ea9c2.webp", "/assets/assets/loops/smash-big.47420fbbbca4189e97d33db2821b8afc.webp", "/assets/assets/loops/smash.d1d8ad77de03bb46e9a0c7629b0adb79.webp", "/assets/assets/loops/vibora-big.516d9cb8064c494fee969195e3e0d119.webp", "/assets/assets/loops/vibora.4b1cd1a88c066d8dfde7860e7317125c.webp", "/assets/assets/loops/volley-backhand-big.8daecb2f3a101d865386a7ecda1e1018.webp", "/assets/assets/loops/volley-backhand.a56a40689b72e567172f3530420b4325.webp", "/assets/assets/loops/volley-forehand-big.f637ba7d0fad8f51d624788eb173a21b.webp", "/assets/assets/loops/volley-forehand.de0cca7c536458d1026da74f01838669.webp", "/assets/assets/match.6378d8dd50f3e59714672d8c1c9e9507.jpg", "/assets/node_modules/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf", "/assets/node_modules/@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ec05fba6bf4223e33f1a5402cbbf7491.ttf", "/assets/node_modules/@expo-google-fonts/manrope/800ExtraBold/Manrope_800ExtraBold.bf7f0a128c232a15714167173b998717.ttf", "/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/coach-athlete-v10.js", "/coach-player.glb"]; // populated by the mobile export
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
