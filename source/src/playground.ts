import * as THREE from 'three';
import { add, ball, block, lamp, mesh, paint, sign, tire, tube } from './kit';
import { chai, duck, ferris, label, rocket } from './places';
import { play as sfx } from './sound';

export const PARK = { x: 178, z: 0, r: 25 };
type Kind = 'pin' | 'ball' | 'crate' | 'duck' | 'football';
interface Body { o: THREE.Object3D; k: Kind; x: number; y: number; z: number; vx: number; vy: number; vz: number; r: number; h: number; m: number; fall: number; dir: number; spin: number; home: [number, number, number] }
export interface Api { burst(x: number, y: number, z: number, n: number, power?: number): void; say(text: string): void; cells(got: number, all: number): void }

/** A small arcade physics park: everything is a circle seen from above, plus gravity. */
export class Playground {
  readonly root = new THREE.Group();
  car = { x: 0, y: 0, z: 6, a: Math.PI / 2, v: 0, vy: 0 };
  input = { x: 0, y: 0 };
  private bodies: Body[] = [];
  private solids: { x: number; z: number; r: number }[] = [];
  private pads: { x: number; z: number; o: THREE.Object3D; s: number }[] = [];
  private cellsList: { o: THREE.Object3D; x: number; y: number; z: number; got: boolean }[] = [];
  private ship = rocket(); private wheel = ferris(); private stall = chai();
  private duckBody!: Body;
  private timers: { t: number; f: () => void }[] = [];
  private armed = { chai: true, rocket: true, strike: true, debt: true, goal: true };
  private air = 0;

  constructor(private api: Api) {
    const g = this.root; g.position.set(PARK.x, 0, PARK.z);
    const flat = (geo: THREE.BufferGeometry, mat: THREE.Material, y: number, x = 0, z = 0) => { const m = add(g, new THREE.Mesh(geo.rotateX(-Math.PI / 2), mat), x, y, z); m.receiveShadow = true; return m; };
    flat(new THREE.RingGeometry(PARK.r - 1.1, PARK.r - 0.7, 96), paint.d, 0.02); flat(new THREE.CircleGeometry(4.2, 48), paint.a, 0.02, 0, 6); flat(new THREE.RingGeometry(3.4, 3.7, 48), paint.d, 0.03, 0, 6);
    for (let i = 0; i < 44; i++) { const a = (i / 44) * Math.PI * 2; add(g, block(0.42, 0.7, 0.42, i % 2 ? paint.b : paint.d, 0.12), Math.cos(a) * PARK.r, 0, Math.sin(a) * PARK.r); }

    // Pebbles and daisies, so you can feel the speed.
    const dots = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.13, 0.15, 0.05, 10), paint.d, 170), sprigs = new THREE.InstancedMesh(new THREE.ConeGeometry(0.13, 0.34, 6).translate(0, 0.17, 0), paint.c, 170), mm = new THREE.Matrix4();
    for (let i = 0; i < 170; i++) { const a = i * 2.39996, q = Math.sqrt((i + 0.5) / 170) * (PARK.r - 1.8); const put = (m: THREE.InstancedMesh, x: number, z: number, y: number) => m.setMatrixAt(i, mm.makeTranslation(x, Math.hypot(x, z - 6) < 4.4 || (Math.abs(x + 13) < 2.5 && z < -1) || (Math.abs(x) < 2 && z < -3 && z > -9.5) ? -3 : y, z)); put(dots, Math.cos(a) * q, Math.sin(a) * q, 0.03); put(sprigs, Math.cos(a + 0.4) * q + 0.3, Math.sin(a + 0.4) * q, 0); }
    for (const m of [dots, sprigs]) { m.receiveShadow = true; m.frustumCulled = false; g.add(m); }

    // Bug bowling
    flat(new THREE.PlaneGeometry(4.4, 15), paint.road, 0.02, -13, -9); this.board('Bug bowling', -13, -17.6, paint.b);
    const names = ['404', '500', 'null', 'NaN', '502', 'n+1', 'race', 'leak', 'typo', '403'];
    let n = 0; for (let r = 0; r < 4; r++) for (let c = 0; c <= r; c++) {
      const p = new THREE.Group(), prof = [[0, 0], [0.24, 0], [0.36, 0.5], [0.31, 0.88], [0.15, 1.25], [0.21, 1.52], [0.12, 1.74], [0, 1.78]].map(([x, y]) => new THREE.Vector2(x, y));
      p.add(mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(24), 22), paint.d)); add(p, mesh(new THREE.CylinderGeometry(0.185, 0.17, 0.09, 22), paint.b), 0, 1.2, 0); add(p, sign(0.6, 0.27, label(names[n++], 256, 112, '#ff4169', '#ffffff'), true), 0, 0.6, 0.38);
      this.body(p, 'pin', -13 + (c - r / 2) * 1.0, -12.4 - r * 0.95, 0.36, 1.7, 0.25);
    }
    const bowl = new THREE.Group(); bowl.add(ball(0.85, paint.a)); for (const [x, y] of [[-0.18, 0.72], [0.18, 0.72], [0, 0.5]]) add(bowl, ball(0.1, tire), x, y, Math.sqrt(0.7 - x * x - y * y)); this.body(bowl, 'ball', -13, -3.5, 0.85, 0, 1.6);

    // Football
    const goal = add(g, new THREE.Group(), 14, 0, -13); for (const x of [-2.4, 2.4]) { add(goal, tube(0.13, 2.4, paint.d), x, 0, 0); this.solids.push({ x: 14 + x, z: -13, r: 0.2 }); } add(goal, block(5.05, 0.26, 0.26, paint.d, 0.12), 0, 2.3, 0);
    for (let i = 0; i <= 8; i++) add(goal, tube(0.025, 2.35, paint.d, 0.025, 6), -2.4 + i * 0.6, 0, -1.1); for (let i = 1; i < 6; i++) add(goal, block(4.8, 0.04, 0.04, paint.d, 0.02), 0, i * 0.42, -1.1);
    const foot = new THREE.Group(); foot.add(ball(0.72, paint.d)); const ico = new THREE.IcosahedronGeometry(0.66).getAttribute('position'), seen = new Set<string>();
    for (let i = 0; i < ico.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(ico, i), k = v.toArray().map((q) => q.toFixed(1)).join(); if (seen.has(k)) continue; seen.add(k); add(foot, ball(0.2, tire), v.x, v.y, v.z); }
    this.body(foot, 'football', 13, -5, 0.72, 0, 0.35);

    // Ramp, then crates of old code to fly over
    const wedge = new THREE.Shape([[0, 0], [5, 0], [5, 1.9]].map(([x, y]) => new THREE.Vector2(x, y)));
    const ramp = add(g, mesh(new THREE.ExtrudeGeometry(wedge, { depth: 3.4, bevelEnabled: false }).translate(0, 0, -1.7).rotateY(Math.PI / 2), paint.e), 0, 0, -4); ramp.castShadow = true;
    for (let i = 0; i < 3; i++) { const s = add(g, block(1.3 - i * 0.2, 0.04, 0.26, paint.d, 0.02), 0, 0.42 + i * 0.52, -5.05 - i * 1.35); s.rotation.x = 0.363; }
    ['legacy', 'TODO', 'fixme', 'hack', 'v1', 'temp', 'copy 2', 'old'].forEach((t, i) => { const c = new THREE.Group(), row = i < 5 ? 0 : 1; c.add(block(1.16, 1.1, 1.16, [paint.a, paint.c, paint.b, paint.e][i % 4], 0.12)); add(c, sign(0.95, 0.36, label(t), true), 0, 0.55, 0.585); this.body(c, 'crate', (row ? i - 6 : i - 2) * 1.24, -12.2, 0.6, 1.1, 0.45, row * 1.12); });

    // Trampolines
    for (const [x, z] of [[9.5, 11], [-7.5, 13]]) { const p = add(g, new THREE.Group(), x, 0, z); add(p, mesh(new THREE.TorusGeometry(1.7, 0.2, 12, 40).rotateX(Math.PI / 2), paint.b), 0, 0.22, 0); const s = add(p, mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.08, 40), paint.c), 0, 0.2, 0); this.pads.push({ x, z, o: s, s: 0 }); }

    // Rubber duck
    const d = duck(1.65); this.duckBody = this.body(d, 'duck', -14.5, 8, 1.75, 2.8, 2.6); this.duckBody.dir = -0.5; this.board('Duck debugging', -19.6, 1.6, paint.a, 0.5);

    // Chai, wheel, rocket
    add(g, this.stall.g, 18, 0, 6); this.stall.g.rotation.y = -0.45; for (const x of [-1, 0, 1]) this.solids.push({ x: 18 + x, z: 6 + x * 0.45, r: 1.0 });
    add(g, this.wheel.g, -20.5, 0, -7.5); this.wheel.g.rotation.y = 0.5; this.solids.push({ x: -20.5, z: -7.5, r: 2.2 });
    add(g, this.ship.g, 3.5, 0, -20.5); this.solids.push({ x: 3.5, z: -20.5, r: 1.7 }); flat(new THREE.CircleGeometry(1.7, 40), paint.b, 0.025, 8.6, -18.4); add(g, new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.75).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: label('DEPLOY'), transparent: true })), 8.6, 0.04, -18.4);

    // Energy cells
    const bolt = new THREE.ExtrudeGeometry(new THREE.Shape([[0.18, 1.0], [-0.33, 0.38], [-0.03, 0.38], [-0.18, -0.1], [0.36, 0.58], [0.06, 0.58]].map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.16, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }).translate(0, -0.45, -0.08);
    for (const [x, y, z] of [[0, 3.6, -11.6], [9.5, 4.2, 11], [-14.5, 0.8, 0.5], [20, 0.8, -4], [-13, 0.8, -15.8], [14, 0.8, -15], [2, 0.8, 20], [-13, 0.8, 16]]) this.cellsList.push({ o: add(g, mesh(bolt, lamp), x, y, z), x, y, z, got: false });
  }

  private board(text: string, x: number, z: number, mat: THREE.Material, ry = 0) { const b = add(this.root, new THREE.Group(), x, 0, z); b.rotation.y = ry; for (const s of [-1.6, 1.6]) add(b, tube(0.1, 1.9, tire), s, 0, 0); add(b, block(5.2, 1.25, 0.3, mat, 0.3), 0, 1.6, 0); add(b, sign(4.7, 0.92, label(text, 820, 160), true), 0, 2.22, 0.162); this.solids.push({ x: x - 1.6, z, r: 0.3 }, { x: x + 1.6, z, r: 0.3 }); }
  private body(o: THREE.Object3D, k: Kind, x: number, z: number, r: number, h: number, m: number, y = 0): Body {
    const round = k === 'ball' || k === 'football', b: Body = { o, k, x, y: round ? r : y, z, vx: 0, vy: 0, vz: 0, r, h: round ? r * 2 : h, m, fall: 0, dir: 0, spin: 0, home: [x, round ? r : y, z] };
    add(this.root, o, x, b.y, z); this.bodies.push(b); return b;
  }
  private reset(k: Kind) { for (const b of this.bodies) if (b.k === k) { [b.x, , b.z] = b.home; b.y = b.home[1] + 7; b.vx = b.vz = b.vy = b.fall = b.spin = 0; b.o.rotation.set(0, 0, 0); } }
  private later(t: number, f: () => void) { this.timers.push({ t, f }); }
  private at(x: number, y: number, z: number, n: number, p = 1) { this.api.burst(PARK.x + x, y, PARK.z + z, n, p); }
  enter() { Object.assign(this.car, { x: 0, y: 9, z: 6, a: Math.PI / 2, v: 0, vy: 0 }); this.input.x = this.input.y = 0; this.api.cells(this.cellsList.filter((c) => c.got).length, this.cellsList.length); }
  jump() { if (this.car.y <= this.ground(this.car.x, this.car.z) + 0.05) { this.car.vy = 7.6; sfx('boing'); } }

  /** Height of the ground: flat, except on the ramp. */
  private ground(x: number, z: number) { return Math.abs(x) < 1.9 && z < -4 && z > -9 ? ((-4 - z) / 5) * 1.9 : 0; }

  tick(t: number, dt: number, driving: boolean, azimuth: number) {
    this.ship.tick(t, dt); this.wheel.tick(t, dt); this.stall.tick(t);
    for (const c of this.cellsList) { c.o.visible = !c.got; c.o.rotation.y = t * 2 + c.x; c.o.position.y = c.y + Math.sin(t * 3 + c.x) * 0.12; }
    for (const p of this.pads) { p.s += -p.s * Math.min(1, dt * 6); p.o.position.y = 0.2 - p.s * 0.25; }
    this.timers = this.timers.filter((q) => { q.t -= dt; if (q.t <= 0) q.f(); return q.t > 0; });
    // Two half steps keep fast hits from tunnelling through things.
    if (driving) for (let i = 0; i < 2; i++) { this.drive(dt / 2, azimuth); this.move(dt / 2); }
  }

  private drive(dt: number, az: number) {
    const c = this.car, { x: ix, y: iy } = this.input, power = Math.min(1, Math.hypot(ix, iy)), g0 = this.ground(c.x, c.z), grounded = c.y <= g0 + 0.02;
    if (power > 0.1) { // Push where you want to go, as seen on screen.
      const wx = ix * Math.cos(az) - iy * Math.sin(az), wz = -ix * Math.sin(az) - iy * Math.cos(az), want = Math.atan2(-wz, wx);
      const d = Math.atan2(Math.sin(want - c.a), Math.cos(want - c.a)); c.a += THREE.MathUtils.clamp(d, -4.4 * dt, 4.4 * dt) * (grounded ? 1 : 0.35);
      if (grounded) c.v += (13.5 * power * Math.max(0.15, Math.cos(d)) - c.v) * Math.min(1, dt * 2.2);
    } else if (grounded) c.v *= Math.exp(-dt * 2.4);
    let nx = c.x + Math.cos(c.a) * c.v * dt, nz = c.z - Math.sin(c.a) * c.v * dt; const g1 = this.ground(nx, nz);
    if (g1 - c.y > 0.45) { nx = c.x; nz = c.z; if (c.v > 4) sfx('crash'); c.v *= -0.35; } // the tall side of the ramp
    const slope = (this.ground(nx, nz) - g0) / Math.max(dt, 1e-4); c.x = nx; c.z = nz;
    if (grounded && c.vy <= 0) { if (g0 > 0.4 && this.ground(nx, nz) < g0 - 0.3) { c.vy = Math.max(2.5, c.v * 0.5); c.y = g0 + 0.05; } else { c.y = this.ground(nx, nz); c.vy = 0; void slope; } }
    else { c.vy -= 19 * dt; c.y += c.vy * dt; this.air += dt; const g = this.ground(c.x, c.z); if (c.y <= g) { c.y = g; if (this.air > 0.9 && c.v > 6) this.api.say('Nice jump!'); if (c.vy < -7) { this.at(c.x, 0.2, c.z, 10, 0.6); sfx('pop'); } c.vy = 0; this.air = 0; } }
    const far = Math.hypot(c.x, c.z); if (far > PARK.r - 1.3) { c.x *= (PARK.r - 1.3) / far; c.z *= (PARK.r - 1.3) / far; if (c.v > 7) { sfx('boing'); c.v *= -0.4; } else c.v *= 0.9; }
    for (const s of this.solids) { const dx = c.x - s.x, dz = c.z - s.z, d = Math.hypot(dx, dz), min = s.r + 0.72; if (d < min && c.y < 2) { c.x = s.x + (dx / d) * min; c.z = s.z + (dz / d) * min; if (Math.abs(c.v) > 5) sfx('crash'); c.v *= 0.55; } }

    for (const p of this.pads) if (Math.hypot(c.x - p.x, c.z - p.z) < 1.7 && c.y < 0.25 && c.vy <= 0) { c.vy = 13.5; c.y = 0.3; p.s = 1; sfx('boing'); this.at(p.x, 0.5, p.z, 14); }
    for (const e of this.cellsList) if (!e.got && Math.hypot(c.x - e.x, c.z - e.z) < 1.6 && Math.abs(c.y + 0.6 - e.y) < 1.7) { e.got = true; sfx('chime'); this.at(e.x, e.y, e.z, 20); const got = this.cellsList.filter((q) => q.got).length; this.api.cells(got, this.cellsList.length); if (got === this.cellsList.length) { this.api.say('Fully charged! You found every energy cell.'); this.at(c.x, 3, c.z, 120, 2); this.later(8, () => { this.cellsList.forEach((q) => { q.got = false; }); this.api.cells(0, this.cellsList.length); }); } }

    const near = (x: number, z: number, r: number) => Math.hypot(c.x - x, c.z - z) < r;
    if (near(18, 6, 4)) { if (this.armed.chai) { this.armed.chai = false; this.api.say('Chai break. Ready to code again.'); sfx('chime'); this.at(18, 2.4, 6, 16); } } else if (!near(18, 6, 6)) this.armed.chai = true;
    if (near(8.6, -18.4, 1.7) && c.y < 0.5) { if (this.armed.rocket && !this.ship.flying) { this.armed.rocket = false; this.api.say('Deploying in 3, 2, 1'); this.later(1.6, () => { this.ship.launch(); sfx('launch'); this.at(3.5, 0.6, -20.5, 60, 1.6); }); this.later(3.6, () => this.api.say('Deployed on a Friday. Brave.')); } } else if (!this.ship.flying && !near(8.6, -18.4, 2.4)) this.armed.rocket = true;
  }

  private move(dt: number) {
    const c = this.car, B = this.bodies, cx = Math.cos(c.a) * c.v, cz = -Math.sin(c.a) * c.v;
    for (const b of B) {
      const dx = b.x - c.x, dz = b.z - c.z, d = Math.hypot(dx, dz) || 1e-3, min = b.r + 0.74, bottom = b.k === 'ball' || b.k === 'football' ? b.y - b.r : b.y;
      if (d < min && c.y < bottom + (b.fall > 0.5 ? 0.4 : b.h) && c.y + 1.2 > bottom) {
        const nx = dx / d, nz = dz / d, hit = (cx - b.vx) * nx + (cz - b.vz) * nz; b.x = c.x + nx * min; b.z = c.z + nz * min;
        if (hit > 0) {
          const k = 1.35 / (1 + b.m * 0.35); b.vx += nx * hit * k; b.vz += nz * hit * k; b.vy += Math.min(6, hit * (b.k === 'crate' || b.k === 'pin' ? 0.42 : b.k === 'football' ? 0.35 : 0.05)); b.spin += (Math.random() - 0.5) * hit * 0.9; c.v *= 1 - Math.min(0.5, b.m * 0.16);
          if (hit > 3) { sfx(b.k === 'duck' ? 'quack' : b.k === 'football' ? 'pop' : 'crash'); this.at(b.x, 1, b.z, b.k === 'duck' ? 14 : 5, 0.7); if (b.k === 'duck') this.api.say('Quack. Try explaining the bug out loud.'); if (b.k === 'crate' && this.armed.debt) { this.armed.debt = false; this.api.say('Tech debt cleared.'); this.later(9, () => { this.reset('crate'); this.armed.debt = true; }); } }
        }
      }
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], b = B[j], dx = b.x - a.x, dz = b.z - a.z, min = a.r + b.r; if (Math.abs(dx) > min || Math.abs(dz) > min || Math.abs(a.y - b.y) > 0.95) continue; const d = Math.hypot(dx, dz) || 1e-3; if (d >= min) continue;
      const nx = dx / d, nz = dz / d, push = (min - d) / 2, hit = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz, mt = a.m + b.m; if (push < 0.03 && hit <= 0.1) continue; a.x -= nx * push; a.z -= nz * push; b.x += nx * push; b.z += nz * push;
      if (hit > 0) { const p = hit * 1.5; a.vx -= (p * b.m * nx) / mt; a.vz -= (p * b.m * nz) / mt; b.vx += (p * a.m * nx) / mt; b.vz += (p * a.m * nz) / mt; if (hit > 3) sfx('crash'); }
    }
    for (const b of B) {
      const round = b.k === 'ball' || b.k === 'football'; let floor = round ? b.r : 0;
      if (b.k === 'crate') for (const o of B) if (o !== b && o.k === 'crate' && o.y < b.y - 0.5 && Math.hypot(o.x - b.x, o.z - b.z) < 0.85) floor = Math.max(floor, o.y + 1.12);
      b.vy -= 19 * dt; b.y += b.vy * dt; if (b.y <= floor) { b.y = floor; b.vy = b.vy < -2 ? -b.vy * (round ? 0.55 : 0.25) : 0; }
      const sp = Math.hypot(b.vx, b.vz), drag = Math.exp(-dt * (b.y > floor + 0.05 ? 0.2 : round ? 0.55 : 3.2)); b.x += b.vx * dt; b.z += b.vz * dt; b.vx *= drag; b.vz *= drag; b.spin *= Math.exp(-dt * 2.5);
      const far = Math.hypot(b.x, b.z), lim = PARK.r - 0.6 - b.r; if (far > lim) { const nx = b.x / far, nz = b.z / far, o = b.vx * nx + b.vz * nz; b.x = nx * lim; b.z = nz * lim; if (o > 0) { b.vx -= 1.7 * o * nx; b.vz -= 1.7 * o * nz; } }
      for (const s of this.solids) { const dx = b.x - s.x, dz = b.z - s.z, d = Math.hypot(dx, dz) || 1e-3, m = s.r + b.r; if (d < m) { const nx = dx / d, nz = dz / d, o = b.vx * nx + b.vz * nz; b.x = s.x + nx * m; b.z = s.z + nz * m; if (o < 0) { b.vx -= 1.6 * o * nx; b.vz -= 1.6 * o * nz; } } }
      b.o.position.set(b.x, b.y, b.z);
      if (round) { if (sp > 0.05) b.o.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(b.vz / sp, 0, -b.vx / sp), (sp * dt) / b.r)); }
      else if (b.k === 'pin') { if (sp > 1.2 && !b.fall) { b.fall = 0.01; b.dir = Math.atan2(b.vx, b.vz); } if (b.fall) { b.fall = Math.min(1, b.fall + dt * 4); b.o.rotation.set(0, 0, 0); b.o.rotateOnWorldAxis(new THREE.Vector3(Math.cos(b.dir), 0, -Math.sin(b.dir)), b.fall * 1.45); b.o.position.y = b.y + b.fall * 0.3; } }
      else if (b.k === 'duck') { b.dir += b.spin * dt * 0.4; b.o.rotation.set(Math.sin(performance.now() / 90) * Math.min(0.14, sp * 0.03), b.dir, 0); }
      else b.o.rotation.y += b.spin * dt;
    }
    const pins = B.filter((b) => b.k === 'pin'), foot = B.find((b) => b.k === 'football')!;
    if (this.armed.strike && pins.every((p) => p.fall > 0.6)) { this.armed.strike = false; this.api.say('Strike! 10 bugs fixed.'); sfx('chime'); this.at(-13, 2, -13, 90, 1.6); this.later(5, () => { this.reset('pin'); this.reset('ball'); this.armed.strike = true; }); }
    if (this.armed.goal && Math.abs(foot.x - 14) < 2.2 && foot.z < -13.2 && foot.z > -14.6 && foot.y < 2.4) { this.armed.goal = false; foot.vx *= 0.1; foot.vz *= 0.1; this.api.say('Goal!'); sfx('chime'); this.at(14, 2, -13, 80, 1.5); this.later(3, () => { this.reset('football'); this.armed.goal = true; }); }
  }
}
