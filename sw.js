// PadelScope offline cache for the installed web app.
// Hashed build files are kept once fetched. Pages open from the saved copy, without waiting for the
// network. The browser looks for a new sw.js at every open; it saves the new build in the background, and
// the next open shows it. The shot solver
// (/v1/) and videos (range requests, and the user's own footage) are never cached.
const CACHE = 'padelscope-10-86dd1a41ade6';
const CORE = ["/_expo/static/js/web/+not-found-d39469f97698f1237b5c3cad3d0d2c2f.js", "/_expo/static/js/web/__common-f5ed8241c6dd42c01aeb23537dd62bab.js", "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/_expo/static/js/web/_layout-447f7dc3c7682cb45a6ea983dd227407.js", "/_expo/static/js/web/account-5bd68dc010b14a2bab79099ff4c69d4a.js", "/_expo/static/js/web/calibrate-51cf3b02b9d567e19f47265a7c89f0ce.js", "/_expo/static/js/web/clips-50f4230b987bdae257bf621a41af7147.js", "/_expo/static/js/web/coach-f9c55c4263d7910e410435134e360ac8.js", "/_expo/static/js/web/compare-c404d3fa02cace0975a109eb4553f929.js", "/_expo/static/js/web/compare-c8ba1a06ccabc9cd332badda02e73c84.js", "/_expo/static/js/web/entry-742a1085afd3d94821240b53a8cd21ee.js", "/_expo/static/js/web/friends-2d929e7aebbd65e22a5838cb55b56abb.js", "/_expo/static/js/web/history-6cea7b31c3e6f838d733f03456e6d94d.js", "/_expo/static/js/web/index-12e9ce17490019089f50ca4a57d56c8c.js", "/_expo/static/js/web/index-1444e1968d56138aeaefd846562c401f.js", "/_expo/static/js/web/index-7d0dd44613f63df871d50ba292c15461.js", "/_expo/static/js/web/index-93ad217f9cf7fdff6454ce3f2ce8c784.js", "/_expo/static/js/web/index-ddda482676fa656d64cb693353b6db0f.js", "/_expo/static/js/web/index-df287f0f3876a8437eb6f7108d624708.js", "/_expo/static/js/web/lab-ddd0597b3fa8266912fbd4e210cf9df8.js", "/_expo/static/js/web/match-012b954866eb0a59cbedf9c0f74514dc.js", "/_expo/static/js/web/new-9893a7d9b513a37aa2909ce220e78563.js", "/_expo/static/js/web/profile-9dc8fca796f74df3376f48d124a6b2d4.js", "/_expo/static/js/web/readShots-f202aeb5ad3340cd80be9927b524ffe0.js", "/_expo/static/js/web/record-4c2a0a7d69c4770c4d9b6c95f8dadd86.js", "/_expo/static/js/web/record-7d972cb1a3ac871ab7e937930914aa61.js", "/_expo/static/js/web/sessions-5866eda53c84969a038aa2976b146c19.js", "/_expo/static/js/web/shots-f5fecfc0a9940cba2e3e1811910d0a03.js", "/_expo/static/js/web/train-daa694fc0e916c01698b7c1c095a883d.js", "/_expo/static/js/web/try-1e6c4b3bf92d11e15caf52f0cc60f9ea.js", "/_expo/static/js/web/try-bfe413d1f3c25407e06791e12e1571d3.js", "/assets/assets/coach99/back-glass.a10077b7acc0adf2a70b073661ea6224.jpg", "/assets/assets/coach99/backhand.c2db51990e242879e0cf1f8ddab7846d.jpg", "/assets/assets/coach99/bajada.df28d696bdf4d220ec48d325f87f6200.jpg", "/assets/assets/coach99/bandeja.c3a57963a0aae9b47f460d1d8c6f612f.jpg", "/assets/assets/coach99/chiquita.0e3e1af93c0d77f7f9c6f581563221ed.jpg", "/assets/assets/coach99/forehand.60e2acc5af73f514c951fe14d116893d.jpg", "/assets/assets/coach99/lob.ac3d5c146f538512c4fbae63fdbc076a.jpg", "/assets/assets/coach99/serve.b53c6489ddef3bc65cb241d472ed4537.jpg", "/assets/assets/coach99/smash.3e900668a0784494097bb7bf3add5e48.jpg", "/assets/assets/coach99/vibora.fae598065f0ef8b808db3e3cfa5645bd.jpg", "/assets/assets/coach99/volley-backhand.e81811fc2eae24d2fcd47f50f98e3611.jpg", "/assets/assets/coach99/volley-forehand.8729bd538df93e306f37b025bbe9db5f.jpg", "/assets/assets/example-match.27f1323c98719455b7567295c0bcddb1.jpg", "/assets/assets/gear.3e5fb2c71a4a5472c8c5815f92b3b04d.jpg", "/assets/assets/home/film.b0e57e29ab594bcfedb8ebdd9ebdf858.jpg", "/assets/assets/home/friends.fcd2706f5f288e4b693ca130e9266464.jpg", "/assets/assets/home/matches.23c7b734fba05a501b8b7e2eaa356768.jpg", "/assets/assets/home/me.2160200fe960c3dd57bd61d6fa12a4fd.jpg", "/assets/assets/home/score.87835e486a51894a7fd08c1184d36ebe.jpg", "/assets/assets/home/speed.cfff4a594d0c4d5ae96570e16d9648ad.jpg", "/assets/assets/home/videos.ab0bb0059da47669c646f64e96dc1813.jpg", "/assets/assets/loops/back-glass-big.3b41d77fdb6283a2c0d14410e7d39851.webp", "/assets/assets/loops/back-glass.570ef3695401cd4ed1cee3f3c89d0125.webp", "/assets/assets/loops/backhand-big.03ef3e1f695003ff018397fe85587d0e.webp", "/assets/assets/loops/backhand.b3b0ef9d8cdf231a9b419fd503fb0e36.webp", "/assets/assets/loops/bajada-big.47be5a3abb2a43cc82e1c186d43505f5.webp", "/assets/assets/loops/bajada.688c1ebe897ec94e0c860c4443531d2d.webp", "/assets/assets/loops/bandeja-big.9ab78d8929407904fedcdccde1c4e84c.webp", "/assets/assets/loops/bandeja.8b90c7f4415cf651f2a13ad062501563.webp", "/assets/assets/loops/chiquita-big.f357451ea83eec06866a27032b8b0c8c.webp", "/assets/assets/loops/chiquita.9cf68d4c32a01944fbf140ac7a36253a.webp", "/assets/assets/loops/flight.e49e60c645c7f609c96405a446dc94ee.webp", "/assets/assets/loops/forehand-big.a22360697068223d3c77fe0ec977580b.webp", "/assets/assets/loops/forehand.8452f3d61bf17eb76647ab0a27dc1960.webp", "/assets/assets/loops/lob-big.1297a5346bdc542aa44e3f29ca8dc7e3.webp", "/assets/assets/loops/lob.b8bee2282b5ec04cb6ba2634ba62d4b6.webp", "/assets/assets/loops/serve-big.097f2000318e20dabca0e2a82dd32aef.webp", "/assets/assets/loops/serve.37337afb9a8cb93c5574e8a85363b784.webp", "/assets/assets/loops/smash-big.72598194dce61276ff40e208321e6836.webp", "/assets/assets/loops/smash.be4717b8a1a21bc622bb694ebd5084bf.webp", "/assets/assets/loops/vibora-big.01e38b23542fee4e44b6e23edbf877cd.webp", "/assets/assets/loops/vibora.1a69f0ba5d85581afd6f9de6e28e74f3.webp", "/assets/assets/loops/volley-backhand-big.cb1f05142fb0b44f9bffc94ad6517c55.webp", "/assets/assets/loops/volley-backhand.d030e268b61b182444f31b0c28023e1c.webp", "/assets/assets/loops/volley-forehand-big.003702201a11728e023915ee7c180f10.webp", "/assets/assets/loops/volley-forehand.6a3d9bdb40ae141a74c1d1d9a1cabf54.webp", "/assets/node_modules/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf", "/assets/node_modules/@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ec05fba6bf4223e33f1a5402cbbf7491.ttf", "/assets/node_modules/@expo-google-fonts/manrope/800ExtraBold/Manrope_800ExtraBold.bf7f0a128c232a15714167173b998717.ttf", "/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/coach-athlete-v10.js", "/coach-player.glb"]; // populated by the mobile export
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
