import * as THREE from 'three';
import { add, ball, block, canvas, lamp, mesh, paint, sign, tire, tube } from './kit';

/** Playful set pieces, used along the road and again in the playground. Each returns the group and a tick. */
const FONT = "'Unbounded', sans-serif";
export const label = (text: string, w = 512, h = 160, bg = '#ffffff', ink = '#20124d') => canvas(w, h, (x) => {
  x.fillStyle = bg; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, h * 0.3); x.fill(); x.fillStyle = ink; let s = h * 0.52; do x.font = `800 ${s}px ${FONT}`; while (x.measureText(text).width > w - h * 0.5 && --s > 8);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, h / 2 + 3);
}).t;

/** Every backend engineer's best listener. */
export function duck(size = 1) {
  const g = new THREE.Group(), yellow = new THREE.MeshStandardMaterial({ color: '#ffd91a', roughness: 0.28 }), beak = new THREE.MeshStandardMaterial({ color: '#ff7a1a', roughness: 0.35 });
  const body = add(g, ball(1, yellow), 0, 0.72, 0); body.scale.set(1.2, 0.8, 0.95);
  const tail = add(g, mesh(new THREE.ConeGeometry(0.42, 0.8, 20), yellow), -1.08, 1.05, 0); tail.rotation.z = 0.85;
  add(g, ball(0.66, yellow), 0.6, 1.72, 0); const b = add(g, ball(0.32, beak), 1.22, 1.6, 0); b.scale.set(1.15, 0.42, 1);
  for (const z of [-0.3, 0.3]) { add(g, ball(0.12, tire), 1.04, 1.92, z); add(g, ball(0.04, paint.d), 1.13, 1.97, z * 1.1); }
  for (const z of [-0.85, 0.85]) { const w = add(g, ball(0.5, yellow), -0.15, 0.85, z); w.scale.set(1.15, 0.6, 0.35); }
  g.scale.setScalar(size); return g;
}

export function rocket() {
  const g = new THREE.Group(), ship = add(g, new THREE.Group(), 0, 0.5, 0);
  g.add(tube(1.7, 0.35, tire, 1.55, 40)); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; add(g, ball(0.1, lamp), Math.cos(a) * 1.55, 0.36, Math.sin(a) * 1.55); }
  const hull = [[0, 0], [0.5, 0], [0.72, 0.7], [0.74, 1.7], [0.55, 2.7], [0.2, 3.4], [0, 3.55]].map(([x, y]) => new THREE.Vector2(x, y));
  add(ship, mesh(new THREE.LatheGeometry(new THREE.SplineCurve(hull).getPoints(40), 36), paint.d), 0, 0.3, 0);
  add(ship, mesh(new THREE.LatheGeometry(new THREE.SplineCurve([[0.6, 0], [0.38, 0.55], [0.12, 0.98], [0, 1.03]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(20), 36), paint.b), 0, 2.88, 0);
  add(ship, ball(0.3, lamp), 0, 2.05, 0.68).scale.z = 0.4; const ringM = add(ship, mesh(new THREE.TorusGeometry(0.32, 0.07, 10, 28), paint.a), 0, 2.05, 0.76); ringM.rotation.x = -0.14;
  for (let i = 0; i < 3; i++) { const f = add(ship, new THREE.Group()); f.rotation.y = (i / 3) * Math.PI * 2 + 0.5; add(f, block(0.75, 1.0, 0.14, paint.b, 0.07), 0.85, 0, 0); }
  const flame = add(ship, new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.7, 20).rotateX(Math.PI).translate(0, -0.6, 0), new THREE.MeshBasicMaterial({ color: '#ffb02e' }))); flame.visible = false;
  let at = -1; // seconds since lift-off, or -1 on the pad
  return {
    g, ship, get flying() { return at >= 0; }, launch() { if (at < 0) at = 0; },
    tick(t: number, dt: number) {
      if (at < 0) return; at += dt;
      flame.visible = at < 3.4 || at > 5.2; flame.scale.set(1, 0.9 + Math.sin(t * 50) * 0.2, 1);
      if (at < 0.6) { ship.position.set(Math.sin(t * 70) * 0.04, 0.5, 0); return; }
      if (at < 3.4) ship.position.y = 0.5 + ((at - 0.6) ** 2) * 6; // up and away
      else if (at < 5.2) ship.position.y = 60;
      else if (at < 7.6) { const u = 1 - (at - 5.2) / 2.4; ship.position.y = 0.5 + 40 * u * u * u; } // and back, tail first
      else { ship.position.set(0, 0.5, 0); flame.visible = false; at = -1; }
    },
  };
}

export function ferris() {
  const g = new THREE.Group(), wheel = add(g, new THREE.Group(), 0, 4.3, 0), cabs: THREE.Object3D[] = [], mats = [paint.a, paint.b, paint.c, paint.e];
  for (const z of [-0.75, 0.75]) { for (const s of [-1, 1]) { const l = add(g, tube(0.13, 4.8, paint.d, 0.1), s * 1.7, 0, z); l.rotation.z = s * 0.375; } add(wheel, mesh(new THREE.TorusGeometry(3.3, 0.09, 10, 64), paint.d), 0, 0, z * 0.7); for (let i = 0; i < 4; i++) { const s = add(wheel, block(6.5, 0.08, 0.08, paint.d, 0.03), 0, 0, z * 0.7); s.rotation.z = (i / 4) * Math.PI; } }
  const hub = add(wheel, mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.7, 24).rotateX(Math.PI / 2), paint.b)); hub.castShadow = true;
  for (let i = 0; i < 8; i++) { const c = add(wheel, new THREE.Group(), Math.cos((i / 8) * Math.PI * 2) * 3.3, Math.sin((i / 8) * Math.PI * 2) * 3.3, 0); add(c, block(0.9, 0.62, 0.8, mats[i % 4], 0.2), 0, -0.85, 0); add(c, block(1, 0.1, 0.9, paint.d, 0.05), 0, -0.06, 0); cabs.push(c); }
  const st = { v: 0.25 };
  return { g, spin() { st.v = 2.4; }, tick(_t: number, dt: number) { st.v += (0.25 - st.v) * Math.min(1, dt * 0.6); wheel.rotation.z += st.v * dt; for (const c of cabs) c.rotation.z = -wheel.rotation.z + Math.sin(_t * 2) * st.v * 0.08; } };
}

/** A tea stall, because this is Bengaluru. */
export function chai() {
  const g = new THREE.Group(); g.add(block(3.3, 1.15, 1.2, paint.a, 0.16)); add(g, block(3.5, 0.14, 1.4, paint.d, 0.06), 0, 1.13, 0);
  for (const x of [-1.5, 1.5]) add(g, tube(0.07, 2.7, paint.d), x, 0, -0.4);
  for (let i = 0; i < 7; i++) { const s = add(g, block(0.53, 0.1, 1.9, i % 2 ? paint.d : paint.b, 0.05), (i - 3) * 0.52, 2.72, 0.1); s.rotation.x = 0.24; }
  add(g, sign(1.9, 0.6, label('CHAI'), true), 0, 0.62, 0.612);
  const cup = new THREE.MeshStandardMaterial({ color: '#c9762f', roughness: 0.25 }); for (const x of [-0.9, -0.45]) add(g, tube(0.11, 0.3, cup, 0.15), x, 1.27, 0.25);
  add(g, ball(0.36, paint.e), 0.7, 1.5, 0).scale.y = 0.8; const sp = add(g, tube(0.05, 0.5, paint.e), 1.0, 1.45, 0); sp.rotation.z = -0.9;
  const puffs = Array.from({ length: 5 }, () => add(g, new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8), new THREE.MeshStandardMaterial({ color: '#fff', transparent: true, opacity: 0.6 }))));
  return { g, tick(t: number) { puffs.forEach((p, i) => { const u = (t * 0.4 + i / 5) % 1; p.position.set(0.7 + Math.sin(t * 2 + i) * 0.1, 1.8 + u * 1.3, 0); p.scale.setScalar(0.4 + u); (p.material as THREE.MeshStandardMaterial).opacity = 0.6 * (1 - u); }); } };
}

/** The delivery pipeline, as a toy train. */
export function train() {
  const g = new THREE.Group(), smoke: THREE.Mesh[] = [];
  const car = (x: number, name: string, mat: THREE.Material) => { const c = add(g, new THREE.Group(), x, 0, 0); add(c, block(2.5, 1.0, 1.15, mat, 0.18), 0, 0.4, 0); add(c, sign(2.0, 0.62, label(name), true), 0, 0.92, 0.582); for (const w of [-0.75, 0.75]) add(c, mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.25, 20).rotateX(Math.PI / 2), tire), w, 0.28, 0); return c; };
  const e = add(g, new THREE.Group()); add(e, block(2.4, 0.4, 1.2, tire, 0.12), 0, 0.3, 0); add(e, mesh(new THREE.CylinderGeometry(0.52, 0.52, 1.7, 28).rotateZ(Math.PI / 2), paint.b), 0.35, 1.15, 0); add(e, block(0.95, 1.45, 1.2, paint.a, 0.16), -0.75, 0.6, 0); add(e, block(1.15, 0.14, 1.4, paint.d, 0.06), -0.75, 2.05, 0); add(e, tube(0.15, 0.55, tire, 0.24), 0.85, 1.6, 0); add(e, ball(0.17, lamp), 1.24, 1.2, 0);
  for (const w of [-0.75, 0.05, 0.8]) add(e, mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.3, 20).rotateX(Math.PI / 2), paint.e), w, 0.3, 0);
  car(-2.9, 'build', paint.c); car(-5.7, 'test', paint.e); car(-8.5, 'deploy', paint.a);
  for (let i = 0; i < 6; i++) { const s = ball(0.22, new THREE.MeshStandardMaterial({ color: '#fff', roughness: 1 })); s.receiveShadow = false; smoke.push(add(g, s)); }
  const st = { v: 4.2, x: -20 };
  return { g, whistle() { st.v = 15; }, tick(t: number, dt: number, x0: number, x1: number) { st.v += (4.2 - st.v) * Math.min(1, dt * 0.5); st.x += st.v * dt; if (st.x > x1) st.x = x0; g.position.x = st.x; smoke.forEach((s, i) => { const u = (t * 0.7 + i / 6) % 1; s.position.set(0.85 - u * 2.6, 2.3 + u * 1.7, 0); s.scale.setScalar(0.35 + u * 1.3 * (1 - u * 0.6)); }); } };
}

export function balloon(a: THREE.Material, b: THREE.Material) {
  const g = new THREE.Group(); for (let i = 0; i < 8; i++) g.add(mesh(new THREE.SphereGeometry(1.25, 8, 20, (i / 8) * Math.PI * 2, Math.PI / 4), i % 2 ? a : b));
  add(g, mesh(new THREE.ConeGeometry(0.85, 0.9, 24, 1, true).rotateX(Math.PI), b), 0, -1.35, 0); add(g, block(0.55, 0.42, 0.55, tire, 0.1), 0, -2.35, 0);
  for (const x of [-0.24, 0.24]) add(g, tube(0.02, 0.55, tire), x, -2.0, 0); g.children.forEach((c) => { c.receiveShadow = false; }); return g;
}
