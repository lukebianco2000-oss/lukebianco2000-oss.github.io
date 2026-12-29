// PadelScope offline cache for the installed web app.
// Hashed build files are kept once fetched. Pages open from the saved copy, without waiting for the
// network. The browser looks for a new sw.js at every open; it saves the new build in the background, and
// the next open shows it. The shot solver
// (/v1/) and videos (range requests, and the user's own footage) are never cached.
const CACHE = 'padelscope-10-34aeabe19853';
const CORE = ["/_expo/static/js/web/+not-found-d39469f97698f1237b5c3cad3d0d2c2f.js", "/_expo/static/js/web/__common-7ca6ca960a5040ba7718fe5740f60ea0.js", "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/_expo/static/js/web/_layout-447f7dc3c7682cb45a6ea983dd227407.js", "/_expo/static/js/web/account-5bd68dc010b14a2bab79099ff4c69d4a.js", "/_expo/static/js/web/calibrate-d61a90d1fc91929a31fd4e6309da4914.js", "/_expo/static/js/web/clips-50f4230b987bdae257bf621a41af7147.js", "/_expo/static/js/web/coach-53316edbda8843e4ad0c32e5e83f16ff.js", "/_expo/static/js/web/compare-9e93dbb6252aee207b7d8c2da7e0bd50.js", "/_expo/static/js/web/compare-feef99bf85a5944e2ca514e359805b41.js", "/_expo/static/js/web/entry-55f491cd608a781d7883351e89be8b86.js", "/_expo/static/js/web/friends-6f44768525fe6237ccbd8c845c58a28f.js", "/_expo/static/js/web/history-3020622e623f2565009c81ca760d25cc.js", "/_expo/static/js/web/index-39a4283f9c637f5c10a337aa03be8334.js", "/_expo/static/js/web/index-39b16fd168271874b9e21aedfc25f4b9.js", "/_expo/static/js/web/index-729b4829d6213d8e168e637252d09abf.js", "/_expo/static/js/web/index-76706cfe726ca0cf0da56279e88789bb.js", "/_expo/static/js/web/index-9f1abd71a769067605647e7d95fc4dd8.js", "/_expo/static/js/web/index-c55e159d505418549c9cb28b549c2572.js", "/_expo/static/js/web/lab-4f99e9c032cdcdee462c2d7b9b53e8ce.js", "/_expo/static/js/web/match-41ac757c89ca7cb3d35bcae40fba5d3f.js", "/_expo/static/js/web/new-7f422a7886b38057bc9c0d3cf6c71781.js", "/_expo/static/js/web/profile-5459148118b02d2dce7c53e3b7ab69a6.js", "/_expo/static/js/web/record-1d00b4fbe0c7e98485abba659060bc6c.js", "/_expo/static/js/web/record-5fc128b7402c2c87b457d3b68e02f6c0.js", "/_expo/static/js/web/sessions-71dc6590efc3e4ba2645c53054828d7e.js", "/_expo/static/js/web/shots-a110e806d217938e4dfc818f2833f5b9.js", "/_expo/static/js/web/train-28327315a99353cf81e3cdb075353079.js", "/_expo/static/js/web/try-1822d08f8fa19218be87ddb0cb0e45b3.js", "/_expo/static/js/web/try-bfe413d1f3c25407e06791e12e1571d3.js", "/assets/assets/ball.59d56f7877fd173adbfe04212fea2880.jpg", "/assets/assets/coach99/back-glass.a10077b7acc0adf2a70b073661ea6224.jpg", "/assets/assets/coach99/backhand.c2db51990e242879e0cf1f8ddab7846d.jpg", "/assets/assets/coach99/bajada.df28d696bdf4d220ec48d325f87f6200.jpg", "/assets/assets/coach99/bandeja.c3a57963a0aae9b47f460d1d8c6f612f.jpg", "/assets/assets/coach99/chiquita.0e3e1af93c0d77f7f9c6f581563221ed.jpg", "/assets/assets/coach99/forehand.60e2acc5af73f514c951fe14d116893d.jpg", "/assets/assets/coach99/lob.ac3d5c146f538512c4fbae63fdbc076a.jpg", "/assets/assets/coach99/serve.b53c6489ddef3bc65cb241d472ed4537.jpg", "/assets/assets/coach99/smash.3e900668a0784494097bb7bf3add5e48.jpg", "/assets/assets/coach99/vibora.fae598065f0ef8b808db3e3cfa5645bd.jpg", "/assets/assets/coach99/volley-backhand.e81811fc2eae24d2fcd47f50f98e3611.jpg", "/assets/assets/coach99/volley-forehand.8729bd538df93e306f37b025bbe9db5f.jpg", "/assets/assets/example-match.27f1323c98719455b7567295c0bcddb1.jpg", "/assets/assets/gear.3e5fb2c71a4a5472c8c5815f92b3b04d.jpg", "/assets/assets/loops/back-glass-big.10e0a988da2b1cb2077dc4fb8b7beae6.webp", "/assets/assets/loops/back-glass.8eba8ecbc6c113e595df61b97def3b95.webp", "/assets/assets/loops/backhand-big.870337b09c3bc6f2388187e3512d854e.webp", "/assets/assets/loops/backhand.f551f0dc8870d1732de4f772b238e0c8.webp", "/assets/assets/loops/bajada-big.c4e10efbfa54050dad849557555112ae.webp", "/assets/assets/loops/bajada.60531c7249a423557af2943b9421808d.webp", "/assets/assets/loops/bandeja-big.c19ed0a809a41c4b78534aafd3bdbc41.webp", "/assets/assets/loops/bandeja.b61bb2f83b75cfdfab7dfa8e81fc178e.webp", "/assets/assets/loops/chiquita-big.c553d4dc9c672774784632702528f1f3.webp", "/assets/assets/loops/chiquita.cf8d3fb84c86a8dd12b77984345f8234.webp", "/assets/assets/loops/flight.e49e60c645c7f609c96405a446dc94ee.webp", "/assets/assets/loops/forehand-big.f9e3c033fdb8221ef5e6490dc9bf242f.webp", "/assets/assets/loops/forehand.557899e074514af93c54784e9daf3903.webp", "/assets/assets/loops/lob-big.ce5034b1d259f2e48fdd4729c39283db.webp", "/assets/assets/loops/lob.88e0d00bb3b0c6f28edaf94b33fc0e02.webp", "/assets/assets/loops/serve-big.9dd00b7a28ebf626aabd6f132fa5a92e.webp", "/assets/assets/loops/serve.d2225c7dd2494153130149bbbdca9265.webp", "/assets/assets/loops/smash-big.0281f05f8fce0af978aa2f9d9194602e.webp", "/assets/assets/loops/smash.ae194438e43dcaa883f64c9a866cc4e3.webp", "/assets/assets/loops/vibora-big.acedd22428d48aefd510cd09803da5f2.webp", "/assets/assets/loops/vibora.0a002fa6998b5ec9d8ec86840fb79e9c.webp", "/assets/assets/loops/volley-backhand-big.54cb4b462de42db758027335bccdcc21.webp", "/assets/assets/loops/volley-backhand.a24028daefe62a0c0d88e7ee432f12f8.webp", "/assets/assets/loops/volley-forehand-big.80e962daec0dd184ff649f83c6073feb.webp", "/assets/assets/loops/volley-forehand.8f079737e8211b8ee0cd98a8636933cf.webp", "/assets/assets/match.f9e8df430a96c36f64779510aee68375.jpg", "/assets/node_modules/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf", "/assets/node_modules/@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ec05fba6bf4223e33f1a5402cbbf7491.ttf", "/assets/node_modules/@expo-google-fonts/manrope/800ExtraBold/Manrope_800ExtraBold.bf7f0a128c232a15714167173b998717.ttf", "/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/coach-athlete-v10.js", "/coach-player.glb"]; // populated by the mobile export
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
