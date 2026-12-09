/* =========================================================================
   Smart Radiology — opening 3D intro (Three.js r187 + cannon-es physics)

   The opening screen gets a living backdrop: the department's fractured
   tibia (the same mesh the CT beat uses, decoded from window.__TIBIA_MESH)
   turns on a pedestal under a slow scan sweep, with data motes drifting.
   Double-click fractures it: five real rigid-body shards (cap + four shaft
   wedges) tumble and bounce, then reassemble along their cut planes.
   Title text (HTML, staged by CSS) sits left over a scrim; the specimen is
   composed into the right third so the two never overlap.

   Degrades cleanly: no WebGL / module blocked (file://) / mesh missing ->
   the static opening card remains fully presentable. The module never
   throws into the page; errors land in window.__INTRO3D.errors.
   ========================================================================= */
import * as THREE from "three";
import * as CANNON from "cannon-es";

var App = {
  ready: false, running: false, inited: false,
  errors: [], simTime: 0, lastFrame: 0, raf: 0
};
window.__INTRO3D = App; // QA hook

var T = null;           // scene bundle
var SUBJECT = new THREE.Vector3(4.8, 0, -0.2); // pedestal centre (world) — right third, clear of the title
var TARGET  = new THREE.Vector3(1.05, 1.15, 0.2); // camera looks left of subject

/* fracture plan: one cap above a tilted plane, four radial shaft wedges */
var CUT_N = new THREE.Vector3(0.18, 0.94, 0.10).normalize();
var CUT_Y_FRAC = 0.32;   // cap height as fraction of bone height, from the top
var SECTORS = 4;

/* ------------------------------------------------------------------ utils */
function reduced() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function smooth(t) { return t * t * (3 - 2 * t); }

/* Same decode as app.js's raw-WebGL viewer: Int16 positions /32767,
   Int8 normals /127, Uint16/32 indices, base64 payloads. */
function decodeMesh(src) {
  function b64(s) {
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  var posI = new Int16Array(b64(src.positions).buffer);
  var norI = new Int8Array(b64(src.normals).buffer);
  var idx = src.wide
    ? new Uint32Array(b64(src.indices).buffer)
    : new Uint16Array(b64(src.indices).buffer);
  var n = src.verts;
  var pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
  for (var i = 0; i < n * 3; i++) { pos[i] = posI[i] / 32767; nor[i] = norI[i] / 127; }
  return { pos: pos, nor: nor, idx: idx };
}

/* ------------------------------------------------------------------ init */
function init() {
  if (App.inited) return;
  App.inited = true;

  var canvas = document.getElementById("introCanvas");
  if (!canvas) { App.errors.push("no #introCanvas"); return; }

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: "high-performance" });
  } catch (e) { App.errors.push("renderer: " + e.message); return; }
  if (!renderer.getContext()) { App.errors.push("no webgl context"); return; }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0f14);
  scene.fog = new THREE.FogExp2(0x0b0f14, 0.052);

  var camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 120);

  /* lights — warm key, teal rim, amber kicker; the deck's own palette */
  scene.add(new THREE.HemisphereLight(0x9fc4d4, 0x0a0f16, 0.5));
  var key = new THREE.DirectionalLight(0xfff2dd, 2.0);
  key.position.set(5.5, 9, 6.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -8; key.shadow.camera.right = 8;
  key.shadow.camera.top = 8; key.shadow.camera.bottom = -8;
  key.shadow.camera.near = 1; key.shadow.camera.far = 26;
  key.shadow.bias = -0.0006;
  key.target.position.copy(SUBJECT);
  scene.add(key, key.target);
  var rim = new THREE.DirectionalLight(0x5fd0d8, 1.15);
  rim.position.set(-6, 4.5, -7);
  scene.add(rim);
  var warm = new THREE.PointLight(0xe8a33d, 9, 22, 2);
  warm.position.set(6.5, 1.6, -3.5);
  scene.add(warm);

  /* floor + polar grid */
  var floor = new THREE.Mesh(
    new THREE.CircleGeometry(17, 64),
    new THREE.MeshStandardMaterial({ color: 0x0d141d, roughness: 0.92, metalness: 0.05 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  var grid = new THREE.PolarGridHelper(13, 8, 5, 64, 0x1c2e40, 0x152230);
  grid.position.y = 0.012;
  grid.material.transparent = true;
  grid.material.opacity = 0.4;
  scene.add(grid);

  /* pedestal + glow ring */
  var ped = new THREE.Mesh(
    new THREE.CylinderGeometry(1.05, 1.25, 0.5, 48),
    new THREE.MeshStandardMaterial({ color: 0x141d28, roughness: 0.35, metalness: 0.55 })
  );
  ped.position.set(SUBJECT.x, 0.25, SUBJECT.z);
  ped.castShadow = true; ped.receiveShadow = true;
  scene.add(ped);
  var ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.06, 0.014, 8, 72),
    new THREE.MeshBasicMaterial({ color: 0x5fd0d8, transparent: true, opacity: 0.5 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(SUBJECT.x, 0.515, SUBJECT.z);
  scene.add(ring);

  /* the tibia — hero model, same mesh as the CT beat. Lives in a group so
     the turntable rotation carries the intact mesh and every shard home. */
  var boneGroup = new THREE.Group();
  boneGroup.position.set(SUBJECT.x, 1.24, SUBJECT.z);
  scene.add(boneGroup);

  var tibia = null;
  var frags = [];
  try {
    var mesh = window.__TIBIA_MESH;
    if (mesh) {
      var d = decodeMesh(mesh);
      var g = new THREE.BufferGeometry();
      var posAttr = new THREE.BufferAttribute(d.pos, 3);
      var norAttr = new THREE.BufferAttribute(d.nor, 3);
      g.setAttribute("position", posAttr);
      g.setAttribute("normal", norAttr);
      g.setIndex(new THREE.BufferAttribute(d.idx, 1));
      g.computeBoundingBox();
      var bb0 = g.boundingBox, e0 = new THREE.Vector3();
      bb0.getSize(e0);
      /* auto-orient: the export's long axis is not guaranteed to be Y */
      if (e0.x >= e0.y && e0.x >= e0.z) g.rotateZ(Math.PI / 2);
      else if (e0.z > e0.y) g.rotateX(-Math.PI / 2);
      g.computeBoundingBox();
      var bb = g.boundingBox, h = bb.max.y - bb.min.y;
      if (h > 0) { var s = 1.35 / h; g.scale(s, s, s); }
      g.center();
      g.computeVertexNormals();
      g.computeBoundingBox();
      App.tibiaInfo = (function () {
        var e = new THREE.Vector3(); g.boundingBox.getSize(e);
        var r2 = function (v) { return Math.round(v * 100) / 100; };
        return { final: [r2(e.x), r2(e.y), r2(e.z)], src: [r2(e0.x), r2(e0.y), r2(e0.z)] };
      })();
      tibia = new THREE.Mesh(g, new THREE.MeshStandardMaterial({
        color: 0xdcd5c4, roughness: 0.55, metalness: 0.04, flatShading: true
      }));
      tibia.castShadow = true;
      boneGroup.add(tibia);

      /* shard the geometry: cap above the tilted cut plane, four radial wedges */
      frags = buildFrags(g, d.idx);
      for (var fi = 0; fi < frags.length; fi++) {
        var fm = new THREE.Mesh(frags[fi].geo, tibia.material.clone());
        fm.castShadow = true;
        fm.visible = false;
        boneGroup.add(fm);
        frags[fi].mesh = fm;
      }
    }
  } catch (e) { App.errors.push("tibia: " + e.message); }

  /* physics world — ground and pedestal only; shards collide with these */
  var world = new CANNON.World({ gravity: new CANNON.Vec3(0, -9.82, 0) });
  world.allowSleep = true;
  var groundMat = new CANNON.Material("ground");
  var fragMat = new CANNON.Material("frag");
  world.addContactMaterial(new CANNON.ContactMaterial(groundMat, fragMat, { friction: 0.45, restitution: 0.3 }));

  var ground = new CANNON.Body({ mass: 0, material: groundMat, shape: new CANNON.Plane() });
  ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
  ground.collisionFilterGroup = 1;
  ground.collisionFilterMask = -1;
  world.addBody(ground);
  var pedBody = new CANNON.Body({ mass: 0, material: groundMat, shape: new CANNON.Box(new CANNON.Vec3(1.1, 0.25, 1.1)) });
  pedBody.position.set(SUBJECT.x, 0.25, SUBJECT.z);
  pedBody.collisionFilterGroup = 1;
  pedBody.collisionFilterMask = -1;
  world.addBody(pedBody);

  for (var fj = 0; fj < frags.length; fj++) {
    var fr = frags[fj];
    var body = new CANNON.Body({
      mass: 0.6, material: fragMat,
      shape: new CANNON.Box(new CANNON.Vec3(
        Math.max(fr.he[0], 0.04), Math.max(fr.he[1], 0.04), Math.max(fr.he[2], 0.04)
      )),
      linearDamping: 0.3, angularDamping: 0.35
    });
    body.collisionFilterGroup = 2;   // shards only touch the world, never each other
    body.collisionFilterMask = 1;
    body.allowSleep = true;
    body.sleepSpeedLimit = 0.2;
    fr.body = body;
    fr.inWorld = false;
  }

  /* scan sweep — disc + rim, additive, loops every 7 s from t=5 */
  var sweep = new THREE.Group();
  var sweepDisc = new THREE.Mesh(
    new THREE.CircleGeometry(8.5, 48),
    new THREE.MeshBasicMaterial({ color: 0x5fd0d8, transparent: true, opacity: 0.045, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  sweepDisc.rotation.x = -Math.PI / 2;
  var sweepRim = new THREE.Mesh(
    new THREE.RingGeometry(8.2, 8.5, 72),
    new THREE.MeshBasicMaterial({ color: 0x5fd0d8, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  sweepRim.rotation.x = -Math.PI / 2;
  sweep.add(sweepDisc, sweepRim);
  sweep.visible = false;
  scene.add(sweep);

  /* data motes */
  var N = 650;
  var pPos = new Float32Array(N * 3), pSpeed = new Float32Array(N);
  for (var j = 0; j < N; j++) {
    pPos[j * 3] = -7 + Math.random() * 18;
    pPos[j * 3 + 1] = Math.random() * 7.5;
    pPos[j * 3 + 2] = -7 + Math.random() * 14;
    pSpeed[j] = 0.04 + Math.random() * 0.1;
  }
  var pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  var motes = new THREE.Points(pGeo, new THREE.PointsMaterial({
    color: 0x8fd4dc, size: 0.03, transparent: true, opacity: 0.5,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true
  }));
  scene.add(motes);

  /* camera orbit state */
  var orbit = { yaw: 0.06, pitch: 0.33, radius: 8.7, drag: null, lastInput: -99 };

  T = { renderer: renderer, scene: scene, camera: camera, world: world,
        boneGroup: boneGroup, tibia: tibia, frags: frags,
        sweep: sweep, sweepDisc: sweepDisc, sweepRim: sweepRim,
        motes: motes, pPos: pPos, pSpeed: pSpeed, pGeo: pGeo, orbit: orbit,
        ring: ring, canvas: canvas };

  App.fr = { phase: "idle", t0: 0, homes: [] };

  /* interactions: drag-orbit, wheel-zoom, double-click fracture */
  canvas.addEventListener("pointerdown", function (e) {
    orbit.drag = { x: e.clientX, y: e.clientY };
    orbit.lastInput = App.simTime;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", function (e) {
    if (!orbit.drag) return;
    orbit.yaw -= (e.clientX - orbit.drag.x) * 0.005;
    orbit.pitch = clamp(orbit.pitch + (e.clientY - orbit.drag.y) * 0.004, 0.06, 0.85);
    orbit.drag = { x: e.clientX, y: e.clientY };
    orbit.lastInput = App.simTime;
  });
  canvas.addEventListener("pointerup", function (e) {
    orbit.drag = null;
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
  });
  canvas.addEventListener("wheel", function (e) {
    if (!App.running) return;
    e.preventDefault();
    orbit.radius = clamp(orbit.radius + e.deltaY * 0.004, 5.5, 12);
    orbit.lastInput = App.simTime;
  }, { passive: false });
  canvas.addEventListener("dblclick", function () { fracture(); });

  canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); stop(); });

  App.ready = true;
  var soEl = document.getElementById("s-opening");
  if (soEl) soEl.classList.add("intro-live");
  resize();
}

/* Split a centred geometry into shard index buffers + local half-extents.
   Cap = triangles above the tilted cut plane; shaft = SECTORS radial wedges. */
function buildFrags(g, idx) {
  var pos = g.attributes.position.array;
  var bb = g.boundingBox;
  var h = bb.max.y - bb.min.y;
  var cutY = bb.max.y - CUT_Y_FRAC * h;
  var p0 = new THREE.Vector3(0, cutY, 0);
  var buckets = {};
  var c = new THREE.Vector3();
  for (var t = 0; t < idx.length; t += 3) {
    c.set(
      (pos[idx[t] * 3] + pos[idx[t + 1] * 3] + pos[idx[t + 2] * 3]) / 3,
      (pos[idx[t] * 3 + 1] + pos[idx[t + 1] * 3 + 1] + pos[idx[t + 2] * 3 + 1]) / 3,
      (pos[idx[t] * 3 + 2] + pos[idx[t + 1] * 3 + 2] + pos[idx[t + 2] * 3 + 2]) / 3
    );
    var id;
    if (c.clone().sub(p0).dot(CUT_N) > 0) id = 0;
    else {
      var a = Math.atan2(c.z, c.x);
      id = 1 + clamp(Math.floor(((a + Math.PI) / (2 * Math.PI)) * SECTORS), 0, SECTORS - 1);
    }
    (buckets[id] = buckets[id] || []).push(idx[t], idx[t + 1], idx[t + 2]);
  }
  var out = [];
  var ids = Object.keys(buckets);
  for (var i = 0; i < ids.length; i++) {
    var sub = buckets[ids[i]];
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", g.attributes.position);
    geo.setAttribute("normal", g.attributes.normal);
    geo.setIndex(new THREE.BufferAttribute(sub instanceof Uint16Array || sub instanceof Uint32Array ? sub : new (sub.length > 65535 ? Uint32Array : Uint16Array)(sub), 1));
    /* local centroid + bbox for the collider; geometry is recentred on the
       centroid so a shard mesh's transform IS its physics body's pose */
    var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    var cx = 0, cy = 0, cz = 0, nv = 0;
    for (var k = 0; k < sub.length; k++) {
      var vi = sub[k];
      for (var ax = 0; ax < 3; ax++) {
        var v = pos[vi * 3 + ax];
        if (v < mn[ax]) mn[ax] = v;
        if (v > mx[ax]) mx[ax] = v;
      }
      cx += pos[vi * 3]; cy += pos[vi * 3 + 1]; cz += pos[vi * 3 + 2]; nv++;
    }
    cx /= nv; cy /= nv; cz /= nv;
    geo.translate(-cx, -cy, -cz);
    out.push({
      id: parseInt(ids[i], 10),
      geo: geo,
      c: [cx, cy, cz],
      he: [(mx[0] - mn[0]) / 2, (mx[1] - mn[1]) / 2, (mx[2] - mn[2]) / 2]
    });
  }
  return out;
}

/* ------------------------------------------------------------ fracture */
function fracture() {
  if (!T || !App.ready || !T.tibia) return;
  if (reduced()) return;
  if (App.fr.phase !== "idle") return;
  if (!T.frags.length) return;

  T.boneGroup.updateMatrixWorld(true);
  var G = T.boneGroup.matrixWorld.clone();   // home pose of the bone at fracture time
  var gq = new THREE.Quaternion().setFromRotationMatrix(G);
  App.fr.homes = [];

  T.tibia.visible = false;
  App.fr.phase = "scatter";
  App.fr.t0 = App.simTime;

  for (var i = 0; i < T.frags.length; i++) {
    var f = T.frags[i];
    /* shard mesh leaves the turntable group and takes its own world pose */
    T.scene.add(f.mesh);
    var hp = new THREE.Vector3(f.c[0], f.c[1], f.c[2]).applyMatrix4(G);
    App.fr.homes.push({ p: hp.clone(), q: gq.clone() });
    f.mesh.visible = true;
    f.mesh.position.copy(hp);
    f.mesh.quaternion.copy(gq);
    var b = f.body;
    b.position.set(hp.x, hp.y, hp.z);
    b.quaternion.set(gq.x, gq.y, gq.z, gq.w);
    b.velocity.setZero();
    b.angularVelocity.setZero();
    if (!f.inWorld) { T.world.addBody(b); f.inWorld = true; }
    /* fling away from the bone axis, with a little lift and spin */
    var dx = b.position.x - SUBJECT.x, dz = b.position.z - SUBJECT.z;
    var dl = Math.sqrt(dx * dx + dz * dz) || 1;
    var sp = 0.35 + Math.random() * 0.35;
    b.applyImpulse(
      new CANNON.Vec3((dx / dl) * sp, 0.35 + Math.random() * 0.3, (dz / dl) * sp),
      new CANNON.Vec3((Math.random() - 0.5) * 0.18, 0.06, (Math.random() - 0.5) * 0.18)
    );
    b.angularVelocity.set((Math.random() - 0.5) * 2.2, (Math.random() - 0.5) * 2.2, (Math.random() - 0.5) * 2.2);
    b.wakeUp();
    f.mesh.material.emissive = new THREE.Color(0x5fd0d8);
    f.mesh.material.emissiveIntensity = 0.5;
  }
}

function fractureFrame(dt) {
  var fr = App.fr;
  if (fr.phase === "idle") return;
  var t = App.simTime - fr.t0;

  if (fr.phase === "scatter") {
    for (var i = 0; i < T.frags.length; i++) {
      var f = T.frags[i];
      f.mesh.material.emissiveIntensity = Math.max(0, f.mesh.material.emissiveIntensity - dt * 1.4);
    }
    if (t > 1.2) {
      fr.phase = "return";
      fr.t0 = App.simTime;
      fr.starts = T.frags.map(function (f) {
        return { p: f.mesh.position.clone(), q: f.mesh.quaternion.clone() };
      });
      for (var j = 0; j < T.frags.length; j++) {
        if (T.frags[j].inWorld) { T.world.removeBody(T.frags[j].body); T.frags[j].inWorld = false; }
      }
    }
    return;
  }

  if (fr.phase === "return") {
    var k = smooth(clamp(t / 1.1, 0, 1));
    for (var r = 0; r < T.frags.length; r++) {
      var fr2 = T.frags[r];
      fr2.mesh.position.lerpVectors(fr.starts[r].p, fr.homes[r].p, k);
      fr2.mesh.quaternion.slerpQuaternions(fr.starts[r].q, fr.homes[r].q, k);
      fr2.mesh.material.emissiveIntensity = 0.12 * (1 - k);
    }
    if (k >= 1) {
      for (var s = 0; s < T.frags.length; s++) {
        T.frags[s].mesh.visible = false;
        T.frags[s].mesh.material.emissiveIntensity = 0;
      }
      T.tibia.visible = true;
      T.boneGroup.quaternion.copy(fr.homes[0].q);
      fr.phase = "idle";
    }
  }
}

/* ------------------------------------------------------------------ frame */
function frame(now, fromWatchdog) {
  if (!App.running || !T) return;
  if (!fromWatchdog) App.raf = requestAnimationFrame(frame);

  var dt = clamp((now - App.lastFrame) / 1000, 0, 0.05);
  App.lastFrame = now;
  App.simTime += dt;
  var t = App.simTime;
  var red = reduced();

  if (App.fr.phase === "scatter") T.world.step(1 / 60, dt, 3);

  /* timeline first: it owns the scatter->return->idle transitions */
  fractureFrame(dt);

  if (App.fr.phase === "scatter") {
    for (var j = 0; j < T.frags.length; j++) {
      var mm = T.frags[j];
      if (!mm.inWorld) continue;
      mm.mesh.position.set(mm.body.position.x, mm.body.position.y, mm.body.position.z);
      mm.mesh.quaternion.set(mm.body.quaternion.x, mm.body.quaternion.y, mm.body.quaternion.z, mm.body.quaternion.w);
    }
  }

  /* tibia turntable */
  if (T.tibia && !red && App.fr.phase === "idle") T.boneGroup.rotation.y += 0.28 * dt;

  /* scan sweep cycle: 2.6 s rise every 7 s from t = 5 */
  if (!red && t > 5) {
    var ph = ((t - 5) % 7) / 2.6;
    if (ph <= 1) {
      var e = smooth(clamp(ph, 0, 1));
      var sweepY = e * 6.2;
      var env = Math.sin(Math.PI * clamp(ph, 0, 1));
      T.sweep.visible = true;
      T.sweep.position.set(SUBJECT.x, sweepY, SUBJECT.z);
      T.sweepDisc.material.opacity = 0.045 * env;
      T.sweepRim.material.opacity = 0.22 * env;
    } else {
      T.sweep.visible = false;
    }
  }

  /* motes drift */
  if (!red) {
    var arr = T.pPos;
    for (var r2 = 0; r2 < T.pSpeed.length; r2++) {
      arr[r2 * 3 + 1] += T.pSpeed[r2] * dt;
      if (arr[r2 * 3 + 1] > 7.6) arr[r2 * 3 + 1] = 0.05;
    }
    T.pGeo.attributes.position.needsUpdate = true;
  }

  /* camera: slow auto-drift unless the user dragged recently */
  var o = T.orbit;
  if (!red && !o.drag && t - o.lastInput > 3.5) o.yaw += 0.026 * dt;
  var cx = TARGET.x + Math.sin(o.yaw) * o.radius * Math.cos(o.pitch);
  var cz = TARGET.z + Math.cos(o.yaw) * o.radius * Math.cos(o.pitch);
  var cy = TARGET.y + Math.sin(o.pitch) * o.radius;
  T.camera.position.set(cx, cy, cz);
  T.camera.lookAt(TARGET);

  /* pedestal ring breathes */
  if (T.ring && !red) T.ring.material.opacity = 0.4 + 0.14 * Math.sin(t * 1.3);

  T.renderer.render(T.scene, T.camera);
}
var stallTimer = 0;

/* rAF-stall watchdog: occluded/headless tabs stop delivering rAF; pump with a
   clamped-dt setTimeout so the choreography survives. No-op while rAF is fresh. */
function pumpWatchdog() {
  if (!App.running) return;
  var now = performance.now();
  if (now - App.lastFrame > 380) frame(now, true);
  stallTimer = setTimeout(pumpWatchdog, 16);
}

function resize() {
  if (!T) return;
  var w = T.canvas.clientWidth || window.innerWidth;
  var h = T.canvas.clientHeight || window.innerHeight;
  if (!w || !h) return;
  T.renderer.setSize(w, h, false);
  T.camera.aspect = w / h;
  T.camera.updateProjectionMatrix();
}

/* ------------------------------------------------------------------ api */
function start() {
  try {
    init();
  } catch (e) {
    App.errors.push("init: " + e.message);
    return;
  }
  if (!App.ready || App.running) return;
  App.running = true;
  App.lastFrame = performance.now();
  var canvas = document.getElementById("introCanvas");
  if (canvas) canvas.classList.add("is-live");
  window.addEventListener("resize", resize);
  App.raf = requestAnimationFrame(frame);
  clearTimeout(stallTimer);
  stallTimer = setTimeout(pumpWatchdog, 16);
}

function stop() {
  if (!App.running) return;
  App.running = false;
  if (T && App.fr) {
    App.fr.phase = "idle";
    for (var si = 0; si < T.frags.length; si++) {
      T.frags[si].mesh.visible = false;
      if (T.frags[si].inWorld) { T.world.removeBody(T.frags[si].body); T.frags[si].inWorld = false; }
    }
    if (T.tibia) T.tibia.visible = true;
  }
  cancelAnimationFrame(App.raf);
  clearTimeout(stallTimer);
  window.removeEventListener("resize", resize);
}

window.Intro3D = {
  start: start,
  stop: stop,
  isRunning: function () { return App.running; },
  isReady: function () { return App.ready; },
  errors: App.errors
};
App.fractureNow = function () { fracture(); };
App.frState = function () { return App.fr ? App.fr.phase : "none"; };
App.fragCount = function () { return T ? T.frags.length : 0; };

/* app.js runs its classic-script init before this deferred module executes,
   so self-start when the deck is already parked on the opening screen. */
(function selfStart() {
  var appEl = document.getElementById("app");
  if (appEl && appEl.getAttribute("data-screen") === "opening") start();
})();