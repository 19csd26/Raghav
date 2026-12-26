import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { add, ball, block, bounce, canvas, clamp01, lamp, letter, mesh, paint, sign, tire, tube } from './kit';
import { balloon, chai, duck, ferris, rocket, train } from './places';
import { PARK, Playground, type Api } from './playground';
import { QR } from './qr';
import { play as sfx } from './sound';
import { THEMES, TOKENS, type Theme } from './themes';

/** Everything scroll can change. GSAP tweens these numbers; the world turns them into a frame. */
export const pose = {
  car: -5.4,                                   // position along the road
  azimuth: -0.16, elevation: 0.2, distance: 26.8, // camera, around the point it looks at
  lead: 5.4, height: 1.5, depth: -2.4,         // where it looks, relative to the car
  gate: 0, plug: 0, kwh: 0, bricks: 0, party: 0,
  aside: 0,                                    // 0: world centred above the text, 1: world beside the card
};

/** Distance between stops. Stop 0 is the name, 1 to 7 are the sections. */
export const GAP = 15;
const roadZ = (x: number) => 1.15 * Math.sin(x * 0.21);
const SPAN = [-24, GAP * 7 + 26] as const;
/** Wheel radius, which also sets how fast the wheels turn. */
const WHEEL = 0.225;
const FONT = "'Unbounded', sans-serif";

/** One row of blocks per line of the skills card, bottom row first. */
const SKILLS = [
  ['Python', 'Ruby', 'Java', 'SQL'],
  ['FastAPI', 'Rails', 'WebSockets', 'OCPP 1.6J'],
  ['PostgreSQL', 'MySQL', 'Elasticsearch'],
  ['Docker', 'Linux'],
];
const COUNT = SKILLS.flat().length;
/** When each row has landed, as a value of pose.bricks. */
export const LANDED = SKILLS.map((_, r) => (0.4 + ((SKILLS.slice(0, r + 1).flat().length - 1) / COUNT) * 1.3) / 2.3);

const LIGHT = (() => { const from = new THREE.Vector3(-9, 17, 10), z = from.clone().normalize(), rx = new THREE.Vector3(0, 1, 0).cross(z).normalize(); return { from, rx, up: z.clone().cross(rx) }; })();
type Tick = (t: number, dt: number) => void;

export class World {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(27, 1, 0.5, 120);
  private sun = new THREE.DirectionalLight('#fff4e0', 2.5);
  private sky = new THREE.HemisphereLight('#ffffff', '#ffffff', 1.1);
  private shade = new THREE.ShadowMaterial({ opacity: 0.24 });
  private car = new THREE.Group();
  private body = new THREE.Group();
  private wheels: THREE.Object3D[] = [];
  private beams: THREE.Mesh[] = [];
  private jumpers: { o: THREE.Object3D; y: number; vel: number; spin: number }[] = [];
  private ticks: Tick[] = [];
  private colors = Object.fromEntries(TOKENS.map((k) => [k, { from: new THREE.Color(), to: new THREE.Color() }])) as Record<(typeof TOKENS)[number], { from: THREE.Color; to: THREE.Color }>;
  private blend = 1;
  private night = 0; private nightTo = 0;
  private pointer = new THREE.Vector2(); private eased = new THREE.Vector2();
  private ray = new THREE.Raycaster();
  private time = 0; private lastCar = pose.car;
  private visible = true;
  readonly park: Playground;
  playing = false;
  private view = { cx: 0, cy: 0, cz: 0, az: 0, el: 0, d: 0, ox: 0, oy: 0 }; private swoop = 1;
  private bits: { p: THREE.Vector3; v: THREE.Vector3; r: THREE.Euler; life: number }[] = []; private bitAt = 0;
  private pick: THREE.Object3D[] = [];
  private trees: { mesh: THREE.InstancedMesh; spots: [number, number, number][]; wob: Float32Array }[] = [];
  private quality = 1; private slow = 0;
  frames = 0;

  constructor(private el: HTMLCanvasElement, private light: boolean, private calm: boolean, theme: Theme, api: Omit<Api, 'burst'>) {
    const r = this.renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    this.scene.background = new THREE.Color();
    const pm = new THREE.PMREMGenerator(r);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; this.scene.environmentIntensity = 0.35; pm.dispose();

    const s = this.sun; s.castShadow = true; s.shadow.mapSize.setScalar(light ? 1024 : 2048); s.shadow.radius = 4; s.shadow.normalBias = 0.04; s.shadow.bias = -0.0003;
    Object.assign(s.shadow.camera, { left: -23, right: 23, top: 23, bottom: -23, near: 1, far: 50 });
    this.scene.add(s, s.target, this.sky);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(420, 160).rotateX(-Math.PI / 2), this.shade);
    floor.position.x = GAP * 5; floor.receiveShadow = true; this.scene.add(floor);

    this.buildBits();
    this.park = new Playground({ ...api, burst: (x, y, z, n, p) => this.burst(x, y, z, n, p) }); this.scene.add(this.park.root);
    this.ticks.push((t, dt) => { if (this.playing) this.park.tick(t, dt, this.playing, this.view.az); });
    this.buildRoad(); this.buildScenery(); this.buildName(); this.buildCar();
    this.buildCharger(1); this.buildGate(2); this.buildPay(3); this.buildMeter(4); this.buildLogs(5); this.buildBricks(6); this.buildFinish(7); this.buildFun();
    this.setTheme(theme, true);
    this.resize();
  }

  // ---------------------------------------------------------------- pieces
  private stop(i: number, back = 3) { const x = i * GAP, g = new THREE.Group(); g.position.set(x, 0, roadZ(x) - back); this.scene.add(g); return g; }
  /** Registers something that hops when clicked. */
  private hop(o: THREE.Object3D) { const j = { o, y: 0, vel: 0, spin: 0 }; o.userData.hop = j; this.jumpers.push(j); this.pick.push(o); return j; }
  /** Registers something with its own reaction to a click. */
  private react(o: THREE.Object3D, f: () => void) { o.userData.act = f; this.pick.push(o); }

  // ---------------------------------------------------------------- confetti cubes shared by every reaction
  private buildBits() {
    const N = this.light ? 140 : 320, pal = ['#ff4169', '#3557ff', '#0fbf8c', '#ffffff', '#ff8416', '#ffe05c'].map((c) => new THREE.Color(c));
    const m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), new THREE.MeshStandardMaterial({ roughness: 0.5 }), N); m.frustumCulled = false; this.scene.add(m);
    for (let i = 0; i < N; i++) { m.setColorAt(i, pal[i % pal.length]); this.bits.push({ p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Euler(i, i * 2, 0), life: 0 }); }
    const mat = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(); let live = true;
    this.ticks.push((_t, dt) => {
      const any = this.bits.some((b) => b.life > 0); if (!any && !live) return; live = any;
      this.bits.forEach((b, i) => { if (b.life > 0) { b.life -= dt; b.v.y -= 15 * dt; b.p.addScaledVector(b.v, dt); if (b.p.y < 0.1) { b.p.y = 0.1; b.v.y *= -0.45; b.v.x *= 0.7; b.v.z *= 0.7; } b.r.x += b.v.z * dt; b.r.z -= b.v.x * dt; } m.setMatrixAt(i, mat.compose(b.p, q.setFromEuler(b.r), sc.setScalar(clamp01(b.life * 2.2)))); });
      m.instanceMatrix.needsUpdate = true; m.visible = any;
    });
  }
  burst(x: number, y: number, z: number, n: number, power = 1) {
    if (this.calm) n = Math.min(n, 6);
    for (let i = 0; i < n; i++) { const b = this.bits[this.bitAt++ % this.bits.length], a = Math.random() * 6.283, s = (1.5 + Math.random() * 4) * power; b.p.set(x, y, z); b.v.set(Math.cos(a) * s, 3.5 + Math.random() * 6 * Math.sqrt(power), Math.sin(a) * s); b.life = 1 + Math.random() * 0.9; }
    this.wake();
  }

  // ---------------------------------------------------------------- places that are only there for fun
  private buildFun() {
    const put = (g: THREE.Object3D, x: number, back: number, ry = 0, s = 1) => { add(this.scene, g, x, 0, roadZ(x) - back); g.rotation.y = ry; g.scale.setScalar(s); return g; };
    const w = ferris(); put(w.g, 30.4 - 6.6, 11.5, 0.15, 1.15); this.ticks.push((t, dt) => w.tick(t, dt)); this.react(w.g, () => { w.spin(); sfx('chime'); });
    const r = rocket(); put(r.g, 53.6, 9.5, 0, 1.15); this.ticks.push((t, dt) => r.tick(t, dt)); this.react(r.g, () => { if (!r.flying) { r.launch(); sfx('launch'); this.burst(r.g.position.x, 0.6, r.g.position.z, 60, 1.5); } });
    const c = chai(); put(c.g, 68.2, 3.4, -0.1, 1); this.ticks.push((t) => c.tick(t)); this.react(c.g, () => { sfx('chime'); this.burst(c.g.position.x + 0.7, 2.2, c.g.position.z, 16, 0.7); });
    const d = duck(1.35), dg = put(d, 83.8, 4.2, -0.9, 1.35); const j = { v: 0 }; this.ticks.push((t, dt) => { j.v *= Math.exp(-dt * 2.5); dg.rotation.z = Math.sin(t * 16) * 0.22 * j.v; dg.scale.y = 1.35 * (1 - Math.abs(Math.sin(t * 16)) * 0.16 * j.v); }); this.react(d, () => { j.v = 1; sfx('quack'); this.burst(dg.position.x, 2.6, dg.position.z, 12); });
    // The pipeline train runs behind every stop.
    const tr = train(); tr.g.position.z = -7.4; this.scene.add(tr.g); this.ticks.push((t, dt) => tr.tick(t, dt, SPAN[0] - 12, SPAN[1] + 14)); this.react(tr.g, () => { tr.whistle(); sfx('whistle'); });
    for (const z of [-0.42, 0.42]) { const rail = mesh(new THREE.BoxGeometry(SPAN[1] - SPAN[0] + 24, 0.09, 0.1), paint.road); rail.castShadow = false; add(this.scene, rail, (SPAN[0] + SPAN[1]) / 2, 0.05, -7.4 + z); }
    const ties = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 0.05, 1.35), paint.road, 160), m = new THREE.Matrix4(); for (let i = 0; i < 160; i++) ties.setMatrixAt(i, m.makeTranslation(SPAN[0] - 12 + i * ((SPAN[1] - SPAN[0] + 24) / 160), 0.025, -7.4)); ties.frustumCulled = false; ties.receiveShadow = true; this.scene.add(ties);
    ([[11, 6.2, -10, paint.b, paint.d], [40, 7.4, -12, paint.a, paint.e], [74, 6.6, -11, paint.c, paint.d], [101, 7.2, -12, paint.b, paint.e]] as const).forEach(([x, y, z, a, b], i) => {
      const g = add(this.scene, balloon(a, b), x, y, z), k = { up: 0 }; this.ticks.push((t, dt) => { k.up *= Math.exp(-dt * 0.55); g.position.set(x + Math.sin(t * 0.2 + i) * 1.2, y + Math.sin(t * 0.6 + i * 2) * 0.4 + k.up, z); g.rotation.y = t * 0.15; }); this.react(g, () => { k.up += 3; sfx('boing'); });
    });
  }

  private buildRoad() {
    const strip = (w: number, y: number, x0: number, x1: number, step: number, off = 0) => {
      const p: number[] = [], ix: number[] = [], n: number[] = []; let k = 0;
      for (let x = x0; x <= x1 + 1e-4; x += step, k++) {
        const dz = 1.15 * 0.21 * Math.cos(x * 0.21), l = Math.hypot(1, dz), nx = -dz / l, nz = 1 / l, z = roadZ(x);
        p.push(x + nx * (off - w / 2), y, z + nz * (off - w / 2), x + nx * (off + w / 2), y, z + nz * (off + w / 2)); n.push(0, 1, 0, 0, 1, 0);
        if (k) { const q = k * 2; ix.push(q - 2, q - 1, q, q - 1, q + 1, q); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); return g;
    };
    const road = new THREE.Mesh(strip(2.3, 0.02, SPAN[0], SPAN[1], 0.5), paint.road); road.receiveShadow = true; this.scene.add(road);
    const dashes: THREE.BufferGeometry[] = [];
    for (let x = SPAN[0] + 1; x < SPAN[1] - 1; x += 1.6) dashes.push(strip(0.11, 0.032, x, x + 0.8, 0.2));
    this.scene.add(new THREE.Mesh(mergeGeometries(dashes)!, paint.d));
  }

  private buildScenery() {
    // Deterministic scatter, kept clear of the road and the stops.
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const trunkG = new THREE.CylinderGeometry(0.07, 0.1, 0.7, 8).translate(0, 0.35, 0), crownG = new THREE.IcosahedronGeometry(0.62, 3).translate(0, 1.15, 0);
    const spots: [number, number, number][] = [];
    for (let i = 0; i < 200 && spots.length < 74; i++) {
      const x = SPAN[0] + rnd() * (SPAN[1] - SPAN[0]), front = rnd() < 0.3, z = roadZ(x) + (front ? 3.2 + rnd() * 3 : -6.2 - rnd() * 9);
      if (front && Math.abs(((x + GAP / 2) % GAP) - GAP / 2) < (x < 11 ? 99 : 5)) continue;
      if ((Math.abs(x) < 12 && z > -8.6) || Math.abs(z + 7.4) < 1.7) continue; // keep the name and the railway clear
      if ([[23.8, 5.5], [53.6, 3.2], [68.2, 3], [83.8, 3]].some(([a, b]) => Math.abs(x - a) < b)) continue; // and the fun places
      if (spots.every((s) => Math.hypot(s[0] - x, s[1] - z) > 1.7)) spots.push([x, z, 0.7 + rnd() * 0.9]);
    }
    const m = new THREE.Matrix4(), q = new THREE.Quaternion();
    const put = (geo: THREE.BufferGeometry, mat: THREE.Material, list: typeof spots) => {
      const im = new THREE.InstancedMesh(geo, mat, list.length); im.castShadow = im.receiveShadow = true;
      list.forEach(([x, z, s], i) => im.setMatrixAt(i, m.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(s, s * 1.1, s)))); im.frustumCulled = false; this.scene.add(im); return im;
    };
    put(trunkG, paint.road, spots);
    for (const [mat, list] of [[paint.c, spots.filter((_, i) => i % 5)], [paint.e, spots.filter((_, i) => i % 5 === 0)]] as const) { const im = put(crownG, mat, list as typeof spots); im.userData.tree = this.trees.length; this.trees.push({ mesh: im, spots: list as typeof spots, wob: new Float32Array(list.length) }); this.pick.push(im); }
    const e = new THREE.Euler(); this.ticks.push((t, dt) => this.trees.forEach((tr) => { let dirty = false; tr.wob.forEach((w, i) => { if (w <= 0) return; dirty = true; const n = tr.wob[i] = Math.max(0, w - dt * 0.9), [x, z, s] = tr.spots[i], k = Math.sin(t * 24) * n; tr.mesh.setMatrixAt(i, m.compose(new THREE.Vector3(x, 0, z), q.setFromEuler(e.set(0, 0, k * 0.22)), new THREE.Vector3(s * (1 + k * 0.12), s * 1.1 * (1 - k * 0.14), s))); }); q.identity(); if (dirty) tr.mesh.instanceMatrix.needsUpdate = true; }));

    // Small houses.
    for (let i = 0; i < 11; i++) {
      const x = -10 + i * 11.7, h = new THREE.Group(), mat = [paint.d, paint.b, paint.a][i % 3], tall = 1.5 + (i % 4) * 0.7;
      add(this.scene, h, x + 5, 0, -10.6 - (i % 3) * 2);
      this.hop(h);
      h.add(block(1.9, tall, 1.6, mat, 0.18)); add(h, block(2.15, 0.28, 1.85, [paint.a, paint.d, paint.e][i % 3], 0.12), 0, tall, 0);
      for (let r = 0; r < Math.floor(tall / 0.72); r++) for (const c of [-0.5, 0, 0.5]) add(h, block(0.3, 0.36, 0.08, lamp, 0.05), c, 0.3 + r * 0.7, 0.8);
    }
    // Wind turbines.
    [-9, 23, 52, 83, 112].forEach((x, i) => {
      const g = add(this.scene, new THREE.Group(), x, 0, -11.6); g.add(tube(0.17, 5.4, paint.d, 0.09));
      const hub = add(g, new THREE.Group(), 0, 5.4, 0.24); hub.add(ball(0.2, paint.b));
      for (let b = 0; b < 3; b++) { const w = block(0.24, 2.1, 0.07, paint.d, 0.035); w.rotation.z = (b * Math.PI * 2) / 3; hub.add(w); }
      const st = { v: 1.1 + i * 0.13 }; this.ticks.push((_t, dt) => { st.v += (1.1 + i * 0.13 - st.v) * Math.min(1, dt * 0.5); hub.rotation.z += st.v * dt; }); this.react(g, () => { st.v = 16; sfx('whistle'); });
    });
    // Clouds.
    for (let i = 0; i < 9; i++) {
      const c = add(this.scene, new THREE.Group(), -12 + i * 15, 6.4 + (i % 3) * 0.9, -9 - (i % 2) * 3);
      [[0, 0, 0.9], [0.95, -0.12, 0.65], [-0.95, -0.15, 0.6], [0.35, 0.42, 0.62]].forEach(([x, y, r]) => { const b = add(c, ball(r, paint.d), x, y, 0); b.scale.z = 0.7; b.receiveShadow = false; });
      this.react(c, () => { for (let k = 0; k < 4; k++) setTimeout(() => this.burst(c.position.x + (Math.random() - 0.5) * 2, c.position.y - 0.8, c.position.z, 7, 0.35), k * 110); sfx('pop'); });
      const x0 = c.position.x; this.ticks.push((t) => { c.position.x = x0 + Math.sin(t * 0.16 + i) * 1.6; });
    }
    // Code symbols planted along the road like sculptures.
    const marks: [string, number, number, number, THREE.Material][] = [['<', 21.4, -4, 2.2, paint.a], ['/', 22.9, -4, 2.2, paint.e], ['>', 24.4, -4, 2.2, paint.a], ['=', 37, -3.8, 2.4, paint.e], ['>', 38.7, -3.8, 2.4, paint.e], ['#', 49.6, -3.8, 2.2, paint.b], [';', 80.6, -3.6, 2.4, paint.e], ['{', 96.4, -3.8, 2.3, paint.c], ['}', 98.1, -3.8, 2.3, paint.c]];
    for (const [ch, x, z, s, mat] of marks) { const l = letter(ch, s, 0.55, mat, 0.1); add(this.scene, l, x, 0, roadZ(x) + z); l.rotation.y = -0.18; this.hop(l); }
  }

  private buildName() {
    const g = this.stop(0, 3.3), mats = [paint.a, paint.b, paint.d, paint.c, paint.e, paint.a], letters = [...'RAGHAV'].map((c, i) => letter(c, 2.95, 1.05, mats[i], 0.17));
    const total = letters.reduce((s, l) => s + l.userData.width + 0.2, -0.2); let x = -total / 2 + 0.75;
    letters.forEach((l, i) => {
      add(g, l, x + l.userData.width / 2, 0, (i % 2) * 0.24); x += l.userData.width + 0.2;
      l.rotation.y = -0.1; const j = this.hop(l);
      this.ticks.push((t) => {
        const drop = this.calm ? 1 : bounce((t - 0.15 - i * 0.12) / 1.1), wave = this.calm ? 0 : Math.max(0, Math.sin(t * 1.5 - i * 0.55)) ** 6 * 0.28 * clamp01(t - 3);
        l.position.y = (1 - drop) * 11 + wave + j.y; l.scale.y = 1 + wave * 0.18;
      });
    });
  }

  /** A tiny two-seat city EV: short, tall and round. */
  private buildCar() {
    const { car, body } = this; this.scene.add(car); car.add(body);
    add(body, block(1.42, 0.46, 0.94, paint.b, 0.2), 0, 0.17, 0);
    add(body, block(1.16, 0.66, 0.86, paint.b, 0.27), -0.08, 0.5, 0);
    add(body, block(1.2, 0.34, 0.7, tire, 0.14), -0.08, 0.62, 0); // windscreen and rear window
    for (const x of [-0.33, 0.13]) add(body, block(0.4, 0.33, 0.885, tire, 0.1), x, 0.63, 0); // side windows
    add(body, block(0.94, 0.09, 0.74, paint.d, 0.045), -0.08, 1.12, 0);
    for (const z of [-0.485, 0.485]) add(body, block(0.44, 0.07, 0.03, paint.d, 0.014), 0, 0.25, z); // sill stripe
    const plate = canvas(256, 96, (x, w, h) => { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 24); x.fill(); x.fillStyle = '#20124d'; x.font = `800 50px ${FONT}`; x.textAlign = 'center'; x.fillText('RKS', w / 2, 66); });
    add(body, sign(0.42, 0.158, plate.t, true), -0.08, 0.47, 0.476).renderOrder = 1;
    for (const z of [-0.27, 0.27]) {
      const eye = add(body, new THREE.Group(), 0.69, 0.45, z); const rim = eye.add(mesh(new THREE.TorusGeometry(0.115, 0.028, 10, 24).rotateY(Math.PI / 2), paint.d)); rim.rotation.z = 0.08; add(eye, ball(0.1, lamp), 0, 0, 0).scale.x = 0.5;
      add(body, block(0.05, 0.16, 0.1, paint.e, 0.024), -0.71, 0.4, z);
    }
    const aerial = add(body, new THREE.Group(), -0.42, 1.18, 0.2); aerial.add(tube(0.013, 0.42, tire, 0.013, 8)); add(aerial, ball(0.05, paint.e), 0, 0.43, 0);
    for (const x of [-0.45, 0.46]) for (const z of [-0.42, 0.42]) {
      const w = add(car, new THREE.Group(), x, WHEEL, z); this.wheels.push(w);
      w.add(mesh(new THREE.TorusGeometry(0.15, 0.075, 12, 26), tire), mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.1, 5).rotateX(Math.PI / 2), paint.d));
    }
    const fade = canvas(4, 64, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#fff'); q.addColorStop(1, '#000'); x.fillStyle = q; x.fillRect(0, 0, w, h); });
    const cone = new THREE.ConeGeometry(0.6, 3.2, 24, 1, true).rotateZ(Math.PI / 2).translate(1.6, 0, 0);
    for (const z of [-0.27, 0.27]) this.beams.push(add(body, new THREE.Mesh(cone, new THREE.MeshBasicMaterial({ color: '#ffe08a', map: fade.t, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })), 0.74, 0.45, z));
    const j = this.hop(body);
    this.ticks.push((t, dt) => {
      if (this.playing) {
        const c = this.park.car; car.position.set(PARK.x + c.x, c.y, PARK.z + c.z); car.rotation.y = c.a; this.lastCar = pose.car;
        for (const w of this.wheels) w.rotation.z -= (c.v * dt) / WHEEL;
        const up = Math.abs(c.x) < 1.9 && c.z < -4 && c.z > -9 && c.y > 0.02 ? 0.36 * Math.sin(c.a) : c.y > 0.2 ? THREE.MathUtils.clamp(c.vy * 0.04, -0.4, 0.4) : 0;
        body.rotation.z += (up - body.rotation.z) * Math.min(1, dt * 9); body.position.y = Math.sin(t * 9) * 0.008 + (Math.abs(up) > 0.05 && c.y < 2 ? 0.12 : 0); return;
      }
      const x = pose.car, dz = 1.15 * 0.21 * Math.cos(x * 0.21), v = (x - this.lastCar) / Math.max(dt, 1e-3); this.lastCar = x;
      car.position.set(x, 0, roadZ(x)); car.rotation.y = -Math.atan(dz);
      for (const w of this.wheels) w.rotation.z = -x / WHEEL;
      const lean = THREE.MathUtils.clamp(v * 0.006, -0.11, 0.11);
      body.rotation.z += (lean - body.rotation.z) * (1 - Math.exp(-dt * 6));
      aerial.rotation.z += (-lean * 5 + (this.calm ? 0 : Math.sin(t * 5) * 0.05) - aerial.rotation.z) * Math.min(1, dt * 7);
      body.position.y = j.y + (this.calm ? 0 : Math.sin(t * 9) * 0.008 + Math.min(0.012, Math.abs(v) * 0.001) * Math.sin(t * 17));
    });
  }

  /** Stop 1: a charging station. The cable reaches the car and energy runs down it. */
  private buildCharger(i: number) {
    const g = this.stop(i, 3.4);
    for (const x of [-2.7, 2.7]) for (const z of [-0.6, 0.9]) add(g, tube(0.13, 3.5, paint.d), x, 0, z);
    const roof = add(g, block(6.6, 0.42, 2.9, paint.a, 0.2), 0, 3.5, 0.15); add(g, block(6.0, 0.07, 2.3, lamp, 0.03), 0, 3.43, 0.15); roof.receiveShadow = false;
    const bolt = new THREE.Shape([[0.3, 1.7], [-0.55, 0.68], [-0.05, 0.68], [-0.3, -0.1], [0.6, 1.0], [0.1, 1.0]].map(([x, y]) => new THREE.Vector2(x, y)));
    const b = add(g, mesh(new THREE.ExtrudeGeometry(bolt, { depth: 0.3, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 4 }).translate(0, 0, -0.15), paint.e), 0, 4.1, 0.2);
    this.ticks.push((t) => { b.rotation.y = t * 0.9; }); 
    const screen = canvas(256, 256, (x, w) => { x.fillStyle = '#150b3a'; x.fillRect(0, 0, w, w); x.fillStyle = '#35f0b4'; x.font = `800 46px ${FONT}`; x.textAlign = 'center'; x.fillText('OCPP', w / 2, 112); x.fillStyle = '#fff'; x.font = `600 34px ${FONT}`; x.fillText('Accepted', w / 2, 172); });
    for (const x of [-1.25, 1.25]) { add(g, block(1.15, 2.1, 0.75, paint.d, 0.22), x, 0, 0.1); add(g, sign(0.82, 0.82, screen.t), x, 1.42, 0.482); add(g, block(0.8, 0.2, 0.1, paint.b, 0.05), x, 0.55, 0.45); }
    const curve = new THREE.CatmullRomCurve3([[1.25, 0.66, 0.5], [1.6, 0.3, 1.2], [1.1, 0.16, 1.9], [0.45, 0.42, 2.6], [0.2, 0.42, 2.94]].map((p) => new THREE.Vector3(...p)));
    const cable = add(g, mesh(new THREE.TubeGeometry(curve, 60, 0.065, 10), tire)), full = cable.geometry.index!.count;
    const zap = { v: 0.45, x: 0 }; for (const o of g.children) if (o !== roof) this.react(o, () => { zap.v = 2.6; sfx('chime'); this.burst(g.position.x, 4.6, g.position.z, 22); });
    const pulses = Array.from({ length: 6 }, () => add(g, ball(0.12, lamp)));
    this.ticks.push(() => { cable.geometry.setDrawRange(0, Math.floor((full * pose.plug) / 6) * 6); cable.visible = pose.plug > 0.01; pulses.forEach((p, k) => { p.visible = pose.plug > 0.97; p.position.copy(curve.getPoint((zap.x + k / 6) % 1)); }); }); this.ticks.push((_t, dt) => { zap.v += (0.45 - zap.v) * Math.min(1, dt); zap.x += zap.v * dt; });
  }

  /** Stop 2: a barrier that lifts for a known card. */
  private buildGate(i: number) {
    const g = this.stop(i, 2.0), post = add(g, new THREE.Group(), 2.5, 0, 0);
    post.add(block(0.8, 1.5, 0.8, paint.a, 0.2)); const light = add(post, ball(0.2, new THREE.MeshStandardMaterial({ emissiveIntensity: 0.9 })), 0, 1.68, 0);
    const arm = add(post, new THREE.Group(), 0, 1.15, 0.45); arm.rotation.order = 'YXZ';
    for (let k = 0; k < 8; k++) { const s = block(0.2, 0.2, 0.5, k % 2 ? paint.d : paint.b, 0.05); add(arm, s, 0, -0.1, 0.25 + k * 0.46); }
    const reader = add(g, new THREE.Group(), -1.1, 0, -0.5); reader.add(block(1.5, 2.3, 0.5, paint.d, 0.24));
    for (const r of [0.2, 0.36, 0.52]) { const a = mesh(new THREE.TorusGeometry(r, 0.05, 10, 24, Math.PI / 2), paint.a); a.rotation.z = -Math.PI / 4; add(reader, a, -0.25, 1.45, 0.27); }
    const face = canvas(430, 270, (x, w, h) => { const q = x.createLinearGradient(0, 0, w, h); q.addColorStop(0, '#ff4169'); q.addColorStop(1, '#ff8416'); x.fillStyle = q; x.beginPath(); x.roundRect(0, 0, w, h, 34); x.fill(); x.fillStyle = '#fff'; x.font = `800 40px ${FONT}`; x.fillText('RFID', 32, 70); x.font = "700 40px 'JetBrains Mono', monospace"; x.fillText('04A2B9C1', 32, 234); });
    const card = add(g, new THREE.Group(), -0.7, 1.7, 1.0); card.add(block(1.5, 0.95, 0.06, paint.e, 0.03)); add(card, sign(1.5, 0.95, face.t, true), 0, 0.475, 0.034);
    const deny = { k: 0 }; this.react(card, () => { deny.k = 1; sfx('crash'); }); this.react(post, () => { deny.k = 1; sfx('honk'); }); this.react(reader, () => { sfx('chime'); this.burst(g.position.x - 1.1, 2.4, g.position.z, 14); });
    const no = new THREE.Color('#ff2d4d'), yes = new THREE.Color('#1fe39b'), lm = light.material as THREE.MeshStandardMaterial;
    this.ticks.push((t, dt) => { deny.k = Math.max(0, deny.k - dt * 0.55); const k = clamp01(pose.gate) * (1 - clamp01(deny.k * 3)); arm.rotation.x = -k * 1.32; lm.color.lerpColors(no, yes, k); lm.emissive.copy(lm.color); card.position.set(-0.6 + Math.sin(t * 40) * 0.12 * deny.k, 1.35 + Math.sin(t * 2) * 0.09, 1.15 - k * 0.55); card.rotation.set(-0.12, 0.25 + Math.sin(t * 1.3) * 0.22, 0.08); });
  }

  /** Stop 3: a billboard-sized QR code and a ring of rupee coins. */
  private buildPay(i: number) {
    const g = this.stop(i, 4.2);
    const qr = canvas(600, 600, (x, w) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, w); x.fillStyle = '#20124d'; const n = QR.length, u = 20, o = (w - n * u) / 2; QR.forEach((row, j) => [...row].forEach((c, k) => { if (c === '1') x.fillRect(o + k * u, o + j * u, u, u); })); });
    for (const x of [-1.2, 1.2]) add(g, tube(0.17, 1.2, tire), x, 0, 0);
    add(g, block(4.1, 4.1, 0.5, paint.a, 0.4), 0, 0.9, 0); add(g, sign(3.4, 3.4, qr.t), 0, 2.95, 0.262);
    const rupee = canvas(256, 256, (x, w) => { x.fillStyle = '#ffd23f'; x.fillRect(0, 0, w, w); x.strokeStyle = '#e79a00'; x.lineWidth = 14; x.beginPath(); x.arc(w / 2, w / 2, 104, 0, 7); x.stroke(); x.fillStyle = '#a65f00'; x.font = `800 150px ${FONT}`; x.textAlign = 'center'; x.fillText('₹', w / 2, 182); });
    rupee.t.center.set(0.5, 0.5); rupee.t.rotation = Math.PI / 2;
    const faceM = new THREE.MeshStandardMaterial({ map: rupee.t, roughness: 0.3, metalness: 0.15 }), edge = new THREE.MeshStandardMaterial({ color: '#f2ac18', roughness: 0.3, metalness: 0.2 });
    const geo = new THREE.CylinderGeometry(0.42, 0.42, 0.13, 32);
    const coins = Array.from({ length: 9 }, () => { const c = new THREE.Mesh(geo, [edge, faceM, faceM]); c.castShadow = true; g.add(c); return c; });
    const pay = { v: 0.55, x: 0 }; for (const o of g.children) this.react(o, () => { pay.v = 4.5; sfx('chime'); this.burst(g.position.x, 3.4, g.position.z + 0.8, 26); });
    this.ticks.push((_t, dt) => { pay.v += (0.55 - pay.v) * Math.min(1, dt * 0.9); pay.x += pay.v * dt; });
    this.ticks.push((t) => coins.forEach((c, k) => { const a = pay.x + (k / 9) * Math.PI * 2; c.position.set(Math.cos(a) * 3.1, 2.9 + Math.sin(a * 2 + k) * 0.6, Math.sin(a) * 1.7 + 0.5); c.rotation.set(Math.PI / 2, 0, t * 1.4 + k); c.rotation.order = 'YXZ'; c.rotation.y = Math.sin(t + k) * 0.6; }));
  }

  /** Stop 4: a meter tower with three dials, one per billing mode. */
  private buildMeter(i: number) {
    const g = this.stop(i, 3.6);
    add(g, block(4.9, 3.5, 1.4, paint.d, 0.45), 0, 0, 0);
    // Click it to switch between the three billing modes.
    let shown = '', mode = 0; const MODES = [['kWh', (v: number) => v.toFixed(2)], ['min', (v: number) => String(Math.round(v * 7.5))], ['₹', (v: number) => String(Math.round(v * 18))]] as const;
    const read = canvas(640, 220, (x, w, h) => { x.fillStyle = '#150b3a'; x.fillRect(0, 0, w, h); x.fillStyle = '#35f0b4'; x.font = `800 112px ${FONT}`; x.textAlign = 'right'; x.fillText(MODES[mode][1](pose.kwh), 432, 152); x.fillStyle = '#fff'; x.font = `600 50px ${FONT}`; x.textAlign = 'left'; x.fillText(MODES[mode][0], 454, 152); });
    for (const o of g.children) this.react(o, () => { mode = (mode + 1) % 3; shown = ''; sfx('pop'); this.burst(g.position.x, 4.9, g.position.z, 10); });
    add(g, sign(4.0, 1.375, read.t), 0, 2.45, 0.712);
    (['kWh', 'min', '₹'] as const).forEach((name, k) => {
      const d = add(g, new THREE.Group(), -1.45 + k * 1.45, 0.98, 0.7), mat = [paint.a, paint.b, paint.c][k];
      d.add(mesh(new THREE.TorusGeometry(0.5, 0.11, 14, 40), mat)); const needle = add(d, block(0.09, 0.42, 0.06, tire, 0.03), 0, 0, 0.08); d.add(ball(0.1, tire));
      const tag = canvas(160, 64, (x, w) => { x.fillStyle = '#20124d'; x.font = `800 38px ${FONT}`; x.textAlign = 'center'; x.fillText(name, w / 2, 46); }); add(d, sign(0.6, 0.24, tag.t, true), 0, -0.25, 0.02);
      this.ticks.push((t) => { needle.rotation.z = 2 - ((pose.kwh / 6.42) * (3.4 - k * 0.7)) + Math.sin(t * 5 + k) * 0.04; });
    });
    add(g, tube(0.1, 1.2, tire), 0, 3.4, 0); const star = add(g, ball(0.32, paint.e), 0, 4.75, 0); this.ticks.push((t) => { star.scale.setScalar(1 + Math.sin(t * 3) * 0.12); });
    this.ticks.push(() => { const s = `${mode}${pose.kwh.toFixed(2)}`; if (s !== shown) { shown = s; read.redraw(); } });
  }

  /** Stop 5: events ride a belt into a database, under a magnifying glass. */
  private buildLogs(i: number) {
    const g = this.stop(i, 3.8);
    const db = add(g, new THREE.Group(), 2.1, 0, 0); [paint.a, paint.c, paint.a].forEach((m, k) => add(db, tube(1.25, 0.95, m, 1.25, 44), 0, k * 1.08, 0));
    for (let k = 0; k < 3; k++) add(db, ball(0.1, lamp), 0.62, 0.5 + k * 1.08, 1.08);
    add(g, block(4.4, 0.7, 1.0, tire, 0.2), -2.2, 0, 0.3); add(g, block(4.4, 0.12, 0.8, paint.road, 0.05), -2.2, 0.68, 0.3);
    const rush = { v: 0.17, x: 0 };
    const boxes = Array.from({ length: 5 }, (_, k) => add(g, block(0.52, 0.52, 0.52, [paint.b, paint.e, paint.d, paint.c, paint.b][k], 0.1), 0, 0.8, 0.3));
    this.ticks.push(() => boxes.forEach((b, k) => { const u = (rush.x + k / 5) % 1; b.position.x = -4.3 + u * 5.2; b.position.y = 0.8 + Math.max(0, u - 0.82) * 2; b.scale.setScalar(clamp01(u * 12) * clamp01((1 - u) * 9)); }));
    for (const o of g.children) this.react(o, () => { rush.v = 1.3; sfx('pop'); this.burst(g.position.x + 2.1, 3.5, g.position.z, 20); }); this.ticks.push((_t, dt) => { rush.v += (0.17 - rush.v) * Math.min(1, dt * 0.8); rush.x += rush.v * dt; });
    const lens = add(g, new THREE.Group(), 0.2, 3.9, 1.3); lens.add(mesh(new THREE.TorusGeometry(0.85, 0.15, 16, 48), paint.b));
    const glass = new THREE.Mesh(new THREE.CircleGeometry(0.8, 40), new THREE.MeshStandardMaterial({ color: '#fff', transparent: true, opacity: 0.35, roughness: 0.05 })); lens.add(glass);
    const h = add(lens, tube(0.15, 1.3, tire), 0.62, -0.62, 0); h.rotation.z = -Math.PI * 0.75;
    this.ticks.push((t) => { lens.position.set(-0.6 + Math.sin(t * 0.7) * 1.7, 3.0 + Math.sin(t * 1.4) * 0.25, 1.35); lens.rotation.z = Math.sin(t * 0.7) * 0.12; });
  }

  /** Stop 6: skills fall into a wall of blocks. */
  private buildBricks(i: number) {
    const g = this.stop(i, 3.7), W = 2.2, H = 0.98, all: THREE.Object3D[] = [], mats = [paint.a, paint.b, paint.c, paint.e], base = 0.95;
    add(g, block(9.9, base, 1.9, paint.road, 0.25), 0, 0, 0);
    SKILLS.forEach((row, r) => row.forEach((name, c) => {
      const b = add(g, new THREE.Group(), (c - (row.length - 1) / 2) * (W + 0.07), 0, 0), mat = mats[r]; b.add(block(W, H, 1.15, mat, 0.17));
      // Labels carry their own chip, so they stay readable in every theme.
      const tag = canvas(512, 190, (x, w, h) => { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(14, 26, w - 28, h - 52, 60); x.fill(); x.fillStyle = '#20124d'; let s = 62; do x.font = `800 ${s}px ${FONT}`; while (x.measureText(name).width > w - 96 && --s); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name, w / 2, h / 2 + 3); });
      add(b, sign(1.96, 0.727, tag.t, true), 0, H / 2, 0.582); b.userData = { y: base + r * (H + 0.02), k: all.length, row: r, tilt: ((all.length * 37) % 10) / 10 - 0.5 }; all.push(b); this.hop(b);
    }));
    this.bricks = all;
    this.ticks.push(() => all.forEach((b) => { const { y, k, tilt, hop } = b.userData, u = clamp01(pose.bricks * 2.3 - (k / COUNT) * 1.3); b.visible = u > 0; b.position.y = y + (1 - bounce(u)) * 9 + hop.y; b.rotation.z = tilt * (1 - u) * 1.6; }));
  }

  private bricks: THREE.Object3D[] = [];
  /** Makes one row of skill blocks hop, one after another. */
  hopRow(r: number) { this.bricks.filter((b) => b.userData.row === r).forEach((b, i) => setTimeout(() => { const j = b.userData.hop; if (j.y <= 0) j.vel = 5.2; this.wake(); }, i * 70)); sfx('pop'); }

  /** Stop 7: a giant @ and a burst of confetti. */
  private buildFinish(i: number) {
    const g = this.stop(i, 3.6), at = letter('@', 4.6, 0.9, paint.a, 0.11); add(g, at, 0.4, 0.45, 0); const j = this.hop(at);
    add(g, tube(2.5, 0.45, paint.d, 2.3, 48), 0.4, 0, 0);
    this.ticks.push((t) => { at.position.y = 0.45 + j.y; at.rotation.y = Math.sin(t * 0.8) * 0.35; });
    const mail = (mat: THREE.Material) => { const m = new THREE.Group(); m.add(block(1.1, 0.74, 0.1, mat, 0.05)); const flap = new THREE.Shape([[-0.5, 0.7], [0.5, 0.7], [0, 0.26]].map(([x, y]) => new THREE.Vector2(x, y))); add(m, new THREE.Mesh(new THREE.ShapeGeometry(flap), paint.b), 0, 0, 0.056); return m; };
    [paint.d, paint.d, paint.d].forEach((m, k) => { const e = add(g, mail(m)); this.ticks.push((t) => { const a = t * 0.7 + (k * Math.PI * 2) / 3; e.position.set(0.4 + Math.cos(a) * 3.4, 2.3 + Math.sin(a * 2) * 0.5, Math.sin(a) * 1.9 + 0.6); e.rotation.set(0.1, Math.sin(a) * 0.4, Math.sin(t * 2 + k) * 0.16); }); });
    const N = this.light ? 90 : 200, bits = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.05, 0.24), new THREE.MeshStandardMaterial({ roughness: 0.5 }), N); bits.frustumCulled = false; g.add(bits);
    const pal = ['#ff4169', '#3557ff', '#0fbf8c', '#ffd23f', '#ff8416', '#ffffff'].map((c) => new THREE.Color(c)), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3();
    for (let k = 0; k < N; k++) bits.setColorAt(k, pal[k % pal.length]);
    const h = (k: number, s: number) => { const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
    this.ticks.push((t) => {
      bits.visible = pose.party > 0.02; if (!bits.visible) return;
      for (let k = 0; k < N; k++) { const u = (h(k, 1) + t * (0.12 + h(k, 2) * 0.09)) % 1; e.set(t * 3 * h(k, 3) + k, t * 2.4 * h(k, 4), k); one.setScalar(pose.party); bits.setMatrixAt(k, m.compose(new THREE.Vector3((h(k, 5) - 0.5) * 13 + Math.sin(t + k) * 0.3, 8 * (1 - u), (h(k, 6) - 0.5) * 6 + 1), q.setFromEuler(e), one)); }
      bits.instanceMatrix.needsUpdate = true;
    });
  }

  // ---------------------------------------------------------------- running
  setTheme(t: Theme, instant = false) {
    for (const k of TOKENS) { this.colors[k].from.copy(paint[k].color); this.colors[k].to.set(t[k]); }
    this.nightTo = t.night ? 1 : 0; this.blend = instant || this.calm ? 1 : 0;
    if (this.blend === 1) this.night = this.nightTo;
    this.applyTheme(); this.wake();
  }
  private applyTheme() {
    const k = this.blend * this.blend * (3 - 2 * this.blend);
    for (const n of TOKENS) paint[n].color.lerpColors(this.colors[n].from, this.colors[n].to, k);
    const bg = paint.bg.color; (this.scene.background as THREE.Color).copy(bg);
    this.sky.color.copy(bg).lerp(new THREE.Color('#fff'), 0.7); this.sky.groundColor.copy(bg);
    this.shade.color.copy(paint.road.color).multiplyScalar(0.55);
  }

  start(ready: () => void) {
    new ResizeObserver(() => { this.resize(); if (this.calm) this.wake(); }).observe(this.el);
    document.addEventListener('visibilitychange', () => this.wake());
    this.frame(0); this.warmUp(); this.frame(0); ready();
  }
  setCovered(c: boolean) { this.visible = !c; this.wake(); }
  setPointer(x: number, y: number) { this.pointer.set(x, y); }
  private get on() { return (this.visible || this.playing) && !document.hidden; }
  /** Asks for a frame. Matters only when nothing is animating by itself (reduced motion). */
  wake() { this.asked = true; }
  private asked = true;
  /** Called once per screen refresh, after GSAP has moved everything, so both always agree. */
  tick(ms: number) {
    if (!this.on) return;
    const busy = !this.calm || this.playing || this.asked || this.swoop < 1 || this.bits.some((b) => b.life > 0) || this.trees.some((r) => r.wob.some((v) => v > 0)) || this.jumpers.some((j) => j.y > 0 || j.vel > 0);
    if (!busy) return;
    this.asked = false; const dt = Math.min(0.05, ms / 1000);
    // Evening out tiny timing differences between frames removes most visible judder.
    this.step += (dt - this.step) * (Math.abs(dt - this.step) > 0.012 ? 1 : 0.2);
    this.adapt(ms / 1000); this.frame(this.step);
  }
  private step = 1 / 60;

  /** Draws everything once, off to the side, so nothing has to load in the middle of the drive. */
  private warmUp() {
    const hidden: THREE.Object3D[] = [], culled: THREE.Object3D[] = [];
    this.scene.traverse((o) => { if (!o.visible) { o.visible = true; hidden.push(o); } if (o.frustumCulled) { o.frustumCulled = false; culled.push(o); } });
    const target = new THREE.WebGLRenderTarget(8, 8); this.renderer.setRenderTarget(target); this.renderer.render(this.scene, this.camera); this.renderer.setRenderTarget(null); target.dispose();
    hidden.forEach((o) => { o.visible = false; }); culled.forEach((o) => { o.frustumCulled = true; });
  }

  /** If a device cannot hold about 40 fps for a second or so, draw fewer pixels instead of stuttering. */
  private adapt(dt: number) {
    this.slow = Math.max(0, this.slow + (dt > 1 / 48 ? 1 : -0.5));
    if (this.slow > 45 && this.quality > 0.5) { this.quality -= 0.25; this.slow = 0; this.resize(); }
  }

  private under(x: number, y: number) {
    const r = this.el.getBoundingClientRect(); if (y > r.bottom) return null;
    this.ray.setFromCamera(new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2), this.camera);
    const near = this.pick.filter((o) => { if (o instanceof THREE.InstancedMesh) return true; const p = o.getWorldPosition(this.tmp); return Math.abs(p.x - this.view.cx) < 26; });
    const hit = this.ray.intersectObjects(near, true).find((h) => { for (let o: THREE.Object3D | null = h.object; o; o = o.parent) if (!o.visible) return false; return true; }); if (!hit) return null;
    let o: THREE.Object3D | null = hit.object; while (o && !o.userData.hop && !o.userData.act && o.userData.tree === undefined) o = o.parent;
    return o ? { o, id: hit.instanceId ?? 0, p: hit.point } : null;
  }
  private tmp = new THREE.Vector3();
  over(x: number, y: number) { return !this.playing && !!this.under(x, y); }
  /** Makes whatever is under the pointer react. Returns true if something was hit. */
  poke(x: number, y: number) {
    const h = this.playing ? null : this.under(x, y); if (!h) return false;
    if (h.o.userData.act) h.o.userData.act();
    else if (h.o.userData.hop) { h.o.userData.hop.vel = 7.5; sfx(h.o === this.body ? 'honk' : 'boing'); this.burst(h.p.x, h.p.y, h.p.z, 8, 0.6); }
    else { const tr = this.trees[h.o.userData.tree]; tr.wob[h.id] = 1; sfx('pop'); this.burst(h.p.x, h.p.y, h.p.z, 12, 0.5); }
    this.wake(); return true;
  }

  /** Swaps between the scroll tour and the drive-it-yourself park. */
  setPlaying(on: boolean) { this.playing = on; this.swoop = this.calm ? 1 : 0; if (on) this.park.enter(); this.body.rotation.z = 0; this.pointer.set(0, 0); this.resize(); this.wake(); }
  hopCar() { const j = this.body.userData.hop; if (j.y <= 0) j.vel = 5; this.wake(); }

  private resize() {
    const w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, this.light ? 1.5 : 1.75) * this.quality); this.renderer.setSize(w, h, false); this.camera.aspect = w / h;
  }

  frame(dt: number) {
    this.time += dt; const t = this.calm && !this.playing ? 6 : this.time;
    if (this.blend < 1) { this.blend = Math.min(1, this.blend + dt * 1.8); this.applyTheme(); }
    this.night += (this.nightTo - this.night) * Math.min(1, dt * 4);
    const n = this.night; this.sun.intensity = 2.5 - n * 1.75; this.sun.color.set('#fff4e0').lerp(new THREE.Color('#9db0ff'), n); this.sky.intensity = 1.25 - n * 0.55;
    lamp.emissiveIntensity = 0.25 + n * 1.5; this.shade.opacity = 0.24 + n * 0.2; for (const b of this.beams) { const m = b.material as THREE.MeshBasicMaterial; m.opacity = n * 0.4; b.visible = n > 0.02; }
    for (const j of this.jumpers) { if (j.vel || j.y) { j.vel -= 22 * dt; j.y += j.vel * dt; if (j.y <= 0) { j.y = 0; j.vel = j.vel < -2.5 ? -j.vel * 0.42 : 0; } } }
    for (const f of this.ticks) f(t, dt);
    // Symbols and other plain hoppers simply add the hop to where they stand.
    for (const j of this.jumpers) if (j.o.parent === this.scene) j.o.position.y = j.y;

    this.eased.lerp(this.pointer, 1 - Math.exp(-dt * 5));
    const { camera } = this, w = this.el.clientWidth, h = this.el.clientHeight, stacked = innerWidth <= 860;
    const v = this.view, park = this.park.car, want = this.playing
      ? { cx: PARK.x + park.x * 0.86, cy: 0.8 + park.y * 0.45, cz: PARK.z + park.z * 0.86, az: 0.36, el: 0.54, d: 32 * Math.max(1, 0.95 / (w / h)), ox: 0, oy: 0 }
      : { cx: pose.car + pose.lead, cy: pose.height, cz: roadZ(pose.car) + pose.depth, az: pose.azimuth + this.eased.x * 0.07, el: pose.elevation - this.eased.y * 0.045,
          d: pose.distance * (stacked ? Math.max(0.98, (1.12 + (1 - pose.aside) * 0.5) / (w / h)) : Math.max(1, 1.6 / (w / h))), ox: stacked ? 0 : -0.2 * pose.aside, oy: stacked ? 0 : 0.13 * (1 - pose.aside) };
    // Follow closely, except while swooping between the tour and the park.
    this.swoop = Math.min(1, this.swoop + dt / 1.4); const k = this.swoop < 1 ? this.swoop ** 2.2 : 1 - Math.exp(-dt * (this.playing ? 6 : this.calm || dt === 0 ? 1e6 : 9));
    for (const key of Object.keys(v) as (keyof typeof v)[]) v[key] += (want[key] - v[key]) * k;
    const { cx, cy, cz, az, el, d } = v;
    camera.position.set(cx + Math.sin(az) * Math.cos(el) * d, cy + Math.sin(el) * d, cz + Math.cos(az) * Math.cos(el) * d); camera.lookAt(cx, cy, cz);
    camera.setViewOffset(w, h, w * v.ox, h * v.oy, w, h);
// Move the shadow camera in whole shadow pixels, or every edge would shimmer while driving.
    const px = 46 / this.sun.shadow.mapSize.x, { rx, up } = LIGHT, p = this.tmp.set(cx, 0, cz), a = Math.round(p.dot(rx) / px) * px - p.dot(rx), b = Math.round(p.dot(up) / px) * px - p.dot(up);
    p.addScaledVector(rx, a).addScaledVector(up, b); this.sun.target.position.copy(p); this.sun.position.copy(p).add(LIGHT.from);
    this.renderer.render(this.scene, camera); this.frames++;
  }
  describe() { const { triangles, calls } = this.renderer.info.render; return { triangles, calls, quality: this.quality, frames: this.frames }; }
}
export { THEMES };
