import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GLYPHS } from './glyphs';
import type { Token } from './themes';

/** One shared material per colour token, so changing theme is just changing ten colours. */
const mk = (rough = 0.55) => new THREE.MeshStandardMaterial({ roughness: rough });
export const paint: Record<Token, THREE.MeshStandardMaterial> = { bg: mk(0.9), ink: mk(0.4), card: mk(), cardInk: mk(), a: mk(0.35), b: mk(0.35), c: mk(0.5), d: mk(0.5), e: mk(0.35), road: mk(0.85) };
/** Tyres, glass and cables: dark in every theme. */
export const tire = new THREE.MeshStandardMaterial({ color: '#1d1238', roughness: 0.4 });
/** Things that shine at night: windows, headlights, screens. */
export const lamp = new THREE.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffdf7a', emissiveIntensity: 0.25, roughness: 0.4 });

export function add<T extends THREE.Object3D>(parent: THREE.Object3D, o: T, x = 0, y = 0, z = 0): T { o.position.set(x, y, z); parent.add(o); return o; }
export function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, shadow = true) { const m = new THREE.Mesh(geo, mat); m.castShadow = shadow; m.receiveShadow = shadow; return m; }
/** A soft-edged block that stands on its base. */
export function block(w: number, h: number, d: number, mat: THREE.Material, r = 0.12) {
  return mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)).translate(0, h / 2, 0), mat);
}
export const tube = (r: number, h: number, mat: THREE.Material, r2 = r, seg = 28) => mesh(new THREE.CylinderGeometry(r2, r, h, seg).translate(0, h / 2, 0), mat);
export const ball = (r: number, mat: THREE.Material) => mesh(new THREE.SphereGeometry(r, 24, 16), mat);

const area = (c: [number, number][]) => c.reduce((s, p, i) => { const q = c[(i + 1) % c.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
/** A fat 3D letter: `size` is the em height. Origin is the middle of its base. */
export function letter(ch: string, size: number, depth: number, mat: THREE.Material, bevel = 0.09) {
  const cs = GLYPHS[ch], main = Math.sign(area(cs.reduce((a, b) => (Math.abs(area(a)) > Math.abs(area(b)) ? a : b))));
  const v = (c: [number, number][]) => c.map(([x, y]) => new THREE.Vector2(x * size, y * size));
  const holes = cs.filter((c) => Math.sign(area(c)) !== main);
  const geos = cs.filter((c) => Math.sign(area(c)) === main).map((c, i) => {
    const s = new THREE.Shape(v(c));
    if (i === 0) s.holes.push(...holes.map((h) => new THREE.Path(v(h))));
    return new THREE.ExtrudeGeometry(s, { depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.55, bevelSegments: 5, curveSegments: 8 });
  });
  const g = mergeGeometries(geos)!;
  g.computeBoundingBox();
  const b = g.boundingBox!;
  g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
  const m = mesh(g, mat);
  m.userData.width = b.max.x - b.min.x;
  return m;
}

export function canvas(w: number, h: number, draw: (x: CanvasRenderingContext2D, w: number, h: number) => void) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d')!, t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const redraw = () => { x.clearRect(0, 0, w, h); draw(x, w, h); t.needsUpdate = true; };
  redraw();
  return { t, redraw };
}
/** A flat sign facing +Z that keeps its own colours. */
export function sign(w: number, h: number, t: THREE.Texture, clear = false) {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: clear, toneMapped: false }));
}
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** Falls in and bounces twice before settling. t: 0 to 1, returns 0 to 1. */
export function bounce(t: number) {
  const n = 7.5625, d = 2.75; t = clamp01(t);
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
}
