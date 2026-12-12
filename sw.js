const V="caf-maison-v4";
const VC="caf-videos-v1";
const PRE=["./", "index.html", "manifest.webmanifest", "snd/silence.mp3", "snd/half.mp3", "snd/three.mp3", "snd/two.mp3", "snd/one.mp3", "snd/stop.mp3", "snd/ready.mp3", "snd/go.mp3", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "img/bicycle_a.webp", "img/bicycle_b.webp", "img/breathe_a.webp", "img/breathe_b.webp", "img/bridge1_a.webp", "img/bridge1_b.webp", "img/bridge_a.webp", "img/bridge_b.webp", "img/butt_a.webp", "img/butt_b.webp", "img/butterfly.webp", "img/child.webp", "img/clam_a.webp", "img/clam_b.webp", "img/cobra_a.webp", "img/cobra_b.webp", "img/crunch_a.webp", "img/crunch_b.webp", "img/curtsy_a.webp", "img/curtsy_b.webp", "img/deadbug_a.webp", "img/deadbug_b.webp", "img/donkey_a.webp", "img/donkey_b.webp", "img/flutter_a.webp", "img/flutter_b.webp", "img/hams_a.webp", "img/hams_b.webp", "img/hipc_a.webp", "img/hipc_b.webp", "img/hk_a.webp", "img/hk_b.webp", "img/hydrant_a.webp", "img/hydrant_b.webp", "img/jj_a.webp", "img/jj_b.webp", "img/jsquat_a.webp", "img/jsquat_b.webp", "img/kpush_a.webp", "img/kpush_b.webp", "img/legraise_a.webp", "img/legraise_b.webp", "img/legsw_a.webp", "img/legsw_b.webp", "img/lunge_a.webp", "img/lunge_b.webp", "img/mc_a.webp", "img/mc_b.webp", "img/pigeon.webp", "img/plank.webp", "img/quad.webp", "img/revcrunch_a.webp", "img/revcrunch_b.webp", "img/russian_a.webp", "img/russian_b.webp", "img/sideleg_a.webp", "img/sideleg_b.webp", "img/sidestr_a.webp", "img/sidestr_b.webp", "img/splank.webp", "img/squat_a.webp", "img/squat_b.webp", "img/sumo_a.webp", "img/sumo_b.webp", "img/superman_a.webp", "img/superman_b.webp", "img/wallsit.webp", "body/b_base.webp", "body/b_dos.webp", "body/b_epaules.webp", "body/b_fessiers.webp", "body/b_ischio.webp", "body/b_lombaires.webp", "body/b_mollets.webp", "body/b_triceps.webp", "body/f_abdos.webp", "body/f_adducteurs.webp", "body/f_base.webp", "body/f_biceps.webp", "body/f_epaules.webp", "body/f_mollets.webp", "body/f_obliques.webp", "body/f_pecs.webp", "body/f_quadri.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==VC).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.pathname.endsWith(".mp4")){e.respondWith(videoResp(e.request));return}
  if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put("index.html",c));return r}).catch(()=>caches.match("index.html")));return}
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==="opaque"){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})));
});

async function videoResp(req){
  const c=await caches.open(VC);const key=new URL(req.url).pathname;
  let r=await c.match(key);
  if(!r){try{const n=await fetch(req.url);if(!n.ok)return n;await c.put(key,n.clone());r=n}catch(err){return new Response("",{status:504})}}
  const buf=await r.arrayBuffer();const size=buf.byteLength;const range=req.headers.get("range");
  if(!range)return new Response(buf,{status:200,headers:{"Content-Type":"video/mp4","Content-Length":String(size),"Accept-Ranges":"bytes"}});
  const m=/bytes=(\d*)-(\d*)/.exec(range);let s=m&&m[1]?parseInt(m[1]):0;let e=m&&m[2]?parseInt(m[2]):size-1;e=Math.min(e,size-1);
  return new Response(buf.slice(s,e+1),{status:206,headers:{"Content-Type":"video/mp4","Content-Range":`bytes ${s}-${e}/${size}`,"Content-Length":String(e-s+1),"Accept-Ranges":"bytes"}});
}
