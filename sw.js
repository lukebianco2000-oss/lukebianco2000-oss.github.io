// PadelScope offline cache for the installed web app.
// Hashed build files are kept once fetched. Pages open from the saved copy, without waiting for the
// network. The browser looks for a new sw.js at every open; it saves the new build in the background, and
// the next open shows it. The shot solver
// (/v1/) and videos (range requests, and the user's own footage) are never cached.
const CACHE = 'padelscope-10-1e3369e8b894';
const CORE = ["/_expo/static/js/web/+not-found-d39469f97698f1237b5c3cad3d0d2c2f.js", "/_expo/static/js/web/__common-63c3b2fc2714c96732eec615fba7f293.js", "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/_expo/static/js/web/_layout-447f7dc3c7682cb45a6ea983dd227407.js", "/_expo/static/js/web/account-5bd68dc010b14a2bab79099ff4c69d4a.js", "/_expo/static/js/web/calibrate-2c4a9ea1174530f6519da1a4afee2b1f.js", "/_expo/static/js/web/clips-50f4230b987bdae257bf621a41af7147.js", "/_expo/static/js/web/coach-62290d7df69ce700eab851899533fd4a.js", "/_expo/static/js/web/compare-c404d3fa02cace0975a109eb4553f929.js", "/_expo/static/js/web/compare-c8ba1a06ccabc9cd332badda02e73c84.js", "/_expo/static/js/web/entry-ba28c83384582e776660572a66ea8366.js", "/_expo/static/js/web/friends-7db1857635d3be0d575f28bf19126eff.js", "/_expo/static/js/web/history-9de1dcb92a790612dee90351efc42c79.js", "/_expo/static/js/web/index-171f9ea7da193b60e3e9bf2a64174160.js", "/_expo/static/js/web/index-734b34a73fa15d12b4556171c3b08296.js", "/_expo/static/js/web/index-840394a41389eb4b04448937eb2cd16b.js", "/_expo/static/js/web/index-933f8ff800bab35620346547b0e27cc3.js", "/_expo/static/js/web/index-a19d766d7b8471495638ef20d8523e60.js", "/_expo/static/js/web/index-a876c4da1466180f26d3f438edf2b8ff.js", "/_expo/static/js/web/lab-b0e8b91384796cf62077c19b7d4beae2.js", "/_expo/static/js/web/match-5501f618f5085da0941e0c409ec0e177.js", "/_expo/static/js/web/new-2d23f3048b016bf4532b162c8c077627.js", "/_expo/static/js/web/profile-532c8e71059b6576647487766ca1ada5.js", "/_expo/static/js/web/record-10db65a54d3245df6ccdba3b9b053da6.js", "/_expo/static/js/web/record-1332c9afd0d48d5eddbc15a0d0210a53.js", "/_expo/static/js/web/sessions-c94bed35cd29af4d792314c85268905d.js", "/_expo/static/js/web/shots-eabdaeb226bafb40ddeb701a4ed47f21.js", "/_expo/static/js/web/train-a180683cd086f93f522b4a746f293c34.js", "/_expo/static/js/web/try-2f3830d8c0d5033b14e4726777874667.js", "/_expo/static/js/web/try-bfe413d1f3c25407e06791e12e1571d3.js", "/assets/assets/ball.59d56f7877fd173adbfe04212fea2880.jpg", "/assets/assets/coach99/back-glass.a10077b7acc0adf2a70b073661ea6224.jpg", "/assets/assets/coach99/backhand.c2db51990e242879e0cf1f8ddab7846d.jpg", "/assets/assets/coach99/bajada.df28d696bdf4d220ec48d325f87f6200.jpg", "/assets/assets/coach99/bandeja.c3a57963a0aae9b47f460d1d8c6f612f.jpg", "/assets/assets/coach99/chiquita.0e3e1af93c0d77f7f9c6f581563221ed.jpg", "/assets/assets/coach99/forehand.60e2acc5af73f514c951fe14d116893d.jpg", "/assets/assets/coach99/lob.ac3d5c146f538512c4fbae63fdbc076a.jpg", "/assets/assets/coach99/serve.b53c6489ddef3bc65cb241d472ed4537.jpg", "/assets/assets/coach99/smash.3e900668a0784494097bb7bf3add5e48.jpg", "/assets/assets/coach99/vibora.fae598065f0ef8b808db3e3cfa5645bd.jpg", "/assets/assets/coach99/volley-backhand.e81811fc2eae24d2fcd47f50f98e3611.jpg", "/assets/assets/coach99/volley-forehand.8729bd538df93e306f37b025bbe9db5f.jpg", "/assets/assets/example-match.27f1323c98719455b7567295c0bcddb1.jpg", "/assets/assets/gear.3e5fb2c71a4a5472c8c5815f92b3b04d.jpg", "/assets/assets/loops/back-glass-big.3b41d77fdb6283a2c0d14410e7d39851.webp", "/assets/assets/loops/back-glass.570ef3695401cd4ed1cee3f3c89d0125.webp", "/assets/assets/loops/backhand-big.ef7ddfa541fcf8fd8d3e6469e4155c61.webp", "/assets/assets/loops/backhand.83249db10c5eef037bd025d30f2dcefb.webp", "/assets/assets/loops/bajada-big.47be5a3abb2a43cc82e1c186d43505f5.webp", "/assets/assets/loops/bajada.688c1ebe897ec94e0c860c4443531d2d.webp", "/assets/assets/loops/bandeja-big.9ab78d8929407904fedcdccde1c4e84c.webp", "/assets/assets/loops/bandeja.8b90c7f4415cf651f2a13ad062501563.webp", "/assets/assets/loops/chiquita-big.f357451ea83eec06866a27032b8b0c8c.webp", "/assets/assets/loops/chiquita.9cf68d4c32a01944fbf140ac7a36253a.webp", "/assets/assets/loops/flight.e49e60c645c7f609c96405a446dc94ee.webp", "/assets/assets/loops/forehand-big.d4a266d3e27afbf638f1fbd88f53c1d8.webp", "/assets/assets/loops/forehand.23e3c8092430924097cf00544420d9ec.webp", "/assets/assets/loops/lob-big.a40583ccb27a91020e4d2dc38007b78d.webp", "/assets/assets/loops/lob.fa374c2b31637d641fe3d8a9ac50d580.webp", "/assets/assets/loops/serve-big.097f2000318e20dabca0e2a82dd32aef.webp", "/assets/assets/loops/serve.37337afb9a8cb93c5574e8a85363b784.webp", "/assets/assets/loops/smash-big.d714cc1ca38767cad4398cc9912869ee.webp", "/assets/assets/loops/smash.ba6af16bed0e23b795c6a56e1ab6c943.webp", "/assets/assets/loops/vibora-big.01e38b23542fee4e44b6e23edbf877cd.webp", "/assets/assets/loops/vibora.1a69f0ba5d85581afd6f9de6e28e74f3.webp", "/assets/assets/loops/volley-backhand-big.cb1f05142fb0b44f9bffc94ad6517c55.webp", "/assets/assets/loops/volley-backhand.d030e268b61b182444f31b0c28023e1c.webp", "/assets/assets/loops/volley-forehand-big.003702201a11728e023915ee7c180f10.webp", "/assets/assets/loops/volley-forehand.6a3d9bdb40ae141a74c1d1d9a1cabf54.webp", "/assets/assets/match.f9e8df430a96c36f64779510aee68375.jpg", "/assets/node_modules/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf", "/assets/node_modules/@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ec05fba6bf4223e33f1a5402cbbf7491.ttf", "/assets/node_modules/@expo-google-fonts/manrope/800ExtraBold/Manrope_800ExtraBold.bf7f0a128c232a15714167173b998717.ttf", "/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/coach-athlete-v10.js", "/coach-player.glb"]; // populated by the mobile export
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
