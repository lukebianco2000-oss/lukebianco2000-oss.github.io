// PadelScope offline cache for the installed web app.
// Hashed build files are kept once fetched; pages and other files come from the network
// first, so a new build shows at once, and from the cache when offline. The shot solver
// (/v1/) and videos (range requests, and the user's own footage) are never cached.
const CACHE = 'padelscope-10-685acd68fbd3';
const CORE = ["/_expo/static/js/web/+not-found-d731312f64e060715d4b44e128e8bc4c.js", "/_expo/static/js/web/__common-764109402375e0b249a5d7c0bb772152.js", "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/_expo/static/js/web/_layout-b628926b33ce9064f1163ba40991b85e.js", "/_expo/static/js/web/account-26ed075e96c7e38686be67845698194f.js", "/_expo/static/js/web/calibrate-5923406dbe6c1057182097c3964895a0.js", "/_expo/static/js/web/clips-a0e5a04e2907390014fbf6ed80613f2f.js", "/_expo/static/js/web/coach-22a023155ced488e0407e889cb3809e6.js", "/_expo/static/js/web/compare-12ce532e7c7bd4d0b7229e3ada293c3b.js", "/_expo/static/js/web/compare-6ab20b5b3425528e85e37767c323da1e.js", "/_expo/static/js/web/entry-c05c02afd998b292b0e22918e8967ce9.js", "/_expo/static/js/web/history-141be041b467fca1c2e6ad98e38c4a72.js", "/_expo/static/js/web/index-0be755c1fdf9e84038c0a90028982fc0.js", "/_expo/static/js/web/index-345f0d3056d5134d60592e95d0705a3f.js", "/_expo/static/js/web/index-f8261f2773901b842d1d7c71f3112395.js", "/_expo/static/js/web/lab-98e3c0a4feff859f39463cc0059bf7c9.js", "/_expo/static/js/web/match-e592faa5dd79aad9abbdba41f0e9070a.js", "/_expo/static/js/web/new-252e22efebd77f06a44b703605fa4b17.js", "/_expo/static/js/web/profile-8b02a20d5b6b889175dbd4a049fb20d1.js", "/_expo/static/js/web/record-686da0ccee8cea503d0ff5733005b2fb.js", "/_expo/static/js/web/record-856d70f38687e38d34fac780578aa2f6.js", "/_expo/static/js/web/sessions-3bffc430aed053daf4530d499bd1eaee.js", "/_expo/static/js/web/shots-defab22eadaff344a138b461ce42333d.js", "/_expo/static/js/web/train-7abce800d4342e64a81935bece508b54.js", "/assets/assets/ball.59d56f7877fd173adbfe04212fea2880.jpg", "/assets/assets/coach.bbd15c4a16847cb1091ec56b385f7391.jpg", "/assets/assets/coach99/back-glass.a10077b7acc0adf2a70b073661ea6224.jpg", "/assets/assets/coach99/backhand.c2db51990e242879e0cf1f8ddab7846d.jpg", "/assets/assets/coach99/bajada.df28d696bdf4d220ec48d325f87f6200.jpg", "/assets/assets/coach99/bandeja.c3a57963a0aae9b47f460d1d8c6f612f.jpg", "/assets/assets/coach99/chiquita.0e3e1af93c0d77f7f9c6f581563221ed.jpg", "/assets/assets/coach99/forehand.60e2acc5af73f514c951fe14d116893d.jpg", "/assets/assets/coach99/lob.ac3d5c146f538512c4fbae63fdbc076a.jpg", "/assets/assets/coach99/serve.b53c6489ddef3bc65cb241d472ed4537.jpg", "/assets/assets/coach99/smash.3e900668a0784494097bb7bf3add5e48.jpg", "/assets/assets/coach99/vibora.fae598065f0ef8b808db3e3cfa5645bd.jpg", "/assets/assets/coach99/volley-backhand.e81811fc2eae24d2fcd47f50f98e3611.jpg", "/assets/assets/coach99/volley-forehand.8729bd538df93e306f37b025bbe9db5f.jpg", "/assets/assets/gear.3e5fb2c71a4a5472c8c5815f92b3b04d.jpg", "/assets/assets/match.6378d8dd50f3e59714672d8c1c9e9507.jpg", "/assets/node_modules/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf", "/assets/node_modules/@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ec05fba6bf4223e33f1a5402cbbf7491.ttf", "/assets/node_modules/@expo-google-fonts/manrope/800ExtraBold/Manrope_800ExtraBold.bf7f0a128c232a15714167173b998717.ttf", "/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/coach-athlete-v10.js", "/coach-player.glb"]; // populated by the mobile export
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
  if(req.mode!=='navigate' || !/^\/(?:|match|coach|lab|sessions|session\/[^/]+(?:\/calibrate)?|record|new|profile|history|compare|clips|account|train|shots)\/?$/.test(url.pathname)) return;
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
